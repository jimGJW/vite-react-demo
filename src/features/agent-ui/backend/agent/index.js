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

import { buildAnswer, classifyIntent } from './intents.js'
import { buildTurn } from './turn.js'
import { toAgUiUsageEntries } from '@/features/agent-ui/shared/encoder.js'
import { normalizeComponentDef, isFlatComponent } from '@/features/agent-ui/shared/a2uiComponent.js'
import { isGeneralRequest } from './generalAnswer.js'
import { matchAguiCase, matchA2uiCase, buildAguiCaseTurn, buildA2uiCaseTurn, continueAguiCaseTurn, continueA2uiCase } from './workCaseChat.js'
import {
  ensureThread, nextRunId, nextSurfaceId, recordTurnContext, getTurnContext,
  appendTurn, getSession, persistSessions,
} from './session.js'
import { detectFollowUp, applyContext } from './context.js'
import { classifyAction, buildClosureA2ui, buildClosureAgui, buildFollowups, buildLockPatch, findRootComponent } from './closure.js'
import { DATASETS } from '../data/datasets.js'
import { matchFeatureDemo, buildFeatureDemoAnswer } from '../data/aiContent/featureDemo.js'
import { estimateUsage, varyUsage } from './tokenUsage.js'
import { traceLine } from '@/features/agent-ui/shared/trace.js'

/**
 * 安全地取一次意图判定（只用于「本轮自己命中了什么」的判断）。
 * @param {string} text 用户输入
 * @returns {string} 意图 id（未命中为 'general'）
 */
function classifyIntentSafe(text) {
  try {
    return classifyIntent(text).id
  } catch {
    return 'general'
  }
}

/**
 * 从 A2UI 消息里提取「这一轮生成了什么界面」的摘要。
 *
 * 【为什么要摘一层】
 * 回填历史时不需要把整棵组件树再渲染一遍 —— 那是实时对话才做的事。
 * 历史只需要一个「当时那块界面是什么」的说明：
 * 界面 id、标题、组件清单，够用户认出「哦，是那块报销表单」。
 *
 * 真项目里这对应 message 表里的 component 摘要字段。
 *
 * @param {Array<object>} messages A2UI 消息数组 [{ msg }]
 * @param {string} surfaceId 这一轮的界面 id
 * @returns {object|null} 界面摘要
 */
function summarizeSurface(messages, surfaceId) {
  if (!Array.isArray(messages) || !messages.length) return null
  const titles = []
  const components = new Set()
  for (const item of messages) {
    const msg = item?.msg || item || {}
    const payload = msg.payload || msg.data || msg
    const title = payload?.title || payload?.text || ''
    if (typeof title === 'string' && title.trim() && !titles.includes(title.trim())) {
      titles.push(title.trim())
    }
    const type = payload?.component || payload?.type || payload?.node?.type
    if (typeof type === 'string' && type) components.add(type)
  }
  if (!titles.length && !components.size) return null
  return {
    surfaceId: surfaceId || '',
    title: titles[0] || '',
    titles: titles.slice(0, 3),
    components: [...components].slice(0, 12),
  }
}

/**
 * 把一轮对话记进会话历史（并落盘）。
 *
 * 真项目里这一步是「写 message 表」；这里落到会话记录里，
 * 刷新页面后仍能在「历史会话」里回看当时问了什么、答了什么。
 *
 * 【为什么存完整正文而不只是摘要（11/25 补）】
 * 只存第一段摘要的话，切回一段历史会话时消息区几乎等于空的 ——
 * 「查看历史」看得到一行字，但看不出当时到底聊了什么。
 * 这里额外存正文分段、工具调用、产物与界面摘要，
 * 前端才能把历史**回填成和实时对话一样的气泡**。
 *
 * @param {string} threadId 会话 id
 * @param {string} question 用户问了什么
 * @param {object} answer 语义答案
 * @param {string} layer 命中层
 * @param {string|null} caseId 命中的案例 id
 * @param {string|null} intent 命中的意图 id
 * @param {object} [extra] { tool, artifacts, surface }
 * @returns {void}
 */
