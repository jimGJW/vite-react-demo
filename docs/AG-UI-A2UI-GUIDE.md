# AG-UI 与 A2UI 实战指南
<!-- doc-time-meta -->
> 🕐 生成时间：2026-11-19 ｜ 最后升级修改：2026-12-15

> **页面分工（11/24）**：`/ag-ui`、`/a2ui` 只讲知识与协议流程；全部具体案例与「输入一句话」对话已独立到 `/ag-ui-cases`、`/a2ui-cases`。本文中出现「下方对话 / 底部案例库」的历史描述，均按此分工理解。


> 本文件是 `/ag-ui` / `/ag-ui-cases` 与 `/a2ui` / `/a2ui-cases` 四个演示页的配套长文档（15 章）：讲清两层协议各自负责什么、
> 前端怎么接、后端怎么配、怎么把实现抽成组件搬到别的项目、上线前必须做的安全校验，以及
> **两个页面怎么按顺序看、要配什么、自检哪些项**（第 12 章）和**用户输入怎么长成回答**（第 11 章）。
> 文中命令与代码片段都能在本仓库直接找到对应实现（见文末文件索引）。
> **分层学习（11/13 起，11/16 补至 22 条）**：前端 10 条 / 后端 8 条 / 契约 4 条注意点，编号可反查源码注释，见 `AG-UI-A2UI-LEARNING.md`。
> **业务场景分类（11/24）**：知识库 / 问数 / 流程处置的判据与 24 个场景逐项归类，见 `AG-UI-A2UI-CASES.md` 第 0 章；本文讲协议与接入，不重复分类表。
> **协议升级（12/15）**：AG-UI 升级到官方 **1.0**（31 种事件 / 8 家族），A2UI 升级到官方 **1.0**（`@` 命名空间 / `value` 必填 / catalog 必须声明 `protocolVersion`）。逐字段核对、本仓落点对照与迁移清单见 **`AG-UI-A2UI-PROTOCOL-1.0.md`**；本文 §2 / §5 已按 1.0 口径改写。
> **架构更新（11/12）**：实现已按真实产品进程边界拆成 `frontend/`、`backend/`、`shared/` 三层，
> 页面内容全部走接口。三层职责、调用链、守卫与旧名映射见 `AG-UI-A2UI-LAYERS.md`；
> 本文部分章节仍用文件名简称，按该文档的映射表对照即可。

---

## 1. 先分清四层协议

Agent 工程里最容易混的是「谁连谁」。四个协议各管一段，互不替代：

| 层 | 协议 | 归谁 | 解决什么 |
| --- | --- | --- | --- |
| Agent ↔ 工具与数据 | **MCP** | Anthropic 提出 | 让模型安全地调外部工具、读数据（本仓库的各类数据看板就走这条路） |
| Agent ↔ Agent | **A2A** | Google 提出 | 多个 Agent 之间分工、传任务、共享结果 |
| Agent ↔ 用户界面（事件） | **AG-UI** | CopilotKit 提出，MIT | 把一次 Agent 运行拆成事件流，实时驱动前端 |
| Agent ↔ 用户界面（界面本身） | **A2UI** | Google 提出，Apache-2.0 | 让 Agent 用声明式 JSON 描述界面，客户端用自己的组件渲染 |

一句话记住区别：**AG-UI 是管道，A2UI 是载荷。**
管道决定「什么时候发、怎么流、怎么取消」，载荷决定「发过来的界面长什么样」。
两者可以各自独立使用；组合起来才是「Agent 生成式界面」的完整方案。

两个概念还有一层容易忽略的差别：

- AG-UI 关心**过程**：一个 run 开始了、正在调工具、状态变了、失败了、等人确认。
- A2UI 关心**结果**：这块界面该渲染成什么，数据绑定到哪，用户点了按钮该回传什么。

---

## 2. AG-UI：事件清单与归约模型

### 2.1 一次运行的事件结构

AG-UI **1.0**（2026-09-17 冻结）把事件分成**八组**，共 **31 个标准事件**（wire format 用全大写字符串）。下表与官方 <https://docs.ag-ui.com/concepts/events> 逐项对齐：

| 分组 | 事件 | 前端动作 |
| --- | --- | --- |
| 生命周期 | `RUN_STARTED` `RUN_FINISHED` `RUN_ERROR` `STEP_STARTED` `STEP_FINISHED` | 重置本轮临时状态 / 收尾 / 展示错误 / 推进步骤条 |
| 文本消息 | `TEXT_MESSAGE_START` `TEXT_MESSAGE_CONTENT` `TEXT_MESSAGE_END` `TEXT_MESSAGE_CHUNK` | 按 `messageId` 建消息、追加 `delta`、收尾 |
| 工具调用 | `TOOL_CALL_START` `TOOL_CALL_ARGS` `TOOL_CALL_END` `TOOL_CALL_RESULT` `TOOL_CALL_CHUNK` | 按 `toolCallId` 建工具卡，参数分片拼接，结果回填 |
| 推理过程 | `REASONING_START` `REASONING_END` `REASONING_MESSAGE_START` `REASONING_MESSAGE_CONTENT` `REASONING_MESSAGE_END` `REASONING_MESSAGE_CHUNK` `REASONING_ENCRYPTED_VALUE` | 单独折叠展示，**绝不拼进正文**；加密值只存不读 |
| 共享状态 | `STATE_SNAPSHOT` `STATE_DELTA` `MESSAGES_SNAPSHOT` | 全量打底 + RFC 6902 补丁增量 |
| 活动进度 | `ACTIVITY_SNAPSHOT` `ACTIVITY_DELTA` | 长任务进度（增量字段名是 **`patch`** 不是 `delta`） |
| 子代理 | `SUBAGENT_STARTED` `SUBAGENT_FINISHED` `SUBAGENT_ERROR` | 跟踪子代理生命周期与归属 |
| 特殊 | `RAW` `CUSTOM` | 厂商原始事件 / 自定义扩展（人工确认、A2UI 载荷都走这里） |

**1.0 的三条硬约束**（这三条最容易写错，逐字段说明见 `docs/AG-UI-A2UI-PROTOCOL-1.0.md`）：

1. **`RUN_STARTED` 必须带 `protocolVersion`** —— 生产者声明「这条流讲的是哪版协议」。字段可选是因为「缺失」正是识别 pre-1.0 生产者的方式。
2. **`RUN_FINISHED` 必须带 `outcome`** —— 缺省即成功；`interrupt` 要带非空 `interrupts[]`；`cancelled` 表示「被主动停止」，**不许报成成功**。
3. **`usage` 是数组** —— 每个 provider + model 一条；`cached`/`cacheWrite`/`reasoning` 是**总数里的组成部分不是加法项**；**缺失 ≠ 0**。

### 2.2 一个必须写对的归约器

前端全部工作可以压缩成一个纯函数：

```js
applyAgUiEvent(state, event) -> newState
```

三条纪律：

1. **按 id 归并，不按顺序归并**。不同 `messageId` 的文本、不同 `toolCallId` 的参数会交错到达，
   必须 `find by id` 再追加，不能假设「一条消息的事件连续出现」。
2. **未知类型只计数**。协议在演进，旧前端遇到新事件不能崩 —— 本仓库的 `default` 分支只加计数。
3. **不可变更新**。返回新状态，React 才能正确重渲染；也才能做时间回溯与单测。

### 2.3 共享状态：全量 + 补丁

`STATE_SNAPSHOT` 是「打底」的全量快照，`STATE_DELTA` 是 RFC 6902 JSON Patch：

```json
{"type":"STATE_DELTA","delta":[
  {"op":"replace","path":"/order/status","value":"in_transit"},
  {"op":"add","path":"/order/etaMinutes","value":18}
]}
```

补丁失败（路径不存在等）应当**只跳过这一条**，不要让整轮运行崩掉 —— 这是很多实现踩过的坑。

---

## 3. AG-UI：前端接入与配置

### 3.1 契约表（前后端照这张表对齐就能联调）

| 项 | 要求 |
| --- | --- |
| 方法 / 路径 | `POST /api/agent`（路径随意，前端配置填同一个） |
| 请求头 | `Content-Type: application/json`；鉴权 token 也在头里 |
| 请求体 | `RunAgentInput`：`threadId` / `runId` / `messages` / `state` / `tools` / `context` |
| 响应头 | `Content-Type: text/event-stream; charset=utf-8`、`Cache-Control: no-cache, no-transform`、`X-Accel-Buffering: no`（Nginx 必须关缓冲） |
| 事件编码 | 每个事件一行 `data: {...}`，块间空行；可插 `: ping` 心跳注释 |
| 错误 | HTTP 层用 4xx/5xx；运行中失败用 `RUN_ERROR` 事件（前端能保留已完成内容） |

### 3.2 前端三行接入

```js
import { createFetchTransport, buildRunRequest } from '@/features/agent-ui/frontend/protocol/aguiTransport.js'
import { applyAgUiEvent, createRunState } from '@/features/agent-ui/frontend/protocol/aguiEvents.js'

const transport = createFetchTransport({
  url: '/api/agent',
  headers: { Authorization: `Bearer ${token}` },
})
let state = createRunState('thr_demo')
await transport.run(buildRunRequest({ messages: [{ role: 'user', content: '你好' }] }), {
  onEvent: (e) => { state = applyAgUiEvent(state, e); render(state) },
  signal: controller.signal,
})
```

`createFetchTransport` 内部做三件事：POST、`response.body.getReader()` 读流、
增量 SSE 解码（处理跨块截断与心跳）。**不要用 `EventSource`** —— 它不能带请求头、不能 POST。

### 3.3 开发期代理

同源代理可以完全绕开 CORS 预检：

```js
server: {
  proxy: {
    '/api/agent': {
      target: 'http://127.0.0.1:8787',
      changeOrigin: true,
      configure: (proxy) => proxy.on('proxyRes', (res) => {
        res.headers['cache-control'] = 'no-cache'
      }),
    },
  },
}
```

---

## 4. AG-UI：最小后端与联调

### 4.1 Node / Express

```js
const send = (res, event) => res.write(`data: ${JSON.stringify(event)}\n\n`)

app.post('/api/agent', async (req, res) => {
  res.writeHead(200, {
    'Content-Type': 'text/event-stream; charset=utf-8',
    'Cache-Control': 'no-cache, no-transform',
    Connection: 'keep-alive',
    'X-Accel-Buffering': 'no',
  })
  const runId = `run_${Date.now().toString(36)}`
  send(res, { type: 'RUN_STARTED', threadId: req.body.threadId, runId })
  send(res, { type: 'TEXT_MESSAGE_START', messageId: 'm1', role: 'assistant' })
  for (const delta of ['你好，', '我是事件流。']) {
    send(res, { type: 'TEXT_MESSAGE_CONTENT', messageId: 'm1', delta })
    await new Promise((r) => setTimeout(r, 240))
  }
  send(res, { type: 'TEXT_MESSAGE_END', messageId: 'm1' })
  send(res, { type: 'RUN_FINISHED', threadId: req.body.threadId, runId })
  res.end()
})
```

