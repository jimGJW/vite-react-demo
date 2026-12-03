/**
 * Screen29 · 数据集中管理（从 Vue 源码逐项提取）
 * 本文件只导出常量，不导出任何组件。
 */

/* center.vue —— 顶部 6 个数字翻牌 */
export const CENTER_NUMBERS = [
  { title: '今年累计任务建次数', value: 120 },
  { title: '本月累计任务次数', value: 18 },
  { title: '今日累计任务次数', value: 2 },
  { title: '今年失败任务次数', value: 14 },
  { title: '今年成功任务次数', value: 106 },
  { title: '今年达标任务个数', value: 100 },
]

/* center.vue —— 年度负责人组件达标榜 */
export const RANKING_DATA = [
  { name: '周口', value: 55 },
  { name: '南阳', value: 120 },
  { name: '西峡', value: 78 },
  { name: '驻马店', value: 66 },
  { name: '新乡', value: 80 },
  { name: '新乡', value: 80 },
  { name: '新乡', value: 80 },
  { name: '新乡', value: 80 },
]

/* center.vue —— 水位球 */
export const WATER_DATA = [24, 45]

/* center.vue —— 通过率 / 达标率环形图 */
export const RATE_ITEMS = [
  {
    id: 'centerRate1',
    tips: 60,
    textStyle: '#3fc0fb',
    ringColor: ['#00bcd44a', 'transparent'],
    normal: '#03a9f4',
    shadowColor: '#97e2f5',
  },
  {
    id: 'centerRate2',
    tips: 40,
    textStyle: '#67e0e3',
    ringColor: ['#faf3a378', 'transparent'],
    normal: '#ff9800',
    shadowColor: '#fcebad',
  },
]

/* center.vue —— 两个小标题 */
export const RATE_LABELS = ['今日任务通过率', '今日任务达标率']

/* centerLeft1.vue —— 4 个循环增长的数字 */
export const LEFT1_NUMBERS = [
  { value: 15, text: '今日构建总量' },
  { value: 1144, text: '总共完成数量' },
  { value: 361, text: '正在编译数量' },
  { value: 157, text: '未通过数量' },
]

/* centreLeft1Chart.vue —— 玫瑰饼图 */
export const ROSE_COLORS = [
  '#37a2da', '#32c5e9', '#9fe6b8', '#ffdb5c',
  '#ff9f7f', '#fb7293', '#e7bcf3', '#8378ea',
]
export const ROSE_DATA = [
  { value: 10, name: 'rose1' },
  { value: 5, name: 'rose2' },
  { value: 15, name: 'rose3' },
  { value: 25, name: 'rose4' },
  { value: 20, name: 'rose5' },
  { value: 35, name: 'rose6' },
]

/* centreLeft2Chart.vue —— 极坐标柱状雷达 */
export const POLAR_CATEGORIES = [
  'there1', 'there2', 'there3', 'there4', 'there5',
  'there6', 'there7', 'there8', 'there9', 'there10 ',
]
export const POLAR_DATA = [
  { value: 87, color: '#f54d4d' },
  { value: 80, color: '#f87544' },
  { value: 75, color: '#ffae00' },
  { value: 69, color: '#dcff00' },
  { value: 63, color: '#25d053' },
  { value: 54, color: '#01fff5' },
  { value: 47, color: '#007cff' },
  { value: 40, color: '#4245ff' },
  { value: 35, color: '#c32eff' },
  { value: 33, color: '#ff62e8' },
]

/* centerRight1.vue —— 任务完成排行榜表格 */
export const BOARD_HEADER = ['组件', '分支', '覆盖率']
export const BOARD_ROWS = [
  { comp: '组件1', branch: 'dev-1', trend: '↑', pct: '75%', up: true },
  { comp: '组件2', branch: 'dev-2', trend: '↓', pct: '33%', up: false },
  { comp: '组件3', branch: 'dev-3', trend: '↑', pct: '100%', up: true },
  { comp: '组件4', branch: 'rea-1', trend: '↑', pct: '94%', up: true },
  { comp: '组件5', branch: 'rea-2', trend: '↑', pct: '95%', up: true },
  { comp: '组件6', branch: 'fix-2', trend: '↑', pct: '63%', up: true },
  { comp: '组件7', branch: 'fix-4', trend: '↑', pct: '84%', up: true },
  { comp: '组件8', branch: 'fix-7', trend: '↓', pct: '46%', up: false },
  { comp: '组件9', branch: 'dev-2', trend: '↓', pct: '13%', up: false },
  { comp: '组件10', branch: 'dev-9', trend: '↑', pct: '76%', up: true },
]

