/**
 * mock/fixtures/agui.js · AG-UI 事件流样本（纯数据）
 * ===============================================================
 * 这个文件只回答一个问题：**后端按 AG-UI 协议该发哪些事件？**
 * 不涉及延迟、分块、断流、响应头改写 —— 那些是 `mock/../profiles.js` 与 `server.js` 的事。
 *
 * 为什么样本从 `aguiWorkCases.js` 取而不是抄一份字面量：
 *   案例文件本来就是「真实工作场景的事件流」真源，抄第二份必然不同步。
 *   这里在**模块加载时算一次**，之后就是只读数组 —— 对使用方来说和写死的 JSON 没区别。
 *
 * 每个样本的结构：
 *   zh     中文名（端点选择器里显示）
 *   note   一句话说明这份样本在演示什么
 *   events 事件数组（不含本地播放用的 at 时间轴）
 */
import { AGUI_WORK_CASES, getAguiWorkCase } from '@/features/agent-ui/backend/data/workCases/aguiWorkCases.js'
import { getAguiScenario } from '@/features/agent-ui/backend/data/scenarios/aguiScenarios.js'

/**
 * 把案例帧表剥成纯事件数组。
 * @param {string} caseId 案例 id
 * @returns {Array<object>} 事件数组（取不到给空数组，让 mock 自己显式失败）
 */
function eventsOfCase(caseId) {
  const c = getAguiWorkCase(caseId)
  return c ? c.frames.map((f) => f.event) : []
}

/**
 * 把内置演示场景剥成纯事件数组。
 * @param {string} scenarioId 场景 id（order / plan / hitl / error / artifact）
 * @returns {Array<object>} 事件数组
 */
function eventsOfScenario(scenarioId) {
  const s = getAguiScenario(scenarioId)
  return s && Array.isArray(s.frames) ? s.frames.map((f) => f.event) : []
}

/** 普通事件流：最常被当成「一个 AG-UI 后端长什么样」的基准 */
export const SUPPORT_STREAM = Object.freeze({
  zh: '客服 · 签收未收到',
  note: '工具 ×2 + 状态快照 + 文本消息 + 状态补丁，一条完整的普通 run',
  events: eventsOfCase('case-support'),
})

/** 挂起型：发到人工确认就停，收尾帧声明 outcome=interrupt（AG-UI 1.0 口径） */
export const HITL_STREAM = Object.freeze({
  zh: '财务 · 差旅报销（人工确认）',
  note: '末帧是 RUN_FINISHED outcome=interrupt（挂起也是「关闭的 run」）+ CUSTOM hitl.interrupt 载荷 —— 等前端回传决策才续跑',
  events: eventsOfCase('case-expense'),
})

/** 并行工具：三条工具同时在飞，验证按 id 归并不串台 */
export const INCIDENT_STREAM = Object.freeze({
  zh: '运维 · 支付成功率下跌',
  note: '三个工具并行下发，事件交错到达',
  events: eventsOfCase('case-incident'),
})

/** 失败重试：RUN_ERROR 之后重新起一次 run */
export const ERROR_STREAM = Object.freeze({
  zh: '错误重试',
  note: '先 RUN_ERROR，再由客户端重试成功 —— 错误不是终点',
  events: eventsOfScenario('error'),
})

/** 富内容：图表 / 表格 / 图片三种产物 */
export const ARTIFACT_STREAM = Object.freeze({
  zh: '周报 · 富内容产物',
  note: 'CUSTOM artifact.render 下发图表、表格、封面图',
  events: eventsOfScenario('artifact'),
})

/** 全部 AG-UI 样本，按 key 索引（端点目录按 key 引用） */
export const AGUI_FIXTURES = Object.freeze({
  support: SUPPORT_STREAM,
  hitl: HITL_STREAM,
  incident: INCIDENT_STREAM,
  error: ERROR_STREAM,
  artifact: ARTIFACT_STREAM,
})

/** 案例库里有几份样本（页面提示 / 文档表格用，避免再数一遍） */
export const AGUI_CASE_COUNT = AGUI_WORK_CASES.length
