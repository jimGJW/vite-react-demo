# A2UI / AG-UI 处理逻辑与流程规则
<!-- doc-time-meta -->
> 🕐 生成时间：2026-11-19 ｜ 最后升级修改：2026-12-15

> **页面分工（11/24）**：`/ag-ui`、`/a2ui` 只讲知识与协议流程；全部具体案例与「输入一句话」对话已独立到 `/ag-ui-cases`、`/a2ui-cases`。本文中出现「下方对话 / 底部案例库」的历史描述，均按此分工理解。


> 适用页面：流程回放 `/a2ui`（`src/pages/A2uiDemo/`）、`/ag-ui`（`src/pages/AguiDemo/`）；对话提问与具体案例 `/a2ui-cases`（`src/pages/A2uiCasesDemo/`）、`/ag-ui-cases`（`src/pages/AguiCasesDemo/`）。
> 本文只回答一件事：**数据从一个输入框走到一块界面，中间每一步谁负责、按什么顺序、什么绝对不能做。**
> 配套：`AG-UI-A2UI-LAYERS.md`（物理分层）、`AG-UI-A2UI-LEARNING.md`（前后端注意点）、`A2UI-FRONTEND-DATA-FLOW.md`（A2UI 接口字段逐个对照）。
> 文档中心第 10 份；守卫：`tests/unit/agent-boundary.test.mjs`、`tests/unit/agent-learning.test.mjs`、`tests/unit/agent-ui.test.mjs`。
> 规则编号：**R**（两页共用 R1-R6，R6 带一条 R6-1）/ **B**（收益边界与发版判据）/ **A**（A2UI）/ **G**（AG-UI）。

---

## 一、先定分工：一份答案，两种表示

后端跑完一次回合，产出的是**一个** `answer`，再由 `encoder.js` 编成两种**互不包含**的协议表示：

| 表示 | 生产者 | 消费者（页面） | 归约器 | 渲染器 | 承载什么 |
|---|---|---|---|---|---|
| `answer` | `backend/agent/answer.js` | 两页都只取 `intent.zh` 做标签 | 无（直接属性访问） | — | 分发容器：`ui` 给 A2UI、`steps/tool/text/artifacts` 给 AG-UI、`intent` 两边共用 |
| `messages` | `toA2uiMessages(answer)`（`encoder.js:131`） | `/a2ui-cases` | `applyA2uiMessage` → surface store | `A2uiSurface` | 「结构 + 数据」两段式界面描述 |
| `frames` | `toAguiFrames(answer)`（`encoder.js:56`） | `/ag-ui-cases` | `applyAgUiEvent` → run state | `TurnView`（`buildBlocks(turn.log)`） | 带相对时间的**事件流** |

**规则 R1｜两条分支平行，永不交叉。**
`messages` 不是从 `frames` 里拆出来的，`frames` 也不含 A2UI 消息。`toAguiFrames` 只读 `steps/tool/state/text/artifacts`，`toA2uiMessages` 只读 `ui` —— 后端 `turn.js:18-24` 是并排调这两个函数。

**规则 R2｜`answer` 不参与渲染。**
两页都只取 `turn.answer?.intent?.zh` 当一个蓝色标签（`A2uiDemo/ChatPanel.jsx:383`、`AguiDemo/ChatPanel.jsx:149`）。想省流量就改 `output` 参数做内容协商，而不是改渲染器去读 `answer`。

**规则 R3｜「轻量」指读取成本，不指字节数。**
实测同一回合：案例层 `answer` 118 B / `messages` 3537 B，而「随便问」时 `answer` 3943 B 反而比 `messages` 3019 B 还大。选型依据只有一个：**渲染目标要什么形状**。

---

## 二、两页共用的完整链路：会话申请 → 五段流水线 → 交互回传

```
⓪ 申请会话（前端挂载时做一次）
   │  POST mock://agent/session  { resume: 上次那个 id（仅作提示） }
   │  后端 openSession()：认识就复用，不认识就当场新发
   ▼  ← 后端回传的 threadId 是权威值，前端只保管、不自己造
① 输入框（回车 / chip / 点案例卡）
   │  只拿 text，前端不做任何意图判断
   ▼
② 发请求  POST mock://agent/run
   │  请求体只有 { input, output, scope, threadId, runId, surfaceId }
   │  —— 不含业务数据、不含关键词表、不含回复模板
   ▼
③ 后端三层路由（backend/agent/index.js runAgent）
   │  case（手写剧本） → intent（关键词命中） → general（基础应答）
   │  业务数字全部由 DATASETS 现算，不抄第二份
   │  ensureThread()：确认会话 id，认不出就换新的并在响应里回传
   ▼
④ 编码（backend/agent/turn.js buildTurn）
   │  answer = buildAnswer(...)
   │  frames = toAguiFrames(answer, options)
   │  messages = toA2uiMessages(answer, options)
   ▼
⑤ 前端归约 + 渲染
   │  A2UI：reduce(applyA2uiMessage) → store → A2uiSurface
   │  AG-UI：逐帧 applyAgUiEvent → run / log → TurnView
   ▼
⑥ 交互回传（名字 + 用户填的值 + 后端下发的后续动作）
   A2UI：onAction({ name, context, surfaceId })  → POST /resume
   AG-UI：resolve(turnId, action)                → POST /resume（offset = lastAt）
   ▼
   后端 resumeAgent：案例预录优先 → 通用闭环兜底 → 前端 append → 界面增量更新
```

