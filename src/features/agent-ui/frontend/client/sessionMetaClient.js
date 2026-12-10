/**
 * frontend/client/sessionMetaClient.js · 会话的本地元数据（置顶 / 标签）
 * ===============================================================
 * 【真实产品里这是什么】
 * 会话列表里能「置顶」一段对话、给它打几个标签方便以后筛——
 * ChatGPT / Claude 的会话分组、WorkBuddy 的项目归类都是这个思路。
 *
 * 【为什么在本地】
 * 会话正文（标题 / 预览 / 轮次数）来自会话中心接口，是服务端真源；
 * 置顶与标签是「我自己的整理习惯」，不属于服务端业务数据，也不该塞进请求体。
 * 本仓库没有元数据接口，所以按 scope 存 localStorage；视图层不直接碰它。
 *
 * 【边界】不认识 React、不发请求、不内置标签文案；标签由用户在界面上输入。
 */
const PREFIX = 'agent-ui-session-meta:'

/** 单条元数据结构：{ pinned: boolean, tags: string[] } */
const EMPTY = Object.freeze({ pinned: false, tags: [] })

function storageKey(scope) {
  return `${PREFIX}${scope || 'agui'}`
}

/** 安全读整表 */
function readAll(scope) {
  try {
    if (typeof window === 'undefined') return {}
    const raw = window.localStorage.getItem(storageKey(scope))
    const data = raw ? JSON.parse(raw) : null
    return data && typeof data === 'object' ? data : {}
  } catch {
    return {}
  }
}

function writeAll(scope, all) {
  try {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(storageKey(scope), JSON.stringify(all))
    }
  } catch {
    /* 配额满不影响交互 */
  }
}

/**
 * 读整个 scope 的元数据（页面挂载时一次读进 state）。
 * @param {string} scope 页面域
 * @returns {Record<string, {pinned: boolean, tags: string[]}>} 元数据表
 */
export function readAllMeta(scope) {
  const all = readAll(scope)
  const out = {}
  for (const [id, value] of Object.entries(all)) {
    out[id] = {
      pinned: Boolean(value?.pinned),
      tags: Array.isArray(value?.tags) ? value.tags.filter((t) => typeof t === 'string') : [],
    }
  }
  return out
}

/**
 * 取单条元数据。
 * @param {string} scope 页面域
 * @param {string} threadId 会话 id
 * @returns {{pinned: boolean, tags: string[]}} 元数据
 */
export function getMeta(scope, threadId) {
  return readAll(scope)[threadId] || EMPTY
}

/** 切换置顶，返回切换后的值 */
export function togglePin(scope, threadId) {
  if (!threadId) return false
  const all = readAll(scope)
  const current = all[threadId] || {}
  const next = !current.pinned
  all[threadId] = { ...current, pinned: next }
  writeAll(scope, all)
  return next
}

/** 设置某会话的标签数组 */
export function setTags(scope, threadId, tags) {
  if (!threadId) return []
  const all = readAll(scope)
  const current = all[threadId] || {}
  const clean = (Array.isArray(tags) ? tags : [])
    .map((t) => String(t).trim()).filter(Boolean).slice(0, 8)
  all[threadId] = { ...current, tags: clean }
  writeAll(scope, all)
  return clean
}