### 4.2 Python / FastAPI

```python
@app.post("/api/agent")
async def run(request: Request):
    async def gen():
        yield 'data: ' + json.dumps({"type": "RUN_STARTED", "threadId": "thr_1", "runId": "r1"}) + "\n\n"
        yield 'data: ' + json.dumps({"type": "TEXT_MESSAGE_CONTENT", "messageId": "m1", "delta": "你好"}) + "\n\n"
        yield 'data: ' + json.dumps({"type": "RUN_FINISHED", "threadId": "thr_1", "runId": "r1"}) + "\n\n"
    return StreamingResponse(gen(), media_type="text/event-stream")
```

### 4.3 验证顺序

1. `curl -N -X POST ...` 看事件是否**逐条**出现（一次性全部出现 = 缓冲没关）；
2. 页面「连接真实端点」填入同一路径，对比离线回放 —— 渲染应完全一致；
3. 故意 `Ctrl+C` 中断，确认前端不卡在「运行中」；
4. 让后端在中间抛错，确认前端显示 `RUN_ERROR` 且保留已渲染内容。

---

## 5. A2UI：声明式界面模型

### 5.1 四个概念

| 概念 | 含义 |
| --- | --- |
| `surface` | 一块可渲染区域。一个页面可以有多块，用 `surfaceId` 隔离 |
| `components` | 组件清单，**扁平邻接表**：每个组件一个 id，父组件只用 id 引用子组件 |
| `dataModel` | 与结构分离的数据。组件用 `{ path }` 绑定，改数据不用重发结构 |
| `action` | 用户操作的唯一出口：按钮回传 `{ name, context }` |

### 5.2 一条完整的流（A2UI 1.0 写法）

```json
{"version":"1.0","createSurface":{"surfaceId":"order","root":"root","catalogId":"demo-catalog"}}

{"version":"1.0","updateComponents":{"surfaceId":"order","components":[
  {"id":"root","component":"Column","children":["title","name","submit"]},
  {"id":"title","component":"Text","text":"确认下单","usageHint":"h2"},
  {"id":"name","component":"TextField","label":"取餐人","value":{"@path":"/form/name"}},
  {"id":"submit","component":"Button","label":"提交","action":{"event":{"name":"submit_order"}}}
]}}

{"version":"1.0","updateDataModel":{"surfaceId":"order","path":"/","value":{"form":{"name":"凡人"}}}}
```

渲染顺序：先建 surface → 收组件（可分批）→ 收数据 → 渲染 → 后续只发增量。

**1.0 的四个要点**：

- 每条消息顶层**必须有 `version: "1.0"`**（schema 里是 `const`，写错不合法）。
- 组件定义**扁平**：`{ id, component: "Text", ...props }`，不再是 `component: { Text: {...} }`。
- 绑定用 **`@path`**，字面量**裸写**（1.0 去掉了 `literalString` 包装）。
- **`updateDataModel.value` 必填**；要删键就写 `null`（0.9 是省略 `value`）。

### 5.3 版本差异（读官方文档前先看）

| 能力 | v0.8（历史） | v0.9 | v1.0（现行为准） |
| --- | --- | --- | --- |
| 传输信封 | `server_to_client` | `server_to_client` | **`agent_to_renderer` / `renderer_to_agent`** |
| 消息版本 | — | `version: "v0.9"` | **`version: "1.0"`**（必填） |
| 建 surface | `beginRendering`（root 必填） | `createSurface` | `createSurface`（可单条消息带 `components` + `dataModel`） |
| 下发组件 | `surfaceUpdate`（`component:{类型:{...}}` 嵌套） | `updateComponents`（扁平） | `updateComponents`（扁平） |
| 写数据 | `dataModelUpdate`（`valueString` 等类型后缀） | `updateDataModel`（`path` + `value?`） | **`updateDataModel`（`path` + `value` 必填，`null`=删键）** |
| 删除 | — | — | **`deleteSurface`** |
| 双向函数 | 无 | 无 | **`callRendererFunction` / `callAgentFunction` + 两种 `*FunctionResponse`** |
| 绑定语法 | `{ path }` / `{ literalString }` | `{ path }` / `{ literalString }` | **`{@path}` / `{@call}`，字面量裸写** |
| 组件信封键 | — | — | **`@metadata` / `@catalogId` / `@accessibility` / `@checks`**（`id`/`component` 不加前缀） |
| 动作 | `{ name, context }` | `{ name, context }` | **拆成 `action.event`（发 Agent）/ `action.function`（本地执行）** |
| catalog 版本 | — | `protocolVersion`（**默认 `"0.9"`**） | **`protocolVersion: "1.0"`（必须显式写）** |
| MIME | `application/json` | `application/json` | **`application/a2ui+json`** |

> ⚠️ **两个静默失效点**（不报错，但行为是错的）：
> 1. **catalog 的 `protocolVersion` 官方默认是 `"0.9"`** —— 不写就**静默**按 0.9 语义跑。必须显式写 `"1.0"`。
> 2. **`updateDataModel.value` 在 1.0 是必填** —— 0.9 里「省略 value」表示删键，1.0 里省略是**非法消息**。删键要写 `"value": null`。

本仓库渲染器把两代信封归一成同一种内部结构，所以接 0.9 后端只需换消息名，页面代码不用动。**新生成的界面一律走 1.0**。

### 5.4 为什么不让 Agent 直接写 HTML / JSX

| 维度 | 生成 HTML / JSX | A2UI |
| --- | --- | --- |
| 安全 | 等于让远端执行代码 | 只能用客户端登记的组件，无代码执行面 |
| 一致性 | 样式千奇百怪 | 用宿主自己的组件库，天然统一 |
| 体积 | 每次传完整 DOM/样式 | 结构 + 数据分离，增量只传变化 |
| 可测 | 字符串难断言 | JSON 可 schema 校验、可快照 |
| 跨端 | Web 专用 | 一份消息，各端各自渲染 |

### 5.5 模板重复

列表不为每项单独发组件，用 template（1.0 写法：直接就是 `{componentId, path}`，**没有外层 `template` 包装**）：

```json
{"id":"list","component":"List","children":{"componentId":"svcRow","path":"/services"}}
```

渲染器按数组长度重复渲染，子组件的相对路径自动落到当前项：
`{ "@path": "name" }` → `/services/1/name`。

> 0.8 的写法是 `{"children":{"template":{"dataBinding":"/services","componentId":"svcRow"}}}` —— 归约器仍认，但**新生成的一律用 1.0**。

---

## 6. A2UI：渲染器实现与组件目录

### 6.1 四步渲染

1. `applyA2uiMessage(store, msg)` 归约（纯函数，可单测）；
2. 取根组件，按 `children` 递归，子节点按 id 从组件表取；
3. 绑定求值：**裸字面量**直接用，**`{@path}`** 去 `dataModel` 取，**`{@call}`** 调目录函数（`@index` 取模板当前下标）；0.8 的 `{literalString}` / `{path}` 仍被兼容；
4. **查白名单**：命中 `A2UI_CATALOG` 才渲染，未命中降级占位块。

### 6.2 组件目录就是许可表

`a2uiCatalog.js` 里每一个条目同时是「文档」和「运行时许可」：没登记的类型渲染不出来。
本仓库实现的基础目录（对齐官方 basic catalog 的常用原语，另加六个自定义组件：
`Tag` / `Progress` 是最小扩展示例，`Chart` / `DataView` / `DataTable` / `Markdown` 是富内容扩展）：

| 组件 | 渲染成（antd） | 关键 props |
| --- | --- | --- |
| `Text` | Typography.Text / Title | `text`、`usageHint` |
| `Card` | Card | `child` / `children` / `title` |
| `Column` / `Row` / `List` | flex 容器 | `children`、`gap`、`align`、`justify` |
| `Divider` | Divider | `axis` |
| `Image` | img（限 http/https/data:image） | `url`、`altText`、`fit`、`usageHint`（`avatar` 72px / `cover` 整宽 16:9） |
| `Icon` | 图标白名单映射 | `name` |
| `Button` | Button | `label` / `child`、`action`、`variant` |
| `TextField` | Input / TextArea | `label`、`value`、`variant` |
| `CheckBox` | Checkbox | `label`、`value` |
| `Slider` | Slider | `value`、`minValue`、`maxValue`、`steps` |
| `MultipleChoice` | Radio.Group | `options`、`selections` |
| `DateTimeInput` | Input[type=date] | `value` |
| `Tag`（自定义） | Tag | `text`、`tone` |
| `Progress`（自定义） | Progress | `label`、`value`、`tone` |
| `Chart`（自定义） | ECharts（按需注册） | `chartType`、`categories`、`series`、`unit` |
| `DataView`（自定义） | 图表 ⇄ 表格 + 导出 CSV | `views`、`categories`、`series`、`filename` |
| `DataTable`（自定义） | Table + CSV | `columns`、`rows`、`filename` |
| `Markdown`（自定义） | react-markdown（禁裸 HTML） | `text`、`maxHeight` |

未实现的官方原语（如 `Modal`、`Tabs`、`Video`、`AudioPlayer`）**不登记**：
宁可渲染成占位块，也不要假装支持。

### 6.3 加一个自己的组件（三步）

```js
// 1. 登记
Sparkline: { zh: '迷你折线', group: 'display', antd: 'svg', custom: true,
  props: [{ name: 'points', kind: 'binding', zh: '数字数组' }] }

// 2. 渲染器里加 case
case 'Sparkline': {
  const points = resolveValue(p.points, ctx) || []
  return <Sparkline key={key} points={points} />
}

// 3. 告诉模型「有这个组件」（把 catalog 摘要写进提示词或工具描述）
```

---

## 7. 把两者组合起来

三种承载方式，按需选：

| 方式 | 形态 | 适用 |
| --- | --- | --- |
| `CUSTOM` 事件 | `{type:"CUSTOM", name:"a2ui.message", value:{version:"1.0", updateComponents:{...}}}` | 最直观，一条事件一条 A2UI 消息 |
| `TOOL_CALL_RESULT` | 把「渲染这张表」当成一次前端工具，结果就是 A2UI JSON | 界面生成要带工具卡状态 |
| 独立 SSE 流 | 文本走 AG-UI，界面走另一条 a2ui 流，共用 threadId | 文本与界面互不阻塞 |

```jsx
onEvent((event) => {
  if (event.type !== 'CUSTOM') return applyAgUi(event)
  if (event.name === 'a2ui.message') {
    setStore((prev) => applyA2uiMessage(prev, event.value))
  }
})
```

