/**
 * frontend/client/sessionClient.js · 会话 id 接入层（浏览器侧）
 * ===============================================================
 * 【它解决什么】
 * 会话 id（threadId）必须由后端下发。前端自己造 id 有三个问题：
 *   ① 多标签页 / 多设备会撞车；
 *   ② 刷新页面接不上上一段对话；
 *   ③ 客户端能伪造别人的会话 id 去读别人的上下文。
 * 所以前端只做两件事：向后端**要**一个 id，然后原样带回去。
 *
 * 【真实产品里的对应物】
 *   POST /api/agent/session   —— 开启一段对话，服务端分配 threadId
 *   （有的团队叫 /sessions，有的直接在首次 run 的响应里下发，两种都真实存在）
 *
 * 【换真后端】
 * 把 SESSION_ENDPOINT 从 mock://agent/session 换成 https://… 即可，
 * 其余代码一行不用改（与 catalogClient 同一套做法）。
 */
import { getMockFetch } from '@/features/agent-ui/shared/runtime.js'
import { traceLine } from '@/features/agent-ui/shared/trace.js'
import { isMockUrl } from './mockUrl.js'

/** 默认会话端点：真项目换成 /api/agent/session 即可 */
export const SESSION_ENDPOINT = 'mock://agent/session'

/**
 * 造一个本地占位会话 id。
 *
 * 只在后端会话接口不可用时兜底（比如后端还没实现 session 端点）：
 * 这个 id 服务端并不认识，服务端会在下一轮请求里换成它自己发的那个 ——
 * 正好说明「服务端才是权威，前端造不出真会话」。
 *
 * @returns {string} 占位 threadId
 */
export function localThreadId() {
  return `thr_local_${Math.random().toString(36).slice(2, 8)}`
}

/**
 * 某个归属域的本地存储键。
 *
 * ⚠️ 必须带 scope：AG-UI 页与 A2UI 页是两段不同的对话，
 * 共用一个键的话，后打开的那页会把前一页的 threadId 当「续用请求」带回去，
 * 两页互相覆盖对方的会话。
 *
 * 键名本身是前端自己的实现细节（后端不关心你存在哪个 key），
 * 不属于「该由后端下发的数据」；但「存哪一段会话」必须区分归属域。
 *
 * @param {string} [scope='agui'] 会话归属域（'agui' | 'a2ui'）
 * @returns {string} localStorage 键
 */
export function threadStorageKey(scope = 'agui') {
  return `agent-ui-thread-id:${scope}`
}

/**
 * 创建会话客户端。
 *
 * @param {object} [options]
 * @param {string} [options.url=SESSION_ENDPOINT] 会话端点
 * @param {Function} [options.fetchImpl] 注入 fetch（mock / 单测）
 * @param {object} [options.headers] 额外请求头（鉴权放这里）
 * @param {number} [options.timeoutMs=8000] 超时
 * @returns {{open: Function}} 客户端
 */
export function createSessionClient({ url = SESSION_ENDPOINT, fetchImpl, headers = {}, timeoutMs = 8000 } = {}) {
  /**
   * 申请一段会话。
   *
   * @param {object} [options]
   * @param {string} [options.resume] 想续用的旧 threadId（服务端认识就复用）
   * @param {string} [options.scope] 会话归属域（'agui' | 'a2ui'）
   * @returns {Promise<{ok: boolean, status: number, session: object|null, error: string|null}>} 申请结果
   */
  async function open(options = {}) {
    const doFetch = fetchImpl || (typeof fetch === 'function' ? fetch : null)
    const base = { ok: false, status: 0, session: null, error: null }
    if (!doFetch) return { ...base, error: '当前环境没有 fetch' }

    const body = { resume: options.resume || null, scope: options.scope || 'agui' }
    { const _t = traceLine('F', `⓪ [前端·申请会话] POST ${url} —— threadId 由后端下发，前端只负责要`, body); if (_t) console.log(..._t) }

    const controller = typeof AbortController === 'function' ? new AbortController() : null
    const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null
    let res
    try {
      res = await doFetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json', ...headers },
        body: JSON.stringify(body),
        signal: controller?.signal,
      })
    } catch (err) {
      if (timer) clearTimeout(timer)
      const aborted = err?.name === 'AbortError'
      return { ...base, error: aborted ? `会话申请超时（${timeoutMs}ms）` : `会话申请失败：${err?.message || err}` }
    }
    if (timer) clearTimeout(timer)
    if (!res.ok) return { ...base, status: res.status, error: `会话接口 HTTP ${res.status}` }

    try {
      const payload = await res.json()
      /* 有的服务只把 id 放在响应头里，两处都认 */
      const threadId = payload?.threadId || res.headers?.get?.('x-agent-thread') || null
      if (!threadId) return { ...base, status: res.status, error: '会话接口没有返回 threadId' }
      { const _t = traceLine('F', '   ⓪↩ 会话已下发：后端返回 threadId（前端不自己造，原样收下）', { ...payload, threadId }); if (_t) console.log(..._t) }
      return { ok: true, status: res.status, session: { ...payload, threadId }, error: null }
    } catch (err) {
      return { ...base, status: res.status, error: `会话结果解析失败：${err?.message || err}` }
    }
  }

  return { open }
}

/** 会话客户端默认实例（mock 模式下注入模拟 fetch） */
export function createDefaultSessionClient(options = {}) {
  return createSessionClient({
    /* 只从 shared/runtime 槽位取实现：本文件不知道它来自 backend/，也不知道是不是真网络。
       槽位为空（换真后端且未装配）时 fetchImpl 为 null，自动退回原生 fetch。 */
    ...(isMockUrl(SESSION_ENDPOINT) ? { fetchImpl: getMockFetch() } : {}),
    ...options,
  })
}
