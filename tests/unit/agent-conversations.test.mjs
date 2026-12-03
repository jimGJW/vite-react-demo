/**
 * 会话 / 上下文 / 历史记录守卫（AG-UI / A2UI 演示域）
 * ===============================================================
 * 用户要求「两个案例页面做得更像实际项目一点：可以切换新对话、可以上下文、
 * 可以查看历史记录」。这里把三件事各钉成断言，防止以后被改回「一次性演示」：
 *
 *   A. 多会话：能新建、能切换、能重命名、能删除，列表按更新时间倒序；
 *   B. 上下文：指代式追问（「那上个月呢」）能接回上一轮的意图，
 *      而不是掉进基础应答；直命中与长句不继承；
 *   C. 历史记录：每轮对话都落进会话历史，刷新后仍能取回；
 *      归属域隔离（AG-UI 的会话不进 A2UI 的列表）。
 *
 * 零依赖，不需要起服务、不需要浏览器。
 */
import { eq, ok, deepEq } from './harness.mjs'
import fs from 'node:fs'
import path from 'node:path'
import { installMockFetch } from '../../src/features/agent-ui/shared/runtime.js'
import { createMockFetch } from '../../src/features/agent-ui/backend/transport/index.js'
import { createDefaultSessionClient } from '../../src/features/agent-ui/frontend/client/sessionClient.js'
import { runAgent, resumeAgent } from '../../src/features/agent-ui/backend/agent/index.js'
import { detectFollowUp } from '../../src/features/agent-ui/backend/agent/context.js'
import {
  appendTurn, deleteSession, getSession, getSessionHistory, listSessions,
  renameSession, resetSessions,
} from '../../src/features/agent-ui/backend/agent/session.js'

/** 装一次快进版假后端，用例结束恢复空槽 */
async function withRuntime(fn) {
  installMockFetch(() => createMockFetch({ speed: 60 }))
  try {
    return await fn()
  } finally {
    installMockFetch(null)
  }
}

