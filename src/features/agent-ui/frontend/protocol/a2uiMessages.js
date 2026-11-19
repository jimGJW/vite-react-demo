/**
 * a2uiMessages.js · A2UI 消息归约器（零依赖 · 纯函数 · 可单测）
 * ===============================================================
 * A2UI = Agent 把「界面长什么样」用声明式 JSON 发过来，客户端用自己的原生组件渲染。
 * 一条流里只有四种语义（v0.8 旧信封 / v0.9 新信封一一对应）：
 *
 *   v0.8                   v0.9                  作用
 *   ---------------------- --------------------- ---------------------------------
 *   beginRendering         createSurface         建 surface（指定根组件 / catalog）
 *   surfaceUpdate          updateComponents      下发组件（邻接表，id 引用，可增量）
 *   dataModelUpdate        updateDataModel       写数据模型（组件用 {path} 绑定）
 *   deleteSurface          deleteSurface         删 surface
 *
 * 本文件把两代信封统一归约成一种内部结构（surface + components map + dataModel），
 * 渲染器只认内部结构 —— 这样换协议版本不用改渲染器。
 * 约定：未知组件 / 未知消息一律不抛错（安全降级由渲染器的 catalog 白名单负责）。
 */

/** 建一个空的 surface 仓库 */
export function createSurfaceStore() {
  return { surfaces: {}, lastOp: null }
}

/** 深拷贝（只处理 JSON 结构） */
function cloneJSON(value) {
  if (value === null || typeof value !== 'object') return value
  if (Array.isArray(value)) return value.map(cloneJSON)
  const out = {}
  for (const [k, v] of Object.entries(value)) out[k] = cloneJSON(v)
  return out
}

/** '/a/b/0' → ['a','b','0'] */
export function splitPath(path) {
  if (!path || path === '/') return []
  return String(path).split('/').filter((s) => s !== '')
}

/**
 * 按路径合并值（不可变）。
 *
 * 语义与官方一致：dataModelUpdate 是「合并」不是「替换」——
 * 目标是对象时做浅合并（同名字段覆盖、其余保留），否则整体替换。
 * 这条很容易写错：写成替换会让表单里其它字段在第二次更新时整片消失。
 *
 * @param {any} model 原数据模型
 * @param {string} path 路径（'/' 表示根）
 * @param {any} value 值
 * @returns {any} 新数据模型
 */
export function setIn(model, path, value) {
  const segs = splitPath(path)
  const mergeInto = (target, next) => {
    if (target && next && typeof target === 'object' && typeof next === 'object'
      && !Array.isArray(target) && !Array.isArray(next)) {
      /* 深合并：dataModelUpdate 允许只带一个字段，其余字段必须原样保留 */
      const out = cloneJSON(target)
      for (const [k, v] of Object.entries(next)) out[k] = mergeInto(out[k], v)
      return out
    }
    return cloneJSON(next)
  }
  if (segs.length === 0) return mergeInto(model, value)
  const root = model && typeof model === 'object' ? cloneJSON(model) : {}
  let cur = root
  for (let i = 0; i < segs.length - 1; i += 1) {
    const key = segs[i]
    if (cur[key] == null || typeof cur[key] !== 'object') cur[key] = {}
    cur = cur[key]
  }
  const last = segs[segs.length - 1]
  cur[last] = mergeInto(cur[last], value)
  return root
}

/**
 * A2UI v0.8 的 dataModelUpdate 用「带类型后缀的键值对」表达数据：
 *   { key: 'status', valueString: 'draft' } / valueNumber / valueBoolean / valueMap / valueList
 * 这是为了 LLM 好生成（不用猜类型），解析时按后缀还原成普通 JSON。
 * @param {Array} contents 键值对数组
 * @returns {object} 普通对象
 */
export function parseDataContents(contents) {
  const out = {}
  for (const item of Array.isArray(contents) ? contents : []) {
    if (!item || typeof item.key !== 'string') continue
    if ('valueString' in item) out[item.key] = item.valueString
    else if ('valueNumber' in item) out[item.key] = item.valueNumber
    else if ('valueBoolean' in item) out[item.key] = item.valueBoolean
    else if ('valueMap' in item) out[item.key] = parseDataContents(item.valueMap)
    else if ('valueList' in item) {
      out[item.key] = (item.valueList || []).map((v) => (
        v && typeof v === 'object' && !Array.isArray(v) && Object.keys(v).some((k) => k.startsWith('value'))
          ? parseDataContents([{ key: 'v', ...v }]).v
          : v
      ))
    } else out[item.key] = null
  }
  return out
}

/**
 * 组件归一化：把两代写法统一成 { id, type, props }。
 *   v0.8: { id:'t1', component: { Text: { text: {...} } } }
 *   v0.9: { id:'t1', component:'Text', text:{...} }
 * @param {object} raw 原始组件定义
 * @returns {{id: string, type: string, props: object}} 归一结果
 */
export function normalizeComponent(raw) {
  const id = raw?.id || ''
  const comp = raw?.component
  if (typeof comp === 'string') {
    /* 去掉 id / component 两个外壳字段，其余即为 props */
    const props = { ...raw }
    delete props.id
    delete props.component
    return { id, type: comp, props }
  }
  if (comp && typeof comp === 'object') {
    const type = Object.keys(comp)[0] || ''
    return { id, type, props: (type && comp[type]) || {} }
  }
  return { id, type: '', props: {} }
}

