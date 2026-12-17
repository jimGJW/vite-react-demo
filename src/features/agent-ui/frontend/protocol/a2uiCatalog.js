/**
 * a2uiCatalog.js · A2UI 组件目录（白名单 · 唯一真源）
 * ===============================================================
 * A2UI 的安全模型只有一条：**Agent 只能使用客户端预先登记的组件**。
 * 因此这份目录不是「文档」，而是运行时白名单 —— 渲染器先查表，未登记的
 * 组件一律降级成「未知组件」占位块，绝不做动态求值。
 *
 * 目录里同时登记了每个组件被允许的 props：多传的 props 渲染时忽略，
 * 这样即使模型幻觉出奇怪的字段，也不会穿透到 DOM。
 *
 * 本目录对齐 a2ui.org 的基础 catalog（v0.8 的 18 个原语中取 14 个常用项），
 * 另加六个自定义组件：Tag / Progress 演示「最小扩展」，Chart / DataView /
 * DataTable / Markdown 演示「富内容扩展」—— 图表与表格共用一份数据规格，
 * 这样 Agent 只需要下发数据，用户在图表 / 表格之间切换是纯前端行为。
 *
 * 【A2UI 1.0 升级（2026-11 官方发布）】本目录已按 1.0 口径声明：
 *   · protocolVersion —— 官方 schema 里这个字段的默认值是 **'0.9'**，
 *     目录不写就**静默**回退到 0.9 兼容模式：1.0 的 @ 前缀、双向函数调用、
 *     多目录混用全部不生效，而且**不报任何错**。这是官方迁移指南点名的坑。
 *   · functions —— 1.0 新增的目录函数声明（双向函数调用的授权边界）。
 */

/**
 * A2UI 目录 id（官方 Catalog schema 必填）。
 * 真源在 shared/protocolVersions.js —— 后端生成 createSurface 时也要写它，
 * 而 shared/ 不能反向 import frontend/，所以取一处、两边引用。
 */
export { A2UI_CATALOG_ID } from '@/features/agent-ui/shared/protocolVersions.js'

/**
 * A2UI 协议版本（1.0）。
 * ⚠️ 官方 schema 的 default 是 '0.9' —— 漏写不会报错，只会静默退回旧协议。
 */
export const A2UI_CATALOG_PROTOCOL_VERSION = '1.0'

/**
 * 目录函数（1.0 双向函数调用的授权边界）。
 *
 * 官方 FunctionDefinition：
 *   returnType          必填，string/number/boolean/array/object/validationResult/any/void
 *   allowedCallers      rendererOnly（默认）/ agentOnly / rendererOrAgent
 *   requiresUserActivation  默认 false；置 true 时只允许 rendererOnly
 *                       （必须是用户手势触发，不能由 agent 自己调）
 *
 * 本项目只声明「谁被允许调、调完返回什么」；真正的执行通道尚未开放，
 * 所以渲染器遇到目录函数调用一律安全降级（不执行、不抛错）。
 */
export const A2UI_FUNCTIONS = Object.freeze({
  navigate: {
    returnType: 'string',
    allowedCallers: 'rendererOrAgent',
    description: '跳转到应用内路由',
  },
  submit_order: {
    returnType: 'string',
    allowedCallers: 'rendererOrAgent',
    description: '提交订单（表单确认后由前端触发）',
  },
  save_draft: {
    returnType: 'string',
    allowedCallers: 'rendererOrAgent',
    description: '保存草稿',
  },
  copy_text: {
    returnType: 'boolean',
    allowedCallers: 'rendererOnly',
    requiresUserActivation: true,
    description: '复制文本到剪贴板（必须由用户点击触发）',
  },
  approve: {
    returnType: 'string',
    allowedCallers: 'rendererOrAgent',
    description: '批准一项申请',
  },
  reject: {
    returnType: 'string',
    allowedCallers: 'rendererOrAgent',
    description: '驳回一项申请',
  },
})

/**
 * 组件目录。
 * props[].kind: text | binding | number | bool | enum | list | action
 */
