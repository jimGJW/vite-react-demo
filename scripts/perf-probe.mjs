/* 性能实测探针：CDP 驱动本机 headless Chrome，关缓存冷加载，逐路由采集
   - JS 传输字节（transferSize 合计）与 JS 请求数、资源请求总数
   - FCP / loadEventEnd / 主内容区出现耗时
   - 汇总 JS 传输量 Top5，明细写入 /tmp/perf-probe-result.json

   ── 与 test:browser 的分工 ──────────────────────────────
   • browser-smoke 回答「页面能不能跑」：console error / 未捕获异常 / 内容是否渲染
   • 本脚本回答「页面有多重」：冷加载下每个路由真正下载了多少 JS、多久看到内容
   • Chrome 启动 / 连接 / 标签页重试逻辑与 browser-smoke 保持一致——
     那套 plumbing 在本机验证过可靠，不要随手改

   跑法：npm run test:perf                     # 全部路由（dev server 需先起）
        BASE_URL=http://localhost:5174 npm run test:perf
        ROUTES=/zhen-war,/stars npm run test:perf
*/
import { spawn, execFileSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { requestBrowserLaunch, resolveBrowser } from './lib/browser-gate.mjs'

const ROOT = path.resolve(import.meta.dirname, '..')
const BASE = (process.env.BASE_URL || 'http://localhost:5173').replace(/\/$/, '')
const CHROME = resolveBrowser()
requestBrowserLaunch('性能 冒烟')
const DEBUG_PORT = Number(process.env.CDP_PORT || 9333)
const SESSION_KEY = 'starfleet.session'
/** 单页最长等待（ms）：lazy 页面要下载 chunk，太短会误判 */
const PAGE_TIMEOUT = 20000
/** 取主内容区文本：整页 innerText 会被侧边导航占满，看不出页面到底渲染了什么 */
const MAIN_TEXT = `((document.querySelector('main[role="main"]')||document.body).innerText||'').replace(/\\s+/g,' ').slice(0,100)`

/* ---------- 1. 从 App.jsx 解析路由（自动同步，不用手维护清单） ---------- */
function parseRoutes() {
  const src = fs.readFileSync(path.join(ROOT, 'src/App.jsx'), 'utf8')
  const routes = []
  const abs = [...src.matchAll(/<Route\s+path="(\/[^"]*)"/g)].map((m) => m[1])
  const hasIndex = /<Route\s+index\s+element/.test(src)
  const rel = [...src.matchAll(/<Route\s+path="([^"/][^"]*)"/g)].map((m) => m[1])

  if (hasIndex) routes.push('/')
  for (const p of rel) if (p !== '*') routes.push(`/${p}`)
  for (const p of abs) if (p !== '/*') routes.push(p)
  return [...new Set(routes)].sort()
}

const wanted = process.env.ROUTES
  ? process.env.ROUTES.split(',').map((s) => s.trim())
  : parseRoutes()

/* ---------- 2. 极简 CDP 客户端（与 browser-smoke 同一套，勿改） ---------- */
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
        }, 60000)
      })
    },
    on(fn) {
      listeners.push(fn)
    },
  }
}

const sleep = (ms) => new Promise((r) => setTimeout(r))

/* HTTP 交互一律走 curl 子进程，不用父进程的 fetch。
   原因（2026-11-11 实测）：沙箱环境下，父 Node 进程在 Chrome 启动窗口内发 HTTP
   请求会卡死 Chrome 的初始化（进程活着但不绑调试端口、stderr 全空、profile 零文件）。
   把网络 syscall 隔离到独立的 curl 进程后稳定恢复。WebSocket 不受影响——
   它只在 Chrome 起来之后建连。 */
function curl(url, { method = 'GET', timeout = 5 } = {}) {
  try {
    const out = execFileSync(
      'curl',
      ['-s', '-X', method, '--max-time', String(timeout), url],
      { stdio: ['ignore', 'pipe', 'ignore'], timeout: (timeout + 2) * 1000 },
    )
    return out ? out.toString('utf8') : ''
  } catch {
    return null
  }
}

async function waitForTargetReady() {
  // 冷启动（尤其 headless Chrome 首次拉起）调试端口可能要 20~40s 才就绪，
  // 写死 18s 会把偶发的慢启动误判成「脚本故障」。放宽到 90s 并允许环境变量覆盖。
  const LIMIT = Number(process.env.CDP_WAIT) || 90
  for (let i = 0; i < LIMIT; i += 1) {
    const body = curl(`http://127.0.0.1:${DEBUG_PORT}/json/version`, { timeout: 3 })
    if (body && body.includes('Browser')) return true
    await sleep(1000)
  }
  return false
}

/* ---------- 3. 启动 headless Chrome（与 browser-smoke 同一套，勿改） ---------- */
function launchChrome() {
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'perf-probe-'))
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
  /* 收集 stderr：Chrome 启动失败（端口占用 / 沙箱拦截 / 版本不兼容）时信息只走 stderr */
  let stderrLog = ''
  proc.stderr?.setEncoding('utf8')
  proc.stderr?.on('data', (chunk) => {
    stderrLog += chunk
    if (stderrLog.length > 4000) stderrLog = stderrLog.slice(-4000)
  })
  return { proc, userDataDir, getStderr: () => stderrLog.trim() }
}

