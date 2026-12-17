/**
 * aguiEvents.js · AG-UI 事件归约器（零依赖 · 纯函数 · 可单测）
 * ===============================================================
 * AG-UI 的核心是一串 SSE 事件，前端真正要写的东西只有一件：
 * 把「事件流」折叠成「界面状态」。本文件就是这个折叠函数。
 *
 * 设计约定（改坏会直接影响页面与行为）：
 *   1. applyAgUiEvent(state, event) 必须纯：返回新对象，不改原 state。
 *   2. 事件类型用 SCREAMING_SNAKE_CASE 线上字符串（RUN_STARTED 等），
 *      与官方 wire format 一致；未知类型不得抛错，只计数（向前兼容）。
 *   3. 文本 / 工具参数都可能交错到达，必须按 messageId / toolCallId 归并，
 *      不能假设「一条消息的事件连续出现」。
 *   4. 状态共享用 STATE_SNAPSHOT（全量）+ STATE_DELTA（RFC 6902 补丁）两种，
 *      补丁路径解析失败只跳过该条，不整体崩。
 */

/**
 * 线上事件类型（wire format，全部大写）。
 *
 * 口径：AG-UI 1.0 冻结版共 **31 种事件 / 8 个家族**（官方 Event Model）。
 * 本清单与之逐项对齐，缺一个就是「读不懂官方事件流」。
 * 补齐历史：早期版本缺 REASONING_MESSAGE_CHUNK / REASONING_ENCRYPTED_VALUE
 * 与整个 subagents 家族（SUBAGENT_STARTED / FINISHED / ERROR）。
 */
export const AGUI_EVENT = Object.freeze({
  /* 家族 1 · 生命周期（5） */
  RUN_STARTED: 'RUN_STARTED',
  RUN_FINISHED: 'RUN_FINISHED',
  RUN_ERROR: 'RUN_ERROR',
  STEP_STARTED: 'STEP_STARTED',
  STEP_FINISHED: 'STEP_FINISHED',
  /* 家族 2 · 文本消息（4） */
  TEXT_MESSAGE_START: 'TEXT_MESSAGE_START',
  TEXT_MESSAGE_CONTENT: 'TEXT_MESSAGE_CONTENT',
  TEXT_MESSAGE_END: 'TEXT_MESSAGE_END',
  TEXT_MESSAGE_CHUNK: 'TEXT_MESSAGE_CHUNK',
  /* 家族 3 · 工具调用（5） */
  TOOL_CALL_START: 'TOOL_CALL_START',
  TOOL_CALL_ARGS: 'TOOL_CALL_ARGS',
  TOOL_CALL_END: 'TOOL_CALL_END',
  TOOL_CALL_CHUNK: 'TOOL_CALL_CHUNK',
  TOOL_CALL_RESULT: 'TOOL_CALL_RESULT',
  /* 家族 4 · 推理过程（7） */
  REASONING_START: 'REASONING_START',
  REASONING_END: 'REASONING_END',
  REASONING_MESSAGE_START: 'REASONING_MESSAGE_START',
  REASONING_MESSAGE_CONTENT: 'REASONING_MESSAGE_CONTENT',
  REASONING_MESSAGE_END: 'REASONING_MESSAGE_END',
  REASONING_MESSAGE_CHUNK: 'REASONING_MESSAGE_CHUNK',
  REASONING_ENCRYPTED_VALUE: 'REASONING_ENCRYPTED_VALUE',
  /* 家族 5 · 共享状态（3） */
  STATE_SNAPSHOT: 'STATE_SNAPSHOT',
  STATE_DELTA: 'STATE_DELTA',
  MESSAGES_SNAPSHOT: 'MESSAGES_SNAPSHOT',
  /* 家族 6 · 活动进度（2） */
  ACTIVITY_SNAPSHOT: 'ACTIVITY_SNAPSHOT',
  ACTIVITY_DELTA: 'ACTIVITY_DELTA',
  /* 家族 7 · 子代理（3） */
  SUBAGENT_STARTED: 'SUBAGENT_STARTED',
  SUBAGENT_FINISHED: 'SUBAGENT_FINISHED',
  SUBAGENT_ERROR: 'SUBAGENT_ERROR',
  /* 家族 8 · 透传（2） */
  RAW: 'RAW',
  CUSTOM: 'CUSTOM',
})

/** 全部事件类型（数组形式，供文档表 / 事件筛选使用） */
export const AGUI_EVENT_TYPES = Object.freeze(Object.values(AGUI_EVENT))

/**
 * 八个事件分组（官方 1.0 口径：生命周期 / 文本 / 工具 / 推理 / 状态 / 活动 / 子代理 / 透传）。
 *
 * 顺序按官方 Event Model 的家族顺序排 —— 界面上「事件检查器」按这个顺序分组，
 * 读起来与官方文档一致。
 * 官方原表把「思考」叫 reasoning（1.0 起 THINKING_* 已退役并翻译成 REASONING_*），
 * 这里沿用官方措辞。
 */
