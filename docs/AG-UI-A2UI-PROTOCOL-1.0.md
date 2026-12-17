# AG-UI 1.0 / A2UI 1.0 协议升级说明（官方口径逐条核对）

<!-- doc-time-meta -->
> 🕐 生成时间：2026-12-15 ｜ 最后升级修改：2026-12-15

> **这份文档解决什么**：本仓库的 AG-UI / A2UI 实现是按**官方 1.0 规范**对齐的。这份文档把「官方怎么规定的」「我们怎么落的」「旧代码为什么还能跑」三件事钉在一起，接手的人不用去翻官方站就能判断一段代码该怎么写。
>
> **核对日期**：2026-12-15，逐条对照官方规范页（`docs.ag-ui.com/concepts/events`、`/spec/1.0/events/lifecycle`、`/concepts/interrupts`、`/migrating-to-1-0`）与 A2UI 官方站（`a2ui.org/specification/v1.0-a2ui/`、`/specification/v1.0/schemas`、`/transports`）。
>
> **本文中文直给，不涉及 i18n。**

---

## 0. 一句话结论

- **AG-UI**：1.0 是第一个**有正式规范**的版本，事件模型 **31 种 / 8 家族**。对 0.x 几乎全是**增量**——新字段可选、新事件类型可忽略，所以旧客户端接新流不会白屏。
- **A2UI**：1.0 是**破坏性**的一版。信封名改了（`agent_to_renderer` / `renderer_to_agent`）、动态绑定加了 `@` 前缀、组件信封键也加了 `@`、`updateDataModel.value` 变成必填。**不迁移就是接不上**。
- 本仓库的做法：**AG-UI 双读兼容、A2UI 出协议边界一律发 1.0**。

---

## 1. 版本速查

| | 历史版本 | 当前版本 | 本仓库口径 |
| --- | --- | --- | --- |
| AG-UI 事件模型 | 0.x（无正式规范，靠 SDK 约定） | **1.0**（31 种 / 8 家族，schema 单一真源） | 归约器**双读**，发出**一律 1.0** |
| AG-UI 生命周期 | 「挂起时发个 CUSTOM 就不收尾」 | **run 必须收尾**：`RUN_FINISHED` + `outcome` | 已改：`outcome:{type:'interrupt'}` |
| AG-UI 用量 | 自造 `{prompt, completion}` | **`usage: TokenUsage[]`**（按 provider+model 一条） | 业务层仍是中文口径，**协议边界转官方数组** |
| A2UI 信封 | 0.8 / 0.9（`server_to_client`） | **1.0**（`agent_to_renderer` / `renderer_to_agent`） | 归约器双认，**发出用 1.0** |
| A2UI 动态绑定 | `{path}` / `{literalString}` | **`{@path}` / `{@call}`**，字面量**裸写** | 新生成的界面一律 1.0 写法 |
| A2UI 数据模型 | `dataModelUpdate.contents[]` + `valueString` | **`updateDataModel.value`**（普通 JSON，`null`=删键） | 同上 |
| A2UI MIME | `application/json` | **`application/a2ui+json`** | 常量已定义 |

---

## 2. AG-UI 1.0 事件全表（31 种 / 8 家族）

官方把事件分八族。**家族是「这一组事件在管什么」，不是「实现难度」**。

### 2.1 生命周期（5）

| 事件 | 关键字段 | 说明 |
| --- | --- | --- |
| `RUN_STARTED` | `threadId` `runId` `parentRunId?` `input?` `protocolVersion?` | 流的第一帧。`protocolVersion` **1.0 生产者必填** |
| `RUN_FINISHED` | `threadId` `runId` `result?` `outcome?` `usage?` | 关 run。`outcome` 缺省 = 成功 |
| `RUN_ERROR` | `message` `code?` `usage?` | **唯一**的错误事件（`outcome` 里没有 `"error"` 变体） |
| `STEP_STARTED` | `stepName` | 细粒度步骤开始 |
| `STEP_FINISHED` | `stepName` | 细粒度步骤结束 |

