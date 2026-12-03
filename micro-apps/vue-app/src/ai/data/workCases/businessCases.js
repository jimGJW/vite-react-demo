/**
 * businessCases.js · 公司项目的两类真实 Agent 业务场景
 * ===============================================================
 * 这里不是协议教学脚本，而是「拿 AG-UI / A2UI 直接做业务」的样例：
 *   · 知识库：检索制度 → 核对版本 → 给带出处的结论；
 *   · 问数：识别口径 → 查数据集 → 给图表 / 表格与结论。
 *
 * 两个协议各做一份，所以共四套组合：AGUI×知识库、AGUI×问数、
 * A2UI×知识库、A2UI×问数。文案与数字都在服务端，前端只拿目录接口下发的
 * 脚本回放或提问，不内置关键词、话术与业务数字。
 *
 * 数据来源：问数的维度与两期数值取自 datasets.js 的 REVENUE_DATASET，
 * 和目录接口、精准意图、其它案例共用同一份口径，不在本文件另抄一份数字。
 */
import { REVENUE_DATASET } from './datasets.js'

/** 字面量字符串 */
const lit = (s) => ({ literalString: s })
/** 数据绑定 */
const p = (path) => ({ path })
/** children 显式列表 */
const kids = (...ids) => ({ explicitList: ids })

/**
 * AG-UI 帧表：首帧 RUN_STARTED、末帧 RUN_FINISHED，中间按固定节拍摊开。
 * @param {string} threadId 会话 id
 * @param {string} runId 本轮 id
 * @param {Array<object>} events 事件序列
 * @returns {Array<{at:number,event:object}>} 帧表
 */
const aguiTimeline = (threadId, runId, events) => {
  let at = 0
  const frames = [{ at, event: { type: 'RUN_STARTED', threadId, runId } }]
  for (const event of events) {
    at += 120
    frames.push({ at, event })
  }
  at += 120
  frames.push({ at, event: { type: 'RUN_FINISHED', threadId, runId } })
  return frames
}

const AGUI_KNOWLEDGE = {
  id: 'biz-agui-knowledge',
  zh: '知识库 · 制度问答',
  scene: 'knowledge',
  sceneLabel: '知识库 Agent',
  group: '公司通用',
  pain: '制度散落在手册 / 制度库 / 审批表里，问一句要翻三个地方，还容易拿到旧版本',
  capability: ['检索工具', '版本核对', '引用产物'],
  keywords: ['员工手册', '住宿额度', '例外审批', '制度出处', '查制度'],
  userText: '帮我查员工手册里的住宿额度和例外审批，给出制度出处。',
  endpoint: '/api/agent/knowledge-qa',
  threadId: 'thr_biz_agui_knowledge',
  frames: aguiTimeline('thr_biz_agui_knowledge', 'run_biz_agui_knowledge_01', [
    { type: 'STEP_STARTED', stepName: '检索制度库' },
    { type: 'TOOL_CALL_START', toolCallId: 'call_kb1', toolCallName: 'search_policy' },
    { type: 'TOOL_CALL_ARGS', toolCallId: 'call_kb1', delta: JSON.stringify({ query: '住宿额度 例外审批', topK: 3 }) },
    { type: 'TOOL_CALL_END', toolCallId: 'call_kb1' },
    {
      type: 'TOOL_CALL_RESULT', toolCallId: 'call_kb1',
      content: JSON.stringify({ hits: 3, docs: ['员工手册-2026', '差旅制度-2026', '审批权限表-v4'] }),
    },
    { type: 'STEP_FINISHED', stepName: '检索制度库' },
    { type: 'STEP_STARTED', stepName: '核对版本' },
    { type: 'TOOL_CALL_START', toolCallId: 'call_kb2', toolCallName: 'get_policy_version' },
    { type: 'TOOL_CALL_ARGS', toolCallId: 'call_kb2', delta: JSON.stringify({ docId: '员工手册-2026', section: '4.2' }) },
    { type: 'TOOL_CALL_END', toolCallId: 'call_kb2' },
    {
      type: 'TOOL_CALL_RESULT', toolCallId: 'call_kb2',
      content: JSON.stringify({ effective: '2026-01-01', version: 'v4', superseded: '员工手册-2024' }),
    },
    { type: 'STEP_FINISHED', stepName: '核对版本' },
    { type: 'TEXT_MESSAGE_START', messageId: 'msg_kb1', role: 'assistant' },
    {
      type: 'TEXT_MESSAGE_CONTENT', messageId: 'msg_kb1',
      delta: '制度口径：一线城市住宿上限 ¥900/晚，其他城市 ¥600/晚；超标需总监审批并附书面说明。出处：员工手册 2026 版 §4.2、差旅制度 §3.1、审批权限表 v4。',
    },
    { type: 'TEXT_MESSAGE_END', messageId: 'msg_kb1' },
    { type: 'STATE_DELTA', delta: [{ op: 'add', path: '/kb/hits', value: 3 }, { op: 'add', path: '/kb/version', value: 'v4' }] },
    {
      type: 'CUSTOM', name: 'artifact.render',
      value: {
        id: 'art-kb-cite', kind: 'markdown', title: '引用清单', maxHeight: 190,
        text: '| 出处 | 条款 | 版本 |\n| --- | --- | --- |\n| 员工手册 | §4.2 住宿额度 | 2026 / v4 |\n| 差旅制度 | §3.1 超标处理 | 2026 |\n| 审批权限表 | 例外审批 | v4 |\n\n> 已剔除 2024 版旧口径。',
      },
    },
    { type: 'CUSTOM', name: 'kb.answered', value: { confidence: 0.94, version: 'v4' } },
  ]),
}

