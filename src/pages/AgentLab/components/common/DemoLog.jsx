import { memo } from 'react'

/**
 * 演示日志列表 —— retry-log 样式的只读事件流（六组新 demo 共用）。
 * items：{ text, tone }，tone 同 DemoBadge：'ok' | 'fail' | 'payload' | 'idle'。
 *
 * 用法： <DemoLog items={log.map((l) => ({ text: l.text, tone: l.ok ? 'ok' : 'fail' }))} />
 */
const TONE_CLS = { ok: 'is-ok', fail: 'is-fail', payload: 'is-payload', idle: 'is-idle' }

/** 演示日志列表：把 {text, tone} 事件渲染成只读事件流（空态显示占位） */
function DemoLog({ items }) {
  return (
    <ul className="agent-lab__retry-log">
      {(items || []).map((it, i) => (
        <li key={i} className={TONE_CLS[it.tone] || undefined}>{it.text}</li>
      ))}
      {(!items || items.length === 0) ? <li className="is-idle">—</li> : null}
    </ul>
  )
}

export default memo(DemoLog)
