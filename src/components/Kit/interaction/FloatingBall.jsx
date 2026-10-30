import { useEffect, useRef, useState } from 'react'
import { clamp } from '../utils.js'
import { useI18n } from '@i18n'

/**
 * FloatingBall · 可拖拽悬浮球
 * =====================================================================
 * 移植自 旧移动端项目 `components/floatingBox/FloatingBox.js` —— 那份实现
 * 是本批组件里质量最高的一个，尤其「按比例持久化位置」这一点：
 * 记的不是 left/top 像素，而是 left / (屏宽 - 球宽) 的比值，
 * 于是换设备、转屏、窗口缩放后，球的位置仍然合理。
 *
 * 改造点：
 *   1. 原实现 touch 事件绑在 effect 里且依赖数组为 `[]`，
 *      但事件处理器闭包里读的是**首次渲染**的 fullDrag / space / startX，
 *      改 props 后失效（陈旧闭包 bug）。这里改用 pointer 事件 + React 合成
 *      事件，天然拿到最新 props
 *   2. touch* → pointer*，鼠标也能拖，桌面可直接调试
 *   3. `storage.homePos` 这个业务 key 改成 `storageKey` prop
 *   4. 补键盘可达性（可聚焦、回车/空格触发点击）
 *
 * 用法：
 *   <FloatingBall tooltip="回到顶部" onClick={() => scrollToTop()}>
 *     <ArrowUpOutlined />
 *   </FloatingBall>
 */

const BASE_Z_INDEX = 900

/** 从 localStorage 读取持久化位置（比例值，越界收敛到 0~1），失败返回 null */
function readStored(key) {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (typeof parsed?.rx === 'number' && typeof parsed?.ry === 'number') {
      return { rx: clamp(parsed.rx, 0, 1), ry: clamp(parsed.ry, 0, 1) }
    }
  } catch {
    /* 隐私模式 / 脏数据，忽略 */
  }
  return null
}

/** 把比例位置写入 localStorage，隐私模式等异常静默忽略 */
function writeStored(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* ignore */
  }
}

/**
 * 可拖拽悬浮球：按屏幕比例持久化位置，松手吸附左右最近边，支持键盘触发点击。
 * @param {ReactNode} children - 球内图标或内容
 * @param {number} [size=52] - 球尺寸（像素，正方形）
 * @param {number} [edgeGap=12] - 吸附到屏幕边缘时保留的间距
 * @param {string} [storageKey='kit.floating-ball'] - localStorage 持久化 key
 * @param {number} [defaultRight=24] - 无持久化记录时距右侧的初始像素
 * @param {number} [defaultBottom=96] - 无持久化记录时距底部的初始像素
 * @param {boolean} [draggable=true] - 是否允许拖拽
 * @param {number} [clickThreshold=4] - 位移小于该像素视为点击而非拖拽
 * @param {string} [tooltip] - 悬浮提示与无障碍标签
 * @param {Function} [onClick] - 点击（非拖拽）回调
 * @param {Function} [onPositionChange] - 拖拽结束回调，参数为 {left, top} 像素位置
 * @param {string} [className=''] - 追加到根节点的类名
 * @returns {JSX.Element} 悬浮球节点
 */
