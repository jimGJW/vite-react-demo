/* SSR 渲染冒烟：借 Vite 的 SSR 管线把页面真实渲染一遍，验证「模块能加载 + 组件树能挂 + 关键内容在位」。
   ── 补的正是 vite build 的盲区：build 只做静态编译，跑不出 Hook 误用、Context 缺失、
      SSR 期访问浏览器 API 这类运行时问题。
   跑法：npm run test:ssr
   新增页面时在 targets 里追加一行；仅适合不依赖浏览器专属 API（window / document 直用）的页面。 */
import { createServer } from 'vite'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { MemoryRouter, Routes, Route } from 'react-router-dom'

const server = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error',
})

/* 读 Context 的页面必须在 Provider 内渲染，否则 useXxx() 直接抛错。
   这里按需把页面裹进对应 Provider（与 App.jsx 的装配保持一致）。 */
const { SubAppProvider } = await server.ssrLoadModule('/src/contexts/SubAppContext.jsx')
const PROVIDERS = {
  subapp: (child) => createElement(SubAppProvider, null, child),
}

/* 服务端渲染前先「查库并注水」：真实 SSR 里目录数据由模板引擎写进 HTML，
   这里用同一份装配函数复刻，页面首屏才能同步渲染出案例名等内容。 */
const { bootstrapRuntime } = await server.ssrLoadModule('/src/features/agent-ui/shared/bootstrap.js')
bootstrapRuntime()

