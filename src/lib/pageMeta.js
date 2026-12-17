/**
 * pageMeta.js · 全站页面 head 元数据集中注册表
 * ===============================================================
 * 每个路由一份 { title, description, keywords }，路由切换时由 usePageMeta
 * 写入 document.title 与 <meta>，让浏览器标签页 / 搜索摘要 / 分享卡片各自对应。
 *
 * 唯一真源：App.jsx 的 <Route path> 必须与此表一一对应，tests/unit/page-meta.test.mjs
 * 会解析 App.jsx 反向校验「无遗漏、无多余、字段非空」，新加页面忘了登记会立刻变红。
 *
 * ⚠ 不做 i18n（用户 11/17 约定）：title/description/keywords 中文直给，
 *   不新增任何 locales 键；i18n 只负责 <html lang>，head 元数据只认本表。
 * ⚠ title 存短名，展示时由 SITE_NAME 统一后缀，避免 79 处重复站点名。
 */

/** 全站后缀：浏览器标签显示「<页面名> · 星际控制台」 */
export const SITE_NAME = '星际控制台'

/** 未命中路由的兜底（理论上只有开发期临时路径会走到） */
export const DEFAULT_META = {
  title: '页面',
  description: '星际控制台的多框架组件与数据看板演示页面。',
  keywords: 'React,Vue,Angular,组件演示,数据看板',
}

/**
 * 路由 → 页面元数据。key 与 App.jsx 的 path 完全对应：
 * - '/login' 独立在 Layout 外；'/' 是 Layout 的 index 路由；
 * - '*' 会重定向到 '/404'，故不单列通配符。
 */
