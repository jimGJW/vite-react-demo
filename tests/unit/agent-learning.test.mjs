/**
 * 分层学习注意点守卫（AG-UI / A2UI 演示域）
 * ===============================================================
 * 用户要求「严格区分，分开前后端需要学习注意的点，给出详细注释，然后增加文档」。
 * 注释写一次很容易，难的是半年后不脱节。所以这里把三件事钉成断言：
 *
 *   A. 编号体系：22 条注意点在源码里各有一个定义点，且与 LEARNING.md 的
 *      22 个条目标题一一对应；每条含现象 / 判断标准 / 真项目等价物 / 关联守卫。
 *   B. 严格分区：FE-xx 只能在 frontend/、BE-xx 只能在 backend/、
 *      SH-xx 只能在 shared/ —— 前端文件里不许讲后端注意点，反之亦然。
 *   C. 11/13 新增业务场景：数字与数据集同源、原话能从输入框触发、
 *      运营数据接口真返回四份数据集、目录接口下发业务域映射。
 *
 * 零依赖，不需要起服务、不需要浏览器。
 */
import fs from 'node:fs'
import path from 'node:path'
import { deepEq, eq, ok, notEq } from './harness.mjs'
import { installMockFetch } from '../../src/features/agent-ui/shared/runtime.js'
import { createMockFetch } from '../../src/features/agent-ui/backend/transport/index.js'
import { createDefaultCatalogClient } from '../../src/features/agent-ui/frontend/client/catalogClient.js'
import { DATASETS, OPS_DATASETS, BUSINESS_DOMAINS } from '../../src/features/agent-ui/backend/data/datasets.js'
import { AGUI_WORK_CASES, getAguiWorkCase } from '../../src/features/agent-ui/backend/data/workCases/aguiWorkCases.js'
import { A2UI_WORK_CASES, getA2uiWorkCase } from '../../src/features/agent-ui/backend/data/workCases/a2uiWorkCases.js'
import { matchAguiCase, matchA2uiCase } from '../../src/features/agent-ui/backend/agent/workCaseChat.js'
import { runAgent } from '../../src/features/agent-ui/backend/agent/index.js'
import { buildCatalogPayload } from '../../src/features/agent-ui/backend/data/catalog.js'

const ROOT = path.resolve(import.meta.dirname, '../..')
const FEATURE = path.join(ROOT, 'src/features/agent-ui')
const DOC = path.join(ROOT, 'docs/AG-UI-A2UI-LEARNING.md')
const rel = (p) => path.relative(FEATURE, p).split(path.sep).join('/')

/** 递归列出目录下的 js / jsx */
function walk(dir) {
  if (!fs.existsSync(dir)) return []
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((ent) => {
    const p = path.join(dir, ent.name)
    if (ent.isDirectory()) return walk(p)
    return ['.js', '.jsx'].includes(path.extname(ent.name)) ? [p] : []
  })
}

/** 源码里的定义点：统一格式 【FE-01 · 前端学习注意点：…】 */
const DEF_RE = /【(FE|BE|SH)-(\d{2}) · (前端|后端|契约层)学习注意点：/g

function definitions() {
  const out = []
  for (const file of walk(FEATURE)) {
    const src = fs.readFileSync(file, 'utf8')
    let m
    DEF_RE.lastIndex = 0
    while ((m = DEF_RE.exec(src))) {
      out.push({ id: `${m[1]}-${m[2]}`, kind: m[1], where: rel(file) })
    }
  }
  return out
}

/** 文档里的条目标题：### FE-01 · … */
function docEntries() {
  const text = fs.readFileSync(DOC, 'utf8')
  const lines = text.split('\n')
  const out = []
  let current = null
  for (const line of lines) {
    const m = /^### ((FE|BE|SH)-(\d{2})) · /.exec(line)
    if (m) {
      if (current) out.push(current)
      current = { id: m[1], kind: m[2], lines: [] }
    } else if (current) {
      if (/^## /.test(line)) {
        out.push(current)
        current = null
      } else {
        current.lines.push(line)
      }
    }
  }
  if (current) out.push(current)
  return out.map((e) => ({ ...e, body: e.lines.join('\n') }))
}

