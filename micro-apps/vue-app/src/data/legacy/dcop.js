/**
 * data/legacy/dcop.js · 存量项目「dcop-admin-portal / saic-backend」的脱敏内容层
 * ===============================================================
 * 体例对齐主 React 工程：内容与视图分离，数据与文案都在这里，
 * 页面（src/pages/legacy/DealerWorkbench/index.vue）只管渲染与交互。
 *
 * 源项目特征（Vue 2 + element-ui + iview + mint-ui，DealerApp 骨架）：
 *   - 业务域 = 经销商侧后台：订单 order / 线索 leads / 发票 invoice /
 *     订单分析 report/orderanaly / 客流漏斗 report/shopflow /
 *     线索规则 rulecreation / Excel 导出 / 文件上传
 *   - 订单页 1563 行，是典型的「超大表格页」：多状态、多字段、行内操作 + 详情弹窗
 *   - 规则页 creatrule.vue 717 行：条件构造器（左值 + 运算符 + 右值 三段式）
 *
 * 脱敏铁律：保留完整字段结构与状态流转关系；客户名/手机号/工号/结算单号
 *   全部替换为构造值；不保留任何真实经销商标识。
 */

import { rng, pick } from './seed.js'

/* ------------------------------------------------------------------ *
 * 字典
 * ------------------------------------------------------------------ */

/** 订单状态 —— 源项目 orderStatus 的取值集合（含流转顺序） */
export const ORDER_STATUS = [
  { value: 'pending', label: '待确认', tone: 'info', next: 'confirmed' },
  { value: 'confirmed', label: '已确认', tone: 'warning', next: 'delivered' },
  { value: 'delivered', label: '已交付', tone: 'success', next: 'settled' },
  { value: 'settled', label: '已结算', tone: 'default', next: null },
  { value: 'cancelled', label: '已取消', tone: 'danger', next: null },
]

/** 发票状态 —— 源项目 invoiceStatus */
export const INVOICE_STATUS = [
  { value: 'none', label: '未申请', tone: 'default' },
  { value: 'applied', label: '已申请', tone: 'processing' },
  { value: 'issued', label: '已开票', tone: 'success' },
  { value: 'rejected', label: '已驳回', tone: 'danger' },
]

/** 线索阶段 —— 源项目 shopflow 的客流漏斗层级 */
export const LEAD_STAGES = [
  { value: 'total', label: '到店客流', field: 'walkinLeadsTotal' },
  { value: 'firstYellow', label: '首问线索', field: 'walkinLeadsFirstYellowCnt' },
  { value: 'firstNotYellow', label: '首问非线索', field: 'walkinLeadsFirstNotyellowCnt' },
  { value: 'noCar', label: '无车需求', field: 'walkinLeadsNoCarCnt' },
]

/** 规则运算符 —— 源项目 boundsymbolName */
export const RULE_OPERATORS = [
  { value: 'eq', label: '等于' },
  { value: 'ne', label: '不等于' },
  { value: 'gt', label: '大于' },
  { value: 'gte', label: '大于等于' },
  { value: 'lt', label: '小于' },
  { value: 'lte', label: '小于等于' },
  { value: 'in', label: '包含于' },
]

/** 规则左值候选字段 —— 源项目 lhsKeyName */
export const RULE_KEYS = [
  { value: 'budget', label: '客户预算区间' },
  { value: 'intentLevel', label: '意向等级' },
  { value: 'visitCount', label: '到店次数' },
  { value: 'testDrive', label: '是否试驾' },
  { value: 'cityTier', label: '城市级别' },
  { value: 'carType', label: '车型偏好' },
]

/* ------------------------------------------------------------------ *
 * 基础字典数据
 * ------------------------------------------------------------------ */

/** 销售顾问（脱敏） */
export const CONSULTANTS = [
  { userId: 'SC-01', name: '顾问 A', city: '示例城市一' },
  { userId: 'SC-02', name: '顾问 B', city: '示例城市一' },
  { userId: 'SC-03', name: '顾问 C', city: '示例城市二' },
  { userId: 'SC-04', name: '顾问 D', city: '示例城市二' },
  { userId: 'SC-05', name: '顾问 E', city: '示例城市三' },
  { userId: 'SC-06', name: '顾问 F', city: '示例城市三' },
]

