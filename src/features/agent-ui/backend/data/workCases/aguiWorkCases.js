/**
 * aguiWorkCases.js · 十个「实际工作」AG-UI 案例（可载入运行控制台回放）
 * ===============================================================
 * aguiScenarios.js 讲的是**协议形状**（五种事件形态各一份，故意做小）；
 * 这份文件讲的是**实际工作**：客服、运维、财务、会议、取数、法务、研发、供应链，
 * 每个都按真实工单的样子写，包含真实会踩的坑（工具失败、超标、需要审批、口径不清）。
 *
 * 写这类脚本的三条经验（换真后端时同样适用）：
 *   1. **先工具后结论**：没有取数就说结论，接真机时必然被挑战；
 *   2. **一到两个可见动作**：状态补丁让界面跟着变，CUSTOM 让外部系统挂上钩；
 *   3. **该挂起就挂起**：涉及钱、对外发信、不可逆操作，一律 HITL，不许「假确认」。
 *
 * 帧表用 timeline() 生成，时间轴由事件类型自动推导（文本 48ms / 参数 60ms / 其它 96ms），
 * 保证单调递增 —— 手写 at 很容易写反，这是单测里钉死过的一条。
 *
 * 注意：文案是「Agent 的产出内容」，属于数据不属于界面文案，不做 i18n（与 aguiScenarios 一致）。
 *
 * 每个案例的字段契约（页面 / 案例库 / 单测都按这张表消费，加字段只加不改）：
 *   id         案例 id（页面场景选择器的 value，也是「已载入」高亮的判据，全局唯一）
 *   zh         案例名（展示用；属数据，不走 i18n —— 与 userText 同一处理原则）
 *   group      岗位分组（案例库的筛选维度，从数据派生筛选条，加岗位不用改组件）
 *   pain       真实痛点（案例卡第一行说明：为什么需要 Agent 而不是再加一个表单）
 *   capability 用到的协议能力（案例卡标签 + 文档表「用到的能力」列）
 *   keywords   对话触发词（workCaseChat.js 用它判断「这句话该不该走这个案例」；
 *              挑词原则：够具体、彼此不重叠，别放「数据 / 帮我」这类泛词，
 *              否则会把顶部的通用意图抢走 —— 单测里钉死了 5 个通用示例不得误命中）
 *   userText   用户那句话（控制台顶部的用户气泡；点案例卡即把它当成一次输入）
 *   endpoint   对应的后端路由（真机接入时直接换这个名字；纯前端演示不请求）
 *   threadId   会话 id（多轮复用同一个 threadId，runId 每轮递增 —— 三个 id 语义见文档 §11.5）
 *   frames     主帧表（RUN_STARTED → … → RUN_FINISHED；挂起型不补 RUN_FINISHED）
 *   resume     批准后继续的帧表（只在含 hitl.interrupt 的案例上出现）
 *   reject     拒绝后的帧表（同上；两条续跑流各自独立，互不影响）
 */

/* 新增两个运营案例的业务数字来自 data/datasets.js，与精准回答、
   GET /api/ops 的响应共用一份（见 BE-01）。 */
import { REFUND_DATASET, RELEASE_DATASET } from '../datasets.js'
import { AGUI_PROTOCOL_VERSION } from '@/features/agent-ui/shared/protocolVersions.js'

/** 把一条长句切成小片，模拟 LLM 的 token 流 */
function slice(text, size = 16) {
  const s = String(text)
  const out = []
  for (let i = 0; i < s.length; i += size) out.push(s.slice(i, i + size))
  return out
}

/**
 * 一条助手消息：TEXT_MESSAGE_START → CONTENT×n → TEXT_MESSAGE_END。
 * @param {string} messageId 消息 id
 * @param {string|string[]} paragraphs 段落（多段之间补空行）
 * @param {string} [role] 角色
 * @returns {Array<object>} 事件数组
 */
function say(messageId, paragraphs, role = 'assistant') {
  const out = [{ type: 'TEXT_MESSAGE_START', messageId, role }]
  const list = Array.isArray(paragraphs) ? paragraphs : [paragraphs]
  list.forEach((para, i) => {
    if (i > 0) out.push({ type: 'TEXT_MESSAGE_CONTENT', messageId, delta: '\n\n' })
    for (const delta of slice(para)) out.push({ type: 'TEXT_MESSAGE_CONTENT', messageId, delta })
  })
  out.push({ type: 'TEXT_MESSAGE_END', messageId })
  return out
}

/**
 * 一个步骤：STEP_STARTED → 内部事件 → STEP_FINISHED。
 * @param {string} name 步骤名（同名成对，归约器按名配对）
 * @param {...any} body 步骤内部事件（数组或单事件）
 * @returns {Array<object>} 事件数组
 */
function step(name, ...body) {
  return [
    { type: 'STEP_STARTED', stepName: name },
    ...body.flat(),
    { type: 'STEP_FINISHED', stepName: name },
  ]
}

/**
 * 一次工具调用：参数分两片下发（真后端就是这么发的，前端必须拼完再 parse）。
 * @param {string} toolCallId 调用 id
 * @param {string} toolCallName 工具名
 * @param {object} argsObj 参数对象
 * @param {object|string} result 结果（对象会被序列化）
 * @returns {Array<object>} 事件数组
 */
