/**
 * 功能版本时间轴数据
 * 把"新功能"按上线批次（时间段）归类，每个 release 对应一次集中改动。
 * changes 列出该批次改动的具体页面与说明，changedAt 为改动日期。
 *
 * 字段 schema（21 批已统一，新增批次必须齐备，单测钉死）：
 *   id / short('M/D') / label('YYYY-MM-DD') / date / color / title / commit / changes[]
 *   · 同一天的多批改动合并为一个 release（date 唯一，配色才一一对应）
 *   · color 手工编排（antd 调色板），导出前经 withDistinctColors 筛选：
 *     全序列无重复、上下相邻两批 RGB 距离 ≥ 100（明显区分），撞色自动从备选池替补
 *   · r9/r10 等历史 id 已按日期重排
 *   · commit 为该批次的 git 短 hash（跨多提交用 ' + ' 连接）；每个版本已打同名
 *     annotated tag（r1~r21），多提交批次取 git 拓扑最新的提交为 tag 锚点，
 *     由 scripts/release-tags.mjs 统一派生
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
 *   r12 2026-11-03  f3c6c7f             阵法系统：数术序列一元→九宫 + 洪荒招牌二阵
 *   r18 2026-11-09  2aee90c             遮天三部曲独立谱系（补登记，按日期插在 r12 与 r13 之间）
 *   r13 2026-11-19  8716f11 + 2f89fd5   AG-UI/A2UI 分层 + 三框架接入 + AI 文档中心 + 后端模式六页（同日合并）
 *   r14 2026-11-20  d5e6191 + ed9c58c + 0b3438a  Microsoft IQ 接入 + 30 屏大屏组件化 / 编辑器 / 预览
 *   r15 2026-11-23  5d6388e              MSIQ 知识点按培训幻灯片丰满 + 三框架页知识点增补（与 r17 同一汇总提交）
 *   r16 2026-11-24  5d6388e              六页官网级详解：定义/原理/注释代码/使用规则/避坑（与 r17 同一汇总提交）
 *   r17 2026-12-03  5d6388e             存量整合 63 项目 + Vue 协议页 + 彩色图标 + Galaxy 专题（同日合并）
 *   r19 2026-12-04  872fbe8             聊天体验升级移植（6 项）+ 页面文档补全 + 存量缺陷修复（与 r20 同一提交）
 *   r20 2026-12-10  872fbe8             AI 工作台 + 文档整合 + 全项目脱敏防抓取 + 全站导航展开
 *   r21 2026-12-17  cd69810             聊天能力工具箱化 + 生产项目文档深度解析 + 新页面 + 全量改名脱敏
 *
 * 注：r13 原被误标为虚构的「11/12」（git 历史里 11/12 无任何提交）；AGUI/A2UI、三框架页面与
 * 三张清单速查文档实际均由 8716f11 / 2f89fd5 于 11-19 提交，按「同日合并、date 唯一」归为一批。
 * r14 是 11-20 新增的 Microsoft IQ 案例，按实际日期单列一批；与早先移除的虚构 r14（11/12）无关。
 * r15 是 11-23 结合内部培训幻灯片对 MSIQ / 三框架页知识点的丰满批次，同样按实际日期单列。
 * r16 是 11-24 按官网补齐六页深度详解（Agui/A2ui 文档页也含），与 r15 的卡片化罗列是不同深度的改动。
 * r17 是 12-03 的 Uiverse Galaxy 专题：仓库真源统计 + 使用指南 + 12 份原样组件的隔离展厅；
 * 与既有专题一样两页职责分开，但只登记时间轴，不新增任何 locales 键。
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

const RAW_RELEASES = [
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
      { route: '/chatbot', title: { 'zh-CN': '思考态元信息条', en: 'Thinking-state meta strip' }, desc: { 'zh-CN': '移植 mobile 的思考态条：一轮回答收口后显示「已完成思考 · 用时 X 秒」，可展开查看结构化步骤流（理解问题 / 检索数据等耗时）；颜色走主题变量、跟随亮暗主题，并尊重系统减少动效', en: 'Ported the thinking-strip from mobile: after a round finishes it shows "Thought for Xs" with an expandable step flow; colors follow theme tokens and it honors reduced-motion' }, changedAt: '2026-10-27' },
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
    commit: 'f3c6c7f',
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
    /* 11/09 的补登记批次：按真实提交日插在 r12 与 r13 之间，id 不按数组下标递增 */
    id: 'r18',
    short: '11/9',
    label: '2026-11-09',
    date: '2026-11-09',
    color: '#9254de',
    title: { 'zh-CN': '遮天三部曲独立谱系', en: 'Standalone Trilogy Progression Lineage' },
    commit: '2aee90c',
    changes: [
      {
        route: '/trilogy',
        title: { 'zh-CN': '遮天·完美三部曲战力推演页', en: 'Trilogy power-progression page' },
        desc: { 'zh-CN': '三部曲从洪荒体系中独立成页：10 纪元 / 32 局事件 / 30 件器物 / 17 条关系 / 15 条守卫，两条单向依赖链 power→civilization→sets 与 power→eras→artifacts，返本 80% 由 relationCap() 一处计算；战力只是推演刻度，不与洪荒体系比较，全量校验 645/645。', en: 'A standalone page for the Trilogy lineage: 10 eras, 32 events, 30 artifacts, 17 relations and 15 guards. Two one-way dependency chains (power to civilization to sets, and power to eras to artifacts) feed a single relationCap() that computes the 80 percent rebate. Power is only a progression scale and is never compared with the mythic system; all 645 checks pass.' },
        changedAt: '2026-11-09',
      },
    ],
  },
  {
    id: 'r13',
    short: '11/19',
    label: '2026-11-19',
    date: '2026-11-19',
    color: '#1890ff',
    title: { 'zh-CN': 'AG-UI / A2UI 前后端分层 + 三框架接入 + AI 文档中心', en: 'AG-UI / A2UI Layering, Three Agent Frameworks & AI Docs Hub' },
    commit: '8716f11 + 2f89fd5',
    changes: [
      { route: '/ag-ui', title: { 'zh-CN': 'AG-UI 事件协议演示页', en: 'AG-UI Event Protocol Demo Page' }, desc: { 'zh-CN': 'AG-UI（Agent-User Interaction Protocol）事件协议落地页，把 Agent 一次运行拆成事件流并渲染成界面。五段预录事件流 + 事件检查器 + 共享状态 + 五页签文档，前后端物理分离，内容走 GET /api/catalog，答案走 POST /api/agent/run。', en: 'AG-UI event protocol landing page, splitting one Agent run into an event stream rendered as UI. Five pre-recorded event streams + event inspector + shared state + five tab docs; frontend-backend physically separated, content via GET /api/catalog, answers via POST /api/agent/run.' }, changedAt: '2026-11-19' },
      { route: '/a2ui', title: { 'zh-CN': 'A2UI 声明式界面演示页', en: 'A2UI Declarative UI Demo Page' }, desc: { 'zh-CN': 'A2UI（Agent to UI）声明式界面渲染器，Agent 只发 JSON、客户端用白名单组件渲染。三份消息脚本逐帧渲染 + 组件白名单 + 动作回传日志 + 四页签文档，前后端物理分离。', en: 'A2UI declarative UI renderer, Agent sends JSON only and client renders with whitelisted components. Three message scripts rendered frame by frame + component whitelist + action feedback log + four tab docs; frontend-backend physically separated.' }, changedAt: '2026-11-19' },
      { route: '__infra__', title: { 'zh-CN': '前后端物理分层 + 会话 id 后端下发', en: 'Frontend-Backend Physical Separation + Backend-Issued Session IDs' }, desc: { 'zh-CN': 'src/features/agent-ui/ 按进程边界拆 frontend/ / backend/ / shared/ 三层，页面内容走 GET /api/catalog，答案走 POST /api/agent/run，HITL / 按钮增量走 output:resume。threadId / runId / surfaceId 全部由后端下发，前端不得自造。', en: 'src/features/agent-ui/ split into frontend/ / backend/ / shared/ by process boundary; page content via GET /api/catalog, answers via POST /api/agent/run, HITL / button increments via output:resume. threadId / runId / surfaceId all issued by backend, frontend must not forge.' }, changedAt: '2026-11-19' },
      { route: '/agent-scope', title: { 'zh-CN': 'AgentScope 接入演示页', en: 'AgentScope integration demo page' }, desc: { 'zh-CN': '阿里通义 AgentScope v2 接入演示，前后端物理分离：后端跑 Python FastAPI Agent Service，前端 Vite + React 只通过 HTTP/SSE 接口交互，前端不碰任何 Python 代码。包含引入 / 使用技术 / 文档 / 知识点 / 注意点·常见问题 / 部署方式 六模块。', en: 'Alibaba Tongyi AgentScope v2 integration demo, frontend-backend physically separated: Python FastAPI Agent Service backend, Vite + React frontend talks over HTTP/SSE only. Six modules: intro / tech / docs / knowledge / FAQ / deploy.' }, changedAt: '2026-11-19' },
      { route: '/haeness-agent', title: { 'zh-CN': 'HaenessAgent 接入演示页', en: 'HaenessAgent integration demo page' }, desc: { 'zh-CN': '轻量多智能体框架接入演示，主打「插件式工具 + 轻量编排」，中文优先场景。前后端物理分离，只通过 HTTP/SSE 接口交互。', en: 'Lightweight multi-agent framework integration demo, "plugin tools + lightweight orchestration", Chinese-first scenario. Frontend-backend physically separated, HTTP/SSE only.' }, changedAt: '2026-11-19' },
      { route: '/react-agent', title: { 'zh-CN': 'ReActAgent 接入演示页', en: 'ReActAgent integration demo page' }, desc: { 'zh-CN': 'ReAct（推理+行动）单智能体模式接入演示，核心循环 思考 → 行动 → 观察，适合需要工具调用与多步推理的单智能体。前后端物理分离，HTTP/SSE 通信。', en: 'ReAct (think → act → observe) single-agent integration demo, suited for tool-calling and multi-step reasoning. Frontend-backend physically separated, HTTP/SSE communication.' }, changedAt: '2026-11-19' },
      { route: '__infra__', title: { 'zh-CN': '三框架后端 mock 接口 + Vite 代理', en: 'Three-framework backend mock + Vite proxy' }, desc: { 'zh-CN': '新增 agentscope-backend/main.py 提供 /api/agent-scope、/api/haeness-agent、/api/react-agent 的 catalog / session / run（SSE）mock 接口；vite.config.js 新增三个 API 前缀代理到 :8000。', en: 'New agentscope-backend/main.py provides catalog / session / run (SSE) mock endpoints for /api/agent-scope, /api/haeness-agent, /api/react-agent; vite.config.js proxies the three API prefixes to :8000.' }, changedAt: '2026-11-19' },
      { route: '/ai-guide', title: { 'zh-CN': '三张清单速查等文档接入 /ai-guide', en: 'Three cheatsheets and more docs land in /ai-guide' }, desc: { 'zh-CN': '同日（11/19）把 docs/ 下 AGUI-A2UI-THREE-LISTS（13 能力 / 26 事件 / 20 原语）、AGUI-A2UI-AGENTLAB-FILE-MAP、A2UI-FRONTEND-DATA-FLOW、KB-QA-KNOWLEDGE-FROM-OLD-REPO 等文档接入 /ai-guide 展示；此前 /ai-guide 的最新批次停在 10/30，导致这些当天新增的文档被打上旧日期标签，本次按实际提交日归位。', en: 'Same day (11/19): docs such as AGUI-A2UI-THREE-LISTS (13 capabilities / 26 events / 20 primitives), AGUI-A2UI-AGENTLAB-FILE-MAP, A2UI-FRONTEND-DATA-FLOW and KB-QA-KNOWLEDGE-FROM-OLD-REPO are wired into /ai-guide. Previously /ai-guide stayed at the 10/30 batch, so these freshly added docs carried a stale date label; now filed under their real commit day.' }, changedAt: '2026-11-19' },
      { route: '/backend-patterns', title: { 'zh-CN': '后端架构模式总览页', en: 'Backend architecture patterns overview' }, desc: { 'zh-CN': '新增 /backend-patterns 作为七种范式的对照入口，把类型化契约、BFF、RSC、事件溯源、CRDT、SDUI 等分散页面串成一条学习路径，每页给出定义、取舍与可运行演示。', en: 'A new /backend-patterns overview compares seven paradigms and links the individual pages into one learning path: typed contracts, BFF, RSC, event sourcing, CRDT and SDUI, each with a definition, trade-offs and a runnable demo.' }, changedAt: '2026-11-19' },
      { route: '/pattern-typed-contract', title: { 'zh-CN': '类型化契约模式页', en: 'Typed contract pattern page' }, desc: { 'zh-CN': '用共享类型在前后端之间建立编译期可校验的接口约定，演示类型漂移如何在构建阶段被拦下，而不是留到运行时。', en: 'Shared types create compile-time-verifiable API contracts between frontend and backend; the demo shows type drift being caught at build time instead of at runtime.' }, changedAt: '2026-11-19' },
      { route: '/pattern-bff', title: { 'zh-CN': 'BFF 模式页', en: 'BFF pattern page' }, desc: { 'zh-CN': 'Backend For Frontend：为不同前端定制聚合接口，一次请求拿齐所需字段，减少请求往返与字段冗余，并说明何时不该再叠一层 BFF。', en: 'Backend For Frontend tailors aggregation endpoints per client so one request returns exactly the needed fields, reducing round trips and payload bloat, with guidance on when another BFF layer is not warranted.' }, changedAt: '2026-11-19' },
      { route: '/pattern-rsc', title: { 'zh-CN': 'RSC 模式页', en: 'RSC pattern page' }, desc: { 'zh-CN': 'React Server Components 的服务端 / 客户端组件边界、数据流与渲染取舍：哪些逻辑留在服务端、哪些必须落到客户端，以及边界画错的代价。', en: 'React Server Components covers the server/client component boundary, data flow and rendering trade-offs: which logic stays on the server, what must run on the client, and the cost of drawing that boundary wrong.' }, changedAt: '2026-11-19' },
      { route: '/pattern-event-sourcing', title: { 'zh-CN': '事件溯源模式页', en: 'Event sourcing pattern page' }, desc: { 'zh-CN': '以不可变事件流作为事实来源，通过重放重建状态并保留审计轨迹，演示快照与重放的基本闭环。', en: 'An immutable event stream becomes the source of truth; replay rebuilds state while preserving an audit trail, demonstrated together with the snapshot and replay loop.' }, changedAt: '2026-11-19' },
      { route: '/pattern-crdt', title: { 'zh-CN': 'CRDT 协同模式页', en: 'CRDT collaboration pattern page' }, desc: { 'zh-CN': '无冲突复制数据类型演示：离线编辑、多端合并与最终一致性，重点看并发修改如何在不互斥的情况下收敛。', en: 'Conflict-free replicated data types demonstrate offline editing, multi-device merging and eventual consistency, showing how concurrent edits converge without locking.' }, changedAt: '2026-11-19' },
      { route: '/pattern-sdui', title: { 'zh-CN': 'SDUI 服务端驱动界面页', en: 'SDUI server-driven UI page' }, desc: { 'zh-CN': '界面结构由服务端下发，客户端按白名单渲染原生组件；与 AG-UI / A2UI 的生成式界面同源，但强调白名单是安全边界。', en: 'The server sends UI structure and the client renders native components from an allowlist, sharing roots with AG-UI and A2UI generative UI while treating the allowlist as a security boundary.' }, changedAt: '2026-11-19' },
    ],
  },
  {
    id: 'r14',
    short: '11/20',
    label: '2026-11-20',
    date: '2026-11-20',
    color: '#0958d9',
    title: { 'zh-CN': 'Microsoft IQ 接入 + 30 屏大屏组件化', en: 'Microsoft IQ Integration + 30-Screen Dashboard Componentization' },
    commit: 'd5e6191 + ed9c58c + 0b3438a',
    changes: [
      { route: '/msiq', title: { 'zh-CN': 'Microsoft IQ 接入演示页', en: 'Microsoft IQ integration demo page' }, desc: { 'zh-CN': '微软企业上下文智能层接入演示，与前三个 Agent 框架同构：引入 / 使用技术 / 文档 / 知识点 / 注意点·常见问题 / 部署方式六模块 + 底部 SSE 调试区。讲清 Work IQ / Fabric IQ / Foundry IQ / Web IQ 四层、agentic retrieval、Entra Agent ID 与事件机制，并说明它与「Agent 框架」的本质差异。前后端物理分离，前端只走 /api/msiq/* 接口。', en: 'Microsoft enterprise context layer integration demo, structured like the three Agent framework pages: six modules (intro / tech / docs / knowledge / FAQ / deploy) plus a bottom SSE debug panel. Covers the four layers Work / Fabric / Foundry / Web IQ, agentic retrieval, Entra Agent ID and event mechanisms, and clarifies how it differs from an "Agent framework". Frontend-backend physically separated, HTTP/SSE only via /api/msiq/*.' }, changedAt: '2026-11-20' },
      { route: '__infra__', title: { 'zh-CN': 'MSIQ mock 端点 + 路由/菜单/meta 接线', en: 'MSIQ mock endpoint + route / menu / meta wiring' }, desc: { 'zh-CN': 'agentscope-backend 复用 register_agent_routes 注册 /api/msiq 的 catalog / session / run（SSE）mock 接口；vite.config.js 新增代理到 :8000；App.jsx 完成 lazy 四步、Layout.jsx「Agent 框架」加菜单、pageMeta.js 登记 head 元数据。', en: 'agentscope-backend reuses register_agent_routes for /api/msiq catalog / session / run (SSE) mock endpoints; vite.config.js proxies to :8000; App.jsx completes the four-step lazy registration, Layout.jsx adds the menu item under "Agent frameworks", and pageMeta.js registers head metadata.' }, changedAt: '2026-11-20' },
      { route: '__infra__', title: { 'zh-CN': '四个 Agent 页定位差异模块统一重构', en: 'Unified positioning-difference module across four Agent pages' }, desc: { 'zh-CN': '把 AgentScope / HaenessAgent / ReActAgent / Microsoft IQ 四页各自私有的「定位差异」「知识点对比」表抽成单一真源 src/components/FrameworkCompare/data.js：固定列顺序、统一维度与措辞，新增定位卡 + 当前页列高亮（其余列淡化）。四个页面只传 current/variant。其余 6 张表格（4 张技术栈表 + MSIQ 两张四层 IQ 表）统一改由 InfoCards 渲染成实体卡片网格，内容不动、展示更清晰；两类组件共用 RichSections 渲染器。守卫 tests/unit/framework-compare.test.mjs 钉死四页不得再内联私有差异表或 markdown 表格。', en: 'The four Agent pages previously maintained separate positioning and capability tables with mismatched columns and wording. They now share one source of truth in src/components/FrameworkCompare/data.js: fixed column order, unified dimensions, identity cards and a highlighted current column. The remaining six tables (four tech-stack tables plus two four-layer IQ tables) now render as entity card grids via InfoCards with unchanged data. Both go through the shared RichSections renderer; tests/unit/framework-compare.test.mjs forbids private comparison tables and markdown tables.' }, changedAt: '2026-11-20' },
      { route: '/data-viz-gallery', title: { 'zh-CN': '30 屏大屏组件化与展厅', en: '30 dashboards componentized into the gallery' }, desc: { 'zh-CN': '把 01~30 大屏从静态页面改写为 React 组件：src/bigscreen/gallery/components/Screen01~30 + ScreenShell / ScreenView + screenRegistry 统一注册，galleryData.js 以 id / title / tag / status 作为展厅元数据真源。原 public/data-viz-gallery 下 487 个静态文件（jQuery、echarts.min.js、字体、样式）整体移除，不再由静态目录承载大屏。', en: 'Dashboards 01 to 30 were rewritten as React components: Screen01~30 plus ScreenShell, ScreenView and screenRegistry under src/bigscreen/gallery, with galleryData.js as the metadata source. The 487 static files formerly in public/data-viz-gallery (jQuery, echarts.min.js, fonts, styles) were removed.' }, changedAt: '2026-11-20' },
      { route: '/data-viz-editor', title: { 'zh-CN': '大屏可视化编辑器组件', en: 'Dashboard visual editor components' }, desc: { 'zh-CN': '新增 src/bigscreen/editor/：Canvas / CanvasItem 画布与选中态、ComponentLibrary 组件库、PropertyPanel 属性面板、Toolbar 工具栏，编辑态与展厅组件共用同一套大屏组件，避免编辑器与预览两套实现。', en: 'Added src/bigscreen/editor/ with Canvas and CanvasItem for selection, ComponentLibrary, PropertyPanel and Toolbar. The editor reuses the gallery screen components so editing and preview do not diverge.' }, changedAt: '2026-11-20' },
      { route: '/data-viz-preview', title: { 'zh-CN': '大屏全屏预览与布局修复', en: 'Fullscreen dashboard preview and layout fixes' }, desc: { 'zh-CN': '预览页改为全屏展示并修正容器高度：详情页只显示左上角一小块、展厅卡片高度不齐等问题逐项修复；组件化后的大屏在展厅卡片与独立预览页两种尺寸下都能完整显示。', en: 'The preview page now renders fullscreen with corrected container heights, fixing the detail page that showed only a small top-left patch and uneven gallery card heights. Componentized screens display fully both in gallery cards and in the standalone preview.' }, changedAt: '2026-11-20' },
      { route: '__infra__', title: { 'zh-CN': '大屏展厅元数据真源与守卫', en: 'Dashboard gallery metadata source and guards' }, desc: { 'zh-CN': 'galleryData.js 统一记录 30 屏的 title / tag / source / status（done 表示已组件化，legacy 表示待续），新增 tests/unit/bigscreen.test.mjs 钉死展厅元数据与组件注册一致，防止组件化进度与列表脱节。', en: 'galleryData.js records title, tag, source and status for all 30 screens (done means componentized, legacy means pending). The new tests/unit/bigscreen.test.mjs pins metadata against component registration so progress cannot drift from the list.' }, changedAt: '2026-11-20' },
    ],
  },
  {
    id: 'r15',
    short: '11/23',
    label: '2026-11-23',
    date: '2026-11-23',
    color: '#5b8c00',
    title: { 'zh-CN': 'AI 知识点体系丰满（培训幻灯片归档）', en: 'AI Knowledge Enrichment (Training Slides Archived)' },
    commit: '5d6388e',
    changes: [
      { route: '/msiq', title: { 'zh-CN': 'MSIQ 知识点按培训幻灯片丰满', en: 'MSIQ knowledge enriched with training slides' }, desc: { 'zh-CN': '结合五页内部培训幻灯片，把 Microsoft IQ 知识点模块从 4 节扩到 13 节：新增 Fabric IQ 三层结构（Ontology + Power BI 语义模型 + OneLake）、整体架构分层协作图（统一数据 → 商业智能 → 运营智能 → Agent 层 → 交互层）、Data Agent 自然语言问数五步流程与边界（只查询不执行业务动作、权限沿用用户自身）、度量值 / 属性 / 关系三者区别（含 APM 示例与举例口径）、自建 APM Agent 架构与 Microsoft 分层对照（Agent 编排 / 知识 / 检索 / 存储 / 本体 / 权限）。', en: 'Based on five internal training slides, the Microsoft IQ knowledge module grows from 4 to 13 sections: Fabric IQ three-layer structure (Ontology + Power BI semantic model + OneLake), the layered architecture diagram (OneLake → semantic model → Ontology → Agent layer → interaction layer), the Data Agent five-step NL-to-query flow with its boundary (query-only, user-permission execution), the Measure / Property / Relationship distinction with APM examples, and a layer-by-layer mapping between the in-house APM Agent stack and Microsoft equivalents.' }, changedAt: '2026-11-23' },
      { route: '/agent-scope', title: { 'zh-CN': 'AgentScope 知识点增补：编排模式与完整链路', en: 'AgentScope knowledge: orchestration patterns and full pipeline' }, desc: { 'zh-CN': '知识点模块新增「多智能体编排的三种常用模式」卡片（顺序流水线 / 消息广播 MsgHub / 显式工作流，含适合场景与关键点）和「一次提问的完整链路」五步步骤流（前端发起 → Service 层 → ReAct 循环 → SSE 回传 → 前端增量渲染），与页面其它模块同一套卡片化展现规则。', en: 'The knowledge module adds an orchestration-patterns card grid (Pipeline / MsgHub / explicit workflow with use cases and caveats) and a five-step request-pipeline flow (frontend call → Service layer → ReAct loop → SSE stream → incremental rendering), following the same card-based presentation rules as the rest of the page.' }, changedAt: '2026-11-23' },
      { route: '/haeness-agent', title: { 'zh-CN': 'HaenessAgent 知识点增补：构件卡片与审批流程', en: 'HaenessAgent knowledge: building blocks and approval flow' }, desc: { 'zh-CN': '知识点模块新增「轻量编排的四个构件」卡片（Tool Registry / Workflow DAG / HITL 挂钩 / Session Thread，各带使用要点）和「一次带人工审批的执行流程」五步步骤流（发起 → 执行 → 挂起 → 恢复 → 交付），强调有外部后果的动作必须挂在 HITL 之后。', en: 'The knowledge module adds a four-building-block card grid (Tool Registry / Workflow DAG / HITL hook / Session Thread, each with usage notes) and a five-step approval flow (start → execute → suspend → resume → deliver), stressing that any action with external side effects must sit behind HITL approval.' }, changedAt: '2026-11-23' },
      { route: '/react-agent', title: { 'zh-CN': 'ReActAgent 知识点增补：循环节拍与失控对策', en: 'ReActAgent knowledge: loop cadence and failure remedies' }, desc: { 'zh-CN': '知识点模块新增「ReAct 单轮循环的四个节拍」步骤流（Thought → Action → Observation → 收敛判定，附显式终止条件提醒）和「循环失控的三种典型与对策」卡片（死循环 / 观察爆上下文 / 工具报错连锁，各附现象与对策），把常见工程坑直接落到页面。', en: 'The knowledge module adds a four-beat loop cadence flow (Thought → Action → Observation → convergence check with explicit termination reminder) and a failure-remedy card grid (infinite loop / observation overflow / cascading tool errors, each with symptoms and remedies), turning common engineering pitfalls into on-page guidance.' }, changedAt: '2026-11-23' },
      { route: '__infra__', title: { 'zh-CN': '新增 SectionBlocks 区块组件（steps / layers）', en: 'New SectionBlocks component (steps / layers)' }, desc: { 'zh-CN': '与 InfoCards 同族的通用展现组件：type steps 渲染横向编号步骤流（箭头衔接 + 边界提示），type layers 渲染自下而上的架构分层条带（层级标签 + 要点清单），小屏自动改纵向。RichSections 渲染器接入两种新区块类型，四个 Demo 页零改动即可使用；framework-compare 守卫同步钉死卡片计数与渲染器接线。', en: 'A presentation-only component family member alongside InfoCards: type steps renders a horizontal numbered step flow (arrow-linked, with boundary note), type layers renders bottom-up architecture bands (layer tags + bullet points), collapsing to vertical on small screens. RichSections wires both new section types so the four demo pages need no extra code; the framework-compare guard pins card counts and renderer wiring.' },         changedAt: '2026-11-23' },
    ],
  },
  {
    id: 'r16',
    short: '11/24',
    label: '2026-11-24',
    date: '2026-11-24',
    color: '#c41d7f',
    title: { 'zh-CN': '六页官网级详解（定义·原理·注释代码·使用规则）', en: 'Official-Grade Deep Dives Across Six Pages' },
    commit: '5d6388e',
    changes: [
      { route: '__infra__', title: { 'zh-CN': '官网详解单一真源 + 统一渲染组件', en: 'Official-guide single source and shared renderer' }, desc: { 'zh-CN': '新增 src/components/OfficialGuide/（data.js + index.jsx + index.scss），把六套技术按「官方定义+出处 / 设计原理 / API 速查卡 / 带逐行注释代码 / 使用规则 do-don\'t / 常见坑」六段式组织成唯一真源。AguiDemo / A2uiDemo 文档页各加「官网详解」页签；四个 Demo 页把官网详解提升为左侧菜单的独立模块 official（原来藏在「知识点」子区块里看不到），经 RichSections 新 type officialGuide 接入，一处改六页同步。', en: 'Added src/components/OfficialGuide/ (data.js + index.jsx + index.scss): one source of truth for six technologies, each in a six-part format (official definition + source / design rationale / API cards / annotated code / do-don\'t rules / pitfalls). AguiDemo and A2uiDemo each gain an "official guide" tab; the four demo pages surface the guide as a standalone left-menu module (previously buried inside the knowledge section), opting in via a new RichSections type so one edit updates all six pages.' }, changedAt: '2026-11-24' },
      { route: '/msiq', title: { 'zh-CN': 'MSIQ 官网级详解（微软 Learn）', en: 'MSIQ official deep dive (Microsoft Learn)' }, desc: { 'zh-CN': '按微软 Learn 的 Microsoft IQ / Fabric IQ 文档讲清四层定位、IQ workload 六个 item（本体 / 语义模型 / Graph / Data agent / Operations agent / Planning）、本体与语义模型互补、GA 伞形口径，并给本体定义 + 数据绑定 + Data Agent 问数的逐行注释 JSON 与 do/don’t 规则。', en: 'Per Microsoft Learn Microsoft IQ / Fabric IQ docs: four layers, six IQ workload items (ontology / semantic model / Graph / Data agent / Operations agent / Planning), ontology and semantic-model complementarity, umbrella GA caveat, plus annotated JSON for ontology definition, data binding and Data Agent querying with do/don’t rules.' }, changedAt: '2026-11-24' },
      { route: '/agent-scope', title: { 'zh-CN': 'AgentScope 官网级详解（Key Concepts / Tool）', en: 'AgentScope official deep dive (Key Concepts / Tool)' }, desc: { 'zh-CN': '按官方文档讲清状态/消息/工具/Agent/Formatter 五概念、ReAct 两阶段、Toolkit 九 API（注册、schema 导出、执行、动态扩展、工具组、元工具）与逐行注释代码，重点给出密钥用 preset_kwargs 隐藏、工具组按需激活、reset_equipped_tools 是全量设置的规则。', en: 'Per official docs: five concepts (state/message/tool/agent/formatter), ReAct two phases, nine Toolkit APIs (register, schema export, execution, dynamic extension, tool groups, meta-tool) with annotated code; rules for hiding keys via preset_kwargs, activating tool groups on demand and reset_equipped_tools being absolute-state.' }, changedAt: '2026-11-24' },
      { route: '/react-agent', title: { 'zh-CN': 'ReActAgent 官网论文级详解（ICLR 2023）', en: 'ReActAgent paper deep dive (ICLR 2023)' }, desc: { 'zh-CN': '按 ReAct 论文（arXiv:2210.03629）讲清推理与行动交错协同、HotpotQA/FEVER 缓解幻觉与错误传播、ALFWorld/WebShop 高 34%/10% 绝对成功率；给 ReAct 提示模板 + 单步循环逐行注释代码、三重终止规则与 THINKING_* 弃用坑。', en: 'Per the ReAct paper (arXiv:2210.03629): interleaved reasoning and acting, reduced hallucination/error propagation on HotpotQA/FEVER, +34%/+10% absolute success on ALFWorld/WebShop; annotated prompt template plus single-step loop, triple termination rules and the THINKING_* deprecation pitfall.' }, changedAt: '2026-11-24' },
      { route: '/haeness-agent', title: { 'zh-CN': 'HaenessAgent 官网详解（如实标注无公开官网）', en: 'HaenessAgent deep dive (honestly marked: no public site)' }, desc: { 'zh-CN': '无公开官网，如实标注 url 为空、不编造官方链接；按 Harness 工程范式讲 Agent=Model+Harness、Prompt→Context→Harness 三次迁移、ETCLOVG 七层、插件式容器 + HITL 挂起逐行注释代码、trace-native 评估与成本/效果/时延三角坑。', en: 'No public site: url left empty and no official link fabricated. Explained via the Harness engineering paradigm: Agent=Model+Harness, three shifts (Prompt to Context to Harness), ETCLOVG seven layers, annotated plugin-container plus HITL-suspend code, trace-native evaluation and the cost/effect/latency triangle pitfall.' }, changedAt: '2026-11-24' },
      { route: '/ag-ui', title: { 'zh-CN': 'AG-UI 官网事件协议详解（独立模块）', en: 'AG-UI official event protocol deep dive (standalone module)' }, desc: { 'zh-CN': '官网详解从文档页签提升为页面第一屏的置顶独立卡片模块（标题 hero 之后、控制台之前），与 A2UI 保持一致，不用点开页签即可见。按 docs.ag-ui.com 讲清三大协议分工（AG-UI/MCP/A2A）、wire name 大写下划线规则、七组事件前端动作、三类事件流模式、SSE+前端按 ID 归并逐行注释代码、do/don\'t 与 THINKING_*→REASONING_* 弃用坑。', en: 'The official guide is promoted from a docs tab to a pinned standalone card in the first viewport (after the title hero, above the console), consistent with A2UI. Per docs.ag-ui.com it covers the three-protocol split (AG-UI/MCP/A2A), uppercase-underscore wire names, front-end actions for seven event groups, three event-stream patterns, annotated SSE + ID-based merging code, do/don\'t rules and the THINKING_* to REASONING_* deprecation pitfall.' }, changedAt: '2026-11-24' },
      { route: '/a2ui', title: { 'zh-CN': 'A2UI 官网生成式 UI 详解（置顶独立模块）', en: 'A2UI official generative UI deep dive (pinned standalone module)' }, desc: { 'zh-CN': '官网详解从文档页签提升为页面第一屏的置顶独立卡片模块（标题 hero 之后、控制台之前），与 AGUI 保持一致。按 a2ui.org 讲清完整流水线（catalog→skill→模型→compiler 校验→wire 消息→renderer→action）、六类消息/概念、Express DSL 与 @path 数据绑定逐行注释示例、与 AG-UI 的互补关系、组件白名单安全规则与 v0.8/v1.0 版本坑。', en: 'The official guide is promoted from a docs tab to a pinned standalone card in the first viewport (after the title hero, above the console), consistent with AGUI. Per a2ui.org it covers the full pipeline (catalog to skill to model to compiler validation to wire messages to renderer to action), six message/concept types, an annotated Express DSL and @path data-binding example, its complementary relation to AG-UI, component allowlist security rules and the v0.8/v1.0 version pitfall.' }, changedAt: '2026-11-24' },
      { route: '/ag-ui', title: { 'zh-CN': 'AG-UI 知识库 Agent 业务演示', en: 'AG-UI knowledge-base Agent demo' }, desc: { 'zh-CN': '在 AG-UI 案例对话页加入公司业务场景「知识库 Agent」：后端下发检索制度、核对版本、给引用产物的完整事件脚本，前端只回放并把示例问句送进对话栏；事件流展示工具调用、状态补丁与结论，答案里的版本与出处全部来自服务端脚本。', en: 'A pinned company scenario on the AG-UI page: the knowledge-base Agent searches policies, checks the version and emits a citation artifact as a server-authored event script. The frontend only replays events and forwards the sample question into chat; tool calls, state patches and the answer with versioned sources stay on the server.' }, changedAt: '2026-11-24' },
      { route: '/ag-ui', title: { 'zh-CN': 'AG-UI 问数 Agent 业务演示', en: 'AG-UI data-query Agent demo' }, desc: { 'zh-CN': '同一案例对话页再加「问数 Agent」：按渠道聚合、执行查询、给图表与表格双视图，结论文案与 series 共用 datasets.js 的唯一真源；用户点业务卡即可回放协议过程，或在对话栏里用同一句话走真实问答链路。', en: 'The same AG-UI page also adds a data-query Agent: aggregate by channel, run the query and deliver chart plus table views from one dataset source. The sample card either replays the protocol process or sends the exact same question through the conversational chain.' }, changedAt: '2026-11-24' },
      { route: '/a2ui', title: { 'zh-CN': 'A2UI 知识库 Agent 业务演示', en: 'A2UI knowledge-base Agent demo' }, desc: { 'zh-CN': 'A2UI 案例对话页同步加入「知识库 Agent」：Agent 下发生成式界面消息，把结论、引用列表、展开条款拼成一张可操作卡片；复制与展开只回传动作名和上下文，增量消息由服务端决定，组件白名单保持生效。', en: 'The A2UI page gains the matching knowledge-base Agent: generated UI messages assemble a card with the answer, citation list and expandable clause. Copy and expand only send an action name plus context; incremental messages are decided by the server and the component allowlist stays enforced.' }, changedAt: '2026-11-24' },
      { route: '/a2ui', title: { 'zh-CN': 'A2UI 问数 Agent 业务演示', en: 'A2UI data-query Agent demo' }, desc: { 'zh-CN': 'A2UI 案例对话页同步加入「问数 Agent」：DataView 一份数据同时渲染图表和表格，筛选动作只回数据更新不重发组件树；与 AG-UI 案例对话页的知识库 / 问数两卡形成「2 协议 × 2 业务」完整对照，官网详解仍置顶不变。', en: 'The A2UI page also adds a data-query Agent: one DataView spec renders both chart and table, and filter actions only send data updates without resending the component tree. Together with AG-UI this forms a full two-protocol by two-business matrix while the official guides stay pinned at the top.' }, changedAt: '2026-11-24' },
      { route: '__infra__', title: { 'zh-CN': '协议页拆分为「知识流程页 + 案例对话页」', en: 'Protocol pages split into knowledge/flow and case/chat pages' }, desc: { 'zh-CN': 'AG-UI / A2UI 原页只保留官网详解、协议文档与流程回放；对话面板（ChatPanel）物理迁到新页目录，业务场景卡、实战案例库与 A2UI 原语图谱也一并独立。案例卡上的「回放协议过程」带 ?case=<id> 跳回原页载入对应脚本，两条入口都不丢；新增两条路由、菜单入口与 meta，未新增任何 i18n 键。', en: 'The original AG-UI / A2UI pages now keep only official guides, protocol docs and flow replay. Chat panels move physically into new page folders along with business scenario cards, work-case galleries and the A2UI primitive gallery. Each case card replays its script back on the flow page via ?case=<id>, so both entry points survive; two routes, menu items and meta entries are added with no new i18n keys.' }, changedAt: '2026-11-24' },
      { route: '/ag-ui-cases', title: { 'zh-CN': 'AG-UI 案例对话页独立上线', en: 'AG-UI case & chat page goes standalone' }, desc: { 'zh-CN': '新知识流程页 /ag-ui-cases 承接知识库 Agent、问数 Agent、10 个实战案例与输入式问答；四类问句 chips（精准 / 案例 / 随便问 / 基础应答）全部由目录接口下发，前端零业务数据。对话里的人工确认、工具卡与产物渲染与协议页共用同一套归约器。', en: 'The new /ag-ui-cases page hosts the knowledge-base and data-query agents, ten work cases and input-driven chat. All four question chip groups come from the catalog API, so the frontend carries no business data; HITL, tool cards and artifacts reuse the same reducers as the flow page.' }, changedAt: '2026-11-24' },
      { route: '/a2ui-cases', title: { 'zh-CN': 'A2UI 案例对话页独立上线', en: 'A2UI case & chat page goes standalone' }, desc: { 'zh-CN': '新知识流程页 /a2ui-cases 承接知识库 Agent、问数 Agent、实战案例、20 种原语图谱与对话式生成；按钮动作仍只回传「动作名 + 上下文」，surfaceId 由服务端分配，增量消息由服务端决定。原语图谱是零件教学脚本，不进对话误触精准意图。', en: 'The new /a2ui-cases page hosts the knowledge-base and data-query agents, work cases, twenty primitives and generative chat. Button actions still send only name plus context; surface ids are server-assigned and incremental messages are server-authored. Primitive scripts stay out of chat to avoid false intent matches.' }, changedAt: '2026-11-24' },
    ],
  },
  {
    id: 'r17',
    short: '12/3',
    label: '2026-12-03',
    date: '2026-12-03',
    color: '#b37feb',
    title: { 'zh-CN': '存量整合 · Vue 协议页 · 彩色图标 · Galaxy 专题', en: 'Legacy Integration, Vue Protocol Pages, Color Icons & Galaxy Topic' },
    commit: '5d6388e',
    changes: [
      {
        route: '/legacy/intro',
        title: { 'zh-CN': '63 个存量项目整合上线', en: '63 legacy projects integrated' },
        desc: { 'zh-CN': '把工作区里 63 个项目（React 47 / Vue 16）收敛到 /legacy/intro 一页，侧栏只保留 5 个顶层工作台入口，项目明细改由页内 tabbar 切换；React 主站展示层只取 React 47 项目的真源，Vue 子应用使用全量清单，两侧互不串味。', en: 'Sixty-three legacy projects (47 React and 16 Vue) are consolidated into /legacy/intro. The sidebar keeps only five top-level hub entries and project details switch via an in-page tabbar. The React host reads a React-only source while the Vue sub-app uses the full manifest.' },
        changedAt: '2026-12-03',
      },
      {
        route: '/legacy/modules',
        title: { 'zh-CN': '1703 模块索引与 659 归并域', en: '1703-module index and 659 merged domains' },
        desc: { 'zh-CN': 'LEGACY_MODULE_TOTAL 钉死 1703 个模块，按项目 / 业务域 / 页面形态三层索引；同源业务域用 scripts/legacy-domain-families.mjs 的 15 个家族归并（React 域 700→659），?domain= 同时认别名与源码目录末段，避免同一功能散落在几十个域里。', en: 'LEGACY_MODULE_TOTAL pins 1703 modules, indexed by project, domain and page pattern. Fifteen domain families from scripts/legacy-domain-families.mjs merge React domains from 700 to 659, and ?domain= resolves aliases and source directory names.' },
        changedAt: '2026-12-03',
      },
      {
        route: '/legacy/features',
        title: { 'zh-CN': '跨项目功能反向索引', en: 'Cross-project feature reverse index' },
        desc: { 'zh-CN': '新增 /legacy/features：aggregateFeatures() 按功能把分散在多个项目里的实现聚合到一处，点击可跳回对应项目与模块；功能相同的实现不再往逐域页面里补假内容，避免重复罗列。', en: 'The new /legacy/features page uses aggregateFeatures() to group implementations of the same feature across projects, with links back to each project and module. Shared functionality lives in one place instead of being duplicated across domain pages.' },
        changedAt: '2026-12-03',
      },
      {
        route: '/legacy/methods',
        title: { 'zh-CN': '13 维源码档案与空数据兜底', en: '13-dimension source profiles and honest fallbacks' },
        desc: { 'zh-CN': 'extractProfile() 覆盖 JS / TS / Vue / Python / Java / PHP / HTML / Markdown 共 13 维档案，空 snippet 如实标注 missing / no-source / empty-file；无真实数据的域统一走 DomainFacts 兜底（Home / Detail / Form / Cart / Order / Account / Dashboard / Doc / Config），不再编造示例指标与假动作。', en: 'extractProfile() builds 13-dimension profiles across JS, TS, Vue, Python, Java, PHP, HTML and Markdown, labeling empty snippets as missing, no-source or empty-file. Domains without real data use DomainFacts fallbacks instead of invented metrics or actions.' },
        changedAt: '2026-12-03',
      },
      {
        route: '__infra__',
        title: { 'zh-CN': 'Vue 子应用 qiankun 双布局与 16 项目迁移', en: 'Vue sub-app qiankun dual layout and 16-project migration' },
        desc: { 'zh-CN': 'micro-apps/vue-app 按 __POWERED_BY_QIANKUN__ 切换两套布局：内嵌时沿用宿主顶栏分组导航（可收起、点击弹出），独立打开时走标准后台侧栏布局（el-menu + el-sub-menu 可展开分组 + 底部折叠按钮）。16 个存量项目落到 micro-apps/vue-app/src/pages/legacy/，与 React 侧共用同一套项目 / 模块 / 档案真源。', en: 'micro-apps/vue-app switches layouts by __POWERED_BY_QIANKUN__: the embedded mode keeps the host top-bar navigation while standalone mode uses a standard sidebar (el-menu with expandable el-sub-menu groups and a collapse button). Sixteen projects land in micro-apps/vue-app/src/pages/legacy/ and share sources with the React side.' },
        changedAt: '2026-12-03',
      },
      {
        route: '__infra__',
        title: { 'zh-CN': 'Vue 侧 AG-UI / A2UI 六页协议实现', en: 'Six Vue AG-UI / A2UI protocol pages' },
        desc: { 'zh-CN': 'Vue 子应用补齐 AguiDemo / AguiDocs / AguiCases / A2uiDemo / A2uiDocs / A2uiCases 六页：协议事件与消息脚本、回放台、ChatPanel、DataView 白名单渲染与 workCases 案例数据分别与 React 侧同构；流程页与案例对话页分工一致，对话只在案例页发生，页面零业务数字。', en: 'The Vue sub-app gains six pages: AguiDemo, AguiDocs, AguiCases, A2uiDemo, A2uiDocs and A2uiCases. Event scripts, playback consoles, chat panels, allowlisted DataView rendering and work-case data mirror the React side. Flow pages and case/chat pages keep the same split and chat lives only on case pages.' },
        changedAt: '2026-12-03',
      },
      {
        route: '__infra__',
        title: { 'zh-CN': '彩色图标离线化与跨端一致', en: 'Offline color icons consistent across apps' },
        desc: { 'zh-CN': '侧栏与页头图标统一改用本地 ColorIcon，禁用外网 iconfont CDN；scripts/color-icons-gen.mjs 从 antd icons-svg 离线提取 87 个图标与语义双色配色，React 与 Vue 两份数据字节一致，渐变 id 按实例派生避免多实例串色。', en: 'Sidebar and page-header icons now use a local ColorIcon instead of an external iconfont CDN. scripts/color-icons-gen.mjs extracts 87 icons and semantic two-tone palettes offline from antd icons-svg; React and Vue copies are byte-identical and gradient ids are per-instance.' },
        changedAt: '2026-12-03',
      },
      {
        route: '__infra__',
        title: { 'zh-CN': '31 个新单测钉住整合口径', en: '31 new unit tests pin the integration contract' },
        desc: { 'zh-CN': '新增 legacy 项目 / 模块 / 页面内容 / tabbar / 表格 children / UI 适配、Vue 页面与 tabbar、nav-locate、page-nav-scroll、bigscreen、galaxy、agent 业务演示等 31 个单测文件，把 47 项目覆盖、双布局、双层 sticky、滚动链与不编造内容等约定写成可执行守卫。', en: 'Thirty-one new unit-test files cover legacy projects, modules, page content, tabbars, table children, UI adaptation, Vue pages and tabbars, navigation locating, page-nav scrolling, bigscreen, galaxy and agent business demos, turning project coverage, dual layout, sticky tiers and no-fabricated-content rules into executable guards.' },
        changedAt: '2026-12-03',
      },
      {
        route: '/galaxy',
        title: { 'zh-CN': 'Galaxy 使用指南', en: 'Galaxy Usage Guide' },
        desc: { 'zh-CN': '按 clone @ adbd2ad 的真实统计讲清仓库定位：3802 份 HTML / 11 分类；上手四步、iframe / Shadow DOM / 类名前缀三种样式隔离写法、11 类统计表与 6 条可逐行对照原文件的踩坑清单。', en: 'Based on a real clone at adbd2ad: 3802 HTML files across 11 categories, with a four-step onboarding, three style-isolation options (iframe, Shadow DOM, class prefix), a category stats table and six pitfalls each traceable to the original file.' },
        changedAt: '2026-12-03',
      },
      {
        route: '/galaxy-demo',
        title: { 'zh-CN': 'Galaxy 组件展厅', en: 'Galaxy Component Showcase' },
        desc: { 'zh-CN': '12 个从仓库原样复制的组件覆盖全部 11 类，用 iframe srcdoc 隔离渲染（hover、勾选、CSS 动画可真实交互）；支持分类筛选、搜索、源码展开与复制、作者原页与固定 commit 的仓库文件链接、一键重播动画。', en: 'Twelve components copied verbatim from the repository cover all 11 categories and render in isolated iframe srcdoc documents, keeping hover, checkbox and CSS animations interactive. Includes category filters, search, source view and copy, author and pinned-commit file links, plus a one-click animation replay.' },
        changedAt: '2026-12-03',
      },
    ],
  },
  {
    id: 'r19',
    short: '12/4',
    label: '2026-12-04',
    date: '2026-12-04',
    color: '#fa541c',
    title: { 'zh-CN': '聊天体验升级移植 · 页面文档补全 · 存量缺陷修复', en: 'Chat UX Port, Page Docs Refresh & Legacy Fixes' },
    commit: '872fbe8',
    changes: [
      {
        route: '/chatbot',
        title: { 'zh-CN': '推荐问三池轮换 + 换一批', en: 'Three-pool suggestion rotation with refresh' },
        desc: { 'zh-CN': '首屏推荐问按查数 / 操作 / 知识三类组织，每批三类各取一条，三池各自独立轮换、按 id 去重，走完一轮才重开；「换一批」带着已展示累积继续抽，不会原地打转。ChatBot 新增 recommendPools prop，演示页改用 DEMO_POOLS 三池数据。', en: 'Welcome suggestions are grouped into query, action and knowledge pools. Each batch takes one from every pool, each pool rotates independently and dedupes by id, restarting only after a full round; refresh keeps the accumulated state so it never repeats in place. ChatBot gains a recommendPools prop and the demo page now feeds three demo pools.' },
        changedAt: '2026-12-04',
      },
      {
        route: '/chatbot',
        title: { 'zh-CN': '思考步骤 ✓ / ✗ 状态标记', en: 'Thinking-step done and fail marks' },
        desc: { 'zh-CN': 'ThinkingStrip 的步骤流支持 state（done / fail / run）：完成行尾标 ✓、失败标 ✗、进行中标 …，全部落定且无失败时折叠头也加 ✓；state 缺省视为完成，旧数据零改动。', en: 'ThinkingStrip steps accept a state field (done, fail or run): finished rows get a check mark, failed rows a cross, running rows an ellipsis, and the collapsed header gets a check when every step is done without failures. Missing state defaults to done, so existing data needs no change.' },
        changedAt: '2026-12-04',
      },
      {
        route: '/chatbot',
        title: { 'zh-CN': 'Markdown 组件映射稳定引用', en: 'Stable Markdown component mapping' },
        desc: { 'zh-CN': 'AnswerWidget 把 img / table / a 的渲染函数提到模块级并固定引用，流式打字时图片与表格子树只做 props 级更新，不再整体卸载重挂；宽表补横向滚动容器，图片补圆角与懒加载。', en: 'AnswerWidget moves the img, table and link renderers to module scope with stable references. During streaming, image and table subtrees now receive prop-level updates instead of being unmounted and remounted; wide tables get a horizontal scroll container and images get rounded corners with lazy loading.' },
        changedAt: '2026-12-04',
      },
      {
        route: '/chatbot',
        title: { 'zh-CN': '滚动吸底 + 高度差值补偿', en: 'Sticky-bottom scrolling with height compensation' },
        desc: { 'zh-CN': 'useAutoScroll 新增 ResizeObserver：容器高度变化（移动端软键盘 / 窗口调整）且仍处于吸底状态时，按高度差平移 scrollTop，键盘收起不跳底。AG-UI / A2UI 案例面板同时改用该 hook，A2UI 面板因此首次拥有自动跟随。', en: 'useAutoScroll gains a ResizeObserver: when the container height changes (mobile keyboard or window resize) and the view is still stuck to the bottom, scrollTop shifts by the height delta so the anchor does not jump when the keyboard closes. Both case chat panels now use the hook, giving the A2UI panel automatic follow for the first time.' },
        changedAt: '2026-12-04',
      },
      {
        route: '/chatbot',
        title: { 'zh-CN': '点踩展开原因选项', en: 'Dislike reasons with feedback reporting' },
        desc: { 'zh-CN': '点踩后展开「内容不准确 / 没解决我的问题 / 回答不完整 / 其它」选项条，所选 key 作为 comments 随赞踩一并上报；再点踩取消，选项条只在已踩且展开时出现，不打断主流程。', en: 'Disliking a message opens reason chips (inaccurate, unresolved, incomplete, other) and the selected key is reported as comments together with the rating. Clicking dislike again cancels; the chips only appear while the message is disliked and expanded, so the main flow is not interrupted.' },
        changedAt: '2026-12-04',
      },
      {
        route: '/agent',
        title: { 'zh-CN': '跳页标记与重挂上下文恢复', en: 'Jump marker and remount context restore' },
        desc: { 'zh-CN': '新增 sessionPersistence：sessionStorage 落盘 history / mode / inputValue，跳走再回来原样恢复；navigate 动作只记一次标记、回到本页即消费并提示「上下文已恢复」，用户自己进入不会误弹。切换模式与清空历史会同步清理会话。', en: 'A new sessionPersistence module stores history, mode and input value in sessionStorage so leaving and returning restores the console exactly. A navigate action sets a one-shot marker that is consumed on return with a context-restored notice, while a normal visit stays silent. Switching mode or clearing history clears the stored session.' },
        changedAt: '2026-12-04',
      },
      {
        route: '/ag-ui',
        title: { 'zh-CN': '文档区新增「体验升级」页签', en: 'New upgrade tab in the docs area' },
        desc: { 'zh-CN': 'AG-UI 文档页签组末尾追加「体验升级」，用与 A2UI 共用的 UpgradeTab 讲清六项聊天能力的真实动机与本仓库落点；页签排在操作型文档之后，不打断原有协议阅读顺序。', en: 'The AG-UI docs tab group gains an upgrade tab at the end. A shared UpgradeTab explains why each of the six chat capabilities exists and where it lands in this repository, placed after the operational docs so the protocol reading order stays intact.' },
        changedAt: '2026-12-04',
      },
      {
        route: '/a2ui',
        title: { 'zh-CN': '文档区新增「体验升级」页签', en: 'New upgrade tab in the docs area' },
        desc: { 'zh-CN': 'A2UI 文档页签组同步追加「体验升级」，与 AG-UI 共用同一份内容组件，避免两页介绍走样；前三项（三池轮换 / Markdown 稳定映射 / 滚动吸底）已直接接入案例对话面板。', en: 'The A2UI docs tab group adds the same upgrade tab, sharing one content component with AG-UI so the two pages cannot drift. The first three capabilities (pool rotation, stable Markdown mapping and sticky scrolling) are already wired into the case chat panel.' },
        changedAt: '2026-12-04',
      },
      {
        route: '/galaxy-demo',
        title: { 'zh-CN': '展厅分类计数改为模块级查表', en: 'Gallery category counts become a module lookup' },
        desc: { 'zh-CN': '11 个分类的展品数从「每次渲染都 filter 一遍展品表」改为模块级 CATEGORY_COUNTS 查表，筛选与搜索输入时不再重复扫描 12 份展品数据。', en: 'Category exhibit counts move from filtering the exhibit list on every render to a module-level CATEGORY_COUNTS lookup, so typing in search or switching categories no longer rescans all twelve exhibits.' },
        changedAt: '2026-12-04',
      },
      {
        route: '__infra__',
        title: { 'zh-CN': '侧栏手风琴改为只收顶层分组', en: 'Accordion now collapses top-level groups only' },
        desc: { 'zh-CN': 'antd onOpenChange 全量回传展开 key，旧实现取末位会把嵌套子分组的父级一并收掉，导致内层菜单展不开、深层条目定位失败。新 accordionKeys 只保留一个顶层分组，嵌套 key 原样保留；nav-locate 单测同步更新钉桩。', en: 'antd returns every open key, and the old last-key approach also collapsed nested submenu parents, so inner menus could not open and deep entries failed to locate. The new accordionKeys keeps one top-level group while preserving nested keys, with nav-locate tests updated to pin the behavior.' },
        changedAt: '2026-12-04',
      },
      {
        route: '__infra__',
        title: { 'zh-CN': 'Vue 存量工作台数据来源弹窗可关闭', en: 'Vue legacy source dialog can now close' },
        desc: { 'zh-CN': 'Element Plus 一旦提供 beforeClose 就完全接管关闭动作：原先确认分支未调 done()，点「关闭」永远关不掉。补 done() 并区分 confirm / cancel；同时把 eager glob 提到模块顶层、前 30 行预览只切一次，避免每次点击重建包含全部文件内容的字面量对象。', en: 'Once Element Plus receives beforeClose it fully owns closing: the confirm branch never called done(), so the close button did nothing. The fix calls done() and separates confirm from cancel. The eager glob also moves to module scope and the first-30-line preview is sliced once, so each click no longer rebuilds an object holding every file.' },
        changedAt: '2026-12-04',
      },
      {
        route: '/ai-guide',
        title: { 'zh-CN': '聊天能力移植说明接入文档中心', en: 'Chat capability port guide joins the docs hub' },
        desc: { 'zh-CN': 'docs/CHATBOT-FEATURES-REUSE.md 接入 /ai-guide 通用文档组，逐项说明 8 项移植能力、AG-UI / A2UI 适配评估与验证基线；ChatBot 演示页与 Agent 控制台均给出直达链接，功能文档不再只存在仓库目录里。', en: 'docs/CHATBOT-FEATURES-REUSE.md joins the general group of /ai-guide, covering all eight ported capabilities, the AG-UI and A2UI reuse assessment and the verification baseline. Both the ChatBot demo and the Agent console link straight to it, so the feature docs no longer live only in the repository folder.' },
        changedAt: '2026-12-04',
      },
    ],
  },
  {
    id: 'r20',
    short: '12/10',
    label: '2026-12-10',
    date: '2026-12-10',
    color: '#096dd9',
    title: { 'zh-CN': 'AI 工作台与文档整合 · 全项目脱敏与防抓取 · 全站导航展开', en: 'AI Workspace & Docs Consolidation, Project Sanitization & Crawler Guard, Site-wide Nav Expansion' },
    commit: '872fbe8',
    changes: [
      {
        route: '/ai-workspace',
        title: { 'zh-CN': 'AI 工作台接入四类真后端能力', en: 'AI workspace wires four real backend capabilities' },
        desc: { 'zh-CN': '新增 /ai-workspace，知识库、问数、工作流、运行记录分别对接真实接口（含问数参数 question）；client 层封装请求、hooks 层管状态、views 层纯渲染，页面零业务数字。', en: 'Added /ai-workspace with knowledge base, data query, workflow and runtime records wired to real endpoints (including the question parameter). The client layer wraps requests, hooks own state, views only render, and the page holds no business numbers.' },
        changedAt: '2026-12-09',
      },
      {
        route: '/ai-workspace',
        title: { 'zh-CN': '工作台菜单归位与版本筛选兜底', en: 'Workspace menu placement and release filter fallback' },
        desc: { 'zh-CN': '工作台收进「AI Agent 实验场」，紧跟 AG-UI 案例共用 ask 问句闭环；ROUTE_RELEASES 漏登记会被版本筛选抹掉菜单，本批次已正式登记路由，UNDATED_ROUTES 兜底清空。', en: 'The workspace now sits in the AI Agent Lab group next to the AG-UI cases and shares the ask handoff. Missing entries in ROUTE_RELEASES used to erase the menu under release filtering; the route is now formally registered and the UNDATED_ROUTES fallback is empty.' },
        changedAt: '2026-12-09',
      },
      {
        route: '/ai-workspace',
        title: { 'zh-CN': 'Canary token 溯源卡片', en: 'Canary token provenance card' },
        desc: { 'zh-CN': '新增 src/lib/crawlerGuard/canary.js 固定唯一标识，工作台底部可复制并精确搜索外泄痕迹；token 故意公开，只用于事后确认内容是否被抓走，不阻断抓取。', en: 'Added a fixed unique marker in src/lib/crawlerGuard/canary.js with a copyable workspace card and an exact search for leaks. The token is intentionally public: it confirms after the fact whether content was scraped and never blocks crawlers.' },
        changedAt: '2026-12-09',
      },
      {
        route: '/ai-guide',
        title: { 'zh-CN': '工作台与防抓取手册入库', en: 'Workspace and crawler-guard manuals join the docs hub' },
        desc: { 'zh-CN': 'docs/AI-WORKSPACE.md 与 docs/PROJECT-CRAWLER-GUARD.md 注册进 AGENT_DOCS，侧边栏协议文档、工作台页头和 SESSION-CASE 三处互链，文档计数守卫同步到 20。', en: 'docs/AI-WORKSPACE.md and docs/PROJECT-CRAWLER-GUARD.md are registered in AGENT_DOCS with cross-links from the sidebar docs menu, the workspace header and SESSION-CASE; the docs count guard moves to 20.' },
        changedAt: '2026-12-09',
      },
      {
        route: '/ai-guide',
        title: { 'zh-CN': '散落文档整合为 53 份中心', en: 'Scattered documents consolidated into a 53-item hub' },
        desc: { 'zh-CN': '新增「项目文档」分组，收拢 33 份 README、设计说明与测试报告，连同 docs/ 原有 20 份共 53 份；加载 glob 扩到 8 个路径模式，仍按需加载不进首屏包。', en: 'A new project docs group collects 33 READMEs, design notes and test reports, bringing the hub to 53 local documents together with the original 20. The loading glob covers eight path patterns and stays lazy so no body text enters the first-screen bundle.' },
        changedAt: '2026-12-10',
      },
      {
        route: '/chatbot',
        title: { 'zh-CN': '语音中英文与历史收藏', en: 'Bilingual voice input and history favorites' },
        desc: { 'zh-CN': '语音输入支持 zh-CN / en-US 识别并回灌 AG-UI / A2UI；历史支持收藏单个会话、链接可点击、纯新对话不入库，纪要兼容 question 字段且空态可打开。', en: 'Voice input recognizes zh-CN and en-US and feeds both AG-UI and A2UI. History supports favoriting individual sessions, clickable links and excludes untouched conversations; digests accept the question field and open even when empty.' },
        changedAt: '2026-12-09',
      },
      {
        route: '/chatbot',
        title: { 'zh-CN': '工具结果卡片与生产案例画廊', en: 'Tool result cards and production case gallery' },
        desc: { 'zh-CN': '接真后端 59 个工具，结果按成功 / 空 / 超长分别渲染，图片 base64 自动转 data URL；补快捷工具面板与真实可跑的生产案例，不造示例数据。', en: 'All 59 real backend tools are connected with separate rendering for success, empty and oversized results, and image base64 is converted to data URLs. A quick tools panel and genuinely runnable production cases were added without inventing sample data.' },
        changedAt: '2026-12-09',
      },
      {
        route: '/chatbot',
        title: { 'zh-CN': '消息操作、停止生成与会话管理', en: 'Message actions, stop generation and session management' },
        desc: { 'zh-CN': '消息级重试 / 复制 / 反馈、停止生成（1.3s 中断）、重问与再生成，会话置顶 / 导出，场景预设与命令面板（Ctrl/Cmd+Shift+K），形成对外产品的完整交互闭环。', en: 'Message-level retry, copy and feedback, stop generation with a 1.3s interrupt, re-ask and regenerate, pinned and exported sessions, scenario presets and a command palette (Ctrl/Cmd+Shift+K) complete the product interaction loop.' },
        changedAt: '2026-12-09',
      },
      {
        route: '__infra__',
        title: { 'zh-CN': '全项目脱敏与可重跑脚本', en: 'Project-wide sanitization and a repeatable script' },
        desc: { 'zh-CN': '个人身份、本机路径与 sample 缩写统一换成中性占位，保留 sample-* 项目 id 与工程源根路径；新增 scripts/desensitize-project.mjs（幂等、带 dry-run）与三例展示层零残留守卫。', en: 'Personal identities, local paths and the sample abbreviation are replaced with neutral placeholders while project ids and engineering source roots stay intact. Added an idempotent scripts/desensitize-project.mjs with dry-run and three guards for zero display-layer residue.' },
        changedAt: '2026-12-10',
      },
      {
        route: '__infra__',
        title: { 'zh-CN': '爬虫声明与 AI 工具忽略配置', en: 'Crawler directives and AI tool ignore files' },
        desc: { 'zh-CN': '新增 robots.txt 显式拒绝主流 AI 爬虫、Vite 插件注入 X-Robots-Tag 与 meta robots，并补 .cursorignore / .claudeignore / .windsurferignore；右键拦截按要求全撤，点击行为回归原样。', en: 'Added a robots.txt disallowing major AI crawlers, a Vite plugin emitting X-Robots-Tag and meta robots, and three AI tool ignore files. Context-menu blocking was fully removed as requested, restoring all click behavior.' },
        changedAt: '2026-12-10',
      },
      {
        route: '__infra__',
        title: { 'zh-CN': '全站 tabbar 一键展开', en: 'One-click expansion for site-wide tabbars' },
        desc: { 'zh-CN': 'React PageNav 与 Vue legacy-page-nav 同时加展开入口，覆盖文档中心、legacy 工作台、47 个存量详情页与模板页；横滑、滚轮转 scrollLeft、选中滚进视野的契约一行未动。', en: 'React PageNav and the Vue legacy page nav both gain an expansion entry covering the docs hub, legacy workbench, 47 detail pages and template pages. Horizontal drag, wheel-to-scrollLeft and active-into-view contracts are untouched.' },
        changedAt: '2026-12-10',
      },
      {
        route: '__infra__',
        title: { 'zh-CN': '展开面板 portal 修复层叠遮挡', en: 'Portal-based panel fixes stacking overlap' },
        desc: { 'zh-CN': '面板原来留在 Reveal / page-transition 建出的层叠上下文里，被后续正文盖住；改为 portal/teleport 到 body 用 fixed 定位，坐标与 --pg-accent 实时同步，滚动用 document capture 跟随。', en: 'The panel used to stay inside stacking contexts created by Reveal and page-transition so later content covered it. It now portals or teleports to body with fixed positioning, live coordinates and accent color, following scroll via document capture.' },
        changedAt: '2026-12-10',
      },
    ],
  },
  {
    id: 'r21',
    short: '12/17',
    label: '2026-12-17',
    date: '2026-12-17',
    color: '#237804',
    title: { 'zh-CN': '聊天能力工具箱化 · 生产项目文档深解 · 新页面与全量改名脱敏', en: 'Chat Capabilities as a Toolbox, Production Project Deep Dives, New Pages & Full Renaming' },
    commit: 'cd69810',
    changes: [
      {
        route: '/chatbot',
        title: { 'zh-CN': '助手头部「工具箱」收纳全部历史能力', en: 'Toolbox in the assistant header collects every historic capability' },
        desc: { 'zh-CN': '新增 CapabilityToolbox：把 mobile-old 的全部功能按版本收进一个面板，顶部「全部 / v1 / v2 / AI 体系 / 对话增强」筛选带项数徽标，搜索框在当前分组内按标题/说明/来源/落点实时过滤；每条标版本徽标、更新时间与分类标签，点一下把预设问题送进对话。非演示项由助手回一张带来源/落点/引用/用量的说明卡，演示项走原有增强链路。面板 portal 到 body + fixed 定位避开 .cb-root 的 overflow 裁切，关闭态不渲染 DOM。唯一真源 lib/mobileOld/toolbox.js，中文直给不新增 i18n 键。', en: 'A new CapabilityToolbox gathers every mobile-old feature in one panel: a version filter (all / v1 / v2 / AI system / chat enhancements) with count badges, and live search over title, description, source and landing point within the active group. Each item carries a version badge, update time and category tag; clicking it sends a preset question into chat. Non-demo items get a card with source, landing point, citations and usage while demo items keep the existing enhancement path. The panel portals to body with fixed positioning to escape the .cb-root overflow clip and renders nothing when closed. The single source of truth is lib/mobileOld/toolbox.js with direct Chinese copy and no new i18n keys.' },
        changedAt: '2026-12-17',
      },
      {
        route: '/chatbot',
        title: { 'zh-CN': '回答增强层：水印 / 引用 / 工具卡 / 表单 / 视频 / token', en: 'Answer enrichment layer: watermark, citations, tool cards, forms, video and tokens' },
        desc: { 'zh-CN': '新增 AnswerEnrichments，把 mobile-old 六项「答案不只是纯文本」能力接进对话气泡：合规水印淡显（visibility/opacity 切换不重挂子树）、正文 [n] 角标与最多三项来源面板、关注/不关注工具执行卡、可编辑字段且确认回填的表单卡（代填不代交）、视频附件卡、本次 prompt/completion token 用量条。组件全部 React.memo，流式期间正文每帧变化但增强字段只在 stop 帧落地一次，数据缺失时对应块返回 null，普通业务页零影响。', en: 'A new AnswerEnrichments layer brings six mobile-old capabilities into chat bubbles: a faint compliance watermark toggled by visibility and opacity without remounting, inline [n] citation markers with a panel of up to three sources, a tool card for follow or unfollow actions, an editable form card that confirms a fill-in but never submits, a video attachment card and a prompt/completion token meter. Every piece is memoized so the streaming body can change each frame while the enrichment fields land once at the stop frame; missing data returns null so ordinary business pages are unaffected.' },
        changedAt: '2026-12-17',
      },
      {
        route: '/chatbot',
        title: { 'zh-CN': '输入栏 v2 增强：附件池与关注卡文字判定', en: 'Input bar v2 enhancements: attachment pool and text-based follow detection' },
        desc: { 'zh-CN': '新增 InputEnhancements，以受控组件 opt-in 接入：附件面板可选图片或视频（accept image/*,video/*），附件池非空时即便文字为空也允许发送；关注卡支持直接输入「关注 / 不关注」，走与点击按钮同一个 decideFollowByText 判定，避免两条路径结论分叉。不传 inputEnhancements 时 ChatBot 不渲染，其他复用页面零影响；中文直给不新增 i18n 键。', en: 'A new opt-in InputEnhancements component plugs into the input bar as a controlled component: the attachment panel accepts images and videos, and a non-empty pool permits sending even with empty text. Text such as follow or unfollow runs through the same decideFollowByText path as the buttons so the two routes cannot disagree. ChatBot renders nothing without the inputEnhancements prop, leaving other consumers untouched; copy stays in Chinese with no new i18n keys.' },
        changedAt: '2026-12-17',
      },
      {
        route: '/chatbot',
        title: { 'zh-CN': '演示页按能力分区并接入历史更新清单', en: 'Demo page split by capability and wired to the historic update list' },
        desc: { 'zh-CN': 'ChatBot 演示页拆成 AguiDemos / AiAtlas / BusinessDemos / FeatureList / RenderDemos / MobileOldUpdatesPanel 六块，共同复用 common.jsx；历史更新面板读取 lib/mobileOld/updates.js 的 v1 八项与 v2 二十项，共 28 条，按版本、分类与搜索过滤，单测钉死条数与 id/提交号唯一。页面不再把所有示例堆在一个文件里。', en: 'The ChatBot demo splits into six parts — AguiDemos, AiAtlas, BusinessDemos, FeatureList, RenderDemos and MobileOldUpdatesPanel — sharing common.jsx. The historic update panel reads eight v1 and twenty v2 entries from lib/mobileOld/updates.js (28 total), filterable by version, category and search, with tests pinning the count and unique ids and commits. Examples are no longer piled into one file.' },
        changedAt: '2026-12-17',
      },
      {
        route: '/agent',
        title: { 'zh-CN': 'Agent 控制台补齐命令面板、工作流与会话工具', en: 'Agent console gains a command palette, workflows and session tools' },
        desc: { 'zh-CN': 'Agent 页新增 AgentCommandPalette（Ctrl/Cmd+Shift+K）、AgentWorkflows、AgentHistoryToolbar、AgentPlanPreview、AgentResultDetail 与 AgentRemoteChannel 六个组件；lib 层补 commandPalette / historyTools / workflow / workflowPersistence / aguiBridge，把命令、历史置顶导出、工作流编排与持久化、AG-UI 桥接从页面里抽出成单一真源，页面只做编排。', en: 'The Agent page adds six components: a command palette on Ctrl/Cmd+Shift+K, workflows, a history toolbar, a plan preview, a result detail view and a remote channel panel. The lib layer gains commandPalette, historyTools, workflow, workflowPersistence and an aguiBridge, extracting commands, pinned and exported history, workflow orchestration with persistence and the AG-UI bridge into single sources; the page only orchestrates.' },
        changedAt: '2026-12-17',
      },
      {
        route: '/ai-guide',
        title: { 'zh-CN': '文档中心分组重组与侧栏 AI 区定稿', en: 'Docs hub regrouped and sidebar AI area finalized' },
        desc: { 'zh-CN': 'aiGuide.js 的分组顺序定稿为 general / agent / prod-updates / lexiang / project / report，新增「生产项目更新」「项目工程文档」「测试报告」三组；侧栏 AI 区按 12/16 定稿重排：group-aidocs 六个分类深链对应页面一级 tabbar（无裸 /ai-guide 总入口），group-agentlab、group-agentscope、group-ai（标签改中文「智能交互」）依次排布，chatbot 全局唯一。三处单测把深链数钉死为 6，图标下限提到 103。', en: 'The aiGuide.js group order is finalized as general, agent, prod-updates, lexiang, project and report, adding production updates, project engineering docs and test reports as new groups. The sidebar AI area is reordered per the 12/16 decision: group-aidocs holds six category deep links matching the page level tabbar (no bare /ai-guide entry), followed by group-agentlab, group-agentscope and group-ai relabeled in Chinese as smart interaction; chatbot stays globally unique. Three tests pin the deep-link count at six and raise the icon floor to 103.' },
        changedAt: '2026-12-17',
      },
      {
        route: '/ai-guide',
        title: { 'zh-CN': '生产项目完整解析与更新清单深度补充', en: 'Production projects fully analyzed and update lists deepened' },
        desc: { 'zh-CN': '新增四份 PROD 文档：设备资产 BI 前端与大屏看板桌面端的完整解析 + 近期批量更新清单。解析文档基于本机真实仓库逐行取证（GeApm.jsx / axios.js / Login.jsx / app-update-check.js / merge.js / locality.js / AutoLogin 等），在原十章之上补功能清单、关键 function 逐解、底层原理与复用性四章；更新清单各加一条回看引导。顺带用真实代码纠正旧文档 401/403 分流描述：geapm 分支实际跳 /reports/login。全部按去敏口径处理。', en: 'Four PROD documents are added: full analyses and recent update lists for the BI frontend and the desktop dashboard. The analyses are evidence-based, read line by line from local repositories (GeApm.jsx, axios.js, Login.jsx, app-update-check.js, merge.js, locality.js, AutoLogin and more), and extend the original ten chapters with a feature inventory, function-by-function walkthroughs, deep mechanics and reusability. Both update lists link back to the analyses. Real code also corrected an old description of the 401/403 branch: geapm actually redirects to /reports/login. All content follows the sanitization rules.' },
        changedAt: '2026-12-17',
      },
      {
        route: '/ai-guide',
        title: { 'zh-CN': '文档页统一「生成 / 最后升级」时间徽标', en: 'Document pages get unified created and updated time badges' },
        desc: { 'zh-CN': '新增 DocTimeStamp 组件与 lib/pageDocTimes.js，以 git 口径取时间，与正文时间块和 AiGuide 页面三处同源；页面有 actions 时直接塞入，没有时传 standalone 自包 Space，route 未登记则返回 null 不留空白。配套 gen-doc-time-meta / gen-page-doc-times / stamp-doc-time 三个脚本可重跑，配色走 --c-* 主题变量，中文直给不新增 i18n 键。', en: 'A new DocTimeStamp component and lib/pageDocTimes.js take timestamps from git and share one source with the inline time blocks and the AiGuide page. Pages with an actions slot drop the component in; others pass standalone to wrap their own Space, and unregistered routes render nothing. Three repeatable scripts (gen-doc-time-meta, gen-page-doc-times and stamp-doc-time) back the data; colors use theme tokens and copy stays in Chinese without new i18n keys.' },
        changedAt: '2026-12-17',
      },
      {
        route: '/ag-ui',
        title: { 'zh-CN': '协议 1.0 文档、版本契约与 token 用量估算', en: 'Protocol 1.0 docs, version contract and token usage estimates' },
        desc: { 'zh-CN': '新增 docs/AG-UI-A2UI-PROTOCOL-1.0.md 与 shared/protocolVersions.js 固定版本契约；后端 tokenUsage.js 给普通提问补上 token 用量——按服务端真实输入/答复长度估算，以每轮 runId 为盐做确定性扰动，不同轮必变、同一轮重放一致，标 estimated=true 如实提示，HITL 挂起轮保持 null；前端 TokenUsageTag 只渲染不算数。ReleaseTimeline 与 FeatureDemoCard 把版本与能力演示接进页面。', en: 'A new protocol 1.0 document and shared/protocolVersions.js fix the version contract. On the backend, tokenUsage.js gives ordinary questions a token count: it estimates from real server-side input and reply lengths, applies a deterministic perturbation salted with each runId so rounds differ while replays stay stable, marks estimated=true honestly and leaves HITL-suspended rounds null. The frontend TokenUsageTag only renders and never computes. ReleaseTimeline and FeatureDemoCard wire versions and capability demos into the page.' },
        changedAt: '2026-12-17',
      },
      {
        route: '/a2ui',
        title: { 'zh-CN': 'A2UI 组件契约与消息绑定同步', en: 'A2UI component contract and message bindings synced' },
        desc: { 'zh-CN': '新增 shared/a2uiComponent.js 收敛组件白名单契约，frontend/protocol 的 a2uiBindings / a2uiCatalog / a2uiMessages 与 A2uiSurface 渲染器同步更新，MarkdownText 调整富文本渲染；配合协议版本契约，服务端下发的组件树与前端白名单保持一一对应，动作仍只回传「动作名 + 上下文」。', en: 'A new shared/a2uiComponent.js consolidates the component allowlist contract. The frontend a2uiBindings, a2uiCatalog and a2uiMessages modules plus the A2uiSurface renderer are updated together, and MarkdownText adjusts rich-text rendering. With the shared version contract, server-issued component trees map one to one onto the client allowlist while actions still send only a name and context.' },
        changedAt: '2026-12-17',
      },
      {
        route: '/agui-mobile-old',
        title: { 'zh-CN': 'AG-UI 老移动端全链路取证页', en: 'AG-UI legacy mobile full-pipeline evidence page' },
        desc: { 'zh-CN': '新增 /agui-mobile-old 页面与 docs/AGUI-MOBILE-OLD-FULLCHAIN.md，把老移动端从入口到答案的整条链路落成可对照的取证页；lib/mobileOld 抽出 aiAtlas / assistantCaps / text / toolbox / updates 五个模块，把能力图谱、助手能力、文字判定、工具箱与更新清单统一成唯一真源，供 ChatBot 工具箱与演示页共用。', en: 'A new /agui-mobile-old page and docs/AGUI-MOBILE-OLD-FULLCHAIN.md turn the legacy mobile path from entry to answer into a side-by-side evidence page. lib/mobileOld extracts aiAtlas, assistantCaps, text, toolbox and updates as single sources for the capability atlas, assistant features, text detection, toolbox and update list, all shared with the ChatBot toolbox and demo page.' },
        changedAt: '2026-12-17',
      },
      {
        route: '/apm-agent-branches',
        title: { 'zh-CN': 'APM Agent 分支谱系取证页与三份对照文档', en: 'APM Agent branch lineage page and three comparison documents' },
        desc: { 'zh-CN': '新增 /apm-agent-branches 页面与 APM-AGENT-MASTER-BRANCH、APM-AGENT-AGUI-BRANCH、APM-AGENT-BRANCHES-COMPARE 三份文档，分别讲主分支、AG-UI 分支与两者对照；与 aiGuide 的取证页分组对齐，回答「同一套业务为什么会有两条实现路径」。', en: 'A new /apm-agent-branches page arrives with three documents: the master branch, the AG-UI branch and a comparison of the two. They align with the evidence-page group in aiGuide and answer why one business domain ends up with two implementation paths.' },
        changedAt: '2026-12-17',
      },
      {
        route: '/market',
        title: { 'zh-CN': '行情看板新页面', en: 'New market board page' },
        desc: { 'zh-CN': '新增 /market 页面、MarketCharts 图表组件与 src/lib/market 的 config / useMarketData 数据层，配置与取数分离，页面只消费 hook 返回的序列与状态；沿用项目既有的看板同构模式与主题变量，不引入新的图表注册点。', en: 'A new /market page, the MarketCharts component and a src/lib/market data layer with config and a useMarketData hook keep configuration and fetching separate so the page only consumes series and status. It follows the existing board pattern and theme tokens without adding another chart registration point.' },
        changedAt: '2026-12-17',
      },
      {
        route: '/reader',
        title: { 'zh-CN': '阅读器页面与来源管理', en: 'Reader page and source management' },
        desc: { 'zh-CN': '新增 /reader 页面：ReaderCanvas 负责阅读画布，SourceManager 管理内容来源，data 层拆成 api / sources / storage 三个文件，把远端取数、来源清单与本地持久化分开；页面以同构方式接入路由与菜单，不涉及任何新 i18n 键。', en: 'A new /reader page uses ReaderCanvas for the reading surface and SourceManager for source management. Its data layer splits into api, sources and storage so remote fetching, the source list and local persistence stay separate. The page joins routing and menus in the established pattern and adds no i18n keys.' },
        changedAt: '2026-12-17',
      },
      {
        route: '__infra__',
        title: { 'zh-CN': '47 个存量项目批量改名与可回滚脚本', en: '47 legacy projects renamed in bulk with reversible scripts' },
        desc: { 'zh-CN': 'scripts/rename-hcapm.mjs 把项目 id 与数据文件里的旧前缀统一换成中性 sample-*，覆盖 47 个 React 项目、src/data/legacy 下的映射文件、micro-apps 与 packages 副本；restore-hcapm.mjs 可幂等回滚。扫描器链与守卫同步改口径，展示层零敏感字面残留；去敏时保留工程源根路径以便定位代码。', en: 'scripts/rename-hcapm.mjs replaces the old prefix in project ids and data files with a neutral sample-* form across 47 React projects, the src/data/legacy mappings, micro-apps and packages copies; restore-hcapm.mjs rolls back idempotently. The scanner chain and guards follow the new naming with no sensitive literals left in display layers, while the engineering source root is kept so code remains locatable.' },
        changedAt: '2026-12-17',
      },
      {
        route: '__infra__',
        title: { 'zh-CN': '时间轴首屏瘦身：轻量摘要与完整数据分离', en: 'Timeline first paint slimmed by splitting light summary from full data' },
        desc: { 'zh-CN': '新增 releases-summary.js 与 scripts/changelog-summary-gen.mjs：首屏壳层只拿 id/short/label/date/color/title/commit 与每条 change 的 route，正文双语 desc 只在抽屉按需打开时从完整 releases.js 拉取，避免首屏 preload 背负 121KB 数据；摘要是生成物，改 releases.js 后重跑生成脚本即可同步，单测钉死两边一致。', en: 'A new releases-summary.js generated by scripts/changelog-summary-gen.mjs gives the shell only ids, short and label dates, colors, titles, commits and change routes. Bilingual descriptions load from the full releases.js only when the drawer opens, so first-paint preload no longer carries 121KB. The summary is generated: edit releases.js and rerun the script, with a test pinning both sides in sync.' },
        changedAt: '2026-12-17',
      },
    ],
  },
]

