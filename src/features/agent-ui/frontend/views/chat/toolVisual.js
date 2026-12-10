/**
 * frontend/views/chat/toolVisual.js · 工具结果 → 结构化视图模型
 * ===============================================================
 * 【为什么单独抽一层】
 * 后端工具有几十种，返回体各不相同（天气有 current/today、汇率有 base/rate、
 * 二维码带 image_url、股票有 change_pct…）。把「识别 + 取字段」放在纯函数里，
 * 组件只负责画，两个协议页（AG-UI / A2UI）共用同一套识别规则，不会一边出卡片一边只剩文字。
 *
 * 【边界】
 * 纯函数、零依赖、不造数值：只从工具真实返回里取字段，取不到就不显示该行。
 * 识别靠「字段形状」而不是工具名 —— 后端换 provider / 加同类工具，前端不用改。
 */
import { summarizeToolResult } from './toolSummary.js'

/**
 * 把可能是字符串 / 对象的返回统一成对象；解析失败返回 null。
 * 注意：JSON.parse 只能解「整体是一个 JSON」的字符串，真后端偶尔下发
 * JSONL 片段或带前后缀的日志行 —— 这里再用花括号边界兜一次，避免整条结果丢掉。
 */
export function asObject(value) {
  if (!value || typeof value === 'object') return value && typeof value === 'object' ? value : null
  if (typeof value === 'string') {
    try {
      const parsed = JSON.parse(value)
      return parsed && typeof parsed === 'object' ? parsed : null
    } catch {
      const start = value.indexOf('{')
      const end = value.lastIndexOf('}')
      if (start >= 0 && end > start) {
        try {
          const parsed = JSON.parse(value.slice(start, end + 1))
          return parsed && typeof parsed === 'object' ? parsed : null
        } catch { /* 落到 null */ }
      }
      return null
    }
  }
  return null
}

/** 纯 base64 图片串（真后端 image_base64 不带 data: 前缀，也可能省略 padding） */
function isBareBase64(value) {
  return typeof value === 'string' && value.length > 80
    && /^[A-Za-z0-9+/]+={0,2}$/.test(value)
    && new Set(value.replace(/=+$/, '')).size > 8
}

/** 明确的图片字段键名：只有这些才按 base64 处理，避免误伤普通长文本 */
const IMAGE_KEYS = /image|qr|barcode|thumb|cover|photo|pic/i

/** 统一成可渲染的 data URL：data: 原样、http 原样、纯 base64 补前缀 */
function imageSource(value) {
  if (typeof value !== 'string' || !value) return ''
  if (/^(data:image\/|https?:\/\/)/i.test(value)) return value
  if (isBareBase64(value)) return `data:image/png;base64,${value}`
  return ''
}

/** 字段值截断：防止一长串 base64 / 日志把气泡撑爆（不改变工具返回本身） */
function clip(value, max = 120) {
  const text = String(value)
  return text.length > max ? `${text.slice(0, max)}…` : text
}

/** 取第一个有值的字段 */
function pick(source, keys) {
  for (const key of keys) {
    const value = source?.[key]
    if (value !== undefined && value !== null && value !== '') return value
  }
  return undefined
}

/** 数值格式化：字符串数字也按数值渲染，非数字原样返回 */
function num(value) {
  if (value === undefined || value === null || value === '') return undefined
  const n = Number(value)
  return Number.isFinite(n) ? n : value
}

/**
 * 把工具返回识别成一个视图模型。
 * @param {string|object} raw 工具返回
 * @returns {{kind: string, title: string, icon: string, fields: Array, image?: string, imageLabel?: string, hint?: string, summary: string, raw: *}|null}
 */
