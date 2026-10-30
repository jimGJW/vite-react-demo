import { Card } from 'antd'
import { memo, useCallback, useMemo, useRef, useState } from 'react'
import { useI18n } from '@i18n/index.js'
import SkillPicker from './SkillPicker.jsx'

/**
 * 演示五：断线重连策略 —— 流式连接遇到不稳定网络时的三种主流恢复策略：
 * ① 失败即停（不重连，把恢复交给用户手动触发）
 * ② 固定间隔重试（每 800ms 试一次，简单可预测）
 * ③ 指数退避（400ms 起步逐次翻倍，SSE/长连接网关的标准做法，避免风暴）
 * 三个面板共用同一份故障时间表（前两次尝试必失败、第三次成功），对比只看策略本身：
 * 观察恢复耗时、重试日志与最终状态。
 */

const STRATS = ['none', 'fixed', 'backoff']
/* 同一份故障时间表：第 1、2 次连接失败，第 3 次成功 */
const FAIL_UNTIL = 2
const CONNECT_MS = 300
const FIXED_GAP = 800
const BACKOFF_BASE = 400
const PAYLOAD_CHARS = 42

const STRAT_COLORS = { none: '#fa541c', fixed: '#722ed1', backoff: '#13c2c2' }

/**
 * 重连播放器：connect 递归排程——每次尝试 300ms，前两次必失败、之后成功。
 * none 失败即停；fixed 每 800ms 固定重试；backoff 以 400ms 起步按 2^n 逐次翻倍。
 * 单定时器槽 timerRef 即可：任意时刻至多只有一个「连接或等待重试」在计时。
 * @param {{mode: 'none'|'fixed'|'backoff'}} props 重试策略
 * @returns {{status: string, attempt: number, log: Array, elapsedMs: number|null, start: Function, reset: Function}} 状态与控制句柄
 */
function useRetryPlayer({ mode }) {
  const [status, setStatus] = useState('idle') // idle | connecting | failed | ok
  const [attempt, setAttempt] = useState(0)
  const [log, setLog] = useState([])
  const [elapsedMs, setElapsedMs] = useState(null)
  const timerRef = useRef(0)
  const startedAtRef = useRef(0)

  const clear = useCallback(() => clearTimeout(timerRef.current), [])

  const pushLog = useCallback((line) => setLog((l) => [...l.slice(-5), line]), [])

  const start = useCallback(() => {
    clear()
    startedAtRef.current = Date.now()
    setLog([])
    setAttempt(0)
    setElapsedMs(null)

    /* 递归排程：连接 → 成功收口 / 失败按策略间隔重试 */
    const connect = (n) => {
      setAttempt(n)
      setStatus('connecting')
      timerRef.current = setTimeout(() => {
        const ok = n > FAIL_UNTIL
        pushLog({ n, ok })
        if (ok) {
          setStatus('ok')
          setElapsedMs(Date.now() - startedAtRef.current)
          return
        }
        if (mode === 'none') {
          setStatus('failed')
          setElapsedMs(Date.now() - startedAtRef.current)
          return
        }
        const gap = mode === 'fixed' ? FIXED_GAP : BACKOFF_BASE * 2 ** (n - 1)
        timerRef.current = setTimeout(() => connect(n + 1), gap)
      }, CONNECT_MS)
    }
    connect(1)
  }, [clear, mode, pushLog])

  const reset = useCallback(() => {
    clear()
    setStatus('idle')
    setAttempt(0)
    setLog([])
    setElapsedMs(null)
  }, [clear])

  return { status, attempt, log, elapsedMs, start, reset }
}

/** 单策略面板：尝试日志（成功/失败着色）+ 恢复耗时 + 状态徽章，重试过程全程可见 */
function RetryPanel({ mode }) {
  const { t } = useI18n()
  const { status, log, elapsedMs, start, reset } = useRetryPlayer({ mode })

  const badge = {
    idle: <span className="agent-lab__retry-badge">{t('agent.retryIdle')}</span>,
    connecting: <span className="agent-lab__retry-badge agent-lab__retry-badge--wait">{t('agent.retryConnecting')}</span>,
    failed: <span className="agent-lab__retry-badge agent-lab__retry-badge--fail">{t('agent.retryFail')}</span>,
    ok: <span className="agent-lab__retry-badge agent-lab__retry-badge--ok">{t('agent.retryOk')}</span>,
  }[status]

  return (
    <Card
      size="small"
      className="agent-lab__demo-panel"
      title={(
        <span className="agent-lab__demo-title">
          <span className="agent-lab__demo-dot" style={{ background: STRAT_COLORS[mode] }} />
          {t(`agent.retry-${mode}`)}
        </span>
      )}
      extra={badge}
    >
      <ul className="agent-lab__retry-log">
        {log.map((l, i) => (
          <li key={i} className={l.ok ? 'is-ok' : 'is-fail'}>
            {t('agent.retryAttempt', { n: l.n })} · {l.ok ? t('agent.retryOk') : t('agent.retryFail')}
          </li>
        ))}
        {elapsedMs != null ? (
          <li className={status === 'ok' ? 'is-payload' : 'is-fail'}>
            {status === 'ok' ? `${t('agent.labChars')} ${PAYLOAD_CHARS} · ` : ''}{Math.round(elapsedMs / 100) / 10}s
          </li>
        ) : null}
        {log.length === 0 && status === 'idle' ? <li className="is-idle">—</li> : null}
      </ul>
      <div className="agent-lab__demo-actions">
        {status !== 'connecting' ? (
          <button type="button" className="agent-lab__btn" onClick={start}>{t('agent.labStart')}</button>
        ) : null}
        {status !== 'idle' ? (
          <button type="button" className="agent-lab__btn agent-lab__btn--ghost" onClick={reset}>{t('agent.labReset')}</button>
        ) : null}
        {status === 'connecting' ? <span className="agent-lab__retry-spin" aria-hidden="true" /> : null}
      </div>
    </Card>
  )
}

const MemoPanel = memo(RetryPanel)

/** 演示五入口：技能勾选条 + 三种重试策略面板并排（对比结论：指数退避恢复更快且不制造重试风暴） */
function RetryDemo() {
  const { t } = useI18n()
  const [picked, setPicked] = useState(STRATS)

  const pickOptions = useMemo(() => STRATS.map((s) => ({ label: t(`agent.retry-${s}`), value: s })), [t])
  const onPick = useCallback((vals) => setPicked(vals), [])
  const activeStrats = useMemo(() => STRATS.filter((s) => picked.includes(s)), [picked])

  return (
    <div className="agent-lab__demo">
      <p className="agent-lab__hint">{t('agent.labHintRetry')}</p>
      <SkillPicker options={pickOptions} value={picked} onChange={onPick} />
      <div className="agent-lab__demo-row">
        {activeStrats.map((s) => (
          <MemoPanel key={s} mode={s} />
        ))}
      </div>
    </div>
  )
}

export default memo(RetryDemo)
