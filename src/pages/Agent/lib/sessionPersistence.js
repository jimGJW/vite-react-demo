/**
 * sessionPersistence —— Agent 控制台会话持久化与跳页标记
 * ===============================================================
 * 移植自 hc-apm-mobile-old 的两块能力（YHAAO-30262）：
 *
 * 1. 重挂上下文恢复（session-store 重挂机制）：
 *    Agent 页在 SPA 路由间跳转时会被卸载，组件内的执行历史/输入内容全部丢失。
 *    这里用 sessionStorage 把 { history, mode } 落盘 —— sessionStorage 在同一标签页的
 *    SPA 路由跳转间存活、关标签即清，正好匹配「跳走了再回来」的语义；
 *    重挂时读回并恢复，不再表现为「执行完跳走，回来 Agent 全空白」。
 *
 * 2. 跳页标记（agent-return 标记）：
 *    Agent 用 navigate 动作把用户带到其它页面时记一个标记（只记一次、消费即清）。
 *    用户回到 /agent 时 consume 一下：命中则提示「已从跳转页返回，上下文已恢复」。
 *    用户自己点进 Agent 页时标记是空的，不会平白无故弹提示。
 */

const SESSION_KEY = 'agent-console-session'
const JUMP_MARK_KEY = 'agent-console-jump-mark'

/* ---------------------------------------------------------------- 会话持久化 */

/**
 * 保存控制台会话（history / mode / 输入框内容）。
 * @param {{history?: Array, mode?: string, inputValue?: string}} data
 */
export function saveAgentSession(data) {
  try {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(data))
  } catch {
    /* 隐私模式 / 容量满：持久化失败不影响功能 */
  }
}

/**
 * 读取已保存的会话；无记录或解析失败返回 null。
 * @returns {{history?: Array, mode?: string, inputValue?: string}|null}
 */
export function loadAgentSession() {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY)
    if (!raw) return null
    const data = JSON.parse(raw)
    return data && typeof data === 'object' ? data : null
  } catch {
    return null
  }
}

/** 清空已保存的会话（用户主动清空历史 / 切换模式重置时调用） */
export function clearAgentSession() {
  try {
    sessionStorage.removeItem(SESSION_KEY)
  } catch {
    /* 忽略 */
  }
}

/* ---------------------------------------------------------------- 跳页标记 */

/** Agent 发起了跳页：记标记（只记一次） */
export function markAgentNavigated() {
  try {
    sessionStorage.setItem(JUMP_MARK_KEY, '1')
  } catch {
    /* 忽略 */
  }
}

/**
 * 取走标记：命中返回 true 并清空，之后同一趟不会重复触发。
 * @returns {boolean}
 */
export function consumeAgentNavigated() {
  try {
    const hit = sessionStorage.getItem(JUMP_MARK_KEY) === '1'
    if (hit) sessionStorage.removeItem(JUMP_MARK_KEY)
    return hit
  } catch {
    return false
  }
}

/** 兜底清空标记 */
export function resetAgentNavigated() {
  try {
    sessionStorage.removeItem(JUMP_MARK_KEY)
  } catch {
    /* 忽略 */
  }
}

/**
 * 判断这批 action 里是否包含 Agent 发起的页面跳转。
 * @param {Array<{type: string}>} actions 解析出的动作列表
 * @returns {boolean}
 */
export function hasNavigateAction(actions = []) {
  return actions.some((a) => a?.type === 'navigate')
}

export default {
  saveAgentSession,
  loadAgentSession,
  clearAgentSession,
  markAgentNavigated,
  consumeAgentNavigated,
  resetAgentNavigated,
  hasNavigateAction,
}
