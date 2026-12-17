/**
 * App.jsx · 应用路由总表
 * ===============================================================
 * 声明全站所有页面路由（React Router）：/login 独立渲染，其余包在
 * RequireAuth（路由守卫）+ Layout（全局布局）内。
 * 所有页面经 React.lazy 按需加载（每页独立 chunk），并在空闲时统一预热，
 * 消除跳转等待；新增页面需三步：注册 loadXxx → lazy → <Route>，缺一不可。
 * 全局 Provider 层级：ChangelogProvider > SubAppProvider > AssistantProvider。
 * 改坏影响：路由表写错会整站白屏/404；预热逻辑失败无碍（已被 try/catch 吞掉）。
 * 依赖/插件：react（lazy/Suspense 懒加载）、react-router-dom（路由与重定向）。
 */
import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { usePageMeta } from '@/hooks/usePageMeta.js'
import { useAuth } from './contexts/useAuth.js'
import { ChangelogProvider } from './contexts/ChangelogContext.jsx'
import { SubAppProvider } from './contexts/SubAppContext.jsx'
import { AssistantProvider } from './components/Assistants/index.jsx'
import PageLoader from './components/PageLoader/index.jsx'
import Layout from './layouts/Layout.jsx'
import './App.scss'
import './motion/motion.scss'

