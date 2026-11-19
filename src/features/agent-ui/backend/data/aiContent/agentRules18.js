/**
 * backend/data/aiContent/agentRules18.js · AG-UI / A2UI 通用规则清单（服务端内容，可被单测直接 import）
 * ===============================================================
 * 收录《A2UI-AGUI-PIPELINE.md》§七「硬规则清单」的全部 18 条通用规则：
 *   · shared  7 条 —— 两套协议共用的边界与流程约束（R4 / R5 / R6 / R6-1 / 纯归约 / 契约先行 / B2）
 *   · a2ui    6 条 —— A2UI 消息流水线专属（A1 / A2 / A5 / A7 / A8 / B3）
 *   · agui    5 条 —— AG-UI 事件流水线专属（G2 / G4 / G5 / G7 / G8）
 *
 * 每条规则带一个 entry（演示入口）：实验室页签 / 对比实验室页签 / 演示页 / 出处文档，
 * 由前端通用跳转器解析；规则文本本身始终留在服务端，前端只渲染。
 *
 * 多语化约定（与 agentLabData.js 一致）：文案字段是 { 'zh-CN': ..., en: ... }
 * 双语对象，页面用 pickText(field, lang) 取值。
 */

export const RULE_GROUPS = ['shared', 'a2ui', 'agui']

