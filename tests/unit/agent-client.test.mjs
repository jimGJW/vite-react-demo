/**
 * agentClient 单测：后端回答回来时怎么判、怎么分派
 * ===============================================================
 * 这里钉的是「接真后端时最容易翻车」的那几处，不是 happy path：
 *   · Content-Type 谎报（网关把 SSE 写成 text/plain）—— 只信 ct 就完蛋；
 *   · 一条 JSON 被切成两块发 —— 早一个字节下结论就丢整条流；
 *   · NDJSON 半行 —— 不缓冲就会 JSON.parse 失败，静默丢消息；
 *   · 后端只吐 answer —— 前端要能自己转成事件流 / 界面；
 *   · 未知条目 / 未知信封 —— 只计数，绝不抛错把流炸掉。
 *
 * fetch 全部注入，不联网；判别函数是纯函数，可以逐个矩阵点名。
 */
import { deepEq, eq, length, notEq, ok } from './harness.mjs'
import {
  OUTPUT, PAYLOAD, TRANSPORT,
  answerFromText, createAgentClient, describeFormat, detectPayload,
  parseDeclaredProtocol, resolveFormat, sniffHead, transportFromContentType, unwrapItems,
} from '../../src/features/agent-ui/frontend/client/agentClient.js'
import { encodeSseEvent } from '../../src/features/agent-ui/frontend/protocol/aguiTransport.js'
import { localThreadId, threadStorageKey } from '../../src/features/agent-ui/frontend/client/sessionClient.js'
import { buildAnswer } from '../../src/features/agent-ui/backend/agent/intents.js'
import { buildTurn } from '../../src/features/agent-ui/backend/agent/turn.js'
import { toA2uiMessages } from '../../src/features/agent-ui/shared/encoder.js'

/**
 * 造一个假 fetch：把 chunks 按顺序吐给 reader，模拟真实分块。
 * @param {object} options
 * @param {number} [options.status=200] HTTP 状态
 * @param {object} [options.headers] 响应头（键名大小写均可）
 * @param {Array<string>} [options.chunks] 分块内容
 * @param {boolean} [options.noBody] 是否没有 body（204 / 网关吞流）
 * @returns {Function} fetch 实现
 */
function mockFetch({ status = 200, headers = {}, chunks = [], noBody = false } = {}) {
  const lower = {}
  for (const [k, v] of Object.entries(headers)) lower[k.toLowerCase()] = v
  const encoder = new TextEncoder()
  return async () => {
    let i = 0
    return {
      ok: status >= 200 && status < 300,
      status,
      headers: {
        get: (name) => {
          const v = lower[String(name).toLowerCase()]
          return v === undefined ? null : v
        },
      },
      text: async () => chunks.join(''),
      body: noBody ? null : {
        getReader: () => ({
          read: async () => {
            if (i >= chunks.length) return { done: true, value: undefined }
            const value = encoder.encode(chunks[i])
            i += 1
            return { done: false, value }
          },
          cancel: async () => {},
        }),
      },
    }
  }
}

/** 把一段文本从中间切成两块，模拟 TCP 分片 */
function splitInTwo(text) {
  const mid = Math.max(1, Math.floor(text.length / 2))
  return [text.slice(0, mid), text.slice(mid)]
}

const AGUI_START = { type: 'RUN_STARTED', threadId: 'thr_t', runId: 'run_t' }

