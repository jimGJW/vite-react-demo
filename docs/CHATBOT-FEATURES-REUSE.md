# hc-apm-mobile-old 聊天能力移植说明与 AG-UI / A2UI 复用指南

> 更新日期：2026-12-04
> 来源：hc-apm-mobile-old（YHAAO-30374 / 30262 等近期提交）
> 状态：ChatBot 组件与 Agent 页**已落地**；AG-UI / A2UI 案例的三项直接复用能力
> （Markdown 稳定映射、useAutoScroll、推荐问三池）**已于同日接入**，见第二节「接入落点」。
> 页面入口：`/chatbot` 页尾「聊天体验升级」卡 · `/agent` 底部「会话与上下文」卡 ·
> `/ag-ui`、`/a2ui` 文档区「体验升级」页签 · `/ai-guide?doc=chatbot-features`（本文正文）。
> 以上位置共用 `src/features/agent-ui/frontend/views/UpgradeTab.jsx`，一处改、多处同步。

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