export const A2UI_CATALOG = Object.freeze({
  Column: {
    zh: '纵向容器', group: 'layout', antd: 'flex column',
    props: [
      { name: 'children', kind: 'list', zh: '子组件（数组 / explicitList / template）' },
      { name: 'gap', kind: 'number', zh: '子项间距 px' },
      { name: 'align', kind: 'enum', zh: '交叉轴对齐 start / center / end / stretch' },
    ],
  },
  Row: {
    zh: '横向容器', group: 'layout', antd: 'flex row',
    props: [
      { name: 'children', kind: 'list', zh: '子组件' },
      { name: 'gap', kind: 'number', zh: '子项间距 px' },
      { name: 'align', kind: 'enum', zh: '交叉轴对齐 start / center / end' },
      { name: 'justify', kind: 'enum', zh: '主轴分布 start / center / end / between' },
    ],
  },
  List: {
    zh: '列表容器', group: 'layout', antd: 'flex column（支持 template 重复）',
    props: [
      { name: 'children', kind: 'list', zh: '子组件；template 时可绑定数组自动重复' },
      { name: 'gap', kind: 'number', zh: '子项间距 px' },
      /* 与 Column 共用渲染分支，因此 align 一并登记 —— 白名单与实现必须一致 */
      { name: 'align', kind: 'enum', zh: '交叉轴对齐 start / center / end / stretch' },
    ],
  },
  Card: {
    zh: '卡片', group: 'layout', antd: 'Card',
    props: [
      { name: 'child', kind: 'text', zh: '唯一子组件 id' },
      { name: 'children', kind: 'list', zh: '多个子组件 id（本渲染器扩展）' },
      { name: 'title', kind: 'binding', zh: '卡片标题（本渲染器扩展，等价于外层 Text）' },
    ],
  },
  Divider: {
    zh: '分隔线', group: 'layout', antd: 'Divider',
    props: [{ name: 'axis', kind: 'enum', zh: 'horizontal / vertical' }],
  },
  Text: {
    zh: '文本', group: 'display', antd: 'Typography.Text / Title',
    props: [
      { name: 'text', kind: 'binding', zh: '内容（字面量或 {path} 绑定）' },
      { name: 'usageHint', kind: 'enum', zh: 'h1 / h2 / h3 / body / caption' },
    ],
  },
  Image: {
    zh: '图片', group: 'display', antd: 'img（限 http/https/data 协议）',
    props: [
      { name: 'url', kind: 'binding', zh: '图片地址（渲染前做协议校验）' },
      { name: 'altText', kind: 'binding', zh: '替代文本' },
      { name: 'fit', kind: 'enum', zh: 'cover / contain' },
      { name: 'usageHint', kind: 'enum', zh: 'avatar（72px 方块，默认）/ cover（整宽 16:9 封面）' },
    ],
  },
  Icon: {
    zh: '图标', group: 'display', antd: 'antd icon（白名单映射）',
    props: [{ name: 'name', kind: 'binding', zh: 'check / star / warning / clock / truck' }],
  },
  Tag: {
    zh: '状态标签（自定义）', group: 'display', antd: 'Tag', custom: true,
    props: [
      { name: 'text', kind: 'binding', zh: '标签文本' },
      { name: 'tone', kind: 'enum', zh: 'success / warning / error / info / neutral' },
    ],
  },
  Progress: {
    zh: '进度条（自定义）', group: 'display', antd: 'Progress', custom: true,
    props: [
      { name: 'label', kind: 'binding', zh: '左侧说明' },
      { name: 'value', kind: 'binding', zh: '当前值 0-100' },
      { name: 'tone', kind: 'enum', zh: 'success / warning / error / info' },
    ],
  },
  Chart: {
    zh: '图表（自定义 · ECharts）', group: 'display', antd: 'ECharts（走 lib/echarts 按需注册）', custom: true,
    props: [
      { name: 'chartType', kind: 'enum', zh: 'bar / line / pie' },
      { name: 'title', kind: 'binding', zh: '图表标题' },
      { name: 'categories', kind: 'list', zh: '分类轴（绑定字符串数组）' },
      { name: 'series', kind: 'list', zh: '系列 [{ name, data: number[] }]，最多 6 条' },
      { name: 'unit', kind: 'binding', zh: '数值单位（Y 轴后缀，如 元 / %）' },
      { name: 'height', kind: 'number', zh: '高度 px（默认 220）' },
    ],
  },
  DataView: {
    zh: '图表 / 表格可切换（自定义）', group: 'display', antd: 'ECharts + Table + CSV 导出', custom: true,
    props: [
      { name: 'views', kind: 'list', zh: '允许的视图 [chart, table]，缺省两者都给' },
      { name: 'chartType', kind: 'enum', zh: 'bar / line / pie' },
      { name: 'title', kind: 'binding', zh: '面板标题' },
      { name: 'categories', kind: 'list', zh: '分类轴（图表 X 轴 / 表格首列同一份数据）' },
      { name: 'series', kind: 'list', zh: '系列（图表为图例，表格为数值列）' },
      { name: 'unit', kind: 'binding', zh: '数值单位' },
      { name: 'height', kind: 'number', zh: '高度 px（默认 220）' },
      { name: 'filename', kind: 'binding', zh: '导出 CSV 的文件名' },
    ],
  },
  DataTable: {
    zh: '数据表（自定义 · 可导出）', group: 'display', antd: 'Table + CSV（Excel 直接打开）', custom: true,
    props: [
      { name: 'columns', kind: 'list', zh: '列定义 [{ key, title, width? }]' },
      { name: 'rows', kind: 'list', zh: '行数据（对象数组，key 对应列 key）' },
      { name: 'filename', kind: 'binding', zh: '导出 CSV 的文件名' },
      { name: 'height', kind: 'number', zh: '滚动区高度 px（默认 220）' },
    ],
  },
  Markdown: {
    zh: '长文案（自定义 · Markdown）', group: 'display', antd: 'react-markdown（禁裸 HTML）', custom: true,
    props: [
      { name: 'text', kind: 'binding', zh: 'Markdown 原文（标题 / 列表 / 表格 / 代码块）' },
      { name: 'maxHeight', kind: 'number', zh: '最大高度 px，超出滚动' },
    ],
  },
  Button: {
    zh: '按钮', group: 'action', antd: 'Button',
    props: [
      { name: 'label', kind: 'binding', zh: '按钮文案（本渲染器扩展；官方用 child 引用 Text）' },
      { name: 'child', kind: 'text', zh: '子 Text 组件 id（官方写法）' },
      { name: 'action', kind: 'action', zh: '点击回传 { name, context }' },
      { name: 'variant', kind: 'enum', zh: 'primary / secondary / text' },
      /* 终态锁定：提交 / 取消之后按钮应置灰，不能让用户重复点 */
      { name: 'disabled', kind: 'bool', zh: '是否禁用（终态锁定）' },
    ],
  },
  TextField: {
    zh: '文本输入', group: 'input', antd: 'Input / Input.TextArea',
    props: [
      { name: 'label', kind: 'binding', zh: '字段名' },
      { name: 'value', kind: 'binding', zh: '绑定到数据模型的路径' },
      { name: 'placeholder', kind: 'binding', zh: '占位文案' },
      { name: 'variant', kind: 'enum', zh: 'shortText / longText / number / obscured' },
      { name: 'disabled', kind: 'bool', zh: '是否只读（终态锁定）' },
    ],
  },
  CheckBox: {
    zh: '复选框', group: 'input', antd: 'Checkbox',
    props: [
      { name: 'label', kind: 'binding', zh: '说明文案' },
      { name: 'value', kind: 'binding', zh: '绑定到布尔路径' },
      { name: 'disabled', kind: 'bool', zh: '是否禁用（终态锁定）' },
    ],
  },
  Slider: {
    zh: '滑块', group: 'input', antd: 'Slider',
    props: [
      { name: 'label', kind: 'binding', zh: '说明文案' },
      { name: 'value', kind: 'binding', zh: '绑定到数字路径' },
      { name: 'minValue', kind: 'number', zh: '最小值' },
      { name: 'maxValue', kind: 'number', zh: '最大值' },
      { name: 'steps', kind: 'number', zh: '步长' },
      { name: 'disabled', kind: 'bool', zh: '是否禁用（终态锁定）' },
    ],
  },
  MultipleChoice: {
    zh: '单选组', group: 'input', antd: 'Radio.Group',
    props: [
      { name: 'label', kind: 'binding', zh: '说明文案' },
      { name: 'options', kind: 'list', zh: '选项 [{ label, value }]' },
      { name: 'selections', kind: 'binding', zh: '绑定到选中值路径（字符串或数组）' },
      { name: 'disabled', kind: 'bool', zh: '是否禁用（终态锁定）' },
    ],
  },
  DateTimeInput: {
    zh: '日期输入', group: 'input', antd: 'Input[type=date]',
    props: [
      { name: 'label', kind: 'binding', zh: '字段名' },
      { name: 'value', kind: 'binding', zh: '绑定到 YYYY-MM-DD 路径' },
      { name: 'disabled', kind: 'bool', zh: '是否禁用（终态锁定）' },
    ],
  },
})

