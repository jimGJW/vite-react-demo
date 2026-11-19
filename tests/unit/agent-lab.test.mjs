/**
 * AI Agent 实验室数据模块不变量
 * - 知识点 id 唯一、分类合法、双语齐备且 en 无汉字
 * - 框架对比 / 提示词模板字段齐备
 * - answers 解析器命中各知识域且 payload 合法
 */
import { eq, length, ok } from './harness.mjs'
import { CATS, KNOWLEDGE, FRAMEWORKS, PROMPTS, STREAM_MATRIX, STREAM_CHANNELS, STREAM_TEXT } from '../../src/features/agent-ui/backend/data/aiContent/agentLabData.js'
import { ANSWER_RULES, ANSWER_STEPS } from '../../src/features/agent-ui/backend/data/aiContent/agentAnswerRules.js'
import { createCatalogAnswerResolver } from '../../src/features/agent-ui/frontend/client/catalogAnswer.js'
import { buildLabCaseRules, LAB_CASE_ENTRIES } from '../../src/features/agent-ui/backend/data/aiContent/labCaseRules.js'
import { ORDER_DRAFT_DATASET, REVENUE_DATASET, NEW_USERS_DATASET, REFUND_DATASET, RELEASE_DATASET, SCHEDULE_DATASET, RISK_DATASET } from '../../src/features/agent-ui/backend/data/datasets.js'

/* 规则表来自后端内容层，执行器是前端通用代码 —— 与页面运行时同一条链路 */
const agentAnswers = createCatalogAnswerResolver({ rules: ANSWER_RULES, steps: ANSWER_STEPS })

const HAS_CJK = /[一-鿿]/

/** 双语字段校验：zh-CN 非空、en 非空且无汉字 */
function okBilingual(field, label) {
  ok(field && typeof field['zh-CN'] === 'string' && field['zh-CN'].length > 0, `${label} 缺 zh-CN`)
  ok(typeof field.en === 'string' && field.en.length > 0, `${label} 缺 en`)
  ok(!HAS_CJK.test(field.en), `${label} 的 en 残留汉字`)
}