export const AGUI_EVENT_GROUPS = Object.freeze([
  {
    key: 'lifecycle',
    zh: '生命周期',
    types: ['RUN_STARTED', 'RUN_FINISHED', 'RUN_ERROR', 'STEP_STARTED', 'STEP_FINISHED'],
  },
  {
    key: 'text',
    zh: '文本消息',
    types: ['TEXT_MESSAGE_START', 'TEXT_MESSAGE_CONTENT', 'TEXT_MESSAGE_END', 'TEXT_MESSAGE_CHUNK'],
  },
  {
    key: 'tool',
    zh: '工具调用',
    types: ['TOOL_CALL_START', 'TOOL_CALL_ARGS', 'TOOL_CALL_END', 'TOOL_CALL_CHUNK', 'TOOL_CALL_RESULT'],
  },
  {
    key: 'reasoning',
    zh: '推理过程',
    types: [
      'REASONING_START', 'REASONING_END',
      'REASONING_MESSAGE_START', 'REASONING_MESSAGE_CONTENT', 'REASONING_MESSAGE_END',
      'REASONING_MESSAGE_CHUNK', 'REASONING_ENCRYPTED_VALUE',
    ],
  },
  {
    key: 'state',
    zh: '共享状态',
    types: ['STATE_SNAPSHOT', 'STATE_DELTA', 'MESSAGES_SNAPSHOT'],
  },
  {
    key: 'activity',
    zh: '活动 / 进度',
    types: ['ACTIVITY_SNAPSHOT', 'ACTIVITY_DELTA'],
  },
  {
    key: 'subagent',
    zh: '子代理',
    types: ['SUBAGENT_STARTED', 'SUBAGENT_FINISHED', 'SUBAGENT_ERROR'],
  },
  {
    key: 'special',
    zh: '特殊事件',
    types: ['RAW', 'CUSTOM'],
  },
])

/**
 * 新建一次运行的初始状态。
 * @param {string} [threadId] 会话（跨多次 run 复用，用于续聊 / 断线重连）
 * @returns {object} 运行状态
 */
export function createRunState(threadId = 'thr_local') {
  return {
    threadId,
    runId: null,
    status: 'idle',        // idle | running | done | error
    messages: [],          // 助手 / 用户消息（按到达顺序）
    toolCalls: [],         // 工具调用（含参数片段与结果）
    steps: [],             // 后端规划的步骤（STEP_STARTED / STEP_FINISHED）
    shared: {},            // 前后端共享状态（STATE_SNAPSHOT / STATE_DELTA）
    patches: [],           // 最近一次状态补丁（用于界面高亮）
    custom: [],            // CUSTOM 扩展事件
    reasoning: '',         // 思考过程（单独存放，绝不拼进正文）
    error: null,
    count: 0,              // 已消费事件数
  }
}

/** 浅拷贝并替换某个数组元素（找不到时追加） */
function upsert(list, id, patch, make) {
  const idx = list.findIndex((it) => it.id === id)
  if (idx === -1) return [...list, { ...make, ...patch }]
  const next = list.slice()
  next[idx] = { ...list[idx], ...patch }
  return next
}

/** 路径字符串 → 段落数组：'/a/b/0' → ['a','b','0'] */
export function parsePointer(path) {
  if (!path || path === '/') return []
  return String(path).split('/').filter((s) => s !== '').map((s) => s.replace(/~1/g, '/').replace(/~0/g, '~'))
}

/** 深拷贝（只处理 JSON 可表达的结构，够用且无依赖） */
function cloneJSON(value) {
  if (value === null || typeof value !== 'object') return value
  if (Array.isArray(value)) return value.map(cloneJSON)
  const out = {}
  for (const [k, v] of Object.entries(value)) out[k] = cloneJSON(v)
  return out
}

/**
 * 应用 RFC 6902 JSON Patch（AG-UI 的 STATE_DELTA 用的就是它）。
 * 只实现 add / replace / remove / move / copy / test 六个标准操作；
 * 任一操作失败（路径不存在等）时抛错，由调用方决定跳过还是整体失败。
 *
 * @param {any} doc 原文档（不会被修改）
 * @param {Array} ops 操作数组
 * @returns {any} 新文档
 */
