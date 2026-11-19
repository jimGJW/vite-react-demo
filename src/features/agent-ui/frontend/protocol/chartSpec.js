/**
 * chartSpec.js · 图表规格 → ECharts option / 表格模型（纯函数 · 零依赖）
 * ===============================================================
 * 一份数据要能同时喂给「图表」和「表格 / Excel」两种视图，关键是把
 * **数据规格** 和 **渲染方式** 分开：
 *
 *   spec = { chartType, title, categories: ['1月', …], series: [{ name, data: [12, …] }], unit }
 *            ↓ buildChartOption()          ↓ toTableModel()
 *        ECharts option                  { columns, rows } → 表格 / CSV
 *
 * 两条约束（也是安全约束，别省）：
 *   1. 所有数值过 toNum()：模型可能给出 null / "12" / NaN，直接塞进 ECharts 会画崩；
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
      /* 长度对齐分类轴：缺的补 0，多的截掉 —— 否则 ECharts 会错位 */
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
 * 是否没有可画的数据（空态由渲染层做，不要让 ECharts 画一张空白画布）。
 * @param {object} spec 规格
 * @returns {boolean} 是否为空
 */
export function isEmptyChart(spec) {
  const s = normalizeChartSpec(spec)
  return s.categories.length === 0 || s.series.length === 0
}

/**
 * 规格 → ECharts option。
 * @param {object} spec 规格
 * @returns {object} 可直接 setOption 的 option
 */
export function buildChartOption(spec) {
  const s = normalizeChartSpec(spec)
  const multiSeries = s.series.length > 1

  const base = {
    color: [...CHART_PALETTE],
    tooltip: { trigger: s.chartType === 'pie' ? 'item' : 'axis', confine: true },
    legend: {
      show: multiSeries,
      top: 0,
      right: 0,
      itemWidth: 10,
      itemHeight: 10,
      textStyle: { fontSize: 11 },
    },
  }

  if (s.chartType === 'pie') {
    const first = s.series[0] || { name: '', data: [] }
    return {
      ...base,
      series: [{
        type: 'pie',
        name: first.name,
        radius: ['45%', '70%'],
        center: ['50%', '56%'],
        data: s.categories.map((name, i) => ({ name, value: first.data[i] })),
        label: { fontSize: 11, formatter: '{b} {d}%' },
        itemStyle: { borderWidth: 2, borderColor: '#fff' },
      }],
    }
  }

  /* 无论有没有单位都给 formatter：option 结构稳定，宿主换主题时不用再分支 */
  const axisLabel = {
    fontSize: 11,
    formatter: (v) => (s.unit ? `${v}${s.unit}` : `${v}`),
  }

  return {
    ...base,
    grid: { left: 6, right: 14, top: multiSeries ? 32 : 12, bottom: 2, containLabel: true },
    xAxis: {
      type: 'category',
      data: s.categories,
      axisTick: { show: false },
      axisLine: { lineStyle: { color: '#d9d9d9' } },
      axisLabel: { fontSize: 11 },
    },
    yAxis: {
      type: 'value',
      splitLine: { lineStyle: { type: 'dashed' } },
      axisLabel,
    },
    series: s.series.map((x) => (s.chartType === 'line'
      ? { type: 'line', name: x.name, data: x.data, smooth: true, symbolSize: 5, lineStyle: { width: 2 } }
      : { type: 'bar', name: x.name, data: x.data, barMaxWidth: 26, itemStyle: { borderRadius: [4, 4, 0, 0] } })),
  }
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
