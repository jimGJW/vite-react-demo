/**
 * frontend/views/chat/MessageActions.jsx · 助手回答下方的轻量操作条
 * ===============================================================
 * 【真实产品里这是什么】
 * ChatGPT / Claude 每条回答下面那一排小图标：重新生成、改问、赞、踩、复制。
 * 它们不是「按钮组」而是「对这一轮结果的动作」——所以只跟一轮绑定，
 * 点哪个由调用方决定，本组件不认识协议、不发请求、不碰存储。
 *
 * 【为什么不放进 ChatBubble】
 * ChatBubble 是「一条消息长什么样」的通用件，历史回放、界面单元都在用；
 * 操作条只在「当前会话的实时轮次」出现（历史记录里重生成是没有意义的）。
 * 分开才能各管各的生命周期。
 *
 * 【边界】纯渲染：所有动作通过 props 回调抛出，反馈值从 props 读。
 */
import { Tooltip } from 'antd'
import {
  DislikeOutlined, EditOutlined, LikeOutlined, RedoOutlined,
} from '@ant-design/icons'
import { useState } from 'react'
import { CopyButton } from './CopyButton.jsx'
import './chat-shell.scss'

/**
 * @param {object} props
 * @param {string} props.text 回答文本（复制用）
 * @param {'up'|'down'|null} [props.feedback] 当前反馈值
 * @param {Function} [props.onRate] 反馈 (value) => void
 * @param {Function} [props.onRegenerate] 重新生成 () => void
 * @param {Function} [props.onEdit] 改问重发 () => void
 * @param {boolean} [props.disabled=false] 生成中禁用
 * @param {string} [props.className]
 * @returns {JSX.Element|null} 操作条（没有任何动作时不渲染）
 */
export function MessageActions({
  text = '',
  feedback = null,
  onRate,
  onRegenerate,
  onEdit,
  disabled = false,
  className = '',
}) {
  /* 改问态：点「改问」把问题填进一个小输入框，回车/确认后交给调用方 */
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState('')

  const hasActions = onRate || onRegenerate || onEdit
  if (!hasActions) return null

  const rate = (value) => {
    if (disabled) return
    onRate?.(value)
  }

  return (
    <div className={`msg-actions${className ? ` ${className}` : ''}`}>
      {onEdit ? (
        editing ? (
          <span className="msg-actions__edit">
            <input
              className="msg-actions__input"
              value={draft}
              autoFocus
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && draft.trim()) {
                  onEdit(draft.trim())
                  setEditing(false)
                  setDraft('')
                } else if (e.key === 'Escape') {
                  setEditing(false)
                  setDraft('')
                }
              }}
              aria-label={'修改问题后重新提问'}
            />
            <button
              type="button"
              className="msg-actions__ok"
              disabled={!draft.trim()}
              onClick={() => {
                onEdit(draft.trim())
                setEditing(false)
                setDraft('')
              }}
            >{'发送'}</button>
          </span>
        ) : (
          <Tooltip title={'改问重发'}>
            <button
              type="button"
              className="chat-iconbtn"
              disabled={disabled}
              onClick={() => setEditing(true)}
              aria-label={'改问重发'}
            ><EditOutlined /></button>
          </Tooltip>
        )
      ) : null}

      {onRegenerate ? (
        <Tooltip title={'重新生成'}>
          <button
            type="button"
            className="chat-iconbtn"
            disabled={disabled}
            onClick={() => onRegenerate()}
            aria-label={'重新生成'}
          ><RedoOutlined /></button>
        </Tooltip>
      ) : null}

      {onRate ? (
        <>
          <Tooltip title={feedback === 'up' ? '取消点赞' : '点赞'}>
            <button
              type="button"
              className={`chat-iconbtn${feedback === 'up' ? ' is-active' : ''}`}
              disabled={disabled}
              onClick={() => rate('up')}
              aria-label={'点赞'}
            ><LikeOutlined /></button>
          </Tooltip>
          <Tooltip title={feedback === 'down' ? '取消点踩' : '点踩'}>
            <button
              type="button"
              className={`chat-iconbtn${feedback === 'down' ? ' is-active' : ''}`}
              disabled={disabled}
              onClick={() => rate('down')}
              aria-label={'点踩'}
            ><DislikeOutlined /></button>
          </Tooltip>
        </>
      ) : null}

      {text ? <CopyButton text={text} label="复制回答" /> : null}
    </div>
  )
}

export default MessageActions
