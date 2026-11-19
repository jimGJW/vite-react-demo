/**
 * a2uiBindings.js · A2UI 数据绑定与子节点解析（纯函数）
 * ===============================================================
 * A2UI 把「结构」和「数据」彻底分开：
 *   结构里写 { path: '/order/status' }，渲染时才去 dataModel 取值；
 *   数据变了只需发 dataModelUpdate，组件树完全不用重发。
 *
 * 本文件负责两件事：
 *   1. resolveValue()   —— 字面量 / 数据绑定 / 数组 的统一解析；
 *   2. resolveChildren() —— children 的三种写法（数组、explicitList、template 模板重复）。
 * template 是 List 能用的关键：一个组件定义按数组长度重复渲染，子节点作用域自动下沉。
 */

/** 绝对路径 / 相对路径解析 */
export function getByPath(model, path) {
  if (!path || path === '/') return model
  const segs = String(path).split('/').filter((s) => s !== '')
  let cur = model
  for (const seg of segs) {
    if (cur == null) return undefined
    cur = cur[seg]
  }
  return cur
}

/**
 * 作用域拼接：template 内部子组件用相对路径，需要拼上前缀。
 * @param {string} scopePath 当前作用域（如 '/services/1'）
 * @param {string} path 绑定路径（如 'name' 或 '/global/x'）
 * @returns {string} 绝对路径
 */
export function joinPath(scopePath, path) {
  if (!path) return scopePath || ''
  if (String(path).startsWith('/')) return path
  if (!scopePath) return `/${path}`
  return `${scopePath}/${path}`.replace(/\/+/g, '/')
}

/**
 * 解析一个「可能是绑定」的值。
 *
 * 支持四种形态（前三种是 A2UI 官方写法，第四种是简写）：
 *   { literalString: '文案' } / { literalNumber: 1 } / { literalBoolean: true }
 *   { path: '/order/status' }
 *   普通字符串 / 数字 / 布尔（渲染器自用时方便，等价于 literal）
 *
 * @param {any} value 原始值
 * @param {{dataModel?: object, scopePath?: string}} ctx 解析上下文
 * @returns {any} 解析结果（路径缺失时返回 undefined，由组件兜底）
 */
export function resolveValue(value, ctx = {}) {
  const { dataModel = {}, scopePath = '' } = ctx
  if (value == null) return value
  if (Array.isArray(value)) return value.map((v) => resolveValue(v, ctx))
  if (typeof value !== 'object') return value

  if ('literalString' in value) return value.literalString
  if ('literalNumber' in value) return value.literalNumber
  if ('literalBoolean' in value) return value.literalBoolean
  if ('literalArray' in value) return (value.literalArray || []).map((v) => resolveValue(v, ctx))
  if ('literalObject' in value) return value.literalObject
  if ('path' in value) return getByPath(dataModel, joinPath(scopePath, value.path))
  /* v1.0 的函数调用形态（{ call: 'fn', args: {...} }）：本渲染器不执行，交由宿主扩展 */
  if ('call' in value) return undefined
  return value
}

/**
 * 解析 children，返回待渲染节点列表。
 *
 * 三种写法：
 *   children: ['a', 'b']                                   // v0.9 简写
 *   children: { explicitList: ['a', 'b'] }                  // v0.8 官方
 *   children: { template: { dataBinding: '/items', componentId: 'row' } }  // 模板重复
 *
 * @param {any} children 原始 children
 * @param {{dataModel?: object, scopePath?: string}} ctx 上下文
 * @returns {Array<{id: string, scopePath: string, index?: number}>} 节点引用
 */
export function resolveChildren(children, ctx = {}) {
  const { dataModel = {}, scopePath = '' } = ctx
  if (!children) return []
  if (Array.isArray(children)) {
    return children.filter((id) => typeof id === 'string').map((id) => ({ id, scopePath }))
  }
  if (Array.isArray(children.explicitList)) {
    return children.explicitList
      .filter((id) => typeof id === 'string')
      .map((id) => ({ id, scopePath }))
  }
  if (children.template && children.template.componentId) {
    const { dataBinding, componentId } = children.template
    const abs = joinPath(scopePath, dataBinding)
    const list = getByPath(dataModel, abs)
    if (!Array.isArray(list)) return []
    return list.map((_, i) => ({ id: componentId, scopePath: `${abs}/${i}`, index: i }))
  }
  return []
}

/**
 * 解析 action.context：A2UI 的按钮回调只回传「值 + 上下文」，不回传整棵组件树。
 * @param {Array|object} context 上下文定义
 * @param {{dataModel?: object, scopePath?: string}} ctx 上下文
 * @returns {object} 已解析的键值对
 */
export function resolveActionContext(context, ctx = {}) {
  if (!context) return {}
  const list = Array.isArray(context) ? context : Object.entries(context).map(([key, value]) => ({ key, value }))
  const out = {}
  for (const item of list) {
    if (!item || typeof item.key !== 'string') continue
    out[item.key] = resolveValue(item.value, ctx)
  }
  return out
}

/**
 * 把绑定值格式化成可读字符串（列表 / 标题等场景兜底）。
 * @param {any} value 解析后的值
 * @param {string} [fallback=''] 空值兜底
 * @returns {string} 文本
 */
export function toText(value, fallback = '') {
  if (value == null) return fallback
  if (typeof value === 'string') return value
  if (typeof value === 'number' || typeof value === 'boolean') return String(value)
  if (Array.isArray(value)) return value.map((v) => toText(v)).join(' · ')
  return JSON.stringify(value)
}
