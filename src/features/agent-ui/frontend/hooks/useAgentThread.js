/**
 * frontend/hooks/useAgentThread.js · 会话 id（threadId）的状态与持久化
 * ===============================================================
 * 【为什么需要这个 Hook】
 * 会话 id 是「后端下发、前端保管」的东西，完整链路有四步：
 *   ① 首次进入对话 → 向前端会话接口要一份（后端分配，本仓库是 mock://agent/session）；
 *   ② 之后每一轮请求都把 id 原样带回去；
 *   ③ 刷新页面 → 把上次那个作为「续用请求」交给后端：后端认就复用，不认就换新的；
 *   ④ 每轮响应里后端都会回传权威 id，与本地不一致时以服务端为准（本地那份可能已过期）。
 *
 * 【它替页面挡掉了什么】
 * 页面里不再出现 `threadId: 'thr_chat'` 这类硬编码 ——
 * 那个常量让「多轮靠同一个 id 串联上下文」这件事看着成立，其实从没被验证过：
 * 客户端写死的 id 撞车、刷新接不上、还能伪造别人的会话。
 *
 * 【FE-09 · 前端学习注意点：标识符只能来自后端】
 * 现象：前端向后端申请 threadId，之后每轮原样带回；runId / surfaceId 同样由服务端分配
 *       （请求里留空表示「你分配」）。本地那份 threadId 只当「续用请求」的提示。
 * 为什么：会话 id 是服务端上下文（历史、权限、配额）的唯一钥匙，界面叫什么、这一轮是哪一轮
 *       也该服务端命名 —— 客户端自己造，等于把上下文归属权落到浏览器手里：
 *       撞车、刷新接不上、还能伪造别人的会话 id 去读别人的上下文。
 * 判断标准：前端代码里出现 `threadId: 'thr_xxx'` 字面量，或自己造 `run_${n}` / `chat_${n}`，都是错的 ——
 *       三个 id 只能来自接口响应；服务端回传的才是权威值，本地那份过期就换掉。
 *       前端自己的 turn.id（React key）与 scope / output（请求参数）不算在内。
 * 真项目等价物：POST /api/agent/session 的响应体，或首次 run 响应里的 session 字段；
 *       AG-UI 的 RUN_STARTED 帧自带 threadId / runId，A2UI 的 beginRendering 带 surfaceId。
 * 关联守卫：agent-boundary.test.mjs「前端不许自造标识符」、agent-mock.test.mjs 会话端点用例。
 */
import { useCallback, useEffect, useRef, useState } from 'react'
import { createDefaultSessionClient, localThreadId, threadStorageKey } from '../client/sessionClient.js'

/**
 * 读本地记着的会话 id（只是「续用请求」的提示，未必还有效）。
 * @param {string} scope 会话归属域
 * @returns {string|null} threadId
 */
function readStored(scope) {
  try {
    if (typeof window === 'undefined') return null
    return window.localStorage.getItem(threadStorageKey(scope)) || null
  } catch {
    return null
  }
}

/**
 * 记下服务端确认过的会话 id。
 * @param {string} id threadId
 * @param {string} scope 会话归属域
 * @returns {void}
 */
function writeStored(id, scope) {
  try {
    if (typeof window === 'undefined') return
    window.localStorage.setItem(threadStorageKey(scope), id)
  } catch {
    /* 隐私模式 / 配额满：不影响主流程 */
  }
}

/**
 * 清掉本地记着的会话 id。
 * @param {string} scope 会话归属域
 * @returns {void}
 */
function clearStored(scope) {
  try {
    if (typeof window === 'undefined') return
    window.localStorage.removeItem(threadStorageKey(scope))
  } catch {
    /* 同上 */
  }
}

/**
 * 会话 id Hook。
 *
 * @param {string} [scope='agui'] 会话归属域（'agui' | 'a2ui'）
 * @returns {{threadId: string|null, source: string|null, loading: boolean, error: string|null,
 *   ensureThread: Function, adoptThread: Function, resetThread: Function}} 会话状态
 */
