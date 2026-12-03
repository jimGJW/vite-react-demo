/**
 * legacy-page-content.mjs · 抽取页面的**真实语义内容**
 * ===============================================================
 * 用户诉求：
 *   「具体项目的话，需要实现具体功能，比如 e-commerce-wap 可能是个电商项目，
 *     你要仿造她的实现首页，详情以及其他各个页面，不要只放代码」
 *
 * 为什么还需要这一层：
 *   pages.js 知道「有哪些页面」（路径 / 语义原型 / 源码目录），
 *   但不知道「这个页面上**有什么**」——
 *   界面上要画的是电商首页，那上面该有哪些板块、哪些状态、哪些动作？
 *   如果靠猜，画出来的是通用壳子，跟源项目对不上，等于没仿造。
 *
 * 抽取来源（存量项目里高度一致的 redux 容器结构）：
 *   messages.js  → 页面真实文案（defaultMessage）
 *                  「定制爱车 / 快捷订车 / 数字展厅」——这就是首页板块名
 *   reducer.js   → 页面真实数据模型（initialState 的键）
 *                  「unPayNum / payedNum / couponNum」——这就是账户页的指标
 *   constants.js → 真实动作与枚举（action type / 状态常量）
 *                  「LOAD_ORDERLIST_ACTION / ORDER_STATUS_*」——这就是订单页的状态
 *   actions.js   → 真实操作动词（export function 名字）
 *
 * Vue 项目没有上面这些分文件，改从 .vue 单文件组件抽
 * 模板中文文案、ref/reactive/data 状态、方法动作与子组件标签。
 *
 * 这些全是**源项目自己的文字**，天然脱敏（都是产品文案与状态词，
 * 不含客户名 / 内部域名 / 人名），且能一一对应到源项目的真实页面。
 *
 * 产出：src/lib/legacy/pageContent.js
 * ⚠ 生成物勿手改：改规则请改本脚本后重跑。
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { LEGACY_PROJECTS, LEGACY_SOURCE_ROOTS } from '../src/lib/legacy/projects.js'
import { LEGACY_PAGES } from '../src/lib/legacy/pages.js'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

const ROOT_BY_SOURCE = new Map(LEGACY_SOURCE_ROOTS.map((s) => [s.key, s.root]))

/* ------------------------------------------------------------------ *
 * 抽取工具
 * ------------------------------------------------------------------ */

/**
 * 抽 i18n 文案。
 *
 * ⚠ 存量项目里 i18n 的字段名有两种，**两种都要抽**，漏一种就丢掉整页文案：
 *   A. 标准 react-intl：{ id: '...', defaultMessage: '待付款' }
 *   B. 变体写法：      { id: '...', defineMessages: '个人信息' }
 *      （e-commerce-wap 大量用 B —— UserCenter 整页文案都在这个字段里）
 *   另有 locale 文件里的 `{ zh: { key: '中文' } }` 形态。
 *
 * 只取文案值——id 是技术键（ecw.components.My.pending.message），对用户没意义。
 *
 * @param {string} code 源码
 * @returns {string[]} 文案数组
 */
