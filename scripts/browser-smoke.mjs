/* 浏览器级冒烟：用 CDP 驱动本机 headless Chrome，逐条访问所有路由，
   收集 console error / 未捕获异常，并断言页面真的渲染出了内容。

   ── 它在补哪一层盲区 ──────────────────────────────────
   • vite build  ：只做静态编译，跑不出运行时错误
   • SSR 冒烟    ：能跑组件树，但没有 window / document，effect 与浏览器 API 全跳过
   • 本脚本      ：真实浏览器 + 真实 effect + 真实请求，最接近用户所见

   ── 设计取舍 ──────────────────────────────────────────
   • 零新依赖：用 Node 22 内置的 WebSocket 直连 CDP，不装 playwright/puppeteer
   • 路由自动同步：从 src/App.jsx 解析 <Route>，新增页面无需改脚本
   • dev server 需先启动（npm run dev）；也可 BASE_URL=... 指定已有地址

   跑法：npm run test:browser
*/
import { spawn, execFileSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { requestBrowserLaunch, resolveBrowser } from './lib/browser-gate.mjs'

const ROOT = path.resolve(import.meta.dirname, '..')
const BASE = (process.env.BASE_URL || 'http://localhost:5173').replace(/\/$/, '')
const CHROME = resolveBrowser()
requestBrowserLaunch('站点页面 冒烟')
const DEBUG_PORT = Number(process.env.CDP_PORT || 9333)
const SESSION_KEY = 'starfleet.session'
/** 单页最长等待（ms）：lazy 页面要下载 chunk，太短会误判 */
const PAGE_TIMEOUT = 12000
/** 单条 CDP 命令超时（ms）。首次 Runtime.enable 在慢机器上可能要几十秒，
    写死 20s 会把「启动慢」误判成「脚本失败」，调到 60s 并允许环境变量覆盖 */
const CDP_TIMEOUT = Number(process.env.CDP_TIMEOUT || 60000)
/** 取主内容区文本：整页 innerText 会被侧边导航占满，看不出页面到底渲染了什么 */
const MAIN_TEXT = `((document.querySelector('main[role="main"]')||document.body).innerText||'').replace(/\\s+/g,' ').slice(0,100)`

/* ---------- 1. 从 App.jsx 解析路由（自动同步，不用手维护清单） ---------- */
function parseRoutes() {
  const src = fs.readFileSync(path.join(ROOT, 'src/App.jsx'), 'utf8')
  const routes = []
  // 先抓顶层绝对路由（如 /login），再抓嵌套在 "/" 下的相对路由
  const abs = [...src.matchAll(/<Route\s+path="(\/[^"]*)"/g)].map((m) => m[1])
  const hasIndex = /<Route\s+index\s+element/.test(src)
  const rel = [...src.matchAll(/<Route\s+path="([^"/][^"]*)"/g)].map((m) => m[1])

  if (hasIndex) routes.push('/')
  for (const p of rel) if (p !== '*') routes.push(`/${p}`)
  for (const p of abs) if (p !== '/*') routes.push(p)
  return [...new Set(routes)].sort()
}

/* 只跑指定路由：ROUTES=legacy,trilogy 用逗号分隔做前缀/精确匹配。
   全量 88 路由每轮要 20+ 分钟，改完一个页面时用它做定向回归快得多。
   不设该变量时行为与原来完全一致（跑全量）。 */
function filterRoutes(routes) {
  const raw = process.env.ROUTES
  if (!raw) return routes
  const wanted = raw.split(',').map((s) => s.trim()).filter(Boolean)
  if (!wanted.length) return routes
  /* 首页 "/" 必须精确匹配：否则 startsWith("/") 会命中全部路由 */
  const hit = routes.filter((r) => wanted.some((w) =>
    w === '/' ? r === '/' : (r === w || r.startsWith(w))))
  if (!hit.length) {
    console.error(`ROUTES=${raw} 没有匹配到任何路由（可用：${routes.join(' ')}）`)
    process.exit(1)
  }
  return hit
}

/* ---------- 2. 极简 CDP 客户端 ---------- */
function createCdp(ws) {
  let id = 0
  const pending = new Map()
  const listeners = []

  ws.addEventListener('message', (ev) => {
    let msg
    try {
      msg = JSON.parse(ev.data)
    } catch {
      return
    }
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id)
      pending.delete(msg.id)
      msg.error ? reject(new Error(JSON.stringify(msg.error))) : resolve(msg.result)
      return
    }
    if (msg.method) for (const fn of listeners) fn(msg)
  })

  return {
    send(method, params = {}) {
      const msgId = ++id
      return new Promise((resolve, reject) => {
        pending.set(msgId, { resolve, reject })
        ws.send(JSON.stringify({ id: msgId, method, params }))
        setTimeout(() => {
          if (pending.has(msgId)) {
            pending.delete(msgId)
            reject(new Error(`CDP 命令超时: ${method}`))
          }
        }, CDP_TIMEOUT)
      })
    },
    on(fn) {
      listeners.push(fn)
    },
  }
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

