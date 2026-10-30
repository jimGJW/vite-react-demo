import { memo, useCallback, useMemo, useRef, useState } from 'react'
import { useI18n } from '@i18n/index.js'
import SkillPicker from './SkillPicker.jsx'
import DemoPanel from '../common/DemoPanel.jsx'
import DemoLog from '../common/DemoLog.jsx'
import DemoBadge from '../common/DemoBadge.jsx'

/**
 * 演示十一：工具调用流式解析 —— 同一份工具调用参数 JSON（60 字符）逐字到达，
 * 三种前端解析深度并排：
 * ① 原始 JSON 直显：最朴素，等全到再 parse，用户全程看「乱码」
 * ② 增量解析回填：字段一闭合就上屏（工具名 / 城市 / 单位 / 天数），感知速度大幅提前
 * ③ 校验 + 自动执行：增量解析 + schema 校验 + 到位即自动执行出结果卡（生成式 UI 的前端侧）
 * 三面板共享同一份到达进度（同一 tick 推进），对比的是解析层的呈现深度。
 */

const STRATS = ['raw', 'parse', 'exec']
const COLORS = { raw: '#fa541c', parse: '#722ed1', exec: '#13c2c2' }
const TICK_MS = 100
const TOTAL_TICKS = 15

/** 工具调用帧（固定演示数据）与字段闭合里程碑（tick 序号） */
const TOOL_JSON = '{"name":"getWeather","args":{"city":"Shanghai","unit":"c","days":3}}'
const MILESTONES = [
  { key: 'name', closeAt: 3, labelKey: 'agent.toolFieldName', value: 'getWeather' },
  { key: 'city', closeAt: 7, labelKey: null, value: 'Shanghai' },
  { key: 'unit', closeAt: 9, labelKey: null, value: 'c' },
  { key: 'days', closeAt: 12, labelKey: null, value: '3' },
]

/**
 * 工具调用播放器：递归 tick 推进共享的「JSON 逐字到达」进度，
 * partial 为 TOOL_JSON 的切片（count = tick × 每tick字符数）；
 * exec 模式在到达后追加 800ms「执行中」阶段再收口 done，其余模式直接停止。
 * @param {{mode: 'raw'|'parse'|'exec'}} props 前端解析深度
 * @returns {{tick: number, partial: string, arrived: boolean, running: boolean, executing: boolean, done: boolean, start: Function, reset: Function}} 状态与控制句柄
 */
function useToolPlayer({ mode }) {
  const [tick, setTick] = useState(0) // 0 = 未开始
  const [running, setRunning] = useState(false)
  const [executing, setExecuting] = useState(false)
  const [done, setDone] = useState(false)
  const timerRef = useRef(0)

  const clear = useCallback(() => clearTimeout(timerRef.current), [])

  const start = useCallback(() => {
    clear()
    setTick(0)
    setRunning(true)
    setExecuting(false)
    setDone(false)
    /* 递归排程推进共享到达进度 */
    const step = (n) => {
      setTick(n)
      if (n >= TOTAL_TICKS) {
        if (mode === 'exec') {
          setExecuting(true)
          timerRef.current = setTimeout(() => {
            setExecuting(false)
            setDone(true)
            setRunning(false)
          }, 800)
        } else {
          setRunning(false)
        }
        return
      }
      timerRef.current = setTimeout(() => step(n + 1), TICK_MS)
    }
    step(1)
  }, [clear, mode])

  const reset = useCallback(() => {
    clear()
    setTick(0)
    setRunning(false)
    setExecuting(false)
    setDone(false)
  }, [clear])

  const count = tick * Math.ceil(TOOL_JSON.length / TOTAL_TICKS)
  const partial = tick === 0 ? '' : TOOL_JSON.slice(0, Math.min(count, TOOL_JSON.length))
  const arrived = tick >= TOTAL_TICKS
  return { tick, partial, arrived, running, executing, done, start, reset }
}