**规则 R7｜「点了必有回响」是硬约束，不靠逐个案例手写。**
一个动作落定后，后端按顺序做三件事，任何一步都不允许「静默什么都不回」：
1. **案例预录优先**：命中案例且配了 `replies`（A2UI）/ `resume`·`reject`（AG-UI）→ 用预录剧本，既有案例零回归；
2. **通用闭环兜底**：没配预录（意图层的点单表单、基础应答、任意新按钮）→ `backend/agent/closure.js` 把动作归一到 7 类，生成贴题回执；
3. **未知动作归 `ack`**：不认识的动作也给「已收到 + 用户填的值」的回执，绝不吞动作。

前端在此规则里只做两件事：把「动作名 + 界面上用户填的值」回传，把返回的增量 append 到本轮；
动作分类、回执文案、状态机全在后端 —— 新增一种业务动作不需要改前端。细则见第 2.2 节。

### 2.2 交互闭环状态机（R7 的展开）

`closure.js` 把任意动作名归一到 **7 个有限类别**，每类对应确定的阶段与回执：

| 类别 | 触发词（正则，后端唯一） | 阶段 | A2UI 回执 | AG-UI 回执 |
|---|---|---|---|---|
| `submit` | submit / confirm / approve / 下单 / 提交 / 确认 | 已受理 | dataModel + 回执卡 | RUN_STARTED→TEXT→RUN_FINISHED |
| `save` | save / draft / 存草稿 / 暂存 | 草稿已保存 | 同上 | 同上 |
| `cancel` | cancel / reject / 取消 / 驳回 | 已取消 | 同上 | 同上 |
| `revise` | regenerate / retry / 换一版 / 修改 | 已换一版 | 同上 | 同上 |
| `detail` | detail / expand / 查看详情 / 展开 | 详情已展开 | 同上 | 同上 |
| `copy` | copy / 复制 | 已复制 | 端侧剪贴板 | 端侧剪贴板 |
| `ack`（兜底） | 其余一切 | 已收到 | 同上 | 同上 |

三条实现要点（改闭环前必看）：

- **回执数据有来源**：杯型 / 甜度来自用户回传的 `context`（前端只传界面上填的值，不做判断）；商品 / 价格来自首轮登记的 `answer.ui`（`session.js` 的 `recordTurnContext`）。任一层缺失，通用文案仍能拼出，不会因缺数据卡死。
- **A2UI 增量不重建界面**：首次追加 `flowCard` 并重挂 `root.children`，之后同一轮再点其它动作只发 `updateDataModel`（幂等）。surfaceId 沿用本轮那个，重绑不对就会被归约器静默丢弃 —— 这正是历史上「点了没反应」的头号原因。
- **后续动作由后端随每轮下发**：`followups`（确认 / 暂存 / 换一版 / 查看详情 / 取消）让表单、看板、图文任何界面都有统一入口。前端只画 label、回传 name，标签在表单场景读 `answer.ui.labels.submit`。

**规则 R4｜前端不许有业务判断。**
`frontend/` 里没有意图表、关键词、文案模板、案例脚本（`useAgUiChat.js:29-30` 明文写着）。把 `backend/` 整个删掉换成真服务，页面一行都不该改。

**规则 R5｜一次回合只建一个 UI 单元。**
A2UI 每次提问一个 `surfaceId`（`chat_1`、`chat_2`…）；AG-UI 每次提问一个 `runId`。两者都按轮次隔离，历史轮次各自可切回。

### 2.1 标识符归属：三个 id 都由后端下发

多轮对话能串起来、界面能对上号，靠的是**三个标识符**。它们的归属权都在服务端 —— 前端自己造会出三件事：多标签页撞车、刷新页面接不上、客户端能伪造别人的会话 id 去读别人的上下文。

| 标识符 | 是什么 | 谁命名 | 出现在哪 | 前端拿到后干什么 |
|---|---|---|---|---|
| **`threadId`** | 一段会话 | **后端**（`openSession` / `ensureThread`） | `X-Agent-Thread` 响应头、响应体 `threadId`、AG-UI 的 `RUN_STARTED.threadId` | 每轮请求原样带回 |
| **`runId`** | 一次运行 | **后端**（`nextRunId`） | 响应体 `runId`、AG-UI 的 `RUN_STARTED.runId` / `RUN_FINISHED.runId` | 只读不写（续跑时服务端重新分配） |
| **`surfaceId`** | 一个界面单元 | **后端**（`nextSurfaceId`） | 响应体 `surfaceId`、A2UI 的 `createSurface.surfaceId` | 从渲染出来的 surface 读回，续跑时沿用 |

**三种下发方式，本仓库同时实现：**

| 方式 | 谁发起 | 本仓库在哪 | 真实项目里 |
|---|---|---|---|
| ① 申请式 | 前端主动要一段会话 | `POST mock://agent/session` → `openSession()` | `POST /api/agent/session` |
| ② 隐式式 | 请求不带 id，服务端当场分配 | `ensureThread()` → 响应带 `X-Agent-Thread` | 首次 run 响应里的 `session` 字段 |
| ③ 事件式 | 协议自带 | `RUN_STARTED.threadId` / `.runId`、`createSurface.surfaceId` | AG-UI / A2UI 规范里本来就有这些字段 |

