/**
 * mock 数据层单测：确认「假后端」真的像后端
 * ===============================================================
 * mock 本身写错比不写更糟 —— 会让前端在本地绿、上线红。所以这里钉三件事：
 *   1. 每个端点的**响应头 / 状态码 / 分块数**对得上声明（不是随便吐一段字）；
 *   2. 分块拼回去必须等于完整内容（切块不能改变字节）；
 *   3. 端到端跑一遍 agentClient，判别结果与端点声明一致 ——
 *      包括超时要报错、断流要少帧、谎报 ct 要被嗅探救回来。
 *
 * 全部用注入的 fetch，不起服务、不联网；`speed: 60` 让等待几乎为零。
 */
import fs from 'node:fs'
import path from 'node:path'
import { eq, length, notEq, ok } from './harness.mjs'
import { PAYLOAD, TRANSPORT, createAgentClient } from '../../src/features/agent-ui/frontend/client/agentClient.js'
import {
  AGUI_FIXTURES, A2UI_FIXTURES, DATASETS, HTTP_ERRORS, MOCK_ENDPOINTS, MOCK_INPUT, PROFILE_NAMES, TRANSPORT_PROFILES,
  createGatewayMockFetch, createMockFetch,
  jsonChunks, ndjsonChunks, previewMockBody, resolveMockSpec, sseChunks,
} from '../../src/features/agent-ui/backend/transport/index.js'

/** 快进版 fetch：等待缩到 1/60，行为与真速一致 */
const fastFetch = () => createMockFetch({ speed: 60 })

/**
 * 跑一次完整请求。
 * @param {string} url mock 端点
 * @param {object} [options] { input, output, timeoutMs }
 * @returns {Promise<object>} send 结果
 */
async function run(url, options = {}) {
  const client = createAgentClient({
    url,
    fetchImpl: fastFetch(),
    timeoutMs: options.timeoutMs || 3000,
  })
  return client.send({
    input: options.input || MOCK_INPUT,
    output: options.output || 'auto',
  })
}

