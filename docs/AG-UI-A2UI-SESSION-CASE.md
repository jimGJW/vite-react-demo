# AG-UI / A2UI 会话全链路案例（从进页面到刷新续接）

> **这份文档解决什么**：把「进页面拿内容 → 提问调接口 → 展示内容 → 刷新沿用原 id → 原 id 失效换新」
> 这一整条链路的**每一步**写清楚 —— 发出的请求、回来的响应、代码在哪个文件哪个函数、
> 页面出现什么、控制台打印什么。
> 后续开发要接后端、要排查「上下文断了 / 界面空了 / 刷新后换了个人」，**照着这份文档抄与对齐**，
> 不用再靠口头对齐。
>
> 文档里的报文全部是**实跑抓下来的真数据**（mock 后端 + 注入式 fetch，脚本已跑通并删除），
> 不是手写编的示例。id 形如 `thr_pc6mb01`（随机串 + 序号），每次跑都会变，**字段与结构是固定的**。

---

## 〇、怎么用这份文档（沟通约定）

| 你要做的事 | 翻哪节 | 怎么和对方说 |
| --- | --- | --- |
| 接一个新后端 | §六 | 「按 §六 的四步换，接口名/字段名照 §三 的报文抄」 |
| 查「上下文没串上」 | §五 症状表 | 「症状是 xxx，对应 §五 第 n 行」 |
| 搞不清某个 id 谁给的 | §一 + §四 | 「§四 那张表查得到每个 id 的来源与生命周期」 |
| review 一段新代码 | §二 时间线 | 「这段代码属于 T2，约定是：请求里 runId/surfaceId 留空」 |
| 演示给别人看 | §三 | 「按 T0→T6 念，每步的报文都在」 |

**三条贯穿全文的硬约定**（违反即视为 bug）：

1. **id 只能来自后端**：`threadId` / `runId` / `surfaceId` 三个 id，前端请求里要么不带、要么原样带回服务端给的，
   **不许自己造**（不许出现 `thr_chat`、`run_${n}`、`chat_${n}` 这类字面量）。
2. **服务端说了算**：响应里回传的 id 是权威值；本地那份和服务端不一致，**以服务端为准**（换成新的）。
3. **前端只做三件事**：向后端**要** id、把 id **原样带回**、把回传的 id **收下**。其余一概不管。

---

## 一、参与者与三个标识符

### 1.1 三个 id 各是什么

| id | 粒度 | 一次会话里会变几次 | 谁分配 | 前端怎么用 |
| --- | --- | --- | --- | --- |
| `threadId` | 一段**对话**（跨多轮） | 整段对话里**不变**；失效了才换 | 服务端 | 每轮请求都带着它回来 |
| `runId` | 一次**运行**（一轮问答） | **每轮都换新** | 服务端 | 请求里留空，服务端回传 |
| `surfaceId` | 一个**界面单元**（一块 A2UI 渲染区） | 每块界面换新；**续跑时沿用同一个** | 服务端 | 续跑时必须带回同一个 |

### 1.2 归属域 scope：这是本轮新增的一条

`scope` 决定「这段对话属于哪个页面」：`'agui'`（AG-UI 演示页）/ `'a2ui'`（A2UI 演示页）。

- 申请会话时带上 `scope` → 服务端记下这段会话的归属域；
- 复用时**归属域必须对得上**：拿 A2UI 页的会话 id 去 AG-UI 页续用，服务端**当场换新**（`created: true`）；
- 前端本地存储也**按 scope 分键**：`agent-ui-thread-id:agui` 与 `agent-ui-thread-id:a2ui` 各存各的，
  两个页面不会互相覆盖。

> 真实产品里对应的是「这段会话属于哪个应用 / 哪个助手 / 哪个用户入口」。

---

## 二、时间线总览

以 **AG-UI 演示页**为主线（读者先看 AG-UI，再看 §3.7 的 A2UI 差异）：

| 步 | 用户在做什么 | 前端做了什么 | 发出的请求 | 服务端回什么 | id 怎么变 |
| --- | --- | --- | --- | --- | --- |
| **T0** | 打开页面 | 拉「静态内容」：案例、意图、端点清单 | `GET mock://catalog` | 目录 + 24 个端点 + 4 个业务域 | 无 id |
| **T1** | 还在看页面 | 挂载即申请一段会话 | `POST mock://agent/session` | `threadId`（新建） | **threadId 诞生** |
| **T2** | 问了一句 | 带着 threadId 提问 | `POST mock://agent/run` | 帧表 / 界面消息 + 三个 id | runId、surfaceId 诞生 |
| **T3** | 看回答 | 把协议帧归约成界面 | —（纯前端） | — | id 不变 |
| **T4** | 又问一句 | 同一个 threadId 再问 | `POST mock://agent/run` | 新一轮 | threadId 不变，**runId/surfaceId 换新** |
| **T5** | 刷新页面 | 拿本地存的 id 去「续用」 | `POST mock://agent/session` | `created: false`（复用） | threadId **不变** |
| **T6** | 刷新后再问 | 服务端发现 id 不认 | `POST mock://agent/run` | 换新的 threadId | threadId **换新**，前端自动收下 |
| **T7** | 点「确认」 | 决策送回服务端 | `POST mock://agent/run`（output=resume） | 增量帧 / 增量数据 | surfaceId **沿用**，runId 换新 |
| **T8** | 换到 A2UI 页 | 另一个 scope，重新申请 | `POST mock://agent/session` | 新 threadId | 与 AG-UI 页**互不相干** |

---

## 三、逐步详解

> 每步统一四段：**① 用户看到什么 → ② 前端做了什么（代码位置）→ ③ 请求/响应真报文 → ④ 控制台输出**。

### T0 · 进页面：先拿「静态内容」

**① 用户看到什么**
页面左侧的「场景 / 意图 / 端点」清单、示例问题按钮 —— 这些都是**不进对话就能看到**的内容。

**② 前端做了什么**

| 位置 | 职责 |
| --- | --- |
| `src/pages/AguiDemo/index.jsx` → `useCatalog()` | 页面挂载即拉目录 |
| `src/features/agent-ui/frontend/hooks/useCatalog.js` | 持有目录 state，提供 `catalog` |
| `src/features/agent-ui/frontend/client/catalogClient.js` | `GET mock://catalog` |
| `src/features/agent-ui/backend/transport/server.js` → `case 'catalog'` | 组装目录响应 |

**③ 真报文**

```http
GET mock://catalog
```

