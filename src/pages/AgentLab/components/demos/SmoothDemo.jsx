import { Card } from 'antd'
import { memo, useCallback, useMemo, useRef, useState } from 'react'
import { useI18n, pickText } from '@i18n/index.js'
import { STREAM_TEXT } from '@/pages/AgentLab/agentData.js'
import SkillPicker from './SkillPicker.jsx'

/**
 * 演示四：输出平滑策略 —— 真实网络下 token 是「一坨一坨」到达的，
 * 前端怎么把抖动的到达节奏变成平滑的输出？同一份抖动到达计划（固定随机种子，
 * 三个面板收到完全相同的 chunk 序列），并排对比三种主流策略：
 * ① 逐 chunk 直渲染（最常见，观感随网络抖动）
 * ② 缓冲 + requestAnimationFrame 匀速吐出（每帧按积压量比例排空）
 * ③ 缓冲 + 固定节拍定时器（每 tick 固定字符数）
 * 下方迷你速率条记录最近 24 次输出的字符数，直渲染的锯齿一眼可见。
 */

const STRATS = ['direct', 'raf', 'tick']

/** 固定种子伪随机（mulberry32），保证三个面板拿到同一份抖动计划 */
function mulberry32(seed) {
  let a = seed
  return () => {
    a |= 0; a = (a + 0x6D2B79F5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** 抖动到达计划：每块 1~12 字符、间隔 20~400ms */
function buildPlan(text, seed = 7) {
  const rand = mulberry32(seed)
  const chars = Array.from(text)
  const plan = []
  let i = 0
  while (i < chars.length) {
    const size = 1 + Math.floor(rand() * 12)
    plan.push({ text: chars.slice(i, i + size).join(''), delay: 20 + Math.floor(rand() * 380) })
    i += size
  }
  return plan
}

/**
 * 平滑播放器：mode 'direct' 每次到达整块直出；
 * 'raf' 到达进缓冲、rAF 每帧按积压 1/6 排空；'tick' 定时器每 30ms 出 2 字符。
 * rates 记录每次实际输出的字符数（最近 24 条），用于可视化锯齿 vs 平滑。
 */
function useSmoothPlayer({ plan, mode }) {
  const [out, setOut] = useState('')
  const [running, setRunning] = useState(false)
  const [rates, setRates] = useState([])
  const bufRef = useRef('')
  const outRef = useRef('')
  const netDoneRef = useRef(false)
  const timersRef = useRef([])
  const rafRef = useRef(0)
  const tickRef = useRef(0)

  const total = useMemo(() => plan.reduce((n, p) => n + Array.from(p.text).length, 0), [plan])

  // 停掉所有定时器与动画帧（重开 / 停止 / 复位时统一调用）
  const clearAll = useCallback(() => {
    timersRef.current.forEach(clearTimeout)
    timersRef.current = []
    cancelAnimationFrame(rafRef.current)
    clearInterval(tickRef.current)
  }, [])

  /**
   * 从缓冲区吐出 n 个字符：追加到输出并记录本次输出量（速率条数据）。
   * @param {number} nChars 本次要输出的字符数
   */
  const emit = useCallback((nChars) => {
    const take = Array.from(bufRef.current).slice(0, nChars).join('')
    bufRef.current = Array.from(bufRef.current).slice(nChars).join('')
    if (!take) return
    outRef.current += take
    setOut(outRef.current)
    setRates((r) => [...r.slice(-23), Array.from(take).length])
  }, [])

  /**
   * 启动排空器：raf 模式每帧按积压量 1/6 排空，tick 模式每 30ms 出 2 个字符。
   * direct 模式无需排空器（到达即直出）。
   */
  const startDrainer = useCallback(() => {
    if (mode === 'raf') {
      // rAF 排空循环：每帧按缓冲积压量的 1/6 吐出，网络结束且缓冲清空后停止
      const loop = () => {
        if (bufRef.current) emit(Math.max(1, Math.round(Array.from(bufRef.current).length / 6)))
        else if (netDoneRef.current) return
        rafRef.current = requestAnimationFrame(loop)
      }
      rafRef.current = requestAnimationFrame(loop)
    } else if (mode === 'tick') {
      tickRef.current = setInterval(() => {
        if (bufRef.current) emit(2)
      }, 30)
    }
  }, [mode, emit])

  /**
   * 开始播放：按 plan 的 delay 依次模拟网络到达，同时启动排空器。
   * direct 模式到达即直出；其余模式先进缓冲，由排空器匀速吐出。
   */
  const start = useCallback(() => {
    clearAll()
    bufRef.current = ''
    outRef.current = ''
    netDoneRef.current = false
    setOut('')
    setRates([])
    setRunning(true)
    startDrainer()
    let t = 0
    plan.forEach((p) => {
      t += p.delay
      timersRef.current.push(setTimeout(() => {
        if (mode === 'direct') {
          /* 直渲染：整块一次进输出（速率条高锯齿） */
          bufRef.current += p.text
          emit(Array.from(p.text).length)
        } else {
          bufRef.current += p.text
        }
      }, t))
    })
    timersRef.current.push(setTimeout(() => {
      netDoneRef.current = true
      if (mode === 'direct') setRunning(false)
      else {
        /* 等缓冲排空再停表：轮询排空状态 */
        const wait = setInterval(() => {
          if (!bufRef.current) {
            clearInterval(wait)
            setRunning(false)
          }
        }, 30)
        timersRef.current.push(wait)
      }
    }, t + 60))
  }, [plan, mode, clearAll, startDrainer, emit])

  // 停止播放：清掉定时器与动画帧并置停止态（保留已输出内容）
  const stop = useCallback(() => {
    clearAll()
    setRunning(false)
  }, [clearAll])

  // 复位：停止播放并清空输出、缓冲与速率记录
  const reset = useCallback(() => {
    clearAll()
    bufRef.current = ''
    outRef.current = ''
    netDoneRef.current = false
    setRunning(false)
    setOut('')
    setRates([])
  }, [clearAll])

  const done = !running && total > 0 && out.length >= total
  const progress = total ? Math.min(1, out.length / total) : 0
  const maxRate = Math.max(1, ...rates)

  return { out, running, done, rates, maxRate, progress, start, stop, reset }
}

const STRAT_COLORS = { direct: '#fa8c16', raf: '#1677ff', tick: '#13c2c2' }

/** 单策略面板：输出区 + 最近 24 次输出速率条（直渲染的锯齿 vs 平滑的匀速一目了然）+ 进度条 */
function SmoothPanel({ mode, text, plan }) {
  const { t } = useI18n()
  const { out, running, done, rates, maxRate, progress, start, stop, reset } = useSmoothPlayer({ plan, mode })

  return (
    <Card
      size="small"
      className="agent-lab__demo-panel"
      title={(
        <span className="agent-lab__demo-title">
          <span className="agent-lab__demo-dot" style={{ background: STRAT_COLORS[mode] }} />
          {t(`agent.smooth-${mode}`)}
        </span>
      )}
      extra={(
        <span className="agent-lab__demo-meter">
          {done ? <span className="agent-lab__demo-done">{t('agent.labDone')}</span> : null}
          <span>{t('agent.labChars')} {out.length}/{text.length}</span>
        </span>
      )}
    >
      <pre className="agent-lab__demo-out">
        {out}
        {running ? <span className="agent-lab__cursor" /> : null}
      </pre>
      <div className="agent-lab__rate-strip" aria-hidden="true">
        {rates.map((n, i) => (
          <span key={i} className="agent-lab__rate-bar" style={{ height: `${Math.max(8, (n / maxRate) * 100)}%`, background: STRAT_COLORS[mode] }} />
        ))}
        {rates.length === 0 ? <span className="agent-lab__rate-empty">{t('agent.smoothBurst')}</span> : null}
      </div>
      <div className="agent-lab__demo-bar"><span style={{ width: `${progress * 100}%`, background: STRAT_COLORS[mode] }} /></div>
      <div className="agent-lab__demo-actions">
        {running ? (
          <button type="button" className="agent-lab__btn agent-lab__btn--stop" onClick={stop}>{t('agent.labStop')}</button>
        ) : (
          <button type="button" className="agent-lab__btn" onClick={start}>{t('agent.labStart')}</button>
        )}
        <button type="button" className="agent-lab__btn agent-lab__btn--ghost" onClick={reset}>{t('agent.labReset')}</button>
      </div>
    </Card>
  )
}

const MemoPanel = memo(SmoothPanel)

/** 演示四入口：同一份抖动计划（固定种子）喂给三种平滑策略面板并排，保证对比公平 */
function SmoothDemo() {
  const { lang, t } = useI18n()
  const text = pickText(STREAM_TEXT, lang)
  /* 同一份抖动计划：三个面板收到完全相同的 chunk 序列，对比才公平 */
  const plan = useMemo(() => buildPlan(text), [text])
  const [picked, setPicked] = useState(STRATS)

  const pickOptions = useMemo(() => STRATS.map((s) => ({ label: t(`agent.smooth-${s}`), value: s })), [t])
  // 策略多选变化：记录被勾选的策略集合
  const onPick = useCallback((vals) => setPicked(vals), [])
  const activeStrats = useMemo(() => STRATS.filter((s) => picked.includes(s)), [picked])

  return (
    <div className="agent-lab__demo">
      <p className="agent-lab__hint">{t('agent.labHintSmooth')}</p>
      <SkillPicker options={pickOptions} value={picked} onChange={onPick} />
      <div className="agent-lab__demo-row">
        {activeStrats.map((s) => (
          <MemoPanel key={s} mode={s} text={text} plan={plan} />
        ))}
      </div>
    </div>
  )
}

export default memo(SmoothDemo)
