/**
 * ⚠️ 自动生成，请勿手改。
 *
 * 源目录：src/creative/
 * 生成器：scripts/sync-creative-demos.mjs
 *
 * 改 demo 逻辑请改源目录里的文件，然后跑 `npm run sync:demos`。
 */
/* eslint-disable */
/**
 * 作品台 —— 把「种子可复现」升级成「可分享、可收藏、可导出」。
 *
 * 为什么单独抽一层
 * ----------------
 * 上一轮给 57 个 demo 加了 seed，重开能复现同一画面；但复现只在本机有效：
 * 调出好看的构图后，既没法发给别人，也没法留着下次再看。本模块补上这条链路：
 *
 *   share  → demo id + 全部参数（含 seed）编进 URL query，打开链接直接还原
 *   shuffle→ 一键随机全部参数，随机结果本身也由 seed 决定，可再分享
 *   preset → 当前参数存 localStorage，随时切回来
 *   export → 画布连同背景色导出 PNG（canvas 本身透明，直接存会变黑底）
 *
 * 这里是**框架无关的纯逻辑**，三端薄壳共用；放进 creative/utils 是为了让
 * `scripts/sync-creative-demos.mjs` 自动镜像到 Vue / Angular，别手改那两份拷贝。
 * 所有浏览器 API 都在函数体内访问，SSR（Node 里 renderToString）安全。
 */
import { applySeed, random } from './random'

const HASH_PREFIX = '#pg='
const STORE_KEY = 'creative-playground-presets-v1'
const MAX_HASH = 2048
const MAX_PRESETS = 12

const isNum = (v) => typeof v === 'number' && Number.isFinite(v)
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v))

/* 内容只含 ASCII（demo id / 参数 key / 数字），btoa 直编即可；Node 22 也有全局 btoa/atob */
const toBase64Url = (text) => {
  if (typeof btoa === 'function') {
    return btoa(text).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
  }
  /* 老版 Node 的 SSR 兜底；走 globalThis 免得浏览器 lint 报 Buffer 未定义 */
  return globalThis.Buffer.from(text, 'utf8').toString('base64url')
}

const fromBase64Url = (text) => {
  const rest = text.replace(/-/g, '+').replace(/_/g, '/')
  const padded = rest + '='.repeat((4 - (rest.length % 4)) % 4)
  if (typeof atob === 'function') return atob(padded)
  return globalThis.Buffer.from(padded, 'base64').toString('utf8')
}

/**
 * 把一组外部参数夹回 demo 声明的合法范围。
 * URL/preset 是用户可编辑的输入，越界值会让物理 demo 瞬间发散，所以必须夹。
 * 未提供的 key 回落默认值；step 对齐避免滑块显示 0.30000000000000004。
 */
export function normalizeValues(demo, input = {}) {
  const out = {}
  for (const p of demo?.params ?? []) {
    const raw = input?.[p.key]
    const inRange = clamp(isNum(raw) ? raw : p.value, p.min, p.max)
    const steps = p.step > 0 ? Math.round((inRange - p.min) / p.step) : 0
    const aligned = p.min + steps * p.step
    out[p.key] = Number(clamp(aligned, p.min, p.max).toFixed(4))
  }
  return out
}

/** 生成 `#pg=<base64url>`。找不到 demo 时返回空串（调用方据此禁用分享） */
export function encodeSnapshot(demos, index, values) {
  const demo = demos?.[index]
  if (!demo) return ''
  const payload = JSON.stringify([demo.id, normalizeValues(demo, values)])
  return HASH_PREFIX + toBase64Url(payload)
}

/**
 * 解析 hash → `{ index, values }`；任何非法输入都返回 null，绝不抛错。
 * 校验做满：长度上限、JSON 形状、id 存在于注册表、参数是本 demo 声明的 key、值有限。
 */
