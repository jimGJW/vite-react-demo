/**
 * DataVizEditor · 数据可视化大屏编辑器
 * ===================================================================
 * 路由：/data-viz-editor
 * 流程：左侧组件库选大屏（卡片） → 加入画布 → 拖拽位置 / 拖拽右下角调整大小 →
 *       右侧属性面板精细配置 → 顶部「保存配置」→ 「预览渲染」跳转只读页面。
 *
 * 设计约定（与项目一致）：
 *   - 不新增 i18n 键，中文直写
 *   - 01 用 React 组件（Screen01），其余 29 款按原页 iframe 嵌入画布
 *   - 配置保存在 localStorage（dve:editor-config），预览页读取同一份
 */
import { useState, useEffect, useCallback } from 'react'
import { Layout, message } from 'antd'
import { GALLERY_SCREENS } from '../gallery/galleryData.js'
import Toolbar from './components/Toolbar.jsx'
import ComponentLibrary from './components/ComponentLibrary.jsx'
import Canvas from './components/Canvas.jsx'
import PropertyPanel from './components/PropertyPanel.jsx'
import './index.scss'

const { Sider, Content } = Layout

const CFG_KEY = 'dve:editor-config'

/* 把 screenId 映射为可读标题 */
function screenTitle(screenId) {
  const it = GALLERY_SCREENS.find((x) => x.id === screenId)
  return it ? it.title : `大屏 ${screenId}`
}

const DEFAULT_W = 960
const DEFAULT_H = 540

/* 初始状态直接从 localStorage 读取（lazy initializer），不在 effect 里 setState */
function loadInitial() {
  if (typeof localStorage === 'undefined') return { items: [], selectedId: null }
  try {
    const raw = localStorage.getItem(CFG_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed.items) && parsed.items.length) {
        return { items: parsed.items, selectedId: parsed.items[0].id }
      }
    }
  } catch { /* 忽略恢复失败 */ }
  return { items: [], selectedId: null }
}

export default function DataVizEditor() {
  /* ---------- 状态 ---------- */
  const [initial] = useState(loadInitial)
  const [items, setItems] = useState(initial.items)
  const [selectedId, setSelectedId] = useState(initial.selectedId)

  /* ---------- 操作 ---------- */
  const addScreen = useCallback((screenId, x, y) => {
    const id = `screen-${Date.now()}`
    const newItem = {
      id,
      screenId,
      title: screenTitle(screenId),
      x: Math.max(0, Math.min(x, 1920 - DEFAULT_W)),
      y: Math.max(0, Math.min(y, 1080 - DEFAULT_H)),
      w: DEFAULT_W,
      h: DEFAULT_H,
      zIndex: 1,
    }
    setItems((prev) => [...prev, newItem])
    setSelectedId(id)
    message.success(`已加入：${screenTitle(screenId)}`)
  }, [])

  const updateItem = useCallback((id, patch) => {
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, ...patch } : it)))
  }, [])

  const removeItem = useCallback((id) => {
    setItems((prev) => prev.filter((it) => it.id !== id))
    setSelectedId((sel) => (sel === id ? null : sel))
    message.success('已删除')
  }, [])

  const clearItems = useCallback(() => {
    setItems([])
    setSelectedId(null)
    message.success('画布已清空')
  }, [])

  const duplicateItem = useCallback((id) => {
    setItems((prev) => {
      const src = prev.find((it) => it.id === id)
      if (!src) return prev
      const copy = {
        ...src,
        id: `screen-${Date.now()}`,
        x: Math.min(src.x + 20, 1600),
        y: Math.min(src.y + 20, 900),
        zIndex: 1,
      }
      return [...prev, copy]
    })
  }, [])

  const selectItem = useCallback((id) => {
    setSelectedId(id)
  }, [])

  /* 置于顶层：把当前最大 zIndex +1 赋给选中项 */
  const bringFront = useCallback((id) => {
    setItems((prev) => {
      const maxZ = prev.reduce((m, it) => Math.max(m, it.zIndex || 1), 1)
      return prev.map((it) => (it.id === id ? { ...it, zIndex: maxZ + 1 } : it))
    })
  }, [])

  /* 键盘微调：方向键移动选中项（Shift 加速 10px），Delete 删除；输入框内不拦截 */
  useEffect(() => {
    const onKey = (e) => {
      if (!selectedId) return
      const tag = document.activeElement?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || document.activeElement?.isContentEditable) return
      const step = e.shiftKey ? 10 : 1
      let patch = null
      if (e.key === 'ArrowLeft') patch = { x: Math.max(0, (items.find((i) => i.id === selectedId)?.x || 0) - step) }
      else if (e.key === 'ArrowRight') patch = { x: Math.min(1920 - (items.find((i) => i.id === selectedId)?.w || 0), (items.find((i) => i.id === selectedId)?.x || 0) + step) }
      else if (e.key === 'ArrowUp') patch = { y: Math.max(0, (items.find((i) => i.id === selectedId)?.y || 0) - step) }
      else if (e.key === 'ArrowDown') patch = { y: Math.min(1080 - (items.find((i) => i.id === selectedId)?.h || 0), (items.find((i) => i.id === selectedId)?.y || 0) + step) }
      else if (e.key === 'Delete' || e.key === 'Backspace') {
        e.preventDefault()
        removeItem(selectedId)
        return
      }
      if (patch) {
        e.preventDefault()
        updateItem(selectedId, patch)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [selectedId, items, updateItem, removeItem])

  const selectedItem = items.find((it) => it.id === selectedId) || null
  // 不在渲染期调 Date.now()（违反 react-hooks 规则）：时间戳由保存动作生成
  const config = { items }

  return (
    <div className="dve-page">
      <Toolbar
        itemCount={items.length}
        selectedId={selectedId}
        config={config}
        onRemoveSelected={() => {
          if (selectedId) removeItem(selectedId)
        }}
        onClear={clearItems}
      />

      <Layout className="dve-layout">
        <Sider width={320} className="dve-sider">
          <ComponentLibrary onAddScreen={(screenId) => {
            // 默认错开叠放，并限制在画布内（addScreen 内部还会再 clamp 一次）
            const cx = items.length ? items[items.length - 1].x + 32 : 200
            const cy = items.length ? items[items.length - 1].y + 32 : 140
            addScreen(screenId, cx, cy)
          }} />
        </Sider>

        <Content className="dve-content">
          <div className="dve-body">
            <Canvas
              items={items}
              selectedId={selectedId}
              onSelect={selectItem}
              onUpdate={updateItem}
              onRemove={removeItem}
              onAdd={addScreen}
              onBringFront={bringFront}
            />

            <div className="dve-sidebar">
              <PropertyPanel
                item={selectedItem}
                onUpdate={updateItem}
                onRemove={removeItem}
                onDuplicate={duplicateItem}
                onBringFront={bringFront}
              />
            </div>
          </div>
        </Content>
      </Layout>
    </div>
  )
}
