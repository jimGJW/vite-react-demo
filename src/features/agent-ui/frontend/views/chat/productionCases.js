/**
 * frontend/views/chat/productionCases.js · 生产案例派生（纯函数）
 * ===============================================================
 * 【它们是什么】
 * 真后端 back-AI 的 /api/tools 注册表里有几十个**真的能跑**的工具：天气、汇率、
 * 二维码、行情、房贷、 DNS……每个都带 demo 示例问法、真实调用量 calls 与成功率。
 * 把这份注册表派生为「生产案例」卡片 —— 点一下把 demo 原文送进对话，
 * 真后端真的调用工具、返回真实数据，前端再用 ToolResultCard 渲染结果。
 *
 * 【为什么不放 backend/data 里当静态案例】
 * 静态回放脚本再逼真也是假的（帧表手写、数字写死）。这里的数据 100% 来自后端
 * 注册表，后端加一个工具，案例库下次打开就多一张卡；后端下线就没有案例 ——
 * 绝不编一个假工具出来凑数。
 *
 * 【边界】
 * 纯函数、零依赖、不 import client/backend：只吃页面层传入的 tools 数组，
 * 不自己发请求、不维护第二份名单、不编排行榜文案（排序用后端 calls 字段）。
 */

/** 从后端 tool 映射成案例卡；只保留有示例问法的工具（没 demo 就没法「点一下直接问」） */
export function buildProductionCases(tools) {
  if (!Array.isArray(tools)) return []
  return tools
    .filter((tool) => tool && typeof tool === 'object' && tool.demo)
    .map((tool) => ({
      id: tool.id || tool.name,
      zh: tool.zh || tool.name || tool.id,
      group: tool.group || '其他',
      demo: tool.demo,
      desc: tool.desc || '',
      calls: Number(tool.calls) || 0,
      successRate: Number.isFinite(Number(tool.successRate)) ? Number(tool.successRate) : null,
      online: Boolean(tool.online),
      source: tool.source || '',
    }))
    .filter((item) => item.id)
    .sort((a, b) => b.calls - a.calls)
}

/** 分组：分组名从数据派生，不在前端写死分组表 */
export function groupProductionCases(cases) {
  const groups = new Map()
  for (const item of cases || []) {
    const key = item.group || '其他'
    if (!groups.has(key)) groups.set(key, [])
    groups.get(key).push(item)
  }
  return [...groups.entries()].map(([group, items]) => ({ group, items }))
}

/** 展示用的调用量文案：用后端真实字段，不四舍五入成「上千次」这种模糊说法 */
export function formatCalls(calls) {
  const n = Number(calls)
  if (!Number.isFinite(n) || n <= 0) return '—'
  return n >= 10000 ? `${(n / 10000).toFixed(1)} 万次` : `${n} 次`
}

/** 展示用的成功率文案：后端没给就留空，不猜 */
export function formatSuccessRate(rate) {
  const n = Number(rate)
  if (!Number.isFinite(n) || n < 0) return ''
  return `成功率 ${n.toFixed(1)}%`
}