export function decodeSnapshot(input, demos) {
  if (typeof input !== 'string' || !input) return null
  /* 接受 #pg= / ?pg= / pg= / 裸 base64 四种写法，兼容早先的 hash 版链接 */
  const raw = input.replace(/^(?:#|\?)?pg=/, '')
  if (!raw || raw.length > MAX_HASH) return null

  let payload
  try { payload = JSON.parse(fromBase64Url(raw)) } catch { return null }
  if (!Array.isArray(payload) || payload.length !== 2) return null

  const [id, values] = payload
  if (typeof id !== 'string' || !values || typeof values !== 'object' || Array.isArray(values)) return null
  const index = demos.findIndex((d) => d.id === id)
  if (index < 0) return null
  return { index, values: normalizeValues(demos[index], values) }
}

/**
 * 首屏读 URL 快照；SSR / 无参数返回 null。
 * 优先 query，兼容早期 hash 链接 —— 新链接一律走 query，因为 Angular 子应用用 hash 路由，
 * 写 #pg= 会把 /#/playground 冲掉导致白屏。
 */
export function readSnapshot(demos) {
  if (typeof window === 'undefined' || !window.location) return null
  const fromQuery = new URLSearchParams(window.location.search || '').get('pg')
  if (fromQuery) return decodeSnapshot(fromQuery, demos)
  return decodeSnapshot(window.location.hash, demos)
}

/** 完整分享链接（不写地址栏，由薄壳决定 replaceState 还是只复制） */
export function shareUrl(demos, index, values, href) {
  const source = href || (typeof window !== 'undefined' ? window.location.href : '')
  const base = String(source).split(/[?#]/)[0]
  const code = encodeSnapshot(demos, index, values).slice(HASH_PREFIX.length)
  return `${base}?pg=${code}`
}

/**
 * 一键随机构图。seed 由调用方传入可复现「这次随机」，不传才用当前时间派生。
 * 注意这里的 applySeed 只服务于抽参数本身；demo 的 create 会按 seed 参数再 applySeed，
 * 所以同一组随机值在任何一端都能画出相同画面。
 */
export function randomValues(demo, seed) {
  const s = isNum(seed) ? Math.floor(seed) : (Date.now() % 9999) + 1
  applySeed(s)
  const out = {}
  for (const p of demo?.params ?? []) {
    if (p.key === 'seed') {
      out[p.key] = s
      continue
    }
    const steps = p.step > 0 ? Math.max(1, Math.round((p.max - p.min) / p.step)) : 1
    const picked = p.min + Math.floor(random() * (steps + 1)) * p.step
    out[p.key] = normalizeValues(demo, { [p.key]: picked })[p.key]
  }
  return out
}

/* —————————————— 本地预设 —————————————— */

const readStore = () => {
  if (typeof localStorage === 'undefined') return []
  try {
    const parsed = JSON.parse(localStorage.getItem(STORE_KEY) || '[]')
    if (!Array.isArray(parsed)) return []
    return parsed.filter((p) => p && typeof p.id === 'string' && typeof p.demoId === 'string' && p.values && typeof p.values === 'object')
      .slice(0, MAX_PRESETS)
  } catch { return [] }
}

const writeStore = (list) => {
  if (typeof localStorage === 'undefined') return
  try { localStorage.setItem(STORE_KEY, JSON.stringify(list)) } catch { /* 隐私模式写不进去也不影响使用 */ }
}

export const loadPresets = () => readStore()

const sameValues = (a, b) => {
  const keys = Object.keys(a)
  return keys.length === Object.keys(b).length && keys.every((k) => a[k] === b[k])
}

/** 保存当前构图；同一 demo 的相同参数不重复存。返回新的列表，薄壳直接拿去 setState */
export function savePreset(demos, index, values, label) {
  const demo = demos?.[index]
  if (!demo) return readStore()
  const normalized = normalizeValues(demo, values)
  const id = typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID()
    : `p${Date.now().toString(36)}`
  const item = { id, demoId: demo.id, label: label || demo.title, values: normalized, at: Date.now() }
  const list = readStore()
  const next = [item, ...list.filter((p) => !(p.demoId === demo.id && sameValues(p.values, normalized)))].slice(0, MAX_PRESETS)
  writeStore(next)
  return next
}

/** 删除一条预设，返回新列表 */
export function removePreset(id) {
  const next = readStore().filter((p) => p.id !== id)
  writeStore(next)
  return next
}

/** 按 demo id 找下标（预设项里只存 id，避免 demo 顺序调整后存的下标失效） */
export const indexOfDemo = (demos, id) => demos.findIndex((d) => d.id === id)

/**
 * 导出 PNG：先垫一层 demo.bg 再贴画布，否则透明像素在图片查看器里是黑底。
 * filename 由薄壳传，返回是否成功（SSR / 无 canvas 返回 false）。
 */
export function downloadPng(canvas, bg, filename) {
  if (typeof document === 'undefined' || !canvas) return false
  const out = document.createElement('canvas')
  out.width = canvas.width
  out.height = canvas.height
  const ctx = out.getContext('2d')
  if (!ctx) return false
  ctx.fillStyle = bg || '#000'
  ctx.fillRect(0, 0, out.width, out.height)
  ctx.drawImage(canvas, 0, 0)
  const link = document.createElement('a')
  link.download = filename || 'creative.png'
  link.href = out.toDataURL('image/png')
  link.click()
  return true
}