**流的开头只有两种可能**：`RUN_STARTED` 或 `RUN_ERROR`（run 还没开始就失败，比如连不上 Agent）。开头出现别的事件就是**协议违规**。

### 2.2 文本消息（4）

| 事件 | 关键字段 | 说明 |
| --- | --- | --- |
| `TEXT_MESSAGE_START` | `messageId` `role` `name?` | 新消息开始 |
| `TEXT_MESSAGE_CONTENT` | `messageId` `delta` | 增量 token（打字机） |
| `TEXT_MESSAGE_END` | `messageId` | 消息结束 |
| `TEXT_MESSAGE_CHUNK` | `messageId` `delta?` | **便捷事件**：可省掉 START/END，客户端自动展开成三段式 |

### 2.3 工具调用（5）

| 事件 | 关键字段 | 说明 |
| --- | --- | --- |
| `TOOL_CALL_START` | `toolCallId` `toolCallName` `parentMessageId?` | 工具卡可以立刻显示「正在搜索…」 |
| `TOOL_CALL_ARGS` | `toolCallId` `delta` | 参数增量流 |
| `TOOL_CALL_END` | `toolCallId` | 参数文本完整（**不代表参数合法**） |
| `TOOL_CALL_RESULT` | `toolCallId` `content` `role?` | `content` 是 **`string \| ContentPart[]`** |
| `TOOL_CALL_CHUNK` | `toolCallId?` `toolCallName?` `delta?` | **便捷事件**：客户端自动展开成 START/ARGS/END |

> ⚠️ **`content` 不再只是字符串**。1.0 里工具结果可以是 `ContentPart[]`（text / image / audio / video / document，媒体部分带 `source`）。只读字符串的代码要改成先做类型收窄。

### 2.4 推理过程（7）

| 事件 | 关键字段 | 说明 |
| --- | --- | --- |
| `REASONING_START` | — | 推理段开始 |
| `REASONING_MESSAGE_START` | `messageId` | 一条推理消息开始 |
| `REASONING_MESSAGE_CONTENT` | `messageId` `delta` | 推理内容增量 |
| `REASONING_MESSAGE_END` | `messageId` | 该条推理消息结束 |
| `REASONING_MESSAGE_CHUNK` | `messageId` `delta?` | 便捷事件 |
| `REASONING_END` | — | 整个推理段结束 |
| `REASONING_ENCRYPTED_VALUE` | `subtype` `entityId` `encryptedValue` | **必填三个**：`subtype`（`"tool-call"` / `"message"`）、`entityId`、`encryptedValue` |

> **旧的五个 `THINKING_*` 事件已退役**，对应关系：`THINKING_START→REASONING_START`、`THINKING_END→REASONING_END`、`THINKING_TEXT_MESSAGE_START/CONTENT/END→REASONING_MESSAGE_START/CONTENT/END`。
>
> `REASONING_ENCRYPTED_VALUE` 客户端**只存不读**——它是给模型签名回传的 opaque 载荷，不是给人看的。

### 2.5 共享状态（3）

| 事件 | 关键字段 | 说明 |
| --- | --- | --- |
| `STATE_SNAPSHOT` | `snapshot` | 全量状态打底 |
| `STATE_DELTA` | `delta`（RFC 6902） | 增量补丁 |
| `MESSAGES_SNAPSHOT` | `messages` | 消息列表快照（**名字不以 `STATE_` 开头，但同属状态家族**） |

### 2.6 活动进度（2）

| 事件 | 关键字段 | 说明 |
| --- | --- | --- |
| `ACTIVITY_SNAPSHOT` | `messageId` `activityType` `content` `replace?` | `activityType` 形如 `"PLAN"` / `"SEARCH"`；`replace` 缺省 true，`false` 表示「同 id 已存在就忽略」 |
| `ACTIVITY_DELTA` | `messageId` `activityType` **`patch`** | ⚠️ 字段名是 **`patch`**，不是 `delta` |

