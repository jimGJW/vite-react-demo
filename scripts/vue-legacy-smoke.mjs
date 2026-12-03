/**
 * scripts/vue-legacy-smoke.mjs · Vue 子应用「存量移植」页面的浏览器闭环验证
 * ===============================================================
 * 用法：node scripts/vue-legacy-smoke.mjs
 *
 * 验证目标（对应用户诉求「vue 相关的写入 vue 项目」「不能只是复制代码，
 * 必须实现具体功能」）：
 *   1. 两个移植页面都能打开并渲染出真实界面（不是空壳）
 *   2. 筛选、树联动、分页等**读操作**真的收敛结果
 *   3. 编辑抽屉、新增对话框、规则新增等**写操作**真的打开并可提交
 *   4. 订单状态机真的能推进（标签变化）
 *   5. CSV 导出真的触发了文件下载
 *   6. 全程零 console error、零未捕获异常
 */
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { spawn, execFileSync } from 'node:child_process'
import { requestBrowserLaunch, resolveBrowser } from './lib/browser-gate.mjs'

const BASE = process.env.VUE_BASE_URL || 'http://localhost:7101'
const PORT = Number(process.env.CDP_PORT || 9351)
const CHROME = resolveBrowser()
requestBrowserLaunch('Vue 存量移植 冒烟')
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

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

/* dev server 不在跑就直接报错退出，别让人以为测过了 */
if (!curl(`${BASE}/`) || !curl(`${BASE}/`).includes('html')) {
  console.error(`vue-app 未启动（${BASE} 无响应）。先执行：cd micro-apps/vue-app && npm run dev`)
  process.exit(1)
}

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'vue-legacy-smoke-'))
/* 下载重定向到临时目录 —— 脚本会真点「导出订单表」按钮，
   不隔离的话每次跑都会往用户的 ~/Downloads 里丢一个 CSV。
   这里仍然允许下载（要验证「真的导出了文件」），只是换个落点，跑完即删。 */
