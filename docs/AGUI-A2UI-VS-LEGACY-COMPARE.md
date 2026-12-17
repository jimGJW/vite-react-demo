# 协议驱动 vs 以前 AI Agent 形式：框架对比卡片的实测对照
<!-- doc-time-meta -->
> 🕐 生成时间：2026-11-19 ｜ 最后升级修改：2026-12-10

> **页面分工（11/24）**：`/ag-ui`、`/a2ui` 只讲知识与协议流程；全部具体案例与「输入一句话」对话已独立到 `/ag-ui-cases`、`/a2ui-cases`。本文中出现「下方对话 / 底部案例库」的历史描述，均按此分工理解。


> 背景：`/agent-lab` 的「协议对照」页签把**同一份框架对比数据**（6 款框架）按三种形态下发，
> 前端用三种方式还原出**完全相同的表格**。本文用真实文件与行数说明两边差在哪，
> 不谈概念空话。所有字节数 / 行数都由 `backend/data/aiContent/frameworkProtocol.js` 的
> `stats` 现场派生，改数据即同步。
>
> 代码入口：
> - 后端三形态：`src/features/agent-ui/backend/data/aiContent/frameworkProtocol.js`
> - 前端三栏还原：`src/pages/AgentLab/components/ProtocolCompare.jsx`
> - 目录挂载：`GET /api/catalog?scope=agent-lab` → `catalog.frameworkProtocol`
> - 守卫：`tests/unit/framework-protocol.test.mjs`（6 条，钉死三形态同源 + 前端零业务）

---

## 1. 一句话区别

**以前**：后端给「答案内容」`{ contentType: 'table', payload }`，前端 `switch(contentType)` 决定画哪张卡片——**前端懂业务**。

**现在**：后端给「协议数据」（AG-UI 事件帧 / A2UI 界面消息），前端只做通用归约 + 白名单渲染——**前端只认协议**。

判断标准只有一条：**新增一种业务形态时，要不要动前端、要不要发版。**

---

## 2. 三栏真实代码对照

三栏拿到的是同一份数据（框架名、定位、亮点、场景），前端代码量差非常直观：

| | ① 以前的 AI Agent 形式 | ② AG-UI 事件帧 | ③ A2UI 界面消息 |
|---|---|---|---|
| 后端下发物 | `{ contentType:'table', payload }` | 一份 answer 编成的**事件帧表** | 声明式**组件消息**（结构 + 数据分离） |
| 前端核心代码 | `switch` + 业务列定义 + 表格组件 | `frames.reduce(applyAgUiEvent, …)` + `<ArtifactView>` | `msgs.reduce(applyA2uiMessage, …)` + `<A2uiSurface>` |
| 前端认识「框架」吗 | **认识**（列标题写死） | 不认识 | 不认识 |
| 本页实际前端代码 | `LegacyTable` 约 18 行 + 触发它的 `switch` | 通用归约 4 行（含 hook 包裹） | 通用归约 4 行（含 hook 包裹） |
| 新增一个字段 | 前端改列定义 + 发版 | 后端改 artifact，前端不动 | 后端改列绑定，前端不动 |
| 新增一种界面形态 | 写组件 + 改 `switch` + 改枚举 + 发版 | 能塞进 artifact.kind 就只改后端 | 白名单原语能拼就只改后端 JSON |

关键洞察：**② ③ 的前端代码里，`applyAgUiEvent` / `applyA2uiMessage` / `ArtifactView` / `A2uiSurface`
都是全项目只有一份的通用件**——不是为框架对比写的。而 ① 的 `LegacyTable` 是这一次专属的。

---

## 2.1 优缺点双向清单（速查）

每条都带本仓库的真实依据，不是抽象论断。

### ① 以前的 AI Agent 形式

| | 优势 | 代价 |
|---|---|---|
| **链路** | 提问 → 一个接口 → 一个 `answer` → `switch` 出卡片，**调试一眼看到底**，没有中间协议层 | 出问题时要判断是编码器 / 归约器 / 渲染器哪一层的锅（协议驱动才有此成本） |
| **开发效率** | 形态固定时**最省**，一个页面两种形态时老形式更划算（见 §3.1 交叉点） | **形态每增一种，前端必改**：加卡片 = 加文件 + 改枚举 + 改 switch + 发版 |
| **代码归属** | 前端直接渲染，**无协议损耗**，`switch` 就是全部心智负担 | **业务词散落前端**：关键词、回复模板、业务数字全在前端，越迭代越脏 |
| **会话身份** | 无需会话协议，单 `sessionId` 够用 | **会话 id 前端可自造**：`THREAD_ID` 这类常量能被前端随便改，多端 / 多标签页必然串号 |
| **协作** | 前后端只对「答案字段」对齐，改列名只影响自己 | 隐形成本反向：需要团队共同遵守「前端不写业务词」的纪律（纪律本身有维护成本） |

