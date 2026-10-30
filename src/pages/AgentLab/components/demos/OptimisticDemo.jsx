import { memo, useCallback, useMemo, useRef, useState } from 'react'
import { useI18n } from '@i18n/index.js'
import SkillPicker from './SkillPicker.jsx'
import DemoPanel from '../common/DemoPanel.jsx'
import DemoBadge from '../common/DemoBadge.jsx'

/**
 * 演示十：乐观更新与回滚 —— 依次发送 3 条消息（第 2 条服务端必失败），三种上屏策略：
 * ① 等服务确认：消息在 ack 前不显示——最保守，失败无感但首字上屏慢（700ms）
 * ② 乐观上屏：点击瞬间 pending 上屏，失败就地变红回滚并提供重试——主流聊天体验
 * ③ 排队串行发送：消息入队逐条发送，失败暂停队列等待重试——强顺序场景（指令链）
 * 三面板共享同一份时序：延迟 700ms/条，#2 首次必失败。
 */

const STRATS = ['wait', 'optimistic', 'queue']
const COLORS = { wait: '#1677ff', optimistic: '#fa8c16', queue: '#13c2c2' }
const LAT_MS = 700
const MSG_KEYS = ['agent.optMsg1', 'agent.optMsg2', 'agent.optMsg3']
const FAIL_IDX = 1 // 第 2 条服务端必失败

/* 消息态：hidden | queued | pending | confirmed | failed | rolled */
const STATE_META = {
  hidden: { tone: undefined, key: 'agent.optHidden' },
  queued: { tone: 'wait', key: 'agent.optQueued' },
  pending: { tone: 'wait', key: 'agent.optPending' },
  confirmed: { tone: 'ok', key: 'agent.optConfirmed' },
  failed: { tone: 'fail', key: 'agent.optFailed' },
  rolled: { tone: 'fail', key: 'agent.optRolledBack' },
}

/**
 * 乐观更新播放器：以 states 数组编排三条消息的六态流转
 * （hidden/queued/pending/confirmed/failed/rolled）。
 * wait 模式等 ack 才上屏；optimistic 先 pending、失败就地回滚；queue 串行链失败即暂停。
 * 第 2 条（FAIL_IDX）首次必失败，重试后 retriedRef 置位放行。
 * @param {{mode: 'wait'|'optimistic'|'queue'}} props 上屏策略
 * @returns {{states: string[], paused: boolean, start: Function, retry: Function, reset: Function}} 状态与控制句柄
 */
function useOptPlayer({ mode }) {
  const [states, setStates] = useState(['hidden', 'hidden', 'hidden'])
  const [paused, setPaused] = useState(false)
  const timersRef = useRef([])
  const retriedRef = useRef(false)

  // 清空所有定时器
  const clearAll = useCallback(() => {
    timersRef.current.forEach(clearTimeout)
    timersRef.current = []
  }, [])

  // 在 ms 后入队一个定时器回调（统一收进 timersRef）
  const at = useCallback((ms, fn) => timersRef.current.push(setTimeout(fn, ms)), [])

  const setStateOf = useCallback((i, s) => {
    setStates((prev) => prev.map((v, j) => (j === i ? s : v)))
  }, [])

  const ack = useCallback((i, delay, onDone) => {
    at(delay, () => {
      if (i === FAIL_IDX && !retriedRef.current) {
        setStateOf(i, mode === 'optimistic' ? 'rolled' : 'failed')
        if (mode === 'queue') setPaused(true)
        if (onDone) onDone()
        return
      }
      setStateOf(i, 'confirmed')
      if (onDone) onDone(true)
    })
  }, [at, mode, setStateOf])

  const start = useCallback(() => {
    clearAll()
    retriedRef.current = false
    setPaused(false)
    if (mode === 'wait') {
      setStates(['hidden', 'hidden', 'hidden'])
      /* 并行发出，ack 才上屏 */
      for (let i = 0; i < 3; i++) ack(i, LAT_MS * (i + 1), undefined)
      return
    }
    if (mode === 'optimistic') {
      setStates(['pending', 'pending', 'pending'])
      for (let i = 0; i < 3; i++) ack(i, LAT_MS * (i + 1), undefined)
      return
    }
    /* queue：串行链 */
    setStates(['queued', 'queued', 'queued'])
    // 串行发送第 i 条：先置 pending，收到成功 ack 再发下一条；失败则停在当前条等「重试」
    const send = (i) => {
      setStates((prev) => prev.map((v, j) => (j === i ? 'pending' : v)))
      ack(i, LAT_MS, (ok) => {
        if (ok === true || i === 2) {
          if (i < 2) send(i + 1)
        }
        /* 失败且未重试 → 队列暂停，等待重试按钮 */
      })
    }
    send(0)
  }, [ack, clearAll, mode])

  /* 失败重试：乐观面板就地重发；队列面板恢复链条 */
  const retry = useCallback(() => {
    retriedRef.current = true
    setPaused(false)
    setStateOf(FAIL_IDX, 'pending')
    ack(FAIL_IDX, LAT_MS, (ok) => {
      if (mode === 'queue' && (ok === true || ok === undefined)) {
        at(LAT_MS, () => {
          setStates((prev) => prev.map((v, j) => (j === 2 ? 'pending' : v)))
          ack(2, LAT_MS, undefined)
        })
      }
    })
  }, [ack, at, mode, setStateOf])

  const reset = useCallback(() => {
    clearAll()
    setPaused(false)
    setStates(['hidden', 'hidden', 'hidden'])
  }, [clearAll])

  return { states, paused, start, retry, reset }
}