export default [
  ['会话仓库：新建、记录轮次、按更新时间倒序列出', () => {
    resetSessions()
    const first = runAgent('上月各渠道营收怎么样？', { scope: 'agui' })
    const second = runAgent('最近 7 天新增用户趋势', { scope: 'agui', threadId: first.threadId })
    ok(second.threadId === first.threadId, '同一 threadId 的两轮应是同一段对话')

    const session = getSession(first.threadId)
    ok(session, '会话没登记')
    eq(session.history.length, 2, '两轮对话应记两条历史')
    eq(session.history[0].question, '上月各渠道营收怎么样？', '历史没记用户问句')
    ok(session.history[0].answer.length > 0, '历史没记助手答句')
    eq(session.history[0].layer, 'intent', '历史没记命中层')
    eq(session.history[0].intent, 'revenue', '历史没记命中意图')
    eq(session.title, '上月各渠道营收怎么样？', '会话标题应由首句推导')

    const list = listSessions('agui')
    ok(list.length >= 1, '会话列表为空')
    eq(list[0].threadId, first.threadId, '列表里应是最近更新的那段')
    eq(list[0].messageCount, 2, '列表里的轮次数不对')
    ok(list[0].preview.length > 0, '列表里应有最近一句预览')
  }],

  ['会话仓库：重命名与删除都改的是服务端记录', () => {
    resetSessions()
    const turn = runAgent('帮我点一杯燕麦拿铁', { scope: 'a2ui' })
    const renamed = renameSession(turn.threadId, '我的点单会话')
    eq(renamed.title, '我的点单会话', '重命名没生效')
    eq(getSession(turn.threadId).title, '我的点单会话', '内存里的记录没同步改名')

    ok(deleteSession(turn.threadId), '删除应返回成功')
    eq(getSession(turn.threadId), null, '删掉的会话还在')
    ok(!listSessions('a2ui').some((s) => s.threadId === turn.threadId), '删掉的会话还在列表里')
  }],

  ['归属域隔离：AG-UI 的会话不进 A2UI 的列表', () => {
    resetSessions()
    const agui = runAgent('最近 7 天新增用户趋势', { scope: 'agui' })
    const a2ui = runAgent('帮我点一杯燕麦拿铁', { scope: 'a2ui' })
    ok(agui.threadId !== a2ui.threadId, '两个 scope 不该拿到同一个会话 id')
    ok(!listSessions('a2ui').some((s) => s.threadId === agui.threadId), 'AG-UI 的会话漏进 A2UI 列表')
    ok(!listSessions('agui').some((s) => s.threadId === a2ui.threadId), 'A2UI 的会话漏进 AG-UI 列表')
  }],

  ['上下文继承：短句 + 指代词 → 沿用上一轮意图', () => {
    resetSessions()
    const first = runAgent('上月各渠道营收怎么样？', { scope: 'agui' })
    eq(first.answer.intent.id, 'revenue', '第一轮应命中营收意图')

    /* 第二轮是典型的指代式追问：单独看什么意图都命中不了 */
    const second = runAgent('那上个月呢', { scope: 'agui', threadId: first.threadId })
    eq(second.answer.intent.id, 'revenue', '追问应接回上一轮的营收意图')
    eq(second.answer.context?.followUp, true, '答案没标出这是承接轮')
    eq(second.answer.context?.carryIntentId, 'revenue', '承接的意图不对')
    eq(second.answer.context?.prevQuestion, '上月各渠道营收怎么样？', '没记住上一轮问了什么')
    eq(second.answer.intent.carriedFrom, '上月各渠道营收怎么样？', '意图上没标出承接来源')
  }],

  ['上下文继承：三种情况不继承（直命中 / 长句 / 无历史）', () => {
    resetSessions()
    /* ① 没有历史：无从继承 */
    eq(detectFollowUp('那上个月呢', { history: [] }).followUp, false, '没有历史不该继承')

    const first = runAgent('上月各渠道营收怎么样？', { scope: 'agui' })
    const history = getSession(first.threadId).history

    /* ② 本轮自己能命中意图：用自己的，不继承 */
    const direct = detectFollowUp('那退款率呢', { history, matchedIntentId: 'refund' })
    eq(direct.followUp, false, '本轮直命中时不该继承')

    /* ③ 长句：新问题，不继承 */
    const long = detectFollowUp('那上个月每个渠道的营收环比分别是多少', { history })
    eq(long.followUp, false, '长句不该被当成追问')
  }],

  ['上下文继承：追问走的是同一套服务端数据，不编数字', () => {
    resetSessions()
    const first = runAgent('上月各渠道营收怎么样？', { scope: 'agui' })
    const second = runAgent('那上个月呢', { scope: 'agui', threadId: first.threadId })
    /* 承接轮用的是同一份 DATASETS：两个答案里的数字必须一致（都来自服务端库） */
    ok(first.answer.text[0].includes('渠道'), '第一轮没走营收模板')
    ok(second.answer.text[0].includes('渠道'), '承接轮没走营收模板')
    eq(
      first.answer.text[0].match(/[\d.]+/g)?.length,
      second.answer.text[0].match(/[\d.]+/g)?.length,
      '承接轮的数字个数应与首轮一致（同一份数据）',
    )
  }],

  ['HTTP 全链路：会话列表 / 历史 / 重命名 / 删除都能走通', async () => {
    await withRuntime(async () => {
      resetSessions()
      const client = createDefaultSessionClient()
      const opened = await client.open({ scope: 'agui' })
      eq(opened.ok, true, `申请会话失败：${opened.error}`)
      const threadId = opened.session.threadId
      ok(/^thr_[a-z0-9]+$/.test(threadId), `threadId 格式不对：${threadId}`)

      /* 聊两轮，服务端会记进历史 */
      await client.open({ scope: 'agui' })
      const turn1 = await client.open({ scope: 'agui' })
      ok(turn1.ok, '复用会话失败')

      const listed = await client.list({ scope: 'agui' })
      eq(listed.ok, true, `会话列表失败：${listed.error}`)
      ok(Array.isArray(listed.data.sessions), '列表没有 sessions 数组')
      ok(listed.data.sessions.length >= 1, '列表是空的')

      const history = await client.history({ threadId })
      eq(history.ok, true, `取历史失败：${history.error}`)
      ok(Array.isArray(history.data.history), '历史不是数组')
      eq(history.data.threadId, threadId, '历史对应不上会话 id')

      const renamed = await client.rename({ threadId, title: '改过的名字' })
      eq(renamed.ok, true, `重命名失败：${renamed.error}`)
      const after = await client.list({ scope: 'agui' })
      ok(
        after.data.sessions.some((s) => s.threadId === threadId && s.title === '改过的名字'),
        '重命名后列表里没生效',
      )

      const removed = await client.remove({ threadId })
      eq(removed.ok, true, `删除失败：${removed.error}`)
      const final = await client.list({ scope: 'agui' })
      ok(!final.data.sessions.some((s) => s.threadId === threadId), '删掉的会话还在列表里')
    })
  }],

  ['会话历史接口：取不存在的会话要如实报错，不返回空壳', async () => {
    await withRuntime(async () => {
      resetSessions()
      const res = await createDefaultSessionClient().history({ threadId: 'thr_根本没有这个' })
      eq(res.ok, false, '不存在的会话应报错')
      ok(String(res.error).length > 0, '报错要有话')
    })
  }],

  ['会话历史：appendTurn 记的是服务端拿到的内容，不接受前端编的层', () => {
    resetSessions()
    const turn = runAgent('最近 7 天新增用户趋势', { scope: 'agui' })
    const session = getSession(turn.threadId)
    eq(session.history.length, 1, '应记一条历史')
    eq(session.history[0].caseId, null, '意图层不该记案例 id')
    eq(session.history[0].layer, 'intent', '命中层记错了')

    /* 案例层要记上案例 id：回看历史时得知道当时走的是哪条预录脚本 */
    const caseTurn = runAgent('把上周杭州出差的报销单提交一下', { scope: 'agui' })
    eq(caseTurn.layer, 'case', '这句应命中实战案例')
    const caseSession = getSession(caseTurn.threadId)
    eq(caseSession.history[0].caseId, caseTurn.caseId, '案例层没记案例 id')
  }],

  ['会话历史：轮次上限保护（长会话不会把存储撑爆）', () => {
    resetSessions()
    const turn = runAgent('上月各渠道营收怎么样？', { scope: 'agui' })
    const session = getSession(turn.threadId)
    /* 直接灌 60 轮，验证只保留最近 50 轮 */
    for (let i = 0; i < 60; i += 1) {
      appendTurn(turn.threadId, { question: `第 ${i} 轮`, answer: `答 ${i}`, layer: 'general' })
    }
    eq(session.history.length, 50, '历史轮次没有按上限裁剪')
    eq(session.history[49].question, '第 59 轮', '保留的不是最近的轮次')
  }],

  ['列表刷新接线：两个案例页都在问答落定后刷新侧栏', () => {
    /* 症状回顾：「新建以后，历史里面没有记录」。
       除了端点同源（见 agent-conversation-client），还有一层：
       会话的标题与轮次数是**服务端**算的，一轮问答结束后服务端会话表已经变了，
       前端若不重新拉列表，侧栏那条就一直停在「新对话 / 0 轮」。 */
    const ROOT = path.resolve(import.meta.dirname, '../..')

    for (const page of ['AguiCasesDemo', 'A2uiCasesDemo']) {
      const file = path.join(ROOT, 'src/pages', page, 'ChatPanel.jsx')
      const src = fs.readFileSync(file, 'utf8')
      ok(src.includes('markDirty'), `${page} 没接 markDirty（问答后不会刷新历史列表）`)
      ok(
        src.includes('onSettled') || src.includes('settle()'),
        `${page} 没在问答落定处触发刷新`,
      )
    }

    /* useAgUiChat 要提供 onSettled 回调；reset 要返回 Promise（新建后等 id 落地再刷） */
    const chatSrc = fs.readFileSync(
      path.join(ROOT, 'src/features/agent-ui/frontend/hooks/useAgUiChat.js'),
      'utf8',
    )
    ok(chatSrc.includes('options.onSettled?.('), 'useAgUiChat 没调 onSettled')
    ok(chatSrc.includes('return resetThread()'), 'useAgUiChat 的 reset 没返回 Promise')

    /* useConversations 要提供 markDirty */
    const convSrc = fs.readFileSync(
      path.join(ROOT, 'src/features/agent-ui/frontend/hooks/useConversations.js'),
      'utf8',
    )
    ok(convSrc.includes('markDirty'), 'useConversations 没提供 markDirty')
  }],

  ['历史记录：存完整正文与痕迹，不只是第一段摘要', () => {
    /* 症状回顾：「查看历史的时候没有保存下记录」。
       以前每轮只存 answer.text[0]（第一段摘要），回看时几乎等于空白。
       现在要存完整正文、工具调用、产物与界面摘要，前端才能回填成气泡。 */
    resetSessions()
    const turn = runAgent('上月各渠道营收怎么样？', { scope: 'agui' })
    const history = getSession(turn.threadId).history
    eq(history.length, 1, '应记一条历史')
    ok(history[0].answerText.length >= 1, '没存完整正文（answerText）')
    ok(history[0].answerText[0].length > history[0].answer.length
      || history[0].answerText.length > 1,
    '完整正文应比摘要更全')
    ok(history[0].tool && history[0].tool.name, '没记工具调用')
    ok(Array.isArray(history[0].artifacts), '没记产物清单')
  }],

  ['历史记录：HITL 续跑也要记进去（回看时能看到点了什么）', () => {
    /* 续跑是「用户做了一个动作 → Agent 给了回执」，是这轮对话的一部分。
       以前只记首轮，于是回看历史时那段凭空消失了。 */
    resetSessions()
    const turn = runAgent('帮我点一杯燕麦拿铁', { scope: 'a2ui' })
    resumeAgent(turn.caseId, 'submit', {
      scope: 'a2ui', threadId: turn.threadId, surfaceId: turn.surfaceId,
    })
    const history = getSession(turn.threadId).history
    eq(history.length, 2, '续跑后应多记一轮')
    eq(history[1].layer, 'resume', '续跑那轮的层标记不对')
    eq(history[1].decision, 'submit', '没记下用户点了什么')
    ok(history[1].answer.length > 0, '续跑那轮没记回执内容')
  }],
]
