/**
 * backend/transport/index.js · 模拟后端「传输层」唯一出口
 * =================================================================
 * 【这一层在真实产品里是什么】
 * Node/Go 服务里的路由表 + 序列化 + HTTP 响应写出。它不认识 React、不认识页面，
 * 也不该 import 任何 frontend/ 文件 —— 这是前后端物理分层的硬边界。
 *
 * ── 后端三层（本目录只占第三层）────────────────────────────────
 *
 *   backend/data/     数据层   业务数据集、案例脚本、场景脚本、目录内容、静态资源
 *                              （对应数据库 / CMS / 对象存储）
 *   backend/agent/    业务层   意图表、回答模板、案例路由、三层路由、HITL 续跑
 *                              （对应 Agent 服务的 handler）
 *   backend/transport/ 传输层  端点目录、传输档位、响应计划、真 Response 写出
 *                              （对应路由 + 序列化 + HTTP server）
 *
 * ── 传输层内部五步（越往下越「像网络」）────────────────────────
 *
 *   1. endpoints.js  发到哪   url → 用哪份数据 + 哪个档位（端点目录）
 *   2. profiles.js   怎么发   延迟、切块、心跳、断流、谎报头、挂死、空 body
 *   3. server.js     组装     找端点 → 调 data/agent 取数 → 序列化 → 算节奏
 *   4. fetch.js      上线     响应计划 → 真 Response + 真 ReadableStream
 *   5. index.js      出口     上面四步的统一导出（本文件）
 *
 * ── 三种用法 ───────────────────────────────────────────────────
 *
 *   1. 应用装配（浏览器里跑假后端，唯一推荐的接法）
 *        shared/bootstrap.js → installMockFetch(createMockFetch)
 *        frontend/client/* → shared/runtime.getMockFetch() 取用
 *        —— 前端全程不知道 backend/ 的存在，换真后端只删装配那一行。
 *
 *   2. 接进单测（要确定性就把 speed 拉大，等待几乎为零）
 *        createAgentClient({ url: 'mock://agui', fetchImpl: createMockFetch({ speed: 60 }) })
 *
 *   3. 接进「代码里已写死真 URL，但今天没后端」的联调环境
 *        window.fetch = createGatewayMockFetch({ defaultEndpoint: 'mock://auto' })
 *
 * 换真后端时：删掉注入的 fetchImpl 即可，agentClient 与页面一行都不用改。
 */
/* ------------------------------------------------------------------ *
 * 一、数据层：发什么（纯数据，可被真后端照抄）
 * ------------------------------------------------------------------ */
export {
  AGUI_FIXTURES, AGUI_CASE_COUNT,
  SUPPORT_STREAM, HITL_STREAM, INCIDENT_STREAM, ERROR_STREAM, ARTIFACT_STREAM,
} from '../data/agui.js'
export {
  A2UI_FIXTURES, A2UI_CASE_COUNT,
  EXPENSE_MESSAGES, APPROVAL_MESSAGES, OKR_MESSAGES, STOCK_MESSAGES, DASHBOARD_MESSAGES,
} from '../data/a2ui.js'
export {
  ANSWER_SAMPLES, ANSWER_DEFAULT, MARKDOWN_SAMPLE, HTTP_ERRORS, pickAnswerSample,
} from '../data/content.js'
export {
  DATASETS, DATASET_NAMES, DATASET_STAMP,
  REVENUE_DATASET, NEW_USERS_DATASET, ORDER_DRAFT_DATASET,
} from '../data/datasets.js'

/* ------------------------------------------------------------------ *
 * 二、传输档位层：怎么发（与内容无关）
 * ------------------------------------------------------------------ */
export { TRANSPORT_PROFILES, PROFILE_NAMES } from './profiles.js'

/* ------------------------------------------------------------------ *
 * 三、端点目录层：发到哪（数据 × 档位 的绑定表）
 * ------------------------------------------------------------------ */
export { MOCK_ENDPOINTS, MOCK_INPUT, findEndpoint } from './endpoints.js'

/* ------------------------------------------------------------------ *
 * 四、组装层：把一次请求算成响应计划（文档 / 单测 / 对照实现用）
 * ------------------------------------------------------------------ */
export {
  resolveMockSpec, previewMockBody, parseMockUrl, pickMode,
  sseChunks, ndjsonChunks, jsonChunks, textChunks,
} from './server.js'

/* ------------------------------------------------------------------ *
 * 五、传输层：响应计划 → 真 Response
 * ------------------------------------------------------------------ */
export { createMockFetch, createGatewayMockFetch } from './fetch.js'
