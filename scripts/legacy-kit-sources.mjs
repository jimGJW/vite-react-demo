/**
 * legacy-kit-sources.mjs · 抽取「真实函数实现源码」生成器
 * ===============================================================
 * 用户诉求：「你现在很多组件功能，function 都只有注释，没有具体实现」。
 *
 * 问题根因：
 *   旧的一轮里，kit/functions.js 只登记了「函数名 + 所在模块路径」，
 *   界面上也只有一串函数名标签——**看不到函数本体**。
 *   也就是说：清单是「注释」，不是「实现」。
 *
 * 本脚本解决它：
 *   1. 扫描两侧真源（React: src/components/Utils/*.js；
 *      Vue: micro-apps/vue-app/src/utils/index.js）；
 *   2. 用 AST 精确定位每个导出函数的**完整源码**（含前置 JSDoc、
 *      参数默认值、函数体），而不是靠正则猜；
 *   3. 输出 src/lib/legacy/kit/functionSources.js（生成物），
 *      页面据此展示真源码，并支持在线试跑。
 *
 * 为什么用 AST 而不是正则：
 *   正则无法可靠区分「函数结束」与「函数体里嵌套的箭头函数 / 对象字面量」，
 *   抽出来的代码会截断——那就又变成「只有注释」了。
 *   @babel/parser 是项目 devDependencies 里已有的依赖（经 babel 工具链引入），
 *   不新增任何依赖。
 *
 * ⚠ 生成物勿手改：改抽取规则请改本脚本后重跑。
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

/* @babel/parser 在 node_modules 里可达（eslint / vite 工具链引入） */
const { parse } = require('@babel/parser')

/* ------------------------------------------------------------------ *
 * 真源清单
 * ------------------------------------------------------------------ */

/**
 * 两侧真源。
 *
 * side 决定在界面上归到 React 主站还是 Vue 子应用；
 * module 是界面上展示的模块路径（与 kit/functions.js 的口径一致）；
 * file 是仓库内真实路径。
 */
const SOURCES = [
  {
    side: 'react',
    dir: 'src/components/Utils',
    modulePrefix: '@components/Utils/',
    lang: 'js',
  },
  {
    side: 'vue',
    file: 'micro-apps/vue-app/src/utils/index.js',
    module: 'src/utils/index.js',
    lang: 'js',
  },
]

/* ------------------------------------------------------------------ *
 * AST 抽取
 * ------------------------------------------------------------------ */

/**
 * 取一个节点的源码文本。
 * @param {string} code 整个文件源码
 * @param {{start:number,end:number}} node AST 节点
 * @returns {string} 源码片段
 */
function slice(code, node) {
  return code.slice(node.start, node.end)
}

/**
 * 找出某个导出声明前面紧邻的注释块（JSDoc / 行注释 / 块注释）。
 *
 * 只认「紧挨着」的注释：中间隔了空行就当作没有，
 * 避免把文件头部的总注释误挂到某个函数头上。
 *
 * @param {string} code 文件源码
 * @param {number} start 声明起始偏移
 * @returns {string} 注释源码（含注释符），没有则空串
 */
