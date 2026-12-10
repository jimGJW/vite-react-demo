/**
 * WebApiDemo · 实验卡片外壳
 * ===============================================================
 * 做什么：给每张能力卡统一加「开关状态 + 未开启提示」，避免九张卡各写一份。
 * 关键约定：只包外壳，不改 demo 内部逻辑；开启关闭由控制台统一驱动。
 */
import { Card, Tag, Typography } from 'antd'
import { STATUS_LABEL, itemStatus } from './labModel.js'

const { Text } = Typography

const STATUS_COLOR = {
  unsupported: 'default', blocked: 'red', idle: 'default', running: 'green', ready: 'blue',
}

/** 实验卡片外壳 */
export default function LabCard({ id, title, state, capabilityMap, selected, onSelect, children }) {
  const status = itemStatus(state, id, capabilityMap)
  const on = Boolean(state.master && state.items[id].enabled)
  const active = selected === undefined ? state.selected === id : selected

  return (
    <Card
      size="small"
      data-lab-card={id}
      className={`wad__card ${on ? 'is-on' : 'is-off'} ${active ? 'is-selected' : ''}`}
      title={(
        <span
          className="wad__card-title is-selectable"
          role="button"
          tabIndex={0}
          aria-pressed={active}
          onClick={() => onSelect(id)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault()
              onSelect(id)
            }
          }}
        >
          {title}
          <Tag color={STATUS_COLOR[status] || 'default'}>{STATUS_LABEL[status] || status}</Tag>
        </span>
      )}
    >
      <div className="wad__stage">
        {!on && (
          <Text type="secondary" className="wad__locked">
            实验未开启：请到上方控制台开启对应能力后再操作
          </Text>
        )}
        {children}
      </div>
    </Card>
  )
}
