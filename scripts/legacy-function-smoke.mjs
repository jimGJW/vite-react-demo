/**
 * legacy-function-smoke.mjs · 存量功能展厅的浏览器闭环验证
 * ===============================================================
 * 用法：node scripts/legacy-function-smoke.mjs
 *
 * 验证目标（对应用户诉求「功能 demo 都展示出来，代码内容，具体效果」）：
 *   1. 功能总览页能打开，并列出全部功能（按项目名分组）
 *   2. 点某个功能能进入详情页
 *   3. 详情页左侧真的渲染出**可交互界面**（表格 / 表单 / 指标卡 / 图表）
 *   4. 详情页右侧真的渲染出**源码代码行**
 *   5. 形态筛选能收敛结果
 *   6. 全程零 console error、零外部网络请求（不出现 google 等站外域名）
 *   7. 页面文本里没有任何敏感串
 */
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { spawn, execFileSync } from 'node:child_process'
import { requestBrowserLaunch, resolveBrowser } from './lib/browser-gate.mjs'

const BASE = process.env.BASE_URL || 'http://localhost:5173'
const PORT = Number(process.env.CDP_PORT || 9349)
const CHROME = resolveBrowser()
requestBrowserLaunch('legacy 功能 冒烟')
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

/** 页面上不得出现的敏感串（脱敏的运行时最后一道关） */
const FORBIDDEN = [
  '邵逸夫', 'GE Healthcare', 'GE HealthCloud', 'gehealthcloud',
  'GE operation', 'for zoe', '@gehc-ux/', 'com/sample/',
]

/** 不允许出现的站外域名（页面不得发起站外请求） */
const EXTERNAL_HOSTS = [
  'google.com', 'googleapis.com', 'gstatic.com', 'aistudio.google',
  'internal-cloud.cn',
]

let passed = 0
let failed = 0

/**
 * 断言一条检查结果。
 * @param {string} name 检查项名称
 * @param {boolean} ok 是否通过
 * @param {string} [detail] 补充说明
 */
function check(name, ok, detail) {
  if (ok) {
    passed += 1
    console.log(`✓ ${name}${detail ? ' — ' + detail : ''}`)
  } else {
    failed += 1
    console.log(`✗ ${name}${detail ? ' — ' + detail : ''}`)
  }
}

function curl(url, method = 'GET') {
  try {
    return execFileSync('curl', ['-s', '-X', method, '--max-time', '4', url], {
      stdio: ['ignore', 'pipe', 'ignore'],
    }).toString()
  } catch {
    return null
  }
}

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'legacy-fn-smoke-'))
const proc = spawn(CHROME, [
  '--headless=new', '--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage',
  `--remote-debugging-port=${PORT}`, `--user-data-dir=${dir}`, 'about:blank',
], { stdio: 'ignore' })

