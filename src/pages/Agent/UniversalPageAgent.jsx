/**
 * UniversalPageAgent.jsx · 通用页面 Agent 控制台（组装与状态编排）
 * ===============================================================
 * 自然语言指令 → 解析为 action 列表 → 经桥接层执行并回显历史/统计。
 * 四类实现各自独立：lib/nlp.js（解析）、lib/dom.js（DOM 原语）、
 * lib/directBridge.js（直接操作当前页）、lib/iframeBridge.js（postMessage 跨 iframe）。
 * 数据来源：用户输入文本 + useWhisperRecorder 语音识别结果（本地 Whisper 推理）。
 * 关键约定：桥接层在执行时才构建（避免渲染期读 ref）；语音/键盘回调经 ref 收编保稳定；
 * iframe 模式消息带 5s 超时与 AGENT_PROTOCOL 协议头过滤。
 * 改坏影响：Agent 页核心功能失效；语音助手 pendingTask 消费联动失效。
 * 依赖/插件：@huggingface/transformers（经 useWhisperRecorder 间接引入，本地 ONNX 推理）。
 */
import { useState, useCallback, useRef, useEffect, useMemo } from 'react'
import useWhisperRecorder from '@/hooks/useWhisperRecorder'
import { useI18n } from '@i18n/index.js'
import { AGENT_PROTOCOL, executeActions, normalizeVoiceText, parseToActions } from './lib/nlp.js'
import { createDirectBridge } from './lib/directBridge.js'
import { createIframeBridge } from './lib/iframeBridge.js'
import {
  clearAgentSession,
  consumeAgentNavigated,
  hasNavigateAction,
  loadAgentSession,
  markAgentNavigated,
  saveAgentSession,
} from './lib/sessionPersistence.js'
import AgentHeader from './components/AgentHeader.jsx'
import AgentStatsBar from './components/AgentStatsBar.jsx'
import AgentHistory from './components/AgentHistory.jsx'
import AgentVoiceStatus from './components/AgentVoiceStatus.jsx'
import AgentInputRow from './components/AgentInputRow.jsx'
import AgentShortcuts from './components/AgentShortcuts.jsx'
import './index.scss'

/**
 * 通用页面 Agent 控制台。
 *
 * 本文件只做「组装与状态编排」，四类实现各自独立：
 *   · lib/nlp.js          自然语言 → action 列表
 *   · lib/dom.js          浏览器 DOM 操作原语
 *   · lib/directBridge.js 直接模式（操作当前页）
 *   · lib/iframeBridge.js iframe 模式（postMessage）
 * 两种模式暴露同名动作表，因此执行逻辑无需分支。
 */
/**
 * 通用页面 Agent 控制台组件。
 * @param {{onExecute?: Function, onAgentExecute?: Function, className?: string, iframeRef?: React.RefObject, mode?: 'direct'|'iframe', router?: object, pendingTask?: string, onPendingTaskConsumed?: Function}} props 执行回调、模式、外部 iframe ref 与待消费任务
 * @returns {JSX.Element} Agent 控制台
 */
