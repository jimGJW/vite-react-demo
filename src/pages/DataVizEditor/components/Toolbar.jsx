/**
 * Toolbar · 顶部工具栏
 * ===================================================================
 * 操作：删除选中、保存配置、预览渲染页面、清空画布。
 * 加入大屏请从左侧组件库卡片选择。
 */
import { useState } from 'react'
import { Button, Space, Typography, Tooltip, message } from 'antd'
import { DeleteOutlined, SaveOutlined, EyeOutlined, ReloadOutlined } from '@ant-design/icons'

const { Title } = Typography

const CONFIG_KEY = 'dve:editor-config'

export default function Toolbar({
  itemCount,
  selectedId,
  config,
  onRemoveSelected,
  onClear,
}) {
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    try {
      localStorage.setItem(CONFIG_KEY, JSON.stringify(config))
      setSaved(true)
      message.success('配置已保存，可进入「预览渲染」查看最终页面')
      setTimeout(() => setSaved(false), 1500)
    } catch (e) {
      message.error('保存失败：' + e.message)
    }
  }

  const handlePreview = () => {
    localStorage.setItem(CONFIG_KEY, JSON.stringify(config))
    window.location.href = '/data-viz-preview'
  }

  return (
    <div className="dve-toolbar">
      <div className="dve-toolbar__brand">
        <Title level={4} style={{ margin: 0 }}>
          大屏编辑器
        </Title>
        <Text type="secondary" style={{ marginLeft: 10, fontSize: '0.85rem' }}>
          卡片选组件 · 拖拽调大小 · 渲染最终页面
        </Text>
      </div>

      <div className="dve-toolbar__left">
        <Space size="middle">
          {selectedId ? (
            <Tooltip title="删除选中的大屏项">
              <Button danger icon={<DeleteOutlined />} onClick={onRemoveSelected}>
                删除选中
              </Button>
            </Tooltip>
          ) : (
            <Tooltip title="先在画布中选中一个大屏项">
              <Button danger disabled icon={<DeleteOutlined />}>
                删除选中
              </Button>
            </Tooltip>
          )}
          <Tooltip title="清空画布">
            <Button
              danger
              icon={<ReloadOutlined />}
              disabled={itemCount === 0}
              onClick={onClear}
            >
              清空
            </Button>
          </Tooltip>
        </Space>
      </div>

      <div className="dve-toolbar__right">
        <Space size="middle">
          {itemCount > 0 ? (
            <>
              <Tooltip title="将当前画布配置保存到本地">
                <Button icon={<SaveOutlined />} onClick={handleSave}>
                  {saved ? '已保存' : '保存配置'}
                </Button>
              </Tooltip>
              <Tooltip title="保存后渲染最终只读页面">
                <Button type="primary" icon={<EyeOutlined />} onClick={handlePreview}>
                  预览渲染
                </Button>
              </Tooltip>
            </>
          ) : (
            <Text type="secondary" style={{ fontSize: '0.85rem' }}>
              画布为空，先从左侧加入大屏
            </Text>
          )}
        </Space>
      </div>

      <div className="dve-toolbar__meta">
        {itemCount} 个大屏项 · {selectedId ? `选中：${selectedId}` : '未选中'}
      </div>
    </div>
  )
}
