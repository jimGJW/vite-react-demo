/**
 * 功能版本时间轴数据
 * 把"新功能"按上线批次（时间段）归类，每个 release 对应一次集中改动。
 * changes 列出该批次改动的具体页面与说明，changedAt 为改动日期。
 *
 * 字段 schema（12 批已统一，新增批次必须齐备，单测钉死）：
 *   id / short('M/D') / label('YYYY-MM-DD') / date / color / title / commit / changes[]
 *   · 同一天的多批改动合并为一个 release（date 唯一，配色才一一对应）
 *   · color 用 antd 调色板，8 批之间明显区分；r9/r10 等历史 id 已按日期重排
 *   · commit 为该批次的 git 短 hash（跨多提交用 ' + ' 连接），仅资料展示
 *
 * 数据以仓库真实 git 提交批次为依据：
 *   r1  2026-09-14  b776892           四大基础模块上线（Kit/Studio/Templates/Utils/ChatBot/QASharing）
 *   r2  2026-09-20  396587e           React 核心 API 演示 + 五层验证体系
 *   r3  2026-09-27  5f67751           四大进阶模块 + Utils 大扩充
 *   r4  2026-09-30  b0995af           微前端三端对称 + 创意分组 + 创意 Playground 32 demo
 *   r5  2026-10-10  5c86255           数据看板大扩容：地球 / 海洋 / 星空三看板 + Agent 拆分 + 案例体系
 *   r6  2026-10-22  15e51cc           海洋看板接入中央气象台台风
 *   r7  2026-10-23  085de61 + 9c42e8c 时空档案大更新 + 洪荒三阵与全站外壳（同日两批合并）
 *   r8  2026-10-27  8696d6b + 663983d ChatBot 思考态体验 + 全项目性能优化（同日两批合并）
 *   r9  2026-10-28  20a09d0             前端 AI 开发指南归档 + 页面指南入口
 *   r10 2026-10-30  856c8f6             AI 开发文档中心 + 三份归档文档
 *   r11 2026-10-31  dcc637e             函数图谱：完整方法体源码 + 注释 100% 覆盖
 *   r12 2026-11-03  PENDING_R12         阵法系统：数术序列一元→九宫 + 洪荒招牌二阵
 *
 * 「新」标红窗口：FRESH_DAYS（7 天）内有改动的批次，PeriodTag / NewMark /
 * 时间轴抽屉统一红标展示，过窗自动恢复批次原色。
 *
 * 纯数据文件（无 React），可被单测直接 import。
 *
 * 多语化：title / changes[].title / changes[].desc 是「按语种分键」的双语对象
 *   { 'zh-CN': ..., en: ... }，其余 8 个语种运行时由 pickText 回退到 en → zh-CN。
 * 消费方一律用 pickText(field, lang) 取词，UI 骨架文案（功能版本时间轴 / 全部 / 项…）
 * 走 changelog.json 命名空间，分工见 i18n 约定。
 */

