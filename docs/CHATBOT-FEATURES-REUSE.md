# mobile-old 聊天能力移植说明与 AG-UI / A2UI 复用指南

<!-- doc-time-meta -->
> 🕐 生成时间：2026-12-10 ｜ 最后升级修改：2026-12-14

> 更新日期：2026-12-14
> 来源：mobile-old（YHAAO-30374 / 30262 首批；de486bef2→7f25db418 本批）
> 状态：**两批共 28 项已落地**。v1 首批 8 项见第一~五节；v2 本批 20 项见第六节；
> 另有 **AI 能力全景 8 域 62 项**（mobile-old 整套 AI 体系）见第七节。
> 页面入口：`/chatbot` 页尾「聊天体验升级」卡（v1）·「旧版更新逐项演示」卡（v2）·
> 「已实现功能清单」卡（两批 28 项，带版本 / 更新时间、可搜索）·「AI 能力全景」卡（8 域 62 项，可搜索）·
> `/agent` 底部「会话与上下文」卡 · `/ag-ui`、`/a2ui` 文档区「体验升级」页签 ·
> `/ai-guide?doc=chatbot-features`（本文正文）。
> v1 的落点说明共用 `src/features/agent-ui/frontend/views/UpgradeTab.jsx`（挂四处）；
> v2 的演示与清单只在 `/chatbot` 页内（`src/pages/ChatBotDemo/components/`），不波及其它页面。

**两批版本一览**

| 版本 | 更新时间 | 项数 | 清单位置 |
|---|---|---|---|
| v1 | 2026-12-04 | 8 | 本文第一节 |
| v2 | 2026-12-14 | 20 | 本文第六节（唯一真源 `src/lib/mobileOld/updates.js`） |

---

## 一、本次移植的能力清单与落点

| # | 能力 | 来源提交 | 本项目落点 | 适用范围 |
|---|---|---|---|---|
| 1 | 推荐问「三池轮换」（查数/操作/知识，每批三类各一条 + 换一批） | YHAAO-30374 | [recommendPool.js](../src/components/ChatBot/recommendPool.js) + `ChatBot` 新增 `recommendPools` prop | 任何有首屏推荐问的聊天面板 |
| 2 | 思考步骤状态标记（done→✓ / fail→✗ / run→…，全完成头部加 ✓） | YHAAO-30374 | [ThinkingStrip.jsx](../src/components/ChatBot/ThinkingStrip.jsx) | 任何按步骤展示思考过程的 UI |
| 3 | Markdown 组件映射稳定引用（流式打字不重建 img/table 子树） | YHAAO-30374 | [AnswerWidget.jsx](../src/components/ChatBot/AnswerWidget.jsx) 模块级 `MD_COMPONENTS` | 所有 react-markdown 调用点 |
| 4 | 滚动高度差值补偿（软键盘/容器高度变化不跳底） | YHAAO-30374 | [useAutoScroll.js](../src/components/ChatBot/useAutoScroll.js)（ResizeObserver） | 一切「吸底跟随」滚动容器 |
| 5 | 反馈增加选项（点踩展开原因选项，reason 作为 comments 上报） | 近期提交 | [Message.jsx](../src/components/ChatBot/Message.jsx) + [useMessage.js](../src/components/ChatBot/useMessage.js) | 有赞踩交互的消息工具条 |
| 6 | Agent 跳页标记（navigate 动作记标记、消费即清） | YHAAO-30262 | [sessionPersistence.js](../src/pages/Agent/lib/sessionPersistence.js) | Agent 类页面跨路由跳转 |
| 7 | 重挂上下文恢复（sessionStorage 落盘 history/mode/input） | YHAAO-30262 | 同上 + [UniversalPageAgent.jsx](../src/pages/Agent/UniversalPageAgent.jsx) | 无后端会话的纯前端 Agent |
| 8 | i18n 新键（10 语种全量） | — | `src/i18n/locales/*/chatbot.json`、`agent.json` | — |

**当前生效页面**：`/chatbot-demo`（1-5）、`/agent`（6-7）。

---

## 二、AG-UI / A2UI 案例的适配性评估

两个案例（`src/pages/AguiCasesDemo/`、`src/pages/A2uiCasesDemo/`）**不复用 `ChatBot` 组件**，而是走
`src/features/agent-ui` 的独立前后端（`ChatShell/ChatBubble/ChatComposer` + `workCaseChat.js`，
预录帧 + `threadId/runId` 重绑，见 [AG-UI-A2UI-PIPELINE.md](./AG-UI-A2UI-PIPELINE.md)）。因此
8 项能力**不是全部照搬**，逐项评估如下：

