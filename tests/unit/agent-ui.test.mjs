/**
 * AG-UI / A2UI 协议实现单测（零依赖）
 * ===============================================================
 * 这里钉死的都是「跑起来才会发现」的行为，改协议实现时必须先让这些用例绿：
 *   AG-UI：事件按 id 归并（交错到达）、工具参数分片拼接、JSON Patch 补丁、
 *          未知事件不崩、SSE 跨块解码；
 *   A2UI：两代信封归一、数据合并语义（不是替换）、template 作用域下沉、
 *          catalog 白名单与 URL 协议校验、场景脚本无悬空组件引用。
 * 最后一条最实用：脚本里写了不存在的组件 id，页面会静默少一块，只有这里能抓住。
 */
import fs from 'node:fs'
import path from 'node:path'
import { deepEq, eq, length, notEq, ok } from './harness.mjs'
import {
  applyAgUiEvent, applyJsonPatch, createRunState, AGUI_EVENT_GROUPS, AGUI_EVENT_TYPES,
} from '../../src/features/agent-ui/frontend/protocol/aguiEvents.js'
import { createSseDecoder, parseSseStream, buildRunRequest, encodeSseEvent } from '../../src/features/agent-ui/frontend/protocol/aguiTransport.js'
import { AGUI_SCENARIOS } from '../../src/features/agent-ui/backend/data/scenarios/aguiScenarios.js'
import { AGUI_WORK_CASES } from '../../src/features/agent-ui/backend/data/workCases/aguiWorkCases.js'
import { A2UI_WORK_CASES } from '../../src/features/agent-ui/backend/data/workCases/a2uiWorkCases.js'
import {
  applyA2uiMessage, createSurfaceStore, normalizeA2uiMessage, normalizeComponent, pickSurface, parseDataContents,
} from '../../src/features/agent-ui/frontend/protocol/a2uiMessages.js'
import { resolveChildren, resolveValue, joinPath } from '../../src/features/agent-ui/frontend/protocol/a2uiBindings.js'
import { A2UI_CATALOG, allowedProps, filterProps, isCatalogComponent, isSafeUrl } from '../../src/features/agent-ui/frontend/protocol/a2uiCatalog.js'
import { A2UI_SCENARIOS } from '../../src/features/agent-ui/backend/data/scenarios/a2uiScenarios.js'
import { DATASETS } from '../../src/features/agent-ui/backend/data/datasets.js'
import { buildChartOption, isEmptyChart, normalizeChartSpec, toTableModel } from '../../src/features/agent-ui/frontend/protocol/chartSpec.js'
import {
  AGENT_INTENTS, buildAnswer, classifyIntent, AGENT_EXAMPLES,
} from '../../src/features/agent-ui/backend/agent/intents.js'
import { buildTurn } from '../../src/features/agent-ui/backend/agent/turn.js'
import { toAguiFrames, toA2uiMessages } from '../../src/features/agent-ui/shared/encoder.js'
import {
  buildA2uiCaseTurn, buildAguiCaseTurn, continueAguiCaseTurn, continueA2uiCase,
  matchA2uiCase, matchAguiCase,
} from '../../src/features/agent-ui/backend/agent/workCaseChat.js'
import {
  GENERAL_EXAMPLES, GENERAL_SKILLS, analyzeUtterance, buildGeneralAnswer, isGeneralRequest,
} from '../../src/features/agent-ui/backend/agent/generalAnswer.js'

/** 把一串事件折叠成状态 */
const fold = (events) => events.reduce((s, e) => applyAgUiEvent(s, e), createRunState('thr_t'))

/** 把一串 A2UI 消息折叠成 store */
const foldA2ui = (messages) => messages.reduce((s, m) => applyA2uiMessage(s, m), createSurfaceStore())

/** 项目根目录（读源码做一致性校验用） */
const ROOT = path.resolve(import.meta.dirname, '../..')

/** 假设事件带一点随机延迟（模拟真实交错）不影响结果 */
const interleaved = [
  { type: 'RUN_STARTED', threadId: 'thr_t', runId: 'r1' },
  { type: 'TEXT_MESSAGE_START', messageId: 'm1', role: 'assistant' },
  { type: 'TEXT_MESSAGE_START', messageId: 'm2', role: 'assistant' },
  { type: 'TEXT_MESSAGE_CONTENT', messageId: 'm1', delta: 'A1' },
  { type: 'TEXT_MESSAGE_CONTENT', messageId: 'm2', delta: 'B1' },
  { type: 'TEXT_MESSAGE_CONTENT', messageId: 'm1', delta: 'A2' },
  { type: 'TEXT_MESSAGE_END', messageId: 'm1' },
  { type: 'RUN_FINISHED', threadId: 'thr_t', runId: 'r1' },
]

