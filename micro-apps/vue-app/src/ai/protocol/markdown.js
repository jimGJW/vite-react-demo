/**
 * markdown.js · 轻量 Markdown 解析（纯函数 · 零依赖 · 输出结构化 block）
 * ===============================================================
 * 为什么文案不能直接当纯文本塞进 div：
 *   Agent 的输出天然带标题、列表、表格、代码块，纯文本会把结构全丢掉。
 * 为什么不用 v-html：
 *   模型输出是不可信内容，HTML 注入等于把 XSS 交出去。
 *   本文件输出的是**结构化 block**（不是 HTML 字符串），
 *   由 Vue 模板逐块渲染，全程不碰 v-html —— 默认就是安全的。
 *
 * 支持的语法（够用即止，与 React 端 react-markdown + remark-gfm 的常用子集对齐）：
 *   标题 # ## ### · 无序列表 - · 有序列表 1. · 引用 > · 代码块 ```
 *   表格 | a | b | · 分隔线 --- · 段落 · 行内 **粗体** *斜体* `代码` [文本](链接)
 */

/**
 * 行内解析：把一行文本拆成若干 { type, text, href } 片段。
 * @param {string} text 原始行文本
 * @returns {Array<{type: string, text: string, href?: string}>} 片段列表
 */
export function parseInline(text) {
  const out = []
  const src = String(text ?? '')
  /* 一次扫描，命中优先级：代码 > 链接 > 粗体 > 斜体 */
  const re = /(`[^`]+`)|(\[[^\]]+\]\([^)]+\))|(\*\*[^*]+\*\*)|(\*[^*\s][^*]*\*)/g
  let last = 0
  let m = re.exec(src)
  while (m) {
    if (m.index > last) out.push({ type: 'text', text: src.slice(last, m.index) })
    const token = m[0]
    if (token.startsWith('`')) {
      out.push({ type: 'code', text: token.slice(1, -1) })
    } else if (token.startsWith('[')) {
      const mm = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
      if (mm) out.push({ type: 'link', text: mm[1], href: mm[2] })
      else out.push({ type: 'text', text: token })
    } else if (token.startsWith('**')) {
      out.push({ type: 'bold', text: token.slice(2, -2) })
    } else {
      out.push({ type: 'italic', text: token.slice(1, -1) })
    }
    last = m.index + token.length
    m = re.exec(src)
  }
  if (last < src.length) out.push({ type: 'text', text: src.slice(last) })
  return out.length ? out : [{ type: 'text', text: '' }]
}

/**
 * 解析整篇 Markdown。
 * @param {string} source Markdown 原文
 * @returns {Array<object>} block 列表
 */
export function parseMarkdown(source) {
  const lines = String(source ?? '').split('\n')
  const blocks = []
  let i = 0

  const isTableSep = (line) => /^\s*\|?[\s:-]*\|[\s:|-]*$/.test(line) && line.includes('-')

  while (i < lines.length) {
    const line = lines[i]

    /* 空行：跳过 */
    if (!line.trim()) {
      i += 1
      continue
    }

    /* 代码块 ``` */
    if (/^\s*```/.test(line)) {
      const lang = line.replace(/^\s*```/, '').trim()
      const buf = []
      i += 1
      while (i < lines.length && !/^\s*```/.test(lines[i])) {
        buf.push(lines[i])
        i += 1
      }
      i += 1
      blocks.push({ type: 'code', lang, text: buf.join('\n') })
      continue
    }

    /* 分隔线 --- */
    if (/^\s*(-{3,}|\*{3,}|_{3,})\s*$/.test(line)) {
      blocks.push({ type: 'hr' })
      i += 1
      continue
    }

    /* 标题 # */
    const h = line.match(/^(#{1,6})\s+(.*)$/)
    if (h) {
      blocks.push({ type: 'heading', level: h[1].length, text: h[2] })
      i += 1
      continue
    }

    /* 表格：当前行有 | 且下一行是分隔行 */
    if (line.includes('|') && i + 1 < lines.length && isTableSep(lines[i + 1])) {
      const header = splitRow(line)
      const rows = []
      i += 2
      while (i < lines.length && lines[i].includes('|') && lines[i].trim()) {
        rows.push(splitRow(lines[i]))
        i += 1
      }
      blocks.push({ type: 'table', header, rows })
      continue
    }

    /* 引用 > */
    if (/^\s*>\s?/.test(line)) {
      const buf = []
      while (i < lines.length && /^\s*>\s?/.test(lines[i])) {
        buf.push(lines[i].replace(/^\s*>\s?/, ''))
        i += 1
      }
      blocks.push({ type: 'quote', text: buf.join('\n') })
      continue
    }

    /* 列表：- 或 1. */
    if (/^\s*([-*+]|\d+\.)\s+/.test(line)) {
      const ordered = /^\s*\d+\.\s+/.test(line)
      const items = []
      while (i < lines.length && /^\s*([-*+]|\d+\.)\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*([-*+]|\d+\.)\s+/, ''))
        i += 1
      }
      blocks.push({ type: 'list', ordered, items })
      continue
    }

    /* 段落：连续非空行合并 */
    const buf = []
    while (
      i < lines.length
      && lines[i].trim()
      && !/^(#{1,6})\s/.test(lines[i])
      && !/^\s*```/.test(lines[i])
      && !/^\s*>\s?/.test(lines[i])
      && !/^\s*([-*+]|\d+\.)\s+/.test(lines[i])
      && !(lines[i].includes('|') && i + 1 < lines.length && isTableSep(lines[i + 1]))
    ) {
      buf.push(lines[i])
      i += 1
    }
    if (buf.length) blocks.push({ type: 'paragraph', text: buf.join('\n') })
    else i += 1
  }

  return blocks
}

/** 拆表格行：去掉首尾竖线后按 | 切 */
function splitRow(line) {
  return line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((c) => c.trim())
}
