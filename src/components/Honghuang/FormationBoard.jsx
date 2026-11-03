/* =====================================================================
   数术阵法 · 通用阵盘引擎
   ---------------------------------------------------------------------
   一元 / 两仪 / 三才 / 四象 / 六道 / 七星 六阵共用本引擎：环形阵位、
   多边形骨架、连线、核心位、点选档案、点亮进度与齐聚演出。
   各阵只提供数据（items / edges / center）与文案，视觉与交互完全一致，
   避免六份重复的盘面实现。

   诚实分层（沿用本模块规矩）：
   - quote / origin → 先秦两汉及佛典原文，可核实
   - common         → 后世术数与民间配属，通行
   - lore           → 以此布阵的演义／小说取用，演绎
   ===================================================================== */

import { useEffect, useRef, useState } from 'react'
import './formation.scss'

/** 阵位默认半径比例（相对盘面半径 50%），各阵可覆盖 */
const DEFAULT_RADIUS = 0.78

/**
 * 计算阵位的百分比坐标。
 * 优先取 item.pos（显式百分比坐标），否则按 item.angle（0＝北/上，顺时针）换算。
 * @param {{pos?: {x: number, y: number}, angle?: number}} item 阵位条目
 * @param {number} radius 半径比例
 * @returns {{x: number, y: number}} 百分比坐标
 */
function posOf(item, radius) {
  if (item.pos) return item.pos
  const deg = typeof item.angle === 'number' ? item.angle : 0
  const a = (deg * Math.PI) / 180
  return { x: 50 + radius * Math.sin(a) * 50, y: 50 - radius * Math.cos(a) * 50 }
}

/**
 * 由阵位坐标生成骨架多边形点位（按角度排序，count<3 时退化为连线）。
 * @param {Array<{x: number, y: number}>} pts 坐标数组
 * @returns {string} SVG points 字符串
 */
