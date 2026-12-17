/**
 * 消息气泡层
 * ===============================================================
 * Conversation  —— 渲染「一轮」：1 条提问（右侧）+ 1 条回答（左侧）
 * LeftMessage   —— 助手气泡：AnswerWidget + 工具栏（复制/重生成/赞踩）
 * PendingBubble —— 等待中的占位气泡（单独消费高频的 loading/statusLine）
 * RightMessage  —— 用户气泡
 *
 * 性能约定：本文件所有组件都是 React.memo 的。
 * ChatBot 在流式生成时每帧都会重渲染（它持有 rounds 状态），
 * 靠 memo + 稳定的 props 引用，把重渲染收敛到「正在生成的那一条气泡」。
 * 因此调用方必须保证 onReload 等回调引用稳定（见 ChatBot.jsx 的 useCallback）。
 */

import { memo, useState } from 'react'
import { Avatar, Button, Divider, Tooltip, message as antdMessage } from 'antd'
import { useI18n } from '@i18n/index.js'
import {
  CheckOutlined,
  CopyOutlined,
  DislikeFilled,
  DislikeOutlined,
  LikeFilled,
  LikeOutlined,
  ReloadOutlined,
  RobotOutlined,
  UserOutlined,
} from '@ant-design/icons'
import { useChatContext, useChatStatus } from './ChatContext.jsx'
import AnswerWidget from './AnswerWidget.jsx'
import ThinkingStrip from './ThinkingStrip.jsx'
import AnswerEnrichments, { AnswerWatermark } from './AnswerEnrichments.jsx'
import { NEW_CHAT_MARK } from './chatStream.js'

// 复制文本到剪贴板：优先 navigator.clipboard，失败降级到 execCommand
async function copyText(text) {
  const value = String(text ?? '')
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(value)
      return true
    }
  } catch {
    /* 降级 */
  }
  try {
    const ta = document.createElement('textarea')
    ta.value = value
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(ta)
    return ok
  } catch {
    return false
  }
}

/* ------------------------------------------------------------------ 用户气泡 */

export const RightMessage = memo(function RightMessage({ message }) {
  const { head } = useChatContext()
  return (
    <div className="cb-msg cb-msg--right">
      <div className="cb-bubble cb-bubble--user">{message}</div>
      <Avatar className="cb-avatar cb-avatar--user" size={30} icon={<UserOutlined />}>
        {head}
      </Avatar>
    </div>
  )
})

/* ------------------------------------------------------------ 等待中的占位气泡 */

/**
 * 只有「正在等待回答」的那一条气泡需要实时状态。
 * 把它单独拆出来消费 ChatStatusContext，流式期间状态条每帧更新时，
 * 只有这个组件重渲染，其余历史气泡完全不受影响。
 */
export const PendingBubble = memo(function PendingBubble() {
  const { loading, statusLine } = useChatStatus()
  const { t } = useI18n()
  if (!loading) return null

  return (
    <div className="cb-status" role="status" aria-live="polite">
      {statusLine ? (
        <>
          <span className="cb-status__spinner" aria-hidden="true" />
          <span>{statusLine}</span>
        </>
      ) : (
        <span className="cb-dots" aria-label={t('chatbot.bubble.generating')}>
          <i />
          <i />
          <i />
        </span>
      )}
    </div>
  )
})

/* ------------------------------------------------------------------ 助手气泡 */