```json
{
  "stamp": "…",
  "catalogs": {
    "agui": {
      "scope": "agui",
      "intentExamples": ["上月各渠道营收怎么样？", "最近 7 天新增用户趋势", "…"],
      "generalExamples": ["怎么规划一次跨部门团建", "…"],
      "scenarios": [ /* 5 个协议示例场景：id / endpoint / userText / frames */ ],
      "workCases": [ /* 实战案例清单 */ ],
      "sseExample": "…", "jsonlExample": "…", "datasetExample": "…"
    },
    "a2ui": { "scope": "a2ui", "…同上…" }
  },
  "intents": [ /* 7 个意图 */ ],
  "skills": [ /* 6 项能力 */ ],
  "endpoints": [ /* 24 个端点 */ ],
  "domains": [
    { "id": "refund",  "zh": "售后退款", "dataset": "refunds",  "intent": "refund",  "caseId": "case-refund",  "caseIdA2ui": "case-risk",    "endpoint": "/api/ops/refunds" },
    { "id": "release", "zh": "发布检查", "dataset": "release", "intent": "release", "caseId": "case-release", "caseIdA2ui": "case-schedule", "endpoint": "/api/ops/release" },
    { "id": "schedule","zh": "值班排班", "dataset": "schedule","intent": null,       "caseId": null,          "caseIdA2ui": "case-schedule", "endpoint": "/api/ops/schedule" },
    { "id": "risk",    "zh": "风控预警", "dataset": "risk",    "intent": null,       "caseId": null,          "caseIdA2ui": "case-risk",    "endpoint": "/api/ops/risk" }
  ]
}
```

**④ 控制台**：`GET mock://catalog` 的返回直接进 state，**控制台无特别打印**（静态内容不算链路节点）。

> **要点**：T0 拿的全是**目录类内容**，里面**一个 id 都没有** —— 这就是「哪些必须留在前端」的答案：
> 目录与示例属于「页面初始内容」，会话 id 属于「会话状态」，两者不能混。

---

### T1 · 挂载即申请一段会话（threadId 从这里来）

**① 用户看到什么**：什么都还没发生 —— 但**控制台已经多了一行**，会话已经准备好了。

**② 前端做了什么**

| 位置 | 职责 |
| --- | --- |
| `frontend/hooks/useAgentThread.js` → `request()` | 挂载即发（`useEffect`），并用 `pendingRef` 去重并发 |
| `frontend/client/sessionClient.js` → `open()` | 组装 `{ resume, scope }` 并 POST |
| `backend/transport/server.js` → `case 'session'` | 调 `openSession()`，把 `X-Agent-Thread` 塞进响应头 |
| `backend/agent/session.js` → `openSession()` | 查会话表：认识 → 复用；不认识 → 新建 |

**③ 真报文**

```http
POST mock://agent/session
Content-Type: application/json

{ "resume": null, "scope": "agui" }
```

```http
HTTP/1.1 200 OK
Content-Type: application/json; charset=utf-8
X-Agent-Thread: thr_pc6mb01
```

```json
{
  "ok": true,
  "threadId": "thr_pc6mb01",
  "createdAt": "2026-11-16T06:11:33.432Z",
  "scope": "agui",
  "turns": 0,
  "expiresIn": 1800000,
  "created": true
}
```

**字段逐个解释**

| 字段 | 谁产生 | 含义 |
| --- | --- | --- |
| `threadId` | 服务端 | 这段对话的身份，前端此后每轮都带着它 |
| `created` | 服务端 | `true` = 新建的；`false` = 复用了你带来的那个（见 T5） |
| `scope` | 服务端 | 这段对话的归属域（**服务端记的，不是前端说的**） |
| `turns` | 服务端 | 已经聊了几轮（每次确认会话 +1） |
| `expiresIn` | 服务端 | 剩余有效期毫秒数（1800000 = 30 分钟） |

> **为什么要同时放 body 和响应头？**
> body 方便 JSON 解析；响应头方便**流式响应**（AG-UI 的 SSE / A2UI 的 NDJSON 没有「信封」这一层，
> 只能靠响应头带 id）。前端两处都认（`sessionClient.open()`：先读 `payload.threadId`，回退 `X-Agent-Thread`）。

**④ 控制台**

```
⓪ [前端·申请会话] POST mock://agent/session —— threadId 由后端下发，前端只负责要
   ⓪↩ 会话已下发：后端返回 threadId（前端不自己造，原样收下）
```

后端侧：

```
后端·会话申请：新建会话 threadId=thr_pc6mb01
```

**⑤ 前端收下之后**

`useAgentThread.adopt()` 做三件事：
把 id 写进 `threadRef`（供事件回调读）→ 写进 `localStorage['agent-ui-thread-id:agui']`（刷新后能续）
→ 更新 state（页面上的「会话：thr_pc6mb01」标签会亮）。

> **注意**：这一段里前端**一个 id 都没造**。服务端说 `thr_pc6mb01`，前端就存 `thr_pc6mb01`。

---

### T2 · 提问：调用接口获取内容

**① 用户看到什么**：输入框里打「这张差旅报销超标了，帮我提交」，回车。

**② 前端做了什么**

| 位置 | 职责 |
| --- | --- |
| `src/pages/AguiDemo/ChatPanel.jsx` → `ask()` | 取输入、置 `pending` |
| `frontend/hooks/useAgUiChat.js` → `ask()` | `ensureThread()` 确认手里有 id → `createDefaultTurnClient().ask({...})` |
| `frontend/client/turnClient.js` → `ask()` | 组装 body：`{ input, scope, threadId, runId: '', surfaceId: '', output: 'turn' }` |
| `backend/transport/server.js` → `case 'agent'` | 调 `runAgent()`，按 `output` 决定编码成哪种协议 |
| `backend/agent/index.js` → `runAgent()` | 确认会话 → 分配 runId/surfaceId → 三层路由 → 出内容 |

**③ 真报文**

```http
POST mock://agent/run
Content-Type: application/json

{
  "input": "这张差旅报销超标了，帮我提交",
  "scope": "agui",
  "threadId": "thr_pc6mb01",
  "runId": "",
  "surfaceId": "",
  "output": "turn"
}
```

> ⚠️ **`runId: ""` 与 `surfaceId: ""` 是刻意的**：留空 = 「你来分配」。
> 前端填一个 `run_1` 反而是自造（守卫 `agent-boundary.test.mjs` 会红）。

```json
{
  "ok": true,
  "answer": { "intent": { "…": "…" }, "caseId": "case-expense", "caseGroup": "…", "endpoint": "…" },
  "frames": [
    { "at": 0,    "event": { "type": "RUN_STARTED", "threadId": "thr_pc6mb01", "runId": "run_1" } },
    { "at": 96,   "event": { "type": "STEP_STARTED", "stepName": "读取票据" } },
    { "at": 192,  "event": { "type": "TOOL_CALL_START", "toolCallId": "call_e1", "toolCallName": "ocr_receipt" } },
    "… 共 31 帧 …",
    { "at": 2304, "event": { "type": "CUSTOM", "name": "hitl.interrupt", "value": {
        "prompt": "本次报销合计 ¥2,860，其中超标 ¥180 需个人承担，是否提交？",
        "approveLabel": "确认并提交", "rejectLabel": "退回修改" } } }
  ],
  "hitl": true,
  "caseId": "case-expense",
  "layer": "case",
  "threadId": "thr_pc6mb01",
  "runId": "run_1",
  "surfaceId": "chat_1",
  "scope": "agui"
}
```

**响应的两层结构**

