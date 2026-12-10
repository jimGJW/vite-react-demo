/**
 * WebApiDemo · 浏览器原生实验室状态机（纯函数，零框架依赖）
 * ===============================================================
 * 做什么：把「检查 → 开启 → 操作 → 记录 → 关闭复位」这条线收敛到一个 reducer：
 *   · 自检 preflight：能力支持 / 安全上下文 / 通知权限，逐项给 pass|warn|fail；
 *   · 主控与逐项开关：总开关管电源，单项开关管具体能力；
 *   · 事件日志：所有操作与结果走同一条 record 通道，条数有上限。
 * 为什么纯：node 单测塞一个假 env 就能断言全部分支，不用开浏览器；
 * 页面只负责把真实 API 的结果 dispatch 进来。
 * 关键约定：绝不在这里读时间 —— at 由调用方在事件回调里传进来，
 *   避免渲染期时钟让 SSR/hydration 不一致。
 */

/** 十四项实验：id 与页面卡片、控制台行、日志来源一一对应 */
export const LAB_ITEMS = [
  { id: 'fullscreen', name: '全屏切换', mode: 'continuous', capability: 'fullscreenEnabled' },
  { id: 'wakeLock', name: '屏幕常亮', mode: 'continuous', capability: 'wakeLock' },
  { id: 'geolocation', name: '地理定位', mode: 'action', capability: 'geolocation' },
  { id: 'notification', name: '系统通知', mode: 'action', capability: 'Notification' },
  { id: 'share', name: '系统分享', mode: 'action', capability: 'share' },
  { id: 'vibrate', name: '设备震动', mode: 'action', capability: 'vibrate' },
  { id: 'clipboard', name: '异步剪贴板', mode: 'action', capability: 'clipboard' },
  { id: 'connection', name: '网络探测', mode: 'continuous', capability: 'connection' },
  { id: 'visibility', name: '页面可见性', mode: 'continuous', capability: null },
  { id: 'online', name: '在线状态', mode: 'continuous', capability: 'online' },
  { id: 'mediaQuery', name: '媒体查询', mode: 'continuous', capability: 'matchMedia' },
  { id: 'speech', name: '语音合成', mode: 'action', capability: 'speechSynthesis' },
  { id: 'broadcast', name: '跨标签页广播', mode: 'continuous', capability: 'broadcastChannel' },
  { id: 'storage', name: '本地存储', mode: 'action', capability: 'storage' },
]

/** 日志最多保留条数，超出丢最旧的一条 */
export const LAB_EVENT_LIMIT = 40

/** 状态徽标文案 */
export const STATUS_LABEL = {
  unsupported: '不支持',
  blocked: '检查未过',
  idle: '未开启',
  running: '监听中',
  ready: '可操作',
}

/** 日志级别文案 */
export const LEVEL_LABEL = {
  info: '操作',
  success: '成功',
  error: '失败',
}

const ITEM_BY_ID = Object.fromEntries(LAB_ITEMS.map((item) => [item.id, item]))

/** 安全上下文要求：这些 API 在非 HTTPS / 非 localhost 下不可用 */
const SECURE_ONLY = ['geolocation', 'clipboard']

/**
 * 实验前自检：逐项给出 pass|warn|fail 与说明。
 * @param {Record<string, boolean>} env readEnv() 的环境快照
 * @param {{secureContext?: boolean, permission?: string}} options 浏览器上下文
 * @returns {Array<{id:string,level:string,message:string}>}
 */
export function preflight(env = {}, options = {}) {
  const secure = options.secureContext !== false
  const permission = options.permission || 'unknown'

  return LAB_ITEMS.map((item) => {
    const supported = item.capability === null || Boolean(env[item.capability])
    if (!supported) {
      return { id: item.id, level: 'fail', message: `${item.name}：当前浏览器不支持` }
    }
    if (SECURE_ONLY.includes(item.id) && !secure) {
      return { id: item.id, level: 'fail', message: `${item.name}：需要安全上下文（HTTPS / localhost）` }
    }
    if (item.id === 'notification' && permission === 'denied') {
      return { id: item.id, level: 'warn', message: '系统通知：权限已拒绝，需到浏览器设置里改' }
    }
    if (item.id === 'notification' && (permission === 'prompt' || permission === 'default')) {
      return { id: item.id, level: 'warn', message: '系统通知：待授权，申请时会弹出浏览器确认框' }
    }
    return { id: item.id, level: 'pass', message: `${item.name}：检查通过` }
  })
}

/**
 * 汇总自检结果。
 * @returns {{pass:number,warn:number,fail:number,total:number}}
 */
export function summarizeCheck(report = []) {
  const counts = { pass: 0, warn: 0, fail: 0, total: report.length }
  for (const row of report) {
    if (row.level === 'pass' || row.level === 'warn' || row.level === 'fail') counts[row.level] += 1
  }
  return counts
}

/** 初始状态；at 用字面量而不是时钟，保证 SSR 与首屏一致 */
export function createLabState(initialReport = []) {
  return {
    master: false,
    selected: LAB_ITEMS[0].id,
    items: Object.fromEntries(LAB_ITEMS.map((item) => [item.id, { enabled: false, detail: '', tone: '' }])),
    check: { report: initialReport, at: '初始检查', counts: summarizeCheck(initialReport) },
    events: [],
    seq: 0,
  }
}

