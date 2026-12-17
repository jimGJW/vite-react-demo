/**
 * Layout.jsx · 全局布局框架（顶栏 + 侧边栏 + 内容区）
 * ===============================================================
 * navItems 是全站侧边栏导航的唯一来源：新增页面务必在 buildNavItems 里补菜单项，
 * 否则路由可访问但入口不可见（路由本体注册在 App.jsx）。
 * 关键约定：菜单 label 一律走 i18n t()（新增键走 scripts/i18n-set.mjs）；
 * 分组展开态/侧边栏三态/顶栏显隐持久化在 localStorage（app.layout.v1），
 * 新分组需同步登记进 NAV_GROUP_KEYS 才会自动为老用户展开。
 * 子应用功能菜单由 qiankun props.registerMenu 动态注册，离开宿主页即清空。
 * 改坏影响：全站导航、页面标题、阅读进度条与子应用联动同时失效。
 * 依赖/插件：antd + @ant-design/icons（仅按钮/下拉等操作图标）；侧栏导航图标
 * 统一用本地彩色 ColorIcon（icons.js 由 scripts/color-icons-gen.mjs 离线生成，
 * 不依赖外网 iconfont）；React 19 需 v5-patch-for-react-19 补丁，已在 main.jsx 引入。
 */
import { useCallback, useEffect, useMemo, useRef, useState, Fragment, lazy, Suspense } from 'react'
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { Menu, Button, Avatar, Dropdown, Typography, Tooltip, Badge, Input, Select } from 'antd'
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  EyeInvisibleOutlined,
  EyeOutlined,
  LogoutOutlined,
  ThunderboltOutlined,
  DownOutlined,
  VideoCameraOutlined,
  BookOutlined,
  GlobalOutlined,
  HistoryOutlined,
  CheckOutlined,
  MenuOutlined,
  SearchOutlined,
} from '@ant-design/icons'
import ColorIcon from '../components/ColorIcon/index.jsx'
import { useAuth } from '../contexts/useAuth.js'
import Assistants, { useAssistants } from '../components/Assistants/index.jsx'
import MenuLocator from '@components/MenuLocator'
import { useI18n, LANGUAGES, pickText } from '../i18n/index.js'
import { PeriodTag } from '../components/Changelog/PeriodTag.jsx'
// 抽屉本体要 import 完整 releases.js（118KB changes 详情），改为按需加载：
// 首屏不引入，用户首次打开时间轴时才拉取，避免完整数据进首屏 preload。
const ChangelogDrawer = lazy(() => import('../components/Changelog/ChangelogDrawer.jsx'))
import { useChangelog } from '../contexts/ChangelogContext.jsx'
import { useSubApps } from '../contexts/SubAppContext.jsx'
import { PageTransition } from '../motion/index.jsx'
import { buildHeaderPanelSections } from './headerPanel.js'
import { filterNavItems, filterByRelease, collectGroupKeys } from './navSearch.js'
import {
  flattenNavItems, findNavEntry, readNavRecent, writeNavRecent,
  pushNavRecent, NAV_RECENT_LIMIT,
} from './navLocate.js'
import { MICRO_APPS } from '../micros/config.js'
// 首屏只用批次摘要（19KB），完整 changes 详情（118KB）由抽屉 ChangelogDrawer 按需加载
import { ROUTE_RELEASES, getRelease, RELEASES, TOTAL_CHANGES } from '../components/Changelog/releases-summary.js'
import { LEGACY_MANIFEST } from '../lib/legacy/manifest.js'
import { titleOf } from '../lib/legacy/projectCode.js'
import { LEGACY_HUB_ITEMS } from '../lib/legacy/hub.js'
import { getPageMeta } from '../lib/pageMeta.js'
import './Layout.scss'

const { Text } = Typography

/* 页脚年份在模块加载时算一次：渲染期读时钟违反 react-hooks 纯度规则，
   且 SSR 与 CSR 若跨年会输出不同文案（与 releases.js 的 NOW_MS 同口径）。 */
const FOOTER_YEAR = new Date().getFullYear()

/* —— 分组 key 与语言无关（localStorage 迁移逻辑复用），单独抽出 ——
   ⚠ 这里只放「顶层分组」：group-agentlab 下的 split / docs 是二级子菜单，
     它们若混进来会被手风琴当成同级分组，点三级条目时把父级收掉（二级/三级冲突）。
   ⚠ 顺序即侧边栏顺序：group-aidocs（AI 文档）置顶 —— 12/15 用户要求
     「ai-guide 单独一个 menu 出来，放到最前面」；协议文档、生产解析都从这里进。 */
const NAV_GROUP_KEYS = [
  'group-aidocs', 'group-agentlab', 'group-agentscope', 'group-ai', 'group-learn', 'group-zhen', 'group-toolbox',
  'group-compare', 'group-case', 'group-creative', 'group-databoards', 'group-dataviz', 'group-micro', 'group-legacy',
]

/* 12/16 顺序：group-ai（智能交互）整组挪到 group-agentscope 之后，chatbot 归 agentlab。
   12/15 定稿：全站所有菜单一律平铺一级，已无任何二级子菜单（分离模式 / 生产实战 / 协议文档
   这类分类都收进 /ai-guide 页面的 tab，不再在侧边栏铺 ?doc= 链接）。
   此表保留为空对象作为通用防残留机制：accordionKeys 依赖它过滤已撤销的二级 key，
   将来若真要加二级子菜单，在这里登记父级即可。 */
const NESTED_GROUP_PARENT = {}

/* —— 存量项目侧栏：五个模块作为菜单项，不再逐个列项目 / 不再铺页内 tabbar ——
   ⚠ 12/01 用户要求「不要那么多 menu」：原来家族 + 47 个项目名铺成二级菜单；
   ⚠ 12/02 十七轮曾把五模块收成页内一条 sticky tabbar；十八轮用户反馈
     「tabbar 做成 menu 里更合适，现在四不像」——五模块回归侧栏菜单，
     路由清单仍只从 hub.js 的 LEGACY_HUB_ITEMS 派生。
   ⚠ 子应用 Vue 不在 React 主站显示，只统计 host='react' 的项目。 */
const LEGACY_REACT_COUNT = LEGACY_MANIFEST.filter((p) => p.host === 'react').length

/* —— 导航配置：icon 全部用 antd 图标组件，label 经 t() 取多语言文案 —— */
/**
 * 构建侧边栏导航树（navItems）——全站导航唯一来源，改坏则对应入口不可见。
 * @param {Function} t i18n 翻译函数，label 全部经它取多语言文案
 * @returns {Array} antd Menu items 结构的导航树（含分组、分隔符与子应用入口）
 */