const AGUI_QUERY = {
  id: 'biz-agui-query',
  zh: '问数 · 渠道对比',
  scene: 'query',
  sceneLabel: '问数 Agent',
  group: '公司通用',
  pain: '业务同学想看一眼环比也要排期，口径、图表、结论文案常常各写一份对不上',
  capability: ['口径识别', 'SQL 工具', '图表 + 表格产物'],
  keywords: ['按周聚合', '环比对比', '渠道数据', '问数图表', '上周对比'],
  userText: '把渠道数据按周聚合，给我环比对比图表。',
  endpoint: '/api/agent/ask-data',
  threadId: 'thr_biz_agui_query',
  frames: aguiTimeline('thr_biz_agui_query', 'run_biz_agui_query_01', [
    { type: 'STEP_STARTED', stepName: '识别口径' },
    { type: 'TOOL_CALL_START', toolCallId: 'call_q1', toolCallName: 'describe_metric' },
    { type: 'TOOL_CALL_ARGS', toolCallId: 'call_q1', delta: JSON.stringify({ metric: 'channel_revenue', range: REVENUE_DATASET.range }) },
    { type: 'TOOL_CALL_END', toolCallId: 'call_q1' },
    {
      type: 'TOOL_CALL_RESULT', toolCallId: 'call_q1',
      content: JSON.stringify({ groupBy: 'channel', exclude: ['refund', 'test_order'], tax: 'included' }),
    },
    { type: 'STEP_FINISHED', stepName: '识别口径' },
    { type: 'STEP_STARTED', stepName: '执行查询' },
    { type: 'TOOL_CALL_START', toolCallId: 'call_q2', toolCallName: 'run_sql' },
    { type: 'TOOL_CALL_ARGS', toolCallId: 'call_q2', delta: JSON.stringify({ groupBy: 'channel', compare: 'previous_week', limit: 20 }) },
    { type: 'TOOL_CALL_END', toolCallId: 'call_q2' },
    {
      type: 'TOOL_CALL_RESULT', toolCallId: 'call_q2',
      content: JSON.stringify({ rows: REVENUE_DATASET.categories.length, unit: REVENUE_DATASET.unit, cost: '0.3s' }),
    },
    { type: 'STEP_FINISHED', stepName: '执行查询' },
    { type: 'TEXT_MESSAGE_START', messageId: 'msg_q1', role: 'assistant' },
    {
      type: 'TEXT_MESSAGE_CONTENT', messageId: 'msg_q1',
      delta: `已按渠道聚合${REVENUE_DATASET.range}数据，共 ${REVENUE_DATASET.categories.length} 个渠道；图表与表格用的是同一份查询结果，可切视图后直接导出。口径：剔除退款与测试单，金额含税。`,
    },
    { type: 'TEXT_MESSAGE_END', messageId: 'msg_q1' },
    { type: 'STATE_DELTA', delta: [{ op: 'add', path: '/query/rows', value: REVENUE_DATASET.categories.length }, { op: 'add', path: '/query/unit', value: REVENUE_DATASET.unit }] },
    {
      type: 'CUSTOM', name: 'artifact.render',
      value: {
        id: 'art-query-chart', kind: 'chart', title: `渠道对比（${REVENUE_DATASET.unit}）`,
        chartType: 'bar', unit: REVENUE_DATASET.unit, views: ['chart', 'table'],
        filename: '渠道对比.csv', categories: REVENUE_DATASET.categories, series: REVENUE_DATASET.series,
      },
    },
    { type: 'CUSTOM', name: 'query.answered', value: { rows: REVENUE_DATASET.categories.length, source: 'revenue' } },
  ]),
}

