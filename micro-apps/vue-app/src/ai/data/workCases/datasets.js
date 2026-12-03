/**
 * mock/fixtures/datasets.js · 业务数据集（纯数据 · 后端「数据库」）
 * ===============================================================
 * 这里放的是**真项目里该存在数据库里、由接口查出来的东西**：
 * 渠道营收、每日新增、订单草稿……
 *
 * 为什么单独一个文件、而不是写在 agentBrain 里：
 *   1. 图表、表格、文案里的数字必须同源。以前 `REVENUE` 写在 agentBrain，
 *      文案里的「41.2 万」「+3.5%」「-12.5%」是手写死的另一份，
 *      改一个数就得同步改五处，迟早对不上。现在数值只在这里，文案由它算出来。
 *   2. 页面不该持有业务数字。页面只调 `mock://data/metrics` 拿，
 *      换真后端时把 url 换成 `/api/metrics` 就行 —— 数字一行都不用搬。
 *   3. 单测能直接拿这份样本断言「文案与图表一致」。
 *
 * 结构约定（一类指标一份）：
 *   name / zh / unit / range     标识与展示单位
 *   categories / series[]        图表与表格共用的两维数据
 *   previousTotal                上一周期合计（算环比用，不在 series 里的指标需要它）
 *   weekend                      需要标注的时间点（算「周末贡献」用）
 *   extra                        该指标专属的事实（如订单草稿的杯型、甜度）
 */

/**
 * 渠道营收：四个渠道 × 本月/上月。
 * 环比、占比、掉量渠道全部由这一份数据算出，不在别处写第二遍。
 */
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

/**
 * 每日新增用户：一周日粒度。
 * previousTotal 是上一周期合计（算环比用）；weekend 标注哪两天算周末。
 */
export const NEW_USERS_DATASET = Object.freeze({
  name: 'newUsers',
  zh: '新增用户',
  unit: '人',
  range: '11-04 ~ 11-10',
  week: '2026-W45',
  previousLabel: '上一周期',
  previousTotal: 2317,
  weekend: Object.freeze(['11-07', '11-08']),
  categories: Object.freeze(['11-04', '11-05', '11-06', '11-07', '11-08', '11-09', '11-10']),
  series: Object.freeze([
    Object.freeze({ name: '新增用户', data: Object.freeze([312, 348, 401, 388, 452, 486, 431]) }),
  ]),
})

/**
 * 订单草稿：点单意图用到的那份「下单服务返回」。
 * 真项目里它来自 POST /orders/draft，这里当作一份数据样本。
 */
export const ORDER_DRAFT_DATASET = Object.freeze({
  name: 'orderDraft',
  zh: '下单草稿',
  id: 'D-2048',
  item: '燕麦拿铁',
  size: '大杯',
  sweetness: '三分糖',
  cup: '外带（杯套）',
  price: 38,
  etaMinutes: 12,
})

/* ------------------------------------------------------------------ *
 * 11/13 新增：运营业务数据集（4 个新案例 + 2 个新意图共用同一份数字）
 *
 * 【BE-01 · 后端学习注意点：业务数值唯一真源】
 * 现象：以前每个案例脚本把单号、金额、用例数直接写进文案，改一个数要同时改
 *       案例帧表、文档示例、意图回答三处，前端还常备着第二份「展示用」的数字。
 * 为什么：业务数字只有一个来源时才可信；两处副本必然在某次迭代后对不上，
 *       而前端那份会被当成「后端返回的」继续展示，属于静默错误。
 * 判断标准：把这里的任意一个数字改掉，页面、文档、回答、案例回放应当一起变，
 *       且 frontend/ 与两个演示页里搜不到这个数字。
 * 真项目等价物：数据库 / 指标服务；本仓库的 GET /api/metrics 与 GET /api/ops。
 * 关联守卫：agent-boundary.test.mjs「前端与页面里没有业务数值」、
 *       agent-learning.test.mjs「案例与数据集同源」。
 *
 *   backend/data/datasets.js  ← 唯一的数字
 *        ├─ workCases/*.js       案例帧表 / 界面表格引用它
 *        ├─ agent/intents.js     精准意图用它算合计与环比
 *        ├─ transport/server.js  GET /api/metrics、GET /api/ops 返回它
 *        └─ data/catalog.js      文档示例现场序列化它
 * ------------------------------------------------------------------ */

/**
 * 售后退款：两期对比结构（供 analyzePair 算合计 / 环比 / 占比），
 * 另外带一笔待审工单的事实字段，供「退款审核」案例与「售后指标」意图共用。
 */
export const REFUND_DATASET = Object.freeze({
  name: 'refunds',
  zh: '售后退款',
  unit: '笔',
  range: '11-06 ~ 11-12',
  previousLabel: '上一周期',
  categories: Object.freeze(['小程序', '门店', '外卖', '企业团购']),
  series: Object.freeze([
    Object.freeze({ name: '本周', data: Object.freeze([86, 41, 32, 12]) }),
    Object.freeze({ name: '上周', data: Object.freeze([71, 45, 28, 10]) }),
  ]),
  /* 单笔待审工单：案例脚本里的金额 / 时效 / 风险等级一律从这里取 */
  ticket: 'RF-2026-1120',
  order: 'A-2291',
  amount: 268,
  reason: '商品与描述不符',
  slaHours: 24,
  avgHours: 6.4,
  rate: 3.2,
  targetRate: 2.5,
  risk: '中',
})