**完整链路（前端一侧）：**

```
useAgentThread（frontend/hooks/useAgentThread.js）
  │
  ├─ 挂载时 → sessionClient.open({ resume: localStorage 里那个 })
  │            └─ 后端：认识 → 复用（created=false）；不认识 → 新发（created=true）
  │
  ├─ 每轮请求前 → ensureThread()  → 把 id 原样放进请求体的 threadId
  │              （runId / surfaceId 留空 = 「你分配」）
  │
  └─ 每轮响应后 → adoptThread(响应里的 threadId)
                   └─ 服务端换过 id（本地那份过期）就替换；前端不作主
```

**规则 R6｜标识符只能来自后端，前端不许自造。**
前端代码里出现 `threadId: 'thr_xxx'`、`runId: \`run_${n}\``、`surfaceId: \`chat_${n}\`` 这类写法就是错的（守卫 `agent-boundary.test.mjs` 会拦）。协议层的 `thr_local*` 是唯一例外 —— 它的含义是「本地演示、还没有服务端会话」，不是一段会话。

**规则 R6-1｜会话归属域（scope）要前后端都对得上。**
`scope`（`'agui'` / `'a2ui'`）决定「这段对话属于哪个页面」。它由**前端在请求里表达**，但**由服务端记下并校验**：

- 前端：本地存储**按 scope 分键**（`agent-ui-thread-id:agui` / `agent-ui-thread-id:a2ui`），两个页面各存各的，不互相覆盖；
- 后端：复用会话时比对 `session.scope`，**归属域不符就当不认识**，当场换新并回传（`created: true`）。

两道防线缺一不可：只做前端那道能被「直接改 localStorage / 手工调接口」绕过；只做后端那道，用户会看到「两个页面互相把对方的会话顶掉」。

**哪些必须留在前端（别一股脑往后端塞）：**

| 数据 | 归属 | 为什么 |
|---|---|---|
| `turn.id`（React key）、`seqRef` / `logRef` | **前端** | 浏览器内的 UI 状态，不进任何协议 |
| `scope`（agui / a2ui）、`output`（要什么形态） | **前端** | 这是「请求」不是「命令」，前端表达期望 |
| 输入框里的**例句**（`catalog.inputPlaceholder`） | **后端下发** | 例句是内容配置，页面只拼「试着问 / 试着说」这个 UI 前缀 |
| `surfaceId` 的**读回**（`surface.id`） | **前端读、后端发** | 前端只读不编 |
| 本地存储的**键名**（`agent-ui-thread-id:<scope>`） | **前端** | 键名是浏览器实现细节，后端不关心你存在哪个 key —— **但键里要带 scope** |

> **改之前的写法**：`useAgUiChat.js` 里 `const THREAD_ID = 'thr_chat'` 写死，后端 `options.threadId || 'thr_chat'` 又把它当可信输入直接采纳 —— 于是前端那个常量「冒充」了后端会话 id，而后端**从来没有登记过任何会话**。注释写着「真实项目里由后端下发」，代码做的却是「前端假装后端下发了」。`runId` / `surfaceId` 当时也是前端自己数出来的（`run_${n}` / `chat_${n}`），后端只是原样回显。

> 📖 **每一步的完整报文见《AG-UI / A2UI 会话全链路案例》**（`docs/AG-UI-A2UI-SESSION-CASE.md`，/ai-guide 第 11 份）：
> 从进页面拿内容 → 申请会话 → 提问 → 展示 → 追问 → 刷新沿用 → 失效换新 → HITL 续跑 → 跨域拒绝，
> 每步都带真实的请求体、响应体、控制台输出与代码位置。

---

## 三、收益边界：原语 vs 业务卡片（发版判据）

> 这一章回答宣讲时最常被追问的问题：**「既然 Agent 决定 UI 结构，为什么 `A2uiSurface.jsx` 里还要配 20 个类型？」**
>
> 本章给的是**发版判据**（能不能不改前端）。若要看两种形式**完整的优缺点清单**、
> **代码量盈亏平衡点**（交叉点落在第 5 种界面形态前后）与**浏览器实测**，
> 见 `docs/AGUI-A2UI-VS-LEGACY-COMPARE.md`（§2.1 优缺点 / §3.1 盈亏平衡点 / §6 使用场景）。

### 3.1 三层结构：谁在哪一层

| 层 | 内容 | 本仓数量 | 存在哪 | 业务变了要改吗 |
|---|---|---|---|---|
| **第 1 层 · 原语实现** | `Text / Button / Card / Chart / TextField…` | **20 种** | `A2uiSurface.jsx` 的 switch 分支 + `a2uiCatalog.js` 的白名单 | **不改** |
| **第 2 层 · 结构** | 哪些原语、怎么嵌套、绑哪条数据 | 每业务一棵组件树 | `messages` 里的 `updateComponents`（纯 JSON） | 改 JSON，**不发版** |
| **第 3 层 · 数据** | 具体业务数值与文案 | 每业务一份 | `messages`里的 `updateDataModel`（纯 JSON） | 改 JSON，**不发版** |

**规则 B1｜「前端只维护组件白名单」= 前端维护的是第 1 层，不是业务。**
白名单是**运行时安全底座**，必须存在：没有它，Agent 就能下发任意组件名，等于把模型输出当代码执行。

### 3.2 实测：10 个业务案例，只用了 17 种原语

