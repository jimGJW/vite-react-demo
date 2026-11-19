/**
 * shared/trace.js · 调用顺序追踪（前后端可分别开关，后端默认关）
 * ===============================================================
 * 【关键设计变更：来源栏要指向你写的代码，不是本文件】
 * 以前 agentTrace() 内部直接 console.log —— 于是 DevTools「来源」栏全部记成
 * trace.js，你点不开、跳不到业务代码。现在的做法是：
 *   · traceLine(stage, label, data) 只「算」好一行日志要用的参数数组；
 *   · 真正的 console.log(...args) 必须由【调用点那一行】自己执行，
 *     这样来源栏才会显示你写 agentTrace 的位置（如 turnClient.js:64）。
 * 所以每个调用点写法是：
 *   { const _t = traceLine('F', '③ ...', data); if (_t) console.log(..._t) }
 *
 * 【每条日志都带【真实来源 file:line】】
 * traceLine 用调用栈提取「是谁调用了我」，跳过本文件，把真正的业务代码位置
 * （如 frontend/client/turnClient.js:64）写进文字，配合上面「来源栏指向调用点」，
 * 你既能点开跳过去，也能在文字里直接读到位置。
 *
 * 【前后端分别开关】
 *   · 阶段代号：F=前端页面/客户端，S=共享装配（浏览器侧接线），B=后端 Agent，X=跨边界 mock fetch
 *   · 「前端开关」控制 F / S；「后端开关」控制 B / X
 *   · 后端默认【关】，前端默认【开】
 *   · 页面上的 TraceControl 控件调用 setAgentTraceFrontend / setAgentTraceBackend 实时切换
 *   · 选择会存到 localStorage，刷新后保留；也可在控制台手动设
 *     window.__AGENT_TRACE_FRONTEND__ / window.__AGENT_TRACE_BACKEND__
 *   · 旧的强制全开开关仍在：window.__AGENT_TRACE__ = true（调试逃生口，优先级最高）
 */

/** 默认：前端开、后端关（用户要求后端默认关闭） */
const DEFAULT_FRONTEND = true
const DEFAULT_BACKEND = false

/** 从 window 标志或 localStorage 读取初始值（window 优先） */
function readInitial(name, fallback) {
  try {
    if (typeof window !== 'undefined') {
      if (window[name] != null) return Boolean(window[name])
      const ls = window.localStorage?.getItem(name)
      if (ls != null) return ls === 'true'
    }
  } catch {
    /* 读不到就用默认 */
  }
  return fallback
}

let FRONTEND_ON = readInitial('__AGENT_TRACE_FRONTEND__', DEFAULT_FRONTEND)
let BACKEND_ON = readInitial('__AGENT_TRACE_BACKEND__', DEFAULT_BACKEND)
/** 旧的全局强制开关：仅当显式 window.__AGENT_TRACE__ = true 时两路全开（调试逃生口，不随 dev 自动开） */
const MASTER_ON = (typeof window !== 'undefined') && (window.__AGENT_TRACE__ === true)

const ENABLED = (typeof window !== 'undefined') && (MASTER_ON || FRONTEND_ON || BACKEND_ON)

let SEQ = 0

/** 阶段配色：前端=青、后端=橙、契约=紫、边界=灰 */
const STAGE_COLOR = {
  'F': '#0a8f8f', // Frontend
  'B': '#c2720a', // Backend
  'S': '#7a3ad6', // Shared / 契约
  'X': '#888',    // 跨边界
}

/**
 * 从调用栈提取真实来源（跳过 trace.js 自身），返回短路径 `file:line`。
 * 例：frontend/client/turnClient.js:64
 * @returns {string} 短路径来源
 */
function callerSource() {
  try {
    const stack = new Error().stack
    if (!stack) return 'unknown'
    const lines = stack.split('\n').slice(1)
    for (const ln of lines) {
      const m = ln.match(/([\w./-]+\.(?:js|jsx)):(\d+):(\d+)/)
      if (!m) continue
      const file = m[1]
      if (file.endsWith('shared/trace.js') || file.endsWith('/trace.js')) continue
      const idx = file.lastIndexOf('agent-ui/')
      const short = idx >= 0 ? file.slice(idx + 'agent-ui/'.length) : file
      return `${short}:${m[2]}`
    }
  } catch {
    /* 解析失败不影响主流程 */
  }
  return 'unknown'
}

/**
 * 算好「一行日志」要用的 console.log 参数；真正的 console.log 由各调用点执行，
 * 这样 DevTools「来源」栏才会显示调用点本身，而不是本文件。
 *
 * @param {string} stage 阶段代号 F/B/S/X
 * @param {string} label 行内说明
 * @param {*} [data] 附带的真实载荷（请求体 / 返回数据）—— 直接传真实对象，控制台可展开
 * @returns {Array|null} console.log 的参数数组；未启用时返回 null
 */
export function traceLine(stage, label, data) {
  if (!ENABLED) return null
  /* 按阶段分流到前后端开关（MASTER 强制全开时跳过） */
  if (!MASTER_ON) {
    const isFront = stage === 'F' || stage === 'S'
    if (isFront && !FRONTEND_ON) return null
    if (!isFront && !BACKEND_ON) return null
  }
  SEQ += 1
  const color = STAGE_COLOR[stage] || STAGE_COLOR.X
  const src = callerSource()
  /* 三段 %c：阶段字母(彩) · 来源(蓝) · 说明(黑)；data 作为可展开对象追加 */
  const prefix = `%c[${SEQ}] ${stage} %c${src}%c ${label}`
  const styleStage = `color:${color};font-weight:bold`
  const styleSrc = 'color:#1565c0'
  const styleText = 'color:#222'
  if (data === undefined) return [prefix, styleStage, styleSrc, styleText]
  return [prefix, styleStage, styleSrc, styleText, data]
}

/**
 * 设置前端 console 开关并持久化。
 * @param {boolean} on 是否开启
 */
export function setAgentTraceFrontend(on) {
  FRONTEND_ON = Boolean(on)
  try {
    if (typeof window !== 'undefined') {
      window.__AGENT_TRACE_FRONTEND__ = FRONTEND_ON
      window.localStorage?.setItem('__AGENT_TRACE_FRONTEND__', String(FRONTEND_ON))
    }
  } catch {
    /* 持久化失败不影响本次开关 */
  }
}

/**
 * 设置后端 console 开关并持久化。
 * @param {boolean} on 是否开启
 */
export function setAgentTraceBackend(on) {
  BACKEND_ON = Boolean(on)
  try {
    if (typeof window !== 'undefined') {
      window.__AGENT_TRACE_BACKEND__ = BACKEND_ON
      window.localStorage?.setItem('__AGENT_TRACE_BACKEND__', String(BACKEND_ON))
    }
  } catch {
    /* 持久化失败不影响本次开关 */
  }
}

/**
 * 读取当前前后端开关状态。
 * @returns {{frontend: boolean, backend: boolean, master: boolean}} 状态
 */
export function getAgentTraceState() {
  return { frontend: FRONTEND_ON, backend: BACKEND_ON, master: MASTER_ON }
}

/** 是否在追踪（调试用） */
export function isAgentTraceOn() {
  return ENABLED
}
