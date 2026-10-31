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
 * 中英函数名词典：把英文函数名译出一个中文名，方便中文检索与阅读
 * --------------------------------------------------------------
 * 不是机翻整句，而是按「词素」拼：先把 camelCase / snake_case / kebab 拆成单词，
 * 逐个查词典（命中给中文，未命中保留原英文），专有名词（Antd/React/URL…）与全大写缩写
 * 一律保留。这样 loadAntdDemo →「加载 Antd 演示」、useState →「使用 状态」、
 * handleSubmit →「处理 提交」，扫一眼就知道这函数干嘛的，也顺带让中文检索能命中。
 * 词典覆盖量有限，翻不出的词会原样保留英文名——绝不会出现空中文名。
 * @type {Record<string, string>}
 */
const CN_DICT = {
  // —— 动词（多为前缀）——
  load: '加载', get: '获取', set: '设置', update: '更新', fetch: '拉取',
  handle: '处理', on: '处理', render: '渲染', use: '使用', create: '创建',
  build: '构建', compute: '计算', calc: '计算', parse: '解析', format: '格式化',
  validate: '校验', check: '检查', init: '初始化', open: '打开', close: '关闭',
  toggle: '切换', show: '显示', hide: '隐藏', save: '保存', delete: '删除',
  remove: '移除', add: '添加', select: '选择', change: '变更', click: '点击',
  submit: '提交', reset: '重置', filter: '过滤', sort: '排序', find: '查找',
  search: '搜索', resolve: '解析', request: '请求', register: '注册',
  unregister: '注销', connect: '连接', disconnect: '断开', mount: '挂载',
  unmount: '卸载', draw: '绘制', map: '映射', reduce: '归约', convert: '转换',
  transform: '转换', encode: '编码', decode: '解码', encrypt: '加密',
  decrypt: '解密', scroll: '滚动', resize: '缩放', hover: '悬停', focus: '聚焦',
  blur: '失焦', copy: '复制', paste: '粘贴', upload: '上传', download: '下载',
  export: '导出', import: '导入', print: '打印', log: '日志', warn: '警告',
  error: '错误', debug: '调试', start: '启动', stop: '停止', begin: '开始',
  end: '结束', send: '发送', receive: '接收', read: '读取', write: '写入',
  push: '压入', pop: '弹出', clear: '清空', refresh: '刷新', reload: '重载',
  apply: '应用', cancel: '取消', confirm: '确认', dismiss: '关闭', expand: '展开',
  collapse: '收起', enable: '启用', disable: '禁用', activate: '激活',
  deactivate: '停用', track: '追踪', watch: '观察', observe: '观测', notify: '通知',
  emit: '派发', dispatch: '派发', subscribe: '订阅', unsubscribe: '退订',
  animate: '动画', pause: '暂停', play: '播放', seek: '定位', zoom: '缩放',
  pan: '平移', highlight: '高亮', deselect: '取消选择', append: '追加',
  prepend: '前插', merge: '合并', split: '拆分', clone: '克隆', freeze: '冻结',
  lock: '锁定', unlock: '解锁', wrap: '包裹', unwrap: '拆包', sanitize: '净化',
  normalize: '归一化', serialize: '序列化', deserialize: '反序列化',
  aggregate: '聚合', summarize: '汇总', generate: '生成', compose: '组合',
  assemble: '组装', bootstrap: '引导', configure: '配置', setup: '初始化',
  teardown: '拆除', destroy: '销毁', recover: '恢复', fallback: '兜底',
  guard: '守卫', intercept: '拦截', throttle: '节流', debounce: '防抖',
  memoize: '记忆化', cache: '缓存', flush: '冲刷', sync: '同步', persist: '持久化',
  restore: '还原', hydrate: '注水', prefetch: '预取', lazy: '懒加载', defer: '延迟',
  bind: '绑定', unbind: '解绑', attach: '挂载', detach: '卸载', redirect: '重定向',
  navigate: '导航', render: '渲染', paint: '绘制', tick: '帧', loop: '循环',
  // —— 名词 / 后缀 ——
  component: '组件', page: '页面', view: '视图', list: '列表', item: '项',
  card: '卡片', button: '按钮', input: '输入', modal: '弹窗', dialog: '对话框',
  panel: '面板', form: '表单', table: '表格', chart: '图表', demo: '演示',
  example: '示例', util: '工具', helper: '辅助', manager: '管理器', service: '服务',
  provider: '提供者', context: '上下文', hook: '钩子', store: '存储', state: '状态',
  config: '配置', setting: '设置', option: '选项', module: '模块', method: '方法',
  class: '类', interface: '接口', type: '类型', model: '模型', schema: '模式',
  field: '字段', column: '列', row: '行', cell: '单元格', node: '节点', tree: '树',
  graph: '图', edge: '边', vertex: '顶点', route: '路由', router: '路由',
  screen: '屏幕', layout: '布局', header: '头部', footer: '底部', sidebar: '侧栏',
  menu: '菜单', navbar: '导航栏', tooltip: '提示', popup: '弹层', toast: '轻提示',
  badge: '徽标', avatar: '头像', icon: '图标', image: '图片', video: '视频',
  audio: '音频', file: '文件', folder: '文件夹', directory: '目录', session: '会话',
  cookie: '缓存', token: '令牌', cache: '缓存', queue: '队列', stack: '栈',
  heap: '堆', buffer: '缓冲', stream: '流', pipeline: '流水线', worker: '工作线程',
  thread: '线程', channel: '通道', socket: '套接字', server: '服务端', client: '客户端',
  payload: '载荷', event: '事件', listener: '监听器', observer: '观察者',
  callback: '回调', promise: '承诺', async: '异步', await: '等待', generator: '生成器',
  iterator: '迭代器', factory: '工厂', singleton: '单例', prototype: '原型',
  instance: '实例', object: '对象', array: '数组', string: '字符串', number: '数字',
  boolean: '布尔', date: '日期', time: '时间', timer: '计时器', interval: '间隔',
  clock: '时钟', calendar: '日历', locale: '区域', language: '语言', theme: '主题',
  style: '样式', color: '颜色', font: '字体', size: '尺寸', width: '宽度',
  height: '高度', position: '位置', offset: '偏移', margin: '外边距',
  padding: '内边距', border: '边框', radius: '圆角', shadow: '阴影',
  gradient: '渐变', animation: '动画', transition: '过渡', effect: '副作用',
  reducer: '归约器', action: '动作', selector: '选择器', middleware: '中间件',
  plugin: '插件', extension: '扩展', adapter: '适配器', wrapper: '包装器',
  decorator: '装饰器', proxy: '代理', facade: '门面', strategy: '策略',
  builder: '构建器', visitor: '访问器', command: '命令', mediator: '中介',
  template: '模板', repository: '仓储', entity: '实体', value: '值', enum: '枚举',
  flag: '标志', switch: '开关', toggle: '开关', slider: '滑块', checkbox: '复选框',
  radio: '单选', dropdown: '下拉', combobox: '组合框', select: '选择', textarea: '文本域',
  spinner: '加载圈', loader: '加载器', progress: '进度', stepper: '步进器',
  tabs: '标签页', accordion: '手风琴', carousel: '轮播', pagination: '分页',
  breadcrumb: '面包屑', steps: '步骤条', timeline: '时间线', datepicker: '日期选择器',
  timepicker: '时间选择器', colorpicker: '颜色选择器', uploader: '上传器',
  editor: '编辑器', viewer: '查看器', player: '播放器', recorder: '录制器',
  scanner: '扫描器', detector: '探测器', recognizer: '识别器', classifier: '分类器',
  predictor: '预测器', optimizer: '优化器', solver: '求解器', simulator: '模拟器',
  renderer: '渲染器', composer: '合成器', compiler: '编译器', interpreter: '解释器',
  parser: '解析器', lexer: '词法器', tokenizer: '分词器', validator: '校验器',
  formatter: '格式化器', serializer: '序列化器', mapper: '映射器', transformer: '转换器',
  normalizer: '归一化器', sanitizer: '净化器', comparator: '比较器', sorter: '排序器',
  filterer: '过滤器', searcher: '搜索器', finder: '查找器', matcher: '匹配器',
  resolver: '解析器', dispatcher: '派发器', emitter: '派发器', subscriber: '订阅器',
  controller: '控制器', presenter: '展示器', viewmodel: '视图模型', function: '函数',
  // —— 常见页面 / 领域词 ——
  home: '首页', login: '登录', logout: '登出', dashboard: '仪表盘', profile: '个人资料',
  settings: '设置', admin: '管理', user: '用户', users: '用户', guest: '访客',
  cart: '购物车', order: '订单', product: '商品', props: '属性', ref: '引用',
  result: '结果', data: '数据', loading: '加载中', children: '子节点', key: '键',
  index: '索引', length: '长度', count: '数量', name: '名称', title: '标题',
  path: '路径', dir: '目录', params: '参数', args: '参数', options: '选项',
  value: '值', id: '标识', type: '类型',
}

