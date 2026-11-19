/**
 * useAgUiRun.js · AG-UI 运行状态 Hook（回放 + 真实端点两种模式）
 * ===============================================================
 * 页面只跟这个 Hook 打交道，不直接碰传输层：
 *
 *   const { live, playing, speed, start, pause, step, reset, resume,
 *           mode, endpoint, setEndpoint, connect, disconnect, connecting } = useAgUiRun()
 *
 * - 回放模式：按预录帧表逐事件喂给归约器（演示 / 离线可用）
 * - 远程模式：POST 到你配置的 agent 端点，读 SSE（真实链路，同一套归约逻辑）
 *
 * 约定（react-hooks v7）：不把 ref 暴露给调用方；副作用只在定时器/事件回调里
 * setState；useCallback 依赖显式写全，避免闭包读到旧帧表。
 */
import { useCallback, useEffect, useRef, useState } from 'react'
import { applyAgUiEvent, createRunState } from '../protocol/aguiEvents.js'
import { buildRunRequest, createFetchTransport } from '../protocol/aguiTransport.js'

/** 事件日志上限：一次演示几百条足够，防止长连接把内存吃满 */
const MAX_LOG = 500

/**
 * AG-UI 运行状态 Hook。
 * @returns {object} 状态与控制方法（见上方注释）
 */
export function useAgUiRun() {
  const [live, setLive] = useState(() => ({ run: createRunState(), log: [] }))
  const [playing, setPlaying] = useState(false)
  const [speed, setSpeed] = useState(1)
  const [mode, setMode] = useState('replay')
  const [endpoint, setEndpoint] = useState('')
  const [connecting, setConnecting] = useState(false)
  const [tick, setTick] = useState(0)

  const framesRef = useRef([])
  const cursorRef = useRef(0)
  const baseRef = useRef(0)
  const abortRef = useRef(null)

  /** 收到一个事件：同一条归约路径，回放与真实端点共用 */
  const emit = useCallback((event) => {
    if (!event || typeof event.type !== 'string') return
    if (baseRef.current === 0) baseRef.current = Date.now()
    const at = Date.now() - baseRef.current
    setLive((prev) => {
      const log = [...prev.log, { ...event, __at: at }]
      return {
        run: applyAgUiEvent(prev.run, event),
        log: log.length > MAX_LOG ? log.slice(log.length - MAX_LOG) : log,
      }
    })
  }, [])

  /* 回放调度：每次只挂一个定时器，触发后自行 +1 并重新触发 effect */
  useEffect(() => {
    if (!playing) return undefined
    const frames = framesRef.current
    if (cursorRef.current >= frames.length) {
      setPlaying(false)
      return undefined
    }
    const frame = frames[cursorRef.current]
    const prevAt = cursorRef.current > 0 ? frames[cursorRef.current - 1].at : 0
    const delay = Math.max(16, (frame.at - prevAt) / Math.max(0.25, speed))
    const timer = setTimeout(() => {
      emit(frame.event)
      cursorRef.current += 1
      if (cursorRef.current >= frames.length) setPlaying(false)
      else setTick((n) => n + 1)
    }, delay)
    return () => clearTimeout(timer)
  }, [playing, speed, tick, emit])

  /* 组件卸载时断开真实连接，避免请求泄漏 */
  useEffect(() => () => {
    if (abortRef.current) abortRef.current.abort()
    abortRef.current = null
  }, [])

  const reset = useCallback(() => {
    if (abortRef.current) abortRef.current.abort()
    abortRef.current = null
    framesRef.current = []
    cursorRef.current = 0
    baseRef.current = 0
    setPlaying(false)
    setLive({ run: createRunState(), log: [] })
    setMode('replay')
  }, [])

  /**
   * 打开一个回放场景。
   * @param {object} scenario { frames, threadId }
   */
  const start = useCallback((scenario) => {
    if (abortRef.current) abortRef.current.abort()
    abortRef.current = null
    framesRef.current = Array.isArray(scenario?.frames) ? scenario.frames : []
    cursorRef.current = 0
    baseRef.current = 0
    setMode('replay')
    setLive({ run: createRunState(scenario?.threadId || 'thr_local'), log: [] })
    setPlaying(framesRef.current.length > 0)
  }, [])

  /**
   * 人工确认后继续（把第二段事件流接到当前帧表尾部）。
   * @param {Array} frames 续跑帧表
   */
  const resume = useCallback((frames) => {
    if (!Array.isArray(frames) || frames.length === 0) return
    const last = cursorRef.current > 0 ? framesRef.current[cursorRef.current - 1].at : 0
    framesRef.current = [...framesRef.current.slice(0, cursorRef.current), ...frames.map((f) => ({ ...f, at: f.at + last }))]
    setPlaying(true)
  }, [])

  const pause = useCallback(() => setPlaying(false), [])

  /** 继续播放（不重置进度）；已播完或没有帧表时什么都不做 */
  const play = useCallback(() => {
    if (framesRef.current.length === 0) return
    if (cursorRef.current >= framesRef.current.length) return
    setPlaying(true)
  }, [])

  /** 单步：暂停状态下立即推进一个事件（讲解 / 排错时最实用） */
  const step = useCallback(() => {
    const frames = framesRef.current
    if (cursorRef.current >= frames.length) return
    const frame = frames[cursorRef.current]
    cursorRef.current += 1
    setPlaying(false)
    emit(frame.event)
  }, [emit])

  /**
   * 连接真实 agent 端点（SSE）。
   * @param {string} [url] 端点地址，缺省用当前 endpoint
   * @param {object} [options] { headers, tools, state }
   * @returns {Promise<object>} 传输层结果
   */
  const connect = useCallback(async (url, options = {}) => {
    const target = (url || endpoint || '').trim()
    if (!target) return { ok: false, error: '未填写端点地址' }
    if (abortRef.current) abortRef.current.abort()
    const controller = new AbortController()
    abortRef.current = controller
    framesRef.current = []
    cursorRef.current = 0
    baseRef.current = 0
    setMode('remote')
    setPlaying(false)
    setConnecting(true)
    setLive({ run: createRunState(), log: [] })

    const transport = createFetchTransport({ url: target, headers: options.headers || {} })
    const request = buildRunRequest({
      messages: [],
      state: options.state || {},
      tools: options.tools || [],
    })
    try {
      const result = await transport.run(request, { onEvent: emit, signal: controller.signal })
      if (!result.ok && result.error && result.error !== '已取消') {
        emit({ type: 'RUN_ERROR', message: result.error })
      }
      return result
    } finally {
      setConnecting(false)
    }
  }, [endpoint, emit])

  const disconnect = useCallback(() => {
    if (abortRef.current) abortRef.current.abort()
    abortRef.current = null
    setConnecting(false)
    setPlaying(false)
  }, [])

  return {
    live, playing, speed, mode, endpoint, connecting,
    setSpeed, setEndpoint,
    start, resume, play, pause, step, reset, connect, disconnect,
  }
}
