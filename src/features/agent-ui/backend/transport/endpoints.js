/**
 * 【BE-06 · 后端学习注意点：端点目录是后端配置，不是前端下拉数组】
 * 现象：url / kind / fixture / profile 一份清单，服务端按它组装响应，
 *       前端的「回答来源」下拉只是把接口返回的清单画出来。
 * 为什么：前端硬编码一份端点列表，等于把服务拓扑写死在 bundle 里；
 *       灰度新增一个端点、下线一个旧端点都得发版。
 * 判断标准：新增端点只改本文件（必要时加 server.js 的 kind 分支），
 *       页面下拉自动多一项，前端零改动。
 * 真项目等价物：服务注册发现 / API 网关路由表 / 配置中心。
 * 关联守卫：agent-mock.test.mjs 端点字段、URL 唯一、引用完整性。
 */

/**
 * mock/endpoints.js · 端点目录（配置数据）
 * ===============================================================
 * 一行一个端点，回答三件事：
 *   url      前端把它填进「回答来源」时用的地址（mock:// 自定义协议，浏览器 fetch 不认，
 *            由 server.js 注入的实现接管；换成 http:// 就是真后端，前端代码不用改）
 *   kind     用哪种序列化发（agui 事件流 / a2ui 消息 / answer / markdown / error / auto）
 *   fixture  用哪份数据（指向 fixtures/ 里的 key）
 *   profile  用哪个传输档位（指向 profiles.js：正常 / 慢 / 断流 / 谎报头 …）
 *
 * 页面只读这里生成下拉选项，不关心数据长什么样；server.js 只按这里组装响应。
 * 新增一个演示场景 = 在 fixtures 里加一份样本 + 这里加一行。
 */

/** 演示用的默认问题：各端点一致，方便横向对比「同一句话的不同回法」 */
export const MOCK_INPUT = '客户说 A-2291 显示已签收但没收到，帮我处理一下。'

/**
 * 端点目录。
 * @type {ReadonlyArray<{id: string, url: string, zh: string, desc: string, kind: string, fixture?: string, profile: string, menu?: boolean}>}
 *   menu 为 false 表示「这是接口但不是回答来源」，不进页面的回答来源下拉
 *   （会话申请接口就属于这一类：它只负责下发 threadId）。
 */
