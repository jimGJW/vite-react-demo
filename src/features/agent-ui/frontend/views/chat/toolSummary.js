/**
 * frontend/views/chat/toolSummary.js · 工具返回摘要
 * ===============================================================
 * 把工具返回的原始数据压成一句人话：天气看温度 / 天气 / 来源，
 * 票据看单据数 / 合计，其他对象退回键值对。解析失败就原样返回。
 *
 * 【边界】
 * 纯函数、零依赖、不造数值：只从工具结果里取已有字段。
 */
/** 从对象里取第一个有值的字段 */
function pick(source, keys) {
  for (const key of keys) {
    const value = source?.[key]
    if (value !== undefined && value !== null && value !== '') return value
  }
  return undefined
}

/** 数值补单位；空值不输出 */
function withUnit(value, suffix = '') {
  if (value === undefined || value === null || value === '') return ''
  return `${value}${suffix}`
}

/**
 * 把工具返回的原始数据压成一句人话。
 *
 * @param {string|object} raw 工具返回
 * @returns {string} 摘要
 */
export function summarizeToolResult(raw) {
  const text = typeof raw === 'string' ? raw : JSON.stringify(raw)
  if (!text || text === '{}') return ''
  let data
  try {
    data = JSON.parse(text)
  } catch {
    return text
  }
  if (!data || typeof data !== 'object') return text

  const current = data.current || {}
  const today = data.today || {}
  const source = data.source || {}
  const parts = []
  const push = (label, value, suffix = '') => {
    const normalized = withUnit(value, suffix)
    if (normalized) parts.push(`${label} ${normalized}`)
  }

  push('城市', pick(data, ['city', 'cityName']))
  push('温度', pick(current, ['temperature', 'temp']), '℃')
  push('天气', pick(current, ['weatherText', 'weather', 'condition']))
  push('今日最高', pick(today, ['max', 'maxTemp', 'high']), '℃')
  push('今日最低', pick(today, ['min', 'minTemp', 'low']), '℃')
  push('来源', pick(source, ['provider', 'name']))
  push('体感', pick(current, ['apparent', 'feelsLike']), '℃')
  push('湿度', pick(current, ['humidity']), '%')
  push('风速', pick(current, ['windSpeed', 'wind']), ' km/h')
  push('降水概率', pick(today, ['precipitationProbability', 'pop']), '%')

  push('单据', pick(data, ['receipts', 'count', 'total_count']), ' 张')
  push('合计', pick(data, ['total', 'amount', 'sum']))
  push('天数', pick(data, ['days']), ' 天')
  if (Array.isArray(data.over) && data.over.length) parts.push(`超标 ${data.over.length} 项`)
  push('超标', pick(data, ['overAmount']))
  push('每日上限', pick(data, ['limitPerDay']))

  if (parts.length) return parts.slice(0, 6).join(' · ')

  /* 兜底键值对也别露协议痕迹（ok/status/source 是给过程看的，不是结果） */
  const PROTOCOL_KEYS = new Set(['ok', 'status', 'source', 'fetchedAt', 'provider'])
  const pairs = Object.entries(data)
    .filter(([key, value]) => !PROTOCOL_KEYS.has(key) && typeof value !== 'object')
    .slice(0, 4)
    .map(([key, value]) => `${key}=${value}`)
  return pairs.length ? pairs.join(' · ') : ''
}

export default summarizeToolResult