// 首页门户（/）：计数器演示 + 技术栈标签 + 数据看板 / AI / 工具箱三组入口卡，底部挂洪荒与周天星辰两套星空入口
const loadHome = () => import('./pages/Home/index.jsx')
// 关于页（/about）：技术栈清单 + 项目目录结构说明，纯静态展示（STACK 常量 + i18n about.* 键）
const loadAbout = () => import('./pages/About/index.jsx')
// 控制台页（/dashboard）：KPI 统计卡 + 纯 SVG 迷你趋势图 + 横向条形对比，600ms 模拟异步配骨架屏
const loadDashboard = () => import('./pages/Dashboard/index.jsx')
// 扫码演示（/scan）：按钮与自定义触发器两种方式调起摄像头，结果区分 URL 与文本，保留最近 10 条历史
const loadScanDemo = () => import('./pages/ScanDemo/index.jsx')
// 网页预览工具（/embed）：新窗口与 iframe 内嵌两种模式，带设备尺寸预设与可嵌套性探测（Vite /__frame-check 中间件）
const loadEmbed = () => import('./pages/Embed/index.jsx')
// Agent 执行控制台（/agent）：包裹 UniversalPageAgent（direct 模式），记录每次任务的执行历史与次数
const loadAgent = () => import('./pages/Agent/index.jsx')
// AgentScope 接入演示（/agent-scope）：前后端分离，后端为 Python AgentScope 服务，前端只走 /api/agent-scope/* 接口
const loadAgentScopeDemo = () => import('./pages/AgentScopeDemo/index.jsx')
// HaenessAgent 接入演示（/haeness-agent）：前后端分离，后端为 Python HaenessAgent 服务，前端只走 /api/haeness-agent/* 接口
const loadHaenessAgentDemo = () => import('./pages/HaenessAgentDemo/index.jsx')
// ReActAgent 接入演示（/react-agent）：前后端分离，后端为 Python ReActAgent 服务，前端只走 /api/react-agent/* 接口
const loadReActAgentDemo = () => import('./pages/ReActAgentDemo/index.jsx')
// Microsoft IQ 接入演示（/msiq）：企业上下文层接入，前后端分离，前端只走 /api/msiq/* 接口
const loadMsiqDemo = () => import('./pages/MsiqDemo/index.jsx')
// AI Agent 实验室（/agent-lab）：左侧 ChatBot（注入 Agent 主题 mock 后端）+ 右上知识点 / 框架对比 / 提示词三页签 + 下方流式对比实验室
const loadAgentLab = () => import('./pages/AgentLab/index.jsx')
// 知识库问答实验室（/kb-qa）：KnowledgeQA 可复用组件（SSE 流式 + 引用溯源 + 会话缓存）+ 知识点 / 帧协议 / 复用指南 + 角标实验台
const loadKbQaLab = () => import('./pages/KbQaLab/index.jsx')
// AG-UI 知识与流程页（/ag-ui）：预录事件流 + 事件检查器 + 共享状态 + 文档页签
const loadAguiDemo = () => import('./pages/AguiDemo/index.jsx')
// AG-UI 案例对话页（/ag-ui-cases）：知识库 / 问数业务场景 + 实战案例库 + 对话式问答
const loadAguiCasesDemo = () => import('./pages/AguiCasesDemo/index.jsx')
// A2UI 知识与流程页（/a2ui）：消息脚本逐帧渲染 + 组件目录 + 文档页签
const loadA2uiDemo = () => import('./pages/A2uiDemo/index.jsx')
// A2UI 案例对话页（/a2ui-cases）：知识库 / 问数业务场景 + 案例与原语图谱 + 对话式生成
const loadA2uiCasesDemo = () => import('./pages/A2uiCasesDemo/index.jsx')
// AI 工作台（/ai-workspace）：企业知识库 / 数据洞察 / 工作流 / 运行记录四个真后端场景
const loadAiWorkspace = () => import('./pages/AiWorkspace/index.jsx')
// AI 开发文档中心（/ai-guide）：docs/ 下 10 份归档文档经 ?raw 导入后按二级标题分页签阅读，支持块级检索
const loadAiGuide = () => import('./pages/AiGuide/index.jsx')
// mobile-old AG-UI 全链路（/agui-mobile-old）：文档为唯一真源，逐步骤代码 + 与本项目对比
const loadAguiMobileOld = () => import('./pages/AguiMobileOld/index.jsx')
// apm-agent 双分支解析（/apm-agent-branches）：agui / master 功能作用与使用方式 + 两分支对照
const loadApmAgentBranches = () => import('./pages/ApmAgentBranches/index.jsx')
// AI 时代前后端分离模式对照（/backend-patterns）：六范式全景 + 优缺点并排 + 决策速查，集中比较页
const loadBackendPatterns = () => import('./pages/BackendPatterns/index.jsx')
// 六个范式独立页：每页一台真功能工作台（契约校验 / BFF 并发缓存 / 流式水合 / 事件回放 / CRDT 合并 / SDUI 白名单）
const loadPatternTypedContract = () => import('./pages/PatternTypedContract/index.jsx')
const loadPatternBff = () => import('./pages/PatternBff/index.jsx')
const loadPatternRsc = () => import('./pages/PatternRsc/index.jsx')
const loadPatternEventSourcing = () => import('./pages/PatternEventSourcing/index.jsx')
const loadPatternCrdt = () => import('./pages/PatternCrdt/index.jsx')
const loadPatternSdui = () => import('./pages/PatternSdui/index.jsx')
// 函数图谱（/functions）：全站函数定义与注释一览，四路检索 + 类型 / 目录筛选 + 虚拟滚动，数据来自构建期生成的 function-index.json
const loadFunctionAtlas = () => import('./pages/FunctionAtlas/index.jsx')
// 语音助手页（/voice）：内嵌 VoiceAssistantPanel，与右下角快捷助手同一套 UI，识别结果可一键转交全局 AI Agent
const loadVoiceAssistant = () => import('./pages/VoiceAssistant/index.jsx')
// 表单构建器演示（/form-builder）：左侧「JSON 配置 / 可视化编辑」双 Tab、右侧实时预览与提交结果，meta 是唯一数据源
const loadFormBuilderDemo = () => import('./pages/FormBuilderDemo/index.jsx')
// 主题系统演示（/theme）：自带独立 ThemeProvider（defaultTheme=auto，随系统深浅色），主题落在 html[data-theme]，含色板与用法代码
const loadThemeDemo = () => import('./pages/ThemeDemo/index.jsx')
// 自研 SVG 图表演示（/charts）：折线 / 柱 / 饼 / 仪表盘 / 雷达 / 多系列 / 堆叠 / 钻取等 12 种图表网格展示，可刷新数据与重放入场动画
const loadChartsDemo = () => import('./pages/ChartsDemo/index.jsx')
// ECharts 演示（/echarts）：柱 / 折线 / 饼 / 雷达 / 散点五张图表卡片，实现在 echartsParts.jsx，按需 echarts.use 注册
const loadEChartsDemo = () => import('./pages/EChartsDemo/index.jsx')
// antd 组件演示（/antd）：表格 / 表单 / 步骤条 / 反馈四大分区，分区内容抽在 antdSections.jsx
const loadAntdDemo = () => import('./pages/AntdDemo/index.jsx')
// ChatBot 演示（/chatbot）：左侧完整 ChatBot（流式输出 / markdown / 卡片 / 历史 / 反馈），右侧能力清单 + 接入示例 + 流式协议说明
const loadChatBotDemo = () => import('./pages/ChatBotDemo/index.jsx')
// 会话分享落地页（/share?userShareId=）：只读分享视图，带生成新分享 ID / 卡片渲染 / 水印 / 续写回流等演示开关
const loadChatBotShare = () => import('./pages/ChatBotShare/index.jsx')
// Kit 组件库演示（/kit）：交互类 6 / 展示类 9 / 表单类 3 三个 Tab，用例分别在 components/ 下三个 Tab 文件
const loadKitDemo = () => import('./pages/KitDemo/index.jsx')
// 创意工作室演示（/studio）：左侧分组菜单 + 右侧演示卡（说明 + 渲染区 + 用法代码），demo 全在 StudioDemos.jsx
const loadStudioDemo = () => import('./pages/StudioDemo/index.jsx')
// 模板画廊（/templates）：分组 Segmented 过滤 + 模板卡片网格 + 各分组统计，数据来自 @components/Templates 静态表
const loadTemplatesDemo = () => import('./pages/TemplatesDemo/index.jsx')
// Uiverse Galaxy 专题两页：/galaxy 讲使用方法和踩坑，/galaxy-demo 用 iframe 展厅展示 12 个真实组件
const loadGalaxyGuide = () => import('./pages/GalaxyGuide/index.jsx')
const loadGalaxyDemo = () => import('./pages/GalaxyDemo/index.jsx')
// 工具函数演示（/utils）：左侧 Menu 与顶部 Segmented 双导航共用一套 CATEGORIES，各分类状态内聚在 components 下的分类文件
const loadUtilsDemo = () => import('./pages/UtilsDemo/index.jsx')
// Hooks 教学演示（/react-hooks）：Context 综合案例 / 核心 API 逐讲 / 新特性三个 Tab，配 TodoProvider 的 TodoMVC 演示
const loadReactHooksDemo = () => import('./pages/ReactHooksDemo/index.jsx')
// 性能实验室（/perf-lab）：虚拟滚动列表、实时帧率、Web Worker 卸载、重渲染计数四个实验 Tab
const loadPerfLabDemo = () => import('./pages/PerfLabDemo/index.jsx')
// 错误边界演示（/error-boundary）：渲染期炸弹 / useAsyncError 异步转抛 / 事件直接 throw 对照组 / resetKeys 自动重置，附最近 5 条捕获日志
const loadErrorBoundaryDemo = () => import('./pages/ErrorBoundaryDemo/index.jsx')
// 状态机 + 时间旅行（/state-machine）：左侧 SVG 状态图（非法流转按钮置灰）+ 右侧 undo / redo / jump，机器与坐标来自 smConfig.js
const loadStateMachineDemo = () => import('./pages/StateMachineDemo/index.jsx')
// 浏览器能力实验室（/web-api）：能力探测表 + 全屏 / 唤醒锁 / 定位 / 通知 / 分享 / 网络 / 剪贴板 / 震动八组卡片，不支持时禁用并说明
const loadWebApiDemo = () => import('./pages/WebApiDemo/index.jsx')
// 命令面板演示（/command-palette）：导航 / 操作 / 帮助三组示例命令，展示 @components/CommandPalette 的接入方式
const loadCommandPaletteDemo = () => import('./pages/CommandPaletteDemo/index.jsx')
// 自研通知系统演示（/notify）：NotificationProvider + 各类型通知触发（useNotification 必须在 Provider 内，故页面拆成两层）
const loadNotifyDemo = () => import('./pages/NotifyDemo/index.jsx')
// DataTable 演示（/data-table）：排序 / 筛选 / 分页 / 多选 / 行点击 / 加载骨架，数据由 tableData.js 按语种本地化生成 50 行
const loadDataTableDemo = () => import('./pages/DataTableDemo/index.jsx')
// 测试中心（/test-center）：TestCenter 组件展示用例执行结果，附 Python / Playwright 脚本运行步骤（pyScript 经 ?raw 导入源码字符串）
const loadTestCenterDemo = () => import('./pages/TestCenterDemo/index.jsx')
// 快捷助手接入演示（/assistant-demo）：useAssistants Hook、命令式 API、window 事件 app:assistant、独立挂载面板四种唤起方式
const loadAssistantDemo = () => import('./pages/AssistantDemo/index.jsx')
// 创意实验室（React 主应用版）：与两个子应用创意页对称的同一批 demo，含 canvas 自绘粒子星轨（rAF 驱动 + 指针引力场）
const loadCreativeLab = () => import('./pages/CreativeLab/index.jsx')
// 全球市场实时分析（/market/:key）：五大市场各一页，板块 tabbar + 今日行情 + 历史一周 ECharts，数据走 /api/market/* 代理
const loadMarketBoard = () => import('./pages/MarketBoard/index.jsx')
// 可视化实验室（/data-viz）：力导向关系图 / 螺旋词云 / 热力矩阵三张 canvas 手绘图，不引图表库，只讲布局算法与逐帧渲染
const loadDataVizLab = () => import('./pages/DataVizLab/index.jsx')
// 星际轨道实验室（/orbit）：Canvas 2D 太阳系模拟，轨道点由 scripts/orbit-data.py 按 JPL J2000 要素预采样，前端只做投影与动画
const loadOrbitLab = () => import('./pages/OrbitLab/index.jsx')
// 创意 Playground（/playground）：82 个纯 canvas demo 的宿主（实现在 src/creative/），本页只管选 demo、挂 canvas、跑 rAF、转发控件事件
const loadPlayground = () => import('./pages/Playground/index.jsx')
// 洪荒三阵页：周天星斗大阵 / 十二祖巫盘 / 九宫八卦阵三块阵图 + 四个考据 Section，古籍文本保持中文不做 i18n
const loadHonghuang = () => import('./pages/Honghuang/index.jsx')
// 阵法总览页（/honghuang）：十一阵入口卡 + 考据分区（数术序列一元…九宫 + 洪荒招牌二阵）
// 周天星斗大阵（/zhen-xingdou）：内盘 365 宿 + 日月阵眼 + 四象弧 + 巡行点星，古籍原文可核
const loadZhenXingdou = () => import('./pages/ZhenXingdou/index.jsx')
// 十二都天神煞大阵（/zhen-dutian）：外盘十二宫 + 祖巫星区 + 齐聚凝盘古演出
const loadZhenDutian = () => import('./pages/ZhenDutian/index.jsx')
// 一元阵（/zhen-yiyuan）：太一／太极独居盘心，一炁未分
const loadZhenYiyuan = () => import('./pages/ZhenYiyuan/index.jsx')
// 两仪阵（/zhen-liangyi）：阴阳分判，太极居中为枢
const loadZhenLiangyi = () => import('./pages/ZhenLiangyi/index.jsx')
// 三才阵（/zhen-sancai）：天、地、人三位互参
const loadZhenSancai = () => import('./pages/ZhenSancai/index.jsx')
// 四象阵（/zhen-sixiang）：青龙朱雀白虎玄武按后天四正方位环立
const loadZhenSixiang = () => import('./pages/ZhenSixiang/index.jsx')
// 五行阵（/zhen-wuxing）：五方相生相克两环 + 中心太极
const loadZhenWuxing = () => import('./pages/ZhenWuxing/index.jsx')
// 六道阵（/zhen-liudao）：六道轮转环列，前三善道后三恶道
const loadZhenLiudao = () => import('./pages/ZhenLiudao/index.jsx')
// 七星阵（/zhen-qixing）：日月五星七曜环列，五星依五行相生相接
const loadZhenQixing = () => import('./pages/ZhenQixing/index.jsx')
// 八卦阵（/zhen-bagua）：八纯卦按《说卦》后天方位环布，中心太极
const loadZhenBagua = () => import('./pages/ZhenBagua/index.jsx')
// 九宫阵（/zhen-jiugong）：洛书三阶幻方 + 八卦方位
const loadZhenJiugong = () => import('./pages/ZhenJiugong/index.jsx')
// 洪荒战场（/zhen-war）：十一阵对抗 / 融合模拟器，含巫妖大战等预设战役
const loadZhenWar = () => import('./pages/ZhenWar/index.jsx')
// 遮天·完美三部曲文明谱（/trilogy）：10 段纪元 / 9 档境界标尺 / 6 层器物文明 / 32 局事件谱，仿洪荒文明体系但按三部曲实际设定
const loadTrilogy = () => import('./pages/Trilogy/index.jsx')
// 存量项目介绍（/legacy/intro）：按技术栈家族在一个页面里 tabbar 切换浏览项目卡片
const loadLegacyIntro = () => import('./pages/LegacyIntro/index.jsx')
// 存量项目功能总览（/legacy）：旧项目素材库的项目技术栈 / 功能模块 / 路由 / 代码规模整理统计
const loadLegacyLab = () => import('./pages/LegacyLab/index.jsx')
// 功能反向索引（/legacy/features）：以功能为主体，每项列出出现在哪些项目（避免逐项目重复展示）
const loadLegacyFeatures = () => import('./pages/LegacyFeatures/index.jsx')
// 存量项目里的好方法与好组件（/legacy/methods）：移植组件真实渲染 + 工程范式提炼
const loadLegacyMethods = () => import('./pages/LegacyMethods/index.jsx')
// 功能模块总览（/legacy/modules）：React 主站 1380 个功能模块逐条可检索
const loadLegacyModules = () => import('./pages/LegacyModules/index.jsx')
// 存量项目入口分发（/legacy/:slug）：React 项目 → 主站原生重实现工作台；Vue 项目 → 指向 qiankun 子应用
const loadLegacyEntry = () => import('./pages/LegacyEntry/index.jsx')
// 存量项目脱敏原始源码（/legacy/source/:slug）：按模块看旧项目真实代码（已脱敏）
const loadLegacySource = () => import('./pages/LegacySource/index.jsx')
// 周天星辰页（/stars）：365 颗真实恒星星阵可视化 + 「天文 vs 阵法」说明区，星名 / 星等 / 距离取自公开星表
const loadStars = () => import('./pages/Stars/index.jsx')
// 本地媒体中心（/not-videos）：目录由用户自己选（showDirectoryPicker 客户端直读，受安全限制仅支持视频轮播），不绑定固定路径
const loadNotVideos = () => import('./pages/NotVideos/index.jsx')
// 小说阅读（/reader）：侧边栏底部低调入口，内置公版书库 + 导入本地 TXT，书架/书签/进度全离线持久化
const loadReader = () => import('./pages/Reader/index.jsx')
// 登录页（/login，独立渲染不走 Layout）：假登录表单 —— 1.1s 身份核验写会话 + 2.2s 跃迁动画后跳回来源页
const loadLogin = () => import('./pages/Login/index.jsx')
// 404 兜底页（/404）：浮动 404 数字 + 返回首页按钮
const loadNotFound = () => import('./pages/NotFound/index.jsx')
// 父子传值对比（/compare-parent-child）：React 侧 props 下传 + onXxx 回调上抛的 TodoList，Vue 侧经 qiankun 子应用加载 /pattern/parent-child
const loadCompareParentChild = () => import('./pages/Compare/ParentChild/index.jsx')
// 双向绑定对比（/compare-two-way）：React 侧受控组件约定（value + onChange），Vue 侧加载 /pattern/two-way 演示 v-model 与 defineModel
const loadCompareTwoWay = () => import('./pages/Compare/TwoWay/index.jsx')
// 跨层传值对比（/compare-provide）：React 侧 createContext + useContext 三层穿透（GrandPa → Father → Child），Vue 侧加载 /pattern/provide
const loadCompareProvide = () => import('./pages/Compare/Provide/index.jsx')
// 全局状态对比（/compare-state）：React 侧 Context 版购物车 Store（CartHeader / CartBody 共享一份状态），Vue 侧加载 /pattern/state
const loadCompareState = () => import('./pages/Compare/State/index.jsx')
// 插槽对比（/compare-slot）：React 侧同时演示默认插槽 children、命名插槽多 props、作用域插槽 render-prop，Vue 侧加载 /pattern/slot
const loadCompareSlot = () => import('./pages/Compare/Slot/index.jsx')
// Ref 对比（/compare-ref）：React 侧 useRef 直取 DOM + forwardRef / useImperativeHandle 暴露命令式 API，Vue 侧加载 /pattern/ref
const loadCompareRef = () => import('./pages/Compare/Ref/index.jsx')
/* Vue / Angular 演示已迁移至 qiankun 子应用（micro-apps/vue-app、micro-apps/angular-app），
   通过 /micro-frontend 页面运行时融合，主应用不再携带 Vue/Angular 运行时。 */

