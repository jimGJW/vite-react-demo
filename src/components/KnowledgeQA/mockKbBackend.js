/**
 * KnowledgeQA 本地模拟知识库后端（离线演示 / 联调前占位）
 * ===============================================================
 * 与 createKbHttpApi 完全同签名（streamChat），可无缝替换。
 * 不是直接回调 onFrame，而是生成**真实 SSE 字节流**再交给 sse.js 的 readSse 解析：
 *   · 故意把字节切成小 chunk，让 event: 与 data: 落在不同 chunk（考验跨 chunk 保留 eventType）；
 *   · content 帧按多行 data 序列化（含空 data: 行，考验 \n 连接还原）；
 *   · thinking 增量 + content 累积重复帧，完整走一遍「thinking 追加 / content 覆盖」不变量。
 *
 * 知识库样本由调用方注入（见 backend/data/aiContent/kbMockContent.js）。
 */

import { readSse } from './sse.js'
import { KB_TRACE_STEPS as S } from './trace.js'

/* ---------------------------------------------------------------- 服务端下发内容 */
/**
 * 【组件边界】KnowledgeQA 是通用流式渲染器，不内置任何知识点、回答脚本或引用。
 * 文档、检索脚本全部由服务端经 GET /api/catalog 下发，调用方通过参数注入；
 * 这里只保留「脚本 → SSE 字节 → 解析回调」的通用模拟传输逻辑。
 */

/** 从服务端下发的规则表里匹配回答脚本；规则是纯数据，匹配器是通用函数 */
export function matchKbAnswer(message, scripts = []) {
  const text = String(message || '')
  const list = scripts.filter((s) => s && typeof s.pattern === 'string')
  return list.find((s) => new RegExp(s.pattern, s.flags || '').test(text)) || list[list.length - 1] || null
}

/* ---------------------------------------------------------------- SSE 生成 */

function abortError() {
  const err = new Error('aborted')
  err.name = 'AbortError'
  return err
}

function delay(ms, signal) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) return reject(abortError())
    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', onAbort)
      resolve()
    }, ms)
    const onAbort = () => {
      clearTimeout(timer)
      reject(abortError())
    }
    signal?.addEventListener('abort', onAbort)
  })
}

/** 一帧 → SSE 文本。data 一律按行拆成多条 data:（含空行）：
 *  thinking/content 正文自带换行，单行 data: 写法会被内部 \n\n 提前截断事件。 */
function serializeFrame({ event, data }) {
  const body = String(data).split('\n').map(l => `data:${l}`).join('\n')
  return `event:${event}\n${body}\n\n`
}

/** 把整份 SSE 文本切成小 chunk：固定 17 字符一刀，event: 与 data: 必然被切散 */
function sliceChunks(text) {
  const chunks = []
  for (let i = 0; i < text.length; i += 17) chunks.push(text.slice(i, i + 17))
  return chunks
}

/** 按回答脚本拼帧序：step → tool_call → thinking 增量 → content 累积（含重复帧）→ done */
function buildFrames(script, message) {
  const { text, references, followUps } = script
  const frames = [
    { event: 'step', data: JSON.stringify({ name: '理解问题', phase: 'plan' }) },
    { event: 'tool_call', data: 'knowledge_search' },
    { event: 'step', data: JSON.stringify({ name: '知识检索', phase: 'plan' }) },
  ]

  // thinking：服务端切好的增量（脱敏在发出前完成），前 60% 逐段吐
  const thinkPart = text.slice(0, Math.ceil(text.length * 0.6))
  const step = Math.max(6, Math.ceil(thinkPart.length / 8))
  for (let i = 0; i < thinkPart.length; i += step) {
    frames.push({ event: 'thinking', data: thinkPart.slice(i, i + step) })
  }

  // content：整段累积文本。第一帧 80%，第二帧全文，第三帧重复全文（考验 accumulator 去重）
  const part = text.slice(0, Math.ceil(text.length * 0.8))
  frames.push({ event: 'content', data: part })
  frames.push({ event: 'content', data: text })
  frames.push({ event: 'content', data: text })

  frames.push({
    event: 'step',
    data: JSON.stringify({ name: '模型推理', phase: 'llm', inputTokens: 900 + message.length * 2, outputTokens: text.length }),
  })
  frames.push({ event: 'step', data: JSON.stringify({ name: '整理答案', phase: 'answer' }) })
  frames.push({
    event: 'done',
    data: JSON.stringify({
      inputTokens: 1200 + message.length * 2,
      outputTokens: Math.ceil(text.length * 0.7),
      references,
      followUps,
    }),
  })
  return frames
}

/* ---------------------------------------------------------------- 对外 API */

/**
 * @param {object} [opts]
 * @param {number} [opts.chunkDelayMs] 每个字节 chunk 的间隔（默认 24ms，整轮约 3s）
 * @param {Array} [opts.docs] 服务端下发的知识库文档
 * @param {Array} [opts.scripts] 服务端下发的回答脚本（含 pattern / flags）
 * @param {Function} [opts.trace] 可选的 steps 打印器（组件每轮也会通过 streamChat 注入）
 */
export function createKbMockApi({ chunkDelayMs = 24, docs = [], scripts = [], trace } = {}) {
  return {
    adapter: 'mock-sse',
    docs,
    async streamChat({ message, signal, onFrame, trace: turnTrace }) {
      const log = turnTrace || trace

      // 演示错误帧：问「触发错误」走 error 分支（3001 网络/系统异常）
      if (/触发错误|error demo/i.test(String(message || ''))) {
        log?.(S.SERVER_ERROR_DEMO)
        const errSse = serializeFrame({ event: 'step', data: JSON.stringify({ name: '理解问题', phase: 'plan' }) })
          + serializeFrame({ event: 'error', data: JSON.stringify({ code: 3001, message: '知识库服务暂时不可用，请稍后重试' }) })
        const stream = new ReadableStream({
          async start(controller) {
            await delay(300, signal)
            controller.enqueue(new TextEncoder().encode(errSse))
            controller.close()
          },
        })
        await readSse({ body: stream }, onFrame)
        log?.(S.SERVER_END, { kind: 'error demo' })
        return
      }

      const script = matchKbAnswer(message, scripts)
      if (!script) return
      log?.(S.SERVER_MATCH, { pattern: script.pattern, flags: script.flags || '', scripts: scripts.length })

      const frames = buildFrames(script, String(message || ''))
      const sseText = frames.map(serializeFrame).join('')
      const chunks = sliceChunks(sseText)
      log?.(S.SERVER_FRAMES, {
        frames: frames.length,
        sseBytes: sseText.length,
        chunks: chunks.length,
        events: [...new Set(frames.map(f => f.event))],
      })
      const encoder = new TextEncoder()
      const stream = new ReadableStream({
        async start(controller) {
          for (let i = 0; i < chunks.length; i += 1) {
            await delay(chunkDelayMs, signal)
            const bytes = encoder.encode(chunks[i])
            controller.enqueue(bytes)
            if (i === 0) log?.(S.SERVER_FIRST_CHUNK, { bytes: bytes.length })
            if (i === chunks.length - 1) log?.(S.SERVER_LAST_CHUNK, { chunk: i + 1 })
          }
          controller.close()
        },
      })
      await readSse({ body: stream }, onFrame)
      log?.(S.SERVER_END, { kind: 'ok' })
    },
  }
}