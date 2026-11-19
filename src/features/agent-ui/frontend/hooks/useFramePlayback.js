/**
 * useFramePlayback.js · 通用帧回放 Hook（A2UI 消息流 / 任意数组演示用）
 * ===============================================================
 * 用法：
 *   const { index, total, playing, play, pause, next, reset, toEnd, speed, setSpeed } = useFramePlayback(list)
 *   const visible = list.slice(0, index)   // 已「播放」到的内容
 *
 * 设计取舍：只暴露 index，不缓存数据 —— 页面用 slice 派生可见内容，
 * 这样「重置 / 跳转 / 单步」都退化成改一个数字，不会出现两处状态对不上。
 * 约定：定时器里才 setState，effect 体内不做同步 setState（react-hooks v7 要求）。
 */
import { useCallback, useEffect, useState } from 'react'

/** 每帧默认间隔（毫秒），会被倍速整除 */
const STEP_MS = 1150

/**
 * 帧回放 Hook。
 * @param {Array} frames 帧数组（长度即总帧数）
 * @returns {object} 见文件头注释
 */
export function useFramePlayback(frames = []) {
  const total = Array.isArray(frames) ? frames.length : 0
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [speed, setSpeed] = useState(1)

  useEffect(() => {
    if (!playing) return undefined
    if (index >= total) return undefined
    const timer = setTimeout(() => {
      const nextIndex = Math.min(total, index + 1)
      setIndex(nextIndex)
      if (nextIndex >= total) setPlaying(false)
    }, Math.max(200, STEP_MS / Math.max(0.5, speed)))
    return () => clearTimeout(timer)
  }, [playing, index, total, speed])

  const play = useCallback(() => {
    setIndex((i) => (i >= total ? 0 : i))
    setPlaying(total > 0)
  }, [total])

  const pause = useCallback(() => setPlaying(false), [])

  const next = useCallback(() => {
    setPlaying(false)
    setIndex((i) => Math.min(total, i + 1))
  }, [total])

  const reset = useCallback(() => {
    setPlaying(false)
    setIndex(0)
  }, [])

  const toEnd = useCallback(() => {
    setPlaying(false)
    setIndex(total)
  }, [total])

  /** 跳到第 i 帧（含 i，即已播放 i 条）；越界自动钳制 */
  const jump = useCallback((i) => {
    setPlaying(false)
    setIndex(Math.max(0, Math.min(total, Number(i) || 0)))
  }, [total])

  return { index, total, playing, speed, setSpeed, play, pause, next, reset, toEnd, jump }
}
