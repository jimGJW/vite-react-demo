/**
 * frontend/views/chat/ChatBubble.jsx · 消息气泡
 * ===============================================================
 * 【真实产品里这是什么】
 * 聊天窗口里的一条消息。两种角色两种形态：
 *   · 用户消息 —— 右对齐、浅蓝灰圆角块、深色字，克制不抢正文（WorkBuddy / Trae 风格）；
 *   · 助手消息 —— 左对齐、透明底像正文一样铺开 + 小头像，代表「Agent 答的内容」。
 * 助手消息可以往里塞卡片（工具调用、人工确认、生成的界面、产物图），
 * 那些卡片是这个气泡的内嵌内容，不是并列的独立气泡。
 *
 * 【为什么不做成「一条行」】
 * 行式排版（角色名 + 内容一行）读起来像日志，不像聊天。
 * 真实产品靠「对齐 + 底色 + 圆角 + 轻量操作」建立对话感，不靠卡片边框。
 *
 * 【边界】
 * 纯渲染：不认识协议、不认识业务。它只管「一条消息长什么样」。
 */
import { Tooltip } from 'antd'
import { DownloadOutlined, RobotOutlined } from '@ant-design/icons'
import { downloadBlob } from '@components/Utils/download.js'
import { CopyButton } from './CopyButton.jsx'
import { MessageText } from './MessageText.jsx'
import './chat-shell.scss'

/**
 * 消息气泡。
 *
 * @param {object} props
 * @param {'user'|'assistant'} [props.role='assistant'] 消息角色
 * @param {string} [props.text] 纯文本内容
 * @param {React.ReactNode} [props.children] 内嵌卡片（工具调用 / 界面 / 产物）
 * @param {React.ReactNode} [props.avatar] 自定义头像（默认按角色取图标）
 * @param {string} [props.meta] 气泡下方的一行小字（时间 / 事件数 / 状态）
 * @param {boolean} [props.copyable=false] 是否显示复制按钮
 * @param {boolean} [props.exportable=false] 是否显示导出按钮（导出为 Markdown 文件）
 * @param {string} [props.exportName] 导出文件名（不含扩展名）
 * @param {boolean} [props.typing=false] 是否显示「正在输入」指示器
 * @param {React.ReactNode} [props.typingText] 打字指示器旁的说明文字
 * @param {string} [props.className] 追加到根节点的类名
 * @returns {JSX.Element} 气泡
 */
export function ChatBubble({
  role = 'assistant',
  text = '',
  children = null,
  avatar = null,
  meta = null,
  copyable = false,
  exportable = false,
  exportName = 'answer',
  typing = false,
  typingText = '',
  className = '',
}) {
  const isUser = role === 'user'

  /** 导出为 Markdown 文件：答复要能带走，而不只是复制一段纯文本 */
  const handleExport = () => {
    const blob = new Blob([`# 对话记录\n\n${text}\n`], { type: 'text/markdown;charset=utf-8' })
    downloadBlob(blob, `${exportName}.md`)
  }

  return (
    <div className={`chat-bubble chat-bubble--${isUser ? 'user' : 'assistant'} ${className}`.trim()}>
      {!isUser ? (
        <div className="chat-bubble__avatar" aria-hidden="true">
          {avatar || <RobotOutlined />}
        </div>
      ) : null}

      <div className="chat-bubble__col">
        <div className="chat-bubble__body">
          {text ? <div className="chat-bubble__text"><MessageText text={text} /></div> : null}
          {children}
          {/* 正在输入：真实产品点完发送必须立刻有反馈，
              否则用户以为没点上（气泡空着最容易误判成「没反应」） */}
          {typing ? (
            <div className="chat-bubble__typing" role="status" aria-live="polite">
              <span className="chat-typing__dot" />
              <span className="chat-typing__dot" />
              <span className="chat-typing__dot" />
              {typingText ? <span className="chat-bubble__typingtext">{typingText}</span> : null}
            </div>
          ) : null}
          {(copyable || exportable) && text ? (
            <div className="chat-bubble__ops">
              {copyable ? <CopyButton text={text} label="复制内容" /> : null}
              {exportable ? (
                <Tooltip title={'导出为 Markdown'}>
                  <button
                    type="button"
                    className="chat-iconbtn"
                    onClick={handleExport}
                    aria-label={'导出为 Markdown'}
                  >
                    <DownloadOutlined />
                  </button>
                </Tooltip>
              ) : null}
            </div>
          ) : null}
        </div>
        {meta ? <div className="chat-bubble__meta">{meta}</div> : null}
      </div>
    </div>
  )
}

export default ChatBubble
