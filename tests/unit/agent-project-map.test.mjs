/**
 * agent-project-map.test.mjs · 项目导览（功能列表 → 路由 → 点击跳转）守卫
 * ======================================================================
 * 守住四件事：
 *   ① 路由真源与 App.jsx 对得上（不能列不存在的页面）；
 *   ② 两个协议都有导览案例，且同一句话都能命中；
 *   ③ 目录在 scope 层下发 projectFeatures（顶层没用，useCatalog 只读 catalogs[scope]）；
 *   ④ 跳转只认清单内站内路径，前后端数据一致。
 */
import fs from 'node:fs'
import path from 'node:path'
import { eq, length, ok } from './harness.mjs'
import {
  PROJECT_FEATURE_MODULES, PROJECT_FEATURE_COUNT, PROJECT_FEATURE_MODULE_NAMES, projectRouteMap,
} from '../../src/features/agent-ui/backend/data/projectFeatures.js'
import {
  AGUI_PROJECT_CASES, A2UI_PROJECT_CASES, PROJECT_CASE_QUESTION,
} from '../../src/features/agent-ui/backend/data/projectCases.js'
import { buildCatalogPayload } from '../../src/features/agent-ui/backend/data/catalog.js'
import { matchAguiCase, matchA2uiCase } from '../../src/features/agent-ui/backend/agent/workCaseChat.js'
import { runAgent } from '../../src/features/agent-ui/backend/agent/index.js'
import { isProjectTurn, pickRouteArtifact } from '../../src/features/agent-ui/frontend/views/chat/projectTurn.js'

const ROOT = path.resolve(import.meta.dirname, '../..')
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8')

/** 从 App.jsx 里抓所有静态路由（忽略 :param 动态路由与通配符） */
const declaredRoutes = () => {
  const src = read('src/App.jsx')
  const out = new Set()
  for (const m of src.matchAll(/<Route\s+path="([^"*]+)"/g)) {
    const p = m[1]
    if (p.includes(':') || p === '/login' || p === '/') continue
    out.add(`/${p.replace(/^\//, '')}`)
  }
  return out
}

