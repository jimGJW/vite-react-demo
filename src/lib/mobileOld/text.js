/**
 * text.js · mobile-old 2026-12 更新的算法内核（纯函数，零依赖）
 * ===============================================================
 * 从旧项目逐字移植这些纯逻辑，配 mobile-old-updates.test.mjs 单测钉死行为：
 *   1. repairGluedTables   —— d4c48486c 模型写坏的表格粘连修复
 *   2. formatClosedPrice   —— 1c9a0fbbd 合同价格两位小数显示
 *   3. parseOcrUsingYear   —— fcee04b2a 铭牌 OCR 空值守卫
 *   4. feedbackEligible    —— a39ed27ec 反馈入口按 turnIntent 判定
 *   5. decideFollowByText  —— a39ed27ec 关注/不关注文字口径判定
 *
 * 这些函数不碰 DOM / rest / i18n，页面与单测共用同一份真源；改算法只改这里。
 */

// 分隔行：至少两格，每格是 :?-+:?，可带首尾管道
const DELIM = /\|?\s*:?-+:?\s*(?:\|\s*:?-+:?\s*)+\|?/
const FENCE = /^\s*(```|~~~)/

/** 一行按 `|` 能切成几格（首尾管道不算）。 */
function cellCount(row) {
  const body = String(row).trim().replace(/^\|/, '').replace(/\|$/, '').trim()
  return body ? body.split('|').length : 0
}

/** 从 before 里找表头起点：最右边一个「切出来后列数为 columns」的管道。 */
function headerStart(before, columns) {
  let found = -1
  for (let j = before.indexOf('|'); j !== -1; j = before.indexOf('|', j + 1)) {
    if (cellCount(before.slice(j)) === columns) found = j
  }
  return found
}

/** 表格区内把 `||` 粘起来的两行拆开；两侧都要正好是 columns 列。 */
function splitDoubleRows(line, columns) {
  if (columns < 2 || line.indexOf('||') < 0) return [line]
  const out = []
  let rest = line
  for (;;) {
    const at = rest.indexOf('||')
    if (at < 0) {
      out.push(rest)
      return out
    }
    const left = rest.slice(0, at) + '|'
    const right = '|' + rest.slice(at + 2).replace(/^\|/, '')
    if (cellCount(left) === columns && cellCount(right) === columns) {
      out.push(left)
      rest = right
      continue
    }
    out.push(rest)
    return out
  }
}

/**
 * 修复模型写坏的 Markdown 表格（渲染前兜底）。
 * 四种坏形态：表头粘上一句 / 分隔行粘表头尾 / 分隔行粘首行 / 两行数据用 || 粘连。
 * 只按分隔行列数确定性拆分，列数对不上就不动（避免误伤正文竖线与代码块）。
 * @param {string} source Markdown 原文
 * @returns {string} 修复后的 Markdown
 */
export function repairGluedTables(source) {
  if (!source || source.indexOf('|') < 0) return source
  const lines = String(source).split('\n')
  const out = []
  let inFence = false
  let tableCols = 0
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]
    if (FENCE.test(line)) {
      inFence = !inFence
      tableCols = 0
      out.push(line)
      continue
    }
    if (inFence) {
      out.push(line)
      continue
    }

    if (!line.trim()) {
      tableCols = 0
      out.push(line)
      continue
    }

    // ① 行内出现分隔行：拆成 prose / 表头 / 分隔行 / 首行
    const delim = DELIM.exec(line)
    if (delim) {
      const columns = cellCount(delim[0])
      const before = line.slice(0, delim.index)
      const after = line.slice(delim.index + delim[0].length).trim()
      const hasHeaderBefore = !!before.trim()
      const cut = hasHeaderBefore ? headerStart(before, columns) : -1
      if (!hasHeaderBefore || cut >= 0) {
        const prose = cut > 0 ? before.slice(0, cut).trimEnd() : ''
        const header = cut >= 0 ? before.slice(cut).trim() : ''
        if (prose) out.push(prose, '')
        if (header) out.push(header)
        out.push(delim[0].trim())
        tableCols = columns
        if (after) {
          out.push(...splitDoubleRows(after.startsWith('|') ? after : '|' + after, columns))
        }
        continue
      }
    }

    // ② 表头粘在上一句、分隔行在下一行
    const next = lines[i + 1]
    const nextDelim = next == null ? null : DELIM.exec(next)
    if (nextDelim && !/^\s*\|/.test(line)) {
      const columns = cellCount(nextDelim[0])
      const cut = headerStart(line, columns)
      if (cut > 0) {
        out.push(line.slice(0, cut).trimEnd(), '', line.slice(cut).trimStart())
        continue
      }
    }

    // ③ 表格区内的行：拆 `||` 粘连，遇到非行内容即退出表格
    if (tableCols > 0 && !/^\s*\|/.test(line)) tableCols = 0
    if (tableCols > 0) {
      out.push(...splitDoubleRows(line, tableCols))
      continue
    }
    out.push(line)
  }
  return out.join('\n')
}

/**
 * 合同价格按两位小数显示（后端存有 x.xx000000000001 浮点尾数）。
 * 空值（'' / null / undefined / NaN）原样返回，其余 toFixed(2)。
 * @param {*} value 原始价格
 * @returns {*} 两位小数字符串或原空值
 */
export function formatClosedPrice(value) {
  if (value === '' || value === null || value === undefined) return value
  const num = Number(value)
  return Number.isNaN(num) ? value : num.toFixed(2)
}

/**
 * 铭牌 OCR 结果解析：处理 using_year 取数字部分（"10年" → 10），空结果返回 null 而不抛错。
 * @param {object|null} ocrData OCR 接口 data
 * @returns {{ usingYear: number|null, empty: boolean }} 解析结果
 */
export function parseOcrUsingYear(ocrData) {
  if (!ocrData) return { usingYear: null, empty: true }
  const raw = ocrData.using_year
  const matched = typeof raw === 'string' ? raw.match(/\d+/) : null
  return { usingYear: matched ? Number(matched[0]) : null, empty: false }
}

const FEEDBACK_INTENTS = ['DATA', 'KNOWLEDGE']

/**
 * 本轮「反馈入口」该不该出现：只 DATA / KNOWLEDGE 给，其余不给。
 * @param {object|null|undefined} route 服务端 turn.route（{ turnIntent, domains, tasks }）
 * @returns {boolean|undefined} true/false 判定；undefined 表示「不知道」（历史轮/旧通道），调用方保持既有行为
 */
export function feedbackEligible(route) {
  if (!route || typeof route !== 'object') return undefined
  const intent = String(route.turnIntent == null ? '' : route.turnIntent).toUpperCase()
  if (!intent) return undefined
  return FEEDBACK_INTENTS.indexOf(intent) !== -1
}

const FOLLOW_YES = [
  '关注', '关注一下', '关注一下吧', '关注吧', '关注它', '关注他', '关注这台', '关注这台设备',
  '关注这台设备吧', '关注一下这台设备', '关注设备', '要关注', '需要关注', '帮我关注',
  '帮我关注一下', '那就关注', '那就关注吧', '可以关注', '可以关注这台设备', '好的关注',
  '好关注', '关注了',
  '好', '好的', '行', '可以', '要', '是的', '是', '嗯', '对', '没问题',
]
const FOLLOW_NO = [
  '不关注', '不关注了', '先不关注', '暂时不关注', '不要关注', '不用关注', '别关注',
  '不需要关注', '不需要关注了', '取消关注', '不用管',
  '不用了', '不需要', '不要', '不用', '不了', '算了', '不', '否', '不是',
]

/**
 * 关注卡文字口径判定：去空白/标点后全等才认，长句与提问一律不猜。
 * @param {string} text 用户输入
 * @returns {'follow'|'declined'|null} 判定结果
 */
export function decideFollowByText(text) {
  const s = String(text == null ? '' : text)
    .replace(/[\s\u3000]/g, '')
    .replace(/[，。、；：:！!？?~～…]/g, '')
    .replace(/(谢谢|多谢|感谢)(了)?$/, '')
  if (!s || s.length > 12) return null
  if (FOLLOW_NO.indexOf(s) >= 0) return 'declined'
  if (FOLLOW_YES.indexOf(s) >= 0) return 'follow'
  return null
}

/**
 * 轮 id 归属决策（23131ca69）：优先服务端权威 detailId，早收尾轮不反查。
 * @param {object} result runAguiTurn 返回值
 * @returns {{ id: string|null, source: string }} id 与其来源
 */
export function resolveTurnId(result) {
  const earlyOnly = !!(result && typeof result === 'object' && result.earlyOnly)
  if (!earlyOnly && result && typeof result.detailId === 'string' && result.detailId) {
    return { id: result.detailId, source: 'server-turn-finished' }
  }
  if (earlyOnly) return { id: null, source: 'early-only-no-persist' }
  return { id: null, source: 'needs-fallback-lookup' }
}
