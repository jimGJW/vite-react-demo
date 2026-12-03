/**
 * @/features/agent-ui · AG-UI + A2UI 轻量实现包（可整包复制到其他项目）
 * ===============================================================
 * 为什么放在 features/ 而不是 components/：
 *   components/ 是全站通用 UI（按钮、表格、布局…），本目录是一整套**协议实现**，
 *   带自己的归约器、传输层、组件白名单与演示脚本，整包可搬走 —— 所以单独成一域。
 *
 * 【物理分层：按真实产品的进程边界切目录】
 *
 *   frontend/   浏览器进程。只做「取数 / 发请求 / 归约 / 渲染」，不含任何业务数据与业务判断
 *     protocol/  AG-UI 事件归约、SSE 解码、A2UI 消息归一、数据绑定、组件白名单、图表规格
 *     client/    目录接口、数据接口、推理接口、后端接入（内容协商 + 四层形态判别）
 *     hooks/     目录取数、事件流回放、多轮对话、消息逐帧播放
 *     views/     纯渲染组件（antd）：surface / 图表 / 表格 / 产物 / 代码块 / 案例卡 / 样式
 *
 *   backend/    服务端进程。数据、业务、传输三层，浏览器拿不到也不该 import
 *     data/      业务数据集、案例脚本、场景脚本、目录内容、静态资源（对应 DB / CMS / OSS）
 *     agent/     意图表、回答模板、案例路由、三层回答路由、HITL 续跑（对应 Agent handler）
 *     transport/ 端点目录、传输档位、响应计划、真 Response + ReadableStream（对应 HTTP server）
 *
 *   shared/     两侧都要链接的契约与装配，不含业务
 *     encoder.js    answer → AG-UI 帧 / A2UI 消息（类似 protobuf stub）
 *     hydration.js  首屏注水协议（window.__AGENT_CATALOG__）
 *     runtime.js    依赖注入槽位：前端 client 从这里取 fetch，不认识 backend/
 *     bootstrap.js  启动装配：接上模拟后端 + 注水首屏目录（换真 SSR 时删掉即可）
 *
 * 【页面怎么接】
 *   页面只从 frontend/ 与 shared/ 取符号，且内容数据一律走接口：
 *     useCatalog('agui')            → GET  /api/catalog
 *     createDefaultTurnClient().ask → POST /api/agent/run（output=turn）
 *     createDefaultTurnClient().resume → POST /api/agent/run（output=resume）
 *   下方 C 区的 backend/ 导出**只给 Node 单测、mock 服务和文档使用**，
 *   浏览器页面 import 它们就会被 tests/unit/agent-boundary.test.mjs 拦下。
 *
 * 【学习注意点】每个分层文件头部都有一段 FE-xx / BE-xx / SH-xx 编号注释，
 *   严格区分前端 / 后端 / 契约各自要注意什么；索引与解释见 docs/AG-UI-A2UI-LEARNING.md，
 *   编号一致性由 tests/unit/agent-learning.test.mjs 守卫。
 *
 * 换到别的项目的最小改法：改 frontend/views/agent-ui.scss 的变量来源 +
 * 把 A2uiSurface 里的 antd 组件换成目标组件库，其余纯函数一行都不用动。
 */

