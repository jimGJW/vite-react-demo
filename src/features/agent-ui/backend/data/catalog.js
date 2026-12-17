/**
 * 【BE-02 · 后端学习注意点：内容数据也是后端资产】
 * 现象：示例问题、案例库、场景脚本、协议示例、端点清单、业务域映射，
 *       全部由本文件装配后经 GET /api/catalog 下发。
 * 为什么：这些看起来像「界面文案」，但真实产品里由 CMS / 配置中心维护，
 *       运营要能不发版就改一条示例；写进页面就成了前端代码。
 * 判断标准：前端任何文件里都不该出现 chips 数组、案例常量或文档示例字符串；
 *       连「有几个案例」这种计数也只能从接口返回的数组长度派生。
 * 真项目等价物：CMS + 配置中心 + 一次 SSR 注水，客户端再 revalidate。
 * 关联守卫：agent-boundary.test.mjs「六个页面文件都从 useCatalog 取内容」。
 */

/**
 * backend/data/catalog.js · 目录数据装配（服务端的「内容库查询」）
 * ===============================================================
 * 【真实产品里这是什么】
 * 页面要画 chips、案例卡、场景 Segmented、文档里的协议示例与数据示例，这些全是**内容数据**：
 * 真项目里来自 CMS / 配置中心 / 数据库，由 `GET /api/catalog?scope=agui` 一次返回。
 * 以前页面直接 `import AGUI_WORK_CASES`、`import AGENT_EXAMPLES`，甚至把营收数字
 * 写进文档示例字符串 —— 等于把 CMS 内容和业务数据编译进前端 bundle，正是要消除的耦合。
 *
 * 【边界】
 * 本文件只在 backend/ 内被 transport/server.js 调用；
 * 前端唯一合法入口是 frontend/client/catalogClient.js 发出的那次 HTTP 请求。
 * 数据本身仍是各数据文件的唯一真源，这里只做「按 scope 挑一份」的装配，不复制内容。
 * 文档里的 dataset 示例也由 REVENUE_DATASET 现场序列化，改一处前后全对得上。
 */
import { AGUI_SCENARIOS, SSE_RESPONSE_EXAMPLE } from './scenarios/aguiScenarios.js'
import { A2UI_SCENARIOS } from './scenarios/a2uiScenarios.js'
import { AGUI_WORK_CASES } from './workCases/aguiWorkCases.js'
import { A2UI_WORK_CASES } from './workCases/a2uiWorkCases.js'
import { A2UI_PRIMITIVE_CASES } from './workCases/a2uiPrimitiveCases.js'
import { AGUI_BUSINESS_CASES, A2UI_BUSINESS_CASES } from './businessCases.js'
import { AGUI_PROJECT_CASES, A2UI_PROJECT_CASES } from './projectCases.js'
import { PROJECT_FEATURE_MODULES } from './projectFeatures.js'
import { AGENT_INTENTS, AGENT_EXAMPLES } from '../agent/intents.js'
import { GENERAL_EXAMPLES, GENERAL_SKILLS } from '../agent/generalAnswer.js'
import { MOCK_ENDPOINTS } from '../transport/endpoints.js'
import { DATASET_STAMP, REVENUE_DATASET, REFUND_DATASET, BUSINESS_DOMAINS } from './datasets.js'
import { AI_CONTENT_CATALOGS } from './aiContent/index.js'
import { AGUI_RELEASE_NOTES, A2UI_RELEASE_NOTES } from './aiContent/protocolRelease.js'

/** 从意图表里取一句示例作为输入框提示：例句也是内容配置，不写死在页面里 */
const exampleOf = (intentId) => {
  const found = AGENT_INTENTS.find((item) => item.id === intentId)
  return found?.examples?.[0] || AGENT_EXAMPLES[0]
}

/* ------------------------------------------------------------------ *
 * 文档示例：以前写死在 DocsTabs.jsx 里，现由内容库统一下发
 * ------------------------------------------------------------------ */

/** 一段完整的 A2UI 三消息示例（建 surface → 下发骨架 → 灌数据） */
const A2UI_JSONL_EXAMPLE = `{"beginRendering":{"surfaceId":"order","root":"root"}}

{"surfaceUpdate":{"surfaceId":"order","components":[
  {"id":"root","component":{"Column":{"children":{"explicitList":["title","name","submit"]}}}},
  {"id":"title","component":{"Text":{"text":{"literalString":"确认下单"},"usageHint":"h2"}}},
  {"id":"name","component":{"TextField":{"label":{"literalString":"取餐人"},"value":{"path":"/form/name"}}}},
  {"id":"submit","component":{"Button":{"label":{"literalString":"提交"},"action":{"name":"submit_order"}}}}
]}}

{"dataModelUpdate":{"surfaceId":"order","contents":[
  {"key":"form","valueMap":[{"key":"name","valueString":"凡人"}]}
]}}`

/**
 * AG-UI CUSTOM 产物示例：事件里的数字同样取自后端数据集。
 * 以前文档页把「退款 5200/6100/4800」写死在 JSX 里，和 REFUND_DATASET
 * 的渠道维度完全不是一个东西 —— 文档看起来在教真接口，实际教的是旧样本。
 */
const artifactEvent = (value) => `data: ${JSON.stringify({ type: 'CUSTOM', name: 'artifact.render', value })}`
const ARTIFACT_EXAMPLE = [
  artifactEvent({
    id: 'refund-trend',
    kind: 'chart',
    title: `${REFUND_DATASET.zh}趋势（${REFUND_DATASET.unit}）`,
    chartType: 'line',
    unit: REFUND_DATASET.unit,
    views: ['chart', 'table'],
    categories: REFUND_DATASET.categories,
    series: REFUND_DATASET.series,
  }),
  artifactEvent({
    id: 'digest',
    kind: 'markdown',
    title: '一周结论',
    text: `## ${REFUND_DATASET.zh}率 ${REFUND_DATASET.rate}%\n\n- 待审工单 ${REFUND_DATASET.ticket}，金额 ¥${REFUND_DATASET.amount}`,
  }),
].join('\n\n')