> **`patch` 不是 `delta`**，这是最容易写错的一处。`ACTIVITY_DELTA` 用 RFC 6902 补丁，`STATE_DELTA` 用 `delta` —— 两个家族两个名字。

### 2.7 子代理（3）

| 事件 | 关键字段 | 说明 |
| --- | --- | --- |
| `SUBAGENT_STARTED` | `subagentRunId` `name` `description?` `parentSubagentRunId?` `parentToolCallId?` `parentMessageId?` | 宣告子代理启动并命名（`name` 是**给人看的**） |
| `SUBAGENT_FINISHED` | `subagentRunId` `result?` `outcome?` | `outcome` 缺省 = 成功；`{type:'suspended', interruptIds?}` 表示「挂起等外部输入」 |
| `SUBAGENT_ERROR` | `subagentRunId` `message` `code?` | 子代理失败 |

> **归属（attribution）规则**：绝大多数事件都能带一个可选的 `subagentRunId`。**没有**这个字段 = 属于父 Agent，于是「子代理出现前的流」行为和子代理出现前一模一样（这就是官方强调的向后兼容）。例外：`RUN_STARTED` / `RUN_FINISHED` / `RUN_ERROR` **不可归属**（它们描述整个 run）；`MESSAGES_SNAPSHOT` 是**按消息**归属。

### 2.8 透传 / 特殊（2）

| 事件 | 关键字段 | 说明 |
| --- | --- | --- |
| `RAW` | `event` `source?` | 厂商原始事件 |
| `CUSTOM` | `name` `value` | 应用自定义扩展。**注意 `value` 可以是任何 JSON，`null` 也合法** |

### 2.9 草稿区（未冻结，不要依赖）

官方 concepts 页的 Draft 区目前有一个新类型：**`META_EVENT`** —— 与 run 无关的旁路标注（用户反馈、外部系统事件），字段 `metaType` / `payload`。
**它还没冻结**，消费端只能「见到就计数，不解析」。

---

## 3. AG-UI 1.0 的五个关键变化

### 3.1 `protocolVersion`：生产者必须自己声明

> 官方原文：*A 1.0 producer MUST declare the protocol version it speaks on `RUN_STARTED`.*

- 字段在 schema 里是**可选**的 —— 因为「字段缺失」正是识别 pre-1.0 生产者的方式。
- **SDK 不会自动帮你填**。手搓 `RUN_STARTED` 对象时必须自己写。
- **绝不能回显对端的版本**（`RunAgentInput.protocolVersion`）：这个字段声明的是**生产者自己说的版本**。
- 转发/中间件**必须原样保留**它 —— 「声明说的是这条流在讲什么话」。

本仓库落点：`src/features/agent-ui/shared/protocolVersions.js` 的 `AGUI_PROTOCOL_VERSION = '1.0'`，`encoder.js` 的 `RUN_STARTED` 帧带上它。

### 3.2 `RUN_FINISHED.outcome`：run 必须收尾，且要说清为什么结束

```ts
type RunFinishedOutcome =
  | { type: "success" }
  | { type: "interrupt"; interrupts: Interrupt[] }
  | { type: "cancelled" }
```

| 变体 | 含义 | 官方要求 |
| --- | --- | --- |
| 字段缺省 | 老生产者的成功收尾 | 按成功处理（向后兼容的原点） |
| `{type:'success'}` | 正常完成 | 可带 `pendingToolCallIds`（本轮发出但**没等到结果**的前端工具调用） |
| `{type:'interrupt', interrupts:[...]}` | **等外部输入** | `interrupts` 非空 |
| `{type:'cancelled'}` | **被主动停止**（用户点了停止、应用自己掐了、限流） | **MUST NOT** 报成 success；`result` SHOULD 缺省 |

