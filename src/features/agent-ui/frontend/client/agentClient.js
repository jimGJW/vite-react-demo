/**
 * 【FE-03 · 前端学习注意点：transport 与 payload 是两个正交维度】
 * 现象：判别结果永远是一对值，如 sse/agui、ndjson/a2ui、json/answer；
 *       transport 回答「字节怎么传」，payload 回答「字节里装什么」。
 * 为什么：把两者揉成一个 format 字符串，遇到「text/plain 里其实是 SSE」
 *       或「JSON 里装的是 A2UI 消息」就无法表达，只能到处打补丁。
 * 判断标准：先定 transport，再定 payload；判据优先级固定为
 *       后端声明头 > Content-Type > 首块嗅探 > 兜底，且 by 字段可追溯。
 * 真项目等价物：网关的 Content-Type 与业务协议头；网关改写 ct 是真实事故。
 * 关联守卫：agent-client.test.mjs 的 resolveFormat / sniff-over-ct 用例组。
 */

/**
 * agentClient.js · 后端接入层：怎么问、回来的到底是什么、各自喂给谁
 * ===================================================================
 * 前面所有演示都是「前端本地生成答案」。换成真后端时，工程量不在发请求，
 * 而在**回答回来那一刻要判断三件事**：
 *
 *   1. 我问的是哪种格式？（内容协商：Accept / X-Agent-Output / body.output）
 *   2. 回来的字节是什么传输形态？（SSE 分块 / NDJSON 逐行 / 一次性 JSON / 纯文本）
 *   3. 字节里装的是哪种负载？（AG-UI 事件 / A2UI 界面消息 / 语义 answer / Markdown）
 *
 * 最容易犯的错是把第 2 和第 3 当成一件事 —— 它们是**正交**的：
 *
 *   transport（怎么传）        payload（传的是什么）        典型组合
 *   ------------------------   --------------------------   ---------------------------
 *   sse  文本分块 + 空行分隔    agui 事件对象               官方 AG-UI 形态，最常见
 *   sse                        a2ui 界面消息               A2UI 也能塞进 SSE，照样能跑
 *   ndjson 一行一个 JSON       a2ui 界面消息               A2UI 官方推荐形态
 *   ndjson                     agui 事件对象               等价于 SSE，只是少了重连语义
 *   json  整体一次性返回        answer 语义答案             最省事的后端：只吐内容不吐协议
 *   json                       a2ui 消息数组               一次成型（适合短界面）
 *   text                       markdown                   最原始：模型直接吐文本
 *
 * 因为正交，判别必须**分两步**：先定 transport（决定怎么切字节），再定 payload（决定喂哪个归约器）。
 * 本文件就是这两步 + 分派：
 *
 *   字节流 ──▶ [1] 定 transport ──▶ [2] 切出条目 ──▶ [3] 定 payload ──▶ 归约器
 *                │                                        │
 *                ├ Content-Type                            ├ 顶层键（createSurface / type / text）
 *                ├ 首块嗅探（网关常把 ct 写错）              └ 条目内容
 *                └ 都判不出 → 按 json 赌一把
 *
 * 第三种 payload（answer / markdown）是**最值得抄的一种接法**：
 * 后端只吐「内容」，由前端用 toAguiFrames / toA2uiMessages 现场转成事件流或界面 ——
 * 一份后端同时喂两个页面，后端团队不用实现两套协议。本仓库 backend/agent 就是这个角色，
 * 只不过生成 answer 的地方从「本地规则」换成了「HTTP 响应」。
 *
 * 约定：本文件不碰 React、不碰 window，fetch 可注入，可被 Node 单测直接跑。
 */
import { AGUI_EVENT_TYPES, applyAgUiEvent, createRunState } from '../protocol/aguiEvents.js'
import { applyA2uiMessage, createSurfaceStore } from '../protocol/a2uiMessages.js'
import { createSseDecoder } from '../protocol/aguiTransport.js'
import { toAguiFrames, toA2uiMessages } from '@/features/agent-ui/shared/encoder.js'
export { isMockUrl as isMockEndpoint } from './mockUrl.js'

/* ------------------------------------------------------------------ *
 * 一、两个正交维度
 * ------------------------------------------------------------------ */

/** 传输形态：字节怎么从后端走到前端 */
export const TRANSPORT = Object.freeze({
  SSE: 'sse',        // text/event-stream：`data: {...}` + 空行
  NDJSON: 'ndjson',  // application/x-ndjson：一行一个 JSON
  JSON: 'json',      // application/json：整体一次性
  TEXT: 'text',      // text/plain / text/markdown：就是一段文字
})

