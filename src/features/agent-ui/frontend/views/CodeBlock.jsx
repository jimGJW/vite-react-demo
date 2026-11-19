/**
 * CodeBlock.jsx · 代码 / JSON 展示块（带一键复制）
 * ===============================================================
 * 两个页面里的所有示例代码、事件 JSON、A2UI JSONL 都用它渲染，
 * 保证等宽字体、可滚动、可复制，样式统一走 --c-* 主题变量（深浅色都正常）。
 *
 * 边界：只吃 props.code / props.title；复制是端侧行为，不发请求、不认识协议。
 */
import { useState } from 'react'
import { Button, message } from 'antd'
import { CheckOutlined, CopyOutlined } from '@ant-design/icons'
import { useI18n } from '@i18n/index.js'
import './agent-ui.scss'

/**
 * 代码块。
 * @param {object} props
 * @param {string} props.code 代码文本
 * @param {string} [props.title] 左上角标签（如 agent.ts / events.jsonl）
 * @param {number} [props.maxHeight=320] 最大高度，超出滚动
 * @param {boolean} [props.wrap=true] 是否自动换行（长 JSON 建议 true）
 * @returns {JSX.Element} 代码块
 */
export function CodeBlock({ code, title, maxHeight = 320, wrap = true }) {
  const { t } = useI18n()
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(String(code ?? ''))
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      message.warning(t('agentUi.common.copyFail'))
    }
  }

  return (
    <div className="aui-code">
      <div className="aui-code__bar">
        <span className="aui-code__title">{title || 'code'}</span>
        <Button
          size="small"
          type="text"
          icon={copied ? <CheckOutlined /> : <CopyOutlined />}
          onClick={handleCopy}
        >
          {copied ? t('agentUi.common.copied') : t('agentUi.common.copy')}
        </Button>
      </div>
      <pre
        className="aui-code__pre"
        style={{ maxHeight, whiteSpace: wrap ? 'pre-wrap' : 'pre' }}
      >
        <code>{code}</code>
      </pre>
    </div>
  )
}
