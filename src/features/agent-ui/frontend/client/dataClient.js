/**
 * 【FE-04 · 前端学习注意点：数据接口与推理接口是两个服务】
 * 现象：dataClient 取的是「哪份数字」，agentClient / turnClient 取的是「哪句回答」，
 *       两个客户端不共用 url，也不互相调用。
 * 为什么：混成一个接口后，权限、缓存、超时、降级策略全不一样却被迫同步；
 *       指标接口可以缓存 5 分钟，推理接口一秒都不能缓存。
 * 判断标准：看 url 就能说出它属于哪个服务；页面默认路径只依赖推理接口，
 *       数据接口仅作为「业务数据也走接口」的演示保留。
 * 真项目等价物：GET /api/metrics（指标服务）与 POST /api/agent/run（Agent 服务）。
 * 关联守卫：agent-mock.test.mjs 端点清单引用完整性。
 */

/**
 * dataClient.js · 业务数据客户端（图表 / 表格 / 文案里的数字都从这里来）
 * =================================================================
 * 为什么要有这一层：
 *   以前渠道营收、每日新增这些数值写在前端常量里，图表用一份、文案里再手写一份，
 *   改一个数要同步五处，早晚对不上。现在数值只存在「后端」，前端要用数字就发一次请求：
 *
 *     页面挂载 ──▶ dataClient.load()  ──▶ { datasets, stamp }
 *                        │
 *                 真发一次请求（mock:// 时由 shared/runtime 注入的模拟 fetch 接管）
 *
 * 和 turnClient / agentClient 的分工：
 *   turnClient   发「用户那句话」，收回**答案**（由服务端查库后生成，前端不算数）
 *   agentClient  发「用户那句话」，收回**协议字节**（SSE / NDJSON / 文本）
 *   dataClient   发「我要哪份数据」，收回**数字**（JSON）
 *   真项目里分别是 /api/agent/run、/api/agent/stream、/api/metrics 三个服务。
 *
 * ⚠️ 两个演示页默认不用它：答案里的数字由后端 Agent 自己查库，不经过浏览器。
 *    这一层保留给「前端要单独画一张指标卡」的场景做接口演示。
 *
 * 换真后端只改 url：`createDataClient({ url: '/api/metrics' })`，其余代码不动。
 */

import { isMockUrl } from './mockUrl.js'

/** 默认数据端点：mock 后端里的「数据库查询接口」 */
export const DATA_ENDPOINT = 'mock://data/metrics'

/* 历史导出名保留：useAgentData 与包入口仍从本模块取，实现在 mockUrl.js 唯一一份 */
export { isMockUrl }

/**
 * 由「全量地址 + 指标名」拼出单指标地址。
 * @param {string} base 全量地址（如 mock://data/metrics）
 * @param {string} [name] 指标名（如 revenue）；不传则返回全量地址
 * @returns {string} 单指标地址
 */
export function datasetUrl(base, name) {
  const url = String(base || DATA_ENDPOINT)
  if (!name) return url
  return url.replace(/\/[^/?#]+(?=[?#]|$)/, `/${encodeURIComponent(name)}`)
}

/**
 * 创建数据客户端。
 *
 * @param {object} [options]
 * @param {string} [options.url='mock://data/metrics'] 数据端点
 * @param {object} [options.headers] 额外请求头（鉴权放这里）
 * @param {Function} [options.fetchImpl] 注入 fetch（mock / 单测）
 * @param {number} [options.timeoutMs=8000] 超时
 * @returns {{load: Function}} 客户端
 */
export function createDataClient({ url = DATA_ENDPOINT, headers = {}, fetchImpl, timeoutMs = 8000 } = {}) {
  /**
   * 取数。
   * @param {string} [name] 只要某一份指标时传它；不传则拉全量
   * @returns {Promise<{ok: boolean, status: number, datasets: object|null, dataset: object|null,
   *   stamp: string|null, error: string|null}>} 结果
   */
  async function load(name) {
    const doFetch = fetchImpl || (typeof fetch === 'function' ? fetch : null)
    const base = { ok: false, status: 0, datasets: null, dataset: null, stamp: null, error: null }
    if (!doFetch) return { ...base, error: '当前环境没有 fetch' }

    const controller = typeof AbortController === 'function' ? new AbortController() : null
    const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null
    let res
    try {
      res = await doFetch(datasetUrl(url, name), {
        method: 'GET',
        headers: { Accept: 'application/json', ...headers },
        signal: controller?.signal,
      })
    } catch (err) {
      if (timer) clearTimeout(timer)
      const aborted = err?.name === 'AbortError'
      return { ...base, error: aborted ? `取数超时（${timeoutMs}ms）` : `取数失败：${err?.message || err}` }
    }
    if (timer) clearTimeout(timer)

    if (!res.ok) {
      const detail = await res.text().catch(() => '')
      return {
        ...base,
        status: res.status,
        error: `数据接口 HTTP ${res.status}${detail ? ` · ${detail.slice(0, 120)}` : ''}`,
      }
    }

    try {
      const body = await res.json()
      /* 两种返回都认：单指标 { dataset } / 全量 { datasets } */
      const datasets = body?.datasets || (body?.dataset ? { [body.dataset.name]: body.dataset } : null)
      return {
        ok: Boolean(datasets),
        status: res.status,
        datasets,
        dataset: body?.dataset || null,
        stamp: body?.stamp || null,
        error: datasets ? null : '数据接口返回里没有 datasets',
      }
    } catch (err) {
      return { ...base, status: res.status, error: `数据解析失败：${err?.message || err}` }
    }
  }

  return { load }
}