/** 负载形态：字节里装的是什么语义 */
export const PAYLOAD = Object.freeze({
  AGUI: 'agui',
  A2UI: 'a2ui',
  ANSWER: 'answer',
  MARKDOWN: 'markdown',
  UNKNOWN: 'unknown',
})

/** 前端想要什么（内容协商里的 output，决定 Accept 与二次分发目标） */
export const OUTPUT = Object.freeze({
  AUTO: 'auto',     // 后端给什么就渲染什么（默认）
  AGUI: 'agui',     // 要事件流（要工具卡 / 步骤 / 状态补丁）
  A2UI: 'a2ui',     // 要界面描述（要表单 / 表格 / 按钮）
  ANSWER: 'answer', // 只要语义答案，前端自己决定渲染成什么
})

/** 各 transport 对应的 Accept 片段（内容协商用，q 值决定优先级） */
const ACCEPT_BY_OUTPUT = Object.freeze({
  auto: 'text/event-stream, application/x-ndjson, application/json;q=0.9, text/markdown;q=0.5',
  agui: 'text/event-stream, application/x-ndjson;q=0.8, application/json;q=0.5',
  a2ui: 'application/x-ndjson, text/event-stream;q=0.8, application/json;q=0.7',
  answer: 'application/json, text/markdown;q=0.6, text/plain;q=0.5',
})

/* ------------------------------------------------------------------ *
 * 二、负载判别（第二步用）
 * ------------------------------------------------------------------ */

/** A2UI 两代信封的顶层键（v0.8 / v0.9 / v1.0 都在内） */
const A2UI_ENVELOPE_KEYS = Object.freeze([
  'createSurface', 'beginRendering',
  'updateComponents', 'surfaceUpdate',
  'updateDataModel', 'dataModelUpdate',
  'deleteSurface',
])

/** 常见后端包装字段：数组可能被包一层，别急着当成「未知对象」 */
const WRAPPER_KEYS = Object.freeze(['events', 'messages', 'data', 'items', 'payload', 'content'])

/* 对外保留 isMockEndpoint 这个别名（两个页面已在用），实现交给 mockUrl.js 唯一真源。 */

/**
 * 从可能的包装里取出条目数组。
 * @param {any} value 原始值
 * @returns {Array|null} 条目数组（不是数组形态则 null）
 */
export function unwrapItems(value) {
  if (Array.isArray(value)) return value
  if (!value || typeof value !== 'object') return null
  for (const key of WRAPPER_KEYS) {
    if (Array.isArray(value[key])) return value[key]
  }
  return null
}

/**
 * 判别递归深度上限。后端极端畸形数据（深层嵌套数组 / 自引用）不能把整条流炸掉 ——
 * 本文件的原则是「未知条目只计数，绝不抛错」。超限即当作 UNKNOWN 兜底。
 * 32 层远大于任何合法协议信封的嵌套（事件数组包一层、answer.text 数组一层）。
 */
const PAYLOAD_MAX_DEPTH = 32

