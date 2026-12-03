/**
 * Screen29 · DataV 装饰组件（纯 SVG / CSS 自实现，零 DataV 依赖）
 * 本文件只导出组件，不导出工具函数或常量。
 */

/* dv-decoration-10 —— 横向渐变细线 + 中心箭头 */
export function Deco10({ reverse = false, className = '' }) {
  return (
    <div className={`s29-deco10 ${reverse ? 's29-deco10--reverse' : ''} ${className}`}>
      <span className="s29-deco10__line" />
      <svg className="s29-deco10__mid" viewBox="0 0 60 12" preserveAspectRatio="none">
        <polygon points="0,6 12,1 12,11" fill="#3f8fe8" opacity="0.85" />
        <polygon points="60,6 48,1 48,11" fill="#3f8fe8" opacity="0.85" />
        <rect x="26" y="4" width="8" height="4" fill="#67c6f5" />
      </svg>
    </div>
  )
}

/* dv-decoration-8 —— 双向箭头（title 左右各一） */
export function Deco8({ reverse = false, className = '' }) {
  return (
    <div className={`s29-deco8 ${reverse ? 's29-deco8--reverse' : ''} ${className}`}>
      <svg viewBox="0 0 200 50" preserveAspectRatio="none">
        <defs>
          <linearGradient id="s29-deco8-grad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#568aea" />
            <stop offset="1" stopColor="#000000" />
          </linearGradient>
        </defs>
        <polygon points="0,0 200,25 0,50" fill="url(#s29-deco8-grad)" opacity="0.9" />
        <polyline points="0,0 200,25 0,50" fill="none" stroke="#568aea" strokeWidth="1" opacity="0.6" />
        <polyline points="0,12 150,25 0,38" fill="none" stroke="#7fb2ff" strokeWidth="1" opacity="0.35" />
      </svg>
    </div>
  )
}

/* dv-decoration-6 —— 双向流动的扫描线（标题下方） */
export function Deco6({ className = '' }) {
  return (
    <div className={`s29-deco6 ${className}`}>
      <span className="s29-deco6__line s29-deco6__line--a" />
      <span className="s29-deco6__line s29-deco6__line--b" />
      <span className="s29-deco6__glow" />
    </div>
  )
}

/* dv-decoration-1 —— 小折线装饰 */
export function Deco1({ className = '' }) {
  return (
    <svg className={`s29-deco1 ${className}`} viewBox="0 0 100 20" preserveAspectRatio="none">
      <polyline points="0,15 32,15 42,4 52,15 100,15" fill="none" stroke="#3fc0fb" strokeWidth="2" />
      <polyline points="0,18 30,18 38,10 46,18 100,18" fill="none" stroke="#3fc0fb" strokeWidth="1" opacity="0.45" />
      <circle cx="42" cy="4" r="2" fill="#67e0e3" />
    </svg>
  )
}

/* dv-decoration-3 —— 小折线 + 圆点装饰 */
export function Deco3({ className = '' }) {
  return (
    <svg className={`s29-deco3 ${className}`} viewBox="0 0 100 20" preserveAspectRatio="none">
      <polyline points="0,14 34,14 44,5 54,14 100,14" fill="none" stroke="#3fc0fb" strokeWidth="2" />
      <rect x="1" y="17" width="48" height="2" fill="#3fc0fb" opacity="0.5" />
      <circle cx="44" cy="5" r="2.5" fill="#67e0e3" />
    </svg>
  )
}

/* dv-decoration-2 —— 竖向流动线 */
export function Deco2({ className = '' }) {
  return (
    <div className={`s29-deco2 ${className}`}>
      <span className="s29-deco2__core" />
      <span className="s29-deco2__flow" />
    </div>
  )
}

/* dv-border-box-12 / 13 —— 四角描边 + 半透明底 */
export function BorderBox12({ children, className = '' }) {
  return (
    <div className={`s29-border s29-border--12 ${className}`}>
      <i className="s29-border__corner s29-border__corner--tl" />
      <i className="s29-border__corner s29-border__corner--tr" />
      <i className="s29-border__corner s29-border__corner--bl" />
      <i className="s29-border__corner s29-border__corner--br" />
      <i className="s29-border__dot s29-border__dot--tl" />
      <i className="s29-border__dot s29-border__dot--br" />
      <div className="s29-border__body">{children}</div>
    </div>
  )
}

export function BorderBox13({ children, className = '' }) {
  return (
    <div className={`s29-border s29-border--13 ${className}`}>
      <i className="s29-border__corner s29-border__corner--tl" />
      <i className="s29-border__corner s29-border__corner--tr" />
      <i className="s29-border__corner s29-border__corner--bl" />
      <i className="s29-border__corner s29-border__corner--br" />
      <i className="s29-border__edge s29-border__edge--top" />
      <i className="s29-border__edge s29-border__edge--bottom" />
      <div className="s29-border__body">{children}</div>
    </div>
  )
}
