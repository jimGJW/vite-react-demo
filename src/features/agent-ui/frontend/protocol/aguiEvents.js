/**
 * 【FE-07 · 前端学习注意点：协议归约是纯函数，不是业务判断】
 * 现象：applyAgUiEvent(state, event) 只把事件折成 run state，
 *       不认识「营收」「退款」，也不决定「该不该挂起」。
 * 为什么：归约器一旦掺入业务语义，同一份事件流在 AG-UI 页与别的页面
 *       会归约出不同状态，协议就失去可移植性；而且无法用零依赖单测覆盖。
 * 判断标准：输入相同事件序列，输出必须逐字相同；函数体内不允许 Date.now()、
 *       fetch、读 ref，也不允许 import backend 目录。
 * 真项目等价物：Redux reducer / protobuf 解码器，属于 SDK 而非业务代码。
 * 关联守卫：agent-ui.test.mjs 的事件归并、交错到达、JSON Patch 用例组。
 */

/**
 * aguiEvents.js · AG-UI 事件归约器（零依赖 · 纯函数 · 可单测）
 * ===============================================================
 * AG-UI 的核心是一串 SSE 事件，前端真正要写的东西只有一件：
 * 把「事件流」折叠成「界面状态」。本文件就是这个折叠函数。
 *
 * 设计约定（改坏会直接影响页面与单测）：
 *   1. applyAgUiEvent(state, event) 必须纯：返回新对象，不改原 state。
 *   2. 事件类型用 SCREAMING_SNAKE_CASE 线上字符串（RUN_STARTED 等），
 *      与官方 wire format 一致；未知类型不得抛错，只计数（向前兼容）。
 *   3. 文本 / 工具参数都可能交错到达，必须按 messageId / toolCallId 归并，
 *      不能假设「一条消息的事件连续出现」。
 *   4. 状态共享用 STATE_SNAPSHOT（全量）+ STATE_DELTA（RFC 6902 补丁）两种，
 *      补丁路径解析失败只跳过该条，不整体崩。
 * 谁在用它：useAgUiRun（真机/回放）、AguiDemo 页面的对话区与共享状态面板。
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
 * token 用量归一化：官方 1.0 形状 → 界面好用的内部形状。
 *
 * 【官方口径（1.0，规范原文）】
 * `usage` 是**数组**，一个 provider + model 一条：
 *   [{ model, inputTokens, outputTokens, cachedInputTokens, cacheWriteInputTokens,
 *      reasoningTokens, totalTokens }]
 * 其中 cachedInputTokens / cacheWriteInputTokens / reasoningTokens 是
 * input/output 总数的**组成部分**，不是加法项 —— 重复相加就是双算。
 * 缺失的计数表示「provider 没上报」，**不等于 0**；零表示「上报了就是 0」。
 *
 * 【为什么还要兼容旧对象】
 * 本项目历史帧表用 { prompt, completion } 这套自造形状（那是 0.x 时代的中文口径，
 * 不是官方字段）。升级不能一刀切砍掉 —— 存量回放帧、老案例、已录制的脚本都还是它。
 * 所以这里两种都收，统一成内部形状；对外发出去的字节一律是官方数组。
 *
 * @param {any} usage 官方数组 / 旧对象 / 缺省
 * @returns {object|null} 内部统一形状
 */