`backend/data/workCases/a2uiWorkCases.js` 里 10 个业务卡片，实际用到的原语种类：

| 业务案例 | 原语种类 | 用到的原语 |
|---|---|---|
| 差旅费用填报（`:50`） | 12 | Column / Row / Text / Tag / Divider / Card / Markdown / MultipleChoice / TextField / DateTimeInput / CheckBox / Button |
| 采购审批（`:200`） | 8 | Column / Row / Text / Tag / Card / Markdown / DataTable / Button |
| OKR 复盘（`:357`） | 9 | Column / Row / Text / Tag / Divider / Markdown / Card / List / Progress |
| 招聘进度（`:467`） | 8 | Column / Row / Text / Tag / Card / DataTable / Markdown / Button |
| 库存健康（`:587`） | 7 | Column / Row / Text / Tag / Card / DataView / List |
| 客户回复（`:707`） | 8 | Column / Row / Text / Tag / Card / Markdown / TextField / Button |
| 活动落地页（`:777`） | 7 | Column / Image / Text / Row / Tag / Markdown / Button |
| 新人引导（`:898`） | 9 | Column / Row / Text / Tag / Card / Progress / List / CheckBox / Markdown |
| 值班排班（`:975`） | 8 | Column / Row / Text / Tag / Markdown / DataTable / MultipleChoice / Button |
| 风控预警（`:1109`） | 7 | Column / Row / Text / Tag / Markdown / DataTable / Button |

**全局只用 17 种原语，越界 0 个。**

> **11/16 补：另外 3 种（`Icon` / `Chart` / `Slider`）由「原语图谱」补齐。**
> 业务案例只用 17 种是**刻意**的——一份业务界面不该为了炫技把白名单用满。
> 但前端同事需要「每种原件怎么写」的现成例子，于是另建 `a2uiPrimitiveCases.js`：
> 20 种原件逐个写一份聚焦案例，再加 3 份混合（合计覆盖全部 20 种），
> 经 `catalogs.a2ui.primitiveCases` 下发，在 `/a2ui-cases` 独立展示。
> 两份数据职责不同：业务案例教**怎么拼业务**，原语图谱教**每块积木本身**。
> 守卫 `agent-primitives.test.mjs` 直接读渲染器 switch 比对，20 种一件不能少。

传统做法里，上面每一行都是一个独立的 React 组件（`ExpenseForm.tsx`、`ApprovalCard.tsx`…）+ 一套接口 + 一次发版。现在它们只是**同一批积木的不同拼法** —— 例如「差旅报销单」在 `a2uiWorkCases.js:50` 是一棵 JSON 树：

```
Column > Row > Text + Tag + Card > Column > Markdown
     + Card > Column > MultipleChoice + TextField
             + DateTimeInput + CheckBox + Button
```

### 3.3 发版判据：什么时候才真的要动前端

| 场景 | 前端改不改 | 要发版吗 |
|---|---|---|
| 新增业务（差旅报销 → 设备领用） | 不改，只写 JSON 组件树 | **不发版** |
| 业务字段变、流程变、换绑定路径 | 不改 | **不发版** |
| 业务卡片要一种**全新形态**（签名板 / 地图 / 甘特图） | 加 1 个原语：白名单 + switch 分支 + 后端骨架 | **要发版** |

**规则 B2｜原语集是收敛的，业务集是无限的。**
所以宣传语里「**可能**完全不用发版」的「可能」就落在这：**能拼出来的都不用发版，需要新积木才发版。**

### 3.4 双重防线：白名单管类型，也管 props

`a2uiCatalog.js` 除了登记「允许哪些类型」，还登记「每个类型允许哪些 props」。这条白名单是**运行时真机制**，不是文档：

```js
// A2uiSurface.jsx:128 —— 渲染前先按白名单裁一遍
const p = filterProps(node.type, node.props)
```

`filterProps`（`a2uiCatalog.js:226`）只裁顶层键，裁掉白名单外的字段（如 `onClick`、`dangerouslySetInnerHTML`）—— 保证**未登记的 props 永远不会进入渲染分支**。

**规则 B3｜类型白名单与 props 白名单都必须与实现同步。**
`catalog` 登记了却没写渲染分支 → 界面凭空少一块；`switch` 实现了却没登记 → 永远走不到。三者由 `tests/unit/agent-ui.test.mjs` 的守卫钉死（catalog ↔ switch 双向零差异 + props 真过滤）。

### 3.5 AG-UI 的同一判据

AG-UI 没有组件白名单，因为它的产物不是组件树而是**事件流**。但判据完全一致：

| 层 | AG-UI 的对应物 | 谁决定 |
|---|---|---|
| 第 1 层 · 原语 | `CUSTOM` 的两种名字：`artifact.render` / `hitl.interrupt`（`AguiDemo/ChatPanel.jsx:38-42`） | 前端 `buildBlocks` 认这两个名字 |
| 第 2 层 · 结构 | 事件序列（RUN_STARTED → TEXT_MESSAGE → TOOL_CALL → …） | 后端按帧下发 |
| 第 3 层 · 数据 | `TEXT_MESSAGE_CONTENT` 的 delta、`STATE_DELTA` 的补丁 | 后端 |

新增一种块（比如「时间线块」）= 前端 `buildBlocks` 加一个分支 + 后端定义 `CUSTOM` 名字 → 要发版；业务过程变长、话术变 = 只改后端帧 → 不发版。

