# AG-UI / A2UI 前后端物理分层说明
<!-- doc-time-meta -->
> 🕐 生成时间：2026-11-19 ｜ 最后升级修改：2026-12-15

> **页面分工（11/24）**：`/ag-ui`、`/a2ui` 只讲知识与协议流程；全部具体案例与「输入一句话」对话已独立到 `/ag-ui-cases`、`/a2ui-cases`。本文中出现「下方对话 / 底部案例库」的历史描述，均按此分工理解。


> 配套：`AG-UI-A2UI-GUIDE.md`（协议与模块地图）、`AG-UI-A2UI-CASES.md`（20 个案例解释）、
> `AG-UI-A2UI-LEARNING.md`（严格分开的前端 10 条 / 后端 8 条 / 契约 4 条注意点）、
> `A2UI-AGUI-PIPELINE.md`（两套 UI 的处理逻辑与流程规则：R1-R6 共用 / B1-B3 收益边界与发版判据 / A1-A9 / G1-G8 + 硬规则清单）。
> 本文只回答一件事：**真实产品里，哪些代码跑在浏览器、哪些跑在服务器，两者怎么只通过接口说话。**
> 演示入口：知识流程 `/ag-ui`、`/a2ui`；案例对话 `/ag-ui-cases`、`/a2ui-cases`。守卫：`tests/unit/agent-boundary.test.mjs`（边界 20 条）、
> `tests/unit/agent-learning.test.mjs`（学习注意点与新场景 10 条）。

---

## 一、为什么要物理分目录，而不是「逻辑上分开」

早期版本把 `INTENTS`（关键词表 + 回复模板）、`REVENUE`（业务数字）、20 份案例脚本、
基础应答引擎都写在 `src/features/agent-ui/` 根目录下，页面直接 `import`。
看起来只是文件多，实际上是**把 CMS 内容和 Agent 服务编译进了浏览器 bundle**：

| 问题 | 真实产品里的后果 |
| --- | --- |
| 前端持有关键词表和回复模板 | 后端改一条话术要重新发前端版本；规则可被客户端绕过 |
| 前端内置业务数字 | 数字只有一个来源时才可信；演示里抄第二份必然对不上 |
| 页面直接 import 案例脚本 | 案例库变成前端代码，不能由运营后台动态增删 |
| 答案在浏览器现场生成 | 换真 LLM / 检索 / 权限校验时，整条链路要重写 |
| 前端 client 直接 import 后端传输层 | 目录上前后端缠在一起，静态检查拦不住回退 |

所以按**进程边界**切目录，而不是按文件类型：`frontend/`（浏览器）、`backend/`（服务器）、
`shared/`（两侧共同链接的契约）。判断标准只有一句：
**把 `backend/` 整个删掉、换成一台真的 Go/Node 服务，前端页面一行都不该改。**

---

## 二、目录树与职责边界

