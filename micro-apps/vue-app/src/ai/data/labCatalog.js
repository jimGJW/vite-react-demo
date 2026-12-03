/**
 * labCatalog.js · AI Agent 实验室「内容目录」（Vue 子应用本地内置数据）
 * ===============================================================
 * React 主项目里，这批内容由后端 GET /api/catalog 统一下发，装配点见
 *   src/features/agent-ui/backend/data/aiContent/index.js 的 AGENT_LAB_CATALOG。
 * qiankun 子应用 vue-app 独立部署、没有那个后端接口，所以内容在这里
 * **本地内置**：同一份目录数据以数据文件的形式随包发布，页面直接 import。
 *
 * 与 React 端的对应关系（导出名一一对应，字段名保持一致，便于两页对照）：
 *   agentLabData.js     → LAB_CATS / LAB_KNOWLEDGE / LAB_FRAMEWORKS / LAB_PROMPTS
 *                         LAB_STREAM_TEXT / LAB_STREAM_MATRIX / LAB_STREAM_CHANNELS
 *   frameworkProtocol.js → LAB_FRAMEWORK_PROTOCOL（框架对比的三种协议形态）
 *   orderProtocol.js     → LAB_ORDER_PROTOCOL（下单场景的三种协议形态）
 *   agentRules18.js      → LAB_RULES18（AG-UI / A2UI 通用规则 18 条）
 *   agentAnswerRules.js  → LAB_ANSWER_RULES / LAB_ANSWER_STEPS（主题化回答规则与思考步骤）
 *   labCaseRules.js      → LAB_CASE_ENTRIES（业务案例快捷入口）
 *
 * 与 React 端唯一的口径差异：**多语言对象已拍平成中文**。
 * React 端文案字段是 { 'zh-CN': ..., en: ... } 双语对象，页面用 pickText(field, lang)
 * 取值；Vue 端不做 i18n，所以本文件用 flattenLang() 递归取 'zh-CN'，
 * 嵌套对象与数组一并处理 —— 导出值里不再有语言字典，全部是中文文案。
 * 其余内容逐字照抄源文件：未改写、未翻译、未润色、未删减。
 */

/* ---------------------------------------------------------------- 多语言拍平 */

/**
 * 递归拍平语言字典对象：{ 'zh-CN': '中文', en: 'english' } → '中文'
 *
 * 为什么：Vue 端不做 i18n，页面直接渲染中文文案，不做语种切换。
 * 遇到对象且含 'zh-CN' 键 → 取其中文值；否则逐键递归（数组逐项递归）。
 * 源数据里的语言字典全部是纯 { 'zh-CN', en } 两键，没有混着业务键的对象，
 * 所以直接取中文值不会丢掉任何内容。
 *
 * @param {any} value 任意 JSON 结构
 * @returns {any} 拍平后的结构
 */
function flattenLang(value) {
  if (Array.isArray(value)) return value.map(flattenLang)
  if (value && typeof value === 'object') {
    if (Object.prototype.hasOwnProperty.call(value, 'zh-CN')) return flattenLang(value['zh-CN'])
    const out = {}
    for (const key of Object.keys(value)) out[key] = flattenLang(value[key])
    return out
  }
  return value
}

/* ---------------------------------------------------------------- 知识点分类 */

/** 四个知识域：前端 / 后端 / 协议 / 框架 */
const CATS = ['frontend', 'backend', 'protocol', 'framework']

export const LAB_CATS = flattenLang(CATS)

/* ---------------------------------------------------------------- 知识点 */

/**
 * 主流 AI Agent 知识点（前端 / 后端 / 协议 / 框架四类）
 * 每条含名称、一句话说明与若干要点；`hot` 标记重点条目。
 */
