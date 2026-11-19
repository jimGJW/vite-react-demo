/**
 * mock/fixtures/a2ui.js · A2UI 界面消息样本（纯数据）
 * ===============================================================
 * 只描述：**后端按 A2UI 协议该发哪几条消息？**
 * 传输（NDJSON 一行一条）与分块策略不在这里。
 *
 * 每条样本的 messages 是「消息数组」，元素就是线上 JSONL 的一行 ——
 * 直接 `JSON.stringify` 就能发给前端，中间不做任何加工。
 */
import { A2UI_WORK_CASES, getA2uiWorkCase } from '@/features/agent-ui/backend/data/workCases/a2uiWorkCases.js'
import { getA2uiScenario } from '@/features/agent-ui/backend/data/scenarios/a2uiScenarios.js'

/**
 * 把案例消息脚本剥成纯消息数组。
 * @param {string} caseId 案例 id
 * @returns {Array<object>} 消息数组
 */
function messagesOfCase(caseId) {
  const c = getA2uiWorkCase(caseId)
  return c && Array.isArray(c.messages) ? c.messages.map((m) => m.msg) : []
}

/**
 * 把内置演示场景剥成纯消息数组。
 * @param {string} scenarioId 场景 id
 * @returns {Array<object>} 消息数组
 */
function messagesOfScenario(scenarioId) {
  const s = getA2uiScenario(scenarioId)
  return s && Array.isArray(s.messages) ? s.messages.map((m) => m.msg) : []
}

/** 表单型：输入框 + 单选 + 复选 + 日期 + 提交按钮 */
export const EXPENSE_MESSAGES = Object.freeze({
  zh: '报销 · 差旅费用填报',
  note: 'v0.8 信封 + 表单控件 + 两条按钮动作，点提交后还能收到增量回复',
  messages: messagesOfCase('case-expense-form'),
})

/** 审批型：只读摘要 + 双决策按钮 */
export const APPROVAL_MESSAGES = Object.freeze({
  zh: '审批 · 采购申请',
  note: '只读摘要 + 通过与驳回两条动作，各自有独立回复',
  messages: messagesOfCase('case-approval'),
})

/** 看板型：template 重复 + Progress 绑定 + 状态色 */
export const OKR_MESSAGES = Object.freeze({
  zh: '管理 · 季度 OKR 看板',
  note: 'template 数组重复 + Progress 绑定 dataModel + tone 按行不同',
  messages: messagesOfCase('case-okr'),
})

/** 预警型：表格 + 标签 + 导出 */
export const STOCK_MESSAGES = Object.freeze({
  zh: '供应链 · 库存健康看板',
  note: 'DataView 图表⇄表格、预警标签、导出 CSV',
  messages: messagesOfCase('case-stock'),
})

/** 富内容：指标看板（内置演示） */
export const DASHBOARD_MESSAGES = Object.freeze({
  zh: '指标看板（内置演示）',
  note: '四个指标卡 + 趋势图，展示富内容能力',
  messages: messagesOfScenario('dashboard'),
})

/** 全部 A2UI 样本 */
export const A2UI_FIXTURES = Object.freeze({
  expense: EXPENSE_MESSAGES,
  approval: APPROVAL_MESSAGES,
  okr: OKR_MESSAGES,
  stock: STOCK_MESSAGES,
  dashboard: DASHBOARD_MESSAGES,
})

/** 案例库里有几份业务界面（提示文案用） */
export const A2UI_CASE_COUNT = A2UI_WORK_CASES.length
