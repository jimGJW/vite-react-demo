import { splitByKeyword } from './highlight.js'

/**
 * 关键词高亮：把命中关键词的文本片段用 <mark> 包裹。
 * 来自某中台项目的列内搜索高亮思路，去掉组件库依赖重写。
 */
/**
 * 关键词高亮组件：把文本按关键词切段，命中片段用 <mark> 包裹，未命中原文输出。
 * @param {string} text - 原始文本
 * @param {string} keyword - 搜索关键词（空则原样返回）
 * @param {string} [className] - 追加到根节点的类名
 * @returns {JSX.Element} 高亮文本节点
 */
export default function Highlighter({ text, keyword, className }) {
  const parts = splitByKeyword(text, keyword)
  return (
    <span className={className}>
      {parts.map((p, i) =>
        p.hit ? (
          <mark key={i} className="st-hl">{p.text}</mark>
        ) : (
          <span key={i}>{p.text}</span>
        ),
      )}
    </span>
  )
}
