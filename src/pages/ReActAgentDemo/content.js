/**
 * ReActAgentDemo 页面内容（演示用中文直给，不做 i18n）。
 * 后续可接后端接口 /api/react-agent/catalog 下发，前端只负责渲染。
 * 与 /agent-scope（AgentScope）和 /haeness-agent（HaenessAgent）并列，三者作为 Agent 框架接入对比演示。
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

export const reactAgentCatalog = {
  intro: {
    title: '引入：ReActAgent 是什么，如何接入',
    desc: 'ReActAgent 基于 ReAct（Reasoning + Acting，推理+行动）模式，是经典的单智能体构建模式。前端 Vite + React 与后端 Python 服务物理分离，只通过 HTTP/SSE 接口交互，前端不碰任何 Python 代码。',
    sections: [
      {
        title: '核心定位',
        type: 'text',
        content: 'ReActAgent 定位为「可工具调用、多步推理」的单智能体，适合需要模型先思考、再调用工具、再观察结果、再思考的场景。核心循环：思考（Thought） → 行动（Action） → 观察（Observement），直至得出最终答案。',
      },
      {
        title: '四者定位一览（当前页高亮）',
        type: 'frameworkCompare',
        variant: 'positioning',
        current: 'reactAgent',
      },
      {
        title: '环境要求',
        type: 'list',
        content: [
          'Python 3.10+（后端服务）',
          'Node 22.12.0+（本项目 Vite 8 工程）',
          '支持 Function Calling / 工具调用的 LLM Provider（OpenAI / DashScope / DeepSeek 等）',
        ],
      },
      {
        title: '快速验证（后端）',
        type: 'code',
        content: `pip install fastapi uvicorn\n# ReActAgent 后端示例（演示）：\npython -m react_agent.server --port 8002`,
      },
      {
        title: '前端对接端点',
        type: 'list',
        content: [
          `GET  /api/react-agent/catalog —— 下发内容目录（引入 / 技术 / 文档 / 知识点 / FAQ / 部署）`,
          `POST /api/react-agent/session —— 申请会话（threadId / surfaceId 由后端下发）`,
          `POST /api/react-agent/run —— 提问，返回流式或结构化回答（SSE / JSON）`,
        ],
      },
    ],
  },
  tech: {
    title: '使用技术：栈与关键 API',
    desc: '前后端分离后，各自技术栈及 ReActAgent 中前端需重点了解的 API。',
    sections: [
      {
        title: '技术栈对照表',
        type: 'infoCards',
        columnOrder: ['层', '技术', '说明'],
        content: [
          { 层: '后端（ReActAgent 服务）', 技术: 'Python 3.10+ + FastAPI / Flask', 说明: 'ReAct 推理循环服务，管理会话、工具调用、思考轨迹' },
          { 层: '前端（本项目）', 技术: 'React 19 + Vite 8 + antd 5 + react-router 7', 说明: 'Vite 按需加载页面，只通过 fetch/SSE 调后端接口' },
          { 层: '通信', 技术: 'HTTP + SSE（Server-Sent Events）', 说明: '流式返回 Agent 推理过程与工具调用日志' },
          { 层: '数据', 技术: 'SQLite / JSON 文件（轻量持久化）', 说明: '保存会话历史与思考轨迹' },
        ],
      },
      {
        title: '前端需重点了解的 ReActAgent 概念',
        type: 'list',
        content: [
          'Thought（思考）：模型输出下一步要做什么，调用哪个工具',
          'Action（行动）：模型调用工具，传入参数',
          'Observation（观察）：工具返回结果，模型据此继续思考',
          'Final Answer（最终答案）：推理结束后输出给用户的结论',
          'Session / Thread：会话隔离，多用户多会话不互相干扰',
        ],
      },
      {
        title: '前端调用示例（伪代码）',
        type: 'code',
        content: `const res = await fetch('/api/react-agent/run', {\n  method: 'POST',\n  headers: { 'Content-Type': 'application/json' },\n  body: JSON.stringify({ input: '帮我查一下今天北京的天气并整理成日程', scope: 'react-agent' }),\n})\nconst reader = res.body.getReader() // SSE 流式读取，边收边渲染 Thought / Action / Observation`,
      },
    ],
  },
  docs: {
    title: '文档：ReActAgent 接入文档导航',
    desc: 'ReAct 模式相关文档与本项目内可复用的分层文档，作为接入参考。',
    sections: [
      {
        title: '参考文档',
        type: 'list',
        content: [
          'ReAct 论文：ReAct: Synergizing Reasoning and Acting in Language Models',
          'Function Calling 指南：如何让模型调用外部工具',
          'ReAct 模式最佳实践：思考轨迹与工具调用编排',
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
        title: '官方能力：ReAct 推理+行动模式',
        type: 'list',
        content: [
          'Thought（思考）：模型分析当前状态，决定下一步调用哪个工具或直接给出答案',
          'Action（行动）：模型按工具定义调用外部接口，传入结构化参数',
          'Observation（观察）：工具执行结果返回，作为下一轮思考的输入',
          'Final Answer（最终答案）：推理收敛后，模型输出对用户的最终结论',
          'Function Calling：模型通过结构化工具调用接口与外部系统交互',
          '多步推理：支持多轮 Thought → Action → Observation 循环，直至得出结论',
        ],
      },
      {
        title: '事件机制：ReAct 推理事件流',
        type: 'list',
        content: [
          'ThoughtStart / ThoughtEnd：推理思考开始与结束，前端展示「思考中…」状态',
          'ActionStart / ActionEnd：工具调用开始与结束，前端展示工具名与入参',
          'Observation：工具执行结果返回，作为下一轮思考的输入',
          'Final Answer：推理结束，输出最终答案给用户',
          'Error：执行出错，前端展示错误提示并支持重试',
        ],
      },
      {
        title: '模块体系：核心模块清单',
        type: 'list',
        content: [
          'Agent：单个智能体，持有提示词、工具集、记忆，执行 ReAct 推理循环',
          'Tool / Function Calling：工具定义与调用模块，模型按 Schema 传入结构化参数',
          'Session / Thread：会话与消息线程，由后端下发 threadId，前端不得自造',
          '思考轨迹存储：保存 Thought → Action → Observation 的完整推理链路',
        ],
      },
    ],
  },
  knowledge: {
    title: '知识点：ReActAgent 核心概念速查',
    desc: '在写前后端分离页面前，先把 ReAct 推理+行动模式的关键概念过一遍。',
    sections: [
      {
        title: '核心概念',
        type: 'list',
        content: [
          'Thought（思考）：模型分析当前状态，决定下一步调用哪个工具或直接给出答案',
          'Action（行动）：模型按工具定义调用外部接口，传入结构化参数',
          'Observation（观察）：工具执行结果返回，作为下一轮思考的输入',
          'Final Answer（最终答案）：推理收敛后，模型输出对用户的最终结论',
          'Session / Thread：会话与消息线程，由后端下发 threadId，前端不得自造',
        ],
      },
      {
        title: 'ReAct 单轮循环的四个节拍',
        type: 'steps',
        items: [
          { title: 'Thought 思考', desc: '分析当前状态，决定下一步：调用工具还是直接作答' },
          { title: 'Action 行动', desc: '按工具 schema 传入结构化参数发起调用' },
          { title: 'Observation 观察', desc: '工具结果回填上下文，成为下一轮思考的输入' },
          { title: '收敛判定', desc: '答案充分则输出 Final Answer，否则回到 Thought 继续' },
        ],
        note: '终止条件必须显式：最大步数、工具失败上限、无进展检测，建议三者同时启用兜底。',
      },
      {
        title: '循环失控的三种典型与对策',
        type: 'infoCards',
        columnOrder: ['失控形态', '现象', '对策'],
        content: [
          { 失控形态: '死循环', 现象: '反复调用同一工具，Thought 原地踏步', 对策: '设最大步数上限 + 检测重复调用签名，超限强制收敛' },
          { 失控形态: '观察爆上下文', 现象: '工具返回超长内容，几轮就把上下文窗口占满', 对策: '观察结果先截断 / 摘要再入上下文，只保留关键字段' },
          { 失控形态: '工具报错连锁', 现象: '一次失败后，模型反复用同样的错误参数重试', 对策: '把报错原文回给模型并附修正提示，连续失败即熔断' },
        ],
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
        current: 'reactAgent',
      },
    ],
  },
  official: {
    title: '官网详解：论文定义 / 协同原理 / 逐行注释代码 / 使用规则 / 避坑',
    desc: '按官方资料逐项核对的六段式详解：官方定义与出处、设计原理、API/概念速查、带逐行注释代码、使用规则（推荐/禁止）、常见坑与排查。所有内容集中在 src/components/OfficialGuide/data.js，一处修改六页同步。',
    sections: [
      {
        title: '官方定义 / 设计原理 / 注释代码 / 使用规则 / 避坑（六段式）',
        type: 'officialGuide',
        tech: 'react',
      },
    ],
  },
  faq: {
    title: '注意点 · 常见问题',
    desc: '集成 ReActAgent 时容易踩的坑。',
    sections: [
      {
        title: '模型能力要求',
        type: 'text',
        content: 'ReAct 模式依赖模型支持 Function Calling / 工具调用，且模型需要较强的推理与指令遵循能力，否则容易陷入无限思考循环。',
      },
      {
        title: 'SSE 流式读取',
        type: 'text',
        content: '与 AgentScope / HaenessAgent 相同，前端读取 SSE 流时要处理断点续传、心跳帧、编码问题；生产环境建议后端加 X-Accel-Buffering: no。',
      },
      {
        title: '前端跨域',
        type: 'text',
        content: '若 ReActAgent 后端另起端口（如 :8002），前端 Vite dev 需配置 proxy，或后端开 CORS。',
      },
      {
        title: '常见问题 Q&A',
        type: 'list',
        content: [
          'Q：前端能直接 import ReActAgent Python 库吗？ A：不能。前端是浏览器环境，两边通过 HTTP/SSE 接口通信。',
          'Q：能和 AgentScope / HaenessAgent 共存吗？ A：能。三者可分别走 /api/agent-scope、/api/haeness-agent、/api/react-agent，前端页面独立。',
        ],
      },
    ],
  },
  deploy: {
    title: '部署方式',
    desc: '从本地开发到生产环境，ReActAgent 后端与本项目前端的部署路径。',
    sections: [
      {
        title: '本地开发（并行运行）',
        type: 'list',
        content: [
          '后端：cd react-agent-backend && pip install -r requirements.txt && uvicorn main:app --reload --port 8002',
          '前端：env -u NODE_OPTIONS CODEBUDDY_SAFE_DELETE_ENABLED=0 vite（本项目，:5173）',
          '前端通过 Vite proxy 将 /api/react-agent/* 代理到 http://localhost:8002',
        ],
      },
      {
        title: 'Docker 部署（后端）',
        type: 'code',
        content: `FROM python:3.10-slim\nWORKDIR /app\nCOPY requirements.txt .\nRUN pip install --no-cache-dir -r requirements.txt\nCOPY . .\nEXPOSE 8002\nCMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8002"]`,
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
