/**
 * legacy/kit/methods.js · 存量项目里的好方法（独立可复用模块）
 * ===============================================================
 * 用户诉求：「也包括一些好用的使用的方法」「最后再把好用可用的 function
 * 也解析独立出来」。
 *
 * 这个文件就是那个「独立出来的模块」：
 *   - 它在 src/lib 下，**任何页面都能 import**，不是某个页面的私有数组；
 *   - 它是纯数据（无 JSX、无 React 依赖），Node 单测可以直接 import；
 *   - 每条都标注「来源项目 / 出处形态 / 落地要点」，可回溯到扫描结果。
 *
 * 与页面的关系：/legacy/methods 页只是它的**展示位**，
 * 别的页面要引用这些方法条目时，直接 import 本文件，不要复制一份。
 *
 * 每条的 impl 字段指向「可以直接抄走的真实实现」：
 *   - fns     → @lib/legacy/kit/functions.js 的分组 id（两侧真实函数清单）
 *   - modules → 主站已有的组件 / 模块（@components/xxx）
 *
 * ⚠ 不做 i18n（用户 11/17 约定）：文案一律中文直给。
 */

/**
 * 可复用方法清单。
 *
 * 每条都标注「来源形态」——即旧项目里普遍采用的工程做法，
 * 并给出可执行的落地要点，方便直接抄进新项目。
 */