export function buildToolVisual(raw) {
  const data = asObject(raw)
  if (!data) return null
  const base = { raw, summary: summarizeToolResult(raw) }

  /* 天气：current + today + source（Open-Meteo / 和风等 provider 结构一致） */
  const current = data.current || {}
  const today = data.today || {}
  if (pick(current, ['temperature', 'temp']) !== undefined || pick(data, ['weatherText', 'condition']) !== undefined) {
    const fields = []
    const add = (label, value, unit = '') => {
      const v = num(value)
      if (v !== undefined) fields.push({ label, value: `${v}${unit}` })
    }
    add('温度', pick(current, ['temperature', 'temp']), '℃')
    add('体感', pick(current, ['apparent', 'feelsLike']), '℃')
    add('天气', pick(current, ['weatherText', 'weather', 'condition']))
    add('湿度', pick(current, ['humidity']), '%')
    add('风速', pick(current, ['windSpeed', 'wind']), ' km/h')
    add('风向', pick(current, ['windDirectionText']))
    add('最高', pick(today, ['max', 'maxTemp', 'high']), '℃')
    add('最低', pick(today, ['min', 'minTemp', 'low']), '℃')
    add('降水概率', pick(today, ['precipitationProbability', 'pop']), '%')
    return {
      ...base,
      kind: 'weather',
      title: `天气 · ${pick(data, ['city', 'cityName', 'locationName']) || ''}`.trim(),
      icon: 'weather',
      fields,
      hint: buildSourceHint(data),
    }
  }

  /* 汇率：base / target / rate / converted */
  if (pick(data, ['base']) !== undefined && pick(data, ['target']) !== undefined && pick(data, ['rate']) !== undefined) {
    const amount = num(pick(data, ['amount', 'converted', 'value']) ?? 1)
    const rate = num(data.rate)
    const converted = num(data.converted)
    const fields = []
    if (rate !== undefined) fields.push({ label: '汇率', value: `1 ${data.base} = ${rate} ${data.target}` })
    if (amount !== undefined && converted !== undefined) {
      fields.push({ label: '换算', value: `${amount} ${data.base} = ${converted} ${data.target}` })
    } else if (rate !== undefined && amount !== undefined) {
      fields.push({ label: '换算', value: `${amount} ${data.base} ≈ ${Number((Number(amount) * Number(rate)).toFixed(4))} ${data.target}` })
    }
    if (pick(data, ['date']) !== undefined) fields.push({ label: '汇率日期', value: String(data.date) })
    return {
      ...base, kind: 'exchange', title: '汇率换算', icon: 'exchange',
      fields, hint: buildSourceHint(data),
    }
  }

  /* 图片类：二维码 / 条码 —— 真后端 image_base64 常是纯 base64，统一补前缀；
     同时兼容 data URL / http 链接，三种形态都走同一张卡 */
  const image = imageSource(pick(data, ['image_url', 'imageUrl', 'image_base64', 'qrUrl', 'qr_url']))
  if (image) {
    const fields = []
    if (pick(data, ['data', 'text', 'content']) !== undefined) fields.push({ label: '内容', value: clip(data.data ?? data.text ?? data.content) })
    if (pick(data, ['size']) !== undefined) fields.push({ label: '尺寸', value: `${data.size} × ${data.size}` })
    if (pick(data, ['format']) !== undefined) fields.push({ label: '格式', value: String(data.format).toUpperCase() })
    return {
      ...base, kind: 'image', title: pick(data, ['title']) || '二维码已生成', icon: 'qrcode',
      fields, image, imageLabel: '二维码', hint: buildSourceHint(data),
    }
  }

  /* 失败返回：真后端统一 ok:false / status:error，别把协议痕迹当成数据展示 */
  const failure = pick(data, ['error', 'message', 'reason'])
  if (data.ok === false || /^(error|fail|failed)$/i.test(String(data.status || ''))) {
    return {
      ...base, kind: 'error', title: pick(data, ['title']) || '这次没能查到', icon: 'error',
      fields: failure ? [{ label: '原因', value: clip(failure) }] : [],
      hint: buildSourceHint(data),
    }
  }

  /* 股票 / 基金行情：close + change_pct（或涨跌额） */
  if (pick(data, ['close', 'price', 'current']) !== undefined && (
    pick(data, ['change_pct', 'changePct', 'change']) !== undefined || pick(data, ['symbol']) !== undefined
  )) {
    const fields = []
    const add = (label, key, unit = '') => {
      const v = num(pick(data, key))
      if (v !== undefined) fields.push({ label, value: `${v}${unit}` })
    }
    add('最新', ['close', 'price', 'current'])
    add('涨跌', ['change'])
    add('涨跌幅', ['change_pct', 'changePct'], '%')
    add('今开', ['open'])
    add('最高', ['high'])
    add('最低', ['low'])
    add('昨收', ['prev_close', 'prevClose'])
    if (pick(data, ['date']) !== undefined) fields.push({ label: '日期', value: String(data.date) })
    const name = pick(data, ['name', 'symbol', 'code']) || ''
    const changePct = num(pick(data, ['change_pct', 'changePct']))
    return {
      ...base, kind: 'quote', title: String(name), icon: 'quote', fields,
      trend: Number.isFinite(Number(changePct)) ? (Number(changePct) > 0 ? 'up' : Number(changePct) < 0 ? 'down' : 'flat') : undefined,
      hint: buildSourceHint(data),
    }
  }

  /* 房贷 / 月供：monthly_payment + total_interest */
  if (pick(data, ['monthly_payment', 'monthlyPayment']) !== undefined) {
    const fields = []
    const add = (label, key, unit = '') => {
      const v = num(pick(data, key))
      if (v !== undefined) fields.push({ label, value: `${v}${unit}` })
    }
    add('月供', ['monthly_payment', 'monthlyPayment'], ' 元')
    add('贷款额', ['loan_amount', 'loanAmount'], ' 元')
    add('年利率', ['annual_rate', 'annualRate'], '%')
    add('年限', ['years'], ' 年')
    add('总还款', ['total_payment', 'totalPayment'], ' 元')
    add('总利息', ['total_interest', 'totalInterest'], ' 元')
    return {
      ...base, kind: 'mortgage', title: pick(data, ['method_zh', 'method']) || '房贷测算', icon: 'mortgage',
      fields, hint: buildSourceHint(data),
    }
  }

  /* 通用：把标量字段列成键值；跳过协议痕迹（ok/status/source）与长 base64，值截断防爆屏。
     一个可展示字段都没有时退回一句摘要，不再给一张空白卡。 */
  const PROTOCOL_KEYS = new Set(['ok', 'status', 'source', 'fetchedAt', 'provider'])
  const fields = Object.entries(data)
    .filter(([key, value]) => !PROTOCOL_KEYS.has(key)
      && value !== null && value !== undefined && typeof value !== 'object'
      && (!IMAGE_KEYS.test(key) || (!String(value).startsWith('data:') && !isBareBase64(value))))
    .slice(0, 8)
    .map(([label, value]) => ({ label, value: clip(value) }))
  return {
    ...base, kind: 'generic', title: pick(data, ['title']) || '数据查询', icon: 'generic',
    fields, hint: buildSourceHint(data), empty: fields.length === 0 && !base.summary,
  }
}

/** 数据来源提示：只取后端返回的 provider，不编造 */
function buildSourceHint(data) {
  const provider = pick(data.source || {}, ['provider', 'name']) || pick(data, ['provider'])
  const fetchedAt = pick(data.source || {}, ['fetchedAt', 'date']) || pick(data, ['fetchedAt'])
  if (provider && fetchedAt) return `来源 ${provider} · ${fetchedAt}`
  if (provider) return `来源 ${provider}`
  return fetchedAt ? `获取于 ${fetchedAt}` : ''
}
