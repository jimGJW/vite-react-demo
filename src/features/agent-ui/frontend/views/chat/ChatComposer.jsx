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
 *   · 生成中按钮变成加载态，用户知道「在等」；
 *   · 左侧语音按钮（中/英双语、在线+离线双引擎）：识别完成回填并直接发送，
 *     两个案例页共用这一个输入区，所以语音能力一次接入、两边同时生效。
 *
 * 【边界】
 * 纯受控组件：不自己存内容，值与变更全部由调用方持有；语音只产出文字。
 */
import { Button, Input, Tooltip } from 'antd'
import { SendOutlined, StopOutlined } from '@ant-design/icons'
import VoiceMicButton from '@components/VoiceMicButton/index.jsx'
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
 * @param {Function} [props.onStop] 停止生成回调；传了则在生成中把发送按钮换成「停止」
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
  onStop,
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
        <VoiceMicButton
          disabled={disabled}
          onTranscript={(text) => {
            /* 语音转写是「一句话」语义：先回填输入框（让用户看得见说了什么），
               再按正常发送路径交给 Agent —— 与手打后点发送走完全相同的链路。 */
            onChange?.(text)
            onSend?.(text)
          }}
        />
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
        {/* 生成中给「停止」出口：真实产品点发送后必须能反悔，不能让用户干等。
            没传 onStop 时维持原行为（loading 态的发送按钮），历史/回放场景不受影响。 */}
        {loading && onStop ? (
          <Tooltip title={'停止生成'}>
            <Button
              type="primary"
              danger
              shape="circle"
              className="chat-composer__send is-stop"
              icon={<StopOutlined />}
              onClick={() => onStop?.()}
              aria-label={'停止生成'}
            />
          </Tooltip>
        ) : (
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
        )}
      </div>
      {hint ? <div className="chat-composer__hint">{hint}</div> : null}
    </div>
  )
}

export default ChatComposer