> **为什么 `cancelled` 必须放在 1.0 而不是以后**：如果以后才加，一个被取消的 run 会到达所有 1.0 消费者眼里变成「正常完成」——消费者把**半截工作当成全部**展示给用户。这是协议里少见的「较真」。

> **`cancelled` 也有 MUST**：一个 run 打开的东西（消息、工具调用、步骤、子代理）必须在 `RUN_FINISHED` 之前**按顺序关掉**。关不干净（比如停止把流拆了）就报 `RUN_ERROR` —— 「那个 run 确实没有干净地结束」。
>
> 官方还特别强调：**被用户主动停止的 run 既不能报成功，也不能报错**。「用户叫停」不是错误。

### 3.3 人工确认（interrupt）：0.x 的做法是错的

**0.x 的错误做法**：挂起时发一个 `CUSTOM` 事件，然后**不收尾**，run 一直挂着。
**1.0 的正确做法**：挂起的 run 是一个**已关闭的 run**，必须以 `RUN_FINISHED` + `outcome.type='interrupt'` 收尾。

官方设计动机（原文大意）：*协议没有 run 中途的上行通道，所以 run 不等待——它结束，并说明自己在等什么，续上的那个 run 带着答案来。*

#### Interrupt 对象

```ts
type Interrupt = {
  id: string          // 必填：跨 interrupt / resume / 幂等 / 审计的关联键
  reason: string      // 必填：分类路由提示
  message?: string    // 人类可读的兜底提示文案
  toolCallId?: string // 绑到前面某个 ToolCall* 序列
  responseSchema?: JsonSchema // 期望的 resume.payload 的 JSON Schema
  expiresAt?: string  // ISO-8601 TTL；过期后 resume 会产出 RUN_ERROR
  metadata?: Record<string, any> // 框架自定义数据
  subagentRunId?: string // 是哪个子代理提起的（root 提起的则缺省）
}
```

#### `reason` 的取值口径

| 值 | 语义 | 配套字段 |
| --- | --- | --- |
| `tool_call` | 绑定到具体工具调用等决策 | 必带 `toolCallId` |
| `input_required` | Agent 需要结构化输入才能继续 | 建议带 `responseSchema` |
| `confirmation` | 独立的 yes/no 决策 | `responseSchema` 可选，默认布尔 |

自定义 `reason` **合法**，但官方建议按 `<framework>:<name>` 命名空间化（例：`langgraph:database_modification`）。`core:` 前缀保留给未来规范新增。

#### 续跑（resume）

下一次 `RunAgentInput` 在**同一 thread** 上带 `resume` 数组：

```ts
resume?: Array<{
  interruptId: string
  status: "resolved" | "cancelled"
  payload?: any
  metadata?: Record<string, any>
}>
```

- `resolved` = 用户回应了。`payload` 是答案，按 `responseSchema` 校验。**拒绝也写在 payload 里**（如 `{approved:false}`），不另设状态。
- `cancelled` = 用户放弃，`payload` 应缺省。
- `metadata` 放**信封级**数据（如「这个人工决定没被篡改」的签名、路由键）；`payload` 放 Agent 要拿去做事的东西。

#### 八条契约规则

1. **同一 thread** —— 续跑必须用被打断那次 run 的 `threadId`。
2. **关联正确** —— `resume[].interruptId` 必须能对上被打断 run 的 `interrupts[].id`；`parentRunId` 与此正交（它管分支 / 时间旅行）。
3. **覆盖全部未决 interrupt** —— 一条 `resume` 数组必须回应**每一个**未决项，不支持部分回应。
4. **有未决项就挡住新输入** —— 线程上还有未决 interrupt 时，任何新的 `RunAgentInput` 必须带 `resume`；不带就报 `RUN_ERROR`。
5. **幂等** —— 相同 `(threadId, interruptId, status, payload)` 的 resume 可安全重放。
6. **payload 校验** —— 声明了 `responseSchema` 就可以校验，不匹配报 `RUN_ERROR`；客户端应先校验再提交。
7. **过期拦截** —— 客户端不得提交超过 `expiresAt` 的 resume。
8. **优雅处理** —— 缺/非法的 resume payload 走 `RUN_ERROR`，**不许静默失败**。