后端生成时的三条约束：只用 catalog 里的组件；**文案与数据走裸字面量 / `@path`**；
一个 surface 只表达一个意图（换页面就新建 surfaceId）。

---

## 8. 做成组件在其他项目复用

### 8.1 目录与职责

```
src/features/agent-ui/
├─ frontend/            # 浏览器进程：只取数 / 发请求 / 归约 / 渲染
│  ├─ protocol/         # aguiEvents · aguiTransport · a2uiMessages · a2uiBindings · a2uiCatalog · chartSpec
│  ├─ client/           # agentClient（形态判别）· catalogClient · turnClient · dataClient
│  ├─ hooks/            # useCatalog · useAgUiRun · useAgUiChat · useFramePlayback
│  └─ views/            # A2uiSurface · ChartView · DataView · DataTable · MarkdownText · ArtifactView
├─ backend/             # 服务端进程：数据 / 业务 / 传输，页面不许 import
│  ├─ data/             # datasets · catalog · assets · scenarios/ · workCases/
│  ├─ agent/            # intents · generalAnswer · workCaseChat · turn · runAgent · resumeAgent
│  └─ transport/        # endpoints · profiles · server · fetch（真 Response + ReadableStream）
├─ shared/              # 两侧共用的契约与装配，不含业务
│  ├─ encoder.js        # answer → AG-UI 帧 / A2UI 消息（协议 stub）
│  ├─ hydration.js      # 首屏注水 window.__AGENT_CATALOG__
│  ├─ runtime.js        # 注入槽位：前端从这里取 fetch，不认识 backend/
│  └─ bootstrap.js      # 启动装配：接上模拟后端 + 注水目录（换真 SSR 时删掉）
└─ index.js             # 整包出口（A 浏览器 / B 契约 / C 服务端）
```

### 8.2 迁移三步

1. 整包复制（纯函数部分只依赖 JS 标准库）；
2. 装依赖：React 场景 `react antd @ant-design/icons`；不用 antd 就只留 `.js` 纯函数 + 自写渲染器；
3. 改两处环境相关：`agent-ui.scss` 的变量来源、`A2uiSurface.jsx` 的组件库替换。

### 8.3 非 React 场景

协议层全是纯函数，Vue 只需把「调归约器 + 赋值」包进 `reactive`：

```js
const state = reactive({ run: createRunState(), log: [] })
onEvent: (e) => { state.run = applyAgUiEvent(state.run, e) }
```

Angular 用 `*ngComponentOutlet` 或 `@switch` 写渲染器；Flutter 官方 a2ui 渲染器是同一思路。
关键是三件事不能丢：**id 引用、数据绑定、动作回传**。

### 8.4 打成包

```json
{
  "name": "@yourorg/agent-ui",
  "type": "module",
  "exports": {
    ".": "./src/index.js",
    "./agui": "./src/aguiEvents.js",
    "./a2ui": "./src/a2uiMessages.js",
    "./surface": "./src/A2uiSurface.jsx"
  },
  "peerDependencies": { "react": ">=18", "antd": ">=5" }
}
```

### 8.5 复用后的验收清单

- 把一段 SSE JSON 故意切成两半喂进去，仍能解出事件；
- 两个 `messageId` 交错输出，各自内容不串台；
- `STATE_DELTA` 打到不存在路径不崩；
- 取消（abort）后没有 setState 警告；
- 未知事件类型被忽略而不是白屏。

---

## 9. 富内容：图表 / 表格 / 图片 / 文案

### 9.1 为什么富内容要单独设计

一次真实输出往往是「一句结论 + 一组数据 + 一张图 + 一段正文」。四种东西的诉求完全不同：

- 结论要**流式**出现（早出现 200ms 都影响体感）；
- 数据要能**换看法**（趋势看图、明细看表、财务要 Excel）；
- 图片要**能加载又不能乱加载**（协议、体积、防盗链）；
- 正文要**保留结构**（标题、列表、表格），但不能是 HTML。

所以它们各自需要独立的**数据契约 + 渲染器 + 安全边界**，而不是全塞进文本流。本仓库给的
方案是「一份数据规格 + 多个渲染器」，也就是下面这套。

### 9.2 一份数据、两种视图（图表 ⇄ Excel）

| 规格字段 | 在图表里 | 在表格里 |
| --- | --- | --- |
| `categories: string[]` | X 轴刻度 | 首列「维度」 |
| `series[].name` | 图例 / tooltip | 列名 |
| `series[].data: number[]` | 数值点 | 单元格 |
| `unit` | Y 轴后缀（如「万元」） | 建议直接写进 `series[].name` |
| `chartType` | `bar` / `line` / `pie` | 无影响（表格不关心） |
| `filename` | 无影响 | 导出 CSV 的文件名 |

```json
{
  "chartType": "bar",
  "title": "渠道营收对比（万元）",
  "unit": "万元",
  "categories": ["小程序", "门店", "外卖", "企业团购"],
  "series": [
    { "name": "本周", "data": [21.4, 12.8, 5.6, 1.4] },
    { "name": "上周", "data": [19.2, 12.9, 6.4, 1.3] }
  ]
}
```

A2UI 侧只需要一个组件节点：

```json
{"id":"view","component":"DataView", 
 "views":["chart","table"],
 "chartType":"bar",
 "title":{"@path":"/report/viewTitle"},
 "categories":{"@path":"/report/categories"},
 "series":{"@path":"/report/series"},
 "unit":"万元",
 "height":240,
 "filename":"渠道营收.csv"}
```

三件事由客户端自动完成，Agent 一行都不用管：

1. **切换视图**：`Segmented` 换渲染器，数据不重新请求；
2. **导出 CSV**：`toTableModel()` 把同一份规格转成列 / 行，`exportCsv()` 写 UTF-8 BOM（Excel 双击不乱码）；
3. **空态与限流**：分类截 24 个、系列截 6 条、非数值兜 0。

### 9.3 视图偏好为什么不回传后端

| 状态 | 归属 | 变更代价 |
| --- | --- | --- |
| 数据集合（营收 / 退款额） | 后端（工具返回值） | 需要重新取数 |
| 界面结构（有哪些卡片） | Agent（A2UI 消息） | 需要重发组件 |
| 视图偏好（图 / 表 / 展开行） | 端侧组件 state | **不回传**，零成本 |
| 导出文件 | 端侧生成 | **不占后端**，不排队 |
| 权限与配额 | 后端 | 每次动作二次校验 |

把视图偏好回传后端有两个坏处：多一轮往返；Agent 容易把「用户换了看法」误判成「数据变了」，
于是重新查一遍库、重发一棵树 —— 界面闪一下，用户还以为数据更新了。

### 9.4 四类产物的协议字段（AG-UI 与 A2UI 对齐）

| `kind` | AG-UI：`CUSTOM value` 必填 | A2UI：组件 | 渲染器 |
| --- | --- | --- | --- |
| `chart` | `categories`、`series`（+ `chartType` / `unit` / `views`） | `Chart` 或 `DataView` | `ChartView` |
| `table` | `columns`、`rows` | `DataTable` | `DataTable` |
| `markdown` | `text` | `Markdown` | `MarkdownText` |
| `image` | `url`、`alt` | `Image` | `<img>` + `isSafeUrl` |

同一份 `value` 交给 `ArtifactView` 就能渲染 —— 所以「AG-UI 推进度、A2UI 拼页面」时，
富内容不需要写两套渲染代码。

### 9.5 三类内容的落地参数（照抄即可）

**图表**

- 分类 ≤ 24、系列 ≤ 6：再多手机屏就看不清了，该换成「Top N + 其他」；
- 时间序列用 `line`，分类比较用 `bar`，占比且 ≤ 6 项才用 `pie`；
- `unit` 必填：没有单位的纵轴等于没信息；
- 双系列量级差 100 倍以上时，拆成两张图或改用双 Y 轴（本仓库不默认开，避免误读）。

**图片**

- 只放行 `http` / `https` / `data:image` / 站内相对路径，其余一律拦；
- 线上用对象存储 + 固定尺寸（列表 640w、详情 1280w），`fit: cover` 防变形；
- 尺寸走 `usageHint`：`avatar`（72px 方块，用于列表头像）/ `cover`（整宽 16:9，用于封面），别让同一张图在两种位置互相将就；
- `altText` 必填：既是无障碍要求，也是图挂了之后的兜底文案；
- `data:image` 只用于图标级小图，别把 1MB 的 base64 塞进消息流。

**文案**

- 只支持 Markdown 子集：标题（`###` 以内）、列表、表格、引用、行内代码；
- 渲染器不开裸 HTML（不用 `dangerouslySetInnerHTML`），模型写 `<script>` 也只是文本；
- 单条 ≤ 8KB：超了先摘要，详情另开 surface；
- 流式正文用 `useDeferredValue` 降优先级，避免 Markdown 解析卡住滚动。

---

## 10. AG-UI × A2UI 结合方案

### 10.1 三层分工

```
用户
 │
 ▼
AG-UI 事件流 ── RUN / STEP / TOOL / STATE / CUSTOM ──┐
 │  applyAgUiEvent                                    │
 ├── 文本消息        → 打字机（按 messageId 归并）      │
 ├── 工具调用        → 工具卡（参数分片 / 结果回填）     │
 ├── CUSTOM hitl     → 人工确认卡（挂起 + resume）      │
 ├── CUSTOM artifact → ArtifactView ──────────────────┤
 └── CUSTOM a2ui.msg → A2uiSurface ───────────────────┤
                                                       ▼
                                    同一套渲染器（ChartView / DataTable /
                                    MarkdownText / Image + 宿组件库）
```

| 层 | 协议 | 负责 | 明确不负责 |
| --- | --- | --- | --- |
| 事件层 | AG-UI | 什么时候开始、调了什么工具、状态怎么变、要不要人确认、产出了什么 | 界面的具体结构 |
| 结构层 | A2UI | 界面由哪些组件组成、数据绑定到哪、按钮回传什么 | 富内容怎么画、导出怎么做 |
| 渲染层 | 宿主组件 | 图表 / 表格 / 文案 / 图片的实际渲染与交互（含视图切换、导出） | 业务流程与权限 |

### 10.2 选型决策表

| 场景 | 推荐方案 | 理由 |
| --- | --- | --- |
| 纯问答 + 少量富文本 | 只用 AG-UI 文本事件 | 结构固定，上 A2UI 是过度设计 |
| 固定页面上的实时过程（订单诊断、退款执行） | AG-UI + 宿主固定组件 | 界面是产品设计的，不需要模型决定 |
| 结构不可预知（不同意图出不同表单） | A2UI | 组件库固定、结构由模型拼，安全且一致 |
| 报告 / 看板 / 周报 | AG-UI 推进度 + A2UI 拼页面 + 富内容组件 | 过程要可见，版式要可变，数据要能切换视图 |
| 需要用户填表回传 | A2UI 表单 + `action`，AG-UI 负责提交后的后续步骤 | 表单是声明式的强项，流程是事件的强项 |

