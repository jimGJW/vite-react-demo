/**
 * frontend/views/chat/messageText.js · 答复正文的轻量结构化解析
 * ===============================================================
 * 【真实产品里为什么需要】
 * 后端返回的答案往往是一段段纯文本：键值、逗号分隔的要点、编号列表、
 * Markdown 表格。直接塞进一个 white-space: pre-wrap 的 div，用户看到的就是
 * 一长串——数据都在，但没法扫读。
 *
 * 这里不引入 Markdown 依赖，也不改后端数据：只把文本切成几类可渲染的块，
 * 让界面能像主流助手那样给出「标题 / 要点 / 键值卡 / 表格 / 来源」布局。
 *
 * 【边界】
 * 纯函数、零依赖、不认识业务：只认标点与常见 Markdown 形状。
 */
const HEADING_RE = /^\s*#{1,4}\s+(.+?)\s*$/
const BRACKET_HEADING_RE = /^\s*(?:【([^】]{1,24})】|\[([^\]]{1,24})\])\s*$/
const LIST_RE = /^\s*(?:(\d+)[.、)]|[-•·*]|第[一二三四五六七八九十百]+[、.])\s*(.+?)\s*$/
const KV_RE = /^\s*([^:：]{1,18})[:：]\s*(.+?)\s*$/
const SOURCE_RE = /^(数据来自|数据来源|来源|数据源|source)/i
const TABLE_ROW_RE = /^\s*\|.*\|\s*$/
const SPLIT_RE = /[，,；;]/

/** 把一行按若干短字段切开：短字段多的行才是「要点」，不是普通长句 */
function parsePoints(line) {
  const parts = line.replace(/[。！？!?]+$/, '').split(SPLIT_RE)
    .map((part) => part.trim())
    .filter(Boolean)
  if (parts.length < 3) return null
  if (parts.some((part) => part.length > 32)) return null
  if (parts.reduce((sum, part) => sum + part.length, 0) > 120) return null
  return { kind: 'points', parts, source: SOURCE_RE.test(parts[0]) }
}

/** 拆 Markdown 表格行，并过滤掉 | --- | --- | 这种分隔行 */
function splitTableRow(line) {
  return line.trim().replace(/^\|/, '').replace(/\|$/, '')
    .split('|').map((cell) => cell.trim())
}

function isDividerRow(row) {
  return row.every((cell) => /^:?-{2,}:?$/.test(cell))
}

/**
 * 把一段文本解析成渲染块。
 *
 * @param {string|string[]} raw 正文；数组会被按行拼起来
 * @returns {Array<object>} 块数组：heading / paragraph / list / facts / points / table / quote
 */
export function parseMessageText(raw) {
  const source = Array.isArray(raw) ? raw.join('\n') : String(raw || '')
  if (!source.trim()) return []

  const lines = source.replace(/\r/g, '').split('\n')
  const blocks = []
  let paragraph = []
  let list = null
  let facts = []
  let i = 0

  const flushParagraph = () => {
    if (paragraph.length) {
      blocks.push({ kind: 'paragraph', text: paragraph.join('\n') })
      paragraph = []
    }
  }
  const flushList = () => {
    if (list) {
      blocks.push(list)
      list = null
    }
  }
  const flushFacts = () => {
    if (facts.length) {
      blocks.push({ kind: 'facts', items: facts })
      facts = []
    }
  }
  const flushAll = () => {
    flushParagraph()
    flushList()
    flushFacts()
  }

  while (i < lines.length) {
    const line = lines[i]
    const trimmed = line.trim()

    if (!trimmed) {
      flushAll()
      i += 1
      continue
    }

    /* 表格：连续以 | 开头结尾的行归为一块 */
    if (TABLE_ROW_RE.test(trimmed)) {
      flushAll()
      const rows = []
      while (i < lines.length && TABLE_ROW_RE.test(lines[i].trim())) {
        rows.push(splitTableRow(lines[i]))
        i += 1
      }
      blocks.push({ kind: 'table', rows: rows.filter((row) => !isDividerRow(row)) })
      continue
    }

    const headingMatch = trimmed.match(HEADING_RE) || trimmed.match(BRACKET_HEADING_RE)
    if (headingMatch) {
      flushAll()
      blocks.push({ kind: 'heading', text: headingMatch[1] || headingMatch[2] })
      i += 1
      continue
    }

    if (trimmed.startsWith('>')) {
      flushAll()
      blocks.push({ kind: 'quote', text: trimmed.replace(/^>\s?/, '') })
      i += 1
      continue
    }

    const listMatch = trimmed.match(LIST_RE)
    if (listMatch) {
      flushParagraph()
      flushFacts()
      const ordered = Boolean(listMatch[1])
      if (!list || list.ordered !== ordered) {
        flushList()
        list = { kind: 'list', ordered, items: [] }
      }
      list.items.push(listMatch[2])
      i += 1
      continue
    }

    const kvMatch = trimmed.match(KV_RE)
    if (kvMatch) {
      flushParagraph()
      flushList()
      facts.push({ key: kvMatch[1], value: kvMatch[2] })
      i += 1
      continue
    }

    const points = parsePoints(trimmed)
    if (points) {
      flushAll()
      blocks.push(points)
      i += 1
      continue
    }

    flushList()
    flushFacts()
    paragraph.push(trimmed)
    i += 1
  }

  flushAll()
  return blocks
}

/**
 * 把后端可能给的「字符串 / 字符串数组 / 带 text 字段的对象」归一成纯文本。
 * 消息操作条的「复制回答」用它：不认识业务，只做形状归一（与 parseMessageText 同源口径）。
 * @param {*} raw 原始答案文本
 * @returns {string} 可复制的纯文本
 */
export function plainText(raw) {
  if (raw == null) return ''
  if (Array.isArray(raw)) return raw.map(plainText).filter(Boolean).join('\n')
  if (typeof raw === 'object') return plainText(raw.text ?? raw.content ?? '')
  return String(raw)
}

export default parseMessageText
