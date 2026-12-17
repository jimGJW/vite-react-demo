/**
 * 远端书源规则库。
 *
 * 每条规则描述"怎么从一个小说站抓数据"，交给 vite-novel-proxy.mjs 在服务端执行：
 *   search.url    搜索地址模板，{key} 会被替换成关键词（已 encodeURIComponent）
 *   *.list        结果集合的 CSS 选择器（支持 .class/#id/tag/后代/逗号/@attr 取属性）
 *   *.title/link/author/cover  在每条结果里取标题/链接/作者/封面（@attr 表示取属性）
 * 相对 URL 会自动按 host 绝对化。
 *
 * ⚠️ 站点 DOM 与反爬经常变：内置规则给的是常见结构的起点模板，抓不到时在
 * 「书源管理」里改选择器/地址即可，不必改代码。反爬强（JS 挑战/登录）的源
 * 服务端纯 HTTP 一定拿不到，属正常现象，换用对面给出 HTML 的镜像源。
 *
 * 版权提示：仅抓取站点公开可访问内容用于本地阅读演示，请遵守目标站点条款、
 * 支持正版；不要用来绕过付费墙或分发盗版内容。
 */

export const BUILTIN_SOURCES = [
  {
    id: 'xbiquwk',
    name: '笔尖中文（实测可用）',
    host: 'http://www.xbiquwk.com',
    charset: 'utf-8',
    enabled: true,
    note: '2026-12-11 全链路实测通过：搜索（表格布局）/目录 #list/正文 #content 都能抓。表格行作者用 :nth-of-type(3) 取第三列。',
    headers: {},
    search: {
      url: '/modules/article/search.php?searchkey={key}',
      list: 'table.grid tr',
      title: 'td.odd a',
      author: 'td:nth-of-type(3)',
      link: 'td.odd a@href',
      cover: 'img@src',
    },
    catalog: { list: '#list a', title: 'a', link: 'a@href' },
    chapter: { title: 'h1', content: '#content' },
  },
  {
    id: 'qidian',
    name: '起点中文网',
    host: 'https://www.qidian.com',
    charset: 'utf-8',
    enabled: false,
    note: '2026-12-11 实测首页返回 202 JS 反爬空壳，纯 HTTP 抓不到，默认停用。可换移动域或镜像。',
    headers: { Referer: 'https://www.qidian.com/' },
    search: {
      url: 'https://www.qidian.com/search?kw={key}',
      list: '.book-list-box li, .search-result-list li, .result-list li',
      title: 'h4 a, .book-name a, a',
      author: '.author a, .author, .book-author',
      link: 'h4 a@href, .book-name a@href, a@href',
      cover: 'img@src, .book-cover img@src',
    },
    catalog: { list: '.chapter-list a, #catalog a, .volume a', title: 'a', link: 'a@href' },
    chapter: { title: '.bookname h1, h1', content: '#content, .content, .chapter-content' },
  },
  {
    id: 'biquge-generic',
    name: '笔趣阁（通用模板）',
    host: 'https://www.biqooge.com',
    charset: 'utf-8',
    enabled: false,
    note: '2026-12-11 实测 403（反爬），默认停用。作为笔趣阁系通用结构模板保留：换 host 即可复用，正文 #content。',
    headers: {},
    search: {
      url: '/search.php?keyword={key}',
      list: '#searchResult .result-list li, .result-list li, #newscontent li',
      title: 'h3 a, a',
      author: '.result-list .author, .author, span',
      link: 'h3 a@href, a@href',
      cover: 'img@src',
    },
    catalog: { list: '#list a, .chapter-list a, dd a', title: 'a', link: 'a@href' },
    chapter: { title: '.bookname h1, h1, .content h1', content: '#content, .content' },
  },
  {
    id: 'biquge-alt',
    name: '笔趣阁（备用域）',
    host: 'https://www.biquge.com.cn',
    charset: 'utf-8',
    enabled: false,
    note: '备用镜像域，默认停用。启用前请确认该域名当前可访问。',
    headers: {},
    search: {
      url: '/search.php?keyword={key}',
      list: '#searchResult .result-list li, .result-list li',
      title: 'h3 a, a',
      author: '.author, span',
      link: 'h3 a@href, a@href',
      cover: 'img@src',
    },
    catalog: { list: '#list a, dd a', title: 'a', link: 'a@href' },
    chapter: { title: '.bookname h1, h1', content: '#content, .content' },
  },
  {
    id: 'biquge-new',
    name: '笔趣阁（新域）',
    host: 'https://www.biquge.tw',
    charset: 'utf-8',
    enabled: false,
    note: '2026-12-11 实测 403（反爬），默认停用。域名失效时在书源管理里改 host。',
    headers: {},
    search: {
      url: '/search.php?keyword={key}',
      list: '#searchResult .result-list li, .result-list li, .search-list li',
      title: 'h3 a, a',
      author: '.author, span',
      link: 'h3 a@href, a@href',
      cover: 'img@src',
    },
    catalog: { list: '#list a, .chapter-list a, dd a', title: 'a', link: 'a@href' },
    chapter: { title: '.bookname h1, h1', content: '#content, .content' },
  },
  {
    id: 'biquge-mirror',
    name: '笔趣阁（镜像站）',
    host: 'https://www.biquges.com',
    charset: 'utf-8',
    enabled: false,
    note: '2026-12-11 实测可连通（301 重定向后 200），但搜索/目录选择器未验证，默认停用待校准。',
    headers: {},
    search: {
      url: '/search.php?keyword={key}',
      list: '#searchResult .result-list li, .result-list li',
      title: 'h3 a, a',
      author: '.author, span',
      link: 'h3 a@href, a@href',
      cover: 'img@src',
    },
    catalog: { list: '#list a, dd a', title: 'a', link: 'a@href' },
    chapter: { title: '.bookname h1, h1', content: '#content, .content' },
  },
  {
    id: 'zongheng',
    name: '纵横中文网',
    host: 'https://www.zongheng.com',
    charset: 'utf-8',
    enabled: false,
    note: '2026-12-11 实测搜索 JSON 接口（search.zongheng.com/search/book）可用，但书目/目录页 404（新站 SPA 渲染），纯 HTTP 拿不到正文，默认停用。',
    headers: { Referer: 'https://www.zongheng.com/' },
    search: {
      url: '/search?keyword={key}',
      list: '.search-result .book-item, .book-list li, .result-item',
      title: '.book-name a, h3 a, a',
      author: '.author, .book-author',
      link: '.book-name a@href, h3 a@href, a@href',
      cover: 'img@src',
    },
    catalog: { list: '.chapter-list li a, .catalog-list a, .volume a', title: 'a', link: 'a@href' },
    chapter: { title: '.chapter-title h1, h1', content: '#chapterContent, .chapter-content, .content' },
  },
  {
    id: '17k',
    name: '17K小说网',
    host: 'https://www.17k.com',
    charset: 'utf-8',
    enabled: false,
    note: '2026-12-11 实测搜索路径 404（站点结构变动），默认停用待校准；首页可达。',
    headers: { Referer: 'https://www.17k.com/' },
    search: {
      url: '/search?keyword={key}',
      list: '.search-list li, .result-list li, .book-item',
      title: '.book-name a, h3 a, a',
      author: '.author, .writer, span',
      link: '.book-name a@href, h3 a@href, a@href',
      cover: 'img@src',
    },
    catalog: { list: '.chapter-list dd a, .chapters a, #catalog a', title: 'a', link: 'a@href' },
    chapter: { title: '.chapter-title h1, h1', content: '#chapterContent, .content, .chapter-content' },
  },
  {
    id: 'fanqie',
    name: '番茄小说',
    host: 'https://fanqienovel.com',
    charset: 'utf-8',
    enabled: false,
    note: '番茄以 JS 渲染为主，纯 HTTP 多半抓不到，默认停用；需要时用能返回 HTML 的镜像源。',
    headers: {},
    search: {
      url: '/search?keyword={key}',
      list: '.result-list li, .search-list li, .book-item',
      title: 'a',
      author: '.author, span',
      link: 'a@href',
      cover: 'img@src',
    },
    catalog: { list: '.chapter-list a, .directory a', title: 'a', link: 'a@href' },
    chapter: { title: 'h1', content: '#content, .chapter-content, .content' },
  },
]

