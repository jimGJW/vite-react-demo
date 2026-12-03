/**
 * useFramePlayback.js · 通用帧回放（Vue 3 组合式函数）
 * ===============================================================
 * 用法：
 *   const { index, total, playing, play, pause, next, reset, toEnd, speed, setSpeed } = useFramePlayback(list)
 *   const visible = computed(() => list.slice(0, index.value))
 *
 * 设计取舍：只暴露 index，不缓存数据 —— 页面用 slice 派生可见内容，
 * 这样「重置 / 跳转 / 单步」都退化成改一个数字，不会出现两处状态对不上。
 * 定时器在卸载时清理，避免组件切走后仍在推进。
 */
import { onBeforeUnmount, ref, watch } from 'vue'

/** 每帧默认间隔（毫秒），会被倍速整除 */
const STEP_MS = 1150

/**
 * 帧回放组合式函数。
 * @param {Ref<Array>|Array} framesSource 帧数组（长度即总帧数）
 * @returns {object} 见文件头注释
 */
export function useFramePlayback(framesSource) {
  const index = ref(0)
  const playing = ref(false)
  const speed = ref(1)
  let timer = null

  /** 兼容三种帧源：getter 函数 / ref / 裸数组（页面里传 computed ref 是最常见写法） */
  const resolveFrames = () => {
    if (typeof framesSource === 'function') {
      const v = framesSource()
      return Array.isArray(v) ? v : []
    }
    if (framesSource && typeof framesSource === 'object' && 'value' in framesSource) {
      const v = framesSource.value
      return Array.isArray(v) ? v : []
    }
    return Array.isArray(framesSource) ? framesSource : []
  }
  const total = ref(resolveFrames().length)

  /* 帧源变化（切场景）时重置进度并停止播放 */
  watch(
    () => resolveFrames(),
    (frames) => {
      total.value = frames.length
      index.value = 0
      playing.value = false
    },
    { deep: false },
  )

  const clearTimer = () => {
    if (timer) {
      clearTimeout(timer)
      timer = null
    }
  }

  /** 推进一帧：到末尾自动停 */
  const advance = () => {
    const frames = resolveFrames()
    if (index.value >= frames.length) {
      playing.value = false
      return
    }
    const nextIndex = Math.min(frames.length, index.value + 1)
    index.value = nextIndex
    if (nextIndex >= frames.length) playing.value = false
  }

  watch([playing, index, speed], () => {
    clearTimer()
    if (!playing.value) return
    const frames = resolveFrames()
    if (index.value >= frames.length) {
      playing.value = false
      return
    }
    timer = setTimeout(advance, Math.max(200, STEP_MS / Math.max(0.5, speed.value)))
  })

  onBeforeUnmount(clearTimer)

  const play = () => {
    const frames = resolveFrames()
    total.value = frames.length
    if (index.value >= frames.length) index.value = 0
    playing.value = frames.length > 0
  }
  const pause = () => { playing.value = false }
  const next = () => {
    playing.value = false
    const frames = resolveFrames()
    index.value = Math.min(frames.length, index.value + 1)
  }
  const reset = () => {
    playing.value = false
    index.value = 0
  }
  const toEnd = () => {
    playing.value = false
    index.value = resolveFrames().length
  }
  /** 跳到第 i 帧（含 i，即已播放 i 条）；越界自动钳制 */
  const jump = (i) => {
    playing.value = false
    const frames = resolveFrames()
    index.value = Math.max(0, Math.min(frames.length, Number(i) || 0))
  }
  const setSpeed = (v) => { speed.value = Number(v) || 1 }

  return { index, total, playing, speed, setSpeed, play, pause, next, reset, toEnd, jump }
}
