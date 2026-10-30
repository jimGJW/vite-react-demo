/* ---------- 迷你折线图 ---------- */

/**
 * 迷你折线图：给定数值数组与上限画一条带面积填充的 sparkline（纯 SVG，不引图表库）
 * @param {{data?: number[], max?: number, color?: string, format?: Function}} props 数据、纵轴上限、线条色、末值格式化
 * @returns {JSX.Element|null} 迷你图（无数据时返回 null）
 */
export function Sparkline({ data, max, color, format }) {
  const W = 300, H = 48
  if (!data?.length) return null
  const step = W / Math.max(1, data.length - 1)
  const pts = data.map((v, i) => [i * step, H - (v / max) * H])
  const d = pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ')
  const area = `${d} L${W},${H} L0,${H} Z`
  const last = data[data.length - 1]
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="astro-spark" preserveAspectRatio="none">
      <path d={area} fill={color} opacity="0.14" />
      <path d={d} fill="none" stroke={color} strokeWidth="1.6" />
      <text x={W} y={-4} className="astro-spark__val" textAnchor="end">
        {format ? format(last) : last}
      </text>
    </svg>
  )
}


export default Sparkline