function tool(toolCallId, toolCallName, argsObj, result) {
  const text = JSON.stringify(argsObj || {})
  const cut = Math.ceil(text.length / 2)
  return [
    { type: 'TOOL_CALL_START', toolCallId, toolCallName },
    { type: 'TOOL_CALL_ARGS', toolCallId, delta: text.slice(0, cut) },
    { type: 'TOOL_CALL_ARGS', toolCallId, delta: text.slice(cut) },
    { type: 'TOOL_CALL_END', toolCallId },
    {
      type: 'TOOL_CALL_RESULT',
      toolCallId,
      content: typeof result === 'string' ? result : JSON.stringify(result),
    },
  ]
}

/**
 * 二期「token 用量带上会话时间线」：权威 usage 挂在轮对象上随 RUN_FINISHED 下发。
 * 这里只给取数案例配一份（它是 token 能力的映射案例）；其余案例没有收尾用量，
 * 前端归约器保持 null —— 短路轮 / 未配置轮不编数字。
 */
const SQL_USAGE = Object.freeze({ prompt: 118, completion: 172 })

/** 全量状态（首次下发） */
const snap = (snapshot) => ({ type: 'STATE_SNAPSHOT', snapshot })
/** 补丁（之后都走增量） */
const patch = (delta) => ({ type: 'STATE_DELTA', delta })
/** 自定义事件（扩展位） */
const custom = (name, value) => ({ type: 'CUSTOM', name, value })
/** 富内容产物：只发描述，渲染交给宿主 */
const art = (value) => custom('artifact.render', value)
/**
 * 人工确认挂起点。
 *
 * 【AG-UI 1.0 口径（本次升级的重点）】
 * 被挂起的 run 是**已关闭的 run** —— 官方原文：An interrupted run is a closed run。
 * 所以它必须以 RUN_FINISHED 收尾，且 outcome 声明为 interrupt：
 *   { type: 'interrupt', interrupts: [{ id, reason, message, metadata }] }
 * 早期实现「发完 CUSTOM 就不再发 RUN_FINISHED」是 0.x 时代的做法，
 * 1.0 明确不认 —— 没有收尾帧的流在对接方眼里是「流被掐断了」，
 * 而不是「Agent 在等一个批准」。
 *
 * 这里发两条，各司其职：
 *   ① CUSTOM hitl.interrupt —— 本项目的 UI 载荷（按钮文案等），官方没这概念
 *   ② RUN_FINISHED outcome=interrupt —— 官方收尾帧，声明「在等什么」
 * 前端以 ② 为挂起判据，① 只提供按钮文案。
 *
 * @param {object} value UI 载荷（prompt / approveLabel / rejectLabel …）
 * @returns {Array<object>} 两个事件（摊进帧表时会被展平）
 */
const hitl = (value) => [
  custom('hitl.interrupt', value),
  {
    type: 'RUN_FINISHED',
    outcome: {
      type: 'interrupt',
      interrupts: [{
        id: value.id || 'hitl_interrupt_1',
        reason: value.reason || 'approval_required',
        message: value.prompt || '',
        /* metadata 是官方的开放通道：本项目的按钮文案挂这里，
           这样「官方收尾帧」自身就是自洽的，不依赖那条 CUSTOM 才能读懂。 */
        metadata: { ...value },
      }],
    },
  },
]

/**
 * 把事件序列摊成帧表：RUN_STARTED 打头、RUN_FINISHED 收尾，时间轴按事件类型自动递增。
 * @param {string} threadId 会话 id
 * @param {string} runId 本轮 run id
 * @param {Array} items 事件（可嵌套数组）
 * @param {boolean} [close] 是否补**成功**收尾的 RUN_FINISHED。
 *   人工确认挂起的流传 false —— 它自带一条 outcome=interrupt 的 RUN_FINISHED
 *   （挂起也是「关闭」，1.0 口径），不能再补一条成功收尾，否则就成了「既成功又挂起」。
 * @returns {Array<{at: number, event: object}>} 帧表
 */
function timeline(threadId, runId, items, close = true) {
  let at = 0
  /* AG-UI 1.0：生产者声明自己说的协议版本 */
  const frames = [{ at, event: { type: 'RUN_STARTED', threadId, runId, protocolVersion: AGUI_PROTOCOL_VERSION } }]
  for (const event of items.flat(3)) {
    at += event.type === 'TEXT_MESSAGE_CONTENT' ? 48 : event.type === 'TOOL_CALL_ARGS' ? 60 : 96
    frames.push({ at, event })
  }
  if (close) {
    at += 96
    frames.push({ at, event: { type: 'RUN_FINISHED', threadId, runId, outcome: { type: 'success' } } })
  }
  return frames
}

