/**
 * featureDemo.js · 两批 28 项功能在 AG-UI / A2UI 案例对话里的「可演示真源」
 * ===============================================================
 * 与 protocolRelease.js 的区别（别混）：
 *   · protocolRelease.js 只做「版本迭代清单」——卡片上写清楚有什么、来源与落点；
 *   · 本文件做「点一下真能演示」——每项功能配一条**专属演示问句**与一份
 *     **演示数据**，经 runAgent 的 feature-demo 层产出带能力卡的回答。
 *
 * 【为什么必须有这一层】
 * 早先把 28 项映射到案例的 userText（按序号轮转），点「token 计算」实际发的
 * 是「查最近工单」，对话里只有普通案例答案 —— 卡片进来了，功能没进来。
 * 现在每项自带 ask + demo，命中即产出对应能力卡（用量 / 引用 / 步骤 /
 * 表单 / 视频 / 水印 / 工具 / 表格对照 / 结构化要点），问句唯一、互不抢占。
 *
 * 【边界】内容资产属后端，经 GET /api/catalog 下发 ask，经 POST /api/agent/run
 * 的 answer.demo 下发演示数据；前端只渲染，不含任何关键词表与业务数字。
 * 数据全部派生自 src/lib/mobileOld/updates.js（唯一真源），不另抄一份标题。
 */
import { ALL_FEATURE_ITEMS } from '@lib/mobileOld/updates.js'

