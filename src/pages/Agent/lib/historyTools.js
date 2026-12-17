/**
 * historyTools.js · 执行历史的筛选 / 导出 / 统计（纯函数 · 零 React · 可单测）
 * ===============================================================
 * 做什么：把「历史搜索筛选、结果导出、成功率汇总」从组件里抽出来，
 *        组件只负责把 state 传进来、把结果渲染出去。
 *
 * 数据来源：history 数组来自 UniversalPageAgent 的真实执行记录，
 *        本文件只派生视图，不新增任何执行数据。
 *
 * 改坏影响：历史筛选结果不符、导出内容缺字段、统计口径与已有 useMemo 不一致。
 */

/** 单条历史是否全成功（与原 AgentHistory 口径一致：有动作且失败为 0） */
export function isAllSuccess(item) {
  const results = item?.results || []
  if (!results.length) return false
  return results.every((r) => !!r?.result?.ok)
}

/** 单条历史是否全失败（有动作且无成功） */
export function isAllFail(item) {
  const results = item?.results || []
  if (!results.length) return false
  return results.every((r) => !r?.result?.ok)
}

/**
 * 按状态 + 关键字筛选历史。
 * @param {Array} items 历史数组（新在前）
 * @param {{status?: 'all'|'success'|'fail'|'error', query?: string}} options 筛选条件
 * @returns {Array} 筛选后的数组（不改原数组）
 */
export function filterHistory(items = [], { status = 'all', query = '' } = {}) {
  const kw = typeof query === 'string' ? query.trim().toLowerCase() : ''
  return items.filter((item) => {
    if (status === 'success' && !isAllSuccess(item)) return false
    if (status === 'fail' && !isAllFail(item)) return false
    if (status === 'error' && !item?.error) return false
    if (!kw) return true
    const haystack = [item?.task, item?.summary, item?.error, ...(item?.actions || []).map((a) => a?.type)]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()
    return haystack.includes(kw)
  })
}

/**
 * 历史导出为 JSON 字符串（字段稳定、可回溯）。
 * 只导出真实存在的字段，不补编造值。
 * @param {Array} items 历史数组
 * @returns {string} 格式化 JSON
 */
export function exportHistoryJson(items = []) {
  const rows = items.map((item) => ({
    task: item?.task ?? '',
    timestamp: item?.timestamp ?? '',
    summary: item?.summary ?? '',
    fromVoice: !!item?.fromVoice,
    error: item?.error ?? null,
    actions: (item?.actions || []).map((a, i) => ({
      type: a?.type,
      text: a ? a.type : '',
      ok: !!item?.results?.[i]?.result?.ok,
      result: item?.results?.[i]?.result ?? null,
    })),
  }))
  return JSON.stringify({ version: 1, count: rows.length, items: rows }, null, 2)
}

/**
 * 汇总统计（与 UniversalPageAgent 现有 useMemo 口径一致）。
 * @param {Array} items 历史数组
 * @returns {{total:number, totalActions:number, successActions:number, failActions:number, voiceCount:number, successRate:number|null}}
 */
export function summarizeHistory(items = []) {
  let totalActions = 0
  let successActions = 0
  let failActions = 0
  let voiceCount = 0
  for (const item of items) {
    if (item?.fromVoice) voiceCount += 1
    for (const r of item?.results || []) {
      totalActions += 1
      if (r?.result?.ok) successActions += 1
      else failActions += 1
    }
  }
  const successRate = totalActions > 0 ? Math.round((successActions / totalActions) * 100) : null
  return { total: items.length, totalActions, successActions, failActions, voiceCount, successRate }
}
