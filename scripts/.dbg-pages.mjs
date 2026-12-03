/**
 * legacy-pages.mjs · 从源项目**真实路由表**解析页面清单
 * ===============================================================
 * 用户诉求（关键转折）：
 *   「具体项目的话，需要实现具体功能，比如 e-commerce-wap 可能是个电商项目，
 *     你要仿造她的实现首页，详情以及其他各个页面，不要只放代码」
 *
 * 根因：
 *   之前的业务域是按「**目录父级**」划分的。对 e-commerce-wap 这样的项目，
 *   目录父级是 app / internals / server / Menu / Toggle ……
 *   抽出来的是**目录碎片**，不是**页面**。
 *   于是一个 67 个页面的电商项目，界面上只剩 7 个看不出所以然的域，
 *   自然只能摆表格 —— 那就是「只有代码，没有功能」。
 *
 * 解法：
 *   1. 从源项目的路由表（routes.js / routes.jsx / router.js / App.jsx …）
 *      解析出**真实的页面**：`path` + 绑定的组件/容器目录；
 *   2. 路由表解析不了的，退回「页面目录」推导（src/pages 下的二级目录、
 *      app/containers 下的目录名）；
 *   3. 按**页面语义**归类（首页 / 列表 / 详情 / 表单 / 购物车 / 订单 /
 *      账户中心 / 仪表盘 …）—— 这一步决定了界面上渲染哪种原型；
 *   4. 产出 src/lib/legacy/pages.js（生成物）。
 *
 * 与既有产物的关系：
 *   - modules.js  = 「有哪些功能模块」（代码视角）
 *   - pages.js    = 「有哪些页面」（用户视角）← 本脚本产出
 *   两者互补：模块是颗粒，页面是入口。页面是仿造实现的载体。
 *
 * ⚠ 生成物勿手改：改规则请改本脚本后重跑。
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const { parse } = require('@babel/parser')

/* ------------------------------------------------------------------ *
 * 源目录
 * ------------------------------------------------------------------ */

const SRC_SOURCES = [
  { root: '/Users/Shared/Previously Relocated Items/Security/Front-End' },
  { root: '/Users/gujiawei/历年资料/learn/Volks' },
]

/* ------------------------------------------------------------------ *
 * 页面语义分类
 * ------------------------------------------------------------------ */

/**
 * 页面语义原型。
 *
 * 每个原型对应界面上的一种**真实可交互页面**（不是表格壳）：
 *   home     首页 / 门户
 *   list     列表页
 *   detail   详情页
 *   form     表单页
 *   cart     购物车
 *   order    订单
 *   account  账户中心
 *   dashboard 仪表盘
 *   config   配置页
 *   doc      文档 / 说明页
 *   other    其它
 */
export const PAGE_KINDS = [
  'home',
  'list',
  'detail',
  'form',
  'cart',
  'order',
  'account',
  'dashboard',
  'config',
  'doc',
  'other',
]

/** 中文标签（界面展示用，直给不做 i18n） */
const KIND_LABEL = {
  home: '首页',
  list: '列表页',
  detail: '详情页',
  form: '表单页',
  cart: '购物车',
  order: '订单',
  account: '账户中心',
  dashboard: '仪表盘',
  config: '配置页',
  doc: '文档页',
  other: '其它页面',
}

/**
 * 关键词 → 语义原型。
 *
 * 匹配对象是「页面名 + 路由 path」的小写串。
 * 顺序有意义：先匹配到的赢，所以把更具体的放前面
 * （例如 orderdetail 要先于 order 命中）。
 */