export function applyJsonPatch(doc, ops) {
  let root = cloneJSON(doc)
  for (const op of Array.isArray(ops) ? ops : []) {
    const segs = parsePointer(op.path)
    if (segs.length === 0) {
      if (op.op === 'replace' || op.op === 'add') root = cloneJSON(op.value)
      continue
    }
    let parent = root
    for (let i = 0; i < segs.length - 1; i += 1) {
      const key = segs[i]
      if (parent == null || typeof parent !== 'object') throw new Error(`路径不存在：${op.path}`)
      if (!(key in parent)) parent[key] = {}
      parent = parent[key]
    }
    const last = segs[segs.length - 1]
    if (op.op === 'remove') {
      if (Array.isArray(parent)) parent.splice(Number(last), 1)
      else delete parent[last]
    } else if (op.op === 'add') {
      if (Array.isArray(parent)) {
        if (last === '-') parent.push(cloneJSON(op.value))
        else parent.splice(Number(last), 0, cloneJSON(op.value))
      } else parent[last] = cloneJSON(op.value)
    } else if (op.op === 'replace') {
      if (Array.isArray(parent)) parent[Number(last)] = cloneJSON(op.value)
      else parent[last] = cloneJSON(op.value)
    } else if (op.op === 'test') {
      const cur = Array.isArray(parent) ? parent[Number(last)] : parent[last]
      if (JSON.stringify(cur) !== JSON.stringify(op.value)) throw new Error(`test 失败：${op.path}`)
    } else if (op.op === 'move' || op.op === 'copy') {
      /* move/copy 的 from 先取旧值，再按 add 语义写入目标 */
      const fromSegs = parsePointer(op.from)
      let fromParent = root
      for (let i = 0; i < fromSegs.length - 1; i += 1) fromParent = fromParent?.[fromSegs[i]]
      const fromKey = fromSegs[fromSegs.length - 1]
      const value = Array.isArray(fromParent) ? fromParent[Number(fromKey)] : fromParent?.[fromKey]
      if (op.op === 'move') {
        if (Array.isArray(fromParent)) fromParent.splice(Number(fromKey), 1)
        else if (fromParent) delete fromParent[fromKey]
      }
      /* 目标是数组时同样支持 '-'（追加）语义 */
      if (Array.isArray(parent)) {
        if (last === '-') parent.push(cloneJSON(value))
        else parent.splice(Number(last), 0, cloneJSON(value))
      } else {
        parent[last] = cloneJSON(value)
      }
    } else {
      throw new Error(`不支持的补丁操作：${op.op}`)
    }
  }
  return root
}

/**
 * 事件归约：把单个 AG-UI 事件折叠进运行状态。
 * @param {object} state 当前状态（applyAgUiEvent 不修改它）
 * @param {object} event 单个 AG-UI 事件（至少含 type）
 * @returns {object} 新状态
 */
