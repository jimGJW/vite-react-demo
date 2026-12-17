/**
 * 普通提问 token 用量守卫：intent / general 层也带用量，挂起轮不猜
 */
import {
  estimateTokens, estimateUsage, varyUsage, stableHash,
} from '../../src/features/agent-ui/backend/agent/tokenUsage.js'
import { runAgent } from '../../src/features/agent-ui/backend/agent/index.js'
import { AGUI_WORK_CASES } from '../../src/features/agent-ui/backend/data/workCases/aguiWorkCases.js'
import { eq, ok, deepEq, notEq } from './harness.mjs'

export default [
  ['估算纯函数：中文按字、英文按 4 字符，至少 1 且确定', () => {
    ok(estimateTokens('') >= 1, '空文本至少 1')
    eq(estimateTokens('token'), 2, '5 个英文字符，每 4 个≈1 token，向上取整为 2')
    eq(estimateTokens('监测'), 2, '两个中文字=2 token')
    eq(estimateTokens('监测'), estimateTokens('监测'), '同输入同输出')
  }],

  ['estimateUsage 标 estimated，不冒充权威数据', () => {
    const u = estimateUsage('今天天气怎么样', { text: ['答', '复'] })
    eq(u.estimated, true, '估算应标 estimated')
    eq(u.partial, false, '不是部分用量')
    ok(u.prompt > 0 && u.completion > 0, '两侧都应有数')
  }],

  ['token 用量每轮波动：runId 为盐，同轮稳定、跨轮不同', () => {
    eq(stableHash('run_a'), stableHash('run_a'), 'hash 应稳定')
    notEq(stableHash('run_a'), stableHash('run_b'), '不同盐 hash 应不同')
    const base = { prompt: 100, completion: 160 }
    const a = varyUsage(base, 'run_a')
    const b = varyUsage(base, 'run_b')
    const a2 = varyUsage(base, 'run_a')
    deepEq(a, a2, '同一 runId 重放稳定')
    ok(JSON.stringify(a) !== JSON.stringify(b), '不同 runId 应波动')
    ok(a.prompt > 0 && a.completion > 0, '扰动后仍为正数')
    /* 扰动有界：±18% 不会翻倍 */
    ok(a.prompt >= 82 && a.prompt <= 118, 'prompt 扰动应落在 ±18% 内')
    ok(a.completion >= 131 && a.completion <= 189, 'completion 扰动应落在 ±18% 内')
  }],

  ['普通提问真有用量：intent / general 层 answer 与收尾帧都带，且每轮不同', () => {
    for (const q of ['最近 7 天新增用户趋势', '今天天气怎么样']) {
      const r = runAgent(q, { scope: 'agui', runId: `run_${q.length}_a` })
      ok(['intent', 'general'].includes(r.layer), `${q} 应走普通层，实际 ${r.layer}`)
      ok(r.answer?.usage?.prompt > 0, `${q} answer 应有用量`)
      eq(r.answer.usage.estimated, true, `${q} 普通用量应标估算`)
      const finish = r.frames.find((f) => f.event.type === 'RUN_FINISHED')
      ok(finish?.event?.usage, `${q} 收尾帧应带用量`)
      /* AG-UI 1.0：线上 usage 是官方数组；answer.usage 是内部口径。
         断言数值一致（帧与 answer 不能脱节），形状由协议层负责转换。 */
      ok(Array.isArray(finish.event.usage), `${q} 收尾帧用量应是官方数组`)
      eq(finish.event.usage[0].inputTokens, r.answer.usage.prompt, '帧用量输入 token 应与 answer 一致')
      eq(finish.event.usage[0].outputTokens, r.answer.usage.completion, '帧用量输出 token 应与 answer 一致')
    }
    const u1 = runAgent('今天天气怎么样', { scope: 'agui', runId: 'u1' })
    const u2 = runAgent('今天天气怎么样', { scope: 'agui', runId: 'u2' })
    ok(JSON.stringify(u1.answer.usage) !== JSON.stringify(u2.answer.usage), '同一问句不同轮用量应不同')
  }],

  ['挂起轮不猜用量：无收尾帧的案例不带 usage', () => {
    const pending = AGUI_WORK_CASES.find((c) => c.frames.some((f) => f.event.type === 'CUSTOM' && f.event.name === 'hitl.interrupt'))
    ok(Boolean(pending), '应有挂起型案例')
    const r = runAgent(pending.userText, { scope: 'agui' })
    if (r.layer === 'case' && !r.frames.some((f) => f.event.type === 'RUN_FINISHED')) {
      eq(r.answer?.usage, undefined, '挂起轮不应补用量')
    }
  }],
]
