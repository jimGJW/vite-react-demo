/**
 * Trilogy · 遮天 · 完美三部曲文明谱（/trilogy）
 * ===============================================================
 * 仿 /zhen-war 的「洪荒文明体系」分层，但内容按辰东三部曲实际设定重造：
 *   十段纪元按**故事时间线**（圣墟补述的原初·诡异排在最前）；
 *   九档境界标尺是三书别名对照的推演刻度，不是原著数值；
 *   六层器物文明 = 仙道器物四阶 + 人道帝兵二阶，人物与天地格局单列；
 *   事件时差四类、6×5 活跃矩阵、八条演化关系实证、覆盖统计全部纯派生。
 *
 * 数据真源在 @components/Trilogy/（power / civilization / artifacts / eras），
 * 页面只消费不复制：所有计数、量级带、层名、公理、关系均取自真源。
 * ⚠️ 文明维度只作解读，**不参与任何战力 / 胜负 / 位阶计算**。
 */

import { useMemo, useState } from 'react'
import { Segmented } from 'antd'
import { Page, Section } from '@components/PageShell/index.jsx'
import BackButton from '@components/BackButton/index.jsx'
import {
  REALM_GRADES, REALM_LADDER, ERA_POWER_BAND, TRILOGY_SCALE, gradeOfPower, realmGrade,
} from '@components/Trilogy/power.js'
import {
  CIVILIZATION_LAYERS, CIVILIZATION_STAGES, CIVILIZATION_AXIOMS,
  CIVILIZATION_RELATIONS, CIVILIZATION_RELATION_KINDS, CHRONICLE_DRIFT,
  civilizationLayer, civilizationStageOfEra, civilizationOfEvent,
  civilizationMatrix, civilizationCoverage, civilizationRelationEvidence,
  civilizationHarmony,
} from '@components/Trilogy/civilization.js'
import { ARTIFACT_LIST, artifactById, SOURCE_ARTIFACT_IDS } from '@components/Trilogy/artifacts.js'
import {
  ARTIFACT_SETS, setsByRelation, setCapOf, setLayersOf, SET_SUMMARY,
} from '@components/Trilogy/sets.js'
import {
  TRILOGY_BOOKS, TRILOGY_ERAS, TRILOGY_FIGURES, WORLD_REALMS,
  CHRONICLE_EVENTS, figureById, realmById,
} from '@components/Trilogy/eras.js'
import './index.scss'

/** 顶部两轴筛选：部曲（叙述作品）与器物文明层。 */
const BOOK_OPTIONS = [
  { label: '全部三部曲', value: 'all' },
  ...TRILOGY_BOOKS.map((b) => ({ label: b.name, value: b.key })),
]
const LAYER_OPTIONS = [
  { label: '全部层', value: 'all' },
  ...CIVILIZATION_LAYERS.map((c) => ({ label: c.short, value: c.key })),
]

const bookName = (key) => TRILOGY_BOOKS.find((b) => b.key === key)?.name || ''

/** 页首标尺：6 个值全部取自 TRILOGY_SCALE，页面不写死数字。 */
function ScaleStrip() {
  return (
    <div className="tl-scale">
      {Object.values(TRILOGY_SCALE).map((item) => (
        <div className="tl-scale__item" key={item.key}>
          <span className="tl-scale__label">{item.label}</span>
          <b className="tl-scale__value">{item.value}</b>
        </div>
      ))}
      <div className="tl-scale__foot">
        标尺为本项目的推演刻度，原著并无数值；与洪荒体系共用天花板刻度仅为对齐量级，不表示两书战力可比。
      </div>
    </div>
  )
}

