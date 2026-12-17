# 前端 AI 开发指南（学习 · 使用 · 归档）

<!-- doc-time-meta -->
> 🕐 生成时间：2026-10-28 ｜ 最后升级修改：2026-12-10

> **一句话定位**：把「前端怎么把 AI 能力做成产品」拆成 **能力地图 → 学习要点 → 可复用模式 → 选型速查 → 归档索引** 五段，既是入门读物，也是抄代码的手册。
>
> | 项 | 值 |
> | --- | --- |
> | 文档版本 | <mark>v2.0（2026-12-04 全量复核）</mark> |
> | 归档日期 | 2026-10-28 · <mark>最近更新 2026-12-04</mark> |
> | 对应页面 | `/agent-lab`（AI Agent 实验室，13 组并排真机演示） |
> | 维护位置 | `docs/FRONTEND-AI-GUIDE.md`（本文件） · 页面侧入口 `src/pages/AgentLab/README.md` |
> | 配套代码 | `src/pages/AgentLab/components/demos/`（13 组演示） · `src/components/ChatBot/`（流式对话底座） |
> | 校验基线 | <mark>单测 1632 用例 / 84 文件</mark> · build ✓ · SSR ✓ · 浏览器冒烟以 `npm run test:browser` 当前输出为准（micro 子应用未启动属环境性） |
> | 更新基准 | <mark>2026-12-04 · changelog r19</mark> |

---

## 0. 怎么用这份文档

| 你的目的 | 建议路径 | 预计时长 |
| --- | --- | --- |
| **学习**：从零理解前端 AI | §1 能力地图 → §2 <mark>二十二要点</mark>（按层读）→ 打开 `/agent-lab` 对应页签看效果 | 60–90 分钟 |
| **使用**：项目里要接 AI | §3 十四个可复用模式（带本仓库真实代码路径）→ §4 选型速查表 → §5 协议速查 | 30 分钟 |
| **归档**：回查某项能力怎么实现的 | §7 归档索引表（能力 → 演示 → 源码 → 测试）→ git log / changelog `r8` | 按需 |

---

## 1. 能力地图：前端 AI 应用的六层

把「前端做 AI」摊开看，其实只有六层。**层与层之间的边界，就是出 bug 的地方**。

```
┌─────────────────────────────────────────────────────────┐
│ ⑥ 评估与护栏   Eval / Guardrail / 埋点 / 成本看板        │
├─────────────────────────────────────────────────────────┤
│ ⑤ 工程层       取消·超时·重试·去重·缓存·错误隔离         │
├─────────────────────────────────────────────────────────┤
│ ④ 上下文层     窗口裁剪 · 摘要压缩 · 记忆与续写           │
├─────────────────────────────────────────────────────────┤
│ ③ 数据层       卡片协议 · 工具调用 · RAG 引用溯源         │
├─────────────────────────────────────────────────────────┤
│ ② 交互层       流式渲染 · 思考链 · 乐观更新 · 多模态      │
├─────────────────────────────────────────────────────────┤
│ ① 接入层       SSE / fetch 流 / WebSocket · 帧协议解析   │
└─────────────────────────────────────────────────────────┘
```

**核心判断**：AI 前端的体验差距，八成不在「模型多聪明」，而在**②交互层 + ⑤工程层**这两层做没做细。接上模型只是及格线。

---

## 2. 学习篇：二十二个要点（按六层组织）

> 每条 = 【是什么】→【前端要做什么】→【常见坑】→【本仓库对应实现】
> 完整 22 条知识点见页面 `/agent-lab` → 知识点库；此处按「前端视角」重排并补上前端职责。

### ① 接入层

**1. 流式渲染（SSE / fetch 流 / WebSocket）**
- 是什么：模型 token 逐段到达，前端边收边渲染。
- 前端要做什么：选通道、定义帧协议、累积渲染、收口回传全文。
- 坑：token 一坨一坨到达 → 直渲染会「抖」；必须做平滑（§3.3）。
- 实现：`src/components/ChatBot/chatStream.js`（逐行 JSON 协议，纯函数可单测）· 演示 `StreamChannelDemo.jsx`

**2. 通道选型（SSE / fetch / WebSocket）**
- 是什么：三条主流流式通道。
- 前端要做什么：单向对话用 SSE（自动重连、代理友好）；双向（语音、工具交互）用 WebSocket。
- 坑：SSE 断了要靠 `Last-Event-ID` 续传；fetch 流断了只能整段重来。
- 实现：演示 `StreamChannelDemo.jsx` + 五维特性矩阵（`agentData.js` 的 `STREAM_MATRIX`）

