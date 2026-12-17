/**
 * 远端书源代理中间件（仅 dev server，生产构建不含）。
 *
 * 为什么必须走服务端：起点 / 笔趣阁等站点都不发 CORS 头，浏览器直连必被拦；
 * 且多数站点是 GBK 编码、需要浏览器 UA + Referer。这里统一在服务端 fetch 并按
 * 书源规则解析，前端只认结构化 JSON。
 *
 * 解析用 parse5（项目已在依赖里）做正经 HTML5 解析，配一个轻量选择器引擎
 * （.class / #id / tag / tag.class / [attr] / 后代空格 / 逗号分组），覆盖小说站常见写法。
 *
 * 端点（全部 POST，body 为 JSON）：
 *   /api/novel/search   { source, key }            → { ok, books:[{title,author,url,cover}] }
 *   /api/novel/catalog  { source, url }            → { ok, chapters:[{title,url}] }
 *   /api/novel/chapter  { source, url }            → { ok, title, content }
 *   /api/novel/probe    { source }                 → { ok, message } 连通性自检
 *
 * source 为书源规则对象（前端书库下发，见 src/pages/Reader/data/sources.js）：
 *   { id, name, host, charset, headers,
 *     search: { url, list, title, author, link, cover },
 *     catalog:{ list, title, link },
 *     chapter:{ title, content } }
 * 选择器里的 @attr 表示取属性而非文本（如 a@href、img@src）。
 */
import http from 'node:http'
import https from 'node:https'
import { parseFragment } from 'parse5'

const TIMEOUT = 12000
const CACHE_TTL = 60_000
const MAX_BYTES = 4 * 1024 * 1024
const cache = new Map()

const UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0 Safari/537.36'

/* ============ 轻量 CSS 选择器引擎（parse5 AST） ============ */

function attr(node, name) {
  const hit = (node.attrs || []).find((a) => a.name === name)
  return hit ? hit.value : null
}

function textOf(node) {
  if (node.nodeName === '#text') return node.value || ''
  if (node.nodeName === '#comment') return ''
  // <br> 是小说正文的段落分隔符，必须转成换行，否则整章会粘成一段
  if (node.tagName === 'br') return '\n'
  return (node.childNodes || []).map(textOf).join('')
}