```text
src/features/agent-ui/
├─ frontend/                    # 浏览器进程
│  ├─ protocol/                 # 纯函数归约器与协议工具（无 IO、无业务）
│  │    aguiEvents.js            AG-UI 事件 → run state（含 RFC 6902 补丁）
│  │    aguiTransport.js         SSE 解码 / fetch 传输 / 本地回放
│  │    a2uiMessages.js          A2UI 消息归一（v0.8 / v0.9 信封）+ surface store
│  │    a2uiBindings.js          { path } 绑定 / children / template
│  │    a2uiCatalog.js           组件白名单（唯一的渲染许可表）
│  │    chartSpec.js             图表规格 → ECharts option / 表格模型
│  ├─ client/                   # 所有出网口（页面不自己 fetch）
│  │    agentClient.js           内容协商 + 四层形态判别 + 三种接法分派
│  │    catalogClient.js         GET  /api/catalog
│  │    turnClient.js            POST /api/agent/run（ask / resume）
│  │    dataClient.js            GET  /api/metrics（数据接口演示，页面默认不用）
│  │    sessionClient.js         POST /api/agent/session（会话 id 由后端下发）
│  │                           + POST /api/agent/sessions（会话列表 / 历史 / 改名 / 删除）
│  │    backendStatus.js         真后端探测 + 端点解析（11/25：整条会话链路同源，
│  │                           真后端当不了会话中心则三项全走项目内 mock）
│  ├─ hooks/                    # 把接口结果变成 React 状态
│  │    useCatalog.js            hydrate → revalidate
│  │    useAgUiChat.js           多轮事件流播放（默认走 turnClient，可切流式端点）
│  │    useAgentTrace.js         前后端 console 开关状态（views 只吃它的返回值）
│  │    useAgentThread.js        会话 id 的申请 / 持久化 / 收下服务端权威值 / 切换会话
│  │    useConversations.js      会话列表：新建 / 切换 / 重命名 / 删除 / 取历史
│  │                           + markDirty（内容变了重新拉列表，11/25）
│  │    useAgUiRun.js / useFramePlayback.js / useAgentData.js
│  └─ views/                    # 纯渲染：只吃 props、画界面、回传动作（不 import shared）
│       A2uiSurface.jsx / ChartView.jsx / DataView.jsx / DataTable.jsx /
│       MarkdownText.jsx / ArtifactView.jsx / WorkCaseGallery.jsx / CodeBlock.jsx /
│       ConversationSidebar.jsx / TraceControl.jsx
│       chat/                     # 聊天产品骨架（11/25 UI 改造，两页共用）
│         ChatShell.jsx            窗口外壳：头部 / 可滚动消息区 / 底部输入区
│         ChatBubble.jsx           消息气泡：用户右对齐 / 助手左对齐 + 可嵌卡片 + 可复制
│         ChatComposer.jsx         底部输入区：Enter 发送 / Shift+Enter 换行
│         ChatSuggestions.jsx      空状态引导卡（示例问题收在这里）
│         ChatDevPanel.jsx         开发者选项：端点切换 / console / 「试试这样问」三组（11/25）
│         ChatHistoryTurn.jsx      历史轮次回填气泡（切回会话时渲染那场对话，11/25）
│         chatPresets.js           预置问题归一化（字符串 / 案例对象两种形态，两处共用）
│         chat-shell.scss          聊天骨架视觉（走 --c-* 主题变量）
│
├─ backend/                     # 服务端进程（浏览器不许 import）
│  ├─ data/                     # 数据层 = 数据库 / CMS / 对象存储
│  │    datasets.js              REVENUE / NEW_USERS / ORDER_DRAFT（业务数值唯一真源）
│  │    catalog.js               目录装配：chips / 案例 / 场景 / 文档示例 / 端点清单
│  │    assets.js                静态资源（周报封面）
│  │    agui.js / a2ui.js / content.js   协议样本与错误体
│  │    scenarios/ · workCases/  场景脚本与 20 份实战案例
│  ├─ agent/                    # 业务层 = Agent 服务的 handler
│  │    intents.js               INTENTS / classifyIntent / buildAnswer
│  │    generalAnswer.js         任意输入的基础应答
│  │    workCaseChat.js          案例命中、id 重绑、增量回复
│  │    turn.js                  一份答案 → 一个完整回合
│  │    session.js               会话登记簿：分配 / 复用 / 换新 threadId / 轮次历史
│  │                           + describeSessionTime（bucket / timeLabel 由后端算）
│  │    sessionStore.js          会话落盘层（真项目是 DB / Redis，本仓库 localStorage）
│  │    context.js               上下文继承：指代式追问 → 沿用上一轮意图
│  │    index.js                 runAgent / resumeAgent（唯一业务门面）
│  └─ transport/                # 传输层 = 路由 + 序列化 + HTTP server
│       endpoints.js             24 个端点目录（url → 数据 × 档位）
│       profiles.js              传输档位：延迟 / 切块 / 心跳 / 断流 / 谎报头 / 挂死
│       server.js                resolveMockSpec() → 响应计划
│       fetch.js                 响应计划 → 真 Response + 真 ReadableStream
│
├─ shared/                      # 契约与装配（不含业务）
│    encoder.js                  answer → AG-UI 帧 / A2UI 消息（类似 protobuf stub）
│    hydration.js                首屏注水 window.__AGENT_CATALOG__
│    runtime.js                  依赖注入槽位 installMockFetch / getMockFetch
│    bootstrap.js                启动装配 bootstrapRuntime()（唯一允许跨边界的文件）
└─ index.js                     整包出口（A 浏览器 / B 契约 / C 服务端，C 区只给 Node 与测试）
```

**三条硬边界**

1. `frontend/**` 不得 import `backend/**`；`backend/**` 不得 import `frontend/**`。
2. `shared/**` 里只有 `bootstrap.js` 可以同时看见两侧，且它只做装配、不含业务。
3. 前端不得出现 `INTENTS`、`keywords`、`reply()`、案例脚本、业务数值等任何业务定义。