/** 单深度面板：原始 JSON 区（raw 外的模式置灰为辅助）+ 字段回填 chips + exec 的校验/结果日志 */
function ToolPanel({ mode }) {
  const { t } = useI18n()
  const { tick, partial, arrived, running, executing, done, start, reset } = useToolPlayer({ mode })

  const status = tick === 0 ? 'idle' : running ? 'streaming' : executing ? 'running' : 'done'
  const badgeMap = {
    idle: { tone: undefined, text: t('agent.toolIdle') },
    streaming: { tone: 'wait', text: t('agent.toolStreaming') },
    running: { tone: 'wait', text: t('agent.toolRunning') },
    done: { tone: 'ok', text: t('agent.toolDone') },
  }
  const b = badgeMap[status]

  const visibleFields = useMemo(
    () => (mode === 'raw' ? [] : MILESTONES.filter((m) => tick >= m.closeAt)),
    [mode, tick],
  )

  return (
    <DemoPanel color={COLORS[mode]} title={t(`agent.tool-${mode}`)} badge={<DemoBadge tone={b.tone}>{b.text}</DemoBadge>}>
      <p className="agent-lab__tool-label">{t('agent.toolRawLabel')}</p>
      <pre className={`agent-lab__tool-raw${mode === 'raw' ? '' : ' is-dim'}`}>{partial}
        {!arrived && tick > 0 ? <span className="agent-lab__cursor" /> : null}
      </pre>
      {mode !== 'raw' ? (
        <div className="agent-lab__chips">
          {MILESTONES.map((m) => {
            const closed = visibleFields.some((v) => v.key === m.key)
            return (
              <span key={m.key} className={`agent-lab__chip ${closed ? 'is-done' : 'is-wait'}`}>
                {m.labelKey ? `${t(m.labelKey)}: ` : `${m.key}: `}{closed ? m.value : '…'}
              </span>
            )
          })}
        </div>
      ) : null}
      {mode === 'exec' ? (
        <DemoLog items={[
          ...(arrived ? [{ text: `✓ ${t('agent.toolSchemaOk')}`, tone: 'ok' }] : []),
          ...(done ? [{ text: `📦 ${t('agent.toolResultTitle')} · ${t('agent.toolResultText')}`, tone: 'payload' }] : []),
        ]} />
      ) : null}
      <div className="agent-lab__demo-actions">
        {!running && !executing ? (
          <button type="button" className="agent-lab__btn" onClick={start}>
            {tick === 0 ? t('agent.labStart') : t('agent.labReset')}
          </button>
        ) : null}
        {running || executing ? <span className="agent-lab__retry-spin" aria-hidden="true" /> : null}
        {tick !== 0 && !running && !executing ? (
          <button type="button" className="agent-lab__btn agent-lab__btn--ghost" onClick={reset}>{t('agent.labReset')}</button>
        ) : null}
      </div>
    </DemoPanel>
  )
}

const MemoPanel = memo(ToolPanel)

/** 演示十一入口：技能勾选条 + 三种解析深度面板并排（对比结论：增量解析让感知速度大幅提前） */
function ToolCallDemo() {
  const { t } = useI18n()
  const [picked, setPicked] = useState(STRATS)
  const onPick = useCallback((vals) => setPicked(vals), [])
  const pickOptions = useMemo(() => STRATS.map((s) => ({ label: t(`agent.tool-${s}`), value: s })), [t])
  const active = useMemo(() => STRATS.filter((s) => picked.includes(s)), [picked])

  return (
    <div className="agent-lab__demo">
      <p className="agent-lab__hint">{t('agent.labHintTool')}</p>
      <SkillPicker options={pickOptions} value={picked} onChange={onPick} />
      <div className="agent-lab__demo-row">
        {active.map((s) => <MemoPanel key={s} mode={s} />)}
      </div>
    </div>
  )
}

export default memo(ToolCallDemo)
