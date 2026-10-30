import { Card } from 'antd'
import { memo } from 'react'

/**
 * 对比实验室面板骨架 —— 六组新 demo 共享的 Card 外壳：
 * 彩点标题 + 右上角状态徽章 + 内容区。统一 size / className，保证观感一致。
 *
 * 用法：
 *   <DemoPanel color="#1677ff" title={t('agent.xxx')} badge={<DemoBadge tone="ok">…</DemoBadge>}>
 *     …面板内容…
 *   </DemoPanel>
 */
/** 对比实验室面板骨架：彩点标题 + 右上角徽章 + 内容区的 Card 外壳 */
function DemoPanel({ color, title, badge, children }) {
  return (
    <Card
      size="small"
      className="agent-lab__demo-panel"
      title={(
        <span className="agent-lab__demo-title">
          <span className="agent-lab__demo-dot" style={{ background: color }} />
          {title}
        </span>
      )}
      extra={badge}
    >
      {children}
    </Card>
  )
}

export default memo(DemoPanel)
