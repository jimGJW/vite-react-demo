# AG-UI / A2UI 的三张清单：13 能力 · 31 事件 · 20 原语
<!-- doc-time-meta -->
> 🕐 生成时间：2026-11-19 ｜ 最后升级修改：2026-12-15

> **页面分工（11/24）**：`/ag-ui`、`/a2ui` 只讲知识与协议流程；全部具体案例与「输入一句话」对话已独立到 `/ag-ui-cases`、`/a2ui-cases`。本文中出现「下方对话 / 底部案例库」的历史描述，均按此分工理解。
>
> **口径更新（12/15）**：AG-UI 升级到官方 **1.0** 规范后，事件从 26 类变为 **31 类 / 8 家族**（补齐推理 7 类中的 2 类、子代理 3 类、文本与工具各 1 个便捷事件）。逐字段核对见 `docs/AG-UI-A2UI-PROTOCOL-1.0.md`。


> 这三组数字经常被混着说，其实**根本不是一个维度**：
>
> - **13** = AG-UI 官网首页列的 **Building blocks（能力模块 / today & upcoming）**——协议「能做什么」，是产品能力清单。
> - **31** = 本项目 `AGUI_EVENT` 常量表里的**线上事件类型**——协议「传什么帧」，是 wire format。
> - **20** = 本项目 `A2UI_CATALOG` 白名单里的**组件原语**——A2UI「画什么控件」，是渲染目录。
>
> 一句话记法：**13 是目标，31 是管道，20 是积木。**
>
> 来源与核对：
> - 13 项：AG-UI 官网首页 <https://docs.ag-ui.com> → "Building blocks (today & upcoming)"，逐字核对（2026-11-19）。
> - 31 类：`src/features/agent-ui/frontend/protocol/aguiEvents.js` 的 `AGUI_EVENT`，8 家族见 `AGUI_EVENT_GROUPS`；与官方 <https://docs.ag-ui.com/concepts/events> 的事件总表逐项对齐（2026-12-15）。
> - 20 种：`src/features/agent-ui/frontend/protocol/a2uiCatalog.js` 的 `A2UI_CATALOG`，渲染 switch 在 `views/A2uiSurface.jsx`。另加 6 个**函数**（非组件原语），见 §4.6。
> - 守卫：`tests/unit/agent-primitives.test.mjs`（20 原语每种一份聚焦案例 + 混合覆盖）、`tests/unit/agent-ui.test.mjs`（事件类型与分组）。
> - 本文件是纯速查文档，不涉及 i18n。

---

## 1. 为什么是三张表，不是一张

把它们画在一张图上就容易理解了——**能力 → 管道 → 积木**是三层，不是三个并列选项：

```text
官网 13 能力模块（What：Agent 应用该有哪些能力）
        │  流式 / 多模态 / 生成式 UI / 共享状态 / 思考步骤 / 中断 / 子代理 …
        ▼
项目 31 类 AG-UI 事件（How：这些能力靠什么消息传过来）
        │  RUN_* / TEXT_MESSAGE_* / TOOL_CALL_* / STATE_* / ACTIVITY_*
        │  REASONING_* / SUBAGENT_* / RAW · CUSTOM
        ▼
项目 20 种 A2UI 原语（Render：声明式界面最终拼成什么控件）
           Column / Row / Text / Chart / DataTable / Button / TextField …
```

- **AG-UI 是「管道」**：事件驱动的双向通信协议，31 类事件是它在这套实现里落地的帧类型。
- **A2UI 是「积木」**：生成式 UI 规范，20 种原语是客户端允许 Agent 使用的组件白名单。
- **官网 13 项是「愿景清单」**：既包含已落地能力，也包含 upcoming（尚未实现）的能力。

⚠️ 三个常见混淆点，先说在前面：

