/* =====================================================================
   五行阵（金 · 木 · 水 · 火 · 土）—— 独立可视化组件
   ---------------------------------------------------------------------
   五元素按相生序排成五边形（闭合相生环），隔一连线即五角星（相克环）；
   中心为太极，象征五行由太极而出。点任一元素看它的配属档案，
   切「相生 / 相克 / 皆显 / 隐线」看两环，点亮五气触发「五行归元」演出。

   诚实分层（沿用本模块规矩）：quote/origin 取自《尚书·洪范》《礼记·月令》
   《黄帝内经》，可核；common 为四象神兽等后世术数，通行；lore 为布阵取用，演绎。
   ===================================================================== */

import { useEffect, useRef, useState } from 'react'
import { WUXING, SHENG, KE, CENTER_KEY, WUXING_BY_KEY, WUXING_COUNT } from './wuxing-data.js'
import './WuxingArray.scss'

/** 布局角（CSS 角：0＝北/上，顺时针）。按相生序等角排成五边形。 */
const LAYOUT_ANGLE = { mu: 0, huo: 72, tu: 144, jin: 216, shui: 288 }
const R = 0.78 // 节点半径比例（相对 50%）
/** CSS 角 → 百分比坐标（中心 50,50） */
const pt = (deg) => {
  const a = (deg * Math.PI) / 180
  return { x: 50 + R * Math.sin(a) * 50, y: 50 - R * Math.cos(a) * 50 }
}
const MODES = [
  ['none', '隐线'],
  ['sheng', '相生'],
  ['ke', '相克'],
  ['both', '皆显'],
]

/**
 * 五行阵组件：五边形相生环 + 五角星相克环 + 中心太极。
 * @returns {JSX.Element} 阵盘节点
 */
