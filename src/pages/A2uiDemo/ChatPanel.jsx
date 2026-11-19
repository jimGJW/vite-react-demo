/**
 * A2uiDemo/ChatPanel.jsx · 对话式生成（输入一句话 → 后端拼出一块界面）
 * ===============================================================
 * 上半页的「自动播放」讲的是一条消息流怎么成型；这一块是真实用法：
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
 * 【换真后端】把标题栏「回答来源」从「本地规则（离线）」切到具体端点即可走真流式
 * （SSE / NDJSON / JSON / 文本，由 agentClient 判别形态）；换成 https 地址时连 mock 注入都不用。
 * 渲染这半边、归约器、白名单一行都不用改。
 *
 * 【整理】时间轴/界面数据的还原统一由 frontend/protocol 下的纯函数负责；
 * 本页只持有轮次状态、表单覆盖表与动作回传，不内置任何业务文案或数字。
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  Button, Card, Collapse, Empty, Input, Select, Skeleton, Space, Tag, Typography, message,
} from 'antd'
import { SendOutlined } from '@ant-design/icons'
import { A2uiSurface } from '@/features/agent-ui/frontend/views/A2uiSurface.jsx'
import { CodeBlock } from '@/features/agent-ui/frontend/views/CodeBlock.jsx'
import { TraceControl } from '@/features/agent-ui/frontend/views/TraceControl.jsx'
import { applyA2uiMessage, createSurfaceStore } from '@/features/agent-ui/frontend/protocol/a2uiMessages.js'
import { createAgentClient, describeFormat, isMockEndpoint } from '@/features/agent-ui/frontend/client/agentClient.js'
import { getMockFetch } from '@/features/agent-ui/shared/runtime.js'
import { traceLine } from '@/features/agent-ui/shared/trace.js'
import { useCatalog } from '@/features/agent-ui/frontend/hooks/useCatalog.js'
import { createDefaultTurnClient } from '@/features/agent-ui/frontend/client/turnClient.js'
import { useAgentTrace } from '@/features/agent-ui/frontend/hooks/useAgentTrace.js'
import { useAgentThread } from '@/features/agent-ui/frontend/hooks/useAgentThread.js'
import { copyText } from '@components/Utils/download.js'

const { Text, Paragraph } = Typography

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
  const [clientLog, setClientLog] = useState([])
  /* 'local' = 本地规则（离线），走 POST /api/agent/run；其余值是具体流式端点 */
  const [source, setSource] = useState('local')
  /* 页面内容全部来自目录接口；业务数字由后端 Agent 自己查库，前端既不取数也不算数 */
  const { catalog, endpoints } = useCatalog('a2ui')
  /* console 开关的状态在容器 hook 里，视图只负责画两个 Switch */
  const trace = useAgentTrace()
  /* 会话线程 id：由后端下发，前端只保管不自己造（多轮靠它串联上下文） */
  const { ensureThread, adoptThread } = useAgentThread('a2ui')
  const seqRef = useRef(0)
  const logRef = useRef(0)
  const streamRef = useRef(null)
  const reqRef = useRef(0)
  /* 表单字段覆盖表：key = 轮次 id，value = { 字段路径: 用户输入值 }。
     用户改表单时只更新这里，store 的 useMemo 会把它们合并进 dataModel 再渲染 ——
     这是「表单能输入」的关键：A2uiSurface 的输入框是受控组件，值来自 dataModel。 */
  const [formValuesByTurn, setFormValuesByTurn] = useState({})
  /* ask 必须保持稳定（案例库投递口的 effect 依赖它），所以来源走 ref 而不是依赖项 */
  const sourceRef = useRef(source)
  useEffect(() => {
    sourceRef.current = source
  }, [source])

  const active = turns.find((turn) => turn.id === activeId) || null

  /* 每个 surface 只有本轮的这串消息能改它：历史轮次是「冻结」的 */
  const store = useMemo(() => {
    if (!active) return createSurfaceStore()
    const base = active.messages.reduce((acc, f) => applyA2uiMessage(acc, f.msg), createSurfaceStore())
    /* 把用户改过的字段合并进 dataModel：受控输入框才能显示你输入的内容，
       否则每次重渲染都从接口下发的原始 dataModel 取值，输入被「还原」成初始值（表单无法使用）。 */
    const sid = Object.keys(base.surfaces)[0]
    const overrides = formValuesByTurn[active.id] || {}
    if (sid && Object.keys(overrides).length) {
      let next = base
      for (const [path, value] of Object.entries(overrides)) {
        next = applyA2uiMessage(next, { dataModelUpdate: { surfaceId: sid, path, value } })
      }
      return next
    }
    return base
  }, [active, formValuesByTurn])

  const surface = useMemo(() => Object.values(store.surfaces)[0] || null, [store])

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
      }).catch((err) => {
        finish({ status: 'error', error: err?.message || String(err) })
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
        status: 'done',
        error: null,
      })
      { const _t = traceLine('F', `   ⑥↘ 数据被使用：finish(...) → setTurns(state) → A2uiSurface 按白名单渲染（动作只回传名字，FE-07；归约由 store 的 useMemo 用 applyA2uiMessage 完成）`, {
        layer: turn.layer,
        caseId: turn.caseId,
        messages: (turn.messages || []).length,
      }); if (_t) console.log(..._t) }
    }).catch((err) => {
      finish({ status: 'error', error: err?.message || String(err) })
    }).finally(() => setPending(false))
  }, [pending, ensureThread, adoptThread])

  /* 案例库点「在对话中提问」：把这句话当成一次真实输入，并把面板滚进视野 */
  useEffect(() => {
    if (!chatRequest || chatRequest.id === reqRef.current) return
    reqRef.current = chatRequest.id
    ask(chatRequest.text)
    streamRef.current?.closest('.ant-card')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }, [chatRequest, ask])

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

  /** 按钮动作：回传名字 + 上下文；「复制」这类纯端侧动作不走后端 */
  const handleAction = ({ name, context }) => {
    logAction(name, { context })
    if (name === 'copy_text') {
      copyText(context?.text || '').then((ok) => {
        if (ok) message.success('文案已复制')
        else message.warning('复制失败，请手动选中')
      })
      return
    }
    /* 案例自带的增量回复由服务端决定：前端只把「哪个案例 + 哪个动作 + 哪个 surface」送回去 */
    if (!active?.caseId || !surface?.id) {
      message.info(`已回传动作「${name}」（演示环境不真正提交）`)
      return
    }
    const turnId = active.id
    { const _t = traceLine('F', `⑦ 按钮动作回传：${name}（只送"案例+动作名+surfaceId"，服务端决定补什么，BE-05/HITL）`, {
      caseId: active.caseId,
      decision: name,
      surfaceId: surface.id,
    }); if (_t) console.log(..._t) }
    createDefaultTurnClient().resume({
      caseId: active.caseId,
      decision: name,
      scope: 'a2ui',
      surfaceId: surface.id,
    }).then((res) => {
      const extra = res.ok ? (res.data.messages || []) : []
      if (extra.length === 0) {
        message.info(`已回传动作「${name}」（演示环境不真正提交）`)
        return
      }
      setTurns((prev) => prev.map((turn) => (
        turn.id === turnId ? { ...turn, messages: [...turn.messages, ...extra] } : turn
      )))
    })
  }

  const handleFieldChange = (path, value) => {
    if (!path) return
    logAction('dataModelChange', { path, value })
    /* 关键修复：把改动写回本轮回话的表单覆盖表，store 的 useMemo 会把它合并进 dataModel，
       受控输入框才能显示你输入的内容（否则每次重渲染都从原始 dataModel 取值，输入被还原）。 */
    setFormValuesByTurn((prev) => ({
      ...prev,
      [active?.id]: { ...(prev[active?.id] || {}), [path]: value },
    }))
  }

  const jsonl = active ? active.messages.map((f) => JSON.stringify(f.msg)).join('\n') : ''
  const endpointInfo = endpoints.find((item) => item.url === source) || null

  return (
    <Card
      size="small"
      className="a2ui-demo__card a2ui-chat"
      title={'对话式生成 · 输入 → 界面'}
      extra={(
        <Space size={8} wrap>
          <TraceControl frontend={trace.frontend} backend={trace.backend} onChange={trace.set} />
          <Select
            size="small"
            value={source}
            onChange={setSource}
            style={{ width: 176 }}
            /* 端点十几个，默认 256px 只露八项，这里一次摊开 */
            listHeight={520}
            aria-label={'回答来源'}
            options={[
              { value: 'local', label: '本地规则（离线）' },
              ...endpoints.filter((item) => item.menu !== false).map((item) => ({ value: item.url, label: item.zh })),
            ]}
          />
        </Space>
      )}
    >
      <Paragraph type="secondary" className="a2ui-demo__hint" style={{ margin: '0 0 8px' }}>
        {'输入一句话，Agent 自己决定界面由哪些组件组成。任意输入都会得到一块可渲染的界面；每次提问生成一个独立 surface，历史界面可随时切回。'}
      </Paragraph>

      {/* 选中具体端点时把「这个端点会怎么回」写出来：形态、依据都能在结果里对上 */}
      {endpointInfo ? (
        <Paragraph type="warning" className="a2ui-demo__hint" style={{ margin: '0 0 8px' }}>
          {`${endpointInfo.url} · ${endpointInfo.desc}`}
        </Paragraph>
      ) : null}

      <div className="a2ui-chat__examples">
        <Text type="secondary" className="a2ui-demo__hint">{'示例输入'}</Text>
        {catalog.intentExamples.map((ex) => (
          <Tag key={ex} className="a2ui-chat__chip" color={pending ? 'default' : 'blue'} onClick={() => ask(ex)}>
            {ex}
          </Tag>
        ))}
      </div>

      {/* 实战案例也能直接问：chips 由目录接口下发，点一句等于「用户这么说」 */}
      <div className="a2ui-chat__examples">
        <Text type="secondary" className="a2ui-demo__hint">{'实战案例（点一句直接生成）'}</Text>
        {catalog.workCases.map((c) => (
          <Tag
            key={c.id}
            className="a2ui-chat__chip"
            color={pending ? 'default' : 'geekblue'}
            onClick={() => ask(c.userText)}
          >
            {c.zh}
          </Tag>
        ))}
      </div>

      {/* 基础应答：与 AG-UI 页同一组句子，验证「随便问」在 A2UI 侧同样长出一块界面 */}
      <div className="a2ui-chat__examples">
        <Text type="secondary" className="a2ui-demo__hint">{'随便问（基础应答）'}</Text>
        {catalog.generalExamples.map((ex) => (
          <Tag
            key={ex}
            className="a2ui-chat__chip"
            color={pending ? 'default' : 'purple'}
            onClick={() => ask(ex)}
          >
            {ex}
          </Tag>
        ))}
      </div>

      <div className="a2ui-chat__surface" ref={streamRef}>
        {pending ? <Skeleton active paragraph={{ rows: 6 }} title={false} /> : null}
        {!pending && active ? (
          <A2uiSurface
            store={store}
            onAction={handleAction}
            onFieldChange={handleFieldChange}
            emptyHint={'等待 Agent 下发 surface…点「自动播放」开始'}
          />
        ) : null}
        {!pending && !active ? (
          <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description={'输入一句话，Agent 会拼出一块界面'} />
        ) : null}
      </div>

      {/* 后端到底回了什么：命中层、形态依据、条数、错误、以及「回错了形态」的明确提示 */}
      {active ? (
        <Space size={6} wrap style={{ marginTop: 6 }}>
          {active.layer ? <Tag color="blue">{`layer · ${active.layer}`}</Tag> : null}
          {active.caseId ? <Tag color="geekblue">{'实战案例'}</Tag> : null}
          {active.remote && active.format ? <Tag color="geekblue">{describeFormat(active.format)}</Tag> : null}
          {active.status === 'streaming'
            ? <Text type="secondary" className="a2ui-demo__hint">{'等待后端…'}</Text>
            : null}
        </Space>
      ) : null}
      {active?.error ? (
        <Paragraph type="danger" className="a2ui-demo__hint" style={{ margin: '6px 0 0' }}>
          {active.error}
        </Paragraph>
      ) : null}
      {active?.remote && active.status === 'done' && active.messages.length === 0 ? (
        <Paragraph type="secondary" className="a2ui-demo__hint" style={{ margin: '6px 0 0' }}>
          {`这个端点回的是 ${active.count || 0} 条事件流，本页只渲染界面消息，所以这里是空的。到 /agui 页选同一个端点就能看到完整过程。`}
        </Paragraph>
      ) : null}

      {turns.length > 1 ? (
        <div className="a2ui-chat__history">
          <Text type="secondary" className="a2ui-demo__hint">{'历史界面'}</Text>
          {turns.map((turn, i) => (
            <Tag
              key={turn.id}
              className="a2ui-chat__chip"
              color={turn.id === activeId ? 'blue' : 'default'}
              onClick={() => setActiveId(turn.id)}
            >
              {`${i + 1}. ${turn.answer?.intent?.zh || turn.text}`}
            </Tag>
          ))}
        </div>
      ) : null}

      {clientLog.length > 0 ? (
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
      ) : null}

      <Space.Compact style={{ width: '100%', marginTop: 8 }}>
        <Input
          className="a2ui-chat__input"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onPressEnter={() => ask(draft)}
          placeholder={catalog.inputPlaceholder ? `试着说：${catalog.inputPlaceholder}` : ''}
          allowClear
        />
        <Button type="primary" icon={<SendOutlined />} onClick={() => ask(draft)} disabled={pending}>
          {'生成界面'}
        </Button>
      </Space.Compact>

      {active ? (
        <Collapse
          size="small"
          ghost
          style={{ marginTop: 6 }}
          items={[{
            key: 'json',
            label: (
              <Space size={6}>
                <Tag color="blue">{`surface · ${surface?.id || '—'}`}</Tag>
                <Text type="secondary" className="a2ui-demo__hint">
                  {`本轮 ${active.messages.length} 条消息`}
                </Text>
              </Space>
            ),
            children: <CodeBlock title="answer.jsonl" maxHeight={220} code={jsonl} />,
          }]}
        />
      ) : null}
    </Card>
  )
}