function recordHistory(threadId, question, answer, layer, caseId, intent, extra = {}) {
  const summary = Array.isArray(answer?.text) ? answer.text[0] : String(answer?.text || '')
  appendTurn(threadId, {
    question,
    answer: summary,
    /* 完整正文分段：回填气泡用 */
    answerText: Array.isArray(answer?.text) ? answer.text : [],
    layer,
    caseId,
    intent,
    /* 这一轮的技术痕迹：工具调用 / 产物 / 界面摘要 */
    tool: answer?.tool ? { name: answer.tool.name, result: answer.tool.result } : null,
    artifacts: Array.isArray(answer?.artifacts)
      ? answer.artifacts.map((a) => ({ kind: a.kind, id: a.id, title: a.title }))
      : [],
    surface: extra.surface || null,
  })
  persistSessions('agui')
  persistSessions('a2ui')
}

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

  /* 这一段对话的历史轮次（真产品里是把历史消息一起发给模型）：
     它决定「那上个月呢」这种追问能不能接回上一轮的意图。 */
  const session = getSession(ids.threadId)
  const history = Array.isArray(session?.history) ? session.history : []
  /* 先看本轮自己能命中什么，再决定要不要靠上下文继承 */
  const ownIntent = classifyIntentSafe(text)
  const context = detectFollowUp(text, { history, matchedIntentId: ownIntent })
  if (context.followUp) {
    { const _t = traceLine('B', `   ⑤⓫ 上下文继承：判定为指代式追问 → 沿用上一轮意图「${context.carryIntentId}」（上一轮问的是：${context.prevQuestion}）`); if (_t) console.log(..._t) }
  }

  /* ⓪ 功能演示层：版本迭代卡点选后发的是「演示：<功能标题>」专属问句，
     这里命中即产出该项能力卡（用量 / 引用 / 步骤 / 表单 / 视频 / 水印 /
     工具 / 表格对照 / 结构化要点）。放在案例层之前，避免被案例关键词抢走；
     answer.demo 随 output=turn 整体下发，前端两个案例页据此渲染能力卡。 */
  const featureDemo = matchFeatureDemo(text)
  if (featureDemo) {
    { const _t = traceLine('B', `   ⑤-⓪ 命中「功能演示」层：featureId=${featureDemo.featureId} kind=${featureDemo.kind}`); if (_t) console.log(..._t) }
    const demoAnswer = buildFeatureDemoAnswer(featureDemo)
    const demoBuilt = buildTurn(text, { ...ids, datasets, answer: demoAnswer })
    /* token 演示：用量以 runId 为盐每轮波动（真机每轮生成长度都不同），
       随收尾帧下发，与 case-sql 同一条时间线口径；同轮重放数字稳定可测。 */
    const demoUsage = demoAnswer.demo?.usage
      ? varyUsage(demoAnswer.demo.usage, ids.runId)
      : null
    if (demoUsage) {
      demoAnswer.usage = demoUsage
      demoAnswer.demo = { ...demoAnswer.demo, usage: demoUsage }
    }
    const frames = demoUsage
      ? demoBuilt.frames.map((f) => (f.event?.type === 'RUN_FINISHED'
        ? { ...f, event: { ...f.event, usage: toAgUiUsageEntries(demoUsage) } }
        : f))
      : demoBuilt.frames
    const result = {
      ...demoBuilt, frames,
      answer: demoAnswer, caseId: null, featureId: featureDemo.featureId,
      layer: 'feature-demo', threadId: ids.threadId, runId: ids.runId,
      surfaceId: ids.surfaceId, scope,
      followups: [],
    }
    recordTurnContext({
      surfaceId: ids.surfaceId, threadId: ids.threadId, caseId: null, layer: 'feature-demo', scope,
      answer: demoAnswer, messages: demoBuilt.messages || [], frames,
      rootComponent: findRootComponent(demoBuilt.messages),
    })
    recordHistory(ids.threadId, text, demoAnswer, 'feature-demo', null, demoAnswer.intent?.id, {
      surface: scope === 'a2ui' ? summarizeSurface(demoBuilt.messages, ids.surfaceId) : null,
    })
    { const _t = traceLine('B', '      ↳ 后端真实产出（功能演示层）：', result); if (_t) console.log(..._t) }
    return result
  }

  /* ① 实战案例：命中岗位句子就播那份预录过程（/general 前缀可跳过）
     项目导览例外：案例层只有预录文本、没有 routes artifact；真后端对这类问句
     走的是 intent 层（带可点击产物）。两端必须同层同结构，否则历史回填时
     仿后端没有链接、真后端有链接，用户看到的结果就不一致。 */
  const isProjectGuide = ownIntent === 'projectFeatures'
  if (!isGeneralRequest(text) && !isProjectGuide) {
    const hit = scope === 'a2ui' ? matchA2uiCase(text) : matchAguiCase(text)
    if (hit) {
      { const _t = traceLine('B', `   ⑤-① 命中「实战案例」层（预录脚本直接下发，不现场算）：caseId=${hit.id}`); if (_t) console.log(..._t) }
      const built = scope === 'a2ui'
        ? buildA2uiCaseTurn(hit, { surfaceId: ids.surfaceId })
        : buildAguiCaseTurn(hit, { threadId: ids.threadId, runId: ids.runId })
      const result = {
        ...built, caseId: hit.id, layer: 'case', threadId: ids.threadId, runId: ids.runId, surfaceId: ids.surfaceId, scope,
        followups: buildFollowups(built.answer, { layer: 'case' }),
      }
      /* 登记本轮上下文：交互闭环靠它回显「上一轮是什么、商品与价格多少」 */
      recordTurnContext({
        surfaceId: ids.surfaceId, threadId: ids.threadId, caseId: hit.id, layer: 'case', scope,
        answer: built.answer, messages: built.messages || [], frames: built.frames || [],
        rootComponent: findRootComponent(built.messages),
      })
      /* 记进会话历史：刷新后仍能回看这段对话 */
      recordHistory(ids.threadId, text, built.answer, 'case', hit.id, built.answer?.intent?.id, {
        surface: scope === 'a2ui' ? summarizeSurface(built.messages, ids.surfaceId) : null,
      })
      /* 这就是后端这一步真实产出的数据（下面可展开看 answer + frames/messages） */
      { const _t = traceLine('B', '      ↳ 后端真实产出（实战案例层）：', result); if (_t) console.log(..._t) }
      return result
    }
  }

  /* ②③ 精准意图 / 基础应答：由 intents.buildAnswer 内部收口 */
  const answer = applyContext(buildAnswer(text, { datasets, context }), context)
  const built = buildTurn(text, { ...ids, datasets, answer })
  const layer = answer.intent?.id === 'general' ? 'general' : 'intent'
  { const _t = traceLine('B', `   ⑤-②/③ 命中「${layer}」层（用服务端 datasets 算文案）：intent=${answer.intent?.id || '-'}`); if (_t) console.log(..._t) }
  /* 普通提问也带 token 用量：服务端按本轮真实输入 + 答复估算，以 runId 为盐
     每轮波动（同问句不会是个固定数），answer.usage 供回答对象消费，
     RUN_FINISHED.usage 供 AG-UI 时间线归约。只有走到完整收尾的轮次才补。 */
  const usage = estimateUsage(text, answer, ids.runId)
  answer.usage = usage
  const frames = built.frames.map((f) => (f.event?.type === 'RUN_FINISHED'
    ? { ...f, event: { ...f.event, usage: toAgUiUsageEntries(usage) } }
    : f))
  const result = {
    ...built,
    frames,
    answer,
    caseId: null,
    layer,
    threadId: ids.threadId,
    runId: ids.runId,
    surfaceId: ids.surfaceId,
    scope,
    followups: buildFollowups(answer, { layer }),
  }
  /* 意图 / 基础应答层同样登记：这两层以前完全没有闭环，现在也能回显与续跑 */
  recordTurnContext({
    surfaceId: ids.surfaceId, threadId: ids.threadId, caseId: null, layer, scope,
    answer, messages: built.messages || [], frames: built.frames || [],
    rootComponent: findRootComponent(built.messages),
  })
  /* 记进会话历史 */
  recordHistory(ids.threadId, text, answer, layer, null, answer.intent?.id, {
    surface: scope === 'a2ui' ? summarizeSurface(built.messages, ids.surfaceId) : null,
  })
  /* 这就是后端这一步真实产出的数据（下面可展开看 answer + frames/messages） */
  { const _t = traceLine('B', '      ↳ 后端真实产出（意图/基础应答层）：', result); if (_t) console.log(..._t) }
  return result
}

