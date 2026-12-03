/**
 * aguiScenarios.js · 五个预录 AG-UI 事件流（离线回放用）
 * ===============================================================
 * 为什么预录：AG-UI 的价值在「事件怎么流」，没有后端时最容易演示错方向
 * （写成普通 chat 打字机就失去意义）。这里把五种真实形态录成帧表：
 *   1. order    —— 文本流 + 一次工具调用 + 共享状态补丁（最常见）
 *   2. plan     —— 多步计划（STEP_STARTED/STEP_FINISHED）+ 并行工具
 *   3. hitl     —— 人工确认：跑到一半挂起，用户批准后 resume 继续（第二段事件流）
 *   4. error    —— 中途 RUN_ERROR，界面保留已收到的内容并允许重试
 *   5. artifact —— 富内容：工具取数后派发图表 / 图片 / 长文案产物（CUSTOM 事件）
 * 帧结构：{ at: 相对毫秒, event: AG-UI 事件 }，回放器按 at 差值调度。
 * 约定：这里的文案是「Agent 的产出内容」，属于数据不属于界面文案。
 */

/** 文本增量帧的简写 */
const chunk = (id, delta, at) => ({ at, event: { type: 'TEXT_MESSAGE_CONTENT', messageId: id, delta } })
/** 工具参数增量帧的简写 */
const args = (id, delta, at) => ({ at, event: { type: 'TOOL_CALL_ARGS', toolCallId: id, delta } })

/** 场景一：订单诊断（文本 + 工具 + 状态补丁） */
const ORDER = {
  id: 'order',
  zh: '订单诊断',
  endpoint: '/api/agent/order-diagnose',
  userText: '帮我看下 A-1024 这单为什么还没到？',
  frames: [
    { at: 0, event: { type: 'RUN_STARTED', threadId: 'thr_order', runId: 'run_order_01' } },
    { at: 180, event: { type: 'STEP_STARTED', stepName: '解析诉求' } },
    { at: 420, event: { type: 'TEXT_MESSAGE_START', messageId: 'msg_o1', role: 'assistant' } },
    chunk('msg_o1', '我先查一下这单的履约链路，', 620),
    chunk('msg_o1', '稍等。', 780),
    { at: 900, event: { type: 'STEP_FINISHED', stepName: '解析诉求' } },
    { at: 980, event: { type: 'STEP_STARTED', stepName: '查询订单' } },
    { at: 1080, event: { type: 'TOOL_CALL_START', toolCallId: 'call_o1', toolCallName: 'get_order' } },
    args('call_o1', '{"orderId":"A-1', 1200),
    args('call_o1', '024"}', 1320),
    { at: 1420, event: { type: 'TOOL_CALL_END', toolCallId: 'call_o1' } },
    {
      at: 1760,
      event: {
        type: 'TOOL_CALL_RESULT',
        toolCallId: 'call_o1',
        content: '{"orderId":"A-1024","carrier":"SF","status":"in_transit","hub":"深圳转运中心","stuckMinutes":95}',
      },
    },
    {
      at: 1900,
      event: {
        type: 'STATE_DELTA',
        delta: [
          { op: 'replace', path: '/order/status', value: 'in_transit' },
          { op: 'replace', path: '/order/hub', value: '深圳转运中心' },
          { op: 'add', path: '/order/delayMinutes', value: 95 },
        ],
      },
    },
    { at: 2040, event: { type: 'STEP_FINISHED', stepName: '查询订单' } },
    { at: 2120, event: { type: 'STEP_STARTED', stepName: '生成结论' } },
    { at: 2200, event: { type: 'TEXT_MESSAGE_START', messageId: 'msg_o2', role: 'assistant' } },
    chunk('msg_o2', '查到了：包裹在深圳转运中心停留 95 分钟，', 2400),
    chunk('msg_o2', '属于批量分拣排队，不是丢件。', 2620),
    chunk('msg_o2', '预计 18 分钟内发出，我已把该单加入重点跟踪。', 2860),
    { at: 3020, event: { type: 'TEXT_MESSAGE_END', messageId: 'msg_o2' } },
    {
      at: 3080,
      event: { type: 'STATE_DELTA', delta: [{ op: 'add', path: '/order/etaMinutes', value: 18 }] },
    },
    {
      at: 3160,
      event: { type: 'CUSTOM', name: 'tracking.subscribed', value: { orderId: 'A-1024', ttlHours: 24 } },
    },
    { at: 3240, event: { type: 'STEP_FINISHED', stepName: '生成结论' } },
    { at: 3320, event: { type: 'RUN_FINISHED', threadId: 'thr_order', runId: 'run_order_01' } },
  ],
}

