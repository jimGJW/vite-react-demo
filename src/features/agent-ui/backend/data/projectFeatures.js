/**
 * projectFeatures.js · 本项目功能清单（模块 → 路由）唯一真源
 * ===============================================================
 * 「这个项目有哪些功能？给我路由」这类问题的数据来源。AG-UI 的产物卡片、
 * A2UI 的界面脚本、back-AI 后端的导览意图都从这份清单取数 —— 页面增减时
 * 只改这里，不手抄第二份（写死的路由清单过两周必然和 App.jsx 对不上）。
 *
 * 【为什么按模块分组】
 * 用户问「功能列表」时，扁平的一百条路由没有任何信息量。按模块分好组，
 * 每条带一句用途说明，回答才有可执行性：先认模块，再点具体页面。
 *
 * 【边界】
 * 这是 Agent 产出内容（数据），不是界面文案，不做 i18n；模块名与页面名
 * 直接给中文字面量。路径全部是站内路由，前端跳转只接受这里的 path，
 * 不接受模型现场编出来的地址（见 frontend/views/ProjectFeatureLinks）。
 */

/** 模块分组：name 模块名 / desc 一句话范围 / items 功能页 */
export const PROJECT_FEATURE_MODULES = Object.freeze([
  {
    name: 'AI 与协议',
    desc: 'Agent 框架接入、AG-UI / A2UI 协议演示与案例对话',
    items: [
      { path: '/ag-ui', label: 'AG-UI 协议演示', desc: '事件流逐帧回放' },
      { path: '/ag-ui-cases', label: 'AG-UI 案例对话', desc: '真实工作场景 + 语音输入' },
      { path: '/a2ui', label: 'A2UI 协议演示', desc: '声明式界面消息渲染' },
      { path: '/a2ui-cases', label: 'A2UI 案例对话', desc: '界面脚本 + 动作闭环' },
      { path: '/agent-lab', label: 'Agent 实验室', desc: '多协议统一实验台' },
      { path: '/ai-guide', label: 'AI 开发指南', desc: '接入文档与协议说明' },
    ],
  },
  {
    name: '智能助手',
    desc: '对话机器人、知识库问答、语音助理与分享',
    items: [
      { path: '/chatbot', label: 'ChatBot', desc: '可复用对话组件' },
      { path: '/kb-qa', label: '知识库问答', desc: '检索 + 引用出处' },
      { path: '/voice', label: '语音助理', desc: '离线转写与工具调用' },
      { path: '/share', label: '对话分享', desc: '会话生成可分享页' },
      { path: '/agent', label: '通用 Agent', desc: '工具调用工作台' },
    ],
  },
  {
    name: '工程能力',
    desc: '性能、错误边界、状态机、Web API 与测试中心',
    items: [
      { path: '/perf-lab', label: '性能实验室', desc: '渲染与计算基准' },
      { path: '/error-boundary', label: '错误边界', desc: '异常捕获与降级' },
      { path: '/state-machine', label: '状态机', desc: '状态流转可视化' },
      { path: '/web-api', label: 'Web API', desc: '浏览器能力演示' },
      { path: '/test-center', label: '测试中心', desc: '单测 / SSR / 浏览器校验' },
    ],
  },
  {
    name: '研发工具箱',
    desc: '组件库、模板、工具函数与主题配置',
    items: [
      { path: '/kit', label: '组件 Kit', desc: '通用组件集合' },
      { path: '/studio', label: 'Studio', desc: '组件编排工作台' },
      { path: '/templates', label: '开源模板', desc: '独立模块展示' },
      { path: '/utils', label: 'Utils / Hooks', desc: '工具函数与钩子' },
      { path: '/theme', label: '主题配置', desc: '设计变量与切换' },
      { path: '/command-palette', label: '命令面板', desc: '快捷键全局搜索' },
    ],
  },
  {
    name: '数据与图表',
    desc: '表格、ECharts、可视化实验与数据处理',
    items: [
      { path: '/data-table', label: '数据表格', desc: '排序筛选与导出' },
      { path: '/echarts', label: 'ECharts', desc: '统计图表演示' },
      { path: '/charts', label: '图表集合', desc: '多类型图表' },
      { path: '/data-viz', label: '数据可视化', desc: '可视化实验室' },
      { path: '/functions', label: '函数图谱', desc: '纯函数演示' },
    ],
  },
  {
    name: '星空看板',
    desc: '深空、地球、海洋与功能时间轴',
    items: [
      { path: '/stars', label: '星空概览', desc: '深空星图入口' },
      { path: '/astro', label: '深空看板', desc: '天体与观测数据' },
      { path: '/geo', label: '地球看板', desc: '地质与气象数据' },
      { path: '/ocean', label: '海洋看板', desc: '海洋观测数据' },
      { path: '/timeline', label: '功能时间轴', desc: '提交与改动批次' },
    ],
  },
  {
    name: '修仙推演',
    desc: '洪荒体系与三部曲世界观的战力推演',
    items: [
      { path: '/honghuang', label: '洪荒体系', desc: '阵法与灵宝总览' },
      { path: '/zhen-war', label: '洪荒战役', desc: '战力对抗推演' },
      { path: '/trilogy', label: '三部曲', desc: '纪元与器物推演' },
    ],
  },
  {
    name: '微前端与存量',
    desc: 'qiankun 子应用编排与历史项目整合',
    items: [
      { path: '/micro-frontend', label: '微前端', desc: '主子应用编排' },
      { path: '/micro-vue', label: 'Vue 子应用', desc: '内嵌 Vue 应用' },
      { path: '/micro-angular', label: 'Angular 子应用', desc: '内嵌 Angular 应用' },
      { path: '/legacy/intro', label: '存量整合', desc: '历史项目工作台' },
      { path: '/legacy/features', label: '跨项目功能', desc: '按功能聚合的反向索引' },
    ],
  },
])

/** 功能页总数（守卫与回执文案共用，不手写） */
export const PROJECT_FEATURE_COUNT = PROJECT_FEATURE_MODULES
  .reduce((sum, module) => sum + module.items.length, 0)

/** 供回执文案用的模块名列表 */
export const PROJECT_FEATURE_MODULE_NAMES = Object.freeze(
  PROJECT_FEATURE_MODULES.map((module) => module.name),
)

/**
 * 展平成「路由 → 中文名」映射，前端据此校验跳转目标是否在清单内。
 * @returns {Record<string,string>} path → label
 */
export function projectRouteMap() {
  const map = {}
  for (const module of PROJECT_FEATURE_MODULES) {
    for (const item of module.items) map[item.path] = item.label
  }
  return map
}
