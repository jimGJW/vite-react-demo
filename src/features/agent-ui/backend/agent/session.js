import { readSessions, writeSessions, clearSessions } from './sessionStore.js'

/**
 * backend/agent/session.js · 会话（thread）登记簿
 * ===============================================================
 * 【真实产品里这是什么】
 * 一张「会话表」：用户开启一段对话时，服务端分配一个 threadId；
 * 之后每一轮请求都带着它回来，服务端据此把上下文串起来。
 * 真实实现通常是 Redis（带 TTL）或数据库行，例如：
 *   SET session:{threadId} '{...history}' EX 1800
 *
 * 本仓库的 mock 后端跑在浏览器进程里，所以用内存 Map 模拟：
 * 刷新页面即失效 —— 这与「真后端会话可跨刷新续接」是有意保留的差距，
 * 也正好演示了「客户端手里的 id 可能已经过期，服务端才是权威」这条规则。
 * （历史记录本身是持久化的：见 sessionStore.js，走 localStorage 落盘。）
 *
 * 【三种下发方式，本仓库同时实现】
 *   ① 申请式：POST mock://agent/session → { threadId }（前端主动开一段对话）
 *   ② 隐式式：请求不带 threadId → 服务端当场分配，并在响应里回传（前端照单全收）
 *   ③ 事件式：AG-UI 的 RUN_STARTED 帧里本来就带 threadId（协议自带）
 *
 * 【为什么 id 必须由后端发】
 * 前端自己造 id 会有三个问题：多标签页撞车、刷新后接不上、客户端能伪造别人的会话。
 * 所以前端只做一件事：拿到 id 原样带回来；id 是什么、还对不对，由服务端说了算。
 *
 * 【一段会话里都有什么】
 *   threadId  身份（服务端分配）
 *   title     会话标题（取首句用户输入的前若干字；后端生成，前端不造）
 *   turns     轮次历史（每轮的用户问句 + 助手答句 + 命中的层）
 *   scope     归属域（AG-UI 页 / A2UI 页各算各的）
 */

/** 会话表：threadId → 会话记录（真项目里是 Redis / DB，这里是内存 Map） */
const SESSIONS = new Map()

/**
 * 回合上下文表：surfaceId → 该轮的首轮 answer / 组件树。
 * 交互闭环要靠它回显「用户上一轮点的是什么、商品和价格是多少」——
 * 否则续跑时只剩动作名，回执就只能说空话。真项目里这是存在会话里的 history，
 * 这里按 surface 单独存一份，切历史界面时也互不污染。
 */
const TURN_CONTEXT = new Map()

/** 自增序号：保证同一瞬间申请的两个会话 id 也不会撞 */
let SEQ = 0

/** runId 自增序号：每轮运行一个 */
let RUN_SEQ = 0

/** surfaceId 自增序号：每个界面单元一个 */
let SURFACE_SEQ = 0

/** 会话有效期（毫秒）：真项目里是 Redis TTL，默认 30 分钟无活动即回收 */
const TTL_MS = 30 * 60 * 1000

/** 单段会话最多保留多少轮历史：真项目是「保留策略」，这里给一个明确的量 */
const MAX_TURNS = 50

/**
 * 生成一个会话 id。
 * @returns {string} threadId（形如 thr_xxxxxx）
 */
function nextThreadId() {
  SEQ += 1
  const rand = Math.random().toString(36).slice(2, 7)
  return `thr_${rand}${String(SEQ).padStart(2, '0')}`
}

/**
 * 由用户首句生成会话标题（真项目里是 LLM 摘要；这里取前若干字，够用且确定）。
 * @param {string} input 用户首句
 * @returns {string} 标题
 */
function deriveTitle(input) {
  const text = String(input || '').trim()
  if (!text) return '新对话'
  return text.length > 18 ? `${text.slice(0, 18)}…` : text
}

/**
 * 分配一个「本轮运行」id。
 *
 * AG-UI 的 RUN_STARTED 帧会带 runId —— 它是一次运行的身份，由服务端命名。
 * 前端可以提议（便于幂等），但最终以服务端分配的这个为准。
 *
 * @returns {string} runId（形如 run_12）
 */
export function nextRunId() {
  RUN_SEQ += 1
  return `run_${RUN_SEQ}`
}

/**
 * 分配一个「界面单元」id。
 *
 * A2UI 的 beginRendering 消息会带 surfaceId —— 它是一次界面实例的身份，
 * 由服务端命名（前端不能凭空指定一个界面叫什么）。
 *
 * @returns {string} surfaceId（形如 chat_7）
 */
export function nextSurfaceId() {
  SURFACE_SEQ += 1
  return `chat_${SURFACE_SEQ}`
}