#### 中断边界的状态要求

> 中断那一刻，Agent 必须在**携带 interrupt 的那个 `RUN_FINISHED` 之前**，用 `STATE_SNAPSHOT` / `MESSAGES_SNAPSHOT` 把续跑需要的状态发完。

这条让协议**不依赖运行模式**：无论是「重放式」续跑（从消息+状态重建上下文）还是「检查点式」续跑（恢复挂起的协程），**可观测行为必须一致**。

#### 工具型 interrupt 的审计链

`reason:'tool_call'` 且带 `toolCallId` 时，工具调用和它的结论**跨两个 run**：

1. 被打断的 run 里的 `TOOL_CALL_ARGS`（Agent 的提案）
2. 续跑 run 的 `RunAgentInput.resume` payload（用户的决定与编辑）
3. 续跑 run 里的 `TOOL_CALL_RESULT`（真实执行结果）

> 续跑时 Agent **不要**重新发 `TOOL_CALL_START` / `TOOL_CALL_ARGS` / `TOOL_CALL_END`，而是**拿原始 `toolCallId` 直接发 `TOOL_CALL_RESULT`**。

「批准并编辑」的标准 `responseSchema`：

```json
{
  "type": "object",
  "properties": {
    "approved": { "type": "boolean" },
    "editedArgs": { "type": "object", "description": "Full replacement of the tool args. Not merged." }
  },
  "required": ["approved"]
}
```

`editedArgs` 是**整体替换不是局部合并**；它在 schema 里出现 = **客户端可以提供编辑 UI 的能力信号**。

服务端执行的工具可以用 `metadata: {"ag-ui:tool-execution": "server"}` 标记 —— 客户端此时**只回批准/拒绝，不得自己合成工具结果**。

### 3.4 `usage`：官方是数组，计费口径不是加法

```ts
type TokenUsage = {
  provider?: string
  model?: string
  inputTokens?: number
  outputTokens?: number
  totalTokens?: number
  reasoningTokens?: number
  cachedInputTokens?: number
  cacheWriteInputTokens?: number
}
```

规则：

- `usage` 是**数组**，**每个 provider + model 一条**。只要总数就跨条目求和。
- `totalTokens = inputTokens + outputTokens`。
- `cachedInputTokens` / `cacheWriteInputTokens` / `reasoningTokens` 是**总数里的组成部分，不是加法项** —— 重复相加就是**双算**。
- **缺失的计数 ≠ 0**。缺失表示「provider 没上报」，零表示「上报了就是 0」。**不许用 0 冒充缺失。**
- 全部字段**可选**；可选字段**缺省而不是 `null`**。

> **本仓库怎么落**：业务层一直用 `{prompt, completion}` 这套中文口径（那是 0.x 时代的自造形状，不是官方字段）。**协议边界**（`shared/encoder.js` 的 `toAgUiUsageEntries`）负责把业务口径转成官方数组——业务层保持自己的话，出了边界一律官方话。
> 归约侧（`frontend/protocol/aguiEvents.js` 的 `normalizeUsage`）**两种都收**，输出统一的内部形状，并保留 `entries` / `models` / `estimated` / `partial` 这些标记。

### 3.5 三个新增家族

- **活动事件（ACTIVITY_）**：长任务进度。`ACTIVITY_SNAPSHOT` + `ACTIVITY_DELTA`（`patch` 字段）。
- **子代理事件（SUBAGENT_）**：嵌套委派 + 归属标注。子代理的 `outcome` 多了 `{type:'suspended'}`。
- **`REASONING_ENCRYPTED_VALUE`**：模型签名回传，客户端只存不读。

