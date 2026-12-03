import { eq, length, ok } from './harness.mjs'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  AGUI_BUSINESS_CASES, A2UI_BUSINESS_CASES, getAguiBusinessCase, getA2uiBusinessCase,
} from '../../src/features/agent-ui/backend/data/businessCases.js'
import { buildCatalogPayload } from '../../src/features/agent-ui/backend/data/catalog.js'
import {
  matchAguiCase, matchA2uiCase, buildAguiCaseTurn, buildA2uiCaseTurn, continueA2uiCase,
} from '../../src/features/agent-ui/backend/agent/workCaseChat.js'
import { runAgent } from '../../src/features/agent-ui/backend/agent/index.js'
import { AGENT_EXAMPLES } from '../../src/features/agent-ui/backend/agent/intents.js'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const CASE_DOC = fs.readFileSync(path.join(ROOT, 'docs', 'AG-UI-A2UI-CASES.md'), 'utf8')

/** 收集 A2UI 消息里用到的 surfaceId */
const collectSurfaceIds = (messages, out = []) => {
  for (const m of messages || []) {
    const walk = (node) => {
      if (Array.isArray(node)) return node.forEach(walk)
      if (!node || typeof node !== 'object') return
      for (const [key, value] of Object.entries(node)) {
        if (key === 'surfaceId' && typeof value === 'string') out.push(value)
        else walk(value)
      }
    }
    walk(m.msg || m)
  }
  return out
}

/** 收集组件 id / 引用 / 动作名，检查脚本不悬空 */
const inspectA2ui = (messages) => {
  const ids = new Set()
  const refs = []
  const actions = new Set()
  for (const { msg } of messages) {
    for (const c of msg.surfaceUpdate?.components || []) {
      ids.add(c.id)
      const children = c.component?.Column?.children || c.component?.Row?.children
        || c.component?.List?.children || c.component?.Card?.children
      if (children?.explicitList) refs.push(...children.explicitList)
      if (children?.template?.componentId) refs.push(children.template.componentId)
      if (typeof c.component?.Card?.child === 'string') refs.push(c.component.Card.child)
      const action = c.component?.Button?.action?.name
      if (action) actions.add(action)
    }
  }
  return { ids, refs, actions }
}

