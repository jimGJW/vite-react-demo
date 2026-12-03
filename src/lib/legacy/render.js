/**
 * legacy/render.js · 功能模块的确定性数据生成（渲染器数据层）
 * ===============================================================
 * 把抽取出的语义规格（列 / 字段 / 筛选项 / 动作 / 枚举）转成
 * 站点可渲染的示例数据。
 *
 * 关键约束：
 *   1. **确定性**——同一个 key 永远得到同一个值，刷新页面不跳变；
 *   2. **脱敏**——只使用规格里已有的标签，不凭空引入真实机构名、人名；
 *   3. **有语义**——状态列给"正常/异常"，日期列给合理区间，
 *      设备/资产列给可读编号，而不是 "a1 / b2 / c3" 这种噪音。
 */

/** 简易字符串哈希（FNV-1a），用于确定性伪随机 */
function hash(str) {
  let h = 0x811c9dc5
  const s = String(str)
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 0x01000193)
  }
  return h >>> 0
}

/** 哈希 → 确定性伪随机（由种子直接派生，无需单独函数） */
function pick(pool, seed) {
  if (!pool.length) return ''
  return pool[hash(seed) % pool.length]
}

/* ------------------------------------------------------------------ *
 * 各类字段的取值池（全部为通用示例，不含任何真实标识）
 * ------------------------------------------------------------------ */

/** 状态类字段的候选值 */
const STATUS_POOL = [
  { v: '正常', tone: 'ok' },
  { v: '运行中', tone: 'ok' },
  { v: '待处理', tone: 'warn' },
  { v: '处理中', tone: 'brand' },
  { v: '已离线', tone: 'alarm' },
  { v: '已停用', tone: 'muted' },
]

/** 类型类字段的候选值 */
const TYPE_POOL = ['常规', '扩展', '定制', '兼容', '试验', '归档']

/** 人名占位（脱敏后统一用「示例」前缀） */
const PERSON_POOL = ['示例用户 A', '示例用户 B', '示例用户 C', '示例用户 D', '示例用户 E']

/** 机构 / 部门占位 */
const ORG_POOL = ['示例中心', '示例院区', '示例科室', '示例部门', '示例分部']

/** 通用名称池 */
const NAME_POOL = [
  '示例记录', '示例条目', '示例工单', '示例资产', '示例设备', '示例任务',
  '示例配置', '示例规则', '示例计划', '示例项目',
]

/** 文本描述池 */
const DESC_POOL = [
  '按业务规则自动汇总的示例数据',
  '来自历史归档的示例记录',
  '由定时任务生成的示例条目',
  '手动录入的示例配置项',
  '同步自上游系统的示例数据',
]

/** 地点 / 位置池 */
const PLACE_POOL = ['示例楼栋 A', '示例楼栋 B', '3 层示例区', '5 层示例区', '示例机房', '示例仓库']

/**
 * 判断一个字段是不是「状态类」。
 * @param {object} col 列定义
 * @returns {boolean} 是否状态列
 */
function isStatusCol(col) {
  const t = `${col.key} ${col.label}`
  return /status|state|状态|是否|enable|active|online|online|disabled/i.test(t)
}

/**
 * 判断一个字段是不是「日期 / 时间类」。
 * @param {object} col 列定义
 * @returns {boolean} 是否时间列
 */
function isTimeCol(col) {
  const t = `${col.key} ${col.label}`
  return /date|time|日期|时间|创建|更新|at$|At$|when|day/i.test(t)
}

/**
 * 判断一个字段是不是「人 / 人员类」。
 * @param {object} col 列定义
 * @returns {boolean} 是否人员列
 */
function isPersonCol(col) {
  const t = `${col.key} ${col.label}`
  return /user|owner|creator|manager|handler|operator|负责人|创建人|处理人|用户|姓名/i.test(t)
}

/**
 * 判断一个字段是不是「机构 / 位置类」。
 * @param {object} col 列定义
 * @returns {boolean} 是否机构列
 */
function isOrgCol(col) {
  const t = `${col.key} ${col.label}`
  return /dept|department|hospital|company|room|floor|building|area|部门|科室|楼栋|楼层|区域|院区|位置/i.test(t)
}

/**
 * 判断一个字段是不是「编号 / ID 类」。
 * @param {object} col 列定义
 * @returns {boolean} 是否编号列
 */
function isIdCol(col) {
  return (
    /^(id|code|no|sn|serial|number|uuid|key)$/i.test(col.key) ||
    /编号|编码|序列号|工单号/i.test(col.label)
  )
}

/**
 * 判断一个字段是不是「数值 / 计量类」。
 * @param {object} col 列定义
 * @returns {boolean} 是否数值列
 */
function isNumCol(col) {
  return /count|num|qty|amount|price|value|score|total|size|weight|数量|金额|次数|值|评分|温度|湿度/i.test(
    `${col.key} ${col.label}`,
  )
}

/**
 * 为单个字段生成一个确定性示例值。
 * @param {object} col 列定义
 * @param {string} seed 种子（行号 + 列 key）
 * @param {Array} options 该模块抽到的枚举候选项
 * @returns {object} { text, tone? } 值与色调
 */
