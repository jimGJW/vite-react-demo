/**
 * CapabilityToolbox.jsx · 助手头部的「工具箱」入口（opt-in，只在 /chatbot 渲染）
 * ===============================================================
 * 把 mobile-old 的全部功能按版本收进一个工具箱：
 *   - 顶部版本筛选条：全部 / v1 / v2 / AI 体系 / 对话增强，带项数徽标；
 *   - 搜索框：在当前版本分组内按标题/说明/来源/落点实时过滤；
 *   - 每条功能项标版本徽标 + 更新时间 + 分类标签，点一下把预设问题送进对话；
 *   - 非演示项 → 助手回一张带来源/落点/引用/用量的说明卡；
 *     演示项 → 走原有增强链路（工具调用/表单/视频等）。
 *
 * 面板 portal 到 document.body + fixed 定位：`.cb-root` 有 overflow:hidden，
 * 面板留在原 DOM 树会被裁切；坐标与滚动跟随在挂载期绑定，点面板不算点外部。
 *
 * 数据来源：@lib/mobileOld/toolbox.js 唯一真源；文案中文直给不新增 i18n 键。
 * 关闭态不渲染面板节点；DOM 极轻，不参与流式重渲染。
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Button, Input, Tooltip } from 'antd'
import { AppstoreOutlined, CloseOutlined, RightOutlined, SearchOutlined } from '@ant-design/icons'
import {
  TOOLBOX_BADGES,
  TOOLBOX_COUNTS,
  TOOLBOX_GROUPS,
  filterToolboxItems,
} from '@lib/mobileOld/toolbox.js'
import './CapabilityToolbox.scss'

const PANEL_WIDTH = 380
const PANEL_MAX_HEIGHT = 520
const EDGE_GAP = 12

/**
 * 计算面板 fixed 坐标：贴按钮右缘，超出视口则回收到边缘；下方空间不足则翻到上方。
 * @param {DOMRect} rect 触发按钮的位置
 * @returns {{top:number,left:number,maxHeight:number}}
 */
function placePanel(rect) {
  const vw = typeof window === 'undefined' ? 1280 : window.innerWidth
  const vh = typeof window === 'undefined' ? 800 : window.innerHeight
  const left = Math.max(EDGE_GAP, Math.min(rect.right - PANEL_WIDTH, vw - PANEL_WIDTH - EDGE_GAP))
  const below = vh - rect.bottom - EDGE_GAP
  const above = rect.top - EDGE_GAP
  const maxHeight = Math.max(220, Math.min(PANEL_MAX_HEIGHT, Math.max(below, above)))
  const flip = below < 260 && above > below
  const top = flip ? Math.max(EDGE_GAP, rect.top - maxHeight - EDGE_GAP) : rect.bottom + EDGE_GAP
  return { top, left, maxHeight }
}

/**
 * @param {object} props
 * @param {(prompt: string) => void} props.onPick 选中功能后回调，传入预设问题
 * @returns {JSX.Element} 工具箱入口
 */
export default function CapabilityToolbox({ onPick }) {
  const [open, setOpen] = useState(false)
  const [groupId, setGroupId] = useState('all')
  const [query, setQuery] = useState('')
  const [pos, setPos] = useState({ top: 0, left: 0, maxHeight: PANEL_MAX_HEIGHT })
  const triggerRef = useRef(null)
  const panelRef = useRef(null)

  const items = useMemo(() => filterToolboxItems(groupId, query), [groupId, query])

  const reposition = useCallback(() => {
    const node = triggerRef.current
    if (node) setPos(placePanel(node.getBoundingClientRect()))
  }, [])

  useEffect(() => {
    if (!open) return undefined
    reposition()
    const onPointerDown = (event) => {
      const target = event.target
      if (triggerRef.current?.contains(target) || panelRef.current?.contains(target)) return
      setOpen(false)
    }
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    // scroll 不冒泡：document capture 才能跟随滚动容器里的按钮
    document.addEventListener('pointerdown', onPointerDown, true)
    document.addEventListener('keydown', onKeyDown)
    window.addEventListener('scroll', reposition, true)
    window.addEventListener('resize', reposition)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown, true)
      document.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('scroll', reposition, true)
      window.removeEventListener('resize', reposition)
    }
  }, [open, reposition])

  const pick = (prompt) => {
    onPick?.(prompt)
    setOpen(false)
    setQuery('')
  }

  const panel = open ? (
    <div
      ref={panelRef}
      className="cb-toolbox__panel"
      role="dialog"
      aria-label="能力工具箱"
      style={{ top: pos.top, left: pos.left, maxHeight: pos.maxHeight }}
    >
      <div className="cb-toolbox__head">
        <span className="cb-toolbox__head-title">
          <AppstoreOutlined /> 能力工具箱
          <span className="cb-toolbox__head-total">{TOOLBOX_COUNTS.all} 项</span>
        </span>
        <Button type="text" size="small" aria-label="关闭工具箱" icon={<CloseOutlined />} onClick={() => setOpen(false)} />
      </div>

      <div className="cb-toolbox__groups" role="tablist" aria-label="按版本筛选">
        {TOOLBOX_GROUPS.map((group) => (
          <button
            type="button"
            role="tab"
            aria-selected={groupId === group.id}
            key={group.id}
            title={group.hint}
            className={`cb-toolbox__group cb-toolbox__group--${group.color} ${groupId === group.id ? 'is-active' : ''}`}
            onClick={() => setGroupId(group.id)}
          >
            {group.label}
            <span className="cb-toolbox__group-count">{TOOLBOX_COUNTS[group.id]}</span>
          </button>
        ))}
      </div>

      <div className="cb-toolbox__search">
        <Input
          allowClear
          size="small"
          prefix={<SearchOutlined />}
          placeholder={`在${TOOLBOX_GROUPS.find((g) => g.id === groupId)?.label || '全部'}中搜索功能…`}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>

      <div className="cb-toolbox__list">
        {items.length === 0 ? (
          <div className="cb-toolbox__empty">没有匹配的功能，换个关键词试试</div>
        ) : (
          items.map((item) => {
            const badge = TOOLBOX_BADGES[item.group] || TOOLBOX_BADGES.demo
            return (
              <button
                type="button"
                role="menuitem"
                key={item.id}
                className="cb-toolbox__item"
                onClick={() => pick(item.prompt)}
                title={`${item.source} · ${item.landing}`}
              >
                <span className="cb-toolbox__item-top">
                  <span className="cb-toolbox__item-title">{item.title}</span>
                  <RightOutlined className="cb-toolbox__arrow" />
                </span>
                <span className="cb-toolbox__item-meta">
                  <span className={`cb-toolbox__badge cb-toolbox__badge--${badge.color}`}>{badge.label}</span>
                  <span className={`cb-toolbox__tag cb-toolbox__tag--${item.tagColor}`}>{item.tag}</span>
                </span>
                <span className="cb-toolbox__item-desc">{item.desc}</span>
              </button>
            )
          })
        )}
      </div>

      <div className="cb-toolbox__tip">点选后自动把对应问题发给助手 · 共 {items.length} 项</div>
    </div>
  ) : null

  return (
    <div className="cb-toolbox" ref={triggerRef}>
      <Tooltip title="能力工具箱 · 按版本查看并体验全部功能">
        <Button
          type={open ? 'primary' : 'text'}
          size="small"
          aria-label="能力工具箱"
          aria-expanded={open}
          icon={<AppstoreOutlined />}
          onClick={() => setOpen((o) => !o)}
        >
          工具箱
        </Button>
      </Tooltip>
      {panel ? createPortal(panel, document.body) : null}
    </div>
  )
}
