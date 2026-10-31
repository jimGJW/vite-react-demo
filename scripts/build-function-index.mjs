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

import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync, existsSync } from 'node:fs'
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
 * 剥掉字符串与行注释，只留「会影响括号配平和续接判断」的语法字符
 *
 * 不做这步会出两类错：字符串里的 `{`、`//` 被当成真的括号和注释，
 * 于是 `const f = () => 'a{b'` 会被误判成未闭合。这里只处理单行内的
 * 字面量，跨行模板串交给调用方的深度增量兜着（模板串里的括号多数本来就配平）。
 *
 * @param {string} s 单行源码
 * @returns {string} 去掉字符串内容与行注释后的行
 */
function stripLiterals(s) {
  return s
    .replace(/'(?:[^'\\]|\\.)*'/g, "''")
    .replace(/"(?:[^"\\]|\\.)*"/g, '""')
    .replace(/`(?:\\[\s\S]|[^`\\])*`/g, '``')
    .replace(/\/\/.*$/, '')
}

/**
 * 一行的括号净深度：正数为还有没闭合的括号
 *
 * 三种括号一起算 —— 只看花括号会漏掉 `const f = (p) => [` 这种
 * 函数体是数组/链式调用、根本没有花括号的写法。
 *
 * @param {string} s 单行源码（已剥字符串与注释）
 * @returns {number} 净深度
 */
function netDepth(s) {
  const t = stripLiterals(s)
  let d = 0
  for (const ch of t) {
    if (ch === '(' || ch === '[' || ch === '{') d += 1
    else if (ch === ')' || ch === ']' || ch === '}') d -= 1
  }
  return d
}

/**
 * 这一行是否明显没写完、下一行还是同一条语句
 *
 * 判据是「行尾停在续接符号上」：`=>` 后面必然跟表达式主体，`,` `(` `[`
 * 后面必然还有内容，运算符与 `.` `?` 后面必然还有操作数。少了这个判断，
 * `const toggleLabel = (key) =>` 这种把函数体写在下一行的箭头就会被截成
 * 光秃秃的定义行——页面上看过去就是「只有个名字，没有内容」。
 *
 * @param {string} s 单行源码（已剥字符串与注释、已去尾部空白）
 * @returns {boolean} 是否续接到下一行
 */
function continues(s) {
  const t = stripLiterals(s).trimEnd()
  if (!t) return false
  return /(?:=>|[,+\-*/%&|^?:.<([{!=])$/.test(t)
}

/**
 * 向下抓取函数体源码：从定义行开始，按「括号配平 + 续接符号」双判据推进
 *
 * 页面抽屉要能直接看到「这个方法的具体代码」，所以每条记录额外带上源码片段。
 * 推进规则（每条都在为「不漏内容」和「不让产物失控」之间取舍）：
 *   1. 带花括号的函数体：向下推进到括号全部配平；
 *   2. 无花括号的表达式体（`const f = () => expr`）：行尾停在 `=>` `,` `(` `[`
 *      或运算符上时继续向下，直到语句真正结束；
 *   3. 最多 CODE_MAX_LINES 行，总长超过 CODE_LIMIT 就截断并加省略标记。
 * 缩进按首行的前导空格统一剥掉，保证抽屉里的代码左对齐。
 *
 * 只要发生了上述任一截断，就置 truncated=true —— 页面要如实告诉用户
 * 「这是节选」，不能让节选静静冒充完整实现，那比不给代码更糟。
 *
 * @param {string[]} lines 全文件行
 * @param {number} from 函数定义行下标
 * @returns {{text: string, truncated: boolean, lineCount: number, totalLines: number}} 源码片段与截断标记
 */
function collectCode(lines, from) {
  const first = lines[from] || ''
  let depth = netDepth(first)
  let end = from
  let last = stripLiterals(first).trimEnd()
  if (depth > 0 || continues(last)) {
    for (let i = from + 1; i < lines.length && i <= from + CODE_MAX_LINES; i++) {
      const l = lines[i] || ''
      depth += netDepth(l)
      last = stripLiterals(l).trimEnd()
      end = i
      if (depth <= 0 && !continues(last)) break
    }
  }
  const slice = lines.slice(from, end + 1)
  /* 剥掉公共缩进：以首行缩进为准，逐行去掉同样多的前导空格 */
  const lead = (first.match(/^\s*/) || [''])[0].length
  let text = slice
    .map((l) => (l.length >= lead ? l.slice(lead) : l.trimStart()))
    .join('\n')
    .replace(/\s+$/, '')
  /* 两种截断：超字符上限，或括号还没配平 / 还在续接就撞到行数上限 */
  let truncated = false
  if (text.length > CODE_LIMIT) {
    text = `${text.slice(0, CODE_LIMIT)}…`
    truncated = true
  } else if ((depth !== 0 || continues(last)) && end >= from + CODE_MAX_LINES) {
    /* 行数截断也要留省略标记，否则节选会静静冒充完整实现 */
    truncated = true
    text = `${text}\n…`
  }
  /* 节选也要说清总量：继续向下数到语句收尾，只为报一个真实行数（不保存文本） */
  let totalLines = slice.length
  if (truncated) {
    let d = depth
    for (let j = end + 1; j < lines.length; j++) {
      d += netDepth(lines[j] || '')
      totalLines++
      if (d <= 0 && !continues(stripLiterals(lines[j] || '').trimEnd())) break
    }
  }
  return { text, truncated, lineCount: slice.length, totalLines }
}

/**
 * 把 `import('...')` 里的模块说明符解析成 src 下的真实相对路径
 *
 * 存在的理由：路由懒加载那一批函数长这样
 *   `const loadAntdDemo = () => import('./pages/AntdDemo/index.jsx')`
 * 函数体只有一行、内容就是一个引用路径 —— 页面上看过去等于什么都没给。
 * 把这些「指向型函数」的目标模块解析出来，才能顺带展示它到底装了什么。
 * 只认静态字面量：模板串或变量拼出来的动态 import 解析不了，返回 null。
 *
 * @param {string} spec 模块说明符
 * @param {string} fromRel 发起 import 的文件（相对 src）
 * @returns {string|null} 目标文件相对 src 的路径，解析不到返回 null
 */
function resolveTarget(spec, fromRel) {
  if (!spec.startsWith('.')) return null // 别名与包名不走文件系统解析
  const base = resolve(dirname(join(SRC, fromRel)), spec)
  const cands = [
    base,
    `${base}.js`,
    `${base}.jsx`,
    `${base}.ts`,
    `${base}.tsx`,
    `${base}.vue`,
    join(base, 'index.js'),
    join(base, 'index.jsx'),
    join(base, 'index.ts'),
    join(base, 'index.tsx'),
  ]
  for (const c of cands) {
    if (existsSync(c) && statSync(c).isFile()) return relative(SRC, c).split('\\').join('/')
  }
  return null
}

/** 模块摘要缓存：同一目标文件会被多个 lazy 函数引用，别重复读盘 */
const briefCache = new Map()

/**
 * 读目标文件的头部注释，压成一行摘要
 *
 * 页面要拿它回答「这个模块是干什么的」——比干巴巴一个路径有信息量得多。
 * 定位头部注释时要先跳过开头的 import / 解构常量：很多页面的文件头注释写在
 * import 之后，只盯第一行会漏掉一大半（VoiceAssistant / DataVizLab 都是这样）。
 * 压平时顺手滤掉 `====` 分隔线和「依赖/插件」「用法」这类元信息行 —— 它们
 * 占字数但不回答「这模块是什么」，留着只会把真正的说明挤出预览。
 *
 * @param {string} rel 目标文件相对 src 的路径
 * @returns {string} 单行摘要，读不到或没头部注释则返回空串
 */
function readModuleBrief(rel) {
  if (briefCache.has(rel)) return briefCache.get(rel)
  let brief = ''
  try {
    const lines = readFileSync(join(SRC, rel), 'utf8').split('\n')
    const HEAD = 40
    /* 跳过文件开头的 import / export / 常量解构 / 样式导入 */
    let i = 0
    while (i < HEAD && i < lines.length) {
      const t = lines[i].trim()
      if (!t) { i += 1; continue }
      if (/^(import|export|const|let|var)\b/.test(t) || /^['"]/.test(t)) { i += 1; continue }
      break
    }
    /* 从这里往下找第一段注释；先撞上实质代码就说明该模块没有头部说明 */
    for (; i < HEAD && i < lines.length; i++) {
      const t = lines[i].trim()
      if (/^\/\*/.test(t) || /^\/\//.test(t)) break
      if (t) { briefCache.set(rel, ''); return '' }
    }
    const out = []
    if (i < lines.length && /^\s*\/\*/.test(lines[i])) {
      for (; i < lines.length && out.length < 12; i++) {
        out.push(lines[i])
        if (/\*\//.test(lines[i])) break
      }
    } else if (i < lines.length && /^\s*\/\//.test(lines[i])) {
      for (; i < lines.length && /^\s*\/\//.test(lines[i]) && out.length < 12; i++) out.push(lines[i])
    }
    brief = out
      .join('\n')
      .replace(/^\s*\/\*+/, '')
      .replace(/\*+\/\s*$/, '')
      .split('\n')
      .map((l) => l.replace(/^\s*\*?\s?/, '').trim())
      .filter(Boolean)
      /* 分隔线与元信息行不算「内容」：滤掉后预览里留下的才是实质说明 */
      .filter((l) => !/^[=＝─—\-_*·\s]+$/.test(l))
      .filter((l) => !/^(依赖|插件|用法|注意|为什么|为什么这么做|怎么做)\s*[/／]?/.test(l))
      .slice(0, 5)
      .join(' · ')
    if (brief.length > 220) brief = `${brief.slice(0, 220)}…`
  } catch {
    brief = ''
  }
  briefCache.set(rel, brief)
  return brief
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
    /* 指向型函数：只有「函数体本身薄到只剩一句 import」才算 —— 通常是
     *   const loadX = () => import('./pages/X/index.jsx')
     * 这种薄壳 loader。带缓存/配置逻辑、或函数体较长的封装（哪怕内部也调了
     * import）一律按普通函数处理，正常展示它自己的代码，别误判成「只引用路径」。
     * 这里用「函数体 <= 4 行」作硬闸：真实 loader 几乎都是 1 行，而误报项（如
     * loadMicro / registerAllMicroApps / FunctionAtlas）都在 10 行以上。 */
    let target = null
    let targetNote = ''
    const isThinLoader = body.lineCount <= 4
    const impLit = isThinLoader ? body.text.match(/import\(\s*['"]([^'"]+)['"]\s*\)/) : null
    const impDyn = isThinLoader && !impLit && body.text.match(/import\(\s*(?!['"])/)
    if (impLit) {
      const spec = impLit[1]
      if (spec.startsWith('.')) {
        target = resolveTarget(spec, rel)
        if (!target) targetNote = `模块未找到：${spec}`
      } else {
        targetNote = `外部依赖：${spec.split('/')[0]}（非本项目源码，无法内联函数体）`
      }
    } else if (impDyn) {
      const dynArg = (body.text.match(/import\(\s*([^)\n]+?)\s*\)/) || [])[1] || ''
      targetNote = `动态加载：路径由运行时决定（${dynArg.trim().slice(0, 40)}）`
    }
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
      target,
      targetNote,
      targetDoc: '',
      targetFns: [],
      targetFnCount: 0,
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

/* 回填「指向型函数」的目标模块详情：这一步必须在全量扫完后做 ——
   要报目标模块里有多少函数，得先有完整的函数表。 */
const byFile = new Map()
for (const f of functions) {
  const list = byFile.get(f.file)
  if (list) list.push(f)
  else byFile.set(f.file, [f])
}
let linked = 0
for (const f of functions) {
  if (!f.target) continue
  const list = byFile.get(f.target) || []
  f.targetDoc = readModuleBrief(f.target)
  f.targetFnCount = list.length
  f.targetFns = list.slice(0, 12).map((x) => x.name)
  linked += 1
}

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
console.log(`  解析出目标模块的指向型函数 ${linked} 个（在页面里可展开看模块内容）`)
console.log(`  产物体积 ${(statSync(OUT).size / 1024).toFixed(0)} KB`)