// 微前端总览（/micro-frontend）：qiankun 并排融合 Vue（7101）与 Angular（7102）两个独立工程 —— 生命周期桥是全局单例，必须串行加载
const loadMicroFrontendDemo = () => import('./pages/MicroFrontendDemo/index.jsx')
// 子应用独立宿主页（/micro-vue、/micro-angular）：进入即自动加载并挂载到唯一容器，子应用菜单在 mount 时注册进左侧边栏
const loadSubAppPage = () => import('./pages/SubAppPage/index.jsx')
const Home = lazy(loadHome)
const About = lazy(loadAbout)
const Dashboard = lazy(loadDashboard)
const ScanDemo = lazy(loadScanDemo)
const Embed = lazy(loadEmbed)
const Agent = lazy(loadAgent)
const AgentScopeDemo = lazy(loadAgentScopeDemo)
const HaenessAgentDemo = lazy(loadHaenessAgentDemo)
const ReActAgentDemo = lazy(loadReActAgentDemo)
const MsiqDemo = lazy(loadMsiqDemo)
const AgentLab = lazy(loadAgentLab)
const KbQaLab = lazy(loadKbQaLab)
const AguiDemo = lazy(loadAguiDemo)
const AguiCasesDemo = lazy(loadAguiCasesDemo)
const A2uiDemo = lazy(loadA2uiDemo)
const A2uiCasesDemo = lazy(loadA2uiCasesDemo)
const AiWorkspace = lazy(loadAiWorkspace)
const AiGuide = lazy(loadAiGuide)
const AguiMobileOld = lazy(loadAguiMobileOld)
const ApmAgentBranches = lazy(loadApmAgentBranches)
const BackendPatterns = lazy(loadBackendPatterns)
const PatternTypedContract = lazy(loadPatternTypedContract)
const PatternBff = lazy(loadPatternBff)
const PatternRsc = lazy(loadPatternRsc)
const PatternEventSourcing = lazy(loadPatternEventSourcing)
const PatternCrdt = lazy(loadPatternCrdt)
const PatternSdui = lazy(loadPatternSdui)
const FunctionAtlas = lazy(loadFunctionAtlas)
const VoiceAssistant = lazy(loadVoiceAssistant)
const FormBuilderDemo = lazy(loadFormBuilderDemo)
const ThemeDemo = lazy(loadThemeDemo)
const ChartsDemo = lazy(loadChartsDemo)
const EChartsDemo = lazy(loadEChartsDemo)
const AntdDemo = lazy(loadAntdDemo)
const ChatBotDemo = lazy(loadChatBotDemo)
const ChatBotShare = lazy(loadChatBotShare)
const KitDemo = lazy(loadKitDemo)
const StudioDemo = lazy(loadStudioDemo)
const TemplatesDemo = lazy(loadTemplatesDemo)
const GalaxyGuide = lazy(loadGalaxyGuide)
const GalaxyDemo = lazy(loadGalaxyDemo)
const UtilsDemo = lazy(loadUtilsDemo)
const ReactHooksDemo = lazy(loadReactHooksDemo)
const PerfLabDemo = lazy(loadPerfLabDemo)
const ErrorBoundaryDemo = lazy(loadErrorBoundaryDemo)
const StateMachineDemo = lazy(loadStateMachineDemo)
const WebApiDemo = lazy(loadWebApiDemo)
const CommandPaletteDemo = lazy(loadCommandPaletteDemo)
const NotifyDemo = lazy(loadNotifyDemo)
const DataTableDemo = lazy(loadDataTableDemo)
const TestCenterDemo = lazy(loadTestCenterDemo)
const AssistantDemo = lazy(loadAssistantDemo)
const CreativeLab = lazy(loadCreativeLab)
const MarketBoard = lazy(loadMarketBoard)
const DataVizLab = lazy(loadDataVizLab)
const OrbitLab = lazy(loadOrbitLab)
const Playground = lazy(loadPlayground)
const Honghuang = lazy(loadHonghuang)
const ZhenXingdou = lazy(loadZhenXingdou)
const ZhenDutian = lazy(loadZhenDutian)
const ZhenYiyuan = lazy(loadZhenYiyuan)
const ZhenLiangyi = lazy(loadZhenLiangyi)
const ZhenSancai = lazy(loadZhenSancai)
const ZhenSixiang = lazy(loadZhenSixiang)
const ZhenWuxing = lazy(loadZhenWuxing)
const ZhenLiudao = lazy(loadZhenLiudao)
const ZhenQixing = lazy(loadZhenQixing)
const ZhenBagua = lazy(loadZhenBagua)
const ZhenJiugong = lazy(loadZhenJiugong)
const ZhenWar = lazy(loadZhenWar)
const Trilogy = lazy(loadTrilogy)
// 存量项目介绍（/legacy/intro）
const LegacyIntro = lazy(loadLegacyIntro)
// 存量项目功能总览（/legacy）：旧项目素材库全量扫描结果的整理统计 + 项目清单检索
const LegacyLab = lazy(loadLegacyLab)
// 功能反向索引（/legacy/features）
const LegacyFeatures = lazy(loadLegacyFeatures)
// 存量项目里的好方法与好组件（/legacy/methods）
const LegacyMethods = lazy(loadLegacyMethods)
// 功能模块总览（/legacy/modules）
const LegacyModules = lazy(loadLegacyModules)
// 存量项目入口分发（/legacy/:slug）
const LegacyEntry = lazy(loadLegacyEntry)
// 存量项目脱敏原始源码（/legacy/source/:slug）
const LegacySource = lazy(loadLegacySource)
const Stars = lazy(loadStars)
const NotVideos = lazy(loadNotVideos)
const Reader = lazy(loadReader)
const AstroBoard = lazy(() => import('./pages/AstroBoard/index.jsx'))
// 地球数据看板（/geo）：EMSC / USGS 地震 + NASA EPIC 整圆盘地球照片等，全部免密钥，经 vite-geo-proxy.mjs 服务端转发
const loadGeo = () => import('./pages/GeoBoard/index.jsx')
const GeoBoard = lazy(loadGeo)
// 海洋数据看板（/ocean）：Open-Meteo Marine 的浪高 / 浪向 / 周期 / 海温 + 涌浪风浪分量 + 十大海域速览，经 vite-ocean-proxy.mjs 转发
const loadOcean = () => import('./pages/OceanBoard/index.jsx')
const OceanBoard = lazy(loadOcean)
// 时空档案页（/timeline）：回答「数据是什么时候的」—— 各源最近抓取时刻、数据本身描述的时刻、轮换周期与当前状态
const loadTimeline = () => import('./pages/TimelineBoard/index.jsx')
const TimelineBoard = lazy(loadTimeline)
/* 大屏已拆成独立子项目 screen-app/：主站不再加载任何大屏代码或路由。
   单独启动：npm run dev:screen（端口 7103），详见 docs/FEATURES.md 10.5 */
