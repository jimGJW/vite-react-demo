/**
 * aguiTransport.js · AG-UI 传输层（SSE 解码 + fetch 客户端 + 本地回放）
 * ===============================================================
 * 协议本身与传输解耦：只要能把「一行一个 JSON 事件」稳定送到前端，SSE / WebSocket /
 * 分块 HTTP 都行。这里实现三件事：
 *   1. createSseDecoder()：增量解码 SSE 文本块 → 事件数组（处理跨块截断、注释行、event: 字段）；
 *   2. createFetchTransport()：POST 一次 run 请求，读 response.body 流并逐事件回调；
 *   3. buildRunRequest()：把「会话 + 共享状态 + 前端工具」拼成官方 RunAgentInput 形状。
 * 约定：本文件不碰 React、不碰 window，可被 Node 单测直接 import。
 */

/**
 * 单条事件编码成 SSE 帧（后端侧 / 回放侧都用它）。
 * @param {object} event AG-UI 事件对象
 * @returns {string} 形如 `data: {...}\n\n`
 */
export function encodeSseEvent(event) {
  return `data: ${JSON.stringify(event)}\n\n`
}

/**
 * 增量 SSE 解码器：喂文本块，吐事件数组。
 * 关键点（写错必踩）：
 *   - 一次 read() 可能只读到半个 JSON，必须自己按 `\n\n` 缓冲；
 *   - 以 `:` 开头的是注释（心跳），直接丢；
 *   - 一个事件块里可能有多行 `data:`，按规范用 `\n` 拼接。
 * @returns {{push: (chunk: string) => object[], flush: () => object[]}} 解码器
 */
export function createSseDecoder() {
  let buffer = ''

  const parseBlock = (block) => {
    const dataLines = []
    for (const line of block.split('\n')) {
      if (!line || line.startsWith(':')) continue
      if (line.startsWith('data:')) dataLines.push(line.slice(5).replace(/^ /, ''))
    }
    if (dataLines.length === 0) return null
    const payload = dataLines.join('\n').trim()
    if (!payload || payload === '[DONE]') return null
    try {
      return JSON.parse(payload)
    } catch {
      /* 非 JSON 数据（例如后端心打印的日志）直接忽略，避免整条流中断 */
      return null
    }
  }

  return {
    push(chunk) {
      buffer += chunk
      const out = []
      let idx = buffer.indexOf('\n\n')
      while (idx !== -1) {
        const block = buffer.slice(0, idx)
        buffer = buffer.slice(idx + 2)
        const evt = parseBlock(block)
        if (evt) out.push(evt)
        idx = buffer.indexOf('\n\n')
      }
      return out
    },
    flush() {
      const rest = buffer
      buffer = ''
      const evt = parseBlock(rest)
      return evt ? [evt] : []
    },
  }
}

/**
 * 一次性解析完整 SSE 文本（单测 / 日志回放用）。
 * @param {string} text 完整响应体
 * @returns {object[]} 事件数组
 */
export function parseSseStream(text) {
  const decoder = createSseDecoder()
  return [...decoder.push(String(text || '')), ...decoder.flush()]
}

/**
 * 构造一次 run 请求体（对齐官方 RunAgentInput）。
 * 前端工具（tools）是 AG-UI 与普通聊天接口最大的差别：
 * 模型可以「调用浏览器里的函数」，参数从后端流回来，结果由前端回填。
 *
 * 会话 id 与运行 id 都留空表示「请你分配」：服务端会在 RUN_STARTED 里回传，
 * 前端拿着那个值继续下一轮（FE-09）。若你的后端要求客户端带 id，
 * 把服务端之前下发的那个传进来即可。
 *
 * @param {object} input
 * @param {string} [input.threadId] 会话 id（留空 = 服务端分配）
 * @param {string} [input.runId] 本次运行 id（留空 = 服务端分配）
 * @param {Array} [input.messages] 历史消息（role/content）
 * @param {object} [input.state] 共享状态
 * @param {Array} [input.tools] 前端可被调用的工具声明
 * @param {object} [input.context] 额外上下文（用户身份 / 页面信息等）
 * @returns {object} 请求体
 */
export function buildRunRequest({ threadId, runId, messages = [], state = {}, tools = [], context = {} } = {}) {
  return {
    threadId: threadId || '',
    runId: runId || '',
    messages: messages.map((m) => ({ id: m.id, role: m.role, content: m.content })),
    state,
    tools,
    context,
    forwardedProps: {},
  }
}

