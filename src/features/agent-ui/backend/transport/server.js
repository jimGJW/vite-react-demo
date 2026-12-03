/**
 * 【BE-07 · 后端学习注意点：后端有权无视协商，前端以实际返回为准】
 * 现象：前端通过 Accept / X-Agent-Output / body.output 表达期望形态，
 *       服务端仍按自己的 kind 与 profile 决定发什么，甚至改写响应头。
 * 为什么：协商是「请求」不是「命令」；网关会改 Content-Type，
 *       服务也可能因为降级、灰度、限流临时换形态。
 * 判断标准：响应头、分块节奏、协议声明都由服务端算；
 *       故意提供谎报头、断流、空 body、挂死等档位来演练前端的容错。
 * 真项目等价物：路由层 + 序列化层 + 反向代理；前端不能假设 ct 一定可信。
 * 关联守卫：agent-client.test.mjs 的四层判别、agent-mock.test.mjs 的六种异常。
 */

/**
 * mock/server.js · 模拟后端：把「数据样本 + 传输档位」组装成一次响应
 * =================================================================
 * 这是整套 mock 里唯一有逻辑的地方，但它只做三件事：
 *   1. 按 url 找到端点（endpoints.js）；
 *   2. 按 kind 把 fixture 序列化成线上字节（SSE 文本 / NDJSON 行 / JSON / Markdown）；
 *   3. 按 profile 决定节奏与分块（延迟、切半、心跳、断流、谎报头、空 body、挂死）。
 *
 * 它**不含任何业务内容** —— 内容全在 fixtures/ 里，改文案不用碰这个文件。
 * 产出是一份「响应计划」（状态码 + 头 + 分块队列），由 fetch.js 变成真 Response。
 */
import { MOCK_INPUT, findEndpoint } from './endpoints.js'
import { AGUI_FIXTURES } from '../data/agui.js'
import { A2UI_FIXTURES } from '../data/a2ui.js'
import { ANSWER_DEFAULT, HTTP_ERRORS, MARKDOWN_SAMPLE, pickAnswerSample } from '../data/content.js'
import { DATASETS, DATASET_STAMP, OPS_DATASETS, BUSINESS_DOMAINS } from '../data/datasets.js'
import { TRANSPORT_PROFILES } from './profiles.js'
import { buildCatalogPayload } from '../data/catalog.js'
import { runAgent, resumeAgent } from '../agent/index.js'
import { openSession, listSessions, getSessionHistory, renameSession, deleteSession } from '../agent/session.js'
import { traceLine } from '@/features/agent-ui/shared/trace.js'

/* ------------------------------------------------------------------ *
 * 一、分块计划：把「完整字节」拆成线上那种脏样子
 * ------------------------------------------------------------------ */

/**
 * SSE 分块计划。
 * @param {Array<object>} events 事件数组
 * @param {object} [options]
 * @param {number} [options.heartbeatEvery=5] 每几条插一条 `: ping` 注释（0 关闭）
 * @param {number} [options.splitEvery=2] 每隔几条把 JSON 切成两半（0 关闭）
 * @param {number} [options.gap=14] 每条之后等多久（毫秒）
 * @param {boolean} [options.done=true] 结尾是否发 `data: [DONE]`
 * @param {number} [options.cutRatio=0] 断流比例（>0 时只发前百分之几，且不发 [DONE]）
 * @param {number} [options.injectEvery=0] 每几条夹一个未知对象（0 关闭）
 * @param {Array<object>} [options.inject] 要夹进去的未知对象
 * @returns {Array<{text: string, delay: number}>} 分块队列
 */
export function sseChunks(events, {
  heartbeatEvery = 5, splitEvery = 2, gap = 14, done = true, cutRatio = 0, injectEvery = 0, inject = [],
} = {}) {
  const out = []
  let n = 0
  const pushFrame = (event) => {
    const line = `data: ${JSON.stringify(event)}\n\n`
    if (splitEvery > 0 && n % splitEvery === 0 && line.length > 48) {
      const mid = Math.floor(line.length / 2)
      out.push({ text: line.slice(0, mid), delay: 5 })
      out.push({ text: line.slice(mid), delay: gap })
    } else {
      out.push({ text: line, delay: gap })
    }
    n += 1
  }

  events.forEach((event, i) => {
    if (heartbeatEvery > 0 && i > 0 && i % heartbeatEvery === 0) out.push({ text: ': ping\n\n', delay: 3 })
    if (injectEvery > 0 && inject.length > 0 && i > 0 && i % injectEvery === 0) {
      pushFrame(inject[Math.floor(i / injectEvery - 1) % inject.length])
    }
    pushFrame(event)
  })

  if (cutRatio > 0) return out.slice(0, Math.max(2, Math.floor(out.length * cutRatio)))
  if (done) out.push({ text: 'data: [DONE]\n\n', delay: 3 })
  return out
}

