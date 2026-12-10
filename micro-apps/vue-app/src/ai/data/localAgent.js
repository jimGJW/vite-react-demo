/**
 * localAgent.js · Vue 子应用本地 Agent（等价 React 的 POST /api/agent/run）
 * ===============================================================
 * Vue 子应用独立部署没有后端，案例页的对话闭环需要一个「本地回答层」。
 * 这里实现与 React 后端一致的三层路由：
 *   ① 实战案例 / 业务场景：按 keywords 命中，直接返回该案例的消息表 / 帧表；
 *   ② 协议脚本：命中内置 5 个场景的 userText / 关键词；
 *   ③ 基础应答：任意输入都有回答，返回一份 doc 界面（A2UI）或文本事件（AG-UI）。
 *
 * 【边界】这里只做「路由 + 取已有数据」，不写业务数字、不编造案例文案。
 * 所有消息 / 事件 / 文案都来自 data/ 下的真源文件（与 React 后端同源）。
 */
import { getCatalog } from './agentCatalog.js'
import { REVENUE_DATASET } from './workCases/datasets.js'
import { analyzePair } from './datasets.js'

const sum = (arr) => arr.reduce((a, b) => a + b, 0)
const round1 = (n) => Math.round(n * 10) / 10

/* 本地 Agent 就是这台「假后端」，id 必须由它生成，前端组件不许自造。
   时间戳只在模块加载时取一次，同一毫秒连问两次也靠单调序号区分 run/message。 */
const LOCAL_EPOCH = Date.now()
let localSeq = 0
const nextLocalId = (prefix) => `${prefix}_${LOCAL_EPOCH}_${(localSeq += 1).toString(36)}`

/** 用数据集算一句话营收结论，数字只来自数据集真源 */
function revenueAnswer() {
  const [cur, prev] = REVENUE_DATASET.series
  const total = round1(sum(cur.data))
  const prevTotal = round1(sum(prev.data))
  const stats = analyzePair(REVENUE_DATASET)
  return `本周期${REVENUE_DATASET.zh}合计 ${total}${REVENUE_DATASET.unit}，上期 ${prevTotal}${REVENUE_DATASET.unit}，环比 ${stats.changeRate > 0 ? '+' : ''}${stats.changeRate}%。其中${stats.rows[0].name}贡献 ${stats.rows[0].value}${REVENUE_DATASET.unit}。`
}

/** 命中关键词：优先完整句，其次关键字 */
function matchByKeywords(input, item) {
  const text = String(input || '').trim()
  if (!text) return false
  if (item.userText && (text === item.userText || item.userText.includes(text) && text.length >= 6)) return true
  return (item.keywords || []).some((k) => text.includes(String(k)))
}

/**
 * 在案例表里找命中的案例：先业务场景，再实战案例，最后原语案例。
 * @param {object} catalog scope 目录
 * @param {string} input 用户输入
 * @returns {object|null} 命中的案例（带来源标记）
 */
function matchCase(catalog, input) {
  const groups = [
    ['business', catalog.businessCases || []],
    ['work', catalog.workCases || []],
    ['primitive', catalog.primitiveCases || []],
  ]
  for (const [source, list] of groups) {
    const hit = list.find((item) => matchByKeywords(input, item))
    if (hit) return { ...hit, source }
  }
  return null
}

/** 用本地脚本构造 A2UI 基础应答界面（不写死业务数字） */
function fallbackA2uiMessages(question) {
  const stats = analyzePair(REVENUE_DATASET)
  return [
    { msg: { beginRendering: { surfaceId: 'fallback', root: 'root' } } },
    {
      msg: {
        surfaceUpdate: {
          surfaceId: 'fallback',
          components: [
            { id: 'root', component: { Column: { children: { explicitList: ['h', 'q', 'div', 'body', 'foot'] }, gap: 10 } } },
            { id: 'h', component: { Text: { text: { literalString: '本地基础应答' }, usageHint: 'h2' } } },
            { id: 'q', component: { Text: { text: { literalString: `你问的是：${question}` }, usageHint: 'body' } } },
            { id: 'div', component: { Divider: {} } },
            { id: 'body', component: { Markdown: { text: { literalString: `这是一块**基础应答界面**。\n\n- 数据集：${REVENUE_DATASET.zh}\n- 本周期合计：${stats.total}${REVENUE_DATASET.unit}\n- 环比：${stats.changeRate}%\n\n想看具体业务界面，点上方案例卡换一个问句。` } } } },
            { id: 'foot', component: { Text: { text: { literalString: '数据来源：本地数据集真源' }, usageHint: 'caption' } } },
          ],
        },
      },
    },
  ]
}

