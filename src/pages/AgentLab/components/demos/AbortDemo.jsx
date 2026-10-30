import { memo, useCallback, useMemo, useRef, useState } from 'react'
import { useI18n } from '@i18n/index.js'
import SkillPicker from './SkillPicker.jsx'
import DemoPanel from '../common/DemoPanel.jsx'
import DemoLog from '../common/DemoLog.jsx'
import DemoBadge from '../common/DemoBadge.jsx'

/**
 * 演示九：请求取消与超时 —— 同一条 1.6 秒的慢流式请求，三种取消策略并排：
 * ① 手动取消：用户点「停止」即 AbortController.abort()，已输出部分保留
 * ② 超时自动中断：700ms 无进展即放弃，前端兜底防「永远转圈」
 * ③ 切换会话取消旧请求：500ms 时模拟切换会话，旧请求立即中断、新请求接力完成
 * 中断不是失败：已输出的字符都保留（AbortController 语义）。
 */

const STRATS = ['manual', 'timeout', 'stale']
const COLORS = { manual: '#fa541c', timeout: '#722ed1', stale: '#13c2c2' }
const STREAM_MS = 1600
const TIMEOUT_MS = 700
const SWITCH_MS = 500
const CHARS = 42

/** 每 100ms 一次 tick，每次 +3 字 */
const TICK_MS = 100
const TICK_CHARS = 3

/**
 * 单面板播放器：按 mode 驱动一条模拟流式请求的输出与取消。
 * 所有定时器收进 timersRef 批量清理，重开/重置先 clearAll，切走面板卸载即停。
 * 中断语义：abort 后已输出字符保留（n 不回退），仅状态记为 canceled。
 * @param {{mode: 'manual'|'timeout'|'stale'}} props 演示的取消策略
 * @returns {{status: string, chars: number, log: Array, start: Function, stop: Function, reset: Function}} 状态与控制句柄
 */
function useAbortPlayer({ mode }) {
  const { t } = useI18n()
  const [status, setStatus] = useState('idle') // idle | streaming | canceled | ok
  const [chars, setChars] = useState(0)
  const [log, setLog] = useState([])
  const timersRef = useRef([])
  const abortRef = useRef(() => {})

  // 清空所有定时器（重开 / 重置时先调用）
  const clearAll = useCallback(() => {
    timersRef.current.forEach(clearTimeout)
    timersRef.current = []
  }, [])

  // 追加一条事件日志（只保留最近 6 条）
  const pushLog = useCallback((line) => setLog((l) => [...l.slice(-5), line]), [])

  /** 单条流式请求：从 0 输出到 CHARS，返回 abort 句柄 */
  const runStream = useCallback((onDone, onAborted) => {
    let n = 0
    let aborted = false
    // 中断句柄：幂等，重复调用只生效一次
    const abort = () => {
      // 幂等：已中断或已输出完则不再触发回调
      if (aborted || n >= CHARS) return
      aborted = true
      onAborted(n)
    }
    abortRef.current = abort
    // 逐字输出的节拍函数：每 TICK_MS 推进 TICK_CHARS 个字符
    const tick = () => {
      // 每 100ms 推进 3 个字符；已中断则停止调度
      if (aborted) return
      n = Math.min(n + TICK_CHARS, CHARS)
      setChars(n)
      if (n >= CHARS) {
        onDone()
        return
      }
      timersRef.current.push(setTimeout(tick, TICK_MS))
    }
    timersRef.current.push(setTimeout(tick, TICK_MS))
    return abort
  }, [])

  // 按 mode 启动对应取消策略的流式播放
  const start = useCallback(() => {
    clearAll()
    setStatus('streaming')
    setChars(0)
    setLog([])

    if (mode === 'manual') {
      runStream(
        () => setStatus('ok'),
        (n) => {
          setChars(n)
          setStatus('canceled')
          pushLog({ text: `${t('agent.abortCanceled')} · ${t('agent.abortCharsAt', { n })}` })
        },
      )
      return
    }

    if (mode === 'timeout') {
      const abort = runStream(
        () => setStatus('ok'),
        (n) => {
          setChars(n)
          setStatus('canceled')
        },
      )
      timersRef.current.push(setTimeout(() => {
        abort()
        setStatus((s) => (s === 'streaming' ? 'canceled' : s))
        pushLog({ text: `${t('agent.abortTimeoutHit')} · ${t('agent.abortCharsAt', { n: Math.round((TIMEOUT_MS / STREAM_MS) * CHARS) })}` })
      }, TIMEOUT_MS))
      return
    }

    /* stale：500ms 切换会话 → 中断请求 #1 → 立刻接力请求 #2 */
    runStream(
      () => setStatus('ok'),
      (n) => {
        setChars(0)
        pushLog({ text: `${t('agent.abortReq1')} · ${t('agent.abortSwitched')} · ${t('agent.abortCharsAt', { n })}` })
        runStream(
          () => setStatus('ok'),
          () => setStatus('canceled'),
        )
      },
    )
    timersRef.current.push(setTimeout(() => abortRef.current(), SWITCH_MS))
  }, [clearAll, mode, pushLog, runStream, t])

  // 取消进行中的流式请求（手动策略用）
  const stop = useCallback(() => abortRef.current(), [])

  // 重置面板到 idle（清定时器 + 清状态）
  const reset = useCallback(() => {
    clearAll()
    setStatus('idle')
    setChars(0)
    setLog([])
  }, [clearAll])

  return { status, chars, log, start, stop, reset }
}

