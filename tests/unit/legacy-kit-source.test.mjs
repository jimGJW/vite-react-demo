/**
 * legacy-kit-source.test.mjs · 「方法与函数必须有真实现」的守卫
 * ===============================================================
 * 用户原话：「你现在很多组件功能，function 都只有注释，没有具体实现」。
 *
 * 这条诉求背后是不变量，必须钉死：
 *  1. 清单里的每个函数都**真的有源码**——不是名字标签，是函数本体；
 *  2. 源码抽取没有**被截断**（括号配平、函数体完整）；
 *  3. 源码里的函数名与清单登记的名字**一致**（别抽错函数）；
 *  4. 清单里点名的函数在**模块里真的导出了**（不许写不存在的东西）；
 *  5. 每条工程方法都配了一段**最小可运行实现**；
 *  6. 方法的站内落点文件**真的存在**；
 *  7. 试跑用例指向的函数**真的能取到**（在线试跑不是摆设）。
 */
import { eq, ok } from './harness.mjs'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import {
  FUNCTION_SOURCES,
  FUNCTION_SOURCE_BY_KEY,
  FUNCTION_SOURCE_TOTAL,
  getFunctionSource,
} from '../../src/lib/legacy/kit/functionSources.js'
import {
  LEGACY_METHODS,
} from '../../src/lib/legacy/kit/methods.js'
import {
  METHOD_CODE,
  METHOD_CODE_IDS,
  getMethodCode,
  summarizeMethodCode,
} from '../../src/lib/legacy/kit/methodCode.js'
import {
  FUNCTION_MODULES,
  RUN_CASES,
  getFunctionImpl,
  isRunnable,
} from '../../src/lib/legacy/kit/functionRunner.js'
import {
  LEGACY_FUNCTION_TOTAL,
  LEGACY_FUNCTION_GROUPS,
  summarizeLegacyFunctions,
} from '../../src/lib/legacy/kit/functions.js'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')

/**
 * 判断一段实现代码「像不像能跑的代码」。
 *
 * ⚠ 按语言分别判定：scss 里没有 function / export，
 *   用 JS 的正则去卡它会误报（曾经把 theme-vars 判成不可运行）。
 *
 * @param {string} code 实现代码
 * @param {string} lang 语言标记
 * @returns {boolean} 是否像可运行代码
 */