export function normalizeUsage(usage) {
  if (!usage) return null

  /* 官方形状：数组 */
  if (Array.isArray(usage)) {
    if (usage.length === 0) return null
    let input = 0
    let output = 0
    let total = 0
    let cached = 0
    let cacheWrite = 0
    let reasoning = 0
    let hasCached = false
    let hasCacheWrite = false
    let hasReasoning = false
    let hasTotal = false
    const models = []
    for (const entry of usage) {
      if (!entry || typeof entry !== 'object') continue
      const i = Number(entry.inputTokens)
      const o = Number(entry.outputTokens)
      if (Number.isFinite(i)) input += i
      if (Number.isFinite(o)) output += o
      /* totalTokens = inputTokens + outputTokens；条目自带就直接用，没有才自己算 */
      const t = Number(entry.totalTokens)
      if (Number.isFinite(t)) {
        total += t
        hasTotal = true
      } else if (Number.isFinite(i) || Number.isFinite(o)) {
        total += (Number.isFinite(i) ? i : 0) + (Number.isFinite(o) ? o : 0)
      }
      const c = Number(entry.cachedInputTokens)
      if (Number.isFinite(c)) {
        cached += c
        hasCached = true
      }
      const cw = Number(entry.cacheWriteInputTokens)
      if (Number.isFinite(cw)) {
        cacheWrite += cw
        hasCacheWrite = true
      }
      const r = Number(entry.reasoningTokens)
      if (Number.isFinite(r)) {
        reasoning += r
        hasReasoning = true
      }
      if (typeof entry.model === 'string' && entry.model) models.push(entry.model)
    }
    return {
      prompt: input,
      completion: output,
      total: hasTotal ? total : input + output,
      cached: hasCached ? cached : null,
      cacheWrite: hasCacheWrite ? cacheWrite : null,
      reasoning: hasReasoning ? reasoning : null,
      entries: usage,
      models,
      estimated: false,
      partial: false,
    }
  }

  /* 旧形状：{ prompt, completion, total?, partial?, estimated? } */
  if (typeof usage === 'object') {
    const prompt = Number(usage.prompt) || 0
    const completion = Number(usage.completion) || 0
    const total = Number.isFinite(usage.total) ? usage.total : prompt + completion
    return {
      prompt,
      completion,
      total,
      cached: Number.isFinite(usage.cached) ? usage.cached : null,
      cacheWrite: null,
      reasoning: Number.isFinite(usage.reasoning) ? usage.reasoning : null,
      entries: null,
      models: [],
      estimated: Boolean(usage.estimated),
      partial: Boolean(usage.partial),
    }
  }

  return null
}

/**
 * 新建一次运行的初始状态。
 * @param {string} [threadId] 会话（跨多次 run 复用，用于续聊 / 断线重连）
 * @returns {object} 运行状态
 */