export const MOCK_ENDPOINTS = Object.freeze([
  /* ---------- 事件流：AG-UI 的三种典型形态 ---------- */
  {
    id: 'agui',
    url: 'mock://agui',
    zh: 'AG-UI · 事件流',
    desc: '标准 AG-UI：text/event-stream + data 逐事件，含切块与心跳',
    kind: 'agui',
    fixture: 'support',
    profile: 'standard',
  },
  {
    id: 'agui-hitl',
    url: 'mock://agui-hitl',
    zh: 'AG-UI · 人工确认挂起',
    desc: '发到 hitl.interrupt 就停住：不发 RUN_FINISHED，等前端回传决策',
    kind: 'agui',
    fixture: 'hitl',
    profile: 'standard',
  },
  {
    id: 'agui-incident',
    url: 'mock://agui-incident',
    zh: 'AG-UI · 并行工具',
    desc: '三条工具同时在飞，事件交错到达 —— 验证按 id 归并不串台',
    kind: 'agui',
    fixture: 'incident',
    profile: 'standard',
  },

  /* ---------- 界面消息：A2UI ---------- */
  {
    id: 'a2ui',
    url: 'mock://a2ui',
    zh: 'A2UI · 报销表单',
    desc: 'A2UI：application/x-ndjson，一行一条界面消息，半行写',
    kind: 'a2ui',
    fixture: 'expense',
    profile: 'ndjson',
  },
  {
    id: 'a2ui-okr',
    url: 'mock://a2ui-okr',
    zh: 'A2UI · OKR 看板',
    desc: 'template 重复 + Progress 绑定 + 每行状态色不同',
    kind: 'a2ui',
    fixture: 'okr',
    profile: 'ndjson',
  },

  /* ---------- 只给内容：后端不实现协议也能接 ---------- */
  {
    id: 'answer',
    url: 'mock://answer',
    zh: '语义 answer',
    desc: '最省事的后端：application/json，只给内容不给协议，前端自己转',
    kind: 'answer',
    profile: 'json',
  },
  {
    id: 'plain',
    url: 'mock://plain',
    zh: '纯文本 Markdown',
    desc: '模型直接吐文本，前端包成 answer 再渲染',
    kind: 'markdown',
    profile: 'text',
  },

  /* ---------- 业务数据：图表与文案里的数字都由这里给 ---------- */
  {
    id: 'metrics',
    url: 'mock://data/metrics',
    zh: '业务数据 · 全量指标',
    desc: '真项目里的 /api/metrics：渠道营收、每日新增、订单草稿，一次拉齐',
    kind: 'datasets',
    profile: 'json',
  },
  {
    id: 'metrics-revenue',
    url: 'mock://data/revenue',
    zh: '业务数据 · 单指标',
    desc: '按名字只取一份（/api/metrics?name=revenue 的等价形态）',
    kind: 'datasets',
    fixture: 'revenue',
    profile: 'json',
  },
  {
    id: 'ops',
    url: 'mock://data/ops',
    zh: '运营数据 · 四个业务域',
    desc: 'GET /api/ops：退款 / 发布 / 排班 / 风控的数据与判定结果，供新案例与新意图共用',
    kind: 'ops',
    profile: 'json',
  },

  /* ---------- 目录与答案生成：真实产品里最先对接的两个接口 ---------- */
  {
    id: 'catalog',
    url: 'mock://catalog',
    zh: '目录接口 · 页面配置',
    desc: 'GET 返回示例问题、案例库、场景脚本、端点清单 —— 前端不内置任何内容数据',
    kind: 'catalog',
    profile: 'json',
  },
  {
    id: 'agent-run',
    url: 'mock://agent/run',
    zh: 'Agent 推理 · 按 output 出协议',
    desc: 'POST 一句话，服务端跑三层路由生成答案，按协商形态回事件流 / 界面消息 / 内容',
    kind: 'agent',
    profile: 'standard',
  },
  {
    id: 'agent-session',
    url: 'mock://agent/session',
    zh: '会话申请 · 下发 threadId',
    desc: 'POST 开启一段对话：服务端分配 threadId 并回传，前端后续每轮都带着它回来',
    kind: 'session',
    profile: 'json',
    /* 它不是「回答来源」，只是会话接口，所以不进页面的回答来源下拉 */
    menu: false,
  },
  {
    id: 'agent-sessions',
    url: 'mock://agent/sessions',
    zh: '会话列表 · 历史记录',
    desc: 'GET 列出本作用域下的历史会话；POST 取某段会话的完整对话记录',
    kind: 'sessions',
    profile: 'json',
    /* 同样不是「回答来源」：它是会话管理接口 */
    menu: false,
  },

  /* ---------- 后端自己挑形态 ---------- */
  {
    id: 'auto',
    url: 'mock://auto',
    zh: '自适应（后端挑形态）',
    desc: '按问题内容决定给流 / 给界面 / 给内容，并用 X-Agent-Protocol 声明',
    kind: 'auto',
    /* 它自己不发字节，实际节奏由委托到的那个端点决定，这里只是兜底值与档位引用约定 */
    profile: 'standard',
  },

  /* ---------- 线上真实会遇到的六种「不正常」 ---------- */
  {
    id: 'liar',
    url: 'mock://liar',
    zh: 'Content-Type 谎报',
    desc: '内容是真 SSE，头却写 text/plain —— 网关改写 ct 的真实事故',
    kind: 'agui',
    fixture: 'support',
    profile: 'liar',
  },
  {
    id: 'slow',
    url: 'mock://slow',
    zh: '慢速流（每块 260ms）',
    desc: '验证加载态、取消，以及「首块还没到」时不能抢跑判定',
    kind: 'agui',
    fixture: 'support',
    profile: 'slow',
  },
  {
    id: 'drop',
    url: 'mock://drop',
    zh: '中途断流',
    desc: '发到六成直接关连接，不发 RUN_FINISHED —— 验证半截界面怎么收尾',
    kind: 'agui',
    fixture: 'support',
    profile: 'drop',
  },
  {
    id: 'flood',
    url: 'mock://flood',
    zh: '混入未知事件',
    desc: '夹带无特征对象与未来才有的类型，验证只计数、不崩、不污染正文',
    kind: 'agui',
    fixture: 'support',
    profile: 'flood',
  },
  {
    id: 'err401',
    url: 'mock://error/401',
    zh: 'HTTP 401',
    desc: '未授权：检查 token 是否带上 / 是否过期',
    kind: 'error',
    fixture: '401',
    profile: 'error',
  },
  {
    id: 'err429',
    url: 'mock://error/429',
    zh: 'HTTP 429',
    desc: '限流：需要退避重试或排队',
    kind: 'error',
    fixture: '429',
    profile: 'error',
  },
  {
    id: 'err500',
    url: 'mock://error/500',
    zh: 'HTTP 500',
    desc: '服务端错误：看后端日志，别在前端重试打爆',
    kind: 'error',
    fixture: '500',
    profile: 'error',
  },
  {
    id: 'timeout',
    url: 'mock://timeout',
    zh: '永不返回（超时）',
    desc: '连接建立后一直不吐数据，验证超时与取消',
    kind: 'agui',
    fixture: 'support',
    profile: 'hang',
  },
  {
    id: 'empty',
    url: 'mock://empty',
    zh: '200 但没有 body',
    desc: '网关吞流的典型表现：界面不能一直转圈',
    kind: 'answer',
    profile: 'empty',
  },
])

/**
 * 按 url 找端点。
 * @param {string} url 请求地址
 * @returns {object|null} 端点定义
 */
export function findEndpoint(url) {
  const key = String(url || '').trim()
  return MOCK_ENDPOINTS.find((item) => item.url === key) || null
}
