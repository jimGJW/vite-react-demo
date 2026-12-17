/**
 * agent-console-upgrade.test.mjs · AI Agent 控制台升级层的守卫
 * ===============================================================
 * 守住三块升级真源：
 *   1. aguiBridge：AG-UI 事件流映射能力（纯函数、无 Date.now、字段完整）。
 *      注：本地执行结果改为 AgentResultDetail 直接展示、不再渲染事件流；
 *      本层作为协议能力保留（远端对话面板可用），守卫不随 UI 增减而废弃。
 *   2. commandPalette：斜杠命令数据（点什么就能执行什么、筛选、命令模式判定）
 *   3. historyTools：历史筛选 / 导出 / 统计口径（与现有 useMemo 一致）
 */
import { eq, ok, deepEq } from './harness.mjs'
import { AGUI_EVENT } from '../../src/features/agent-ui/frontend/protocol/aguiEvents.js'
import { buildExecutionEvents, buildErrorEvents, failedActionIndexes } from '../../src/pages/Agent/lib/aguiBridge.js'
import { COMMANDS, filterCommands, isCommandMode, commandQuery } from '../../src/pages/Agent/lib/commandPalette.js'
import { filterHistory, exportHistoryJson, summarizeHistory, isAllSuccess, isAllFail } from '../../src/pages/Agent/lib/historyTools.js'
import { NLP_RULES, parseNaturalLanguage } from '../../src/pages/Agent/lib/nlp.js'
import {
  WORKFLOW_EXPORT_VERSION, MAX_WORKFLOWS, createWorkflow, describeWorkflow,
  exportWorkflows, findWorkflowByName, importWorkflows, normalizeName,
  normalizeScript, removeWorkflow, saveWorkflow, validateWorkflowInput, workflowActions,
} from '../../src/pages/Agent/lib/workflow.js'

const sampleActions = [
  { type: 'navigate', target: '/home' },
  { type: 'click', target: '登录', count: 1 },
]
const sampleResults = [
  { action: sampleActions[0], result: { ok: true, data: { navigated: '/home' } } },
  { action: sampleActions[1], result: { ok: false, error: '未找到「登录」' } },
]

