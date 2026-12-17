/**
 * useMessage —— ChatBot 状态机（Bubble 层以下的所有逻辑）
 * ===============================================================
 * 职责：
 *   - 维护 conversationData（按「轮」组织：一轮 = 1 条提问 + 1 条回答）
 *   - 消费流式帧，按 chatStream.js 的三条规则累积 / 收口正文
 *   - 状态条（工具调用进度）、推荐问题、停止生成、重新生成
 *   - 历史会话的列表 / 详情 / 删除
 *   - 赞踩、分享多选
 *
 * 解耦：所有外部依赖（请求封装 api / 权限 perm / 用户信息 userId）均由入参注入，
 *       组件内部不 import 任何业务侧模块。
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  classifyFrame,
  resolveErrorMessage,
  resolveMessageBody,
  shouldAccumulateStreamText,
  shouldClearStatusForText,
  NEW_CHAT_MARK,
} from './chatStream.js'
import { useAutoScroll } from './useAutoScroll.js'
import { useI18n } from '@i18n/index.js'

/** 一条助手消息的初始形态 */
function blankAssistant() {
  return {
    type: 1,
    message: '',
    contentType: null,
    title: null,
    taskIds: [],
    messageState: '',
    sessionDetailId: '',
    /** 计时与步骤流（供 ThinkingStrip 渲染「已完成思考 · 用时 X 秒」） */
    startedAt: null,
    finishedAt: null,
    elapsedMs: null,
    steps: [],
    /**
     * 助手能力增强字段（opt-in：只有传入 answers 解析器的 mock 后端才会吐，
     * Message 层按字段是否存在渲染对应 UI；普通业务页这些字段恒为空，零影响）。
     * refs=引用角标来源 / usage=token 用量 / toolCall=工具调用闭环 /
     * form=表单填充卡 / video=视频附件 / watermark=合规水印。
     */
    refs: [],
    usage: null,
    toolCall: null,
    form: null,
    video: null,
    watermark: null,
  }
}

/** stop 帧 message 里的增强字段 → 助手消息 patch（只挑存在字段，透传不加工） */
const ENRICHMENT_MESSAGE_FIELDS = ['refs', 'usage', 'toolCall', 'form', 'video', 'watermark']
function pickMessageEnrichments(delta = {}) {
  const out = {}
  for (const key of ENRICHMENT_MESSAGE_FIELDS) {
    if (delta[key] != null) out[key] = delta[key]
  }
  return out
}

/** 服务端历史记录 → 轮次结构 */
export function recordsToRounds(records = []) {
  if (!Array.isArray(records)) return []

  // 形态一：扁平消息（{ type: 0|1, message }）—— 按 0/1 配对分组
  if (records.length && records.every((r) => r && typeof r === 'object' && 'type' in r)) {
    const rounds = []
    let current = null
    records.forEach((m) => {
      if (m.type === 0 || !current) {
        current = { sessionDetailId: m.sessionDetailId || '', sessionId: m.sessionId, conversation: [] }
        rounds.push(current)
      }
      current.conversation.push(
        m.type === 0
          ? { type: 0, message: m.message ?? '' }
          : { ...blankAssistant(), ...m },
      )
    })
    return rounds
  }

  // 形态二：Q/A 记录
  return records.map((rec, i) => ({
    sessionDetailId: rec.sessionDetailId || `detail-${i}`,
    sessionId: rec.sessionId,
    conversation: [
      { type: 0, message: rec.question ?? '' },
      {
        ...blankAssistant(),
        message: rec.answer ?? '',
        contentType: rec.contentType ?? null,
        title: rec.title ?? null,
        taskIds: rec.taskIds ?? [],
        messageState: rec.messageState ?? '',
        sessionDetailId: rec.sessionDetailId || `detail-${i}`,
      },
    ],
  }))
}