| 层 | 是什么 | 前端怎么用 |
| --- | --- | --- |
| `answer` | 后端算出来的**结论**（意图、命中的案例、走的端点） | 页面顶部的「命中哪条路由」标签 |
| `frames` | **AG-UI 事件流**（31 帧，带相对时间 `at`） | 回放器逐帧消费，渲染成过程动画 |
| `threadId`/`runId`/`surfaceId`/`scope` | 服务端分配的 id + 归属域 | 前端**收下**（`adoptThread`），下次请求带回去 |

**④ 控制台**

```
③ [前端·组装请求体] POST mock://agent/run（真实请求体如下，只含 input+会话标识，不含业务数据，FE-01）
③↘ [前端·真正发起 POST] await doFetch(mock://agent/run, { method:'POST', body:JSON })
⑤ [后端 Agent] runAgent() 开始，scope=agui（三层路由：案例 → 意图 → 基础应答）
   ⑤⓪ 会话确认：threadId=thr_pc6mb01（复用客户端带来的会话）· runId=run_1
   ⑤-① 命中「实战案例」层（预录脚本直接下发，不现场算）：caseId=case-expense
      ↳ 后端真实产出（实战案例层）：…
后端·编码协议：runAgent 已产出回合（下面就是后端真实产出的数据，按 output=turn 序列化出去）
```

---

### T3 · 展示：内容怎么变成界面

这一步**不发请求**，纯前端归约，但它是「接口返回」到「用户看见」之间唯一的一段，容易被误判成后端的事。

**AG-UI 侧**

| 位置 | 职责 |
| --- | --- |
| `frontend/protocol/aguiEvents.js` → `applyAgUiEvent()` | 把一帧事件归约成 run 状态（步骤、工具调用、文字、进度） |
| `frontend/hooks/useFramePlayback.js` | 按 `at` 时间轴逐帧回放 |
| `frontend/views/*`（`ArtifactView` / `DataView` / `ChartView` …） | 只吃 props 画界面 |

**A2UI 侧**

| 位置 | 职责 |
| --- | --- |
| `frontend/protocol/a2uiMessages.js` → `applyA2uiMessage()` | 把一条界面消息归约成 surface 树 + 数据模型 |
| `frontend/protocol/a2uiCatalog.js` | 20 种原语的白名单（props 也在渲染前裁一遍） |
| `frontend/views/A2uiSurface.jsx` | 按组件树渲染 |

> **两条铁律**（写在这里是因为「展示」最容易被写成前端业务）：
> 1. 视图层**不许**发请求、不许 import client/hooks/shared 状态（守卫 `agent-boundary.test.mjs` 钉死）；
> 2. 组件**不存值** —— 所有数据来自 `dataModelUpdate` 的数据模型，组件只声明结构。

---

### T4 · 追问：同一段对话，runId 换新

**② 前端做了什么**：和 T2 完全一样，只是 `threadId` 用手里那个。

**③ 真报文**（第二次 `POST mock://agent/run`）

```json
{ "threadId": "thr_pc6mb01", "runId": "run_2", "surfaceId": "chat_2", "caseId": null, "layer": "general" }
```

**id 怎么变**

| id | T2 → T4 | 原因 |
| --- | --- | --- |
| `threadId` | `thr_pc6mb01` → `thr_pc6mb01`（**不变**） | 同一段对话，靠它串上下文 |
| `runId` | `run_1` → `run_2`（换新） | 每一轮是一次新的运行 |
| `surfaceId` | `chat_1` → `chat_2`（换新） | 每个界面单元独立，互不干扰 |

> **这就是「多轮靠 threadId 串联」的实际含义**：不是 threadId 一直变，
> 而是**只有 threadId 一直不变**，runId / surfaceId 每轮都换。

---

### T5 · 刷新页面：默认沿用原来的 id（还有效）

**① 用户看到什么**：F5 刷新，页面回到初始状态；再问一句时，**接着上次那段对话**。

**② 前端做了什么**

| 位置 | 职责 |
| --- | --- |
| `frontend/hooks/useAgentThread.js` → `readStored(scope)` | 从 `localStorage['agent-ui-thread-id:agui']` 读出上次的 id |
| `frontend/client/sessionClient.js` → `open({ resume })` | 把这个 id 放进请求体的 `resume` 字段 |

**③ 真报文**

```http
POST mock://agent/session

{ "resume": "thr_pc6mb01", "scope": "agui" }
```

```json
{
  "ok": true,
  "threadId": "thr_pc6mb01",
  "createdAt": "2026-11-16T06:11:33.432Z",
  "scope": "agui",
  "turns": 2,
  "expiresIn": 1800000,
  "created": false
}
```

> **`created: false` = 服务端认得这个 id，续用了。**
> `turns: 2` 说明服务端记得这段对话已经聊过两轮。

**④ 控制台**

```
⓪ [前端·申请会话] POST mock://agent/session —— threadId 由后端下发，前端只负责要
后端·会话申请：复用会话 threadId=thr_pc6mb01
   ⓪↩ 会话已下发：后端返回 threadId（前端不自己造，原样收下）
```

> **注意**：本地那份 id 只是**「我想续这段」的请求**，不是权威。
> 服务端认不认，由服务端说了算 —— 这就是为什么刷新后 id 有可能变。

---

### T6 · 原 id 失效：服务端换新的

**什么时候会失效**：会话超过 TTL（30 分钟）、服务端重启（本仓库的 mock 会话表在内存里，刷新即重建）、
用户清了 localStorage、或者拿着别人的 id 来续。

**② 前端做了什么**：**前端什么也不用做** —— 它照样把本地那个旧 id 带过去，**服务端回什么就收什么**。

**③ 真报文**（同样的请求，服务端不认）

```http
POST mock://agent/session

{ "resume": "thr_pc6mb01", "scope": "agui" }
```

```json
{
  "ok": true,
  "threadId": "thr_sdgls01",
  "createdAt": "2026-11-16T06:11:42.224Z",
  "scope": "agui",
  "turns": 0,
  "expiresIn": 1800000,
  "created": true
}
```

> **`created: true` + **换了新 id** = 服务端不认旧的那个，发了一个新的。
> 前端 `adoptThread()` 收到后：更新内存 + **覆盖 localStorage**（旧的作废）。
> 下一轮请求带的就变成新 id 了。

**④ 控制台**

```
后端·会话申请：新建会话 threadId=thr_sdgls01（客户端带来的 id 已失效，重新下发）
```

**⑤ 用户视角**：刷新后**对话从零开始**（因为服务端确实不记得了），但**页面不会报错、不会白屏** ——
这就是「服务端是权威」带来的正确行为：前端不假装记得，服务端不假装记得，页面就如实呈现「重新开始」。

---

### T7 · 人工确认（HITL）：按钮决策回到服务端

**① 用户看到什么**：AG-UI 页的帧流停在 `hitl.interrupt`，页面出现「确认并提交 / 退回修改」两个按钮；
A2UI 页则在界面卡片里出现两个按钮。

