/**
 * AgentRemoteChannel.jsx · AI Agent 对话通道（AG-UI 事件流 + A2UI 界面，真实接入）
 * ===============================================================
 * 做什么：让控制台的输入不只是「操作当前页 DOM」，还能把任意问题交给后端 Agent，
 *        同一份输入按所选形态看到两种结果：
 *          · AG-UI —— 逐帧事件流（步骤 / 文本 / 工具调用 / 状态补丁）；
 *          · A2UI  —— 后端下发的声明式界面（表单 / 表格 / 卡片），经白名单渲染。
 *
 * 真实接入（关键）：走 createTurnClient({url:'mock://agent/run'}).ask({ scope })，
 *   经 shared/runtime 的 mockFetch 槽 → backend/agent 三层路由（案例 → 意图 → 基础应答）
 *   → 返回 { answer, frames|messages, layer, caseId }。不裸 fetch、不自造答案、不碰 backend。
 *   显式指定 mock:// 端点以跳过默认客户端的 6s 真后端探测，保证输入即时有回答。
 * threadId 由 createSessionClient 从后端申领并沿用；runId/surfaceId 留空由后端分配。
 *
 * 边界：只从 @/features/agent-ui/frontend 与 shared 取符号，不 import backend。
 * 中文文案直给——本次升级不新增 i18n 键。
 *
 * 改坏影响：对话通道发不出请求 / 回答渲染不出来；本地 DOM 桥接模式不受影响。
 */
import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import ColorIcon from '@components/ColorIcon/index.jsx'
import { A2uiSurface } from '@/features/agent-ui/frontend/views/A2uiSurface.jsx'
import { applyA2uiMessage, createSurfaceStore } from '@/features/agent-ui/frontend/protocol/a2uiMessages.js'
import { applyAgUiEvent, createRunState } from '@/features/agent-ui/frontend/protocol/aguiEvents.js'
import { createTurnClient } from '@/features/agent-ui/frontend/client/turnClient.js'
import { createSessionClient } from '@/features/agent-ui/frontend/client/sessionClient.js'
import { summarizeEvent } from '@/features/agent-ui/frontend/protocol/aguiEvents.js'

/** scope → { 端点场景, 帧字段名 } */
const SCOPES = [
    { key: 'agui', label: 'AG-UI 事件流', desc: '看后端 Agent 的事件推理过程', icon: 'Branches' },
    { key: 'a2ui', label: 'A2UI 界面', desc: '看后端下发的声明式界面', icon: 'Appstore' },
]

/** 控制台固定走项目内装配的 mock 后端：跳过默认客户端的 6s 真后端探测，
 *  让「输入 → 回答」即时返回（控制台定位是离线演示，不依赖 back-AI 在线）。
 *  mock:// 端点经 shared/runtime 的 mockFetch 槽命中 backend/agent 三层路由。 */
const SESSION_ENDPOINT = 'mock://agent/session'
const TURN_ENDPOINT = 'mock://agent/run'

/**
 * 后端 answer 是结构化对象，正文在 answer.text（可能是数组）。
 * 这里只做「取文本」的渲染适配，不解读 intent/tool 等业务字段。
 */
function answerText(answer) {
    if (typeof answer === 'string') return answer
    const text = answer?.text
    if (Array.isArray(text)) return text.join('\n')
    if (typeof text === 'string') return text
    return ''
}

/** 单轮对话结果渲染：AG-UI 事件列表 + 文本回答 */
function AguiResult({ turn }) {
    const run = useMemo(() => {
        let state = createRunState()
        for (const frame of turn.frames || []) {
            state = applyAgUiEvent(state, frame.event || frame)
        }
        return state
    }, [turn.frames])

    const text = answerText(turn.answer)
    return (
        <div className="agent-chat-result">
            <div className="agent-chat-answer">
                <ColorIcon name="Robot" size={14} /> <span>{text || '（后端未返回文本）'}</span>
            </div>
            {(turn.frames || []).length > 0 && (
                <div className="agent-chat-frames">
                    <div className="agent-chat-frames-head">
                        <ColorIcon name="Branches" size={13} /> AG-UI 事件 · {turn.frames.length} 帧
                        <span className="agent-chat-layer">命中：{turn.layer || '基础应答'}</span>
                    </div>
                    {turn.frames.slice(0, 40).map((frame, i) => {
                        const evt = frame.event || frame
                        const s = summarizeEvent(evt)
                        return (
                            <div key={i} className={`agent-chat-frame type-${String(evt.type || '').toLowerCase()}`}>
                                <span className="agent-chat-frame-at">+{frame.at ?? 0}</span>
                                <span className="agent-chat-frame-type">{s.type}</span>
                                <span className="agent-chat-frame-detail">{s.detail}</span>
                            </div>
                        )
                    })}
                    {turn.frames.length > 40 && <div className="agent-chat-more">…另有 {turn.frames.length - 40} 帧，可到 /ag-ui 查看完整回放</div>}
                    {run.error && <div className="agent-chat-error">运行出错：{run.error}</div>}
                </div>
            )}
        </div>
    )
}

