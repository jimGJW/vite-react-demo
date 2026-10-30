import { memo, useCallback, useMemo, useRef, useState } from 'react'
import { useI18n } from '@i18n/index.js'
import SkillPicker from './SkillPicker.jsx'
import DemoPanel from '../common/DemoPanel.jsx'
import DemoLog from '../common/DemoLog.jsx'
import DemoBadge from '../common/DemoBadge.jsx'
import DemoStats from '../common/DemoStats.jsx'

/**
 * 演示十二：输入联想防抖与节流 —— 同一段打字节奏（每 150ms 一击，共 7 击），
 * 联想请求三种触发策略并排：
 * ① 每击键直发：7 次请求，只有最后一次有用——联想接口被「打字」打爆的根因
 * ② 400ms 防抖：停手 400ms 才发 1 次——搜索框标准答案
 * ③ 400ms 节流：每 400ms 至多 1 次（leading）——输入过程中的持续反馈（如实时语法检查）
 * 请求耗时 500ms：早发的响应到达时已经过时，只有最后一条响应有效。
 */

const STRATS = ['none', 'debounce', 'throttle']
const COLORS = { none: '#fa541c', debounce: '#722ed1', throttle: '#13c2c2' }
const TYPE_MS = 150
const GAP_MS = 400
const TAIL_MS = 1100

/**
 * 防抖节流播放器：按 150ms/击的节奏模拟输入，按 mode 决定每次击键是否真正发请求。
 * debounce 用 dbTimerRef 每击重置（停手 400ms 才发）；throttle（leading）用
 * lastReqAtRef 判断距上次请求是否已过间隔，未到则丢弃本次触发。
 * @param {{mode: 'none'|'debounce'|'throttle'}} props 触发策略
 * @returns {{typedLen: number, requests: Array<{id: number, prefix: string}>, done: boolean, start: Function, reset: Function}} 状态与控制句柄
 */
function useDbPlayer({ mode }) {
  const { t } = useI18n()
  const [typedLen, setTypedLen] = useState(0)
  const [requests, setRequests] = useState([]) // { id, prefix }
  const [done, setDone] = useState(false)
  const timersRef = useRef([])
  const lastReqAtRef = useRef(-Infinity)
  const dbTimerRef = useRef(0)

  // 清空所有定时器与防抖计时器
  const clearAll = useCallback(() => {
    timersRef.current.forEach(clearTimeout)
    timersRef.current = []
    clearTimeout(dbTimerRef.current)
  }, [])

  const query = t('agent.dbQuery')

  // 记一次联想请求（带递增序号与当前前缀）
  const fire = useCallback((prefix) => {
    setRequests((r) => [...r, { id: r.length + 1, prefix }])
  }, [])

  // 按 150ms/击 节奏逐击排程，按 mode 决定何时真正发请求
  const start = useCallback(() => {
    clearAll()
    setTypedLen(0)
    setRequests([])
    setDone(false)
    lastReqAtRef.current = -Infinity
    const total = query.length
    /* 逐击键排程 */
    for (let i = 1; i <= total; i++) {
      timersRef.current.push(setTimeout(() => {
        setTypedLen(i)
        const prefix = query.slice(0, i)
        if (mode === 'none') {
          fire(prefix)
          return
        }
        if (mode === 'debounce') {
          clearTimeout(dbTimerRef.current)
          dbTimerRef.current = setTimeout(() => fire(query.slice(0, i)), GAP_MS)
          return
        }
        /* throttle（leading）：距上次请求不足 GAP 则丢弃本次触发 */
        const now = i * TYPE_MS
        if (now - lastReqAtRef.current >= GAP_MS) {
          lastReqAtRef.current = now
          fire(prefix)
        }
      }, i * TYPE_MS))
    }
    timersRef.current.push(setTimeout(() => setDone(true), total * TYPE_MS + TAIL_MS))
  }, [clearAll, fire, mode, query])

  // 重置打字进度与请求日志
  const reset = useCallback(() => {
    clearAll()
    setTypedLen(0)
    setRequests([])
    setDone(false)
  }, [clearAll])

  return { typedLen, requests, done, start, reset }
}

/** 单策略面板：打字回显（带光标）+ 请求日志（非最后一条标 ✕ 浪费）+ 请求数/浪费/有效统计条 */
function DbPanel({ mode }) {
  const { t } = useI18n()
  const { typedLen, requests, done, start, reset } = useDbPlayer({ mode })
  const query = t('agent.dbQuery')
  const started = typedLen > 0 || requests.length > 0
  const lastId = requests.length
  const wasted = requests.length > 0 ? requests.length - 1 : 0

  return (
    <DemoPanel
      color={COLORS[mode]}
      title={t(`agent.db-${mode}`)}
      badge={done ? <DemoBadge tone="ok">{t('agent.labDone')}</DemoBadge> : null}
    >
      <p className="agent-lab__list-hint">
        {t('agent.dbTyped')}：{query.slice(0, typedLen)}
        {typedLen > 0 && typedLen < query.length ? <span className="agent-lab__cursor" /> : null}
      </p>
      <DemoLog items={requests.map((r) => ({
        text: `#${r.id} · ${t('agent.dbPrefix')}「${r.prefix}」${r.id === lastId ? '' : ` · ✕ ${t('agent.dbWasted')}`}`,
        tone: r.id === lastId ? 'ok' : 'fail',
      }))} />
      <DemoStats items={[
        { label: t('agent.dbRequests'), value: requests.length },
        { label: t('agent.dbWasted'), value: wasted, tone: 'bad' },
        { label: t('agent.dbEffective'), value: Math.min(requests.length, 1), tone: 'good' },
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

const MemoPanel = memo(DbPanel)

/** 演示十二入口：技能勾选条 + 三种触发策略面板并排（对比结论：搜索框选防抖、需持续反馈选节流） */
function DebounceDemo() {
  const { t } = useI18n()
  const [picked, setPicked] = useState(STRATS)
  // 技能勾选变化（取消勾选即卸载对应面板）
  const onPick = useCallback((vals) => setPicked(vals), [])
  const pickOptions = useMemo(() => STRATS.map((s) => ({ label: t(`agent.db-${s}`), value: s })), [t])
  const active = useMemo(() => STRATS.filter((s) => picked.includes(s)), [picked])

  return (
    <div className="agent-lab__demo">
      <p className="agent-lab__hint">{t('agent.labHintDebounce')}</p>
      <SkillPicker options={pickOptions} value={picked} onChange={onPick} />
      <div className="agent-lab__demo-row">
        {active.map((s) => <MemoPanel key={s} mode={s} />)}
      </div>
    </div>
  )
}

export default memo(DebounceDemo)
