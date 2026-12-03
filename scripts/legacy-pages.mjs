/**
 * legacy-pages.mjs · 从源项目**真实路由表**解析页面清单
 * ===============================================================
 * 用户诉求（关键转折）：
 *   「具体项目的话，需要实现具体功能，比如 e-commerce-wap 可能是个电商项目，
 *     你要仿造她的实现首页、详情以及其他各个页面，不要只放代码」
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
 * ⚠⚠ 项目清单的**唯一真源是扫描器**（src/lib/legacy/projects.js）：
 *   本脚本不再自己遍历素材库找项目，而是直接消费扫描器的项目名册。
 *   原因（踩过的坑）：
 *     - 多个不同项目共用同一个 package.json name
 *       （hc-apm-ec / ant-design-pro / hc-dashboard 各有好几份）；
 *     - 同一个项目名在两个素材库里各有一份（SVW-WEB 与 e-commerce-wap
 *       的 package.json name 都是 "e-commerce-wap"）。
 *   一旦按 name 关联，下游就会拿到「规模小的那一份」——
 *   e-commerce-wap 有 106 个页面，SVW-WEB 只有 64 个，
 *   按 name 取会拿到 64 页那套，页面匹配率直接掉到 5/68。
 *   扫描器的 `source::sourcePath`（素材库 + 库内相对目录）才是全局唯一键，
 *   本脚本按它关联，串台问题从根上消失。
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

import { LEGACY_PROJECTS, LEGACY_SOURCE_ROOTS } from '../src/lib/legacy/projects.js'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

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
 *
 * 注意：relative 必须**始终以项目根为基准**。
 * 若在递归里用当前层目录做基准，路径会漂移（子目录下的文件会被算成
 * 顶层文件），于是 path.join(projectDir, rel) 拼出根本不存在的路径。
 *
 * @param {string} dir 当前目录
 * @param {string} root 项目根
 * @param {number} depth 当前深度
 * @returns {string[]} 相对项目根的路径
 */
