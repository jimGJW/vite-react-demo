/**
 * CanvasItem · 画布中单个大屏项
 * ===================================================================
 * 职责：
 *   - 用 ScreenView 渲染大屏（done→React 组件缩放，legacy→iframe）
 *   - 拖拽标题栏移动位置、拖右下角手柄调整尺寸
 *   - 点击选中高亮，向上回传 onSelect / onUpdate / onRemove / onBringFront
 *
 * 两个关键修复（2026-11-21）：
 *   1. 拖拽闭包陷阱：旧代码 mousemove 读 state 里的 dragging（注册时还是旧值
 *      false），导致「if(!dragging) return」永远命中、拖拽实际失效。改为在
 *      mousedown 时用【局部闭包】捕获本次起点，move/up 监听随注册随销毁。
 *   2. 缩放坐标换算：画布整体 scale 后，鼠标位移要除以 scale 才是画布坐标增量。
 *
 * 性能：memo 包裹；拖拽时仅位置变化的那一项重渲染，ScreenView 也 memo，
 * 大屏内部 echarts 组件树不会因拖动而整体重建。
 */
import { memo, useCallback, useRef, useState } from 'react'
import { Tooltip, Button } from 'antd'
import { CloseOutlined, VerticalAlignTopOutlined } from '@ant-design/icons'
import ScreenView from '@/bigscreen/gallery/components/ScreenView.jsx'

const MIN_W = 240
const MIN_H = 160
const CANVAS_W = 1920
const CANVAS_H = 1080

const clamp = (v, min, max) => Math.max(min, Math.min(v, max))

function CanvasItem({ item, selected, scale = 1, onSelect, onUpdate, onRemove, onBringFront }) {
  const elRef = useRef(null)
  const [interacting, setInteracting] = useState(false)

  /* 拖拽移动：局部闭包捕获 mousedown 那一刻的起点与 item 尺寸，规避 state 过期 */
  const startMove = useCallback(
    (e) => {
      if (e.button !== 0) return
      e.preventDefault()
      e.stopPropagation()
      onSelect(item.id)
      const sx = e.clientX
      const sy = e.clientY
      const ox = item.x
      const oy = item.y
      const maxX = Math.max(0, CANVAS_W - item.w)
      const maxY = Math.max(0, CANVAS_H - item.h)
      setInteracting(true)
      const move = (ev) => {
        const nx = clamp(ox + (ev.clientX - sx) / scale, 0, maxX)
        const ny = clamp(oy + (ev.clientY - sy) / scale, 0, maxY)
        onUpdate(item.id, { x: Math.round(nx), y: Math.round(ny) })
      }
      const up = () => {
        document.removeEventListener('mousemove', move)
        document.removeEventListener('mouseup', up)
        setInteracting(false)
      }
      document.addEventListener('mousemove', move)
      document.addEventListener('mouseup', up)
    },
    [item.id, item.x, item.y, item.w, item.h, scale, onSelect, onUpdate]
  )

  /* 调整尺寸：同样用局部闭包，位移除以 scale 还原为画布坐标 */
  const startResize = useCallback(
    (e) => {
      if (e.button !== 0) return
      e.preventDefault()
      e.stopPropagation()
      onSelect(item.id)
      const sx = e.clientX
      const sy = e.clientY
      const ow = item.w
      const oh = item.h
      const maxW = CANVAS_W - item.x
      const maxH = CANVAS_H - item.y
      setInteracting(true)
      const move = (ev) => {
        const nw = clamp(ow + (ev.clientX - sx) / scale, MIN_W, maxW)
        const nh = clamp(oh + (ev.clientY - sy) / scale, MIN_H, maxH)
        onUpdate(item.id, { w: Math.round(nw), h: Math.round(nh) })
      }
      const up = () => {
        document.removeEventListener('mousemove', move)
        document.removeEventListener('mouseup', up)
        setInteracting(false)
      }
      document.addEventListener('mousemove', move)
      document.addEventListener('mouseup', up)
    },
    [item.id, item.x, item.y, item.w, item.h, scale, onSelect, onUpdate]
  )

  return (
    <div
      ref={elRef}
      className={`dve-item${selected ? ' dve-item--selected' : ''}${
        interacting ? ' dve-item--active' : ''
      }`}
      style={{
        left: item.x,
        top: item.y,
        width: item.w,
        height: item.h,
        zIndex: selected ? 1000 : item.zIndex || 1,
      }}
      onMouseDown={(e) => {
        e.stopPropagation()
        onSelect(item.id)
      }}
    >
      {/* 标题栏：拖拽移动 */}
      <div className="dve-item__header" onMouseDown={startMove}>
        <span className="dve-item__title">{item.title || `大屏 ${item.screenId}`}</span>
        <div className="dve-item__header-actions">
          <Tooltip title="置于顶层">
            <Button
              size="small"
              type="text"
              icon={<VerticalAlignTopOutlined />}
              onMouseDown={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.stopPropagation()
                onBringFront(item.id)
              }}
            />
          </Tooltip>
          <Tooltip title="删除">
            <Button
              size="small"
              type="text"
              danger
              icon={<CloseOutlined />}
              onMouseDown={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.stopPropagation()
                onRemove(item.id)
              }}
            />
          </Tooltip>
        </div>
      </div>

      {/* 内容区：统一走 ScreenView（done→React 组件，legacy→iframe） */}
      <div className="dve-item__body">
        <ScreenView screenId={item.screenId} />
      </div>

      {/* 右下角缩放手柄 */}
      {(selected || interacting) && (
        <div
          className="dve-item__resize-handle dve-item__resize-handle--se"
          onMouseDown={startResize}
        />
      )}
    </div>
  )
}

export default memo(CanvasItem)
