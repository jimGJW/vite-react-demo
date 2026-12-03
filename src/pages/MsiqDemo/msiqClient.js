/**
 * MsiqDemo 后端接入层：目录 / 会话 / SSE 流。
 * =============================================================
 * 页面只负责渲染，这里只负责把 back-AI 的契约翻译成可渲染状态。
 *
 * 【为什么要单独一层】
 * 后端 /api/msiq/run 返回的是 SSE 帧流（thinking → tool_call → text_delta → done），
 * 直接把响应体当字符串塞进气泡，用户看到的是 `data: {"type":...}` 原文，
 * 而不是回答本身。解析、聚合、错误翻译都放这里，才能用纯 Node 单测钉死。
 *
 * 【换真后端】
 * 只改 MSIQ_API_BASE 或注入 fetchImpl，页面代码不用动。
 */
export const MSIQ_API_BASE = '/api/msiq'

/** 本地内容目录的顺序与标签（后端 catalog 缺项时兜底，保证官网详解不丢） */
export const LOCAL_MODULE_LABELS = Object.freeze({
  intro: '引入',
  tech: '使用技术',
  docs: '文档',
  knowledge: '知识点',
  official: '官网详解',
  faq: '注意点·常见问题',
  deploy: '部署方式',
})

/** 空状态 */
export const EMPTY_STREAM_STATE = Object.freeze({
  text: '',
  steps: [],
  done: false,
  error: null,
})

/** 客户端错误（带 HTTP 状态码，页面据此区分「没连上」与「回答失败」） */
export class MsiqClientError extends Error {
  constructor(message, status = 0) {
    super(message)
    this.name = 'MsiqClientError'
    this.status = status
  }
}

/**
 * 合并后端目录与本地目录。
 *
 * 后端目前只下发 6 个模块（缺 official），而页面有 7 个模块。
 * 以**后端顺序为准**，把后端没有的本地模块补在末尾 ——
 * 后端补齐后自动按后端顺序显示，不需要再改前端。
 *
 * @param {Array<{key:string,label:string}>} remote 后端 catalog.modules
 * @param {object} [labels=LOCAL_MODULE_LABELS] 本地标签表
 * @returns {Array<{key:string,label:string}>} 合并后的目录
 */
export function mergeCatalogModules(remote, labels = LOCAL_MODULE_LABELS) {
  const list = Array.isArray(remote) ? remote.filter((m) => m && typeof m.key === 'string') : []
  const merged = list.map((m) => ({ key: m.key, label: m.label || labels[m.key] || m.key }))
  const seen = new Set(merged.map((m) => m.key))
  for (const key of Object.keys(labels)) {
    if (!seen.has(key)) merged.push({ key, label: labels[key] })
  }
  return merged
}

/**
 * 解一帧 SSE。只认 `data:` 行里的 JSON 对象，其它行一律忽略。
 * @param {string} chunk 一个以空行分隔的 SSE 块
 * @returns {{type:string, content:string}|null} 帧或 null
 */
export function parseFrame(chunk) {
  const raw = String(chunk || '').replace(/\r\n/g, '\n')
  const data = raw
    .split('\n')
    .filter((line) => line.startsWith('data:'))
    .map((line) => line.slice(5).trimStart())
    .join('\n')
  if (!data) return null
  try {
    const value = JSON.parse(data)
    if (!value || typeof value.type !== 'string') return null
    return { type: value.type, content: typeof value.content === 'string' ? value.content : '' }
  } catch {
    return null
  }
}

/**
 * 增量解析 SSE 文本：跨 chunk 的半帧留在 buffer 里，下次接着拼。
 * @param {string} buffer 上次的残余
 * @param {string} chunk 新收到的一段
 * @returns {{frames:Array<object>, rest:string}} 完整帧与残余
 */
export function parseSseFrames(buffer, chunk) {
  const raw = `${buffer || ''}${chunk || ''}`.replace(/\r\n/g, '\n')
  const parts = raw.split('\n\n')
  const rest = parts.pop() || ''
  const frames = []
  for (const part of parts) {
    const frame = parseFrame(part)
    if (frame) frames.push(frame)
  }
  return { frames, rest }
}

/**
 * 把一帧归并进流状态。thinking / tool_call 是过程，text_delta 是正文。
 * @param {object} state 当前状态
 * @param {{type:string,content:string}} frame SSE 帧
 * @returns {object} 新状态（不改动入参）
 */
export function reduceSseState(state, frame) {
  const next = { ...EMPTY_STREAM_STATE, ...state, steps: [...(state?.steps || [])] }
  if (!frame) return next
  if (frame.type === 'text_delta') return { ...next, text: next.text + (frame.content || '') }
  if (frame.type === 'thinking' || frame.type === 'tool_call') {
    return { ...next, steps: [...next.steps, { type: frame.type, text: frame.content || '' }] }
  }
  if (frame.type === 'done') return { ...next, done: true }
  if (frame.type === 'error') return { ...next, done: true, error: frame.content || '后端返回错误' }
  return next
}

/**
 * 统一的 JSON 请求：把「网络不通 / HTTP 错误 / JSON 解析失败」翻译成可读错误。
 * @param {string} url 地址
 * @param {object} init fetch 参数
 * @param {Function} fetchImpl 注入的 fetch
 * @param {number} timeoutMs 超时
 * @returns {Promise<object>} 响应 JSON
 */