/** 装一次快进版假后端，用例结束恢复空槽 */
async function withRuntime(fn) {
  installMockFetch(() => createMockFetch({ speed: 60 }))
  try {
    return await fn()
  } finally {
    installMockFetch(null)
  }
}

const EXPECTED = [
  ...Array.from({ length: 10 }, (_, i) => `FE-${String(i + 1).padStart(2, '0')}`),
  ...Array.from({ length: 8 }, (_, i) => `BE-${String(i + 1).padStart(2, '0')}`),
  ...Array.from({ length: 4 }, (_, i) => `SH-${String(i + 1).padStart(2, '0')}`),
]

export default [
  ['编号体系：源码有且只有 22 个学习注意点定义，编号不重不漏', () => {
    const defs = definitions()
    deepEq(defs.map((d) => d.id).sort(), [...EXPECTED].sort(), '源码定义点集合与 FE10/BE8/SH4 不一致')
    for (const id of EXPECTED) {
      eq(defs.filter((d) => d.id === id).length, 1, `${id} 应当只有一个定义点（引用请写成「见 ${id}」）`)
    }
  }],

  ['严格分区：FE 只在 frontend/，BE 只在 backend/，SH 只在 shared/', () => {
    const bad = []
    for (const d of definitions()) {
      const expected = d.kind === 'FE' ? 'frontend/' : d.kind === 'BE' ? 'backend/' : 'shared/'
      if (!d.where.startsWith(expected)) bad.push(`${d.id} 出现在 ${d.where}，应位于 ${expected}`)
    }
    deepEq(bad, [], '前后端注意点串台了：注释写在了错误的进程目录')
  }],

  ['编号体系：学习手册 22 个条目与源码定义点一一对应', () => {
    const entries = docEntries()
    deepEq(entries.map((e) => e.id).sort(), [...EXPECTED].sort(), '文档条目集合与源码编号不一致')
    for (const id of EXPECTED) {
      eq(entries.filter((e) => e.id === id).length, 1, `文档里 ${id} 应只出现一个 ### 条目`)
    }
  }],

  ['编号体系：每条文档条目都含现象 / 判断标准 / 真项目等价物 / 关联守卫', () => {
    const bad = []
    for (const e of docEntries()) {
      for (const label of ['现象', '判断标准', '真项目等价物', '关联守卫', '代码位置']) {
        if (!e.body.includes(`**${label}**`)) bad.push(`${e.id} 缺「${label}」`)
      }
    }
    deepEq(bad, [], '学习条目退化成口号了：缺要素就补回注释里对应的四问')
  }],

  ['编号体系：文档与源码的分区说明互相印证', () => {
    const doc = fs.readFileSync(DOC, 'utf8')
    const fe = doc.indexOf('## 一、前端要注意的 10 件事')
    const be = doc.indexOf('## 二、后端要注意的 8 件事')
    const sh = doc.indexOf('## 三、两侧共同契约 4 件事')
    ok(fe >= 0 && be > fe && sh > be, '三章顺序应为 前端 → 后端 → 契约，严格分开')
    ok(doc.includes('把 `backend/` 整个删掉'), '缺「一条判据」')
    ok(doc.includes('新增一个业务场景的标准流程'), '缺新增场景流程')
    const entries = docEntries()
    const feIds = entries.filter((e) => e.kind === 'FE').map((e) => e.id)
    const beIds = entries.filter((e) => e.kind === 'BE').map((e) => e.id)
    for (const id of feIds) ok(doc.indexOf(`### ${id}`) < be, `${id} 不该写进后端章节`)
    for (const id of beIds) ok(doc.indexOf(`### ${id}`) > be, `${id} 不该写进前端章节`)
  }],

  ['业务场景：两侧各 10 个案例，新增 4 个 id 存在且可从输入框触发', () => {
    eq(AGUI_WORK_CASES.length, 10, 'AG-UI 案例应为 10 个')
    eq(A2UI_WORK_CASES.length, 10, 'A2UI 案例应为 10 个')
    for (const id of ['case-refund', 'case-release']) {
      const c = getAguiWorkCase(id)
      ok(Boolean(c), `缺少 ${id}`)
      eq(matchAguiCase(c.userText)?.id, id, `${id} 的原话没命中自己`)
    }
    for (const id of ['case-schedule', 'case-risk']) {
      const c = getA2uiWorkCase(id)
      ok(Boolean(c), `缺少 ${id}`)
      eq(matchA2uiCase(c.userText)?.id, id, `${id} 的原话没命中自己`)
      ok(Object.keys(c.replies || {}).length > 0, `${id} 没配按钮增量回复`)
    }
  }],

  ['业务场景：案例脚本里的业务数字来自 DATASETS，没有另抄一份', () => {
    const frames = (id) => JSON.stringify(getAguiWorkCase(id)?.frames || [])
    const messages = (id) => JSON.stringify(getA2uiWorkCase(id)?.messages || [])
    ok(frames('case-refund').includes(DATASETS.refunds.ticket), '退款案例没引用数据集里的工单号')
    ok(frames('case-refund').includes(String(DATASETS.refunds.amount)), '退款案例没引用数据集里的金额')
    ok(frames('case-release').includes(DATASETS.release.build), '发布案例没引用数据集里的构建号')
    ok(frames('case-release').includes(String(DATASETS.release.casesTotal)), '发布案例没引用数据集里的用例数')
    ok(messages('case-schedule').includes(DATASETS.schedule.slots[0].day), '排班案例没引用数据集里的班次')
    ok(messages('case-risk').includes(DATASETS.risk.rules[0].name), '风控案例没引用数据集里的规则名')
  }],

  ['业务场景：两个新增精准意图用服务端数据集算答案，关键词不撞案例', () => {
    const a = runAgent('这个月退款率怎么样？', { scope: 'agui' })
    eq(a.layer, 'intent', '退款例句应走精准意图，不该被案例抢走')
    eq(a.answer.intent.id, 'refund', '路由到了别的意图')
    ok(JSON.stringify(a.answer).includes(String(DATASETS.refunds.rate)), '退款答案没用服务端数据')

    const b = runAgent('看一下这次发布检查的结果。', { scope: 'agui' })
    eq(b.layer, 'intent', '发布例句应走精准意图')
    eq(b.answer.intent.id, 'release', '路由到了别的意图')
    ok(JSON.stringify(b.answer).includes(DATASETS.release.blocker), '发布答案没用服务端阻断项')
  }],

  ['业务场景：目录接口下发 4 个业务域，页面从接口渲染映射表', () => {
    const payload = buildCatalogPayload()
    eq(payload.domains.length, 4, '业务域映射没随目录下发')
    for (const d of BUSINESS_DOMAINS) {
      ok(Boolean(OPS_DATASETS[d.dataset]), `${d.id} 指向的数据集不存在`)
      ok(Boolean(DATASETS[d.dataset]), `${d.id} 的数据集没并入全量指标接口`)
    }
    const page = fs.readFileSync(path.join(ROOT, 'src/pages/A2uiDemo/DocsTabs.jsx'), 'utf8')
    ok(page.includes('domains.map'), '文档页没有渲染接口下发的业务域表')
    ok(/useCatalog\('a2ui'\)/.test(page), '文档页没走目录接口')
  }],

  ['端到端：mock://data/ops 真返回四份运营数据集，目录接口真带回 domains', async () => {
    await withRuntime(async () => {
      const ops = await createMockFetch({ speed: 60 })('mock://data/ops')
      eq(ops.status, 200, '运营数据接口没返回 200')
      const body = JSON.parse(await ops.text())
      deepEq(Object.keys(body.datasets).sort(), Object.keys(OPS_DATASETS).sort(), '运营数据集不齐')
      eq(body.domains.length, 4, '运营接口没带回业务域清单')

      const cat = await createDefaultCatalogClient().load()
      eq(cat.ok, true, `目录请求失败：${cat.error}`)
      eq(cat.payload.domains.length, 4, '目录接口没下发业务域')
      notEq(cat.payload.catalogs.agui.workCases.length, 0, 'AG-UI 案例库为空')
      eq(cat.payload.catalogs.a2ui.workCases.length, 10, 'A2UI 案例库不是 10 个')
      eq(cat.payload.endpoints.length, 23, '端点清单数量与守卫不同步')
    })
  }],
]