/** 目录条目列表（文档表 / 目录面板用） */
export function catalogList() {
  return Object.entries(A2UI_CATALOG).map(([type, meta]) => ({ type, ...meta }))
}

/**
 * 官方目录形状（A2UI 1.0 Catalog schema）：
 *   { catalogId, protocolVersion, components: { 类型名: 定义 }, functions: { 函数名: 定义 } }
 *
 * 这份结构是**给客户端看的**（渲染器加载目录、agent 读取可用能力）。
 * 运行时白名单仍以 A2UI_CATALOG 为准 —— 两者同源，不是两份副本。
 *
 * @returns {object} 官方形状的目录定义
 */
export function catalogDefinition() {
  return {
    catalogId: A2UI_CATALOG_ID,
    protocolVersion: A2UI_CATALOG_PROTOCOL_VERSION,
    components: A2UI_CATALOG,
    functions: A2UI_FUNCTIONS,
  }
}

/**
 * 是否在白名单内。
 * @param {string} type 组件类型
 * @returns {boolean} 是否允许渲染
 */
export function isCatalogComponent(type) {
  return Object.prototype.hasOwnProperty.call(A2UI_CATALOG, type)
}

/**
 * 取某类型允许的 props 白名单。
 * @param {string} type 组件类型
 * @returns {string[]} 允许的 props 名
 */
