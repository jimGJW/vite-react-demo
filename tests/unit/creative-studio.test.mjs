/**
 * 作品台（creative/utils/studio.js）守卫
 *
 * 这条链路出错不会抛异常，只会「分享链接打开参数不对」「预设载入后画面不同」——
 * 和 seed 那轮的坑一样属于静默回归，只能靠纯函数往返断言钉死。
 *
 * 覆盖：
 *   1. 88 个 demo 的默认值都能编解码往返（逐 demo，不抽样）
 *   2. 非法 hash 一律降级为 null，绝不抛
 *   3. 越界 / NaN 参数被夹回声明范围并按 step 对齐
 *   4. 同 seed 的随机构图可复现，不同 seed 不同
 *   5. 本地预设的增删 / 去重 / 上限
 *   6. 三端薄壳确实都接了作品台（源码级断言，防止只改了一端）
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { DEMOS } from '../../src/creative/index.js'
import {
  decodeSnapshot, downloadPng, encodeSnapshot, indexOfDemo, loadPresets,
  normalizeValues, randomValues, readSnapshot, removePreset, savePreset, shareUrl,
} from '../../src/creative/utils/studio.js'
import { eq, length, notEq, ok } from './harness.mjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const CASES = []

/** 临时替换 localStorage，用完还原，避免污染同进程里的其他用例 */
function withStore(fn) {
  const had = Object.prototype.hasOwnProperty.call(globalThis, 'localStorage')
  const prev = globalThis.localStorage
  const data = new Map()
  globalThis.localStorage = {
    getItem: (k) => (data.has(k) ? data.get(k) : null),
    setItem: (k, v) => data.set(k, String(v)),
    removeItem: (k) => data.delete(k),
  }
  try { return fn() } finally {
    if (had) globalThis.localStorage = prev
    else delete globalThis.localStorage
  }
}

/** 取一个参数足够多、含整数与小数的 demo，随机测试才有意义 */
const RICH = DEMOS.find((d) => d.params.length >= 3) ?? DEMOS[0]

CASES.push(['每个 demo 的默认值都能经快照往返（88 个逐个验）', () => {
  DEMOS.forEach((demo, index) => {
    const defaults = normalizeValues(demo, Object.fromEntries(demo.params.map((p) => [p.key, p.value])))
    const hash = encodeSnapshot(DEMOS, index, defaults)
    ok(hash.startsWith('#pg='), `${demo.id} 没生成合法 hash`)
    const restored = decodeSnapshot(hash, DEMOS)
    notEq(restored, null, `${demo.id} 的快照解不出来`)
    eq(restored.index, index, `${demo.id} 还原到了错误的 demo`)
    eq(JSON.stringify(restored.values), JSON.stringify(defaults), `${demo.id} 往返后参数变了`)
  })
}])

CASES.push(['非法 hash 一律降级为 null，不抛错', () => {
  const bad = [
    '', '#pg=', '#pg=###', '#pg=not-base64',
    '#pg=' + Buffer.from('{oops').toString('base64url'),
    '#pg=' + Buffer.from(JSON.stringify(['no-such-demo', {}])).toString('base64url'),
    '#pg=' + Buffer.from(JSON.stringify([DEMOS[0].id, []])).toString('base64url'),
    '#pg=' + Buffer.from(JSON.stringify([DEMOS[0].id, 'not-an-object'])).toString('base64url'),
    '#pg=' + 'x'.repeat(3000),
  ]
  for (const raw of bad) eq(decodeSnapshot(raw, DEMOS), null, `非法输入被接受了：${raw.slice(0, 40)}`)
}])

CASES.push(['越界 / NaN 参数被夹回范围，并按 step 对齐', () => {
  const demo = RICH
  const p = demo.params.find((x) => x.step < 1) ?? demo.params[0]
  const values = { [p.key]: 999999 }
  for (const other of demo.params) if (other !== p) values[other.key] = Number.NaN
  const normalized = normalizeValues(demo, values)
  for (const param of demo.params) {
    ok(Number.isFinite(normalized[param.key]), `${demo.id}.${param.key} 还原出非有限数`)
    ok(normalized[param.key] >= param.min && normalized[param.key] <= param.max,
      `${demo.id}.${param.key} 越界：${normalized[param.key]}`)
  }
  ok(normalized[p.key] >= p.max - p.step - 1e-6 && normalized[p.key] <= p.max,
    '超出上限的值没有被夹到 max 附近（step 对齐允许差一格）')
}])

CASES.push(['未提供的 key 回落默认值，未知 key 被丢弃', () => {
  const demo = RICH
  const only = demo.params[0]
  const values = normalizeValues(demo, { [only.key]: only.min, rogue_key: 12345 })
  const canonical = normalizeValues(demo, {})   // 默认值本身也要按 step 对齐才是规范值
  eq(values[only.key], only.min, '显式值没有生效')
  eq(Object.prototype.hasOwnProperty.call(values, 'rogue_key'), false, '未知 key 混进了参数')
  for (const p of demo.params.slice(1)) eq(values[p.key], canonical[p.key], `${p.key} 没有回落默认值`)
}])

