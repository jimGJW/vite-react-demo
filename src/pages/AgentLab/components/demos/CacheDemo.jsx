import { memo, useCallback, useMemo, useRef, useState } from 'react'
import { useI18n } from '@i18n/index.js'
import SkillPicker from './SkillPicker.jsx'
import DemoPanel from '../common/DemoPanel.jsx'
import DemoLog from '../common/DemoLog.jsx'
import DemoBadge from '../common/DemoBadge.jsx'
import DemoStats from '../common/DemoStats.jsx'

/**
 * 演示十三：请求去重与缓存 —— 同一份六步提问脚本（步进 250ms，请求耗时 700ms，
 * 同一问题反复出现），三种请求策略并排：
 * ① 每次都请求：6 步 6 发，重复问题重复付费
 * ② in-flight 去重：相同问题在请求进行中共享同一次调用（400/500ms 处的 Q1 合并）
 * ③ TTL 缓存：in-flight 去重 + 已完成响应 5 秒内直接命中，网络请求最少
 * 统计条对比网络请求数 vs 命中数，逐条日志标注每步走的是哪条路径。
 */

const STRATS = ['none', 'dedup', 'ttl']
const COLORS = { none: '#fa541c', dedup: '#722ed1', ttl: '#13c2c2' }
const STEP_MS = 250
const NET_MS = 700
const TTL_MS = 5000
const SCRIPT = [1, 2, 1, 1, 3, 1]
const QKEYS = { 1: 'agent.cacheQ1', 2: 'agent.cacheQ2', 3: 'agent.cacheQ3' }

/**
 * 缓存播放器：按 SCRIPT 逐步「提问」，ask 内按 mode 走三条路径并记日志——
 * ttl 先查缓存（未过期直接命中）、dedup 查 in-flight 表（进行中合并）、否则真实请求。
 * 请求 700ms 后 settle：移出 in-flight，ttl 模式写入过期时间。
 * @param {{mode: 'none'|'dedup'|'ttl'}} props 请求策略
 * @returns {{log: Array<{n: number, q: number, via: string}>, done: boolean, start: Function, reset: Function}} 日志（via: net|dedup|cache）与控制句柄
 */
function useCachePlayer({ mode }) {
  const [log, setLog] = useState([]) // { q, via } via: net | dedup | cache
  const [done, setDone] = useState(false)
  const timersRef = useRef([])
  const inflightRef = useRef(new Map()) // q -> true
  const cacheRef = useRef(new Map()) // q -> expireAt

  // 清空所有定时器
  const clearAll = useCallback(() => {
    timersRef.current.forEach(clearTimeout)
    timersRef.current = []
  }, [])

  // 追加一条请求路径日志（via: net | dedup | cache）
  const pushLog = useCallback((entry) => setLog((l) => [...l, entry]), [])

  // 请求 settle：移出 in-flight，ttl 模式写入过期时间
  const settle = useCallback((q, delay) => {
    timersRef.current.push(setTimeout(() => {
      inflightRef.current.delete(q)
      if (mode === 'ttl') cacheRef.current.set(q, Date.now() + TTL_MS)
    }, delay))
  }, [mode])

  // 提问：按 mode 走 net（真实请求）/ dedup（in-flight 合并）/ cache（命中）三条路径
  const ask = useCallback((q, n) => {
    if (mode === 'ttl') {
      const exp = cacheRef.current.get(q)
      if (exp && Date.now() < exp) {
        pushLog({ n, q, via: 'cache' })
        return
      }
    }
    if (mode !== 'none' && inflightRef.current.has(q)) {
      pushLog({ n, q, via: 'dedup' })
      return
    }
    inflightRef.current.set(q, true)
    pushLog({ n, q, via: 'net' })
    settle(q, NET_MS)
  }, [mode, pushLog, settle])

  // 按 SCRIPT 逐步排程提问（每步间隔 STEP_MS）
  const start = useCallback(() => {
    clearAll()
    inflightRef.current = new Map()
    cacheRef.current = new Map()
    setLog([])
    setDone(false)
    for (let i = 0; i < SCRIPT.length; i++) {
      timersRef.current.push(setTimeout(() => ask(SCRIPT[i], i + 1), i * STEP_MS))
    }
    timersRef.current.push(setTimeout(() => setDone(true), SCRIPT.length * STEP_MS + NET_MS + 200))
  }, [ask, clearAll])

  // 重置日志与完成状态（保留定时器清理）
  const reset = useCallback(() => {
    clearAll()
    setLog([])
    setDone(false)
  }, [clearAll])

  return { log, done, start, reset }
}

/** 单策略面板：逐步日志标注每步走的路径（net 红 / dedup 灰 / cache 绿）+ 请求数/命中数统计条 */
function CachePanel({ mode }) {
  const { t } = useI18n()
  const { log, done, start, reset } = useCachePlayer({ mode })
  const started = log.length > 0
  const net = log.filter((l) => l.via === 'net').length
  const hits = log.length - net

  const viaText = { net: t('agent.cacheViaNet'), dedup: t('agent.cacheViaDedup'), cache: t('agent.cacheViaCache') }
  const viaTone = { net: 'fail', dedup: 'payload', cache: 'ok' }

  return (
    <DemoPanel
      color={COLORS[mode]}
      title={t(`agent.cache-${mode}`)}
      badge={done ? <DemoBadge tone="ok">{t('agent.labDone')}</DemoBadge> : null}
    >
      <DemoLog items={log.map((l) => ({
        text: `${t('agent.cacheStep', { n: l.n })} · ${t(QKEYS[l.q])} · ${viaText[l.via]}`,
        tone: viaTone[l.via],
      }))} />
      <DemoStats items={[
        { label: t('agent.cacheNet'), value: net, tone: 'bad' },
        { label: t('agent.cacheHit'), value: hits, tone: 'good' },
      ]} />
      <div className="agent-lab__demo-actions">
        {started && !done ? <span className="agent-lab__retry-spin" aria-hidden="true" /> : null}
        <button type="button" className="agent-lab__btn" onClick={start}>{t('agent.labStart')}</button>
        {started ? (
          <button type="button" className="agent-lab__btn agent-lab__btn--ghost" onClick={reset}>{t('agent.labReset')}</button>
        ) : null}
      </div>
    </DemoPanel>
  )
}

const MemoPanel = memo(CachePanel)

/** 演示十三入口：技能勾选条 + 三种请求策略面板并排（对比结论：TTL 缓存网络请求最少） */
function CacheDemo() {
  const { t } = useI18n()
  const [picked, setPicked] = useState(STRATS)
  // 技能勾选变化（取消勾选即卸载对应面板、清理定时器）
  const onPick = useCallback((vals) => setPicked(vals), [])
  const pickOptions = useMemo(() => STRATS.map((s) => ({ label: t(`agent.cache-${s}`), value: s })), [t])
  const active = useMemo(() => STRATS.filter((s) => picked.includes(s)), [picked])

  return (
    <div className="agent-lab__demo">
      <p className="agent-lab__hint">{t('agent.labHintCache')}</p>
      <SkillPicker options={pickOptions} value={picked} onChange={onPick} />
      <div className="agent-lab__demo-row">
        {active.map((s) => <MemoPanel key={s} mode={s} />)}
      </div>
    </div>
  )
}

export default memo(CacheDemo)