> 依据：`src/components/ChatBot/AnswerWidget.jsx`（`switch(contentType)` 分发器）+ `src/components/ChatBot/config.js`（`CONTENT_TYPE` 枚举）+ `src/components/ChatBot/cards/`（4 张业务卡片）。

### ② AG-UI / A2UI 协议驱动

| | 优势 | 代价 |
|---|---|---|
| **发版** | **新增业务只改后端 JSON**，前端不发版，运营改配置当天生效 | 协议字段改名是**破坏性变更**（前后端靠字段名对齐），协作成本高 |
| **可复用** | **前端零业务可复用**：2 个归约器 + 3 个渲染器与业务无关，能直接搬到下一个项目 | 一次投入更大：通用件 1635 行 vs 老形式业务渲染 640 行（§3.1） |
| **会话身份** | **会话 id 后端权威**：`threadId / runId / surfaceId` 全由服务端分配与校验，scope 隔离 | 多一层协议与归约心智，新人要先懂「一份 answer → 两条协议分支」才能改后端 |
| **扩展性** | 白名单原语覆盖到的形态，**只改后端** | **白名单天花板**：签名板 / 地图 / 甘特图仍要动前端，此时协议层成了额外成本 |
| **边界** | `shared/` 不含业务事实、`frontend/` 不 import `backend/`，靠守卫钉死 | 契约约束有维护成本：违反不会立刻报错，要靠 `agent-boundary.test.mjs` 20 条守卫持续拦 |

> 依据：`src/features/agent-ui/shared/encoder.js`（一份 answer 编两套）+ `frontend/protocol/{aguiEvents,a2uiMessages}.js`（归约）+ `frontend/views/{A2uiSurface,ArtifactView,DataTable}.jsx`（白名单渲染）+ `backend/agent/session.js`（会话权威源）。

### 使用场景速查（详细判据见 §6）

| 你的团队 / 项目形态 | 选哪个 |
|---|---|
| 一个页面只有两三种固定卡片（如本仓库 KbQaLab：表格 / 正文） | **老形式** |
| 业务形态会持续变多，且都能用现有原语拼 | **协议驱动** |
| 多个项目 / 多条业务线要共用同一套 AI 底座 | **协议驱动** |
| 需要全新界面形态（签名板 / 地图 / 甘特图） | 都要动前端，切不切收益差不大 |
| 前后端协作弱、没人守「前端不写业务词」纪律 | **老形式** |

---

## 3. 行数实证（本仓库真实文件）

### 以前形式：业务渲染代码散在前端

```
42 行  src/pages/AgentLab/components/FrameworkTab.jsx      框架表列定义（业务字段写死在前端）
82 行  src/components/ChatBot/AnswerWidget.jsx             switch(contentType) 分发器
83 行  src/components/ChatBot/config.js                    CONTENT_TYPE 枚举
91 行  src/components/ChatBot/cards/DataTable.jsx          表格卡片
51 行  src/components/ChatBot/cards/ListCard.jsx           列表卡片
181 行 src/components/ChatBot/cards/TaskTable.jsx          任务表卡片
152 行 src/components/ChatBot/cards/LineChart.jsx          图表卡片
────
582 行 —— 这还只是一套「回答→卡片」链路，新增卡片形态要在这里加文件 + 改枚举 + 改 switch
```

### 协议驱动：通用件写一次，业务全在后端

```
396 行 src/features/agent-ui/frontend/protocol/aguiEvents.js   AG-UI 通用归约（全项目一份）
283 行 src/features/agent-ui/frontend/protocol/a2uiMessages.js A2UI 通用归约（全项目一份）
390 行 src/features/agent-ui/frontend/views/A2uiSurface.jsx    A2UI 白名单渲染（全项目一份）
 71 行 src/features/agent-ui/frontend/views/ArtifactView.jsx   AG-UI 产物渲染（全项目一份）
────
这几份是**基础设施**，与业务无关；本页为框架对比新写的前端代码 = 两个 4 行 reduce + 两个标签。

后端新增：frameworkProtocol.js 一份（数据 + 协议编排），随目录接口下发。
```

