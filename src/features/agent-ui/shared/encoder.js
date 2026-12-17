/**
 * 【SH-01 · 契约层学习注意点：协议 stub 不含业务】
 * 现象：toAguiFrames / toA2uiMessages 只做「一份 answer → 两种协议字节」，
 *       不认识关键词、不查数据、不决定答案内容。
 * 为什么：前后端都要链接这一层；一旦掺入业务，浏览器就会被塞进服务端规则，
 *       而服务端也会被绑上前端的渲染假设。
 * 判断标准：shared/ 下除 bootstrap.js 外，任何文件都不许 import backend/ 或 frontend/。
 * 真项目等价物：protobuf / OpenAPI 生成的 SDK stub，由 schema 编译而来。
 * 关联守卫：agent-boundary.test.mjs「shared 只有 bootstrap 可以跨进程边界」。
 */

/**
 * shared/encoder.js · 协议契约层：answer → AG-UI 事件帧 / A2UI 界面消息
 * ===============================================================
 * 【为什么放在 shared 而不是前端或后端】
 * 真实产品里，把「一份语义答案」编码成线上字节的是**服务端**（它决定发什么事件、什么消息）；
 * 而前端 SDK 也需要同一份契约做两件事：
 *   ① 校验收到的事件/消息结构；
 *   ② 后端只吐 answer 不做协议时，在本地桥接（agentClient 的 +local-bridge）。
 * 所以这是**前后端都要链接的协议契约**，类似 protobuf 生成的 stub，不属于任何一侧的业务。
 *
 * 【本文件不含什么】
 * 没有关键词表、没有意图判断、没有业务数值、没有案例文案。
 * 输入是已经生成好的 answer，输出只是「按协议怎么讲这件事」。
 *
 * 真实部署时：后端用同一份逻辑产出 SSE / NDJSON；前端保留它只为兼容与校验。
 */
import { AGUI_PROTOCOL_VERSION, A2UI_PROTOCOL_VERSION, A2UI_CATALOG_ID } from './protocolVersions.js'

/* ── A2UI 1.0 的取值写法 ──────────────────────────────────────
   1.0 的 DynamicValue 是「裸字面量 / @path 绑定 / @call 调用」三选一：
     字面量：直接写值（1.0 去掉了 0.8 的 literalString 包装）
     绑定：  { '@path': '/order/status' }
   0.8 的 { literalString: 'x' } / { path: '/x' } 仍被前端归约器认（存量回放脚本），
   但**新生成的界面一律用 1.0 写法**。 */
const lit = (s) => s
/** 数据绑定（1.0 用 @ 前缀） */
const p = (path) => ({ '@path': path })
/** children 显式列表（1.0 ChildList 直接是数组） */
const kids = (...ids) => ids
/** template 重复（1.0：直接就是 { componentId, path }，没有 template 外层） */
const tpl = (componentId, path) => ({ componentId, path })
/** 按钮动作（1.0：agent 侧事件写作 action.event） */
const act = (name, context) => ({ event: { name, context } })

/**
 * 内部用量 → 官方 usage 数组（AG-UI 1.0 的线上形状）。
 *
 * 【为什么要有这一步】
 * 项目内部一直用 { prompt, completion } 这套中文口径存用量，那是**业务层**的表达；
 * 但线上字节必须说官方的话：官方 usage 是**数组**，一个 provider + model 一条，
 * 字段叫 inputTokens / outputTokens / totalTokens。
 * 协议边界就是干这件事的地方 —— 业务层保持自己的口径，出了边界一律官方形状。
 *
 * 【官方口径细节】
 *   · totalTokens = inputTokens + outputTokens
 *   · cachedInputTokens / cacheWriteInputTokens / reasoningTokens 是总数里的
 *     **组成部分**，不是加法项 —— 重复相加就是双算，所以这里只填不额外累加
 *   · 缺失的计数表示「provider 没上报」，**不能补 0**（官方：consumer MUST NOT
 *     read an absent count as zero）
 *
 * @param {object} usage 内部用量 { prompt, completion, ... }
 * @returns {Array<object>|null} 官方 usage 条目数组；没有用量时返回 null
 */
