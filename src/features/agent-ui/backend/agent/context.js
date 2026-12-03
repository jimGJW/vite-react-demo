/**
 * backend/agent/context.js · 上下文继承（追问承接上一轮）
 * ===============================================================
 * 【真实产品里这是什么】
 * 真 Agent 服务会把历史消息（messages[]）一起发给模型，模型据此理解
 * 「那上个月呢」指的是上一轮那个指标。本仓库没有真模型，
 * 但「多轮要能接上下文」这件事本身必须演出来，否则演示页的每一轮
 * 都是孤立的，问答体验跟真实产品完全对不上。
 *
 * 【这里用什么方式演】
 * 一条最朴素、也最贴近真实效果的规则：**指代式追问 → 沿用上一轮的意图**。
 *   第 1 轮：上月各渠道营收怎么样？      → 命中「渠道营收」
 *   第 2 轮：那上个月呢？                → 命中不了任何意图 → 靠上下文接回「渠道营收」
 * 没有这一步，第二轮就会掉进「通用应答」，用户感觉是「它没听懂我」。
 *
 * 【为什么放在后端】
 * 「什么算追问」「该沿用哪个意图」是**业务判断**：
 * 放在前端等于让客户端决定路由，绕过后端校验，也没法在换模型时统一调整。
 * 前端只需要读后端下发的 `answer.context` 画一个提示条。
 *
 * 【三条边界】
 *   1. 案例层优先：命中实战案例的句子永远走案例，不做上下文继承；
 *   2. 直命中优先：本轮自己能命中某个意图，就用自己的，不继承；
 *   3. 只有「短句 + 指代标记」才判为追问 —— 长句一律当作新问题。
 */

/**
 * 指代 / 省略式提问的标记词（中文口语里的典型追问形态）。
 * 只收「明显在指代上一轮」的词，避免把普通问句误判成追问。
 */
const FOLLOW_UP_MARKERS = Object.freeze([
  '它', '这个', '那个', '这些', 'those', '刚才', '刚刚', '前面', '上次', '上面',
  '上个月', '上周', '上季度', '去年', '再', '继续', '还有', '换成', '改成',
  '再说', '展开', '详细', '同样', '一样', '那', '那么',
])

/**
 * 追问句的长度上限：超过这个长度基本是新问题（真产品里用 LLM 判断，
 * 这里用长度 + 标记两个信号近似，足够稳）。
 */
const FOLLOW_UP_MAX_LEN = 14

/**
 * 判断本轮输入是不是「指代式追问」。
 *
 * @param {string} input 本轮用户输入
 * @param {object} [options]
 * @param {Array<object>} [options.history] 之前的轮次历史（最新在后）
 * @param {string} [options.matchedIntentId] 本轮自己命中的意图（命中了就不继承）
 * @returns {{followUp: boolean, carryIntentId: string|null, prevQuestion: string}}
 *   followUp     是否判为追问
 *   carryIntentId 需要沿用的意图 id（没有则为 null）
 *   prevQuestion 上一轮用户问了什么（用于回显上下文提示）
 */
export function detectFollowUp(input, options = {}) {
  const text = String(input || '').trim()
  const history = Array.isArray(options.history) ? options.history : []
  const empty = { followUp: false, carryIntentId: null, prevQuestion: '' }
  if (!text) return empty
  /* 边界 1：本轮自己能命中意图 → 不继承，用自己的 */
  if (options.matchedIntentId && options.matchedIntentId !== 'general') return empty

  /* 找上一轮「有明确意图」的记录：只有那种轮次才谈得上承接 */
  let prev = null
  for (let i = history.length - 1; i >= 0; i -= 1) {
    const item = history[i]
    if (item?.intent && item.intent !== 'general') {
      prev = item
      break
    }
  }
  if (!prev) return empty

  /* 边界 3：长句一律当新问题 */
  if (text.length > FOLLOW_UP_MAX_LEN) return empty

  /* 必须带指代标记才算追问 */
  const lower = text.toLowerCase()
  const hit = FOLLOW_UP_MARKERS.some((m) => lower.includes(m.toLowerCase()))
  if (!hit) return empty

  return {
    followUp: true,
    carryIntentId: prev.intent,
    prevQuestion: String(prev.question || ''),
  }
}

/**
 * 给答案挂上上下文说明（前端据此画「承接上一轮」的提示条）。
 *
 * @param {object} answer 语义答案
 * @param {object} context detectFollowUp 的结果
 * @returns {object} 补上 context 字段的答案
 */
export function applyContext(answer, context) {
  if (!answer || !context?.followUp) return answer
  return {
    ...answer,
    context: {
      followUp: true,
      carryIntentId: context.carryIntentId,
      prevQuestion: context.prevQuestion,
    },
  }
}

/**
 * 上下文提示文案（后端资产：前端只渲染，不自己拼）。
 * @param {object} context detectFollowUp 的结果
 * @returns {string} 提示语
 */
export function contextHint(context) {
  if (!context?.followUp) return ''
  const prev = context.prevQuestion ? `「${context.prevQuestion}」` : '上一轮'
  return `承接${prev}继续回答`
}
