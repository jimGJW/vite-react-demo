/**
 * 四个 Agent 案例的定位 / 能力对照 —— 四页共用的唯一真源。
 * 页面只传 current（当前是谁），列顺序、维度、措辞一律来自这里，
 * 避免四个页面各写一份导致口径不一、横向无法比较。
 * key 为数据键（camelCase），route 为真实前端路由。中文直给，不做 i18n。
 */

export const FRAMEWORKS = [
  {
    key: 'agentScope',
    name: 'AgentScope',
    kind: '多智能体框架',
    accent: '#1677ff',
    route: '/agent-scope',
    tagline: '把多个 Agent 编排成可观测、可中断、可复工的生产级流水线',
  },
  {
    key: 'haenessAgent',
    name: 'HaenessAgent',
    kind: '轻量框架',
    accent: '#722ed1',
    route: '/haeness-agent',
    tagline: '插件式工具 + 轻量编排，中文业务快速接入',
  },
  {
    key: 'reactAgent',
    name: 'ReActAgent',
    kind: '单智能体模式',
    accent: '#52c41a',
    route: '/react-agent',
    tagline: '思考 → 行动 → 观察，用工具调用解决多步推理',
  },
  {
    key: 'msiq',
    name: 'Microsoft IQ',
    kind: '企业上下文层',
    accent: '#0f6cbd',
    route: '/msiq',
    tagline: '让 Agent 继承有权限边界的企业上下文，本身不是 Agent 框架',
  },
]

/* 定位维度：回答「它们分别是什么、解决什么问题、什么时候不该选」 */
export const POSITIONING_ROWS = [
  {
    label: '本质',
    values: {
      agentScope: '生产级多智能体开发框架（阿里通义开源 v2）',
      haenessAgent: '轻量可插拔的多智能体框架（演示形态）',
      reactAgent: 'ReAct 推理模式下的单智能体构建方式',
      msiq: '企业上下文智能层（平台层，不是 Agent 框架）',
    },
  },
  {
    label: '解决什么问题',
    values: {
      agentScope: '多 Agent 编排、工具沙箱、结构化输出与生产治理',
      haenessAgent: '中小型业务快速接入智能体，中文提示词优先',
      reactAgent: '单个 Agent 先思考、再调工具、再观察的多步推理',
      msiq: 'Agent 跨系统拿到统一、可治理、权限感知的企业上下文',
    },
  },
  {
    label: '运行单元',
    values: {
      agentScope: '多 Agent 流水线 / 团队流水线',
      haenessAgent: '轻量工作流 + 插件式工具',
      reactAgent: '单个 Agent 的 Thought → Action → Observation',
      msiq: '不定义运行单元，由宿主 Agent 决定',
    },
  },
  {
    label: '核心循环',
    values: {
      agentScope: 'ReAct 循环 + 结构化输出 + 可中断恢复',
      haenessAgent: '轻量推理循环',
      reactAgent: '思考 → 行动 → 观察，直至得出答案',
      msiq: '无自身循环（宿主用什么框架，就走什么循环）',
    },
  },
  {
    label: '知识 / 上下文来源',
    values: {
      agentScope: 'RAG 中间件 + Toolkit / MCP / Skills',
      haenessAgent: '插件式工具注册表',
      reactAgent: 'Function Calling / 工具集',
      msiq: 'Work / Fabric / Foundry / Web 四层 IQ + agentic retrieval',
    },
  },
  {
    label: '身份与权限',
    values: {
      agentScope: '由后端 Service 层管理',
      haenessAgent: '轻量实现',
      reactAgent: '依赖具体宿主实现',
      msiq: 'Entra Agent ID + OBO + MCP 策略（权限边界清晰）',
    },
  },
  {
    label: '通信 / 协议',
    values: {
      agentScope: 'HTTP / SSE / WebSocket / A2A',
      haenessAgent: 'HTTP / SSE',
      reactAgent: 'HTTP / SSE',
      msiq: 'REST / MCP / A2A（本演示前端走 HTTP/SSE）',
    },
  },
  {
    label: '最适合场景',
    values: {
      agentScope: '企业级多智能体系统、复杂推理任务',
      haenessAgent: '中文优先的中小型业务快速验证',
      reactAgent: '需要工具调用与多步推理的单智能体',
      msiq: '跨 M365 / Fabric / Web 的企业上下文治理',
    },
  },
  {
    label: '何时不选',
    values: {
      agentScope: '只想跑一个简单 Agent，不需要编排与治理',
      haenessAgent: '需要完备生产治理、可恢复与可观测',
      reactAgent: '任务需要多个 Agent 分工协作',
      msiq: '业务不依赖企业上下文，只想要推理框架',
    },
  },
]

/* 能力维度：回答「同样的技术点上，四者分别怎么做」 */
export const CAPABILITY_ROWS = [
  {
    label: '推理循环',
    values: {
      agentScope: 'ReAct + 结构化输出 + 可中断恢复',
      haenessAgent: '轻量循环',
      reactAgent: '思考 → 行动 → 观察',
      msiq: '由宿主 Agent 决定',
    },
  },
  {
    label: '工具体系',
    values: {
      agentScope: 'Toolkit / MCP / Skills',
      haenessAgent: '插件式注册表',
      reactAgent: 'Function Calling / 工具集',
      msiq: 'Business Plugin / 350+ 连接器 / MCP Server',
    },
  },
  {
    label: '多智能体',
    values: {
      agentScope: '流水线 / 团队流水线 / A2A',
      haenessAgent: '轻量编排',
      reactAgent: '通常为单智能体',
      msiq: '不负责编排（交给宿主 Agent 平台）',
    },
  },
  {
    label: '人机协作',
    values: {
      agentScope: '可中断恢复 + 人工确认',
      haenessAgent: '内置 HITL 挂钩',
      reactAgent: '依赖具体实现',
      msiq: '人工审批（部分能力仍 public preview）',
    },
  },
  {
    label: '状态与知识',
    values: {
      agentScope: 'SQL / Redis（生产级）+ 上下文压缩',
      haenessAgent: 'SQLite / JSON（轻量）',
      reactAgent: 'SQLite / JSON（轻量）',
      msiq: '四层 IQ + 权限感知检索（不自建状态存储）',
    },
  },
  {
    label: '可观测与治理',
    values: {
      agentScope: '中间件 + 工具沙箱',
      haenessAgent: '轻量实现',
      reactAgent: '依赖具体实现',
      msiq: 'OTel 遥测 + MCP 策略 + Entra Agent ID',
    },
  },
  {
    label: '成熟度口径',
    values: {
      agentScope: 'v2 面向生产（注意 1.x → 2.x 迁移）',
      haenessAgent: '早期演示阶段，API 可能变动',
      reactAgent: '经典模式，各家实现差异较大',
      msiq: '整体 GA，但 Work 部分能力 / Fabric 本体仍 preview',
    },
  },
]

export const COMPARE_VARIANTS = {
  positioning: { title: '四者定位一览', rows: POSITIONING_ROWS, showCards: true },
  capability: { title: '关键能力对照', rows: CAPABILITY_ROWS, showCards: false },
}
