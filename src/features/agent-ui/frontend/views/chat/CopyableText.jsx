/**
 * frontend/views/chat/CopyableText.jsx · 可复制的紧凑文本
 * ===============================================================
 * 【真实产品里这是什么】
 * 历史记录抽屉里的一行「问 / 答」。它没有消息气泡那么大的空间，
 * 但同样要能一键复制 —— 用户回看时最常见的动作就是把当时那句话拿去再用。
 *
 * 【为什么不直接用 ChatBubble】
 * 气泡带头像、对齐、内嵌卡片，塞进 480px 的抽屉会显得很笨重；
 * 这里只需要「一段文字 + 一个小复制按钮」。
 *
 * 【边界】
 * 纯视图：只吃 props，复制走通用工具，不发请求、不认识协议、不造文案。
 */
import { Typography } from 'antd'
import { CopyButton } from './CopyButton.jsx'
import './chat-shell.scss'

const { Text } = Typography

/**
 * 可复制的一段文本。
 *
 * @param {object} props
 * @param {string} [props.text=''] 要展示并复制的内容
 * @param {string} [props.type] antd Text 的语义色（secondary / danger 等）
 * @param {string} [props.label='复制这段内容'] 无障碍标签与提示
 * @param {string} [props.className] 追加类名
 * @returns {JSX.Element|null} 文本行
 */
export function CopyableText({ text = '', type, label = '复制这段内容', className = '' }) {
  if (!text) return null

  return (
    <span className={`chat-copytext ${className}`.trim()}>
      <Text type={type || undefined}>{text}</Text>
      <CopyButton text={text} label={label} />
    </span>
  )
}

export default CopyableText
