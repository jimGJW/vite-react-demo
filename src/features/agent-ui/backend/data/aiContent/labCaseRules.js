/**
 * backend/data/aiContent/labCaseRules.js · AG-UI / A2UI 业务案例 → AI Agent 实验室规则（服务端内容）
 * ===============================================================
 * 【后端学习注意点 · R4 前端零业务 / BE-01 唯一真源】
 *
 * 现象：AG-UI / A2UI 演示页能答「营收 / 趋势 / 点咖啡 / 退款 / 发布检查 / 周报 /
 *       协议区别 / 排班 / 风控」，但 AI Agent 实验室过去只答 Agent 知识，问「咖啡」
 *       会落到「知识速览」兜底——同一批业务案例在两个页面答案不一致。
 *
 * 为什么：实验室的 ChatBot 和 AGUI/A2UI 演示页是两套前端渲染器，但业务真源只有一份
 *       datasets.js。若在前端各写一套「关键词→答案」就会有两份口径；正确做法是把
 *       案例也在后端派生为「实验室可渲染的 answer」，随 GET /api/catalog 下发，
 *       前端只拿规则 + 通用解析器执行，与两个演示页共用同一份数据。
 *
 * 判断标准：
 *   1. 改 datasets.js 任一数字，实验室答案与 AGUI/A2UI 页面同步变化；
 *   2. 前端（catalogAnswer.js / AgentLab）搜不到任何业务词、业务数字；
 *   3. 每条规则带 source 字段指回数据集，守卫可断言「内容来自真源」。
 *
 * 真项目等价物：同一份业务数据经 API Gateway 投影成多种客户端视图（Web / 移动 / 对话）。
 */
import {
  REVENUE_DATASET,
  NEW_USERS_DATASET,
  ORDER_DRAFT_DATASET,
  REFUND_DATASET,
  RELEASE_DATASET,
  SCHEDULE_DATASET,
  RISK_DATASET,
} from '../datasets.js'

/* 与 intents.js 的 analyzePair 同口径的纯函数（只做计算，不存数字）。
   之所以在内容层重算而非 import reply：reply 产出的是函数闭包 + 复杂 ui/tool 结构，
   不可 JSON 序列化，也不符合实验室 ChatBot 的简单 answer 契约。数值仍全部来自真源。 */
const sum = (arr) => arr.reduce((a, b) => a + b, 0)
const round1 = (n) => Math.round(n * 10) / 10
const pctOf = (cur, prev) => (prev ? round1(((cur - prev) / prev) * 100) : 0)
const signed = (n) => `${n > 0 ? '+' : ''}${n}%`

function analyzePair(ds) {
  const [cur, prev] = ds.series
  const total = round1(sum(cur.data))
  const prevTotal = round1(sum(prev.data))
  const rows = ds.categories.map((name, i) => ({
    name,
    value: cur.data[i],
    mom: pctOf(cur.data[i], prev.data[i]),
  }))
  const worst = [...rows].sort((a, b) => a.mom - b.mom)[0]
  return { total, prevTotal, mom: pctOf(total, prevTotal), rows, worst }
}

/** 两期数据集 → 实验室表格行（维度 / 本期 / 上期 / 环比），与 AGUI 表格产物同口径 */
function pairRows(ds) {
  const [cur, prev] = ds.series
  return ds.categories.map((name, i) => ({
    维度: name,
    [cur.name]: cur.data[i],
    [prev.name]: prev.data[i],
    环比: `${signed(pctOf(cur.data[i], prev.data[i]))}`,
  }))
}

/** 数据集 → echart payload（[维度, ...各期值]，LineChart 通用格式；单期/双期都兼容） */
function chartRows(ds) {
  return ds.categories.map((name, i) => [name, ...ds.series.map((s) => s.data[i])])
}

const COMMON_STEPS = [
  { label: '识别业务意图', ms: 110 },
  { label: '检索业务数据集', ms: 240 },
  { label: '组织结构化回答', ms: 90 },
]

/** 一行规则的构造器：保证所有字段都是可 JSON 序列化的纯值 */
function rule(id, pattern, answer, source) {
  return {
    id,
    pattern,
    flags: 'i',
    answer: { ...answer, steps: COMMON_STEPS, source },
  }
}