1. **13 不是事件数，也不是组件数**。官网写得很清楚是 "Building blocks (today & upcoming)"，是能力维度，跟 wire format 的 31 类事件没有一一对应关系。
2. **31 = 官方 1.0 的事件总数**（12/15 起）。这是本项目**第一次**与官方口径完全对齐 —— 此前是 26 个自行收敛的常量，与官方总数不同。官方总数会随版本变，**以官方 concepts/events 页为准**，本仓库的 `AGUI_EVENT` 逐项对齐它。
3. **20 不是 A2UI 官方 catalog 规模**。本项目目录注释写明：对齐 a2ui.org 基础 catalog（v0.8 的 18 个原语中取 14 个常用项）+ 6 个自定义扩展 = **20**，是项目自己的白名单。（另有 6 个**函数**属于另一个维度，见 §4.6。）

---

## 2. 清单一：官网 13 个 Building Blocks（能力模块）

以下按官网原文顺序，中文为对照说明。「项目映射」列指本仓库里对应的实现/页面，不代表官网要求必须实现。

| # | Building block（官网原文） | 中文 | 官网定位 | 项目映射 |
|---|---|---|---|---|
| 1 | **Streaming chat** | 流式对话 | token 与事件实时流，多轮会话支持取消与恢复 | `useAgUiRun` / `useAgUiChat`，`TEXT_MESSAGE_CONTENT` + `CHUNK` |
| 2 | **Multimodality** | 多模态 | 类型化附件与实时媒体（文件/图片/音频/转录），支持语音、预览、标注、来源 | 部分：`artifact.kind:'image'`（周报封面）；完整多模态未做 |
| 3 | **Generative UI, static** | 静态生成式 UI | 把模型输出渲染为应用控制下的稳定类型化组件 | `ArtifactView`（chart / table / markdown / image 四分支） |
| 4 | **Generative UI, declarative** | 声明式生成式 UI | 小型声明语言；Agent 提议组件树与约束，应用校验后再挂载 | ⭐ `/a2ui-cases`：20 原语白名单 + `A2uiSurface` |
| 5 | **Shared state**（read-only & read-write） | 共享状态 | 类型化共享 store，事件溯源增量同步 + 冲突解决，支持只读/读写 | `STATE_SNAPSHOT` / `STATE_DELTA`；`/pattern-crdt` 演示读写冲突收敛 |
| 6 | **Thinking steps** | 思考步骤 | 用 trace 与工具事件展示中间推理，不暴露原始思维链 | `REASONING_*` 五类事件 → 推理块 |
| 7 | **Frontend tool calls** | 前端工具调用 | 类型化交接：Agent 把动作交给前端执行并回收结果 | `TOOL_CALL_*` + A2UI `action` 回传 |
| 8 | **Backend tool rendering** | 后端工具渲染 | 在应用/对话里可视化后端工具输出，副作用作为一等事件 | `TOOL_CALL_RESULT` / `TOOL_CALL_ARGS` |
| 9 | **Interrupts (human in the loop)** | 中断 / 人在环 | 暂停、批准、编辑、重试、升级，中途不丢状态 | `/api/agent/run` 的 `output:'resume'` + 会话 id 后端权威 |
| 10 | **Sub-agents and composition** | 子代理与组合 | 嵌套委派，带作用域状态、追踪与取消 | 未实现（本项目为单 Agent 编排） |
| 11 | **Agent steering** | Agent 引导 | 用实时用户输入动态改变 Agent 执行方向 | 未实现 |
| 12 | **Tool output streaming** | 工具输出流式 | 流式推送工具结果与日志，长任务界面可实时呈现 | `TOOL_CALL_ARGS` / `TOOL_CALL_CHUNK` |
| 13 | **Custom events** | 自定义事件 | 协议未覆盖的场景用开放数据交换补齐 | `CUSTOM` / `RAW`，`applyAgUiEvent` 的 `default` 分支只计数不崩 |

