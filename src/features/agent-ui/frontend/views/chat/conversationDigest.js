/**
 * frontend/views/chat/ConversationDigest.jsx · 会话纪要
 * ===============================================================
 * 【为什么是「实际产品功能」】
 * 真实 AI 产品里用户要把一次对话的结论带走：复制给同事、贴进周报、留作凭据。
 * 这里把本会话已经发生的轮次（用户问了什么、Agent 答了什么、查到什么数据）
 * 汇总成一段可复制的纪要 —— 全部取自界面上已有的 turns，不造任何内容。
 *
 * 【边界】
 * · 纯前端聚合：只消费当前会话的轮次数组，不发请求、不改后端状态；
 * · 与历史回填一致：historyTurns 也在同一份入参里，切回旧会话后摘要同样成立；
 * · 数据只来自 answer.tool / answer.text / 用户输入，不写死任何业务数字。
 */

/** 从一轮里取用户提问：实时轮次是 text，历史回填是 question / userText */
function questionText(turn) {
  const direct = turn?.question || turn?.userText || turn?.text
  return typeof direct === 'string' ? direct : ''
}

/** 从一轮里拼出 Agent 答复正文（数组按段落合并） */
function answerText(turn) {
  const direct = turn?.answerText
  if (Array.isArray(direct) && direct.length) return direct.join('\n')
  const text = turn?.answer?.text
  if (Array.isArray(text)) return text.join('\n')
  if (typeof text === 'string') return text
  const msg = Array.isArray(turn?.messages) ? turn.messages : []
  const joined = msg
    .map((m) => (typeof m === 'string' ? m : (m?.msg?.textMessageContent?.delta || m?.text || '')))
    .filter(Boolean)
    .join('')
  return joined
}

/**
 * 构造纪要文本。
 * @param {Array<object>} turns 当前轮次（含回填的历史轮次）
 * @returns {string} 可复制的纪要，无轮次返回空串
 */
export function buildDigest(turns) {
  const list = Array.isArray(turns) ? turns.filter((t) => questionText(t) || answerText(t)) : []
  if (!list.length) return ''
  const lines = ['# 会话纪要', `共 ${list.length} 轮`, '']
  list.forEach((turn, i) => {
    lines.push(`## ${i + 1}. 问：${questionText(turn)}`)
    const answer = answerText(turn)
    if (answer) lines.push(`答：${answer}`)
    const tool = turn.answer?.tool || turn.tool
    if (tool?.result) {
      /* 工具结果压成一行摘要，避免整段 JSON 淹没纪要 */
      try {
        const raw = typeof tool.result === 'string' ? tool.result : JSON.stringify(tool.result)
        const data = JSON.parse(raw)
        /* 协议痕迹（ok/status/source…）与坐标等内部字段不进纪要：
           纪要给的是结论，不是后端原始 payload。优先取业务结果字段。 */
        const skip = new Set(['ok', 'status', 'source', 'latitude', 'longitude', 'image_base64', 'image_url', 'requestUrl', 'fetchedAt'])
        const preferred = ['city', 'converted', 'rate', 'result', 'expression', 'monthly_payment', 'close', 'change_pct', 'temperature', 'text', 'data']
        const entries = Object.entries(data).filter(([k, v]) => !skip.has(k) && v !== null && typeof v !== 'object')
        entries.sort((a, b) => {
          const ai = preferred.indexOf(a[0]); const bi = preferred.indexOf(b[0])
          return (ai < 0 ? 99 : ai) - (bi < 0 ? 99 : bi)
        })
        const brief = entries.slice(0, 5).map(([k, v]) => `${k}=${v}`).join(' · ')
        if (brief) lines.push(`工具 ${tool.name || ''}：${brief}`)
      } catch {
        /* 非 JSON 结果不进纪要 */
      }
    }
    lines.push('')
  })
  return lines.join('\n').trim()
}