CASES.push(['同一 seed 的随机构图可复现，不同 seed 会变', () => {
  const a = randomValues(RICH, 2026)
  const b = randomValues(RICH, 2026)
  const c = randomValues(RICH, 2027)
  eq(JSON.stringify(a), JSON.stringify(b), '同 seed 两次随机结果不同')
  notEq(JSON.stringify(a), JSON.stringify(c), '不同 seed 得到同一组参数')
  if (Object.prototype.hasOwnProperty.call(a, 'seed')) eq(a.seed, 2026, 'seed 参数没有被写成指定值')
}])

CASES.push(['随机构图产出的每个值都落在声明范围内', () => {
  for (const seed of [1, 7, 42, 9999]) {
    const vals = randomValues(RICH, seed)
    for (const p of RICH.params) {
      ok(vals[p.key] >= p.min && vals[p.key] <= p.max, `seed=${seed} 时 ${p.key} 越界`)
      ok(Number.isFinite(vals[p.key]), `seed=${seed} 时 ${p.key} 非有限数`)
    }
  }
}])

CASES.push(['分享链接替换旧 hash，且带上完整参数', () => {
  const values = normalizeValues(DEMOS[3], Object.fromEntries(DEMOS[3].params.map((p) => [p.key, p.max])))
  const url = shareUrl(DEMOS, 3, values, 'https://example.test/playground#pg=stale')
  ok(url.startsWith('https://example.test/playground?pg='), '旧 hash 没有换成 query 快照')
  eq(url.includes('#pg=stale'), false, '旧 hash 残留')
  const restored = decodeSnapshot(url.slice(url.indexOf('?pg=')), DEMOS)
  eq(restored.index, 3, '分享链接指向了错误的 demo')
  eq(JSON.stringify(restored.values), JSON.stringify(values), '分享链接丢参数')
}])

CASES.push(['SSR（无 window）读不到快照，返回 null', () => {
  const had = Object.prototype.hasOwnProperty.call(globalThis, 'window')
  const prev = globalThis.window
  delete globalThis.window
  try { eq(readSnapshot(DEMOS), null, 'SSR 下不该读到快照') } finally {
    if (had) globalThis.window = prev
  }
}])

CASES.push(['预设：保存 / 读取 / 去重 / 删除 / 上限 12', () => {
  withStore(() => {
    eq(loadPresets().length, 0, '新环境不该有预设')
    const values = Object.fromEntries(RICH.params.map((p) => [p.key, p.min]))
    const first = savePreset(DEMOS, 7, values, '测试构图')
    length(first, 1, '第一次保存没有落库')
    eq(first[0].demoId, DEMOS[7].id, '预设存了错误的 demoId')
    eq(first[0].label, '测试构图', '预设 label 丢失')

    const duplicate = savePreset(DEMOS, 7, values, '测试构图')
    length(duplicate, 1, '相同参数重复保存了')

    const others = savePreset(DEMOS, 7, { ...values, [RICH.params[0].key]: RICH.params[0].max }, '另一张')
    length(others, 2, '不同参数没有新增预设')
    length(removePreset(others[0].id), 1, '删除没有生效')

    for (let i = 0; i < 15; i += 1) savePreset(DEMOS, 0, { [DEMOS[0].params[0].key]: i }, `p${i}`)
    ok(loadPresets().length <= 12, '预设条数超过上限 12')
  })
}])

CASES.push(['预设里的 demoId 能反查下标（不存易失效的下标）', () => {
  eq(indexOfDemo(DEMOS, DEMOS[11].id), 11, '反查下标错误')
  eq(indexOfDemo(DEMOS, 'not-a-demo'), -1, '未知 id 应返回 -1')
}])

CASES.push(['SSR（无 document）导出返回 false', () => {
  const had = Object.prototype.hasOwnProperty.call(globalThis, 'document')
  const prev = globalThis.document
  delete globalThis.document
  try { eq(downloadPng({}, '#000', 'x.png'), false, 'SSR 下不该尝试导出') } finally {
    if (had) globalThis.document = prev
  }
}])

CASES.push(['三端薄壳都接入了作品台（按钮 + 恢复参数 + 导出）', () => {
  const shells = [
    'src/pages/Playground/index.jsx',
    'micro-apps/vue-app/src/pages/Playground.vue',
    'micro-apps/angular-app/src/app/views/playground-view.ts',
  ]
  for (const rel of shells) {
    const code = fs.readFileSync(path.join(ROOT, rel), 'utf8')
    for (const marker of ['data-pg="shuffle"', 'data-pg="share"', 'data-pg="export"', 'data-pg="preset-save"', 'data-pg="toast"']) {
      ok(code.includes(marker), `${rel} 缺少 ${marker}`)
    }
    ok(/creative\/utils\/studio/.test(code), `${rel} 没有引用共享作品台模块`)
    ok(/pending|initialRef/.test(code), `${rel} 没有消费恢复的参数`)
  }
}])

export default CASES
