/**
 * frontend/client/toolsClient.js · 后端工具目录读取（前端唯一入口）
 * ===============================================================
 * 工具的完整名单、示例问法、在线状态都由后端注册表下发（GET /api/tools）。
 * 这里只做地址回退、结构校验与请求合并，前端任何组件都不维护第二份工具名单 ——
 * 后端加了工具，快捷面板、生产案例与清单弹框下次打开就都能看到。
 *
 * 【为什么要并发去重 + 短缓存】（12/09）
 * 一页里同时挂了三个消费方：快捷面板 hook、生产案例 hook、清单弹框。
 * 它们各自在挂载时拉一次，旧代码会让同一个 /api/tools 一秒打三遍。
 * 工具目录是低频配置：10 秒内的重复请求合并为一次，重试（reload）可强制刷新。
 */
const ENDPOINTS = ['/api/back-ai/tools', '/api/tools']
const TOOLS_TTL = 10_000

let inFlight = null
let cachedAt = 0
let cachedResult = null

/**
 * 真正发请求：逐个小候选地址重试，兼容 dev 代理 / 直连部署。
 * @returns {Promise<{ok: boolean, data?: object, error?: string}>} 结果
 */
async function rawFetchTools() {
  let lastError = ''
  for (const url of ENDPOINTS) {
    try {
      const res = await fetch(url, { headers: { Accept: 'application/json' } })
      if (!res.ok) {
        lastError = `HTTP ${res.status}`
        continue
      }
      const data = await res.json()
      if (Array.isArray(data?.tools)) return { ok: true, data }
      lastError = '返回结构里没有 tools 数组'
    } catch (err) {
      lastError = err?.message || '网络异常'
    }
  }
  return { ok: false, error: lastError || '请求失败' }
}

/**
 * 拉取后端工具目录（并发去重 + 10 秒缓存；失败不缓存，便于下次重试）。
 * @param {boolean} [force=false] 强制刷新（点「重试」时传 true）
 * @returns {Promise<{ok: boolean, data?: object, error?: string}>} 结果
 */
export function fetchTools(force = false) {
  const now = Date.now()
  if (!force && cachedResult && now - cachedAt < TOOLS_TTL) {
    return Promise.resolve(cachedResult)
  }
  /* 并发去重：多个 hook 同一时刻挂载只发一次；强制刷新也复用正在飞的那次 */
  if (inFlight) return inFlight

  inFlight = rawFetchTools().then((res) => {
    if (res.ok) {
      cachedResult = res
      cachedAt = Date.now()
    }
    return res
  }).finally(() => {
    inFlight = null
  })
  return inFlight
}