export function toAgUiUsageEntries(usage) {
  if (!usage || typeof usage !== 'object') return null
  const input = Number(usage.prompt)
  const output = Number(usage.completion)
  if (!Number.isFinite(input) && !Number.isFinite(output)) return null
  const inTok = Number.isFinite(input) ? input : 0
  const outTok = Number.isFinite(output) ? output : 0
  const entry = {
    provider: typeof usage.provider === 'string' ? usage.provider : 'local',
    model: typeof usage.model === 'string' ? usage.model : 'demo-agent',
    inputTokens: inTok,
    outputTokens: outTok,
    totalTokens: inTok + outTok,
  }
  /* 只有真有数据才带上 —— 官方禁止用 0 冒充「provider 报了 0」 */
  if (Number.isFinite(usage.cachedInputTokens)) entry.cachedInputTokens = usage.cachedInputTokens
  if (Number.isFinite(usage.cacheWriteInputTokens)) entry.cacheWriteInputTokens = usage.cacheWriteInputTokens
  if (Number.isFinite(usage.reasoningTokens)) entry.reasoningTokens = usage.reasoningTokens
  return [entry]
}

/** 把长文本切成适合逐块下发的小片（模拟 LLM 的 token 流） */
function chunkText(text, size = 14) {
  const s = String(text || '')
  const out = []
  for (let i = 0; i < s.length; i += size) out.push(s.slice(i, i + size))
  return out
}

/**
 * 答案 → AG-UI 事件帧表（相对时间轴，页面按 at 差值调度）。
 *
 * 顺序刻意做成「真实后端的样子」：
 *   RUN_STARTED → STEP×N（工具夹在最后一个 step 里）→ STATE_SNAPSHOT
 *   → TEXT_MESSAGE_START/CONTENT…/END → CUSTOM artifact.render × N
 *   → STATE_DELTA → RUN_FINISHED
 * 注意：文本块与产物是**串行**下发的，所以界面会先出现文字、再出现图表；
 * 真机上两者可以并行（不同 messageId / 不同 run 分支），归约器都支持。
 *
 * @param {object} answer buildAnswer 的产物
 * @param {object} [options] { threadId, runId }
 * @returns {Array<{at: number, event: object}>} 帧表
 */
export function toAguiFrames(answer, options = {}) {
  const a = answer && typeof answer === 'object' ? answer : {}
  const threadId = options.threadId || 'thr_unknown'
  const runId = options.runId || `run_${a.intent?.id || 'chat'}`
  const frames = []
  const push = (at, event) => frames.push({ at, event })
  let t = 0

  /* AG-UI 1.0：生产者必须声明自己说的协议版本。
     它是「生产者自己的版本」，不是回显对端的 —— 双方各声明一次，合起来才是协商。 */
  push(t, { type: 'RUN_STARTED', threadId, runId, protocolVersion: AGUI_PROTOCOL_VERSION })

  const steps = Array.isArray(a.steps) && a.steps.length > 0 ? a.steps : ['理解问题']
  const tool = a.tool
  for (let i = 0; i < steps.length; i += 1) {
    t += 80
    push(t, { type: 'STEP_STARTED', stepName: steps[i] })
    /* 工具调用挂在最后一个步骤里：读起来就是「想清楚 → 取数 → 收尾」 */
    if (i === steps.length - 1 && tool) {
      const toolCallId = `call_${runId}_1`
      const argsText = JSON.stringify(tool.args || {})
      t += 60
      push(t, { type: 'TOOL_CALL_START', toolCallId, toolCallName: tool.name })
      t += 70
      push(t, { type: 'TOOL_CALL_ARGS', toolCallId, delta: argsText.slice(0, Math.ceil(argsText.length / 2)) })
      t += 90
      push(t, { type: 'TOOL_CALL_ARGS', toolCallId, delta: argsText.slice(Math.ceil(argsText.length / 2)) })
      t += 60
      push(t, { type: 'TOOL_CALL_END', toolCallId })
      t += 90
      push(t, { type: 'TOOL_CALL_RESULT', toolCallId, content: tool.result })
    }
    t += 90
    push(t, { type: 'STEP_FINISHED', stepName: steps[i] })
  }

  t += 50
  push(t, { type: 'STATE_SNAPSHOT', snapshot: a.state || {} })

  const messageId = `msg_${runId}_1`
  t += 40
  push(t, { type: 'TEXT_MESSAGE_START', messageId, role: 'assistant' })
  const paragraphs = Array.isArray(a.text) ? a.text : [String(a.text || '')]
  paragraphs.forEach((para, idx) => {
    if (idx > 0) {
      t += 70
      push(t, { type: 'TEXT_MESSAGE_CONTENT', messageId, delta: '\n\n' })
    }
    for (const chunk of chunkText(para)) {
      t += 45 + (chunk.length % 4) * 8
      push(t, { type: 'TEXT_MESSAGE_CONTENT', messageId, delta: chunk })
    }
  })
  t += 70
  push(t, { type: 'TEXT_MESSAGE_END', messageId })

  for (const art of Array.isArray(a.artifacts) ? a.artifacts : []) {
    t += 140
    push(t, { type: 'CUSTOM', name: 'artifact.render', value: { ...art } })
  }

  if (Array.isArray(a.patch) && a.patch.length > 0) {
    t += 90
    push(t, { type: 'STATE_DELTA', delta: a.patch })
  }

  t += 70
  /* AG-UI 1.0：outcome 说明「这一轮为什么结束」。
     缺省即成功（官方：an absent outcome means success），但显式写出来更清楚 ——
     对接方一眼就知道这是 1.0 口径的收尾帧，不用猜有没有发新版字段。
     usage 走官方数组形状；没有用量就整个字段不发（官方：缺省即「没有」，不是 0）。 */
  const finish = { type: 'RUN_FINISHED', threadId, runId, outcome: { type: 'success' } }
  const usageEntries = toAgUiUsageEntries(a.usage)
  if (usageEntries) finish.usage = usageEntries
  push(t, finish)
  return frames
}