### ✅ 直接可复用（三项已于 2026-12-04 接入案例）

| 能力 | 案例接入落点 | 接入方式 |
|---|---|---|
| ③ Markdown 稳定映射 | [MarkdownText.jsx](../src/features/agent-ui/frontend/views/MarkdownText.jsx)（两个案例共用） | 模块级 `MD_COMPONENTS`（img/table 固定引用）传给 ReactMarkdown；`agent-ui.scss` 补 `__img`/`__table-wrap` 样式 |
| ④ 滚动高度差值补偿 | [AguiCasesDemo/ChatPanel.jsx](../src/pages/AguiCasesDemo/ChatPanel.jsx)、[A2uiCasesDemo/ChatPanel.jsx](../src/pages/A2uiCasesDemo/ChatPanel.jsx) | `useAutoScroll(streamRef, turns)` 接管吸底跟随与高度补偿；面板保留 `atBottom` state 驱动「回到底部」按钮，`jumpToEnd` 改调 `pinToBottom('instant')`。A2UI 面板因此**新增了自动跟随**（原先只有手动按钮） |
| ① 推荐问三池轮换 | [ChatSuggestions.jsx](../src/features/agent-ui/frontend/views/chat/ChatSuggestions.jsx) 新增 opt-in `rotate` prop | 分组即池子（示例输入≈查数 / 实战案例≈操作 / 随便问≈知识），每批三类各一条 + 底部「换一批」；两个案例的空状态引导卡已开启，开发者选项面板仍展示全量 |

### 🔧 可适配后复用（需少量映射）

| 能力 | 差异点 | 建议 |
|---|---|---|
| ② 步骤 ✓/✗ | 案例页用 timeline blocks（文本/工具/产物/确认）展示过程，无 `state: done/fail/run` 概念 | 给 timeline 的 tool 类块补 `state` 字段，复用 ThinkingStrip 的标记样式（`cb-thinking__mark`）而非替换整个 timeline |
| ⑤ 点踩原因 | 案例页无赞踩交互 | 若后续加反馈，直接参考 Message.jsx 的「点踩展开选项条 → reason 作为 comments 上报」交互与 i18n 键（`chatbot.feedback.*`） |

### ❌ 不建议复用（案例已有更强机制）

| 能力 | 原因 |
|---|---|
| ⑥⑦ 跳页标记 + sessionStorage 重挂恢复 | `useAgentThread` 已用 **localStorage 持久化 `threadId` + 服务端 `resume`**（adopt/request/resetThread，见 [useAgentThread.js](../src/features/agent-ui/frontend/hooks/useAgentThread.js) L37-L156）——这是有真实后端会话的恢复方案，语义强于纯前端落盘。两套并存会互相覆盖 `sessionStorage`/`localStorage` 里的上下文语义。该方案仅适用于无后端的 UniversalPageAgent |

---

## 三、接入步骤（三项已完成，留作维护参考）

1. **MarkdownText 稳定映射** ✅：
   - `MD_IMAGE / MD_TABLE` 与 `MD_COMPONENTS` 已落在 [MarkdownText.jsx](../src/features/agent-ui/frontend/views/MarkdownText.jsx) 模块级；
   - `<ReactMarkdown remarkPlugins={…} components={MD_COMPONENTS}>`；
   - 验证：流式回答包含表格时，打字过程表格不闪烁。
2. **useAutoScroll 替换自制吸底** ✅：
   - 两个 ChatPanel 均 `import { useAutoScroll } from '@/components/ChatBot/useAutoScroll.js'`，`signal` 传 `turns`；
   - 面板内自制 `atBottom` state 仅驱动「回到底部」按钮可见性；`jumpToEnd` = `pinToBottom('instant') + setAtBottom(true)`；
   - 注意：hook 内吸底阈值为 80px，按钮显隐阈值为 120px —— 两者短暂不一致（80~120px 区间按钮显示但仍在跟随）属预期，点按钮无副作用；
   - 验证：移动端软键盘弹出/收起时内容锚点不跳。