/**
 * 从续跑结果里提取一句人话摘要（历史记录用）。
 *
 * AG-UI 侧回执是事件流（TEXT_MESSAGE_CONTENT 带 delta）；
 * A2UI 侧回执是界面消息（dataModelUpdate / surfaceUpdate 里带文字）。
 * 两边形态不同，但历史只需要「用户做了什么、Agent 回了一句什么」。
 *
 * @param {Array<object>} frames AG-UI 事件帧
 * @param {Array<object>} messages A2UI 界面消息
 * @returns {string} 摘要（可能为空）
 */
/**
 * 递归收集一段 JSON 里的字符串值（用于把回执数据模型转成一句人话摘要）。
 * @param {any} value 数据
 * @param {number} [depth] 递归深度上限
 * @returns {string[]} 字符串列表
 */
function collectStrings(value, depth = 0) {
  if (depth > 4) return []
  if (typeof value === 'string') return value.trim() ? [value.trim()] : []
  if (Array.isArray(value)) return value.flatMap((v) => collectStrings(v, depth + 1))
  if (value && typeof value === 'object') {
    return Object.values(value).flatMap((v) => collectStrings(v, depth + 1))
  }
  return []
}

function summarizeResume(frames, messages) {
  const parts = []
  for (const frame of Array.isArray(frames) ? frames : []) {
    const ev = frame?.event || frame
    if (ev?.type === 'TEXT_MESSAGE_CONTENT' && ev.delta) parts.push(String(ev.delta))
  }
  for (const item of Array.isArray(messages) ? messages : []) {
    const msg = item?.msg || item || {}
    /* A2UI 1.0：回执把文字放在 updateDataModel.value 里（普通 JSON） */
    const value = msg?.updateDataModel?.value
    if (value && typeof value === 'object') {
      for (const text of collectStrings(value)) parts.push(text)
    }
    /* A2UI 0.8：回执把文字放在 dataModelUpdate.contents 里（key/valueMap/valueString） */
    const contents = msg?.dataModelUpdate?.contents
    if (Array.isArray(contents)) {
      for (const entry of contents) {
        const values = Array.isArray(entry?.valueMap) ? entry.valueMap : []
        for (const v of values) {
          const text = v?.valueString
          if (typeof text === 'string' && text.trim()) parts.push(text.trim())
        }
      }
    }
    /* 文本类消息直接取 text */
    const payload = msg.payload || msg.data || {}
    const text = payload?.text
    if (typeof text === 'string' && text.trim()) parts.push(text.trim())
  }
  return [...new Set(parts)].join('\n').slice(0, 600)
}