/**
 * 答案 → A2UI 消息脚本（可直接逐条喂给 applyA2uiMessage）。
 * @param {object} answer buildAnswer 的产物
 * @param {object} [options] { surfaceId }
 * @returns {Array<{note: string, msg: object}>} 消息脚本
 */
export function toA2uiMessages(answer, options = {}) {
  const a = answer && typeof answer === 'object' ? answer : {}
  const ui = a.ui || { kind: 'doc' }
  /* surfaceId 由调用方给（正常路径 = 服务端分配的）；实在没给才退到「未知」占位。
     这里不用 intent 拼一个名字 —— 拼出来的 id 看着像真身份，其实服务端并不认 */
  const surfaceId = options.surfaceId || 'surface_unknown'
  if (ui.kind === 'form') return formMessages(ui, surfaceId)
  if (ui.kind === 'metric') return metricMessages(ui, surfaceId)
  /* 路由清单走专用界面：落回 docMessages 会变成「海报 + 确认执行」，
     用户点确认只拿到一条回执，整份可点路由就没了（与 back-AI 同口径）。 */
  if (ui.kind === 'list' && Array.isArray(ui.modules)) return routeMessages(ui, surfaceId)
  return docMessages(ui, surfaceId)
}

/**
 * 路由清单型界面：模块 List 套功能项 List，每项一个 navigate 按钮。
 * 与后端 agui_encoder.route_messages 同构；组件只写一次，路由全由 dataModel 展开。
 *
 * 【A2UI 1.0 写法】
 *   · 组件定义：{ id, component: '类型名', ...props }（props 平铺，不再套 component[类型]）
 *   · 绑定：{ '@path': '/x' }
 *   · children：数组 或 { componentId, path }（template 不再有外层包装）
 *   · 动作：{ event: { name, context } }（context 是对象）
 */
