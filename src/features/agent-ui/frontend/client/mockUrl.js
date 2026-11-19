/**
 * 【FE-10 · 前端学习注意点：同一件事只判一次】
 * 现象：五个 client 各自写过一份 `startsWith('mock://') || startsWith('/mock/')`，
 *       注释还宣称「已收敛为唯一真源」，实际只是各自收敛了一遍。
 * 为什么：判定规则一旦要改（新增协议头、加白名单、支持真地址别名），
 *       漏改一处就会出现「这个页面走 mock、那个页面走原生 fetch」的静默分叉。
 * 判断标准：frontend/client/ 下只准这里有 mock 协议的判定实现，
 *       其余 client 一律 import 本函数；新增客户端也不许再写第二份。
 * 真项目等价物：统一的 endpoint resolver / transport factory。
 * 关联守卫：agent-boundary.test.mjs「mock 协议判定只有一份实现」。
 */

/**
 * 判断地址是不是项目内的 mock 端点（要不要注入 shared/runtime 的假 fetch）。
 * 换成 https 真地址时返回 false，调用方自动退回浏览器原生 fetch。
 * @param {string} url 端点地址
 * @returns {boolean}
 */
export function isMockUrl(url) {
  const text = String(url || '')
  return text.startsWith('mock://') || text.startsWith('/mock/')
}