/** 取某项自检级别，没检查过时按 pass 处理 */
export function checkLevel(state, id) {
  const row = state.check.report.find((entry) => entry.id === id)
  return row ? row.level : 'pass'
}

/** 取某项当前状态徽标 */
export function itemStatus(state, id, capabilityMap = {}) {
  const item = ITEM_BY_ID[id]
  if (!item) return 'unsupported'
  if (item.capability !== null && !capabilityMap[item.capability]) return 'unsupported'
  if (checkLevel(state, id) === 'fail') return 'blocked'
  if (!state.master || !state.items[id].enabled) return 'idle'
  return item.mode === 'continuous' ? 'running' : 'ready'
}

/** 开关是否可按：总开关已开、能力可用、自检没判 fail */
export function canToggle(state, id, capabilityMap = {}) {
  const item = ITEM_BY_ID[id]
  return Boolean(state.master && item
    && (item.capability === null || capabilityMap[item.capability])
    && checkLevel(state, id) !== 'fail')
}

/** 汇总实验室运行态，供控制台统计 */
export function summarizeLab(state, capabilityMap = {}) {
  const supported = LAB_ITEMS.filter((item) => item.capability === null || capabilityMap[item.capability]).length
  const enabled = LAB_ITEMS.filter((item) => state.master && state.items[item.id].enabled).length
  const events = state.events
  return {
    supported,
    enabled,
    total: LAB_ITEMS.length,
    success: events.filter((entry) => entry.level === 'success').length,
    error: events.filter((entry) => entry.level === 'error').length,
  }
}

/** 追加日志：超出上限丢最旧的，避免长时间挂在页面上无限增长 */
function appendEvent(state, entry) {
  const seq = state.seq + 1
  const events = [...state.events, { ...entry, id: seq }]
  if (events.length > LAB_EVENT_LIMIT) events.splice(0, events.length - LAB_EVENT_LIMIT)
  return { ...state, events, seq }
}

/**
 * 唯一状态机。所有 action 都带 at（时间在事件回调里生成，不在渲染期读）。
 */
export function labReducer(state, action) {
  switch (action.type) {
    case 'master': {
      const on = Boolean(action.value)
      const items = Object.fromEntries(LAB_ITEMS.map((item) => {
        const prev = state.items[item.id]
        const usable = item.capability === null || Boolean(action.capabilityMap?.[item.capability])
        const allowed = usable && checkLevel(state, item.id) !== 'fail'
        return [item.id, {
          ...prev,
          enabled: on && allowed,
          detail: on ? (allowed ? '已开启' : '未通过检查，已跳过') : '总开关已关闭',
          tone: on && !allowed ? 'error' : '',
        }]
      }))
      return appendEvent({
        ...state, master: on, items,
      }, {
        at: action.at, item: '实验室', level: 'info',
        message: on ? `总开关已开启，启用 ${Object.values(items).filter((v) => v.enabled).length} 项` : '总开关已关闭，所有实验已复位',
      })
    }

    case 'item': {
      if (!state.master) return state
      const item = ITEM_BY_ID[action.id]
      if (!item || checkLevel(state, item.id) === 'fail') return state
      const on = Boolean(action.value)
      const prev = state.items[item.id]
      return appendEvent({
        ...state,
        items: {
          ...state.items,
          [item.id]: {
            ...prev,
            enabled: on,
            detail: on ? (item.mode === 'continuous' ? '已开启，开始观察' : '已开启，可操作') : '已关闭，资源已复位',
            tone: '',
          },
        },
      }, {
        at: action.at, item: item.name, level: 'info',
        message: on ? '开启实验' : '关闭实验并复位',
      })
    }

    case 'record': {
      const prev = state.items[action.item] || { enabled: false, detail: '', tone: '' }
      return appendEvent({
        ...state,
        items: {
          ...state.items,
          [action.item]: { ...prev, detail: action.message, tone: action.level },
        },
      }, {
        at: action.at, item: ITEM_BY_ID[action.item]?.name || action.item,
        level: action.level, message: action.message,
      })
    }

    case 'check': {
      const counts = summarizeCheck(action.report)
      const failed = new Set(action.report.filter((row) => row.level === 'fail').map((row) => row.id))
      const items = Object.fromEntries(LAB_ITEMS.map((item) => {
        const prev = state.items[item.id]
        const blockedNow = failed.has(item.id)
        return [item.id, {
          ...prev,
          enabled: blockedNow ? false : prev.enabled,
          detail: blockedNow ? '检查未通过，已停用' : prev.detail,
          tone: blockedNow ? 'error' : prev.tone,
        }]
      }))
      return appendEvent({
        ...state, items,
        check: { report: action.report, at: action.at, counts },
      }, {
        at: action.at, item: '自检', level: counts.fail ? 'error' : 'info',
        message: `检查完成：通过 ${counts.pass} · 警告 ${counts.warn} · 失败 ${counts.fail}`,
      })
    }

    case 'select': {
      if (!ITEM_BY_ID[action.id] || state.selected === action.id) return state
      return { ...state, selected: action.id }
    }

    case 'clear':
      return { ...state, events: [] }

    default:
      return state
  }
}