**3. 帧协议与错误码**
- 是什么：后端吐的每一帧都有类型。
- 前端要做什么：状态帧/内容帧/错误帧分开处理，错误码映射到用户可读文案。
- 坑：错误码不映射 → 用户看到「unknown」。
- 实现：`chatStream.js` 的 `STREAM_ERROR_CODES` / `STREAM_ERROR_KEYS`（`1001 登录失效`、`2002 积分用完`、`3001 网络异常`…）

### ② 交互层

**4. 打字机渲染（逐字 / 逐词 / 整段）**
- 是什么：文本呈现的三种节奏。
- 前端要做什么：按产品场景选节奏；中文逐字、英文逐词更自然。
- 坑：逐字渲染在长文本下 CPU 占用高 → 用 `useDeferredValue` 或节流。
- 实现：演示 `RenderModeDemo.jsx`（三种速度档位）

**5. 思考链可视化（CoT）**
- 是什么：把模型的 reasoning 单独展示，不混进正文。
- 前端要做什么：进行中脉冲反馈 → 收口步骤回看 → 全程时间线审计，三种形态按需选。
- 坑：reasoning 混进正文 → 用户看到「思考过程」被当成答案。
- 实现：`src/components/ChatBot/ThinkingStrip.jsx`（已移植自 mobile）· 演示 `ThinkingDemo.jsx`

**6. 工具调用结果卡片化**
- 是什么：function calling 的 JSON 结果渲染成表格/图表/任务卡。
- 前端要做什么：帧带 `contentType`，前端按类型分发富卡片组件。
- 坑：`contentType` 大小写敏感；未注册的 type 会退化成 Markdown 兜底。
- 实现：`src/components/ChatBot/cards/`（`list`/`table`/`taskTable`/`echart`）+ `AnswerWidget.jsx`

**7. 多模态输入（语音 / 图片 / 文件）**
- 是什么：文本之外的输入通道。
- 前端要做什么：语音走流式 ASR（VAD 断句）、图片压缩 + 格式白名单、文件先切片再发送。
- 坑：文件解析没有进度条 → 用户以为卡死。
- 实现：项目 `src/pages/VoiceAssistant/`（在线/离线双引擎）· 页面 `src/pages/Agent/` 语音控制

**8. 会话管理与分享**
- 是什么：会话列表、历史回放、只读分享链接。
- 前端要做什么：`sessionId` 作为续写锚点，每轮 stop 帧回传，下一轮带上。
- 坑：分享页没带 `sessionId` → 读者无法接力追问。
- 实现：`src/components/ChatBot/sharing/`（`ConversationList` + `SharedConversationView`）· 页面 `src/pages/ChatBotShare/`

### ③ 数据层

**9. Function Calling / Tool Use**
- 是什么：让模型结构化地「调 API」。
- 前端要做什么：只渲染与转发；参数 schema 校验放在服务端。
- 坑：前端直接执行工具 → 越权风险。
- 实现：演示 `ToolCallDemo.jsx`（原始流 / 增量解析 / 校验+执行三档）

**10. MCP（模型上下文协议）**
- 是什么：Anthropic 开源的「AI 界 USB-C」。
- 前端要做什么：作为 MCP Host 展示工具市场、首次调用弹权限确认、渲染调用进度。
- 坑：无权限确认就调工具 → 用户被越权执行。
- 实现：知识点见页面「协议」分类（3 条）

**11. A2A（Agent 间互联）**
- 是什么：Google 的 Agent 互联协议，与 MCP 互补。
- 前端要做什么：展示 Agent Card 与 Task 对象流转状态。
- 实现：知识点见页面「协议」分类

**12. RAG 引用溯源**
- 是什么：检索增强 + 每段回答标注来源。
- 前端要做什么：引用编号与原文片段联动高亮。
- 坑：只给答案不给来源 → 无法验证、幻觉无法追责。
- 实现：知识点见页面「后端」分类

### ④ 上下文层

**13. 上下文窗口裁剪**
- 是什么：窗口有限，必须决定「带什么、丢什么」。
- 前端要做什么：实现三种策略之一——保留最近 / 首尾保留中段截断（middle-out）/ 中段摘要压缩。
- 坑：只按「最近 N 条」裁 → 丢掉系统提示与开场约束，模型「忘了规矩」。
- 实现：演示 `ContextDemo.jsx`（18 条会话 × 480 字预算，色带展示每条去留）