/** 单策略面板：进度条 + 事件日志 + 开始/停止/重置，memo 化避免兄弟面板联动重渲染 */
function AbortPanel({ mode }) {
  const { t } = useI18n()
  const { status, chars, log, start, stop, reset } = useAbortPlayer({ mode })

  const badgeMap = {
    idle: { tone: undefined, text: t('agent.toolIdle') },
    streaming: { tone: 'wait', text: t('agent.abortStreaming') },
    canceled: { tone: 'fail', text: t('agent.abortCanceled') },
    ok: { tone: 'ok', text: t('agent.abortOk') },
  }
  const b = badgeMap[status]

  return (
    <DemoPanel color={COLORS[mode]} title={t(`agent.abort-${mode}`)} badge={<DemoBadge tone={b.tone}>{b.text}</DemoBadge>}>
      <div className="agent-lab__demo-meter">
        <div className="agent-lab__demo-bar" style={{ width: `${Math.round((chars / CHARS) * 100)}%` }} />
      </div>
      <DemoLog items={[
        ...log.map((l) => ({ text: l.text, tone: 'payload' })),
        ...(status !== 'idle' ? [{ text: t('agent.abortCharsAt', { n: chars }), tone: status === 'canceled' ? 'fail' : 'ok' }] : []),
      ]} />
      <div className="agent-lab__demo-actions">
        {status === 'idle' || status === 'canceled' || status === 'ok' ? (
          <button type="button" className="agent-lab__btn" onClick={start}>{t('agent.labStart')}</button>
        ) : null}
        {status === 'streaming' && mode === 'manual' ? (
          <button type="button" className="agent-lab__btn agent-lab__btn--ghost" onClick={stop}>{t('agent.labStop')}</button>
        ) : null}
        {status === 'streaming' && mode !== 'manual' ? <span className="agent-lab__retry-spin" aria-hidden="true" /> : null}
        {status !== 'idle' ? (
          <button type="button" className="agent-lab__btn agent-lab__btn--ghost" onClick={reset}>{t('agent.labReset')}</button>
        ) : null}
      </div>
    </DemoPanel>
  )
}

const MemoPanel = memo(AbortPanel)

/** 演示九入口：技能勾选条（取消勾选即整块卸载、定时器随之清理）+ 三种取消策略面板并排 */
function AbortDemo() {
  const { t } = useI18n()
  const [picked, setPicked] = useState(STRATS)
  // 技能勾选变化（取消勾选即卸载对应面板、清理定时器）
  const onPick = useCallback((vals) => setPicked(vals), [])
  const pickOptions = useMemo(() => STRATS.map((s) => ({ label: t(`agent.abort-${s}`), value: s })), [t])
  const active = useMemo(() => STRATS.filter((s) => picked.includes(s)), [picked])

  return (
    <div className="agent-lab__demo">
      <p className="agent-lab__hint">{t('agent.labHintAbort')}</p>
      <SkillPicker options={pickOptions} value={picked} onChange={onPick} />
      <div className="agent-lab__demo-row">
        {active.map((s) => <MemoPanel key={s} mode={s} />)}
      </div>
    </div>
  )
}

export default memo(AbortDemo)
