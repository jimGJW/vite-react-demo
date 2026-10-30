import { Card } from 'antd'
import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useI18n } from '@i18n/index.js'
import SkillPicker from './SkillPicker.jsx'

/**
 * 演示六：长会话渲染优化 —— 会话滚到几百条后，前端怎么保住滚动流畅？
 * 同一份 400 条消息，三种主流策略并排：
 * ① 全量直渲染（最常见：多少条挂多少 DOM）
 * ② 只挂最近 60 条 + 「加载更多」向上补（多数聊天产品的折衷）
 * ③ 窗口化虚拟滚动（固定行高，只渲染可视区 ±缓冲，行数再多 DOM 恒定）
 * 每个面板实测两个指标：构建后的真实 DOM 行节点数 / 构建耗时。
 */

const N = 400
const ROW = 44
const VIEW_H = 240
const TAIL = 60
const STRATS = ['full', 'tail', 'virtual']
const COLORS = { full: '#fa8c16', tail: '#722ed1', virtual: '#13c2c2' }

// 生成 n 条确定性消息（bot / user 按索引轮转）
function buildMessages(n) {
  return Array.from({ length: n }, (_, i) => ({ id: i, role: i % 3 === 2 ? 'bot' : 'user' }))
}

// 单条消息行：按角色着色并显示编号
function MsgRow({ msg }) {
  const { t } = useI18n()
  return (
    <div className={`agent-lab__msg agent-lab__msg--${msg.role}`} data-row="1">
      <span className="agent-lab__msg-role">{msg.role === 'bot' ? t('agent.longMsgBot') : t('agent.longMsgUser')}</span>
      <span>#{msg.id + 1}</span>
    </div>
  )
}

/**
 * 单策略面板：构建 400 条消息后实测两个指标——真实 DOM 行节点数 / 构建耗时。
 * virtual 模式由 onScroll 按固定行高换算可视窗口（上下各留缓冲行），
 * 行用 absolute 定位 + 总高度占位撑起滚动；测量放在双 rAF 中
 * （先滚到底，下一帧再读 DOM），避免在 effect 体内直接 setState。
 */
function ListPanel({ mode, messages }) {
  const { t } = useI18n()
  const [built, setBuilt] = useState(false)
  const [extra, setExtra] = useState(0)
  const [metrics, setMetrics] = useState(null)
  const [range, setRange] = useState({ start: 0, end: 0 })
  const boxRef = useRef(null)
  const startedAtRef = useRef(0)

  // 触发构建：记录起始时间并标记 built
  const start = useCallback(() => {
    startedAtRef.current = performance.now()
    setExtra(0)
    setBuilt(true)
  }, [])

  // 重置：清空构建结果与指标
  const reset = useCallback(() => {
    setBuilt(false)
    setMetrics(null)
    setExtra(0)
  }, [])

  /* 构建提交后：滚到底（聊天惯例）→ 再一帧测量 DOM 行数与耗时（rAF 回调 setState，不在 effect 体内） */
  useEffect(() => {
    if (!built) return undefined
    let raf2 = 0
    const raf1 = requestAnimationFrame(() => {
      const el = boxRef.current
      if (el) el.scrollTop = el.scrollHeight
      raf2 = requestAnimationFrame(() => {
        const el2 = boxRef.current
        if (el2) {
          setMetrics({
            nodes: el2.querySelectorAll('[data-row]').length,
            ms: Math.max(1, Math.round(performance.now() - startedAtRef.current)),
          })
        }
      })
    })
    return () => { cancelAnimationFrame(raf1); cancelAnimationFrame(raf2) }
  }, [built, extra])

  // 虚拟滚动：按滚动位置换算可视窗口（上下各留缓冲行）
  const onScroll = useCallback((e) => {
    const first = Math.max(0, Math.floor(e.currentTarget.scrollTop / ROW) - 4)
    const count = Math.ceil(VIEW_H / ROW) + 8
    setRange({ start: first, end: Math.min(N, first + count) })
  }, [])

  // 按 mode 裁剪要渲染的消息子集（full 全量 / tail 最近 / virtual 窗口）
  const rows = useMemo(() => {
    if (!built) return null
    if (mode === 'full') return messages
    if (mode === 'tail') return messages.slice(Math.max(0, N - TAIL - extra), N)
    return messages.slice(range.start, range.end)
  }, [built, mode, messages, extra, range])

  return (
    <Card
      size="small"
      className="agent-lab__demo-panel"
      title={(
        <span className="agent-lab__demo-title">
          <span className="agent-lab__demo-dot" style={{ background: COLORS[mode] }} />
          {t(`agent.long-${mode}`)}
        </span>
      )}
      extra={metrics ? <span className="agent-lab__demo-meter">{t('agent.longNodes')} {metrics.nodes} · {t('agent.longBuildMs')} {metrics.ms}ms</span> : null}
    >
      {mode === 'virtual' ? (
        <div className="agent-lab__listbox" style={{ height: VIEW_H }} ref={boxRef} onScroll={onScroll}>
          {built ? (
            <div style={{ height: N * ROW, position: 'relative' }}>
              {rows.map((m) => (
                <div key={m.id} style={{ position: 'absolute', top: m.id * ROW, height: ROW, left: 0, right: 0 }}>
                  <MsgRow msg={m} />
                </div>
              ))}
            </div>
          ) : <p className="agent-lab__list-hint">—</p>}
        </div>
      ) : (
        <div className="agent-lab__listbox" style={{ height: VIEW_H }} ref={boxRef}>
          {built ? (
            <>
              {mode === 'tail' && extra > 0 ? <p className="agent-lab__list-hint">…</p> : null}
              {rows.map((m) => <MsgRow key={m.id} msg={m} />)}
              {mode === 'tail' && N - TAIL - extra > 0 ? (
                <button type="button" className="agent-lab__btn agent-lab__btn--ghost" onClick={() => setExtra((n) => n + TAIL)}>
                  {t('agent.longMore')}
                </button>
              ) : null}
            </>
          ) : <p className="agent-lab__list-hint">—</p>}
        </div>
      )}
      <div className="agent-lab__demo-actions">
        {built ? (
          <button type="button" className="agent-lab__btn agent-lab__btn--ghost" onClick={reset}>{t('agent.labReset')}</button>
        ) : (
          <button type="button" className="agent-lab__btn" onClick={start}>{t('agent.longBuild')}</button>
        )}
      </div>
    </Card>
  )
}

const MemoPanel = memo(ListPanel)

/** 演示六入口：技能勾选条 + 三种渲染策略面板并排（对比结论：虚拟滚动 DOM 恒定，指标直接写在面板右上角） */
function LongListDemo() {
  const { t } = useI18n()
  const messages = useMemo(() => buildMessages(N), [])
  const [picked, setPicked] = useState(STRATS)

  const pickOptions = useMemo(() => STRATS.map((s) => ({ label: t(`agent.long-${s}`), value: s })), [t])
  // 技能勾选变化（取消勾选即卸载对应面板）
  const onPick = useCallback((vals) => setPicked(vals), [])
  const activeStrats = useMemo(() => STRATS.filter((s) => picked.includes(s)), [picked])

  return (
    <div className="agent-lab__demo">
      <p className="agent-lab__hint">{t('agent.labHintLong')}</p>
      <SkillPicker options={pickOptions} value={picked} onChange={onPick} />
      <div className="agent-lab__demo-row">
        {activeStrats.map((s) => (
          <MemoPanel key={s} mode={s} messages={messages} />
        ))}
      </div>
    </div>
  )
}

export default memo(LongListDemo)