export default [
  ['传输判别：Content-Type 六种写法', () => {
    eq(transportFromContentType('text/event-stream; charset=utf-8').transport, TRANSPORT.SSE, 'SSE')
    eq(transportFromContentType('application/x-ndjson').transport, TRANSPORT.NDJSON, 'NDJSON')
    eq(transportFromContentType('application/jsonl').transport, TRANSPORT.NDJSON, 'jsonl 也算逐行')
    eq(transportFromContentType('application/json; charset=utf-8').transport, TRANSPORT.JSON, 'JSON')
    eq(transportFromContentType('text/markdown').transport, TRANSPORT.TEXT, 'Markdown')
    eq(transportFromContentType('text/plain').transport, TRANSPORT.TEXT, '纯文本')
    eq(transportFromContentType(''), null, '空头不表态')
    eq(transportFromContentType('application/octet-stream'), null, '二进制不表态')
  }],

  ['首块嗅探：信息不足必须返回 null，不能抢跑', () => {
    eq(sniffHead(''), null, '空串')
    eq(sniffHead('d'), null, '只读到 1 个字节')
    eq(sniffHead('{'), null, '只读到左花括号')
    eq(sniffHead('你好'), null, '几个汉字还不够判断')
    eq(sniffHead('data: {"type":"RUN_STARTED"}\n\n').transport, TRANSPORT.SSE, 'data: 开头')
    eq(sniffHead(': ping\n\n').transport, TRANSPORT.SSE, '心跳注释也算 SSE')
    ok(sniffHead('event: message\n').transport === TRANSPORT.SSE, 'event: 开头')
    eq(sniffHead('# 标题\n\n正文').transport, TRANSPORT.TEXT, 'Markdown 标题')
    eq(sniffHead('# 标题\n\n正文').payload, PAYLOAD.MARKDOWN, 'Markdown 负载')
  }],

  ['负载判别：四种 payload 各有特征键', () => {
    eq(detectPayload(AGUI_START).payload, PAYLOAD.AGUI, 'AG-UI 事件')
    eq(detectPayload({ type: 'SOMETHING_NEW_EVENT' }).payload, PAYLOAD.AGUI, '未登记的大写事件也算 AG-UI')
    eq(detectPayload({ createSurface: { surfaceId: 's' } }).payload, PAYLOAD.A2UI, 'v0.9 createSurface')
    eq(detectPayload({ beginRendering: { surfaceId: 's' } }).payload, PAYLOAD.A2UI, 'v0.8 beginRendering')
    eq(detectPayload({ surfaceUpdate: { surfaceId: 's', components: [] } }).payload, PAYLOAD.A2UI, 'v0.8 surfaceUpdate')
    eq(detectPayload({ text: ['一段'], intent: { id: 'x' } }).payload, PAYLOAD.ANSWER, 'answer.text')
    eq(detectPayload({ intent: { id: 'x' } }).payload, PAYLOAD.ANSWER, '只有 intent')
    eq(detectPayload({ object: 'chat.completion', choices: [] }).payload, PAYLOAD.ANSWER, 'OpenAI 兼容')
    eq(detectPayload({ hello: 'world' }).payload, PAYLOAD.UNKNOWN, '无特征键')
    eq(detectPayload('就是一段字').payload, PAYLOAD.MARKDOWN, '字符串')
  }],

  ['负载判别：数组与包装字段', () => {
    ok(Array.isArray(unwrapItems({ events: [1, 2] })), 'events 包装')
    ok(Array.isArray(unwrapItems({ messages: [] })), 'messages 包装')
    eq(unwrapItems({ foo: 'bar' }), null, '不是数组形态')
    eq(detectPayload([AGUI_START, { type: 'RUN_FINISHED' }]).payload, PAYLOAD.AGUI, '事件数组')
    eq(detectPayload({ events: [{ createSurface: {} }] }).payload, PAYLOAD.A2UI, '包装里的 A2UI')
    eq(detectPayload([]).payload, PAYLOAD.UNKNOWN, '空数组')
    ok(detectPayload([AGUI_START, { createSurface: {} }]).hint.includes('混型'), '混型要标出来')
  }],

  ['格式裁决：声明 > Content-Type > 嗅探 > 兜底', () => {
    /* 后端声明最权威：就算 ct 写着 json，也按声明走 */
    const byHeader = resolveFormat({ declared: 'ndjson/a2ui', contentType: 'application/json', head: '{"type":"RUN_STARTED"}' })
    eq(byHeader.transport, TRANSPORT.NDJSON, '声明优先')
    eq(byHeader.payload, PAYLOAD.A2UI, '声明带 payload')
    eq(byHeader.by, 'header', '依据要标明是声明')

    /* ct 说文本、内容却是 SSE：这是网关改写 ct 的典型情况，必须信内容不信头 */
    const lie = resolveFormat({ contentType: 'text/plain', head: 'data: {"type":"RUN_STARTED"}\n\n' })
    eq(lie.transport, TRANSPORT.SSE, 'ct 谎报文本时要按首块走 SSE')
    eq(lie.payload, PAYLOAD.AGUI, '负载也从首块取')
    eq(lie.by, 'sniff-over-ct', '依据要标明是嗅探覆盖了 ct')

    /* 反过来：头说 SSE、首块只是几个字（后端慢）—— 要信头，不能急着降级成文本 */
    const slow = resolveFormat({ contentType: 'text/event-stream', head: '稍等' })
    eq(slow.transport, TRANSPORT.SSE, '头说 SSE 就等下去，首块慢不是降级理由')

    const sniffOnly = resolveFormat({ contentType: '', head: 'data: {"type":"RUN_STARTED"}\n\n' })
    eq(sniffOnly.transport, TRANSPORT.SSE, '没有 ct 靠嗅探')
    eq(sniffOnly.by, 'sniff', '依据是嗅探')

    const nothing = resolveFormat({})
    eq(nothing.transport, TRANSPORT.JSON, '全都没有就赌 JSON')
    eq(nothing.by, 'fallback', '依据是兜底')
  }],

  ['响应头声明：容错解析', () => {
    eq(parseDeclaredProtocol('sse/agui').transport, TRANSPORT.SSE, 'sse')
    eq(parseDeclaredProtocol('sse/agui').payload, PAYLOAD.AGUI, 'agui')
    eq(parseDeclaredProtocol('text/markdown').transport, TRANSPORT.TEXT, '只写 transport')
    eq(parseDeclaredProtocol('ndjson/a2ui').payload, PAYLOAD.A2UI, 'ndjson+a2ui')
    eq(parseDeclaredProtocol(''), null, '空')
    eq(parseDeclaredProtocol('garbage'), null, '乱写的不认')
  }],

  ['SSE 跨块：一条 JSON 被切成两块也要拼回来', async () => {
    const full = [
      encodeSseEvent(AGUI_START),
      encodeSseEvent({ type: 'TEXT_MESSAGE_START', messageId: 'm1', role: 'assistant' }),
      encodeSseEvent({ type: 'TEXT_MESSAGE_CONTENT', messageId: 'm1', delta: '你好' }),
      encodeSseEvent({ type: 'TEXT_MESSAGE_END', messageId: 'm1' }),
      encodeSseEvent({ type: 'RUN_FINISHED', threadId: 'thr_t', runId: 'run_t' }),
    ].join('')

    /* 刻意只切两刀：刀口必然落在某个 JSON 中间 */
    const parts = splitInTwo(full)
    const chunks = [parts[0], parts[1]]
    const client = createAgentClient({
      url: 'http://mock/agui',
      fetchImpl: mockFetch({ headers: { 'Content-Type': 'text/event-stream' }, chunks }),
    })
    const seen = []
    const res = await client.send({ input: 'hi', onEvent: (e) => seen.push(e.type) })

    ok(res.ok, `应成功，实际 ${res.error}`)
    eq(res.format.transport, TRANSPORT.SSE, '判为 SSE')
    eq(res.format.payload, PAYLOAD.AGUI, '判为 AG-UI')
    eq(res.events, 5, '五条事件一条都不能丢')
    eq(seen.join(','), 'RUN_STARTED,TEXT_MESSAGE_START,TEXT_MESSAGE_CONTENT,TEXT_MESSAGE_END,RUN_FINISHED', '顺序不变')
    eq(res.run.status, 'done', '折叠后是完成态')
    eq(res.run.messages[0].content, '你好', '文本拼回来了')
  }],

  ['Content-Type 谎报：内容是 SSE 但头写 text/plain，仍然要按流解析', async () => {
    const full = [
      encodeSseEvent(AGUI_START),
      encodeSseEvent({ type: 'TEXT_MESSAGE_START', messageId: 'm1', role: 'assistant' }),
      encodeSseEvent({ type: 'TEXT_MESSAGE_CONTENT', messageId: 'm1', delta: '网关把我写坏了' }),
      encodeSseEvent({ type: 'TEXT_MESSAGE_END', messageId: 'm1' }),
      encodeSseEvent({ type: 'RUN_FINISHED', threadId: 'thr_t', runId: 'run_t' }),
    ].join('')
    const client = createAgentClient({
      url: 'http://mock/liar',
      fetchImpl: mockFetch({ headers: { 'Content-Type': 'text/plain; charset=utf-8' }, chunks: splitInTwo(full) }),
    })
    const res = await client.send({ input: 'hi', output: OUTPUT.AGUI })
    eq(res.events, 5, '谎报 ct 也必须把 5 条事件切出来')
    eq(res.format.payload, PAYLOAD.AGUI, '负载靠嗅探救回来')
    eq(res.run.messages[0].content, '网关把我写坏了', '文本没被当成纯文本吞掉')
  }],

  ['NDJSON 半行：每行从中间切开也要拼回完整消息', async () => {
    const answer = buildAnswer('上月各渠道营收怎么样')
    const messages = toA2uiMessages(answer, { surfaceId: 'srv_1' })
    const lines = messages.map((m) => `${JSON.stringify(m.msg)}\n`)
    /* 逐行切两半，并把相邻的半行错位成不同的 chunk */
    const chunks = []
    for (const line of lines) {
      const [a, b] = splitInTwo(line)
      chunks.push(a)
      chunks.push(b)
    }
    const client = createAgentClient({
      url: 'http://mock/a2ui',
      fetchImpl: mockFetch({ headers: { 'Content-Type': 'application/x-ndjson' }, chunks }),
    })
    const res = await client.send({ input: '营收', output: OUTPUT.A2UI })

    eq(res.messages, messages.length, '每条消息都要收到')
    eq(res.format.transport, TRANSPORT.NDJSON, '判为 NDJSON')
    eq(res.format.payload, PAYLOAD.A2UI, '判为 A2UI')
    const surfaces = Object.values(res.store.surfaces)
    eq(surfaces.length, 1, '归约出一个 surface')
    ok(Object.keys(surfaces[0].components).length > 3, '组件表不是空的')
  }],

  ['后端只吐语义 answer：前端按页面需要转成事件流', async () => {
    const answer = buildAnswer('把本周数据整理成周报')
    const client = createAgentClient({
      url: 'http://mock/answer',
      fetchImpl: mockFetch({ headers: { 'Content-Type': 'application/json' }, chunks: [JSON.stringify(answer)] }),
    })
    const seen = []
    const res = await client.send({ input: '周报', output: OUTPUT.AGUI, onEvent: (e) => seen.push(e.type) })

    eq(res.format.payload, PAYLOAD.ANSWER, '判为 answer')
    ok(res.format.by.includes('local-bridge'), '依据里要标明是前端转的协议')
    ok(res.events > 10, `应桥接出多条事件，实际 ${res.events}`)
    eq(seen[0], 'RUN_STARTED', '桥接后首帧仍是 RUN_STARTED')
    eq(res.run.status, 'done', '桥接后能折叠成完成态')
    eq(res.wire.startsWith('json/answer'), true, 'wire 摘要正确')
  }],

  ['后端只吐语义 answer：前端按页面需要转成界面', async () => {
    const answer = buildAnswer('上月各渠道营收怎么样')
    const client = createAgentClient({
      url: 'http://mock/answer',
      fetchImpl: mockFetch({ headers: { 'Content-Type': 'application/json' }, chunks: [JSON.stringify(answer)] }),
    })
    const res = await client.send({ input: '营收', output: OUTPUT.A2UI })
    ok(res.messages >= 3, `应桥接出多条 A2UI 消息，实际 ${res.messages}`)
    const surfaces = Object.values(res.store.surfaces)
    eq(surfaces.length, 1, '桥接出一个 surface')
    ok(surfaces[0].root, 'surface 有根组件')
  }],

  ['纯文本后端：包成 answer，不能白屏', async () => {
    const md = '# 一段直出的 Markdown\n\n这是正文第一段。\n\n这是第二段。'
    const client = createAgentClient({
      url: 'http://mock/plain',
      fetchImpl: mockFetch({ headers: { 'Content-Type': 'text/markdown' }, chunks: splitInTwo(md) }),
    })
    const res = await client.send({ input: '随便说点什么' })
    eq(res.format.transport, TRANSPORT.TEXT, '判为纯文本')
    ok(res.answer, '必须包出 answer')
    /* `# 标题` / `第一段` / `第二段`：按空行切三段（标题单独成段） */
    eq(res.answer.text.length, 3, '按空行切段')
    eq(res.answer.artifacts[0].kind, 'markdown', '产物是 markdown')
    ok(res.answer.ui.body.includes('正文第一段'), '界面正文带内容')
    eq(res.run, null, '纯文本没有 run 状态')
  }],

  ['未知条目：只计数，不抛错，不影响已收到的内容', async () => {
    const chunks = [
      encodeSseEvent(AGUI_START),
      encodeSseEvent({ foo: 'bar' }),
      encodeSseEvent({ type: 'TEXT_MESSAGE_START', messageId: 'm1', role: 'assistant' }),
      encodeSseEvent({ type: 'TEXT_MESSAGE_CONTENT', messageId: 'm1', delta: '还能收到' }),
      encodeSseEvent({ type: 'TEXT_MESSAGE_END', messageId: 'm1' }),
      'data: 这不是 JSON\n\n',
      encodeSseEvent({ type: 'RUN_FINISHED', threadId: 'thr_t', runId: 'run_t' }),
    ]
    const client = createAgentClient({
      url: 'http://mock/agui',
      fetchImpl: mockFetch({ headers: { 'Content-Type': 'text/event-stream' }, chunks }),
    })
    const res = await client.send({ input: 'hi' })
    ok(res.ok, '整条流不能因为杂项中断')
    eq(res.events, 5, '合法事件仍然全部收到')
    /* 只有 `{foo:'bar'}` 会进到计数：非 JSON 的 data 行在解码器层就被丢掉了（不进入业务层） */
    eq(res.unknown, 1, '无特征对象要被计数')
    eq(res.run.messages[0].content, '还能收到', '正文没被污染')
  }],

  ['HTTP 错误：状态码要翻成人话，别只丢 500', async () => {
    const cases = [
      [401, '未授权'],
      [403, '无权限'],
      [404, '端点不存在'],
      [429, '限流'],
      [502, '服务端错误'],
    ]
    for (const [status, keyword] of cases) {
      const client = createAgentClient({
        url: 'http://mock/x',
        fetchImpl: mockFetch({ status, chunks: ['{"error":"boom"}'] }),
      })
      const res = await client.send({ input: 'hi' })
      eq(res.ok, false, `${status} 应失败`)
      ok(String(res.error).includes(keyword), `${status} 的错误文案应含「${keyword}」，实际 ${res.error}`)
      eq(res.status, status, '状态码要带回来')
    }
  }],

  ['网关吞流 / 空 body：明确报错，不能让界面一直转圈', async () => {
    const client = createAgentClient({
      url: 'http://mock/nobody',
      fetchImpl: mockFetch({ status: 200, noBody: true }),
    })
    const res = await client.send({ input: 'hi' })
    eq(res.ok, false, '没有 body 应失败')
    ok(String(res.error).includes('响应体'), `错误文案要说明是没 body，实际 ${res.error}`)
  }],

  ['未配置端点 / 没有 fetch：早失败，别发空请求', async () => {
    const noUrl = createAgentClient({ url: '', fetchImpl: mockFetch({}) })
    const r1 = await noUrl.send({ input: 'hi' })
    eq(r1.ok, false, '没 url 应失败')
    ok(String(r1.error).includes('端点'), '提示要指向端点配置')

    const noFetch = createAgentClient({ url: 'http://mock/x', fetchImpl: null })
    const r2 = await noFetch.send({ input: 'hi' })
    eq(r2.ok, false, '没 fetch 应失败')
  }],

  ['answerFromText：空内容也要产出合法 answer', () => {
    const a = answerFromText('', '空回答')
    ok(Array.isArray(a.text) && a.text.length > 0, '正文至少有一条占位')
    eq(a.ui.kind, 'doc', '界面形态固定为 doc')
    ok(a.intent.id === 'backend_text', '意图标记为后端文本')
    const b = answerFromText('第一段\n\n第二段\n\n第三段')
    eq(b.text.length, 3, '按空行分段')
  }],

  ['describeFormat：判别结果要说人话（界面要显示）', () => {
    const s = describeFormat({ transport: TRANSPORT.SSE, payload: PAYLOAD.AGUI, by: 'content-type+sniff' })
    ok(s.includes('SSE') && s.includes('AG-UI') && s.includes('嗅探'), `实际 ${s}`)
    const t = describeFormat({ transport: TRANSPORT.JSON, payload: PAYLOAD.ANSWER, by: 'content-type+local-bridge' })
    ok(t.includes('前端转协议'), `转协议要标出来，实际 ${t}`)
    const u = describeFormat({ transport: TRANSPORT.JSON, payload: PAYLOAD.UNKNOWN, by: 'fallback' })
    ok(u.includes('兜底'), `实际 ${u}`)
  }],

  ['inspect：接新后端第一步先探它会按什么形态回', async () => {
    const answer = buildAnswer('怎么带新人')
    const client = createAgentClient({
      url: 'http://mock/answer',
      fetchImpl: mockFetch({ headers: { 'Content-Type': 'application/json' }, chunks: [JSON.stringify(answer)] }),
    })
    const probe = await client.inspect({ input: '怎么带新人' })
    eq(probe.ok, true, '探测应成功')
    eq(probe.wire, 'json/answer', 'wire 摘要')
    eq(probe.hasAnswer, true, '有 answer')
    eq(probe.events, 0, '没要事件流就不该桥接')
  }],

  ['内容协商：output 影响 Accept 与请求体，但不影响最终判别', async () => {
    let captured = null
    const fetchSpy = async (url, init) => {
      captured = { url, init }
      return mockFetch({
        headers: { 'Content-Type': 'application/json' },
        chunks: [JSON.stringify(buildAnswer('营收'))],
      })(url, init)
    }
    const client = createAgentClient({ url: 'http://mock/answer', headers: { Authorization: 'Bearer t' }, fetchImpl: fetchSpy })
    await client.send({ input: '营收', output: OUTPUT.AGUI, threadId: 'thr_x', runId: 'run_x' })

    ok(captured.init.headers.Accept.includes('text/event-stream'), '要事件流时 Accept 首选 SSE')
    eq(captured.init.headers['X-Agent-Output'], 'agui', '自定义头带上期望形态')
    eq(captured.init.headers.Authorization, 'Bearer t', '额外头要透传')
    const body = JSON.parse(captured.init.body)
    eq(body.output, 'agui', 'body 里也声明期望')
    eq(body.threadId, 'thr_x', '会话 id 透传')
    eq(body.runId, 'run_x', '运行 id 透传')
    eq(body.input, '营收', '原话透传')
  }],

  ['buildTurn 与 agentClient 的接口对得上（本地规则 = 后端形态的一份参考答案）', async () => {
    const local = buildTurn('把上周杭州出差的报销单提交一下', { threadId: 'thr_t', runId: 'run_t', surfaceId: 's1' })
    /* 本地帧表首尾闭合：这是「后端应该长什么样」的基准 */
    eq(local.frames[0].event.type, 'RUN_STARTED', '首帧')
    eq(local.frames[local.frames.length - 1].event.type, 'RUN_FINISHED', '末帧')
    eq(local.messages[0].msg.createSurface?.surfaceId || local.messages[0].msg.beginRendering?.surfaceId, 's1', 'A2UI 首条建 surface')

    /* 把本地帧表当后端吐出来，客户端应当判得一模一样 */
    const sse = local.frames.map((f) => encodeSseEvent(f.event)).join('')
    const client = createAgentClient({
      url: 'http://mock/agui',
      fetchImpl: mockFetch({ headers: { 'Content-Type': 'text/event-stream' }, chunks: splitInTwo(sse) }),
    })
    const res = await client.send({ input: 'x', output: OUTPUT.AGUI })
    eq(res.events, local.frames.length, '帧数与本地一致')
    eq(res.wire, 'sse/agui', 'wire 摘要')
  }],

  ['本地存储键按归属域分开：两个页面的会话不能互相覆盖', () => {
    /* 共用一个键的话，A2UI 页会把 AG-UI 页的 threadId 当「续用请求」带回去，
       两段对话就串了 —— 键名必须带 scope。 */
    eq(threadStorageKey('agui'), 'agent-ui-thread-id:agui', 'agui 的键')
    eq(threadStorageKey('a2ui'), 'agent-ui-thread-id:a2ui', 'a2ui 的键')
    notEq(threadStorageKey('agui'), threadStorageKey('a2ui'), '两个归属域必须用不同的键')
    ok(threadStorageKey('agui').includes('agui'), '键里要能看出归属域')
    /* 默认值也不能塌成一个键 */
    notEq(threadStorageKey(), threadStorageKey('a2ui'), '默认归属域也不能和 a2ui 撞键')
    /* 本地占位 id 仍是占位：服务端不认识它 */
    ok(/^thr_local_/.test(localThreadId()), '本地占位 id 应带 thr_local_ 前缀')
    notEq(localThreadId(), localThreadId(), '每次造的占位 id 都应不同')
  }],

  ['负载判别：深层嵌套 / 循环引用不抛错，兜底为 unknown（健壮性守卫）', () => {
    /* 后端极端畸形数据不能把整条流炸掉 —— 与「未知条目只计数、绝不抛错」同一原则。
       修复前这里会 RangeError: Maximum call stack size exceeded。 */
    let deep = { text: 'x' }
    for (let i = 0; i < 20000; i += 1) deep = [deep]
    eq(detectPayload(deep).payload, PAYLOAD.UNKNOWN, '深嵌套数组应安全兜底')

    const cyc = []
    cyc.push(cyc)
    eq(detectPayload(cyc).payload, PAYLOAD.UNKNOWN, '自引用数组应安全兜底')

    /* 正常深度不受影响：合法的事件数组仍判得出来 */
    eq(detectPayload([{ type: 'RUN_STARTED' }, { type: 'RUN_FINISHED' }]).payload, PAYLOAD.AGUI, '正常事件数组不变')
    /* 同一层兄弟元素复用同一引用是合法数据，不该被当成循环 */
    const shared = { type: 'RUN_STARTED' }
    eq(detectPayload([shared, shared]).payload, PAYLOAD.AGUI, '兄弟复用引用不算循环')
  }],
]