/* centerRight2.vue —— 产品销售渠道胶囊图 */
export const CAPSULE_DATA = [
  { name: '南阳', value: 167 },
  { name: '周口', value: 67 },
  { name: '漯河', value: 123 },
  { name: '郑州', value: 55 },
  { name: '西峡', value: 98 },
]

/* centreRight2Chart1.vue —— 三城市雷达 */
export const RADAR_INDICATORS = [
  { name: 'AQI', max: 300 },
  { name: 'PM2.5', max: 250 },
  { name: 'PM10', max: 300 },
  { name: 'CO', max: 5 },
  { name: 'NO2', max: 200 },
  { name: 'SO2', max: 100 },
]
export const RADAR_SERIES = [
  {
    name: '北京',
    color: '#F9713C',
    opacity: 0.1,
    data: [
      [94, 69, 114, 2.08, 73, 39, 22],
      [99, 73, 110, 2.43, 76, 48, 23],
      [31, 12, 30, 0.5, 32, 16, 24],
      [42, 27, 43, 1, 53, 22, 25],
      [154, 117, 157, 3.05, 92, 58, 26],
      [234, 185, 230, 4.09, 123, 69, 27],
      [160, 120, 186, 2.77, 91, 50, 28],
    ],
  },
  {
    name: '上海',
    color: '#B3E4A1',
    opacity: 0.05,
    data: [
      [91, 45, 125, 0.82, 34, 23, 1],
      [65, 27, 78, 0.86, 45, 29, 2],
      [83, 60, 84, 1.09, 73, 27, 3],
      [109, 81, 121, 1.28, 68, 51, 4],
      [106, 77, 114, 1.07, 55, 51, 5],
      [109, 81, 121, 1.28, 68, 51, 6],
      [106, 77, 114, 1.07, 55, 51, 7],
    ],
  },
  {
    name: '广州',
    color: 'rgb(238, 197, 102)',
    opacity: 0.05,
    data: [
      [84, 94, 140, 2.238, 68, 18, 22],
      [93, 77, 104, 1.165, 53, 7, 23],
      [99, 130, 227, 3.97, 55, 15, 24],
      [146, 84, 139, 1.094, 40, 17, 25],
      [113, 108, 137, 1.481, 48, 15, 26],
      [81, 48, 62, 1.619, 26, 3, 27],
      [56, 48, 68, 1.336, 37, 9, 28],
    ],
  },
]

/* bottomLeftChart.vue —— 33 个区域的柱线图 */
export const BOTTOM_CATEGORIES = [
  '市区', '万州', '江北', '南岸', '北碚', '綦南', '长寿', '永川', '璧山', '江津',
  '城口', '大足', '垫江', '丰都', '奉节', '合川', '江津区', '开州', '南川', '彭水',
  '黔江', '石柱', '铜梁', '潼南', '巫山', '巫溪', '武隆', '秀山', '酉阳', '云阳',
  '忠县', '川东', '检修',
]
export const BOTTOM_LINE_DATA = [
  18092, 20728, 24045, 28348, 32808, 36097, 39867, 44715, 48444, 50415,
  56061, 62677, 59521, 67560, 18092, 20728, 24045, 28348, 32808, 36097,
  39867, 44715, 48444, 50415, 36097, 39867, 44715, 48444, 50415, 50061,
  32677, 49521, 32808,
]
export const BOTTOM_BAR_DATA = [
  4600, 5000, 5500, 6500, 7500, 8500, 9900, 12500, 14000, 21500,
  23200, 24450, 25250, 33300, 4600, 5000, 5500, 6500, 7500, 8500,
  9900, 22500, 14000, 21500, 8500, 9900, 12500, 14000, 21500, 23200,
  24450, 25250, 7500,
]
export const BOTTOM_RATE_DATA = BOTTOM_BAR_DATA.map((v, i) =>
  (v / BOTTOM_LINE_DATA[i]).toFixed(2)
)

/* bottomRightChart.vue —— 工单修复与满意度（原页动态随机，此处保留结构用固定数据） */
export const WEEK_CATEGORIES = ['11/17', '11/18', '11/19', '11/20', '11/21', '11/22', '11/23']
export const WEEK_LINE_DATA = [5234, 8123, 3456, 9876, 6543, 11012, 4567]
export const WEEK_MAX_DATA = [12000, 12000, 12000, 12000, 12000, 12000, 12000]
export const RADAR_MY_DATA = [4567, 5.2, 7.1, 0.9]
export const RADAR_AVG_DATA = [6234, 6.1, 7.8, 1.0]