/** 判别单条负载的内部实现，带深度与循环保护。公开入口 detectPayload 保持单参数签名。 */
function detectPayloadInner(value, depth, seen) {
  if (typeof value === 'string') return { payload: PAYLOAD.MARKDOWN, hint: '字符串' }
  if (!value || typeof value !== 'object') return { payload: PAYLOAD.UNKNOWN, hint: '非对象' }
  /* 深度超限或回到已访问过的容器（循环引用）→ 安全兜底，不递归、不抛错 */
  if (depth >= PAYLOAD_MAX_DEPTH || seen.has(value)) {
    return { payload: PAYLOAD.UNKNOWN, hint: '嵌套过深或循环引用' }
  }

  const items = unwrapItems(value)
  if (items) {
    if (items.length === 0) return { payload: PAYLOAD.UNKNOWN, hint: '空数组' }
    /* 把当前容器加入访问链，递归完再移除：只拦「祖先链上的循环」，
       不影响同一层多个兄弟元素复用同一个对象引用（那是合法数据）。 */
    seen.add(value)
    /* 以首条为准，hint 也取自首条。单次遍历：首条只判别一次，其余逐条比对，
       发现混型立即短路 —— 避免旧写法把 items[0] 递归两遍、且必须走完 some 回调。 */
    const first = detectPayloadInner(items[0], depth + 1, seen)
    let mixed = false
    for (let i = 1; i < items.length; i += 1) {
      if (detectPayloadInner(items[i], depth + 1, seen).payload !== first.payload) {
        mixed = true
        break
      }
    }
    seen.delete(value)
    /* 数组里混了两种协议说明后端拼错了：以首条为准，但把话说明白 */
    return { payload: first.payload, hint: mixed ? `${first.hint}（数组内混型）` : `数组首项 ${first.hint}` }
  }

  const type = value.type
  if (typeof type === 'string' && AGUI_EVENT_TYPES.includes(type)) {
    return { payload: PAYLOAD.AGUI, hint: `事件 type=${type}` }
  }
  /* 未来新增的 AG-UI 事件（大小写 + 下划线风格）也算 AG-UI，别当成未知 */
  if (typeof type === 'string' && /^[A-Z][A-Z0-9_]{2,}$/.test(type)) {
    return { payload: PAYLOAD.AGUI, hint: `事件 type=${type}（未登记类型）` }
  }
  for (const key of A2UI_ENVELOPE_KEYS) {
    if (Object.prototype.hasOwnProperty.call(value, key)) {
      return { payload: PAYLOAD.A2UI, hint: `A2UI 信封 ${key}` }
    }
  }
  if (Array.isArray(value.text) || typeof value.text === 'string') {
    return { payload: PAYLOAD.ANSWER, hint: 'answer.text' }
  }
  if (value.intent && typeof value.intent === 'object') {
    return { payload: PAYLOAD.ANSWER, hint: 'answer.intent' }
  }
  if (Array.isArray(value.choices) || value.object === 'chat.completion') {
    return { payload: PAYLOAD.ANSWER, hint: 'OpenAI 兼容响应' }
  }
  return { payload: PAYLOAD.UNKNOWN, hint: '无已知特征键' }
}

/**
 * 判断单个对象是哪种负载。
 * 判别顺序不能换：先看 AG-UI 的 `type`（最不容易误判），再看 A2UI 信封键，
 * 最后才看 `text` / `intent` —— 因为 answer 的字段最通用，放前面会吃掉别人。
 *
 * @param {any} value 解析后的 JSON 值
 * @returns {{payload: string, hint: string}} 负载类型与判据
 */
export function detectPayload(value) {
  return detectPayloadInner(value, 0, new Set())
}

/* ------------------------------------------------------------------ *
 * 三、传输判别（第一步用）
 * ------------------------------------------------------------------ */

/**
 * Content-Type → transport。注意这里**只做提示，不做最终裁决**：
 * 线上不少网关把 SSE 写成 text/plain，把 ndjson 写成 application/json。
 * @param {string} contentType 响应头
 * @returns {{transport: string, by: string}|null} 提示（认不出则 null）
 */
export function transportFromContentType(contentType) {
  const ct = String(contentType || '').toLowerCase()
  if (!ct) return null
  if (ct.includes('text/event-stream')) return { transport: TRANSPORT.SSE, by: 'content-type' }
  if (ct.includes('x-ndjson') || ct.includes('jsonl') || ct.includes('ndjson')) {
    return { transport: TRANSPORT.NDJSON, by: 'content-type' }
  }
  if (ct.includes('application/json')) return { transport: TRANSPORT.JSON, by: 'content-type' }
  if (ct.includes('text/markdown') || ct.includes('text/plain')) {
    return { transport: TRANSPORT.TEXT, by: 'content-type' }
  }
  return null
}

/**
 * 解析响应头里的自定义协议声明（有的后端直接告诉你，最省事也最可靠）。
 * @param {string} declared `X-Agent-Protocol: sse/agui` 之类
 * @returns {{transport?: string, payload?: string, by: string}|null} 提示
 */
export function parseDeclaredProtocol(declared) {
  const raw = String(declared || '').trim().toLowerCase()
  if (!raw) return null
  const [left, right] = raw.split('/')
  const transports = Object.values(TRANSPORT)
  const payloads = Object.values(PAYLOAD)
  const out = { by: 'header' }
  if (transports.includes(left)) out.transport = left
  if (payloads.includes(right)) out.payload = right
  if (!out.transport && payloads.includes(left)) out.payload = left
  return out.transport || out.payload ? out : null
}

/**
 * 从文本开头猜负载（JSON 与 SSE 的 `data:` 体共用同一套特征）。
 * @param {string} text 开头片段
 * @returns {string|null} PAYLOAD 之一（认不出返回 null）
 */