const MicroFrontendDemo = lazy(loadMicroFrontendDemo)
const SubAppPage = lazy(loadSubAppPage)
const Login = lazy(loadLogin)
const NotFound = lazy(loadNotFound)
const CompareParentChild = lazy(loadCompareParentChild)
const CompareTwoWay = lazy(loadCompareTwoWay)
const CompareProvide = lazy(loadCompareProvide)
const CompareState = lazy(loadCompareState)
const CompareSlot = lazy(loadCompareSlot)
const CompareRef = lazy(loadCompareRef)

/* 空闲时预热所有路由 chunk，跳转时无需等待网络加载（消除“跳转延迟严重”） */
const allLoaders = [
  loadHome, loadAbout, loadDashboard, loadScanDemo, loadEmbed, loadAgent,
  loadAgentScopeDemo, loadHaenessAgentDemo, loadReActAgentDemo, loadMsiqDemo,
  loadAgentLab, loadKbQaLab, loadAguiDemo, loadAguiCasesDemo, loadA2uiDemo, loadA2uiCasesDemo,
  loadAiWorkspace, loadAiGuide, loadAguiMobileOld, loadApmAgentBranches,
  loadBackendPatterns,
  loadPatternTypedContract, loadPatternBff, loadPatternRsc,
  loadPatternEventSourcing, loadPatternCrdt, loadPatternSdui,
  loadFunctionAtlas,
  loadVoiceAssistant, loadFormBuilderDemo, loadThemeDemo, loadChartsDemo,
  loadEChartsDemo, loadAntdDemo, loadChatBotDemo, loadChatBotShare,
  loadKitDemo, loadStudioDemo, loadTemplatesDemo, loadGalaxyGuide, loadGalaxyDemo, loadUtilsDemo,
  loadReactHooksDemo, loadPerfLabDemo,
  loadErrorBoundaryDemo, loadStateMachineDemo, loadWebApiDemo,
  loadCommandPaletteDemo, loadNotifyDemo,
  loadDataTableDemo, loadTestCenterDemo, loadAssistantDemo, loadLogin,
  loadCreativeLab, loadMarketBoard, loadDataVizLab, loadOrbitLab, loadPlayground,
  loadHonghuang, loadStars, loadReader,
  loadZhenXingdou, loadZhenDutian, loadZhenYiyuan, loadZhenLiangyi,
  loadZhenSancai, loadZhenSixiang, loadZhenWuxing, loadZhenLiudao,
  loadZhenQixing, loadZhenBagua, loadZhenJiugong, loadZhenWar, loadTrilogy,
  loadLegacyIntro, loadLegacyLab, loadLegacyFeatures, loadLegacyMethods, loadLegacyEntry, loadLegacySource, loadLegacyModules,
  loadNotFound, loadCompareParentChild, loadCompareTwoWay, loadCompareProvide,
  loadCompareState, loadCompareSlot, loadCompareRef,
  loadMicroFrontendDemo,
  loadSubAppPage,
  loadGeo,
  loadOcean,
]
if (typeof window !== 'undefined') {
  const idle = window.requestIdleCallback || ((cb) => window.setTimeout(cb, 300))
  idle(() => {
    allLoaders.forEach((fn) => { try { fn() } catch { /* 预热失败可忽略 */ } })
  })
}

