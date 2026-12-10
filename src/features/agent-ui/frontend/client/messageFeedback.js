/**
 * frontend/views/chat/messageFeedback.js · 消息赞踩的本地存储
 * ===============================================================
 * 【真实产品里这是什么】
 * 每条回答下面的 👍 / 👎。点一下记下来，再点取消，改主意可以直接换。
 *
 * 【为什么是纯函数 + localStorage】
 * 反馈是「界面上用户的态度」，不是业务数据，也不该塞进请求体（FE-01）。
 * 本仓库没有反馈上报接口，所以落在浏览器本地：按 scope + 轮次 key 存，
 * 刷新还在、换 scope 互不干扰。视图层不直接碰它，由页面层调用。
 *
 * 【边界】
 * 不认识 React、不发请求、不内置任何文案；key 由调用方给（轮次的稳定标识）。
 */
const PREFIX = 'agent-ui-feedback:'

/** 存储键：scope + 轮次 key 组成，不同页面 / 不同轮次互不串 */
function storageKey(scope, key) {
  return `${PREFIX}${scope || 'agui'}:${key || ''}`
}

/** 安全读取（隐私模式 / JSON 损坏都当没有） */
function readAll(scope) {
  try {
    if (typeof window === 'undefined') return {}
    const raw = window.localStorage.getItem(storageKey(scope, '__all__'))
    const data = raw ? JSON.parse(raw) : null
    return data && typeof data === 'object' ? data : {}
  } catch {
    return {}
  }
}

/**
 * 读某条消息的反馈。
 * @param {string} scope 页面域（agui / a2ui）
 * @param {string} key 轮次稳定标识
 * @returns {'up'|'down'|null} 反馈值
 */
export function getFeedback(scope, key) {
  return readAll(scope)[key] || null
}

/**
 * 读整个 scope 的反馈表（页面挂载后一次读进 state，避免渲染期碰 window）。
 * @param {string} scope 页面域
 * @returns {Record<string, 'up'|'down'>} 反馈表
 */
export function readAllFeedback(scope) {
  return readAll(scope)
}

/**
 * 切换反馈：同值再点取消，不同值直接替换。
 * @param {string} scope 页面域
 * @param {string} key 轮次稳定标识
 * @param {'up'|'down'} value 反馈值
 * @returns {'up'|'down'|null} 切换后的值（null 表示取消）
 */
export function toggleFeedback(scope, key, value) {
  if (!key || (value !== 'up' && value !== 'down')) return null
  const all = readAll(scope)
  const next = all[key] === value ? null : value
  if (next) all[key] = next
  else delete all[key]
  try {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(storageKey(scope, '__all__'), JSON.stringify(all))
    }
  } catch {
    /* 配额满不影响交互：内存里这一轮仍然记着 */
  }
  return next
}
