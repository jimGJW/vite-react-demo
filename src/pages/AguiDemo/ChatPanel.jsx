/**
 * AguiDemo/ChatPanel.jsx · 对话式问答（输入一句话 → 事件流回答）
 * ===============================================================
 * 页面上的「自动播放」讲的是协议形状；这块讲的是**真实用法**：
 * 用户输入 → 后端产出答案 → 事件流逐条推过来 → 界面自己长出来。
 *
 * 回答可以来自三个地方（界面完全不区分来源，因为归约器是同一个）：
 * 三层路由（案例 / 精准意图 / 基础应答）全在 backend/agent 里跑，
 * 页面只负责把用户那句话 POST 出去、把返回的帧表逐条归约、把界面画出来。
 * 右上角的「回答来源」选择器切的是后端端点：默认 POST /api/agent/run 拿完整回合，
 * 选具体端点则走 SSE / NDJSON / JSON / 纯文本的流式链路（fetch + ReadableStream）。
 * 本文件里没有任何关键词表、业务数字、案例脚本或文案模板。
 */
import { useEffect, useMemo, useRef, useState } from 'react'
import { Button, Card, Empty, Input, Select, Space, Tag, Typography } from 'antd'
import {
  DeleteOutlined, PauseCircleOutlined, PlayCircleOutlined, SendOutlined,
} from '@ant-design/icons'
import { ArtifactView } from '@/features/agent-ui/frontend/views/ArtifactView.jsx'
import { TraceControl } from '@/features/agent-ui/frontend/views/TraceControl.jsx'
import { buildTimelineBlocks } from '@/features/agent-ui/frontend/protocol/aguiTimeline.js'
import { describeFormat } from '@/features/agent-ui/frontend/client/agentClient.js'
import { useCatalog } from '@/features/agent-ui/frontend/hooks/useCatalog.js'
import { useAgUiChat } from '@/features/agent-ui/frontend/hooks/useAgUiChat.js'
import { useAgentTrace } from '@/features/agent-ui/frontend/hooks/useAgentTrace.js'

const { Text, Paragraph } = Typography

/**
 * 渲染一轮问答。
 * @param {object} props
 * @param {object} props.turn 轮次数据
 * @param {Function} props.onResolve 人工确认回调 (decision)
 * @returns {JSX.Element} 轮次
 */