**结论**：行数本身不是重点——协议层单次投入更大。真正的差别是**边际成本**：
第 1 个业务两套都写代码；第 2~N 个业务，协议驱动只改后端 JSON，老形式每个都要动前端。

### 3.1 盈亏平衡点（把「代码量反转」算清楚）

实测总行数（含协议层的全部基建）：

| | 固定基建 | 每新增一种形态 | 业务数 = k 时的总投入 |
|---|---|---|---|
| 以前形式 | 640 行（4 张业务卡片 + switch + 枚举） | 约 90~180 行/种（`cards/` 里的均值） | 640 + k × M |
| 协议驱动 | 1635 行（2 归约器 + 3 渲染器 + 编码器） | **0 行**（原语够用时） | 1635 + k × 0 |

其中 `M` = 老形式新增一张业务卡片的平均行数（本仓库 `cards/` 四张：91 / 51 / 181 / 152，均值约 119）。

- **k = 1**：老形式 759 行 < 协议驱动 1635 行 → **老形式省约 2 倍**
- **k = 3**：老形式 997 行 < 协议驱动 1635 行 → 老形式仍省
- **k = 5**：老形式 1235 行 ≈ 协议驱动 1635 行 → **交叉点落在第 5 种形态前后**
- **k = 10**：老形式 1830 行 > 协议驱动 1635 行 → 协议驱动开始反超

**一句话**：协议驱动是**先贵后省**。业务形态少于四五种，老形式更划算；形态种类一多，
协议驱动的一次性基建就被摊薄，之后每加一种业务都是纯后端改动。

### 3.2 协议驱动的隐形成本（不能只看行数）

| 成本项 | 说明 |
|---|---|
| 心智负担 | 新人要先懂「一份 answer → 两条协议分支」才能改后端；老形式看一眼 `switch` 就懂 |
| 调试链路 | 出问题要判断是编码器、归约器还是渲染器的锅；老形式一层到底 |
| 白名单天花板 | 原语覆盖不到的形态（签名板 / 地图 / 甘特图）仍要动前端，此时协议层成了额外成本 |
| 契约约束 | 前端不能写业务词，`shared/` 不能出现业务事实——团队要遵守纪律，纪律本身有维护成本 |
| 协作成本 | 前后端靠协议字段名对齐，字段改名是破坏性变更；老形式改个列名只影响自己 |

> 所以**不适合**「一个页面两种形态」的团队；**适合**「多业务线共用一套 AI 底座」的团队。

---

## 4. 三形态如何还原出同一张表（实测数据）

守卫 `framework-protocol.test.mjs` 真跑一遍归约，断言三张表逐字段相同：

```
stats: { frameworks: 6, aguiFrames: 21, a2uiMessages: 3,
         a2uiComponents: 3,
         legacyBytes: …, aguiBytes: …, a2uiBytes: … }

AG-UI: 21 帧 → applyAgUiEvent 折叠 → custom[artifact.render] = { kind:'table', columns:5, rows:6 }
A2UI:   3 条消息 → applyA2uiMessage 折叠 → surface{ components:3, fw.rows:6, fw.columns:5 }
legacy: payload 6 行（中文字段名）

逐字段比对：legacy[i]['框架'] === agui.rows[i].name === a2ui.dataModel.fw.rows[i].name  ✓
```

这证明一件事：**业务数据只有一份真源 `FRAMEWORKS`**，三形态只是同一份数据的三种「讲法」。
前端拿到哪种讲法，就用对应的通用机器还原，不需要知道数据长什么样。

---

## 5. 前端要做的改变（落地清单）

### 情况 A：只想让内容走接口（已完成）

把 `agentData.js` / `kbData.js` 那类数据挪到后端，经 `GET /api/catalog` 下发，页面用 `useCatalog(scope)` 读。
**这不改变回答形式**——ChatBot / KbQaLab 依然是 `answer + contentType，前端 switch 渲染`。

### 情况 B：把回答本身也变成协议驱动

