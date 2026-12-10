/**
 * PageNav · 通用页面内导航条（顶部主切换器）
 * ===============================================================
 * 用途：替代遗留的裸 Segmented，统一「切换整页主要内容」的顶层导航
 *   （如多文档切换、分组过滤），走全站玻璃 / 强调色设计系统。
 * 关键约定：
 *   - 必须在 <Page accent="..."> 内使用才能吃到 --pg-accent；否则回落 --c-primary。
 *   - 外部 className 必须透传到根 <nav>（自定义组件透传根节点铁律）。
 *   - 选中项用页面强调色实色填充；sticky 在长文档页可吸顶（prop 控制）。
 *   - 横向滑动契约（min-width:0 / overflow-x / 滚轮转 scrollLeft / 选中滚进视野）
 *     是存量 58 个页面的命脉，展开面板只是额外入口，一律不得改动那部分逻辑。
 * 改坏影响：所有引用本组件的页面顶部导航条样式 / 切换交互失效。
 * 依赖/插件：无（纯 React，状态由调用方持有；展开图标内联 SVG）。
 */
import { memo, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import './PageNav.scss'

/**
 * 通用页面内导航条。
 * @param {object} props
 * @param {string} [props.label] 左侧小标签（窄屏自动隐藏）
 * @param {{ value: string|number, label: React.ReactNode }[]} props.options 切换项
 * @param {string|number} props.value 当前选中值
 * @param {(value: string|number) => void} props.onChange 切换回调
 * @param {boolean} [props.sticky=false] 是否吸顶（长文档页建议开启）
 * @param {boolean} [props.wheelScroll=false] 是否让鼠标滚轮横向滚动
 *   （macOS 上纵向滚轮默认**不会**驱动 overflow-x 容器，
 *    横向条在触控板之外的设备上会「滑不动」；开启后把 deltaY 转到 scrollLeft，
 *    滑到两端时把滚动交还给页面纵向滚动，不困住鼠标）
 * @param {boolean} [props.expandable=true] 是否显示「展开全部」入口
 *   （点击后在面板里网格列出所有选项，选完自动收起；滑动功能完全保留）
 * @param {string} [props.className] 透传到根节点
 * @returns {JSX.Element}
 */
function PageNav({
  label,
  options = [],
  value,
  onChange,
  sticky = false,
  wheelScroll = false,
  expandable = true,
  className = '',
  ...rest
}) {
  const trackRef = useRef(null)
  const rootRef = useRef(null)
  const panelRef = useRef(null)
  const [expanded, setExpanded] = useState(false)
  const rootCls = `pg-navbar${sticky ? ' is-sticky' : ''}${expanded ? ' is-expanded' : ''}${className ? ` ${className}` : ''}`.trim()

  useEffect(() => {
    const el = trackRef.current
    if (!el || !wheelScroll) return undefined
    const onWheel = (e) => {
      /* 已经是横向手势（触控板横滑 / shift+滚轮）就交给浏览器自己处理 */
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return
      const max = el.scrollWidth - el.clientWidth
      if (max <= 0) return
      const next = el.scrollLeft + e.deltaY
      /* 到达两端就不拦，把纵向滚动交还给页面（鼠标不能被困住） */
      if (next <= 0 || next >= max) return
      e.preventDefault()
      el.scrollLeft = next
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [wheelScroll])

  /* 选中项变化时滚进视野：存量项目有 95 个业务域，
     ?domain= 直达或键盘切换后若选中项停在轨道外，用户会以为页面没响应。
     只改轨道 scrollLeft，不调 scrollIntoView（那会连带滚动整页纵向位置）。 */
  useEffect(() => {
    const el = trackRef.current
    if (!el) return
    const key = String(value)
    const active = Array.from(el.children).find((node) => node.dataset.pgValue === key)
    if (!active) return
    const trackRect = el.getBoundingClientRect()
    const activeRect = active.getBoundingClientRect()
    const left = activeRect.left - trackRect.left + el.scrollLeft
    const right = left + activeRect.width
    const viewLeft = el.scrollLeft
    const viewRight = viewLeft + el.clientWidth
    if (left < viewLeft) el.scrollLeft = Math.max(0, left - 12)
    else if (right > viewRight) el.scrollLeft = right - el.clientWidth + 12
  }, [value])

  /* 面板 portal 到 body 后必须同步坐标与强调色。
     根因：PageNav 常被 <Reveal> / .page-transition 包裹，它们的 transform / opacity /
     will-change 会创建层叠上下文；absolute 面板的 z-index 只在那个上下文里有效，
     后面按 DOM 顺序绘制的正文照样盖住面板。挂到 body 用 fixed 定位才能彻底脱离。
     坐标由 nav 实例实时计算，滚动容器用 capture 捕获（scroll 事件本身不冒泡）。 */
  useEffect(() => {
    if (!expanded) return undefined
    const sync = () => {
      const root = rootRef.current
      const panel = panelRef.current
      if (!root || !panel) return
      const rect = root.getBoundingClientRect()
      panel.style.top = `${Math.round(rect.bottom + 8)}px`
      panel.style.left = `${Math.round(rect.left)}px`
      panel.style.width = `${Math.round(rect.width)}px`
      /* --pg-accent 由页面注入，portal 后就地复制计算值，选中态颜色不丢 */
      const accent = getComputedStyle(root).getPropertyValue('--pg-accent').trim()
      if (accent) panel.style.setProperty('--pg-accent', accent)
      panel.style.visibility = 'visible'
    }
    sync()
    window.addEventListener('resize', sync)
    document.addEventListener('scroll', sync, true)
    return () => {
      window.removeEventListener('resize', sync)
      document.removeEventListener('scroll', sync, true)
    }
  }, [expanded])

  /* 展开面板：点击外部或 Esc 收起。仅在展开态挂监听，避免常驻全局事件 */
  useEffect(() => {
    if (!expanded) return undefined
    const onPointerDown = (event) => {
      /* 面板已 portal 到 body，点击它不算「外部」 */
      if (!rootRef.current?.contains(event.target) && !panelRef.current?.contains(event.target)) {
        setExpanded(false)
      }
    }
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setExpanded(false)
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [expanded])

  const selectFromPanel = (next) => {
    onChange?.(next)
    setExpanded(false)
  }

  return (
    <>
      <nav className={rootCls} role="tablist" aria-label={label || 'navigation'} ref={rootRef} {...rest}>
        {label && <span className="pg-navbar__label">{label}</span>}
        <div className="pg-navbar__track" ref={trackRef}>
          {options.map((o) => (
            <button
              key={o.value}
              type="button"
              role="tab"
              data-pg-value={o.value}
              aria-selected={value === o.value}
              className={`pg-navbar__item${value === o.value ? ' is-active' : ''}`}
              onClick={() => onChange?.(o.value)}
            >
              {o.label}
            </button>
          ))}
        </div>

        {expandable && options.length > 0 && (
          <button
            type="button"
            className={`pg-navbar__expand${expanded ? ' is-open' : ''}`}
            aria-label="展开全部导航项"
            aria-expanded={expanded}
            onClick={() => setExpanded((open) => !open)}
          >
            <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false">
              <path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        )}
      </nav>

      {/* 面板 portal 到 body，避开祖先层叠上下文与 overflow 裁切；SSR 下不渲染 */}
      {expanded && typeof document !== 'undefined' && createPortal(
        <div className="pg-navbar__panel" role="group" aria-label="全部导航项" ref={panelRef}>
          {options.map((o) => (
            <button
              key={o.value}
              type="button"
              role="tab"
              aria-selected={value === o.value}
              className={`pg-navbar__panel-item${value === o.value ? ' is-active' : ''}`}
              onClick={() => selectFromPanel(o.value)}
            >
              {o.label}
            </button>
          ))}
        </div>,
        document.body,
      )}
    </>
  )
}

export default memo(PageNav)
