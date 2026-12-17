/**
 * UniversalPageAgent.jsx · 通用页面 Agent 控制台（组装与状态编排）
 * ===============================================================
 * 自然语言指令 → 解析为 action 列表 → 经桥接层执行并回显历史/统计。
 *
 * 四类实现各自独立：lib/nlp.js（解析）、lib/dom.js（DOM 原语）、
 * lib/directBridge.js（直接操作当前页）、lib/iframeBridge.js（postMessage 跨 iframe）。
 * 升级新增：lib/commandPalette.js（斜杠命令）、lib/historyTools.js（历史筛选/导出/统计纯函数）、
 * components/AgentResultDetail.jsx（执行结果直接展示）。
 * 注：本地执行不展示 AG-UI 事件流——结果由 AgentResultDetail 呈现；协议能力仅在远端对话面板使用。
 *
 * React 19 编排：useEffectEvent 收编「在异步回调里读最新状态」的回调，
 * 取代旧的 xxxRef.current 补丁；useDeferredValue 让历史搜索输入不阻塞渲染；
 * useTransition 把「模式切换 / 历史移除」这类更新标记为非紧急。
 *
 * 关键约定：桥接层在执行时才构建（避免渲染期读 ref）；iframe 模式消息带 5s 超时与协议头过滤；
 * 每次执行的结果直接挂到历史项并由结果卡片呈现；HITL 预览经确认后才真正执行。
 * 数据来源：用户输入文本 + 语音识别（本地 Whisper） + 会话恢复（sessionStorage）。
 * 改坏影响：Agent 页核心功能失效；语音助手 pendingTask 消费联动失效。
 * 依赖/插件：@huggingface/transformers（经 useWhisperRecorder 间接引入，本地 ONNX 推理）。
 */
import {
  useState, useCallback, useEffect, useMemo, useRef,
  useEffectEvent, useDeferredValue, useTransition,
} from 'react'
import useWhisperRecorder from '@/hooks/useWhisperRecorder'
import ColorIcon from '@components/ColorIcon/index.jsx'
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
import { failedActionIndexes } from './lib/aguiBridge.js'
import { filterCommands, commandQuery, isCommandMode } from './lib/commandPalette.js'
import { exportHistoryJson, filterHistory, summarizeHistory } from './lib/historyTools.js'
import {
  createWorkflow, exportWorkflows, importWorkflows, removeWorkflow, saveWorkflow, validateWorkflowInput,
} from './lib/workflow.js'
import { loadWorkflows, saveWorkflows } from './lib/workflowPersistence.js'
import AgentHeader from './components/AgentHeader.jsx'
import AgentStatsBar from './components/AgentStatsBar.jsx'
import AgentHistory from './components/AgentHistory.jsx'
import AgentHistoryToolbar from './components/AgentHistoryToolbar.jsx'
import AgentVoiceStatus from './components/AgentVoiceStatus.jsx'
import AgentInputRow from './components/AgentInputRow.jsx'
import AgentShortcuts from './components/AgentShortcuts.jsx'
import AgentPlanPreview from './components/AgentPlanPreview.jsx'
import AgentRemoteChannel from './components/AgentRemoteChannel.jsx'
import AgentWorkflows from './components/AgentWorkflows.jsx'
import './index.scss'

