/**
 * 后端学习注意点（未编号，不占用 FE/BE/SH 编号体系）：一份语义答案，三种下发形态
 * 现象：同一份「框架对比」数据，老形式下发给前端 {contentType:'table', payload}，
 *       AG-UI 下发事件帧表，A2UI 下发声明式组件消息 —— 三份字节都从这里生成。
 * 为什么：决定「回答是什么」的是后端；决定「按哪种协议讲」的也是后端。
 *       前端拿到哪份就按哪份的通用机器还原，不需要知道框架字段长什么样。
 * 判断标准：本文件只有数据与协议字节，没有 JSX、没有 React、没有路由；
 *       新增一款框架只改 FRAMEWORKS（唯一真源），三份产物同步变化。
 * 真项目等价物：一次 LLM 调用产出 answer，后端 gateway 按客户端能力编成不同 wire format。
 */

/**
 * backend/data/aiContent/frameworkProtocol.js · 框架对比的三种下发形态（对照实现）
 * ===============================================================
 * 用于直观对比「以前 AI Agent 形式」与「AG-UI / A2UI 协议驱动形式」：
 *   · legacy      —— 后端给 {contentType:'table', payload}，前端 switch 决定画什么卡片；
 *   · aguiFrames  —— 同一 answer 经 shared/encoder 编成事件帧表，前端通用归约 + 产物渲染；
 *   · a2uiMessages—— 同一数据编成声明式组件树，前端通用归约 + 白名单 surface 渲染。
 *
 * 三者的业务数据只来自 FRAMEWORKS 一处；本文件不写任何前端组件，也不引入前端目录。
 */
import { FRAMEWORKS } from './agentLabData.js'
import { toAguiFrames } from '@/features/agent-ui/shared/encoder.js'

/* ---------------------------------------------------------------- 唯一数据源派生 */

/** 协议版列定义：key 对数据字段，title 是展示文案，都是后端内容 */
const COLUMNS = Object.freeze([
  { key: 'name', title: '框架', width: 190 },
  { key: 'kind', title: '定位', width: 150 },
  { key: 'lang', title: '语言', width: 110 },
  { key: 'highlight', title: '核心亮点', width: 300 },
  { key: 'scene', title: '适用场景', width: 170 },
])

/** 统一取中文（老项目把双语字段塞进前端，这里在服务端就定好语种） */
const zh = (v) => (v && typeof v === 'object' ? v['zh-CN'] : v) || ''

/** 协议版行数据：英文 key + 后端定好的中文值 */
const ROWS = FRAMEWORKS.map((f) => ({
  key: f.id,
  name: f.name,
  kind: zh(f.kind),
  lang: f.lang,
  highlight: zh(f.highlight),
  scene: zh(f.scene),
}))

/* ---------------------------------------------------------------- 形态一：老形式 answer */

/** 老形式的 payload：中文字段名 → 值（前端 AnswerWidget switch 到 DataTable 卡片） */
const legacyPayload = FRAMEWORKS.map((f) => ({
  框架: f.name,
  定位: zh(f.kind),
  语言: f.lang,
  核心亮点: zh(f.highlight),
  适用场景: zh(f.scene),
}))

const LEGACY_ANSWER = Object.freeze({
  contentType: 'table',
  title: '主流 Agent 框架对比',
  payload: legacyPayload,
  recommend: ['讲讲 MCP 协议', 'RAG 是怎么工作的'],
})

/* ---------------------------------------------------------------- 形态二：AG-UI 事件帧 */

/** 一份与形态无关的语义答案：正文 + 表格产物 + 思考步骤 */
const SEMANTIC_ANSWER = Object.freeze({
  intent: { id: 'frameworks' },
  steps: ['识别框架对比意图', '检索 Agent 知识库', '组织结构化对比'],
  text: [`本次对比共 ${FRAMEWORKS.length} 款主流 Agent 框架，结论见下方表格。`],
  artifacts: [{
    id: 'framework-compare',
    kind: 'table',
    title: '主流 Agent 框架对比',
    columns: COLUMNS,
    rows: ROWS,
    filename: 'agent-frameworks.csv',
  }],
})

/** 服务端把语义答案编成事件帧（threadId / runId 由服务端分配，前端只保管） */
const AGUI_FRAMES = toAguiFrames(SEMANTIC_ANSWER, {
  threadId: 'thr_srv_fwcmp',
  runId: 'run_fwcmp_1',
})

/* ---------------------------------------------------------------- 形态三：A2UI 消息脚本 */

const lit = (s) => ({ literalString: String(s) })
const p = (path) => ({ path })
const kids = (...ids) => ({ explicitList: ids })
const SURFACE = 'surface_fw_compare'

/** 列 / 行写进 dataModelUpdate 的带类型键值（LLM 好生成，解析时按后缀还原） */
const columnsValue = COLUMNS.map((c) => ({
  valueMap: [
    { key: 'key', valueString: c.key },
    { key: 'title', valueString: c.title },
    { key: 'width', valueNumber: c.width },
  ],
}))
const rowsValue = ROWS.map((r) => ({
  valueMap: Object.keys(r).map((k) => ({ key: k, valueString: String(r[k]) })),
}))

/** 声明式组件树：一个标题 + 一个 DataTable，列/行全部走 {path} 绑定，不含数据本体 */
const A2UI_MESSAGES = Object.freeze([
  { note: '建 surface：一次对比一个界面单元', msg: { beginRendering: { surfaceId: SURFACE, root: 'root' } } },
  {
    note: '下发骨架：组件只声明「有一张表」，列与行由 dataModel 灌入',
    msg: {
      surfaceUpdate: {
        surfaceId: SURFACE,
        components: [
          { id: 'root', component: { Column: { children: kids('title', 'table'), gap: 10 } } },
          { id: 'title', component: { Text: { text: lit('主流 Agent 框架对比'), usageHint: 'h3' } } },
          {
            id: 'table',
            component: { DataTable: { columns: p('/fw/columns'), rows: p('/fw/rows'), height: 320, filename: lit('agent-frameworks.csv') } },
          },
        ],
      },
    },
  },
  {
    note: '灌数据：换一批框架只重发这条消息，组件树不用动',
    msg: {
      dataModelUpdate: {
        surfaceId: SURFACE,
        contents: [{ key: 'fw', valueMap: [
          { key: 'columns', valueList: columnsValue },
          { key: 'rows', valueList: rowsValue },
        ] }],
      },
    },
  },
])

/* ---------------------------------------------------------------- 汇总下发 */

/** 三形态 + 字节量统计，随 GET /api/catalog 下发；前端只按形态选通用机器还原 */
export const FRAMEWORK_PROTOCOL = Object.freeze({
  legacy: LEGACY_ANSWER,
  aguiFrames: AGUI_FRAMES,
  a2uiMessages: A2UI_MESSAGES,
  stats: Object.freeze({
    frameworks: FRAMEWORKS.length,
    aguiFrames: AGUI_FRAMES.length,
    a2uiMessages: A2UI_MESSAGES.length,
    a2uiComponents: A2UI_MESSAGES.reduce((n, m) => n + (m.msg.surfaceUpdate?.components?.length || 0), 0),
    legacyBytes: JSON.stringify(LEGACY_ANSWER).length,
    aguiBytes: JSON.stringify(AGUI_FRAMES).length,
    a2uiBytes: JSON.stringify(A2UI_MESSAGES).length,
  }),
})

export default FRAMEWORK_PROTOCOL
