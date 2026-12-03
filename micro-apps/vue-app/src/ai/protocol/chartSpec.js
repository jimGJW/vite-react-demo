/**
 * chartSpec.js · 图表规格 → 表格模型（纯函数 · 零依赖）
 * ===============================================================
 * 一份数据要能同时喂给「图表」和「表格 / Excel」两种视图，关键是把
 * **数据规格** 和 **渲染方式** 分开：
 *
 *   spec = { chartType, title, categories: ['1月', …], series: [{ name, data: [12, …] }], unit }
 *            ↓ normalizeChartSpec()      ↓ toTableModel()
 *        归一化规格                     { columns, rows } → 表格 / CSV
 *
 * 两条约束（也是安全约束，别省）：
 *   1. 所有数值过 toNum()：模型可能给出 null / "12" / NaN，直接画会崩；
 *   2. 分类数与系列数有上限：防止一次消息里塞十万个点把页面拖死。
 */

/** 支持的图表类型（白名单：未知类型回落柱状图） */
export const CHART_TYPES = Object.freeze(['bar', 'line', 'pie'])

/** 配色（与主题无关的固定序列，保证多系列可分辨） */
export const CHART_PALETTE = Object.freeze([
  '#5b8ff9', '#5ad8a6', '#f6bd16', '#e8684a', '#6dc8ec', '#9270ca',
])

/** 单图最多分类数 */
const MAX_CATEGORIES = 24
/** 单图最多系列数 */
const MAX_SERIES = 6

/**
 * 数值兜底：非有限数一律按 0 处理。
 * @param {any} value 原始值
 * @returns {number} 有限数值
 */
function toNum(value) {
  const n = Number(value)
  return Number.isFinite(n) ? n : 0
}

/**
 * 归一化规格：补默认值、裁剪长度、清洗数值。
 * @param {object} [spec] 原始规格
 * @returns {{chartType: string, title: string, unit: string, categories: string[], series: Array<{name: string, data: number[]}>}} 归一化结果
 */
export function normalizeChartSpec(spec = {}) {
  const src = spec && typeof spec === 'object' ? spec : {}
  const categories = (Array.isArray(src.categories) ? src.categories : [])
    .slice(0, MAX_CATEGORIES)
    .map((c) => String(c ?? ''))

  const rawSeries = Array.isArray(src.series) ? src.series.slice(0, MAX_SERIES) : []
  const series = rawSeries.map((s, i) => {
    const data = Array.isArray(s?.data) ? s.data : []
    return {
      name: String(s?.name ?? `系列 ${i + 1}`),
      /* 长度对齐分类轴：缺的补 0，多的截掉 —— 否则会错位 */
      data: categories.map((_, idx) => toNum(data[idx])),
    }
  })

  return {
    chartType: CHART_TYPES.includes(src.chartType) ? src.chartType : 'bar',
    title: String(src.title ?? ''),
    unit: String(src.unit ?? ''),
    categories,
    series,
  }
}

/**
 * 是否没有可画的数据（空态由渲染层做，不要让图表画一张空白画布）。
 * @param {object} spec 规格
 * @returns {boolean} 是否为空
 */
export function isEmptyChart(spec) {
  const s = normalizeChartSpec(spec)
  return s.categories.length === 0 || s.series.length === 0
}

/**
 * 同一份规格 → 表格模型（列 / 行），供表格视图与 CSV 导出共用。
 * @param {object} spec 规格
 * @param {string} [filename] 导出文件名
 * @returns {{columns: Array<{key: string, title: string}>, rows: Array<object>, filename: string}} 表格模型
 */
export function toTableModel(spec, filename) {
  const s = normalizeChartSpec(spec)
  const columns = [
    { key: 'name', title: '维度' },
    ...s.series.map((x, i) => ({ key: `s${i}`, title: x.name })),
  ]
  const rows = s.categories.map((name, i) => {
    const row = { key: `${name}-${i}`, name }
    s.series.forEach((x, j) => { row[`s${j}`] = x.data[i] })
    return row
  })
  return { columns, rows, filename: filename || `${s.title || 'dataset'}.csv` }
}
