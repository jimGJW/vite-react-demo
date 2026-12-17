/**
 * a2uiComponent.js · A2UI 组件定义的形状归一（纯函数 · 前后端共用）
 * ===============================================================
 * A2UI 的组件定义有两代写法：
 *   0.8：{ id: 't1', component: { Text: { text: '…' } } }   ← props 嵌在类型名下面
 *   1.0：{ id: 't1', component: 'Text', text: '…' }          ← props 平铺在组件对象上
 *
 * 【为什么要有这个文件】
 * 前后端都要读写组件定义，但边界规则是「shared/ 不能 import frontend/」，
 * 所以归一化逻辑必须落在 shared/，否则会出现两份互不知情的实现 ——
 * 后端锁控件时按 0.8 解析、前端按 1.0 渲染，结果就是「按钮没被锁住」这类
 * 静默失效，而且极难排查。
 *
 * 这里只做形状转换，不含任何业务判断；渲染白名单仍以 a2uiCatalog.js 为准。
 */

/**
 * 这份组件定义是不是 1.0 扁平写法。
 * @param {object} raw 原始组件定义
 * @returns {boolean} component 是字符串即为 1.0
 */
export function isFlatComponent(raw) {
  return typeof raw?.component === 'string'
}

/**
 * 组件定义归一化：两代写法 → { id, type, props }。
 * @param {object} raw 原始组件定义
 * @returns {{id: string, type: string, props: object}} 归一结果
 */
export function normalizeComponentDef(raw) {
  const id = raw?.id || ''
  const comp = raw?.component
  if (typeof comp === 'string') {
    /* 1.0：去掉 id / component 两个外壳字段，其余即为 props */
    const props = { ...raw }
    delete props.id
    delete props.component
    return { id, type: comp, props }
  }
  if (comp && typeof comp === 'object') {
    /* 0.8：props 嵌在类型名下面 */
    const type = Object.keys(comp)[0] || ''
    return { id, type, props: (type && comp[type]) || {} }
  }
  return { id, type: '', props: {} }
}

/**
 * 还原成线上的组件定义形状。
 *
 * ⚠️ 形状必须跟所在 surface 的协议版本一致 —— 同一个 surface 里混两种写法，
 * 归约器虽然两边都认，但读起来是乱的。
 *
 * @param {string} id 组件 id
 * @param {string} type 组件类型
 * @param {object} props 组件属性
 * @param {boolean} flat 是否用 1.0 扁平写法
 * @returns {object} 线上组件定义
 */
export function denormalizeComponentDef(id, type, props, flat) {
  return flat
    ? { id, component: type, ...props }
    : { id, component: { [type]: props } }
}

/**
 * 取 children 的 id 列表 —— 1.0 是数组，0.8 是 { explicitList: [...] }。
 * @param {any} children 原始 children
 * @returns {string[]} 子组件 id 列表
 */
export function childIdList(children) {
  if (Array.isArray(children)) return children.filter((id) => typeof id === 'string')
  if (Array.isArray(children?.explicitList)) return children.explicitList.filter((id) => typeof id === 'string')
  return []
}
