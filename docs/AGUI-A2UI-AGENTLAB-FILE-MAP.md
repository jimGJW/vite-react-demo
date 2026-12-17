# 五个 AI 页面文件地图（AGUI 流程 / AGUI 案例 / A2UI 流程 / A2UI 案例 / AI Agent 实验室）
<!-- doc-time-meta -->
> 🕐 生成时间：2026-11-19 ｜ 最后升级修改：2026-12-10

> **页面分工（11/24）**：`/ag-ui`、`/a2ui` 只讲知识与协议流程；全部具体案例与「输入一句话」对话已独立到 `/ag-ui-cases`、`/a2ui-cases`。本文中出现「下方对话 / 底部案例库」的历史描述，均按此分工理解。


> 本文只回答一件事：**`/ag-ui`、`/ag-ui-cases`、`/a2ui`、`/a2ui-cases`、`/agent-lab` 这五个页面，各自用了哪些文件，去哪里找。**
> 配套文档：`AG-UI-A2UI-GUIDE.md`（协议与模块地图）、`AG-UI-A2UI-LAYERS.md`（前后端物理分层）、
> `AG-UI-A2UI-CASES.md`（20 个案例）、`A2UI-AGUI-PIPELINE.md`（处理逻辑与硬规则 R1-R6/A1-A9/G1-G8）。
> 演示入口：知识流程 `/ag-ui`、`/a2ui`，案例对话 `/ag-ui-cases`、`/a2ui-cases`，实验场 `/agent-lab`；守卫：`tests/unit/agent-*.test.mjs`（详见第六节）。

---

## 〇、怎么用这份文档 + 三类文件标记

按「页面 → 文件类别」查表即可。每个文件都标了分类，含义如下：

| 标记 | 含义 | 换真后端时 |
| --- | --- | --- |
| **【真实可复用】** | 生产级逻辑：协议归约器、client 接入层、hooks、encoder、意图路由、数据集、会话、generalAnswer、通用 Utils、后端内容资产 | 一行不改，直接搬 |
| **【mock 专用】** | mock 装配层：transport/fetch、server、endpoints、profiles、bootstrap、hydration、runtime、mockBackend、mockUrl | 整体删除或替换 |
| **【演示 UI】** | 页面壳、页签、13 组对比 demo、纯渲染组件 | 按需保留 |

**总开关**：删 `src/main.jsx:27` 的 `bootstrapRuntime()` → `shared/bootstrap|hydration|runtime` 与 `backend/transport/*` 可全部下线；
把四个 client 的 `*_ENDPOINT` 从 `mock://…` 换成真地址（`isMockUrl` 自动失效 → 走原生 fetch）；其余【真实可复用】文件不用改。

路径统一以项目根为准；`frontend/` = `src/features/agent-ui/frontend/`，`backend/` = `src/features/agent-ui/backend/`，
`shared/` = `src/features/agent-ui/shared/`。

---

## 一、AI Agent 实验室 `/agent-lab`（`src/pages/AgentLab/`）

薄编排层：左 ChatBot + 右 6 页签 + 下 13 组对比 demo。**页面自身全是【演示 UI】**，值钱的代码在 `features/agent-ui/`。

### 1.1 页面自身（全部【演示 UI】）

| 文件 | 职责 |
| --- | --- |
| `AgentLab/index.jsx` | 主入口：KPI + ChatBot + 6 页签 + CompareLab；注入 `createCatalogAnswerResolver`，推荐追问读 `catalog.caseEntries` |
| `AgentLab/index.scss` | 全部样式，色值走 `--c-*` 主题变量 |
| `AgentLab/README.md` | 维护者文档：目录 / 13 demo / 新增 demo 五步法 |
| `components/KnowledgeTab.jsx` | 知识点卡片墙（分类 + 搜索 + 详情 Modal），数据 `catalog.knowledge` |
| `components/FrameworkTab.jsx` | 框架横向对比表，`catalog.frameworks` |
| `components/PromptTab.jsx` | 提示词模板卡 + 一键复制 |
| `components/ProtocolCompare.jsx` | 框架数据「老形式 / AG-UI 帧 / A2UI 消息」三栏对照 |
| `components/OrderProtocolCompare.jsx` | 点咖啡下单三形态对照（`catalog.orderProtocol`） |
| `components/RulesTab.jsx` | 18 条硬规则对照墙（`catalog.rules18`），entry 交页面做跳转 |
| `components/GuideModal.jsx` | 前端 AI 指南弹窗：能力地图 + 选型速查 |
| `components/CompareLab.jsx` | 对比实验室页签编排：注册 13 demo，受控 activeKey |
| `components/common/DemoPanel.jsx` | demo 面板骨架（彩点标题 + 徽章） |
| `components/common/DemoBadge.jsx` | 状态胶囊（wait/fail/ok） |
| `components/common/DemoLog.jsx` | 只读事件流列表（四色 tone） |
| `components/common/DemoStats.jsx` | 统计条（请求数/浪费/命中） |