const KNOWLEDGE = [
  {
    id: 'streaming-ui',
    cat: 'frontend',
    alias: 'SSE / Stream',
    hot: true,
    name: { 'zh-CN': '流式渲染', en: 'Streaming UI' },
    desc: {
      'zh-CN': '打字机效果、分帧协议与中断控制，Agent 前端的第一体验。',
      en: 'Typewriter effect, frame protocol and abort control — the first-class UX of agent frontends.',
    },
    points: [
      { 'zh-CN': 'SSE（text/event-stream）是最主流通道：单向、自动重连、天然过代理；WebSocket 用于双向（语音等）。', en: 'SSE (text/event-stream) is the mainstream channel: unidirectional, auto-reconnect, proxy-friendly; WebSocket for bidirectional needs like voice.' },
      { 'zh-CN': '按「行 JSON」或 OpenAI chunk 协议累积渲染，最后 stop 帧回传完整正文用于复制/分享。', en: 'Accumulate line-JSON or OpenAI-style chunks; the final stop frame returns the full text for copy/share.' },
      { 'zh-CN': '必须处理 AbortController 中断、IME 合成守卫与智能吸底滚动。', en: 'Handle AbortController cancellation, IME composition guards and smart stick-to-bottom scrolling.' },
    ],
  },
  {
    id: 'tool-call-ui',
    cat: 'frontend',
    alias: 'Widget Cards',
    hot: true,
    name: { 'zh-CN': '工具调用结果卡片化', en: 'Tool-result Cards' },
    desc: {
      'zh-CN': '把 function calling 的 JSON 结果渲染成表格 / 图表 / 任务卡。',
      en: 'Render function-calling JSON results as tables, charts or task cards.',
    },
    points: [
      { 'zh-CN': '回答帧带 contentType（table / echart / list / taskTable），前端按类型分发给富卡片组件。', en: 'Answer frames carry a contentType (table / echart / list / taskTable); the frontend dispatches to rich card widgets by type.' },
      { 'zh-CN': '卡片操作（导出 CSV、批量执行、切图表）通过回传 taskId 走独立端点，与正文解耦。', en: 'Card actions (CSV export, batch execution, chart switch) go through dedicated endpoints with taskIds, decoupled from the text body.' },
      { 'zh-CN': '本项目 ChatBot 的 AnswerWidget 即此模式，可注入真实后端复用。', en: 'This project\'s ChatBot AnswerWidget implements exactly this pattern and accepts a real backend via injection.' },
    ],
  },
  {
    id: 'reasoning-ui',
    cat: 'frontend',
    alias: 'CoT / Thinking',
    name: { 'zh-CN': '思考链可视化', en: 'Reasoning Visualization' },
    desc: {
      'zh-CN': '展示「已思考 X 秒」与步骤耗时，透明化推理过程。',
      en: 'Show "thought for X seconds" with per-step latency to make reasoning transparent.',
    },
    points: [
      { 'zh-CN': '推理模型（o系列 / DeepSeek-R1 / Qwen-Thinking）输出 reasoning 内容，单独展示不混入正文。', en: 'Reasoning models (o-series, DeepSeek-R1, Qwen-Thinking) emit reasoning content; show it separately, never mixed into the answer.' },
      { 'zh-CN': '步骤流（steps 帧）记录每阶段耗时，收口后可展开回看。', en: 'A steps frame records per-phase latency, expandable after the round finishes.' },
      { 'zh-CN': 'ThinkingStrip 是纯 UI 实现，跟随主题与减少动效偏好。', en: 'ThinkingStrip is a pure-UI implementation honoring theme tokens and reduced-motion.' },
    ],
  },
  {
    id: 'mcp-client',
    cat: 'frontend',
    alias: 'MCP Client',
    hot: true,
    name: { 'zh-CN': 'MCP 客户端接入', en: 'MCP Client Integration' },
    desc: {
      'zh-CN': '前端作为 MCP Host：工具市场、权限确认与调用进度 UI。',
      en: 'The frontend as MCP host: tool marketplace, permission prompts and call progress UI.',
    },
    points: [
      { 'zh-CN': 'MCP 三原语：Tools（可调用函数）、Resources（可读数据）、Prompts（提示模板）。', en: 'MCP has three primitives: Tools (callable functions), Resources (readable data) and Prompts (templates).' },
      { 'zh-CN': '工具首次调用要弹权限确认（allow once / always），这是桌面级 Agent 应用的标配交互。', en: 'First tool invocation requires a permission prompt (allow once / always) — a must-have interaction for desktop-grade agent apps.' },
      { 'zh-CN': 'stdio 用于本地进程，Streamable HTTP 用于远程服务。', en: 'stdio transports local processes; Streamable HTTP serves remote servers.' },
    ],
  },
  {
    id: 'multimodal-ui',
    cat: 'frontend',
    alias: 'Voice / Vision',
    name: { 'zh-CN': '多模态输入', en: 'Multimodal Input' },
    desc: {
      'zh-CN': '语音 ASR、图片上传与文件上下文的统一输入体验。',
      en: 'Unified input experience for voice ASR, image upload and file context.',
    },
    points: [
      { 'zh-CN': '语音用 WebSocket ASR 流式转写（VAD 断句），本项目已预留 useVoiceToText 思路。', en: 'Voice uses streaming WebSocket ASR with VAD segmentation; this project reserves the useVoiceToText approach.' },
      { 'zh-CN': '图片走 base64 / URL 混合上传，前端做压缩与格式白名单。', en: 'Images upload as base64 or URL with client-side compression and format whitelisting.' },
      { 'zh-CN': '文件上下文（PDF/代码）先切片再随消息发送，UI 需显示解析进度。', en: 'File context (PDF/code) is chunked before sending; the UI should show parsing progress.' },
    ],
  },
  {
    id: 'session-ui',
    cat: 'frontend',
    alias: 'Sessions / Share',
    name: { 'zh-CN': '多会话与分享', en: 'Sessions & Sharing' },
    desc: {
      'zh-CN': '会话列表、历史回放与只读分享链接，Agent 应用的留存基础。',
      en: 'Session list, history replay and read-only share links — the retention backbone of agent apps.',
    },
    points: [
      { 'zh-CN': 'sessionId 续写锚点：新一轮停止帧回传 sessionId，续问带上即可续写上下文。', en: 'sessionId as continuation anchor: each stop frame returns it and the next ask passes it back.' },
      { 'zh-CN': '分享协议把选中轮次组装成只读 items，末条带 sessionId 支持接力追问。', en: 'The share protocol packs selected rounds into read-only items; the last carries sessionId for follow-ups.' },
      { 'zh-CN': '本项目 QASharing 即完整实现（ConversationList + SharedConversationView）。', en: 'This project\'s QASharing is a complete implementation (ConversationList + SharedConversationView).' },
    ],
  },
  {
    id: 'react-loop',
    cat: 'backend',
    alias: 'ReAct',
    hot: true,
    name: { 'zh-CN': 'ReAct 循环', en: 'ReAct Loop' },
    desc: {
      'zh-CN': 'Reason + Act 交替的 Agent 主循环，一切框架的内核。',
      en: 'The Reason + Act loop — the kernel inside every agent framework.',
    },
    points: [
      { 'zh-CN': '循环体：模型推理 → 解析工具调用 → 执行工具 → 结果回填 → 再次推理，直到不再调用工具。', en: 'Loop: model inference → parse tool call → run tool → feed result back → infer again, until no tool is called.' },
      { 'zh-CN': '工程要点：最大迭代数、工具超时、失败重试与整体预算控制。', en: 'Engineering essentials: max iterations, tool timeouts, retry policy and overall budget control.' },
      { 'zh-CN': '现代实现不再解析文本 ReAct，而是用原生 function calling 多轮。', en: 'Modern implementations drop text-based ReAct parsing in favor of native multi-turn function calling.' },
    ],
  },
  {
    id: 'function-calling',
    cat: 'backend',
    alias: 'Tool Use',
    hot: true,
    name: { 'zh-CN': 'Function Calling / Tool Use', en: 'Function Calling / Tool Use' },
    desc: {
      'zh-CN': '用 JSON Schema 描述工具，让模型结构化地「调 API」。',
      en: 'Describe tools with JSON Schema so the model calls APIs structurally.',
    },
    points: [
      { 'zh-CN': 'tools 数组传 JSON Schema（name/description/parameters），模型返回 tool_calls 而非文本。', en: 'Pass a tools array of JSON Schema (name/description/parameters); the model returns tool_calls instead of text.' },
      { 'zh-CN': 'description 写得越具体，选择越准；参数枚举与 required 是防幻觉的关键。', en: 'Sharper descriptions mean better tool choice; parameter enums and required fields are the anti-hallucination keys.' },
      { 'zh-CN': 'OpenAI / Anthropic / Gemini 协议同构，网关层可做一次适配多端复用。', en: 'OpenAI / Anthropic / Gemini protocols are isomorphic; one gateway adapter serves them all.' },
    ],
  },
  {
    id: 'rag',
    cat: 'backend',
    alias: 'RAG',
    hot: true,
    name: { 'zh-CN': 'RAG 检索增强', en: 'RAG (Retrieval-Augmented Generation)' },
    desc: {
      'zh-CN': '向量检索外挂知识库，企业落地的第一形态。',
      en: 'Vector-retrieved external knowledge — the first form of enterprise adoption.',
    },
    points: [
      { 'zh-CN': '链路：切片 → embedding 入库（Milvus/pgvector/Qdrant）→ 检索 top-k → rerank → 拼上下文。', en: 'Pipeline: chunk → embed into a vector store (Milvus/pgvector/Qdrant) → retrieve top-k → rerank → assemble context.' },
      { 'zh-CN': '引用溯源（每段回答标注来源片段）是企业刚需，也是幻觉治理手段。', en: 'Citation tracing (annotating answer segments with sources) is an enterprise must-have and a hallucination countermeasure.' },
      { 'zh-CN': '进阶：GraphRAG（知识图谱）、HyDE（假设文档检索）、多路召回融合。', en: 'Advanced: GraphRAG (knowledge graph), HyDE (hypothetical document retrieval), multi-way recall fusion.' },
    ],
  },
  {
    id: 'memory',
    cat: 'backend',
    alias: 'Memory',
    name: { 'zh-CN': '记忆系统', en: 'Memory Systems' },
    desc: {
      'zh-CN': '短期窗口 + 长期向量 + 摘要压缩的三层记忆。',
      en: 'Three-tier memory: short-term window, long-term vectors and summary compression.',
    },
    points: [
      { 'zh-CN': '短期 = 会话内上下文窗口；长期 = 跨会话向量库；摘要 = 超长对话压缩成记忆卡。', en: 'Short-term = in-session context window; long-term = cross-session vector store; summary = compressing long threads into memory cards.' },
      { 'zh-CN': '写入策略比读取更关键：什么值得记、何时去重、何时过期。', en: 'Write policy matters more than reads: what to memorize, when to dedupe, when to expire.' },
      { 'zh-CN': '主流方案：Mem0、LangGraph Memory、OpenAI Assistants Threads。', en: 'Mainstream options: Mem0, LangGraph Memory, OpenAI Assistants Threads.' },
    ],
  },
  {
    id: 'multi-agent',
    cat: 'backend',
    alias: 'Orchestration',
    name: { 'zh-CN': '多智能体编排', en: 'Multi-agent Orchestration' },
    desc: {
      'zh-CN': 'Planner-Worker、状态图与智能体互联三种主流编排。',
      en: 'Three mainstream orchestrations: planner-worker, state graphs and agent interconnect.',
    },
    points: [
      { 'zh-CN': 'LangGraph 用图状态机编排（节点=步骤，边=路由），生产级首选。', en: 'LangGraph orchestrates with graph state machines (nodes = steps, edges = routing) — the production choice.' },
      { 'zh-CN': 'Planner-Worker（计划分发）与 Debate/Critic（辩论批判）提升复杂任务质量。', en: 'Planner-Worker and Debate/Critic patterns improve quality on complex tasks.' },
      { 'zh-CN': 'A2A 协议让不同厂商的 Agent 互相发现与协作。', en: 'The A2A protocol lets agents from different vendors discover and cooperate with each other.' },
    ],
  },
  {
    id: 'guardrails',
    cat: 'backend',
    alias: 'Eval / Guard',
    name: { 'zh-CN': '评估与护栏', en: 'Evals & Guardrails' },
    desc: {
      'zh-CN': '上线前的评测集、运行时护栏与沙箱执行。',
      en: 'Pre-launch eval sets, runtime guardrails and sandboxed execution.',
    },
    points: [
      { 'zh-CN': '评测：LLM-as-judge + 金标集回归（Ragas / DeepEval / promptfoo）。', en: 'Evals: LLM-as-judge plus golden-set regression (Ragas, DeepEval, promptfoo).' },
      { 'zh-CN': '护栏：输入脱敏、话题白名单、输出审查、工具调用权限分级。', en: 'Guardrails: input sanitization, topic whitelists, output review and tiered tool permissions.' },
      { 'zh-CN': '代码/命令类工具必须沙箱执行（容器 / WASM），并保留审计日志。', en: 'Code/command tools must run sandboxed (container / WASM) with audit logs.' },
    ],
  },
  {
    id: 'proto-mcp',
    cat: 'protocol',
    alias: 'MCP',
    hot: true,
    name: { 'zh-CN': 'MCP 协议', en: 'MCP (Model Context Protocol)' },
    desc: {
      'zh-CN': 'Anthropic 开源的「AI 界 USB-C」，工具生态事实标准。',
      en: 'Anthropic\'s open "USB-C for AI" — the de-facto tool ecosystem standard.',
    },
    points: [
      { 'zh-CN': 'JSON-RPC 2.0 消息，Host（应用）— Client（连接）— Server（能力）三角色。', en: 'JSON-RPC 2.0 messages with three roles: Host (app), Client (connection), Server (capability).' },
      { 'zh-CN': '2025 年后主流 IDE / 桌面应用全部内置，工具市场按 MCP server 分发。', en: 'After 2025 mainstream IDEs and desktop apps ship built-in, with tool marketplaces distributing MCP servers.' },
      { 'zh-CN': '鉴权走 OAuth 2.1，远程服务器用 Streamable HTTP 传输。', en: 'Auth via OAuth 2.1; remote servers use the Streamable HTTP transport.' },
    ],
  },
  {
    id: 'proto-a2a',
    cat: 'protocol',
    alias: 'A2A',
    name: { 'zh-CN': 'A2A 协议', en: 'A2A (Agent-to-Agent)' },
    desc: {
      'zh-CN': 'Google 发起的智能体互联协议，与 MCP 互补。',
      en: 'Google\'s agent interconnect protocol, complementary to MCP.',
    },
    points: [
      { 'zh-CN': 'Agent Card（能力名片）自描述，任务以 Task 对象在 Agent 间流转。', en: 'An Agent Card self-describes capabilities; work flows between agents as Task objects.' },
      { 'zh-CN': 'MCP 解决「Agent ↔ 工具」，A2A 解决「Agent ↔ Agent」。', en: 'MCP solves "agent to tool"; A2A solves "agent to agent".' },
      { 'zh-CN': '企业场景：跨团队 Agent 各管一域，通过 A2A 组合成交付链。', en: 'Enterprise scenario: per-team agents own their domains and chain up via A2A.' },
    ],
  },
  {
    id: 'proto-schema',
    cat: 'protocol',
    alias: 'JSON Schema',
    name: { 'zh-CN': '工具描述规范', en: 'Tool Description Specs' },
    desc: {
      'zh-CN': 'JSON Schema / OpenAPI 让工具定义可移植、可生成。',
      en: 'JSON Schema / OpenAPI make tool definitions portable and generatable.',
    },
    points: [
      { 'zh-CN': 'OpenAPI → tools 自动生成：把现有 REST 服务一键变成 Agent 可调用工具。', en: 'OpenAPI to tools generation: turn existing REST services into agent-callable tools in one step.' },
      { 'zh-CN': 'MCP 的 inputSchema 同样是 JSON Schema，一份数据模型三处复用。', en: 'MCP inputSchema is JSON Schema too — one data model reused in three places.' },
      { 'zh-CN': '严格模式（strict / additionalProperties: false）可显著降低参数幻觉。', en: 'Strict mode (strict / additionalProperties: false) markedly reduces parameter hallucination.' },
    ],
  },
  {
    id: 'fw-langchain',
    cat: 'framework',
    alias: 'LangGraph',
    hot: true,
    name: { 'zh-CN': 'LangChain / LangGraph', en: 'LangChain / LangGraph' },
    desc: {
      'zh-CN': '最流行的编排生态；LangGraph 图状态机是生产级 Agent 首选。',
      en: 'The most popular orchestration ecosystem; LangGraph state machines are the production choice.',
    },
    points: [
      { 'zh-CN': 'LangChain = 组件库（模型/检索/工具），LangGraph = 图编排（持久化、人审、时间旅行调试）。', en: 'LangChain = component library (models/retrieval/tools); LangGraph = graph orchestration with persistence, human-in-the-loop and time-travel debugging.' },
      { 'zh-CN': 'checkpointer 把每步状态落库，崩溃可恢复，支持 pause/resume。', en: 'Checkpointers persist every step so runs are resumable with pause/resume.' },
    ],
  },
  {
    id: 'fw-openai-sdk',
    cat: 'framework',
    alias: 'Agents SDK',
    name: { 'zh-CN': 'OpenAI Agents SDK', en: 'OpenAI Agents SDK' },
    desc: {
      'zh-CN': '轻量三件套：Agent、Handoff、Guardrail，原生 tracing。',
      en: 'A lightweight trio — Agent, Handoff, Guardrail — with native tracing.',
    },
    points: [
      { 'zh-CN': 'Handoff 把控制权在 Agent 间移交，比共享对话更可控。', en: 'Handoffs transfer control between agents, more controllable than shared transcripts.' },
      { 'zh-CN': '内置 Tracing 面板可直接查看每轮工具调用与 token 消耗。', en: 'Built-in tracing visualizes every tool call and token spend per run.' },
    ],
  },
  {
    id: 'fw-autogen',
    cat: 'framework',
    alias: 'AG2',
    name: { 'zh-CN': 'AutoGen / AG2', en: 'AutoGen / AG2' },
    desc: {
      'zh-CN': '微软多智能体对话框架：Agent 互相聊出结果。',
      en: 'Microsoft\'s multi-agent conversation framework: agents talk out the result.',
    },
    points: [
      { 'zh-CN': 'GroupChat 让多个角色轮询发言，适合评审、辩论类任务。', en: 'GroupChat lets multiple roles speak in turn — great for review and debate tasks.' },
      { 'zh-CN': 'v0.4 起事件驱动重构，可分布式部署 Actor 模型。', en: 'Since v0.4 it is event-driven with a distributed actor model.' },
    ],
  },
  {
    id: 'fw-crewai',
    cat: 'framework',
    alias: 'CrewAI',
    name: { 'zh-CN': 'CrewAI', en: 'CrewAI' },
    desc: {
      'zh-CN': '角色扮演式协作：给每个 Agent 一份「岗位说明书」。',
      en: 'Role-playing collaboration: give every agent a job description.',
    },
    points: [
      { 'zh-CN': 'role / goal / backstory 三元组定义角色，Task 显式指派与交付。', en: 'role / goal / backstory triplets define agents; Tasks assign and deliver explicitly.' },
      { 'zh-CN': '上手最快、心智负担最低，适合内容生产、调研类流水线。', en: 'Fastest to onboard with the lowest cognitive load — fits content and research pipelines.' },
    ],
  },
  {
    id: 'fw-dify',
    cat: 'framework',
    alias: 'LLMOps',
    name: { 'zh-CN': 'Dify / Coze', en: 'Dify / Coze' },
    desc: {
      'zh-CN': '低代码 LLMOps 平台：可视化编排、知识库、发布一体化。',
      en: 'Low-code LLMOps platforms: visual orchestration, knowledge base and publishing in one.',
    },
    points: [
      { 'zh-CN': '工作流画布 + 数据集管理 + 多渠道发布（API/网页/插件）。', en: 'Workflow canvas plus dataset management plus multi-channel publishing (API/web/plugin).' },
      { 'zh-CN': '适合业务团队自助搭建；深度定制仍需回到代码框架。', en: 'Great for business teams self-serving; deep customization still returns to code frameworks.' },
    ],
  },
  {
    id: 'fw-vercel-ai',
    cat: 'framework',
    alias: 'AI SDK',
    name: { 'zh-CN': 'Vercel AI SDK', en: 'Vercel AI SDK' },
    desc: {
      'zh-CN': '前端全栈流式首选：useChat / 流式工具调用 / 多模型适配。',
      en: 'The go-to frontend full-stack kit: useChat, streaming tool calls, multi-model adapters.',
    },
    points: [
      { 'zh-CN': 'useChat / useCompletion 封装流式状态，服务端 streamText 一行接多模型。', en: 'useChat / useCompletion wrap streaming state; server-side streamText adapts many models in one line.' },
      { 'zh-CN': 'RSC 生成式 UI：把工具结果直接流成 React 组件，与本页卡片思路同源。', en: 'RSC generative UI streams tool results straight into React components — same idea as this page\'s cards.' },
    ],
  },
]