/** 车型（与 cdp 域同源，脱敏后独立一份，避免跨模块耦合） */
const MODEL_SEED = [
  { code: 'S01', series: '示例车系 01', model: '示例车型 01 舒适版' },
  { code: 'S01', series: '示例车系 01', model: '示例车型 01 尊贵版' },
  { code: 'S02', series: '示例车系 02', model: '示例车型 02 智享版' },
  { code: 'S03', series: '示例车系 03', model: '示例车型 03 旗舰版' },
  { code: 'S03', series: '示例车系 03', model: '示例车型 03 运动版' },
  { code: 'S04', series: '示例车系 04', model: '示例车型 04 探索版' },
  { code: 'S05', series: '示例车系 05', model: '示例车型 05 舒适版' },
  { code: 'S06', series: '示例车系 06', model: '示例车型 06 尊贵版' },
]

/* ------------------------------------------------------------------ *
 * 订单（核心实体，对应源项目 order 表）
 * ------------------------------------------------------------------ */

function buildOrders() {
  const r = rng(20260731)
  const out = []
  const n = 56
  for (let i = 0; i < n; i += 1) {
    const m = pick(MODEL_SEED, r)
    const c = pick(CONSULTANTS, r)
    const payment = Math.round((8 + r() * 32) * 10000) / 100
    const rate = [0.3, 0.5, 0.8, 1][Math.floor(r() * 4)]
    const status = pick(ORDER_STATUS, r).value
    const month = 1 + Math.floor(r() * 11)
    const day = 1 + Math.floor(r() * 28)
    const date = `2026-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`
    out.push({
      orderId: `SO-2026${String(i + 1).padStart(4, '0')}`,
      customerCode: `CU-${String(1000 + i)}`,
      custName: `示例客户 ${String.fromCharCode(65 + (i % 26))}`,
      oppCustName: `商机客户 ${String.fromCharCode(65 + (i % 20))}`,
      oppCustMobile: `138****${String(1000 + (i % 9000)).slice(-4)}`,
      modelId: m.code,
      seriesNameCn: m.series,
      modelDescCn: m.model,
      paymentMoney: payment,
      currentMoney: Math.round(payment * rate * 100) / 100,
      orderStatus: status,
      invoiceStatus: pick(INVOICE_STATUS, r).value,
      invoiceReqDate: status === 'settled' ? date : '',
      deliveryDate: status === 'delivered' || status === 'settled' ? date : '',
      realDeliveryDate: status === 'settled' ? date : '',
      createTime: date,
      salesConsultantName: c.name,
      workNo: `W${String(10000 + i)}`,
      settlementNo: status === 'settled' ? `ST${String(9000 + i)}` : '',
    })
  }
  // 按下单时间倒序（列表页的默认排序）
  return out.sort((a, b) => (a.createTime < b.createTime ? 1 : -1))
}

/** 订单列表 */
export const ORDERS = buildOrders()

/* ------------------------------------------------------------------ *
 * 订单分析报表（对应源项目 report/orderanaly.vue）
 * ------------------------------------------------------------------ */

/**
 * 近 12 个月订单分析：期初订单 / 有效订单 / 新增订单 / 首单客户 / 转化订单。
 * 源项目字段：beginOrderCnt / effectiveOrderCnt / increaseOrderCnt /
 *              firstOrderCnt / transferOrderCnt
 */
export const ORDER_ANALYSIS = (() => {
  const r = rng(88771)
  const months = ['2025-08', '2025-09', '2025-10', '2025-11', '2025-12', '2026-01',
    '2026-02', '2026-03', '2026-04', '2026-05', '2026-06', '2026-07']
  let base = 34
  return months.map((m) => {
    const effectiveOrderCnt = base + Math.floor(r() * 16)
    const beginOrderCnt = base
    const increaseOrderCnt = effectiveOrderCnt - beginOrderCnt
    const firstOrderCnt = Math.floor(effectiveOrderCnt * (0.22 + r() * 0.2))
    const transferOrderCnt = Math.floor(effectiveOrderCnt * (0.12 + r() * 0.16))
    base = effectiveOrderCnt
    return {
      month: m,
      beginOrderCnt,
      effectiveOrderCnt,
      increaseOrderCnt,
      firstOrderCnt,
      transferOrderCnt,
    }
  })
})()

/* ------------------------------------------------------------------ *
 * 客流漏斗（对应源项目 report/shopflow.vue）
 * ------------------------------------------------------------------ */