/** 场景二：多步计划 + 两个工具（演示 STEP 与并行工具调用） */
const PLAN = {
  id: 'plan',
  zh: '多步计划',
  endpoint: '/api/agent/refund-plan',
  userText: '这单退款怎么走最快？给我一个可执行方案。',
  frames: [
    { at: 0, event: { type: 'RUN_STARTED', threadId: 'thr_plan', runId: 'run_plan_01' } },
    { at: 160, event: { type: 'STEP_STARTED', stepName: '核对订单状态' } },
    { at: 300, event: { type: 'TOOL_CALL_START', toolCallId: 'call_p1', toolCallName: 'get_order' } },
    args('call_p1', '{"orderId":"A-1024"}', 420),
    { at: 520, event: { type: 'TOOL_CALL_END', toolCallId: 'call_p1' } },
    {
      at: 700,
      event: { type: 'TOOL_CALL_RESULT', toolCallId: 'call_p1', content: '{"status":"delivered","refundable":true}' },
    },
    { at: 780, event: { type: 'STEP_FINISHED', stepName: '核对订单状态' } },
    { at: 860, event: { type: 'STEP_STARTED', stepName: '计算退款路径' } },
    { at: 960, event: { type: 'TOOL_CALL_START', toolCallId: 'call_p2', toolCallName: 'quote_refund' } },
    args('call_p2', '{"amount":299,"channel":"原路"}', 1060),
    { at: 1160, event: { type: 'TOOL_CALL_END', toolCallId: 'call_p2' } },
    {
      at: 1340,
      event: { type: 'TOOL_CALL_RESULT', toolCallId: 'call_p2', content: '{"eta":"2 小时","fee":0,"channel":"原支付渠道"}' },
    },
    { at: 1420, event: { type: 'STEP_FINISHED', stepName: '计算退款路径' } },
    { at: 1500, event: { type: 'STEP_STARTED', stepName: '输出方案' } },
    { at: 1580, event: { type: 'TEXT_MESSAGE_START', messageId: 'msg_p1', role: 'assistant' } },
    chunk('msg_p1', '方案 A（推荐）：原路退回 ¥299，', 1760),
    chunk('msg_p1', '免手续费，2 小时内到账。', 1960),
    chunk('msg_p1', '方案 B：转账户余额，即时到账但不可提现。', 2200),
    { at: 2360, event: { type: 'TEXT_MESSAGE_END', messageId: 'msg_p1' } },
    {
      at: 2440,
      event: {
        type: 'STATE_SNAPSHOT',
        snapshot: {
          order: { id: 'A-1024', amount: 299 },
          options: [
            { id: 'A', label: '原路退回', eta: '2 小时', fee: 0, recommend: true },
            { id: 'B', label: '账户余额', eta: '即时', fee: 0, recommend: false },
          ],
        },
      },
    },
    { at: 2520, event: { type: 'STEP_FINISHED', stepName: '输出方案' } },
    { at: 2600, event: { type: 'RUN_FINISHED', threadId: 'thr_plan', runId: 'run_plan_01' } },
  ],
}