/** 用本地事实构造 AG-UI 基础应答事件（合法类型 + 扁平字段） */
function fallbackAguiEvents(question) {
  const runId = nextLocalId('run')
  const mid = nextLocalId('msg')
  const text = `你问的是「${question}」。这是一条本地基础应答：前端把问题送到本地 Agent，Agent 用数据集真源算出结论，再以 AG-UI 事件逐条回传。${revenueAnswer()}`
  const chunks = text.match(/[\s\S]{1,16}/g) || [text]
  return [
    { type: 'RUN_STARTED', threadId: 'thr_local', runId },
    { type: 'STEP_STARTED', stepName: '理解问题' },
    { type: 'STEP_FINISHED', stepName: '理解问题' },
    { type: 'TEXT_MESSAGE_START', messageId: mid, role: 'assistant' },
    ...chunks.map((delta) => ({ type: 'TEXT_MESSAGE_CONTENT', messageId: mid, delta })),
    { type: 'TEXT_MESSAGE_END', messageId: mid },
    { type: 'STATE_SNAPSHOT', snapshot: { lastQuestion: question, source: 'local-agent' } },
    /* 与 React encoder 同口径：收尾帧带同一个 threadId / runId，归约器才能对上号 */
    { type: 'RUN_FINISHED', threadId: 'thr_local', runId },
  ]
}

/**
 * 提问：返回与 React /api/agent/run 同形的回合对象。
 * @param {string} input 用户输入
 * @param {string} scope 'a2ui' | 'agui'
 * @returns {object} { ok, data: { answer, messages|frames, caseId, layer, followups } }
 */
export function askAgent(input, scope) {
  const question = String(input || '').trim()
  const catalog = getCatalog(scope)
  if (!question) return { ok: false, error: '请输入问题' }

  /* 强制基础应答前缀：与 React 的 isGeneralRequest 一致 */
  if (question.startsWith('/general')) {
    return {
      ok: true,
      data: scope === 'a2ui'
        ? { answer: { text: '基础应答' }, messages: fallbackA2uiMessages(question.slice(8).trim() || question), layer: 'general', followups: [] }
        : { answer: { text: revenueAnswer() }, frames: fallbackAguiEvents(question), layer: 'general', followups: [] },
    }
  }

  const hit = matchCase(catalog, question)
  if (hit) {
    const data = {
      caseId: hit.id,
      layer: hit.source,
      answer: { text: hit.zh, intent: { zh: hit.group || hit.sceneLabel || '实战案例' } },
      followups: (hit.capability || []).map((cap) => ({ name: cap, label: cap })),
    }
    if (scope === 'a2ui') {
      data.messages = (hit.messages || []).map((f) => ({ msg: f.msg }))
      if (hit.replies) data.followups = Object.keys(hit.replies).map((name) => ({ name, label: name }))
    } else {
      data.frames = (hit.frames || []).map((f) => f.event || f)
    }
    return { ok: true, data }
  }

  /* 脚本层：命中内置 5 个协议的示例问句 */
  const scenario = (catalog.scenarios || []).find((s) => (
    question === s.userText || (s.userText.includes(question) && question.length >= 5)
    || (s.keywords || []).some((k) => question.includes(k))
  ))
  if (scenario) {
    const data = {
      caseId: scenario.id,
      layer: 'scenario',
      answer: { text: scenario.zh, intent: { zh: '协议脚本' } },
      followups: [],
    }
    if (scope === 'a2ui') data.messages = (scenario.messages || []).map((f) => ({ msg: f.msg }))
    else data.frames = (scenario.frames || []).map((f) => f.event || f)
    return { ok: true, data }
  }

  /* 基础应答：任意输入都有结果，不返回空界面 */
  if (scope === 'a2ui') {
    return {
      ok: true,
      data: {
        answer: { text: '本地基础应答', intent: { zh: '基础应答' } },
        messages: fallbackA2uiMessages(question),
        layer: 'general',
        followups: [],
      },
    }
  }
  return {
    ok: true,
    data: {
      answer: { text: revenueAnswer(), intent: { zh: '基础应答' } },
      frames: fallbackAguiEvents(question),
      layer: 'general',
      followups: [],
    },
  }
}

/**
 * 动作回执：A2UI 按钮动作 → 该案例预录的增量消息。
 * @param {string} caseId 案例 id
 * @param {string} name 动作名
 * @param {string} scope scope
 * @returns {object} { ok, data: { messages } }
 */