function buildNavItems(t) {
  return [
    { key: '/', icon: <ColorIcon name="Home" />, label: t('nav.home') },
    {
      /* AI 文档（12/16 定稿）：整站最前的一级入口，menu 与文档中心一级分类 tabbar 一一对应。
         ① 6 个分类 menu 各带 ?doc=<该组代表文档 key>，点进去按文档 key 反查分组，切到对应
            一级分类 tab；不再单列「AI 开发文档中心」总入口（用户 12/16 要求去掉）；
         ② menu 只到「分类」粒度（通用/协议/生产项目/乐享/项目工程/测试报告），
            逐份文档仍由页面内「一级分类 tab → 二级文档 tab」索引，不在侧栏铺；
         ③ 两份生产取证页（apm-agent 双分支 / mobile-old AG-UI 全链路）按用户要求仍留本组；
            六范式案例页归「Agent 框架」分组。 */
      key: 'group-aidocs',
      icon: <ColorIcon name="Read" />,
      label: 'AI 文档',
      children: [
        { key: '/ai-guide?doc=guide', icon: <ColorIcon name="Book" />, label: '通用 AI 文档' },
        { key: '/ai-guide?doc=agentui', icon: <ColorIcon name="Api" />, label: 'AG-UI / A2UI 文档' },
        { key: '/ai-guide?doc=prod-analysis-dashboard', icon: <ColorIcon name="DeploymentUnit" />, label: '生产项目更新' },
        { key: '/ai-guide?doc=lx-nav', icon: <ColorIcon name="FolderOpen" />, label: '乐享知识库' },
        { key: '/ai-guide?doc=features', icon: <ColorIcon name="Code" />, label: '项目工程文档' },
        { key: '/ai-guide?doc=report-page-list', icon: <ColorIcon name="BarChart" />, label: '测试报告' },
        /* 生产取证页：用户要求保留在 AI 文档组 */
        { key: '/apm-agent-branches', icon: <ColorIcon name="Branches" />, label: 'APM Agent 双分支解析' },
        { key: '/agui-mobile-old', icon: <ColorIcon name="Api" />, label: 'AGUI 生产链路全解' },
      ],
    },
    {
      /* AI Agent 实验场：只留可操作的演示页，全部平铺一级，不再有二级子菜单。
         12/16 定稿：六范式案例页归「Agent 框架」分组、生产取证页归「AI 文档」分组；
         对话助手 chatbot 按用户要求归本组，与案例对话同层，方便就地提问验证。
         这里保留协议演示、案例对话、对话助手、工作台与实验室共八个入口。 */
      key: 'group-agentlab', icon: <ColorIcon name="NodeIndex" />, label: t('nav.groupAgentLab'),
      children: [
        { key: '/chatbot', icon: <ColorIcon name="Message" />, label: t('nav.chatbot') },
        { key: '/ag-ui', icon: <ColorIcon name="Api" />, label: t('nav.agui') },
        { key: '/ag-ui-cases', icon: <ColorIcon name="Message" />, label: 'AG-UI 案例对话' },
        { key: '/a2ui', icon: <ColorIcon name="Interaction" />, label: t('nav.a2ui') },
        { key: '/a2ui-cases', icon: <ColorIcon name="Message" />, label: 'A2UI 案例对话' },
        { key: '/ai-workspace', icon: <ColorIcon name="Appstore" />, label: 'AI 工作台' },
        { key: '/agent-lab', icon: <ColorIcon name="Aim" />, label: t('nav.agentLab') },
        { key: '/kb-qa', icon: <ColorIcon name="FileSearch" />, label: t('nav.kbQa') },
      ],
    },
    {
      /* Agent 框架 / 平台接入演示：前后端物理分离，后端为 Python 服务，前端只走 /api/* 接口。
         Microsoft IQ 是企业上下文层（非推理框架），与三框架并列便于横向对照。
         12/16 补入前后端 AI 范式案例：BFF / RSC / CRDT 等六范式页 + 集中比较页，
         它们是「框架怎么接入业务」的可操作案例，与三框架接入同属技术框架范畴。 */
      key: 'group-agentscope', icon: <ColorIcon name="Robot" />, label: 'Agent 框架',
      children: [
        { key: '/agent-scope', icon: <ColorIcon name="Code" />, label: 'AgentScope 接入' },
        { key: '/haeness-agent', icon: <ColorIcon name="Code" />, label: 'HaenessAgent 接入' },
        { key: '/react-agent', icon: <ColorIcon name="Code" />, label: 'ReActAgent 接入' },
        { key: '/msiq', icon: <ColorIcon name="Code" />, label: 'Microsoft IQ 接入' },
        { key: '/backend-patterns', icon: <ColorIcon name="Appstore" />, label: t('nav.backendPatterns') },
        { key: '/pattern-typed-contract', icon: <ColorIcon name="Code" />, label: t('nav.patternTypedContract') },
        { key: '/pattern-bff', icon: <ColorIcon name="Cluster" />, label: t('nav.patternBff') },
        { key: '/pattern-rsc', icon: <ColorIcon name="Thunderbolt" />, label: t('nav.patternRsc') },
        { key: '/pattern-event-sourcing', icon: <ColorIcon name="History" />, label: t('nav.patternEventSourcing') },
        { key: '/pattern-crdt', icon: <ColorIcon name="Branches" />, label: t('nav.patternCrdt') },
        { key: '/pattern-sdui', icon: <ColorIcon name="SafetyCertificate" />, label: t('nav.patternSdui') },
      ],
    },
    {
      /* 智能交互（原「AI 助手」）：12/16 用户改名 + 整组挪到 Agent 框架之后。
         对话助手 chatbot 已归「AI Agent 实验场」，这里剩分享 / 语音 / 执行控制台三项。 */
      key: 'group-ai', icon: <ColorIcon name="Robot" />, label: '智能交互',
      children: [
        { key: '/share', icon: <ColorIcon name="ShareAlt" />, label: t('nav.share') },
        { key: '/voice', icon: <ColorIcon name="Audio" />, label: t('nav.voice') },
        { key: '/agent', icon: <ColorIcon name="Aim" />, label: t('nav.agent') },
      ],
    },
    {
      /* 智学馆（原「学习类目」）：12/15 归位后只留**纯学习向**入口 ——
         React Hooks 教学与函数图谱，外加两类快捷入口（命令面板 / 快捷助手）。
         AI 文档中心（/ai-guide）与生产实战解析已在 12/15 上移到顶层的「AI 文档」分组，
         这里不再重复同一入口 —— 一个页面只该有一个菜单位置。 */
      key: 'group-learn', icon: <ColorIcon name="Book" />, label: t('nav.groupLearn'),
      children: [
        { key: '/react-hooks', icon: <ColorIcon name="Bulb" />, label: t('nav.reactHooks') },
        { key: '/functions', icon: <ColorIcon name="Function" />, label: t('nav.functions') },
        { key: '/command-palette', icon: <ColorIcon name="Code" />, label: t('nav.commandPalette') },
        { key: '/assistant-demo', icon: <ColorIcon name="Thunderbolt" />, label: t('nav.assistantDemo') },
      ],
    },
    {
      /* 阵法（原「洪荒三阵」）：数术序列一元…九宫九阵（太一→阴阳→天地人→太少阴阳→五行→
         六道→七曜→八卦→洛书九宫）+ 洪荒小说招牌二阵（周天星斗 / 十二都天神煞）。
         独立成顶级分组：十一座阵各自成页，另有 /honghuang 总览页做入口与考据索引。 */
      key: 'group-zhen', icon: <ColorIcon name="Cluster" />, label: t('nav.groupZhen'),
      children: [
        { key: '/honghuang', icon: <ColorIcon name="Partition" />, label: t('nav.honghuang') },
        { key: '/zhen-war', icon: <ColorIcon name="Thunderbolt" />, label: t('nav.zhenWar') },
        { key: '/trilogy', icon: <ColorIcon name="Highlight" />, label: t('nav.trilogy') },
        {
          key: '__sep-zhen-sequence__',
          disabled: true,
          className: 'menu-sep-title',
          label: (
            <span className="sep-title">
              <span className="sep-title__line" />
              <span className="sep-title__text">{t('nav.zhenSequence')}</span>
              <span className="sep-title__line" />
            </span>
          ),
        },
        { key: '/zhen-yiyuan', icon: <ColorIcon name="Cluster" />, label: t('nav.zhenYiyuan') },
        { key: '/zhen-liangyi', icon: <ColorIcon name="Apartment" />, label: t('nav.zhenLiangyi') },
        { key: '/zhen-sancai', icon: <ColorIcon name="Branches" />, label: t('nav.zhenSancai') },
        { key: '/zhen-sixiang', icon: <ColorIcon name="Gold" />, label: t('nav.zhenSixiang') },
        { key: '/zhen-wuxing', icon: <ColorIcon name="Fire" />, label: t('nav.zhenWuxing') },
        { key: '/zhen-liudao', icon: <ColorIcon name="NodeIndex" />, label: t('nav.zhenLiudao') },
        { key: '/zhen-qixing', icon: <ColorIcon name="Sun" />, label: t('nav.zhenQixing') },
        { key: '/zhen-bagua', icon: <ColorIcon name="Moon" />, label: t('nav.zhenBagua') },
        { key: '/zhen-jiugong', icon: <ColorIcon name="Number" />, label: t('nav.zhenJiugong') },
        {
          key: '__sep-zhen-novel__',
          disabled: true,
          className: 'menu-sep-title',
          label: (
            <span className="sep-title">
              <span className="sep-title__line" />
              <span className="sep-title__text">{t('nav.zhenNovel')}</span>
              <span className="sep-title__line" />
            </span>
          ),
        },
        { key: '/zhen-xingdou', icon: <ColorIcon name="Star" />, label: t('nav.zhenXingdou') },
        { key: '/zhen-dutian', icon: <ColorIcon name="Block" />, label: t('nav.zhenDutian') },
      ],
    },
    {
      key: 'group-toolbox', icon: <ColorIcon name="Tool" />, label: t('nav.groupToolbox'),
      children: [
        { key: '/scan', icon: <ColorIcon name="Scan" />, label: t('nav.scan') },
        { key: '/kit', icon: <ColorIcon name="Thunderbolt" />, label: t('nav.kit') },
        { key: '/studio', icon: <ColorIcon name="Codepen" />, label: t('nav.studio') },
        { key: '/templates', icon: <ColorIcon name="Appstore" />, label: t('nav.templates') },
        /* Uiverse Galaxy 专题：指南 + 真实组件展厅，中文直给（不新增 i18n 键） */
        { key: '/galaxy', icon: <ColorIcon name="Appstore" />, label: 'Galaxy 使用指南' },
        { key: '/galaxy-demo', icon: <ColorIcon name="Highlight" />, label: 'Galaxy 组件展厅' },
  { key: '/utils', icon: <ColorIcon name="Tool" />, label: t('nav.utils') },
        { key: '/embed', icon: <ColorIcon name="Desktop" />, label: t('nav.embed') },
        { key: '/form-builder', icon: <ColorIcon name="Form" />, label: t('nav.formBuilder') },
        { key: '/theme', icon: <ColorIcon name="BgColors" />, label: t('nav.theme') },
        { key: '/charts', icon: <ColorIcon name="BarChart" />, label: t('nav.charts') },
        { key: '/echarts', icon: <ColorIcon name="Dashboard" />, label: t('nav.echarts') },
        { key: '/notify', icon: <ColorIcon name="Bell" />, label: t('nav.notify') },
        { key: '/data-table', icon: <ColorIcon name="Table" />, label: t('nav.dataTable') },
        { key: '/login', icon: <ColorIcon name="Lock" />, label: t('nav.login') },
      ],
    },
    {
      key: 'group-compare', icon: <ColorIcon name="FundProjectionScreen" />, label: t('nav.groupCompare'),
      children: [
        { key: '/antd', icon: <ColorIcon name="Appstore" />, label: t('nav.antd') },
        {
          key: '__sep-compare__',
          disabled: true,
          className: 'menu-sep-title',
          label: (
            <span className="sep-title">
              <span className="sep-title__line" />
              <span className="sep-title__text">{t('nav.compareCases')}</span>
              <span className="sep-title__line" />
            </span>
          ),
        },
        { key: '/compare-parent-child', icon: <ColorIcon name="Api" />, label: t('nav.parentChild') },
        { key: '/compare-two-way', icon: <ColorIcon name="Interaction" />, label: t('nav.twoWay') },
        { key: '/compare-provide', icon: <ColorIcon name="ShareAlt" />, label: t('nav.provide') },
        { key: '/compare-state', icon: <ColorIcon name="Team" />, label: t('nav.state') },
        { key: '/compare-slot', icon: <ColorIcon name="Partition" />, label: t('nav.slot') },
        { key: '/compare-ref', icon: <ColorIcon name="Aim" />, label: t('nav.ref') },
      ],
    },
    {
      key: 'group-case', icon: <ColorIcon name="Experiment" />, label: t('nav.groupCase'),
      children: [
        { key: '/perf-lab', icon: <ColorIcon name="Rocket" />, label: t('nav.perfLab') },
        { key: '/error-boundary', icon: <ColorIcon name="SafetyCertificate" />, label: t('nav.errorBoundary') },
        { key: '/state-machine', icon: <ColorIcon name="NodeIndex" />, label: t('nav.stateMachine') },
        { key: '/web-api', icon: <ColorIcon name="Api" />, label: t('nav.webApi') },
      ],
    },
    {
      /* 创意分组：与两个子应用的「创意」分组一一对应（同一批 demo 三端各写一遍），
         便于横向对照 React / Vue / Angular 三套框架的写法差异 */
      key: 'group-creative', icon: <ColorIcon name="Highlight" />, label: t('nav.groupCreative'),
      children: [
        { key: '/creative', icon: <ColorIcon name="Star" />, label: t('nav.creative') },
        /* 全球市场实时分析：创意分组下的二级菜单项（不再铺三级）。
           五大市场在同一页用 tabbar 切换；label 中文直给不新增 i18n 键（11/17 约定）。 */
        { key: '/market', icon: <ColorIcon name="BarChart" />, label: '全球市场实时分析' },
        { key: '/data-viz', icon: <ColorIcon name="HeatMap" />, label: t('nav.dataViz') },
        { key: '/orbit', icon: <ColorIcon name="Compass" />, label: t('nav.orbit') },
        { key: '/stars', icon: <ColorIcon name="RadarChart" />, label: t('nav.stars') },
        { key: '/playground', icon: <ColorIcon name="Block" />, label: t('nav.playground') },
      ],
    },
    {
      /* 数据看板分组：深空 / 地球 / 海洋 / 时间版本——「天上、地下、海洋、时间」四位一体。
         与「控制台」同级的顶级分组（原先挤在「创意」分组尾部，现独立成组便于发现） */
      key: 'group-databoards', icon: <ColorIcon name="BarChart" />, label: t('nav.groupDataboards'),
      children: [
        { key: '/astro', icon: <ColorIcon name="Global" />, label: t('nav.astro') },
        { key: '/geo', icon: <ColorIcon name="Environment" />, label: t('nav.geo') },
        { key: '/ocean', icon: <ColorIcon name="RadarChart" />, label: t('nav.ocean') },
        /* 时空档案：三大看板 18 个数据源的时间档案 + 聚合名词库（模糊检索） */
        { key: '/timeline', icon: <ColorIcon name="FieldTime" />, label: t('nav.timeline') },
      ],
    },
    {
      /* 子应用固定入口：启动 npm run dev:all 后，点这两项直达独立宿主页，
         进入即自动加载对应子应用；加载后子应用自身的功能菜单会动态追加到侧边栏 */
      key: 'group-micro', icon: <ColorIcon name="DeploymentUnit" />, label: t('nav.groupMicro'),
      children: [
        { key: '/micro-frontend', icon: <ColorIcon name="Partition" />, label: t('nav.microFrontend') },
        {
          key: '/micro-vue',
          icon: <span className="micro-dot" style={{ background: '#42b883' }} />,
          label: t('nav.microVue'),
        },
        {
          key: '/micro-angular',
          icon: <span className="micro-dot" style={{ background: '#dd0031' }} />,
          label: t('nav.microAngular'),
        },
      ],
    },
    {
      /* 存量项目：五个模块直接作为侧栏菜单项（用户 12/02 十八轮要求
         「把 tabbar 做成 menu 里更合适」）。路由清单唯一真源是 hub.js，
         这里只做 map，不重复维护五个路径；项目详情页仍归到本分组下。 */
      key: 'group-legacy', icon: <ColorIcon name="FolderOpen" />, label: `存量项目（${LEGACY_REACT_COUNT}）`,
      children: LEGACY_HUB_ITEMS.map((it) => ({
        key: it.value,
        icon: <ColorIcon name="Appstore" />,
        label: it.label,
      })),
    },
    { key: '/dashboard', icon: <ColorIcon name="Dashboard" />, label: t('nav.dashboard') },
    { key: '/test-center', icon: <ColorIcon name="Experiment" />, label: t('nav.testCenter') },
    { key: '/about', icon: <ColorIcon name="InfoCircle" />, label: t('nav.about') },
  ]
}