/**
 * NDJSON 分块计划：每一行都从中间切开（模拟半行到达）。
 * @param {Array<object>} messages 消息数组
 * @param {object} [options] { gap }
 * @returns {Array<{text: string, delay: number}>} 分块队列
 */
export function ndjsonChunks(messages, { gap = 36 } = {}) {
  const out = []
  for (const msg of messages) {
    const line = `${JSON.stringify(msg)}\n`
    const mid = Math.max(1, Math.floor(line.length / 2))
    out.push({ text: line.slice(0, mid), delay: 4 })
    out.push({ text: line.slice(mid), delay: gap })
  }
  return out
}

/**
 * 一次性 JSON 也切两块：真实网络里大 JSON 同样会被分片。
 * @param {any} value 可序列化值
 * @param {object} [options] { pretty, gap }
 * @returns {Array<{text: string, delay: number}>} 分块队列
 */
export function jsonChunks(value, { pretty = false, gap = 6 } = {}) {
  const text = JSON.stringify(value, null, pretty ? 2 : 0)
  const mid = Math.floor(text.length / 2)
  return [{ text: text.slice(0, mid), delay: 5 }, { text: text.slice(mid), delay: gap }]
}

/**
 * 纯文本按段落切块。
 * @param {string} text 文本
 * @param {number} [gap] 段落之间等多久
 * @returns {Array<{text: string, delay: number}>} 分块队列
 */
export function textChunks(text, gap = 40) {
  const paras = String(text).split(/\n{2,}/)
  return paras.map((p, i) => ({ text: i === 0 ? p : `\n\n${p}`, delay: gap }))
}

/* ------------------------------------------------------------------ *
 * 二、响应头：各形态该带什么
 * ------------------------------------------------------------------ */

const HEADERS_SSE = {
  'Content-Type': 'text/event-stream; charset=utf-8',
  'Cache-Control': 'no-cache, no-transform',
  /* 关掉反代缓冲，否则「流式」会变成「攒完一起发」 */
  'X-Accel-Buffering': 'no',
  'X-Agent-Protocol': 'sse/agui',
}
const HEADERS_NDJSON = {
  'Content-Type': 'application/x-ndjson; charset=utf-8',
  'Cache-Control': 'no-cache, no-transform',
  'X-Accel-Buffering': 'no',
  'X-Agent-Protocol': 'ndjson/a2ui',
}
const HEADERS_JSON = { 'Content-Type': 'application/json; charset=utf-8', 'X-Agent-Protocol': 'json/answer' }
const HEADERS_DATA = { 'Content-Type': 'application/json; charset=utf-8', 'X-Agent-Protocol': 'json/datasets' }
const HEADERS_MARKDOWN = { 'Content-Type': 'text/markdown; charset=utf-8' }
const HEADERS_CATALOG = { 'Content-Type': 'application/json; charset=utf-8', 'X-Agent-Protocol': 'json/catalog' }

/* ------------------------------------------------------------------ *
 * 三、把请求翻成响应计划
 * ------------------------------------------------------------------ */

/**
 * 后端「自己决定形态」时的路由规则（和真项目里的路由层一样，只是简化版）。
 * @param {string} input 用户输入
 * @returns {'agui'|'a2ui'|'answer'} 形态
 */
export function pickMode(input) {
  const text = String(input || '')
  /* 要填表 / 要看板 / 要对比：给界面更合适（结构化输入输出） */
  if (/报销|填|表单|审批|申请|清单|看板|对比|库存|OKR|入职|推文|回复|候选人/.test(text)) return 'a2ui'
  /* 要排查 / 要看过程：给事件流更合适（要看到步骤和工具） */
  if (/为什么|排查|定位|分析|步骤|流程|复盘|整理|评审|审查|补货|签收|合同/.test(text)) return 'agui'
  /* 其余：只给内容最省事 */
  return 'answer'
}

/**
 * 解析 mock URL。
 * @param {string} raw 原始地址（mock://xxx 或 /mock/xxx）
 * @returns {{key: string, params: URLSearchParams}} 端点键与查询参数
 */