const downloadDir = fs.mkdtempSync(path.join(os.tmpdir(), 'vue-legacy-dl-'))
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
      consoleErrors.push((m.params.args || []).map((a) => a.value || a.description || '').join(' ').slice(0, 220))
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
  /* 把下载落点改到临时目录（见上方注释） */
  try {
    await send('Page.setDownloadBehavior', { behavior: 'allow', downloadPath: downloadDir })
  } catch { /* 老版本 Chrome 无此命令也不影响其余断言 */ }

  /* ================= 一、车型配置中心 ================= */
  await send('Page.navigate', { url: `${BASE}/legacy/vehicle-config` })
  const vcOk = await waitUntil(
    `(function(){return (document.body.innerText||'').indexOf('车型配置中心')>=0
      && document.querySelectorAll('.vc-kpi__item').length>=6;})()`, 40000,
  )
  check('车型配置中心页渲染完成', vcOk)

  /* el-tabs 的 pane 默认全部渲染（隐藏而已），所以统计表格行数时
     必须限定在「当前可见的 pane」里，否则会算上参数表的行。
     注意 evaluate 要返回数字（NodeList 无法按值序列化）。 */
  const ACTIVE_ROWS = `(function(){
    return document.querySelectorAll('.el-tab-pane:not([style*="display: none"]) .vc-table .el-table__body tbody tr').length;
  })()`

  const vcProbe = await evaluate(`(function(){
    var q = function(s){ return document.querySelectorAll(s).length; };
    return {
      kpi: q('.vc-kpi__item'),
      tree: q('.el-tree-node'),
      rows: q('.el-tab-pane:not([style*="display: none"]) .vc-table .el-table__body tbody tr'),
      tabs: q('.el-tabs__item'),
      swatch: q('.vc-swatch'),
      opgroup: q('.vc-opgroup'),
    };
  })()`)
  check('KPI 卡片渲染出指标', (vcProbe?.kpi || 0) >= 6, `${vcProbe?.kpi || 0} 个`)
  check('品牌 / 车系树渲染出节点', (vcProbe?.tree || 0) > 0, `${vcProbe?.tree || 0} 个节点`)
  check('车型表格渲染出数据行', (vcProbe?.rows || 0) > 0, `${vcProbe?.rows || 0} 行`)
  check('分区 Tab 齐全', (vcProbe?.tabs || 0) >= 4, `${vcProbe?.tabs || 0} 个`)

  /* —— 交互 1：关键字筛选真的收敛 —— */
  /* 关键字用车型名称（如「舒适版」）：modelCode 是 S-01 → 01 + 年份 + 序号 的编码，
     不含 S01 这类字样，拿它筛会误判成 0 行。 */
  const rowsBefore = vcProbe?.rows || 0
  await evaluate(`(function(){
    var inp = document.querySelector('.vc-filter__kw input');
    if (!inp) return false;
    var setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value').set;
    setter.call(inp, '舒适版');
    inp.dispatchEvent(new Event('input',{bubbles:true}));
    return true;
  })()`)
  await sleep(800)
  const rowsAfter = await evaluate(ACTIVE_ROWS)
  check('关键字筛选真的收敛结果', (rowsAfter || 0) !== rowsBefore && (rowsAfter || 0) > 0,
    `${rowsBefore} → ${rowsAfter}`)

  /* —— 交互 2：重置筛选恢复 —— */
  await evaluate(`(function(){
    var btns = Array.from(document.querySelectorAll('.vc-filter button'));
    var b = btns.filter(function(x){return /重置/.test(x.innerText||'');})[0];
    if (b) { b.click(); return true; }
    return false;
  })()`)
  await sleep(700)
  const rowsReset = await evaluate(ACTIVE_ROWS)
  check('重置筛选恢复全量', (rowsReset || 0) === rowsBefore, `${rowsReset} 行`)

  /* —— 交互 3：树点击联动筛选 —— */
  const treeFiltered = await evaluate(`(function(){
    var nodes = Array.from(document.querySelectorAll('.el-tree-node__content'));
    var target = nodes.filter(function(x){return /示例车系/.test(x.innerText||'');})[0];
    if (!target) return -1;
    target.click();
    return 1;
  })()`)
  await sleep(800)
  const rowsByTree = await evaluate(ACTIVE_ROWS)
  check('点击车系树联动筛选表格', treeFiltered === 1 && (rowsByTree || 0) > 0 && (rowsByTree || 0) !== rowsBefore,
    `${rowsBefore} → ${rowsByTree} 行`)

  /* —— 交互 4：编辑抽屉真的能打开（写操作） —— */
  const drawerOk = await evaluate(`(function(){
    var btns = Array.from(document.querySelectorAll('.el-tab-pane:not([style*="display: none"]) .vc-table button'));
    var b = btns.filter(function(x){return /编辑/.test(x.innerText||'');})[0];
    if (!b) return false;
    b.click();
    return true;
  })()`)
  const drawerShown = await waitUntil(
    `(function(){return document.querySelectorAll('.el-drawer__body .el-form-item').length>0;})()`, 12000,
  )
  check('点「编辑」真的打开抽屉表单', drawerOk && drawerShown,
    `${await evaluate(`document.querySelectorAll('.el-drawer__body .el-form-item').length`)} 个表单项`)

  /* —— 交互 5：表单校验真的拦得住（空提交） —— */
  await evaluate(`(function(){
    var btns = Array.from(document.querySelectorAll('.el-drawer__footer button'));
    var b = btns.filter(function(x){return /保存/.test(x.innerText||'');})[0];
    if (b) b.click();
    return true;
  })()`)
  await sleep(700)
  const errCount = await evaluate(`document.querySelectorAll('.el-form-item__error').length`)
  check('抽屉表单校验拦得住空提交', (errCount || 0) > 0, `${errCount} 条校验提示`)

  /* 关闭抽屉 */
  await evaluate(`(function(){
    var b = document.querySelector('.el-drawer__close-btn'); if (b) b.click(); return true;
  })()`)
  await sleep(500)

  /* —— 交互 6：颜色 / 选装分区可切换且有内容 —— */
  const colorProbe = await evaluate(`(function(){
    var tabs = Array.from(document.querySelectorAll('.el-tabs__item'));
    var t = tabs.filter(function(x){return /颜色/.test(x.innerText||'');})[0];
    if (!t) return false;
    t.click();
    return true;
  })()`)
  await sleep(800)
  const swatchCount = await evaluate(`document.querySelectorAll('.vc-swatch').length`)
  check('颜色分区切换后渲染出色板', colorProbe !== false && (swatchCount || 0) > 0,
    `${swatchCount || 0} 个色板`)

  await evaluate(`(function(){
    var tabs = Array.from(document.querySelectorAll('.el-tabs__item'));
    var t = tabs.filter(function(x){return /选装/.test(x.innerText||'');})[0];
    if (t) t.click();
    return true;
  })()`)
  await sleep(800)
  const opCount = await evaluate(`document.querySelectorAll('.vc-opitem').length`)
  check('选装分区渲染出分组条目', (opCount || 0) > 0, `${opCount || 0} 项`)

  /* ================= 二、经销商订单工作台 ================= */
  await send('Page.navigate', { url: `${BASE}/legacy/dealer-workbench` })
  /* 等标题 **和** KPI 同时出现 —— 只等标题会在 KPI 还没渲染时就探测，
     表现为「0 个指标 / 0 行数据」的假失败。 */
  const dwOk = await waitUntil(
    `(function(){return (document.body.innerText||'').indexOf('经销商订单工作台')>=0
      && document.querySelectorAll('.dw-kpi__item').length>=6;})()`, 40000,
  )
  check('经销商订单工作台页渲染完成', dwOk)

  const dwProbe = await evaluate(`(function(){
    var q = function(s){ return document.querySelectorAll(s).length; };
    return {
      kpi: q('.dw-kpi__item'),
      rows: q('.el-tab-pane:not([style*="display: none"]) .dw-table .el-table__body tbody tr'),
      svg: q('.m-chart__svg'),
      tabs: q('.el-tabs__item'),
    };
  })()`)
  check('KPI 卡片渲染出指标', (dwProbe?.kpi || 0) >= 6, `${dwProbe?.kpi || 0} 个`)
  check('订单表格渲染出数据行', (dwProbe?.rows || 0) > 0, `${dwProbe?.rows || 0} 行`)
  check('趋势图真的画出了 SVG', (dwProbe?.svg || 0) > 0, `${dwProbe?.svg || 0} 个`)

  /* —— 交互 7：订单状态机真的能推进 —— */
  const advance = await evaluate(`(function(){
    var rows = document.querySelectorAll('.el-tab-pane:not([style*="display: none"]) .dw-table .el-table__body tbody tr');
    for (var i=0;i<rows.length;i++){
      var btns = Array.from(rows[i].querySelectorAll('button'));
      var b = btns.filter(function(x){return /已确认|已交付|已结算/.test(x.innerText||'');})[0];
      if (b) { b.click(); return 1; }
    }
    return 0;
  })()`)
  await sleep(900)
  const afterTag = await evaluate(`(function(){
    var rows = document.querySelectorAll('.el-tab-pane:not([style*="display: none"]) .dw-table .el-table__body tbody tr');
    for (var i=0;i<rows.length;i++){
      var btns = Array.from(rows[i].querySelectorAll('button'));
      var b = btns.filter(function(x){return /详情/.test(x.innerText||'');})[0];
      if (b) { var t = rows[i].querySelector('.el-tag'); return t ? t.innerText.trim() : ''; }
    }
    return '';
  })()`)
  check('订单状态机可推进（标签变化）', advance === 1 && afterTag && afterTag !== '待确认',
    `状态标签：${afterTag || '未读到'}`)

  /* —— 交互 8：详情抽屉真的打开且有完整字段 —— */
  await evaluate(`(function(){
    var btns = Array.from(document.querySelectorAll('.el-tab-pane:not([style*="display: none"]) .dw-table button'));
    var b = btns.filter(function(x){return /详情/.test(x.innerText||'');})[0];
    if (b) { b.click(); return true; }
    return false;
  })()`)
  const detailOk = await waitUntil(
    `(function(){
      var d = document.querySelector('.el-drawer__body');
      if (!d) return false;
      var t = d.innerText || '';
      return t.indexOf('商机客户')>=0 && t.indexOf('结算单号')>=0 && t.indexOf('实际交付日')>=0;
    })()`, 12000,
  )
  check('订单详情抽屉展示完整字段', detailOk,
    `抽屉文本 ${String(await evaluate(`(document.querySelector('.el-drawer__body')||{}).innerText?.length || 0`))} 字`)

  /* —— 交互 9：导出 CSV 真的触发下载 —— */
  await evaluate(`(function(){
    window.__blobCount = 0;
    var orig = URL.createObjectURL;
    URL.createObjectURL = function(b){ window.__blobCount++; window.__lastBlobSize = b.size; return orig.call(URL, b); };
    return true;
  })()`)
  await evaluate(`(function(){
    var btns = Array.from(document.querySelectorAll('.dw-head__actions button'));
    var b = btns.filter(function(x){return /导出/.test(x.innerText||'');})[0];
    if (b) { b.click(); return true; }
    return false;
  })()`)
  await sleep(1200)
  const blobCount = await evaluate(`window.__blobCount || 0`)
  const blobSize = await evaluate(`window.__lastBlobSize || 0`)
  /* 下载文件真落到临时目录了（而不是用户的 ~/Downloads） */
  const files = fs.existsSync(downloadDir) ? fs.readdirSync(downloadDir) : []
  check('导出订单表真的生成了文件', (blobCount || 0) > 0 && (blobSize || 0) > 500,
    `Blob ${blobCount} 个 / ${blobSize} 字节`)
  check('导出文件落在临时目录（不污染用户下载夹）', files.some((f) => f.endsWith('.csv')),
    files.join(', ') || '目录为空')

  /* —— 交互 10：线索规则可新增 —— */
  await evaluate(`(function(){
    var tabs = Array.from(document.querySelectorAll('.el-tabs__item'));
    var t = tabs.filter(function(x){return /线索规则/.test(x.innerText||'');})[0];
    if (t) { t.click(); return true; }
    return false;
  })()`)
  await sleep(800)
  const rulesBefore = await evaluate(`document.querySelectorAll('.dw-rule').length`)
  /* 表单按 .el-form-item 定位：第 0 项是规则名，第 3 项是右值
     （第 1、2 项是 el-select，它们的 input 不是我们要的文本框） */
  const filled = await evaluate(`(function(){
    var set = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value').set;
    var items = document.querySelectorAll('.dw-rules__form .el-form-item');
    function fill(item, val){
      var inp = item.querySelector('input[type="text"]');
      if (!inp) return false;
      set.call(inp, val);
      inp.dispatchEvent(new Event('input',{bubbles:true}));
      return true;
    }
    var a = items[0] ? fill(items[0], '冒烟测试规则') : false;
    var b = items[3] ? fill(items[3], '99 万元以上') : false;
    return (a && b) ? 1 : 0;
  })()`)
  await sleep(500)
  await evaluate(`(function(){
    var btns = Array.from(document.querySelectorAll('.dw-rules__form button'));
    var b = btns.filter(function(x){return /添加规则/.test(x.innerText||'');})[0];
    if (b) { b.click(); return true; }
    return false;
  })()`)
  await sleep(900)
  const rulesAfter = await evaluate(`document.querySelectorAll('.dw-rule').length`)
  check('线索规则可新增并即时入列', filled === 1 && (rulesAfter || 0) === (rulesBefore || 0) + 1,
    `${rulesBefore} → ${rulesAfter} 条`)

  /* ================= 三、零错误 ================= */
  check('全程零未捕获异常', exceptions.length === 0, exceptions.slice(0, 2).join(' | '))
  check('全程零 console error', consoleErrors.length === 0, consoleErrors.slice(0, 2).join(' | '))

  console.log(`\n结果：${passed} 通过 / ${failed} 失败`)
} finally {
  try { proc.kill() } catch { /* 已退出 */ }
  try { fs.rmSync(dir, { recursive: true, force: true }) } catch { /* 忽略 */ }
  try { fs.rmSync(downloadDir, { recursive: true, force: true }) } catch { /* 忽略 */ }
}

process.exit(failed ? 1 : 0)