### 10.3 端到端一条链（周报场景）

后端（Express，SSE 写法与第 4 章一致）：

```js
app.post('/api/agent/weekly-report', async (req, res) => {
  const sse = openSse(res)                      // 见 4.1
  sse.send({ type: 'RUN_STARTED', threadId: 'thr_w45', runId: 'run_1' })
  sse.send({ type: 'STEP_STARTED', stepName: '取数' })

  const data = await queryMetrics('refund', 'last_week')
  sse.send({ type: 'TOOL_CALL_START', toolCallId: 'c1', toolCallName: 'query_metrics' })
  sse.send({ type: 'TOOL_CALL_RESULT', toolCallId: 'c1', content: JSON.stringify(data) })

  // ① 富内容：产物描述走 CUSTOM
  sse.send({ type: 'CUSTOM', name: 'artifact.render', value: {
    id: 'refund-trend', kind: 'chart', title: '退款金额趋势（元）',
    chartType: 'line', unit: '元', views: ['chart', 'table'],
    categories: data.days, series: [{ name: '本周', data: data.amounts }],
  } })

  // ② 结构：整页版式走 A2UI 消息（A2UI 1.0 信封）
  sse.send({ type: 'CUSTOM', name: 'a2ui.message', value: {
    version: '1.0',
    updateComponents: { surfaceId: 'weekly', components: [/* 标题 / 结论 / view / 脚注 */] },
  } })

  // ③ 结论：文本流
  sse.send({ type: 'TEXT_MESSAGE_START', messageId: 'm1', role: 'assistant' })
  sse.send({ type: 'TEXT_MESSAGE_CONTENT', messageId: 'm1', delta: '退款率 3.2%，环比 -0.4pp。' })
  sse.send({ type: 'TEXT_MESSAGE_END', messageId: 'm1' })
  /* 1.0：收尾必须带 outcome（缺省即成功，但显式写出来更清楚） */
  sse.send({ type: 'RUN_FINISHED', threadId: 'thr_w45', runId: 'run_1', outcome: { type: 'success' } })
})
```

前端一个分发器就够：

```jsx
onEvent((event) => {
  if (event.type === 'CUSTOM') {
    if (event.name === 'a2ui.message') setStore((s) => applyA2uiMessage(s, event.value))
    if (event.name === 'artifact.render') setArtifacts((list) => [...list, event.value])
    return
  }
  setRun((s) => applyAgUiEvent(s, event))
})
```

### 10.4 数据与状态归属（联调前先对完这张表）

| 内容 | 权威源 | 同步方式 |
| --- | --- | --- |
| 业务数据 | 后端工具 | `TOOL_CALL_RESULT` 或 `STATE_DELTA` |
| 运行过程（步骤 / 工具 / 错误） | AG-UI 事件 | 事件归约，不落 A2UI |
| 页面结构 | Agent 的 A2UI 消息 | `updateComponents` + `updateDataModel` |
| 用户输入的值 | 客户端 dataModel → 后端 | `action.context` 或 `sendDataModel` |
| 视图偏好 / 展开状态 | 端侧 | 不回传 |
| 导出文件 | 端侧生成 | 不上传服务器 |

### 10.5 搬到别的项目：核心 9 文件（问答另加 3 个）

```
纯函数（Node 可直测）: chartSpec.js  aguiEvents.js  a2uiMessages.js
渲染器（React）       : ChartView.jsx  DataView.jsx  DataTable.jsx  MarkdownText.jsx
分发器                : ArtifactView.jsx  A2uiSurface.jsx
问答（可选·服务端）   : backend/agent/{intents,generalAnswer,workCaseChat,turn,index}.js
                       backend/data/{datasets,catalog}.js + backend/transport/*
问答（可选·浏览器）   : frontend/client/{turnClient,catalogClient}.js  frontend/hooks/{useAgUiChat,useCatalog}.js
契约与装配            : shared/{encoder,hydration,runtime,bootstrap}.js
```

只想渲染产物就带前 9 个；要做「输入 → 回答」再加服务端 Agent 与前端 client / hooks。
**服务端整层可替换成真后端**（`POST /api/agent/run`），接口形状不变；
`generalAnswer` 是兜底层，不带就会退回「没有答案」。三层边界见 `AG-UI-A2UI-LAYERS.md`。

- 装 `react antd @ant-design/icons echarts react-markdown remark-gfm`；
- `echarts` 走项目自己的按需注册入口（别直接 `import 'echarts'`，否则产物多 1MB）；
- 换组件库只改三个文件：`A2uiSurface.jsx`（组件映射）、`DataTable.jsx`（表格）、`ChartView.jsx`（一般不用改）；
- 文案不写死在包里：`DataView` 的 `labels`、`A2uiSurface` 的 `emptyHint` 都可外部覆盖。

Element Plus 的映射示范（其余同理）：

| A2UI | antd（本仓库） | Element Plus |
| --- | --- | --- |
| `Text` | `Typography.Text` | `el-text` |
| `Button` | `Button` | `el-button` |
| `TextField` | `Input` | `el-input` |
| `DataTable` | `Table` | `el-table` |
| `Tag` | `Tag` | `el-tag` |

### 10.6 四个反模式

1. **把整份数据集塞进 `STATE_SNAPSHOT` 每帧重放** —— 流量翻倍、前端每帧 diff 大数组；用 `STATE_DELTA` 或一次性 `CUSTOM artifact`。
2. **用 A2UI 拼结构永远固定的页面** —— 版式本来就不变，直接用组件写更快、更好测。
3. **让模型生成 CSV 文本** —— 体积大、转义易错；前端从同一份 `series` 生成，还能保证和图表一致。
4. **视图切换回传后端** —— 多一轮往返，还容易让 Agent 误判数据变化；端侧 state 解决。

---

## 11. 交互式问答：一句话怎么长出回答

前面几章的演示都是**预录脚本**：帧表写死，回答内容固定，好处是稳定、可讲解。
真正接上 Agent 后，形态是「用户输入 → 现场生成回答」。本仓库把这一段**完整放在服务端**
`backend/agent/`（门面 `runAgent()`，对应 `POST /api/agent/run`）：关键词表、回答模板、
案例路由、业务数值都在那一侧，前端只发请求、收 JSON、逐帧播放。
三层目录、调用链与守卫见 `AG-UI-A2UI-LAYERS.md`。

### 11.1 一条输入的四步流水线

```
input
  → classifyIntent(input)   意图路由：关键词打分（真实项目 = LLM 路由 / function calling）
  → intent.reply(input)     取答案模板，把用户输入填进去
  → answer                  语义层：文本 / 工具 / 状态 / 产物 / 界面（协议无关）
  ├→ toAguiFrames(answer)   出口一：事件帧表 → applyAgUiEvent → 对话 + 工具卡 + 产物
  └→ toA2uiMessages(answer) 出口二：声明式消息 → applyA2uiMessage → 白名单渲染
```

关键设计是**先有答案，再有协议**。`answer` 里没有 `TEXT_MESSAGE_CONTENT`，也没有 `updateComponents`，
只有「要说什么、查到了什么、得出什么结论、界面上要有哪几块」；协议差异全部收在两个 builder 里。
这样同一份答案能同时喂给两种协议，也解释了第 10 章那句「AG-UI 管过程、A2UI 管结构」。

### 11.2 `answer` 的形状（写自己的意图时照这个填）

| 字段 | 作用 | 两个协议怎么用 |
| --- | --- | --- |
| `steps` | 步骤名数组 | AG-UI 变成 `STEP_STARTED` / `STEP_FINISHED` |
| `tool` | `{ name, args, result }` 或 `null` | AG-UI 变成 `TOOL_CALL_*`；A2UI 不用（数据直接进 dataModel） |
| `text` | 段落数组 | AG-UI 切成 delta 逐块流；A2UI 拼成 Markdown |
| `state` / `patch` | 初始共享状态 / RFC 6902 补丁 | AG-UI 的 `STATE_SNAPSHOT` / `STATE_DELTA` |
| `artifacts` | 产物描述数组（chart / table / markdown / image） | AG-UI 用 `CUSTOM artifact.render` 下发 |
| `ui` | `{ kind: 'metric' \| 'form' \| 'doc', ... }` | A2UI 按 kind 选一套组件骨架 |

三种 `ui.kind` 覆盖了绝大多数回答形态：`metric` 数据看板（图表/表格可切换）、
`form` 可编辑表单（点单/审批）、`doc` 图文长文（周报/解释）。

### 11.3 事件帧怎么排（这张表可以直接照抄）

| 相对时刻 | 事件 | 为什么放这儿 |
| --- | --- | --- |
| 0 | `RUN_STARTED` | 前端进入 running，并清掉上一轮残留 |
| +80 / 步 | `STEP_STARTED` | 让用户看见「在做什么」，不是黑盒等待 |
| 步内 | `TOOL_CALL_START → ARGS ×2 → END → RESULT` | 参数故意分两片下发，验证前端拼接 |
| 步末 | `STEP_FINISHED` | 步骤收尾，界面打勾 |
| 文本前 | `STATE_SNAPSHOT` | 共享状态先落地，后面的补丁才有基底 |
| 文本段 | `TEXT_MESSAGE_START → CONTENT ×N → END` | 按 14 字切块，模拟 token 流 |
| 文本后 | `CUSTOM artifact.render × N` | 图 / 表 / 文案按到达顺序插进时间轴 |
| 收尾 | `STATE_DELTA` → `RUN_FINISHED` | 补丁最后到，界面能高亮「本轮改了什么」 |

这不是规范强制的顺序，而是一条**能同时演示文本流、工具、状态、产物**的最小路径。
真机上文本与产物可以并行（不同 `messageId` / 不同分支），归约器本来就支持。

### 11.4 换成真后端只改一处

```js
// 离线演示：本地规则路由
const { answer, frames } = buildTurn(input, { surfaceId: 'chat_1' })

// 接真后端：一次请求 + 读 SSE，事件仍走同一个 emit
const transport = createFetchTransport({ url: '/api/agent' })
await transport.run(
  buildRunRequest({ messages: [{ role: 'user', content: input }] }),
  { onEvent: emit },
)
```

`applyAgUiEvent`、页面渲染、产物分发、`useAgUiChat` 的播放调度**全部不动**。
A2UI 侧同理：把后端返回的 JSONL 逐行 `applyA2uiMessage` 即可。

### 11.5 多轮与并发：三个 id 别搞混

| id | 生命周期 | 搞错的后果 |
| --- | --- | --- |
| `threadId` | 整个会话复用 | 每轮新建 → 上下文丢失，续聊断片 |
| `runId` | 每轮一个 | 复用 → 事件表分不清哪条属于哪轮 |
| `surfaceId` | 每个 A2UI 界面一个 | 复用 → 新界面覆盖旧界面，历史切不回来 |