export function parseMockUrl(raw) {
  const u = new URL(String(raw || ''), 'http://mock.local')
  const key = u.protocol === 'mock:'
    ? `${u.host}${u.pathname}`.replace(/\/+$/, '')
    : u.pathname.replace(/^\/+/, '').replace(/^mock\//, '').replace(/\/+$/, '')
  return { key: key || 'auto', params: u.searchParams }
}

/**
 * 把一次请求翻成一份响应计划。
 *
 * @param {string} url 请求地址
 * @param {object} [body] 请求体（agentClient 发的是 { input, output, threadId, runId, ... }）
 * @returns {{status: number, headers: object, ttfb: number, chunks: Array, hang?: boolean, noBody?: boolean}}
 *   响应计划
 */
export function resolveMockSpec(url, body = {}) {
  const endpoint = findEndpoint(url)
  if (!endpoint) {
    return {
      status: 404,
      headers: HEADERS_JSON,
      ttfb: 20,
      chunks: [{ text: JSON.stringify({ error: 'unknown mock endpoint', url: String(url) }), delay: 0 }],
    }
  }

  { const _t = traceLine('B', `后端·路由分发：findEndpoint('${String(url)}') → 命中端点 ${endpoint.id}（kind=${endpoint.kind}）`); if (_t) console.log(..._t) }

  const input = String(body?.input || MOCK_INPUT)
  const profile = TRANSPORT_PROFILES[endpoint.profile] || TRANSPORT_PROFILES.standard
  const { ttfb = 70, gap = 14, splitEvery = 2, heartbeatEvery = 5, cutRatio = 0 } = profile
  const inject = profile.inject || []
  const injectEvery = profile.injectEvery || 0
  const common = { gap, splitEvery, heartbeatEvery, cutRatio, injectEvery, inject }

  /* 挂死 / 空 body：先把这两个特殊档位挡掉，后面就能安心按形态分发 */
  if (profile.hang) return { status: 200, headers: HEADERS_SSE, ttfb: 0, chunks: [], hang: true }
  if (profile.noBody) return { status: 200, headers: HEADERS_JSON, ttfb, chunks: [], noBody: true }

  /**
   * 应用档位对响应头的改写（谎报 ct / 去掉协议声明）。
   * @param {object} headers 原始头
   * @returns {object} 改写后的头
   */
  const applyHeaders = (headers) => {
    const out = { ...headers, ...(profile.overrideHeaders || {}) }
    if (profile.dropDeclared) delete out['X-Agent-Protocol']
    return out
  }

  /* 自适应端点：先决定给哪种形态，再按那个形态算 */
  if (endpoint.kind === 'auto') {
    const asked = String(body?.output || '').toLowerCase()
    const mode = ['agui', 'a2ui', 'answer'].includes(asked) ? asked : pickMode(input)
    const target = mode === 'a2ui' ? 'mock://a2ui' : mode === 'agui' ? 'mock://agui' : 'mock://answer'
    const inner = resolveMockSpec(target, body)
    return { ...inner, ttfb: ttfb || inner.ttfb }
  }

  switch (endpoint.kind) {
    /* ---------- AG-UI 事件流 ---------- */
    case 'agui': {
      const fixture = AGUI_FIXTURES[endpoint.fixture] || AGUI_FIXTURES.support
      return {
        status: 200,
        headers: applyHeaders(HEADERS_SSE),
        ttfb,
        chunks: sseChunks(fixture.events, {
          ...common,
          /* 断流时不能发 [DONE]，否则前端会以为「正常结束」 */
          done: cutRatio <= 0,
        }),
      }
    }

    /* ---------- A2UI 界面消息 ---------- */
    case 'a2ui': {
      const fixture = A2UI_FIXTURES[endpoint.fixture] || A2UI_FIXTURES.expense
      return {
        status: 200,
        headers: applyHeaders(HEADERS_NDJSON),
        ttfb,
        chunks: ndjsonChunks(fixture.messages, { gap }),
      }
    }

    /* ---------- 语义 answer ---------- */
    case 'answer':
      return {
        status: 200,
        headers: applyHeaders(HEADERS_JSON),
        ttfb,
        chunks: jsonChunks(pickAnswerSample(input) || ANSWER_DEFAULT, { gap }),
      }

    /* ---------- 纯文本 ---------- */
    case 'markdown':
      return {
        status: 200,
        headers: applyHeaders(HEADERS_MARKDOWN),
        ttfb,
        chunks: textChunks(MARKDOWN_SAMPLE, gap),
      }

    /* ---------- 目录接口：页面 chips / 案例库 / 场景脚本 / 端点清单 ---------- */
    case 'catalog':
      return {
        status: 200,
        headers: applyHeaders(HEADERS_CATALOG),
        ttfb,
        chunks: jsonChunks(buildCatalogPayload(), { gap }),
      }

    /* ---------- Agent 推理：服务端生成答案，按 output 编码成协议 ---------- */
    case 'agent': {
      const asked = String(body?.output || '').toLowerCase()
      const output = ['a2ui', 'answer', 'markdown', 'turn', 'resume', 'auto'].includes(asked) ? asked : 'agui'
      const scope = (output === 'a2ui' || body?.scope === 'a2ui') ? 'a2ui' : 'agui'

      /* HITL 续跑：前端把决策 id + 用户填的表单上下文送回来，服务端补发第二段剧本。
         context 只含「用户在界面上填的值」（杯型 / 甜度 / 备注…），不含业务规则 —— 规则仍只在后端。 */
      if (output === 'resume') {
        const extra = resumeAgent(body?.caseId, body?.decision, {
          scope, threadId: body?.threadId, runId: body?.runId,
          surfaceId: body?.surfaceId, offset: Number(body?.offset) || 0,
          context: body?.context || {},
        })
        return {
          status: 200,
          headers: applyHeaders(HEADERS_JSON),
          ttfb,
          chunks: jsonChunks({ ok: true, ...extra }, { gap }),
        }
      }

      const turn = runAgent(input, {
        scope,
        threadId: body?.threadId,
        runId: body?.runId,
        surfaceId: body?.surfaceId,
      })
      { const _t = traceLine('B', `后端·编码协议：runAgent 已产出回合（下面就是后端真实产出的数据，按 output=${output} 序列化出去）`, turn); if (_t) console.log(..._t) }
      /* 权威 threadId 随响应一起回传：客户端手里那个可能已过期，以服务端这个为准 */
      const withThread = (base) => applyHeaders({ ...base, 'X-Agent-Thread': turn.threadId })
      if (output === 'a2ui') {
        return {
          status: 200,
          headers: withThread(HEADERS_NDJSON),
          ttfb,
          chunks: ndjsonChunks(turn.messages.map((m) => m.msg), { gap }),
        }
      }
      /* 回合剧本：一次 JSON 给齐答案 + 帧表 + 界面消息（回放 / 调试模式用） */
      if (output === 'turn') {
        return {
          status: 200,
          headers: withThread(HEADERS_JSON),
          ttfb,
          chunks: jsonChunks({ ok: true, ...turn }, { gap }),
        }
      }
      if (output === 'answer' || output === 'markdown') {
        return {
          status: 200,
          headers: withThread(HEADERS_JSON),
          ttfb,
          /* 信封摊平：answer 的字段直接铺在最外层（与 mock://answer 的形状一致，
             前端判别时才能认出这是 answer 负载），会话 / 运行 / 界面三个 id 一并回传。 */
          chunks: jsonChunks({
            ...turn.answer,
            layer: turn.layer,
            caseId: turn.caseId,
            threadId: turn.threadId,
            runId: turn.runId,
            surfaceId: turn.surfaceId,
            scope: turn.scope,
          }, { gap }),
        }
      }
      /* AG-UI：把服务端编好的帧表按 SSE 逐事件下发（前端只归约，不生成） */
      return {
        status: 200,
        headers: withThread(HEADERS_SSE),
        ttfb,
        chunks: sseChunks(turn.frames.map((f) => f.event), {
          ...common,
          done: cutRatio <= 0,
        }),
      }
    }

    /* ---------- 会话申请：下发 threadId ----------
     * 真实产品里这是 POST /api/agent/session：前端开启一段对话时先要一个 id，
     * 之后每一轮请求都带着它回来，服务端据此把上下文串起来。
     * 客户端可以带上上次拿到的 id 想续用；服务端认识就复用，不认识就发新的，
     * 并且在响应头 X-Agent-Thread 里回传权威值。 */
    case 'session': {
      const opened = openSession({ resume: body?.threadId || body?.resume, scope: body?.scope })
      { const _t = traceLine('B', `后端·会话申请：${opened.created ? '新建' : '复用'}会话 threadId=${opened.threadId}${body?.threadId && opened.created ? '（客户端带来的 id 已失效，重新下发）' : ''}`, opened.session); if (_t) console.log(..._t) }
      return {
        status: 200,
        headers: applyHeaders({ ...HEADERS_JSON, 'X-Agent-Thread': opened.threadId }),
        ttfb,
        chunks: jsonChunks({ ok: true, ...opened.session, created: opened.created }, { gap }),
      }
    }

    /* ---------- 会话列表 / 历史记录 ----------
     * 真实产品里这是会话中心的一组接口：
     *   GET  /api/agent/sessions?scope=agui   → 历史会话列表（侧栏渲染）
     *   GET  /api/agent/sessions/:id/messages  → 某段会话的完整对话记录
     *   PATCH /api/agent/sessions/:id          → 重命名
     *   DELETE /api/agent/sessions/:id        → 删除
     * 本仓库用一个端点 + body 里的 action 区分，避免为演示铺四个端点。
     * 注意：会话 id 仍然由服务端分配与校验，前端只是把 id 原样带回来。 */
    case 'sessions': {
      const action = String(body?.action || 'list')
      const scope = body?.scope === 'a2ui' ? 'a2ui' : 'agui'
      if (action === 'history') {
        const history = getSessionHistory(body?.threadId)
        if (!history) {
          return {
            status: 404,
            headers: HEADERS_JSON,
            ttfb,
            chunks: jsonChunks({ ok: false, error: '会话不存在或已过期' }, { gap }),
          }
        }
        return {
          status: 200,
          headers: HEADERS_JSON,
          ttfb,
          chunks: jsonChunks({ ok: true, ...history }, { gap }),
        }
      }
      if (action === 'rename') {
        const renamed = renameSession(body?.threadId, body?.title)
        if (!renamed) {
          return {
            status: 404,
            headers: HEADERS_JSON,
            ttfb,
            chunks: jsonChunks({ ok: false, error: '会话不存在' }, { gap }),
          }
        }
        return {
          status: 200,
          headers: HEADERS_JSON,
          ttfb,
          chunks: jsonChunks({ ok: true, ...renamed }, { gap }),
        }
      }
      if (action === 'delete') {
        const deleted = deleteSession(body?.threadId)
        return {
          status: 200,
          headers: HEADERS_JSON,
          ttfb,
          chunks: jsonChunks({ ok: true, deleted, threadId: body?.threadId || null }, { gap }),
        }
      }
      /* 默认：列出会话（侧栏的历史列表） */
      const sessions = listSessions(scope)
      { const _t = traceLine('B', `后端·会话列表：scope=${scope} 共 ${sessions.length} 段会话`); if (_t) console.log(..._t) }
      return {
        status: 200,
        headers: HEADERS_JSON,
        ttfb,
        chunks: jsonChunks({ ok: true, scope, sessions }, { gap }),
      }
    }

    /* ---------- 业务数据（图表 / 文案里的数字都从这里来） ---------- */
    case 'datasets': {
      const one = endpoint.fixture ? DATASETS[endpoint.fixture] : null
      const payload = one
        ? { dataset: one, stamp: DATASET_STAMP }
        : { datasets: DATASETS, stamp: DATASET_STAMP }
      return {
        status: 200,
        headers: applyHeaders(HEADERS_DATA),
        ttfb,
        chunks: jsonChunks(payload, { gap }),
      }
    }

    /* ---------- 运营数据：四个业务域各一份（11/13 新增案例共用） ----------
     * 真实产品里 /api/ops 与 /api/metrics 是两个服务（见 BE-07），
     * 前端拿到的形状由后端定，前端不能因为「字段长这样」就自己拼一份。 */
    case 'ops':
      return {
        status: 200,
        headers: applyHeaders(HEADERS_DATA),
        ttfb,
        chunks: jsonChunks({ datasets: OPS_DATASETS, domains: BUSINESS_DOMAINS, stamp: DATASET_STAMP }, { gap }),
      }

    /* ---------- 错误响应 ---------- */
    case 'error': {
      const err = HTTP_ERRORS[endpoint.fixture] || HTTP_ERRORS[500]
      return {
        status: err.status,
        headers: { ...HEADERS_JSON },
        ttfb,
        chunks: [{ text: JSON.stringify(err.body), delay: 0 }],
      }
    }

    default:
      return {
        status: 500,
        headers: HEADERS_JSON,
        ttfb: 20,
        chunks: [{ text: JSON.stringify({ error: 'endpoint kind not implemented', kind: endpoint.kind }), delay: 0 }],
      }
  }
}

/**
 * 把某个端点的完整响应摊平成文本（文档 / 对照 / 单测断言用）。
 * 别人要照着你这份 mock 实现真后端时，看这个最直接。
 *
 * @param {string} url 端点地址
 * @param {object} [body] 请求体
 * @returns {string} 完整响应文本（不含分块）
 */
export function previewMockBody(url, body = {}) {
  const spec = resolveMockSpec(url, body)
  return spec.chunks.map((c) => c.text).join('')
}
