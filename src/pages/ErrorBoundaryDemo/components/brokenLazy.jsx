/**
 * 故意失败的懒加载模块 —— 模拟 chunk 下载成功、但模块初始化就抛错的情况。
 * 这类错误发生在 React 渲染树之外，只有包在 ErrorBoundary 里的 Suspense 能接住。
 *
 * 注意：export 必须写在 throw 前面，否则 ESLint 的 no-unreachable 会拦；
 * ES module 的 export 声明会提升，所以放在前面不影响「import 即失败」的语义。
 */
export default function BrokenLazy() {
  return null
}

throw new Error('懒加载模块初始化失败：模拟 chunk 执行期异常')
