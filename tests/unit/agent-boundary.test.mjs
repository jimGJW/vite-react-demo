/**
 * 前后端物理分层守卫（AG-UI / A2UI 演示域）
 * ===============================================================
 * 用户的核心要求：「区分开，放入不同文件夹内，模拟前后端处理逻辑」。
 * 光靠注释约束迟早会退化 —— 有人赶需求时顺手在页面里 `import INTENTS`，
 * 业务就又漏回前端了。所以这里把边界写成可执行的断言：
 *
 *   A. 静态边界：frontend/ 与两个演示页不许 import backend/；backend/ 不许 import frontend/；
 *      shared/ 只有启动装配层可以跨；frontend/views 只准渲染；
 *      前端不许出现关键词表、意图模板、案例脚本、业务数字。
 *   B. 动态证明：默认目录、默认提问、HITL / 按钮续跑，全部真走一次 mock HTTP 请求，
 *      页面拿到的内容确实来自接口，而不是本地 import。
 *
 * 全部零依赖，不需要起服务、不需要浏览器。
 */
import fs from 'node:fs'
import path from 'node:path'
import { deepEq, eq, ok, notEq } from './harness.mjs'
import { installMockFetch, getMockFetch, hasMockFetch } from '../../src/features/agent-ui/shared/runtime.js'
import { createMockFetch } from '../../src/features/agent-ui/backend/transport/index.js'
import { createDefaultCatalogClient } from '../../src/features/agent-ui/frontend/client/catalogClient.js'
import { createDefaultTurnClient } from '../../src/features/agent-ui/frontend/client/turnClient.js'
import { runAgent } from '../../src/features/agent-ui/backend/agent/index.js'
import { A2UI_WORK_CASES } from '../../src/features/agent-ui/backend/data/workCases/a2uiWorkCases.js'

const ROOT = path.resolve(import.meta.dirname, '../..')
const FEATURE = path.join(ROOT, 'src/features/agent-ui')
const PAGES = path.join(ROOT, 'src/pages')
const rel = (p) => path.relative(ROOT, p)

/** 递归列出目录下的 js / jsx 文件 */
function walk(dir) {
  if (!fs.existsSync(dir)) return []
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((ent) => {
    const p = path.join(dir, ent.name)
    if (ent.isDirectory()) return walk(p)
    return ['.js', '.jsx'].includes(path.extname(ent.name)) ? [p] : []
  })
}