---

## 4. A2UI 1.0：信封与 `@` 命名空间

### 4.1 传输与信封改名

1.0 把「方向」写进了信封名：

| 1.0 | 0.9 / 0.8 |
| --- | --- |
| `agent_to_renderer` | `server_to_client` |
| `renderer_to_agent` | `client_to_server` |

**每条消息顶层必须有 `version`，值恒为 `"1.0"`**（schema 里是 `const`，写错直接不合法）。

### 4.2 四种 agent → renderer 消息

| 消息 | 必填字段 | 说明 |
| --- | --- | --- |
| `createSurface` | `surfaceId` | 新建 surface。1.0 支持**单条消息里同时带 `components` + `dataModel`**，一次成界面 |
| `updateComponents` | `surfaceId` `components` | 组件必须是**扁平邻接表**：父组件只用 id 引用子组件 |
| `updateDataModel` | `surfaceId` **`value`** | 写数据；`path` 是 RFC 6901 JSON Pointer，缺省或 `/` = 整个模型 |
| `deleteSurface` | `surfaceId` | 删除 surface 及其组件与数据 |

> ⚠️ **`updateDataModel.value` 在 1.0 是必填**（0.9.1 是可选）。语义变化：
> - 0.9.1：**省略 `value`** = 删除该键
> - 1.0：**`"value": null`** = 删除该键；**省略 `value`** = 消息不合法
>
> 这是 0.9 → 1.0 最容易踩的静默失效点：老数据直接发过来，渲染器会当「没传值」而不是「删键」。

### 4.3 `@` 命名空间（1.0 最大的破坏性变更）

| 用途 | 0.9 | 1.0 |
| --- | --- | --- |
| 数据绑定 | `{"path": "/x"}` | **`{"@path": "/x"}`** |
| 函数调用 | `{"call": "fn"}` | **`{"@call": "fn"}`** |
| 字面量 | `{"literalString": "hi"}` | **裸写** `"hi"` |
| 目录 id | `catalogId` | **`@catalogId`** |
| 组件元信息 | `metadata` | **`@metadata`** |
| 无障碍 | `accessibility` | **`@accessibility`** |
| 校验信息 | `checks` | **`@checks`** |

而 **`id` 和 `component` 两个字段不加前缀**。

> `@` 是**保留命名空间**，官方明确保留给「通用系统上下文求值」，例如 `@index`（模板重复时的当前下标）。
>
> **组件信封键**（`@metadata` / `@catalogId` / `@accessibility` / `@checks`）在**组件定义对象上**，不在消息上。

### 4.4 组件定义与模板重复

```json
{ "version": "1.0", "updateComponents": { "surfaceId": "main", "components": [
  { "id": "root", "component": "Column", "children": ["header", "btn"] },
  { "id": "header", "component": "Text", "text": "标题" },
  { "id": "btn", "component": "Button", "label": "提交",
    "action": { "event": { "name": "submit", "context": { "id": { "@path": "/form/id" } } } } } }
] } }
```

- **组件定义是扁平的**：`{ id, component: "类型名", ...props平铺 }`。0.8 的 `component: { Text: {...} }` 嵌套写法在 1.0 没了。
- **`children` 是数组**（0.8 是 `{explicitList:[...]}`）。
- **模板重复直接就是 `{componentId, path}`**，没有外层 `template` 包装。
- **动作分两种**（1.0 明确拆开）：
  - `action.event` = **发给 Agent** 的事件
  - `action.function` = **本地执行**的函数调用
- `createSurface` 隐式建一个名为 `root` 的容器，组件列表里**必须有一个 id 为 `root` 的组件**，界面才挂得上。

### 4.5 双向函数调用（1.0 新增）

四类消息，成对出现：

