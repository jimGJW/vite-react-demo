# A2UI 前端数据处理与渲染逻辑（对照接口返回）
<!-- doc-time-meta -->
> 🕐 生成时间：2026-11-19 ｜ 最后升级修改：2026-12-15

> **页面分工（11/24）**：`/ag-ui`、`/a2ui` 只讲知识与协议流程；全部具体案例与「输入一句话」对话已独立到 `/ag-ui-cases`、`/a2ui-cases`。本文中出现「下方对话 / 底部案例库」的历史描述，均按此分工理解。


> 适用页面：`/a2ui-cases`（`src/pages/A2uiCasesDemo/ChatPanel.jsx`）；流程回放页 `/a2ui` 不含对话面板。
> 目标：让你看到「接口返回的数据 → 前端怎么存 → 怎么变成界面」的完整链路。
> 后端代码（`backend/`）跑在浏览器进程内（经 mock fetch 接管），所以调试时在浏览器控制台能看到后端日志，但来源栏会标 `backend/...`。

---

## 1. 接口返回格式（POST /api/agent/run）

前端挂载时先 `POST mock://agent/session` 申请会话，拿到服务端下发的 `threadId`；
之后每轮在 `turnClient.js` 里 `POST mock://agent/run`，请求体只带：

```json
{
  "input": "帮我点一杯燕麦拿铁",
  "output": "turn",
  "scope": "a2ui",
  "threadId": "thr_7f3a91",
  "runId": "",
  "surfaceId": ""
}
```

> `runId` / `surfaceId` 留空表示「你分配」。刷新时 `threadId` 带上次服务端回传的值；
> 服务端认就复用、认不出就换新的并回传，前端只认响应里的那个，不自己造。

后端 `runAgent()` 返回（即 `res.data`，也是你控制台 `④ [前端·收到 fetch 返回数据]` 打印的完整对象）：

```jsonc
{
  "layer": "intent",          // 命中层：intent | general | case（实战案例）
  "caseId": null,             // 命中实战案例时才有，如 "case-approval"
  "threadId": "thr_7f3a91",   // 权威会话 id
  "runId": "run_9c2",         // 本轮运行 id，由服务端分配
  "surfaceId": "surf_4d8",    // 本轮界面单元 id，由服务端分配
  "scope": "a2ui",
  "answer": {                 // 【标准答案 · 唯一真源】协议无关的语义对象
    "input": "帮我点一杯燕麦拿铁",
    "intent": { "id": "order", "zh": "点单下单", "score": 1, "matched": ["燕麦拿铁"] },
    "title": "下单草稿",
    "tool": { "name": "create_order_draft", "args": { ... }, "result": "草稿 #D-2048 · 38 元" },
    "text":  ["按你的偏好生成了草稿…", "…点「提交订单」才会真正下单。"],
    "state": { "draftId": "D-2048", "amount": 38, "etaMinutes": 12 },
    "artifacts": [ { "kind": "table", "title": "订单明细", "rows": [ ... ] } ],
    "ui":    { "kind": "form", "title": "☕ 确认你的订单", "priceText": "合计 ¥38", "...": "..." }
  },
  "messages": [               // 【A2UI 协议消息】界面渲染只认这一份（A2UI 1.0 信封）
    { "note": "建 surface",     "msg": { "version": "1.0", "createSurface":  { "surfaceId": "surf_4d8", "root": "root", "catalogId": "demo-catalog" } } },
    { "note": "下骨架（组件树，文字用 @path 绑定）", "msg": { "version": "1.0", "updateComponents": { "surfaceId": "surf_4d8", "components": [ ... ] } } },
    { "note": "灌数据（真实文案/表格）",  "msg": { "version": "1.0", "updateDataModel":   { "surfaceId": "surf_4d8", "path": "/", "value": { ... } } } }
  ]
}
```

> **A2UI 1.0 的三个必记点**（12/15 起后端实时生成路径已全部改 1.0）：
> 1. 每条消息顶层**必须有 `version: "1.0"`**（schema 里是 `const`）。
> 2. 组件定义**扁平**：`{ id, component: "Text", ...props }`；绑定用 **`@path`**，字面量**裸写**。
> 3. **`updateDataModel.value` 必填**；要删键写 `null`（0.9 是省略 `value`）。
>
> 归约器**同时认 0.8 与 1.0**，所以存量案例数据（0.8 形状）继续可读；但**新生成的界面一律 1.0**。逐字段核对见 `docs/AG-UI-A2UI-PROTOCOL-1.0.md`。