export const LAB_KNOWLEDGE = flattenLang(KNOWLEDGE)

/* ---------------------------------------------------------------- 框架对比 */

/**
 * 六款主流 Agent 框架横向对比：定位 / 语言 / 核心亮点 / 适用场景。
 */
const FRAMEWORKS = [
  {
    id: 'langgraph',
    name: 'LangChain / LangGraph',
    kind: { 'zh-CN': '代码框架 · 图编排', en: 'Code framework · Graph' },
    lang: 'Python / JS',
    highlight: { 'zh-CN': '生态最全；图状态机、可持久化、人审节点', en: 'Richest ecosystem; graph state machine, persistence, human-in-the-loop' },
    scene: { 'zh-CN': '复杂生产级 Agent', en: 'Complex production agents' },
  },
  {
    id: 'openai-agents',
    name: 'OpenAI Agents SDK',
    kind: { 'zh-CN': '代码框架 · 轻量', en: 'Code framework · Lightweight' },
    lang: 'Python / JS',
    highlight: { 'zh-CN': 'Handoff 移交 + Guardrail + 原生 Tracing', en: 'Handoffs + guardrails + native tracing' },
    scene: { 'zh-CN': 'OpenAI 生态快速起步', en: 'Quick start in the OpenAI ecosystem' },
  },
  {
    id: 'autogen',
    name: 'AutoGen / AG2',
    kind: { 'zh-CN': '多智能体对话', en: 'Multi-agent chat' },
    lang: 'Python',
    highlight: { 'zh-CN': '群聊式协作、事件驱动、可分布式', en: 'Group-chat collaboration, event-driven, distributed' },
    scene: { 'zh-CN': '评审/辩论类研究任务', en: 'Review & debate research tasks' },
  },
  {
    id: 'crewai',
    name: 'CrewAI',
    kind: { 'zh-CN': '角色协作', en: 'Role-based crew' },
    lang: 'Python',
    highlight: { 'zh-CN': 'role/goal/backstory 建模，心智负担低', en: 'role/goal/backstory modeling, low cognitive load' },
    scene: { 'zh-CN': '内容生产、调研流水线', en: 'Content & research pipelines' },
  },
  {
    id: 'dify',
    name: 'Dify / Coze',
    kind: { 'zh-CN': '低代码 LLMOps', en: 'Low-code LLMOps' },
    lang: '可视化',
    highlight: { 'zh-CN': '画布编排 + 知识库 + 多渠道发布', en: 'Canvas orchestration + KB + publishing' },
    scene: { 'zh-CN': '业务团队自助搭建', en: 'Self-serve by business teams' },
  },
  {
    id: 'vercel-ai',
    name: 'Vercel AI SDK',
    kind: { 'zh-CN': '前端全栈', en: 'Frontend full-stack' },
    lang: 'TypeScript',
    highlight: { 'zh-CN': 'useChat 流式 + 生成式 UI + 多模型适配', en: 'useChat streaming + generative UI + adapters' },
    scene: { 'zh-CN': 'Web 端 AI 应用', en: 'Web AI applications' },
  },
]

export const LAB_FRAMEWORKS = flattenLang(FRAMEWORKS)

/* ---------------------------------------------------------------- 提示词模板 */

/**
 * 五套常用提示词模板：ReAct 推理 / 工具调用系统提示 / RAG 引用约束 /
 * 多智能体角色 / 结构化输出。
 */
const PROMPTS = [
  {
    id: 'react',
    name: { 'zh-CN': 'ReAct 推理模板', en: 'ReAct reasoning template' },
    scene: { 'zh-CN': '让模型显式地「想一步做一步」', en: 'Make the model think one step, act one step' },
    text: {
      'zh-CN': `你是一个严谨的任务执行 Agent。对每个目标，交替输出：
Thought: 当前已知什么、还缺什么、下一步为什么这样做
Action: 要调用的工具名与 JSON 参数
（工具结果由系统回填为 Observation）
当 Thought 判断信息足够时，输出 Final Answer 并给出依据。
约束：一次只调用一个工具；参数必须符合工具 schema；不确定时先取证再回答。`,
      en: `You are a rigorous task-execution agent. For every goal, alternate:
Thought: what is known, what is missing, why the next step
Action: tool name and JSON arguments
(the system fills in Observation from the tool result)
When Thought decides evidence is sufficient, output Final Answer with rationale.
Constraints: one tool call at a time; arguments must match the tool schema; verify before answering.`,
    },
  },
  {
    id: 'tool-system',
    name: { 'zh-CN': '工具调用系统提示', en: 'Tool-use system prompt' },
    scene: { 'zh-CN': '约束模型只在必要时调工具', en: 'Constrain the model to call tools only when needed' },
    text: {
      'zh-CN': `你可以使用以下工具：{tools}
规则：
1. 能直接回答的问题不要调用工具；
2. 调用前先向用户确认涉及写操作（增删改）的意图；
3. 工具失败时说明原因并给出替代方案，不要编造结果；
4. 回答中引用工具结果时注明来自哪个工具。`,
      en: `You may use these tools: {tools}
Rules:
1. Never call a tool for questions you can answer directly;
2. Confirm intent with the user before any write operation;
3. On tool failure explain why and offer alternatives — never fabricate results;
4. When citing tool output, name the tool it came from.`,
    },
  },
  {
    id: 'rag-cite',
    name: { 'zh-CN': 'RAG 引用约束模板', en: 'RAG citation template' },
    scene: { 'zh-CN': '强制引用来源、拒答超纲问题', en: 'Force citations and refuse out-of-scope answers' },
    text: {
      'zh-CN': `基于以下检索片段回答问题，每个关键论断后标注 [n] 来源编号：
{context}
规则：只使用片段中的信息；片段不足以回答时明确说「资料中未提及」；不要输出片段之外的推测。`,
      en: `Answer using only the retrieved passages below, marking key claims with [n]:
{context}
Rules: use only the passages; if they are insufficient, say "not covered in the material"; no speculation beyond them.`,
    },
  },
  {
    id: 'planner',
    name: { 'zh-CN': '多智能体角色模板', en: 'Multi-agent role template' },
    scene: { 'zh-CN': 'Planner / Worker / Critic 分工', en: 'Planner / Worker / Critic split' },
    text: {
      'zh-CN': `你是 Planner：把目标拆成可并行的子任务清单（每项含验收标准），指派给 Worker；
Worker 只执行单个子任务并回报结果；
Critic 依据验收标准挑错，未通过则退回 Worker 重做，最多 2 轮；
全部通过后由 Planner 汇总交付。`,
      en: `You are the Planner: split the goal into parallelizable subtasks (each with acceptance criteria) and assign Workers;
each Worker executes one subtask and reports back;
the Critic checks against criteria, failing items go back to Workers, at most 2 rounds;
the Planner assembles the final delivery once everything passes.`,
    },
  },
  {
    id: 'json-output',
    name: { 'zh-CN': '结构化输出模板', en: 'Structured output template' },
    scene: { 'zh-CN': '稳定产出可解析 JSON', en: 'Produce reliably parseable JSON' },
    text: {
      'zh-CN': `只输出一个 JSON 对象，不要包裹 markdown 代码块，不要输出任何解释文字。
schema：{"summary": string, "steps": [{"title": string, "detail": string, "ms": number}], "confidence": number}
枚举值必须取自：confidence ∈ [0,1]。缺失字段用 null，不要省略键。`,
      en: `Output a single JSON object with no markdown fence and no commentary.
schema: {"summary": string, "steps": [{"title": string, "detail": string, "ms": number}], "confidence": number}
confidence ∈ [0,1]. Use null for missing fields; never omit keys.`,
    },
  },
]

export const LAB_PROMPTS = flattenLang(PROMPTS)

/* ---------------------------------------------------------------- 流式通道对比 */

/** 三条流式通道共用的演示文案（节奏对比用） */
const STREAM_TEXT = {
  'zh-CN': 'Agent 收到任务后进入 ReAct 循环：先理解意图，再检索工具与知识库，拿到结果后组织成带引用的回答，最后流式推送给前端渲染。',
  en: 'On receiving a task the agent enters the ReAct loop: understand intent, query tools and knowledge, assemble a cited answer, then stream it to the frontend.',
}

export const LAB_STREAM_TEXT = flattenLang(STREAM_TEXT)

/** 三条主流流式通道的横向对比矩阵（demo 下方表格） */
const STREAM_MATRIX = [
  {
    feature: { 'zh-CN': '方向', en: 'Direction' },
    sse: { 'zh-CN': '单向（服务器 → 客户端）', en: 'Unidirectional (server → client)' },
    fetch: { 'zh-CN': '单向（服务器 → 客户端）', en: 'Unidirectional (server → client)' },
    ws: { 'zh-CN': '双向', en: 'Bidirectional' },
  },
  {
    feature: { 'zh-CN': '断线重连', en: 'Reconnect' },
    sse: { 'zh-CN': '浏览器内建自动重连', en: 'Built-in auto reconnect' },
    fetch: { 'zh-CN': '需自行实现', en: 'Hand-rolled' },
    ws: { 'zh-CN': '需心跳 + 自行实现', en: 'Heartbeat + hand-rolled' },
  },
  {
    feature: { 'zh-CN': '代理 / 网关兼容', en: 'Proxy / gateway' },
    sse: { 'zh-CN': 'HTTP 直通，最友好', en: 'Plain HTTP, friendliest' },
    fetch: { 'zh-CN': 'HTTP 直通，最友好', en: 'Plain HTTP, friendliest' },
    ws: { 'zh-CN': '需 Upgrade 升级配置', en: 'Needs Upgrade config' },
  },
  {
    feature: { 'zh-CN': '断线恢复成本', en: 'Resume cost' },
    sse: { 'zh-CN': 'Last-Event-ID 续传', en: 'Resume via Last-Event-ID' },
    fetch: { 'zh-CN': '重新发起整段请求', en: 'Restart the request' },
    ws: { 'zh-CN': '丢帧需应用层补偿', en: 'Lost frames need app-level replay' },
  },
  {
    feature: { 'zh-CN': '典型场景', en: 'Typical use' },
    sse: { 'zh-CN': '对话流式输出（当前主流）', en: 'Chat streaming (mainstream)' },
    fetch: { 'zh-CN': 'LLM SDK 标配（OpenAI 兼容）', en: 'LLM SDK default (OpenAI-style)' },
    ws: { 'zh-CN': '语音 ASR / 双向工具交互', en: 'Voice ASR / bidirectional tools' },
  },
]