/**
 * @param {object} options
 * @param {object} options.api        createHttpApi / createMockApi 的产物（必传）
 * @param {string} [options.userId]
 * @param {object} [options.perm]     权限：{ canChat(): boolean, onDenied?(): void }
 * @param {(msg:string, raw:any)=>void} [options.onError]  错误上报
 * @param {(result:object)=>void} [options.onFinish]       一轮回答结束（stop 帧）时回调
 * @param {Array} [options.initialRounds] 初始轮次（外部已有上下文时直接注入）
 * @param {{current:HTMLElement|null}} [options.contDom] 滚动容器 ref
 */
export function useMessage({
  api,
  userId,
  perm,
  onError,
  onFinish,
  initialRounds,
  contDom: externalContDom,
} = {}) {
  const [rounds, setRounds] = useState(() => (Array.isArray(initialRounds) ? initialRounds : []))
  const [statusLine, setStatusLine] = useState('')
  const [fetchState, setFetchState] = useState('idle') // idle | loading | streaming
  const [recommend, setRecommend] = useState([])
  const [sessionId, setSessionId] = useState(null)
  const [shareState, setShareState] = useState(false)
  const [chatIdArray, setChatIdArrayState] = useState([])
  const [errorText, setErrorText] = useState('')

  const [history, setHistory] = useState([])
  const [historyPage, setHistoryPage] = useState(0)
  const [historyTotal, setHistoryTotal] = useState(0)
  const [historyLoading, setHistoryLoading] = useState(false)

  const roundsRef = useRef(rounds)
  const sessionIdRef = useRef(sessionId)
  const prevSessionIdRef = useRef(null)
  const abortRef = useRef(null)
  const seqRef = useRef(0)
  const innerContDom = useRef(null)
  /* 优先使用外部传入的 ref（避免把 ref 混进 hook 返回对象，便于 React Compiler 静态分析） */
  const contDom = externalContDom || innerContDom

  const { t } = useI18n()

  /* 回调收进 ref：调用方即使传内联函数，也不会让 postMessage 每次换引用，
     从而保住下游 useContext / React.memo 的稳定性（流式期间不整屏重渲染） */
  const permRef = useRef(perm)
  const onErrorRef = useRef(onError)
  const onFinishRef = useRef(onFinish)
  useEffect(() => {
    permRef.current = perm
    onErrorRef.current = onError
    onFinishRef.current = onFinish
  }, [perm, onError, onFinish])

  useEffect(() => { roundsRef.current = rounds }, [rounds])
  useEffect(() => { sessionIdRef.current = sessionId }, [sessionId])

  /* ------------------------------------------------------------ 结构更新 */

  // 局部更新某轮的助手消息（仅作用于末条 type=1）
  const patchAssistant = useCallback((roundIdx, patch) => {
    setRounds((prev) =>
      prev.map((round, i) => {
        if (i !== roundIdx) return round
        const conversation = [...round.conversation]
        const last = conversation.length - 1
        if (last < 0 || conversation[last].type !== 1) return round
        const next = typeof patch === 'function' ? patch(conversation[last]) : patch
        conversation[last] = { ...conversation[last], ...next }
        return { ...round, conversation }
      }),
    )
  }, [])

  // 在指定轮末追加一条空助手消息，开始流式渲染
  const appendAssistant = useCallback((roundIdx) => {
    setRounds((prev) =>
      prev.map((round, i) =>
        i === roundIdx
          ? { ...round, conversation: [...round.conversation, { ...blankAssistant(), startedAt: Date.now() }] }
          : round,
      ),
    )
  }, [])

  /* 智能吸底：仅在用户停留底部时跟随新内容，向上翻看历史时不再被拽回 */
  const { scrollToBottom, pinToBottom } = useAutoScroll(contDom, rounds)

  /* ------------------------------------------------------------ 发消息 */

  /**
   * 发起一轮对话（发送 / 重新生成共用同一入口）。
   *
   * 流程：权限校验 → 中断上一轮 → 追加提问轮 → 追加空助手消息 → 调 api.sendChat，
   * 逐帧消费流式内容（状态条 / 步骤流 / 错误 / 正文），收到 stop 帧时收口正文并回调 onFinish。
   *
   * @param {string} rawQuestion 提问文本；重新生成时传空串即可
   * @param {object} [options]
   * @param {boolean} [options.regenerate=false] 是否为「重新生成」（用最后一轮的问题重跑）
   * @param {string} [options.sessionDetailId=''] 服务端会话明细 id
   * @param {string} [options.continuedId=''] 续写上下文 id
   * @returns {Promise<void>} 一轮结束（或被中断）后 resolve
   */
  const postMessage = useCallback(
    async (rawQuestion, options = {}) => {
      const { regenerate = false, sessionDetailId = '', continuedId = '' } = options
      const question = String(rawQuestion ?? '').trim()
      if (!question && !regenerate) return
      const gate = permRef.current
      if (gate?.canChat && !gate.canChat()) {
        gate.onDenied?.()
        return
      }

      abortRef.current?.abort()
      const controller = new AbortController()
      abortRef.current = controller
      const seq = ++seqRef.current

      const list = roundsRef.current
      let roundIdx
      let actualQuestion = question

      if (regenerate) {
        roundIdx = list.length - 1
        if (roundIdx < 0) return
        const round = list[roundIdx]
        actualQuestion = round?.conversation?.find((m) => m.type === 0)?.message ?? ''
        setRounds((prev) =>
          prev.map((r, i) =>
            i === roundIdx ? { ...r, conversation: r.conversation.filter((m) => m.type === 0) } : r,
          ),
        )
      } else {
        roundIdx = list.length
        setRounds((prev) => [
          ...prev,
          {
            sessionDetailId,
            sessionId: sessionIdRef.current ?? undefined,
            conversation: [{ type: 0, message: question }],
          },
        ])
      }

      appendAssistant(roundIdx)
      pinToBottom('smooth')
      setFetchState('loading')
      setStatusLine('')
      setRecommend([])
      setErrorText('')

      let streamed = ''
      // 局部更新助手消息的快捷方式（绑定当前轮下标）
      const patch = (p) => patchAssistant(roundIdx, p)

      try {
        await api.sendChat(
          {
            question: actualQuestion,
            sessionId: sessionIdRef.current ?? null,
            continuedId,
            regenerate,
            sessionDetailId,
          },
          {
            signal: controller.signal,
            onFrame: (frame) => {
              if (seq !== seqRef.current) return
              const c = classifyFrame(frame)

              if (c.kind === 'status') {
                if (c.state === 'body-reset') {
                  streamed = ''
                  patch({ message: '' })
                }
                if (c.message) setStatusLine(c.message)
                else if (c.state === 'body-reset') setStatusLine('')
                return
              }

              if (c.kind === 'steps') {
                // 思考过程步骤流：一次性覆盖（后端已按时间顺序给出）
                patch({ steps: Array.isArray(c.steps) ? c.steps : [] })
                return
              }

              if (c.kind === 'error') {
                const msg = resolveErrorMessage(c.code, t)
                setStatusLine('')
                setErrorText(msg)
                onErrorRef.current?.(msg, c.code)
                return
              }

              if (c.kind !== 'content') return

              if (frame.sessionId) setSessionId(frame.sessionId)
              if (Array.isArray(frame.recommend) && frame.recommend.length) setRecommend(frame.recommend)
              if (shouldClearStatusForText(c.delta, c.finishReason)) setStatusLine('')

              if (shouldAccumulateStreamText(c.delta, c.finishReason)) {
                streamed += c.delta.content
                setFetchState('streaming')
                patch({ message: streamed })
                return
              }

              if (c.finishReason === 'stop') {
                const body = resolveMessageBody({
                  delta: c.delta,
                  finishReason: c.finishReason,
                  streamedText: streamed,
                })
                const contentType = c.delta?.contentType ?? null
                const detailId = frame.sessionDetailId || sessionDetailId
                const finishedAt = Date.now()
                patch((m) => ({
                  message: body ?? '',
                  contentType,
                  title: c.delta?.title ?? null,
                  taskIds: c.delta?.taskIds ?? [],
                  sessionDetailId: detailId,
                  finishedAt,
                  elapsedMs: m.startedAt ? finishedAt - m.startedAt : null,
                  ...pickMessageEnrichments(c.delta),
                }))
                setStatusLine('')
                setFetchState('idle')
                onFinishRef.current?.({
                  question: actualQuestion,
                  answer: body ?? '',
                  contentType,
                  sessionId: frame.sessionId || sessionIdRef.current,
                  sessionDetailId: detailId,
                })
              }
            },
          },
        )
      } catch (err) {
        if (err?.name !== 'AbortError') {
          const msg = err?.name === 'TimeoutError' ? t('chatbot.error.timeout') : t('chatbot.error.failed')
          setErrorText(msg)
          onErrorRef.current?.(msg, err)
          patch((m) => (m.message ? {} : { message: streamed || t('chatbot.error.interrupted') }))
        }
      } finally {
        if (seq === seqRef.current) {
          setFetchState('idle')
          setStatusLine('')
        }
      }
    },
    [api, appendAssistant, patchAssistant, pinToBottom, t],
  )

  /* ------------------------------------------------------------ 停止 / 重生成 */

  /**
   * 停止当前生成：中断本地请求并通知服务端停止，再复位 fetchState 与状态条。
   * @returns {Promise<void>} 服务端停止接口返回后 resolve（失败不影响本地中断）
   */
  const stopFetch = useCallback(async () => {
    abortRef.current?.abort()
    abortRef.current = null
    seqRef.current += 1
    setFetchState('idle')
    setStatusLine('')
    try {
      await api?.post?.(api.endpoints.stopGenerating, {})
    } catch {
      /* 停止接口失败不影响本地中断 */
    }
  }, [api])

  // 以最后一轮的问题重新生成回答
  const reloadConversation = useCallback(
    (payload = {}) => postMessage(payload.question ?? '', { regenerate: true, ...payload }),
    [postMessage],
  )

  /* ------------------------------------------------------------ 新对话 */

  /**
   * 开启一个新对话：追加一个空的分隔轮并清空 sessionId。
   * 再次点击则撤销该分隔轮并恢复原上下文（用于「再点一次退出新对话」）。
   */
  const creatNewChat = useCallback(() => {
    const list = roundsRef.current
    const last = list[list.length - 1]

    // 再次点击 → 撤销分隔条并恢复原上下文
    if (last && last.sessionDetailId === NEW_CHAT_MARK && !last.conversation.length) {
      setRounds((prev) => prev.slice(0, -1))
      setSessionId(prevSessionIdRef.current)
      return
    }

    prevSessionIdRef.current = sessionIdRef.current
    setRounds((prev) => [...prev, { sessionDetailId: NEW_CHAT_MARK, conversation: [] }])
    setSessionId(null)
    setRecommend([])
    setStatusLine('')
  }, [])

  /* ------------------------------------------------------------ 赞踩 */

  /**
   * 赞 / 踩：更新该条助手消息的 messageState，并同步到服务端。
   * @param {string} detailId 目标消息的 sessionDetailId
   * @param {string} state 目标状态（'1' 赞 / '0' 踩 / '' 取消）
   * @param {string} [comments=''] 反馈备注（点踩原因的选项 key，移植自 mobile-old
   *   的「反馈增加选项」：空串表示只表态不选原因）
   */
  const updateMessageState = useCallback(
    async (detailId, state, comments = '') => {
      setRounds((prev) =>
        prev.map((round) => ({
          ...round,
          conversation: round.conversation.map((m) =>
            m.type === 1 && (m.sessionDetailId === detailId || (!m.sessionDetailId && !detailId))
              ? { ...m, messageState: state, feedbackNote: comments || '' }
              : m,
          ),
        })),
      )
      try {
        await api?.post?.(api.endpoints.commentStatus, {
          messageState: state,
          sessionDetailId: detailId,
          comments,
        })
      } catch {
        /* 忽略 */
      }
    },
    [api],
  )

  /* ------------------------------------------------------------ 分享多选 */

  // 分享多选：加入 / 移除一条消息 id（已存在则不重复加入）
  const setChatIdArray = useCallback(async (type, id) => {
    setChatIdArrayState((prev) =>
      type === 'add' ? (prev.includes(id) ? prev : [...prev, id]) : prev.filter((x) => x !== id),
    )
    return true
  }, [])

  /* ------------------------------------------------------------ 历史会话 */

  /**
   * 拉取历史会话列表（分页）。
   * @param {number} [page=0] 页码，从 0 开始
   * @param {object} [options]
   * @param {boolean} [options.append=false] true 时追加到已有列表（翻页），false 时替换
   * @returns {Promise<Array>} 本页的会话列表
   */
  const loadHistory = useCallback(
    async (page = 0, { append = false } = {}) => {
      setHistoryLoading(true)
      try {
        const res = await api.get(api.endpoints.historyList, { page })
        const list = res?.data ?? []
        setHistory((prev) => (append ? [...prev, ...list] : list))
        setHistoryPage(page)
        setHistoryTotal(res?.pagetotal ?? 0)
        return list
      } finally {
        setHistoryLoading(false)
      }
    },
    [api],
  )

  /**
   * 加载某个历史会话的详情：把服务端记录转成轮次结构并替换当前对话。
   * @param {string} targetSessionId 目标会话 id
   * @returns {Promise<void>} 加载完成后 resolve
   */
  const loadDetail = useCallback(
    async (targetSessionId) => {
      setFetchState('loading')
      try {
        const res = await api.get(api.endpoints.detailList, { sessionId: targetSessionId, page: 0 })
        setRounds(recordsToRounds(res?.data ?? []))
        setSessionId(targetSessionId)
        setStatusLine('')
        setRecommend([])
      } finally {
        setFetchState('idle')
      }
    },
    [api],
  )

  /**
   * 删除单个历史会话：调服务端删除接口，并从本地列表移除。
   * @param {string} targetSessionId 要删除的会话 id
   * @returns {Promise<void>} 删除完成后 resolve
   */
  const deleteHistory = useCallback(
    async (targetSessionId) => {
      await api.del(api.endpoints.deleteHistory, { sessionId: targetSessionId })
      setHistory((prev) => prev.filter((s) => s.sessionId !== targetSessionId))
      setHistoryTotal((t) => Math.max(0, t - 1))
    },
    [api],
  )

  /**
   * 清空全部历史会话：逐个调用删除接口（单个失败不影响其余），最后清空本地列表。
   * @returns {Promise<void>} 全部删除请求结束后 resolve
   */
  const clearHistory = useCallback(async () => {
    const all = [...history]
    await Promise.all(all.map((s) => deleteHistory(s.sessionId).catch(() => {})))
    setHistory([])
    setHistoryTotal(0)
  }, [history, deleteHistory])

  /* ------------------------------------------------------------ 初始化 */

  useEffect(() => () => abortRef.current?.abort(), [])

  /** 清空当前屏幕（不删除服务端历史） */
  const clearScreen = useCallback(() => {
    abortRef.current?.abort()
    abortRef.current = null
    seqRef.current += 1
    setRounds([])
    setRecommend([])
    setStatusLine('')
    setFetchState('idle')
    setErrorText('')
  }, [])

  // 清除当前错误提示文案
  const clearError = useCallback(() => setErrorText(''), [])

  const busy = fetchState !== 'idle'

  return useMemo(
    () => ({
      userId,
      conversationData: rounds,
      statusLine,
      fetchState,
      busy,
      errorText,
      recommend,
      sessionId,
      postMessage,
      stopFetch,
      creatNewChat,
      reloadConversation,
      updateMessageState,
      shareState,
      setShareState,
      chatIdArray,
      setChatIdArray,
      history,
      historyPage,
      historyTotal,
      historyLoading,
      loadHistory,
      loadDetail,
      deleteHistory,
      clearHistory,
      clearScreen,
      clearError,
      scrollToBottom,
      pinToBottom,
    }),
    [
      userId, rounds, statusLine, fetchState, busy, errorText, recommend, sessionId,
      postMessage, stopFetch, creatNewChat, reloadConversation,
      updateMessageState, shareState, chatIdArray, setChatIdArray,
      history, historyPage, historyTotal, historyLoading, loadHistory, loadDetail,
      deleteHistory, clearHistory, clearScreen, clearError,
      scrollToBottom, pinToBottom,
    ],
  )
}

export default useMessage
