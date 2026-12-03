/**
 * legacy/kit/functions.js · 可复用函数速查（独立可复用模块）
 * ===============================================================
 * 用户诉求：「也包括一些好用的使用的方法」「最后再把好用可用的 function
 * 也解析独立出来」「优化补充你整理的具体功能模块，function 等等」。
 *
 * 与 methods.js 的分工：
 *   - methods.js  讲的是**工程做法**（为什么这么做、要注意什么）；
 *   - functions.js 给出的是**可直接 import 的真实实现**——
 *     每个条目都指向站内已经存在的模块与函数名，抄走即用，不必再写一遍。
 *
 * 两侧都是真源：
 *   - React 侧：src/components/Utils/<模块>.js（通用工具唯一真源，25 个子模块）
 *   - Vue  侧：micro-apps/vue-app/src/utils/index.js（子应用纯函数库）
 * 子应用是独立构建、拿不到主站别名，所以两侧路径分开写。
 *
 * 守卫测试会逐个核对：这里列出的函数名，在对应模块里**确实被导出**——
 * 写错一个名字，这里就红。
 *
 * ⚠ 不做 i18n：文案直给。
 */

/**
 * 函数分组。
 *
 * 每条登记：分组名 / 为什么值得复用 / 两侧的「模块 + 函数名」。
 */
