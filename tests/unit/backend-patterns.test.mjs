/**
 * backend-patterns.test.mjs · 六范式独立页 + 集中比较页守卫
 * ===============================================================
 * 钉死五件事：
 *   ① 后端内容层六类范式齐全，路由映射与真功能工作台一一对应；
 *   ② 六台引擎按 demo.kind 分发，纯算法层无副作用、无业务字面量；
 *   ③ 前端页面零业务字段、不 import backend、只经 useCatalog 取数；
 *   ④ 六个独立路由四步、导航子菜单、i18n 十语种键全部同步；
 *   ⑤ SSR smoke 覆盖集中比较页与六个独立页。
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8')
const exists = (p) => fs.existsSync(path.join(ROOT, p))

const cases = []
const ok = (cond, msg) => cases.push([msg, () => {
  if (!cond) throw new Error(msg)
}])
const eq = (a, b, msg) => cases.push([msg, () => {
  if (a !== b) throw new Error(`${msg}（实际 ${a} / 期望 ${b}）`)
}])
const length = (arr, n, msg) => cases.push([msg, () => {
  if (!Array.isArray(arr) || arr.length !== n) {
    throw new Error(`${msg}（实际 ${Array.isArray(arr) ? arr.length : '非数组'} / 期望 ${n}）`)
  }
}])

const stripComments = (src) => src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '')
const specifiers = (src) => [...src.matchAll(/(?:from\s+|import\s*)['"]([^'"]+)['"]/g)].map((m) => m[1])

const CONTENT = 'src/features/agent-ui/backend/data/aiContent/backendPatternsData.js'
const CONTENT_INDEX = 'src/features/agent-ui/backend/data/aiContent/index.js'
const HOOK = 'src/features/agent-ui/frontend/hooks/useCatalog.js'
const PAGE = 'src/pages/BackendPatterns/index.jsx'
const COMPARE = 'src/pages/BackendPatterns/components/ComparisonView.jsx'
const SHARED_PAGE = 'src/pages/PatternShared/PatternPage.jsx'
const SHARED_ENGINE = 'src/pages/PatternShared/DemoEngine.jsx'
const LIB = 'src/pages/PatternShared/lib.js'
const APP = 'src/App.jsx'
const LAYOUT = 'src/layouts/Layout.jsx'
const SSR = 'scripts/ssr-smoke.mjs'
const LANGS = ['zh-CN', 'zh-TW', 'en', 'ja', 'ko', 'de', 'fr', 'th', 'mn', 'bo']

const PAGES = [
  { id: 'typed-contract', dir: 'PatternTypedContract', route: 'pattern-typed-contract', nav: 'patternTypedContract', engine: 'ContractEngine', kind: 'split' },
  { id: 'bff', dir: 'PatternBff', route: 'pattern-bff', nav: 'patternBff', engine: 'BffEngine', kind: 'fanin' },
  { id: 'rsc', dir: 'PatternRsc', route: 'pattern-rsc', nav: 'patternRsc', engine: 'StreamEngine', kind: 'stream' },
  { id: 'event-sourcing', dir: 'PatternEventSourcing', route: 'pattern-event-sourcing', nav: 'patternEventSourcing', engine: 'ReplayEngine', kind: 'replay' },
  { id: 'crdt', dir: 'PatternCrdt', route: 'pattern-crdt', nav: 'patternCrdt', engine: 'CrdtEngine', kind: 'merge' },
  { id: 'industrial-sdui', dir: 'PatternSdui', route: 'pattern-sdui', nav: 'patternSdui', engine: 'SduiEngine', kind: 'tree' },
]

/* —— ① 内容层结构 —— */
{
  const src = read(CONTENT)
  ok(src.includes('export const PATTERNS'), '后端内容层须导出 PATTERNS')
  ok(src.includes("scope: 'backend-patterns'"), '目录 scope 必须为 backend-patterns')
  ok(src.includes('export const COMPARE_COLUMNS'), '须导出对照表列定义')
  ok(src.includes('export const SECTION_KEYS'), '须导出六维分区定义')
  ok(src.includes('export const PATTERN_ROUTES'), '须导出六范式路由映射')
  ok(src.includes('export const PATTERN_WORKBENCHES'), '须导出六范式工作台数据')
  ok(src.includes('export const PATTERN_ASK'), '须导出六范式「输入→回答」规则表')

  const mod = await import(`file://${path.join(ROOT, CONTENT)}`)
  const { PATTERNS, COMPARE_COLUMNS, SECTION_KEYS, PATTERN_STATS, PATTERN_ROUTES, PATTERN_WORKBENCHES, PATTERN_ASK, BACKEND_PATTERNS_CATALOG } = mod
  length(PATTERNS, 6, '范式数量须为 6')
  length(SECTION_KEYS, 6, '分析维度须为 6')
  length(COMPARE_COLUMNS, 5, '对照表列数须为 5')
  eq(Object.keys(PATTERN_ROUTES).length, 6, '路由映射须为 6 条')
  eq(Object.keys(PATTERN_WORKBENCHES).length, 6, '工作台数据须为 6 份')
  eq(PATTERN_STATS.patterns, PATTERNS.length, '统计里的范式数须从 PATTERNS 派生')
  eq(PATTERN_STATS.dimensions, SECTION_KEYS.length, '统计里的维度数须从 SECTION_KEYS 派生')
  eq(PATTERN_STATS.demos, PATTERNS.filter((p) => p.demo?.kind).length, '统计里的 demo 数须从 PATTERNS 派生')

  const ids = new Set()
  for (const p of PATTERNS) {
    ok(Boolean(p.id) && !ids.has(p.id), `范式 id 须唯一：${p.id}`)
    ids.add(p.id)
    ok(typeof p.name === 'object' && p.name['zh-CN'] && p.name.en, `${p.id} 名称须双语`)
    ok(Boolean(p.diff?.length) && Boolean(p.pros?.length) && Boolean(p.cons?.length), `${p.id} 须有区别与优缺点`)
    ok(Boolean(p.impl?.length) && Boolean(p.hard?.length) && Boolean(p.problems?.length), `${p.id} 须有实现关键、疑难点与问题`)
    ok(Boolean(p.decision) && Boolean(p.demo?.kind), `${p.id} 须有选型建议与 demo`)
    for (const s of SECTION_KEYS) {
      ok(Array.isArray(p[s.key]) && p[s.key].length > 0, `${p.id}.${s.key} 须为非空数组`)
    }
    ok(Boolean(PATTERN_ROUTES[p.id]), `${p.id} 须有独立路由`)
    ok(Boolean(PATTERN_WORKBENCHES[p.id]), `${p.id} 须有真功能工作台数据`)
    const ask = PATTERN_ASK[p.id]
    ok(Boolean(ask?.placeholder) && Array.isArray(ask?.examples) && ask.examples.length > 0, `${p.id} 须有 ask 示例句`)
    ok(Array.isArray(ask?.rules) && ask.rules.length >= 3, `${p.id} 须有至少 3 条案例触发规则`)
    for (const rule of ask?.rules || []) {
      ok(Boolean(rule.pattern) && Boolean(rule.answer) && typeof rule.answer === 'object', `${p.id} 规则须有 pattern 与回答载荷`)
    }
  }

  length(BACKEND_PATTERNS_CATALOG.patterns, 6, '下发目录须含 6 份模式')
  for (const p of BACKEND_PATTERNS_CATALOG.patterns) {
    ok(Boolean(p.route), `${p.id} 下发数据须带 route`)
    ok(Boolean(p.demo?.workbench), `${p.id} 下发数据须带 demo.workbench`)
    ok(Array.isArray(p.demo?.ask?.rules) && p.demo.ask.rules.length >= 3, `${p.id} 下发数据须带 demo.ask 规则表`)
    /* 咖啡点单案例必须能被触发词命中（与 agui/a2ui 同一批业务） */
    if (p.id !== 'crdt') {
      ok(p.demo.ask.rules.some((r) => r.pattern.includes('拿铁')), `${p.id} 须包含咖啡点单触发词`)
    }
  }
}

