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
 *
 * 【三种下发方式，本仓库同时实现】
 *   ① 申请式：POST mock://agent/session → { threadId }（前端主动开一段对话）
 *   ② 隐式式：请求不带 threadId → 服务端当场分配，并在响应里回传（前端照单全收）
 *   ③ 事件式：AG-UI 的 RUN_STARTED 帧里本来就带 threadId（协议自带）
 *
 * 【为什么 id 必须由后端发】
 * 前端自己造 id 会有三个问题：多标签页撞车、刷新后接不上、客户端能伪造别人的会话。
 * 所以前端只做一件事：拿到 id 原样带回来；id 是什么、还对不对，由服务端说了算。
 */

/** 会话表：threadId → 会话记录（真项目里是 Redis / DB，这里是内存 Map） */
const SESSIONS = new Map()

/** 自增序号：保证同一瞬间申请的两个会话 id 也不会撞 */
let SEQ = 0

/** runId 自增序号：每轮运行一个 */
let RUN_SEQ = 0

/** surfaceId 自增序号：每个界面单元一个 */
let SURFACE_SEQ = 0

/** 会话有效期（毫秒）：真项目里是 Redis TTL，默认 30 分钟无活动即回收 */
const TTL_MS = 30 * 60 * 1000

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
 * @returns {{threadId: string, createdAt: string, scope: string, turns: number, expiresIn: number}}
 *   会话记录
 */
export function createSession(options = {}) {
  const threadId = nextThreadId()
  const session = {
    threadId,
    createdAt: new Date().toISOString(),
    scope: options.scope || 'agui',
    turns: 0,
    expiresIn: TTL_MS,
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
 * 当前会话总数（单测与调试用）。
 * @returns {number} 会话数
 */
export function sessionCount() {
  return SESSIONS.size
}

/**
 * 清空会话表（单测用）。
 * @returns {void}
 */
export function resetSessions() {
  SESSIONS.clear()
  SEQ = 0
  RUN_SEQ = 0
  SURFACE_SEQ = 0
}