3. **示例问句三池化** ✅：
   - [ChatSuggestions.jsx](../src/features/agent-ui/frontend/views/chat/ChatSuggestions.jsx) 的 `rotate` 模式：池子指纹为全部分组条目 key 拼接串，目录异步加载完成后自动开轮换；
   - 案例页传 `<ChatSuggestions rotate />` 即接入；开发者选项的 `ChatDevPanel` 不受影响；
   - 文案为案例页硬编码中文（与两页现状一致），不走 i18n。

## 四、验证基线

- ESLint（含 React Compiler 规则）：ChatBot / Agent / agent-ui 接入改动全部 0 error 0 warning；
- 单测 1628/1629（唯一失败 `vue-legacy-pages` DealerWorkbench 为改动前既有问题）；
- nav-locate 16/16（手风琴收口逻辑已随本次修复更新钉桩）；
- 案例页接入点：MarkdownText / ChatSuggestions / 两个 ChatPanel 的改动均通过既有守卫单测（agui/a2ui 面板相关测试无回归）。

## 五、相关文档

- [AG-UI-A2UI-GUIDE.md](./AG-UI-A2UI-GUIDE.md) — 案例页与 agent-ui 分层总览
- [AG-UI-A2UI-PIPELINE.md](./AG-UI-A2UI-PIPELINE.md) — threadId/runId 重绑与帧流协议
- [FEATURES.md](./FEATURES.md) — 功能索引

---

## 六、v2 本批更新清单（2026-12-08 ~ 12-14，20 项）

> 版本 **v2**，更新时间区间见每行「日期」列；唯一真源 `src/lib/mobileOld/updates.js`。
> 基线：`de486bef2`（12-01）→ `7f25db418`（12-14）共 20 个主线提交。
> 落点：全部在 `/chatbot` 页内——「旧版更新逐项演示」卡（逐项可交互）+「已实现功能清单」卡（两批 28 项，按版本 / 更新时间展示、可搜索）。不修改共用的 `UpgradeTab.jsx`，不波及 `/agent`、`/ag-ui`、`/a2ui`。
> 算法内核（6 项纯函数）落在 `src/lib/mobileOld/text.js`，由 `tests/unit/mobile-old-updates.test.mjs` 钉死。

### 6.1 渲染与 Markdown（2 项）

| # | 版本 | 更新时间 | 功能 | 来源提交 | 本项目落点 |
|---|---|---|---|---|---|
| 1 | v2 | 2026-12-12 | 渲染前修复模型写坏的 Markdown 表格 | d4c48486c | `text.js · repairGluedTables()`（算法已移植） |
| 2 | v2 | 2026-12-12 | 助手文本块按 Markdown 渲染，表格不再露竖线 | 61ba3ca42 | 演示卡「文本块渲染」纯文本 vs Markdown 对照 |

### 6.2 AGUI 通道与交互（13 项）

| # | 版本 | 更新时间 | 功能 | 来源提交 | 本项目落点 |
|---|---|---|---|---|---|
| 3 | v2 | 2026-12-14 | AGUI 空正文轮不再悬停三个点 | 7f25db418 | 演示卡「等待态」空正文/有正文切换 |
| 4 | v2 | 2026-12-13 | 停止与抢占真中止，轮 id 优先服务端权威 detailId | 23131ca69 | 演示卡「停止/抢占」可中止流式轮 + 权威 id 决策表 |
| 5 | v2 | 2026-12-11 | token 用量带上会话时间线 | dfd0e5508 | 演示卡「会话时间线」带用量轮次卡 |
| 6 | v2 | 2026-12-11 | 恢复知识引用角标与参考来源 | 80313e0bc | 演示卡「引用角标」角标 + 来源面板 |
| 7 | v2 | 2026-12-11 | 额度用尽恢复领取弹框，收尾补拉余额 | 60a9b8498 | 演示卡「额度弹框」2003 → 弹框 → 补拉 |
| 8 | v2 | 2026-12-11 | AGUI 通道在 agui 分支默认启用，按宿主收敛工具面 | c57e0fa66 | 演示卡「工具面收敛」embed / mobile 两张清单 |
| 9 | v2 | 2026-12-11 | 外壳抽屉切回原生助手，退役 harness iframe | 1439a68f5 | 演示卡「通道收敛」iframe vs 原生助手 |
| 10 | v2 | 2026-12-10 | 附件面板支持选择视频，空文字可发送 | 4afb62398 | 演示卡「附件面板」accept 类型 + 空文字发送 |
| 11 | v2 | 2026-12-10 | 表单填充与反馈入口收口（含文字关注走按钮同一条路） | a39ed27ec | `text.js · feedbackEligible()` / `decideFollowByText()`（算法已移植） |
| 12 | v2 | 2026-12-10 | 助手交互收口（入口卡 / 附件续话 / 回复时间 / 卡片视觉） | 9438d6ae7 | 演示卡「交互收口」 |
| 13 | v2 | 2026-12-10 | 无头像布局与合规水印收紧（visible/fade 不重挂子树） | 186a82fe1 | 演示卡「合规水印」显隐 + 淡入一次 |
| 14 | v2 | 2026-12-10 | 全新对话后旧时间线回归（种子只认 React state） | bba74af59 | 演示卡「全新对话」state vs messageData 镜像 |
| 15 | v2 | 2026-12-10 | AGUI 通道接入（apm-agent 主脑 + page-action 执行器） | c5508ccab | 演示卡「轮次控制」帧序列与工具回灌 |