export default function FloatingBall({
  children,
  size = 52,
  edgeGap = 12,
  storageKey = 'kit.floating-ball',
  defaultRight = 24,
  defaultBottom = 96,
  draggable = true,
  clickThreshold = 4,
  tooltip,
  onClick,
  onPositionChange,
  className = '',
}) {
  const { t } = useI18n()
  // 视口尺寸：SSR 下用兜底值，避免 window 不存在时抛错
  const [viewport, setViewport] = useState(() => ({
    w: typeof window === 'undefined' ? 1280 : window.innerWidth,
    h: typeof window === 'undefined' ? 800 : window.innerHeight,
  }))

  // 初始位置：优先读持久化的比例值，没有则按默认边距算出比例
  const [pos, setPos] = useState(() => {
    const stored = readStored(storageKey)
    if (stored) return stored
    const w = typeof window === 'undefined' ? 1280 : window.innerWidth
    const h = typeof window === 'undefined' ? 800 : window.innerHeight
    const maxLeft = Math.max(1, w - size)
    const maxTop = Math.max(1, h - size)
    return {
      rx: clamp((w - defaultRight - size) / maxLeft, 0, 1),
      ry: clamp((h - defaultBottom - size) / maxTop, 0, 1),
    }
  })

  const [dragging, setDragging] = useState(false)
  const [zIndex, setZIndex] = useState(BASE_Z_INDEX)
  const dragRef = useRef(null)
  // 触摸置顶用的自增层级。放在 ref 里而不是模块级变量，
  // 否则「组件外变量在渲染期被改写」会触发 react-hooks/globals
  const zRef = useRef(BASE_Z_INDEX)

  useEffect(() => {
    // 监听窗口尺寸变化：比例位置需要按新视口重新换算成像素
    const onResize = () => setViewport({ w: window.innerWidth, h: window.innerHeight })
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const maxLeft = Math.max(1, viewport.w - size)
  const maxTop = Math.max(1, viewport.h - size)
  const left = clamp(pos.rx * maxLeft, 0, maxLeft)
  const top = clamp(pos.ry * maxTop, 0, maxTop)

  // 把悬浮球提到最前层（每次交互自增 z-index）
  const bringToFront = () => {
    zRef.current += 1
    setZIndex(zRef.current)
  }

  // 指针按下：记录起点与初始位置，开始拖拽
  const handlePointerDown = (event) => {
    if (!draggable) return
    event.preventDefault()
    bringToFront()
    dragRef.current = {
      startX: event.clientX,
      startY: event.clientY,
      originLeft: left,
      originTop: top,
      moved: false,
    }
    event.currentTarget.setPointerCapture?.(event.pointerId)
    setDragging(true)
  }

  // 指针移动：位移超过阈值才判定为拖拽，并按比例更新位置
  const handlePointerMove = (event) => {
    const drag = dragRef.current
    if (!drag) return
    const dx = event.clientX - drag.startX
    const dy = event.clientY - drag.startY
    if (!drag.moved && Math.hypot(dx, dy) < clickThreshold) return
    drag.moved = true
    const nextLeft = clamp(drag.originLeft + dx, 0, maxLeft)
    const nextTop = clamp(drag.originTop + dy, 0, maxTop)
    setPos({ rx: nextLeft / maxLeft, ry: nextTop / maxTop })
  }

  // 指针抬起：未移动视为点击；否则吸附到左右最近边并持久化
  const handlePointerUp = (event) => {
    const drag = dragRef.current
    if (!drag) return
    dragRef.current = null
    setDragging(false)

    if (!drag.moved) {
      onClick?.(event)
      return
    }

    // 松手吸附到左右最近边
    const centerX = left + size / 2
    const snappedLeft = centerX < viewport.w / 2 ? edgeGap : viewport.w - size - edgeGap
    const finalLeft = clamp(snappedLeft, 0, maxLeft)
    const next = { rx: finalLeft / maxLeft, ry: clamp(top / maxTop, 0, 1) }
    setPos(next)
    writeStored(storageKey, next)
    onPositionChange?.({ left: Math.round(finalLeft), top: Math.round(top) })
  }

  // 键盘可达：回车或空格等同一次点击
  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onClick?.(event)
    }
  }

  return (
    <button
      type="button"
      className={`kit-ball ${dragging ? 'kit-ball--dragging' : ''} ${className}`}
      style={{ left: `${Math.round(left)}px`, top: `${Math.round(top)}px`, width: size, height: size, zIndex }}
      title={tooltip}
      aria-label={tooltip || t('kit.ballAria')}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onKeyDown={handleKeyDown}
    >
      <span className="kit-ball__inner">{children}</span>
    </button>
  )
}
