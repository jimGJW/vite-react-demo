/**
 * ChatBot —— 完整对话容器
 * ===============================================================
 * 用法：
 *   // 1) 演示模式（内置模拟后端，开箱即用）
 *   <ChatBot title="AI 助手" />
 *
 *   // 2) 接入真实后端（注入自己的请求封装）
 *   import { createHttpApi } from './ChatBot/api.js'
 *   const api = createHttpApi({ baseURL: '/gateway', getToken: () => token })
 *   <ChatBot api={api} title="AI 助手" userId={uid} />
 *
 *   // 3) 只要逻辑，自己写 UI
 *   const chat = useMessage({ api })
 *
 * ── 渲染性能 ─────────────────────────────────────────────────────
 * 本组件持有 rounds 状态，流式生成时每帧都会重渲染。
 * 为了让重渲染只落在「正在生成的那一条气泡」上：
 *   · Conversation / LeftMessage / AnswerWidget 都是 React.memo；
 *   · 上下文按变化频率拆成 ChatProvider（低频）与 ChatStatusProvider（高频）；
 *   · 传给气泡的回调一律用 useCallback 固定引用。
 * 新增 props 时请保持同样纪律，否则 memo 会失效。
 */

import { useCallback, useMemo, useRef, useState } from 'react'
import { Alert, Button, Input, Space, Tooltip, Typography, message as antdMessage } from 'antd'
import { useI18n } from '@i18n/index.js'
import {
  BulbOutlined,
  ClearOutlined,
  HistoryOutlined,
  PlusOutlined,
  ReloadOutlined,
  RightOutlined,
  RobotOutlined,
  SendOutlined,
  StopOutlined,
  ThunderboltOutlined,
} from '@ant-design/icons'
import { ChatProvider, ChatStatusProvider } from './ChatContext.jsx'
import Conversation from './Message.jsx'
import HistoryList from './HistoryList.jsx'
import useMessage from './useMessage.js'
import { createMockApi } from './mockBackend.js'
import { pickBatch as pickPoolBatch } from './recommendPool.js'
import InputEnhancements from './InputEnhancements.jsx'
import CapabilityToolbox from './CapabilityToolbox.jsx'
import { resolveToolboxAnswer } from '@lib/mobileOld/toolbox.js'
import './ChatBot.scss'

const { Text } = Typography

