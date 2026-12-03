/**
 * frontend/views/chat/ToolResultCard.jsx · 工具结果卡
 * ===============================================================
 * 【为什么没有协议事件字样】
 * 工具事件是 AG-UI 协议里的内部类型，不是给用户看的产品文案。
 * 用户关心的是「Agent 查到了什么」，所以卡片只说「数据查询」+ 结果摘要；
 * 工具名、参数、返回原文这些协议痕迹收进「处理过程」开关。
 *
 * 【边界】
 * 纯渲染：摘要来自工具返回字段，不造数值；开关打开才显示原文。
 */
import { CheckOutlined, ThunderboltOutlined } from '@ant-design/icons'
import { summarizeToolResult } from './toolSummary.js'
import './chat-shell.scss'

/** 原文展示：字符串原样，对象缩进 JSON */
function formatRaw(value) {
  if (typeof value === 'string') return value
  try {
    return JSON.stringify(value, null, 2)
  } catch {
    return String(value)
  }
}

/**
 * 工具结果卡。
 *
 * @param {object} props
 * @param {string} [props.name=''] 工具名（仅处理过程里展示）
 * @param {string|object} [props.result=null] 工具返回
 * @param {boolean} [props.showProcess=false] 是否显示工具名与原始返回
 * @returns {JSX.Element} 卡片
 */
export function ToolResultCard({ name = '', result = null, showProcess = false }) {
  const summary = summarizeToolResult(result)
  const done = result !== null && result !== undefined && result !== ''

  return (
    <div className="chat-toolcard">
      <div className="chat-toolcard__head">
        <span className="chat-toolcard__icon"><ThunderboltOutlined /></span>
        <span className="chat-toolcard__title">数据查询</span>
        <span className={`chat-toolcard__state ${done ? 'is-done' : ''}`.trim()}>
          {done ? <><CheckOutlined /> 已返回</> : '查询中…'}
        </span>
      </div>
      {summary ? <div className="chat-toolcard__summary">{summary}</div> : null}
      {showProcess ? (
        <div className="chat-toolcard__raw">
          {name ? <div className="chat-toolcard__rawline"><span>工具</span><code>{name}</code></div> : null}
          {done ? <pre className="chat-toolcard__code">{formatRaw(result)}</pre> : null}
        </div>
      ) : null}
    </div>
  )
}

export default ToolResultCard
