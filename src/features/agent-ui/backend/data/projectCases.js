/**
 * projectCases.js · 「项目功能列表 / 路由导览」案例（AGUI + A2UI 各一份）
 * ======================================================================
 * 用户问「这个项目有哪些功能？给我路由」时命中本案例：
 *   · AG-UI：用 artifact.render 下发分组清单，前端渲染成可点击链接；
 *   · A2UI ：用 List + template 绑定分组数据，每个功能项是 navigate 按钮。
 *
 * 为什么单独一类、不塞进 businessCases：
 * businessCases 的 count 与 scene 顺序被守卫钉死（知识库 / 问数），
 * 「项目导览」是元信息查询、不是业务域，单独成类既不碰计数铁律，
 * 也不让案例库的分类口径变脏。
 *
 * 路由数据唯一真源是 projectFeatures.js —— 本文件只把它摊成协议消息，
 * 不手写任何一条路由（页面增减时只改真源，两边案例自动跟上）。
 */
import { PROJECT_FEATURE_MODULES, PROJECT_FEATURE_COUNT } from './projectFeatures.js'

/** 字面量字符串 */
const lit = (s) => ({ literalString: s })
/** 数据绑定 */
const p = (path) => ({ path })
/** children 显式列表 */
const kids = (...ids) => ({ explicitList: ids })

/** 示例问句：两个协议共用，保证「同一句话两边都能问」 */
export const PROJECT_CASE_QUESTION = '这个项目有哪些功能？按模块给我路由。'

/** 关键词：只认「问功能 / 问路由 / 问模块」这几类明确信号，不抢通用示例 */
const PROJECT_KEYWORDS = [
  '功能列表', '有哪些功能', '功能清单', '项目功能', '给我路由',
  '项目路由', '有哪些页面', '模块清单',
]

/** AG-UI 帧表：首帧 RUN_STARTED、末帧 RUN_FINISHED，节拍固定 120ms */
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

/** AG-UI 案例 */
export const AGUI_PROJECT_CASE = {
  id: 'proj-agui-features',
  zh: '项目导览 · 功能与路由',
  scene: 'project',
  sceneLabel: '项目导览',
  group: '项目元信息',
  pain: '想跳到某个功能页只能翻侧栏菜单，问一句「有哪些功能」却拿不到能点的路由',
  capability: ['工具取数', '分组产物', '路由跳转'],
  keywords: PROJECT_KEYWORDS,
  userText: PROJECT_CASE_QUESTION,
  endpoint: '/api/agent/project-features',
  threadId: 'thr_proj_agui_features',
  frames: aguiTimeline('thr_proj_agui_features', 'run_proj_agui_features_01', [
    { type: 'STEP_STARTED', stepName: '读取路由注册表' },
    { type: 'TOOL_CALL_START', toolCallId: 'call_proj1', toolCallName: 'list_project_routes' },
    { type: 'TOOL_CALL_ARGS', toolCallId: 'call_proj1', delta: JSON.stringify({ groupBy: 'module' }) },
    { type: 'TOOL_CALL_END', toolCallId: 'call_proj1' },
    {
      type: 'TOOL_CALL_RESULT', toolCallId: 'call_proj1',
      content: JSON.stringify({ modules: PROJECT_FEATURE_MODULES.length, routes: PROJECT_FEATURE_COUNT }),
    },
    { type: 'STEP_FINISHED', stepName: '读取路由注册表' },
    { type: 'TEXT_MESSAGE_START', messageId: 'msg_proj1', role: 'assistant' },
    {
      type: 'TEXT_MESSAGE_CONTENT', messageId: 'msg_proj1',
      delta: `这个项目共有 ${PROJECT_FEATURE_MODULES.length} 个功能模块、${PROJECT_FEATURE_COUNT} 个页面。下面按模块分组列出路由，点标题即可跳到对应页面。`,
    },
    { type: 'TEXT_MESSAGE_END', messageId: 'msg_proj1' },
    { type: 'STATE_DELTA', delta: [{ op: 'add', path: '/project/modules', value: PROJECT_FEATURE_MODULES.length }] },
    {
      type: 'CUSTOM', name: 'artifact.render',
      value: {
        id: 'art-project-features',
        kind: 'routes',
        title: '项目功能 · 按模块分组',
        modules: PROJECT_FEATURE_MODULES,
      },
    },
  ]),
}

