/**
 * legacy/spec.js · 功能模块语义规格抽取（唯一真源）
 * ===============================================================
 * 从旧项目的真实源码片段里，解析出「这个功能长什么样」的规格，
 * 让本站能用 React + antd 原生重实现，而不是嵌 iframe 跑旧代码。
 *
 * 抽取维度：
 *   - pattern    ：UI 形态（表格列表 / 表单 / 图表 / 仪表盘 / 树 / 登录 / 详情 …）
 *   - columns    ：表格列（key / label / 类型）
 *   - fields     ：表单字段（key / label / 类型 / 必填）
 *   - filters    ：筛选条件（带候选项的单独给 options）
 *   - actions    ：页面动作按钮
 *   - metrics    ：KPI 指标卡
 *   - options    ：代码里的枚举常量（如 KINDS / STATUS）
 *
 * 设计原则：
 *   1. 只解析真实代码里出现的东西，解析不到就留空——不凭空造字段；
 *   2. 纯函数、无副作用，扫描器与测试共用；
 *   3. 兼容 Vue 模板、React JSX、纯 HTML 三种写法。
 */

/* ------------------------------------------------------------------ *
 * 常量
 * ------------------------------------------------------------------ */

/** UI 形态元信息（中文名 + 渲染器提示） */
export const PATTERN_META = {
  'table-list': { label: '表格列表', hint: '筛选区 + 数据表格 + 行操作' },
  'form-editor': { label: '表单编辑', hint: '字段表单 + 提交/重置' },
  'chart': { label: '图表看板', hint: 'ECharts 图表 + 图例' },
  'dashboard': { label: '仪表盘', hint: 'KPI 指标卡 + 图表区' },
  'tree': { label: '树形导航', hint: '目录树 / 组织树' },
  'login': { label: '登录注册', hint: '登录表单 / 注册表单' },
  'detail': { label: '详情页', hint: '描述列表 + 分区信息' },
  'settings': { label: '设置配置', hint: '分组配置项' },
  'list': { label: '卡片列表', hint: '卡片 / 列表流' },
  'document': { label: '文档说明', hint: 'Markdown / 说明文档' },
  'tool': { label: '工具脚本', hint: '命令 / 批处理 / 脚本集' },
  'unknown': { label: '通用页面', hint: '按代码结构推断的通用布局' },
}

/* ------------------------------------------------------------------ *
 * 工具
 * ------------------------------------------------------------------ */

/** 去空白 + 折叠成单行，便于正则匹配 */
function flat(code) {
  return code.replace(/\r/g, '')
}

/** 从一段属性串里取某个属性的值（支持 "..." 与 '...'） */
function attr(attrs, name) {
  const re = new RegExp(`${name}\\s*=\\s*["']([^"']*)["']`, 'i')
  const m = attrs.match(re)
  return m ? m[1] : ''
}

/** 判断一段属性串里是否出现某个属性名 */
function hasAttr(attrs, name) {
  return new RegExp(`(?:^|\\s)${name}\\s*=`, 'i').test(attrs)
}

/** 中文标签清洗：去掉占位符前缀，保留可读文本 */
function cleanLabel(raw) {
  if (!raw) return ''
  const text = String(raw)
    .replace(/^\s*(请输入|请选择|请填写|搜索|查询|关键词)\s*[:：]?\s*/, '')
    .replace(/[:：]\s*$/, '')
    .trim()
  /* 清洗后可能为空（如 label="："），回退到 key 的可读化结果 */
  return text || humanizeKey(String(raw))
}

/** 从 JS/TS 文本里提取形如 `{ v: 'x', n: '标签' }` 的枚举常量 */
function parseEnumConstants(code) {
  const out = {}
  /* ⚠ 必须带 g 标志：否则 exec 永远从同一位置匹配，while 循环会死锁 */
  const re = /(?:const|let|var)\s+([A-Z][A-Z0-9_]{2,})\s*=\s*\[([\s\S]{0,1200}?)\]/g
  let m
  while ((m = re.exec(code))) {
    /* 防御零宽匹配导致的死循环 */
    if (m[0].length === 0) {
      re.lastIndex += 1
      continue
    }
    const name = m[1]
    const body = m[2]
    const items = []
    const itemRe = /\{([^{}]*)\}/g
    let im
    while ((im = itemRe.exec(body))) {
      const obj = im[1]
      const label = (obj.match(/\b(?:n|label|name|title|text)\s*:\s*['"]([^'"]+)['"]/) || [])[1]
      const value = (obj.match(/\b(?:v|value|key|id)\s*:\s*['"]?([^'"}:,]+)['"]?/) || [])[1]
      if (label) items.push({ value: (value || label).trim(), label: label.trim() })
    }
    if (items.length >= 2) out[name] = items
  }
  return out
}

/* ------------------------------------------------------------------ *
 * 模块档案（与语义规格互补的事实抽取）
 * ------------------------------------------------------------------ */

/** 原生 HTML 标签：不算「用到的 UI 组件」 */
const HTML_TAGS = new Set([
  'a', 'abbr', 'b', 'br', 'button', 'code', 'dd', 'div', 'dl', 'dt', 'em',
  'form', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'hr', 'i', 'img', 'input',
  'label', 'li', 'ol', 'p', 'pre', 's', 'select', 'small', 'span', 'strong',
  'sub', 'sup', 'table', 'tbody', 'td', 'textarea', 'tfoot', 'th', 'thead',
  'tr', 'ul', 'video', 'audio', 'canvas', 'svg', 'path', 'g', 'defs', 'use',
])

/**
 * 抽取模块的「代码档案」。
 *
 * 为什么要有这一层：语义规格（列 / 字段 / 动作）只对「表格型 / 表单型」页面成立。
 * 全库 1880 个模块里，真正是表格页面的不到 300 个，其余是小组件、目录、
 * 文档、脚本、工具函数——它们没有「列」，但一定有：
 *   导出符号、依赖的库、用到的 UI 组件、props、状态字段、接口调用、目录文件清单。
 * 这些事实合起来就是「这个模块是干什么的」，比一句空白强得多。
 *
 * 另按语言分支补齐非 JS 生态的模块：
 *   - Python：函数、类、导入、Flask/FastAPI 路由
 *   - Java：类、方法、Spring 注解路由
 *   - Markdown：章节标题、列表条目（= 版本日志 / 需求文档的骨架）
 *
 * @param {string} code 模块源码（已扁平化）
 * @param {object} module 扫描器产出的模块对象
 * @param {string} [lang] 语言标签
 * @returns {object} 档案
 */