/** A2UI 界面渲染：把后端下发消息归约成 surface 后用白名单渲染器画出真实界面 */
function A2uiResult({ turn }) {
    const store = useMemo(() => {
        let s = createSurfaceStore()
        for (const item of turn.messages || []) {
            s = applyA2uiMessage(s, item.msg || item)
        }
        return s
    }, [turn.messages])
    const surfaceId = Object.keys(store.surfaces)[0] || ''
    const text = answerText(turn.answer)

    return (
        <div className="agent-chat-result">
            <div className="agent-chat-answer">
                <ColorIcon name="Robot" size={14} /> <span>{text || '（后端未返回文本）'}</span>
            </div>
            <div className="agent-chat-surface">
                <div className="agent-chat-frames-head">
                    <ColorIcon name="Appstore" size={13} /> A2UI 界面
                    <span className="agent-chat-layer">命中：{turn.layer || '基础应答'}</span>
                </div>
                {surfaceId ? (
                    <A2uiSurface store={store} surfaceId={surfaceId} emptyHint="等待界面下发…" />
                ) : (
                    <div className="agent-chat-no-surface">这一轮后端没有下发界面，试试「帮我看看订单」或「点餐」相关问题</div>
                )}
            </div>
        </div>
    )
}

/** AI 对话通道主组件 */
function AgentRemoteChannel() {
    const [scope, setScope] = useState('agui')
    const [draft, setDraft] = useState('')
    const [pending, setPending] = useState(false)
    const [turns, setTurns] = useState([])
    const seqRef = useRef(0)
    const controllerRef = useRef(null)
    /* threadId 按 scope 分开存（AG-UI 与 A2UI 是两段不同会话，不能互相覆盖）；
       只放 ref、不进返回值（react-hooks v7），读写都在事件回调 / Promise 回调里。 */
    const threadsRef = useRef({})

    /** 申领一次指定 scope 的 threadId 并沿用（后端下发，前端不自造；失败也不阻塞提问） */
    const ensureThreadFor = useCallback((forScope) => {
        if (threadsRef.current[forScope]) return Promise.resolve(threadsRef.current[forScope])
        return createSessionClient({ url: SESSION_ENDPOINT }).open({ resume: '', scope: forScope })
            .then((res) => {
                const id = res?.ok && res?.session?.threadId ? res.session.threadId : ''
                threadsRef.current[forScope] = id
                return id
            })
            .catch(() => {
                threadsRef.current[forScope] = ''
                return ''
            })
    }, [])

    useEffect(() => () => {
        if (controllerRef.current) controllerRef.current.abort()
    }, [])

    const ask = useCallback((text) => {
        const input = String(text || '').trim()
        if (!input || pending) return
        /* 请求期间用户可能切 scope：把本轮 scope 快照下来，整条链路用它，避免串会话 */
        const turnScope = scope
        seqRef.current += 1
        const id = `chat_${seqRef.current}`
        const startedAt = Date.now()
        const controller = typeof AbortController === 'function' ? new AbortController() : null
        controllerRef.current = controller
        setDraft('')
        setPending(true)
        setTurns((prev) => [...prev, { id, text: input, scope: turnScope, answer: null, frames: [], messages: [], layer: null, status: 'streaming', error: null }])

        const finish = (patch) => setTurns((prev) => prev.map((t) => (t.id === id ? { ...t, ...patch, elapsedMs: Date.now() - startedAt } : t)))

        ensureThreadFor(turnScope).then((threadId) => createTurnClient({ url: TURN_ENDPOINT }).ask({
            input,
            scope: turnScope,
            threadId,
            runId: '',
            surfaceId: '',
            signal: controller?.signal,
        })).then((res) => {
            const stopped = controller?.signal.aborted
            if (stopped) {
                finish({ status: 'stopped', error: '已停止' })
                return
            }
            if (!res.ok) {
                finish({ status: 'error', error: res.error || '请求失败' })
                return
            }
            const data = res.data || {}
            /* 服务端下发的 threadId 为权威，按 scope 记下来续用下一轮（前端不自造） */
            if (data.threadId) threadsRef.current[turnScope] = data.threadId
            finish({
                answer: data.answer,
                frames: data.frames || [],
                messages: data.messages || [],
                caseId: data.caseId || null,
                layer: data.layer || null,
                status: 'done',
                error: null,
            })
        }).catch((err) => {
            const stopped = controller?.signal.aborted
            finish({ status: stopped ? 'stopped' : 'error', error: stopped ? '已停止' : err?.message || String(err) })
        }).finally(() => {
            if (controllerRef.current === controller) controllerRef.current = null
            setPending(false)
        })
    }, [pending, scope, ensureThreadFor])

    const stop = useCallback(() => {
        if (controllerRef.current) controllerRef.current.abort()
    }, [])

    const clear = useCallback(() => setTurns([]), [])

    return (
        <div className="agent-remote">
            <div className="agent-remote-head">
                <ColorIcon name="Global" size={16} />
                <div className="agent-remote-title">
                    <strong>AI Agent 对话通道</strong>
                    <span>同一句输入，走后端三层路由，看事件流或界面</span>
                </div>
                <button type="button" className="agent-remote-clear" onClick={clear} disabled={!turns.length} title="清空对话">
                    <ColorIcon name="Delete" size={13} /> 清空
                </button>
            </div>

            <div className="agent-remote-scopes" role="tablist" aria-label="选择回答形态">
                {SCOPES.map((s) => (
                    <button
                        key={s.key}
                        type="button"
                        role="tab"
                        aria-selected={scope === s.key}
                        className={`agent-remote-scope ${scope === s.key ? 'is-active' : ''}`}
                        onClick={() => setScope(s.key)}
                        title={s.desc}
                    >
                        <ColorIcon name={s.icon} size={14} /> {s.label}
                    </button>
                ))}
            </div>

            <div className="agent-remote-config">
                <input
                    type="text"
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); ask(draft) } }}
                    placeholder={scope === 'agui' ? '问一句，看 Agent 的事件推理…（如：上月各渠道营收）' : '问一句，让 Agent 下发界面…（如：帮我看看订单 / 点一杯咖啡）'}
                    aria-label="对 Agent 提问"
                    className="agent-remote-task"
                    disabled={pending}
                />
                <button type="button" className="agent-remote-send" onClick={() => ask(draft)} disabled={pending || !draft.trim()}>
                    {pending ? '生成中…' : '发送'}
                </button>
                {pending && <button type="button" className="agent-remote-abort" onClick={stop}>停止</button>}
            </div>

            <div className="agent-remote-stream">
                {turns.length === 0 && (
                    <div className="agent-remote-empty">输入任意问题，后端会给回答；试试上面的示例问题，无需自己造数据。</div>
                )}
                {turns.map((turn) => (
                    <div key={turn.id} className={`agent-remote-turn status-${turn.status}`}>
                        <div className="agent-remote-msg role-user">
                            <span className="agent-remote-role">我</span>
                            <span>{turn.text}</span>
                        </div>
                        {turn.status === 'streaming' && <div className="agent-remote-wait"><ColorIcon name="FieldTime" size={13} /> Agent 正在思考…</div>}
                        {turn.status === 'error' && <div className="agent-remote-error">出错：{turn.error}</div>}
                        {turn.status === 'done' && (
                            turn.scope === 'a2ui'
                                ? <A2uiResult turn={turn} />
                                : <AguiResult turn={turn} />
                        )}
                    </div>
                ))}
            </div>
        </div>
    )
}

export default memo(AgentRemoteChannel)
