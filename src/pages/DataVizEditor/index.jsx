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
import { Layout, Menu, message } from 'antd'
import { GALLERY_SCREENS } from '../DataVizGallery/galleryData.js'
import Toolbar from './components/Toolbar.jsx'
import ComponentLibrary from './components/ComponentLibrary.jsx'
import Canvas from './components/Canvas.jsx'
import PropertyPanel from './components/PropertyPanel.jsx'
import './index.scss'

const { Sider, Content } = Layout

const MIN_W = 260
const MIN_H = 200
const CFG_KEY = 'dve:editor-config'

/* 把 screenId 映射为可读标题 */
function screenTitle(screenId) {
  const it = GALLERY_SCREENS.find((x) => x.id === screenId)
  return it ? it.title : `大屏 ${screenId}`
}

export default function DataVizEditor() {
  /* ---------- 状态 ---------- */
  const [items, setItems] = useState([])
  const [selectedId, setSelectedId] = useState(null)

  /* 页面加载时恢复本地保存的配置 */
  useEffect(() => {
    try {
      const raw = localStorage.getItem(CFG_KEY)
      if (raw) {
        const parsed = JSON.parse(raw)
        if (Array.isArray(parsed.items) && parsed.items.length) {
          setItems(parsed.items)
          setSelectedId(parsed.items[0].id)
        }
      }
    } catch { /* 忽略恢复失败 */ }
  }, [])

  /* ---------- 操作 ---------- */
  const addScreen = useCallback((screenId, x, y) => {
    const id = `screen-${Date.now()}`
    const newItem = {
      id,
      screenId,
      title: screenTitle(screenId),
      x: Math.max(0, x),
      y: Math.max(0, y),
      w: 400,
      h: 300,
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

  const selectedItem = items.find((it) => it.id === selectedId) || null
  const config = { items, updatedAt: Date.now() }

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
            // 默认加入画布中心偏移位置
            const cx = items.length ? items[items.length - 1].x + 20 : 100
            const cy = items.length ? items[items.length - 1].y + 20 : 100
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
            />

            <div className="dve-sidebar">
              <PropertyPanel
                item={selectedItem}
                onUpdate={updateItem}
                onRemove={removeItem}
                onDuplicate={duplicateItem}
              />
            </div>
          </div>
        </Content>
      </Layout>
    </div>
  )
}