页面约定：同一时刻只播一轮（播放中发送按钮禁用），历史轮次的 `log` / `run` 冻结保留、可随时回看。
要支持并发，把每轮的 `cursor` 独立调度即可 —— 归约器是无状态的，互不影响。

### 11.6 演示页上的四条入口

| 区域 | 数据来源 | 讲什么 |
| --- | --- | --- |
| 上半部分「运行控制台」 | `aguiScenarios.js` 预录帧表 | 协议长什么样：人工确认、错误重试、并行工具 |
| 下半部分「对话式问答」 | `POST /api/agent/run` → `backend/agent/runAgent()` | 实际怎么用：输入决定内容，多轮复用线程 |
| 案例库「在对话中提问」 | 同上 → `backend/agent/workCaseChat.js` 案例路由 | 实战案例也能从输入框触发，且人工确认在对话里完成 |
| 第三排「随便问（基础应答）」chips | 同上 → `backend/agent/generalAnswer.js` | 任意输入都有结构化回答，A2UI 侧也照样长出一块界面 |

A2UI 页同理：上「脚本逐帧播放」讲一条流怎么成型，下「对话式生成」讲输入怎么决定界面结构。

**为什么要有第三条**：只有「载入播放」时，案例是死的 —— 用户能看，但不能问。
`backend/agent/workCaseChat.js` 补上了这一环：说话 → 命中案例 → 出同一份过程，差别在于它进入多轮上下文、
人工确认由对话里的按钮落定、A2UI 的按钮动作会真的收到增量回复（`replies`）。

**为什么要有第四条**：前三条都是「命中才有的答案」。用户随手打一句没准备过的话，
旧版会回一张能力清单（「我暂时没有对应的数据源」），演示里等于冷场。
基础应答让**所有输入**都走同一条推理流水线，见 §11.7。

四类输入走哪条路（服务端 `runAgent()` 里的判断顺序）：

| 输入 | 命中判断 | 产出 |
| --- | --- | --- |
| 案例原话 / 案例触发词 | `matchAguiCase` / `matchA2uiCase` | 该案例的帧表 / 消息脚本（重绑 threadId / runId / surfaceId） |
| 精准问题（营收 / 趋势 / 售后 / 发布 / 周报…） | `backend/agent/intents.js` 的 `classifyIntent` | 服务端查 `DATASETS` 生成一份 `answer` → 两种协议 |
| 其余一切输入 | `generalAnswer.buildGeneralAnswer` | 主题词 + 10 类问法框架 + 4 条要点 + 产物 / 界面 |
| 带 `/general` 或「通用：」前缀 | `isGeneralRequest` | 跳过前两层，强制走基础应答 |

触发词写在案例数据的 `keywords` 字段里，**挑词规则**：够具体、彼此不重叠、
别放「数据 / 帮我」这类泛词 —— 放进去会把上面那层精准意图抢走。
单测里钉了两个方向：`AGENT_EXAMPLES` 那 5 句通用示例必须一个案例都不命中，
`GENERAL_EXAMPLES` 那 6 句「随便问」必须一个案例 / 精准意图都不命中。

### 11.7 基础应答：不管问什么，都给一份有内容的回答

旧版的兜底是一句「这个问题我暂时没有对应的数据源，我可以回答三类问题……」——
固定文案 + 能力清单，看起来像回答，其实是把请求挡回去了。
`generalAnswer.js` 把兜底换成一套**可复用的基础能力**：

| 能力 | 做什么 | 为什么不省 |
| --- | --- | --- |
| 输入解析 | 归一化、去礼貌前缀、抽主题词与数字、限长 400 字 | 关键词来自用户原话，回答才贴题 |
| 确定性计算 | 四则 + 括号 + 一元负号，手写递归下降解析器 | 能算准的别让模型猜；用户输入绝不能交给 `eval` |
| 问法路由 | 计算 / 闲聊 / 归因 / 对比 / 决策 / 清单 / 方案 / 解释 / 盘点 / 综合 | 「为什么」和「怎么做」需要的框架完全不同 |
| 结构化框架 | 每类 4 条可执行要点，主题词插进正文 | 给方法论，而不是「我理解你的问题」这类空话 |
| 前提与追问 | 明说没有业务数据、列出还缺什么、给可继续追问的方向 | 不编数字，也不把话聊死 |
| 双协议出口 | 同一份 `answer` → AG-UI 帧表 + A2UI `doc` 界面 | 界面不该知道答案来自哪一层 |

流水线是纯函数：无网络、无随机、不读时间，因此**同一句输入两次结果完全一致**，
可以录制、回放、单测、审计。文件头注释把每一步写全了，这里只给调用形状：

```js
import { analyzeUtterance, buildGeneralAnswer } from '@/features/agent-ui/backend/agent/generalAnswer.js'
import { toAguiFrames, toA2uiMessages } from '@/features/agent-ui/shared/encoder.js'

const ctx = analyzeUtterance('怎么带新人')
// { shape: 'how', topics: ['带新人'], chars: 5, calc: null, truncated: false, ... }
const answer = buildGeneralAnswer('怎么带新人')
toAguiFrames(answer)    // 约 53 帧：工具卡 → 文本分片 → 产物 → STATE_DELTA → RUN_FINISHED
toA2uiMessages(answer)  // 3 条消息：createSurface + updateComponents + updateDataModel（A2UI 1.0 信封）
```

四条刻意的纪律：

| 纪律 | 不守的后果 |
| --- | --- |
| 不编业务数据 | 演示里出现查不到的金额 / 日期，接真后端后结论对不上，信任直接归零 |
| 主题词必须来自输入 | 所有问题拿到同一份模板，「不管问什么」退化成「不管问什么都一样」 |
| 计算不用 `eval` / `Function` | 用户输入变成代码执行面；除零与残缺括号要正面回话，不能漏出 NaN |
| `STATE_DELTA` 用 `add` 到根路径 | `/a/b` 这类父路径不存在时补丁会被静默跳过，界面还以为生效了 |

换成真 LLM 时，只把「框架填充」那一段换成模型 / 检索结果，`answer` 形状、
事件顺序、A2UI 组件结构都可以原样保留 —— 这正是 §11.2「先有答案，再有协议」的价值。

---

## 12. 页面怎么用：顺序、配置与自检

两个页面都是**零配置可跑**：不需要 API key、不用起后端，`npm run dev` 打开就能玩。
下面按「第一次进来该怎么点」的顺序写，每一步都标了它对应的协议概念。

### 12.1 `/ag-ui` 知识流程页建议按这个顺序看（8–12 步在 `/ag-ui-cases`）

| 步骤 | 操作 | 应该看到 | 对应概念 |
| --- | --- | --- | --- |
| 1 | 选「订单诊断」→ 点播放 | 文字逐块出现，中间夹一张工具卡 | 文本按 `messageId` 归并、工具参数分片拼接 |
| 2 | 点「单步」慢慢推 | 一次只前进一个事件 | 事件是最小单位，不是一次性响应 |
| 3 | 看右栏「事件检查器」 | 类型着色 + `+Nms` 时刻 + 八组占比 | 事件分组：生命周期 / 文本 / 工具 / 推理 / 状态 / 活动 / 子代理 / 特殊 |
| 4 | 看下方「共享状态」 | JSON 从空到有，补丁标签高亮 | `STATE_SNAPSHOT` 全量 + `STATE_DELTA` 补丁 |
| 5 | 切「人工确认」→ 播放 → 点批准 | 跑到一半挂起，批准后继续 | HITL：挂起不是假确认，要 resume 第二段流 |
| 6 | 切「错误重试」 | `RUN_ERROR` 后已收到的内容仍在 | 失败要保留现场，不能白屏 |
| 7 | 切「富内容周报」→ 播放 | 文字后依次出现图表 / 封面 / 结论 | 产物只下发描述，渲染器由宿主决定 |
| 8 | 到 `/ag-ui-cases` 点示例或自己输入 | 现场生成一轮回答，可连续追问 | 换真后端后的真实形态 |
| 9 | 案例对话页点第二排「实战案例」chips | 用案例那句话提问，工具链 / 状态 / 产物全出 | 案例路由：命中案例就走案例帧表 |
| 10 | 案例对话页财务案例里点「确认并提交」 | 挂起后接第二段流，助手继续说话 | HITL 在对话里同样要真挂起 |
| 11 | 案例对话页「实战案例库」点任意卡片 | 带 `?case=` 回流程页载入该脚本 | 10 个真实工作场景（含三个必须人工确认的） |
| 12 | 点第三排「随便问」或输入任意一句 | 工具卡 + 4 条贴题要点 + 产物提纲，标签变「通用应答 · 某类」 | 基础应答：没命中前两层也不会冷场（带 `/general` 可强制走） |

想看细节就 0.5× 倍速 + 单步 —— 「工具调用夹在两条消息中间」这件事只有慢放才看得清。

### 12.2 `/a2ui` 知识流程页建议按这个顺序看（8 步后在 `/a2ui-cases`）

| 步骤 | 操作 | 应该看到 | 对应概念 |
| --- | --- | --- | --- |
| 1 | 选「咖啡点单」→ 点播放 | 界面分 3~4 批长出来 | `createSurface` → `updateComponents` → `updateDataModel` |
| 2 | 点「上一条」回到第 2 帧 | 只有骨架、没有值 | 结构先行、数据后到，空态自己兜底 |
| 3 | 改「取餐人」、拖甜度 | 值只在本地 dataModel 变 | 组件不存值，值走 `{ "@path": ... }` 绑定 |
| 4 | 点「提交订单」 | 下方出现「客户端 → Agent」动作日志 | 动作只回传 name + context，界面变化来自后端增量消息 |
| 5 | 看右栏消息流 | 每行一条消息 + 教学注解，可点击跳转 | 界面 = 一串可回放的消息 |
| 6 | 切「经营分析」 | 图表与表格可切换、可导出 CSV | 一份数据两种视图，切换不回传后端 |
| 7 | 切「运行看板」看末尾 | 出现黄色占位块 | 未登记组件被白名单拦下（降级而不是崩） |
| 8 | 到 `/a2ui-cases` 输入自定义问题 | 现场拼出一块新界面，历史可切回 | 换真后端后的真实形态 |
| 9 | 案例对话页点第二排「实战案例」chips | 直接生成那个岗位的界面（报销 / 审批 / OKR…） | 案例路由：同一句原话在对话里也能用 |
| 10 | 案例对话页报销界面点「提交审批」 | 界面状态当场变「已提交 · EXP-77121」 | 按钮动作 → Agent 增量 `updateDataModel`（不重发结构） |
| 11 | 案例对话页「实战案例库」按岗位筛选 | 10 个业务界面，点卡片带 `?case=` 回流程页 | 真实业务里该用哪些组件、怎么绑数据 |
| 12 | 点第三排「随便问」任意一句 | 标题 / Markdown 提纲 / 标签 / 动作一整块界面 | 基础应答也走同一套消息，没有「暂无组件」 |