/* ================================================================ 批次色板筛选 */
/**
 * 两色 RGB 欧氏距离，近似感知差异：
 * #1890ff vs #0958d9（同为蓝）≈ 69 —— 肉眼难分；≥ 100 视为明显区分。
 */
const colorDistance = (a, b) => {
  const pa = parseInt(a.slice(1), 16)
  const pb = parseInt(b.slice(1), 16)
  const dr = ((pa >> 16) & 255) - ((pb >> 16) & 255)
  const dg = ((pa >> 8) & 255) - ((pb >> 8) & 255)
  const db = (pa & 255) - (pb & 255)
  return Math.sqrt(dr * dr + dg * dg + db * db)
}

/** 时间轴上下相邻两批视为「明显区分」的最小 RGB 距离 */
const MIN_ADJACENT_DISTANCE = 100

/** 备选色池：色相环取样、深浅交错，撞色 / 重复时按序取第一个满足条件的替补 */
const COLOR_SPARES = [
  '#d46b08', '#237804', '#531dab', '#096dd9', '#a8071a', '#08979c', '#c41d7f', '#ad6800',
]

/**
 * 批次色板重复性筛选 + 相邻区分度保证（入参数组顺序 = 时间轴上下顺序）：
 * ① 重复性筛选：同一色值全序列只允许出现一次，重复者从备选池替补；
 * ② 相邻区分：与上一批色的 RGB 距离 < MIN_ADJACENT_DISTANCE 视为撞色，
 *    从备选池挑第一个「未使用且与上一色距离达标」的替补；池里没有就保留原色放行。
 * 不修改入参，返回新数组（color 字段可能被替换）。
 * @param {Array<{color: string}>} list 原始批次列表
 * @returns {Array} 色板筛选后的批次列表
 */
