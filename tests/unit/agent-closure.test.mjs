/**
 * 交互闭环守卫：任何一次按钮动作都要「点了必有回响」。
 * ===============================================================
 * 钉死三件事：
 *   A. 动作归类收敛到有限类别，未知动作也有兜底（不吞动作）；
 *   B. A2UI / AG-UI 两条续跑链路都遵循「案例预录优先、通用兜底」
 *      与「增量只 append、surfaceId / 时间轴正确重绑」；
 *   C. 回执数据来自用户回传的 context + 首轮 answer，前端零业务。
 */
import { eq, ok, length, deepEq } from './harness.mjs'
import {
  classifyAction, closureCopy, buildFollowups, buildClosureA2ui, buildClosureAgui,
  findRootComponent,
} from '../../src/features/agent-ui/backend/agent/closure.js'
import { runAgent, resumeAgent } from '../../src/features/agent-ui/backend/agent/index.js'
import { getTurnContext, resetSessions } from '../../src/features/agent-ui/backend/agent/session.js'
import { applyA2uiMessage, createSurfaceStore } from '../../src/features/agent-ui/frontend/protocol/a2uiMessages.js'
import { applyAgUiEvent, createRunState } from '../../src/features/agent-ui/frontend/protocol/aguiEvents.js'

const KINDS = ['submit', 'save', 'cancel', 'revise', 'detail', 'copy', 'ack']