export const PAGE_META = {
  '/login': {
    title: '登录',
    description: '登录星际控制台，进入组件演示、数据看板与 AI Agent 实验场。',
    keywords: '登录,账号,星际控制台',
  },
  '/': {
    title: '首页',
    description: '星际控制台首页：React 19 + Vue 3 + Angular 22 多框架组件演示与深空 / 地球 / 海洋数据看板入口。',
    keywords: '首页,多框架,组件演示,数据看板',
  },
  '/about': {
    title: '关于',
    description: '了解星际控制台的技术栈、版本沿革与功能版本时间轴。',
    keywords: '关于,技术栈,版本时间轴',
  },
  '/dashboard': {
    title: '仪表盘',
    description: '控制台仪表盘：集中展示核心指标、告警与运行状态。',
    keywords: '仪表盘,指标,告警,运行状态',
  },
  '/scan': {
    title: '扫码演示',
    description: '浏览器扫码能力演示：调用摄像头识别二维码与条码。',
    keywords: '扫码,二维码,摄像头,BarcodeDetector',
  },
  '/embed': {
    title: '嵌入演示',
    description: '页面嵌入与 iframe 通信演示：跨窗口消息与子应用装载。',
    keywords: '嵌入,iframe,postMessage,子应用',
  },
  '/agent': {
    title: 'AI Agent',
    description: 'AI Agent 控制台：任务下发、工具调用与执行结果展示。',
    keywords: 'AI Agent,任务编排,工具调用',
  },
  '/agent-scope': {
    title: 'AgentScope 接入',
    description: 'AgentScope 接入演示：Python FastAPI 后端 + React 前端物理分离，SSE 流式 ReAct 推理与工具调用。',
    keywords: 'AgentScope,多智能体,ReAct,SSE,FastAPI',
  },
  '/haeness-agent': {
    title: 'HaenessAgent 接入',
    description: 'HaenessAgent 接入演示：轻量多智能体框架、插件式工具注册与前后端分离调用。',
    keywords: 'HaenessAgent,轻量多智能体,插件工具,SSE',
  },
  '/react-agent': {
    title: 'ReActAgent 接入',
    description: 'ReActAgent 接入演示：思考 → 行动 → 观察的单智能体推理循环与 SSE 事件流。',
    keywords: 'ReActAgent,推理行动,单智能体,Function Calling',
  },
  '/msiq': {
    title: 'Microsoft IQ 接入',
    description: 'Microsoft IQ 接入演示：Work / Fabric / Foundry / Web 四层企业上下文智能层，权限感知、可治理、Agent 继承复用。',
    keywords: 'Microsoft IQ,企业上下文,Work IQ,Fabric IQ,Foundry IQ,Web IQ',
  },
  '/agent-lab': {
    title: 'Agent 实验室',
    description: 'Agent 实验室：AG-UI 事件、A2UI 界面描述与知识库问答的对照实验场。',
    keywords: 'Agent实验室,AG-UI,A2UI,知识库问答',
  },
  '/kb-qa': {
    title: '知识库问答',
    description: '知识库问答 Console：文档切块、引用溯源、追问与三级回退的交互演示。',
    keywords: '知识库问答,RAG,引用溯源,追问',
  },
  '/ag-ui': {
    title: 'AG-UI 协议',
    description: 'AG-UI 知识与流程页：官方详解、协议文档与可观测事件流逐帧回放；知识库 / 问数案例与对话提问在案例对话页。',
    keywords: 'AG-UI,事件协议,SSE,流式渲染,官网详解',
  },
  '/ag-ui-cases': {
    title: 'AG-UI 案例对话',
    description: 'AG-UI 案例对话页：知识库与问数业务场景、实战案例库，以及输入一句话生成完整事件流的对话演示。',
    keywords: 'AG-UI,案例对话,知识库Agent,问数Agent,事件流',
  },
  '/a2ui': {
    title: 'A2UI 界面描述',
    description: 'A2UI 知识与流程页：官方详解、协议文档与声明式界面消息流逐帧回放；知识库 / 问数案例与对话生成在案例对话页。',
    keywords: 'A2UI,界面描述,组件白名单,SDUI,官网详解',
  },
  '/a2ui-cases': {
    title: 'A2UI 案例对话',
    description: 'A2UI 案例对话页：知识库与问数业务场景、实战案例与原语图谱，以及输入一句话现场生成白名单界面的对话演示。',
    keywords: 'A2UI,案例对话,知识库Agent,问数Agent,生成式UI',
  },
  '/ai-workspace': {
    title: 'AI 工作台',
    description: 'AI 工作台：企业知识库检索、自然语言问数、工作流发起与工具调用记录，数据全部来自真后端接口。',
    keywords: 'AI工作台,企业知识库,问数,工作流,可观测',
  },
  '/ai-guide': {
    title: 'AI 开发指南',
    description: 'AI 开发文档中心：AI 指南、全功能说明、知识点手册、易错点档案与问题分诊手册一站检索。',
    keywords: 'AI指南,开发文档,知识点,易错点,问题分诊',
  },
  '/agui-mobile-old': {
    title: 'AGUI 生产链路全解',
    description: 'mobile-old 的 AG-UI 从接入接口到返回前端页面的逐步骤代码全解，并与本项目分层实现逐维度对比。',
    keywords: 'AGUI,生产链路,mobile-old,apm-agent,page-action,前后端对比',
  },
  '/apm-agent-branches': {
    title: 'APM Agent 双分支解析',
    description: 'apm-agent 仓库 agui 与 master 两分支的功能作用、使用方式与差异逐文件取证：13 域问答后端、AG-UI 通道、路由与知识检索。',
    keywords: 'apm-agent,agui,master,分支解析,AgentScope,使用方式',
  },
  '/backend-patterns': {
    title: '后端模式总览',
    description: '后端架构模式总览：类型化契约、BFF、RSC、事件溯源、CRDT 与 SDUI 七种范式的对照入口。',
    keywords: '后端模式,架构范式,BFF,RSC,CRDT',
  },
  '/pattern-typed-contract': {
    title: '类型化契约',
    description: '类型化契约模式：用共享类型在前后端之间建立编译期可校验的接口约定。',
    keywords: '类型化契约,TypeScript,接口约定,编译期校验',
  },
  '/pattern-bff': {
    title: 'BFF 模式',
    description: 'BFF（Backend For Frontend）模式：为不同前端定制聚合接口，减少请求往返与字段冗余。',
    keywords: 'BFF,后端聚合,接口定制,网关',
  },
  '/pattern-rsc': {
    title: 'RSC 模式',
    description: 'RSC（React Server Components）模式：服务端组件与客户端组件的边界、数据流与渲染取舍。',
    keywords: 'RSC,服务端组件,React,渲染边界',
  },
  '/pattern-event-sourcing': {
    title: '事件溯源',
    description: '事件溯源模式：以不可变事件流作为事实来源，重放重建状态与审计追踪。',
    keywords: '事件溯源,Event Sourcing,事件重放,审计',
  },
  '/pattern-crdt': {
    title: 'CRDT 协同',
    description: 'CRDT 无冲突复制数据类型演示：离线编辑、多端合并与最终一致性。',
    keywords: 'CRDT,协同编辑,最终一致性,离线合并',
  },
  '/pattern-sdui': {
    title: 'SDUI 服务端驱动',
    description: 'SDUI 服务端驱动界面：界面结构由服务端下发，客户端按白名单渲染原生组件。',
    keywords: 'SDUI,服务端驱动,界面下发,白名单渲染',
  },
  '/functions': {
    title: '函数图谱',
    description: '函数图谱：按职责域梳理项目工具函数的调用关系与复用路径。',
    keywords: '函数图谱,工具函数,调用关系,代码导航',
  },
  '/voice': {
    title: '语音助手',
    description: '语音助手演示：浏览器语音识别与合成、录音与实时转写。',
    keywords: '语音助手,语音识别,语音合成,Web Speech',
  },
  '/form-builder': {
    title: '表单构建器',
    description: '可视化表单构建器：拖拽字段、配置校验规则并预览生成的表单。',
    keywords: '表单构建器,可视化拖拽,校验规则,低代码',
  },
  '/theme': {
    title: '主题切换',
    description: '主题切换演示：明暗主题、品牌色与 antd Design Token 的实时联动。',
    keywords: '主题切换,明暗模式,Design Token,换肤',
  },
  '/charts': {
    title: '图表合集',
    description: '图表合集：折线、柱状、饼图、仪表盘等常用可视化图表的统一封装演示。',
    keywords: '图表,折线图,柱状图,饼图,数据可视化',
  },
  '/echarts': {
    title: 'ECharts 图表演示',
    description: 'ECharts 图表演示：懒加载注册、按需引入与大数据量渲染优化。',
    keywords: 'ECharts,图表,懒加载,大数据渲染',
  },
  '/antd': {
    title: 'Ant Design 组件',
    description: 'Ant Design 组件演示：表单、表格、弹层等常用组件的定制与主题适配。',
    keywords: 'Ant Design,antd,组件库,表单,表格',
  },
  '/chatbot': {
    title: 'ChatBot 对话',
    description: 'ChatBot 对话组件演示：流式回复、结构化卡片与任务表格渲染。',
    keywords: 'ChatBot,对话组件,流式回复,结构化卡片',
  },
  '/share': {
    title: '对话分享',
    description: '对话分享页：把 ChatBot 会话导出为可分享的只读页面与卡片。',
    keywords: '对话分享,会话导出,只读卡片',
  },
  '/kit': {
    title: 'Kit 组件库',
    description: 'Kit 通用组件库：从存量项目抽取的可复用业务组件与调用示例。',
    keywords: 'Kit,组件库,组件抽取,复用',
  },
  '/studio': {
    title: 'Studio 工作台',
    description: 'Studio 工作台：规则编排、图片标注与扫描报告的一体化操作界面。',
    keywords: 'Studio,工作台,规则编排,图片标注,报告',
  },
  '/templates': {
    title: '开源模板库',
    description: '开源模板库：19 款纯开源前端模板的独立展示与快速预览。',
    keywords: '开源模板,UI模板,前端模板,预览',
  },
  '/galaxy': {
    title: 'Galaxy 使用指南',
    description: 'Uiverse Galaxy 使用手册：3802 份开源 UI 元素的目录统计、取用流程、样式隔离方案与真实踩坑清单。',
    keywords: 'Galaxy,Uiverse,开源UI,CSS组件,使用指南',
  },
  '/galaxy-demo': {
    title: 'Galaxy 组件展厅',
    description: 'Uiverse Galaxy 组件展厅：12 个覆盖 11 分类的真实开源组件，iframe 隔离预览、源码查看与一键复制。',
    keywords: 'Galaxy,Uiverse,组件展厅,CSS动画,iframe预览',
  },
  '/utils': {
    title: 'Utils 工具箱',
    description: 'Utils 工具箱：90+ 工具函数与 25 个 Hooks 的分类速查与在线试用。',
    keywords: '工具函数,Hooks,Utils,速查',
  },
  '/react-hooks': {
    title: 'React Hooks 教学',
    description: 'React Hooks 知识点教学：useState、useEffect、useMemo 等核心 Hook 的用法与陷阱。',
    keywords: 'React Hooks,useEffect,useMemo,知识点教学',
  },
  '/perf-lab': {
    title: '性能实验室',
    description: '性能实验室：长列表、渲染抖动与懒加载等场景的性能对照与优化手段。',
    keywords: '性能优化,长列表,渲染,懒加载',
  },
  '/error-boundary': {
    title: '错误边界',
    description: '错误边界演示：React Error Boundary 的捕获范围、降级 UI 与恢复策略。',
    keywords: '错误边界,Error Boundary,降级UI,异常捕获',
  },
  '/state-machine': {
    title: '状态机',
    description: '状态机演示：用有限状态机建模复杂交互，避免布尔标志组合爆炸。',
    keywords: '状态机,有限状态机,XState,交互建模',
  },
  '/web-api': {
    title: '浏览器原生能力实验室',
    description: '十四项浏览器原生实验：先自检环境与权限，点击选中后逐项开启关闭，操作结果统一记入日志。',
    keywords: 'Web API,浏览器原生能力,实验自检,点击选中,开关,实验日志',
  },
  '/micro-frontend': {
    title: '微前端编排',
    description: '微前端编排演示：qiankun 主应用装载 Vue 与 Angular 子应用的路由与生命周期。',
    keywords: '微前端,qiankun,子应用,路由编排',
  },
  '/micro-vue': {
    title: 'Vue 子应用',
    description: 'qiankun 装载的 Vue 3 子应用页面，演示跨框架子应用独立性。',
    keywords: 'qiankun,Vue3,子应用,微前端',
  },
  '/micro-angular': {
    title: 'Angular 子应用',
    description: 'qiankun 装载的 Angular 子应用页面，演示 JIT 模板与独立构建。',
    keywords: 'qiankun,Angular,子应用,微前端',
  },
  '/compare-parent-child': {
    title: '父子通信对比',
    description: '组件通信对比：React 与 Vue 父子传值和事件回传的写法差异。',
    keywords: '父子通信,props,emit,React,Vue',
  },
  '/compare-two-way': {
    title: '双向绑定对比',
    description: '双向绑定对比：React 受控组件与 Vue v-model 的实现方式差异。',
    keywords: '双向绑定,v-model,受控组件,React,Vue',
  },
  '/compare-provide': {
    title: '依赖注入对比',
    description: '依赖注入对比：React Context 与 Vue provide/inject 的共享状态写法。',
    keywords: '依赖注入,Context,provide inject,跨层传值',
  },
  '/compare-state': {
    title: '状态管理对比',
    description: '状态管理对比：React 与 Vue 在集中状态、派发与更新上的不同范式。',
    keywords: '状态管理,Redux,Vuex,信号',
  },
  '/compare-slot': {
    title: '插槽对比',
    description: '内容分发对比：React children/render props 与 Vue slot 插槽的表达力差异。',
    keywords: '插槽,children,render props,slot',
  },
  '/compare-ref': {
    title: 'Ref 引用对比',
    description: 'DOM 引用对比：React useRef/forwardRef 与 Vue ref/expose 的使用方式。',
    keywords: 'ref,useRef,forwardRef,DOM引用',
  },
  '/command-palette': {
    title: '命令面板',
    description: '命令面板：⌘K 模糊搜索快速跳转页面与执行命令。',
    keywords: '命令面板,⌘K,模糊搜索,快捷跳转',
  },
  '/notify': {
    title: '通知演示',
    description: '通知系统演示：全局提示、常驻通知与类型化消息队列。',
    keywords: '通知,Notification,消息提示,常驻消息',
  },
  '/data-table': {
    title: '数据表格',
    description: '数据表格演示：排序、筛选、分页与虚拟滚动的大表格方案。',
    keywords: '数据表格,排序,筛选,虚拟滚动',
  },
  '/test-center': {
    title: '测试中心',
    description: '测试中心：单测、SSR 冒烟与浏览器端测试的运行入口和覆盖概览。',
    keywords: '测试中心,单测,SSR,浏览器测试',
  },
  '/assistant-demo': {
    title: '快捷助手',
    description: '快捷助手演示：在任意页面唤起助手中心并插入上下文相关操作。',
    keywords: '快捷助手,助手中心,上下文操作',
  },
  '/creative': {
    title: '创意实验室',
    description: '创意实验室：程序化视觉特效与交互实验的集中展示。',
    keywords: '创意实验室,视觉特效,交互实验',
  },
  '/market': {
    title: '全球市场实时分析',
    description: '全球市场实时分析：美股、大A、韩国、日本、港股五大市场在页内 tabbar 切换，展示各板块今日行情与近一周 ECharts 走势，数据来自东方财富公开行情接口。',
    keywords: '全球市场,美股,A股,韩国,日本,港股,实时行情,ECharts',
  },
  '/data-viz': {
    title: '数据可视化实验室',
    description: '数据可视化实验室：图表组合、配色与布局的实验场。',
    keywords: '数据可视化,图表组合,配色,布局',
  },
  '/orbit': {
    title: '轨道实验室',
    description: '轨道实验室：轨道计算、轨迹绘制与引力交互的可视化演示。',
    keywords: '轨道,引力,轨迹绘制,可视化',
  },
  '/playground': {
    title: '演练场',
    description: '代码演练场：快速试验组件与片段的沙盒环境。',
    keywords: '演练场,沙盒,代码试验',
  },
  '/honghuang': {
    title: '洪荒总览',
    description: '洪荒体系总览：文明谱系、阵法序列与灵宝战力设定的统一入口。',
    keywords: '洪荒,文明谱系,阵法,灵宝,战力',
  },
  '/zhen-yiyuan': {
    title: '一元阵',
    description: '数术序列一元阵：洪荒阵法体系的第一阵与基础阵位演示。',
    keywords: '一元阵,洪荒,阵法,数术',
  },
  '/zhen-liangyi': {
    title: '两仪阵',
    description: '数术序列两仪阵：阴阳二仪对立的阵位结构与点亮演出。',
    keywords: '两仪阵,阴阳,洪荒,阵法',
  },
  '/zhen-sancai': {
    title: '三才阵',
    description: '数术序列三才阵：天地人三才的阵位排布与交互演示。',
    keywords: '三才阵,天地人,洪荒,阵法',
  },
  '/zhen-sixiang': {
    title: '四象阵',
    description: '数术序列四象阵：青龙白虎朱雀玄武四象阵位与进度点亮。',
    keywords: '四象阵,青龙白虎,朱雀玄武,洪荒',
  },
  '/zhen-wuxing': {
    title: '五行阵',
    description: '数术序列五行阵：金木水火土相生相克的阵位关系与演示。',
    keywords: '五行阵,相生相克,金木水火土,洪荒',
  },
  '/zhen-liudao': {
    title: '六道阵',
    description: '数术序列六道阵：六道轮回的阵位结构与点亮进度。',
    keywords: '六道阵,轮回,洪荒,阵法',
  },
  '/zhen-qixing': {
    title: '七星阵',
    description: '数术序列七星阵：北斗七星的阵位排布与连线演出。',
    keywords: '七星阵,北斗,洪荒,阵法',
  },
  '/zhen-bagua': {
    title: '八卦阵',
    description: '数术序列八卦阵：乾坤震巽坎离艮兑八门阵位与交互。',
    keywords: '八卦阵,乾坤,八门,洪荒',
  },
  '/zhen-jiugong': {
    title: '九宫阵',
    description: '数术序列九宫阵：九宫格阵位布局与数术序列终点演示。',
    keywords: '九宫阵,九宫格,数术,洪荒',
  },
  '/zhen-xingdou': {
    title: '周天星斗阵',
    description: '洪荒招牌阵法之周天星斗：星斗阵位、威力层级与文明归属演示。',
    keywords: '周天星斗,洪荒,阵法,星斗',
  },
  '/zhen-dutian': {
    title: '十二都天阵',
    description: '洪荒招牌阵法之十二都天：十二都天神煞阵位与顶格战力演示。',
    keywords: '十二都天,都天神煞,洪荒,阵法',
  },
  '/zhen-war': {
    title: '洪荒战场',
    description: '洪荒战场推演：113 件灵宝、24 阵、54 契与 45 局构筑的战力对抗沙盘。',
    keywords: '洪荒战场,灵宝,战力推演,阵法,契',
  },
  '/trilogy': {
    title: '遮天三部曲',
    description: '遮天·完美三部曲独立谱系：10 纪元、32 局事件与 30 件器物的战力推演。',
    keywords: '遮天,完美世界,三部曲,纪元,器物',
  },
  '/stars': {
    title: '真实星表',
    description: '真实星表星空：基于 d3-celestial 的深空星图与星座渲染。',
    keywords: '星表,星空,d3-celestial,星座,深空',
  },
  '/astro': {
    title: '深空数据看板',
    description: '深空数据看板：NOAA / SWPC 太阳活动与空间天气实时数据可视化。',
    keywords: '深空,太阳活动,空间天气,NOAA,SWPC',
  },
  '/geo': {
    title: '地球数据看板',
    description: '地球数据看板：USGS 地震、台风与地理时空数据可视化。',
    keywords: '地球,地震,台风,地理数据,USGS',
  },
  '/ocean': {
    title: '海洋数据看板',
    description: '海洋数据看板：NDBC 浮标、海温、潮汐与海啸信息的实时可视化。',
    keywords: '海洋,浮标,海温,潮汐,海啸,NDBC',
  },
  '/timeline': {
    title: '时间轴看板',
    description: '时间轴看板：按经纬度与时间维度回放地理与海洋事件序列。',
    keywords: '时间轴,地理事件,经纬度,回放',
  },
  '/legacy/intro': {
    title: '存量项目介绍',
    description: '存量项目介绍：按技术栈家族在一个页面里用 tabbar 切换浏览项目卡片，点卡片进入完整功能工作台。',
    keywords: '存量项目,项目介绍,技术栈家族,项目卡片',
  },
  '/legacy': {
    title: '存量项目总览',
    description: '存量项目功能总览：旧项目素材库全部项目的技术栈、功能模块、路由与代码规模整理统计，可按项目名与关键词检索。',
    keywords: '存量项目,旧项目,功能统计,技术栈,项目清单',
  },
  '/legacy/features': {
    title: '功能反向索引',
    description: '以功能为主体的反向索引：每个能力只出现一次，列出它被哪些存量项目实现、位于哪些源码目录，避免同一功能在多个项目里重复展示。',
    keywords: '功能反向索引,跨项目能力,去重,存量项目,功能聚合',
  },
  '/legacy/:slug': {
    title: '存量项目详情',
    description: '单个存量项目的功能详情：按真实业务域分区，每个域是一张可筛选、可增删改的表（脱敏重实现）。',
    keywords: '存量项目详情,业务域,脱敏重实现,功能工作台',
  },
  '/legacy/source/:slug': {
    title: '存量项目源码',
    description: '存量项目的脱敏原始源码：按模块列出旧项目里的真实代码文件路径与正文，可搜索定位。',
    keywords: '原始源码,源码索引,脱敏代码,模块检索',
  },
  '/legacy/methods': {
    title: '好方法与组件',
    description: '旧项目里值得复用的工程做法与自研组件：组件已移植成 React 并在本页真实渲染，方法条目给出出处与落地要点，函数速查指向两侧真实可 import 的实现。',
    keywords: '工程方法,自研组件,移植渲染,复用范式,函数速查',
  },
  '/legacy/modules': {
    title: '功能模块总览',
    description: '全库存量功能模块平铺总览：每条给出归属项目、业务域、源码目录、界面形态与抽取置信度，可按项目与形态逐层筛选。',
    keywords: '功能模块,模块总览,业务域,界面形态,平铺清单',
  },
  '/not-videos': {
    title: '隐藏演示页',
    description: '不进侧边栏的隐藏演示页，用于特定场景的手动验证。',
    keywords: '隐藏页,演示,手动验证',
  },
  '/reader': {
    title: '小说阅读',
    description: '免费小说阅读：内置公版名著书库与本地 TXT 导入，支持搜索、书架、书签、阅读进度与多种阅读主题。',
    keywords: '小说,阅读,书城,书架,免费小说,TXT',
  },
  '/404': {
    title: '页面未找到',
    description: '访问的页面不存在或已被移动，可返回首页或命令面板重新导航。',
    keywords: '404,页面未找到,导航',
  },
}