/** 节点是否匹配单段选择器，如 'div.box' / '#main' / 'a[href]' / 'h3' */
function matchSimple(node, simple) {
  if (!node.tagName) return false
  let m = simple.trim()
  // :nth-of-type(n) / :nth-child(n)（搜索结果表格里取"第 3 列作者"这类场景）
  const nth = m.match(/:(nth-of-type|nth-child)\((\d+)\)$/)
  if (nth) {
    const kind = nth[1]
    const want = Number(nth[2])
    m = m.slice(0, nth.index)
    const parent = node.parentNode
    if (!parent) return false
    const siblings = (parent.childNodes || []).filter((c) => c.tagName)
    if (kind === 'nth-child' && siblings.indexOf(node) + 1 !== want) return false
    if (kind === 'nth-of-type') {
      const sameTag = siblings.filter((c) => c.tagName === node.tagName)
      if (sameTag.indexOf(node) + 1 !== want) return false
    }
  }
  // 属性 [attr=value] 或 [attr]
  const attrMatch = m.match(/^([a-zA-Z0-9]+)?\[([\w-]+)(?:=["']?([^\]"']*)["']?)?\]$/)
  if (attrMatch) {
    const [, tag, aname, aval] = attrMatch
    if (tag && node.tagName !== tag.toLowerCase()) return false
    const v = attr(node, aname)
    if (v === null) return false
    if (aval !== undefined && v !== aval) return false
    return true
  }
  // tag#id.class1.class2
  const parts = m.match(/^([a-zA-Z0-9]+)?((?:[.#][\w-]+)*)$/)
  if (!parts) return false
  const [, tag, rest] = parts
  if (tag && node.tagName !== tag.toLowerCase()) return false
  const tokens = rest.match(/[.#][\w-]+/g) || []
  for (const tok of tokens) {
    if (tok[0] === '#') {
      if (attr(node, 'id') !== tok.slice(1)) return false
    } else if (!(attr(node, 'class') || '').split(/\s+/).includes(tok.slice(1))) {
      return false
    }
  }
  return true
}

/** 逗号分组：splitGroup('a, .b') → ['a','.b']（忽略引号/括号内的逗号，够用即可） */
function splitGroup(sel) {
  return String(sel || '')
    .split(/\s*,\s*/)
    .map((s) => s.trim())
    .filter(Boolean)
}

/** 后代选择器匹配：从右往左逐段找祖先 */
function matchPath(node, segments) {
  if (!matchSimple(node, segments[segments.length - 1])) return false
  let cur = node.parentNode
  for (let i = segments.length - 2; i >= 0; i -= 1) {
    let found = false
    while (cur) {
      if (cur.tagName && matchSimple(cur, segments[i])) {
        found = true
        cur = cur.parentNode
        break
      }
      cur = cur.parentNode
    }
    if (!found) return false
  }
  return true
}

function queryAll(root, selector) {
  const out = []
  for (const group of splitGroup(selector)) {
    const segments = group.split(/\s+/).filter(Boolean)
    const walk = (n) => {
      if (n.tagName && matchPath(n, segments)) out.push(n)
      for (const c of n.childNodes || []) walk(c)
    }
    walk(root)
  }
  // 去重并保持文档顺序
  return [...new Set(out)].sort((a, b) => (a.__order || 0) - (b.__order || 0))
}

// 给每个节点打文档序号，供 queryAll 排序
function stamp(root) {
  let i = 0
  const walk = (n) => {
    n.__order = i++
    for (const c of n.childNodes || []) walk(c)
  }
  walk(root)
  return root
}

/** 取一个选择器的值：'a@href' 取属性；否则取文本；多节点取第一个 */
function pickOne(root, selector) {
  if (!selector) return { text: '', value: '', node: null }
  const [sel, attrName] = String(selector).split('@')
  const nodes = queryAll(root, sel)
  const node = nodes[0] || null
  if (!node) return { text: '', value: '', node: null }
  const value = attrName ? attr(node, attrName) || '' : textOf(node).trim()
  return { text: textOf(node).trim(), value, node }
}

function pickList(root, selector) {
  return queryAll(root, selector || '')
}

/* ============ 网络抓取 ============ */

function decodeBuffer(buf, charset) {
  const cs = String(charset || 'utf-8').toLowerCase().replace(/[^a-z0-9-]/g, '')
  try {
    return new TextDecoder(cs).decode(buf)
  } catch {
    // 常见别名兜底
    if (/gb/.test(cs)) {
      try { return new TextDecoder('gbk').decode(buf) } catch { /* fall through */ }
    }
    return new TextDecoder('utf-8').decode(buf)
  }
}

/** 自动探测 charset：优先响应头，其次 HTML meta */
function detectCharset(buffer, headerCharset) {
  if (headerCharset) return headerCharset
  const head = decodeBuffer(buffer.subarray(0, 2048), 'latin1')
  const m = head.match(/charset\s*=\s*["']?\s*([\w-]+)/i)
  return m ? m[1] : 'utf-8'
}

function fetchHtml(url, options = {}) {
  return new Promise((resolve, reject) => {
    let u
    try {
      u = new URL(url)
    } catch {
      reject(new Error('非法 URL'))
      return
    }
    if (u.protocol !== 'http:' && u.protocol !== 'https:') {
      reject(new Error('仅支持 http/https'))
      return
    }
    // 拦截私网/本机地址（避免代理被当成内网扫描器）；本地自检假站走 127.0.0.1 时用 ALLOW_LOCAL 放行
    const host = (u.hostname || '').toLowerCase()
    const privateHost =
      host === 'localhost' ||
      /^127\./.test(host) ||
      /^10\./.test(host) ||
      /^192\.168\./.test(host) ||
      /^172\.(1[6-9]|2\d|3[01])\./.test(host) ||
      host === '::1' ||
      host.endsWith('.local')
    if (privateHost && !options.allowLocal) {
      reject(new Error('不允许访问私网地址'))
      return
    }
    const lib = u.protocol === 'https:' ? https : http
    const headers = {
      'User-Agent': UA,
      Accept: 'text/html,application/xhtml+xml,*/*;q=0.8',
      'Accept-Language': 'zh-CN,zh;q=0.9',
      ...(options.headers || {}),
    }
    if (!headers.Referer) headers.Referer = `${u.protocol}//${u.host}/`
    const req = lib.get(
      u,
      { headers, timeout: TIMEOUT },
      (res) => {
        // 跟随重定向（最多 3 跳）
        if ([301, 302, 303, 307, 308].includes(res.statusCode) && res.headers.location) {
          res.resume()
          if ((options.redirects || 0) >= 3) {
            reject(new Error('重定向次数过多'))
            return
          }
          const next = new URL(res.headers.location, u).toString()
          fetchHtml(next, { ...options, redirects: (options.redirects || 0) + 1 }).then(resolve, reject)
          return
        }
        if (res.statusCode !== 200) {
          res.resume()
          reject(new Error(`HTTP ${res.statusCode}`))
          return
        }
        const chunks = []
        let size = 0
        res.on('data', (c) => {
          size += c.length
          if (size > MAX_BYTES) {
            req.destroy(new Error('响应过大'))
            return
          }
          chunks.push(c)
        })
        res.on('end', () => {
          const buf = Buffer.concat(chunks)
          const charset = detectCharset(buf, parseHeaderCharset(res.headers['content-type']))
          resolve({ html: decodeBuffer(buf, charset), charset, url: u.toString() })
        })
        res.on('error', reject)
      },
    )
    req.on('timeout', () => req.destroy(new Error('上游超时')))
    req.on('error', reject)
  })
}

function parseHeaderCharset(ct) {
  const m = String(ct || '').match(/charset\s*=\s*["']?([\w-]+)/i)
  return m ? m[1] : null
}

async function cachedFetch(url, options) {
  const key = `${url}|${JSON.stringify(options.headers || {})}`
  const hit = cache.get(key)
  if (hit && Date.now() - hit.at < CACHE_TTL) return hit.value
  const value = await fetchHtml(url, options)
  cache.set(key, { at: Date.now(), value })
  return value
}

/** 把 book.source 里的 url 模板展开：支持 {key} / {host} 占位符 */
function buildUrl(template, { key, host, source }) {
  let url = String(template || '')
  url = url.replace(/\{key\}/g, encodeURIComponent(key || ''))
  url = url.replace(/\{host\}/g, source?.host || '')
  url = url.replace(/\{url\}/g, '') // 预留
  if (/^https?:\/\//.test(url)) return url
  const base = source?.host || 'https://example.com'
  return new URL(url, base).toString()
}

/** 相对链接绝对化 */
function absUrl(href, base) {
  if (!href) return ''
  try {
    return new URL(href, base).toString()
  } catch {
    return href
  }
}

/* ============ 业务动作 ============ */

function doSearch(source, key) {
  if (!source.search?.url) throw new Error('书源未配置搜索地址')
  return cachedFetch(buildUrl(source.search.url, { key, source }), { headers: source.headers, allowLocal: source.allowLocal }).then(({ html, url }) => {
    const root = stamp(parseFragment(html))
    const list = pickList(root, source.search.list)
    const books = []
    for (const item of list) {
      const t = pickOne(item, source.search.title)
      const l = pickOne(item, source.search.link)
      const a = pickOne(item, source.search.author)
      const c = pickOne(item, source.search.cover)
      const title = (t.node ? t.text : textOf(item)).trim()
      // 既没标题节点也没链接节点 → 多半是表头/广告行，跳过
      if (!title || (!t.node && !l.node)) continue
      books.push({
        title,
        author: a.text || '',
        url: absUrl(l.value || l.text, url),
        cover: absUrl(c.value, url),
        sourceId: source.id,
        sourceName: source.name,
      })
    }
    return { ok: true, books, count: books.length }
  })
}

function doCatalog(source, rawUrl) {
  const url = absUrl(rawUrl, source.host)
  return cachedFetch(url, { headers: source.headers, allowLocal: source.allowLocal }).then(({ html, url: finalUrl }) => {
    const root = stamp(parseFragment(html))
    const list = pickList(root, source.catalog?.list)
    const chapters = []
    for (const item of list) {
      const t = pickOne(item, source.catalog?.title)
      const l = pickOne(item, source.catalog?.link)
      const title = (t.node ? t.text : textOf(item)).trim()
      if (!title) continue
      chapters.push({ title, url: absUrl(l.value || l.text, finalUrl) })
    }
    const bt = pickOne(root, source.detail?.title)
    return { ok: true, title: bt.text || '', chapters }
  })
}

function doChapter(source, rawUrl) {
  const url = absUrl(rawUrl, source.host)
  return cachedFetch(url, { headers: source.headers, allowLocal: source.allowLocal }).then(({ html }) => {
    const root = stamp(parseFragment(html))
    const title = pickOne(root, source.chapter?.title).text
    const contentNode = pickOne(root, source.chapter?.content).node
    // 抽取正文：块级节点（p/div/br）之间补换行，去掉 script/style
    const paragraphs = []
    const collect = (node) => {
      if (node.nodeName === '#text') {
        const s = (node.value || '').replace(/\u00a0/g, ' ').trim()
        if (s) paragraphs.push(s)
        return
      }
      if (['script', 'style', 'noscript'].includes(node.tagName)) return
      if (node.tagName === 'br') { paragraphs.push('\n'); return }
      for (const c of node.childNodes || []) collect(c)
      if (['p', 'div', 'h1', 'h2', 'h3', 'li'].includes(node.tagName)) paragraphs.push('\n')
    }
    if (contentNode) collect(contentNode)
    // 合并：块级换行作为段落分隔
    const content = paragraphs
      .join('')
      .split(/\n+/)
      .map((p) => p.trim())
      .filter((p) => p && !/^(上一章|下一章|目录|加入书签|返回目录)$/.test(p))
      .join('\n\n')
    return { ok: true, title, content }
  })
}

/* ============ Vite 中间件 ============ */

export function serveNovelData() {
  return {
    name: 'serve-novel-data',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const u = new URL(req.url || '/', 'http://localhost')
        if (!u.pathname.startsWith('/api/novel/')) return next()

        res.setHeader('Content-Type', 'application/json; charset=utf-8')
        res.setHeader('Cache-Control', 'no-store')
        const action = u.pathname.slice('/api/novel/'.length)

        // POST body JSON
        let body = {}
        if (req.method === 'POST') {
          const chunks = []
          for await (const chunk of req) chunks.push(chunk)
          try {
            body = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}')
          } catch {
            res.statusCode = 400
            res.end(JSON.stringify({ ok: false, error: '请求体不是合法 JSON' }))
            return
          }
        }

        try {
          const source = body.source
          if (!source || typeof source !== 'object') throw new Error('缺少书源规则 source')
          let data
          if (action === 'search') {
            data = await doSearch(source, String(body.key || '').trim())
          } else if (action === 'catalog') {
            data = await doCatalog(source, String(body.url || ''))
          } else if (action === 'chapter') {
            data = await doChapter(source, String(body.url || ''))
          } else if (action === 'probe') {
            const probeKey = body.key || 'test'
            if (source.search?.url) {
              const r = await doSearch(source, probeKey)
              data = { ok: true, message: `连通成功，示例搜索命中 ${r.count} 条`, count: r.count }
            } else {
              const r = await cachedFetch(absUrl(source.host, source.host), { headers: source.headers, allowLocal: source.allowLocal })
              data = { ok: true, message: `连通成功，收到 ${r.html.length} 字符` }
            }
          } else {
            throw new Error(`未知端点 ${action}`)
          }
          res.end(JSON.stringify(data))
        } catch (e) {
          res.statusCode = 502
          res.end(JSON.stringify({ ok: false, error: String((e && e.message) || e) }))
        }
      })
    },
  }
}

export default serveNovelData
