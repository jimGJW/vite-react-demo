/**
 * agent-primitives.test.mjs · 原语图谱案例集守卫
 * ===============================================================
 * 钉死三件事：
 *   1. catalog 里 20 种原语，每一种都有一份聚焦案例（不漏件）；
 *   2. 混合案例存在，且每案原语数 <= 12（超过就是在造新组件而不是复用）；
 *   3. 案例结构合法：三帧齐全、首帧 createSurface、引用无悬空、只用白名单。
 *
 * 与 agent-ui.test.mjs 的分工：那份守卫「业务案例 10 个」，
 * 这份守卫「原语图谱 23 个」，两份数据互不干扰 —— 加教学案例不会动业务计数。
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { A2UI_CATALOG, isCatalogComponent } from '../../src/features/agent-ui/frontend/protocol/a2uiCatalog.js'
import { A2UI_PRIMITIVE_CASES } from '../../src/features/agent-ui/backend/data/workCases/a2uiPrimitiveCases.js'
import { buildCatalogPayload } from '../../src/features/agent-ui/backend/data/catalog.js'
import { applyA2uiMessage, createSurfaceStore, pickSurface } from '../../src/features/agent-ui/frontend/protocol/a2uiMessages.js'
import { eq, length, notEq, ok } from './harness.mjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const CASES = A2UI_PRIMITIVE_CASES
const CATALOG_TYPES = Object.keys(A2UI_CATALOG)

/** 从一个案例里抽出用到的原语类型 */
function typesOf(c) {
  const types = new Set()
  for (const m of c.messages || []) {
    const comps = m.msg?.surfaceUpdate?.components || m.msg?.updateComponents?.components || []
    for (const comp of comps) {
      const raw = comp.component
      const type = typeof raw === 'string' ? raw : Object.keys(raw || {})[0]
      if (type) types.add(type)
    }
  }
  return types
}