**② 前端做了什么**

| 位置 | 职责 |
| --- | --- |
| `src/pages/AguiDemo/ChatPanel.jsx` → 按钮 onClick | 调 `resolve(turnId, 'approve' \| 'reject')` |
| `frontend/hooks/useAgUiChat.js` → `resolve()` | `ensureThread()` → `createDefaultTurnClient().resume({ caseId, decision, scope, threadId, surfaceId })` |
| `backend/agent/index.js` → `resumeAgent()` | 按 `caseId + decision` 取出续跑剧本 |
| `backend/agent/workCaseChat.js` → `continueAguiCaseTurn` / `continueA2uiCase` | 产出增量 |

**③A 真报文**（AG-UI 续跑）

```http
POST mock://agent/run

{
  "caseId": "case-expense",
  "decision": "approve",
  "output": "resume",
  "scope": "agui",
  "threadId": "thr_otp4103",
  "surfaceId": "chat_2"
}
```

```json
{
  "ok": true,
  "frames": [
    { "at": 0, "event": { "type": "RUN_STARTED", "threadId": "thr_otp4103", "runId": "run_3" } },
    "… 共 16 帧 …",
    { "at": 1224, "event": { "type": "RUN_FINISHED", "threadId": "thr_otp4103", "runId": "run_3" } }
  ],
  "messages": [],
  "threadId": "thr_otp4103",
  "runId": "run_3",
  "surfaceId": "chat_2",
  "scope": "agui"
}
```

**③B 真报文**（A2UI 续跑 —— 只补数据，组件一个都不重发）

```http
POST mock://agent/run

{
  "caseId": "case-approval",
  "decision": "approve",
  "output": "resume",
  "scope": "a2ui",
  "threadId": "thr_1p8w602",
  "surfaceId": "chat_1"
}
```

```json
{
  "ok": true,
  "frames": [],
  "messages": [
    { "note": "通过：只补数据（状态 + 下一节点），组件一个都不用重发",
      "msg": { "dataModelUpdate": { "surfaceId": "chat_1", "contents": [
        { "key": "req", "valueMap": [
          { "key": "level", "valueString": "已通过 · 待财务复核" },
          { "key": "reason", "valueString": "**审批结果**：已通过（张敏 · 11-12 16:41）\n\n已推送财务复核与 PO 创建，预计 30 分钟内出采购单。" }
        ]}]}}}
  ],
  "threadId": "thr_1p8w602",
  "runId": "run_2",
  "surfaceId": "chat_1",
  "scope": "a2ui"
}
```

**id 怎么变**（这一步是三个 id 策略差异最明显的地方）

| id | 续跑时 | 原因 |
| --- | --- | --- |
| `threadId` | 不变 | 同一段对话 |
| `runId` | `run_1` → `run_2`（换新） | 续跑是**新一轮运行** |
| `surfaceId` | `chat_1` → `chat_1`（**沿用**） | 增量消息必须回到**同一块界面**，换了就挂到不存在的 surface 上被静默丢弃 |

---

### T8 · 换到 A2UI 页：另一个 scope，互不相干

**③ 真报文**

```http
POST mock://agent/session

{ "resume": null, "scope": "a2ui" }
```

```json
{ "ok": true, "threadId": "thr_1p8w602", "scope": "a2ui", "turns": 0, "expiresIn": 1800000, "created": true }
```

**A2UI 提问的响应结构**（和 AG-UI 完全不同：给的是**界面消息**不是帧表）

```json
{
  "ok": true,
  "messages": [
    { "note": "建 surface：审批面板的关键是「决策依据」，不是把表单再显示一遍",
      "msg": { "beginRendering": { "surfaceId": "chat_1", "root": "root" } } },
    { "note": "结构：标题 + 金额卡 + 比价表 + 预算占用 + 动作区",
      "msg": { "surfaceUpdate": { "surfaceId": "chat_1", "components": [ "…组件树…" ] } } },
    { "note": "数据：金额、比价、预算占用三块一起给 —— 审批人一屏看完就能决策",
      "msg": { "dataModelUpdate": { "surfaceId": "chat_1", "contents": [ "…数据模型…" ] } } }
  ],
  "caseId": "case-approval",
  "layer": "case",
  "threadId": "thr_1p8w602",
  "runId": "run_1",
  "surfaceId": "chat_1",
  "scope": "a2ui"
}
```

**A2UI 三条消息的分工**（协议层，不是本仓库自创）

| 消息 | 作用 | 类比 |
| --- | --- | --- |
| `beginRendering` | 开一块渲染区，给出 `surfaceId` 与根组件 id | 「这里是一块屏幕」 |
| `surfaceUpdate` | 放组件树（结构） | 「屏幕上摆哪些东西」 |
| `dataModelUpdate` | 放数据模型（值） | 「这些东西分别是什么值」 |

> **A2UI 与 AG-UI 的 id 差别**：AG-UI 的核心是 `threadId + runId`；
> A2UI 多一个 `surfaceId` —— 它决定「这条界面消息挂到哪块屏幕上」。

---

### T9 · 跨页续用：一律不串

拿 A2UI 页的会话 id 去 AG-UI 页续用：

```http
POST mock://agent/session

{ "resume": "thr_1p8w602", "scope": "agui" }
```

```json
{ "ok": true, "threadId": "thr_zgq3904", "scope": "agui", "turns": 0, "expiresIn": 1800000, "created": true }
```

服务端**不认**（归属域不符）→ 当场换新（`created: true`）。
推理路径同样如此：带着别域的会话 id 发一轮，服务端换新并回传权威 id。

**两道防线**：

1. **前端**：`localStorage` 按 scope 分键，两个页各存各的；
2. **后端**：复用时校验归属域，对不上就换新。

> 只做前端那道会被「手工改 localStorage / 直接调接口」绕过；
> 只做后端那道，用户会看到「两个页面互相把对方的会话顶掉」。**两道都要有。**

---

### T10 · 会话列表：侧栏那份「历史记录」从哪来

案例页左边那条会话栏（新建 / 切换 / 重命名 / 删除 / 查看完整记录），
数据全部来自**服务端的会话中心接口**，前端不自己攒。

**③ 真报文**

```http
POST mock://agent/sessions

{ "action": "list", "scope": "agui" }
```

```json
{
  "ok": true,
  "scope": "agui",
  "sessions": [
    {
      "threadId": "thr_pc6mb01",
      "title": "上月各渠道营收怎么样？",
      "scope": "agui",
      "createdAt": "2026-11-25T06:11:33.432Z",
      "updatedAt": "2026-11-25T06:12:10.118Z",
      "turns": 2,
      "messageCount": 2,
      "preview": "那上个月呢"
    }
  ]
}
```

**④ 字段逐个解释**

| 字段 | 谁产生 | 含义 |
| --- | --- | --- |
| `threadId` | 服务端 | 这段对话的身份；点它切换时前端**原样带回**，不自己改 |
| `title` | 服务端 | 会话标题，由**首句用户输入**推导（真项目是 LLM 摘要） |
| `turns` / `messageCount` | 服务端 | 确认过几轮 / 记了几条历史 |
| `preview` | 服务端 | 最近一句的截断预览，侧栏副标题用 |

