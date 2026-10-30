#!/usr/bin/env node
/**
 * 生成「函数图谱」索引 —— 扫描 src/ 下全部函数定义，产物提交进仓库。
 *
 * 为什么要有这个脚本
 * ------------------
 * /functions 页要能检索全站函数（名称 / 文件 / 注释 / 参数），而运行时逐文件
 * 拉源码再解析既不现实（547 个文件）也不必要。所以离线扫一遍、压成一份 JSON，
 * 前端惰性拉取（与 public/data/city-gazetteer.json 同一套做法）。
 *
 * 扫什么
 * ------
 * src 下 .js / .jsx / .ts / .vue（排除 *.test.*），覆盖四类定义：
 *   1. `function name(..)` 声明（含 export / async / generator）
 *   2. `const name = (..) => {}` 或 `= async (..) =>` 或 `= function(..)` 箭头与函数表达式
 *   3. 缩进 ≥2 的类方法 / 对象方法 `name(..) {`（含 get / set）
 * 每条记录带上「紧邻上方」的注释块：连续 `//` 行，或紧贴的 `/* .. *\/` 块。
 *
 * 两个必须做的排除（否则数据会被污染）
 * ----------------------------------
 *   - 模板字符串里的示例代码：`usage={\`const f = () => ..\`}` 这类是页面展示用的
 *     教学文本，不是真函数，混进来会让图谱出现一堆不存在的条目；
 *   - 块注释里的示例：同上。
 * 做法是逐行推进 inTemplate / inBlock 两个状态位，命中时跳过匹配。
 *
 * 分类（kind）优先级：method > hook > handler > component > arrow > fn
 *   —— `useXxx` 记 hook、`handleXxx`/`onXxx` 记 handler、大驼峰且位于 jsx/vue 记 component。
 *
 * 用法：npm run build:fn-index（改了扫描口径重跑即可；产物 public/data/function-index.json）
 */

import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync } from 'node:fs'
import { dirname, resolve, relative, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const SRC = join(ROOT, 'src')
const OUT = join(ROOT, 'public/data/function-index.json')

/** 只扫这些后缀；测试文件不算（它们不是产品代码） */
const EXTS = /\.(jsx?|ts|vue)$/
const EXCLUDE = /\.test\./
/** 目录黑名单：creative 是演示区但要进图谱，这里只排除真正无关的 */
const SKIP_DIRS = new Set(['node_modules', '__pycache__'])

/** 控制流关键字——`if (..) {` 这类长得像方法定义，必须排除 */
const KEYWORDS = /^(if|for|while|switch|catch|return|else|do|function|new|typeof|await|try|finally)$/
/** 注释长度上限：超长 JSDoc 截断，避免产物膨胀 */
const DOC_LIMIT = 600
/** 源码片段：最多取多少行（页面要能直接看到完整方法，故放宽到 120 行） */
const CODE_MAX_LINES = 600
/** 源码片段字符上限（24000，足以装下最长的组件——页面要的是完整方法，不是节选） */
const CODE_LIMIT = 24000

/**
 * 递归收集源码文件
 * @param {string} dir 起始目录
 * @param {string[]} acc 累积结果
 * @returns {string[]} 文件绝对路径数组
 */
function walk(dir, acc = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(entry.name)) continue
    const full = join(dir, entry.name)
    if (entry.isDirectory()) walk(full, acc)
    else if (EXTS.test(entry.name) && !EXCLUDE.test(entry.name)) acc.push(full)
  }
  return acc
}

/**
 * 找本行第一个未转义反引号的位置（没有则 -1）
 * @param {string} line 源码行
 * @returns {number} 下标，或 -1
 */
function firstTick(line) {
  for (let i = 0; i < line.length; i++) {
    if (line[i] === '\\') { i++; continue }
    if (line[i] === '`') return i
  }
  return -1
}

/**
 * 统计本行未转义反引号个数，用于推进模板串状态（奇数则翻转）
 * @param {string} line 源码行
 * @returns {number} 个数
 */
function countTicks(line) {
  let n = 0
  for (let i = 0; i < line.length; i++) {
    if (line[i] === '\\') { i++; continue }
    if (line[i] === '`') n++
  }
  return n
}