export default [
  ['端点清单：字段齐全、地址唯一、引用的样本与档位都真实存在', () => {
    eq(MOCK_ENDPOINTS.length, 23, '端点数量变了就要同步本文档与用例')
    const seen = new Set()
    for (const ep of MOCK_ENDPOINTS) {
      ok(ep.url.startsWith('mock://'), `${ep.url} 应以 mock:// 开头`)
      ok(ep.zh && ep.desc, `${ep.url} 缺少中文名或说明`)
      ok(!seen.has(ep.url), `${ep.url} 重复登记`)
      seen.add(ep.url)

      /* 分层守卫：端点只能引用真实存在的档位与样本，写错名字必须当场报错，
         而不是悄悄回落到 standard —— 否则「断流端点」会静默变成正常流。 */
      ok(PROFILE_NAMES.includes(ep.profile), `${ep.url} 引用了不存在的档位 ${ep.profile}`)
      if (ep.kind === 'agui') ok(AGUI_FIXTURES[ep.fixture], `${ep.url} 引用了不存在的 AG-UI 样本 ${ep.fixture}`)
      if (ep.kind === 'a2ui') ok(A2UI_FIXTURES[ep.fixture], `${ep.url} 引用了不存在的 A2UI 样本 ${ep.fixture}`)
      if (ep.kind === 'error') ok(HTTP_ERRORS[ep.fixture], `${ep.url} 引用了不存在的错误体 ${ep.fixture}`)
      if (ep.kind === 'datasets' && ep.fixture) ok(DATASETS[ep.fixture], `${ep.url} 引用了不存在的数据集 ${ep.fixture}`)
    }
    /* 这四类必须都有：正常流、界面消息、纯内容、错误 */
    for (const must of ['mock://agui', 'mock://a2ui', 'mock://answer', 'mock://error/500']) {
      ok(seen.has(must), `缺少端点 ${must}`)
    }
  }],

  ['分层：样本是纯数据、档位不含内容、组装层不含业务文案', () => {
    /* 样本层：只有数据字段，不能带函数（带函数就说明有人在样本里写逻辑了） */
    for (const [key, item] of Object.entries(AGUI_FIXTURES)) {
      ok(Array.isArray(item.events) && item.events.length > 0, `${key} 样本没有事件`)
      ok(!Object.values(item).some((v) => typeof v === 'function'), `${key} 样本里混进了函数`)
    }
    for (const [key, item] of Object.entries(A2UI_FIXTURES)) {
      ok(Array.isArray(item.messages) && item.messages.length > 0, `${key} 样本没有消息`)
    }
    /* 档位层：只有数字与少量开关，不含任何业务字符串（写了就是内容漏到传输层了） */
    for (const [name, profile] of Object.entries(TRANSPORT_PROFILES)) {
      const strings = JSON.stringify(profile).match(/[\u4e00-\u9fa5]/g)
      ok(!strings, `档位 ${name} 里出现了中文内容 —— 内容应该放 fixtures/`)
    }
  }],

  ['响应计划：状态码与响应头对得上声明的形态', () => {
    const sse = resolveMockSpec('mock://agui', {})
    eq(sse.status, 200, 'agui 状态码')
    ok(String(sse.headers['Content-Type']).includes('text/event-stream'), 'agui 是 SSE')
    ok(sse.chunks.length > 10, 'agui 分块数应远大于 1（要真的流式）')

    const nd = resolveMockSpec('mock://a2ui', {})
    ok(String(nd.headers['Content-Type']).includes('x-ndjson'), 'a2ui 是 NDJSON')

    const ans = resolveMockSpec('mock://answer', {})
    ok(String(ans.headers['Content-Type']).includes('application/json'), 'answer 是 JSON')

    const md = resolveMockSpec('mock://plain', {})
    ok(String(md.headers['Content-Type']).includes('text/markdown'), 'plain 是 Markdown')

    eq(resolveMockSpec('mock://error/401', {}).status, 401, '401')
    eq(resolveMockSpec('mock://error/429', {}).status, 429, '429')
    eq(resolveMockSpec('mock://error/500', {}).status, 500, '500')
    eq(resolveMockSpec('mock://empty', {}).noBody, true, 'empty 没有响应体')
    eq(resolveMockSpec('mock://timeout', {}).hang, true, 'timeout 永不结束')

    /* liar 的关键：内容是真 SSE，但头里没有 event-stream、也没有协议声明 */
    const liar = resolveMockSpec('mock://liar', {})
    ok(String(liar.headers['Content-Type']).includes('text/plain'), 'liar 头写 text/plain')
    eq(liar.headers['X-Agent-Protocol'], undefined, 'liar 不给协议声明头')
    ok(liar.chunks[0].text.startsWith('data:'), 'liar 内容却是 SSE')
  }],

  ['分块计划：拼回去必须等于完整内容（切块不能改字节）', () => {
    const events = [
      { type: 'RUN_STARTED', threadId: 't', runId: 'r' },
      { type: 'TEXT_MESSAGE_START', messageId: 'm', role: 'assistant' },
      { type: 'TEXT_MESSAGE_CONTENT', messageId: 'm', delta: '你好' },
      { type: 'RUN_FINISHED', threadId: 't', runId: 'r' },
    ]
    const sse = sseChunks(events, { heartbeatEvery: 2 })
    const joined = sse.map((c) => c.text).join('')
    for (const evt of events) {
      ok(joined.includes(`data: ${JSON.stringify(evt)}`), `${evt.type} 拼回来不完整`)
    }
    ok(joined.endsWith('data: [DONE]\n\n'), '结尾要有 [DONE]')
    ok(joined.includes(': ping'), '中间要有心跳注释')
    ok(sse.length > events.length, '确实切成了更多块（有半行）')

    const msgs = [{ a: 1 }, { b: 2 }, { c: 3 }]
    const nd = ndjsonChunks(msgs)
    const lines = nd.map((c) => c.text).join('').trim().split('\n')
    length(lines, 3, '三行')
    eq(JSON.parse(lines[0]).a, 1, '第一行可解析')
    eq(JSON.parse(lines[2]).c, 3, '第三行可解析')
    ok(nd.length >= 6, '每行至少切成两块')

    const js = jsonChunks({ hello: '世界' })
    eq(JSON.parse(js.map((c) => c.text).join('')).hello, '世界', 'JSON 分块可还原')
  }],

  ['端到端：AG-UI 端点判为 sse/agui，事件数与源案例一致', async () => {
    const res = await run('mock://agui')
    ok(res.ok, `应成功，实际 ${res.error}`)
    eq(res.format.transport, TRANSPORT.SSE, '传输')
    eq(res.format.payload, PAYLOAD.AGUI, '负载')
    ok(res.events > 20, `事件数偏少：${res.events}`)
    eq(res.run.status, 'done', '折叠为完成态')
  }],

  ['端到端：A2UI 端点判为 ndjson/a2ui，归约出界面', async () => {
    const res = await run('mock://a2ui')
    eq(res.format.transport, TRANSPORT.NDJSON, '传输')
    eq(res.format.payload, PAYLOAD.A2UI, '负载')
    ok(res.messages >= 3, `消息数偏少：${res.messages}`)
    const surfaces = Object.values(res.store.surfaces)
    eq(surfaces.length, 1, '一个 surface')
    ok(surfaces[0].root, '有根组件')
  }],

  ['端到端：谎报 Content-Type 的端点，靠嗅探救回来', async () => {
    const res = await run('mock://liar')
    eq(res.format.transport, TRANSPORT.SSE, '仍应判为 SSE')
    eq(res.format.by, 'sniff-over-ct', '依据要标明是嗅探覆盖')
    ok(res.events > 20, `谎报后事件不该丢，实际 ${res.events}`)
  }],

  ['端到端：语义 answer 端点，按 output 桥接成事件流', async () => {
    const res = await run('mock://answer', { output: 'agui' })
    eq(res.format.payload, PAYLOAD.ANSWER, '先判为 answer')
    ok(res.format.by.includes('local-bridge'), '再标出前端转协议')
    ok(res.events > 10, `桥接事件偏少：${res.events}`)
    eq(res.run.status, 'done', '桥接后可折叠为完成态')

    const asSurface = await run('mock://answer', { output: 'a2ui' })
    ok(asSurface.messages >= 3, '桥接成界面消息')
    eq(Object.values(asSurface.store.surfaces).length, 1, '桥接出一个 surface')
  }],

  ['端到端：纯文本端点包成 answer，正文不丢', async () => {
    const res = await run('mock://plain')
    eq(res.format.transport, TRANSPORT.TEXT, '判为纯文本')
    ok(res.answer, '要有 answer')
    /* 头尾都在，说明按段落切块没有截断正文 */
    const body = res.answer.text.join('')
    ok(body.includes('渠道营收月报'), '正文开头在')
    ok(body.includes('需要按渠道拆到周维度'), '正文结尾在')
    eq(res.unknown, 0, '纯文本不算未知负载')
  }],

  ['端到端：中途断流，事件少一截但不报错', async () => {
    const full = await run('mock://agui')
    const cut = await run('mock://drop')
    ok(cut.events < full.events, `断流应少于完整（${cut.events} vs ${full.events}）`)
    ok(cut.events > 5, '断流也要收到已发出的那部分')
    eq(cut.ok, true, '连接正常关闭不算错误')
  }],

  ['端到端：混入未知事件，只计数不污染正文', async () => {
    const res = await run('mock://flood')
    /* 注入是按「每 N 条插一个」循环进行的，具体条数随 fixture 长度变化，
       所以只断言「有计数、且没有一条混进正文」这件事本身。 */
    ok(res.unknown >= 2, `未知对象要被计数（实际 ${res.unknown}）`)
    ok(res.events > 20, '合法事件照收')
    const runText = JSON.stringify(res.run)
    ok(!runText.includes('BRAND_NEW_EVENT_FROM_FUTURE'), '未来事件不能进会话状态')
    ok(!runText.includes('weird'), '无特征对象不能进会话状态')
    eq(res.run.status, 'done', '仍能正常收尾')
  }],

  ['端到端：超时与空 body 必须报错，不能静默成功', async () => {
    const timeout = await run('mock://timeout', { timeoutMs: 120 })
    eq(timeout.ok, false, '超时应失败')
    ok(String(timeout.error).includes('超时'), `错误文案要说明超时，实际 ${timeout.error}`)
    eq(timeout.events, 0, '超时没有事件')

    const empty = await run('mock://empty')
    eq(empty.ok, false, '没有 body 应失败')
    ok(String(empty.error).includes('响应体'), `要说明是空 body，实际 ${empty.error}`)
  }],

  ['端到端：HTTP 错误端点，状态码与人话都带上', async () => {
    for (const [url, status, keyword] of [
      ['mock://error/401', 401, '未授权'],
      ['mock://error/429', 429, '限流'],
      ['mock://error/500', 500, '服务端错误'],
    ]) {
      const res = await run(url)
      eq(res.ok, false, `${url} 应失败`)
      eq(res.status, status, `${url} 状态码`)
      ok(String(res.error).includes(keyword), `${url} 文案应含「${keyword}」`)
    }
  }],

  ['响应头：Headers 大小写不敏感（真实 Response 的行为）', async () => {
    const fetchImpl = fastFetch()
    const res = await fetchImpl('mock://a2ui', { method: 'POST', body: '{}' })
    eq(res.headers.get('content-type'), res.headers.get('Content-Type'), '两种写法取到同一个值')
    ok(String(res.headers.get('content-type')).includes('x-ndjson'), '值正确')
    eq(res.headers.get('x-agent-protocol'), 'ndjson/a2ui', '协议声明头可读')
  }],

  ['网关模式：业务代码写着真 URL 也能被 mock 接住', async () => {
    const gateway = createGatewayMockFetch({ defaultEndpoint: 'mock://agui', speed: 60 })
    const client = createAgentClient({ url: '/api/agent/run', fetchImpl: gateway })
    const res = await client.send({ input: MOCK_INPUT, output: 'agui' })
    ok(res.ok, `网关应把 /api/agent/run 改写为 mock 端点，实际 ${res.error}`)
    ok(res.events > 20, '仍有完整事件流')
  }],

  ['previewMockBody：给出完整响应文本（给别人照抄实现用）', () => {
    const agui = previewMockBody('mock://agui')
    ok(agui.startsWith('data: '), 'AG-UI 样本以 data: 开头')
    ok(agui.includes('RUN_STARTED') && agui.includes('RUN_FINISHED'), '首尾事件都在')

    const a2ui = previewMockBody('mock://a2ui')
    const firstLine = a2ui.split('\n')[0]
    ok(JSON.parse(firstLine).beginRendering || JSON.parse(firstLine).createSurface, '首行是建 surface')

    const plain = previewMockBody('mock://plain')
    ok(plain.startsWith('# '), '纯文本样本以标题开头')

    /* 同一句话、四种形态：内容同源，字节形态完全不同 */
    const sizes = ['mock://agui', 'mock://a2ui', 'mock://answer', 'mock://plain']
      .map((u) => previewMockBody(u, { input: '上月各渠道营收怎么样' }).length)
    notEq(sizes[0], sizes[3], '流式与纯文本的字节量不该一样')
    ok(sizes.every((n) => n > 50), '每种形态都要有实质内容')
  }],

  ['会话端点：threadId 由后端下发，复用与换新都按服务端判断', async () => {
    const fetchImpl = fastFetch()
    /**
     * 发一次 POST 并读回 JSON。
     * @param {string} url mock 端点
     * @param {object} [body] 请求体
     * @returns {Promise<{res: object, data: object}>} 响应
     */
    const post = async (url, body) => {
      const res = await fetchImpl(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body || {}),
      })
      return { res, data: JSON.parse(await res.text()) }
    }

    /* ① 端点登记齐全，且不进「回答来源」下拉（它是会话接口，不是回答源） */
    const ep = MOCK_ENDPOINTS.find((e) => e.url === 'mock://agent/session')
    ok(ep, '缺少会话申请端点')
    eq(ep.kind, 'session', '会话端点的 kind 应为 session')
    eq(ep.menu, false, '会话端点不该出现在回答来源下拉里')

    /* ② 申请 → 后端下发一个 threadId，响应头与 body 一致 */
    const first = await post('mock://agent/session', { scope: 'agui' })
    eq(first.res.status, 200, '会话申请应返回 200')
    ok(/^thr_[a-z0-9]+$/.test(first.data.threadId), `threadId 格式不对：${first.data.threadId}`)
    eq(first.res.headers.get('x-agent-thread'), first.data.threadId, '响应头与 body 的 threadId 必须一致')
    eq(first.data.created, true, '首次申请应是新建')

    /* ③ 带着同一个 id 再申请 → 服务端复用 */
    const again = await post('mock://agent/session', { resume: first.data.threadId })
    eq(again.data.threadId, first.data.threadId, '同一个 id 应被复用')
    eq(again.data.created, false, '复用时 created 应为 false')

    /* ④ 带着服务端不认识的 id → 服务端换一个新的 */
    const stale = await post('mock://agent/session', { resume: 'thr_早已失效' })
    notEq(stale.data.threadId, 'thr_早已失效', '失效的 id 不该被沿用')
    eq(stale.data.created, true, '失效 id 应触发新建')

    /* ⑤ 推理响应回传权威 threadId，且与 AG-UI 首帧一致 */
    const turn = await post('mock://agent/run', {
      input: '帮我点一杯燕麦拿铁', output: 'turn', threadId: first.data.threadId, runId: 'run_1',
    })
    eq(turn.data.threadId, first.data.threadId, '推理响应应回传同一个会话 id')
    eq(turn.res.headers.get('x-agent-thread'), first.data.threadId, '推理响应头也要带权威 id')
    eq(turn.data.frames[0].event.threadId, first.data.threadId, 'AG-UI 首帧的 threadId 应与服务端一致')

    /* ⑥ 不带 id 发一轮 → 服务端当场分配并回传 */
    const fresh = await post('mock://agent/run', { input: '今天天气怎么样', output: 'turn' })
    ok(/^thr_[a-z0-9]+$/.test(fresh.data.threadId), '不带 id 时服务端应当场分配')
    notEq(fresh.data.threadId, first.data.threadId, '不带 id 不该复用别人的会话')

    /* ⑦ runId / surfaceId 同样由服务端分配，且贯通到协议字节里 */
    ok(/^run_\d+$/.test(fresh.data.runId), `runId 应由服务端分配：${fresh.data.runId}`)
    ok(/^chat_\d+$/.test(fresh.data.surfaceId), `surfaceId 应由服务端分配：${fresh.data.surfaceId}`)
    eq(fresh.data.frames[0].event.runId, fresh.data.runId, 'AG-UI 首帧的 runId 应是服务端给的那个')

    /* ⑧ 再来一轮：三个 id 都不能复用上一轮 */
    const second = await post('mock://agent/run', { input: '再看看', output: 'turn' })
    notEq(second.data.runId, fresh.data.runId, 'runId 每轮应重新分配')
    notEq(second.data.surfaceId, fresh.data.surfaceId, 'surfaceId 每个界面单元应不同')

    /* ⑨ A2UI：beginRendering 里带的 surfaceId 就是服务端分配的那个 */
    const a2ui = await post('mock://agent/run', {
      input: '填一下差旅报销单', output: 'turn', scope: 'a2ui',
    })
    eq(
      a2ui.data.messages[0].msg.beginRendering.surfaceId,
      a2ui.data.surfaceId,
      'A2UI 的 beginRendering.surfaceId 应与服务端分配的一致',
    )

    /* ⑩ 续跑：surfaceId 沿用同一个界面单元，runId 重新分配 */
    const firstCase = await post('mock://agent/run', {
      input: '帮我审批一下采购申请', output: 'turn', scope: 'a2ui',
    })
    const resumed = await post('mock://agent/run', {
      caseId: firstCase.data.caseId,
      decision: 'approve',
      output: 'resume',
      scope: 'a2ui',
      threadId: firstCase.data.threadId,
      surfaceId: firstCase.data.surfaceId,
    })
    eq(resumed.data.surfaceId, firstCase.data.surfaceId, '续跑应沿用同一个 surfaceId')
    notEq(resumed.data.runId, firstCase.data.runId, '续跑是新的一轮运行，runId 应重新分配')

    /* ⑪ 归属域（scope）要对得上：AG-UI 页与 A2UI 页是两段不同的对话，
       拿一段的会话 id 去另一段续用，服务端必须换新，不能照单全收 */
    const scoped = await post('mock://agent/session', { scope: 'a2ui' })
    eq(scoped.data.scope, 'a2ui', '会话应记下自己的归属域')
    const sameScope = await post('mock://agent/session', { resume: scoped.data.threadId, scope: 'a2ui' })
    eq(sameScope.data.threadId, scoped.data.threadId, '同归属域的会话应被复用')
    eq(sameScope.data.created, false, '同归属域复用时 created 应为 false')
    const crossScope = await post('mock://agent/session', { resume: scoped.data.threadId, scope: 'agui' })
    notEq(crossScope.data.threadId, scoped.data.threadId, '跨归属域不该复用别人的会话')
    eq(crossScope.data.created, true, '跨归属域应触发新建')
    eq(crossScope.data.scope, 'agui', '新建的会话应落在请求方的归属域上')

    /* ⑫ 推理路径同样认归属域：带着别域的会话 id 发一轮，服务端换新并回传权威 id */
    const crossed = await post('mock://agent/run', {
      input: '换个话题', output: 'turn', scope: 'agui', threadId: scoped.data.threadId,
    })
    notEq(crossed.data.threadId, scoped.data.threadId, '推理时跨归属域的会话 id 也不该被沿用')
    eq(crossed.data.scope, 'agui', '推理换新的会话应落在请求方归属域上')
  }],

  ['会话全链路案例文档：写的数字与后端实测一致（防文档跟代码脱节）', async () => {
    const ROOT = path.resolve(import.meta.dirname, '../..')
    const doc = fs.readFileSync(path.join(ROOT, 'docs', 'AG-UI-A2UI-SESSION-CASE.md'), 'utf8')

    /* 目录接口的真实体量：文档里写的数字必须等于它 */
    const res = await fastFetch()('mock://catalog', { method: 'GET' })
    const catalog = JSON.parse(await res.text())

    ok(doc.includes(`${MOCK_ENDPOINTS.length} 个端点`), `文档应写「${MOCK_ENDPOINTS.length} 个端点」`)
    ok(doc.includes(`${catalog.intents.length} 个意图`), `文档应写「${catalog.intents.length} 个意图」`)
    ok(doc.includes(`${catalog.skills.length} 项能力`), `文档应写「${catalog.skills.length} 项能力」`)
    ok(doc.includes(`${catalog.domains.length} 个业务域`), `文档应写「${catalog.domains.length} 个业务域」`)
    ok(doc.includes(`${catalog.catalogs.agui.scenarios.length} 个协议示例场景`),
      `文档应写「${catalog.catalogs.agui.scenarios.length} 个协议示例场景」`)

    /* 端点清单里的会话端点必须在文档里出现（少写一个，开发者就找不着） */
    for (const e of MOCK_ENDPOINTS) {
      if (e.kind === 'session') ok(doc.includes(e.url), `文档应提到会话端点 ${e.url}`)
    }

    /* 时间线的每一步都要在文档里有落点 */
    for (const step of ['T0', 'T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8', 'T9']) {
      ok(doc.includes(`### ${step} `) || doc.includes(`| **${step}** `), `文档缺少时间线节点 ${step}`)
    }

    /* 三条硬约定必须写在文档里（这是这份文档存在的意义） */
    for (const rule of ['id 只能来自后端', '服务端说了算', '前端只做三件事']) {
      ok(doc.includes(rule), `文档应写明硬约定：${rule}`)
    }
    /* 归属域这条新增约定不能漏 */
    ok(doc.includes('scope'), '文档应说明会话归属域 scope')
    ok(doc.includes('agent-ui-thread-id:agui'), '文档应写明本地存储键按 scope 分开')
  }],
]