/**
 * fetch 版传输：POST 到 agent 端点，逐事件回调。
 * 这是接真实后端时唯一需要改的地方 —— 页面里替换 url / headers 即可。
 *
 * @param {object} options
 * @param {string} options.url 端点地址（如 /api/agent）
 * @param {object} [options.headers] 额外请求头（鉴权 token 放这里）
 * @param {Function} [options.fetchImpl] 自定义 fetch（单测注入 / 环境适配）
 * @returns {{run: (request: object, handlers: object) => Promise<object>}} 传输实例
 */
export function createFetchTransport({ url, headers = {}, fetchImpl } = {}) {
  return {
    /**
     * 发起一次运行。
     * @param {object} request buildRunRequest 的产物
     * @param {object} handlers
     * @param {Function} handlers.onEvent 每收到一个事件调用一次
     * @param {AbortSignal} [handlers.signal] 取消信号（RUN_ERROR + 断开连接）
     * @returns {Promise<{ok: boolean, status: number, events: number, error?: string}>} 运行结果
     */
    async run(request, { onEvent, signal } = {}) {
      const doFetch = fetchImpl || (typeof fetch === 'function' ? fetch : null)
      if (!doFetch) return { ok: false, status: 0, events: 0, error: '当前环境没有 fetch' }
      if (!url) return { ok: false, status: 0, events: 0, error: '未配置 agent 端点 url' }

      let res
      try {
        res = await doFetch(url, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'text/event-stream',
            ...headers,
          },
          body: JSON.stringify(request),
          signal,
        })
      } catch (err) {
        const aborted = err && (err.name === 'AbortError' || err.code === 20)
        const error = aborted ? '已取消' : `连接失败：${err?.message || err}`
        if (!aborted) onEvent?.({ type: 'RUN_ERROR', message: error })
        return { ok: false, status: 0, events: 0, error }
      }

      if (!res.ok || !res.body) {
        const error = `HTTP ${res.status}${res.statusText ? ` ${res.statusText}` : ''}`
        onEvent?.({ type: 'RUN_ERROR', message: error })
        return { ok: false, status: res.status, events: 0, error }
      }

      const decoder = createSseDecoder()
      const reader = res.body.getReader()
      const textDecoder = new TextDecoder()
      let events = 0
      const emit = (list) => {
        for (const evt of list) {
          events += 1
          onEvent?.(evt)
        }
      }

      try {
        for (;;) {
          const { value, done } = await reader.read()
          if (done) break
          emit(decoder.push(textDecoder.decode(value, { stream: true })))
        }
        emit(decoder.flush())
      } catch (err) {
        const aborted = err && err.name === 'AbortError'
        if (!aborted) onEvent?.({ type: 'RUN_ERROR', message: `流读取中断：${err?.message || err}` })
        return { ok: false, status: res.status, events, error: aborted ? '已取消' : err?.message }
      }

      return { ok: true, status: res.status, events }
    },
  }
}

/**
 * 本地回放传输：把一份预录事件表按时间轴吐出来，用于「没有后端也能完整演示」。
 * 与真实链路共用同一个归约器（applyAgUiEvent），所以界面表现完全一致。
 *
 * @param {Array<{at: number, event: object}>} frames 帧表（at = 相对毫秒）
 * @param {object} [options]
 * @param {number} [options.speed=1] 倍速
 * @param {Function} [options.setTimeoutImpl] 定时器注入（单测用同步实现）
 * @returns {{run: (request: object, handlers: object) => Promise<object>, stop: Function}} 传输实例
 */
export function createReplayTransport(frames = [], { speed = 1, setTimeoutImpl } = {}) {
  let timer = null
  let stopped = false
  const schedule = setTimeoutImpl || setTimeout

  return {
    stop() {
      stopped = true
      if (timer) clearTimeout(timer)
      timer = null
    },
    run(request, { onEvent } = {}) {
      stopped = false
      return new Promise((resolve) => {
        let i = 0
        const tick = () => {
          if (stopped) {
            resolve({ ok: false, status: 0, events: i, error: '已取消' })
            return
          }
          if (i >= frames.length) {
            resolve({ ok: true, status: 200, events: frames.length })
            return
          }
          const frame = frames[i]
          i += 1
          onEvent?.(frame.event)
          const prev = i > 1 ? frames[i - 2].at : 0
          const delay = Math.max(0, (frame.at - prev) / Math.max(0.1, speed))
          timer = schedule(tick, delay)
        }
        tick()
      })
    },
  }
}
