/**
 * Screen12 数据真源：public/data-viz-gallery/12/js/base.js
 * 逐项转写 Highcharts 的 setOptions.colors / categories / series.data，
 * 不新增、不删减数据。
 */

// Highcharts.setOptions.colors
export const GLOBAL_COLORS = ['#8129dd', '#8ec63f', '#2756ca', '#f1b601', '#f86423', '#27aae3']

// chart1 / chart2 个人发稿量排行（天 / 月，两图数据一致）
export const RANKING_CATEGORIES = [
  '阿克苏', '地阿娇', '萨克斯', '奥苏乔', '小乔',
  '盎司看', '违纪', '万能家', '立海运', '阿萨',
]
export const RANKING_DATA = [635, 400, 300, 203, 107, 100, 65, 38, 31, 5]

// chart3 建稿类型统计图（天）
export const JGLX_CATEGORIES = ['宏观经济', '资本市场', '货币市场', '外汇市场', '债券市场', '大宗商品']
export const JGLX_SERIES = [
  { name: '原创', data: [5, 3, 4, 7, 2, 4] },
  { name: '编辑', data: [2, 2, 3, 2, 1, 7] },
  { name: '编译', data: [3, 4, 4, 2, 5, 3] },
]

// chart4 / chart5 各栏目发稿量趋势图（月 / 天）
export const TREND_MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
]
export const TREND_MONTH_SERIES = [
  { name: '全球财经', data: [1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 16, 12] },
  { name: '宏观经济', data: [3, 5, 7, 9, 11, 13, 15, 17, 19, 18, 17, 16] },
  { name: '货币市场', data: [3, 0.6, 3.5, 8.4, 13.5, 17.0, 18.6, 17.9, 14.3, 9.0, 3.9, 1.0] },
  { name: '外汇市场', data: [10, 14, 18, 22, 30, 28, 26, 24, 22, 21, 20, 19] },
  { name: '债券市场', data: [6, 8, 10, 13, 15, 16, 18, 19, 18, 17, 16, 15] },
  { name: '大宗商品', data: [8, 10, 12, 14, 16, 18, 16, 14, 13, 12, 11, 10] },
]
export const TREND_DAY_SERIES = [
  { name: '全球财经', data: [34, 3, 32, 7, 5, 22, 13, 15, 17, 19, 16, 12] },
  { name: '宏观经济', data: [3, 5, 7, 3, 11, 13, 5, 17, 0, 8, 7, 6] },
  { name: '货币市场', data: [3, 0.6, 3.5, 8.4, 13.5, 17.0, 18.6, 17.9, 14.3, 9.0, 3.9, 1.0] },
  { name: '外汇市场', data: [10, 14, 18, 22, 30, 28, 26, 24, 22, 21, 20, 19] },
  { name: '债券市场', data: [6, 8, 10, 13, 15, 16, 18, 19, 18, 17, 16, 15] },
  { name: '大宗商品', data: [8, 10, 12, 14, 16, 18, 16, 14, 13, 12, 11, 10] },
]

// chart6 / chart7 人机发稿量占比（天 / 月，环形图 innerSize: 80%）
export const HUMAN_DAY_DATA = [
  { name: '人工', value: 45.0 },
  { name: '机器人', value: 12.8 },
]
export const HUMAN_MONTH_DATA = [
  { name: '人工', value: 70.0 },
  { name: '机器人', value: 30.0 },
]

// chart8 / chart9 各栏目发稿量分布图（月 / 天，饼图 series name: 发稿量占比）
export const DISTRIBUTION_MONTH_DATA = [
  { name: '全球财经', value: 10 },
  { name: '宏观经济', value: 15.0 },
  { name: '货币市场', value: 20.0 },
  { name: '外汇市场', value: 15.0 },
  { name: '债券市场', value: 5.0 },
  { name: '大宗商品', value: 35.0 },
]
export const DISTRIBUTION_DAY_DATA = [
  { name: '全球财经', value: 2 },
  { name: '宏观经济', value: 30 },
  { name: '货币市场', value: 4.0 },
  { name: '外汇市场', value: 24.0 },
  { name: '债券市场', value: 5.0 },
  { name: '大宗商品', value: 5.0 },
]

// chart10 建稿类型统计图（资讯类型，天）
export const ZXLX_CATEGORIES = ['宏观经济', '资本市场', '货币市场', '外汇市场', '债券市场', '大宗商品']
export const ZXLX_SERIES = [
  { name: '要闻', data: [15, 3, 24, 7, 2, 4] },
  { name: '快讯', data: [12, 2, 23, 2, 1, 7] },
  { name: '资讯', data: [13, 4, 24, 2, 5, 3] },
]
