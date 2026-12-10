/**
 * frontend/hooks/useSessionMeta.js · 会话本地元数据（置顶 / 标签）的状态 Hook
 * ===============================================================
 * 【为什么有这层】
 * 视图层（ConversationSidebar）只管画置顶图标，不许碰 localStorage；
 * 页面层也不该重复写「读整表 → 切值 → 写回 → setState」四步。
 * 所以把存储读写收在这个 hook 里，页面只拿 { meta, togglePin, setTags }。
 *
 * 【与 useConversations 的分工】
 * useConversations 管服务端的会话正文（标题 / 预览 / 轮次数）；
 * 这里只管「我自己的整理习惯」（置顶 / 标签），两者按 threadId 关联、互不覆盖。
 */
import { useCallback, useState } from 'react'
import {
  readAllMeta, togglePin as togglePinStore, setTags as setTagsStore,
} from '../client/sessionMetaClient.js'

/**
 * @param {string} scope 页面域（agui / a2ui）
 * @returns {{meta: object, togglePin: Function, setTags: Function, isPinned: Function}}
 */
export function useSessionMeta(scope) {
  /* lazy 初始化：不在 effect 里同步 setState（react-hooks v7），window 判空在 client 层 */
  const [meta, setMeta] = useState(() => readAllMeta(scope))

  const togglePin = useCallback((threadId) => {
    const next = togglePinStore(scope, threadId)
    setMeta((prev) => ({
      ...prev,
      [threadId]: { ...(prev[threadId] || { pinned: false, tags: [] }), pinned: next },
    }))
  }, [scope])

  const setTags = useCallback((threadId, tags) => {
    const next = setTagsStore(scope, threadId, tags)
    setMeta((prev) => ({
      ...prev,
      [threadId]: { ...(prev[threadId] || { pinned: false, tags: [] }), tags: next },
    }))
  }, [scope])

  const isPinned = useCallback((threadId) => Boolean(meta[threadId]?.pinned), [meta])

  return { meta, togglePin, setTags, isPinned }
}
