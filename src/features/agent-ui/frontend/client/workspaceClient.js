/**
 * frontend/client/workspaceClient.js · 企业场景接口（前端唯一入口）
 * ===============================================================
 * AI 工作台的四个场景全部走真后端，前端不维护任何业务数据：
 *   · 知识库    GET  /api/kb/documents  · GET  /api/kb/search?keyword=&limit=
 *   · 数据洞察  GET  /api/data/metrics  · POST /api/data/query  { question }
 *   · 工作流    GET  /api/workflows     · POST /api/workflows/{id}/run
 *   · 运行记录  GET  /api/observability/tools/list?limit=
 *
 * 【为什么统一在这里发请求】
 * 与 toolsClient 同一套路：dev 走 vite 代理 /api/back-ai → 后端 /api；
 * 直连部署时后端就是 /api。逐个小候选地址回退，避免环境差异导致整块为空。
 * 后端不可用时如实返回 error，由页面显示降级态 —— 绝不编造文档 / 指标 / 流程。
 *
 * 【注意】data/query 的参数是 question（自然语言），后端从问句里识别指标与区域，
 * 不是 metric / dimension。前端只把用户选中的指标拼成问句，不自己算数。
 */
const PREFIXES = ['/api/back-ai', '/api']
const TIMEOUT_MS = 8000

/**
 * 发一次请求，逐个候选前缀回退。
 * @param {string} path 以 / 开头的后端路径
 * @param {object} [options] { method, body }
 * @returns {Promise<{ok: boolean, data?: any, error?: string}>} 统一结果
 */
async function request(path, { method = 'GET', body } = {}) {
  let lastError = ''
  for (const prefix of PREFIXES) {
    const controller = typeof AbortController === 'function' ? new AbortController() : null
    const timer = controller ? setTimeout(() => controller.abort(), TIMEOUT_MS) : null
    try {
      const res = await fetch(`${prefix}${path}`, {
        method,
        headers: {
          Accept: 'application/json',
          ...(body ? { 'Content-Type': 'application/json' } : {}),
        },
        ...(body ? { body: JSON.stringify(body) } : {}),
        ...(controller ? { signal: controller.signal } : {}),
      })
      if (!res.ok) {
        lastError = `HTTP ${res.status}`
        continue
      }
      const data = await res.json()
      return { ok: true, data }
    } catch (err) {
      lastError = err?.name === 'AbortError'
        ? `请求超时（${TIMEOUT_MS}ms）`
        : (err?.message || '网络异常')
    } finally {
      if (timer) clearTimeout(timer)
    }
  }
  return { ok: false, error: lastError || '请求失败' }
}

/** 知识库全部文档（12 篇真源，含分类 / 标签 / 正文 / 更新日期） */
export function fetchKbDocuments() {
  return request('/kb/documents')
}

/** 按关键词检索知识库；后端返回命中文档与分词结果 */
export function searchKb(keyword, limit = 10) {
  const qs = new URLSearchParams({ keyword: String(keyword || ''), limit: String(limit) })
  return request(`/kb/search?${qs.toString()}`)
}

/** 指标定义（销售额 / 订单量 / 活跃用户数 / 退款金额 + 可选维度） */
export function fetchDataMetrics() {
  return request('/data/metrics')
}

/** 自然语言问数：question 由前端按选中的指标拼出，数值与结论全由后端给 */
export function queryData(question) {
  return request('/data/query', { method: 'POST', body: { question: String(question || '') } })
}

/** 工作流定义 + 在途实例 */
export function fetchWorkflows() {
  return request('/workflows')
}

/** 发起一条工作流：真后端按节点依次执行并返回每步状态 */
export function runWorkflow(workflowId, payload = {}) {
  return request(`/workflows/${encodeURIComponent(workflowId)}/run`, {
    method: 'POST',
    body: payload,
  })
}

/** 工具调用留痕（可观测） */
export function fetchToolCalls(limit = 10) {
  const qs = new URLSearchParams({ limit: String(limit) })
  return request(`/observability/tools/list?${qs.toString()}`)
}
