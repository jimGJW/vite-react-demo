/**
 * aguiBridge.js · Agent 控制台 → AG-UI 事件流的桥接（纯函数 · 零 React · 可单测）
 * ===============================================================
 * 做什么：把「一条本地指令的执行结果」翻译成一串标准 AG-UI 事件，
 *        让无后端的 DOM 桥接执行也能在控制台里用协议视角回放/检查。
 *
 * 为什么独立成层：
 *   · AG-UI 协议归约器（applyAgUiEvent）在 frontend/protocol 里，本文件只用它的事件常量，
 *     不反向依赖 backend、不碰 React、不碰 window，Node 单测可直接 import。
 *   · 事件 id / 时间戳由调用方注入，保证纯函数输出可逐字断言（无 Date.now / 随机）。
 *
 * 数据来源：action/result 来自 lib/nlp.js 的 parseToActions + executeActions 真实结果，
 *        这里只做结构映射，不产生任何业务数字或编造内容。
 *
 * 改坏影响：AG-UI 事件流面板显示错乱；事件归约状态与原始执行结果对不上。
 */
import { AGUI_EVENT } from '@/features/agent-ui/frontend/protocol/aguiEvents.js'
import { formatActionText } from './actionFormat.js'

/** 把一次执行（task + actions + results）映射成 AG-UI 事件数组 */
export function buildExecutionEvents({ task = '', actions = [], results = [], threadId = 'thr_local', runId = 'run_local', startedAt = 0, elapsedMs = 0 } = {}) {
  const events = []
  let at = startedAt
  const push = (event, advance = 0) => {
    at += advance
    events.push({ ...event, at })
  }

  push({ type: AGUI_EVENT.RUN_STARTED, threadId, runId })
  push({ type: AGUI_EVENT.TEXT_MESSAGE_START, messageId: `${runId}-user`, role: 'user' }, 1)
  push({ type: AGUI_EVENT.TEXT_MESSAGE_CONTENT, messageId: `${runId}-user`, delta: String(task) }, 1)
  push({ type: AGUI_EVENT.TEXT_MESSAGE_END, messageId: `${runId}-user` }, 1)

  actions.forEach((action, index) => {
    const stepName = `step-${index + 1}`
    const toolCallId = `${runId}-call-${index + 1}`
    const result = results[index]?.result
    const text = formatActionText(action)

    push({ type: AGUI_EVENT.STEP_STARTED, stepName }, 1)
    push({ type: AGUI_EVENT.TEXT_MESSAGE_START, messageId: stepName, role: 'assistant' }, 1)
    push({ type: AGUI_EVENT.TEXT_MESSAGE_CONTENT, messageId: stepName, delta: text }, 1)
    push({ type: AGUI_EVENT.TEXT_MESSAGE_END, messageId: stepName }, 1)
    push({ type: AGUI_EVENT.TOOL_CALL_START, toolCallId, toolCallName: action.type }, 1)
    push({ type: AGUI_EVENT.TOOL_CALL_ARGS, toolCallId, delta: JSON.stringify(action) }, 1)
    push({ type: AGUI_EVENT.TOOL_CALL_END, toolCallId }, 1)
    push({
      type: AGUI_EVENT.TOOL_CALL_RESULT,
      toolCallId,
      content: JSON.stringify(result ?? { ok: false, error: '无执行结果' }),
    }, 1)
    push({ type: AGUI_EVENT.STEP_FINISHED, stepName }, 1)
  })

  push({ type: AGUI_EVENT.RUN_FINISHED }, Math.max(1, elapsedMs))
  return events
}

/** 把一次失败执行映射成 RUN_ERROR 事件（含错误文本，不编造原因） */
export function buildErrorEvents({ message = '', threadId = 'thr_local', runId = 'run_local', startedAt = 0 } = {}) {
  return [
    { type: AGUI_EVENT.RUN_STARTED, threadId, runId, at: startedAt },
    { type: AGUI_EVENT.RUN_ERROR, message: String(message), at: startedAt + 1 },
  ]
}

/**
 * 从执行结果里挑出失败动作的索引（供「仅重试失败项」使用）。
 * @returns {number[]} 失败动作在 actions 数组中的下标
 */
export function failedActionIndexes(actions = [], results = []) {
  const indexes = []
  actions.forEach((_, i) => {
    if (!results[i]?.result?.ok) indexes.push(i)
  })
  return indexes
}
