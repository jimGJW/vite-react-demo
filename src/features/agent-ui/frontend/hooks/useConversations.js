/**
 * frontend/hooks/useConversations.js · 会话列表与切换（侧栏的数据源）
 * ===============================================================
 * 【真实产品里这是什么】
 * 就是聊天应用左侧那条「会话栏」：列出历史会话、新建一个、切回某个旧的、
 * 删掉不要的。数据来自服务端的会话中心接口，前端只负责取回来 + 渲染。
 *
 * 【为什么单独一个 Hook】
 * AG-UI 页与 A2UI 页都要这条侧栏，逻辑完全一样（只有 scope 不同），
 * 写两遍必然走样。抽到这里，两页共用一份实现。
 *
 * 【它管什么、不管什么】
 *   管：会话列表、当前会话、历史记录、重命名、删除、刷新列表。
 *   不管：对话内容怎么渲染、协议怎么归约 —— 那是 ChatPanel 与 protocol 层的事。
 *
 * 【一条铁律】
 * threadId 永远来自服务端：列表里的 id 是服务端给的，
 * 切换时也只把 id 原样带回去，不在前端拼、不在前端造。
 *
 * 【收藏为什么在前端】
 * 收藏是「我标星了哪几段会话」的个人偏好，不是会话本身的内容：
 * 后端会话表不该为了一个 UI 标记加字段（真后端不在本仓库，也不该为演示功能改表）。
 * 所以存 localStorage，按 scope 隔离（agui / a2ui 互不串台），SSR 下安全降级为空。
 *
 * 【列表为什么要跟着对话走】
 * 会话的标题与轮次数都是**服务端**算的（首句推导标题、每轮记一条历史）。
 * 所以一轮对话结束后，服务端的会话表已经变了，列表却还是旧的 ——
 * 侧栏那条会一直停在「新对话 / 0 轮」，看起来就是「聊完了但历史里没记录」。
 * 这里用 `markDirty()` 记一个版本号，内容一变就重新拉列表（见下方 revision effect）。
 */
import { useCallback, useEffect, useRef, useState } from 'react'
import { createDefaultSessionClient, migrateLocalSessions } from '../client/sessionClient.js'

/** 收藏键：按 scope 隔离，agui / a2ui 的星标互不串台 */
const favoritesKey = (scope) => `agent-ui-favorites:${scope}`

/**
 * 空会话不进历史列表：点「新建对话」只是要了个 threadId，没发过消息就不算一段对话。
 * 两端列表摘要都带 messageCount（mock 的 listSessions、真后端的 db.list_sessions），
 * 缺省时按 0 处理——宁可暂时不显示，也不要把空壳塞进历史。
 * @param {object} s 会话摘要
 * @returns {boolean}
 */
const hasMessages = (s) => Number(s?.messageCount) > 0

/** 侧栏最多渲染多少条：真后端积累上万条时，全量 DOM 会把浏览器卡死 */
const MAX_VISIBLE_SESSIONS = 200

/**
 * 列表出口统一过滤 + 截断（两处 setSessions 共用）。
 * 按 updatedAt 取最近 N 条；收藏项无论多旧都保留，否则收藏功能在大列表下会「丢星」。
 * @param {Array<object>} list 服务端会话摘要
 * @param {Array<string>} favorites 本域收藏 id
 * @returns {Array<object>} 可渲染的会话
 */
const visibleSessions = (list, favorites = []) => {
  const all = (Array.isArray(list) ? list : []).filter(hasMessages)
  if (all.length <= MAX_VISIBLE_SESSIONS) return all
  const sorted = [...all].sort((a, b) => String(b.updatedAt || '').localeCompare(String(a.updatedAt || '')))
  const keep = new Set(sorted.slice(0, MAX_VISIBLE_SESSIONS).map((s) => s.threadId))
  for (const id of favorites) if (typeof id === 'string') keep.add(id)
  return all.filter((s) => keep.has(s.threadId))
}

/**
 * 读本域收藏 id 列表；SSR / 隐私模式 / 脏数据一律降级为空数组。
 * @param {string} scope 会话域
 * @returns {Array<string>} 收藏的 threadId
 */
const readFavorites = (scope) => {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage?.getItem(favoritesKey(scope))
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed.filter((id) => typeof id === 'string') : []
  } catch {
    return []
  }
}

/**
 * 会话列表 Hook。
 *
 * @param {object} [options]
 * @param {string} [options.scope='agui'] 会话归属域（'agui' | 'a2ui'）
 * @returns {{
 *   sessions: Array<object>, loading: boolean, error: string|null,
 *   refresh: Function, loadHistory: Function, rename: Function, remove: Function,
 *   markDirty: Function, favorites: Array<string>, toggleFavorite: Function,
 * }} 会话状态
 */