export const LEGACY_FUNCTION_GROUPS = [
  {
    id: 'collection',
    name: '集合处理',
    why: '列表页绕不开「按字段分组 / 去重 / 排序 / 深拷贝」。手写一遍就会各写各的，抽错一次还不报错。',
    react: {
      module: '@components/Utils/collection.js',
      fns: ['groupBy', 'unique', 'sortBy', 'flatten', 'deepClone', 'deepMerge', 'pick', 'omit', 'safeJsonParse'],
    },
    vue: {
      module: 'src/utils/index.js',
      fns: ['groupBy', 'sortBy', 'uniqueBy', 'deepClone', 'deepMerge', 'pick', 'omit', 'partition', 'countBy'],
    },
  },
  {
    id: 'download',
    name: '导出与下载',
    why: '「导出订单明细」这类需求每个后台都有。CSV 转义、Blob 下载、文件名带时间戳，这三件事要一次做对。',
    react: {
      module: '@components/Utils/download.js',
      fns: ['exportCsv', 'downloadBlob', 'downloadUrl', 'copyText'],
    },
    vue: {
      module: 'src/utils/index.js',
      fns: ['toCsv', 'downloadText', 'copyText'],
    },
  },
  {
    id: 'format',
    name: '数值与文本格式化',
    why: '千分位、百分比、文件大小、脱敏打码——展示层的口径要统一，不能每个页面各写一个正则。',
    react: {
      module: '@components/Utils/format.js',
      fns: ['formatThousands', 'formatFileSize', 'formatPercent', 'mask'],
    },
    vue: {
      module: 'src/utils/index.js',
      fns: ['formatNumber', 'formatPercent', 'formatBytes', 'formatDuration', 'maskPhone', 'maskEmail', 'abbrevNumber'],
    },
  },
  {
    id: 'validate',
    name: '表单校验',
    why: '邮箱 / 手机 / 身份证的正则各家写法不一，边界还常不一样。集中一处，校验口径才守得住。',
    react: {
      module: '@components/Utils/validate.js',
      fns: ['isEmail', 'isPhone', 'isNumeric', 'isChinese', 'isUrl', 'isIdCard'],
    },
    vue: {
      module: 'src/utils/index.js',
      fns: ['isEmail', 'isPhoneCN', 'isUrl', 'isNumeric', 'isIdCardCN', 'passwordStrength', 'createValidator'],
    },
  },
  {
    id: 'date',
    name: '时间处理',
    why: '「今天 / 本周 / 最近 30 天」这类区间如果各页面各算一遍，跨零点就会差一天。',
    react: {
      module: '@components/Utils/dateExtra.js',
      fns: ['startOfDay', 'endOfDay', 'addDays', 'isSameDay', 'weekdayOf', 'daysInMonth', 'isLeapYear'],
    },
    vue: {
      module: 'src/utils/index.js',
      fns: ['formatDate', 'relativeTime', 'dayRange', 'startOfDay', 'endOfDay', 'addDays', 'diffDays', 'weekdayCN'],
    },
  },
  {
    id: 'async',
    name: '异步控制',
    why: '搜索框每敲一个字打一次接口，是后台系统最常见的性能问题。防抖 / 节流 / 重试要一次配齐。',
    react: {
      module: '@components/Utils/async.js',
      fns: ['debounce', 'throttle', 'sleep', 'retry'],
    },
    vue: {
      module: 'src/utils/index.js',
      fns: ['debounce', 'throttle', 'once', 'memoize', 'retry', 'sleep'],
    },
  },
  {
    id: 'string',
    name: '字符串处理',
    why: '驼峰转短横、截断、转义、随机 ID——看着是小事，实际是最容易埋 XSS 与乱码的地方。',
    react: {
      module: '@components/Utils/string.js',
      fns: ['capitalize', 'camelToKebab', 'kebabToCamel', 'escapeHtml', 'truncate', 'slugify', 'escapeRegExp', 'randomId'],
    },
    vue: {
      module: 'src/utils/index.js',
      fns: ['camelize', 'kebabCase', 'capitalize', 'slugify', 'truncate', 'escapeHtml', 'randomId', 'uuid'],
    },
  },
  {
    id: 'array',
    name: '数组运算',
    why: '分页切片、去重、差集、交集、随机取样——这些是列表页的底层动作。',
    react: {
      module: '@components/Utils/array.js',
      fns: ['chunk', 'range', 'shuffle', 'sample', 'difference', 'intersection', 'union', 'compact', 'countBy', 'sumBy'],
    },
    vue: {
      module: 'src/utils/index.js',
      fns: ['chunk', 'range', 'shuffle', 'sample', 'difference', 'intersect', 'union', 'countBy', 'sumBy', 'take', 'drop'],
    },
  },
  {
    id: 'number',
    name: '数值计算',
    why: '中位数、标准差、百分位——报表类页面的口径不能靠感觉写。',
    react: {
      module: '@components/Utils/number.js',
      fns: ['sum', 'avg', 'median', 'roundTo', 'percentOf', 'formatDuration', 'clamp', 'inRange'],
    },
    vue: {
      module: 'src/utils/index.js',
      fns: ['mean', 'median', 'stdDev', 'percentile', 'percentOf', 'roundTo', 'clamp', 'lerp', 'mapRange'],
    },
  },
  {
    id: 'tree',
    name: '树形结构',
    why: '组织架构 / 菜单 / 目录树都要「数组 ↔ 树」互转，这段代码手写一次就够，写错一次很难查。',
    react: {
      module: '@components/Utils/tree.js',
      fns: ['treeToArray', 'arrayToTree', 'findTreeNode'],
    },
    vue: null,
  },
  {
    id: 'url',
    name: '查询串',
    why: '拼 query 与解析 query 要用同一套编码规则，否则带中文或空格就炸。',
    react: {
      module: '@components/Utils/url.js',
      fns: ['parseQuery', 'stringifyQuery'],
    },
    vue: {
      module: 'src/utils/index.js',
      fns: ['parseQuery', 'stringifyQuery'],
    },
  },
  {
    id: 'object-path',
    name: '对象路径读写',
    why: '深层取值 / 赋值用可选链会漏 undefined，用这段函数能明确「取不到时给什么默认值」。',
    react: {
      module: '@components/Utils/objectPath.js',
      fns: ['get', 'set', 'has', 'invert', 'mapValues'],
    },
    vue: null,
  },
  {
    id: 'storage',
    name: '本地存储',
    why: '直接写 localStorage 会在隐私模式 / 超配额时抛异常，包一层 try-catch 才稳。',
    react: {
      module: '@components/Utils/storage.js',
      fns: ['setStorage', 'getStorage', 'removeStorage'],
    },
    vue: null,
  },
  {
    id: 'env',
    name: '运行环境判定',
    why: '移动端 / 微信 / iOS 的差异处理散落在各处时很容易漏，集中判定更可控。',
    react: {
      module: '@components/Utils/env.js',
      fns: ['isMobile', 'isIOS', 'isAndroid', 'isWeixin'],
    },
    vue: null,
  },
  {
    id: 'color',
    name: '颜色处理',
    why: '按背景色算前景色（深底白字 / 浅底黑字）是图表与标签配色的基础能力。',
    react: {
      module: '@components/Utils/color.js',
      fns: ['colorFromString', 'contrastColor'],
    },
    vue: {
      module: 'src/utils/index.js',
      fns: ['hexToRgb', 'rgbToHex', 'mixHex', 'lighten', 'darken', 'hexToRgbaString', 'readableTextOn'],
    },
  },
  {
    id: 'dom',
    name: '浏览器交互',
    why: '点击外部关闭、键盘快捷键、元素尺寸——这些是所有弹层与抽屉的地基。',
    react: {
      module: '@components/Utils/useDom.js',
      fns: ['useClickOutside', 'useKeyPress', 'useSize', 'useHover', 'useScrollPosition', 'useUnmount'],
    },
    vue: null,
  },
  {
    id: 'hooks',
    name: 'React Hooks',
    why: '高频交互的通用 Hook：防抖节流、开关、计数、定时器、在线状态、剪贴板。',
    react: {
      module: '@components/Utils/useFreq.js',
      fns: ['useDebounce', 'useThrottle', 'useDebouncedCallback'],
    },
    vue: null,
  },
  {
    id: 'functional',
    name: '函数式组合',
    why: '管道、柯里化、部分应用——数据处理链一长，嵌套调用就很难读。',
    react: null,
    vue: {
      module: 'src/utils/index.js',
      fns: ['pipe', 'compose', 'curry', 'partial', 'memoize', 'identity', 'noop', 'tap'],
    },
  },
  {
    id: 'structures',
    name: '高级数据结构',
    why: '队列、栈、优先队列、限流器、LRU / TTL 缓存——这些在存量项目里被反复手写，值得一次做对。',
    react: null,
    vue: {
      module: 'src/utils/index.js',
      fns: ['createQueue', 'createStack', 'createPriorityQueue', 'createRateLimiter', 'createLruCache', 'createTtlCache', 'createCounter', 'createIdGenerator', 'createRingBuffer'],
    },
  },
]

