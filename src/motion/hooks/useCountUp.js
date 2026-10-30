/**
 * useCountUp.js · 数字滚动增长动画 Hook
 * ===============================================================
 * 让数字从 0 用 rAF + easeOutCubic 缓动滚到目标值，用于统计卡 / KPI 数字。
 * 关键约定：尊重系统「减少动效」偏好——开启时直接返回终值，不跑动画；
 * 未 start 时也直接返回终值，避免首帧闪 0。
 * 改坏影响：Dashboard 等统计数字显示异常（初值 0 或不再滚动）。
 * 依赖/插件：仅 react（requestAnimationFrame 驱动，无动画库）。
 */
import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from './useReducedMotion.js'

/**
 * 数字滚动增长动画（用于统计卡 / KPI 数字）。
 * 减少动效偏好下直接返回终值，不跑动画（也不在 effect 里 setState 追一次）。
 *
 * @param {number} target    目标数值
 * @param {Object} options
 * @param {number} options.duration 时长 ms（默认 1200）
 * @param {number} options.decimals 小数位（默认 0）
 * @param {boolean} options.start   是否开始（默认 true）
 */
export function useCountUp(target, { duration = 1200, decimals = 0, start = true } = {}) {
  const reduced = useReducedMotion()
  const [value, setValue] = useState(0)
  const rafRef = useRef(null)

  useEffect(() => {
    if (!start || reduced) return undefined
    const t0 = performance.now()
    // 每帧按 easeOutCubic 推进一次进度并写入当前值
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / duration)
      const eased = 1 - Math.pow(1 - p, 3) // easeOutCubic
      setValue(Number((target * eased).toFixed(decimals)))
      if (p < 1) rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [target, duration, decimals, start, reduced])

  // 减动效 / 未启动时直接用终值，避免首帧显示 0
  return reduced || !start ? target : value
}