**解读要点**：官网这 13 项是「产品能力视角」，一个能力往往对应多条事件——例如 Streaming chat 同时用到 `TEXT_MESSAGE_START/CONTENT/END/CHUNK`，而 Generative UI declarative 主要走 `CUSTOM` 承载 A2UI 消息。所以**不要拿 13 去对 26**。

---

## 3. 清单二：31 类 AG-UI 事件（8 个家族）

`AGUI_EVENT` 共 31 个 wire format 常量，**与官方 AG-UI 1.0 事件总表逐项对齐**（官方口径：<https://docs.ag-ui.com/concepts/events>，2026-12-15 核对）。官方把事件分八族，下面按家族列全。

> **12/15 补齐记录**：此前 26 类里缺 `REASONING_MESSAGE_CHUNK`、`REASONING_ENCRYPTED_VALUE`、整个 `SUBAGENT_*` 家族（3 个），以及 `TEXT_MESSAGE_CHUNK` / `TOOL_CALL_CHUNK` 两个**便捷事件**（客户端可自动展开成 START/CONTENT/END 三段式）。

### 3.1 生命周期（5）

| 事件 | 作用 |
|---|---|
| `RUN_STARTED` | 一次 run 开始（thread 下的一轮推理）。**1.0 生产者必须带 `protocolVersion`** |
| `RUN_FINISHED` | run 收尾。**必须带 `outcome`**（success / interrupt / cancelled） |
| `RUN_ERROR` | run 出错终止（**唯一的错误事件**） |
| `STEP_STARTED` | 一个步骤开始（计划/工具前的细粒度节点） |
| `STEP_FINISHED` | 一个步骤结束 |

### 3.2 文本消息（4）

| 事件 | 作用 |
|---|---|
| `TEXT_MESSAGE_START` | 新消息开始，带 `messageId` / `role` |
| `TEXT_MESSAGE_CONTENT` | 增量 token（`delta`），实现打字机效果 |
| `TEXT_MESSAGE_END` | 消息结束 |
| `TEXT_MESSAGE_CHUNK` | **便捷事件**：可省掉 START/END，客户端自动展开三段式 |

### 3.3 工具调用（5）

| 事件 | 作用 |
|---|---|
| `TOOL_CALL_START` | 工具调用开始，带 `toolCallId`，UI 可立即显示「正在搜索…」 |
| `TOOL_CALL_ARGS` | 参数增量流，可在工具说完之前预填表单 |
| `TOOL_CALL_END` | 参数文本完整（**不代表参数合法**） |
| `TOOL_CALL_RESULT` | 工具返回结果。1.0 的 `content` 是 **`string \| ContentPart[]`** |
| `TOOL_CALL_CHUNK` | **便捷事件**：客户端自动展开成 START/ARGS/END |

### 3.4 推理过程（7）

| 事件 | 作用 |
|---|---|
| `REASONING_START` | 推理段开始 |
| `REASONING_END` | 整个推理段结束 |
| `REASONING_MESSAGE_START` | 一条推理消息开始 |
| `REASONING_MESSAGE_CONTENT` | 推理内容增量 |
| `REASONING_MESSAGE_END` | 该条推理消息结束 |
| `REASONING_MESSAGE_CHUNK` | 便捷事件 |
| `REASONING_ENCRYPTED_VALUE` | 模型签名回传（`subtype` + `entityId` + `encryptedValue`），**客户端只存不读** |

> 旧的五个 `THINKING_*` 已退役，对应到 `REASONING_*`。

### 3.5 共享状态（3）

| 事件 | 作用 |
|---|---|
| `STATE_SNAPSHOT` | 全量状态快照，run 开始时下发 |
| `STATE_DELTA` | 增量补丁（RFC 6902 JSON Patch），避免每次重发整个状态 |
| `MESSAGES_SNAPSHOT` | 消息列表快照 |

### 3.6 活动 / 进度（2）

