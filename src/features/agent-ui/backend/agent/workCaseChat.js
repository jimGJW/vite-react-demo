/**
 * 【BE-05 · 后端学习注意点：预录剧本必须按本轮重绑 id】
 * 现象：案例脚本里写死 threadId / runId / surfaceId，
 *       进对话时由服务端重新绑定，续跑剧本同样要重绑。
 * 为什么：不重绑 AG-UI 会出现「本轮 run 与事件头对不上」，
 *       A2UI 会让第二轮骨架覆盖第一轮；增量消息不重绑更会被归约器静默丢弃，
 *       表现为「点了按钮没反应」，不报错、最难查。
 * 判断标准：重绑只改 id，帧数、时间轴、内容都不许变；
 *       approve / reject 两条续跑流各自独立。
 * 真项目等价物：服务端按 requestId 组装事件流，历史轮次在库里冻结快照。
 * 关联守卫：agent-ui.test.mjs 的重绑与续跑用例组。
 */

/**
 * workCaseChat.js · 让「实战案例」从对话输入框也能触发
 * ===============================================================
 * 为什么需要这一层：
 *   案例库原本只有「载入播放」一条入口 —— 点卡就把预录帧表塞进运行台，
 *   讲的是「这条流长什么样」。但真实用法是**用户说一句话**，Agent 顺着答。
 *   所以这里把 24 个案例（20 个实战 + 4 个公司业务场景）接进了对话链路：输入框里说同一句话（或命中触发词），
 *   回答就是那个案例的完整过程 —— 工具、状态、产物、人工确认一个都不少。
 *
 * 与服务端其它两层的分工（别混）：
 *   workCaseChat   —— 案例路由：命中案例时直接产出该案例的帧表 / 消息脚本；
 *   intents.js     —— 7 类精准意图，用 DATASETS 算演示数据；
 *   generalAnswer  —— 其余一切输入的基础应答（含 /general 前缀强制跳过前两层）。
 *   三者是「先查案例、再查精准意图、最后走基础应答」的先后关系，
 *   由 backend/agent/index.js 的 runAgent() 统一编排，本文件只负责第一层。
 *
 * 两个协议各自重绑 id，这是必须的：
 *   AG-UI：帧表里的 threadId / runId 是预录时写死的，对话里每轮都是新 run，
 *          直接复用会让「本轮 run」与事件头对不上；
 *   A2UI ：消息里的 surfaceId 同理，一次问答一个 surface，换问题必须换 id，
 *          否则第二轮的骨架会覆盖第一轮（历史轮次就不「冻结」了）。
 *
 * 注意：本文件只做「匹配 + 重绑」，不生成任何新文案 —— 案例内容仍以两份数据文件为唯一真源。
 */
import { AGUI_WORK_CASES, getAguiWorkCase } from '../data/workCases/aguiWorkCases.js'
import { A2UI_WORK_CASES, getA2uiWorkCase } from '../data/workCases/a2uiWorkCases.js'
import {
  AGUI_BUSINESS_CASES, A2UI_BUSINESS_CASES, getAguiBusinessCase, getA2uiBusinessCase,
} from '../data/businessCases.js'
import {
  AGUI_PROJECT_CASES, A2UI_PROJECT_CASES, getAguiProjectCase, getA2uiProjectCase,
} from '../data/projectCases.js'
import { isGeneralRequest } from './generalAnswer.js'
import { toAgUiUsageEntries } from '@/features/agent-ui/shared/encoder.js'

/* 路由集合 = 原实战案例 + 公司业务场景（知识库 / 问数）；
   拆成两份数组是为了让目录接口能单独下发「业务演示区」，但对话路由必须都能找到。 */
const AGUI_ROUTE_CASES = [...AGUI_WORK_CASES, ...AGUI_BUSINESS_CASES, ...AGUI_PROJECT_CASES]
const A2UI_ROUTE_CASES = [...A2UI_WORK_CASES, ...A2UI_BUSINESS_CASES, ...A2UI_PROJECT_CASES]

