/* =====================================================================
   五行阵（金 · 木 · 水 · 火 · 土）—— 独立可视化组件
   ---------------------------------------------------------------------
   默认：五元素按相生序排成五边形（木→火→土→金→水→木为闭合相生环），
   隔一连线即五角星（相克环）；中心太极，五行由之而出。
   下方常驻「相生 / 相克 两环」图例，把相生相克显式画出来。

   选中任一元素 → 阵盘「重新布局」：
   - 选中元素升到顶上焦点位（放大）；
   - 其余四元素落到底部一排，各自标注与选中者的关系（生我／我生／克我／我克）；
   - 从焦点向四元素拉着色连线（生系绿、克系红），相生相克一目了然。

   诚实分层：quote/origin 取自《尚书·洪范》《礼记·月令》《黄帝内经》，可核；
   common 为四象神兽等后世术数，通行；lore 为布阵取用，演绎。
   ===================================================================== */

import { useEffect, useRef, useState } from 'react'
import {
  WUXING,
  SHENG,
  KE,
  CENTER_KEY,
  WUXING_BY_KEY,
  WUXING_COUNT,
  SHENG_CYCLE,
  KE_CYCLE,
  wuxingRelation,
  REL_KIND,
} from './wuxing-data.js'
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
 * 选中后的「重新布局」坐标：
 * 选中者居顶上焦点，其余四元素落底部一排并带关系标签。
 * @param {string|null} sel 选中 key
 * @param {string} key 当前元素 key
 * @returns {{x:number,y:number,scale:number,rel?:string}}
 */
const focusLayout = (sel, key) => {
  if (!sel) return pt(LAYOUT_ANGLE[key])
  if (key === sel) return { x: 50, y: 17, scale: 1.5 }
  const others = WUXING.filter((w) => w.key !== sel)
  const i = others.findIndex((w) => w.key === key)
  const n = others.length
  const x = 16 + (i / (n - 1)) * 68 // 16 → 84，底部一排
  return { x, y: 81, scale: 0.82, rel: wuxingRelation(sel, key) }
}

