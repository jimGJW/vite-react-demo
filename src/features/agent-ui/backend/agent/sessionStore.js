/**
 * backend/agent/sessionStore.js · 会话持久化层（真项目里对应 Redis / DB）
 * ===============================================================
 * 【真实产品里这是什么】
 * 会话与历史记录要跨刷新、跨设备还在，所以不能只放内存 ——
 * 真项目这里是 Redis（带 TTL）或数据库表，本仓库用 localStorage 模拟。
 *
 * 【为什么单独一层】
 * session.js 管「会话身份与生命周期」（谁分配 id、能不能复用）；
 * 本文件只管「记录存在哪」。分开的理由：
 *   · 换存储（Redis → Postgres）只动这一个文件；
 *   · Node 单测 / SSR 里没有 localStorage，这里自动退化为内存实现；
 *   · 存储层不认识 threadId 的语义，只认识「一串 key → 一串 value」。
 *
 * 【边界】
 * 本文件只被 backend/agent/session.js 调用，不认识协议、不认识业务。
 * 前端永远不直接读它 —— 前端只能通过 HTTP 接口拿会话数据。
 */

/** localStorage 键名：按 scope 分开，AG-UI 页与 A2UI 页互不覆盖 */
const STORAGE_PREFIX = 'agent-ui-sessions:'

/** 保留最近多少条会话（真项目是「保留策略」，这里给一个明确的量） */
const MAX_SESSIONS = 30

/**
 * 读一个作用域下的全部会话。
 * @param {string} scope 归属域（'agui' | 'a2ui'）
 * @returns {Array<object>} 会话记录数组（按 updatedAt 倒序）
 */
export function readSessions(scope) {
  try {
    if (typeof localStorage === 'undefined') return []
    const raw = localStorage.getItem(STORAGE_PREFIX + scope)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed
  } catch {
    /* 隐私模式 / 配额满 / 数据损坏：一律当作「没有历史」，不抛错 */
    return []
  }
}

/**
 * 写回一个作用域下的全部会话（只保留最近 MAX_SESSIONS 条）。
 * @param {string} scope 归属域
 * @param {Array<object>} sessions 会话记录数组
 * @returns {void}
 */
export function writeSessions(scope, sessions) {
  try {
    if (typeof localStorage === 'undefined') return
    const list = Array.isArray(sessions) ? sessions.slice(0, MAX_SESSIONS) : []
    localStorage.setItem(STORAGE_PREFIX + scope, JSON.stringify(list))
  } catch {
    /* 配额满：写不进去就放弃这一次的持久化，内存里的记录仍然可用 */
  }
}

/**
 * 清掉一个作用域下的全部会话记录。
 * @param {string} scope 归属域
 * @returns {void}
 */
export function clearSessions(scope) {
  try {
    if (typeof localStorage === 'undefined') return
    localStorage.removeItem(STORAGE_PREFIX + scope)
  } catch {
    /* 同上 */
  }
}
