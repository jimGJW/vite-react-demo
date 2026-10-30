/**
 * NotVideos notVideoUtils · 本地媒体浏览器的共享常量与工具函数
 * ===============================================================
 * 做什么：轮询间隔/localStorage 键/文件类型正则、目录句柄能力检测、
 * 大小与时间格式化、文件 URL 拼接、命令行参数切分。
 * 数据来源：用户经 showDirectoryPicker 选中的本地目录（句柄不存，只存路径串），
 * 文件内容由 Vite 开发服务器 /local-file 与 /api/read-text 通道提供。
 * 关键约定：CAN_PICK_DIR 在模块级检测一次（会话内不变）；时间格式化用本地时区。
 * 使用方式：被 NotVideos/index.jsx 与各子组件按需 import。
 */

/** 轮询目录变更的间隔（毫秒）。 */
export const POLL_MS = 8000
export const LS_DIR_KEY = 'app.not-videos.dir.v1'
export const VIDEO_RE = /\.(mp4|m4v|webm|mov|mkv)$/i
export const IMAGE_RE = /\.(png|jpe?g|gif|svg|webp|bmp|avif)$/i
export const PY_RE = /\.py$/i
/* 文本类文档：可经 /api/read-text 内联查看；其余（pdf/office）走字节流预览或下载 */
export const DOC_TEXT_RE = /\.(txt|md|json|csv|log|xml|yml|yaml|ini)$/i

/* 能力检测放在模块级：整个会话里不会变，没必要每次渲染再测一遍 */
export const CAN_PICK_DIR = typeof window !== 'undefined' && typeof window.showDirectoryPicker === 'function'

/** 读上次选中的目录路径；隐私模式下 localStorage 抛异常时返回空串。@returns {string} */
export const readSavedDir = () => {
  try {
    return localStorage.getItem(LS_DIR_KEY) || ''
  } catch {
    return '' // 隐私模式下 localStorage 可能直接抛
  }
}

/** 持久化目录路径，失败静默（本次会话仍可用）。@param {string} p 目录路径 */
export const saveDir = (p) => {
  try {
    localStorage.setItem(LS_DIR_KEY, p)
  } catch {
    /* 存不下就算了，本次会话仍能用 */
  }
}

/** 字节数 → 人类可读大小（>=1MB 显示 MB，否则 KB，最小 1KB）。@param {number} n @returns {string} */
export const fmtSize = (n) =>
  n >= 1024 * 1024 ? `${(n / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`

/** rel 路径 → /local-file/ url（逐段编码，子目录斜杠保留） */
export const fileUrl = (rel, dir) =>
  `/local-file/${rel.split('/').map(encodeURIComponent).join('/')}?dir=${encodeURIComponent(dir)}`

/**
 * 把参数输入框的文本切成 argv 数组：支持单/双引号包裹含空格的参数
 * （如 --title "螺旋星系"），引号本身不作为值的一部分。
 */
export const splitArgs = (text) => {
  const out = []
  const re = /"([^"]*)"|'([^']*)'|(\S+)/g
  const s = text || ''
  let m = re.exec(s)
  while (m) {
    out.push(m[1] ?? m[2] ?? m[3])
    m = re.exec(s)
  }
  return out
}

/** 毫秒时间戳 → 本地时区 'YYYY-MM-DD HH:mm:ss'。@param {number} ms @returns {string} */
export const fmtTime = (ms) => {
  const d = new Date(ms)
  // 补零到两位：月 / 日 / 时 / 分 / 秒统一成两位数
  const p = (v) => String(v).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`
}