export const LAB_STREAM_MATRIX = flattenLang(STREAM_MATRIX)

/** 通道元信息（demo 面板头） */
const STREAM_CHANNELS = [
  {
    id: 'sse',
    name: { 'zh-CN': 'SSE', en: 'SSE' },
    sub: { 'zh-CN': 'text/event-stream · 内建重连', en: 'text/event-stream · built-in reconnect' },
    color: '#409eff',
  },
  {
    id: 'fetch',
    name: { 'zh-CN': 'fetch 流式读取', en: 'fetch stream' },
    sub: { 'zh-CN': 'ReadableStream · 自定义帧协议', en: 'ReadableStream · custom frames' },
    color: '#722ed1',
  },
  {
    id: 'ws',
    name: { 'zh-CN': 'WebSocket', en: 'WebSocket' },
    sub: { 'zh-CN': '双向长连接 · 心跳保活', en: 'Duplex socket · heartbeat' },
    color: '#13c2c2',
  },
]

export const LAB_STREAM_CHANNELS = flattenLang(STREAM_CHANNELS)

/* ---------------------------------------------------------------- 框架对比 · 三种协议形态 */

/**
 * 同一份框架数据按老形式 / AG-UI / A2UI 三种协议下发（对照实现）。
 * 三份字节来自 React 端 shared/encoder.js 的编码结果，此处按最终下发字节内置。
 */
