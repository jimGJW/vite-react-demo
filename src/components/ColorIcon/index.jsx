/**
 * ColorIcon · 本地彩色图标（iconfont 云图标风格：三色渐变 + 多 path 分层 + 主题辉光）
 * ===============================================================
 * 数据源 icons.js 由 scripts/color-icons-gen.mjs 从 antd icons-svg 离线提取，
 * 浏览器与 SSR 都不依赖外网 CDN 或 iconfont 账号资源。
 *
 * 观感升级（12/14，仍守「禁外网 CDN」铁律）：
 *   - 三色渐变：from → 提亮中间色 → to，比双色更饱满立体；
 *   - 多 path 分层：>1 个 path 的图标交替用主/辅渐变，形成双色块（iconfont 云图标口径）；
 *   - 主题辉光：drop-shadow 跟随各图标主题色，而非写死蓝色。
 *   中间色/辉光均由双色板纯函数派生，数据结构与两端字节一致不变。
 *
 * 用法：<ColorIcon name="Robot" size={16} className="xxx" />
 *   - name 取 antd 图标名去掉 Outlined 后缀（如 HomeOutlined → "Home"）
 *   - 未收录的 name 回退到 Appstore，绝不渲染空白
 *   - 渐变 id 用 useId 逐实例派生，SSR / CSR 一致且多实例不冲突
 */
import { useId } from 'react'
import { COLOR_ICONS, ICON_PALETTES } from './icons.js'
import './index.scss'

/* 朝白色提亮，用作三色渐变的高光中间 stop（纯函数，SSR/CSR 一致） */
function lighten(hex, amount = 0.3) {
  const n = parseInt(hex.slice(1), 16)
  const mix = (c) => Math.round(c + (255 - c) * amount)
  return `rgb(${mix((n >> 16) & 255)}, ${mix((n >> 8) & 255)}, ${mix(n & 255)})`
}

/* hex → rgba 字符串，供 drop-shadow 主题辉光用 */
function withAlpha(hex, alpha) {
  const n = parseInt(hex.slice(1), 16)
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`
}

export default function ColorIcon({ name = 'Appstore', size = 16, className = '', style, title }) {
  const rawId = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const gradientId = `ci-grad-${rawId}`
  const gradientAltId = `ci-grad-alt-${rawId}`
  const icon = COLOR_ICONS[name] || COLOR_ICONS.Appstore
  const [from, to] = ICON_PALETTES[name] || ICON_PALETTES.Appstore || ['#1677ff', '#722ed1']
  const multi = icon.paths.length > 1

  return (
    <svg
      className={`color-icon ${className}`.trim()}
      style={{ width: size, height: size, '--ci-glow': withAlpha(from, 0.22), '--ci-glow-hover': withAlpha(from, 0.42), ...style }}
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
          <stop offset="50%" stopColor={lighten(from)} />
          <stop offset="100%" stopColor={to} />
        </linearGradient>
        {multi ? (
          <linearGradient id={gradientAltId} x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={to} />
            <stop offset="50%" stopColor={lighten(to)} />
            <stop offset="100%" stopColor={from} />
          </linearGradient>
        ) : null}
      </defs>
      {icon.paths.map((d, i) => (
        <path key={d} d={d} fill={`url(#${multi && i % 2 ? gradientAltId : gradientId})`} />
      ))}
    </svg>
  )
}
