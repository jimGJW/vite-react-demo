/**
 * backend/agent/turn.js · 后端回合编排
 * ===============================================================
 * 把「一份答案」分别编码成 AG-UI 帧表与 A2UI 消息，组装成一次完整回合。
 * 真实产品里这就是 Agent 服务处理完请求后、往响应流里写事件的那一步。
 * 前端不调用它 —— 前端收到的是已经编码好的字节。
 */
import { buildAnswer } from './intents.js'
import { toAguiFrames, toA2uiMessages } from '@/features/agent-ui/shared/encoder.js'

/**
 * 一条输入 → 一个完整回合（AG-UI 帧表 + A2UI 消息 + 语义答案）。
 * 页面只需要一个函数就能同时驱动两种演示。
 *
 * `options.answer` 可以传入**已经算好的**答案（上下文继承时由调用方先算好，
 * 再交给这里编码）；不给才自己算一遍。两种路径产出的协议字节完全一致。
 *
 * @param {string} input 用户输入
 * @param {object} [options] { threadId, runId, surfaceId, datasets, answer }
 * @returns {{answer: object, frames: Array, messages: Array}} 回合
 */
export function buildTurn(input, options = {}) {
  const answer = options.answer || buildAnswer(input, { datasets: options.datasets })
  return {
    answer,
    frames: toAguiFrames(answer, options),
    messages: toA2uiMessages(answer, options),
  }
}
