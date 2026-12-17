/**
 * redirectTarget.js · 登录回跳目标还原（纯函数）
 * ===============================================================
 * RequireAuth 把完整 location 放进 state.from，但登录页过去只读 pathname，
 * 于是 /ai-guide?doc=report-cases 这类带查询参数的深链登录后被降级成 /ai-guide，
 * 用户看到的是「点了报告却打不开」。
 * 这里统一拼回 pathname + search + hash，登录页与提示文案都从它取值。
 */

/**
 * 从路由守卫传入的 from 还原完整回跳地址。
 * @param {object|string|null|undefined} from - location 对象或地址字符串
 * @returns {string} 可直接交给 navigate() 的完整地址
 */
export function getRedirectTarget(from) {
  if (!from) return '/'
  if (typeof from === 'string') return from || '/'
  const pathname = from.pathname || '/'
  return `${pathname}${from.search || ''}${from.hash || ''}`
}

/**
 * 登录页提示文案里展示的来源路径：只显示 pathname，避免长查询串挤爆标题区。
 * @param {object|string|null|undefined} from - 同上
 * @returns {string} 展示用路径
 */
export function getRedirectHint(from) {
  if (!from) return ''
  if (typeof from === 'string') return from
  return from.pathname || ''
}
