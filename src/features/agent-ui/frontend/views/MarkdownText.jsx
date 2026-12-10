/**
 * MarkdownText.jsx · 长文案渲染（Agent 产出的正文 / 报告 / 说明）
 * ===============================================================
 * 为什么文案不能直接当纯文本塞进 <div>：
 *   Agent 的输出天然带标题、列表、表格、代码块，纯文本会把结构全丢掉。
 * 为什么不用 dangerouslySetInnerHTML：
 *   模型输出是不可信内容，HTML 注入等于把 XSS 交出去；react-markdown 只产出
 *   React 元素，不允许裸 HTML，默认就是安全的。
 *
 * 流式场景（正文每几毫秒变一次）用 useDeferredValue 降优先级，
 * 保证滚动和输入不被 Markdown 解析卡住 —— 与 ChatBot 的 AnswerWidget 同一套做法。
 *
 * 边界：只吃 props.text；不走 dangerouslySetInnerHTML、不取数、不认识协议。
 */
import { memo, useDeferredValue } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import './agent-ui.scss'

/* 插件常量放模块级：每次渲染新建数组会让 react-markdown 反复重建解析器 */
const REMARK_PLUGINS = [remarkGfm]

/**
 * Markdown 组件映射 —— 模块级常量，引用永远稳定
 * （移植自 hc-apm-mobile-old 的防抖实践，与 ChatBot 的 AnswerWidget 同一套）：
 * react-markdown 把 components 里传入的函数引用当作元素类型使用，映射若在渲染期重建，
 * 流式打字时图片/表格子树会被整体卸载重挂，表现为图片闪烁、表格抖动。
 * 这里 img/table 全部固定引用，正文高频更新时这些子树只做 props 级更新。
 */
const MdImage = memo(function MdImage({ src = '', alt = '', title }) {
  return <img className="agentui-md__img" src={src} alt={alt} title={title} loading="lazy" decoding="async" />
})

const MdTable = memo(function MdTable({ children }) {
  // 宽表横向滚动，避免撑破气泡 / 卡片宽度
  return (
    <div className="agentui-md__table-wrap">
      <table>{children}</table>
    </div>
  )
})

const MD_COMPONENTS = { img: MdImage, table: MdTable }

/**
 * Markdown 文案块。
 * @param {object} props
 * @param {string} props.text Markdown 原文
 * @param {number} [props.maxHeight] 最大高度（超出滚动）
 * @returns {JSX.Element|null} 渲染结果
 */
export function MarkdownText({ text, maxHeight }) {
  const deferred = useDeferredValue(text)
  const body = String(deferred ?? '')
  if (!body.trim()) return null

  return (
    <div
      className="agentui-md"
      style={maxHeight ? { maxHeight, overflowY: 'auto' } : undefined}
    >
      <ReactMarkdown remarkPlugins={REMARK_PLUGINS} components={MD_COMPONENTS}>{body}</ReactMarkdown>
    </div>
  )
}
