/**
 * backend/agent/closure.js · 通用交互闭环引擎
 * ===============================================================
 * 这套引擎回答一个问题：**任何一次界面交互，怎么保证「点了必有回响」。**
 *
 * 原来的闭环是「个案式」的：每个案例手写 replies / resume / reject。
 * 命中案例就有反馈，没命中（意图层下单表单、基础应答、没配回复的案例按钮）
 * 就只剩一句「演示环境不真正提交」—— 表单填了、按钮点了，什么也没发生。
 *
 * 这里把闭环改成「有规律」的：
 *   ① 有限动作类别 —— 任何动作名先归一化到 submit / save / cancel /
 *      revise / detail / copy / ack 之一（规则只在后端，前端不认识这些词）；
 *   ② 确定的状态转移 —— 每类动作对应一个阶段（已受理 / 草稿已保存 /
 *      已取消 / 已换一版 …），不是每例各写一段；
 *   ③ 回执数据来自「用户填的 context + 首轮回合上下文」，不在前端写第二份
 *      业务数字或文案（点单的杯型来自用户表单，商品/价格来自首轮 answer.ui）；
 *   ④ 两种协议共用一套分类：A2UI 回增量消息（回执卡 + dataModel），
 *      AG-UI 回增量事件帧（RUN_STARTED → TEXT → RUN_FINISHED）。
 *
 * 与案例预录的关系：**预录优先、通用兜底**。resumeAgent 先看案例有没有配
 * replies / resume，配了照旧用；没配才调这里。所以既有 24 个案例零回归，
 * 而意图层 / 基础应答 / 任意新按钮第一次拥有了闭环。
 *
 * 真项目等价物：一套根据 action intent + 表单 payload + 会话状态生成回执的
 * 编排服务（LLM tool-call 后的 result renderer）。
 */
/** 数据绑定：{ path } 是 A2UI 契约里的写法，这里直接用字面量，避免依赖 shared 的内部私有助手 */
const p = (path) => ({ path })

/** 动作类别 → 默认按钮文案（后端资产；前端只渲染下发的 label） */
const DEFAULT_LABELS = Object.freeze({
  submit: '确认执行',
  save: '暂存草稿',
  cancel: '取消本次',
  revise: '换一版',
  detail: '查看详情',
  copy: '复制',
  ack: '收到',
})

/** 动作类别 → 阶段文案 / 视觉色调（流程语言，不是业务数据） */
const KIND_STAGE = Object.freeze({
  submit: '已受理',
  save: '草稿已保存',
  cancel: '已取消',
  revise: '已换一版',
  detail: '详情已展开',
  copy: '已复制',
  ack: '已收到',
})
const KIND_TONE = Object.freeze({
  submit: 'success',
  save: 'processing',
  cancel: 'warning',
  revise: 'info',
  detail: 'info',
  copy: 'info',
  ack: 'info',
})

/*
 * 归类规则：动作名（可能带大小写 / 下划线 / 中英混排）→ 有限类别。
 * 顺序有意义 —— 先匹配具体词，再匹配通用词。
 */
const RULES = Object.freeze([
  ['save', /(^|_)(save|draft)(_|$)|存草稿|暂存|保存草稿/i],
  ['cancel', /(^|_)(cancel|reject|discard|abandon)(_|$)|取消|驳回|放弃|不做了/i],
  ['revise', /(^|_)(regenerate|retry|revise|change|edit|redo)(_|$)|换一[版个]|重新|修改|重试/i],
  ['detail', /(^|_)(more_detail|detail|expand|view|explain)(_|$)|查看详情|看完整|展开|详情/i],
  ['copy', /(^|_)(copy|copy_text)(_|$)|复制/i],
  ['submit', /(^|_)(submit|confirm|approve|place_order|pay|send|publish|order)(_|$)|下单|提交|确认|批准|发送|发布/i],
])