function guessPayloadFromHead(text) {
  const head200 = String(text || '').slice(0, 200)
  if (/"(createSurface|beginRendering|surfaceUpdate|updateComponents|dataModelUpdate|deleteSurface)"\s*:/.test(head200)) {
    return PAYLOAD.A2UI
  }
  if (/"type"\s*:\s*"/.test(head200)) return PAYLOAD.AGUI
  if (/"text"\s*:/.test(head200) || /"intent"\s*:/.test(head200)) return PAYLOAD.ANSWER
  return null
}

/**
 * 首块嗅探：Content-Type 不可信时的兜底。
 * 返回 null 表示「信息还不够，再等等」—— 关键：**不能见一个字节就下结论**，
 * 后端第一块可能只有 `d` 或 `{`，过早判定会把整条流毁掉。
 *
 * @param {string} head 已读到的开头片段
 * @returns {{transport: string, payload?: string, by: string}|null} 提示
 */
export function sniffHead(head) {
  const s = String(head || '').replace(/^\uFEFF/, '').trimStart()
  if (!s) return null

  /* SSE：注释心跳、event:、data: 三种开头。
     顺手从第一个 data: 的体里猜负载 —— 首块通常已经带着 RUN_STARTED，不用等第二条。 */
  if (s.startsWith(':') || s.startsWith('event:') || s.startsWith('data:')) {
    const dataLine = s.split('\n').find((line) => line.startsWith('data:'))
    const payload = dataLine ? guessPayloadFromHead(dataLine.slice(5)) : null
    return payload ? { transport: TRANSPORT.SSE, payload, by: 'sniff' } : { transport: TRANSPORT.SSE, by: 'sniff' }
  }

  if (s.startsWith('{') || s.startsWith('[')) {
    const payload = guessPayloadFromHead(s)
    if (payload) return { transport: TRANSPORT.JSON, payload, by: 'sniff' }
    /* 一行一个 JSON 的特征：出现「闭合花括号 + 换行 + 开花括号」 */
    if (/\}\s*\n\s*\{/.test(s)) return { transport: TRANSPORT.NDJSON, by: 'sniff' }
    /* 攒够 32 字节还认不出，先当整体 JSON（结束后再 parse，parse 失败会降级为文本） */
    if (s.length >= 32) return { transport: TRANSPORT.JSON, by: 'sniff' }
    return null
  }

  /* 纯文本：给中文留点余量，几个字判不出是不是 Markdown */
  if (s.startsWith('#') || s.startsWith('>') || s.startsWith('---') || s.startsWith('* ')) {
    return { transport: TRANSPORT.TEXT, payload: PAYLOAD.MARKDOWN, by: 'sniff' }
  }
  if (s.length >= 24) return { transport: TRANSPORT.TEXT, payload: PAYLOAD.MARKDOWN, by: 'sniff' }
  return null
}

/**
 * 定传输形态：显式声明 > Content-Type / 首块嗅探（谁更可信看情况）> 按 JSON 赌。
 * 这一层单独抽出来，是因为它**能脱离网络单测** —— 判别写错是接后端最常见的 bug。
 *
 * 三处容易写错的地方，这里都踩过了：
 *   1. **两个都认得出且一致** —— 最省事，直接合并（ct 定传输、嗅探补 payload）；
 *   2. **ct 说文本、首块却是 `data:` / `{`** —— 这是线上最常见的「网关改写 ct」，
 *      必须**信内容不信头**，否则整条 SSE 会被当纯文本塞进气泡，一个字都不会流；
 *   3. **反过来的冲突（头说 SSE、首块像文本）** 要信头：首块可能只是慢，别急着降级。
 *
 * @param {object} input
 * @param {string} [input.declared] 响应头 X-Agent-Protocol
 * @param {string} [input.contentType] 响应头 Content-Type
 * @param {string} [input.head] 已读到的开头片段
 * @returns {{transport: string, payload: string, by: string}} 判别结果
 */
export function resolveFormat({ declared, contentType, head } = {}) {
  /* 1. 后端显式声明：最权威，直接采信 */
  const byHeader = parseDeclaredProtocol(declared)
  if (byHeader?.transport) {
    return { transport: byHeader.transport, payload: byHeader.payload || PAYLOAD.UNKNOWN, by: 'header' }
  }

  const byType = transportFromContentType(contentType)
  const bySniff = sniffHead(head)
  const headerPayload = byHeader?.payload || PAYLOAD.UNKNOWN

  if (!byType && !bySniff) return { transport: TRANSPORT.JSON, payload: headerPayload, by: 'fallback' }
  if (!byType) return { transport: bySniff.transport, payload: bySniff.payload || headerPayload, by: 'sniff' }
  if (!bySniff) return { transport: byType.transport, payload: headerPayload, by: 'content-type' }

  /* 2. 一致：合并（ct 定传输、嗅探补 payload，ct 经常不带 payload 信息） */
  if (byType.transport === bySniff.transport) {
    return {
      transport: byType.transport,
      payload: bySniff.payload || headerPayload,
      by: bySniff.payload ? 'content-type+sniff' : 'content-type',
    }
  }

  /* 3. ct 说文本、内容明显是结构化数据：网关改写，信内容 */
  if (byType.transport === TRANSPORT.TEXT && bySniff.transport !== TRANSPORT.TEXT) {
    return { transport: bySniff.transport, payload: bySniff.payload || headerPayload, by: 'sniff-over-ct' }
  }

  /* 4. 其余冲突：信 ct，嗅探只用来补 payload（首块可能还没到实质内容） */
  return { transport: byType.transport, payload: bySniff.payload || headerPayload, by: 'content-type' }
}

/* ------------------------------------------------------------------ *
 * 四、把「一段文字」补成完整 answer（回落时用）
 * ------------------------------------------------------------------ */

/**
 * 把后端直接吐的 Markdown / 纯文本包成一份最小可渲染的 answer。
 * 目的不是替代真 answer，而是**保证任何形态都能出界面** —— 不能因为后端偷懒就白屏。
 *
 * @param {string} text 文本
 * @param {string} [title] 标题
 * @returns {object} answer 形状（缺字段但结构合法）
 */
export function answerFromText(text, title = '回答') {
  const body = String(text || '').trim()
  const paragraphs = body.split(/\n{2,}/).map((s) => s.trim()).filter(Boolean)
  return {
    input: '',
    intent: { id: 'backend_text', zh: '后端文本' },
    title,
    steps: ['接收回答'],
    tool: null,
    text: paragraphs.length > 0 ? paragraphs : ['（后端返回了空内容）'],
    state: { source: 'backend' },
    artifacts: [{ kind: 'markdown', id: 'art-backend-md', title, text: body }],
    ui: {
      kind: 'doc',
      title,
      sub: '后端直接返回的文本',
      body,
      tags: [{ text: '#backend', tone: 'default' }],
      actions: [{ name: 'copy_text', label: '复制', variant: 'primary' }],
    },
  }
}

/* ------------------------------------------------------------------ *
 * 五、客户端
 * ------------------------------------------------------------------ */

/** HTTP 状态 → 人话（接后端时最该有的一张表） */
function describeHttpError(status) {
  if (status === 401) return 'HTTP 401 未授权：检查 token 是否带上 / 是否过期'
  if (status === 403) return 'HTTP 403 无权限：这个账号不能调该 Agent'
  if (status === 404) return 'HTTP 404 端点不存在：确认路径与网关转发'
  if (status === 429) return 'HTTP 429 触发限流：需要退避重试或排队'
  if (status >= 500) return `HTTP ${status} 服务端错误：看后端日志，别在前端重试打爆`
  return `HTTP ${status}：请求未被接受`
}

/**
 * 组合超时与外部取消信号。
 * @param {AbortSignal} [signal] 外部信号
 * @param {number} timeoutMs 超时毫秒（<=0 不设）
 * @returns {{signal: AbortSignal, cleanup: Function, timedOut: Function}} 组合信号
 */
function combineSignal(signal, timeoutMs) {
  const controller = new AbortController()
  let timeoutHit = false
  const onAbort = () => controller.abort()
  if (signal) {
    if (signal.aborted) controller.abort()
    else signal.addEventListener('abort', onAbort, { once: true })
  }
  const timer = timeoutMs > 0
    ? setTimeout(() => {
      timeoutHit = true
      controller.abort()
    }, timeoutMs)
    : null
  return {
    signal: controller.signal,
    cleanup() {
      if (timer) clearTimeout(timer)
      if (signal) signal.removeEventListener('abort', onAbort)
    },
    timedOut: () => timeoutHit,
  }
}

/** 空结果骨架：所有分支都返回同一个形状，调用方不用写 if */
function emptyResult() {
  return {
    ok: false,
    status: 0,
    format: { transport: TRANSPORT.JSON, payload: PAYLOAD.UNKNOWN, by: 'none' },
    events: 0,
    messages: 0,
    /* 原始条目：界面要回放 / 逐行展示协议本身时用它（run 与 store 是归约后的结果，还原不回去） */
    eventList: [],
    messageList: [],
    unknown: 0,
    run: null,
    store: null,
    answer: null,
    text: '',
    wire: 'none',
    error: null,
  }
}

/**
 * 创建后端客户端。
 *
 * @param {object} options
 * @param {string} options.url Agent 端点
 * @param {object} [options.headers] 额外请求头（鉴权放这里）
 * @param {Function} [options.fetchImpl] 注入 fetch（单测 / 非浏览器环境）
 * @param {number} [options.timeoutMs=90000] 整体超时
 * @returns {{send: Function, inspect: Function}} 客户端
 */
export function createAgentClient({ url, headers = {}, fetchImpl, timeoutMs = 90000 } = {}) {
  /**
   * 发一次请求并按实际返回形态分派。
   *
   * @param {object} request
   * @param {string} [request.input] 用户那句话
   * @param {string} [request.output] 期望形态（OUTPUT 之一）
   * @param {string} [request.threadId] 会话 id（多轮复用）
   * @param {string} [request.runId] 本次运行 id
   * @param {Array} [request.history] 历史消息
   * @param {object} [request.state] 共享状态
   * @param {Array} [request.tools] 前端工具声明
   * @param {AbortSignal} [request.signal] 取消信号
   * @param {Function} [request.onEvent] 收到一个 AG-UI 事件（已定 payload 后才有）
   * @param {Function} [request.onMessage] 收到一条 A2UI 消息
   * @param {Function} [request.onAnswer] 收到一份语义 answer
   * @param {Function} [request.onFormat] 判别出格式后立即回调（界面可显示「后端按 X 回」）
   * @returns {Promise<object>} 运行结果
   */
  async function send(request = {}) {
    const result = emptyResult()
    const doFetch = fetchImpl || (typeof fetch === 'function' ? fetch : null)
    if (!doFetch) return { ...result, error: '当前环境没有 fetch' }
    if (!url) return { ...result, error: '未配置 Agent 端点 url' }

    const output = OUTPUT[String(request.output || '').toUpperCase()] || OUTPUT.AUTO
    const body = {
      /* 会话 id 只能来自后端：没拿到就空着，服务端会当场分配并在响应里回传。
         客户端自己编一个 id 发出去，等于假装自己有会话（FE-09）。 */
      threadId: request.threadId || '',
      /* runId 同理：由服务端分配（RUN_STARTED 会回传它） */
      runId: request.runId || '',
      /* 同时给两种后端字段风格：新版 input 字符串 / 官方 messages 数组 */
      input: String(request.input || ''),
      messages: (request.history || []).map((m) => ({ id: m.id, role: m.role, content: m.content })),
      state: request.state || {},
      tools: request.tools || [],
      /* 内容协商：告诉后端「我优先想要什么」，后端可降级，前端以实际为准 */
      output,
    }

    const combo = combineSignal(request.signal, timeoutMs)
    let res
    try {
      res = await doFetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: ACCEPT_BY_OUTPUT[output] || ACCEPT_BY_OUTPUT.auto,
          'X-Agent-Output': output,
          ...headers,
        },
        body: JSON.stringify(body),
        signal: combo.signal,
      })
    } catch (err) {
      combo.cleanup()
      const aborted = err?.name === 'AbortError'
      const error = aborted
        ? (combo.timedOut() ? `请求超时（${timeoutMs}ms）` : '已取消')
        : `连接失败：${err?.message || err}`
      return { ...result, error }
    }

    if (!res.ok) {
      combo.cleanup()
      const detail = await res.text().catch(() => '')
      return {
        ...result,
        status: res.status,
        error: `${describeHttpError(res.status)}${detail ? ` · ${detail.slice(0, 160)}` : ''}`,
      }
    }
    /* 没有 body（204 / 网关吞流）：明确报错，别让界面一直转圈 */
    if (!res.body) {
      combo.cleanup()
      return { ...result, status: res.status, error: 'HTTP 200 但没有响应体（网关可能吞掉了流）' }
    }

    result.status = res.status
    const contentType = res.headers?.get?.('content-type') || ''
    const declared = res.headers?.get?.('x-agent-protocol') || ''

    const reader = res.body.getReader()
    const textDecoder = new TextDecoder()
    let head = ''
    let format = null
    let pending = ''          // 已读但还没消费的文本
    const sse = createSseDecoder()
    let lineBuf = ''          // NDJSON 行缓冲
    let rawAll = ''           // TEXT 整体缓冲
    let run = createRunState(body.threadId)
    let store = createSurfaceStore()
    let answer = null
    const payloadSeen = new Set()

    /** 收到一个解析后的条目：按 payload 分派到对应归约器 */
    const consume = (item) => {
      const { payload } = detectPayload(item)
      payloadSeen.add(payload)
      if (payload === PAYLOAD.AGUI) {
        result.events += 1
        result.eventList.push(item)
        run = applyAgUiEvent(run, item)
        request.onEvent?.(item)
        return
      }
      if (payload === PAYLOAD.A2UI) {
        result.messages += 1
        result.messageList.push(item)
        store = applyA2uiMessage(store, item)
        request.onMessage?.(item)
        return
      }
      if (payload === PAYLOAD.ANSWER) {
        answer = item
        request.onAnswer?.(item)
        return
      }
      /* 未知条目：计数 + 原样留着，**绝不抛错** —— 后端多发一种事件不该把整条流炸掉 */
      result.unknown += 1
    }

    /** 定格式后回调一次，供界面显示「本次后端按 sse/agui 回」 */
    const decide = (nextFormat) => {
      if (format) return
      format = nextFormat
      result.format = nextFormat
      request.onFormat?.(nextFormat)
    }

    try {
      for (;;) {
        const { value, done } = await reader.read()
        if (done) break
        const chunk = textDecoder.decode(value, { stream: true })

        /* 阶段一：还没定 transport，先攒 head 嗅探。
           两个条件满足其一就能定：响应头给了明确形态（locked），或首块已能嗅出特征（guess）。
           都不满足就继续攒 —— 早一个字节下结论是接后端最常见的 bug。 */
        if (!format) {
          head += chunk
          const locked = transportFromContentType(contentType) || parseDeclaredProtocol(declared)
          if (!locked && !sniffHead(head)) continue
          decide(resolveFormat({ declared, contentType, head }))
          pending = head
          head = ''
        } else {
          pending += chunk
        }

        if (format.transport === TRANSPORT.SSE) {
          for (const evt of sse.push(pending)) consume(evt)
          pending = ''
        } else if (format.transport === TRANSPORT.NDJSON) {
          lineBuf += pending
          pending = ''
          let idx = lineBuf.indexOf('\n')
          while (idx !== -1) {
            const line = lineBuf.slice(0, idx).trim()
            lineBuf = lineBuf.slice(idx + 1)
            if (line) {
              try {
                consume(JSON.parse(line))
              } catch {
                result.unknown += 1
              }
            }
            idx = lineBuf.indexOf('\n')
          }
        } else {
          rawAll += pending
          pending = ''
        }
      }

      /* 流结束：把尾部收干净（少了这一步会丢最后一条事件，最典型的「最后一帧消失」） */
      const tail = textDecoder.decode()
      if (tail) {
        if (!format) head += tail
        else pending += tail
      }
      if (!format) decide(resolveFormat({ declared, contentType, head }))
      if (format.transport === TRANSPORT.SSE) {
        for (const evt of [...sse.push(head + pending), ...sse.flush()]) consume(evt)
      } else if (format.transport === TRANSPORT.NDJSON) {
        const rest = (lineBuf + pending).split('\n')
        lineBuf = ''
        for (const line of rest) {
          const trimmed = line.trim()
          if (!trimmed) continue
          try {
            consume(JSON.parse(trimmed))
          } catch {
            result.unknown += 1
          }
        }
      } else {
        rawAll += head + pending
        const text = rawAll.trim()
        if (text) {
          try {
            consume(JSON.parse(text))
          } catch {
            /* 不是 JSON 就是纯文本：包成 answer，保证有东西可渲染。
               这不算「未知负载」—— 纯文本是一种合法形态，不该计进 unknown。 */
            result.text = text
            answer = answerFromText(text)
            request.onAnswer?.(answer)
          }
        }
      }
    } catch (err) {
      const aborted = err?.name === 'AbortError'
      result.error = aborted
        ? (combo.timedOut() ? `请求超时（${timeoutMs}ms）` : '流已被取消')
        : `流读取中断：${err?.message || err}`
    } finally {
      combo.cleanup()
    }

    /* payload 汇总：以实际收到的最高优先者为准（同一流里混型时说明后端有问题） */
    const payload = payloadSeen.has(PAYLOAD.AGUI) ? PAYLOAD.AGUI
      : payloadSeen.has(PAYLOAD.A2UI) ? PAYLOAD.A2UI
        : payloadSeen.has(PAYLOAD.ANSWER) ? PAYLOAD.ANSWER
          : format?.payload || PAYLOAD.UNKNOWN
    result.format = { ...result.format, payload }

    /* 二次分发：后端只给了「内容」，前端按页面需要转成协议 */
    if (answer && (payload === PAYLOAD.ANSWER || payload === PAYLOAD.MARKDOWN)) {
      /* 服务端回传的 id 是权威值；它没给才退回本地兜底 */
      const bridgeThreadId = answer.threadId || body.threadId
      const bridgeRunId = answer.runId || body.runId
      if (output === OUTPUT.AGUI) {
        const frames = toAguiFrames(answer, { threadId: bridgeThreadId, runId: bridgeRunId })
        for (const frame of frames) {
          result.events += 1
          result.eventList.push(frame.event)
          run = applyAgUiEvent(run, frame.event)
          request.onEvent?.(frame.event)
        }
        result.format = { ...result.format, by: `${result.format.by}+local-bridge` }
      } else if (output === OUTPUT.A2UI) {
        /* surfaceId 同样是服务端给的；它没给才退到「未知」占位，
           不能拿 runId 拼一个 —— 那等于前端又自造了一个界面单元的身份 */
        const messages = toA2uiMessages(answer, {
          surfaceId: answer.surfaceId || 'surface_unknown', threadId: bridgeThreadId,
        })
        for (const item of messages) {
          result.messages += 1
          result.messageList.push(item.msg)
          store = applyA2uiMessage(store, item.msg)
          request.onMessage?.(item.msg)
        }
        result.format = { ...result.format, by: `${result.format.by}+local-bridge` }
      }
    }

    result.ok = !result.error
    /* 没有收到事件流就别给 run、没收到界面消息就别给 store ——
       让调用方用 null 判断「这次到底有没有流 / 有没有界面」，比塞个空对象清楚 */
    result.run = result.events > 0 ? run : null
    result.store = result.messages > 0 ? store : null
    /* 一个字节都没收到（超时 / 取消）时别硬凑一个 wire，否则界面会显示「json/unknown」误导人 */
    result.wire = result.format.by === 'none' ? 'none' : `${result.format.transport}/${result.format.payload}`
    result.answer = answer
    return result
  }

  /**
   * 只探测端点会按什么形态回（不消费业务数据）。
   * 接新后端时第一步就跑它：比读文档快，也比猜准。
   * @param {object} [probe] { input, output }
   * @returns {Promise<object>} 判别结果摘要
   */
  async function inspect(probe = {}) {
    const res = await send({ ...probe, output: probe.output || OUTPUT.AUTO, onEvent: null, onMessage: null, onAnswer: null })
    return {
      ok: res.ok,
      status: res.status,
      wire: res.wire,
      by: res.format.by,
      events: res.events,
      messages: res.messages,
      unknown: res.unknown,
      hasAnswer: Boolean(res.answer),
      error: res.error,
    }
  }

  return { send, inspect }
}