function routeMessages(ui, surfaceId) {
  const modules = ui.modules || []
  const components = [
    { id: 'root', component: 'Column', children: kids('headRow', 'summaryMd', 'moduleList'), gap: 10 },
    { id: 'headRow', component: 'Row', children: kids('title', 'countTag'), gap: 8, justify: 'between', align: 'center' },
    { id: 'title', component: 'Text', text: p('/project/title'), usageHint: 'h2' },
    { id: 'countTag', component: 'Tag', text: p('/project/count'), tone: 'info' },
    { id: 'summaryMd', component: 'Markdown', text: p('/project/summary'), maxHeight: 90 },
    { id: 'moduleList', component: 'List', children: tpl('moduleCard', '/project/modules'), gap: 10 },
    { id: 'moduleCard', component: 'Card', title: p('name'), child: 'routeList' },
    { id: 'routeList', component: 'List', children: tpl('routeRow', 'items'), gap: 6 },
    { id: 'routeRow', component: 'Row', children: kids('routeBtn', 'routeDesc'), gap: 8, align: 'center', justify: 'between' },
    {
      id: 'routeBtn',
      component: 'Button',
      label: p('label'),
      variant: 'text',
      action: act('navigate', { path: p('path'), label: p('label') }),
    },
    { id: 'routeDesc', component: 'Text', text: p('desc'), usageHint: 'caption' },
  ]
  const value = {
    project: {
      title: ui.title || '',
      count: ui.count || '',
      summary: ui.body || ui.summary || '',
      modules: modules.map((module) => ({
        name: module.name || '',
        items: (module.items || []).map((item) => ({
          label: item.label || '',
          path: item.path || '',
          desc: item.desc || '',
        })),
      })),
    },
  }
  return [
    {
      note: '建 surface：路由清单是文档目录，组件顺序就是阅读顺序',
      msg: {
        version: A2UI_PROTOCOL_VERSION,
        createSurface: { surfaceId, root: 'root', catalogId: A2UI_CATALOG_ID },
      },
    },
    {
      note: '骨架：模块 List 里嵌功能项 List，两层 template 共用一份路由真源',
      msg: { version: A2UI_PROTOCOL_VERSION, updateComponents: { surfaceId, components } },
    },
    {
      note: '写数据：模块与路由一次下发，按钮 context 带 path 供前端跳转',
      msg: { version: A2UI_PROTOCOL_VERSION, updateDataModel: { surfaceId, path: '/', value } },
    },
  ]
}

/** 数据型界面：标题 + 结论文案 + 图表/表格可切换 + 结论行 */
function metricMessages(ui, surfaceId) {
  return [
    {
      note: '建 surface：一次问答对应一个 surface，换问题换 surfaceId，互不干扰',
      msg: {
        version: A2UI_PROTOCOL_VERSION,
        createSurface: { surfaceId, root: 'root', catalogId: A2UI_CATALOG_ID },
      },
    },
    {
      note: '第一批骨架：标题 / 标签 / 结论卡 / 图表位。此时数据还没到，空态由组件自己兜底',
      msg: {
        version: A2UI_PROTOCOL_VERSION,
        updateComponents: {
          surfaceId,
          components: [
            { id: 'root', component: 'Column', children: kids('headRow', 'divider', 'summaryCard', 'viewCard', 'conclRow'), gap: 10 },
            { id: 'headRow', component: 'Row', children: kids('title', 'rangeTag'), gap: 8, justify: 'between', align: 'center' },
            { id: 'title', component: 'Text', text: lit(ui.title), usageHint: 'h2' },
            { id: 'rangeTag', component: 'Tag', text: p('/meta/range'), tone: 'info' },
            { id: 'divider', component: 'Divider' },
            { id: 'summaryCard', component: 'Card', child: 'summaryCol' },
            { id: 'summaryCol', component: 'Column', children: kids('summaryTitle', 'summaryMd'), gap: 4 },
            { id: 'summaryTitle', component: 'Text', text: lit('一句话结论'), usageHint: 'h3' },
            { id: 'summaryMd', component: 'Markdown', text: p('/report/summary') },
            { id: 'viewCard', component: 'Card', child: 'view' },
            {
              id: 'view',
              component: 'DataView',
              views: ['chart', 'table'],
              chartType: ui.chartType || 'bar',
              title: p('/report/viewTitle'),
              categories: p('/report/categories'),
              series: p('/report/series'),
              unit: lit(ui.unit || ''),
              height: 236,
              filename: lit(ui.filename || '问答数据.csv'),
            },
            { id: 'conclRow', component: 'Row', children: kids('conclTag', 'conclText'), gap: 8, align: 'center' },
            { id: 'conclTag', component: 'Tag', text: lit('关注'), tone: 'warning' },
            { id: 'conclText', component: 'Text', text: p('/report/conclusion') },
          ],
        },
      },
    },
    {
      note: '灌数据：categories + series 就是图与表的全部输入，视图切换在客户端完成',
      msg: {
        version: A2UI_PROTOCOL_VERSION,
        updateDataModel: {
          surfaceId,
          path: '/',
          value: {
            meta: { range: ui.range || '' },
            report: {
              summary: ui.summary || '',
              viewTitle: ui.viewTitle || '',
              categories: (ui.categories || []).slice(),
              series: (ui.series || []).map((s) => ({ name: s.name, data: (s.data || []).slice() })),
              conclusion: ui.conclusion || '',
              footnote: ui.footnote || '',
            },
          },
        },
      },
    },
    {
      note: '增量补脚注：只下发新组件 + 重挂 root.children，已渲染的图表不会被重建',
      msg: {
        version: A2UI_PROTOCOL_VERSION,
        updateComponents: {
          surfaceId,
          components: [
            { id: 'footnote', component: 'Markdown', text: p('/report/footnote'), maxHeight: 140 },
            { id: 'root', component: 'Column', children: kids('headRow', 'divider', 'summaryCard', 'viewCard', 'conclRow', 'footnote'), gap: 10 },
          ],
        },
      },
    },
  ]
}

