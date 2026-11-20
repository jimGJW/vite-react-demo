/**
 * Canvas · 大屏编辑画布
 * ===================================================================
 * 职责：
 *   - 固定 1920×1080 画布，带网格背景
 *   - 渲染所有已加入的 CanvasItem（绝对定位）
 *   - 点击画布空白处取消选中
 *   - 接收从组件库拖入的大屏（HTML5 Drag & Drop）
 */
import { useRef, useCallback } from 'react'
import { PlusOutlined } from '@ant-design/icons'

export default function Canvas({ items, selectedId, onSelect, onUpdate, onRemove, onAdd }) {
  const canvasRef = useRef(null)

  /* 点击画布空白取消选中 */
  const onCanvasMouseDown = useCallback(
    (e) => {
      if (e.target === canvasRef.current || e.target.className?.includes('dve-canvas')) {
        onSelect(null)
      }
    },
    [onSelect]
  )

  /* 拖入画布：在鼠标位置新增组件 */
  const onDragOver = useCallback((e) => {
    e.preventDefault()
  }, [])
  const onDrop = useCallback(
    (e) => {
      e.preventDefault()
      const screenId = e.dataTransfer.getData('text/plain')
      if (!screenId) return
      const rect = canvasRef.current?.getBoundingClientRect()
      if (!rect) return
      const x = Math.max(0, e.clientX - rect.left - 150)
      const y = Math.max(0, e.clientY - rect.top - 100)
      onAdd(screenId, x, y)
    },
    [onAdd]
  )

  return (
    <div
      ref={canvasRef}
      className="dve-canvas"
      onMouseDown={onCanvasMouseDown}
      onDragOver={onDragOver}
      onDrop={onDrop}
    >
      {items.map((item) => (
        <div
          key={item.id}
          className="dve-item-wrap"
          style={{ position: 'absolute' }}
        >
          {/* 拖入目标占位：用于从组件库拖入时直接放在此项位置（兼容） */}
          {items.length === 0 && (
            <div className="dve-empty">
              <PlusOutlined style={{ fontSize: 32, color: '#bfbfbf', marginBottom: 8 }} />
              <div style={{ color: '#bfbfbf', fontSize: '0.9rem' }}>画布为空，从左侧组件库选择大屏加入</div>
            </div>
          )}
        </div>
      ))}

      {/* 实际渲染层：items 放在下一层，上面的 wrap 仅做占位和拖入目标 */}
      <div className="dve-items-layer">
        {items.map((item) => (
          <CanvasItem
            key={item.id}
            item={item}
            selected={item.id === selectedId}
            onSelect={onSelect}
            onUpdate={onUpdate}
            onRemove={onRemove}
          />
        ))}
      </div>
    </div>
  )
}