/** 标点与空白：匹配前统一剔掉，「报销单。」和「报销单」算同一句 */
const PUNCT = /[\s，。！？、；：,.!?;:'"“”‘’（）()【】[\]<>《》…—－-]/g

/**
 * 归一化一句话（小写 + 去标点空白）。
 * @param {string} text 原文
 * @returns {string} 归一化结果
 */
export function normalizeUtterance(text) {
  return String(text || '').toLowerCase().replace(PUNCT, '')
}

/**
 * 给一个案例打分：完全等于 userText 最高，其余按命中触发词的「长度加权」累加。
 * 之所以按长度加权：长词更具体（「支付回调」比「回调」可信），能压过泛词。
 * @param {string} input 归一化后的输入
 * @param {object} c 案例
 * @returns {number} 分数（0 表示不命中）
 */
function scoreCase(input, c) {
  const utt = normalizeUtterance(c.userText)
  if (utt && input === utt) return 1000
  let score = 0
  for (const kw of c.keywords || []) {
    const k = normalizeUtterance(kw)
    if (k && input.includes(k)) score += k.length
  }
  return score
}

/**
 * 在案例集合里挑最匹配的一个（同分取靠前的，保证结果稳定可测）。
 * @param {Array<object>} cases 案例集合
 * @param {string} input 用户输入
 * @returns {object|null} 命中的案例
 */
function pickCase(cases, input) {
  /* /general 前缀 = 明确要求看基础应答过程，别被案例关键词抢走 */
  if (isGeneralRequest(input)) return null
  const text = normalizeUtterance(input)
  if (text.length < 2) return null
  let best = null
  let bestScore = 0
  for (const c of cases) {
    const score = scoreCase(text, c)
    if (score > bestScore) {
      best = c
      bestScore = score
    }
  }
  return best
}

/**
 * 输入 → AG-UI 实战案例。
 * @param {string} input 用户输入
 * @returns {object|null} 案例
 */
export function matchAguiCase(input) {
  return pickCase(AGUI_ROUTE_CASES, input)
}

/**
 * 输入 → A2UI 实战案例。
 * @param {string} input 用户输入
 * @returns {object|null} 案例
 */
export function matchA2uiCase(input) {
  return pickCase(A2UI_ROUTE_CASES, input)
}

/**
 * 帧表重绑：只改 RUN_STARTED / RUN_FINISHED 上的 threadId 与 runId。
 * 事件对象本身按不可变数据处理，浅拷贝即可，不动原案例数据。
 * @param {Array<{at: number, event: object}>} frames 原帧表
 * @param {string} threadId 本轮会话 id
 * @param {string} runId 本轮 run id
 * @param {number} [offset] 时间轴整体后移量（续跑流接在主帧表尾部）
 * @returns {Array<{at: number, event: object}>} 新帧表
 */
function rebindFrames(frames, threadId, runId, offset = 0, usage = null) {
  return (frames || []).map((f) => {
    const e = f.event
    const event = e.type === 'RUN_STARTED' || e.type === 'RUN_FINISHED'
      ? { ...e, threadId, runId }
      : e
    /* 二期「token 用量带上会话时间线」：权威用量随 turn.finished（RUN_FINISHED）
       下发，前端归约器存进轮次状态。没配 usage 的案例不带该字段（短路轮不猜数）。
       线上字节是官方形状（数组，每 provider + model 一条）。 */
    const withUsage = event.type === 'RUN_FINISHED' && usage
      ? { ...event, usage: toAgUiUsageEntries(usage) }
      : event
    return { at: f.at + offset, event: withUsage }
  })
}

/**
 * 帧表里是否有「人工确认挂起点」。
 *
 * AG-UI 1.0：挂起以 RUN_FINISHED + outcome='interrupt' 收尾，
 * 所以这里认两种写法 —— 官方 outcome，以及历史留下的 CUSTOM hitl.interrupt。
 *
 * @param {Array} frames 帧表
 * @returns {boolean} 是否挂起
 */
export function hasInterrupt(frames) {
  return (frames || []).some((f) => {
    const e = f.event
    if (!e) return false
    if (e.type === 'CUSTOM' && e.name === 'hitl.interrupt') return true
    return e.type === 'RUN_FINISHED' && e.outcome?.type === 'interrupt'
  })
}

/**
 * 从案例的帧表里聚合出「答复正文」。
 *
 * 【为什么必须有这一步】
 * 案例的正文原本只存在于事件流里（TEXT_MESSAGE_CONTENT 的 delta 片段），
 * `answer.text` 是空的。于是三处会拿到空答复：
 *   ① 远程轮次（真后端直接回 answer，没有事件流可归约）；
 *   ② 历史回填（服务端 history 存的 answerText 来自 answer.text）；
 *   ③ 任何按 answer.text 取正文的消费方。
 * 表现就是「案例点了没反应 / 历史里是一条空记录」。
 *
 * 所以这里把 delta 按 messageId 拼起来，让 answer 与帧表**说的是同一件事**。
 *
 * @param {Array<{at: number, event: object}>} frames 帧表
 * @returns {Array<string>} 答复正文分段（按到达顺序）
 */
export function extractCaseText(frames) {
  const chunks = new Map()
  for (const f of frames || []) {
    const e = f?.event
    if (!e) continue
    if (e.type === 'TEXT_MESSAGE_CONTENT' && e.delta) {
      const key = e.messageId || '__default__'
      chunks.set(key, (chunks.get(key) || '') + e.delta)
    } else if (e.type === 'TEXT_MESSAGE_CHUNK' && e.content) {
      const key = e.messageId || '__default__'
      chunks.set(key, (chunks.get(key) || '') + e.content)
    }
  }
  return [...chunks.values()].map((s) => s.trim()).filter(Boolean)
}

/**
 * 案例 → 一轮对话（AG-UI 事件流）。
 * @param {object} c 案例
 * @param {object} [options] { threadId, runId }
 * @returns {{answer: object, frames: Array, hitl: boolean}} 轮次数据
 */
export function buildAguiCaseTurn(c, options = {}) {
  const threadId = options.threadId || 'thr_unknown'
  const runId = options.runId || `run_${c.id}`
  return {
    /* answer 填「对话界面要显示的那几个字段」。
       text 必须在这里补齐（从帧表聚合）—— 它是远程轮次与历史回填唯一的正文来源。 */
    answer: {
      intent: { id: c.id, zh: c.zh },
      caseId: c.id,
      caseGroup: c.group,
      endpoint: c.endpoint,
      text: extractCaseText(c.frames),
    },
    frames: rebindFrames(c.frames, threadId, runId, 0, c.usage || null),
    hitl: hasInterrupt(c.frames),
  }
}

/**
 * 人工确认之后的续跑帧表（批准走 resume，驳回走 reject，两条流互不影响）。
 *
 * 第一个参数**既接受案例 id 也接受案例对象**：调用方（useAgUiChat）手里通常只有
 * `turn.caseId`，如果这里只认对象，传字符串会静默返回空数组 —— 表现是
 * 「点了批准、卡片变成已处理，但助手不再说话」，这种错不报错只装死，最难查。
 *
 * @param {string|object} c 案例 id 或案例对象
 * @param {'approve'|'reject'} decision 决策
 * @param {object} [options] { threadId, runId, offset }
 * @returns {Array} 帧表（没配续跑流时返回空数组）
 */
export function continueAguiCaseTurn(c, decision, options = {}) {
  const item = typeof c === 'string' ? findAguiCase(c) : c
  if (!item) return []
  const src = decision === 'reject' ? item.reject : item.resume
  if (!Array.isArray(src) || src.length === 0) return []
  return rebindFrames(src, options.threadId || 'thr_unknown', options.runId || `run_${item.id}_${decision}`, options.offset || 0)
}

/**
 * 深度遍历，把指定键名的字符串值换成新值（用于重绑 surfaceId）。
 * @param {any} node 节点
 * @param {string} key 键名
 * @param {Function} map 取值映射
 * @returns {any} 新节点
 */
function remapKey(node, key, map) {
  if (Array.isArray(node)) return node.map((n) => remapKey(n, key, map))
  if (node && typeof node === 'object') {
    const out = {}
    for (const [k, v] of Object.entries(node)) {
      out[k] = k === key && typeof v === 'string' ? map(v) : remapKey(v, key, map)
    }
    return out
  }
  return node
}

/**
 * 案例 → 一轮对话（A2UI 消息脚本）。
 * @param {object} c 案例
 * @param {object} [options] { surfaceId }
 * @returns {{answer: object, messages: Array}} 轮次数据
 */
export function buildA2uiCaseTurn(c, options = {}) {
  const surfaceId = options.surfaceId || `chat_${c.id}`
  return {
    answer: {
      intent: { id: c.id, zh: c.zh },
      caseId: c.id,
      caseGroup: c.group,
      /* 与 AG-UI 同理：answer.text 必须有 —— 远程轮次与历史回填靠它拿正文 */
      text: extractCaseTextFromMessages(c.messages),
    },
    /* 每个案例原本写死一个 surfaceId，换成本轮自己的，历史轮次才不会互相覆盖 */
    messages: remapKey(c.messages, 'surfaceId', () => surfaceId),
  }
}

/**
 * 从 A2UI 界面消息里聚合出「答复正文」。
 *
 * A2UI 的正文有两种落法，都要认：
 *   ① 文本类消息的 payload.text；
 *   ② dataModelUpdate.contents[].valueMap[].valueString（表单/摘要类组件的正文在这儿）。
 *
 * @param {Array<object>} messages 界面消息数组 [{ msg }]
 * @returns {Array<string>} 答复正文分段
 */
export function extractCaseTextFromMessages(messages) {
  const out = []
  for (const item of messages || []) {
    const msg = item?.msg || item || {}
    /* ① 文本类消息 */
    const payload = msg.payload || msg.data || {}
    if (typeof payload.text === 'string' && payload.text.trim()) {
      out.push(payload.text.trim())
      continue
    }
    /* ② dataModelUpdate 里的正文（表单摘要 / 说明） */
    const contents = msg.dataModelUpdate?.contents
    if (Array.isArray(contents)) {
      for (const entry of contents) {
        const values = Array.isArray(entry?.valueMap) ? entry.valueMap : []
        const text = values
          .map((v) => v?.valueString)
          .filter((s) => typeof s === 'string' && s.trim())
          .join('\n')
        if (text.trim()) out.push(text.trim())
      }
    }
  }
  return out
}

/**
 * 用户点了界面上的按钮 → 该案例是否有对应的增量回复。
 *
 * ⚠️ 这里必须一起重绑 surfaceId：`replies` 里写的是案例原始的 `surfaceId`（如 'expense'），
 * 而这一轮渲染用的 surface 已经被换成 `chat_N`。不重绑的话增量消息会打到一个
 * 不存在的 surface 上，归约器会静默丢弃 —— 表现就是「点了按钮没反应」，极难查。
 *
 * @param {string} caseId 案例 id
 * @param {string} actionName 动作名（Button.action.name）
 * @param {string} [surfaceId] 本轮 surfaceId（传了才重绑）
 * @returns {Array} 增量消息（没有则空数组）
 */
export function continueA2uiCase(caseId, actionName, surfaceId) {
  const c = getA2uiBusinessCase(caseId) || getA2uiWorkCase(caseId) || getA2uiProjectCase(caseId)
  if (!c || !c.replies) return []
  const list = c.replies[actionName]
  if (!Array.isArray(list) || list.length === 0) return []
  if (!surfaceId) return list
  return remapKey(list, 'surfaceId', () => surfaceId)
}

/**
 * 按 id 取 AG-UI 案例（转出，省得调用方再 import 一份数据文件）。
 * @param {string} id 案例 id
 * @returns {object|undefined} 案例
 */
export function findAguiCase(id) {
  return getAguiBusinessCase(id) || getAguiWorkCase(id) || getAguiProjectCase(id)
}