/* —— 加载态：跃迁主题（脉冲主星 + 轨道），见 components/PageLoader —— */

/**
 * 路由守卫：未登录跳转 /login，并记住来源路径，登录后原路返回。
 * 会话尚未从 localStorage 恢复完成时，先空白，避免闪烁。
 */
function RequireAuth({ children }) {
  const { user, ready } = useAuth()
  const location = useLocation()

  if (!ready) return null
  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }
  return children
}

/**
 * 应用根组件：装配全局 Provider 与路由表。
 * @returns {JSX.Element} 含全部 Provider 包裹与 <Routes> 的应用路由树
 */
function App() {
  // 路由级 head 元数据：覆盖 /login 在内的全部路由，页面无需各自写 effect
  usePageMeta()
  // Agent 执行完成回调（演示用，仅打印日志，供 Agent 页面 onAgentExecute 透传）
  const handleAgentExecute = (task, result) => {
    console.log('Agent 执行完成:', task, result)
  }
  return (
    /* 助手中心 Provider 提到路由外层，任意页面都可用 useAssistants() 唤起弹窗 */
    <ChangelogProvider>
      <SubAppProvider>
        <AssistantProvider>
        <Suspense fallback={<PageLoader />}>
          <Routes>
          <Route path="/login" element={<Login />} />
        <Route
          path="/"
          element={
            <RequireAuth>
              <Layout />
            </RequireAuth>
          }
        >
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="scan" element={<ScanDemo />} />
          <Route path="embed" element={<Embed />} />
          <Route path="agent" element={<Agent onAgentExecute={handleAgentExecute} />} />
          <Route path="agent-scope" element={<AgentScopeDemo />} />
          <Route path="haeness-agent" element={<HaenessAgentDemo />} />
          <Route path="react-agent" element={<ReActAgentDemo />} />
          <Route path="msiq" element={<MsiqDemo />} />
          <Route path="agent-lab" element={<AgentLab />} />
          <Route path="kb-qa" element={<KbQaLab />} />
          <Route path="ag-ui" element={<AguiDemo />} />
          <Route path="ag-ui-cases" element={<AguiCasesDemo />} />
          <Route path="a2ui" element={<A2uiDemo />} />
          <Route path="a2ui-cases" element={<A2uiCasesDemo />} />
          <Route path="ai-workspace" element={<AiWorkspace />} />
          <Route path="ai-guide" element={<AiGuide />} />
          <Route path="agui-mobile-old" element={<AguiMobileOld />} />
          <Route path="apm-agent-branches" element={<ApmAgentBranches />} />
          <Route path="backend-patterns" element={<BackendPatterns />} />
          <Route path="pattern-typed-contract" element={<PatternTypedContract />} />
          <Route path="pattern-bff" element={<PatternBff />} />
          <Route path="pattern-rsc" element={<PatternRsc />} />
          <Route path="pattern-event-sourcing" element={<PatternEventSourcing />} />
          <Route path="pattern-crdt" element={<PatternCrdt />} />
          <Route path="pattern-sdui" element={<PatternSdui />} />
          <Route path="functions" element={<FunctionAtlas />} />
          <Route path="voice" element={<VoiceAssistant />} />
          <Route path="form-builder" element={<FormBuilderDemo />} />
          <Route path="theme" element={<ThemeDemo />} />
          <Route path="charts" element={<ChartsDemo />} />
          <Route path="echarts" element={<EChartsDemo />} />
          <Route path="antd" element={<AntdDemo />} />
          <Route path="chatbot" element={<ChatBotDemo />} />
          <Route path="share" element={<ChatBotShare />} />
          <Route path="kit" element={<KitDemo />} />
          <Route path="studio" element={<StudioDemo />} />
          <Route path="templates" element={<TemplatesDemo />} />
          <Route path="galaxy" element={<GalaxyGuide />} />
          <Route path="galaxy-demo" element={<GalaxyDemo />} />
          <Route path="utils" element={<UtilsDemo />} />
          <Route path="react-hooks" element={<ReactHooksDemo />} />
          <Route path="perf-lab" element={<PerfLabDemo />} />
          <Route path="error-boundary" element={<ErrorBoundaryDemo />} />
          <Route path="state-machine" element={<StateMachineDemo />} />
          <Route path="web-api" element={<WebApiDemo />} />
          <Route path="micro-frontend" element={<MicroFrontendDemo />} />
          <Route path="micro-vue" element={<SubAppPage appKey="vue" />} />
          <Route path="micro-angular" element={<SubAppPage appKey="angular" />} />
          {/* 组件对比中心：6 个专题 */}
          <Route path="compare-parent-child" element={<CompareParentChild />} />
          <Route path="compare-two-way"      element={<CompareTwoWay />} />
          <Route path="compare-provide"      element={<CompareProvide />} />
          <Route path="compare-state"        element={<CompareState />} />
          <Route path="compare-slot"         element={<CompareSlot />} />
          <Route path="compare-ref"          element={<CompareRef />} />
          <Route path="command-palette" element={<CommandPaletteDemo />} />
          <Route path="notify" element={<NotifyDemo />} />
          <Route path="data-table" element={<DataTableDemo />} />
          <Route path="test-center" element={<TestCenterDemo />} />
          <Route path="assistant-demo" element={<AssistantDemo />} />
          {/* 创意实验室：与两个子应用的「创意」分组一一对应，便于横向对照三端写法 */}
          <Route path="creative" element={<CreativeLab />} />
          {/* 全球市场实时分析：单页，五大市场在页内 tabbar 切换，板块清单由 lib/market/config.js 驱动 */}
          <Route path="market" element={<MarketBoard />} />
          <Route path="data-viz" element={<DataVizLab />} />
          <Route path="orbit" element={<OrbitLab />} />
          <Route path="playground" element={<Playground />} />
          {/* 阵法：数术序列一元…九宫九阵 + 洪荒招牌二阵（周天星斗 / 十二都天），总览见 /honghuang */}
          <Route path="honghuang" element={<Honghuang />} />
          <Route path="zhen-yiyuan" element={<ZhenYiyuan />} />
          <Route path="zhen-liangyi" element={<ZhenLiangyi />} />
          <Route path="zhen-sancai" element={<ZhenSancai />} />
          <Route path="zhen-sixiang" element={<ZhenSixiang />} />
          <Route path="zhen-wuxing" element={<ZhenWuxing />} />
          <Route path="zhen-liudao" element={<ZhenLiudao />} />
          <Route path="zhen-qixing" element={<ZhenQixing />} />
          <Route path="zhen-bagua" element={<ZhenBagua />} />
          <Route path="zhen-jiugong" element={<ZhenJiugong />} />
          <Route path="zhen-xingdou" element={<ZhenXingdou />} />
          <Route path="zhen-dutian" element={<ZhenDutian />} />
          <Route path="zhen-war" element={<ZhenWar />} />
          {/* 遮天·完美三部曲：与洪荒文明体系并列的一套独立谱系 */}
          <Route path="trilogy" element={<Trilogy />} />
          {/* 存量项目介绍：家族 tabbar + 项目卡片，必须放在 legacy/:slug 之前 */}
          <Route path="legacy/intro" element={<LegacyIntro />} />
          {/* 存量项目功能总览 + 单项目详情 */}
          <Route path="legacy" element={<LegacyLab />} />
          {/* 功能反向索引：以功能为主，每项列出出现在哪些项目（必须放在 legacy/:slug 之前） */}
          <Route path="legacy/features" element={<LegacyFeatures />} />
          {/* 存量项目里的好方法与好组件 */}
          <Route path="legacy/methods" element={<LegacyMethods />} />
          {/* 功能模块总览：全库功能模块平铺可检索 */}
          <Route path="legacy/modules" element={<LegacyModules />} />
          {/* 存量项目的脱敏原始源码：按模块看旧项目真实代码 */}
          <Route path="legacy/source/:slug" element={<LegacySource />} />
          {/* 单个存量项目：入口分发页——React 项目走主站原生重实现工作台，
              Vue 项目指向 qiankun 子应用 */}
          <Route path="legacy/:slug" element={<LegacyEntry />} />
          {/* 周天星辰（真实星表）*/}
          <Route path="stars" element={<Stars />} />
          <Route path="astro" element={<AstroBoard />} />
          <Route path="geo" element={<GeoBoard />} />
          <Route path="ocean" element={<OceanBoard />} />
          <Route path="timeline" element={<TimelineBoard />} />
          {/* 隐藏页：不进侧边栏，手动访问 /not-videos */}
          <Route path="not-videos" element={<NotVideos />} />
          {/* 小说阅读：侧边栏底部低调入口，同 /not-videos 的呈现位置 */}
          <Route path="reader" element={<Reader />} />
          <Route path="404" element={<NotFound />} />
          <Route path="*" element={<Navigate to="/404" replace />} />
          </Route>
        </Routes>
        </Suspense>
        </AssistantProvider>
      </SubAppProvider>
    </ChangelogProvider>
  )
}

export default App
