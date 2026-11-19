/**
 * 【BE-04 · 后端学习注意点：三层路由，且只信自己的数据库】
 * 现象：runAgent() 依次查「实战案例 → 精准意图 → 基础应答」，
 *       命中层写进 layer 返回；datasets 直接取服务端 DATASETS，忽略入参。
 * 为什么：如果采信请求里带的 datasets，客户端就能伪造指标让 Agent 说出
 *       任意结论 —— 这不是显示问题，是数据完整性问题。
 * 判断标准：options.datasets 传什么都不影响输出；任意输入都有答案，
 *       不存在「没有匹配就返回空」的分支。
 * 真项目等价物：POST /api/agent/run 的 handler，内部才去查库 / 调 LLM / 走权限。
 * 关联守卫：agent-boundary.test.mjs「伪造 datasets 改不了答案」。
 */

/**
 * backend/agent/index.js · 后端 Agent 服务入口（唯一业务门面）
 * ===============================================================
 * 【真实产品里这是什么】
 * 就是 `POST /api/agent/run` 背后的 handler。前端把一句话 POST 过来，
 * 服务端按三层路由产出答案，再按协商好的 output 编码成协议字节。
 * 前端**不参与任何一步**：不知道关键词表、不知道业务数字、不知道文案模板。
 *
 * 流水线：
 *   request ──▶ ① 案例命中？──▶ 预录帧表 / 界面脚本（含 HITL 真挂起）
 *             └ ② 精准意图？──▶ intents.reply(datasets) 用业务数据算文案
 *               └ ③ 基础应答 ──▶ generalAnswer 任意输入都给贴题回答
 *                      │
 *                      ▼
 *              shared/encoder 编码 ──▶ AG-UI 事件流 / A2UI 消息 / answer JSON
 *
 * 【和前端的分界】
 * 本文件导出的东西只在 backend/ 内使用。前端要答案只能发请求，
 * 返回的是已经编码好的字节（真 Response，见 transport/fetch.js）。
 */
import { buildAnswer } from './intents.js'
import { buildTurn } from './turn.js'
import { isGeneralRequest } from './generalAnswer.js'
import { matchAguiCase, matchA2uiCase, buildAguiCaseTurn, buildA2uiCaseTurn, continueAguiCaseTurn, continueA2uiCase } from './workCaseChat.js'
import { ensureThread, nextRunId, nextSurfaceId } from './session.js'
import { DATASETS } from '../data/datasets.js'
import { traceLine } from '@/features/agent-ui/shared/trace.js'

/**
 * 跑一次 Agent 请求（服务端内部函数，不经过网络）。
 *
 * @param {string} input 用户输入
 * @param {object} [options]
 * @param {string} [options.scope='agui'] 'agui' | 'a2ui'，决定案例脚本与协议出口
 * @param {string} [options.threadId] 会话 id（不给就由服务端当场分配）
 * @param {string} [options.runId] 本轮 run id
 * @param {string} [options.surfaceId] A2UI surface id
 * @param {object} [options.datasets] 业务数据（默认取服务端自己的库，前端传什么都不算数）
 * @returns {{answer: object, frames: Array, messages: Array, caseId: string|null, layer: string, threadId: string}}
 *   完整回合；layer 标明命中了哪一层，threadId 是服务端确认过的权威会话 id
 */
