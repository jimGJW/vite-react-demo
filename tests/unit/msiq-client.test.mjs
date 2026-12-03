/**
 * MSIQ 后端接入守卫（不启服务、不开浏览器）
 * =============================================================
 * 钉死三件事：
 *   ① SSE 必须按帧解析，不能把 `data: {...}` 原文当答案；
 *   ② 会话 id 必须来自后端，请求时原样带回；
 *   ③ 拿不到后端要如实报错，不许伪造「模拟回答」。
 */
import { readFileSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'
import { eq, ok } from './harness.mjs'
import {
  MSIQ_API_BASE, LOCAL_MODULE_LABELS, MsiqClientError,
  parseFrame, parseSseFrames, reduceSseState, mergeCatalogModules,
  requestMsiqCatalog, requestMsiqSession, streamMsiqAnswer,
} from '../../src/pages/MsiqDemo/msiqClient.js'
import {
  MSIQ_HISTORY_KEY, normalizeMessages, sessionTitle, upsertSession,
  removeSession, loadSessions, saveSessions,
} from '../../src/pages/MsiqDemo/msiqHistory.js'

const HERE = dirname(fileURLToPath(import.meta.url))
const ROOT = resolve(HERE, '../..')

function readSrc(rel) {
  const abs = resolve(ROOT, rel)
  return existsSync(abs) ? readFileSync(abs, 'utf8') : ''
}

/** 造一个可读流 Response（按 bytes 分片，模拟真实网络切块） */
function sseResponse(frames, { status = 200, chunkBytes = 7 } = {}) {
  const text = frames.map((f) => `data: ${JSON.stringify(f)}\n\n`).join('')
  const bytes = new TextEncoder().encode(text)
  const chunks = []
  for (let i = 0; i < bytes.length; i += chunkBytes) chunks.push(bytes.slice(i, i + chunkBytes))
  let index = 0
  return {
    ok: status >= 200 && status < 300,
    status,
    body: {
      getReader() {
        return {
          async read() {
            if (index >= chunks.length) return { done: true, value: undefined }
            return { done: false, value: chunks[index++] }
          },
        }
      },
    },
  }
}

function jsonResponse(data, { status = 200 } = {}) {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: async () => data,
  }
}

