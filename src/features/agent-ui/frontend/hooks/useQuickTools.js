/**
 * frontend/hooks/useQuickTools.js · 常用工具目录状态
 * ===============================================================
 * 视图层只准渲染（守卫 agent-boundary），工具目录的拉取/筛选状态放这里：
 * · 名单来自 backend /api/tools（经 client/toolsClient.js），前端不维护第二份；
 * · 挂载后拉一次（工具目录是低频配置，一次请求即可），失败可重试；
 * · 「常用」按后端下发的 calls 排序取前 8，前端只挑不造。
 */
import { useCallback, useEffect, useMemo, useState } from 'react'
import { fetchTools } from '../client/toolsClient.js'

export const TAB_HIGH = '常用'
export const TAB_ALL = '全部'

/** 从后端目录里挑常用：有示例问法、按 calls 降序取前 8 */
function pickPopular(tools) {
  return [...tools]
    .filter((tool) => tool.demo)
    .sort((a, b) => (b.calls || 0) - (a.calls || 0))
    .slice(0, 8)
}

/**
 * @returns {object} { tools, groups, tabs, rows, loading, error, tab, setTab, keyword, setKeyword, reload }
 */
export function useQuickTools() {
  const [tools, setTools] = useState([])
  const [groups, setGroups] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [tab, setTab] = useState(TAB_HIGH)
  const [keyword, setKeyword] = useState('')

  const reload = useCallback(async () => {
    setLoading(true)
    setError('')
    /* 手动重试要绕过 10 秒缓存，后端刚加的工具立刻可见 */
    const res = await fetchTools(true)
    if (res.ok) {
      setTools(res.data.tools || [])
      setGroups((res.data.groups || []).map((g) => g.name))
    } else {
      setError(res.error || '工具目录加载失败')
    }
    setLoading(false)
  }, [])

  /* 挂载即拉一次。与 useConversations 同一套写法：effect 里只发 Promise，
     setState 全放进 then/catch 的异步回调，避免 react-hooks/set-state-in-effect。 */
  useEffect(() => {
    let cancelled = false
    fetchTools().then((res) => {
      if (cancelled) return
      if (res.ok) {
        setTools(res.data.tools || [])
        setGroups((res.data.groups || []).map((g) => g.name))
      } else {
        setError(res.error || '工具目录加载失败')
      }
    }).catch((err) => {
      if (!cancelled) setError(err?.message || String(err))
    })
    return () => { cancelled = true }
  }, [])

  const rows = useMemo(() => {
    const kw = keyword.trim().toLowerCase()
    /* 有搜索词时跨全部分组搜：用户搜「天气」时不该因为停在别的 tab 就找不到。
       没搜索词才按当前 tab（常用 / 联网 / 本地）展示。 */
    let list = kw || tab === TAB_ALL ? tools : tab === TAB_HIGH ? pickPopular(tools) : tools
    if (kw) {
      list = list.filter((tool) => [tool.zh, tool.name, tool.id, tool.demo, tool.group]
        .filter(Boolean).some((v) => String(v).toLowerCase().includes(kw)))
    }
    return list
  }, [tools, tab, keyword])

  const tabs = useMemo(
    () => [TAB_HIGH, TAB_ALL, ...groups.filter((g) => g !== TAB_HIGH && g !== TAB_ALL)],
    [groups],
  )

  return { rows, tabs, loading, error, tab, setTab, keyword, setKeyword, reload }
}