/* ————————————————— 一、客服：签收未收到 ————————————————— */
const SUPPORT = {
  id: 'case-support',
  zh: '客服 · 签收未收到',
  group: '客服与运营',
  pain: '「显示已签收但没收到」占用客服三成工时，要同时翻工单、物流、聊天记录',
  capability: ['工具链 ×2', '状态补丁', '可复制回复文案'],
  keywords: ['签收', '没收到', '未收到', '物流', '快递', '前台代收', '工单'],
  userText: '客户说 A-2291 显示已签收但没收到，帮我处理一下。',
  endpoint: '/api/agent/support-triage',
  threadId: 'thr_case_support',
  frames: timeline('thr_case_support', 'run_case_support_01', [
    step('读取工单',
      tool('call_s1', 'get_ticket', { ticketId: 'TK-2291' },
        '{"ticketId":"TK-2291","channel":"app","customer":"王女士","orderId":"A-2291","level":"P2","slaLeftMinutes":42}')),
    step('查物流轨迹',
      tool('call_s2', 'track_parcel', { orderId: 'A-2291' },
        '{"carrier":"京东","state":"delivered","signedBy":"前台代收","site":"杭州西湖站","signedAt":"11-12 11:26"}')),
    snap({ ticket: { id: 'TK-2291', level: 'P2', slaLeft: 42 }, order: { id: 'A-2291', carrier: '京东' } }),
    step('给结论',
      say('msg_s1', [
        '物流显示 11:26 由「前台代收」签收，收件地址是写字楼 12 层 —— 这类单八成还在物业前台或快递柜里。',
        '我按「前台代收未取」拟了一条回复，并把工单挂到物流组跟进 24 小时；如果明天还没取到，自动升级为理赔流程。',
      ])),
    patch([
      { op: 'add', path: '/ticket/tag', value: 'front-desk-sign' },
      { op: 'replace', path: '/ticket/status', value: 'waiting_customer' },
    ]),
    art({
      kind: 'markdown', id: 'art-s1', title: '可直接发送的回复', maxHeight: 170,
      text: `您好，物流记录显示包裹于 11-12 11:26 由**前台代收**签收（杭州西湖站）。

请先到 12 层物业前台或楼下快递柜确认；若 24 小时内仍未找到，回复我一句，我们按丢件流程为您补发或退款。

> 已为您开启 24 小时跟进，无需重复咨询。`,
    }),
    custom('ticket.routed', { queue: '物流组', ttlHours: 24 }),
  ]),
}

/* ————————————————— 二、运维：告警排查 ————————————————— */
const INCIDENT = {
  id: 'case-incident',
  zh: '运维 · 支付成功率下跌',
  group: '研发与运维',
  pain: '告警来了要先翻监控、日志、发布记录三个系统，定位慢于止血',
  capability: ['并行工具 ×3', '时间序列图表产物', '结论归档'],
  keywords: ['成功率', '支付回调', '回调', '告警', '故障', '报错', '线上问题'],
  userText: '支付回调从 14:32 开始成功率掉到 91%，帮我定位原因。',
  endpoint: '/api/agent/incident-triage',
  threadId: 'thr_case_incident',
  frames: timeline('thr_case_incident', 'run_case_incident_01', [
    step('并行收集信号',
      tool('call_i1', 'query_metrics', { metric: 'pay_callback_success', range: '14:00-15:00' },
        '{"points":60,"before":0.998,"after":0.912,"dropAt":"14:32"}'),
      tool('call_i2', 'search_logs', { service: 'pay-gateway', level: 'error', topK: 3 },
        '{"hits":3,"top":"ReadTimeout: upstream notify 5000ms"}'),
      tool('call_i3', 'list_deploys', { service: 'pay-gateway', hours: 3 },
        '{"deploys":[{"id":"d-8821","at":"14:28","by":"li.wei","note":"回调超时 8s → 5s"}]}')),
    step('比对变更',
      say('msg_i1', ['三条线索指向同一处：14:28 有人把回调超时从 8s 改成了 5s，4 分钟后成功率开始掉，错误日志清一色 ReadTimeout。'])),
    patch([
      { op: 'add', path: '/incident/id', value: 'INC-1120-03' },
      { op: 'add', path: '/incident/rootCause', value: '回调超时从 8s 下调到 5s，通道方慢响应被截断' },
      { op: 'add', path: '/incident/severity', value: 'P1' },
    ]),
    art({
      kind: 'chart', id: 'art-i1', title: '回调成功率（%）', chartType: 'line', unit: '%',
      views: ['chart', 'table'], filename: '回调成功率.csv',
      categories: ['14:20', '14:28', '14:32', '14:36', '14:44', '14:52', '15:00'],
      series: [{ name: '成功率', data: [99.8, 99.7, 94.1, 91.2, 91.6, 92.3, 91.9] }],
    }),
    art({
      kind: 'markdown', id: 'art-i2', title: '处置建议（按优先级）',
      text: `1. **立即回滚** \`d-8821\` 的超时改动（5s → 8s），预计 3 分钟内恢复；
2. 灰度期间对超时 5~8s 的请求改为**异步对账补偿**，不要直接判失败；
3. 给回调成功率加一条「5 分钟低于 95%」的告警，比现在的 10 分钟窗口早 5 分钟发现。

> 影响面：14:32–14:44 约 1,870 笔回调，其中 156 笔需人工对账。`,
    }),
    custom('incident.escalated', { channel: '#pay-oncall', id: 'INC-1120-03' }),
  ]),
}