### 6.3 业务与表单修复（5 项）

| # | 版本 | 更新时间 | 功能 | 来源提交 | 本项目落点 |
|---|---|---|---|---|---|
| 16 | v2 | 2026-12-11 | 保养双人验收（Acceptance2 步骤、二签名） | 6a32f248e | 演示卡「双人验收」步骤条 + 签名清单 |
| 17 | v2 | 2026-12-11 | 备件合同价格按两位小数显示 | 1c9a0fbbd | `text.js · formatClosedPrice()`（算法已移植） |
| 18 | v2 | 2026-12-11 | 铭牌识别结果为空时不再报 using_year 取值异常 | fcee04b2a | `text.js · parseOcrUsingYear()`（算法已移植） |
| 19 | v2 | 2026-12-09 | 微信端备件编辑增加型号字段 partModel | 556f54038 | 演示卡「备件型号」字段位置 |
| 20 | v2 | 2026-12-08 | 扫码盘点中图片增加 OCR 识别 | cb818edc7 | 演示卡「盘点 OCR」字段映射 + 制造商回填 |

> 计数核对：2（渲染）+ 13（AGUI）+ 5（业务）= 20 项，与 `UPDATE_ITEMS` 及单测一致。

### 6.4 迁移方式与边界

- **算法内核真实移植**：6 个纯函数（`repairGluedTables` / `formatClosedPrice` / `parseOcrUsingYear` / `feedbackEligible` / `decideFollowByText` / `resolveTurnId`）落在 `src/lib/mobileOld/text.js`，逐条对照旧项目测试钉死；演示卡、文档表格、单测共用同一份真源。
- **交互演示**：14 项还原前端行为（可点、可切、可试），全部在 `/chatbot` 页内 `src/pages/ChatBotDemo/components/`，SSR 期无浏览器 API 副作用。
- **说明卡**：当前项目无对应业务页的项（双人验收步骤、iframe 退役、工具面收敛等）只做说明卡，不编造业务数据。
- **边界**：`/chatbot` 是唯一与 mobile-old 相关的页面。本批改动不新增 i18n 键、不改侧边导航、不新增文档文件（保持 20 份 catalog 约束）、不碰 `UpgradeTab.jsx`（它另挂在 `/agent`、`/ag-ui`、`/a2ui`）。

---

## 七、AI 能力全景（mobile-old 整套 AI 体系，8 大域 62 项）

上面两批 28 项是「最近更新的功能」，并不等于 mobile-old 的 AI 全貌。mobile-old 真正的内容是一整套
**AI 助手体系**——8 大子系统域、60+ 个实现模块、22 个测试套件。为满足「AI 部分完整展示」，
把这整套体系按域登记成全景，挂在 `/chatbot` 页尾「AI 能力全景」卡。

- **唯一真源**：`src/lib/mobileOld/aiAtlas.js`（`AI_DOMAINS` 8 域 + `AI_CAPABILITIES` 62 项 + `searchAiCapabilities`）。
- **展示组件**：`src/pages/ChatBotDemo/components/AiAtlas.jsx`（顶部搜索 + 域筛选 + 按域折叠；默认收起不抢首屏）。
- **守卫**：`tests/unit/ai-atlas.test.mjs`（7 用例钉死域数 / 总数 / 每域计数 / id 唯一 / 来源可追溯 / 搜索 / 分组守恒）。
- **来源真实性**：每项 `source` 都是 mobile-old 真实模块路径，单测在注入 `MOBILE_OLD_ROOT` 时逐一核对文件存在（CI 零依赖退回格式校验）。

