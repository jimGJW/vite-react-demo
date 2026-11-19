/**
 * AgentScopeDemo 页面内容（演示用中文直给，不做 i18n）。
 * 后续可接后端接口 /api/agent-scope/catalog 下发，前端只负责渲染。
 */

export const MODULE_ORDER = [
  'intro',
  'tech',
  'docs',
  'knowledge',
  'faq',
  'deploy',
]

export const MODULE_LABELS = {
  intro: '引入',
  tech: '使用技术',
  docs: '文档',
  knowledge: '知识点',
  faq: '注意点·常见问题',
  deploy: '部署方式',
}

export const agentScopeCatalog = {
  intro: {
    title: '引入：如何把 AgentScope 接入本项目',
    desc: 'AgentScope 是阿里通义开源的 Python 多智能体开发框架（v2），后端跑 FastAPI Agent Service，前端 Vite + React 只通过 HTTP/SSE 接口交互。两边物理分离，前端不碰任何 Python 代码。',
    sections: [
      {
        title: '核心定位',
        type: 'text',
        content: 'AgentScope 侧重「看得见、看得懂、信得过」的 Agent：ReAct 推理循环、结构化输出、可中断恢复、工具调用（Python 函数 / MCP / Skills）、上下文压缩、中间件（RAG / 记忆 / TTS）、多智能体流水线与团队流水线、A2A 协议。适合构建生产级多智能体系统。',
      },
      {
        title: '与 HaenessAgent / ReActAgent 的定位差异',
        type: 'table',
        columnOrder: ['框架', '定位', '适合场景', '核心循环', '后端语言', '通信方式'],
        content: [
          {
            框架: 'AgentScope',
            定位: '生产级多智能体，ReAct 循环 + 工具沙箱 + A2A',
            适合场景: '企业级多智能体系统、复杂推理任务',
            核心循环: 'ReAct 循环 + 结构化输出',
            后端语言: 'Python (FastAPI)',
            通信方式: 'HTTP / SSE / WebSocket',
          },
          {
            框架: 'HaenessAgent',
            定位: '轻量多智能体，插件式工具 + 轻量编排',
            适合场景: '中小型业务快速接入、中文优先场景',
            核心循环: '轻量推理循环',
            后端语言: 'Python',
            通信方式: 'HTTP / SSE',
          },
          {
            框架: 'ReActAgent',
            定位: 'ReAct（推理+行动）单智能体模式',
            适合场景: '需要工具调用与多步推理的单智能体',
            核心循环: '思考 → 行动 → 观察',
            后端语言: 'Python / Node.js 等',
            通信方式: 'HTTP / SSE',
          },
        ],
      },
      {
        title: '环境要求',
        type: 'list',
        content: [
          'Python 3.11+（推荐 uv 管理环境）',
          'Node 22.12.0+（本项目 Vite 8 工程）',
          'LLM Provider API Key（OpenAI / DashScope / DeepSeek / Ollama 等任选其一）',
        ],
      },
      {
        title: '快速验证（后端）',
        type: 'code',
        content: `uv pip install agentscope fastapi uvicorn\n# 或 pip install agentscope\n\npython -c "import agentscope; print(agentscope.__version__)"`,
      },
      {
        title: '前端对接端点',
        type: 'list',
        content: [
          `GET  /api/agent-scope/catalog —— 下发内容目录（引入 / 技术 / 文档 / 知识点 / FAQ / 部署）`,
          `POST /api/agent-scope/session —— 申请会话（threadId / surfaceId 由后端下发）`,
          `POST /api/agent-scope/run —— 提问，返回流式或结构化回答（SSE / JSON）`,
        ],
      },
    ],
  },
  tech: {
    title: '使用技术：栈与关键 API',
    desc: '前后端分离后，各自技术栈及 AgentScope 中前端需重点了解的 API。',
    sections: [
      {
        title: '技术栈对照表',
        type: 'table',
        columnOrder: ['层', '技术', '说明'],
        content: [
          { 层: '后端（AgentScope 服务）', 技术: 'Python 3.11 + FastAPI + uvicorn', 说明: 'Agent Service 层，管理会话、持久化、消息总线、工具沙箱' },
          { 层: '前端（本项目）', 技术: 'React 19 + Vite 8 + antd 5 + react-router 7', 说明: 'Vite 按需加载页面，只通过 fetch/SSE 调后端接口' },
          { 层: '通信', 技术: 'HTTP + SSE（Server-Sent Events）', 说明: '流式返回 Agent 推理过程与工具调用日志' },
          { 层: '数据', 技术: 'SQL / Redis（持久化与缓存）', 说明: 'AgentScope Service 内置存储抽象' },
        ],
      },
      {
        title: '前端需重点了解的 AgentScope 概念',
        type: 'list',
        content: [
          'Agent：基础构建块，围绕 ReAct（推理 → 行动 → 观察）循环运行',
          'Toolkit / Tool：管理 Agent 可调用的工具，支持 Python 函数、MCP Server、Skills',
          'Middleware：挂钩机制，做上下文压缩、记忆、TTS 等切面能力',
          'Session / Thread：会话与消息线程，多用户多会话隔离',
          'Message / ContentBlock：统一消息格式，支持文本、工具调用、多模态块',
          'A2A：Agent 之间的互操作协议（Agent-to-Agent）',
        ],
      },
      {
        title: '前端调用示例（伪代码）',
        type: 'code',
        content: `const res = await fetch('/api/agent-scope/run', {\n  method: 'POST',\n  headers: { 'Content-Type': 'application/json' },\n  body: JSON.stringify({ input: '帮我分析这份日志', scope: 'agent-scope' }),\n})\nconst reader = res.body.getReader() // SSE 流式读取，边收边渲染`,
      },
    ],
  },
  docs: {
    title: '文档：官方与本项目接入文档导航',
    desc: '官方文档与本项目内已归档的 AG-UI/A2UI 分层文档，可作为 AgentScope 接入的参考。',
    sections: [
      {
        title: '官方文档',
        type: 'list',
        content: [
          'AgentScope GitHub：https://github.com/agentscope-ai/agentscope（Apache-2.0）',
          'Getting Started & Installation：Python 环境搭建与第一个 Agent 示例',
          'SDK Layer：Agent 类、ReAct 循环、Toolkit、Middleware、模型适配器',
          'Agent Service Layer：FastAPI 后端、多租户会话、存储、通道（Feishu / Discord）',
        ],
      },
      {
        title: '本项目相关文档（可复用的分层思路）',
        type: 'list',
        content: [
          'docs/AG-UI-A2UI-LAYERS.md —— 前后端物理分层与接口契约',
          'docs/AG-UI-A2UI-GUIDE.md —— 协议与模块地图',
          'docs/AG-UI-A2UI-LEARNING.md —— 前端/后端/契约注意点编号体系',
          'docs/A2UI-AGUI-PIPELINE.md —— 两套 UI 处理逻辑与发版判据',
        ],
      },
      {
        title: '官方能力：SDK 层（本地开发 / Agent 逻辑）',
        type: 'list',
        content: [
          'Agent：基础构建块，围绕 ReAct（推理 → 行动 → 观察）循环运行，持有模型、工具集、中间件',
          'ReAct 循环：思考 → 调用工具 → 观察结果 → 继续思考，直至得出最终答案',
          'Toolkit / Tool：工具容器，注册 Python 函数、MCP Server、Skills，支持结构化工具调用',
          'Middleware：挂钩机制，环绕 Agent 动作做上下文压缩、长期记忆、TTS 等切面能力',
          'Model：统一模型接口，支持 OpenAI / Anthropic / Gemini / DashScope / DeepSeek / Ollama 等',
          '结构化输出：模型按预定义 Schema 输出，便于前端可靠解析渲染',
          '可中断恢复：Agent 执行可暂停，等待人工确认后继续',
        ],
      },
      {
        title: '官方能力：Service 层（生产部署 / 多用户）',
        type: 'list',
        content: [
          'FastAPI create_app：构建 Agent Service 应用，挂载路由与 WebSocket / SSE 通道',
          'StorageBase：标准化存储（SQL / Redis），保存会话、消息、状态，支持多租户隔离',
          'WorkspaceBase：沙箱执行环境（Docker / K8s / Daytona / E2B），隔离工具运行',
          'Channels：集成飞书、Discord 等 IM 平台作为 Agent 入口',
          'A2A：Agent 间互操作协议，跨服务调用其他 Agent',
        ],
      },
      {
        title: '事件机制：AgentEvent 事件流',
        type: 'list',
        content: [
          'AgentEvent：统一事件基类，前端通过 SSE 流式接收，边收边渲染推理过程',
          'TextBlockDeltaEvent：文本块增量事件，用于打字机效果流式输出答案',
          'ToolCallStartEvent / ToolCallEndEvent：工具调用开始与结束事件，前端可展示工具名与参数',
          'ThoughtStartEvent / ThoughtEndEvent：推理思考开始与结束事件，前端可展示「思考中…」状态',
          'MessageEvent：完整消息事件，表示一轮对话结束',
          'ErrorEvent：错误事件，前端收到后展示错误提示并允许重试',
        ],
      },
      {
        title: '模块体系：核心模块清单',
        type: 'list',
        content: [
          'agentscope.Agent：单个智能体实例，主体入口',
          'agentscope.Toolkit / Tool：管理与注册 Agent 可调用的工具',
          'agentscope.MiddlewareBase：中间件基类，自定义切面能力',
          'agentscope.Model：模型适配器，统一不同 LLM Provider 的调用',
          'agentscope.Session / Thread：会话与消息线程，多用户多会话隔离',
          'agentscope.Message / ContentBlock：统一消息格式，支持文本、工具调用、多模态块',
          'agentscope.A2A：Agent-to-Agent 互操作，跨服务协作',
        ],
      },
    ],
  },
  knowledge: {
    title: '知识点：AgentScope 核心概念速查',
    desc: '在写前后端分离页面前，先把这些概念过一遍，避免把 SDK 层逻辑误写进前端。',
    sections: [
      {
        title: 'SDK 层（本地开发 / Agent 逻辑）',
        type: 'list',
        content: [
          'Agent：单个智能体，持有模型、工具集、中间件，运行 ReAct 循环',
          'ReAct 循环：思考 → 调用工具 → 观察结果 → 继续思考，直至得出最终答案',
          'Toolkit：工具容器，注册 Python 函数、MCP 工具、内置 shell/文件工具',
          'Middleware：环绕 Agent 动作的钩子，做上下文压缩、长期记忆、语音等',
          'Model：统一模型接口，支持 OpenAI / Anthropic / Gemini / DashScope / DeepSeek / Ollama',
        ],
      },
      {
        title: 'Service 层（生产部署 / 多用户）',
        type: 'list',
        content: [
          'FastAPI create_app：构建 Agent Service 应用，挂载路由与 WebSocket/SSE 通道',
          'StorageBase：标准化存储（SQL / Redis），保存会话、消息、状态',
          'WorkspaceBase：沙箱执行环境（Docker / K8s / Daytona / E2B），隔离工具运行',
          'Channels：集成飞书、Discord 等 IM 平台作为 Agent 入口',
          'A2A：Agent 间互操作，跨服务调用其他 Agent',
        ],
      },
      {
        title: '前后端边界（照搬本项目 AG-UI/A2UI 约定）',
        type: 'list',
        content: [
          'frontend/ 不得 import 任何后端 Python 代码或后端 JS 实现',
          '业务意图、关键词表、回答模板一律由后端下发，前端只渲染',
          'threadId / runId / surfaceId 由服务端分配，前端不得自造',
          '换真后端时，只改端点地址与安装真 fetch，页面代码一行不改',
        ],
      },
      {
        title: '与 HaenessAgent / ReActAgent 的知识点对比',
        type: 'table',
        columnOrder: ['概念', 'AgentScope', 'HaenessAgent', 'ReActAgent'],
        content: [
          { 概念: '推理模型', AgentScope: 'ReAct 循环 + 结构化输出', HaenessAgent: '轻量循环', ReActAgent: 'ReAct（思考→行动→观察）' },
          { 概念: '工具体系', AgentScope: 'Toolkit / MCP / Skills', HaenessAgent: '插件式注册表', ReActAgent: 'Function Calling / 工具集' },
          { 概念: '多智能体', AgentScope: '流水线 / 团队流水线 / A2A', HaenessAgent: '轻量编排', ReActAgent: '通常为单智能体' },
          { 概念: '人机协作', AgentScope: '可中断恢复 + 人工确认', HaenessAgent: '内置 HITL 挂钩', ReActAgent: '依赖具体实现' },
          { 概念: '持久化', AgentScope: 'SQL / Redis（生产级）', HaenessAgent: 'SQLite / JSON（轻量）', ReActAgent: 'SQLite / JSON（轻量）' },
        ],
      },
    ],
  },
  faq: {
    title: '注意点 · 常见问题',
    desc: '集成时容易踩的坑，以及排查思路。',
    sections: [
      {
        title: 'v2 与 v1 迁移',
        type: 'text',
        content: 'AgentScope 2.0 改变了设计思路（不再用僵硬提示词编排，改为 ReAct 构建块），1.x 代码和教程可能需要调整，接入前先确认版本。',
      },
      {
        title: 'SSE 流式读取',
        type: 'text',
        content: '前端读取 SSE 流时要处理断点续传、心跳帧、编码问题；生产环境建议后端加 X-Accel-Buffering: no，避免代理层缓冲导致流式失效。',
      },
      {
        title: 'Python 依赖冲突',
        type: 'text',
        content: '建议为 AgentScope 后端单独建虚拟环境（uv / venv），不要和本项目其他 Python 脚本（如 scripts/orbit-data.py）共用依赖。',
      },
      {
        title: '前端跨域',
        type: 'text',
        content: 'AgentScope 后端若另起端口（如 :8000），前端 Vite dev 需配置 proxy，或后端开 CORS；生产环境建议 Nginx 反代同域下发。',
      },
      {
        title: '会话隔离',
        type: 'text',
        content: '多用户场景下，threadId / surfaceId 必须由后端下发并校验，前端不得自造 ID（thr_local_* 仅作兜底占位）。',
      },
      {
        title: '常见问题 Q&A',
        type: 'list',
        content: [
          'Q：前端能直接 import agentscope Python 库吗？ A：不能。前端是浏览器环境，AgentScope 是 Python 框架，两边通过 HTTP/SSE 接口通信。',
          'Q：需要单独启动后端吗？ A：需要。Vite dev 只负责前端，AgentScope 后端需另起进程（uvicorn main:app）。',
          'Q：能复用本项目现有 mock 机制吗？ A：能。参照 src/features/agent-ui/shared/runtime.js 的 installMockFetch 槽位，先跑 mock，接真后端时删一行装配即可。',
        ],
      },
    ],
  },
  deploy: {
    title: '部署方式',
    desc: '从本地开发到生产环境，AgentScope 后端与本项目前端的部署路径。',
    sections: [
      {
        title: '本地开发（并行运行）',
        type: 'list',
        content: [
          '后端：cd agentscope-backend && uv sync && uvicorn main:app --reload --port 8000',
          '前端：env -u NODE_OPTIONS CODEBUDDY_SAFE_DELETE_ENABLED=0 vite（本项目，:5173）',
          '前端通过 Vite proxy 将 /api/agent-scope/* 代理到 http://localhost:8000',
        ],
      },
      {
        title: 'Docker 部署（后端）',
        type: 'code',
        content: `FROM python:3.11-slim\nWORKDIR /app\nCOPY requirements.txt .\nRUN pip install --no-cache-dir -r requirements.txt\nCOPY . .\nEXPOSE 8000\nCMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]`,
      },
      {
        title: '生产环境',
        type: 'list',
        content: [
          'Nginx 作为反向代理与静态文件服务器（前端 dist 与后端 API 同域，避免跨域）',
          '后端用 systemd / supervisor 守护 uvicorn 进程，或部署到 K8s（AgentScope 支持 K8s 工作空间后端）',
          '持久化存储开启 SQL / Redis，避免重启后会话丢失',
          '环境变量注入 LLM API Key，严禁写死在代码里',
        ],
      },
      {
        title: '与本项目 CI 门禁的关系',
        type: 'text',
        content: '本项目前端已有 GitHub Actions + Gitee Go 双 CI（.workflow/code-safety.yml）。AgentScope 后端如纳入同一仓库，建议另加 Python lint/test 步骤，不与前端构建强耦合。',
      },
    ],
  },
}