/** 图表 / 表格共用的数据形状示例：数值直接取服务端数据集，不在文档里另抄一份 */
const DATASET_EXAMPLE = JSON.stringify({
  categories: REVENUE_DATASET.categories,
  series: REVENUE_DATASET.series,
  unit: REVENUE_DATASET.unit,
}, null, 2)

/** 两个演示页各自的目录（页面只按 scope 取，不关心数据文件长什么样） */
const DEMO_CATALOGS = Object.freeze({
  agui: Object.freeze({
    scope: 'agui',
    /* 输入框例句：页面只加「试着问：」这个 UI 前缀，句子来自后端意图表 */
    inputPlaceholder: exampleOf('revenue'),
    /* 顶部「精准问题」chips */
    intentExamples: AGENT_EXAMPLES,
    /* 「随便问（基础应答）」chips */
    generalExamples: GENERAL_EXAMPLES,
    /* 5 段协议形状脚本（Segmented + 运行台回放） */
    scenarios: AGUI_SCENARIOS,
    /* 10 个实战案例（案例卡片库 + 对话触发第二排 chips） */
    workCases: AGUI_WORK_CASES,
    /* 公司项目的两类业务演示：知识库 / 问数（两个协议页各自都有一套） */
    businessCases: AGUI_BUSINESS_CASES,
    /* 项目导览：问「有哪些功能 / 给我路由」，产物卡片可点击跳转 */
    projectCases: AGUI_PROJECT_CASES,
    /* 跳转白名单：页面只认这里下发的站内路由，字段必须放在 scope 目录里 */
    projectFeatures: PROJECT_FEATURE_MODULES,
    /* 文档页里的真实 SSE 响应示例 */
    sseExample: SSE_RESPONSE_EXAMPLE,
    jsonlExample: A2UI_JSONL_EXAMPLE,
    datasetExample: DATASET_EXAMPLE,
    artifactExample: ARTIFACT_EXAMPLE,
    /* 二期版本迭代：有选择性接入本页案例的协议能力（v1/v2 里程碑 + 7 项映射） */
    releaseNotes: AGUI_RELEASE_NOTES,
  }),
  a2ui: Object.freeze({
    scope: 'a2ui',
    /* A2UI 从点单意图取例句，保持输入框提示与页面主题一致 */
    inputPlaceholder: exampleOf('order'),
    intentExamples: AGENT_EXAMPLES,
    generalExamples: GENERAL_EXAMPLES,
    scenarios: A2UI_SCENARIOS,
    workCases: A2UI_WORK_CASES,
    /* 公司项目的两类业务演示：知识库 / 问数（与 AG-UI 页一一对应） */
    businessCases: A2UI_BUSINESS_CASES,
    /* 项目导览：与 AG-UI 同一份路由真源，界面按钮点击即跳转 */
    projectCases: A2UI_PROJECT_CASES,
    /* 跳转白名单：与 AG-UI 同一份，两个 scope 各自带一份 */
    projectFeatures: PROJECT_FEATURE_MODULES,
    /* 原语图谱：20 种原语各一份聚焦案例 + 3 份混合拼装，教学用途，与业务案例分开 */
    primitiveCases: A2UI_PRIMITIVE_CASES,
    sseExample: '',
    jsonlExample: A2UI_JSONL_EXAMPLE,
    datasetExample: DATASET_EXAMPLE,
    artifactExample: ARTIFACT_EXAMPLE,
    /* 与 AG-UI 同一份版本口径，5 项 A2UI 能力映射到界面型案例 */
    releaseNotes: A2UI_RELEASE_NOTES,
  }),
})

/**
 * 完整目录：两处演示页 + AgentLab / KbQaLab / ChatBot / AI 指南 / 乐享知识库。
 * 页面只按 scope 取自己那一份，互不知道其它页面的数据长什么样。
 */
const CATALOGS = Object.freeze({ ...DEMO_CATALOGS, ...AI_CONTENT_CATALOGS })

/**
 * 取一份目录（服务端查库）。
 * @param {string} scope 'agui' | 'a2ui' | 'agent-lab' | 'kb-qa' | 'chatbot' | 'ai-guide' | 'lexiang'
 * @returns {object} 目录数据
 */
export function getCatalog(scope) {
  return CATALOGS[scope] || CATALOGS.agui
}

/**
 * 目录接口的完整响应体。
 * 除两份目录外，还带回公共元数据：意图说明、基础能力、可切换的后端端点清单。
 * 端点清单放在这里是有意的 —— 真实产品里「有哪些回答服务」也是后端下发的配置，
 * 不该由前端硬编码一个下拉数组。
 * @returns {object} 响应体
 */
export function buildCatalogPayload() {
  return {
    stamp: DATASET_STAMP,
    catalogs: CATALOGS,
    intents: AGENT_INTENTS,
    skills: GENERAL_SKILLS,
    endpoints: MOCK_ENDPOINTS,
    /* 业务域清单：文档页展示「数据集 → 案例 → 接口」的对应关系。
       它也是内容配置，所以同样由接口下发，不在页面里写死一张表。 */
    domains: BUSINESS_DOMAINS,
    /* 项目功能清单：导览案例与后端意图共用这份模块 → 路由映射 */
    projectFeatures: PROJECT_FEATURE_MODULES,
  }
}
