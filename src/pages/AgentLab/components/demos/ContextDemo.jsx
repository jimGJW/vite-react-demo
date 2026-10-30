import { memo, useCallback, useMemo, useState } from 'react'
import { useI18n } from '@i18n/index.js'
import SkillPicker from './SkillPicker.jsx'
import DemoPanel from '../common/DemoPanel.jsx'
import DemoLog from '../common/DemoLog.jsx'

/**
 * 演示八：上下文窗口裁剪 —— 同一份 18 条会话历史（480 字预算），
 * 三种主流裁剪策略并排：
 * ① 保留最近：从最新往回装，装不下即止（最常见，实现最简单）
 * ② 首尾保留 · 中段截断：系统提示 + 开场消息必留，中段让位（Anthropic middle-out 思路）
 * ③ 中段摘要压缩：中段先压成一张摘要卡再进窗口，信息保真度最高
 * 纯静态切分（无定时器），色带直观展示每条消息的去留。
 */

const STRATS = ['recent', 'middle', 'summary']
const BUDGET = 480
const SUMMARY_COST = 80
const HEAD_KEEP = 2
const MSG_COUNT = 18
const COLORS = { recent: '#1677ff', middle: '#722ed1', summary: '#13c2c2' }

const STRAT_TPL = {
  0: 'agent.ctxTplAsk',
  1: 'agent.ctxTplAns',
  2: 'agent.ctxTplSys',
}

/** 生成 18 条确定性会话（模板轮转，长度由文案本身决定） */
function buildThread(t) {
  return Array.from({ length: MSG_COUNT }, (_, i) => {
    const kind = i % 3
    const text = t(STRAT_TPL[kind], { n: Math.floor(i / 3) + 1 })
    return { i, kind, text, len: text.length }
  })
}

/** ① 从最新往回装，装不下即止 */
function sliceRecent(msgs) {
  const kept = []
  let used = 0
  for (let i = msgs.length - 1; i >= 0; i--) {
    if (used + msgs[i].len > BUDGET) break
    used += msgs[i].len
    kept.unshift(i)
  }
  return { kept: new Set(kept), summaryAt: -1, used }
}

/** ② 首尾保留：开场 HEAD_KEEP 条必留 + 从最新往回装 */
function sliceMiddle(msgs) {
  const kept = new Set([0, 1])
  let used = msgs[0].len + msgs[1].len
  for (let i = msgs.length - 1; i >= HEAD_KEEP; i--) {
    if (used + msgs[i].len > BUDGET) break
    used += msgs[i].len
    kept.add(i)
  }
  return { kept, summaryAt: -1, used }
}

/** ③ 中段摘要：开场必留 + 中段压成摘要卡 + 从最新往回装 */
function sliceSummary(msgs) {
  const kept = new Set([0, 1])
  let used = msgs[0].len + msgs[1].len + SUMMARY_COST
  for (let i = msgs.length - 1; i >= HEAD_KEEP; i--) {
    if (used + msgs[i].len > BUDGET) break
    used += msgs[i].len
    kept.add(i)
  }
  const summaryAt = Math.min(...Array.from({ length: MSG_COUNT }, (_, i) => i).filter((i) => !kept.has(i)))
  return { kept, summaryAt, used }
}

const SLICERS = { recent: sliceRecent, middle: sliceMiddle, summary: sliceSummary }

/** 单策略面板：色带按 flexGrow 展示 18 条消息的去留（保留/丢弃/摘要），日志给出预算占用与裁剪统计 */
function ContextPanel({ mode, msgs }) {
  const { t } = useI18n()
  const plan = useMemo(() => SLICERS[mode](msgs), [mode, msgs])
  const dropped = MSG_COUNT - plan.kept.size - (plan.summaryAt >= 0 ? 1 : 0)

  return (
    <DemoPanel color={COLORS[mode]} title={t(`agent.ctx-${mode}`)}>
      <div className="agent-lab__ctx-strip">
        {msgs.map((m) => {
          const state = plan.kept.has(m.i) ? 'kept' : m.i === plan.summaryAt ? 'sum' : 'drop'
          return (
            <span
              key={m.i}
              className={`agent-lab__ctx-seg is-${state}`}
              style={{ flexGrow: Math.max(m.len, 8) }}
              title={`#${m.i + 1} · ${m.text}`}
            />
          )
        })}
      </div>
      <DemoLog items={[
        { text: t('agent.ctxUsed', { used: plan.used, budget: BUDGET }), tone: 'payload' },
        { text: t('agent.ctxKept', { n: plan.kept.size }), tone: 'ok' },
        { text: t('agent.ctxDropped', { n: dropped }), tone: 'fail' },
        ...(plan.summaryAt >= 0 ? [{ text: `📌 ${t('agent.ctxSummaryLabel')} · ${t('agent.ctxSummaryText')}`, tone: 'payload' }] : []),
      ]} />
      <div className="agent-lab__ctx-legend">
        <span><i className="agent-lab__ctx-seg is-kept" />{t('agent.ctxLegendKept')}</span>
        <span><i className="agent-lab__ctx-seg is-drop" />{t('agent.ctxLegendDrop')}</span>
        <span><i className="agent-lab__ctx-seg is-sum" />{t('agent.ctxLegendSum')}</span>
      </div>
    </DemoPanel>
  )
}

const MemoPanel = memo(ContextPanel)

/** 演示八入口：技能勾选条 + 三种裁剪策略面板并排；线程只建一次由三面板共享，切分纯静态无定时器 */
function ContextDemo() {
  const { t } = useI18n()
  const [picked, setPicked] = useState(STRATS)
  // 技能勾选变化（取消勾选即卸载对应面板）
  const onPick = useCallback((vals) => setPicked(vals), [])
  const pickOptions = useMemo(() => STRATS.map((s) => ({ label: t(`agent.ctx-${s}`), value: s })), [t])
  const active = useMemo(() => STRATS.filter((s) => picked.includes(s)), [picked])
  /* 线程只建一次，三个面板共享（原先每面板各跑一遍 t()） */
  const msgs = useMemo(() => buildThread(t), [t])

  return (
    <div className="agent-lab__demo">
      <p className="agent-lab__hint">{t('agent.labHintContext')}</p>
      <SkillPicker options={pickOptions} value={picked} onChange={onPick} />
      <div className="agent-lab__demo-row">
        {active.map((s) => <MemoPanel key={s} mode={s} msgs={msgs} />)}
      </div>
    </div>
  )
}

export default memo(ContextDemo)
