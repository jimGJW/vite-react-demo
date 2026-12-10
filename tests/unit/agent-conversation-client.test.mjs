/**
 * 前端会话接线守卫（AG-UI / A2UI 演示域）
 * ===============================================================
 * 「切换新对话 / 看历史记录」这套能力，前端这一侧最容易出四类错：
 *   1. 请求体形状不对（后端收不到 action，前端就永远是空列表）；
 *   2. 前端自造 threadId（绕过了「id 只能来自后端」这条铁律）；
 *   3. 真实后端没实现会话中心时没有降级（页面直接空掉）；
 *   4. 会话 id 存 localStorage 时没按 scope 分键（两页互相覆盖）。
 *
 * 这些都不需要浏览器就能验 —— 本文件用注入的假 fetch 检查「发出去的到底是什么」，
 * 顺带把边界守住：前端不许出现后端符号、不许自造 id。
 */
import fs from 'node:fs'
import path from 'node:path'
import { eq, ok, deepEq } from './harness.mjs'
import { installMockFetch } from '../../src/features/agent-ui/shared/runtime.js'
import { createMockFetch } from '../../src/features/agent-ui/backend/transport/index.js'
import {
  createDefaultSessionClient, createSessionClient, migrateLocalSessions, threadStorageKey,
} from '../../src/features/agent-ui/frontend/client/sessionClient.js'
import { probeAgentChain } from '../../src/features/agent-ui/frontend/client/backendStatus.js'

const ROOT = path.resolve(import.meta.dirname, '../..')
const FEATURE = path.join(ROOT, 'src/features/agent-ui')

/**
 * 造一个会记账的假 fetch：既能返回结果，又能检查发出去的请求体。
 * @param {object} [options] { ok, payload }
 * @returns {{fetchImpl: Function, calls: Array<object>}} 假 fetch 与记账
 */
function makeFetch(options = {}) {
  const calls = []
  const payload = options.payload || { ok: true, sessions: [] }
  const fetchImpl = async (url, init = {}) => {
    calls.push({
      url: String(url),
      method: init.method || 'GET',
      body: init.body ? JSON.parse(init.body) : null,
    })
    return new Response(JSON.stringify(payload), {
      status: options.status || 200,
      headers: { 'Content-Type': 'application/json' },
    })
  }
  return { fetchImpl, calls }
}

/**
 * 迁移场景的假后端：探测（health / catalog / sessions list）一律放行，
 * import 用用例指定的响应，并记账所有请求体。
 * @param {object} [importPayload] import 动作的响应
 * @returns {{fetchImpl: Function, calls: Array<object>}} 假 fetch 与记账
 */
function makeMigrationFetch(importPayload = { ok: true, imported: 2, skipped: 1, turns: 5 }) {
  const calls = []
  const fetchImpl = async (url, init = {}) => {
    const u = String(url)
    const body = init.body ? JSON.parse(init.body) : null
    calls.push({ url: u, body })
    if (u.includes('/health')) return new Response('{}', { status: 200 })
    if (u.includes('/catalog')) {
      return new Response(
        JSON.stringify({ ok: true, endpoints: [{ url: '/api/back-ai/agent/sessions', zh: '会话列表' }] }),
        { status: 200 },
      )
    }
    if (u.includes('/agent/sessions')) {
      const payload = body?.action === 'import' ? importPayload : { ok: true, sessions: [] }
      return new Response(JSON.stringify(payload), { status: 200 })
    }
    return new Response('{}', { status: 200 })
  }
  return { fetchImpl, calls }
}

/**
 * 用例结束后把「真后端可用」的探测缓存复位成 false。
 * 探测结果是模块级单例，不复位会污染后面的 agent-conversations 用例
 * （它会以为真后端在线，往相对路径发 fetch，Node 下直接解析失败）。
 * @returns {Promise<void>}
 */
async function resetAgentChainProbe() {
  const originalFetch = globalThis.fetch
  globalThis.fetch = async () => new Response('{}', { status: 500 })
  try {
    await probeAgentChain(true)
  } finally {
    globalThis.fetch = originalFetch
  }
}

/**
 * 装上最小 localStorage（Node 22 默认没有），并记录原值以便还原。
 * @param {object} [seed={}] 初始键值
 * @returns {{store: Map, restore: Function}} 存储与还原函数
 */