/** 场景三：人工确认（跑到一半挂起，批准后 resume）——AG-UI 的 interrupt 价值所在 */
const HITL = {
  id: 'hitl',
  zh: '人工确认',
  endpoint: '/api/agent/refund-execute',
  userText: '按方案 A 执行退款。',
  frames: [
    { at: 0, event: { type: 'RUN_STARTED', threadId: 'thr_hitl', runId: 'run_hitl_01' } },
    { at: 160, event: { type: 'STEP_STARTED', stepName: '校验权限' } },
    { at: 380, event: { type: 'TEXT_MESSAGE_START', messageId: 'msg_h1', role: 'assistant' } },
    chunk('msg_h1', '即将对订单 A-1024 发起 ¥299 原路退款，', 560),
    chunk('msg_h1', '这是不可逆操作，需要你确认。', 760),
    { at: 900, event: { type: 'TEXT_MESSAGE_END', messageId: 'msg_h1' } },
    { at: 980, event: { type: 'STEP_FINISHED', stepName: '校验权限' } },
    { at: 1040, event: { type: 'STEP_STARTED', stepName: '等待人工确认' } },
    {
      at: 1120,
      event: {
        type: 'CUSTOM',
        name: 'hitl.interrupt',
        value: { prompt: '确认退款 ¥299 至原支付渠道？', approveLabel: '确认退款', rejectLabel: '取消' },
      },
    },
  ],
  /** 批准之后继续的事件流（相当于第二次 run，同一个 threadId） */
  resume: [
    { at: 0, event: { type: 'RUN_STARTED', threadId: 'thr_hitl', runId: 'run_hitl_02' } },
    { at: 120, event: { type: 'STEP_FINISHED', stepName: '等待人工确认' } },
    { at: 200, event: { type: 'STEP_STARTED', stepName: '调用退款接口' } },
    { at: 300, event: { type: 'TOOL_CALL_START', toolCallId: 'call_h1', toolCallName: 'submit_refund' } },
    args('call_h1', '{"orderId":"A-1024","amount":299}', 420),
    { at: 520, event: { type: 'TOOL_CALL_END', toolCallId: 'call_h1' } },
    {
      at: 820,
      event: { type: 'TOOL_CALL_RESULT', toolCallId: 'call_h1', content: '{"refundId":"RF-88213","status":"accepted"}' },
    },
    {
      at: 900,
      event: {
        type: 'STATE_DELTA',
        delta: [
          { op: 'replace', path: '/refund/status', value: 'accepted' },
          { op: 'add', path: '/refund/id', value: 'RF-88213' },
        ],
      },
    },
    { at: 980, event: { type: 'STEP_FINISHED', stepName: '调用退款接口' } },
    { at: 1060, event: { type: 'TEXT_MESSAGE_START', messageId: 'msg_h2', role: 'assistant' } },
    chunk('msg_h2', '已受理，退款单号 RF-88213，2 小时内到账。', 1240),
    { at: 1400, event: { type: 'TEXT_MESSAGE_END', messageId: 'msg_h2' } },
    { at: 1480, event: { type: 'RUN_FINISHED', threadId: 'thr_hitl', runId: 'run_hitl_02' } },
  ],
  /** 拒绝之后的事件流：不执行退款，只回报「已取消」并结束 */
  reject: [
    { at: 0, event: { type: 'RUN_STARTED', threadId: 'thr_hitl', runId: 'run_hitl_03' } },
    { at: 120, event: { type: 'STEP_FINISHED', stepName: '等待人工确认' } },
    { at: 240, event: { type: 'TEXT_MESSAGE_START', messageId: 'msg_h3', role: 'assistant' } },
    chunk('msg_h3', '已取消，未发起任何退款。', 420),
    { at: 560, event: { type: 'TEXT_MESSAGE_END', messageId: 'msg_h3' } },
    { at: 620, event: { type: 'RUN_FINISHED', threadId: 'thr_hitl', runId: 'run_hitl_03' } },
  ],
}

/** 场景四：中途失败（RUN_ERROR）+ 可重试 */
const ERROR = {
  id: 'error',
  zh: '错误重试',
  endpoint: '/api/agent/flaky',
  userText: '把这周的售后工单汇总一下。',
  frames: [
    { at: 0, event: { type: 'RUN_STARTED', threadId: 'thr_err', runId: 'run_err_01' } },
    { at: 160, event: { type: 'STEP_STARTED', stepName: '拉取工单' } },
    { at: 380, event: { type: 'TEXT_MESSAGE_START', messageId: 'msg_e1', role: 'assistant' } },
    chunk('msg_e1', '正在拉取本周 42 条工单……', 560),
    { at: 760, event: { type: 'TOOL_CALL_START', toolCallId: 'call_e1', toolCallName: 'list_tickets' } },
    args('call_e1', '{"range":"this_week"}', 880),
    { at: 980, event: { type: 'TOOL_CALL_END', toolCallId: 'call_e1' } },
    {
      at: 1280,
      event: {
        type: 'TOOL_CALL_RESULT',
        toolCallId: 'call_e1',
        content: '{"error":"upstream_timeout","retryable":true}',
      },
    },
    {
      at: 1420,
      event: {
        type: 'RUN_ERROR',
        message: '工单服务超时（upstream_timeout），已保留已完成内容，可重试',
        code: 'UPSTREAM_TIMEOUT',
      },
    },
  ],
}

/* 周报封面（data:image，离线可跑；线上换成对象存储地址即可） */
const POSTER = "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='260'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0' stop-color='%230f2a4a'/%3E%3Cstop offset='1' stop-color='%232563eb'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='640' height='260' fill='url(%23g)'/%3E%3Ctext x='36' y='112' font-size='34' fill='%23ffffff' font-family='sans-serif'%3E%E9%80%80%E6%AC%BE%E5%91%A8%E6%8A%A5%3C/text%3E%3Ctext x='36' y='152' font-size='18' fill='%23ffffff' opacity='0.7' font-family='sans-serif'%3E11-03 ~ 11-09 %C2%B7 %E8%87%AA%E5%8A%A8%E7%94%9F%E6%88%90%3C/text%3E%3C/svg%3E"

