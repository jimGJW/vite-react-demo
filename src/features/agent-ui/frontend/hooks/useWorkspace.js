/**
 * useWorkspace.js · AI 工作台四个企业场景的数据装配
 * ===============================================================
 * 视图层只吃这里的 props；请求集中在 client/workspaceClient.js，
 * 形状归一在 views/workspace/workspaceData.js。本 hook 只管「何时拉、拉完放哪」。
 *
 * 【react-hooks v7】所有 setState 都放在 Promise 回调里（异步），
 * 不在 effect 中同步写状态；拉取函数用 useCallback 保持引用稳定。
 */
import { useCallback, useEffect, useState } from 'react'
import {
  fetchKbDocuments, fetchToolCalls, fetchDataMetrics, fetchWorkflows,
  queryData, runWorkflow, searchKb,
} from '@/features/agent-ui/frontend/client/workspaceClient.js'
import { groupKbDocuments, metricOptions } from '@/features/agent-ui/frontend/views/workspace/workspaceData.js'

export const WORKSPACE_TABS = [
  { key: 'knowledge', label: '企业知识库' },
  { key: 'insight', label: '数据洞察' },
  { key: 'workflow', label: '工作流' },
  { key: 'observability', label: '运行记录' },
]

export function useWorkspace() {
  const [activeTab, setActiveTab] = useState('knowledge')

  /* ——— 知识库 ——— */
  const [kb, setKb] = useState({ documents: [], loading: true, error: '' })
  const [keyword, setKeyword] = useState('')
  const [kbResults, setKbResults] = useState(null)
  const [searching, setSearching] = useState(false)

  const loadKb = useCallback(() => {
    fetchKbDocuments().then((res) => {
      setKb({
        documents: res.ok ? (res.data?.documents || []) : [],
        loading: false,
        error: res.ok ? '' : (res.error || '加载失败'),
      })
    })
  }, [])

  useEffect(() => { loadKb() }, [loadKb])

  const doSearch = useCallback(() => {
    const kw = keyword.trim()
    if (!kw) {
      setKbResults(null)
      return
    }
    setSearching(true)
    searchKb(kw).then((res) => {
      setKbResults(res.ok ? res.data : null)
      setSearching(false)
      if (!res.ok) setKb((prev) => ({ ...prev, error: res.error || '检索失败' }))
    })
  }, [keyword])

  const clearSearch = useCallback(() => {
    setKeyword('')
    setKbResults(null)
  }, [])

  /* ——— 数据洞察 ——— */
  const [metrics, setMetrics] = useState({
    options: [], dimensions: [], selected: '', data: null, loading: true, error: '',
  })

  const loadMetrics = useCallback(() => {
    fetchDataMetrics().then((res) => {
      if (!res.ok) {
        setMetrics((prev) => ({ ...prev, loading: false, error: res.error || '加载失败' }))
        return
      }
      const options = metricOptions(res.data?.metrics)
      const first = options[0]
      setMetrics({
        options,
        dimensions: res.data?.dimensions || [],
        selected: first?.key || '',
        data: null,
        loading: Boolean(first),
        error: '',
      })
      /* 首屏就查第一项，用户不用多点一次；问句用的是后端下发的指标名 */
      if (first) {
        queryData(first.question).then((answer) => {
          setMetrics((prev) => ({
            ...prev,
            data: answer.ok ? answer.data : null,
            loading: false,
            error: answer.ok ? '' : (answer.error || '查询失败'),
          }))
        })
      }
    })
  }, [])

  useEffect(() => { loadMetrics() }, [loadMetrics])

  const selectMetric = useCallback((key) => {
    const option = metrics.options.find((item) => item.key === key)
    setMetrics((prev) => ({ ...prev, selected: key, loading: true, error: '' }))
    queryData(option?.question || key).then((res) => {
      setMetrics((prev) => ({
        ...prev,
        data: res.ok ? res.data : null,
        loading: false,
        error: res.ok ? '' : (res.error || '查询失败'),
      }))
    })
  }, [metrics.options])

  /* ——— 工作流 ——— */
  const [flows, setFlows] = useState({ flows: [], instances: [], loading: true, error: '' })
  const [runningId, setRunningId] = useState('')
  const [runResult, setRunResult] = useState(null)
  const [runError, setRunError] = useState('')

  const loadFlows = useCallback(() => {
    fetchWorkflows().then((res) => {
      setFlows({
        flows: res.ok ? (res.data?.workflows || []) : [],
        instances: res.ok ? (res.data?.instances || []) : [],
        loading: false,
        error: res.ok ? '' : (res.error || '加载失败'),
      })
    })
  }, [])

  useEffect(() => { loadFlows() }, [loadFlows])

  const startFlow = useCallback((flow) => {
    setRunningId(flow?.id || '')
    setRunResult(null)
    setRunError('')
    runWorkflow(flow?.id || '', {}).then((res) => {
      setRunningId('')
      setRunResult(res.ok ? res.data : null)
      setRunError(res.ok ? '' : (res.error || '发起失败'))
      if (res.ok) loadFlows()
    })
  }, [loadFlows])

  /* ——— 运行记录 ——— */
  const [obs, setObs] = useState({ calls: [], loading: true, error: '' })

  const loadObs = useCallback(() => {
    fetchToolCalls(10).then((res) => {
      setObs({
        calls: res.ok ? (res.data?.calls || []) : [],
        loading: false,
        error: res.ok ? '' : (res.error || '加载失败'),
      })
    })
  }, [])

  useEffect(() => { loadObs() }, [loadObs])

  return {
    activeTab,
    setActiveTab,
    knowledge: {
      groups: groupKbDocuments(kb.documents),
      documents: kb.documents,
      keyword,
      setKeyword,
      results: kbResults,
      searching,
      loading: kb.loading,
      error: kb.error,
      onSearch: doSearch,
      onClear: clearSearch,
      reload: loadKb,
    },
    insight: {
      options: metrics.options,
      dimensions: metrics.dimensions,
      selected: metrics.selected,
      data: metrics.data,
      loading: metrics.loading,
      error: metrics.error,
      onSelect: selectMetric,
      reload: loadMetrics,
    },
    workflow: {
      flows: flows.flows,
      instances: flows.instances,
      loading: flows.loading,
      error: flows.error,
      runningId,
      runResult,
      runError,
      onRun: startFlow,
      reload: loadFlows,
    },
    observability: {
      calls: obs.calls,
      loading: obs.loading,
      error: obs.error,
      reload: loadObs,
    },
  }
}