/** 保留原样的专有名词 / 缩写（大小写不敏感比对，保留原始大小写） */
const CN_KEEP = new Set([
  'antd', 'react', 'echarts', 'wechat', 'qq', 'sdk', 'api', 'url', 'json', 'html',
  'css', 'dom', 'jsx', 'svg', 'canvas', 'http', 'https', 'oauth', 'jwt', 'xml',
  'yaml', 'csv', 'pdf', 'gps', 'ip', 'tcp', 'udp', 'sql', 'orm', 'ui', 'ux', 'ios',
  'android', 'app', 'db', 'id', 'uuid', 'qa', 'ai', 'ml', 'nlp', 'ocr', 'tts',
  'asr', 'llm', 'gpt', 'wasm', 'webgl', 'three', 'd3', 'leaflet', 'mapbox',
  'openlayers', 'tensorflow', 'pytorch', 'huggingface', 'openai', 'claude', 'ssr',
  'cdn', 'rpc', 'umd', 'cjs', 'esm', 'npm', 'git', 'css3', 'html5', 'es6', 'ts',
  'js', 'vue', 'node', 'aws', 'gcp', 'azure', 'graphql', 'rest', 'soap', 'utf8',
  'base64', 'md5', 'sha', 'rsa', 'aes', 'ssl', 'tls', 'dns', 'dhcp', 'mac', 'ram',
  'cpu', 'gpu', 'io', 'kv', 'lsm', 'hash', 'regex', 'regexp', 'cli', 'gui',
  'gpt', 'bert', 'resnet', 'yolo', 'mobilenet', 'cos', 'oss', 's3', 'oss', 'emr',
])