const KIND_RULES = [
  ['home', ['homepage', 'home', 'index', 'portal', 'landing', 'main', '首页', '工作台']],
  ['cart', ['shoppingcart', 'cart', 'basket', '购物车']],
  ['order', ['orderdetail', 'orderlist', 'orders', 'order', 'checkout', 'settlement', 'pay', 'refund', '订单', '结算', '支付', '退款']],
  ['detail', ['detail', 'info', 'view', 'show', 'detailpage', 'productlist', 'goodslist', 'item', '详情']],
  ['form', ['form', 'edit', 'create', 'apply', 'submit', 'register', 'login', 'signup', 'config', 'setting', '表单', '编辑', '申请', '注册', '登录']],
  ['account', ['account', 'my', 'mine', 'center', 'profile', 'user', 'member', '账户', '个人', '中心', '我的']],
  ['list', ['list', 'search', 'query', 'manage', '列表', '管理', '查询']],
  ['dashboard', ['dashboard', 'workbench', 'monitor', 'overview', 'statistic', 'analysis', '仪表盘', '看板', '统计', '监控']],
  ['config', ['config', 'setting', 'preference', 'param', '配置', '设置', '参数']],
  ['doc', ['readme', 'doc', 'guide', 'help', 'about', 'instruction', '文档', '说明', '帮助']],
]

/**
 * 判断一个页面属于哪种语义原型。
 * @param {string} name 页面名（组件名 / 目录名）
 * @param {string} routePath 路由 path
 * @returns {string} 语义原型
 */
function kindOf(name, routePath) {
  const hay = `${name || ''} ${routePath || ''}`.toLowerCase()
  for (const [kind, keys] of KIND_RULES) {
    for (const k of keys) {
      if (hay.includes(k)) return kind
    }
  }
  return 'other'
}

/* ------------------------------------------------------------------ *
 * 路由表解析
 * ------------------------------------------------------------------ */

/** 路由文件候选（与扫描器口径一致，额外补充 containers 风格） */
function isRouteFile(rel) {
  return (
    /(^|\/)(routers?|routes?|route)[\w./-]*\.(js|jsx|ts|tsx)$/i.test(rel) ||
    /\/config\/(routes?|router)\w*\.(js|ts)$/i.test(rel) ||
    /\/routers?\/(index|config|routes)\.(js|jsx|ts|tsx)$/i.test(rel) ||
    /\/router\/index\.(js|ts)$/i.test(rel) ||
    /\/App\.(jsx|tsx)$/i.test(rel)
  )
}

/**
 * 递归列出项目里的源码文件（跳过依赖与构建产物）。
 * @param {string} dir 项目根
 * @param {number} depth 当前深度
 * @returns {string[]} 相对路径
 */
function listSources(dir, depth = 0) {
  if (depth > 6) return []
  const out = []
  let entries = []
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true })
  } catch {
    return out
  }
  for (const e of entries) {
    if (e.name.startsWith('.') || e.name === 'node_modules') continue
    if (e.name === 'dist' || e.name === 'build' || e.name === 'public') continue
    const full = path.join(dir, e.name)
    if (e.isDirectory()) {
      out.push(...listSources(full, depth + 1))
    } else if (/\.(js|jsx|ts|tsx)$/.test(e.name)) {
      out.push(path.relative(dir, full).replace(/\\/g, '/'))
    }
  }
  return out
}

/**
 * 从路由文件文本里解析出「path + 组件」。
 *
 * 支持四种写法（存量项目里四种都出现过）：
 *   A. React Router JSX：{ path: '/x', element: <Foo /> }
 *   B. Vue Router：      { path: '/x', name: 'y', component: Foo }
 *   C. 动态 import：     import('containers/HomePage')
 *   D. 裸 path：         { path: '/x' }
 *
 * 用正则而非 AST：路由表里大量代码被注释掉（e-commerce-wap 就是），
 * AST 会把注释里的路由也解出来，反而错。注释掉的路由不是真页面。
 *
 * @param {string} text 文件内容
 * @returns {Array<object>} [{ path, name, component }]
 */