/**
 * 开一个新会话。
 * @param {object} [options]
 * @param {string} [options.scope] 会话归属的页面域（'agui' | 'a2ui'）
 * @param {string} [options.title] 会话标题（不给就由后续首句推导）
 * @returns {{threadId: string, createdAt: string, scope: string, turns: number, expiresIn: number}}
 *   会话记录
 */
export function createSession(options = {}) {
  const threadId = nextThreadId()
  const session = {
    threadId,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    scope: options.scope || 'agui',
    title: options.title || '新对话',
    turns: 0,
    expiresIn: TTL_MS,
    /* 轮次历史：每一轮记「用户问了什么 / 助手答了什么 / 命中哪一层」 */
    history: [],
  }
  SESSIONS.set(threadId, session)
  return session
}

/**
 * 申请或续用一段会话：这是前端「拿到 threadId」的唯一入口。
 *
 * 客户端可以带上自己上次拿到的 id（resume）；服务端认识就复用，
 * 不认识（过期 / 刷新页面 / 别人的 id）就当场发一个新的 —— 并在响应里回传，
 * 让前端知道自己手里的 id 已经作废。
 *
 * @param {object} [options]
 * @param {string} [options.resume] 客户端想续用的 threadId
 * @param {string} [options.scope] 新建时的归属域
 * @returns {{threadId: string, created: boolean, session: object}} 申请结果
 */
export function openSession(options = {}) {
  const resume = String(options.resume || '').trim()
  const wanted = options.scope || ''
  const found = resume ? SESSIONS.get(resume) : null
  /* 「服务端认得这个 id」还不够，还得是同一个归属域：
     否则 A2UI 页拿 AG-UI 页的会话 id 来续，服务端照样复用 —— 两段对话就串了。
     归属域不符 = 当作不认识，当场发一个新的（前端会收到 created:true 并换成新的）。 */
  if (found && (!wanted || found.scope === wanted)) {
    return { threadId: found.threadId, created: false, session: found }
  }
  const session = createSession({ scope: wanted })
  return { threadId: session.threadId, created: true, session }
}

/**
 * 确认一个 threadId 能不能用；不能（或没给）就当场分配一个新的。
 *
 * 服务端永远是权威：客户端手里的 id 可能已过期，换不换由服务端决定，
 * 前端只负责把服务端返回的新 id 收下（见 useAgentThread 的 adopt 逻辑）。
 *
 * @param {string} [requested] 客户端带来的 threadId
 * @param {object} [options]
 * @param {string} [options.scope] 新建时的归属域
 * @returns {{threadId: string, created: boolean, session: object}} 确认结果
 */
export function ensureThread(requested, options = {}) {
  const text = String(requested || '').trim()
  const wanted = options.scope || ''
  const found = text ? SESSIONS.get(text) : null
  /* 同 openSession：认得 id 还要归属域对得上，否则换新 */
  if (found && (!wanted || found.scope === wanted)) {
    found.turns += 1
    return { threadId: found.threadId, created: false, session: found }
  }
  const session = createSession({ scope: wanted })
  session.turns = 1
  return { threadId: session.threadId, created: true, session }
}

/**
 * 查一段会话。
 * @param {string} threadId 会话 id
 * @returns {object|null} 会话记录（不存在则 null）
 */
export function getSession(threadId) {
  return SESSIONS.get(String(threadId || '').trim()) || null
}

/**
 * 记一轮对话到会话历史（真项目里这条历史存在 DB 的 message 表）。
 *
 * 记什么：用户问了什么、助手答了什么、命中哪一层、走了哪个案例。
 * 这三样是「回看历史」与「承接上下文」都需要的最小集。
 *
 * 【为什么还要存正文（11/25 补）】
 * 只存 `answer` 的第一段摘要，回看历史时只能看到一句话 ——
 * 切回一段历史会话，消息区几乎等于空的，看不出当时聊了什么。
 * 所以额外存：
 *   · `answerText` —— 完整的正文分段（回填气泡用）；
 *   · `tool` / `artifacts` —— 这一轮调了哪些工具、给了什么产物（回填卡片用）；
 *   · `surface` —— A2UI 那轮生成的界面摘要（回填界面用）。
 *
 * 真项目里这些都在 message 表的 payload 字段里，本仓库压缩成几个字段。
 *
 * @param {string} threadId 会话 id
 * @param {object} entry { question, answer, answerText, layer, caseId, intent, tool, artifacts, surface }
 * @returns {object|null} 更新后的会话记录
 */
