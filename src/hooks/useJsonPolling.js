/**
 * useJsonPolling.js · 看板数据源通用 JSON 轮询 hook
 * ===============================================================
 * 提取自 src/lib/{astro,geo,ocean}/useAstroData.js / useGeoData.js / useOceanData.js
 * 三处逐字重复的 getJSON + usePolling。三看板各自只保留 POLL 间隔表与返回结构。
 *
 * 关键语义（务必保持）：
 *  1. 首屏用 0ms 定时器拉取，不在 effect 里同步 setState
 *     —— react-hooks v7 的 set-state-in-effect 会把同步调用判为级联渲染；
 *  2. AbortError / 卸载后回调一律忽略，避免内存泄漏与卸载后 setState；
 *  3. 页面切到后台时暂停轮询请求，回到前台立即补拉一次
 *     —— 原 astro 注释声称做了这件事，实际只加了 visibilitychange 补拉、
 *        没有真正暂停 interval。三处收敛后统一做对。
 *  4. SSR 下 document 不存在：跳过可见性监听，定时器逻辑保持纯客户端。
 *
 * 返回 { data, error, loading, reload }，与提取前三处完全一致。
 */
import { useCallback, useEffect, useRef, useState } from 'react'

/** 通用 JSON 拉取：带 AbortSignal 与 no-store，非 2xx 抛错 */
export async function getJSON(url, signal) {
  const res = await fetch(url, { signal, cache: 'no-store' })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return res.json()
}

/** 页面是否可见（SSR / 无 document 环境视为可见，保持定时器逻辑不分裂） */
function isVisible() {
  return typeof document === 'undefined' || document.visibilityState !== 'hidden'
}

/**
 * 单源轮询：mount 后立即拉一次，之后按 interval 拉取，后台暂停、回前台补拉。
 * @param {string} path 请求路径
 * @param {number} interval 轮询间隔（毫秒）
 * @returns {{data: any, error: string|null, loading: boolean, reload: Function}}
 */
export function useJsonPolling(path, interval) {
  const [data, setData] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)
  const aliveRef = useRef(true)

  // 单次拉取：成功写 data；AbortError 视为主动取消不算错误
  const load = useCallback(async () => {
    try {
      const d = await getJSON(path)
      if (!aliveRef.current) return
      setData(d)
      setError(d && d.ok === false ? d.error : null)
    } catch (e) {
      if (!aliveRef.current) return
      if (e.name !== 'AbortError') setError(String(e.message || e))
    } finally {
      if (aliveRef.current) setLoading(false)
    }
  }, [path])

  useEffect(() => {
    aliveRef.current = true
    // 首次用 0ms 定时器拉取：异步执行 setState，避开同步调用告警
    const kick = setTimeout(load, 0)
    // 定时器始终在跑，但后台时回调直接跳过请求（不是清掉重建 interval，
    // 避免可见性切换引起 interval 漂移；跳过请求同样达到省流量的目的）
    const timer = setInterval(() => {
      if (isVisible()) load()
    }, interval)
    return () => {
      aliveRef.current = false
      clearTimeout(kick)
      clearInterval(timer)
    }
  }, [load, interval])

  // 标签页切到后台时跳过轮询（见上），回到前台立刻补拉一次
  useEffect(() => {
    if (typeof document === 'undefined') return undefined
    const onVis = () => {
      if (document.visibilityState === 'visible') load()
    }
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [load])

  return { data, error, loading, reload: load }
}