/**
 * HITL 决策落定后，取该案例的续跑剧本（服务端决定 approve / reject 各自发生什么）。
 * 真实产品里这是 `POST /api/agent/resume`：前端只把决策 id 传回来，
 * 是补一段事件还是换一批界面消息，全由服务端说了算。
 *
 * 【为什么续跑也要记进历史（11/25 补）】
 * 续跑是「用户做了一个动作 → Agent 给了回执」，是这轮对话的一部分。
 * 以前只记首轮，于是历史里看不到「点了确认执行之后发生了什么」——
 * 回看历史时那段凭空消失了。现在补记成一条带 `decision` 的轮次。
 *
 * @param {string} caseId 案例 id
 * @param {'approve'|'reject'|string} decision 决策（A2UI 侧是 actionName）
 * @param {object} [options] { scope, threadId, runId, surfaceId, offset }
 * @returns {{frames: Array, messages: Array}} 续跑剧本
 */
export function resumeAgent(caseId, decision, options = {}) {
  const result = resumeAgentInner(caseId, decision, options)
  /* 记进会话历史：这一轮的决策与回执也要能回看 */
  const summary = summarizeResume(result.frames, result.messages)
  appendTurn(result.threadId, {
    question: `【${decision || '动作'}】`,
    answer: summary,
    answerText: summary ? [summary] : [],
    layer: 'resume',
    caseId: caseId || null,
    intent: null,
    /* 决策名要留着：回看历史时能看出当时点了哪个按钮 */
    decision: decision || null,
    surface: options.scope === 'a2ui'
      ? summarizeSurface(result.messages, result.surfaceId)
      : null,
  })
  persistSessions('agui')
  persistSessions('a2ui')
  return result
}

/**
 * 续跑剧本的内部实现（真正的业务逻辑在 resumeAgent 里包一层，好统一记历史）。
 *
 * @param {string} caseId 案例 id
 * @param {'approve'|'reject'|string} decision 决策
 * @param {object} [options] { scope, threadId, runId, surfaceId, offset }
 * @returns {{frames: Array, messages: Array}} 续跑剧本
 */
