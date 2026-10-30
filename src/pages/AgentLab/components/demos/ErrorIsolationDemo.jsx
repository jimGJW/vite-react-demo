import { Card } from 'antd'
import { memo, useCallback, useMemo, useState } from 'react'
import ErrorBoundary from '@components/ErrorBoundary/index.jsx'
import { useI18n } from '@i18n/index.js'
import SkillPicker from './SkillPicker.jsx'

/**
 * 演示七：错误隔离粒度 —— 会话里某条消息渲染崩溃时，错误边界圈多大？
 * 直接复用项目 ErrorBoundary 模块（@components/ErrorBoundary），对比三种圈法：
 * ① 页级边界（整个面板一个边界：一条坏消息整页降级）
 * ② 分组级边界（按对话轮次分组：坏消息所在组降级，其余组照常）
 * ③ 消息级边界（每条消息独立边界：只有坏消息变占位，其余完全无感）
 * 五条消息共用同一个「坏消息开关」：点「模拟渲染异常」后 #3 在渲染期抛错，
 * 三个面板同时中招，边界圈多大一目了然；降级 UI 里可一键修复并重试。
 */

const SCOPES = ['page', 'group', 'bubble']
const IDS = [1, 2, 3, 4, 5]
const BAD_ID = 3
const COLORS = { page: '#fa541c', group: '#722ed1', bubble: '#13c2c2' }

/** 单条消息；bad 且为 #3 时在渲染期抛错，充当错误边界的「引爆点」（抛错点刻意放在渲染期而非事件回调） */
function Bubble({ id, bad }) {
  const { t } = useI18n()
  if (bad && id === BAD_ID) throw new Error('simulated render crash')
  return (
    <div className={`agent-lab__msg${id === BAD_ID ? ' agent-lab__msg--bad' : ''}`}>
      #{id}
      {id === BAD_ID ? <span className="agent-lab__msg-badge">{t('agent.errBadMsg')}</span> : null}
      <span className="agent-lab__msg-text">{t('agent.errMsgSample')}</span>
    </div>
  )
}

/** 降级占位盒：由各粒度的 ErrorBoundary fallback 渲染，提供一键修复（onRepair 后再 reset 边界） */
function FallbackBox({ reset, onRepair }) {
  const { t } = useI18n()
  return (
    <div className="agent-lab__err-fallback">
      <p>{t('agent.errFallback')}</p>
      <button
        type="button"
        className="agent-lab__btn"
        onClick={() => { onRepair(); reset() }}
      >
        {t('agent.errRepair')}
      </button>
    </div>
  )
}

/** 单粒度面板：按 mode 决定 ErrorBoundary 圈多大——页级包全部 / 分组级按轮次分两圈 / 消息级每条一圈 */
function ScopePanel({ mode, bad, onRepair }) {
  const { t } = useI18n()
  // 生成各错误边界的降级 UI（fallback）
  const fb = useCallback((b) => <FallbackBox reset={b.reset} onRepair={onRepair} />, [onRepair])

  // 渲染 5 条消息（#3 为坏消息，渲染期抛错充当引爆点）
  const bubbles = useMemo(() => IDS.map((id) => (
    <Bubble key={id} id={id} bad={bad} />
  )), [bad])

  let body
  if (mode === 'page') {
    body = <ErrorBoundary fallback={fb}>{bubbles}</ErrorBoundary>
  } else if (mode === 'group') {
    body = (
      <>
        <ErrorBoundary fallback={fb}>
          {bubbles.slice(0, 2)}
        </ErrorBoundary>
        <ErrorBoundary fallback={fb}>
          {bubbles.slice(2)}
        </ErrorBoundary>
      </>
    )
  } else {
    body = bubbles.map((node, i) => (
      <ErrorBoundary key={IDS[i]} fallback={fb}>{node}</ErrorBoundary>
    ))
  }

  return (
    <Card
      size="small"
      className="agent-lab__demo-panel"
      title={(
        <span className="agent-lab__demo-title">
          <span className="agent-lab__demo-dot" style={{ background: COLORS[mode] }} />
          {t(`agent.errScope-${mode}`)}
        </span>
      )}
    >
      <div className="agent-lab__err-body">{body}</div>
    </Card>
  )
}

const MemoPanel = memo(ScopePanel)

/** 演示七入口：坏消息开关（#3 抛错）+ 技能勾选条 + 三种边界粒度面板并排（对比结论：粒度越细，崩溃面越小） */
function ErrorIsolationDemo() {
  const { t } = useI18n()
  const [bad, setBad] = useState(false)
  const [picked, setPicked] = useState(SCOPES)

  const pickOptions = useMemo(() => SCOPES.map((s) => ({ label: t(`agent.errScope-${s}`), value: s })), [t])
  // 技能勾选变化（取消勾选即卸载对应面板）
  const onPick = useCallback((vals) => setPicked(vals), [])
  // 一键修复：关掉坏消息开关（坏消息恢复正常渲染）
  const onRepair = useCallback(() => setBad(false), [])
  // 切换坏消息开关（引爆渲染异常 / 恢复正常）
  const onToggle = useCallback(() => setBad((v) => !v), [])
  const activeScopes = useMemo(() => SCOPES.filter((s) => picked.includes(s)), [picked])

  return (
    <div className="agent-lab__demo">
      <p className="agent-lab__hint">{t('agent.labHintErr')}</p>
      <SkillPicker options={pickOptions} value={picked} onChange={onPick} />
      <div className="agent-lab__err-trigger">
        <button type="button" className={`agent-lab__btn${bad ? ' agent-lab__btn--stop' : ''}`} onClick={onToggle}>
          {bad ? t('agent.errRepair') : t('agent.errTrigger')}
        </button>
      </div>
      <div className="agent-lab__demo-row">
        {activeScopes.map((s) => (
          <MemoPanel key={s} mode={s} bad={bad} onRepair={onRepair} />
        ))}
      </div>
    </div>
  )
}

export default memo(ErrorIsolationDemo)