/** CJK 判定（常用汉字区） */
const RE_CJK = /[一-鿿]/

/**
 * 把英文函数名拆词：camelCase / snake_case / kebab-case / 点号都归一成空格
 * @param {string} name 函数名
 * @returns {string[]} 单词数组
 */
function splitWords(name) {
  return name
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2')
    .replace(/[-_./]+/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
}

/** 全大写缩写（长度≥2）一律保留原样 */
function isAllCaps(t) {
  return /^[A-Z0-9]{2,}$/.test(t)
}

/**
 * 生成函数中文名
 * @param {string} name 函数名
 * @returns {string} 中文名（翻译不出则回落为原英文名，绝不返回空串）
 */
function cnNameOf(name) {
  const words = splitWords(name)
  if (!words.length) return name
  const parts = words.map((w) => {
    const lower = w.toLowerCase()
    if (CN_KEEP.has(lower)) return w
    if (isAllCaps(w)) return w
    if (/^[0-9]+$/.test(w)) return w
    if (/[^A-Za-z]/.test(w)) return w
    const zh = CN_DICT[lower]
    return zh || w
  })
  let out = ''
  for (let i = 0; i < parts.length; i++) {
    const p = parts[i]
    if (i > 0) {
      const prev = parts[i - 1]
      const prevCJK = RE_CJK.test(prev.slice(-1))
      const curCJK = RE_CJK.test(p[0] || '')
      /* CJK 与非 CJK 之间、两段都是非 CJK 之间都加空格；两段都是中文则连写 */
      if (prevCJK !== curCJK || (!prevCJK && !curCJK)) out += ' '
    }
    out += p
  }
  return out.replace(/\s+/g, ' ').trim() || name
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
 * 按文件路径取分片名：以第一段目录为粒度（pages / components / lib …），
 * 无斜杠的根文件归到 root。分片太细（按文件）会产生几百个小请求，太粗又失去
 * 「按需加载」意义；按目录既让首屏只拉轻量索引，又让「打开某函数」只拉它所在目录
 * 的代码分片，开同一目录下一个函数直接命中缓存。
 * @param {string} file 相对 src 的路径
 * @returns {string} 分片名
 */
function shardOf(file) {
  const i = file.indexOf('/')
  return i === -1 ? 'root' : file.slice(0, i)
}

/**
 * 列表行内预览：只取函数体前 3 行并截断到 ~320 字符，够判断「是不是要找的方法」即可。
 * 全量源码不在轻量索引里（那是 3MB 体的大头），按需在抽屉打开时再按分片拉取。
 * @param {{text: string, lineCount: number}} body collectCode 的返回
 * @returns {string} 预览文本
 */
function buildPreview(body) {
  const lines = body.text.split('\n')
  let p = lines.slice(0, 3).join('\n')
  if (lines.length > 3) p += '\n…'
  if (p.length > 320) p = `${p.slice(0, 320)}…`
  return p
}

/**
 * 指向型函数的预览文本（与运行时 previewTarget 等价）：模块摘要 + 函数清单。
 * 轻量索引不再内嵌完整源码，列表行对懒加载函数就贴这段「它装了什么」。
 * @param {object} f 已回填 targetDoc/targetFns 的函数记录
 * @returns {string} 预览文本
 */
function previewTargetText(f) {
  const head = f.targetDoc ? f.targetDoc : f.target
  const shown = f.targetFns || []
  if (!shown.length) return head
  const rest = Math.max(0, (f.targetFnCount || 0) - shown.length)
  return `${head}\n${shown.join(' · ')}${rest ? ` +${rest}` : ''}`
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
      cnName: cnNameOf(name),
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
      shard: shardOf(rel),
      preview: target ? '' : buildPreview(body),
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

/* 指向型函数回填行内预览（模块摘要 + 函数清单，与运行时 previewTarget 等价） */
for (const f of functions) {
  if (f.target) f.preview = previewTargetText(f)
}

const payload = {
  root: 'src',
  fileCount: files.length,
  count: functions.length,
  kinds: ['fn', 'arrow', 'method', 'hook', 'handler', 'component'],
  functions,
}

/* —— 源码分片落盘：把完整体从「轻量索引」剥离，按目录分片写入 public/data/function-code/ ——
   首屏只拉不含源码的索引（体积骤降），抽屉打开某函数时才按它所在分片拉取对应源码，
   3MB 体被切散、按需加载；同一目录的下一个函数直接命中分片缓存。 */
const CODE_DIR = join(ROOT, 'public/data/function-code')
mkdirSync(CODE_DIR, { recursive: true })
const shards = new Map()
function codeKey(f) {
  return `${f.file}#${f.line}#${f.name}`
}
for (const f of functions) {
  let map = shards.get(f.shard)
  if (!map) { map = {}; shards.set(f.shard, map) }
  map[codeKey(f)] = f.code
}
let shardTotal = 0
for (const [shard, map] of shards) {
  const p = join(CODE_DIR, `${shard}.json`)
  writeFileSync(p, `${JSON.stringify(map)}\n`)
  shardTotal += statSync(p).size
}
/* 剥离索引里的完整源码，只留轻量字段 + 行内预览 */
for (const f of functions) delete f.code

mkdirSync(dirname(OUT), { recursive: true })
writeFileSync(OUT, `${JSON.stringify(payload)}\n`)

const withDoc = functions.filter((f) => f.doc).length
console.log(`→ ${OUT}`)
console.log(`  扫描 ${files.length} 个文件，抽出 ${functions.length} 个函数，带注释 ${withDoc} 个`)
console.log(`  解析出目标模块的指向型函数 ${linked} 个（在页面里可展开看模块内容）`)
console.log(`  轻量索引体积 ${(statSync(OUT).size / 1024).toFixed(0)} KB（不含源码，首屏只拉这份）`)
console.log(`  源码分片 ${shards.size} 个，合计 ${(shardTotal / 1024).toFixed(0)} KB（按目录切，打开函数时按需拉取）`)