async function requestJson(url, init, fetchImpl, timeoutMs) {
  const doFetch = fetchImpl || (typeof fetch === 'function' ? fetch : null)
  if (!doFetch) throw new MsiqClientError('当前环境没有 fetch，无法请求后端')

  const controller = typeof AbortController === 'function' ? new AbortController() : null
  const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null
  let res
  try {
    res = await doFetch(url, {
      ...init,
      headers: { Accept: 'application/json', ...(init?.headers || {}) },
      signal: controller?.signal,
    })
  } catch (err) {
    const aborted = err?.name === 'AbortError'
    throw new MsiqClientError(aborted ? `请求超时（${timeoutMs}ms）` : `请求失败：${err?.message || err}`)
  } finally {
    if (timer) clearTimeout(timer)
  }
  if (!res.ok) throw new MsiqClientError(`后端返回 HTTP ${res.status}`, res.status)
  try {
    return await res.json()
  } catch {
    throw new MsiqClientError('后端返回的不是合法 JSON')
  }
}

/**
 * 申请一段会话。threadId / surfaceId 一律由后端下发，前端不自造。
 * @param {object} [options]
 * @param {Function} [options.fetchImpl] 注入 fetch
 * @returns {Promise<{threadId:string,surfaceId:string,createdAt:string}>} 会话
 */
export async function requestMsiqSession({ fetchImpl, timeoutMs = 8000 } = {}) {
  const data = await requestJson(
    `${MSIQ_API_BASE}/session`,
    { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ scope: 'msiq' }) },
    fetchImpl,
    timeoutMs,
  )
  if (!data?.threadId) throw new MsiqClientError('会话接口没有返回 threadId')
  return { threadId: data.threadId, surfaceId: data.surfaceId || '', createdAt: data.createdAt || '' }
}

/**
 * 拉目录。拿不到就回退本地，并标记来源让页面如实显示连接状态。
 * @param {object} [options]
 * @param {Function} [options.fetchImpl] 注入 fetch
 * @returns {Promise<{modules:Array<object>,source:'remote'|'fallback',supplemented:number,error:string|null}>} 目录
 */
export async function requestMsiqCatalog({ fetchImpl, timeoutMs = 8000 } = {}) {
  const fallback = Object.keys(LOCAL_MODULE_LABELS).map((key) => ({ key, label: LOCAL_MODULE_LABELS[key] }))
  try {
    const data = await requestJson(`${MSIQ_API_BASE}/catalog`, { method: 'GET' }, fetchImpl, timeoutMs)
    if (!Array.isArray(data?.modules) || data.modules.length === 0) {
      throw new MsiqClientError('后端目录为空')
    }
    const merged = mergeCatalogModules(data.modules)
    return {
      modules: merged,
      source: 'remote',
      supplemented: merged.length - data.modules.length,
      error: null,
    }
  } catch (err) {
    return { modules: fallback, source: 'fallback', supplemented: 0, error: err?.message || '目录加载失败' }
  }
}

/**
 * 流式提问。逐帧回调给页面做打字效果，最终返回聚合后的正文与过程。
 *
 * 失败一律抛错，**不伪造模拟回答** —— 页面据此显示可重试的错误。
 *
 * @param {object} options
 * @param {string} options.input 用户输入
 * @param {object} [options.session] 后端下发的会话
 * @param {Function} [options.fetchImpl] 注入 fetch
 * @param {Function} [options.onFrame] 每帧回调 (frame, state)
 * @param {number} [options.timeoutMs=15000] 超时
 * @returns {Promise<object>} 聚合状态 { text, steps, done, error }
 */
export async function streamMsiqAnswer({
  input,
  session = null,
  fetchImpl,
  onFrame,
  timeoutMs = 15000,
} = {}) {
  const doFetch = fetchImpl || (typeof fetch === 'function' ? fetch : null)
  if (!doFetch) throw new MsiqClientError('当前环境没有 fetch，无法请求后端')
  if (!String(input || '').trim()) throw new MsiqClientError('输入不能为空')

  const controller = typeof AbortController === 'function' ? new AbortController() : null
  const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null
  let res
  try {
    res = await doFetch(`${MSIQ_API_BASE}/run`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'text/event-stream' },
      body: JSON.stringify({
        input: String(input).trim(),
        scope: 'msiq',
        threadId: session?.threadId || '',
        surfaceId: session?.surfaceId || '',
      }),
      signal: controller?.signal,
    })
  } catch (err) {
    const aborted = err?.name === 'AbortError'
    throw new MsiqClientError(aborted ? `请求超时（${timeoutMs}ms）` : `后端连接失败：${err?.message || err}`)
  } finally {
    if (timer) clearTimeout(timer)
  }
  if (!res.ok) throw new MsiqClientError(`后端返回 HTTP ${res.status}`, res.status)
  if (!res.body?.getReader) throw new MsiqClientError('后端没有返回可读的 SSE 流')

  const reader = res.body.getReader()
  const decoder = new TextDecoder()
  let buffer = ''
  let state = { ...EMPTY_STREAM_STATE }
  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      const parsed = parseSseFrames(buffer, decoder.decode(value, { stream: true }))
      buffer = parsed.rest
      for (const frame of parsed.frames) {
        state = reduceSseState(state, frame)
        if (typeof onFrame === 'function') onFrame(frame, state)
      }
    }
    /* 冲刷尾部：有的实现最后一段不带空行 */
    const tail = parseFrame(buffer + decoder.decode())
    if (tail) {
      state = reduceSseState(state, tail)
      if (typeof onFrame === 'function') onFrame(tail, state)
    }
  } catch (err) {
    throw new MsiqClientError(`读取回答失败：${err?.message || err}`)
  }
  return state
}
