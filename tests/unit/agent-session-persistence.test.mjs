/**
 * Agent 控制台会话持久化 / 跳页标记单测（src/pages/Agent/lib/sessionPersistence.js）
 * - 会话往返：history / mode / inputValue 原样恢复
 * - 坏数据不崩：非法 JSON、非对象、空记录一律 null
 * - 跳页标记：消费即清，重复消费不误报
 * - SSR 安全：没有 sessionStorage 的环境（Node / 服务端渲染）只静默降级，不抛异常
 *
 * 这组用例锁的是「无后端纯前端 Agent」的重挂语义；案例页的 threadId + resume 不走这里。
 */
import { eq, ok, deepEq } from './harness.mjs'
import {
  saveAgentSession,
  loadAgentSession,
  clearAgentSession,
  markAgentNavigated,
  consumeAgentNavigated,
  resetAgentNavigated,
  hasNavigateAction,
} from '../../src/pages/Agent/lib/sessionPersistence.js'

function createMemoryStorage() {
  const map = new Map()
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => { map.set(k, String(v)) },
    removeItem: (k) => { map.delete(k) },
  }
}

/** 每个用例自装自拆，避免污染同进程里其它测试文件 */
function withSessionStorage(fn) {
  const previous = globalThis.sessionStorage
  globalThis.sessionStorage = createMemoryStorage()
  try {
    return fn()
  } finally {
    if (previous === undefined) delete globalThis.sessionStorage
    else globalThis.sessionStorage = previous
  }
}

export default [
  ['会话写入后原样读回，清掉后不再恢复', () => withSessionStorage(() => {
    const session = { history: [{ task: '打开订单页' }], mode: 'iframe', inputValue: '草稿' }
    saveAgentSession(session)
    deepEq(loadAgentSession(), session, 'history / mode / inputValue 应原样往返')
    clearAgentSession()
    eq(loadAgentSession(), null, '清空后应读到 null')
  })],

  ['坏记录与非法结构一律返回 null，不把脏数据灌进界面', () => withSessionStorage(() => {
    globalThis.sessionStorage.setItem('agent-console-session', '{不是 JSON')
    eq(loadAgentSession(), null, '非法 JSON 应返回 null')
    globalThis.sessionStorage.setItem('agent-console-session', '"字符串"')
    eq(loadAgentSession(), null, '非对象记录应返回 null')
    globalThis.sessionStorage.setItem('agent-console-session', 'null')
    eq(loadAgentSession(), null, '空记录应返回 null')
  })],

  ['跳页标记消费一次即清，reset 兜底', () => withSessionStorage(() => {
    eq(consumeAgentNavigated(), false, '初始不应有跳页标记')
    markAgentNavigated()
    eq(consumeAgentNavigated(), true, '跳页后首次消费应命中')
    eq(consumeAgentNavigated(), false, '同一趟不可重复提示')
    markAgentNavigated()
    resetAgentNavigated()
    eq(consumeAgentNavigated(), false, 'reset 应兜底清掉标记')
  })],

  ['只有 navigate 动作算跳页', () => {
    eq(hasNavigateAction([{ type: 'click' }, { type: 'navigate' }]), true, '含 navigate 应命中')
    eq(hasNavigateAction([{ type: 'click' }]), false, '普通动作不应误判')
    eq(hasNavigateAction(), false, '缺省参数不应抛')
    eq(hasNavigateAction([null, undefined]), false, '脏元素不应抛')
  }],

  ['无 sessionStorage 时全部静默降级（SSR 安全）', () => {
    const previous = globalThis.sessionStorage
    delete globalThis.sessionStorage
    try {
      eq(loadAgentSession(), null, '服务端读取应返回 null')
      ok(saveAgentSession({ history: [] }) === undefined, '服务端写入应静默成功')
      ok(clearAgentSession() === undefined, '服务端清理应静默成功')
      eq(markAgentNavigated(), undefined, '服务端标记应静默成功')
      eq(consumeAgentNavigated(), false, '服务端消费应返回 false')
      eq(resetAgentNavigated(), undefined, '服务端 reset 应静默成功')
    } finally {
      if (previous !== undefined) globalThis.sessionStorage = previous
    }
  }],
]
