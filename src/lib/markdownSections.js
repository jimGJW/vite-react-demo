/**
 * Markdown 章节切分器（纯函数 · 零依赖）
 * ===============================================================
 * 用途：把归档的 Markdown 文档（docs/FRONTEND-AI-GUIDE.md）切成「一级章节」，
 * 供 /ai-guide 页面按分类分页签展示 —— 文档是唯一真源，页面自动跟随，
 * 改文档不用改页面代码。
 *
 * 规则：
 *   · 以「## 标题」切分章节（文档自身的 # 一级标题与前言元信息归入第 0 章「前言」）
 *   · 章节 id 由序号 + 标题 slug 组成（稳定、可做锚点）
 *   · 每章保留原始 Markdown 文本，交给 react-markdown 渲染
 */

/** 生成 URL 安全 slug（中文保留，空格与符号转 -） */
export function slugify(title, index) {
  const base = String(title || '')
    .trim()
    .toLowerCase()
    .replace(/[^\w\u4e00-\u9fa5]+/g, '-')
    .replace(/^-+|-+$/g, '')
  return `sec-${index + 1}${base ? `-${base}` : ''}`
}

/**
 * 切分 Markdown 为章节数组。
 * @param {string} md 原始 markdown 文本
 * @returns {{ id: string, title: string, body: string, index: number }[]}
 */
export function splitSections(md) {
  const lines = String(md || '').split('\n')
  const sections = []
  let cur = null

  for (const line of lines) {
    const m = /^##\s+(.+?)\s*$/.exec(line)
    if (m) {
      if (cur) sections.push(cur)
      cur = { title: m[1], body: [] }
      continue
    }
    if (!cur) cur = { title: '', body: [] }
    cur.body.push(line)
  }
  if (cur) sections.push(cur)

  return sections.map((s, i) => ({
    id: slugify(s.title, i),
    title: s.title,
    body: s.body.join('\n').trim(),
    index: i,
  }))
}

/**
 * 章节内按「空行分块」，供搜索过滤使用。
 * @returns {string[]} 文本块数组（标题行也包含在内，便于连带显示）
 */
export function splitBlocks(markdown) {
  return String(markdown || '')
    .split(/\n{2,}/)
    .map((x) => x.trim())
    .filter(Boolean)
}

/** 块级过滤：命中关键词的块保留（不区分大小写）；空关键词原样返回 */
export function filterBlocks(blocks, keyword) {
  const kw = String(keyword || '').trim().toLowerCase()
  if (!kw) return blocks
  return blocks.filter((b) => b.toLowerCase().includes(kw))
}

/** 统计：文档里的表格行数（GFM 表格分隔行不计），用于 KPI 展示 */
export function countTableRows(markdown) {
  const lines = String(markdown || '').split('\n')
  let rows = 0
  for (const line of lines) {
    const isRow = /^\s*\|.*\|\s*$/.test(line)
    const isSep = /^\s*\|[\s:|-]+\|\s*$/.test(line)
    if (isRow && !isSep) rows += 1
  }
  return rows
}

/** 统计：文档里的列表项数量（- / 1. 开头），用于 KPI 展示 */
export function countListItems(markdown) {
  return String(markdown || '')
    .split('\n')
    .filter((l) => /^\s*([-*+]|\d+\.)\s+\S/.test(l)).length
}