/**
 * 生成实验室版「业务案例规则表」。每条对应 AGUI/A2UI 的一个意图或案例，
 * 数据全部从 datasets 真源派生，answer 用 ChatBot 现有卡片类型渲染。
 * @returns {Array<{id,pattern,flags,answer}>} 可序列化规则数组
 */
export function buildLabCaseRules() {
  const rev = REVENUE_DATASET
  const users = NEW_USERS_DATASET
  const order = ORDER_DRAFT_DATASET
  const refund = REFUND_DATASET
  const release = RELEASE_DATASET
  const schedule = SCHEDULE_DATASET
  const risk = RISK_DATASET
  const revA = analyzePair(rev)

  return [
    /* 1. 渠道营收 —— 对应 intents.revenue，表格卡 */
    rule('case-revenue', '营收|收入|渠道|销售|业绩|流水|gmv|卖得|营业额', {
      contentType: 'table',
      title: `渠道营收 · 合计 ${revA.total} ${rev.unit}（环比 ${signed(revA.mom)}）`,
      payload: pairRows(rev),
      recommend: ['看看新增用户趋势', '帮我点一杯咖啡', '看下退款数据'],
    }, 'revenue'),

    /* 2. 新增趋势 —— 对应 intents.trend，echart 折线卡 */
    rule('case-trend', '趋势|增长|新增|留存|曲线|走势|日活|dau|拉新', {
      contentType: 'echart',
      title: `新增用户趋势 · 合计 ${sum(users.series[0].data)} ${users.unit}`,
      payload: chartRows(users),
      recommend: ['看下渠道营收', '把本周数据整理成周报'],
    }, 'newUsers'),

    /* 3. 点单下单 —— 对应 intents.order，表格卡（从早期单条咖啡规则收敛至此） */
    rule('case-order', '咖啡|点餐|点单|下单|拿铁|美式|来一杯|订一杯|外卖', {
      contentType: 'table',
      title: `下单 · ${order.item}`,
      payload: [
        { 项目: '订单号', 内容: order.id },
        { 项目: '商品', 内容: `${order.size}${order.item}` },
        { 项目: '甜度', 内容: order.sweetness },
        { 项目: '杯型', 内容: order.cup },
        { 项目: '金额', 内容: `¥${order.price}` },
        { 项目: '预计取餐', 内容: `${order.etaMinutes} 分钟` },
      ],
      recommend: ['看下渠道营收', '看看新增用户趋势', '对比主流 Agent 框架'],
    }, 'orderDraft'),

    /* 4. 售后退款 —— 对应 intents.refund，echart + 关键事实写进标题 */
    rule('case-refund', '退款率|退款口径|售后指标|退款分析|退款数据|退款', {
      contentType: 'echart',
      title: `售后退款 · 合计 ${analyzePair(refund).total} ${refund.unit} · 当前退款率 ${refund.rate}%（目标 ${refund.targetRate}%）`,
      payload: chartRows(refund),
      recommend: ['看下发布检查结果', '看下渠道营收'],
    }, 'refunds'),

    /* 5. 发布检查 —— 对应 intents.release，表格卡（检查项耗时） */
    rule('case-release', '发布检查|回归结果|上线检查|发布通过率|灰度结论|发布', {
      contentType: 'table',
      title: `发布检查 · ${release.build} · 通过 ${release.casesPassed}/${release.casesTotal}（覆盖率 ${release.coverage}%）`,
      payload: pairRows(release),
      recommend: ['看下退款数据', '帮我点一杯咖啡'],
    }, 'release'),

    /* 6. 周报总结 —— 对应 intents.report，多数据集汇正文（markdown） */
    rule('case-report', '周报|月报|总结|汇报|复盘|写一份', {
      title: '本周经营周报（草稿）',
      payload: [
        `### 本周经营周报（${users.week}）`,
        '',
        `| 指标 | 本周 | 说明 |`,
        `| --- | --- | --- |`,
        `| 营收 | ${revA.total} ${rev.unit} | 环比 ${signed(revA.mom)} |`,
        `| 新增用户 | ${sum(users.series[0].data)} ${users.unit} | 峰值 ${Math.max(...users.series[0].data)} |`,
        `| 风险项 | ${revA.worst.name}渠道 | 环比 ${signed(revA.worst.mom)} |`,
        '',
        `> 数据来自渠道营收与新增用户两份数据集，图表与表格同源。`,
      ].join('\n'),
      recommend: ['看下渠道营收', '看看新增用户趋势', '看下发布检查结果'],
    }, 'revenue+newUsers'),

    /* 7. 协议区别 —— 对应 intents.faq，markdown 正文（关键词用 ag-ui/a2ui 专属词，
       避开实验室知识域 mcp/frameworks 规则；「协议」「对比」保留给知识域） */
    rule('case-faq', 'ag-ui|a2ui|agui|声明式界面|事件协议', {
      title: 'AG-UI 与 A2UI 的分工',
      payload: [
        '### 一句话区别',
        '',
        '**AG-UI 管「过程」，A2UI 管「界面」。**',
        '',
        '| 维度 | AG-UI | A2UI |',
        '| --- | --- | --- |',
        '| 传什么 | 事件（发生了什么） | 结构（长什么样） |',
        '| 单位 | 一条事件 | 一条消息 |',
        '| 前端职责 | 归约成状态 | 白名单渲染 |',
        '| 典型场景 | 对话 / 工具 / 人工确认 | 表单 / 看板 / 图文 |',
        '',
        '两者不冲突：AG-UI 推进度与产物，A2UI 拼界面，渲染器可共用一套。',
      ].join('\n'),
      recommend: ['讲讲 MCP 协议', '对比主流 Agent 框架'],
    }, 'protocol-faq'),

    /* 8. 值班排班 —— A2UI case-schedule，表格卡（slots 直接来自真源） */
    rule('case-schedule', '排班|值班|补班|周末值班|谁值班', {
      contentType: 'table',
      title: `周末值班 · ${schedule.range} · ${schedule.gapCount} 个待补班`,
      payload: schedule.slots.map((s) => ({
        班次: s.day,
        团队: s.team,
        负责人: s.owner,
        缺口: s.gap,
      })),
      recommend: ['看下风控预警', '看下发布检查结果'],
    }, 'schedule'),

    /* 9. 风控预警 —— A2UI case-risk，表格卡（rules 判定结果来自真源） */
    rule('case-risk', '风控|预警|风险处置|拦截率|异常下单', {
      contentType: 'table',
      title: `风控预警 · 拦截率 ${risk.interceptRate}% · 待处置 ${risk.pendingCount} 条`,
      payload: risk.rules.map((r) => ({
        规则: r.name,
        命中: r.hits,
        等级: r.level,
        建议: r.suggested,
      })),
      recommend: ['看下退款数据', '看下值班排班'],
    }, 'risk'),
  ]
}

/**
 * 业务案例快捷入口（推荐追问）。与规则同源：question 就是能命中对应 case-* 规则的例句，
 * label 是界面展示文案。前端只读这份清单渲染可点击 chip，不写任何业务词。
 * 随 GET /api/catalog 下发到 agent-lab.caseEntries。
 */
export const LAB_CASE_ENTRIES = Object.freeze([
  Object.freeze({ id: 'case-revenue', question: '看看渠道营收', label: '渠道营收' }),
  Object.freeze({ id: 'case-trend', question: '看看新增趋势', label: '新增趋势' }),
  Object.freeze({ id: 'case-order', question: '来一杯咖啡', label: '点杯咖啡' }),
  Object.freeze({ id: 'case-refund', question: '看下退款数据', label: '售后退款' }),
  Object.freeze({ id: 'case-release', question: '看下发布检查', label: '发布检查' }),
  Object.freeze({ id: 'case-report', question: '写一份周报', label: '经营周报' }),
  Object.freeze({ id: 'case-schedule', question: '周末谁值班', label: '值班排班' }),
  Object.freeze({ id: 'case-risk', question: '看下风控预警', label: '风控预警' }),
])

export default buildLabCaseRules