**⑤ 落盘**：会话记录写进 `sessionStore.js`（localStorage，键名按 scope 分开）。
所以**刷新页面后历史还在** —— 这与 §T5「刷新沿用原 id」是同一套存储带来的结果。

> 真实项目里这一步是「写 DB / Redis」，本仓库用 localStorage 模拟。
> 存储层单独一个文件（`backend/agent/sessionStore.js`），换存储只动它。

---

### T11 · 切换会话：换 id + 清界面

点侧栏里某段历史会话，前端做两件事：

1. `switchThread(threadId)` —— 把这个**服务端给的 id** 记下来（存进 localStorage 的对应键）；
2. 清掉当前界面上的轮次 —— 旧对话属于旧会话，不该留在新会话上方。

**② 前端做了什么**

| 位置 | 职责 |
| --- | --- |
| `frontend/hooks/useAgentThread.js` → `switchThread()` | 记下 id + 写本地存储（不自己造 id） |
| `frontend/hooks/useAgUiChat.js` → `switchThread()` | 清空 turns / activeId / 播放状态 |
| `frontend/hooks/useConversations.js` | 切完刷新一次列表（标题、预览、轮数都变了） |

**③ 切回旧会话后继续问怎么办**

下一轮请求照常带着那个 `threadId` 回去，服务端从会话表里取回它的历史 ——
**上下文自然就接上了**，不需要前端传任何历史内容。

---

### T12 · 上下文继承：追问接回上一轮

真产品里「那上个月呢」能答出上月数据，是因为把历史消息一起发给了模型。
本仓库没有真模型，用一条等价规则演出来：**指代式追问 → 沿用上一轮的意图**。

**② 前端做了什么**：什么都不做。追问就是一句普通输入，照常 POST 过去。

**③ 真报文**（第二轮）

```http
POST mock://agent/run

{ "input": "那上个月呢", "scope": "agui", "threadId": "thr_pc6mb01", "output": "turn" }
```

**④ 服务端怎么判的**（`backend/agent/context.js` → `detectFollowUp`）

| 判据 | 说明 |
| --- | --- |
| 有历史 | 找**最近一轮有明确意图**的记录（只有那种轮次才谈得上承接） |
| 本轮没直命中 | 本轮自己能命中某意图 → 用自己的，不继承 |
| 短句 | 超过 14 字 → 当新问题处理 |
| 带指代标记 | 「它 / 这个 / 那个 / 上个月 / 再 / 换成…」等 |

三条边界缺一不可：否则「退款率是多少」会被误当成对营收的追问。

**⑤ 命中后的产物**

```json
{
  "intent": { "id": "revenue", "zh": "渠道营收", "carriedFrom": "上月各渠道营收怎么样？" },
  "context": { "followUp": true, "carryIntentId": "revenue", "prevQuestion": "上月各渠道营收怎么样？" }
}
```

前端据此在对话区画一个「承接 · 渠道营收」的提示条，并回显上一轮的问句。

> **为什么判定放在后端**：「什么算追问」「该沿用哪个意图」是业务判断。
> 放前端等于让客户端决定路由，绕过后端校验；换模型时也没法统一调整。

---

### T13 · 聊天产品化：界面怎么像「真项目」

会话能力齐了，界面也得像 —— 否则点开还是「一屏 Tag 的演示面板」，不像能上线的项目。
这一节说的是 **11/25 UI 改造 + 11/26 WorkBuddy 风格收敛**之后的界面结构与取舍。

**① 骨架：四段式聊天窗口**

```
┌──────────────┬────────────────────────────────────────────┐
│ 会话侧栏      │ 头部：会话名 / 轮次数 / 状态 / 操作           │
│  历史对话 (N) ├────────────────────────────────────────────┤
│  [+ 新建对话] │                                            │
│  [🔍 搜索会话] │  消息区（唯一可滚动的地方）                  │
│  ── 今天 ──   │    [用户气泡]                               │
│   · 问数分析  │    [助手气泡]                               │
│  ── 昨天 ──   │      └ 工具调用 / 人工确认 / 产物（内嵌卡）    │
│   · ...       │                                            │
│              ├────────────────────────────────────────────┤
│              │ 输入区：多行输入 + 圆形发送键 + 快捷键提示      │
└──────────────┴────────────────────────────────────────────┘
```

四个通用件放在 `frontend/views/chat/`，两个案例页共用：

| 文件 | 职责 | 为什么值得单独抽 |
| --- | --- | --- |
| `ChatShell.jsx` | 窗口外壳：头 / 消息区 / 输入区 | 两页的「壳」完全一样，差的是中间内容 |
| `ChatBubble.jsx` | 消息气泡（用户 / 助手两种形态） | 对话感靠「对齐 + 底色 + 圆角 + 轻量操作」建立 |
| `ChatComposer.jsx` | 底部输入区 | Enter / Shift+Enter 这类细节最容易两边写歪 |
| `ChatSuggestions.jsx` | 空状态引导卡 | 示例问题不该占着主交互位 |

**② 六处关键改动与理由**

| 改动 | 之前 | 之后 | 为什么 |
| --- | --- | --- | --- |
| 消息排版 | 「角色名 + 内容」一行到底 | 用户右对齐浅蓝灰圆角块、助手左对齐透明底像正文铺开 | 行式排版读起来像日志；高饱和蓝底和白底卡片都太抢眼 |
| 技术细节 | 工具调用 / HITL 与消息并列 | 收进气泡内部成为「附件」 | 它们是这一轮答复的补充，不是独立消息 |
| 示例问题 | 一屏几十个彩色 Tag 铺在输入框上方 | 收进浅底引导卡，且**只在空状态出现** | 视觉噪音盖过主交互位；有对话后让位给消息流 |
| 调试控件 | 端点选择器 + console 开关占着标题栏 | 收进「开发者选项」Popover | 那是给开发者看的开关，不该抢产品位 |
| 侧栏 | 只有「新建对话」+ 一列条目 | 补标题栏 + 会话数 + 搜索框 + 时间分组 | 真实产品的会话栏就长这样 |
| A2UI 形态 | 只有「当前轮」一块 surface，历史退化成一行标签 | 每轮各自归约成独立 store，消息流里能一路翻看 | 每次提问都是一个独立界面单元，本就该并列 |

**③ 时间语义为什么在后端**

侧栏要按「今天 / 昨天 / 更早」分组，标签要显示 `14:32`。
这两件事由 `backend/agent/session.js` 的 `describeSessionTime` 算好，随会话列表一起下发：

```json
{
  "threadId": "thr_pc6mb01",
  "title": "上月各渠道营收怎么样？",
  "bucket": "today",
  "timeLabel": "14:32"
}
```