| 事件 | 作用 |
|---|---|
| `ACTIVITY_SNAPSHOT` | 活动区全量快照（`messageId` + `activityType` + `content`） |
| `ACTIVITY_DELTA` | 活动区增量。⚠️ 字段名是 **`patch`** 不是 `delta` |

### 3.7 子代理（3）

| 事件 | 作用 |
|---|---|
| `SUBAGENT_STARTED` | 宣告子代理启动并命名（`subagentRunId` + `name` + 可选父级指针） |
| `SUBAGENT_FINISHED` | 子代理完成（`outcome` 缺省=成功；`{type:'suspended'}`=挂起等外部输入） |
| `SUBAGENT_ERROR` | 子代理失败 |

### 3.8 特殊事件（2）

| 事件 | 作用 |
|---|---|
| `RAW` | 原始透传数据 |
| `CUSTOM` | 自定义扩展事件（A2UI 消息、HITL 增量等走这里） |

### 3.9 归约器怎么用这 31 类

主 switch 在 `aguiEvents.js` 的 `applyAgUiEvent(state, e)`：**31 个常量里 30 个有 case 分支**（只有 `RAW` 落 `default`；`ACTIVITY_SNAPSHOT` 与 `ACTIVITY_DELTA` 合并为一个分支），其余落 `default` **只计数不崩**——这是向前兼容设计：老前端遇到新事件不会白屏。另有 `summarizeEvent()` 给事件检查器算摘要，不参与状态。

归约产物 `createRunState()` 固定形状：`messages / toolCalls / steps / shared / patches / custom / reasoning`，1.0 起新增 `activities / subagents / encryptedValues / protocolVersion / outcome / outcomeDetail / interrupts / pendingToolCallIds / usage`。

**1.0 的三个语义要点（详见 `docs/AG-UI-A2UI-PROTOCOL-1.0.md`）**：

- `RUN_FINISHED.outcome` 缺省 = 成功；`interrupt` 必须带非空 `interrupts[]`；`cancelled` 表示「被主动停止」，**不许报成成功**。
- 人工确认（HITL）必须**收尾**：`RUN_FINISHED` + `outcome:{type:'interrupt'}`，不能只发 `CUSTOM` 就不收尾。
- `usage` 是**官方数组**（每个 provider+model 一条），`cached`/`cacheWrite`/`reasoning` 是**总数里的组成部分不是加法项**，**缺失 ≠ 0**。

---

## 4. 清单三：20 种 A2UI 原语（4 个分组）

`A2UI_CATALOG` 的 20 项 = 14 项基础（取自 a2ui.org v0.8 的 18 个原语中的常用项）+ 6 项自定义扩展。每项都有白名单 props，多传的字段渲染时忽略，防止幻觉字段穿透到 DOM。

### 4.1 布局（layout，5）

| 原语 | 中文 | 映射到 |
|---|---|---|
| `Column` | 纵向容器 | flex column |
| `Row` | 横向容器 | flex row |
| `List` | 列表容器 | flex column（支持 template 重复） |
| `Card` | 卡片 | antd Card |
| `Divider` | 分隔线 | antd Divider |

### 4.2 展示（display，9）

| 原语 | 中文 | 映射到 |
|---|---|---|
| `Text` | 文本 | Typography.Text / Title |
| `Image` | 图片 | img（限 http/https/data 协议） |
| `Icon` | 图标 | antd icon（白名单映射） |
| `Tag` ⭐ | 状态标签（自定义） | antd Tag |
| `Progress` ⭐ | 进度条（自定义） | antd Progress |
| `Chart` ⭐ | 图表（自定义 · ECharts） | ECharts（走 `lib/echarts` 按需注册） |
| `DataView` ⭐ | 图表 / 表格可切换（自定义） | ECharts + Table + CSV 导出 |
| `DataTable` ⭐ | 数据表（自定义 · 可导出） | Table + CSV（Excel 直接打开） |
| `Markdown` ⭐ | 长文案（自定义 · Markdown） | react-markdown（禁裸 HTML） |

