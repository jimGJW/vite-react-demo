import { memo } from 'react'

/**
 * 统计条 —— 防抖节流 / 缓存 demo 的「请求数 / 浪费 / 命中」汇总行。
 * items：{ label, value, tone }，tone：'bad'（红）/ 'good'（绿）/ 省略（中性）。
 *
 * 用法： <DemoStats items={[{ label: t('agent.dbRequests'), value: 7 }, { label: t('agent.dbWasted'), value: 6, tone: 'bad' }]} />
 */
/** 统计条：把 {label, value, tone} 渲染成「请求数 / 浪费 / 命中」等汇总行 */
function DemoStats({ items }) {
  return (
    <div className="agent-lab__db-stats">
      {(items || []).map((it) => (
        <span key={it.label} className={it.tone ? `is-${it.tone}` : undefined}>
          {it.label} <b>{it.value}</b>
        </span>
      ))}
    </div>
  )
}

export default memo(DemoStats)