export default [
  ['知识点 id 唯一、分类合法', () => {
    ok(KNOWLEDGE.length >= 20, '知识点应不少于 20 个')
    const ids = KNOWLEDGE.map((k) => k.id)
    eq(new Set(ids).size, ids.length, '知识点 id 重复')
    for (const k of KNOWLEDGE) ok(CATS.includes(k.cat), `${k.id} 分类非法: ${k.cat}`)
  }],
  ['每类都有知识点，且四大类覆盖均衡', () => {
    for (const cat of CATS) {
      const n = KNOWLEDGE.filter((k) => k.cat === cat).length
      ok(n >= 3, `分类 ${cat} 知识点不足 3 个`)
    }
  }],
  ['知识点双语字段齐备（name/desc/points）', () => {
    for (const k of KNOWLEDGE) {
      okBilingual(k.name, `${k.id}.name`)
      okBilingual(k.desc, `${k.id}.desc`)
      ok(Array.isArray(k.points) && k.points.length >= 2, `${k.id} 要点不足 2 条`)
      k.points.forEach((p, i) => okBilingual(p, `${k.id}.points[${i}]`))
    }
  }],
  ['框架对比字段齐备且 en 无汉字', () => {
    ok(FRAMEWORKS.length >= 5, '框架对比应不少于 5 行')
    const ids = FRAMEWORKS.map((f) => f.id)
    eq(new Set(ids).size, ids.length, '框架 id 重复')
    for (const f of FRAMEWORKS) {
      ok(typeof f.name === 'string' && f.name.length > 0, `${f.id} 缺 name`)
      ok(typeof f.lang === 'string' && f.lang.length > 0, `${f.id} 缺 lang`)
      okBilingual(f.kind, `${f.id}.kind`)
      okBilingual(f.highlight, `${f.id}.highlight`)
      okBilingual(f.scene, `${f.id}.scene`)
    }
  }],
  ['提示词模板双语齐备且正文非空', () => {
    ok(PROMPTS.length >= 4, '提示词模板应不少于 4 套')
    for (const p of PROMPTS) {
      okBilingual(p.name, `${p.id}.name`)
      okBilingual(p.scene, `${p.id}.scene`)
      okBilingual(p.text, `${p.id}.text`)
      ok(p.text['zh-CN'].length >= 60, `${p.id} 正文过短`)
    }
  }],
  ['answers 解析器命中各知识域', () => {
    const table = agentAnswers('对比主流 Agent 框架')
    eq(table.contentType, 'table')
    ok(Array.isArray(table.payload) && table.payload.length === FRAMEWORKS.length, '框架对比卡片行数应等于 FRAMEWORKS')
    ok(Array.isArray(table.steps) && table.steps.length >= 2, '回答应带思考步骤流')
    ok(Array.isArray(table.recommend) && table.recommend.length >= 2, '回答应带推荐追问')

    for (const q of ['讲讲 MCP 协议', 'RAG 是怎么工作的', 'ReAct 循环', '写一个提示词模板', 'Function Calling 怎么用', 'AI Agent 是什么']) {
      const ans = agentAnswers(q)
      ok(ans && typeof ans.payload === 'string' && ans.payload.length > 40, `"${q}" 回答过短`)
      ok(!ans.contentType, `"${q}" 应为 Markdown 正文而非卡片`)
    }

    /* 未命中关键词也应兜底给出概览 */
    const fallback = agentAnswers('随便聊聊')
    ok(fallback.payload.includes('Agent'), '兜底回答应包含 Agent 概览')
  }],
  ['AGUI/A2UI 九类业务案例都能在实验室命中（不再落到知识速览）', () => {
    /* 每个业务案例至少一句问法要命中对应 answer，且都带 steps；过去「咖啡」只落兜底 */
    const cases = [
      ['营收怎么样', 'table'], ['新增趋势', 'echart'], ['来一杯咖啡', 'table'],
      ['退款数据', 'echart'], ['发布检查', 'table'], ['写一份周报', null],
      ['AG-UI 和 A2UI 区别', null], ['周末谁值班', 'table'], ['风控预警', 'table'],
    ]
    for (const [q, contentType] of cases) {
      const ans = agentAnswers(q)
      ok(ans && ans.payload != null, `"${q}" 没命中任何回答`)
      eq(ans.contentType ?? null, contentType, `"${q}" 卡片类型不符`)
      ok(Array.isArray(ans.steps) && ans.steps.length >= 2, `"${q}" 应带思考步骤`)
      ok(!!ans.source, `"${q}" 缺 source 标记（无法回溯真源）`)
    }
  }],
  ['业务案例快捷入口 question 都能命中对应案例（点击即得答案）', () => {
    ok(LAB_CASE_ENTRIES.length >= 8, '业务案例快捷入口不足 8 个')
    /* 入口 id ↔ 规则 source 的对应关系从规则表本身取，守卫不写死业务真源值 */
    const sourceById = Object.fromEntries(buildLabCaseRules().map((r) => [r.id, r.answer.source]))
    for (const e of LAB_CASE_ENTRIES) {
      const ans = agentAnswers(e.question)
      ok(ans && ans.payload != null, `入口「${e.question}」没命中任何回答`)
      eq(ans.source, sourceById[e.id], `入口「${e.question}」命中了错误的案例`)
    }
  }],
  ['业务案例 answer 全部从 datasets 真源派生（前端零第二份数字）', () => {
    const rules = buildLabCaseRules()
    eq(rules.length, 9, '应有 9 条业务案例规则')
    const byId = Object.fromEntries(rules.map((r) => [r.id, r]))
    /* 订单表格每个值回溯到 ORDER_DRAFT_DATASET */
    const cells = byId['case-order'].answer.payload.map((r) => r['内容']).join('|')
    const o = ORDER_DRAFT_DATASET
    for (const v of [o.id, `${o.size}${o.item}`, o.sweetness, o.cup, `¥${o.price}`, `${o.etaMinutes} 分钟`]) {
      ok(cells.includes(String(v)), `订单表格未取真源值 ${v}`)
    }
    /* 营收标题合计来自 REVENUE_DATASET；退款/发布/排班/风控标题含各自真源事实 */
    const total = REVENUE_DATASET.series[0].data.reduce((a, b) => a + b, 0)
    ok(byId['case-revenue'].answer.title.includes(String(total)), '营收合计未取真源')
    ok(byId['case-refund'].answer.title.includes(String(REFUND_DATASET.rate)), '退款率未取真源')
    ok(byId['case-release'].answer.title.includes(RELEASE_DATASET.build), '发布构建号未取真源')
    ok(byId['case-schedule'].answer.title.includes(String(SCHEDULE_DATASET.gapCount)), '排班缺口未取真源')
    ok(byId['case-risk'].answer.title.includes(String(RISK_DATASET.interceptRate)), '风控拦截率未取真源')
    /* echart payload 行数 = 数据集类别数（数据来自真源，不是硬编码序列） */
    eq(byId['case-trend'].answer.payload.length, NEW_USERS_DATASET.categories.length, '趋势点数应等于真源类别数')
    /* 每条规则都是可 JSON 序列化的纯值（不含函数）—— R4 下发前提 */
    ok(rules.every((r) => !Object.values(r.answer).some((v) => typeof v === 'function')), 'answer 含函数，无法下发')
    JSON.stringify(rules)
  }],
  ['业务案例规则不抢知识域问答 / 兜底，且都排在 overview 之前', () => {
    /* case-* 必须全部在 overview(.*) 之前，否则永远不会被命中 */
    const ids = ANSWER_RULES.map((r) => r.id)
    const lastCase = Math.max(...ids.map((id, i) => (id && id.startsWith('case-') ? i : -1)))
    const overviewIdx = ids.indexOf('overview')
    ok(lastCase >= 0 && overviewIdx >= 0 && lastCase < overviewIdx, '业务案例规则必须排在 overview(.*) 之前')
    /* 知识域问句不被业务案例抢走 */
    const table = agentAnswers('对比主流 Agent 框架')
    eq(table.contentType, 'table')
    eq(table.payload.length, FRAMEWORKS.length, '框架对比被业务案例抢走')
    for (const q of ['讲讲 MCP 协议', 'RAG 是怎么工作的', 'Function Calling 怎么用', '随便聊聊']) {
      const ans = agentAnswers(q)
      ok(typeof ans.payload === 'string', `"${q}" 被业务案例抢走`)
      ok(!ans.contentType, `"${q}" 不应变成业务案例卡片`)
    }
  }],
  ['对比实验室矩阵与通道数据齐备（行 × 三通道双语）', () => {
    ok(STREAM_TEXT['zh-CN'].length > 20 && !HAS_CJK.test(STREAM_TEXT.en), '演示文案双语不齐')
    eq(STREAM_CHANNELS.length, 3, '流式通道应为 3 条')
    for (const c of STREAM_CHANNELS) {
      okBilingual(c.name, `channel ${c.id}.name`)
      okBilingual(c.sub, `channel ${c.id}.sub`)
    }
    ok(STREAM_MATRIX.length >= 4, '特性矩阵应不少于 4 行')
    for (const row of STREAM_MATRIX) {
      okBilingual(row.feature, `matrix ${row.feature?.['zh-CN']}.feature`)
      for (const col of ['sse', 'fetch', 'ws']) okBilingual(row[col], `matrix[${col}] 单元格`)
    }
  }],
]