> 为什么 `shared/encoder.js` 不算「业务漏到前端」：它是把**已经生成好的 answer** 按协议
> 编成字节的契约，类似 protobuf 生成的 stub。前端保留它是为了校验收到的结构，以及后端
> 只吐 `answer` 时做本地桥接（`+local-bridge`）。它不判断意图、不查数据、不写文案。

---

## 三、一次完整调用链

```text
[启动] src/main.jsx
   └─ bootstrapRuntime()
        ├─ installMockFetch(createMockFetch)   ← 把「假服务器」接进进程（shared/runtime 槽位）
        └─ hydrateCatalog(buildCatalogPayload()) ← 模拟 SSR 模板写 window.__AGENT_CATALOG__

[首屏] 页面 useCatalog(scope)
   ├─ 同步读 readHydration()                    → 首屏就有 chips / 案例名，不白一帧
   └─ useEffect → createDefaultCatalogClient().load()
        └─ GET /api/catalog  → 真 Response + ReadableStream → { catalogs, intents, skills, endpoints }
                               ↑ 端点下拉也是后端下发，前端不硬编码

[提问] 用户在输入框说一句
   └─ useAgUiChat.ask() / A2uiDemo ChatPanel.ask()
        └─ createDefaultTurnClient().ask({ input, scope, threadId, runId, surfaceId })
             └─ POST /api/agent/run  { output:'turn' }
                  └─ backend/transport/server.js → runAgent(input)
                       ① 命中案例？→ workCaseChat 给预录帧表 / 界面脚本（含 HITL 真挂起）
                       ② 精准意图？→ intents.reply(DATASETS) 用服务端数据算文案
                       ③ 其余输入  → generalAnswer 任意输入都有结构化回答
                       ↓
                       shared/encoder 编码 → { answer, frames, messages, caseId, layer }
                  └─ 前端拿 frames 逐帧归约（AG-UI）/ 拿 messages 归约成 surface（A2UI）

[按钮 / 人工确认]
   └─ createDefaultTurnClient().resume({ caseId, decision, scope, surfaceId, offset })
        └─ POST /api/agent/run { output:'resume' } → resumeAgent()
             → A2UI 补增量 updateDataModel（只改数据不重发结构）/ AG-UI 补续跑事件流

[回答来源切到具体端点]  ← 演示「接真后端」
   └─ createAgentClient({ url, fetchImpl: getMockFetch() }).send({ input, output })
        └─ Accept / X-Agent-Output 协商 → 四层形态判别 → 三种接法分派
```

注意：**页面从头到尾没有拿到过 `DATASETS`**。`runAgent()` 里写死 `const datasets = DATASETS`，
前端就算伪造一个 `datasets` 传进来也影响不了答案（守卫有对应用例）。
这正是真实产品里「客户端不可信」的最小演示。

---

## 四、接口清单

| 真实路径 | 本仓库 mock 地址 | 方法 | 请求 | 响应 |
| --- | --- | --- | --- | --- |
| `/api/catalog` | `mock://catalog` | GET | `?scope=agui\|a2ui` | `{ stamp, catalogs, intents, skills, endpoints }` |
| `/api/agent/run` | `mock://agent/run` | POST | `{ input, output, scope, threadId, runId, surfaceId }` | 按 `output` 见下；三个 id 由服务端分配后回传 |
| `/api/agent/resume` | 同上 `output:'resume'` | POST | `{ caseId, decision, scope, surfaceId, offset }` | `{ ok, frames, messages, threadId, runId, surfaceId }` |
| `/api/agent/session` | `mock://agent/session` | POST | `{ resume, scope }` | `{ ok, threadId, createdAt, turns, created }` |
| `/api/agent/sessions` | `mock://agent/sessions` | POST | `{ action, scope, threadId?, title?, sessions? }` | `action=list/history/import/rename/delete`；`import` 回 `{ ok, imported, skipped, turns }` |
| `/api/metrics` | `mock://data/metrics` | GET | — | `{ datasets, stamp }`（数据接口演示） |
| `/api/metrics/revenue` | `mock://data/revenue` | GET | — | `{ dataset, stamp }` |
| 协议演示端点 | `mock://agui` / `a2ui` / `answer` / `plain` / `flood` / `timeout` / `cut` … | POST | `{ input, output }` | SSE / NDJSON / JSON / 文本 / 错误码 |

