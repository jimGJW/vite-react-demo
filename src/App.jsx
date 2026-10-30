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
import { useAuth } from './contexts/useAuth.js'
import { ChangelogProvider } from './contexts/ChangelogContext.jsx'
import { SubAppProvider } from './contexts/SubAppContext.jsx'
import { AssistantProvider } from './components/Assistants/index.jsx'
import PageLoader from './components/PageLoader/index.jsx'
import Layout from './layouts/Layout.jsx'
import './App.scss'
import './motion/motion.scss'

/* —— 路由懒加载：每个页面独立 chunk，按需加载 ——
   每个页面单独抽出 loader 函数，便于空闲时预热（prefetch），消除跳转时的加载延迟 */
const loadHome = () => import('./pages/Home/index.jsx')
const loadAbout = () => import('./pages/About/index.jsx')
const loadDashboard = () => import('./pages/Dashboard/index.jsx')
// 扫描演示页 chunk（路由 /scan）
const loadScanDemo = () => import('./pages/ScanDemo/index.jsx')
// 网页内嵌预览页 chunk（路由 /embed）
const loadEmbed = () => import('./pages/Embed/index.jsx')
// Agent 页面 chunk（路由 /agent）
const loadAgent = () => import('./pages/Agent/index.jsx')
// Agent 实验室 chunk（路由 /agent-lab）
const loadAgentLab = () => import('./pages/AgentLab/index.jsx')
// AI 开发指南 chunk（路由 /ai-guide）
const loadAiGuide = () => import('./pages/AiGuide/index.jsx')
// 函数图谱 chunk（路由 /functions）
const loadFunctionAtlas = () => import('./pages/FunctionAtlas/index.jsx')
// 语音助手 chunk（路由 /voice）
const loadVoiceAssistant = () => import('./pages/VoiceAssistant/index.jsx')
// 表单构建器演示 chunk（路由 /form-builder）
const loadFormBuilderDemo = () => import('./pages/FormBuilderDemo/index.jsx')
// 主题演示 chunk（路由 /theme）
const loadThemeDemo = () => import('./pages/ThemeDemo/index.jsx')
// 图表演示 chunk（路由 /charts）
const loadChartsDemo = () => import('./pages/ChartsDemo/index.jsx')
// ECharts 演示 chunk（路由 /echarts）
const loadEChartsDemo = () => import('./pages/EChartsDemo/index.jsx')
// Ant Design 演示 chunk（路由 /antd）
const loadAntdDemo = () => import('./pages/AntdDemo/index.jsx')
// 聊天机器人演示 chunk（路由 /chatbot）
const loadChatBotDemo = () => import('./pages/ChatBotDemo/index.jsx')
// 聊天机器人分享页 chunk（路由 /share）
const loadChatBotShare = () => import('./pages/ChatBotShare/index.jsx')
// 组件套件演示 chunk（路由 /kit）
const loadKitDemo = () => import('./pages/KitDemo/index.jsx')
// 工作台演示 chunk（路由 /studio）
const loadStudioDemo = () => import('./pages/StudioDemo/index.jsx')
// 模板演示 chunk（路由 /templates）
const loadTemplatesDemo = () => import('./pages/TemplatesDemo/index.jsx')
// 工具集演示 chunk（路由 /utils）
const loadUtilsDemo = () => import('./pages/UtilsDemo/index.jsx')
// React Hooks 演示 chunk（路由 /react-hooks）
const loadReactHooksDemo = () => import('./pages/ReactHooksDemo/index.jsx')
// 性能实验室 chunk（路由 /perf-lab）
const loadPerfLabDemo = () => import('./pages/PerfLabDemo/index.jsx')
// 错误边界演示 chunk（路由 /error-boundary）
const loadErrorBoundaryDemo = () => import('./pages/ErrorBoundaryDemo/index.jsx')
// 状态机演示 chunk（路由 /state-machine）
const loadStateMachineDemo = () => import('./pages/StateMachineDemo/index.jsx')
// Web API 演示 chunk（路由 /web-api）
const loadWebApiDemo = () => import('./pages/WebApiDemo/index.jsx')
// 命令面板演示 chunk（路由 /command-palette）
const loadCommandPaletteDemo = () => import('./pages/CommandPaletteDemo/index.jsx')
// 通知演示 chunk（路由 /notify）
const loadNotifyDemo = () => import('./pages/NotifyDemo/index.jsx')
// 数据表格演示 chunk（路由 /data-table）
const loadDataTableDemo = () => import('./pages/DataTableDemo/index.jsx')
// 测试中心演示 chunk（路由 /test-center）
const loadTestCenterDemo = () => import('./pages/TestCenterDemo/index.jsx')
// 助手中心演示 chunk（路由 /assistant-demo）
const loadAssistantDemo = () => import('./pages/AssistantDemo/index.jsx')
/* 创意实验室：与 vue-app / angular-app 的「创意」分组一一对应 */
const loadCreativeLab = () => import('./pages/CreativeLab/index.jsx')
// 数据可视化实验室 chunk（路由 /data-viz）
const loadDataVizLab = () => import('./pages/DataVizLab/index.jsx')
// 星际轨道实验室 chunk（路由 /orbit）
const loadOrbitLab = () => import('./pages/OrbitLab/index.jsx')
// 玩法实验室 chunk（路由 /playground）
const loadPlayground = () => import('./pages/Playground/index.jsx')
/* 洪荒三阵（周天星斗 + 十二都天神煞 + 九宫八卦）与周天星辰（真实星表）——一虚一实两个入口 */
const loadHonghuang = () => import('./pages/Honghuang/index.jsx')
// 周天星辰（真实星表）chunk（路由 /stars）
const loadStars = () => import('./pages/Stars/index.jsx')
/* 隐藏视频轮播页：只在路由表注册，不进侧边栏 navItems，需手动访问 /not-videos */
const loadNotVideos = () => import('./pages/NotVideos/index.jsx')
// 登录页 chunk（路由 /login，独立渲染不走 Layout）
const loadLogin = () => import('./pages/Login/index.jsx')
// 404 页 chunk（路由 /404）
const loadNotFound = () => import('./pages/NotFound/index.jsx')
// 父子传值对比 chunk（路由 /compare-parent-child）
const loadCompareParentChild = () => import('./pages/Compare/ParentChild/index.jsx')
// 双向绑定对比 chunk（路由 /compare-two-way）
const loadCompareTwoWay = () => import('./pages/Compare/TwoWay/index.jsx')
// provide/inject 对比 chunk（路由 /compare-provide）
const loadCompareProvide = () => import('./pages/Compare/Provide/index.jsx')
// 全局状态对比 chunk（路由 /compare-state）
const loadCompareState = () => import('./pages/Compare/State/index.jsx')
// 插槽对比 chunk（路由 /compare-slot）
const loadCompareSlot = () => import('./pages/Compare/Slot/index.jsx')
// ref 对比 chunk（路由 /compare-ref）
const loadCompareRef = () => import('./pages/Compare/Ref/index.jsx')
/* Vue / Angular 演示已迁移至 qiankun 子应用（micro-apps/vue-app、micro-apps/angular-app），
   通过 /micro-frontend 页面运行时融合，主应用不再携带 Vue/Angular 运行时。 */

