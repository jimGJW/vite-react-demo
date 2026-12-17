/**
 * assistantCaps.js · 把 mobile-old 的 AI 能力真正接进助手对话（纯逻辑真源）
 * ===============================================================
 * 与 aiAtlas.js / updates.js 的区别：
 *   - 那两份是「展示清单」（说明能力是什么）；
 *   - 本文件是「运行时能力」——助手对话里真实生效的增强：
 *       ① 能力工具箱清单（点一下往对话里注入一条实机演示）
 *       ② 用户输入的意图识别（关注/不关注 → 工具调用闭环）
 *       ③ mock 回答解析器：按问题返回带增强字段的助手消息
 *
 * 这些纯函数被 createMockApi(answers) 与 ChatBot 的输入栏消费，可单测钉死。
 * 文案中文直给，不新增 i18n 键。纯数据 + 纯函数，无模块级可变状态。
 */

import { decideFollowByText } from './text.js'

/**
 * 能力工具箱：每项点一下即向助手发一条预设问题，触发对应增强在对话里真实呈现。
 * id 与 aiAtlas 的域不必一一对应——这里只放「能在 mock 对话里演示出来」的。
 */
export const ASSISTANT_CAPABILITIES = [
  {
    id: 'citations',
    label: '引用角标',
    prompt: '最近的监测数据有什么结论？附上参考来源',
    desc: '回答带 [1][2] 角标，点开看来源面板',
    icon: 'Appstore',
    color: 'magenta',
  },
  {
    id: 'usage',
    label: 'Token 用量',
    prompt: '概括一下最近的监测数据，显示本次用量',
    desc: '回答下方出现本次 token 用量条',
    icon: 'Dashboard',
    color: 'geekblue',
  },
  {
    id: 'steps',
    label: '思考步骤',
    prompt: '分析最近 7 天的异常，展示思考过程',
    desc: '「已完成思考」可点开逐步步骤流',
    icon: 'Branches',
    color: 'purple',
  },
  {
    id: 'toolcall',
    label: '工具调用',
    prompt: '帮我关注这台设备',
    desc: '识别「关注/不关注」意图，走工具调用闭环',
    icon: 'Tool',
    color: 'green',
  },
  {
    id: 'form',
    label: '表单填充',
    prompt: '帮我把巡检记录填进表单',
    desc: '回答内嵌可编辑表单卡，支持确认回填',
    icon: 'Form',
    color: 'gold',
  },
  {
    id: 'video',
    label: '视频附件',
    prompt: '看一下现场的视频记录',
    desc: '回答内嵌视频附件卡（覆盖 contentType 富块）',
    icon: 'PlayCircle',
    color: 'blue',
  },
  {
    id: 'watermark',
    label: '合规水印',
    prompt: '给我一份可分享的数据结论',
    desc: '回答上方叠加淡显合规水印，不重挂子树',
    icon: 'SafetyCertificate',
    color: 'volcano',
  },
]

/** id → 能力项（模块级常量，避免渲染期重复 find） */
export const CAPABILITY_MAP = Object.fromEntries(ASSISTANT_CAPABILITIES.map((c) => [c.id, c]))

/**
 * 手打问题的意图正则（模块级常量，大小写不敏感 + 中英同义）。
 * 工具箱点选走精确 prompt，手打走这一层——两种入口必须触发同一批功能卡。
 */
const INTENT_RE = {
  usage: /用量|tokens?|词元|字符|多少字|消耗|计费|usage|cost/i,
  refs: /来源|引用|参考|出处|依据|证据|reference|citation|cite/i,
  steps: /思考|步骤|过程|分析|推理|计算|怎么得出|reasoning|steps?/i,
  form: /表单|填表|填写|form/i,
  video: /视频|录像|video/i,
  watermark: /分享|水印|share|watermark/i,
}

/**
 * 用户文本 → 工具调用意图。
 * 关注/不关注走 text.js 的同一条口径（长句不猜、纯标点等于空），
 * 这里额外识别「填表」「看视频」两个确定性工具。
 * @param {string} text 用户输入
 * @returns {{tool:string, args?:object}|null} 工具意图；null 表示不是工具指令
 */
export function resolveToolIntent(text) {
  const s = String(text == null ? '' : text)
  const follow = decideFollowByText(s)
  if (follow === 'follow') return { tool: 'follow_device', args: { action: 'follow' } }
  if (follow === 'declined') return { tool: 'follow_device', args: { action: 'unfollow' } }

  // 疑问句不猜：「要不要关注」「是否关注」是提问，不是指令
  if (/要不要|是否|吗[？?]?$/.test(s)) return null

  // 带动作的明确指令句式兜底（常见口语）：帮我关注XX / 请取消关注XX。
  // 仍保持「明确点头才认」——必须有动作动词开头，长句描述不触发。
  if (/^\s*(帮我|请|麻烦)?\s*(关注|收藏)/.test(s)) {
    return { tool: 'follow_device', args: { action: 'follow' } }
  }
  if (/^\s*(帮我|请|麻烦)?\s*(取消关注|取关|不关注|别关注)/.test(s)) {
    return { tool: 'follow_device', args: { action: 'unfollow' } }
  }

  if (/填.{0,3}表单|表单填充|表单|fill.{0,6}form/i.test(s)) return { tool: 'fill_form', args: {} }
  if (/视频|录像|看现场|video/i.test(s)) return { tool: 'show_video', args: {} }
  return null
}

/**
 * token 用量文案格式化（供助手气泡展示）。
 * @param {{prompt:number, completion:number}|null} usage
 * @returns {string} 文案；无用量时返回空串
 */