/** 所有分组里的函数名（去重） */
export const LEGACY_FUNCTION_NAMES = [
  ...new Set(
    LEGACY_FUNCTION_GROUPS.flatMap((g) => [
      ...(g.react?.fns || []),
      ...(g.vue?.fns || []),
    ]),
  ),
]

/** 分组 id → 分组 */
export const LEGACY_FUNCTION_GROUP_BY_ID = new Map(
  LEGACY_FUNCTION_GROUPS.map((g) => [g.id, g]),
)

/**
 * 按关键词检索函数分组。
 *
 * 命中判定：分组名、说明、两侧的模块路径、两侧的任意函数名。
 *
 * @param {string} query 关键词
 * @returns {Array<object>} 命中的分组
 */
export function searchLegacyFunctions(query) {
  const q = String(query || '').trim().toLowerCase()
  if (!q) return LEGACY_FUNCTION_GROUPS
  return LEGACY_FUNCTION_GROUPS.filter((g) => {
    const hay = [
      g.name,
      g.why,
      g.react?.module || '',
      g.vue?.module || '',
      ...(g.react?.fns || []),
      ...(g.vue?.fns || []),
    ]
      .join(' ')
      .toLowerCase()
    return hay.includes(q)
  })
}

/**
 * 统计每个分组两侧各有多少函数。
 * @returns {Array<object>} [{ ...group, reactCount, vueCount }]
 */
export function summarizeLegacyFunctions() {
  return LEGACY_FUNCTION_GROUPS.map((g) => ({
    ...g,
    reactCount: (g.react?.fns || []).length,
    vueCount: (g.vue?.fns || []).length,
  }))
}

/** 两侧函数总数 */
export const LEGACY_FUNCTION_TOTAL = summarizeLegacyFunctions().reduce(
  (s, g) => s + g.reactCount + g.vueCount,
  0,
)

export default LEGACY_FUNCTION_GROUPS