### 4.3 动作（action，1）

| 原语 | 中文 | 映射到 |
|---|---|---|
| `Button` | 按钮 | antd Button（点击回传 `action.name + context`） |

### 4.4 输入（input，5）

| 原语 | 中文 | 映射到 |
|---|---|---|
| `TextField` | 文本输入 | Input / Input.TextArea |
| `CheckBox` | 复选框 | antd Checkbox |
| `Slider` | 滑块 | antd Slider |
| `MultipleChoice` | 单选组 | Radio.Group |
| `DateTimeInput` | 日期输入 | Input[type=date] |

⭐ = 项目自定义扩展，共 6 个（Tag / Progress / Chart / DataView / DataTable / Markdown）。前两个演示「最小扩展」，后四个演示「富内容扩展」；图表与表格共用一份数据规格，Agent 只需下发数据，用户在两者间切换是纯前端行为。

### 4.5 渲染与安全

- 渲染 switch：`src/features/agent-ui/frontend/views/A2uiSurface.jsx` 的 `switch (node.type)`，**20 个 case**，每种原语一份聚焦案例 + 3 份混合拼装案例。
- 三层不能合并：`a2uiCatalog.js`（白名单真源）→ `a2uiMessages.js`（归约）→ `A2uiSurface.jsx`（渲染）。
- 安全三道闸：未登记组件降级成「未知组件」占位块（绝不动态求值）；props 白名单过滤；图片 URL 协议校验 + 递归 `MAX_DEPTH` 截断。

### 4.6 附带：6 个函数（不是组件原语）

A2UI 1.0 新增**双向函数调用**：Agent 调客户端函数（`callRendererFunction`），客户端也能调 Agent 函数（`callAgentFunction`），两边都用 `FunctionResponse {functionCallId, value?, error?}` 回应。

本项目在 catalog 里登记了 **6 个函数**：

| 函数 | 用途 |
|---|---|
| `navigate` | 跳转到站内路径 |
| `submit_order` | 提交订单 |
| `save_draft` | 存草稿 |
| `copy_text` | 复制文本 |
| `approve` | 批准（人工确认） |
| `reject` | 拒绝（人工确认） |

> **函数 ≠ 组件**：函数是「可调用的能力」，组件是「可渲染的积木」。所以「20 原语」这个数字**不含**函数。
> 函数定义里 `returnType` 必填；`allowedCallers` 缺省 `rendererOnly`（只有渲染端能调）；`requiresUserActivation` 声明是否需要用户先激活。
> 详见 `docs/AG-UI-A2UI-PROTOCOL-1.0.md` §4.5。

---

## 5. 三张表如何串成一次真实运行

以 `/a2ui-cases` 问「来杯燕麦拿铁」为例：

1. **能力层（13）**：用到 ④ 声明式生成式 UI + ① 流式对话 + ⑦ 前端工具调用。
2. **管道层（31）**：后端把回答编成消息，经 `CUSTOM` 事件承载 A2UI 消息帧，配合 `TEXT_MESSAGE_*` 输出说明文字，`TOOL_CALL_*` 回传确认动作。
3. **积木层（20）**：消息归约成组件树，`A2uiSurface` 按 `node.type` 拼出 `Card > Column > Text / Image / TextField / Slider / CheckBox / Button` 的点单表单；用户点确认，`Button` 的 action 回传后端，走 `output:'resume'` 续跑。

这就是「AG-UI 管管道、A2UI 管界面」的组合关系——13 项能力是它们共同服务的目标，不是第三套协议。

---

## 6. 在哪里亲手看