/* ---------- 4. 主流程 ---------- */
const routes = wanted
if (!routes.length) {
  console.error('未能从 src/App.jsx 解析出任何路由，脚本中止')
  process.exit(1)
}

// dev server 探活
{
  const body = curl(BASE, { timeout: 5 })
  if (!body) {
    console.error(`dev server 不可达（${BASE}）`)
    console.error('请先另开终端执行：npm run dev')
    process.exit(1)
  }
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
  const err = getStderr()
  if (err) console.error(`Chrome stderr:\n${err}`)
  process.exit(1)
}
/* 端口就绪 ≠ target 就绪：刚起的新实例还在初始化，立刻发命令容易挂住 */
await sleep(800)

/* 开标签页：新起的实例偶尔会在「端口已就绪」之后才真正可用，
   单次的失败直接退出会把偶发抖动误判成脚本故障，这里重试几次 */
async function openTab() {
  // 某些 Chrome 版本/环境下 /json/new 会挂起（创建 target 后同步导航导致），
  // 必须给 curl 加超时，否则脚本会无限卡死。
  const body = curl(`http://127.0.0.1:${DEBUG_PORT}/json/new?${encodeURIComponent(BASE)}`, {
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
  const body = curl(`http://127.0.0.1:${DEBUG_PORT}/json`, { timeout: 8 })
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
const evaluate = async (expr) => {
  const r = await cdp.send('Runtime.evaluate', {
    expression: expr,
    returnByValue: true,
    awaitPromise: true,
  })
  return r?.result?.value
}

await cdp.send('Runtime.enable')
await cdp.send('Page.enable')
await cdp.send('Network.enable')
// 关缓存：量的是真实冷加载（每个访客第一次到访的场景）
await cdp.send('Network.setCacheDisabled', { cacheDisabled: true })

/* 注入登录态：守卫下的页面否则会全部重定向到 /login */
await cdp.send('Page.navigate', { url: BASE })
await sleep(800)
await evaluate(
  `localStorage.setItem(${JSON.stringify(SESSION_KEY)}, JSON.stringify({ name: 'perf', loginAt: Date.now() }))`,
)

/* ---------- 5. 逐路由冷加载采集 ---------- */
const results = []
for (const route of routes) {
  await cdp.send('Page.navigate', { url: `${BASE}${route}` })
  const t0 = Date.now()
  let contentMs = null
  while (Date.now() - t0 < PAGE_TIMEOUT) {
    await sleep(200)
    const state = await evaluate(
      `(function(){var m=document.querySelector('main[role="main"]')||document.body;
        return JSON.stringify({len:(m.innerText||'').trim().length, loading:!!document.querySelector('.page-loading')})})()`,
    )
    let len = 0
    try {
      const parsed = JSON.parse(state)
      len = parsed.len
      if (len > 40 && !parsed.loading) {
        contentMs = Date.now() - t0
        break
      }
    } catch {
      /* evaluate 失败时继续轮询 */
    }
  }
  await sleep(300)
  const stats = await evaluate(`(function(){
    try {
    var res = performance.getEntriesByType('resource');
    var js = res.filter(function(r){return /\\.js(\\?|$)/.test(r.name) || r.initiatorType === 'script'});
    var nav = performance.getEntriesByType('navigation')[0] || {};
    var paint = performance.getEntriesByType('paint') || [];
    function pick(n){for(var i=0;i<paint.length;i++)if(paint[i].name===n)return Math.round(paint[i].startTime);return null}
    return JSON.stringify({
      jsBytes: js.reduce(function(s,r){return s + (r.transferSize||0)}, 0),
      jsCount: js.length,
      reqCount: res.length,
      totalBytes: res.reduce(function(s,r){return s + (r.transferSize||0)}, 0),
      fcp: pick('first-contentful-paint'),
      loadEnd: nav.loadEventEnd ? Math.round(nav.loadEventEnd) : null,
      domReady: nav.domContentLoadedEventEnd ? Math.round(nav.domContentLoadedEventEnd) : null
    })
    } catch (e) { return 'ERR:' + (e && e.message) }
  })()`)
  let m = {}
  try { m = JSON.parse(stats) } catch { /* 忽略 */ }
  results.push({ route, ...m, contentMs })
  const kb = (b) => `${Math.round((b || 0) / 1024)}K`
  console.log(
    `${route.padEnd(22)} js=${kb(m.jsBytes).padStart(7)} (${String(m.jsCount).padStart(3)}个)  ` +
      `FCP=${String(m.fcp).padStart(5)}ms  load=${String(m.loadEnd).padStart(5)}ms  ` +
      `内容出现=${contentMs === null ? ' 超时' : `${String(contentMs).padStart(5)}ms`}`,
  )
}

await ws.close()
chrome.kill('SIGKILL')
try {
  fs.rmSync(userDataDir, { recursive: true, force: true })
} catch {
  /* 忽略清理失败 */
}

/* ---------- 6. 报告 ---------- */
const heavy = [...results].sort((a, b) => (b.jsBytes || 0) - (a.jsBytes || 0)).slice(0, 5)
console.log('\n── JS 传输量 Top5 ──')
for (const r of heavy) {
  console.log(`${r.route.padEnd(22)} ${Math.round((r.jsBytes || 0) / 1024)}K  ${r.jsCount} 个 js 请求`)
}
fs.writeFileSync('/tmp/perf-probe-result.json', JSON.stringify(results, null, 2))
console.log('\n明细已写入 /tmp/perf-probe-result.json')