/* ================= A. 浏览器侧：视图 / Hook / 归约器 ================= */
export { A2uiSurface } from './frontend/views/A2uiSurface.jsx'
export { ArtifactView } from './frontend/views/ArtifactView.jsx'
export { ChartView } from './frontend/views/ChartView.jsx'
export { DataView } from './frontend/views/DataView.jsx'
export { DataTable } from './frontend/views/DataTable.jsx'
export { MarkdownText } from './frontend/views/MarkdownText.jsx'
export { CodeBlock } from './frontend/views/CodeBlock.jsx'
export { WorkCaseGallery } from './frontend/views/WorkCaseGallery.jsx'
export { BusinessDemos } from './frontend/views/BusinessDemos.jsx'
export { ConversationSidebar } from './frontend/views/ConversationSidebar.jsx'
export { useAgUiRun } from './frontend/hooks/useAgUiRun.js'
export { useAgUiChat } from './frontend/hooks/useAgUiChat.js'
export { useFramePlayback } from './frontend/hooks/useFramePlayback.js'
export { useCatalog } from './frontend/hooks/useCatalog.js'
export { useAgentData } from './frontend/hooks/useAgentData.js'
export { useConversations } from './frontend/hooks/useConversations.js'
export { useAgentThread } from './frontend/hooks/useAgentThread.js'
export {
  AGUI_EVENT, AGUI_EVENT_TYPES, AGUI_EVENT_GROUPS,
  createRunState, applyAgUiEvent, applyJsonPatch, summarizeEvent,
} from './frontend/protocol/aguiEvents.js'
export {
  encodeSseEvent, createSseDecoder, parseSseStream, buildRunRequest,
  createFetchTransport, createReplayTransport,
} from './frontend/protocol/aguiTransport.js'
export {
  createSurfaceStore, applyA2uiMessage, normalizeA2uiMessage, normalizeComponent,
  parseDataContents, pickSurface, describeA2uiMessage,
} from './frontend/protocol/a2uiMessages.js'
export { resolveValue, resolveChildren, resolveActionContext, getByPath, joinPath } from './frontend/protocol/a2uiBindings.js'
export { A2UI_CATALOG, catalogList, isCatalogComponent, isSafeUrl } from './frontend/protocol/a2uiCatalog.js'
export {
  CHART_TYPES, CHART_PALETTE, normalizeChartSpec, isEmptyChart, buildChartOption, toTableModel,
} from './frontend/protocol/chartSpec.js'
export {
  TRANSPORT, PAYLOAD, OUTPUT,
  createAgentClient, detectPayload, describeFormat, resolveFormat, sniffHead,
  transportFromContentType, parseDeclaredProtocol, unwrapItems, answerFromText,
} from './frontend/client/agentClient.js'
export { CATALOG_ENDPOINT, createCatalogClient, createDefaultCatalogClient } from './frontend/client/catalogClient.js'
export { TURN_ENDPOINT, createTurnClient, createDefaultTurnClient } from './frontend/client/turnClient.js'
export {
  SESSION_ENDPOINT, SESSIONS_ENDPOINT, createSessionClient, createDefaultSessionClient,
} from './frontend/client/sessionClient.js'
/* 数据接口演示：两个演示页默认不用它，答案里的数值由后端 Agent 查库 */
export { DATA_ENDPOINT, createDataClient, datasetUrl, isMockUrl } from './frontend/client/dataClient.js'

/* ================= B. 协议契约与运行时装配（shared/） ================= */
export { toAguiFrames, toA2uiMessages, framesToJsonl } from './shared/encoder.js'
export { HYDRATION_KEY, hydrateCatalog, readHydration } from './shared/hydration.js'
export { installMockFetch, getMockFetch, hasMockFetch } from './shared/runtime.js'
export { bootstrapCatalog, bootstrapRuntime } from './shared/bootstrap.js'

/* ================= C. 服务端侧（仅 Node 单测 / mock 服务 / 文档） ================= */
export { AGENT_INTENTS, AGENT_EXAMPLES, classifyIntent, buildAnswer } from './backend/agent/intents.js'
export { buildTurn } from './backend/agent/turn.js'
export { runAgent, resumeAgent } from './backend/agent/index.js'
export {
  GENERAL_SKILLS, GENERAL_EXAMPLES, analyzeUtterance, buildGeneralAnswer,
  isGeneralRequest, stripGeneralPrefix,
} from './backend/agent/generalAnswer.js'
export {
  matchAguiCase, matchA2uiCase, buildAguiCaseTurn, continueAguiCaseTurn,
  buildA2uiCaseTurn, continueA2uiCase, hasInterrupt, normalizeUtterance,
} from './backend/agent/workCaseChat.js'
export { AGUI_SCENARIOS, getAguiScenario } from './backend/data/scenarios/aguiScenarios.js'
export { A2UI_SCENARIOS, getA2uiScenario } from './backend/data/scenarios/a2uiScenarios.js'
export { AGUI_WORK_CASES, getAguiWorkCase } from './backend/data/workCases/aguiWorkCases.js'
export { A2UI_WORK_CASES, getA2uiWorkCase } from './backend/data/workCases/a2uiWorkCases.js'
export {
  AGUI_BUSINESS_CASES, A2UI_BUSINESS_CASES, getAguiBusinessCase, getA2uiBusinessCase,
} from './backend/data/businessCases.js'
export {
  MOCK_ENDPOINTS, MOCK_INPUT, DATASETS, createMockFetch, createGatewayMockFetch,
  resolveMockSpec, previewMockBody, parseMockUrl, pickMode,
} from './backend/transport/index.js'
/* 业务数据集与业务域映射：7 份数字的唯一真源 + 目录接口下发的对应关系（见 BE-01 / BE-02） */
export {
  REVENUE_DATASET, NEW_USERS_DATASET, ORDER_DRAFT_DATASET,
  REFUND_DATASET, RELEASE_DATASET, SCHEDULE_DATASET, RISK_DATASET,
  OPS_DATASETS, BUSINESS_DOMAINS, DATASET_NAMES, DATASET_STAMP,
} from './backend/data/datasets.js'