| 想看什么 | 打开哪里 | 能看到 |
|---|---|---|
| 31 类事件全表 + 8 家族 | `/ag-ui` 流程页 / `/ag-ui-cases` 对话页 | 事件流播放、事件检查器表格、推理块、工具调用 |
| 20 种原语逐个 + 混合 | `/a2ui-cases` | 「原语图谱」区：20 份聚焦案例 + 3 份混合拼装，可点注入看拦截 |
| 1.0 协议逐字段核对 | `docs/AG-UI-A2UI-PROTOCOL-1.0.md` | 事件全表、`outcome` 三态、interrupt 契约、A2UI `@` 命名空间 |
| 13 能力里未落地的两项 | — | Sub-agents / Agent steering 尚未实现，文档如实标注 |
| 三形态同源对照 | `/agent-lab` → 协议对照 | 同一份数据用 legacy / AG-UI 帧 / A2UI 消息三种方式还原 |
| 能力选型全景 | `/backend-patterns` | 九种前后端模式与 AG-UI/A2UI 的关系与决策表 |

相关文档：`docs/AG-UI-A2UI-PROTOCOL-1.0.md`（1.0 升级说明）、`docs/AG-UI-A2UI-GUIDE.md`、`docs/A2UI-AGUI-PIPELINE.md`、`docs/AG-UI-A2UI-VS-LEGACY-COMPARE.md`、`docs/AI-FRONTEND-PATTERNS-FULL-COMPARE.md`。

---

## 7. 速记卡

```text
13 能力  = Streaming chat / Multimodality / GenUI(static) / GenUI(declarative) /
           Shared state / Thinking steps / Frontend tool calls / Backend tool rendering /
           Interrupts(HITL) / Sub-agents / Agent steering / Tool output streaming / Custom events
31 事件  = 生命周期5 + 文本4 + 工具5 + 推理7 + 状态3 + 活动2 + 子代理3 + 特殊2
20 原语  = 布局5 + 展示9 + 动作1 + 输入5（其中 6 个自定义扩展）
 6 函数  = navigate / submit_order / save_draft / copy_text / approve / reject
```

---

## 增量补记（2026-12-15）

- **<mark>12/03</mark> · Vue 侧协议页**：Vue 子应用新增 <mark>`/ai/ag-ui`、`/ai/ag-ui-cases`、`/ai/a2ui`、`/ai/a2ui-cases` 四页</mark>（`/ai/chat` 为旧入口别名）；<mark>三组数字（13 能力 / 26 事件 / 20 原语）在 Vue 端口径一致</mark>。
- **<mark>12/04</mark> · 聊天体验升级**：<mark>`/ag-ui`、`/a2ui` 文档区末尾新增共享 `UpgradeTab`</mark>；<mark>A2UI 案例对话补流式吸底自动跟随</mark>；<mark>推荐问三池轮换按 id 去重</mark>。三张清单本身未变。
- **<mark>12/15</mark> · AG-UI 升级到官方 1.0**：<mark>事件 26 → 31 类</mark>（补齐 `REASONING_MESSAGE_CHUNK` / `REASONING_ENCRYPTED_VALUE` / `SUBAGENT_*` 三件套 / `TEXT_MESSAGE_CHUNK` / `TOOL_CALL_CHUNK`），<mark>分组 7 → 8 家族</mark>；<mark>`RUN_FINISHED.outcome` 三态落地</mark>（success / interrupt / cancelled），<mark>人工确认改为官方收尾口径</mark>；<mark>usage 升级为官方数组</mark>。
- **<mark>12/15</mark> · A2UI 升级到 1.0**：<mark>后端实时生成路径全面改 1.0 信封</mark>（`createSurface` / `updateComponents` / `updateDataModel.value` / `@path` / `version`），<mark>catalog 显式声明 `protocolVersion: "1.0"`</mark>（官方默认 0.9，漏写会静默回退），<mark>新增 6 个目录函数</mark>。
- **<mark>12/15</mark> · 新增文档</mark>：<mark>`docs/AG-UI-A2UI-PROTOCOL-1.0.md`</mark> —— 官方口径逐条核对 + 本仓落点对照 + 迁移清单。
- 完整六项能力见 `docs/CHATBOT-FEATURES-REUSE.md`。