/** 抽出一个文件里所有 import / require / export-from 的模块说明符 */
function specifiers(src) {
  const out = []
  const re = /(?:from\s*|import\s*\(\s*|require\s*\(\s*|^\s*import\s+)['"]([^'"]+)['"]/gm
  let m
  while ((m = re.exec(src))) out.push(m[1])
  return out
}

/** 去掉块注释与整行注释，避免注释里提到旧文件名造成误报 */
function stripComments(src) {
  return src
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .split('\n')
    .map((line) => (/^\s*\/\//.test(line) ? '' : line))
    .join('\n')
}

/** 业务定义特征：只要前端出现任意一种，就说明后端业务漏到了浏览器 */
const BUSINESS_PATTERNS = [
  [/\bconst\s+INTENTS\b/, '关键词表 INTENTS'],
  [/\bkeywords\s*:\s*\[/, 'keywords 数组'],
  [/\breply\s*:\s*\(/, '意图回复模板 reply()'],
  [/\bexport\s+(?:async\s+)?function\s+(?:buildAnswer|buildTurn|classifyIntent|runAgent|resumeAgent|matchAguiCase|matchA2uiCase|continueA2uiCase)\b/, '后端业务函数定义'],
  [/\b(?:const|export const)\s+(?:REVENUE|REVENUE_DATASET|AGENT_EXAMPLES|GENERAL_EXAMPLES|AGUI_WORK_CASES|A2UI_WORK_CASES|AGUI_SCENARIOS|A2UI_SCENARIOS|DATASETS|REPORT_COVER)\b/, '后端数据常量'],
  [/\bunit\s*:\s*'万元'/, '业务单位硬编码'],
]

/** 两个演示页里必须走目录接口的文件 */
const CATALOG_CONSUMERS = [
  'AguiDemo/index.jsx', 'AguiDemo/DocsTabs.jsx',
  'AguiCasesDemo/index.jsx', 'AguiCasesDemo/ChatPanel.jsx',
  'A2uiDemo/index.jsx', 'A2uiDemo/DocsTabs.jsx',
  'A2uiCasesDemo/index.jsx', 'A2uiCasesDemo/ChatPanel.jsx',
]

/** 八处 AI 页面：流程页 / 案例对话页 / AgentLab / KbQaLab / ChatBot / AI 指南 */
const AI_PAGE_DIRS = [
  'AguiDemo', 'AguiCasesDemo', 'A2uiDemo', 'A2uiCasesDemo',
  'AgentLab', 'KbQaLab', 'ChatBotDemo', 'AiGuide',
]

/** 旧的数据文件：现在只许存在于 backend/data/aiContent/，页面与组件不得回引 */
const LEGACY_DATA_FILES = ['agentData.js', 'agentAnswers.js', 'kbData.js', 'chatbotConsts.js']

/** 装一次「快进版」假后端，用例结束恢复空槽，避免污染其它测试文件 */
async function withRuntime(fn) {
  installMockFetch(() => createMockFetch({ speed: 60 }))
  try {
    return await fn()
  } finally {
    installMockFetch(null)
  }
}

export default [
  ['静态边界：frontend/ 不 import 任何 backend/ 文件', () => {
    const bad = []
    for (const file of walk(path.join(FEATURE, 'frontend'))) {
      for (const s of specifiers(fs.readFileSync(file, 'utf8'))) {
        if (/backend\//.test(s)) bad.push(`${rel(file)} → ${s}`)
      }
    }
    deepEq(bad, [], '前端目录出现后端 import：物理分层被打破')
  }],

  ['静态边界：两个演示页不 import 任何 backend/ 数据或业务', () => {
    const bad = []
    for (const dir of ['AguiDemo', 'AguiCasesDemo', 'A2uiDemo', 'A2uiCasesDemo']) {
      for (const file of walk(path.join(PAGES, dir))) {
        for (const s of specifiers(fs.readFileSync(file, 'utf8'))) {
          if (/backend\//.test(s)) bad.push(`${rel(file)} → ${s}`)
        }
      }
    }
    deepEq(bad, [], '页面只能从 frontend/ 与 shared/ 取符号')
  }],

  ['静态边界：backend/ 不反向 import frontend/', () => {
    const bad = []
    for (const file of walk(path.join(FEATURE, 'backend'))) {
      for (const s of specifiers(fs.readFileSync(file, 'utf8'))) {
        if (/frontend\//.test(s)) bad.push(`${rel(file)} → ${s}`)
      }
    }
    deepEq(bad, [], '服务端代码不该认识 React / 浏览器接入层')
  }],

  ['静态边界：shared/ 只有 bootstrap.js 可以跨进程边界', () => {
    const bad = []
    for (const file of walk(path.join(FEATURE, 'shared'))) {
      if (path.basename(file) === 'bootstrap.js') continue
      for (const s of specifiers(fs.readFileSync(file, 'utf8'))) {
        if (/backend\/|frontend\//.test(s)) bad.push(`${rel(file)} → ${s}`)
      }
    }
    deepEq(bad, [], '契约层必须保持纯：encoder / hydration / runtime 都不依赖两侧实现')
  }],

  ['静态边界：前端与页面里没有关键词表 / 意图模板 / 案例脚本 / 业务数值', () => {
    const bad = []
    const files = [
      ...walk(path.join(FEATURE, 'frontend')),
      ...walk(path.join(PAGES, 'AguiDemo')),
      ...walk(path.join(PAGES, 'AguiCasesDemo')),
      ...walk(path.join(PAGES, 'A2uiDemo')),
      ...walk(path.join(PAGES, 'A2uiCasesDemo')),
    ]
    for (const file of files) {
      const code = stripComments(fs.readFileSync(file, 'utf8'))
      for (const [re, label] of BUSINESS_PATTERNS) {
        if (re.test(code)) bad.push(`${rel(file)}：${label}`)
      }
      /* 营收数据集的特征值，出现即代表业务数字被编译进前端 */
      if (/21\.4|19\.2/.test(code)) bad.push(`${rel(file)}：内置营收数字`)
    }
    deepEq(bad, [], '业务数据与业务判断只许待在 backend/')
  }],

  ['静态边界：输入框例句由目录接口下发，页面只保留 UI 前缀', () => {
    const bad = []
    for (const [name, prefix] of [
      ['AguiCasesDemo/ChatPanel.jsx', '试着问'],
      ['A2uiCasesDemo/ChatPanel.jsx', '试着说'],
    ]) {
      const src = fs.readFileSync(path.join(PAGES, name), 'utf8')
      if (!/catalog\.inputPlaceholder/.test(src)) bad.push(`${name}：没读目录下发的例句`)
      const code = stripComments(src)
      if (new RegExp(prefix + "：[^'\"`]*?(营收|拿铁)").test(code)) {
        bad.push(`${name}：输入框里仍写死业务例句`)
      }
    }
    deepEq(bad, [], '输入框提示语只能拼 UI 前缀 + catalog.inputPlaceholder')
  }],

  ['静态边界：mock 协议判定只有一份实现（FE-10）', () => {
    const owner = path.join(FEATURE, 'frontend/client/mockUrl.js')
    ok(fs.existsSync(owner), '缺少 frontend/client/mockUrl.js 唯一真源')
    const bad = []
    for (const file of walk(path.join(FEATURE, 'frontend'))) {
      if (file === owner) continue
      const code = stripComments(fs.readFileSync(file, 'utf8'))
      if (/startsWith\(\s*['"`]mock:\/\//.test(code)) {
        bad.push(`${rel(file)}：自己造了一份 mock:// 判定`)
      }
    }
    deepEq(bad, [], '五个 client 必须共用 mockUrl.js，不许再写第二份（FE-10）')
  }],

  ['静态边界：shared/ 契约层不含业务事实，示例数字不写成第二份副本', () => {
    const bad = []
    for (const file of walk(path.join(FEATURE, 'shared'))) {
      const code = stripComments(fs.readFileSync(file, 'utf8'))
      if (/燕麦拿铁|取餐人|超大杯|燕麦拿铁 · 大杯/.test(code)) {
        bad.push(`${rel(file)}：协议层写死了点单业务事实`)
      }
    }
    /* 这三处历史上各抄过一份营收数字，且口径互相矛盾（+3.5% vs +8.4%）*/
    const copies = [
      'backend/data/content.js',
      'backend/data/scenarios/a2uiScenarios.js',
      '../../pages/AguiDemo/DocsTabs.jsx',
    ]
    for (const name of copies) {
      const file = name.startsWith('..')
        ? path.join(ROOT, 'src/pages/AguiDemo/DocsTabs.jsx')
        : path.join(FEATURE, name)
      const code = stripComments(fs.readFileSync(file, 'utf8'))
      if (/21\.4|19\.2|5200|\+8\.4%/.test(code)) bad.push(`${name}：仍有一份写死的业务数字`)
    }
    deepEq(bad, [], '数字只许在 datasets.js；文案与示例一律现场派生')
  }],

  ['静态边界：前端与页面不许硬编码 threadId（会话 id 只能来自后端下发）', () => {
    const bad = []
    const files = [
      ...walk(path.join(FEATURE, 'frontend')),
      ...walk(path.join(PAGES, 'AguiDemo')),
      ...walk(path.join(PAGES, 'AguiCasesDemo')),
      ...walk(path.join(PAGES, 'A2uiDemo')),
      ...walk(path.join(PAGES, 'A2uiCasesDemo')),
    ]
    /* 唯一放行：thr_local* —— 协议层「本地演示、还没有服务端会话」的占位符。
       真正的会话 id 形如 thr_xxxxxx，一律由后端分配（FE-09）。 */
    const PLACEHOLDER = /^thr_local/
    /* 文档页签组件里的 thr_1 是「真实后端怎么读 threadId」的示例代码文本
       （Node / Python / curl 三例），展示给人看的，不是前端运行逻辑。 */
    const DOC_SAMPLES = new Set(['DocsTabs.jsx'])
    for (const file of files) {
      if (DOC_SAMPLES.has(path.basename(file))) continue
      const code = stripComments(fs.readFileSync(file, 'utf8'))
      for (const m of code.matchAll(/['"`]thr_[A-Za-z0-9_]*/g)) {
        const literal = m[0].slice(1)
        if (!PLACEHOLDER.test(literal)) bad.push(`${rel(file)}：硬编码 threadId（${literal}）`)
      }
      /* runId（一次运行）/ surfaceId（一个界面单元）同样由服务端分配：
         前端自己编一个出来，等于假装自己有运行 / 有界面（FE-09）。
         匹配要覆盖两种写法：直接赋值 `runId: 'run_1'`，
         以及兜底拼接 `surfaceId: x.surfaceId || 'srv_1'` —— 后者同样是自造。 */
      for (const m of code.matchAll(/\b(runId|surfaceId)\s*[:=][^,\n]{0,60}?['"`](run_|chat_|srv_)/g)) {
        bad.push(`${rel(file)}：前端自造 ${m[1]}（${m[2]}…）`)
      }
    }
    deepEq(bad, [], '会话 id 只能来自后端（FE-09）：前端只保管，不自己造')
  }],

  ['静态边界：frontend/views 只渲染，不接客户端 / Hook / 后端 / 共享状态，也不自己 fetch', () => {
    const bad = []
    for (const file of walk(path.join(FEATURE, 'frontend/views'))) {
      const src = fs.readFileSync(file, 'utf8')
      for (const s of specifiers(src)) {
        /* shared/ 也算：视图不许读模块级状态（console 开关这类装配归 hooks/页面） */
        if (/backend\/|frontend\/client|frontend\/hooks|shared\//.test(s)) bad.push(`${rel(file)} → ${s}`)
      }
      if (/\bfetch\s*\(/.test(stripComments(src))) bad.push(`${rel(file)}：直接发请求`)
    }
    deepEq(bad, [], '视图层应当只吃 props、画界面、回传动作（状态归 hooks，装配归页面）')
  }],

  ['静态边界：六个页面文件都从 useCatalog 取内容，不内置示例与案例', () => {
    const bad = []
    for (const name of CATALOG_CONSUMERS) {
      const file = path.join(PAGES, name)
      const src = fs.readFileSync(file, 'utf8')
      if (!/useCatalog\(/.test(src)) bad.push(`${name}：没调目录接口`)
      if (/import\s*\{[^}]*(WORK_CASES|GENERAL_EXAMPLES|AGENT_EXAMPLES|SCENARIOS)[^}]*\}/.test(src)) {
        bad.push(`${name}：直接 import 了内容数据`)
      }
    }
    deepEq(bad, [], 'chips / 案例库 / 场景脚本 / 端点清单必须由 GET /api/catalog 下发')
  }],

  ['静态边界：浏览器与 SSR 冒烟都在挂载前完成运行时装配', () => {
    const main = fs.readFileSync(path.join(ROOT, 'src/main.jsx'), 'utf8')
    const ssr = fs.readFileSync(path.join(ROOT, 'scripts/ssr-smoke.mjs'), 'utf8')
    const boot = fs.readFileSync(path.join(FEATURE, 'shared/bootstrap.js'), 'utf8')
    ok(/bootstrapRuntime\(\)/.test(main), 'main.jsx 没接上 mock fetch')
    ok(/bootstrapRuntime\(\)/.test(ssr), 'SSR 冒烟没接上同一套装配')
    ok(/installMockFetch\(createMockFetch\)/.test(boot), '装配层没有注入 fetch 工厂')
    ok(/hydrateCatalog\(payload\)/.test(boot), '装配层没有做首屏注水')
    const hook = fs.readFileSync(path.join(FEATURE, 'frontend/hooks/useCatalog.js'), 'utf8')
    ok(/hydrateCatalog\(data\)/.test(hook), 'revalidate 结果没写回注水槽，下一页仍读旧快照')
    ok(/state\.scope !== scope/.test(hook), 'scope 切换没有同步换快照，跨页会短暂显示上一页目录')
  }],

  ['动态证明：目录接口真返回两份目录与端点清单', async () => {
    await withRuntime(async () => {
      const res = await createDefaultCatalogClient().load()
      eq(res.ok, true, `目录请求失败：${res.error}`)
      ok(res.payload.catalogs.agui.workCases.length > 0, 'AG-UI 案例库为空')
      ok(res.payload.catalogs.a2ui.workCases.length > 0, 'A2UI 案例库为空')
      ok(res.payload.catalogs.agui.inputPlaceholder, 'AG-UI 输入框例句没随目录下发')
      ok(res.payload.catalogs.a2ui.inputPlaceholder, 'A2UI 输入框例句没随目录下发')
      ok(res.payload.endpoints.length >= 21, '端点清单没有随目录下发')
      eq(res.payload.endpoints.some((e) => e.url === 'mock://agent/run'), true, '缺少推理端点')
    })
  }],

  ['动态证明：A2UI 默认提问走 POST 推理接口，拿到带 surfaceId 的界面消息', async () => {
    await withRuntime(async () => {
      const res = await createDefaultTurnClient().ask({
        input: '帮我点一杯燕麦拿铁', scope: 'a2ui', surfaceId: 'chat_1',
      })
      eq(res.ok, true, `推理请求失败：${res.error}`)
      ok(res.data.messages.length >= 3, '后端没下发界面消息')
      /* A2UI 1.0：后端实时生成的界面消息用 1.0 信封（createSurface） */
      eq(res.data.messages[0].msg?.createSurface?.surfaceId, 'chat_1', 'surfaceId 没被后端重绑')
      eq(res.data.messages[0].msg?.version, '1.0', 'A2UI 消息应带 1.0 版本声明')
      ok(['case', 'intent', 'general'].includes(res.data.layer), 'layer 没标明命中层')
      notEq(res.data.answer, null, '答案不能为空')
    })
  }],

  ['动态证明：AG-UI 默认提问拿到帧表，按钮 / HITL 续跑也由接口返回', async () => {
    await withRuntime(async () => {
      const asked = await createDefaultTurnClient().ask({
        input: '最近 7 天新增用户趋势', scope: 'agui', threadId: 'thr_chat', runId: 'run_1',
      })
      eq(asked.ok, true, `推理请求失败：${asked.error}`)
      ok(asked.data.frames.length > 5, '后端没编出事件帧表')
      eq(asked.data.frames[0].event.type, 'RUN_STARTED', '帧表不是完整一轮')

      const withReplies = A2UI_WORK_CASES.find((c) => c.replies && Object.keys(c.replies).length > 0)
      ok(Boolean(withReplies), '案例库里应当存在带增量回复的案例')
      const action = Object.keys(withReplies.replies)[0]
      const resumed = await createDefaultTurnClient().resume({
        caseId: withReplies.id, decision: action, scope: 'a2ui', surfaceId: 'chat_1',
      })
      eq(resumed.ok, true, `续跑请求失败：${resumed.error}`)
      ok(resumed.data.messages.length > 0, '服务端没补发增量消息')
      ok(JSON.stringify(resumed.data.messages).includes('chat_1'), '增量消息没重绑本轮 surfaceId')
    })
  }],

  ['动态证明：后端只信自己的数据集，前端伪造 datasets 改不了答案', async () => {
    const forged = runAgent('上月各渠道营收怎么样？', {
      scope: 'agui',
      datasets: { revenue: { categories: ['伪造渠道'], series: [] } },
    })
    eq(JSON.stringify(forged.answer).includes('伪造渠道'), false, '前端传的 datasets 被采信了')
    ok(JSON.stringify(forged.answer).includes('小程序'), '答案里应出现服务端库里的真实渠道')
  }],

  ['静态边界：六处 AI 页面统一走目录接口，不回引旧数据文件', () => {
    const bad = []
    for (const dir of AI_PAGE_DIRS) {
      const files = walk(path.join(PAGES, dir))
      ok(files.length > 0, `${dir} 目录不存在`)
      for (const file of files) {
        const src = fs.readFileSync(file, 'utf8')
        for (const s of specifiers(src)) {
          if (LEGACY_DATA_FILES.some((name) => s.endsWith(name))) {
            bad.push(`${rel(file)} → ${s}`)
          }
          if (/backend\//.test(s)) bad.push(`${rel(file)} → ${s}`)
        }
      }
      /* 每处页面（含子目录至少一个文件）都要出现 useCatalog 调用 */
      ok(
        files.some((f) => /useCatalog\(/.test(fs.readFileSync(f, 'utf8'))),
        `${dir} 没有任何文件调用 useCatalog`,
      )
    }
    deepEq(bad, [], 'AI 页面内容只能来自 GET /api/catalog，不许直接 import 数据文件')
  }],

  ['静态边界：AgentLab / KbQaLab 回答规则不回落到前端关键词表', () => {
    const bad = []
    for (const dir of ['AgentLab', 'KbQaLab']) {
      for (const file of walk(path.join(PAGES, dir))) {
        const code = stripComments(fs.readFileSync(file, 'utf8'))
        if (/pattern\s*:\s*['"`]/.test(code)) bad.push(`${rel(file)}：页面内置规则 pattern`)
        if (/new RegExp\(\s*\/(阻塞|框架|mcp)/i.test(code)) bad.push(`${rel(file)}：页面内置业务正则`)
      }
    }
    /* 通用执行器只有 new RegExp(rule.pattern, rule.flags)，没有业务词 */
    const resolver = fs.readFileSync(path.join(FEATURE, 'frontend/client/catalogAnswer.js'), 'utf8')
    for (const word of ['MCP', 'RAG', '阻塞', '拿铁', '营收']) {
      if (stripComments(resolver).includes(word)) bad.push(`catalogAnswer.js：内置业务词 ${word}`)
    }
    deepEq(bad, [], '规则由后端下发，前端只保留通用匹配器')
  }],

  ['动态证明：六处 AI 内容全部随目录接口下发（含乐享知识库）', async () => {
    await withRuntime(async () => {
      const res = await createDefaultCatalogClient().load()
      eq(res.ok, true, `目录请求失败：${res.error}`)
      const c = res.payload.catalogs
      ok(c['agent-lab'].knowledge.length >= 20, 'AgentLab 知识点没随目录下发')
      ok(c['agent-lab'].answerRules.length >= 5, 'AgentLab 回答规则没随目录下发')
      ok(c['kb-qa'].knowledge.length >= 20, 'KbQaLab 知识点没随目录下发')
      ok(c['kb-qa'].docs.length === 3, '知识库文档没随目录下发')
      ok(c['kb-qa'].scripts.length >= 4, '知识库回答脚本没随目录下发')
      ok(c.chatbot.usage.includes('createHttpApi'), 'ChatBot 接入示例没随目录下发')
      ok(c['ai-guide'].groups.length >= 3, 'AI 指南分组没随目录下发')
      eq(c.lexiang.docs.length, 5, '乐享知识库条目数量与守卫不同步')
      ok(c.lexiang.docs.every((d) => d.sourceUrl.includes('lexiangla.com')), '乐享条目缺原文链接')
      ok(c.lexiang.docs.every((d) => d.raw && d.raw.length > 100), '乐享条目缺正文')
      ok(c['ai-guide'].groups.some((g) => g.value === 'lexiang'), 'AI 指南没有乐享知识库分组')
    })
  }],

  ['运行时槽位：未装配返回 null，装配后拿到实现，卸载后恢复', () => {
    eq(hasMockFetch(), false, '用例结束时槽位应为空')
    installMockFetch(() => 'fake-fetch')
    eq(getMockFetch(), 'fake-fetch', '装配后应拿到注入的实现')
    eq(hasMockFetch(), true, '装配状态没记录')
    installMockFetch(null)
    eq(getMockFetch(), null, '卸载后应退回原生 fetch 路径')
  }],
]