---

## 四、A2UI：消息流水线规则

### 4.1 三种消息的固定时序

```
createSurface      建 surface、指定根组件（A2UI 1.0）
      ↓
updateComponents   下发组件树（邻接表），文字写成 { "@path": ... } 绑定
      ↓
updateDataModel    灌真实数据（文案 / 表格行 / 图表数组）
```

**规则 A1｜先结构、后数据，顺序不可颠倒。**
`updateComponents` 里的 `{ "@path": "/req/title" }` 只有在 `updateDataModel` 落地后才有值；反过来发，界面先渲染一轮空白再跳变。`encoder.js` 就是按这个顺序产出三条消息的。

**规则 A2｜结构消息里不写业务文案。**
文案一律走 `updateDataModel`。好处是数据变化只需补发数据消息，组件树完全不用重发。

> **A2UI 1.0（12/15 起）**：三条消息的顶层都要带 `"version": "1.0"`；组件定义改扁平、绑定改 `@path`、字面量裸写；`updateDataModel.value` **必填**（删键写 `null`）。逐字段核对见 `docs/AG-UI-A2UI-PROTOCOL-1.0.md`。

### 4.2 归约：messages → surface store

`ChatPanel.jsx:86`：

```js
const base = active.messages.reduce(
  (acc, f) => applyA2uiMessage(acc, f.msg),
  createSurfaceStore()
)
```

四种消息语义（两代信封统一归一，v0.8 / v0.9 / v1.0 都吃）：

| 消息 | 作用 | 落到 store |
|---|---|---|
| `beginRendering` / `createSurface` | 建 surface、定根组件 | `surfaces[id]` 初始化 |
| `surfaceUpdate` / `updateComponents` | 下发或增量组件 | `components`（邻接表）、`order` |
| `dataModelUpdate` / `updateDataModel` | 写数据模型（按路径合并，非整体替换） | `dataModel[path]` |
| `deleteSurface` | 删 surface | 移除该 surface |

**规则 A3｜归约器必须是纯函数。**
`applyA2uiMessage(store, msg)` 返回新 store，不读 `Date.now()`、不 `fetch`、不 import `backend/`。同一串消息必须归约出逐字相同的结果，否则无法单测、也无法在别的页面复用。

**规则 A4｜surface 只被本轮消息修改。**
历史轮次的 `messages` 是冻结的，切回旧界面时重新归约出当时的样子；新消息只 append 到当前轮（`ChatPanel.jsx:243`）。

### 4.3 渲染：白名单组件树

入口 `A2uiSurface({ store, surfaceId, onAction, onFieldChange })`：

1. `pickSurface(store, surfaceId)` 取目标 surface（缺省取第一个）。
2. `renderNode(id, ctx, depth)` 递归渲染，`ctx` 携带作用域前缀，用于把相对路径拼成绝对路径。
3. 三条硬防线：

| 防线 | 实现 | 防什么 |
|---|---|---|
| 白名单 | `isCatalogComponent(node.type)` 不成立 → 渲染占位块 | 后端下发未知组件时绝不 `eval`、绝不动态 import |
| 深度上限 | `MAX_DEPTH = 24` | 组件自引用造成死循环 |
| URL 校验 | `isSafeUrl` | `javascript:` 伪协议注入 |

**规则 A5｜组件类型到 antd 的映射是封闭表。**
`Text/Markdown/DataTable/Chart/DataView/Button/TextField/CheckBox/Slider/MultipleChoice` 之外的类型没有渲染分支 —— 加新组件必须同时改白名单、映射表和后端骨架，缺一处就会被拦下（未登记 → 占位块；已登记但没实现 → 「已登记但尚无渲染实现」提示块）。

**规则 A5-1｜props 白名单在渲染前生效。**
`A2uiSurface.jsx:128` 的 `const p = filterProps(node.type, node.props)` 会裁掉白名单外的顶层键 —— Agent 幻觉出的 `onClick` / `dangerouslySetInnerHTML` 之类字段进不了渲染分支（只裁顶层，嵌套结构由各自的解析函数负责）。

**规则 A6｜取值只走 `resolveValue`。**
支持四种值：**裸字面量**（A2UI 1.0）、**路径绑定**（`{ "@path": "/x" }`）、**函数调用**（`{ "@call": "fn" }`）、数组 / 普通值。0.8 的 `{literalString}` / `{path}` 仍被兼容（`@` 前缀优先）。渲染器不许直接读 `dataModel` 字面 key，否则 template 内部子组件的相对路径会失效。

### 4.4 表单：受控组件必须写回

`Input/Select/Checkbox/Slider` 的值**实时从 `dataModel` 读**：

```js
const value = toText(resolveValue(p.value, ctx))          // 来自 dataModel
<Input value={value} onChange={(e) => onFieldChange?.(path, e.target.value)} />
```

**规则 A7｜`onFieldChange` 必须把值写回 `dataModel`，否则表单「无法输入」。**
只 log 不写回，每次重渲染都会从原始 `dataModel` 取值，用户敲的字被还原成初始值。当前实现用一张按轮次隔离的覆盖表接住（`ChatPanel.jsx`）：