export function useAgentThread(scope = 'agui') {
  const [state, setState] = useState(() => ({
    threadId: null, source: null, loading: true, error: null,
  }))
  /* 最新会话 id：事件回调里要读它，不能读 state（会闭包住旧值） */
  const threadRef = useRef(null)
  /* 正在进行的会话申请：并发调用时复用同一个 Promise，不会重复申请 */
  const pendingRef = useRef(null)

  /**
   * 收下服务端给的会话 id（服务端是权威，本地那份作废就换掉）。
   * @param {string} id threadId
   * @param {string} [source='backend'] 来源标记
   * @returns {void}
   */
  const adopt = useCallback((id, source = 'backend') => {
    if (!id) return
    threadRef.current = id
    writeStored(id, scope)
    setState((prev) => (prev.threadId === id
      ? { ...prev, loading: false, error: null }
      : { threadId: id, source, loading: false, error: null }))
  }, [scope])

  /**
   * 向后端申请一段会话（同一时刻只会有一次在飞）。
   * @returns {Promise<string>} threadId（失败时给一个本地占位 id，服务端不认会换成它自己的）
   */
  const request = useCallback(() => {
    if (pendingRef.current) return pendingRef.current
    pendingRef.current = createDefaultSessionClient()
      .open({ resume: readStored(scope), scope })
      .then((res) => {
        pendingRef.current = null
        if (res.ok) {
          adopt(res.session.threadId, 'backend')
          return res.session.threadId
        }
        /* 兜底：后端还没实现会话接口时也不至于整页不可用。
           这个占位 id 服务端并不认识，服务端会在下一轮请求里换成它自己发的那个。 */
        const fallback = localThreadId()
        threadRef.current = fallback
        setState((prev) => ({ ...prev, threadId: fallback, source: 'local', loading: false, error: res.error }))
        return fallback
      })
      .catch((err) => {
        pendingRef.current = null
        const fallback = localThreadId()
        threadRef.current = fallback
        setState((prev) => ({
          ...prev, threadId: fallback, source: 'local', loading: false, error: err?.message || String(err),
        }))
        return fallback
      })
    return pendingRef.current
  }, [adopt, scope])

  /**
   * 确保手里有一个可用的会话 id：没有就向后端申请。
   * @returns {Promise<string>} threadId
   */
  const ensureThread = useCallback(() => {
    if (threadRef.current) return Promise.resolve(threadRef.current)
    return request()
  }, [request])

  /**
   * 新开一段会话：本地那份作废，重新向后端要一个。
   * @returns {Promise<string>} 新的 threadId
   */
  const resetThread = useCallback(() => {
    threadRef.current = null
    clearStored(scope)
    setState((prev) => ({ ...prev, threadId: null, source: null, loading: true, error: null }))
    return request()
  }, [request, scope])

  /**
   * 切换到另一段已存在的会话（侧栏点历史会话时用）。
   *
   * 这里**不自己造 id**：传进来的 threadId 必须来自服务端下发的会话列表。
   * 前端只做「把它记下来 + 存到本地」，下一轮请求原样带回去，
   * 服务端认不认由服务端说了算（不认就会换新并回传，前端 adopt 覆盖）。
   *
   * @param {string} threadId 服务端下发的会话 id
   * @returns {string} 记下的 id
   */
  const switchThread = useCallback((threadId) => {
    const id = String(threadId || '').trim()
    if (!id) return ''
    threadRef.current = id
    writeStored(id, scope)
    setState((prev) => ({
      ...prev,
      threadId: id,
      /* 来源标成 'history'：这是从服务端列表里挑出来的，不是接口当场下发的 */
      source: prev.source === 'backend' ? 'backend' : 'history',
      loading: false,
      error: null,
    }))
    return id
  }, [scope])

  /* 挂载即申请一次：让「threadId 由后端下发」这一步在 console 里看得见 */
  useEffect(() => {
    request()
  }, [request])

  return {
    threadId: state.threadId,
    source: state.source,
    loading: state.loading,
    error: state.error,
    ensureThread,
    adoptThread: adopt,
    resetThread,
    switchThread,
  }
}