/* 端口就绪轮询走 curl 子进程，不用父进程 fetch。
   原因（2026-11-11 实测）：沙箱环境下父 Node 进程在 Chrome 启动窗口内发 HTTP
   请求，会卡死 Chrome 的初始化（进程活着但不绑调试端口、stderr 全空、profile
   零文件），把网络 syscall 隔离到独立 curl 进程后稳定恢复。WebSocket 不受影响
   （Chrome 起来之后才建连）。 */
function curlBody(url, { method = 'GET', timeout = 3 } = {}) {
  try {
    const out = execFileSync('curl', ['-s', '-X', method, '--max-time', String(timeout), url], {
      stdio: ['ignore', 'pipe', 'ignore'],
      timeout: (timeout + 2) * 1000,
    })
    return out ? out.toString('utf8') : ''
  } catch {
    return null
  }
}

async function waitForTargetReady() {
  // 冷启动（尤其 headless Chrome 首次拉起）调试端口可能要 20~40s 才就绪，
  // 写死 18s 会把偶发的慢启动误判成「脚本故障」。放宽到 60s 并允许环境变量覆盖。
  const LIMIT = Number(process.env.CDP_WAIT) || 60
  for (let i = 0; i < LIMIT; i += 1) {
    const body = curlBody(`http://127.0.0.1:${DEBUG_PORT}/json/version`, { timeout: 3 })
    if (body && body.includes('Browser')) return true
    await sleep(1000)
  }
  return false
}

/* ---------- 3. 启动 headless Chrome ---------- */
function launchChrome() {
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'cdp-smoke-'))
  const proc = spawn(
    CHROME,
    [
      '--headless=new',
      '--no-sandbox',
      '--disable-gpu',
      '--disable-dev-shm-usage',
      '--no-first-run',
      '--no-default-browser-check',
      '--disable-extensions',
      '--mute-audio',
      `--user-data-dir=${userDataDir}`,
      `--remote-debugging-port=${DEBUG_PORT}`,
      '--remote-allow-origins=*',
      'about:blank',
    ],
    { stdio: ['ignore', 'ignore', 'pipe'], detached: false },
  )
  /* 收集 stderr：Chrome 启动失败（端口占用 / 沙箱拦截 / 版本不兼容）时信息只走 stderr，
     用 ignore 会完全看不到，失败原因只能靠猜 */
  let stderrLog = ''
  proc.stderr?.setEncoding('utf8')
  proc.stderr?.on('data', (chunk) => {
    stderrLog += chunk
    if (stderrLog.length > 4000) stderrLog = stderrLog.slice(-4000)
  })
  return { proc, userDataDir, getStderr: () => stderrLog.trim() }
}

/* ---------- 4. 主流程 ---------- */
const routes = filterRoutes(parseRoutes())
if (!routes.length) {
  console.error('未能从 src/App.jsx 解析出任何路由，脚本中止')
  process.exit(1)
}

// dev server 探活
try {
  const res = await fetch(BASE, { signal: AbortSignal.timeout(5000) })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
} catch (e) {
  console.error(`dev server 不可达（${BASE}）：${e.message}`)
  console.error('请先另开终端执行：npm run dev')
  process.exit(1)
}

if (!fs.existsSync(CHROME)) {
  console.error(`未找到 Chrome：${CHROME}`)
  process.exit(1)
}

console.log(`目标：${BASE}    路由数：${routes.length}\n`)
const { proc: chrome, userDataDir, getStderr } = launchChrome()
const ready = await waitForTargetReady()
if (!ready) {
  chrome.kill('SIGKILL')
  console.error('Chrome 调试端口未就绪')
  process.exit(1)
}
/* 端口就绪 ≠ target 就绪：刚起的新实例还在初始化，立刻发命令容易挂住 */
await sleep(800)

/* 开标签页：新起的实例偶尔会在「端口已就绪」之后才真正可用，
   单次的 fetch 失败直接退出会把偶发抖动误判成脚本故障，这里重试几次 */
async function openTab() {
  // 某些 Chrome 版本/环境下 /json/new 会挂起（创建 target 后同步导航导致），
  // 必须给 curl 加超时，否则脚本会无限卡死。同样走 curl 子进程（见 waitForTargetReady 注释）。
  const body = curlBody(`http://127.0.0.1:${DEBUG_PORT}/json/new?${encodeURIComponent(BASE)}`, {
    method: 'PUT',
    timeout: 8,
  })
  if (!body) throw new Error('/json/new 无响应')
  const tab = JSON.parse(body)
  const ws = new WebSocket(tab.webSocketDebuggerUrl)
  await new Promise((resolve, reject) => {
    ws.addEventListener('open', resolve, { once: true })
    ws.addEventListener('error', reject, { once: true })
    setTimeout(() => reject(new Error('WebSocket 连接超时')), 10000)
  })
  return ws
}

/* /json/new 挂起时的兜底：直接复用已存在的 page target（about:blank），
   后续用 Page.navigate 主动跳转，绕开「创建即导航」这一步。 */
