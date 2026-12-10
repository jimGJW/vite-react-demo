/**
 * 后端学习注意点（未编号）：内部知识库是内容源，不是前端常量
 * 现象：乐享知识库的文档通过接口下发，页面只读 id / 标题 / 正文。
 * 为什么：知识库条目随时会改，写进页面就意味着每次归档都要发版；
 *       真项目里这层是「知识库同步服务」，定时拉取 + 人工校对后写入内容库。
 * 判断标准：页面不 import 本文件，也不拼乐享链接；sourceUrl 由服务端下发。
 * 真项目等价物：Confluence / 乐享 / Notion 的同步任务 + CMS 内容表。
 */

/**
 * backend/data/aiContent/lexiang.js · 乐享知识库镜像内容
 * ===============================================================
 * 来源：WorkBuddy 乐享「示例用户的个人知识库」（2026-11-16 读取）。
 * 这里存的是可离线展示的摘要副本；原文链接随条目一起下发，页面可跳转核对。
 */

const ORIGIN = 'https://lexiangla.com/pages/'
const COMPANY_FROM = 'fe49d022bc9711f18f2d2e3f595c1a68'
const link = (id) => `${ORIGIN}${id}?company_from=${COMPANY_FROM}`

/**
 * 五份与前端 AI 板块直接相关的知识库条目。
 * key 用于页面定位（?doc=），name 由服务端给（不新增 i18n 键），raw 是可直接渲染的 Markdown。
 */
