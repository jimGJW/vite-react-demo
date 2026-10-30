/**
 * useReducedMotion.js · 系统减少动效偏好监听 Hook
 * ===============================================================
 * 监听 prefers-reduced-motion: reduce 媒体查询，供其余动效 hooks 判断是否降级。
 * 数据来源：window.matchMedia；CSS 侧降级统一在 motion.scss 的媒体查询里做。
 * 关键约定：初值同步读取 matchMedia，避免首帧 false 再翻转造成的动画闪现。
 * 改坏影响：所有依赖它的动效（useCountUp/useTilt 等）不再尊重无障碍偏好。
 * 依赖/插件：仅 react（matchMedia 为浏览器原生 API）。
 */
import { useEffect, useState } from 'react'

/**
 * 监听系统「减少动效」偏好。返回 true 时，调用方应停用 JS 驱动的动画
 * （CSS 动画已由 motion.scss 的媒体查询统一降级）。
 *
 * 初值直接从 matchMedia 读，避免首帧按 false 渲染再翻转造成的动画闪现。
 */
export function useReducedMotion() {
  const [reduced, setReduced] = useState(
    () =>
      typeof window !== 'undefined' &&
      Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches),
  )

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    // 媒体查询变化时同步当前偏好值
    const sync = () => setReduced(mq.matches)
    mq.addEventListener?.('change', sync)
    return () => mq.removeEventListener?.('change', sync)
  }, [])

  return reduced
}