**14. 记忆与续写**
- 是什么：短期窗口 + 长期向量 + 摘要压缩的三层记忆。
- 前端要做什么：会话续写锚点、跨会话只读回放。
- 实现：知识点见页面「后端」分类（Memory）

**15. 提示词与结构化输出**
- 是什么：稳定产出可解析 JSON。
- 前端要做什么：schema 化输出 + 缺字段用 null 而不是省略键；前端按字段渲染。
- 坑：模型不守 schema → 前端 JSON.parse 直接炸 → 必须容错解析。
- 实现：页面「提示词模板」5 套（ReAct / 工具调用 / RAG 引用 / 多智能体 / 结构化输出）

### ⑤ 工程层

**16. 取消与超时**
- 是什么：用户会「停」，网络会「挂」。
- 前端要做什么：`AbortController` 手动取消 + 超时兜底 + 切会话时取消旧请求。
- 坑：中断后把已输出内容清空 → 用户体感「白等」；正确语义是**保留已输出**。
- 实现：演示 `AbortDemo.jsx`

**17. 乐观更新与回滚**
- 是什么：不等 ack 先上屏，失败再回滚。
- 前端要做什么：pending 态可视化、失败就地标红 + 一键重试、串行场景用队列（失败暂停队列）。
- 坑：失败没有重试入口 → 用户只能重发整段。
- 实现：演示 `OptimisticDemo.jsx`

**18. 请求去重与缓存**
- 是什么：同一问题别重复花钱。
- 前端要做什么：in-flight 去重（进行中共享）+ TTL 缓存（已完成结果保留 N 秒）。
- 坑：只做去重不落缓存 → 串行重复提问仍全量打后端。
- 实现：演示 `CacheDemo.jsx`

### ⑥ 评估与护栏

**19. 输入护栏（前端侧）**
- 是什么：脱敏、话题白名单、长度截断、附件格式校验。
- 前端要做什么：发送前本地校验 + 明确错误提示。
- 实现：知识点见页面「后端」分类（Guardrails）

**20. 成本与 token 预算**
- 是什么：上下文越长越贵越慢。
- 前端要做什么：上下文裁剪（§13）就是最有效的成本控制；按会话展示 token 消耗。
- 实现：`ContextDemo.jsx` 的「占用 / 预算」指标

**21. 回归评估（Eval）**
- 是什么：金标集 + LLM-as-judge。
- 前端要做什么：把「回答好不好」变成可回归的用例（提示词改动必跑）。
- 坑：改提示词不跑评估 → 线上悄悄变差。
- 实现：项目测试体系 `npm test`（<mark>1632 用例 / 84 文件</mark>，含 chat-stream 协议、agent-lab 数据不变量与 ai-guide 单测）

**22. 隐私与合规**
- 是什么：数据不出域、留痕可审计。
- 前端要做什么：敏感信息本地脱敏再发送；工具调用留审计日志。
- 实现：语音模块「不出本机」模式（本地 Whisper）可作参考

---

## 3. 使用篇：十四个可复用模式（可直接抄）

> 每个模式都标注了**本仓库的参考实现**，代码风格、错误处理、i18n 约定都一致，照抄即可。

| # | 模式 | 关键做法 | 参考实现 |
| --- | --- | --- | --- |
| 1 | 流式帧累积 | 逐行 JSON → 累积三态（正文/思考/卡片），收口回传全文 | `ChatBot/chatStream.js` |
| 2 | 通道抽象 | 三通道同文案并排，靠特性矩阵而非口述讲清差异 | `demos/StreamChannelDemo.jsx` |
| 3 | 输出平滑 | 抖动 chunk 固定种子 → 对比直渲染 / rAF 缓冲 / 固定节拍 | `demos/SmoothDemo.jsx` |
| 4 | 思考链三形态 | 步骤条 / 脉冲 / 时间线，同一数据三种表达 | `demos/ThinkingDemo.jsx` + `ThinkingStrip.jsx` |
| 5 | 断线重连 | 失败即停 / 固定间隔 / 指数退避，共享故障时间表做对照 | `demos/RetryDemo.jsx` |
| 6 | 长列表渲染 | 全量 vs 最近 N 条 vs 窗口化虚拟滚动，**实测 DOM 行数与耗时** | `demos/LongListDemo.jsx` |
| 7 | 错误隔离 | 复用 `ErrorBoundary`，页级/分组级/消息级三档圈法 + 一键修复 | `demos/ErrorIsolationDemo.jsx` + `components/ErrorBoundary/` |
| 8 | 上下文裁剪 | 保留最近 / middle-out / 摘要压缩三策略 + 预算指标 | `demos/ContextDemo.jsx` |
| 9 | 取消与超时 | `AbortController` + 超时兜底 + 切会话取消旧请求，**中断保留已输出** | `demos/AbortDemo.jsx` |
| 10 | 乐观更新 | pending 上屏 → 失败回滚 → 重试；串行场景队列暂停 | `demos/OptimisticDemo.jsx` |
| 11 | 工具调用解析 | 原始流 / 增量字段回填 / schema 校验 + 执行三档 | `demos/ToolCallDemo.jsx` |
| 12 | 防抖与节流 | 联想请求：直发 7 次 vs 防抖 1 次 vs 节流 3 次，浪费请求可视化 | `demos/DebounceDemo.jsx` · 工具 `Utils/useFreq.js`（`useDebounce`/`useThrottle`/`useDebouncedCallback`） |
| 13 | 去重与缓存 | in-flight Map + TTL Map，命中即省一次网络 | `demos/CacheDemo.jsx` |
| 14 | 卡片分发 | `contentType` → 富卡片组件，未注册退 Markdown | `ChatBot/cards/` + `AnswerWidget.jsx` |