export function runAgent(input, options = {}) {
  const text = String(input || '').trim()
  const scope = options.scope === 'a2ui' ? 'a2ui' : 'agui'
  /* 会话 id 由服务端确认：客户端带来的可能已过期，不认识就当场发一个新的 */
  const thread = ensureThread(options.threadId, { scope })
  /* runId（一次运行的身份）与 surfaceId（一个界面单元的身份）同样由服务端发：
     前端不再自己造，收到什么用什么。
     三个 id 的策略略有不同：
       threadId  —— 客户端带来的要**校验**（认不出就换新的，否则串到别人的会话）；
       surfaceId —— 客户端带来的要**沿用**（续跑必须回到同一个界面单元）；
       runId     —— 客户端一般留空，服务端直接分配（带来就用，便于幂等重试）。 */
  const ids = {
    threadId: thread.threadId,
    runId: options.runId || nextRunId(),
    surfaceId: options.surfaceId || nextSurfaceId(),
  }
  /* 服务端只信自己的数据库：前端伪造 datasets 也影响不了结果 */
  const datasets = DATASETS
  { const _t = traceLine('B', `⑤ [后端 Agent] runAgent() 开始，scope=${scope}（三层路由：案例 → 意图 → 基础应答）`); if (_t) console.log(..._t) }
  { const _t = traceLine('B', `   ⑤⓪ 会话确认：threadId=${ids.threadId}（${thread.created ? '客户端没带或已失效，服务端新开一段' : '复用客户端带来的会话'}）· runId=${ids.runId}`); if (_t) console.log(..._t) }

  /* ① 实战案例：命中岗位句子就播那份预录过程（/general 前缀可跳过） */
  if (!isGeneralRequest(text)) {
    const hit = scope === 'a2ui' ? matchA2uiCase(text) : matchAguiCase(text)
    if (hit) {
      { const _t = traceLine('B', `   ⑤-① 命中「实战案例」层（预录脚本直接下发，不现场算）：caseId=${hit.id}`); if (_t) console.log(..._t) }
      const built = scope === 'a2ui'
        ? buildA2uiCaseTurn(hit, { surfaceId: ids.surfaceId })
        : buildAguiCaseTurn(hit, { threadId: ids.threadId, runId: ids.runId })
      const result = {
        ...built, caseId: hit.id, layer: 'case', threadId: ids.threadId, runId: ids.runId, surfaceId: ids.surfaceId, scope,
      }
      /* 这就是后端这一步真实产出的数据（下面可展开看 answer + frames/messages） */
      { const _t = traceLine('B', '      ↳ 后端真实产出（实战案例层）：', result); if (_t) console.log(..._t) }
      return result
    }
  }

  /* ②③ 精准意图 / 基础应答：由 intents.buildAnswer 内部收口 */
  const answer = buildAnswer(text, { datasets })
  const built = buildTurn(text, { ...ids, datasets })
  const layer = answer.intent?.id === 'general' ? 'general' : 'intent'
  { const _t = traceLine('B', `   ⑤-②/③ 命中「${layer}」层（用服务端 datasets 算文案）：intent=${answer.intent?.id || '-'}`); if (_t) console.log(..._t) }
  const result = {
    ...built,
    answer,
    caseId: null,
    layer,
    threadId: ids.threadId,
    runId: ids.runId,
    surfaceId: ids.surfaceId,
    scope,
  }
  /* 这就是后端这一步真实产出的数据（下面可展开看 answer + frames/messages） */
  { const _t = traceLine('B', '      ↳ 后端真实产出（意图/基础应答层）：', result); if (_t) console.log(..._t) }
  return result
}

/**
 * HITL 决策落定后，取该案例的续跑剧本（服务端决定 approve / reject 各自发生什么）。
 * 真实产品里这是 `POST /api/agent/resume`：前端只把决策 id 传回来，
 * 是补一段事件还是换一批界面消息，全由服务端说了算。
 *
 * @param {string} caseId 案例 id
 * @param {'approve'|'reject'|string} decision 决策（A2UI 侧是 actionName）
 * @param {object} [options] { scope, threadId, runId, surfaceId, offset }
 * @returns {{frames: Array, messages: Array}} 续跑剧本
 */
export function resumeAgent(caseId, decision, options = {}) {
  const scope = options.scope === 'a2ui' ? 'a2ui' : 'agui'
  /* 续跑同样要过一遍会话确认：id 过期就换新的，并回传给前端 */
  const thread = ensureThread(options.threadId, { scope })
  /* 续跑是新的一轮运行 → runId 由服务端发；
     surfaceId 沿用前端回传的那个（必须是同一个界面单元，增量消息才对得上）。 */
  const runId = options.runId || nextRunId()
  const surfaceId = options.surfaceId || nextSurfaceId()
  { const _t = traceLine('B', `⑤b [后端 Agent] resumeAgent()：caseId=${caseId} decision=${decision}（服务端决定补发哪段剧本）· threadId=${thread.threadId} runId=${runId}`); if (_t) console.log(..._t) }
  if (scope === 'a2ui') {
    const messages = continueA2uiCase(caseId, decision, surfaceId) || []
    { const _t = traceLine('B', `   ⑤b↩ A2UI 增量界面消息 +${messages.length} 条（前端拼到该 turn，不重发结构）· surfaceId=${surfaceId}`); if (_t) console.log(..._t) }
    return { frames: [], messages, threadId: thread.threadId, runId, surfaceId, scope }
  }
  const frames = continueAguiCaseTurn(caseId, decision, {
    threadId: thread.threadId,
    runId,
    offset: options.offset || 0,
  }) || []
  { const _t = traceLine('B', `   ⑤b↩ AG-UI 增量事件 +${frames.length} 条`); if (_t) console.log(..._t) }
  return { frames, messages: [], threadId: thread.threadId, runId, surfaceId, scope }
}
