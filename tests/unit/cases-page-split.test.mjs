/**
 * cases-page-split.test.mjs · AG-UI / A2UI「流程页 ↔ 案例对话页」拆分守卫
 * ===============================================================
 * 钉死四件事：
 *  1. 四条路由 / 四个懒加载入口 / 四份 pageMeta 一一对应；
 *  2. 原页只做知识与流程：不得出现 ChatPanel / 案例卡片组件，仍保留官网详解；
 *  3. 新页承接全部案例与提问：BusinessDemos + WorkCaseGallery（A2UI 含原语图谱）+ ChatPanel；
 *  4. 「回放协议过程」带 ?case=<id> 回原页，原页用 useSearchParams 接住；菜单各出现一次；
 *  5. 两个案例对话页的对话面板都排在案例卡前面，进页面第一屏就能提问。
 */
import { eq, ok } from './harness.mjs'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { PAGE_META } from '../../src/lib/pageMeta.js'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8')

const PAGES = [
  ['/ag-ui', 'loadAguiDemo', 'AguiDemo'],
  ['/ag-ui-cases', 'loadAguiCasesDemo', 'AguiCasesDemo'],
  ['/a2ui', 'loadA2uiDemo', 'A2uiDemo'],
  ['/a2ui-cases', 'loadA2uiCasesDemo', 'A2uiCasesDemo'],
]
const ROUTES = PAGES.map(([route]) => route)
const DIRS = PAGES.map(([, , dir]) => dir)

export default [
  ['四条路由都在 App.jsx 注册且进入预热清单，pageMeta 不漏项', () => {
    const app = read('src/App.jsx')
    for (const [route, loader] of PAGES) {
      ok(app.includes(`<Route path="${route.slice(1)}"`), `App.jsx 缺少路由 ${route}`)
      ok(app.includes(loader), `App.jsx 缺少 ${route} 的 loader ${loader}`)
      ok(Boolean(PAGE_META[route]), `pageMeta.js 缺少 ${route}`)
      ok(PAGE_META[route].description.length > 20, `${route} 的 meta 说明过短`)
    }
    const preheat = app.slice(app.indexOf('const allLoaders'), app.indexOf('allLoaders.forEach'))
    for (const [, loader] of PAGES) ok(preheat.includes(loader), `预热清单漏了 ${loader}`)
  }],

  ['流程页只留知识与流程，不出现对话面板与案例卡片', () => {
    for (const [dir, entry] of [['AguiDemo', '/ag-ui-cases'], ['A2uiDemo', '/a2ui-cases']]) {
      const src = read(`src/pages/${dir}/index.jsx`)
      for (const banned of ['ChatPanel', 'BusinessDemos', 'WorkCaseGallery']) {
        ok(!src.includes(banned), `${dir}/index.jsx 仍引用 ${banned}，拆分不干净`)
      }
      ok(src.includes('OfficialGuide') || src.includes('官网详解'), `${dir} 丢了官网详解独立模块`)
      ok(src.includes('useSearchParams'), `${dir} 没有接住案例页回跳的 ?case=`)
      ok(src.includes(entry), `${dir} 缺少案例对话页入口 ${entry}`)
    }
  }],

  ['案例对话页接住业务场景、案例库与对话面板', () => {
    const pairs = [
      ['AguiCasesDemo', 'BusinessDemos', 'WorkCaseGallery'],
      ['A2uiCasesDemo', 'BusinessDemos', 'WorkCaseGallery', 'primitiveCases'],
    ]
    for (const [dir, ...parts] of pairs) {
      const src = read(`src/pages/${dir}/index.jsx`)
      for (const part of parts) ok(src.includes(part), `${dir} 缺少 ${part}`)
      ok(src.includes('ChatPanel'), `${dir} 没有对话面板`)
      ok(!src.includes('OfficialGuide'), `${dir} 不应重复官网详解`)
      ok(src.includes('useNavigate'), `${dir} 缺少回跳流程页的导航`)
      ok(src.includes('?case='), `${dir} 的「回放协议过程」没有带 case id`)
      ok(src.includes('onAsk={handleAsk}'), `${dir} 的案例卡没有接「在对话中提问」`)
    }
    for (const dir of ['AguiCasesDemo', 'A2uiCasesDemo']) {
      ok(fs.existsSync(path.join(ROOT, `src/pages/${dir}/ChatPanel.jsx`)), `${dir}/ChatPanel.jsx 没搬过来`)
    }
  }],

  ['对话面板排在案例卡之前，两页顺序一致', () => {
    for (const dir of ['AguiCasesDemo', 'A2uiCasesDemo']) {
      const src = read(`src/pages/${dir}/index.jsx`)
      const chatAt = src.indexOf('<ChatPanel chatRequest={chatRequest} />')
      const casesAt = src.indexOf('<BusinessDemos')
      ok(chatAt > 0 && casesAt > 0, `${dir} 对话面板或案例卡缺失`)
      ok(chatAt < casesAt, `${dir} 对话面板应排在案例卡前面（当前在案例卡之后）`)
    }
  }],

  ['旧目录不再残留 ChatPanel 文件，四个菜单入口各一次', () => {
    for (const dir of ['AguiDemo', 'A2uiDemo']) {
      eq(fs.existsSync(path.join(ROOT, `src/pages/${dir}/ChatPanel.jsx`)), false, `${dir} 仍有旧 ChatPanel`)
    }
    const layout = read('src/layouts/Layout.jsx')
    for (const route of ROUTES) {
      const hits = layout.match(new RegExp(`key: '${route}'`, 'g')) || []
      eq(hits.length, 1, `${route} 在菜单里出现 ${hits.length} 次`)
    }
  }],

  ['SSR 冒烟覆盖四页，且案例断言只留在案例对话页', () => {
    const ssr = read('scripts/ssr-smoke.mjs')
    for (const dir of DIRS) ok(ssr.includes(`/src/pages/${dir}/index.jsx`), `SSR 没覆盖 ${dir}`)
    const flowPart = ssr.slice(ssr.indexOf("'AguiDemo AG-UI 知识与流程'"), ssr.indexOf("'AguiCasesDemo"))
    ok(!flowPart.includes("'客服 · 签收未收到'"), '流程页 SSR 不该再断言案例卡片')
    const casesPart = ssr.slice(ssr.indexOf("'AguiCasesDemo"), ssr.indexOf("'A2uiDemo"))
    ok(casesPart.includes("'客服 · 签收未收到'"), '案例页 SSR 应断言案例卡片')
    ok(casesPart.includes("'在对话中提问'"), '案例页 SSR 应断言对话入口')
  }],

  ['不新增 i18n 键：案例页文案直接给中文', () => {
    const layout = read('src/layouts/Layout.jsx')
    ok(layout.includes("label: 'AG-UI 案例对话'"), 'AG-UI 案例对话菜单应使用直给中文')
    ok(layout.includes("label: 'A2UI 案例对话'"), 'A2UI 案例对话菜单应使用直给中文')
    for (const dir of ['AguiCasesDemo', 'A2uiCasesDemo']) {
      const src = read(`src/pages/${dir}/index.jsx`)
      ok(!/t\('nav\.[A-Za-z]*[Cc]ases/.test(src), `${dir} 不应新增导航 i18n 键`)
    }
  }],
]