export const RELEASES = [
  {
    id: 'r1',
    short: '9/14',
    label: '2026-09-14',
    date: '2026-09-14',
    color: '#1677ff',
    title: { 'zh-CN': '四大基础模块上线', en: 'Core Modules Launched' },
    commit: 'b776892',
    changes: [
      { route: '/kit', title: { 'zh-CN': '组件工具箱 Kit', en: 'Component Toolbox' }, desc: { 'zh-CN': '从存量项目提炼 18 个通用组件（签名板 / 下拉刷新 / 虚拟列表等）', en: '18 reusable components distilled from legacy projects (signature pad, pull-to-refresh, virtual list…)' }, changedAt: '2026-09-14' },
      { route: '/studio', title: { 'zh-CN': '组件工坊 Studio', en: 'Studio Workshop' }, desc: { 'zh-CN': '24 个去业务化零依赖组件，按能力分组展示', en: '24 dependency-free, business-agnostic components grouped by capability' }, changedAt: '2026-09-14' },
      { route: '/templates', title: { 'zh-CN': '开源模板库', en: 'Open-Source Template Library' }, desc: { 'zh-CN': '识别并归档 19 个纯上游开源模板', en: 'Identified and archived 19 upstream open-source templates' }, changedAt: '2026-09-14' },
      { route: '/utils', title: { 'zh-CN': '小功能集 Utils', en: 'Utility Toolkit' }, desc: { 'zh-CN': '50+ 纯函数 + 20 Hook 统一收口', en: '50+ pure functions and 20 hooks consolidated' }, changedAt: '2026-09-14' },
      { route: '/chatbot', title: { 'zh-CN': '对话助手 ChatBot', en: 'Chat Assistant' }, desc: { 'zh-CN': '从云端文档库复用的流式对话 + 卡片渲染能力', en: 'Reusable streaming chat and card rendering from the cloud doc library' }, changedAt: '2026-09-14' },
      { route: '/share', title: { 'zh-CN': '对话分享 QASharing', en: 'Conversation Sharing' }, desc: { 'zh-CN': '对话分享只读落地页，可跨项目复用', en: 'Read-only sharing landing page, reusable across projects' }, changedAt: '2026-09-14' },
    ],
  },
  {
    id: 'r2',
    short: '9/20',
    label: '2026-09-20',
    date: '2026-09-20',
    color: '#52c41a',
    title: { 'zh-CN': '核心 API 演示 + 验证体系', en: 'Core API Demos + Validation Suite' },
    commit: '396587e',
    changes: [
      { route: '/react-hooks', title: { 'zh-CN': 'React 核心 API 演示', en: 'React Core API Demos' }, desc: { 'zh-CN': 'useContext / useCallback / useMemo / useId 组合案例 + React 19 新特性', en: 'useContext / useCallback / useMemo / useId recipes plus React 19 features' }, changedAt: '2026-09-20' },
      { route: '__infra__', title: { 'zh-CN': '五层验证体系', en: 'Five-Layer Validation Suite' }, desc: { 'zh-CN': '新增 SSR 冒烟 + CDP 浏览器冒烟，dist 剔重 wasm 瘦身（93M→73M）', en: 'Added SSR smoke + CDP browser smoke; de-duplicated wasm in dist (93M→73M)' }, changedAt: '2026-09-20' },
    ],
  },
  {
    id: 'r3',
    short: '9/27',
    label: '2026-09-27',
    date: '2026-09-27',
    color: '#fa8c16',
    title: { 'zh-CN': '四大进阶模块 + Utils 大扩充', en: 'Four Advanced Modules + Big Utils Expansion' },
    commit: '5f67751',
    changes: [
      { route: '/perf-lab', title: { 'zh-CN': '性能实验室', en: 'Performance Lab' }, desc: { 'zh-CN': '虚拟滚动 / FPS / Web Worker / 重渲染优化四实验', en: 'Four experiments: virtual scroll, FPS, Web Worker, re-render optimization' }, changedAt: '2026-09-27' },
      { route: '/error-boundary', title: { 'zh-CN': '错误边界与容错', en: 'Error Boundaries & Fault Tolerance' }, desc: { 'zh-CN': 'ErrorBoundary + useAsyncError 异常治理', en: 'ErrorBoundary + useAsyncError exception handling' }, changedAt: '2026-09-27' },
      { route: '/state-machine', title: { 'zh-CN': '状态机与时间旅行', en: 'State Machine & Time Travel' }, desc: { 'zh-CN': '纯函数状态机 + 撤销栈（commit / undo / redo / jumpTo）', en: 'Pure-function state machine with undo stack (commit / undo / redo / jumpTo)' }, changedAt: '2026-09-27' },
      { route: '/web-api', title: { 'zh-CN': '浏览器原生能力', en: 'Browser Native APIs' }, desc: { 'zh-CN': '全屏 / 常亮 / 定位 / 通知 / 分享 / 网络探测统一收敛', en: 'Unified fullscreen, wake-lock, geolocation, notification, share, network probing' }, changedAt: '2026-09-27' },
      { route: '/utils', title: { 'zh-CN': '小功能集 Utils（扩充）', en: 'Utility Toolkit (Expanded)' }, desc: { 'zh-CN': '+20 纯函数 + 5 Hook，演示页新增 3 个分类', en: '+20 pure functions + 5 hooks; 3 new demo categories' }, changedAt: '2026-09-27' },
    ],
  },
  {
    id: 'r4',
    short: '9/30',
    label: '2026-09-30',
    date: '2026-09-30',
    color: '#eb2f96',
    commit: 'b0995af',
    title: { 'zh-CN': '微前端三端对称 + 创意分组', en: 'Symmetric Micro-Frontend + Creative Groups' },
    changes: [
      { route: '/micro-frontend', title: { 'zh-CN': '微前端融合总览', en: 'Micro-Frontend Overview' }, desc: { 'zh-CN': 'qiankun 装载 Vue / Angular 子应用：宿主页 + 侧边栏菜单注册 + 子应用路由回传', en: 'qiankun hosts Vue / Angular sub-apps: host page, sidebar registration, sub-app route reporting' }, changedAt: '2026-09-30' },
      { route: '/micro-vue', title: { 'zh-CN': 'Vue 子应用', en: 'Vue Sub-App' }, desc: { 'zh-CN': 'Vue 3 + Element Plus，22 条页内导航与主应用同题同路由', en: 'Vue 3 + Element Plus, 22 in-page nav items sharing topics/routes with the host' }, changedAt: '2026-09-30' },
      { route: '/micro-angular', title: { 'zh-CN': 'Angular 子应用', en: 'Angular Sub-App' }, desc: { 'zh-CN': 'Angular 22 standalone + hash 路由，14 条页内导航；独立运行支持深链', en: 'Angular 22 standalone + hash routing, 14 in-page nav items; deep links when standalone' }, changedAt: '2026-09-30' },
      { route: '/creative', title: { 'zh-CN': '创意实验室', en: 'Creative Lab' }, desc: { 'zh-CN': '粒子星轨 / 打字机 / 聚光卡片 / 3D 翻转 / 涟漪按钮 / 磁性按钮', en: 'Particle orbits, typewriter, spotlight card, 3D flip, ripple button, magnetic button' }, changedAt: '2026-09-30' },
      { route: '/data-viz', title: { 'zh-CN': '可视化实验室', en: 'Visualization Lab' }, desc: { 'zh-CN': '力导向关系图 / 螺旋词云 / 热力矩阵，不引图表库手写布局算法', en: 'Force-directed graph, spiral word cloud, heat matrix — hand-written layouts, no chart lib' }, changedAt: '2026-09-30' },
      { route: '/orbit', title: { 'zh-CN': '星际轨道', en: 'Stellar Orbits' }, desc: { 'zh-CN': '八大行星真实轨道要素：Python 算数据，前端只做投影与插值', en: 'Real orbital elements of eight planets: Python computes data, frontend only projects & interpolates' }, changedAt: '2026-09-30' },
      { route: '/playground', title: { 'zh-CN': '创意 Playground 32 demo', en: 'Creative Playground (32 demos)' }, desc: { 'zh-CN': '流场 / 元胞自动机 / 图灵斑图 / 混沌 / 分形 / 分形山脉… 按主题分 6 组', en: 'Flow field, cellular automata, Turing patterns, chaos, fractals, fractal mountains… 6 theme groups' }, changedAt: '2026-09-30' },
      { route: '__infra__', title: { 'zh-CN': 'demo 单一真相 + 三端探针', en: 'Single Source of Truth + Tri-Platform Probes' }, desc: { 'zh-CN': 'create(ctx) 契约一份实现三份薄壳；sync:demos 防漂移 + playground-probe 真浏览器逐项断言', en: 'One create(ctx) contract, three thin shells; sync:demos anti-drift + playground-probe live assertions' }, changedAt: '2026-09-30' },
    ],
  },
  {
    id: 'r5',
    short: '10/10',
    label: '2026-10-10',
    date: '2026-10-10',
    color: '#722ed1',
    commit: '5c86255',
    title: { 'zh-CN': '数据看板大扩容 + Agent 拆分 + 案例体系', en: 'Big Data-Board Expansion + Agent Split + Case System' },
    changes: [
      { route: '/astro', title: { 'zh-CN': '星空看板 AstroBoard', en: 'Astro Board' }, desc: { 'zh-CN': 'd3-celestial 真实星表 + 全天星图 + NOAA/SWPC 空间天气', en: 'd3-celestial real star catalog, all-sky map, NOAA/SWPC space weather' }, changedAt: '2026-10-10' },
      { route: '/geo', title: { 'zh-CN': '地球看板 GeoBoard', en: 'Geo Board' }, desc: { 'zh-CN': '温室气体 / 温度距平 / 双极海冰 / 强震 / 环境气象 / 火山 / 海啸', en: 'Greenhouse gases, temperature anomaly, polar sea ice, major quakes, environment, volcanoes, tsunamis' }, changedAt: '2026-10-10' },
      { route: '/ocean', title: { 'zh-CN': '海洋看板 OceanBoard', en: 'Ocean Board' }, desc: { 'zh-CN': '气旋 / PDO-AMO / SSTA / 潮汐 / 浮标实况 / 海浪 / 涌浪', en: 'Cyclones, PDO-AMO, SSTA, tides, buoy live, waves, swell' }, changedAt: '2026-10-10' },
      { route: '/agent', title: { 'zh-CN': '智能体 Agent', en: 'Agent Module' }, desc: { 'zh-CN': '1319 行巨型页拆为 lib + components，主文件仅留编排；修复 react-hooks v7 合规问题', en: 'Split a 1319-line page into lib + components; only orchestration remains; fixed react-hooks v7 compliance' }, changedAt: '2026-10-10' },
      { route: '/cases', title: { 'zh-CN': '三看板「📚 案例」页签', en: 'Case Studies Tab' }, desc: { 'zh-CN': '土耳其双震 / 飓风 Ian / 嫦娥六号 / 第 25 太阳周极大等真实事件解读', en: 'Turkey double quake, Hurricane Ian, Chang’e-6, solar cycle 25 peak and other real events' }, changedAt: '2026-10-10' },
      { route: '/dict', title: { 'zh-CN': '共用名词解释词典', en: 'Shared Glossary' }, desc: { 'zh-CN': 'Geo/Ocean/Astro 共用 glossary.js：阈值唯一真源 + DictView 渲染器', en: 'Geo/Ocean/Astro share glossary.js: single source of thresholds + DictView renderer' }, changedAt: '2026-10-10' },
      { route: '__infra__', title: { 'zh-CN': '看板性能优化', en: 'Board Performance Tuning' }, desc: { 'zh-CN': '自包含 Clock 组件隔离秒级渲染；Geo/Ocean 看板顶层不再每秒重渲染', en: 'Self-contained Clock isolates per-second rendering; Geo/Ocean no longer re-render every second at top level' }, changedAt: '2026-10-10' },
    ],
  },
  {
    id: 'r6',
    short: '10/22',
    label: '2026-10-22',
    date: '2026-10-22',
    color: '#13c2c2',
    commit: '15e51cc',
    title: { 'zh-CN': '海洋看板新增西北太平洋台风', en: 'Ocean Board Adds W. Pacific Typhoons' },
    changes: [
      { route: '/ocean', title: { 'zh-CN': '「台风」页签接入实时路径与强度', en: 'Typhoon tab: live tracks & intensity' }, desc: { 'zh-CN': '接入中央气象台 nmc.cn 西北太平洋台风（list_default + view_<id> 解析，15 分钟缓存），补充 NHC 不覆盖的影响我国的台风', en: 'Integrates CMA nmc.cn W. Pacific typhoons (list_default + view_<id> parsing, 15-min cache), covering China-affecting storms NHC does not' }, changedAt: '2026-10-22' },
      { route: '__infra__', title: { 'zh-CN': '台风强度分级与 NHC 对照', en: 'CMA typhoon grading vs NHC' }, desc: { 'zh-CN': '按 GB/T 19201 六级（2 分钟平均风）分级并对照萨菲尔–辛普森（1 分钟平均风），提醒跨页比较先辨口径', en: 'GB/T 19201 six-grade (2-min avg wind) grading cross-referenced with Saffir-Simpson (1-min avg); warns to check basis before comparing' }, changedAt: '2026-10-22' },
    ],
  },
  {
    id: 'r7',
    short: '10/23',
    label: '2026-10-23',
    date: '2026-10-23',
    color: '#faad14',
    commit: '085de61 + 9c42e8c',
    title: { 'zh-CN': '时空档案大更新 + 洪荒三阵与全站外壳', en: 'Timeline Overhaul + Honghuang Pages & Site Shell' },
    changes: [
      { route: '/timeline', title: { 'zh-CN': '经纬度检查模块', en: 'Lat/Lng Check module' }, desc: { 'zh-CN': '时空档案新增「经纬度检查」页签：约 44 个知名国家/地区代表城市经纬度速查（可搜索、点行回填），并支持按经纬度反查归属（边界框优先、最近首都兜底）', en: 'Timeline gains a Lat/Lng Check tab: reference coordinates for ~44 countries (searchable, click-to-fill) plus reverse lookup by coordinate (bounding-box first, nearest capital fallback)' }, changedAt: '2026-10-23' },
      { route: '/timeline', title: { 'zh-CN': '城市词典：任意真实城市 → 经纬度', en: 'City gazetteer: any real city to coordinates' }, desc: { 'zh-CN': '离线内置 GeoNames 公有领域数据 6.3 万城，支持中文 / 英文 / 当地写法、繁简体与「城市, 国家」限定；同名城市按人口给出候选列表；3MB 词典按需加载，不拖慢首屏', en: 'Offline gazetteer of 63k settlements from public-domain GeoNames: Chinese/English/local spellings, simplified-traditional tolerance and "city, country" scoping; same-name cities return candidates by population; the 3MB dictionary loads on demand' }, changedAt: '2026-10-23' },
      { route: '/timeline', title: { 'zh-CN': '经纬度检查体验优化', en: 'Lat/Lng check UX polish' }, desc: { 'zh-CN': '点参考行 / 样例 / 城市即出反查结果（少一次点击）；输入错误按字段结构化标红；参考表支持键盘 Enter / Space 操作；卡片悬浮微抬升与焦点环，并尊重系统减少动效设置', en: 'Clicking a reference row, sample or city now runs the reverse lookup instantly; input errors highlight the offending field; the table is keyboard operable; cards lift subtly with focus rings and honor reduced-motion' }, changedAt: '2026-10-23' },
      { route: '/honghuang', title: { 'zh-CN': '洪荒三阵新页面', en: 'Honghuang three-array page' }, desc: { 'zh-CN': '周天星斗 / 十二都天神煞 / 九宫八卦三阵联动演示，考据分层呈现；点宫亮本宫星区并弹出档案，Esc 收起', en: 'Three interlinked array demos (star dipper, twelve ancestral witches, nine palaces); clicking a node lights its star sector and opens a dossier, Esc dismisses' }, changedAt: '2026-10-23' },
      { route: '/stars', title: { 'zh-CN': '周天星辰（真实星表）', en: 'Zhou Tian stars (real catalog)' }, desc: { 'zh-CN': '基于真实星表的星辰大阵独立页，星点可点开详情，与洪荒三阵一虚一实两个入口', en: 'Standalone star array page driven by the real star catalog; stars open detail popups, paired with the fictional Honghuang page' }, changedAt: '2026-10-23' },
      { route: '__infra__', title: { 'zh-CN': '全站页面外壳与导航增强', en: 'Site-wide page shell and navigation' }, desc: { 'zh-CN': 'PageShell 统一全站页面的页头 / 栅格 / 分节 / KPI 骨架（只消费 token、不写死颜色）；BackButton 在无站内历史时回首页兜底；内容区新增阅读进度条与切页回顶', en: 'PageShell unifies page headers, grids, sections and KPI skeletons (token-driven, no hardcoded colors); BackButton falls back to home without in-site history; reading progress bar and scroll-to-top on navigation' }, changedAt: '2026-10-23' },
    ],
  },
  {
    id: 'r8',
    short: '10/27',
    label: '2026-10-27',
    date: '2026-10-27',
    color: '#2f54eb',
    commit: '8696d6b + 663983d',
    title: { 'zh-CN': 'ChatBot 思考态体验 + 全项目性能优化', en: 'ChatBot Thinking UX + Site-wide Performance' },
    changes: [
      { route: '/chatbot', title: { 'zh-CN': '思考态元信息条', en: 'Thinking-state meta strip' }, desc: { 'zh-CN': '移植 hc-apm-mobile 的思考态条：一轮回答收口后显示「已完成思考 · 用时 X 秒」，可展开查看结构化步骤流（理解问题 / 检索数据等耗时）；颜色走主题变量、跟随亮暗主题，并尊重系统减少动效', en: 'Ported the thinking-strip from hc-apm-mobile: after a round finishes it shows "Thought for Xs" with an expandable step flow; colors follow theme tokens and it honors reduced-motion' }, changedAt: '2026-10-27' },
      { route: '/chatbot', title: { 'zh-CN': '输入框体验：四行上限', en: 'Input box: 4-line cap' }, desc: { 'zh-CN': '输入框从五行走高收紧为四行（maxRows 5→4），避免多行时两端被拉成半圆、文字贴弧线；回车发送已带输入法合成守卫，中文输入不误触', en: 'Input auto-grow capped at 4 rows (was 5) so it stays a tidy rectangle; Enter-to-send already guards IME composition so Chinese input is not mis-fired' }, changedAt: '2026-10-27' },
      { route: '/chatbot', title: { 'zh-CN': '推荐问题改为裸行列表', en: 'Recommendations as a bare-line list' }, desc: { 'zh-CN': '推荐问题由胶囊标签改为带序号的裸行分隔列表，窄屏不再换行溢出，点击整行即可追问', en: 'Recommendations switched from pills to a numbered bare-line list that never wraps awkwardly on narrow screens; tap a row to ask' }, changedAt: '2026-10-27' },
      { route: '__infra__', title: { 'zh-CN': 'i18n 语言包按需装载', en: 'On-demand i18n language packs' }, desc: { 'zh-CN': '简体中文（源语言）同步内置，其余 9 个语种改为切换时按需动态装载，装载前自动回退简体中文；首屏 i18n chunk 从 2.3MB（10 语种全量）降至约十分之一', en: 'Simplified Chinese (the source language) stays eager while the other 9 packs load on demand when switched, falling back to Chinese until ready; the first-paint i18n chunk drops from 2.3MB (all ten languages) to roughly a tenth' }, changedAt: '2026-10-27' },
      { route: '__infra__', title: { 'zh-CN': 'ECharts 按需注册', en: 'Modular ECharts registration' }, desc: { 'zh-CN': 'Kit / Studio / ChatBot 三处图表改为共享的 echarts/core 按需注册入口（仅折线/柱状/饼/雷达/散点与所需组件），vendor-echarts 体积下降约四成', en: 'The Kit, Studio and ChatBot charts now share one echarts/core entry registering only line, bar, pie, radar and scatter plus the components they use, cutting the vendor-echarts chunk by roughly 40%' }, changedAt: '2026-10-27' },
      { route: '/agent-lab', title: { 'zh-CN': 'AI Agent 实验室新页面', en: 'AI Agent Lab page' }, desc: { 'zh-CN': '基于 ChatBot 打造的 Agent 知识中心：左侧对话注入 Agent 主题 mock 后端（框架对比表格卡片 + 思考链步骤流），右侧汇总市场主流的前端/后端/协议/框架 22 个知识点（分类筛选+搜索）、6 大框架横向对比表与 5 套常用提示词模板（一键复制）；mock 后端新增 answers 注入点，任意页面可主题化回答', en: 'An agent knowledge center on top of ChatBot: the chat injects an agent-themed mock backend (framework comparison as a table card plus thinking steps) while the right panel curates 22 mainstream frontend/backend/protocol/framework topics with filtering and search, a 6-framework comparison table and 5 copy-ready prompt templates; createMockApi now accepts an answers resolver so any page can theme its replies' }, changedAt: '2026-10-27' },
      { route: '/agent-lab', title: { 'zh-CN': '对比实验室 · 多方案并排演示 + 组件解耦', en: 'Compare Lab demos + component split' }, desc: { 'zh-CN': '页面拆分为 KnowledgeTab / FrameworkTab / PromptTab / CompareLab 四个内聚组件，共享演示引擎 useSimulatedStream；新增「对比实验室」：流式三通道（SSE / fetch 流 / WebSocket）同一文案并排真机演示 + 特性矩阵、回答渲染三形态（整段 / 逐字 / 逐词）、思考链三形态（步骤条 / 脉冲 / 时间线）；页签销毁式切换停表、卡片 memo 化', en: 'The page splits into four cohesive components (KnowledgeTab / FrameworkTab / PromptTab / CompareLab) sharing one demo engine, useSimulatedStream. The new Compare Lab plays three streaming channels (SSE / fetch stream / WebSocket) side by side on the same copy with a trade-off matrix, three render strategies (all-at-once / char / word) and three thinking-UI forms (step strip / pulse / timeline); tab panes destroy on switch to stop demo timers and topic cards are memoized' }, changedAt: '2026-10-27' },
      { route: '/agent-lab', title: { 'zh-CN': '前端技能勾选：默认全选，取消即移除', en: 'Frontend skill checkboxes: all on by default' }, desc: { 'zh-CN': '对比实验室每组演示顶部新增「前端技能」勾选条（共享 SkillPicker 组件，含全选/半选）：默认全部勾选展示所有技能面板，取消勾选即把对应面板与矩阵列整块移除（卸载即停内部定时器），只针对前端演示技能', en: 'Each Compare Lab demo now opens with a "Frontend skills" checkbox bar (shared SkillPicker with select-all/indeterminate): every skill panel is checked by default and unchecking removes its panel — and its matrix column for streaming channels — outright, unmounting inner demo timers; applies to the frontend demos only' }, changedAt: '2026-10-27' },
      { route: '/agent-lab', title: { 'zh-CN': '新演示：输出平滑策略 + 断线重连策略', en: 'New demos: output smoothing + reconnect strategies' }, desc: { 'zh-CN': '对比实验室扩到五组演示：① 输出平滑策略——同一份抖动 chunk 计划（固定随机种子、三面板逐块一致）并排对比逐 chunk 直渲染 / 缓冲+rAF 平滑 / 固定节拍输出，迷你速率条直观测锯齿与平滑；② 断线重连策略——同一份故障时间表对比失败即停 / 固定间隔重试 / 指数退避的恢复耗时与重试日志；均带技能勾选条与开始/停止/重置', en: 'The Compare Lab grows to five demos: ① output smoothing — three panels receive the identical jittered chunk schedule (fixed random seed) to compare per-chunk direct rendering vs buffer+rAF smoothing vs fixed cadence, with a mini rate strip showing jagged vs smooth rhythm; ② reconnect strategies — one shared failure schedule compares fail-fast, fixed-interval retry and exponential backoff by recovery time and logs; both ship with skill checkboxes and start/stop/reset controls' }, changedAt: '2026-10-27' },
      { route: '/agent-lab', title: { 'zh-CN': '新演示：长会话渲染优化 + 错误隔离粒度', en: 'New demos: long-thread rendering + error isolation' }, desc: { 'zh-CN': '对比实验室扩到七组：① 长会话渲染优化——一次生成 400 条消息，并排实测全量直渲染 / 最近 60 条+加载更多 / 窗口化虚拟滚动的真实 DOM 行节点数与构建耗时（虚拟滚动行数再多 DOM 恒定）；② 错误隔离粒度——直接复用项目 ErrorBoundary 模块，同一条消息渲染崩溃后对比页级 / 分组级 / 消息级三种边界圈法的降级范围，降级 UI 一键修复重试', en: 'The Compare Lab grows to seven demos: ① long-thread rendering — builds 400 messages at once and measures real DOM row counts and build time for render-everything vs latest-60-with-load-more vs windowed virtual scrolling (constant DOM however long the thread); ② error isolation — reusing the project ErrorBoundary module, a message that crashes during render shows how page-level, group-level and message-level boundaries scope the damage, with one-click repair in every fallback' }, changedAt: '2026-10-27' },
      { route: '/agent-lab', title: { 'zh-CN': '新演示：六组前端 AI 工程技能案例', en: 'New demos: six frontend AI engineering skills' }, desc: { 'zh-CN': '对比实验室扩到十三组，新增六类主流前端 AI 技能：① 上下文窗口裁剪——同一份 18 条会话在 480 字预算下对比保留最近 / 首尾保留中段截断（middle-out）/ 中段摘要压缩，色带展示每条消息去留；② 请求取消与超时——手动取消 / 超时自动中断 / 切换会话取消旧请求，进度条看中断时已输出字数；③ 乐观更新与回滚——等服务确认 / 乐观上屏失败回滚 / 排队串行发送（第 2 条必失败），对比首字上屏与失败处置；④ 工具调用流式解析——原始 JSON 直显 / 增量解析字段回填 / 校验+自动执行出结果卡；⑤ 输入联想防抖与节流——每击键直发 / 400ms 防抖 / 400ms 节流，对比请求数与浪费请求；⑥ 请求去重与缓存——每次都发 / in-flight 去重 / TTL 缓存，六步脚本实测网络请求与命中数；均带技能勾选条与开始/重置', en: 'The Compare Lab grows to thirteen demos with six more mainstream frontend AI skills: ① context trimming — the same 18-message thread under a 480-char budget comparing keep-recent, middle-out and middle-summary with a fate color strip; ② cancel & timeout — manual stop, auto timeout and cancel-on-session-switch, with a progress bar of chars emitted at the cut; ③ optimistic UI & rollback — wait-for-ack vs optimistic-paint-with-rollback vs serial queue (message #2 always fails); ④ streaming tool-call parsing — raw JSON passthrough, incremental field fill-in and validate + auto-run with a result card; ⑤ typeahead debounce & throttle — per-keystroke vs 400ms debounce vs 400ms throttle by request count; ⑥ dedup & caching — always-request vs in-flight dedup vs 5s TTL cache over a six-step script; all with skill checkboxes and start/reset' }, changedAt: '2026-10-27' },
    ],
  },
  {
    id: 'r9',
    short: '10/28',
    label: '2026-10-28',
    date: '2026-10-28',
    color: '#cf1322',
    commit: '20a09d0',
    title: { 'zh-CN': '前端 AI 开发指南归档（学习·使用·归档）', en: 'Frontend AI Development Guide Archived' },
    changes: [
      { route: '/agent-lab', title: { 'zh-CN': '前端 AI 开发指南（学习·使用·归档）', en: 'Frontend AI development guide (learn / use / archive)' }, desc: { 'zh-CN': '归档 docs/FRONTEND-AI-GUIDE.md：把「前端怎么把 AI 能力做成产品」拆成六层能力地图（接入/交互/数据/上下文/工程/评估），按层整理 18 个要点（每条含「前端要做什么 + 常见坑 + 本仓库真实实现路径」），另附 14 个可复用模式表、场景→方案选型速查、协议速查（行 JSON 流帧 / SSE / MCP JSON-RPC / 卡片 contentType 契约）、九条反模式清单与「能力→演示→源码→测试」归档索引', en: 'Archives docs/FRONTEND-AI-GUIDE.md: how to turn AI capability into a frontend product, laid out as a six-layer capability map (transport, interaction, data, context, engineering, evaluation) with 18 points — each carrying what the frontend must do, the classic pitfall and a real path in this repo — plus 14 reusable patterns, a scenario-to-approach quick-pick table, protocol cheatsheets (line-JSON frames, SSE, MCP JSON-RPC, card contentType contract), nine anti-patterns and a capability-to-demo-to-source-to-test index' }, changedAt: '2026-10-28' },
      { route: '/ai-guide', title: { 'zh-CN': '页面新增「前端 AI 指南」入口弹窗', en: 'New "Frontend AI Guide" entry modal on the page' }, desc: { 'zh-CN': '页面头部新增「📘 前端 AI 指南」按钮，弹窗内给出三条使用路径（学习/使用/归档）、六层能力地图、8 条场景→方案选型速查与归档信息（版本、日期、文档路径）；样式走 --c-* 主题变量，i18n 28 键 ×10 语种', en: 'A "Frontend AI Guide" button in the page header opens a modal with the three usage paths (learn / use / archive), the six-layer capability map, eight scenario-to-approach quick picks and the archive info (version, date, doc path); styles use --c-* theme tokens, 28 i18n keys across ten languages' }, changedAt: '2026-10-28' },
      { route: '/ai-guide', title: { 'zh-CN': '前端 AI 指南分类展示页', en: 'Frontend AI Guide categorized page' }, desc: { 'zh-CN': '新增 /ai-guide 页面：把归档文档 docs/FRONTEND-AI-GUIDE.md 变成可分类检索的活页面——Vite ?raw 直读文档为唯一真源，react-markdown + remark-gfm 渲染（GFM 表格/代码块/引用块），markdownSections.js 按二级标题自动切分章节生成 10 个多语页签，搜索按块级过滤并实时显示各章命中数，页面标注归档路径与云端知识库副本入口，KPI 实时统计章节数/表格行/列表项', en: 'New /ai-guide page turns the archived docs/FRONTEND-AI-GUIDE.md into a live, categorized, searchable page: the document is the single source of truth (Vite ?raw), rendered with react-markdown + remark-gfm (GFM tables, code blocks, quotes), markdownSections.js splits it by level-2 headings into ten multilingual tabs, search filters at block level with live per-section hit counts, and the page links back to the archive path and the cloud copy while KPIs count sections, table rows and list items' }, changedAt: '2026-10-28' },
    ],
  },
  {
    id: 'r10',
    short: '10/30',
    label: '2026-10-30',
    date: '2026-10-30',
    color: '#a0d911',
    commit: '856c8f6',
    title: { 'zh-CN': 'AI 开发文档中心 + 三份归档文档', en: 'AI Development Docs Hub + three archived docs' },
    changes: [
      { route: '/ai-guide', title: { 'zh-CN': '/ai-guide 升级为 AI 开发文档中心', en: '/ai-guide upgraded to an AI Development Docs Hub' }, desc: { 'zh-CN': '页面顶部新增文档切换器（Segmented）：AI 开发指南 / 全功能说明 / 知识点手册 / 易错点档案 / 问题分诊手册五份 docs 一站式展示——全部 Vite ?raw 直读为唯一真源，按二级标题自动分章、块级检索、KPI 统计随文档切换联动，切换文档时自动清空搜索词；i18n aiGuide 命名空间 +6 键 ×10 语种（zh-CN 中文 / zh-TW 繁体 / 其余英文），单测新增「文档中心注册 5 份 docs」不变量', en: 'A document switcher (Segmented) lands at the top of the page: AI dev guide, full feature index, knowledge base, pitfall archive and the FAQ triage manual — five docs in one place, each read via Vite ?raw as the single source of truth, auto-split by level-2 headings with block-level search and KPIs that follow the active doc; the search term clears on switch; six new aiGuide i18n keys across ten languages (zh-CN Chinese, zh-TW traditional, English elsewhere), plus a new unit-test invariant that the hub registers all five docs' }, changedAt: '2026-10-30' },
      { route: '/ai-guide', title: { 'zh-CN': '归档三份新文档：知识点手册 / 易错点档案 / 问题分诊手册', en: 'Three new archived docs: knowledge base / pitfall archive / FAQ triage manual' }, desc: { 'zh-CN': 'docs/ 新增三份文档：AI-KNOWLEDGE-BASE.md（知识点手册·体检报告：项目统计总览 + 十大知识科室索引 + 跨科室关联）、AI-PITFALLS.md（易错点档案：13 份「症状→根因→检查→处方」病历 + 体检扫描优化处方：SCSS 硬编码色值 505 处收敛、渲染期 Date.now 审查等）、AI-FAQ-TRIAGE.md（问题分诊手册：14 条「症状→检查→处方→预防」分诊 + 交付前总检清单）', en: 'Three documents land in docs/: AI-KNOWLEDGE-BASE.md (a knowledge handbook with project stats, ten topic sections and cross-cutting pointers), AI-PITFALLS.md (13 pitfall records in a symptom-root-cause-check-fix format plus an audit-driven optimization plan such as migrating 505 hardcoded SCSS colors to tokens and reviewing render-time Date.now calls) and AI-FAQ-TRIAGE.md (a 14-entry triage manual of symptom-check-fix-prevent flows with a pre-delivery checklist)' }, changedAt: '2026-10-30' },
      { route: '/functions', title: { 'zh-CN': '新增函数图谱页：2274 个函数可检索、可查注释', en: 'New function atlas page: 2274 functions, searchable with comments' }, desc: { 'zh-CN': '新增 /functions 页面：scripts/build-function-index.mjs 扫描 src/ 547 个文件抽出 2274 个函数定义（函数声明 / 箭头函数 / 类与对象方法），带紧邻注释块、参数与目录归属，产物 public/data/function-index.json（588KB，惰性拉取、进程内缓存）；页面含 KPI 四卡（总数 / 文件 / 注释覆盖率 / 目录数）、关键词四路检索（名称 / 文件 / 参数 / 注释）、类型与目录筛选、排序，左侧目录分布树带数量条，右侧定高虚拟滚动列表（2274 条只渲染约 20 个 DOM 行），点击开详情抽屉看完整注释；扫描器排除模板串与块注释内的示例代码，避免把教学文本当成真函数', en: 'A new /functions page: scripts/build-function-index.mjs scans 547 files under src and extracts 2274 function definitions (declarations, arrows, class and object methods) with their adjacent comment blocks, params and directory, producing public/data/function-index.json (588KB, lazily fetched and cached in-process). The page offers four KPI cards (total, files, comment coverage, directories), four-way keyword search (name, file, params, comment), kind and directory filters, sorting, a left directory tree with count bars and a fixed-height virtualized list on the right (about 20 DOM rows for 2274 entries); clicking a row opens a drawer with the full comment. The scanner skips example code inside template literals and block comments so teaching snippets are not mistaken for real functions' }, changedAt: '2026-10-30' },
      { route: '/functions', title: { 'zh-CN': '全项目函数注释补齐：2197 个函数 100% 覆盖', en: 'Full function comment coverage: 2197 functions at 100%' }, desc: { 'zh-CN': 'src/ 下 2197 个函数定义全部补上中文注释（内部 helper、事件处理器、箭头常量、类与对象方法全覆盖），新增 3338 行注释、零逻辑改动；非平凡函数用 JSDoc（@param / @returns），琐碎处理器用单行说明；重点补齐 ChatBot 流式协议消费链、Kit 交互组件状态机、三大看板数据转换与 glossary 阈值函数、creative demos 薄壳契约。注：索引扫描口径比注释统计更宽（含 .vue / .ts），故图谱显示 2274 条', en: 'All 2197 function definitions under src now carry Chinese comments, covering internal helpers, event handlers, arrow constants, class and object methods, adding 3338 comment lines with zero logic changes; non-trivial functions get JSDoc with @param and @returns while trivial handlers get a one-line note. Highlights include the ChatBot streaming protocol chain, Kit interaction state machines, the three boards data transforms and glossary threshold helpers, and the creative demos shell contract. Note: the index scanner is broader than the comment count (it also covers .vue and .ts), hence 2274 entries in the atlas' }, changedAt: '2026-10-30' },
    ],
  },
  {
    id: 'r11',
    short: '10/31',
    label: '2026-10-31',
    date: '2026-10-31',
    color: '#08979c',
    commit: 'dcc637e',
    title: { 'zh-CN': '函数图谱：完整方法体源码 + 注释 100% 覆盖', en: 'Function atlas: full source bodies + 100% comment coverage' },
    changes: [
      { route: '/functions', title: { 'zh-CN': '抽屉直接给出完整方法体（带行号、可复制）', en: 'Drawer shows the full function body with line numbers and copy' }, desc: { 'zh-CN': '点开一条函数不再是「注释 + 文件路径」，而是把方法体逐行渲染出来：行号取源文件真实行号（如 OrbitLab 从第 29 行起共 500 行），右上角一键复制，抽屉宽度 560→860；索引把源码上限从 40 行 / 2000 字符放宽到 600 行 / 24000 字符，2290 个函数全部完整收录、节选数为 0（产物 2.5MB、gzip 576KB），个别超长函数若仍被截会如实标注「节选 X / 共 Y 行」', en: 'Opening an entry no longer shows just a comment and a file path — it renders the function body line by line with the real source line numbers (OrbitLab starts at line 29 and runs 500 lines), a copy button in the header and a wider drawer (560 to 860). The index lifts the source cap from 40 lines / 2000 chars to 600 lines / 24000 chars, so all 2290 functions are stored in full with zero excerpts (2.5MB, 576KB gzipped); if anything is ever cut it is labeled honestly as "showing X of Y lines"' }, changedAt: '2026-10-31' },
      { route: '/functions', title: { 'zh-CN': '列表行直接贴方法体，不再只给引用地址', en: 'List rows show the body, not just a reference address' }, desc: { 'zh-CN': '每行在函数名之下直接贴出方法体前 3 行真实代码（等宽、定高三行不撑破虚拟滚动），文件:行号 降级为次要信息；顺带修掉一个真实错位：行盒未设 border-box，实测高度 153px 而虚拟滚动按 132px 排布，行与行会逐级重叠，现已回归 132px', en: 'Each row now prints the first three real lines of the function body under its name (monospace, fixed three-line height so the virtual list stays intact) while the file:line reference is demoted to secondary text. This also fixed a real misalignment: the row box lacked border-box, measuring 153px while the virtualizer laid rows out every 132px, so rows overlapped progressively — now back to 132px' }, changedAt: '2026-10-31' },
      { route: '/functions', title: { 'zh-CN': '注释覆盖率 98.3% → 100%，38 个裸函数补齐', en: 'Comment coverage 98.3% to 100%, 38 bare functions filled in' }, desc: { 'zh-CN': '补齐索引里最后 38 个没有注释的函数（三大看板页签组件、Utils 内部 helper、事件处理器与 creative 投影函数等），均按「做什么 + 参数 + 返回」写具体说明而非套话；单测由「覆盖率 > 95%」收紧为「覆盖率必须为 100% 且零裸函数」，另加组件类必须完整收尾的断言', en: 'Filled in the last 38 undocumented functions (board tab components, Utils helpers, event handlers, a creative projection helper and more), each with a concrete what-it-does / params / returns note instead of boilerplate. The unit test tightened from "coverage above 95%" to "coverage must be 100% with zero bare functions", plus an assertion that component bodies always end balanced' }, changedAt: '2026-10-31' },
      { route: '__infra__', title: { 'zh-CN': '路由懒加载注释改为具体内容', en: 'Route lazy-load comments now describe real content' }, desc: { 'zh-CN': 'App.jsx 里 51 条 loadXxx 的注释原本一律是「XX chunk（路由 /xxx）」，读不出页面到底是什么；现按各页实际内容改写（含数据来源与关键约定，如 /orbit 的轨道点由 scripts/orbit-data.py 按 JPL J2000 要素预采样）。过程中还修了扫描器的一个坑：行注释里的 /* 会被当成块注释开头，曾让 components/*.jsx 这类写法吞掉其后 26 个函数', en: 'The 51 loadXxx comments in App.jsx used to read "X chunk (route /x)" and told you nothing about the page; each now describes the real content, data source and key convention (for example /orbit points are pre-sampled by scripts/orbit-data.py from JPL J2000 elements). Fixing this also exposed a scanner pitfall: a /* inside a line comment was treated as the start of a block comment, so a phrase like components/*.jsx silently swallowed the next 26 functions' }, changedAt: '2026-10-31' },
      { route: '/functions', title: { 'zh-CN': '指向型函数给出模块内容，多行箭头不再只抓定义行', en: 'Import-only functions now show module content; multi-line arrows are no longer cut to their signature' }, desc: { 'zh-CN': '两类「看不到具体内容」彻底修掉：①51 个路由 loader 的函数体就是一句 import()，现在解析出目标模块并展示它的头部说明与函数清单（行内直接显示，行头标 → 模块路径，抽屉里给完整卡片 + 一键把列表筛成该模块的函数），不再只贴一个引用路径；②collectCode 改为「括号配平 + 续接符号」双判据（三种括号一起算，行尾停在 => / , / ( / [ 或运算符上就继续向下），修好 29 个把函数体写在下一行的箭头被截成光秃秃定义行的问题，并新增「不允许出现只有定义行的残片」断言', en: 'Two classes of "no visible content" are fixed. First, the 51 route loaders whose entire body is a single import() call now resolve their target module and show its header summary plus function list — inline in the row (with a -> module path hint) and as a full card in the drawer with one-click filtering of the list to that module, instead of printing a bare reference path. Second, collectCode now uses a dual test of bracket balance plus continuation markers (all three bracket types counted, and a line ending on => , ( [ or an operator keeps going), fixing 29 arrows whose body sits on the next line but were cut to a bare signature; a new assertion forbids any signature-only fragment' }, changedAt: '2026-10-31' },
    ],
  },
  {
    id: 'r12',
    short: '11/3',
    label: '2026-11-03',
    date: '2026-11-03',
    color: '#d4380d',
    commit: 'PENDING_R12',
    title: { 'zh-CN': '阵法系统：数术序列一元到九宫 + 洪荒招牌二阵', en: 'Formation system: numeric sequence One to Nine Palaces plus two mythic arrays' },
    changes: [
      { route: '/honghuang', title: { 'zh-CN': '原「洪荒三阵」改组为阵法总览', en: 'The old three-array page becomes a formation overview' }, desc: { 'zh-CN': '侧边栏「洪荒三阵」分组改名为「阵法」并升为顶级分组；/honghuang 不再内嵌合体大阵，改为十一阵的入口总览页 —— 上半区「数术序列 一元→九宫」九阵，下半区「洪荒小说招牌二阵」周天星斗与十二都天，页面同时保留二十八宿宿度、十二祖巫盘位与三百六十五兽源流三块考据', en: 'The sidebar group "Honghuang Three Arrays" is renamed "Formations" and promoted to a top-level group; /honghuang no longer embeds a combined array but becomes the overview for eleven formations — the nine-step numeric sequence from One to Nine Palaces on top, the two mythic arrays (Star Dipper and Twelve Ancestral Witches) below — while keeping the three research sections on the lunar lodges, the twelve witch posts and the provenance of the 365 beasts' }, changedAt: '2026-11-03' },
      { route: '/zhen-yiyuan', title: { 'zh-CN': '新增一元阵（太一 / 太极）', en: 'New One Formation (Taiyi / Taiji)' }, desc: { 'zh-CN': '数术序列之始：一者气之始也。太一为北极高名、天地之心（《淮南子》），太极为易学未分之态（《易·系辞》）；独居盘心，点位看其出处与后世通称', en: 'The head of the numeric sequence: One is the origin of qi. Taiyi is the pole star named the heart of heaven and earth in the Huainanzi, Taiji is the undifferentiated state in the Yijing; it sits alone at the center of the board and clicking it shows its sources and later glosses' }, changedAt: '2026-11-03' },
      { route: '/zhen-liangyi', title: { 'zh-CN': '新增两仪阵（阴 / 阳）', en: 'New Two Formations (Yin / Yang)' }, desc: { 'zh-CN': '《易·系辞》「易有太极，是生两仪」：阴阳分判，天地日月、刚柔动静皆由此出；阳居东、阴居西，太极居中为枢，点亮触发「两仪既判」', en: 'Per the Yijing, "the Supreme Ultimate gives rise to the two modes": yin and yang divide, and heaven and earth, sun and moon, hardness and softness all follow from that split; yang sits east, yin west, with the Taiji at the hub' }, changedAt: '2026-11-03' },
      { route: '/zhen-sancai', title: { 'zh-CN': '新增三才阵（天 / 地 / 人）', en: 'New Three Powers Formation (Heaven / Earth / Human)' }, desc: { 'zh-CN': '《易·说卦》「立天之道曰阴与阳，立地之道曰柔与刚，立人之道曰仁与义」：天尊地卑而人居其间，三位互参成闭环，点亮触发「三才鼎立」', en: 'From the Yijing commentary: heaven establishes yin and yang, earth establishes the soft and the hard, humanity establishes benevolence and righteousness; heaven above, earth below, humanity to the side, the three cross-referencing each other' }, changedAt: '2026-11-03' },
      { route: '/zhen-sixiang', title: { 'zh-CN': '新增四象阵（青龙 / 朱雀 / 白虎 / 玄武）', en: 'New Four Symbols Formation (Azure Dragon / Vermilion Bird / White Tiger / Black Tortoise)' }, desc: { 'zh-CN': '《易·系辞》「两仪生四象」两说并行：易家言太阳少阳少阴太阴，天家言苍龙朱雀白虎玄武；本阵取后天四正方位，每象配本方七宿（角亢氐房心尾箕 / 井鬼柳星张翼轸 / 奎娄胃昴毕觜参 / 斗牛女虚危室壁）', en: 'Two readings run in parallel: the Yijing one (great and lesser yang, great and lesser yin) and the astronomical one (the four directional beasts); the board uses the latter four square positions and each beast carries the seven mansions of its quarter' }, changedAt: '2026-11-03' },
      { route: '/zhen-wuxing', title: { 'zh-CN': '新增五行阵（金木水火土）', en: 'New Five Elements Formation' }, desc: { 'zh-CN': '五元素按相生序排成五边形（木→火→土→金→水→木闭合相生环），隔一连线即五角星（相克环）；每行配四方、季、脏、味、数、兽、星，切「相生 / 相克 / 皆显」看两环，点亮五气触发「五行归元」', en: 'The five elements sit in a pentagon ordered by generation (wood, fire, earth, metal, water) while every other vertex draws the control cycle; each element carries its quarter, season, organ, taste, number, beast and star, and lighting all five triggers the return to the Taiji' }, changedAt: '2026-11-03' },
      { route: '/zhen-liudao', title: { 'zh-CN': '新增六道阵（六道轮回）', en: 'New Six Paths Formation' }, desc: { 'zh-CN': '佛典六道：天道、人道、阿修罗道为三善道，畜生道、饿鬼道、地狱道为三恶道（《阿含经》名目、《地藏经》苦相）；六道环列首尾相衔周而复始，中心为轮转', en: 'The six paths of Buddhist cosmology: heaven, humanity and asuras are the three good paths, while animals, hungry ghosts and hell are the three evil ones; the six stand in a ring that closes on itself with the wheel of rebirth at the center' }, changedAt: '2026-11-03' },
      { route: '/zhen-qixing', title: { 'zh-CN': '新增七星阵（日月五星七曜）', en: 'New Seven Luminary Formation' }, desc: { 'zh-CN': '《史记·天官书》称「日、月五星」，《汉书·律历志》以五星纪岁：七曜均分环周，五星之间依五行相生相接（金→水→木→火→土→金），日月不参与其环', en: 'The Records of the Grand Historian calls them sun, moon and five planets, and the Han history keeps time by them; the seven share the ring evenly while the five planets link in the generation cycle and the sun and moon stand apart' }, changedAt: '2026-11-03' },
      { route: '/zhen-bagua', title: { 'zh-CN': '新增八卦阵（八纯卦）', en: 'New Eight Trigrams Formation' }, desc: { 'zh-CN': '与「九宫八卦阵」区分：本阵突出八卦本身 —— 八纯卦按《说卦》后天方位环布（坎北／艮东北／震东／巽东南／离南／坤西南／兑西／乾西北），卦符、三爻、卦德、配属齐备，中心太极', en: 'Distinct from the nine-palace layout, this board foregrounds the trigrams themselves: the eight pure ones placed by the Later Heaven positions, each with its Unicode sign, three lines, virtue and attributions, around a central Taiji' }, changedAt: '2026-11-03' },
      { route: '/zhen-jiugong', title: { 'zh-CN': '新增九宫阵（洛书幻方）', en: 'New Nine Palaces Formation (Luoshu magic square)' }, desc: { 'zh-CN': '三阶洛书幻方，横竖斜八条线各十五；九宫数与卦位可核（中五无卦），八门八风、后世术数各归其档，点宫看卦门风节', en: 'A three-by-three Luo Shu magic square whose eight lines each sum to fifteen; the numbers and the trigram posts are verifiable (the center carries no trigram), while the eight gates, eight winds and later divination lore each keep their own tier' }, changedAt: '2026-11-03' },
      { route: '/zhen-xingdou', title: { 'zh-CN': '周天星斗大阵独立成页', en: 'The Star Dipper Formation becomes its own page' }, desc: { 'zh-CN': '原与十二都天合体的星斗阵拆出为独立演武场：内盘 365 星按《汉书·律历志》汉制二十八宿宿度布算，日月绕眼、河图洛书镇眼，点星看配兽、巡行看星轨；拆出后与都天阵不再互相牵制，可分别深读', en: 'The star array, previously merged with the twelve witches, becomes a standalone arena: 365 stars laid out by the Han-era mansion degrees, sun and moon circling the eye, with the Hetu and Luoshu sealing it; clicking a star opens its beast and the procession animates the tracks' }, changedAt: '2026-11-03' },
      { route: '/zhen-dutian', title: { 'zh-CN': '十二都天神煞大阵独立成页', en: 'The Twelve Ancestral Witches Formation becomes its own page' }, desc: { 'zh-CN': '原合体盘的外盘拆出为独立演武场：十二宫按地支环布、十一位祖巫各司其职、戌位虚置天门；点祖巫看本宫星区，点齐十二宫则都天齐聚、凝盘古真身', en: 'The outer ring of the old combined board becomes a standalone arena: twelve posts laid out by earthly branch, eleven ancestral witches each holding an office and the twelfth slot left empty for the heavenly gate; lighting all twelve condenses the primeval giant' }, changedAt: '2026-11-03' },
      { route: '__infra__', title: { 'zh-CN': '抽出通用阵盘引擎，六阵共用一套交互', en: 'A shared formation engine drives the six new arrays' }, desc: { 'zh-CN': '新增 FormationBoard 通用组件 + formation.scss 共享样式：环形阵位、多边形骨架、连线、核心位、点选档案、点亮进度与齐聚演出统一实现，六阵只提供数据与文案，避免六份重复盘面代码；同时修正五行数据的相克字段（火／土／金／水四行的「克我者」原被错填成自己，页面会渲染出「火克火」）', en: 'A new FormationBoard component plus shared styles drive the six arrays: ring positions, polygon skeleton, links, core node, dossier panel, lighting progress and the closing flourish all live in one place, so each array only supplies data and copy. The pass also fixed a real bug in the five-elements data where four rows named themselves as their own controller' }, changedAt: '2026-11-03' },
    ],
  },
  {
    id: 'r13',
    short: '11/12',
    label: '2026-11-12',
    date: '2026-11-12',
    color: '#1890ff',
    title: { 'zh-CN': 'AG-UI / A2UI 前后端物理分层重构', en: 'AG-UI / A2UI Frontend-Backend Physical Separation Refactor' },
    commit: '11/12-ARCH',
    changes: [
      { route: '/ag-ui', title: { 'zh-CN': 'AG-UI 事件协议演示页', en: 'AG-UI Event Protocol Demo Page' }, desc: { 'zh-CN': 'AG-UI（Agent-User Interaction Protocol）事件协议落地页，把 Agent 一次运行拆成事件流并渲染成界面。五段预录事件流 + 事件检查器 + 共享状态 + 五页签文档，前后端物理分离，内容走 GET /api/catalog，答案走 POST /api/agent/run。', en: 'AG-UI event protocol landing page, splitting one Agent run into an event stream rendered as UI. Five pre-recorded event streams + event inspector + shared state + five tab docs; frontend-backend physically separated, content via GET /api/catalog, answers via POST /api/agent/run.' }, changedAt: '2026-11-12' },
      { route: '/a2ui', title: { 'zh-CN': 'A2UI 声明式界面演示页', en: 'A2UI Declarative UI Demo Page' }, desc: { 'zh-CN': 'A2UI（Agent to UI）声明式界面渲染器，Agent 只发 JSON、客户端用白名单组件渲染。三份消息脚本逐帧渲染 + 组件白名单 + 动作回传日志 + 四页签文档，前后端物理分离。', en: 'A2UI declarative UI renderer, Agent sends JSON only and client renders with whitelisted components. Three message scripts rendered frame by frame + component whitelist + action feedback log + four tab docs; frontend-backend physically separated.' }, changedAt: '2026-11-12' },
      { route: '__infra__', title: { 'zh-CN': '前后端物理分层 + 会话 id 后端下发', en: 'Frontend-Backend Physical Separation + Backend-Issued Session IDs' }, desc: { 'zh-CN': 'src/features/agent-ui/ 按进程边界拆 frontend/ / backend/ / shared/ 三层，页面内容走 GET /api/catalog，答案走 POST /api/agent/run，HITL / 按钮增量走 output:resume。threadId / runId / surfaceId 全部由后端下发，前端不得自造。', en: 'src/features/agent-ui/ split into frontend/ / backend/ / shared/ by process boundary; page content via GET /api/catalog, answers via POST /api/agent/run, HITL / button increments via output:resume. threadId / runId / surfaceId all issued by backend, frontend must not forge.' }, changedAt: '2026-11-12' },
    ],
  },
  {
    id: 'r14',
    short: '11/19',
    label: '2026-11-19',
    date: '2026-11-19',
    color: '#20c997',
    title: { 'zh-CN': '三个 Agent 框架接入演示页（前后端分离）', en: 'Three Agent Framework Demo Pages (Frontend-Backend Separation)' },
    commit: '2f89fd5 + 8716f11',
    changes: [
      { route: '/agent-scope', title: { 'zh-CN': 'AgentScope 接入演示页', en: 'AgentScope integration demo page' }, desc: { 'zh-CN': '阿里通义 AgentScope v2 接入演示，前后端物理分离：后端跑 Python FastAPI Agent Service，前端 Vite + React 只通过 HTTP/SSE 接口交互，前端不碰任何 Python 代码。包含引入 / 使用技术 / 文档 / 知识点 / 注意点·常见问题 / 部署方式 六模块。', en: 'Alibaba Tongyi AgentScope v2 integration demo, frontend-backend physically separated: Python FastAPI Agent Service backend, Vite + React frontend talks over HTTP/SSE only. Six modules: intro / tech / docs / knowledge / FAQ / deploy.' }, changedAt: '2026-11-19' },
      { route: '/haeness-agent', title: { 'zh-CN': 'HaenessAgent 接入演示页', en: 'HaenessAgent integration demo page' }, desc: { 'zh-CN': '轻量多智能体框架接入演示，主打「插件式工具 + 轻量编排」，中文优先场景。前后端物理分离，只通过 HTTP/SSE 接口交互。', en: 'Lightweight multi-agent framework integration demo, "plugin tools + lightweight orchestration", Chinese-first scenario. Frontend-backend physically separated, HTTP/SSE only.' }, changedAt: '2026-11-19' },
      { route: '/react-agent', title: { 'zh-CN': 'ReActAgent 接入演示页', en: 'ReActAgent integration demo page' }, desc: { 'zh-CN': 'ReAct（推理+行动）单智能体模式接入演示，核心循环 思考 → 行动 → 观察，适合需要工具调用与多步推理的单智能体。前后端物理分离，HTTP/SSE 通信。', en: 'ReAct (think → act → observe) single-agent integration demo, suited for tool-calling and multi-step reasoning. Frontend-backend physically separated, HTTP/SSE communication.' }, changedAt: '2026-11-19' },
      { route: '__infra__', title: { 'zh-CN': '三框架后端 mock 接口 + Vite 代理', en: 'Three-framework backend mock + Vite proxy' }, desc: { 'zh-CN': '新增 agentscope-backend/main.py 提供 /api/agent-scope、/api/haeness-agent、/api/react-agent 的 catalog / session / run（SSE）mock 接口；vite.config.js 新增三个 API 前缀代理到 :8000。', en: 'New agentscope-backend/main.py provides catalog / session / run (SSE) mock endpoints for /api/agent-scope, /api/haeness-agent, /api/react-agent; vite.config.js proxies the three API prefixes to :8000.' }, changedAt: '2026-11-19' },
    ],
  },
]