`components/demos/` 下 13 组对比 demo（全部【演示 UI】）：

| 文件 | 对比的两种/三种实现 |
| --- | --- |
| `useSimulatedStream.js` | 公共演示引擎：按 char/word/instant 吐字，卸载清定时器 |
| `SkillPicker.jsx` | 共享技能勾选条（取消勾选即卸载整块） |
| `StreamChannelDemo.jsx` | ① SSE / fetch ReadableStream / WebSocket |
| `RenderModeDemo.jsx` | ② 整段 / 逐字 / 逐词渲染 |
| `ThinkingDemo.jsx` | ③ ThinkingStrip / 脉冲点 / Timeline |
| `SmoothDemo.jsx` | ④ 直渲染 / rAF 匀速 / 固定节拍 |
| `RetryDemo.jsx` | ⑤ 失败即停 / 固定间隔 / 指数退避 |
| `LongListDemo.jsx` | ⑥ 全量 / 最近 60 / 窗口化 |
| `ErrorIsolationDemo.jsx` | ⑦ 页级 / 分组级 / 消息级隔离 |
| `ContextDemo.jsx` | ⑧ 保留最近 / middle-out / 中段摘要 |
| `AbortDemo.jsx` | ⑨ 手动 abort / 超时 / 切会话取消 |
| `OptimisticDemo.jsx` | ⑩ 等 ack / 乐观回滚 / 串行队列 |
| `ToolCallDemo.jsx` | ⑪ 原始直显 / 增量回填 / 校验执行 |
| `DebounceDemo.jsx` | ⑫ 直发 / 防抖 / 节流 |
| `CacheDemo.jsx` | ⑬ 直发 / in-flight 去重 / TTL 缓存 |

### 1.2 前端 feature 依赖

| 文件 | 分类 | 职责 / 关键 export |
| --- | --- | --- |
| `frontend/hooks/useCatalog.js` | 【真实可复用】 | 目录取数唯一入口（先 hydration 快照，再 HTTP revalidate）→ `useCatalog(scope)` |
| `frontend/client/catalogAnswer.js` | 【真实可复用】 | 通用规则执行器：仅 `new RegExp(rule.pattern, flags)`，零业务词 → `createCatalogAnswerResolver` |
| `frontend/client/catalogClient.js` | 【真实可复用】 | GET 目录 + 超时/取消 → `createCatalogClient`、`hydrateCatalog` |
| `frontend/client/agentClient.js` | 【真实可复用】 | 后端接入核心：transport × payload 两步正交判别 + 分派 → `createAgentClient`、`describeFormat` |
| `frontend/client/turnClient.js` | 【真实可复用】 | POST 推理入口 → `createDefaultTurnClient` |
| `frontend/client/sessionClient.js` | 【真实可复用】 | 会话 id 接入（后端下发、前端保管）→ `createDefaultSessionClient` |
| `frontend/client/dataClient.js` | 【真实可复用】 | 指标数据接口（数值走 GET /api/metrics）→ `createDataClient` |
| `frontend/client/mockUrl.js` | 【mock 专用】 | `mock://` 判定唯一真源 → `isMockUrl` |
| `frontend/hooks/useAgentThread.js` / `useAgentData.js` / `useAgUiChat.js` / `useAgUiRun.js` / `useAgentTrace.js` / `useFramePlayback.js` | 【真实可复用】 | 会话/数据/对话/回放/开关/帧回放六类 Hook（本页直接只用 useCatalog，其余为同 feature 资产） |
| `frontend/protocol/aguiEvents.js` / `a2uiMessages.js` | 【真实可复用】 | ProtocolCompare / OrderProtocolCompare 直接用的两个归约器 |
| `frontend/protocol/aguiTransport.js` / `a2uiBindings.js` / `a2uiCatalog.js` / `aguiTimeline.js` / `chartSpec.js` | 【真实可复用】 | 其余协议工具（传输/绑定/白名单/时间轴/图表规格） |
| `frontend/views/` 全部 10 个 | 【真实可复用】 | A2uiSurface / ArtifactView / DataView / DataTable / ChartView / MarkdownText / CodeBlock / TraceControl / WorkCaseGallery + scss |

