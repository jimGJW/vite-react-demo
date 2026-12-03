/**
 * frontend/views/chat/ChatComposer.jsx · 底部输入区
 * ===============================================================
 * 【真实产品里这是什么】
 * 聊天窗口最底下那条：左边一个可自动增高的输入框，右边一个发送按钮，
 * 下面一行灰色小字提示快捷键与当前状态。
 *
 * 【为什么要单独抽】
 * 两个案例页的输入区行为完全一致（Enter 发送 / Shift+Enter 换行 / 空内容不发），
 * 而这类细节最容易两边写歪，所以收在一处。
 *
 * 【交互细节】
 *   · 输入框随内容增高，最多 6 行，超出内部滚动；
 *   · Enter 发送、Shift+Enter 换行（与主流 IM 一致）；
 *   · 空内容或生成中，按钮置灰 —— 点不动比点了没反应更诚实；
 *   · 生成中按钮变成加载态，用户知道「在等」。
 *
 * 【边界】
 * 纯受控组件：不自己存内容，值与变更全部由调用方持有。
 */
import { Button, Input } from 'antd'
import { SendOutlined } from '@ant-design/icons'
import './chat-shell.scss'

/**
 * 底部输入区。
 *
 * @param {object} props
 * @param {string} [props.value] 当前输入内容（受控）
 * @param {Function} [props.onChange] 内容变化回调 (value) => void
 * @param {Function} [props.onSend] 发送回调（只传内容，不传事件）
 * @param {string} [props.placeholder] 占位文案
 * @param {boolean} [props.disabled=false] 是否禁用（生成中）
 * @param {boolean} [props.loading=false] 是否显示生成中状态
 * @param {React.ReactNode} [props.hint] 底部提示文字
 * @param {string} [props.sendLabel] 发送按钮的无障碍文案
 * @returns {JSX.Element} 输入区
 */
export function ChatComposer({
  value = '',
  onChange,
  onSend,
  placeholder = '',
  disabled = false,
  loading = false,
  hint = null,
  sendLabel = '发送',
}) {
  /** Enter 发送；Shift+Enter 换行 */
  const handlePressEnter = (event) => {
    if (event.shiftKey) return
    event.preventDefault()
    if (disabled) return
    const text = String(value || '').trim()
    if (!text) return
    onSend?.(text)
  }

  return (
    <div className={`chat-composer${disabled ? ' is-busy' : ''}`}>
      <div className="chat-composer__box">
        <Input.TextArea
          className="chat-composer__input"
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          onPressEnter={handlePressEnter}
          placeholder={placeholder}
          disabled={disabled}
          autoSize={{ minRows: 1, maxRows: 6 }}
          variant="borderless"
          aria-label={'输入消息'}
        />
        <Button
          type="primary"
          shape="circle"
          className="chat-composer__send"
          icon={<SendOutlined />}
          onClick={() => {
            if (disabled) return
            const text = String(value || '').trim()
            if (!text) return
            onSend?.(text)
          }}
          disabled={disabled || !String(value || '').trim()}
          loading={loading}
          aria-label={sendLabel}
        />
      </div>
      {hint ? <div className="chat-composer__hint">{hint}</div> : null}
    </div>
  )
}

export default ChatComposer
