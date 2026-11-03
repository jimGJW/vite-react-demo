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
import { memo } from 'react'
import './PageNav.scss'

/**
 * 通用页面内导航条。
 * @param {object} props
 * @param {string} [props.label] 左侧小标签（窄屏自动隐藏）
 * @param {{ value: string|number, label: React.ReactNode }[]} props.options 切换项
 * @param {string|number} props.value 当前选中值
 * @param {(value: string|number) => void} props.onChange 切换回调
 * @param {boolean} [props.sticky=false] 是否吸顶（长文档页建议开启）
 * @param {string} [props.className] 透传到根节点
 * @returns {JSX.Element}
 */
function PageNav({ label, options = [], value, onChange, sticky = false, className = '', ...rest }) {
  const rootCls = `pg-navbar${sticky ? ' is-sticky' : ''}${className ? ` ${className}` : ''}`.trim()

  return (
    <nav className={rootCls} role="tablist" aria-label={label || 'navigation'} {...rest}>
      {label && <span className="pg-navbar__label">{label}</span>}
      <div className="pg-navbar__track">
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            role="tab"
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