const loadMicroFrontendDemo = () => import('./pages/MicroFrontendDemo/index.jsx')
/* 子应用独立宿主页：每个 qiankun 子应用一个直达页（进入即自动加载） */
const loadSubAppPage = () => import('./pages/SubAppPage/index.jsx')
const Home = lazy(loadHome)
const About = lazy(loadAbout)
const Dashboard = lazy(loadDashboard)
const ScanDemo = lazy(loadScanDemo)
const Embed = lazy(loadEmbed)
const Agent = lazy(loadAgent)
const AgentLab = lazy(loadAgentLab)
const AiGuide = lazy(loadAiGuide)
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
const DataVizLab = lazy(loadDataVizLab)
const OrbitLab = lazy(loadOrbitLab)
const Playground = lazy(loadPlayground)
const Honghuang = lazy(loadHonghuang)
const Stars = lazy(loadStars)
const NotVideos = lazy(loadNotVideos)
const AstroBoard = lazy(() => import('./pages/AstroBoard/index.jsx'))
// 地球看板 chunk（路由 /geo）
const loadGeo = () => import('./pages/GeoBoard/index.jsx')
const GeoBoard = lazy(loadGeo)
// 海洋看板 chunk（路由 /ocean）
const loadOcean = () => import('./pages/OceanBoard/index.jsx')
const OceanBoard = lazy(loadOcean)
// 时间版本页 chunk（路由 /timeline）
const loadTimeline = () => import('./pages/TimelineBoard/index.jsx')
const TimelineBoard = lazy(loadTimeline)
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
  loadAgentLab,
  loadAiGuide,
  loadFunctionAtlas,
  loadVoiceAssistant, loadFormBuilderDemo, loadThemeDemo, loadChartsDemo,
  loadEChartsDemo, loadAntdDemo, loadChatBotDemo, loadChatBotShare,
  loadKitDemo, loadStudioDemo, loadTemplatesDemo, loadUtilsDemo,
  loadReactHooksDemo, loadPerfLabDemo,
  loadErrorBoundaryDemo, loadStateMachineDemo, loadWebApiDemo,
  loadCommandPaletteDemo, loadNotifyDemo,
  loadDataTableDemo, loadTestCenterDemo, loadAssistantDemo, loadLogin,
  loadCreativeLab, loadDataVizLab, loadOrbitLab, loadPlayground,
  loadHonghuang, loadStars,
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
          <Route path="agent-lab" element={<AgentLab />} />
          <Route path="ai-guide" element={<AiGuide />} />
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
          <Route path="data-viz" element={<DataVizLab />} />
          <Route path="orbit" element={<OrbitLab />} />
          <Route path="playground" element={<Playground />} />
          {/* 洪荒三阵（星斗 + 神煞 + 九宫，考据分层）与周天星辰（真实星表）*/}
          <Route path="honghuang" element={<Honghuang />} />
          <Route path="stars" element={<Stars />} />
          <Route path="astro" element={<AstroBoard />} />
          <Route path="geo" element={<GeoBoard />} />
          <Route path="ocean" element={<OceanBoard />} />
          <Route path="timeline" element={<TimelineBoard />} />
          {/* 隐藏页：不进侧边栏，手动访问 /not-videos */}
          <Route path="not-videos" element={<NotVideos />} />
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
