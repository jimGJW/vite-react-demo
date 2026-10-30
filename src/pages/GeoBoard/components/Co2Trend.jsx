/**
 * Co2Trend · 大气 CO₂ 浓度趋势 SVG 折线图（纯手绘，无图表库）
 * ===============================================================
 * 数据来源：父级传入的月度 ppm 历史（NOAA GML 观测序列），本组件不发请求。
 * 关键约定：history 为空时直接返回 null；纵轴范围由数据 min/max 各外扩 1 得出。
 * 时钟隔离：Clock.jsx 自包含，AstroBoard 的 now 不要动。
 */

import { useI18n } from '@i18n/index.js'

/**
 * 手写 SVG 面积折线图，展示 CO₂ 浓度随月度变化并标注最新值。
 * @param {object} props
 * @param {Array<{ym: string, ppm: number}>} props.history - 月度观测序列（至少 2 条，用于算 x 坐标）
 * @param {{ym: string, ppm: number}} props.latest - 最新一条观测，用于末点标注
 * @param {number} [props.growthPerYear] - 年均增速（ppm/年），缺失时标题显示占位符
 * @returns {JSX.Element|null} 图表；history 为空时返回 null
 */
export function Co2Trend({ history, latest, growthPerYear }) {
  const { t } = useI18n()
  if (!history?.length) return null
  const W = 640
  const H = 210
  const PAD = { l: 44, r: 14, t: 14, b: 26 }
  const vals = history.map((h) => h.ppm)
  const min = Math.floor(Math.min(...vals) - 1)
  const max = Math.ceil(Math.max(...vals) + 1)
  // 索引 i → 画布 x 坐标（按序列长度均分可用宽度）
  const x = (i) => PAD.l + (i / (history.length - 1)) * (W - PAD.l - PAD.r)
  // 浓度值 v → 画布 y 坐标（上下翻转，min 落在底部）
  const y = (v) => PAD.t + (1 - (v - min) / (max - min)) * (H - PAD.t - PAD.b)
  const path = history.map((h, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(h.ppm).toFixed(1)}`).join(' ')
  const areaPath = `${path} L${x(history.length - 1).toFixed(1)},${H - PAD.b} L${PAD.l},${H - PAD.b} Z`
  const ticks = [min, (min + max) / 2, max].map((v) => Math.round(v))
  return (
    <div className="geo-chart">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={t('geo.co2.aria')}>
        {/* 横向网格与 y 轴刻度 */}
        {ticks.map((t) => (
          <g key={t}>
            <line x1={PAD.l} y1={y(t)} x2={W - PAD.r} y2={y(t)} className="geo-chart__grid" />
            <text x={PAD.l - 6} y={y(t) + 3.5} textAnchor="end" className="geo-chart__tick">{t}</text>
          </g>
        ))}
        {/* 面积 + 折线 */}
        <path d={areaPath} className="geo-chart__area" />
        <path d={path} className="geo-chart__line" />
        {/* 最新值标注 */}
        <circle cx={x(history.length - 1)} cy={y(latest.ppm)} r="4" className="geo-chart__dot" />
        <text
          x={x(history.length - 1) - 8}
          y={y(latest.ppm) - 8}
          textAnchor="end"
          className="geo-chart__mark"
        >
          {latest.ppm.toFixed(2)} ppm
        </text>
        {/* x 轴起止标签 */}
        <text x={PAD.l} y={H - 8} className="geo-chart__tick">{history[0].ym}</text>
        <text x={W - PAD.r} y={H - 8} textAnchor="end" className="geo-chart__tick">{latest.ym}</text>
      </svg>
      <div className="geo-chart__caption">
        {t('geo.co2.caption', { growth: growthPerYear ?? '—' })}
      </div>
    </div>
  )
}

export default Co2Trend
