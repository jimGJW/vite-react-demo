/**
 * color-icons-gen.mjs · 本地彩色图标集生成器
 * ===============================================================
 * 从 @ant-design/icons-svg 提取图标 path，生成 src/components/ColorIcon/icons.js。
 * 生成物是运行时唯一真源：浏览器 / SSR 都不再依赖 antd 图标包内部结构。
 *
 * 为什么自建彩色图标而不是直接用 antd 单色图标：
 * - antd Outlined 全是 currentColor 单色，侧栏观感灰暗；
 * - iconfont 彩色图标多色渐变，本地 SVG + linearGradient 可离线等价实现，
 *   无 CDN 依赖、SSR 安全（渐变 id 由 useId 逐实例派生）。
 *
 * 用法：node scripts/color-icons-gen.mjs
 */
import { writeFileSync } from 'node:fs'

/* 侧栏 / 页头 / 常用操作图标，覆盖 Layout navItems + 生成页页头 + 手写页头部 */
const NAMES = [
  // 侧栏（buildNavItems 图标）
  'Home', 'Robot', 'Audio', 'Aim', 'Tool', 'Scan', 'Desktop', 'Form',
  'BgColors', 'BarChart', 'Dashboard', 'Appstore', 'FieldTime', 'Code',
  'Bell', 'Table', 'Lock', 'Codepen', 'Experiment', 'InfoCircle',
  'Api', 'Interaction', 'ShareAlt', 'Team', 'Partition',
  'FundProjectionScreen', 'DeploymentUnit', 'Message', 'Bulb', 'Rocket',
  'SafetyCertificate', 'NodeIndex', 'Highlight', 'Star', 'HeatMap',
  'Compass', 'Block', 'VideoCamera', 'Global', 'Environment',
  'RadarChart', 'History', 'Menu', 'Search', 'Read', 'Function',
  'Book', 'FileSearch', 'Cluster', 'Apartment', 'Branches', 'Gold',
  'Fire', 'Sun', 'Moon', 'Number', 'FolderOpen', 'Thunderbolt',
  // 页头 / 常用操作
  'ArrowLeft', 'FileText', 'Delete', 'Reload', 'Copy', 'Up', 'Down',
  'Plus', 'Alert', 'User', 'StepForward', 'Redo', 'Setting',
  'CheckCircle', 'CloseCircle', 'Warning', 'Cloud', 'Database',
  'Eye', 'Edit', 'Save', 'Filter', 'Calendar', 'Link', 'Mail',
  'Picture', 'PlayCircle', 'QuestionCircle', 'Trophy', 'Sky',
]

/* 配色分组：iconfont 云图标风格，高饱和明快渐变，按语义上色，未命中的按 name 稳定取色板 */
const PALETTES = [
  ['#3b82ff', '#a855f7'], // 蓝→紫（默认 / 通用）
  ['#c026d3', '#f43f5e'], // 品红→玫红（AI / 智能）
  ['#06b6d4', '#6366f1'], // 青→靛蓝（代码 / 开发）
  ['#10b981', '#3b82f6'], // 绿→蓝（数据 / 图表）
  ['#f59e0b', '#ec4899'], // 橙→粉（学习 / 文档）
  ['#ef4444', '#f97316'], // 珊瑚红→橙（火 / 热点）
  ['#22c55e', '#14b8a6'], // 亮绿→青（自然 / 状态）
  ['#4f46e5', '#06b6d4'], // 靛→青（网络 / 连接）
  ['#f59e0b', '#ef4444'], // 金→红（星 / 高亮）
]

const SEMANTIC = {
  // AI / 智能体
  Robot: 1, Audio: 1, Aim: 1, Message: 1, Api: 1, Interaction: 1,
  Experiment: 1, Thunderbolt: 1, Bulb: 1,
  // 代码 / 开发
  Code: 2, Codepen: 2, DeploymentUnit: 2, Branches: 2, Function: 2,
  Cluster: 2, Block: 2, Tool: 2, Scan: 2,
  // 数据 / 图表
  BarChart: 3, Dashboard: 3, RadarChart: 3, FundProjectionScreen: 3,
  HeatMap: 3, Table: 3, Number: 3,
  // 学习 / 文档
  Book: 4, Read: 4, FileSearch: 4, FileText: 4, Form: 4, FieldTime: 4,
  History: 4, Calendar: 4, Mail: 4, Link: 4,
  // 火 / 热点
  Fire: 5, Rocket: 5, Warning: 5, Alert: 5,
  // 自然 / 状态
  Home: 6, Tool: 6, SafetyCertificate: 6, CheckCircle: 6,
  Global: 7, Environment: 7, ShareAlt: 7, Cloud: 7, Database: 7,
  Apartment: 7, NodeIndex: 7, Partition: 7,
  // 星 / 高亮
  Star: 8, Sun: 8, Moon: 8, Gold: 8, Trophy: 8, Highlight: 8, Sky: 8,
}

const stableIndex = (name) => {
  let h = 0
  for (let i = 0; i < name.length; i += 1) h = (h * 31 + name.charCodeAt(i)) >>> 0
  return h % PALETTES.length
}

const icons = {}
const missing = []
for (const name of NAMES) {
  let mod
  try {
    mod = await import(`@ant-design/icons-svg/lib/asn/${name}Outlined.js`)
  } catch {
    missing.push(name)
    continue
  }
  const icon = (mod.default?.default || mod.default)?.icon
  if (!icon) {
    missing.push(name)
    continue
  }
  const viewBox = icon.attrs?.viewBox || '64 64 896 896'
  const paths = (icon.children || [])
    .filter((child) => child.tag === 'path' && child.attrs?.d)
    .map((child) => child.attrs.d)
  icons[name] = { viewBox, paths }
}

if (missing.length) {
  console.warn(`[color-icons] 未找到图标: ${missing.join(', ')}`)
}

const paletteMap = {}
for (const name of Object.keys(icons)) {
  const idx = SEMANTIC[name] ?? stableIndex(name)
  paletteMap[name] = PALETTES[idx]
}

const out = `/**
 * 由 scripts/color-icons-gen.mjs 生成，请勿手改。
 * 每个图标是 viewBox + paths（path 来自 @ant-design/icons-svg，MIT）。
 * 配色表 PALETTES 按语义分组（12/14 升级为高饱和云图标渐变），运行时由
 * ColorIcon 渲染成三色渐变 + 多 path 分层 + 主题辉光；中间色由双色板派生。
 */
export const COLOR_ICONS = ${JSON.stringify(icons, null, 2)}

export const ICON_PALETTES = ${JSON.stringify(paletteMap, null, 2)}

export const iconNames = Object.keys(COLOR_ICONS)
`

writeFileSync(new URL('../src/components/ColorIcon/icons.js', import.meta.url), out)
console.log(`[color-icons] 生成 ${Object.keys(icons).length} 个图标 → src/components/ColorIcon/icons.js`)