/**
 * 消息归一化：两代信封 → 一种内部操作。
 * @param {object} raw 原始消息（A2UI JSONL 的一行）
 * @returns {{op: string, version?: string, surfaceId?: string, root?: string, catalogId?: string,
 *   components?: Array, path?: string, value?: any, note?: string}} 归一操作
 */
export function normalizeA2uiMessage(raw) {
  const m = raw && typeof raw === 'object' ? raw : {}
  const version = typeof m.version === 'string' ? m.version : undefined

  if (m.createSurface) {
    const cs = m.createSurface
    return {
      op: 'createSurface',
      version,
      surfaceId: cs.surfaceId,
      root: cs.root || 'root',
      catalogId: cs.catalogId,
      components: Array.isArray(cs.components) ? cs.components.map(normalizeComponent) : undefined,
      dataModel: cs.dataModel,
    }
  }
  if (m.beginRendering) {
    const br = m.beginRendering
    return { op: 'createSurface', version: version || 'v0.8', surfaceId: br.surfaceId, root: br.root, catalogId: br.catalogId }
  }
  if (m.updateComponents) {
    return {
      op: 'updateComponents',
      version,
      surfaceId: m.updateComponents.surfaceId,
      components: (m.updateComponents.components || []).map(normalizeComponent),
    }
  }
  if (m.surfaceUpdate) {
    return {
      op: 'updateComponents',
      version: version || 'v0.8',
      surfaceId: m.surfaceUpdate.surfaceId,
      components: (m.surfaceUpdate.components || []).map(normalizeComponent),
    }
  }
  if (m.updateDataModel) {
    return {
      op: 'updateDataModel',
      version,
      surfaceId: m.updateDataModel.surfaceId,
      path: m.updateDataModel.path || '/',
      value: m.updateDataModel.value,
    }
  }
  if (m.dataModelUpdate) {
    const du = m.dataModelUpdate
    return {
      op: 'updateDataModel',
      version: version || 'v0.8',
      surfaceId: du.surfaceId,
      path: du.path || '/',
      value: du.contents ? parseDataContents(du.contents) : du.value,
    }
  }
  if (m.deleteSurface) {
    return { op: 'deleteSurface', version, surfaceId: m.deleteSurface.surfaceId }
  }
  return { op: 'unknown' }
}

/**
 * 应用一条 A2UI 消息（不可变）。
 * @param {object} store createSurfaceStore() 的产物
 * @param {object} raw 原始消息
 * @returns {object} 新 store
 */
export function applyA2uiMessage(store, raw) {
  const base = store || createSurfaceStore()
  const op = normalizeA2uiMessage(raw)
  const surfaces = { ...base.surfaces }

  switch (op.op) {
    case 'createSurface': {
      const prev = surfaces[op.surfaceId] || {
        id: op.surfaceId, components: {}, order: [], dataModel: {},
      }
      surfaces[op.surfaceId] = {
        ...prev,
        id: op.surfaceId,
        root: op.root || prev.root || 'root',
        catalogId: op.catalogId || prev.catalogId,
        rendered: true,
      }
      let next = { ...base, surfaces, lastOp: op }
      /* v1.0 允许 createSurface 内联组件与数据模型：一次成型，少两条消息 */
      if (op.components) next = applyA2uiMessage(next, { updateComponents: { surfaceId: op.surfaceId, components: op.components } })
      if (op.dataModel) next = applyA2uiMessage(next, { updateDataModel: { surfaceId: op.surfaceId, path: '/', value: op.dataModel } })
      return next
    }

    case 'updateComponents': {
      const prev = surfaces[op.surfaceId]
      if (!prev) return { ...base, lastOp: op }
      const components = { ...prev.components }
      const order = prev.order.slice()
      for (const c of op.components || []) {
        if (!c.id) continue
        if (!components[c.id]) order.push(c.id)
        components[c.id] = c
      }
      surfaces[op.surfaceId] = { ...prev, components, order }
      return { ...base, surfaces, lastOp: op }
    }

    case 'updateDataModel': {
      const prev = surfaces[op.surfaceId]
      if (!prev) return { ...base, lastOp: op }
      const dataModel = setIn(prev.dataModel, op.path, op.value)
      surfaces[op.surfaceId] = { ...prev, dataModel }
      return { ...base, surfaces, lastOp: op }
    }

    case 'deleteSurface': {
      delete surfaces[op.surfaceId]
      return { ...base, surfaces, lastOp: op }
    }

    default:
      return { ...base, lastOp: op }
  }
}

/**
 * 取某个 surface（缺省取第一个）。
 * @param {object} store 仓库
 * @param {string} [surfaceId] 指定 id
 * @returns {object|null} surface
 */
export function pickSurface(store, surfaceId) {
  const all = store?.surfaces || {}
  if (surfaceId && all[surfaceId]) return all[surfaceId]
  const keys = Object.keys(all)
  return keys.length ? all[keys[0]] : null
}

/**
 * 消息 → 列表行摘要（页面「消息流」列表用，文案由页面套 i18n）。
 * @param {object} raw 原始消息
 * @param {number} index 序号
 * @returns {{op: string, surfaceId: string, count: number, keys: number, index: number}} 摘要
 */
export function describeA2uiMessage(raw, index = 0) {
  const op = normalizeA2uiMessage(raw)
  return {
    index,
    op: op.op,
    surfaceId: op.surfaceId || '—',
    count: op.components ? op.components.length : 0,
    keys: op.value && typeof op.value === 'object' ? Object.keys(op.value).length : 0,
  }
}