export function appendTurn(threadId, entry = {}) {
  const session = getSession(threadId)
  if (!session) return null
  const question = String(entry.question || '').trim()
  /* 首句决定会话标题：真项目是 LLM 摘要，这里取前若干字 */
  if (session.history.length === 0 && question) {
    session.title = deriveTitle(question)
  }
  session.history.push({
    question,
    answer: String(entry.answer || '').trim(),
    /* 完整正文：回填气泡时用（摘要只有第一段） */
    answerText: Array.isArray(entry.answerText)
      ? entry.answerText.map((t) => String(t || '')).filter(Boolean)
      : [],
    layer: entry.layer || null,
    caseId: entry.caseId || null,
    intent: entry.intent || null,
    /* 这一轮的技术痕迹：工具调用 / 产物 / 生成的界面 */
    tool: entry.tool || null,
    artifacts: Array.isArray(entry.artifacts) ? entry.artifacts : [],
    surface: entry.surface || null,
    /* HITL 续跑那一轮：用户点了什么（回看历史时能认出是哪个按钮） */
    decision: entry.decision || null,
    at: new Date().toISOString(),
  })
  /* 只保留最近若干轮，避免长会话把存储撑爆（真项目是分页 + 归档） */
  if (session.history.length > MAX_TURNS) {
    session.history = session.history.slice(-MAX_TURNS)
  }
  session.updatedAt = new Date().toISOString()
  return session
}

/**
 * 时间分组与时间标签。
 *
 * 【为什么放在后端】
 * 「今天 / 昨天 / 更早」是**时间语义**：跨时区时「今天」的边界由服务端所在时区决定，
 * 前端拿不准就该让服务端给答案；而且前端渲染期调 Date.now() 会踩纯度规则。
 * 所以这里算好 bucket 与 timeLabel 一起下发，前端只负责按 key 分组渲染。
 *
 * @param {string|null} iso 会话更新时间（ISO 字符串）
 * @param {Date} now 参考当前时间
 * @returns {{bucket: string, timeLabel: string}} 分组键与时间标签
 */
export function describeSessionTime(iso, now = new Date()) {
  const date = iso ? new Date(iso) : null
  if (!date || Number.isNaN(date.getTime())) {
    return { bucket: 'earlier', timeLabel: '' }
  }
  /* 跨天判定：用「自然日的零点」比较，而不是 24 小时窗口 */
  const dayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()
  const itemStart = new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime()
  const diffDays = Math.round((dayStart - itemStart) / 86400000)
  const hh = String(date.getHours()).padStart(2, '0')
  const mm = String(date.getMinutes()).padStart(2, '0')
  if (diffDays <= 0) return { bucket: 'today', timeLabel: `${hh}:${mm}` }
  if (diffDays === 1) return { bucket: 'yesterday', timeLabel: `昨天 ${hh}:${mm}` }
  const mo = String(date.getMonth() + 1).padStart(2, '0')
  const dd = String(date.getDate()).padStart(2, '0')
  return { bucket: 'earlier', timeLabel: `${mo}-${dd} ${hh}:${mm}` }
}

/**
 * 列出某个归属域下的全部会话（最近更新的在前）。
 *
 * 内存里的是「活着的」会话；落盘的是「历史记录」。
 * 两者合并去重：刷新页面后内存表空了，但历史还在 —— 这正是真实产品的体验。
 *
 * @param {string} scope 归属域（'agui' | 'a2ui'）
 * @returns {Array<object>} 会话摘要 [{ threadId, title, scope, updatedAt, turns, messageCount, bucket, timeLabel }]
 */
export function listSessions(scope) {
  const wanted = scope || 'agui'
  const merged = new Map()
  /* 落盘的历史（可能比内存旧，但保存了完整轮次） */
  for (const item of readSessions(wanted)) {
    if (item && item.threadId) merged.set(item.threadId, { ...item, history: item.history || [] })
  }
  /* 内存里的活会话（最新，优先覆盖） */
  for (const session of SESSIONS.values()) {
    if (session.scope !== wanted) continue
    merged.set(session.threadId, { ...session })
  }
  const list = [...merged.values()]
  const now = new Date()
  /* 摘要里不带完整历史：列表接口只给「够渲染侧栏」的信息 */
  return list
    .map((s) => {
      const updatedAt = s.updatedAt || s.createdAt || null
      return {
        threadId: s.threadId,
        title: s.title || '新对话',
        scope: s.scope || wanted,
        createdAt: s.createdAt || null,
        updatedAt,
        turns: Number(s.turns) || 0,
        messageCount: Array.isArray(s.history) ? s.history.length : 0,
        preview: Array.isArray(s.history) && s.history.length
          ? String(s.history[s.history.length - 1].question || '').slice(0, 40)
          : '',
        /* 时间语义由服务端算好下发：bucket 决定侧栏分组，timeLabel 直接显示 */
        ...describeSessionTime(updatedAt, now),
      }
    })
    .sort((a, b) => String(b.updatedAt || '').localeCompare(String(a.updatedAt || '')))
}