### 12.3 要接真后端时，只配这三处

**① 端点** —— 页面上「真实端点」输入框直接填，或改 `useAgUiRun` 里 `endpoint` 的默认值。

**② 开发期代理** —— 同源避免 CORS，`vite.config.js`：

```js
server: {
  proxy: {
    '/api/agent': {
      target: 'http://127.0.0.1:8787',
      changeOrigin: true,
      // SSE 必须关缓冲，否则事件会在代理层攒着一次性下发
      headers: { 'X-Accel-Buffering': 'no' },
    },
  },
}
```

**③ 响应头** —— 后端按这个发，缺一条就可能变成「一次性刷出」：

```
Content-Type: text/event-stream; charset=utf-8
Cache-Control: no-cache, no-transform
Connection: keep-alive
X-Accel-Buffering: no
```

鉴权放 `Authorization` 头（`createFetchTransport({ url, headers })`），不要塞进 query string。

### 12.4 环境与开关（这一版没有必填项）

| 项 | 是否必填 | 说明 |
| --- | --- | --- |
| 后端地址 | 否 | 不填就走本地预录 + 本地规则，全部功能可演示 |
| API key | 否 | 前端永不持有模型 key；真机上由后端代理 |
| 环境变量 | 否 | 两个页面不依赖 `import.meta.env` |
| 浏览器要求 | — | 需要 `fetch` + `ReadableStream`，现代浏览器均满足 |

### 12.5 搬到自己项目：按这个顺序做

1. **复制目录**：整个 `src/features/agent-ui/`（`frontend/` + `backend/` + `shared/` 三层都带走；页面只从 `frontend/` 取符号）；
2. **装依赖**：`react antd @ant-design/icons echarts react-markdown remark-gfm`；
3. **接 echarts**：把 `ChartView.jsx` 里的 `@/lib/echarts` 换成自己的按需注册入口；
4. **改样式变量**：`agent-ui.scss` 只用 `--c-*`，换主题改这一层就够；
5. **换组件库（可选）**：只改 `A2uiSurface.jsx` 的组件映射（对照 10.5 的映射表）；
6. **挂路由**：照 `src/pages/AguiDemo`、`src/pages/A2uiDemo` 复制两个页面；
7. **接后端**：把 `buildTurn` 换成请求 + SSE（11.4 节），其余不动；
8. **跑守卫**：把 `tests/unit/agent-ui.test.mjs` 一起带走，改实现前先让它绿。

### 12.6 自检判据（按顺序打勾，任一条不过就别上线）

- [ ] 点播放后事件**逐条**出现，不是一次性刷出（否则代理缓冲没关）
- [ ] 两条消息交错到达时正文不串台（按 `messageId` 归并了没）
- [ ] 工具卡上的参数是**完整合法 JSON**（分片拼完了没）
- [ ] `RUN_ERROR` 后已有内容还在，且有重试入口
- [ ] 人工确认会真的挂起，批准后才继续
- [ ] A2UI 未登记组件渲染成占位块，而不是整页崩
- [ ] 表单改一个字段，其它字段不丢（`updateDataModel` 按 `path` 合并，不是整模替换）
- [ ] 图表切表格数据一致、导出 CSV 中文不乱码
- [ ] 第二轮问答的界面不覆盖第一轮（`surfaceId` 递增了没）
- [ ] Console 零报错（含 React key / 受控组件警告）

---

## 13. 安全与性能清单

| 风险 | 后果 | 正确做法 |
| --- | --- | --- |
| 幻觉出未登记组件 | 白屏或加载外部 iframe | catalog 白名单 → 占位块 |
| 图片 URL 用 `javascript:` | 点击即执行脚本 | `isSafeUrl` 只放 http/https/data:image |
| 组件互相引用成环 | 递归爆栈 | 深度上限（本仓库 24） |
| 上千组件 / 超大数组 | 主线程卡死 | 消息条数与数组长度限流（宿主侧） |
| 伪造动作名 | 越权操作 | 后端做 action 白名单 + 权限校验 |
| 数据里夹带隐私 | 日志泄漏 | 动作日志脱敏 |

要点：**白名单必须在渲染器，不在提示词里。** 提示词只是「请模型配合」，安全边界在代码。

性能上还有三条经验：

1. 结构分批下发（骨架先到），首屏可用时间明显更短；
2. 改数据只发 `updateDataModel`，别重发整棵树（否则流式体验退化成整屏闪烁）；
3. 事件日志要截断（本仓库上限 500 条），长连接别无限增长。

---

## 14. 排错手册

| 现象 | 大概率原因 |
| --- | --- |
| 事件一次性全部出现 | 反向代理开了 gzip / 缓冲，缺 `X-Accel-Buffering: no` |
| 页面一直「运行中」 | 后端没有发 `RUN_FINISHED`；或连接被中间层断开 |
| 文本串台 / 覆盖 | 按顺序归并没有按 `messageId` 归并 |
| 工具参数 `JSON.parse` 失败 | 忘了把 `TOOL_CALL_ARGS` 的 `delta` 拼完再解析 |
| A2UI 界面空白 | 没收到 `createSurface`；或根组件 id 对不上（1.0 要求组件列表里有 id 为 `root` 的组件） |
| 某个组件消失 | 类型不在 catalog 里，被白名单拦了（页面会显示占位块） |
| 表单改一个字段其它字段清空 | `updateDataModel` 的 `path` 指到了根（`/`），整模被替换 |
| 列表只渲染一条 | template 的 `path` 指向的不是数组（1.0 写法 `{ componentId, path }`） |
| 图表区域一片空白 | 容器高度为 0（`height` 没给 / flex 子项未撑开），或分类与系列都是空数组 |
| 图表数值全 0 | 绑定的 `series[].data` 是字符串数组且带单位（`"12万"`），`Number()` 失败后兜成 0 |
| 表格列错位 / 少一列 | 列的 `key` 与行对象字段不一致；`toTableModel` 用的是 `s0/s1…` 而不是系列名 |
| 导出的 CSV 中文乱码 | 少了 UTF-8 BOM（`exportCsv` 已内置，自写导出时要补 `\uFEFF`） |
| Markdown 里的 HTML 不生效 | 这是预期行为：渲染器不开裸 HTML，属于安全设计而非 bug |
| 产物卡片不出现 | `CUSTOM` 的 `name` 不是 `artifact.render`，或 `value.kind` 不在支持列表 |

---

## 15. 验收清单与文件索引

上线前逐条打勾：

- [ ] curl 能看到事件逐条到达，不是一次性刷出
- [ ] 两个 `messageId` 并发输出不串台
- [ ] 工具调用参数分片能拼成合法 JSON
- [ ] `RUN_ERROR` 后界面保留已完成内容并有重试入口
- [ ] 人工确认能挂起并 resume（不允许「假确认」）
- [ ] A2UI 未登记组件渲染成占位块
- [ ] 图片 / 链接协议校验生效（含 `data:text/html` 被拒）
- [ ] 递归深度与消息条数有上限
- [ ] 动作有后端二次校验
- [ ] 日志脱敏
- [ ] 图表 / 表格用的是同一份数据（切视图不重新请求）
- [ ] 导出的 CSV 用 Excel 打开中文不乱码
- [ ] Markdown 里的 `<script>` 只显示为文本
- [ ] 超出上限的数据被截断而不是卡死（分类 24 / 系列 6）
- [ ] 问答第二轮不覆盖第一轮界面（`surfaceId` 递增）
- [ ] 播放中的发送按钮是禁用的（同一时刻只播一轮）

文件索引：

| 关注点 | 文件 |
| --- | --- |
| AG-UI 事件归约 | `src/features/agent-ui/frontend/protocol/aguiEvents.js` |
| SSE 解码 / fetch / 回放 | `src/features/agent-ui/frontend/protocol/aguiTransport.js` |
| 运行状态 Hook | `src/features/agent-ui/frontend/hooks/useAgUiRun.js` |
| A2UI 消息归约 | `src/features/agent-ui/frontend/protocol/a2uiMessages.js` |
| 数据绑定 / template | `src/features/agent-ui/frontend/protocol/a2uiBindings.js` |
| 组件白名单 | `src/features/agent-ui/frontend/protocol/a2uiCatalog.js` |
| 渲染器 | `src/features/agent-ui/frontend/views/A2uiSurface.jsx` |
| 图表规格 → option / 表格模型 | `src/features/agent-ui/frontend/protocol/chartSpec.js` |
| 图表 / 视图切换 / 表格 / 文案 | `src/features/agent-ui/frontend/views/ChartView.jsx`、`DataView.jsx`、`DataTable.jsx`、`MarkdownText.jsx` |
| 产物分发器（AG-UI 用） | `src/features/agent-ui/frontend/views/ArtifactView.jsx` |
| 预录脚本（AG-UI 5 份 / A2UI 5 份） | `src/features/agent-ui/backend/data/scenarios/aguiScenarios.js`、`a2uiScenarios.js` |
| 实战案例（AG-UI 8 份 / A2UI 8 份） | `src/features/agent-ui/backend/data/workCases/aguiWorkCases.js`、`a2uiWorkCases.js` |
| 案例路由：让案例也能从对话框触发 | `src/features/agent-ui/backend/agent/workCaseChat.js` |
| 案例库卡片组件（两页共用） | `src/features/agent-ui/frontend/views/WorkCaseGallery.jsx` |
| 问答：意图路由 + 双协议出口 | `src/features/agent-ui/backend/agent/intents.js` |
| 问答：基础应答（任意输入都有回答） | `src/features/agent-ui/backend/agent/generalAnswer.js` |
| 问答：多轮播放 Hook（含 HITL 续跑） | `src/features/agent-ui/frontend/hooks/useAgUiChat.js` |
| 演示页（含问答面板） | `src/pages/AguiDemo/`（`index.jsx` / `ChatPanel.jsx` / `DocsTabs.jsx`）、`src/pages/A2uiDemo/` |
| 单测（41 个用例，含 20 个实战案例、案例路由与基础应答自检） | `tests/unit/agent-ui.test.mjs` |

---

## 16. 实战案例库：20 个可以对着抄的场景

前 15 章讲的是「协议怎么写对」，这一章回答另一个问题：**实际工作里该怎么用**。

两个演示页各带一套案例库（AG-UI 10 个、A2UI 10 个），都在页面下方，按岗位分组筛选。
每张卡两个按钮：「载入播放」把它塞进上方运行台（逐帧看协议细节），
「在对话中提问」把它丢进对话输入框（按真实用法问一遍，人工确认也在对话里点）——
同一份数据两条入口，详见 §16.5。

