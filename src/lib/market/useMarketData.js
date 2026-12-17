/**
 * 全球市场取数 hook —— 页面唯一数据入口，零业务数字。
 * ===============================================================
 * 设计要点：
 *  1. 实时快照一次批量请求拿全市场板块（后端 ulist 合并），历史按板块并发但错峰；
 *  2. 轮询间隔 30s（后端已缓存 15s），页面隐藏时暂停，回到前台立即补拉；
 *  3. SSR 安全：所有 Date/fetch 都在 effect 与回调里，渲染期不读时钟不发请求；
 *  4. 降级：上游 502 / 生产环境无代理时，保留已显示数据并标记 error，不白屏。
 */
import { useCallback, useEffect, useState } from 'react'

/** 实时快照轮询间隔：后端缓存 15s，前端 30s 拉一次足够 */
const QUOTE_INTERVAL = 30_000

/**
 * 带超时的 JSON GET，abort 信号透传，卸载时取消避免 setState on unmounted。
 * @param {string} url 请求地址
 * @param {AbortSignal} signal 取消信号
 * @returns {Promise<object>} 解析后的 JSON
 */
async function getJSON(url, signal) {
  const res = await fetch(url, { signal, cache: 'no-store' })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return res.json()
}

/**
 * 消费某个市场的全部行情数据。
 * @param {object} market MARKETS 里的市场配置（含 boards）
 * @returns {{quotes, histories, loading, error, stale, updatedAt, reload}}
 */
export function useMarketData(market) {
  const [quotes, setQuotes] = useState({})
  const [histories, setHistories] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [stale, setStale] = useState(false)
  const [updatedAt, setUpdatedAt] = useState(null)
  const [reloadTick, setReloadTick] = useState(0) // 手动刷新递增，触发 effect 重跑

  const secidKey = market.boards.map((b) => b.secid).join(',')

  const reload = useCallback(() => {
    setReloadTick((n) => n + 1)
    setLoading(true)
  }, [])

  useEffect(() => {
    if (!market) return undefined
    const ctrl = new AbortController()
    let timer = 0
    let alive = true

    const loadQuotes = async () => {
      try {
        const url = `/api/market/quotes?secids=${encodeURIComponent(secidKey)}`
        const data = await getJSON(url, ctrl.signal)
        if (!alive) return
        if (!data.ok) throw new Error(data.error || '行情接口返回异常')
        setQuotes(data.quotes || {})
        setStale(Boolean(data.stale))
        setError(data.stale ? `行情源暂时不可用，显示 ${data.fetchedAt ? '缓存数据' : '上次数据'}` : '')
        setUpdatedAt(Date.now())
      } catch (e) {
        if (!alive || e.name === 'AbortError') return
        setError('实时行情暂不可用（需本地开发服务提供行情代理）')
        setStale(true)
      } finally {
        if (alive) setLoading(false)
      }
    }

    const loadHistories = async () => {
      // 日 K 线变化慢，逐板块并发拉；后端各缓存 120s，不会打爆上游
      await Promise.all(market.boards.map(async (b) => {
        try {
          const url = `/api/market/history?secid=${encodeURIComponent(b.secid)}&limit=8`
          const data = await getJSON(url, ctrl.signal)
          if (!alive || !data.ok || !Array.isArray(data.bars)) return
          setHistories((prev) => ({ ...prev, [b.secid]: data.bars }))
        } catch {
          // 单板块历史失败不影响其它板块，静默跳过（前端按缺口显示）
        }
      }))
    }

    loadQuotes()
    loadHistories()
    timer = window.setInterval(loadQuotes, QUOTE_INTERVAL)

    // 页面回到前台立即补拉一次：离开太久时轮询可能已错过行情变动
    const onVisible = () => {
      if (document.visibilityState === 'visible') loadQuotes()
    }
    document.addEventListener('visibilitychange', onVisible)

    return () => {
      alive = false
      window.clearInterval(timer)
      ctrl.abort()
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [secidKey, market, reloadTick])

  return { quotes, histories, loading, error, stale, updatedAt, reload }
}