/* ————————————————— 三、财务：差旅报销（人工确认） ————————————————— */
const EXPENSE = {
  id: 'case-expense',
  zh: '财务 · 差旅报销审批',
  group: '财务与审批',
  pain: '报销要人逐张对票据、对制度，超标项还得回头找员工确认',
  capability: ['OCR 工具', '制度校验', 'HITL 挂起 + resume'],
  keywords: ['报销', '差旅', '超标', '票据', '发票', '提交报销'],
  userText: '把上周杭州出差的报销单提交一下。',
  endpoint: '/api/agent/expense-submit',
  threadId: 'thr_case_expense',
  frames: timeline('thr_case_expense', 'run_case_expense_01', [
    step('读取票据',
      tool('call_e1', 'ocr_receipt', { tripId: 'TRIP-1120' },
        '{"receipts":6,"total":2860,"city":"杭州","days":3,"noInvoice":0}')),
    step('校验制度',
      tool('call_e2', 'check_policy', { city: '杭州', total: 2860, days: 3 },
        '{"limitPerDay":900,"over":[{"item":"住宿 11-10","amount":1080,"limit":900},{"item":"打车 11-11","amount":120,"limit":100}],"overAmount":180}')),
    snap({ trip: { id: 'TRIP-1120', city: '杭州', days: 3 }, expense: { total: 2860, overAmount: 180 } }),
    step('提示超标',
      say('msg_e1', [
        '6 张票据合计 ¥2,860，其中两项超出杭州标准：住宿 11-10 超 ¥180、打车 11-11 超 ¥20，合计超标 ¥180。',
        '超标部分需要你确认是否自付；确认后我按「公司承担 ¥2,680 + 个人承担 ¥180」提交。',
      ])),
    /* 挂起点：先开步骤、再发 interrupt，不关步骤 —— 关了就成「假确认」了 */
    { type: 'STEP_STARTED', stepName: '等待人工确认' },
    hitl({
      prompt: '本次报销合计 ¥2,860，其中超标 ¥180 需个人承担，是否提交？',
      approveLabel: '确认并提交',
      rejectLabel: '退回修改',
    }),
  ], false),
  /* 批准：真正提交（真机上这一步才写库 / 走审批流） */
  resume: timeline('thr_case_expense', 'run_case_expense_02', [
    { type: 'STEP_FINISHED', stepName: '等待人工确认' },
    step('提交审批',
      tool('call_e2r', 'submit_expense', { tripId: 'TRIP-1120', company: 2680, self: 180 },
        '{"expenseId":"EXP-77120","status":"pending_manager","approver":"张敏"}')),
    patch([
      { op: 'add', path: '/expense/id', value: 'EXP-77120' },
      { op: 'add', path: '/expense/status', value: 'pending_manager' },
    ]),
    say('msg_e2', ['已提交，单号 EXP-77120，直属主管张敏审批，通常 1 个工作日内到账。']),
  ]),
  /* 驳回：什么都不写，只回报已撤回 */
  reject: timeline('thr_case_expense', 'run_case_expense_03', [
    { type: 'STEP_FINISHED', stepName: '等待人工确认' },
    patch([{ op: 'add', path: '/expense/status', value: 'draft' }]),
    say('msg_e3', ['已退回草稿，没有提交任何审批。超标项改完金额后重新发起即可。']),
  ]),
}

/* ————————————————— 四、会议：纪要转待办 ————————————————— */
const MEETING = {
  id: 'case-meeting',
  zh: '会议 · 纪要转待办',
  group: '客服与运营',
  pain: '会后整理纪要 40 分钟起，待办经常漏人漏时间',
  capability: ['转写工具', '结构化表格产物', '文档回写'],
  keywords: ['纪要', '录音', '会议记录', '转写', '待办'],
  userText: '把刚才产品周会的录音整理成纪要和待办。',
  endpoint: '/api/agent/meeting-digest',
  threadId: 'thr_case_meeting',
  frames: timeline('thr_case_meeting', 'run_case_meeting_01', [
    step('转写录音',
      tool('call_m1', 'transcribe', { meetingId: 'MT-1120', language: 'zh' },
        '{"minutes":42,"speakers":5,"topics":6,"chars":18420}')),
    step('提取待办',
      tool('call_m2', 'extract_actions', { meetingId: 'MT-1120', ownerRequired: true },
        '{"actions":5,"missingOwner":0}')),
    say('msg_m1', ['42 分钟、6 个议题、5 位发言人；5 条待办都识别到了负责人和截止日，其中 2 条是本周内到期。']),
    art({
      kind: 'table', id: 'art-m1', title: '待办清单（可导出）', filename: '产品周会待办.csv',
      columns: [
        { key: 'owner', title: '负责人', width: 90 },
        { key: 'task', title: '事项' },
        { key: 'due', title: '截止', width: 110 },
        { key: 'state', title: '状态', width: 90 },
      ],
      rows: [
        { key: '1', owner: '李维', task: '支付回调超时回滚并补对账脚本', due: '11-13', state: '进行中' },
        { key: '2', owner: '王琳', task: '新版下单页走查（安卓 + iOS 各 3 台）', due: '11-14', state: '未开始' },
        { key: '3', owner: '张敏', task: '把退款时效写进对外 FAQ', due: '11-18', state: '未开始' },
        { key: '4', owner: '陈昊', task: '会员券叠加规则给一版方案', due: '11-20', state: '未开始' },
        { key: '5', owner: '周洁', task: '整理双十一大促复盘数据', due: '11-21', state: '未开始' },
      ],
    }),
    art({
      kind: 'markdown', id: 'art-m2', title: '纪要要点', maxHeight: 170,
      text: `**结论一**：双十一大促 GMV 达成 112%，但退款率升到 3.2%，下次大促前必须压到 2.5% 以内。
**结论二**：新版下单页 11-15 灰度 10%，不再等全量设计稿。
**待确认**：会员券与店铺券能否叠加，需商务与财务 11-20 前给口径。`,
    }),
    patch([{ op: 'add', path: '/doc', value: { id: 'MT-1120', actions: 5 } }]),
    custom('doc.created', { docId: 'MT-1120', url: '/docs/meetings/MT-1120' }),
  ]),
}

