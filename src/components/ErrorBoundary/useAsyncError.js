/**
 * useAsyncError · 把异步/事件错误抛进渲染期（配合 ErrorBoundary）
 * ===============================================================
 * 谁在用它：数据加载、事件回调等 React 渲染之外的错误兜底场景。
 * 改坏影响：异步错误将只打进 console，不再触发 ErrorBoundary 的降级 UI。
 * 关键约定：返回的 thrower 请在 catch 里调用；非 Error 入参会被包装成 Error。
 * 数据来源：调用方传入的任意错误值（Error 或其他）。
 * 依赖/插件：react（useState/useCallback），零第三方依赖。
 */
import { useCallback, useState } from 'react'

/**
 * 把「事件回调 / 异步代码里」的错误抛到渲染期，交给上层 ErrorBoundary 兜住。
 *
 * ErrorBoundary 只能抓渲染期抛出的错误。按钮点击、setTimeout、Promise.catch
 * 里的错误发生在 React 渲染之外，边界是看不见的 —— 这个 Hook 就是补上那一段：
 *
 *   const throwError = useAsyncError()
 *   fetchData().catch(throwError)
 *
 * 原理：setState 的函数式 updater 会在下一次渲染时执行，
 * 在 updater 里 throw 就等价于在渲染期 throw，于是被最近的 ErrorBoundary 捕获。
 */
/**
 * 获取一个错误抛出函数：调用后错误会在下一次渲染期抛出，被最近的 ErrorBoundary 捕获。
 * @param {*} error 任意错误值（Error 实例或其他可字符串化的值）
 * @returns {(error:*)=>void} 把错误抛到渲染期的函数
 */
export function useAsyncError() {
  const [, setState] = useState(null)

  return useCallback((error) => {
    const err = error instanceof Error ? error : new Error(String(error))
    setState(() => {
      throw err
    })
  }, [])
}
