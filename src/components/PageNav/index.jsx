/**
 * PageNav · 通用页面内导航条（顶部主切换器）
 * ===============================================================
 * 用途：替代遗留的裸 Segmented，统一「切换整页主要内容」的顶层导航
 *   （如多文档切换、分组过滤），走全站玻璃 / 强调色设计系统。
 * 关键约定：
 *   - 必须在 <Page accent="..."> 内使用才能吃到 --pg-accent；否则回落 --c-primary。
 *   - 外部 className 必须透传到根 <nav>（自定义组件透传根节点铁律）。
 *   - 选中项用页面强调色实色填充；sticky 在长文档页可吸顶（prop 控制）。
 * 改坏影响：所有引用本组件的页面顶部导航条样式 / 切换交互失效。
 * 依赖/插件：无（纯 presentational，状态由调用方持有）。
 */
import { memo, useEffect, useRef } from 'react'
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
  className = '',
  ...rest
}) {
  const rootCls = `pg-navbar${sticky ? ' is-sticky' : ''}${className ? ` ${className}` : ''}`.trim()
  const trackRef = useRef(null)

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

  return (
    <nav className={rootCls} role="tablist" aria-label={label || 'navigation'} {...rest}>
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
    </nav>
  )
}

export default memo(PageNav)