function extractMessages(code) {
  const out = []
  const push = (raw) => {
    const s = String(raw || '').trim()
    if (!s) return
    /* 占位文案不是真内容。
       ⚠ 不能只匹配「This is X component!」——
         存量项目里还有「This is SignIn container !」「This is UserCenter container !」
         这类变体（container 而非 component），漏掉就会把占位文案当成真文案展示。 */
    if (/^This is .+ (component|container|page|module)!?$/i.test(s)) return
    if (/^This is /i.test(s)) return
    if (/^TODO/i.test(s)) return
    if (!out.includes(s)) out.push(s)
  }

  /* A/B：defaultMessage 与 defineMessages 两种字段名 */
  const rx = /(?:defaultMessage|defineMessages)\s*:\s*['"`]([^'"`\n]{1,80})['"`]/g
  let m
  while ((m = rx.exec(code))) push(m[1])

  /* C：locale 文件的 { zh: { key: '中文' } } 形态 */
  const rx2 = /['"]?([\u4e00-\u9fa5][^'"{}:]{0,20})['"]?\s*:\s*['"]([^'"]{1,40})['"]/g
  while ((m = rx2.exec(code))) {
    /* 值是纯中文（或含中文）才收，避免把 id 当文案 */
    if (/[\u4e00-\u9fa5]/.test(m[2])) push(m[2])
  }

  return out
}

/**
 * 抽 reducer 的数据模型：initialState 对象的键（支持嵌套路径）。
 *
 * fromJS({ personInfo: { userDetail: { realName: '' } } })
 *   → ['personInfo', 'personInfo.userDetail', 'personInfo.userDetail.realName']
 *
 * @param {string} code 源码
 * @returns {string[]} 字段路径数组
 */
function extractStateKeys(code) {
  const out = []
  const push = (p) => {
    if (!p) return
    if (!out.includes(p)) out.push(p)
  }

  /* 定位 initialState = fromJS({ ... }) 或 = { ... } */
  const m = code.match(/initialState\s*=\s*(?:fromJS\()?\s*\{/)
  if (!m) return out
  const start = code.indexOf('{', m.index)
  if (start < 0) return out

  /* 括号配平，找到对象结尾 */
  let depth = 0
  let end = -1
  for (let i = start; i < code.length; i += 1) {
    const c = code[i]
    if (c === '{') depth += 1
    else if (c === '}') {
      depth -= 1
      if (depth === 0) { end = i; break }
    }
  }
  if (end < 0) return out

  const body = code.slice(start, end + 1)

  /* 逐层解析：抓 key: value，value 是对象则递归 */
  const walk = (text, prefix) => {
    const rx = /([A-Za-z_$][\w$]*)\s*:\s*\{/g
    let mm
    while ((mm = rx.exec(text))) {
      const key = mm[1]
      const path = prefix ? `${prefix}.${key}` : key
      push(path)
      /* 找到这个子对象的结尾，递归进去 */
      const objStart = text.indexOf('{', mm.index)
      let d = 0
      let objEnd = -1
      for (let i = objStart; i < text.length; i += 1) {
        if (text[i] === '{') d += 1
        else if (text[i] === '}') { d -= 1; if (d === 0) { objEnd = i; break } }
      }
      if (objEnd > 0) walk(text.slice(objStart, objEnd + 1), path)
    }
    /* 叶子节点（非对象）：key: value */
    const leafRx = /([A-Za-z_$][\w$]*)\s*:\s*(?!\{)[^,}\n]{1,60}/g
    while ((mm = leafRx.exec(text))) {
      const key = mm[1]
      if (/^(fromJS|default|types?|status)$/i.test(key)) continue
      push(prefix ? `${prefix}.${key}` : key)
    }
  }

  walk(body, '')
  return out
}

/**
 * 抽动作类型与枚举常量：constants.js 里的 export const X = '...'
 *
 * @param {string} code 源码
 * @returns {{actions:string[], enums:string[]}}
 */
function extractConstants(code) {
  const actions = []
  const enums = []
  const rx = /export\s+const\s+([A-Za-z_$][\w$]*)\s*=\s*['"`]([^'"`]{0,80})['"`]/g
  let m
  while ((m = rx.exec(code))) {
    const name = m[1]
    const value = m[2]
    if (/_ACTION$|_TYPE$|_PENDING$|_SUCCESS$|_ERROR$|_FAIL$|_REQUEST$|_RESET$/.test(name)) {
      if (!actions.includes(name)) actions.push(name)
    } else if (/^[A-Z][A-Z0-9_]*$/.test(name) && !/^DEFAULT_ACTION$/.test(name)) {
      /* 状态枚举：常量名本身比值更有意义（值常常是数字） */
      if (!enums.includes(name)) enums.push(name)
    } else if (!actions.includes(name) && !enums.includes(name)) {
      if (!enums.includes(name)) enums.push(name)
    }
    void value
  }
  return { actions, enums }
}

/**
 * 抽操作动词：actions.js 里导出的函数名。
 *
 * @param {string} code 源码
 * @returns {string[]} 动作名数组
 */
function extractActionFns(code) {
  const out = []
  const rx = /export\s+(?:async\s+)?function\s+([A-Za-z_$][\w$]*)/g
  let m
  while ((m = rx.exec(code))) {
    const n = m[1]
    if (!out.includes(n)) out.push(n)
  }
  const rx2 = /export\s+const\s+([A-Za-z_$][\w$]*)\s*=\s*(?:\([^)]*\)|[A-Za-z_$][\w$]*)\s*=>/g
  while ((m = rx2.exec(code))) {
    const n = m[1]
    if (!out.includes(n)) out.push(n)
  }
  return out
}

/**
 * 抽组件内 this.state 的键（class 组件的本地状态）。
 *
 * @param {string} code 源码
 * @returns {string[]} 状态键数组
 */
function extractThisState(code) {
  const out = []
  const m = code.match(/this\.state\s*=\s*\{/)
  if (!m) return out
  const start = code.indexOf('{', m.index)
  let depth = 0
  let end = -1
  for (let i = start; i < code.length; i += 1) {
    if (code[i] === '{') depth += 1
    else if (code[i] === '}') { depth -= 1; if (depth === 0) { end = i; break } }
  }
  if (end < 0) return out
  const body = code.slice(start, end + 1)
  const rx = /([A-Za-z_$][\w$]*)\s*:/g
  let mm
  while ((mm = rx.exec(body))) {
    const k = mm[1]
    if (out.includes(k)) continue
    out.push(k)
  }
  return out
}

/**
 * 抽页面里引用的**子组件**（import 的相对路径 + 组件名）。
 *
 * 这是页面「长什么样」的重要线索：
 *   import CarList from '../../components/CarList'
 * 说明这个页面会渲染车型列表。
 *
 * @param {string} code 源码
 * @returns {Array<{name:string, from:string}>}
 */
function extractChildComponents(code) {
  const out = []
  const rx = /import\s+([A-Za-z_$][\w$]*)\s+from\s+['"](\.[^'"]+)['"]/g
  let m
  while ((m = rx.exec(code))) {
    const name = m[1]
    const from = m[2]
    /* 跳过 redux 基建与工具类 */
    if (/^\.\/(reducer|actions|selectors|sagas|constants|messages|tests)/.test(from)) continue
    if (/^(connect|Intl|getRequest|postRequest|images|Images|defineMessages)$/.test(name)) continue
    if (!out.some((x) => x.name === name)) out.push({ name, from })
  }
  return out
}

/**
 * 抽 Vue SFC 的页面语义。
 *
 * 存量 Vue 项目不像 React 那样有 messages.js / reducer.js，
 * 文案与状态就在单文件组件的 <template> / <script> 里。
 * 只抽「界面文案 + 响应式状态 + 方法动作 + 子组件」四类信号，
 * 抽不到就如实留空，不编造。
 *
 * @param {string} code .vue 源码
 * @returns {{labels:string[], stateKeys:string[], actions:string[], enums:string[], actionFns:string[], components:Array}}
 */
function extractVueSemantics(code) {
  const template = (code.match(/<template>([\s\S]*?)<\/template>/) || [])[1] || ''
  const script = (code.match(/<script[^>]*>([\s\S]*?)<\/script>/) || [])[1] || ''
  const labels = []
  const stateKeys = []
  const actions = []
  const enums = []
  const actionFns = []
  const components = []
  const push = (arr, s) => {
    const v = String(s || '').trim()
    if (!v || v.length > 60 || arr.includes(v)) return
    arr.push(v)
  }
  /* 全项目去敏铁律：源页面里可能留有联系电话 / 邮箱 / 公司地址，
     这些不是产品文案，不能进内容层。宁可少抽一条，也不能带真实标识。 */
  const pushLabel = (s) => {
    const v = String(s || '').trim()
    if (!v) return
    if (/[\w.-]+@[\w-]+\.[a-z]{2,}/i.test(v)) return
    if (/公司|电话|手机|地址|邮箱|联系|上海市|北京市|广州市|深圳市|\d{3,4}[- ]?\d{7,8}/.test(v)) return
    push(labels, v)
  }

  /* 模板文本节点：只收含中文的短句，跳过插值与指令表达式 */
  for (const chunk of template.split(/<[^>]+>/)) {
    const text = chunk.trim()
    if (!/[\u4e00-\u9fa5]/.test(text) || /[{}]/.test(text)) continue
    pushLabel(text)
  }
  /* 属性里的中文：label / title / placeholder / aria-label */
  const attrRx = /(?:label|title|placeholder|aria-label)\s*=\s*["']([^"']*[\u4e00-\u9fa5][^"']*)["']/g
  let m
  while ((m = attrRx.exec(template))) pushLabel(m[1])

  /* 组合式 API：ref / reactive / computed 声明即状态字段 */
  const refRx = /(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*(?:ref|reactive|computed)\s*\(/g
  while ((m = refRx.exec(script))) push(stateKeys, m[1])

  /* 选项式 API：data() 的 return 对象键 */
  const dataAt = script.search(/data\s*\(\)\s*\{/)
  if (dataAt >= 0) {
    const brace = script.indexOf('{', script.indexOf('return', dataAt))
    if (brace >= 0) {
      let depth = 0
      let end = -1
      for (let i = brace; i < script.length; i += 1) {
        if (script[i] === '{') depth += 1
        else if (script[i] === '}') { depth -= 1; if (depth === 0) { end = i; break } }
      }
      if (end > brace) {
        const body = script.slice(brace + 1, end)
        const keyRx = /([A-Za-z_$][\w$]*)\s*:/g
        while ((m = keyRx.exec(body))) push(stateKeys, m[1])
      }
    }
  }

  /* 方法名：methods 里的函数 + setup 里的具名函数 */
  const fnRx = /(?:^|[,{]\s*)(?:async\s+)?([A-Za-z_$][\w$]*)\s*\([^)]*\)\s*\{/g
  while ((m = fnRx.exec(script))) {
    const name = m[1]
    if (/^(if|for|while|switch|catch|function|return|data|computed|watch|created|mounted|methods)$/.test(name)) continue
    push(actionFns, name)
  }
  const arrowRx = /(?:const|let)\s+([A-Za-z_$][\w$]*)\s*=\s*(?:async\s*)?\([^)]*\)\s*=>/g
  while ((m = arrowRx.exec(script))) push(actionFns, m[1])

  /* 真实动作字符串：dispatch('xxx') / commit('xxx') */
  const dispatchRx = /(?:dispatch|commit)\s*\(\s*['"]([^'"]+)['"]/g
  while ((m = dispatchRx.exec(script))) push(actions, m[1])

  /* 子组件：模板上的 PascalCase / el- 标签 */
  const tagRx = /<\/?([A-Z][\w-]*|el-[a-z-]+)\b/g
  while ((m = tagRx.exec(template))) {
    if (/^(template|script|style)$/i.test(m[1])) continue
    if (!components.some((x) => x.name === m[1])) components.push({ name: m[1], from: 'vue-template' })
  }
  for (const c of extractChildComponents(script)) {
    if (!components.some((x) => x.name === c.name)) components.push(c)
  }

  void enums
  return { labels, stateKeys, actions, enums, actionFns, components }
}

/* ------------------------------------------------------------------ *
 * 主流程
 * ------------------------------------------------------------------ */

/** 页面目录里值得读的文件（按语义价值排序） */
const SEMANTIC_FILES = [
  { name: 'messages', match: /^messages\.(js|ts|jsx|tsx)$/ },
  { name: 'locale', match: /^(lang|locales|i18n)\/.*\.(js|ts|json)$/ },
  { name: 'reducer', match: /^reducer\.(js|ts|jsx|tsx)$/ },
  { name: 'constants', match: /^constants\.(js|ts|jsx|tsx)$/ },
  { name: 'actions', match: /^actions\.(js|ts|jsx|tsx)$/ },
  { name: 'index', match: /^index\.(js|jsx|ts|tsx)$/ },
  /* Vue 存量项目：语义就在 .vue 单文件组件里。
     优先 index.vue，其次页面目录里第一个 .vue 文件。 */
  { name: 'vue', match: /^[A-Za-z0-9_-]+\.vue$/ },
]

/**
 * 抽一个页面目录的语义内容。
 *
 * @param {string} pageDir 页面目录绝对路径
 * @returns {object} 语义内容
 */
function extractPage(pageDir) {
  let entries = []
  try {
    entries = fs.readdirSync(pageDir, { withFileTypes: true })
  } catch {
    return null
  }
  const files = entries.filter((e) => e.isFile()).map((e) => e.name)

  const labels = []
  const stateKeys = []
  const actions = []
  const enums = []
  const actionFns = []
  const components = []
  const readFiles = []

  for (const rule of SEMANTIC_FILES) {
    const file = rule.name === 'vue'
      ? files.find((f) => f === 'index.vue') || files.find((f) => rule.match.test(f))
      : files.find((f) => rule.match.test(f))
    if (!file) continue
    let code = ''
    try {
      code = fs.readFileSync(path.join(pageDir, file), 'utf8')
    } catch {
      continue
    }
    readFiles.push(file)

    if (rule.name === 'messages' || rule.name === 'locale') {
      for (const s of extractMessages(code)) if (!labels.includes(s)) labels.push(s)
    }
    if (rule.name === 'reducer') {
      for (const s of extractStateKeys(code)) if (!stateKeys.includes(s)) stateKeys.push(s)
    }
    if (rule.name === 'constants') {
      const c = extractConstants(code)
      for (const s of c.actions) if (!actions.includes(s)) actions.push(s)
      for (const s of c.enums) if (!enums.includes(s)) enums.push(s)
    }
    if (rule.name === 'actions') {
      for (const s of extractActionFns(code)) if (!actionFns.includes(s)) actionFns.push(s)
    }
    if (rule.name === 'index') {
      for (const s of extractThisState(code)) if (!stateKeys.includes(s)) stateKeys.push(s)
      for (const s of extractChildComponents(code)) if (!components.some((x) => x.name === s.name)) components.push(s)
    }
    if (rule.name === 'vue') {
      const v = extractVueSemantics(code)
      for (const s of v.labels) if (!labels.includes(s)) labels.push(s)
      for (const s of v.stateKeys) if (!stateKeys.includes(s)) stateKeys.push(s)
      for (const s of v.actions) if (!actions.includes(s)) actions.push(s)
      for (const s of v.enums) if (!enums.includes(s)) enums.push(s)
      for (const s of v.actionFns) if (!actionFns.includes(s)) actionFns.push(s)
      for (const c of v.components) if (!components.some((x) => x.name === c.name)) components.push(c)
    }
  }

  return {
    labels,
    stateKeys,
    actions,
    enums,
    actionFns,
    components,
    files: readFiles,
  }
}

/**
 * 遍历所有页面的项目目录，抽取语义内容。
 * @returns {Map<string, object>} pageDir → 语义内容
 */
function collect() {
  const map = new Map()

  /* 项目目录 → 项目（按 source::sourcePath 关联，与 pages.js 同一把钥匙） */
  const projectByKey = new Map(LEGACY_PROJECTS.map((p) => [`${p.source}::${p.sourcePath}`, p]))

  for (const lp of LEGACY_PAGES) {
    const project = projectByKey.get(lp.key)
    if (!project) continue
    const srcRoot = ROOT_BY_SOURCE.get(project.source)
    if (!srcRoot) continue
    const projectDir = path.join(srcRoot, project.sourcePath)

    /* 同一目录只抽一次（多个页面可能指向同一个目录） */
    const dirs = [...new Set(lp.pages.map((p) => p.dir).filter(Boolean))]
    for (const dir of dirs) {
      if (map.has(dir)) continue
      const abs = path.join(projectDir, dir)
      if (!fs.existsSync(abs)) continue
      const content = extractPage(abs)
      if (!content) continue
      /* 全空就没有信息量，不入库 */
      if (!content.labels.length && !content.stateKeys.length && !content.actions.length
        && !content.enums.length && !content.actionFns.length && !content.components.length) {
        continue
      }
      map.set(dir, content)
    }
  }

  return map
}

/* ------------------------------------------------------------------ *
 * 输出
 * ------------------------------------------------------------------ */

function render(map) {
  const lines = []
  lines.push('/**')
  lines.push(' * lib/legacy/pageContent.js · 存量页面的**真实语义内容**（生成物，勿手改）')
  lines.push(' * ===============================================================')
  lines.push(' * pages.js 知道「有哪些页面」，本文件知道「这些页面上有什么」。')
  lines.push(' *')
  lines.push(' * 抽取来源（源项目自己的文件，不是猜的）：')
  lines.push(' *   labels     ← messages.js 的 defaultMessage（界面真实文案）')
  lines.push(' *   stateKeys  ← reducer.js 的 initialState + index.js 的 this.state（真实数据模型）')
  lines.push(' *   actions    ← constants.js 的 action type（真实动作）')
  lines.push(' *   enums      ← constants.js 的状态常量（真实状态枚举）')
  lines.push(' *   actionFns  ← actions.js 的导出函数（真实操作动词）')
  lines.push(' *   components ← index.js 引用的子组件（页面结构线索）')
  lines.push(' *')
  lines.push(' * 键是**页面源码目录**（相对项目根），与 pages.js 的 page.dir 对齐。')
  lines.push(' *')
  lines.push(' * ⚠ 由 scripts/legacy-page-content.mjs 生成；改规则请改脚本后重跑。')
  lines.push(' */')
  lines.push('')
  lines.push('/** 目录 → 页面语义内容 */')
  lines.push('export const LEGACY_PAGE_CONTENT = {')
  for (const [dir, c] of map) {
    lines.push(`  ${JSON.stringify(dir)}: ${JSON.stringify(c)},`)
  }
  lines.push('}')
  lines.push('')
  lines.push('/** 有语义内容的页面数 */')
  lines.push('export const LEGACY_PAGE_CONTENT_COUNT = Object.keys(LEGACY_PAGE_CONTENT).length')
  lines.push('')
  lines.push('/**')
  lines.push(' * 取页面的语义内容。')
  lines.push(' * @param {string} dir 页面源码目录')
  lines.push(' * @returns {object} 语义内容（没有则空对象）')
  lines.push(' */')
  lines.push('export function getPageContent(dir) {')
  lines.push('  return LEGACY_PAGE_CONTENT[dir] || null')
  lines.push('}')
  lines.push('')
  lines.push('export default LEGACY_PAGE_CONTENT')
  lines.push('')
  return lines.join('\n')
}

const map = collect()
fs.writeFileSync(path.join(ROOT, 'src/lib/legacy/pageContent.js'), render(map), 'utf8')

let labels = 0
let stateKeys = 0
for (const c of map.values()) {
  labels += c.labels.length
  stateKeys += c.stateKeys.length
}
console.log(
  `✓ pageContent.js 已生成：${map.size} 个页面 · ${labels} 条文案 · ${stateKeys} 个状态字段`,
)
