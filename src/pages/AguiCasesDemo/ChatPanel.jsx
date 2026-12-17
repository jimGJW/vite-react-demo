/**
 * AguiCasesDemo/ChatPanel.jsx · 对话式问答（输入一句话 → 事件流回答）
 * ===============================================================
 * 协议流程页 /ag-ui 的「自动播放」讲的是协议形状；本页（/ag-ui-cases）讲的是**真实用法**：
 * 用户输入 → 后端产出答案 → 事件流逐条推过来 → 界面自己长出来。
 *
 * 回答可以来自三个地方（界面完全不区分来源，因为归约器是同一个）：
 * 三层路由（案例 / 精准意图 / 基础应答）全在 backend/agent 里跑，
 * 页面只负责把用户那句话 POST 出去、把返回的帧表逐条归约、把界面画出来。
 * 右上角的「回答来源」选择器切的是后端端点：默认 POST /api/agent/run 拿完整回合，
 * 选具体端点则走 SSE / NDJSON / JSON / 纯文本的流式链路（fetch + ReadableStream）。
 * 本文件里没有任何关键词表、业务数字、案例脚本或文案模板。
 *
 * 【三段式工作台布局】
 *   顶部：历史会话弹框入口（列表 / 新建 / 切换 / 重命名 / 删除 / 查看完整记录）
 *   右侧：聊天窗口（头部 + 可滚动消息流 + 底部固定输入区）
 *   切换会话时，对话区会清空 —— 旧对话属于旧会话，不该留在新会话上方。
 *
 * 【为什么要做成「聊天产品」的样子】
 * 事件流的技术细节（帧序、工具参数、命中层）不该占据主视觉：
 * 它们收进气泡里的内嵌卡片，界面层面只保留「我说了一句 → 它答了一段」的对话感。
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  Button, Drawer, Empty, Popover, Space, Switch, Tag, Tooltip, Typography, message,
} from 'antd'
import {
  AppstoreOutlined, DeleteOutlined, DownloadOutlined, EyeInvisibleOutlined, EyeOutlined,
  HistoryOutlined, PauseCircleOutlined, PlayCircleOutlined, PlusOutlined, SettingOutlined,
  SlidersOutlined, StarFilled, StarOutlined,
} from '@ant-design/icons'
import BackendToolsButton from '@components/BackendToolsButton/index.jsx'
import { ArtifactView } from '@/features/agent-ui/frontend/views/ArtifactView.jsx'
import { TraceControl } from '@/features/agent-ui/frontend/views/TraceControl.jsx'
import { HistoryModal } from '@/features/agent-ui/frontend/views/HistoryModal.jsx'
import { ChatShell } from '@/features/agent-ui/frontend/views/chat/ChatShell.jsx'
import { ChatBubble } from '@/features/agent-ui/frontend/views/chat/ChatBubble.jsx'
import { ChatComposer } from '@/features/agent-ui/frontend/views/chat/ChatComposer.jsx'
import { ChatSuggestions } from '@/features/agent-ui/frontend/views/chat/ChatSuggestions.jsx'
import { ChatDevPanel } from '@/features/agent-ui/frontend/views/chat/ChatDevPanel.jsx'
import QuickToolsPanel from '@/features/agent-ui/frontend/views/chat/QuickToolsPanel.jsx'
import DigestButton from '@/features/agent-ui/frontend/views/chat/DigestButton.jsx'
import { ChatHistoryTurn } from '@/features/agent-ui/frontend/views/chat/ChatHistoryTurn.jsx'
import { pickRouteArtifact } from '@/features/agent-ui/frontend/views/chat/projectTurn.js'
import { CopyableText } from '@/features/agent-ui/frontend/views/chat/CopyableText.jsx'
import { ToolResultCard } from '@/features/agent-ui/frontend/views/chat/ToolResultCard.jsx'
import FeatureDemoCard from '@/features/agent-ui/frontend/views/FeatureDemoCard.jsx'
import TokenUsageTag from '@/features/agent-ui/frontend/views/TokenUsageTag.jsx'
import { MessageActions } from '@/features/agent-ui/frontend/views/chat/MessageActions.jsx'
import { ScenarioPresets } from '@/features/agent-ui/frontend/views/chat/ScenarioPresets.jsx'
import { CommandPalette } from '@/features/agent-ui/frontend/views/chat/CommandPalette.jsx'
import { buildScenarioGroups } from '@/features/agent-ui/frontend/views/chat/scenarioPresets.js'
import { buildTimelineBlocks } from '@/features/agent-ui/frontend/protocol/aguiTimeline.js'
import { describeFormat } from '@/features/agent-ui/frontend/client/agentClient.js'
import { toggleFeedback, readAllFeedback } from '@/features/agent-ui/frontend/client/messageFeedback.js'
import { useCatalog } from '@/features/agent-ui/frontend/hooks/useCatalog.js'
import { useConversations } from '@/features/agent-ui/frontend/hooks/useConversations.js'
import { useQuickTools } from '@/features/agent-ui/frontend/hooks/useQuickTools.js'
import { useAgUiChat } from '@/features/agent-ui/frontend/hooks/useAgUiChat.js'
import { useSessionMeta } from '@/features/agent-ui/frontend/hooks/useSessionMeta.js'
import { buildDigest } from '@/features/agent-ui/frontend/views/chat/conversationDigest.js'
import { downloadBlob } from '@components/Utils/download.js'
import { useAgentTrace } from '@/features/agent-ui/frontend/hooks/useAgentTrace.js'
import { useAutoScroll } from '@/components/ChatBot/useAutoScroll.js'

/**
 * 说清 Agent「正在做什么」。
 *
 * 【为什么需要】
 * 点完发送到出结果之间有个空窗。真实产品这时要告诉用户系统在忙什么，
 * 否则用户以为按钮没点上（气泡空着最容易误判成「没反应」）。
 * 这里从已播放的事件里读出最近的步骤名 —— 不是编的，是真的在做的事。
 *
 * @param {object} turn 轮次数据
 * @returns {string} 说明文字
 */