function TurnView({ turn, onResolve }) {
  const blocks = useMemo(() => buildTimelineBlocks(turn.log), [turn.log])
  /* 本地轮次看「帧播完了没」；远程轮次看「请求回来了没」—— 两者都没有帧表可数 */
  const finished = turn.remote
    ? turn.status !== 'streaming'
    : turn.cursor >= turn.frames.length
  /* 挂起态：最后一条是 interrupt、还没做决策、帧表也播完了 —— 这三个条件缺一不可 */
  const waiting = Boolean(turn.caseId) && !turn.decision && finished

  return (
    <div className="agui-chat__turn">
      <div className="agui-msg agui-msg--user">
        <span className="agui-msg__role">{'用户'}</span>
        <span>{turn.text}</span>
      </div>

      {blocks.map((b) => {
        if (b.kind === 'step') {
          const done = turn.run.steps.find((s) => s.name === b.name)?.status === 'done'
          return (
            <div key={b.id} className="agui-step">
              <Tag color={done ? 'green' : 'processing'}>{`STEP · ${b.name}`}</Tag>
            </div>
          )
        }
        if (b.kind === 'tool') {
          const tool = turn.run.toolCalls.find((tc) => tc.id === b.id)
          if (!tool) return null
          return (
            <div key={b.id} className="agui-tool">
              <div className="agui-tool__head">
                <Tag color="purple">TOOL</Tag>
                <Text code>{tool.name}</Text>
                <Tag color={tool.result ? 'green' : 'processing'}>
                  {tool.result ? '已完成' : '执行中'}
                </Tag>
              </div>
              <code className="agui-tool__args">{tool.args || '…'}</code>
              {tool.result ? <code className="agui-tool__result">{String(tool.result)}</code> : null}
            </div>
          )
        }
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
        const msg = turn.run.messages.find((m) => m.id === b.id)
        if (!msg) return null
        return (
          <div key={b.id} className="agui-msg agui-msg--assistant">
            <span className="agui-msg__role">{msg.role}</span>
            <span>{msg.content || '…'}</span>
            {!msg.done ? <span className="agui-caret" /> : null}
          </div>
        )
      })}

      {/* 协议不匹配时说实话：后端回的是界面消息，本页一条事件都渲染不出来 */}
      {turn.remote && finished && turn.log.length === 0 && !turn.error ? (
        <Paragraph type="secondary" className="agui-demo__hint agui-chat__note" style={{ margin: '8px 0 0' }}>
          {`这个端点回了 ${turn.messages || 0} 条 A2UI 界面消息 —— 本页只渲染事件流，所以这里是空的。到 /a2ui 页选同一个端点就能看到那块界面。`}
        </Paragraph>
      ) : null}

      <div className="agui-chat__meta">
        {turn.answer?.intent?.zh ? <Tag color="blue">{turn.answer.intent.zh}</Tag> : null}
        {/* 远程轮次把「后端按什么形态回的」直接标出来：这是接后端时最该看见的信息 */}
        {turn.remote ? (
          <Tag color={turn.status === 'error' ? 'red' : 'cyan'}>
            {turn.format ? describeFormat(turn.format) : '等待后端…'}
          </Tag>
        ) : null}
        {turn.caseId ? <Tag color="geekblue">{'实战案例'}</Tag> : null}
        <Text
          type={turn.status === 'error' ? 'danger' : 'secondary'}
          className="agui-demo__hint"
        >
          {turn.status === 'error'
            ? turn.error
            : finished
              ? `${turn.log.length} 个事件`
              : '正在生成事件流…'}
        </Text>
      </div>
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
    turns, active, busy, ask, resolve, pause, play, reset,
  } = useAgUiChat()
  /* 目录数据（示例问题 / 案例库 / 端点清单）全部来自接口；
     业务数字由后端 Agent 自己查库，前端既不取数也不算数 */
  const { catalog, endpoints } = useCatalog('agui')
  /* console 开关的状态在容器 hook 里，视图只负责画两个 Switch */
  const trace = useAgentTrace()
  const streamRef = useRef(null)
  /* 是否跟随到底部：用户往上翻看历史时别把他拽回来 */
  const stickRef = useRef(true)
  /* 已消费过的外部请求 id：同一条请求不能重复触发 */
  const reqRef = useRef(0)

  const endpointInfo = endpoints.find((item) => item.url === endpoint) || null

  /* 新事件到达时把对话区滚到底 —— 流式输出的基本体感 */
  useEffect(() => {
    if (!stickRef.current) return
    const el = streamRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [turns])

  /* 案例库点「在对话中提问」：把这句话当成一次真实输入，并把本卡滚到视野里。
     reqRef 保证同一条请求只消费一次。 */
  useEffect(() => {
    if (!chatRequest || chatRequest.id === reqRef.current) return
    reqRef.current = chatRequest.id
    ask(chatRequest.text)
    streamRef.current?.closest('.ant-card')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }, [chatRequest, ask])

  /** 滚动时判断用户是否仍在底部附近（离开则停止跟随） */
  const handleScroll = () => {
    const el = streamRef.current
    if (!el) return
    stickRef.current = el.scrollHeight - el.scrollTop - el.clientHeight < 120
  }

  const send = (text) => {
    const input = String(text ?? draft).trim()
    if (!input || busy) return
    /* 两条路都发 HTTP：默认 POST /api/agent/run，选端点则走该端点的流式协议 */
    ask(input, endpoint === 'local' ? undefined : { remote: endpoint, output: 'agui' })
    setDraft('')
  }

  return (
    <Card
      size="small"
      className="agui-demo__card agui-chat"
      title={'对话式问答 · 输入 → 事件流'}
      extra={(
        <Space size={6} wrap>
          <TraceControl frontend={trace.frontend} backend={trace.backend} onChange={trace.set} />
          <Select
            size="small"
            value={endpoint}
            onChange={setEndpoint}
            style={{ width: 176 }}
            /* 端点有十几个，默认 256px 的下拉只能看八项还得滚；这里一次摊开 */
            listHeight={520}
            aria-label={'回答来源'}
            options={[
              { value: 'local', label: '本地规则（离线）' },
              ...endpoints.filter((item) => item.menu !== false).map((item) => ({ value: item.url, label: item.zh })),
            ]}
          />
          {active && !busy && active.cursor < active.frames.length ? (
            <Button size="small" icon={<PlayCircleOutlined />} onClick={play}>{'播放'}</Button>
          ) : null}
          {busy ? (
            <Button size="small" icon={<PauseCircleOutlined />} onClick={pause}>{'暂停'}</Button>
          ) : null}
          <Button size="small" icon={<DeleteOutlined />} onClick={reset} disabled={turns.length === 0}>
            {'清空'}
          </Button>
        </Space>
      )}
    >
      <Paragraph type="secondary" className="agui-demo__hint" style={{ margin: '0 0 8px' }}>
        {'在下面输入一句话，Agent 现场生成一轮事件流。精准问题走演示数据，其余任意输入都由基础应答引擎给出结构化回答（工具、状态、产物一样不少）；接真后端时把本地规则换成你的 agent 端点即可。'}
      </Paragraph>

      {/* 选中后端时把「这个端点会怎么回」写出来：形态、依据都能在结果里对上 */}
      {endpointInfo ? (
        <Paragraph type="warning" className="agui-demo__hint" style={{ margin: '0 0 8px' }}>
          {`${endpointInfo.url} · ${endpointInfo.desc}`}
        </Paragraph>
      ) : null}

      <div className="agui-chat__examples">
        <Text type="secondary" className="agui-demo__hint">{'示例问题'}</Text>
        {catalog.intentExamples.map((ex) => (
          <Tag
            key={ex}
            className="agui-chat__chip"
            onClick={() => send(ex)}
            color={busy ? 'default' : 'blue'}
          >
            {ex}
          </Tag>
        ))}
      </div>

      {/* 实战案例也能直接问：chips 就是案例的一句话输入，点一下等于「用户这么说」 */}
      <div className="agui-chat__examples">
        <Text type="secondary" className="agui-demo__hint">{'实战案例（点一句直接问）'}</Text>
        {catalog.workCases.map((c) => (
          <Tag
            key={c.id}
            className="agui-chat__chip"
            onClick={() => send(c.userText)}
            color={busy ? 'default' : 'geekblue'}
          >
            {c.zh}
          </Tag>
        ))}
      </div>

      {/* 基础应答：这几句刻意不命中任何案例 / 精准意图，用来验证「随便问也有回答」。
          最后一个带 /general 前缀，可跳过前两层强制看通用推理过程。 */}
      <div className="agui-chat__examples">
        <Text type="secondary" className="agui-demo__hint">{'随便问（基础应答）'}</Text>
        {catalog.generalExamples.map((ex) => (
          <Tag
            key={ex}
            className="agui-chat__chip"
            onClick={() => send(ex)}
            color={busy ? 'default' : 'purple'}
          >
            {ex}
          </Tag>
        ))}
      </div>

      <div className="agui-chat__stream" ref={streamRef} onScroll={handleScroll}>
        {turns.length === 0 ? (
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description={(
              <Space direction="vertical" size={2}>
                <Text strong>{'还没有对话'}</Text>
                <Text type="secondary" className="agui-demo__hint">{'点上面的示例问题，或直接输入你的问题'}</Text>
              </Space>
            )}
          />
        ) : (
          turns.map((turn) => <TurnView key={turn.id} turn={turn} onResolve={resolve} />)
        )}
      </div>

      <Space.Compact style={{ width: '100%', marginTop: 8 }}>
        <Input
          className="agui-chat__input"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onPressEnter={() => send()}
          placeholder={catalog.inputPlaceholder ? `试着问：${catalog.inputPlaceholder}` : ''}
          allowClear
        />
        <Button type="primary" icon={<SendOutlined />} onClick={() => send()} disabled={busy}>
          {'发送'}
        </Button>
      </Space.Compact>
    </Card>
  )
}