/* 从导航树提取「当前路由」对应的菜单文案（纯字符串），供 header 中部标题使用。
   精确匹配 → 最长前缀匹配；找不到回退到品牌名。 */
function findPageTitle(items, pathname) {
  const flat = []
  // 递归摊平导航树，只收集 key 为路由路径的叶子项
  const walk = (arr) => arr.forEach((it) => {
    if (it.children) walk(it.children)
    else if (typeof it.key === 'string' && it.key.startsWith('/')) flat.push(it)
  })
  walk(items)
  const exact = flat.find((it) => it.key === pathname)
  if (exact) return exact.label
  const prefix = flat
    .filter((it) => it.key !== '/' && pathname.startsWith(it.key))
    .sort((a, b) => b.key.length - a.key.length)
  return prefix.length ? prefix[0].label : null
}

/* 在侧边栏 antd Menu 里按菜单 key 找到对应的 DOM 项。
   rc-menu 的 data-menu-id 形如 `${uuid}-${key}`，用「后缀比对」而非 CSS 选择器，
   避免 key 里的 / ? : 等字符需要转义的问题（key 形如 /ai-guide?doc=agentui、micro:vue:/kit）。
   只在侧边栏菜单作用域内查找，避免误命中页面自身的菜单。 */
function findSidebarMenuItem(key) {
  if (!key || typeof document === 'undefined') return null
  const scope = document.querySelector('.app-shell .sidebar-menu')
  if (!scope) return null
  const suffix = `-${key}`
  const nodes = scope.querySelectorAll('[data-menu-id]')
  for (const node of nodes) {
    const id = node.getAttribute('data-menu-id') || ''
    if (id.endsWith(suffix)) return node
  }
  return null
}