| 文件 | 内容 | 规模 |
| --- | --- | --- |
| `src/features/agent-ui/backend/data/workCases/aguiWorkCases.js` | 8 份 AG-UI 帧表（含 2 份带人工确认与续跑） | 每份 23~33 个事件 |
| `src/features/agent-ui/backend/data/workCases/a2uiWorkCases.js` | 8 份 A2UI 消息脚本（含 5 份带动作回复） | 每份 3~4 条消息 |
| `src/features/agent-ui/frontend/views/WorkCaseGallery.jsx` | 案例库卡片（两页共用，只负责展示与回调） | 分组从数据派生 |
| `src/features/agent-ui/backend/agent/workCaseChat.js` | 案例路由：一句话 → 该案例的帧表 / 消息脚本（含 id 重绑与续跑） | 16 条原话 + 触发词 |
| `tests/unit/agent-ui.test.mjs` | 案例自检：时间轴、首尾闭合、工具参数、悬空引用、动作与回复对齐、对话命中 | 6 个用例覆盖 20 份 |

### 16.1 AG-UI 的 10 个场景（过程型：对话 + 工具 + 状态 + 确认）

| 案例 | 岗位 | 真实痛点 | 用到的能力 | 形状 |
| --- | --- | --- | --- | --- |
| 客服 · 签收未收到 | 客服与运营 | 「已签收没收到」占客服三成工时，要同时翻工单、物流、聊天记录 | 工具链 ×2 · 状态补丁 · 可复制回复文案 | 33 事件 |
| 运维 · 支付成功率下跌 | 研发与运维 | 告警来了要翻监控、日志、发布记录三个系统，定位慢于止血 | 并行工具 ×3 · 时序图产物 · 结论归档 | 32 事件 |
| 财务 · 差旅报销审批 | 财务与审批 | 逐张对票据、对制度，超标项还要回头找员工 | OCR · 制度校验 · **HITL + resume/reject** | 31 事件 + 续跑 16 / 驳回 8 |
| 会议 · 纪要转待办 | 客服与运营 | 会后整理 40 分钟起，待办常漏人漏时间 | 转写 · 结构化表格产物 · 文档回写 | 26 事件 |
| 数据 · 自然语言取数 | 数据与分析 | 业务提需求要排期，「取个数」平均等 1.5 天 | 元数据工具 · SQL 生成 · 图表 + 表格双视图 | 26 事件 |
| 法务 · 合同条款审查 | 财务与审批 | 十几页合同，业务方看不出「net 60 + 单方解约」的坑 | 条款解析 · 模板比对 · **HITL 对外发信** | 23 事件 + 续跑 17 / 驳回 7 |
| 研发 · PR 代码评审 | 研发与运维 | 意见散在 diff 里，小问题占满评论，真问题被埋 | diff 工具 · 静态检查 · 分级意见 | 27 事件 |
| 供应链 · 补货决策 | 数据与分析 | 补货靠经验，爆款断货与慢销积压同时存在 | 库存 + 预测双工具 · 双系列图 · 采购草稿 | 27 事件 |
| 售后 · 争议退款审核 | 客服与运营 | 退款要人工翻订单、核对时效与风控，涉及资金又不能自动放行 | 风控查档 · SLA 校验 · **HITL 双续跑** | 32 事件 + 续跑 17 / 驳回 9 |
| 研发 · 发布前回归 | 研发与运维 | 发布前要翻流水线、对性能基线，任何一项没过都得有人拍板 | 并行工具 · 失败重试 · 图表产物 · 阻断判定 | 40 事件 |

每个案例都遵守同一副骨架，抄的时候别打乱顺序：

```
RUN_STARTED
  STEP_STARTED 读取/收集 → TOOL_CALL_* → STEP_FINISHED
  STEP_STARTED 判断      → TEXT_MESSAGE_*（讲结论）→ STEP_FINISHED
STATE_SNAPSHOT（结构化结果）
CUSTOM artifact.render（图表 / 表格 / 文案，按需 0~2 个）
STATE_DELTA（把结论写回共享状态）
CUSTOM 业务钩子（工单转组 / 创建草稿 / 升级告警）
RUN_FINISHED
```

挂起型（报销、合同）把最后两行换成 `STEP_STARTED 等待确认` + `CUSTOM hitl.interrupt`，
**不发 `RUN_FINISHED`、也不关步骤** —— 这是「真挂起」与「假确认」的唯一区别。

### 16.2 A2UI 的 10 个场景（界面型：表单 / 审批 / 看板 / 图文）

| 案例 | 岗位 | 真实痛点 | 用到的组件 | 规模 |
| --- | --- | --- | --- | --- |
| 报销 · 差旅费用填报 | 财务与审批 | 员工在三个系统之间抄金额，科目选错要退回重填 | TextField · MultipleChoice · CheckBox · DateTimeInput | 4 消息 + 2 回复 |
| 审批 · 采购申请 | 财务与审批 | 审批人只看到金额，看不到比价与预算占用 | Markdown · DataTable · Button ×2 | 3 消息 + 2 回复 |
| 管理 · 季度 OKR 看板 | 数据与分析 | OKR 写在文档里，季度末才发现跑偏 | List + template · Progress · Tag | 3 消息 |
| 招聘 · 候选人对比 | 客服与运营 | 面试记录散在三个人手里，比较只能凭印象 | DataTable · Markdown · Button | 3 消息 + 1 回复 |
| 供应链 · 库存健康看板 | 数据与分析 | 只看总量，看不到谁在断货、谁在积压 | DataView（图 ⇄ 表）· List + template · Tag | 3 消息 |
| 客服 · 建议回复编辑 | 客服与运营 | 话术在文档里，复制粘贴再改，改完忘了留存 | Markdown · TextField(longText) · Button ×2 | 3 消息 + 1 回复 |
| 营销 · 活动图文生成 | 内容与增长 | 一版文案改八遍，主图和文案还对不上 | Image(cover) · Markdown · Row + template · Button ×2 | 3 消息 + 1 回复 |
| 人事 · 新人入职清单 | 内容与增长 | 入职事项靠群里 @，漏办账号权限最影响第一天 | List + template · CheckBox · Progress | 3 消息 |
| 运营 · 周末值班调整 | 客服与运营 | 排班表在群里传来传去，谁还缺人、谁不能连夜班全靠人记 | DataTable · MultipleChoice · Button ×2 | 3 消息 + 2 回复 |
| 风控 · 预警处置台 | 数据与分析 | 告警散在多个规则里，看板只报数不给动作 | Markdown · DataTable · Button ×3 | 3 消息 + 3 回复 |

它们刻意覆盖了白名单里的全部交互件：`TextField` / `MultipleChoice` / `CheckBox` / `Slider` /
`DateTimeInput` / `Button` / `Progress` / `DataTable` / `DataView` / `Image`。
需要哪个控件，直接去对应案例里找现成写法，比查 API 快。

### 16.3 抄到自己项目的四步

1. **挑最像的案例**，把 `tool` / `fetch` 的名字和字段换成你的接口，文案换成你的业务话术；
2. **保留顺序**：先工具后结论、步骤成对、产物在文本之后 —— 这三条别为了「好看」调整；
3. **把挂起补上**：涉及钱、对外发信、不可逆操作，一律 `hitl.interrupt` + `resume` / `reject` 两段流；
4. **换成真后端**：删掉预录帧表，改成 `createFetchTransport({ url }).run(request, { onEvent })`，
   归约器、渲染器、产物分发一行都不用改（案例脚本与真后端产出的帧表是同一种数据结构）。

A2UI 那边同理：把 `surfaceId` 换成语义名（`expense` / `approval` / `stock`），
组件 id 保持「用途_位置」的命名（`amountField` / `alertRow`），
数据全部走 `updateDataModel`，别在组件 props 里写死文案 —— 否则换语言、换用户都得改脚本。

### 16.4 案例里刻意做的几个选择

| 选择 | 原因 |
| --- | --- |
| 客服案例**不做** HITL | 回复话术可撤回，拦一道确认只会让客服多点一次 |
| 报销 / 合同**必须** HITL | 一个动钱、一个对外发信，错了不可逆；`resume` 与 `reject` 各自是独立事件流 |
| 运维案例一次发 3 个工具 | 真实排查就是并行取信号；前端只需按 `toolCallId` 归并，不用串行等 |
| 取数案例带「生成的 SQL」产物 | 业务方要能复核口径，黑盒答案没人敢用 |
| OKR / 库存 / 入职用 `template` | 条目数由数据决定，加一条不用改脚本、不用发新组件 |
| 审批面板用 `DataTable` 而非 `Markdown` 表格 | 比价数据要能排序、导出，Markdown 只能看 |
| 活动图文把封面放第一位 | A2UI 的组件顺序就是阅读顺序，封面在后面等于没有 |

### 16.5 案例也能进对话（不是只能「看回放」）

案例只做成「点一下播一遍」是半成品：能看，不能问。所以每个案例多挂了一条入口 ——
**对话输入框里说同一句话，回答就是它**。三条入口共用同一份案例数据，谁都没有第二份文案。

| 入口 | 触发方式 | 你会看到 | 实现位置 |
| --- | --- | --- | --- |
| 载入播放 | 案例卡「载入播放」 | 进上方运行台逐帧播，适合讲协议细节 | `AguiDemo/index.jsx` → `useAgUiRun.start()` |
| 在对话中提问 | 案例卡第二个按钮 / 对话栏第二排 chips | 用这句话提问，按案例过程现场演一遍 | `workCaseChat.js` → `useAgUiChat.ask()` |
| 自己输入 | 输入框自由输入 | 命中触发词走案例；命中精准意图走演示数据；其余走基础应答 | `matchAguiCase` / `matchA2uiCase` / `generalAnswer.js` |
| 随便问 | 对话栏第三排 chips / 任意一句话 | 4 条贴题要点 + 工具卡 + 产物 / 界面，不再有「暂无答案」 | `generalAnswer.js` → `buildTurn()` |

实现要点（这四条少一条就会出问题）：

1. **id 必须重绑**：帧表里的 `threadId` / `runId`、消息里的 `surfaceId` 都是预录时写死的，
   对话里每轮都是新 run / 新 surface，直接复用会让「本轮」与事件头对不上、历史轮次互相覆盖；
2. **人工确认要在对话里真挂起**：对话里点「确认并提交」→ `resolve(turnId, 'approve')`
   把 `resume` 流接在尾部（`reject` 接 `reject`），而不是弹个 toast 假装处理了；
3. **A2UI 的按钮要真回消息**：点「提交审批」→ 从 `replies[name]` 取增量消息追加到本轮，
   界面状态当场变（只改数据、不重发结构），这才是 A2UI 的交互闭环；
4. **触发词要挑得够具体**：泛词会把通用意图抢走。单测里钉了两条：16 句原话必须各自命中自己，
   `AGENT_EXAMPLES` 那 5 句通用示例必须一个案例都不命中。

