/**
 * datasets.js · Vue 端 AI 演示数据集（口径与 React 端一致）
 * ===============================================================
 * 数据集是「业务数字的唯一真源」：图与文案都从这一份派生，
 * 避免出现「图上是 21.4、文案里写 +8.4%」这种对不上的情况。
 *
 * 约定：样本要能被逐字对照（文档 / 单测 / 截图），
 * 所以时间戳写死，不取当前时间。
 */

/** 渠道营收：两期对比，A2UI 经营分析场景与问数回答共用这一份 */
export const REVENUE_DATASET = Object.freeze({
  name: 'revenue',
  zh: '渠道营收',
  unit: '万元',
  range: '上月',
  previousLabel: '上月',
  categories: Object.freeze(['小程序', '门店', '外卖', '企业团购']),
  series: Object.freeze([
    Object.freeze({ name: '本月', data: Object.freeze([21.4, 12.8, 5.6, 1.4]) }),
    Object.freeze({ name: '上月', data: Object.freeze([19.2, 12.9, 6.4, 1.3]) }),
  ]),
})

/* 数值工具：与 React 端 backend/agent/intents.js 同口径 */
const sum = (arr) => arr.reduce((a, b) => a + b, 0)
const round1 = (n) => Math.round(n * 10) / 10
const pctOf = (cur, prev) => (prev ? round1(((cur - prev) / prev) * 100) : 0)

/**
 * 把「按维度 + 两期」的数据算成结论：合计、环比、占比、掉得最多的那个。
 * @param {object} ds 数据集（categories + series[本月, 上月]）
 * @returns {object} 派生结果
 */
export function analyzePair(ds) {
  const [cur, prev] = ds.series
  const total = round1(sum(cur.data))
  const prevTotal = round1(sum(prev.data))
  const rows = ds.categories.map((name, i) => ({
    name,
    value: cur.data[i],
    prev: prev.data[i],
    mom: pctOf(cur.data[i], prev.data[i]),
    share: total ? round1((cur.data[i] / total) * 100) : 0,
  }))
  const byValue = [...rows].sort((a, b) => b.value - a.value)
  const worst = [...rows].sort((a, b) => a.mom - b.mom)[0]
  return {
    rows,
    total,
    prevTotal,
    mom: pctOf(total, prevTotal),
    top: byValue[0],
    small: byValue[byValue.length - 1],
    worst,
    flat: rows.filter((r) => r !== byValue[0] && Math.abs(r.mom) < 2),
  }
}

/** 数据集名列表 */
export const DATASET_NAMES = Object.freeze(['revenue'])

/**
 * 这一批数据集对应的「数据生成时间」。
 * 写死而不是取当前时间：样本要能被逐字对照，时间戳每跑一次都变会让断言与文档一起失效。
 */
export const DATASET_STAMP = '2026-11-10T09:30:00+08:00'