export const LEGACY_METHODS = [
  {
    id: 'data-layer',
    group: '数据层',
    name: '数据层收敛到单一模块',
    from: 'hc-apm-room-front-monitor',
    summary: '所有接口地址、字典、枚举与请求函数收敛到一个 services 模块，页面只 import 不拼 URL。',
    points: [
      '常量（基址、字典 key、状态枚举）与请求函数放同一文件，避免散落各处',
      '页面不出现硬编码 URL，改 URL 只改一处',
      'mock 数据与真实接口用同名函数切换，页面代码零改动',
    ],
    impl: {
      fns: [],
      modules: ['@components/WebApi'],
      note: '主站的请求层封装在 @components/WebApi，可直接照它的分层写自己的 services。',
    },
  },
  {
    id: 'scope-cascade',
    group: '数据层',
    name: '级联范围选择（楼栋 → 楼层 → 科室）',
    from: '多个 APM 监控项目',
    summary: '用统一 hook 管理多级联动的筛选范围，下级选项随上级变化自动重置。',
    points: [
      '抽成 useScope(scope, version) 一个 hook，页面不重复写联动逻辑',
      '版本号变化时整体重置，避免旧范围残留',
      '筛选条件与列表查询共用同一份范围状态，天然一致',
    ],
    impl: {
      fns: ['collection'],
      modules: [],
      note: '联动本身是页面级状态机；重置与去重用 collection 组的 groupBy / unique 即可。',
    },
  },
  {
    id: 'error-boundary',
    group: '稳定性',
    name: '错误边界 + 兜底页',
    from: 'hc-apm-bi-davinci / 多个项目',
    summary: '页面级 ErrorBoundary 兜住渲染异常，失败时给出可复制的错误摘要而不是白屏。',
    points: [
      'ErrorBoundary 包在路由元素外层，一次包住整站',
      '兜底 UI 展示错误信息 + 复制按钮 + 返回首页入口',
      '配合日志上报，线上问题能定位到具体路由',
    ],
    impl: {
      fns: ['string'],
      modules: ['@components/ErrorBoundary'],
      note: '主站已有 ErrorBoundary 组件，错误摘要的复制用的是 string 组的 escapeHtml。',
    },
  },
  {
    id: 'state-machine',
    group: '状态管理',
    name: '显式状态机替代多布尔标记',
    from: 'hc-apm-room-front-monitor',
    summary: '用有限状态枚举描述流程阶段，避免 isLoading / isError / isDone 三个布尔互相组合出非法态。',
    points: [
      '状态用枚举而非多个布尔量，非法组合从类型上就不可能',
      '每个状态对应一个明确的渲染分支',
      '状态迁移写成显式函数，便于排查「为什么进了这个态」',
    ],
    impl: {
      fns: [],
      modules: ['@components/StateMachine'],
      note: '主站已有 StateMachine 模块：状态枚举 + 迁移表 + 可视化时间轴。',
    },
  },
  {
    id: 'debounce',
    group: '交互',
    name: '关键词输入防抖',
    from: '多个监控 / 运维项目',
    summary: '搜索框输入统一走防抖，避免每敲一个字就打一次接口。',
    points: [
      '封装 useDebounce(value, delay) 一个 hook 全站复用',
      '回车 / 点击查询时立即生效，不受防抖影响',
      '清空时同步清空查询结果，避免旧结果残留',
    ],
    impl: {
      fns: ['async', 'hooks'],
      modules: [],
      note: 'React 侧 useDebounce / useThrottle 在 @components/Utils/useFreq.js；Vue 侧用 utils 里的 debounce / throttle。',
    },
  },
  {
    id: 'csv-export',
    group: '数据操作',
    name: '前端 CSV 导出与 Blob 下载',
    from: 'hc-apm-room-front-monitor',
    summary: '把当前筛选结果导出成 CSV，纯前端完成，不依赖后端导出接口。',
    points: [
      '统一 downloadCsv(rows, columns) 与 downloadBlob(url)，避免各处复制下载代码',
      'CSV 字段做转义：逗号、引号、换行要正确处理',
      '文件名带上业务语义与时间戳，便于区分多次导出',
    ],
    impl: {
      fns: ['download'],
      modules: [],
      note: 'React 侧 exportCsv / downloadBlob 在 @components/Utils/download.js；Vue 侧 toCsv / downloadText。',
    },
  },
  {
    id: 'theme-vars',
    group: '样式',
    name: '主题变量统一走 CSS 变量',
    from: '本站工程体系（旧项目样式散乱的镜像问题）',
    summary: '颜色 / 间距 / 圆角全部走 --c-* 变量，明暗主题只改变量值，组件代码不动。',
    points: [
      '变量集中在全局样式文件定义，组件里不写死色值',
      '暗色主题只覆盖变量，不改组件',
      '需要拼 rgba 时把 RGB 三元组也做成变量，避免手写颜色',
    ],
    impl: {
      fns: ['color'],
      modules: ['@components/ThemeProvider'],
      note: '主站变量表在 src/index.scss（--c-* 共 28 个），Vue 子应用在 src/style.css 自带同名的一套。',
    },
  },
  {
    id: 'two-step',
    group: '交互',
    name: '两步式展开操作（先展开，再触发）',
    from: 'hc-apm-room-front-monitor',
    summary: '危险操作（删除 / 处置）不直接弹窗，而是先展开操作区再点确认。',
    points: [
      '第一步入参：展开行内操作区，用户明确知道要操作哪一行',
      '第二步才出确认框 / 抽屉承载表单',
      '避免误触，也让复杂表单有承载空间',
    ],
    impl: {
      fns: [],
      modules: [],
      note: '纯交互约定，站内存量工作台的操作列就是照这个做的（行内「编辑」→ 弹窗确认）。',
    },
  },
  {
    id: 'mock-switch',
    group: '数据层',
    name: 'Mock 与真实接口同名切换',
    from: '多个含 mock 目录的项目',
    summary: 'mock 目录里放与接口同名的函数，实现本地可跑，联调时只换一行 import。',
    points: [
      'mock 函数签名与真实请求完全一致，页面无感知',
      '通过环境变量或一行 import 切换，切换成本极低',
      'mock 数据保留真实字段结构，UI 能被真实验证',
    ],
    impl: {
      fns: [],
      modules: ['@components/WebApi'],
      note: '主站的 mock 装配走独立注入槽（换真后端只删一行装配代码）。',
    },
  },
  {
    id: 'svg-isolation',
    group: '组件',
    name: 'SVG 渐变 id 实例隔离',
    from: 'hc-apm-mobile-old · AiOrb',
    summary: '同一页面渲染多个 SVG 组件时，渐变 / 滤镜 id 会互相覆盖，必须按实例加前缀。',
    points: [
      '用 React 的 useId() 生成实例唯一前缀',
      '所有 <linearGradient id> / <filter id> 拼上该前缀',
      '同页多颗球互不抢定义，这是自研 SVG 组件最容易踩的坑',
    ],
    impl: {
      fns: [],
      modules: ['@components/LegacyPortlets'],
      note: '移植实现见 @components/LegacyPortlets/AiOrb.jsx——22 个 SVG id 全部按实例加前缀。',
    },
  },
]

/** 方法分组（按首次出现顺序） */
export const LEGACY_METHOD_GROUPS = [...new Set(LEGACY_METHODS.map((m) => m.group))]

/** id → 方法条目 */
export const LEGACY_METHOD_BY_ID = new Map(LEGACY_METHODS.map((m) => [m.id, m]))

/**
 * 按关键词检索方法条目。
 * @param {string} query 关键词
 * @returns {Array<object>} 命中的方法条目
 */
export function searchLegacyMethods(query) {
  const q = String(query || '').trim().toLowerCase()
  if (!q) return LEGACY_METHODS
  return LEGACY_METHODS.filter((m) =>
    `${m.name} ${m.group} ${m.from} ${m.summary} ${m.points.join(' ')}`.toLowerCase().includes(q),
  )
}

/**
 * 按分组归类。
 * @returns {Array<{group:string, methods:Array<object>}>}
 */
export function groupLegacyMethods() {
  return LEGACY_METHOD_GROUPS.map((group) => ({
    group,
    methods: LEGACY_METHODS.filter((m) => m.group === group),
  }))
}

export default LEGACY_METHODS