export function formatUsage(usage) {
  if (!usage) return ''
  const prompt = Number(usage.prompt) || 0
  const completion = Number(usage.completion) || 0
  return `本次用量 · 输入 ${prompt} / 输出 ${completion} / 合计 ${prompt + completion} tokens`
}

/* ------------------------------------------------------------ mock 回答样本 */

const CITED_ANSWER = `根据最近 7 天的监测数据，整体运行**平稳，无需人工干预**。关键结论：

1. 各项指标均在正常区间内波动
2. 峰值出现在第 4 天，随后回落，未发现持续越界 [1]
3. 设备在线率 99.2%，两台采集点需例行巡检 [2]

> 建议每日 09:00 / 18:00 各采样一次，异常阈值维持现状。`

const REFERENCES = [
  { index: 1, title: '设备运行日报 · 第 48 周', source: 'device-weekly-report', snippet: '第 4 天温度峰值 27.1℃，随后回落至正常区间。' },
  { index: 2, title: '采集点在线率统计', source: 'collector-uptime', snippet: '在线率 99.2%，R-1003 与 R-1006 列入例行巡检。' },
]

const STEPS = [
  { label: '理解你的问题', ms: 42, state: 'done' },
  { label: '检索监测数据', ms: 168, state: 'done' },
  { label: '归纳异常区间', ms: 93, state: 'done' },
  { label: '生成结论', ms: 61, state: 'done' },
]

const FORM_FIELDS = [
  { key: 'device', label: '设备编号', value: 'R-1003' },
  { key: 'type', label: '巡检类型', value: '例行巡检' },
  { key: 'result', label: '检查结果', value: '正常' },
]

const VIDEO_ATTACHMENT = {
  title: '现场巡检记录 · A 区 3 层',
  poster: 'video',
  duration: '00:42',
  size: '18.6 MB',
}

/**
 * 增强回答解析器：交给 createMockApi({ answers }) 使用。
 * 命中工具箱预设问题或关键词时，返回带增强字段的 payload；未命中返回 null 回落内置回答。
 * 返回对象里的增强字段会被 mockBackend 透传到 stop 帧 message，再由 useMessage patch 进消息。
 *
 * @param {string} question 用户问题
 * @returns {object|null} { payload, contentType?, title?, refs?, usage?, steps?, form?, video?, watermark? }
 */
export function resolveCapabilityAnswer(question) {
  const q = String(question == null ? '' : question)

  // 工具调用：关注 / 不关注 —— 走同一条意图口径，返回工具卡
  const intent = resolveToolIntent(q)
  if (intent && intent.tool === 'follow_device') {
    const isFollow = intent.args.action === 'follow'
    return {
      payload: isFollow
        ? '已为你**关注这台设备**。设备状态变化时会在会话里通知你。'
        : '已**取消关注**，后续不再推送这台设备的状态变化。',
      refs: [],
      toolCall: {
        tool: 'follow_device',
        label: isFollow ? '关注设备' : '取消关注',
        state: 'done',
        result: isFollow ? 'R-1003 · 已关注' : 'R-1003 · 已取消',
      },
      usage: { prompt: 86, completion: 42 },
      steps: [
        { label: '识别关注意图', ms: 18, state: 'done' },
        { label: '调用设备工具', ms: 54, state: 'done' },
      ],
    }
  }

  if (intent && intent.tool === 'fill_form') {
    return {
      payload: '已把巡检信息填入表单，请核对后确认回填。',
      form: { title: '巡检记录回填', fields: FORM_FIELDS, submitLabel: '确认回填' },
      usage: { prompt: 112, completion: 58 },
      steps: [
        { label: '读取当前表单结构', ms: 36, state: 'done' },
        { label: '填充字段', ms: 71, state: 'done' },
      ],
    }
  }

  if (intent && intent.tool === 'show_video') {
    return {
      payload: '这是 A 区 3 层的最近一段现场巡检视频。',
      video: VIDEO_ATTACHMENT,
      usage: { prompt: 74, completion: 31 },
    }
  }

  // token 用量（放最前：token / Token / tokens / 词元 / 消耗 都算同一意图）
  if (INTENT_RE.usage.test(q)) {
    return {
      payload: CITED_ANSWER,
      usage: { prompt: 118, completion: 172 },
      steps: STEPS,
    }
  }

  // 引用角标
  if (INTENT_RE.refs.test(q)) {
    return {
      payload: CITED_ANSWER,
      refs: REFERENCES,
      usage: { prompt: 128, completion: 196 },
      steps: STEPS,
    }
  }

  // 思考步骤
  if (INTENT_RE.steps.test(q)) {
    return {
      payload: CITED_ANSWER,
      steps: STEPS,
      usage: { prompt: 120, completion: 184 },
    }
  }

  // 表单填充（工具箱预设「帮我把巡检记录填进表单」已被上面 intent 命中，这里兜底问法）
  if (INTENT_RE.form.test(q)) {
    return {
      payload: '已为你准备表单，请核对。',
      form: { title: '信息回填', fields: FORM_FIELDS, submitLabel: '确认回填' },
    }
  }

  // 视频兜底问法
  if (INTENT_RE.video.test(q)) {
    return { payload: '这是最近的现场视频记录。', video: VIDEO_ATTACHMENT }
  }

  // 合规水印（可分享结论）
  if (INTENT_RE.watermark.test(q) && !/csv/i.test(q)) {
    return {
      payload: CITED_ANSWER,
      watermark: '内部资料 · 仅限演示',
      usage: { prompt: 104, completion: 158 },
    }
  }

  return null
}