function resumeAgentInner(caseId, decision, options = {}) {
  const scope = options.scope === 'a2ui' ? 'a2ui' : 'agui'
  /* 续跑同样要过一遍会话确认：id 过期就换新的，并回传给前端 */
  const thread = ensureThread(options.threadId, { scope })
  /* 续跑是新的一轮运行 → runId 由服务端发；
     surfaceId 沿用前端回传的那个（必须是同一个界面单元，增量消息才对得上）。 */
  const runId = options.runId || nextRunId()
  const surfaceId = options.surfaceId || nextSurfaceId()
  const context = options.context || {}
  /* 首轮上下文：闭环回执要靠它回显「用户填的杯型 / 商品 / 价格」，
     取不到就退回空对象，通用文案依然能拼出来（不会因为缺数据而卡死）。 */
  const turnCtx = getTurnContext(surfaceId) || {}
  const action = classifyAction(decision)
  { const _t = traceLine('B', `⑤b [后端 Agent] resumeAgent()：caseId=${caseId || '-'} decision=${decision} → 类别=${action} · threadId=${thread.threadId} runId=${runId}`); if (_t) console.log(..._t) }

  /* detail 动作：始终返回基于当前表单值的「原语数据视图」，不被案例脚本的固定文案覆盖。
     用户点「查看详情」期望看到的是自己刚填的杯型 / 甜度 / 金额，而不是案例里写死的订单号。 */
  if (scope === 'a2ui' && action === 'detail') {
    const messages = buildClosureA2ui({ kind: 'detail', context, turnCtx, surfaceId, actionName: decision })
    { const _t = traceLine('B', `   ⑤b↩detail A2UI 原语数据视图 +${messages.length} 条（不走案例预录）`); if (_t) console.log(..._t) }
    return { frames: [], messages, threadId: thread.threadId, runId, surfaceId, scope, source: 'detail', action }
  }

  /* ① 案例预录优先：命中的案例配了 replies / resume / reject 就照旧走，零回归 */
  if (scope === 'a2ui') {
    const recorded = continueA2uiCase(caseId, decision, surfaceId) || []
    if (recorded.length > 0) {
      /* 预录剧本同样要收口：终态动作后按钮置灰、表单只读（否则案例里的提交按钮还能再点） */
      const lock = buildLockPatch(turnCtx, action, decision)
      const out = lock.length
        ? [...recorded, { note: '终态锁定：按钮置灰并改成完成态文案，表单控件只读', msg: { updateComponents: { surfaceId, components: lock } } }]
        : recorded
      { const _t = traceLine('B', `   ⑤b↩① A2UI 案例预录增量 +${out.length} 条`); if (_t) console.log(..._t) }
      return { frames: [], messages: out, threadId: thread.threadId, runId, surfaceId, scope, source: 'case' }
    }
    /* ② 通用闭环兜底：意图层下单表单 / 没配回复的案例按钮，也能得到贴题回执 */
    const messages = buildClosureA2ui({ kind: action, context, turnCtx, surfaceId, actionName: decision })
    /* 回执卡挂上后更新登记：同一轮再点其它动作只发数据更新，不会重复挂卡。
       键名认两种：1.0 的 updateComponents 与历史遗留的 surfaceUpdate。 */
    const su = messages.find((m) => m.msg?.updateComponents || m.msg?.surfaceUpdate)
    const mountedRoot = (su?.msg?.updateComponents || su?.msg?.surfaceUpdate)?.components?.find((c) => c.id === 'root')
    if (mountedRoot) {
      recordTurnContext({
        ...turnCtx, surfaceId, threadId: thread.threadId, caseId, layer: turnCtx.layer || 'case', scope,
        answer: turnCtx.answer, messages: turnCtx.messages, frames: turnCtx.frames,
        /* 登记的是**归一化**后的 root（{ type, props, flat }）——
           closure 重挂时按同一形状写回，不会把 1.0 扁平组件当成 0.8 嵌套组件。 */
        rootComponent: { ...normalizeComponentDef(mountedRoot), flat: isFlatComponent(mountedRoot) },
      })
    }
    { const _t = traceLine('B', `   ⑤b↩② A2UI 通用闭环 +${messages.length} 条（动作类别=${action}）`); if (_t) console.log(..._t) }
    return { frames: [], messages, threadId: thread.threadId, runId, surfaceId, scope, source: 'closure', action }
  }

  const recorded = continueAguiCaseTurn(caseId, decision, {
    threadId: thread.threadId, runId, offset: options.offset || 0,
  }) || []
  if (recorded.length > 0) {
    { const _t = traceLine('B', `   ⑤b↩① AG-UI 案例预录增量 +${recorded.length} 条`); if (_t) console.log(..._t) }
    return { frames: recorded, messages: [], threadId: thread.threadId, runId, surfaceId, scope, source: 'case' }
  }
  /* ② AG-UI 通用闭环：把用户决策拼成一段完整的小事件流，接在该轮尾部 */
  const frames = buildClosureAgui({
    kind: action, context, turnCtx, threadId: thread.threadId, runId, offset: options.offset || 0,
  })
  { const _t = traceLine('B', `   ⑤b↩② AG-UI 通用闭环 +${frames.length} 帧（动作类别=${action}）`); if (_t) console.log(..._t) }
  return { frames, messages: [], threadId: thread.threadId, runId, surfaceId, scope, source: 'closure', action }
}
