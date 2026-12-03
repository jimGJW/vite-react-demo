/**
 * useSimulatedStream.js · 共享演示 Hook：按指定节奏把一段文本「流式」吐出
 * ===============================================================
 * AgentLab 对比演示的公共引擎（与正式协议解耦，纯演示用）：
 * - mode 'char' 逐字 / 'word' 逐词（按空格与 CJK 边界）/ 'instant' 整段
 * - speed 为每秒字符数（instant 忽略）
 * - 卸载自动清理定时器；stop 保留已输出（AbortController 语义），reset 清空
 *
 * 对应 React 端 AgentLab/components/demos/useSimulatedStream.js（改写为 Vue 3 组合式函数）。
 */
import { computed, onBeforeUnmount, ref } from 'vue'

/** 逐词切分：连续 CJK 逐字为词，拉丁串按空格聚合成词 */
function toTokens(text) {
  const tokens = []
  const re = /[\u4e00-\u9fff\u3000-\u303f\uff00-\uffef]|[^\s\u4e00-\u9fff\u3000-\u303f\uff00-\uffef]+|\s+/g
  let m
  while ((m = re.exec(text)) !== null) tokens.push(m[0])
  return tokens.length ? tokens : [text]
}

/**
 * 按指定节奏把一段文本「流式」吐出的演示 Hook。
 * @param {object} params
 * @param {string|Function} params.text 待输出的文本（可传函数，按需取最新值）
 * @param {'char'|'word'|'instant'} [params.mode='char'] 输出粒度：逐字 / 逐词 / 整段
 * @param {number|Function} [params.speed=60] 每秒字符数（instant 模式忽略）
 * @returns {{out: import('vue').Ref<string>, running: import('vue').Ref<boolean>, done: import('vue').ComputedRef<boolean>, elapsed: import('vue').Ref<number>, progress: import('vue').ComputedRef<number>, cps: import('vue').ComputedRef<number>, start: Function, stop: Function, reset: Function}}
 */
export function useSimulatedStream({ text, mode = 'char', speed = 60 } = {}) {
  const out = ref('')
  const running = ref(false)
  const elapsed = ref(0)

  let timer = null
  let tickTimer = null
  let startedAt = 0

  /** 取当前文本 / 速度：允许传函数或 ref，调用时才求值（等价 React 的依赖重算） */
  const readText = () => {
    if (typeof text === 'function') return text() || ''
    if (text && typeof text === 'object' && 'value' in text) return text.value || ''
    return text || ''
  }
  const readSpeed = () => {
    if (typeof speed === 'function') return speed() || 60
    if (speed && typeof speed === 'object' && 'value' in speed) return speed.value || 60
    return speed || 60
  }

  /** 清掉两个定时器并复位引用（stop / reset / 卸载共用） */
  function clearTimers() {
    if (timer) {
      clearInterval(timer)
      timer = null
    }
    if (tickTimer) {
      clearTimeout(tickTimer)
      clearInterval(tickTimer)
      tickTimer = null
    }
  }

  /** 开始输出：instant 模式一次性吐出，其余按 tick 逐步追加并实时统计耗时 */
  function start() {
    clearTimers()
    const src = readText()
    if (!src) return
    const m = typeof mode === 'function' ? mode() : mode

    if (m === 'instant') {
      out.value = src
      running.value = true
      elapsed.value = 0
      /* 整段渲染也要有「完成」时刻：一个短定时器后停表 */
      tickTimer = setTimeout(() => { running.value = false }, 300)
      return
    }

    const tokens = m === 'word' ? toTokens(src) : Array.from(src)
    const msPerTick = 30
    const perTick = Math.max(1, (readSpeed() * msPerTick) / 1000)
    let i = 0
    out.value = ''
    running.value = true
    startedAt = Date.now()
    elapsed.value = 0
    tickTimer = setInterval(() => {
      elapsed.value = Date.now() - startedAt
    }, 100)
    timer = setInterval(() => {
      i = Math.min(tokens.length, i + perTick)
      out.value = tokens.slice(0, Math.floor(i)).join('')
      if (i >= tokens.length) {
        clearTimers()
        elapsed.value = Date.now() - startedAt
        running.value = false
      }
    }, msPerTick)
  }

  /** 暂停：停掉定时器但保留已输出的内容（AbortController 语义） */
  function stop() {
    clearTimers()
    running.value = false
  }

  /** 重置：停表并清空已输出内容与耗时统计 */
  function reset() {
    clearTimers()
    running.value = false
    out.value = ''
    elapsed.value = 0
  }

  /* 卸载清理 */
  onBeforeUnmount(() => clearTimers())

  const done = computed(() => !running.value && readText().length > 0 && out.value.length >= readText().length)
  const progress = computed(() => {
    const len = readText().length
    return len ? Math.min(1, out.value.length / len) : 0
  })
  const cps = computed(() => (elapsed.value > 0 ? Math.round((out.value.length / elapsed.value) * 1000) : 0))

  return { out, running, done, elapsed, progress, cps, start, stop, reset }
}
