/**
 * SeaIceTrend · 海冰面积年度柱状图（北极/南极通用）
 * ===============================================================
 * 数据来源：父级传入的 NSIDC 海冰范围年度序列（经 vite-astro/geo/ocean-proxy.mjs 代理）。
 * 关键约定：柱色按年份从冷蓝插值到暖红（纯 RGB 线性插值，非词典色）；纵轴固定从 0 起。
 * 时钟隔离：Clock.jsx 自包含，AstroBoard 的 now 不要动。
 */

import { useI18n } from '@i18n/index.js'

/**
 * 年度海冰范围柱状图，附 1980s / 2010s 两个十年均值虚线参考线。
 * @param {object} props
 * @param {Array<{year: number, extent: number}>} props.history - 年度海冰范围（百万 km²）序列
 * @param {{year: number, extent: number}} props.latest - 最新一年数据（用于 x 轴止点标签）
 * @param {number} [props.avg1980s] - 1980s 均值参考线（百万 km²）
 * @param {number} [props.avg2010s] - 2010s 均值参考线（百万 km²）
 * @param {number} [props.declinePct] - 相对参考期的变化百分比，<=0 视为缩减
 * @param {string} [props.zh='北极'] - 极区中文名（i18n caption 用）
 * @param {string} [props.monthLabel='9 月'] - 观测月份标签（如南极取 2 月）
 * @returns {JSX.Element|null} 柱状图；history 为空时返回 null
 */
export function SeaIceTrend({ history, latest, avg1980s, avg2010s, declinePct, zh = '北极', monthLabel = '9 月' }) {
  const { t } = useI18n()
  if (!history?.length) return null
  const W = 640
  const H = 210
  const PAD = { l: 44, r: 14, t: 14, b: 26 }
  const min = 0
  const max = Math.ceil(Math.max(...history.map((h) => h.extent)) + 0.5)
  const bw = (W - PAD.l - PAD.r) / history.length
  // 海冰范围 v → 画布 y 坐标（min=0 在底部）
  const y = (v) => PAD.t + (1 - (v - min) / (max - min)) * (H - PAD.t - PAD.b)
  // 颜色按年份插值：早年冷蓝 → 近年暖红，直观呈现缩减
  const frac = (year) => (year - history[0].year) / (history[history.length - 1].year - history[0].year)
  // 按进度 f 在冷蓝↔暖红之间线性插值得到柱色
  const colorAt = (f) => {
    const c1 = [96, 165, 250]
    const c2 = [239, 68, 68]
    const c = c1.map((a, i) => Math.round(a + (c2[i] - a) * f))
    return `rgb(${c.join(',')})`
  }
  const ticks = [2, 4, 6, 8].filter((t) => t <= max)
  return (
    <div className="geo-chart">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={t('geo.seaIce.aria', { zh, month: monthLabel })}>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={PAD.l} y1={y(t)} x2={W - PAD.r} y2={y(t)} className="geo-chart__grid" />
            <text x={PAD.l - 6} y={y(t) + 3.5} textAnchor="end" className="geo-chart__tick">{t}</text>
          </g>
        ))}
        {history.map((h, i) => (
          <rect
            key={h.year}
            x={PAD.l + i * bw + 0.8}
            y={y(h.extent)}
            width={Math.max(2, bw - 1.6)}
            height={H - PAD.b - y(h.extent)}
            fill={colorAt(frac(h.year))}
            rx="1.5"
          >
            <title>{t('geo.seaIce.barTitle', { year: h.year, month: monthLabel, extent: h.extent.toFixed(2) })}</title>
          </rect>
        ))}
        {/* 两个年代的均值参考线 */}
        {avg1980s && <line x1={PAD.l} y1={y(avg1980s)} x2={W - PAD.r} y2={y(avg1980s)} className="geo-chart__ref" strokeDasharray="5 4" />}
        {avg2010s && <line x1={PAD.l} y1={y(avg2010s)} x2={W - PAD.r} y2={y(avg2010s)} className="geo-chart__ref geo-chart__ref--warm" strokeDasharray="5 4" />}
        {/* x 轴起止年份 */}
        <text x={PAD.l} y={H - 8} className="geo-chart__tick">{history[0].year}</text>
        <text x={W - PAD.r} y={H - 8} textAnchor="end" className="geo-chart__tick">{latest.year}</text>
      </svg>
      <div className="geo-chart__caption">
        {t('geo.seaIce.caption', {
          zh,
          month: monthLabel,
          avg1980s: avg1980s != null ? avg1980s.toFixed(2) : '—',
          avg2010s: avg2010s != null ? avg2010s.toFixed(2) : '—',
          year: history[0].year,
          word: declinePct <= 0 ? t('geo.seaIce.shrink') : t('geo.seaIce.grow'),
          decline: Math.abs(declinePct ?? 0),
        })}
      </div>
    </div>
  )
}

export default SeaIceTrend
