/**
 * lib/legacy/kit/functionRunner.js · 函数真源码的**静态导入表**
 * ===============================================================
 * 为什么单独一个文件：
 *   在线试跑要拿到函数本体，而 Vite 的静态分析**只认字面量 import**——
 *   `import(\`@components/Utils/${name}\`)` 会被原样留到运行期，
 *   构建后必然 404。所以每个模块必须显式 import 一遍。
 *
 * 这个表同时也是「哪些函数真的存在于本站」的证据：
 *   表里有的名字 = 站内真有的；表里没有 = 清单写了但站内没有（要如实标注）。
 *
 * ⚠ 导入路径用**别名**（@components/…）而不是 '../../../components/…'：
 *   别名是全项目唯一真源（scripts/aliases.mjs），而 src 下不允许出现
 *   两层以上的相对引用（tests/unit/alias.test.mjs 会拦）。
 *   Node 侧由 scripts/alias-loader.mjs 解析，Vite 侧由 resolve.alias 解析。
 *
 * ⚠ 表里收的是**模块**（不是函数）：模块级 import 不产生副作用，
 *   所以 Hook 模块也在表内——Hook 不能脱离组件试跑，但「它真的存在」
 *   这件事本身需要能被证实。
 */
import * as arrayMod from '@components/Utils/array.js'
import * as asyncMod from '@components/Utils/async.js'
import * as collectionMod from '@components/Utils/collection.js'
import * as colorMod from '@components/Utils/color.js'
import * as dateExtraMod from '@components/Utils/dateExtra.js'
import * as dateMod from '@components/Utils/date.js'
import * as domMod from '@components/Utils/dom.js'
import * as downloadMod from '@components/Utils/download.js'
import * as envMod from '@components/Utils/env.js'
import * as formatMod from '@components/Utils/format.js'
import * as numberMod from '@components/Utils/number.js'
import * as objectPathMod from '@components/Utils/objectPath.js'
import * as storageMod from '@components/Utils/storage.js'
import * as stringMod from '@components/Utils/string.js'
import * as treeMod from '@components/Utils/tree.js'
import * as urlMod from '@components/Utils/url.js'
import * as useBrowserMod from '@components/Utils/useBrowser.js'
import * as useDomMod from '@components/Utils/useDom.js'
import * as useEventKitMod from '@components/Utils/useEventKit.js'
import * as useFreqMod from '@components/Utils/useFreq.js'
import * as useStateKitMod from '@components/Utils/useStateKit.js'
import * as useStorageMod from '@components/Utils/useStorage.js'
import * as useTimingMod from '@components/Utils/useTiming.js'
import * as useWatermarkMod from '@components/Utils/useWatermark.js'
import * as validateMod from '@components/Utils/validate.js'

/**
 * 模块 → 命名空间对象。
 *
 * ⚠ 键是**模块路径**（与 functionSources.js 里的 module 字段一致），
 *   值是该模块的真实导出。
 */
export const FUNCTION_MODULES = {
  '@components/Utils/array.js': arrayMod,
  '@components/Utils/async.js': asyncMod,
  '@components/Utils/collection.js': collectionMod,
  '@components/Utils/color.js': colorMod,
  '@components/Utils/date.js': dateMod,
  '@components/Utils/dateExtra.js': dateExtraMod,
  '@components/Utils/dom.js': domMod,
  '@components/Utils/download.js': downloadMod,
  '@components/Utils/env.js': envMod,
  '@components/Utils/format.js': formatMod,
  '@components/Utils/number.js': numberMod,
  '@components/Utils/objectPath.js': objectPathMod,
  '@components/Utils/storage.js': storageMod,
  '@components/Utils/string.js': stringMod,
  '@components/Utils/tree.js': treeMod,
  '@components/Utils/url.js': urlMod,
  '@components/Utils/useBrowser.js': useBrowserMod,
  '@components/Utils/useDom.js': useDomMod,
  '@components/Utils/useEventKit.js': useEventKitMod,
  '@components/Utils/useFreq.js': useFreqMod,
  '@components/Utils/useStateKit.js': useStateKitMod,
  '@components/Utils/useStorage.js': useStorageMod,
  '@components/Utils/useTiming.js': useTimingMod,
  '@components/Utils/useWatermark.js': useWatermarkMod,
  '@components/Utils/validate.js': validateMod,
}

/**
 * 取函数的真实实现。
 *
 * @param {string} module 模块路径
 * @param {string} name 函数名
 * @returns {Function|null} 函数本体（取不到返回 null）
 */
export function getFunctionImpl(module, name) {
  const ns = FUNCTION_MODULES[module]
  if (!ns) return null
  const fn = ns[name]
  return typeof fn === 'function' ? fn : null
}