| | 要删掉 | 要新建 |
|---|---|---|
| **前端** | 页面里的意图判断 / 关键词 / 回复模板 / 业务数字；`switch(contentType)` 业务组件；自造的 `threadId`/`runId`/`surfaceId`；页面自己 `fetch` | 纯归约器 `applyAgUiEvent` / `applyA2uiMessage`；通用渲染器 `A2uiSurface`（白名单）/ `ArtifactView`；统一出网口 `client/`；`useAgentThread` 收后端下发的三个 id |
| **后端** | 「返回一份 answer 就结束」的旧 handler | 意图 / 案例 / 数据收进 `backend/data` + `backend/agent`；统一产出 answer 后经 `shared/encoder` 编成帧 / 消息；`session.js` 分配会话 id 并校验 scope；四个接口 `catalog` / `run` / `resume` / `session` |
| **契约** | 前端私有的协议假设 | `shared/encoder`（一份 answer 编两套，不含业务）；注水键名；注入槽位；唯一装配点 `bootstrap.js`；边界守卫断言「前端零业务」 |

本仓库现状：**`/ag-ui`、`/a2ui` 是完整协议驱动的知识流程页，`/ag-ui-cases`、`/a2ui-cases` 是完整协议驱动的案例对话页；`/agent-lab` 的「协议对照」页签是可运行的同页对照；
其余页面做了内容分离但未切协议。**

---

## 6. 什么时候该切，什么时候别切

> 完整的优缺点双向清单见 **§2.1**，盈亏平衡点的算式见 **§3.1**。

沿用 `docs/A2UI-AGUI-PIPELINE.md` 第三章「收益边界：原语 vs 业务卡片（发版判据）」的判据：

| 场景 | 建议 |
|---|---|
| 新增业务能用现有白名单原语拼出来（表单 / 表格 / 图表 / 列表 / 富文本） | **切协议驱动**，只改后端 JSON，前端不发版，收益最大 |
| 回答形态固定就那么两三种卡片（如 KbQaLab 只有「表格 / 正文」） | **保持老形式**，协议归约层的收益兑现不了，反增复杂度 |
| 需要全新界面形态（签名板 / 地图 / 甘特图） | 两种都要动前端加组件，切不切没有收益差 |

一句话：**协议驱动不是「更先进」，而是把「变化」从前端挪到后端**。变化越频繁、越能用现有原语表达，收益越大。

---

## 7. 对照页里能亲手验证的事

打开 `/agent-lab` → 「协议对照」页签：

- 三栏表格内容完全一致，但第一栏前端写死了列、后两栏没有；
- 三栏各自的字节数来自后端 `stats`，不是页面里数出来的；
- 把鼠标停在第一栏代码上，对比后两栏——后两栏的 reduce 是**全项目通用**的，换个业务照样用；
- 删掉任意一栏，另外两栏照常显示（守卫已钉死三形态互不依赖）。

配套的 6 条守卫在 `npm test` 里跑，任何一栏退化成「各写一份数据」都会立刻变红。

### 7.1 浏览器实测结果（Chrome / `/agent-lab` → 协议对照）

不是只靠单测断言，实际在页面上量过：

```
表格数量      3 组（老形式 / AG-UI / A2UI）
表头          三组完全一致：框架 | 定位 | 语言 | 核心亮点 | 适用场景
数据行数      三组均为 6 行（+ antd measure row 1 行）
首行内容      三组逐格相同：
              LangChain / LangGraph | 代码框架 · 图编排 | Python / JS |
              生态最全；图状态机、可持久化、人审节点 | 复杂生产级 Agent
全表比对      identical = true（6 行 × 5 列逐格 JSON.stringify 相等）
Console       0 error / 0 warning
```

这说明「三形态还原同一张表」不是纸面承诺——三栏走的是三条完全不同的代码路径
（`answer.payload` 直出 / 21 帧 AG-UI 归约 / 3 条 A2UI 消息归约），
最终渲染出的 DOM 内容一模一样。

---

## 增量补记（2026-12-04）

- **<mark>12/03</mark> · Vue 侧协议页**：Vue 子应用新增 <mark>`/ai/ag-ui`、`/ai/ag-ui-cases`、`/ai/a2ui`、`/ai/a2ui-cases` 四页</mark>（`/ai/chat` 为旧入口别名），<mark>三形态对照的结论在 Vue 端同样成立</mark>。
- **<mark>12/04</mark> · 聊天体验升级**：<mark>`/ag-ui`、`/a2ui` 文档区末尾新增共享 `UpgradeTab`</mark>；<mark>A2UI 案例对话补流式吸底自动跟随</mark>；<mark>推荐问三池轮换按 id 去重</mark>。对比数据与 `stats` 派生逻辑未改。
- 完整六项能力见 `docs/CHATBOT-FEATURES-REUSE.md`。