const KEY = 'reader:sources:v1'
const DELETED_KEY = 'reader:sources:deleted:v1'

/** 内置规则的深拷贝（规则含嵌套对象，浅拷贝会与常量共享引用） */
function builtinCopy() {
  return BUILTIN_SOURCES.map((s) => JSON.parse(JSON.stringify(s)))
}

/**
 * 把本地缺失的内置规则补齐：用户之前存过 3 个源，新增内置源后仍应自动出现；
 * 已有的同 id 规则保留用户的编辑/启用/停用状态，不被内置覆盖。
 * 用户主动删除的内置源本次不复活（删除是明确意图）。
 */
function mergeBuiltins(saved) {
  const ids = new Set(saved.map((s) => s && s.id))
  let deletedSet = new Set()
  try {
    const parsed = JSON.parse(window.localStorage.getItem(DELETED_KEY) || '[]')
    if (Array.isArray(parsed)) deletedSet = new Set(parsed)
  } catch {
    // 解析失败按「无删除记录」处理
  }
  const missing = builtinCopy().filter((s) => !ids.has(s.id) && !deletedSet.has(s.id))
  return [...saved, ...missing]
}

/** SSR 安全：无 window 时返回内置规则的副本 */
export function loadSources() {
  if (typeof window === 'undefined' || !window.localStorage) {
    return builtinCopy()
  }
  try {
    const raw = window.localStorage.getItem(KEY)
    if (!raw) return builtinCopy()
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return builtinCopy()
    return mergeBuiltins(parsed)
  } catch {
    return builtinCopy()
  }
}

export function saveSources(sources) {
  if (typeof window === 'undefined' || !window.localStorage) return
  try {
    window.localStorage.setItem(KEY, JSON.stringify(sources))
  } catch {
    /* 配额超限静默失败 */
  }
}

/**
 * 显式删除一个书源：写入墓碑，防止内置源下次又被补齐。
 * 必须由「用户点删除」的调用方触发，不能从 saveSources 推断
 * （否则新增但尚未加载的内置源会被误判成用户删掉的）。
 */
export function markDeleted(id) {
  if (typeof window === 'undefined' || !window.localStorage) return
  try {
    const parsed = JSON.parse(window.localStorage.getItem(DELETED_KEY) || '[]')
    const list = Array.isArray(parsed) ? parsed : []
    if (!list.includes(id)) list.push(id)
    window.localStorage.setItem(DELETED_KEY, JSON.stringify(list))
  } catch {
    /* 静默失败 */
  }
}

/** 新建空规则模板 */
export function blankSource() {
  return {
    id: `custom-${Date.now()}`,
    name: '自定义书源',
    host: 'https://example.com',
    charset: 'utf-8',
    enabled: true,
    note: '',
    headers: {},
    search: { url: '/search?keyword={key}', list: '.result li', title: 'a', author: '.author', link: 'a@href', cover: 'img@src' },
    catalog: { list: '.chapter-list a', title: 'a', link: 'a@href' },
    chapter: { title: 'h1', content: '#content' },
  }
}
