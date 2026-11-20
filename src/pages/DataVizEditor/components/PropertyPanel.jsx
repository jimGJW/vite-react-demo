/**
 * PropertyPanel · 属性面板（右侧）
 * 选中画布中的大屏项后，在此修改位置、尺寸、标题，实时反映到画布。
 */
import { useEffect, useState } from 'react'
import { Card, Typography, InputNumber, Input, Space, Divider, Button, Tag } from 'antd'
import { SaveOutlined, CopyOutlined, DeleteOutlined } from '@ant-design/icons'

const { Text } = Typography

export default function PropertyPanel({ item, onUpdate, onRemove, onDuplicate }) {
  const [local, setLocal] = useState(item)

  // 当外部 item 变化时同步到本地表单
  useEffect(() => {
    setLocal(item)
  }, [item])

  const handleUpdate = (field, value) => {
    setLocal({ ...local, [field]: value })
    onUpdate(item.id, { [field]: value })
  }

  if (!item) {
    return (
      <Card className="dve-property">
        <Text type="secondary" style={{ textAlign: 'center', marginTop: 40 }}>
          未选中任何大屏项
        </Text>
      </Card>
    )
  }

  return (
    <Card className="dve-property">
      <div className="dve-property__head">
        <Text strong>属性配置</Text>
        <Tag color={item.screenId === '01' ? 'green' : 'default'}>
          {item.screenId === '01' ? 'React 组件' : '原页 iframe'}
        </Tag>
      </div>

      <Divider />

      <Space direction="vertical" size="middle" className="dve-property__fields">
        <Space style={{ width: '100%' }}>
          <Text style={{ width: 60 }}>标题</Text>
          <Input
            value={local.title || ''}
            onChange={(e) => handleUpdate('title', e.target.value)}
            placeholder="大屏标题"
          />
        </Space>

        <Space style={{ width: '100%' }}>
          <Text style={{ width: 60 }}>X</Text>
          <InputNumber
            value={local.x}
            onChange={(v) => handleUpdate('x', v != null ? v : 0)}
            min={0}
            precision={0}
            style={{ width: '50%' }}
          />
          <Text style={{ width: 40, textAlign: 'center' }}>Y</Text>
          <InputNumber
            value={local.y}
            onChange={(v) => handleUpdate('y', v != null ? v : 0)}
            min={0}
            precision={0}
            style={{ width: '50%' }}
          />
        </Space>

        <Space style={{ width: '100%' }}>
          <Text style={{ width: 60 }}>宽</Text>
          <InputNumber
            value={local.w}
            onChange={(v) => handleUpdate('w', v != null ? v : MIN_W)}
            min={260}
            precision={0}
            style={{ width: '50%' }}
          />
          <Text style={{ width: 40, textAlign: 'center' }}>高</Text>
          <InputNumber
            value={local.h}
            onChange={(v) => handleUpdate('h', v != null ? v : MIN_H)}
            min={200}
            precision={0}
            style={{ width: '50%' }}
          />
        </Space>

        <Divider style={{ margin: 16 }} />

        <Space style={{ width: '100%', justifyContent: 'space-between' }}>
          <Button
            size="small"
            icon={<CopyOutlined />}
            onClick={(e) => {
              e.stopPropagation()
              onDuplicate(item.id)
            }}
          >
            复制
          </Button>
          <Button
            size="small"
            danger
            icon={<DeleteOutlined />}
            onClick={(e) => {
              e.stopPropagation()
              onRemove(item.id)
            }}
          >
            删除
          </Button>
          <Button size="small" icon={<SaveOutlined />}>
            应用
          </Button>
        </Space>
      </Space>
    </Card>
  )
}

const MIN_W = 260
const MIN_H = 200
