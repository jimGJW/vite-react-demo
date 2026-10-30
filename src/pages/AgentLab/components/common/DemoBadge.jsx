import { memo } from 'react'

/**
 * 状态徽章 —— demo 面板右上角与行内状态的小胶囊。
 * tone：'wait'（进行中，蓝）/ 'fail'（失败或中断，红）/ 'ok'（成功，绿）/ 省略（中性灰）。
 *
 * 用法： <DemoBadge tone="wait">{t('agent.xxxRunning')}</DemoBadge>
 */
const TONE_CLS = {
  wait: ' agent-lab__retry-badge--wait',
  fail: ' agent-lab__retry-badge--fail',
  ok: ' agent-lab__retry-badge--ok',
}

/** 状态徽章：按 tone 渲染不同底色的小胶囊（蓝=进行中 / 红=失败 / 绿=成功） */
function DemoBadge({ tone, children }) {
  return <span className={`agent-lab__retry-badge${TONE_CLS[tone] || ''}`}>{children}</span>
}

export default memo(DemoBadge)