/**
 * 试跑用例：函数名 → 默认参数与预期结果说明。
 *
 * ── 参数写法（口径只有这一条，别自创）────────────────────────
 *   `args` 是**一段 JS 表达式文本**，求值结果就是**参数数组**：
 *   第 n 个元素 = 函数的第 n 个形参。
 *
 *   例：chunk(arr, size)      → args: '[[1,2,3,4], 2]'
 *       compact(arr)           → args: '[[1, null, 2]]'   ← 单个数组形参要再包一层
 *
 *   ⚠ 之前写成 '[1, null, 2]' 会被当成「三个形参」，
 *     于是 compact(1, null, 2) 报 "arr.filter is not a function"——
 *     「在线试跑」按钮点了就报错，等于没有。口径统一后才逐条验证通过。
 *
 * ── 回调形参 ────────────────────────────────────────────────────
 *   页面里会把函数型实参换成**恒等替身** `(v) => v`，
 *   既不丢参数，也不执行任何副作用。
 *
 * ── 副作用函数不入表 ────────────────────────────────────────────
 *   exportCsv 会真的触发浏览器下载、downloadBlob 会碰 DOM——
 *   这些只在页面上展示源码，不提供「执行」。
 *
 * ⚠ 参数是纯数据（不访问外部网络）；Promise 与函数返回值如实标注。
 */
