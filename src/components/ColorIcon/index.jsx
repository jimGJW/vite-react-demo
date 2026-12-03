/**
 * ColorIcon · 本地彩色图标（iconfont 风格双色渐变 + 微发光）
 * ===============================================================
 * 数据源 icons.js 由 scripts/color-icons-gen.mjs 从 antd icons-svg 离线提取，
 * 浏览器与 SSR 都不依赖外网 CDN 或 iconfont 账号资源。
 *
 * 用法：<ColorIcon name="Robot" size={16} className="xxx" />
 *   - name 取 antd 图标名去掉 Outlined 后缀（如 HomeOutlined → "Home"）
 *   - 未收录的 name 回退到 Appstore，绝不渲染空白
 *   - 渐变 id 用 useId 逐实例派生，SSR / CSR 一致且多实例不冲突
 */
import { useId } from 'react'
import { COLOR_ICONS, ICON_PALETTES } from './icons.js'
import './index.scss'

export default function ColorIcon({ name = 'Appstore', size = 16, className = '', style, title }) {
  const rawId = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const gradientId = `ci-grad-${rawId}`
  const icon = COLOR_ICONS[name] || COLOR_ICONS.Appstore
  const [from, to] = ICON_PALETTES[name] || ICON_PALETTES.Appstore || ['#1677ff', '#722ed1']

  return (
    <svg
      className={`color-icon ${className}`.trim()}
      style={{ width: size, height: size, ...style }}
      viewBox={icon.viewBox}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden={title ? undefined : true}
      role={title ? 'img' : undefined}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={from} />
          <stop offset="100%" stopColor={to} />
        </linearGradient>
      </defs>
      <g fill={`url(#${gradientId})`}>
        {icon.paths.map((d) => <path key={d} d={d} />)}
      </g>
    </svg>
  )
}
