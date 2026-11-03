/* =====================================================================
   八卦阵（乾 · 兑 · 离 · 震 · 巽 · 坎 · 艮 · 坤 + 中宫太极）—— 独立可视化组件
   ---------------------------------------------------------------------
   八纯卦按《周易·说卦》后天方位环布（坎北／艮东北／震东／巽东南／离南／
   坤西南／兑西／乾西北），中心为太极。下方常驻「八卦全图」网格，把每卦的
   卦符、卦象、卦德、三爻显式列出来。

   选中任一卦 → 阵盘「重新布局」：选中卦升到顶上焦点位并展三爻，其余七卦
   落到底部一排；选中卦的「错卦」「综卦」被标出并与焦点连线，关系一目了然。

   与「九宫八卦阵」区分：九宫突出洛书幻方数与九宫格，本阵突出八卦本身。
   诚实分层：卦象／方位／三爻／卦德可核（《说卦》《易经》），配属家庭／身体／
   动物为《说卦》所传，阵法取用属演绎。
   ===================================================================== */

import { useEffect, useRef, useState } from 'react'
import {
  BAGUA,
  BAGUA_COUNT,
  TAIJI,
  DIR_ANGLE,
  GUA_BY_KEY,
  guaCuo,
  guaZong,
} from './bagua-data.js'
import './BaguaArray.scss'

const R = 0.8 // 八卦节点半径比例（相对 50%）
/** CSS 角（0＝北/上，顺时针）→ 百分比坐标（中心 50,50） */
const pt = (deg) => {
  const a = (deg * Math.PI) / 180
  return { x: 50 + R * Math.sin(a) * 50, y: 50 - R * Math.cos(a) * 50 }
}

/** 三爻自上而下渲染（lines 自下而上，1 为阳爻） */
const YaoStack = ({ lines, big }) => {
  const top = lines[2]
  const mid = lines[1]
  const bot = lines[0]
  return (
    <span className={`bg__yao ${big ? 'is-big' : ''}`} aria-hidden>
      {[top, mid, bot].map((bit, i) => (
        <span key={i} className={`bg__yao__line ${bit === '1' ? 'is-yang' : 'is-yin'}`}>
          <i /><i />
        </span>
      ))}
    </span>
  )
}

/** 选中后的「重新布局」坐标：选中者居顶上焦点，其余七卦落底部一排 */
const guaFocusLayout = (sel, key) => {
  if (!sel) return pt(DIR_ANGLE[GUA_BY_KEY[key].direction])
  if (key === sel) return { x: 50, y: 16, scale: 1.7 }
  const others = BAGUA.filter((g) => g.key !== sel)
  const i = others.findIndex((g) => g.key === key)
  const n = others.length
  const x = 9 + (i / (n - 1)) * 82 // 9 → 91
  const rel = key === guaCuo(sel) ? '错' : key === guaZong(sel) ? '综' : ''
  return { x, y: 82, scale: 0.62, rel }
}

/** 选中卦的错卦／综卦（与自身相同则标「自身」） */
const focusRels = (sel) => {
  if (!sel) return []
  const cuo = guaCuo(sel)
  const zong = guaZong(sel)
  return [
    { key: cuo, label: cuo === sel ? '错·自身' : '错卦', kind: 'cuo' },
    { key: zong, label: zong === sel ? '综·自身' : '综卦', kind: 'zong' },
  ]
}

/**
 * 八卦阵组件：八纯卦后天方位环 + 中心太极 + 常驻八卦全图 + 选中重布局。
 * @returns {JSX.Element} 阵盘节点
 */