`output` 决定服务端怎么编码同一份回合：

| output | 响应形态 | 前端接法 |
| --- | --- | --- |
| `turn` | JSON `{ answer, frames, messages, caseId, layer }` | 帧表逐帧播放 / 消息归约成 surface（默认） |
| `resume` | JSON `{ frames, messages }` | 接在当前轮尾部 |
| `agui` | SSE 事件流 | 边收边归约 |
| `a2ui` | NDJSON 界面消息 | 边收边归约 |
| `answer` / `markdown` | 纯内容 | `toAguiFrames()` / `toA2uiMessages()` 本地桥接（`+local-bridge`） |
| `auto` | 后端按输入自己挑形态 | 前端以实际返回为准 |

---

## 五、返回类型怎么判断（transport × payload）

两个正交维度，别混成一个枚举：

- **transport**：字节怎么传 → `sse / ndjson / json / text`；
- **payload**：字节里装什么 → `agui / a2ui / answer / markdown / unknown`。

判据四层递进，`by` 字段全程可追溯，界面上用 `describeFormat()` 直接显示依据：

1. 后端声明头 `X-Agent-Protocol`（`by: header`）；
2. `Content-Type`（`by: content-type`，配合首块嗅探可成 `content-type+sniff`）；
3. 首块内容嗅探（`by: sniff`，`data:` 开头判 SSE、`{` 判结构化）；
4. 都没有 → 按 JSON 赌一把（`by: fallback`）；空 body / 超时 → `by: none`、`wire: 'none'`。

**`sniff-over-ct`**：`Content-Type` 说是 `text/plain`、首块却明显是 `data:` 或 `{` 时，
信内容不信头 —— 模拟网关改写响应头的真实事故。后端有权无视前端的 `Accept` 协商，
所以前端永远以**实际返回**为准，而不是以「我请求了什么」为准。

---

## 六、为什么要有 `shared/runtime.js`

真实产品里浏览器永远拿不到服务器代码，只认 `fetch(url)`。本仓库要在**不起服务**的前提下
把这件事演完整，就必须让假后端也跑在浏览器进程里。若各 client 直接
`import backend/transport/...`，前端目录就和后端目录缠在一起，物理分层名存实亡。

解法是**依赖注入，而不是依赖导入**：

```js
// shared/bootstrap.js（唯一跨边界的装配层）
installMockFetch(createMockFetch)   // 把工厂塞进槽位

// frontend/client/turnClient.js（前端只认槽位）
createTurnClient({ fetchImpl: getMockFetch() })
```

前端 client 既不知道这个 fetch 来自 `backend/`，也不知道它是不是真的在发网络包。
**换真后端时**：删掉 `installMockFetch` 那一行，把端点从 `mock://` 换成 `https://`，
`getMockFetch()` 返回 `null`，client 自动退回原生 `window.fetch` —— 页面、hooks、归约器、
渲染器一行都不用改。`bootstrapCatalog()` 单独保留给「已有真服务、只想复刻 SSR 注水」的场景。

---

## 七、守卫清单（`npm test` 自动跑）

`tests/unit/agent-boundary.test.mjs` 把边界钉成 20 条可执行断言：

| # | 约束 | 动态验证 |
| --- | --- | --- |
| 1 | `frontend/` 不 import `backend/` | 静态扫描所有 js/jsx |
| 2 | 两个演示页不 import `backend/` 数据或业务 | 静态 |
| 3 | `backend/` 不反向 import `frontend/` | 静态 |
| 4 | `shared/` 只有 `bootstrap.js` 可跨界 | 静态 |
| 5 | 前端 / 页面无关键词表、意图模板、案例脚本、营收数字 | 去注释后扫业务特征 |
| 6 | 输入框例句来自 `catalog.inputPlaceholder`，页面只拼 UI 前缀 | 静态扫两页 ChatPanel |
| 7 | mock 协议判定只有 `mockUrl.js` 一份实现（FE-10） | 静态扫 `frontend/client/` |
| 8 | `shared/` 契约层不含点单业务事实，文档示例不另抄数字 | 静态扫描 + 数据集比对 |
| 9 | 前端不硬编码 `threadId` / `runId` / `surfaceId` | 静态扫字面量与自造拼接 |
| 10 | `frontend/views` 只渲染，不接 client / hooks / backend、不自己 fetch | 静态 |
| 11 | 六个页面文件都从 `useCatalog` 取内容 | 静态 |
| 12 | `main.jsx` 与 `ssr-smoke.mjs` 都在挂载前调 `bootstrapRuntime()` | 静态 |
| 13 | 目录接口真返回两份目录、例句、24 个端点与会话端点 | 真发一次 GET |
| 14 | A2UI 默认提问真走 POST，返回带服务端重绑 `surfaceId` 的消息与 `layer` | 真发一次 POST |
| 15 | AG-UI 拿到完整帧表；按钮 / HITL 续跑由 `resume` 接口补发 | 真发两次 POST |
| 16 | 后端只信自己的 `DATASETS`，前端伪造无效 | 调用 `runAgent()` |
| 17 | runtime 槽位未装配返回 null、装配拿到实现、卸载恢复 | 单测 |
| 18 | 六处 AI 页面统一走 `useCatalog`，不回引 `agentData.js` / `kbData.js` 等旧文件 | 静态扫 6 个页面目录 |
| 19 | AgentLab / KbQaLab 回答规则不在前端，通用执行器不含业务词 | 静态扫规则字面量 |
| 20 | 六处 AI 内容随目录接口下发；乐享 5 份文档带原文链接与正文 | 真发一次 GET |