/** A2UI 案例：List + template 绑定分组数据，每个功能项是 navigate 按钮 */
const a2uiComponents = [
  { id: 'root', component: { Column: { children: kids('headRow', 'summaryMd', 'moduleList'), gap: 10 } } },
  { id: 'headRow', component: { Row: { children: kids('title', 'countTag'), gap: 8, justify: 'between', align: 'center' } } },
  { id: 'title', component: { Text: { text: lit('项目功能 · 按模块分组'), usageHint: 'h2' } } },
  { id: 'countTag', component: { Tag: { text: p('/project/count'), tone: 'info' } } },
  {
    id: 'summaryMd',
    component: { Markdown: { text: p('/project/summary'), maxHeight: 90 } },
  },
  {
    id: 'moduleList',
    component: { List: { children: { template: { dataBinding: '/project/modules', componentId: 'moduleCard' } }, gap: 10 } },
  },
  {
    id: 'moduleCard',
    component: { Card: { title: p('name'), child: 'routeList' } },
  },
  {
    id: 'routeList',
    component: { List: { children: { template: { dataBinding: 'items', componentId: 'routeRow' } }, gap: 6 } },
  },
  {
    id: 'routeRow',
    component: { Row: { children: kids('routeBtn', 'routeDesc'), gap: 8, align: 'center', justify: 'between' } },
  },
  {
    id: 'routeBtn',
    component: {
      Button: {
        label: p('label'),
        /* 链接式：路由清单是「文档目录」不是「按钮墙」，不用蓝色实心铺满一屏 */
        variant: 'text',
        action: { name: 'navigate', context: [{ key: 'path', value: p('path') }, { key: 'label', value: p('label') }] },
      },
    },
  },
  { id: 'routeDesc', component: { Text: { text: p('desc'), usageHint: 'caption' } } },
]

const a2uiContents = [
  {
    key: 'project',
    valueMap: [
      { key: 'count', valueString: `${PROJECT_FEATURE_MODULES.length} 个模块 / ${PROJECT_FEATURE_COUNT} 个页面` },
      {
        key: 'summary',
        valueString: `> 点模块下的按钮直接跳转；路由清单只有这 ${PROJECT_FEATURE_COUNT} 条，都是项目里真实存在的页面。`,
      },
      {
        key: 'modules',
        valueList: PROJECT_FEATURE_MODULES.map((module) => ({
          valueMap: [
            { key: 'name', valueString: module.name },
            {
              key: 'items',
              valueList: module.items.map((item) => ({
                valueMap: [
                  { key: 'label', valueString: item.label },
                  { key: 'path', valueString: item.path },
                  { key: 'desc', valueString: item.desc },
                ],
              })),
            },
          ],
        })),
      },
    ],
  },
]

export const A2UI_PROJECT_CASE = {
  id: 'proj-a2ui-features',
  zh: '项目导览 · 功能与路由',
  scene: 'project',
  sceneLabel: '项目导览',
  group: '项目元信息',
  pain: '功能散在各处，问一句「有哪些页面」要有能点开的清单，而不是一段读不完的文字',
  capability: ['List 模板', '分组卡片', '路由跳转'],
  keywords: PROJECT_KEYWORDS,
  userText: PROJECT_CASE_QUESTION,
  endpoint: '/api/agent/project-features',
  messages: [
    { note: '建 surface：导览页一个 surface，按模块分组的按钮列表点击即跳转', msg: { beginRendering: { surfaceId: 'projfeat', root: 'root' } } },
    { note: '骨架：模块 List 里嵌功能项 List，两层 template 都绑定同一份路由真源', msg: { surfaceUpdate: { surfaceId: 'projfeat', components: a2uiComponents } } },
    { note: '写数据：8 个模块 / 40+ 条路由一次下发，按钮上下文带 path', msg: { dataModelUpdate: { surfaceId: 'projfeat', contents: a2uiContents } } },
  ],
  replies: {},
}

/** 两个协议的项目导览案例（对象冻结，防止页面改写） */
export const AGUI_PROJECT_CASES = Object.freeze([AGUI_PROJECT_CASE])
export const A2UI_PROJECT_CASES = Object.freeze([A2UI_PROJECT_CASE])

/** 按 id 取导览案例（回放页用 ?case= 定位，与业务案例同一口径） */
export const getAguiProjectCase = (id) => AGUI_PROJECT_CASES.find((c) => c.id === id)
export const getA2uiProjectCase = (id) => A2UI_PROJECT_CASES.find((c) => c.id === id)