const UniversalPageAgent = ({
    onExecute,
    onAgentExecute,
    className = '',
    iframeRef: externalIframeRef,
    mode: externalMode,
    router,
    pendingTask,
    onPendingTaskConsumed,
}) => {
    const { t } = useI18n()
    // 重挂上下文恢复（移植自 hc-apm-mobile-old）：路由跳走再回来时恢复历史/模式/输入。
    // 只在首次挂载读一次 sessionStorage（惰性 useState 初始化），后续渲染不碰外部存储。
    // 命中「Agent 跳页标记」时额外提示一次，其余情况静默恢复。
    const [savedSession] = useState(() => loadAgentSession())
    const [returnedFromJump] = useState(() => consumeAgentNavigated())
    const [inputValue, setInputValue] = useState(savedSession?.inputValue ?? '')
    const [isLoading, setIsLoading] = useState(false)
    const [history, setHistory] = useState(savedSession?.history ?? [])
    const [mode, setMode] = useState(savedSession?.mode ?? externalMode ?? 'direct')
    const [statusMsg, setStatusMsg] = useState(() => {
        if (returnedFromJump) return t('agent.return.backFromJump')
        if (savedSession?.history?.length) return t('agent.return.restored')
        return (savedSession?.mode ?? externalMode ?? 'direct') === 'direct'
            ? t('agent.status.directMode')
            : t('agent.status.iframeWaiting')
    })
    const internalIframeRef = useRef(null)
    const agentIdRef = useRef(0)
    const pendingHandlersRef = useRef(new Map())

    // 会话变化即落盘（sessionStorage 同一标签页跨路由存活，关标签即清）
    useEffect(() => {
        saveAgentSession({ history, mode, inputValue })
    }, [history, mode, inputValue])

    const activeIframeRef = externalIframeRef || internalIframeRef

    // 外部注入的待执行任务（如语音助手送来的文本）：回填输入框并通知消费
    const consumeTaskRef = useRef(onPendingTaskConsumed)
    useEffect(() => { consumeTaskRef.current = onPendingTaskConsumed })
    // 消费外部注入的待执行任务：回填输入框并通知已消费
    useEffect(() => {
        if (!pendingTask) return
        const task = pendingTask
        // 延后到微任务再回填，避免在 effect 同步 setState 触发级联渲染
        queueMicrotask(() => {
            setInputValue(task)
            consumeTaskRef.current?.()
        })
    }, [pendingTask])

    /** 经 iframe 向目标页发送桥接命令，返回带 5s 超时的 Promise；iframe 未就绪则 reject */
    const sendBridgeMessage = useCallback((command, payload = {}) => {
        if (!activeIframeRef?.current?.contentWindow) {
            return Promise.reject(new Error(t('agent.errors.iframeNotReady')))
        }
        const id = ++agentIdRef.current
        const msg = { protocol: AGENT_PROTOCOL, id, command, payload }
        activeIframeRef.current.contentWindow.postMessage(msg, '*')
        return new Promise((resolve) => {
            const timer = setTimeout(() => {
                pendingHandlersRef.current.delete(id)
                resolve({ ok: false, error: t('agent.errors.timeout') })
            }, 5000)
            pendingHandlersRef.current.set(id, (result) => {
                clearTimeout(timer)
                pendingHandlersRef.current.delete(id)
                resolve(result)
            })
        })
    }, [activeIframeRef, t])

    // 监听 iframe 回传消息，按 AGENT_PROTOCOL / id 匹配并 resolve 对应 pending 请求
    useEffect(() => {
        // iframe 回传消息处理：协议不匹配直接忽略，ready 只更新状态，其余按 id 找到 pending 请求并 resolve
        const handler = (ev) => {
            if (!ev.data || ev.data.protocol !== AGENT_PROTOCOL) return
            if (ev.data.type === 'ready') {
                setStatusMsg(t('agent.status.iframeConnected'))
                return
            }
            const resolve = pendingHandlersRef.current.get(ev.data.id)
            if (resolve) resolve(ev.data.result)
        }
        window.addEventListener('message', handler)
        return () => window.removeEventListener('message', handler)
    }, [t])

    /** 核心执行逻辑：解析并执行一段指令文本 */
    const runTask = useCallback(async (taskText, source = 'input') => {
        const task = (taskText || '').trim()
        if (!task) return
        // 在执行时才构建桥接层，避免在渲染期把「会读 ref.current 的回调」传入工厂
        const bridge = mode === 'direct' ? createDirectBridge(router) : createIframeBridge(sendBridgeMessage)
        setIsLoading(true)
        setInputValue('')
        setStatusMsg(t('agent.status.parsing', { task: task.length > 20 ? `${task.slice(0, 20)}…` : task }))

        // 构造并追加一条执行历史记录
        const appendHistory = (item) =>
            setHistory((prev) => [
                { ...item, timestamp: new Date().toLocaleTimeString(), fromVoice: source === 'voice', id: `${Date.now()}-${Math.random()}` },
                ...prev,
            ])

        try {
            const actions = parseToActions(task)
            const { results } = await executeActions(actions, bridge)
            // Agent 发起的跳页记标记（只记一次、消费即清）：用户办完事回到 /agent 时提示上下文已恢复。
            // 用户自己点进其它页面不会经过这里，标记为空、不会误弹提示。
            if (hasNavigateAction(actions)) markAgentNavigated()
            const successCount = results.filter((r) => r.result.ok).length
            const failCount = results.length - successCount

            const summary =
                failCount === 0 && actions.length > 0
                    ? t('agent.summary.allSuccess', { count: actions.length })
                    : failCount > 0 && successCount === 0
                      ? t('agent.summary.allFail', { count: actions.length })
                      : t('agent.summary.partial', { success: successCount, total: actions.length })

            appendHistory({ task, actions, results, summary })
            onExecute?.(task, { actions, results, successCount, failCount })
            onAgentExecute?.(task, { actions, results, successCount, failCount })
            setStatusMsg(
                failCount === 0 && successCount > 0
                    ? t('agent.status.done', { summary })
                    : successCount === 0 && failCount > 0
                      ? t('agent.status.failed', { summary })
                      : t('agent.status.partialDone', { summary }),
            )
        } catch (error) {
            console.error('执行错误:', error)
            appendHistory({ task, error: error.message })
            setStatusMsg(t('agent.status.error', { message: error.message }))
        } finally {
            setIsLoading(false)
        }
    }, [onExecute, onAgentExecute, mode, router, sendBridgeMessage, t])

    // 执行当前输入框中的指令文本
    const executeTask = useCallback(async () => {
        if (!inputValue.trim()) return
        await runTask(inputValue)
    }, [inputValue, runTask])

    // runTask 每次重建（依赖 bridge / 回调）都会让下面的 whisper 回调失效，
    // 用 ref 收编最新引用，保证 onResult 里拿到的永远是最新的那一份。
    const runTaskRef = useRef(runTask)
    useEffect(() => { runTaskRef.current = runTask }, [runTask])

    /** 语音识别：结果填入输入框并自动执行 */
    const whisper = useWhisperRecorder({
        onResult: (text) => {
            const normalized = normalizeVoiceText(text)
            setInputValue(normalized)
            setStatusMsg(
                t('agent.status.recognized', { text: normalized }) +
                    (normalized !== text ? t('agent.status.corrected', { text }) : ''),
            )
            // 识别完成后自动执行（标记来源为 voice）
            setTimeout(() => runTaskRef.current(normalized, 'voice'), 120)
        },
        onError: (e) => {
            setStatusMsg(t('agent.status.voiceFailed', { message: e?.message || e }))
        },
    })

    // executeTask 随输入变化重建，用 ref 让键盘回调保持稳定引用
    const executeTaskRef = useRef(executeTask)
    useEffect(() => { executeTaskRef.current = executeTask }, [executeTask])

    // 回车提交指令（Shift+Enter 保留换行）
    const handleKeyDown = useCallback((e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            executeTaskRef.current()
        }
    }, [])

    // 切换 direct / iframe 执行模式并重置历史与状态
    const toggleMode = useCallback(() => {
        const next = mode === 'direct' ? 'iframe' : 'direct'
        setMode(next)
        setHistory([])
        clearAgentSession()
        setStatusMsg(
            next === 'direct' ? t('agent.status.directMode') : t('agent.status.iframeWaiting'),
        )
    }, [mode, t])

    // —— 统计（成功率、语音次数等）—— //
    const stats = useMemo(() => {
        let totalActions = 0
        let successActions = 0
        let failActions = 0
        let voiceCount = 0
        for (const item of history) {
            if (item.fromVoice) voiceCount += 1
            if (item.results) {
                for (const r of item.results) {
                    totalActions += 1
                    if (r.result?.ok) successActions += 1
                    else failActions += 1
                }
            }
        }
        const successRate = totalActions > 0 ? Math.round((successActions / totalActions) * 100) : null
        return { total: history.length, totalActions, successActions, failActions, voiceCount, successRate }
    }, [history])

    // 清空执行历史（同时清掉持久化的会话）
    const handleClearHistory = useCallback(() => {
        setHistory([])
        clearAgentSession()
    }, [])

    // 复制某条任务文本到剪贴板并提示结果
    const handleCopy = useCallback((task) => {
        navigator.clipboard?.writeText(task).then(
            () => setStatusMsg(t('agent.status.copied', { task })),
            () => setStatusMsg(t('agent.status.copyFailed')),
        )
    }, [t])

    // 重跑历史中的某条任务
    const handleRedo = useCallback((task) => {
        runTaskRef.current(task, 'redo')
    }, [])

    // 运行一条快捷指令
    const handleRunShortcut = useCallback((label) => {
        runTaskRef.current(label)
    }, [])

    // 同步输入框内容
    const handleInputChange = useCallback((e) => setInputValue(e.target.value), [])

    return (
        <div className={`universal-page-agent ${className}`}>
            <AgentHeader mode={mode} onToggleMode={toggleMode} />
            <AgentStatsBar stats={stats} onClear={handleClearHistory} />

            <div
                className={`agent-status-msg ${statusMsg.startsWith('✅') ? 'is-success' : statusMsg.startsWith('❌') ? 'is-error' : ''}`}
            >
                {statusMsg}
            </div>

            {mode === 'iframe' && (
                <div className="agent-iframe-config">
                    <input type="text" placeholder={t('agent.iframe.placeholder')} className="agent-iframe-input" />
                    <span className="agent-iframe-hint">{t('agent.iframe.hint')}</span>
                </div>
            )}

            <AgentHistory items={history} onCopy={handleCopy} onRedo={handleRedo} />

            {(whisper.modelState === 'loading' || whisper.recording || whisper.recognizing) && (
                <AgentVoiceStatus
                    recording={whisper.recording}
                    recognizing={whisper.recognizing}
                    modelState={whisper.modelState}
                    modelProgress={whisper.modelProgress}
                />
            )}

            <AgentInputRow
                value={inputValue}
                onChange={handleInputChange}
                onExecute={executeTask}
                onKeyDown={handleKeyDown}
                isLoading={isLoading}
                whisper={whisper}
            />

            <AgentShortcuts onRun={handleRunShortcut} />
        </div>
    )
}

export default UniversalPageAgent