配套还有 `agent-client.test.mjs`（形态判别 22 例）、`agent-mock.test.mjs`（端点与端到端）、
`agent-ui.test.mjs`（协议与案例 45 例）。

---

## 八、换真后端的四步

1. **删装配**：`shared/bootstrap.js` 里去掉 `installMockFetch(createMockFetch)`；
   `main.jsx` 改回 `bootstrapCatalog()`（有真 SSR 时连这个也删，由模板引擎注水）。
2. **改端点**：`catalogClient.js` 的 `CATALOG_ENDPOINT`、`turnClient.js` 的 `TURN_ENDPOINT`、
   `sessionClient.js` 的 `SESSION_ENDPOINT`
   换成 `https://…`；`isMock()` 分支自动不生效，`fetchImpl` 为 `null` → 走原生 fetch。
3. **实现四个接口**：`GET /api/catalog`、`POST /api/agent/run`、`POST /api/agent/resume`、
   `POST /api/agent/session`（下发会话 id），
   返回形状照本文第四节；SSE 记得带 `X-Agent-Protocol` 与 `X-Accel-Buffering: no`。
4. **删 mock 依赖**：`backend/transport/` 整层可移除（保留 `backend/data` + `backend/agent`
   作为服务端实现参考）；守卫里"前端不 import backend"的断言继续有效。

前端不需要改的东西：协议归约器、播放器、组件白名单、渲染器、两个页面的 JSX、i18n 文案。

---

## 九、旧名 → 新位置映射（读旧文档时用）

| 分层前 | 现在 |
| --- | --- |
| `agentBrain.js`（意图 + 回答模板） | `backend/agent/intents.js` |
| `agentBrain.js`（`buildTurn`） | `backend/agent/turn.js` |
| `agentBrain.js`（`toAguiFrames` / `toA2uiMessages`） | `shared/encoder.js` |
| `agentBrain.js`（`REVENUE` / `TREND`） | `backend/data/datasets.js` |
| `generalAnswer.js` | `backend/agent/generalAnswer.js` |
| `workCaseChat.js` | `backend/agent/workCaseChat.js` |
| `aguiWorkCases.js` / `a2uiWorkCases.js` | `backend/data/workCases/` |
| `aguiScenarios.js` / `a2uiScenarios.js` | `backend/data/scenarios/` |
| `mock/`（fixtures / profiles / endpoints / server / fetch） | `backend/transport/` + `backend/data/` |
| `agentClient.js` | `frontend/client/agentClient.js` |
| `useAgUiChat.js` / `useAgUiRun.js` / `useAgentTrace.js` | `frontend/hooks/` |
| `A2uiSurface.jsx` / `ChartView.jsx` / … | `frontend/views/` |
| 页面直接 `import AGUI_WORK_CASES` | `useCatalog(scope)` → `GET /api/catalog` |
| 页面直接 `buildTurn(input, { datasets })` | `createDefaultTurnClient().ask()` → `POST /api/agent/run` |
| 页面直接 `continueA2uiCase(...)` | `createDefaultTurnClient().resume()` → `POST /api/agent/resume` |

---

## 十、最容易踩的三个坑

