/**
 * page-meta.test.mjs · 全站页面 head 元数据守卫
 * ===============================================================
 * 钉死三件事：
 *  1. App.jsx 的每个 <Route path> 都在 PAGE_META 注册表里有对应项（无遗漏、无多余，
 *     '/' 的 index 路由与 '*' 通配符按约定映射）；
 *  2. 每条 meta 的 title/description/keywords 非空，站点后缀统一；
 *  3. getPageMeta 归一化 / buildHeadMeta / writeHeadMeta 行为正确（document 可 mock）。
 * 新增页面忘登记 meta、或删了路由没清注册表，npm test 立刻变红。
 */
import { eq, ok, length, deepEq } from './harness.mjs'
import {
  SITE_NAME, DEFAULT_META, PAGE_META,
  getPageMeta, buildHeadMeta, writeHeadMeta,
} from '../../src/lib/pageMeta.js'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const APP = fs.readFileSync(path.join(ROOT, 'src', 'App.jsx'), 'utf8')

/** 从 App.jsx 抽出所有 <Route path="...">，'*' 重定向到 /404 故折算为 /404 */
function parseRoutePaths() {
  const found = [...APP.matchAll(/<Route\s+path="([^"]+)"/g)].map((m) => m[1])
  const norm = found.map((p) => (p === '*' ? '/404' : p.startsWith('/') ? p : `/${p}`))
  return [...new Set(norm)]
}

/** 最小 document mock：支持 querySelector / createElement / appendChild / setAttribute */
function makeDocMock() {
  const store = new Map()
  const head = {
    querySelector(sel) {
      const m = sel.match(/^meta\[(name|property)="([^"]+)"\]$/)
      return m ? (store.get(`${m[1]}:${m[2]}`) || null) : null
    },
    appendChild(el) { store.set(`${el._attr}:${el._key}`, el) },
  }
  const doc = {
    head,
    title: '',
    createElement() {
      const el = {
        _attr: '', _key: '', attrs: {},
        setAttribute(k, v) {
          if (k === 'name' || k === 'property') { this._attr = k; this._key = v }
          this.attrs[k] = v
        },
        getAttribute(k) { return this.attrs[k] },
      }
      return el
    },
    _store: store,
  }
  return doc
}