/** 表单型界面：Agent 生成可编辑表单，提交只回传动作名 + 上下文。
 *  表单里的商品名、选项、默认值全部由后端 answer.ui 下发 —— 协议层只摆控件。 */
function formMessages(ui, surfaceId) {
  const labels = ui.labels || {}
  const defaults = ui.formDefaults || {}
  const options = Array.isArray(ui.sizeOptions) ? ui.sizeOptions : []
  const text = (value) => (typeof value === 'string' ? value : '')
  return [
    {
      note: '建 surface：表单场景下「能改」比「好看」重要，先把可编辑控件挂出来',
      msg: {
        version: A2UI_PROTOCOL_VERSION,
        createSurface: { surfaceId, root: 'root', catalogId: A2UI_CATALOG_ID },
      },
    },
    {
      note: '第一批：标题 + 卡片容器 + 商品行（图片 / 名称 / 说明都是绑定，数据到了才出现）',
      msg: {
        version: A2UI_PROTOCOL_VERSION,
        updateComponents: {
          surfaceId,
          components: [
            { id: 'root', component: 'Column', children: kids('title', 'sub', 'divider', 'card'), gap: 8 },
            { id: 'title', component: 'Text', text: lit(ui.title), usageHint: 'h2' },
            { id: 'sub', component: 'Text', text: lit(ui.sub), usageHint: 'caption' },
            { id: 'divider', component: 'Divider' },
            { id: 'card', component: 'Card', child: 'form' },
            { id: 'form', component: 'Column', children: kids('itemRow', 'divider2', 'nameField', 'sizeChoice', 'sweetSlider', 'noteField', 'actions'), gap: 12 },
            { id: 'itemRow', component: 'Row', children: kids('itemInfo'), gap: 12, align: 'center' },
            { id: 'itemInfo', component: 'Column', children: kids('itemName', 'itemDesc'), gap: 4 },
            { id: 'itemName', component: 'Text', text: p('/order/item'), usageHint: 'h3' },
            { id: 'itemDesc', component: 'Text', text: p('/order/desc'), usageHint: 'caption' },
            { id: 'divider2', component: 'Divider' },
          ],
        },
      },
    },
    {
      note: '第二批：控件全部用 { @path } 绑定 —— 组件不存值，值在 dataModel 里',
      msg: {
        version: A2UI_PROTOCOL_VERSION,
        updateComponents: {
          surfaceId,
          components: [
            { id: 'nameField', component: 'TextField', label: text(labels.name), value: p('/form/name'), placeholder: text(labels.namePlaceholder) },
            {
              id: 'sizeChoice',
              component: 'MultipleChoice',
              label: text(labels.size),
              selections: p('/form/size'),
              options: options.map((o) => ({ label: text(o.label), value: text(o.value) })),
            },
            { id: 'sweetSlider', component: 'Slider', label: text(labels.sweetness), value: p('/form/sweetness'), minValue: 0, maxValue: 100, steps: 25 },
            { id: 'noteField', component: 'TextField', label: text(labels.note), value: p('/form/note'), variant: 'longText', placeholder: text(ui.note) },
            { id: 'actions', component: 'Row', children: kids('submitBtn', 'priceText'), gap: 12, justify: 'between', align: 'center' },
            {
              id: 'submitBtn',
              component: 'Button',
              label: text(labels.submit),
              variant: 'primary',
              action: act('submit_order', {
                size: p('/form/size'),
                sweetness: p('/form/sweetness'),
                note: p('/form/note'),
              }),
            },
            { id: 'priceText', component: 'Text', text: p('/order/priceText'), usageHint: 'caption' },
          ],
        },
      },
    },
    {
      note: '写数据模型：默认值来自用户的偏好，不是写死在组件里的',
      msg: {
        version: A2UI_PROTOCOL_VERSION,
        updateDataModel: {
          surfaceId,
          path: '/',
          value: {
            order: {
              item: typeof ui.itemText === 'string' ? ui.itemText : '',
              desc: typeof ui.desc === 'string' ? ui.desc : '',
              priceText: typeof ui.priceText === 'string' ? ui.priceText : '',
            },
            form: {
              name: typeof defaults.name === 'string' ? defaults.name : '',
              size: typeof defaults.size === 'string' ? defaults.size : '',
              sweetness: Number.isFinite(defaults.sweetness) ? defaults.sweetness : 0,
              note: typeof defaults.note === 'string' ? defaults.note : '',
            },
          },
        },
      },
    },
  ]
}

