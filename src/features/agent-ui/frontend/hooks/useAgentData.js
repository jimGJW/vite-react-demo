/**
 * useAgentData.js · 取业务数据（页面挂载时真发一次请求）
 * =================================================================
 * 页面只写：
 *
 *   const { datasets, loading, error } = useAgentData()
 *   ... buildAnswer(input, { datasets })
 *
 * 数字从哪来、mock 还是真接口，都在这一层决定：
 *   · url 以 mock:// 开头 → 从 shared/runtime 注入槽位取模拟 fetch（离线可跑）
 *   · url 换成 /api/metrics → 走浏览器真 fetch，其余代码一行不改
 *
 * ⚠️ 两个演示页现在**不用这个 Hook**：业务数值由后端 Agent 自己查库
 *    （runAgent 只信 backend/data/datasets.js，前端伪造 datasets 也改不了答案）。
 *    这一层保留给「前端自己要看指标」的场景做接口演示。
 *
 * 取数失败不抛错：返回 `{ datasets: null, error }`。
 */
import { useEffect, useState } from 'react'
import { DATA_ENDPOINT, createDataClient, isMockUrl } from '../client/dataClient.js'
import { getMockFetch } from '@/features/agent-ui/shared/runtime.js'

/** 初始态：避免首帧出现 undefined 判断分支 */
const EMPTY = Object.freeze({ datasets: null, dataset: null, stamp: null, loading: true, error: null })

/**
 * 取数 Hook。
 *
 * @param {object} [options]
 * @param {string} [options.url='mock://data/metrics'] 数据端点
 * @param {string} [options.name] 只取某一份指标（不传则全量）
 * @param {boolean} [options.enabled=true] 是否自动取数（SSR / 单测里可关）
 * @returns {{datasets: object|null, dataset: object|null, stamp: string|null,
 *   loading: boolean, error: string|null}} 取数状态
 */
export function useAgentData({ url = DATA_ENDPOINT, name, enabled = true } = {}) {
  const [state, setState] = useState(enabled ? EMPTY : { ...EMPTY, loading: false })

  useEffect(() => {
    if (!enabled) return undefined
    let alive = true
    const client = createDataClient({
      url,
      ...(isMockUrl(url) ? { fetchImpl: getMockFetch() } : {}),
    })
    client.load(name).then((res) => {
      /* 组件已卸载就别再 setState（切页 / 热更新时最常见） */
      if (!alive) return
      setState({
        datasets: res.datasets,
        dataset: res.dataset,
        stamp: res.stamp,
        loading: false,
        error: res.error,
      })
    })
    return () => { alive = false }
  }, [url, name, enabled])

  return state
}