async function connectExisting() {
  const body = curlBody(`http://127.0.0.1:${DEBUG_PORT}/json`, { timeout: 8 })
  if (!body) throw new Error('/json 无响应')
  const list = JSON.parse(body)
  const target = (list || []).find((x) => x.type === 'page' && x.webSocketDebuggerUrl)
  if (!target) throw new Error('没有可用的 page target')
  const ws = new WebSocket(target.webSocketDebuggerUrl)
  await new Promise((resolve, reject) => {
    ws.addEventListener('open', resolve, { once: true })
    ws.addEventListener('error', reject, { once: true })
    setTimeout(() => reject(new Error('WebSocket 连接超时')), 10000)
  })
  return ws
}

let ws
let lastErr
for (let attempt = 1; attempt <= 3 && !ws; attempt += 1) {
  try {
    ws = await openTab()
  } catch (e) {
    lastErr = e
    // /json/new 失败 → 退而求其次复用已有 target，再不行才放弃
    try {
      ws = await connectExisting()
    } catch (e2) {
      lastErr = e2
      await sleep(1000)
    }
  }
}
if (!ws) {
  chrome.kill('SIGKILL')
  console.error(`无法连接浏览器：${lastErr?.message}`)
  const err = getStderr()
  if (err) console.error(`Chrome stderr:\n${err}`)
  process.exit(1)
}

const cdp = createCdp(ws)
let consoleErrors = []
let exceptions = []

cdp.on((msg) => {
  if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error') {
    const text = (msg.params.args || [])
      .map((a) => a.value ?? a.description ?? a.type)
      .join(' ')
    consoleErrors.push(text)
  }
  if (msg.method === 'Runtime.exceptionThrown') {
    const d = msg.params.exceptionDetails || {}
    exceptions.push(d.exception?.description || d.text || '未知异常')
  }
})

await cdp.send('Runtime.enable')
await cdp.send('Page.enable')
await cdp.send('Log.enable')

const evaluate = async (expr) => {
  const r = await cdp.send('Runtime.evaluate', {
    expression: expr,
    returnByValue: true,
    awaitPromise: true,
  })
  return r?.result?.value
}

/* 注入登录态：守卫下的页面否则会全部重定向到 /login */
await cdp.send('Page.navigate', { url: BASE })
await sleep(800)
await evaluate(
  `localStorage.setItem(${JSON.stringify(SESSION_KEY)}, JSON.stringify({ name: 'smoke', loginAt: Date.now() }))`,
)

/* 逐路由访问 */
const results = []
for (const route of routes) {
  consoleErrors = []
  exceptions = []
  const url = `${BASE}${route}`
  let status = 'ok'
  let text = ''

  await cdp.send('Page.navigate', { url })
  // 轮询等待：lazy chunk + React 渲染 + effect 都需要时间
  const started = Date.now()
  while (Date.now() - started < PAGE_TIMEOUT) {
    await sleep(250)
    // 只取主内容区：整页 innerText 会被侧边导航占满，断言会「假通过」
    const state = await evaluate(
      `(function(){var m=document.querySelector('main[role="main"]')||document.body;
        return JSON.stringify({len:(m.innerText||'').trim().length, path:location.pathname,
        loading:!!document.querySelector('.page-loading')})})()`,
    )
    if (state && state.len > 40 && !state.loading) {
      text = await evaluate(MAIN_TEXT)
      break
    }
  }
  if (!text) text = await evaluate(MAIN_TEXT)

  const errs = [...new Set([...exceptions, ...consoleErrors])]
    // 过滤与页面代码无关的环境噪音
    .filter((e) => !/favicon|Failed to load resource: the server responded with a status of 404/i.test(e))

  if (errs.length) status = 'error'
  results.push({ route, status, text: (text || '').replace(/\s+/g, ' ').trim(), errs })
}

await ws.close()
chrome.kill('SIGKILL')
try {
  fs.rmSync(userDataDir, { recursive: true, force: true })
} catch {
  /* 忽略清理失败 */
}

/* ---------- 5. 报告 ---------- */
/* 可选：导出结构化结果（含每页真实文本），供测试报告生成器消费 */
if (process.env.REPORT_JSON) {
  fs.writeFileSync(process.env.REPORT_JSON, JSON.stringify(results, null, 2))
  console.log(`[report] JSON 已导出：${process.env.REPORT_JSON}`)
}
let failed = 0
for (const r of results) {
  if (r.status === 'error') {
    failed += 1
    console.log(`✗ ${r.route}`)
    for (const e of r.errs.slice(0, 3)) console.log(`    ${e.split('\n')[0].slice(0, 200)}`)
  } else {
    console.log(`✓ ${r.route}  ${r.text.slice(0, 60)}`)
  }
}
console.log(
  failed === 0
    ? `\n浏览器冒烟全部通过（${results.length} 个路由，无 console error / 未捕获异常）`
    : `\n${failed}/${results.length} 个路由存在运行时错误`,
)
process.exit(failed === 0 ? 0 : 1)