function leadingComment(code, start) {
  /* 往前找：跳过空白与换行 */
  let i = start - 1
  while (i >= 0 && /\s/.test(code[i])) i -= 1
  if (i < 0) return ''

  /* 块注释（含 JSDoc） */
  if (code[i] === '/' && code[i - 1] === '*') {
    const open = code.lastIndexOf('/*', i - 1)
    if (open < 0) return ''
    /* 注释块内部不能夹空行，否则不是「紧邻」 */
    const between = code.slice(open + 2, i - 1)
    if (/\n\s*\n/.test(between)) return ''
    return code.slice(open, i + 1)
  }

  /* 行注释：向上收集连续的 // 行 */
  const lines = []
  let cursor = i
  while (cursor >= 0) {
    const lineEnd = code.lastIndexOf('\n', cursor)
    const lineStart = lineEnd + 1
    const line = code.slice(lineStart, cursor + 1)
    if (!/^\s*\/\//.test(line)) break
    lines.unshift(line)
    cursor = lineStart - 1
    if (code[cursor] === undefined) break
  }
  if (!lines.length) return ''
  return lines.join('\n')
}

/**
 * 从一个导出声明节点上取出「可调用的实现节点」。
 *
 * 形态有四种：
 *   export function foo() {}          → FunctionDeclaration
 *   export async function foo() {}    → FunctionDeclaration
 *   export const foo = function() {}  → FunctionExpression
 *   export const foo = () => {}       → ArrowFunctionExpression
 *   export const foo = 42             → 常量（不是函数，跳过）
 *
 * @param {object} decl ExportNamedDeclaration
 * @returns {object|null} 实现节点
 */
function implementationOf(decl) {
  const d = decl.declaration
  if (!d) return null
  if (d.type === 'FunctionDeclaration') return d
  if (d.type === 'FunctionExpression' || d.type === 'ArrowFunctionExpression') return d
  return null
}

/**
 * 取出函数名。
 * @param {object} decl ExportNamedDeclaration
 * @returns {string} 名字（匿名时返回 ''）
 */
function nameOf(decl) {
  const d = decl.declaration
  if (!d) return ''
  if (d.id && d.id.name) return d.id.name
  /* const foo = () => {}  的名字在 VariableDeclarator.id 上 */
  if (d.type === 'VariableDeclaration') {
    const first = d.declarations[0]
    return first && first.id && first.id.name ? first.id.name : ''
  }
  return ''
}

/**
 * 从函数节点的参数列表生成「签名串」，例如 groupBy(list, keyFn)。
 *
 * 用源码切片而不是拼 AST，参数默认值（如 s = ''）能原样保留。
 *
 * @param {string} code 文件源码
 * @param {object} impl 函数节点
 * @returns {string} 签名
 */
function signatureOf(code, impl) {
  if (!impl.params || !impl.params.length) return '()'
  const parts = impl.params.map((p) => {
    /* 解构参数在源码里是 { a, b }，直接切出来 */
    if (p.type === 'ObjectPattern' || p.type === 'ArrayPattern') {
      return code.slice(p.start, p.end)
    }
    let s = code.slice(p.start, p.end)
    /* Rest 参数的 type 是 RestElement，start 已在 ... 之后 */
    if (p.type === 'RestElement') s = '...' + s
    return s
  })
  return `(${parts.join(', ')})`
}

/**
 * 判断函数体内是否用了 React Hook（use 开头的小写调用）。
 *
 * Hook 不能在页面里「试跑」（需要组件上下文），标出来避免误导。
 *
 * @param {object} impl 函数节点
 * @returns {boolean} 是否是 Hook
 */
function isHook(impl) {
  if (!impl.body || impl.body.type !== 'BlockStatement') return false
  let hook = false
  const walk = (node) => {
    if (!node || typeof node !== 'object' || hook) return
    if (Array.isArray(node)) {
      node.forEach(walk)
      return
    }
    if (node.type === 'CallExpression' && node.callee && node.callee.type === 'Identifier') {
      if (/^use[A-Z]/.test(node.callee.name)) hook = true
    }
    for (const key of Object.keys(node)) {
      if (key === 'loc' || key === 'start' || key === 'end') continue
      walk(node[key])
    }
  }
  walk(impl.body)
  return hook
}

/**
 * 解析一个文件，抽出所有导出的函数实现。
 *
 * @param {string} absPath 文件绝对路径
 * @param {string} code 文件源码
 * @returns {Array<object>} 函数条目
 */
function extractFrom(absPath, code) {
  let ast
  try {
    ast = parse(code, {
      sourceType: 'module',
      plugins: ['jsx', 'typescript', 'classProperties', 'optionalChaining', 'topLevelAwait'],
      errorRecovery: true,
    })
  } catch (err) {
    throw new Error(`解析失败 ${absPath}：${err.message}`)
  }

  const out = []
  for (const node of ast.program.body) {
    if (node.type !== 'ExportNamedDeclaration') continue
    const decl = node.declaration
    if (!decl) continue
    /* export { foo } / export default 都不是这里要的形式 */
    if (decl.type !== 'FunctionDeclaration' && decl.type !== 'VariableDeclaration') continue

    const name = nameOf({ declaration: decl })
    if (!name) continue

    /* const foo = () => {}：从 VariableDeclaration 里取实现 */
    let impl = null
    let fullStart = decl.start
    let fullEnd = decl.end
    if (decl.type === 'VariableDeclaration') {
      const first = decl.declarations[0]
      if (!first) continue
      const init = first.init
      if (!init) continue
      if (
        init.type !== 'FunctionExpression' &&
        init.type !== 'ArrowFunctionExpression'
      ) {
        continue
      }
      impl = init
      /* 源码从 export 关键字开始，到整个声明结束 */
      fullStart = node.start
      fullEnd = decl.end
    } else {
      impl = decl
      fullStart = node.start
      fullEnd = decl.end
    }

    const comment = leadingComment(code, fullStart)
    const body = slice(code, impl)
    /* 声明片段：从 export 关键字到函数实现结束——**一定含函数名**。
       之前只存函数体，箭头函数写成 `(arr = []) => arr.filter(Boolean)`，
       页面上看不到名字，等于「有实现却不知道是谁」。 */
    const declSrc = code.slice(fullStart, impl.end)
    const startLine = code.slice(0, fullStart).split('\n').length
    const endLine = code.slice(0, impl.end).split('\n').length

    out.push({
      name,
      file: path.relative(ROOT, absPath),
      lang: 'js',
      startLine,
      endLine,
      lines: endLine - startLine + 1,
      signature: signatureOf(code, impl),
      doc: comment,
      code: body,
      decl: declSrc,
      /* 函数体形态：block = 有花括号块体；expression = 箭头函数表达式体 */
      bodyKind: impl.body && impl.body.type === 'BlockStatement' ? 'block' : 'expression',
      full: `${comment ? comment + '\n' : ''}${declSrc}`,
      hook: isHook(impl),
    })
  }
  return out
}

/* ------------------------------------------------------------------ *
 * 主流程
 * ------------------------------------------------------------------ */

/**
 * 收集所有真源文件的函数条目。
 * @returns {Array<object>} 带 side / module 字段的条目
 */
function collect() {
  const all = []

  for (const src of SOURCES) {
    if (src.dir) {
      const dir = path.join(ROOT, src.dir)
      const files = fs
        .readdirSync(dir)
        .filter((f) => f.endsWith('.js') && f !== 'index.js' && f !== 'utils.js' && f !== 'hooks.js')
        .sort()
      for (const f of files) {
        const abs = path.join(dir, f)
        const code = fs.readFileSync(abs, 'utf8')
        for (const item of extractFrom(abs, code)) {
          all.push({
            ...item,
            side: src.side,
            module: src.modulePrefix + f,
          })
        }
      }
    } else {
      const abs = path.join(ROOT, src.file)
      const code = fs.readFileSync(abs, 'utf8')
      for (const item of extractFrom(abs, code)) {
        all.push({ ...item, side: src.side, module: src.module })
      }
    }
  }

  return all
}

/* ------------------------------------------------------------------ *
 * 输出
 * ------------------------------------------------------------------ */

/**
 * 把字符串安全地放进 JS 字面量。
 * @param {string} s 字符串
 * @returns {string} 字面量
 */
function lit(s) {
  return JSON.stringify(s)
}

/**
 * 生成 functionSources.js。
 * @param {Array<object>} items 函数条目
 * @returns {string} 文件内容
 */
function render(items) {
  const lines = []
  lines.push('/**')
  lines.push(' * lib/legacy/kit/functionSources.js · 两侧真源函数的**真实实现源码**（生成物，勿手改）')
  lines.push(' * ===============================================================')
  lines.push(' * 用户诉求：「很多组件功能、function 都只有注释，没有具体实现」。')
  lines.push(' *')
  lines.push(' * 本文件把 @components/Utils/*.js 与 micro-apps/vue-app/src/utils/index.js')
  lines.push(' * 里每个导出函数的**函数本体**原样抽出来，供 /legacy/methods 页面展示与试跑。')
  lines.push(' *')
  lines.push(' * 抽取用 @babel/parser 做 AST 定位（不是正则猜），所以：')
  lines.push(' *   - 参数默认值、函数体、嵌套箭头函数都完整；')
  lines.push(' *   - 不会把函数体里的对象字面量误判成函数结束。')
  lines.push(' *')
  lines.push(' * ⚠ 由 scripts/legacy-kit-sources.mjs 生成；改抽取规则请改脚本后重跑。')
  lines.push(' */')
  lines.push('')
  lines.push('/**')
  lines.push(' * 一个函数的完整档案。')
  lines.push(' * @typedef {object} FunctionSource')
  lines.push(' * @property {string} name 函数名')
  lines.push(' * @property {string} side 归属侧：react / vue')
  lines.push(' * @property {string} module 展示用的模块路径')
  lines.push(' * @property {string} file 仓库内真实路径')
  lines.push(' * @property {string} lang 语言')
  lines.push(' * @property {number} startLine 起始行')
  lines.push(' * @property {number} endLine 结束行')
  lines.push(' * @property {number} lines 行数')
  lines.push(' * @property {string} signature 签名（含默认值）')
  lines.push(' * @property {string} doc 前置注释原文')
  lines.push(' * @property {string} code 函数体源码')
  lines.push(' * @property {string} decl 完整声明源码（含 export 与函数名）')
  lines.push(' * @property {string} bodyKind 函数体形态：block / expression')
  lines.push(' * @property {string} full 带注释的完整声明源码')
  lines.push(' * @property {boolean} hook 是否是 React Hook（Hook 不能脱离组件试跑）')
  lines.push(' */')
  lines.push('')
  lines.push('/** 全部函数档案（按 side → module → name 排序） */')
  lines.push('export const FUNCTION_SOURCES = [')
  const sorted = [...items].sort((a, b) =>
    a.side === b.side ? a.module.localeCompare(b.module) || a.name.localeCompare(b.name) : a.side.localeCompare(b.side),
  )
  for (const it of sorted) {
    lines.push('  {')
    lines.push(`    name: ${lit(it.name)},`)
    lines.push(`    side: ${lit(it.side)},`)
    lines.push(`    module: ${lit(it.module)},`)
    lines.push(`    file: ${lit(it.file)},`)
    lines.push(`    lang: ${lit(it.lang)},`)
    lines.push(`    startLine: ${it.startLine},`)
    lines.push(`    endLine: ${it.endLine},`)
    lines.push(`    lines: ${it.lines},`)
    lines.push(`    signature: ${lit(it.signature)},`)
    lines.push(`    doc: ${lit(it.doc)},`)
    lines.push(`    code: ${lit(it.code)},`)
    lines.push(`    decl: ${lit(it.decl)},`)
    lines.push(`    bodyKind: ${lit(it.bodyKind)},`)
    lines.push(`    full: ${lit(it.full)},`)
    lines.push(`    hook: ${it.hook},`)
    lines.push('  },')
  }
  lines.push(']')
  lines.push('')
  lines.push('/** 查表键：side|module|name */')
  lines.push('function keyOf(side, module, name) {')
  lines.push('  return `${side}|${module}|${name}`')
  lines.push('}')
  lines.push('')
  lines.push('/** side|module|name → 档案 */')
  lines.push('export const FUNCTION_SOURCE_BY_KEY = new Map(')
  lines.push('  FUNCTION_SOURCES.map((f) => [keyOf(f.side, f.module, f.name), f]),')
  lines.push(')')
  lines.push('')
  lines.push('/**')
  lines.push(' * 按 side + module + name 取一份函数档案。')
  lines.push(' * @param {string} side react / vue')
  lines.push(' * @param {string} module 模块路径')
  lines.push(' * @param {string} name 函数名')
  lines.push(' * @returns {object|null} 档案')
  lines.push(' */')
  lines.push('export function getFunctionSource(side, module, name) {')
  lines.push('  return FUNCTION_SOURCE_BY_KEY.get(keyOf(side, module, name)) || null')
  lines.push('}')
  lines.push('')
  lines.push('/**')
  lines.push(' * 按分组 id 汇总两侧该组所有函数的档案。')
  lines.push(' *')
  lines.push(' * @param {object} group kit/functions.js 里的一个分组')
  lines.push(' * @returns {{react: Array<object>, vue: Array<object>}}')
  lines.push(' */')
  lines.push('export function getGroupSources(group) {')
  lines.push('  const pick = (side, spec) =>')
  lines.push('    spec')
  lines.push('      ? spec.fns')
  lines.push('          .map((name) => getFunctionSource(side, spec.module, name))')
  lines.push('          .filter(Boolean)')
  lines.push('      : []')
  lines.push('  return {')
  lines.push('    react: pick(\'react\', group.react),')
  lines.push('    vue: pick(\'vue\', group.vue),')
  lines.push('  }')
  lines.push('}')
  lines.push('')
  lines.push('/** 函数总数 */')
  lines.push('export const FUNCTION_SOURCE_TOTAL = FUNCTION_SOURCES.length')
  lines.push('')
  lines.push('export default FUNCTION_SOURCES')
  lines.push('')
  return lines.join('\n')
}

const items = collect()
const outPath = path.join(ROOT, 'src/lib/legacy/kit/functionSources.js')
fs.writeFileSync(outPath, render(items), 'utf8')

const bySide = items.reduce((acc, i) => {
  acc[i.side] = (acc[i.side] || 0) + 1
  return acc
}, {})
console.log(
  `✓ functionSources.js 已生成：${items.length} 个函数（React ${bySide.react || 0} · Vue ${bySide.vue || 0}）`,
)
