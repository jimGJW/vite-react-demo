/* =====================================================================
   阵法穿梭导航（FormationNav）
   ---------------------------------------------------------------------
   在每个阵法页（/zhen-*）顶部提供「阵法穿梭」条：列出全部十一阵，
   当前阵高亮，其余可点击直达；并提供「上一阵 / 下一阵」循环穿梭，
   实现阵法之间的自由穿越与来回点击。整栏深空玻璃风，与阵盘主题一致。
   ===================================================================== */
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ZHEN_LIST, zhenByPath } from './zhenList.js'
import FormationProfile from './FormationProfile.jsx'
import './FormationNav.scss'

/**
 * 阵法穿梭条：全量阵法入口 + 上一阵 / 下一阵循环穿梭。
 * @returns {JSX.Element} 阵法穿梭导航节点
 */
export default function FormationNav() {
  const { pathname } = useLocation()
  const navigate = useNavigate()

  const idx = ZHEN_LIST.findIndex((z) => z.to === pathname)
  const prev = idx > 0 ? ZHEN_LIST[idx - 1] : ZHEN_LIST[ZHEN_LIST.length - 1]
  const next = idx < ZHEN_LIST.length - 1 ? ZHEN_LIST[idx + 1] : ZHEN_LIST[0]
  const current = zhenByPath(pathname)

  return (
    <>
      <nav className="zhen-nav" aria-label="阵法穿梭">
        <span className="zhen-nav__label">阵法穿梭</span>

      <div className="zhen-nav__track" role="list">
        {ZHEN_LIST.map((z) => {
          const active = z.to === pathname
          const cls = `zhen-nav__chip${active ? ' is-active' : ''}`
          const sym = (
            <span className="zhen-nav__sym" aria-hidden>{z.symbol}</span>
          )
          return active ? (
            <span
              key={z.to}
              className={cls}
              style={{ '--c': z.accent }}
              aria-current="page"
              role="listitem"
            >
              {sym}
              {z.title}
            </span>
          ) : (
            <Link
              key={z.to}
              to={z.to}
              className={cls}
              style={{ '--c': z.accent }}
              role="listitem"
            >
              {sym}
              {z.title}
            </Link>
          )
        })}
      </div>

      <div className="zhen-nav__switch">
        <button type="button" onClick={() => navigate(prev.to)} title={`上一阵 · ${prev.title}`}>
          <span className="zhen-nav__arrow" aria-hidden>‹</span>
          <span className="zhen-nav__stxt">{prev.title}</span>
        </button>
        <button type="button" onClick={() => navigate(next.to)} title={`下一阵 · ${next.title}`}>
          <span className="zhen-nav__stxt">{next.title}</span>
          <span className="zhen-nav__arrow" aria-hidden>›</span>
        </button>
      </div>
    </nav>

    {current && (
      <FormationProfile
        title={current.title}
        accent={current.accent}
        origin={current.origin}
        usage={current.usage}
        literature={current.literature}
      />
    )}
    </>
  )
}
