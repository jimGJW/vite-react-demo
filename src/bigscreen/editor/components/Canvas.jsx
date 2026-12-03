/**
 * Canvas · 大屏编辑画布
 * ===================================================================
 * 职责：
 *   - 逻辑坐标系固定 1920×1080，整体等比缩放（contain + 居中）适配可用视口
 *   - 渲染所有 CanvasItem（绝对定位，x/y/w/h 均为画布逻辑坐标）
 *   - 点击画布空白取消选中
 *   - 接收组件库拖入的大屏，落点按 scale 反算成画布坐标
 *
 * 缩放修复（2026-11-21）：旧版画布硬编码 1920×1080 直接铺在视口里，
 * 大半在屏幕外，拖不到也看不全。现用 ResizeObserver 计算 scale 直接写
 * DOM transform（零 setState 重渲染），并把 scale 传给 CanvasItem 做拖拽换算。
 */
import { useRef, useCallback, useLayoutEffect, useState } from 'react'
import { PlusOutlined } from '@ant-design/icons'
import CanvasItem from './CanvasItem.jsx'

const CANVAS_W = 1920
const CANVAS_H = 1080

export default function Canvas({ items, selectedId, onSelect, onUpdate, onRemove, onAdd, onBringFront }) {
  const viewportRef = useRef(null)
  const canvasRef = useRef(null)
  const [scale, setScale] = useState(1)

  /* 等比缩放：画布固定 1920×1080，按可用区域取较小比例并居中 */
  useLayoutEffect(() => {
    const el = viewportRef.current
    if (!el) return undefined
    const fit = () => {
      const w = el.clientWidth
      const h = el.clientHeight
      if (!w || !h) return
      const s = Math.min(w / CANVAS_W, h / CANVAS_H, 1)
      setScale(s)
      const canvas = canvasRef.current
      if (canvas) {
        canvas.style.transform = `translate(${(w - CANVAS_W * s) / 2}px, ${(h - CANVAS_H * s) / 2}px) scale(${s})`
      }
    }
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    fit() // 绘制前先算一次
    return () => ro.disconnect()
  }, [])

  /* 点击画布空白（不含 item）取消选中 */
  const onViewportMouseDown = useCallback(
    (e) => {
      if (e.target === viewportRef.current || e.target === canvasRef.current) {
        onSelect(null)
      }
    },
    [onSelect]
  )

  /* 从组件库拖入：屏幕落点反算为画布逻辑坐标 */
  const onDragOver = useCallback((e) => e.preventDefault(), [])
  const onDrop = useCallback(
    (e) => {
      e.preventDefault()
      const screenId = e.dataTransfer.getData('text/plain')
      if (!screenId) return
      const rect = canvasRef.current?.getBoundingClientRect()
      if (!rect) return
      const x = (e.clientX - rect.left) / scale - 200
      const y = (e.clientY - rect.top) / scale - 150
      onAdd(screenId, x, y)
    },
    [onAdd, scale]
  )

  return (
    <div
      ref={viewportRef}
      className="dve-canvas-viewport"
      onMouseDown={onViewportMouseDown}
      onDragOver={onDragOver}
      onDrop={onDrop}
    >
      <div
        ref={canvasRef}
        className="dve-canvas"
        style={{ width: CANVAS_W, height: CANVAS_H }}
      >
        {items.length === 0 && (
          <div className="dve-empty">
            <PlusOutlined style={{ fontSize: 32, color: '#bfbfbf', marginBottom: 8 }} />
            <div style={{ color: '#bfbfbf', fontSize: '1rem' }}>
              画布为空，从左侧组件库点击或拖入大屏
            </div>
          </div>
        )}
        {items.map((item) => (
          <CanvasItem
            key={item.id}
            item={item}
            selected={item.id === selectedId}
            scale={scale}
            onSelect={onSelect}
            onUpdate={onUpdate}
            onRemove={onRemove}
            onBringFront={onBringFront}
          />
        ))}
      </div>
    </div>
  )
}
