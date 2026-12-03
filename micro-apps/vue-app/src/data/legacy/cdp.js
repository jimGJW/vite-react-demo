/**
 * data/legacy/cdp.js · 存量项目「cdp-admin-portal」的脱敏内容层
 * ===============================================================
 * 体例对齐主 React 工程：内容与视图分离 —— 这里只放**数据与文案**，
 * 页面（src/pages/legacy/VehicleConfig/index.vue）只负责渲染与交互。
 * 与 React 侧 src/lib/legacy/*.js 的角色一致（内容唯一真源）。
 *
 * 源项目特征（Vue 2 + element-ui，vue-admin-template 骨架）：
 *   - 业务域 = 车型配置：车系 series / 品牌 brand / 渠道 channel /
 *     颜色 color / 选装 option / 参数 parameter / 车型 carmodel
 *   - 每个域都是「表格 + 筛选 + 行内编辑/删除」的典型 CRUD 页
 *   - 车型页带 isMySelf 标记（是否本渠道自建车型）、Channelchoice 分支
 *
 * 脱敏铁律：
 *   - 字段结构、状态机、联动关系（车系→车型→颜色→选装）**完整保留**，
 *     这是「功能逻辑」本体；
 *   - 品牌名/车系名/车型名/经销商名一律换成「示范品牌 A」「示例车系 01」这类
 *     中性占位，不留任何真实车企标识；
 *   - 金额、人名、手机号全部为构造值。
 *
 * 数据确定性：用固定种子的伪随机（mulberry32）派生，
 * 刷新页面不会跳变，便于回归对比。
 */

/* ------------------------------------------------------------------ *
 * 确定性伪随机：固定种子 → 固定序列
 * 取数器实现在 ./seed.js（与 dcop.js 共用一份，避免各写一遍跑偏）
 * ------------------------------------------------------------------ */

import { rng, pick, dayOf } from './seed.js'

/* ------------------------------------------------------------------ *
 * 字典：渠道 / 车型状态（源项目的下拉枚举）
 * ------------------------------------------------------------------ */

/** 渠道字典 —— 对应源项目 channel 表 */
export const CHANNELS = [
  { id: 'CH-01', name: '直营门店', desc: '品牌直营门店', remark: '总部统一维护车型池' },
  { id: 'CH-02', name: '区域代理', desc: '区域代理渠道', remark: '允许自行扩展车型' },
  { id: 'CH-03', name: '线上商城', desc: '线上直销渠道', remark: '仅同步主推车型' },
  { id: 'CH-04', name: '企业客户', desc: '大客户直采', remark: '走批量报价流程' },
]

/** 车型状态字典 —— 源项目 seriesStatus / orderStatus 同构 */
export const MODEL_STATUS = [
  { value: 'onSale', label: '在售', tone: 'success' },
  { value: 'preSale', label: '预售', tone: 'processing' },
  { value: 'stopSale', label: '停产', tone: 'default' },
]

/** 车型年款范围 */
export const MODEL_YEARS = [2024, 2025, 2026]

/* ------------------------------------------------------------------ *
 * 品牌与车系（两级结构，对应源项目 brand → series）
 * ------------------------------------------------------------------ */

const BRAND_SEED = [
  { code: 'BD-A', name: '示范品牌 A', cls: '轿车' },
  { code: 'BD-B', name: '示范品牌 B', cls: 'SUV' },
  { code: 'BD-C', name: '示范品牌 C', cls: 'MPV' },
]

const SERIES_SEED = [
  { code: 'S-01', brand: 'BD-A', cn: '示例车系 01', en: 'Sample Series 01', line: '示例车型线 A' },
  { code: 'S-02', brand: 'BD-A', cn: '示例车系 02', en: 'Sample Series 02', line: '示例车型线 A' },
  { code: 'S-03', brand: 'BD-B', cn: '示例车系 03', en: 'Sample Series 03', line: '示例车型线 B' },
  { code: 'S-04', brand: 'BD-B', cn: '示例车系 04', en: 'Sample Series 04', line: '示例车型线 B' },
  { code: 'S-05', brand: 'BD-B', cn: '示例车系 05', en: 'Sample Series 05', line: '示例车型线 C' },
  { code: 'S-06', brand: 'BD-C', cn: '示例车系 06', en: 'Sample Series 06', line: '示例车型线 D' },
  { code: 'S-07', brand: 'BD-C', cn: '示例车系 07', en: 'Sample Series 07', line: '示例车型线 D' },
  { code: 'S-08', brand: 'BD-A', cn: '示例车系 08', en: 'Sample Series 08', line: '示例车型线 E' },
]