> **为什么不让前端算**：「今天」的边界取决于**服务端所在时区** —— 用户在洛杉矶、服务端在 UTC，
> 前端算出来的「今天」和服务端记的不是一天。真实项目里这个判定也在服务端。
> 另外前端渲染期调 `Date.now()` 会踩 react-hooks v7 的纯度规则。

**④ 守卫**：`tests/unit/agent-chat-ui.test.mjs` 24 项钉死
骨架四段都在 / 气泡两种形态都有 / Enter 发送 Shift+Enter 换行 / 示例只在空状态 /
调试控件只在开发者面板 / 侧栏三件套 / 时间字段由后端下发 / A2UI 多轮并存 / 样式走主题变量 /
用户气泡浅蓝灰、助手去卡片化、操作图标常显 / 正文要点与表格解析。

**⑤ 11/26 收敛：像 WorkBuddy / Trae，而不是像演示面板**

| 细节 | 之前 | 现在 | 为什么 |
| --- | --- | --- | --- |
| 用户提问 | 蓝色实心底 + 白字 + 右侧头像 | 浅蓝灰圆角块 + 深色字、无头像 | 真产品的提问块是"引导视线"，不是"喊口号" |
| 助手答复 | 白底卡片 + 边框 + 阴影 | 透明底、像正文一样铺开，小头像保留 | 回答内容本身就是主角，卡片边框会切成一块块 |
| 复制 / 导出 | antd 文字按钮，悬停才出现 | 22px 图标按钮，常显低对比、悬停变清晰 | 对齐主流助手底部的轻量操作条 |
| 工具结果 | 紫色 `TOOL` 标签 + 原始 JSON | 「数据查询」卡 + 人话摘要；工具名 / 原文收进过程开关 | 协议事件名不是产品文案，用户只关心查到了什么 |
| 长串答复 | `pre-wrap` 一整坨 | `MessageText` 拆成标题 / 要点胶囊 / 键值卡 / 列表 / 表格 | 数据都在，但必须能扫读 |

对应文件：`chat/CopyButton.jsx`（轻量复制）、`chat/MessageText.jsx` + `chat/messageText.js`（结构化正文）、
`chat/ToolResultCard.jsx` + `chat/toolSummary.js`（工具结果卡）。MSIQ 页也共用这套视觉。

---

### T14 · 排障：「新建以后，历史里面没有记录」

这是 11/25 实际踩到的一个 bug，值得单独记一笔 —— 它**不是**「历史功能没做」，
而是「历史功能做了，但查不到自己写进去的东西」。根因有两层。

#### 第一层：整条链路分属两个后端（主因）

一段对话要过**三个**请求，`threadId` 是它们唯一的关联键：

| 请求 | 谁在用它 | 缺了会怎样 |
| --- | --- | --- |
| 申请会话 | 发 `threadId` | 没有会话身份 |
| 推理 | 把这一轮记进会话表 | 历史里没有内容 |
| 列历史 | 按 `threadId` 列出 | 侧栏空着 |

**三个请求必须落在同一个后端**。之前的实现是每个请求各自探测、各自降级，于是：

```
session  → back-AI 在线 → 走 back-AI，发下 thr_abc
run      → back-AI 在线 → 走 back-AI，把这一轮记进 back-AI 的会话表
sessions → back-AI 没实现这个端点（404）→ 降级到项目内 mock
         → mock 的会话表里根本没有 thr_abc → 历史列表永远是空的
```

真后端与项目内 mock 是**两套独立的会话表**，按 `threadId` 对不上，
所以新建的对话在历史里查不到 —— 症状正是「新建以后，历史里面没有记录」。

> **为什么「health 200 就走真后端」是错的**：`/health` 只说明服务活着，
> 不说明它实现了会话中心。back-AI 早期只有 `session` 与 `run`，没有 `sessions` 列表 ——
> 让链路走它，历史必然查不到。**11/26 已补 `POST /api/agent/sessions`**，
> 现在是合格的会话中心，链路自动切真后端。

**改法**（`frontend/client/backendStatus.js`）：把决策从「每个请求各自探测」改成
**「整条链路一起决定」** ——

```
probeAgentChain()
  ├─ 真后端不在线            → 三项全走项目内 mock
  ├─ 在线但列不出会话（404） → 三项全走项目内 mock   ← 当前 back-AI 走这条
  └─ 在线且能列出会话        → 三项全走真后端
```

「能不能列出会话」的判据是**真的返回会话数组**（`Array.isArray(data.sessions)`），
不是随便一个 200 —— 有的后端把列表挂在别的路径上，但只要能列出来本链路就能用。

同时**删掉**了 `sessionClient.send()` 里的「单请求降级」。它看似稳妥，
实际正是制造这种错配的元凶：端点从一开始就该是自洽的，不需要事后补救。

#### 第二层：列表没跟着对话走

会话的**标题与轮次数都是服务端算的**（首句推导标题、每轮记一条历史）。
一轮问答结束后，服务端的会话表已经变了，前端的列表却还是旧的 ——
侧栏那条会一直停在「新对话 / 0 轮」，看起来也像「没记录」。

**改法**：
- `useAgUiChat.ask()` 增加 `onSettled` 回调 —— 本轮落定（成功或失败）就调一次；
- `useConversations` 增加 `markDirty()` —— 重新拉一次列表（数据仍来自服务端接口）；
- `useAgUiChat.reset()` 改为返回 Promise —— **新建对话要等后端真发下 id 再刷列表**，
  否则新会话在服务端登记好之前，列表里当然看不到它。

#### 验证

- `tests/unit/agent-conversation-client.test.mjs`：整链同源三种组合 +
  「主端点失败就如实报错，不偷偷降级」+ 「只认真返回会话数组」；
- `tests/unit/agent-conversations.test.mjs`：列表刷新接线（两个页面都接了 `markDirty` /
  `onSettled`，`reset` 返回 Promise）；
- 端到端脚本实测：新建对话 → 问一句 → 历史列表拿到
  `{ title: '上月各渠道营收怎么样？', preview: 同上, messageCount: 1 }`。

---

### T15 · 排障：「查看历史的时候没有保存下记录」

同一批问题里的第三个。它跟 T14 是一对：T14 修的是「查不到」，这个是「本来就没存全」。

#### 现象

点「查看完整记录」，每轮只有**一行摘要**；切回历史会话，消息区几乎是空的 ——
看不出当时到底聊了什么、Agent 答了什么、调了哪些工具。

#### 根因一：每轮只存了第一段摘要

`appendTurn` 记的是 `answer.text[0]` —— 一份答案有 2~4 段正文，只留了第一段。
而且工具调用、产物、生成的界面**一概没存**。

**改法**：会话记录扩成一条完整的轮次快照：

| 字段 | 内容 | 用途 |
| --- | --- | --- |
| `answerText` | 完整正文分段（数组） | 回填气泡的正文 |
| `tool` | `{ name, result }` | 回填「调了哪个工具」卡片 |
| `artifacts` | `[{ kind, id, title }]` | 回填产物清单 |
| `surface` | `{ surfaceId, title, components }` | A2UI 那轮生成的界面摘要 |
| `decision` | HITL 决策名 | 回看时知道当时点了哪个按钮 |