const targets = [
  [
    'ReactHooksDemo 主页',
    '/src/pages/ReactHooksDemo/index.jsx',
    ['React 核心 API 与 19 新特性', 'createContext', 'useContext', 'useMemo', 'useCallback'],
  ],
  [
    'ContextCase 综合案例',
    '/src/pages/ReactHooksDemo/ContextCase.jsx',
    ['第 1 层', '第 2 层', '第 3 层', 'memo 挡得住 props'],
  ],
  [
    'ApiBasics 逐个 API',
    '/src/pages/ReactHooksDemo/ApiBasics.jsx',
    ['createContext 使用方法', 'useContext 使用方法', 'useMemo 使用方法', 'useCallback 使用方法', '已渲染'],
  ],
  [
    'NewFeatures 新特性',
    '/src/pages/ReactHooksDemo/NewFeatures.jsx',
    ['useOptimistic', 'useActionState', 'useDeferredValue', 'useSyncExternalStore', 'useEffectEvent', 'ref 现在就是一个普通 prop'],
  ],
  /* 创意分组三页：都是 canvas + rAF 的重交互页，SSR 能否安全渲染是首要回归点
     （window / document 只能出现在 effect 或事件回调里）。
     第 4 项 opts.router=true 表示该页内部用了 <Link>/<NavLink>，得套一层 MemoryRouter 才能脱离路由树渲染。 */
  [
    'CreativeLab 创意实验室',
    '/src/pages/CreativeLab/index.jsx',
    ['创意实验室', '粒子星轨', '打字机', '聚光卡片', '3D 翻转卡片', '涟漪按钮', '磁性按钮'],
    { router: true },
  ],
  [
    'Galaxy 使用指南',
    '/src/pages/GalaxyGuide/index.jsx',
    ['Uiverse Galaxy', '3802', '上手四步', '真实踩坑清单', 'Shadow DOM'],
    { router: true },
  ],
  [
    'Galaxy 组件展厅',
    '/src/pages/GalaxyDemo/index.jsx',
    ['看得见、点得动', '果冻挤压按钮', '翻转金币加载', '查看源码'],
    { router: true },
  ],
  [
    'DataVizLab 可视化实验室',
    '/src/pages/DataVizLab/index.jsx',
    ['可视化实验室', '力导向关系图', '螺旋词云', '热力矩阵', '拖动任一节点可手动摆位'],
  ],
  [
    'OrbitLab 星际轨道',
    '/src/pages/OrbitLab/index.jsx',
    /* 后三项是把「数据来自 Python 生成器」钉在回归里：一旦哪天把 ORBIT_DATA 换成手写常量就会红 */
    ['星际轨道', '开普勒', '已锁定', '地球', '偏心率', '回到历元', 'orbit-data.py', 'JPL', '日心距'],
  ],
  [
    'TimelineBoard 时间版本（三位一体动画 + 数据源时间档案）',
    '/src/pages/TimelineBoard/index.jsx',
    /* 钉住：标题、三位一体、三看板名、三方数据总结、以及"数据源总数"统计（= 列源数）。
       这一项专门回归「BOARDS 源键与三个 useXxxData hook 返回键对齐」——一旦写错键名
       （如把 ghg 写成 co2），boardHealth 里 states.filter(s => s.data) 会抛
       Cannot read properties of undefined，renderToString 直接炸，CI 立刻红。
       注：本页只总结深空/地球/海洋的数据现状，不再展示功能版本时间轴，
       所以这里断言的是「三方数据总结」而不是旧的版本文案。 */
    ['时空档案', '三位一体', '深空', '地球', '海洋', '三方数据总结', '数据源总数'],
    { router: true },
  ],
  [
    'Playground 创意 Playground',
    '/src/pages/Playground/index.jsx',
    /* 钉住全部 7 个分组标题 + 每组抽一个 demo、以及数据来源：
       防止「页面还在，但 demo 列表被清空 / 分组表写歪 / 换成占位符」。
       注意不能断言「88 个 · 8 组」这种跨文本节点的串 —— renderToString 会在中间插 <!-- --> */
    ['创意 Playground', '全部 demo', '场与流体', '元胞自动机与自组织', '天体与力学',
      '几何与图案', '粒子与渲染', '分形与数学', '数值与优化',
      '流场丝绸', '鸟群 Boids', '反应扩散图灵斑图', '兰顿蚂蚁', '分形山脉',
      '曼德博集合', '弹簧布料', 'src/creative/', '重播',
      '烟雾平流', '卡门涡街', '极光', '森林火灾', '霍曼转移轨道', '交通流与幽灵堵车',
      '希尔伯特曲线', '莫尔条纹', '光线步进', '半调网点', '牛顿分形', '逻辑斯蒂映射与倍周期',
      '排序算法可视化', '插值 vs 拟合', '幂迭代求主特征值', '蚁群算法解 TSP', '地形剖切'],
  ],
  [
    'UtilsDemo 小功能集',
    '/src/pages/UtilsDemo/index.jsx',
    /* 钉住标题 + 默认分类（频率控制）的三张卡 + 侧边分类名。
       这一项专门回归「Demos.jsx 拆成 12 个文件后的导入是否齐全」——
       少 import 一个分组、或把分类 render 指向不存在的组件，renderToString 会直接炸。 */
    ['小功能集 Utils', '频率控制', 'useDebounce · 防抖值', 'useThrottle · 节流值',
      'retry / sleep · 异步重试', '格式化 · 脱敏', '数组 · 对象', '树结构', '新增 Hook'],
  ],
  /* 阵法十一页：每页都注入了 FormationNav（用到 useLocation / useNavigate），
     必须套一层 MemoryRouter 才能脱离路由树 SSR 渲染。
     全部断言「阵法穿梭 / 上一阵 / 下一阵」通用导航文案 + 本阵标题；
     任一阵渲染失败（Hook 误用 / 访问浏览器 API）都会让 renderToString 直接炸。 */
  [
    'ZhenYiyuan 一元阵',
    '/src/pages/ZhenYiyuan/index.jsx',
    ['阵法穿梭', '上一阵', '下一阵', '一元阵'],
    { router: true },
  ],
  [
    'ZhenLiangyi 两仪阵',
    '/src/pages/ZhenLiangyi/index.jsx',
    ['阵法穿梭', '上一阵', '下一阵', '两仪阵'],
    { router: true },
  ],
  [
    'ZhenSancai 三才阵',
    '/src/pages/ZhenSancai/index.jsx',
    ['阵法穿梭', '上一阵', '下一阵', '三才阵'],
    { router: true },
  ],
  [
    'ZhenSixiang 四象阵',
    '/src/pages/ZhenSixiang/index.jsx',
    ['阵法穿梭', '上一阵', '下一阵', '四象阵'],
    { router: true },
  ],
  [
    'ZhenWuxing 五行阵',
    '/src/pages/ZhenWuxing/index.jsx',
    ['阵法穿梭', '上一阵', '下一阵', '五行阵'],
    { router: true },
  ],
  [
    'ZhenLiudao 六道阵',
    '/src/pages/ZhenLiudao/index.jsx',
    ['阵法穿梭', '上一阵', '下一阵', '六道阵'],
    { router: true },
  ],
  [
    'ZhenQixing 七星阵',
    '/src/pages/ZhenQixing/index.jsx',
    ['阵法穿梭', '上一阵', '下一阵', '七星阵'],
    { router: true },
  ],
  [
    'ZhenBagua 八卦阵',
    '/src/pages/ZhenBagua/index.jsx',
    ['阵法穿梭', '上一阵', '下一阵', '八卦阵'],
    { router: true },
  ],
  [
    'ZhenJiugong 九宫阵',
    '/src/pages/ZhenJiugong/index.jsx',
    ['阵法穿梭', '上一阵', '下一阵', '九宫阵'],
    { router: true },
  ],
  [
    'ZhenXingdou 周天星斗大阵',
    '/src/pages/ZhenXingdou/index.jsx',
    ['阵法穿梭', '上一阵', '下一阵', '周天星斗大阵'],
    { router: true },
  ],
  [
    'ZhenDutian 十二都天神煞大阵',
    '/src/pages/ZhenDutian/index.jsx',
    ['阵法穿梭', '上一阵', '下一阵', '十二都天神煞大阵'],
    { router: true },
  ],
  [
    'ZhenWar 洪荒战场',
    '/src/pages/ZhenWar/index.jsx',
    ['洪荒战场', '预设战役', '空间甲', '空间乙', '巫妖大战'],
    { router: true },
  ],
  /* 三部曲文明谱：钉住标题、五大分区、真实纪元名与契谱 / 前史器物，
     顺带回归「10 段纪元 / 32 局事件全在 DOM 内」不被折叠成懒加载空壳。 */
  [
    'Trilogy 遮天·完美三部曲文明谱',
    '/src/pages/Trilogy/index.jsx',
    ['遮天 · 完美三部曲文明谱', '体系标尺', '纪元谱', '境界战力', '器物文明', '铸器契谱', '母气铸鼎', '文明对读', '仙古纪元', '三世铜棺', '独断万古'],
    { router: true },
  ],
  /* AG-UI / A2UI 现在是「流程页 + 案例对话页」两对页面：
     流程页只断言知识与回放，案例对话页断言业务场景、案例卡片与对话提问；
     两对页面都不该在 SSR 期访问浏览器 API，且都用了 useSearchParams / useNavigate，需要 MemoryRouter。 */
  [
    'AguiDemo AG-UI 知识与流程',
    '/src/pages/AguiDemo/index.jsx',
    ['AG-UI', '运行控制台', '事件检查器', '共享状态', '协议剖析', '它解决什么问题', 'RUN_STARTED', '工具调用',
      /* 官网详解仍是置顶独立模块 */
      '官网详解：官方定义', '官方定义', '官方出处',
      /* 拆分后只留入口引导，案例与对话断言移到 AguiCasesDemo */
      '案例与提问已独立成页', '进入 AG-UI 案例对话',
      /* 二期版本迭代：28 项全量清单四页共用（流程页给跳案例页入口） */
      '版本迭代 · 更新内容全量清单', '功能清单', '去案例对话页'],
    { router: true },
  ],
  [
    'AguiCasesDemo AG-UI 案例对话',
    '/src/pages/AguiCasesDemo/index.jsx',
    ['AG-UI 案例对话', '业务场景演示 · 知识库 / 问数', '知识库 Agent', '问数 Agent',
      '实战案例库', '客服 · 签收未收到', '运维 · 支付成功率下跌', '回知识与流程页',
      '对话式问答', '示例问题', '实战案例（点一句直接问）', '在对话中提问',
      /* 12/07 项目导览：案例库多一组「功能与路由」，可提问、可回放 */
      '项目导览 · 功能与路由', '按模块给我路由',
      '随便问（基础应答）',
      /* 会话工作台：12/07 起侧栏改成弹框，首屏只钉顶部入口（打开后才有列表） */
      'aria-label="历史会话"',
      /* 聊天产品骨架：窗口头 / 消息区 / 输入区四段结构（11/25 UI 改造） */
      'chat-shell__head', 'chat-shell__body', 'chat-shell__foot',
      'chat-composer', 'chat-suggest',
      /* 12/05 升级：引导卡改为三池轮换——每池按确定顺序取一条 + 「换一批」。
         池内文案来自后端目录，SSR 只钉结构，避免目录改文案时误报。 */
      '换一批', 'chat-suggest__item', 'chat-suggest__more',
      /* 二期版本迭代：28 项全量 + 一键演示对应功能 */
      '版本迭代 · 更新内容全量清单', '功能清单', '演示此功能'],
    { router: true, forbidden: ['STEP ·', '>TOOL<', 'agui-process__head'] },
  ],
  [
    'A2uiDemo A2UI 知识与流程',
    '/src/pages/A2uiDemo/index.jsx',
    ['A2UI', '渲染结果', '消息流', '组件目录（白名单）', '协议模型', '四个概念', 'beginRendering',
      '官网详解：官方定义', '官方定义', '官方出处',
      '案例与提问已独立成页', '进入 A2UI 案例对话',
      '版本迭代 · 更新内容全量清单', '功能清单', '去案例对话页'],
    { router: true },
  ],
  [
    'A2uiCasesDemo A2UI 案例对话',
    '/src/pages/A2uiCasesDemo/index.jsx',
    ['A2UI 案例对话', '业务场景演示 · 知识库 / 问数', '知识库 Agent', '问数 Agent',
      '实战案例库', '报销 · 差旅费用填报', '审批 · 采购申请', '回知识与流程页',
      '原语图谱', '对话式生成', '示例输入', '实战案例（点一句直接生成）',
      /* 12/07 项目导览：与 AG-UI 同一份路由真源 */
      '项目导览 · 功能与路由', '按模块给我路由',
      '随便问（基础应答）',
      /* 会话工作台：12/07 起侧栏改成弹框，首屏只钉顶部入口（打开后才有列表） */
      'aria-label="历史会话"',
      /* 聊天产品骨架：窗口头 / 消息区 / 输入区四段结构（11/25 UI 改造） */
      'chat-shell__head', 'chat-shell__body', 'chat-shell__foot',
      'chat-composer', 'chat-suggest',
      /* 12/05 升级：引导卡三池轮换，只钉结构不钉池内文案（同 AguiCasesDemo） */
      '换一批', 'chat-suggest__item', 'chat-suggest__more',
      '版本迭代 · 更新内容全量清单', '功能清单', '演示此功能'],
    { router: true, forbidden: ['layer · intent', 'layer · case'] },
  ],
  /* MSIQ 接入页：后端 :8100 已注册 /api/msiq/*，但 SSR 首屏不能等 HTTP。
     钉住「本地目录完整 7 模块 + 空对话区 + 过程开关」，反向钉死 SSE 原文泄漏。 */
  [
    'MsiqDemo Microsoft IQ 接入演示',
    '/src/pages/MsiqDemo/index.jsx',
    ['Microsoft IQ 接入演示', '企业上下文层 · 前后端分离', '目录来自本地兜底',
      '引入', '官网详解', 'Ask Microsoft IQ', '试试这样问', '总结本周项目风险',
      '历史会话', '暂无历史会话', 'miq-suggest-grid', 'miq-sessions',
      'miq-content-card', 'miq-debug-card', 'miq-log'],
    { router: true, forbidden: ['data: {"type"', 'miq-log-error', '正在回答'] },
  ],
  /* 知识库问答实验室：Qoder 新增页面，挂在 /kb-qa；SSR 要能挂起三个延迟页签的 fallback，
     并在首屏给出组件标题、聊天标题与三个页签名，防止路由注册后组件 import 错了却没人发现。 */
  [
    'KbQaLab 知识库问答实验室',
    '/src/pages/KbQaLab/index.jsx',
    ['知识库问答实验室', '设备手册知识库', '知识点', '帧协议', '复用指南'],
    { router: true },
  ],
  /* 六处 AI 内容页统一走目录接口：SSR 首屏必须由注水快照直接出内容，不能等 HTTP 再回来 */
  [
    'AgentLab AI Agent 实验室',
    '/src/pages/AgentLab/index.jsx',
    ['AI Agent 实验室', '知识点', '框架对比', '提示词模板', '协议对照', '点餐案例对照', '通用规则'],
    { router: true },
  ],
  /* AI Agent 执行控制台：12/11 综合升级后的首屏骨架（统计条 / 输入行 / 快捷指令 /
     会话恢复说明卡）。Link 需要 Router；命令面板 / 计划预览 / 远端通道是交互态，
     首屏不渲染，由单测 agent-console-upgrade 守住其纯函数真源。 */
  [
    'Agent AI Agent 执行控制台',
    '/src/pages/Agent/index.jsx',
    ['AI Agent 控制台', '开始你的第一条指令', '一键执行', '分析页面', '重挂恢复', '会话与上下文'],
    { router: true },
  ],
  [
    'ChatBotDemo 流式对话演示',
    '/src/pages/ChatBotDemo/index.jsx',
    ['ChatBot', '流式对话', '历史会话', '能力清单', '旧版更新逐项演示', '已实现功能清单', '可搜索', 'AI 能力全景', '真实来源模块与本项目落点', '能力工具箱'],
    /* 12/05 升级：演示页新增「完整移植说明」<Link>，必须在 Router 内渲染。
       12/14 升级：页尾新增「旧版更新逐项演示」与「已实现功能清单」两卡（默认折叠的面板首屏仍有文案）。
       12/14 升级：新增「AI 能力全景」卡（8 域 62 项，说明段首屏静态渲染）。
       12/14 升级：助手本体接收 agentCaps 增强，头部出现「能力工具箱」入口（aria-label）。 */
    { router: true },
  ],
  [
    'AiGuide AI 开发文档中心',
    '/src/pages/AiGuide/index.jsx',
    ['AI 开发文档中心', '通用 AI', 'AG-UI', '乐享知识库'],
    { router: true },
  ],
  /* AGUI 生产链路全解：文档 ?raw 静态导入，SSR 下正文与十步速览都应渲染出来 */
  [
    'AguiMobileOld AGUI 生产链路全解',
    '/src/pages/AguiMobileOld/index.jsx',
    ['mobile-old 的 AG-UI 全链路', '全链路十步速览', '抽屉提交', '逐项配置清单', '三条红线', '生成 ·', '最后升级 ·', '2026-12-15'],
    { router: true },
  ],
  /* apm-agent 双分支解析：三份文档 ?raw 导入，SSR 首屏渲染分支关系速览与默认 master 文档元信息 */
  [
    'ApmAgentBranches APM Agent 双分支解析',
    '/src/pages/ApmAgentBranches/index.jsx',
    ['apm-agent 分支代码解析', '分支关系速览', 'APM-AGENT-MASTER-BRANCH.md', 'master', 'agui', '生成 ·', '最后升级 ·', '2026-12-15'],
    { router: true },
  ],
  /* AI 工作台：四个真后端企业场景，SSR 首屏只要求静态骨架在位（数据异步到达） */
  [
    'AiWorkspace AI 工作台企业场景',
    '/src/pages/AiWorkspace/index.jsx',
    ['AI 工作台 · 企业场景', '企业知识库', '数据洞察', '工作流', '运行记录'],
    { router: true },
  ],
  [
    'BackendPatterns 六范式集中比较',
    '/src/pages/BackendPatterns/index.jsx',
    ['前后端分离实现模式对照', '全景对照', '优缺点并排与决策速查', '生成 ·', '最后升级 ·', '2026-12-16'],
    { router: true },
  ],
  [
    'PatternTypedContract 类型契约页',
    '/src/pages/PatternTypedContract/index.jsx',
    ['类型契约 + Codegen', '可运行工作台', '六维拆解'],
    { router: true },
  ],
  [
    'PatternBff BFF 聚合页',
    '/src/pages/PatternBff/index.jsx',
    ['BFF 聚合层', '可运行工作台', '六维拆解', '生成 ·', '最后升级 ·'],
    { router: true },
  ],
  [
    'PatternRsc 流式 UI 页',
    '/src/pages/PatternRsc/index.jsx',
    ['RSC / Streaming UI', '可运行工作台', '六维拆解'],
    { router: true },
  ],
  [
    'PatternEventSourcing 事件溯源页',
    '/src/pages/PatternEventSourcing/index.jsx',
    ['事件溯源 / CQRS', '可运行工作台', '六维拆解'],
    { router: true },
  ],
  [
    'PatternCrdt 协同页',
    '/src/pages/PatternCrdt/index.jsx',
    ['CRDT 协同状态', '可运行工作台', '六维拆解'],
    { router: true },
  ],
  [
    'PatternSdui 工业 SDUI 页',
    '/src/pages/PatternSdui/index.jsx',
    ['工业 SDUI（服务端驱动 UI）', '可运行工作台', '六维拆解'],
    { router: true },
  ],
  [
    /* 存量项目介绍：验证家族 tabbar 与项目卡片介绍能进 SSR 产物 */
    'LegacyIntro 存量项目介绍',
    '/src/pages/LegacyIntro/index.jsx',
    ['存量项目介绍', '技术栈家族', 'React 体系', '查看工作台'],
    { router: true },
  ],
  [
    /* 存量项目总览：验证扫描数据能进 SSR 产物（KPI / 功能索引入口 / 项目清单都在位）。
       12/02 十八轮：旧的「跨项目通用功能」胶囊墙与反查页重复，收敛成一行入口。 */
    'LegacyLab 存量项目总览',
    '/src/pages/LegacyLab/index.jsx',
    ['存量项目功能总览', '存量项目', '功能模块', '到功能索引查看', 'React 体系'],
    { router: true },
  ],
  [
    /* 功能反向索引：验证「每个功能一条 + 列出出现在哪些项目」的反向聚合能进 SSR 产物。
       断言词涵盖页头、KPI、工具栏、表格表头，以及真实功能名与项目名。 */
    'LegacyFeatures 功能反向索引',
    '/src/pages/LegacyFeatures/index.jsx',
    ['功能反向索引', '反向功能条目', '跨项目能力', '出现在哪些项目', '首页 / 工作台'],
    { router: true },
  ],
  [
    /* 单项目入口分发：验证 slug → React 项目的反查链路能在 SSR 下渲染。
       React 项目走 lazy 工作台，SSR 下渲染 Suspense fallback；工作台本体
       由下面「业务域工作台（React 主站）」那条单独覆盖。
       ⚠ 12/01 用户要求：Vue 系项目不在 React 主站展示，目标改用 React 项目。 */
    'LegacyEntry 存量项目入口分发',
    '/src/pages/LegacyEntry/index.jsx',
    ['正在载入功能工作台'],
    { router: true, route: '/legacy/:slug', path: '/legacy/eds-react' },
  ],
  [
    /* 业务域工作台：页头 + KPI + 顶部业务域 Tabbar。
       这是存量移植的核心页型（对齐手工精修的 VehicleConfig）。
       pg-navbar 断言钉死统一 tabbar，不再回退到 antd 左侧 Tabs。
       ⚠ 12/01 去重后不再断言「代码档案 / 本域构成模块」——这两块是每个域
       都重复的公共内容，已移出逐域页面，项目级总览仍可查看。 */
    '业务域工作台（React 主站）',
    '/src/pages/legacy/IwsWeb/index.jsx',
    ['业务域', 'pg-navbar', '功能模块', '返回存量工作台'],
    { router: true },
  ],
  [
    /* 含空模块的项目（源文件本身是 0 字节空文件）：
       工作台仍可渲染，不会因个别空模块报错。
       ⚠ 原目标 AIAgentDay03 是「整个项目所有模块都空」的水货项目，
       12/01 已按用户要求彻底删除（连同页面与数据文件），改用仍存在的
       sample-bi-davinci（部分模块空）验证容错。 */
    '业务域工作台（部分模块为空仍可渲染）',
    '/src/pages/legacy/SampleBiDavinci/index.jsx',
    ['业务域', 'pg-navbar', '功能模块'],
    { router: true },
  ],
  [
    /* 电商项目首页原型：验证「按页面语义仿造」这条链路真的通。
       断言里的中文全是**源项目自己 messages.js 里的文案**
       （定制爱车 / 数字展厅 / 当期特惠 / 快捷订车）——
       界面上出现它们，才说明画的是这个项目的首页，不是通用壳子。

       ⚠ 要带 ?domain= 定位到首页域：工作台默认落在第一个域上，
       而 e-commerce-wap 的第一个域是 Refundlist（订单页），
       不定位就断言不到首页的内容。 */
    '电商项目首页原型（真实页面文案）',
    '/src/pages/legacy/ECommerceWap/index.jsx',
    ['定制爱车', '数字展厅', '当期特惠', '快捷订车', '欢迎来到', '热销推荐', '源项目文案'],
    { router: true, path: '/legacy/e-commerce-wap?domain=app%2Fcontainers%2FHomePage' },
  ],
  [
    /* 功能模块总览：全库 1880 个模块平铺可检索，三维筛选 + 定位按钮。
       页面要用 useSubApps 跳转 Vue 子应用，SSR 下必须裹 SubAppProvider。 */
    'LegacyModules 功能模块总览',
    '/src/pages/LegacyModules/index.jsx',
    ['功能模块总览', '当前筛选', '界面形态'],
    { router: true, provider: 'subapp' },
  ],
  [
    /* 工作台导航本体：Layout 统一渲染后，SSR 单页冒烟不含 Layout，
       单独渲染这条导航验证五个模块项真实产出。
       ⚠ 12/02 三轮：用户反馈「模块总览页导航条消失」——根因是页内节点
       在超长页被 flex 压缩，故改为 Layout 直接子层渲染；这里钉死导航
       五项齐全 + 吸顶类名，防止哪天又被挪回页内。 */
    'LegacyHubNav 存量工作台统一导航',
    '/src/components/LegacyHubNav/index.jsx',
    ['项目介绍', '项目总览', '功能索引', '模块总览', '好方法与组件', 'legacy-hub-nav', 'is-sticky'],
    { router: true, path: '/legacy/modules' },
  ],
  [
    /* 好方法页：移植组件在本站真实渲染 + 工程方法清单 + 可复用函数速查 */
    'LegacyMethods 好方法与可复用函数',
    '/src/pages/LegacyMethods/index.jsx',
    ['存量项目里的好方法', '工程方法', '可复用函数速查'],
    { router: true },
  ],
  [
    /* 真源码链路：断言里必须出现**函数本体**，
       而不是只有函数名标签。
       断言词取自 @components/Utils/collection.js 的真实实现，
       出现它们才说明「function 只有注释」这个问题真的解决了。 */
    'LegacyMethods 真源码展示（函数本体）',
    '/src/pages/LegacyMethods/index.jsx',
    ['真实实现', 'AST 抽取', '最小可运行实现', '在线试跑'],
    { router: true },
  ],
  [
    /* 白屏回归：eds-react 的示例行有业务字段 children（字符串），
       antd Table 默认把它当树节点递归 .forEach → 整页 TypeError。
       这里真实渲染该页，守住「表格不被业务字段 children 炸掉」。 */
    'eds-react 存量工作台（children 字段不触发树递归）',
    '/src/pages/legacy/EdsReact/index.jsx',
    ['eds-react', '业务域', '功能模块'],
    { router: true },
  ],
  [
    /* 脱敏原始源码页（带参路由）：左栏模块清单 + 右栏带行号源码 */
    'LegacySource 脱敏原始源码',
    '/src/pages/LegacySource/index.jsx',
    ['脱敏原始源码'],
    { router: true, route: '/legacy/source/:slug', path: '/legacy/source/iws-web' },
  ],
  [
    /* 全球市场实时分析（单页 tabbar）：SSR 必须能在无 window / 无 fetch 下安全渲染，
       钉住「创意分组二级菜单 + 页内切换五大市场」不是空壳——市场 tab、页头、
       板块 tab、两张图容器、免责声明都要出得来（图表由 useEcharts 在 effect 里初始化，SSR 只测容器）。 */
    'MarketBoard 全球市场实时分析',
    '/src/pages/MarketBoard/index.jsx',
    ['美股', '大A', '韩国', '日本', '港股', '实时分析', '今日行情状况', '历史一周分析', '道指', '纳指', '标普', '道琼斯', '不构成任何投资建议'],
    { router: true },
  ],
  [
    /* 小说阅读：SSR 无 window / 无 localStorage / 无 fetch 时惰性初始化须走内存默认值，
       首屏书城要渲染出标题、远端搜索入口、书源管理入口与导入按钮；
       远端请求只在用户点搜索的事件回调里发起，SSR 不触碰网络。 */
    'Reader 小说阅读（远端书源书城）',
    '/src/pages/Reader/index.jsx',
    ['小说阅读', '远端书源', '搜索远端', '书源管理', '我的书架', '导入 TXT'],
    { router: true },
  ],
]