export function extractProfile(code, module, lang) {
  const src = String(code || '')

  /* ---- 导出符号 ---- */
  const exports = []
  const pushExport = (name) => {
    const n = String(name || '').trim()
    if (n && !exports.includes(n)) exports.push(n)
  }
  const reExport =
    /export\s+(?:default\s+)?(?:async\s+)?(?:function\*?|class|const|let|var)\s+([A-Za-z_$][\w$]*)/g
  let m
  while ((m = reExport.exec(src))) pushExport(m[1])
  const reDefault = /export\s+default\s+([A-Za-z_$][\w$]*)/g
  while (reDefault.exec(src)) pushExport('default')
  const reNamed = /export\s*\{([^}]+)\}/g
  while ((m = reNamed.exec(src))) {
    for (const part of m[1].split(',')) {
      const name = part.split(/\s+as\s+/)[0].trim()
      if (name) pushExport(name)
    }
  }
  /* Vue 选项式：export default { name: 'AppMain' } —— 组件名就是它的导出符号 */
  const reVueName = /export\s+default\s*\{[^}]{0,200}?\bname\s*:\s*['"]([^'"]+)['"]/s
  if ((m = reVueName.exec(src))) pushExport(m[1])

  /* ---- 外部依赖（去掉相对路径与项目内别名） ---- */
  const imports = []
  const pushImport = (pkg) => {
    const p = String(pkg || '').trim()
    if (!p) return
    if (p.startsWith('.') || p.startsWith('/') || p.startsWith('@/') || p.startsWith('~/')) return
    if (/^[a-zA-Z]:[\\/]/.test(p)) return
    const short = p.startsWith('@')
      ? p.split('/').slice(0, 2).join('/')
      : p.split('/')[0]
    if (!imports.includes(short)) imports.push(short)
  }
  const reImport = /(?:^|[^\w.])import\s+(?:[\s\S]{0,200}?)\s*from\s*['"]([^'"]+)['"]/g
  while ((m = reImport.exec(src))) pushImport(m[1])
  const reBare = /(?:^|[^\w.])import\s*['"]([^'"]+)['"]/g
  while ((m = reBare.exec(src))) pushImport(m[1])
  const reRequire = /require\s*\(\s*['"]([^'"]+)['"]\s*\)/g
  while ((m = reRequire.exec(src))) pushImport(m[1])

  /* ---- 用到的 UI 组件标签 ---- */
  const elements = []
  const pushEl = (tag) => {
    const t = String(tag || '').trim()
    if (!t || HTML_TAGS.has(t.toLowerCase())) return
    /* 带点的不是组件标签：多半是 TS 泛型
       （useState<React.SetStateAction<T>> 会被截成 React.SetStateAction）。 */
    if (t.includes('.')) return
    if (!/^[A-Z]/.test(t) && !/^[a-z]+-[a-z-]+$/.test(t)) return
    if (!elements.includes(t)) elements.push(t)
  }
  /* ⚠ 标签名必须允许连字符：组件库标签全是连字符形式
     （el-button / router-view / a-table / my-custom-field），
     早先写成 [\w.]* 会把它们截断成 el / router 而丢掉，
     于是 Vue 子应用的组件清单整片是空的。 */
  const reJsx = /<([A-Za-z][\w.-]*)/g
  while ((m = reJsx.exec(src))) pushEl(m[1])

  /* ---- props ---- */
  const props = []
  const pushProp = (name) => {
    const p = String(name || '').trim()
    if (!p || p.includes('...')) return
    if (!props.includes(p)) props.push(p)
  }
  /* React 函数组件参数解构：function Foo({ a, b: c, d = 1 }) */
  const reDestruct = /(?:function\s+[A-Za-z_$][\w$]*\s*|\(\s*)\(\s*\{([^{}]{1,400})\}\s*\)\s*=>/g
  while ((m = reDestruct.exec(src))) {
    for (const part of m[1].split(',')) {
      const key = part.split(':')[0].split('=')[0].trim()
      if (/^[A-Za-z_$][\w$]*$/.test(key)) pushProp(key)
    }
  }
  /* this.props.xxx / props.xxx 读取 */
  const rePropUse = /\bprops\.([A-Za-z_$][\w$]*)/g
  while ((m = rePropUse.exec(src))) pushProp(m[1])
  /* class 组件：const { a, b } = this.props */
  const rePropDestructure = /(?:const|let|var)\s*\{([^{}]{1,300})\}\s*=\s*this\.props/g
  while ((m = rePropDestructure.exec(src))) {
    for (const part of m[1].split(',')) {
      const key = part.split(':')[0].split('=')[0].trim()
      if (/^[A-Za-z_$][\w$]*$/.test(key)) pushProp(key)
    }
  }
  /* TS interface XxxProps { a: string } */
  const reIface = /interface\s+[A-Za-z_$][\w$]*Props\s*\{([^{}]{1,600})\}/g
  while ((m = reIface.exec(src))) {
    for (const part of m[1].split(/[\n;]/)) {
      const key = part.split(':')[0].replace(/^\s*(readonly\s+)?/, '').trim()
      if (/^[A-Za-z_$][\w$]*$/.test(key)) pushProp(key)
    }
  }
  /* Vue props: { a: { type: String } } */
  const reVueProps = /props\s*:\s*\{([^{}]{1,600})\}/g
  while ((m = reVueProps.exec(src))) {
    for (const part of m[1].split(',')) {
      const key = part.split(':')[0].trim()
      if (/^[A-Za-z_$][\w$]*$/.test(key)) pushProp(key)
    }
  }

  /* ---- 状态字段 ---- */
  const state = []
  const pushState = (name) => {
    const s = String(name || '').trim()
    if (s && !state.includes(s)) state.push(s)
  }
  const reUseState = /(?:const|let|var)\s*\[\s*([A-Za-z_$][\w$]*)\s*,\s*set[A-Za-z_$][\w$]*\s*\]\s*=\s*useState/g
  while ((m = reUseState.exec(src))) pushState(m[1])
  const reThisState = /this\.state\s*=\s*\{([^{}]{1,600})\}/g
  while ((m = reThisState.exec(src))) {
    for (const part of m[1].split(',')) {
      const key = part.split(':')[0].trim()
      if (/^[A-Za-z_$][\w$]*$/.test(key)) pushState(key)
    }
  }
  const reObjState = /(?:const|let|var)\s+[A-Za-z_$][\w$]*State\s*=\s*\{([^{}]{1,600})\}/g
  while ((m = reObjState.exec(src))) {
    for (const part of m[1].split(',')) {
      const key = part.split(':')[0].trim()
      if (/^[A-Za-z_$][\w$]*$/.test(key)) pushState(key)
    }
  }
  /* Vue 选项式：data() { return { a, b } } */
  const reVueData = /\bdata\s*\(\s*\)\s*\{[\s\S]{0,400}?return\s*\{([^{}]{1,400})\}/g
  while ((m = reVueData.exec(src))) {
    for (const part of m[1].split(',')) {
      const key = part.split(':')[0].trim()
      if (/^[A-Za-z_$][\w$]*$/.test(key)) pushState(key)
    }
  }

  /* ---- 接口调用 ---- */
  const apis = []
  const pushApi = (name) => {
    const a = String(name || '').trim()
    if (a && !apis.includes(a)) apis.push(a)
  }
  const reFetch = /\b(?:fetch|axios\.(?:get|post|put|delete|patch|request)|\$http\.(?:get|post)|http\.(?:get|post))\s*\(/g
  while ((m = reFetch.exec(src))) {
    const call = m[0].replace(/\s*\($/, '').replace(/\.$/, '')
    pushApi(call.startsWith('axios.') ? call.slice(6) : call)
  }

  /* ---- 目录文件清单（扫描器采集） ---- */
  const dirFiles = (module?.snippet?.dirFiles || [])
    .map((f) => ({ file: f.file, lines: f.lines }))
    .slice(0, 40)

  /* ---- 非 JS 生态的补充抽取 ---- */
  const functions = []
  const classes = []
  const routes = []
  const sections = []
  const entries = []
  const pushInto = (arr, v) => {
    const s = String(v || '').trim()
    if (s && !arr.includes(s)) arr.push(s)
  }

  const isPython = lang === 'python'
  const isJava = lang === 'java'
  const isDoc = lang === 'text' || lang === 'markdown' || /\.md$/i.test(module?.snippet?.file || '')

  if (isPython) {
    /* Python：函数 / 类 / 导入 / 框架路由 */
    const reDef = /^\s*def\s+([A-Za-z_][\w]*)\s*\(/gm
    while ((m = reDef.exec(src))) pushInto(functions, m[1])
    const reCls = /^\s*class\s+([A-Za-z_][\w]*)\s*[:(]/gm
    while ((m = reCls.exec(src))) pushInto(classes, m[1])
    const rePyImport = /^\s*(?:import\s+([A-Za-z_][\w.]*)|from\s+([A-Za-z_][\w.]*)\s+import\s+)/gm
    while ((m = rePyImport.exec(src))) pushInto(imports, m[1] || m[2])
    const rePyRoute = /@\s*(?:app|router|api|blueprint|bp)\.(?:route|get|post|put|delete|patch)\s*\(\s*['"]([^'"]+)['"]/g
    while ((m = rePyRoute.exec(src))) pushInto(routes, m[1])
    const rePyConst = /^\s*([A-Z][A-Z0-9_]{2,})\s*=/gm
    while ((m = rePyConst.exec(src))) pushInto(exports, m[1])
  }

  if (isJava) {
    /* Java：类 / 方法 / Spring 注解路由 */
    const reJCls = /\b(?:public|private|protected)?\s*(?:final\s+|abstract\s+)?class\s+([A-Za-z_][\w]*)/g
    while ((m = reJCls.exec(src))) pushInto(classes, m[1])
    const reJMethod = /\b(?:public|private|protected)\s+(?:static\s+)?(?:final\s+)?[\w<>[\],.?\s]+\s+([a-z][\w]*)\s*\([^)]*\)\s*\{/g
    while ((m = reJMethod.exec(src))) pushInto(functions, m[1])
    const reJImport = /^\s*import\s+(?:static\s+)?([\w.]+);/gm
    while ((m = reJImport.exec(src))) pushInto(imports, m[1])
    const reJRoute = /@(?:RequestMapping|GetMapping|PostMapping|PutMapping|DeleteMapping|PatchMapping)\s*\(\s*(?:value\s*=\s*)?['"]([^'"]*)['"]/g
    while ((m = reJRoute.exec(src))) pushInto(routes, m[1])
  }

  if (isDoc) {
    /* Markdown：章节标题 = 文档骨架；列表条目 = 具体条目 */
    const reHead = /^\s{0,3}#{1,4}\s+(.+?)\s*$/gm
    while ((m = reHead.exec(src))) pushInto(sections, m[1])
    const reLi = /^\s{0,4}[-*+]\s+(.{2,160})$/gm
    while ((m = reLi.exec(src))) pushInto(entries, m[1])
    const reOl = /^\s{0,4}\d+\.\s+(.{2,160})$/gm
    while ((m = reOl.exec(src))) pushInto(entries, m[1])
  }

  /* PHP：类 / 函数 / 命名空间 / 路由（ThinkPHP、Laravel 生态） */
  if (lang === 'php') {
    const rePhpCls = /^\s*(?:final\s+|abstract\s+)?class\s+([A-Za-z_][\w]*)/gm
    while ((m = rePhpCls.exec(src))) pushInto(classes, m[1])
    const rePhpFn = /^\s*(?:public\s+|private\s+|protected\s+|static\s+)*function\s+([A-Za-z_][\w]*)\s*\(/gm
    while ((m = rePhpFn.exec(src))) pushInto(functions, m[1])
    const rePhpNs = /^\s*namespace\s+([A-Za-z_][\w\\]*)/gm
    while ((m = rePhpNs.exec(src))) pushInto(sections, `namespace ${m[1]}`)
    const rePhpUse = /^\s*use\s+([A-Za-z_][\w\\]*)/gm
    while ((m = rePhpUse.exec(src))) pushInto(imports, m[1])
    const rePhpRoute = /Route::(?:get|post|put|delete|any|group)\s*\(\s*['"]([^'"]+)['"]/g
    while ((m = rePhpRoute.exec(src))) pushInto(routes, m[1])
  }

  /* HTML：标题 / 外链资源 / 表单域 */
  const assets = []
  if (lang === 'html') {
    const reTitle = /<title[^>]*>([^<]{1,120})<\/title>/i
    if ((m = reTitle.exec(src))) pushInto(sections, m[1].trim())
    /* 外链资源单独成维度：CSS / 插件脚本不是「依赖库」，
       混进 imports 会让依赖清单失真。 */
    const reSrc = /<(?:script[^>]+src|link[^>]+href)\s*=\s*['"]([^'"]+)['"]/gi
    while ((m = reSrc.exec(src))) pushInto(assets, m[1])
    const reInput = /<input[^>]*name\s*=\s*['"]([^'"]+)['"]/gi
    while ((m = reInput.exec(src))) pushInto(props, m[1])
    const reHtmlTag = /<([a-z][a-z0-9-]*)\b/gi
    while ((m = reHtmlTag.exec(src))) pushEl(m[1])
  }

  /* 压缩库的版本标识：/*! jQuery v3.5.1 … *\/ 这类头注释 */
  const libs = []
  const reLib = /\/\*!\s*([A-Za-z@][\w@.\- ]{1,40}?)\s+v?(\d[\d.]*)/g
  while ((m = reLib.exec(src))) pushInto(libs, `${m[1].trim()} ${m[2]}`)

  return {
    exports: exports.slice(0, 24),
    imports: imports.slice(0, 24),
    elements: elements.slice(0, 32),
    props: props.slice(0, 24),
    state: state.slice(0, 24),
    apis: apis.slice(0, 16),
    functions: functions.slice(0, 24),
    classes: classes.slice(0, 16),
    routes: routes.slice(0, 16),
    sections: sections.slice(0, 20),
    entries: entries.slice(0, 20),
    libs: libs.slice(0, 8),
    assets: assets.slice(0, 20),
    dirFiles,
  }
}

/* ------------------------------------------------------------------ *
 * 各语言形态的抽取
 * ------------------------------------------------------------------ */

/** Vue 模板：el-table-column / el-form-item / el-button / el-menu-item */
function extractVue(code) {
  const columns = []
  const fields = []
  const actions = []

  // 表格列
  const colRe = /<el-table-column\b([^>]*)>/g
  let m
  while ((m = colRe.exec(code))) {
    const attrs = m[1]
    const prop = attr(attrs, 'prop')
    const label = attr(attrs, 'label')
    const type = attr(attrs, 'type')
    if (type === 'index') {
      columns.push({ key: '__index', label: '#', type: 'index' })
    } else if (prop || label) {
      columns.push({ key: prop || label, label: cleanLabel(label || prop), type: 'text' })
    }
  }

  // 表单项
  const fiRe = /<el-form-item\b([^>]*)>([\s\S]{0,400}?)<\/el-form-item>/g
  while ((m = fiRe.exec(code))) {
    const attrs = m[1]
    const body = m[2]
    const prop = attr(attrs, 'prop')
    const label = cleanLabel(attr(attrs, 'label'))
    const ctl = detectControl(body)
    if (!prop && !label) continue
    fields.push({ key: prop || label || `field_${fields.length + 1}`, label: label || prop, type: ctl.type })
  }

  // 按钮
  const btnRe = /<el-button\b([^>]*)>([\s\S]{0,80}?)<\/el-button>/g
  while ((m = btnRe.exec(code))) {
    const text = cleanLabel(m[2].replace(/<[^>]+>/g, ''))
    if (!text) continue
    const kind = hasAttr(m[1], 'type="primary"') ? 'primary' : 'default'
    actions.push({ label: text, type: kind })
  }

  return { columns, fields, actions }
}

/** 在一段模板里找出用到的表单控件 */
function detectControl(body) {
  const order = [
    ['el-select', 'select'],
    ['el-date-picker', 'date'],
    ['el-time-picker', 'time'],
    ['el-input-number', 'number'],
    ['el-switch', 'switch'],
    ['el-radio-group', 'radio'],
    ['el-checkbox-group', 'checkbox'],
    ['el-slider', 'slider'],
    ['el-rate', 'rate'],
    ['el-upload', 'upload'],
    ['el-cascader', 'cascader'],
    ['el-tree-select', 'tree-select'],
    ['el-autocomplete', 'autocomplete'],
    ['el-transfer', 'transfer'],
    ['el-color-picker', 'color'],
    ['el-input', 'input'],
  ]
  for (const [tag, type] of order) {
    if (body.includes(`<${tag}`)) {
      if (tag === 'el-input') {
        if (/type\s*=\s*["']textarea["']/.test(body)) return { type: 'textarea' }
        if (/type\s*=\s*["']password["']/.test(body)) return { type: 'password' }
        if (/type\s*=\s*["']number["']/.test(body)) return { type: 'number' }
      }
      return { type }
    }
  }
  if (/type\s*=\s*["']password["']/.test(body)) return { type: 'password' }
  return { type: 'input' }
}

/** React JSX：antd columns 数组 / Button 文案 / 表单项 */
function extractReact(code) {
  const columns = []
  const fields = []
  const actions = []

  // antd columns: [{ title: 'X', dataIndex: 'y' }]
  const colBlock = /(?:const|let|var)\s+\w*[Cc]olumns?\w*\s*=\s*\[([\s\S]{0,4000}?)\]\s*\n/g
  let m
  while ((m = colBlock.exec(code))) {
    const body = m[1]
    const itemRe = /\{([^{}]*)\}/g
    let im
    while ((im = itemRe.exec(body))) {
      const obj = im[1]
      const title = (obj.match(/\btitle\s*:\s*['"]([^'"]+)['"]/) || [])[1]
      const dataIndex = (obj.match(/\bdataIndex\s*:\s*['"]([^'"]+)['"]/) || [])[1]
      if (!title) continue
      columns.push({ key: dataIndex || title, label: cleanLabel(title), type: 'text' })
    }
  }
  // 若上面没抓到，兜底用 dataIndex/title 组合扫一遍
  if (!columns.length) {
    const pairRe = /title\s*:\s*['"]([^'"]{1,20})['"][\s\S]{0,80}?dataIndex\s*:\s*['"]([^'"]+)['"]/g
    while ((m = pairRe.exec(code))) {
      columns.push({ key: m[2], label: cleanLabel(m[1]), type: 'text' })
    }
  }

  /* 兜底 2：对象字面量形式的列定义 { key: 'x', title: 'X' } 或 { prop: 'x', label: 'X' } */
  if (!columns.length) {
    const objColRe = /\{[^{}]{0,200}?(?:dataIndex|prop|key|field)\s*:\s*['"]([^'"]+)['"][^{}]{0,140}?(?:title|label|text|name)\s*:\s*['"]([^'"]{1,30})['"][^{}]{0,60}\}/g
    while ((m = objColRe.exec(code))) {
      const label = cleanLabel(m[2])
      if (!label || /^(title|label|name|text)$/i.test(label)) continue
      columns.push({ key: m[1], label, type: 'text' })
    }
  }

  /* 兜底 3：TS interface / type 定义的字段（工程里很常见） */
  if (!columns.length) {
    const ifaceRe = /(?:interface|type)\s+[A-Z]\w*(?:Row|Item|ItemType|Record|Entity|Model|Schema|Info|Detail|Vo|DTO|Config|Form)\w*\s*(?:=\s*\{|\{)([\s\S]{0,1500}?)\n\}/g
    while ((m = ifaceRe.exec(code))) {
      const body = m[1]
      const fieldRe = /(?:^|[;,\n])\s*(\w+)\s*\??\s*:\s*([\w'"]+(?:\[\])?)/g
      let fm
      let count = 0
      while ((fm = fieldRe.exec(body)) && count < 14) {
        const key = fm[1]
        if (/^(type|interface|extends|readonly|keyof|typeof|export)$/.test(key)) continue
        columns.push({ key, label: humanizeKey(key), type: mapTsType(fm[2]) })
        count += 1
      }
    }
  }

  // JSX 表单项：<Form.Item label="X" name="y" rules={[...]}>
  const fiRe = /<Form\.Item\b([^>]*)>/g
  while ((m = fiRe.exec(code))) {
    const attrs = m[1]
    const label = cleanLabel(attr(attrs, 'label'))
    const name = attr(attrs, 'name')
    const required = /rules\s*=|required/.test(attrs)
    fields.push({ key: name || label || `field_${fields.length + 1}`, label: label || name, type: 'input', required })
  }

  // Button 文案：<Button ...>文案</Button>
  const btnRe = /<Button\b([^>]*)>([\s\S]{0,60}?)<\/Button>/g
  while ((m = btnRe.exec(code))) {
    const text = cleanLabel(m[2].replace(/<[^>]+>/g, '').replace(/\{[^}]*\}/g, ''))
    if (!text) continue
    const kind = /type\s*=\s*["']primary["']/.test(m[1]) ? 'primary' : 'default'
    actions.push({ label: text, type: kind })
  }

  return { columns, fields, actions }
}

/** 驼峰 / 下划线 key → 可读标签（只映射高频词，其余保留原样） */
function humanizeKey(key) {
  if (!key) return ''
  if (/[一-龥]/.test(key)) return key
  /* 先按驼峰与下划线拆词，再逐词映射 */
  const parts = key.replace(/[_-]+/g, ' ').replace(/([a-z0-9])([A-Z])/g, '$1 $2').split(' ').filter(Boolean)
  if (!parts.length) return key
  const dict = {
    id: 'ID', name: '名称', code: '编码', status: '状态', type: '类型', time: '时间',
    date: '日期', user: '用户', role: '角色', dept: '部门', room: '房间', device: '设备',
    asset: '资产', count: '数量', total: '合计', price: '金额', amount: '金额',
    level: '级别', state: '状态', desc: '说明', remark: '备注', address: '地址',
    phone: '电话', email: '邮箱', tag: '标签', number: '编号', model: '型号',
    vendor: '厂商', version: '版本', source: '来源', title: '标题', content: '内容',
    size: '大小', weight: '重量', temp: '温度', humidity: '湿度', alarm: '告警',
    location: '位置', category: '分类', label: '标签', serial: '序列号',
    keyword: '关键词', key: '键值', word: '词条', order: '排序', sort: '排序',
    parent: '上级', children: '下级', node: '节点', owner: '负责人', manager: '主管',
    hospital: '机构', company: '公司', project: '项目', task: '任务', fault: '故障',
    error: '错误', result: '结果', score: '评分', progress: '进度', building: '楼栋',
    floor: '楼层', area: '区域', capacity: '容量', duration: '时长', plan: '计划',
    target: '目标', actual: '实际', online: '在线', enabled: '启用', active: '活跃',
    sn: '序列号', ip: 'IP', mac: 'MAC', uuid: 'UUID',
  }
  const mapped = parts.map((w) => {
    const lower = w.toLowerCase()
    if (dict[lower]) return dict[lower]
    /* 双词组合（keyword / sortOrder 这类）优先整体查 */
    const joined = parts.join('').toLowerCase()
    if (parts.length === 1 && dict[joined]) return dict[joined]
    return w
  })
  /* 映射后若全是英文且没查到任何中文，补一个「字段」前缀避免空标签 */
  const text = mapped.join(' ')
  if (!/[一-龥]/.test(text)) {
    const joined = parts.join('').toLowerCase()
    if (dict[joined]) return dict[joined]
    return `${text}字段`
  }
  return text
}

/** TS 类型 → 站点控件类型 */
function mapTsType(ts) {
  const t = String(ts).toLowerCase()
  if (t.includes('boolean')) return 'switch'
  if (t.includes('number')) return 'number'
  if (t.includes('date') || t.includes('time')) return 'date'
  if (t.includes('[]') || t.includes('enum') || t.includes('union')) return 'select'
  return 'input'
}

/* ------------------------------------------------------------------ *
 * 通用兜底：从代码结构反推字段
 * ------------------------------------------------------------------ */

/** 常见「数据字段」名——命中这些才当成真正的业务列，避免把噪音当列 */
const FIELD_HINTS = [
  'id', 'name', 'code', 'status', 'type', 'title', 'label', 'user', 'role', 'dept',
  'department', 'room', 'device', 'asset', 'count', 'total', 'price', 'amount', 'level',
  'state', 'remark', 'desc', 'description', 'address', 'phone', 'email', 'tag', 'number',
  'model', 'vendor', 'version', 'source', 'content', 'size', 'weight', 'temp', 'temperature',
  'humidity', 'alarm', 'location', 'category', 'date', 'time', 'create', 'update', 'creator',
  'updater', 'serial', 'sn', 'mac', 'ip', 'online', 'enabled', 'active', 'sort', 'order',
  'parent', 'children', 'node', 'owner', 'manager', 'hospital', 'company', 'project',
  'task', 'orderNo', 'workOrder', 'fault', 'error', 'result', 'score', 'progress',
  'building', 'floor', 'area', 'capacity', 'duration', 'plan', 'target', 'actual',
]

/**
 * 从代码里的对象字面量反推「有哪些数据字段」。
 * 依据来源：mock 数据行、state 对象、接口返回赋值。
 * @param {string} code 源码
 * @returns {Array<{key: string, label: string, type: string}>} 列定义
 */
function inferColumnsFromCode(code) {
  const out = []
  const seen = new Set()

  /* 来源 1：对象字面量的 key 集合 { a: 1, b: 'x' } */
  const objRe = /\{([^{}\n]{4,400})\}/g
  let m
  let guard = 0
  while ((m = objRe.exec(code)) && guard < 200) {
    guard += 1
    const body = m[1]
    const kvRe = /(\w+)\s*:\s*(?:['"][^'"]{0,40}['"]|-?\d+(?:\.\d+)?|true|false|null)/g
    let km
    const keys = []
    while ((km = kvRe.exec(body))) keys.push(km[1])
    /* 至少 3 个已知业务字段才认定为一条数据记录 */
    const known = keys.filter((k) => FIELD_HINTS.includes(k))
    if (known.length >= 3) {
      for (const k of keys) {
        if (seen.has(k)) continue
        if (!FIELD_HINTS.includes(k) && keys.length > 14) continue
        seen.add(k)
        out.push({ key: k, label: humanizeKey(k), type: 'text' })
      }
      if (out.length >= 10) break
    }
  }
  return out.slice(0, 10)
}

/**
 * 从代码里的受控组件 / state 名反推表单字段。
 * @param {string} code 源码
 * @returns {Array<{key: string, label: string, type: string}>} 表单字段
 */
function inferFieldsFromCode(code) {
  const out = []
  const seen = new Set()

  /* 来源 1：useState 的初始对象 { a: '', b: '' } */
  const stateRe = /useState\s*\(\s*\{([^{}]{4,400})\}/g
  let m
  while ((m = stateRe.exec(code))) {
    const kvRe = /(\w+)\s*:\s*(['"])([^'"]*)\2/g
    let km
    while ((km = kvRe.exec(m[1]))) {
      const key = km[1]
      if (seen.has(key)) continue
      seen.add(key)
      out.push({ key, label: humanizeKey(key), type: 'input' })
    }
  }

  /* 来源 1b：useState 的单值形态 useState('xxx') —— 常见于登录表单 */
  if (!out.length) {
    const singleRe = /useState\s*\(\s*['"]([^'"]{1,40})['"]\s*\)/g
    while ((m = singleRe.exec(code))) {
      const label = cleanLabel(m[1])
      if (!label) continue
      const key = `f_${out.length + 1}`
      if (seen.has(key)) continue
      seen.add(key)
      out.push({ key, label, type: 'input' })
    }
  }

  /* 来源 2：受控组件 value={xxx.yyy} —— 推字段名 */
  if (!out.length) {
    const boundRe = /(?:value|defaultValue)\s*=\s*\{\s*\w+\.(\w+)\s*\}/g
    while ((m = boundRe.exec(code))) {
      const key = m[1]
      if (seen.has(key)) continue
      seen.add(key)
      out.push({ key, label: humanizeKey(key), type: 'input' })
    }
  }

  /* 来源 2b：useRef('xxx') —— 老式 React 表单（antd v3/v4 时代很常见） */
  if (!out.length) {
    const refRe = /useRef\s*\(\s*['"]?([A-Za-z_$][\w$]*)['"]?\s*\)/g
    while ((m = refRe.exec(code))) {
      const key = m[1]
      if (seen.has(key)) continue
      if (/^(null|undefined|true|false)$/.test(key)) continue
      seen.add(key)
      out.push({ key, label: humanizeKey(key), type: guessControlType(key) })
    }
  }

  /* 来源 3：表单 label="xxx" */
  if (!out.length) {
    const labelRe = /(?:label|placeholder)\s*=\s*["']([^"']{1,24})["']/g
    while ((m = labelRe.exec(code))) {
      const label = cleanLabel(m[1])
      if (!label) continue
      const key = `f_${out.length + 1}`
      if (seen.has(key)) continue
      seen.add(key)
      out.push({ key, label, type: 'input' })
    }
  }

  /* 来源 4：中文提示文案（message.error('请输入xxx')）—— 反推字段 */
  if (!out.length) {
    const msgRe = /(?:message\.(?:error|warning|info)|toast|notify)\s*\(\s*['"](请输入|请选择|请填写)([^'"]{1,20})['"]/g
    while ((m = msgRe.exec(code))) {
      const label = `${m[1]}${m[2]}`.replace(/^(请输入|请选择|请填写)/, '')
      if (!label) continue
      const key = `f_${out.length + 1}`
      if (seen.has(key)) continue
      seen.add(key)
      out.push({ key, label, type: 'input' })
    }
  }

  return out.slice(0, 10)
}

/** 变量名 → 控件类型猜测 */
function guessControlType(key) {
  const k = key.toLowerCase()
  if (/pass|pwd|secret|token/.test(k)) return 'password'
  if (/phone|mobile|tel/.test(k)) return 'input'
  if (/date|time/.test(k)) return 'date'
  if (/count|num|qty|amount|price|size/.test(k)) return 'number'
  if (/enable|active|disabled|switch|checked/.test(k)) return 'switch'
  if (/type|status|category|kind|level/.test(k)) return 'select'
  return 'input'
}
function extractHtml(code) {
  const columns = []
  const fields = []
  const actions = []
  const thRe = /<th\b[^>]*>([\s\S]{0,60}?)<\/th>/g
  let m
  while ((m = thRe.exec(code))) {
    const label = cleanLabel(m[1].replace(/<[^>]+>/g, ''))
    if (!label) continue
    columns.push({ key: `col_${columns.length + 1}`, label, type: 'text' })
  }
  const lbRe = /<label\b[^>]*>([\s\S]{0,60}?)<\/label>/g
  while ((m = lbRe.exec(code))) {
    const label = cleanLabel(m[1].replace(/<[^>]+>/g, ''))
    if (label) fields.push({ key: `field_${fields.length + 1}`, label, type: 'input' })
  }
  const btnRe = /<button\b[^>]*>([\s\S]{0,60}?)<\/button>/g
  while ((m = btnRe.exec(code))) {
    const label = cleanLabel(m[1].replace(/<[^>]+>/g, ''))
    if (label) actions.push({ label, type: 'default' })
  }
  return { columns, fields, actions }
}

/* ------------------------------------------------------------------ *
 * 形态判定
 * ------------------------------------------------------------------ */

function detectPattern(code, lang, found) {
  const c = code
  const hasChart = /echarts|Chart\s*=|option\s*=|series\s*:/.test(c)
  const hasTable = found.columns.length > 0 || /<el-table\b|Table\b|DataGrid|el-table-column/.test(c)
  const hasForm = found.fields.length > 0 || /<Form\b|<form\b|el-form\b/.test(c)
  const hasTree = /<Tree\b|el-tree\b|TreeView|treeData/.test(c)
  const hasLogin = /login|Login|登录|password|rememberMe|captcha/i.test(c)
  const hasDashboard = /dashboard|Dashboard|仪表盘|工作台|KPI|statistic|StatCard|指标卡/.test(c)
  const hasDetail = /Descriptions\b|detail|Detail|详情/.test(c)
  const hasSettings = /setting|Setting|配置|Config/.test(c)
  const hasCard = /Card\b|card-list|卡片/.test(c)

  /* 登录的强特征：出现账号 / 密码 / 记住我 这类语义字段 */
  const allFieldKeys = [...(found.fields || []), ...(found.rawFields || [])]
  const loginFields = allFieldKeys.filter((f) =>
    /^(loginname|loginName|username|userName|account|password|passwd|pwd|captcha|verifyCode|rememberMe|loginPassword)$/i.test(f.key || '') ||
    /账号|用户名|密码|验证码|记住/i.test(f.label || '')).length
  /* 登录的代码特征：登录接口 / 记住我 / 验证码 */
  const loginCode = /loginaction|login\(|doLogin|handleLogin|rememberMe|captcha|verifyCode|loginName|loginPassword/i.test(c)

  // 优先级：图表 > 树 > 登录 > 仪表盘 > 表格 > 表单 > 详情 > 设置 > 卡片 > 通用
  if (hasChart && (hasDashboard || (/echarts/.test(c) && hasTable))) return 'dashboard'
  if (hasChart) return 'chart'
  if (hasTree && !hasTable) return 'tree'
  if (hasLogin && !hasTable && (loginFields >= 2 || (loginCode && found.fields.length <= 6) || found.fields.length <= 4)) return 'login'
  if (hasDashboard) return 'dashboard'
  if (hasTable && hasForm) return 'table-list'
  if (hasTable) return 'table-list'
  if (hasForm) return 'form-editor'
  if (hasDetail) return 'detail'
  if (hasSettings) return 'settings'
  if (hasCard) return 'list'
  return 'unknown'
}

/* ------------------------------------------------------------------ *
 * 主入口
 * ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ *
 * 规格片段来源
 * ------------------------------------------------------------------ */

/**
 * 规格片段正文表（来自 projectsExtra.js）。
 * projects.js 里 snippet.extra 的 { file, ref } 指向本表下标。
 * 用动态注入而非静态 import——避免把大文件拖进所有引用方。
 * @type {Array<object>|null}
 */
let EXTRA_TABLE = null

/**
 * 注入规格片段表。
 * @param {Array<object>} table 片段数组
 */
export function setExtraTable(table) {
  EXTRA_TABLE = table
}

/**
 * 取某个模块的规格片段正文。
 * @param {object} module 模块对象
 * @returns {Array<string>} 片段源码数组
 */
function extraCodes(module) {
  const refs = module?.snippet?.extra || []
  if (!refs.length) return []
  const out = []
  for (const r of refs) {
    /* 兼容两种形态：{ file, ref }（拆分后）或 { file, code }（未拆分） */
    if (typeof r.code === 'string') {
      out.push(r.code)
      continue
    }
    if (!EXTRA_TABLE) continue
    const hit = EXTRA_TABLE[r.ref]
    if (hit?.code) out.push(hit.code)
  }
  return out
}

/**
 * 抽取一个功能模块的语义规格。
 * @param {object} module 扫描器产出的模块对象（需含 snippet.code）
 * @returns {object} 规格对象
 */
export function extractSpec(module) {
  const code = module?.snippet?.code || ''
  const lang = module?.snippet?.lang || 'text'
  const flatCode = flat(code)

  /* 入口片段之外的规格文件（列定义 / 常量 / 配置）同样要解析——
     很多模块的表格列并不写在入口文件里。 */
  const extras = extraCodes(module).map((c) => flat(c))
  const allCode = extras.length ? `${flatCode}\n${extras.join('\n')}` : flatCode

  const vue = extractVue(allCode)
  const react = extractReact(allCode)
  const html = extractHtml(allCode)

  // 三种抽取结果取「列最多」的那份为主，避免 Vue 模板里的 JS 噪声干扰
  const candidates = [vue, react, html]
  const primary = candidates.reduce((best, cur) => (cur.columns.length > best.columns.length ? cur : best), candidates[0])

  let columns = dedupeBy(primary.columns, 'key')
  let fields = dedupeBy(primary.fields, 'key')
  const enums = parseEnumConstants(allCode)

  /* 兜底：三种写法都没抽到列时，从代码里的字段声明反推。
     依据：state 对象字面量、接口字段、mock 数据的 key。 */
  if (!columns.length) {
    columns = inferColumnsFromCode(allCode)
  }
  /* 兜底：没抽到字段时，从受控组件 / state 名反推表单字段 */
  if (!fields.length) {
    fields = inferFieldsFromCode(allCode)
  }

  /* 最后一道保险：任何列 / 字段都必须有可读标签——
     没有标签的列在界面上就是一堆空白表头，对读者毫无意义。
     字段再过一道可读性闸：CR / 1 / medicalEquipment 这类从初始值推出来的
     「标签」会被挡掉，否则表单域里就是一排看不懂的标题。 */
  columns = columns.map((c) => ({ ...c, label: c.label?.trim() || humanizeKey(c.key) || '字段' }))
  /* 列也要挡 i18n 残骸：Vue 模板里的 {{$t('x.y')}} 会被抽成「列 $t(」 */
  columns = columns.filter((c) => !isI18nKey(c.label))
  fields = fields
    .map((f) => ({ ...f, label: f.label?.trim() || humanizeKey(f.key) || '字段' }))
    .filter((f) => isReadableLabel(f.label))

  /* 动作与枚举里的 i18n 键要挡掉——
     旧项目里 <Button>{t('brand.add')}</Button> 会被抽成「动作 brand.add」，
     那不是界面文案，是旧项目自己的翻译键。
     （英文单词按钮 Add / Edit / Delete 不受影响：它们没有点分形态。） */
  const cleanActions = dedupeBy(primary.actions, 'label')
    .filter((a) => !isI18nKey(a.label))
  const enumsClean = {}
  for (const [name, items] of Object.entries(enums)) {
    const kept = items.filter((x) => typeof x === 'string' && !isI18nKey(x))
    if (kept.length) enumsClean[name] = kept
  }

  // 枚举常量 → 候选项（给 select / radio 用）
  const options = Object.entries(enumsClean).map(([name, items]) => ({ name, items }))

  // KPI 指标：从数组里找形如 { label, value } 的统计对象
  const metrics = extractMetrics(allCode)

  /* 形态判定要同时看「原始字段」和「推断字段」——
     登录页常用 useRef 拿值，正则抽不到 label，但变量名能识别。 */
  const pattern = detectPattern(allCode, lang, {
    columns,
    fields,
    actions: cleanActions,
    rawFields: primary.fields,
  })

  // 筛选项 = 表单字段里出现在搜索区的部分（关键词 / 查询 / 状态 / 时间等）
  const filterWords = /搜索|查询|关键词|关键字|状态|类型|时间|日期|范围|筛选|级别|分类|区域|部门|科室|楼栋|楼层|角色|用户|名称|编号|code|search|keyword|status|type|date|time|scope|region|dept/i
  const filters = fields.filter((f) => filterWords.test(`${f.label} ${f.key}`)).slice(0, 8)
  const formFields = fields.filter((f) => !filters.includes(f))

  // 置信度：抽到多少结构化信息
  let score = 0
  if (columns.length) score += 0.35
  if (fields.length) score += 0.3
  if (cleanActions.length) score += 0.2
  if (options.length) score += 0.1
  if (metrics.length) score += 0.1
  if (!code.trim()) score = 0

  return {
    pattern,
    patternLabel: PATTERN_META[pattern]?.label || PATTERN_META.unknown.label,
    patternHint: PATTERN_META[pattern]?.hint || PATTERN_META.unknown.hint,
    columns,
    filters,
    fields: formFields,
    actions: cleanActions,
    options,
    metrics,
    /* 第 4 轮：代码档案。
       小组件 / 目录 / 文档 / 脚本抽不出「列」，
       但导出符号、依赖、UI 组件、props、状态、接口、目录清单永远抽得出来——
       它们是这些模块唯一的信息来源，也是「不再空白」的关键。 */
    profile: extractProfile(allCode, module, lang),
    confidence: Number(score.toFixed(2)),
  }
}

/** 去重（按 key） */
function dedupeBy(list, key) {
  const seen = new Set()
  const out = []
  for (const item of list) {
    const k = item[key]
    if (!k || seen.has(k)) continue
    seen.add(k)
    out.push(item)
  }
  return out
}

/**
 * 标签可读性判定。
 *
 * 为什么要这道闸：语义抽取会从 useState('CR') / useState('1') 这类**初始值**
 * 里推出字段名，推出来的「标签」是 CR、1、medicalEquipment 这种代码标识符——
 * 它们在界面上就是一堆没意义的表头 / 表单项标题，比没有还糟。
 *
 * 规则（有意保守，只挡掉明确无意义的）：
 *   - 空 → 不可读
 *   - 纯数字 → 不可读
 *   - 纯 ASCII 标识符（不含中文、不含空格）→ 不可读
 *   - 其余（含中英混排、带空格、带括号的说明）→ 可读
 *
 * @param {string} label 标签文本
 * @returns {boolean}
 */
export function isReadableLabel(label) {
  const t = String(label || '').trim()
  if (!t) return false
  if (/^\d+$/.test(t)) return false
  if (isI18nKey(t)) return false
  if (!/[一-龥]/.test(t) && /^[A-Za-z][A-Za-z0-9_]*$/.test(t)) return false
  /* 「value字段」「on External Nav字段」是 humanizeKey 拼出来的占位标签，
     前面没有任何中文——它不是真实文案，是机器凑出来的，判为不可读。 */
  if (/字段$/.test(t) && !/[一-龥]/.test(t.slice(0, -2).trim())) return false
  return true
}

/**
 * 判断是不是「旧项目自己的 i18n 键」而不是界面文案。
 *
 * 为什么要单独一道闸：旧项目里大量写成 <Button>{t('brand.add')}</Button>，
 * 语义抽取会把 `brand.add` 当成按钮文案抽出来。那不是给人看的话，
 * 出现在「可执行动作」清单里只会让读者莫名其妙。
 *
 * 形态判定：点分的小写标识符（brand.add / channel.search / carModelColor.add）。
 * 英文单词按钮（Add / Edit / Delete）没有点，不受影响。
 *
 * @param {string} label 候选标签
 * @returns {boolean} 是 i18n 键则返回 true
 */
export function isI18nKey(label) {
  const t = String(label || '').trim()
  if (!t) return false
  /* 模板残骸：{{$t('brand.add')}} / $t( / t( —— 抽取时被截断的翻译调用 */
  if (/^\$?t\(/.test(t)) return true
  if (/\$?t\(\s*['"][^'"]+['"]\s*\)/.test(t)) return true
  /* 纯点分键 brand.add / channel.search */
  return /^[A-Za-z][A-Za-z0-9_]*(\.[A-Za-z][A-Za-z0-9_]*)+$/.test(t)
}

/** 抽 KPI 指标：{ label: 'xxx', value: 12 } 或 { n: 'xxx', v: 12 } */
function extractMetrics(code) {
  const out = []
  const re = /\{\s*(?:label|n|name|title)\s*:\s*['"]([^'"]{1,24})['"]\s*,\s*(?:value|v|num|count)\s*:\s*([^,}\n]{1,20})/g
  let m
  while ((m = re.exec(code))) {
    const label = cleanLabel(m[1])
    if (!label) continue
    out.push({ label, raw: m[2].trim() })
    if (out.length >= 8) break
  }
  return out
}

/**
 * 批量抽取：给一组模块批量出规格。
 * @param {Array<object>} modules 模块数组
 * @returns {Map<string, object>} moduleKey → spec
 */
export function extractSpecs(modules) {
  const map = new Map()
  for (const mod of modules) {
    const spec = extractSpec(mod)
    map.set(`${mod.project || ''}::${mod.name}`, spec)
  }
  return map
}

export default { extractSpec, extractSpecs, isReadableLabel, PATTERN_META }