/** 表单字段名 → 可读标签（仅用于回执里回显用户输入，通用字典） */
const FIELD_LABELS = Object.freeze({
  size: '杯型', sweetness: '甜度', note: '备注', name: '取餐人',
  amount: '金额', category: '类别', date: '日期', reason: '事由',
  item: '商品', cup: '取餐方式', price: '金额', etaMinutes: '取餐时长',
  reqId: '申请单号', amountYuan: '金额',
})

/**
 * 动作名 → 类别。未识别的动作归一到 ack —— 保证「任何动作都有回响」。
 * @param {string} action 动作名
 * @returns {string} 类别（submit/save/cancel/revise/detail/copy/ack）
 */
export function classifyAction(action) {
  const name = String(action || '').trim()
  if (!name) return 'ack'
  for (const [kind, re] of RULES) if (re.test(name)) return kind
  return 'ack'
}

/**
 * 从消息脚本里取首轮 root 组件（用于续跑时「原样重挂 + 追加回执卡」）。
 * 只读数据结构，不 import 前端归约器（backend 不许 import frontend）。
 * @param {Array} messages 首轮消息脚本
 * @returns {object|null} root 组件（component 对象）
 */
export function findRootComponent(messages) {
  for (const item of messages || []) {
    const su = item?.msg?.surfaceUpdate || item?.surfaceUpdate
    for (const c of su?.components || []) {
      if (c.id === 'root' && c.component) return c.component
    }
  }
  return null
}

/**
 * 生成一份回执文案（后端资产，全部由上下文变量拼装）。
 * @param {string} kind 动作类别
 * @param {object} context 用户回传的表单上下文
 * @param {object} turnCtx 首轮回合上下文
 * @returns {{kind: string, stage: string, tone: string, summary: string, actionLabel: string}}
 */
export function closureCopy(kind = 'ack', context = {}, turnCtx = {}) {
  const k = KIND_STAGE[kind] ? kind : 'ack'
  const ui = turnCtx.answer?.ui || {}
  const intentZh = turnCtx.answer?.intent?.zh || ''
  const pairs = Object.entries(context || {}).filter(([, v]) => v !== '' && v != null && v !== false)
  const ctxText = pairs.map(([key, v]) => `${FIELD_LABELS[key] || key} ${String(v)}`).join(' · ')
  const item = ui.itemText ? `${ui.itemText}，` : ''
  const price = ui.priceText ? `${ui.priceText}，` : ''
  let summary
  if (k === 'submit') {
    summary = `已按你的选择提交${intentZh ? `「${intentZh}」` : ''}：${ctxText || '默认选项'}。${item}${price}后续进度会在这里更新。`
  } else if (k === 'save') {
    summary = `草稿已保存：${ctxText || '当前选项'}。下次可接着修改。`
  } else if (k === 'cancel') {
    summary = `已取消本次${intentZh || '操作'}，未产生任何提交记录。`
  } else if (k === 'revise') {
    summary = `已重新生成一版${intentZh ? `「${intentZh}」` : ''}方案：${item}${ctxText || '请继续补充要求'}。`
  } else if (k === 'detail') {
    /* detail：把完整的原语数据展示出来，而不是一句兜底话术。
       优先用用户刚填的 context（最新值），再补全首轮下发的原语字段（item/desc/priceText…）。 */
    const allFields = []
    for (const [key, value] of pairs) {
      if (key === 'stage' || key === 'tone' || key === 'action') continue
      allFields.push(`${FIELD_LABELS[key] || key}：${String(value)}`)
    }
    const uiFields = { item: ui.itemText, desc: ui.desc, priceText: ui.priceText }
    for (const [key, value] of Object.entries(uiFields)) {
      if (value && !allFields.some((f) => f.startsWith(`${FIELD_LABELS[key] || key}：`))) {
        allFields.push(`${FIELD_LABELS[key] || key}：${String(value)}`)
      }
    }
    summary = `本次${intentZh || '操作'}的详情：${allFields.length ? allFields.join('，') + '。' : '暂无详细数据。'}`
  } else if (k === 'copy') {
    summary = `已复制本次${intentZh || '内容'}，可直接粘贴使用。`
  } else {
    summary = `${KIND_STAGE[k]}你的操作${ctxText ? `（${ctxText}）` : ''}。`
  }
  return { kind: k, stage: KIND_STAGE[k], tone: KIND_TONE[k], summary, actionLabel: DEFAULT_LABELS[k] }
}

