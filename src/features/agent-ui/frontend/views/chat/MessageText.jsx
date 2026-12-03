/**
 * frontend/views/chat/MessageText.jsx · 答复正文的结构化渲染
 * ===============================================================
 * 把 messageText.js 解析出来的块渲染成轻量版式：
 * 标题、正文、要点胶囊、键值卡、列表、表格、来源脚注。
 *
 * 【为什么不用 markdown 库】
 * 后端正文是「短句 + 逗号分隔字段」的混合体，不是完整 Markdown。
 * 引入全量 Markdown 渲染器会把引入体积和 XSS 面一起放大，这里只做白名单渲染。
 *
 * 【边界】
 * 纯渲染：不 sanitize HTML（一律按文本渲染），不认识业务，不发请求。
 */
import { parseMessageText } from './messageText.js'
import './chat-shell.scss'

/**
 * 结构化正文。
 *
 * @param {object} props
 * @param {string|string[]} [props.text=''] 正文
 * @param {string} [props.className=''] 追加类名
 * @returns {JSX.Element|null} 正文块
 */
export function MessageText({ text = '', className = '' }) {
  const blocks = parseMessageText(text)
  if (!blocks.length) return null

  return (
    <div className={`chat-msg ${className}`.trim()}>
      {blocks.map((block, index) => {
        const key = `${block.kind}_${index}`
        if (block.kind === 'heading') {
          return <div key={key} className="chat-msg__heading">{block.text}</div>
        }
        if (block.kind === 'quote') {
          return <div key={key} className="chat-msg__quote">{block.text}</div>
        }
        if (block.kind === 'paragraph') {
          return <p key={key} className="chat-msg__p">{block.text}</p>
        }
        if (block.kind === 'list') {
          const Tag = block.ordered ? 'ol' : 'ul'
          return (
            <Tag key={key} className="chat-msg__list">
              {block.items.map((item, itemIndex) => (
                <li key={`${key}_${itemIndex}`}>{item}</li>
              ))}
            </Tag>
          )
        }
        if (block.kind === 'facts') {
          return (
            <div key={key} className="chat-msg__facts">
              {block.items.map((item, itemIndex) => (
                <div key={`${key}_${itemIndex}`} className="chat-msg__fact">
                  <span>{item.key}</span>
                  <strong>{item.value}</strong>
                </div>
              ))}
            </div>
          )
        }
        if (block.kind === 'points') {
          return (
            <div key={key} className={`chat-msg__points ${block.source ? 'is-source' : ''}`.trim()}>
              {block.parts.map((part, itemIndex) => (
                <span key={`${key}_${itemIndex}`} className="chat-msg__point">{part}</span>
              ))}
            </div>
          )
        }
        if (block.kind === 'table' && block.rows.length) {
          return (
            <div key={key} className="chat-msg__tablewrap">
              <table className="chat-msg__table">
                <tbody>
                  {block.rows.map((row, rowIndex) => (
                    <tr key={`${key}_${rowIndex}`}>
                      {row.map((cell, cellIndex) => (
                        rowIndex === 0
                          ? <th key={`${key}_${rowIndex}_${cellIndex}`}>{cell}</th>
                          : <td key={`${key}_${rowIndex}_${cellIndex}`}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        }
        return null
      })}
    </div>
  )
}

export default MessageText