/* —— ② 六台引擎 + 纯算法层 —— */
{
  const dispatcher = stripComments(read(SHARED_ENGINE))
  const kinds = [...dispatcher.matchAll(/case '([a-z]+)':/g)].map((m) => m[1])
  for (const p of PAGES) {
    ok(kinds.includes(p.kind), `分发器须覆盖 ${p.id} 的 kind=${p.kind}`)
    const enginePath = `src/pages/PatternShared/engines/${p.engine}.jsx`
    ok(exists(enginePath), `须有引擎文件 ${enginePath}`)
    const pagePath = `src/pages/${p.dir}/index.jsx`
    ok(exists(pagePath), `须有独立页 ${pagePath}`)
    ok(read(pagePath).includes(`patternId="${p.id}"`), `${p.dir} 须按 patternId 取自己的数据`)
  }
  ok(dispatcher.includes('wbUnknownEngine') && dispatcher.includes('type="warning"'), '未知 kind 须降级可见警告，不得静默 return null')
  ok(dispatcher.includes('type="warning"'), '未知 kind 须用警告样式提示')

  const lib = read(LIB)
  for (const fn of ['generateType', 'validatePayload', 'renameSchemaField', 'lwwWinner', 'mergeEdits', 'replayEvents', 'inspectNode', 'inspectTree', 'matchRule']) {
    ok(lib.includes(`export function ${fn}`), `纯算法层须导出 ${fn}`)
  }
  ok(!specifiers(stripComments(lib)).some((s) => s.includes('backend/')), '纯算法层不得 import backend/')
  ok(!/\bsetTimeout\b|\bfetch\s*\(/.test(stripComments(lib)), '纯算法层不得含异步副作用')

  /* 六页交互入口统一：每台引擎都挂共享提问控制台（输入 → 回答） */
  const askConsole = 'src/pages/PatternShared/AskConsole.jsx'
  ok(exists(askConsole), '须有共享 AskConsole')
  for (const p of PAGES) {
    const engine = read(`src/pages/PatternShared/engines/${p.engine}.jsx`)
    ok(engine.includes("from '../AskConsole.jsx'"), `${p.engine} 须挂 AskConsole（输入→回答）`)
    ok(engine.includes('onAnswer') || engine.includes('handleAnswer'), `${p.engine} 须处理回答`)
  }
}

/* —— ③ 前端边界 —— */
{
  const files = [
    PAGE, COMPARE, SHARED_PAGE, SHARED_ENGINE, LIB,
    'src/pages/PatternShared/index.scss',
    'src/pages/BackendPatterns/index.scss',
    ...PAGES.flatMap((p) => [
      `src/pages/${p.dir}/index.jsx`,
      `src/pages/PatternShared/engines/${p.engine}.jsx`,
    ]),
  ]
  const businessTerms = ['tRPC', 'CrewAI', 'Dify', 'AutoGen', 'LangGraph']
  for (const file of files) {
    const code = stripComments(read(file))
    ok(!specifiers(code).some((s) => s.includes('backend/')), `${file} 不得 import backend/`)
    for (const term of businessTerms) {
      ok(!code.includes(term), `${file} 不得出现业务专名 ${term}`)
    }
  }
  ok(read(PAGE).includes("useCatalog('backend-patterns')"), '集中比较页须经 useCatalog 取数')
  ok(read(SHARED_PAGE).includes("useCatalog('backend-patterns')"), '共享范式页须经 useCatalog 取数')
  ok(!read(COMPARE).includes('useCatalog('), 'ComparisonView 只吃 props，不自己调 useCatalog')
  ok(read(CONTENT_INDEX).includes("'backend-patterns': BACKEND_PATTERNS_CATALOG"), 'scope 须挂到 AI_CONTENT_CATALOGS')
  ok(read(HOOK).includes('patterns: [], columns: [], sections: []'), '空目录须补新 scope 结构')
}

/* —— ④ 路由 / 导航 / i18n —— */
{
  const app = read(APP)
  ok(app.includes("import('./pages/BackendPatterns/index.jsx')"), 'App 须有集中比较页 loadXxx')
  ok(app.includes('lazy(loadBackendPatterns)'), 'App 须有集中比较页 lazy')
  ok(app.includes('<Route path="backend-patterns"'), 'App 须有集中比较页 Route')

  const layout = read(LAYOUT)
  /* 12/16 定稿：六范式案例页 + 集中比较页归位到「Agent 框架」分组（用户指定，
     上一轮误删后恢复）；AI 文档组只留 6 个分类 menu + 2 个生产取证页。 */
  ok(!layout.includes("key: 'group-aidocs-split'"), 'AI 文档不该再有「分离模式」二级子菜单')
  const aidocsBlock = layout.slice(
    layout.indexOf("key: 'group-aidocs'"),
    layout.indexOf("key: 'group-agentlab'"),
  )
  ok(!aidocsBlock.includes("key: '/backend-patterns'"), '分离模式不该再出现在侧栏 AI 文档分组')
  const agentlabBlock = layout.slice(
    layout.indexOf("key: 'group-agentscope'"),
    layout.indexOf("key: 'group-learn'"),
  )
  ok(agentlabBlock.includes("key: '/backend-patterns'"), '分离模式须归到 Agent 框架分组')

  const docCompare = read('docs/AI-FRONTEND-PATTERNS-FULL-COMPARE.md')
  for (const p of PAGES) {
    const Pascal = p.dir
    ok(app.includes(`import('./pages/${Pascal}/index.jsx')`), `${p.id} 须有 loadXxx`)
    ok(app.includes(`lazy(load${Pascal})`), `${p.id} 须有 lazy`)
    ok(app.includes(`<Route path="${p.route}"`), `${p.id} 须有 Route`)
    ok(app.includes(`load${Pascal},`), `${p.id} 须加入 allLoaders 预热`)
    /* 12/16 定稿：入口恢复到「Agent 框架」分组；文档正文也保留明文路径 */
    ok(agentlabBlock.includes(`key: '/${p.route}'`), `${p.id} 须在 Agent 框架分组有导航项`)
    ok(docCompare.includes(`/${p.route}`), `${p.id} 须在六范式对照文档里保留明文入口`)
    for (const lang of LANGS) {
      const nav = JSON.parse(read(`src/i18n/locales/${lang}/nav.json`))
      ok(Boolean(nav[p.nav]), `${lang}/nav.json 须有 ${p.nav} 键`)
    }
  }

  for (const lang of LANGS) {
    const ns = JSON.parse(read(`src/i18n/locales/${lang}/backendPatterns.json`))
    ok(Boolean(ns.title) && Boolean(ns.tabOverview), `${lang}/backendPatterns.json 须有标题与页签名`)
    ok(Boolean(ns.wbWorkbench) && Boolean(ns.wbCompareTitle), `${lang}/backendPatterns.json 须有工作台与比较文案`)
  }
}

/* —— ⑤ SSR —— */
{
  const ssr = read(SSR)
  ok(ssr.includes('/src/pages/BackendPatterns/index.jsx'), 'SSR smoke 须加入集中比较页 target')
  for (const p of PAGES) {
    ok(ssr.includes(`/src/pages/${p.dir}/index.jsx`), `SSR smoke 须加入 ${p.id} target`)
  }
}

export default cases