/** 表单控件类型（终态时一并置灰） */
const LOCK_INPUT_TYPES = ['TextField', 'CheckBox', 'Slider', 'MultipleChoice', 'DateTimeInput']

/**
 * 动作名 → 类别（与主应用闭环引擎同构：规则只在「后端」，前端不认识这些词）。
 * 这里只关心「是不是终态动作」。
 * @param {string} name 动作名
 * @returns {string} submit / cancel / ack
 */
function classifyAction(name) {
  const v = String(name || '')
  if (/(^|_)(cancel|reject|discard|abandon)(_|$)|取消|驳回|放弃/i.test(v)) return 'cancel'
  if (/(^|_)(submit|confirm|approve|place_order|pay|send|publish|order)(_|$)|下单|提交|确认|批准|发送|发布/i.test(v)) return 'submit'
  return 'ack'
}

/**
 * 终态锁定补丁：提交 / 取消之后按钮置灰、表单只读。
 * 不这么做的话，回执卡出来了但「提交订单」还能再点 —— 不符合真实产品。
 * @param {object} hit 命中的案例 / 场景
 * @param {Array} messages 预录增量
 * @param {string} kind 动作类别
 * @param {string} actionName 被点的动作名
 * @returns {Array<{id: string, component: object}>} 组件补丁
 */
function buildLockPatch(hit, messages, kind, actionName) {
  if (kind !== 'submit' && kind !== 'cancel') return []
  const comps = new Map()
  for (const f of [...(hit?.messages || []), ...(messages || [])]) {
    const su = f?.msg?.surfaceUpdate || f?.surfaceUpdate
    for (const c of su?.components || []) if (c?.id && c?.component) comps.set(c.id, c.component)
  }
  const out = []
  for (const [id, comp] of comps) {
    const type = Object.keys(comp)[0]
    const props = { ...(comp[type] || {}) }
    if (type === 'Button') {
      const next = { ...props, disabled: true }
      if (props.action?.name === actionName) {
        next.label = { literalString: kind === 'submit' ? '已提交' : '已取消' }
        next.variant = 'secondary'
      }
      out.push({ id, component: { [type]: next } })
    } else if (LOCK_INPUT_TYPES.includes(type)) {
      out.push({ id, component: { [type]: { ...props, disabled: true } } })
    }
  }
  return out
}

/** 从预录增量里取 surfaceId（场景的界面 id 是固定的） */
function pickSurfaceId(messages) {
  for (const f of messages || []) {
    const msg = f?.msg || f || {}
    const sid = msg.surfaceUpdate?.surfaceId
      || msg.dataModelUpdate?.surfaceId
      || msg.updateDataModel?.surfaceId
      || msg.beginRendering?.surfaceId
      || msg.updateComponents?.surfaceId
    if (sid) return sid
  }
  return ''
}

/**
 * 动作回执：A2UI 按钮动作 → 该案例预录的增量消息（终态动作再补一条只读锁定）。
 * @param {string} caseId 案例 id
 * @param {string} name 动作名
 * @param {string} scope scope
 * @returns {object} { ok, data: { messages } }
 */
export function resumeAgent(caseId, name, scope) {
  const hit = findCaseLocal(scope, caseId)
  const reply = hit?.replies?.[name]
  if (!reply) return { ok: false, error: '这次动作没有生成回执，请重试' }
  const messages = (Array.isArray(reply) ? reply : [reply]).map((f) => ({ msg: f.msg || f }))
  const kind = classifyAction(name)
  const lock = buildLockPatch(hit, messages, kind, name)
  const sid = pickSurfaceId(messages)
  if (lock.length && sid) {
    messages.push({
      note: '终态锁定：按钮置灰并改成完成态文案，表单控件只读',
      msg: { surfaceUpdate: { surfaceId: sid, components: lock } },
    })
  }
  return { ok: true, data: { messages, action: kind } }
}

/** AG-UI 决策回执：人工确认 approve/reject → 对应续跑帧表 */
export function resolveAgent(caseId, decision, scope) {
  const hit = findCaseLocal(scope, caseId)
  const frames = hit?.[decision]
  if (!frames) return { ok: false, error: '这段会话没有对应的续跑脚本' }
  return { ok: true, data: { frames: frames.map((f) => f.event || f) } }
}

function findCaseLocal(scope, id) {
  const catalog = getCatalog(scope)
  /* 逐组 find：动作回执是高频调用，别为一次查找复制四份案例数组 */
  for (const list of [catalog.businessCases, catalog.workCases, catalog.primitiveCases, catalog.scenarios]) {
    const hit = (list || []).find((item) => item.id === id)
    if (hit) return hit
  }
  return null
}
