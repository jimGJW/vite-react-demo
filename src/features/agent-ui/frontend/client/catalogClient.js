/**
 * frontend/client/catalogClient.js · 目录数据接入层（浏览器侧）
 * ===============================================================
 * 【为什么单独一层】
 * 页面上的示例问题、8 个实战案例、5 段场景脚本、SSE 文档示例、回答来源下拉，
 * 全是**内容数据**，真项目里来自 CMS / 配置接口。以前页面直接 import 案例文件，
 * 等于把内容编译进 bundle；现在只有这一层知道数据从哪个 url 来。
 *
 * 【SSR 注水】
 * 真实产品里首屏不能等接口回来再画：服务端渲染时会先查一次内容库，
 * 把结果序列化进 HTML（`window.__CATALOG__`），客户端 hydrate 后直接复用。
 * 这里用 `hydrateCatalog()` / `readHydration()` 复刻这条链路：
 *   · Node 侧（ssr-smoke / 真实 SSR）→ 渲染前由服务端调 hydrateCatalog；
 *   · 浏览器侧 → 先读注水快照，随后 useCatalog 再发一次真请求刷新。
 * 前端代码里没有、也不该有任何内容数据字面量。
 */
import { getMockFetch } from '@/features/agent-ui/shared/runtime.js'
import { hydrateCatalog, readHydration } from '@/features/agent-ui/shared/hydration.js'
import { traceLine } from '@/features/agent-ui/shared/trace.js'
import { isMockUrl } from './mockUrl.js'

/** 默认目录端点：真项目换成 /api/catalog 即可，其余代码不动 */
export const CATALOG_ENDPOINT = 'mock://catalog'

/* 注水契约在 shared/hydration.js，这里转出方便页面统一从 client 层引用 */
export { hydrateCatalog, readHydration }

/**
 * 创建目录客户端。
 * @param {object} [options]
 * @param {string} [options.url=CATALOG_ENDPOINT] 目录端点
 * @param {Function} [options.fetchImpl] 注入 fetch（mock / 单测）
 * @param {object} [options.headers] 额外请求头
 * @param {number} [options.timeoutMs=8000] 超时
 * @returns {{load: Function}} 客户端
 */
export function createCatalogClient({ url = CATALOG_ENDPOINT, fetchImpl, headers = {}, timeoutMs = 8000 } = {}) {
  /**
   * 取目录。
   * @returns {Promise<{ok: boolean, status: number, payload: object|null, error: string|null}>} 结果
   */
  async function load() {
    const doFetch = fetchImpl || (typeof fetch === 'function' ? fetch : null)
    const base = { ok: false, status: 0, payload: null, error: null }
    if (!doFetch) return { ...base, error: '当前环境没有 fetch' }

    { const _t = traceLine('F', `② GET ${url}（目录接口：页面 chips / 案例库 / 端点清单全部来自这里）`); if (_t) console.log(..._t) }
    const controller = typeof AbortController === 'function' ? new AbortController() : null
    const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null
    let res
    try {
      res = await doFetch(url, {
        method: 'GET',
        headers: { Accept: 'application/json', ...headers },
        signal: controller?.signal,
      })
    } catch (err) {
      if (timer) clearTimeout(timer)
      const aborted = err?.name === 'AbortError'
      return { ...base, error: aborted ? `目录接口超时（${timeoutMs}ms）` : `目录接口请求失败：${err?.message || err}` }
    }
    if (timer) clearTimeout(timer)

    if (!res.ok) return { ...base, status: res.status, error: `目录接口 HTTP ${res.status}` }
    try {
      const payload = await res.json()
      if (!payload?.catalogs) return { ...base, status: res.status, error: '目录接口返回里没有 catalogs' }
      { const _t = traceLine('F', '   ②↩ 目录返回：useCatalog 标 source="http"，页面拿到示例问题/案例/端点清单', {
        scopes: Object.keys(payload.catalogs || {}),
        endpoints: (payload.endpoints || []).length,
        intents: (payload.intents || []).length,
        domains: (payload.domains || []).length,
      }); if (_t) console.log(..._t) }
      return { ok: true, status: res.status, payload, error: null }
    } catch (err) {
      return { ...base, status: res.status, error: `目录解析失败：${err?.message || err}` }
    }
  }

  return { load }
}

/** 目录客户端默认实例（mock 模式下注入模拟 fetch） */
export function createDefaultCatalogClient(options = {}) {
  return createCatalogClient({
    /* 只从 shared/runtime 槽位取实现：本文件不知道它来自 backend/，也不知道是不是真网络。
       槽位为空（换真后端且未装配）时 fetchImpl 为 null，createCatalogClient 自动退回原生 fetch。 */
    ...(isMockUrl(CATALOG_ENDPOINT) ? { fetchImpl: getMockFetch() } : {}),
    ...options,
  })
}
