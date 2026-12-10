/**
 * frontend/hooks/useProductionCases.js · 生产案例目录状态
 * ===============================================================
 * 视图层守卫规定 views 只渲染、不碰 client；拉取与派生放这里：
 * · 名单来自真后端 /api/tools（经 toolsClient.js），前端零硬编码；
 * · toolsClient 内部做并发去重 + 短 TTL 缓存，和「实用工具」面板共用一次请求；
 * · 后端没在跑就如实返回 error，由页面显示「需要后端」而不是伪造案例。
 */
import { useCallback, useEffect, useMemo, useState } from 'react'
import { fetchTools } from '../client/toolsClient.js'
import { buildProductionCases, groupProductionCases } from '../views/chat/productionCases.js'

/**
 * @returns {object} { cases, groups, loading, error, reload }
 */
export function useProductionCases() {
  const [tools, setTools] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const reload = useCallback(async () => {
    setLoading(true)
    setError('')
    /* 手动重试绕过缓存，后端刚加的工具立刻可见 */
    const res = await fetchTools(true)
    if (res.ok) {
      setTools(res.data.tools || [])
    } else {
      setError(res.error || '工具目录加载失败')
    }
    setLoading(false)
    return res
  }, [])

  useEffect(() => {
    let cancelled = false
    fetchTools().then((res) => {
      if (cancelled) return
      if (res.ok) setTools(res.data.tools || [])
      else setError(res.error || '工具目录加载失败')
    }).catch((err) => {
      if (!cancelled) setError(err?.message || String(err))
    })
    return () => { cancelled = true }
  }, [])

  const cases = useMemo(() => buildProductionCases(tools), [tools])
  const groups = useMemo(() => groupProductionCases(cases), [cases])

  return { cases, groups, loading, error, reload }
}
