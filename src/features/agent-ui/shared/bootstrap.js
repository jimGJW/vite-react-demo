/**
 * 【SH-04 · 契约层学习注意点：这是唯一允许跨进程边界的文件】
 * 现象：只有本文件同时 import backend/ 的 fetch 工厂与 data/catalog，
 *       在 React 挂载前完成「装假后端 + 首屏注水」两件事。
 * 为什么：演示环境没有服务端模板，必须有一个装配点；
 *       但它若被业务代码引用，边界就破了，所以必须唯一且可整体删除。
 * 判断标准：删掉本文件与 main.jsx / ssr-smoke.mjs 里的 bootstrapRuntime() 调用，
 *       前端应能直接指向真服务，其余文件一行不改。
 * 真项目等价物：SSR 模板 + 服务端入口的初始化代码，浏览器产物里不存在。
 * 关联守卫：agent-boundary.test.mjs「shared 只有 bootstrap 可以跨」。
 */

/**
 * shared/bootstrap.js · 应用启动装配层（模拟「服务端注水」+「把假后端接上进程」）
 * ===============================================================
 * 【真实产品里这一步在哪】
 * 有 SSR 的项目：服务端渲染时查内容库 → 把目录数据序列化进 HTML 的
 *   <script>window.__CATALOG__ = {...}</script> → 客户端 hydrate 时直接读。
 * 本仓库是纯 Vite SPA，没有服务端模板，所以由启动装配层在**挂载前**同步做一次：
 *   backend/data/catalog.js（服务端内容库） ──▶ hydrateCatalog() ──▶ 全局快照
 * 之后 useCatalog() 再发一次真 HTTP 请求 revalidate，来源标成 'http'。
 *
 * 【为什么只有这个文件能同时看见 backend/ 和 frontend/】
 * 它是**装配代码**，不是业务代码，也不属于任何一侧，职责只有两件：
 *   ① 把首屏目录数据交给浏览器（bootstrapCatalog，对应 SSR 模板）；
 *   ② 把模拟后端的 fetch 工厂装进 shared/runtime 槽位（bootstrapRuntime，
 *      对应「浏览器进程里那台假服务器」的电源开关）。
 * frontend/ 下的任何文件都不 import backend/，它们只从 shared/runtime.js
 * 取一个函数；换真后端时删掉 ②、把端点换成 https 地址即可，页面一行不改。
 *
 * 【谁来调】
 *   src/main.jsx            浏览器启动时
 *   scripts/ssr-smoke.mjs   服务端渲染冒烟时
 */
import { buildCatalogPayload } from '@/features/agent-ui/backend/data/catalog.js'
import { createMockFetch } from '@/features/agent-ui/backend/transport/fetch.js'
import { hydrateCatalog } from '@/features/agent-ui/shared/hydration.js'
import { installMockFetch } from '@/features/agent-ui/shared/runtime.js'
import { traceLine } from '@/features/agent-ui/shared/trace.js'

/**
 * 注入首屏目录数据（幂等，可在 SSR 与浏览器各调一次）。
 * 只做注水，不装配模拟后端 —— 给「已有真后端、只想复刻 SSR 注水」的场景用。
 * @returns {object} 被注入的数据
 */
export function bootstrapCatalog() {
  const payload = buildCatalogPayload()
  hydrateCatalog(payload)
  return payload
}

/**
 * 完整运行时装配：接上模拟后端 + 注入首屏目录。
 * 这是 main.jsx 与 ssr-smoke.mjs 的唯一入口，必须早于任何组件渲染。
 * @returns {object} 被注入的目录数据
 */
export function bootstrapRuntime() {
  { const _t = traceLine('S', '① 运行时装配 bootstrapRuntime()：把"假后端"接进浏览器进程 + 首屏注水'); if (_t) console.log(..._t) }
  /* 依赖注入，不是依赖导入：前端 client 从此只认 shared/runtime.js */
  installMockFetch(createMockFetch)
  { const _t = traceLine('S', '   安装 mockFetch 到 shared/runtime 槽位（前端 client 此后只认槽位，不认 backend/）'); if (_t) console.log(..._t) }
  const payload = bootstrapCatalog()
  { const _t = traceLine('S', '   首屏注水完成：catalog 已可经 useCatalog 初始 state 直接读', {
    scopes: Object.keys(payload.catalogs || {}),
    endpoints: (payload.endpoints || []).length,
    domains: (payload.domains || []).length,
  }); if (_t) console.log(..._t) }
  return payload
}
