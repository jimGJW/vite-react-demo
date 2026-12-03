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
import { resolveEndpoint } from './backendStatus.js'

/** 默认会话端点：真项目换成 /api/agent/session 即可 */
export const SESSION_ENDPOINT = 'mock://agent/session'

/** 会话列表 / 历史端点：真项目换成 /api/agent/sessions */
export const SESSIONS_ENDPOINT = 'mock://agent/sessions'

/** back-AI 真实会话端点路径（back-AI 在线时优先用它，离线回退 mock://） */
const REAL_SESSION_PATH = '/agent/session'

/** back-AI 真实会话列表路径 */
const REAL_SESSIONS_PATH = '/agent/sessions'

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
 * @param {string|Function} [options.sessionsUrl=SESSIONS_ENDPOINT] 会话列表端点
 * @param {Function} [options.fetchImpl] 注入 fetch（mock / 单测）
 * @param {object} [options.headers] 额外请求头（鉴权放这里）
 * @param {number} [options.timeoutMs=8000] 超时
 * @returns {{open: Function, list: Function, history: Function, rename: Function, remove: Function}} 客户端
 */
export function createSessionClient({
  url = SESSION_ENDPOINT,
  sessionsUrl = SESSIONS_ENDPOINT,
  fetchImpl,
  headers = {},
  timeoutMs = 8000,
} = {}) {
  /**
   * 申请一段会话。
   *
   * @param {object} [options]
   * @param {string} [options.resume] 想续用的旧 threadId（服务端认识就复用）
   * @param {string} [options.scope] 会话归属域（'agui' | 'a2ui'）
   * @returns {Promise<{ok: boolean, status: number, session: object|null, error: string|null}>} 申请结果
   */
  async function open(options = {}) {
    const base = { ok: false, status: 0, session: null, error: null }
    /* url 可以是函数：back-AI 在线走真实会话端点，离线回退 mock://（fetch 实现按实际 url 再定） */
    const targetUrl = typeof url === 'function' ? await url() : url
    const doFetch = isMockUrl(targetUrl)
      ? getMockFetch()
      : (fetchImpl || (typeof fetch === 'function' ? fetch : null))
    if (!doFetch) return { ...base, error: '当前环境没有 fetch' }

    const body = { resume: options.resume || null, scope: options.scope || 'agui' }
    { const _t = traceLine('F', `⓪ [前端·申请会话] POST ${targetUrl} —— threadId 由后端下发，前端只负责要`, body); if (_t) console.log(..._t) }

    const controller = typeof AbortController === 'function' ? new AbortController() : null
    const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null
    let res
    try {
      res = await doFetch(targetUrl, {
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

  /**
   * 发一次会话管理的请求（列表 / 历史 / 重命名 / 删除共用一套错误处理）。
   *
   * 真项目里这四个动作是四个 REST 端点；本仓库合成一个端点 + body.action。
   * 前端只发「动作 + id」，**不自己造 id、不自己拼会话内容**。
   *
   * 【为什么不在这里做「单请求降级」（11/25 改）】
   * 以前是「主端点失败就退回 mock://agent/sessions 再试一次」。看似稳妥，
   * 实际制造了**最隐蔽的一种错配**：申请会话与推理都走了真后端（threadId 由真后端发），
   * 只有列历史降级到项目内 mock —— 两边是两套会话表，按 threadId 对不上，
   * 症状就是「新建以后，历史里面没有记录」。
   *
   * 现在改由 `resolveEndpoint` 做**整条链路同源**决策：
   * 真后端能当会话中心就三项全走真后端，不能就三项全走项目内 mock。
   * 于是这里不再需要降级 —— 端点从一开始就是自洽的。
   *
   * @param {object} body 请求体 { action, scope, threadId, title }
   * @returns {Promise<{ok: boolean, status: number, data: object|null, error: string|null}>} 结果
   */
  async function send(body) {
    const primary = typeof sessionsUrl === 'function' ? await sessionsUrl() : sessionsUrl
    return post(primary, body)
  }

  /**
   * 真正发一次请求。
   * @param {string} targetUrl 请求地址
   * @param {object} body 请求体
   * @returns {Promise<{ok: boolean, status: number, data: object|null, error: string|null}>} 结果
   */
  async function post(targetUrl, body) {
    const base = { ok: false, status: 0, data: null, error: null }
    const doFetch = isMockUrl(targetUrl)
      ? getMockFetch()
      : (fetchImpl || (typeof fetch === 'function' ? fetch : null))
    if (!doFetch) return { ...base, error: '当前环境没有 fetch' }
    const controller = typeof AbortController === 'function' ? new AbortController() : null
    const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null
    let res
    try {
      res = await doFetch(targetUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json', ...headers },
        body: JSON.stringify(body),
        signal: controller?.signal,
      })
    } catch (err) {
      if (timer) clearTimeout(timer)
      const aborted = err?.name === 'AbortError'
      return { ...base, error: aborted ? `会话请求超时（${timeoutMs}ms）` : `会话请求失败：${err?.message || err}` }
    }
    if (timer) clearTimeout(timer)
    if (!res.ok) return { ...base, status: res.status, error: `会话接口 HTTP ${res.status}` }
    try {
      const data = await res.json()
      if (data?.ok === false) return { ...base, status: res.status, data, error: data.error || '会话接口返回失败' }
      return { ok: true, status: res.status, data, error: null }
    } catch (err) {
      return { ...base, status: res.status, error: `会话结果解析失败：${err?.message || err}` }
    }
  }

  return {
    open,
    /**
     * 列出某个归属域下的历史会话（侧栏的数据源）。
     * @param {object} [options] { scope }
     * @returns {Promise<{ok: boolean, data: object|null, error: string|null}>} data.sessions 是会话摘要数组
     */
    list(options = {}) {
      return send({ action: 'list', scope: options.scope || 'agui' })
    },
    /**
     * 取某段会话的完整对话记录（回看历史用）。
     * @param {object} options { threadId }
     * @returns {Promise<{ok: boolean, data: object|null, error: string|null}>} data.history 是轮次数组
     */
    history(options = {}) {
      return send({ action: 'history', threadId: options.threadId || '' })
    },
    /**
     * 重命名一段会话。
     * @param {object} options { threadId, title }
     * @returns {Promise<{ok: boolean, data: object|null, error: string|null}>} 结果
     */
    rename(options = {}) {
      return send({ action: 'rename', threadId: options.threadId || '', title: options.title || '' })
    },
    /**
     * 删除一段会话。
     * @param {object} options { threadId }
     * @returns {Promise<{ok: boolean, data: object|null, error: string|null}>} 结果
     */
    remove(options = {}) {
      return send({ action: 'delete', threadId: options.threadId || '' })
    },
  }
}

/** 会话客户端默认实例（mock 模式下注入模拟 fetch） */
export function createDefaultSessionClient(options = {}) {
  return createSessionClient({
    /* back-AI 在线优先调真实端点，离线自动回退 mock://（fetch 实现按实际 url 再定） */
    url: () => resolveEndpoint(SESSION_ENDPOINT, REAL_SESSION_PATH),
    sessionsUrl: () => resolveEndpoint(SESSIONS_ENDPOINT, REAL_SESSIONS_PATH),
    ...options,
  })
}