export function cellValue(col, seed, options) {
  /* 枚举优先：代码里定义了候选项就优先用它 */
  if (options && options.length) {
    const opt = pick(options, seed)
    if (opt) return { text: opt }
  }

  if (isStatusCol(col)) {
    const s = STATUS_POOL[hash(seed) % STATUS_POOL.length]
    return { text: s.v, tone: s.tone }
  }
  if (isTimeCol(col)) {
    const day = 1 + (hash(seed) % 28)
    const month = 1 + (hash(seed + 'm') % 12)
    const hour = (hash(seed + 'h') % 24)
    const mm = (hash(seed + 'n') % 60)
    return { text: `${month}月${day}日 ${String(hour).padStart(2, '0')}:${String(mm).padStart(2, '0')}` }
  }
  if (isIdCol(col)) {
    const n = 1000 + (hash(seed) % 8999)
    return { text: `${col.label?.slice(0, 2) || 'ID'}-${n}` }
  }
  if (isPersonCol(col)) {
    return { text: pick(PERSON_POOL, seed) }
  }
  if (isOrgCol(col)) {
    return { text: pick(ORG_POOL, seed) }
  }
  if (isNumCol(col)) {
    const v = 1 + (hash(seed) % 980)
    return { text: String(v) }
  }
  if (/email|邮箱/i.test(`${col.key} ${col.label}`)) {
    return { text: `demo${hash(seed) % 900}@example.com` }
  }
  if (/phone|mobile|电话|手机/i.test(`${col.key} ${col.label}`)) {
    return { text: `1${[3, 5, 7, 8][hash(seed) % 4]}${String(hash(seed + 'p') % 100000000).padStart(8, '0')}` }
  }
  if (/desc|remark|note|comment|说明|备注|描述/i.test(`${col.key} ${col.label}`)) {
    return { text: pick(DESC_POOL, seed) }
  }
  if (/location|position|place|位置/i.test(`${col.key} ${col.label}`)) {
    return { text: pick(PLACE_POOL, seed) }
  }
  if (/type|kind|category|类型|分类|类别/i.test(`${col.key} ${col.label}`)) {
    return { text: pick(TYPE_POOL, seed) }
  }
  if (/name|title|名称|标题/i.test(`${col.key} ${col.label}`)) {
    return { text: `${pick(NAME_POOL, seed)} ${100 + (hash(seed) % 899)}` }
  }
  return { text: `${col.label || '字段'} ${100 + (hash(seed) % 899)}` }
}

/**
 * 生成一张示例数据表。
 * @param {Array<object>} columns 列定义
 * @param {number} rows 行数
 * @param {string} seedBase 种子前缀
 * @param {Array} options 枚举候选项
 * @returns {Array<object>} 数据行
 */
export function buildRows(columns, rows = 8, seedBase = '', options = []) {
  const cols = columns.slice(0, 10)
  const out = []
  for (let r = 0; r < rows; r++) {
    const row = { __key: `${seedBase}-r${r}` }
    cols.forEach((col, ci) => {
      const v = cellValue(col, `${seedBase}|${col.key}|${r}|${ci}`, options)
      row[col.key] = v.text
      if (v.tone) row[`__tone_${col.key}`] = v.tone
    })
    out.push(row)
  }
  return out
}

/**
 * 生成 KPI 指标卡数据。
 * @param {Array<object>} metrics 抽取到的指标定义
 * @param {string} seedBase 种子前缀
 * @returns {Array<object>} [{ label, value, unit }]
 */
export function buildMetrics(metrics, seedBase = '') {
  if (!metrics.length) {
    return [
      { label: '总数', value: 120 + (hash(seedBase) % 880), unit: '条' },
      { label: '今日新增', value: 8 + (hash(seedBase + 'd') % 60), unit: '条' },
      { label: '处理中', value: 2 + (hash(seedBase + 'p') % 30), unit: '条' },
      { label: '完成率', value: 60 + (hash(seedBase + 'r') % 39), unit: '%' },
    ]
  }
  return metrics.slice(0, 6).map((m, i) => {
    const n = 10 + (hash(`${seedBase}|${m.label}|${i}`) % 990)
    return { label: m.label, value: n, unit: '' }
  })
}

/**
 * 为图表生成系列数据。
 * @param {Array<object>} columns 列定义
 * @param {string} seedBase 种子前缀
 * @returns {Array<object>} [{ name, data: number[] }]
 */
export function buildSeries(columns, seedBase = '') {
  const cols = columns.slice(0, 6)
  const names = cols.length
    ? cols.map((c, i) => c.label || `维度${i + 1}`)
    : ['维度 A', '维度 B', '维度 C', '维度 D']
  return names.map((name, i) => ({
    name,
    data: Array.from({ length: 6 }, (_, k) => 10 + (hash(`${seedBase}|${name}|${i}|${k}`) % 90)),
  }))
}

export default { cellValue, buildRows, buildMetrics, buildSeries }
