/**
 * HaenessAgentDemo 页面内容（演示用中文直给，不做 i18n）。
 * 后续可接后端接口 /api/haeness-agent/catalog 下发，前端只负责渲染。
 * 与 /agent-scope（AgentScope）和 /react-agent（ReActAgent）并列，三者作为 Agent 框架接入对比演示。
 */

export const MODULE_ORDER = [
  'intro',
  'tech',
  'docs',
  'knowledge',
  'official',
  'faq',
  'deploy',
]

export const MODULE_LABELS = {
  intro: '引入',
  tech: '使用技术',
  docs: '文档',
  knowledge: '知识点',
  official: '官网详解',
  faq: '注意点·常见问题',
  deploy: '部署方式',
}

export const haenessAgentCatalog = {
  intro: {
    title: '引入：HaenessAgent 是什么，如何接入',
    desc: 'HaenessAgent 是面向中文场景的轻量多智能体框架（演示页），主打「插件式工具 + 轻量编排」。前端 Vite + React 与后端 Python 服务物理分离，只通过 HTTP/SSE 接口交互，前端不碰任何 Python 代码。',
    sections: [
      {
        title: '核心定位',
        type: 'text',
        content: 'HaenessAgent 定位为「轻量、可插拔」的 Agent 框架，适合中小型业务场景快速接入智能体能力。核心特性：基于注册表的工具插件、轻量工作流编排、中文优先的提示词模板、内置人机协作（HITL）挂钩。',
      },
      {
        title: '四者定位一览（当前页高亮）',
        type: 'frameworkCompare',
        variant: 'positioning',
        current: 'haenessAgent',
      },
      {
        title: '环境要求',
        type: 'list',
        content: [
          'Python 3.10+（后端服务）',
          'Node 22.12.0+（本项目 Vite 8 工程）',
          'LLM Provider API Key（OpenAI / DashScope / DeepSeek 等）',
        ],
      },
      {
        title: '快速验证（后端）',
        type: 'code',
        content: `pip install fastapi uvicorn\n# HaenessAgent 后端示例（演示）：\npython -m haeness_agent.server --port 8001`,
      },
      {
        title: '前端对接端点',
        type: 'list',
        content: [
          `GET  /api/haeness-agent/catalog —— 下发内容目录（引入 / 技术 / 文档 / 知识点 / FAQ / 部署）`,
          `POST /api/haeness-agent/session —— 申请会话（threadId / surfaceId 由后端下发）`,
          `POST /api/haeness-agent/run —— 提问，返回流式或结构化回答（SSE / JSON）`,
        ],
      },
    ],
  },
  tech: {
    title: '使用技术：栈与关键 API',
    desc: '前后端分离后，各自技术栈及 HaenessAgent 中前端需重点了解的 API。',
    sections: [
      {
        title: '技术栈对照表',
        type: 'infoCards',
        columnOrder: ['层', '技术', '说明'],
        content: [
          { 层: '后端（HaenessAgent 服务）', 技术: 'Python 3.10+ + FastAPI / Flask', 说明: '轻量 Agent 服务，管理会话、工具注册表、工作流编排' },
          { 层: '前端（本项目）', 技术: 'React 19 + Vite 8 + antd 5 + react-router 7', 说明: 'Vite 按需加载页面，只通过 fetch/SSE 调后端接口' },
          { 层: '通信', 技术: 'HTTP + SSE（Server-Sent Events）', 说明: '流式返回 Agent 推理过程与工具调用日志' },
          { 层: '数据', 技术: 'SQLite / JSON 文件（轻量持久化）', 说明: '适合中小型场景，零配置启动' },
        ],
      },
      {
        title: '前端需重点了解的 HaenessAgent 概念',
        type: 'list',
        content: [
          'Agent：基础构建块，持有工具集与提示词模板，运行轻量推理循环',
          'Tool Registry：工具注册表，按名称注册/调用 Python 函数或外部 API',
          'Workflow：轻量工作流，串联多个 Agent 或工具步骤',
          'Session / Thread：会话隔离，多用户多会话不互相干扰',
          'HITL：人机协作挂钩，关键步骤可暂停等待人工确认',
        ],
      },
      {
        title: '前端调用示例（伪代码）',
        type: 'code',
        content: `const res = await fetch('/api/haeness-agent/run', {\n  method: 'POST',\n  headers: { 'Content-Type': 'application/json' },\n  body: JSON.stringify({ input: '帮我整理这份会议纪要', scope: 'haeness-agent' }),\n})\nconst reader = res.body.getReader() // SSE 流式读取，边收边渲染`,
      },
    ],
  },
  docs: {
    title: '文档：HaenessAgent 接入文档导航',
    desc: 'HaenessAgent 官方文档与本项目内可复用的分层文档，作为接入参考。',
    sections: [
      {
        title: '参考文档',
        type: 'list',
        content: [
          'HaenessAgent 官方文档：轻量多智能体框架快速上手（视具体仓库而定）',
          '工具注册表使用指南：如何注册 Python 函数作为 Agent 工具',
          '轻量工作流编排：串联多步 Agent 与工具',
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
        title: '官方能力：核心能力概览',
        type: 'list',
        content: [
          '轻量推理循环：基于轻量级的思考 → 行动 → 观察循环，适合中小型业务快速接入',
          '插件式工具注册表：按名称注册 / 调用 Python 函数或外部 API，前端不直接调用，全部经后端转发',
          '轻量工作流编排：将多个 Agent / 工具按 DAG 顺序编排，支持多步任务串联',
          '中文优先提示词模板：内置中文优化的系统提示词与少样本示例',
          '人机协作（HITL）：关键节点可挂起等待人工确认，前端通过 /resume 续跑',
        ],
      },
      {
        title: '事件机制：轻量事件流',
        type: 'list',
        content: [
          'Thought 事件：模型开始思考，前端展示「思考中…」状态',
          'Action 事件：模型调用工具，前端展示工具名与入参',
          'Observation 事件：工具执行结果返回，前端展示观察内容',
          'Final Answer 事件：推理结束，输出最终答案给用户',
          'Error 事件：执行出错，前端展示错误提示并支持重试',
        ],
      },
      {
        title: '模块体系：核心模块清单',
        type: 'list',
        content: [
          'Agent：单个智能体，持有提示词、工具集、记忆，执行轻量推理循环',
          'Tool Registry：工具注册表，按名称注册 / 调用 Python 函数或外部 API',
          'Workflow：轻量工作流，将多个 Agent / 工具按 DAG 顺序编排',
          'Session / Thread：会话与消息线程，由后端下发 threadId，前端不得自造',
          'HITL：人机协作挂钩，关键节点暂停等待人工决策',
        ],
      },
    ],
  },
  knowledge: {
    title: '知识点：HaenessAgent 核心概念速查',
    desc: '在写前后端分离页面前，先把这些概念过一遍，避免把后端编排逻辑误写进前端。',
    sections: [
      {
        title: '核心概念',
        type: 'list',
        content: [
          'Agent：单个智能体，持有提示词、工具集、记忆，执行轻量推理循环',
          'Tool Registry：工具注册表，前端不得直接调用，全部经后端 /api/haeness-agent/run 转发',
          'Workflow：轻量工作流，将多个 Agent/工具按 DAG 顺序编排',
          'Session / Thread：会话与消息线程，由后端下发 threadId，前端不得自造',
          'HITL：人机协作，关键节点挂起等待人工决策，前端通过 /resume 续跑',
        ],
      },
      {
        title: '轻量编排的四个构件',
        type: 'infoCards',
        columnOrder: ['构件', '一句话定位', '使用要点'],
        content: [
          { 构件: 'Tool Registry', 一句话定位: '工具注册表，工具的统一入口与权限边界', 使用要点: '前端永不直接触达工具，一律经 /api/haeness-agent/run 转发' },
          { 构件: 'Workflow（DAG）', 一句话定位: '把多个 Agent / 工具按依赖顺序编排', 使用要点: '节点间只传显式数据，不依赖隐式全局状态' },
          { 构件: 'HITL 挂钩', 一句话定位: '关键节点挂起，等待人工决策', 使用要点: '挂起时保存快照，恢复走 /resume，保持幂等可重试' },
          { 构件: 'Session / Thread', 一句话定位: '会话与消息线程的身份标识', 使用要点: 'threadId 由后端下发，前端不得自造（thr_local_* 仅兜底）' },
        ],
      },
      {
        title: '一次带人工审批的执行流程',
        type: 'steps',
        items: [
          { title: '发起', desc: '前端提交问题，后端建会话并规划工作流' },
          { title: '执行', desc: 'Workflow 按 DAG 推进，各节点调用注册的工具' },
          { title: '挂起', desc: '命中 HITL 节点，保存快照并暂停等待人工决策' },
          { title: '恢复', desc: '人工确认后经 /resume 续跑，从挂起点继续' },
          { title: '交付', desc: '走完全部节点，SSE 回传最终结果' },
        ],
        note: '凡有外部后果的动作（写库、发通知、下单）都应挂在 HITL 审批之后。',
      },
      {
        title: '前后端边界（照搬本项目 AG-UI/A2UI 约定）',
        type: 'list',
        content: [
          'frontend/ 不得 import 任何后端 Python 代码',
          '业务意图、关键词表、回答模板一律由后端下发，前端只渲染',
          'threadId / runId / surfaceId 由服务端分配，前端不得自造',
          '换真后端时，只改端点地址，页面代码一行不改',
        ],
      },
      {
        title: '关键能力对照（当前页高亮）',
        type: 'frameworkCompare',
        variant: 'capability',
        current: 'haenessAgent',
      },
    ],
  },
  official: {
    title: '官网详解：Harness 工程范式的定义 / 七层架构 / 逐行注释代码 / 使用规则 / 避坑',
    desc: '按官方资料逐项核对的六段式详解：官方定义与出处、设计原理、API/概念速查、带逐行注释代码、使用规则（推荐/禁止）、常见坑与排查。所有内容集中在 src/components/OfficialGuide/data.js，一处修改六页同步。',
    sections: [
      {
        title: '官方定义 / 设计原理 / 注释代码 / 使用规则 / 避坑（六段式）',
        type: 'officialGuide',
        tech: 'haeness',
      },
    ],
  },
  faq: {
    title: '注意点 · 常见问题',
    desc: '集成 HaenessAgent 时容易踩的坑。',
    sections: [
      {
        title: '版本选型',
        type: 'text',
        content: 'HaenessAgent 处于早期演示阶段，API 可能变动，接入前先锁定依赖版本，避免升级导致前端接口契约破坏。',
      },
      {
        title: 'SSE 流式读取',
        type: 'text',
        content: '与 AgentScope 相同，前端读取 SSE 流时要处理断点续传、心跳帧、编码问题；生产环境建议后端加 X-Accel-Buffering: no。',
      },
      {
        title: '前端跨域',
        type: 'text',
        content: '若 HaenessAgent 后端另起端口（如 :8001），前端 Vite dev 需配置 proxy，或后端开 CORS。',
      },
      {
        title: '常见问题 Q&A',
        type: 'list',
        content: [
          'Q：前端能直接 import HaenessAgent Python 库吗？ A：不能。前端是浏览器环境，两边通过 HTTP/SSE 接口通信。',
          'Q：能和 AgentScope 共存吗？ A：能。三者可分别走 /api/agent-scope、/api/haeness-agent、/api/react-agent，前端页面独立。',
        ],
      },
    ],
  },
  deploy: {
    title: '部署方式',
    desc: '从本地开发到生产环境，HaenessAgent 后端与本项目前端的部署路径。',
    sections: [
      {
        title: '本地开发（并行运行）',
        type: 'list',
        content: [
          '后端：cd haeness-agent-backend && pip install -r requirements.txt && uvicorn main:app --reload --port 8001',
          '前端：env -u NODE_OPTIONS CODEBUDDY_SAFE_DELETE_ENABLED=0 vite（本项目，:5173）',
          '前端通过 Vite proxy 将 /api/haeness-agent/* 代理到 http://localhost:8001',
        ],
      },
      {
        title: 'Docker 部署（后端）',
        type: 'code',
        content: `FROM python:3.10-slim\nWORKDIR /app\nCOPY requirements.txt .\nRUN pip install --no-cache-dir -r requirements.txt\nCOPY . .\nEXPOSE 8001\nCMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8001"]`,
      },
      {
        title: '生产环境',
        type: 'list',
        content: [
          'Nginx 作为反向代理与静态文件服务器（前端 dist 与后端 API 同域，避免跨域）',
          '后端用 systemd / supervisor 守护 uvicorn 进程，或部署到 K8s',
          '持久化存储开启 SQLite / Redis，避免重启后会话丢失',
          '环境变量注入 LLM API Key，严禁写死在代码里',
        ],
      },
    ],
  },
}