**8 大域与项数**（域内每项含能力名 / 说明 / 来源模块 / 本项目落点，见页面卡片与真源）：

| 域 | 项数 | 覆盖范围 | 代表能力 |
|---|---|---|---|
| 流式传输与协议 | 6 | SSE 分块解析、流拼接、超时中断、WAF 识别 | SSE 跨分块解析、拼回 completion 垫片、超时/中断分流 |
| 轮次契约与收尾 | 7 | 本轮完成判定、早停、停止抢占、提交闸门 | 五段判定、代填不代交、关注意图判定 |
| 会话与记忆 | 7 | 双腿时间线、自动恢复、摘要与重挂 | 按 seq 交错、换人隔离、跨轮摘要 |
| 工具集（14 件） | 14 | 查数、导航、填表、附件、能力清单 | search_assets、request_submit、list_capabilities |
| 权限与路由门禁 | 7 | 无权限拦截、路由声明、脏表单、明细护栏 | 无权限模块拦截、路由访问声明、表单草稿账号隔离 |
| 引用与富交互块 | 8 | 引用角标、步骤流、资产卡、图表、转图 | 引用角标标注、富交互块渲染、分享转图 |
| 宿主桥接与嵌入 | 7 | postMessage 协议、嵌入本地路由、无头 Agent | 嵌入协议、嵌入态本地路由、页面 Agent 无头接入 |
| 额度与体验 | 6 | 额度跨门槛、表单草稿隔离、长按说话、环境开关 | 跨门槛一次提醒、长按说话手势、语音附件 |

> 计数核对：6 + 7 + 7 + 14 + 7 + 8 + 7 + 6 = 62 项，与 `AI_CAPABILITIES` 及单测一致。
> 全景与上两批清单是两个独立真源（`aiAtlas.js` vs `updates.js`），id 命名空间不同，不重复登记。

**边界**：全景只在 `/chatbot` 页渲染；不新增 i18n 键、不新增文档文件、不碰其它页面与其它 `UpgradeTab` 挂载点。

## 八、助手本体集成（2026-12-14 · 从「展示」到「真正在对话里生效」）

前面几节的能力此前只在页面**下方**以清单/演示卡/全景展示，助手对话本体里只有附件与推荐问三池真正生效。本节把这些能力**接进 `/chatbot` 顶部 ChatBot 助手的对话链路**，打开助手即可真实体验，且其他复用 ChatBot 的页面零影响。

### 8.1 opt-in 开关与数据链路

ChatBot 新增两个默认关闭的 prop：`agentCaps`（助手能力增强）与既有 `inputEnhancements`（输入栏增强）。只有 `/chatbot` 传 `agentCaps`。开启后的链路：

```
回答解析器 assistantCaps.resolveCapabilityAnswer(question)
  → createMockApi({ answers }) 的 stop 帧 message 带增强字段（白名单透传）
  → useMessage patch 进助手消息（refs/usage/toolCall/form/video/watermark）
  → Message.jsx → AnswerEnrichments 按字段渲染对应 UI
```

**opt-in 边界**：`createMockApi()` 不传 `answers` 时走内置样本，不吐任何增强字段；`blankAssistant()` 里这些字段恒为默认空值；AnswerEnrichments 各子块在数据缺失时返回 `null`。因此 `AguiCases` / `A2uiCases` / `ChatBotShare` / `AgentLab` 等复用页面与 `createHttpApi` 真实后端页面**零渲染、零影响**，单测有断言钉死。

### 8.2 三种集成形态（均已落地）

| 形态 | 入口 | 真实生效的能力 |
|---|---|---|
| ① 做进对话体验 | 回答气泡自动渲染 | 引用角标 [n] + 可展开来源面板（最多 3 个）、token 用量条、思考步骤流（ThinkingStrip）、表单填充卡（可编辑+代填不代交）、视频附件卡、合规水印（淡显不重挂子树） |
| ② 工具调用闭环 | 直接输入「关注/不关注/填表/看视频」 | `resolveToolIntent()` 识别意图 → 回答内嵌工具卡展示执行结果；关注口径复用 `text.js · decideFollowByText()`，疑问句不猜 |
| ③ 能力工具箱入口 | 助手头部「工具箱」按钮 | 按版本汇总全部 97 项功能，顶部 `全部 / v1 / v2 / AI 体系 / 对话增强` 筛选 + 搜索，点任选一项把预设问题送进对话：非演示项回说明卡，演示项走真实增强（清单即入口） |
| ④ 手打直达（与点选同链路） | 直接在输入框输入功能名 / 中英关键词 | 大小写不敏感 + 中英同义意图层：手打 `token 计算` / `Token 用量` / `词元消耗` 出用量卡，`参考来源` 出引用角标，`video` / `form` 出对应卡；未命中 7 类增强时按关键词索引命中 97 项功能说明卡。工具箱点选仍走原精确 prompt，两者共用同一套渲染 |

