/**
 * 助手能力增强单测（assistantCaps + mock 透传 + opt-in 边界）
 */
import {
  ASSISTANT_CAPABILITIES,
  CAPABILITY_MAP,
  resolveToolIntent,
  resolveCapabilityAnswer,
  formatUsage,
} from '../../src/lib/mobileOld/assistantCaps.js'
import { createMockApi } from '../../src/components/ChatBot/mockBackend.js'
import { eq, ok, length, deepEq } from './harness.mjs'

export default [
  ['能力清单：id 唯一、项数固定 7、每项字段齐全', () => {
    length(ASSISTANT_CAPABILITIES, 7, '工具箱应恰好 7 项')
    eq(new Set(ASSISTANT_CAPABILITIES.map((c) => c.id)).size, 7, 'id 必须唯一')
    for (const c of ASSISTANT_CAPABILITIES) {
      ok(c.label && c.prompt && c.desc && c.icon && c.color, `${c.id} 字段应齐全`)
    }
    eq(Object.keys(CAPABILITY_MAP).length, 7, 'CAPABILITY_MAP 应覆盖全部 7 项')
  }],

  ['工具意图：关注/不关注走同一口径，长句与无关句不猜', () => {
    deepEq(resolveToolIntent('关注'), { tool: 'follow_device', args: { action: 'follow' } })
    deepEq(resolveToolIntent('不关注了'), { tool: 'follow_device', args: { action: 'unfollow' } })
    deepEq(resolveToolIntent('好的，关注！'), { tool: 'follow_device', args: { action: 'follow' } }, '去标点后命中')
    eq(resolveToolIntent('帮我看看这个设备到底要不要关注呢'), null, '长句不猜')
    eq(resolveToolIntent('今天天气怎么样'), null, '无关句不触发')
    deepEq(resolveToolIntent('帮我填一下表单'), { tool: 'fill_form', args: {} })
    deepEq(resolveToolIntent('看一下现场视频'), { tool: 'show_video', args: {} })
  }],

  ['回答解析器：关注走工具卡，取消关注走另一分支', () => {
    const yes = resolveCapabilityAnswer('帮我关注这台设备')
    eq(yes.toolCall.tool, 'follow_device')
    eq(yes.toolCall.state, 'done')
    ok(yes.toolCall.result.includes('已关注'))
    ok(yes.usage.prompt > 0)
    const no = resolveCapabilityAnswer('不关注了')
    ok(no.toolCall.result.includes('已取消'))
  }],

  ['回答解析器：引用角标最多 3 条且序号连续', () => {
    const r = resolveCapabilityAnswer('有什么结论？附上参考来源')
    length(r.refs, 2)
    deepEq(r.refs.map((x) => x.index), [1, 2])
    ok(r.steps.length > 1, '引用回答带步骤流')
    ok(r.usage.completion > 0)
  }],

  ['回答解析器：表单/视频/水印/用量各命中正确字段', () => {
    ok(resolveCapabilityAnswer('帮我把巡检记录填进表单').form, '表单卡')
    ok(resolveCapabilityAnswer('看一下现场的视频记录').video, '视频卡')
    eq(resolveCapabilityAnswer('给我一份可分享的数据结论').watermark, '内部资料 · 仅限演示', '水印')
    ok(resolveCapabilityAnswer('显示本次用量').usage, '用量')
  }],

  ['手打意图：大小写 / 中英同义均触发功能卡（与工具箱点选同链路）', () => {
    for (const q of ['Token 计算', 'TOKEN usage', '词元消耗多少', '多少字']) {
      const answer = resolveCapabilityAnswer(q)
      ok(answer && answer.usage && answer.usage.prompt > 0, `${q} 应命中 token 用量`)
    }
    ok(resolveCapabilityAnswer('附上参考来源').refs?.length > 0, '参考来源应命中引用角标')
    ok(resolveCapabilityAnswer('看一下 video').video, '英文 video 应命中视频卡')
    ok(resolveCapabilityAnswer('请填写 form').form, '英文 form 应命中表单卡')
  }],

  ['回答解析器：无关问题返回 null 回落内置样本', () => {
    eq(resolveCapabilityAnswer('你好'), null)
    eq(resolveCapabilityAnswer(''), null)
  }],

  ['用量文案格式化：合计 = 输入 + 输出，无用量返回空串', () => {
    eq(formatUsage({ prompt: 86, completion: 42 }), '本次用量 · 输入 86 / 输出 42 / 合计 128 tokens')
    eq(formatUsage(null), '')
    eq(formatUsage({ prompt: 10 }), '本次用量 · 输入 10 / 输出 0 / 合计 10 tokens')
  }],

  ['mock 透传：注入 answers 时 stop 帧带增强字段（以引用为例）', async () => {
    const api = createMockApi({ latency: 1, answers: resolveCapabilityAnswer })
    let stopFrame = null
    await api.sendChat(
      { question: '有什么结论？附上参考来源' },
      { onFrame: (f) => { if (f?.output?.choices?.[0]?.finish_reason === 'stop') stopFrame = f } },
    )
    ok(stopFrame, '应收到 stop 帧')
    const msg = stopFrame.output.choices[0].message
    length(msg.refs, 2, 'stop 帧应带引用字段')
    ok(msg.usage && msg.usage.prompt > 0, 'stop 帧应带用量字段')
    ok(Array.isArray(stopFrame.steps) === false, 'steps 是独立帧，不在 message 里')
  }],

  ['opt-in 边界：未注入 answers 的 mock 不产生任何增强字段', async () => {
    const api = createMockApi({ latency: 1 })
    let stopFrame = null
    await api.sendChat(
      { question: '有什么结论？附上参考来源' },
      { onFrame: (f) => { if (f?.output?.choices?.[0]?.finish_reason === 'stop') stopFrame = f } },
    )
    const msg = stopFrame.output.choices[0].message
    eq(msg.refs, undefined, '普通 mock 不应带 refs')
    eq(msg.usage, undefined, '普通 mock 不应带 usage')
    eq(msg.toolCall, undefined, '普通 mock 不应带 toolCall')
    eq(msg.form, undefined, '普通 mock 不应带 form')
    eq(msg.video, undefined, '普通 mock 不应带 video')
    eq(msg.watermark, undefined, '普通 mock 不应带 watermark')
  }],
]
