/**
 * OniChart · ONI（Oceanic Niño Index）厄尔尼诺指数柱状图（纯手绘 SVG）
 * ===============================================================
 * 数据来源：父级传入的 NOAA 季度 ONI 序列（经 vite-astro/geo/ocean-proxy.mjs 代理）。
 * 关键约定：y 值域固定 -2.5 ~ +2.5；柱色分档（≥2 深红 … ≤-2 深蓝）为本文件内
 * colorAt 独有——ONI 语义不在 glossary 词典里，勿与地震/海况词典混用。
 * 时钟隔离：Clock.jsx 自包含，AstroBoard 的 now 不要动。
 */

import { useI18n } from '@i18n/index.js'

/**
 * 按季度绘制 ONI 距平柱（零轴上红下蓝），底部标注最新状态（如「强厄尔尼诺」）。
 * @param {object} props
 * @param {Array<{year: number, season: string, anom: number, sst: number}>} props.history - 季度 ONI 序列
 * @param {{year: number, season: string, anom: number}} props.latest - 最新季度，用于末点标注
 * @param {string} props.state - 最新一季的中文状态名（父级据阈值算好）
 * @returns {JSX.Element|null} 柱状图；history 为空时返回 null
 */
export function OniChart({ history, latest, state }) {
  const { t } = useI18n()
  if (!history?.length) return null
  const W = 640
  const H = 220
  const PAD = { l: 44, r: 14, t: 14, b: 26 }
  // 把 ONI 数值映射到 SVG 的 y 坐标（值域 -2.5 ~ +2.5）
  const y = (v) => PAD.t + (1 - (v + 2.5) / 5) * (H - PAD.t - PAD.b) // 值域 -2.5 ~ +2.5
  const zero = y(0)
  const bw = (W - PAD.l - PAD.r) / history.length
  // 按 ONI 距平分档取柱色：正距平红色系、负距平蓝色系，弱档为灰色
  const colorAt = (v) => {
    if (v >= 2) return '#dc2626'
    if (v >= 1.5) return '#ef4444'
    if (v >= 0.5) return '#f87171'
    if (v <= -2) return '#1d4ed8'
    if (v <= -1.5) return '#2563eb'
    if (v <= -0.5) return '#60a5fa'
    return '#94a3b8'
  }
  return (
    <div className="o-chart">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={t('ocean.chart.oniAria')}>
        {[2, 1, 0, -1, -2].map((tick) => (
          <g key={tick}>
            <line x1={PAD.l} y1={y(tick)} x2={W - PAD.r} y2={y(tick)}
              className={tick === 0 ? 'o-chart__zero' : 'o-chart__grid'} />
            <text x={PAD.l - 6} y={y(tick) + 3.5} textAnchor="end" className="o-chart__tick">
              {tick > 0 ? `+${tick}` : tick}
            </text>
          </g>
        ))}
        {history.map((h, i) => {
          const top = h.anom >= 0 ? y(h.anom) : zero
          const height = Math.abs(y(h.anom) - zero)
          return (
            <rect
              key={`${h.year}-${h.season}`}
              x={PAD.l + i * bw + 0.8}
              y={top}
              width={Math.max(2, bw - 1.6)}
              height={Math.max(1, height)}
              fill={colorAt(h.anom)}
              rx="1.5"
            >
              <title>{t('ocean.chart.oniBarTitle', {
                year: h.year,
                season: h.season,
                anom: `${h.anom >= 0 ? '+' : ''}${h.anom.toFixed(2)}`,
                sst: h.sst.toFixed(2),
              })}</title>
            </rect>
          )
        })}
        <text x={PAD.l} y={H - 8} className="o-chart__tick">{`${history[0].year} ${history[0].season}`}</text>
        <text x={W - PAD.r} y={H - 8} textAnchor="end" className="o-chart__tick">
          {`${latest.year} ${latest.season}`}
        </text>
      </svg>
      <div className="o-chart__caption">
        {t('ocean.chart.oniCaption', { year: latest.year, season: latest.season })}
        <b style={{ color: colorAt(latest.anom) }}> {latest.anom >= 0 ? '+' : ''}{latest.anom.toFixed(2)}（{state}）</b>
      </div>
    </div>
  )
}

export default OniChart
