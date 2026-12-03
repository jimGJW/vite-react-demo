/**
 * DataVizPreview · 大屏预览页（只读渲染）
 * ===================================================================
 * 路由：/data-viz-preview
 * 从 localStorage 读取编辑器配置（dve:editor-config），按配置渲染最终
 * 只读可视化页面。供编辑器「预览渲染」跳转使用。
 *
 * 2026-11-21 修复：
 *   - 统一走 ScreenView（done→React 组件、legacy→iframe），修掉「只有 01 是组件」的过时逻辑
 *   - 画布等比缩放（contain + 居中）铺满视口，不再 1920px 溢出滚动
 *   - 全屏状态同步 + 退出全屏按钮
 *
 * 约定：不新增 i18n，中文直写。
 */
import { useEffect, useState, useLayoutEffect, useRef } from 'react'
import { Button, Typography, message, Empty } from 'antd'
import { LeftOutlined, FullscreenOutlined, FullscreenExitOutlined } from '@ant-design/icons'
import ScreenView from '../gallery/components/ScreenView.jsx'
import './index.scss'

const { Title, Text } = Typography
const CFG_KEY = 'dve:editor-config'
const CANVAS_W = 1920
const CANVAS_H = 1080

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
        <ScreenView screenId={item.screenId} />
      </div>
    </div>
  )
}

export default function DataVizPreview() {
  const [fullscreen, setFullscreen] = useState(false)
  const viewportRef = useRef(null)
  const canvasRef = useRef(null)
  const [scale, setScale] = useState(1)

  /* 配置读取放进 lazy 初始化，避免 effect 内 setState（react-hooks 规则） */
  const [config] = useState(() => {
    try {
      if (typeof localStorage === 'undefined') return { items: [] }
      const raw = localStorage.getItem(CFG_KEY)
      if (!raw) return { items: [] }
      const parsed = JSON.parse(raw)
      return parsed || { items: [] }
    } catch {
      return { items: [] }
    }
  })

  /* 无配置时仅做提示（纯副作用，不改 state）；挂载时判定一次即可 */
  const emptyHintRef = useRef(!Array.isArray(config?.items) || config.items.length === 0)
  useEffect(() => {
    if (emptyHintRef.current) {
      message.warning('未找到保存的画布配置，请先在大屏编辑器中组合并保存。')
    }
  }, [])

  /* 全屏状态同步（按 ESC 退出时按钮也跟着变） */
  useEffect(() => {
    const onChange = () => setFullscreen(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', onChange)
    return () => document.removeEventListener('fullscreenchange', onChange)
  }, [])

  /* 画布等比缩放铺满可视区 */
  useLayoutEffect(() => {
    const el = viewportRef.current
    if (!el) return undefined
    const fit = () => {
      const w = el.clientWidth
      const h = el.clientHeight
      if (!w || !h) return
      const s = Math.min(w / CANVAS_W, h / CANVAS_H)
      setScale(s)
      const canvas = canvasRef.current
      if (canvas) {
        canvas.style.transform = `translate(${(w - CANVAS_W * s) / 2}px, ${(h - CANVAS_H * s) / 2}px) scale(${s})`
      }
    }
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    fit()
    return () => ro.disconnect()
  }, [config])

  const toggleFullscreen = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen?.()
    } else {
      document.documentElement.requestFullscreen?.()
    }
  }

  const items = config?.items || []

  if (!config) {
    return <div className="dvp-loading">读取配置中…</div>
  }

  return (
    <div className="dvp-page">
      <header className="dvp-head">
        <Title level={3} style={{ margin: 0 }}>
          大屏预览 · {items.length} 个组件
        </Title>
        <div className="dvp-head-actions">
          <TooltipText text="按 Esc 退出全屏">
            <Button
              type="text"
              icon={fullscreen ? <FullscreenExitOutlined /> : <FullscreenOutlined />}
              onClick={toggleFullscreen}
            >
              {fullscreen ? '退出全屏' : '全屏'}
            </Button>
          </TooltipText>
          <Button type="text" icon={<LeftOutlined />} onClick={() => window.history.back()}>
            返回编辑
          </Button>
        </div>
      </header>

      <div className="dvp-canvas-wrap" ref={viewportRef}>
        {items.length === 0 ? (
          <Empty description="画布为空，请先到编辑器加入大屏" style={{ margin: 'auto' }} />
        ) : (
          <div
            ref={canvasRef}
            className="dvp-canvas"
            style={{ width: CANVAS_W, height: CANVAS_H }}
          >
            {items.map((item) => (
              <PreviewItem key={item.id} item={item} />
            ))}
          </div>
        )}
      </div>

      <footer className="dvp-foot">
        <Text type="secondary" style={{ fontSize: '0.8rem' }}>
          画布基准 1920×1080 · 当前缩放 {(scale * 100).toFixed(0)}% · 仅供预览，不可编辑 · 返回编辑器可继续调整
        </Text>
      </footer>
    </div>
  )
}

/* 轻量 tooltip 包装：避免顶部按钮再引一个 antd Tooltip 的体积（此处仅一个） */
function TooltipText({ text, children }) {
  return (
    <span title={text} style={{ display: 'inline-flex' }}>
      {children}
    </span>
  )
}
