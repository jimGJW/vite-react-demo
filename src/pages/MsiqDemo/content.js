/**
 * MsiqDemo 页面内容（Microsoft IQ 接入演示，中文直给，不做 i18n）。
 * 与 AgentScope / HaenessAgent / ReActAgent 同构：引入 / 使用技术 / 文档 / 知识点 / 注意点·常见问题 / 部署方式。
 * 后续可接后端接口 /api/msiq/catalog 下发，前端只负责渲染。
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

/** 空状态引导问题：真实产品只给少量高质量起点，不把示例铺满屏 */
export const MSIQ_PROMPTS = [
  '总结本周项目风险',
  'Work IQ 和 Fabric IQ 分别管什么？',
  '给老板写一份周报提纲',
  'Microsoft IQ 为什么不是 Agent 框架？',
]

export const msiqCatalog = {
  intro: {
    title: '引入：如何把 Microsoft IQ 接入本项目',
    desc: 'Microsoft IQ 是微软的企业上下文智能层（Ignite 2025 提出、Build 2026 GA），它不是单个产品，也不是一个 Agent 框架，而是让 Agent「继承」企业上下文的基础设施。前端 Vite + React 只通过 HTTP/SSE 接口与后端交互，不碰任何服务端代码。',
    sections: [
      {
        title: '核心定位',
        type: 'text',
        content: 'Microsoft IQ 回答的是「Agent 凭什么懂你的企业」：它把人怎么工作（Work IQ）、业务怎么运转（Fabric IQ）、机构知识怎么复用（Foundry IQ）、外部世界正在发生什么（Web IQ）四层上下文，收敛成一个有权限边界、可复用、可治理的企业 IQ。Agent 只需消费它需要的层（最小权限原则），不必各自重复造连接器与 RAG 管道。',
      },
      {
        title: '四者定位一览（当前页高亮）',
        type: 'frameworkCompare',
        variant: 'positioning',
        current: 'msiq',
      },
      {
        title: '四层 IQ 速览',
        type: 'infoCards',
        columnOrder: ['层', '管什么上下文', '典型来源', '成熟度（GA 口径）'],
        content: [
          { 层: 'Work IQ', 管什么上下文: '人怎么工作：邮件、会议、文档、协作关系、CRM/ERP 记录', 典型来源: 'Microsoft 365 / Dynamics 365 / Teams / SharePoint', '成熟度（GA 口径）': 'Retrieve、业务应用、实时会议上下文已 GA；Memory、Listen 事件订阅等仍 public preview' },
          { 层: 'Fabric IQ', 管什么上下文: '业务怎么运转：实体、关系、规则（本体 / 语义模型）', 典型来源: 'Microsoft Fabric / OneLake / Power BI 语义模型', '成熟度（GA 口径）': '语义模型较成熟；本体（ontology）仍 preview' },
          { 层: 'Foundry IQ', 管什么上下文: '机构知识怎么复用：策略、手册、规章制度、权威文档', 典型来源: 'SharePoint / Azure Blob / OneLake / Web / MCP / Azure SQL', '成熟度（GA 口径）': '知识库 + agentic retrieval，随 Azure AI Search 提供' },
          { 层: 'Web IQ', 管什么上下文: '外部世界正在发生什么：新闻、图片、视频', 典型来源: '开放 Web（结构化、可引用、零数据保留）', '成熟度（GA 口径）': '面向低延迟 Agent 工作流（官方口径 p95 < 165ms）' },
        ],
      },
      {
        title: '环境要求',
        type: 'list',
        content: [
          'Node 22.12.0+（本项目 Vite 8 工程）',
          'Python 3.11+（本演示 mock 后端，FastAPI + uvicorn）',
          '真接入需 Microsoft 365 / Azure 租户与 Entra Agent ID 授权（演示模式不需要）',
          '可选：350+ 第三方连接器与自有 MCP Server',
        ],
      },
      {
        title: '快速验证（后端）',
        type: 'code',
        content: `# 当前统一后端：back-AI（:8100），Vite 已把 /api/msiq/* 代理过去
curl http://localhost:5173/api/msiq/catalog
curl -X POST http://localhost:5173/api/msiq/session

# 独立调试备选：仓库内 agentscope-backend mock（:8000）
cd agentscope-backend && pip install -r requirements.txt
uvicorn main:app --reload --port 8000`,
      },
      {
        title: '前端对接端点',
        type: 'list',
        content: [
          'GET  /api/msiq/catalog —— 下发内容目录（引入 / 技术 / 文档 / 知识点 / FAQ / 部署）',
          'POST /api/msiq/session —— 申请会话（threadId / surfaceId 由后端下发）',
          'POST /api/msiq/run —— 提问，返回流式回答（本演示前端按 SSE 读取）',
        ],
      },
    ],
  },
  tech: {
    title: '使用技术：栈与关键能力',
    desc: '企业上下文层与前端演示各自的技术栈，以及接入时需要重点理解的微软官方概念。',
    sections: [
      {
        title: '技术栈对照表',
        type: 'infoCards',
        columnOrder: ['层', '技术', '说明'],
        content: [
          { 层: '上下文层（Microsoft IQ）', 技术: 'Work / Fabric / Foundry / Web 四层 IQ', 说明: '把企业上下文收敛成权限感知、可复用的统一表面' },
          { 层: '协议', 技术: 'REST / MCP / A2A', 说明: 'MCP 细粒度策略按路径、受众、受信应用限权；A2A 支持 Agent 间协作' },
          { 层: '身份与治理', 技术: 'Microsoft Entra Agent ID', 说明: '每个 Agent 独立服务主体，经 OBO + MSAL 获取最小权限令牌' },
          { 层: '宿主与运行', 技术: 'Microsoft 365 Agents SDK（CloudAdapter + aiohttp）', 说明: '生产级 Agent 托管，原生对接 Outlook / Teams / 自定义端点' },
          { 层: '可观测', 技术: 'OpenTelemetry → Azure Application Insights', 说明: '逐步日志与步骤追踪，便于审计与治理' },
          { 层: '前端（本项目）', 技术: 'React 19 + Vite 8 + antd 5 + react-router 7', 说明: 'Vite 按需加载页面，只通过 fetch/SSE 调后端接口' },
          { 层: '通信（本演示）', 技术: 'HTTP + SSE（Server-Sent Events）', 说明: '后端 mock 逐字流出回答，前端边收边渲染' },
        ],
      },
      {
        title: '前端需重点理解的 Microsoft IQ 概念',
        type: 'list',
        content: [
          'Business Plugin（业务插件）：把上下文、技能与权威源策划并治理成一份可被各 Agent 继承的单元，跨 Agent / 团队 / 平台复用',
          'Agentic Retrieval：不是单次 RAG，而是 LLM 规划查询、拆成并行子查询、语义重排、返回带引用的答案',
          'Ontology（本体）：把表与字段提升为「合同 / 客户 / 产品」等业务实体与关系，让 Agent 用业务语言推理',
          'Entra Agent ID：Agent 自己的服务主体身份（含邮箱），通过 OBO 流拿最小权限令牌，审计可追溯到人类责任人',
          'Model Router：Azure AI Foundry 按任务动态选模型；架构要对模型无依赖，避免单一模型技术债',
          '最小权限原则：Agent 只消费它需要的 IQ 层，不是把所有上下文一股脑塞给模型',
        ],
      },
      {
        title: '前端调用示例（伪代码）',
        type: 'code',
        content: `const res = await fetch('/api/msiq/run', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ input: '总结本周项目风险', scope: 'msiq' }),
})
const reader = res.body.getReader()
const decoder = new TextDecoder()
let text = ''
while (true) {
  const { done, value } = await reader.read()
  if (done) break
  text += decoder.decode(value, { stream: true })
}
text += decoder.decode() // 冲刷尾部多字节字符`,
      },
    ],
  },
  docs: {
    title: '文档：官方与本项目接入文档导航',
    desc: '微软官方文档入口，以及本项目已归档、可复用的前后端分层与协议文档。',
    sections: [
      {
        title: '官方文档（微软）',
        type: 'list',
        content: [
          'Microsoft IQ 发布公告（Azure Blog）：Introducing the new Microsoft IQ —— 四层 IQ 与 Business Plugin 总览',
          'Work IQ：邮件 / 会议 / 文档 / 协作关系上下文，Retrieve、业务应用、实时会议上下文与 MCP 策略',
          'Fabric IQ：OneLake 零拷贝 + 语义模型 + 本体，业务实体与关系的语义层',
          'Foundry IQ：知识库（knowledge base）+ 知识源（knowledge sources）+ agentic retrieval',
          'Web IQ：低延迟、可引用、零数据保留的开放 Web 上下文',
          'Microsoft 365 Agents SDK + Entra Agent ID：宿主与身份治理',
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
        title: '官方能力：Work IQ（协作与组织上下文）',
        type: 'list',
        content: [
          'Retrieve（GA）：一次调用返回经权限裁剪的 M365 内容 + 联邦连接器数据',
          'Business Applications（GA）：把 CRM / ERP 记录纳入 grounding 集合',
          'Real-time meeting context（GA）：会议进行中即可读取并处理会议内容',
          'Long-running tasks + agent-to-agent（GA）：管理多步工作并提出澄清问题',
          'Granular MCP policies（GA）：按路径、受众、受信应用限定访问范围',
          'Public preview：Memory、Word/Excel/PowerPoint 创建编辑、Listen 事件订阅、人工审批治理',
        ],
      },
      {
        title: '官方能力：Fabric IQ（业务数据语义层）',
        type: 'list',
        content: [
          'OneLake 零拷贝访问：数据留在源端，多数场景不做迁移',
          '语义模型：统一 Power BI 指标，供 Copilot / Excel / 数据 Agent 复用',
          '本体（ontology）：把业务概念映射为实体、关系与规则',
          '原生图引擎：支持多跳推理，回答跨实体的业务问题',
          '可从既有 Power BI 语义模型引导生成本体，保持术语一致',
        ],
      },
      {
        title: '官方能力：Foundry IQ（机构知识层）',
        type: 'list',
        content: [
          '知识库（knowledge base）：顶层资源，带检索推理强度 minimal / low / medium',
          '知识源（knowledge sources）：SharePoint、Azure Blob、OneLake、Web、MCP、Azure SQL、File Search',
          'Agentic retrieval：查询规划 → 并行子查询 → 语义重排 → 带引用的抽取式答案',
          '权限感知检索 + 可追溯引用：每条答案可定位到权威来源',
          '底层由 Azure AI Search 提供检索基础设施',
        ],
      },
      {
        title: '官方能力：Web IQ（外部情报层）',
        type: 'list',
        content: [
          '新闻、图片、视频等时效性强的内容，结构化且自带引用',
          '面向低延迟 Agent 工作流（官方口径 p95 < 165ms）',
          '零数据保留（zero data retention）',
        ],
      },
      {
        title: '事件机制：Work IQ Listen 与其他事件源',
        type: 'list',
        content: [
          'Listen event subscriptions（public preview）：订阅「某件事发生了」，让 Agent 被动响应而非轮询',
          'Real-time meeting context：会议中的实时内容变更驱动 Agent 当下行动',
          'Long-running task 事件：多步任务推进到需要澄清或人工确认时回调',
          '人工审批（public preview）：在执行有后果的动作前暂停，等待 human approval',
          '本演示 mock 用 SSE 事件（thinking / tool_call / text_delta / done）模拟流式回传',
        ],
      },
      {
        title: '模块体系：核心能力清单',
        type: 'list',
        content: [
          'Microsoft IQ 四层：Work IQ / Fabric IQ / Foundry IQ / Web IQ',
          'Business Plugins：策划并治理可跨 Agent 复用的上下文与技能包',
          '350+ 第三方连接器 + 自有 MCP Server',
          'Microsoft 365 Agents SDK：CloudAdapter + aiohttp 宿主',
          'Microsoft Entra Agent ID：Agent 独立身份 + OBO + MSAL',
          'Azure AI Foundry：Model Router 与模型无关的模型管理',
          'OpenTelemetry → Application Insights：可观测与审计',
        ],
      },
    ],
  },
  knowledge: {
    title: '知识点：Microsoft IQ 核心概念速查',
    desc: '接入前先把这些概念过一遍，避免把微软的「上下文层」误当成 Agent 框架，也别把更多上下文塞给模型。',
    sections: [
      {
        title: '四层各管什么',
        type: 'infoCards',
        columnOrder: ['IQ 层', '一句话定位', '关键能力'],
        content: [
          { 'IQ 层': 'Work IQ', 一句话定位: '人怎么工作', 关键能力: '邮件 / 会议 / 文档 / 协作关系 + Retrieve + MCP 策略' },
          { 'IQ 层': 'Fabric IQ', 一句话定位: '业务怎么运转', 关键能力: 'OneLake 零拷贝 + 语义模型 + 本体 + 图引擎' },
          { 'IQ 层': 'Foundry IQ', 一句话定位: '知识怎么复用', 关键能力: '知识库 + 知识源 + agentic retrieval + 引用溯源' },
          { 'IQ 层': 'Web IQ', 一句话定位: '外部在发生什么', 关键能力: '低延迟新闻 / 图片 / 视频 + 可引用 + 零保留' },
        ],
      },
      {
        title: 'Fabric IQ 的三层结构',
        type: 'infoCards',
        columnOrder: ['组成', '定位', '关键字段 / 能力'],
        content: [
          { 组成: 'Ontology（运营智能）', 定位: '实体、关系、规则——跨语义模型的共享业务语言', '关键字段 / 能力': 'Entity · Property · Relationship · Data Binding · Metrics · Rules' },
          { 组成: 'Power BI 语义模型（商业智能）', 定位: '度量值（KPI）、层级、维度；可直接生成 Ontology', '关键字段 / 能力': 'DAX 度量值 · 层级 · 维度 · Metrics 引用' },
          { 组成: 'OneLake（统一数据）', 定位: '跨云与本地数据统一治理，是三层结构的地基', '关键字段 / 能力': 'Shortcut · 镜像 · 目录' },
        ],
      },
      {
        title: 'Fabric IQ：官方定义、消费方与要点',
        type: 'text',
        content: '官方定义：两个核心 item（Ontology + Power BI 语义模型），建立在 OneLake 之上。语义模型是 Fabric IQ 的正式组成部分，KPI 口径在这里定义，报表与 Agent 共用。常见消费方：Data Agent（自然语言问数）、Operations Agent（监控与行动）、Graph（关系遍历与影响分析）、Power BI 报表、Copilot Studio / Foundry Agent。',
      },
      {
        title: '整体架构：各组件如何协作',
        type: 'layers',
        lead: '自下而上：数据 → 语义 → Agent → 交互。Ontology 提供语义，Agent 生成并执行查询；Ontology 本身不执行查询。',
        items: [
          {
            tag: '统一数据',
            name: 'OneLake',
            points: [
              'Lakehouse / Warehouse：Delta 表，存批量 / 历史数据',
              'Eventhouse：KQL 数据库，存实时遥测',
              '接入方式：Import / DirectQuery / Direct Lake',
            ],
          },
          {
            tag: '商业智能',
            name: 'Power BI 语义模型',
            points: [
              'DAX 度量值（KPI）、层级、维度',
              '生成 Ontology、以 Metrics 引用',
              'KPI 口径在这里定义，报表与 Agent 共用',
            ],
          },
          {
            tag: '运营智能',
            name: 'Ontology',
            points: [
              'Entity · Property · Relationship · Data Binding · Metrics · Rules',
              '数据绑定：实体映射到 OneLake 表',
              '监控规则驱动 Operations Agent',
            ],
          },
          {
            tag: 'Agent 层',
            name: 'Data Agent · Operations Agent · Ontology MCP Server',
            points: [
              'Data Agent：问数，生成 SQL / KQL / DAX',
              'Operations Agent：Playbook 监控 · 推荐 · 行动',
              'Ontology MCP Server：向外部 Agent 暴露 Ontology',
            ],
          },
          {
            tag: '交互层',
            name: '业务用户与各类入口',
            points: [
              '业务用户：自然语言提问',
              'Teams：摘要推送 · 人工审批',
              'Copilot Studio / Foundry：外部 Agent 经 MCP 调用',
              'Actions：Operations Agent 推荐、Teams 批准后执行（Power Automate · Fabric Notebook）',
            ],
          },
        ],
      },
      {
        title: 'Data Agent：自然语言问数',
        type: 'steps',
        lead: 'Ontology 提供语义，Agent 生成并执行查询；Ontology 本身不执行查询。',
        items: [
          { title: '提问', desc: '用户以自然语言提问' },
          { title: '理解语义', desc: '借助 Ontology 理解实体、关系与业务含义' },
          { title: '选择数据源', desc: '根据数据绑定定位到具体表' },
          { title: '生成查询', desc: '生成 SQL / KQL / DAX' },
          { title: '执行与回答', desc: '底层数据源以用户本人权限执行' },
        ],
        note: '边界：Data Agent 只查询，不执行业务动作；权限沿用用户自身的数据访问权限。',
      },
      {
        title: '度量值、属性、关系：三者的区别',
        type: 'infoCards',
        columnOrder: ['对比维度', '描述对象', '是否存储', '随上下文变化', '回答的问题', '定义位置', 'APM 示例'],
        content: [
          { 对比维度: '度量值（Measure / KPI）', 描述对象: '一组记录的汇总结果', 是否存储: '不存，查询时由 DAX 现算', 随上下文变化: '会：按科室、月份、型号切分结果不同', 回答的问题: '多少、多快、多高', 定义位置: 'Power BI 语义模型（Ontology 中以 Metrics 引用）', 'APM 示例': 'MTTR、开机率、PM 完成率' },
          { 对比维度: '属性（Property）', 描述对象: '单个实体的一个特征', 是否存储: '通过数据绑定映射到列', 随上下文变化: '不会：一台设备的序列号就是一个值', 回答的问题: '它是什么样的？', 定义位置: 'Ontology 实体类型', 'APM 示例': '序列号、型号、磁体压力读数' },
          { 对比维度: '关系（Relationship）', 描述对象: '两个实体之间的连接', 是否存储: '映射到外键或关联表', 随上下文变化: '不会：设备 A 就属于科室 X', 回答的问题: '它和谁有关？', 定义位置: 'Ontology 关系类型', 'APM 示例': '设备安装在科室 X；工单针对设备' },
        ],
      },
      {
        title: '属性值 vs 度量值：举例',
        type: 'text',
        content: '度量值回答「算出来是多少」，属性和关系回答「它是什么、和谁有关」。举例：「磁体压力 = 4.2 psi」是属性值；「本月压力超标设备占比 3%」是度量值。',
      },
      {
        title: '映射到自建 APM Agent 架构（分层类比）',
        type: 'infoCards',
        columnOrder: ['层', '自建 APM 方案', 'Microsoft 对应'],
        content: [
          { 层: 'Agent 编排', '自建 APM 方案': 'AgentScope Java', 'Microsoft 对应': 'Foundry Agent Service / Agent Framework' },
          { 层: '非结构化知识', '自建 APM 方案': 'WeKnora (MCP)', 'Microsoft 对应': 'Foundry IQ Knowledge Base' },
          { 层: '切块 / Embedding', '自建 APM 方案': 'bge-m3 + 自建流水线', 'Microsoft 对应': 'Indexing Pipeline（托管）' },
          { 层: '检索 / 重排', '自建 APM 方案': 'Hybrid + Reranker', 'Microsoft 对应': 'Agentic Retrieval + Semantic Rerank' },
          { 层: '存储', '自建 APM 方案': 'PostgreSQL + 向量库', 'Microsoft 对应': 'Azure AI Search' },
          { 层: '业务实体 / 本体', '自建 APM 方案': 'Ontology 层（规划中）', 'Microsoft 对应': 'Fabric IQ' },
          { 层: '权限', '自建 APM 方案': '自建 metadata 过滤', 'Microsoft 对应': 'Entra + ACL + Purview' },
        ],
      },
      {
        title: '类比口径说明',
        type: 'text',
        content: '上表为功能层面的架构类比，非一一等价：WeKnora、bge-m3 等为自建方案的组成组件，Microsoft 侧多为托管服务。迁移评估时按层比较能力与成本，不做逐行替换承诺。',
      },
      {
        title: '身份与治理',
        type: 'list',
        content: [
          '每个 Agent 有独立 Entra Agent ID（服务主体 + 邮箱），不共用管理员账号',
          '通过 OBO（On-Behalf-Of）流用 MSAL 获取限定范围的令牌',
          'MCP 细粒度策略按路径 / 受众 / 受信应用限权，而非租户级开关',
          'Purview 标签与权限随上下文继承，审计链路可追溯到人类责任人',
        ],
      },
      {
        title: '前后端边界（照搬本项目 AG-UI/A2UI 约定）',
        type: 'list',
        content: [
          'frontend/ 不得 import 任何服务端代码或业务数据',
          '业务意图、关键词表、回答模板一律由后端下发，前端只渲染',
          'threadId / runId / surfaceId 由服务端分配，前端不得自造',
          '换真后端时只改端点地址，页面代码一行不改',
        ],
      },
      {
        title: '关键能力对照（当前页高亮）',
        type: 'frameworkCompare',
        variant: 'capability',
        current: 'msiq',
      },
    ],
  },
  official: {
    title: '官网详解：官方定义 / 三层结构原理 / 逐行注释代码 / 使用规则 / 避坑',
    desc: '按官方资料逐项核对的六段式详解：官方定义与出处、设计原理、API/概念速查、带逐行注释代码、使用规则（推荐/禁止）、常见坑与排查。所有内容集中在 src/components/OfficialGuide/data.js，一处修改六页同步。',
    sections: [
      {
        title: '官方定义 / 设计原理 / 注释代码 / 使用规则 / 避坑（六段式）',
        type: 'officialGuide',
        tech: 'msiq',
      },
    ],
  },
  faq: {
    title: '注意点 · 常见问题',
    desc: '把 Microsoft IQ 当框架接入时最容易踩的坑，以及排查思路。',
    sections: [
      {
        title: '它不是 Agent 框架',
        type: 'text',
        content: 'Microsoft IQ 是给 Agent 提供上下文的平台层，本身不定义 ReAct 循环。真正跑推理的是你用 Copilot Studio / Microsoft Foundry / GitHub Copilot 构建的 Agent。前端接的是「Agent 运行」接口，不是「IQ 查询」接口。',
      },
      {
        title: '别把所有上下文都塞给模型',
        type: 'text',
        content: '范式已从「尽量多塞 token 让模型自己挑」转为「只给最相关的数据」。Agent 只消费它需要的 IQ 层（最小权限原则），既提升答案质量又压低计算成本。',
      },
      {
        title: '别绕单一模型设计',
        type: 'text',
        content: '模型会快速迭代甚至下架。用 Model Router 做模型无关设计，避免把架构绑死在某个具体模型上形成技术债。',
      },
      {
        title: 'GA 是伞形口径，各层成熟度不同',
        type: 'text',
        content: 'Microsoft IQ 整体 GA，但并非每层全部 GA：Work IQ 的 Memory / Listen / 人工审批仍是 public preview，Fabric IQ 本体仍是 preview。上线前按你用到的具体能力核对官方文档标注，别用「整体 GA」做承诺。',
      },
      {
        title: 'SSE 流式读取',
        type: 'text',
        content: '前端用 TextDecoder 流式解码并处理尾部 flush；生产环境后端加 X-Accel-Buffering: no，避免代理层缓冲导致流式失效。不要依赖 Buffer（浏览器不存在）。',
      },
      {
        title: '前端跨域',
        type: 'text',
        content: '统一后端 :8100 经 Vite 代理同域下发 /api/msiq/*，无需处理跨域；生产环境用 Nginx 反代同域下发前端 dist 与后端 API。仓库内 agentscope-backend（:8000）仅作独立调试备选，已将 CORS 限定到 :5173。',
      },
      {
        title: '会话隔离',
        type: 'text',
        content: 'threadId / surfaceId 必须由后端下发并校验，前端不得自造（thr_local_* 仅作兜底占位）。多用户场景下这一点是安全底线。',
      },
      {
        title: '常见问题 Q&A',
        type: 'list',
        content: [
          'Q：前端能直接调 Microsoft Graph / Foundry 吗？ A：演示里不能也不该。生产由后端持有身份与令牌，前端只走自己的 /api/msiq/* 接口。',
          'Q：需要单独启动后端吗？ A：演示需要。Vite dev 只负责前端，mock 后端另起进程（uvicorn main:app）。',
          'Q：能复用现有 mock 机制吗？ A：能。当前 back-AI（:8100）为四个框架前缀注册了同一套 catalog/session/run mock，msiq 是其中之一，前端零业务数据。',
          'Q：Work IQ 和 Fabric IQ 会不会重复？ A：不会。前者管「人怎么工作」的协作上下文，后者管「业务怎么运转」的语义数据，互补而非重叠。',
        ],
      },
    ],
  },
  deploy: {
    title: '部署方式',
    desc: '从本地开发到生产环境，Microsoft IQ 演示前端与 mock 后端（以及真接入时的宿主）的部署路径。',
    sections: [
      {
        title: '本地开发（并行运行）',
        type: 'list',
        content: [
          '后端：统一 back-AI（cd 个人项目基本框架/back-AI && uvicorn main:app --port 8100）；仓库内 agentscope-backend（:8000）仅作独立调试备选',
          '前端：env -u NODE_OPTIONS CODEBUDDY_SAFE_DELETE_ENABLED=0 npm run dev（本项目，:5173）',
          '前端通过 Vite proxy 将 /api/msiq/* 代理到 http://localhost:8100',
        ],
      },
      {
        title: 'Docker 部署（mock 后端）',
        type: 'code',
        content: `FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
EXPOSE 8000
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]`,
      },
      {
        title: '生产环境（真接入 Microsoft IQ）',
        type: 'list',
        content: [
          '用 Microsoft 365 Agents SDK（CloudAdapter + aiohttp）托管 Agent，原生对接 Outlook / Teams / 自定义端点',
          '为每个 Agent 配 Entra Agent ID，用 OBO + MSAL 取最小权限令牌，并按 MCP 策略限定访问范围',
          '把上下文、技能与权威源策划成 Business Plugin，跨 Agent / 团队 / 平台复用',
          '用 OpenTelemetry → Application Insights 做步骤追踪与审计，涉及后果的动作走人工审批',
          'Nginx 反代同域下发前端 dist 与后端 API，API Key / 租户凭据用环境变量注入，严禁写死',
        ],
      },
      {
        title: '与本项目 CI 门禁的关系',
        type: 'text',
        content: '本项目前端已有 GitHub Actions + Gitee Go 双 CI（.workflow/code-safety.yml）。后端如纳入同一仓库，建议另加 Python lint/test 步骤，不与前端构建强耦合；页面 meta 由 src/lib/pageMeta.js 集中注册表写入 head，新增路由必须登记，单测会双向校验。',
      },
    ],
  },
}
