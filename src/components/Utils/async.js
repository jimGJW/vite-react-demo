/**
 * 频率控制与异步 —— 通用工具子集。
 *
 * 本文件由 utils.js 按职责域拆分而来，函数实现逐字保留、未做改写。
 * 对外统一出口见 ./index.js，调用方不需要关心内部如何分文件。
 */

/* =====================================================================
   频率控制
   ===================================================================== */

/**
 * 防抖：wait 内重复调用只执行最后一次
 * @returns 带 .cancel() / .flush()
 */
export function debounce(fn, wait = 300, { leading = false } = {}) {
  let timer = null
  let lastArgs = null
  // 真正执行被防抖的函数，并清空计时器与待执行参数
  const invoke = () => { timer = null; if (lastArgs) fn(...lastArgs); lastArgs = null }
  /**
   * 防抖后的包装函数：记录本次参数并重置计时器，leading 模式下首次调用立即执行。
   * @param {...any} args 调用方传入的参数，原样转交被防抖的函数
   * @returns {void}
   */
  function debounced(...args) {
    lastArgs = args
    if (leading && timer == null) { fn(...args); lastArgs = null }
    if (timer) clearTimeout(timer)
    timer = setTimeout(invoke, wait)
  }
  // 取消防抖：清掉计时器与待执行参数
  debounced.cancel = () => { if (timer) clearTimeout(timer); timer = null; lastArgs = null }
  // 立即执行挂起的调用（若还有未触发的计时器）
  debounced.flush = () => { if (timer) { clearTimeout(timer); invoke() } }
  return debounced
}

/**
 * 节流：wait 内最多执行一次
 * @returns 带 .cancel()
 */
export function throttle(fn, wait = 300, { leading = true, trailing = true } = {}) {
  let lastCallTime = 0
  let timer = null
  let pendingArgs = null
  /**
   * 节流后的调用入口：leading 立即执行一次，trailing 在窗口末尾补一次。
   * @param {...any} args 调用方传入的参数，原样转交被节流的函数
   * @returns {void}
   */
  function throttled(...args) {
    const now = Date.now()
    if (!lastCallTime && !leading) lastCallTime = now
    const remaining = wait - (now - lastCallTime)
    if (remaining <= 0 || remaining > wait) {
      if (timer) { clearTimeout(timer); timer = null }
      lastCallTime = now
      fn(...args)
    } else if (!timer && trailing) {
      pendingArgs = args
      timer = setTimeout(() => {
        lastCallTime = leading ? Date.now() : 0
        timer = null
        if (pendingArgs) fn(...pendingArgs)
        pendingArgs = null
      }, remaining)
    }
  }
  // 取消防抖：清掉计时器与待执行参数
  throttled.cancel = () => { if (timer) clearTimeout(timer); timer = null; pendingArgs = null; lastCallTime = 0 }
  return throttled
}

/** 等待 ms 毫秒 */
export function sleep(ms = 0) {
  return new Promise((resolve) => { setTimeout(resolve, ms) })
}

/**
 * 异步重试
 * @param {() => Promise<any>} fn
 * @param {{times?: number, delay?: number}} options
 */
export async function retry(fn, { times = 3, delay = 0 } = {}) {
  let lastErr
  for (let i = 0; i < times; i += 1) {
    try {
      return await fn()
    } catch (e) {
      lastErr = e
      if (i < times - 1 && delay > 0) {
        await sleep(delay)
      }
    }
  }
  throw lastErr
}