/**
 * 生成一轮结束后可点的「后续动作」候选（后端下发，前端只渲染 label）。
 *
 * 【为什么按场景分化（11/26 修正）】
 * 以前五种动作对所有层一致，代价是**假闭环**：
 * 问一句「今天天气怎么样」，页面照样给「确认执行 / 暂存草稿 / 取消本次」——
 * 可这句话根本不需要执行任何东西。动作与场景不匹配，用户点了也只会得到
 * 一句编出来的「已受理」。
 *
 * 真实产品的动作必须**贴切且真的能闭环**，所以按层分：
 *   · 案例层 —— 有预录剧本（resume/reject），给全套执行类动作；
 *   · 意图层 —— 查数 / 看板这类，给「查看类」动作（看明细 / 换一版 / 导出）；
 *   · 通用问答 —— 没有可执行的下一步，**不给动作**（空数组）。
 *     宁可没有，也不要给一个点下去只会装死的按钮。
 *
 * @param {object} answer 首轮语义答案
 * @param {object} [options] { layer } 命中层（'case' | 'intent' | 'general'）
 * @returns {Array<{name: string, label: string}>} 动作候选
 */
export function buildFollowups(answer = {}, options = {}) {
  const layer = options.layer || answer?.layer || 'general'
  const submit = answer?.ui?.labels?.submit

  /* 案例层：有预录剧本，执行类动作全都成立 */
  if (layer === 'case') {
    return [
      { name: 'submit', label: submit || DEFAULT_LABELS.submit },
      { name: 'save', label: DEFAULT_LABELS.save },
      { name: 'revise', label: DEFAULT_LABELS.revise },
      { name: 'detail', label: DEFAULT_LABELS.detail },
      { name: 'cancel', label: DEFAULT_LABELS.cancel },
    ]
  }

  /* 意图层：查数 / 看板这类，只给「看 / 换」的查看类动作，不给「执行」 */
  if (layer === 'intent') {
    return [
      { name: 'detail', label: DEFAULT_LABELS.detail },
      { name: 'revise', label: DEFAULT_LABELS.revise },
      { name: 'copy', label: DEFAULT_LABELS.copy },
    ]
  }

  /* 通用问答：没有可执行的下一步 —— 不给动作 */
  return []
}

/**
 * 通用闭环 → A2UI 增量消息。
 * 一条 dataModelUpdate 写回执数据；首次追加一条 surfaceUpdate 挂回执卡。
 * 重挂 root 时用首轮记录的 root 组件「原样复制 + 换 children」，不破坏样式。
 * @param {object} options { kind, context, turnCtx, surfaceId }
 * @returns {Array<{note: string, msg: object}>} 增量消息
 */