/**
 * 各门店客流漏斗数据。
 * 源项目字段：walkinLeadsTotal / walkinLeadsFirstYellowCnt /
 *              walkinLeadsFirstYellowRate / walkinLeadsFirstNotyellowCnt /
 *              walkinLeadsNoCarCnt
 */
export const SHOP_FLOW = (() => {
  const r = rng(55231)
  const shops = ['示例门店 一', '示例门店 二', '示例门店 三', '示例门店 四', '示例门店 五']
  return shops.map((name) => {
    const walkinLeadsTotal = 80 + Math.floor(r() * 120)
    const walkinLeadsFirstYellowCnt = Math.floor(walkinLeadsTotal * (0.3 + r() * 0.2))
    const walkinLeadsNoCarCnt = Math.floor(walkinLeadsTotal * (0.08 + r() * 0.1))
    const walkinLeadsFirstNotyellowCnt = walkinLeadsTotal - walkinLeadsFirstYellowCnt - walkinLeadsNoCarCnt
    return {
      shopName: name,
      walkinLeadsTotal,
      walkinLeadsFirstYellowCnt,
      walkinLeadsFirstYellowRate:
        Math.round((walkinLeadsFirstYellowCnt / walkinLeadsTotal) * 1000) / 10,
      walkinLeadsFirstNotyellowCnt,
      walkinLeadsNoCarCnt,
    }
  })
})()

/* ------------------------------------------------------------------ *
 * 线索规则（对应源项目 rulecreation）
 * ------------------------------------------------------------------ */

const RULE_SEED = [
  { ruleName: '高预算优先派单', salience: 92, lhsKeyName: 'budget', boundsymbolName: 'gte', lhsValueName: '30 万以上' },
  { ruleName: '二次到店重点跟进', salience: 88, lhsKeyName: 'visitCount', boundsymbolName: 'gte', lhsValueName: '2 次' },
  { ruleName: '试驾客户即时跟进', salience: 85, lhsKeyName: 'testDrive', boundsymbolName: 'eq', lhsValueName: '已试驾' },
  { ruleName: '一线城市加派顾问', salience: 80, lhsKeyName: 'cityTier', boundsymbolName: 'eq', lhsValueName: '一线' },
  { ruleName: 'SUV 偏好定向匹配', salience: 76, lhsKeyName: 'carType', boundsymbolName: 'in', lhsValueName: 'SUV / MPV' },
  { ruleName: '低意向客户降权', salience: 45, lhsKeyName: 'intentLevel', boundsymbolName: 'lte', lhsValueName: '低' },
]

/** 规则列表 */
export const RULES = RULE_SEED.map((r, i) => ({
  id: `RL-${String(i + 1).padStart(3, '0')}`,
  ruleName: r.ruleName,
  salience: r.salience,
  lhsKeyName: r.lhsKeyName,
  boundsymbolName: r.boundsymbolName,
  lhsValueName: r.lhsValueName,
  userName: i % 2 === 0 ? '规则管理员 A' : '规则管理员 B',
  enabled: i !== 5,
  createTime: `2026-0${(i % 6) + 1}-1${i % 9}`,
}))

/* ------------------------------------------------------------------ *
 * 派生统计
 * ------------------------------------------------------------------ */

/** 订单汇总（页面 KPI 直接消费） */
export const OVERVIEW = (() => {
  const valid = ORDERS.filter((o) => o.orderStatus !== 'cancelled')
  const paid = valid.reduce((s, o) => s + o.currentMoney, 0)
  return {
    total: ORDERS.length,
    valid: valid.length,
    pending: ORDERS.filter((o) => o.orderStatus === 'pending').length,
    delivered: ORDERS.filter((o) => o.orderStatus === 'delivered' || o.orderStatus === 'settled').length,
    paidAmount: Math.round(paid * 100) / 100,
    avgAmount: Math.round((paid / Math.max(valid.length, 1)) * 100) / 100,
    invoicePending: ORDERS.filter((o) => o.invoiceStatus === 'applied').length,
  }
})()

/** 状态字典查表 */
export const STATUS_MAP = new Map(ORDER_STATUS.map((s) => [s.value, s]))
export const INVOICE_MAP = new Map(INVOICE_STATUS.map((s) => [s.value, s]))
export const OPERATOR_MAP = new Map(RULE_OPERATORS.map((o) => [o.value, o]))
export const RULE_KEY_MAP = new Map(RULE_KEYS.map((k) => [k.value, k]))
