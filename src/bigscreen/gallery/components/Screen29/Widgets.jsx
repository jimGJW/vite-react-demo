/**
 * Screen29 · 数据展示组件（dv-digital-flop / water-level-pond /
 * scroll-ranking-board / scroll-board / capsule-chart 的轻量自实现）
 * 本文件只导出组件，不导出工具函数或常量。
 */
import { useEffect, useState } from 'react'
import {
  RANKING_DATA,
  BOARD_HEADER,
  BOARD_ROWS,
  CAPSULE_DATA,
} from './data.js'

function formatNumber(value, decimals) {
  const fixed = Number(value).toFixed(decimals)
  const parts = fixed.split('.')
  const integer = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',')
  return parts[1] ? `${integer}.${parts[1]}` : integer
}

/* dv-digital-flop —— 发光等宽数字 */
export function DigitalFlop({ value, decimals = 1, prefix = '', className = '' }) {
  return (
    <span className={`s29-flop ${className}`}>
      {prefix ? <span className="s29-flop__prefix">{prefix}</span> : null}
      <span className="s29-flop__digits">{formatNumber(value, decimals)}</span>
    </span>
  )
}

/* dv-water-level-pond —— CSS 波浪水位球 */
export function WaterLevelPond({ values, className = '' }) {
  const [first, second] = values
  return (
    <div className={`s29-water ${className}`}>
      <div className="s29-water__ball">
        <div className="s29-water__wave s29-water__wave--back" style={{ height: `${second}%` }} />
        <div className="s29-water__wave s29-water__wave--front" style={{ height: `${first}%` }} />
        <span className="s29-water__value">{second}%</span>
        <span className="s29-water__sub">{first}%</span>
      </div>
    </div>
  )
}

/* dv-scroll-ranking-board —— 分页轮播榜单，定时器和清理成对出现 */
export function ScrollRankingBoard({ data = RANKING_DATA, unit = '份', className = '' }) {
  const [start, setStart] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setStart((prev) => (prev + 1) % data.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [data.length])

  const max = Math.max(...data.map((item) => item.value))
  const visible = Array.from({ length: 5 }, (_, index) => {
    const pos = (start + index) % data.length
    return { item: data[pos], rank: pos + 1, key: `${pos}-${data[pos].name}` }
  })

  return (
    <div className={`s29-ranking ${className}`}>
      {visible.map((row, index) => (
        <div className="s29-ranking__row" key={row.key}>
          <span className={`s29-ranking__no s29-ranking__no--${index + 1}`}>{row.rank}</span>
          <span className="s29-ranking__name">{row.item.name}</span>
          <span className="s29-ranking__track">
            <span
              className="s29-ranking__bar"
              style={{ width: `${(row.item.value / max) * 100}%` }}
            />
          </span>
          <span className="s29-ranking__value">{row.item.value}{unit}</span>
        </div>
      ))}
    </div>
  )
}

/* dv-scroll-board —— 任务完成排行榜表格 */
export function ScrollBoard({ className = '' }) {
  const [start, setStart] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setStart((prev) => (prev + 1) % BOARD_ROWS.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  const visible = Array.from({ length: 7 }, (_, index) => {
    const pos = (start + index) % BOARD_ROWS.length
    return { row: BOARD_ROWS[pos], key: `${pos}-${BOARD_ROWS[pos].comp}` }
  })

  return (
    <div className={`s29-board ${className}`}>
      <div className="s29-board__header">
        <span className="s29-board__index">#</span>
        {BOARD_HEADER.map((label) => (
          <span key={label}>{label}</span>
        ))}
      </div>
      <div className="s29-board__rows">
        {visible.map((entry, index) => (
          <div className={`s29-board__row ${index % 2 ? 'is-even' : ''}`} key={entry.key}>
            <span className="s29-board__index">{index + 1}</span>
            <span>{entry.row.comp}</span>
            <span>{entry.row.branch}</span>
            <span className={entry.row.up ? 's29-board__up' : 's29-board__down'}>
              {entry.row.trend}{entry.row.pct}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

/* dv-capsule-chart —— 水平胶囊条 */
export function CapsuleChart({ data = CAPSULE_DATA, className = '' }) {
  const max = Math.max(...data.map((item) => item.value))
  return (
    <div className={`s29-capsule ${className}`}>
      {data.map((item, index) => (
        <div className="s29-capsule__row" key={item.name}>
          <span className="s29-capsule__label">{item.name}</span>
          <span className="s29-capsule__track">
            <span
              className={`s29-capsule__fill s29-capsule__fill--${(index % 6) + 1}`}
              style={{ width: `${(item.value / max) * 100}%` }}
            />
          </span>
          <span className="s29-capsule__value">{item.value}</span>
        </div>
      ))}
    </div>
  )
}