const FRAMEWORK_PROTOCOL = {
  legacy: {
    contentType: 'table',
    title: '主流 Agent 框架对比',
    payload: [
      {
        框架: 'LangChain / LangGraph',
        定位: '代码框架 · 图编排',
        语言: 'Python / JS',
        核心亮点: '生态最全；图状态机、可持久化、人审节点',
        适用场景: '复杂生产级 Agent',
      },
      {
        框架: 'OpenAI Agents SDK',
        定位: '代码框架 · 轻量',
        语言: 'Python / JS',
        核心亮点: 'Handoff 移交 + Guardrail + 原生 Tracing',
        适用场景: 'OpenAI 生态快速起步',
      },
      {
        框架: 'AutoGen / AG2',
        定位: '多智能体对话',
        语言: 'Python',
        核心亮点: '群聊式协作、事件驱动、可分布式',
        适用场景: '评审/辩论类研究任务',
      },
      {
        框架: 'CrewAI',
        定位: '角色协作',
        语言: 'Python',
        核心亮点: 'role/goal/backstory 建模，心智负担低',
        适用场景: '内容生产、调研流水线',
      },
      {
        框架: 'Dify / Coze',
        定位: '低代码 LLMOps',
        语言: '可视化',
        核心亮点: '画布编排 + 知识库 + 多渠道发布',
        适用场景: '业务团队自助搭建',
      },
      {
        框架: 'Vercel AI SDK',
        定位: '前端全栈',
        语言: 'TypeScript',
        核心亮点: 'useChat 流式 + 生成式 UI + 多模型适配',
        适用场景: 'Web 端 AI 应用',
      },
    ],
    recommend: [
      '讲讲 MCP 协议',
      'RAG 是怎么工作的',
    ],
  },
  aguiFrames: [
    {
      at: 0,
      event: {
        type: 'RUN_STARTED',
        threadId: 'thr_srv_fwcmp',
        runId: 'run_fwcmp_1',
      },
    },
    {
      at: 80,
      event: {
        type: 'STEP_STARTED',
        stepName: '识别框架对比意图',
      },
    },
    {
      at: 170,
      event: {
        type: 'STEP_FINISHED',
        stepName: '识别框架对比意图',
      },
    },
    {
      at: 250,
      event: {
        type: 'STEP_STARTED',
        stepName: '检索 Agent 知识库',
      },
    },
    {
      at: 340,
      event: {
        type: 'STEP_FINISHED',
        stepName: '检索 Agent 知识库',
      },
    },
    {
      at: 420,
      event: {
        type: 'STEP_STARTED',
        stepName: '组织结构化对比',
      },
    },
    {
      at: 510,
      event: {
        type: 'STEP_FINISHED',
        stepName: '组织结构化对比',
      },
    },
    {
      at: 560,
      event: {
        type: 'STATE_SNAPSHOT',
        snapshot: {},
      },
    },
    {
      at: 600,
      event: {
        type: 'TEXT_MESSAGE_START',
        messageId: 'msg_run_fwcmp_1_1',
        role: 'assistant',
      },
    },
    {
      at: 661,
      event: {
        type: 'TEXT_MESSAGE_CONTENT',
        messageId: 'msg_run_fwcmp_1_1',
        delta: '本次对比共 6 款主流 Ag',
      },
    },
    {
      at: 722,
      event: {
        type: 'TEXT_MESSAGE_CONTENT',
        messageId: 'msg_run_fwcmp_1_1',
        delta: 'ent 框架，结论见下方表格',
      },
    },
    {
      at: 775,
      event: {
        type: 'TEXT_MESSAGE_CONTENT',
        messageId: 'msg_run_fwcmp_1_1',
        delta: '。',
      },
    },
    {
      at: 845,
      event: {
        type: 'TEXT_MESSAGE_END',
        messageId: 'msg_run_fwcmp_1_1',
      },
    },
    {
      at: 985,
      event: {
        type: 'CUSTOM',
        name: 'artifact.render',
        value: {
          id: 'framework-compare',
          kind: 'table',
          title: '主流 Agent 框架对比',
          columns: [
            {
              key: 'name',
              title: '框架',
              width: 190,
            },
            {
              key: 'kind',
              title: '定位',
              width: 150,
            },
            {
              key: 'lang',
              title: '语言',
              width: 110,
            },
            {
              key: 'highlight',
              title: '核心亮点',
              width: 300,
            },
            {
              key: 'scene',
              title: '适用场景',
              width: 170,
            },
          ],
          rows: [
            {
              key: 'langgraph',
              name: 'LangChain / LangGraph',
              kind: '代码框架 · 图编排',
              lang: 'Python / JS',
              highlight: '生态最全；图状态机、可持久化、人审节点',
              scene: '复杂生产级 Agent',
            },
            {
              key: 'openai-agents',
              name: 'OpenAI Agents SDK',
              kind: '代码框架 · 轻量',
              lang: 'Python / JS',
              highlight: 'Handoff 移交 + Guardrail + 原生 Tracing',
              scene: 'OpenAI 生态快速起步',
            },
            {
              key: 'autogen',
              name: 'AutoGen / AG2',
              kind: '多智能体对话',
              lang: 'Python',
              highlight: '群聊式协作、事件驱动、可分布式',
              scene: '评审/辩论类研究任务',
            },
            {
              key: 'crewai',
              name: 'CrewAI',
              kind: '角色协作',
              lang: 'Python',
              highlight: 'role/goal/backstory 建模，心智负担低',
              scene: '内容生产、调研流水线',
            },
            {
              key: 'dify',
              name: 'Dify / Coze',
              kind: '低代码 LLMOps',
              lang: '可视化',
              highlight: '画布编排 + 知识库 + 多渠道发布',
              scene: '业务团队自助搭建',
            },
            {
              key: 'vercel-ai',
              name: 'Vercel AI SDK',
              kind: '前端全栈',
              lang: 'TypeScript',
              highlight: 'useChat 流式 + 生成式 UI + 多模型适配',
              scene: 'Web 端 AI 应用',
            },
          ],
          filename: 'agent-frameworks.csv',
        },
      },
    },
    {
      at: 1055,
      event: {
        type: 'RUN_FINISHED',
        threadId: 'thr_srv_fwcmp',
        runId: 'run_fwcmp_1',
      },
    },
  ],
  a2uiMessages: [
    {
      note: '建 surface：一次对比一个界面单元',
      msg: {
        beginRendering: {
          surfaceId: 'surface_fw_compare',
          root: 'root',
        },
      },
    },
    {
      note: '下发骨架：组件只声明「有一张表」，列与行由 dataModel 灌入',
      msg: {
        surfaceUpdate: {
          surfaceId: 'surface_fw_compare',
          components: [
            {
              id: 'root',
              component: {
                Column: {
                  children: {
                    explicitList: [
                      'title',
                      'table',
                    ],
                  },
                  gap: 10,
                },
              },
            },
            {
              id: 'title',
              component: {
                Text: {
                  text: {
                    literalString: '主流 Agent 框架对比',
                  },
                  usageHint: 'h3',
                },
              },
            },
            {
              id: 'table',
              component: {
                DataTable: {
                  columns: {
                    path: '/fw/columns',
                  },
                  rows: {
                    path: '/fw/rows',
                  },
                  height: 320,
                  filename: {
                    literalString: 'agent-frameworks.csv',
                  },
                },
              },
            },
          ],
        },
      },
    },
    {
      note: '灌数据：换一批框架只重发这条消息，组件树不用动',
      msg: {
        dataModelUpdate: {
          surfaceId: 'surface_fw_compare',
          contents: [
            {
              key: 'fw',
              valueMap: [
                {
                  key: 'columns',
                  valueList: [
                    {
                      valueMap: [
                        {
                          key: 'key',
                          valueString: 'name',
                        },
                        {
                          key: 'title',
                          valueString: '框架',
                        },
                        {
                          key: 'width',
                          valueNumber: 190,
                        },
                      ],
                    },
                    {
                      valueMap: [
                        {
                          key: 'key',
                          valueString: 'kind',
                        },
                        {
                          key: 'title',
                          valueString: '定位',
                        },
                        {
                          key: 'width',
                          valueNumber: 150,
                        },
                      ],
                    },
                    {
                      valueMap: [
                        {
                          key: 'key',
                          valueString: 'lang',
                        },
                        {
                          key: 'title',
                          valueString: '语言',
                        },
                        {
                          key: 'width',
                          valueNumber: 110,
                        },
                      ],
                    },
                    {
                      valueMap: [
                        {
                          key: 'key',
                          valueString: 'highlight',
                        },
                        {
                          key: 'title',
                          valueString: '核心亮点',
                        },
                        {
                          key: 'width',
                          valueNumber: 300,
                        },
                      ],
                    },
                    {
                      valueMap: [
                        {
                          key: 'key',
                          valueString: 'scene',
                        },
                        {
                          key: 'title',
                          valueString: '适用场景',
                        },
                        {
                          key: 'width',
                          valueNumber: 170,
                        },
                      ],
                    },
                  ],
                },
                {
                  key: 'rows',
                  valueList: [
                    {
                      valueMap: [
                        {
                          key: 'key',
                          valueString: 'langgraph',
                        },
                        {
                          key: 'name',
                          valueString: 'LangChain / LangGraph',
                        },
                        {
                          key: 'kind',
                          valueString: '代码框架 · 图编排',
                        },
                        {
                          key: 'lang',
                          valueString: 'Python / JS',
                        },
                        {
                          key: 'highlight',
                          valueString: '生态最全；图状态机、可持久化、人审节点',
                        },
                        {
                          key: 'scene',
                          valueString: '复杂生产级 Agent',
                        },
                      ],
                    },
                    {
                      valueMap: [
                        {
                          key: 'key',
                          valueString: 'openai-agents',
                        },
                        {
                          key: 'name',
                          valueString: 'OpenAI Agents SDK',
                        },
                        {
                          key: 'kind',
                          valueString: '代码框架 · 轻量',
                        },
                        {
                          key: 'lang',
                          valueString: 'Python / JS',
                        },
                        {
                          key: 'highlight',
                          valueString: 'Handoff 移交 + Guardrail + 原生 Tracing',
                        },
                        {
                          key: 'scene',
                          valueString: 'OpenAI 生态快速起步',
                        },
                      ],
                    },
                    {
                      valueMap: [
                        {
                          key: 'key',
                          valueString: 'autogen',
                        },
                        {
                          key: 'name',
                          valueString: 'AutoGen / AG2',
                        },
                        {
                          key: 'kind',
                          valueString: '多智能体对话',
                        },
                        {
                          key: 'lang',
                          valueString: 'Python',
                        },
                        {
                          key: 'highlight',
                          valueString: '群聊式协作、事件驱动、可分布式',
                        },
                        {
                          key: 'scene',
                          valueString: '评审/辩论类研究任务',
                        },
                      ],
                    },
                    {
                      valueMap: [
                        {
                          key: 'key',
                          valueString: 'crewai',
                        },
                        {
                          key: 'name',
                          valueString: 'CrewAI',
                        },
                        {
                          key: 'kind',
                          valueString: '角色协作',
                        },
                        {
                          key: 'lang',
                          valueString: 'Python',
                        },
                        {
                          key: 'highlight',
                          valueString: 'role/goal/backstory 建模，心智负担低',
                        },
                        {
                          key: 'scene',
                          valueString: '内容生产、调研流水线',
                        },
                      ],
                    },
                    {
                      valueMap: [
                        {
                          key: 'key',
                          valueString: 'dify',
                        },
                        {
                          key: 'name',
                          valueString: 'Dify / Coze',
                        },
                        {
                          key: 'kind',
                          valueString: '低代码 LLMOps',
                        },
                        {
                          key: 'lang',
                          valueString: '可视化',
                        },
                        {
                          key: 'highlight',
                          valueString: '画布编排 + 知识库 + 多渠道发布',
                        },
                        {
                          key: 'scene',
                          valueString: '业务团队自助搭建',
                        },
                      ],
                    },
                    {
                      valueMap: [
                        {
                          key: 'key',
                          valueString: 'vercel-ai',
                        },
                        {
                          key: 'name',
                          valueString: 'Vercel AI SDK',
                        },
                        {
                          key: 'kind',
                          valueString: '前端全栈',
                        },
                        {
                          key: 'lang',
                          valueString: 'TypeScript',
                        },
                        {
                          key: 'highlight',
                          valueString: 'useChat 流式 + 生成式 UI + 多模型适配',
                        },
                        {
                          key: 'scene',
                          valueString: 'Web 端 AI 应用',
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
      },
    },
  ],
  stats: {
    frameworks: 6,
    aguiFrames: 15,
    a2uiMessages: 3,
    a2uiComponents: 3,
    legacyBytes: 750,
    aguiBytes: 2357,
    a2uiBytes: 3082,
  },
}

export const LAB_FRAMEWORK_PROTOCOL = flattenLang(FRAMEWORK_PROTOCOL)

/* ---------------------------------------------------------------- 点咖啡下单 · 三种协议形态 */

/**
 * 同一个「点燕麦拿铁」场景，按老形式 / AG-UI / A2UI 三种协议下发的字节。
 * 商品名 / 杯型 / 甜度 / 价格 / 取餐时间全部来自 React 端 orderDraft 数据集。
 */
const ORDER_PROTOCOL = {
  dataset: {
    name: 'orderDraft',
    id: 'D-2048',
    item: '燕麦拿铁',
    price: 38,
    etaMinutes: 12,
  },
  legacy: {
    contentType: 'order',
    title: '下单 · 燕麦拿铁',
    sub: 'D-2048 · 外带（杯套） · 预计 12 分钟取餐',
    payload: {
      id: 'D-2048',
      item: '燕麦拿铁',
      size: '大杯',
      sweetness: '三分糖',
      cup: '外带（杯套）',
      price: 38,
      etaMinutes: 12,
    },
    recommend: [
      '换个杯型',
      '改成少冰',
    ],
  },
  aguiFrames: [
    {
      at: 0,
      event: {
        type: 'RUN_STARTED',
        threadId: 'thr_srv_order',
        runId: 'run_order_1',
      },
    },
    {
      at: 80,
      event: {
        type: 'STEP_STARTED',
        stepName: '识别点单意图',
      },
    },
    {
      at: 170,
      event: {
        type: 'STEP_FINISHED',
        stepName: '识别点单意图',
      },
    },
    {
      at: 250,
      event: {
        type: 'STEP_STARTED',
        stepName: '调用下单服务',
      },
    },
    {
      at: 340,
      event: {
        type: 'STEP_FINISHED',
        stepName: '调用下单服务',
      },
    },
    {
      at: 420,
      event: {
        type: 'STEP_STARTED',
        stepName: '生成订单草稿',
      },
    },
    {
      at: 480,
      event: {
        type: 'TOOL_CALL_START',
        toolCallId: 'call_run_order_1_1',
        toolCallName: 'create_order_draft',
      },
    },
    {
      at: 550,
      event: {
        type: 'TOOL_CALL_ARGS',
        toolCallId: 'call_run_order_1_1',
        delta: '{"item":"燕麦拿铁","size":"',
      },
    },
    {
      at: 640,
      event: {
        type: 'TOOL_CALL_ARGS',
        toolCallId: 'call_run_order_1_1',
        delta: '大杯","sweetness":"三分糖"}',
      },
    },
    {
      at: 700,
      event: {
        type: 'TOOL_CALL_END',
        toolCallId: 'call_run_order_1_1',
      },
    },
    {
      at: 790,
      event: {
        type: 'TOOL_CALL_RESULT',
        toolCallId: 'call_run_order_1_1',
        content: '{"orderId":"D-2048","price":38,"etaMinutes":12}',
      },
    },
    {
      at: 880,
      event: {
        type: 'STEP_FINISHED',
        stepName: '生成订单草稿',
      },
    },
    {
      at: 930,
      event: {
        type: 'STATE_SNAPSHOT',
        snapshot: {
          order: {
            id: 'D-2048',
            item: '燕麦拿铁',
            price: 38,
          },
        },
      },
    },
    {
      at: 970,
      event: {
        type: 'TEXT_MESSAGE_START',
        messageId: 'msg_run_order_1_1',
        role: 'assistant',
      },
    },
    {
      at: 1031,
      event: {
        type: 'TEXT_MESSAGE_CONTENT',
        messageId: 'msg_run_order_1_1',
        delta: '已为你下单：大杯燕麦拿铁，三',
      },
    },
    {
      at: 1092,
      event: {
        type: 'TEXT_MESSAGE_CONTENT',
        messageId: 'msg_run_order_1_1',
        delta: '分糖，外带（杯套）。',
      },
    },
    {
      at: 1162,
      event: {
        type: 'TEXT_MESSAGE_CONTENT',
        messageId: 'msg_run_order_1_1',
        delta: '\n\n',
      },
    },
    {
      at: 1223,
      event: {
        type: 'TEXT_MESSAGE_CONTENT',
        messageId: 'msg_run_order_1_1',
        delta: '¥38 · 12 分钟后可取',
      },
    },
    {
      at: 1276,
      event: {
        type: 'TEXT_MESSAGE_CONTENT',
        messageId: 'msg_run_order_1_1',
        delta: '，请留意取餐提醒。',
      },
    },
    {
      at: 1346,
      event: {
        type: 'TEXT_MESSAGE_END',
        messageId: 'msg_run_order_1_1',
      },
    },
    {
      at: 1486,
      event: {
        type: 'CUSTOM',
        name: 'artifact.render',
        value: {
          id: 'order-receipt',
          kind: 'table',
          title: '下单 · 燕麦拿铁',
          columns: [
            {
              key: 'field',
              title: '项目',
              width: 120,
            },
            {
              key: 'value',
              title: '内容',
              width: 220,
            },
          ],
          rows: [
            {
              field: '订单号',
              value: 'D-2048',
            },
            {
              field: '商品',
              value: '大杯燕麦拿铁',
            },
            {
              field: '甜度',
              value: '三分糖',
            },
            {
              field: '取餐方式',
              value: '外带（杯套）',
            },
            {
              field: '金额',
              value: '¥38',
            },
            {
              field: '预计取餐',
              value: '12 分钟',
            },
          ],
          filename: 'order-receipt.csv',
        },
      },
    },
    {
      at: 1556,
      event: {
        type: 'RUN_FINISHED',
        threadId: 'thr_srv_order',
        runId: 'run_order_1',
      },
    },
  ],
  a2uiMessages: [
    {
      note: '建 surface：表单场景下「能改」比「好看」重要，先把可编辑控件挂出来',
      msg: {
        beginRendering: {
          surfaceId: 'surface_order',
          root: 'root',
        },
      },
    },
    {
      note: '第一批：标题 + 卡片容器 + 商品行（图片 / 名称 / 说明都是绑定，数据到了才出现）',
      msg: {
        surfaceUpdate: {
          surfaceId: 'surface_order',
          components: [
            {
              id: 'root',
              component: {
                Column: {
                  children: {
                    explicitList: [
                      'title',
                      'sub',
                      'divider',
                      'card',
                    ],
                  },
                  gap: 8,
                },
              },
            },
            {
              id: 'title',
              component: {
                Text: {
                  text: {
                    literalString: '下单 · 燕麦拿铁',
                  },
                  usageHint: 'h2',
                },
              },
            },
            {
              id: 'sub',
              component: {
                Text: {
                  text: {
                    literalString: 'D-2048 · 外带（杯套） · 预计 12 分钟取餐',
                  },
                  usageHint: 'caption',
                },
              },
            },
            {
              id: 'divider',
              component: {
                Divider: {},
              },
            },
            {
              id: 'card',
              component: {
                Card: {
                  child: 'form',
                },
              },
            },
            {
              id: 'form',
              component: {
                Column: {
                  children: {
                    explicitList: [
                      'itemRow',
                      'divider2',
                      'nameField',
                      'sizeChoice',
                      'sweetSlider',
                      'noteField',
                      'actions',
                    ],
                  },
                  gap: 12,
                },
              },
            },
            {
              id: 'itemRow',
              component: {
                Row: {
                  children: {
                    explicitList: [
                      'itemInfo',
                    ],
                  },
                  gap: 12,
                  align: 'center',
                },
              },
            },
            {
              id: 'itemInfo',
              component: {
                Column: {
                  children: {
                    explicitList: [
                      'itemName',
                      'itemDesc',
                    ],
                  },
                  gap: 4,
                },
              },
            },
            {
              id: 'itemName',
              component: {
                Text: {
                  text: {
                    path: '/order/item',
                  },
                  usageHint: 'h3',
                },
              },
            },
            {
              id: 'itemDesc',
              component: {
                Text: {
                  text: {
                    path: '/order/desc',
                  },
                  usageHint: 'caption',
                },
              },
            },
            {
              id: 'divider2',
              component: {
                Divider: {},
              },
            },
          ],
        },
      },
    },
    {
      note: '第二批：控件全部用 { path } 绑定 —— 组件不存值，值在 dataModel 里',
      msg: {
        surfaceUpdate: {
          surfaceId: 'surface_order',
          components: [
            {
              id: 'nameField',
              component: {
                TextField: {
                  label: {
                    literalString: '取餐人',
                  },
                  value: {
                    path: '/form/name',
                  },
                  placeholder: {
                    literalString: '怎么称呼你',
                  },
                },
              },
            },
            {
              id: 'sizeChoice',
              component: {
                MultipleChoice: {
                  label: {
                    literalString: '杯型',
                  },
                  selections: {
                    path: '/form/size',
                  },
                  options: [
                    {
                      label: {
                        literalString: '中杯',
                      },
                      value: {
                        literalString: '中杯',
                      },
                    },
                    {
                      label: {
                        literalString: '大杯',
                      },
                      value: {
                        literalString: '大杯',
                      },
                    },
                  ],
                },
              },
            },
            {
              id: 'sweetSlider',
              component: {
                Slider: {
                  label: {
                    literalString: '甜度',
                  },
                  value: {
                    path: '/form/sweetness',
                  },
                  minValue: 0,
                  maxValue: 100,
                  steps: 25,
                },
              },
            },
            {
              id: 'noteField',
              component: {
                TextField: {
                  label: {
                    literalString: '备注',
                  },
                  value: {
                    path: '/form/note',
                  },
                  variant: 'longText',
                  placeholder: {
                    literalString: '例如：去冰、多一份浓缩',
                  },
                },
              },
            },
            {
              id: 'actions',
              component: {
                Row: {
                  children: {
                    explicitList: [
                      'submitBtn',
                      'priceText',
                    ],
                  },
                  gap: 12,
                  justify: 'between',
                  align: 'center',
                },
              },
            },
            {
              id: 'submitBtn',
              component: {
                Button: {
                  label: {
                    literalString: '确认下单',
                  },
                  variant: 'primary',
                  action: {
                    name: 'submit_order',
                    context: [
                      {
                        key: 'size',
                        value: {
                          path: '/form/size',
                        },
                      },
                      {
                        key: 'sweetness',
                        value: {
                          path: '/form/sweetness',
                        },
                      },
                      {
                        key: 'note',
                        value: {
                          path: '/form/note',
                        },
                      },
                    ],
                  },
                },
              },
            },
            {
              id: 'priceText',
              component: {
                Text: {
                  text: {
                    path: '/order/priceText',
                  },
                  usageHint: 'caption',
                },
              },
            },
          ],
        },
      },
    },
    {
      note: '写数据模型：默认值来自用户的偏好，不是写死在组件里的',
      msg: {
        dataModelUpdate: {
          surfaceId: 'surface_order',
          contents: [
            {
              key: 'order',
              valueMap: [
                {
                  key: 'item',
                  valueString: '燕麦拿铁',
                },
                {
                  key: 'desc',
                  valueString: '大杯 · 三分糖 · 现磨热饮，下单后才开始制作',
                },
                {
                  key: 'priceText',
                  valueString: '¥38 · 12 分钟后可取',
                },
              ],
            },
            {
              key: 'form',
              valueMap: [
                {
                  key: 'name',
                  valueString: '凡人',
                },
                {
                  key: 'size',
                  valueString: '大杯',
                },
                {
                  key: 'sweetness',
                  valueNumber: 25,
                },
                {
                  key: 'note',
                  valueString: '',
                },
              ],
            },
          ],
        },
      },
    },
  ],
  stats: {
    aguiFrames: 22,
    a2uiMessages: 4,
    a2uiComponents: 18,
    legacyBytes: 220,
    aguiBytes: 2409,
    a2uiBytes: 3079,
  },
}

export const LAB_ORDER_PROTOCOL = flattenLang(ORDER_PROTOCOL)

/* ---------------------------------------------------------------- AG-UI / A2UI 通用规则 18 条 */

/**
 * 通用规则清单：shared 7 条 + a2ui 6 条 + agui 5 条。
 * 每条带验证方式（静态扫 / 单测 / 真发请求 / 浏览器冒烟 / 流程约定）与演示入口。
 */
const RULES18 = [
  /* ------------------------------------------------ 共用（7 条） */
  {
    id: 'R4',
    group: 'shared',
    hot: true,
    name: { 'zh-CN': '前端零业务', en: 'Zero Business in Frontend' },
    rule: {
      'zh-CN': '前端不新增任何意图判断、关键词、业务数字、回复模板；页面只做渲染与转发。',
      en: 'The frontend adds no intent matching, keywords, business numbers or reply templates; it only renders and forwards.',
    },
    verify: { 'zh-CN': '静态扫 5 类业务特征（关键词表 / 模板 / 业务函数 / 单位 / 数字）', en: 'Static scan of 5 business-pattern classes' },
    verifyKind: 'static',
    entry: { type: 'lab', key: 'protocol' },
  },
  {
    id: 'R5',
    group: 'shared',
    name: { 'zh-CN': '一轮一界面单元', en: 'One Surface / Run per Turn' },
    rule: {
      'zh-CN': '每次提问只建一个 surface / 一个 run，按轮次隔离，历史轮次不被当轮消息污染。',
      en: 'Each question creates exactly one surface / run, isolated per turn; history is never polluted by the current turn.',
    },
    verify: { 'zh-CN': '浏览器冒烟：切回历史界面看不到新数据', en: 'Browser smoke: history stays clean when switching back' },
    verifyKind: 'browser',
    entry: { type: 'page', key: 'a2ui' },
  },
  {
    id: 'R6',
    group: 'shared',
    hot: true,
    name: { 'zh-CN': '标识符只来自后端', en: 'Ids Come from the Server' },
    rule: {
      'zh-CN': 'threadId / runId / surfaceId 全部由后端下发：前端不写死、不自造；带来的 id 由服务端校验或换新。',
      en: 'threadId / runId / surfaceId are all server-issued: the frontend never hardcodes or invents them; client-sent ids are validated or replaced.',
    },
    verify: { 'zh-CN': '静态扫字面量与自造前缀（thr_* 仅限兜底占位）', en: 'Static scan of id literals and invented prefixes' },
    verifyKind: 'static',
    entry: { type: 'page', key: 'agui' },
  },
  {
    id: 'R6-1',
    group: 'shared',
    name: { 'zh-CN': '归属域前后端对齐', en: 'Scope Ownership Aligned' },
    rule: {
      'zh-CN': '本地存储键带 scope，服务端复用会话时校验 session.scope，agui 与 a2ui 的会话互不串。',
      en: 'Local storage keys carry the scope; the server validates session.scope on reuse so agui and a2ui sessions never mix.',
    },
    verify: { 'zh-CN': '单测：跨 scope 复用必须换新 threadId', en: 'Unit test: cross-scope reuse must mint a new threadId' },
    verifyKind: 'unit',
    entry: { type: 'page', key: 'a2ui' },
  },
  {
    id: 'PURE-REDUCER',
    group: 'shared',
    name: { 'zh-CN': '归约器是纯函数', en: 'Reducers Are Pure' },
    rule: {
      'zh-CN': '事件 / 消息归约器必须是纯函数：无 IO、无 Date.now、无模块级可变变量，零依赖单测可直接跑。',
      en: 'Event / message reducers must be pure: no IO, no Date.now, no module-level mutables; runnable in zero-dependency unit tests.',
    },
    verify: { 'zh-CN': '单测：node 直接 import 归约器跑全量用例', en: 'Unit test: reducers imported directly by node' },
    verifyKind: 'unit',
    entry: { type: 'demo', key: 'toolcall' },
  },
  {
    id: 'CONTRACT-FIRST',
    group: 'shared',
    name: { 'zh-CN': '契约先行', en: 'Contract First' },
    rule: {
      'zh-CN': '新增字段先在 shared/ 定契约，再改后端产出，最后改前端归约；顺序反了必然两边对不上。',
      en: 'Define the contract in shared/ first, then the backend output, then the frontend reducer — reversing the order guarantees a mismatch.',
    },
    verify: { 'zh-CN': '流程约定：改契约必同步注释、文档与守卫三处', en: 'Process rule: contract changes update code comments, docs and guards together' },
    verifyKind: 'process',
    entry: { type: 'doc' },
  },
  {
    id: 'B2',
    group: 'shared',
    hot: true,
    name: { 'zh-CN': '先用现有原语拼', en: 'Compose Primitives First' },
    rule: {
      'zh-CN': '动手改前端前先问一句：这能用现有原语拼出来吗？能就只改后端 JSON，前端不发版。',
      en: 'Before touching the frontend ask: can this be composed from existing primitives? If yes, ship backend JSON only — no frontend release.',
    },
    verify: { 'zh-CN': '发版判据：协议对照页签的三栏代码量对比', en: 'Release criterion: 3-column code comparison in Protocol tab' },
    verifyKind: 'process',
    entry: { type: 'lab', key: 'protocol' },
  },

  /* ------------------------------------------------ A2UI（6 条） */
  {
    id: 'A1',
    group: 'a2ui',
    name: { 'zh-CN': '消息固定时序', en: 'Fixed Message Order' },
    rule: {
      'zh-CN': '三种消息的固定时序：beginRendering（建界面）→ surfaceUpdate（骨架）→ dataModelUpdate（数据）。',
      en: 'Fixed order: beginRendering (surface) → surfaceUpdate (skeleton) → dataModelUpdate (data).',
    },
    verify: { 'zh-CN': '真发一次 POST，断言消息顺序与 surfaceId 重绑', en: 'One real POST asserting order and surfaceId rebinding' },
    verifyKind: 'live',
    entry: { type: 'page', key: 'a2ui' },
  },
  {
    id: 'A2',
    group: 'a2ui',
    name: { 'zh-CN': '结构与文案分离', en: 'Structure vs Copy' },
    rule: {
      'zh-CN': '结构消息（surfaceUpdate）不写业务文案，文案一律走 dataModelUpdate 的 {path} 绑定。',
      en: 'Structural messages carry no copy; all text goes through dataModelUpdate via {path} bindings.',
    },
    verify: { 'zh-CN': '守卫：骨架组件树里不允许出现文案字面量', en: 'Guard: no copy literals inside the component skeleton' },
    verifyKind: 'static',
    entry: { type: 'lab', key: 'protocol' },
  },
  {
    id: 'A5',
    group: 'a2ui',
    name: { 'zh-CN': '新组件三处同步', en: 'New Component, Three Places' },
    rule: {
      'zh-CN': '新增组件类型必须同时改组件白名单 + 前端映射表 + 后端骨架样例，三处缺一不可。',
      en: 'A new component type updates the whitelist, the frontend mapping and the backend skeleton sample — all three, no exceptions.',
    },
    verify: { 'zh-CN': '守卫：白名单 / 映射 / 骨架三份清单交叉比对', en: 'Guard: cross-check whitelist, mapping and skeleton lists' },
    verifyKind: 'static',
    entry: { type: 'page', key: 'a2ui' },
  },
  {
    id: 'A7',
    group: 'a2ui',
    name: { 'zh-CN': '表单必须写回', en: 'Forms Write Back' },
    rule: {
      'zh-CN': '表单控件改动必须写回 dataModel（覆盖表按轮次隔离），否则后端拿到的永远是旧值。',
      en: 'Every form edit must write back to the dataModel (overlay isolated per turn) or the server only ever sees stale values.',
    },
    verify: { 'zh-CN': '浏览器冒烟：输入后点提交，服务端读到新值', en: 'Browser smoke: submit after typing and the server reads the new value' },
    verifyKind: 'browser',
    entry: { type: 'page', key: 'a2ui' },
  },
  {
    id: 'A8',
    group: 'a2ui',
    name: { 'zh-CN': '动作只回传名字', en: 'Actions Return Names Only' },
    rule: {
      'zh-CN': '按钮动作只回传 name + 有限上下文（caseId / decision），不回传整棵组件树。',
      en: 'Button actions return only a name plus bounded context (caseId / decision) — never the whole component tree.',
    },
    verify: { 'zh-CN': '守卫：回传请求体里不允许出现 components 字段', en: 'Guard: no components field in action payloads' },
    verifyKind: 'static',
    entry: { type: 'page', key: 'a2ui' },
  },
  {
    id: 'B3',
    group: 'a2ui',
    name: { 'zh-CN': '原语三处同步', en: 'Primitive Triple Sync' },
    rule: {
      'zh-CN': '加新原语时 catalog 登记 / switch 渲染分支 / props 白名单三处同步，且必须过守卫。',
      en: 'Adding a primitive syncs catalog registration, the render switch and the props whitelist, and must pass the guards.',
    },
    verify: { 'zh-CN': '守卫：原语图谱逐项比对三处登记', en: 'Guard: primitive gallery compares all three registries' },
    verifyKind: 'static',
    entry: { type: 'page', key: 'a2ui' },
  },

  /* ------------------------------------------------ AG-UI（5 条） */
  {
    id: 'G2',
    group: 'agui',
    name: { 'zh-CN': '帧表只追加', en: 'Frames Append-Only' },
    rule: {
      'zh-CN': 'frames 只 append，不重排、不截断；回放游标永远向前。',
      en: 'Frames are append-only: no reordering, no truncation; the playback cursor only moves forward.',
    },
    verify: { 'zh-CN': '单测：乱序 / 重复帧下归约结果不变', en: 'Unit test: reducers stable under out-of-order frames' },
    verifyKind: 'unit',
    entry: { type: 'demo', key: 'stream' },
  },
  {
    id: 'G4',
    group: 'agui',
    name: { 'zh-CN': '按 id 归并', en: 'Merge by Id' },
    rule: {
      'zh-CN': '按 messageId / toolCallId 归并增量，不假设事件连续到达。',
      en: 'Merge deltas by messageId / toolCallId; never assume events arrive contiguously.',
    },
    verify: { 'zh-CN': '单测：交错 toolCall 增量归并出完整参数', en: 'Unit test: interleaved toolCall deltas merge into full args' },
    verifyKind: 'unit',
    entry: { type: 'demo', key: 'toolcall' },
  },
  {
    id: 'G5',
    group: 'agui',
    name: { 'zh-CN': '未知事件不抛错', en: 'Unknown Events Never Throw' },
    rule: {
      'zh-CN': '未知事件类型走 default 分支计数，不抛错、不白屏 —— 后端先行新增事件时前端不崩。',
      en: 'Unknown event types hit the default branch and are counted, never thrown — new backend events must not crash the page.',
    },
    verify: { 'zh-CN': '单测：伪造未知 type，归约器正常返回计数', en: 'Unit test: fabricated type returns a count instead of throwing' },
    verifyKind: 'unit',
    entry: { type: 'demo', key: 'erriso' },
  },
  {
    id: 'G7',
    group: 'agui',
    name: { 'zh-CN': 'CUSTOM 先定义', en: 'Define CUSTOM Names First' },
    rule: {
      'zh-CN': '新增 CUSTOM 事件必须先在文档定义名字（如 artifact.render），前后端共用同一个词汇表。',
      en: 'New CUSTOM events must be named in the docs first (e.g. artifact.render); both sides share one vocabulary.',
    },
    verify: { 'zh-CN': '流程约定：文档词汇表 → 后端产出 → 前端消费', en: 'Process rule: doc vocabulary → backend output → frontend consumption' },
    verifyKind: 'process',
    entry: { type: 'page', key: 'agui' },
  },
  {
    id: 'G8',
    group: 'agui',
    name: { 'zh-CN': '续跑带 offset', en: 'Resume with Offset' },
    rule: {
      'zh-CN': '续跑请求必须带 offset = 最后已播帧的 at，服务端从断点补帧，不重发已播内容。',
      en: 'Resume requests carry offset = the last played frame\'s at; the server appends from that point without replaying.',
    },
    verify: { 'zh-CN': '真发两次 POST：resume 返回帧的 at 全部大于 offset', en: 'Two real POSTs: every resumed frame\'s at exceeds the offset' },
    verifyKind: 'live',
    entry: { type: 'page', key: 'agui' },
  },
]

export const LAB_RULES18 = flattenLang(RULES18)

/* ---------------------------------------------------------------- 回答规则 */

/**
 * 问题 → 回答规则表。pattern 是可序列化的正则字符串，
 * 页面用通用匹配器 new RegExp(pattern, flags) 执行，规则里不含业务判断函数。
 */

/** 业务案例规则：由 AGUI/A2UI 全量案例派生，与数据集同源（先于知识域规则，避免「咖啡」落到知识速览） */
const CASE_RULES = [
  {
    id: 'case-revenue',
    pattern: '营收|收入|渠道|销售|业绩|流水|gmv|卖得|营业额',
    flags: 'i',
    answer: {
      contentType: 'table',
      title: '渠道营收 · 合计 41.2 万元（环比 +3.5%）',
      payload: [
        {
          维度: '小程序',
          本月: 21.4,
          上月: 19.2,
          环比: '+11.5%',
        },
        {
          维度: '门店',
          本月: 12.8,
          上月: 12.9,
          环比: '-0.8%',
        },
        {
          维度: '外卖',
          本月: 5.6,
          上月: 6.4,
          环比: '-12.5%',
        },
        {
          维度: '企业团购',
          本月: 1.4,
          上月: 1.3,
          环比: '+7.7%',
        },
      ],
      recommend: [
        '看看新增用户趋势',
        '帮我点一杯咖啡',
        '看下退款数据',
      ],
      steps: [
        {
          label: '识别业务意图',
          ms: 110,
        },
        {
          label: '检索业务数据集',
          ms: 240,
        },
        {
          label: '组织结构化回答',
          ms: 90,
        },
      ],
      source: 'revenue',
    },
  },
  {
    id: 'case-trend',
    pattern: '趋势|增长|新增|留存|曲线|走势|日活|dau|拉新',
    flags: 'i',
    answer: {
      contentType: 'echart',
      title: '新增用户趋势 · 合计 2818 人',
      payload: [
        [
          '11-04',
          312,
        ],
        [
          '11-05',
          348,
        ],
        [
          '11-06',
          401,
        ],
        [
          '11-07',
          388,
        ],
        [
          '11-08',
          452,
        ],
        [
          '11-09',
          486,
        ],
        [
          '11-10',
          431,
        ],
      ],
      recommend: [
        '看下渠道营收',
        '把本周数据整理成周报',
      ],
      steps: [
        {
          label: '识别业务意图',
          ms: 110,
        },
        {
          label: '检索业务数据集',
          ms: 240,
        },
        {
          label: '组织结构化回答',
          ms: 90,
        },
      ],
      source: 'newUsers',
    },
  },
  {
    id: 'case-order',
    pattern: '咖啡|点餐|点单|下单|拿铁|美式|来一杯|订一杯|外卖',
    flags: 'i',
    answer: {
      contentType: 'table',
      title: '下单 · 燕麦拿铁',
      payload: [
        {
          项目: '订单号',
          内容: 'D-2048',
        },
        {
          项目: '商品',
          内容: '大杯燕麦拿铁',
        },
        {
          项目: '甜度',
          内容: '三分糖',
        },
        {
          项目: '杯型',
          内容: '外带（杯套）',
        },
        {
          项目: '金额',
          内容: '¥38',
        },
        {
          项目: '预计取餐',
          内容: '12 分钟',
        },
      ],
      recommend: [
        '看下渠道营收',
        '看看新增用户趋势',
        '对比主流 Agent 框架',
      ],
      steps: [
        {
          label: '识别业务意图',
          ms: 110,
        },
        {
          label: '检索业务数据集',
          ms: 240,
        },
        {
          label: '组织结构化回答',
          ms: 90,
        },
      ],
      source: 'orderDraft',
    },
  },
  {
    id: 'case-refund',
    pattern: '退款率|退款口径|售后指标|退款分析|退款数据|退款',
    flags: 'i',
    answer: {
      contentType: 'echart',
      title: '售后退款 · 合计 171 笔 · 当前退款率 3.2%（目标 2.5%）',
      payload: [
        [
          '小程序',
          86,
          71,
        ],
        [
          '门店',
          41,
          45,
        ],
        [
          '外卖',
          32,
          28,
        ],
        [
          '企业团购',
          12,
          10,
        ],
      ],
      recommend: [
        '看下发布检查结果',
        '看下渠道营收',
      ],
      steps: [
        {
          label: '识别业务意图',
          ms: 110,
        },
        {
          label: '检索业务数据集',
          ms: 240,
        },
        {
          label: '组织结构化回答',
          ms: 90,
        },
      ],
      source: 'refunds',
    },
  },
  {
    id: 'case-release',
    pattern: '发布检查|回归结果|上线检查|发布通过率|灰度结论|发布',
    flags: 'i',
    answer: {
      contentType: 'table',
      title: '发布检查 · RD-2210 · 通过 246/248（覆盖率 96.4%）',
      payload: [
        {
          维度: '单元',
          本次: 3.2,
          上次: 3,
          环比: '+6.7%',
        },
        {
          维度: '集成',
          本次: 7.8,
          上次: 8.1,
          环比: '-3.7%',
        },
        {
          维度: 'E2E',
          本次: 12.4,
          上次: 11.9,
          环比: '+4.2%',
        },
        {
          维度: '性能',
          本次: 9.1,
          上次: 14.2,
          环比: '-35.9%',
        },
        {
          维度: '安全',
          本次: 4.6,
          上次: 4.4,
          环比: '+4.5%',
        },
      ],
      recommend: [
        '看下退款数据',
        '帮我点一杯咖啡',
      ],
      steps: [
        {
          label: '识别业务意图',
          ms: 110,
        },
        {
          label: '检索业务数据集',
          ms: 240,
        },
        {
          label: '组织结构化回答',
          ms: 90,
        },
      ],
      source: 'release',
    },
  },
  {
    id: 'case-report',
    pattern: '周报|月报|总结|汇报|复盘|写一份',
    flags: 'i',
    answer: {
      title: '本周经营周报（草稿）',
      payload: '### 本周经营周报（2026-W45）\n\n| 指标 | 本周 | 说明 |\n| --- | --- | --- |\n| 营收 | 41.2 万元 | 环比 +3.5% |\n| 新增用户 | 2818 人 | 峰值 486 |\n| 风险项 | 外卖渠道 | 环比 -12.5% |\n\n> 数据来自渠道营收与新增用户两份数据集，图表与表格同源。',
      recommend: [
        '看下渠道营收',
        '看看新增用户趋势',
        '看下发布检查结果',
      ],
      steps: [
        {
          label: '识别业务意图',
          ms: 110,
        },
        {
          label: '检索业务数据集',
          ms: 240,
        },
        {
          label: '组织结构化回答',
          ms: 90,
        },
      ],
      source: 'revenue+newUsers',
    },
  },
  {
    id: 'case-faq',
    pattern: 'ag-ui|a2ui|agui|声明式界面|事件协议',
    flags: 'i',
    answer: {
      title: 'AG-UI 与 A2UI 的分工',
      payload: '### 一句话区别\n\n**AG-UI 管「过程」，A2UI 管「界面」。**\n\n| 维度 | AG-UI | A2UI |\n| --- | --- | --- |\n| 传什么 | 事件（发生了什么） | 结构（长什么样） |\n| 单位 | 一条事件 | 一条消息 |\n| 前端职责 | 归约成状态 | 白名单渲染 |\n| 典型场景 | 对话 / 工具 / 人工确认 | 表单 / 看板 / 图文 |\n\n两者不冲突：AG-UI 推进度与产物，A2UI 拼界面，渲染器可共用一套。',
      recommend: [
        '讲讲 MCP 协议',
        '对比主流 Agent 框架',
      ],
      steps: [
        {
          label: '识别业务意图',
          ms: 110,
        },
        {
          label: '检索业务数据集',
          ms: 240,
        },
        {
          label: '组织结构化回答',
          ms: 90,
        },
      ],
      source: 'protocol-faq',
    },
  },
  {
    id: 'case-schedule',
    pattern: '排班|值班|补班|周末值班|谁值班',
    flags: 'i',
    answer: {
      contentType: 'table',
      title: '周末值班 · 11-14 ~ 11-15 · 2 个待补班',
      payload: [
        {
          班次: '11-14 白班',
          团队: '支付组',
          负责人: '李维',
          缺口: 0,
        },
        {
          班次: '11-14 夜班',
          团队: '支付组',
          负责人: '待补',
          缺口: 1,
        },
        {
          班次: '11-15 白班',
          团队: '交易组',
          负责人: '王琳',
          缺口: 0,
        },
        {
          班次: '11-15 夜班',
          团队: '交易组',
          负责人: '待补',
          缺口: 1,
        },
      ],
      recommend: [
        '看下风控预警',
        '看下发布检查结果',
      ],
      steps: [
        {
          label: '识别业务意图',
          ms: 110,
        },
        {
          label: '检索业务数据集',
          ms: 240,
        },
        {
          label: '组织结构化回答',
          ms: 90,
        },
      ],
      source: 'schedule',
    },
  },
  {
    id: 'case-risk',
    pattern: '风控|预警|风险处置|拦截率|异常下单',
    flags: 'i',
    answer: {
      contentType: 'table',
      title: '风控预警 · 拦截率 98.6% · 待处置 3 条',
      payload: [
        {
          规则: '同设备多账号下单',
          命中: 42,
          等级: '高',
          建议: '立即拦截并复核',
        },
        {
          规则: '异地短时大额支付',
          命中: 18,
          等级: '高',
          建议: '转人工复核',
        },
        {
          规则: '优惠券异常叠加',
          命中: 7,
          等级: '中',
          建议: '观察 1 小时',
        },
        {
          规则: '新客首单高频退款',
          命中: 3,
          等级: '低',
          建议: '仅记录',
        },
      ],
      recommend: [
        '看下退款数据',
        '看下值班排班',
      ],
      steps: [
        {
          label: '识别业务意图',
          ms: 110,
        },
        {
          label: '检索业务数据集',
          ms: 240,
        },
        {
          label: '组织结构化回答',
          ms: 90,
        },
      ],
      source: 'risk',
    },
  },
]

/** 框架对比表格行（中文列名），供框架对比卡片渲染 */
const FRAMEWORK_ROWS = [
  {
    框架: 'LangChain / LangGraph',
    定位: '代码框架 · 图编排',
    语言: 'Python / JS',
    核心亮点: '生态最全；图状态机、可持久化、人审节点',
    适用场景: '复杂生产级 Agent',
  },
  {
    框架: 'OpenAI Agents SDK',
    定位: '代码框架 · 轻量',
    语言: 'Python / JS',
    核心亮点: 'Handoff 移交 + Guardrail + 原生 Tracing',
    适用场景: 'OpenAI 生态快速起步',
  },
  {
    框架: 'AutoGen / AG2',
    定位: '多智能体对话',
    语言: 'Python',
    核心亮点: '群聊式协作、事件驱动、可分布式',
    适用场景: '评审/辩论类研究任务',
  },
  {
    框架: 'CrewAI',
    定位: '角色协作',
    语言: 'Python',
    核心亮点: 'role/goal/backstory 建模，心智负担低',
    适用场景: '内容生产、调研流水线',
  },
  {
    框架: 'Dify / Coze',
    定位: '低代码 LLMOps',
    语言: '可视化',
    核心亮点: '画布编排 + 知识库 + 多渠道发布',
    适用场景: '业务团队自助搭建',
  },
  {
    框架: 'Vercel AI SDK',
    定位: '前端全栈',
    语言: 'TypeScript',
    核心亮点: 'useChat 流式 + 生成式 UI + 多模型适配',
    适用场景: 'Web 端 AI 应用',
  },
]

const OVERVIEW = `### AI Agent 知识速览

**Agent = 模型 + 工具 + 循环**。当前主流技术栈分四层：

| 层 | 关键词 |
| --- | --- |
| 前端 | 流式渲染 · 工具卡片 · 思考链 · MCP 客户端 |
| 后端 | ReAct 循环 · Function Calling · RAG · 记忆 · 多智能体 |
| 协议 | MCP（Agent↔工具）· A2A（Agent↔Agent）· JSON Schema |
| 框架 | LangGraph · OpenAI Agents SDK · AutoGen · CrewAI · Dify · Vercel AI SDK |

> 试试问我：**对比主流 Agent 框架** / **讲讲 MCP 协议** / **RAG 是怎么工作的** / **怎么写 ReAct 提示词**，或直接问「**来一杯咖啡**」下一单。
`
const MCP_ANSWER = `### MCP（Model Context Protocol）

Anthropic 开源的 **「AI 界 USB-C」**——把「模型 ↔ 工具/数据」的接法标准化。

- **三原语**：Tools（可调用函数）、Resources（可读数据）、Prompts（提示模板）
- **三角色**：Host（宿主应用）— Client（连接管理）— Server（能力提供方）
- **传输**：本地 stdio / 远程 Streamable HTTP，鉴权 OAuth 2.1
- **现状**：主流 IDE 与桌面应用已内置，工具市场按 MCP server 分发，是当前事实标准

> 与 A2A 的分工：**MCP 解决 Agent ↔ 工具，A2A 解决 Agent ↔ Agent**。
`
const RAG_ANSWER = `### RAG 检索增强生成

**链路**：切片 → embedding 入库（Milvus / pgvector / Qdrant）→ 检索 top-k → rerank → 拼上下文生成。

1. **切片**：按语义边界切 300~800 token，保留重叠
2. **召回**：向量检索 + 关键词（BM25）多路召回再融合
3. **重排**：cross-encoder rerank 压缩到最相关的几段
4. **引用**：回答标注来源片段 [n]，企业刚需 + 幻觉治理

> 进阶方向：GraphRAG（知识图谱）、HyDE（假设文档检索）。
`
const REACT_ANSWER = `### ReAct 循环

**Reason + Act 交替**的 Agent 主循环，所有框架的内核：

\`\`\`text
while (true) {
  推理 → 决定「直接回答」还是「调用工具」
  调用工具 → 拿到结果回填上下文
  if (不再需要工具) break
}
\`\`\`

工程要点：**最大迭代数**、**工具超时**、**失败重试**、**整体预算控制**。
现代实现已不解析文本式 ReAct，而是用原生 function calling 多轮。
`
const PROMPT_ANSWER = `### ReAct 提示词模板（可直接复制）

\`\`\`text
你是一个严谨的任务执行 Agent。对每个目标，交替输出：
Thought: 当前已知什么、还缺什么、下一步为什么这样做
Action: 要调用的工具名与 JSON 参数
（工具结果由系统回填为 Observation）
当 Thought 判断信息足够时，输出 Final Answer 并给出依据。
约束：一次只调用一个工具；参数必须符合工具 schema；不确定时先取证再回答。
\`\`\`

> 右侧「提示词模板」页签还有工具调用 / RAG 引用 / 多智能体 / 结构化输出四套模板，一键复制。
`
const TOOL_ANSWER = `### Function Calling / Tool Use

1. 请求里带 **tools 数组**（JSON Schema：name / description / parameters）
2. 模型不回文本，而是返回 **tool_calls**（结构化参数）
3. 后端执行工具 → 结果作为 \`role: "tool"\` 消息回填 → 模型继续推理

**防幻觉三件套**：description 写具体、参数加枚举与 required、开严格模式（strict）。
OpenAI / Anthropic / Gemini 协议同构，网关层一次适配多端复用。
`

const ANSWER_RULES = [
  /* 业务案例 → 知识域 → overview 兜底，避免「咖啡」落到知识速览 */
  ...CASE_RULES,
    /* AGUI/A2UI 全量业务案例：从 datasets 真源派生，随目录下发。
       顺序：业务案例 → 知识域 → overview 兜底，避免「咖啡」落到知识速览。 */
    {
      id: 'frameworks',
      pattern: '框架|对比|选型|framework|langchain|langgraph|crewai|autogen|dify|coze|vercel',
      flags: 'i',
      answer: {
        contentType: 'table',
        title: '主流 Agent 框架对比',
        payload: FRAMEWORK_ROWS,
        recommend: ['讲讲 MCP 协议', 'RAG 是怎么工作的', '怎么写 ReAct 提示词'],
      },
    },
    {
      id: 'mcp',
      pattern: 'mcp|a2a|协议|protocol',
      flags: 'i',
      answer: { payload: MCP_ANSWER, recommend: ['对比主流 Agent 框架', 'Function Calling 怎么用', 'RAG 是怎么工作的'] },
    },
    {
      id: 'rag',
      pattern: 'rag|检索|向量|embedding|知识库',
      flags: 'i',
      answer: { payload: RAG_ANSWER, recommend: ['对比主流 Agent 框架', '讲讲 MCP 协议', '生成一个 ReAct 模板'] },
    },
    {
      id: 'react',
      pattern: 'react|循环|推理|主循环',
      flags: 'i',
      answer: { payload: REACT_ANSWER, recommend: ['对比主流 Agent 框架', 'Function Calling 怎么用', '讲讲 MCP 协议'] },
    },
    {
      id: 'prompt',
      pattern: '提示词|模板|prompt',
      flags: 'i',
      answer: { payload: PROMPT_ANSWER, recommend: ['RAG 引用约束怎么写', '多智能体角色怎么分', '对比主流 Agent 框架'] },
    },
    {
      id: 'tool',
      pattern: '工具|调用|function|tool',
      flags: 'i',
      answer: { payload: TOOL_ANSWER, recommend: ['对比主流 Agent 框架', '怎么写 ReAct 提示词', '讲讲 MCP 协议'] },
    },
    {
      id: 'overview',
      pattern: '.*',
      flags: '',
      answer: {
        payload: OVERVIEW,
        recommend: ['对比主流 Agent 框架', '讲讲 MCP 协议', 'RAG 是怎么工作的', '怎么写 ReAct 提示词'],
      },
    },
]

export const LAB_ANSWER_RULES = flattenLang(ANSWER_RULES)

/* ---------------------------------------------------------------- 思考步骤 */

/** Agent 主题的思考步骤（steps 帧，供 ThinkingStrip 展开回看） */
const ANSWER_STEPS = [
  { label: '解析意图 · 匹配知识域', ms: 120 },
  { label: '检索 Agent 知识库', ms: 260 },
  { label: '组织结构化回答', ms: 90 },
]

export const LAB_ANSWER_STEPS = flattenLang(ANSWER_STEPS)

/* ---------------------------------------------------------------- 业务案例快捷入口 */

/**
 * 推荐追问 chip 清单。与回答规则同源：question 就是能命中对应 case-* 规则的例句，
 * label 是界面展示文案；页面只读这份清单渲染可点击 chip。
 */
const CASE_ENTRIES = [
  { id: 'case-revenue', question: '看看渠道营收', label: '渠道营收' },
  { id: 'case-trend', question: '看看新增趋势', label: '新增趋势' },
  { id: 'case-order', question: '来一杯咖啡', label: '点杯咖啡' },
  { id: 'case-refund', question: '看下退款数据', label: '售后退款' },
  { id: 'case-release', question: '看下发布检查', label: '发布检查' },
  { id: 'case-report', question: '写一份周报', label: '经营周报' },
  { id: 'case-schedule', question: '周末谁值班', label: '值班排班' },
  { id: 'case-risk', question: '看下风控预警', label: '风控预警' },
]

export const LAB_CASE_ENTRIES = flattenLang(CASE_ENTRIES)