```js
const [formValuesByTurn, setFormValuesByTurn] = useState({})   // { [轮次id]: { [path]: value } }

const handleFieldChange = (path, value) => {
  if (!path) return
  logAction('dataModelChange', { path, value })
  setFormValuesByTurn((prev) => ({
    ...prev,
    [active?.id]: { ...(prev[active?.id] || {}), [path]: value },
  }))
}

// store 的 useMemo 里，归约完 messages 后把覆盖值再写一遍
for (const [path, value] of Object.entries(formValuesByTurn[active.id] || {})) {
  next = applyA2uiMessage(next, { version: '1.0', updateDataModel: { surfaceId: sid, path, value } })
}
```

覆盖表按轮次 id 存，切回历史界面时各自保留、互不串台。

### 4.5 交互：只回传名字

**规则 A8｜前端不决定「点了通过要改哪张表」。**
按钮 `onClick` 只抛 `onAction({ name, context, surfaceId })`；`context` 是有限上下文（案例 id、行 id），**不是整棵组件树**。服务端 `resumeAgent` 据此决定补发哪段剧本，前端只负责 append 返回的 `messages`。

**规则 A9｜回传的 `name` 必须是后端认识的枚举。**
加按钮 = 后端加一条分支 + 前端加一个骨架；只改前端会出现「点了没反应」。

---

## 五、AG-UI：事件流水线规则

### 5.1 帧表与播放器

后端产出的是**带相对时间的事件数组**：

```js
frames = [ { at: 0, event: { type: 'RUN_STARTED', threadId, runId } }, { at: 24, event: { ... } }, ... ]
```

前端 `useAgUiChat` 维护 `{ frames, cursor, log, run }`：

| 字段 | 含义 |
|---|---|
| `cursor` | 已消费帧数（播放进度） |
| `log` | 已消费的**原始事件**列表（`AguiDemo/ChatPanel.jsx:56` 用它 `buildBlocks` 出块） |
| `run` | 折叠后的**语义状态**（messages / toolCalls / steps / shared / custom / reasoning） |

**规则 G1｜播放是「按帧 tick」，不是一次性赋完。**
`useAgUiChat.js:219-230`：每帧延迟 `max(16, (at − prevAt) / speed)` 毫秒，逐帧 `log.push` + `applyAgUiEvent`。所以一次提问会渲染很多次 —— 这是回放机制，不是重复请求。

**规则 G2｜`frames` 只增不改。**
首次返回给全量帧；HITL 续跑只 append 新帧（`useAgUiChat.js:208`）。已播过的帧不回退，`cursor` 单调递增。

### 5.2 归约：事件 → run state

`applyAgUiEvent(state, event)`（`aguiEvents.js`），**八组**事件见 `AGUI_EVENT_GROUPS`（AG-UI 1.0 口径，共 31 种）：

| 组 | 代表事件 | 落到 run |
|---|---|---|
| 生命周期 | `RUN_STARTED` / `STEP_STARTED` / `STEP_FINISHED` / `RUN_FINISHED` / `RUN_ERROR` | `status`、`steps`、`outcome`、`interrupts` |
| 文本 | `TEXT_MESSAGE_START` / `_CONTENT` / `_END` / `_CHUNK` | `messages`（按 `messageId` 归并、`content` 累加） |
| 工具 | `TOOL_CALL_START` / `_ARGS` / `_END` / `_RESULT` / `_CHUNK` | `toolCalls`（`args` 拼接、`status` 迁移） |
| 推理 | `REASONING_*`（含 `REASONING_ENCRYPTED_VALUE`） | `reasoning`（单独存放，绝不拼进正文）、`encryptedValues` |
| 共享状态 | `STATE_SNAPSHOT` / `STATE_DELTA` / `MESSAGES_SNAPSHOT` | `shared`、`patches` |
| 活动 | `ACTIVITY_SNAPSHOT` / `ACTIVITY_DELTA`（增量字段名是 `patch`） | `activities` |
| 子代理 | `SUBAGENT_STARTED` / `_FINISHED` / `_ERROR` | `subagents` |
| 特殊 | `RAW` / `CUSTOM` | `custom` 追加 |

四条归约铁律：

**规则 G3｜纯函数。** 返回新对象，不改入参；不读 ref、不 `Date.now()`、不 import `backend/`。同一事件序列必须产出逐字相同的状态（FE-07 注释钉死）。

**规则 G4｜按 id 归并，不假设连续性。**
文本增量按 `messageId`、工具参数按 `toolCallId` 用 `upsert` 合并。真实 SSE 里同一条消息的事件可能被别的消息插队，不能写成「上一条一定是同 id」。

**规则 G5｜未知事件不抛错。**
`default` 分支只 `count + 1`（`aguiEvents.js:352-354`）。旧前端遇到新事件必须能继续跑，否则协议升级即白屏。

**规则 G6｜`STATE_DELTA` 单条失败只跳过。**
RFC 6902 补丁路径不存在时 `applyJsonPatch` 抛错，归约器 catch 后保留原 `shared`、`patches` 置空（`aguiEvents.js:313-324`）—— 一条坏补丁不能让整轮运行失败。

### 5.3 CUSTOM 的两种用途

`frames` 里只有两种 `CUSTOM`，`buildBlocks` 也只认这两个名字（`AguiDemo/ChatPanel.jsx:38-42`）：

| `name` | 载荷 | 用途 |
|---|---|---|
| `artifact.render` | 图表 / 表格 / 图片 / 文案描述 | 让事件流里能插「产物块」 |
| `hitl.interrupt` | 待确认动作 + 上下文 | 挂起等人工决策 |