/* 给「路由项」追加时间段下标 icon（侧边栏文字右上角小徽标），并按当前选中的批次高亮。
   selected==='all'（默认全选）时不做额外高亮；
   选中某批次时：属于该批次的项加 period-hit 高亮（用该批次颜色），其余淡化 period-off。
   分组项递归处理 children；非路由 key（分组 / 分隔符）原样保留。
   注意：仅作用于 antd Menu，Vue 菜单 label 必须是字符串，不注入。 */
function decorateMenuItems(items, selected) {
  return items.map((it) => {
    if (it.children) return { ...it, children: decorateMenuItems(it.children, selected) }
    /* 带 ?app= 参数的子应用菜单项，PeriodTag 按纯路径查批次 */
    const route = typeof it.key === 'string' && it.key.startsWith('/') ? it.key.split('?')[0] : null
    if (!route) return it

    const labelNode = (
      <span className="nav-label-with-tag">
        <span className="nav-label-text">{it.label}</span>
        <PeriodTag route={route} />
      </span>
    )

    let className
    let style
    if (selected && selected !== 'all') {
      const inRelease = (ROUTE_RELEASES[route] || []).includes(selected)
      if (inRelease) {
        className = 'nav-item--period-hit'
        const r = getRelease(selected)
        if (r) style = { '--period-color': r.color }
      } else {
        className = 'nav-item--period-off'
      }
    }
    return { ...it, label: labelNode, className, style }
  })
}

/**
 * 侧栏手风琴收口：顶层分组（NAV_GROUP_KEYS）一次只保留一个，二级子分组跟随其所属顶层分组。
 *
 * 旧实现「取最后一个 key」有一个回归：antd 的 onOpenChange 全量回传所有展开 key
 * （含嵌套子分组的父级链），取末位会把嵌套分组的父级收掉 —— 内层菜单永远展不开、
 * 菜单定位器对深层条目也静默失败。这里改为按「顶层分组 key」收口：
 * 顶层只留 primary（本次点击/自动展开的那一个）；二级子分组只保留其父级仍在的，
 * 其余随顶层分组一起清掉，避免切换分组后子菜单残留。
 *
 * @param {string[]} keys 全量展开 key
 * @param {string} [primaryTop] 期望保留的顶层分组；不传时保留 keys 里最后一个顶层分组
 */
const accordionKeys = (keys, primaryTop) => {
  if (!Array.isArray(keys)) return []
  const topKeys = keys.filter((k) => NAV_GROUP_KEYS.includes(k))
  if (!topKeys.length) return keys
  const keep = primaryTop && topKeys.includes(primaryTop) ? primaryTop : topKeys[topKeys.length - 1]
  return keys.filter((k) => {
    if (NAV_GROUP_KEYS.includes(k)) return k === keep
    const parent = NESTED_GROUP_PARENT[k]
    return !parent || parent === keep
  })
}

/* 默认只展开第一个分组（AI），其余入口点一下即展开 —— 与「每次只能打开一个」一致 */
const DEFAULT_OPEN_KEYS = [NAV_GROUP_KEYS[0]]

/**
 * 新加的分组（如「子应用 (qiankun)」「创意」）在老用户的 localStorage 里不存在，
 * 直接沿用持久化的 openKeys 会保持折叠 → 用户「在菜单里找不到入口」。
 *
 * 用一个单独的「已见过分组」清单做**一次性迁移**：只有从没出现过的分组才补进展开态，
 * 之后用户自己折叠能正常持久化（早期的做法是每次读取都强行并进去，导致折叠永远不生效）。
 */
const SEEN_GROUPS_KEY = 'app.layout.seen-groups.v1'
// 读取「用户已见过的分组」清单（解析失败按空清单处理）
function readSeenGroups() {
  try { return JSON.parse(localStorage.getItem(SEEN_GROUPS_KEY) || '[]') } catch { return [] }
}
// 把当前全部分组写入「已见过」清单，供下次做新增分组的一次性展开迁移
function writeSeenGroups() {
  try { localStorage.setItem(SEEN_GROUPS_KEY, JSON.stringify(NAV_GROUP_KEYS)) } catch { /* ignore */ }
}

const LS_KEY = 'app.layout.v1'
const DEFAULT = { sidebarMode: 'expanded', headerVisible: true, openKeys: DEFAULT_OPEN_KEYS }

