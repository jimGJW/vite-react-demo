/**
 * 【FE-06 · 前端学习注意点：默认路径必须走接口，流式只是另一种接法】
 * 现象：默认提问发 POST 拿一份完整回合剧本，再本地逐帧播放；
 *       只有用户在「回答来源」里选了具体流式端点，才走真 SSE 归约。
 * 为什么：早期版本在 Hook 里现场 buildTurn() 造答案，看起来能跑，
 *       实际上把 Agent 服务编译进了浏览器；换真后端时整条链路要重写。
 * 判断标准：本文件不出现答案生成、意图匹配、案例命中的任何符号；
 *       两条路径的差别只在于「字节怎么读」，不在于「答案谁生成」。
 * 真项目等价物：调试/回放模式读 JSON 剧本，生产模式读 SSE 流。
 * 关联守卫：agent-boundary.test.mjs「前端不许出现后端业务函数定义」。
 */

/**
 * useAgUiChat.js · 多轮「输入 → 事件流回答」的播放 Hook
 * ===============================================================
 * 与 useAgUiRun 的区别（别混用）：
 *   useAgUiRun  —— 单场景回放 / 单次真实连接，start() 会清空上一次的日志（讲协议用）；
 *   useAgUiChat —— 多轮对话，每一轮是一个独立 run，历史轮次的日志与状态都保留（讲交互用）。
 *
 * 页面只需要：
 *   const { turns, activeId, playing, ask, resolve, pause, play, reset, busy } = useAgUiChat()
 *   ask('上月各渠道营收怎么样')
 *   resolve(turnId, 'approve')   // 挂起的轮次被批准后，把第二段流接上去
 *
 * 每一轮的结构：{ id, text, answer, frames, log, run, cursor, caseId, decision }
 *   frames 是相对时间帧表，cursor 是已消费帧数，
 *   log / run 是「按帧折叠后」的结果 —— 与真机链路共用同一个 applyAgUiEvent。
 *
 * 【前后端边界】本文件里没有任何意图表、关键词、业务文案、案例脚本。
 *   所有回答都由 backend/agent 生成，前端只发请求、收 JSON、逐帧播放。
 *
 * 两条链路（对界面完全透明，归约器都是同一个 applyAgUiEvent）：
 *   · 默认：POST /api/agent/run（output=turn）→ 服务端跑三层路由 → 一份完整回合
 *     （答案 + 帧表 + 界面消息 + 案例 id），前端拿到帧表后照常逐帧播放；
 *   · 选了具体端点：走 agentClient 的真流式路径（SSE / NDJSON / JSON / 文本），
 *     事件边收边折，没有帧表 —— 这是接真后端最常用的形态。
 *
 * 人工确认（HITL）怎么接：AG-UI 1.0 里「挂起的 run」是**已关闭的 run** ——
 * 它以 RUN_FINISHED 收尾，outcome 声明为 interrupt，清单在 outcome.interrupts。
 * （升级前本项目靠 CUSTOM hitl.interrupt 且刻意不发 RUN_FINISHED，那是 0.x 做法。）
 * resolve() 把 resume / reject 两段续跑流接在尾部，时间轴按最后一帧的 at 往后偏移 ——
 * 与运行台的 resume 同一套做法。
 */
import { useCallback, useEffect, useRef, useState } from 'react'
import { applyAgUiEvent, createRunState } from '../protocol/aguiEvents.js'
import { createAgentClient, isMockEndpoint } from '../client/agentClient.js'
import { createDefaultTurnClient } from '../client/turnClient.js'
import { getMockFetch } from '@/features/agent-ui/shared/runtime.js'
import { useAgentThread } from './useAgentThread.js'

/**
 * 多轮问答 Hook。
 * @returns {object} { turns, activeId, playing, busy, speed, setSpeed, ask, resolve, pause, play, reset }
 */