let failed = 0
for (const [name, path, expects, opts] of targets) {
  try {
    const mod = await server.ssrLoadModule(path)
    const page = createElement(mod.default)
    let element = page
    if (opts?.route) {
      /* 带参路由：包一层 MemoryRouter + Routes，让 useParams 在 SSR 下拿到真实参数 */
      element = createElement(
        MemoryRouter,
        { initialEntries: [opts.path || '/'] },
        createElement(Routes, null, createElement(Route, { path: opts.route, element: page })),
      )
    } else if (opts?.router) {
      /* path 可选：带查询串时用它当初始路由，
         这样 useSearchParams 能拿到 ?domain= 之类的定位参数。 */
      element = createElement(
        MemoryRouter,
        opts?.path ? { initialEntries: [opts.path] } : null,
        page,
      )
    }
    /* 需要 Context 的页面再裹一层 Provider */
    if (opts?.provider && PROVIDERS[opts.provider]) {
      element = PROVIDERS[opts.provider](element)
    }
    const html = renderToString(element)
    const missing = expects.filter((token) => !html.includes(token))
    /* forbidden：这些内容**不该**出现（出现了就是回归）。
       用来钉死「默认只给关键结果，处理过程收在开关后面」这类反向约束。 */
    const present = (opts?.forbidden || []).filter((token) => html.includes(token))
    if (missing.length) {
      failed += 1
      console.log(`✗ ${name} — HTML ${html.length} 字符，缺失内容: ${missing.join(' / ')}`)
    } else if (present.length) {
      failed += 1
      console.log(`✗ ${name} — HTML ${html.length} 字符，不该出现的内容: ${present.join(' / ')}`)
    } else {
      const extra = opts?.forbidden ? `，${opts.forbidden.length} 项反向断言通过` : ''
      console.log(`✓ ${name} — HTML ${html.length} 字符，${expects.length} 项内容断言通过${extra}`)
    }
  } catch (err) {
    failed += 1
    console.log(`✗ ${name} — ${err.message.split('\n')[0]}`)
  }
}

await server.close()
console.log(failed === 0 ? '\nSSR 冒烟全部通过' : `\n有 ${failed} 项失败`)
process.exit(failed === 0 ? 0 : 1)