export function buildClosureA2ui({ kind = 'ack', context = {}, turnCtx = {}, surfaceId } = {}) {
  const sid = surfaceId || turnCtx.surfaceId || 'surface_unknown'
  const copy = closureCopy(kind, context, turnCtx)
  const echo = Object.entries(context || {}).filter(([, v]) => v !== '' && v != null)
    .map(([key, v]) => ({ key, valueString: String(v) }))

  /* detail 动作：返回「原语数据视图」，只含当前表单的原语字段（item/desc/priceText/size/sweetness/note…），
     不包含 stage/summary/action 等回执封装字段。前端渲染时直接当原始表单数据展示，不做回执卡。 */
  if (kind === 'detail') {
    const rawFields = echo.length ? echo : Object.entries(turnCtx.context || {}).filter(([, v]) => v !== '' && v != null)
      .map(([key, v]) => ({ key, valueString: String(v) }))
    const ui = turnCtx.answer?.ui || {}
    const fromUi = []
    for (const [key] of [['item'], ['desc'], ['priceText'], ['size'], ['sweetness'], ['note']]) {
      if (ui[key] && !rawFields.some((f) => f.key === key)) fromUi.push({ key, valueString: String(ui[key]) })
    }
    const contents = [...rawFields, ...fromUi].map((f) => ({ key: f.key, valueString: f.valueString }))
    return [{
      note: '原语数据视图：返回当前表单的原始字段，供前端直接展示',
      msg: { dataModelUpdate: { surfaceId: sid, contents: [{ key: 'order', valueMap: contents }] } },
    }]
  }

  const values = [
    { key: 'stage', valueString: copy.stage },
    { key: 'tone', valueString: copy.tone },
    { key: 'summary', valueString: copy.summary },
    { key: 'action', valueString: copy.actionLabel },
  ]
  const data = { key: 'flow', valueMap: values }
  const messages = [{
    note: '闭环回执：写入本次动作阶段、摘要与用户填写的值',
    msg: { dataModelUpdate: { surfaceId: sid, contents: [data, ...(echo.length ? [{ key: 'flowInput', valueMap: echo }] : [])] } },
  }]

  const root = turnCtx.rootComponent || findRootComponent(turnCtx.messages) || null
  if (!root) return messages
  const raw = root.Column?.children
  const children = Array.isArray(raw) ? raw.slice() : Array.isArray(raw?.explicitList) ? raw.explicitList.slice() : []
  if (children.includes('flowCard')) return messages
  const nextChildren = [...children, 'flowCard']
  const updatedRoot = { ...root, Column: { ...(root.Column || {}), children: { explicitList: nextChildren } } }
  messages.push({
    note: '追加回执卡并重挂 root.children（不重建已有界面）',
    msg: {
      surfaceUpdate: {
        surfaceId: sid,
        components: [
          { id: 'flowCard', component: { Card: { child: 'flowCol' } } },
          { id: 'flowCol', component: { Column: { children: { explicitList: ['flowTag', 'flowMd'] }, gap: 6 } } },
          { id: 'flowTag', component: { Tag: { text: p('/flow/stage'), tone: p('/flow/tone') } } },
          { id: 'flowMd', component: { Markdown: { text: p('/flow/summary'), maxHeight: 160 } } },
          { id: 'root', component: updatedRoot },
        ],
      },
    },
  })
  return messages
}

/**
 * 通用闭环 → AG-UI 增量帧（带相对时间，前端按 offset 接在尾部继续播放）。
 * @param {object} options { kind, context, turnCtx, threadId, runId, offset }
 * @returns {Array<{at: number, event: object}>} 增量帧
 */
export function buildClosureAgui({ kind = 'ack', context = {}, turnCtx = {}, threadId, runId, offset = 0 } = {}) {
  const copy = closureCopy(kind, context, turnCtx)
  const frames = []
  /* 续跑首帧从主帧表末尾 +40ms 起，避免与主帧表最后一帧落在同一时刻 */
  const at = (Number(offset) || 0) + 40
  const rid = runId || 'run_closure'
  const push = (delta, event) => frames.push({ at: at + delta, event })
  push(0, { type: 'RUN_STARTED', threadId, runId: rid })
  push(40, { type: 'STEP_STARTED', stepName: '处理交互动作' })
  push(80, { type: 'STEP_FINISHED', stepName: '处理交互动作' })
  const mid = `msg_${rid}_closure`
  push(120, { type: 'TEXT_MESSAGE_START', messageId: mid, role: 'assistant' })
  push(160, { type: 'TEXT_MESSAGE_CONTENT', messageId: mid, delta: copy.summary })
  push(200, { type: 'TEXT_MESSAGE_END', messageId: mid })
  push(240, { type: 'STATE_SNAPSHOT', snapshot: { flow: { stage: copy.stage, action: copy.kind } } })
  push(280, { type: 'RUN_FINISHED', threadId, runId: rid })
  return frames
}