### 关键点

- **`answer` 是「标准答案」，内容全在后端用 `datasets.js` 的数据 + `intents.js` 的口径算出来**，前端不生成任何数字/文案。
- **`messages` 是同一份答案按 A2UI 协议「编码」出来的界面描述**——`A2uiSurface` 只认它，不读 `answer`。
- 实战案例（如「审批·采购申请」）`answer` 往往只剩 `{ intent, caseGroup, caseId }`，业务内容**全在 `messages` 里**（手写的三条脚本）。

---

## 2. answer / messages / frames 各管什么（先把「轻量」定义清楚）

三份东西是同一份决策的三种表示。**没有哪一份绝对更「轻」**，先看实测
（`createDefaultTurnClient().ask()` 的真实返回，UTF-8 字节数）：

| 输入 | 命中层 | `answer` | `frames` | `messages` |
|---|---|---|---|---|
| 帮我点一杯燕麦拿铁 | intent | 1290 B | 2646 B / 23 帧 | 3438 B / 4 条 |
| 上月各渠道营收怎么样？ | intent | 2165 B | 3382 B / 28 帧 | 3525 B / 4 条 |
| 帮我审批一下采购申请 | case | **118 B** | 4 B / 0 帧 | **3537 B / 3 条** |
| 今天天气怎么样 | general | 3943 B | 6537 B / 50 帧 | 3019 B / 3 条 |

所以「轻量」在本项目里**只指读取成本与依赖面，不指字节数**：

1. **读取成本**：`answer` 是 O(1) 属性访问；`messages` 必须先 `reduce(applyA2uiMessage)`
   归约成 surface store；`frames` 必须逐帧 `applyAgUiEvent` 折叠成 run state。
2. **依赖面**：`answer` 不依赖任何渲染器（谁都能读）；`messages` 只有白名单组件树
   渲染器（`A2uiSurface`）认识；`frames` 只有事件归约器认识。
3. **信息完整性**：案例层 `answer` 可能只剩 `{ intent, caseGroup, caseId }` ——
   它又轻又没用，因为业务内容全在手写的 `messages` 里。

逐项对照上表：intent 层三份都不小；case 层 `answer` 极轻而 `messages` 极重；
general 层 `answer`（3943 B）甚至比 `messages`（3019 B）还大。
**字节数完全不能作为选型依据**，唯一依据是「渲染目标要求什么形状」：

| 渲染目标 | 必须读 | 原因 |
|---|---|---|
| `/a2ui-cases` 的 `A2uiSurface` | **`messages`** | 它是「白名单组件树」渲染器，需要一棵带 `Text/Card/DataTable/Button`、用 `p('/req/x')` 路径绑定的递归组件树；`answer.ui` 只是扁平的 `kind+标题+结论`，形状对不上 |
| `/ag-ui-cases` 的 `TurnView` | **`frames`**（经 `applyAgUiEvent` 折成 `run`） | 它是逐帧回放器，渲染源是事件流；`answer` 只贡献一个 `intent.zh` 标签（`AguiCasesDemo/ChatPanel.jsx`） |
| 聊天气泡标题 / 历史列表 / 调试 dump | **`answer`** | 只要一句标题或一个结论，不值得为它跑归约器（`A2uiDemo/ChatPanel.jsx:383` 的同款用法） |

一句话：`answer` 永远是唯一真源，日志里看到的漂亮字段都是它；`messages`/`frames` 是同一份决策按前端渲染器需要的协议重新编码的产物（`encoder.js` 就是那座桥）。哪怕最简单的「咖啡」，`/a2ui` 也只读 `messages` —— 而两个案例对话页的 `answer` 都只用来显示一个标签，不参与渲染。

---

## 3. 前端拿到数据后怎么处理（核心）

### 3.1 `messages` → `store`（归约）

在 `ChatPanel.jsx` 的 `store = useMemo(...)`，把本轮 `messages` 逐条喂给纯函数 `applyA2uiMessage`（`frontend/protocol/a2uiMessages.js`）：

```js
const base = active.messages.reduce(
  (acc, f) => applyA2uiMessage(acc, f.msg),
  createSurfaceStore()
)
```