/* ————————————————— 五、数据：自然语言取数 ————————————————— */
const SQLCASE = {
  id: 'case-sql',
  zh: '数据 · 自然语言取数',
  group: '数据与分析',
  pain: '业务提需求要排期，「取个数」平均等 1.5 天',
  capability: ['元数据工具', 'SQL 生成', '图表 + 表格双视图'],
  keywords: ['取数', 'sql', '各城市', '首单金额', '写个查询', '口径'],
  userText: '看下 10 月各城市新客首单金额，按城市取前 6。',
  endpoint: '/api/agent/nl2sql',
  threadId: 'thr_case_sql',
  /* 二期能力：token 权威用量随收尾帧上行（不是文案，是轮次元数据） */
  usage: SQL_USAGE,
  frames: timeline('thr_case_sql', 'run_case_sql_01', [
    step('读表结构',
      tool('call_q1', 'describe_table', { tables: ['orders', 'users', 'cities'] },
        '{"orders":["order_id","user_id","city_id","amount","paid_at"],"users":["user_id","is_new","created_at"]}')),
    step('生成并执行 SQL',
      tool('call_q2', 'run_sql', { sql: 'select c.name, round(avg(o.amount),1) avg_first from orders o join users u on o.user_id=u.user_id join cities c on o.city_id=c.id where u.is_new=1 and o.paid_at>=\'2026-10-01\' and o.paid_at<\'2026-11-01\' group by c.name order by avg_first desc limit 6', limit: 6 },
        '{"rows":6,"scannedMb":312,"cost":"0.4s"}')),
    say('msg_q1', ['口径：`users.is_new=1` 且 10 月内支付的首单，按城市求均值；已剔除退款单。杭州以 ¥268 居首，成都最低 ¥186。']),
    art({
      kind: 'chart', id: 'art-q1', title: '10 月新客首单金额（元）', chartType: 'bar', unit: '元',
      views: ['chart', 'table'], filename: '新客首单金额.csv',
      categories: ['杭州', '上海', '北京', '深圳', '武汉', '成都'],
      series: [{ name: '首单均值', data: [268, 254, 241, 232, 205, 186] }],
    }),
    art({
      kind: 'markdown', id: 'art-q2', title: '生成的 SQL（可复制到 BI）',
      text: '```sql\nselect c.name,\n       round(avg(o.amount), 1) as avg_first\nfrom orders o\njoin users u on o.user_id = u.user_id\njoin cities c on o.city_id = c.id\nwhere u.is_new = 1\n  and o.paid_at >= \'2026-10-01\'\n  and o.paid_at <  \'2026-11-01\'\ngroup by c.name\norder by avg_first desc\nlimit 6;\n```\n\n> 表结构读自 `orders / users / cities`；分页与行数上限由 `run_sql` 兜底（默认 500 行）。',
    }),
    patch([{ op: 'add', path: '/query', value: { intent: 'avg_first_order_by_city', rows: 6 } }]),
  ]),
}

/* ————————————————— 六、法务：合同条款风险 ————————————————— */
const CONTRACT = {
  id: 'case-contract',
  zh: '法务 · 合同条款审查',
  group: '财务与审批',
  pain: '采购合同几十页，业务方看不出「付款 60 天 + 单方解约」这类坑',
  capability: ['条款解析', '模板比对', 'HITL 对外发信'],
  keywords: ['合同', '条款', '付款条款', '法务', '违约', '甲方', '乙方'],
  userText: '帮我看下这份采购合同的付款条款有没有风险。',
  endpoint: '/api/agent/contract-review',
  threadId: 'thr_case_contract',
  frames: timeline('thr_case_contract', 'run_case_contract_01', [
    step('解析条款',
      tool('call_c1', 'parse_contract', { fileId: 'CT-2026-118' },
        '{"clauses":24,"pages":18,"payment":{"term":"net60","prepay":0},"terminate":"seller_only"}')),
    step('比对标准模板',
      tool('call_c2', 'diff_template', { template: 'purchase-v3', fileId: 'CT-2026-118' },
        '{"diff":3,"items":["付款账期 30→60 天","乙方单方解约权","违约金上限缺失"]}')),
    say('msg_c1', ['18 页、24 条，和标准模板比有 3 处实质差异，其中 2 处对我方不利、1 处是缺漏。']),
    art({
      kind: 'markdown', id: 'art-c1', title: '风险清单', maxHeight: 240,
      text: `| # | 条款 | 现状 | 风险 | 建议 |
| --- | --- | --- | --- | --- |
| 1 | 付款账期 | net 60 | 占用现金流 2 个月 | 改 net 30，或 30/70 分期 |
| 2 | 解约权 | 仅乙方可单方解约 | 供应中断无救济 | 改为双方对等，30 天书面通知 |
| 3 | 违约金 | 未约定上限 | 敞口不可控 | 补「不超过合同额 20%」 |

> 第 2 条建议直接作为红线，不接受则不签。`,
    }),
    { type: 'STEP_STARTED', stepName: '等待确认对外发信' },
    hitl({ prompt: '把 3 条修改意见作为红线和法务意见发给对方商务？', approveLabel: '发送修改意见', rejectLabel: '先内部讨论' }),
  ], false),
  resume: timeline('thr_case_contract', 'run_case_contract_02', [
    { type: 'STEP_FINISHED', stepName: '等待确认对外发信' },
    step('发送红线意见',
      tool('call_c2r', 'send_redline', { fileId: 'CT-2026-118', to: 'vendor@example.com', items: 3 },
        '{"messageId":"mail-7781","status":"sent"}')),
    say('msg_c2', ['修改意见已发给对方商务（抄送法务），邮件 id mail-7781。对方回复后我会把新旧版本差异再比一遍。']),
    custom('contract.sent', { fileId: 'CT-2026-118', items: 3 }),
  ]),
  reject: timeline('thr_case_contract', 'run_case_contract_03', [
    { type: 'STEP_FINISHED', stepName: '等待确认对外发信' },
    say('msg_c3', ['已取消发送，意见只留在我这边。需要时再点一次就能发。']),
  ]),
}