const tests = [
  ['原语图谱：20 种 catalog 原语每种一份聚焦案例，另有混合案例', () => {
    /* catalog 是唯一真源：20 种 */
    length(CATALOG_TYPES, 20, 'A2UI catalog 应登记 20 种原语')

    const solo = CASES.filter((c) => c.group === '单原语聚焦')
    const mixed = CASES.filter((c) => c.group === '混合拼装')
    length(solo, 20, '20 种原语应各有 1 份聚焦案例')
    ok(mixed.length >= 1, '至少要有 1 份混合拼装案例')

    /* 全覆盖：每种原语都能找到以它为主角的案例 */
    const covered = new Set(solo.map((c) => c.capability[0]))
    for (const type of CATALOG_TYPES) {
      ok(covered.has(type), `原语 ${type} 没有聚焦案例`)
    }
    eq(covered.size, CATALOG_TYPES.length, '聚焦案例覆盖的原语数应与 catalog 一致')

    /* 用户说的「原件」= 渲染器 switch (node.type) 里的 case 分支。
       直接读渲染器源码比对，防止将来加了 case 却忘了补案例（catalog 与 switch 本就由 agent-ui 守卫钉死一致）。 */
    const renderer = fs.readFileSync(path.join(ROOT, 'src', 'features', 'agent-ui', 'frontend', 'views', 'A2uiSurface.jsx'), 'utf8')
    const switchBlock = renderer.slice(renderer.indexOf('switch (node.type)'), renderer.indexOf('default:', renderer.indexOf('switch (node.type)')))
    const caseTypes = new Set([...switchBlock.matchAll(/case '([A-Za-z]+)':/g)].map((m) => m[1]))
    length([...caseTypes], 20, '渲染器 switch 应有 20 种原件')
    for (const type of caseTypes) ok(covered.has(type), `渲染原件 ${type} 没有对应聚焦案例`)

    /* id 全局唯一，且不与业务案例撞号 */
    const ids = new Set(CASES.map((c) => c.id))
    eq(ids.size, CASES.length, '原语图谱案例 id 有重复')
    for (const c of CASES) ok(!c.id.startsWith('case-'), `${c.id} 不该占用业务案例的 id 前缀`)
  }],

  ['混合案例：多原语拼装且每案不超过 12 种（超过就是重复造组件）', () => {
    const mixed = CASES.filter((c) => c.group === '混合拼装')
    for (const c of mixed) {
      const types = typesOf(c)
      ok(types.size >= 6, `${c.id} 只用了 ${types.size} 种原语，算不上混合`)
      ok(types.size <= 12, `${c.id} 用了 ${types.size} 种原语，超过 12 说明在重复造组件`)
      for (const type of types) ok(isCatalogComponent(type), `${c.id} 用了白名单外的 ${type}`)
      /* capability 声明的必须真在组件里出现（不能挂羊头卖狗肉） */
      for (const cap of c.capability) ok(types.has(cap), `${c.id} 声明了 ${cap} 但没真的用`)
    }
    /* 混合案例合起来应覆盖全部 20 种：证明「零件能拼出所有界面」 */
    const union = new Set(mixed.flatMap((c) => [...typesOf(c)]))
    eq(union.size, CATALOG_TYPES.length, '混合案例合起来应覆盖 20 种原语')
  }],

  ['结构合法：三帧齐全、首帧 createSurface、引用无悬空、只用白名单', () => {
    for (const c of CASES) {
      for (const field of ['zh', 'group', 'pain', 'userText']) {
        ok(typeof c[field] === 'string' && c[field].length > 0, `${c.id} 缺 ${field}`)
      }
      ok(c.messages.length >= 3, `${c.id} 消息不足三帧`)
      eq(c.messages[0].msg.beginRendering?.surfaceId ? 'createSurface' : 'bad', 'createSurface', `${c.id} 首帧应为 createSurface`)

      const folded = c.messages.reduce((acc, m) => applyA2uiMessage(acc, m.msg), createSurfaceStore())
      const surface = pickSurface(folded)
      ok(Boolean(surface && surface.rendered && surface.components[surface.root]), `${c.id} 根组件不存在`)

      const idSet = new Set(Object.keys(surface.components))
      const types = typesOf(c)
      for (const type of types) ok(isCatalogComponent(type), `${c.id} 用了白名单外的 ${type}`)
      for (const comp of Object.values(surface.components)) {
        const refs = []
        if (typeof comp.props.child === 'string') refs.push(comp.props.child)
        const ch = comp.props.children
        if (Array.isArray(ch)) refs.push(...ch)
        else if (ch && Array.isArray(ch.explicitList)) refs.push(...ch.explicitList)
        for (const ref of refs) ok(idSet.has(ref), `${c.id}：${comp.id} 引用了不存在的 ${ref}`)
      }
    }
  }],

  ['触发词：每案 3 个以上、单字不收，且不与通用示例撞车', () => {
    const page = fs.readFileSync(path.join(ROOT, 'src', 'pages', 'A2uiDemo', 'index.jsx'), 'utf8')
    for (const c of CASES) {
      ok(Array.isArray(c.keywords) && c.keywords.length >= 3, `${c.id} 触发词不足 3 个`)
      for (const kw of c.keywords) ok(String(kw).length >= 2, `${c.id} 触发词「${kw}」过短`)
      /* 原语图谱是教学脚本，不该塞进对话匹配 —— 否则会抢业务案例的命中 */
      ok(c.userText.includes('演示') || c.userText.includes('混合示例'), `${c.id} 原话应带教学标识`)
    }
    /* 页面从 catalog 取这部分数据，不内置 */
    ok(page.includes('catalog.primitiveCases'), '页面未从目录接口取原语图谱')
  }],

  ['下发链路：原语图谱随 GET /api/catalog 的 a2ui 目录一起返回', () => {
    const payload = buildCatalogPayload()
    const list = payload.catalogs.a2ui.primitiveCases
    ok(Array.isArray(list), 'a2ui 目录应带 primitiveCases')
    length(list, CASES.length, '下发的原语图谱数量与数据文件不一致')
    eq(list[0].id, CASES[0].id, '下发数据顺序与真源不一致')
    /* 业务案例数仍是被钉死的 10 —— 加教学案例不能改它 */
    length(payload.catalogs.a2ui.workCases, 10, '业务案例数应保持 10（原语图谱不混进来）')
    notEq(payload.catalogs.agui.primitiveCases, list, 'AG-UI 目录不该下发 A2UI 原语图谱')
  }],
]

export default tests