export const LEXIANG_DOCS = Object.freeze([
  {
    key: 'lx-nav',
    name: '前端 AI 板块导航（乐享）',
    path: 'lexiang://b2bfcd8fb9e744c78a0c414c5f34c617',
    sourceUrl: link('b2bfcd8fb9e744c78a0c414c5f34c617'),
    updatedAt: '2026-10-28',
    raw: `# 前端 AI 板块导航

抓取日期：2026-10-16（官方文档）· 2026-10-28（实战沉淀补充）。本板块含四篇官方文档与四篇实战沉淀。

## 板块定位

前端 AI 的三个层次：**应用层**（前端如何接大模型）、**运行时层**（模型在浏览器里跑）、**协议层**（Agent 如何接外部系统）；外加 AI 辅助开发工具链。

## 文档索引

| 文档 | 内容 | 适用场景 |
| --- | --- | --- |
| 官方文档·AI 应用开发 | Vercel AI SDK 与 LangChain.js：流式协议、UI 状态同步、消息结构、工具调用 | 做对话机器人、把 AI 接进现有前端 |
| 官方文档·浏览器端 AI 推理 | WebGPU / ONNX Runtime Web / Transformers.js / TensorFlow.js 四方案对比 | 模型放浏览器里跑，免服务器、保隐私 |
| 官方文档·MCP 模型上下文协议 | MCP 架构、Tools / Resources / Prompts 三原语、传输与安全 | 给 Agent 接外部系统 |
| 官方文档·Chrome 内置 AI 与 AI 辅助开发 | 浏览器自带 API 现状与门槛；Copilot / Claude Code 官方定位 | 免调 API 用浏览器能力、选型编程助手 |

## 实战沉淀

- 前端 AI 开发指南：六层能力地图 + 22 要点 + 14 可复用模式 + 场景选型速查 + 反模式清单。
- AI Agent 实验室维护手册：/agent-lab 的目录结构、新增演示六步法、共享原语与约定。
- ChatBot 流式对话底座说明：逐行 JSON 帧协议、三条累积规则、四类卡片契约、API 参考。
- 项目全功能索引（FEATURES）：路由功能地图、数据看板、微前端三端、验证体系。

## 选型速查

- 接云端大模型：看 AI 应用开发 —— useChat / streamText 处理流式 UI，LangChain.js 适合复杂链。
- 浏览器内推理：高层用 Transformers.js，控细节用 ONNX Runtime Web，自定义 kernel 才碰 WebGPU。
- Agent 接外部能力：看 MCP —— 规范版本 2026-07-28，Sampling / Logging 已弃用。
- 不想调 API：看 Chrome 内置 AI —— 注意硬件门槛，多数 API 仍是实验性。

## 维护约定

官方文档条目须标注抓取日期与官方 URL；实战沉淀条目必须对应仓库内真实文件；新增条目同时挂到「文档索引」与「实战沉淀」两张表。`,
  },
  {
    key: 'lx-guide',
    name: '实战沉淀·前端 AI 开发指南（乐享）',
    path: 'lexiang://21f1962e8e2347008f5e31ab353c2b5c',
    sourceUrl: link('21f1962e8e2347008f5e31ab353c2b5c'),
    updatedAt: '2026-10-28',
    raw: `# 实战沉淀 · 前端 AI 开发指南（学习 · 使用 · 归档）

来源：自研项目 docs/FRONTEND-AI-GUIDE.md。核心判断：AI 前端的体验差距，八成不在模型多聪明，而在交互层与工程层做没做细。

## 1. 六层能力地图

| 层 | 职责 | 关键能力 |
| --- | --- | --- |
| ⑥ 评估与护栏 | Eval / Guardrail / 埋点 / 成本看板 | 回归评估、输入护栏、token 预算、隐私合规 |
| ⑤ 工程层 | 取消 · 超时 · 重试 · 去重 · 缓存 · 错误隔离 | AbortController、乐观更新、in-flight 去重与 TTL 缓存 |
| ④ 上下文层 | 窗口裁剪 · 摘要压缩 · 记忆与续写 | middle-out 截断、摘要压缩、续写锚点 |
| ③ 数据层 | 卡片协议 · 工具调用 · RAG 引用溯源 | contentType 卡片、Function Calling、MCP 与 A2A |
| ② 交互层 | 流式渲染 · 思考链 · 乐观更新 · 多模态 | 打字机节奏、CoT 展示、富卡片、会话分享 |
| ① 接入层 | SSE / fetch 流 / WebSocket · 帧协议解析 | 通道选型、帧协议、错误码映射 |

层与层之间的边界，就是出 bug 的地方。

## 2. 二十二个要点（摘要）

每条 = 【是什么】→【前端要做什么】→【常见坑】→【本仓库对应实现】。

1. **流式渲染**：选通道、定帧协议、累积渲染、收口回传全文；token 一坨一坨到达要平滑。实现：ChatBot/chatStream.js。
2. **通道选型**：单向对话用 SSE（自动重连、代理友好），双向用 WebSocket；SSE 靠 Last-Event-ID 续传。
3. **帧协议与错误码**：状态帧 / 内容帧 / 错误帧分开处理；错误码映射为可读文案（1001 / 2002 / 3001）。
4. **打字机渲染**：中文逐字、英文逐词更自然；长文本用 useDeferredValue 或节流。
5. **思考链可视化**：reasoning 不混进正文；进行中脉冲 / 收口步骤 / 全程时间线三形态。
6. **工具调用卡片化**：contentType 大小写敏感，未注册类型退 Markdown 兜底。
7. **多模态输入**：语音走流式 ASR，图片压缩加白名单，文件切片并给进度。
8. **会话管理与分享**：sessionId 是续写锚点，分享页也要带，否则读者无法接力。
9. **Function Calling**：前端只渲染与转发，参数 schema 校验和工具执行放服务端。
10. **MCP**：首次调用弹权限确认，无确认就调工具是越权。
11. **A2A**：展示 Agent Card 与 Task 状态流转，与 MCP 互补。
12. **RAG 引用溯源**：回答标注来源片段并与原文联动，否则幻觉无法追责。
13. **上下文裁剪**：保留最近 / middle-out / 摘要压缩；别把系统提示裁掉。
14. **记忆与续写**：短期窗口 + 长期向量 + 摘要三层，前端负责续写锚点。
15. **结构化输出**：schema 化，缺字段用 null 而不是省略键；JSON.parse 必须容错。
16. **取消与超时**：中断保留已输出内容，别清空用户已等到的字。
17. **乐观更新与回滚**：pending 上屏、失败就地标红、给一键重试。
18. **请求去重与缓存**：in-flight 去重 + TTL 缓存，串行重复提问也省钱。
19. **输入护栏**：脱敏、话题白名单、长度截断、附件格式校验。
20. **成本与 token 预算**：上下文裁剪就是最有效的成本控制。
21. **回归评估**：金标集 + LLM-as-judge，改提示词必须跑评估。
22. **隐私与合规**：数据不出域、工具调用留审计日志。

## 3. 十四个可复用模式

流式帧累积 / 通道抽象 / 输出平滑 / 思考链三形态 / 断线重连 / 长列表渲染 / 错误隔离 / 上下文裁剪 / 取消与超时 / 乐观更新 / 工具调用解析 / 防抖节流 / 去重缓存 / 卡片分发。

## 4. 选型速查

| 场景 | 推荐方案 |
| --- | --- |
| 对话式问答 | SSE + 逐字/逐词渲染 + 吸底滚动 |
| 需要工具执行 | function calling + 前端只渲染 + 服务端执行 |
| 长对话 | middle-out 裁剪 + 摘要卡 |
| 弱网 / 用户会改主意 | AbortController + 已输出保留 |
| 发送即时反馈 | 乐观上屏 + 失败回滚 + 重试 |
| 结果是结构化数据 | contentType 卡片 + schema 校验 |

## 5. 反模式清单

每击键发联想请求、等 ack 才上屏、中断就清空、只按最近 N 条裁上下文、消息全量渲染、未注册 contentType、提示词改动不跑评估、工具在前端执行、请求没有取消路径。

## 6. 归档索引

流式接入 / 渲染形态 / 输出平滑 / 思考链 / 重连 / 长列表 / 错误隔离 / 上下文裁剪 / 取消 / 乐观更新 / 工具调用 / 防抖节流 / 去重缓存 / 知识条目 / 框架对比与提示词模板 —— 每项都能对应到页面演示、源码路径与测试。`,
  },
  {
    key: 'lx-agentlab',
    name: '实战沉淀·AI Agent 实验室维护手册（乐享）',
    path: 'lexiang://7002ddf986624df395f25370e8889cc2',
    sourceUrl: link('7002ddf986624df395f25370e8889cc2'),
    updatedAt: '2026-10-28',
    raw: `# 实战沉淀 · AI Agent 实验室维护手册

来源：自研项目 src/pages/AgentLab/README.md。面向对象：维护者（不是学习者）。

## 1. 这是什么

基于 ChatBot 打造的 Agent 知识中心：左侧流式对话（工具卡片 + 思考链），右侧知识点库、框架对比、提示词模板，下方对比实验室（流式通道 × 渲染形态 × 思考链）。

## 2. 目录结构要点

- index.jsx：薄编排，只做 KPI + 对话 + 页签组合。
- 数据层：知识点 22 / 框架 6 / 提示词 5 / 流式矩阵，现收敛到 backend/data/aiContent/agentLabData.js。
- 回答规则：关键词 → 回答，现收敛到 backend/data/aiContent/agentAnswerRules.js，经目录接口下发。
- components/common：DemoPanel / DemoBadge / DemoLog / DemoStats 四个共享原语，新增演示一律复用。
- components/demos：13 组并排演示，每组一文件、自管状态。

## 3. 六组新演示速览

| 演示 | 对比方案 | 关键观察点 |
| --- | --- | --- |
| 上下文窗口裁剪 | 保留最近 / middle-out / 摘要压缩 | 480 字预算下的保留与丢弃 |
| 请求取消与超时 | 手动 / 超时 / 切会话取消 | 中断保留已输出内容 |
| 乐观更新与回滚 | 等 ack / 乐观回滚 / 串行队列 | 首字上屏 700ms 对 0ms |
| 工具调用流式解析 | 原始 JSON / 增量回填 / 校验执行 | 字段 chip 随流闭合点亮 |
| 输入联想防抖与节流 | 直发 / 400ms 防抖 / 400ms 节流 | 7 击键 → 7 / 1 / 3 次请求 |
| 请求去重与缓存 | 直发 / in-flight 去重 / TTL 缓存 | 6 / 4 / 3 次网络请求 |

## 4. 新增一组对比演示（六步法）

1. 建 components/demos/MyDemo.jsx，照抄 CacheDemo.jsx 骨架。
2. 面板一律用 common/ 原语，不手写 Card 骨架。
3. 定时器收进 useRef 并在 start() 内递归排程（禁止 effect 里 setState）。
4. 在 CompareLab.jsx 注册页签。
5. 补 i18n 10 语种键（node scripts/i18n-set.mjs），样式只用 --c-* token。
6. 校验 eslint → npm test → build → SSR → 浏览器冒烟；最后更新 FEATURES 与 changelog。

## 5. 维护约定

三面板「同一份输入」是硬要求；数据用双语 { 'zh-CN', en } + pickText；页签用 destroyOnHidden；颜色只走主题变量。`,
  },
  {
    key: 'lx-chatbot',
    name: '实战沉淀·ChatBot 流式对话底座说明（乐享）',
    path: 'lexiang://014de951cc2b4580b7b45d436494c571',
    sourceUrl: link('014de951cc2b4580b7b45d436494c571'),
    updatedAt: '2026-10-28',
    raw: `# 实战沉淀 · ChatBot 流式对话底座说明

一套可独立复用的 AI 流式对话前端能力：逐行 JSON 流式渲染、Markdown 与四类卡片、历史会话、赞踩、停止与重新生成。组件不含业务耦合，后端请求封装、用户信息、权限判断全部外部注入。

## 1. 流式协议

响应体是「逐行 JSON」，按换行切分逐行 JSON.parse；同时兼容 SSE 的 data: 前缀、[DONE] 终止符、event: / id: / retry: 与 : 心跳注释。

| 帧 | 形态 | 作用 |
| --- | --- | --- |
| 状态帧 | type=status，含 state / message | 进度；state=body-reset 时清空正文 |
| 内容帧 | sessionId / sessionDetailId / recommend / output.choices | 正文增量与卡片 JSON，finish_reason=stop 收尾 |
| 错误帧 | 仅 code | 语义化错误码映射为文案 |

## 2. 三条累积规则

1. 只累加纯文本帧（无 contentType 且 finish_reason 不为 stop）。
2. 正文一到立刻撤状态条。
3. stop 帧的 content 是最终权威正文，再追加会重复。

## 3. 四类卡片契约

| contentType | 组件 | message 期望格式 |
| --- | --- | --- |
| 空或其它 | Markdown | Markdown 文本 |
| list | ListCard | 数组：id / name / type / location / note |
| table | DataTable | 数组：time / temperature / humidity / pressure |
| taskTable | TaskTable | 数组：time / id / type / status / report |
| echart | LineChart | 二维数组（时间, 值）或对象数组（time, value） |

## 4. 性能设计

上下文按变化频率拆（ChatContext 低频 / ChatStatusContext 高频）；全链路 React.memo，patchAssistant 只为被改的那一轮创建新对象；Markdown 解析用 useDeferredValue 降优先级；智能吸底只在底部 80px 内跟随，behavior: instant。

## 5. 常见问题

答案重复 → 检查 stop 帧是否回传完整正文；卡片只显示 JSON → contentType 大小写敏感；响应不可读 → 要原始 Response；没有首字节 → 30s 建连超时可配；要在弹窗唤起 → ChatBot 不依赖路由。

## 6. 去敏说明

内部网关地址改相对路径 + 可注入 baseURL；权限站点判断 / 水印 / JS-SDK 移除；业务列名与示例数据换通用监测样本；带业务前缀的存储键改为走接口。`,
  },
  {
    key: 'lx-index',
    name: '前端知识库 · 总导航 + 双向备份索引（乐享）',
    path: 'lexiang://d2050511595c4d74af5462d864df94a0',
    sourceUrl: link('d2050511595c4d74af5462d864df94a0'),
    updatedAt: '2026-11-01',
    raw: `# 前端知识库 · 总导航

同一套「板块导航 + 周报 + 来源清单」结构，覆盖 11 个板块：开发规范、框架与语言、工程化与构建、数据可视化、前端 AI、微信小程序、学习路线与面试、资源导航、项目沉淀，以及 AI 行业动态的三个维度（技术进展 / 应用落地 / 生态格局）。

## 使用建议

- 按需检索：先用板块导航定位，再进具体文档；不要一上来全库搜。
- 前端 AI 分支：从「前端 AI 板块导航」进入，四篇官方文档给出外部口径，四篇实战沉淀对仓库内真实文件。
- 官方文档须带抓取日期与实际 URL；实战沉淀须对应真实文件路径与函数名。

## 双向备份索引

AI 板块导航、前端知识库总导航、前端 AI 开发指南、AI Agent 实验室维护手册、ChatBot 流式对话底座说明、项目全功能索引（FEATURES）六篇根级页面，均由乐享与资料库双向备份。本页以乐享为准，项目内副本只在构建时读取，不反向写回。`,
  },
])