/** 归一化问句：小写 + 去标点空白 */
const PUNCT = /[\s，。！？、；：,.!?;:'"“”‘’（）()【】[\]<>《》…—－-]/g
const norm = (t) => String(t || '').toLowerCase().replace(PUNCT, '')
/** 演示问句统一前缀：只认带前缀或精确 ask，绝不抢普通业务问句 */
const PREFIX = '演示：'

/* ------------------------------------------------------------------ *
 * 演示用能力数据（口径与 assistantCaps.js 的对话增强一致，属后端演示资产）
 * ------------------------------------------------------------------ */
const USAGE = { prompt: 118, completion: 172 }
const REFS = [
  { index: 1, title: '设备保养规程 v3.2', source: 'docs/mobile-old/pm-spec.md', snippet: '保养工单需双人验收，Acceptance2 步骤走同一套验收表单分支。' },
  { index: 2, title: 'AG-UI 事件约定', source: 'docs/ag-ui/events.md', snippet: 'turn.finished 携带 usage 与 references，由服务端权威下发。' },
]
const STEPS = [
  { label: '解析演示指令', ms: 12, state: 'done' },
  { label: '检索功能真源', ms: 36, state: 'done' },
  { label: '生成能力卡', ms: 54, state: 'done' },
]
const FORM = {
  title: '巡检记录回填',
  fields: [
    { key: 'device', label: '设备编号', value: 'PM-20260418' },
    { key: 'result', label: '验收结论', value: '通过' },
  ],
  submitLabel: '确认回填',
}
const VIDEO = { title: '现场巡检 · 铭牌特写', duration: '00:42', size: '8.4 MB' }
const TABLE = {
  before: '设备|结论|用年\nPM-1|通过|2021 |--|--|--|',
  after: '| 设备 | 结论 | 用年 |\n| --- | --- | --- |\n| PM-1 | 通过 | 2021 |',
  note: '粘连的表头 / 分隔 / 数据行按分隔行列数确定性拆分，列数对不上就不动。',
}
const TOOL = { label: 'page_action.navigate', state: 'done', result: '已打开对应功能页并带入演示上下文' }
const WATERMARK = '内部资料 · 仅限演示'

/**
 * 能力类型映射（id → kind）。28 项全部覆盖，未列者落 note。
 * kind 只决定渲染哪张卡；无论哪种都带 source / landing / points，
 * 保证「点开任一项都能看到该项自己的说明」，而非别处的案例答案。
 */
const KIND_BY_ID = {
  'token-usage-timeline': 'usage',
  'knowledge-citations-restore': 'refs',
  'v1-thinking-strip': 'steps',
  'form-fill-feedback': 'form',
  'video-attachment': 'video',
  'no-avatar-watermark': 'watermark',
  'abort-and-authoritative-id': 'toolcall',
  'agui-channel-access': 'toolcall',
  'markdown-table-repair': 'table',
  'markdown-block-render': 'table',
  'v1-markdown-map': 'table',
}

/** 每项的两条演示要点（从 detail 里提炼，不复制整段长文） */
const POINTS_BY_ID = {
  'v1-recommend-pool': ['三池各一条、按 id 去重', '换一批独立轮换'],
  'v1-thinking-strip': ['步骤完成 ✓ / 失败 ✗ / 运行中 …', '全完成头部加 ✓'],
  'v1-markdown-map': ['稳定映射到同一渲染管线', '表格不再露竖线'],
  'v1-autoscroll': ['内容变化吸底跟随', '用户上翻不拽回'],
  'v1-feedback-reason': ['点踩后收集原因', '仅 DATA / KNOWLEDGE 给入口'],
  'v1-agent-nav-mark': ['入口卡可导航', '卡片视觉统一'],
  'v1-remount-restore': ['主人判据 / 出生标记', 'remount 恢复不串线'],
  'v1-i18n-keys': ['中文直给，不新增键', '多语言兜底一致'],
  'markdown-table-repair': ['四种粘连环确定性拆分', '列数不符不动正文'],
  'markdown-block-render': ['文本块走 Markdown 管线', '历史回答重新成表'],
  'empty-turn-loading': ['无正文轮不渲染等待气泡', '卡片承载界面照常显示'],
  'abort-and-authoritative-id': ['per-turn AbortController 真中止', '权威 detailId 优先'],
  'token-usage-timeline': ['usage 随 turn.finished 下发', '时间线只认权威用量'],
  'pm-dual-acceptance': ['Acceptance2 走同套表单分支', '二签名并入留痕'],
  'knowledge-citations-restore': ['references 挂到轮上', '权威 finalText 覆盖一次'],
  'quota-exhausted-modal': ['2003 恢复领取弹框', '收尾补拉余额'],
  'closed-price-two-decimals': ['formatClosedPrice() 统一口径', '空值原样、其余 toFixed(2)'],
  'ocr-empty-guard': ['data 为 null 直接拦截', 'warning 提示不制造异常'],
  'agui-channel-default-on': ['agui 分支默认启用', '工具面按宿主收敛'],
  'native-assistant-restore': ['退役 harness iframe', 'AGUI 统一走主抽屉'],
  'video-attachment': ['accept 扩到 video/*', '空文字 + 附件可发送'],
  'form-fill-feedback': ['选择类 / 文本类分别回填', 'turnIntent 决定反馈入口'],
  'assistant-interaction': ['入口卡 / 附件续话 / 时间戳', 'session-store 边界重写'],
  'no-avatar-watermark': ['无头像布局、留白收紧', 'visible/fade 不重挂子树'],
  'new-chat-timeline-reset': ['种子只认 React state', '清空 messageData 镜像'],
  'agui-channel-access': ['一轮 run → 工具 → 回灌 → 收尾', '最多 8 轮'],
  'part-model-field': ['partModel 型号字段', '随费用步骤提交与展示'],
  'scan-ocr': ['只回填表单存在的字段', '未匹配制造商插只读行'],
}

/** 由一项功能派生它的演示数据（含 ask / kind / 能力卡字段） */
function demoOf(item) {
  const kind = KIND_BY_ID[item.id] || 'note'
  const points = POINTS_BY_ID[item.id] || [item.detail.slice(0, 46), `落点：${item.landing}`]
  const demo = {
    featureId: item.id,
    kind,
    version: item.version,
    date: item.date,
    source: item.source,
    landing: item.landing,
    points,
    intro: `${item.title} —— 本轮用案例对话现场演示这项能力。`,
  }
  if (kind === 'usage') { demo.usage = USAGE; demo.steps = STEPS }
  if (kind === 'refs') { demo.refs = REFS; demo.usage = { prompt: 128, completion: 196 } }
  if (kind === 'steps') { demo.steps = STEPS; demo.usage = { prompt: 120, completion: 184 } }
  if (kind === 'form') { demo.form = FORM; demo.usage = { prompt: 112, completion: 58 } }
  if (kind === 'video') { demo.video = VIDEO; demo.usage = { prompt: 74, completion: 31 } }
  if (kind === 'watermark') { demo.watermark = WATERMARK; demo.usage = { prompt: 104, completion: 158 } }
  if (kind === 'toolcall') { demo.toolCall = TOOL; demo.steps = STEPS }
  if (kind === 'table') demo.table = TABLE
  return demo
}

/**
 * 全量 28 项演示目录（ask 唯一、互不抢占）。
 * 顺序与 ALL_FEATURE_ITEMS 一致，便于测试逐项对齐。
 */
export const FEATURE_DEMOS = Object.freeze(
  ALL_FEATURE_ITEMS.map((item) => {
    const demo = demoOf(item)
    return Object.freeze({
      ...demo,
      id: `demo-${item.id}`,
      /* 专属问句：带统一前缀，用户点卡片即发这条；手打功能名也能命中 */
      ask: `${PREFIX}${item.title}`,
    })
  }),
)

const BY_ID = new Map(FEATURE_DEMOS.map((d) => [d.featureId, d]))
const ASK_TO_DEMO = new Map(FEATURE_DEMOS.map((d) => [norm(d.ask), d]))

/** 按功能 id 取演示项 */
export function getFeatureDemo(featureId) {
  return BY_ID.get(featureId) || null
}

/**
 * 输入 → 演示项。只认两种形态，避免抢普通业务问句：
 *   ① 带「演示：」前缀且能匹配到某项；
 *   ② 精确等于某项 ask；
 *   ③ 手打了某项的完整标题（长度足够，避免误伤）。
 * @param {string} text 用户输入
 * @returns {object|null} 演示项
 */
export function matchFeatureDemo(text) {
  const raw = String(text == null ? '' : text).trim()
  const s = norm(raw)
  if (!s) return null
  if (s.startsWith(norm(PREFIX))) {
    for (const d of FEATURE_DEMOS) {
      if (s === norm(d.ask) || s === norm(d.ask.replace(PREFIX, ''))) return d
    }
    return null
  }
  const exact = ASK_TO_DEMO.get(s)
  if (exact) return exact
  /* 手打完整功能标题：只在足够长时认，避免「表格」这类短词误触发 */
  for (const d of FEATURE_DEMOS) {
    const title = norm(d.intro.split(' —— ')[0])
    if (title.length >= 6 && s === title) return d
  }
  return null
}

/**
 * 演示项 → 后端语义 answer（含 demo 字段，随 output=turn 整体下发）。
 * text 用生成的说明段，前端气泡有正文；ui 供 A2UI 侧生成图文界面。
 * @param {object} demo 演示项
 * @returns {object} answer
 */
export function buildFeatureDemoAnswer(demo) {
  const lines = [demo.intro, `来源：${demo.source}`, `本项目落点：${demo.landing}`]
  return {
    intent: { id: demo.id, zh: '功能演示' },
    title: demo.intro.split(' —— ')[0],
    text: lines,
    steps: demo.steps ? demo.steps.map((s) => s.label) : ['解析演示指令', '生成能力卡'],
    tool: demo.toolCall
      ? { name: demo.toolCall.label, args: { featureId: demo.featureId }, result: demo.toolCall.result }
      : undefined,
    demo,
    ui: {
      kind: 'doc',
      tagLabel: `${demo.version.toUpperCase()} 功能演示`,
      body: lines.join('\n\n'),
      tags: [
        { text: demo.date, tone: 'info' },
        { text: demo.intro.split(' —— ')[0], tone: 'success' },
      ],
      actions: [],
    },
  }
}