export default [
  ['动作归类：7 个有限类别覆盖所有动作名，未知动作归 ack 不吞', () => {
    eq(classifyAction('submit_order'), 'submit')
    eq(classifyAction('confirm'), 'submit')
    eq(classifyAction('approve'), 'submit')
    eq(classifyAction('save_draft'), 'save')
    eq(classifyAction('cancel'), 'cancel')
    eq(classifyAction('reject'), 'cancel')
    eq(classifyAction('regenerate'), 'revise')
    eq(classifyAction('more_detail'), 'detail')
    eq(classifyAction('copy_text'), 'copy')
    eq(classifyAction('一个没见过的动作'), 'ack')
    eq(classifyAction(''), 'ack')
    for (const name of ['submit_order', 'whatever', 'again', '分享']) {
      ok(KINDS.includes(classifyAction(name)), `${name} 归到未知类别`)
    }
  }],

  ['回执文案：用户填的杯型与首轮商品都进入摘要，不写死业务数字', () => {
    const copy = closureCopy('submit', { size: '大杯', sweetness: 25, note: '去冰' }, {
      answer: { intent: { zh: '点单下单' }, ui: { itemText: '燕麦拿铁 · 大杯', priceText: '合计 ¥38，' } },
    })
    ok(copy.summary.includes('大杯'), '用户选的杯型没进回执')
    ok(copy.summary.includes('燕麦拿铁'), '首轮商品没进回执')
    ok(copy.summary.includes('去冰'), '备注没进回执')
    eq(copy.stage, '已完成')
    eq(copy.tone, 'success')
    const cancel = closureCopy('cancel', {}, { answer: { intent: { zh: '点单下单' } } })
    ok(cancel.summary.includes('取消'), '取消回执没写取消')
    eq(cancel.stage, '已取消')
  }],

  ['后续动作：按场景分化，通用问答不给「确认执行」这种假闭环', () => {
    /* 以前五种动作对所有层一致 —— 问一句「今天天气怎么样」照样给
       「确认执行 / 暂存草稿 / 取消本次」，可这句话根本不需要执行任何东西。
       动作与场景不匹配，用户点了只会得到一句编出来的「已受理」。
       真实产品：动作必须贴切且真的能闭环；宁可没有，也不要装死的按钮。 */
    const caseFollowups = buildFollowups({ ui: { labels: { submit: '确认下单' } } }, { layer: 'case' })
    length(caseFollowups, 5)
    eq(caseFollowups[0].label, '确认下单', '提交按钮没读后端的 label')
    deepEq(caseFollowups.map((x) => x.name), ['submit', 'save', 'revise', 'detail', 'cancel'])

    /* 意图层（查数 / 看板）：只给查看类动作，不给「执行」 */
    const intentFollowups = buildFollowups({}, { layer: 'intent' })
    ok(intentFollowups.length > 0, '意图层应给查看类动作')
    ok(
      !intentFollowups.some((x) => x.name === 'submit'),
      '意图层不该给「确认执行」—— 查数没有要执行的动作',
    )
    ok(intentFollowups.some((x) => x.name === 'detail'), '意图层应给「查看详情」')

    /* 通用问答：没有可执行的下一步 —— 不给动作 */
    const generalFollowups = buildFollowups({}, { layer: 'general' })
    length(generalFollowups, 0)
  }],

  ['案例层的 answer.text 必须有正文（远程轮次与历史回填唯一的来源）', () => {
    /* 案例的正文原本只存在于事件流里（TEXT_MESSAGE_CONTENT 的 delta 片段），
       answer.text 是空的。于是三处会拿到空答复：
         ① 远程轮次（真后端直接回 answer，没有事件流可归约）；
         ② 历史回填（服务端 history 的 answerText 来自 answer.text）；
         ③ 任何按 answer.text 取正文的消费方。
       表现是「案例点了没反应 / 历史里是一条空记录」。 */
    const turn = runAgent('帮我把上周杭州出差的报销单提交一下', { scope: 'agui' })
    ok(Array.isArray(turn.answer?.text), '案例的 answer.text 不是数组')
    ok(turn.answer.text.length > 0, '案例的 answer.text 是空的 —— 远程轮次与历史回填会拿到空气泡')
    const text = turn.answer.text.join('\n')
    ok(text.length > 20, `案例正文太短，像是没聚合出来：${text}`)
    /* 正文要跟事件流里说的是同一件事 */
    ok(text.includes('2,860'), `案例正文没聚合到关键数字：${text.slice(0, 80)}`)

    /* A2UI 侧同理：正文放在消息 payload.text 里 */
    const a2uiTurn = runAgent('帮我填一张杭州出差的报销单。', { scope: 'a2ui' })
    ok(
      Array.isArray(a2uiTurn.answer?.text) && a2uiTurn.answer.text.length > 0,
      'A2UI 案例的 answer.text 是空的',
    )
  }],

  ['首轮登记：意图层的下单表单也能取回上下文（以前完全没有闭环）', () => {
    resetSessions()
    const turn = runAgent('帮我点一杯燕麦拿铁', { scope: 'a2ui', surfaceId: 'chat_1' })
    ok(turn.messages.length >= 3, '表单界面没生成')
    ok(turn.followups?.length >= 1, '没下发后续动作')
    const ctx = getTurnContext('chat_1')
    ok(ctx, '首轮上下文没登记')
    eq(ctx.answer.intent.id, 'order')
    ok(findRootComponent(ctx.messages), '没记录 root 组件，续跑无法原样重挂')
  }],

  ['A2UI 通用闭环：意图层点「确认下单」也能拿到贴题回执并正确渲染', () => {
    resetSessions()
    const turn = runAgent('帮我点一杯燕麦拿铁', { scope: 'a2ui', surfaceId: 'chat_1' })
    eq(turn.caseId, null, '点单应走意图层，不该命中案例')
    const resumed = resumeAgent(null, 'submit_order', {
      scope: 'a2ui', surfaceId: 'chat_1',
      context: { size: '大杯', sweetness: 25, note: '去冰' },
    })
    eq(resumed.source, 'closure', '应该走通用闭环兜底')
    eq(resumed.action, 'submit')
    ok(resumed.messages.length >= 2, '回执增量过少（数据 + 回执卡）')
    /* surfaceId 必须重绑到本轮，否则增量被归约器静默丢弃 =「点了没反应」 */
    ok(JSON.stringify(resumed.messages).includes('chat_1'), '增量没带本轮 surfaceId')
    /* 真走一遍归约：回执卡挂到了 root 上，dataModel 里有用户填的杯型 */
    let store = turn.messages.reduce((acc, f) => applyA2uiMessage(acc, f.msg), createSurfaceStore())
    for (const f of resumed.messages) store = applyA2uiMessage(store, f.msg)
    const surface = store.surfaces.chat_1
    ok(surface, 'surface 丢了')
    ok(surface.components.flowCard, '回执卡没渲染')
    /* 归约后的组件形状是 { id, type, props }，props 即原 Column 的载荷 */
    const rootChildren = surface.components.root.props.children
    ok(rootChildren.includes('flowCard'), 'root 没重挂回执卡')
    eq(surface.dataModel.flow.stage, '已完成')
    ok(String(surface.dataModel.flow.summary).includes('大杯'), '回执摘要丢了表单值')
    eq(surface.dataModel.flowInput.size, '大杯')
    /* 终态锁定：提交后「提交订单」按钮必须变灰并改成已提交，表单只读 */
    ok(surface.components.submitBtn.props.disabled, '提交后按钮没置灰（还能再点一次）')
    /* A2UI 1.0：字面量直接是值（不再包 literalString） */
    eq(surface.components.submitBtn.props.label, '已提交')
    ok(surface.components.nameField.props.disabled, '提交后表单还能编辑')
  }],

  ['A2UI 幂等：同一轮再点一次只更新数据，不重复挂回执卡', () => {
    resetSessions()
    const turn = runAgent('帮我点一杯燕麦拿铁', { scope: 'a2ui', surfaceId: 'chat_1' })
    const first = resumeAgent(null, 'submit_order', { scope: 'a2ui', surfaceId: 'chat_1', context: { size: '大杯' } })
    const second = resumeAgent(null, 'save_draft', { scope: 'a2ui', surfaceId: 'chat_1', context: { size: '中杯' } })
    eq(first.messages.length >= 2, true)
    eq(second.messages.length, 1, '第二次应只发 dataModelUpdate')
    let store = turn.messages.reduce((acc, f) => applyA2uiMessage(acc, f.msg), createSurfaceStore())
    for (const f of [...first.messages, ...second.messages]) store = applyA2uiMessage(store, f.msg)
    const list = store.surfaces.chat_1.components.root.props.children
    eq(list.filter((id) => id === 'flowCard').length, 1, '回执卡被挂了两次')
    eq(store.surfaces.chat_1.dataModel.flow.stage, '草稿已保存')
  }],

  ['A2UI detail 动作：清单一律以可见回执卡呈现，不再只写数据', () => {
    resetSessions()
    const turn = runAgent('帮我点一杯燕麦拿铁', { scope: 'a2ui', surfaceId: 'chat_1' })
    /* 模拟前端把当前 dataModel 里的表单值作为 context 回传 */
    const resumed = resumeAgent(null, 'detail', {
      scope: 'a2ui', surfaceId: 'chat_1',
      context: { size: 'XL', sweetness: 30, note: '去冰' },
    })
    eq(resumed.source, 'detail', 'detail 不应走案例预录')
    eq(resumed.action, 'detail')
    /* 以前 detail 只发一条 dataModelUpdate —— 界面没有组件绑定它，用户点「查看详情」看不到任何东西。
       现在必须同时把回执卡挂到 root 上，保证「点了必有回响」。 */
    ok(resumed.messages.length >= 2, 'detail 应同时返回数据 + 可见回执卡')
    const card = resumed.messages.find((m) => m.msg?.updateComponents)?.msg?.updateComponents
    ok(card, 'detail 没挂回执卡（界面不会有任何变化）')
    ok(card.components.some((c) => c.id === 'flowCard'), '回执卡没在 updateComponents 里')
    let store = turn.messages.reduce((acc, f) => applyA2uiMessage(acc, f.msg), createSurfaceStore())
    for (const f of resumed.messages) store = applyA2uiMessage(store, f.msg)
    const surface = store.surfaces.chat_1
    ok(surface.components.flowCard, '回执卡没渲染')
    ok(surface.components.root.props.children.includes('flowCard'), 'root 没重挂回执卡')
    /* 摘要是「当前表单值」拼出来的，不是案例里写死的订单号 */
    const summary = String(surface.dataModel.flow.summary)
    ok(summary.includes('XL'), `详情摘要丢了杯型：${summary}`)
    ok(summary.includes('30'), `详情摘要丢了甜度：${summary}`)
    ok(summary.includes('去冰'), `详情摘要丢了备注：${summary}`)
  }],

  ['A2UI 案例预录优先：报销案例的 submit_expense 仍走预录，零回归', () => {
    resetSessions()
    const turn = runAgent('填一张报销单', { scope: 'a2ui', surfaceId: 'chat_2' })
    eq(turn.layer, 'case', '报销应命中案例层')
    const resumed = resumeAgent('case-expense-form', 'submit_expense', { scope: 'a2ui', surfaceId: 'chat_2', context: {} })
    eq(resumed.source, 'case', '配了 replies 就该走预录')
    ok(resumed.messages.length > 0, '预录回执为空')
  }],

  ['AG-UI 通用闭环：意图层点「换一版」拿到完整小事件流并可归约播放', () => {
    resetSessions()
    const turn = runAgent('最近 7 天新增用户趋势', { scope: 'agui', runId: 'run_1', threadId: 'thr_t1' })
    eq(turn.layer, 'intent')
    eq(turn.frames[0].event.type, 'RUN_STARTED')
    eq(turn.frames[turn.frames.length - 1].event.type, 'RUN_FINISHED')
    const offset = turn.frames[turn.frames.length - 1].at
    const resumed = resumeAgent(null, 'regenerate', {
      scope: 'agui', threadId: 'thr_t1', offset,
      surfaceId: 'chat_3', context: { range: '近 7 天' },
    })
    eq(resumed.source, 'closure')
    eq(resumed.action, 'revise')
    ok(resumed.frames.length > 5, '续跑事件帧过少')
    eq(resumed.frames[0].event.type, 'RUN_STARTED')
    eq(resumed.frames[resumed.frames.length - 1].event.type, 'RUN_FINISHED')
    ok(resumed.frames[0].at > offset, '续跑时间轴没有接在尾部之后')
    /* 增量接在尾部后能继续播放，状态正确收尾 */
    let state = createRunState(turn.threadId)
    for (const f of turn.frames) state = applyAgUiEvent(state, f.event)
    for (const f of resumed.frames) state = applyAgUiEvent(state, f.event)
    eq(state.status, 'done', '续跑后没进入完成态')
    const content = state.messages.map((m) => m.content).join('')
    ok(content.includes('换一版') || content.includes('重新生成'), '续跑文案没体现换一版')
  }],

  ['AG-UI 案例预录优先：报销案例的 approve 仍走 resume 剧本', () => {
    resetSessions()
    const turn = runAgent('我要报销差旅费', { scope: 'agui', runId: 'run_2', threadId: 'thr_t2' })
    const resumed = resumeAgent(turn.caseId, 'approve', {
      scope: 'agui', threadId: 'thr_t2', offset: 0,
    })
    eq(resumed.source, 'case', '配了 resume 剧本就该走预录')
    ok(resumed.frames.length > 0, '预录续跑帧为空')
  }],

  ['端到端：走一次真实 mock HTTP，点单表单的动作也有 HTTP 回执', async () => {
    const { installMockFetch } = await import('../../src/features/agent-ui/shared/runtime.js')
    const { createMockFetch } = await import('../../src/features/agent-ui/backend/transport/index.js')
    const { createDefaultTurnClient } = await import('../../src/features/agent-ui/frontend/client/turnClient.js')
    installMockFetch(() => createMockFetch({ speed: 60 }))
    try {
      resetSessions()
      const client = createDefaultTurnClient()
      const asked = await client.ask({ input: '帮我点一杯燕麦拿铁', scope: 'a2ui', surfaceId: 'chat_9' })
      eq(asked.ok, true, `提问失败：${asked.error}`)
      const resumed = await client.resume({
        caseId: null, decision: 'submit_order', scope: 'a2ui', surfaceId: 'chat_9',
        context: { size: '大杯', sweetness: 25 },
      })
      eq(resumed.ok, true, `续跑失败：${resumed.error}`)
      eq(resumed.data.source, 'closure')
      ok(JSON.stringify(resumed.data.messages).includes('大杯'), 'HTTP 回执丢了表单值')
    } finally {
      installMockFetch(null)
      resetSessions()
    }
  }],
]