function BaguaArray() {
  const [sel, setSel] = useState(null) // 选中卦 key
  const [lit, setLit] = useState(() => new Set())
  const [arranged, setArranged] = useState(false)
  const arrTimer = useRef(null)

  const shown = sel ? GUA_BY_KEY[sel] : null
  const rels = focusRels(sel)
  const relKeys = new Set(rels.map((r) => r.key))

  /* 点亮八卦触发「八卦成列」演出，约 4.2s 收势 */
  const triggerArrange = () => {
    setArranged(true)
    clearTimeout(arrTimer.current)
    arrTimer.current = setTimeout(() => setArranged(false), 4200)
  }
  useEffect(() => () => clearTimeout(arrTimer.current), [])

  useEffect(() => {
    if (!sel) return undefined
    const onKey = (e) => { if (e.key === 'Escape') setSel(null) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [sel])

  // 点卦：选中并点亮，八纯卦点满触发成列演出
  const openGua = (key) => {
    setSel(key)
    if (lit.has(key)) return
    const next = new Set(lit)
    next.add(key)
    setLit(next)
    if (next.size === BAGUA_COUNT) triggerArrange()
  }

  // 选中后：焦点 → 错卦／综卦 的连线
  const relLines = sel
    ? rels
      .filter((r) => r.key !== sel)
      .map((r) => {
        const p = guaFocusLayout(sel, r.key)
        return { x1: 50, y1: 16, x2: p.x, y2: p.y, kind: r.kind, key: `r-${r.key}` }
      })
    : []

  return (
    <section className="bg">
      <div className="bg__head">
        <h2>八卦阵</h2>
        <p>
          八纯卦按《周易·说卦》后天方位环布（坎北／艮东北／震东／巽东南／离南／坤西南／兑西／乾西北），
          中心太极，八卦由之而出。点卦看卦象、三爻、卦德与配属；<b>选中任一卦，阵盘会重新布局</b>、
          以它为枢标出「错卦／综卦」两向关系。下方「八卦全图」常列八纯卦本义。
        </p>
      </div>

      <div className="bg__truth">
        <span className="bg__truth__tier bg__tier-1">可核 · 《说卦》《易经》卦位与三爻</span>
        <span className="bg__truth__tier bg__tier-2">通行 · 家庭／身体／动物配属</span>
        <span className="bg__truth__tier bg__tier-3">演绎 · 以八卦布阵（演义／小说）</span>
      </div>

      <div className="bg__toolbar">
        <div className="bg__seg" role="group" aria-label="成列">
          <span className="bg__progress">
            点亮 {lit.size}/{BAGUA_COUNT} 卦
            <i>
              {BAGUA.map((g) => (
                <em key={g.key} className={lit.has(g.key) ? 'on' : ''} />
              ))}
            </i>
          </span>
          <button type="button" onClick={() => { setLit(new Set(BAGUA.map((g) => g.key))); triggerArrange() }} disabled={lit.size === BAGUA_COUNT}>
            八卦成列
          </button>
          <button type="button" onClick={() => { setLit(new Set()); setSel(null) }} disabled={!lit.size && !sel}>
            复位
          </button>
        </div>
      </div>

      <div className={`bg__stage ${sel ? 'is-focus' : ''} ${arranged ? 'is-arranged' : ''}`}>
        <div className="bg__nebula bg__nebula-1" />
        <div className="bg__nebula bg__nebula-2" />

        <div className="bg__ring">
          <svg className="bg__lines" viewBox="0 0 100 100" aria-hidden>
            {sel && relLines.map((l) => (
              <line key={l.key} className={`bg__line bg__line--${l.kind}`} x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2} />
            ))}
          </svg>

          {/* 八卦节点（坐标随选中与否重布局） */}
          {BAGUA.map((g) => {
            const p = guaFocusLayout(sel, g.key)
            const isRel = sel && relKeys.has(g.key) && g.key !== sel
            return (
              <button
                key={g.key}
                type="button"
                className={`bg__node ${sel === g.key ? 'is-sel' : ''} ${lit.has(g.key) ? 'is-lit' : ''} ${sel && sel !== g.key ? 'is-dim' : ''} ${isRel ? 'is-rel' : ''}`}
                style={{ left: `${p.x}%`, top: `${p.y}%`, '--c': g.color, transform: `translate(-50%, -50%) scale(${p.scale})` }}
                aria-label={`${g.key}卦 · ${g.direction}`}
                aria-pressed={sel === g.key}
                onClick={() => openGua(g.key)}
              >
                <b>{g.symbol}</b>
                <em>{g.key}</em>
                {p.rel && <span className="bg__node__rel">{p.rel}</span>}
              </button>
            )
          })}

          {/* 中心太极 */}
          <button
            type="button"
            className={`bg__core ${sel ? 'is-dim' : ''}`}
            style={{ left: '50%', top: '50%' }}
            aria-label={TAIJI.name}
            onClick={() => setSel(null)}
          >
            <span className="bg__core__taiji">{TAIJI.symbol}</span>
            <em>{TAIJI.name}</em>
          </button>

          {arranged && (
            <span className="bg__arrange">
              <b>八卦成列</b>
              <em>太极显 · 两仪分</em>
            </span>
          )}
        </div>
      </div>

      {/* 常驻：八卦全图 —— 八纯卦本义（卦符／卦象／卦德／三爻） */}
      <div className="bg__grid" role="group" aria-label="八卦全图">
        {BAGUA.map((g) => (
          <button
            key={g.key}
            type="button"
            className={`bg__grid__cell ${sel === g.key ? 'is-sel' : ''}`}
            aria-pressed={sel === g.key}
            style={{ '--c': g.color }}
            onClick={() => openGua(g.key)}
          >
            <b className="bg__grid__sym">{g.symbol}</b>
            <span className="bg__grid__name">{g.key}卦</span>
            <span className="bg__grid__meta">{g.image} · {g.virtue}</span>
            <YaoStack lines={g.lines} />
          </button>
        ))}
      </div>

      <div className="bg__hud">
        {shown ? (
          <div className="bg__hud__main">
            <b>{shown.symbol} {shown.key}卦 · {shown.direction}</b>
            <span className="bg__hud__sub">
              卦德「{shown.virtue}」 · 卦象{shown.image} · 家庭{shown.family} · 身体{shown.body} · 动物{shown.animal}
            </span>
            <span className="bg__hud__lines">三爻（自下而上）：{shown.lines}</span>
            <span className="bg__hud__rel">
              错卦 {guaCuo(shown.key)}{guaCuo(shown.key) === shown.key ? '（自身）' : ''} · 综卦 {guaZong(shown.key)}{guaZong(shown.key) === shown.key ? '（自身）' : ''}
            </span>
          </div>
        ) : (
          <span className="bg__hud__hint">点八纯卦之一（盘上或下方八卦全图），阵盘将以其为枢重新布局，标出错卦／综卦两向关系</span>
        )}
      </div>

      {shown && (
        <div className="bg__detail">
          <div className="bg__detail__row">
            <span className="bg__detail__src">{shown.origin}</span>
            <em className="bg__detail__quote">{shown.quote}</em>
          </div>
          <p className="bg__detail__lore">阵法取用 · {shown.lore}</p>
        </div>
      )}

      <div className="bg__foot">
        <span>八卦 · 后天方位环布 · 八卦成列归太极</span>
        <span>八纯卦之卦象、三爻、卦德可核；家庭／身体／动物配属见《说卦》</span>
      </div>
    </section>
  )
}

export default BaguaArray