/* ————————————————— 七、研发：代码评审 ————————————————— */
const REVIEW = {
  id: 'case-review',
  zh: '研发 · PR 代码评审',
  group: '研发与运维',
  pain: '评审意见散在 diff 里，小问题占满评论，真正的问题反而被埋',
  capability: ['diff 工具', '静态检查', '分级评审意见'],
  keywords: ['pr', '代码评审', '评审', 'diff', '静态检查', '合并'],
  userText: '看下我这个 PR 有没有明显问题。',
  endpoint: '/api/agent/code-review',
  threadId: 'thr_case_review',
  frames: timeline('thr_case_review', 'run_case_review_01', [
    step('拉取改动',
      tool('call_r1', 'get_pr_diff', { pr: 482, repo: 'web/storefront' },
        '{"files":6,"additions":214,"deletions":37,"touched":["cart","checkout","api/order"]}')),
    step('跑静态检查',
      tool('call_r2', 'run_lint', { pr: 482, rules: 'recommended' },
        '{"errors":3,"warnings":2,"top":["react-hooks/exhaustive-deps","no-floating-promises"]}')),
    say('msg_r1', ['6 个文件、+214 −37；静态检查 3 个 error 全在 `checkout/usePay.js`，另外 2 个 warning 是未处理的 Promise。']),
    art({
      kind: 'markdown', id: 'art-r1', title: '评审意见（按严重度）', maxHeight: 260,
      text: `### 必须改（3）
- \`checkout/usePay.js:42\` — \`useCallback\` 依赖漏了 \`orderId\`，切换订单时会用旧闭包下单，**会下错单**。
- \`checkout/usePay.js:88\` — \`pay()\` 的 Promise 未 catch，失败时页面永远停在 loading。
- \`api/order.js:31\` — 重试逻辑没有幂等键，网络抖动可能重复创建订单。

### 建议改（2）
- \`cart/Price.jsx\` — 金额用 \`toFixed(2)\` 后再相加，建议全程用整数分。
- \`checkout/index.jsx\` — 三个 \`useState\` 可以合并成一个，少两次渲染。

### 可以说得更好（1）
- 提交信息 \`fix bug\` 建议改成「修复切换订单后仍用旧闭包下单」，方便回溯。`,
    }),
    patch([{ op: 'add', path: '/review', value: { blocking: 3, suggestion: 2, pr: 482 } }]),
    custom('review.commented', { pr: 482, blocking: 3 }),
  ]),
}

/* ————————————————— 八、供应链：库存补货 ————————————————— */
const INVENTORY = {
  id: 'case-inventory',
  zh: '供应链 · 补货决策',
  group: '数据与分析',
  pain: '补货靠经验，爆款断货、慢销积压同时存在',
  capability: ['库存/预测双工具', '双系列图表', '采购草稿'],
  keywords: ['补货', '库存', '安全库存', '断货', 'sku', '预测销量'],
  userText: '华东仓下周要不要补货？',
  endpoint: '/api/agent/restock-plan',
  threadId: 'thr_case_inventory',
  frames: timeline('thr_case_inventory', 'run_case_inventory_01', [
    step('拉当前库存',
      tool('call_n1', 'query_stock', { warehouse: '华东', topSku: 12 },
        '{"skus":12,"belowSafety":3,"totalUnits":48200}')),
    step('预测下周销量',
      tool('call_n2', 'forecast_demand', { warehouse: '华东', horizonDays: 7 },
        '{"method":"tsb","mape":0.11,"totalUnits":51600}')),
    say('msg_n1', ['按 TSB 预测下周出货 5.16 万件（MAPE 11%），当前库存 4.82 万件；3 个 SKU 已低于安全库存，其中 2 个是本季爆款。']),
    art({
      kind: 'chart', id: 'art-n1', title: '华东仓：库存 vs 预测（千件）', chartType: 'line', unit: '千件',
      views: ['chart', 'table'], filename: '华东仓库存预测.csv',
      categories: ['11-13', '11-14', '11-15', '11-16', '11-17', '11-18', '11-19'],
      series: [
        { name: '可用库存', data: [48.2, 44.6, 40.9, 36.4, 32.1, 27.5, 23.8] },
        { name: '预测需求', data: [6.8, 7.2, 7.9, 8.4, 7.1, 6.6, 6.2] },
      ],
    }),
    art({
      kind: 'markdown', id: 'art-n2', title: '补货建议',
      text: `**要补（3 个 SKU）**
- SKU-8841 保温杯：库存 1,240 / 日均出 420，**11-16 断货**，建议补 3,000
- SKU-2307 羊毛袜：库存 860 / 日均出 310，建议补 2,000
- SKU-6612 暖手宝：低于安全库存 12%，建议补 1,500

**别补**：SKU-1180 库存周转 46 天，先做促销清 800 件。

> 补货单已生成草稿（未提交），采购确认交期后提交即可。`,
    }),
    patch([{ op: 'add', path: '/plan', value: { warehouse: '华东', restockSkus: 3, units: 6500 } }]),
    custom('purchase.draft', { draftId: 'PO-D-3312', units: 6500 }),
  ]),
}