/** 单局事件卡：史量、编年、考据、时差解读一次给全。 */
function EventCard({ ev }) {
  const civ = civilizationOfEvent(ev, artifactById, { sourceIds: SOURCE_ARTIFACT_IDS })
  return (
    <article className="tl-event" style={{ '--tl-c': civ.accent }}>
      <header className="tl-event__head">
        <b>{ev.name}</b>
        <span className="tl-event__power" title="事件在文明史中的量级刻度（非人物实时战力）">史量 {ev.power}</span>
        <span className="tl-event__kind">{ev.kind}</span>
      </header>
      <p className="tl-event__chronicle">{ev.chronicle}</p>
      <p className="tl-event__literature">{ev.literature}</p>
      <div className="tl-event__civ" title={civ.hint}>
        文明 · <b>{civ.icon} {civ.label}</b> · {civ.note}
      </div>
      <div className="tl-event__civmeta">
        本期活跃层 {civ.activeLayers.length} · 本期器物 {civ.activeCount} · 越期 {civ.driftCount}
        （前史源器 {civ.sourceCount} / 非源 {civ.crossCount}） · 境界档 {civ.gradeKeys.length}
        {civ.unresolved ? ` · 未解析引用 ${civ.unresolved}` : ''}
      </div>
      <div className="tl-event__chips">
        {ev.figures.map((id) => (
          <span className="tl-chip is-figure" key={`f-${id}`} title="人物">{figureById(id)?.name || id}</span>
        ))}
        {ev.artifacts.map((id) => (
          <span className="tl-chip is-artifact" key={`a-${id}`} title="器物">{artifactById(id)?.name || id}</span>
        ))}
        {ev.realms.map((id) => (
          <span className="tl-chip is-realm" key={`r-${id}`} title="天地格局">{realmById(id)?.name || id}</span>
        ))}
      </div>
    </article>
  )
}

/** 纪元卡：标题 + 量级带 + 主线 + 可展开的事件谱。 */
function EraCard({ era, events, dimmed, open }) {
  const band = ERA_POWER_BAND[era.key]
  const stage = civilizationStageOfEra(era.key)
  return (
    <details className={`tl-era${dimmed ? ' is-dim' : ''}`} open={open}>
      <summary className="tl-era__summary">
        <span className="tl-era__order">{String(era.order).padStart(2, '0')}</span>
        <span className="tl-era__main">
          <b>{era.name}</b>
          <small>{era.period} · {bookName(era.book)} · {stage?.name}</small>
        </span>
        <span className="tl-era__band" title="来自 ERA_POWER_BAND，纪元本身不自带 min/max">{band?.label}</span>
        <span className="tl-era__count">{events.length} 局</span>
      </summary>
      <div className="tl-era__body">
        <p className="tl-era__tenet">{era.tenet}</p>
        <p className="tl-era__chronicle">{era.chronicle}</p>
        <p className="tl-era__literature">{era.literature}</p>
        <div className="tl-era__events">
          {events.map((ev) => <EventCard ev={ev} key={ev.id} />)}
        </div>
      </div>
    </details>
  )
}

/** 器物卡：文明层筛选时未命中变暗、命中高亮（与洪荒素材库同一交互）。 */
function ArtifactCard({ art, active, dimmed }) {
  const layer = civilizationLayer(art.layer)
  return (
    <article className={`tl-art${active ? ' is-active' : ''}${dimmed ? ' is-dim' : ''}`}>
      <header className="tl-art__head">
        <b>{art.name}</b>
        <span className="tl-art__power">{art.power}</span>
      </header>
      <div className="tl-art__tags">
        <span className="tl-art__layer">{layer?.name}</span>
        <span>{realmGrade(art.grade)?.name || art.grade}</span>
        <span>{bookName(art.book)}</span>
      </div>
      <p className="tl-art__desc">{art.desc}</p>
      <p className="tl-art__lit">{art.literature}</p>
      <div className="tl-art__meta">
        <span>源出 {TRILOGY_ERAS.find((e) => e.key === art.originEra)?.short}</span>
        <span>活跃 {art.activeEras.length} 纪</span>
        {art.figure ? <span>执掌 {figureById(art.figure)?.name || art.figure}</span> : null}
      </div>
    </article>
  )
}

/** 铸器契卡：成员 → 产物、增益封顶、事件实证与文明承载层一次给全。 */
function SetCard({ set: s, rel, active, dimmed, layers }) {
  const kind = CIVILIZATION_RELATION_KINDS[rel.kind]
  const cap = setCapOf(s)
  return (
    <article
      className={`tl-set${active ? ' is-active' : ''}${dimmed ? ' is-dim' : ''}`}
      style={{ '--tl-c': kind.color }}
    >
      <header className="tl-set__head">
        <b>{s.name}</b>
        <span className="tl-set__power" title="契对局面的增益量级，不等于产物在器物库里的战力">
          增益 {s.power}{cap !== null ? ` / 封顶 ${cap}` : ''}
        </span>
        <span className="tl-set__era">{TRILOGY_ERAS.find((e) => e.key === s.era)?.short}</span>
      </header>
      <div className="tl-set__flow">
        {s.requires.map((id) => (
          <span className="tl-chip is-artifact" key={`m-${id}`}>{artifactById(id)?.name || id}</span>
        ))}
        <span className="tl-set__arrow">→</span>
        <span className="tl-chip is-result">{s.result ? artifactById(s.result)?.name : '无独立产物'}</span>
      </div>
      <p className="tl-set__basis">{s.basis}</p>
      <p className="tl-set__chronicle">{s.chronicle}</p>
      <div className="tl-set__meta">
        <span>{kind.name}</span>
        <span>承载层 {layers.map((k) => civilizationLayer(k)?.short).filter(Boolean).join(' / ') || '—'}</span>
        <span>实证 {s.events.length} 局</span>
        <span title={s.literature}>考据</span>
      </div>
    </article>
  )
}