| 方向 | 消息 | 回应 |
| --- | --- | --- |
| Agent → Renderer | `callRendererFunction` | `rendererFunctionResponse` |
| Renderer → Agent | `callAgentFunction` | `agentFunctionResponse` |

共用的函数形状：

```ts
type FunctionResponse = { functionCallId: string; value?: any; error?: any }
type FunctionDefinition = {
  // ...
  returnType: string          // 必填
  allowedCallers?: string[]   // 缺省 rendererOnly
  requiresUserActivation?: boolean
}
```

- 函数定义在 **catalog** 里，且 1.0 把函数定义改成**对象映射**，便于 O(1) 查表。
- 调用时带上 `catalogId` + `functionCallId`；渲染器必须把 `functionCallId` 原样带回回应。
- `allowedCallers` 决定谁能调这个函数（默认只有 renderer 能调，即 Agent 不能直接发起）。

### 4.6 catalog 的 `protocolVersion`（官方点名的静默坑）

> **官方 schema 里 catalog 的 `protocolVersion` 默认值是 `"0.9"`。不写就静默回退到 0.9 语义，而且不报错。**

所以 1.0 的 catalog **必须显式写**：

```json
{ "catalogId": "demo-catalog", "protocolVersion": "1.0", "components": { ... }, "functions": { ... } }
```

### 4.7 MIME 类型

1.0 用 **`application/a2ui+json`**（0.x 是 `application/json`）。

---

## 5. 本仓库落点对照

| 官方概念 | 本仓库文件 | 说明 |
| --- | --- | --- |
| 协议版本唯一真源 | `src/features/agent-ui/shared/protocolVersions.js` | `AGUI_PROTOCOL_VERSION` / `A2UI_PROTOCOL_VERSION` / `A2UI_CATALOG_ID` / `A2UI_MIME` |
| 组件形状归一 | `src/features/agent-ui/shared/a2uiComponent.js` | 0.8 嵌套 ↔ 1.0 扁平互转，**前后端共用一份** |
| AG-UI 事件归约 | `src/features/agent-ui/frontend/protocol/aguiEvents.js` | `AGUI_EVENT`（31）/ `AGUI_EVENT_GROUPS`（8）/ `normalizeUsage()` |
| AG-UI 事件编码 | `src/features/agent-ui/shared/encoder.js` | `toAguiFrames()` / `toAgUiUsageEntries()` |
| A2UI 消息编码 | `src/features/agent-ui/shared/encoder.js` | `toA2uiMessages()`（route / metric / form / doc 四型） |
| A2UI 消息归约 | `src/features/agent-ui/frontend/protocol/a2uiMessages.js` | 信封键摘出 / `null` 删键 / 四类函数调用消息 |
| A2UI 绑定求值 | `src/features/agent-ui/frontend/protocol/a2uiBindings.js` | `@path` / `@call` / `@index` / 字面量转义 |
| A2UI 目录 | `src/features/agent-ui/frontend/protocol/a2uiCatalog.js` | 20 个组件原语 + 6 个函数；`protocolVersion` 显式声明 |

> **`shared/` 的铁律**：除 `bootstrap.js` 外，任何文件都**不得 import `backend/` 或 `frontend/`**。所以「协议版本号」和「组件形状归一」必须放在 `shared/` —— 否则后端按 0.8 解析、前端按 1.0 渲染，就会出现「按钮没被锁住」这类**静默失效**。

---

## 6. 兼容策略：为什么前端同时认 0.8 和 1.0

**AG-UI 侧**：归约器**双读**。存量回放脚本、老案例、已录制的帧表都是 0.x 形状，砍掉就白屏。官方自己也强调向后兼容。

**A2UI 侧**：归约器**双认**，但**后端实时生成的界面一律发 1.0**。存量案例数据文件**不迁移**，它们继续作为「历史版本兼容」的演示存在。