function parseRouteEntries(text) {
  /* 去掉行注释与块注释，避免把注释掉的路由算进来 */
  const clean = text
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/(^|[^:])\/\/.*$/gm, '$1')

  const out = []
  const seen = new Set()

  const push = (p, name, component) => {
    if (!p || !p.startsWith('/')) return
    const key = `${p}|${component || ''}`
    if (seen.has(key)) return
    seen.add(key)
    out.push({ path: p, name: name || '', component: component || '' })
  }

  /* A/B：path 后跟 name / component / element */
  const rx = /path\s*:\s*['"`]([^'"`]+)['"`]\s*,\s*([^}]{0,260})/g
  let m
  while ((m = rx.exec(clean))) {
    const p = m[1]
    const rest = m[2]
    const nameM = rest.match(/name\s*:\s*['"`]([^'"`]+)['"`]/)
    const compM =
      rest.match(/component\s*:\s*([A-Za-z0-9_$]+)/) ||
      rest.match(/element\s*:\s*<\s*([A-Za-z0-9_$]+)/) ||
      rest.match(/element\s*:\s*\{?\s*([A-Za-z0-9_$]+)/)
    push(p, nameM ? nameM[1] : '', compM ? compM[1] : '')
  }

  /* C：动态 import 形式 —— path 出现在上，import 在附近 */
  const rx2 = /import\(\s*['"`]([^'"`]+)['"`]\s*\)/g
  while ((m = rx2.exec(clean))) {
    const spec = m[1]
    /* containers/HomePage → HomePage */
    const comp = spec.split('/').filter(Boolean).pop() || ''
    if (!comp) continue
    /* 找它上方 400 字符内最近的 path */
    const before = clean.slice(Math.max(0, m.index - 400), m.index)
    const paths = [...before.matchAll(/path\s*:\s*['"`]([^'"`]+)['"`]/g)]
    const nearest = paths.length ? paths[paths.length - 1][1] : ''
    push(nearest, '', comp)
  }

  return out
}

/**
 * 找页面目录：路由组件名 → 项目内的实际目录。
 *
 * 存量项目的容器目录名不完全等于组件名
 * （比如组件叫 HomePage，目录可能是 home 或 HomePage）。
 *
 * @param {string} projectDir 项目根目录
 * @param {string[]} files 项目内源码文件
 * @param {string} comp 组件名
 * @returns {string} 目录（相对项目根），找不到返回 ''
 */
function findPageDir(projectDir, files, comp) {
  if (!comp) return ''
  const lower = comp.toLowerCase()
  /* 优先：路径里含该名字的目录 */
  const dirs = new Set()
  for (const f of files) {
    const parts = f.split('/')
    for (let i = 1; i < parts.length; i++) {
      const seg = parts[i]
      if (seg.toLowerCase() === lower) dirs.add(parts.slice(0, i + 1).join('/'))
    }
  }
  const exact = [...dirs].find((d) => d.split('/').pop().toLowerCase() === lower)
  if (exact) return exact
  const fuzzy = [...dirs].find((d) => d.toLowerCase().includes(lower))
  return fuzzy || ''
}

/* ------------------------------------------------------------------ *
 * 页面目录推导（路由表缺失时的兜底）
 * ------------------------------------------------------------------ */

/** 页面目录候选根 */
const PAGE_ROOTS = [
  'src/pages',
  'src/routes',
  'src/views',
  'src/containers',
  'src/screens',
  'app/containers',
  'app/pages',
  'pages',
  'containers',
  'views',
]

/**
 * 没有路由表时，从页面目录推导页面清单。
 *
 * @param {string} projectDir 项目根
 * @param {string[]} files 项目内源码文件
 * @returns {Array<object>} [{ path, name, component, dir }]
 */
function pagesFromDirs(projectDir, files) {
  const out = []
  const seen = new Set()

  for (const root of PAGE_ROOTS) {
    for (const f of files) {
      if (!f.startsWith(root + '/')) continue
      const rest = f.slice(root.length + 1)
      const parts = rest.split('/')
      /* 只取第一层目录作为页面（更深的是页面内部组件） */
      if (parts.length < 2) continue
      const pageDir = `${root}/${parts[0]}`
      if (seen.has(pageDir)) continue
      seen.add(pageDir)
      out.push({
        path: `/${parts[0].toLowerCase()}`,
        name: parts[0],
        component: parts[0],
        dir: pageDir,
      })
    }
  }
  return out
}

/* ------------------------------------------------------------------ *
 * 主流程
 * ------------------------------------------------------------------ */

/**
 * 扫描所有源项目，产出页面清单。
 * @returns {Array<object>} 项目页面数组
 */
function collectPages() {
  const projects = []

  console.log('SRC_SOURCES len', SRC_SOURCES.length, SRC_SOURCES.map(s=>s.root.slice(-20)));
  for (const src of SRC_SOURCES) {
    console.log('enter source', src.root, fs.existsSync(src.root));
    if (!fs.existsSync(src.root)) continue
    let entries = []
    try {
      entries = fs.readdirSync(src.root, { withFileTypes: true })
    } catch {
      continue
    }
    for (const e of entries) {
      if (!e.isDirectory() || e.name.startsWith('.')) continue
      const projectDir = path.join(src.root, e.name)
      /* 只处理看起来像前端项目的目录 */
      const pkgPath = path.join(projectDir, 'package.json')
      if (!fs.existsSync(pkgPath)) continue
      let pkg = null
      try {
        pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'))
      } catch {
        continue
      }
      const deps = { ...(pkg.dependencies || {}), ...(pkg.devDependencies || {}) }
      const stack = []
      if (deps.react) stack.push('React')
      if (deps.vue) stack.push('Vue')
      if (!stack.length) continue

      const files = listSources(projectDir)
      const routeFiles = files.filter(isRouteFile)

      let pages = []
      for (const rf of routeFiles) {
        /* 目录可能在我们列完文件后被改动（源库是共享目录），
           读不到就跳过这一份，不能让整个生成中断。 */
        let text = ''
        try {
          text = fs.readFileSync(path.join(projectDir, rf), 'utf8')
        } catch {
          continue
        }
        const entries2 = parseRouteEntries(text)
        for (const e of entries2) {
          const dir = findPageDir(projectDir, files, e.component)
          pages.push({ ...e, dir, from: 'route' })
        }
      }

      /* 路由表没解析出页面 → 退回目录推导 */
      if (!pages.length) {
        pages = pagesFromDirs(projectDir, files).map((p) => ({ ...p, from: 'dir' }))
      }

      /* 去重（按 path + dir） */
      const seen = new Set()
      pages = pages.filter((p) => {
        const key = `${p.path}|${p.dir}|${p.component}`
        if (seen.has(key)) return false
        seen.add(key)
        return true
      })

      /* 归类 + 清洗路径参数 */
      pages = pages.map((p) => {
        const name = p.component || p.name || p.path.replace(/^\//, '') || 'index'
        const cleanPath = p.path.replace(/\/\(\*\).*/, '').replace(/\/:[^/]+/g, '') || '/'
        return {
          path: cleanPath,
          rawPath: p.path,
          name,
          dir: p.dir,
          kind: kindOf(name, p.path),
          from: p.from,
        }
      })

      /* 过滤掉明显不是页面的（纯常量、纯配置文件） */
      pages = pages.filter((p) => {
        const n = p.name.toLowerCase()
        return !/^(constants?|config|const|enum|types?|utils?|helpers?|api|apis|mock|mocks|actions?|reducers?|sagas?|selectors?|messages?|i18n|locales?)$/.test(n)
      })

      if (!pages.length) { console.log('SKIP empty', e.name, 'rf=',routeFiles.length,'files=',files.length); continue }

      projects.push({
        name: pkg.name || e.name,
        dirName: e.name,
        sourcePath: projectDir,
        stack,
        pages,
      })
    }
  }

  return projects
}

/* ------------------------------------------------------------------ *
 * 输出
 * ------------------------------------------------------------------ */

/**
 * 渲染 pages.js。
 * @param {Array<object>} projects 项目数组
 * @returns {string} 文件内容
 */
function render(projects) {
  const lines = []
  lines.push('/**')
  lines.push(' * lib/legacy/pages.js · 存量项目的**真实页面清单**（生成物，勿手改）')
  lines.push(' * ===============================================================')
  lines.push(' * 用户诉求：「具体项目的话，需要实现具体功能……你要仿造她的实现首页、')
  lines.push(' * 详情以及其他各个页面，不要只放代码」。')
  lines.push(' *')
  lines.push(' * 与 modules.js 的分工：')
  lines.push(' *   - modules.js = 「有哪些功能模块」（代码颗粒度）')
  lines.push(' *   - pages.js   = 「有哪些页面」（用户视角的入口）← 本文件')
  lines.push(' *')
  lines.push(' * 页面来源：')
  lines.push(' *   from=route —— 从源项目真实路由表解析（path + 绑定组件）')
  lines.push(' *   from=dir   —— 路由表缺失时，从页面目录推导')
  lines.push(' *')
  lines.push(' * kind 是**页面语义原型**，决定界面上渲染哪种可交互页面：')
  lines.push(' *   ' + Object.entries(KIND_LABEL).map(([k, v]) => `${k}=${v}`).join(' · '))
  lines.push(' *')
  lines.push(' * ⚠ 由 scripts/legacy-pages.mjs 生成；改规则请改脚本后重跑。')
  lines.push(' */')
  lines.push('')
  lines.push('/** 页面语义原型 → 中文标签 */')
  lines.push('export const PAGE_KIND_LABEL = ' + JSON.stringify(KIND_LABEL, null, 2))
  lines.push('')
  lines.push('/** 全部页面语义原型 */')
  lines.push('export const PAGE_KINDS = ' + JSON.stringify(PAGE_KINDS))
  lines.push('')
  lines.push('/** 项目 → 页面清单 */')
  lines.push('export const LEGACY_PAGES = [')
  for (const p of projects) {
    lines.push('  {')
    lines.push(`    name: ${JSON.stringify(p.name)},`)
    lines.push(`    dirName: ${JSON.stringify(p.dirName)},`)
    lines.push(`    stack: ${JSON.stringify(p.stack)},`)
    lines.push('    pages: [')
    for (const pg of p.pages) {
      lines.push('      {')
      lines.push(`        path: ${JSON.stringify(pg.path)},`)
      lines.push(`        rawPath: ${JSON.stringify(pg.rawPath)},`)
      lines.push(`        name: ${JSON.stringify(pg.name)},`)
      lines.push(`        dir: ${JSON.stringify(pg.dir)},`)
      lines.push(`        kind: ${JSON.stringify(pg.kind)},`)
      lines.push(`        from: ${JSON.stringify(pg.from)},`)
      lines.push('      },')
    }
    lines.push('    ],')
    lines.push('  },')
  }
  lines.push(']')
  lines.push('')
  lines.push('/** 页面总数 */')
  lines.push('export const LEGACY_PAGE_TOTAL = LEGACY_PAGES.reduce((s, p) => s + p.pages.length, 0)')
  lines.push('')
  lines.push('/** 有页面的项目数 */')
  lines.push('export const LEGACY_PAGE_PROJECTS = LEGACY_PAGES.length')
  lines.push('')
  lines.push('/** 语义原型分布 */')
  lines.push('export const LEGACY_PAGE_KIND_COUNTS = (() => {')
  lines.push('  const map = new Map()')
  lines.push('  for (const p of LEGACY_PAGES) {')
  lines.push('    for (const pg of p.pages) map.set(pg.kind, (map.get(pg.kind) || 0) + 1)')
  lines.push('  }')
  lines.push('  return [...map.entries()].map(([kind, count]) => ({ kind, label: PAGE_KIND_LABEL[kind], count }))')
  lines.push('})()')
  lines.push('')
  lines.push('/**')
  lines.push(' * 按项目名取页面清单。')
  lines.push(' * @param {string} name 项目名')
  lines.push(' * @returns {Array<object>} 页面数组')
  lines.push(' */')
  lines.push('export function getProjectPages(name) {')
  lines.push('  const hit = LEGACY_PAGES.find((p) => p.name === name || p.dirName === name)')
  lines.push('  return hit ? hit.pages : []')
  lines.push('}')
  lines.push('')
  lines.push('export default LEGACY_PAGES')
  lines.push('')
  return lines.join('\n')
}

const projects = collectPages()
const outPath = path.join(ROOT, 'src/lib/legacy/pages.js')
fs.writeFileSync(outPath, render(projects), 'utf8')

const total = projects.reduce((s, p) => s + p.pages.length, 0)
const fromRoute = projects.reduce(
  (s, p) => s + p.pages.filter((x) => x.from === 'route').length,
  0,
)
console.log(
  `✓ pages.js 已生成：${projects.length} 个项目 / ${total} 个页面（路由解析 ${fromRoute} · 目录推导 ${total - fromRoute}）`,
)