**另外可直接复用的通用件**（`src/components/Utils/`）：`useDebounce` / `useThrottle` / `useDebouncedCallback` / `useInterval` / `useTimeout` / `useAsyncError`（异步错误转同步抛给 ErrorBoundary）—— 前端 AI 场景基本都能用上。

---

## 4. 选型速查表（场景 → 方案）

| 场景 | 推荐方案 | 理由 |
| --- | --- | --- |
| 对话式问答 | SSE + 逐字/逐词渲染 + 吸底滚动 | 单向、自动重连、代理友好 |
| 需要工具执行 | function calling + 前端只渲染 + 服务端执行 | 权限与副作用留在服务端 |
| 工具需要人工确认 | 前端弹权限确认（allow once / always） | MCP Host 标准交互 |
| 长对话 | 上下文裁剪（middle-out）+ 摘要卡 | 既控成本又不丢开场约束 |
| 弱网/用户会改主意 | `AbortController` + 已输出保留 | 中断不是失败 |
| 发送即时反馈 | 乐观上屏 + 失败回滚 + 重试 | 首字延迟从 700ms → 0 |
| 实时联想/补全 | 400ms 防抖（搜索）/ 节流（实时校验） | 防抖省请求，节流保反馈 |
| 同一问题反复问 | in-flight 去重 + TTL 缓存 | 直接省钱省配额 |
| 结果是结构化数据 | `contentType` 卡片 + schema 校验 | 不让用户读 JSON |
| 消息特别多 | 窗口化虚拟滚动 | DOM 行数与消息数解耦 |
| 需要引用与溯源 | RAG + 引用编号联动 | 幻觉可追责 |
| 提示词要改 | 金标集 + 回归评估 | 防止「悄悄变差」 |

---

## 5. 协议速查

**5.1 本仓库的流式帧协议**（`chatStream.js`，逐行 JSON，非标准 SSE）

```
状态帧  { type: "status", state: "body-reset", message: "正在查询…" }
内容帧  { sessionId, recommend, output: { choices: [ { finish_reason, message } ] } }
错误帧  { code: "1001" | "1002" | "2001" | "2002" | "2003" | "3001" }
message { content, contentType: null|list|table|taskTable|echart, title, taskIds }
```

**5.2 标准 SSE 帧**

```
data: {"choices":[{"delta":{"content":"你"}}]}

data: [DONE]
```

**5.3 MCP 消息（JSON-RPC 2.0）**

```
→ { "jsonrpc":"2.0", "id":1, "method":"tools/call", "params":{ "name":"getWeather", "arguments":{...} } }
← { "jsonrpc":"2.0", "id":1, "result":{ "content":[ { "type":"text","text":"..." } ] } }
```

**5.4 卡片 `contentType` 契约**（大小写敏感）

| 值 | 渲染 | 组件 |
| --- | --- | --- |
| `null` / 空 | Markdown 正文 | 兜底渲染器 |
| `list` | 列表卡 | `cards/ListCard.jsx` |
| `table` | 数据表 | `cards/DataTable.jsx` |
| `taskTable` | 任务表 | `cards/TaskTable.jsx` |
| `echart` | 折线图 | `cards/LineChart.jsx` |

---

## 6. 反模式清单（照着避坑）