### 8.3 工具箱按版本汇总全部功能（2026-12-14 收敛）

此前助手对话里能演示的只有 7 项增强，AI 全景 62 项与两批更新 28 项还停在页面下方展示卡。本轮把三份真源统一到 `src/lib/mobileOld/toolbox.js`，**按版本更新区分工具箱能力**：

| 版本分组 | 项数 | 数据来源 | 更新时间 | 点选行为 |
|---|---|---|---|---|
| 全部 | 97 | 下列四组之和 | — | — |
| v1 | 8 | `updates.js · V1_ITEMS` | 2026-12-04 | 生成说明卡 |
| v2 | 20 | `updates.js · UPDATE_ITEMS` | 2026-12-14 | 生成说明卡 |
| AI 体系 | 62 | `aiAtlas.js · AI_CAPABILITIES`（8 域） | 全景 | 生成说明卡 |
| 对话增强 | 7 | `assistantCaps.js · ASSISTANT_CAPABILITIES` | 演示 | 走原有增强链路 |

- 一级筛选：版本 Tab 带项数徽标，选中实色高亮、未选中变暗；切换只改当前分组，不误混版本。
- 搜索：在当前分组内对标题 / 说明 / 分类 / 来源 / 落点实时过滤，来源留真源相对路径可追溯。
- 说明卡：点选非演示项 → 助手回标题 + 说明 + 来源模块 + 本项目落点，附引用角标与 token 用量；演示项仍走 `resolveCapabilityAnswer()` 的工具调用 / 表单 / 视频 / 水印等真实增强。
- 面板 portal 到 `document.body` + fixed 定位：`.cb-root` 有 `overflow:hidden`，面板留在原 DOM 树会被裁切；滚动跟随用 document capture，点面板不算点外部，Esc 关闭。
- 单测 `tests/unit/toolbox.test.mjs` 钉死 97 项分组分布、搜索、说明卡与演示项回落。
- **手打与点选统一**（2026-12-14 补）：此前只有工具箱点选的精确 prompt 能触发增强，手打 `Token 计算`（大写）等问法全部落空。现在 `assistantCaps.js · INTENT_RE` 把 7 类意图改为大小写不敏感 + 中英同义（`token / 词元 / 消耗 / 计费 / usage`、`reference / 引用`、`reasoning / 分析`、`form / 表单`、`video / 视频`、`share / 水印`），手打即出对应功能卡；`toolbox.js · matchToolboxItem()` 用标题/分类的中文 2~4 gram + 英文词建倒排索引，手打功能名（如「OCR 识别」「推荐问三池」）也能拿到说明卡。`你好` / 空串 / 无关短句仍返回 null 回落内置样本，契约不变。

- 真源/纯逻辑：`src/lib/mobileOld/assistantCaps.js`（演示清单、意图识别、回答解析器、用量文案），单测 `tests/unit/assistant-caps.test.mjs`；`src/lib/mobileOld/toolbox.js`（按版本汇总 97 项、筛选、说明卡解析），单测 `tests/unit/toolbox.test.mjs`
- 数据链路：`ChatBot/mockBackend.js`（增强字段白名单透传）、`ChatBot/useMessage.js`（patch 保留增强字段）
- 渲染：`ChatBot/AnswerEnrichments.jsx` + `.scss`（6 类增强块）、`ChatBot/CapabilityToolbox.jsx` + `.scss`（工具箱入口）
- 挂载：`ChatBot/ChatBot.jsx`（agentCaps prop + 工具箱入口）、`pages/ChatBotDemo/index.jsx`（开启 agentCaps）

### 8.5 校验

单测助手能力 9/9 + 工具箱 11/11（含手打大小写 / 中英同义 / 关键词说明卡）；SSR ChatBotDemo 断言（含「能力工具箱」）；`ROUTES=/chatbot` 浏览器冒烟无 console error / 未捕获异常；ESLint、`npm run build` 全绿。