export default [
  ['AG-UI 事件流：起止事件齐全、每个动作一对工具事件、顺序正确', () => {
    const events = buildExecutionEvents({
      task: '跳到首页，点击登录',
      actions: sampleActions,
      results: sampleResults,
      threadId: 'thr_test', runId: 'run_test', startedAt: 100, elapsedMs: 20,
    })
    eq(events[0].type, AGUI_EVENT.RUN_STARTED, '首事件必须是 RUN_STARTED')
    eq(events[events.length - 1].type, AGUI_EVENT.RUN_FINISHED, '末事件必须是 RUN_FINISHED')
    ok(events.some((e) => e.type === AGUI_EVENT.TEXT_MESSAGE_CONTENT && e.delta === '跳到首页，点击登录'), '用户指令必须进事件流')
    eq(events.filter((e) => e.type === AGUI_EVENT.TOOL_CALL_START).length, 2, '两个动作应有两条工具调用开始')
    eq(events.filter((e) => e.type === AGUI_EVENT.TOOL_CALL_RESULT).length, 2, '两个动作应有两条工具结果')
    eq(events.filter((e) => e.type === AGUI_EVENT.STEP_STARTED).length, 2, '两个动作应有两条步骤开始')
    const resultEvent = events.find((e) => e.type === AGUI_EVENT.TOOL_CALL_RESULT)
    ok(JSON.parse(resultEvent.content).ok === true, '工具结果内容应为真实 result')
    ok(events.every((e) => typeof e.at === 'number'), '每个事件都带时间戳偏移')
  }],

  ['AG-UI 事件流：纯函数可逐字断言（同输入同输出，无随机/无 Date.now）', () => {
    const input = { task: '刷新页面', actions: [{ type: 'reload' }], results: [{ result: { ok: true } }], runId: 'r1' }
    deepEq(buildExecutionEvents(input), buildExecutionEvents(input), '相同输入必须产出相同事件流')
    const err = buildErrorEvents({ message: '执行错误', runId: 'r2' })
    eq(err[1].type, AGUI_EVENT.RUN_ERROR, '失败执行应产出 RUN_ERROR')
    eq(err[1].message, '执行错误', '错误信息原样透传')
  }],

  ['失败动作索引：只挑失败项，供「仅重试失败」使用', () => {
    deepEq(failedActionIndexes(sampleActions, sampleResults), [1], '只有第二个动作失败')
    deepEq(failedActionIndexes([], []), [], '空输入返回空数组')
  }],

  ['斜杠命令：每条 prompt 都能被 NLP 解析成非 unknown 动作（点什么就能执行什么）', () => {
    ok(COMMANDS.length >= 8, '命令目录至少 8 条')
    const ids = new Set()
    for (const c of COMMANDS) {
      ok(!ids.has(c.id), `命令 id 重复：${c.id}`)
      ids.add(c.id)
      const action = parseNaturalLanguage(c.prompt)
      ok(action.type !== 'unknown', `命令「${c.title}」的 prompt 无法执行：${c.prompt}`)
      ok(NLP_RULES.some((r) => r.type === action.type), `命令「${c.title}」动作类型无对应规则`)
    }
  }],

  ['斜杠命令：筛选与命令模式判定', () => {
    ok(filterCommands('').length === COMMANDS.length, '空词返回全量')
    ok(filterCommands('滚动').length >= 2, '关键字命中多条滚动命令')
    eq(filterCommands('不存在的命令xyz').length, 0, '无命中返回空')
    ok(isCommandMode('/') && isCommandMode('/滚') && !isCommandMode('/滚 动') && !isCommandMode('分析'), '命令模式判定正确')
    eq(commandQuery('/滚动'), '滚动', '取出去掉斜杠的筛选词')
  }],

  ['历史筛选：按状态与关键字，口径与统计一致', () => {
    const items = [
      { task: '跳到首页', results: sampleResults, timestamp: '10:00:00' },
      { task: '分析页面', results: [{ result: { ok: true } }], timestamp: '10:01:00', fromVoice: true },
      { task: '坏指令', error: '执行错误', timestamp: '10:02:00' },
    ]
    ok(isAllSuccess(items[1]), '单动作成功应判为全成功')
    ok(!isAllSuccess(items[0]), '有失败不算全成功')
    ok(isAllFail({ results: [{ result: { ok: false } }] }), '全失败判定正确')
    eq(filterHistory(items, { status: 'success' }).length, 1, '成功筛选只有一条')
    eq(filterHistory(items, { status: 'error' }).length, 1, '错误筛选只有一条')
    eq(filterHistory(items, { status: 'all', query: '首页' }).length, 1, '关键字命中一条')
    eq(filterHistory(items, { status: 'fail' }).length, 0, '无全失败项')
  }],

  ['历史导出：JSON 结构稳定、字段可回溯、无编造', () => {
    const json = exportHistoryJson([{ task: '刷新页面', actions: [{ type: 'reload' }], results: [{ action: { type: 'reload' }, result: { ok: true } }] }])
    const data = JSON.parse(json)
    eq(data.version, 1, '导出版本号固定')
    eq(data.count, 1, '条数正确')
    eq(data.items[0].actions[0].ok, true, '动作成功标记来自真实结果')
    eq(data.items[0].task, '刷新页面', '任务文本原样导出')
  }],

  ['统计口径：与现有 useMemo 一致（总数/成功/失败/语音/成功率）', () => {
    const items = [
      { fromVoice: true, results: [{ result: { ok: true } }, { result: { ok: true } }] },
      { results: [{ result: { ok: false } }] },
    ]
    deepEq(summarizeHistory(items), {
      total: 2, totalActions: 3, successActions: 2, failActions: 1, voiceCount: 1, successRate: 67,
    }, '统计结果应与组件 useMemo 口径一致')
    eq(summarizeHistory([]).successRate, null, '空历史成功率为 null')
  }],

  ['指令宏：校验只接受可执行的真实指令（不编造能力）', () => {
    eq(normalizeName('  「签到流程」 '), '签到流程', '名称去空白与引号')
    eq(normalizeScript(' 跳到首页 \n 分析页面 '), '跳到首页\n分析页面', '脚本保留换行作步骤分隔')
    eq(workflowActions({ script: '跳到首页\n分析页面' }).length, 2, '换行多步仍能拆成两个动作')
    ok(validateWorkflowInput('签到', '跳到首页，分析页面').ok, '合法多步指令可保存')
    ok(!validateWorkflowInput('', '分析页面').ok, '空名称拒绝')
    ok(!validateWorkflowInput('坏宏', '无法理解的咕噜咕噜').ok, '全 unknown 指令拒绝')
    const wf = workflowActions({ script: '跳到首页，分析页面' })
    eq(wf.length, 2, '脚本拆成两个动作')
    deepEq(wf.map((a) => a.type), ['navigate', 'analyze'], '动作类型与手动执行同口径')
    ok(describeWorkflow({ script: '跳到首页，分析页面' }).includes('2 步'), '摘要带步数')
  }],

  ['指令宏：同名覆盖、按 id 删除、数量上限', () => {
    const make = (name, script, id) => createWorkflow({ name, script, id, createdAt: '10:00:00' })
    let list = saveWorkflow([], make('签到', '分析页面', 'w1'))
    list = saveWorkflow(list, make('报表', '跳到首页', 'w2'))
    eq(list.length, 2, '保存两个宏')
    eq(list[0].name, '报表', '新宏插到最前')
    list = saveWorkflow(list, make('签到', '向下滚动', 'w1'))
    eq(list.length, 2, '同名覆盖不新增')
    eq(findWorkflowByName(list, '签到').script, '向下滚动', '同名覆盖更新了脚本')
    eq(findWorkflowByName(list, '签到').id, 'w1', '同名覆盖保留原 id')
    list = removeWorkflow(list, 'w1')
    eq(list.length, 1, '按 id 删除成功')
    let many = []
    for (let i = 0; i < MAX_WORKFLOWS + 5; i++) many = saveWorkflow(many, make(`宏${i}`, '刷新页面', `w${i}`))
    eq(many.length, MAX_WORKFLOWS, '超出上限截断到 MAX_WORKFLOWS')
  }],

  ['指令宏：导出可回填，导入去脏去重且纯函数可逐字断言', () => {
    const a = createWorkflow({ name: '签到', script: '跳到首页，分析页面', id: 'w1', createdAt: '10:00:00' })
    const b = createWorkflow({ name: '报表', script: '向下滚动', id: 'w2', createdAt: '10:01:00' })
    const json = exportWorkflows([a, b])
    const parsed = JSON.parse(json)
    eq(parsed.version, WORKFLOW_EXPORT_VERSION, '导出版本号固定')
    eq(parsed.count, 2, '导出条数正确')
    deepEq(importWorkflows(json).map((w) => w.name), ['签到', '报表'], '导出后导入名称一致')
    deepEq(importWorkflows(json).map((w) => w.script), [a.script, b.script], '脚本原样回填')
    deepEq(importWorkflows('{坏JSON'), [], '坏 JSON 返回空数组')
    deepEq(importWorkflows(JSON.stringify({ items: [
      { name: '有效', script: '刷新页面' },
      { name: '有效', script: '分析页面' },
      { name: '', script: '刷新页面' },
      { name: '无效', script: '咕噜咕噜' },
    ] })).map((w) => w.name), ['有效'], '导入去空/去无效/同名去重')
    deepEq(importWorkflows(json), importWorkflows(json), '同输入同输出（纯函数）')
  }],
]
