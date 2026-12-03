/**
 * legacy-hub.test.mjs · 存量项目工作台闭环守卫
 * ===============================================================
 * 用户反馈（12/02）：「存量项目下面的有点混乱」+「没有办法完美闭环，请仔细优化」。
 *
 * 守卫五件事（18 轮反转：五模块导航从页内 tabbar 收回侧栏 menu）：
 *   1. 五模块路由清单只有一份真源，侧栏从真源派生五个菜单项，内容区不再铺 tabbar；
 *   2. 五模块是侧栏真实菜单项（各自高亮）、详情页只高亮分组并自动展开；
 *   3. 头部标题对模块页取 pageMeta、对详情页取加密 title；
 *   4. 详情页有可新标签打开的返回工作台入口，?domain= 变化会同步选中域；
 *   5. 五模块页与 47 个生成页统一「父容器差值留白」口径。
 *
 * ⚠ 不做 i18n（用户 11/17 约定）：守卫文本为中文直给。
 */
import { ok, eq } from './harness.mjs'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8')

const PAGES = [
  'LegacyIntro', 'LegacyLab', 'LegacyFeatures', 'LegacyModules', 'LegacyMethods',
]
const hubLib = read('src/lib/legacy/hub.js')
const ROUTES = [...hubLib.matchAll(/value: '(\/legacy[^']*)'/g)].map((m) => m[1])

export default [
  ['五模块路由单一真源，侧栏菜单从真源派生、内容区不铺 tabbar', () => {
    eq(ROUTES.length, 5, `工作台模块数变化：${ROUTES.join('、')}`)
    const layout = read('src/layouts/Layout.jsx')
    ok(layout.includes("import { LEGACY_HUB_ITEMS } from '../lib/legacy/hub.js'"),
      '侧栏没有从路由清单唯一真源派生五模块')
    ok(layout.includes('LEGACY_HUB_ITEMS.map('), '侧栏没有把五模块渲染成菜单项')
    /* 18 轮反转：内容区不再有 sticky tabbar（用户 feedback「四不像」） */
    ok(!layout.includes('LegacyHubNav'), 'Layout 仍渲染页内五模块 tabbar')
    for (const name of PAGES) {
      const page = read(`src/pages/${name}/index.jsx`)
      ok(!/LegacyHubNav/.test(page), `${name} 仍挂页内五模块 tabbar`)
    }
  }],

  ['侧栏五模块可达、页面路由独立可达、详情态不误导', () => {
    const nav = read('src/layouts/Layout.jsx')
    /* 18 轮：五模块是侧栏真实菜单项，不再只留一个入口 */
    for (const route of ROUTES) {
      ok(ROUTES.includes(route) && ['/legacy/intro', '/legacy', '/legacy/features', '/legacy/modules', '/legacy/methods'].includes(route),
        `侧栏菜单项 ${route} 未在真源清单`)
    }
    ok(nav.includes('children: LEGACY_HUB_ITEMS.map('), '侧栏没有展开五模块菜单项')

    const app = read('src/App.jsx')
    for (const route of ROUTES) {
      ok(app.includes(`path="${route.slice(1)}"`), `App.jsx 缺少 ${route} 路由`)
      ok(app.indexOf(`path="${route.slice(1)}"`) < app.indexOf('path="legacy/:slug"'),
        `${route} 必须排在 legacy/:slug 之前`)
    }

    /* 五模块页由 exact 高亮各自菜单项；详情页只点亮分组 */
    ok(nav.includes("keys = ['group-legacy']"), '详情页没有只点亮分组')
    /* 折叠分组后高亮项藏在里面等于没反馈 */
    ok(nav.includes("pathname.startsWith('/legacy') ? ['group-legacy'] : []"),
      '进入存量路径时没有自动展开 group-legacy')
  }],

  ['头部标题：模块页用 pageMeta，详情页用加密 title', () => {
    const layout = read('src/layouts/Layout.jsx')
    ok(layout.includes("import { getPageMeta } from '../lib/pageMeta.js'"),
      'Layout.jsx 没有引入 pageMeta 作为存量模块标题兜底')
    ok(layout.includes("const project = LEGACY_MANIFEST.find((p) => p.host === 'react' && p.slug === slug)"),
      '详情页 header 没有定位到项目')
    ok(layout.includes('return titleOf(project)'), '详情页 header 仍显示真实项目名，未用加密 title')
    const meta = read('src/lib/pageMeta.js')
    for (const route of ROUTES) {
      ok(meta.includes(`'${route}': {`), `pageMeta 缺少 ${route} 的标题登记`)
    }
  }],

  ['项目详情页可回工作台，深链参数变化同步选中域', () => {
    const dirs = fs.readdirSync(path.join(ROOT, 'src/pages/legacy'), { withFileTypes: true })
      .filter((d) => d.isDirectory()).map((d) => d.name)
    eq(dirs.length, 47, 'React 存量页面数量变化，需同步守卫与生成器')
    for (const dir of dirs) {
      const jsx = read(`src/pages/legacy/${dir}/index.jsx`)
      ok(jsx.includes('<Link className="lw-back" to="/legacy/intro"'),
        `${dir} 的返回入口没有指向存量工作台`)
      ok(jsx.includes("Workbench key={domainParam || ''}"),
        `${dir} 的 ?domain= 前进/后退不会同步选中域`)
      ok(!jsx.includes('useNavigate'), `${dir} 仍用命令式 navigate 做返回，无法新标签打开`)
    }
    const entry = read('src/pages/LegacyEntry/index.jsx')
    ok((entry.match(/to="\/legacy\/intro"/g) || []).length >= 2,
      'LegacyEntry 的兜底页没有返回工作台入口')
    const gen = read('scripts/legacy-port-react.mjs')
    ok(gen.includes('<Link className="lw-back" to="/legacy/intro"'), '生成器没写返回工作台入口')
    ok(gen.includes("Workbench key={domainParam || ''}"), '生成器没写深链同步 key')
  }],

  ['五模块页与生成页统一差值留白口径', () => {
    for (const name of PAGES) {
      const scss = read(`src/pages/${name}/index.scss`)
      ok(/padding: 0 8px 12px/.test(scss), `${name} 没有沿用父容器差值留白`)
      ok(/max-width: 100%/.test(scss), `${name} 不应再自带 max-width:1320px`)
      ok(/@media \(max-width: 1100px\)/.test(scss), `${name} 缺少 1100px 断点`)
      ok(/@media \(max-width: 720px\)/.test(scss), `${name} 缺少 720px 断点`)
    }
  }],
]