// 读取布局持久化状态：解析失败时回落到默认值
function readLayout() {
  try {
    const raw = localStorage.getItem(LS_KEY)
    if (!raw) return DEFAULT
    const parsed = JSON.parse(raw)
    const seen = readSeenGroups()
    const fresh = NAV_GROUP_KEYS.filter((k) => !seen.includes(k))
    return {
      ...DEFAULT,
      ...parsed,
      /* 老用户 localStorage 里可能是「全展开」，读入时收敛为单个分组 */
      openKeys: accordionKeys([...new Set([...(parsed.openKeys?.length ? parsed.openKeys : DEFAULT_OPEN_KEYS), ...fresh])]),
    }
  } catch { return DEFAULT }
}
// 写入布局持久化状态（隐私模式等写入失败时静默忽略）
function writeLayout(v) {
  try { localStorage.setItem(LS_KEY, JSON.stringify(v)) } catch { /* ignore */ }
}

/**
 * 布局结构（严格一个滚动容器：.app-main-scroll）
 *
 *  .app-shell                       flex-col / h-screen / overflow-hidden  ← 全局不滚动
 *  ├─ header  .app-header           flex / height: var(--lh, 64px) 可隐藏（lh=0）
 *  ├─ section .app-body             flex / flex-1 / min-h-0 / overflow-hidden
 *  │    ├─ aside .app-sidebar       width: var(--sw) / flex-shrink-0 三态
 *  │    └─ div   .app-main-wrap     flex-1 / min-w-0 / display:flex / flex-col
 *  │          └─ main .app-main-scroll  flex-1 / min-h-0 / overflow-y-auto ← 唯一滚动层
 *  │                 └─ Outlet
 *  └─ footer .app-footer（可选，随内容区展开）
 */