/**
 * 取一段会话的完整历史（真项目里是「按 threadId 查 message 表」）。
 * @param {string} threadId 会话 id
 * @returns {object|null} { threadId, title, scope, history: [...] }
 */
export function getSessionHistory(threadId) {
  const key = String(threadId || '').trim()
  const live = SESSIONS.get(key)
  if (live) {
    return {
      threadId: live.threadId,
      title: live.title || '新对话',
      scope: live.scope,
      history: Array.isArray(live.history) ? live.history : [],
    }
  }
  /* 内存里没有就查落盘的历史：刷新页面后仍能回看当时聊了什么 */
  for (const scope of ['agui', 'a2ui']) {
    for (const item of readSessions(scope)) {
      if (item?.threadId === key) {
        return {
          threadId: key,
          title: item.title || '新对话',
          scope: item.scope || scope,
          history: Array.isArray(item.history) ? item.history : [],
        }
      }
    }
  }
  return null
}

/**
 * 重命名一段会话。
 * @param {string} threadId 会话 id
 * @param {string} title 新标题
 * @returns {object|null} 更新后的会话摘要
 */
export function renameSession(threadId, title) {
  const session = getSession(threadId)
  const next = String(title || '').trim().slice(0, 40)
  if (!next) return null
  if (session) {
    session.title = next
    session.updatedAt = new Date().toISOString()
  }
  /* 落盘的那份也要改：改名是「服务端改的」，前端只发请求 */
  for (const scope of ['agui', 'a2ui']) {
    const list = readSessions(scope)
    const hit = list.find((item) => item?.threadId === session?.threadId || item?.threadId === threadId)
    if (hit) {
      hit.title = next
      hit.updatedAt = new Date().toISOString()
      writeSessions(scope, list)
      break
    }
  }
  if (session) return { threadId: session.threadId, title: session.title }
  return { threadId: String(threadId || '').trim(), title: next }
}

/**
 * 删除一段会话（真项目里是「删会话 + 删它的消息」）。
 * @param {string} threadId 会话 id
 * @returns {boolean} 是否删掉了
 */
export function deleteSession(threadId) {
  const key = String(threadId || '').trim()
  const existed = SESSIONS.delete(key)
  for (const scope of ['agui', 'a2ui']) {
    const list = readSessions(scope)
    const next = list.filter((item) => item?.threadId !== key)
    if (next.length !== list.length) {
      writeSessions(scope, next)
      return true
    }
  }
  return existed
}

/**
 * 把某个归属域下的会话落盘（真项目里是写 DB / Redis）。
 * @param {string} scope 归属域
 * @returns {void}
 */
export function persistSessions(scope) {
  const wanted = scope || 'agui'
  const list = []
  for (const session of SESSIONS.values()) {
    if (session.scope !== wanted) continue
    list.push({
      threadId: session.threadId,
      title: session.title,
      scope: session.scope,
      createdAt: session.createdAt,
      updatedAt: session.updatedAt,
      turns: session.turns,
      history: session.history || [],
    })
  }
  /* 与已有历史合并（同 id 以内存为准），避免把之前存下来的会话覆盖没了 */
  const merged = new Map()
  for (const item of readSessions(wanted)) {
    if (item?.threadId) merged.set(item.threadId, item)
  }
  for (const item of list) merged.set(item.threadId, item)
  writeSessions(wanted, [...merged.values()].sort(
    (a, b) => String(b.updatedAt || '').localeCompare(String(a.updatedAt || '')),
  ))
}

/**
 * 当前会话总数（单测与调试用）。
 * @returns {number} 会话数
 */
export function sessionCount() {
  return SESSIONS.size
}

/**
 * 登记一轮对话的上下文（首轮 answer / 组件树），供交互闭环回显。
 * @param {object} entry { surfaceId, threadId, answer, messages, frames, layer, caseId }
 * @returns {void}
 */
export function recordTurnContext(entry = {}) {
  if (!entry.surfaceId) return
  TURN_CONTEXT.set(String(entry.surfaceId), { ...entry })
}

/**
 * 取一轮对话的上下文。
 * @param {string} surfaceId 界面单元 id
 * @returns {object|null} 上下文
 */
export function getTurnContext(surfaceId) {
  return TURN_CONTEXT.get(String(surfaceId || '')) || null
}

/**
 * 清空会话表（单测用）。
 * @returns {void}
 */
export function resetSessions() {
  SESSIONS.clear()
  TURN_CONTEXT.clear()
  SEQ = 0
  RUN_SEQ = 0
  SURFACE_SEQ = 0
  /* 落盘的历史也要清：否则单测之间会互相污染（浏览器里尤其明显） */
  clearSessions('agui')
  clearSessions('a2ui')
}