export function useConversations({ scope = 'agui' } = {}) {
  const [sessions, setSessions] = useState([])
  /* 初始就是加载态：挂载后要迁移本地历史 + 拉列表（真后端冷启动可达 1.6s），
     这期间必须显示「加载中」而不是「还没有历史会话」—— 后者是误导性的空态。
     放在 useState 初值里而不是 effect 里 setState，规避 set-state-in-effect 规则。 */
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  /* 收藏的 threadId 列表（本地偏好，服务端无此字段） */
  const [favorites, setFavorites] = useState([])
  const favoritesRef = useRef([])
  /* 组件卸载后不要再 setState：切页 / 热更新时最常见的报错来源 */
  const aliveRef = useRef(true)
  useEffect(() => {
    aliveRef.current = true
    return () => { aliveRef.current = false }
  }, [])

  useEffect(() => {
    favoritesRef.current = favorites
  }, [favorites])

  /** 挂载时读本域收藏；放微任务里，避免 effect 同步 setState 与 SSR 注水抖动 */
  useEffect(() => {
    let cancelled = false
    Promise.resolve().then(() => {
      if (!cancelled) setFavorites(readFavorites(scope))
    })
    return () => { cancelled = true }
  }, [scope])

  /**
   * 写入收藏并同步落盘。写失败（隐私模式 / 配额满）时内存收藏仍然生效。
   * @param {Array<string>} next 新的收藏列表
   * @returns {void}
   */
  const writeFavorites = useCallback((next) => {
    favoritesRef.current = next
    setFavorites(next)
    try {
      window.localStorage?.setItem(favoritesKey(scope), JSON.stringify(next))
    } catch {
      /* 浏览器拒写时静默降级为内存收藏 */
    }
  }, [scope])

  /**
   * 收藏 / 取消收藏某段会话（幂等切换）。
   * @param {string} threadId 服务端下发的会话 id
   * @returns {void}
   */
  const toggleFavorite = useCallback((threadId) => {
    if (!threadId) return
    const prev = favoritesRef.current
    writeFavorites(
      prev.includes(threadId)
        ? prev.filter((id) => id !== threadId)
        : [...prev, threadId],
    )
  }, [writeFavorites])

  /**
   * 拉一次会话列表。
   *
   * setState 全部放在 await 之后 —— 同步调用会触发级联渲染
   * （react-hooks v7 的 set-state-in-effect 规则）。
   *
   * @returns {Promise<Array<object>>} 会话摘要数组
   */
  const refresh = useCallback(async () => {
    /* 手动刷新（对话落定 / 重命名 / 删除后）同样要进加载态，避免列表更新期间闪空 */
    setLoading(true)
    const res = await createDefaultSessionClient().list({ scope })
    if (!aliveRef.current) return []
    if (!res.ok) {
      setLoading(false)
      setError(res.error)
      return []
    }
    const list = visibleSessions(res.data?.sessions, favoritesRef.current)
    setSessions(list)
    setLoading(false)
    setError(null)
    return list
  }, [scope])

  /* 挂载即拉一次：先迁移浏览器里的 mock 历史（真后端可用时），再拉列表。
     顺序很重要：先 list 后迁移的话，侧栏这一屏仍是空的，要刷新才看得到。 */
  useEffect(() => {
    let cancelled = false
    migrateLocalSessions(scope).then(() => createDefaultSessionClient().list({ scope })).then((res) => {
      if (cancelled || !aliveRef.current) return
      if (!res.ok) {
        setLoading(false)
        setError(res.error)
        return
      }
      setSessions(visibleSessions(res.data?.sessions, favoritesRef.current))
      setLoading(false)
      setError(null)
    }).catch((err) => {
      /* 任何一环抛错都要落到这里：否则浏览器控制台只剩一条未捕获的 Promise 异常 */
      if (cancelled || !aliveRef.current) return
      setLoading(false)
      setError(err?.message || String(err))
    })
    return () => { cancelled = true }
  }, [scope])

  /**
   * 告诉 Hook「服务端那边会话表变了」，重新拉一次列表。
   *
   * 【为什么需要它】
   * 会话的标题与轮次数是**服务端**算的：首句推导标题、每轮记一条历史。
   * 所以前端发完一轮对话后，服务端的会话表已经变了，列表却还是旧的 ——
   * 表现就是「聊完了，历史里那条还是『新对话』、0 轮」。
   *
   * 前端仍然不自己攒会话内容 —— 它只是收到「服务端那边有更新」这个信号，
   * 再把列表重新拉回来（数据仍然来自服务端接口）。
   *
   * @returns {Promise<Array<object>>} 新的会话摘要数组
   */
  const markDirty = useCallback(() => refresh(), [refresh])

  /**
   * 取某段会话的完整对话记录（回看历史用）。
   * @param {string} threadId 会话 id（服务端下发的）
   * @returns {Promise<object|null>} { threadId, title, history: [...] }
   */
  const loadHistory = useCallback(async (threadId) => {
    if (!threadId) return null
    const res = await createDefaultSessionClient().history({ threadId })
    if (!res.ok) {
      if (aliveRef.current) setError(res.error)
      return null
    }
    if (aliveRef.current) setError(null)
    return res.data
  }, [])

  /**
   * 重命名一段会话。
   * @param {string} threadId 会话 id
   * @param {string} title 新标题
   * @returns {Promise<boolean>} 是否成功
   */
  const rename = useCallback(async (threadId, title) => {
    const res = await createDefaultSessionClient().rename({ threadId, title })
    if (!aliveRef.current) return false
    if (!res.ok) {
      setError(res.error)
      return false
    }
    setError(null)
    await refresh()
    return true
  }, [refresh])

  /**
   * 删除一段会话。
   * @param {string} threadId 会话 id
   * @returns {Promise<boolean>} 是否成功
   */
  const remove = useCallback(async (threadId) => {
    const res = await createDefaultSessionClient().remove({ threadId })
    if (!aliveRef.current) return false
    if (!res.ok) {
      setError(res.error)
      return false
    }
    setError(null)
    /* 删掉的会话不该在收藏里留孤儿 id */
    if (favoritesRef.current.includes(threadId)) {
      writeFavorites(favoritesRef.current.filter((id) => id !== threadId))
    }
    await refresh()
    return true
  }, [refresh, writeFavorites])

  return {
    sessions, loading, error, refresh, loadHistory, rename, remove, markDirty,
    favorites, toggleFavorite,
  }
}
