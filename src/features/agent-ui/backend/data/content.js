/**
 * mock/fixtures/content.js · 「只给内容」类响应样本（纯数据）
 * ===============================================================
 * 三种形态：
 *   ANSWER_SAMPLES  语义 answer（application/json）—— 后端只讲内容，不讲协议
 *   MARKDOWN_SAMPLE 纯文本（text/markdown）—— 模型直接吐字
 *   HTTP_ERRORS     错误响应体（4xx / 5xx）—— 前端要把状态码翻成人话
 *
 * 这些是「后端返回长什么样」的样本，不负责发送。发送在 server.js。
 */
import { analyzePair, buildAnswer } from '@/features/agent-ui/backend/agent/intents.js'
import { DATASETS, REVENUE_DATASET } from './datasets.js'

/**
 * 语义 answer 的预置问答对。
 * 之所以预置而不是每次都现算：样本要能被人逐字对照（文档、单测、给别人照抄），
 * 现算的东西读起来像黑盒。取不到时才回落到 `buildAnswer`，保证任意输入都有返答。
 *
 * 注意这里必须传 `DATASETS`：假后端也有「自己的数据库」，
 * 服务端拼答案时用的是本机数据层的那份数字，和前端页面取数走的是同一份。
 */
const SAMPLE_QUESTIONS = Object.freeze([
  '上月各渠道营收怎么样',
  '最近 7 天新增用户趋势',
  'AG-UI 和 A2UI 有什么区别',
  '把本周数据整理成周报',
  '怎么规划一次跨部门团建',
])

/** 预置答案：key 是用户那句话，value 是完整 answer 对象 */
export const ANSWER_SAMPLES = Object.freeze(
  Object.fromEntries(SAMPLE_QUESTIONS.map((q) => [q, buildAnswer(q, { datasets: DATASETS })])),
)

/** 默认答案（请求里的问题不在预置表里时用它，避免 mock 无话可说） */
export const ANSWER_DEFAULT = buildAnswer(SAMPLE_QUESTIONS[0], { datasets: DATASETS })

/**
 * 按问题取一份 answer 样本。
 * @param {string} input 用户输入
 * @returns {object} answer 对象
 */
export function pickAnswerSample(input) {
  const key = String(input || '').trim()
  if (ANSWER_SAMPLES[key]) return ANSWER_SAMPLES[key]
  /* 没预置的句子现算一份：mock 的底线是「任何输入都有东西可渲染」 */
  return buildAnswer(key || SAMPLE_QUESTIONS[0], { datasets: DATASETS })
}

/**
 * 纯文本样本：模拟「模型直接吐 Markdown」的后端。
 * 故意保留标题 / 列表 / 引用块 / 分隔线，用来验证渲染器不把 Markdown 当 HTML。
 *
 * 文案里的合计 / 环比 / 占比由 REVENUE_DATASET 现场算，不另抄一份数字：
 * 早期这里写死过「41.2 万 / +3.5% / App·H5 分类」，和数据真源的四个渠道对不上，
 * 改一个数字要同步改四五处。现在改 datasets.js 一处，这段文案自己跟着变。
 */
const REVENUE_SUMMARY = analyzePair(REVENUE_DATASET)
const pctText = (n) => `${n > 0 ? '+' : ''}${n}%`

export const MARKDOWN_SAMPLE = `# ${REVENUE_DATASET.zh}月报

${REVENUE_DATASET.range}合计 **${REVENUE_SUMMARY.total.toFixed(1)} ${REVENUE_DATASET.unit}**，环比 ${pctText(REVENUE_SUMMARY.mom)}；${REVENUE_SUMMARY.top.name}是最大渠道，${REVENUE_SUMMARY.worst.name}回落最明显。

## 三个值得注意的点

1. **${REVENUE_SUMMARY.top.name}占比过半**：${REVENUE_SUMMARY.top.value.toFixed(1)} ${REVENUE_DATASET.unit}，占 ${Math.round(REVENUE_SUMMARY.top.share)}%。
2. **${REVENUE_SUMMARY.small.name}体量最小**：${REVENUE_SUMMARY.small.value.toFixed(1)} ${REVENUE_DATASET.unit}，基数低但还有增长空间。
3. **${REVENUE_SUMMARY.worst.name}需要关注**：环比 ${pctText(REVENUE_SUMMARY.worst.mom)}，是四个渠道里掉得最多的。

> 口径说明：营收 = 支付成功金额 − 退款金额，不含运费。

---

需要按渠道拆到周维度，或者拉一份同期对比，说一声就行。`

/** HTTP 错误响应体（body 就是真后端会吐的那段 JSON） */
export const HTTP_ERRORS = Object.freeze({
  400: { status: 400, body: { error: 'bad_request', message: 'messages 不能为空' } },
  401: { status: 401, body: { error: 'unauthorized', message: 'missing or expired token' } },
  403: { status: 403, body: { error: 'forbidden', message: '当前账号无权调用该 Agent' } },
  404: { status: 404, body: { error: 'not_found', message: 'agent endpoint not found' } },
  429: { status: 429, body: { error: 'rate_limited', message: 'too many requests, retry after 3s' } },
  500: { status: 500, body: { error: 'internal_error', message: 'upstream model timed out' } },
  502: { status: 502, body: { error: 'bad_gateway', message: 'gateway could not reach agent' } },
})