/**
 * 通用页面 Agent 控制台组件。
 * @param {{onExecute?: Function, onAgentExecute?: Function, className?: string, iframeRef?: React.RefObject, mode?: 'direct'|'iframe', router?: object, pendingTask?: string, onPendingTaskConsumed?: Function}} props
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
    compact = false,
}) => {
    const { t } = useI18n()

    // —— 会话恢复：只在首次挂载读一次 sessionStorage（惰性初始化）——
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

    // —— 升级态：HITL 计划预览 / 历史筛选 / 命令面板 / 远端通道 ——
    const [plan, setPlan] = useState(null)            // { task, actions, source }
    const [historyQuery, setHistoryQuery] = useState('')
    const [historyStatus, setHistoryStatus] = useState('all')
    const [activeCommand, setActiveCommand] = useState(-1)
    const [remoteOpen, setRemoteOpen] = useState(false)
    // 指令宏：长期记忆（localStorage），惰性读取一次；无宏时默认收起保持布局紧凑
    const [workflows, setWorkflows] = useState(() => loadWorkflows())
    const [workflowCollapsed, setWorkflowCollapsed] = useState(() => loadWorkflows().length === 0)
    const [, startTransition] = useTransition()
    const runSeqRef = useRef(0)

    const internalIframeRef = useRef(null)
    const agentIdRef = useRef(0)
    const pendingHandlersRef = useRef(new Map())
    const activeIframeRef = externalIframeRef || internalIframeRef

    // 会话变化即落盘（sessionStorage 同一标签页跨路由存活，关标签即清）
    useEffect(() => {
        saveAgentSession({ history, mode, inputValue })
    }, [history, mode, inputValue])

    // 宏变化即落盘（localStorage 跨会话长期保留）
    useEffect(() => {
        saveWorkflows(workflows)
    }, [workflows])

    // 搜索框输入走 deferred，长历史下不阻塞渲染（React 19 useDeferredValue）
    const deferredQuery = useDeferredValue(historyQuery)
    const visibleHistory = useMemo(
        () => filterHistory(history, { status: historyStatus, query: deferredQuery }),
        [history, historyStatus, deferredQuery],
    )
    const stats = useMemo(() => summarizeHistory(history), [history])

    // —— 命令面板候选：输入以 / 开头才派生 ——
    const commands = useMemo(
        () => (isCommandMode(inputValue) ? filterCommands(commandQuery(inputValue)) : []),
        [inputValue],
    )

    // 外部注入的待执行任务（如语音助手送来的文本）：回填输入框并通知消费。
    // useEffectEvent：回调读最新的 onPendingTaskConsumed，但不必让 effect 依赖它而反复订阅。
    const notifyPendingConsumed = useEffectEvent(() => {
        onPendingTaskConsumed?.()
    })
    useEffect(() => {
        if (!pendingTask) return
        const task = pendingTask
        // 延后到微任务再回填，避免在 effect 同步阶段 setState 触发级联渲染
        queueMicrotask(() => {
            setInputValue(task)
            notifyPendingConsumed()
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

    // 监听 iframe 回传消息，按协议头 / id 匹配并 resolve 对应 pending 请求
    useEffect(() => {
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

    /**
     * 真正执行一批已解析的动作（HITL 确认后 / 直接模式都走这里）。
     * @param {string} task 原始指令文本
     * @param {Array} actions 已解析动作
     * @param {string} source 来源：input/voice/redo/retry/preview
     */
    const executePlan = useCallback(async (task, actions, source = 'input') => {
        if (!actions?.length) return
        const bridge = mode === 'direct' ? createDirectBridge(router) : createIframeBridge(sendBridgeMessage)
        setIsLoading(true)
        setInputValue('')
        setPlan(null)
        setStatusMsg(t('agent.status.parsing', { task: task.length > 20 ? `${task.slice(0, 20)}…` : task }))

        const startedAt = Date.now()
        runSeqRef.current += 1
        const appendHistory = (item) =>
            setHistory((prev) => [
                {
                    ...item,
                    timestamp: new Date().toLocaleTimeString(),
                    fromVoice: source === 'voice',
                    // 唯一 id：递增序号 + 时间戳，避免同毫秒重做/重试撞 key
                    id: `${startedAt}-${runSeqRef.current}`,
                },
                ...prev,
            ])

        try {
            const { results } = await executeActions(actions, bridge)
            if (hasNavigateAction(actions)) markAgentNavigated()
            const successCount = results.filter((r) => r.result.ok).length
            const failCount = results.length - successCount

            const summary =
                failCount === 0
                    ? t('agent.summary.allSuccess', { count: actions.length })
                    : failCount > 0 && successCount === 0
                      ? t('agent.summary.allFail', { count: actions.length })
                      : t('agent.summary.partial', { success: successCount, total: actions.length })

            appendHistory({ task, actions, results, summary })
            onExecute?.(task, { actions, results, successCount, failCount })
            onAgentExecute?.(task, { actions, results, successCount, failCount })
            setStatusMsg(
                failCount === 0
                    ? t('agent.status.done', { summary })
                    : successCount === 0
                      ? t('agent.status.failed', { summary })
                      : t('agent.status.partialDone', { summary }),
            )
        } catch (error) {
            console.error('执行错误:', error)
            appendHistory({ task, actions, results: [], summary: '', error: error.message })
            setStatusMsg(t('agent.status.error', { message: error.message }))
        } finally {
            setIsLoading(false)
        }
    }, [mode, router, sendBridgeMessage, t, onExecute, onAgentExecute])

    /**
     * 解析一段指令并决定直接执行还是进入 HITL 预览。
     * previewOnly=true 时只解析并展示计划，不执行。
     */
    const runTask = useCallback(async (taskText, source = 'input', previewOnly = false) => {
        const task = (taskText || '').trim()
        if (!task) return
        const actions = parseToActions(task)
        if (!actions.length) return
        if (previewOnly) {
            setPlan({ task, actions, source })
            setStatusMsg(`已解析 ${actions.length} 个动作，请确认执行计划`)
            return
        }
        await executePlan(task, actions, source)
    }, [executePlan])

    // 事件处理器用 useCallback 写全依赖（React v7 禁止把 useEffectEvent 传给子组件 / 赋值）。
    // runTask / executePlan 本身是稳定的 useCallback，依赖链清晰，不需要 xxxRef 补丁。
    const runTaskEvent = useCallback((taskText, source) => {
        runTask(taskText, source)
    }, [runTask])
    const executeCurrentEvent = useCallback(() => {
        if (inputValue.trim()) runTask(inputValue)
    }, [inputValue, runTask])
    const confirmPlanEvent = useCallback(() => {
        if (plan) executePlan(plan.task, plan.actions, plan.source === 'voice' ? 'voice' : 'preview')
    }, [plan, executePlan])

    // 语音识别：结果填入输入框并自动执行
    const whisper = useWhisperRecorder({
        onResult: (text) => {
            const normalized = normalizeVoiceText(text)
            setInputValue(normalized)
            setStatusMsg(
                t('agent.status.recognized', { text: normalized }) +
                    (normalized !== text ? t('agent.status.corrected', { text }) : ''),
            )
            setTimeout(() => runTask(normalized, 'voice'), 120)
        },
        onError: (e) => {
            setStatusMsg(t('agent.status.voiceFailed', { message: e?.message || e }))
        },
    })

    /** 键盘：命令面板打开时 ↑↓ 选择 / Tab·Enter 采纳 / Esc 关闭；否则 Enter 执行 */
    const handleKeyDown = useCallback((e) => {
        if (commands.length > 0) {
            if (e.key === 'ArrowDown') {
                e.preventDefault()
                setActiveCommand((i) => (i + 1) % commands.length)
                return
            }
            if (e.key === 'ArrowUp') {
                e.preventDefault()
                setActiveCommand((i) => (i <= 0 ? commands.length - 1 : i - 1))
                return
            }
            if (e.key === 'Tab' || (e.key === 'Enter' && !e.shiftKey && activeCommand >= 0)) {
                e.preventDefault()
                const cmd = commands[activeCommand >= 0 ? activeCommand : 0]
                if (cmd) {
                    setInputValue(cmd.prompt)
                    setActiveCommand(-1)
                }
                return
            }
            if (e.key === 'Escape') {
                e.preventDefault()
                setInputValue('')
                setActiveCommand(-1)
                return
            }
        }
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            executeCurrentEvent()
        }
    }, [commands, activeCommand, executeCurrentEvent])

    // 切换 direct / iframe 执行模式（非紧急更新走 transition）
    const toggleMode = useCallback(() => {
        const next = mode === 'direct' ? 'iframe' : 'direct'
        startTransition(() => {
            setMode(next)
            setHistory([])
            setPlan(null)
        })
        clearAgentSession()
        setStatusMsg(next === 'direct' ? t('agent.status.directMode') : t('agent.status.iframeWaiting'))
    }, [mode, t])

    const handleClearHistory = useCallback(() => {
        startTransition(() => {
            setHistory([])
            setPlan(null)
        })
        clearAgentSession()
    }, [])

    const handleCopy = useCallback((task) => {
        navigator.clipboard?.writeText(task).then(
            () => setStatusMsg(t('agent.status.copied', { task })),
            () => setStatusMsg(t('agent.status.copyFailed')),
        )
    }, [t])

    const handleRedo = useCallback((task) => {
        runTaskEvent(task, 'redo')
    }, [runTaskEvent])

    /** 仅重试失败的动作：从该项 results 里挑失败下标，重跑这些动作 */
    const handleRetryFailed = useCallback((item) => {
        const indexes = failedActionIndexes(item.actions, item.results)
        if (!indexes.length) return
        const retryActions = indexes.map((i) => item.actions[i])
        const retryTask = `重试：${retryActions.map((a) => a.type).join('、')}`
        executePlan(retryTask, retryActions, 'retry')
    }, [executePlan])

    const handleDismiss = useCallback((item) => {
        startTransition(() => {
            setHistory((prev) => prev.filter((h) => (h.id || h.timestamp) !== (item.id || item.timestamp)))
        })
    }, [])

    const handleExport = useCallback(() => {
        const json = exportHistoryJson(history)
        const blob = new Blob([json], { type: 'application/json;charset=utf-8' })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `agent-history-${new Date().toISOString().slice(0, 10)}.json`
        document.body.appendChild(a)
        a.click()
        a.remove()
        URL.revokeObjectURL(url)
        setStatusMsg(`已导出 ${history.length} 条执行历史`)
    }, [history])

    const handleRunShortcut = useCallback((label) => {
        runTaskEvent(label)
    }, [runTaskEvent])

    const handleInputChange = useCallback((e) => {
        setInputValue(e.target.value)
        setActiveCommand(-1)
    }, [])

    const handlePickCommand = useCallback((cmd) => {
        setInputValue(cmd.prompt)
        setActiveCommand(-1)
    }, [])

    const handlePreview = useCallback(() => {
        if (inputValue.trim()) runTask(inputValue, 'input', true)
    }, [inputValue, runTask])

    const handleConfirmPlan = useCallback(() => {
        confirmPlanEvent()
    }, [confirmPlanEvent])

    const handleCancelPlan = useCallback(() => {
        setPlan(null)
        setStatusMsg('已取消执行计划')
    }, [])

    const toggleRemote = useCallback(() => {
        setRemoteOpen((v) => !v)
    }, [])

    /** 把当前输入框的指令存成宏；同名覆盖，id/时间在此事件里生成（不在渲染期读 Date.now） */
    const handleSaveWorkflow = useCallback((rawName) => {
        const check = validateWorkflowInput(rawName, inputValue)
        if (!check.ok) {
            setStatusMsg(check.error)
            return
        }
        const wf = createWorkflow({
            name: check.name,
            script: check.script,
            id: `wf-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            createdAt: new Date().toLocaleTimeString(),
        })
        setWorkflows((prev) => saveWorkflow(prev, wf))
        setWorkflowCollapsed(false)
        setStatusMsg(`已保存指令宏「${wf.name}」（${check.actions.length} 步）`)
    }, [inputValue])

    /** 一键重放宏：把整段脚本送回同一条解析→执行链，与手动执行完全同口径 */
    const handleRunWorkflow = useCallback((wf) => {
        if (isLoading) return
        runTaskEvent(wf.script, 'workflow')
    }, [isLoading, runTaskEvent])

    const handleRemoveWorkflow = useCallback((id) => {
        setWorkflows((prev) => removeWorkflow(prev, id))
        setStatusMsg('已删除指令宏')
    }, [])

    const handleExportWorkflows = useCallback(() => {
        const json = exportWorkflows(workflows)
        const blob = new Blob([json], { type: 'application/json;charset=utf-8' })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `agent-workflows-${new Date().toISOString().slice(0, 10)}.json`
        document.body.appendChild(a)
        a.click()
        a.remove()
        URL.revokeObjectURL(url)
        setStatusMsg(`已导出 ${workflows.length} 个指令宏`)
    }, [workflows])

    const handleImportWorkflows = useCallback((json) => {
        const imported = importWorkflows(json)
        if (!imported.length) {
            setStatusMsg('导入失败：JSON 中没有可执行的宏')
            return
        }
        setWorkflows((prev) => {
            let next = prev
            for (const wf of imported) next = saveWorkflow(next, wf)
            return next
        })
        setWorkflowCollapsed(false)
        setStatusMsg(`已导入 ${imported.length} 个指令宏`)
    }, [])

    const handleToggleWorkflowCollapsed = useCallback(() => {
        setWorkflowCollapsed((v) => !v)
    }, [])

    const statusCls = statusMsg.startsWith('✅') ? 'is-success' : statusMsg.startsWith('❌') ? 'is-error' : ''

    return (
        <div className={`universal-page-agent ${compact ? 'is-compact' : ''} ${className}`}>
            {/* 浮层已有自身 header，compact 时不再重复渲染控制台 header */}
            {!compact && (
                <AgentHeader
                    mode={mode}
                    onToggleMode={toggleMode}
                    remoteOpen={remoteOpen}
                    onToggleRemote={toggleRemote}
                    compact={compact}
                />
            )}
            {!compact && <AgentStatsBar stats={stats} onClear={handleClearHistory} />}

            {remoteOpen && <AgentRemoteChannel />}

            <AgentWorkflows
                workflows={workflows}
                currentScript={inputValue}
                collapsed={workflowCollapsed}
                onToggleCollapsed={handleToggleWorkflowCollapsed}
                onSave={handleSaveWorkflow}
                onRun={handleRunWorkflow}
                onRemove={handleRemoveWorkflow}
                onExport={handleExportWorkflows}
                onImport={handleImportWorkflows}
            />

            <div className={`agent-status-msg ${statusCls}`}>{statusMsg}</div>

            {mode === 'iframe' && (
                <div className="agent-iframe-config">
                    <input type="text" placeholder={t('agent.iframe.placeholder')} className="agent-iframe-input" />
                    <span className="agent-iframe-hint">{t('agent.iframe.hint')}</span>
                </div>
            )}

            {plan && (
                <AgentPlanPreview task={plan.task} actions={plan.actions} onConfirm={handleConfirmPlan} onCancel={handleCancelPlan} />
            )}

            {/* 执行历史：独立面板，检索工具栏作为面板头，与输入区明确分离 */}
            <section className="agent-history-panel">
                <div className="agent-history-panel-head">
                    <ColorIcon name="History" size={15} />
                    <strong>执行历史</strong>
                    <span className="agent-history-panel-count">{history.length}</span>
                </div>
                {history.length > 0 && (
                    <AgentHistoryToolbar
                        query={historyQuery}
                        onQueryChange={setHistoryQuery}
                        status={historyStatus}
                        onStatusChange={setHistoryStatus}
                        onExport={handleExport}
                        total={history.length}
                        visible={visibleHistory.length}
                    />
                )}
                <AgentHistory
                    items={visibleHistory}
                    onCopy={handleCopy}
                    onRedo={handleRedo}
                    onRetryFailed={handleRetryFailed}
                    onDismiss={handleDismiss}
                    emptyLabel={history.length > 0 && visibleHistory.length === 0 ? '没有匹配的历史记录' : undefined}
                />
            </section>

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
                onExecute={executeCurrentEvent}
                onKeyDown={handleKeyDown}
                isLoading={isLoading}
                whisper={whisper}
                commands={commands}
                activeCommand={activeCommand}
                onPickCommand={handlePickCommand}
                onHoverCommand={setActiveCommand}
                onPreview={handlePreview}
                compact={compact}
            />

            {!compact && <AgentShortcuts onRun={handleRunShortcut} />}
        </div>
    )
}

export default UniversalPageAgent