1. **把「方便」当理由在页面里写一份数据**（例如文档示例里的营收数组）。
   一旦有第二份真源，改后端数字时前端示例永远对不上 —— 现在文档示例也由
   `backend/data/catalog.js` 从 `REVENUE_DATASET` 现场序列化，经目录接口下发。
2. **前端 client 直接 import `backend/transport/fetch.js` 拿 mock**。
   目录上看似只多一行，实际让前端编译产物绑死后端实现；一律走 `shared/runtime.js`。
3. **后端 `transport/index.js` 为图方便 import 前端的 `createAgentClient`**。
   这会造成 `backend → frontend` 的反向依赖；便捷工厂应属于装配层，不该属于服务端。


---

## 十一、前后端学习注意点（11/13 新增）

本文讲**代码放在哪**，`AG-UI-A2UI-LEARNING.md` 讲**写每一行时该注意什么**，两者严格分开：

| 章节 | 只谈什么 | 条数 |
| --- | --- | --- |
| 一、前端要注意的 9 件事 | 浏览器进程：请求、判别、Hook、归约、渲染 | FE-01 ~ FE-09 |
| 二、后端要注意的 8 件事 | 服务进程：数据、业务、路由、传输、取消 | BE-01 ~ BE-08 |
| 三、两侧共同契约 4 件事 | 协议 stub、注水键名、注入槽位、唯一装配点 | SH-01 ~ SH-04 |

每条在源码里有一个同名编号的定义注释（含现象 / 为什么 / 判断标准 / 真项目等价物 / 关联守卫），
文档与注释由 `tests/unit/agent-learning.test.mjs` 交叉校验：**编号不重不漏、FE 不在 backend/、
BE 不在 frontend/、条目四要素齐全**。想加一条注意点，必须同时改注释、文档与守卫，否则单测会红。

同一份守卫还钉死了 11/13 新增的 4 个业务场景：案例数字与 `DATASETS` 同源、20 句原话都能从
输入框触发、`GET /api/ops` 真返回四份运营数据集、目录接口下发 `domains` 映射。

---

## 十二、六处 AI 页面统一内容层（11/16 补）

`/ag-ui`、`/ag-ui-cases`、`/a2ui`、`/a2ui-cases`、`/agent-lab`、`/kb-qa`、`/chatbot`、`/ai-guide` 八处页面现在共用
`GET /api/catalog`：前两页是 chips / 案例 / 场景脚本，后四页是知识点、回答规则、文档清单与展示文本。
内容源统一放在 `backend/data/aiContent/`：

| 模块 | 内容 | 下发 scope |
| --- | --- | --- |
| `agentLabData.js` + `agentAnswerRules.js` | 22 知识点 / 6 框架 / 5 提示词 / 流式矩阵 / 回答规则 | `agent-lab` |
| `kbQaData.js` + `kbMockContent.js` | 32 知识点 / 帧协议 / 3 份设备手册 / 4 条回答脚本 | `kb-qa` |
| `chatBotContent.js` | 接入示例与帧协议说明 | `chatbot` |
| `aiGuide.js` + `lexiang.js` | 11 份本地归档文档清单 + 5 份乐享知识库条目 | `ai-guide` / `lexiang` |

前端 `frontend/client/catalogAnswer.js` 只是规则执行器（`new RegExp(rule.pattern, rule.flags)`），
`KnowledgeQA` 的模拟后端只做「服务端下发的脚本 → SSE 字节」的通用传输，不再内置文档。
页面侧旧文件 `agentData.js` / `agentAnswers.js` / `kbData.js` / `chatbotConsts.js` 已删除。

---

## 增量补记（2026-12-04）

- **<mark>12/03</mark> · Vue 侧协议页**：Vue 子应用新增 <mark>`/ai/ag-ui`、`/ai/ag-ui-cases`、`/ai/a2ui`、`/ai/a2ui-cases` 四页</mark>（`/ai/chat` 为旧入口别名）。Vue 端只照搬分层思想，<mark>协议层用组合式函数重写、数据本地内置</mark>，**不接** React 的 `GET /api/catalog`。
- **<mark>12/04</mark> · 聊天体验升级**：<mark>`/ag-ui`、`/a2ui` 文档区末尾新增共享 `UpgradeTab`</mark>；<mark>A2UI 案例对话补上流式吸底自动跟随</mark>；<mark>推荐问三池轮换按 id 去重</mark>，均属前端视图层改动，未动分层边界。
- 本文分层正文未改，仅记录增量；完整六项能力见 `docs/CHATBOT-FEATURES-REUSE.md`。
