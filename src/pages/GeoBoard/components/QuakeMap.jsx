/**
 * QuakeMap · 近 7 天全球地震分布 SVG 地图
 * ===============================================================
 * 数据来源：父级传入的 USGS 地震列表（经 vite-astro/geo/ocean-proxy.mjs 代理绕 CORS）。
 * 地图投影/陆地位图复用 @components/AstroBoard/mapProjection.js，两看板共享同一套投影。
 * 颜色语义只留一处：震源深度分档色由 @lib/earth/glossary.js 的 depthClass 计算。
 * 时钟隔离：Clock.jsx 自包含，AstroBoard 的 now 不要动。
 */

import { useMemo } from 'react'
import { project, landPath, MAP_W, MAP_H } from '@components/AstroBoard/mapProjection.js'
import { depthClass, fmtBJT } from './ui.jsx'
import { useI18n } from '@i18n/index.js'

/**
 * 世界地图底图上叠画震中圆点，半径随震级、颜色随深度分档。
 * @param {object} props
 * @param {Array<{id: string|number, lat: number, lon: number, mag: number, depth: number, place: string, time: number}>} props.quakes - 地震列表
 * @returns {JSX.Element} 含经纬网、震中点与深度图例的 SVG 地图
 */
export function QuakeMap({ quakes }) {
  const { t } = useI18n()
  const land = useMemo(() => landPath(), [])
  return (
    <div className="geo-quakemap">
      <svg viewBox={`0 0 ${MAP_W} ${MAP_H}`} role="img" aria-label={t('geo.quakeMap.aria')}>
        {/* 海洋底色 */}
        <rect x="0" y="0" width={MAP_W} height={MAP_H} className="geo-quakemap__sea" />
        {/* 陆地 */}
        <path d={land} className="geo-quakemap__land" />
        {/* 经纬网：每 30° 一条 */}
        <g className="geo-quakemap__grid">
          {[-150, -120, -90, -60, -30, 0, 30, 60, 90, 120, 150].map((lon) => {
            const p = project(0, lon)
            return <line key={`v${lon}`} x1={p.x} y1="0" x2={p.x} y2={MAP_H} />
          })}
          {[-60, -30, 0, 30, 60].map((lat) => {
            const p = project(lat, 0)
            return <line key={`h${lat}`} x1="0" y1={p.y} x2={MAP_W} y2={p.y} />
          })}
        </g>
        {/* 震中：先画小震再画大震，保证大震点在上层可见 */}
        {[...quakes]
          .sort((a, b) => (a.mag || 0) - (b.mag || 0))
          .map((q) => {
            const p = project(q.lat, q.lon)
            const dc = depthClass(q.depth)
            return (
              <circle
                key={q.id}
                cx={p.x}
                cy={p.y}
                r={3 + (q.mag || 2.5) * 1.8}
                className="geo-quakemap__dot"
                style={{ '--dot-color': dc.color }}
              >
                <title>
                  {`M${q.mag?.toFixed(1) ?? '?'} · ${q.place}\n${t('geo.quakeMap.depth', { depth: q.depth?.toFixed(0) ?? '?', label: dc.label })}\n${fmtBJT(q.time)}${t('geo.quakeMap.bjt')}`}
                </title>
              </circle>
            )
          })}
      </svg>
      {/* 深度图例 */}
      <div className="geo-quakemap__legend">
        {[
          { c: '#ef4444', key: 'geo.quakeMap.legendShallow' },
          { c: '#f59e0b', key: 'geo.quakeMap.legendMid' },
          { c: '#3b82f6', key: 'geo.quakeMap.legendDeep' },
        ].map((it) => (
          <span key={it.key}>
            <i style={{ background: it.c }} />
            {t(it.key)}
          </span>
        ))}
        <span className="geo-quakemap__legend-note">{t('geo.quakeMap.legendNote')}</span>
      </div>
    </div>
  )
}

export default QuakeMap