export default [
  ['站点后缀与兜底元数据齐备', () => {
    eq(SITE_NAME, '星际控制台')
    ok(DEFAULT_META.title && DEFAULT_META.description && DEFAULT_META.keywords, '兜底 meta 字段不得为空')
  }],

  ['注册表覆盖 App.jsx 全部路由：无遗漏、无多余', () => {
    const routes = parseRoutePaths()
    ok(routes.length > 70, `解析到的路由数异常：${routes.length}`)
    const keys = Object.keys(PAGE_META)
    for (const r of routes) {
      ok(keys.includes(r), `App.jsx 的路由 ${r} 未在 pageMeta.js 注册表登记`)
    }
    for (const k of keys) {
      ok(routes.includes(k), `pageMeta.js 的 ${k} 在 App.jsx 中已无对应路由（多余项）`)
    }
    length(keys, routes.length, '注册表条目数应与路由数一致')
  }],

  ['每条 meta 的 title/description/keywords 非空且为中文直给', () => {
    const cjk = /[\u4e00-\u9fa5]/
    for (const [route, m] of Object.entries(PAGE_META)) {
      ok(typeof m.title === 'string' && m.title.trim(), `${route}.title 不得为空`)
      ok(typeof m.description === 'string' && m.description.trim().length >= 10, `${route}.description 过短`)
      ok(typeof m.keywords === 'string' && m.keywords.trim(), `${route}.keywords 不得为空`)
      /* description 必含中文（约定：页面 meta 不做 i18n）；title 允许纯英文专有名词（AI Agent / CRDT 等） */
      ok(cjk.test(m.description), `${route}.description 应中文直给（约定：页面 meta 不做 i18n）`)
      ok(!m.title.includes(SITE_NAME), `${route}.title 不应重复写站点后缀`)
    }
  }],

  ['路由 title 全局唯一', () => {
    const titles = Object.values(PAGE_META).map((m) => m.title)
    length(titles, new Set(titles).size, '页面短 title 不得重复（浏览器标签需可区分）')
  }],

  ['getPageMeta 归一化：query / hash / 尾斜杠 / 未知回退', () => {
    deepEq(getPageMeta('/agent-scope'), PAGE_META['/agent-scope'])
    deepEq(getPageMeta('/agent-scope?doc=foo'), PAGE_META['/agent-scope'])
    deepEq(getPageMeta('/agent-scope#hash'), PAGE_META['/agent-scope'])
    deepEq(getPageMeta('/agent-scope/'), PAGE_META['/agent-scope'])
    deepEq(getPageMeta('/'), PAGE_META['/'])
    deepEq(getPageMeta('/does-not-exist'), DEFAULT_META)
    deepEq(getPageMeta(undefined), DEFAULT_META)
  }],

  ['buildHeadMeta 拼站点后缀且不改原对象', () => {
    const head = buildHeadMeta(PAGE_META['/agent-scope'])
    eq(head.title, `${PAGE_META['/agent-scope'].title} · ${SITE_NAME}`)
    eq(head.description, PAGE_META['/agent-scope'].description)
    eq(head.keywords, PAGE_META['/agent-scope'].keywords)
    eq(PAGE_META['/agent-scope'].title.includes(SITE_NAME), false, 'buildHeadMeta 不应污染注册表')
    eq(buildHeadMeta(null).title, `${DEFAULT_META.title} · ${SITE_NAME}`)
  }],

  ['writeHeadMeta 写入 title 与 5 个 meta 标签，重复调用不产生冗余节点', () => {
    const doc = makeDocMock()
    writeHeadMeta(PAGE_META['/ocean'], doc)
    eq(doc.title, `${PAGE_META['/ocean'].title} · ${SITE_NAME}`)
    eq(doc._store.size, 5, '应写入 description/keywords/og:title/og:description/og:type 共 5 个')
    eq(doc._store.get('name:description').getAttribute('content'), PAGE_META['/ocean'].description)
    eq(doc._store.get('property:og:type').getAttribute('content'), 'website')

    // 切到另一页面：复用同批 meta 节点更新 content，节点数不增长
    writeHeadMeta(PAGE_META['/geo'], doc)
    eq(doc._store.size, 5, '切路由不应重复新增 meta 节点')
    eq(doc.title, `${PAGE_META['/geo'].title} · ${SITE_NAME}`)
    eq(doc._store.get('name:description').getAttribute('content'), PAGE_META['/geo'].description)
  }],

  ['writeHeadMeta 在无 document 环境（SSR）静默跳过', () => {
    // 不抛异常即可；显式传 null 模拟 SSR
    writeHeadMeta(PAGE_META['/'], null)
    ok(true)
  }],

  ['App 顶层调用 usePageMeta，I18nProvider 不再抢写 title', () => {
    ok(APP.includes('usePageMeta()'), 'App.jsx 应在顶层调用 usePageMeta()')
    ok(APP.includes("from '@/hooks/usePageMeta.js'"), 'App.jsx 应导入 @/hooks/usePageMeta.js')
    const i18n = fs.readFileSync(path.join(ROOT, 'src', 'i18n', 'I18nProvider.jsx'), 'utf8')
    eq(i18n.includes('document.title ='), false, 'I18nProvider 不得再写 document.title（会冲掉页面 meta）')
    eq(i18n.includes("meta[name=\"description\"]") || i18n.includes("meta[name='description']"), false,
      'I18nProvider 不得再写 meta description（会冲掉页面 meta）')
    ok(i18n.includes('document.documentElement.lang = lang'), 'I18nProvider 仍应同步 <html lang>')
  }],
]