const A2UI_KNOWLEDGE = {
  id: 'biz-a2ui-knowledge',
  zh: '知识库 · 制度卡片',
  scene: 'knowledge',
  sceneLabel: '知识库 Agent',
  group: '公司通用',
  pain: '制度问答不该只回一段文字：出处、版本、关键词要能一张卡看完，还能继续展开',
  capability: ['Markdown 原文', '引用列表', '展开动作'],
  keywords: ['员工手册', '住宿额度', '例外审批', '制度出处', '查制度'],
  userText: '帮我查员工手册里的住宿额度和例外审批，给出制度出处。',
  endpoint: '/api/agent/knowledge-card',
  messages: [
    { note: '建 surface：知识库答案一问一卡，换问题换 surfaceId', msg: { beginRendering: { surfaceId: 'kb', root: 'root' } } },
    {
      note: '骨架：标题 + 检索框 + 答案卡 + 引用列表 + 操作区，值全部绑定 dataModel',
      msg: {
        surfaceUpdate: {
          surfaceId: 'kb',
          components: [
            { id: 'root', component: { Column: { children: kids('headRow', 'queryCard', 'answerCard', 'sourceCard', 'actions'), gap: 10 } } },
            { id: 'headRow', component: { Row: { children: kids('title', 'sceneTag'), gap: 8, justify: 'between', align: 'center' } } },
            { id: 'title', component: { Text: { text: lit('制度问答 · 知识库'), usageHint: 'h2' } } },
            { id: 'sceneTag', component: { Tag: { text: lit('v4 · 已核对版本'), tone: 'success' } } },
            { id: 'queryCard', component: { Card: { child: 'queryField' } } },
            { id: 'queryField', component: { TextField: { label: lit('你的问题'), value: p('/query/text'), variant: 'longText' } } },
            { id: 'answerCard', component: { Card: { title: lit('结论'), child: 'answerMd' } } },
            { id: 'answerMd', component: { Markdown: { text: p('/kb/answer'), maxHeight: 230 } } },
            { id: 'sourceCard', component: { Card: { title: lit('引用出处'), child: 'sourceList' } } },
            { id: 'sourceList', component: { List: { children: { template: { dataBinding: '/kb/sources', componentId: 'sourceTag' } }, gap: 6 } } },
            { id: 'sourceTag', component: { Tag: { text: p('title'), tone: p('tone') } } },
            { id: 'actions', component: { Row: { children: kids('copyBtn', 'detailBtn'), gap: 8, justify: 'end' } } },
            { id: 'copyBtn', component: { Button: { label: lit('复制结论'), action: { name: 'copy_text', context: [{ key: 'text', value: p('/kb/answer') }] } } } },
            { id: 'detailBtn', component: { Button: { label: lit('展开条款'), variant: 'primary', action: { name: 'show_detail', context: [{ key: 'doc', value: lit('员工手册-2026') }] } } } },
          ],
        },
      },
    },
    {
      note: '灌数据：结论是 Markdown，引用是对象数组，模板按数组长度重复渲染',
      msg: {
        dataModelUpdate: {
          surfaceId: 'kb',
          contents: [
            { key: 'query', valueMap: [{ key: 'text', valueString: '员工手册里的住宿额度和例外审批是什么？' }] },
            {
              key: 'kb',
              valueMap: [
                {
                  key: 'answer',
                  valueString: '### 结论\n\n一线城市住宿上限 **¥900/晚**，其他城市 **¥600/晚**；超标需总监审批并附书面说明。\n\n> 当前版本：员工手册 2026 / v4，已替代 2024 版。',
                },
              ],
            },
            {
              key: 'sources',
              valueList: [
                { valueMap: [{ key: 'title', valueString: '员工手册 §4.2' }, { key: 'tone', valueString: 'info' }] },
                { valueMap: [{ key: 'title', valueString: '差旅制度 §3.1' }, { key: 'tone', valueString: 'success' }] },
                { valueMap: [{ key: 'title', valueString: '审批权限表 v4' }, { key: 'tone', valueString: 'warning' }] },
              ],
            },
          ],
        },
      },
    },
  ],
  replies: {
    show_detail: [
      {
        note: '展开动作：只补一条数据与一个新组件，原来的答案卡不动',
        msg: {
          dataModelUpdate: {
            surfaceId: 'kb',
            path: '/kb/detail',
            value: { text: '§4.2 原文：一线城市上限 ¥900/晚；其他城市 ¥600/晚。超标部分由总监在审批流中单独确认，需附业务事由。' },
          },
        },
      },
      {
        note: '把新组件挂到 root 尾部：id 稳定，已渲染内容不被重建',
        msg: {
          surfaceUpdate: {
            surfaceId: 'kb',
            components: [
              { id: 'detailMd', component: { Markdown: { text: p('/kb/detail/text'), maxHeight: 160 } } },
              { id: 'root', component: { Column: { children: kids('headRow', 'queryCard', 'answerCard', 'sourceCard', 'detailMd', 'actions'), gap: 10 } } },
            ],
          },
        },
      },
    ],
  },
}

