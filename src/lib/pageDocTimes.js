/**
 * pageDocTimes.js · 侧边栏「AI 文档」菜单下各页面的生成 / 最后升级时间
 * ===============================================================
 * 与 docTimeMeta.js 同口径（git 首次提交=生成，末次提交/工作区改动=最后升级），
 * 但按「页面路由」索引，供各文档页顶部统一展示 DocTimeStamp。
 *
 * 只覆盖侧边栏 group-aidocs 下、除 /ai-guide 之外的 9 个页面：
 * /ai-guide 顶部已按「当前打开文档」显示动态时间（catalog 驱动），不再叠加页面级时间。
 * 两个文档解析页（/apm-agent-branches、/agui-mobile-old）取所展示 md 的时间并集，
 * 与 docTimeMeta.js 正文时间块一致；其余 7 页取页面文件 git 时间。
 *
 * ⚠ 由 scripts/gen-page-doc-times.mjs 生成，改页面无需手动改这里，跑脚本刷新即可。
 * 纯数据、无副作用，SSR / 浏览器均可 import。
 */
export const PAGE_DOC_TIMES = Object.freeze({
  '/backend-patterns': { createdAt: '2026-11-19', updatedAt: '2026-12-16' },
  '/pattern-typed-contract': { createdAt: '2026-11-19', updatedAt: '2026-11-19' },
  '/pattern-bff': { createdAt: '2026-11-19', updatedAt: '2026-11-19' },
  '/pattern-rsc': { createdAt: '2026-11-19', updatedAt: '2026-11-19' },
  '/pattern-event-sourcing': { createdAt: '2026-11-19', updatedAt: '2026-11-19' },
  '/pattern-crdt': { createdAt: '2026-11-19', updatedAt: '2026-11-19' },
  '/pattern-sdui': { createdAt: '2026-11-19', updatedAt: '2026-11-19' },
  /* 文档解析页：时间取所展示 md 的并集（与 docTimeMeta 正文时间块一致），不取页面壳的 git 时间 */
  '/apm-agent-branches': { createdAt: '2026-12-15', updatedAt: '2026-12-15' },
  '/agui-mobile-old': { createdAt: '2026-12-15', updatedAt: '2026-12-15' },
})

/**
 * 按路由取页面文档时间。
 * @param {string} route - 页面路由，如 '/pattern-bff'
 * @returns {{createdAt: string, updatedAt: string}|null}
 */
export function getPageDocTime(route) {
  return PAGE_DOC_TIMES[route] || null
}
