/**
 * 浏览器原生实验室 · 自检与状态机守卫。
 * 覆盖 src/pages/WebApiDemo/components/labModel.js：
 * 检查 → 开启 → 操作 → 记录 → 关闭复位这条闭环，全部用纯函数断言。
 */
import {
  LAB_ITEMS, LAB_EVENT_LIMIT, createLabState, labReducer, preflight,
  summarizeCheck, itemStatus, canToggle, summarizeLab, checkLevel,
} from '../../src/pages/WebApiDemo/components/labModel.js'
import { eq, ok, length as len } from './harness.mjs'

const ALL_ON = {
  fullscreenEnabled: true, wakeLock: true, geolocation: true, Notification: true,
  share: true, connection: true, clipboard: true, vibrate: true, visibility: true,
  online: true, matchMedia: true, speechSynthesis: true, broadcastChannel: true, storage: true,
}
const ALL_MAP = { ...ALL_ON }
const AT = '14:03:25'
const checkAll = (env = ALL_ON, options = {}) => preflight(env, { secureContext: true, permission: 'granted', ...options })

export default [
  ['LAB_ITEMS 十四项实验 id 唯一且覆盖三种状态维度', () => {
    len(LAB_ITEMS, 14)
    eq(new Set(LAB_ITEMS.map((item) => item.id)).size, 14)
    ok(LAB_ITEMS.some((item) => item.mode === 'continuous'), '缺少持续型能力')
    ok(LAB_ITEMS.some((item) => item.mode === 'action'), '缺少一次性操作')
    ok(LAB_ITEMS.some((item) => item.capability === null), '缺少无需能力探测的项')
  }],

  ['preflight 全支持安全上下文全部通过', () => {
    const report = checkAll()
    len(report, 14)
    ok(report.every((row) => row.level === 'pass'), '应全部通过')
    eq(summarizeCheck(report).pass, 14)
  }],

  ['preflight 新增五项原生能力都在清单内', () => {
    const report = checkAll()
    const ids = report.map((row) => row.id)
    for (const id of ['online', 'mediaQuery', 'speech', 'broadcast', 'storage']) {
      ok(ids.includes(id), `${id} 未进入自检清单`)
    }
  }],

  ['preflight 非安全上下文拦截定位与剪贴板', () => {
    const report = checkAll(ALL_ON, { secureContext: false })
    eq(checkLevel({ check: { report } }, 'geolocation'), 'fail')
    eq(checkLevel({ check: { report } }, 'clipboard'), 'fail')
    eq(checkLevel({ check: { report } }, 'vibrate'), 'pass', '震动不需要安全上下文')
    eq(summarizeCheck(report).fail, 2)
  }],

  ['preflight 通知权限拒绝给警告而非硬阻断', () => {
    const report = checkAll(ALL_ON, { permission: 'denied' })
    eq(checkLevel({ check: { report } }, 'notification'), 'warn')
    eq(summarizeCheck(report).warn, 1)
  }],

  ['preflight 不支持的能力判失败', () => {
    const report = checkAll({ ...ALL_ON, wakeLock: false })
    eq(checkLevel({ check: { report } }, 'wakeLock'), 'fail')
    ok(report.find((row) => row.id === 'wakeLock').message.includes('不支持'))
  }],

  ['createLabState 以字面量时间初始化，SSR 安全', () => {
    const state = createLabState(checkAll())
    eq(state.master, false)
    eq(state.check.at, '初始检查')
    eq(Object.keys(state.items).length, 14)
    eq(state.selected, 'fullscreen')
    eq(state.events.length, 0)
  }],

  ['点击选中只改选中项，不产生日志噪音', () => {
    let state = createLabState(checkAll())
    state = labReducer(state, { type: 'select', id: 'speech' })
    eq(state.selected, 'speech')
    eq(state.events.length, 0)
    eq(labReducer(state, { type: 'select', id: 'nope' }), state)
    eq(labReducer(state, { type: 'select', id: 'speech' }), state)
  }],

  ['总开关只启用可用且检查通过的项目', () => {
    let state = createLabState(checkAll({ ...ALL_ON, share: false }))
    state = labReducer(state, { type: 'master', value: true, capabilityMap: ALL_MAP, at: AT })
    eq(state.master, true)
    eq(state.items.share.enabled, false, '不支持的项不能被开启')
    eq(state.items.fullscreen.enabled, true)
    eq(state.events.length, 1)
    ok(state.events[0].message.includes('启用'))
  }],

  ['总开关关闭会复位所有项并留下清理日志', () => {
    let state = createLabState(checkAll())
    state = labReducer(state, { type: 'master', value: true, capabilityMap: ALL_MAP, at: AT })
    state = labReducer(state, { type: 'master', value: false, capabilityMap: ALL_MAP, at: AT })
    ok(Object.values(state.items).every((item) => !item.enabled))
    ok(state.events.some((entry) => entry.message.includes('复位')))
    eq(summarizeLab(state, ALL_MAP).enabled, 0)
  }],

  ['总开关没开时逐项开启被忽略', () => {
    let state = createLabState(checkAll())
    state = labReducer(state, { type: 'item', id: 'fullscreen', value: true, at: AT })
    eq(state.items.fullscreen.enabled, false)
    eq(state.events.length, 0, '无效操作不应污染日志')
  }],

  ['检查未通过的项无法开启', () => {
    const report = checkAll(ALL_ON, { secureContext: false })
    let state = createLabState(report)
    state = labReducer(state, { type: 'master', value: true, capabilityMap: ALL_MAP, at: AT })
    state = labReducer(state, { type: 'item', id: 'clipboard', value: true, at: AT })
    eq(state.items.clipboard.enabled, false)
    eq(itemStatus(state, 'clipboard', ALL_MAP), 'blocked')
    eq(canToggle(state, 'clipboard', ALL_MAP), false)
  }],

  ['逐项开启关闭改变状态与详情', () => {
    let state = createLabState(checkAll())
    state = labReducer(state, { type: 'master', value: true, capabilityMap: ALL_MAP, at: AT })
    state = labReducer(state, { type: 'item', id: 'notification', value: true, at: AT })
    eq(itemStatus(state, 'notification', ALL_MAP), 'ready')
    ok(state.items.notification.detail.includes('可操作'))
    state = labReducer(state, { type: 'item', id: 'notification', value: false, at: AT })
    eq(itemStatus(state, 'notification', ALL_MAP), 'idle')
    ok(state.items.notification.detail.includes('复位'))
  }],

  ['record 同步刷新项详情与日志', () => {
    let state = createLabState(checkAll())
    state = labReducer(state, { type: 'record', item: 'geolocation', level: 'error', message: '定位被拒绝', at: AT })
    eq(state.items.geolocation.detail, '定位被拒绝')
    eq(state.items.geolocation.tone, 'error')
    eq(state.events[0].item, '地理定位')
    eq(state.events[0].level, 'error')
    eq(summarizeLab(state, ALL_MAP).error, 1)
  }],

  ['重新检查会更新报告并停用新失败项', () => {
    let state = createLabState(checkAll())
    state = labReducer(state, { type: 'master', value: true, capabilityMap: ALL_MAP, at: AT })
    const report = checkAll({ ...ALL_ON, vibrate: false })
    state = labReducer(state, { type: 'check', report, at: '14:05:00' })
    eq(state.check.at, '14:05:00')
    eq(state.check.counts.fail, 1)
    eq(state.items.vibrate.enabled, false)
    eq(state.items.fullscreen.enabled, true, '未失败的项不应被误关')
    ok(state.events.some((entry) => entry.item === '自检'))
  }],

  ['日志条数封顶且清空只清日志', () => {
    let state = createLabState(checkAll())
    for (let i = 0; i < LAB_EVENT_LIMIT + 12; i += 1) {
      state = labReducer(state, { type: 'record', item: 'vibrate', level: 'info', message: `第 ${i} 次`, at: AT })
    }
    len(state.events, LAB_EVENT_LIMIT)
    eq(state.events[0].message, `第 12 次`, '最旧的记录应被丢弃')
    const seq = state.seq
    state = labReducer(state, { type: 'clear' })
    len(state.events, 0)
    eq(state.seq, seq, '清空不应回退序号')
    eq(state.items.vibrate.detail, `第 ${LAB_EVENT_LIMIT + 11} 次`, '清空不应改状态详情')
  }],

  ['未知 action 不改变状态', () => {
    const state = createLabState(checkAll())
    eq(labReducer(state, { type: 'nope' }), state)
  }],
]