---

## 17. 模块地图：每个文件到底负责什么

这一节按「你打开目录会看到什么」逐个解释 27 个文件。**每个文件头部都有一段这样的说明**，
这里是索引版，方便快速定位「要改某件事该动哪个文件」。

### 17.1 协议层（纯函数，零依赖，可在 Node 直接单测）

| 文件 | 负责什么 | 关键导出 | 什么时候会改它 |
| --- | --- | --- | --- |
| `aguiEvents.js` | 把事件流折成界面状态；实现 RFC 6902 补丁 | `createRunState` / `applyAgUiEvent` / `applyJsonPatch` / `summarizeEvent` / `AGUI_EVENT_GROUPS` | 协议升版新增事件类型；补丁语义有问题 |
| `aguiTransport.js` | SSE 增量解码（跨块 / 心跳 / 取消）、fetch 传输、本地回放传输 | `createSseDecoder` / `parseSseStream` / `encodeSseEvent` / `buildRunRequest` / `createFetchTransport` / `createReplayTransport` | 换鉴权方式；网关缓冲导致事件一次性到达 |
| `a2uiMessages.js` | v0.8 / v0.9 两代信封归一、组件邻接表与数据模型归约 | `createSurfaceStore` / `applyA2uiMessage` / `normalizeA2uiMessage` / `pickSurface` / `describeA2uiMessage` | 官方发新版信封；surface 生命周期要改 |
| `a2uiBindings.js` | `{ path }` 求值、`children` 三种写法、`template` 作用域下沉 | `resolveValue` / `resolveChildren` / `resolveActionContext` / `joinPath` | 加新的 children 写法；绑定语义要扩展 |
| `a2uiCatalog.js` | 组件白名单 —— 不是文档，是**运行时许可表** | `A2UI_CATALOG` / `catalogList` / `isCatalogComponent` / `isSafeUrl` | 加一个自定义组件；放宽 URL 协议 |
| `chartSpec.js` | 一份 `categories + series` → ECharts option 与表格模型 | `normalizeChartSpec` / `buildChartOption` / `toTableModel` / `isEmptyChart` | 图表类型不够用；上限要调（分类 24 / 系列 6） |
| `backend/agent/intents.js` | 服务端业务层：关键词表 / 意图路由 / 回答模板（数值从 `DATASETS` 算） | `INTENTS` / `classifyIntent` / `buildAnswer` / `AGENT_INTENTS` | 加一类问法；改业务数值只动 `backend/data/datasets.js` |
| `backend/agent/turn.js` + `shared/encoder.js` | 回合编排：一份答案编码成 AG-UI 帧 / A2UI 消息（协议契约，两侧共用） | `buildTurn` / `toAguiFrames` / `toA2uiMessages` | 改事件顺序；新增协议出口 |
| `backend/agent/index.js` | Agent 服务门面：三层路由 + HITL 续跑（对应 `POST /api/agent/run`） | `runAgent` / `resumeAgent` | 接真 LLM / 检索；加一层路由 |
| `generalAnswer.js` | 基础应答引擎：任意输入 → 贴题的结构化回答（解析 / 安全计算 / 10 类问法 / 4 条要点 / 前提与追问） | `analyzeUtterance` / `buildGeneralAnswer` / `isGeneralRequest` / `GENERAL_SKILLS` / `GENERAL_EXAMPLES` | 加一类问法框架；把「框架填充」换成真 LLM / 检索 |

### 17.2 React 层（渲染与状态）

| 文件 | 负责什么 | 关键导出 | 什么时候会改它 |
| --- | --- | --- | --- |
| `A2uiSurface.jsx` | A2UI 渲染器：白名单查表 → antd 组件；三条硬规则（白名单 / 深度上限 24 / URL 校验） | `A2uiSurface` | 换组件库；加组件映射 |
| `useAgUiRun.js` | 运行状态 Hook：回放与真实端点共用一套归约；暂停 / 单步 / resume | `useAgUiRun` | 需要「重连 / 断线续传」 |
| `useFramePlayback.js` | 通用帧回放：只暴露 `index`，页面自己 `slice` 派生可见内容 | `useFramePlayback` | 播放节奏要按内容自适应 |
| `useAgUiChat.js` | 多轮问答播放：`threadId` 复用、`runId` 递增、播放中禁发、案例轮次的人工确认续跑 | `useAgUiChat` | 要支持并行两轮 / 打断 |
| `ChartView.jsx` | ECharts 渲染（走 `@/lib/echarts` 唯一注册点，按需注册） | `ChartView` | 换图表库 |
| `DataView.jsx` | 图表 ⇄ 表格切换 + 导出 CSV（偏好存本地，不回传后端） | `DataView` | 加第三种视图（如「卡片」） |
| `DataTable.jsx` | 表格 + UTF-8 BOM CSV 导出（Excel 双击不乱码） | `DataTable` | 列宽 / 分页要可配 |
| `MarkdownText.jsx` | 长文案渲染（react-markdown + gfm，**禁裸 HTML**） | `MarkdownText` | 要允许表格外的语法（如公式） |
| `ArtifactView.jsx` | AG-UI 产物分发器：`chart` / `table` / `markdown` / `image` | `ArtifactView` | 新增产物 kind |
| `CodeBlock.jsx` | 演示页的代码块（复制按钮 + 最大高度） | `CodeBlock` | 不需要改（非必需件） |
| `WorkCaseGallery.jsx` | 实战案例库卡片：分组筛选、痛点 / 能力 / 示例输入、载入回调 | `WorkCaseGallery` | 案例卡要加字段 / 换布局 |

### 17.3 数据与内容（脚本即数据，改它不动逻辑）

| 文件 | 负责什么 | 规模 | 什么时候会改它 |
| --- | --- | --- | --- |
| `aguiScenarios.js` | 五段**协议形状**演示（订单 / 计划 / 人工确认 / 错误 / 富内容） | 5 份，每份 15~40 事件 | 演示要更小更聚焦时 |
| `aguiWorkCases.js` | 八段**实际工作**事件流（客服 / 运维 / 财务 / 会议 / 取数 / 法务 / 研发 / 供应链） | 8 份，23~33 事件 | 换成自己业务的话术 / 加案例 |
| `a2uiScenarios.js` | 五份**协议能力**演示（点单 / 审批 / 看板 / 经营分析 / 图文） | 5 份，3~5 消息 | 演示要更小时 |
| `a2uiWorkCases.js` | 八份**实际工作**界面（报销 / 审批 / OKR / 招聘 / 库存 / 客服 / 活动 / 入职） | 8 份，3~4 消息 | 换成自己业务的表单 / 加案例 |
| `workCaseChat.js` | 案例 → 对话：按 `userText` / `keywords` 命中，重绑 `threadId` / `runId` / `surfaceId`，取 `resume` / `reject` / `replies` | 约 200 行 | 加案例后要配触发词；命中策略要调 |
| `agent-ui.scss` | 渲染器与案例库样式，只用 `--c-*` 主题变量 | 约 460 行 | 换主题 / 调卡片密度 |
| `index.js` | 包的公开出口（整包复制到别的项目时只 import 这里） | 约 70 行 | 新增模块要导出 |

### 17.4 页面与验证

| 文件 | 负责什么 | 备注 |
| --- | --- | --- |
| `src/pages/AguiDemo/index.jsx` | `/ag-ui` 页面骨架：控制台 / 指标 / 事件检查器 / 共享状态 / 文档页签 | 场景选择器 = 内置 5 + 当前案例 |
| `src/pages/AguiCasesDemo/ChatPanel.jsx` | 输入式问答面板（多轮，已迁至案例对话页），本地生成事件流；精准 / 案例 / 随便问三排 chips + 对话内人工确认 | 换真后端只改 `useAgUiChat` 的来源 |
| `src/pages/AguiCasesDemo/index.jsx` | `/ag-ui-cases` 案例对话页：业务场景卡 + 实战案例库 + 对话面板 | 案例卡带 `?case=` 回流程页 |
| `src/pages/AguiDemo/DocsTabs.jsx` | 八页签文档（协议 / 上手 / 配置 / 后端 / 富内容 / 实战案例 / 复用 / 组合） | 内容留中文原文（字段名要对得上官方文档） |
| `src/pages/A2uiDemo/index.jsx` | `/a2ui` 页面骨架：渲染结果 / 消息流 / 当前 JSON / 组件目录 / 文档页签 | 同上 |
| `src/pages/A2uiCasesDemo/ChatPanel.jsx` | 输入式生成面板（一句话 → 一块界面，已迁至案例对话页）；三排 chips + 按钮动作真回增量消息 | 三种 `ui.kind`：表单 / 指标 / 图文 |
| `src/pages/A2uiCasesDemo/index.jsx` | `/a2ui-cases` 案例对话页：业务场景卡 + 实战案例 + 原语图谱 + 对话面板 | 原语脚本不进对话 |
| `src/pages/A2uiDemo/DocsTabs.jsx` | 七页签文档（协议 / 上手 / 渲染器 / 图表图文 / 实战案例 / 复用 / 安全） | — |
| `tests/unit/agent-ui.test.mjs` | 41 个用例：归约 / 传输 / 白名单 / 图表 / 问答 / 20 份案例自检 / 案例路由 / 基础应答任意输入 | 改协议、改案例或改兜底都先跑它 |
| `scripts/ssr-smoke.mjs` | 两页 SSR 冒烟（含案例卡片必须出现在首屏 HTML 里） | 加页 / 改文案要同步断言 |

一句话记法：**`backend/data`（数据）→ `backend/agent`（业务）→ `backend/transport`（传输）→ `shared`（契约/装配）→ `frontend`（协议/client/hooks/views）→ 页面 → 测试**，
越靠上的越稳定、越靠下的越常改。改哪里不确定时，先看这张表，再打开对应文件头部的注释 —— 那里写了「为什么这么设计」。

---

## 增量补记（2026-12-04）

- **<mark>12/03</mark> · Vue 侧协议页**：Vue 子应用新增 <mark>`/ai/ag-ui`、`/ai/ag-ui-cases`、`/ai/a2ui`、`/ai/a2ui-cases` 四页</mark>（`/ai/chat` 为旧入口别名），<mark>协议层用组合式函数重写、场景数据本地内置</mark>，不复用 React 的 catalog 接口。
- **<mark>12/04</mark> · 聊天体验升级**：<mark>`/ag-ui`、`/a2ui` 文档页签组末尾新增「体验升级」（共享 `UpgradeTab`）</mark>；<mark>A2UI 案例对话改为流式吸底自动跟随</mark>（此前只有手动「回到底部」）；<mark>推荐问改为三池轮换并按 id 去重</mark>。
- 本文协议正文未改，仅记录页面侧增量；完整六项能力见 `docs/CHATBOT-FEATURES-REUSE.md`。
