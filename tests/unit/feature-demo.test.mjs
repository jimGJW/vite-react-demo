/**
 * 功能演示层守卫：28 项各有专属 ask / 演示数据，点卡片在两协议对话里真出能力卡
 */
import {
  FEATURE_DEMOS, matchFeatureDemo, getFeatureDemo, buildFeatureDemoAnswer,
} from '../../src/features/agent-ui/backend/data/aiContent/featureDemo.js'
import { runAgent } from '../../src/features/agent-ui/backend/agent/index.js'
import { ALL_FEATURE_ITEMS } from '../../src/lib/mobileOld/updates.js'
import { eq, ok, length, deepEq } from './harness.mjs'

const KINDS = ['usage', 'refs', 'steps', 'form', 'video', 'watermark', 'toolcall', 'table', 'note']

export default [
  ['真源不另写：28 项与 mobile-old 一一对应，ask 唯一', () => {
    length(FEATURE_DEMOS, 28)
    length(ALL_FEATURE_ITEMS, 28)
    eq(new Set(FEATURE_DEMOS.map((d) => d.ask)).size, 28, 'ask 应唯一')
    FEATURE_DEMOS.forEach((d, i) => {
      eq(d.featureId, ALL_FEATURE_ITEMS[i].id, '顺序应与真源一致')
      ok(d.ask.startsWith('演示：'), `${d.featureId} 问句缺演示前缀`)
      ok(KINDS.includes(d.kind), `${d.featureId} kind 非法：${d.kind}`)
      eq(getFeatureDemo(d.featureId), d, '按 id 应取回同一项')
    })
  }],

  ['能力卡数据齐备：每类都有 source / landing / points，能力卡字段对得上 kind', () => {
    const need = {
      usage: ['usage', 'steps'], refs: ['refs', 'usage'], steps: ['steps'],
      form: ['form'], video: ['video'], watermark: ['watermark'],
      toolcall: ['toolCall', 'steps'], table: ['table'], note: [],
    }
    for (const d of FEATURE_DEMOS) {
      ok(d.source && d.landing, `${d.featureId} 缺来源或落点`)
      ok(Array.isArray(d.points) && d.points.length >= 1, `${d.featureId} 缺演示要点`)
      for (const k of need[d.kind]) ok(d[k], `${d.featureId}(${d.kind}) 缺 ${k}`)
    }
    /* 关键能力确实存在，不是空壳 */
    const usage = getFeatureDemo('token-usage-timeline')
    ok(usage.usage.prompt > 0 && usage.usage.completion > 0, 'token 演示应有用量数值')
    eq(getFeatureDemo('knowledge-citations-restore').refs.length, 2, '引用演示应有来源')
    eq(getFeatureDemo('markdown-table-repair').kind, 'table', '表格修复应是表格演示')
  }],

  ['命中：演示前缀 / 精确 ask / 手打完整标题都能命中，普通问句不误伤', () => {
    const t = getFeatureDemo('token-usage-timeline')
    eq(matchFeatureDemo(t.ask), t, '精确 ask 命中')
    eq(matchFeatureDemo(`  ${t.ask}  `), t, '带空白也应命中')
    eq(matchFeatureDemo(t.intro.split(' —— ')[0]), t, '手打完整标题命中')
    eq(matchFeatureDemo('最近 7 天新增用户趋势'), null, '普通业务问句不该命中演示层')
    eq(matchFeatureDemo(''), null, '空输入返回 null')
    eq(matchFeatureDemo('你好'), null, '无关问句返回 null')
  }],

  ['answer 构造：demo 字段透传，正文 / ui 都在', () => {
    const t = getFeatureDemo('form-fill-feedback')
    const a = buildFeatureDemoAnswer(t)
    eq(a.demo, t, 'answer.demo 应是演示项本身')
    ok(Array.isArray(a.text) && a.text.length > 0, '应有正文')
    eq(a.intent.id, t.id, 'intent id 应带演示项')
    eq(a.ui.kind, 'doc', 'A2UI 侧应有图文界面')
    ok(a.ui.body.includes(t.source), '正文界面应含来源')
  }],

  ['两协议真跑：feature-demo 层命中后 answer.demo 透传，usage 随收尾帧下发', () => {
    const t = getFeatureDemo('token-usage-timeline')
    for (const scope of ['agui', 'a2ui']) {
      const r = runAgent(t.ask, { scope, runId: `run_fix_${scope}` })
      eq(r.layer, 'feature-demo', `${scope} 应命中功能演示层`)
      eq(r.featureId, t.featureId, `${scope} featureId 应对`)
      eq(r.answer?.demo?.kind, 'usage', `${scope} demo 应透传`)
      ok(r.answer.demo.usage.prompt > 0 && r.answer.demo.usage.completion > 0, `${scope} 用量应透传`)
      const finish = r.frames.find((f) => f.event.type === 'RUN_FINISHED')
      ok(finish, `${scope} 应有收尾帧`)
      /* AG-UI 1.0：线上 usage 是官方数组（每 provider + model 一条），
         answer.usage 仍是内部口径 —— 这里断言两者**数值**一致，不是形状一致
         （形状由协议层负责转换，数值才是「帧与 answer 不能脱节」的底线）。 */
      ok(Array.isArray(finish.event.usage), `${scope} 收尾帧用量应是官方数组`)
      eq(finish.event.usage.length, 1, `${scope} 应有一条用量`)
      eq(finish.event.usage[0].inputTokens, r.answer.demo.usage.prompt, `${scope} 帧用量输入 token 应与 answer 一致`)
      eq(finish.event.usage[0].outputTokens, r.answer.demo.usage.completion, `${scope} 帧用量输出 token 应与 answer 一致`)
      ok(r.messages.length > 0, `${scope} 应产出界面消息`)
    }
  }],

  ['token 用量每轮波动：同问句不同 runId 数字不同，同轮重放稳定', () => {
    const t = getFeatureDemo('token-usage-timeline')
    const a = runAgent(t.ask, { scope: 'agui', runId: 'run_a' })
    const b = runAgent(t.ask, { scope: 'agui', runId: 'run_b' })
    const a2 = runAgent(t.ask, { scope: 'agui', runId: 'run_a' })
    ok(JSON.stringify(a.answer.usage) !== JSON.stringify(b.answer.usage), '不同轮用量应不同')
    deepEq(a.answer.usage, a2.answer.usage, '同一 runId 重放应稳定')
  }],

  ['每一项的 ask 都能在两协议跑通，不落空、不报错', () => {
    for (const d of FEATURE_DEMOS) {
      for (const scope of ['agui', 'a2ui']) {
        const r = runAgent(d.ask, { scope })
        eq(r.layer, 'feature-demo', `${d.featureId}/${scope} 应命中`)
        eq(r.answer?.demo?.featureId, d.featureId, `${d.featureId}/${scope} demo 应透传`)
        ok(Array.isArray(r.frames) && r.frames.length > 0, `${d.featureId}/${scope} 应有帧表`)
      }
    }
  }],

  ['不受 /general 前缀影响时仍可被案例层抢先？——演示层优先，前缀仍演示', () => {
    const t = getFeatureDemo('video-attachment')
    const r = runAgent(t.ask, { scope: 'agui' })
    eq(r.answer?.demo?.kind, 'video', '视频演示应产出视频卡数据')
    ok(r.answer.demo.video.title, '视频卡应有标题')
  }],
]
