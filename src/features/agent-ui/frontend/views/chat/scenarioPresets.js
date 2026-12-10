/**
 * frontend/views/chat/scenarioPresets.js · 场景预设的归一化
 * ===============================================================
 * 【真实产品里这是什么】
 * 助手顶部那个「场景 / 角色」切换：选「经营分析」就只显示营收、趋势这类问法，
 * 选「日常办公」就换成周报、排班。用户不用从头想「我该问什么」。
 *
 * 【真源从哪来】
 * 场景分组由**后端 catalog** 提供，前端只按 question/label 形状归一：
 *   · caseEntries（业务案例快捷入口，label + question）
 *   · intentExamples（意图例句，字符串）
 *   · generalExamples（基础应答例句，字符串）
 * 本文件不内置任何业务问句，也不认识具体场景名 —— 分组标题由调用方给。
 *
 * 【边界】纯函数，不认识 React / 协议 / 存储。
 */

/**
 * 把一组「条目」归一成 { key, label, text }。
 * 兼容三种形状：字符串、{ label, question }、{ zh, userText }（workCase）。
 * @param {Array<*>} items 原始条目
 * @returns {Array<{key: string, label: string, text: string}>} 归一条目
 */
export function normalizeScenarioItems(items) {
  const out = []
  for (const item of items || []) {
    if (typeof item === 'string') {
      const text = item.trim()
      if (text) out.push({ key: text, label: text, text })
      continue
    }
    if (!item) continue
    const text = String(item.question || item.userText || item.text || '').trim()
    if (!text) continue
    const label = String(item.label || item.zh || text).trim()
    out.push({ key: String(item.id || text), label, text })
  }
  return out
}

/**
 * 从 catalog 的多个字段派生场景分组（顺序稳定，空组丢弃）。
 * @param {object} catalog 目录对象
 * @param {Array<{label: string, field: string}>} definitions 分组定义
 * @returns {Array<{label: string, items: Array}>} 场景分组
 */
export function buildScenarioGroups(catalog, definitions) {
  const groups = []
  for (const def of definitions || []) {
    const items = normalizeScenarioItems(catalog?.[def.field])
    if (items.length) groups.push({ label: def.label, field: def.field, items })
  }
  return groups
}