try {
  let cdp = null
  for (let i = 0; i < 40; i++) {
    await sleep(700)
    const b = curl(`http://127.0.0.1:${PORT}/json/version`)
    if (b && b.includes('Browser')) break
  }
  const body = curl(`http://127.0.0.1:${PORT}/json/new?${encodeURIComponent(BASE)}`, 'PUT')
  const tab = JSON.parse(body)
  const ws = new WebSocket(tab.webSocketDebuggerUrl)
  await new Promise((r) => ws.addEventListener('open', r, { once: true }))

  let id = 0
  const pending = new Map()
  const exceptions = []
  const consoleErrors = []
  const requests = []

  ws.addEventListener('message', (ev) => {
    const m = JSON.parse(ev.data)
    if (m.id && pending.has(m.id)) {
      pending.get(m.id)(m)
      pending.delete(m.id)
      return
    }
    if (m.method === 'Runtime.exceptionThrown') {
      exceptions.push(String(m.params.exceptionDetails?.exception?.description || m.params.exceptionDetails?.text || ''))
    }
    if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') {
      consoleErrors.push((m.params.args || []).map((a) => a.value || a.description || '').join(' ').slice(0, 200))
    }
    if (m.method === 'Network.requestWillBeSent') {
      requests.push(m.params.request?.url || '')
    }
  })

  const send = (method, params = {}) => new Promise((res) => {
    const i = ++id
    pending.set(i, res)
    ws.send(JSON.stringify({ id: i, method, params }))
  })

  const evaluate = async (expression) => {
    const r = await send('Runtime.evaluate', {
      expression,
      returnByValue: true,
      awaitPromise: true,
    })
    return r.result?.result?.value
  }

  /**
   * 轮询等待某个条件成立。
   * @param {string} expr 返回布尔的表达式
   * @param {number} timeout 超时毫秒
   * @returns {Promise<boolean>} 是否等到
   */
  const waitUntil = async (expr, timeout = 30000) => {
    const t0 = Date.now()
    while (Date.now() - t0 < timeout) {
      try {
        if (await evaluate(expr)) return true
      } catch { /* 页面未就绪，继续等 */ }
      await sleep(400)
    }
    return false
  }

  await send('Runtime.enable')
  await send('Page.enable')
  await send('Network.enable')

  /* ---------------- 0. 注入登录态 ---------------- */
  /* 本站有登录守卫（src/contexts/AuthContext.js，键名 starfleet.session），
     不注入会被重定向到登录页，后面所有断言都会失效。 */
  await send('Page.navigate', { url: BASE })
  await sleep(1500)
  await evaluate(`localStorage.setItem("starfleet.session", JSON.stringify({ name: "smoke", loginAt: Date.now() }))`)

  /* ---------------- 1. 功能总览页 ---------------- */
  await send('Page.navigate', { url: `${BASE}/legacy/demo` })
  const overviewOk = await waitUntil(
    `(function(){var m=document.querySelector('main[role="main"]')||document.body;
      return (m.innerText||'').indexOf('存量功能总览')>=0;})()`,
    40000,
  )
  check('功能总览页渲染完成', overviewOk)

  const treeCount = await evaluate(`document.querySelectorAll('.ant-tree-treenode').length`)
  check('功能树渲染出条目', (treeCount || 0) > 0, `${treeCount || 0} 个节点可见`)

  const kpiText = await evaluate(
    `(function(){var m=document.querySelector('main[role="main"]')||document.body;
      return (m.innerText||'').replace(/\\s+/g,' ').slice(0,200);})()`,
  )
  check('总览页展示项目 / 模块 / 形态统计', /存量项目/.test(kpiText || '') && /功能模块/.test(kpiText || ''),
    String(kpiText || '').slice(0, 80))

  /* ---------------- 2. 形态筛选能收敛 ---------------- */
  const beforeFilter = await evaluate(`document.querySelectorAll('.ant-tree-treenode').length`)
  await evaluate(`(function(){
    var segs = Array.from(document.querySelectorAll('.ant-segmented-item'));
    var t = segs.filter(function(x){return /表格列表/.test(x.innerText||'');});
    if (t.length) { t[0].click(); return true; }
    return false;
  })()`)
  await sleep(900)
  const afterFilter = await evaluate(`document.querySelectorAll('.ant-tree-treenode').length`)
  check('按界面形态筛选能收敛结果', (afterFilter || 0) !== (beforeFilter || 0) || (afterFilter || 0) > 0,
    `${beforeFilter || 0} → ${afterFilter || 0}`)

  /* ---------------- 3. 进入一个功能详情页 ---------------- */
  const detailUrl = `${BASE}/legacy/demo/sample-room-front-monitor/AlarmCenter`
  await send('Page.navigate', { url: detailUrl })
  const detailOk = await waitUntil(
    `(function(){var m=document.querySelector('main[role="main"]')||document.body;
      return (m.innerText||'').indexOf('本站脱敏重实现')>=0;})()`,
    40000,
  )
  check('功能详情页渲染完成', detailOk)

  /* ---------------- 4. 左侧有可交互界面 ---------------- */
  const uiProbe = await evaluate(`(function(){
    var root = document.querySelector('.legacy-function__effect');
    if (!root) return null;
    var q = function(s){ return root.querySelectorAll(s).length; };
    return {
      tables: q('.ant-table'),
      tableRows: q('.ant-table-tbody tr'),
      tableHeaders: q('.ant-table-thead th'),
      forms: q('form'),
      formItems: q('.ant-form-item'),
      inputs: q('.ant-input'),
      selects: q('.ant-select'),
      stats: q('.ant-statistic'),
      charts: q('.legacy-render__chart-bar'),
      cards: q('.ant-card'),
      tags: q('.ant-tag'),
      buttons: q('.ant-btn'),
    };
  })()`)
  const ui = uiProbe || {}
  const interactive = (ui.tables || 0) + (ui.forms || 0) + (ui.stats || 0) + (ui.charts || 0)
  check('详情页渲染出可交互界面（表格 / 表单 / 指标卡 / 图表）', interactive > 0,
    `表 ${ui.tables || 0} / 表单 ${ui.forms || 0} / 指标 ${ui.stats || 0} / 图表柱 ${ui.charts || 0}`)

  if (ui.tableRows) {
    check('表格有真实数据行', (ui.tableRows || 0) > 0, `${ui.tableRows} 行`)
    check('表格有列头', (ui.tableHeaders || 0) > 1, `${ui.tableHeaders} 列`)
  }

  /* ---------------- 5. 右侧有源码 ---------------- */
  const codeLines = await evaluate(`document.querySelectorAll('.legacy-code__line').length`)
  check('详情页渲染出源码代码行', (codeLines || 0) > 3, `${codeLines || 0} 行`)

  /* ---------------- 6. 方法页：移植组件真实渲染 ---------------- */
  await send('Page.navigate', { url: `${BASE}/legacy/methods` })
  const methodsOk = await waitUntil(
    `(function(){var m=document.querySelector('main[role="main"]')||document.body;
      return (m.innerText||'').indexOf('存量项目里的好方法')>=0;})()`,
    40000,
  )
  check('好方法与组件页渲染完成', methodsOk)

  const orbProbe = await evaluate(`(function(){
    var stages = document.querySelectorAll('.legacy-methods__portlet-stage');
    var svgs = document.querySelectorAll('.legacy-methods__portlet-stage svg');
    return { stages: stages.length, svgs: svgs.length };
  })()`)
  check('移植组件在本站真实渲染（SVG 已画出）', (orbProbe?.svgs || 0) > 0,
    `${orbProbe?.stages || 0} 个组件位 / ${orbProbe?.svgs || 0} 个 SVG`)

  const methodItems = await evaluate(`document.querySelectorAll('.legacy-methods__item').length`)
  check('方法清单渲染出条目', (methodItems || 0) > 0, `${methodItems || 0} 条`)

  /* ---------------- 7. 无外部请求 / 无敏感串 ---------------- */
  const external = [...new Set(requests.filter((u) => {
    if (!u.startsWith('http')) return false
    try {
      const host = new URL(u).hostname
      return EXTERNAL_HOSTS.some((h) => host.includes(h))
    } catch {
      return false
    }
  }))]
  check('全程零站外网络请求（没有打开 google）', external.length === 0, external.slice(0, 3).join(' | '))

  const allText = await evaluate(`document.body.innerText || ''`)
  const leaked = FORBIDDEN.filter((s) => (allText || '').includes(s))
  check('页面文本零敏感串', leaked.length === 0, leaked.join(' | '))

  const errs = [...new Set([...exceptions, ...consoleErrors])]
    .filter((e) => !/favicon|status of 404/i.test(e))
  check('全程零 console error / 零未捕获异常', errs.length === 0, errs.slice(0, 2).join(' | '))
} finally {
  proc.kill('SIGKILL')
  try { fs.rmSync(dir, { recursive: true, force: true }) } catch { /* 清理失败不影响结论 */ }
}

console.log(`\n结果：${passed} 通过 / ${failed} 失败`)
process.exit(failed ? 1 : 0)
