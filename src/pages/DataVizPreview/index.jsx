/**
 * DataVizPreview · 大屏预览页（只读渲染）
 * ===================================================================
 * 路由：/data-viz-preview
 * 从 localStorage 读取编辑器配置（dve:editor-config），按配置渲染最终
 * 只读可视化页面。供编辑器「预览渲染」跳转使用。
 *
 * 约定：不新增 i18n，中文直写；01 用 React 组件，其余用 iframe 原页。
 */
import { useEffect, useState } from 'react'
import { Button, Typography, message } from 'antd'
import { LeftOutlined, FullscreenOutlined } from '@ant-design/icons'
import Screen01 from '../DataVizGallery/components/Screen01/index.jsx'
import './index.scss'

const { Title, Text } = Typography
const CFG_KEY = 'dve:editor-config'

/* 只读画布项：固定位置/大小，无交互手柄 */
function PreviewItem({ item }) {
  return (
    <div
      className="dvp-item"
      style={{
        left: item.x,
        top: item.y,
        width: item.w,
        height: item.h,
        zIndex: item.zIndex || 1,
      }}
    >
      <div className="dvp-item__header">{item.title || `大屏 ${item.screenId}`}</div>
      <div className="dvp-item__body">
        {item.screenId === '01' ? (
          <Screen01 />
        ) : (
          <iframe
            className="dvp-item__iframe"
            src={`/data-viz-gallery/${item.screenId}/index.html`}
            title={`大屏 ${item.screenId}`}
            allowFullScreen
          />
        )}
      </div>
    </div>
  )
}

export default function DataVizPreview() {
  const [config, setConfig] = useState(null)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(CFG_KEY)
      if (!raw) {
        message.warning('未找到保存的画布配置，请先在大屏编辑器中组合并保存。')
        setConfig({ items: [] })
        return
      }
      const parsed = JSON.parse(raw)
      setConfig(parsed || { items: [] })
    } catch {
      message.error('配置读取失败')
      setConfig({ items: [] })
    }
  }, [])

  const items = config?.items || []

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.()
    } else {
      document.exitFullscreen?.()
    }
  }

  if (!config) {
    return (
      <div className="dvp-loading">读取配置中…</div>
    )
  }

  return (
    <div className="dvp-page">
      <header className="dvp-head">
        <Title level={3} style={{ margin: 0 }}>
          大屏预览 · {items.length} 个组件
        </Title>
        <div className="dvp-head-actions">
          <Button
            type="text"
            icon={<FullscreenOutlined />}
            onClick={toggleFullscreen}
          >
            全屏
          </Button>
          <Button type="text" icon={<LeftOutlined />} onClick={() => window.history.back()}>
            返回编辑
          </Button>
        </div>
      </header>

      <div className="dvp-canvas-wrap">
        <div className="dvp-canvas">
          {items.map((item) => (
            <PreviewItem key={item.id} item={item} />
          ))}
        </div>
      </div>

      <footer className="dvp-foot">
        <Text type="secondary" style={{ fontSize: '0.8rem' }}>
          画布基准 1920×1080 · 仅供预览，不可编辑 · 返回编辑器可继续调整
        </Text>
      </footer>
    </div>
  )
}
