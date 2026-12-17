/**
 * page-doc-times.test.mjs · 侧边栏「AI 文档」菜单下所有页面顶部时间守卫
 * ===============================================================
 * 钉死四件事：
 *  1. 时间真源覆盖 group-aidocs 下（除 /ai-guide）全部 9 个路由，日期合规、先后正确；
 *  2. 统一组件 DocTimeStamp 按路由取时间，未登记返回 null、不渲染；
 *  3. 9 个页面源码都接入了 DocTimeStamp（7 个范式页只在共享 PatternPage 接一次）；
 *  4. /ai-guide 不叠加页面级时间（它用当前文档的动态时间）。
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { eq, ok } from './harness.mjs'
import { PAGE_DOC_TIMES, getPageDocTime } from '../../src/lib/pageDocTimes.js'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const DATE = /^\d{4}-\d{2}-\d{2}$/
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8')

const ROUTES = [
  '/backend-patterns',
  '/pattern-typed-contract', '/pattern-bff', '/pattern-rsc',
  '/pattern-event-sourcing', '/pattern-crdt', '/pattern-sdui',
  '/apm-agent-branches', '/agui-mobile-old',
]

export default [
  ['时间真源：9 个文档页路由全覆盖、日期合规、生成不晚于升级', () => {
    eq(Object.keys(PAGE_DOC_TIMES).length, 9, '页面时间真源条目数应为 9')
    for (const route of ROUTES) {
      const tm = PAGE_DOC_TIMES[route]
      ok(tm, `${route} 未登记页面时间`)
      ok(DATE.test(tm.createdAt), `${route} createdAt 格式错误：${tm.createdAt}`)
      ok(DATE.test(tm.updatedAt), `${route} updatedAt 格式错误：${tm.updatedAt}`)
      ok(tm.createdAt <= tm.updatedAt, `${route} 生成时间晚于升级时间`)
    }
  }],

  ['getPageDocTime：命中返回时间、未登记返回 null（组件据此不渲染）', () => {
    const hit = getPageDocTime('/pattern-bff')
    ok(hit && DATE.test(hit.createdAt), '命中路由应返回时间')
    eq(getPageDocTime('/ai-guide'), null, '/ai-guide 不叠加页面级时间')
    eq(getPageDocTime('/not-registered'), null, '未登记路由应返回 null')
  }],

  ['DocTimeStamp 组件：生成/升级双 Tag + standalone 包裹 + 缺时间返回 null', () => {
    const src = read('src/components/DocTimeStamp/index.jsx')
    ok(src.includes('getPageDocTime(route)'), '组件应按路由取时间')
    ok(src.includes('生成 · {tm.createdAt}'), '组件缺生成时间 Tag')
    ok(src.includes('最后升级 · {tm.updatedAt}'), '组件缺最后升级时间 Tag')
    ok(src.includes('if (!tm || (!tm.createdAt && !tm.updatedAt)) return null'), '缺时间应返回 null')
    ok(src.includes('standalone ? <Space wrap>{tags}</Space> : tags'), 'standalone 应自行包 Space')
  }],

  ['9 个页面接入 DocTimeStamp：独立页各自接入，7 个范式页走共享组件', () => {
    /* 3 个独立文档页：各自 import + 使用对应 route */
    const standalonePages = [
      ['src/pages/BackendPatterns/index.jsx', '/backend-patterns', 'standalone'],
      ['src/pages/ApmAgentBranches/index.jsx', '/apm-agent-branches', false],
      ['src/pages/AguiMobileOld/index.jsx', '/agui-mobile-old', false],
    ]
    for (const [file, route, alone] of standalonePages) {
      const src = read(file)
      ok(src.includes('DocTimeStamp'), `${file} 未接入 DocTimeStamp`)
      ok(src.includes(`route="${route}"`), `${file} 未传 route=${route}`)
      if (alone) ok(src.includes('standalone'), `${file} 应 standalone 自带 Space`)
    }
    /* 7 个范式页共用的 PatternPage：动态 route，standalone */
    const shared = read('src/pages/PatternShared/PatternPage.jsx')
    ok(shared.includes('DocTimeStamp'), 'PatternPage 未接入 DocTimeStamp')
    ok(shared.includes('route={`/${pattern.route}`}'), 'PatternPage 应按 pattern.route 动态取时间')
    ok(shared.includes('standalone'), 'PatternPage 应 standalone 自带 Space')
  }],

  ['AiGuide 顶部保持当前文档动态时间，未叠加页面级 DocTimeStamp', () => {
    const src = read('src/pages/AiGuide/index.jsx')
    ok(!src.includes('DocTimeStamp'), 'AiGuide 不该叠加页面级时间组件')
    ok(src.includes('生成 · {doc.createdAt}') && src.includes('最后升级 · {doc.updatedAt}'),
      'AiGuide 应保留当前文档的动态生成/升级时间')
  }],
]
