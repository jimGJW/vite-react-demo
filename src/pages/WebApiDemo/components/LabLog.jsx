/**
 * WebApiDemo · 实验日志
 * ===============================================================
 * 做什么：把控制台开关、自检、每项操作与结果串成一条可追溯的流水。
 * 关键约定：日志由 labModel reducer 统一维护，最多 40 条，页面只负责展示。
 */
import { Button, Empty, Tag, Typography } from 'antd'
import { LEVEL_LABEL } from './labModel.js'

const { Text } = Typography

const LEVEL_COLOR = { info: 'blue', success: 'green', error: 'red' }

/** 实验日志面板 */
export default function LabLog({ events, onClear }) {
  return (
    <section className="wad__log" data-lab="log">
      <header className="wad__log-head">
        <div>
          <h3>实验日志</h3>
          <Text type="secondary">开关、检查、操作与结果都会记在这里，保留最近 40 条。</Text>
        </div>
        <div className="wad__log-actions">
          <Tag data-lab="log-count" color={events.length ? 'blue' : 'default'}>{events.length} 条</Tag>
          <Button size="small" disabled={!events.length} onClick={onClear}>清空</Button>
        </div>
      </header>
      {events.length === 0 ? (
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description="还没有记录，先自检并开启一项实验试试"
          className="wad__log-empty"
        />
      ) : (
        <div className="wad__log-list">
          {events.map((entry) => (
            <div className={`wad__log-row is-${entry.level}`} key={entry.id}>
              <time>{entry.at}</time>
              <span className="wad__log-source">{entry.item}</span>
              <Tag color={LEVEL_COLOR[entry.level] || 'default'}>{LEVEL_LABEL[entry.level] || entry.level}</Tag>
              <span className="wad__log-message">{entry.message}</span>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
