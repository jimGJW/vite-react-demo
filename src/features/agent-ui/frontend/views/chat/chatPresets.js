/**
 * frontend/views/chat/chatPresets.js · 预置问题的归一化
 * ===============================================================
 * 【它解决什么】
 * 「试试这样问」这套预置问题有两种条目形态：
 *   · 字符串 —— 示例问题 / 随便问这类「一句话」
 *   · 对象   —— 实战案例 { id, zh, group, userText }
 *
 * 空状态引导卡（ChatSuggestions）与开发者选项（ChatDevPanel）都要渲染它们，
 * 但显示策略不同：
 *   · 引导卡 —— 显示**完整问句**（卡片宽，句子短一点没关系）
 *   · 开发者选项 —— 显示**短标题**（浮层窄，而且要按岗位分组）
 *
 * 所以归一化放在这里，两边共用一份，分类结构也就天然一致。
 *
 * 【边界】
 * 纯函数：不认识 React、不认识协议、不内置任何业务文案。
 */

/**
 * 把一组预置问题归一化成统一形状。
 *
 * @param {Array<{label: string, items: Array<string|object>}>} groups 原始分组
 * @returns {Array<{key: string, label: string, items: Array<{key: string, label: string, text: string, hint: string, group: string}>}>}
 *   归一化后的分组（空分组会被丢掉）
 */
export function normalizePresetGroups(groups) {
  const out = []
  for (const group of groups || []) {
    const items = []
    for (const item of group?.items || []) {
      if (typeof item === 'string') {
        const text = item.trim()
        if (text) items.push({ key: text, label: text, text, hint: text, group: '' })
        continue
      }
      if (!item) continue
      const text = String(item.userText || '').trim()
      if (!text) continue
      const short = String(item.zh || '').trim()
      items.push({
        key: item.id || text,
        /* 短标题优先（岗位名），没有就退回完整问句 */
        label: short || text,
        text,
        /* 提示里带上完整问句，鼠标悬停能看清 */
        hint: short ? `${short} · ${text}` : text,
        group: String(item.group || ''),
      })
    }
    if (items.length) out.push({ key: group.label, label: group.label, items })
  }
  return out
}

/**
 * 在归一化后的条目里按关键词筛（标题与问句都参与匹配）。
 *
 * @param {Array<object>} groups 归一化后的分组
 * @param {string} keyword 关键词（空 = 不筛）
 * @returns {Array<object>} 筛后的分组（空分组会被丢掉）
 */
export function filterPresetGroups(groups, keyword) {
  const kw = String(keyword || '').trim().toLowerCase()
  if (!kw) return groups
  return groups
    .map((g) => ({
      ...g,
      items: g.items.filter((it) => `${it.label} ${it.text}`.toLowerCase().includes(kw)),
    }))
    .filter((g) => g.items.length)
}