/**
 * 把判别结果翻成人话（界面提示 / 日志用）。
 * @param {{transport: string, payload: string, by: string}} format 判别结果
 * @returns {string} 例如「SSE 分块 · AG-UI 事件（依据 content-type+sniff）」
 */
export function describeFormat(format) {
  const names = {
    sse: 'SSE 分块',
    ndjson: 'NDJSON 逐行',
    json: '一次性 JSON',
    text: '纯文本',
  }
  const payloadNames = {
    agui: 'AG-UI 事件',
    a2ui: 'A2UI 界面消息',
    answer: '语义 answer',
    markdown: 'Markdown 文本',
    unknown: '未识别负载',
  }
  const byNames = {
    header: '后端声明',
    'content-type': 'Content-Type',
    'content-type+sniff': 'Content-Type + 首块嗅探',
    sniff: '首块嗅探',
    'sniff-over-ct': '首块嗅探（覆盖了错误的 Content-Type）',
    fallback: '兜底按 JSON',
    none: '未发起',
  }
  const f = format || {}
  const by = String(f.by || 'none')
  const bridged = by.includes('+local-bridge')
  const base = `${names[f.transport] || f.transport} · ${payloadNames[f.payload] || f.payload}`
  return `${base}（依据 ${byNames[by.replace('+local-bridge', '')] || by}${bridged ? '，前端转协议' : ''}）`
}
