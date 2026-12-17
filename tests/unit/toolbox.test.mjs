/**
 * 助手工具箱单测（按版本汇总全部功能 + 说明卡解析 + 演示项回落）
 */
import {
  TOOLBOX_GROUPS,
  TOOLBOX_BADGES,
  TOOLBOX_ITEMS,
  TOOLBOX_COUNTS,
  filterToolboxItems,
  resolveToolboxAnswer,
} from '../../src/lib/mobileOld/toolbox.js'
import { createMockApi } from '../../src/components/ChatBot/mockBackend.js'
import { eq, ok, length, deepEq } from './harness.mjs'

export default [
  ['工具箱：97 项按版本拆分，id 唯一，字段齐全', () => {
    length(TOOLBOX_ITEMS, 97, '全部功能应恰好 97 项')
    length(TOOLBOX_GROUPS, 5, '分组应为 全部/v1/v2/AI 体系/对话增强')
    eq(new Set(TOOLBOX_ITEMS.map((i) => i.id)).size, 97, 'id 必须唯一')
    for (const item of TOOLBOX_ITEMS) {
      ok(item.title && item.desc && item.tag && item.source && item.landing && item.prompt, `${item.id} 字段应齐全`)
      ok(TOOLBOX_BADGES[item.group], `${item.group} 应有版本徽标`)
    }
    eq(TOOLBOX_COUNTS.all, 97)
  }],

  ['版本分布：v1 8 / v2 20 / AI 体系 62 / 对话增强 7', () => {
    eq(TOOLBOX_COUNTS.v1, 8)
    eq(TOOLBOX_COUNTS.v2, 20)
    eq(TOOLBOX_COUNTS.atlas, 62)
    eq(TOOLBOX_COUNTS.demo, 7)
    eq(TOOLBOX_ITEMS.filter((i) => i.version === 'v1').length, 8)
    eq(TOOLBOX_ITEMS.filter((i) => i.version === 'v2').length, 20)
  }],

  ['版本分组筛选：each group 只返回本组，all 返回全量', () => {
    for (const group of TOOLBOX_GROUPS) {
      const rows = filterToolboxItems(group.id)
      eq(rows.length, TOOLBOX_COUNTS[group.id], `${group.id} 筛选条数应等于徽标计数`)
      if (group.id !== 'all') {
        ok(rows.every((i) => i.group === group.id), `${group.id} 不应混入其他版本`)
      }
    }
  }],

  ['搜索：标题/说明/来源命中，且限制在当前版本分组', () => {
    const inV1 = filterToolboxItems('v1', '推荐问')
    ok(inV1.length >= 1, 'v1 内应搜到推荐问三池')
    ok(inV1.every((i) => i.group === 'v1'), '搜索结果不应跨版本')
    const bySource = filterToolboxItems('all', 'apm-stream.js')
    ok(bySource.length >= 1, '应按来源模块命中 AI 体系能力')
    eq(filterToolboxItems('v1', '不存在的关键词xyz').length, 0)
  }],

  ['说明卡：非演示项点选生成标题/来源/落点/引用/用量/步骤', () => {
    const item = TOOLBOX_ITEMS.find((i) => i.group === 'v2')
    const answer = resolveToolboxAnswer(item.prompt)
    ok(answer.payload.includes(item.title), '说明卡应含标题')
    ok(answer.payload.includes(item.source), '说明卡应含来源模块')
    ok(answer.payload.includes(item.landing), '说明卡应含本项目落点')
    length(answer.refs, 1)
    eq(answer.refs[0].source, item.source)
    ok(answer.usage.prompt > 0)
    length(answer.steps, 3)
  }],

  ['演示项回落：工具调用走原增强链路，不被说明卡覆盖', () => {
    const follow = resolveToolboxAnswer('帮我关注这台设备')
    eq(follow.toolCall.tool, 'follow_device')
    const form = resolveToolboxAnswer('帮我把巡检记录填进表单')
    ok(form.form, '表单填充应回落原解析器')
    const video = resolveToolboxAnswer('看一下现场的视频记录')
    ok(video.video, '视频附件应回落原解析器')
  }],

  ['手打 token 也出功能卡：大小写 / 中英同义都命中用量', () => {
    for (const q of ['token 计算', 'Token 计算', 'TOKEN usage', '这次用了多少 token', '词元消耗多少']) {
      const answer = resolveToolboxAnswer(q)
      ok(answer && answer.usage && answer.usage.prompt > 0, `${q} 手打应触发 token 用量卡`)
      ok(Array.isArray(answer.steps) && answer.steps.length > 0, `${q} 应带思考步骤`)
    }
  }],

  ['手打功能名：97 项关键词索引命中说明卡，无关输入仍回落', () => {
    const byName = resolveToolboxAnswer('OCR 识别')
    ok(byName?.payload.includes('OCR'), '手打功能名应返回对应说明卡')
    length(byName.refs, 1)
    ok(byName.usage.prompt > 0)
    eq(resolveToolboxAnswer('你好'), null, '无关短句仍回落内置样本')
    eq(resolveToolboxAnswer(''), null)
  }],

  ['未命中返回 null：回落内置样本', () => {
    eq(resolveToolboxAnswer('你好'), null)
    eq(resolveToolboxAnswer(''), null)
  }],

  ['mock 透传：工具箱说明卡经 stop 帧带到消息字段', async () => {
    const item = TOOLBOX_ITEMS.find((i) => i.group === 'atlas')
    const api = createMockApi({ latency: 1, answers: resolveToolboxAnswer })
    let stopFrame = null
    await api.sendChat(
      { question: item.prompt },
      { onFrame: (f) => { if (f?.output?.choices?.[0]?.finish_reason === 'stop') stopFrame = f } },
    )
    ok(stopFrame, '应收到 stop 帧')
    const msg = stopFrame.output.choices[0].message
    length(msg.refs, 1, 'stop 帧应带引用字段')
    ok(msg.usage && msg.usage.prompt > 0, 'stop 帧应带用量字段')
  }],

  ['两套解析器并存：assistantCaps 7 项演示契约不变', () => {
    // 工具箱解析器内部复用 assistantCaps，演示项行为必须逐条保持
    const demoPrompts = TOOLBOX_ITEMS.filter((i) => i.group === 'demo').map((i) => i.prompt)
    length(demoPrompts, 7)
    for (const p of demoPrompts) {
      ok(resolveToolboxAnswer(p), `${p} 应仍由原解析器处理`)
    }
    deepEq(
      [...new Set(TOOLBOX_ITEMS.map((i) => i.group))].sort(),
      ['all', 'atlas', 'demo', 'v1', 'v2'].filter((g) => g !== 'all').sort(),
      '分组集合应稳定',
    )
  }],
]