export default [
  ['两协议各两套业务场景，目录接口按 scope 下发', () => {
    length(AGUI_BUSINESS_CASES, 2)
    length(A2UI_BUSINESS_CASES, 2)
    eq(AGUI_BUSINESS_CASES.map((c) => c.scene).join(','), 'knowledge,query')
    eq(A2UI_BUSINESS_CASES.map((c) => c.scene).join(','), 'knowledge,query')
    for (const c of [...AGUI_BUSINESS_CASES, ...A2UI_BUSINESS_CASES]) {
      ok(c.sceneLabel && c.zh && c.group && c.pain, `${c.id} 缺少展示字段`)
      ok(c.capability.length >= 3, `${c.id} 能力标签不足`)
      ok(c.keywords.length >= 3 && c.keywords.every((k) => k.length >= 2), `${c.id} 触发词不合规`)
      ok(c.userText.length > 8, `${c.id} 示例问句过短`)
    }
    const payload = buildCatalogPayload()
    length(payload.catalogs.agui.businessCases, 2)
    length(payload.catalogs.a2ui.businessCases, 2)
    eq(getAguiBusinessCase('biz-agui-query').scene, 'query')
    eq(getA2uiBusinessCase('biz-a2ui-knowledge').scene, 'knowledge')
  }],

  ['AG-UI 业务帧表：首尾闭合、单调递增、含工具与产物', () => {
    for (const c of AGUI_BUSINESS_CASES) {
      eq(c.frames[0].event.type, 'RUN_STARTED', `${c.id} 首帧不对`)
      eq(c.frames[c.frames.length - 1].event.type, 'RUN_FINISHED', `${c.id} 末帧不对`)
      let last = -1
      for (const f of c.frames) {
        ok(f.at >= last, `${c.id} 时间轴倒退`)
        last = f.at
      }
      const types = c.frames.map((f) => f.event.type)
      ok(types.includes('TOOL_CALL_RESULT'), `${c.id} 没有工具取数`)
      ok(types.includes('STATE_DELTA'), `${c.id} 没有状态更新`)
      ok(types.includes('CUSTOM'), `${c.id} 没有自定义产物事件`)
      ok(types.includes('TEXT_MESSAGE_CONTENT'), `${c.id} 没有结论文案`)
    }
  }],

  ['A2UI 业务消息：首条建 surface、组件引用不悬空、动作有回复', () => {
    for (const c of A2UI_BUSINESS_CASES) {
      ok(Boolean(c.messages[0].msg.beginRendering?.surfaceId), `${c.id} 首条应建 surface`)
      ok(collectSurfaceIds(c.messages).every((id) => id === c.messages[0].msg.beginRendering.surfaceId), `${c.id} 混用了 surfaceId`)
      const { ids, refs, actions } = inspectA2ui(c.messages)
      for (const ref of refs) ok(ids.has(ref), `${c.id} 引用了不存在的组件 ${ref}`)
      for (const name of Object.keys(c.replies || {})) ok(actions.has(name), `${c.id} 的回复动作 ${name} 没有对应按钮`)
    }
  }],

  ['业务场景进对话：原话命中自己，通用示例不被抢走', () => {
    for (const c of AGUI_BUSINESS_CASES) {
      eq(matchAguiCase(c.userText)?.id, c.id, `agui「${c.userText}」没命中自己`)
      const turn = runAgent(c.userText, { scope: 'agui' })
      eq(turn.layer, 'case', `${c.id} 没走案例层`)
      eq(turn.caseId, c.id, `${c.id} 后端 caseId 不对`)
    }
    for (const c of A2UI_BUSINESS_CASES) {
      eq(matchA2uiCase(c.userText)?.id, c.id, `a2ui「${c.userText}」没命中自己`)
      const turn = runAgent(c.userText, { scope: 'a2ui' })
      eq(turn.layer, 'case', `${c.id} 没走案例层`)
      eq(turn.caseId, c.id, `${c.id} 后端 caseId 不对`)
    }
    for (const ex of AGENT_EXAMPLES) {
      eq(matchAguiCase(ex), null, `通用示例「${ex}」被 agui 业务场景抢走`)
      eq(matchA2uiCase(ex), null, `通用示例「${ex}」被 a2ui 业务场景抢走`)
    }
  }],

  ['业务场景重绑身份：AG-UI 换 runId，A2UI 换 surfaceId 且增量可接', () => {
    for (const c of AGUI_BUSINESS_CASES) {
      const turn = buildAguiCaseTurn(c, { threadId: 'thr_test', runId: 'run_test' })
      eq(turn.frames[0].event.threadId, 'thr_test', `${c.id} 没重绑 threadId`)
      eq(turn.frames[0].event.runId, 'run_test', `${c.id} 没重绑 runId`)
      eq(turn.frames.length, c.frames.length, `${c.id} 重绑后帧数变了`)
    }
    for (const c of A2UI_BUSINESS_CASES) {
      const turn = buildA2uiCaseTurn(c, { surfaceId: 'chat_biz' })
      ok(collectSurfaceIds(turn.messages).every((id) => id === 'chat_biz'), `${c.id} 没重绑 surfaceId`)
      for (const name of Object.keys(c.replies || {})) {
        const extra = continueA2uiCase(c.id, name, 'chat_biz')
        ok(extra.length > 0, `${c.id}.${name} 没有增量回复`)
        ok(collectSurfaceIds(extra).every((id) => id === 'chat_biz'), `${c.id}.${name} 没重绑 surfaceId`)
      }
    }
  }],

  ['案例手册按业务场景分类，文档口径与代码一致', () => {
    ok(CASE_DOC.includes('## 0. 先按业务场景分类'), '案例手册缺少业务场景分类章')
    for (const label of ['知识库', '问数', '流程处置']) {
      ok(CASE_DOC.includes(label), `分类表缺少「${label}」`)
    }
    const part = CASE_DOC.slice(CASE_DOC.indexOf('### 0.3'), CASE_DOC.indexOf('### 0.4'))
    for (const c of [...AGUI_BUSINESS_CASES, ...A2UI_BUSINESS_CASES]) {
      ok(part.includes(c.id), `${c.id} 未出现在分类表`)
    }
    ok(part.includes('AG-UI（8 个）') && part.includes('A2UI（7 个）'), '流程处置案例计数应与 20 个案例的分类一致')
    ok(part.includes('不算业务分类的内容'), '应显式说明原语图谱与协议知识不属于业务分类')
  }],
]