export default function Layout() {
  const { pathname, search } = useLocation()
  const { user, logout } = useAuth()
  const { selected, setSelected, openChangelog, everOpened: changelogEverOpened } = useChangelog()
  const { subApps, requestSubApp } = useSubApps()
  const { t, lang, setLang } = useI18n()
  const navigate = useNavigate()

  /* 导航项随语言重建（label 全部走 i18n 文案） */
  const navItems = useMemo(() => buildNavItems(t), [t])

  /* 版本下拉选项：全部 + 14 个批次（按时间正序），颜色点 + 短日期，悬停显示完整批次名 */
  const versionOptions = useMemo(() => [
    { value: 'all', label: '全部版本' },
    ...RELEASES.map((r) => ({
      value: r.id,
      label: (
        <span className="nav-version-opt" title={`${r.label} ${pickText(r.title, lang)}`}>
          <span className="nav-version-dot" style={{ background: r.color }} />
          {r.short}
        </span>
      ),
    })),
  ], [lang])

  /* header 中部标题：主菜单精确/前缀匹配；子应用内部页回退到子应用标题 */
  const pageTitle = useMemo(() => {
    const fromNav = findPageTitle(navItems, pathname)
    if (fromNav) return fromNav
    /* 存量工作台侧栏只有一个入口，另外四个模块页不在 navItems 里；
       标题回退到已登记的 pageMeta（中文直给），否则会掉回品牌名。
       详情页 (/legacy/<slug>) 用加密代号，与页面 H1 一致，不显示真实项目名。 */
    if (pathname.startsWith('/legacy')) {
      const slug = pathname.slice('/legacy/'.length)
      if (slug && !slug.includes('/')) {
        const project = LEGACY_MANIFEST.find((p) => p.host === 'react' && p.slug === slug)
        if (project) return titleOf(project)
      }
      return getPageMeta(pathname)?.title || null
    }
    for (const appKey of Object.keys(MICRO_APPS)) {
      const internal = subApps[appKey]?.currentPath
      if (internal && MICRO_APPS[appKey]?.hostPath === pathname) {
        const m = subApps[appKey]?.menus?.find((mm) => mm.path === internal)
        if (m) return m.label
        return subApps[appKey]?.title || MICRO_APPS[appKey]?.title || appKey
      }
    }
    return t('shell.brand')
  }, [navItems, pathname, subApps, t])

  // 首帧从 localStorage 读取布局持久化（侧边栏态 / 顶栏显隐 / 展开分组）
  const initial = useMemo(() => readLayout(), [])
  /* 助手整体显隐：与「定位」同级放顶栏，控制悬浮气泡 + ⚡快捷键入口 */
  const assistantCtx = useAssistants()
  const [sidebarMode, setSidebarMode] = useState(initial.sidebarMode)
  const [headerVisible, setHeaderVisible] = useState(initial.headerVisible)
  const [openKeys, setOpenKeys] = useState(initial.openKeys)
  /* 左侧菜单搜索词：纯前端过滤，不进 localStorage（刷新即重置为全量菜单） */
  const [navQuery, setNavQuery] = useState('')

  /* —— 菜单定位器（⌘⇧K / 顶栏「定位」按钮）——
     解决的问题：菜单条目过百，刷新后搜索清零，翻找成本高。
     定位器列出全量条目 → 点一下 → 展开祖先分组 + 跳路由 + 侧边栏滚动并闪烁高亮。 */
  const [locatorOpen, setLocatorOpen] = useState(false)
  /* 定位目标：{key, seq}；seq 递增保证重复点同一项也会重新触发滚动高亮 */
  const [locateTarget, setLocateTarget] = useState(null)
  const locateSeqRef = useRef(0)
  /* 最近访问的菜单 key（首次挂载读一次 localStorage，之后由导航动作累加） */
  const [recentHistory, setRecentHistory] = useState(() => readNavRecent())

  /* 记一条最近访问（由导航事件驱动，不在 effect 里 setState） */
  const recordRecent = useCallback((key) => {
    setRecentHistory((prev) => pushNavRecent(key, prev))
  }, [])

  // 布局状态变化后写回 localStorage，并登记「已见过分组」清单
  useEffect(() => {
    writeLayout({ sidebarMode, headerVisible, openKeys })
    writeSeenGroups()
  }, [sidebarMode, headerVisible, openKeys])

  /* —— 内容区滚动：顶部渐变阅读进度 + 切页回到顶部 —— */
  const mainRef = useRef(null)

  useEffect(() => {
    const el = mainRef.current
    if (!el) return undefined
    const wrap = el.parentElement
    let raf = 0
    // 同步滚动进度到外层容器的 --read 变量（供顶部渐变进度条使用）
    const sync = () => {
      raf = 0
      const max = el.scrollHeight - el.clientHeight
      wrap?.style.setProperty('--read', max > 0 ? (el.scrollTop / max).toFixed(3) : '0')
    }
    // 滚动事件：用 rAF 节流，避免高频事件里反复读布局
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(sync)
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    sync()
    return () => {
      el.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  // 路由变化时把内容区滚回顶部
  useEffect(() => {
    const el = mainRef.current
    if (!el) return
    /* 临时关掉 scroll-behavior: smooth，避免切页时看到一段"往回滚"的动画 */
    const prev = el.style.scrollBehavior
    el.style.scrollBehavior = 'auto'
    el.scrollTop = 0
    el.style.scrollBehavior = prev
  }, [pathname])

  // 侧边栏三态循环：expanded → collapsed → hidden → expanded
  // 折叠/隐藏时清空搜索，避免留下「菜单被过滤但搜索框不可见」的困惑状态
  const toggleSidebar = () => {
    setNavQuery('')
    setSidebarMode((prev) => {
      if (prev === 'hidden') return 'expanded'
      if (prev === 'expanded') return 'collapsed'
      return 'hidden'
    })
  }
  // 切换顶栏显隐（隐藏时右下角出现应急浮钮重新唤起）
  const cycleHeader = () => setHeaderVisible((v) => !v)

  /* 跳转到某个菜单 key：子应用菜单（micro: 前缀）走 update 定位，普通路由直接 navigate。
     侧边栏点击与菜单定位器共用这一条路径，保证两边行为完全一致。 */
  const gotoMenuKey = useCallback((key) => {
    /* 子应用功能菜单：key 形如 micro:vue:/pattern/state（path 内无冒号，安全拆分） */
    if (key.startsWith('micro:')) {
      const [, appKey, ...rest] = key.split(':')
      const path = rest.join(':')
      const entry = subApps[appKey]
      const hostPath = MICRO_APPS[appKey]?.hostPath || '/micro-frontend'
      if (entry?.microApp && pathname === hostPath) {
        /* 已在宿主页且已加载：直接 update 切换子应用内部页面 */
        try { entry.microApp.update({ path }) } catch { /* 子应用可能正在卸载 */ }
      } else {
        /* 记录定位意图并跳到该子应用的独立宿主页，进入后自动加载并定位 */
        requestSubApp(appKey, path)
        navigate(hostPath)
      }
      return
    }
    navigate(key)
  }, [subApps, pathname, navigate, requestSubApp])

  // 侧边栏点击：复位搜索后跳转，并记一条最近访问
  const onMenuClick = useCallback(({ key }) => {
    setNavQuery('') // 选中后复位搜索，恢复完整菜单
    recordRecent(key)
    gotoMenuKey(key)
  }, [recordRecent, gotoMenuKey])

  // 手风琴：展开新分组时收起其它顶层分组；嵌套子分组可自由叠加；再次点击当前分组则收起
  const onMenuOpenChange = useCallback(
    (keys) => {
      const next = Array.isArray(keys) ? keys : []
      /* antd 全量回传展开 key，找出本次新增的（即刚点开的），以其顶层分组为保留对象 */
      const added = next.filter((k) => !openKeys.includes(k))
      setOpenKeys(accordionKeys(next, added[added.length - 1]))
    },
    [openKeys],
  )

  /* —— 顶栏「统一菜单」浮层：数据驱动的分区面板（配置抽自 headerPanel.js）。
        后续要加别的模块链接，只需往 actions 的 items 追加一项，或新增一个 list
        section —— 渲染层（renderPanelSection）自动按配置出面板，无需改动 JSX 结构。 */
  const [menuOpen, setMenuOpen] = useState(false)
  // 关闭顶栏浮层面板
  const closePanel = () => setMenuOpen(false)

  const headerPanelSections = buildHeaderPanelSections({
    t,
    lang,
    setLang,
    closePanel,
    openChangelog,
    cycleHeader,
    logout,
    navigate,
    pickText,
    LANGUAGES,
    RELEASES,
    TOTAL_CHANGES,
    headerVisible,
    user,
    icons: {
      GlobalOutlined,
      HistoryOutlined,
      EyeOutlined,
      EyeInvisibleOutlined,
      LogoutOutlined,
    },
  })

  /* 按配置渲染单个区块：grid（彩色卡片网格）/ list（标题 + 行列表）两种布局 */
  const renderPanelSection = (section) => {
    if (section.variant === 'grid') {
      return (
        <div className="ahp-block" key={section.key}>
          <div className="ahp-block__title">{section.icon}<span>{section.title}</span></div>
          <div className="ahp-lang-grid">
            {section.items.map((it) => (
              <button
                key={it.key}
                type="button"
                className={`ahp-lang-cell${it.active ? ' is-active' : ''}`}
                style={{ '--lang-color': it.color }}
                title={it.label}
                onClick={it.onClick}
              >
                {it.flag
                  ? <span className="lang-flag lang-flag--sm">{it.flag}</span>
                  : <span className="lang-badge lang-badge--sm" style={{ background: it.badge.color }}>{it.badge.text}</span>}
                <span className="ahp-lang-cell__name">{it.label}</span>
                {it.active && <CheckOutlined className="ahp-lang-cell__check" />}
              </button>
            ))}
          </div>
        </div>
      )
    }
    return (
      <div className="ahp-block" key={section.key}>
        {section.title && (
          <div className="ahp-block__title">{section.icon}<span>{section.title}</span></div>
        )}
        <div className="ahp-cl-list">
          {section.items.map((it) => (
            <button
              key={it.key}
              type="button"
              className={`ahp-cl-row${it.danger ? ' ahp-cl-row--danger' : ''}`}
              onClick={it.onClick}
            >
              {it.dot && (
                <span className={`cl-dot${it.dot.gradient ? ' cl-dot--all' : ''}`} style={it.dot.color ? { background: it.dot.color } : undefined} />
              )}
              {it.icon && <span className="ahp-cl-row__icon">{it.icon}</span>}
              <span className="ahp-cl-row__title">{it.label}</span>
              {it.sub && <span className="ahp-cl-row__sub">{it.sub}</span>}
              {it.count != null && <span className="ahp-cl-row__count">{it.count}</span>}
            </button>
          ))}
        </div>
      </div>
    )
  }

  // 渲染顶栏「统一菜单」浮层：把 headerPanelSections 列表映射成面板区块
  const renderHeaderPanel = () => (
    <div className="app-header-panel" role="menu">
      {headerPanelSections.map((section, i) => (
        <Fragment key={section.key}>
          {i > 0 && <div className="ahp-divider" />}
          {renderPanelSection(section)}
        </Fragment>
      ))}
    </div>
  )


  /* —— 选中状态：精确匹配 / 前缀匹配，外加「子应用内部页面」——
     子应用菜单项的 key 形如 `micro:vue:/kit`，永远不会等于 pathname（宿主页恒为 /micro-vue），
     所以必须单独从 subApps[key].currentPath 反推，否则点子应用菜单「完全没有高亮反馈」。
     currentPath 有两个来源：宿主主动导航时先行写入；子应用内部跳转时由 props.onRouteChange 回传。 */
  const selectedKeys = useMemo(() => {
    /* 递归收集子菜单 key（当前全站一级，保留递归以兼容历史 ?doc= 深链与未来二级） */
    const collectKeys = (items) => items.flatMap(
      (i) => [i.key, ...(i.children ? collectKeys(i.children) : [])],
    )
    const all = collectKeys(navItems)
    /* 带查询串的深链（如历史 /ai-guide?doc=agentui）按「路径 + 查询」整体比对，
       保证从旧链接进文档时侧边栏仍高亮到「AI 文档」。 */
    const fullPath = `${pathname}${search}`
    const exact = all.filter(k => k === pathname || k === fullPath)
    let keys = exact
    if (!keys.length) {
      /* 五模块页现在是侧栏里的真实菜单项，exact 已能命中；
         只有项目详情页（/legacy/<slug>）落到分组本身。 */
      if (pathname.startsWith('/legacy') && all.includes('/legacy/intro')) {
        keys = ['group-legacy']
      } else {
        const prefix = all
          .filter(k => k !== '/' && pathname.startsWith(k))
          .sort((a, b) => b.length - a.length)
        keys = prefix.length ? [prefix[0]] : []
      }
    }
    for (const appKey of Object.keys(MICRO_APPS)) {
      const internal = subApps[appKey]?.currentPath
      const host = MICRO_APPS[appKey]?.hostPath
      if (internal && host === pathname) keys = [...keys, `micro:${appKey}:${internal}`]
    }
    return keys
  }, [pathname, search, subApps, navItems])

  const isCollapsed = sidebarMode === 'collapsed'

  /* —— 已加载子应用的动态功能菜单（子应用 mount 时经 qiankun props.registerMenu 注册） —— */
  const microMenuItems = useMemo(() => {
    const groups = []
    for (const [appKey, app] of Object.entries(MICRO_APPS)) {
      const entry = subApps[appKey]
      if (!entry?.menus?.length) continue
      groups.push({
        key: `group-micro-${appKey}`,
        icon: <span className="micro-dot" style={{ background: app.color }} />,
        label: entry.title || app.title,
        className: 'micro-menu-group',
        children: entry.menus.map((m) => ({
          key: `micro:${appKey}:${m.path}`,
          label: m.label,
          /* is-current 让「当前所在页」带上框架色标记，点过的项一眼能认出来 */
          className: entry.currentPath === m.path ? 'micro-menu-item is-current' : 'micro-menu-item',
        })),
      })
    }
    return groups
  }, [subApps])

  /**
   * 当前宿主页对应的子应用功能组自动展开。
   * 否则 `micro:vue:<path>` 的高亮项藏在折叠的分组里，用户依然「看不见点了什么」。
   * （只在处于该子应用宿主页时自动展开，不影响其它分组的折叠行为）
   */
  const microAutoOpenKeys = useMemo(
    () => Object.keys(MICRO_APPS)
      .filter((k) => MICRO_APPS[k]?.hostPath === pathname && subApps[k]?.menus?.length)
      .map((k) => `group-micro-${k}`),
    [pathname, subApps],
  )
  /* 存量分组同理：用户若曾折叠它，进入 /legacy* 时高亮项藏在折叠里，
     等于没有当前位置反馈。只在存量路径下自动展开，不影响其它分组。 */
  const legacyAutoOpenKeys = useMemo(
    () => (pathname.startsWith('/legacy') ? ['group-legacy'] : []),
    [pathname],
  )
  // 搜索词或版本筛选生效时强制展开全部分组，否则命中项藏在折叠里等于没筛到
  const isFiltering = Boolean(navQuery.trim()) || selected !== 'all'
  const menuOpenKeys = useMemo(() => {
    if (isFiltering) {
      return [...new Set([...collectGroupKeys(navItems), ...collectGroupKeys(microMenuItems)])]
    }
    /* 当前页所在分组优先展开，并收起其它顶层分组；嵌套子分组原样保留 */
    const merged = [...openKeys, ...microAutoOpenKeys, ...legacyAutoOpenKeys]
    return accordionKeys(merged, legacyAutoOpenKeys[0] ?? microAutoOpenKeys[0])
  }, [openKeys, microAutoOpenKeys, legacyAutoOpenKeys, isFiltering, navItems, microMenuItems])

  // 注入时间段下标 icon 并按选中批次高亮的菜单项（仅 antd Menu 使用），末尾拼接子应用动态菜单
  const menuItems = useMemo(() => {
    const q = navQuery.trim()
    /* 先按版本筛掉不在该批次的路由，再按关键词筛（micro 菜单不参与版本表，版本筛选时隐藏） */
    let navPart = filterByRelease(navItems, selected, ROUTE_RELEASES)
    let microPart = selected === 'all' ? microMenuItems : []
    if (q) {
      navPart = filterNavItems(navPart, q)
      microPart = filterNavItems(microPart, q)
    }
    return [...decorateMenuItems(navPart, selected), ...microPart]
  }, [navItems, selected, microMenuItems, navQuery])

  /* ============================================================
     菜单定位器（MenuLocator）
     ------------------------------------------------------------
     一次点击要同时做完四件事，缺一件用户都会觉得「没定位到」：
       ① 侧边栏必须是展开态 —— 否则目标项根本不渲染，滚动/高亮都无从谈起；
       ② 清掉搜索词 —— 过滤态下菜单被裁剪，目标项可能已被筛掉；
       ③ 展开祖先分组 —— 分组折叠时目标项藏在里面；
       ④ 跳路由 + 把目标项滚到视野中央并闪烁 —— 让用户看见「它在这」。
     ============================================================ */

  /* 定位条目清单：主应用菜单 + 已加载子应用的动态菜单 */
  const locateEntries = useMemo(
    () => flattenNavItems([...navItems, ...microMenuItems]),
    [navItems, microMenuItems],
  )

  /* 当前路由对应的菜单 key（带 ?doc= 参数的文档项优先精确匹配） */
  const currentMenuKey = useMemo(() => {
    const full = `${pathname}${search}`
    const hit = findNavEntry(locateEntries, full) || findNavEntry(locateEntries, pathname)
    return hit?.key || null
  }, [locateEntries, pathname, search])

  /* 最近访问列表：当前所在页置顶，其余取历史（跨刷新保留） */
  const recentKeys = useMemo(() => {
    const list = currentMenuKey
      ? [currentMenuKey, ...recentHistory.filter((k) => k !== currentMenuKey)]
      : recentHistory
    return list.slice(0, NAV_RECENT_LIMIT)
  }, [currentMenuKey, recentHistory])

  /* 持久化最近访问（只写不读，不触发 setState） */
  useEffect(() => {
    writeNavRecent(recentKeys)
  }, [recentKeys])

  /* 当前版本筛选下可见的菜单 key：目标被筛掉时定位需要先放开筛选 */
  const visibleNavKeys = useMemo(() => {
    const keys = new Set()
    const walk = (arr) => arr.forEach((it) => {
      keys.add(it.key)
      if (Array.isArray(it.children)) walk(it.children)
    })
    walk(filterByRelease(navItems, selected, ROUTE_RELEASES))
    return keys
  }, [navItems, selected])

  /* 定位动作：顶栏定位器点条目时触发 */
  const handleLocate = useCallback((entry) => {
    if (!entry?.key) return
    /* ① 展开态：折叠/隐藏时侧边栏渲染不出目标项 */
    setSidebarMode('expanded')
    /* ② 清搜索词 */
    setNavQuery('')
    /* ③ 目标被版本筛选挡住时先放开筛选，否则侧边栏里根本找不到它 */
    if (!visibleNavKeys.has(entry.key)) setSelected('all')
    /* ④ 展开祖先分组 */
    if (entry.ancestors?.length) {
      setOpenKeys((prev) => [...new Set([...prev, ...entry.ancestors])])
    }
    /* ⑤ 分组项只定位不跳转；路由项才跳转 */
    if (entry.type === 'route') {
      recordRecent(entry.key)
      gotoMenuKey(entry.key)
    }
    /* ⑥ 标记定位目标，交给下面的副作用做滚动 + 闪烁 */
    locateSeqRef.current += 1
    setLocateTarget({ key: entry.key, seq: locateSeqRef.current })
  }, [visibleNavKeys, recordRecent, gotoMenuKey, setSelected])

  /* 定位副作用：等菜单展开动画把目标项挂上 DOM，再滚动到视野中央并闪烁高亮 */
  useEffect(() => {
    if (!locateTarget) return undefined
    let raf = 0
    let tries = 0
    let flashTimer = 0

    const attempt = () => {
      const el = findSidebarMenuItem(locateTarget.key)
      if (el) {
        el.scrollIntoView({ block: 'center', behavior: 'smooth' })
        el.classList.add('menu-locate-flash')
        flashTimer = window.setTimeout(() => el.classList.remove('menu-locate-flash'), 1800)
        return
      }
      /* 折叠分组展开有动画，元素可能晚几帧才挂载 —— 最多重试约 0.3s */
      tries += 1
      if (tries < 20) raf = requestAnimationFrame(attempt)
    }
    raf = requestAnimationFrame(attempt)

    return () => {
      cancelAnimationFrame(raf)
      if (flashTimer) window.clearTimeout(flashTimer)
    }
  }, [locateTarget])

  /* 侧边栏工具提示随三态切换 */
  const sidebarTip = sidebarMode === 'expanded'
    ? t('shell.sidebarCollapse')
    : sidebarMode === 'collapsed'
      ? t('shell.sidebarHide')
      : t('shell.sidebarExpand')

  return (
    <div className={`app-shell ${headerVisible ? 'header-on' : 'header-off'} sidebar-${sidebarMode}`}>
      {/* ========== 顶部导航（可隐藏） ========== */}
      <header className="app-header" aria-hidden={!headerVisible}>
        <div className="header-left">
          <Tooltip title={`${t('shell.sidebarAria')}：${sidebarTip}`}>
            <Button
              type="text"
              className="sidebar-toggle-btn"
              icon={sidebarMode === 'expanded' ? <MenuFoldOutlined /> : <MenuUnfoldOutlined />}
              onClick={toggleSidebar}
            />
          </Tooltip>

          <div className="brand" onClick={() => setSidebarMode(p => p === 'hidden' ? 'expanded' : p)}>
            <ThunderboltOutlined className="brand-logo" />
            <Text strong className="brand-name">{t('shell.brand')}</Text>
          </div>
        </div>

        <div className="header-center">
          <span key={pageTitle} className="header-page-title">{pageTitle}</span>
        </div>

        <div className="header-right">
          {/* 菜单定位器：顶栏按钮 / ⌘⇧K 唤起，点条目直达对应菜单并高亮 */}
          <MenuLocator
            entries={locateEntries}
            recentKeys={recentKeys}
            open={locatorOpen}
            onOpenChange={setLocatorOpen}
            onLocate={handleLocate}
          />
          {/* 助手显隐：与定位按钮同级，一键显示/隐藏全局 AI Agent 悬浮入口 */}
          {assistantCtx && (
            <Tooltip title={assistantCtx.visible ? '隐藏 AI 助手悬浮入口' : '显示 AI 助手悬浮入口'}>
              <Button
                type="text"
                className={`header-assistant-toggle ${assistantCtx.visible ? 'is-on' : ''}`}
                icon={assistantCtx.visible ? <EyeOutlined /> : <EyeInvisibleOutlined />}
                onClick={assistantCtx.toggleVisible}
                aria-label="切换 AI 助手悬浮入口显隐"
              />
            </Tooltip>
          )}
          {/* 统一入口：语言 / 功能版本时间轴 / 隐藏页眉 / 退出登录 全部收进一个下拉，
              与「退出登录」同级，header 不再散布零散按钮 */}
          <Dropdown
            open={menuOpen}
            onOpenChange={setMenuOpen}
            trigger={['click']}
            placement="bottomRight"
            popupRender={renderHeaderPanel}
          >
            {user ? (
              <div className="user-chip-antd">
                <Avatar size="small" style={{ background: '#1677ff' }}>
                  {user.name?.charAt(0).toUpperCase() || t('shell.userFallback')}
                </Avatar>
                <Text className="user-name-text">{user.name}</Text>
                <DownOutlined className="user-chip-caret" style={{ fontSize: '0.7rem', color: 'var(--c-text-3, #00000073)' }} />
              </div>
            ) : (
              <Button type="text" className="header-menu-btn" icon={<MenuOutlined />} aria-label={t('shell.menuAria', null, '菜单')} />
            )}
          </Dropdown>
        </div>
      </header>

      {/* ========== 中部：左侧栏 + 右侧内容（唯一滚动容器在这里） ========== */}
      <section className="app-body">
        <aside
          className="app-sidebar"
          aria-label={t('shell.sidebarAria')}
          onMouseMove={(e) => {
            const el = e.currentTarget
            const r = el.getBoundingClientRect()
            el.style.setProperty('--mx', `${e.clientX - r.left}px`)
            el.style.setProperty('--my', `${e.clientY - r.top}px`)
          }}
        >
          {/* 侧边栏菜单搜索 + 功能版本筛选：均只过滤 menuItems，不触发路由跳转 */}
          {sidebarMode === 'expanded' && (
            <div className="sidebar-search">
              <Input
                allowClear
                size="small"
                value={navQuery}
                onChange={(e) => setNavQuery(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Escape') setNavQuery('') }}
                prefix={<SearchOutlined />}
                placeholder="搜索菜单 / 路径"
                aria-label="搜索菜单"
              />
              <Select
                size="small"
                className="sidebar-version-select"
                value={selected}
                onChange={(v) => setSelected(v)}
                options={versionOptions}
                aria-label="按功能版本筛选菜单"
              />
            </div>
          )}
          <div className="sidebar-scroll">
            {isFiltering && menuItems.length === 0 && (
              <div className="sidebar-search__empty">当前条件下没有匹配的菜单</div>
            )}
            <Menu
              mode="inline"
              theme="light"
              items={menuItems}
              selectedKeys={selectedKeys}
              openKeys={isCollapsed ? [] : menuOpenKeys}
              onOpenChange={onMenuOpenChange}
              onClick={onMenuClick}
              inlineCollapsed={isCollapsed}
              className="sidebar-menu"
            />
          </div>

          {/* 隐藏页入口：/not-videos 刻意不进菜单树，只在侧边栏底部留一行低调链接 */}
          {sidebarMode === 'expanded' && (
            <Link
              to="/not-videos"
              className={`sidebar-hidden-entry${pathname === '/not-videos' ? ' is-current' : ''}`}
              title={t('shell.hiddenEntryTitle')}
            >
              <VideoCameraOutlined />
              <span>{t('nav.hiddenVideo')}</span>
            </Link>
          )}

          {/* 小说阅读入口：与本地视频轮播同一位置、同款低调样式，放在其正下方 */}
          {sidebarMode === 'expanded' && (
            <Link
              to="/reader"
              className={`sidebar-hidden-entry${pathname === '/reader' ? ' is-current' : ''}`}
              title="免费小说阅读"
            >
              <BookOutlined />
              <span>小说阅读</span>
            </Link>
          )}

          {sidebarMode === 'expanded' && (
            <div className="sidebar-foot">
              <Badge status="processing" />
              <Text type="secondary" style={{ fontSize: '0.75rem' }}>
                {t('shell.sidebarFoot')}
              </Text>
            </div>
          )}
        </aside>

        <div className="app-main-wrap">
          <main className="app-main-scroll" role="main" ref={mainRef}>
            {/* 18 轮：五模块导航回归侧栏 menu，内容区不再铺 sticky tabbar
                （用户反馈「四不像」）。业务域 Tab 仍由各项目页自己渲染。 */}
            <PageTransition>
              <Outlet />
            </PageTransition>
            <footer className="app-footer">
              <Text type="secondary" style={{ fontSize: '0.8rem' }}>
                {t('shell.footer', { year: FOOTER_YEAR })}
              </Text>
            </footer>
          </main>
        </div>
      </section>

      {/* ========== 应急浮动入口（仅在 header 隐藏时出现） ========== */}
      <div
        className={`emergency-fab ${headerVisible ? '' : 'show-header-btn'}`}
        aria-hidden={headerVisible}
      >
        {!headerVisible && (
          <Tooltip title={t('shell.showHeader')}>
            <Button
              type="primary"
              shape="circle"
              icon={<EyeOutlined />}
              onClick={cycleHeader}
            />
          </Tooltip>
        )}
        {!headerVisible && sidebarMode === 'hidden' && (
          <Tooltip title={t('shell.sidebarExpand')}>
            <Button
              shape="circle"
              icon={<MenuUnfoldOutlined />}
              onClick={toggleSidebar}
            />
          </Tooltip>
        )}
      </div>

      {/* 助手中心：AI Agent + 语音助手 + 可拖动快捷助手键 */}
      <Assistants />

      {/* 功能版本时间轴抽屉（header 下拉联动）：首次打开才加载完整 changelog 数据 */}
      {changelogEverOpened && (
        <Suspense fallback={null}>
          <ChangelogDrawer />
        </Suspense>
      )}
    </div>
  )
}
