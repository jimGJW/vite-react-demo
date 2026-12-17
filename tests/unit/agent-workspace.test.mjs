/**
 * AI 工作台单测（零依赖）
 * ===============================================================
 * 钉死四个企业场景（知识库 / 数据洞察 / 工作流 / 运行记录）的可验证部分：
 * 纯函数只做后端字段归一、不造业务数据；页面接线不漏路由 / 导航 / SSR。
 */
import fs from 'node:fs'
import path from 'node:path'
import { deepEq, eq, ok } from './harness.mjs'
import {
  groupKbDocuments, metricOptions, normalizeSeries, sparklinePoints,
  normalizeWorkflows, normalizeRunResult, normalizeToolCalls, buildKbQuestion,
} from '../../src/features/agent-ui/frontend/views/workspace/workspaceData.js'

const ROOT = path.resolve(import.meta.dirname, '../..')
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8')

export default [
  ['知识库归一：按后端 category 分组，标签与正文都来自真源', () => {
    const groups = groupKbDocuments([
      { id: 'kb-1', title: '年假申请制度', category: '人事制度', tags: ['年假', '考勤'], content: '每年 10 天', updated_at: '2026-09-12' },
      { id: 'kb-2', title: '报销流程', category: '财务制度', tags: ['报销'], content: '15 天内提交' },
      { id: 'kb-3', title: '病假规定', category: '人事制度', tags: [], content: '' },
      { title: '没有 id 不算文档' },
    ])
    eq(groups.length, 2, '只按真实分类分组')
    eq(groups[0].category, '人事制度', '分组名来自后端字段')
    eq(groups[0].count, 2, '计数来自数组长度')
    eq(groups[0].items[0].title, '年假申请制度', '标题原样透传')
    deepEq(groups[0].items[0].tags, ['年假', '考勤'], '标签原样透传')
    eq(groups[0].items[0].updatedAt, '2026-09-12', '日期字段重命名但不改值')
    eq(groups[0].items[1].updatedAt, '', '后端没给日期就留空，不编')
    deepEq(groupKbDocuments([]), [], '空目录不造文档')
    eq(buildKbQuestion(groups[0].items[0]), '年假的规定是什么？', '问句用首个标签作关键词')
    eq(buildKbQuestion({ title: '报销流程' }), '报销流程的规定是什么？', '没有标签时退回标题')
    eq(buildKbQuestion({}), '', '什么都没有就不造问句')
  }],

  ['指标选项：从 /api/data/metrics 派生，问句用后端下发的指标名', () => {
    /* hook 传的是响应里的 metrics 字典，不是整包响应 */
    const options = metricOptions({
      sales: { name: '销售额', unit: '万元' },
      orders: { name: '订单量', unit: '单' },
    })
    eq(options.length, 2, '选项数等于后端指标数')
    eq(options[0].name, '销售额', '中文名来自后端')
    eq(options[0].unit, '万元', '单位来自后端')
    eq(options[1].question, '订单量', '问句是指标名，交给后端识别')
    deepEq(metricOptions(), [], '空指标不硬编码兜底')
  }],

  ['趋势序列：只留合法点，等值序列不除零', () => {
    const series = normalizeSeries([
      { month: '2026-01', value: 120.5 },
      { month: '2026-02', value: 98.3 },
      { month: '', value: 1 },
      { month: '2026-03', value: 'NaN' },
    ])
    eq(series.length, 2, '过滤非法月份与非数值')
    eq(series[0].label, '2026-01', '月份作标签')
    eq(series[1].value, 98.3, '数值原样保留')
    const points = sparklinePoints(series.map((item) => item.value))
    eq(points.split(' ').length, 2, '点数与序列一致')
    const flat = sparklinePoints([5, 5, 5])
    eq(flat.split(' ').length, 3, '等值序列也画满三点')
    ok(!flat.includes('NaN'), '等值不产生 NaN 坐标')
    eq(sparklinePoints([]), '', '空序列不画图')
  }],

  ['工作流归一：定义、实例、执行步骤都取自后端', () => {
    const { flows, instances } = normalizeWorkflows({
      workflows: [{ id: 'wf-leave', name: '请假审批流程', status: 'active', nodes: [{ id: 'n1', name: '提交申请', type: 'start', handler: '申请人' }] }],
      instances: [{ id: 'ins-1', workflow_id: 'wf-leave', title: '张三的年假', current_node: '直属上级审批', status: 'running' }],
    })
    eq(flows.length, 1, '流程来自后端数组')
    eq(flows[0].nodes[0].handler, '申请人', '节点负责人原样透传')
    eq(instances[0].workflowId, 'wf-leave', '实例关联的工作流 id 重命名但不改值')
    eq(instances[0].currentNode, '直属上级审批', '当前节点来自后端')

    const result = normalizeRunResult({
      instance_id: 'ins-2', workflow_name: '请假审批流程', status: 'finished',
      steps: [{ order: 1, name: '提交申请', handler: '申请人', status: 'done' }],
      summary: '已执行完成',
    })
    eq(result.instanceId, 'ins-2', '实例 id 来自后端')
    eq(result.steps[0].status, 'done', '步骤状态来自后端')
    eq(result.summary, '已执行完成', '结论来自后端，前端不编')
  }],

  ['调用记录归一：工具名 / 状态 / 耗时都来自可观测接口', () => {
    const rows = normalizeToolCalls([
      { call_id: 'call-1', tool_name: 'query_metrics', thread_id: 'thr-1', status: 'success', latency_ms: 0, args_json: '{"a":1}', result_json: '"ok"', created_at: 1796800632.9 },
      { call_id: 'call-2', tool_id: 'kit_dns_lookup', status: 'error', error: 'timeout' },
    ])
    eq(rows.length, 2, '记录数来自后端')
    eq(rows[0].tool, 'query_metrics', '工具名来自 tool_name')
    eq(rows[1].tool, 'kit_dns_lookup', '没有 tool_name 时退回 tool_id')
    eq(rows[1].error, 'timeout', '错误原因原样透传')
    eq(rows[0].args, '{"a":1}', '参数 JSON 字符串原样保留')
    deepEq(normalizeToolCalls(), [], '空记录不造调用')
  }],

  ['接口契约：四个场景都打真后端，问数参数必须是 question', () => {
    const src = read('src/features/agent-ui/frontend/client/workspaceClient.js')
    for (const endpoint of ['/kb/documents', '/kb/search', '/data/metrics', '/data/query', '/workflows', '/observability/tools/list']) {
      ok(src.includes(endpoint), `缺少真后端接口 ${endpoint}`)
    }
    ok(src.includes('body: { question:'), '问数必须发 question，后端靠它识别指标')
    ok(src.includes("'/api/back-ai'") && src.includes("'/api'"), 'dev 代理与直连两个地址都要回退')
  }],

  ['页面接线：路由 / 导航 / SSR / 跨页问句投递都在', () => {
    const app = read('src/App.jsx')
    ok(app.includes('loadAiWorkspace'), '路由没加 lazy loader')
    ok(app.includes('<Route path="ai-workspace"'), '路由没挂 /ai-workspace')
    ok(app.includes('loadAiWorkspace,'), 'loader 没进预热列表')

    const layout = read('src/layouts/Layout.jsx')
    ok(layout.includes("{ key: '/ai-workspace'"), '侧栏没加入口')
    ok(layout.includes("label: 'AI 工作台'"), '导航文案要中文直给，不新增 i18n 键')

    const ssr = read('scripts/ssr-smoke.mjs')
    ok(ssr.includes('/src/pages/AiWorkspace/index.jsx'), 'SSR 冒烟没覆盖新页')

    const cases = read('src/pages/AguiCasesDemo/index.jsx')
    ok(cases.includes("get('ask')"), '对话页没消费跨页问句参数')
  }],

  ['菜单层级：工作台与 AG-UI 案例同层，版本筛选不会把它抹掉', () => {
    const layout = read('src/layouts/Layout.jsx')
    const agentLab = layout.slice(
      layout.indexOf("key: 'group-agentlab'"),
      layout.indexOf("key: 'group-agentscope'"),
    )
    ok(agentLab.includes("{ key: '/ai-workspace'"), '工作台应放在 AI Agent 实验场分组')
    ok(
      agentLab.indexOf("'/ai-workspace'") > agentLab.indexOf("'/ag-ui-cases'"),
      '工作台要挨着 AG-UI 案例入口，共用 ask 问句闭环',
    )
    /* 12/15 定稿：AI 文档只有一级 menu，逐份文档（含工作台手册）都在 /ai-guide 页内
       tab 索引，侧边栏不再铺任何 ?doc= 直达链接。 */
    const aiDocs = layout.slice(
      layout.indexOf("key: 'group-aidocs'"),
      layout.indexOf("key: 'group-ai'"),
    )
    /* 12/16 定稿：侧栏 6 个「分类级」menu 各带一个 ?doc= 深链（对页面一级分类 tabbar）；
       逐份文档/功能页不再铺，分类 menu 之外的 ?doc= 一律不进侧栏。 */
    eq((aiDocs.match(/\/ai-guide\?doc=/g) || []).length, 6, 'AI 文档分组应恰好 6 个分类级 ?doc= 深链')
    ok(!agentLab.includes('/ai-guide?doc='), '协议文档链接不该在实验场分组重复出现')
    const aiGroup = layout.slice(layout.indexOf("key: 'group-ai'"), layout.indexOf("key: 'group-agentlab'"))
    ok(!aiGroup.includes('/ai-workspace'), '工作台不该再放回 AI 助手对话组')
    const releases = read('src/components/Changelog/releases.js')
    ok(releases.includes("const UNDATED_ROUTES = []"), '工作台已正式排期，未排期兜底应清空')
    ok(releases.includes("route: '/ai-workspace'"), '版本筛选需要工作台正式登记在 r20')
  }],

  ['学习文档：文档中心注册 + 正文落地 + 页面入口互链', () => {
    const guide = read('src/features/agent-ui/backend/data/aiContent/aiGuide.js')
    ok(guide.includes("{ key: 'aiworkspace'"), '文档中心没注册工作台手册')
    ok(guide.includes('docs/AI-WORKSPACE.md'), '文档 path 必须对到真实文件')

    const doc = read('docs/AI-WORKSPACE.md')
    for (const endpoint of ['/kb/documents', '/kb/search', '/data/metrics', '/data/query', '/workflows', '/observability/tools/list']) {
      ok(doc.includes(endpoint), `学习手册缺 ${endpoint} 契约`)
    }
    ok(doc.includes('question'), '手册要讲清问数参数是 question')
    ok(doc.includes('UNDATED_ROUTES'), '手册要讲清菜单被版本筛选抹掉的原因')

    const page = read('src/pages/AiWorkspace/index.jsx')
    ok(page.includes('/ai-guide?doc=aiworkspace'), '页头没有学习文档入口')
    ok(page.includes('学习文档'), '页头按钮文案缺失')

    const sessionDoc = read('docs/AG-UI-A2UI-SESSION-CASE.md')
    ok(sessionDoc.includes('docs/AI-WORKSPACE.md'), 'SESSION-CASE 没链到新的学习手册')
  }],
]