function framePoints(pts) {
  return pts.map((p) => `${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(' ')
}

/**
 * 通用阵盘组件。
 * @param {object} props 组件属性
 * @param {string} props.title 阵名
 * @param {string} props.intro 导语
 * @param {Array<{label: string, tier: number}>} props.tiers 诚实分层徽标
 * @param {Array<object>} props.items 阵位条目
 * @param {object} [props.center] 核心位
 * @param {Array<{from: string, to: string, kind?: string}>} [props.edges] 连线
 * @param {string} props.assemble 齐聚演出名
 * @param {string} props.accent 强调色
 * @param {number} [props.radius] 阵位半径比例
 * @returns {JSX.Element} 阵盘节点
 */
function FormationBoard({
  title,
  intro,
  tiers = [],
  items = [],
  center = null,
  edges = [],
  assemble,
  accent = '#6366f1',
  radius = DEFAULT_RADIUS,
}) {
  const [sel, setSel] = useState(null)
  const [lit, setLit] = useState(() => new Set())
  const [unified, setUnified] = useState(false)
  const timer = useRef(null)

  const total = items.length
  const shown = sel ? items.find((it) => it.key === sel) : null

  /* 触发齐聚演出，约 4.2s 收势 */
  const triggerAssemble = () => {
    setUnified(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setUnified(false), 4200)
  }
  useEffect(() => () => clearTimeout(timer.current), [])

  /* 键盘：Esc 取消选中 */
  useEffect(() => {
    if (!sel) return undefined
    // 键盘：Esc 取消选中
    const onKey = (e) => {
      if (e.key === 'Escape') setSel(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [sel])

  /* 点阵位：选中并点亮；集齐全部触发演出 */
  const openItem = (key) => {
    setSel(key)
    if (lit.has(key)) return
    const next = new Set(lit)
    next.add(key)
    setLit(next)
    if (next.size === total) triggerAssemble()
  }

  const positions = items.map((it) => posOf(it, radius))
  const pts = positions.map((p, i) => ({ ...p, angle: items[i].angle ?? 0 }))
  const ordered = [...pts].sort((a, b) => a.angle - b.angle)
  const lines = edges
    .map((e) => {
      const a = positions[items.findIndex((it) => it.key === e.from)]
      const b = positions[items.findIndex((it) => it.key === e.to)]
      if (!a || !b) return null
      return { key: `${e.from}-${e.to}`, a, b, kind: e.kind || 'solid' }
    })
    .filter(Boolean)

  return (
    <section className="fm" style={{ '--fm-accent': accent }}>
      <div className="fm__head">
        <h2>{title}</h2>
        <p>{intro}</p>
      </div>

      <div className="fm__truth">
        {tiers.map((t) => (
          <span key={t.label} className={`fm__tier fm__tier--${t.tier}`}>
            {t.label}
          </span>
        ))}
      </div>

      <div className="fm__toolbar">
        <span className="fm__progress">
          点亮 {lit.size}/{total} 位
          <i>
            {items.map((it) => (
              <em key={it.key} className={lit.has(it.key) ? 'on' : ''} />
            ))}
          </i>
        </span>
        <div className="fm__seg" role="group" aria-label="齐聚演出">
          <button
            type="button"
            onClick={() => {
              setLit(new Set(items.map((it) => it.key)))
              triggerAssemble()
            }}
            disabled={lit.size === total}
          >
            {assemble}
          </button>
          <button type="button" onClick={() => setLit(new Set())} disabled={!lit.size}>
            复位
          </button>
        </div>
      </div>

      <div className={`fm__stage ${unified ? 'is-unified' : ''}`}>
        <div className="fm__nebula fm__nebula-1" />
        <div className="fm__nebula fm__nebula-2" />

        <div className="fm__ring">
          <svg className="fm__lines" viewBox="0 0 100 100" aria-hidden>
            {ordered.length >= 2 && (
              <polygon className="fm__frame" points={framePoints(ordered)} />
            )}
            {lines.map((l) => (
              <line
                key={l.key}
                className={`fm__line fm__line--${l.kind}`}
                x1={l.a.x}
                y1={l.a.y}
                x2={l.b.x}
                y2={l.b.y}
              />
            ))}
          </svg>

          {items.map((it, i) => {
            const p = positions[i]
            return (
              <button
                key={it.key}
                type="button"
                className={`fm__node ${sel === it.key ? 'is-sel' : ''} ${lit.has(it.key) ? 'is-lit' : ''}`}
                style={{ left: `${p.x}%`, top: `${p.y}%`, '--c': it.color }}
                aria-label={`${it.name}${it.sub ? ` · ${it.sub}` : ''}`}
                aria-pressed={sel === it.key}
                onClick={() => openItem(it.key)}
              >
                <b>{it.name}</b>
                {it.sub && <em>{it.sub}</em>}
              </button>
            )
          })}

          {center && (
            <div
              className="fm__core"
              style={{ left: `${center.pos?.x ?? 50}%`, top: `${center.pos?.y ?? 50}%` }}
            >
              <b>{center.name}</b>
              {center.sub && <em>{center.sub}</em>}
            </div>
          )}

          {unified && (
            <span className="fm__unify">
              <b>{assemble}</b>
              <em>{center?.sub || '众位归一'}</em>
            </span>
          )}
        </div>
      </div>

      <div className="fm__hud">
        {shown ? (
          <div className="fm__hud__main">
            <b style={{ color: shown.color }}>
              {shown.name}
              {shown.sub ? ` · ${shown.sub}` : ''}
            </b>
            {Array.isArray(shown.facts) && shown.facts.length > 0 && (
              <span className="fm__hud__facts">
                {shown.facts.map((f) => (
                  <i key={f} className="fm__hud__fact">
                    {f}
                  </i>
                ))}
              </span>
            )}
          </div>
        ) : (
          <span className="fm__hud__hint">点阵中任一位，看它的位序、配属与古籍原文</span>
        )}
      </div>

      {shown && (
        <div className="fm__detail">
          <div className="fm__detail__row">
            <span className="fm__detail__src">{shown.origin}</span>
            <em className="fm__detail__quote">{shown.quote}</em>
          </div>
          {shown.common && <p className="fm__detail__common">通行 · {shown.common}</p>}
          {shown.lore && <p className="fm__detail__lore">阵法取用 · {shown.lore}</p>}
        </div>
      )}

      <div className="fm__foot">
        <span>{title} · 位序 {total}</span>
        <span>可核原文见下方档案来源</span>
      </div>
    </section>
  )
}

export default FormationBoard