export default function ChatBot({
  api,
  title: titleProp,
  subtitle: subtitleProp,
  userId,
  head,
  perm,
  placeholder: placeholderProp,
  recommend,
  /**
   * 推荐问三池（移植自 mobile-old）：{ query: [], action: [], knowledge: [] }。
   * 传入后欢迎页推荐问改为「三池轮换」—— 每批三类各取一条，配「换一批」按钮；
   * 不传则回落到 recommend / 内置默认四条。
   */
  recommendPools,
  height = 640,
  className = '',
  /** 是否显示气泡下方工具栏（复制 / 重新生成 / 赞踩） */
  toolBox = true,
  /** 输入框最大字数 */
  maxLength,
  /** 初始轮次（外部已有上下文时直接注入） */
  initialRounds,
  /** 一轮回答结束（收到 stop 帧）时回调 */
  onFinish,
  onError,
  /**
   * 输入栏 v2 增强（opt-in）：图片/视频附件 + 附件非空时空文字可发送 + 文字关注意图提示。
   * 默认关闭，只有 /chatbot 演示页开启，其他复用 ChatBot 的页面零影响。
   */
  inputEnhancements = false,
  /**
   * 助手能力增强（opt-in）：从 mobile-old 接入的能力真正生效——
   * mock 后端注入增强回答解析器（引用角标/用量/工具卡/表单/视频/水印），
   * 头部出现「能力工具箱」入口，点选即在对话里实机演示。
   * 默认关闭；只有 /chatbot 演示页开启，其他复用 ChatBot 的页面零影响。
   */
  agentCaps = false,
}) {
  const { t } = useI18n()
  const title = titleProp ?? t('chatbot.header.title')
  const subtitle = subtitleProp ?? t('chatbot.header.subtitle')
  const placeholder = placeholderProp ?? t('chatbot.input.placeholder')
  // 未注入 api 时默认使用本地模拟后端，保证开箱即可演示。
  // 依赖数组含 agentCaps：开关在挂载期即定（不会来回切），切换时重建 client 是预期的；
  // 稳定开关下 client 引用恒定，不会被放进 Context 后触发全气泡重渲染。
  const mockClient = useMemo(
    () => createMockApi(agentCaps ? { answers: resolveToolboxAnswer } : {}),
    [agentCaps],
  )
  const client = api ?? mockClient

  const contDom = useRef(null)
  const chat = useMessage({ api: client, userId, perm, onError, onFinish, initialRounds, contDom })

  const {
    conversationData: rounds,
    statusLine,
    busy,
    errorText,
    recommend: liveRecommend,
    sessionId,
    shareState,
    updateMessageState,
    postMessage,
    stopFetch,
    creatNewChat,
    reloadConversation,
    clearScreen,
    clearError,
    history,
    historyPage,
    historyTotal,
    historyLoading,
    loadHistory,
    loadDetail,
    deleteHistory,
    clearHistory,
  } = chat

  const [input, setInput] = useState('')
  const [historyOpen, setHistoryOpen] = useState(false)
  const [attachments, setAttachments] = useState([])

  const showWelcome = rounds.length === 0
  const lastRoundIndex = rounds.length - 1

  // v2 增强：附件池非空且文字为空时，合成「上传了 N 个附件」发出（与旧项目一致）
  const hasAttachments = inputEnhancements && attachments.length > 0
  const canSend = Boolean(input.trim()) || hasAttachments

  // 发送当前输入文本（去空格、非忙碌态），清空输入框并派发
  const send = useCallback(() => {
    if (busy) return
    const text = input.trim()
    // 附件非空、文字为空：合成发送文本；有文字时把附件名附在末尾，供 mock 后端回显
    const fileNames = attachments.map((f) => f.name).join('、')
    const payload = text || (fileNames ? `上传了 ${attachments.length} 个附件：${fileNames}` : '')
    if (!payload) return
    setInput('')
    setAttachments([])
    postMessage(payload)
  }, [input, busy, attachments, postMessage])

  const addFiles = useCallback((files) => setAttachments((prev) => [...prev, ...files]), [])
  const removeFile = useCallback((index) => setAttachments((prev) => prev.filter((_, i) => i !== index)), [])

  // 回车发送、Shift+回车换行，且输入法合成中不误触发
  const onKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent?.isComposing) {
      e.preventDefault()
      send()
    }
  }

  // 推荐问题 / 卡片点击：发送对应文本
  const onAsk = useCallback(
    (text) => {
      if (text) postMessage(String(text))
    },
    [postMessage],
  )

  /* 引用稳定的回调：否则所有历史气泡的 memo 都会失效 */
  const reloadLast = useCallback(() => reloadConversation({}), [reloadConversation])

  /** 打开历史抽屉时惰性拉取列表 */
  const openHistory = useCallback(() => {
    setHistoryOpen(true)
    if (!history.length) {
      loadHistory(0).catch(() => antdMessage.error(t('chatbot.history.loadFailed')))
    }
  }, [history.length, loadHistory, t])

  // 加载更多历史记录（分页追加到列表）
  const onLoadMore = useCallback(
    () => loadHistory(historyPage + 1, { append: true }).catch(() => antdMessage.error(t('chatbot.history.moreFailed'))),
    [loadHistory, historyPage, t],
  )

  // 选中某条历史会话并加载其详情，然后关闭抽屉
  const onSelectHistory = useCallback(
    (id) => {
      loadDetail(id).catch(() => antdMessage.error(t('chatbot.history.detailFailed')))
      setHistoryOpen(false)
    },
    [loadDetail, t],
  )

  // 新建对话并关闭历史抽屉
  const onNewChat = useCallback(() => {
    creatNewChat()
    setHistoryOpen(false)
  }, [creatNewChat])

  /* 低频上下文：只在开关 / 回调 / 分享态变化时更新 */
  const ctxValue = useMemo(
    () => ({ toolBox, head, shareState, updateMessageState, api: client, onAsk }),
    [toolBox, head, shareState, updateMessageState, client, onAsk],
  )

  /* 高频上下文：只被「等待中的气泡」消费 */
  const statusValue = useMemo(() => ({ loading: busy, statusLine }), [busy, statusLine])

  // 默认推荐问题（欢迎页空态时展示）
  const defaultRecommend = useMemo(
    () => [
      t('chatbot.recommend.table'),
      t('chatbot.recommend.chart'),
      t('chatbot.recommend.list'),
      t('chatbot.recommend.task'),
    ],
    [t],
  )

  /* 推荐问三池轮换：每批三类各取一条，走完一轮后按池各自重开（见 recommendPool.js）。
     池子以「全部文案拼接串」为指纹；文案变化时用 React 认可的
     「渲染期调整派生 state」模式（对比上一指纹）重开轮换，不在 effect 里 setState。 */
  const poolKey = recommendPools
    ? [
        ...(recommendPools.query ?? []),
        ...(recommendPools.action ?? []),
        ...(recommendPools.knowledge ?? []),
      ].join('\n')
    : ''
  const [poolData, setPoolData] = useState(() => (recommendPools ? pickPoolBatch(recommendPools) : null))
  const [prevPoolKey, setPrevPoolKey] = useState(poolKey)
  if (prevPoolKey !== poolKey) {
    setPrevPoolKey(poolKey)
    setPoolData(recommendPools ? pickPoolBatch(recommendPools) : null)
  }

  // 换一批：带着已展示累积继续抽（三池都走完一轮后自动重开）
  const refreshPoolBatch = useCallback(() => {
    setPoolData((prev) => (recommendPools ? pickPoolBatch(recommendPools, prev?.shown, prev?.last) : null))
  }, [recommendPools])

  const recommends = liveRecommend.length
    ? liveRecommend
    : showWelcome && poolData
      ? poolData.texts
      : showWelcome
        ? recommend ?? defaultRecommend
        : []

  return (
    <ChatProvider value={ctxValue}>
      <ChatStatusProvider value={statusValue}>
        <div className={`cb-root ${className}`} style={{ height }}>
          {/* 头部 */}
          <div className="cb-header">
            <div className="cb-header__title">
              <ThunderboltOutlined className="cb-header__logo" />
              <div>
                <div className="cb-header__main">{title}</div>
                {subtitle ? <div className="cb-header__sub">{subtitle}</div> : null}
              </div>
            </div>
            <Space size={2}>
              {agentCaps && <CapabilityToolbox onPick={onAsk} />}
              <Tooltip title={t('chatbot.header.newChat')}>
                <Button type="text" aria-label={t('chatbot.header.newChat')} icon={<PlusOutlined />} onClick={creatNewChat} />
              </Tooltip>
              <Tooltip title={t('chatbot.header.history')}>
                <Button
                  type="text"
                  aria-label={t('chatbot.header.history')}
                  icon={<HistoryOutlined />}
                  onClick={openHistory}
                />
              </Tooltip>
              {rounds.length > 0 && (
                <Tooltip title={t('chatbot.header.clearScreen')}>
                  <Button
                    type="text"
                    aria-label={t('chatbot.header.clearScreen')}
                    icon={<ClearOutlined />}
                    onClick={clearScreen}
                  />
                </Tooltip>
              )}
            </Space>
          </div>

          {/* 消息区（唯一滚动容器） */}
          <div className="cb-body" ref={contDom}>
            {showWelcome ? (
              <div className="cb-welcome">
                <div className="cb-welcome__badge">
                  <span className="cb-welcome__badge-glow" />
                  <RobotOutlined className="cb-welcome__icon" />
                </div>
                <div className="cb-welcome__title">{t('chatbot.welcome.title', { name: title })}</div>
                <div className="cb-welcome__desc">
                  {t('chatbot.welcome.desc')}
                </div>
              </div>
            ) : (
              rounds.map((round, i) => (
                <Conversation
                  key={round.sessionDetailId || `round-${i}`}
                  data={round}
                  isLast={i === lastRoundIndex}
                  onReload={i === lastRoundIndex ? reloadLast : undefined}
                />
              ))
            )}
          </div>

          {/* 错误提示 */}
          {errorText ? (
            <Alert
              className="cb-alert"
              type="error"
              showIcon
              message={errorText}
              closable
              onClose={clearError}
            />
          ) : null}

          {/* 推荐问题（卡片引导；三池模式下带「换一批」） */}
          {recommends.length > 0 && (
            <div className="cb-recommend">
              <div className="cb-recommend__head">
                <span className="cb-recommend__title">
                  <BulbOutlined aria-hidden="true" />
                  试着这样问
                </span>
                {showWelcome && poolData && (
                  <button
                    type="button"
                    className="cb-recommend__refresh"
                    onClick={refreshPoolBatch}
                    aria-label={t('chatbot.recommend.refresh')}
                  >
                    <ReloadOutlined aria-hidden="true" />
                    <span>{t('chatbot.recommend.refresh')}</span>
                  </button>
                )}
              </div>
              <div className="cb-recommend__grid">
                {recommends.map((q, i) => (
                  <button
                    type="button"
                    key={`${q}-${i}`}
                    className={`cb-recommend__row cb-recommend__row--${i % 3}`}
                    onClick={() => postMessage(q)}
                  >
                    <span className="cb-recommend__idx">{i + 1}</span>
                    <span className="cb-recommend__text">{q}</span>
                    <RightOutlined className="cb-recommend__go" aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* 输入区 */}
          <div className="cb-input">
            <div className="cb-input__main">
              <Input.TextArea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder={placeholder}
                autoSize={{ minRows: 1, maxRows: 4 }}
                maxLength={maxLength}
                className="cb-input__area"
              />
              {inputEnhancements && (
                <InputEnhancements
                  attachments={attachments}
                  onAddFiles={addFiles}
                  onRemoveFile={removeFile}
                  busy={busy}
                  input={input}
                />
              )}
            </div>
            {busy ? (
              <Button type="primary" danger icon={<StopOutlined />} onClick={stopFetch}>
                {t('chatbot.input.stop')}
              </Button>
            ) : (
              <Button type="primary" icon={<SendOutlined />} onClick={send} disabled={!canSend}>
                {t('chatbot.input.send')}
              </Button>
            )}
          </div>

          <Text type="secondary" className="cb-foot">
            {t('chatbot.input.footHint')}
          </Text>

          <HistoryList
            open={historyOpen}
            onClose={() => setHistoryOpen(false)}
            history={history}
            historyTotal={historyTotal}
            loading={historyLoading}
            currentSessionId={sessionId}
            onLoadMore={onLoadMore}
            onSelect={onSelectHistory}
            onDelete={deleteHistory}
            onClear={clearHistory}
            onNewChat={onNewChat}
          />
        </div>
      </ChatStatusProvider>
    </ChatProvider>
  )
}