export default [
  ['SSE 分片解析：半帧要留在 buffer，完整帧才吐出', () => {
    const first = 'data: {"type": "thinking", "content": "你好"}\n\ndata: {"type": "text_'
    const parsed = parseSseFrames('', first)
    eq(parsed.frames.length, 1)
    eq(parsed.frames[0].type, 'thinking')
    ok(parsed.rest.startsWith('data: {"type": "text_'), '半帧没有留在 buffer')

    const done = parseSseFrames(parsed.rest, 'delta", "content": "世界"}\n\n')
    eq(done.frames.length, 1)
    eq(done.frames[0].type, 'text_delta')
    eq(done.rest, '')

    /* Windows 风格换行也要认 */
    const crlf = parseSseFrames('', 'data: {"type":"done","content":""}\r\n\r\n')
    eq(crlf.frames[0].type, 'done')
  }],

  ['非法帧忽略：注释行 / 非 JSON / 缺 type 都不能进答案', () => {
    eq(parseFrame(': keep-alive'), null)
    eq(parseFrame('data: not-json'), null)
    eq(parseFrame('data: {"content":"hi"}'), null)
    eq(parseFrame('data: {"type":"done","content":""}').type, 'done')
  }],

  ['流状态归并：过程进 steps，正文只拼 text_delta', () => {
    let state = {}
    for (const frame of [
      { type: 'thinking', content: '收到请求' },
      { type: 'tool_call', content: '检索文档' },
      { type: 'text_delta', content: '你' },
      { type: 'text_delta', content: '好' },
      { type: 'done', content: '' },
    ]) {
      state = reduceSseState(state, frame)
    }
    eq(state.text, '你好')
    eq(state.steps.length, 2)
    eq(state.steps.map((s) => s.type).join(','), 'thinking,tool_call')
    eq(state.done, true)
    eq(state.error, null)
  }],

  ['目录合并：后端下发顺序优先，缺的官网详解补在末尾', () => {
    const remote = ['intro', 'tech', 'docs', 'knowledge', 'faq', 'deploy']
      .map((key) => ({ key, label: LOCAL_MODULE_LABELS[key] }))
    const merged = mergeCatalogModules(remote)
    eq(merged.length, 7)
    eq(merged[6].key, 'official')
    eq(merged[0].key, 'intro')
    eq(mergeCatalogModules(null).length, 7)
  }],

  ['目录客户端：后端拿到就标记 remote，失败回退本地且不装成后端下发', async () => {
    const remote = await requestMsiqCatalog({
      fetchImpl: async (url) => {
        ok(String(url).endsWith(`${MSIQ_API_BASE}/catalog`))
        return jsonResponse({ ok: true, modules: [
          { key: 'intro', label: '引入' }, { key: 'tech', label: '使用技术' },
        ] })
      },
    })
    eq(remote.source, 'remote')
    eq(remote.modules.length, 7)
    eq(remote.supplemented, 5)

    const fallback = await requestMsiqCatalog({ fetchImpl: async () => jsonResponse({}, { status: 500 }) })
    eq(fallback.source, 'fallback')
    eq(fallback.supplemented, 0)
    ok(fallback.error.includes('HTTP 500'))
    eq(fallback.modules.length, 7)
  }],

  ['会话客户端：id 只认后端下发的，缺失就报错', async () => {
    const session = await requestMsiqSession({
      fetchImpl: async (url) => {
        ok(String(url).endsWith(`${MSIQ_API_BASE}/session`))
        return jsonResponse({ ok: true, threadId: 'thr_MSIQ_abc', surfaceId: 'srv_MSIQ_xyz' })
      },
    })
    eq(session.threadId, 'thr_MSIQ_abc')
    eq(session.surfaceId, 'srv_MSIQ_xyz')

    let failed = null
    try {
      await requestMsiqSession({ fetchImpl: async () => jsonResponse({ ok: true }) })
    } catch (err) {
      failed = err
    }
    ok(failed instanceof MsiqClientError, '缺 threadId 没有报错')
  }],

  ['流式提问：逐帧回调 + 正文聚合 + 会话 id 原样带回', async () => {
    let body = null
    let framesSeen = 0
    const state = await streamMsiqAnswer({
      input: ' 总结本周风险 ',
      session: { threadId: 'thr_MSIQ_abc', surfaceId: 'srv_MSIQ_xyz' },
      fetchImpl: async (url, init) => {
        ok(String(url).endsWith(`${MSIQ_API_BASE}/run`))
        body = JSON.parse(init.body)
        return sseResponse([
          { type: 'thinking', content: '推理中' },
          { type: 'tool_call', content: '检索知识库' },
          { type: 'text_delta', content: '本周' },
          { type: 'text_delta', content: '无风险' },
          { type: 'done', content: '' },
        ])
      },
      onFrame: () => { framesSeen += 1 },
    })
    eq(body.input, '总结本周风险')
    eq(body.threadId, 'thr_MSIQ_abc')
    eq(body.surfaceId, 'srv_MSIQ_xyz')
    eq(framesSeen, 5)
    eq(state.text, '本周无风险')
    eq(state.steps.length, 2)
    eq(state.done, true)
    ok(!state.text.includes('data:'), '正文里混进了 SSE 原文')
  }],

  ['失败不伪造：HTTP 错误与断网都要抛错，且错误文案里没有模拟回答', async () => {
    let failed = null
    try {
      await streamMsiqAnswer({
        input: '你好',
        fetchImpl: async () => sseResponse([], { status: 503 }),
      })
    } catch (err) {
      failed = err
    }
    ok(failed instanceof MsiqClientError, 'HTTP 503 没有被翻译成客户端错误')
    eq(failed.status, 503)
    ok(!String(failed.message).includes('模拟返回'), '失败时伪造了模拟回答')

    let offline = null
    try {
      await streamMsiqAnswer({
        input: '你好',
        fetchImpl: async () => { throw new Error('ECONNREFUSED') },
      })
    } catch (err) {
      offline = err
    }
    ok(offline?.message.includes('ECONNREFUSED'), '断网错误被吞掉了')
  }],

  ['页面接线：气泡只渲染聚合后的正文，过程由开关控制', () => {
    const page = readSrc('src/pages/MsiqDemo/index.jsx')
    ok(page.includes('streamMsiqAnswer'), '页面没走 SSE 客户端')
    ok(page.includes('reduceSseState'), '页面没有归并流状态')
    ok(page.includes('showProcess'), '页面没有过程开关')
    ok(page.includes('item.text'), '气泡没有渲染聚合正文')
    ok(page.includes('requestMsiqSession'), '页面没有申请会话')
    ok(page.includes('MSIQ_PROMPTS'), '空状态没有引导问题')
    ok(page.includes('downloadBlob'), '结果不能导出 Markdown')
    ok(page.includes('upsertSession'), '回答落定没有写入会话历史')
    ok(page.includes('key={activeThreadId'), '切换会话没有重置对话区')
    ok(!page.includes('模拟返回'), '页面还留着伪造回答')
    ok(!page.includes('getReader'), 'SSE 解析没有收敛到客户端层')
    const scss = readSrc('src/pages/MsiqDemo/index.scss')
    ok(scss.includes('.miq-log-steps'), '过程区没有样式')
    ok(scss.includes('.miq-log-error'), '错误区没有样式')
    ok(scss.includes('.miq-suggest-grid'), '引导问题没有样式')
    ok(scss.includes('.miq-session-item--active'), '会话选中态没有样式')
  }],

  ['会话历史：身份只存后端 id，消息清洗 + 最近排前 + 坏数据不炸', () => {
    const clean = normalizeMessages([
      { role: 'user', text: '你好' },
      { role: 'agent', text: '', pending: true },
      { role: 'agent', text: '收到', steps: [{ type: 'thinking', text: '推理' }] },
    ])
    eq(clean.length, 2)
    eq(sessionTitle(clean), '你好')
    eq(sessionTitle([]), '新对话')

    const first = upsertSession([], { threadId: 'thr_a', surfaceId: 'srv_a' }, clean, '2026-01-01T00:00:00Z')
    eq(first[0].threadId, 'thr_a')
    eq(first[0].updatedAt, '2026-01-01T00:00:00Z')
    const second = upsertSession(first, { threadId: 'thr_b' }, [{ role: 'user', text: '第二个问题' }], '2026-01-02T00:00:00Z')
    eq(second.map((s) => s.threadId).join(','), 'thr_b,thr_a')
    const updated = upsertSession(second, { threadId: 'thr_a' }, clean, '2026-01-03T00:00:00Z')
    eq(updated.length, 2)
    eq(updated[0].threadId, 'thr_a')
    eq(removeSession(updated, 'thr_a').length, 1)

    const store = new Map()
    const storage = {
      getItem: (k) => store.get(k) || null,
      setItem: (k, v) => store.set(k, v),
    }
    eq(saveSessions(updated, storage), true)
    eq(loadSessions(storage).length, 2)
    eq(store.has(MSIQ_HISTORY_KEY), true)
    store.set(MSIQ_HISTORY_KEY, '{bad json')
    eq(loadSessions(storage).length, 0)
  }],

  ['目录补全：仓库 mock 与统一后端都要有官网详解模块', () => {
    const mockContent = readSrc('agentscope-backend/content.py')
    ok(/"official": "官网详解"/.test(mockContent), '仓库 mock 目录缺官网详解')
    ok(mockContent.includes('"official": {'), '仓库 mock CONTENT 缺官网详解条目')
    const external = '/Users/Shared/Previously Relocated Items/Security/Front-End/个人项目基本框架/back-AI/app/routers/agent_multi.py'
    if (existsSync(external)) {
      const source = readFileSync(external, 'utf8')
      ok(/"official": "官网详解"/.test(source), '统一后端目录缺官网详解')
    }
  }],

  ['后端补齐后不再显示「本地补 N 项」', async () => {
    const complete = Object.keys(LOCAL_MODULE_LABELS).map((key) => ({ key, label: LOCAL_MODULE_LABELS[key] }))
    const result = await requestMsiqCatalog({ fetchImpl: async () => jsonResponse({ ok: true, modules: complete }) })
    eq(result.source, 'remote')
    eq(result.supplemented, 0)
    eq(result.modules.length, 7)
  }],

  ['历史提问可复制 + 显示选项：解释与 surface 默认收起', () => {
    const page = readSrc('src/pages/MsiqDemo/index.jsx')
    ok(page.includes('复制这段提问'), '历史会话列表没有复制提问入口')
    ok(page.includes('复制提问'), '用户提问气泡没有复制入口')
    ok(page.includes('CopyButton'), '气泡没用轻量复制按钮')
    ok(page.includes('MessageText'), '答复正文没有结构化排版')
    for (const key of ['showProcess', 'showExplanations', 'showSurface']) {
      const setter = `set${key[0].toUpperCase()}${key.slice(1)}`
      ok(page.includes(`const [${key}, ${setter}] = useState(false)`), `${key} 缺失或默认打开`)
    }
    ok(page.includes('SlidersOutlined'), '缺「显示选项」入口')
    ok(page.includes('showSurface ? `已连接'), '连接标识里的 threadId 没被 surface 开关挡住')
    ok(page.includes('showExplanations ?'), '说明文字没被解释开关挡住')
    const scss = readSrc('src/pages/MsiqDemo/index.scss')
    ok(scss.includes('.miq-session-copy'), '复制按钮缺样式')
    ok(!scss.includes('.miq-log-copy-btn'), '旧的悬浮复制按钮样式没清掉')
  }],
]
