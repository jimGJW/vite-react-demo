/**
 * KnowledgeQA SSE 传输层（纯函数 · 零依赖）
 * ===============================================================
 * 移植自 hc-apm-mobile-old/src/ai-assistant/sample-stream.js（apm-agent /chat/stream）。
 * 手写 SSE 解析里有三处只要手抄就会漂的细节，漂了就等于丢段落或直接抛：
 *   ① `event:` 与它的 `data:` 可能被网络切成两个 chunk，eventType 必须跨 chunk 保留；
 *   ② 一个事件里的多行 data 按 SSE 规范以 \n 相连（实测一帧 content 被拆成 10 行 data，
 *      其中 5 行是空的 `data:`）；
 *   ③ `content`/`tool_call` 的 data 是纯文本不是 JSON，不能无脑 JSON.parse。
 *
 * 帧协议（按帧名分发，不按位置——实测第一帧是 step 而不是 agent）：
 *   thinking   脱敏后的增量文本，直接追加
 *   content    整段累积的权威文本，经 contentAccumulator 去重后覆盖
 *   step       StepRecord JSON：{ name, phase, inputTokens?, outputTokens? }
 *   tool_call  工具名纯文本（如 knowledge_search）
 *   done       { inputTokens, outputTokens, references: [...] }，引用只在这一帧到
 *   error      { code, message } JSON 或纯文本；1001/1003 属身份失效
 */

/** 认证失效独立命名，好让宿主请上层重新发令牌（挡的是前置网关的 401/403） */
export function authError(status) {
  const err = new Error(`认证失效（HTTP ${status}），请重新获取访问令牌`)
  err.name = 'ApmAuthError'
  err.status = status
  return err
}

export function isAuthFailure(err) {
  return !!err && err.name === 'ApmAuthError'
}

/**
 * 解释一帧 error。两种形态都存在：
 *   ① {"code":4000,"message":"Invalid sessionId"} —— 带码，多数路径；
 *   ② 纯文本 —— 兜底路径就是一句话。
 * 1001/1003 是「身份不被接受」（请宿主重发令牌），其余是「这一轮没成」（提示稍后重试）。
 */
export function parseError(data) {
  const out = { code: null, message: data, auth: false }
  const s = String(data || '').trim()
  if (s.charAt(0) === '{') {
    try {
      const j = JSON.parse(s)
      if (j && typeof j === 'object') {
        if (typeof j.code === 'number') out.code = j.code
        if (typeof j.message === 'string' && j.message) out.message = j.message
      }
    } catch {
      /* 不是 JSON：整帧就是那句话 */
    }
  }
  out.auth = out.code === 1001 || out.code === 1003
  return out
}

/**
 * 手写 SSE 解析。onFrame(type, data) 拿到的 data 已按规范把多行 data 用 \n 连好。
 * 空 data 丢给调用方没有意义，唯独 done 例外：工具一轮没跑起来时它就是纯状态帧。
 */
export async function readSse(response, onFrame) {
  const reader = response.body.getReader()
  const decoder = new TextDecoder()
  let buffer = ''
  let eventType = '' // 跨 chunk 保留：切在 event: 与 data: 之间时不能把类型丢了
  let pendingData = []

  function flush() {
    if (!pendingData.length) return
    const data = pendingData.join('\n')
    pendingData = []
    if (!data && eventType !== 'done') return
    onFrame(eventType, data)
  }

  for (;;) {
    const chunk = await reader.read()
    if (chunk.done) break
    buffer += decoder.decode(chunk.value, { stream: true })
    const lines = buffer.split('\n')
    buffer = lines.pop() // 最后一段可能不完整，留到下一个 chunk

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i]
      if (line.startsWith('event:')) {
        flush() // 上一事件的数据在这里收口，用的是它自己的类型
        eventType = line.slice(6).trim()
      } else if (line === '' || line === '\r') {
        flush() // 空行 = 事件边界
        eventType = ''
      } else if (line.startsWith('data:')) {
        pendingData.push(line.slice(5))
      }
    }
  }
  // 流结束时最后一段可能没有换行收尾：残留行也要按类型处置，不能整段丢
  if (buffer.startsWith('event:')) {
    flush()
    eventType = buffer.slice(6).trim()
  } else if (buffer.startsWith('data:')) {
    pendingData.push(buffer.slice(5))
  }
  flush()
}

/**
 * content 帧的增量提取。后端按 ReAct 步发整段累积文本，直接上屏会把答案重打 N 遍。
 * 返回 push(data) -> 本次新增文本；空串表示这一帧与已见内容重复。
 * 顺手挡掉拒答轮的 {"text":"…"} JSON 包裹。
 */
export function contentAccumulator() {
  let seen = ''
  return {
    push: raw => {
      let text = raw
      if (raw.charAt(0) === '{') {
        try {
          const j = JSON.parse(raw)
          if (typeof j.text === 'string') text = j.text
        } catch {
          /* 不是 JSON 就当作纯文本 */
        }
      }
      let delta
      if (text.startsWith(seen)) delta = text.slice(seen.length)
      else if (seen.startsWith(text)) delta = ''
      else delta = text // 与已见内容无关，当整段新文本
      seen = text
      return delta
    },
    text: () => seen,
  }
}

/** 前端自持的会话 id：必须唯一且过 SafeId 白名单 [A-Za-z0-9._@+-]{1,128}，UUID 合规 */
export function newSessionId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID()
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
    const r = (Math.random() * 16) | 0
    return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16)
  })
}

/**
 * 真实后端适配器：POST { message, sessionId } 到 /chat/stream，逐帧回调。
 * 与 createKbMockApi 同签名，可无缝替换。中止时抛 AbortError，由宿主按「用户自己停的」处置。
 */
export function createKbHttpApi({ url, getToken }) {
  return {
    adapter: 'http-sse',
    async streamChat({ message, sessionId, signal, onFrame }) {
      const res = await fetch(url, {
        method: 'POST',
        body: JSON.stringify({ message, sessionId }),
        headers: {
          Authorization: getToken ? getToken() : '',
          'Content-Type': 'application/json',
          Accept: 'text/event-stream',
        },
        signal,
      })
      if (res.status === 401 || res.status === 403) throw authError(res.status)
      if (!res.ok) {
        let text = ''
        try {
          text = await res.text()
        } catch {
          /* 读不到正文就只报状态码 */
        }
        const err = new Error(`HTTP ${res.status}${text ? '：' + text.slice(0, 200) : ''}`)
        err.name = 'ApmHttpError'
        err.status = res.status
        throw err
      }
      await readSse(res, onFrame)
    },
  }
}