/** 6×5 活跃矩阵：格子的亮 / 暗由两份真源共同决定，守卫钉为严格等价。 */
function MatrixTable({ matrix }) {
  return (
    <div className="tl-matrix">
      <div className="tl-matrix__row is-head">
        <span className="tl-matrix__corner">器物层 ＼ 文明阶段</span>
        {CIVILIZATION_STAGES.map((s) => <span key={s.key}>{s.name}</span>)}
      </div>
      {matrix.map((row) => (
        <div className="tl-matrix__row" key={row.key}>
          <span className="tl-matrix__label">{row.name}</span>
          {row.cells.map((cell) => (
            <span
              className={`tl-matrix__cell${cell.active ? ' is-active' : ''}${cell.drift ? ' is-drift' : ''}`}
              key={cell.stage}
              title={`${row.name} × ${cell.stageName} · ${cell.active ? '活跃' : '未活跃'}${cell.drift ? ' · 前史器物落入后段' : ''}`}
            >
              {cell.active ? '●' : '·'}
            </span>
          ))}
        </div>
      ))}
      <p className="tl-matrix__note">
        亮格 = 该器物层在文明阶段活跃，须由两份真源（层 activeStages 与阶段 layers）共同确认，守卫钉为严格双向等价。
        带标记的暗格是「该层曾在前段活跃、本阶段却不活跃」的时差位，恒不计为活跃。
      </p>
    </div>
  )
}