### 1.3 shared 共享层

| 文件 | 分类 | 职责 |
| --- | --- | --- |
| `shared/encoder.js` | 【真实可复用】 | 协议契约 stub：一份 answer → AG-UI 帧 / A2UI 消息（零业务），`toAguiFrames`/`toA2uiMessages`/`framesToJsonl` |
| `shared/trace.js` | 【真实可复用】 | 调用顺序追踪，前后端独立开关 + localStorage |
| `shared/bootstrap.js` / `runtime.js` / `hydration.js` | 【mock 专用】 | 跨进程装配 / DI 槽位 / SSR 注水契约 |

### 1.4 后端与数据（本页核心）

| 文件 | 分类 | 职责 / 关键 export |
| --- | --- | --- |
| `backend/data/aiContent/index.js` | 【真实可复用】 | 六处 AI 页面统一装配点 → `AGENT_LAB_CATALOG`、`AI_CONTENT_CATALOGS` |
| `backend/data/aiContent/agentLabData.js` | 【真实可复用】 | 22 知识点 / 6 框架 / 5 提示词 / 流式矩阵通道（双语） |
| `backend/data/aiContent/agentAnswerRules.js` | 【真实可复用】 | 回答规则表：`[...buildLabCaseRules(), 知识域规则, overview 兜底]` |
| `backend/data/aiContent/labCaseRules.js` | 【真实可复用】 | **9 类业务案例**：从 datasets 派生 case-* 规则 + `LAB_CASE_ENTRIES` 快捷入口，每条带 `source` |
| `backend/data/aiContent/frameworkProtocol.js` / `orderProtocol.js` | 【真实可复用】 | 框架 / 点单三形态对照数据 |
| `backend/data/aiContent/agentRules18.js` | 【真实可复用】 | 18 条硬规则 + 演示入口映射 |
| `backend/data/aiContent/` 其余：`kbQaData` / `kbMockContent` / `chatBotContent` / `aiGuide` / `lexiang` / `backendPatternsData` | 【真实可复用】 | 其他 AI 页面内容资产（随同一响应下发，本页不直接用） |
| `backend/data/catalog.js` | 【真实可复用】 | GET /api/catalog 装配 → `buildCatalogPayload` |
| `backend/data/datasets.js` | 【真实可复用】 | **业务数字唯一真源**：7 份数据集 + `BUSINESS_DOMAINS` |
| `backend/agent/index.js` / `intents.js` / `generalAnswer.js` / `session.js` / `turn.js` / `workCaseChat.js` | 【真实可复用】 | Agent 服务：三层路由 / 意图路由 / 基础应答 / 会话 / 回合编排 / 案例路由（服务三个页面） |
| `backend/transport/` 全部 5 个 | 【mock 专用】 | fetch/server/endpoints/profiles/index，假后端的唯一逻辑点 |

### 1.5 通用组件 / 路由 / i18n / 守卫

