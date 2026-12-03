/**
 * useAgUiRun.js · AG-UI 运行状态（Vue 3 组合式函数 · 回放 + 真实端点两种模式）
 * ===============================================================
 * 页面只跟这个组合式函数打交道，不直接碰传输层：
 *
 *   const { live, playing, speed, start, pause, step, reset, resume,
 *           mode, endpoint, setEndpoint, connect, disconnect, connecting } = useAgUiRun()
 *
 * - 回放模式：按预录帧表逐事件喂给归约器（演示 / 离线可用）
 * - 远程模式：POST 到你配置的 agent 端点，读 SSE（真实链路，同一套归约逻辑）
 *
 * 约定：定时器在卸载时清理；不把内部 ref 暴露给调用方。
 */
import { onBeforeUnmount, ref } from 'vue'
import { applyAgUiEvent, createRunState } from '../protocol/aguiEvents.js'
import { buildRunRequest, createFetchTransport } from '../protocol/aguiTransport.js'

/** 事件日志上限：一次演示几百条足够，防止长连接把内存吃满 */
const MAX_LOG = 500

/**
 * AG-UI 运行状态组合式函数。
 * @returns {object} 状态与控制方法（见上方注释）
 */
export function useAgUiRun() {
  const live = ref({ run: createRunState(), log: [] })
  const playing = ref(false)
  const speed = ref(1)
  const mode = ref('replay')
  const endpoint = ref('')
  const connecting = ref(false)

  let frames = []
  let cursor = 0
  let base = 0
  let timer = null
  let controller = null

  const clearTimer = () => {
    if (timer) {
      clearTimeout(timer)
      timer = null
    }
  }

  /** 收到一个事件：同一条归约路径，回放与真实端点共用 */
  const emit = (event) => {
    if (!event || typeof event.type !== 'string') return
    if (base === 0) base = Date.now()
    const at = Date.now() - base
    const prev = live.value
    const log = [...prev.log, { ...event, __at: at }]
    live.value = {
      run: applyAgUiEvent(prev.run, event),
      log: log.length > MAX_LOG ? log.slice(log.length - MAX_LOG) : log,
    }
  }

  /** 回放调度：每次只挂一个定时器，触发后自行 +1 并继续 */
  const scheduleTick = () => {
    clearTimer()
    if (!playing.value) return
    if (cursor >= frames.length) {
      playing.value = false
      return
    }
    const frame = frames[cursor]
    const prevAt = cursor > 0 ? frames[cursor - 1].at : 0
    const delay = Math.max(16, (frame.at - prevAt) / Math.max(0.25, speed.value))
    timer = setTimeout(() => {
      emit(frame.event)
      cursor += 1
      if (cursor >= frames.length) playing.value = false
      else scheduleTick()
    }, delay)
  }

  /* 组件卸载时断开真实连接，避免请求泄漏 */
  onBeforeUnmount(() => {
    clearTimer()
    if (controller) controller.abort()
    controller = null
  })

  const reset = () => {
    clearTimer()
    if (controller) controller.abort()
    controller = null
    frames = []
    cursor = 0
    base = 0
    playing.value = false
    live.value = { run: createRunState(), log: [] }
    mode.value = 'replay'
  }

  /**
   * 打开一个回放场景。
   * @param {object} scenario { frames, threadId }
   */
  const start = (scenario) => {
    clearTimer()
    if (controller) controller.abort()
    controller = null
    frames = Array.isArray(scenario?.frames) ? scenario.frames : []
    cursor = 0
    base = 0
    mode.value = 'replay'
    live.value = { run: createRunState(scenario?.threadId || 'thr_local'), log: [] }
    playing.value = frames.length > 0
    if (playing.value) scheduleTick()
  }

  /**
   * 人工确认后继续（把第二段事件流接到当前帧表尾部）。
   * @param {Array} framesNext 续跑帧表
   */
  const resume = (framesNext) => {
    if (!Array.isArray(framesNext) || framesNext.length === 0) return
    const last = cursor > 0 ? frames[cursor - 1].at : 0
    frames = [...frames.slice(0, cursor), ...framesNext.map((f) => ({ ...f, at: f.at + last }))]
    playing.value = true
    scheduleTick()
  }

  const pause = () => {
    playing.value = false
    clearTimer()
  }

  /** 继续播放（不重置进度）；已播完或没有帧表时什么都不做 */
  const play = () => {
    if (frames.length === 0) return
    if (cursor >= frames.length) return
    playing.value = true
    scheduleTick()
  }

  /** 单步：暂停状态下立即推进一个事件（讲解 / 排错时最实用） */
  const step = () => {
    if (cursor >= frames.length) return
    const frame = frames[cursor]
    cursor += 1
    playing.value = false
    clearTimer()
    emit(frame.event)
  }

  /**
   * 连接真实 agent 端点（SSE）。
   * @param {string} [url] 端点地址，缺省用当前 endpoint
   * @param {object} [options] { headers, tools, state }
   * @returns {Promise<object>} 传输层结果
   */
  const connect = async (url, options = {}) => {
    const target = (url || endpoint.value || '').trim()
    if (!target) return { ok: false, error: '未填写端点地址' }
    clearTimer()
    if (controller) controller.abort()
    const ctl = new AbortController()
    controller = ctl
    frames = []
    cursor = 0
    base = 0
    mode.value = 'remote'
    playing.value = false
    connecting.value = true
    live.value = { run: createRunState(), log: [] }

    const transport = createFetchTransport({ url: target, headers: options.headers || {} })
    const request = buildRunRequest({
      messages: [],
      state: options.state || {},
      tools: options.tools || [],
    })
    try {
      const result = await transport.run(request, { onEvent: emit, signal: ctl.signal })
      if (!result.ok && result.error && result.error !== '已取消') {
        emit({ type: 'RUN_ERROR', message: result.error })
      }
      return result
    } finally {
      connecting.value = false
    }
  }

  const disconnect = () => {
    clearTimer()
    if (controller) controller.abort()
    controller = null
    connecting.value = false
    playing.value = false
  }

  const setSpeed = (v) => { speed.value = Number(v) || 1 }
  const setEndpoint = (v) => { endpoint.value = v }

  return {
    live, playing, speed, mode, endpoint, connecting,
    setSpeed, setEndpoint,
    start, resume, play, pause, step, reset, connect, disconnect,
  }
}