**规则 G7｜协议里不留空位。**
没有第三种「随便塞点东西」的 CUSTOM —— 要加新块，先在文档和后端定义名字，再改 `buildBlocks` 的分支。

### 5.4 HITL 续跑

```
用户点「批准 / 拒绝」
   │  resolve(turnId, decision)        先本地记 decision
   ▼
POST /resume { caseId, decision, offset: frames[last].at, runId: `${turnId}_${decision}` }
   ▼
后端只返回 at > offset 的帧  →  前端 append  →  cursor 继续往下播
```

**规则 G8｜续跑必须带 `offset`。**
`offset = lastAt`（`useAgUiChat.js:197`），否则会把已播过的帧再补一遍，界面出现重复块。这条和 A2UI 的「只 append 增量」是同一条原则的两种实现。

---

## 六、两套规则逐维度对照

| 维度 | A2UI | AG-UI |
|---|---|---|
| 传输形态 | 4 条完整消息（一次性） | N 帧事件流（带 `at` 相对时间） |
| 结构与数据 | **分离**（组件树绑 `{path}`，数据单独灌） | **合一**（事件按 id 归并出消息/工具/状态） |
| 时序要求 | 强序：建 surface → 结构 → 数据 | 弱序：只需按 id 归并，允许交错 |
| 增量方式 | append 新的 `updateDataModel` / `updateComponents` | append 新帧，`cursor` 单调前进 |
| 渲染输入 | surface store（邻接表 + dataModel） | `log`（出块）+ `run`（取详情） |
| 第 1 层原语 | 20 种组件（`a2uiCatalog` 白名单 + `A2uiSurface` switch） | 2 种 CUSTOM（`artifact.render` / `hitl.interrupt`） |
| 第 2 层结构 | 组件树 JSON（`updateComponents`） | 事件序列（帧） |
| 第 3 层数据 | 数据模型 JSON（`updateDataModel`） | delta 文本 / `STATE_DELTA` 补丁 |
| 交互回传 | `onAction({name, context, surfaceId})` | `resolve(turnId, decision)` |
| 安全底线 | 组件白名单 + props 白名单 + 深度上限 + URL 校验 | 未知事件不抛错 + 补丁失败降级 |
| 历史保留 | 每轮一个 surface，冻结可切回 | 每轮一个 run，`log`/`run` 各自保留 |
| 失败降级 | 未知组件渲染占位块 | `RUN_ERROR` 置 status + error，已到帧仍可看 |
| 前端业务代码 | 0（无意图表/文案/数字） | 0（同左） |
| 业务变了要发版吗 | 否（只改后端 JSON），除非要用全新原语 | 否（只改后端帧），除非要加新 CUSTOM 名字 |

---

## 七、硬规则清单（改代码前自查）

**共用**
- [ ] R4 前端不新增任何意图判断、关键词、业务数字、回复模板
- [ ] R5 每次提问只建一个 surface / 一个 run，按轮次隔离
- [ ] R6 标识符只来自后端：前端不写死 `threadId`，不自己造 `runId` / `surfaceId`
- [ ] R6-1 归属域前后端对得上：本地存储键带 scope，服务端复用时校验 `session.scope`
- [ ] R6 标识符只来自后端：前端不写死 `threadId`，不自己造 `runId` / `surfaceId`
- [ ] 归约器是纯函数，能在零依赖单测里跑
- [ ] 新增字段先定契约（`shared/`），再改后端产出，最后改前端归约
- [ ] **B2 先问一句「这能用现有原语拼出来吗」** —— 能就别动前端（见第三章发版判据）

**A2UI**
- [ ] A1 消息顺序：`createSurface` → `updateComponents` → `updateDataModel`
- [ ] A2 结构消息不写业务文案，文案一律走 dataModel
- [ ] A5 新组件同时改白名单 + 映射表 + 后端骨架（三处缺一不可）
- [ ] A7 表单改动必须写回 dataModel（覆盖表按轮次隔离）
- [ ] A8 动作只回传名字 + 有限上下文，不回传整棵树
- [ ] B3 加新原语时，catalog 登记 / switch 分支 / props 白名单**三处同步**，且过守卫

**AG-UI**
- [ ] G2 `frames` 只 append，不重排、不截断
- [ ] G4 按 `messageId` / `toolCallId` 归并，不假设连续
- [ ] G5 未知事件走 `default` 计数，不抛错
- [ ] G7 新增 CUSTOM 必须先在文档定义名字
- [ ] G8 续跑带 `offset = 最后已播帧的 at`

---

## 八、症状 → 定位