function WuxingArray() {
  const [sel, setSel] = useState(null) // 选中元素 key
  const [mode, setMode] = useState('sheng')
  const [lit, setLit] = useState(() => new Set())
  const [unified, setUnified] = useState(false)
  const unifyTimer = useRef(null)

  const assembled = lit.size === WUXING_COUNT
  const shown = sel ? WUXING_BY_KEY[sel] : null

  /* 点亮五气触发「五行归元」演出，约 4.2s 收势 */
  const triggerUnify = () => {
    setUnified(true)
    clearTimeout(unifyTimer.current)
    unifyTimer.current = setTimeout(() => setUnified(false), 4200)
  }
  useEffect(() => () => clearTimeout(unifyTimer.current), [])

  // 键盘：Esc 取消选中
  useEffect(() => {
    if (!sel) return undefined
    // 键盘：Esc 取消选中
    const onKey = (e) => { if (e.key === 'Escape') setSel(null) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [sel])

  // 点元素：选中并点亮，五气点满触发归元演出
  const openPhase = (key) => {
    setSel(key)
    if (lit.has(key)) return
    const next = new Set(lit)
    next.add(key)
    setLit(next)
    if (next.size === WUXING_COUNT) triggerUnify()
  }

  // 相生 / 相克连线坐标
  const lineOf = (rel) =>
    rel.map((r) => {
      const a = pt(LAYOUT_ANGLE[r.from])
      const b = pt(LAYOUT_ANGLE[r.to])
      return { a, b, key: `${r.from}-${r.to}` }
    })
  const shengLines = mode === 'sheng' || mode === 'both' ? lineOf(SHENG) : []
  const keLines = mode === 'ke' || mode === 'both' ? lineOf(KE) : []

  return (
    <section className="wx">
      <div className="wx-head">
        <h2>五行阵</h2>
        <p>
          五元素按相生序排成五边形（木→火→土→金→水→木为闭合相生环），隔一连线即五角星（相克环）；
          中心太极，五行由之而出。点元素看配属档案，切透镜看两环，点亮五气触发「五行归元」。
        </p>
      </div>

      <div className="wx-truth">
        <span className="wx-truth__tier wx-tier-1">可核 · 《洪范》《月令》《素问》</span>
        <span className="wx-truth__tier wx-tier-2">通行 · 四象神兽与术数配属</span>
        <span className="wx-truth__tier wx-tier-3">演绎 · 以五行布阵（演义／小说）</span>
      </div>

      <div className="wx-toolbar">
        <div className="wx-seg" role="group" aria-label="标注层">
          {MODES.map(([k, label]) => (
            <button
              key={k}
              type="button"
              className={mode === k ? 'on' : ''}
              aria-pressed={mode === k}
              onClick={() => setMode(k)}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="wx-seg" role="group" aria-label="归元">
          <span className="wx-progress">
            点亮 {lit.size}/{WUXING_COUNT} 气
            <i>
              {WUXING.map((w) => (
                <em key={w.key} className={lit.has(w.key) ? 'on' : ''} />
              ))}
            </i>
          </span>
          <button type="button" onClick={() => { setLit(new Set(WUXING.map((w) => w.key))); triggerUnify() }} disabled={assembled}>
            五行归元
          </button>
          <button type="button" onClick={() => setLit(new Set())} disabled={!lit.size}>
            复位
          </button>
        </div>
      </div>

      <div className={`wx-stage ${unified ? 'is-unified' : ''}`}>
        <div className="wx-nebula wx-nebula-1" />
        <div className="wx-nebula wx-nebula-2" />

        <div className="wx-ring">
          <svg className="wx-lines" viewBox="0 0 100 100" aria-hidden>
            {keLines.map((l) => (
              <line key={`ke-${l.key}`} className="wx-line wx-line--ke" x1={l.a.x} y1={l.a.y} x2={l.b.x} y2={l.b.y} />
            ))}
            {shengLines.map((l) => (
              <line key={`sheng-${l.key}`} className="wx-line wx-line--sheng" x1={l.a.x} y1={l.a.y} x2={l.b.x} y2={l.b.y} />
            ))}
          </svg>

          {/* 五元素节点 */}
          {WUXING.map((w) => {
            const p = pt(LAYOUT_ANGLE[w.key])
            const isCenter = w.key === CENTER_KEY
            return (
              <button
                key={w.key}
                type="button"
                className={`wx-node ${isCenter ? 'is-center' : ''} ${sel === w.key ? 'is-sel' : ''} ${lit.has(w.key) ? 'is-lit' : ''}`}
                style={{ left: `${p.x}%`, top: `${p.y}%`, '--c': w.color }}
                aria-label={`${w.name}行 · ${w.direction}方`}
                aria-pressed={sel === w.key}
                onClick={() => openPhase(w.key)}
              >
                <b>{w.name}</b>
                <em>{w.direction}</em>
              </button>
            )
          })}

          {/* 中心太极 */}
          <button
            type="button"
            className="wx-core"
            style={{ left: '50%', top: '50%' }}
            aria-label="太极 · 五行由之而出"
            onClick={() => setSel(null)}
          >
            <span className="wx-core__taiji">☯</span>
            <em>太极</em>
          </button>

          {unified && (
            <span className="wx-unify">
              <b>五行归元</b>
              <em>五气朝元 · 太极复位</em>
            </span>
          )}
        </div>
      </div>

      <div className="wx-hud">
        {shown ? (
          <div className="wx-hud__main">
            <b style={{ color: shown.color }}>{shown.name}行 · {shown.direction}方</b>
            <span className="wx-hud__sub">
              {shown.season} · 脏{shown.organ} · 味{shown.taste} · 数{shown.number} · 兽{shown.animal} · 星{shown.star}
            </span>
            <span className="wx-hud__virtue">卦德 / 性情：{shown.virtue}</span>
            <span className="wx-hud__rel">
              相生：{WUXING_BY_KEY[shown.sheng.from].name}生{shown.name}、{shown.name}生{WUXING_BY_KEY[shown.sheng.to].name}
              {'　'}相克：{shown.name}克{WUXING_BY_KEY[shown.ke.to].name}、{WUXING_BY_KEY[shown.ke.from].name}克{shown.name}
            </span>
          </div>
        ) : (
          <span className="wx-hud__hint">点五元素之一，看它的方位、配属、相生相克与古籍原文</span>
        )}
      </div>

      {shown && (
        <div className="wx-detail">
          <div className="wx-detail__row">
            <span className="wx-detail__src">{shown.origin}</span>
            <em className="wx-detail__quote">{shown.quote}</em>
          </div>
          <p className="wx-detail__common">通行 · {shown.common}</p>
          <p className="wx-detail__lore">阵法取用 · {shown.lore}</p>
        </div>
      )}

      <div className="wx-foot">
        <span>五行 · 相生相克两环 · 五气朝元归太极</span>
        <span>中心太极无属，五元素环绕；可核原文见《洪范》《月令》《素问》</span>
      </div>
    </section>
  )
}

export default WuxingArray