export default [
  ['AG-UI 事件按 messageId 归并，交错到达不串台', () => {
    const s = fold(interleaved)
    eq(s.messages.length, 2, '应有两条消息')
    eq(s.messages[0].content, 'A1A2', 'm1 内容拼错')
    eq(s.messages[1].content, 'B1', 'm2 内容拼错')
    eq(s.messages[0].done, true, 'm1 应已收尾')
    eq(s.status, 'done', 'RUN_FINISHED 后状态应为 done')
    eq(s.count, interleaved.length, '事件计数应等于输入条数')
  }],

  ['AG-UI 工具调用：参数分片拼接成合法 JSON，结果回填后置完成', () => {
    const s = fold([
      { type: 'RUN_STARTED', threadId: 'thr_t', runId: 'r1' },
      { type: 'TOOL_CALL_START', toolCallId: 'c1', toolCallName: 'get_order' },
      { type: 'TOOL_CALL_ARGS', toolCallId: 'c1', delta: '{"orderId":' },
      { type: 'TOOL_CALL_ARGS', toolCallId: 'c1', delta: '"A-1024"}' },
      { type: 'TOOL_CALL_END', toolCallId: 'c1' },
      { type: 'TOOL_CALL_RESULT', toolCallId: 'c1', content: '{"status":"ok"}' },
    ])
    const tool = s.toolCalls[0]
    deepEq(JSON.parse(tool.args), { orderId: 'A-1024' }, '参数拼错')
    eq(tool.status, 'done', '有结果后应为 done')
    eq(tool.result, '{"status":"ok"}', '结果未回填')
  }],

  ['AG-UI 共享状态：全量快照打底 + RFC6902 补丁增量', () => {
    const s = fold([
      { type: 'STATE_SNAPSHOT', snapshot: { order: { status: 'new' }, list: ['a', 'b'] } },
      {
        type: 'STATE_DELTA',
        delta: [
          { op: 'replace', path: '/order/status', value: 'done' },
          { op: 'add', path: '/list/-', value: 'c' },
          { op: 'remove', path: '/list/0' },
        ],
      },
    ])
    eq(s.shared.order.status, 'done', 'replace 未生效')
    deepEq(s.shared.list, ['b', 'c'], '数组 add/remove 结果不对')
    length(s.patches, 3, '补丁条数应被记录（界面高亮用）')
  }],

  ['AG-UI 补丁打到不存在的父路径时只跳过，不抛错', () => {
    const s = fold([
      { type: 'STATE_SNAPSHOT', snapshot: { a: { b: 1 } } },
      { type: 'STATE_SNAPSHOT', snapshot: 5 },
    ])
    eq(s.shared, 5, '快照整体替换应允许非对象值')
    /* 此时 shared 是数字，再打补丁必然失败，但不得抛错 */
    const s2 = applyAgUiEvent(s, { type: 'STATE_DELTA', delta: [{ op: 'replace', path: '/a/b', value: 2 }] })
    eq(s2.shared, 5, '失败补丁不应改动状态')
    length(s2.patches, 0, '失败补丁不应被记录为成功')
  }],

  ['AG-UI applyJsonPatch 支持 move / copy / test', () => {
    const base = { a: { x: 1 }, arr: [{ id: 1 }, { id: 2 }] }
    const moved = applyJsonPatch(base, [{ op: 'move', from: '/a/x', path: '/arr/-' }])
    eq(moved.arr.length, 3, 'move 到 /arr/- 应追加到数组末尾')
    eq(moved.arr[2], 1, '追加的值应是 from 处的值')
    eq(moved.a.x, undefined, 'move 应删除源路径')
    deepEq(base, { a: { x: 1 }, arr: [{ id: 1 }, { id: 2 }] }, '原文档不得被修改')
    let threw = false
    try {
      applyJsonPatch({ a: 1 }, [{ op: 'test', path: '/a', value: 2 }])
    } catch {
      threw = true
    }
    ok(threw, 'test 失败应抛错（由调用方决定跳过）')
  }],

  ['AG-UI 未知事件只计数不抛错（向前兼容）', () => {
    const s = fold([{ type: 'FUTURE_EVENT', foo: 1 }, { type: 'CUSTOM', name: 'x', value: { y: 1 } }])
    eq(s.count, 2, '未知事件也应计数')
    length(s.custom, 1, 'CUSTOM 应收进扩展事件')
    ok(s.status === 'idle', '未知事件不应改变运行状态')
  }],

  ['AG-UI 事件分组表覆盖全部已知类型（无重复、无遗漏）', () => {
    const grouped = AGUI_EVENT_GROUPS.flatMap((g) => g.types)
    eq(new Set(grouped).size, grouped.length, '分组表存在重复类型')
    for (const type of AGUI_EVENT_TYPES) ok(grouped.includes(type), `分组表遗漏 ${type}`)
    for (const type of grouped) ok(AGUI_EVENT_TYPES.includes(type), `分组表多出 ${type}`)
  }],

  ['SSE 解码：跨块截断、心跳注释、多事件同块', () => {
    const decoder = createSseDecoder()
    const text = [
      ': ping\n\n',
      'data: {"type":"RUN_STARTED","threadId":"t","runId":"r"}\n\n',
      'data: {"type":"TEXT_MESSAGE_CONT',
      'ENT","messageId":"m1","delta":"你好"}\n\n',
      'data: {"type":"RUN_FINISHED","threadId":"t","runId":"r"}\n\n',
    ]
    const events = []
    for (const part of text) events.push(...decoder.push(part))
    events.push(...decoder.flush())
    length(events, 3, '应解出 3 个事件（心跳被忽略）')
    eq(events[1].delta, '你好', '跨块 JSON 拼接失败')
    eq(events[2].type, 'RUN_FINISHED', '末事件缺失')
  }],

  ['SSE 编解码往返：encodeSseEvent → parseSseStream', () => {
    const events = [
      { type: 'RUN_STARTED', threadId: 't', runId: 'r' },
      { type: 'TEXT_MESSAGE_CONTENT', messageId: 'm', delta: 'abc' },
    ]
    deepEq(parseSseStream(events.map(encodeSseEvent).join('')), events, '往返结构不一致')
  }],

  ['AG-UI 请求体对齐 RunAgentInput 形状', () => {
    const req = buildRunRequest({
      threadId: 'thr_1',
      messages: [{ id: 'm1', role: 'user', content: 'hi' }],
      state: { a: 1 },
      tools: [{ name: 'x' }],
    })
    eq(req.threadId, 'thr_1', 'threadId 丢失')
    eq(req.runId, '', 'runId 不该由前端自造：留空表示服务端分配（FE-09）')
    deepEq(req.messages, [{ id: 'm1', role: 'user', content: 'hi' }], 'messages 结构不对')
    deepEq(req.state, { a: 1 }, 'state 丢失')
    length(req.tools, 1, 'tools 丢失')
  }],

  ['A2UI v0.8 三消息成型：surface + 组件 + 数据', () => {
    const store = foldA2ui([
      { beginRendering: { surfaceId: 's1', root: 'root' } },
      {
        surfaceUpdate: {
          surfaceId: 's1',
          components: [
            { id: 'root', component: { Column: { children: { explicitList: ['t'] } } } },
            { id: 't', component: { Text: { text: { path: '/title' } } } },
          ],
        },
      },
      { dataModelUpdate: { surfaceId: 's1', contents: [{ key: 'title', valueString: '你好' }] } },
    ])
    const surface = pickSurface(store, 's1')
    eq(surface.root, 'root', '根组件 id 丢失')
    eq(surface.rendered, true, '应标记为可渲染')
    length(surface.order, 2, '组件顺序表长度不对')
    eq(surface.dataModel.title, '你好', '数据模型未写入')
  }],

  ['A2UI 数据更新是「合并」不是「替换」（最容易写错的语义）', () => {
    const store = foldA2ui([
      { beginRendering: { surfaceId: 's1', root: 'root' } },
      { surfaceUpdate: { surfaceId: 's1', components: [{ id: 'root', component: { Column: {} } }] } },
      { dataModelUpdate: { surfaceId: 's1', contents: [{ key: 'form', valueMap: [{ key: 'name', valueString: '甲' }] }] } },
      { dataModelUpdate: { surfaceId: 's1', contents: [{ key: 'form', valueMap: [{ key: 'size', valueString: 'L' }] }] } },
    ])
    const model = pickSurface(store).dataModel
    eq(model.form.name, '甲', '第二次更新把已有字段冲掉了')
    eq(model.form.size, 'L', '新字段未合并')
  }],

  ['A2UI v0.9 信封等价：createSurface / updateComponents / updateDataModel', () => {
    const v08 = foldA2ui([
      { beginRendering: { surfaceId: 's1', root: 'root' } },
      { surfaceUpdate: { surfaceId: 's1', components: [{ id: 'root', component: { Text: { text: { literalString: 'hi' } } } }] } },
      { dataModelUpdate: { surfaceId: 's1', contents: [{ key: 'k', valueNumber: 3 }] } },
    ])
    const v09 = foldA2ui([
      { version: 'v0.9.1', createSurface: { surfaceId: 's1', catalogId: 'https://a2ui.org/basic' } },
      { version: 'v0.9.1', updateComponents: { surfaceId: 's1', components: [{ id: 'root', component: 'Text', text: { literalString: 'hi' } }] } },
      { version: 'v0.9.1', updateDataModel: { surfaceId: 's1', path: '/', value: { k: 3 } } },
    ])
    deepEq(pickSurface(v08).components.root, pickSurface(v09).components.root, '两代组件归一结果不一致')
    deepEq(pickSurface(v08).dataModel, pickSurface(v09).dataModel, '两代数据结果不一致')
    eq(pickSurface(v09).catalogId, 'https://a2ui.org/basic', 'catalogId 未记录')
  }],

  ['A2UI 归一化：unknown 消息不抛错，组件两种写法归一', () => {
    deepEq(normalizeA2uiMessage({ foo: 'bar' }), { op: 'unknown' }, '未知消息应归一为 unknown')
    deepEq(
      normalizeComponent({ id: 'a', component: { Text: { text: { literalString: 'x' } } } }),
      normalizeComponent({ id: 'a', component: 'Text', text: { literalString: 'x' } }),
      '两种组件写法归一结果应相同',
    )
  }],

  ['A2UI parseDataContents：五种类型后缀还原', () => {
    const obj = parseDataContents([
      { key: 'a', valueString: 's' },
      { key: 'b', valueNumber: 1 },
      { key: 'c', valueBoolean: true },
      { key: 'd', valueMap: [{ key: 'e', valueString: 'x' }] },
      { key: 'f', valueList: [{ valueString: 'y' }, { valueNumber: 2 }] },
    ])
    deepEq(obj, { a: 's', b: 1, c: true, d: { e: 'x' }, f: ['y', 2] }, '类型后缀还原错误')
  }],

  ['A2UI template：按数组长度重复，作用域下沉到当前项', () => {
    const model = { services: [{ name: 'a' }, { name: 'b' }] }
    const kids = resolveChildren(
      { template: { dataBinding: '/services', componentId: 'svc' } },
      { dataModel: model, scopePath: '' },
    )
    length(kids, 2, '应按数组长度重复')
    eq(kids[1].scopePath, '/services/1', '作用域未下沉')
    eq(resolveValue({ path: 'name' }, { dataModel: model, scopePath: kids[1].scopePath }), 'b', '相对路径解析错误')
    eq(joinPath('/services/1', '/global'), '/global', '绝对路径不应被拼接')
  }],

  ['A2UI children 三种写法都能解析', () => {
    const ctx = { dataModel: { list: [1] }, scopePath: '' }
    length(resolveChildren(['a', 'b'], ctx), 2, '数组写法失败')
    length(resolveChildren({ explicitList: ['a'] }, ctx), 1, 'explicitList 失败')
    length(resolveChildren({ template: { dataBinding: '/list', componentId: 'x' } }, ctx), 1, 'template 失败')
    length(resolveChildren(undefined, ctx), 0, '空值应返回空数组')
  }],

  ['A2UI 白名单：未登记组件与伪协议 URL 必须被拒', () => {
    ok(isCatalogComponent('Text'), 'Text 应在白名单')
    notEq(isCatalogComponent('Iframe'), true, 'Iframe 不应在白名单')
    notEq(isCatalogComponent('Modal'), true, 'Modal 未实现，不应被放行')
    ok(isSafeUrl('https://a.b/c.png'), 'https 应放行')
    ok(isSafeUrl('/local.png'), '站内相对路径应放行')
    ok(isSafeUrl('data:image/svg+xml;utf8,<svg/>'), 'data:image 应放行')
    ok(!isSafeUrl('javascript:alert(1)'), 'javascript: 必须拦住')
    ok(!isSafeUrl('http://'), '空 host 应拦住')
    /* 每个登记项都必须有 props 白名单与渲染映射说明，防止「登记了但没人实现」 */
    for (const [type, meta] of Object.entries(A2UI_CATALOG)) {
      ok(Array.isArray(meta.props) && meta.props.length > 0, `${type} 缺少 props 白名单`)
      ok(typeof meta.antd === 'string' && meta.antd.length > 0, `${type} 缺少渲染映射说明`)
    }
  }],

  ['A2UI 白名单与渲染器必须一一对应（catalog ↔ switch 双向零差异）', () => {
    /* 读渲染器源码里的 case 分支，与 catalog 登记项比对。
       白名单登记了却没实现 → 界面凭空少一块；实现了却没登记 → 永远走不到。 */
    const src = fs.readFileSync(
      path.join(ROOT, 'src', 'features', 'agent-ui', 'frontend', 'views', 'A2uiSurface.jsx'),
      'utf8',
    )
    const cases = new Set([...src.matchAll(/case '([A-Za-z]+)':/g)].map((m) => m[1]))
    const registered = new Set(Object.keys(A2UI_CATALOG))
    const missingImpl = [...registered].filter((t) => !cases.has(t))
    const missingReg = [...cases].filter((t) => !registered.has(t))
    deepEq(missingImpl, [], 'catalog 登记了但渲染器没有分支，会静默少一块')
    deepEq(missingReg, [], '渲染器实现了但 catalog 未登记，永远走不到')
    ok(registered.size >= 20, `原语数量不应少于 20（当前 ${registered.size}）`)
  }],

  ['A2UI props 白名单是运行时真机制：未登记的 props 不得进入渲染分支', () => {
    /* allowedProps / filterProps 必须是真机制，不能只是导出了没人用 */
    const props = allowedProps('Text')
    ok(props.includes('text') && props.includes('usageHint'), 'Text 白名单应含 text 与 usageHint')
    const filtered = filterProps('Text', {
      text: '正常文案', usageHint: 'h2', onClick: 'evil()', dangerouslySetInnerHTML: '<script>',
    })
    eq(filtered.text, '正常文案', '白名单内的 props 应保留')
    eq(filtered.usageHint, 'h2', '白名单内的 props 应保留')
    eq(filtered.onClick, undefined, '白名单外的 onClick 必须被裁掉')
    eq(filtered.dangerouslySetInnerHTML, undefined, '白名单外的危险字段必须被裁掉')
    deepEq(Object.keys(filtered).sort(), ['text', 'usageHint'], '过滤后只剩白名单内的键')
    /* 未登记类型：props 全部裁空（渲染器会先被 isCatalogComponent 拦下，这里只是兜底） */
    deepEq(filterProps('Iframe', { src: 'x' }), {}, '未登记类型不应保留任何 props')
    /* List 与 Column 共用渲染分支，align 必须同时登记在两处白名单里 */
    ok(allowedProps('List').includes('align'), 'List 白名单应含 align')
    ok(allowedProps('Column').includes('align'), 'Column 白名单应含 align')
  }],

  ['A2UI 案例脚本只使用白名单原语（业务卡片 = JSON 组合，不是新组件）', () => {    /* 这条钉死 A2UI 的核心收益：新增业务卡片只改后端 JSON，
       前端原语（catalog ↔ switch）不动，因此不需要发版。 */
    const perCase = []
    const all = new Set()
    for (const c of A2UI_WORK_CASES) {
      const types = new Set()
      for (const m of c.messages || []) {
        const comps = m.msg?.surfaceUpdate?.components || m.msg?.updateComponents?.components || []
        for (const comp of comps) {
          const raw = comp.component
          const type = typeof raw === 'string' ? raw : Object.keys(raw || {})[0]
          if (type) { types.add(type); all.add(type) }
        }
      }
      perCase.push({ id: c.id, types })
    }
    const illegal = [...all].filter((t) => !isCatalogComponent(t))
    deepEq(illegal, [], '案例不得使用白名单外的组件类型')
    /* 每个业务卡片只该用少量原语「拼」出来。
       如果一个案例要用的原语种类接近 catalog 全量，说明它在造新组件而不是复用 —— 那就退回了传统做法。 */
    for (const { id, types } of perCase) {
      ok(types.size > 0, `${id} 没有解析出任何组件`)
      ok(types.size <= 12, `${id} 用了 ${types.size} 种原语，超过 12 说明在重复造组件`)
    }
    /* 全局：所有案例共用同一批原语，原语总量远小于「案例数 × 每案原语数」之和 */
    const sum = perCase.reduce((n, c) => n + c.types.size, 0)
    ok(all.size < sum, `全局原语种类 ${all.size} 应小于各案之和 ${sum}（否则没有复用）`)
    ok(all.size <= 20, `全局原语种类 ${all.size} 不应超过 catalog 登记的 20 种`)
  }],

  ['场景脚本自检：组件引用无悬空、首条消息必是建 surface', () => {
    for (const scenario of A2UI_SCENARIOS) {
      ok(scenario.messages.length > 0, `${scenario.id} 没有消息`)
      const first = normalizeA2uiMessage(scenario.messages[0].msg)
      eq(first.op, 'createSurface', `${scenario.id} 首条消息应为 createSurface`)

      const store = foldA2ui(scenario.messages.map((m) => m.msg))
      const surface = pickSurface(store)
      ok(surface && surface.components[surface.root], `${scenario.id} 根组件不存在`)

      for (const comp of Object.values(surface.components)) {
        const refs = []
        if (typeof comp.props.child === 'string') refs.push(comp.props.child)
        const ch = comp.props.children
        if (Array.isArray(ch)) refs.push(...ch)
        else if (ch && Array.isArray(ch.explicitList)) refs.push(...ch.explicitList)
        for (const ref of refs) {
          ok(surface.components[ref], `${scenario.id} 组件 ${comp.id} 引用了不存在的 ${ref}`)
        }
      }
      /* 模板重复用到的组件也必须存在 */
      for (const comp of Object.values(surface.components)) {
        const tpl = comp.props.children?.template
        if (tpl) ok(surface.components[tpl.componentId], `${scenario.id} 模板组件 ${tpl.componentId} 不存在`)
      }
    }
  }],

  ['AG-UI 场景脚本：时间轴单调递增且首尾事件合法', () => {
    for (const scenario of AGUI_SCENARIOS) {
      ok(scenario.frames.length > 0, `${scenario.id} 没有帧`)
      eq(scenario.frames[0].event.type, 'RUN_STARTED', `${scenario.id} 首帧应为 RUN_STARTED`)
      let last = -1
      for (const f of scenario.frames) {
        ok(f.at >= last, `${scenario.id} 时间轴倒退（${f.at} < ${last}）`)
        last = f.at
        ok(typeof f.event.type === 'string', `${scenario.id} 存在无 type 的事件`)
        ok(AGUI_EVENT_TYPES.includes(f.event.type), `${scenario.id} 未知事件类型 ${f.event.type}`)
      }
    }
  }],

  ['图表规格：类型收口、数值清洗、长度对齐', () => {
    const s = normalizeChartSpec({
      chartType: 'donut',
      categories: ['a', 'b', 'c'],
      series: [
        { name: 'A', data: [1, '2', null] },
        { name: 'B', data: [3] },
      ],
    })
    eq(s.chartType, 'bar', '未知类型应回落 bar')
    eq(s.series[0].data[1], 2, '字符串数值应转成数字')
    eq(s.series[0].data[2], 0, 'null 应兜成 0')
    length(s.series[1].data, 3, '系列长度应与分类对齐')
    eq(s.series[1].data[2], 0, '缺失点应补 0')

    const big = normalizeChartSpec({
      categories: Array.from({ length: 40 }, (_, i) => `c${i}`),
      series: Array.from({ length: 9 }, (_, i) => ({ name: `s${i}`, data: [] })),
    })
    eq(big.categories.length, 24, '分类数应有上限')
    eq(big.series.length, 6, '系列数应有上限')
  }],

  ['图表 option：饼图无坐标轴、柱/线类型正确、单位进 Y 轴', () => {
    const pie = buildChartOption({
      chartType: 'pie', categories: ['小程序', '门店'], series: [{ name: '本周', data: [21.4, 12.8] }],
    })
    eq(pie.series[0].type, 'pie', '应为饼图')
    eq(pie.xAxis, undefined, '饼图不应有 X 轴')
    eq(pie.series[0].data[1].name, '门店', '饼图数据应带上分类名')
    eq(pie.series[0].data[0].value, 21.4, '饼图数值错')

    const bar = buildChartOption({ chartType: 'bar', categories: ['a'], series: [{ name: 'x', data: [1] }] })
    eq(bar.series[0].type, 'bar', '应为柱状图')
    eq(bar.yAxis.axisLabel.formatter(12), '12', '无单位时不应加后缀')

    const line = buildChartOption({ chartType: 'line', unit: '元', categories: ['a'], series: [{ name: 'x', data: [1] }] })
    eq(line.series[0].type, 'line', '应为折线图')
    eq(line.yAxis.axisLabel.formatter(12), '12元', '有单位时应拼到刻度上')
  }],

  ['图表 / 表格同源：toTableModel 的行列与图表数据一一对应', () => {
    const spec = {
      chartType: 'bar',
      title: '渠道营收',
      categories: ['小程序', '门店'],
      series: [{ name: '本周', data: [21.4, 12.8] }, { name: '上周', data: [19.2, 12.9] }],
    }
    const { columns, rows, filename } = toTableModel(spec)
    length(columns, 3, '应有维度列 + 两个系列列')
    eq(columns[1].title, '本周', '系列名应作为列名')
    length(rows, 2, '行数应等于分类数')
    eq(rows[0].key && typeof rows[0].key, 'string', '行 key 应为字符串')
    eq(rows[0].name, '小程序', '首列应为分类名')
    eq(rows[1].s1, 12.9, '第二个系列的值应落到第二列')
    eq(filename, '渠道营收.csv', '文件名应取标题')
    ok(toTableModel({ categories: [], series: [] }).rows.length === 0, '空数据应产出空表')
    ok(isEmptyChart({ categories: [], series: [{ name: 'x', data: [] }] }), '空分类应判为空态')
  }],

  ['富内容白名单：Chart / DataView / DataTable / Markdown 均已登记且声明视图能力', () => {
    for (const type of ['Chart', 'DataView', 'DataTable', 'Markdown']) {
      ok(isCatalogComponent(type), `${type} 应在白名单`)
    }
    const viewProps = A2UI_CATALOG.DataView.props.map((p) => p.name)
    ok(viewProps.includes('views') && viewProps.includes('series'), 'DataView 应声明 views 与 series')
    ok(!isSafeUrl('data:text/html,<script>alert(1)</script>'), 'data:text/html 必须拦住')
  }],

  ['场景四 / 五：富内容脚本能折叠出图表与图文组件', () => {
    const insight = A2UI_SCENARIOS.find((s) => s.id === 'insight')
    ok(Boolean(insight), '缺少经营分析场景')
    const insightStore = foldA2ui(insight.messages.map((m) => m.msg))
    const insightSurface = pickSurface(insightStore)
    const dataView = Object.values(insightSurface.components).find((c) => c.type === 'DataView')
    ok(Boolean(dataView), '经营分析应包含 DataView')
    length(insightSurface.dataModel.report.series, 2, '数据模型应含两条系列')
    length(insightSurface.dataModel.report.categories, 4, '数据模型应含四个分类')

    const content = A2UI_SCENARIOS.find((s) => s.id === 'content')
    ok(Boolean(content), '缺少图文内容场景')
    const contentStore = foldA2ui(content.messages.map((m) => m.msg))
    const contentSurface = pickSurface(contentStore)
    const types = Object.values(contentSurface.components).map((c) => c.type)
    ok(types.includes('Image') && types.includes('Markdown'), '图文场景应有图片与长文案')
    ok(Array.isArray(contentSurface.dataModel.poster.tags) && contentSurface.dataModel.poster.tags.length === 3, '标签应为三条')
    ok(content.replies.regenerate.length > 0, '「换一版」应有回复消息')
  }],

  ['AG-UI 富内容：artifact.render 三种产物齐备且可序列化', () => {
    const scenario = AGUI_SCENARIOS.find((s) => s.id === 'artifact')
    ok(Boolean(scenario), '缺少富内容场景')
    const arts = scenario.frames
      .filter((f) => f.event.type === 'CUSTOM' && f.event.name === 'artifact.render')
      .map((f) => f.event.value)
    length(arts, 3, '应下发三个产物')
    const kinds = arts.map((a) => a.kind).sort()
    eq(kinds.join(','), 'chart,image,markdown', '产物类型应为图表 / 图片 / 文案')
    for (const a of arts) {
      ok(typeof JSON.parse(JSON.stringify(a)) === 'object', `${a.id} 产物必须可序列化`)
      ok(typeof a.title === 'string' && a.title.length > 0, `${a.id} 缺少标题`)
    }
    ok(isSafeUrl(arts.find((a) => a.kind === 'image').url), '产物里的封面图应通过协议校验')
  }],

  ['问答路由：示例问法命中各自意图，无关输入与空输入走基础应答', () => {
    for (const it of AGENT_INTENTS) {
      const hit = classifyIntent(it.examples[0])
      eq(hit.id, it.id, `「${it.examples[0]}」应命中 ${it.id}`)
      ok(hit.score > 0, `${it.id} 命中分数应大于 0`)
      ok(hit.matched.length > 0, `${it.id} 应记录命中关键词`)
    }
    eq(classifyIntent('今天天气怎么样').id, 'general', '无关输入应交给基础应答')
    eq(classifyIntent('').id, 'general', '空输入应交给基础应答')
    eq(classifyIntent('   ').id, 'general', '空白输入应交给基础应答')
    /* 关键词是「包含」匹配，多关键词同时出现时得分更高、仍取最高分意图 */
    const multi = classifyIntent('帮我看下各渠道营收和销售业绩')
    eq(multi.id, 'revenue', '多渠道关键词应聚到营收意图')
    ok(multi.score >= 2, '多个关键词命中时分数应累加')
  }],

  ['问答事件流：每个意图的帧表都单调、首尾闭合、事件类型合法', () => {
    for (const it of AGENT_INTENTS) {
      const answer = buildAnswer(it.examples[0])
      const frames = toAguiFrames(answer, { threadId: 'thr_t', runId: `run_${it.id}` })
      ok(frames.length > 8, `${it.id} 帧数过少（${frames.length}）`)
      eq(frames[0].event.type, 'RUN_STARTED', `${it.id} 首帧应为 RUN_STARTED`)
      eq(frames[frames.length - 1].event.type, 'RUN_FINISHED', `${it.id} 末帧应为 RUN_FINISHED`)
      eq(frames[0].event.threadId, 'thr_t', `${it.id} 应带上会话 id`)
      let last = -1
      for (const f of frames) {
        ok(f.at >= last, `${it.id} 时间轴倒退（${f.at} < ${last}）`)
        last = f.at
        ok(AGUI_EVENT_TYPES.includes(f.event.type), `${it.id} 未知事件类型 ${f.event.type}`)
      }
      /* 文本块拼起来必须等于原答案 —— 少一个 delta 就是「回答缺字」 */
      const text = frames
        .filter((f) => f.event.type === 'TEXT_MESSAGE_CONTENT')
        .map((f) => f.event.delta)
        .join('')
      eq(text, answer.text.join('\n\n'), `${it.id} 文本分片拼接后应与答案一致`)
      /* 工具参数分片必须能拼成合法 JSON（真机上这是最常见的联调坑） */
      if (answer.tool) {
        const args = frames
          .filter((f) => f.event.type === 'TOOL_CALL_ARGS')
          .map((f) => f.event.delta)
          .join('')
        deepEq(JSON.parse(args), answer.tool.args, `${it.id} 工具参数分片应拼成原对象`)
      }
      const status = fold(frames.map((f) => f.event))
      eq(status.status, 'done', `${it.id} 折叠后应为完成态`)
      ok(status.messages[0].content === answer.text.join('\n\n'), `${it.id} 归约后的正文应与答案一致`)
    }
  }],

  ['问答 A2UI 消息：可归约、root 可渲染、无悬空组件引用', () => {
    for (const it of AGENT_INTENTS) {
      const answer = buildAnswer(it.examples[0])
      const messages = toA2uiMessages(answer, { surfaceId: `chat_${it.id}` })
      ok(messages.length >= 3, `${it.id} 消息过少`)
      /* A2UI 1.0：后端实时生成的界面用 1.0 信封 */
      eq(messages[0].msg.version, '1.0', `${it.id} 消息应带 1.0 版本声明`)
      eq(messages[0].msg.createSurface.surfaceId, `chat_${it.id}`, `${it.id} 首条应建 surface`)
      const store = foldA2ui(messages.map((m) => m.msg))
      const surface = pickSurface(store)
      ok(Boolean(surface && surface.rendered), `${it.id} surface 应标记为可渲染`)
      ok(Boolean(surface.components[surface.root]), `${it.id} 根组件缺失：${surface.root}`)

      /* 悬空引用检查：children / template / child 指向的 id 必须存在
         （A2UI 1.0 的 children 是数组，template 直接就是 { componentId, path }） */
      const ids = new Set(Object.keys(surface.components))
      for (const c of Object.values(surface.components)) {
        const refs = []
        const children = c.props.children
        if (Array.isArray(children)) refs.push(...children)
        if (children?.explicitList) refs.push(...children.explicitList)
        if (children?.template?.componentId) refs.push(children.template.componentId)
        if (typeof children?.componentId === 'string') refs.push(children.componentId)
        if (typeof c.props.child === 'string') refs.push(c.props.child)
        for (const ref of refs) ok(ids.has(ref), `${it.id}：${c.id} 引用了不存在的组件 ${ref}`)
      }

      /* 每种界面形态的关键数据必须真落进了 dataModel */
      if (answer.ui.kind === 'metric') {
        ok(Array.isArray(surface.dataModel.report.categories), `${it.id} 缺少 categories`)
        eq(surface.dataModel.report.series.length, answer.ui.series.length, `${it.id} 系列条数应一致`)
      } else if (answer.ui.kind === 'form') {
        eq(surface.dataModel.form.size, 'L', `${it.id} 表单默认值应来自偏好`)
        ok(surface.dataModel.order.priceText.includes('¥'), `${it.id} 应回填价格`)
      } else if (answer.ui.kind === 'list' && Array.isArray(answer.ui.modules)) {
        /* 路由清单型：数据落在 /project/modules，而不是通用 poster */
        const modules = surface.dataModel.project?.modules
        ok(Array.isArray(modules), `${it.id} 路由清单应写进数据模型`)
        eq(modules.length, answer.ui.modules.length, `${it.id} 界面模块数应一致`)
      } else {
        ok(surface.dataModel.poster.body.length > 20, `${it.id} 正文应写进数据模型`)
        ok(surface.dataModel.poster.tags.length > 0, `${it.id} 标签应写进数据模型`)
      }
    }
  }],

  ['一份答案两种协议：图表数据与 A2UI 数据模型同源', () => {
    const turn = buildTurn('上月各渠道营收怎么样', { surfaceId: 'chat_1', datasets: DATASETS })
    const chart = turn.answer.artifacts.find((a) => a.kind === 'chart')
    ok(Boolean(chart), '营收问答应产出图表产物')
    const surface = pickSurface(foldA2ui(turn.messages.map((m) => m.msg)))
    length(surface.dataModel.report.categories, chart.categories.length, '分类数应一致')
    length(surface.dataModel.report.series, chart.series.length, '系列数应一致')
    eq(surface.dataModel.report.series[0].name, chart.series[0].name, '系列名应一致')
    eq(surface.dataModel.report.series[0].data[0], chart.series[0].data[0], '首个数据点应一致')
    /* 多轮：线程复用、run / surface 递增，历史界面互不覆盖 */
    const second = buildTurn('最近 7 天新增用户趋势', { surfaceId: 'chat_2', datasets: DATASETS })
    eq(turn.answer.intent.id, 'revenue', '第一轮应是营收意图')
    eq(second.answer.intent.id, 'trend', '第二轮应是趋势意图')
    notEq(turn.frames[0].event.runId, second.frames[0].event.runId, '不同轮次 runId 应不同')
    /* A2UI 1.0：建 surface 的消息是 createSurface（0.8 叫 beginRendering） */
    notEq(turn.messages[0].msg.createSurface.surfaceId, second.messages[0].msg.createSurface.surfaceId, '不同轮次 surfaceId 应不同')
  }],

  ['实战案例（AG-UI）：十份脚本元信息完整、id 唯一、覆盖人工确认', () => {
    length(AGUI_WORK_CASES, 10, '实战案例数量应固定为 10')
    const ids = new Set(AGUI_WORK_CASES.map((c) => c.id))
    eq(ids.size, AGUI_WORK_CASES.length, '案例 id 有重复')
    for (const c of AGUI_WORK_CASES) {
      for (const field of ['zh', 'group', 'pain', 'userText', 'endpoint', 'threadId']) {
        ok(typeof c[field] === 'string' && c[field].length > 0, `${c.id} 缺少 ${field}`)
      }
      ok(Array.isArray(c.capability) && c.capability.length > 0, `${c.id} 应声明用到的能力`)
      ok(typeof c.frames?.length === 'number' && c.frames.length > 10, `${c.id} 帧数过少`)
    }
    const withHitl = AGUI_WORK_CASES.filter((c) => c.frames
      .some((f) => f.event.type === 'CUSTOM' && f.event.name === 'hitl.interrupt'))
    ok(withHitl.length >= 2, '至少两个案例要走人工确认（钱 / 对外发信）')
    for (const c of withHitl) {
      ok(Array.isArray(c.resume) && c.resume.length > 0, `${c.id} 缺少批准后的续跑帧表`)
      ok(Array.isArray(c.reject) && c.reject.length > 0, `${c.id} 缺少拒绝后的帧表`)
    }
    /* 岗位分布：案例库是按「实际工作」组织的，不能全是同一个岗位 */
    ok(new Set(AGUI_WORK_CASES.map((c) => c.group)).size >= 4, '岗位分组应有区分度')
  }],

  ['实战案例（AG-UI）：帧表首尾闭合、时间轴单调、工具参数可拼成 JSON', () => {
    for (const c of AGUI_WORK_CASES) {
      /* AG-UI 1.0：挂起也是「关闭的 run」—— 主帧表同样以 RUN_FINISHED 收尾，
         只是那条帧的 outcome 声明为 interrupt。
         （0.x 那种「发完 CUSTOM hitl.interrupt 就不再收尾」的做法 1.0 不认：
           没有收尾帧的流在对接方眼里是「被掐断」，不是「在等批准」。） */
      const pendingMain = c.frames.some((f) => f.event.type === 'CUSTOM' && f.event.name === 'hitl.interrupt')
      for (const [label, frames] of [['main', c.frames], ['resume', c.resume], ['reject', c.reject]]) {
        if (!Array.isArray(frames) || frames.length === 0) continue
        eq(frames[0].event.type, 'RUN_STARTED', `${c.id}.${label} 首帧应为 RUN_STARTED`)
        eq(frames[frames.length - 1].event.type, 'RUN_FINISHED', `${c.id}.${label} 末帧应为 RUN_FINISHED`)
        let last = -1
        for (const f of frames) {
          ok(f.at >= last, `${c.id}.${label} 时间轴倒退（${f.at} < ${last}）`)
          last = f.at
          ok(AGUI_EVENT_TYPES.includes(f.event.type), `${c.id}.${label} 未知事件类型 ${f.event.type}`)
        }
      }
      /* 挂起的主帧表：收尾帧必须声明 outcome=interrupt，且带 interrupts 清单 */
      if (pendingMain) {
        const close = c.frames[c.frames.length - 1].event
        eq(close.type, 'RUN_FINISHED', `${c.id} 挂起轮仍应以 RUN_FINISHED 收尾`)
        eq(close.outcome?.type, 'interrupt', `${c.id} 挂起轮的 outcome 应为 interrupt`)
        ok(Array.isArray(close.outcome?.interrupts) && close.outcome.interrupts.length > 0,
          `${c.id} 挂起轮应带 interrupts 清单（至少一条）`)
        ok(typeof close.outcome.interrupts[0].id === 'string' && close.outcome.interrupts[0].id,
          `${c.id} interrupt 必须有 id（续跑靠它对账）`)
        ok(typeof close.outcome.interrupts[0].reason === 'string' && close.outcome.interrupts[0].reason,
          `${c.id} interrupt 必须有 reason`)
      }

      /* 每个工具调用的参数分片都要能拼回合法 JSON —— 真机联调第一坑 */
      const calls = [...new Set(c.frames
        .filter((f) => f.event.type === 'TOOL_CALL_START')
        .map((f) => f.event.toolCallId))]
      for (const id of calls) {
        const args = c.frames
          .filter((f) => f.event.type === 'TOOL_CALL_ARGS' && f.event.toolCallId === id)
          .map((f) => f.event.delta)
          .join('')
        ok(args.length > 0, `${c.id} 工具 ${id} 没有参数`)
        ok(typeof JSON.parse(args) === 'object', `${c.id} 工具 ${id} 参数拼不成 JSON`)
        /* 有 START 就必须有 RESULT，否则界面上的工具卡会永远转圈 */
        ok(c.frames.some((f) => f.event.type === 'TOOL_CALL_RESULT' && f.event.toolCallId === id),
          `${c.id} 工具 ${id} 没有结果`)
      }

      /* 折叠：没有挂起的案例必须收尾为 done；挂起的应停在 interrupted 且无 error */
      const state = fold(c.frames.map((f) => f.event))
      notEq(state.status, 'error', `${c.id} 不应以错误收尾`)
      const pending = c.frames.some((f) => f.event.type === 'CUSTOM' && f.event.name === 'hitl.interrupt')
      eq(state.status, pending ? 'interrupted' : 'done', `${c.id} 折叠后的状态不对（${state.status}）`)
      if (c.resume) eq(fold(c.resume.map((f) => f.event)).status, 'done', `${c.id}.resume 折叠后应为完成态`)
    }
  }],

  ['实战案例（A2UI）：十份脚本可归约、无悬空组件、动作与回复一一对应', () => {
    length(A2UI_WORK_CASES, 10, '实战案例数量应固定为 10')
    const ids = new Set(A2UI_WORK_CASES.map((c) => c.id))
    eq(ids.size, A2UI_WORK_CASES.length, '案例 id 有重复')

    const usedTypes = new Set()
    for (const c of A2UI_WORK_CASES) {
      for (const field of ['zh', 'group', 'pain', 'userText']) {
        ok(typeof c[field] === 'string' && c[field].length > 0, `${c.id} 缺少 ${field}`)
      }
      ok(c.messages.length >= 3, `${c.id} 消息过少`)
      const first = normalizeA2uiMessage(c.messages[0].msg)
      eq(first.op, 'createSurface', `${c.id} 首条消息应为 createSurface`)

      const store = foldA2ui(c.messages.map((m) => m.msg))
      const surface = pickSurface(store)
      ok(Boolean(surface && surface.rendered && surface.components[surface.root]), `${c.id} 根组件不存在`)

      const idSet = new Set(Object.keys(surface.components))
      const actionNames = new Set()
      for (const comp of Object.values(surface.components)) {
        usedTypes.add(comp.type)
        const refs = []
        if (typeof comp.props.child === 'string') refs.push(comp.props.child)
        const ch = comp.props.children
        if (Array.isArray(ch)) refs.push(...ch)
        else if (ch && Array.isArray(ch.explicitList)) refs.push(...ch.explicitList)
        if (ch?.template?.componentId) refs.push(ch.template.componentId)
        for (const ref of refs) ok(idSet.has(ref), `${c.id}：${comp.id} 引用了不存在的 ${ref}`)
        if (comp.type === 'Button' && comp.props.action?.name) actionNames.add(comp.props.action.name)
      }

      /* replies 的键必须真能触发：按钮里存在同名 action，否则写了也没人调 */
      for (const name of Object.keys(c.replies || {})) {
        if (name === 'copy_text') continue
        ok(actionNames.has(name), `${c.id} 的回复 ${name} 没有对应按钮动作`)
      }
      /* 有回复的案例，说明它支持「用户操作 → Agent 再回增量消息」这条闭环 */
      const replyCount = Object.values(c.replies || {}).reduce((n, arr) => n + arr.length, 0)
      if (replyCount > 0) {
        for (const arr of Object.values(c.replies)) {
          for (const r of arr) ok(Boolean(normalizeA2uiMessage(r.msg).op !== 'unknown'), `${c.id} 回复消息无法识别`)
        }
      }
    }

    /* 覆盖度：交互件与富内容都要有案例用到，否则「抄哪个」就成了空话 */
    for (const type of ['TextField', 'MultipleChoice', 'CheckBox', 'Progress', 'DataTable', 'DataView', 'Image']) {
      ok(usedTypes.has(type), `案例库里没有用到 ${type} 的场景`)
    }
  }],

  ['案例进对话（AG-UI）：20 句原话都能命中自己，通用示例不被抢走', () => {
    /* 这条守的是「对话里说什么，才该出哪个案例」——误命中比不命中更难查 */
    for (const c of AGUI_WORK_CASES) {
      const hit = matchAguiCase(c.userText)
      ok(Boolean(hit), `agui 案例 ${c.id} 的原话没被任何案例命中`)
      eq(hit.id, c.id, `agui 原话「${c.userText}」命中了 ${hit.id}`)
    }
    for (const c of A2UI_WORK_CASES) {
      const hit = matchA2uiCase(c.userText)
      ok(Boolean(hit), `a2ui 案例 ${c.id} 的原话没被任何案例命中`)
      eq(hit.id, c.id, `a2ui 原话「${c.userText}」命中了 ${hit.id}`)
    }
    /* 顶部那七个通用示例必须还给意图路由，不能被案例抢走 */
    for (const ex of AGENT_EXAMPLES) {
      eq(matchAguiCase(ex), null, `通用示例「${ex}」被 agui 案例抢走了`)
      eq(matchA2uiCase(ex), null, `通用示例「${ex}」被 a2ui 案例抢走了`)
    }
    /* 触发词要够具体：单字触发词会把别人的问句也吸过来 */
    for (const c of [...AGUI_WORK_CASES, ...A2UI_WORK_CASES]) {
      ok(Array.isArray(c.keywords) && c.keywords.length >= 3, `${c.id} 缺少对话触发词`)
      for (const kw of c.keywords) ok(String(kw).length >= 2, `${c.id} 的触发词「${kw}」过短`)
    }
  }],

  ['案例进对话（AG-UI）：每轮重绑 threadId / runId，人工确认续跑能接上', () => {
    for (const c of AGUI_WORK_CASES) {
      const turn = buildAguiCaseTurn(c, { threadId: 'thr_test', runId: 'run_test' })
      const first = turn.frames[0].event
      eq(first.type, 'RUN_STARTED', `${c.id} 首帧应为 RUN_STARTED`)
      eq(first.threadId, 'thr_test', `${c.id} 的 threadId 没重绑`)
      eq(first.runId, 'run_test', `${c.id} 的 runId 没重绑`)
      /* 帧数与时间轴必须与原案例一致：重绑只改 id，不改过程 */
      eq(turn.frames.length, c.frames.length, `${c.id} 重绑后帧数变了`)
      ok(turn.frames.every((f, i) => f.at === c.frames[i].at), `${c.id} 重绑后时间轴变了`)

      const hasHitl = c.frames.some((f) => f.event.type === 'CUSTOM' && f.event.name === 'hitl.interrupt')
      eq(turn.hitl, hasHitl, `${c.id} 的挂起标记与帧表不符`)
      if (!hasHitl) continue

      /* 挂起型：以 RUN_FINISHED 收尾且 outcome=interrupt（1.0 口径），两条续跑流各自独立且都能收尾 */
      const close = turn.frames[turn.frames.length - 1].event
      eq(close.type, 'RUN_FINISHED', `${c.id} 挂起轮应补一条 RUN_FINISHED 收尾`)
      eq(close.outcome?.type, 'interrupt', `${c.id} 挂起轮的收尾帧应声明 outcome=interrupt`)
      for (const decision of ['approve', 'reject']) {
        /* 传案例 id（页面 Hook 就是这么调的）与传对象必须等价 —— 只认对象会静默装死 */
        const byId = continueAguiCaseTurn(c.id, decision, { threadId: 'thr_test', runId: 'run_resume', offset: 999 })
        const extra = continueAguiCaseTurn(c, decision, { threadId: 'thr_test', runId: 'run_resume', offset: 999 })
        ok(byId.length > 0, `${c.id} 的 ${decision} 续跑流是空的（传 id 时）`)
        eq(byId.length, extra.length, `${c.id}.${decision} 传 id 与传对象结果不一致`)
        eq(extra[0].at, 999 + c[decision === 'reject' ? 'reject' : 'resume'][0].at, `${c.id}.${decision} 时间轴偏移不对`)
        eq(fold(extra.map((f) => f.event)).status, 'done', `${c.id}.${decision} 折叠后应为完成态`)
      }
    }
  }],

  ['案例进对话（A2UI）：surfaceId 每轮重绑，按钮回复能取到', () => {
    for (const c of A2UI_WORK_CASES) {
      const turn = buildA2uiCaseTurn(c, { surfaceId: 'chat_test' })
      const ids = []
      const walk = (node) => {
        if (Array.isArray(node)) return node.forEach(walk)
        if (node && typeof node === 'object') {
          for (const [k, v] of Object.entries(node)) {
            if (k === 'surfaceId' && typeof v === 'string') ids.push(v)
            else walk(v)
          }
        }
      }
      walk(turn.messages)
      ok(ids.length > 0, `${c.id} 没有任何 surfaceId`)
      ok(ids.every((id) => id === 'chat_test'), `${c.id} 还有没重绑的 surfaceId：${[...new Set(ids)].join(',')}`)
      eq(turn.messages.length, c.messages.length, `${c.id} 重绑后消息条数变了`)

      /* replies 的键都要能取到消息，否则对话里点按钮会「点了个寂寞」 */
      for (const name of Object.keys(c.replies || {})) {
        const extra = continueA2uiCase(c.id, name)
        eq(extra.length, c.replies[name].length, `${c.id} 的动作 ${name} 取不到回复`)
        /* 增量消息也必须重绑 surfaceId：不换就会打到不存在的 surface 上被静默丢弃 */
        const rebound = continueA2uiCase(c.id, name, 'chat_test')
        const seen = []
        const scan = (node) => {
          if (Array.isArray(node)) return node.forEach(scan)
          if (node && typeof node === 'object') {
            for (const [k, v] of Object.entries(node)) {
              if (k === 'surfaceId' && typeof v === 'string') seen.push(v)
              else scan(v)
            }
          }
        }
        scan(rebound)
        ok(seen.every((id) => id === 'chat_test'), `${c.id} 的动作 ${name} 回复里还有没重绑的 surfaceId`)
      }
      eq(continueA2uiCase(c.id, 'not_exist').length, 0, `${c.id} 对未知动作应返回空`)
    }
  }],

  /* ===== 基础应答：任意输入都要给出有内容的回答，不许退回「能力清单」 ===== */

  ['基础应答：空 / 符号 / emoji / 英文 / 超长输入都有结构化答案', () => {
    const probes = [
      '', '   ', '!!!@@@###', '😀', 'Explain this idea in one line',
      '怎么带新人', '为什么接口超时', '你好', 'A 方案和 B 方案该选哪个', 'x'.repeat(900),
    ]
    for (const q of probes) {
      const a = buildGeneralAnswer(q)
      const body = a.text.join('\n')
      eq(a.intent.id, 'general', `「${q.slice(0, 10)}」意图应是 general`)
      eq(a.text.length, 3, `「${q.slice(0, 10)}」应是「理解 / 要点 / 前提」三段`)
      ok(body.length > 200, `「${q.slice(0, 10)}」回答太短，疑似套话`)
      ok(!body.includes('暂时没有对应的数据源'), '不该再出现旧兜底话术')
      ok(!body.includes('我能做什么'), '不该再退回能力清单')
      ok(body.includes('前提与边界'), '必须写明没有业务数据这个前提')
      ok(!body.includes('undefined') && !body.includes('null'), '回答里不该漏出未处理的空值')
      ok(!body.includes('**') && !body.includes('`'), '纯文本气泡里不该漏出 Markdown 标记')
      ok(a.tool?.name === 'analyze_input', '必须带上输入解析工具卡')
      eq(a.artifacts.length, 1, '必须产出一份 Markdown 提纲')
      eq(a.artifacts[0].kind, 'markdown', '提纲产物类型不对')
      eq(a.ui.kind, 'doc', 'A2UI 侧必须是完整图文界面')
      ok(a.ui.body.includes('###'), '界面正文必须是 Markdown 提纲')
      ok(a.ui.actions.some((x) => x.name === 'copy_text'), '界面要有可点的动作')
      ok(a.patch.length > 0 && a.patch.every((p) => p.op === 'add'), '状态补丁用 add 才不会因缺父路径被跳过')
    }
    /* 超长输入：限长生效且如实说明，不静默吞字 */
    eq(analyzeUtterance('x'.repeat(900)).chars, 400, '超长输入应限长到 400 字')
    ok(analyzeUtterance('x'.repeat(900)).truncated, '超长输入应标记为已截断')
    ok(buildGeneralAnswer('x'.repeat(900)).text.join('').includes('前 400 字'), '超长要在回答里说明')
    /* 贴题：主题词必须来自用户原话，不能是一句放之四海皆准的模板 */
    ok(buildGeneralAnswer('怎么带新人').text.join('').includes('带新人'), '回答里应出现用户说的主题')
    ok(buildGeneralAnswer('为什么接口超时').text.join('').includes('接口超时'), '不同问题要有不同主题')
    notEq(
      JSON.stringify(buildGeneralAnswer('怎么带新人')),
      JSON.stringify(buildGeneralAnswer('为什么接口超时')),
      '两句不同问题的回答不能一模一样',
    )
    deepEq(buildGeneralAnswer('怎么带新人'), buildGeneralAnswer('怎么带新人'), '同输入必须完全确定（可回放 / 可审计）')
  }],

  ['基础应答：双协议输出合法（帧表闭合 / 工具成对 / 补丁生效 / 界面零悬空）', () => {
    for (const q of ['怎么带新人', '12*8+5 等于多少', '', '😀']) {
      const turn = buildTurn(q, { threadId: 'thr_g', runId: 'run_g', surfaceId: 'chat_g' })
      const { frames } = turn
      eq(frames[0].event.type, 'RUN_STARTED', '首帧必须是 RUN_STARTED')
      eq(frames[frames.length - 1].event.type, 'RUN_FINISHED', '末帧必须是 RUN_FINISHED')
      let last = -1
      for (const f of frames) {
        ok(f.at >= last, '时间轴不能倒退')
        last = f.at
        ok(AGUI_EVENT_TYPES.includes(f.event.type), `未知事件类型 ${f.event.type}`)
      }
      const starts = frames.filter((f) => f.event.type === 'TOOL_CALL_START')
      const results = frames.filter((f) => f.event.type === 'TOOL_CALL_RESULT')
      eq(starts.length, results.length, '有 START 必须有 RESULT')
      const args = frames.filter((f) => f.event.type === 'TOOL_CALL_ARGS').map((f) => f.event.delta).join('')
      deepEq(JSON.parse(args), turn.answer.tool.args, '工具参数分片要能拼回原对象')
      const run = fold(frames.map((f) => f.event))
      eq(run.status, 'done', '折叠后应是完成态')
      eq(run.messages[0].content, turn.answer.text.join('\n\n'), '归约后的正文要完整')
      eq(run.shared.answered, true, '状态里应标记已回答')
      eq(run.shared.answerShape, turn.answer.general, 'STATE_DELTA 的 add 补丁必须真正生效')

      const store = foldA2ui(turn.messages.map((m) => m.msg))
      const surface = pickSurface(store)
      ok(Boolean(surface?.rendered), 'surface 应标记为可渲染')
      ok(Boolean(surface.components[surface.root]), '根组件不能缺')
      const ids = new Set(Object.keys(surface.components))
      for (const c of Object.values(surface.components)) {
        const refs = []
        const kids = c.props.children
        if (Array.isArray(kids)) refs.push(...kids)
        if (kids?.explicitList) refs.push(...kids.explicitList)
        if (kids?.template?.componentId) refs.push(kids.template.componentId)
        if (typeof kids?.componentId === 'string') refs.push(kids.componentId)
        if (typeof c.props.child === 'string') refs.push(c.props.child)
        for (const ref of refs) ok(ids.has(ref), `${c.id} 引用了不存在的组件 ${ref}`)
      }
    }
  }],

  ['基础应答：四则运算真算，除零 / 残缺算式明确回话', () => {
    const cases = [
      ['12*8+5 等于多少', 101], ['(20-3)/2', 8.5], ['0.1+0.2', 0.3],
      ['12-8', 4], ['2+3*4', 14], ['-3*(2+1)', -9],
    ]
    for (const [expr, want] of cases) {
      eq(analyzeUtterance(expr).calc.value, want, `${expr} 应算出 ${want}`)
      eq(analyzeUtterance(expr).shape, 'calc', `${expr} 应识别为计算类`)
    }
    eq(analyzeUtterance('1/0').calc.value, null, '除零不能给出数字')
    ok(analyzeUtterance('1/0').calc.error.includes('除零'), '除零要有明确原因')
    ok(buildGeneralAnswer('1/0').text.join('').includes('算不出结果'), '除零要正面回话')
    ok(buildGeneralAnswer('1+(').text.join('').includes('算不出结果'), '残缺括号要正面回话')
    eq(analyzeUtterance('2026 年 11 月').calc, null, '普通数字不应被当成算式')
    /* 安全：不执行用户输入，含代码的字符串也不会让解析器崩 */
    ok(Number.isFinite(buildGeneralAnswer('alert(1)+2').tool.args.chars), '含字母的输入也要能安全解析')
  }],

  ['路由优先级：案例 > 精准意图 > 基础应答，/general 强制跳过前两层', () => {
    eq(buildAnswer('上月各渠道营收怎么样').intent.id, 'revenue', '精准意图不能被基础应答抢走')
    eq(matchAguiCase('把上周杭州出差的报销单提交一下').id, 'case-expense', 'AG-UI 案例仍要命中')
    eq(matchA2uiCase('帮我填一张杭州出差的报销单').id, 'case-expense-form', 'A2UI 案例仍要命中')
    ok(isGeneralRequest('/general 上月各渠道营收怎么样'), '应识别强制前缀')
    eq(classifyIntent('/general 上月各渠道营收怎么样').id, 'general', '带前缀应跳过精准意图')
    eq(buildAnswer('/general 上月各渠道营收怎么样').intent.id, 'general', '带前缀应走基础应答')
    eq(buildAnswer('通用：渠道营收').intent.id, 'general', '中文前缀同样生效')
    eq(matchAguiCase('/general 把上周杭州出差的报销单提交一下'), null, '带前缀应跳过 AG-UI 案例')
    eq(matchA2uiCase('/general 帮我填一张杭州出差的报销单'), null, '带前缀应跳过 A2UI 案例')
  }],

  ['随便问 chips 不被案例 / 意图抢走，能力清单与实现对齐', () => {
    for (const ex of GENERAL_EXAMPLES) {
      eq(buildAnswer(ex).intent.id, 'general', `「${ex}」应走基础应答而不是别的分支`)
      eq(matchAguiCase(ex), null, `「${ex}」误命中 AG-UI 案例`)
      eq(matchA2uiCase(ex), null, `「${ex}」误命中 A2UI 案例`)
    }
    ok(GENERAL_EXAMPLES.length >= 5, '示例太少不足以证明「随便问」')
    ok(GENERAL_SKILLS.length >= 6, '基础能力清单应覆盖解析 / 计算 / 路由 / 框架 / 边界 / 双协议')
    ok(GENERAL_EXAMPLES.some((ex) => ex.startsWith('/general')), '示例里要有强制前缀的那一句')
  }],

  ['流程规则文档：收益边界章存在，且判据数字与代码一致', () => {
    /* 文档是宣讲的依据，判据一旦和代码脱节就会讲错 —— 这条守卫钉住关键数字。 */
    const doc = fs.readFileSync(path.join(ROOT, 'docs', 'A2UI-AGUI-PIPELINE.md'), 'utf8')
    ok(doc.includes('## 三、收益边界'), '文档应含「收益边界」章')
    ok(doc.includes('规则 B1') && doc.includes('规则 B2') && doc.includes('规则 B3'), '应含 B1-B3 规则')
    /* 章节号不得重复（插入新章后旧章号要顺延，重号会让读者找错地方） */
    const heads = [...doc.matchAll(/^## ([一二三四五六七八九十]+)、/gm)].map((m) => m[1])
    eq(new Set(heads).size, heads.length, `章节号重复：${heads.join(',')}`)
    eq(heads.length, 9, `应为 9 章，实际 ${heads.length}：${heads.join(',')}`)
    /* 判据数字：10 个案例 / 17 种原语 / 20 种登记，必须与代码实际一致 */
    const used = new Set()
    for (const c of A2UI_WORK_CASES) {
      for (const m of c.messages || []) {
        const comps = m.msg?.surfaceUpdate?.components || m.msg?.updateComponents?.components || []
        for (const comp of comps) {
          const raw = comp.component
          const type = typeof raw === 'string' ? raw : Object.keys(raw || {})[0]
          if (type) used.add(type)
        }
      }
    }
    ok(doc.includes(`10 个业务案例，只用了 ${used.size} 种原语`), `文档应写明「10 个业务案例，只用了 ${used.size} 种原语」`)
    ok(doc.includes(`| **第 1 层 · 原语实现** |`), '三层结构表应存在')
    ok(doc.includes(`${Object.keys(A2UI_CATALOG).length} 种`), `文档应写明原语登记数量 ${Object.keys(A2UI_CATALOG).length}`)
    /* 文档引用的源码行号必须真的存在，否则读者点过去找不到 */
    ok(doc.includes('A2uiSurface.jsx:128') || doc.includes('filterProps'), '文档应指向 filterProps 的位置')
    ok(fs.readFileSync(path.join(ROOT, 'src', 'features', 'agent-ui', 'frontend', 'views', 'A2uiSurface.jsx'), 'utf8')
      .includes('filterProps(node.type, node.props)'), 'A2uiSurface 应真的调用 filterProps')
  }],
]