| 反模式 | 后果 | 正确做法 |
| --- | --- | --- |
| 每击键发一次联想请求 | 接口被打爆、结果抖动 | 防抖 400ms（`Utils/useFreq.js`） |
| 等待 ack 才上屏 | 体感「卡」 | 乐观上屏 + 回滚 |
| 中断就清空 | 用户白等 | 保留已输出内容 |
| 只按最近 N 条裁上下文 | 丢系统提示、模型失忆 | middle-out / 摘要压缩 |
| 消息全量渲染 | 长会话掉帧 | 虚拟滚动 |
| 未注册 `contentType` | 退化成一大坨 JSON | 注册卡片，未注册兜底 |
| 提示词改动不跑评估 | 线上悄悄变差 | 金标集 + `npm test` |
| 工具在前端执行 | 越权 | 服务端执行，前端只渲染 |
| 一个请求没有取消路径 | 组件卸载后仍写状态 | `AbortController` + 卸载清理 |

---

## 7. 归档索引（能力 → 实现 → 验证）

| 能力 | 页面演示 | 源码 | 测试 / 校验 |
| --- | --- | --- | --- |
| 流式接入 | `StreamChannelDemo.jsx` | `ChatBot/chatStream.js` | `tests/unit/chat-stream.test.mjs` |
| 渲染形态 | `RenderModeDemo.jsx` | `ChatBot/Message.jsx` | 浏览器冒烟 |
| 输出平滑 | `SmoothDemo.jsx` | `demos/useSimulatedStream.js` | 浏览器冒烟 |
| 思考链 | `ThinkingDemo.jsx` | `ChatBot/ThinkingStrip.jsx` | 浏览器冒烟 |
| 重连策略 | `RetryDemo.jsx` | — | 浏览器冒烟 |
| 长列表 | `LongListDemo.jsx` | — | 浏览器冒烟（实测 DOM 行数） |
| 错误隔离 | `ErrorIsolationDemo.jsx` | `components/ErrorBoundary/` | `tests/unit/`（useAsyncError） |
| 上下文裁剪 | `ContextDemo.jsx` | `AgentLab/agentData.js` | `tests/unit/agent-lab.test.mjs` |
| 取消与超时 | `AbortDemo.jsx` | `ChatBot/api.js`（signal 透传） | 浏览器冒烟 |
| 乐观更新 | `OptimisticDemo.jsx` | — | 浏览器冒烟 |
| 工具调用 | `ToolCallDemo.jsx` | `ChatBot/cards/` | `tests/unit/chat-stream.test.mjs` |
| 防抖节流 | `DebounceDemo.jsx` | `Utils/useFreq.js` | `tests/unit/utils.test.mjs` |
| 去重缓存 | `CacheDemo.jsx` | — | 浏览器冒烟 |
| 知识条目 | 页面「知识点」页签 | `AgentLab/agentData.js`（22 条） | `tests/unit/agent-lab.test.mjs` |
| 框架对比 | 页面「框架对比」页签 | `AgentLab/agentData.js`（6 套） | 同上 |
| 提示词模板 | 页面「提示词模板」页签 | `AgentLab/agentData.js`（5 套） | 同上 |

**变更追溯**：功能版本时间轴 `src/components/Changelog/releases.js`（共 12 批次 / 72 条变更，最新 r12 · 2026-11-03；本指南归档于 r9 · 2026-10-28）。
**全量功能索引**：`docs/FEATURES.md` §3.5。

---

## 8. 归档与维护

- **本文档归口**：`docs/FRONTEND-AI-GUIDE.md`；页面侧入口 `src/pages/AgentLab/README.md` §「如何新增一组对比演示」给出**新增演示六步法**（建组件 → 注册页签 → 补 i18n → 加样式 → 五项校验 → 记录）。
- **新增一条知识点的流程**：先在页面 `agentData.js` 落数据（双语 `{ 'zh-CN', en }`）→ 再在本文档 §2 补「前端要做什么 / 坑 / 参考实现」→ 同步 `tests/unit/agent-lab.test.mjs` 的不变量 → changelog 追加条目并改 `TOTAL_CHANGES`。
- **文案治理**：i18n 10 语种，配方 `zh-CN 中文 → zh-TW toTraditional → 其余 8 语种英文`，落库走 `node scripts/i18n-set.mjs agent <data.json>`；源码 `t()` 必须带 `agent.` 命名空间前缀（`tests/unit/i18n.test.mjs` 静态扫描）。
- **外部资料**（可选归档）：MCP 规范、OpenAI / Anthropic 流式协议、主流框架官方文档——建议以「链接 + 摘要 + 抓取日期」形式追加到 §5，避免整篇搬运造成时效性腐化。
