/**
 * 阅读器本地持久化：书架、阅读进度、书签、阅读偏好、导入的本地书籍。
 * 全部走 localStorage，纯客户端；SSR（无 window）时静默降级为内存默认，不报错。
 * 统一收纳在 reader:v1 一个 key 下，避免散落键名。
 */

const KEY = 'reader:v1'

const DEFAULTS = {
  shelf: [], // [{ id, title, author, cover, category, chapter, scroll, updatedAt, source }]
  bookmarks: {}, // { [bookId]: number[] } 章节下标数组
  settings: { fontSize: 18, lineHeight: 1.9, theme: 'paper', night: false },
  imported: [], // [{ id, title, author, category, chapters:[{title,paragraphs}] }]
}

function read() {
  if (typeof window === 'undefined' || !window.localStorage) return { ...DEFAULTS }
  try {
    const raw = window.localStorage.getItem(KEY)
    if (!raw) return { ...DEFAULTS }
    const parsed = JSON.parse(raw)
    return {
      shelf: Array.isArray(parsed.shelf) ? parsed.shelf : [],
      bookmarks: parsed.bookmarks && typeof parsed.bookmarks === 'object' ? parsed.bookmarks : {},
      settings: { ...DEFAULTS.settings, ...(parsed.settings || {}) },
      imported: Array.isArray(parsed.imported) ? parsed.imported : [],
    }
  } catch {
    return { ...DEFAULTS }
  }
}

function write(state) {
  if (typeof window === 'undefined' || !window.localStorage) return
  try {
    window.localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    /* 配额超限（导入大 TXT）时静默失败，不影响阅读本身 */
  }
}

export function loadState() {
  return read()
}

export function saveShelf(shelf) {
  const s = read()
  s.shelf = shelf
  write(s)
}

export function saveBookmarks(bookmarks) {
  const s = read()
  s.bookmarks = bookmarks
  write(s)
}

export function saveSettings(settings) {
  const s = read()
  s.settings = { ...s.settings, ...settings }
  write(s)
}

export function saveImported(imported) {
  const s = read()
  s.imported = imported
  write(s)
}

/**
 * 把本地 TXT 纯文本解析成书对象：按「第X回/章/节/卷」或「Chapter N」切分章节。
 * 兼容常见网文排版（章节号独占一行）。找不到章节标记时整篇作为单章。
 * @param {string} text TXT 全文
 * @param {string} filename 原文件名，用作默认书名
 * @returns {object} { title, author, chapters }
 */
export function parseTxt(text, filename = '本地小说') {
  const normalized = String(text || '').replace(/\r\n/g, '\n').replace(/\r/g, '\n')
  const lines = normalized.split('\n')
  const chapterRe = /^\s*(第[一二三四五六七八九十百千万零〇两\d]+[回章节卷篇部集].{0,40}|Chapter\s+\d+.{0,40})\s*$/i

  const chapters = []
  let current = null
  let buf = []
  const flush = () => {
    if (!current) return
    // 去掉空行后按空行分段，避免每段之间夹大量空白
    const paragraphs = buf
      .join('\n')
      .split(/\n{2,}/)
      .map((p) => p.trim())
      .filter(Boolean)
    current.paragraphs = paragraphs.length ? paragraphs : ['']
    chapters.push(current)
  }

  for (const line of lines) {
    if (chapterRe.test(line)) {
      flush()
      current = { title: line.trim(), paragraphs: [] }
      buf = []
    } else if (current) {
      buf.push(line)
    }
  }
  flush()

  if (!chapters.length) {
    const paragraphs = normalized
      .split(/\n{2,}/)
      .map((p) => p.trim())
      .filter(Boolean)
    chapters.push({ title: '正文', paragraphs: paragraphs.length ? paragraphs : [normalized] })
  }

  const baseName = String(filename || '').replace(/\.txt$/i, '').trim() || '本地小说'
  return { title: baseName, author: '本地导入', chapters }
}
