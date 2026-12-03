/**
 * frontend/views/chat/CopyButton.jsx · 轻量复制按钮
 * ===============================================================
 * 【为什么单独抽一个】
 * antd 的 <Button icon> 放在聊天气泡里太重：有边框、有内边距、
 * 还带「复制 / 已复制」文字，跟 WorkBuddy / Trae 那种克制风格不搭。
 * 这里只保留一个图标按钮：默认半透明，悬停变清晰，复制成功短暂打勾。
 *
 * 【边界】
 * 纯视图：只吃 text/label，复制走项目通用工具，不发请求、不造文案。
 */
import { Tooltip } from 'antd'
import { CheckOutlined, CopyOutlined } from '@ant-design/icons'
import { useState } from 'react'
import { copyText } from '@components/Utils/download.js'
import './chat-shell.scss'

/**
 * 图标式复制按钮。
 *
 * @param {object} props
 * @param {string} [props.text=''] 要复制的文本
 * @param {string} [props.label='复制内容'] 提示与无障碍标签
 * @param {string} [props.className=''] 追加类名
 * @returns {JSX.Element} 复制按钮
 */
export function CopyButton({ text = '', label = '复制内容', className = '' }) {
  const [copied, setCopied] = useState(false)

  /** 阻止事件冒泡：按钮在历史卡片 / 界面单元里，不应该顺手选中整轮 */
  const handleCopy = async (event) => {
    event?.stopPropagation?.()
    const done = await copyText(text || '')
    setCopied(done)
    if (done) {
      setTimeout(() => setCopied(false), 1600)
    }
  }

  return (
    <Tooltip title={copied ? '已复制' : label}>
      <button
        type="button"
        className={`chat-iconbtn ${copied ? 'is-copied' : ''} ${className}`.trim()}
        onClick={handleCopy}
        aria-label={label}
      >
        {copied ? <CheckOutlined /> : <CopyOutlined />}
      </button>
    </Tooltip>
  )
}

export default CopyButton