/** 主页面。 */
export default function Trilogy() {
  const [book, setBook] = useState('all')
  const [layerFilter, setLayerFilter] = useState('all')

  // 覆盖统计与矩阵只依赖静态真源，一次算完；页面所有计数都从这里取。
  const coverage = useMemo(() => civilizationCoverage({
    artifacts: ARTIFACT_LIST, events: CHRONICLE_EVENTS, figures: TRILOGY_FIGURES,
    eras: TRILOGY_ERAS, sets: ARTIFACT_SETS, resolve: artifactById,
    sourceIds: SOURCE_ARTIFACT_IDS,
  }), [])
  const matrix = useMemo(() => civilizationMatrix(), [])
  const relations = useMemo(() => CIVILIZATION_RELATIONS.map((rel) => ({
    rel,
    evidence: civilizationRelationEvidence(rel, { events: CHRONICLE_EVENTS, resolve: artifactById }),
  })), [])
  const harmony = useMemo(() => civilizationHarmony(ARTIFACT_LIST), [])
  const setLayersMap = useMemo(() => new Map(
    ARTIFACT_SETS.map((s) => [s.id, setLayersOf(s, artifactById)]),
  ), [])

  const visibleEraKeys = useMemo(() => new Set(
    TRILOGY_ERAS.filter((e) => book === 'all' || e.book === book).map((e) => e.key),
  ), [book])
  const visibleEvents = useMemo(() => CHRONICLE_EVENTS.filter((ev) => (
    visibleEraKeys.has(ev.era)
    && (layerFilter === 'all' || ev.artifacts.some((id) => artifactById(id)?.layer === layerFilter))
  )), [visibleEraKeys, layerFilter])

  const eventsByEraKey = useMemo(() => {
    const map = Object.fromEntries(TRILOGY_ERAS.map((e) => [e.key, []]))
    for (const ev of visibleEvents) map[ev.era].push(ev)
    return map
  }, [visibleEvents])

  // 默认展开「当前筛选下第一段有事件的纪元」。旧写法恒展开第 1 段，
  // 切到《遮天》/《圣墟》或按层筛选时，唯一展开的卡反而是灰卡。
  const firstVisibleEraKey = useMemo(() => (
    TRILOGY_ERAS.find((e) => visibleEraKeys.has(e.key) && eventsByEraKey[e.key].length > 0)?.key || ''
  ), [visibleEraKeys, eventsByEraKey])

  return (
    <Page
      className="tl-page"
      eyebrow="辰东 · 遮天三部曲"
      title="遮天 · 完美三部曲文明谱"
      subtitle={`${TRILOGY_ERAS.length} 段纪元 · ${CHRONICLE_EVENTS.length} 局事件 · ${ARTIFACT_LIST.length} 件器物 · ${CIVILIZATION_LAYERS.length} 层器物文明 · ${REALM_GRADES.length} 档境界标尺`}
      accent="violet"
      actions={<BackButton />}
    >
      <Section
        title="体系标尺"
        desc="九档境界理论极限与十段纪元量级带是两套口径：前者定位阶，后者定位事件在文明史中的量级，不可互代。"
      >
        <ScaleStrip />
        <div className="tl-filters">
          <div className="tl-filters__row">
            <span className="tl-filters__label">叙述作品</span>
            <Segmented value={book} onChange={setBook} options={BOOK_OPTIONS} />
          </div>
          <div className="tl-filters__row">
            <span className="tl-filters__label">文明层</span>
            <Segmented value={layerFilter} onChange={setLayerFilter} options={LAYER_OPTIONS} />
            <span className="tl-filters__hint">
              共 {CIVILIZATION_LAYERS.length} 层 / 命中 {visibleEvents.length} 局事件
            </span>
          </div>
        </div>
      </Section>

      <Section
        title={`纪元谱 · ${TRILOGY_ERAS.length} 段主要纪元`}
        desc="按故事时间线排序，不是阅读顺序：圣墟补述的原初·诡异在时间线最前，故 shengxu 同时出现在首尾。点击纪元展开该段事件谱。"
        extra={<span className="tl-count">本期可见 {visibleEvents.length} / {CHRONICLE_EVENTS.length} 局</span>}
      >
        <div className="tl-eras">
          {TRILOGY_ERAS.map((era) => (
            <EraCard
              key={`${era.key}-${firstVisibleEraKey}`}
              era={era}
              events={eventsByEraKey[era.key]}
              dimmed={!visibleEraKeys.has(era.key) || eventsByEraKey[era.key].length === 0}
              open={era.key === firstVisibleEraKey}
            />
          ))}
        </div>
      </Section>

      <Section
        title={`境界战力 · ${REALM_GRADES.length} 档标尺`}
        desc="三书名称不同、生命层次相同。大帝 ≈ 完美至尊、红尘仙 ≈ 真仙、仙帝 = 路尽级，是本标尺的对照公理。"
      >
        <div className="tl-grades">
          {REALM_GRADES.map((g) => (
            <article className="tl-grade" key={g.key}>
              <header>
                <span className="tl-grade__order">{String(g.order).padStart(2, '0')}</span>
                <b>{g.name}</b>
                <em>{g.floor} – {g.ceiling}</em>
              </header>
              <div className="tl-grade__aliases">
                {TRILOGY_BOOKS.map((b) => (
                  <p key={b.key}><span>{b.name}</span>{g.aliases[b.key]}</p>
                ))}
              </div>
              <p className="tl-grade__tenet">{g.tenet}</p>
            </article>
          ))}
        </div>
        <h3 className="tl-sub">《完美世界》晋阶链 · {REALM_LADDER.length} 步</h3>
        <div className="tl-ladder">
          {REALM_LADDER.map((step, i) => (
            <span className="tl-ladder__step" key={step.key} title={`${REALM_GRADES.find((g) => g.key === step.grade)?.name} 档`}>
              <em>{i + 1}</em>{step.name}
            </span>
          ))}
        </div>
        <p className="tl-note">
          阶梯每步的档位由 REALM_GRADES 派生，档位非递减；{REALM_LADDER.length} 步里最低 {gradeOfPower(REALM_GRADES[0].ceiling)?.name}、最高 {gradeOfPower(REALM_GRADES[REALM_GRADES.length - 1].ceiling)?.name}。
        </p>
        <h3 className="tl-sub">文明公理 · {CIVILIZATION_AXIOMS.length} 条</h3>
        <div className="tl-axioms">
          {CIVILIZATION_AXIOMS.map((a) => (
            <article className="tl-axiom" key={a.key}>
              <span className="tl-axiom__icon">{a.icon}</span>
              <p>{a.text}</p>
              <small>守卫 · {a.guard}</small>
            </article>
          ))}
        </div>
      </Section>

      <Section
        title={`器物文明 · ${CIVILIZATION_LAYERS.length} 层`}
        desc="仙道器物四阶 + 人道帝兵二阶。人物与天地格局不进器物层；库内排列顺序即文明位阶，同层按战力降序。"
        extra={<span className="tl-count">{harmony.label} · {harmony.note}</span>}
      >
        <div className="tl-layers">
          {CIVILIZATION_LAYERS.map((c) => (
            <article className={`tl-layer${layerFilter === c.key ? ' is-active' : ''}${layerFilter !== 'all' && layerFilter !== c.key ? ' is-dim' : ''}`} key={c.key}>
              <header>
                <span className="tl-layer__order">{String(c.order).padStart(2, '0')}</span>
                <b>{c.name}</b>
                <em>上限 {c.ceiling} · {coverage.byLayer[c.key]} 件</em>
              </header>
              <p>{c.tenet}</p>
              <small>{c.legacy}</small>
              <div className="tl-layer__meta">活跃阶段 {c.activeStages.length} / {CIVILIZATION_STAGES.length}</div>
            </article>
          ))}
        </div>
        <h3 className="tl-sub">器物库 · {ARTIFACT_LIST.length} 件（选中层高亮，未选中变暗）</h3>
        <div className="tl-arts">
          {ARTIFACT_LIST.map((art) => (
            <ArtifactCard
              key={art.id}
              art={art}
              active={layerFilter === art.layer}
              dimmed={layerFilter !== 'all' && layerFilter !== art.layer}
            />
          ))}
        </div>
        <h3 className="tl-sub">天地格局 · {WORLD_REALMS.length} 处（世界载体，不计入六层器物）</h3>
        <div className="tl-realms">
          {WORLD_REALMS.map((r) => (
            <span className="tl-realm" key={r.id} title={r.note}>
              <b>{r.name}</b><small>{r.kind} · {TRILOGY_ERAS.find((e) => e.key === r.era)?.short}</small>
            </span>
          ))}
        </div>
      </Section>

      <Section
        title={`铸器契谱 · ${SET_SUMMARY.total} 式`}
        desc="器物如何成为器物：每式契挂在一条层间演化边上，成员与产物取自器物库，事件谱给出实证；返本契的增益严守目标层理论极限 80% 封顶。契 power 是增益量级，不等于产物在器物库里的战力。"
        extra={<span className="tl-count">覆盖 {coverage.setArtifactCoverage} / {ARTIFACT_LIST.length} 件 · {coverage.setEvidenceTotal} 条实证</span>}
      >
        <div className="tl-sets">
          {CIVILIZATION_RELATIONS.map((rel) => {
            const group = setsByRelation(rel.key)
            const kind = CIVILIZATION_RELATION_KINDS[rel.kind]
            return (
              <div className="tl-sets__group" key={rel.key} style={{ '--tl-c': kind.color }}>
                <header className="tl-sets__group-head">
                  <b>{civilizationLayer(rel.from)?.short} → {civilizationLayer(rel.to)?.short}</b>
                  <span>{kind.name} · {rel.name}</span>
                  <em>{group.length} 式</em>
                </header>
                <div className="tl-sets__list">
                  {group.map((s) => {
                    const layers = setLayersMap.get(s.id) || []
                    const active = layerFilter !== 'all' && layers.includes(layerFilter)
                    return (
                      <SetCard
                        key={s.id}
                        set={s}
                        rel={rel}
                        layers={layers}
                        active={active}
                        dimmed={layerFilter !== 'all' && !active}
                      />
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
        <p className="tl-note">
          契谱与器物库共用同一文明层筛选：{SET_SUMMARY.total} 式覆盖 {SET_SUMMARY.relationCount} 条演化边、{SET_SUMMARY.artifactCount} 件器物，{SET_SUMMARY.evidenceTotal} 条事件实证；选中层高亮、未命中变暗。
        </p>
      </Section>

      <Section
        title="文明对读"
        desc="器物层 × 文明阶段的活跃矩阵、层间演化关系的事件实证，以及事件时差与人物境界分布。全部纯派生，只读真源，不参与任何战力或胜负计算。"
      >
        <h3 className="tl-sub">活跃矩阵 · {coverage.matrixActive} 格</h3>
        <MatrixTable matrix={matrix} />
        <h3 className="tl-sub">层间演化 · {relations.length} 条 / {coverage.relations.totalEvidence} 条实证</h3>
        <div className="tl-relations">
          {relations.map(({ rel, evidence }) => {
            const kind = CIVILIZATION_RELATION_KINDS[rel.kind]
            const from = CIVILIZATION_LAYERS.find((c) => c.key === rel.from)
            const to = CIVILIZATION_LAYERS.find((c) => c.key === rel.to)
            return (
              <article className="tl-relation" key={rel.key} style={{ '--tl-c': kind.color }}>
                <header>
                  <span className="tl-relation__kind">{kind.name}</span>
                  <b>{from?.short} → {to?.short}</b>
                  <em>{rel.name}</em>
                </header>
                <p>{rel.basis}</p>
                <div className="tl-relation__meta">
                  同局共现 {evidence.cooccurrence.length} · 同阶段活跃 {evidence.sharedStages.length} · 实证合计 {evidence.count}
                  {evidence.cap !== null ? ` · 返本封顶 ${evidence.cap}` : ''}
                </div>
              </article>
            )
          })}
        </div>
        <h3 className="tl-sub">事件时差 · {Object.keys(CHRONICLE_DRIFT).length} 类</h3>
        <div className="tl-drifts">
          {Object.values(CHRONICLE_DRIFT).map((d) => (
            <div className="tl-drift" key={d.key} style={{ '--tl-c': d.accent }} title={d.hint}>
              <span>{d.icon} {d.label}</span>
              <b>{coverage.drifts[d.key]}</b>
              <small>{d.hint}</small>
            </div>
          ))}
        </div>
        <h3 className="tl-sub">覆盖统计 · 全部真源派生</h3>
        <div className="tl-coverage">
          <div className="tl-coverage__group">
            <b>事件逐阶段</b>
            {CIVILIZATION_STAGES.map((s) => <span key={s.key}>{s.name} {coverage.byStage[s.key]}</span>)}
          </div>
          <div className="tl-coverage__group">
            <b>事件逐部曲</b>
            {TRILOGY_BOOKS.map((b) => <span key={b.key}>{b.name} {coverage.byBook[b.key]}</span>)}
          </div>
          <div className="tl-coverage__group">
            <b>人物境界分布</b>
            {REALM_GRADES.map((g) => <span key={g.key}>{g.name} {coverage.byGrade[g.key]}</span>)}
          </div>
          <div className="tl-coverage__group">
            <b>体系规模</b>
            <span>器物 {coverage.artifactTotal}</span><span>事件 {coverage.eventTotal}</span>
            <span>人物 {coverage.figureTotal}</span><span>境界阶梯 {coverage.ladderTotal}</span>
            <span>纪元量级带 {coverage.bandTotal}</span><span>源器豁免 {coverage.sourceTotal}</span>
            <span>演化边 {coverage.relations.totalEdges}</span><span>有实证 {coverage.relations.evidencedEdges}</span>
            <span>引用解析 {coverage.unresolvedTotal === 0 ? '100%' : `${coverage.unresolvedTotal} 悬空`}</span>
            <span>铸器契 {coverage.setTotal}</span><span>契实证 {coverage.setEvidenceTotal}</span>
            <span>契覆盖器物 {coverage.setArtifactCoverage}</span>
          </div>
        </div>
      </Section>

      <Section title="体系边界" desc="这一页是设定整理与结构推演，不是战力排行榜。">
        <div className="tl-footnote">
          <p>① 原著从未给出数值战力，本页所有 power 与量级带都是为跨书对读而设的推演刻度；与洪荒体系共用 1288 天花板只表示刻度对齐，两书人物 / 器物战力不可直接比较。</p>
          <p>② 事件 power 是文明史量级刻度，人物与器物位阶是另一套口径；境界档、器物层、事件带三者互不代入。</p>
          <p>③ 时间线按故事内先后排列。《圣墟》既是最后一部，也补述了最早的原初·诡异前史，故在纪元谱首尾各占一段，不是排序错误。</p>
          <p>④ 文明派生（时差、矩阵、实证、覆盖统计）全部纯函数、只读入参，不改写任何数据，也不参与战力、胜负与位阶。</p>
        </div>
      </Section>
    </Page>
  )
}
