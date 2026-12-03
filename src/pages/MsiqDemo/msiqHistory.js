/**
 * MsiqDemo 会话历史存储（浏览器 localStorage，纯 JS 可 Node 单测）
 * ===============================================================
 * 【身份边界】threadId / surfaceId 仍然只由后端下发，这里只存「哪一段对话用过哪个 id」
 * 和那段对话的消息，不生成、不改写 id。后端换真实现后，这里换成 REST 调用即可。
 *
 * 【为什么按 threadId 作为键】
 * 一次问答过三个动作：申请会话 → 提问 → 回看。用后端 id 做主键，
 * 前端切回旧对话时原样带回，不会出现「本地有记录、后端不认」的错配。
 */
export const MSIQ_HISTORY_KEY = 'msiq-demo:sessions'

/** 清洗消息：只留能渲染的角色与非空正文，历史里不许带 pending 中间态 */
export function normalizeMessages(messages) {
  if (!Array.isArray(messages)) return []
  return messages
    .filter((m) => m && (m.role === 'user' || m.role === 'agent')
      && typeof m.text === 'string' && m.text.trim() && !m.pending)
    .map((m) => {
      const clean = {
        role: m.role,
        text: m.text,
        steps: Array.isArray(m.steps) ? m.steps.filter((s) => s && s.text) : [],
      }
      if (m.error && typeof m.error === 'string') clean.error = m.error
      return clean
    })
}

/** 会话标题取第一条提问的前 24 字，空会话叫「新对话」 */
export function sessionTitle(messages) {
  const first = normalizeMessages(messages).find((m) => m.role === 'user')
  if (!first) return '新对话'
  const text = first.text.replace(/\s+/g, ' ').trim()
  return text.length > 24 ? `${text.slice(0, 24)}…` : text
}

/**
 * 新增或更新一段会话（最近的排在最前）。
 * @param {Array<object>} sessions 现有会话
 * @param {object} session 后端下发的 { threadId, surfaceId }
 * @param {Array<object>} messages 该会话的消息
 * @param {string} [now] ISO 时间，测试可固定
 * @returns {Array<object>} 新数组（不改入参）
 */
export function upsertSession(sessions, session, messages, now) {
  const threadId = String(session?.threadId || '')
  if (!threadId) return Array.isArray(sessions) ? sessions : []
  const clean = normalizeMessages(messages)
  const item = {
    threadId,
    surfaceId: session?.surfaceId || '',
    title: sessionTitle(clean),
    updatedAt: now || new Date().toISOString(),
    messages: clean,
  }
  const rest = (Array.isArray(sessions) ? sessions : []).filter((s) => s?.threadId !== threadId)
  return [item, ...rest]
}

/** 删除一段会话（只删本地记录，不动后端会话表） */
export function removeSession(sessions, threadId) {
  return (Array.isArray(sessions) ? sessions : []).filter((s) => s?.threadId !== threadId)
}

/** 读本地会话，坏数据一律当空，不让一条脏 JSON 把页面打挂 */
export function loadSessions(storage) {
  const store = storage || (typeof localStorage !== 'undefined' ? localStorage : null)
  if (!store?.getItem) return []
  try {
    const data = JSON.parse(store.getItem(MSIQ_HISTORY_KEY) || '[]')
    if (!Array.isArray(data)) return []
    return data.filter((s) => s && typeof s.threadId === 'string' && Array.isArray(s.messages))
  } catch {
    return []
  }
}

/** 写本地会话，写失败（隐私模式 / 配额满）不能影响问答 */
export function saveSessions(sessions, storage) {
  const store = storage || (typeof localStorage !== 'undefined' ? localStorage : null)
  if (!store?.setItem) return false
  try {
    store.setItem(MSIQ_HISTORY_KEY, JSON.stringify(Array.isArray(sessions) ? sessions : []))
    return true
  } catch {
    return false
  }
}