const A2UI_QUERY = {
  id: 'biz-a2ui-query',
  zh: '问数 · 渠道看板',
  scene: 'query',
  sceneLabel: '问数 Agent',
  group: '公司通用',
  pain: '问数结果要能立刻换算口径、切图表和表格，不该让用户再去 BI 里重新搭一遍',
  capability: ['DataView 图表/表格', '筛选动作', '口径脚注'],
  keywords: ['按周聚合', '环比对比', '渠道数据', '问数图表', '上周对比'],
  userText: '把渠道数据按周聚合，给我环比对比图表。',
  endpoint: '/api/agent/ask-data-card',
  messages: [
    { note: '建 surface：问数看板一个 surface 装一页，和知识库卡互不干扰', msg: { beginRendering: { surfaceId: 'askdata', root: 'root' } } },
    {
      note: '骨架：筛选 + 主视图 + 口径脚注。DataView 只拿一份数据，图/表切换是客户端行为',
      msg: {
        surfaceUpdate: {
          surfaceId: 'askdata',
          components: [
            { id: 'root', component: { Column: { children: kids('headRow', 'filterCard', 'viewCard', 'summaryMd', 'actions'), gap: 10 } } },
            { id: 'headRow', component: { Row: { children: kids('title', 'sceneTag'), gap: 8, justify: 'between', align: 'center' } } },
            { id: 'title', component: { Text: { text: lit('问数看板 · 渠道对比'), usageHint: 'h2' } } },
            { id: 'sceneTag', component: { Tag: { text: p('/meta/range'), tone: 'info' } } },
            { id: 'filterCard', component: { Card: { child: 'granularity' } } },
            {
              id: 'granularity',
              component: {
                MultipleChoice: {
                  label: lit('聚合粒度'),
                  selections: p('/filter/granularity'),
                  options: [
                    { label: lit('按周'), value: lit('week') },
                    { label: lit('按渠道'), value: lit('channel') },
                  ],
                },
              },
            },
            { id: 'viewCard', component: { Card: { child: 'view' } } },
            {
              id: 'view',
              component: {
                DataView: {
                  views: ['chart', 'table'],
                  chartType: 'bar',
                  title: p('/report/title'),
                  categories: p('/report/categories'),
                  series: p('/report/series'),
                  unit: lit(REVENUE_DATASET.unit),
                  height: 240,
                  filename: lit('渠道对比.csv'),
                },
              },
            },
            { id: 'summaryMd', component: { Markdown: { text: p('/report/summary'), maxHeight: 160 } } },
            { id: 'actions', component: { Row: { children: kids('lastWeekBtn', 'copyBtn'), gap: 8, justify: 'end' } } },
            { id: 'lastWeekBtn', component: { Button: { label: lit('只看上周'), action: { name: 'last_week', context: [{ key: 'range', value: p('/meta/range') }] } } } },
            { id: 'copyBtn', component: { Button: { label: lit('复制结论'), action: { name: 'copy_text', context: [{ key: 'text', value: p('/report/summary') }] } } } },
          ],
        },
      },
    },
    {
      note: '写数据：categories + series 一份数据同时喂给图表和表格，结论文案也来自同一口径',
      msg: {
        dataModelUpdate: {
          surfaceId: 'askdata',
          contents: [
            { key: 'meta', valueMap: [{ key: 'range', valueString: REVENUE_DATASET.range }] },
            { key: 'filter', valueMap: [{ key: 'granularity', valueString: 'week' }] },
            {
              key: 'report',
              valueMap: [
                { key: 'title', valueString: `渠道对比（${REVENUE_DATASET.unit}）` },
                { key: 'categories', valueList: REVENUE_DATASET.categories.map((name) => ({ valueString: name })) },
                {
                  key: 'series',
                  valueList: REVENUE_DATASET.series.map((row) => ({
                    valueMap: [
                      { key: 'name', valueString: row.name },
                      { key: 'data', valueList: row.data.map((n) => ({ valueNumber: n })) },
                    ],
                  })),
                },
                {
                  key: 'summary',
                  valueString: `> 口径：剔除退款与测试单，金额含税；图表与表格同源，切换视图不重新取数。\n> 共 ${REVENUE_DATASET.categories.length} 个渠道，单位 ${REVENUE_DATASET.unit}。`,
                },
              ],
            },
          ],
        },
      },
    },
  ],
  replies: {
    last_week: [
      {
        note: '筛选动作：只替换 series 与标题，组件树一行不发 —— 声明式界面的增量优势',
        msg: {
          dataModelUpdate: {
            surfaceId: 'askdata',
            path: '/report',
            value: {
              title: `上周渠道对比（${REVENUE_DATASET.unit}）`,
              categories: REVENUE_DATASET.categories,
              series: [REVENUE_DATASET.series[1]],
              summary: '> 已切为上周视图；组件树未重发，只替换了数据与标题。',
            },
          },
        },
      },
    ],
  },
}

/** AG-UI 两套业务场景（知识库 / 问数） */
export const AGUI_BUSINESS_CASES = Object.freeze([AGUI_KNOWLEDGE, AGUI_QUERY])

/** A2UI 两套业务场景（知识库 / 问数） */
export const A2UI_BUSINESS_CASES = Object.freeze([A2UI_KNOWLEDGE, A2UI_QUERY])

/**
 * 按 id 取 AG-UI 业务场景。
 * @param {string} id 场景 id
 * @returns {object|undefined} 场景
 */
export function getAguiBusinessCase(id) {
  return AGUI_BUSINESS_CASES.find((c) => c.id === id)
}

/**
 * 按 id 取 A2UI 业务场景。
 * @param {string} id 场景 id
 * @returns {object|undefined} 场景
 */
export function getA2uiBusinessCase(id) {
  return A2UI_BUSINESS_CASES.find((c) => c.id === id)
}
