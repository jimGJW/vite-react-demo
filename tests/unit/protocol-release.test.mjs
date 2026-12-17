/**
 * 版本迭代真源守卫：28 项全量进 AG-UI / A2UI 四页 + token 用量随收尾帧下发
 */
import {
  AGUI_RELEASE_NOTES, A2UI_RELEASE_NOTES, PROTOCOL_RELEASES, getProtocolRelease,
} from '../../src/features/agent-ui/backend/data/aiContent/protocolRelease.js'
import { ALL_FEATURE_ITEMS, V1_ITEMS, UPDATE_ITEMS } from '../../src/lib/mobileOld/updates.js'
import { AGUI_WORK_CASES } from '../../src/features/agent-ui/backend/data/workCases/aguiWorkCases.js'
import { buildAguiCaseTurn } from '../../src/features/agent-ui/backend/agent/workCaseChat.js'
import { createRunState, applyAgUiEvent } from '../../src/features/agent-ui/frontend/protocol/aguiEvents.js'
import { buildCatalogPayload } from '../../src/features/agent-ui/backend/data/catalog.js'
import { eq, ok, length, deepEq } from './harness.mjs'

export default [
  ['真源不另写：28 项全部来自 mobile-old，两侧都是全量', () => {
    length(ALL_FEATURE_ITEMS, 28)
    length(V1_ITEMS, 8)
    length(UPDATE_ITEMS, 20)
    eq(AGUI_RELEASE_NOTES.total, 28)
    eq(A2UI_RELEASE_NOTES.total, 28)
    length(AGUI_RELEASE_NOTES.integrated, 28)
    length(A2UI_RELEASE_NOTES.integrated, 28)
    eq(PROTOCOL_RELEASES.length, 2)
    eq(PROTOCOL_RELEASES[0].count, 8)
    eq(PROTOCOL_RELEASES[1].count, 20)
  }],

  ['两侧清单字段齐全：版本/日期/标题/来源/落点/专属演示问句', () => {
    for (const scope of [AGUI_RELEASE_NOTES, A2UI_RELEASE_NOTES]) {
      const ids = new Set(scope.integrated.map((i) => i.id))
      eq(ids.size, 28, '迭代项 id 应唯一')
      for (const item of scope.integrated) {
        for (const k of ['version', 'date', 'title', 'detail', 'source', 'landing', 'ask', 'kind']) {
          ok(typeof item[k] === 'string' && item[k].length > 0, `${item.id} 缺 ${k}`)
        }
        ok(item.ask.startsWith('演示：'), `${item.id} 的 ask 应是专属演示问句`)
        ok(['v1', 'v2'].includes(item.version), `${item.id} 版本应为 v1/v2`)
      }
      eq(scope.integrated.filter((i) => i.version === 'v1').length, 8)
      eq(scope.integrated.filter((i) => i.version === 'v2').length, 20)
    }
  }],

  ['ask 唯一且两侧一致：每项功能有自己的演示问句，不再轮转案例原话', () => {
    const asks = AGUI_RELEASE_NOTES.integrated.map((i) => i.ask)
    eq(new Set(asks).size, 28, '28 项演示问句应唯一')
    for (let i = 0; i < 28; i += 1) {
      eq(AGUI_RELEASE_NOTES.integrated[i].id, A2UI_RELEASE_NOTES.integrated[i].id)
      eq(AGUI_RELEASE_NOTES.integrated[i].ask, A2UI_RELEASE_NOTES.integrated[i].ask, '两侧演示问句一致')
      eq(AGUI_RELEASE_NOTES.integrated[i].kind, A2UI_RELEASE_NOTES.integrated[i].kind, '两侧能力卡类型一致')
    }
    eq(getProtocolRelease('a2ui'), A2UI_RELEASE_NOTES)
    eq(getProtocolRelease('agui'), AGUI_RELEASE_NOTES)
  }],

  ['catalog 下发：两个 scope 都带同一份全量迭代目录', () => {
    const payload = buildCatalogPayload()
    for (const scope of ['agui', 'a2ui']) {
      const notes = payload.catalogs[scope].releaseNotes
      ok(notes, `${scope} 未下发 releaseNotes`)
      eq(notes.total, 28)
      length(notes.integrated, 28)
    }
    eq(payload.catalogs.agui.releaseNotes.total, payload.catalogs.a2ui.releaseNotes.total)
  }],

  ['token 计算真实生效：收尾帧带权威 usage，归约器存进轮次状态', () => {
    const sqlCase = AGUI_WORK_CASES.find((c) => c.id === 'case-sql')
    ok(sqlCase.usage && sqlCase.usage.prompt > 0 && sqlCase.usage.completion > 0, '取数案例应配 usage 真源')
    const turn = buildAguiCaseTurn(sqlCase, { threadId: 'thr_test', runId: 'run_test' })
    const finish = turn.frames.find((f) => f.event.type === 'RUN_FINISHED')
    /* AG-UI 1.0：线上 usage 是**数组**，一个 provider + model 一条。
       内部仍用 { prompt, completion } 的业务口径，出协议边界时转换。 */
    ok(Array.isArray(finish.event.usage), 'RUN_FINISHED.usage 应是官方数组形状')
    eq(finish.event.usage.length, 1, '一个模型一条 usage')
    eq(finish.event.usage[0].inputTokens, sqlCase.usage.prompt, '输入 token 应原样保留')
    eq(finish.event.usage[0].outputTokens, sqlCase.usage.completion, '输出 token 应原样保留')
    eq(
      finish.event.usage[0].totalTokens,
      sqlCase.usage.prompt + sqlCase.usage.completion,
      'totalTokens 应等于输入 + 输出',
    )
    /* 未配 usage 的案例不带该字段，不编数字 */
    const plain = buildAguiCaseTurn(AGUI_WORK_CASES[0], { threadId: 'thr_t', runId: 'run_t' })
    eq(plain.frames.find((f) => f.event.type === 'RUN_FINISHED').event.usage, undefined)

    let state = createRunState('thr_test')
    for (const f of turn.frames) state = applyAgUiEvent(state, f.event)
    eq(state.usage.prompt, sqlCase.usage.prompt, '归约后输入 token 应原样保留')
    eq(state.usage.completion, sqlCase.usage.completion, '归约后输出 token 应原样保留')
    eq(state.usage.partial, false, '权威用量不是部分量')
    eq(state.usage.total, 290, '合计应等于输入 + 输出')
    eq(state.usage.prompt + state.usage.completion, 290, '合计应等于输入 + 输出')
  }],

  ['token 计算：无收尾帧的挂起轮不猜 usage', () => {
    const pending = AGUI_WORK_CASES.find((c) => c.frames.some((f) => f.event.type === 'CUSTOM' && f.event.name === 'hitl.interrupt'))
    const turn = buildAguiCaseTurn(pending, { threadId: 'thr_p', runId: 'run_p' })
    let state = createRunState('thr_p')
    for (const f of turn.frames) state = applyAgUiEvent(state, f.event)
    eq(state.usage, null, '挂起轮不应有 usage')
  }],
]
