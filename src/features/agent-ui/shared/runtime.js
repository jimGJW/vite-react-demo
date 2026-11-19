/**
 * 【SH-03 · 契约层学习注意点：依赖注入，而不是依赖导入】
 * 现象：本文件是一个纯槽位，前端 client 调 getMockFetch() 拿实现，
 *       既不知道它来自 backend/，也不知道它是否真在发网络包。
 * 为什么：本仓库要在不起服务的前提下把前后端演完整，假后端只能跑在浏览器进程里；
 *       若各处直接 import 后端传输层，物理分层就名存实亡。
 * 判断标准：runtime.js 零 import、零业务、零数据；
 *       未装配时返回 null，调用方自动退回原生 fetch。
 * 真项目等价物：DI 容器 / 测试替身；换真服务时删掉一行装配即可。
 * 关联守卫：agent-boundary.test.mjs 的槽位行为用例。
 */

/**
 * shared/runtime.js · 运行时装配契约（前后端之间唯一的「接线板」）
 * ===============================================================
 * 【它解决什么问题】
 * 真实产品里，浏览器永远拿不到服务器代码：页面只认 `fetch(url)`，
 * 对端是 Node/Go/Java 服务，编译产物里连一行后端源码都没有。
 * 本仓库要在**不起服务**的前提下把这件事演完整，就必须让假后端也跑在
 * 浏览器进程里。若各处 client 直接 `import backend/transport/...`，
 * 前端目录就会和后端目录缠在一起 —— 物理分层名存实亡。
 *
 * 【解法：依赖注入，而不是依赖导入】
 *   · 本文件是一个纯槽位，零 import、零业务、零数据；
 *   · 启动装配层（shared/bootstrap.js）在挂载前调 installMockFetch(factory)，
 *     把「假后端的 fetch 工厂」塞进来；
 *   · 前端各 client 只调 getMockFetch()，拿到的就是一个普通 fetch 函数。
 *     它们既不知道它来自 backend/，也不知道它是不是真的在发网络包。
 *
 * 【换真后端时怎么改】
 * 把 bootstrapRuntime() 里的 installMockFetch 一行删掉、端点换成 https 地址即可：
 * getMockFetch() 返回 null → client 自动退回原生 window.fetch → 请求打到真服务。
 * 前端 client / hooks / 页面 / 协议归约器一行都不用动。
 */
const RUNTIME = { mockFetchFactory: null }

/**
 * 装配模拟后端的 fetch 工厂（只有启动装配层可以调）。
 * @param {Function|null} factory 形如 (options) => fetch 的工厂
 * @returns {Function|null} 当前生效的工厂
 */
export function installMockFetch(factory) {
  RUNTIME.mockFetchFactory = typeof factory === 'function' ? factory : null
  return RUNTIME.mockFetchFactory
}

/**
 * 取一次模拟 fetch。未装配时返回 null，由调用方退回原生 fetch。
 * @param {object} [options] 透传给工厂（如 { speed: 60 } 用于单测加速）
 * @returns {Function|null} fetch 实现
 */
export function getMockFetch(options = {}) {
  const factory = RUNTIME.mockFetchFactory
  return typeof factory === 'function' ? factory(options) : null
}

/**
 * 是否已经装配了模拟后端（守卫与调试用）。
 * @returns {boolean} 是否已装配
 */
export function hasMockFetch() {
  return typeof RUNTIME.mockFetchFactory === 'function'
}
