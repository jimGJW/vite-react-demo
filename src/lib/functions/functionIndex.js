/**
 * 函数图谱 · 索引数据的纯计算层
 * ===============================================================
 * 全部是纯函数（不碰 DOM、不发请求），方便单测直接钉行为。
 * 数据来源：public/data/function-index.json（由 scripts/build-function-index.mjs 生成）。
 * 关键约定：kind 的取值集合以 KIND_ORDER 为准，页面标签与筛选都从这里派生，
 *           改这里要同步 build 脚本里的 kindOf 与 i18n 的 functionAtlas.kind* 键。
 */

/** 函数类型的展示顺序（与筛选下拉顺序一致） */
export const KIND_ORDER = ['fn', 'arrow', 'method', 'hook', 'handler', 'component']

/** kind → i18n 标签键 */
export const KIND_LABEL_KEYS = {
  fn: 'functionAtlas.kindFn',
  arrow: 'functionAtlas.kindArrow',
  method: 'functionAtlas.kindMethod',
  hook: 'functionAtlas.kindHook',
  handler: 'functionAtlas.kindHandler',
  component: 'functionAtlas.kindComponent',
}

/** kind → antd Tag 配色（走语义色，不写死色值） */
export const KIND_COLORS = {
  fn: 'blue',
  arrow: 'cyan',
  method: 'geekblue',
  hook: 'purple',
  handler: 'orange',
  component: 'green',
}

/**
 * 汇总统计：函数总数、带注释数、覆盖率、目录数
 * @param {Array<object>} functions 函数记录数组
 * @returns {{total: number, withDoc: number, coverage: number, groups: number}} 统计结果
 */
export function summarize(functions) {
  const total = functions.length
  const withDoc = functions.filter((f) => f.doc).length
  const groupSet = new Set(functions.map((f) => f.group))
  return {
    total,
    withDoc,
    coverage: total === 0 ? 0 : Math.round((withDoc / total) * 1000) / 10,
    groups: groupSet.size,
  }
}

/**
 * 按目录聚合：产出 [{key, count}]，按数量降序、同数量按名称升序
 * @param {Array<object>} functions 函数记录数组
 * @returns {Array<{key: string, count: number}>} 目录统计列表
 */
export function buildGroups(functions) {
  const map = new Map()
  for (const f of functions) map.set(f.group, (map.get(f.group) || 0) + 1)
  return [...map.entries()]
    .map(([key, count]) => ({ key, count }))
    .sort((a, b) => (b.count - a.count || a.key.localeCompare(b.key)))
}

/**
 * 按类型聚合：产出 [{key, count, ratio}]，顺序固定按 KIND_ORDER（不按数量排序，
 * 否则分布条的色块顺序会随数据跳动，看不出变化）
 * @param {Array<object>} functions 函数记录数组
 * @returns {Array<{key: string, count: number, ratio: number}>} 类型统计列表（ratio 为 0~100）
 */
export function buildKinds(functions) {
  const total = functions.length
  const map = new Map()
  for (const f of functions) map.set(f.kind, (map.get(f.kind) || 0) + 1)
  return KIND_ORDER.map((key) => {
    const count = map.get(key) || 0
    return { key, count, ratio: total === 0 ? 0 : Math.round((count / total) * 1000) / 10 }
  })
}

/**
 * 单条记录是否命中关键词：名称 / 文件 / 参数 / 注释 四路匹配，大小写不敏感
 * @param {object} fn 函数记录
 * @param {string} keyword 关键词（已 trim）
 * @returns {boolean} 是否命中
 */
export function matchKeyword(fn, keyword) {
  if (!keyword) return true
  const k = keyword.toLowerCase()
  return (
    fn.name.toLowerCase().includes(k)
    || (fn.cnName || '').toLowerCase().includes(k)
    || fn.file.toLowerCase().includes(k)
    || fn.params.toLowerCase().includes(k)
    || fn.doc.toLowerCase().includes(k)
  )
}

/**
 * 按关键词 / 类型 / 目录三重过滤
 * @param {Array<object>} functions 全量函数记录
 * @param {{keyword?: string, kind?: string, group?: string}} query 过滤条件
 * @returns {Array<object>} 命中结果
 */
export function filterFunctions(functions, query = {}) {
  const keyword = (query.keyword || '').trim()
  const kind = query.kind || 'all'
  const group = query.group || 'all'
  return functions.filter(
    (f) => (kind === 'all' || f.kind === kind) && (group === 'all' || f.group === group) && matchKeyword(f, keyword),
  )
}

/**
 * 排序：按名称（字母序）或按文件（文件路径 + 行号）
 * @param {Array<object>} list 待排序列表
 * @param {'name'|'file'} by 排序维度
 * @returns {Array<object>} 新数组（不改动入参）
 */
export function sortFunctions(list, by) {
  const next = [...list]
  if (by === 'file') {
    next.sort((a, b) => (a.file === b.file ? a.line - b.line : a.file.localeCompare(b.file)))
  } else {
    next.sort((a, b) => a.name.localeCompare(b.name))
  }
  return next
}

/**
 * 拼展示用签名，如 `useEcharts(option, deps)`
 * @param {object} fn 函数记录
 * @returns {string} 签名字符串
 */
export function signatureOf(fn) {
  return `${fn.name}(${fn.params})`
}

/**
 * 指向型函数的行内预览：给出目标模块的内容，而不是那句 import
 *
 * 懒加载函数（`const loadHome = () => import('./pages/Home/index.jsx')`）的
 * 函数体本身就是一个路径 —— 直接贴出来等于什么都没说。对这类函数改给
 * 「目标模块是干什么的 + 里面有哪些函数」，行内一眼就能看到实质内容。
 *
 * @param {object} fn 带 target 的函数记录
 * @returns {string} 预览文本
 */
export function previewTarget(fn) {
  const head = fn.targetDoc ? `${fn.targetDoc}` : fn.target
  const shown = fn.targetFns || []
  if (!shown.length) return head
  const rest = Math.max(0, (fn.targetFnCount || 0) - shown.length)
  return `${head}\n${shown.join(' · ')}${rest ? ` +${rest}` : ''}`
}

/**
 * 列表行的「方法体预览」：优先用构建期预生成的 preview 字段（轻量索引自带），
 * 仅在缺字段的兜底场景（如测试里的纯对象）才现场切 code。
 *
 * 存在的理由：列表只显示文件名与行号等于给了个引用地址，用户得逐个点开才知道
 * 方法长什么样。这里直接在行内贴出定义行 + 紧接着的几行真实代码，扫一眼就能
 * 判断是不是要找的方法。行内定高靠 CSS 截断，超出的部分用省略号提示。
 *
 * 指向型函数用 previewTarget：贴 import 语句没有信息量，给目标模块的内容才有。
 *
 * @param {object} fn 函数记录
 * @param {number} maxLines 预览行数（默认 3，已内置在 preview 里，仅兜底生效）
 * @returns {string} 预览源码（可能以 … 结尾）
 */
export function previewCode(fn, maxLines = 3) {
  if (fn?.preview) return fn.preview
  if (fn?.target) return previewTarget(fn)
  const lines = String(fn?.code || '').split('\n')
  if (lines.length <= maxLines) return lines.join('\n')
  return `${lines.slice(0, maxLines).join('\n')}\n…`
}