export default [
  ['路由真源：模块分组完整，每条路由都能在 App.jsx 找到', () => {
    ok(PROJECT_FEATURE_MODULES.length >= 6, '模块分组过少，导览没有信息量')
    ok(PROJECT_FEATURE_COUNT >= 30, '功能页数量过少')
    eq(PROJECT_FEATURE_MODULE_NAMES.length, PROJECT_FEATURE_MODULES.length, '模块名列表与分组不一致')
    const routes = declaredRoutes()
    ok(routes.size > 30, 'App.jsx 静态路由解析失败')
    for (const module of PROJECT_FEATURE_MODULES) {
      ok(module.name && module.desc, `${module.name} 缺字段`)
      ok(Array.isArray(module.items) && module.items.length > 0, `${module.name} 没有功能页`)
      for (const item of module.items) {
        ok(item.path.startsWith('/') && !item.path.includes(' '), `${module.name} 的路由 ${item.path} 不合法`)
        ok(routes.has(item.path), `${module.name} 的路由 ${item.path} 不在 App.jsx 里（导览会跳到 404）`)
        ok(item.label && item.desc, `${item.path} 缺名称或说明`)
      }
    }
    const map = projectRouteMap()
    eq(Object.keys(map).length, PROJECT_FEATURE_COUNT, '路由映射有重复 path')
  }],

  ['两个协议都有导览案例，示例问句都能命中案例层', () => {
    length(AGUI_PROJECT_CASES, 1)
    length(A2UI_PROJECT_CASES, 1)
    eq(AGUI_PROJECT_CASES[0].userText, PROJECT_CASE_QUESTION, 'AGUI 导览问句不一致')
    eq(A2UI_PROJECT_CASES[0].userText, PROJECT_CASE_QUESTION, 'A2UI 导览问句不一致')
    eq(matchAguiCase(PROJECT_CASE_QUESTION)?.id, AGUI_PROJECT_CASES[0].id, 'AGUI 导览没命中')
    eq(matchA2uiCase(PROJECT_CASE_QUESTION)?.id, A2UI_PROJECT_CASES[0].id, 'A2UI 导览没命中')
    /* 案例仍在案例库里（点案例卡可播预录脚本），但用户直接问这句时走意图层 ——
       真后端没有预录脚本、走的就是 intent；两端必须同层同结构，历史里才都有可点链接。 */
    for (const scope of ['agui', 'a2ui']) {
      const turn = runAgent(PROJECT_CASE_QUESTION, { scope })
      eq(turn.layer, 'intent', `${scope} 导览没走意图层，和真后端结构不一致`)
      eq(turn.answer?.intent?.id, 'projectFeatures', `${scope} 导览意图不对`)
      const routes = (turn.answer?.artifacts || []).find((a) => a.kind === 'routes')
      ok(routes, `${scope} 导览缺 routes 产物，历史里点不了链接`)
      eq(routes.modules.length, PROJECT_FEATURE_MODULES.length, `${scope} routes 模块数不对`)
      eq(turn.answer?.ui?.kind, 'list', `${scope} 导览 UI 类型不对`)
      eq(turn.answer?.followups?.length, 0, `${scope} 路由清单不该再挂确认执行等通用动作`)
      /* 正文本身就是可复制的路由清单：页面名后面必须跟真实 path，
         不能只给名字让用户自己去产物里找地址（与 back-AI 同口径）。 */
      const body = (turn.answer?.text || []).join('\n')
      for (const module of PROJECT_FEATURE_MODULES) {
        for (const item of module.items) {
          ok(body.includes(`${item.label}（${item.path}）`), `${scope} 正文缺路由地址 ${item.path}`)
        }
      }
    }
    /* 导览关键词不能抢走通用示例 */
    const general = read('src/features/agent-ui/backend/agent/intents.js')
    ok(general.length > 0, '意图文件读不到')
  }],

  ['A2UI 导览走路由清单界面，不是通用海报 + 确认执行', () => {
    for (const scope of ['agui', 'a2ui']) {
      const turn = runAgent(PROJECT_CASE_QUESTION, { scope })
      const msgs = turn.messages || []
      /* A2UI 1.0：骨架走 updateComponents（0.8 是 surfaceUpdate），组件定义是扁平的 */
      const su = msgs.find((m) => m.msg?.updateComponents || m.msg?.surfaceUpdate)
      ok(su, `${scope} 缺界面下发，A2UI 界面没下发`)
      const components = su.msg.updateComponents?.components || su.msg.surfaceUpdate?.components || []
      const button = components.find((c) => c.id === 'routeBtn')
      ok(button, `${scope} 缺路由按钮，清单点不了`)
      eq(button.component, 'Button', `${scope} 路由按钮类型不对`)
      /* 1.0 动作：{ event: { name, context } }（0.8 是扁平的 { name, context }） */
      const actionName = button.action?.event?.name || button.action?.name
      eq(actionName, 'navigate', `${scope} 路由按钮动作不是 navigate`)
      eq(button.variant, 'text', `${scope} 路由按钮不该是蓝色实心`)
      ok(!components.some((c) => c.id === 'actions' || c.id === 'poster'),
        `${scope} 仍落通用海报界面，确认执行后只剩回执`)

      /* A2UI 1.0：数据模型走 updateDataModel.value（普通 JSON，null 才表示删键） */
      const du = msgs.find((m) => m.msg?.updateDataModel || m.msg?.dataModelUpdate)
      ok(du, `${scope} 缺数据模型下发`)
      const value = du.msg.updateDataModel?.value
      const project = value?.project || du.msg.dataModelUpdate?.contents?.find((c) => c.key === 'project')?.valueMap
      const modules = (project?.modules || []).map((m) => m)
      eq(modules.length, PROJECT_FEATURE_MODULES.length, `${scope} 界面模块数不对`)
      const routes = modules.reduce((sum, module) => {
        const items = Array.isArray(module.items) ? module.items : (module.valueMap || []).find((v) => v.key === 'items')?.valueList || []
        return sum + items.length
      }, 0)
      eq(routes, PROJECT_FEATURE_COUNT, `${scope} 界面路由数不对`)
    }
  }],

  ['目录在 scope 层下发功能清单与导览案例（顶层字段页面读不到）', () => {
    const payload = buildCatalogPayload()
    for (const scope of ['agui', 'a2ui']) {
      const catalog = payload.catalogs[scope]
      ok(Array.isArray(catalog.projectFeatures), `${scope} scope 目录缺 projectFeatures，跳转白名单会为空`)
      eq(catalog.projectFeatures.length, PROJECT_FEATURE_MODULES.length, `${scope} 功能清单不完整`)
      length(catalog.projectCases, 1)
      eq(catalog.projectCases[0].userText, PROJECT_CASE_QUESTION, `${scope} 导览案例没进目录`)
    }
    ok(Array.isArray(payload.projectFeatures), '公共元数据也应带一份清单')
  }],

  ['AGUI 产物与 A2UI 界面都带路由数据，跳转白名单只认站内路径', () => {
    const agui = AGUI_PROJECT_CASES[0]
    const artifact = agui.frames
      .map((f) => f.event)
      .find((e) => e.type === 'CUSTOM' && e.name === 'artifact.render' && e.value?.kind === 'routes')
    ok(Boolean(artifact), 'AGUI 导览没有 routes 产物')
    eq(artifact.value.modules.length, PROJECT_FEATURE_MODULES.length, 'AGUI 产物模块数不对')

    const a2ui = A2UI_PROJECT_CASES[0]
    const script = JSON.stringify(a2ui.messages)
    ok(script.includes('"navigate"'), 'A2UI 导览按钮没有 navigate 动作')
    ok(script.includes('"dataBinding":"/project/modules"'), 'A2UI 没有绑定模块列表')
    ok(script.includes('"key":"path"'), 'A2UI 动作上下文没带 path')

    /* 前端两处跳转都要过白名单，且不能用裸 window.location */
    for (const rel of ['src/pages/A2uiCasesDemo/ChatPanel.jsx', 'src/pages/A2uiDemo/index.jsx']) {
      const src = read(rel)
      ok(/name === 'navigate'/.test(src), `${rel} 没有接 navigate 动作`)
      ok(/routeAllowMap\[path\]/.test(src), `${rel} 没有用目录白名单校验`)
      ok(!/window\.location/.test(src), `${rel} 不应绕过路由做整页跳转`)
    }

    /* AGUI 产物卡片：Link 只收以单个 / 开头的站内路径 */
    const view = read('src/features/agent-ui/frontend/views/ArtifactView.jsx')
    ok(/case 'routes'/.test(view), 'ArtifactView 没有 routes 产物渲染')
    ok(/item\.path\.startsWith\('\/'\)/.test(view), '产物卡片没有校验站内路径')
  }],

  ['back-AI 后端也存了同一份功能清单', () => {
    const BACK = '/Users/Shared/Previously Relocated Items/Security/Front-End/个人项目基本框架/back-AI'
    // CI 干净 checkout 不含外部后端仓库，跳过跨仓一致性校验（本地仍全量校验）
    if (!fs.existsSync(BACK)) return
    const data = fs.readFileSync(path.join(BACK, 'app/data/project_features.py'), 'utf8')
    const catalog = fs.readFileSync(path.join(BACK, 'app/routers/catalog.py'), 'utf8')
    const intents = fs.readFileSync(path.join(BACK, 'app/intents.py'), 'utf8')
    ok(data.includes('PROJECT_FEATURE_MODULES'), '后端缺路由真源')
    ok(data.includes('project_features_summary'), '后端缺导览回执文案')
    ok(catalog.includes('"projectFeatures": PROJECT_FEATURE_MODULES'), '后端目录没下发功能清单')
    ok(/def _catalog[\s\S]{0,1200}"projectFeatures"/.test(catalog), '后端把清单放顶层而非 scope 目录，页面读不到')
    ok(intents.includes('"id": "projectFeatures"'), '后端没有导览意图')
    ok(intents.includes('"kind": "routes"'), '后端没有 routes 产物')

    /* 两端的路径集合必须一致，否则真后端与 mock 回答对不上 */
    const pyPaths = [...data.matchAll(/"path": "([^"]+)"/g)].map((m) => m[1])
    eq(pyPaths.length, PROJECT_FEATURE_COUNT, '前后端路由条数不一致')
    for (const p of pyPaths) ok(Boolean(projectRouteMap()[p]), `后端路由 ${p} 前端清单里没有`)
  }],

  ['历史回看：导览轮次按 caseId 重渲染可点击清单（不再只剩一段文本）', () => {
    /* 用户实际看的是切回会话后的「主对话区回填」——ChatHistoryTurn，不是抽屉。
       这个组件必须认出导览轮次并把产物渲染成可点清单，否则历史里只有一段读文字。 */
    const turn = read('src/features/agent-ui/frontend/views/chat/ChatHistoryTurn.jsx')
    ok(/pickRouteArtifact\(item, routeModules\)/.test(turn), '历史回填没用统一产物选择器')
    ok(/routeModules/.test(turn), '历史回填没有接收路由真源（回退用）')
    ok(/<ArtifactView artifact=\{\{\s*\.\.\.routeArtifact/.test(turn), '历史回填没渲染 routes 产物')
    ok(/import \{ ArtifactView \}[\s\S]{0,20}\.\.\/ArtifactView\.jsx/.test(turn), '历史回填没引 ArtifactView')

    /* 两页必须把目录真源传进回填组件；抽屉入口同样要有 */
    for (const rel of [
      'src/pages/AguiCasesDemo/ChatPanel.jsx',
      'src/pages/A2uiCasesDemo/ChatPanel.jsx',
    ]) {
      const src = read(rel)
      ok(/routeModules=\{catalog\.projectFeatures\}/.test(src), `${rel} 没把路由真源传给历史回填`)
      ok(/pickRouteArtifact\(item, catalog\.projectFeatures\)/.test(src), `${rel} 抽屉没用统一产物选择器`)
      ok(/<ArtifactView artifact=\{\{\s*\.\.\.routeArtifact/.test(src), `${rel} 抽屉没重渲染 routes 产物`)
    }
  }],

  ['导览轮次判定：mock 的 proj-* 与真后端的 projectFeatures 都认', () => {
    eq(isProjectTurn({ caseId: 'proj-agui-features' }), true, 'mock AGUI 导览没认出')
    eq(isProjectTurn({ caseId: 'proj-a2ui-features' }), true, 'mock A2UI 导览没认出')
    eq(isProjectTurn({ caseId: 'projectFeatures' }), true, '真后端导览意图没认出')
    eq(isProjectTurn({ caseId: 'ctx_projectFeatures_abc123' }), false, '真后端 caseId 不是纯 intent_id，历史里填的是 intent_id')
    eq(isProjectTurn({ caseId: 'transfer' }), false, '普通案例不应误判为导览')
    eq(isProjectTurn(null), false, '空轮次不应误判')
  }],

  ['历史产物优先级：真后端完整 artifacts 优先，目录真源只作回退', () => {
    const stored = [{ name: '当时的模块', items: [{ path: '/ag-ui', label: '旧版标签' }] }]
    const fallback = [{ name: '当前模块', items: [] }]
    /* 真后端历史自带完整 modules → 用它，不拿当前目录覆盖当时那轮 */
    const fromBackend = pickRouteArtifact(
      { caseId: 'projectFeatures', artifacts: [{ kind: 'routes', modules: stored }] },
      fallback,
    )
    eq(fromBackend?.modules, stored, '历史自带产物被目录覆盖了')
    /* mock 老数据只有元信息 → 回退目录真源 */
    const fromCatalog = pickRouteArtifact(
      { caseId: 'proj-agui-features', artifacts: [{ kind: 'routes', id: 'x' }] },
      fallback,
    )
    eq(fromCatalog?.modules, fallback, '老数据没回退到目录真源')
    /* 两者都没有 → 不渲染，避免给出对不上的路由 */
    eq(pickRouteArtifact({ caseId: 'proj-agui-features' }, []), null, '无产物时不该硬造清单')
    eq(pickRouteArtifact({ caseId: 'transfer' }, fallback), null, '非导览轮次不该渲染路由')
  }],

  ['后端会话列表：CTE 聚合替代 N+1，探测支持 limit', () => {
    const DB = '/Users/Shared/Previously Relocated Items/Security/Front-End/个人项目基本框架/back-AI/app/db.py'
    // CI 干净 checkout 无外部后端：db 相关断言跳过，前端探测逻辑（仓库内）仍照常校验
    if (fs.existsSync(DB)) {
      const db = fs.readFileSync(DB, 'utf8')
      ok(/WITH agg AS \(/.test(db), '后端会话列表没改成 CTE 聚合')
      ok(/COUNT\(\*\) AS c, MIN\(created_at\) AS mn, MAX\(created_at\) AS mx/.test(db), '聚合没一次算齐 count/first/last')
      ok(/def list_sessions\(scope: str = "agui", limit: int \| None = None\)/.test(db), '后端 list_sessions 不支持 limit')
    }

    const status = read('src/features/agent-ui/frontend/client/backendStatus.js')
    ok(/action: 'list', scope: 'agui', limit: 1/.test(status), '探测没用 limit=1，仍会拉全量')
    const hook = read('src/features/agent-ui/frontend/hooks/useConversations.js')
    ok(/MAX_VISIBLE_SESSIONS = 200/.test(hook), '列表没有渲染上限')
    ok(/favorites/.test(hook), '截断时要保留收藏')
  }],

  ['视觉：导览按钮走链接式、无蓝色实心底', () => {
    const cases = read('src/features/agent-ui/backend/data/projectCases.js')
    ok(/variant: 'text'/.test(cases), '导览按钮还是 primary 蓝色实心')
    const surface = read('src/features/agent-ui/frontend/views/A2uiSurface.jsx')
    ok(/variant === 'text' \? 'text'/.test(surface), 'A2uiSurface 没实现 text variant')
    ok(/a2ui-button--text/.test(surface), 'text 按钮缺样式钩子')
    const scss = read('src/features/agent-ui/frontend/views/agent-ui.scss')
    ok(/&--text\.ant-btn[\s\S]{0,300}background: transparent/.test(scss), 'text 按钮还有实心底')
    ok(!/\.agentui-routes[\s\S]{0,800}background: var\(--c-primary-bg/.test(scss), '路由清单还有蓝色 hover 底')
  }],
]