| 症状 | 大概率原因 | 看哪里 |
|---|---|---|
| A2UI 界面全是占位灰块 | 组件 `type` 不在白名单 | `a2uiCatalog.isCatalogComponent` + 后端骨架 |
| A2UI 某块界面**凭空消失**（无占位块） | catalog 登记了但渲染分支缺失（旧版 `default: null`） | `A2uiSurface.jsx` 的 `default` 分支（B3） |
| A2UI 某个 prop 不生效（如 `align` 失效） | 该 prop 没登记进 props 白名单，被 `filterProps` 裁掉 | `a2uiCatalog.js` 对应条目的 props（B3） |
| A2UI 文字空白 / 显示 `{ "@path": ... }` 原文 | `updateDataModel` 没下发，或 path 与 dataModel key 不一致 | 控制台 `④` 的 `messages[2].msg` |
| A2UI 表单输不进去 | `onFieldChange` 没写回 dataModel | `ChatPanel.jsx` 的覆盖表合并段（A7） |
| A2UI 点按钮没反应 | 没带 `surfaceId`（增量被静默丢弃），或没发 `/resume` | `/resume` 请求体 + `resumeAgent` 的预录/兜底两条分支（R7） |
| 意图层 / 基础应答界面点按钮只弹提示 | 旧版「没 caseId 就短路」还没拆 | `closure.js` 兜底 + 前端 `handleAction` 总是发 resume（R7） |
| 回执里丢了用户填的杯型 / 金额 | `context` 没从按钮一路透传到 resumeAgent | `a2uiBindings.resolveActionContext` → `/resume` body → `resumeAgent` options.context |
| A2UI 切回历史界面看到新数据 | 历史轮次被当轮消息污染 | 是否误把新消息 append 到旧轮（A4） |
| 新增业务后前端也要改 | 业务要用一种**全新形态**，得加新原语 | 第三章 3.3 发版判据（B2） |
| AG-UI 提问一次渲染几十次 | 逐帧回放，不是重复请求 | `useAgUiChat.js:219-230` 的 cursor tick（G1） |
| AG-UI 界面有重复块 | 续跑没带 `offset`，重复补帧 | `useAgUiChat.js:197`（G8） |
| AG-UI 白屏 / 报错中断 | 归约器对未知事件抛了错 | `applyAgUiEvent` 的 `default` 分支（G5） |
| AG-UI 共享状态整块丢失 | `STATE_DELTA` 失败被整体覆盖 | `aguiEvents.js:313-324`（G6） |
| 两页看到的后端文案不一样 | 前端抄了第二份文案/数字 | `Grep` 前端目录有无业务字符串（R4） |
| 每轮请求的 threadId 都不变、刷新就丢对话 | 前端写死了 threadId，服务端根本没登记会话 | `useAgentThread` 有没有接上（第 2.1 节 / R6） |
| 后端换了 threadId，前端还在发旧的 | 响应里的权威 id 没被 `adoptThread` 收下 | `useAgUiChat` / `ChatPanel` 的 `adoptThread` 调用处 |
| A2UI 增量消息挂到了新界面上 | 续跑没带服务端给的 surfaceId，服务端新分配了一个 | 续跑请求体里的 `surfaceId`（第 2.1 节 / R6） |
| 两个页面互相把对方的会话顶掉 | 本地存储共用一个键，且服务端不校验归属域 | `threadStorageKey(scope)` + `session.js` 的 scope 比对（R6-1） |
| 拿 A2UI 的会话 id 去 AG-UI 页续上了 | 服务端复用时不校验 scope | `openSession()` / `ensureThread()` 的 scope 比对（R6-1） |
| 帧里的 runId 每轮都一样 | 后端在回显前端提议的 runId，前端该留空让服务端分配 | `runAgent` 的 `nextRunId()` 与请求体 `runId: ''` |

---

## 九、这套规则的可搬运性

`frontend/views/` 现在**只吃 props**：不 import `backend/`、`client/`、`hooks/`，也不读 `shared/` 的模块状态（`TraceControl` 已改为受控组件，状态由 `useAgentTrace` 持有）。

搬走一套 UI 需要带的文件：

```
frontend/views/           9 个渲染组件（含 TraceControl）
frontend/protocol/        a2uiMessages.js / a2uiBindings.js / a2uiCatalog.js / aguiEvents.js / chartSpec.js
frontend/client/          sessionClient.js（会话 id 接入层）+ turnClient.js / agentClient.js
frontend/hooks/           useAgentThread.js（会话 id 的状态与持久化）
```

外部依赖只有 `react`、`antd`、`@ant-design/icons`、`react-markdown` + `remark-gfm`、`echarts`，全部已在 `package.json` 登记，**不需要额外 install**。

换真后端时只动两处：删掉 `shared/bootstrap.js` 里 `installMockFetch(createMockFetch)`，把端点从 `mock://` 换成真实地址（`runtime.js` 的 `getMockFetch()` 返回 null 时自动退回原生 `fetch`）。归约器、渲染器、交互规则全部不用改 —— 这就是把规则和传输解耦的收益。

会话这一段也是同样的解耦：前端只认 `POST /api/agent/session` 这一个契约，后端换成 Redis / DB 存会话（`backend/agent/session.js` 换成真实现）时，前端 `useAgentThread` 一行不用改。

---

## 增量补记（2026-12-04）

- **<mark>12/03</mark> · Vue 侧协议页**：Vue 子应用新增 <mark>`/ai/ag-ui`、`/ai/ag-ui-cases`、`/ai/a2ui`、`/ai/a2ui-cases` 四页</mark>（`/ai/chat` 为旧入口别名），<mark>用组合式函数重写同一条「输入 → 协议帧 → 界面」链路</mark>。
- **<mark>12/04</mark> · 聊天体验升级**：<mark>`/ag-ui`、`/a2ui` 文档区末尾新增共享 `UpgradeTab`</mark>；<mark>A2UI 案例对话改为流式吸底自动跟随</mark>；<mark>推荐问三池轮换按 id 去重</mark>。流程规则 R/B/A/G 未变。
- 完整六项能力见 `docs/CHATBOT-FEATURES-REUSE.md`。