归约结果 `store` 的内部结构：

```js
{
  surfaces: {
    [surfaceId]: {
      id, root, catalogId, rendered: true,
      components: { [id]: { id, type, props } },  // 组件邻接表（id 互相引用）
      order: [id, ...],                            // 组件挂载顺序
      dataModel: { "/req": { title: "研发部 12 台显示器采购", ... } }  // 数据模型
    }
  },
  lastOp
}
```

四种消息语义（两代信封统一归一）：

| 消息 | 作用 | 落到 store |
|---|---|---|
| `beginRendering` / `createSurface` | 建 surface、定根组件 | `surfaces[id]` 初始化 |
| `surfaceUpdate` / `updateComponents` | 下发/增量组件（邻接表） | `components`、`order` |
| `dataModelUpdate` / `updateDataModel` | 写数据模型（路径合并，非替换） | `dataModel[path]` |
| `deleteSurface` | 删 surface | 移除 |

> **1.0 归约器的三条特殊处理**（`frontend/protocol/a2uiMessages.js`）：
> 1. **组件信封键摘出**：`@metadata` / `@catalogId` / `@accessibility` / `@checks` 会被摘到组件的 `envelope` 字段，不参与 props 渲染。
> 2. **`null` = 删键**：`updateDataModel` 的 `value` 为 `null` 时**删除该键**（1.0 语义）。归约器用 `hasValue` 区分「没传 value」与「传了 null」——这两种在 0.9 / 1.0 里语义相反，混淆会静默删错数据。
> 3. **四类函数调用消息**：`callRendererFunction` / `rendererFunctionResponse` / `callAgentFunction` / `agentFunctionResponse` 归一到 `store.functionCalls` / `store.functionResponses`，不参与渲染。

### 3.2 dataModel 是什么：结构 / 数据分离

A2UI 把「界面长什么样」和「里面填什么」彻底分开：

- **结构消息**（`updateComponents`）只发组件树，文字写成绑定：
  ```json
  { "id": "title", "component": "Text", "text": { "@path": "/req/title" }, "usageHint": "h2" }
  ```
- **数据消息**（`updateDataModel`）才发真实文案：
  ```json
  { "version": "1.0", "updateDataModel": { "surfaceId": "surf_4d8", "path": "/",
    "value": {
      "req": {
        "title": "研发部 12 台显示器采购",
        "quotes": [ /* A/B/C 供应商行 */ ]
      }
    }}}
  ```

渲染时 `resolveValue({ '@path': '/req/title' }, ctx)` 去 `dataModel` 取值，于是 `p('/req/title')` 变成你看到的「研发部 12 台显示器采购」。**数据变了只需发 `updateDataModel`，组件树完全不用重发。**

> 0.8 的写法是 `contents[].valueMap[].valueString`（带类型后缀），归约器仍认；但**新生成的一律 1.0**：普通 JSON + `@path`。

### 3.3 表单「能输入」的关键（本次修复点）

`A2uiSurface` 里的 `Input/Select/Checkbox/Slider` 全是**受控组件**，值从 `dataModel` 实时读取：

```js
// A2uiSurface.jsx · TextField
const value = toText(resolveValue(p.value, ctx))   // 来自 dataModel
<Input value={value} onChange={(e) => onFieldChange?.(path, e.target.value)} />
```

所以 **`onFieldChange(path, value)` 必须把改动写回 `dataModel`，否则每次重渲染都从原始 `dataModel` 取值，你输入的内容被「还原」成初始值——表单就「无法使用」**。

修复做法（`ChatPanel.jsx`）：用一张覆盖表接住改动，再合并进 store 的 `dataModel`：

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