| 文件 | 分类 | 职责 |
| --- | --- | --- |
| `src/components/ChatBot/`（20+ 文件） | 【真实可复用】 | 对话容器 / 分发器 AnswerWidget / 卡片 DataTable·LineChart·ListCard·TaskTable / 流式 chatStream / 分享协议 sharing/* |
| `src/components/ChatBot/mockBackend.js` | 【mock 专用】 | `createMockApi({answers})` 本地吐帧，**本页注入的 answers 解析器挂这里**；换真 API 用同签名的 `api.js createHttpApi` |
| `src/App.jsx:36,163,236,314` | 【演示 UI】 | loadAgentLab → lazy → 预热 → Route `agent-lab` |
| `src/i18n/locales/<10 语种>/agent.json` | 【真实可复用】 | `agent.*` 命名空间（254 键） |
| `tests/unit/agent-lab.test.mjs` | 守卫 | 知识点 / answers 命中 / 9 类 case 同源 / 快捷入口 |
| `tests/unit/framework-protocol.test.mjs` / `order-protocol.test.mjs` | 守卫 | 三形态同源于 FRAMEWORKS / ORDER_DRAFT_DATASET |
| `tests/unit/agent-boundary.test.mjs` / `agent-learning.test.mjs` / `i18n.test.mjs` | 守卫 | 分层边界 / 注意点编号 / 10 语种键 |

### 1.6 答案链路（实验室为何也能答业务案例）

`datasets.js`（唯一真源）→ `labCaseRules.js#buildLabCaseRules()` 派生 9 条 case-* 规则（带 `source`）→
`agentAnswerRules.js#ANSWER_RULES` 把案例排在知识域与 overview 之前 → `aiContent/index.js` 装进 `AGENT_LAB_CATALOG` →
`catalog.js` 经 `GET /api/catalog` 下发 → 页面 `createCatalogAnswerResolver` 用一条正则命中 → `AnswerWidget` 渲染 table/echart/md。
前端零业务词/数字；改 datasets 数字，实验室与两个演示页同步变化。

---

## 二、AG-UI 知识流程页 `/ag-ui`（`src/pages/AguiDemo/`）

左运行控制台（回放/单步/HITL/端点）+ 右指标/事件表 + 官网详解 + 八页签文档；案例与对话见 2.6。

### 2.1 页面自身（全部【演示 UI】）

| 文件 | 职责 |
| --- | --- |
| `AguiDemo/index.jsx` | 主页面：运行控制台 + 指标 + 事件表 + 共享状态 + 文档；`framesToJsonl` 导出 |
| `AguiCasesDemo/ChatPanel.jsx` | 对话面板（已迁至案例对话页）：POST 后端 → 帧表逐帧归约 → `buildTimelineBlocks` 时间轴 |
| `AguiDemo/DocsTabs.jsx` | 八页签技术文档（协议/上手/配置/后端/富内容/实战/复用/组合） |
| `AguiDemo/index.scss` | 控制台 / 气泡 / 工具卡 / HITL 卡 / 文档排版样式 |

### 2.2 前端 feature 依赖

页面**直接 import**（全部【真实可复用】，除注明）：

| 文件 | 职责 / 关键 export |
| --- | --- |
| `hooks/useCatalog.js` | 目录取数 `useCatalog(scope)` |
| `hooks/useAgUiRun.js` | 单场景回放 / 真实 SSE 状态机（live/run/log、单步、HITL、abort） |
| `hooks/useAgUiChat.js` | 多轮问答，默认 POST 拿整回合，可选真流式 |
| `hooks/useAgentTrace.js` | trace 开关容器 |
| `protocol/aguiEvents.js` | AG-UI 事件归约 + RFC6902 补丁 → `applyAgUiEvent`、`createRunState` |
| `protocol/aguiTimeline.js` | 事件日志 → 时间轴块 `buildTimelineBlocks`（AGUI 独有） |
| `client/agentClient.js` | 后端接入 + 形态判别 → `createAgentClient`、`describeFormat` |
| `views/CodeBlock.jsx` / `ArtifactView.jsx` / `WorkCaseGallery.jsx` / `TraceControl.jsx` | 代码块 / 产物分发器 / 案例画廊 / trace 视图（ArtifactView 为 AGUI 独有） |
| `shared/encoder.js` | 【真实可复用】`framesToJsonl` 事件表转 JSONL |

经 hook/client 间接用到（全部【真实可复用】）：`hooks/useAgentThread.js`、`client/catalogClient.js` / `turnClient.js` / `sessionClient.js` / `mockUrl.js`【mock 专用】、`protocol/aguiTransport.js` / `a2uiMessages.js`【真实可复用，surface store】/ `a2uiCatalog.js` / `chartSpec.js`、`views/DataView.jsx` / `ChartView.jsx` / `DataTable.jsx` / `MarkdownText.jsx` + `agent-ui.scss`。

### 2.3 后端 / 数据

与 AI Agent 实验室共用同一套（见 1.4 的 agent 六件套 + datasets + catalog + transport），差别只在 `scope=agui`。AGUI 侧专属数据：

| 文件 | 分类 | 职责 |
| --- | --- | --- |
| `backend/data/scenarios/aguiScenarios.js` | 【真实可复用】 | 5 段预录 AG-UI 帧表 + SSE 文档示例 |
| `backend/data/workCases/aguiWorkCases.js` | 【真实可复用】 | 10 个 AG-UI 实战案例（触发词 / 痛点 / 帧表） |
| `backend/data/agui.js` | 【真实可复用】 | `AGUI_FIXTURES` mock 端点发的事件样本（派生自案例，不另抄字面量） |
| `backend/data/content.js` / `assets.js` | 【真实可复用】 | answer 样本 / HTTP 错误文案 / 周报封面 |

页面触达接口：`GET mock://catalog`、`POST mock://agent/run`、`POST mock://agent/resume`（HITL）、`POST mock://agent/session`、`mock://agui*` 与异常档位端点（详见 `AG-UI-A2UI-LAYERS.md` 第四节）。

### 2.4 通用组件 / 路由 / i18n / 守卫

| 文件 | 分类 | 职责 |
| --- | --- | --- |
| `src/components/Changelog/NewMark.jsx` + `releases.js` | 【演示 UI】 | 「新」红标（当前 releases.js 未登记 /ag-ui，徽标返回 null） |
| `src/components/Utils/download.js` | 【真实可复用】 | `copyText` / `exportCsv` |
| `src/App.jsx:39-40,165,316` | 【演示 UI】 | loadAguiDemo → lazy → Route `ag-ui` |
| `src/i18n/locales/<10 语种>/agentUi.json` | 【真实可复用】 | `agentUi.agui.*` + `agentUi.common.*` |
| `tests/unit/agent-ui.test.mjs` | 守卫 | 事件归并 / 工具参数 / JSON Patch / SSE 跨块 / 案例续跑（主守卫 42 用例） |
| `tests/unit/agent-client.test.mjs` / `agent-mock.test.mjs` / `agent-boundary.test.mjs` | 守卫 | 格式判别 / 端点档位 / 分层边界 |

### 2.5 调用链

`main.jsx → bootstrapRuntime()` ⇒ `useCatalog` 取内容，`useAgUiRun → aguiTransport` 回放/连 SSE → `aguiEvents` 归约 → `aguiTimeline → ArtifactView/CodeBlock` 渲染；对话提问路径由案例对话页 `/ag-ui-cases` 承接：`useAgUiChat → turnClient/agentClient + useAgentThread` 发 `POST mock://agent/run` → `server.js → agent/index.js(runAgent) → intents/generalAnswer/workCaseChat → encoder` 产帧。

### 2.6 案例对话页 `/ag-ui-cases`（`src/pages/AguiCasesDemo/`）

| 文件 | 职责 |
| --- | --- |
| `AguiCasesDemo/index.jsx` | 业务场景卡 + 实战案例库 + `chatRequest` 投递；案例卡「回放协议过程」跳 `/ag-ui?case=<id>` |
| `AguiCasesDemo/ChatPanel.jsx` | 从原流程页迁入的对话面板：输入 → 事件流，含人工确认与产物 |

---

## 三、A2UI 知识流程页 `/a2ui`（`src/pages/A2uiDemo/`）

左逐帧渲染 + 客户端日志，右消息流/JSON/组件目录，官网详解 + 七页签文档；对话面板、案例库与原语图谱见 3.5。

### 3.1 页面自身（全部【演示 UI】）

| 文件 | 职责 |
| --- | --- |
| `A2uiDemo/index.jsx` | 页面壳：本地 `applyA2uiMessage` 归约 store，逐帧播放 + 文档 |
| `A2uiCasesDemo/ChatPanel.jsx` | 对话面板（已迁至案例对话页）：输入 → `turnClient.ask`/`agentClient.send` → 归约 → `A2uiSurface`；含 HITL 动作回传 |
| `A2uiDemo/DocsTabs.jsx` | 七页签文档，正文来自 `useCatalog('a2ui')` |
| `A2uiDemo/index.scss` | 渲染区 / 消息流 / 客户端日志样式 |

### 3.2 前端 feature 依赖

protocol 层（全部【真实可复用】）：

| 文件 | 职责 / 关键 export |
| --- | --- |
| `protocol/a2uiMessages.js` | A2UI 消息归约器（v0.8/v0.9 信封统一）+ surface store → `createSurfaceStore`、`applyA2uiMessage`、`describeA2uiMessage` |
| `protocol/a2uiBindings.js` | 数据绑定与 children 解析 → `resolveValue`、`resolveChildren`、`joinPath` |
| `protocol/a2uiCatalog.js` | 组件白名单唯一真源 + props 裁剪 + URL 校验 → `isCatalogComponent`、`filterProps`、`isSafeUrl` |
| `protocol/chartSpec.js` | 图表规格 → ECharts option / 表格模型 → `buildChartOption`、`toTableModel` |
| `protocol/aguiEvents.js` / `aguiTransport.js` | 经 agentClient 间接共用（A2UI 页不直接 import） |

views 层（【演示 UI】渲染组件）：`A2uiSurface.jsx`（唯一与 antd 耦合，白名单递归渲染 + 深度上限 24）、`ChartView.jsx`、`DataView.jsx`、`DataTable.jsx`、`MarkdownText.jsx`、`CodeBlock.jsx`、`WorkCaseGallery.jsx`、`TraceControl.jsx`、`agent-ui.scss`。

hooks（【真实可复用】）：本页直接用 `useCatalog.js`、`useFramePlayback.js`（A2UI 独有）、`useAgentThread.js`、`useAgentTrace.js`；不直接用 `useAgUiChat.js` / `useAgUiRun.js` / `useAgentData.js`。
client（【真实可复用】，除注明）：`agentClient.js`、`turnClient.js`、`catalogClient.js`、`sessionClient.js`、`dataClient.js`、`catalogAnswer.js`；`client/mockUrl.js`【mock 专用】。
包入口 `src/features/agent-ui/index.js`【真实可复用】聚合导出 A 浏览器侧 / B shared / C 后端侧。

### 3.3 shared / 后端 / 数据

shared 与 AI Agent 实验室相同（见 1.3）：`encoder.js`（本页用 `toA2uiMessages`）、`trace.js`【真实可复用】；`bootstrap|runtime|hydration`【mock 专用】。
后端与两页共用同一套 agent 六件套 + `backend/transport/*`【mock 专用】（见 1.4）。

A2UI 侧专属数据（全部【真实可复用】）：

| 文件 | 职责 |
| --- | --- |
| `backend/data/a2ui.js` | A2UI 传输样本（报销/审批/OKR/库存/看板 5 份 messages + fixtures） |
| `backend/data/scenarios/a2uiScenarios.js` | 5 份消息脚本（点单/审批/经营分析/库存/图文），经营分析数值取 REVENUE_DATASET |
| `backend/data/workCases/a2uiWorkCases.js` | 10 个业务现场案例（报销/采购/OKR/招聘/库存/客服/活动/入职/排班/风控） |
| `backend/data/workCases/a2uiPrimitiveCases.js` | **A2UI 独有**：20 种单原语 + 3 份混合拼装，教学用，与业务案例计数隔离 |

页面实际消费的目录字段：`scenarios` / `workCases` / `primitiveCases` / `intentExamples` / `generalExamples` / `jsonlExample` / `datasetExample` / `domains` / `endpoints`。

### 3.4 通用组件 / 路由 / i18n / 守卫

| 文件 | 分类 | 职责 |
| --- | --- | --- |
| `src/components/Utils/download.js` / `src/lib/echarts.js` | 【真实可复用】 | 复制导出 / 全项目唯一 echarts 注册点（ChartView 专用） |
| `src/components/Changelog/NewMark.jsx` / `src/motion/index.jsx` | 【演示 UI】 | 新标记 / 入场动画 |
| `src/App.jsx:40-42,166,317,236` | 【演示 UI】 | loadA2uiDemo → lazy → Route `a2ui` |
| `src/i18n/locales/<10 语种>/agentUi.json` | 【真实可复用】 | `agentUi.a2ui.*` / `agentUi.primitive.*` |
| `tests/unit/agent-ui.test.mjs` | 守卫 | 两代信封归一 / setIn 合并 / template 作用域 / 白名单 / URL 校验 |
| `tests/unit/agent-primitives.test.mjs` | 守卫 | 20 种原语 ↔ A2uiSurface switch 一一对应（A2UI 独有守卫） |
| `tests/unit/agent-client.test.mjs` / `agent-mock.test.mjs` / `agent-boundary.test.mjs` / `framework-protocol.test.mjs` / `order-protocol.test.mjs` | 守卫 | payload 判别 / a2ui fixture / 分层 / 三形态 |

### 3.5 案例对话页 `/a2ui-cases`（`src/pages/A2uiCasesDemo/`）

| 文件 | 职责 |
| --- | --- |
| `A2uiCasesDemo/index.jsx` | 业务场景卡 + 实战案例 + 原语图谱 + `chatRequest` 投递；案例卡跳 `/a2ui?case=<id>` |
| `A2uiCasesDemo/ChatPanel.jsx` | 从原流程页迁入的对话面板：输入 → 界面消息，按钮动作走 `output:'resume'` |

---

## 四、五页共享 vs 独有（速查）

| 层 | 五页共享 | 仅 `/agent-lab` | 仅 `/ag-ui` | 仅 `/ag-ui-cases` | 仅 `/a2ui` | 仅 `/a2ui-cases` |
| --- | --- | --- | --- | --- | --- | --- |
| 页面文件 | — | `pages/AgentLab/*`（30 文件） | `pages/AguiDemo/*`（3） | `pages/AguiCasesDemo/*`（2） | `pages/A2uiDemo/*`（3） | `pages/A2uiCasesDemo/*`（2） |
| hooks | `useCatalog`、`useAgentThread`、`useAgentTrace` | — | `useAgUiRun` | `useAgUiChat` | `useFramePlayback` | — |
| client | `agentClient`、`turnClient`、`catalogClient`、`sessionClient`、`catalogAnswer`、`mockUrl` | — | — | — | — | — |
| protocol | `aguiEvents`、`aguiTransport`（经 client 间接） | `a2uiMessages` 用于两栏对照 | `aguiTimeline` | — | `a2uiMessages`、`a2uiBindings`、`a2uiCatalog`、`chartSpec` | — |
| views | `CodeBlock`、`TraceControl`、`ArtifactView` | `A2uiSurface`（对照用） | — | `WorkCaseGallery`、`BusinessDemos` | — | `A2uiSurface`、`WorkCaseGallery`、`BusinessDemos`、`ChartView`、`DataView`、`DataTable`、`MarkdownText` |
| shared | `encoder`、`trace`、`bootstrap`、`hydration`、`runtime` | — | — | — | — | — |
| 后端 agent | `agent/index`、`intents`、`generalAnswer`、`session`、`turn`、`workCaseChat` | 另有 `data/aiContent/*` 13 文件 | — | — | — | — |
| 数据 | `datasets.js`、`catalog.js`、`content.js`、`assets.js` | `aiContent/*` | `scenarios/aguiScenarios`、`data/agui.js` | `workCases/aguiWorkCases`、`businessCases` | `a2ui.js`、`scenarios/a2uiScenarios` | `workCases/a2uiWorkCases`、`a2uiPrimitiveCases`、`businessCases` |
| i18n | `agentUi.json`（AGUI/A2UI）、后端内容（AgentLab） | `agent.json` | `agentUi.json` | 直给中文，无新增键 | `agentUi.json` | 直给中文，无新增键 |
| 独有守卫 | — | `agent-lab`、`framework-protocol`、`order-protocol` | `agent-ui`（AGUI 部分） | `cases-page-split`、`agent-business-demo` | `agent-ui`（A2UI 部分） | `agent-primitives`、`agent-business-demo` |

---

## 五、按需求反查文件（最快路径）

| 我要找… | 去这里 |
| --- | --- |
| 页面为什么答「咖啡」得到订单 | `backend/data/aiContent/labCaseRules.js` → `agentAnswerRules.js` |
| 业务数字（价格/营收/退款率）在哪改 | `backend/data/datasets.js`（唯一真源，三页同步） |
| AG-UI 事件如何折叠成界面 | `frontend/protocol/aguiEvents.js` + `aguiTimeline.js` |
| A2UI 消息如何变成组件 | `frontend/protocol/a2uiMessages.js` + `a2uiBindings.js` + `views/A2uiSurface.jsx` |
| 组件白名单 / URL 安全校验 | `frontend/protocol/a2uiCatalog.js` |
| 前端如何发请求 / 判别返回形态 | `frontend/client/agentClient.js`（+ `turnClient` / `sessionClient` / `catalogClient`） |
| threadId / runId / surfaceId 谁分配 | `backend/agent/session.js`（服务端权威）+ `frontend/hooks/useAgentThread.js`（前端保管） |
| 意图关键词 / 回复话术在哪 | `backend/agent/intents.js`（服务端资产） |
| 任意输入都有回答靠什么 | `backend/agent/generalAnswer.js` |
| mock 后端怎么造 Response / SSE | `backend/transport/fetch.js` + `server.js` + `endpoints.js` + `profiles.js` |
| 换真后端要改什么 | 见第〇节「总开关」+ `AG-UI-A2UI-LAYERS.md` 第八节 |
| 某个 i18n 文案在哪个文件 | `src/i18n/locales/<lang>/agent.json`（实验室）/ `agentUi.json`（两演示页） |
| 哪个测试守着这块 | 见各页最后一节 + `tests/unit/agent-*.test.mjs` |

---

## 六、守卫清单（`npm test` 自动跑）

| 测试文件 | 守什么 |
| --- | --- |
| `agent-lab.test.mjs` | 实验室：知识点 / answers 命中 / 9 类 case 与 datasets 同源 / 快捷入口 |
| `agent-ui.test.mjs` | AGUI+A2UI 协议归约、encoder、案例续跑、意图撞词（主守卫） |
| `agent-boundary.test.mjs` | 前后端物理边界：frontend 不 import backend、shared 只有 bootstrap 跨界、前端零业务词/数字/id、六页面走 useCatalog |
| `agent-client.test.mjs` | 四层格式判别、SSE 跨块、本地桥接、会话存储键隔离 |
| `agent-mock.test.mjs` | 端点/档位/分块、端到端判别、会话 id 下发 |
| `agent-learning.test.mjs` | FE/BE/SH 编号注意点与源码一一对应、案例与数据集同源 |
| `agent-primitives.test.mjs` | 20 种原语 ↔ 渲染器 switch 一一对应（A2UI） |
| `framework-protocol.test.mjs` / `order-protocol.test.mjs` | 三形态同源于真源、前端零业务 |
| `i18n.test.mjs` / `css-tokens.test.mjs` / `ai-guide.test.mjs` | 10 语种键一致 / `--c-*` token / 文档中心清单 |

---

## 七、最容易踩的三个坑

1. **别在前端补业务词/数字**：`catalogAnswer.js` 只有一条通用正则；问卷命中规则来自后端。前端写「咖啡」「38」会被 `agent-boundary.test.mjs` 拦下。
2. **别在 answer 规则里放函数**：规则要经 `GET /api/catalog` JSON 下发，函数无法序列化；派生逻辑写在后端模块里、产出纯值。
3. **新增规则注意顺序**：`ANSWER_RULES` 里业务案例必须在 `overview(.*)` 兜底之前，否则永远命中不到；关键词也不要抢知识域（框架/MCP/RAG）。

---

## 增量补记（2026-12-04）

- **<mark>12/03</mark> · Vue 侧协议页**：Vue 子应用新增 <mark>`/ai/ag-ui`、`/ai/ag-ui-cases`、`/ai/a2ui`、`/ai/a2ui-cases` 四页</mark>（`/ai/chat` 为旧入口别名），对应 <mark>`micro-apps/vue-app/src/ai/`</mark>，与本文五个 React 页面同构但数据本地内置。
- **<mark>12/04</mark> · 聊天体验升级**：新增共享视图 <mark>`src/features/agent-ui/frontend/views/UpgradeTab.jsx`</mark>（`/ag-ui`、`/a2ui`、`/chatbot` 共用）；<mark>A2UI 案例对话补流式吸底自动跟随</mark>；<mark>推荐问三池轮换逻辑在 `frontend/views/chat/ChatSuggestions.jsx`</mark>。
- 完整六项能力见 `docs/CHATBOT-FEATURES-REUSE.md`。