/** verifyKind 决定前端验证徽章的颜色与文案：静态扫 / 单测 / 真发请求 / 浏览器冒烟 / 流程约定 */
export const RULES18 = [
  /* ------------------------------------------------ 共用（7 条） */
  {
    id: 'R4',
    group: 'shared',
    hot: true,
    name: { 'zh-CN': '前端零业务', en: 'Zero Business in Frontend' },
    rule: {
      'zh-CN': '前端不新增任何意图判断、关键词、业务数字、回复模板；页面只做渲染与转发。',
      en: 'The frontend adds no intent matching, keywords, business numbers or reply templates; it only renders and forwards.',
    },
    verify: { 'zh-CN': '静态扫 5 类业务特征（关键词表 / 模板 / 业务函数 / 单位 / 数字）', en: 'Static scan of 5 business-pattern classes' },
    verifyKind: 'static',
    entry: { type: 'lab', key: 'protocol' },
  },
  {
    id: 'R5',
    group: 'shared',
    name: { 'zh-CN': '一轮一界面单元', en: 'One Surface / Run per Turn' },
    rule: {
      'zh-CN': '每次提问只建一个 surface / 一个 run，按轮次隔离，历史轮次不被当轮消息污染。',
      en: 'Each question creates exactly one surface / run, isolated per turn; history is never polluted by the current turn.',
    },
    verify: { 'zh-CN': '浏览器冒烟：切回历史界面看不到新数据', en: 'Browser smoke: history stays clean when switching back' },
    verifyKind: 'browser',
    entry: { type: 'page', key: 'a2ui' },
  },
  {
    id: 'R6',
    group: 'shared',
    hot: true,
    name: { 'zh-CN': '标识符只来自后端', en: 'Ids Come from the Server' },
    rule: {
      'zh-CN': 'threadId / runId / surfaceId 全部由后端下发：前端不写死、不自造；带来的 id 由服务端校验或换新。',
      en: 'threadId / runId / surfaceId are all server-issued: the frontend never hardcodes or invents them; client-sent ids are validated or replaced.',
    },
    verify: { 'zh-CN': '静态扫字面量与自造前缀（thr_* 仅限兜底占位）', en: 'Static scan of id literals and invented prefixes' },
    verifyKind: 'static',
    entry: { type: 'page', key: 'agui' },
  },
  {
    id: 'R6-1',
    group: 'shared',
    name: { 'zh-CN': '归属域前后端对齐', en: 'Scope Ownership Aligned' },
    rule: {
      'zh-CN': '本地存储键带 scope，服务端复用会话时校验 session.scope，agui 与 a2ui 的会话互不串。',
      en: 'Local storage keys carry the scope; the server validates session.scope on reuse so agui and a2ui sessions never mix.',
    },
    verify: { 'zh-CN': '单测：跨 scope 复用必须换新 threadId', en: 'Unit test: cross-scope reuse must mint a new threadId' },
    verifyKind: 'unit',
    entry: { type: 'page', key: 'a2ui' },
  },
  {
    id: 'PURE-REDUCER',
    group: 'shared',
    name: { 'zh-CN': '归约器是纯函数', en: 'Reducers Are Pure' },
    rule: {
      'zh-CN': '事件 / 消息归约器必须是纯函数：无 IO、无 Date.now、无模块级可变变量，零依赖单测可直接跑。',
      en: 'Event / message reducers must be pure: no IO, no Date.now, no module-level mutables; runnable in zero-dependency unit tests.',
    },
    verify: { 'zh-CN': '单测：node 直接 import 归约器跑全量用例', en: 'Unit test: reducers imported directly by node' },
    verifyKind: 'unit',
    entry: { type: 'demo', key: 'toolcall' },
  },
  {
    id: 'CONTRACT-FIRST',
    group: 'shared',
    name: { 'zh-CN': '契约先行', en: 'Contract First' },
    rule: {
      'zh-CN': '新增字段先在 shared/ 定契约，再改后端产出，最后改前端归约；顺序反了必然两边对不上。',
      en: 'Define the contract in shared/ first, then the backend output, then the frontend reducer — reversing the order guarantees a mismatch.',
    },
    verify: { 'zh-CN': '流程约定：改契约必同步注释、文档与守卫三处', en: 'Process rule: contract changes update code comments, docs and guards together' },
    verifyKind: 'process',
    entry: { type: 'doc' },
  },
  {
    id: 'B2',
    group: 'shared',
    hot: true,
    name: { 'zh-CN': '先用现有原语拼', en: 'Compose Primitives First' },
    rule: {
      'zh-CN': '动手改前端前先问一句：这能用现有原语拼出来吗？能就只改后端 JSON，前端不发版。',
      en: 'Before touching the frontend ask: can this be composed from existing primitives? If yes, ship backend JSON only — no frontend release.',
    },
    verify: { 'zh-CN': '发版判据：协议对照页签的三栏代码量对比', en: 'Release criterion: 3-column code comparison in Protocol tab' },
    verifyKind: 'process',
    entry: { type: 'lab', key: 'protocol' },
  },

  /* ------------------------------------------------ A2UI（6 条） */
  {
    id: 'A1',
    group: 'a2ui',
    name: { 'zh-CN': '消息固定时序', en: 'Fixed Message Order' },
    rule: {
      'zh-CN': '三种消息的固定时序：beginRendering（建界面）→ surfaceUpdate（骨架）→ dataModelUpdate（数据）。',
      en: 'Fixed order: beginRendering (surface) → surfaceUpdate (skeleton) → dataModelUpdate (data).',
    },
    verify: { 'zh-CN': '真发一次 POST，断言消息顺序与 surfaceId 重绑', en: 'One real POST asserting order and surfaceId rebinding' },
    verifyKind: 'live',
    entry: { type: 'page', key: 'a2ui' },
  },
  {
    id: 'A2',
    group: 'a2ui',
    name: { 'zh-CN': '结构与文案分离', en: 'Structure vs Copy' },
    rule: {
      'zh-CN': '结构消息（surfaceUpdate）不写业务文案，文案一律走 dataModelUpdate 的 {path} 绑定。',
      en: 'Structural messages carry no copy; all text goes through dataModelUpdate via {path} bindings.',
    },
    verify: { 'zh-CN': '守卫：骨架组件树里不允许出现文案字面量', en: 'Guard: no copy literals inside the component skeleton' },
    verifyKind: 'static',
    entry: { type: 'lab', key: 'protocol' },
  },
  {
    id: 'A5',
    group: 'a2ui',
    name: { 'zh-CN': '新组件三处同步', en: 'New Component, Three Places' },
    rule: {
      'zh-CN': '新增组件类型必须同时改组件白名单 + 前端映射表 + 后端骨架样例，三处缺一不可。',
      en: 'A new component type updates the whitelist, the frontend mapping and the backend skeleton sample — all three, no exceptions.',
    },
    verify: { 'zh-CN': '守卫：白名单 / 映射 / 骨架三份清单交叉比对', en: 'Guard: cross-check whitelist, mapping and skeleton lists' },
    verifyKind: 'static',
    entry: { type: 'page', key: 'a2ui' },
  },
  {
    id: 'A7',
    group: 'a2ui',
    name: { 'zh-CN': '表单必须写回', en: 'Forms Write Back' },
    rule: {
      'zh-CN': '表单控件改动必须写回 dataModel（覆盖表按轮次隔离），否则后端拿到的永远是旧值。',
      en: 'Every form edit must write back to the dataModel (overlay isolated per turn) or the server only ever sees stale values.',
    },
    verify: { 'zh-CN': '浏览器冒烟：输入后点提交，服务端读到新值', en: 'Browser smoke: submit after typing and the server reads the new value' },
    verifyKind: 'browser',
    entry: { type: 'page', key: 'a2ui' },
  },
  {
    id: 'A8',
    group: 'a2ui',
    name: { 'zh-CN': '动作只回传名字', en: 'Actions Return Names Only' },
    rule: {
      'zh-CN': '按钮动作只回传 name + 有限上下文（caseId / decision），不回传整棵组件树。',
      en: 'Button actions return only a name plus bounded context (caseId / decision) — never the whole component tree.',
    },
    verify: { 'zh-CN': '守卫：回传请求体里不允许出现 components 字段', en: 'Guard: no components field in action payloads' },
    verifyKind: 'static',
    entry: { type: 'page', key: 'a2ui' },
  },
  {
    id: 'B3',
    group: 'a2ui',
    name: { 'zh-CN': '原语三处同步', en: 'Primitive Triple Sync' },
    rule: {
      'zh-CN': '加新原语时 catalog 登记 / switch 渲染分支 / props 白名单三处同步，且必须过守卫。',
      en: 'Adding a primitive syncs catalog registration, the render switch and the props whitelist, and must pass the guards.',
    },
    verify: { 'zh-CN': '守卫：原语图谱逐项比对三处登记', en: 'Guard: primitive gallery compares all three registries' },
    verifyKind: 'static',
    entry: { type: 'page', key: 'a2ui' },
  },

  /* ------------------------------------------------ AG-UI（5 条） */
  {
    id: 'G2',
    group: 'agui',
    name: { 'zh-CN': '帧表只追加', en: 'Frames Append-Only' },
    rule: {
      'zh-CN': 'frames 只 append，不重排、不截断；回放游标永远向前。',
      en: 'Frames are append-only: no reordering, no truncation; the playback cursor only moves forward.',
    },
    verify: { 'zh-CN': '单测：乱序 / 重复帧下归约结果不变', en: 'Unit test: reducers stable under out-of-order frames' },
    verifyKind: 'unit',
    entry: { type: 'demo', key: 'stream' },
  },
  {
    id: 'G4',
    group: 'agui',
    name: { 'zh-CN': '按 id 归并', en: 'Merge by Id' },
    rule: {
      'zh-CN': '按 messageId / toolCallId 归并增量，不假设事件连续到达。',
      en: 'Merge deltas by messageId / toolCallId; never assume events arrive contiguously.',
    },
    verify: { 'zh-CN': '单测：交错 toolCall 增量归并出完整参数', en: 'Unit test: interleaved toolCall deltas merge into full args' },
    verifyKind: 'unit',
    entry: { type: 'demo', key: 'toolcall' },
  },
  {
    id: 'G5',
    group: 'agui',
    name: { 'zh-CN': '未知事件不抛错', en: 'Unknown Events Never Throw' },
    rule: {
      'zh-CN': '未知事件类型走 default 分支计数，不抛错、不白屏 —— 后端先行新增事件时前端不崩。',
      en: 'Unknown event types hit the default branch and are counted, never thrown — new backend events must not crash the page.',
    },
    verify: { 'zh-CN': '单测：伪造未知 type，归约器正常返回计数', en: 'Unit test: fabricated type returns a count instead of throwing' },
    verifyKind: 'unit',
    entry: { type: 'demo', key: 'erriso' },
  },
  {
    id: 'G7',
    group: 'agui',
    name: { 'zh-CN': 'CUSTOM 先定义', en: 'Define CUSTOM Names First' },
    rule: {
      'zh-CN': '新增 CUSTOM 事件必须先在文档定义名字（如 artifact.render），前后端共用同一个词汇表。',
      en: 'New CUSTOM events must be named in the docs first (e.g. artifact.render); both sides share one vocabulary.',
    },
    verify: { 'zh-CN': '流程约定：文档词汇表 → 后端产出 → 前端消费', en: 'Process rule: doc vocabulary → backend output → frontend consumption' },
    verifyKind: 'process',
    entry: { type: 'page', key: 'agui' },
  },
  {
    id: 'G8',
    group: 'agui',
    name: { 'zh-CN': '续跑带 offset', en: 'Resume with Offset' },
    rule: {
      'zh-CN': '续跑请求必须带 offset = 最后已播帧的 at，服务端从断点补帧，不重发已播内容。',
      en: 'Resume requests carry offset = the last played frame\'s at; the server appends from that point without replaying.',
    },
    verify: { 'zh-CN': '真发两次 POST：resume 返回帧的 at 全部大于 offset', en: 'Two real POSTs: every resumed frame\'s at exceeds the offset' },
    verifyKind: 'live',
    entry: { type: 'page', key: 'agui' },
  },
]

export default RULES18