**绑定语法的取舍**：`@path` **优先于**裸 `path`。代价是「1.0 表面上恰好叫 `path` 的普通属性会被当绑定」——本项目组件属性名里没有 `path`，不受影响。

**为什么不整体迁移存量案例**：迁移 = 重写 10+ 个案例文件的字节，而它们的**教学价值恰恰在于「同一份业务，两种协议版本」**。留着一份 0.8 样例，比全量迁移更能说明兼容层在干什么。

---

## 7. 迁移清单（照着做）

### 7.1 从 0.x 升到 1.0（生产者）

- [ ] `RUN_STARTED` 带上 `protocolVersion`（用常量，不要手写字符串）
- [ ] `RUN_FINISHED` 带上 `outcome`（成功写 `{type:'success'}`）
- [ ] 人工确认改成 `RUN_FINISHED` + `outcome:{type:'interrupt', interrupts:[...]}` 收尾，**不要只发 CUSTOM 就不收尾**
- [ ] 停用的 run 报 `outcome:{type:'cancelled'}`，**不要报成功**
- [ ] `usage` 从 `{prompt,completion}` 改成 `TokenUsage[]`
- [ ] 工具结果如果有多模态，`content` 改用 `ContentPart[]`
- [ ] 推理事件 `THINKING_*` → `REASONING_*`
- [ ] `ACTIVITY_DELTA` 的字段名用 `patch` 不是 `delta`
- [ ] 可选字段**缺省**而不是 `null`

### 7.2 从 0.9 升到 1.0（A2UI 消费者）

- [ ] 每条消息顶层加 `"version": "1.0"`
- [ ] `updateDataModel` 补 `value`；要删键就写 `null`
- [ ] `{"path": x}` → `{"@path": x}`；`{"literalString": x}` → 裸写 `x`
- [ ] 组件定义改扁平；`children` 改数组；template 改 `{componentId, path}`
- [ ] 动作按意图拆 `action.event` / `action.function`
- [ ] catalog 显式写 `protocolVersion: "1.0"`（**不写会静默退回 0.9**）
- [ ] MIME 改 `application/a2ui+json`
- [ ] 需要双向函数时，四类消息成对实现

### 7.3 消费者健壮性（官方统一的 enforcement 规则）

| 情况 | 官方行为 |
| --- | --- |
| 未知事件类型 | **丢弃并告警** |
| 已知事件上的未知属性 | **剥离并告警** |
| 已知字段上的错误类型 | **运行失败** |
| 多余数据的合法通道 | 事件/消息上的 `metadata`；请求里的 `forwardedProps` |

> `metadata` 是**按键开放**的：任何 JSON 值都合法（**包括 `null`**），但对象本身要么缺省要么是对象，**不能是 `null`**。`ag-ui` 这个键保留给 AG-UI 自用。

---

## 8. 守卫

| 守卫 | 钉死什么 |
| --- | --- |
| `tests/unit/agent-ui.test.mjs` | 事件归并、交错到达、JSON Patch、A2UI 组件引用完整性 |
| `tests/unit/protocol-release.test.mjs` | 协议版本常量、usage 官方数组形状、`outcome` 语义 |
| `tests/unit/token-usage.test.mjs` | usage 归一：官方数组 ↔ 内部口径，含「缺失 ≠ 0」「组成部分不相加」 |
| `tests/unit/agent-boundary.test.mjs` | `shared/` 不 import `backend/` / `frontend/`；前后端分层 |
| `tests/unit/agent-closure.test.mjs` | 组件闭包（挂载 → 锁 → 回执）跨协议版本一致 |

相关文档：`docs/AG-UI-A2UI-GUIDE.md`（实战长文）、`docs/AGUI-A2UI-THREE-LISTS.md`（速查）、`docs/A2UI-FRONTEND-DATA-FLOW.md`（前端归约细节）、`docs/AG-UI-A2UI-LEARNING.md`（分层注意点）、`docs/AG-UI-A2UI-LAYERS.md`（三层架构）。