/** 单策略面板：三条消息各挂状态徽章 + 发送/重试/重置；右上角徽章实时汇总「已确认 n/3」 */
function OptPanel({ mode }) {
  const { t } = useI18n()
  const { states, paused, start, retry, reset } = useOptPlayer({ mode })
  const started = states.some((s) => s !== 'hidden')
  const confirmed = states.filter((s) => s === 'confirmed').length
  const failed = states[FAIL_IDX] === 'rolled' || states[FAIL_IDX] === 'failed'

  return (
    <DemoPanel
      color={COLORS[mode]}
      title={t(`agent.opt-${mode}`)}
      badge={<DemoBadge tone="ok">{t('agent.optConfirmed')} {confirmed}/3</DemoBadge>}
    >
      <ul className="agent-lab__opt-list">
        {MSG_KEYS.map((k, i) => {
          const s = states[i]
          const meta = STATE_META[s]
          return (
            <li key={k} className={`is-${s}`}>
              <span className="agent-lab__opt-text">{t(k)}</span>
              <DemoBadge tone={meta.tone}>{t(meta.key)}</DemoBadge>
            </li>
          )
        })}
      </ul>
      {mode === 'wait' && started ? (
        <p className="agent-lab__list-hint">{t('agent.optFirstPaint', { ms: LAT_MS })}</p>
      ) : null}
      {mode === 'optimistic' && started ? (
        <p className="agent-lab__list-hint">{t('agent.optFirstPaint', { ms: 0 })}</p>
      ) : null}
      {paused ? <p className="agent-lab__list-hint agent-lab__opt-paused">⏸ {t('agent.optQueuePaused')}</p> : null}
      <div className="agent-lab__demo-actions">
        {!started ? (
          <button type="button" className="agent-lab__btn" onClick={start}>{t('agent.optSend')}</button>
        ) : null}
        {failed || (paused && states[2] === 'queued') ? (
          <button type="button" className="agent-lab__btn" onClick={retry}>{t('agent.optRetry')}</button>
        ) : null}
        {started ? (
          <button type="button" className="agent-lab__btn agent-lab__btn--ghost" onClick={reset}>{t('agent.labReset')}</button>
        ) : null}
      </div>
    </DemoPanel>
  )
}

const MemoPanel = memo(OptPanel)

/** 演示十入口：技能勾选条 + 三种上屏策略面板并排（对比结论：乐观上屏首字最快，失败要配回滚与重试） */
function OptimisticDemo() {
  const { t } = useI18n()
  const [picked, setPicked] = useState(STRATS)
  const onPick = useCallback((vals) => setPicked(vals), [])
  const pickOptions = useMemo(() => STRATS.map((s) => ({ label: t(`agent.opt-${s}`), value: s })), [t])
  const active = useMemo(() => STRATS.filter((s) => picked.includes(s)), [picked])

  return (
    <div className="agent-lab__demo">
      <p className="agent-lab__hint">{t('agent.labHintOptimistic')}</p>
      <SkillPicker options={pickOptions} value={picked} onChange={onPick} />
      <div className="agent-lab__demo-row">
        {active.map((s) => <MemoPanel key={s} mode={s} />)}
      </div>
    </div>
  )
}

export default memo(OptimisticDemo)