function withDistinctColors(list) {
  const used = new Set()
  let prev = null
  return list.map((r) => {
    let { color } = r
    if (used.has(color) || (prev && colorDistance(color, prev) < MIN_ADJACENT_DISTANCE)) {
      const spare = COLOR_SPARES.find(
        (c) => !used.has(c) && (!prev || colorDistance(c, prev) >= MIN_ADJACENT_DISTANCE),
      )
      if (spare) color = spare
    }
    used.add(color)
    prev = color
    return { ...r, color }
  })
}

/** 对外暴露的批次列表：色板经筛选，保证无重复、上下相邻明显区分 */
export const RELEASES = withDistinctColors(RAW_RELEASES)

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

/**
 * 尚未排进时间轴批次的新路由：显式挂到最新批次。
 * ROUTE_RELEASES 完全由 changes[].route 派生，漏登记的路由会被 filterByRelease
 * 从侧边栏抹掉（表现为「菜单里没有」，但路由其实在）。新增页面还没来得及写进
 * changelog 时，先加到这里，等正式进批次后再从数组里移除。
 */
const UNDATED_ROUTES = []
const NEWEST_RELEASE_ID = RELEASES[RELEASES.length - 1].id

/** 路由 → 最近一次改动所属 release（用于侧边栏下标 icon，取最新批次） */
export const ROUTE_LATEST = (() => {
  const map = {}
  for (const r of RELEASES) {
    for (const c of r.changes) {
      if (typeof c.route === 'string' && c.route.startsWith('/')) map[c.route] = r.id
    }
  }
  for (const route of UNDATED_ROUTES) map[route] = NEWEST_RELEASE_ID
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
  for (const route of UNDATED_ROUTES) {
    if (!map[route]) map[route] = [NEWEST_RELEASE_ID]
  }
  return map
})()

/** 全部改动条目数 */
export const TOTAL_CHANGES = RELEASES.reduce((n, r) => n + r.changes.length, 0)
