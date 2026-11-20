/**
 * CanvasItem · 画布中单个大屏项
 * ===================================================================
 * 职责：
 *   - 渲染大屏内容（01 用 React 组件，其余用 iframe 原页）
 *   - 拖拽标题栏：移动位置（x, y）
 *   - 拖拽右下角手柄：调整大小（w, h）
 *   - 点击选中：高亮边框 + 显示调整手柄，向上回传 onSelect / onUpdate / onRemove
 *
 * 依赖：无第三方拖拽库，纯原生鼠标事件实现。
 */
import { useRef, useState, useCallback } from 'react'
import { Tooltip, Button } from 'antd'
import { CloseOutlined, ArrowsAltOutlined, EditOutlined } from '@ant-design/icons'
import Screen01 from '@/pages/DataVizGallery/components/Screen01/index.jsx'

const MIN_W = 260
const MIN_H = 200

export default function CanvasItem({ item, selected, onSelect, onUpdate, onRemove }) {
  const elRef = useRef(null)
  const contentRef = useRef(null)
  const iframeRef = useRef(null)

  const [dragging, setDragging] = useState(false)
  const [resizing, setResizing] = useState(false)
  const [hover, setHover] = useState(false)

  /* 拖拽位置：记录起始鼠标坐标与 item 起始 x/y */
  const startRef = useRef({ x: 0, y: 0, left: 0, top: 0 })

  const onTitleMouseDown = useCallback((e) => {
    e.preventDefault()
    e.stopPropagation()
    onSelect(item.id)
    setDragging(true)
    const el = elRef.current
    if (!el) return
    startRef.current = {
      x: e.clientX,
      y: e.clientY,
      left: el.offsetLeft,
      top: el.offsetTop,
    }
    document.addEventListener('mousemove', onTitleMouseMove)
    document.addEventListener('mouseup', onTitleMouseUp)
  }, [item.id, onSelect])

  const onTitleMouseMove = useCallback((e) => {
    if (!dragging) return
    const dx = e.clientX - startRef.current.x
    const dy = e.clientY - startRef.current.y
    const el = elRef.current
    if (!el) return
    const parent = el.parentElement
    const maxX = parent ? parent.clientWidth - el.offsetWidth : 0
    const maxY = parent ? parent.clientHeight - el.offsetHeight : 0
    let nx = startRef.current.left + dx
    let ny = startRef.current.top + dy
    nx = Math.max(0, Math.min(nx, maxX))
    ny = Math.max(0, Math.min(ny, maxY))
    onUpdate(item.id, { x: nx, y: ny })
  }, [dragging, item.id, onUpdate])

  const onTitleMouseUp = useCallback(() => {
    setDragging(false)
    document.removeEventListener('mousemove', onTitleMouseMove)
    document.removeEventListener('mouseup', onTitleMouseUp)
  }, [onTitleMouseMove, onTitleMouseUp])

  /* 调整大小：记录起始鼠标坐标与 item 起始 w/h */
  const resizeStartRef = useRef({ x: 0, y: 0, w: 0, h: 0 })

  const onResizeMouseDown = useCallback((e) => {
    e.preventDefault()
    e.stopPropagation()
    onSelect(item.id)
    setResizing(true)
    resizeStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      w: item.w,
      h: item.h,
    }
    document.addEventListener('mousemove', onResizeMouseMove)
    document.addEventListener('mouseup', onResizeMouseUp)
  }, [item.id, item.w, item.h, onSelect, onUpdate])

  const onResizeMouseMove = useCallback((e) => {
    if (!resizing) return
    const dx = e.clientX - resizeStartRef.current.x
    const dy = e.clientY - resizeStartRef.current.y
    let nw = Math.max(MIN_W, resizeStartRef.current.w + dx)
    let nh = Math.max(MIN_H, resizeStartRef.current.h + dy)
    // 限制不超出画布
    const el = elRef.current
    const parent = el ? el.parentElement : null
    const maxW = parent ? parent.clientWidth - el.offsetLeft : nw
    const maxH = parent ? parent.clientHeight - el.offsetTop : nh
    nw = Math.min(nw, maxW)
    nh = Math.min(nh, maxH)
    onUpdate(item.id, { w: nw, h: nh })
  }, [resizing, item.id, onUpdate])

  const onResizeMouseUp = useCallback(() => {
    setResizing(false)
    document.removeEventListener('mousemove', onResizeMouseMove)
    document.removeEventListener('mouseup', onResizeMouseUp)
  }, [onResizeMouseMove, onResizeMouseUp])

  const content = (
    <div className="dve-item__content" ref={contentRef}>
      {item.screenId === '01' ? (
        <Screen01 />
      ) : (
        <iframe
          ref={iframeRef}
          className="dve-item__iframe"
          src={`/data-viz-gallery/${item.screenId}/index.html`}
          title={`大屏 ${item.screenId}`}
          allowFullScreen
        />
      )}
    </div>
  )

  return (
    <div
      ref={elRef}
      className={`dve-item${selected ? ' dve-item--selected' : ''}${
        hover || dragging || resizing ? ' dve-item--active' : ''
      }`}
      style={{
        left: item.x,
        top: item.y,
        width: item.w,
        height: item.h,
        zIndex: selected ? 10 : item.zIndex || 1,
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={(e) => {
        e.stopPropagation()
        onSelect(item.id)
      }}
    >
      {/* 标题栏：拖拽位置 */}
      <div className="dve-item__header" onMouseDown={onTitleMouseDown}>
        <span className="dve-item__title">{item.title || `大屏 ${item.screenId}`}</span>
        <div className="dve-item__header-actions">
          <Tooltip title="删除">
            <Button
              size="small"
              type="text"
              icon={<CloseOutlined />}
              onClick={(e) => {
                e.stopPropagation()
                onRemove(item.id)
              }}
            />
          </Tooltip>
          <Tooltip title="编辑配置">
            <Button size="small" type="text" icon={<EditOutlined />} onClick={(e) => e.stopPropagation()} />
          </Tooltip>
        </div>
      </div>

      {/* 内容区 */}
      <div className="dve-item__body">{content}</div>

      {/* 调整大小手柄：仅选中或激活时显示 */}
      {(selected || hover) && (
        <div
          className="dve-item__resize-handle dve-item__resize-handle--se"
          onMouseDown={onResizeMouseDown}
        />
      )}
    </div>
  )
}
