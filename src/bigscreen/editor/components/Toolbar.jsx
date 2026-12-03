/**
 * Toolbar · 顶部工具栏
 * ===================================================================
 * 操作：删除选中、保存配置、预览渲染页、导出 JSON、清空画布。
 * 加入大屏请从左侧组件库卡片选择。
 */
import { useState } from 'react'
import { Button, Space, Typography, Tooltip, message } from 'antd'
import { DeleteOutlined, SaveOutlined, EyeOutlined, ReloadOutlined, ExportOutlined } from '@ant-design/icons'

const { Title, Text } = Typography

const CONFIG_KEY = 'dve:editor-config'

export default function Toolbar({
  itemCount,
  selectedId,
  config,
  onRemoveSelected,
  onClear,
}) {
  const [saved, setSaved] = useState(false)

  const doSave = () => {
    const payload = { ...config, updatedAt: Date.now() }
    localStorage.setItem(CONFIG_KEY, JSON.stringify(payload))
    return payload
  }

  const handleSave = () => {
    try {
      doSave()
      setSaved(true)
      message.success('配置已保存，可进入「预览渲染」查看最终页面')
      setTimeout(() => setSaved(false), 1500)
    } catch (e) {
      message.error('保存失败：' + e.message)
    }
  }

  const handlePreview = () => {
    try {
      doSave()
      window.location.href = '/data-viz-preview'
    } catch (e) {
      message.error('保存失败，无法预览：' + e.message)
    }
  }

  /* 导出配置为 JSON 文件，便于备份/分享/版本管理 */
  const handleExport = () => {
    try {
      const payload = { ...config, updatedAt: Date.now() }
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `大屏布局-${new Date().toISOString().slice(0, 10)}.json`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
      message.success('配置已导出')
    } catch (e) {
      message.error('导出失败：' + e.message)
    }
  }

  return (
    <div className="dve-toolbar">
      <div className="dve-toolbar__brand">
        <Title level={4} style={{ margin: 0 }}>
          大屏编辑器
        </Title>
        <Text type="secondary" style={{ marginLeft: 10, fontSize: '0.85rem' }}>
          卡片选组件 · 拖拽调位置大小 · 实时渲染
        </Text>
      </div>

      <div className="dve-toolbar__left">
        <Space size="middle">
          {selectedId ? (
            <Tooltip title="删除选中的大屏项（也可按 Delete）">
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
              <Tooltip title="导出为 JSON 文件备份/分享">
                <Button icon={<ExportOutlined />} onClick={handleExport}>
                  导出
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
        {itemCount} 个大屏项 · {selectedId ? '已选中（方向键微调 / Shift 加速）' : '未选中'}
      </div>
    </div>
  )
}