export function createRunState(threadId = 'thr_local') {
  return {
    threadId,
    runId: null,
    status: 'idle',        // idle | running | done | error | cancelled | interrupted
    messages: [],          // 助手 / 用户消息（按到达顺序）
    toolCalls: [],         // 工具调用（含参数片段与结果）
    steps: [],             // 后端规划的步骤（STEP_STARTED / STEP_FINISHED）
    shared: {},            // 前后端共享状态（STATE_SNAPSHOT / STATE_DELTA）
    patches: [],           // 最近一次状态补丁（用于界面高亮）
    custom: [],            // CUSTOM 扩展事件
    reasoning: '',         // 思考过程（单独存放，绝不拼进正文）
    /* 活动进度（ACTIVITY_SNAPSHOT / ACTIVITY_DELTA）：界面在正文之外渲染 */
    activities: [],
    /* 子代理（SUBAGENT_STARTED / FINISHED / ERROR）：按 subagentRunId 跟踪 */
    subagents: [],
    /* 加密推理产物（REASONING_ENCRYPTED_VALUE）：只存不读 —— 客户端不该解析密文 */
    encryptedValues: [],
    /* 生产者声明的协议版本（RUN_STARTED.protocolVersion，AG-UI 1.0 起） */
    protocolVersion: null,
    /* 运行结局（RUN_FINISHED.outcome）：success / interrupt / cancelled */
    outcome: null,
    /* 结局附带的说明（interrupt 时告诉前端在等什么） */
    outcomeDetail: null,
    /* 中断清单（outcome.type='interrupt' 时的 interrupts 数组） */
    interrupts: [],
    /* 未应答的前端工具调用（success outcome 可带 pendingToolCallIds） */
    pendingToolCallIds: [],
    /* 权威 token 用量：RUN_FINISHED / RUN_ERROR 下发官方数组（每 provider/model 一条），
       随轮次上行；短路 / 中止轮没有收尾帧，这里保持 null，绝不猜数。 */
    usage: null,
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
        /* AG-UI 1.0：生产者必须声明自己说的协议版本（RUN_STARTED.protocolVersion）。
           缺省表示「对方比协议更老」，不代表本端降级 —— 这里如实记下。 */
        protocolVersion: typeof e.protocolVersion === 'string' ? e.protocolVersion : null,
        /* 新一轮运行先清空上一轮的步骤 / 工具，但保留共享状态（可续跑） */
        steps: [],
        toolCalls: [],
        patches: [],
        custom: [],
        activities: [],
        subagents: [],
        outcome: null,
        outcomeDetail: null,
        pendingToolCallIds: [],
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

    /* TOOL_CALL_CHUNK（1.0 补齐）：一次性到达的参数分片，与 TOOL_CALL_ARGS 同义。
       两种都能出现，按到达顺序拼接即可。 */
    case AGUI_EVENT.TOOL_CALL_CHUNK:
      return {
        ...base,
        toolCalls: base.toolCalls.map((t) => (t.id === e.toolCallId
          ? { ...t, args: t.args + (e.delta || '') }
          : t)),
      }

    case AGUI_EVENT.TOOL_CALL_RESULT: {
      /* AG-UI 1.0：content 可能是字符串，也可能是多模态内容段数组
         （text / image / audio / video / document …）。
         做法：**result 保持原值不动**（老界面直接 String(result) 也不炸），
         多模态信息另存 resultParts，另有 resultText 给「只想看文字」的场景。 */
      const parts = Array.isArray(e.content) ? e.content : null
      const text = parts
        ? parts
          .filter((seg) => seg && seg.type === 'text' && typeof seg.text === 'string')
          .map((seg) => seg.text)
          .join('')
        : (typeof e.content === 'string' ? e.content : null)
      return {
        ...base,
        toolCalls: base.toolCalls.map((t) => (t.id === e.toolCallId
          ? {
            ...t,
            status: typeof e.error === 'string' ? 'error' : 'done',
            result: e.content ?? null,
            resultText: text,
            resultParts: parts,
            /* AG-UI 1.1（草稿）：TOOL_CALL_RESULT 可带 error —— 工具失败在流里就说，
               不用等下一轮 MESSAGES_SNAPSHOT 才知道。
               规范原文：空串**也算失败**（只是没有原因），生产者不该发空串，
               消费方收到空串仍按失败处理 —— 这里如实照办，不把空串当「没失败」。 */
            error: typeof e.error === 'string' ? e.error : null,
          }
          : t)),
      }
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
    case AGUI_EVENT.REASONING_MESSAGE_START:
    case AGUI_EVENT.REASONING_MESSAGE_CONTENT:
    /* REASONING_MESSAGE_CHUNK（1.0 补齐）：一次性到达的推理分片 */
    case AGUI_EVENT.REASONING_MESSAGE_CHUNK:
      return { ...base, reasoning: base.reasoning + (e.delta || '') }
    case AGUI_EVENT.REASONING_MESSAGE_END:
    case AGUI_EVENT.REASONING_END:
      return base

    /* REASONING_ENCRYPTED_VALUE（1.0 补齐）：生产者的加密推理产物。
       官方必填：type / subtype / entityId / encryptedValue。
       客户端**只存不读** —— 密文对界面没有可读内容，解析它是越界。
       存下来是为了将来原样回传给生产方（回合续跑时 provider 需要它）。 */
    case AGUI_EVENT.REASONING_ENCRYPTED_VALUE:
      return {
        ...base,
        encryptedValues: [...base.encryptedValues, {
          /* entityId 指向这条密文属于哪个实体（消息 / 工具调用） */
          entityId: typeof e.entityId === 'string' ? e.entityId : null,
          subtype: typeof e.subtype === 'string' ? e.subtype : null,
          value: e.encryptedValue ?? null,
          /* 1.1（草稿）：encryptedValueType —— 生产者自述这是什么产物
             （Anthropic thinking signature / redacted_thinking …）。
             客户端存回不读，只在回传时原样带回。 */
          valueType: typeof e.encryptedValueType === 'string' ? e.encryptedValueType : null,
        }],
      }

    /* ACTIVITY_SNAPSHOT（1.0 补齐）：建或替换一条「活动消息」。
       content 是**对象**（结构化进度，不是文本）；activityType 是开放字符串。
       replace:false 表示「别动已有那条」—— 内容与类型都不动。 */
    case AGUI_EVENT.ACTIVITY_SNAPSHOT: {
      const id = e.messageId || ''
      if (!id) return base
      const idx = base.activities.findIndex((a) => a.id === id)
      const next = {
        id,
        activityType: typeof e.activityType === 'string' ? e.activityType : '',
        content: e.content && typeof e.content === 'object' ? cloneJSON(e.content) : {},
      }
      if (idx === -1) return { ...base, activities: [...base.activities, next] }
      /* 已存在且明确 replace:false —— 保持原样（官方：内容与类型都不动） */
      if (e.replace === false) return base
      const list = base.activities.slice()
      list[idx] = { ...list[idx], ...next }
      return { ...base, activities: list }
    }

    /* ACTIVITY_DELTA（1.0 补齐）：对某条活动消息的 content 打 RFC 6902 补丁。
       官方字段名是 **patch**（不是 STATE_DELTA 的 delta —— 两个事件不共用一个名字）。
       官方口径：找不到目标就跳过（warn and skip），**不得**因此让整轮失败；
       补丁不适用同样跳过 —— 下一条快照会把它修复回来。 */
    case AGUI_EVENT.ACTIVITY_DELTA: {
      const id = e.messageId || ''
      const idx = base.activities.findIndex((a) => a.id === id)
      if (idx === -1) return base
      const prev = base.activities[idx]
      let content
      try {
        content = applyJsonPatch(prev.content, e.patch)
      } catch {
        return base
      }
      const list = base.activities.slice()
      list[idx] = {
        ...prev,
        activityType: typeof e.activityType === 'string' ? e.activityType : prev.activityType,
        content,
      }
      return { ...base, activities: list }
    }

    case AGUI_EVENT.CUSTOM:
      return { ...base, custom: [...base.custom, { name: e.name, value: e.value }] }

    /* ── 子代理（SUBAGENT_*，1.0 补齐）─────────────────────────────
       一个 subagentRunId 标识一次**调用**，不是子代理定义 ——
       同一个子代理被调用两次，就是两个不同的 id。 */
    case AGUI_EVENT.SUBAGENT_STARTED: {
      const id = e.subagentRunId
      if (!id) return base
      const entry = {
        id,
        name: e.name || '',
        description: typeof e.description === 'string' ? e.description : '',
        /* parentSubagentRunId 缺省 = 父 Agent 直接委派的 */
        parentId: typeof e.parentSubagentRunId === 'string' ? e.parentSubagentRunId : null,
        parentToolCallId: typeof e.parentToolCallId === 'string' ? e.parentToolCallId : null,
        status: 'running',
        outcome: null,
        result: null,
        error: null,
      }
      const idx = base.subagents.findIndex((a) => a.id === id)
      if (idx === -1) return { ...base, subagents: [...base.subagents, entry] }
      const list = base.subagents.slice()
      list[idx] = { ...list[idx], ...entry }
      return { ...base, subagents: list }
    }

    case AGUI_EVENT.SUBAGENT_FINISHED: {
      const id = e.subagentRunId
      if (!id) return base
      const idx = base.subagents.findIndex((a) => a.id === id)
      if (idx === -1) return base
      /* outcome: { type:'success' } | { type:'suspended', interruptIds:[...] } */
      const outcome = e.outcome && typeof e.outcome === 'object' ? e.outcome : null
      const list = base.subagents.slice()
      list[idx] = {
        ...list[idx],
        status: outcome && outcome.type === 'suspended' ? 'suspended' : 'done',
        outcome: outcome && typeof outcome.type === 'string' ? outcome.type : 'success',
        result: e.result ?? null,
      }
      return { ...base, subagents: list }
    }

    case AGUI_EVENT.SUBAGENT_ERROR: {
      const id = e.subagentRunId
      if (!id) return base
      const entry = {
        status: 'error',
        error: e.message || '子代理失败',
        code: typeof e.code === 'string' ? e.code : null,
      }
      const idx = base.subagents.findIndex((a) => a.id === id)
      if (idx === -1) {
        return {
          ...base,
          subagents: [...base.subagents, {
            id, name: '', description: '', parentId: null, parentToolCallId: null,
            outcome: null, result: null, ...entry,
          }],
        }
      }
      const list = base.subagents.slice()
      list[idx] = { ...list[idx], ...entry }
      return { ...base, subagents: list }
    }

    case AGUI_EVENT.RUN_ERROR:
      return {
        ...base,
        status: 'error',
        error: e.message || '运行失败',
        errorCode: typeof e.code === 'string' ? e.code : null,
        /* RUN_ERROR 也可带 usage —— 失败之前已经花掉的 token 照样要报账 */
        usage: normalizeUsage(e.usage) || base.usage,
      }

    case AGUI_EVENT.RUN_FINISHED: {
      /* AG-UI 1.0：outcome 说明「这一轮为什么结束」。
         官方是**对象**且带判别字段（不是字符串）：
           { type: 'success', pendingToolCallIds?: string[] }
           { type: 'interrupt', interrupts: Interrupt[] }   ← HITL 中断走这里
           { type: 'cancelled' }                            ← 被主动停掉（非失败）
         缺省即成功（官方原文：an absent outcome means success）。 */
      const outcome = e.outcome && typeof e.outcome === 'object' ? e.outcome : null
      const outcomeType = outcome && typeof outcome.type === 'string' ? outcome.type : 'success'
      const interrupts = outcome && outcome.type === 'interrupt' && Array.isArray(outcome.interrupts)
        ? outcome.interrupts
          .filter((it) => it && typeof it === 'object')
          .map((it) => ({
            id: typeof it.id === 'string' ? it.id : '',
            reason: typeof it.reason === 'string' ? it.reason : '',
            message: typeof it.message === 'string' ? it.message : '',
            toolCallId: typeof it.toolCallId === 'string' ? it.toolCallId : null,
            /* responseSchema 是 JSON Schema，消费方可据此生成表单；原样带着，不解析 */
            responseSchema: it.responseSchema && typeof it.responseSchema === 'object' ? it.responseSchema : null,
            expiresAt: typeof it.expiresAt === 'string' ? it.expiresAt : null,
            subagentRunId: typeof it.subagentRunId === 'string' ? it.subagentRunId : null,
          }))
        : []
      const pendingToolCallIds = outcome && outcome.type === 'success' && Array.isArray(outcome.pendingToolCallIds)
        ? outcome.pendingToolCallIds.filter((x) => typeof x === 'string')
        : []
      const status = outcomeType === 'cancelled'
        ? 'cancelled'
        : (outcomeType === 'interrupt' ? 'interrupted' : 'done')
      return {
        ...base,
        status,
        outcome: outcomeType,
        interrupts,
        outcomeDetail: interrupts.length ? interrupts : null,
        pendingToolCallIds,
        /* usage 官方是**数组**（每 provider + model 一条）；
           旧帧表里的 { prompt, completion } 对象也收，归一成同一形状。 */
        usage: normalizeUsage(e.usage) || base.usage,
      }
    }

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
