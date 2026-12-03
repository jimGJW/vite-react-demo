/**
 * OfficialGuide 数据真源：六套 Agent / UI 技术的官网级详解。
 * ================================================================
 * 每套技术统一六段式：官方定义 + 出处 / 设计原理 / API 速查卡 / 带注释代码 / 使用规则 do-don't / 常见坑。
 * 所有内容来自官方站点或论文，source 字段给出处；HaenessAgent 无公开官网，如实标注为 Harness 工程范式，
 * 不编造官方 URL。纯数据文件，无 React，可被单测直接 import。
 *
 * 消费方：
 *   - 四个 Demo 页经 RichSections 的新 type 'officialGuide' 渲染（传 tech key）；
 *   - AguiDemo / A2uiDemo 文档页新增「官网详解」页签直接渲染。
 */

export const OFFICIAL_GUIDES = {
  agentscope: {
    name: 'AgentScope',
    source: '官方文档 doc.agentscope.io · Key Concepts / Tool / MCP / A2A 章节',
    url: 'https://doc.agentscope.io/tutorial/quickstart_key_concept.html',
    definition: {
      tagline: '以开发者为中心的多智能体框架，v2 用「状态 / 消息 / 工具 / Agent / Formatter」五个概念搭起全部工程能力。',
      points: [
        'State：对象运行时快照。Agent、memory、long-term memory、toolkit 都是有状态对象，通过 state_dict / load_state_dict 支持嵌套状态管理——对象初始化与状态恢复分离。',
        'Message：基础数据结构，四处复用——Agent 间交换信息、UI 展示、存入 memory、作为与不同 LLM API 之间的统一中介。',
        'Tool：任何可调用对象都是工具——函数 / 偏函数 / 实例方法 / 类方法 / 静态方法 / 带 __call__ 的实例；可同步可异步、可流式可非流式。',
        'Agent：AgentBase 抽象三个核心动作 reply（收消息并回应）/ observe（收消息不回应）/ print（输出）；ReActAgent 再把 reply 拆成 _reasoning（想+生成工具调用）与 _acting（执行工具）两阶段。',
        'Formatter：LLM 兼容核心，负责把消息对象转成各 LLM API 要求的格式，还能做 prompt 工程、截断、消息校验。注意 formatter 里的「multi-agent」指一条消息里有多个身份（role 无法区分），不等于多智能体编排。',
      ],
    },
    principles: [
      { title: '状态与初始化解耦', text: 'load_state_dict / state_dict 让对象初始化后能恢复到任意历史状态，且父子对象的状态管理可嵌套串联——这是会话恢复、断点续跑的地基。' },
      { title: 'ReAct 两阶段', text: 'reasoning 阶段调 LLM 生成思考与工具调用，acting 阶段执行工具函数。把「想」和「做」拆开，才可能对 acting 阶段单独做中断、钩子与流式处理。' },
      { title: 'Toolkit 统一工具执行', text: '从函数 docstring 自动生成 JSON Schema，统一处理同步 / 异步 / 流式 / 中断 / 分组。call_tool_function 一律返回异步 generator，调用方写法统一。' },
    ],
    apiCards: {
      columnOrder: ['API', '作用', '使用规则'],
      content: [
        { API: 'register_tool_function', 作用: '注册工具，docstring 自动转 JSON Schema', 使用规则: '参数说明写在 Args: 里；可配 preset_kwargs 隐藏密钥' },
        { API: 'get_json_schemas', 作用: '导出当前激活工具组的 schema', 使用规则: '只有激活组的工具可见；basic 组永远激活' },
        { API: 'call_tool_function', 作用: '执行 ToolUseBlock，返回异步 generator', 使用规则: '即使工具非流式也要 async for 遍历' },
        { API: 'set_extended_model', 作用: '用 Pydantic 模型给 schema 动态加字段', 使用规则: '被扩展的函数必须接收 **kwargs' },
        { API: 'create_tool_group / update_tool_groups', 作用: '建组、激活 / 停用组', 使用规则: '只激活当前任务需要的组，用完立即关，省 context' },
        { API: 'reset_equipped_tools', 作用: '元工具：让 Agent 自己管理组开关', 使用规则: '每次调用是「绝对最终状态」，未设 True 的组全关，不是增量' },
      ],
    },
    code: {
      title: '带注释示例：注册工具 → 隐藏密钥 → 分组 → 执行（Python）',
      lang: 'python',
      body: `# 1) 工具函数：返回值必须是 ToolResponse；docstring 会被自动解析成 schema
async def my_search(query: str, api_key: str) -> ToolResponse:
    """A simple example tool function.
    Args:
        query (str): 搜索关键词。
        api_key (str): 鉴权密钥。
    """
    return ToolResponse(content=[TextBlock(type="text", text=f"搜索 {query}")])

toolkit = Toolkit()
# 2) preset_kwargs 把 api_key 预设掉：schema 里不再暴露它，模型看不到密钥
toolkit.register_tool_function(my_search, preset_kwargs={"api_key": "xxx"})
schemas = toolkit.get_json_schemas()   # required 只剩 query

# 3) 工具分组：basic 组永远激活；其他组要显式 update_tool_groups 才可见
toolkit.create_tool_group(group_name="browser_use", active=False,
                          notes="1. 用 navigate 打开页面；2. 需要登录时向用户要凭据")
toolkit.register_tool_function(navigate, group_name="browser_use")
toolkit.update_tool_groups(group_names=["browser_use"], active=True)

# 4) 执行：入参是 ToolUseBlock，返回统一异步 generator（非流式也要 async for）
res = await toolkit.call_tool_function(
    ToolUseBlock(type="tool_use", id="123", name="my_search", input={"query": "AgentScope"}))
async for tool_response in res:
    print(tool_response)   # is_interrupted 为真说明被用户中断`,
    },
    rules: {
      do: [
        'docstring 按 Args: 写清每个参数——schema 的描述直接从这里生成，写得含糊模型就会乱传参。',
        '密钥 / token 用 preset_kwargs 注入，别让它出现在模型可见的 schema 里。',
        '工具组「按需激活、用完即关」，并把 get_activated_notes() 拼进 system prompt。',
        '中断处理放在 acting 阶段：只有异步工具函数能被 asyncio cancellation 中断。',
      ],
      dont: [
        '别以为 reset_equipped_tools 是增量开关——它是全量设置，漏写的组会被关掉。',
        '别指望同步工具函数能被中断——asyncio cancellation 对同步函数无效，要在 Agent 层处理。',
        '别给非 **kwargs 的函数 set_extended_model——新增字段传不进去。',
        '别把 formatter 的「multi-agent」当成多智能体编排——前者是消息里多身份，后者是工作流。',
      ],
    },
    pitfalls: [
      { title: '流式工具被中断丢内容？', text: '不会丢。Toolkit 把中断消息附加到「前一个 chunk」上：chunk0 只有已产出内容，末 chunk 带 is_interrupted=True 与系统提示，Agent 能看到中断前结果。' },
      { title: 'MCP 细节在哪？', text: 'Tool 页只给链接，具体接入要看独立的 MCP 章节；A2A Agent 同样有专门章节。别在本页找配置示例。' },
      { title: '文档示例组名拼写不一致', text: '官方页面创建的是 browser_use，reset_equipped_tools 示例里写成 browser_user——实际以注册时的 group_name 和 schema 字段为准。' },
    ],
  },

  react: {
    name: 'ReActAgent',
    source: '论文 ReAct: Synergizing Reasoning and Acting in Language Models（Yao et al., arXiv:2210.03629, ICLR 2023）',
    url: 'https://arxiv.org/abs/2210.03629',
    definition: {
      tagline: '让大模型交错生成「推理轨迹」与「任务动作」：推理负责规划/跟踪/更新方案并处理异常，行动负责对接外部知识源或环境拿新信息。',
      points: [
        'Thought（推理）： induces / tracks / updates action plan，并处理异常——不是把思维链一次性吐完。',
        'Action（行动）：生成任务专用动作，对接 Wikipedia API / 环境 / 工具，把外部信息取回来。',
        'Observation（观察）：动作结果回填上下文，成为下一轮推理的输入。',
        'Final Answer：推理收敛后输出最终答案，循环结束。',
        '论文实测：HotpotQA / FEVER 上通过与简单 Wikipedia API 交互，缓解了 CoT 的幻觉与错误传播；ALFWorld / WebShop 上比模仿学习与强化学习高 34% / 10% 绝对成功率，且只用 1~2 个 in-context 示例。',
      ],
    },
    principles: [
      { title: '推理与行动协同', text: '纯推理（CoT）无法验证事实、会错误传播；纯行动缺少计划与异常处理。ReAct 让两者交错：推理决定下一步动作，动作结果反过来修正推理。' },
      { title: '可解释与可信', text: '产出的是「人类可读的任务解决轨迹」——哪一步查了什么、为什么改主意都写在 Thought 里，比无推理轨迹的基线更好审计。' },
      { title: '可中断的单步循环', text: '每一轮 Thought→Action→Observation 都是一次可观察、可暂停、可接管的边界，这正是 HITL 与流式事件能插入的位置。' },
    ],
    apiCards: {
      columnOrder: ['环节', '产出', '工程约束'],
      content: [
        { 环节: 'Thought', 产出: '自然语言推理 + 下一步决策', 工程约束: '以 thinking 事件流式下发，前端折叠展示，不并入正文' },
        { 环节: 'Action', 产出: '工具名 + 结构化参数', 工程约束: '参数按 toolCallId 分片，拼完再 parse；不边拼边执行' },
        { 环节: 'Observation', 产出: '工具返回值', 工程约束: '过长要截断/摘要再入上下文，否则几轮就爆窗口' },
        { 环节: '终止', 产出: 'Final Answer / 最大步数兜底', 工程约束: '必须有显式终止条件，死循环要能熔断' },
      ],
    },
    code: {
      title: '带注释示例：ReAct 提示模板 + 单步循环（伪代码，逐行讲清）',
      lang: 'text',
      body: `# ReAct 提示模板：用少量示例规定「思考→行动→观察」的交错节奏
Question: 杠铃在哪个房间？
Thought 1: 我需要先找杠铃，可能在健身房。
Action 1: find[杠铃]              # 动作对接环境/知识库，不是空想
Observation 1: 健身房有杠铃。       # 观察回填，成为下一轮推理输入
Thought 2: 已知位置，可以直接作答。
Action 2: finish[健身房]           # 收敛动作 → 结束循环

# 单步循环（工程侧）
state = init(question)
for step in range(MAX_STEPS):        # ① 必须有上限，防死循环
    thought = llm.reason(state)      # ② reasoning：产出推理与下一步决策
    emit("thinking", thought)        #    流式下发，前端折叠展示
    if thought.is_final:             # ③ 收敛判定优先于执行
        return thought.answer
    call = parse_action(thought)     # ④ action：解析工具名与参数
    if repeated(call.signature):     # ⑤ 检测重复调用签名，提前熔断
        return force_converge(state)
    result = tools.run(call)         # ⑥ acting：真正执行工具
    observation = compress(result)   # ⑦ 截断/摘要，防观察爆上下文
    state.append(thought, call, observation)
return timeout_answer(state)         # ⑧ 跑满步数也要兜底作答`,
    },
    rules: {
      do: [
        '给循环设三重终止：最大步数 + 重复调用签名检测 + 连续工具失败熔断。',
        'Observation 入上下文前先压缩：只保留关键字段，长文本摘要。',
        '把 Thought 作为 thinking 事件单独下发，前端折叠展示，别混进正文。',
        '参数分片按 toolCallId 归并，拼成完整 JSON 再执行。',
      ],
      dont: [
        '别把「思考」当成一次性 CoT 全部吐完——ReAct 的价值在交错与随时修正。',
        '别让工具报错裸奔回模型——附修正提示，连续失败直接熔断，否则会反复用错参数。',
        '别省略终止条件——没有上限的运行会烧 token 且永远不返回。',
      ],
    },
    pitfalls: [
      { title: '为什么比纯 CoT 幻觉少？', text: '论文结论：CoT 的错误会在推理链里层层传播；ReAct 每步都能通过 Action 访问外部权威源（如 Wikipedia API）拿到真实 Observation 来纠偏。' },
      { title: '「推理」要不要展示原文思维链？', text: '不展示原始 CoT。AG-UI 的 REASONING_* 事件展示的是推理摘要/步骤，且支持 REASONING_ENCRYPTED_VALUE——客户端只透明保存转发，不解密。' },
      { title: 'THINKING_* 事件还能用吗？', text: 'AG-UI 已弃用 THINKING_* 系列（1.0 移除），统一改用 REASONING_* 对应事件。' },
    ],
  },

  haeness: {
    name: 'HaenessAgent',
    source: '无公开官网 / 官方框架文档；按业界 Harness Engineering 范式讲解（Agent = Model + Harness；参考 Agent Harness Engineering: A Survey, 2025）',
    url: '',
    definition: {
      tagline: '说明：这不是一个有公开官网的框架。市面上同名的是 Harness 这一「驾驭层」工程范式——本演示页用它指代「轻量插件式工具 + 轻量编排」的自建运行时，以下按 Harness 范式讲通用规则，不冒充任何官方 API。',
      points: [
        '核心公式：Agent = Model（大脑，负责推理/规划/生成）+ Harness（身体/神经系统，负责调度、约束、恢复、审计）。',
        'Harness vs Framework：Framework（如 LangChain）是地基与工具箱；Harness 是带装修的房子/操作系统——内置最佳实践、开箱即用、更有主张。',
        '「一切皆插件」：LLM 调用、Session 管理、上下文压缩、工具执行、Skill 加载都作为插件挂到核心容器上，容器只管依赖注入与生命周期。',
        '三次重心迁移：Prompt Engineering（优化模型输入）→ Context Engineering（管好模型看见什么）→ Harness Engineering（管好模型怎么跑）。',
      ],
    },
    principles: [
      { title: 'ETCLOVG 七层', text: '综述把商用 Agent 的外层拆成七层：Execution（沙箱运行环境）· Tooling（工具接口协议）· Context（上下文与记忆）· Lifecycle（生命周期编排）· Observability（全链路可观测）· Verification（验证评估溯源）· Governance（安全权限治理）。' },
      { title: '思考与执行解耦', text: '模型只管理解意图、规划步骤、生成输出；Harness 负责把意图翻译为真实动作——找工具、校验参数、执行、格式化回传。两侧用标准化消息协议协作。' },
      { title: '评估要 trace-native', text: '长任务结果受模型/提示词/工具/沙箱/重试/权限多重影响，只看通过率会失真。要留存完整轨迹（模型输出、工具交互、环境变更、重试、资源损耗）做溯源式评估。' },
    ],
    apiCards: {
      columnOrder: ['层', '职责', '本演示对应'],
      content: [
        { 层: 'Execution', 职责: '沙箱、资源边界、运行载体', 使用规则: '本演示为 mock，工具在后端进程内执行' },
        { 层: 'Tooling', 职责: '统一工具描述/检索/调用', 使用规则: 'Tool Registry，前端只经 /run 转发，不直连工具' },
        { 层: 'Context', 职责: '会话态 + 长期记忆 + 压缩', 使用规则: 'Session/Thread 由后端下发 threadId' },
        { 层: 'Lifecycle', 职责: '单/多轮编排、规划执行复盘', 使用规则: 'Workflow(DAG) + HITL 挂起 /resume' },
        { 层: 'Observability', 职责: 'trace/成本/时延/失败诊断', 使用规则: 'thinking/tool_call/text_delta/done 事件流' },
        { 层: 'Verification', 职责: '区分模型/工具/上下文/环境故障', 使用规则: '靠事件检查器与客户端日志定位' },
        { 层: 'Governance', 职责: '权限、审批、审计红线', 使用规则: '有后果动作挂在 HITL 审批之后' },
      ],
    },
    code: {
      title: '带注释示例：插件式 Harness 容器 + HITL 挂起（伪代码）',
      lang: 'python',
      body: `# Harness 容器：只做依赖注入与生命周期，能力全部由插件挂载
class Harness:
    def __init__(self):
        self.plugins = {}          # 一切皆插件：LLM / session / 工具 / 记忆
    def use(self, name, plugin):   # 挂载插件
        self.plugins[name] = plugin

h = Harness()
h.use("llm", model)                # 模型插件：只负责Think
h.use("tools", ToolRegistry())     # 工具插件：负责Act，前端不直连
h.use("memory", SessionStore())    # 会话插件：threadId 由服务端分配

# 执行循环：思考与执行解耦，关键节点可挂起
for step in range(MAX_STEPS):
    plan = h.plugins["llm"].think(state)       # ① 模型只出计划
    if plan.needs_human:                       # ② Governance：有后果的动作先审批
        snapshot = state.snapshot()            #    保存快照，保证 /resume 幂等
        suspend(plan, snapshot)                #    真挂起，等待人工决策
        break
    result = h.plugins["tools"].run(plan.call) # ③ Harness 负责找工具、校验、执行
    state.observe(normalize(result))           # ④ 格式化回传给模型
    trace.record(step, plan, result)           # ⑤ Observability：全链路留痕`,
    },
    rules: {
      do: [
        '把有外部后果的动作（写库、发通知、下单）挂在 HITL 审批之后。',
        '挂起时保存状态快照，/resume 从挂起点续跑且幂等可重试。',
        '全链路留 trace：模型输出、工具调用、重试、成本、时延都要记录。',
        '能力用插件挂载，容器只管生命周期——换模型/换工具不动主循环。',
      ],
      dont: [
        '别把「Harness」当成某个官方 SDK 去搜文档——它是范式，不是单一产品。',
        '别只按最终通过率评估 Agent——要看轨迹质量与资源成本（trace-native）。',
        '别无限加控制层：模型变强后要评估每个 wrapper 是否还必要，该删就删。',
      ],
    },
    pitfalls: [
      { title: '和 AgentScope / ReActAgent 的边界？', text: 'AgentScope 是具体框架（有 SDK 与 Service 层）；ReActAgent 是推理模式；Harness 是外层工程范式。本演示页的 HaenessAgent 用 Harness 范式指代轻量自建运行时，不要当成真实官网产品。' },
      { title: '成本 / 效果 / 时延三角', text: '沙箱隔离、细粒度权限、全链路日志提升安全但抬高开销；更多工具与记忆拓宽能力也放大误调用/注入风险。没有免费午餐，按场景取舍。' },
    ],
  },

  msiq: {
    name: 'Microsoft IQ',
    source: '微软官方 Microsoft Learn · Microsoft IQ / Fabric IQ 文档 + 培训材料',
    url: 'https://learn.microsoft.com/en-us/fabric/iq/overview',
    definition: {
      tagline: 'Microsoft IQ 是微软技术栈的「企业智能层」，不是单个产品也不是 Agent 框架，由四层上下文组成：Work / Fabric / Foundry / Web IQ。',
      points: [
        'Work IQ：人怎么工作——邮件、会议、文档、协作关系；含 Retrieve、业务应用、实时会议上下文、细粒度 MCP 策略。',
        'Fabric IQ：业务怎么运转——基于 OneLake 的分析/实时/运营数据，用本体与语义模型把表与字段提升为业务概念。',
        'Foundry IQ：机构知识怎么复用——知识库 + 知识源 + agentic retrieval，带权限裁剪与引用溯源。',
        'Web IQ：外部世界在发生什么——低延迟、可引用、零数据保留的开放 Web 上下文。',
        'Fabric IQ 官方三层：统一数据（OneLake）→ 商业智能（Power BI 语义模型）→ 运营智能（Ontology，preview）；通过 ontology 与 semantic model 两个核心 item 交付。',
      ],
    },
    principles: [
      { title: '数据 ≠ 业务语言', text: '官方原话：组织在表与 schema 层面工作（给机器看的结构），却靠客户/货运/资产这些业务概念运转。Fabric IQ 把数据「抬升」到业务语言，人与 Agent 才能用业务概念推理决策。' },
      { title: '语义模型与本体互补', text: '语义模型提供可信 KPI（度量值/层级/维度）；本体定义共享业务词汇（实体/属性/关系/规则/指标）并绑定实时数据。可从生产中的语义模型直接生成本体，保证术语一致。' },
      { title: '最小权限上下文', text: 'Agent 只消费它需要的 IQ 层与范围，Purview 标签与权限随上下文继承，审计可追溯到人类责任人——不是把所有上下文一股脑塞给模型。' },
    ],
    apiCards: {
      columnOrder: ['IQ workload item', '官方定位', '使用规则'],
      content: [
        { 'IQ workload item': 'Ontology (preview)', 官方定位: '共享业务词汇：实体类型/属性/关系/规则/指标，绑定实时数据', 使用规则: '可从头建，或从语义模型生成，或从 RDF/OWL 导入' },
        { 'IQ workload item': 'Power BI semantic model', 官方定位: '可信 KPI 与交互报表', 使用规则: '度量值/层级/维度在此定义，报表与 Agent 共用' },
        { 'IQ workload item': 'Graph', 官方定位: '节点/边/遍历，存与查连接数据', 使用规则: '用于影响链、依赖、最短路径；与本体集成可视化' },
        { 'IQ workload item': 'Data agent', 官方定位: '连接 Fabric 数据源，回答自然语言问题', 使用规则: '基于语义模型与本体 grounding，可发布到 M365/Foundry/Copilot Studio' },
        { 'IQ workload item': 'Operations agent', 官方定位: '监控实时数据、推荐治理过的业务动作', 使用规则: '检测异常并触发受控响应' },
        { 'IQ workload item': 'Planning', 官方定位: '在同一数据底座上协作做计划/预测', 使用规则: '连接已有语义模型，维度与度量流入计划表' },
      ],
    },
    code: {
      title: '带注释示例：本体定义 + 数据绑定 + Data Agent 问数（示意 JSON）',
      lang: 'json',
      body: `{
  // ① 本体：把业务概念声明一次，跨报表/Agent 复用
  "ontology": {
    "entityTypes": [{
      "name": "Device",                 // 设备实体
      "properties": ["serialNo", "model"],
      "metrics": ["MTTR", "uptime"]     // 指标引用语义模型的 DAX 度量值
    }],
    "relationships": ["Device installedIn Department"],  // 关系供图遍历
    "rules": ["磁体压力 > 5psi 视为异常"]                // 自然语言业务逻辑
  },
  // ② 数据绑定：实体属性映射到 OneLake 的 Delta 表列
  "dataBindings": {
    "Device.serialNo": "lakehouse.devices.serial_no",
    "Device.magnetPressure": "eventhouse.telemetry.pressure"
  },
  // ③ Data Agent 问数链路：Ontology 给语义 → Agent 生成查询 → 用户权限执行
  "queryFlow": [
    "用户自然语言提问",
    "Ontology 理解实体/关系/业务含义（Ontology 本身不执行查询）",
    "按数据绑定定位具体表",
    "生成 SQL / KQL / DAX",
    "以用户本人权限在底层数据源执行并返回"
  ]
}`,
    },
    rules: {
      do: [
        '业务概念（如 Customer / Device）只声明一次，跨报表、Agent、应用复用。',
        '从生产中的 Power BI 语义模型生成本体，保持 KPI 口径一致。',
        '本体建好后可选生成内置图模型，用来回答关系型问题（影响链、溯源）。',
        '按具体能力核对官方 GA 标注——整体 GA 不等于每层每个功能都 GA。',
      ],
      dont: [
        '别把 Microsoft IQ 当 Agent 框架——它不定义 ReAct 循环，真正推理的是宿主 Agent。',
        '别把所有上下文塞给模型——按最小权限只消费需要的 IQ 层。',
        '别用「整体 GA」承诺具体功能——Ontology、semantic views 仍是 preview。',
        '别让 Data Agent 执行业务动作——它只查询，且按用户本人权限执行。',
      ],
    },
    pitfalls: [
      { title: '整体 GA ≠ 全部 GA', text: 'Microsoft IQ 是伞形口径：Work IQ 的 Memory / Listen / 人工审批仍是 public preview，Fabric IQ 的 Ontology 与 semantic views 仍是 preview。上线前按用到的具体能力核对。' },
      { title: '语义视图能生成本体吗？', text: '当前 preview 不支持从「语义视图生成的语义模型」再生成本体。要从语义模型引导本体，需用常规 Power BI 语义模型。' },
      { title: 'OneLake 是 IQ workload 的 item 吗？', text: '不是显式 item，但所有 IQ workload 的 item 都依赖并原生交互 OneLake 数据表——它是整个体系的地基。' },
    ],
  },

  agui: {
    name: 'AG-UI',
    source: '官方文档 docs.ag-ui.com · Overview / Events 章节',
    url: 'https://docs.ag-ui.com/concepts/events',
    definition: {
      tagline: 'AG-UI（Agent–User Interaction Protocol）是开放、轻量、基于事件的协议，标准化「用户前端应用 ↔ 任意 Agent 后端」的连接。',
      points: [
        '三大开放协议分工：AG-UI 管 Agent↔用户（事件流）；MCP 管 Agent↔工具/数据（Anthropic 提出）；A2A 管 Agent↔Agent（Google 提出）。',
        '协议描述的是事件流，不是渲染目标——客户端可以是 Web、终端、移动端或聊天平台。',
        '所有事件共享基础字段：type（wire name）、timestamp、rawEvent、metadata（开放 key，last-write-wins 合并）、subagentRunId（归因）。',
        'wire name 用大写下划线（如 RUN_STARTED），页面正文用 PascalCase（RunStarted）——查协议要对 wire name。',
      ],
    },
    principles: [
      { title: '为什么不用普通 REST', text: 'Agent 长运行且流式产出中间结果、非确定性地控制 UI、同时混用结构化与非结构化 IO、还会递归调用子 Agent——这些是 request/response 模型 cover 不住的。AG-UI 建在 HTTP/WebSocket 之上做抽象层。' },
      { title: '三类事件流模式', text: 'Start-Content-End（文本/工具/推理的流式内容）· Snapshot-Delta（状态同步，快照打底、补丁增量）· Lifecycle（RUN_STARTED 开始，RUN_FINISHED/RUN_ERROR 结束）。' },
      { title: 'CHUNK 是便利事件', text: 'TEXT_MESSAGE_CHUNK / TOOL_CALL_CHUNK / REASONING_MESSAGE_CHUNK 由客户端流转换器自动展开成 start→content→end，切换 ID 或流结束时自动收尾。' },
    ],
    apiCards: {
      columnOrder: ['事件分组', '代表 wire name', '前端该做什么'],
      content: [
        { 事件分组: 'Lifecycle', '代表 wire name': 'RUN_STARTED / RUN_FINISHED / RUN_ERROR', 前端该做什么: '建 run 上下文、初始化 loading；错误时保留已渲染内容给重试' },
        { 事件分组: 'Text Message', '代表 wire name': 'TEXT_MESSAGE_START/CONTENT/END', 前端该做什么: '按 messageId 建消息、delta 按序追加、END 去光标' },
        { 事件分组: 'Tool Call', '代表 wire name': 'TOOL_CALL_START/ARGS/END/RESULT', 前端该做什么: '按 toolCallId 建卡、参数 JSON 片段拼完再 parse' },
        { 事件分组: 'State', '代表 wire name': 'STATE_SNAPSHOT / STATE_DELTA / MESSAGES_SNAPSHOT', 前端该做什么: '快照整体替换状态；delta 按 RFC 6902 顺序打补丁' },
        { 事件分组: 'Reasoning', '代表 wire name': 'REASONING_START / _MESSAGE_CONTENT / REASONING_END', 前端该做什么: '开「思考中」区折叠展示，不并入正文' },
        { 事件分组: 'Subagent', '代表 wire name': 'SUBAGENT_STARTED / FINISHED / ERROR', 前端该做什么: '按 subagentRunId 归因；一次调用一个 ID，不可复用' },
        { 事件分组: 'Special', '代表 wire name': 'RAW / CUSTOM', 前端该做什么: 'RAW 透传外部事件；CUSTOM 自定义扩展，团队需文档化 name/value' },
      ],
    },
    code: {
      title: '带注释示例：SSE 事件流 + 前端按 ID 归并（逐行讲清）',
      lang: 'text',
      body: `# —— 后端：SSE 逐行下发，每个事件一个 type ——
data: {"type":"RUN_STARTED","threadId":"thr_1","runId":"run_9"}   # ① run 边界起点
data: {"type":"STEP_STARTED","stepName":"query"}                  # ② 可选步骤，可多次
data: {"type":"TEXT_MESSAGE_START","messageId":"m1","role":"assistant"}
data: {"type":"TEXT_MESSAGE_CONTENT","messageId":"m1","delta":"正在"} # ③ delta 按序拼
data: {"type":"TEXT_MESSAGE_CONTENT","messageId":"m1","delta":"查询"}
data: {"type":"TEXT_MESSAGE_END","messageId":"m1"}                # ④ 同 ID 收尾
data: {"type":"TOOL_CALL_ARGS","toolCallId":"tc1","delta":"{\\"q\\":"} # ⑤ 参数是 JSON 片段
data: {"type":"TOOL_CALL_ARGS","toolCallId":"tc1","delta":"\\"订单\\"}"}
data: {"type":"TOOL_CALL_RESULT","toolCallId":"tc1","content":"..."}# ⑥ 结果作为完整单元
data: {"type":"RUN_FINISHED","runId":"run_9"}                     # ⑦ run 边界终点

# —— 前端：按 ID 归并，不依赖事件按顺序完美到达 ——
switch (event.type) {
  case 'RUN_STARTED':  resetPerRunState(); break;       // 清步骤/工具临时态
  case 'TEXT_MESSAGE_CONTENT':
    messages[event.messageId].content += event.delta;   // 严格按接收顺序拼接
    break;
  case 'TOOL_CALL_ARGS':
    argsBuf[event.toolCallId] += event.delta;           // 先拼字符串，END 后再 parse
    break;
  case 'STATE_DELTA':
    applyJsonPatch(state, event.delta);                 // RFC 6902，按顺序应用
    break;
  case 'RUN_ERROR':
    showError(event.message); keepRendered(); break;    // 保留内容 + 重试入口
}`,
    },
    rules: {
      do: [
        '每次 run 必须以 RUN_STARTED 开始、以 RUN_FINISHED 或 RUN_ERROR 结束。',
        '同 ID 的事件归同一逻辑流：messageId / toolCallId / runId+threadId / subagentRunId。',
        '工具参数、文本 delta 严格按接收顺序处理，并对乱序到达保持韧性。',
        'STATE_SNAPSHOT 整体替换状态模型；STATE_DELTA 按 RFC 6902 顺序打补丁。',
        'CUSTOM 事件的 name/value 语义要在团队内文档化。',
      ],
      dont: [
        '别边收 TOOL_CALL_ARGS 边 parse——片段不是合法 JSON，要拼完再解析。',
        '别把 activity/reasoning 消息与 text 消息混用 messageId——共享 id 空间，复用会被保留而非覆盖。',
        '别用已弃用的 THINKING_* 系列——1.0 会移除，改用 REASONING_*。',
        '别把 RUN_FINISHED 当「没有事件就结束」——它必须显式发出。',
      ],
    },
    pitfalls: [
      { title: 'STATE_DELTA 打补丁发现不一致？', text: '请求一个新的 STATE_SNAPSHOT 重置基线。快照是同步基线，补丁只是后续轻量更新。' },
      { title: 'MESSAGES_SNAPSHOT 里 activity/reasoning 怎么处理？', text: 'all-or-nothing：只要出现该 role 消息就视为完整集合（重复项替换、未列出的移除）；一个都不出现则不表达该 role 状态，客户端保留已有消息。' },
      { title: 'metadata 合并规则？', text: '所有事件都带 metadata，consumer 按 key 合并进消息，last-write-wins——所以 producer 可以在最后一个事件才发 token usage，不必提前知道。' },
    ],
  },

  a2ui: {
    name: 'A2UI',
    source: '官方文档 a2ui.org · Overview / Concepts 章节（v1.0 与 v0.9.1 并存）',
    url: 'https://a2ui.org/concepts/overview/',
    definition: {
      tagline: 'A2UI 是开源生成式 UI 框架：Agent 用一串 JSON 消息描述交互界面，客户端用自己的原生组件渲染——个性化、贴合品牌、安全。',
      points: [
        'Agent 只从「你注册的组件目录」里挑选和组合，绝不生成可执行 HTML/JS——流的是声明式 JSON + 双向数据绑定。',
        '一条流、多端渲染：React / Lit / Angular / Flutter / SwiftUI / Compose 都有原生渲染器。',
        'A2UI 与 AG-UI 是互补不是竞争：AG-UI 是 Agent↔用户的事件通道，A2UI 是可以挂在 AG-UI/A2A/MCP/WebSocket 上传输的生成式 UI 载荷。',
        '核心消息：createSurface（开界面）· updateComponents（送组件树）· updateDataModel（送数据）· action（用户操作回传）。',
      ],
    },
    principles: [
      { title: '完整流水线', text: '定义 catalog.json（组件与函数的 JSON Schema）→ skill generator 生成提示词/语法约束 → Agent 调领域工具拿数据并让模型产出 UI → compiler 解析校验合法性 → 发 wire 消息 → 客户端 renderer 用原生组件绘制 → 用户操作以 action 消息回传。' },
      { title: '数据绑定 + 本地更新', text: '组件属性用 @path 绑定数据模型（Express DSL 里用 $path）。用户点 +/- 改的是本地数据模型，绑定节点就地更新，不发任何消息给 Agent；只有「提交」这类 action 才回传。' },
      { title: '校验前置', text: 'compiler 边收边校验：每个组件必须在 catalog 里、属性必须匹配 schema，非法输出立刻报错——这是「安全」的核心，模型无法凭空造组件。' },
    ],
    apiCards: {
      columnOrder: ['消息 / 概念', '方向', '作用与使用规则'],
      content: [
        { '消息 / 概念': 'createSurface', 方向: 'Agent → Client', 作用与使用规则: '开一个 surfaceId，带 catalogId；v1.0 可内联初始 components/dataModel' },
        { '消息 / 概念': 'updateComponents', 方向: 'Agent → Client', 作用与使用规则: '扁平组件列表 + child/children 引用，renderer 从 root 解析成树' },
        { '消息 / 概念': 'updateDataModel', 方向: 'Agent → Client', 作用与使用规则: '按 path 写值；组件用 @path 绑定，值变则就地更新' },
        { '消息 / 概念': 'action', 方向: 'Client → Agent', 作用与使用规则: '带 name/surfaceId/sourceComponentId/context；只在用户显式触发时发' },
        { '消息 / 概念': 'catalog.json', 方向: '配置', 作用与使用规则: '组件与函数的 JSON Schema 白名单；模型只能输出这里声明过的组件' },
        { '消息 / 概念': 'A2UI Express', 方向: '推理格式', 作用与使用规则: '紧凑 DSL，用 <a2ui> 哨兵包裹；compiler 编译成 wire JSON，非直接写 JSON' },
      ],
    },
    code: {
      title: '带注释示例：Express DSL → wire 消息 → action 回传',
      lang: 'text',
      body: `# ① 模型产出（A2UI Express DSL，用哨兵包裹；不是可执行代码）
<a2ui>
$/outbound/pax = 1                       # 数据绑定：绝对路径以 $ 开头
root = Card(Column([                      # 只调用 catalog 里注册的组件
  FlightCard(flightNumber="LH 454", passengers=$/outbound/pax),
  Button(Text("Confirm"), action=Event("confirm_booking",           # 用户动作名
                {pax: $/outbound/pax}))                              # context 绑定数据
]))
</a2ui>

# ② compiler 校验后发出 wire JSON（节选）
{"version":"1.0","createSurface":{"surfaceId":"s1","catalogId":".../travel/v1/catalog.json"}}
{"version":"1.0","updateComponents":{"surfaceId":"s1","components":[
  {"id":"root","component":"Card","child":"col"},
  {"id":"fc1","component":"FlightCard","passengers":{"@path":"/outbound/pax"}}
]}}
{"version":"1.0","updateDataModel":{"surfaceId":"s1","path":"/","value":{"outbound":{"pax":1}}}}

# ③ 用户把 pax 改成 2：本地数据模型更新，不发消息
#    点 Confirm 才回传 action（context 用当前数据模型解析）
{"version":"1.0","action":{"name":"confirm_booking","surfaceId":"s1",
  "sourceComponentId":"btn1","context":{"pax":2}}}`,
    },
    rules: {
      do: [
        '所有组件和属性先在 catalog.json 用 JSON Schema 声明，模型只能输出白名单内的组件。',
        '用 Express DSL + <a2ui> 哨兵让模型产出，交给 compiler 编译校验，别让模型裸写 wire JSON。',
        '绑定值用 $path（DSL）/ @path（wire）；本地交互就地改数据模型，只有提交类操作发 action。',
        'action 回传带 surfaceId 与 sourceComponentId，方便 Agent 定位是哪个界面的哪个控件。',
      ],
      dont: [
        '别让 Agent 生成 HTML / JSX——A2UI 流的是声明式 JSON，不是可执行代码。',
        '别在 catalog 之外凭空用组件——compiler 会校验失败。',
        '别把每次 +/- 都回传 Agent——普通状态变更本地消化，降低延迟与抖动。',
        '别混用 v0.8 与 v1.0 的消息格式——以当前版本（v0.9.1 / v1.0）为准。',
      ],
    },
    pitfalls: [
      { title: 'A2UI 和 AG-UI 到底什么关系？', text: 'AG-UI 是连接前端与 Agent 的事件协议；A2UI 是生成式 UI 规范。A2UI 消息可以搭 AG-UI、A2A、MCP 或 WebSocket 传输——两者组合使用效果最好。' },
      { title: '渲染器怎么写？', text: 'renderer 把扁平组件列表按 child/children 解析成层级树，绑定 @path 到数据模型，构建原生 widget 并订阅属性更新。surface 之外的屏幕、导航、聊天全由宿主应用掌控。' },
      { title: '离线 / 预置界面怎么办？', text: 'A2UI 内容也可预先编写成静态 payload（比如 MCP server 返回），走传统 server-driven UI 模式——不一定非要在请求时现生成。' },
    ],
  },
}

export const OFFICIAL_GUIDE_KEYS = Object.keys(OFFICIAL_GUIDES)