#### 根因二：HITL 续跑整段没进历史

「点确认执行 → Agent 给回执」是这轮对话的一部分，但 `resumeAgent` 从来不记历史。
于是回看时**那一段凭空消失** —— 用户看到的是「我问的那句在，点了确认之后没了」。

**改法**：`resumeAgent` 拆成「内层实现 + 外层包装」，外层统一补记一条
`layer: 'resume'` 的轮次，并把决策名与回执摘要存进去。

> A2UI 的回执是 `dataModelUpdate` / `surfaceUpdate`，文字藏在
> `contents[].valueMap[].valueString` 里 —— 摘要提取要认这个结构，
> 否则记下来的是空字符串。

#### 第三层：切回会话不回填

即便服务端存全了，前端切回会话时也是直接清空消息区。

**改法**：新增 `frontend/views/chat/ChatHistoryTurn.jsx` —— 把服务端存的那一轮
渲染成**和实时对话一样的气泡**（用户问句在右、答复在左、工具/产物/界面作为内嵌卡片，
标「历史记录」字样）。切回时 `loadHistory` 取回并渲染；发新问题时清空回填，让位给新一轮。

#### 顺带修掉一个真 bug

`streamRef` 同时挂在 ChatShell 的 `bodyRef` 和内容层 div 的 `ref` 上 ——
React 会让后挂的覆盖先挂的，于是 `streamRef.current` 指向**不滚动**的内容层，
「跟随到底部」实际从未生效过。守卫现在钉死「内容层不许再挂 ref」。

---

### T16 · 闭环体检：五个断点（这一节讲「商用闭环」到底差在哪）

前面的修复让页面能用了，但用户指出「仍不能形成完美闭环，也没有达到实际商用效果」。
这句批评是对的 —— 而且**不是靠看界面能发现的**，得**拿真实输入跑一遍端到端**。

#### 怎么体检

不点示例、自由输入，拿商用场景里真会说的话去跑，逐环节看输出：

```
「帮我把上周杭州出差的报销单提交一下」   ← 真实业务句
「我们团队要做知识库，帮我规划一下」      ← 开放式请求
「今天天气怎么样」                      ← 闲聊
```

看三件事：**答复有没有内容**、**后续动作贴不贴切**、**挂起与回执通不通**。

#### 五个断点与修法

| # | 断点 | 后果 | 修法 |
| --- | --- | --- | --- |
| 1 | **案例层 `answer.text` 是空的** | 远程轮次与历史回填拿到**空气泡** | `extractCaseText` / `extractCaseTextFromMessages` 把正文聚合进 `answer.text` |
| 2 | **工具结果被误当「过程」收起** | 用户看不到 Agent 查到了什么 | TOOL 归回「关键数据」，显示人话摘要 |
| 3 | **后续动作固定 5 个** | 问天气也给「确认执行」 | `buildFollowups` 按层分化，通用问答**不给动作** |
| 4 | **没有「处理中」状态** | 点发送后是空气泡，像没点上 | `ChatBubble` 加 `typing`，文案从真实事件读 |
| 5 | **结果带不走** | 只能复制纯文本 | 加「导出」按钮，导出 `.md` |

#### 断点 1 详解（最致命，也最隐蔽）

案例的正文原本**只存在于事件流里** —— 一串 `TEXT_MESSAGE_CONTENT` 的 delta 片段：

```
TEXT_MESSAGE_START   messageId=msg_e1
TEXT_MESSAGE_CONTENT delta="6 张票据合计 ¥2,860，其中两项超出杭州标准…"
TEXT_MESSAGE_CONTENT delta="超标部分需要你确认是否自付；确认后我按…"
TEXT_MESSAGE_END
```

而 `buildAguiCaseTurn` 的 `answer` 里**没有 `text` 字段**。于是三处同时拿到空答复：

1. **远程轮次** —— 真后端直接回 `answer`，没有事件流可归约 → 空气泡；
2. **历史回填** —— 服务端 history 存的 `answerText` 来自 `answer.text` → 空记录；
3. 任何按 `answer.text` 取正文的消费方。

本地轮次之所以「看起来正常」，是因为页面从 `turn.run.messages` 取文本，
而那是**前端归约器**从事件流现算出来的 —— 一旦离开前端这层（远程 / 历史），正文就没了。

> 这就是典型的「**演示路径能跑，产品路径跑不通**」：
> 演示走前端归约，商用走后端契约。

#### 断点 3 详解：什么叫「假闭环」

动作按钮摆在那里、点了也有回执，看起来是闭环。但动作与场景不匹配时，
它就是**装死的**：问「今天天气怎么样」，给「确认执行」，点了回一句
「已受理」—— 用户收到的是一句编出来的话。

真实产品的判据是：**动作必须与场景贴切，且点了真的产生有用结果**。
所以通用问答干脆**不给动作** —— 宁可没有，也不要假闭环。

#### 体检脚本（可复现）

```bash
node .tmptest/e2e.mjs
```

输出应包含：答复正文 → 挂起点提示 → 确认后的帧增量 → 历史 2 轮且都有正文。

---

## 四、三个 id 的完整流转表

以本文这条主线为例（AG-UI 页）：

| 步 | threadId | runId | surfaceId | 谁定的 |
| --- | --- | --- | --- | --- |
| T1 申请会话 | `thr_pc6mb01` | — | — | 服务端新建 |
| T2 第一轮 | `thr_pc6mb01` | `run_1` | `chat_1` | 服务端分配 runId/surfaceId |
| T4 追问 | `thr_pc6mb01` | `run_2` | `chat_2` | 同上 |
| T5 刷新（有效） | `thr_pc6mb01` | — | — | 服务端复用 |
| T6 刷新（失效） | `thr_sdgls01` | — | — | **服务端换新**，前端收下 |
| T7 续跑 | 不变 | `run_3` | 沿用 | runId 换新 / surfaceId 沿用 |

**三条策略速记**

| id | 客户端带来时服务端怎么做 | 一句话理由 |
| --- | --- | --- |
| `threadId` | **校验**：认不出（过期/别域/伪造）就换新 | 客户端的值只是「我想续这段」的请求，不是权威 |
| `surfaceId` | **沿用**：认得出就复用 | 续跑的增量消息必须回到同一块界面 |
| `runId` | 一般留空，服务端分配；带来就用 | 带来就用可支持幂等重试 |

---

## 五、症状 → 原因 → 修法（排查对照表）

