/**
 * agentCatalog.js · Vue 子应用本地「目录接口」等价物
 * ===============================================================
 * React 端页面通过 GET /api/catalog 拿目录（业务场景 / 实战案例 / 原语图谱 /
 * 示例问题 / 端点清单），Vue 子应用独立部署没有那个后端，所以在这里把同一份
 * 目录数据以本地模块形式随包发布。
 *
 * 【口径】案例真源直接移植自 React 后端 data/：
 *   workCases/{businessCases,aguiWorkCases,a2uiWorkCases,a2uiPrimitiveCases}.js
 * 协议脚本沿用 Vue 本地已有的 a2uiScenarios / aguiScenarios（与 React 同源）。
 * 本文件只做「按 scope 组装 + 派生提示文案」，不写任何业务数字或案例文案。
 */
import { A2UI_SCENARIOS } from './a2uiScenarios.js'
import { AGUI_SCENARIOS, SSE_RESPONSE_EXAMPLE } from './aguiScenarios.js'
import { AGUI_BUSINESS_CASES, A2UI_BUSINESS_CASES } from './workCases/businessCases.js'
import { AGUI_WORK_CASES } from './workCases/aguiWorkCases.js'
import { A2UI_WORK_CASES } from './workCases/a2uiWorkCases.js'
import { A2UI_PRIMITIVE_CASES } from './workCases/a2uiPrimitiveCases.js'
import { MOCK_ENDPOINTS } from './endpoints.js'
import { REVENUE_DATASET } from './workCases/datasets.js'

/** 从数据集派生输入框例句：与 React catalog.js 的 exampleOf 同口径 */
const exampleOf = (ds) => `${ds.categories[0]}${ds.series[0].data[0]}${ds.unit} · 环比多少？`

/** 精准问题示例（与 React backend/agent/intents.js 的 AGENT_EXAMPLES 对齐） */
const AGENT_EXAMPLES = Object.freeze([
  '帮我看下这周渠道营收怎么样',
  '报销单怎么填',
  '查一下昨天的售后服务工单',
  '按老规矩点杯咖啡',
  ' 프로젝트排期有没有风险',
  '这单退款怎么走最快',
])

/** 基础应答示例（与 React generalAnswer.js 对齐） */
const GENERAL_EXAMPLES = Object.freeze([
  '怎么规划一次跨部门团建',
  '部署之后偶尔超时，根因在哪',
  '12*8+5 等于多少',
  'A 方案和 B 方案该选哪个',
  '怎么把团队知识库建起来',
  '/general 解释一下缓存穿透',
])

/** 文档页里的真实 SSE 响应示例（来自协议脚本文件） */
const SSE_EXAMPLE = typeof SSE_RESPONSE_EXAMPLE === 'string' ? SSE_RESPONSE_EXAMPLE : ''

/** A2UI 三消息成型的 JSONL 示例：直接取第一个脚本前三帧，不另抄一份 */
const JSONL_EXAMPLE = A2UI_SCENARIOS[0]?.messages?.slice(0, 3)
  .map((f) => JSON.stringify(f.msg)).join('\n') || ''

/** 图表 / 表格共用的数据形状示例：数值来自数据集真源 */
const DATASET_EXAMPLE = JSON.stringify({
  categories: REVENUE_DATASET.categories,
  series: REVENUE_DATASET.series,
  unit: REVENUE_DATASET.unit,
}, null, 2)

/** 两 scope 的目录（结构对齐 React backend/data/catalog.js 的 DEMO_CATALOGS） */
export const DEMO_CATALOGS = Object.freeze({
  agui: Object.freeze({
    scope: 'agui',
    inputPlaceholder: exampleOf(REVENUE_DATASET),
    intentExamples: AGENT_EXAMPLES,
    generalExamples: GENERAL_EXAMPLES,
    scenarios: AGUI_SCENARIOS,
    workCases: AGUI_WORK_CASES,
    businessCases: AGUI_BUSINESS_CASES,
    sseExample: SSE_EXAMPLE,
    jsonlExample: JSONL_EXAMPLE,
    datasetExample: DATASET_EXAMPLE,
  }),
  a2ui: Object.freeze({
    scope: 'a2ui',
    inputPlaceholder: '帮我按老规矩点一杯咖啡',
    intentExamples: AGENT_EXAMPLES,
    generalExamples: GENERAL_EXAMPLES,
    scenarios: A2UI_SCENARIOS,
    workCases: A2UI_WORK_CASES,
    businessCases: A2UI_BUSINESS_CASES,
    primitiveCases: A2UI_PRIMITIVE_CASES,
    sseExample: '',
    jsonlExample: JSONL_EXAMPLE,
    datasetExample: DATASET_EXAMPLE,
  }),
})

/** 端点清单：menu:false 的不进「回答来源」下拉 */
export const ENDPOINTS = MOCK_ENDPOINTS
export const MENU_ENDPOINTS = MOCK_ENDPOINTS.filter((item) => item.menu !== false)

/** 按 scope 取目录；未知 scope 返回 agui（页面不崩） */
export function getCatalog(scope) {
  return DEMO_CATALOGS[scope] || DEMO_CATALOGS.agui
}

/** 按 id 找案例（业务案例 + 实战案例 + 原语案例） */
export function findCase(scope, id) {
  if (!id) return null
  const c = getCatalog(scope)
  return [...c.businessCases, ...c.workCases, ...(c.primitiveCases || [])]
    .find((item) => item.id === id) || null
}