/* ————————————————— 九、售后：争议退款审核（人工确认） ————————————————— */
/**
 * 工单号、金额、SLA、退款率全部取自 REFUND_DATASET（见 BE-01）；
 * HITL 挂起点之后不发 RUN_FINISHED，续跑由服务端下发（见 BE-05）。
 */
const REFUND = {
  id: 'case-refund',
  zh: '售后 · 争议退款审核',
  group: '客服与运营',
  pain: '退款要人工翻订单、核对时效与风控等级，涉及资金又不能自动放行',
  capability: ['风控查档', 'SLA 校验', 'HITL 双续跑'],
  keywords: ['争议退款', '原路退回', '退款审核', '退款工单', '售后单'],
  userText: '这单争议退款原路退回，帮我审核一下。',
  endpoint: '/api/agent/refund-review',
  threadId: 'thr_case_refund',
  frames: timeline('thr_case_refund', 'run_case_refund_01', [
    step('读取工单',
      tool('call_r1', 'get_refund_ticket', { ticketId: REFUND_DATASET.ticket },
        JSON.stringify({
          ticketId: REFUND_DATASET.ticket,
          orderId: REFUND_DATASET.order,
          amount: REFUND_DATASET.amount,
          reason: REFUND_DATASET.reason,
        }))),
    step('核对时效与风控',
      tool('call_r2', 'check_refund_policy', { ticketId: REFUND_DATASET.ticket, slaHours: REFUND_DATASET.slaHours },
        JSON.stringify({
          slaHours: REFUND_DATASET.slaHours,
          avgHours: REFUND_DATASET.avgHours,
          risk: REFUND_DATASET.risk,
          rate: REFUND_DATASET.rate,
          targetRate: REFUND_DATASET.targetRate,
        }))),
    snap({ refund: { ticket: REFUND_DATASET.ticket, amount: REFUND_DATASET.amount, risk: REFUND_DATASET.risk } }),
    step('给出建议',
      say('msg_r1', [
        `${REFUND_DATASET.ticket}：${REFUND_DATASET.reason}，金额 ¥${REFUND_DATASET.amount}，风险等级「${REFUND_DATASET.risk}」。`,
        `平均处理 ${REFUND_DATASET.avgHours} 小时，在 ${REFUND_DATASET.slaHours} 小时 SLA 内；当前退款率 ${REFUND_DATASET.rate}%，高于 ${REFUND_DATASET.targetRate}% 的目标，建议原路退回并同步登记原因。`,
      ])),
    patch([
      { op: 'add', path: '/refund/ticket', value: REFUND_DATASET.ticket },
      { op: 'add', path: '/refund/state', value: 'pending_human' },
    ]),
    art({
      kind: 'markdown', id: 'art-r1', title: '审核依据', maxHeight: 160,
      text: `**工单** ${REFUND_DATASET.ticket} / ${REFUND_DATASET.order}
- 金额 ¥${REFUND_DATASET.amount} · 原因：${REFUND_DATASET.reason}
- 时效 ${REFUND_DATASET.avgHours}h / SLA ${REFUND_DATASET.slaHours}h · 风险 ${REFUND_DATASET.risk}
- 退款率 ${REFUND_DATASET.rate}%（目标 ${REFUND_DATASET.targetRate}%）

> 涉及资金划转，必须人工确认后才写退款流水。`,
    }),
    /* 真挂起：开步骤、发 interrupt，不关步骤也不发 RUN_FINISHED */
    { type: 'STEP_STARTED', stepName: '等待人工确认' },
    hitl({
      prompt: `确认对 ${REFUND_DATASET.order} 原路退回 ¥${REFUND_DATASET.amount}？`,
      approveLabel: '确认退款',
      rejectLabel: '转人工复核',
    }),
  ], false),
  /* 批准：才真正调用退款流水（真机上这一步写库、发消息、留审计日志） */
  resume: timeline('thr_case_refund', 'run_case_refund_02', [
    { type: 'STEP_FINISHED', stepName: '等待人工确认' },
    step('执行原路退回',
      tool('call_r3', 'execute_refund', { ticketId: REFUND_DATASET.ticket, amount: REFUND_DATASET.amount },
        `{"refundId":"RF-OK-7712","status":"refunded","amount":${REFUND_DATASET.amount}}`)),
    patch([{ op: 'replace', path: '/refund/state', value: 'refunded' }]),
    say('msg_r2', [`已原路退回 ¥${REFUND_DATASET.amount}，单号 RF-OK-7712；原支付渠道通常 1~3 个工作日到账，已给客户发送通知。`]),
  ]),
  /* 驳回：不写任何流水，只转人工并留痕 */
  reject: timeline('thr_case_refund', 'run_case_refund_03', [
    { type: 'STEP_FINISHED', stepName: '等待人工确认' },
    patch([{ op: 'replace', path: '/refund/state', value: 'manual_review' }]),
    say('msg_r3', ['已转人工复核，没有发起任何退款流水。复核结论出来后可重新发起本单审核。']),
  ]),
}

