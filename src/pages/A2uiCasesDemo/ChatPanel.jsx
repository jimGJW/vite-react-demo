/**
 * A2uiCasesDemo/ChatPanel.jsx · 对话式生成（输入一句话 → 后端拼出一块界面）
 * ===============================================================
 * 协议流程页 /a2ui 的「自动播放」讲的是一条消息流怎么成型；本页（/a2ui-cases）是真实用法：
 * 用户输入 → 后端 Agent 决定界面由哪些组件组成 → 消息流回来 → 客户端归约渲染。
 *
 * 【前后端边界：本文件只做五件事】
 *   · 取目录：useCatalog('a2ui') → GET /api/catalog，拿到示例问题 / 案例库 / 端点清单；
 *   · 提问：POST /api/agent/run（output=turn, scope=a2ui）→ { answer, messages, caseId, layer }；
 *   · 按钮动作：POST /api/agent/run（output=resume, scope=a2ui）→ 增量消息（只改数据、不重发结构）；
 *   · 归约：applyA2uiMessage 把消息折成 surface store；
 *   · 渲染：A2uiSurface 按组件白名单画界面，动作只回传「动作名 + 上下文」。
 * 关键词表、意图模板、业务数字、案例脚本、回复文案一个字都不在这里，也不在前端任何文件里。
 *
 * 【三条来路，界面完全不区分】
 *   1. 精准问题  → 后端 intents 用业务数据算文案，编码器拼出「指标 / 表单 / 图文」界面；
 *   2. 案例句子  → 后端命中岗位脚本，直接给那个岗位的界面消息（按钮还带增量回复）；
 *   3. 其余输入  → 后端基础应答，也会产出一块完整的 doc 界面，不会退回「暂无可用组件」。
 *
 * 【为什么是「多轮对话」而不是「一块界面 + 一个历史下拉」】
 * 真实项目里每一次提问都产出一个独立的界面单元（surface），
 * 它们是同一条对话里的先后回答 —— 所以界面上就是「一问一答」的气泡流，
 * 而不是「换一块板子」。用户往上翻能回看之前生成的界面。
 *
 * 【换真后端】把标题栏「开发者选项」里的回答来源从「本地规则（离线）」切到具体端点即可走真流式
 * （SSE / NDJSON / JSON / 文本，由 agentClient 判别形态）；换成 https 地址时连 mock 注入都不用。
 * 渲染这半边、归约器、白名单一行都不用改。
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  Button, Collapse, Drawer, Empty, Popover, Skeleton, Space, Switch, Tag, Tooltip, Typography, message,
} from 'antd'
import { EyeInvisibleOutlined, EyeOutlined, SettingOutlined, SlidersOutlined } from '@ant-design/icons'
import { A2uiSurface } from '@/features/agent-ui/frontend/views/A2uiSurface.jsx'
import { CodeBlock } from '@/features/agent-ui/frontend/views/CodeBlock.jsx'
import { TraceControl } from '@/features/agent-ui/frontend/views/TraceControl.jsx'
import { ConversationSidebar } from '@/features/agent-ui/frontend/views/ConversationSidebar.jsx'
import { ChatShell } from '@/features/agent-ui/frontend/views/chat/ChatShell.jsx'
import { ChatBubble } from '@/features/agent-ui/frontend/views/chat/ChatBubble.jsx'
import { ChatComposer } from '@/features/agent-ui/frontend/views/chat/ChatComposer.jsx'
import { ChatSuggestions } from '@/features/agent-ui/frontend/views/chat/ChatSuggestions.jsx'
import { ChatDevPanel } from '@/features/agent-ui/frontend/views/chat/ChatDevPanel.jsx'
import { ChatHistoryTurn } from '@/features/agent-ui/frontend/views/chat/ChatHistoryTurn.jsx'
import { CopyableText } from '@/features/agent-ui/frontend/views/chat/CopyableText.jsx'
import { applyA2uiMessage, createSurfaceStore, pickSurface } from '@/features/agent-ui/frontend/protocol/a2uiMessages.js'
import { createAgentClient, describeFormat, isMockEndpoint } from '@/features/agent-ui/frontend/client/agentClient.js'
import { getMockFetch } from '@/features/agent-ui/shared/runtime.js'
import { traceLine } from '@/features/agent-ui/shared/trace.js'
import { useCatalog } from '@/features/agent-ui/frontend/hooks/useCatalog.js'
import { useConversations } from '@/features/agent-ui/frontend/hooks/useConversations.js'
import { createDefaultTurnClient } from '@/features/agent-ui/frontend/client/turnClient.js'
import { useAgentTrace } from '@/features/agent-ui/frontend/hooks/useAgentTrace.js'
import { useAgentThread } from '@/features/agent-ui/frontend/hooks/useAgentThread.js'
import { copyText } from '@components/Utils/download.js'

const { Text, Paragraph } = Typography

/**
 * Agent 头像：方块渐变字母，比图标更像产品里的「助手」。
 * @returns {JSX.Element} 头像
 */