/** 图文型界面：封面（可选）+ 长文案 + 模板重复的标签 + 动作区 */
function docMessages(ui, surfaceId) {
  const hasCover = Boolean(ui.cover)
  /* 封面可选：有封面时把它插在阅读顺序最前面（顺序即叙事顺序） */
  const headIds = hasCover
    ? ['cover', 'title', 'metaRow', 'body', 'tagList', 'actions']
    : ['title', 'metaRow', 'body', 'tagList', 'actions']
  const tags = Array.isArray(ui.tags) ? ui.tags : []
  const actions = Array.isArray(ui.actions) ? ui.actions : []
  const actionIds = actions.map((_, i) => `act${i}`)

  return [
    {
      note: '建 surface：图文型界面的顺序就是阅读顺序，别让组件顺序和叙事打架',
      msg: {
        version: A2UI_PROTOCOL_VERSION,
        createSurface: { surfaceId, root: 'root', catalogId: A2UI_CATALOG_ID },
      },
    },
    {
      note: '第一批骨架：图片 / 标题 / 正文 / 标签 / 动作，文案全部走绑定',
      msg: {
        version: A2UI_PROTOCOL_VERSION,
        updateComponents: {
          surfaceId,
          components: [
            { id: 'root', component: 'Column', children: kids(...headIds), gap: 10 },
            ...(hasCover
              ? [{ id: 'cover', component: 'Image', url: p('/poster/cover'), altText: p('/poster/alt'), fit: 'cover', usageHint: 'cover' }]
              : []),
            { id: 'title', component: 'Text', text: p('/poster/title'), usageHint: 'h2' },
            { id: 'metaRow', component: 'Row', children: kids('kindTag', 'readText'), gap: 6, align: 'center' },
            { id: 'kindTag', component: 'Tag', text: lit(ui.tagLabel || 'Agent 生成'), tone: 'info' },
            { id: 'readText', component: 'Text', text: p('/poster/sub'), usageHint: 'caption' },
            { id: 'body', component: 'Markdown', text: p('/poster/body'), maxHeight: 360 },
            { id: 'tagList', component: 'Row', children: tpl('tagItem', '/poster/tags'), gap: 6, align: 'center' },
            { id: 'tagItem', component: 'Tag', text: p('text'), tone: p('tone') },
            { id: 'actions', component: 'Row', children: actionIds, gap: 8, justify: 'end' },
            /* ⚠️ 形参别叫 act —— 它会遮蔽同名的动作 helper */
            ...actions.map((action, i) => ({
              id: `act${i}`,
              component: 'Button',
              label: lit(action.label),
              ...(action.variant ? { variant: action.variant } : {}),
              action: act(action.name, { text: p('/poster/body') }),
            })),
          ],
        },
      },
    },
    {
      note: '写数据：正文是 Markdown，标签是对象数组 —— 数量由数据决定，组件只写一次',
      msg: {
        version: A2UI_PROTOCOL_VERSION,
        updateDataModel: {
          surfaceId,
          path: '/',
          value: {
            poster: {
              ...(hasCover ? { cover: ui.cover, alt: ui.title || '' } : {}),
              title: ui.title || '',
              sub: ui.sub || '',
              body: ui.body || '',
              tags: tags.map((tg) => ({ text: tg.text || '', tone: tg.tone || 'default' })),
            },
          },
        },
      },
    },
  ]
}


/**
 * 帧表 → 事件流 JSONL 文本（协议序列化工具，前后端都要用）。
 * 页面「复制事件」按钮、后端导出脚本、单测断言共用这一份，避免各写一遍。
 * @param {Array<{event: object}>} frames 帧表
 * @returns {string} 每行一个事件 JSON
 */
export function framesToJsonl(frames = []) {
  return frames.map((f) => JSON.stringify(f.event)).join('\n')
}
