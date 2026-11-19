/**
 * 【SH-02 · 契约层学习注意点：注水键名是两侧共同的约定】
 * 现象：window.__AGENT_CATALOG__ 的键名与数据结构只在这里定义一次，
 *       服务端模板写、浏览器 Hook 读，两边都 import 同一个常量。
 * 为什么：各写一份字符串字面量，改名时只会改到其中一侧，
 *       表现为「本地好好的，SSR 首屏是空的」，且没有任何报错。
 * 判断标准：键名不许在别处再出现字符串常量；读不到注水要有空结构兜底，
 *       不能让页面因缺少 window 数据而崩。
 * 真项目等价物：SSR 的 __INITIAL_STATE__ / dehydrate 协议。
 * 关联守卫：agent-boundary.test.mjs「挂载前完成运行时装配」。
 */

/**
 * shared/hydration.js · 首屏注水契约（前后端共用的唯一一块「带外通道」）
 * ===============================================================
 * 【真实产品里这是什么】
 * SSR 时服务端先查内容库，把结果序列化进 HTML：
 *   <script>window.__CATALOG__ = {...}</script>
 * 客户端 hydrate 时直接读它渲染首屏，随后再发一次真请求 revalidate。
 * 没有它，页面要么先白一帧，要么把内容硬编码进 bundle（正是我们要消除的耦合）。
 *
 * 【为什么放 shared】
 * 服务端（backend/data/catalog.js 产出）与浏览器（frontend/client 读取）
 * 都要认同一个 key 和一份形状，属于协议契约，不属于任何一侧的业务。
 * 抽到这里还能避免 frontend/client ↔ backend/transport 的循环依赖。
 */
/** 注水全局键（真实产品由模板引擎写进 HTML） */
export const HYDRATION_KEY = '__AGENT_CATALOG__'

/**
 * 注入首屏目录数据（服务端 / 应用启动装配层调用）。
 * @param {object} payload 目录数据
 * @returns {void}
 */
export function hydrateCatalog(payload) {
  if (typeof globalThis !== 'undefined' && payload && typeof payload === 'object') {
    globalThis[HYDRATION_KEY] = payload
  }
}

/**
 * 读取注水快照（首屏同步可用）。
 * @returns {object|null} 注水数据，没有则 null
 */
export function readHydration() {
  const data = typeof globalThis !== 'undefined' ? globalThis[HYDRATION_KEY] : null
  return data && typeof data === 'object' ? data : null
}