export const RUN_CASES = {
  /* ---------------- array.js ---------------- */
  chunk: { args: '[[1,2,3,4], 2]', expect: '分块后的二维数组' },
  compact: { args: '[[1, null, 2, undefined, 3]]', expect: '去掉空值的数组' },
  countBy: { args: "[[{t:'a'},{t:'b'},{t:'a'}], 't']", expect: '按 t 计数' },
  difference: { args: '[[1,2,3],[2,4]]', expect: '差集' },
  intersection: { args: '[[1,2,3],[2,4]]', expect: '交集' },
  move: { args: '[[1,2,3], 0, 2]', expect: '移动后的数组' },
  range: { args: '[1, 5]', expect: '区间数组' },
  sample: { args: '[[1,2,3,4,5], 2]', expect: '随机取的 2 个' },
  shuffle: { args: '[[1,2,3,4,5]]', expect: '洗牌后的数组（每次不同）' },
  sumBy: { args: "[[{n:3},{n:1}], 'n']", expect: '按 n 求和' },
  union: { args: '[[1,2],[2,3]]', expect: '并集' },

  /* ---------------- collection.js ---------------- */
  arrayToObject: { args: "[[{k:'a',v:1}], 'k']", expect: '转成对象' },
  deepClone: { args: '[[{a:1,b:{c:2}}]]', expect: '深拷贝结果' },
  deepMerge: { args: '[{a:1},{b:2}]', expect: '深度合并结果' },
  flatten: { args: '[[[1,2],[3]]]', expect: '扁平化数组' },
  groupBy: { args: "[[{t:'a'},{t:'b'},{t:'a'}], 't']", expect: '按 t 分组' },
  isDef: { args: '[1]', expect: '是否有定义' },
  isEmpty: { args: '[{}]', expect: '是否为空' },
  omit: { args: "[{a:1,b:2}, ['a']]", expect: '去掉 a 字段' },
  pick: { args: "[{a:1,b:2}, ['a']]", expect: '挑出 a 字段' },
  safeJsonParse: { args: "['{\"a\":1}']", expect: '解析结果' },
  sortBy: { args: "[[{n:3},{n:1}], 'n']", expect: '按 n 升序' },
  unique: { args: '[[1, 2, 2, 3, 1]]', expect: '去重后的数组' },

  /* ---------------- objectPath.js ---------------- */
  get: { args: "[{a:{b:2}}, 'a.b']", expect: '按路径取值' },
  set: { args: "[{a:1}, 'b', 2]", expect: '按路径写值' },
  has: { args: "[{a:1}, 'a']", expect: '路径是否存在' },
  invert: { args: '[{a:1}]', expect: '键值互换' },
  mapValues: { args: '[{a:1}, (v) => v * 2]', expect: '值映射后的对象' },

  /* ---------------- number.js ---------------- */
  avg: { args: '[[1,2,3]]', expect: '平均值' },
  clamp: { args: '[120, 0, 100]', expect: '夹到区间内' },
  formatDuration: { args: '[65000]', expect: '中文时长' },
  inRange: { args: '[5, 0, 10]', expect: '是否在区间内' },
  median: { args: '[[1,2,3,4]]', expect: '中位数' },
  percentOf: { args: '[1, 4, 1]', expect: '百分比数值' },
  roundTo: { args: '[3.14159, 2]', expect: '保留两位小数' },
  sum: { args: '[[1,2,3]]', expect: '合计' },

  /* ---------------- string.js ---------------- */
  camelToKebab: { args: "['helloWorld']", expect: 'kebab-case' },
  capitalize: { args: "['hello']", expect: '首字母大写' },
  escapeHtml: { args: "['<b>x</b>']", expect: '转义后的字符串' },
  escapeRegExp: { args: "['a.b*c']", expect: '转义正则元字符' },
  hexToRgba: { args: "['#1677ff', 0.5]", expect: 'rgba 字符串' },
  initials: { args: "['张三']", expect: '首字（中文取前两字）' },
  kebabToCamel: { args: "['hello-world']", expect: 'camelCase' },
  randomId: { args: "['row']", expect: '带前缀的随机 id' },
  randomInt: { args: '[1, 100]', expect: '区间内的随机整数' },
  randomPick: { args: "[['a','b']]", expect: '随机取的一个元素' },
  slugify: { args: "['Hello World']", expect: 'slug 字符串' },
  toHalfWidth: { args: "['ＡＢＣ']", expect: '转成半角' },
  trimAll: { args: "['  a  b  ']", expect: '去首尾空白并压中间空格' },
  truncate: { args: "['abcdefghij', 5]", expect: '截断后的字符串' },
  wordCount: { args: "['hello world']", expect: '词数' },

  /* ---------------- validate.js ---------------- */
  isChinese: { args: "['中文']", expect: '是否含中文' },
  isEmail: { args: "['a@b.com']", expect: '是否为邮箱' },
  isIdCard: { args: "['110101199001011234']", expect: '是否为身份证' },
  isNumeric: { args: "['123']", expect: '是否为数字' },
  isPhone: { args: "['13800000000']", expect: '是否为手机号' },
  isUrl: { args: "['https://example.com']", expect: '是否为 URL' },

  /* ---------------- format.js ---------------- */
  formatFileSize: { args: '[1048576]', expect: '可读的字节数' },
  formatPercent: { args: '[0.256, 1]', expect: '百分比字符串' },
  formatThousands: { args: '[1234567]', expect: '千分位字符串' },
  mask: { args: "['13800000000']", expect: '脱敏后的字符串' },

  /* ---------------- color.js ---------------- */
  colorFromString: { args: "['#1677ff']", expect: '颜色对象' },
  contrastColor: { args: "['#ffffff']", expect: '对比色' },

  /* ---------------- url.js ---------------- */
  parseQuery: { args: "['?a=1&b=2']", expect: '解析后的对象' },
  stringifyQuery: { args: '[{a:1,b:2}]', expect: '查询串' },

  /* ---------------- tree.js ---------------- */
  arrayToTree: { args: '[[{id:1,parentId:null},{id:2,parentId:1}]]', expect: '树形结构' },
  findTreeNode: { args: '[[{id:1,children:[{id:2}]}], 2]', expect: '命中的节点' },
  treeToArray: { args: '[[{id:1,children:[{id:2}]}]]', expect: '扁平数组' },

  /* ---------------- date.js ---------------- */
  diffDays: { args: "['2026-01-01', '2026-01-15']", expect: '相差天数' },
  formatDate: { args: "['2026-01-15', 'YYYY-MM-DD']", expect: '格式化日期' },
  formatRelativeTime: { args: "['2026-01-15']", expect: '相对时间文案' },

  /* ---------------- async.js ---------------- */
  debounce: { args: '[(v) => v, 300]', expect: '（返回防抖后的函数，本页不触发副作用）' },
  retry: { args: '[(v) => v, { times: 1 }]', expect: '（返回 Promise，重试一次即返回）' },
  sleep: { args: '[10]', expect: '（返回 Promise，本页不等待）' },
  throttle: { args: '[(v) => v, 300]', expect: '（返回节流后的函数，本页不触发副作用）' },

  /* ---------------- dom.js / env.js ---------------- */
  classNames: { args: "['a', { b: true, c: false }]", expect: '拼接后的类名' },
  isAndroid: { args: '[]', expect: '当前 UA 是否 Android' },
  isIOS: { args: '[]', expect: '当前 UA 是否 iOS' },
  isMobile: { args: '[]', expect: '当前 UA 是否移动端' },
  isWeixin: { args: '[]', expect: '当前 UA 是否微信内置浏览器' },
}

/**
 * 该函数能不能在本页试跑。
 *
 * @param {object} src 函数源档案
 * @returns {boolean} 可否试跑
 */
export function isRunnable(src) {
  if (!src) return false
  if (src.hook) return false
  if (!RUN_CASES[src.name]) return false
  return Boolean(getFunctionImpl(src.module, src.name))
}