/* —— 三类函数定义的识别正则 —— */
const RE_DECL = /^(?<indent>\s*)(?:export\s+)?(?:default\s+)?(?:async\s+)?function\s*\*?\s*(?<name>[A-Za-z0-9_$]+)\s*\((?<params>[^)]*)\)/
const RE_ARROW = /^(?<indent>\s*)(?:export\s+)?(?:const|let|var)\s+(?<name>[A-Za-z0-9_$]+)\s*=\s*(?:async\s*)?(?:\((?<params>[^)]*)\)|(?<single>[A-Za-z0-9_$]+))\s*=>/
const RE_METHOD = /^(?<indent>\s{2,})(?:async\s+)?(?:get\s+|set\s+)?(?<name>[A-Za-z0-9_$]+)\s*\((?<params>[^)]*)\)\s*\{/

/**
 * 判定函数类型：method > hook > handler > component > arrow > fn
 * @param {string} name 函数名
 * @param {string} declType 定义形态（decl / arrow / method）
 * @param {string} file 文件路径
 * @returns {string} 类型标记
 */
function kindOf(name, declType, file) {
  if (declType === 'method') return 'method'
  if (/^use[A-Z]/.test(name)) return 'hook'
  if (/^(handle|on)[A-Z]/.test(name)) return 'handler'
  if (/^[A-Z]/.test(name) && /\.(jsx|vue)$/.test(file)) return 'component'
  return declType === 'arrow' ? 'arrow' : 'fn'
}

/**
 * 向上收集紧邻的注释块（连续 // 行，或紧贴的块注释）
 * @param {string[]} lines 全文件行
 * @param {number} from 函数所在行下标
 * @returns {string} 清洗后的注释正文（无则空串）
 */
function collectDoc(lines, from) {
  const out = []
  let i = from - 1
  if (i < 0) return ''
  const prev = lines[i].trim()
  if (prev.startsWith('//')) {
    // 连续行注释：向上吃到底
    while (i >= 0 && lines[i].trim().startsWith('//')) {
      out.unshift(lines[i].trim().replace(/^\/\/\s?/, ''))
      i--
    }
  } else if (prev.endsWith('*/') || prev.startsWith('*')) {
    // 块注释：向上找到 /* 开头
    const block = []
    while (i >= 0) {
      const l = lines[i].trim()
      block.unshift(l)
      if (l.startsWith('/*')) break
      i--
    }
    if (i < 0) return '' // 没找到块开头，说明不是成对的块注释
    for (const l of block) {
      out.push(
        l
          .replace(/^\/\*+/, '')
          .replace(/\*+\/\s*$/, '')
          .replace(/^\*\s?/, '')
          .trimEnd(),
      )
    }
  } else {
    return ''
  }
  const text = out.filter(Boolean).join('\n').trim()
  return text.length > DOC_LIMIT ? `${text.slice(0, DOC_LIMIT)}…` : text
}

/**
 * 向下抓取函数体源码：从定义行开始，按花括号配平推进
 *
 * 页面抽屉要能直接看到「这个方法的具体代码」，所以每条记录额外带上源码片段。
 * 三条收敛规则（都是为了不让产物无限膨胀）：
 *   1. 简明箭头（`const f = () => expr`）：定义行不含未闭合的 `{`，只取该行；
 *   2. 带函数体：向下推进直到花括号配平，最多 CODE_MAX_LINES 行；
 *   3. 总长超过 CODE_LIMIT 就截断并加省略标记。
 * 缩进按首行的前导空格统一剥掉，保证抽屉里的代码左对齐。
 *
 * 只要发生了上述任一截断，就置 truncated=true —— 页面要如实告诉用户
 * 「这是节选」，不能让节选静静冒充完整实现，那比不给代码更糟。
 *
 * @param {string[]} lines 全文件行
 * @param {number} from 函数定义行下标
 * @returns {{text: string, truncated: boolean, lineCount: number}} 源码片段与截断标记
 */
function collectCode(lines, from) {
  const first = lines[from] || ''
  const count = (s, ch) => (s.match(new RegExp(`\\${ch}`, 'g')) || []).length
  let depth = count(first, '{') - count(first, '}')
  let end = from
  if (depth <= 0) {
    /* 简明表达式：一行写完，取本行即可 */
    end = from
  } else {
    let i = from + 1
    while (i < lines.length && i <= from + CODE_MAX_LINES) {
      const l = lines[i]
      depth += count(l, '{') - count(l, '}')
      end = i
      i += 1
      if (depth <= 0) break
    }
  }
  const slice = lines.slice(from, end + 1)
  /* 剥掉公共缩进：以首行缩进为准，逐行去掉同样多的前导空格 */
  const lead = (first.match(/^\s*/) || [''])[0].length
  let text = slice
    .map((l) => (l.length >= lead ? l.slice(lead) : l.trimStart()))
    .join('\n')
    .replace(/\s+$/, '')
  /* 两种截断：超字符上限，或花括号还没配平就撞到行数上限 */
  let truncated = false
  if (text.length > CODE_LIMIT) {
    text = `${text.slice(0, CODE_LIMIT)}…`
    truncated = true
  } else if (depth > 0 && end >= from + CODE_MAX_LINES) {
    /* 行数截断也要留省略标记，否则节选会静静冒充完整实现 */
    truncated = true
    text = `${text}\n…`
  }
  /* 节选也要说清总量：继续向下数到花括号配平，只为报一个真实行数（不保存文本） */
  let totalLines = slice.length
  if (truncated) {
    let d = depth
    for (let j = end + 1; j < lines.length && d > 0; j++) {
      d += count(lines[j], '{') - count(lines[j], '}')
      totalLines++
    }
  }
  return { text, truncated, lineCount: slice.length, totalLines }
}

/**
 * 扫描单个文件，抽出全部函数定义
 * @param {string} file 绝对路径
 * @param {string} rel 相对 src 的路径
 * @returns {Array<object>} 函数记录数组
 */
function scanFile(file, rel) {
  const lines = readFileSync(file, 'utf8').split('\n')
  const items = []
  let inTpl = false
  let inBlock = false

  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i]
    /* 整行注释（//）一律跳过：不参与匹配，也不推进模板/块注释状态。
       否则注释里写个 `*.jsx`（含 /*）会让扫描器误以为进入了块注释，
       其后所有函数被整段吞掉——这个坑真实发生过一次。 */
    if (raw.trimStart().startsWith('//')) continue
    const startTpl = inTpl
    const startBlock = inBlock

    /* 推进块注释状态：行内出现 /* 且未在模板串内则进入，出现结束标记则退出 */
    if (startBlock) {
      if (raw.includes('*/')) inBlock = false
    } else if (!startTpl && raw.includes('/*')) {
      const openIdx = raw.indexOf('/*')
      if (!raw.includes('*/', openIdx + 2)) inBlock = true
    }

    /* 推进模板串状态：未转义反引号奇数个则翻转 */
    if (countTicks(raw) % 2 === 1) inTpl = !inTpl

    /* 处于示例代码/注释内部的行不参与匹配 */
    if (startTpl || startBlock) continue

    /* 行内若开了一个模板串，只认反引号之前的部分（之后是示例文本） */
    const tick = firstTick(raw)
    const code = tick >= 0 ? raw.slice(0, tick) : raw

    const decl = code.match(RE_DECL)
    const arrow = decl ? null : code.match(RE_ARROW)
    const method = decl || arrow ? null : code.match(RE_METHOD)
    const m = decl || arrow || method
    if (!m) continue
    const { name, params } = m.groups
    if (KEYWORDS.test(name)) continue

    const declType = decl ? 'fn' : arrow ? 'arrow' : 'method'
    const body = collectCode(lines, i)
    items.push({
      name,
      file: rel,
      line: i + 1,
      kind: kindOf(name, declType, rel),
      params: (params || '').trim(),
      doc: collectDoc(lines, i),
      code: body.text,
      codeTruncated: body.truncated,
      codeLines: body.lineCount,
      codeTotalLines: body.totalLines,
      group: rel.includes('/') ? rel.slice(0, rel.lastIndexOf('/')) : '(root)',
    })
  }
  return items
}

/* —— 主流程 —— */
const files = walk(SRC)
const functions = []
for (const file of files) {
  const rel = relative(SRC, file).split('\\').join('/')
  functions.push(...scanFile(file, rel))
}
functions.sort((a, b) => (a.file === b.file ? a.line - b.line : a.file.localeCompare(b.file)))

const payload = {
  root: 'src',
  fileCount: files.length,
  count: functions.length,
  kinds: ['fn', 'arrow', 'method', 'hook', 'handler', 'component'],
  functions,
}

mkdirSync(dirname(OUT), { recursive: true })
writeFileSync(OUT, `${JSON.stringify(payload)}\n`)

const withDoc = functions.filter((f) => f.doc).length
console.log(`→ ${OUT}`)
console.log(`  扫描 ${files.length} 个文件，抽出 ${functions.length} 个函数，带注释 ${withDoc} 个`)
console.log(`  产物体积 ${(statSync(OUT).size / 1024).toFixed(0)} KB`)
