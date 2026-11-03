/* =====================================================================
   八卦阵（乾 · 兑 · 离 · 震 · 巽 · 坎 · 艮 · 坤 + 中宫太极）—— 独立可视化组件
   ---------------------------------------------------------------------
   八纯卦按《周易·说卦》后天方位环布（坎北／艮东北／震东／巽东南／离南／
   坤西南／兑西／乾西北），中心为太极。点任一卦看它的卦象、三爻、卦德、配属；
   点亮八卦触发「八卦成列」演出。

   与「九宫八卦阵」区分：九宫突出洛书幻方数与九宫格，本阵突出八卦本身。
   诚实分层：卦象／方位／三爻／卦德可核（《说卦》《易经》），配属家庭／身体／
   动物为《说卦》所传，阵法取用属演绎。
   ===================================================================== */

import { useEffect, useRef, useState } from 'react'
import { BAGUA, BAGUA_COUNT, TAIJI, DIR_ANGLE, GUA_BY_KEY } from './bagua-data.js'
import './BaguaArray.scss'

const R = 0.8 // 八卦节点半径比例（相对 50%）
/** CSS 角（0＝北/上，顺时针）→ 百分比坐标（中心 50,50） */
const pt = (deg) => {
  const a = (deg * Math.PI) / 180
  return { x: 50 + R * Math.sin(a) * 50, y: 50 - R * Math.cos(a) * 50 }
}

/**
 * 八卦阵组件：八纯卦后天方位环 + 中心太极。
 * @returns {JSX.Element} 阵盘节点
 */
function BaguaArray() {
  const [sel, setSel] = useState(null) // 选中卦 key
  const [lit, setLit] = useState(() => new Set())
  const [arranged, setArranged] = useState(false)
  const arrTimer = useRef(null)

  const shown = sel ? GUA_BY_KEY[sel] : null

  /* 点亮八卦触发「八卦成列」演出，约 4.2s 收势 */
  const triggerArrange = () => {
    setArranged(true)
    clearTimeout(arrTimer.current)
    arrTimer.current = setTimeout(() => setArranged(false), 4200)
  }
  useEffect(() => () => clearTimeout(arrTimer.current), [])

  useEffect(() => {
    if (!sel) return undefined
    // 键盘：Esc 取消选中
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

  return (
    <section className="bg">
      <div className="bg-head">
        <h2>八卦阵</h2>
        <p>
          八纯卦按《周易·说卦》后天方位环布（坎北／艮东北／震东／巽东南／离南／坤西南／兑西／乾西北），
          中心太极，八卦由之而出。点卦看卦象、三爻、卦德与配属；点亮八卦触发「八卦成列」。
        </p>
      </div>

      <div className="bg-truth">
        <span className="bg-truth__tier bg-tier-1">可核 · 《说卦》《易经》卦位与三爻</span>
        <span className="bg-truth__tier bg-tier-2">通行 · 家庭／身体／动物配属</span>
        <span className="bg-truth__tier bg-tier-3">演绎 · 以八卦布阵（演义／小说）</span>
      </div>

      <div className="bg-toolbar">
        <div className="bg-seg" role="group" aria-label="成列">
          <span className="bg-progress">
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
          <button type="button" onClick={() => setLit(new Set())} disabled={!lit.size}>
            复位
          </button>
        </div>
      </div>

      <div className={`bg-stage ${arranged ? 'is-arranged' : ''}`}>
        <div className="bg-nebula bg-nebula-1" />
        <div className="bg-nebula bg-nebula-2" />

        <div className="bg-ring">
          {/* 八卦节点 */}
          {BAGUA.map((g) => {
            const p = pt(DIR_ANGLE[g.direction])
            return (
              <button
                key={g.key}
                type="button"
                className={`bg-node ${sel === g.key ? 'is-sel' : ''} ${lit.has(g.key) ? 'is-lit' : ''}`}
                style={{ left: `${p.x}%`, top: `${p.y}%` }}
                aria-label={`${g.key}卦 · ${g.direction}`}
                aria-pressed={sel === g.key}
                onClick={() => openGua(g.key)}
              >
                <b>{g.symbol}</b>
                <em>{g.key}</em>
              </button>
            )
          })}

          {/* 中心太极 */}
          <button
            type="button"
            className="bg-core"
            style={{ left: '50%', top: '50%' }}
            aria-label={TAIJI.name}
            onClick={() => setSel(null)}
          >
            <span className="bg-core__taiji">{TAIJI.symbol}</span>
            <em>{TAIJI.name}</em>
          </button>

          {arranged && (
            <span className="bg-arrange">
              <b>八卦成列</b>
              <em>太极显 · 两仪分</em>
            </span>
          )}
        </div>
      </div>

      <div className="bg-hud">
        {shown ? (
          <div className="bg-hud__main">
            <b>{shown.symbol} {shown.key}卦 · {shown.direction}</b>
            <span className="bg-hud__sub">
              卦德「{shown.virtue}」 · 卦象{shown.image} · 家庭{shown.family} · 身体{shown.body} · 动物{shown.animal}
            </span>
            <span className="bg-hud__lines">三爻（自下而上）：{shown.lines}</span>
          </div>
        ) : (
          <span className="bg-hud__hint">点八纯卦之一，看它的卦象、三爻、卦德与《说卦》原文</span>
        )}
      </div>

      {shown && (
        <div className="bg-detail">
          <div className="bg-detail__row">
            <span className="bg-detail__src">{shown.origin}</span>
            <em className="bg-detail__quote">{shown.quote}</em>
          </div>
          <p className="bg-detail__lore">阵法取用 · {shown.lore}</p>
        </div>
      )}

      <div className="bg-foot">
        <span>八卦 · 后天方位环布 · 八卦成列归太极</span>
        <span>八纯卦之卦象、三爻、卦德可核；家庭／身体／动物配属见《说卦》</span>
      </div>
    </section>
  )
}

export default BaguaArray