export function allowedProps(type) {
  const meta = A2UI_CATALOG[type]
  return meta ? meta.props.map((p) => p.name) : []
}

/**
 * 按白名单过滤 props —— 渲染器的第二道防线。
 *
 * 为什么要过滤：Agent 下发的 props 属于不可信输入。即使渲染器当前只读取
 * 已知字段（不会把整个 p 展开到 DOM），也仍可能出现「新增组件时顺手写了
 * p.onClick / p.dangerouslySetInnerHTML」这类透传。这里显式裁掉白名单外的
 * 键，保证**未登记的 props 永远不会进入渲染分支**。
 *
 * 注意：只裁顶层键。props 内部的结构（options / series / children 等）
 * 由各自的解析函数负责，不在此处展开。
 *
 * @param {string} type 组件类型
 * @param {object} props 原始 props
 * @returns {object} 只含白名单内键的新对象
 */
export function filterProps(type, props) {
  const src = props && typeof props === 'object' ? props : {}
  const allowed = new Set(allowedProps(type))
  const out = {}
  for (const key of Object.keys(src)) {
    if (allowed.has(key)) out[key] = src[key]
  }
  return out
}

/**
 * URL 协议校验：只允许 http/https/data:image，挡掉 javascript: 之类。
 * Agent 生成的 URL 也是不可信输入，这一步不能省。
 * @param {string} url 待校验地址
 * @returns {boolean} 是否可安全渲染
 */
export function isSafeUrl(url) {
  if (typeof url !== 'string') return false
  const v = url.trim()
  if (!v) return false
  if (v.startsWith('/') || v.startsWith('./') || v.startsWith('../')) return true
  /* data:image 必须是真有内容的 svg / png 之类，不接受空的 data:image/ */
  if (/^data:image\//i.test(v)) return v.length > 24
  if (!/^https?:\/\//i.test(v)) return false
  try {
    /* 用 URL 解析而不是正则：'http://' 这种空 host 会被判为非法 */
    const u = new URL(v)
    return Boolean(u.hostname) && (u.protocol === 'http:' || u.protocol === 'https:')
  } catch {
    return false
  }
}