// store 的 useMemo 里：把覆盖表合并进 dataModel（A2UI 1.0 信封）
const overrides = formValuesByTurn[active.id] || {}
for (const [path, value] of Object.entries(overrides)) {
  next = applyA2uiMessage(next, { version: '1.0', updateDataModel: { surfaceId: sid, path, value } })
}
```

> 覆盖表按「轮次 id」存，切回历史界面时各自保留，互不串台。

---

## 4. 渲染逻辑（A2uiSurface）

入口：`A2uiSurface({ store, surfaceId, onAction, onFieldChange })`

1. `pickSurface(store, surfaceId)` 取目标 surface（缺省取第一个）。
2. `renderNode(id, ctx, depth)` 递归渲染：
   - **白名单**：`isCatalogComponent(node.type)` 不成立 → 降级成占位块（绝不 eval）。
   - **深度上限** `MAX_DEPTH=24`：防自引用死循环。
   - **图片** `isSafeUrl` 校验：挡 `javascript:` 伪协议。
3. 组件类型 → antd 组件映射（节选）：

   | A2UI 类型 | 渲染为 | 取值方式 |
   |---|---|---|
   | `Text` / `Markdown` | `Title`/`div`/`MarkdownText` | `resolveValue(p.text)` |
   | `DataTable` | `DataTable` | `resolveValue(p.columns/p.rows)` |
   | `Chart` / `DataView` | `ChartView`/`DataView` | `resolveValue(p.categories/p.series)` |
   | `Button` | `Button` | `onClick → onAction({ name, context, surfaceId })` |
   | `TextField` | `Input` | `value=resolveValue(p.value)`，`onFieldChange(bindPath(p.value), v)` |
   | `CheckBox`/`Slider`/`MultipleChoice` | 对应 antd 控件 | 同上 |

4. **数据绑定**：`resolveValue` 支持四种值——**裸字面量**（1.0）、**路径绑定**（`{ '@path': '/x' }`）、**函数调用**（`{ '@call': 'fn' }`）、数组 / 普通值；0.8 的 `{literalString}` / `{path}` 仍被兼容（`@` 前缀优先）。`bindPath` 把组件里的相对路径拼成绝对路径（template 内部子组件用相对路径，靠作用域前缀下沉）。
5. **动作只回传名字**：点按钮时组件 `onClick` 只抛 `onAction({ name: 'approve', context: {...}, surfaceId })`，**前端不决定「点了通过要改哪张表」，由后端 `resumeAgent` 决定补发哪段剧本**。

---

## 5. 完整链路（一张图）

```
页面挂载 / 刷新
   │  前端先 POST mock://agent/session（刷新时带上次 threadId）
   ▼
⓪ [后端] 校验 scope + 会话归属 → 下发权威 threadId（X-Agent-Thread 也回一份）
   │  useAgentThread.adoptThread() 用返回值覆盖本地提示值
   ▼
输入框回车 / 点 chip
   │  ask(text)
   ▼
① [前端] POST mock://agent/run（input + scope + threadId；runId / surfaceId 留空）
   │  turnClient.js → doFetch
   ▼
② [后端] fetch.js 收到 → server.js 路由分发 → agent/index.js runAgent 三层路由
   │  （案例 → 意图 → 基础应答，全在 backend/，数字/文案用 DATASETS 算）
   ▼
③ [后端] 分配 runId / surfaceId，encoder.js 把 answer 编码成 messages
   │  （createSurface → updateComponents → updateDataModel，A2UI 1.0 信封，id 全用服务端回传值）
   ▼
④ [前端] 收到返回：res.data = { answer, messages, caseId, layer, threadId, runId, surfaceId, scope }
   │  turnClient.js 解析 → ChatPanel finish() 写进 turns state
   ▼
⑤ [前端] store = useMemo(applyA2uiMessage 逐条归约 messages)
   │  + 把 formValuesByTurn 覆盖表合并进 dataModel（表单可交互）
   ▼
⑥ [前端] A2uiSurface 递归渲染：白名单组件 + 路径绑定取 dataModel
   │  用户改输入框 → onFieldChange → 写回 dataModel（覆盖表）
   ▼
   用户点按钮 → onAction({name, context, surfaceId}) → 后端 resumeAgent 补发增量 messages
```

---

## 6. 常见排查

- **表单输不进去**：检查 `onFieldChange` 是否真的把值写回了 `dataModel`（见 3.3）。本次修复前就是漏了这一步。
- **界面文字是空白/占位**：多半 `updateDataModel` 没下发，或组件里的 `{ "@path": ... }` 与 `dataModel` 的实际 key 对不上。展开控制台 `④` 打印的 `messages[2].msg`（updateDataModel）对照即可。
- **想看原始协议消息**：页面底部「surface · xxx」折叠里有 `answer.jsonl`，是 `messages` 的逐条 JSON。
- **想看每一步调用顺序**：右上角 `Console 前端/后端` 两个开关；后端默认关，打开后能看到 `④ 后端收到 → ⑤ runAgent → 编码协议 → ④↩ 返回`。
