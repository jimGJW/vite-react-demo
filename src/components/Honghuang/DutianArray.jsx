/* =====================================================================
   十二都天神煞大阵（外盘十二宫）—— 从原 HonghuangArray 拆出的独立组件
   ---------------------------------------------------------------------
   外盘十二宫（子北起、每 30° 一宫），十一位排祖巫、戌位留天门虚位。
   点一位祖巫 → 它头顶那一扇的星区整体亮起（星区取自周天星斗大阵的
   STARS_BY_BRANCH，两阵由此在「本宫星区」上同源）。
   十二宫全部点亮过 → 都天神煞齐聚，凝盘古真身（小说设定的演出）。

   内盘 365 星（周天星斗大阵）已拆到 XingdouArray.jsx，本组件只管十二宫。
   ===================================================================== */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { BRANCHES, SKY_GATE, ZUWU_BY_BRANCH, ZUWU_LIST } from './zuwu-data.js'
import { STARS_BY_BRANCH } from './xingdou-data.js'
import './HonghuangArray.scss'

/**
 * 十二都天神煞大阵主组件：外盘十二宫 + 点祖巫看本宫星区 + 齐聚演出。
 * @returns {JSX.Element} 阵盘节点
 */
function DutianArray() {
  const [zuwuSel, setZuwuSel] = useState(null) // branch key
  const [lit, setLit] = useState(() => new Set()) // 已点亮过的宫（齐聚进度）
  const [gathering, setGathering] = useState(false)
  const gatherTimer = useRef(null)

  const assembled = lit.size === 12
  const cardOpen = zuwuSel !== null

  /* 齐聚演出由「点齐第十二宫」这个动作触发，而不是由 assembled 派生的 effect ——
     在 effect 里同步 setState 会级联重渲染（eslint react-hooks/set-state-in-effect）。 */
  const triggerGathering = () => {
    setGathering(true)
    clearTimeout(gatherTimer.current)
    gatherTimer.current = setTimeout(() => setGathering(false), 4200)
  }

  // 卸载时清掉齐聚演出的收势定时器
  useEffect(() => () => clearTimeout(gatherTimer.current), [])

  // 关闭详情弹窗：清空选中态（useCallback 固定引用，effect 依赖才不会每次渲染都变）
  const closeCard = useCallback(() => setZuwuSel(null), [])

  useEffect(() => {
    if (!cardOpen) return
    // 键盘：Esc 关闭详情弹窗
    const onKey = (e) => {
      if (e.key === 'Escape') closeCard()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [cardOpen, closeCard])

  const shownZuwu = zuwuSel === SKY_GATE.branch ? SKY_GATE : ZUWU_BY_BRANCH[zuwuSel]

  // 选中某宫祖巫：记录已点亮的宫，十二宫点满即触发齐聚演出
  const openZuwu = (branch) => {
    setZuwuSel(branch)
    if (lit.has(branch)) return
    const next = new Set(lit)
    next.add(branch)
    setLit(next)
    if (next.size === 12) triggerGathering()
  }

  // 本宫星区统计（与周天星斗大阵同源：星位按地支分宫）
  const zoneInfo = useMemo(() => {
    if (!zuwuSel) return null
    const list = STARS_BY_BRANCH[zuwuSel] || []
    const head = list.find((s) => s.isMansionHead)
    return { count: list.length, sample: head ? head.name : list[0]?.name }
  }, [zuwuSel])

  return (
    <section className="hh">
      <div className="hh-head">
        <h2>十二都天神煞大阵</h2>
        <p>
          外盘十二宫按地支排十一位祖巫、戌位虚置天门。点祖巫看本宫星区，点齐十二宫则
          都天神煞齐聚，凝盘古真身（小说设定的演出）。帝江居中为阵眼，余十一位环布。
        </p>
      </div>

      <div className="hh-truth">
        <span className="hh-truth__label">史料档位</span>
        <span className="hh-chip hh-chip-1" title="先秦两汉古籍原文可核实">原典可核</span>
        <span className="hh-chip hh-chip-2" title="洪荒流小说设定，无古籍依据">小说设定</span>
        <span className="hh-truth__note">
          祖巫的司职、形象、阵法功用皆出自洪荒流小说；「原文」与「原典实际」两栏是先秦两汉可核的内容 ——
          多数与小说设定并不一致。
        </span>
      </div>

      <div className="hh-toolbar">
        <div className="hh-seg" role="group" aria-label="齐聚">
          <span className="hh-progress">
            神煞 {lit.size}/12 宫
            <i>
              {BRANCHES.map((b) => (
                <em key={b} className={lit.has(b) ? 'on' : ''} />
              ))}
            </i>
          </span>
          <button
            type="button"
            onClick={() => {
              setLit(new Set(BRANCHES))
              triggerGathering()
            }}
            disabled={assembled}
          >
            十二齐聚
          </button>
          <button type="button" onClick={() => setLit(new Set())} disabled={!lit.size}>
            复位
          </button>
        </div>
      </div>

      <div className={`hh-stage ${gathering ? 'is-gathering' : ''}`}>
        <div className="hh-nebula hh-nebula-1" />
        <div className="hh-nebula hh-nebula-2" />

        {/* 十二道神煞光柱：齐聚时向阵眼收束 */}
        <span className="hh-beams" aria-hidden>
          {BRANCHES.map((b, i) => (
            <i
              key={b}
              className={lit.has(b) ? 'on' : ''}
              style={{ '--angle': `${i * 30}deg`, '--c': b === SKY_GATE.branch ? '#94a3b8' : ZUWU_BY_BRANCH[b].color }}
            />
          ))}
        </span>

        {/* 外盘十二宫 */}
        <div className="hh-plate">
          {BRANCHES.map((b, i) => {
            const z = b === SKY_GATE.branch ? SKY_GATE : ZUWU_BY_BRANCH[b]
            const isGate = b === SKY_GATE.branch
            return (
              <button
                key={b}
                type="button"
                className={`hh-node ${isGate ? 'is-gate' : ''} ${lit.has(b) ? 'is-lit' : ''} ${zuwuSel === b ? 'is-sel' : ''}`}
                style={{ '--angle': `${i * 30}deg`, '--c': isGate ? '#94a3b8' : z.color }}
                aria-label={`${z.name}，${b}位`}
                onClick={() => openZuwu(b)}
              >
                <span className="hh-node__branch">{b}</span>
                <span className="hh-node__name">{z.name}</span>
                <span className="hh-node__office">{isGate ? '虚位' : z.office}</span>
              </button>
            )
          })}
        </div>

        {gathering && (
          <span className="hh-pangu">
            <b>盘古</b>
            <em>十二都天神煞齐聚 · 真身凝现</em>
          </span>
        )}
      </div>

      <div className="hh-hud">
        <div className="hh-hud__star">
          {shownZuwu ? (
            <>
              <span className="hh-hud__dot" style={{ background: shownZuwu.color || '#94a3b8' }} />
              <b>{shownZuwu.name}</b>
              <span className="hh-hud__sub">
                {shownZuwu.branch}位 · {shownZuwu.title}
                {zoneInfo ? ` · 本宫星区 ${zoneInfo.count} 星（如 ${zoneInfo.sample}）` : ''}
              </span>
            </>
          ) : (
            <span className="hh-hud__sub">点十二宫任一祖巫，看它的司职、原典与阵法取用</span>
          )}
        </div>
        <div className="hh-hud__meta">
          <span>{lit.size === 12 ? '都天神煞齐聚 · 盘古真身凝现' : `已点亮 ${lit.size}/12 宫`}</span>
          <button type="button" onClick={closeCard} disabled={!cardOpen}>
            收档
          </button>
        </div>
      </div>

      {cardOpen && shownZuwu && (
        <div className="hh-modal" role="dialog" aria-modal="true" onClick={closeCard}>
          <div className="hh-card" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="hh-close" onClick={closeCard} aria-label="关闭">×</button>
            <div className="hh-card__head">
              <span className="hh-card__dot" style={{ background: shownZuwu.color || '#94a3b8' }} />
              <div>
                <h3>{shownZuwu.name}</h3>
                <span className="hh-card__sub">
                  {shownZuwu.branch}位 · {shownZuwu.title}
                </span>
              </div>
            </div>
            <dl className="hh-grid">
              <div>
                <dt>{shownZuwu.office ? '司职（小说设定）' : '性质'}</dt>
                <dd>{shownZuwu.office || shownZuwu.title}</dd>
              </div>
              <div>
                <dt>本宫星区</dt>
                <dd>{zoneInfo ? `${zoneInfo.count} 星（如 ${zoneInfo.sample}）` : '—'}</dd>
              </div>
            </dl>
            <p className="hh-card__note">形象：{shownZuwu.image}</p>
            <h4 className="hh-card__title">原典</h4>
            <blockquote className="hh-quote">{shownZuwu.quote}</blockquote>
            <p className="hh-lore">{shownZuwu.blurb}</p>
            {shownZuwu.reality && (
              <>
                <h4 className="hh-card__title">与原典的差别</h4>
                <p className="hh-reality">{shownZuwu.reality}</p>
              </>
            )}
            {shownZuwu.lore && <p className="hh-warn">大阵内的取用：{shownZuwu.lore}</p>}
            <p className="hh-keys">Esc 关闭</p>
          </div>
        </div>
      )}

      <div className="hh-foot">
        <span>祖巫 {ZUWU_LIST.length} 位 · 天门虚位 1 · 地支十二宫</span>
        <span>帝江居中为阵眼 · 戌位天门（共工触不周山处）虚置</span>
      </div>
    </section>
  )
}

export default DutianArray