/** 品牌列表 */
export const BRANDS = BRAND_SEED.map((b) => ({
  id: b.code,
  brandCode: b.code,
  brandName: b.name,
  classCode: b.cls,
}))

/** 车系列表 */
export const SERIES = SERIES_SEED.map((s, i) => ({
  id: `SR-${String(i + 1).padStart(3, '0')}`,
  seriesCode: s.code,
  seriesNameCn: s.cn,
  seriesNameEn: s.en,
  seriesLine: s.line,
  brandCode: s.brand,
  seriesStatus: i % 5 === 4 ? 'stopSale' : i % 3 === 2 ? 'preSale' : 'onSale',
  classCode: BRAND_SEED.find((b) => b.code === s.brand)?.cls || '轿车',
}))

/* ------------------------------------------------------------------ *
 * 车型（核心实体，对应源项目 carmodel 表）
 * ------------------------------------------------------------------ */

const DESC_CN = ['舒适版', '尊贵版', '智享版', '旗舰版', '运动版', '探索版']
const DESC_EN = ['Comfort', 'Prestige', 'Smart', 'Flagship', 'Sport', 'Explorer']

function buildModels() {
  const out = []
  let n = 0
  for (const s of SERIES) {
    const r = rng(s.seriesCode.charCodeAt(2) * 7919 + s.seriesCode.length * 131)
    const count = 4 + Math.floor(r() * 3)
    for (let i = 0; i < count; i += 1) {
      n += 1
      const idx = Math.floor(r() * DESC_CN.length)
      const year = MODEL_YEARS[Math.floor(r() * MODEL_YEARS.length)]
      const self = r() > 0.72
      out.push({
        modelId: `MD-${String(n).padStart(4, '0')}`,
        modelCode: `${s.seriesCode.replace('S-', '')}${String(year).slice(2)}${String(i + 1).padStart(2, '0')}`,
        modelYear: year,
        seriesId: s.id,
        seriesNameCn: s.seriesNameCn,
        seriesCode: s.seriesCode,
        modelLineId: s.seriesLine,
        modelLineName: s.seriesLine,
        modelDescCn: DESC_CN[idx],
        modelDescEn: DESC_EN[idx],
        engineId: `EN-${1 + Math.floor(r() * 4)}`,
        /** 是否本渠道自建车型（源项目 isMySelf 字段，决定可做的操作） */
        isMySelf: self ? '1' : '0',
        /** 已绑定渠道（源项目车型-渠道关系） */
        channelIds: [pick(CHANNELS, r).id],
        modelStatus: r() > 0.78 ? 'stopSale' : r() > 0.55 ? 'preSale' : 'onSale',
        createTime: dayOf(r, 2025),
      })
    }
  }
  return out
}

/** 车型列表 */
export const MODELS = buildModels()

/* ------------------------------------------------------------------ *
 * 颜色（对应源项目 color 表：车系下挂颜色 + 漆面）
 * ------------------------------------------------------------------ */

const COLOR_SEED = [
  { cn: '珍珠白', en: 'Pearl White', paint: '珠光漆', hex: '#f3f4f6' },
  { cn: '曜石黑', en: 'Obsidian Black', paint: '金属漆', hex: '#1f2430' },
  { cn: '天青蓝', en: 'Sky Blue', paint: '金属漆', hex: '#3b82f6' },
  { cn: '赤霞红', en: 'Crimson Red', paint: '珠光漆', hex: '#dc2626' },
  { cn: '松林绿', en: 'Forest Green', paint: '哑光漆', hex: '#15803d' },
  { cn: '流沙金', en: 'Desert Gold', paint: '金属漆', hex: '#d4a017' },
  { cn: '石墨灰', en: 'Graphite Grey', paint: '哑光漆', hex: '#6b7280' },
]

/** 颜色列表：每个车系挂 4~5 个颜色 */
export const COLORS = SERIES.flatMap((s, si) => {
  const r = rng(s.seriesCode.charCodeAt(2) * 3571 + 91)
  const take = 4 + Math.floor(r() * 2)
  return COLOR_SEED.slice(0, take).map((c, ci) => ({
    id: `CO-${si + 1}${ci + 1}`,
    colorId: `C${si + 1}${String(ci + 1).padStart(2, '0')}`,
    colorNameCn: c.cn,
    colorNameEn: c.en,
    colorPainting: c.paint,
    colorHex: c.hex,
    seriesId: s.id,
    seriesNameCn: s.seriesNameCn,
    colorStatus: ci === take - 1 && r() > 0.75 ? 'stopSale' : 'onSale',
    createTime: dayOf(r, 2025),
  }))
})