/**
 * 动态路由模式表：path 含 ':param' 段的登记项。
 * PAGE_META 里已登记 '/legacy/:slug' 这类模式，
 * 运行时按段数 + 静态段比对匹配真实路径（如 /legacy/sample-room-front-monitor）。
 */
function matchPattern(normalized) {
  const segs = normalized.split('/').filter(Boolean)
  if (!segs.length) return null
  for (const [pattern, meta] of Object.entries(PAGE_META)) {
    if (!pattern.includes(':')) continue
    const psegs = pattern.split('/').filter(Boolean)
    if (psegs.length !== segs.length) continue
    let hit = true
    for (let i = 0; i < psegs.length; i += 1) {
      if (psegs[i].startsWith(':')) continue
      if (psegs[i] !== segs[i]) { hit = false; break }
    }
    if (hit) return meta
  }
  return null
}

/**
 * 按当前路径取页面元数据：兼容 query / hash / 尾斜杠与 ':param' 动态路由，
 * 未登记则回退 DEFAULT_META。
 * @param {string} pathname - window.location.pathname 或 useLocation().pathname
 * @returns {{title: string, description: string, keywords: string}}
 */
export function getPageMeta(pathname) {
  if (typeof pathname !== 'string') return DEFAULT_META
  const normalized = `/${pathname.split(/[?#]/)[0].replace(/^\/+|\/+$/g, '')}`
  const exact = PAGE_META[normalized] || PAGE_META[pathname]
  if (exact) return exact
  return matchPattern(normalized) || DEFAULT_META
}