function listSources(dir, root, depth = 0) {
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
      out.push(...listSources(full, root, depth + 1))
    } else if (/\.(js|jsx|ts|tsx)$/.test(e.name)) {
      out.push(path.relative(root, full).replace(/\\/g, '/'))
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

  /* C：动态 import 形式 —— path 出现在上，import 在附近。
     存量项目里这是最常见的写法（e-commerce-wap 全部走这条）：
        {
          path: '/productlistsearch',
          getComponent(nextState, cb) {
            const importModules = Promise.all([
              import('containers/HomePage/reducer'),
              import('containers/ProductListsSearch'),
            ])
     所以取 import 规格里**最后一段不含 reducer/sagas 的**，那才是页面组件。 */
  const rx2 = /import\(\s*['"`]([^'"`]+)['"`]\s*\)/g
  while ((m = rx2.exec(clean))) {
    const spec = m[1]
    /* 跳过 reducer / sagas / actions / selectors —— 它们不是页面 */
    if (/\/(reducer|reducers|sagas|actions?|selectors?|constants?|messages?|types?)$/i.test(spec)) continue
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

/* ------------------------------------------------------------------ *
 * 页面目录定位
 * ------------------------------------------------------------------ */

/**
 * 页面根目录名。
 *
 * 存量项目里「页面所在目录」的叫法五花八门：
 *   src/pages（React / Umi）、src/routes（老 Umi）、src/views（Vue）、
 *   src/containers（redux 容器即页面）、app/containers（create-react-app 变体）…
 *
 * ⚠ 这些根目录**不一定在项目根下**：
 *   hc-apm-bi-davinci 是 Java 后端带 webapp 子工程，页面在
 *   `webapp/app/containers/...`——比项目根深了两层。
 *   写死 'src/pages' 这类固定前缀就全漏了。
 *   所以这里按**目录名**识别根，再叠加前缀匹配，
 *   任何深度下的 pages / views / containers / routes / screens 都认。
 *
 * 注意 components **不算**页面根：它是组件目录，不是页面。
 */
const PAGE_ROOT_NAMES = ['pages', 'views', 'containers', 'routes', 'screens']

/**
 * 固定前缀的页面根（历史项目的老写法）。
 * 与目录名识别互补：有些项目根目录就叫 'pages' 而不在上面任何一个名字下。
 */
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
 * 从文件路径里找出「页面根目录」的位置。
 *
 * 返回页面根的**前缀**（相对项目根），例如：
 *   'src/pages/EditReport/index.jsx'      → ['src/pages']
 *   'webapp/app/containers/Foo/index.jsx' → ['webapp/app/containers']
 *
 * @param {string} rel 相对项目根的文件路径
 * @returns {string[]} 页面根前缀数组
 */
function pageRootsOf(rel) {
  const parts = rel.split('/')
  const out = []
  /* 目录名识别：pages / views / containers / routes / screens */
  for (let i = 0; i < parts.length - 1; i += 1) {
    if (!PAGE_ROOT_NAMES.includes(parts[i].toLowerCase())) continue
    out.push(parts.slice(0, i + 1).join('/'))
  }
  /* 固定前缀识别 */
  for (const root of PAGE_ROOTS) {
    const rootParts = root.split('/')
    if (parts.length < rootParts.length + 2) continue
    if (parts.slice(0, rootParts.length).join('/') !== root) continue
    if (!out.includes(root)) out.push(root)
  }
  return out
}

/**
 * 找页面目录：路由组件名 → 项目内的实际目录。
 *
 * 存量项目里路由名与目录名常常不一致：
 *   路由 productlistsearch → 目录 ProductListsSearch（大小写不同）
 *   路由 signin            → 目录 ShotcutSignIn（名字完全不同）
 * 所以匹配要分级：完全相等 → 去非字母数字后等值 → 包含关系。
 *
 * ⚠ 包含关系必须**限制在页面根目录内**，否则会误命中：
 *   'AddAddress' 会包含命中 'app/components/A'（components/A 是组件目录），
 *   于是页面被指到一个跟它无关的组件目录上。
 *
 * @param {string[]} files 项目内源码文件
 * @param {string} comp 组件名 / 路由名
 * @returns {string} 目录（相对项目根），找不到返回 ''
 */
function findPageDir(files, comp) {
  if (!comp) return ''
  /* 只保留字母数字，去掉下划线 / 短横，便于 product_list 与 productlist 比较 */
  const squash = (s) => String(s).toLowerCase().replace(/[^a-z0-9]/g, '')

  /* 候选目录：文件路径上的每一级目录，但**必须是页面根下的那一层** */
  const dirs = new Set()
  for (const f of files) {
    const parts = f.split('/')
    for (const root of pageRootsOf(f)) {
      const rootParts = root.split('/')
      /* 页面根下的第 N 层（相对 root） */
      if (parts.length < rootParts.length + 2) continue
      /* 目录必须在 root 之下 */
      if (parts.slice(0, rootParts.length).join('/') !== root) continue
      dirs.add(parts.slice(0, rootParts.length + 1).join('/'))
    }
  }

  const target = squash(comp)
  if (!target) return ''

  /* 1. 目录名完全相等 */
  for (const d of dirs) {
    if (squash(d.split('/').pop()) === target) return d
  }
  /* 2. 目录名与目标互相包含（限长度，避免 'A' 命中一切） */
  if (target.length >= 4) {
    for (const d of dirs) {
      const base = squash(d.split('/').pop())
      if (!base || base.length < 4) continue
      if (base.includes(target) || target.includes(base)) return d
    }
  }
  return ''
}

/* ------------------------------------------------------------------ *
 * 页面目录推导（路由表缺失时的兜底）
 * ------------------------------------------------------------------ */

/**
 * 没有路由表时，从页面目录推导页面清单。
 *
 * @param {string[]} files 项目内源码文件
 * @returns {Array<object>} [{ path, name, component, dir }]
 */
function pagesFromDirs(files) {
  const out = []
  const seen = new Set()

  for (const f of files) {
    const parts = f.split('/')
    for (const root of pageRootsOf(f)) {
      const rootParts = root.split('/')
      if (parts.length < rootParts.length + 2) continue
      if (parts.slice(0, rootParts.length).join('/') !== root) continue
      /* 只取页面根下的第一层目录作为页面（更深的是页面内部组件） */
      const name = parts[rootParts.length]
      const pageDir = `${root}/${name}`
      if (seen.has(pageDir)) continue
      seen.add(pageDir)
      out.push({
        path: `/${name.toLowerCase()}`,
        name,
        component: name,
        dir: pageDir,
      })
    }
  }
  return out
}

/* ------------------------------------------------------------------ *
 * 主流程
 * ------------------------------------------------------------------ */

/** 素材库 key → 根目录 */
const ROOT_BY_SOURCE = new Map(LEGACY_SOURCE_ROOTS.map((s) => [s.key, s.root]))

/**
 * 扫描扫描器名册里的每个前端项目，产出页面清单。
 *
 * ⚠ 关键：以扫描器的项目名册为准，不再自己遍历素材库——
 *   这样「项目」这一层就与 modules.js / manifest.js 完全同源，
 *   后续按 key 关联不会再出现同名串台。
 *
 * @returns {Array<object>} 项目页面数组
 */
function collectPages() {
  const projects = []

  for (const project of LEGACY_PROJECTS) {
    /* 只处理**落到前端宿主**的项目（React 主站 / Vue 子应用）。
     *
     * ⚠ 判据是 host 而不是 stack：
     *   存量项目里有一批「后端工程带前端子工程」的形态——
     *   hc-apm-bi-davinci 根目录是 Java 工程，package.json 里没有 react，
     *   stack 首位是 Java；但它的 webapp/app/containers 下是一整套 React 页面。
     *   扫描器按 stack 首位把它判成 Java，但**它的功能模块是落主站**的（host=react），
     *   不给它解析页面，这些 React 页面就一个都仿不出来。
     *
     *   host 的定义（扫描器）：stack 含 Vue → vue，否则 react。
     *   换句话说 host 才是「这份代码要落到哪个宿主」的准确答案。 */
    if (project.host !== 'react' && project.host !== 'vue') continue

    const srcRoot = ROOT_BY_SOURCE.get(project.source)
    if (!srcRoot) continue
    const projectDir = path.join(srcRoot, project.sourcePath)
    if (!fs.existsSync(projectDir)) continue

    const files = listSources(projectDir, projectDir)
    if (!files.length) continue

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
        /* 组件名没解析出来时，用路由 path 的末段去反查目录 */
        const probe = e.component || e.name || e.path.split('/').filter(Boolean).pop() || ''
        const dir = findPageDir(files, probe)
        pages.push({ ...e, dir, from: 'route' })
      }
    }

    /* 路由表 + 目录推导**合并**，而不是二选一。
     *
     * ⚠ 两边的信息是互补的，缺一不可：
     *   - 路由表提供**真实访问路径**（/editreport）与页面语义；
     *   - 目录推导提供**源码目录**（src/pages/EditReport）。
     *   存量项目里 iws-web 的路由写成 { path: '/editreport', name: 'SYSTEMTITLE' }
     *   —— name 是 i18n 占位键，组件名解析不出来，dir 为空；
     *   而目录推导能定位到 src/pages/EditReport。
     *   若按 path 去重（先来先得），目录推导那一路会被整个丢掉，
     *   结果就是这个页面「有路径、没目录」，模块归不进去。
     *
     * 所以合并规则是：**路由页优先，但目录推导可以给路由页补目录**；
     * 路由表完全没提到的目录，才作为独立页面补进来。 */
    const routePages = pages
    const dirPages = pagesFromDirs(files)
    const dirByPath = new Map()
    for (const dp of dirPages) {
      /* 目录推导的 path 是小写目录名；路由 path 常常同形 */
      const k = dp.path.toLowerCase()
      if (!dirByPath.has(k)) dirByPath.set(k, dp)
    }

    /* 1. 路由页：目录为空时，用目录推导的结果补上 */
    for (const rp of routePages) {
      if (!rp.dir) {
        const dp = dirByPath.get(String(rp.path).toLowerCase())
        if (dp) rp.dir = dp.dir
      }
    }

    /* 2. 目录里存在、路由表没提到的 → 补成独立页面 */
    const coveredDirs = new Set(routePages.map((p) => p.dir).filter(Boolean))
    const coveredPaths = new Set(routePages.map((p) => String(p.path).toLowerCase()))
    for (const dp of dirPages) {
      if (dp.dir && coveredDirs.has(dp.dir)) continue
      if (coveredPaths.has(dp.path.toLowerCase())) continue
      routePages.push({ ...dp, from: 'dir' })
    }
    pages = routePages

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
      /* 页面名优先取组件名，其次路由名，最后目录名。
       *
       * ⚠ 路由名常是 **i18n 占位键**（iws-web 满屏 SYSTEMTITLE），
       *   这种名字对用户毫无意义，要让位给目录名——
       *   目录名才是这个页面真实的样子（EditReport / Nurse / Schedule）。 */
      const dirBase = p.dir ? p.dir.split('/').pop() : ''
      const rawName = p.component || p.name || ''
      const isPlaceholder = !rawName || /^[A-Z][A-Z0-9_]{3,}$/.test(rawName)
      const name = isPlaceholder ? dirBase || rawName || p.path.replace(/^\//, '') || 'index' : rawName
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

    if (!pages.length) continue

    projects.push({
      /* 全局唯一键：素材库 + 库内相对目录。跨素材库也不会撞。 */
      key: `${project.source}::${project.sourcePath}`,
      /* 展示名：优先用 package.json name，缺失时退回目录名 */
      name: project.pkgName || project.name,
      /* 目录名（素材库内的相对路径），下游按它定位源码 */
      dirName: project.sourcePath,
      pkgName: project.pkgName || null,
      source: project.source,
      /* 前端技术栈：只取 React / Vue。
       * davinci 这类「Java 工程 + React 子工程」的项目栈是 Java，
       * 但它落的是 React 主站，技术栈要按宿主算，不能照抄 stack。 */
      stack: project.stack.includes('React')
        ? ['React']
        : project.stack.includes('Vue')
          ? ['Vue']
          : [project.host === 'vue' ? 'Vue' : 'React'],
      pages,
    })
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
  lines.push(' * ⚠ key = 「素材库::库内相对目录」，是全局唯一键。')
  lines.push(' *   name（package.json 名）会撞车 —— 多个不同项目共用同一个 name，')
  lines.push(' *   同一个 name 还可能同时存在于两个素材库（SVW-WEB 与 e-commerce-wap）。')
  lines.push(' *   下游必须按 key 关联，不能按 name。')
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
    lines.push(`    key: ${JSON.stringify(p.key)},`)
    lines.push(`    name: ${JSON.stringify(p.name)},`)
    lines.push(`    dirName: ${JSON.stringify(p.dirName)},`)
    lines.push(`    pkgName: ${JSON.stringify(p.pkgName)},`)
    lines.push(`    source: ${JSON.stringify(p.source)},`)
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
  lines.push('/** 项目 key → 项目条目 */')
  lines.push('export const LEGACY_PAGE_BY_KEY = new Map(LEGACY_PAGES.map((p) => [p.key, p]))')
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
  lines.push(' * 按项目 key 取页面清单（推荐）。')
  lines.push(' *')
  lines.push(' * ⚠ 也兼容按 name / 目录名查，但那是**降级**路径：')
  lines.push(' *   多个项目共用 name 时会拿到第一个命中的（规模未必对）。')
  lines.push(' *   页面匹配率对口径敏感，务必用 key。')
  lines.push(' *')
  lines.push(' * @param {string} nameOrKey 项目 key 或名称')
  lines.push(' * @returns {Array<object>} 页面数组')
  lines.push(' */')
  lines.push('export function getProjectPages(nameOrKey) {')
  lines.push('  const byKey = LEGACY_PAGE_BY_KEY.get(nameOrKey)')
  lines.push('  if (byKey) return byKey.pages')
  lines.push('  const hit = LEGACY_PAGES.find((p) => p.dirName === nameOrKey || p.name === nameOrKey)')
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