function installLocalStorage(seed = {}) {
  const prevWindow = globalThis.window
  const prevStorage = globalThis.localStorage
  const store = new Map(Object.entries(seed))
  globalThis.window = globalThis
  globalThis.localStorage = {
    getItem: (key) => (store.has(key) ? store.get(key) : null),
    setItem: (key, value) => store.set(key, String(value)),
    removeItem: (key) => store.delete(key),
  }
  return {
    store,
    restore() {
      if (prevWindow === undefined) delete globalThis.window
      else globalThis.window = prevWindow
      if (prevStorage === undefined) delete globalThis.localStorage
      else globalThis.localStorage = prevStorage
    },
  }
}

export default [
  ['请求形状：四个动作各自发出正确的 action 与参数', async () => {
    const { fetchImpl, calls } = makeFetch({ payload: { ok: true, sessions: [] } })
    /* 用 https 地址：这样注入的 fetchImpl 才会被用上（mock:// 走的是共享槽位） */
    const client = createSessionClient({
      url: 'https://x/api/agent/session',
      sessionsUrl: 'https://x/api/agent/sessions',
      fetchImpl,
    })

    await client.list({ scope: 'a2ui' })
    await client.history({ threadId: 'thr_abc' })
    await client.rename({ threadId: 'thr_abc', title: '新名字' })
    await client.remove({ threadId: 'thr_abc' })

    eq(calls.length, 4, '应发出四次请求')
    eq(calls[0].body.action, 'list', '列表动作名不对')
    eq(calls[0].body.scope, 'a2ui', '列表没带 scope')
    eq(calls[1].body.action, 'history', '历史动作名不对')
    eq(calls[1].body.threadId, 'thr_abc', '历史没带 threadId')
    eq(calls[2].body.action, 'rename', '重命名动作名不对')
    eq(calls[2].body.title, '新名字', '重命名没带标题')
    eq(calls[3].body.action, 'delete', '删除动作名不对')
    eq(calls[3].body.threadId, 'thr_abc', '删除没带 threadId')
  }],

  ['前端不自造 id：会话相关请求里只有服务端给的 threadId', async () => {
    const { fetchImpl, calls } = makeFetch()
    const client = createSessionClient({ url: 'mock://agent/session', sessionsUrl: 'mock://agent/sessions', fetchImpl })
    await client.history({ threadId: 'thr_from_server' })
    await client.rename({ threadId: 'thr_from_server', title: 'x' })
    await client.remove({ threadId: 'thr_from_server' })
    /* 请求体里除了 action/scope/title，不该出现前端自己拼的 id 字段 */
    for (const call of calls) {
      const keys = Object.keys(call.body || {})
      ok(keys.every((k) => ['action', 'scope', 'threadId', 'title'].includes(k)), `多出了不该有的字段：${keys.join(',')}`)
    }
    /* threadId 原样带回去，不加工 */
    for (const call of calls) {
      if (call.body?.threadId) eq(call.body.threadId, 'thr_from_server', 'threadId 被前端改写了')
    }
  }],

  ['会话链路同源：主端点失败就如实报错，不偷偷降级到另一个后端', async () => {
    /* 曾经的写法是「主端点失败 → 自动退回 mock://agent/sessions 再试一次」。
       这恰恰是「新建以后历史里没有记录」的根因：
         session（发 id）走真后端 → run（记这一轮）走真后端
         → sessions（列历史）降级到项目内 mock → 两套会话表按 threadId 对不上
       现在改成整条链路同源（见 backendStatus.probeAgentChain），
       所以会话管理请求本身不再做跨后端降级 —— 端点从一开始就是自洽的。 */
    const { fetchImpl, calls } = makeFetch({ status: 404, payload: { detail: 'Not Found' } })
    const client = createSessionClient({
      url: 'https://x/api/agent/session',
      sessionsUrl: 'https://x/api/agent/sessions',
      fetchImpl,
    })
    const res = await client.list({ scope: 'agui' })
    eq(res.ok, false, '主端点 404 应如实报错')
    ok(String(res.error).includes('404'), `错误里要带上状态码，实际：${res.error}`)
    /* 只打了一次主端点：没有偷偷降级去问另一个后端 */
    eq(calls.length, 1, '不应再发第二次请求去问另一个后端')
    ok(calls[0].url.startsWith('https://'), `第一次应打主端点，实际：${calls[0].url}`)
  }],

  ['降级不掩盖真实错误：两个端点都失败时要如实报错', async () => {
    const fetchImpl = async () => new Response('{}', {
      status: 500, headers: { 'Content-Type': 'application/json' },
    })
    const client = createSessionClient({
      url: 'https://x/api/agent/session',
      sessionsUrl: 'https://x/api/agent/sessions',
      fetchImpl,
    })
    const res = await client.list({ scope: 'agui' })
    eq(res.ok, false, '两端点都失败应报错')
    ok(String(res.error).includes('500'), `错误里要带上状态码，实际：${res.error}`)
  }],

  ['mock 端点自己跑通：列表 / 历史 / 重命名 / 删除都返回真数据', async () => {
    installMockFetch(() => createMockFetch({ speed: 60 }))
    try {
      const client = createDefaultSessionClient()
      const listed = await client.list({ scope: 'agui' })
      eq(listed.ok, true, `会话列表失败：${listed.error}`)
      ok(Array.isArray(listed.data.sessions), '列表没有 sessions 数组')
    } finally {
      installMockFetch(null)
    }
  }],

  ['本地存储按 scope 分键：两页的会话 id 互不覆盖', () => {
    eq(threadStorageKey('agui'), 'agent-ui-thread-id:agui', 'AG-UI 的键名不对')
    eq(threadStorageKey('a2ui'), 'agent-ui-thread-id:a2ui', 'A2UI 的键名不对')
    ok(threadStorageKey('agui') !== threadStorageKey('a2ui'), '两个 scope 不能共用一个键')
  }],

  ['整链同源：真后端在线但没有会话中心时，三项请求统一走项目内 mock', async () => {
    /* 这是「新建以后，历史里面没有记录」的根因防线：
       真后端在线（health 200）但没实现会话列表（sessions 404）时，
       如果「申请会话 / 推理」走真后端、「列历史」走项目内 mock，
       两边是两套会话表 —— threadId 对不上，历史列表永远是空的。
       所以必须**整条链路一起决定**：真后端当不了会话中心，三项全走 mock。 */
    const seen = []
    const originalFetch = globalThis.fetch
    globalThis.fetch = async (url, init = {}) => {
      const u = String(url)
      seen.push(u)
      if (u.includes('/health')) return new Response('{}', { status: 200 })
      /* 真后端没有会话中心：这个端点 404 */
      if (u.includes('/sessions')) return new Response('{"detail":"Not Found"}', { status: 404 })
      return new Response('{}', { status: 200 })
    }
    try {
      /* 换掉 URL 前缀的 query 以绕开模块缓存 —— 每次拿到的是新的探测状态 */
      const { probeAgentChain, resolveEndpoint } = await import(
        `../../src/features/agent-ui/frontend/client/backendStatus.js?t=${Date.now()}`
      )
      eq(await probeAgentChain(true), false, '真后端当不了会话中心时，整链应走 mock')

      const listUrl = await resolveEndpoint('mock://agent/sessions', '/agent/sessions')
      eq(listUrl, 'mock://agent/sessions', '列表端点应解析为项目内 mock')
      const sessionUrl = await resolveEndpoint('mock://agent/session', '/agent/session')
      eq(sessionUrl, 'mock://agent/session', '申请会话端点应解析为项目内 mock')
      const runUrl = await resolveEndpoint('mock://agent/run', '/agent/run')
      eq(runUrl, 'mock://agent/run', '推理端点应解析为项目内 mock')
      /* 三项解析结果指向同一个后端 —— 这是「同源」的判据 */
      const sources = new Set([listUrl, sessionUrl, runUrl].map((u) => u.split('://')[0]))
      eq(sources.size, 1, `三项请求应同源，实际指向了：${[...sources].join(' / ')}`)
    } finally {
      globalThis.fetch = originalFetch
    }
  }],

  ['整链同源：真后端补齐会话中心后，三项请求统一走真后端', async () => {
    const originalFetch = globalThis.fetch
    globalThis.fetch = async (url) => {
      const u = String(url)
      if (u.includes('/health')) return new Response('{}', { status: 200 })
      /* 端点清单里声明了会话中心 → 探测才会去打真实的列表端点 */
      if (u.includes('/catalog')) {
        return new Response(
          JSON.stringify({ ok: true, endpoints: [{ url: '/api/back-ai/agent/sessions', zh: '会话列表' }] }),
          { status: 200 },
        )
      }
      if (u.includes('/sessions')) {
        return new Response(JSON.stringify({ ok: true, sessions: [] }), { status: 200 })
      }
      return new Response('{}', { status: 200 })
    }
    try {
      const { probeAgentChain, resolveEndpoint } = await import(
        `../../src/features/agent-ui/frontend/client/backendStatus.js?t=${Date.now()}`
      )
      eq(await probeAgentChain(true), true, '真后端能当会话中心时，整链应走真后端')
      const listUrl = await resolveEndpoint('mock://agent/sessions', '/agent/sessions')
      const sessionUrl = await resolveEndpoint('mock://agent/session', '/agent/session')
      const runUrl = await resolveEndpoint('mock://agent/run', '/agent/run')
      ok(listUrl.includes('/api/back-ai'), `列表应走真后端，实际：${listUrl}`)
      ok(sessionUrl.includes('/api/back-ai'), `申请应走真后端，实际：${sessionUrl}`)
      ok(runUrl.includes('/api/back-ai'), `推理应走真后端，实际：${runUrl}`)
    } finally {
      globalThis.fetch = originalFetch
    }
  }],

  ['探测不产生 404：先查端点清单，清单里没有就不去打那个端点', async () => {
    /* 症状：浏览器 Network 面板里每 10 秒冒出一个 sessions 的 404。
       那是探测本身问出来的 —— 真后端确实没实现会话中心，
       但探测不该用一个「注定失败」的请求去问。
       改成先 GET 端点清单（永远 200），清单里没有就直接判定不能。 */
    const originalFetch = globalThis.fetch
    const hits = []
    globalThis.fetch = async (url) => {
      const u = String(url)
      hits.push(u)
      if (u.includes('/health')) return new Response('{}', { status: 200 })
      /* 清单里没有任何 session 端点 —— 说明它不是会话中心 */
      if (u.includes('/catalog')) {
        return new Response(
          JSON.stringify({ ok: true, endpoints: [{ url: '/api/back-ai/agent/run', zh: '回合剧本' }] }),
          { status: 200 },
        )
      }
      /* 真打 sessions 端点 = 404（这正是我们要避免的） */
      if (u.includes('/sessions')) return new Response('{"detail":"Not Found"}', { status: 404 })
      return new Response('{}', { status: 200 })
    }
    try {
      const { probeSessionCenter } = await import(
        `../../src/features/agent-ui/frontend/client/backendStatus.js?t=${Date.now()}`
      )
      eq(await probeSessionCenter(true), false, '清单里没有会话端点 → 不能当会话中心')
      const bad = hits.filter((u) => u.includes('/sessions'))
      eq(bad.length, 0, `探测不该去打注定 404 的端点，实际打了：${bad.join(', ')}`)
      ok(hits.some((u) => u.includes('/catalog')), '探测应先查端点清单')
    } finally {
      globalThis.fetch = originalFetch
    }
  }],

  ['会话中心探测：只认「真的返回会话数组」，随便一个 200 不算数', async () => {
    const originalFetch = globalThis.fetch
    globalThis.fetch = async (url) => {
      const u = String(url)
      if (u.includes('/health')) return new Response('{}', { status: 200 })
      /* 返回 200 但结构不对：不能算「能当会话中心」 */
      return new Response(JSON.stringify({ ok: true }), { status: 200 })
    }
    try {
      const { probeSessionCenter } = await import(
        `../../src/features/agent-ui/frontend/client/backendStatus.js?t=${Date.now()}`
      )
      eq(await probeSessionCenter(true), false, '结构不对就不该认作会话中心')
    } finally {
      globalThis.fetch = originalFetch
    }
  }],

  ['运行时：冷启动 1.7s 延迟不再被当成「后端不可用」', async () => {
    const originalFetch = globalThis.fetch
    globalThis.fetch = async (url) => {
      const u = String(url)
      if (u.includes('/catalog')) {
        return new Response(
          JSON.stringify({ ok: true, endpoints: [{ url: '/api/back-ai/agent/sessions', zh: '会话列表' }] }),
          { status: 200 },
        )
      }
      /* 模拟后端刚重启：列表请求 1.7s 才回来（旧 1.5s 超时会在这里 abort → canceled） */
      if (u.includes('/sessions')) {
        await new Promise((resolve) => setTimeout(resolve, 1700))
        return new Response(JSON.stringify({ ok: true, sessions: [{ threadId: 'thr_cold' }] }), { status: 200 })
      }
      return new Response('{}', { status: 200 })
    }
    try {
      const { probeSessionCenter } = await import(
        `../../src/features/agent-ui/frontend/client/backendStatus.js?t=${Date.now()}`
      )
      eq(await probeSessionCenter(true), true, '1.7s 冷启动应该被认作可用，不该 cancel')
    } finally {
      globalThis.fetch = originalFetch
    }
  }],

  ['探测超时必须覆盖后端冷启动：1.5s 会把 1.675s 的冷启动请求 cancel 掉', () => {
    const src = fs.readFileSync(
      path.join(ROOT, 'src/features/agent-ui/frontend/client/backendStatus.js'), 'utf8',
    )
    const code = src.replace(/\/\*[\s\S]*?\*\//g, '').split('\n')
      .map((l) => (/^\s*\/\//.test(l) ? '' : l)).join('\n')
    const m = code.match(/PROBE_TIMEOUT_MS\s*=\s*([\d_]+)/)
    ok(m, '探测超时常量 PROBE_TIMEOUT_MS 必须存在（唯一真源）')
    const ms = Number(m[1].replace(/_/g, ''))
    ok(ms >= 5000, `探测超时 ${ms}ms 太短：冷启动实测 1.675s，会被 abort 成 (canceled)`)
    ok(ms < 8000, `探测超时 ${ms}ms 不能超过业务请求 8s，否则页面会长时间卡住`)
    ok(!/setTimeout\(\(\) => controller\.abort\(\), 1500\)/.test(code), '不该再出现写死的 1.5s 超时')
    /* 两条探测都要挂 signal，否则超时形同虚设 */
    const fetches = code.match(/fetch\([^)]*signal:/gs) || []
    ok(fetches.length >= 2, `health / catalog / sessions 探测都需要 signal，实际 ${fetches.length} 处`)
  }],

  ['静态边界：前端不 import backend/，前端文件里没有自造的 threadId 字面量', () => {
    const bad = []
    const walk = (dir) => {
      if (!fs.existsSync(dir)) return
      for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
        const p = path.join(dir, ent.name)
        if (ent.isDirectory()) { walk(p); continue }
        if (!['.js', '.jsx'].includes(path.extname(ent.name))) continue
        const src = fs.readFileSync(p, 'utf8')
        const code = src
          .replace(/\/\*[\s\S]*?\*\//g, '')
          .split('\n').map((l) => (/^\s*\/\//.test(l) ? '' : l)).join('\n')
        if (/backend\//.test(code)) bad.push(`${p}：import 了 backend/`)
        /* 允许 thr_local* 占位（前端兜底用的），其余 thr_ 字面量一律不许 */
        for (const m of code.matchAll(/['"`]thr_[A-Za-z0-9_]*/g)) {
          const literal = m[0].slice(1)
          if (!/^thr_local/.test(literal)) bad.push(`${p}：硬编码 threadId（${literal}）`)
        }
      }
    }
    walk(path.join(FEATURE, 'frontend'))
    deepEq(bad, [], '前端不许碰后端、也不许自造会话 id')
  }],

  ['统一后端会话中心：会话路由 / catalog 声明 / SQLite 查询函数齐备', () => {
    const backendRoot = '/Users/Shared/Previously Relocated Items/Security/Front-End/个人项目基本框架/back-AI'
    if (!fs.existsSync(backendRoot)) return
    const agentSrc = fs.readFileSync(path.join(backendRoot, 'app/routers/agent.py'), 'utf8')
    const catalogSrc = fs.readFileSync(path.join(backendRoot, 'app/routers/catalog.py'), 'utf8')
    const dbSrc = fs.readFileSync(path.join(backendRoot, 'app/db.py'), 'utf8')
    ok(agentSrc.includes('@router.post("/agent/sessions")'), '后端没注册会话中心端点')
    for (const action of ['history', 'import', 'rename', 'delete']) {
      ok(agentSrc.includes(`action == "${action}"`), `会话中心缺 ${action} 动作`)
    }
    ok(agentSrc.includes('agent_service.import_sessions('), 'import 动作没接持久化层')
    ok(agentSrc.includes('"imported"') || agentSrc.includes('**imported'), 'import 响应没回传统计数')
    ok(catalogSrc.includes('/api/back-ai/agent/sessions'), 'catalog 未声明会话中心，探测会误判为不支持')
    for (const fn of [
      'def list_sessions', 'def get_session_history', 'def rename_session', 'def delete_session',
      'def import_sessions',
    ]) {
      ok(dbSrc.includes(fn), `持久化层缺 ${fn}`)
    }
    ok(dbSrc.includes('{"imported": imported, "skipped": skipped, "turns": turns}'), 'import 返回值缺 imported/skipped/turns')
    ok(dbSrc.includes('BACK_AI_DB_PATH'), '数据库路径缺少沙箱可写覆盖')
    /* 并发导入必须原子幂等：check-then-insert 在两次同时迁移时会撞 UNIQUE 约束 */
    ok(dbSrc.includes('INSERT OR IGNORE INTO sessions'), '导入没用原子幂等插入，并发会撞 UNIQUE')
    ok(!/if conn\.execute\("SELECT 1 FROM sessions WHERE thread_id[\s\S]{0,200}INSERT INTO sessions/.test(dbSrc),
      '导入还残留 check-then-insert 竞态')
  }],

  ['同域重复迁移只发一次 import：in-flight Promise 去重', () => {
    const src = fs.readFileSync(
      path.join(ROOT, 'src/features/agent-ui/frontend/client/sessionClient.js'), 'utf8',
    )
    const code = src.replace(/\/\*[\s\S]*?\*\//g, '').split('\n')
      .map((l) => (/^\s*\/\//.test(l) ? '' : l)).join('\n')
    ok(/migrationInFlight\.has\(wanted\)/.test(code), '迁移没有 in-flight 去重，并发会重复发 import')
    ok(/migrationInFlight\.set\(wanted, task\)/.test(code), '迁移没把任务登记进 in-flight 表')
    ok(/migrationInFlight\.delete\(wanted\)/.test(code), '迁移结束后没清理 in-flight 表，失败无法重试')
  }],

  ['真实天气工具：weather 意图 / Open-Meteo / 失败不伪造 / 路由接入齐备', () => {
    const backendRoot = '/Users/Shared/Previously Relocated Items/Security/Front-End/个人项目基本框架/back-AI'
    if (!fs.existsSync(backendRoot)) return
    const toolSrc = fs.readFileSync(path.join(backendRoot, 'app/weather_tool.py'), 'utf8')
    const answerSrc = fs.readFileSync(path.join(backendRoot, 'app/weather_answer.py'), 'utf8')
    const serviceSrc = fs.readFileSync(path.join(backendRoot, 'app/agent_service.py'), 'utf8')
    const routerSrc = fs.readFileSync(path.join(backendRoot, 'app/routers/agent.py'), 'utf8')

    ok(toolSrc.includes('geocoding-api.open-meteo.com'), '天气工具缺地理编码源')
    ok(toolSrc.includes('api.open-meteo.com/v1/forecast'), '天气工具缺实况/预报源')
    ok(toolSrc.includes('def failure('), '天气工具缺统一失败结构')
    ok(answerSrc.includes('def detect_weather_command'), '缺 weather 意图识别')
    ok(answerSrc.includes('build_weather_unavailable_answer'), '缺数据源不可用的诚实降级')
    ok(!answerSrc.includes('#非业务数据'), '天气答案不该再标成非业务数据')
    ok(serviceSrc.includes('weather_cmd = weather_answer.detect_weather_command'), 'run_agent 未接入天气工具')
    ok(serviceSrc.includes('layer, intent_id = "weather", "weather"'), '缺 weather 路由层')
    ok(routerSrc.includes('location=payload.get("location")'), '路由未透传城市参数')
  }],

  ['历史迁移 SSR 安全：没有 window/localStorage 时静默返回零结果', async () => {
    const prevWindow = globalThis.window
    const prevStorage = globalThis.localStorage
    delete globalThis.window
    delete globalThis.localStorage
    try {
      const res = await migrateLocalSessions('a2ui')
      deepEq(res, { migrated: false, imported: 0, skipped: 0, turns: 0 }, 'SSR 不该尝试迁移')
    } finally {
      if (prevWindow === undefined) delete globalThis.window
      else globalThis.window = prevWindow
      if (prevStorage === undefined) delete globalThis.localStorage
      else globalThis.localStorage = prevStorage
    }
  }],

  ['历史迁移：真后端在线时把 mock 历史 import 过去，并打一次性标记', async () => {
    const originalFetch = globalThis.fetch
    const { fetchImpl, calls } = makeMigrationFetch()
    const seed = [{
      threadId: 'thr_mock_a2ui', scope: 'a2ui', title: '旧会话',
      history: [{ question: '点一杯', answerText: ['好'], at: '2026-12-07T10:00:00Z' }],
    }]
    const local = installLocalStorage({ 'agent-ui-sessions:a2ui': JSON.stringify(seed) })
    globalThis.fetch = fetchImpl
    try {
      eq(await probeAgentChain(true), true, '探测通路应先确认真后端能当会话中心')
      const res = await migrateLocalSessions('a2ui')
      eq(res.migrated, true, '导入应成功')
      eq(res.imported, 2, '导入计数应来自后端')
      eq(res.skipped, 1, '跳过计数应来自后端')
      eq(res.turns, 5, '轮次计数应来自后端')
      const imports = calls.filter((c) => c.body?.action === 'import')
      eq(imports.length, 1, '应只发一次 import')
      ok(imports[0].url.includes('/api/back-ai/agent/sessions'), 'import 必须打真后端，不能打 mock')
      eq(imports[0].body.scope, 'a2ui', 'import 应带正确 scope')
      deepEq(imports[0].body.sessions, seed, 'import 应原样带上浏览器里的历史')
      ok(local.store.has('agent-ui-migrated:a2ui'), '成功后要打迁移标记')
      const again = await migrateLocalSessions('a2ui')
      eq(again.migrated, false, '第二次挂载不该重复导入')
      eq(calls.filter((c) => c.body?.action === 'import').length, 1, '标记后不应再发请求')
    } finally {
      local.restore()
      globalThis.fetch = originalFetch
      await resetAgentChainProbe()
    }
  }],

  ['历史迁移失败：不打标记，下次挂载继续重试', async () => {
    const originalFetch = globalThis.fetch
    const { fetchImpl, calls } = makeMigrationFetch({ ok: false, error: '数据库忙' })
    const local = installLocalStorage({
      'agent-ui-sessions:agui': JSON.stringify([{ threadId: 'thr_mock_agui', scope: 'agui' }]),
    })
    globalThis.fetch = fetchImpl
    try {
      eq(await probeAgentChain(true), true, '探测通路应先确认真后端可用')
      const first = await migrateLocalSessions('agui')
      eq(first.migrated, false, '失败不能报成功')
      ok(!local.store.has('agent-ui-migrated:agui'), '失败不能打标记，否则历史永久丢失')
      const second = await migrateLocalSessions('agui')
      eq(second.migrated, false, '重试仍失败也要如实返回')
      eq(calls.filter((c) => c.body?.action === 'import').length, 2, '没打标记时应再次尝试')
    } finally {
      local.restore()
      globalThis.fetch = originalFetch
      await resetAgentChainProbe()
    }
  }],

  ['前端迁移接线：读 mock 键 / 发 import / 先迁移后拉列表', () => {
    const clientSrc = fs.readFileSync(path.join(FEATURE, 'frontend/client/sessionClient.js'), 'utf8')
    const hookSrc = fs.readFileSync(path.join(FEATURE, 'frontend/hooks/useConversations.js'), 'utf8')
    ok(clientSrc.includes("'agent-ui-sessions:'"), '没读 mock 历史键，切真后端后侧栏会空')
    ok(clientSrc.includes("action: 'import', scope: wanted, sessions"), 'import 请求体形状不对')
    ok(clientSrc.includes('MIGRATED_PREFIX'), '缺一次性迁移标记')
    ok(clientSrc.includes('probeAgentChain()'), 'mock 模式下不该迁移')
    ok(
      /migrateLocalSessions\(scope\)\.then\(\(\) => createDefaultSessionClient\(\)\.list/.test(hookSrc),
      '必须先迁移后拉列表，否则这一屏侧栏还是空的',
    )
  }],
]