function describeWorking(turn) {
  const steps = turn?.run?.steps || []
  const tools = turn?.run?.toolCalls || []
  const lastStep = [...steps].reverse().find((s) => s.status !== 'done')
  if (lastStep?.name) return `正在${lastStep.name}…`
  const running = tools.find((t) => !t.result)
  if (running?.name) return `正在调用 ${running.name}…`
  const lastDone = steps[steps.length - 1]
  if (lastDone?.name) return `正在${lastDone.name}…`
  return '正在思考…'
}

const { Text, Paragraph } = Typography

/**
 * 渲染一轮问答。
 * @param {object} props
 * @param {object} props.turn 轮次数据
 * @param {Function} props.onResolve 人工确认回调 (decision)
 * @param {boolean} [props.showProcess=false] 是否显示「处理过程」
 *   （STEP / TOOL / 事件计数 —— 这些是给开发者看的，用户只需要结果）
 * @param {boolean} [props.showExplanations=false] 是否显示技术解释
 *   （上下文继承提示、协议不匹配说明 —— 真实产品不该默认露出来）
 * @param {boolean} [props.showSurface=false] 是否显示界面单元标识
 * @returns {JSX.Element} 轮次
 */
function TurnView({
  turn, onResolve, onReask, onRegenerate, onEdit, onRate, feedback = null,
  showProcess = false, showExplanations = false, showSurface = false,
}) {
  const blocks = useMemo(() => buildTimelineBlocks(turn.log), [turn.log])
  /* 本地轮次看「帧播完了没」；远程轮次看「请求回来了没」—— 两者都没有帧表可数 */
  const finished = turn.remote
    ? turn.status !== 'streaming'
    : turn.cursor >= turn.frames.length
  /* 挂起态：最后一条是 interrupt、还没做决策、帧表也播完了 —— 这三个条件缺一不可 */
  const waiting = Boolean(turn.caseId) && !turn.decision && finished

  /* 助手这一轮说的内容：文本气泡 + 内嵌的技术卡片 */
  const textBlocks = blocks.filter((b) => b.kind === 'text')
  const cardBlocks = blocks.filter((b) => b.kind !== 'text')

  /* 【关键数据 vs 处理过程】
     真实产品里，用户要的是「结果」：答复正文、Agent 查到了什么、生成的产物、要他点的确认按钮。
     「怎么处理」—— 走了哪几步、事件有几个、命中了哪一层 —— 是给开发者看的。
     所以默认只给关键数据，过程细节收在一个开关后面。

     ⚠️ **工具调用结果属于「结果」，不属于「过程」**（11/26 修正）：
     工具返回的是 Agent 查到的**真实数据**（如「6 张票据合计 ¥2,860」），
     把它藏起来等于用户看不到 Agent 到底查出了什么 —— 那正是他要的答案。
     真正该收的是「调用的参数原文」与「一共几个事件」这类协议痕迹。 */
  /* 进度步骤（STEP）：纯提示，可收 */
  const stepBlocks = cardBlocks.filter((b) => b.kind === 'step')
  /* 工具调用：始终显示（结果数据），但完整参数 / 返回原文收进开关 */
  const toolBlocks = cardBlocks.filter((b) => b.kind === 'tool')
  /* 产物 / 人工确认 / 后续动作都属于「结果」，始终显示 */
  const resultBlocks = cardBlocks.filter((b) => b.kind !== 'step' && b.kind !== 'tool')

  return (
    <div className="agui-chat__turn">
      <ChatBubble role="user" text={turn.text} copyable />

      {/* 上下文继承：解释性提示，收在「显示选项」后 —— 真实产品默认不解释内部路由 */}
      {showExplanations && turn.answer?.context?.followUp ? (
        <div className="agui-chat__context">
          <Tag color="purple">{`承接 · ${turn.answer.context.carryIntentId || '上一轮'}`}</Tag>
          <Text type="secondary" className="agui-demo__hint">
            {turn.answer.context.prevQuestion
              ? `上一轮问的是「${turn.answer.context.prevQuestion}」`
              : '这一轮沿用了上一轮的话题'}
          </Text>
          {/* 可点追问：重发上一轮那个问题，省得用户自己再打一遍 */}
          {turn.answer.context.prevQuestion && onReask ? (
            <Button size="small" type="link" onClick={() => onReask(turn.answer.context.prevQuestion)}>
              再问一次
            </Button>
          ) : null}
        </div>
      ) : null}

      <ChatBubble
        role="assistant"
        copyable
        exportable
        exportName={`chat-${turn.id}`}
        typing={!finished && turn.status !== 'error' && !textBlocks.length}
        typingText={describeWorking(turn)}
        text={textBlocks.map((b) => {
          const msg = turn.run.messages.find((m) => m.id === b.id)
          return msg?.content || ''
        }).filter(Boolean).join('\n')}
        meta={(
          <>
            {/* 以下都是「过程信息」：命中了哪层、后端按什么形态回的、一共几个事件。
                真实产品只给结果，这些收进开关后面。 */}
            {showProcess ? (
              <>
                {turn.answer?.intent?.zh ? <Tag color="blue">{turn.answer.intent.zh}</Tag> : null}
                {/* 远程轮次把「后端按什么形态回的」直接标出来：这是接后端时最该看见的信息 */}
                {turn.remote ? (
                  <Tag color={turn.status === 'error' ? 'red' : 'cyan'}>
                    {turn.format ? describeFormat(turn.format) : '等待后端…'}
                  </Tag>
                ) : null}
                {turn.caseId ? <Tag color="geekblue">{'实战案例'}</Tag> : null}
              </>
            ) : null}
            {showSurface && turn.surfaceId ? <Tag color="cyan">{`surface · ${turn.surfaceId}`}</Tag> : null}
            {/* token 用量：优先收尾帧归约出的权威用量，未播到时用 answer.usage 兜底；
                普通提问是后端确定性估算，标「估算」如实区分。挂起轮没有用量就不渲染。 */}
            <TokenUsageTag usage={turn.run?.usage || turn.answer?.usage} />
            <Text
              type={turn.status === 'error' || turn.error ? 'danger' : 'secondary'}
              className="agui-demo__hint"
            >
              {turn.status === 'stopped'
                ? '已停止'
                : turn.status === 'error' || turn.error
                  ? (turn.error || '处理失败')
                  : finished
                    ? (showProcess
                      ? `${turn.log.length} 个事件${turn.elapsedMs != null ? ` · ${(turn.elapsedMs / 1000).toFixed(1)}s` : ''}`
                      : turn.elapsedMs != null ? `${(turn.elapsedMs / 1000).toFixed(1)}s` : '已完成')
                    : '正在生成事件流…'}
            </Text>
          </>
        )}
      >
        {/* 版本功能演示卡：answer.demo 由后端 feature-demo 层下发；
            普通轮次没有该字段，整块不渲染，零影响。 */}
        <FeatureDemoCard demo={turn.answer?.demo} />

        {/* 关键数据：产物 / 人工确认 —— 始终显示（用户要拿结果、要点按钮） */}
        {resultBlocks.map((b) => {
          if (b.kind === 'hitl') {
            return (
              <div key={b.id} className="agui-hitl">
                <div className="agui-hitl__title">{'人工确认（interrupt）'}</div>
                <div className="agui-hitl__prompt">{b.value?.prompt}</div>
                {waiting ? (
                  <Space size={8} wrap>
                    <Button type="primary" size="small" onClick={() => onResolve(turn.id, 'approve')}>
                      {b.value?.approveLabel || '确认执行'}
                    </Button>
                    <Button size="small" onClick={() => onResolve(turn.id, 'reject')}>
                      {b.value?.rejectLabel || '取消'}
                    </Button>
                  </Space>
                ) : (turn.decision || !finished) ? (
                  <Tag color={turn.decision === 'reject' ? 'orange' : 'green'}>
                    {turn.decision ? '已处理' : '执行中'}
                  </Tag>
                ) : null}
              </div>
            )
          }
          if (b.kind === 'artifact') {
            return (
              <div key={b.id} className="agui-chat__artifact">
                <div className="agui-artifacts__head">
                  <Tag color="geekblue">{b.artifact?.kind}</Tag>
                  <Text strong>{b.artifact?.title || ''}</Text>
                </div>
                <ArtifactView artifact={b.artifact} height={180} />
              </div>
            )
          }
          return null
        })}

        {/* 工具调用结果：Agent 查到的真实数据 —— 属于「结果」，始终显示。
            只给一句话摘要（调了什么、查到了什么），完整参数 / 返回原文收在开关后面。 */}
        {toolBlocks.map((b) => {
          const tool = turn.run.toolCalls.find((tc) => tc.id === b.id)
          if (!tool) return null
          return (
            <ToolResultCard
              key={b.id}
              name={tool.name}
              result={tool.result}
              showProcess={showProcess}
            />
          )
        })}

        {/* 处理过程：走了哪几步 —— 纯进度提示，默认收起，点头部开关才展开 */}
        {showProcess ? (
          <div className="agui-process">
            <div className="agui-process__head">
              <Text type="secondary" className="agui-demo__hint">{'处理过程'}</Text>
              {stepBlocks.length ? (
                <Text type="secondary" className="agui-demo__hint">
                  {`${stepBlocks.length} 项`}
                </Text>
              ) : null}
            </div>
            {stepBlocks.map((b) => {
              const done = turn.run.steps.find((s) => s.name === b.name)?.status === 'done'
              return (
                <div key={b.id} className="agui-step">
                  <Tag color={done ? 'green' : 'processing'}>{`STEP · ${b.name}`}</Tag>
                </div>
              )
            })}
          </div>
        ) : null}

        {/* 后续动作：后端随每轮统一下发，前端只画 label、回传 name。
            挂起等待人工确认时先让位给上面的 interrupt 按钮，确认完再出现 —— 一轮一入口，规律一致。 */}
        {finished && !waiting && turn.followups?.length ? (
          <div className="agui-followups">
            <Text type="secondary" className="agui-demo__hint">{'接下来可以做'}</Text>
            <Space size={6} wrap>
              {turn.followups.map((f) => {
                const done = (turn.decisions || []).includes(f.name)
                return (
                  <Button
                    key={f.name}
                    size="small"
                    type={f.name === 'submit' ? 'primary' : 'default'}
                    disabled={done}
                    onClick={() => onResolve(turn.id, f.name)}
                  >
                    {done ? `${f.label} · 已处理` : f.label}
                  </Button>
                )
              })}
            </Space>
          </div>
        ) : null}

        {/* 协议不匹配时说实话：这是排障信息，收在「技术解释」开关后 */}
        {showExplanations && turn.remote && finished && turn.log.length === 0 && !turn.error ? (
          <Paragraph type="secondary" className="agui-demo__hint agui-chat__note" style={{ margin: 0 }}>
            {`这个端点回了 ${turn.messages || 0} 条 A2UI 界面消息 —— 本页只渲染事件流，所以这里是空的。到 /a2ui-cases 页选同一个端点就能看到那块界面。`}
          </Paragraph>
        ) : null}
      </ChatBubble>

      {/* 消息级操作：只给「已落定」的轮次，生成中 / 已停止的轮次不给重生成入口 */}
      {(onRegenerate || onRate || onEdit) && finished && turn.status !== 'stopped' ? (
        <MessageActions
          text={textBlocks.map((b) => {
            const msg = turn.run.messages.find((m) => m.id === b.id)
            return msg?.content || ''
          }).filter(Boolean).join('\n')}
          feedback={feedback}
          onRate={onRate ? (value) => onRate(turn.id, value) : undefined}
          onRegenerate={onRegenerate ? () => onRegenerate(turn.id) : undefined}
          onEdit={onEdit ? (text) => onEdit(turn.id, text) : undefined}
        />
      ) : null}
    </div>
  )
}