export const LeftMessage = memo(function LeftMessage({ data, isLast, roundId, onReload }) {
  const { toolBox = true, updateMessageState, shareState, onAsk, api } = useChatContext()
  const { t } = useI18n()
  const [copied, setCopied] = useState(false)
  /** 点踩原因选项条是否展开（移植自 mobile-old「反馈增加选项」） */
  const [fbOpen, setFbOpen] = useState(false)

  const streamId = data.sessionDetailId || roundId
  const state = data.messageState || ''

  // 点踩原因预设选项：key 会作为 comments 传给服务端
  const FEEDBACK_OPTIONS = [
    { key: 'wrong', label: t('chatbot.feedback.optWrong') },
    { key: 'unrelated', label: t('chatbot.feedback.optUnrelated') },
    { key: 'incomplete', label: t('chatbot.feedback.optIncomplete') },
    { key: 'other', label: t('chatbot.feedback.optOther') },
  ]

  // 复制助手回答文本，成功则短暂提示「已复制」
  const doCopy = async () => {
    const ok = await copyText(data.message)
    if (ok) {
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } else {
      antdMessage.warning(t('chatbot.bubble.copyFailed'))
    }
  }

  // 点赞：再点一次取消；取消时收起原因条
  const doLike = () => {
    updateMessageState?.(streamId, state === '1' ? '' : '1')
    setFbOpen(false)
  }

  // 点踩：首次点踩展开原因选项；再点踩图标取消；已选原因时重新点踩图标展开选项条
  const doDislike = () => {
    if (state === '0') {
      updateMessageState?.(streamId, '')
      setFbOpen(false)
      return
    }
    updateMessageState?.(streamId, '0')
    setFbOpen(true)
  }

  // 选择点踩原因：记录到 comments 并收起选项条
  const pickReason = (key) => {
    updateMessageState?.(streamId, '0', key)
    setFbOpen(false)
  }

  return (
    <div className="cb-msg cb-msg--left">
      <Avatar className="cb-avatar cb-avatar--ai" size={30} icon={<RobotOutlined />} />
      <div className="cb-msg__body">
        {data.message ? (
          <>
            <div className="cb-bubble">
              <AnswerWatermark text={data.watermark} />
              <AnswerWidget
                message={data.message}
                contentType={data.contentType}
                title={data.title}
                taskIds={data.taskIds}
                sessionDetailId={streamId}
                onAsk={onAsk}
                shareState={shareState}
                api={api}
              />
            </div>

            <ThinkingStrip
              elapsedMs={data.elapsedMs}
              steps={data.steps}
              prefixDone={t('chatbot.thinking.donePrefix')}
              prefixPlain={t('chatbot.thinking.plainPrefix')}
              unit={t('chatbot.thinking.unit')}
            />

            {/* 助手能力增强层：引用角标 / 工具卡 / 表单卡 / 视频 / token 用量。
                字段缺省时各子块返回 null，普通业务页零渲染、零影响。 */}
            <AnswerEnrichments data={data} />

            {toolBox && !shareState && (
              <div className="cb-tools">
                <Tooltip title={copied ? t('chatbot.bubble.copied') : t('chatbot.bubble.copy')}>
                  <Button
                    size="small"
                    type="text"
                    aria-label={t('chatbot.bubble.copyAria')}
                    icon={copied ? <CheckOutlined /> : <CopyOutlined />}
                    onClick={doCopy}
                  />
                </Tooltip>

                {isLast && onReload && (
                  <Tooltip title={t('chatbot.bubble.reload')}>
                    <Button
                      size="small"
                      type="text"
                      aria-label={t('chatbot.bubble.reloadAria')}
                      icon={<ReloadOutlined />}
                      onClick={onReload}
                    />
                  </Tooltip>
                )}

                <Tooltip title={t('chatbot.bubble.like')}>
                  <Button
                    size="small"
                    type="text"
                    aria-label={t('chatbot.bubble.likeAria')}
                    aria-pressed={state === '1'}
                    className={state === '1' ? 'is-active' : ''}
                    icon={state === '1' ? <LikeFilled /> : <LikeOutlined />}
                    onClick={doLike}
                  />
                </Tooltip>

                <Tooltip title={t('chatbot.bubble.dislike')}>
                  <Button
                    size="small"
                    type="text"
                    aria-label={t('chatbot.bubble.dislikeAria')}
                    aria-pressed={state === '0'}
                    className={state === '0' ? 'is-active cb-tools__down' : ''}
                    icon={state === '0' ? <DislikeFilled /> : <DislikeOutlined />}
                    onClick={doDislike}
                  />
                </Tooltip>
              </div>
            )}

            {/* 点踩原因选项条：只在踩了且未选原因时展开 */}
            {toolBox && !shareState && state === '0' && fbOpen && (
              <div className="cb-feedback" role="group" aria-label={t('chatbot.feedback.title')}>
                <span className="cb-feedback__title">{t('chatbot.feedback.title')}</span>
                <div className="cb-feedback__opts">
                  {FEEDBACK_OPTIONS.map((opt) => (
                    <button
                      type="button"
                      key={opt.key}
                      className={`cb-feedback__opt ${data.feedbackNote === opt.key ? 'is-active' : ''}`}
                      onClick={() => pickReason(opt.key)}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  className="cb-feedback__close"
                  aria-label={t('chatbot.feedback.close')}
                  onClick={() => setFbOpen(false)}
                >
                  ×
                </button>
              </div>
            )}
          </>
        ) : (
          <PendingBubble />
        )}
      </div>
    </div>
  )
})

/* ------------------------------------------------------------------ 一轮对话 */

export const Conversation = memo(function Conversation({ data, isLast, onReload }) {
  const { t } = useI18n()
  if (data.sessionDetailId === NEW_CHAT_MARK && !data.conversation.length) {
    return (
      <Divider plain className="cb-divider">
        {t('chatbot.divider.newStart')}
      </Divider>
    )
  }

  return (
    <div className="cb-round">
      {data.conversation.map((msg, i) =>
        msg.type === 0 ? (
          <RightMessage key={`u-${i}`} message={msg.message} />
        ) : (
          <LeftMessage
            key={`a-${i}`}
            data={msg}
            isLast={isLast}
            roundId={data.sessionDetailId}
            onReload={onReload}
          />
        ),
      )}
    </div>
  )
})

export default Conversation