function AgentGlyph() {
  return <span className="a2ui-chat__glyph">{'AI'}</span>
}

/**
 * 对话式生成面板。
 * @param {object} props
 * @param {object|null} [props.chatRequest] 外部塞进来的一句话 { id, text }（案例库「在对话中提问」用）
 * @returns {JSX.Element} 面板
 */
export default function ChatPanel({ chatRequest }) {
  const [draft, setDraft] = useState('')
  const [turns, setTurns] = useState([])
  const [activeId, setActiveId] = useState(null)
  const [pending, setPending] = useState(false)
  /* 每轮已处理的动作：key = 轮次 id，value = 动作名数组。
     闭环状态可见 —— 点过的动作变灰标「已处理」，切回历史轮次也保留，不重复提交。 */
  const [handledByTurn, setHandledByTurn] = useState({})
  const [clientLog, setClientLog] = useState([])
  /* 'local' = 本地规则（离线），走 POST /api/agent/run；其余值是具体流式端点 */
  const [source, setSource] = useState('local')
  /* 页面内容全部来自目录接口；业务数字由后端 Agent 自己查库，前端既不取数也不算数 */
  const { catalog, endpoints } = useCatalog('a2ui')
  /* 会话列表：历史会话、新建、切换、重命名、删除（数据全部来自会话中心接口） */
  const conversations = useConversations({ scope: 'a2ui' })
  /* 单独取出 markDirty：它是稳定的 useCallback，直接放进 ask 的依赖里不会让 ask 变形
     （ask 必须稳定 —— 案例库投递口那个 effect 依赖它） */
  const { markDirty } = conversations
  /* console 开关的状态在容器 hook 里，视图只负责画两个 Switch */
  const trace = useAgentTrace()
  /* 会话线程 id：由后端下发，前端只保管不自己造（多轮靠它串联上下文） */
  const { ensureThread, adoptThread, threadId, resetThread, switchThread: switchToThread } = useAgentThread('a2ui')
  const seqRef = useRef(0)
  const logRef = useRef(0)
  const streamRef = useRef(null)
  const reqRef = useRef(0)
  /* 完整历史记录的抽屉：点侧栏的「查看完整记录」打开 */
  const [historyOpen, setHistoryOpen] = useState(false)
  const [historyData, setHistoryData] = useState(null)
  /* 回填的历史轮次：切回历史会话时把那场对话渲染出来（不是空白） */
  const [historyTurns, setHistoryTurns] = useState([])
  /* 用户是否离开了底部：离开才显示「回到底部」按钮 */
  const [atBottom, setAtBottom] = useState(true)
  /* 显示选项：真实产品默认只给结果，三类技术信息各自可开。
     · 过程 —— 命中了哪层、后端按什么形态回的、消息计数；
     · 解释 —— 上下文继承提示、协议不匹配说明；
     · surface —— 界面单元标识与原始消息 JSONL。 */
  const [showProcess, setShowProcess] = useState(false)
  const [showExplanations, setShowExplanations] = useState(false)
  const [showSurface, setShowSurface] = useState(false)
  /* 表单字段覆盖表：key = 轮次 id，value = { 字段路径: 用户输入值 }。
     用户改表单时只更新这里，store 的 useMemo 会把它们合并进 dataModel 再渲染 ——
     这是「表单能输入」的关键：A2uiSurface 的输入框是受控组件，值来自 dataModel。 */
  const [formValuesByTurn, setFormValuesByTurn] = useState({})
  /* ask 必须保持稳定（案例库投递口的 effect 依赖它），所以来源走 ref 而不是依赖项 */
  const sourceRef = useRef(source)
  useEffect(() => {
    sourceRef.current = source
  }, [source])

  /**
   * 每一轮各自归约成一份 store。
   *
   * 为什么按轮次分开：每次提问都产出**独立的界面单元**，前面的 surface 不能被后面的覆盖。
   * 以前只有「当前轮」有 store，于是历史界面只能退化成一行标签；现在每轮都保留自己的
   * store，对话流里就能像真项目那样一路往下翻看每一块生成的界面。
   *
   * @param {object} turn 轮次
   * @returns {object} 该轮的 surface store
   */
  const buildStore = useCallback((turn) => {
    if (!turn) return createSurfaceStore()
    const base = turn.messages.reduce((acc, f) => applyA2uiMessage(acc, f.msg), createSurfaceStore())
    /* 把用户改过的字段合并进 dataModel：受控输入框才能显示你输入的内容，
       否则每次重渲染都从接口下发的原始 dataModel 取值，输入被「还原」成初始值（表单无法使用）。 */
    const sid = Object.keys(base.surfaces)[0]
    const overrides = formValuesByTurn[turn.id] || {}
    if (sid && Object.keys(overrides).length) {
      let next = base
      for (const [path, value] of Object.entries(overrides)) {
        next = applyA2uiMessage(next, { dataModelUpdate: { surfaceId: sid, path, value } })
      }
      return next
    }
    return base
  }, [formValuesByTurn])

  /* 全部轮次的 store 一次算好：渲染时只查表 */
  const storesByTurn = useMemo(() => {
    const map = {}
    for (const turn of turns) map[turn.id] = buildStore(turn)
    return map
  }, [turns, buildStore])

  /**
   * 提问：把这句话 POST 给后端，回来多少条界面消息就渲染多少条。
   * 只接受显式传入的句子 —— 不读 draft，这样它才能是一个稳定的 useCallback
   * （案例库投递口那个 effect 依赖它，不稳定就会反复触发）。
   * @param {string} text 输入
   * @returns {void}
   */
  const ask = useCallback((text) => {
    const input = String(text || '').trim()
    if (!input || pending) return
    { const _t = traceLine('F', `⓪ [输入框] 用户输入一句话：${input}`); if (_t) console.log(..._t) }
    seqRef.current += 1
    const n = seqRef.current
    const turnId = `turn_${n}`
    setDraft('')
    setClientLog([])
    setActiveId(turnId)
    setPending(true)
    /* 开始新一轮 → 回填的历史让位（新的对话接在后面，不是替换掉过去） */
    setHistoryTurns([])
    { const _t = traceLine('F', `   进入加载态：先建一个 streaming 轮次，等接口回来再填消息（真实加载态，不是假 loading）`); if (_t) console.log(..._t) }

    /* 先建一个「等待中」轮次：接口回来再填消息，界面看到的就是真实的加载态 */
    setTurns((prev) => [...prev, {
      id: turnId, text: input, answer: null, messages: [], caseId: null, layer: null,
      remote: sourceRef.current !== 'local', status: 'streaming',
      format: null, error: null, count: 0,
    }])

    const finish = (patch) => {
      setTurns((prev) => prev.map((turn) => (turn.id === turnId ? { ...turn, ...patch } : turn)))
    }

    /* 本轮落定后刷新侧栏：服务端的会话表已经变了（标题、轮次数） */
    const settle = () => { markDirty() }

    /* ---------- 路径 A：选了具体端点 → 真流式链路（内容协商 + 形态判别） ---------- */
    const remote = sourceRef.current
    if (remote !== 'local') {
      const client = createAgentClient({
        url: remote,
        ...(isMockEndpoint(remote) ? { fetchImpl: getMockFetch() } : {}),
      })
      ensureThread().then((threadId) => client.send({ input, output: 'a2ui', threadId })).then((res) => {
        finish({
          answer: res.answer,
          /* messageList 是原始消息，界面按帧回放要用它（store 是归约结果，还原不回去） */
          messages: (res.messageList || []).map((msg) => ({ msg })),
          status: res.ok ? 'done' : 'error',
          format: res.format,
          error: res.error,
          count: res.messages,
        })
        settle()
      }).catch((err) => {
        finish({ status: 'error', error: err?.message || String(err) })
        settle()
      }).finally(() => setPending(false))
      return
    }

    /* ---------- 路径 B：本地规则（离线）→ 一次 POST 拿完整回合 ---------- */
    { const _t = traceLine('F', `① [前端·进入默认 Agent 路径] createDefaultTurnClient().ask({input, scope:'a2ui', ...}) —— POST 的请求从这里开始发起`); if (_t) console.log(..._t) }
    ensureThread().then((threadId) => createDefaultTurnClient().ask({
      input,
      scope: 'a2ui',
      threadId,
      /* surfaceId（界面单元的身份）由服务端分配：它会出现在 beginRendering 里，
         前端从渲染出来的 surface 上读回来，不自己编一个 */
      runId: '',
      surfaceId: '',
    })).then((res) => {
      if (!res.ok) {
        finish({ status: 'error', error: res.error })
        settle()
        return
      }
      /* 服务端回传的是权威会话 id（客户端带来的可能已过期），以它为准 */
      if (res.data?.threadId) adoptThread(res.data.threadId)
      { const _t = traceLine('F', `⑥ [前端·Promise 兑现] post() 返回 { ok, status, data }，下面取出后端返回的数据并写入 state`); if (_t) console.log(..._t) }
      const turn = res.data
      { const _t = traceLine('F', `   ⑥→ 取出返回数据：const turn = res.data（后端返回的对象从这里取出，上一步 ④ 已打印它的完整内容）`, turn); if (_t) console.log(..._t) }
      finish({
        answer: turn.answer,
        messages: turn.messages || [],
        caseId: turn.caseId || null,
        layer: turn.layer || null,
        followups: turn.followups || [],
        status: 'done',
        error: null,
      })
      settle()
      { const _t = traceLine('F', `   ⑥↘ 数据被使用：finish(...) → setTurns(state) → A2uiSurface 按白名单渲染（动作只回传名字，FE-07；归约由 store 的 useMemo 用 applyA2uiMessage 完成）`, {
        layer: turn.layer,
        caseId: turn.caseId,
        messages: (turn.messages || []).length,
      }); if (_t) console.log(..._t) }
    }).catch((err) => {
      finish({ status: 'error', error: err?.message || String(err) })
      settle()
    }).finally(() => setPending(false))
  }, [pending, ensureThread, adoptThread, markDirty])

  /* 案例库点「在对话中提问」：把这句话当成一次真实输入，并把面板滚进视野 */
  useEffect(() => {
    if (!chatRequest || chatRequest.id === reqRef.current) return
    reqRef.current = chatRequest.id
    ask(chatRequest.text)
    streamRef.current?.closest('.chat-shell')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }, [chatRequest, ask])

  /** 滚动时判断用户是否仍在底部附近（离开则停止跟随） */
  const handleScroll = () => {
    const el = streamRef.current
    if (!el) return
    setAtBottom(el.scrollHeight - el.scrollTop - el.clientHeight < 120)
  }

  /** 回到底部：把消息区滚到最新 */
  const jumpToEnd = () => {
    const el = streamRef.current
    if (!el) return
    el.scrollTop = el.scrollHeight
    setAtBottom(true)
  }

  /**
   * 记一条「客户端 → Agent」动作日志。
   * @param {string} name 动作名
   * @param {object} extra 附加字段（path / value / context）
   * @returns {void}
   */
  const logAction = (name, extra) => {
    logRef.current += 1
    setClientLog((prev) => [{ key: `log_${logRef.current}`, name, ...extra }, ...prev].slice(0, 8))
  }

  /**
   * 按钮动作：把「动作名 + 用户填的值」回传服务端，拿回执增量。
   * 前端不判断动作类别、不写回执文案 —— 案例预录优先、通用闭环兜底都在后端。
   * 「复制」是纯端侧动作，本地完成即可，不走网络。
   *
   * @param {string} turnId 触发动作的轮次 id（多轮并存时要知道是哪一轮）
   * @param {object} payload 动作载荷 { name, context }
   * @returns {Promise<void>} 无
   */
  const handleAction = async (turnId, payload) => {
    const { name, context } = payload || {}
    logAction(name, { context })
    if (name === 'copy_text') {
      copyText(context?.text || '').then((ok) => {
        if (ok) message.success('文案已复制')
        else message.warning('复制失败，请手动选中')
      })
      return
    }
    /* 没有 surface 说明这一轮还没渲染完，没有可回执的界面单元 */
    const turnSurface = pickSurface(storesByTurn[turnId])
    if (!turnSurface?.id) {
      message.warning('界面加载中，请稍后再操作')
      return
    }
    /* 同一动作在同一轮里不重复提交：闭环状态由 handledByTurn 持有 */
    if ((handledByTurn[turnId] || []).includes(name)) {
      message.info(`「${name}」本轮已处理`)
      return
    }
    { const _t = traceLine('F', `⑦ 按钮动作回传：${name}（动作名 + 用户填的值送回服务端，服务端决定补什么，BE-05/HITL）`, {
      caseId: turns.find((t) => t.id === turnId)?.caseId || null,
      decision: name,
      surfaceId: turnSurface.id,
      context,
    }); if (_t) console.log(..._t) }
    /* 立刻给一个可见回执，避免网络往返期间「点了像没反应」 */
    message.info(`已收到「${name}」，正在生成回执…`, 1.2)
    try {
      const threadId = await ensureThread()
      const res = await createDefaultTurnClient().resume({
        caseId: turns.find((t) => t.id === turnId)?.caseId || undefined,
        decision: name,
        scope: 'a2ui',
        threadId,
        surfaceId: turnSurface.id,
        context: context || {},
      })
      const extra = res.ok ? (res.data.messages || []) : []
      if (extra.length === 0) {
        message.warning(res.error || '这次动作没有生成回执，请重试')
        return
      }
      setTurns((prev) => prev.map((turn) => (
        turn.id === turnId ? { ...turn, messages: [...turn.messages, ...extra] } : turn
      )))
      setHandledByTurn((prev) => ({
        ...prev, [turnId]: [...(prev[turnId] || []), name],
      }))
    } catch (err) {
      message.error(`动作回传失败：${err?.message || err}`)
    }
  }

  /**
   * 表单字段变更：写回本轮的覆盖表，受控输入框才能显示用户输入的内容。
   * @param {string} turnId 轮次 id
   * @param {string} path 字段路径
   * @param {any} value 新值
   * @returns {void}
   */
  const handleFieldChange = (turnId, path, value) => {
    if (!path) return
    logAction('dataModelChange', { path, value })
    setFormValuesByTurn((prev) => ({
      ...prev,
      [turnId]: { ...(prev[turnId] || {}), [path]: value },
    }))
  }

  const endpointInfo = endpoints.find((item) => item.url === source) || null
  /* 当前会话的标题：取侧栏列表里那条（服务端算的），没有就退回页面主题 */
  const currentSession = conversations.sessions.find((s) => s.threadId === threadId) || null
  const currentTitle = currentSession?.title || '对话式生成'

  /** 新建对话：向后端要一段新会话，界面上的旧 surface 一并清掉 */
  const handleCreate = async () => {
    setTurns([])
    setActiveId(null)
    setHandledByTurn({})
    setFormValuesByTurn({})
    setClientLog([])
    setHistoryTurns([])
    /* 等后端真发下新 id 再刷列表：新会话在服务端登记好之前，列表里看不到它 */
    await resetThread()
    conversations.markDirty()
    message.success('已新建对话')
  }

  /** 切换到某段历史会话：换 id + 把当时的对话回填出来 */
  const handleSelect = async (id) => {
    setTurns([])
    setActiveId(null)
    setHandledByTurn({})
    setFormValuesByTurn({})
    setClientLog([])
    switchToThread(id)
    /* 回填历史：真实产品切回会话看到的是当时那场对话，不是空白 */
    const data = await conversations.loadHistory(id)
    setHistoryTurns(Array.isArray(data?.history) ? data.history : [])
  }

  /** 重命名一段会话 */
  const handleRename = async (id, title) => {
    const done = await conversations.rename(id, title)
    if (done) message.success('已重命名')
  }

  /** 删除一段会话；删的是当前会话时，顺手把界面清空 */
  const handleRemove = async (id) => {
    const done = await conversations.remove(id)
    if (!done) return
    if (id === threadId) {
      setTurns([])
      setActiveId(null)
      setHandledByTurn({})
      setFormValuesByTurn({})
    }
    message.success('已删除')
  }

  /** 打开某段会话的完整记录（回看历史） */
  const handleOpenHistory = async (id) => {
    const data = await conversations.loadHistory(id)
    if (!data) {
      message.warning('这段会话的记录已不可用')
      return
    }
    setHistoryData(data)
    setHistoryOpen(true)
  }

  /* 示例建议：只在还没有对话时出现，有对话后让位给消息流 */
  /* 预置问题分组：**空状态引导卡与开发者选项共用同一份**。
     两边分类完全一致，用户在引导卡看到「实战案例」这一组，
     在开发者选项里也能找到同一组 —— 不会出现「两边分类不一样」的割裂感。
     实战案例传整个对象（显示短标题「报销 · 差旅费用填报」，提问用完整问句）。 */
  const suggestionGroups = [
    { label: '示例输入', items: catalog.intentExamples },
    { label: '实战案例（点一句直接生成）', items: catalog.workCases },
    { label: '随便问（基础应答）', items: catalog.generalExamples },
  ]

  /* 开发者面板：端点选择与 console 开关都收在这里，不占主视觉 */
  const devPanel = (
    <div className="chat-dev">
      <div className="chat-dev__group">
        <div className="chat-dev__label">{'回答来源'}</div>
        <Space direction="vertical" size={4} style={{ width: '100%' }}>
          {endpointInfo ? (
            <div className="chat-dev__hint">{`${endpointInfo.url} · ${endpointInfo.desc}`}</div>
          ) : null}
          <Space size={6} wrap>
            {[
              { value: 'local', label: '本地规则（离线）' },
              ...endpoints.filter((item) => item.menu !== false).map((item) => ({ value: item.url, label: item.zh })),
            ].map((opt) => (
              <Button
                key={opt.value}
                size="small"
                type={source === opt.value ? 'primary' : 'default'}
                onClick={() => setSource(opt.value)}
              >
                {opt.label}
              </Button>
            ))}
          </Space>
        </Space>
      </div>
      <div className="chat-dev__group">
        <div className="chat-dev__label">{'Console 追踪'}</div>
        <TraceControl frontend={trace.frontend} backend={trace.backend} onChange={trace.set} />
      </div>
      {/* 「试试这样问」整套也放进开发者选项：对话进行中也能随时调起任意一条 */}
      <ChatDevPanel
        groups={suggestionGroups}
        disabled={pending}
        onPick={(text) => { ask(text) }}
      />
      {clientLog.length > 0 ? (
        <div className="chat-dev__group">
          <div className="chat-dev__label">{'客户端动作日志'}</div>
          <div className="a2ui-clientlog">
            {clientLog.map((item) => (
              <div key={item.key} className="a2ui-clientlog__row">
                <Tag color="geekblue">{item.name}</Tag>
                <code>
                  {item.path ? `${item.path} = ${JSON.stringify(item.value)}` : JSON.stringify(item.context || {})}
                </code>
              </div>
            ))}
          </div>
        </div>
      ) : null}
      <div className="chat-dev__hint">
        {'调试用的端点切换、console 开关与动作日志都收在这里，默认收起，不干扰主界面。'}
      </div>
    </div>
  )

  return (
    <div className="agent-workbench">
      <ConversationSidebar
        sessions={conversations.sessions}
        activeId={threadId || null}
        loading={conversations.loading}
        onSelect={handleSelect}
        onCreate={handleCreate}
        onRename={handleRename}
        onRemove={handleRemove}
        onOpenHistory={handleOpenHistory}
      />

      <div className="agent-workbench__main">
        <ChatShell
          className="a2ui-chat__shell"
          icon={<AgentGlyph />}
          title={currentTitle}
          badge={turns.length ? `${turns.length} 轮` : null}
          bodyRef={streamRef}
          onScroll={handleScroll}
          showJumpToEnd={!atBottom}
          onJumpToEnd={jumpToEnd}
          subtitle={(
            <>
              {showSurface && threadId ? `会话 ${threadId}` : (threadId ? '对话进行中' : '尚未开始对话')}
              {showExplanations && source !== 'local' ? ` · 已切到 ${endpointInfo?.zh || '自定义端点'}` : ''}
            </>
          )}
          actions={(
            <>
              {/* 关键数据 / 处理过程 快捷切换：真实产品默认只给结果 */}
              <Tooltip title={showProcess ? '只看关键结果' : '显示处理过程'}>
                <Button
                  size="small"
                  type="text"
                  icon={showProcess ? <EyeInvisibleOutlined /> : <EyeOutlined />}
                  onClick={() => setShowProcess((prev) => !prev)}
                  aria-label={showProcess ? '只看关键结果' : '显示处理过程'}
                />
              </Tooltip>
              {/* 显示选项：技术解释 / surface 也要能单独选择隐藏 */}
              <Popover
                content={(
                  <div className="chat-display-options">
                    <Space direction="vertical" size={10}>
                      <Space size={8}>
                        <Switch size="small" checked={showProcess} onChange={setShowProcess} aria-label="显示处理过程" />
                        <Text>{'处理过程'}</Text>
                      </Space>
                      <Space size={8}>
                        <Switch size="small" checked={showExplanations} onChange={setShowExplanations} aria-label="显示技术解释" />
                        <Text>{'技术解释'}</Text>
                      </Space>
                      <Space size={8}>
                        <Switch size="small" checked={showSurface} onChange={setShowSurface} aria-label="显示 surface 标识" />
                        <Text>{'surface 标识'}</Text>
                      </Space>
                    </Space>
                  </div>
                )}
                title={'显示选项'}
                trigger="click"
                placement="bottomRight"
              >
                <Tooltip title={'显示选项'}>
                  <Button size="small" type="text" icon={<SlidersOutlined />} aria-label={'显示选项'} />
                </Tooltip>
              </Popover>
              <Popover
                content={devPanel}
                title={'开发者选项'}
                trigger="click"
                placement="bottomRight"
              >
                <Tooltip title={'开发者选项'}>
                  <Button size="small" type="text" icon={<SettingOutlined />} />
                </Tooltip>
              </Popover>
            </>
          )}
          footer={(
            <ChatComposer
              value={draft}
              onChange={setDraft}
              onSend={ask}
              disabled={pending}
              loading={pending}
              placeholder={catalog.inputPlaceholder ? `试着说：${catalog.inputPlaceholder}` : '输入你的问题'}
              sendLabel={'生成界面'}
              hint={(
                <>
                  <span>{'Enter 发送 · Shift+Enter 换行'}</span>
                  {source !== 'local' ? <span>{`当前后端：${endpointInfo?.zh || source}`}</span> : null}
                </>
              )}
            />
          )}
        >
          <div className="a2ui-chat__stream">
            {/* 回填的历史轮次：切回会话时显示当时那场对话 */}
            {historyTurns.map((item, i) => (
              <ChatHistoryTurn
                key={`h_${i}`}
                item={item}
                showProcess={showProcess}
                showExplanations={showExplanations}
                showSurface={showSurface}
              />
            ))}

            {turns.length === 0 ? (
              <>
                {historyTurns.length === 0 ? (
                  <>
                    <div className="chat-empty">
                      <div className="chat-empty__icon"><AgentGlyph /></div>
                      <div className="chat-empty__title">{'开始一个新对话'}</div>
                      <div className="chat-empty__desc">
                        {'输入一句话，Agent 自己决定界面由哪些组件组成，每次提问生成一个独立的界面单元。'}
                      </div>
                    </div>
                    <ChatSuggestions
                      groups={suggestionGroups}
                      onPick={ask}
                      disabled={pending}
                    />
                  </>
                ) : null}
              </>
            ) : null}

            {turns.map((turn) => {
              const turnStore = storesByTurn[turn.id]
              const turnSurface = turnStore ? pickSurface(turnStore) : null
              const done = (handledByTurn[turn.id] || [])
              const jsonl = turn.messages.map((f) => JSON.stringify(f.msg)).join('\n')
              return (
                <div
                  key={turn.id}
                  className={`a2ui-chat__turn${turn.id === activeId ? ' is-current' : ''}`}
                  onClick={() => setActiveId(turn.id)}
                >
                  <ChatBubble role="user" text={turn.text} copyable />

                  <ChatBubble
                    role="assistant"
                    copyable
                    exportable
                    exportName={`chat-${turn.id}`}
                    typing={turn.status === 'streaming'}
                    typingText={'正在生成界面…'}
                    meta={(
                      <>
                        {/* 以下都是「过程信息」：命中了哪层、后端按什么形态回的、一共几条消息。
                            真实产品只给结果，这些收进开关后面。 */}
                        {showProcess ? (
                          <>
                            {turn.answer?.intent?.zh ? <Tag color="blue">{turn.answer.intent.zh}</Tag> : null}
                            {turn.layer ? <Tag color="cyan">{`layer · ${turn.layer}`}</Tag> : null}
                            {turn.caseId ? <Tag color="geekblue">{'实战案例'}</Tag> : null}
                            {turn.remote && turn.format ? (
                              <Tag color="geekblue">{describeFormat(turn.format)}</Tag>
                            ) : null}
                          </>
                        ) : null}
                        <Text type="secondary" className="a2ui-demo__hint">
                          {turn.status === 'streaming'
                            ? '等待后端…'
                            : (showProcess ? `${turn.messages.length} 条消息` : '已完成')}
                        </Text>
                      </>
                    )}
                  >
                    {/* 上下文继承：解释性提示，收在「显示选项」后 —— 真实产品默认不解释内部路由 */}
                    {showExplanations && turn.answer?.context?.followUp ? (
                      <div className="agui-chat__context">
                        <Tag color="purple">{`承接 · ${turn.answer.context.carryIntentId || '上一轮'}`}</Tag>
                        <Text type="secondary" className="agui-demo__hint">
                          {turn.answer.context.prevQuestion
                            ? `上一轮问的是「${turn.answer.context.prevQuestion}」`
                            : '这一轮沿用了上一轮的话题'}
                        </Text>
                      </div>
                    ) : null}

                    {turn.status === 'streaming' ? (
                      <Skeleton active paragraph={{ rows: 4 }} title={false} />
                    ) : (
                      <div className="a2ui-chat__surface">
                        <A2uiSurface
                          store={turnStore}
                          onAction={(payload) => handleAction(turn.id, payload)}
                          onFieldChange={(path, value) => handleFieldChange(turn.id, path, value)}
                          emptyHint={'等待 Agent 下发 surface…'}
                        />
                      </div>
                    )}

                    {/* 后续动作：后端随每轮下发统一候选，前端只渲染 label 并回传 name。
                        这样表单 / 看板 / 图文任何界面都有一致的闭环入口，不再「一次性回复」。 */}
                    {turn.followups?.length ? (
                      <div className="a2ui-chat__examples">
                        <Text type="secondary" className="a2ui-demo__hint">{'接下来可以做'}</Text>
                        <Space size={6} wrap>
                          {turn.followups.map((f) => {
                            const isDone = done.includes(f.name)
                            return (
                              <Button
                                key={f.name}
                                size="small"
                                disabled={isDone}
                                onClick={() => {
                                  /* 把当前 dataModel 里的表单值作为 context 回传：用户改过的杯型 / 甜度才算数 */
                                  const ctx = {}
                                  const dm = turnStore?.surfaces?.[turnSurface?.id]?.dataModel || {}
                                  for (const map of Object.values(dm)) {
                                    if (!map || typeof map !== 'object') continue
                                    for (const [key, value] of Object.entries(map)) {
                                      if (value !== '' && value != null && typeof value !== 'object') ctx[key] = value
                                    }
                                  }
                                  handleAction(turn.id, { name: f.name, context: ctx })
                                }}
                              >
                                {isDone ? `${f.label} · 已处理` : f.label}
                              </Button>
                            )
                          })}
                        </Space>
                      </div>
                    ) : null}

                    {turn.error ? (
                      <Paragraph type="danger" className="a2ui-demo__hint" style={{ margin: 0 }}>
                        {turn.error}
                      </Paragraph>
                    ) : null}

                    {/* 协议不匹配说明：排障信息，收在「技术解释」开关后 */}
                    {showExplanations && turn.remote && turn.status === 'done' && turn.messages.length === 0 ? (
                      <Paragraph type="secondary" className="a2ui-demo__hint" style={{ margin: 0 }}>
                        {`这个端点回的是 ${turn.count || 0} 条事件流，本页只渲染界面消息，所以这里是空的。到 /ag-ui-cases 页选同一个端点就能看到完整过程。`}
                      </Paragraph>
                    ) : null}

                    {/* 原始消息（含 surface 标识）：默认收起，打开「显示 surface 标识」才出现 */}
                    {showSurface && turn.messages.length ? (
                      <Collapse
                        size="small"
                        ghost
                        items={[{
                          key: 'json',
                          label: (
                            <Space size={6}>
                              <Tag color="blue">{`surface · ${turnSurface?.id || '—'}`}</Tag>
                              <Text type="secondary" className="a2ui-demo__hint">
                                {`本轮 ${turn.messages.length} 条消息`}
                              </Text>
                            </Space>
                          ),
                          children: <CodeBlock title="answer.jsonl" maxHeight={220} code={jsonl} />,
                        }]}
                      />
                    ) : null}
                  </ChatBubble>
                </div>
              )
            })}

            {pending && turns.length === 0 ? (
              <ChatBubble role="assistant">
                <Skeleton active paragraph={{ rows: 5 }} title={false} />
              </ChatBubble>
            ) : null}
          </div>
        </ChatShell>
      </div>

      {/* 历史记录抽屉：完整回看某段会话聊过什么 */}
      <Drawer
        title={'历史记录'}
        width={480}
        open={historyOpen}
        onClose={() => setHistoryOpen(false)}
      >
        {historyData ? (
          <Space direction="vertical" size={10} style={{ width: '100%' }}>
            <Space size={6} wrap>
              <Tag color="blue">{historyData.title || '会话'}</Tag>
              <Tag>{`${historyData.history?.length || 0} 轮`}</Tag>
            </Space>
            {historyData.history?.length ? historyData.history.map((item, i) => {
              /* 历史正文可能是分段数组；抽屉里拼成一段，便于整段复制 */
              const answerText = Array.isArray(item.answerText) && item.answerText.length
                ? item.answerText.join('\n')
                : (item.answer || '')
              return (
                <div key={i} className="a2ui-chat__historyrow">
                  <div className="a2ui-chat__historyq">
                    <Tag color="geekblue">{'问'}</Tag>
                    <CopyableText text={item.question || ''} label="复制当时的提问" />
                  </div>
                  <div className="a2ui-chat__historya">
                    <Tag color="cyan">{'答'}</Tag>
                    <CopyableText text={answerText} type="secondary" label="复制当时的答复" />
                  </div>
                  {showProcess && item.layer ? (
                    <Space size={4} wrap>
                      <Tag>{`layer · ${item.layer}`}</Tag>
                      {item.intent ? <Tag color="blue">{item.intent}</Tag> : null}
                      {item.caseId ? <Tag color="geekblue">{item.caseId}</Tag> : null}
                    </Space>
                  ) : null}
                </div>
              )
            }) : (
              <Empty
                image={Empty.PRESENTED_IMAGE_SIMPLE}
                description={<Text type="secondary">{'这段会话还没有记录'}</Text>}
              />
            )}
          </Space>
        ) : (
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description={<Text type="secondary">{'加载中…'}</Text>}
          />
        )}
      </Drawer>
    </div>
  )
}