/**
 * 对话式问答面板。
 * @param {object} props
 * @param {object|null} [props.chatRequest] 外部塞进来的一句话 { id, text }（案例库「在对话中提问」用）
 * @returns {JSX.Element} 面板
 */
export default function ChatPanel({ chatRequest }) {
  const [draft, setDraft] = useState('')
  /* 'local' = 本地规则；其余值是 mock 端点（换成真地址就是真后端，逻辑一样） */
  const [endpoint, setEndpoint] = useState('local')
  const {
    turns, active, busy, ask, resolve, pause, play, stop, reask, reset, switchThread, threadId,
  } = useAgUiChat()
  /* 消息赞踩：本地存储，轮次 id 作 key（纯函数 client，视图层只吃回调）。
     lazy state 初始化读一次已存反馈：既不在 effect 里同步 setState（hooks v7），
     readAllFeedback 内部也有 window 判空，SSR 安全。 */
  const [feedbacks, setFeedbacks] = useState(() => readAllFeedback('agui'))
  /* 命令面板：Cmd/Ctrl+Shift+K 唤起（Cmd/Ctrl+K 已被会话侧栏占用做搜索聚焦） */
  const [commandOpen, setCommandOpen] = useState(false)
  const rateMessage = useCallback((turnId, value) => {
    const next = toggleFeedback('agui', turnId, value)
    setFeedbacks((prev) => ({ ...prev, [turnId]: next }))
  }, [])
  /* 目录数据（示例问题 / 案例库 / 端点清单）全部来自接口；
     业务数字由后端 Agent 自己查库，前端既不取数也不算数 */
  const { catalog, endpoints } = useCatalog('agui')
  /* 会话列表：历史会话、新建、切换、重命名、删除（数据全部来自会话中心接口） */
  const conversations = useConversations({ scope: 'agui' })
  /* 会话元数据（置顶 / 标签）：本地存储，与 sessions 正文互不覆盖 */
  const sessionMeta = useSessionMeta('agui')
  /* 常用工具目录：hook 拉后端注册表，面板只吃 props（守卫 agent-boundary） */
  const quickTools = useQuickTools()
  /* 单独取出 markDirty：它是稳定的 useCallback，直接用不会引起多余的重渲染 */
  const { markDirty } = conversations
  /* console 开关的状态在容器 hook 里，视图只负责画两个 Switch */
  const trace = useAgentTrace()
  const streamRef = useRef(null)
  /* 用户是否离开了底部：离开才显示「回到底部」按钮 */
  const [atBottom, setAtBottom] = useState(true)
  /* 智能吸底（useAutoScroll，移植自 mobile-old）：
     内容变化时吸底跟随、用户上翻不拽回，外加容器高度变化（软键盘/窗口）按差值
     补偿滚动 —— 原来自制的「新事件到达滚到底」effect 与 stickRef 由本 hook 接管 */
  const { pinToBottom } = useAutoScroll(streamRef, turns)
  /* 显示选项：真实产品默认只给结果，三类技术信息各自可开。
     · 过程 —— 走了哪几步、调了哪个工具、事件计数；
     · 解释 —— 上下文继承提示、协议不匹配说明；
     · surface —— 界面单元标识与 threadId。
     三者都默认关，用户想排障时自己开。 */
  const [showProcess, setShowProcess] = useState(false)
  const [showExplanations, setShowExplanations] = useState(false)
  const [showSurface, setShowSurface] = useState(false)
  /* 已消费过的外部请求 id：同一条请求不能重复触发 */
  const reqRef = useRef(0)
  /* 会话列表弹框：顶部图标点开，和工具清单同一逻辑（不再常驻左侧栏） */
  const [historyModalOpen, setHistoryModalOpen] = useState(false)
  /* 完整历史记录的抽屉：点弹框里的「查看完整记录」打开 */
  const [historyOpen, setHistoryOpen] = useState(false)
  const [historyData, setHistoryData] = useState(null)
  /* 抽屉里正在看哪段会话：收藏按钮靠它切换，不依赖历史详情里有没有 threadId 字段 */
  const [historyThreadId, setHistoryThreadId] = useState(null)
  /* 回填的历史轮次：切回历史会话时把那场对话渲染出来（不是空白） */
  const [historyTurns, setHistoryTurns] = useState([])

  const endpointInfo = endpoints.find((item) => item.url === endpoint) || null
  /* 当前会话 id：服务端下发的那个，前端只拿来标高亮 */
  const activeId = threadId || null
  /* 当前会话的标题：取侧栏列表里那条（服务端算的），没有就退回页面主题 */
  const currentSession = conversations.sessions.find((s) => s.threadId === activeId) || null
  const currentTitle = currentSession?.title || '对话式问答'

  /* 案例库点「在对话中提问」：把这句话当成一次真实输入，并把本卡滚到视野里。
     reqRef 保证同一条请求只消费一次。 */
  useEffect(() => {
    if (!chatRequest || chatRequest.id === reqRef.current) return
    reqRef.current = chatRequest.id
    ask(chatRequest.text)
    streamRef.current?.closest('.chat-shell')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }, [chatRequest, ask])

  /* Esc 关闭历史抽屉：真实产品的浮层都能用键盘关掉 */
  useEffect(() => {
    if (!historyOpen) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') setHistoryOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [historyOpen])

  /** 滚动时更新「回到底部」按钮的可见性（吸底判定由 useAutoScroll 内部维护） */
  const handleScroll = () => {
    const el = streamRef.current
    if (!el) return
    setAtBottom(el.scrollHeight - el.scrollTop - el.clientHeight < 120)
  }

  /** 回到底部：恢复吸底跟随并滚到最新 */
  const jumpToEnd = () => {
    pinToBottom('instant')
    setAtBottom(true)
  }

  const send = (text) => {
    const input = String(text ?? draft).trim()
    if (!input || busy) return
    /* 两条路都发 HTTP：默认 POST /api/agent/run，选端点则走该端点的流式协议 */
    ask(input, {
      ...(endpoint === 'local' ? {} : { remote: endpoint, output: 'agui' }),
      /* 本轮落定后刷新侧栏：服务端的会话表已经变了（标题、轮次数） */
      onSettled: () => { markDirty() },
    })
    setDraft('')
    /* 开始新一轮 → 回填的历史让位（新的对话接在后面，不是替换掉过去） */
    setHistoryTurns([])
  }

  /** 新建对话：向后端要一段新会话，旧对话从界面上清掉 */
  const handleCreate = useCallback(async () => {
    /* 等后端真发下新 id 再刷列表：新会话在服务端登记好之前，列表里看不到它 */
    await reset()
    setHistoryTurns([])
    markDirty()
    message.success('已新建对话')
  }, [reset, markDirty])

  /** 切换到某段历史会话：换 id + 把当时的对话回填出来 */
  const handleSelect = async (threadId) => {
    setHistoryModalOpen(false)
    switchThread(threadId)
    /* 回填历史：真实产品切回会话看到的是当时那场对话，不是空白 */
    const data = await conversations.loadHistory(threadId)
    setHistoryTurns(Array.isArray(data?.history) ? data.history : [])
  }

  /** 重命名一段会话 */
  const handleRename = async (threadId, title) => {
    const okDone = await conversations.rename(threadId, title)
    if (okDone) message.success('已重命名')
  }

  /** 删除一段会话；删的是当前会话时，顺手把界面清空 */
  const handleRemove = async (threadId) => {
    const okDone = await conversations.remove(threadId)
    if (!okDone) return
    if (threadId === activeId) reset()
    message.success('已删除')
  }

  /** 打开某段会话的完整记录（回看历史） */
  const handleOpenHistory = async (threadId) => {
    const data = await conversations.loadHistory(threadId)
    if (!data) {
      message.warning('这段会话的记录已不可用')
      return
    }
    setHistoryData(data)
    setHistoryThreadId(threadId)
    setHistoryOpen(true)
  }

  /** 单会话导出：把历史轮次聚成 Markdown 下载（与「会话纪要」同一套 buildDigest，口径一致） */
  const handleExportSession = async (threadId) => {
    const data = await conversations.loadHistory(threadId)
    if (!data) {
      message.warning('这段会话的记录已不可用')
      return
    }
    const turnsForDigest = (data.history || []).map((item) => ({
      text: item.question || item.userText || item.text || '',
      answer: {
        text: Array.isArray(item.answerText) ? item.answerText.join('\n') : (item.answerText || item.answer || ''),
        tool: item.answer?.tool,
      },
    }))
    const digest = buildDigest(turnsForDigest)
    downloadBlob(new Blob([digest], { type: 'text/markdown;charset=utf-8' }), `会话-${threadId}.md`)
    message.success('会话已导出为 Markdown')
  }

  /* 预置问题分组：**空状态引导卡与开发者选项共用同一份**。
     两边分类完全一致，用户在引导卡看到「实战案例」这一组，
     在开发者选项里也能找到同一组 —— 不会出现「两边分类不一样」的割裂感。
     实战案例传整个对象（显示短标题「客服 · 签收未收到」，提问用完整问句）。 */
  const suggestionGroups = [
    { label: '示例问题', items: catalog.intentExamples },
    { label: '实战案例（点一句直接问）', items: catalog.workCases },
    { label: '随便问（基础应答）', items: catalog.generalExamples },
  ]

  /* 场景预设：分组与问句都来自后端 catalog（caseEntries / intentExamples），前端不内置业务问句。
     点选只回填输入框（用户可再改），不直接发 —— 建议不是命令。 */
  const scenarioGroups = useMemo(() => buildScenarioGroups(catalog, [
    { label: '业务场景', field: 'caseEntries' },
    { label: '分析能力', field: 'intentExamples' },
    { label: '日常问答', field: 'generalExamples' },
  ]), [catalog])

  /* 命令清单：页面层构造（视图层不认识页面结构），Cmd/Ctrl+Shift+K 唤起 */
  const commands = useMemo(() => [
    { key: 'new', label: '新建对话', hint: '开始一段新会话', icon: <PlusOutlined />, run: handleCreate },
    { key: 'history', label: '打开历史会话', hint: '搜索 / 置顶 / 导出', icon: <HistoryOutlined />, run: () => setHistoryModalOpen(true) },
    {
      key: 'digest',
      label: '导出当前会话纪要',
      hint: '把这一轮对话存成 Markdown',
      icon: <DownloadOutlined />,
      run: () => {
        if (!turns.length) {
          message.info('还没有可以导出的对话')
          return
        }
        const digest = buildDigest(turns)
        downloadBlob(new Blob([digest], { type: 'text/markdown;charset=utf-8' }), '会话纪要.md')
        message.success('纪要已导出')
      },
    },
    { key: 'scenario', label: '浏览场景预设', hint: '从后端目录挑一句来问', icon: <AppstoreOutlined />, run: () => message.info('点页头的场景图标挑选问法') },
  ], [handleCreate, turns])

  /* 全局快捷键：Cmd/Ctrl+Shift+K 开命令面板。与侧栏 Cmd/Ctrl+K 搜索聚焦互不冲突。 */
  useEffect(() => {
    const onKey = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.shiftKey && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setCommandOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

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
                type={endpoint === opt.value ? 'primary' : 'default'}
                onClick={() => setEndpoint(opt.value)}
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
        disabled={busy}
        onPick={(text) => { send(text) }}
      />
      <div className="chat-dev__hint">
        {'调试用的端点切换、console 开关与预置问题都收在这里，默认收起，不干扰主界面。'}
      </div>
    </div>
  )

  return (
    <div className="agent-workbench">
      <HistoryModal
        open={historyModalOpen}
        onClose={() => setHistoryModalOpen(false)}
        sessions={conversations.sessions}
        activeId={activeId}
        loading={conversations.loading}
        error={conversations.error}
        onRetry={conversations.markDirty}
        onSelect={handleSelect}
        onCreate={handleCreate}
        onRename={handleRename}
        onRemove={handleRemove}
        onOpenHistory={handleOpenHistory}
        favorites={conversations.favorites}
        onToggleFavorite={conversations.toggleFavorite}
        meta={sessionMeta.meta}
        onTogglePin={sessionMeta.togglePin}
        onExport={handleExportSession}
      />

      <div className="agent-workbench__main">
        <ChatShell
          className="agui-chat__shell"
          icon={<RobotGlyph />}
          title={currentTitle}
          badge={turns.length ? `${turns.length} 轮` : null}
          bodyRef={streamRef}
          onScroll={handleScroll}
          showJumpToEnd={!atBottom}
          onJumpToEnd={jumpToEnd}
          subtitle={(
            <>
              {showSurface && activeId ? `会话 ${activeId}` : (activeId ? '对话进行中' : '尚未开始对话')}
              {showExplanations && endpoint !== 'local' ? ` · 已切到 ${endpointInfo?.zh || '自定义端点'}` : ''}
            </>
          )}
          actions={(
            <>
              {/* 场景预设：问法来自后端 catalog，点选带入输入框（不直接发） */}
              <ScenarioPresets groups={scenarioGroups} onPick={setDraft} disabled={busy} />
              {/* 命令面板：Cmd/Ctrl+Shift+K，快捷操作不用在页头找 */}
              <Tooltip title={'命令面板（⌘⇧K）'}>
                <button
                  type="button"
                  className="chat-iconbtn"
                  onClick={() => setCommandOpen(true)}
                  aria-label={'打开命令面板'}
                ><SettingOutlined /></button>
              </Tooltip>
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
              {active && !busy && active.cursor < active.frames.length ? (
                <Tooltip title={'继续播放事件流'}>
                  <Button size="small" type="text" icon={<PlayCircleOutlined />} onClick={play} />
                </Tooltip>
              ) : null}
              {busy ? (
                <Tooltip title={'暂停播放'}>
                  <Button size="small" type="text" icon={<PauseCircleOutlined />} onClick={pause} />
                </Tooltip>
              ) : null}
              <Tooltip title={'清空当前对话'}>
                <Button
                  size="small"
                  type="text"
                  icon={<DeleteOutlined />}
                  onClick={reset}
                  disabled={turns.length === 0}
                />
              </Tooltip>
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
              {/* 会话列表弹框：与工具清单并列的图标入口，点开一张清单 */}
              <Tooltip title={'历史会话'}>
                <Button
                  size="small"
                  type="text"
                  icon={<HistoryOutlined />}
                  aria-label="历史会话"
                  onClick={() => setHistoryModalOpen(true)}
                />
              </Tooltip>
              {/* 会话纪要：把当前对话压成一段可复制的纪要 */}
              <DigestButton turns={[...historyTurns, ...turns]} />
              {/* 实用工具：普通用户点一下就能按示例问法发问 */}
              <QuickToolsPanel
                rows={quickTools.rows}
                tabs={quickTools.tabs}
                tab={quickTools.tab}
                onTabChange={quickTools.setTab}
                keyword={quickTools.keyword}
                onKeywordChange={quickTools.setKeyword}
                loading={quickTools.loading}
                error={quickTools.error}
                onReload={quickTools.reload}
                onPick={send}
                disabled={busy}
              />
              {/* 独立入口：点一下直接开工具清单，不再套在开发者选项里 */}
              <Tooltip title={'AI 工具清单'}>
                <BackendToolsButton variant="icon" />
              </Tooltip>
            </>
          )}
          footer={(
            <ChatComposer
              value={draft}
              onChange={setDraft}
              onSend={send}
              onStop={stop}
              disabled={busy}
              loading={busy}
              placeholder={catalog.inputPlaceholder ? `试着问：${catalog.inputPlaceholder}` : '输入你的问题'}
              sendLabel={'发送'}
              hint={(
                <>
                  <span>{'Enter 发送 · Shift+Enter 换行'}</span>
                  {endpoint !== 'local' ? <span>{`当前后端：${endpointInfo?.zh || endpoint}`}</span> : null}
                </>
              )}
            />
          )}
        >
          {/* 注意：滚动容器是 ChatShell 的 body（bodyRef={streamRef}），
              这里只是它的内容层 —— 不能再挂同一个 ref，否则内层会覆盖外层，
              「跟随到底部」就失效了。 */}
          <div className="agui-chat__stream">
            {/* 回填的历史轮次：切回会话时显示当时那场对话 */}
            {historyTurns.map((item, i) => (
              <ChatHistoryTurn
                key={`h_${i}`}
                item={item}
                showProcess={showProcess}
                showExplanations={showExplanations}
                showSurface={showSurface}
                routeModules={catalog.projectFeatures}
              />
            ))}

            {turns.length === 0 ? (
              <>
                {historyTurns.length === 0 ? (
                  <>
                    <div className="chat-empty">
                      <div className="chat-empty__icon"><RobotGlyph /></div>
                      <div className="chat-empty__title">{'开始一个新对话'}</div>
                      <div className="chat-empty__desc">
                        {'在下面输入一句话，Agent 会现场生成一轮事件流。右上角「历史会话」可以随时切回之前的对话。'}
                      </div>
                    </div>
                    <ChatSuggestions
                      groups={suggestionGroups}
                      onPick={send}
                      disabled={busy}
                      rotate
                    />
                  </>
                ) : null}
              </>
            ) : (
              turns.map((turn) => (
                <TurnView
                  key={turn.id}
                  turn={turn}
                  onResolve={resolve}
                  onReask={send}
                  onRegenerate={(id) => reask(id, { onSettled: markDirty })}
                  onEdit={(id, text) => reask(id, { text, onSettled: markDirty })}
                  onRate={rateMessage}
                  feedback={feedbacks[turn.id] || null}
                  showProcess={showProcess}
                  showExplanations={showExplanations}
                  showSurface={showSurface}
                />
              ))
            )}
          </div>
        </ChatShell>
      </div>

      {/* 历史记录抽屉：完整回看某段会话聊过什么 */}
      <Drawer
        title={'历史记录'}
        width={480}
        open={historyOpen}
        onClose={() => setHistoryOpen(false)}
        /* 从会话弹框里打开，层级必须高于 Modal（1200），否则被盖住 */
        zIndex={1300}
      >
        {historyData ? (
          <Space direction="vertical" size={10} style={{ width: '100%' }}>
            <Space size={6} wrap>
              <Tag color="blue">{historyData.title || '会话'}</Tag>
              <Tag>{`${historyData.history?.length || 0} 轮`}</Tag>
              {/* 收藏入口就放在历史记录里：回看到哪段，直接给这段打星 */}
              <Button
                size="small"
                icon={conversations.favorites.includes(historyThreadId) ? <StarFilled /> : <StarOutlined />}
                style={conversations.favorites.includes(historyThreadId)
                  ? { color: '#faad14', borderColor: '#faad14' }
                  : undefined}
                onClick={() => conversations.toggleFavorite(historyThreadId)}
              >
                {conversations.favorites.includes(historyThreadId) ? '已收藏' : '收藏这段会话'}
              </Button>
            </Space>
            {historyData.history?.length ? historyData.history.map((item, i) => {
              /* 历史正文可能是分段数组；抽屉里拼成一段，便于整段复制 */
              const answerText = Array.isArray(item.answerText) && item.answerText.length
                ? item.answerText.join('\n')
                : (item.answer || '')
              /* 导览轮次：优先显示历史自带的完整产物，老数据回退到目录真源 */
              const routeArtifact = pickRouteArtifact(item, catalog.projectFeatures)
              const hasRoutes = Boolean(routeArtifact)
              return (
                <div key={i} className="agui-chat__historyrow">
                  <div className="agui-chat__historyq">
                    <Tag color="geekblue">{'问'}</Tag>
                    <CopyableText text={item.question || ''} label="复制当时的提问" />
                  </div>
                  <div className="agui-chat__historya">
                    <Tag color="cyan">{'答'}</Tag>
                    <CopyableText text={answerText} type="secondary" label="复制当时的答复" />
                  </div>
                  {hasRoutes ? <ArtifactView artifact={{ ...routeArtifact, kind: 'routes' }} /> : null}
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

      {/* 命令面板：与历史弹框同级挂根容器，zIndex 高于弹框 */}
      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        commands={commands}
      />
    </div>
  )
}

/**
 * Agent 头像：一个方块渐变字母，比图标更像产品里的「助手」。
 * @returns {JSX.Element} 头像
 */
function RobotGlyph() {
  return <span className="agui-chat__glyph">{'AI'}</span>
}
