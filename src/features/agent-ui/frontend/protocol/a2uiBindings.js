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
 * A2UI 1.0 函数调用求值。
 *
 * 【1.0 新增】协议指令收进 @ 命名空间：{@call: 'fn', args: {...}}。
 * 内置函数只有一个 @index —— 拿 template 迭代的序号（仅在 Collection Scope 内有效）。
 *
 * 【安全姿态】目录函数（catalog 里注册的那些）本项目暂未开放执行通道：
 * 未注册的一律返回 undefined，**不抛错** —— 与「未登记组件降级成占位块」
 * 是同一套思路：Agent 说什么都不能让渲染器崩。
 *
 * @param {object} call { '@call': 'fn', args?: object }
 * @param {{index?: number}} ctx 解析上下文
 * @returns {any} 求值结果；无法求值时 undefined
 */
export function resolveFunctionCall(call, ctx = {}) {
  const name = typeof call?.['@call'] === 'string' ? call['@call'] : ''
  if (!name) return undefined
  if (name === '@index') return ctx.index ?? null
  return undefined
}

/**
 * 解析一个「可能是绑定」的值。
 *
 * 支持的形态：
 *   A2UI 1.0（现行）
 *     { '@path': '/order/status' }        数据绑定
 *     { '@call': 'fn', args: {...} }      函数调用
 *     { '@@path': 'x' }                   字面量键（@@ 转义 → 字面量 @path）
 *   A2UI 0.8 / 0.9（兼容）
 *     { literalString: '文案' } / { literalNumber: 1 } / { literalBoolean: true }
 *     { literalArray: [...] } / { literalObject: {...} }
 *     { path: '/order/status' }
 *     { call: 'fn', args: {...} }
 *   简写：普通字符串 / 数字 / 布尔（渲染器自用时方便，等价于 literal）
 *
 * 【为什么 1.0 与旧写法同时认】
 * 1.0 规定「1.0 表面上裸 path 是字面量字典值」，但本项目要同时读历史回放帧
 * （0.8 / 0.9 信封）与新载荷，两者路径写法不同。这里让 @ 前缀**优先**、
 * 裸写法仍可解析 —— 代价是「1.0 表面上一个恰好叫 path 的普通属性」
 * 会被当成绑定（本项目组件的属性名里没有 path，不受影响）。
 * 迁移彻底后可以只留 @ 前缀。
 *
 * @param {any} value 原始值
 * @param {{dataModel?: object, scopePath?: string, index?: number}} ctx 解析上下文
 * @returns {any} 解析结果（路径缺失时返回 undefined，由组件兜底）
 */
export function resolveValue(value, ctx = {}) {
  const { dataModel = {}, scopePath = '' } = ctx
  if (value == null) return value
  if (Array.isArray(value)) return value.map((v) => resolveValue(v, ctx))
  if (typeof value !== 'object') return value

  /* ── A2UI 1.0：@ 命名空间优先 ───────────────────────────── */
  if ('@path' in value) return getByPath(dataModel, joinPath(scopePath, value['@path']))
  if ('@call' in value) return resolveFunctionCall(value, ctx)

  if ('literalString' in value) return value.literalString
  if ('literalNumber' in value) return value.literalNumber
  if ('literalBoolean' in value) return value.literalBoolean
  if ('literalArray' in value) return (value.literalArray || []).map((v) => resolveValue(v, ctx))
  if ('literalObject' in value) return value.literalObject

  /* 字面量对象：@@ 转义（"@@path" → 字面量键 "@path"）。
     1.0 规定「带 @ 前缀的键是协议保留位」，字面量要用双 @ 逃出来。 */
  const escaped = Object.keys(value).filter((k) => k.startsWith('@@'))
  if (escaped.length > 0) {
    const out = {}
    for (const [k, v] of Object.entries(value)) {
      out[k.startsWith('@@') ? k.slice(1) : k] = resolveValue(v, ctx)
    }
    return out
  }

  /* 0.8 / 0.9 兼容：裸 path / call */
  if ('path' in value) return getByPath(dataModel, joinPath(scopePath, value.path))
  if ('call' in value) return undefined
  return value
}

/**
 * 解析 children，返回待渲染节点列表。
 *
 * 四种写法：
 *   children: ['a', 'b']                                    // 1.0 简写（也是 0.9）
 *   children: { explicitList: ['a', 'b'] }                   // 0.8 官方（兼容保留）
 *   children: { componentId: 'row', path: '/items' }         // 1.0 template（无外层包装）
 *   children: { template: { dataBinding: '/items', componentId: 'row' } }  // 0.8 template
 *
 * 【1.0 的 template 不再加 template 外层】
 * 官方 1.0 的 ChildList 是「数组 | { componentId, path }」二选一，template 直接
 * 就是那个对象；0.8 的 { template: { dataBinding, componentId } } 仍认（存量脚本）。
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
  /* A2UI 1.0：template 直接就是 { componentId, path } */
  if (typeof children.componentId === 'string' && typeof children.path === 'string') {
    const abs = joinPath(scopePath, children.path)
    const list = getByPath(dataModel, abs)
    if (!Array.isArray(list)) return []
    return list.map((_, i) => ({ id: children.componentId, scopePath: `${abs}/${i}`, index: i }))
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
