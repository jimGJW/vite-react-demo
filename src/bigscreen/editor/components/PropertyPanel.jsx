/**
 * PropertyPanel · 属性面板（右侧）
 * 选中画布中的大屏项后，在此修改位置、尺寸、标题、层级，实时反映到画布。
 * 2026-11-21：去掉无行为的「应用」空按钮；完全受控于 item（不在 effect 里同步 state）；
 * 宽高/坐标钳制到画布内。
 */
import { Card, Typography, InputNumber, Input, Space, Divider, Button, Tag, Tooltip } from 'antd'
import { CopyOutlined, DeleteOutlined, VerticalAlignTopOutlined } from '@ant-design/icons'
import { GALLERY_SCREENS } from '@/bigscreen/gallery/galleryData.js'

const { Text } = Typography
const CANVAS_W = 1920
const CANVAS_H = 1080
const MIN_W = 240
const MIN_H = 160

function isDone(screenId) {
  const it = GALLERY_SCREENS.find((x) => x.id === screenId)
  return it?.status === 'done'
}

export default function PropertyPanel({ item, onUpdate, onRemove, onDuplicate, onBringFront }) {
  if (!item) {
    return (
      <Card className="dve-property">
        <div className="dve-property__empty">
          <Text type="secondary">未选中任何大屏项</Text>
          <Text type="secondary" style={{ fontSize: '0.8rem', marginTop: 8 }}>
            点击画布中的大屏，或从左侧组件库加入
          </Text>
        </div>
      </Card>
    )
  }

  // 完全受控：每次 onChange 直接回传父级，item 引用变化后自动重渲染
  const handleUpdate = (field, value) => onUpdate(item.id, { [field]: value })

  /* 坐标/尺寸钳制：用当前 item 值算边界，避免把 item 推出画布 */
  const clampX = (v) => Math.max(0, Math.min(v != null ? v : 0, CANVAS_W - item.w))
  const clampY = (v) => Math.max(0, Math.min(v != null ? v : 0, CANVAS_H - item.h))
  const clampW = (v) => Math.max(MIN_W, Math.min(v != null ? v : MIN_W, CANVAS_W - item.x))
  const clampH = (v) => Math.max(MIN_H, Math.min(v != null ? v : MIN_H, CANVAS_H - item.y))

  return (
    <Card className="dve-property">
      <div className="dve-property__head">
        <Text strong>属性配置</Text>
        <Tag color={isDone(item.screenId) ? 'green' : 'orange'}>
          {isDone(item.screenId) ? 'React 组件' : '原页 iframe'}
        </Tag>
      </div>

      <Divider style={{ margin: '12px 0' }} />

      <Space direction="vertical" size="middle" className="dve-property__fields">
        <div className="dve-property__row">
          <Text style={{ width: 40 }}>标题</Text>
          <Input
            value={item.title || ''}
            onChange={(e) => handleUpdate('title', e.target.value)}
            placeholder="大屏标题"
          />
        </div>

        <div className="dve-property__row">
          <Text style={{ width: 40 }}>位置</Text>
          <InputNumber
            value={item.x}
            onChange={(v) => handleUpdate('x', clampX(v))}
            min={0}
            max={CANVAS_W - item.w}
            precision={0}
            addonBefore="X"
            className="dve-property__num"
          />
          <InputNumber
            value={item.y}
            onChange={(v) => handleUpdate('y', clampY(v))}
            min={0}
            max={CANVAS_H - item.h}
            precision={0}
            addonBefore="Y"
            className="dve-property__num"
          />
        </div>

        <div className="dve-property__row">
          <Text style={{ width: 40 }}>尺寸</Text>
          <InputNumber
            value={item.w}
            onChange={(v) => handleUpdate('w', clampW(v))}
            min={MIN_W}
            max={CANVAS_W - item.x}
            precision={0}
            addonBefore="宽"
            className="dve-property__num"
          />
          <InputNumber
            value={item.h}
            onChange={(v) => handleUpdate('h', clampH(v))}
            min={MIN_H}
            max={CANVAS_H - item.y}
            precision={0}
            addonBefore="高"
            className="dve-property__num"
          />
        </div>

        <Text type="secondary" style={{ fontSize: '0.75rem' }}>
          画布 1920×1080 · 图层 {item.zIndex || 1} · 修改即时生效，无需另外应用
        </Text>

        <Divider style={{ margin: '4px 0' }} />

        <div className="dve-property__actions">
          <Tooltip title="置于顶层">
            <Button icon={<VerticalAlignTopOutlined />} onClick={() => onBringFront(item.id)}>
              置顶
            </Button>
          </Tooltip>
          <Button icon={<CopyOutlined />} onClick={() => onDuplicate(item.id)}>
            复制
          </Button>
          <Button danger icon={<DeleteOutlined />} onClick={() => onRemove(item.id)}>
            删除
          </Button>
        </div>
      </Space>
    </Card>
  )
}