/** 「新功能」标红窗口：最近 N 天内有改动的批次/路由按「新」红标展示（PeriodTag / NewMark / 时间轴抽屉共用） */
export const FRESH_DAYS = 7

/* 模块加载时刻算一次：避免组件渲染期调用 Date.now()（react-hooks 纯度规则） */
const NOW_MS = Date.now()
const DAY_MS = 24 * 60 * 60 * 1000

// 将 release 的 date 字符串解析为当天 0 点的毫秒时间戳
const releaseTs = (r) => new Date(`${r.date}T00:00:00`).getTime()

/** 处于「新」窗口内的批次 id 列表 */
export const FRESH_RELEASE_IDS = RELEASES
  .filter((r) => NOW_MS - releaseTs(r) < FRESH_DAYS * DAY_MS)
  .map((r) => r.id)

/** 某批次是否处于「新」窗口内（红标展示） */
export const isFreshRelease = (id) => FRESH_RELEASE_IDS.includes(id)

// 按批次 id 取 release，找不到返回 null
export const getRelease = (id) => RELEASES.find((r) => r.id === id) || null

/** 路由 → 最近一次改动所属 release（用于侧边栏下标 icon，取最新批次） */
export const ROUTE_LATEST = (() => {
  const map = {}
  for (const r of RELEASES) {
    for (const c of r.changes) {
      if (typeof c.route === 'string' && c.route.startsWith('/')) map[c.route] = r.id
    }
  }
  return map
})()

/** 路由 → 所有包含它的批次 id 数组（用于选中批次时高亮对应侧边栏项） */
export const ROUTE_RELEASES = (() => {
  const map = {}
  for (const r of RELEASES) {
    for (const c of r.changes) {
      if (typeof c.route === 'string' && c.route.startsWith('/')) {
        (map[c.route] ||= []).push(r.id)
      }
    }
  }
  return map
})()

/** 全部改动条目数 */
export const TOTAL_CHANGES = RELEASES.reduce((n, r) => n + r.changes.length, 0)