/**
 * 发布检查：五项检查的本次 / 上次耗时（分钟）。
 * 用「两期」而不是「通过 / 总数」，是为了让 analyzePair 的环比语义成立。
 */
export const RELEASE_DATASET = Object.freeze({
  name: 'release',
  zh: '发布检查',
  unit: '分钟',
  range: 'RD-2210',
  previousLabel: '上次发布',
  categories: Object.freeze(['单元', '集成', 'E2E', '性能', '安全']),
  series: Object.freeze([
    Object.freeze({ name: '本次', data: Object.freeze([3.2, 7.8, 12.4, 9.1, 4.6]) }),
    Object.freeze({ name: '上次', data: Object.freeze([3.0, 8.1, 11.9, 14.2, 4.4]) }),
  ]),
  build: 'RD-2210',
  casesTotal: 248,
  casesPassed: 246,
  casesFailed: 2,
  failedSuite: 'checkout-e2e',
  blocker: '性能基线 P95 超标 180ms',
  coverage: 96.4,
  owner: '发布值班 · 陈昊',
})

/**
 * 值班排班：A2UI「排班调整」界面的表格数据。
 * 只读结构由后端下发，前端不判断「谁该补班」—— 判断结果在 gap/owner 字段里。
 */
export const SCHEDULE_DATASET = Object.freeze({
  name: 'schedule',
  zh: '周末值班',
  unit: '人',
  range: '11-14 ~ 11-15',
  weekend: Object.freeze(['11-14', '11-15']),
  slots: Object.freeze([
    Object.freeze({ key: 's1', day: '11-14 白班', team: '支付组', owner: '李维', gap: 0 }),
    Object.freeze({ key: 's2', day: '11-14 夜班', team: '支付组', owner: '待补', gap: 1 }),
    Object.freeze({ key: 's3', day: '11-15 白班', team: '交易组', owner: '王琳', gap: 0 }),
    Object.freeze({ key: 's4', day: '11-15 夜班', team: '交易组', owner: '待补', gap: 1 }),
  ]),
  candidates: Object.freeze(['张敏（本周已值 1 次）', '周洁（本周未值）', '陈昊（上周夜班）']),
  gapCount: 2,
  rule: '同一人不得连值两个夜班；夜班后次日不排白班',
})

/**
 * 风控预警：A2UI「风险处置看板」的规则命中数据。
 * level / suggested 都是服务端判定结果，前端只负责上色和展示。
 */
export const RISK_DATASET = Object.freeze({
  name: 'risk',
  zh: '风控预警',
  unit: '条',
  range: '11-13 00:00 ~ 12:00',
  interceptRate: 98.6,
  pendingCount: 3,
  rules: Object.freeze([
    Object.freeze({ key: 'r1', name: '同设备多账号下单', hits: 42, level: '高', suggested: '立即拦截并复核' }),
    Object.freeze({ key: 'r2', name: '异地短时大额支付', hits: 18, level: '高', suggested: '转人工复核' }),
    Object.freeze({ key: 'r3', name: '优惠券异常叠加', hits: 7, level: '中', suggested: '观察 1 小时' }),
    Object.freeze({ key: 'r4', name: '新客首单高频退款', hits: 3, level: '低', suggested: '仅记录' }),
  ]),
})

/** 运营数据集子集：`GET /api/ops` 单独返回，和全量 /api/metrics 区分开 */
export const OPS_DATASETS = Object.freeze({
  refunds: REFUND_DATASET,
  release: RELEASE_DATASET,
  schedule: SCHEDULE_DATASET,
  risk: RISK_DATASET,
})

/**
 * 业务域清单：目录接口下发给文档页，把「数据 → 界面 → 案例 → 接口」串起来。
 * 这是内容配置，不是业务判断 —— 前端只把它渲染成一张表。
 */
export const BUSINESS_DOMAINS = Object.freeze([
  Object.freeze({ id: 'refund', zh: '售后退款', dataset: 'refunds', intent: 'refund', caseId: 'case-refund', caseIdA2ui: 'case-risk', endpoint: '/api/ops/refunds' }),
  Object.freeze({ id: 'release', zh: '发布检查', dataset: 'release', intent: 'release', caseId: 'case-release', caseIdA2ui: 'case-schedule', endpoint: '/api/ops/release' }),
  Object.freeze({ id: 'schedule', zh: '值班排班', dataset: 'schedule', intent: null, caseId: null, caseIdA2ui: 'case-schedule', endpoint: '/api/ops/schedule' }),
  Object.freeze({ id: 'risk', zh: '风控预警', dataset: 'risk', intent: null, caseId: null, caseIdA2ui: 'case-risk', endpoint: '/api/ops/risk' }),
])

/**
 * 全部数据集（后端「数据库」）。
 * 键就是 `mock://data/<键>` 里的最后一段。
 */
export const DATASETS = Object.freeze({
  revenue: REVENUE_DATASET,
  newUsers: NEW_USERS_DATASET,
  orderDraft: ORDER_DRAFT_DATASET,
  refunds: REFUND_DATASET,
  release: RELEASE_DATASET,
  schedule: SCHEDULE_DATASET,
  risk: RISK_DATASET,
})

/** 数据集名列表（端点校验与单测用） */
export const DATASET_NAMES = Object.freeze(Object.keys(DATASETS))

/**
 * 这一批数据集对应的「数据生成时间」。
 * 之所以写死而不是取当前时间：样本要能被逐字对照（文档 / 单测 / 截图），
 * 时间戳每跑一次都变会让断言与文档一起失效。
 */
export const DATASET_STAMP = '2026-11-10T09:30:00+08:00'