/**
 * 生成最终写入 head 的元数据（拼站点后缀），供 hook 与单测共用。
 * @param {{title: string, description: string, keywords: string}} meta 页面元数据
 * @returns {{title: string, description: string, keywords: string}}
 */
export function buildHeadMeta(meta) {
  const m = meta || DEFAULT_META
  return {
    title: `${m.title} · ${SITE_NAME}`,
    description: m.description,
    keywords: m.keywords,
  }
}

/**
 * 把页面元数据写入 document.head：title + description/keywords + Open Graph。
 * doc 可注入，便于 Node 单测用最小 mock 验证；SSR（无 document）直接跳过。
 * @param {{title: string, description: string, keywords: string}} meta 页面元数据
 * @param {Document} [doc] 目标 document，默认全局 document
 */
export function writeHeadMeta(meta, doc = globalThis.document) {
  if (!doc?.head) return
  const head = buildHeadMeta(meta)

  doc.title = head.title
  const upsert = (attr, key, content) => {
    let el = doc.head.querySelector(`meta[${attr}="${key}"]`)
    if (!el) {
      el = doc.createElement('meta')
      el.setAttribute(attr, key)
      doc.head.appendChild(el)
    }
    el.setAttribute('content', content)
  }

  upsert('name', 'description', head.description)
  upsert('name', 'keywords', head.keywords)
  upsert('property', 'og:title', head.title)
  upsert('property', 'og:description', head.description)
  upsert('property', 'og:type', 'website')
}