export function applyAgUiEvent(state, event) {
  const s = state || createRunState()
  const e = event || {}
  const base = { ...s, count: s.count + 1 }

  switch (e.type) {
    case AGUI_EVENT.RUN_STARTED:
      return {
        ...base,
        status: 'running',
        runId: e.runId || s.runId,
        threadId: e.threadId || s.threadId,
        error: null,
        /* 新一轮运行先清空上一轮的步骤 / 工具，但保留共享状态（可续跑） */
        steps: [],
        toolCalls: [],
        patches: [],
        custom: [],
      }

    case AGUI_EVENT.STEP_STARTED:
      return {
        ...base,
        steps: [...base.steps, { name: e.stepName || `step-${base.steps.length + 1}`, status: 'running' }],
      }

    case AGUI_EVENT.STEP_FINISHED:
      return {
        ...base,
        steps: base.steps.map((it) => (it.name === e.stepName ? { ...it, status: 'done' } : it)),
      }

    case AGUI_EVENT.TEXT_MESSAGE_START:
      return {
        ...base,
        messages: upsert(base.messages, e.messageId, { role: e.role || 'assistant', content: '', done: false }, {
          id: e.messageId, role: e.role || 'assistant', content: '', done: false,
        }),
      }

    case AGUI_EVENT.TEXT_MESSAGE_CONTENT:
      return {
        ...base,
        messages: base.messages.map((m) => (m.id === e.messageId ? { ...m, content: m.content + (e.delta || '') } : m)),
      }

    case AGUI_EVENT.TEXT_MESSAGE_CHUNK:
      return {
        ...base,
        messages: upsert(base.messages, e.messageId, {
          content: (base.messages.find((m) => m.id === e.messageId)?.content || '') + (e.delta || ''),
          done: false,
        }, { id: e.messageId, role: e.role || 'assistant', content: e.delta || '', done: false }),
      }

    case AGUI_EVENT.TEXT_MESSAGE_END:
      return {
        ...base,
        messages: base.messages.map((m) => (m.id === e.messageId ? { ...m, done: true } : m)),
      }

    case AGUI_EVENT.TOOL_CALL_START:
      return {
        ...base,
        toolCalls: upsert(base.toolCalls, e.toolCallId, { name: e.toolCallName, args: '', status: 'args' }, {
          id: e.toolCallId, name: e.toolCallName, args: '', status: 'args', result: null,
        }),
      }

    case AGUI_EVENT.TOOL_CALL_ARGS:
      return {
        ...base,
        toolCalls: base.toolCalls.map((t) => (t.id === e.toolCallId ? { ...t, args: t.args + (e.delta || '') } : t)),
      }

    case AGUI_EVENT.TOOL_CALL_END:
      return {
        ...base,
        toolCalls: base.toolCalls.map((t) => (t.id === e.toolCallId ? { ...t, status: 'running' } : t)),
      }

    case AGUI_EVENT.TOOL_CALL_RESULT:
      return {
        ...base,
        toolCalls: base.toolCalls.map((t) => (t.id === e.toolCallId
          ? { ...t, status: 'done', result: e.content ?? null }
          : t)),
      }

    case AGUI_EVENT.STATE_SNAPSHOT:
      return { ...base, shared: cloneJSON(e.snapshot ?? {}), patches: [] }

    case AGUI_EVENT.STATE_DELTA: {
      let next = base.shared
      let applied
      try {
        next = applyJsonPatch(base.shared, e.delta)
        applied = e.delta || []
      } catch {
        /* 单个补丁失败不影响整轮运行：保留原状态，界面会在补丁栏提示失败 */
        applied = []
      }
      return { ...base, shared: next, patches: applied }
    }

    case AGUI_EVENT.MESSAGES_SNAPSHOT:
      return {
        ...base,
        messages: (e.messages || []).map((m) => ({ id: m.id, role: m.role, content: m.content, done: true })),
      }

    case AGUI_EVENT.REASONING_START:
      return { ...base, reasoning: '' }
    case AGUI_EVENT.REASONING_MESSAGE_CONTENT:
      return { ...base, reasoning: base.reasoning + (e.delta || '') }
    case AGUI_EVENT.REASONING_END:
      return base

    case AGUI_EVENT.ACTIVITY_SNAPSHOT:
    case AGUI_EVENT.ACTIVITY_DELTA:
      return base

    case AGUI_EVENT.CUSTOM:
      return { ...base, custom: [...base.custom, { name: e.name, value: e.value }] }

    case AGUI_EVENT.RUN_ERROR:
      return { ...base, status: 'error', error: e.message || '运行失败' }

    case AGUI_EVENT.RUN_FINISHED:
      return { ...base, status: 'done' }

    default:
      /* 未知事件：只计数，保证旧前端遇到新事件不会白屏 */
      return base
  }
}

/**
 * 事件 → 一句话摘要（事件检查器表格用）。
 * @param {object} event 单个事件
 * @returns {{type: string, detail: string}} 供表格展示的类型与细节
 */
export function summarizeEvent(event) {
  const e = event || {}
  const short = (v, n = 46) => {
    const s = typeof v === 'string' ? v : JSON.stringify(v)
    if (!s) return '—'
    return s.length > n ? `${s.slice(0, n)}…` : s
  }
  switch (e.type) {
    case AGUI_EVENT.TEXT_MESSAGE_CONTENT:
      return { type: e.type, detail: `${e.messageId} · "${short(e.delta)}"` }
    case AGUI_EVENT.TOOL_CALL_ARGS:
      return { type: e.type, detail: `${e.toolCallId} · ${short(e.delta)}` }
    case AGUI_EVENT.TOOL_CALL_START:
      return { type: e.type, detail: `${e.toolCallId} · ${e.toolCallName}` }
    case AGUI_EVENT.TOOL_CALL_RESULT:
      return { type: e.type, detail: `${e.toolCallId} · ${short(e.content)}` }
    case AGUI_EVENT.STATE_DELTA:
      return { type: e.type, detail: `${(e.delta || []).length} 个补丁 · ${short((e.delta || []).map((d) => d.path).join(', '))}` }
    case AGUI_EVENT.STATE_SNAPSHOT:
      return { type: e.type, detail: short(e.snapshot) }
    case AGUI_EVENT.STEP_STARTED:
    case AGUI_EVENT.STEP_FINISHED:
      return { type: e.type, detail: e.stepName || '—' }
    case AGUI_EVENT.RUN_ERROR:
      return { type: e.type, detail: short(e.message) }
    case AGUI_EVENT.CUSTOM:
      return { type: e.type, detail: `${e.name} · ${short(e.value)}` }
    case AGUI_EVENT.RUN_STARTED:
    case AGUI_EVENT.RUN_FINISHED:
      return { type: e.type, detail: `${e.threadId || ''} / ${e.runId || ''}` }
    default:
      return { type: e.type || 'UNKNOWN', detail: short(e.messageId || e.toolCallId || '') }
  }
}