/* ————————————————— 十、研发：发布前回归（工具失败 + 阻断结论） ————————————————— */
/**
 * 用例数、覆盖率、检查耗时、阻断项都取自 RELEASE_DATASET（见 BE-01）；
 * 这个案例专门演示「工具失败不能编结论」：第一次查询失败，重试拿到结果才继续。
 */
const RELEASE = {
  id: 'case-release',
  zh: '研发 · 发布前回归',
  group: '研发与运维',
  pain: '发布前要翻流水线、看失败用例、对性能基线，任何一项没过都得有人拍板',
  capability: ['并行工具', '失败重试', '图表产物', '阻断判定'],
  keywords: ['发布单', '上线前回归', '回归用例', '发版卡点', '冒烟清单'],
  userText: '发布单 RD-2210 上线前回归跑完了吗？',
  endpoint: '/api/agent/release-gate',
  threadId: 'thr_case_release',
  frames: timeline('thr_case_release', 'run_case_release_01', [
    step('并行拉取流水线',
      tool('call_p1', 'query_pipeline', { build: RELEASE_DATASET.build, stage: 'regression' },
        JSON.stringify({
          build: RELEASE_DATASET.build,
          total: RELEASE_DATASET.casesTotal,
          passed: RELEASE_DATASET.casesPassed,
          failed: RELEASE_DATASET.casesFailed,
          coverage: RELEASE_DATASET.coverage,
        })),
      tool('call_p2', 'query_baseline', { build: RELEASE_DATASET.build, metric: 'p95' },
        `{"status":"retryable","error":"baseline service timeout"}`)),
    step('重试基线查询',
      tool('call_p3', 'query_baseline', { build: RELEASE_DATASET.build, metric: 'p95', retry: 1 },
        JSON.stringify({ status: 'ok', blocker: RELEASE_DATASET.blocker, owner: RELEASE_DATASET.owner }))),
    step('判定发布门禁',
      say('msg_p1', [
        `${RELEASE_DATASET.build} 回归 ${RELEASE_DATASET.casesTotal} 条用例，通过 ${RELEASE_DATASET.casesPassed} 条、失败 ${RELEASE_DATASET.casesFailed} 条（${RELEASE_DATASET.failedSuite}），覆盖率 ${RELEASE_DATASET.coverage}%。`,
        `基线服务第一次超时，重试后拿到结果：${RELEASE_DATASET.blocker}。结论是**暂缓发布**，先由 ${RELEASE_DATASET.owner} 确认基线，我不替发布值班做放行判断。`,
      ])),
    snap({ release: { build: RELEASE_DATASET.build, passed: RELEASE_DATASET.casesPassed, blocked: true } }),
    patch([
      { op: 'add', path: '/release/gate', value: 'blocked' },
      { op: 'add', path: '/release/blocker', value: RELEASE_DATASET.blocker },
    ]),
    art({
      kind: 'chart', id: 'art-p1', title: `检查耗时（${RELEASE_DATASET.unit}）`,
      chartType: 'bar', unit: RELEASE_DATASET.unit, views: ['chart', 'table'],
      filename: '发布检查耗时.csv',
      categories: RELEASE_DATASET.categories,
      series: RELEASE_DATASET.series,
    }),
    art({
      kind: 'markdown', id: 'art-p2', title: '门禁结论与待办', maxHeight: 170,
      text: `**结论：暂缓发布**
- 失败套件 \`${RELEASE_DATASET.failedSuite}\`（${RELEASE_DATASET.casesFailed} 条）
- 阻断项：${RELEASE_DATASET.blocker}
- 负责人：${RELEASE_DATASET.owner}

> 工具失败时先重试再下结论；拿不到基线就报「未知」，不能当成「通过」。`,
    }),
    custom('release.gate', { build: RELEASE_DATASET.build, decision: 'blocked' }),
  ]),
}

/** 全部实战案例（页面的案例库按此渲染） */
export const AGUI_WORK_CASES = Object.freeze([
  SUPPORT, INCIDENT, EXPENSE, MEETING, SQLCASE, CONTRACT, REVIEW, INVENTORY, REFUND, RELEASE,
])

/**
 * 按 id 取实战案例。
 * @param {string} id 案例 id
 * @returns {object|undefined} 案例
 */
export function getAguiWorkCase(id) {
  return AGUI_WORK_CASES.find((c) => c.id === id)
}
