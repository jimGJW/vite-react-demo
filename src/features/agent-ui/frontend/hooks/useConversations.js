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
 * 【列表为什么要跟着对话走】
 * 会话的标题与轮次数都是**服务端**算的（首句推导标题、每轮记一条历史）。
 * 所以一轮对话结束后，服务端的会话表已经变了，列表却还是旧的 ——
 * 侧栏那条会一直停在「新对话 / 0 轮」，看起来就是「聊完了但历史里没记录」。
 * 这里用 `markDirty()` 记一个版本号，内容一变就重新拉列表（见下方 revision effect）。
 */
import { useCallback, useEffect, useRef, useState } from 'react'
import { createDefaultSessionClient } from '../client/sessionClient.js'

/**
 * 会话列表 Hook。
 *
 * @param {object} [options]
 * @param {string} [options.scope='agui'] 会话归属域（'agui' | 'a2ui'）
 * @returns {{
 *   sessions: Array<object>, loading: boolean, error: string|null,
 *   refresh: Function, loadHistory: Function, rename: Function, remove: Function,
 *   markDirty: Function,
 * }} 会话状态
 */
export function useConversations({ scope = 'agui' } = {}) {
  const [sessions, setSessions] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  /* 组件卸载后不要再 setState：切页 / 热更新时最常见的报错来源 */
  const aliveRef = useRef(true)
  useEffect(() => {
    aliveRef.current = true
    return () => { aliveRef.current = false }
  }, [])

  /**
   * 拉一次会话列表。
   *
   * setState 全部放在 await 之后 —— 同步调用会触发级联渲染
   * （react-hooks v7 的 set-state-in-effect 规则）。
   *
   * @returns {Promise<Array<object>>} 会话摘要数组
   */
  const refresh = useCallback(async () => {
    const res = await createDefaultSessionClient().list({ scope })
    if (!aliveRef.current) return []
    if (!res.ok) {
      setLoading(false)
      setError(res.error)
      return []
    }
    const list = Array.isArray(res.data?.sessions) ? res.data.sessions : []
    setSessions(list)
    setLoading(false)
    setError(null)
    return list
  }, [scope])

  /* 挂载即拉一次：侧栏一进来就有内容（请求是异步的，不构成同步 setState） */
  useEffect(() => {
    let cancelled = false
    createDefaultSessionClient().list({ scope }).then((res) => {
      if (cancelled || !aliveRef.current) return
      if (!res.ok) {
        setLoading(false)
        setError(res.error)
        return
      }
      setSessions(Array.isArray(res.data?.sessions) ? res.data.sessions : [])
      setLoading(false)
      setError(null)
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
    await refresh()
    return true
  }, [refresh])

  return {
    sessions, loading, error, refresh, loadHistory, rename, remove, markDirty,
  }
}
