/**
 * ErrorBoundary · 全局错误边界（渲染错误降级兜底）
 * ===============================================================
 * 谁在用它：应用根节点与各关键子树包裹层；fallback 支持 ({ error, info, reset })。
 * 改坏影响：子树渲染错误将直接白屏（失去最后的降级防线）。
 * 关键约定：必须为 class 组件（Hook 版尚不存在）；事件/异步错误抓不到，
 *   需配合 useAsyncError()（见同目录）手动抛到渲染期。
 * 数据来源：React 渲染期抛出的错误（getDerivedStateFromError / componentDidCatch）。
 * 依赖/插件：react（Component），零第三方依赖。
 */
import { Component } from 'react'

/**
 * 错误边界：拦住子树里的渲染错误，改渲染降级 UI，避免整页白屏。
 *
 * 必须写成 class —— React 目前只有 class 组件能实现
 * componentDidCatch / getDerivedStateFromError，Hook 版本尚未提供。
 *
 * 用法：
 *   <ErrorBoundary
 *     fallback={({ error, reset }) => (
 *       <Result status="error" extra={<Button onClick={reset}>重试</Button>} />
 *     )}
 *     onError={(err, info) => report(err)}
 *     resetKeys={[userId]}          // 依赖变化时自动复位
 *   >
 *     <RiskyWidget />
 *   </ErrorBoundary>
 *
 * 抓不到的三类错误（这是 React 的边界，不是本组件的缺陷）：
 *   1. 事件回调里的错误   → 用 useAsyncError() 手动抛
 *   2. 异步代码里的错误   → 同上，或在 catch 里手动抛
 *   3. 服务端渲染的错误   → 需要框架层处理
 */
export default class ErrorBoundary extends Component {
  /** 初始化错误态并绑定 reset（class 组件里要手动 bind 才能当回调传） */
  constructor(props) {
    super(props)
    this.state = { error: null, info: null }
    this.reset = this.reset.bind(this)
  }

  /** 渲染期捕获到错误时派生新状态，触发降级 UI 渲染 */
  static getDerivedStateFromError(error) {
    return { error }
  }

  /**
   * 捕获子树错误后的副作用钩子：记录组件栈并转调 props.onError。
   * @param {Error} error - 捕获到的错误对象
   * @param {object} info - React 提供的组件栈信息
   */
  componentDidCatch(error, info) {
    this.setState({ info })
    if (typeof this.props.onError === 'function') {
      this.props.onError(error, info)
    }
  }

  /**
   * 监听 resetKeys 变化：依赖变了且当前处于错误态时自动复位，让子树重新挂载。
   * @param {object} prevProps - 上一次的 props
   */
  componentDidUpdate(prevProps) {
    const keys = this.props.resetKeys
    if (!Array.isArray(keys) || !Array.isArray(prevProps.resetKeys)) return
    if (this.state.error === null) return

    const changed = keys.length !== prevProps.resetKeys.length
      || keys.some((k, i) => k !== prevProps.resetKeys[i])
    if (changed) this.reset()
  }

  /** 复位错误态（清空 error/info）并回调 props.onReset */
  reset() {
    this.setState({ error: null, info: null })
    if (typeof this.props.onReset === 'function') this.props.onReset()
  }

  /** 渲染：无错时透传 children，有错时渲染 fallback（支持函数式 fallback） */
  render() {
    const { error, info } = this.state
    const { fallback, children } = this.props

    if (error) {
      if (typeof fallback === 'function') {
        return fallback({ error, info, reset: this.reset })
      }
      return fallback ?? null
    }

    return children
  }
}