export function useAgUiChat() {
  /* 会话线程 id：由后端下发（见 useAgentThread），前端只保管不自己造。
     多轮对话靠它把上下文串起来，所以每轮请求都必须带上同一个值。
     threadId 也暴露出去：侧栏要标出「当前是哪一段会话」。 */
  const {
    ensureThread, adoptThread, resetThread, threadId, switchThread: switchToThread,
  } = useAgentThread('agui')
  const [turns, setTurns] = useState([])
  const [activeId, setActiveId] = useState(null)
  const [playing, setPlaying] = useState(false)
  const [speed, setSpeed] = useState(1)
  const seqRef = useRef(0)
  /* 「停止生成」：每个流式轮次一个 AbortController。只放 ref，不进返回值（react-hooks v7）。
     落定 / 停止后立刻移除，避免长会话累积。 */
  const controllersRef = useRef(new Map())
  /* resolve() 要读「当前轮次」，但 ask 必须保持引用稳定（案例库投递口的 effect 依赖它）。
     用 ref 存最新 turns，避免把 turns 塞进 useCallback 依赖导致回调每次都变。 */
  const turnsRef = useRef([])
  /* 渲染期不能读写 ref.current（react-hooks v7 会直接报错），提交后再同步快照 */
  useEffect(() => {
    turnsRef.current = turns
  }, [turns])

  /**
   * 提问：本地生成一轮回答并立即开始逐帧播放；或（传了 remote）向后端发一次真请求。
   *
   * @param {string} text 用户输入
   * @param {object} [options]
   * @param {string} [options.remote] 后端端点（传了就走真请求，本地规则不再参与）
   * @param {object} [options.datasets] 业务数据（本地规则用它算数字；不传则「没有数据就不编数字」）
   * @param {string} [options.output] 远程请求期望的形态（agui / a2ui / answer / auto）
   * @param {Function} [options.onSettled] 本轮落定回调（成功或失败都会调一次）——
   *   服务端此时已把这一轮记进会话历史，页面据此刷新侧栏列表
   * @returns {string|null} 轮次 id（空输入返回 null）
   */
  const ask = useCallback((text, options = {}) => {
    const input = String(text || '').trim()
    if (!input) return null
    seqRef.current += 1
    const n = seqRef.current
    const id = `turn_${n}`
    /* 本轮的发送选项留一份在轮次上：重生成时按同样的来源/输出重发，不重新猜。
       只留协议相关的键（remote/output），不复制回调，避免闭包与循环引用。 */
    const askOptions = { remote: options.remote || '', output: options.output || '' }
    const startedAt = Date.now()
    const controller = typeof AbortController === 'function' ? new AbortController() : null
    if (controller) controllersRef.current.set(id, controller)
    /** 落定统一收尾：移除控制器、记耗时（真实产品的「耗时」显示就是这两个时间戳之差） */
    const settle = (status) => {
      controllersRef.current.delete(id)
      setTurns((prev) => prev.map((t) => (t.id === id
        ? { ...t, status, elapsedMs: Date.now() - startedAt }
        : t)))
    }

    /* 路径 A：真后端。轮次先建出来（帧表为空），事件到了再往里折 —— 界面看到的是流式 */
    const remote = options.remote
    if (remote) {
      setTurns((prev) => [...prev, {
        id,
        text: input,
        answer: null,
        frames: [],
        log: [],
        /* 权威 threadId 随第一帧 RUN_STARTED 到达，这里先留空位（协议自带，AG-UI 规范如此） */
        run: createRunState(),
        cursor: 0,
        caseId: null,
        decision: null,
        remote: true,
        status: 'streaming',
        format: null,
        error: null,
        askOptions,
        startedAt,
        elapsedMs: null,
      }])
      setActiveId(id)
      /* mock:// 不是真协议，浏览器 fetch 会直接拒；换真后端时这个分支自动不生效 */
      const client = createAgentClient({
        url: remote,
        ...(isMockEndpoint(remote) ? { fetchImpl: getMockFetch() } : {}),
      })
      ensureThread().then((threadId) => client.send({
        input,
        output: options.output || 'agui',
        threadId,
        /* runId 由服务端分配（RUN_STARTED 会回传），前端不自己造 */
        runId: '',
        signal: controller?.signal,
        onFormat: (format) => setTurns((prev) => prev.map((t) => (t.id === id ? { ...t, format } : t))),
        onEvent: (event) => setTurns((prev) => prev.map((t) => (t.id !== id ? t : {
          ...t,
          log: [...t.log, event],
          run: applyAgUiEvent(t.run, event),
        }))),
      })).then((res) => {
        /* AG-UI 的 RUN_STARTED 帧自带 threadId（协议自带），与服务端回传的一致就收下 */
        const started = (res.eventList || []).find((e) => e?.type === 'RUN_STARTED')
        if (started?.threadId) adoptThread(started.threadId)
        /* 用户中途点了停止：保留已收到的部分，不覆盖成「失败」，也不把取消当成功落库 */
        const stopped = controller?.signal.aborted
        setTurns((prev) => prev.map((t) => (t.id !== id ? t : {
          ...t,
          status: stopped ? 'stopped' : res.ok ? 'done' : 'error',
          format: res.format,
          error: stopped ? '已停止生成' : res.error,
          answer: res.answer || t.answer,
          /* 这两个计数用来在「协议不匹配」时说实话：
             比如后端回的是 A2UI 界面消息，本页只渲染事件流，一条也显示不出来 */
          messages: res.messages,
          unknown: res.unknown,
        })))
        settle(stopped ? 'stopped' : res.ok ? 'done' : 'error')
        /* 本轮落定：服务端已记进会话历史，页面据此刷新侧栏（停止的不算落定） */
        if (!stopped) options.onSettled?.(id, res.ok ? 'done' : 'error')
      }).catch((err) => {
        const stopped = controller?.signal.aborted
        setTurns((prev) => prev.map((t) => (t.id !== id ? t : {
          ...t,
          status: stopped ? 'stopped' : 'error',
          error: stopped ? '已停止生成' : err?.message || String(err),
        })))
        controllersRef.current.delete(id)
        if (!stopped) options.onSettled?.(id, 'error')
      })
      return id
    }

    /* 路径 B：默认后端。先建一个「等待中」轮次，接口回来才填帧表并开播。
       真实产品里这一步就是 POST /api/agent/run；本仓库由 mock://agent/run 接管。 */
    setTurns((prev) => [...prev, {
      id, text: input, answer: null, frames: [], log: [],
      /* 权威 threadId 随响应里的 RUN_STARTED 帧到达，这里先留空位 */
      run: createRunState(), cursor: 0,
      caseId: null, decision: null, status: 'streaming', error: null,
      askOptions, startedAt, elapsedMs: null,
    }])
    setActiveId(id)
    ensureThread().then((threadId) => createDefaultTurnClient().ask({
      input,
      scope: 'agui',
      threadId,
      /* runId（一次运行）/ surfaceId（界面单元）都由服务端分配，前端只收不造 */
      runId: '',
      surfaceId: '',
      signal: controller?.signal,
    })).then((res) => {
      /* 服务端回传的是权威 id（客户端带来的可能已过期），以它为准 */
      if (res.ok && res.data?.threadId) adoptThread(res.data.threadId)
      const stopped = controller?.signal.aborted
      setTurns((prev) => prev.map((t) => {
        if (t.id !== id) return t
        if (stopped) return { ...t, status: 'stopped', error: '已停止生成' }
        if (!res.ok) return { ...t, status: 'error', error: res.error }
        const turn = res.data
        return {
          ...t,
          answer: turn.answer,
          frames: turn.frames || [],
          /* 服务端给的权威会话 id 直接落到 run 上（不用等第一帧回放） */
          run: createRunState(turn.threadId || t.run?.threadId),
          caseId: turn.caseId || null,
          layer: turn.layer,
          surfaceId: turn.surfaceId || '',
          followups: turn.followups || [],
          status: 'done',
          error: null,
        }
      }))
      if (res.ok && !stopped) setPlaying(true)
      settle(stopped ? 'stopped' : res.ok ? 'done' : 'error')
      if (!stopped) options.onSettled?.(id, res.ok ? 'done' : 'error')
    }).catch((err) => {
      const stopped = controller?.signal.aborted
      setTurns((prev) => prev.map((t) => (t.id !== id ? t : {
        ...t,
        status: stopped ? 'stopped' : 'error',
        error: stopped ? '已停止生成' : err?.message || String(err),
      })))
      controllersRef.current.delete(id)
      if (!stopped) options.onSettled?.(id, 'error')
    })
    return id
  }, [ensureThread, adoptThread])

  /**
   * 人工确认落定：把批准的 resume 流 / 驳回的 reject 流接到该轮尾部。
   * 两条续跑流各自独立（案例里就是这么写的），点错了也不会互相污染。
   * @param {string} turnId 轮次 id
   * @param {'approve'|'reject'} decision 决策
   * @returns {void}
   */
  const resolve = useCallback((turnId, decision, context = {}) => {
    const target = turnsRef.current.find((t) => t.id === turnId)
    /* 不再要求 caseId：意图 / 基础应答层也能点「后续动作」拿到闭环回执。
       只挡「同一动作重复点」—— 一轮可以做多种动作，但不能把一个动作点两次。 */
    if (!target || (target.decisions || []).includes(decision)) return
    setTurns((prev) => prev.map((t) => (t.id === turnId ? {
      ...t, decision, decisions: [...(t.decisions || []), decision],
    } : t)))
    /* 决策送回服务端：案例预录优先，没配就走通用闭环；offset 保证只补尾部增量 */
    const lastAt = target.frames.length > 0 ? target.frames[target.frames.length - 1].at : 0
    ensureThread().then((threadId) => createDefaultTurnClient().resume({
      caseId: target.caseId || undefined,
      decision,
      scope: 'agui',
      threadId,
      /* 续跑是新的一轮运行 → runId 由服务端重新分配 */
      runId: '',
      surfaceId: target.surfaceId || '',
      offset: lastAt,
      context,
    })).then((res) => {
      if (!res.ok) {
        /* 失败就回滚刚才乐观写进去的 decision：界面不能显示「已处理」却什么都没发生。
           错误挂到轮次上，气泡会显示红色原因，用户能看懂并重试。 */
        setTurns((prev) => prev.map((t) => (t.id !== turnId ? t : {
          ...t,
          decision: null,
          decisions: (t.decisions || []).filter((d) => d !== decision),
          error: res.error || '确认动作失败，请重试',
        })))
        return
      }
      if (res.data?.threadId) adoptThread(res.data.threadId)
      const extra = res.data?.frames || []
      if (extra.length === 0) return
      /* 终态动作（提交 / 取消）后没有「下一步」了：清掉后续动作候选，
         否则气泡底部还挂着「确认执行 / 暂存草稿」，像没提交成功一样。 */
      const closed = ['submit', 'cancel'].includes(res.data?.action)
      setTurns((prev) => prev.map((t) => (t.id !== turnId ? t : {
        ...t, frames: [...t.frames, ...extra], followups: closed ? [] : t.followups, error: null,
      })))
      setActiveId(turnId)
      setPlaying(true)
    }).catch((err) => {
      /* 网络 / 会话申请抛错同样回滚，杜绝未捕获 Promise 与「假成功」 */
      setTurns((prev) => prev.map((t) => (t.id !== turnId ? t : {
        ...t,
        decision: null,
        decisions: (t.decisions || []).filter((d) => d !== decision),
        error: err?.message || String(err),
      })))
    })
  }, [ensureThread, adoptThread])

  /* 调度：只推进当前轮；播放完自动停 */
  useEffect(() => {
    if (!playing) return undefined
    const turn = turns.find((t) => t.id === activeId)
    if (!turn || turn.cursor >= turn.frames.length) return undefined
    const frame = turn.frames[turn.cursor]
    const prevAt = turn.cursor > 0 ? turn.frames[turn.cursor - 1].at : 0
    const delay = Math.max(16, (frame.at - prevAt) / Math.max(0.25, speed))
    const timer = setTimeout(() => {
      const done = turn.cursor + 1 >= turn.frames.length
      setTurns((prev) => prev.map((t) => (t.id !== activeId ? t : {
        ...t,
        log: [...t.log, { ...frame.event, __at: frame.at }],
        run: applyAgUiEvent(t.run, frame.event),
        cursor: t.cursor + 1,
      })))
      if (done) setPlaying(false)
    }, delay)
    return () => clearTimeout(timer)
  }, [playing, activeId, turns, speed])

  const pause = useCallback(() => setPlaying(false), [])

  /** 继续播放当前轮（已播完则什么都不做） */
  const play = useCallback(() => {
    setPlaying(true)
  }, [])

  /**
   * 停止生成：取消当前所有在途请求，把「streaming」轮次落定为 stopped。
   * 已收到的部分保留在界面上（真实产品点停止也是保留半句，不是清空）。
   */
  const stop = useCallback(() => {
    for (const controller of controllersRef.current.values()) controller.abort()
    controllersRef.current.clear()
    setTurns((prev) => prev.map((t) => (t.status === 'streaming'
      ? { ...t, status: 'stopped', error: '已停止生成', elapsedMs: t.startedAt ? Date.now() - t.startedAt : null }
      : t)))
    setPlaying(false)
  }, [])

  /**
   * 重生成 / 改问重发：截掉该轮及其后所有轮次，用原问句（或改后的问句）按同样来源重发。
   * 不重新造 threadId —— 多轮上下文仍在同一段会话里，服务端会把旧的那轮覆盖/续上。
   *
   * @param {string} turnId 目标轮次
   * @param {object} [options] { text?: string, onSettled?: Function }
   * @returns {string|null} 新一轮 id
   */
  const reask = useCallback((turnId, options = {}) => {
    const index = turnsRef.current.findIndex((t) => t.id === turnId)
    if (index < 0) return null
    const target = turnsRef.current[index]
    const nextText = String(options.text ?? target.text ?? '').trim()
    if (!nextText) return null
    /* 先取消在途（重发就该丢掉旧的），再截断：停止的那轮不算落库 */
    const controller = controllersRef.current.get(turnId)
    if (controller) controller.abort()
    controllersRef.current.delete(turnId)
    setTurns((prev) => prev.slice(0, index))
    setPlaying(false)
    return ask(nextText, {
      ...(target.askOptions || {}),
      onSettled: options.onSettled,
    })
  }, [ask])

  /**
   * 清空整个会话（线程 id 也重置：向后端新开一段对话，服务端会发新的 threadId）。
   *
   * 返回后端发下新 id 的 Promise —— 调用方要等它落地才能刷新会话列表
   * （新会话在服务端登记好之前，列表里当然还看不到）。
   *
   * @returns {Promise<string>} 新的 threadId
   */
  const reset = useCallback(() => {
    for (const controller of controllersRef.current.values()) controller.abort()
    controllersRef.current.clear()
    seqRef.current = 0
    setTurns([])
    setActiveId(null)
    setPlaying(false)
    return resetThread()
  }, [resetThread])

  /**
   * 切换到另一段会话：清掉当前界面上的轮次，并把会话 id 换成服务端列表里那个。
   *
   * 「界面上的旧对话」不属于新会话 —— 真产品切会话也是这样：
   * 旧对话要么关掉，要么去「历史记录」里看，不留在当前输入框上方。
   *
   * @param {string} threadId 服务端下发的会话 id
   * @returns {void}
   */
  const switchThread = useCallback((threadId) => {
    for (const controller of controllersRef.current.values()) controller.abort()
    controllersRef.current.clear()
    seqRef.current = 0
    setTurns([])
    setActiveId(null)
    setPlaying(false)
    switchToThread(threadId)
  }, [switchToThread])

  const active = turns.find((t) => t.id === activeId) || null
  /* 忙 = 有轮次在等后端，或本地回放还有没播完的帧。两种情况都不该让用户再发一句 */
  const busy = turns.some((t) => t.status === 'streaming')
    || Boolean(playing && active && active.cursor < active.frames.length)

  return {
    turns, activeId, active, playing, busy, speed, setSpeed, ask, resolve, pause, play, stop, reask,
    reset, switchThread, threadId,
  }
}