| 症状 | 最可能的原因 | 在哪查 | 怎么修 |
| --- | --- | --- | --- |
| 每轮 `threadId` 都不变但上下文没串上 | 前端把 id 写死了，请求带的永远是同一个假 id | `frontend/hooks/useAgUiChat.js` 旧版 `const THREAD_ID` | 改成先 `ensureThread()` 再发 |
| 后端换了新 id，前端还在用旧的 | 前端没收下响应里的权威 id | `useAgentThread.adopt()` | 响应里回传的 id 必须覆盖本地那份 |
| A2UI 增量消息没生效（界面没变） | 续跑时换了 `surfaceId` | 续跑请求的 `surfaceId` | 续跑必须带回**同一个** surfaceId |
| 帧里 `runId` 每轮都一样 | 前端自造了 runId | `buildRunRequest()` 默认值 | 留空 `''`，让服务端分配 |
| 刷新后换了个人（上下文断了） | 本地 id 过期 / 服务端重启 | 会话响应 `created` 字段 | **这是正确行为**，不用改；要「续上」就得服务端记住会话 |
| 两个页面互相把会话顶掉 | 本地存储共用一个 key | `threadStorageKey(scope)` | 按 scope 分键 + 后端校验归属域 |
| A2UI 界面空白 / 出现「已登记但没实现」 | 组件树里用了白名单外的原语 | `a2uiCatalog.js` 与 `A2uiSurface.jsx` 的 case 分支 | 两处同步：catalog 登记 + 渲染实现 |
| 跨域把别人的会话续上了 | 服务端复用时不校验 scope | `session.js` → `openSession()` | 复用前比对 `session.scope` |
| 侧栏永远是空的 | 会话列表请求打到了没实现该接口的真实后端 | 浏览器 Network 面板看 `POST /agent/sessions` 的状态码 | 客户端已做降级（退回 mock 端点）；真后端补上该接口即可 |
| 侧栏有会话但点进去是空的 | 前端自造了 threadId，服务端不认 | `useAgentThread.switchThread()` | id 只能来自服务端列表，前端只原样带回 |
| 追问没接上上一轮 | 追问被判成「新问题」 | `context.js` → `detectFollowUp()` | 检查四条判据：历史 / 直命中 / 长度 / 指代标记 |
| 刷新后历史没了 | 会话记录没落盘 | `backend/agent/sessionStore.js` | 落盘在服务端侧；前端不要自己存业务内容 |

---

## 六、换成真后端要改哪几处

**只有四处**，其余一行不用动：

| # | 改哪里 | 改成什么 |
| --- | --- | --- |
| 1 | `frontend/client/sessionClient.js` → `SESSION_ENDPOINT` | `https://your-api/api/agent/session` |
| 2 | `frontend/client/sessionClient.js` → `SESSIONS_ENDPOINT` | `https://your-api/api/agent/sessions` |
| 3 | `frontend/client/catalogClient.js` → 目录端点 | `https://your-api/api/catalog` |
| 4 | `frontend/client/turnClient.js` → `TURN_ENDPOINT` | `https://your-api/api/agent/run` |
| 5 | `src/main.jsx` 里 mock 装配那一行 | 删掉 `installMockFetch(...)` |

**真后端必须满足的契约**（照着实现就不会错）：

1. `POST /api/agent/session` → 返回 `threadId`（body 或 `X-Agent-Thread` 头都行，body 里带上 `scope`、`created`）；
2. `POST /api/agent/run` → 响应里回传 `threadId` / `runId` / `surfaceId`（**权威值**，前端按它覆盖本地）；
3. 客户端带来的 `threadId` 服务端要**校验**（过期/别域/不认识 → 发新的 + 回传新的）；
4. `scope` 要**校验**（别域的 id 不许复用）；
5. AG-UI 的 `RUN_STARTED` 帧里带 `threadId` / `runId`；A2UI 的 `beginRendering` 里带 `surfaceId`；
6. 续跑（`output: 'resume'`）的 `surfaceId` 与原轮一致；
7. **会话中心**（可选，但建议）：`POST /api/agent/sessions` 支持
   `action: 'list' | 'history' | 'rename' | 'delete'`，
   返回的 `threadId` 必须是前端能原样带回去的那个。

> 第 7 条没实现也能跑，但**行为有别**（11/25 改）：
> 现在不是「会话管理请求降级到 mock」，
> 而是**整条会话链路同源** —— 真后端列不出会话时，
> 申请会话 / 推理 / 列历史**三项统一走项目内 mock**，
> 这样 `threadId` 的发放方与记录方必然是同一个，历史查得到。
> （旧的「单请求降级」会造成两套会话表对不上，就是「新建以后历史里没有记录」的根因。）
>
> 真后端把会话中心补齐（`probeSessionCenter()` 能拿到会话数组）后，
> 三项会**自动**整体切到真后端，前端代码一行不用改。
> **11/26 实测已切**：`back-AI/app/routers/agent.py` 注册 `POST /agent/sessions`，
> `catalog` 声明该端点，`app/db.py` 用 SQLite 提供 list / history / rename / delete；
> AG-UI 与 A2UI 的提问都会打到真实 `POST /api/back-ai/agent/run`。

---

## 七、后续开发的沟通约定

### 7.1 提需求时怎么说

> 「在 AG-UI 页，T4 那一轮，runId 要换新、threadId 不变；
> 续跑（T7）时 surfaceId 沿用、runId 换新。
> 前端不造 id，服务端给什么前端收什么。」

这句话包含了全部关键约束，对方不需要再问「那 id 谁给的」。

### 7.2 提交代码前自查（三问）

1. **我有没有造过 id？** 搜一下自己改的文件里有没有 `thr_`、`run_`、`chat_`、`srv_` 开头的字面量
   （守卫 `tests/unit/agent-boundary.test.mjs` 会红）。
2. **我有没有让服务端回传的 id 被本地覆盖？** 响应里的 id 是权威，本地那份过期就该换掉。
3. **我有没有把归属域搞混？** 请求里 `scope` 是否与页面一致；本地存储键是否按 scope 分开。

### 7.3 对接新后端时的验收清单

- [ ] 进页面 console 里能看到 `⓪ [前端·申请会话]` 与 `⓪↩ 会话已下发`；
- [ ] 刷新页面后，会话 id **没变**（说明服务端认得、真记住了）；
- [ ] 等 30 分钟 / 重启后端再刷新，会话 id **变了**且页面无报错（说明走了「失效换新」）；
- [ ] 追问一轮，console 里 `runId` 变了、`threadId` 没变；
- [ ] 点了「确认」之后，AG-UI 页接着播第二段帧、A2UI 页的卡片状态变了（说明续跑走通）；
- [ ] 两个页面来回切，各自的会话 id 互不影响（说明 scope 分开了）。

### 7.4 相关文档

| 文档 | 看什么 |
| --- | --- |
| `docs/A2UI-AGUI-PIPELINE.md` | 五段流水线、A2UI 消息规则（A1-A9）、AG-UI 事件规则（G1-G8）、硬规则清单 R1-R6、症状定位 |
| `docs/AG-UI-A2UI-LAYERS.md` | 前后端怎么分层、哪些代码放哪、换真后端的四步 |
| `docs/AG-UI-A2UI-LEARNING.md` | 编号化注意点（FE/BE/SH-xx），可反查源码注释 |
| `docs/AG-UI-A2UI-CASES.md` | 20 个业务案例手册（业务侧） |
| `docs/FEATURES.md` | 全站功能权威说明 |