/** 场景五：富内容周报（工具取数 + CUSTOM 产物 + 文本结论） */
const ARTIFACT = {
  id: 'artifact',
  zh: '富周报',
  endpoint: '/api/agent/weekly-report',
  userText: '把这周的退款数据和用户反馈整理成一页周报。',
  frames: [
    { at: 0, event: { type: 'RUN_STARTED', threadId: 'thr_art', runId: 'run_art_01' } },
    { at: 140, event: { type: 'STEP_STARTED', stepName: '取数' } },
    { at: 260, event: { type: 'TOOL_CALL_START', toolCallId: 'call_a1', toolCallName: 'query_metrics' } },
    args('call_a1', '{"metric":"refund","range":"last_week"}', 380),
    { at: 500, event: { type: 'TOOL_CALL_END', toolCallId: 'call_a1' } },
    {
      at: 860,
      event: {
        type: 'TOOL_CALL_RESULT',
        toolCallId: 'call_a1',
        content: '{"range":"11-03~11-09","refundAmount":41200,"orders":1284,"refundRate":0.032,"topIssue":"delivery_delay"}',
      },
    },
    { at: 940, event: { type: 'STEP_FINISHED', stepName: '取数' } },
    { at: 1020, event: { type: 'STEP_STARTED', stepName: '渲染产物' } },
    {
      at: 1120,
      event: {
        type: 'CUSTOM',
        name: 'artifact.render',
        value: {
          id: 'refund-trend',
          kind: 'chart',
          title: '退款金额趋势（元）',
          chartType: 'line',
          unit: '元',
          views: ['chart', 'table'],
          filename: '退款趋势.csv',
          categories: ['11-03', '11-04', '11-05', '11-06', '11-07', '11-08', '11-09'],
          series: [
            { name: '本周', data: [5200, 6100, 4800, 7200, 5400, 4900, 7600] },
            { name: '上周', data: [4800, 5600, 5200, 6400, 5100, 5300, 6800] },
          ],
        },
      },
    },
    {
      at: 1240,
      event: {
        type: 'CUSTOM',
        name: 'artifact.render',
        value: { id: 'cover', kind: 'image', title: '周报封面', url: POSTER, alt: '退款周报封面' },
      },
    },
    {
      at: 1380,
      event: {
        type: 'CUSTOM',
        name: 'artifact.render',
        value: {
          id: 'digest',
          kind: 'markdown',
          title: '一周结论',
          maxHeight: 200,
          text: '## 退款率 3.2%，环比 **-0.4pp**\n\n- **配送时效**仍是最主要退款原因（41%）\n- 生鲜类退款集中在 19:00 之后下单\n- 建议：把「预计送达」改成小时级重算\n\n> 口径：已剔除测试单与「仅退款不退货」订单。',
        },
      },
    },
    { at: 1520, event: { type: 'TEXT_MESSAGE_START', messageId: 'msg_a1', role: 'assistant' } },
    chunk('msg_a1', '周报已生成：退款金额 4.12 万，退款率 3.2%，', 1700),
    chunk('msg_a1', '图表可切表格并导出 Excel，结论已写在下面。', 1900),
    { at: 2060, event: { type: 'TEXT_MESSAGE_END', messageId: 'msg_a1' } },
    {
      at: 2140,
      event: {
        type: 'STATE_DELTA',
        delta: [
          { op: 'add', path: '/report/refundRate', value: 0.032 },
          { op: 'add', path: '/report/ready', value: true },
        ],
      },
    },
    { at: 2220, event: { type: 'CUSTOM', name: 'report.published', value: { url: '/reports/w45', ttlDays: 7 } } },
    { at: 2300, event: { type: 'STEP_FINISHED', stepName: '渲染产物' } },
    { at: 2380, event: { type: 'RUN_FINISHED', threadId: 'thr_art', runId: 'run_art_01' } },
  ],
}

/** 全部场景（页面 Segmented 按此渲染） */
export const AGUI_SCENARIOS = [ORDER, PLAN, HITL, ERROR, ARTIFACT]

/**
 * 按 id 取场景。
 * @param {string} id 场景 id
 * @returns {object} 场景对象（找不到时回落到第一个）
 */
export function getAguiScenario(id) {
  return AGUI_SCENARIOS.find((s) => s.id === id) || AGUI_SCENARIOS[0]
}

/** 真实后端可用的 SSE 响应示例（页面展示用，避免用户配错 Content-Type） */
export const SSE_RESPONSE_EXAMPLE = `HTTP/1.1 200 OK
Content-Type: text/event-stream; charset=utf-8
Cache-Control: no-cache, no-transform
Connection: keep-alive
X-Accel-Buffering: no

: heartbeat

data: {"type":"RUN_STARTED","threadId":"thr_1","runId":"run_42"}

data: {"type":"TEXT_MESSAGE_START","messageId":"msg_1","role":"assistant"}

data: {"type":"TEXT_MESSAGE_CONTENT","messageId":"msg_1","delta":"你好"}

data: {"type":"TEXT_MESSAGE_END","messageId":"msg_1"}

data: {"type":"RUN_FINISHED","threadId":"thr_1","runId":"run_42"}`
