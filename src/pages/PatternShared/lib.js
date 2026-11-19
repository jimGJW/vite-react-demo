/**
 * PatternShared/lib.js · 六种范式工作台的纯算法层
 * ===============================================================
 * 这里只做「输入数据 → 输出数据」的确定性变换，不认识任何业务词、
 * 不发请求、不读时钟。文案与样本全部来自后端 catalog 下发的 demo.workbench。
 * 与 applyAgUiEvent / applyA2uiMessage 一样可零依赖单测。
 */

/**
 * 通用规则匹配：pattern / flags 全部来自后端下发，前端不认识任何业务词。
 * 与 catalogAnswer 的字符串规则同一套思路：前端只做 new RegExp，不复制业务词表。
 */
export function matchRule(rules = [], input) {
  const text = String(input || '').trim()
  if (!text) return null
  for (const rule of rules) {
    if (!rule || !rule.pattern) continue
    let re
    try {
      re = new RegExp(rule.pattern, rule.flags || '')
    } catch {
      continue
    }
    if (re.test(text)) return rule
  }
  return null
}

/** 字段类型 → 生成 TS 风格类型文本（类型契约页用） */
export function generateType(schema = []) {
  const fields = schema.map((f) => `${f.key}${f.required ? '' : '?'}: ${f.type}`).join('; ')
  return `type Catalog = { ${fields} }`
}

/** 值是否符合 schema 声明的类型 */
function typeMatches(value, type) {
  if (type === 'string') return typeof value === 'string'
  if (type === 'number') return typeof value === 'number' && Number.isFinite(value)
  if (type === 'boolean') return typeof value === 'boolean'
  if (type === 'string[]') return Array.isArray(value) && value.every((v) => typeof v === 'string')
  if (type === 'number[]') return Array.isArray(value) && value.every((v) => typeof v === 'number')
  return true
}

/**
 * 对载荷做「编译期」校验：返回与 TypeScript 同类的错误码 + 说明。
 * 不抛异常，UI 直接渲染错误列表。
 */
export function validatePayload(text, schema = []) {
  let value
  try {
    value = JSON.parse(text)
  } catch (error) {
    return [{ code: 'TS1005', field: '-', message: `JSON parse: ${error.message}` }]
  }
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return [{ code: 'TS2345', field: '-', message: 'payload must be an object' }]
  }
  const errors = []
  const known = new Set(schema.map((f) => f.key))
  for (const field of schema) {
    const actual = value[field.key]
    if (actual === undefined) {
      if (field.required) errors.push({ code: 'TS2741', field: field.key, message: `property '${field.key}' is missing` })
      continue
    }
    if (!typeMatches(actual, field.type)) {
      errors.push({ code: 'TS2322', field: field.key, message: `'${field.key}' expects ${field.type}` })
    }
  }
  for (const key of Object.keys(value)) {
    if (!known.has(key)) errors.push({ code: 'TS2353', field: key, message: `'${key}' does not exist in type` })
  }
  return errors
}

/** 按 schema 把字段改名，模拟「后端改了契约、前端没跟上」 */
export function renameSchemaField(schema, from, to) {
  return schema.map((f) => (f.key === from ? { ...f, key: to } : f))
}

/**
 * LWW 确定性合并：时间戳大的胜出；时间戳相同则 site 字典序大的胜出。
 * 与现有 DemoRunner 中同一条规则，保证不同投递顺序最终收敛。
 */
export function lwwWinner(a, b) {
  if (!a) return b
  if (!b) return a
  if (b.ts !== a.ts) return b.ts > a.ts ? b : a
  return String(b.site) > String(a.site) ? b : a
}

/** 把若干并发编辑合并成一个最终值 */
export function mergeEdits(base, edits = []) {
  return edits.reduce((acc, edit) => lwwWinner(acc, edit), base)
}

/**
 * 从初始状态重放事件。快照只是加速：从 snapshot.seq 起步，
 * 之后的事件仍逐条应用——快照不改变结果，只改变计算量。
 */
export function replayEvents(initial, ops = [], cursor = ops.length, snapshot = null) {
  const state = { ...(initial || {}) }
  let start = 0
  if (snapshot && snapshot.seq <= cursor && snapshot.state) {
    Object.assign(state, snapshot.state)
    start = snapshot.seq
  }
  for (let i = start; i < Math.min(cursor, ops.length); i += 1) {
    state[ops[i].path] = ops[i].value
  }
  return state
}

/** 组件树节点是否合法：类型在白名单内、层数未超限、props 未越界 */
export function inspectNode(node, allowed = [], whitelist = {}, depth = 0, maxDepth = Infinity) {
  const reasons = []
  if (!node || typeof node !== 'object') return reasons
  if (!allowed.includes(node.type)) reasons.push(`type '${node.type}' is not allowed`)
  if (depth > maxDepth) reasons.push(`depth ${depth} exceeds max ${maxDepth}`)
  const allowedProps = whitelist[node.type] || []
  for (const key of Object.keys(node)) {
    if (key === 'type' || key === 'children') continue
    if (!allowedProps.includes(key)) reasons.push(`prop '${key}' dropped for ${node.type}`)
  }
  return reasons
}

/** 递归收集组件树的拦截记录（含子节点），供 UI 显示完整审计报告 */
export function inspectTree(node, allowed, whitelist, maxDepth, depth = 0, out = []) {
  if (!node || typeof node !== 'object') return out
  const reasons = inspectNode(node, allowed, whitelist, depth, maxDepth)
  if (reasons.length) out.push({ type: node.type, depth, reasons })
  for (const child of node.children || []) {
    inspectTree(child, allowed, whitelist, maxDepth, depth + 1, out)
  }
  return out
}
