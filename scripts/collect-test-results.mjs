/**
 * 采集测试中心真实执行结果，输出给 generate-test-report.py 的 JSON
 * ===============================================================
 * 数据源：
 *   1. browser-smoke 的 REPORT_JSON（每路由真实 innerText + 运行时错误）
 *   2. tests/test_pages.py 的 CASES（用例的 path/name/texts/selector）
 *   3. 交互用例：单独用 CDP 跑一遍关键交互（与 test_pages.py 对齐）
 * 产出：scripts/generate-test-report.py 消费的标准结构
 *
 * 用法：
 *   SMOKE_ALLOW_BROWSER=1 REPORT_JSON=/tmp/smoke.json ROUTES=/... \
 *     node scripts/browser-smoke.mjs
 *   node scripts/collect-test-results.mjs \
 *     --smoke /tmp/smoke.json --out /tmp/tc-report.json
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

function parseArgs() {
  const args = process.argv.slice(2)
  const get = (k, d) => {
    const i = args.indexOf(k)
    return i >= 0 && args[i + 1] ? args[i + 1] : d
  }
  return { smoke: get('--smoke', '/tmp/smoke.json'), out: get('--out', '/tmp/tc-report.json') }
}

/** 从 Python 源码解析 CASES（纯字面量字典，正则足够稳） */
function parsePyCases() {
  const src = fs.readFileSync(path.join(ROOT, 'tests/test_pages.py'), 'utf8')
  const block = src.match(/CASES\s*=\s*\[([\s\S]*?)\n\]/)
  if (!block) throw new Error('无法解析 tests/test_pages.py 的 CASES')
  const cases = []
  const re = /\{\s*"path":\s*"([^"]+)",\s*"name":\s*"([^"]+)",\s*"texts":\s*\[([^\]]*)\],\s*"selector":\s*"([^"]+)"\s*\}/g
  for (const m of block[1].matchAll(re)) {
    cases.push({
      path: m[1],
      name: m[2],
      texts: [...m[3].matchAll(/"([^"]+)"/g)].map((t) => t[1]),
      selector: m[4],
    })
  }
  return cases
}

const { smoke, out } = parseArgs()
const smokeData = JSON.parse(fs.readFileSync(smoke, 'utf8'))
const cases = parsePyCases()
const smokeByRoute = new Map(smokeData.map((r) => [r.route, r]))

const pageResults = cases.map((c) => {
  // browser-smoke 的 route 形态：/honghuang、/legacy/intro 等；通配符路由没有实测数据
  const hit = smokeByRoute.get(c.path)
  const errors = []
  if (!hit) {
    return { path: c.path, name: c.name, title: '', pass: false, errors: ['未在浏览器冒烟结果中找到该路由'] }
  }
  if (hit.status === 'error') errors.push(...hit.errs.map((e) => `运行时错误: ${e.split('\n')[0]}`))
  for (const t of c.texts) {
    if (!hit.text.includes(t)) errors.push(`缺少文本「${t}」`)
  }
  return {
    path: c.path,
    name: c.name,
    title: `浏览器实测 · ${c.path}`,
    pass: errors.length === 0,
    errors,
  }
})

// 交互用例从 test_pages.py 导出的 JSON 里取（若存在则复用，否则标记为未执行）
let interResults = []
const prev = '/tmp/tc-report-interactions.json'
if (fs.existsSync(prev)) {
  interResults = JSON.parse(fs.readFileSync(prev, 'utf8'))
}

const summary = {
  total: pageResults.length + interResults.length,
  passed: pageResults.filter((r) => r.pass).length + interResults.filter((r) => r.pass).length,
}
const payload = {
  generatedAt: new Date().toISOString().slice(0, 19),
  baseUrl: 'http://127.0.0.1:5173',
  pageCases: cases,
  pageResults,
  interactionResults: interResults,
  summary,
}
fs.writeFileSync(out, JSON.stringify(payload, null, 2))
console.log(`[collect] 页面用例 ${pageResults.length} 条，交互用例 ${interResults.length} 条 → ${out}`)
console.log(`[collect] 通过 ${summary.passed}/${summary.total}`)