/**
 * 五行阵组件：五边形相生环 + 五角星相克环 + 常驻两环图例 + 选中重布局。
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

  // 相生 / 相克连线坐标（默认五边形）
  const lineOf = (rel) =>
    rel.map((r) => {
      const a = pt(LAYOUT_ANGLE[r.from])
      const b = pt(LAYOUT_ANGLE[r.to])
      return { a, b, key: `${r.from}-${r.to}` }
    })
  const shengLines = mode === 'sheng' || mode === 'both' ? lineOf(SHENG) : []
  const keLines = mode === 'ke' || mode === 'both' ? lineOf(KE) : []
  // 选中后：焦点 → 四元素的着色连线
  const focusLines = sel
    ? WUXING.filter((w) => w.key !== sel).map((w) => {
        const p = focusLayout(sel, w.key)
        return { x1: 50, y1: 17, x2: p.x, y2: p.y, kind: REL_KIND[wuxingRelation(sel, w.key)], rel: wuxingRelation(sel, w.key), key: `f-${w.key}` }
      })
    : []

  return (
    <section className="wx">
      <div className="wx__head">
        <h2>五行阵</h2>
        <p>
          五元素按相生序排成五边形（木→火→土→金→水→木为闭合相生环），隔一连线即五角星（相克环）；
          中心太极，五行由之而出。点元素看配属档案，切透镜看两环；<b>选中任一元素，阵盘会重新布局</b>、
          以它为枢显出「生我／我生／克我／我克」四向关系。
        </p>
      </div>

      <div className="wx__truth">
        <span className="wx__truth__tier wx__tier-1">可核 · 《洪范》《月令》《素问》</span>
        <span className="wx__truth__tier wx__tier-2">通行 · 四象神兽与术数配属</span>
        <span className="wx__truth__tier wx__tier-3">演绎 · 以五行布阵（演义／小说）</span>
      </div>

      <div className="wx__toolbar">
        <div className="wx__seg" role="group" aria-label="标注层">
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
        <div className="wx__seg" role="group" aria-label="归元">
          <span className="wx__progress">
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
          <button type="button" onClick={() => { setLit(new Set()); setSel(null) }} disabled={!lit.size && !sel}>
            复位
          </button>
        </div>
      </div>

      <div className={`wx__stage ${sel ? 'is-focus' : ''} ${unified ? 'is-unified' : ''}`}>
        <div className="wx__nebula wx__nebula-1" />
        <div className="wx__nebula wx__nebula-2" />

        <div className="wx__ring">
          <svg className="wx__lines" viewBox="0 0 100 100" aria-hidden>
            {/* 默认五边形两环 */}
            {!sel && keLines.map((l) => (
              <line key={`ke-${l.key}`} className="wx__line wx__line--ke" x1={l.a.x} y1={l.a.y} x2={l.b.x} y2={l.b.y} />
            ))}
            {!sel && shengLines.map((l) => (
              <line key={`sheng-${l.key}`} className="wx__line wx__line--sheng" x1={l.a.x} y1={l.a.y} x2={l.b.x} y2={l.b.y} />
            ))}
            {/* 选中后：焦点 → 四元素的着色关系连线 */}
            {sel && focusLines.map((l) => (
              <line key={l.key} className={`wx__line wx__line--${l.kind}`} x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2} />
            ))}
          </svg>

          {/* 五元素节点（坐标随选中与否重布局） */}
          {WUXING.map((w) => {
            const p = focusLayout(sel, w.key)
            const isCenter = w.key === CENTER_KEY
            return (
              <button
                key={w.key}
                type="button"
                className={`wx__node ${isCenter ? 'is-center' : ''} ${sel === w.key ? 'is-sel' : ''} ${lit.has(w.key) ? 'is-lit' : ''} ${sel && sel !== w.key ? 'is-dim' : ''}`}
                style={{ left: `${p.x}%`, top: `${p.y}%`, '--c': w.color, transform: `translate(-50%, -50%) scale(${p.scale})` }}
                aria-label={`${w.name}行 · ${w.direction}方`}
                aria-pressed={sel === w.key}
                onClick={() => openPhase(w.key)}
              >
                <b>{w.name}</b>
                <em>{w.direction}</em>
                {p.rel && <span className="wx__node__rel">{p.rel}</span>}
              </button>
            )
          })}

          {/* 中心太极 */}
          <button
            type="button"
            className={`wx__core ${sel ? 'is-dim' : ''}`}
            style={{ left: '50%', top: '50%' }}
            aria-label="太极 · 五行由之而出"
            onClick={() => setSel(null)}
          >
            <span className="wx__core__taiji">☯</span>
            <em>太极</em>
          </button>

          {unified && (
            <span className="wx__unify">
              <b>五行归元</b>
              <em>五气朝元 · 太极复位</em>
            </span>
          )}
        </div>
      </div>

      {/* 常驻：相生 / 相克 两环图例 —— 把相生相克显式画出来 */}
      <div className="wx__cycles" aria-label="相生相克两环">
        <div className="wx__cycles__row">
          <span className="wx__cycles__tag wx__cycles__tag--sheng">相生</span>
          <div className="wx__cycles__chain">
            {SHENG_CYCLE.map((k, i) => (
              <span key={k} className="wx__cycles__item" style={{ '--c': WUXING_BY_KEY[k].color }}>
                <b>{WUXING_BY_KEY[k].name}</b>
                <i>{WUXING_BY_KEY[k].direction}</i>
                {i < SHENG_CYCLE.length - 1 && <em className="wx__cycles__arrow">生→</em>}
              </span>
            ))}
            <span className="wx__cycles__loop">↻ 闭环</span>
          </div>
        </div>
        <div className="wx__cycles__row">
          <span className="wx__cycles__tag wx__cycles__tag--ke">相克</span>
          <div className="wx__cycles__chain">
            {KE_CYCLE.map((k, i) => (
              <span key={k} className="wx__cycles__item" style={{ '--c': WUXING_BY_KEY[k].color }}>
                <b>{WUXING_BY_KEY[k].name}</b>
                <i>{WUXING_BY_KEY[k].direction}</i>
                {i < KE_CYCLE.length - 1 && <em className="wx__cycles__arrow">克→</em>}
              </span>
            ))}
            <span className="wx__cycles__loop">↻ 闭环</span>
          </div>
        </div>
      </div>

      <div className="wx__hud">
        {shown ? (
          <div className="wx__hud__main">
            <b style={{ color: shown.color }}>{shown.name}行 · {shown.direction}方</b>
            <span className="wx__hud__sub">
              {shown.season} · 脏{shown.organ} · 味{shown.taste} · 数{shown.number} · 兽{shown.animal} · 星{shown.star}
            </span>
            <span className="wx__hud__virtue">卦德 / 性情：{shown.virtue}</span>
            <span className="wx__hud__rel">
              生我 {WUXING_BY_KEY[shown.sheng.from].name} · 我生 {WUXING_BY_KEY[shown.sheng.to].name}
              {'　'}克我 {WUXING_BY_KEY[shown.ke.from].name} · 我克 {WUXING_BY_KEY[shown.ke.to].name}
            </span>
          </div>
        ) : (
          <span className="wx__hud__hint">点五元素之一，阵盘将以其为枢重新布局，显出生我／我生／克我／我克四向关系与古籍原文</span>
        )}
      </div>

      {shown && (
        <div className="wx__detail">
          <div className="wx__detail__row">
            <span className="wx__detail__src">{shown.origin}</span>
            <em className="wx__detail__quote">{shown.quote}</em>
          </div>
          <p className="wx__detail__common">通行 · {shown.common}</p>
          <p className="wx__detail__lore">阵法取用 · {shown.lore}</p>
        </div>
      )}

      <div className="wx__foot">
        <span>五行 · 相生相克两环 · 五气朝元归太极</span>
        <span>中心太极无属，五元素环绕；可核原文见《洪范》《月令》《素问》</span>
      </div>
    </section>
  )
}

export default WuxingArray