function looksRunnable(code, lang) {
  const text = String(code || '')
  if (lang === 'scss' || lang === 'css') {
    /* 样式表：必须有变量定义 + 选择器块 */
    return /--[\w-]+\s*:/.test(text) && /\{/.test(text)
  }
  if (lang === 'jsx') {
    /* JSX：组件函数或箭头函数 + return */
    return /(function\s+\w+|export\s+default|=>)/.test(text) && /return\s*[(<{]/.test(text)
  }
  /* js / ts：函数定义、导出或箭头函数任一即可 */
  return /function\s+\w+|export\s+(const|function|default|async)|=>/.test(text)
}

/**
 * 括号配平检查。
 *
 * ⚠ 不能用「先剥字符串再数括号」的做法——源码里有正则字面量
 *   （如 /[&<>"']/g），里面的引号会被误当成字符串起始，
 *   把一段**完全正确**的源码判成不配平（escapeHtml 就踩过这个坑）。
 *   所以这里逐字符扫描：注释 / 字符串 / 模板串 / 正则全部跳过。
 *
 * @param {string} code 源码
 * @returns {boolean} 是否配平
 */
function balanced(code) {
  const s = String(code || '')
  let round = 0
  let curly = 0
  let square = 0
  let i = 0
  /* 上一个「有效」字符——用来判断 '/' 是除号还是正则起始 */
  let prev = ''
  /* 上一个标识符——return / typeof 这类关键字后面必然是表达式，正则也算 */
  let prevWord = ''

  /* 这些关键字后面出现的 '/' 一定是正则，不是除号 */
  const REGEX_KEYWORDS = new Set([
    'return', 'typeof', 'instanceof', 'in', 'of', 'new', 'delete',
    'void', 'case', 'do', 'else', 'yield', 'await', 'throw',
  ])

  while (i < s.length) {
    const c = s[i]
    const next = s[i + 1]

    /* 行注释 */
    if (c === '/' && next === '/') {
      while (i < s.length && s[i] !== '\n') i += 1
      continue
    }
    /* 块注释 */
    if (c === '/' && next === '*') {
      i += 2
      while (i < s.length && !(s[i] === '*' && s[i + 1] === '/')) i += 1
      i += 2
      continue
    }
    /* 标识符 / 关键字 */
    if (/[A-Za-z_$]/.test(c)) {
      let j = i
      while (j < s.length && /[A-Za-z0-9_$]/.test(s[j])) j += 1
      prevWord = s.slice(i, j)
      prev = 'x'
      i = j
      continue
    }
    /* 字符串 / 模板串 */
    if (c === '"' || c === "'" || c === '`') {
      const quote = c
      i += 1
      while (i < s.length) {
        if (s[i] === '\\') {
          i += 2
          continue
        }
        if (s[i] === quote) break
        i += 1
      }
      i += 1
      prev = 'x'
      prevWord = ''
      continue
    }
    /* 正则字面量：前一个有效字符决定 '/' 的含义 */
    if (
      c === '/' &&
      (/[(,=:[!&|?{};+\-*%~^<>]/.test(prev) ||
        REGEX_KEYWORDS.has(prevWord))
    ) {
      i += 1
      let inClass = false
      while (i < s.length) {
        if (s[i] === '\\') {
          i += 2
          continue
        }
        if (s[i] === '[') inClass = true
        else if (s[i] === ']') inClass = false
        else if (s[i] === '/' && !inClass) break
        else if (s[i] === '\n') break
        i += 1
      }
      i += 1
      while (i < s.length && /[a-z]/.test(s[i])) i += 1
      prev = 'x'
      prevWord = ''
      continue
    }

    if (c === '(') round += 1
    else if (c === ')') round -= 1
    else if (c === '{') curly += 1
    else if (c === '}') curly -= 1
    else if (c === '[') square += 1
    else if (c === ']') square -= 1

    if (round < 0 || curly < 0 || square < 0) return false
    if (!/\s/.test(c)) {
      prev = c
      prevWord = ''
    }
    i += 1
  }
  return round === 0 && curly === 0 && square === 0
}

export default [
  /* ================= 1. 函数必须有真源码 ================= */

  ['括号配平检查本身能识别截断（守卫不能是摆设）', () => {
    ok(balanced('export function f(a) { if (a) { return (1) } }'), '完整源码被判为不配平')
    ok(!balanced('export function f(a) { if (a) { return (1) }'), '截断源码没被抓出来')
    ok(!balanced('export function f(a) { return 1'), '截断源码没被抓出来')
    ok(!balanced('export function f(a) { return [1, 2 }'), '括号错配没被抓出来')
    /* 正则字面量里的引号 / 反引号不能被当成字符串起始 */
    ok(
      balanced("export const e = (s) => String(s).replace(/[&<>\"']/g, (c) => ({ '&': '&amp;' }[c]))"),
      '含正则的源码被误判为不配平',
    )
    ok(
      balanced("export function isEmail(v) { return /^[\\w.!#$%&'*+/=?^`{|}~-]+@x$/.test(String(v ?? '')) }"),
      '含反引号正则的源码被误判为不配平',
    )
  }],

  ['函数清单里的每个函数都有真源码', () => {
    ok(FUNCTION_SOURCES.length > 0, '函数源码清单为空')
    eq(FUNCTION_SOURCES.length, FUNCTION_SOURCE_TOTAL, '函数源码总数不符')

    for (const f of FUNCTION_SOURCES) {
      ok(f.code && f.code.trim(), `${f.side}:${f.name} 没有源码内容`)
      ok(f.name, '源码档案缺函数名')
      ok(f.module, `${f.name} 缺模块路径`)
      ok(f.file, `${f.name} 缺源文件路径`)
      ok(f.lines > 0, `${f.name} 行数为 0`)
      ok(f.startLine > 0 && f.endLine >= f.startLine, `${f.name} 的行号区间异常`)
    }
  }],

  ['函数源码没有被截断（括号配平 + 有函数体）', () => {
    for (const f of FUNCTION_SOURCES) {
      ok(balanced(f.decl), `${f.side}:${f.name} 的源码括号不配平——抽取被截断了`)
      /* 函数体形态二选一：块体（{…}）或箭头函数表达式体（=> expr）。
         两者都是「真实现」；只有签名没有体的才是「只有注释」。 */
      if (f.bodyKind === 'block') {
        ok(
          f.code.includes('{') && f.code.includes('}'),
          `${f.side}:${f.name} 标注为块体却没有花括号`,
        )
      } else {
        ok(
          f.code.includes('=>') && f.code.replace(/=>.*/s, '').trim().length > 0,
          `${f.side}:${f.name} 标注为表达式体却没有箭头函数`,
        )
      }
      /* 函数名必须出现在源码里（别抽错函数） */
      ok(
        f.decl.includes(f.name),
        `${f.side}:${f.name} 的源码里没有出现函数名——抽错了`,
      )
    }
  }],

  ['源码里的函数名与登记名一致', () => {
    for (const f of FUNCTION_SOURCES) {
      /* 声明片段第一行必须是「带函数名的声明」——
         箭头函数写成 (arr = []) => … 时名字会丢，所以统一用 decl 判定。 */
      const firstLine = (f.decl || '').split('\n')[0] || ''
      ok(
        firstLine.includes(f.name),
        `${f.side}:${f.name} 的首行不含函数名：${firstLine}`,
      )
      /* 且必须是「声明」形态，不是裸表达式 */
      ok(
        /^\s*export\s/.test(f.decl),
        `${f.side}:${f.name} 的声明片段不是 export 开头：${firstLine}`,
      )
    }
  }],

  ['按 key 反查函数源码可用', () => {
    const first = FUNCTION_SOURCES[0]
    const hit = getFunctionSource(first.side, first.module, first.name)
    ok(hit, '按 (side, module, name) 反查失败')
    eq(hit.name, first.name, '反查到的函数名不符')

    /* 不存在的函数返回 null，不抛错 */
    eq(getFunctionSource('react', 'x.js', '__nope__'), null, '未知函数应返回 null')
  }],

  /* ================= 2. 清单与模块导出一致 ================= */

  ['清单点名的函数在模块里真的导出了', () => {
    /* React 侧：清单里的每个函数都必须在 FUNCTION_MODULES 里能取到实现。
       ⚠ 这条只查 React 侧（Vue 侧在子应用里，主站取不到）。 */
    const reactFns = FUNCTION_SOURCES.filter((f) => f.side === 'react')
    ok(reactFns.length > 0, 'React 侧没有函数源码')
    for (const f of reactFns) {
      ok(
        f.module in FUNCTION_MODULES,
        `模块 ${f.module} 没进站内导入表——清单写了但站内取不到`,
      )
      const impl = getFunctionImpl(f.module, f.name)
      ok(
        typeof impl === 'function',
        `模块 ${f.module} 里没有导出 ${f.name}（清单写了但站内没有）`,
      )
    }
  }],

  ['两侧函数清单与真实源码数量对齐', () => {
    const groups = summarizeLegacyFunctions()
    eq(groups.length, LEGACY_FUNCTION_GROUPS.length, '函数分组数与清单不符')

    /* 分组里点名的函数都要能取到真源码 */
    let missing = 0
    for (const g of groups) {
      for (const side of ['react', 'vue']) {
        const spec = g[side]
        if (!spec) continue
        for (const fn of spec.fns) {
          const src = getFunctionSource(side, spec.module, fn)
          if (!src) missing += 1
        }
      }
    }
    eq(missing, 0, '有函数在清单里但取不到真源码')

    /* 每一侧的「清单点名的唯一函数数」不得超过该侧真实源码数 */
    for (const side of ['react', 'vue']) {
      const named = new Set()
      for (const g of LEGACY_FUNCTION_GROUPS) {
        const spec = g[side]
        if (!spec) continue
        for (const fn of spec.fns) named.add(`${spec.module}#${fn}`)
      }
      const extracted = FUNCTION_SOURCES.filter((f) => f.side === side).length
      ok(
        named.size <= extracted,
        `${side} 侧清单点了 ${named.size} 个函数，但只抽到 ${extracted} 个真源码`,
      )
    }

    /* 清单总数（按分组登记的口径）不应超过真源码总数 */
    ok(
      LEGACY_FUNCTION_TOTAL <= FUNCTION_SOURCES.length,
      `清单登记 ${LEGACY_FUNCTION_TOTAL} 条，真源码只有 ${FUNCTION_SOURCES.length} 条`,
    )
  }],

  /* ================= 3. 工程方法必须有可运行实现 ================= */

  ['每条工程方法都配了最小可运行实现', () => {
    eq(METHOD_CODE_IDS.length, LEGACY_METHODS.length, '方法数与实现数不符')

    for (const m of LEGACY_METHODS) {
      const code = getMethodCode(m.id)
      ok(code, `方法 ${m.id}（${m.name}）没有实现代码`)
      if (!code) continue
      ok(code.code && code.code.trim().length > 20, `方法 ${m.id} 的实现代码过短`)
      ok(code.lang, `方法 ${m.id} 缺语言标记`)
      ok(
        looksRunnable(code.code, code.lang),
        `方法 ${m.id} 的实现不像可运行代码（lang=${code.lang}）`,
      )
    }
  }],

  ['方法的站内落点文件真的存在', () => {
    for (const m of LEGACY_METHODS) {
      const code = getMethodCode(m.id)
      if (!code || !code.runtime) continue
      const file = code.runtime.file
      ok(file, `方法 ${m.id} 缺落点文件`)
      const abs = path.join(ROOT, file)
      ok(fs.existsSync(abs), `方法 ${m.id} 的落点文件不存在：${file}`)
    }
  }],

  ['方法实现摘要自洽', () => {
    const sum = summarizeMethodCode()
    ok(sum.total > 0, '方法实现总数为 0')
    eq(sum.total, METHOD_CODE_IDS.length, '方法实现摘要与实际不符')
    eq(sum.withCode, METHOD_CODE_IDS.length, '有方法没配实现')
    eq(sum.withCode, LEGACY_METHODS.length, '方法清单与实现数量对不上')
    ok(sum.tryable <= sum.withCode, '可试跑数超过了有实现的数')
    /* 可试跑的方法必须有真实落点文件 */
    for (const m of LEGACY_METHODS) {
      const c = getMethodCode(m.id)
      if (c && c.tryable) {
        ok(c.runtime && c.runtime.file, `可试跑方法 ${m.id} 缺落点文件`)
      }
    }
  }],

  /* ================= 4. 在线试跑可用 ================= */

  ['试跑用例指向的函数真的能取到实现', () => {
    const names = Object.keys(RUN_CASES)
    ok(names.length > 0, '没有登记任何试跑用例')

    for (const name of names) {
      /* 至少要有一个模块里存在这个函数 */
      const mods = Object.keys(FUNCTION_MODULES)
      const found = mods.some((m) => typeof getFunctionImpl(m, name) === 'function')
      ok(found, `试跑用例 ${name} 在站内找不到实现`)
    }
  }],

  ['试跑用例的参数是合法表达式（求值结果是参数数组）', () => {
    for (const [name, c] of Object.entries(RUN_CASES)) {
      ok(c.args, `试跑用例 ${name} 缺默认参数`)
      ok(c.expect, `试跑用例 ${name} 缺预期说明`)
      /* 参数文本必须是可解析的表达式 */
      let parsed = null
      try {
        parsed = new Function(`return (${c.args})`)()
      } catch {
        ok(false, `试跑用例 ${name} 的参数不是合法表达式：${c.args}`)
        continue
      }
      ok(parsed !== undefined, `试跑用例 ${name} 的参数求值为 undefined`)
      /* 口径：求值结果就是**参数数组**（第 n 个元素 = 第 n 个形参） */
      ok(
        Array.isArray(parsed),
        `试跑用例 ${name} 的参数求值不是数组——参数列表口径不一致`,
      )
    }
  }],

  ['试跑用例真的能跑通（不抛错、不返回 undefined）', () => {
    /* ⚠ 这条是「在线试跑」能不能用的底线：
       按钮点了就报错的试跑，等于没有试跑。
       （曾经 compact / groupBy / sum 等 10 个用例把数组当成了形参列表，
         点一下就 "arr.filter is not a function"。） */
    const mods = Object.keys(FUNCTION_MODULES)
    for (const [name, c] of Object.entries(RUN_CASES)) {
      const hosts = mods.filter((m) => typeof getFunctionImpl(m, name) === 'function')
      ok(hosts.length > 0, `试跑用例 ${name} 在站内找不到实现`)

      const parsed = new Function(`return (${c.args})`)()
      const args = (Array.isArray(parsed) ? parsed : [parsed]).map((a) =>
        typeof a === 'function' ? (v) => v : a,
      )

      for (const m of hosts) {
        let out
        try {
          out = getFunctionImpl(m, name)(...args)
        } catch (e) {
          ok(false, `试跑用例 ${name}（${m}）执行报错：${e.message}`)
          continue
        }
        ok(
          out !== undefined,
          `试跑用例 ${name}（${m}）返回 undefined——参数口径不对`,
        )
      }
    }
  }],

  ['可试跑判定与登记一致', () => {
    for (const f of FUNCTION_SOURCES.filter((x) => x.side === 'react')) {
      const runnable = isRunnable(f)
      if (f.hook) {
        eq(runnable, false, `Hook ${f.name} 不该被判为可试跑`)
      }
      /* 非 Hook 且登记了用例 → 必须真的能取到实现 */
      if (RUN_CASES[f.name]) {
        eq(runnable, true, `${f.name} 登记了用例却判为不可试跑`)
      }
    }
  }],

  /* ================= 5. 零泄漏 ================= */

  ['真源码与实现代码零外链', () => {
    for (const f of FUNCTION_SOURCES) {
      ok(
        !/https?:\/\/(?!localhost|127\.0\.0\.1)/i.test(f.code),
        `${f.name} 的源码里出现了外链`,
      )
    }
    for (const id of METHOD_CODE_IDS) {
      const code = getMethodCode(id)
      ok(
        !/https?:\/\/(?!localhost|127\.0\.0\.1)/i.test(code.code),
        `方法 ${id} 的实现里出现了外链`,
      )
    }
  }],
]