/* ------------------------------------------------------------------ *
 * 选装（对应源项目 option 表：车系 + 分组 + 价格）
 * ------------------------------------------------------------------ */

const OPTION_GROUPS = ['外观套件', '内饰配置', '动力总成', '智能驾驶', '舒适便利']
const OPTION_SEED = [
  '全景天窗', '运动包围', '矩阵大灯', '真皮座椅', '座椅通风加热', '氛围灯',
  '电动尾门', '空气悬架', '四驱系统', '辅助驾驶增强', '自适应巡航', '车道保持',
  '车载冰箱', '车载香氛', '按摩座椅', 'SONY 音响',
]

/** 选装列表 */
export const OPTIONS = SERIES.flatMap((s, si) => {
  const r = rng(s.seriesCode.charCodeAt(2) * 6151 + 37)
  const take = 6 + Math.floor(r() * 4)
  return OPTION_SEED.slice(0, take).map((name, oi) => ({
    id: `OP-${si + 1}${String(oi + 1).padStart(2, '0')}`,
    optionId: `O${si + 1}${String(oi + 1).padStart(2, '0')}`,
    optionNameCn: name,
    seriesId: s.id,
    seriesNameCn: s.seriesNameCn,
    optionGroup: OPTION_GROUPS[oi % OPTION_GROUPS.length],
    optionPrice: (0.3 + r() * 6).toFixed(2) * 1000,
    optionStatus: r() > 0.85 ? 'stopSale' : 'onSale',
    createTime: dayOf(r, 2025),
  }))
})

/* ------------------------------------------------------------------ *
 * 技术参数（对应源项目 parameter 表：编码 / 名称 / 单位 / 创建人）
 * ------------------------------------------------------------------ */

const PARAM_SEED = [
  ['P-001', '整车整备质量', 'kg'],
  ['P-002', '车身结构', '-'],
  ['P-003', '轴距', 'mm'],
  ['P-004', '发动机排量', 'L'],
  ['P-005', '最大功率', 'kW'],
  ['P-006', '最大扭矩', 'N·m'],
  ['P-007', '百公里加速时间', 's'],
  ['P-008', '综合工况油耗', 'L/100km'],
  ['P-009', '电池容量', 'kWh'],
  ['P-010', '续航里程', 'km'],
  ['P-011', '最高车速', 'km/h'],
  ['P-012', '最小离地间隙', 'mm'],
  ['P-013', '整备胎规格', '-'],
  ['P-014', '主被动安全气囊数', '个'],
]

/** 参数列表 */
export const PARAMETERS = PARAM_SEED.map(([code, name, unit], i) => ({
  id: `PR-${String(i + 1).padStart(3, '0')}`,
  parameterCode: code,
  parameterName: name,
  parameterUnit: unit,
  createUser: i % 3 === 0 ? '管理员 A' : '管理员 B',
  createTime: dayOf(rng(code.charCodeAt(1) * 977), 2024),
}))

/* ------------------------------------------------------------------ *
 * 派生统计（页面 KPI 直接消费，不再各自散着算）
 * ------------------------------------------------------------------ */

/** 各车系的车型数 / 颜色数 / 选装数 —— 左侧树节点右侧角标 */
export function seriesStats() {
  return SERIES.map((s) => ({
    seriesId: s.id,
    modelCount: MODELS.filter((m) => m.seriesId === s.id).length,
    colorCount: COLORS.filter((c) => c.seriesId === s.id).length,
    optionCount: OPTIONS.filter((o) => o.seriesId === s.id).length,
    selfCount: MODELS.filter((m) => m.seriesId === s.id && m.isMySelf === '1').length,
  }))
}

/** 全库汇总 */
export const OVERVIEW = {
  brandCount: BRANDS.length,
  seriesCount: SERIES.length,
  modelCount: MODELS.length,
  colorCount: COLORS.length,
  optionCount: OPTIONS.length,
  parameterCount: PARAMETERS.length,
  onSaleCount: MODELS.filter((m) => m.modelStatus === 'onSale').length,
  selfCount: MODELS.filter((m) => m.isMySelf === '1').length,
}
