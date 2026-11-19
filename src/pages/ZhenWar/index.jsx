/**
 * ZhenWar · 洪荒战场（双空间拖拽 · 同空间融合 / 跨空间对比）
 * ===============================================================
 * 玩法：上方全宽素材库选阵法 / 压阵之物，拖入「空间甲」「空间乙」两个独立空间。
 *  - 同一空间内的多座阵法自动互相融合（取长 + 协同），法宝只压本空间的阵法；
 *  - 两个空间之间自动对比（六维对照 + 对抗胜负 + 推演依据）；
 *  - 空间内的阵卡 / 法宝 chip 也可直接拖到另一空间（全局唯一，移动而非复制）。
 * 法宝须「对应 / 适配」本阵方能发挥；五行标「全」者五行俱全、与任一单五行相合。
 * 开天三宝配十二都天大阵可「反本归元」，一宝成斧影虚体、二宝半凝、三宝齐成
 * 开天实体——巫妖死敌在此特例下不作互斥。类目 / 素材唯一真源在 treasureList.js，
 * 两个空间的状态合并为单一 state，跨空间移动在同一次更新里原子完成。
 * 引擎与数据见 @components/Honghuang/zhenWar-data.js（推演设定，非史实战力榜）。
 */

import { useMemo, useState } from 'react'
import { Button, Input, Popover, Segmented } from 'antd'
import { ZHEN_SEQUENCE, ZHEN_NOVEL, ZHEN_HONGHUANG } from '@components/Honghuang/zhenList.js'
import {
  ATTR_META, confront, power, WAR_SCENARIOS, EVENT_ERAS, resolveZhen, anchorZhen, treasureFit, buildSpaceEntity,
  TREASURE_SETS, SYNERGY_RULES,
} from '@components/Honghuang/zhenWar-data.js'
import { TREASURE_LIST, treasureById, MATERIAL_GROUPS, EXCLUSIVE_GROUPS, groupOf, KAITIAN_SOURCE_IDS } from '@components/Honghuang/treasureList.js'
import { ERA_POWER_BAND, eraBandLabel } from '@components/Honghuang/gradePower.js'
import {
  CIVILIZATION_TIERS, CIVILIZATION_STAGES, CIVILIZATION_AXIOMS, CIVILIZATION_SCALE,
  CIVILIZATION_RELATIONS, CIVILIZATION_RELATION_KINDS, CIVILIZATION_DRIFT,
  CIVILIZATION_INSTITUTION_DRIFT,
  CIVILIZATION_FORMATION_INSTITUTIONS, CIVILIZATION_FORMATION_SCHOOLS,
  CIVILIZATION_FORMATION_GROUPS,
  civilizationOf, civilizationTier, civilizationStage, civilizationLayersOfStage,
  civilizationLabel, civilizationHarmony, civilizationOfSet, civilizationSetLayers,
  civilizationMatrix, civilizationOfScenario, civilizationCoverage,
  civilizationOfFormation, civilizationSpaceProfile, civilizationStageTransitions,
} from '@components/Honghuang/civilization.js'
import { Page, Section } from '@components/PageShell/index.jsx'
import BackButton from '@components/BackButton/index.jsx'
import { NewMark } from '@components/Changelog/NewMark.jsx'
import { useI18n } from '@i18n/index.js'
import './index.scss'

/** 阵法三组合一：文明谱系统计与阵法卡标签共用同一份清单。 */
const ALL_FORMATIONS = [...ZHEN_SEQUENCE, ...ZHEN_NOVEL, ...ZHEN_HONGHUANG]

const SIDE_COLOR = { A: '#5b7cff', B: '#ef6aa0' }
const SIDE_NAME = { A: '空间甲', B: '空间乙' }
const SIDE_ROLE = { A: '甲方 · 攻', B: '乙方 · 守' }
const DEFAULT_A = { zhens: ['/zhen-xingdou'], treasures: ['hundunzhong'] }
// 默认乙空间为「十二都天 ＋ 都天神煞旗」，即都天阵基（85 档），远超星斗（70 档）；
// 完整盘古斧组合（90 档）需另行装配，不在此默认出现。
const DEFAULT_B = { zhens: ['/zhen-dutian'], treasures: ['dutianqi'] }

/**
 * 压阵之类目：唯一真源在 treasureList.js 的 MATERIAL_GROUPS。
 * 至宝按「混沌 / 功德 / 先天」拆开，灵宝按品第，灵根按品级，
 * 海外仙岛与洞天祖庭另立两类——类目放数据层，单测可钉住「每件素材都有类目」。
 */
const TREASURE_GROUPS = MATERIAL_GROUPS

/**
 * 洪荒事件谱分组：预设战役与洪荒事件是同一件事，故分组直接由 EVENT_ERAS
 * （纪元唯一真源）派生，每局的 event.era 决定它落在哪一段纪元时间轴。
 * 不再另立「玩法分组」表，避免两套分组各自漂移。
 */
const SCENARIO_GROUPS = EVENT_ERAS.map((era) => ({
  key: era.key,
  icon: era.icon,
  title: era.name,
  hint: era.note,
  band: eraBandLabel(era.key),
  // 文明阶段与活跃器物层同出 civilization.js，不在页面另写一份纪元说明
  stage: civilizationStage(era.key)?.stage || '',
  layers: civilizationLayersOfStage(era.key).map((c) => c.name),
  ids: WAR_SCENARIOS.filter((sc) => sc.event.era === era.key).map((sc) => sc.id),
}))

/** 品级 → 配色类名。 */
const GRADE_CLASS = {
  混沌: 'hundun', 至宝: 'zhbao', gongde: 'gongde', 极品: 'jipin', 后天至宝: 'houtian-zhibao', 上品: 'shangpin',
  中品: 'zhongpin', 下品: 'xiapin', 灵根: 'linggen', xiandao: 'xiandao',
  上品后天: 'houtian-shang', 中品后天: 'houtian-zhong', 下品后天: 'houtian-xia',
}
/** 互斥共融态 → 配色类名。 */
const SYN_GRADE_CLASS = {
  至宝共融: 'ron', 圆融无碍: 'ron', 本源归元: 'guiyuan', 反本归元: 'guiyuan', 无相冲: 'none',
  小有龃龉: 'xiaochong', 宝气相冲: 'chong', 死敌相冲: 'sidi',
}

/** 合成契涉及的素材 id（兼容必备 requires 与任选 anyOf）。 */
const setMembers = (s) => [...(s.requires || []), ...(s.anyOf || [])]
/** 合成契配方文案：优先用数据里写明的 recipe。 */
const setRecipe = (s) => s.recipe || [
  ...(s.requires || []).map((id) => treasureById(id)?.name || id),
  ...(s.zhens || []).map((to) => resolveZhen(to)?.title || to),
].join(' ＋ ')

/** 单个合成契的详情（用于素材卡「契」标签的悬浮 Popover 内容）。 */
function SetPopoverContent({ set }) {
  return (
    <div className="zw-setpop" style={{ '--c': set.accent }}>
      <div className="zw-setpop__head">
        <span aria-hidden>{set.symbol}</span>
        <b>{set.name}</b>
        <em>+{set.power}</em>
      </div>
      <span className="zw-setpop__grade">{set.grade}</span>
      <div className="zw-setpop__recipe">配方：{setRecipe(set)}</div>
      <p className="zw-setpop__basis">{set.basis}</p>
      <span className="zw-setpop__src">依据：{set.literature}</span>
    </div>
  )
}

/** 把 id 列表解析为法宝 / 灵根配置（滤除无效）。 */
const trObjs = (ids) => (ids || []).map(treasureById).filter(Boolean)

/** 法宝对某组阵的适配综述（共鸣 / 适配 / 不合 计数）。 */
function fitSummary(tr, zhens) {
  let resonant = 0
  let fit = 0
  let misfit = 0
  for (const z of zhens) {
    const lv = treasureFit(z, tr).level
    if (lv === 'resonant') resonant += 1
    else if (lv === 'fit') fit += 1
    else misfit += 1
  }
  return { resonant, fit, misfit }
}

/** 解析拖拽负载：{type:'zhen'|'treasure', id, from?}。 */
function readDrag(e) {
  try {
    return JSON.parse(e.dataTransfer.getData('text/plain'))
  } catch {
    return null
  }
}

/** 拖拽起始：from 标记来源空间，供落点做「移动」而非复制。 */
function beginDrag(e, type, id, from) {
  e.dataTransfer.setData('text/plain', JSON.stringify({ type, id, from }))
  e.dataTransfer.effectAllowed = 'copyMove'
}

/**
 * 统一按钮：全页一律用 antd Button，交互态 / 焦点态 / 圆角由 antd 主题负责。
 * variant 仅用于挂 className 做「甲乙配色 / 类目 chip / 纯图标」等微调。
 */
function Btn({ variant = 'ghost', size = 'md', icon, children, active = false, className = '', ...rest }) {
  const type = variant === 'icon' ? 'text' : (active || variant === 'primary' ? 'primary' : 'default')
  return (
    <Button
      type={type}
      danger={variant === 'danger'}
      size={size === 'sm' ? 'small' : 'middle'}
      icon={icon != null ? <span className="zw-btn__icon" aria-hidden>{icon}</span> : undefined}
      className={`zw-btn zw-btn--${variant}${active ? ' is-active' : ''}${className ? ' ' + className : ''}`}
      {...rest}
    >{children}</Button>
  )
}

/* ============================ 洪荒文明谱系 ============================ */

/**
 * 体系总纲：4 条文明公理 + 6 层器物阶梯 + 5 段文明时间轴。
 * 数据唯一真源在 civilization.js；件数 / 峰值 / 事件数 / 量级带全部渲染时派生，
 * 不写死计数。默认收起，只留一行折叠条，避免资料区挤占首屏。
 */
function CivilizationPanel({ civFilter, onCivFilter, onJump }) {
  const [open, setOpen] = useState(false)
  const tiers = useMemo(() => CIVILIZATION_TIERS.map((c) => {
    const items = TREASURE_LIST.filter((tr) => civilizationOf(tr) === c.key)
    return {
      ...c,
      items,
      peak: items.length ? Math.max(...items.map((tr) => tr.power)) : 0,
      exemplars: [...items].sort((a, b) => b.power - a.power).slice(0, 3),
      originName: EVENT_ERAS.find((e) => e.key === c.originEra)?.name || c.originEra,
      activeNames: c.activeEras.map((k) => EVENT_ERAS.find((e) => e.key === k)?.name || k),
    }
  }), [])
  const stages = useMemo(() => CIVILIZATION_STAGES.map((s) => ({
    ...s,
    band: ERA_POWER_BAND[s.key],
    bandLabel: eraBandLabel(s.key),
    accent: EVENT_ERAS.find((e) => e.key === s.key)?.accent || '#5b7cff',
    count: WAR_SCENARIOS.filter((sc) => sc.event.era === s.key).length,
    layerNames: civilizationLayersOfStage(s.key).map((c) => c.name),
  })), [])
  const coverage = useMemo(() => civilizationCoverage({
    treasures: TREASURE_LIST, sets: TREASURE_SETS, scenarios: WAR_SCENARIOS,
    formations: ALL_FORMATIONS, resolve: treasureById, resolveZhen, sourceIds: KAITIAN_SOURCE_IDS,
  }), [])
  const relations = useMemo(() => CIVILIZATION_RELATIONS.map((r) => ({
    ...r,
    kindMeta: CIVILIZATION_RELATION_KINDS[r.kind],
    fromTier: civilizationTier(r.from),
    toTier: civilizationTier(r.to),
    evidence: coverage.relations.edges.find((e) => e.key === r.key),
  })), [coverage])
  const matrix = useMemo(() => civilizationMatrix(), [])
  const formations = useMemo(() => Object.values(CIVILIZATION_FORMATION_INSTITUTIONS).map((inst) => ({
    ...inst,
    stageName: civilizationStage(inst.era)?.name || inst.era,
    items: ALL_FORMATIONS.map((z) => civilizationOfFormation(z)).filter((x) => x && x.institution === inst.key),
  })), [])
  const filterName = civFilter === 'all' ? '' : civilizationTier(civFilter)?.name || ''

  return (
    <Section
      className={`page-card zw-civ${open ? ' is-open' : ''}`}
      title="洪荒文明谱系"
      desc={`器物按 ${CIVILIZATION_TIERS.length} 层文明层级排布（宝之三阶 ＞ 地之三属），洪荒史按 ${CIVILIZATION_STAGES.length} 段文明阶段演进；${CIVILIZATION_AXIOMS.length} 条公理写明文明层级、纪元量级、返本封顶与同档异材，「道之力 ＞ 族之力 ＞ 制之力」——量级随文明由力入制而降，文明贡献反而递增。${CIVILIZATION_RELATIONS.length} 条层间演化关系与 ${CIVILIZATION_TIERS.length}×${CIVILIZATION_STAGES.length} 活跃矩阵把静态阶梯补成有来路的谱系；${Object.keys(CIVILIZATION_DRIFT).length} 类文明时差解释事件阵容与纪元的错位；${ALL_FORMATIONS.length} 座阵法按制度三型归入文明阶段与器物层，${CIVILIZATION_RELATIONS.length} 条演化边逐条列出体系内实证（契 / 事件 / 同纪共现 / 发生学），不再留纯文案的空叙事。点任一器物层即可按文明筛选素材库、阵法与契谱——${ALL_FORMATIONS.length} 座阵法按所依托的器物层一并联动；空间文明构成与事件时差同样纳入阵法归属，纯阵法局不再被误判为「无文明维度」。事件另起「制度时差」一轴：${WAR_SCENARIOS.length} 局全部布有阵法，按所用制度型的发生纪元判为本期制度 / 前史追认 / 前制沿用 / 多制并用，与器物时差正交；契谱按「成员素材层 ∪ 阵法依托层」的承载口径联动筛选。文明维度只作推演说明，不参与战力与胜负。`}
    >
      <div className="zw-civ__bar">
        <Btn
          variant="soft" size="md"
          icon={open ? '▲' : '▼'}
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          title="展开 / 收起文明谱系"
        >
          {open ? '收起文明谱系' : `展开 ${CIVILIZATION_TIERS.length} 层器物文明 · ${CIVILIZATION_STAGES.length} 段文明阶段 · ${CIVILIZATION_AXIOMS.length} 条公理`}
        </Btn>
        <span className="zw-civ__barmeta">文明层级：混沌至宝 ＞ 先天至宝 ＞ 后天功德至宝</span>
        {filterName && (
          <Btn
            variant="chip" size="sm" active
            onClick={() => onCivFilter('all')}
            title="清除文明层筛选，恢复全体系"
          >已筛选 · {filterName} ✕</Btn>
        )}
        <span className="zw-civ__barhint">点器物层可筛选素材与契 · 默认收起</span>
      </div>

      {open && (
        <>
          <div className="zw-civ__axioms">
            {CIVILIZATION_AXIOMS.map((a) => (
              <div className="zw-civ__axiom" key={a.key}>
                <span className="zw-civ__axiom-icon" aria-hidden>{a.icon}</span>
                <div className="zw-civ__axiom-body">
                  <b>{a.title}</b>
                  <p>{a.text}</p>
                  <span className="zw-civ__axiom-basis">执行点 · {a.basis}</span>
                  <span className="zw-civ__axiom-guard">守卫 · {a.guard}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="zw-civ__scale" aria-label="文明标尺">
            <span className="zw-civ__scale-title">文明标尺 · 全部取自 gradePower.js 唯一真源</span>
            <span className="zw-civ__scale-chip" title="下级拼凑 / 返本归元成上级的合算战力上限">返本封顶 <b>{CIVILIZATION_SCALE.reunionCap}</b></span>
            <span className="zw-civ__scale-chip" title="盘古斧为开天之器、不在混沌灵宝品第内，属独立顶峰">开天之器 <b>{CIVILIZATION_SCALE.panguAxe}</b></span>
            <span className="zw-civ__scale-chip" title="混沌纪事件层下限，亦为混沌三宝本体标定">道之力下限 <b>{CIVILIZATION_SCALE.hundunFloor}</b></span>
            <span className="zw-civ__scale-chip" title="人族纪量级带上限">制之力上限 <b>{CIVILIZATION_SCALE.renzuCeil}</b></span>
            <span className="zw-civ__scale-chip" title="龙汉 / 巫妖 / 封神三段量级带上限">族之力上限 <b>{CIVILIZATION_SCALE.midCeil}</b></span>
          </div>

          <div className="zw-civ__sect">器物文明 · {CIVILIZATION_TIERS.length} 层阶梯（按文明层级降序）</div>
          <div className="zw-civ__tiers">
            {tiers.map((c) => (
              <div
                className={`zw-civ__tier zw-civ__tier--${c.band}${civFilter === c.key ? ' is-picked' : ''}${civFilter !== 'all' && civFilter !== c.key ? ' is-dim' : ''}`}
                key={c.key}
                style={{ '--c': c.accent }}
                role="button"
                tabIndex={0}
                aria-pressed={civFilter === c.key}
                title={`按「${c.name}」筛选素材库与合成契谱（再点一次取消）`}
                onClick={() => { onCivFilter(civFilter === c.key ? 'all' : c.key); onJump() }}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onCivFilter(civFilter === c.key ? 'all' : c.key); onJump() } }}
              >
                <div className="zw-civ__tier-head">
                  <span className="zw-civ__tier-no">{String(c.order).padStart(2, '0')}</span>
                  <span className="zw-civ__tier-icon" aria-hidden>{c.icon}</span>
                  <b>{c.name}</b>
                  <span className="zw-civ__tier-band">{c.band === 'treasure' ? '宝之三阶' : '地之三属'}</span>
                  <span className="zw-civ__tier-count">{c.items.length} 件</span>
                </div>
                <p className="zw-civ__tier-tenet">{c.tenet}</p>
                <span className="zw-civ__tier-limit">理论极限 <b>{c.limit}</b> · 实际峰值 {c.peak} <em>{c.limitNote}</em></span>
                <span className="zw-civ__tier-eras">发生 {c.originName} · 活跃 {c.activeNames.join(' / ')}</span>
                <span className="zw-civ__tier-legacy">文明遗产 · {c.legacy}</span>
                <span className="zw-civ__tier-exemplars">代表 · {c.exemplars.map((x) => x.name).join(' / ')}</span>
                <span className="zw-civ__tier-lit">{c.literature}</span>
              </div>
            ))}
          </div>

          <div className="zw-civ__sect">
            层间演化 · {CIVILIZATION_RELATIONS.length} 条关系（散化 / 演化 / 返本 / 相济）
            <span className="zw-civ__sect-note">实证边 {coverage.relations.evidencedEdges}/{coverage.relations.totalEdges} · 共 {coverage.relations.totalEvidence} 条体系内实证 · 零空叙事</span>
          </div>
          <div className="zw-civ__relations">
            {relations.map((r) => (
              <div className="zw-civ__rel" key={r.key} style={{ '--c': r.kindMeta.accent }}>
                <span className="zw-civ__rel-kind">{r.kindMeta.icon} {r.kindMeta.name}</span>
                <span className="zw-civ__rel-path">{r.fromTier.icon} {r.fromTier.name} <em>→</em> {r.toTier.icon} {r.toTier.name}</span>
                <b>{r.title}</b>
                <p>{r.note}</p>
                <span
                  className="zw-civ__rel-evidence"
                  title={`契 ${r.evidence?.sets.join(' / ') || '—'}｜事件 ${r.evidence?.scenarios.join(' / ') || '—'}｜同纪共现 ${r.evidence?.coActive.join(' / ') || '—'}｜发生学 ${r.evidence?.origin.join(' / ') || '—'}`}
                >
                  体系实证 <b>{r.evidence?.total ?? 0}</b> 条 · {r.evidence?.note}
                </span>
                <span className="zw-civ__rel-basis">依据 · {r.basis}</span>
              </div>
            ))}
          </div>

          <div className="zw-civ__sect">器物层 × 文明阶段 · 活跃矩阵（● 本期活跃）</div>
          <div className="zw-civ__matrix-wrap">
            <table className="zw-civ__matrix">
              <thead>
                <tr>
                  <th scope="col">器物层</th>
                  {CIVILIZATION_STAGES.map((s) => <th scope="col" key={s.key}>{s.name}</th>)}
                </tr>
              </thead>
              <tbody>
                {matrix.map((r) => (
                  <tr key={r.key}>
                    <th scope="row" style={{ '--c': r.accent }}>{r.icon} {r.name}</th>
                    {r.cells.map((cell) => (
                      <td
                        key={cell.era}
                        className={`zw-civ__cell${cell.active ? ' is-active' : ''}`}
                        title={`${r.name} × ${cell.eraName}：${cell.active ? '本期活跃层' : cell.drift ? '两份真源不一致' : '非活跃'}`}
                      >{cell.active ? '●' : cell.drift ? '!' : '·'}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="zw-civ__sect">
            阵法文明 · {ALL_FORMATIONS.length} 座阵法按制度三型归位
            <span className="zw-civ__sect-note">{Object.keys(CIVILIZATION_FORMATION_SCHOOLS).length} 本源流派 / {Object.keys(CIVILIZATION_FORMATION_GROUPS).length} 分组 → 文明阶段 × 器物层 · 阵法不进 {CIVILIZATION_TIERS.length} 层器物阶梯</span>
          </div>
          <div className="zw-civ__formations">
            {formations.map((f) => (
              <div className="zw-civ__formation" key={f.key} style={{ '--c': f.accent }}>
                <div className="zw-civ__formation-head">
                  <span aria-hidden>{f.icon}</span>
                  <b>{f.name}</b>
                  <span>{f.stageName}</span>
                  <em>{f.items.length} 座</em>
                </div>
                <p>{f.note}</p>
                <span className="zw-civ__formation-layers">
                  依托器物层 · {[...new Set(f.items.map((x) => x.layerName))].join(' / ')}
                </span>
                <span className="zw-civ__formation-list">代表 · {f.items.slice(0, 4).map((x) => x.name).join(' / ')}</span>
              </div>
            ))}
          </div>
          <div className="zw-civ__formation-eras">
            {CIVILIZATION_STAGES.map((s) => (
              <span key={s.key} className="zw-civ__era-chip" title={`${s.name} · ${s.institution}`}>
                {s.name} <em>{coverage.formationByEra[s.key]}</em>
              </span>
            ))}
            <span className="zw-civ__era-chip is-muted" title="未映射 / 双向不自洽的阵法数">
              未映射 <em>{coverage.formationUnmapped.length}</em> · 不自洽 <em>{coverage.formationInconsistent.length}</em>
            </span>
          </div>

          <div className="zw-civ__sect">
            事件制度对读 · {coverage.scenarioTotal} 局 / {coverage.scenarioFormationTotal} 座次阵法
            <span className="zw-civ__sect-note">器物时差看压阵之器是否属本期活跃层；制度时差看阵法制度型是否生于本期 · 两轴正交，{coverage.scenarioInstitutionResolved}/{coverage.scenarioTotal} 局可解释</span>
          </div>
          <div className="zw-civ__institutions">
            {Object.values(CIVILIZATION_INSTITUTION_DRIFT).map((d) => (
              <span key={d.key} className="zw-civ__inst-chip" style={{ '--c': d.accent }} title={d.hint}>
                {d.icon} {d.label} <em>{coverage.institutionDrifts[d.key]}</em> 局
              </span>
            ))}
            {Object.entries(CIVILIZATION_FORMATION_INSTITUTIONS).map(([k, inst]) => (
              <span key={k} className="zw-civ__inst-chip is-muted" style={{ '--c': inst.accent }} title={inst.note}>
                {inst.icon} {inst.name} <em>{coverage.scenarioInstitutions[k]}</em> 座次
              </span>
            ))}
          </div>
          <p className="zw-civ__inst-note">
            制度三型只生于龙汉 / 巫妖 / 封神三段：混沌纪战局所用制度晚于事件本身，属「前史追认」（其世本无此制，后起制度追认其编排）；封神纪沿用道统之制属「前制沿用」；一局并用多型归「多制并用」。契谱另有 {coverage.setWithFormations} 式带阵法条件，按「器物层 ∪ 阵法依托层」承载口径命中洞天祖庭 {coverage.setByCarrierLayer.dongtian} 式 / 灵宝分化 {coverage.setByCarrierLayer.lingbao} 式（旧器物口径为 {coverage.setByLayer.dongtian} / {coverage.setByLayer.lingbao} 式）。
          </p>

          <div className="zw-civ__coverage">
            <span className="zw-civ__cov-total">
              体系覆盖 · 素材 <b>{coverage.treasureTotal}</b> 件 / {CIVILIZATION_TIERS.length} 层零游离
              · 合成契 <b>{coverage.setTotal}</b> 式逐层命中 · 事件 <b>{coverage.scenarioTotal}</b> 局
              · 阵法 <b>{coverage.formationTotal}</b> 座 / 制度三型 · 演化实证 <b>{coverage.relations.totalEvidence}</b> 条
            </span>
            <span className="zw-civ__cov-note">
              阵法已接入文明筛选：灵宝分化 {coverage.formationByLayer.lingbao} 座 / 洞天祖庭 {coverage.formationByLayer.dongtian} 座可随器物层联动；空间与事件画像合计纳入 {coverage.formationTotal} 座阵法的依托层
            </span>
            {Object.values(CIVILIZATION_DRIFT).map((d) => (
              <span key={d.key} className="zw-civ__cov-chip" style={{ '--c': d.accent }} title={d.hint}>
                {d.icon} {d.label} <em>{coverage.drifts[d.key]}</em>
              </span>
            ))}
          </div>

          <div className="zw-civ__sect">文明阶段 · {CIVILIZATION_STAGES.length} 段时间轴（与纪元量级带同源）</div>
          <div className="zw-civ__stages">
            {stages.map((s) => (
              <div className="zw-civ__stage" key={s.key} style={{ '--c': s.accent }}>
                <div className="zw-civ__stage-head">
                  <span className="zw-civ__stage-no">{String(s.order).padStart(2, '0')}</span>
                  <b>{s.name}</b>
                  <span className="zw-civ__stage-name">{s.stage}</span>
                  <span className="zw-civ__stage-count">{s.count} 件事件</span>
                </div>
                <p className="zw-civ__stage-tenet">{s.tenet}</p>
                <span className="zw-civ__stage-band">{s.bandLabel}（带 {s.band?.min}–{s.band?.max}）· {s.powerNote}</span>
                <span className="zw-civ__stage-legacy">文明遗产 · {s.legacy}</span>
                <span className="zw-civ__stage-inst">制度成果 · {s.institution}</span>
                <span className="zw-civ__stage-layers">本期器物层 · {s.layerNames.join(' / ')}</span>
                <span className="zw-civ__stage-lit">{s.literature}</span>
              </div>
            ))}
          </div>

          <div className="zw-civ__sect">文明递降 · 道→族→制（与层间演化关系正交的第五段时间轴演进）</div>
          <div className="zw-civ__descent">
            {civilizationStageTransitions().map((t) => (
              <span className="zw-civ__descent-node" key={t.key}>
                <span className="zw-civ__descent-cap">{t.title}</span>
                <span className="zw-civ__descent-from">{t.fromName}</span>
                <span className="zw-civ__descent-arrow" aria-hidden>⤵</span>
                <span className="zw-civ__descent-to">{t.toName}</span>
              </span>
            ))}
          </div>
        </>
      )}
    </Section>
  )
}

/* ============================ 预设战役 ============================ */

/** 事件缘起卡：悬停展示完整缘起 / 量级刻度 / 文献 / 战局说明（与契谱 Popover 同一交互）。 */
function EventDetail({ sc }) {
  const band = ERA_POWER_BAND[sc.event.era]
  const civ = civilizationOfScenario(sc, treasureById, { sourceIds: KAITIAN_SOURCE_IDS, resolveZhen })
  // 两轴明细：器物时差看「本期活跃层 / 本局器物 / 越期层」，制度轴看阵法
  // 依托层与制度三型座次。全部由 civilizationOfScenario 派生，不另算一份。
  const joinLayers = (keys = []) => keys.map((k) => civilizationTier(k)?.name || k).join(' / ') || '无'
  const seats = Object.entries(civ.institutionCounts)
    .filter(([, n]) => n > 0)
    .map(([k, n]) => `${CIVILIZATION_FORMATION_INSTITUTIONS[k].name} ${n}`)
    .join(' / ') || '无'
  return (
    <div className="zw-event-detail">
      <div className="zw-event-detail__head">
        <b>{sc.name}</b>
        <span>{sc.event.period} · {sc.event.kind}</span>
      </div>
      <p className="zw-event-detail__band">
        洪荒量级刻度 <b>{sc.event.power}</b>
        <span>· {eraBandLabel(sc.event.era)}（带 {band.min}–{band.max}）</span>
      </p>
      <p className="zw-event-detail__civ" style={{ '--c': civ.accent }} title={civ.hint}>
        文明 · <b>{civ.icon} {civ.label}</b> · {civ.note}
      </p>
      <p className="zw-event-detail__inst" style={{ '--c': civ.institutionAccent }} title={civ.institutionHint}>
        制度 · <b>{civ.institutionIcon} {civ.institutionLabel}</b> · {civ.institutionNote}
      </p>
      <p className="zw-event-detail__civmeta" title="本期活跃层取自所属文明阶段；越期层为不在本期活跃层内的器物层；制度座次按本局阵法逐座累计">
        文明明细 · 本期活跃层 {joinLayers(civ.activeLayers)} ｜ 本局器物 {joinLayers(civ.profile.layers)} ｜ 越期层 {joinLayers(civ.driftLayers)} ｜ 阵法依托 {joinLayers(civ.formationLayers)} ｜ 制度座次 {seats}
      </p>
      <p className="zw-event-detail__chronicle">{sc.event.chronicle}</p>
      <p className="zw-event-detail__lit">文献 · {sc.event.literature}</p>
      <p className="zw-event-detail__blurb">战局 · {sc.blurb}</p>
    </div>
  )
}

/**
 * 洪荒事件谱（即预设战役）：整区可收缩（默认收起，避免数十张大卡占满首屏），
 * 展开后每个纪元组还能独立折叠 / 右键折叠；收起时显示当前已载入的事件名。
 * 每局战役自带 event（纪元 / 时序 / 缘起 / 文献），悬停看完整考据，点按即载入战场。
 */
function Scenarios({ onLoad, activeSig, open, onToggle }) {
  const [folded, setFolded] = useState(() => new Set())
  const grouped = SCENARIO_GROUPS.map((g) => ({
    ...g,
    list: WAR_SCENARIOS.filter((sc) => g.ids.includes(sc.id)),
  }))
  const used = new Set(grouped.flatMap((g) => g.ids))
  const rest = WAR_SCENARIOS.filter((sc) => !used.has(sc.id))
  if (rest.length) grouped.push({ key: 'other', icon: '◇', title: '其它战局', hint: '补充预设', list: rest })
  const active = WAR_SCENARIOS.find(activeSig)
  const toggleFold = (key) => setFolded((prev) => {
    const n = new Set(prev)
    if (n.has(key)) n.delete(key); else n.add(key)
    return n
  })

  return (
    <Section
      className={`page-card zw-scenarios${open ? ' is-open' : ''}`}
      title="洪荒事件 · 预设战役"
      desc="按纪元时间轴分组：每局预设战役即一件洪荒事件，卡片标时序与类型，悬停可读事件缘起与文献出处；点任一事件即载入两个空间，载入后仍可自由增删、拖拽。本区与各纪元组都可收起。"
    >
      <div className="zw-scen__bar">
        <Btn
          variant="soft" size="md"
          icon={open ? '▲' : '▼'}
          onClick={onToggle}
          aria-expanded={open}
          title="展开 / 收起全部预设战局"
        >
          {open ? '收起事件谱' : `展开 ${WAR_SCENARIOS.length} 件洪荒事件`}
        </Btn>
        <span className="zw-scen__barmeta">
          {active ? `当前事件：${active.name}` : '尚未载入事件 · 可自行搭配'}
        </span>
        <span className="zw-scen__barhint">悬停看缘起 / 文献 · 右键任意素材卡可指定加入甲 / 乙空间</span>
      </div>

      {open && grouped.map((g) => {
        const isFolded = folded.has(g.key)
        return (
          <div className="zw-scen-group" key={g.key}>
            <div
              className={`zw-scen-group__head zw-scen-group__head--toggle${isFolded ? '' : ' is-open'}`}
              role="button"
              tabIndex={0}
              onClick={() => toggleFold(g.key)}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleFold(g.key) } }}
              onContextMenu={(e) => { e.preventDefault(); toggleFold(g.key) }}
              aria-expanded={!isFolded}
              title="点按或右键折叠 / 展开本组战局"
            >
              <span className="zw-scen-group__chevron" aria-hidden>▸</span>
              <span className="zw-scen-group__icon" aria-hidden>{g.icon}</span>
              <b>{g.title}</b>
              <span className="zw-scen-group__stage" title={`本期活跃器物层：${g.layers.join(' / ')}`}>{g.stage}</span>
              <span className="zw-scen-group__band">{g.band}</span>
              <span className="zw-scen-group__hint">{g.hint}</span>
              <span className="zw-scen-group__civ" title="阵容落在所属纪元活跃器物层内的事件数；其余为开天一源遗存 / 跨期器物 / 纯阵法">
                本期契合 {g.list.filter((sc) => civilizationOfScenario(sc, treasureById, { sourceIds: KAITIAN_SOURCE_IDS, resolveZhen }).alignment === 'aligned').length}/{g.list.length}
              </span>
              <span className="zw-scen-group__count">{g.list.length} 局</span>
            </div>
            {!isFolded && (
              <div className="zw-scen-grid">
                {g.list.map((sc) => {
                  const isActive = activeSig(sc)
                  const no = String(WAR_SCENARIOS.indexOf(sc) + 1).padStart(2, '0')
                  return (
                    <Popover
                      key={sc.id}
                      placement="top"
                      mouseEnterDelay={0.12}
                      content={<EventDetail sc={sc} />}
                    >
                      <Button
                        type={isActive ? 'primary' : 'default'}
                        className={`zw-scen${isActive ? ' is-active' : ''}`}
                        onClick={() => onLoad(sc)}
                        aria-pressed={isActive}
                        title={`载入「${sc.name}」到空间甲 / 空间乙`}
                      >
                        <span className="zw-scen__top">
                          <span className="zw-scen__idx">{no}</span>
                          <span className="zw-scen__name">{sc.name}</span>
                          <span className="zw-scen__power" title={`洪荒量级刻度 ${sc.event.power}`}>⚡{sc.event.power}</span>
                          <span className="zw-scen__kind">{sc.event.kind}</span>
                        </span>
                        <span className="zw-scen__period">{sc.event.period}</span>
                        <span className="zw-scen__blurb">{sc.blurb}</span>
                        <span className="zw-scen__cta">{isActive ? '✓ 已载入' : '载入战场 →'}</span>
                      </Button>
                    </Popover>
                  )
                })}
              </div>
            )}
          </div>
        )
      })}
    </Section>
  )
}

/* ============================ 操作工具条 ============================ */

function Toolbar({ target, onTarget, onReset, onSwap, onClearAll, paletteOpen, onToggle, stats }) {
  return (
    <div className="zw-toolbar">
      <div className="zw-toolbar__left">
        <span className="zw-toolbar__kicker">点选素材加入</span>
        <Segmented
          className="zw-seg"
          value={target}
          onChange={onTarget}
          options={['A', 'B'].map((s) => ({
            value: s,
            label: (
              <span className="zw-seg__label">
                <i style={{ background: SIDE_COLOR[s] }} aria-hidden />
                {SIDE_NAME[s]}
              </span>
            ),
          }))}
        />
        <span className="zw-toolbar__tip">或直接把卡片拖进任一空间</span>
      </div>

      <div className="zw-toolbar__right">
        <Btn variant="ghost" size="md" icon="⇄" onClick={onSwap} title="交换空间甲与空间乙的全部内容">交换甲乙</Btn>
        <Btn variant="ghost" size="md" icon="⟲" onClick={onReset} title="恢复默认巫妖大战布局">重置</Btn>
        <Btn variant="danger" size="md" icon="⊘" onClick={onClearAll} title="清空两个空间">全部清空</Btn>
        <Btn variant="soft" size="md" icon={paletteOpen ? '▲' : '▼'} onClick={onToggle} aria-expanded={paletteOpen}>
          {paletteOpen ? '收起素材库' : '展开素材库'}
        </Btn>
      </div>

      <div className="zw-toolbar__stats">
        <span>阵法 <b>{stats.zhenTotal}</b> 座</span>
        <span>压阵之物 <b>{stats.trTotal}</b> 件</span>
        <span>已占用 <b>{stats.used}</b> · 未占用 <b>{stats.free}</b></span>
        <span style={{ '--c': SIDE_COLOR.A }}>甲战力 <b>{stats.powA}</b></span>
        <span style={{ '--c': SIDE_COLOR.B }}>乙战力 <b>{stats.powB}</b></span>
        <span className="zw-toolbar__rule">每件素材全局只用一次 · 跨空间为移动</span>
      </div>
    </div>
  )
}

/* ============================ 素材库 ============================ */

/** 素材库：全宽置顶、按类目独立分组、可筛选、可收起、类目可折叠。 */
function Palette({ target, spaceA, spaceB, onPick, onContextMenu, open, initialOpenKeys = [], civFilter, onCivFilter }) {
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')
  const ALL_KEYS = [...TREASURE_GROUPS.map((g) => g.key), 'zhen-sq', 'zhen-novel', 'zhen-hh']
  // 各栏目折叠：默认收起（用户反馈「全部展开太多」）；载入预设时由
  // initialOpenKeys 打开「本局用到的栏目」，让用户立刻看得到卡片、右键有落点。
  // 筛选到单一类目或输入搜索词时，命中栏目强制展开。
  const [collapsed, setCollapsed] = useState(() => {
    const keys = new Set(ALL_KEYS)
    for (const k of initialOpenKeys) keys.delete(k)
    return keys
  })
  const q = query.trim().toLowerCase()
  const matches = (text) => !q || String(text || '').toLowerCase().includes(q)
  const matchZhen = (z) => [z.title, z.desc, z.origin, z.literature].some(matches)
  const matchTr = (t) => [t.name, t.grade, t.desc, t.origin, t.literature, t.faction, t.formsArray].some(matches)

  const allGroups = TREASURE_GROUPS.map((g) => ({
    ...g,
    items: TREASURE_LIST.filter((t) => t.cat === g.cat &&
      (g.tiers ? g.tiers.includes(t.tier) : (g.grades || []).includes(t.grade))),
  })).filter((g) => g.items.length)

  // 阵法自身有器物文明层归属（civilizationOfFormation），故文明层筛选须对
  // 器物与阵法同时生效：前者按 civilizationOf，后者按映射到的 layer。
  const inCiv = (t) => civFilter === 'all' || civilizationOf(t) === civFilter
  const inCivZhen = (z) => civFilter === 'all' || civilizationOfFormation(z)?.layer === civFilter
  const zhenGroups = [
    { key: 'zhen-sq', title: '数术序列', note: '一元 → 九宫', list: ZHEN_SEQUENCE },
    { key: 'zhen-novel', title: '洪荒招牌', note: '星斗 / 都天', list: ZHEN_NOVEL },
    { key: 'zhen-hh', title: '洪荒名阵', note: '战场专用 · 无独立页', list: ZHEN_HONGHUANG },
  ].map((g) => ({ ...g, list: g.list.filter((z) => matchZhen(z) && inCivZhen(z)) })).filter((g) => g.list.length)
  const groups = allGroups
    .map((g) => ({ ...g, items: g.items.filter((t) => matchTr(t) && inCiv(t)) }))
    .filter((g) => g.items.length)
  const allZhens = [...ZHEN_SEQUENCE, ...ZHEN_NOVEL, ...ZHEN_HONGHUANG]
  const civCounts = Object.fromEntries(CIVILIZATION_TIERS.map((c) => [
    c.key, TREASURE_LIST.filter((t) => civilizationOf(t) === c.key).length,
  ]))
  const civZhenCounts = Object.fromEntries(CIVILIZATION_TIERS.map((c) => [
    c.key, allZhens.filter((z) => civilizationOfFormation(z)?.layer === c.key).length,
  ]))

  const zhenTotal = allZhens.length
  const zhenHit = zhenGroups.reduce((s, g) => s + g.list.length, 0)
  const trHit = groups.reduce((s, g) => s + g.items.length, 0)
  const shownGroups = filter === 'all' ? groups : groups.filter((g) => g.key === filter)
  const visibleZhen = (filter === 'all' || filter === 'zhen') ? zhenHit : 0
  const visibleTr = shownGroups.reduce((s, g) => s + g.items.length, 0)
  const showZhen = visibleZhen > 0
  const noResult = !visibleZhen && !visibleTr

  // 搜索命中 / 单一类目筛选时强制展开；否则按折叠 state 决定。
  const isOpen = (key) => (q || filter !== 'all' || civFilter !== 'all' ? true : !collapsed.has(key))
  const toggleSub = (key) => setCollapsed((prev) => {
    const n = new Set(prev)
    if (n.has(key)) n.delete(key); else n.add(key)
    return n
  })
  const setAllFolded = (fold) => {
    setQuery('')
    setFilter('all')
    setCollapsed(fold ? new Set(ALL_KEYS) : new Set())
  }

  // 同源「整器 ↔ 分化灵宝」互斥：若同组已有别的成员被占用（在甲或乙），
  // 则本卡禁用（灰显、不可点选 / 拖入）；自身已被占用则可移除。
  const occupied = new Set([...spaceA.treasures, ...spaceB.treasures])
  const exclusiveBlock = (id) => {
    const grp = EXCLUSIVE_GROUPS.find((g) => g.includes(id))
    if (!grp) return null
    if (occupied.has(id)) return null
    const other = grp.find((m) => m !== id && occupied.has(m))
    return other ? treasureById(other)?.name : null
  }

  const inTarget = (kind, id) => {
    const key = kind === 'zhen' ? 'zhens' : 'treasures'
    return (target === 'A' ? spaceA : spaceB)[key].includes(id)
  }
  const inOther = (kind, id) => {
    const key = kind === 'zhen' ? 'zhens' : 'treasures'
    return (target === 'A' ? spaceB : spaceA)[key].includes(id)
  }

  return (
    <div className="zw-palette">
      <header className="zw-palette__head">
        <div className="zw-palette__brand">
          <span className="zw-palette__title">素材库</span>
          <span className="zw-palette__hint">
            {zhenTotal} 座阵法 · {TREASURE_LIST.length} 件压阵之物 · 卡片可拖拽，也可点选加入「{SIDE_NAME[target]}」
            <b className="zw-palette__rclick">右键任意卡片（含空间内卡片）可指定加入甲 / 乙空间</b>
            {q && <b className="zw-palette__hit">命中 {zhenHit + trHit} 件</b>}
          </span>
        </div>
        <Input
          className="zw-palette__search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          allowClear
          placeholder="搜名称 / 品第 / 起源 / 文献"
          aria-label="搜索阵法与压阵之物"
        />
        <div className="zw-filters" role="group" aria-label="按类目筛选素材">
          <span className="zw-filters__kicker">类目</span>
          <Btn variant="chip" size="sm" active={filter === 'all'} onClick={() => setFilter('all')} aria-pressed={filter === 'all'}>
            全部 <em>{zhenTotal + TREASURE_LIST.length}</em>
          </Btn>
          <Btn variant="chip" size="sm" onClick={() => setAllFolded(false)} title="展开全部类目">展开全部</Btn>
          <Btn variant="chip" size="sm" onClick={() => setAllFolded(true)} title="收起全部类目">收起全部</Btn>
          <Btn variant="chip" size="sm" active={filter === 'zhen'} onClick={() => setFilter('zhen')} aria-pressed={filter === 'zhen'}>
            阵法 <em>{zhenTotal}</em>
          </Btn>
          {allGroups.map((g) => (
            <Btn
              key={g.key}
              variant="chip"
              size="sm"
              active={filter === g.key}
              onClick={() => setFilter(g.key)}
              aria-pressed={filter === g.key}
            >{g.short} <em>{g.items.length}</em></Btn>
          ))}
        </div>
        <div className="zw-filters zw-filters--civ" role="group" aria-label="按器物文明层筛选素材">
          <span className="zw-filters__kicker">文明层</span>
          <Btn variant="chip" size="sm" active={civFilter === 'all'} onClick={() => onCivFilter('all')} aria-pressed={civFilter === 'all'}>
            全部 <em>{TREASURE_LIST.length}</em>
          </Btn>
          {CIVILIZATION_TIERS.map((c) => (
            <Btn
              key={c.key}
              variant="chip"
              size="sm"
              active={civFilter === c.key}
              className={civFilter !== 'all' && civFilter !== c.key ? 'is-dim' : ''}
              onClick={() => onCivFilter(civFilter === c.key ? 'all' : c.key)}
              aria-pressed={civFilter === c.key}
              title={`${c.name} · 理论极限 ${c.limit} · 命中 ${civCounts[c.key]} 件器物 / ${civZhenCounts[c.key]} 座阵法（按阵法依托层一并筛选）`}
            >{c.icon} {c.name} <em>{civCounts[c.key] + civZhenCounts[c.key]}</em></Btn>
          ))}
          {civFilter !== 'all' && (
            <span className="zw-filters__civnote">
              已按「{civilizationTier(civFilter)?.name}」筛选 · 器物 {civCounts[civFilter]} 件 / 阵法 {civZhenCounts[civFilter]} 座 · 契谱同步联动
            </span>
          )}
        </div>
      </header>

      {open && noResult && (
        <div className="zw-palette__empty">
          没有匹配的阵法或压阵之物。试试更短的关键词，或点「全部」重看所有类目。
          <Btn variant="chip" size="sm" onClick={() => { setQuery(''); setFilter('all'); onCivFilter('all') }}>清空筛选</Btn>
        </div>
      )}
      {open && !noResult && (
        <div className={`zw-palette__body${showZhen && shownGroups.length ? '' : ' is-single'}`}>
          {showZhen && (
            <div className="zw-palette__col zw-palette__col--zhen">
              <div className="zw-palette__colhead">
                <span className="zw-palette__gtitle">阵法 · {visibleZhen} 座{civFilter !== 'all' ? ` / 本层 ${civZhenCounts[civFilter]} 座` : ''}</span>
                <span className="zw-palette__colnote">拖入空间「阵法区」</span>
              </div>
              {zhenGroups.map((g) => (
                <div className="zw-palette__sub" key={g.key}>
                  <div
                    className={`zw-palette__subhead zw-palette__subhead--toggle${isOpen(g.key) ? ' is-open' : ''}`}
                    role="button"
                    tabIndex={0}
                    onClick={() => toggleSub(g.key)}
                    onContextMenu={(e) => { e.preventDefault(); toggleSub(g.key) }}
                    onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleSub(g.key) } }}
                    aria-expanded={isOpen(g.key)}
                    title="点按或右键折叠 / 展开本栏目"
                  >
                    <span className="zw-palette__chevron" aria-hidden>▸</span>
                    <span className="zw-palette__subtitle">{g.title} <em>{g.list.length}</em></span>
                    <span className="zw-palette__subnote">{g.note}</span>
                  </div>
                  {isOpen(g.key) && (
                    <div className="zw-palette__row">
                      {g.list.map((z) => {
                        const active = inTarget('zhen', z.to)
                        const also = inOther('zhen', z.to)
                        const zciv = civilizationOfFormation(z)
                        return (
                          <Button
                            key={z.to}
                            draggable
                            onDragStart={(e) => beginDrag(e, 'zhen', z.to)}
                            onClick={() => onPick('zhen', z.to)}
                            onContextMenu={(e) => onContextMenu && onContextMenu('zhen', z.to, e)}
                            className={`zw-mat zw-mat--zhen${active ? ' is-active' : ''}`}
                            style={{ '--c': z.accent }}
                            aria-pressed={active}
                            title={`${z.title} · 战力 ${power(z)} · ${zciv ? `${zciv.label}（${zciv.eraName}）` : '未归文明'} · 拖入或点选加入${SIDE_NAME[target]}；右键菜单可指定甲乙空间`}
                          >
                            <span className="zw-mat__sym" aria-hidden>{z.symbol}</span>
                            <span className="zw-mat__name">{z.title}</span>
                            <span className="zw-mat__pow">战{power(z)}</span>
                            {zciv && (
                              <span className="zw-mat__civ" style={{ '--civ': zciv.institutionAccent }} title={zciv.note}>
                                {zciv.institutionIcon} {zciv.eraName} · {zciv.layerName}
                              </span>
                            )}
                            {also && <span className="zw-mat__also">在{target === 'A' ? '乙' : '甲'} · 点此移来</span>}
                          </Button>
                        )
                      })}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {shownGroups.length > 0 && (
            <div className="zw-palette__col zw-palette__col--tr">
              <div className="zw-palette__colhead">
                <span className="zw-palette__gtitle">压阵之物 · {TREASURE_LIST.length} 件</span>
                <span className="zw-palette__colnote">拖入空间「法宝区」 · 按品第分类</span>
              </div>
              {shownGroups.map((grp) => (
                <div className="zw-palette__sub" key={grp.key}>
                  <div
                    className={`zw-palette__subhead zw-palette__subhead--toggle${isOpen(grp.key) ? ' is-open' : ''}`}
                    role="button"
                    tabIndex={0}
                    onClick={() => toggleSub(grp.key)}
                    onContextMenu={(e) => { e.preventDefault(); toggleSub(grp.key) }}
                    onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleSub(grp.key) } }}
                    aria-expanded={isOpen(grp.key)}
                    title="点按或右键折叠 / 展开本栏目"
                  >
                    <span className="zw-palette__chevron" aria-hidden>▸</span>
                    <span className={`zw-palette__subtitle zw-palette__subtitle--${grp.key}`}>
                      {grp.title} <em>{grp.items.length}</em>
                    </span>
                    <span className="zw-palette__subnote">{grp.note}</span>
                  </div>
                  {isOpen(grp.key) && (
                    <div className="zw-palette__row">
                      {grp.items.map((tr) => {
                        const active = inTarget('treasure', tr.id)
                        const also = inOther('treasure', tr.id)
                        const blockedName = exclusiveBlock(tr.id)
                        const blocked = !!blockedName
                        const civ = civilizationLabel(tr)
                        const setNames = TREASURE_SETS.filter((s) => setMembers(s).includes(tr.id)).map((s) => s.name)
                        const titleBase = `${tr.name}（${tr.grade} · ${tr.faction || tr.school}${tr.element && tr.element !== '全' ? ' · ' + tr.element : ''}${tr.formsArray ? ' · 可成阵' : ''}${setNames.length ? ' · 合成契：' + setNames.join('、') : ''}）`
                        return (
                          <Button
                            key={tr.id}
                            draggable={!blocked}
                            disabled={blocked}
                            onDragStart={(e) => !blocked && beginDrag(e, 'treasure', tr.id)}
                            onClick={() => !blocked && onPick('treasure', tr.id)}
                            onContextMenu={(e) => onContextMenu && onContextMenu('treasure', tr.id, e)}
                            className={`zw-mat zw-mat--tr${active ? ' is-active' : ''}${blocked ? ' is-blocked' : ''}`}
                            style={{ '--c': tr.accent }}
                            aria-pressed={active}
                            aria-disabled={blocked}
                            title={blocked
                              ? `${titleBase} 与已选「${blockedName}」同源互斥，须先移出其一`
                              : `${titleBase}；右键菜单可指定甲乙空间`}
                          >
                            {(tr.formsArray || setNames.length > 0) && (
                              <span className="zw-mat__tags">
                                {tr.formsArray && <span className="zw-mat__tag" title={`可自成阵：${tr.formsArray}`}>阵</span>}
                                {setNames.length > 0 && (
                                  <Popover
                                    placement="top"
                                    title="参与的合成契"
                                    content={(
                                      <div className="zw-setpop-list">
                                        {TREASURE_SETS.filter((s) => setMembers(s).includes(tr.id)).map((s) => (
                                          <SetPopoverContent key={s.id} set={s} />
                                        ))}
                                      </div>
                                    )}
                                  >
                                    <span
                                      className="zw-mat__tag zw-mat__tag--set zw-mat__tag--pop"
                                      onClick={(e) => e.stopPropagation()}
                                      title={`参与合成契：${setNames.join('、')}`}
                                    >契</span>
                                  </Popover>
                                )}
                              </span>
                            )}
                            <span className="zw-mat__sym" aria-hidden>{tr.symbol}</span>
                            <span className="zw-mat__name">{tr.name}</span>
                            <span className={`zw-grade zw-grade--${GRADE_CLASS[tr.tier]}`}>{tr.grade}</span>
                            {civ && <span className="zw-mat__civ" title={`文明层级 ${civ.order}/${CIVILIZATION_TIERS.length} · ${civ.name}（${civ.short}）`}>{civ.short}</span>}
                            <span className="zw-mat__pow">战{tr.power}</span>
                            {also && <span className="zw-mat__also">在{target === 'A' ? '乙' : '甲'} · 点此移来</span>}
                          </Button>
                        )
                      })}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

/* ============================ 空间 ============================ */

/** 单座阵卡的六维迷你条。 */
function MiniAttrs({ attrs, color }) {
  return (
    <div className="zw-mini">
      {ATTR_META.map((m) => (
        <span className="zw-mini__bar" key={m.key} title={`${m.label} ${attrs[m.key]}`}>
          <span className="zw-mini__fill" style={{ width: `${attrs[m.key]}%`, background: color }} />
        </span>
      ))}
    </div>
  )
}

/** 适配徽标（含「反本归元」这类本源特例）。 */
function FitBadge({ fit }) {
  return <span className={`zw-fit zw-fit--${fit.level}`}>{fit.label}</span>
}

/** 空间内单座阵卡：可拖到另一空间，显示压阵后的六维与适配。 */
function ZhenCard({ z, treasures, side, onRemove, onContextMenu }) {
  const fitted = treasures.map((tr) => ({ tr, fit: treasureFit(z, tr) }))
  const shown = fitted.filter((x) => x.fit.level !== 'misfit')
  const hiddenCount = fitted.length - shown.length
  return (
    <div
      className="zw-zcard"
      style={{ '--c': z.accent }}
      draggable
      onDragStart={(e) => beginDrag(e, 'zhen', z.to, side)}
      onContextMenu={(e) => onContextMenu && onContextMenu('zhen', z.to, e)}
      title={`${z.title} · 可拖到另一空间 · 右键指定加入 / 移出甲乙空间`}
    >
      <Btn variant="icon" size="sm" className="zw-zcard__x" onClick={onRemove} aria-label={`移除 ${z.title}`} icon="✕" />
      <div className="zw-zcard__top">
        <span className="zw-zcard__sym" aria-hidden>{z.symbol}</span>
        <b className="zw-zcard__name">{z.title}</b>
        <span className="zw-zcard__pow">战{power(z)}</span>
      </div>
      <MiniAttrs attrs={z.attrs} color={z.accent} />
      {(shown.length > 0 || hiddenCount > 0) && (
        <div className="zw-zcard__tr">
          {shown.map(({ tr, fit }) => (
            <span key={tr.id} className="zw-zcard__trchip" style={{ '--c': tr.accent }}>
              <span className="zw-zcard__trsym" aria-hidden>{tr.symbol}</span>
              {tr.name}
              <FitBadge fit={fit} />
            </span>
          ))}
          {hiddenCount > 0 && (
            <span className="zw-zcard__trmore" title="相性不合者本源、五行皆异，仅得微弱呼应">
              另有 {hiddenCount} 件相性不合 · 微弱呼应
            </span>
          )}
        </div>
      )}
    </div>
  )
}

/** 空间内法宝 chip：同样可拖到另一空间。 */
function TreasureChip({ tr, sum, side, onRemove, onContextMenu }) {
  const civ = civilizationLabel(tr)
  return (
    <span
      className="zw-trchip"
      style={{ '--c': tr.accent }}
      draggable
      onDragStart={(e) => beginDrag(e, 'treasure', tr.id, side)}
      onContextMenu={(e) => onContextMenu && onContextMenu('treasure', tr.id, e)}
      title={`${tr.name} · 可拖到另一空间 · 右键指定加入 / 移出甲乙空间`}
    >
      <span className="zw-trchip__sym" aria-hidden>{tr.symbol}</span>
      <span className="zw-trchip__name">{tr.name}</span>
      {civ && <span className="zw-mat__civ" title={`文明层级 ${civ.order}/${CIVILIZATION_TIERS.length} · ${civ.name}（${civ.short}）`}>{civ.short}</span>}
      <span className={`zw-grade zw-grade--${GRADE_CLASS[tr.tier]}`}>{tr.grade}</span>
      <span className="zw-trchip__pow">战{tr.power}</span>
      <span className="zw-trchip__fit">
        {sum.resonant > 0 && <span className="zw-fit zw-fit--resonant">{sum.resonant}共鸣</span>}
        {sum.fit > 0 && <span className="zw-fit zw-fit--fit">{sum.fit}适配</span>}
        {sum.misfit > 0 && <span className="zw-fit zw-fit--misfit">{sum.misfit}不合</span>}
      </span>
      <Btn variant="icon" size="sm" className="zw-trchip__x" onClick={onRemove} aria-label={`移除 ${tr.name}`} icon="✕" />
    </span>
  )
}

/** 单个空间（甲 / 乙）：拖拽落点，内部按类型分别落入「阵法区」「法宝区」。 */
function SpaceDrop({ side, space, onDrop, onRemove, onClear, onContextMenu, synthTitle, rootTitle, entityPower }) {
  const [over, setOver] = useState(false)
  const zhens = space.zhens.map(resolveZhen).filter(Boolean)
  const treasures = trObjs(space.treasures)
  const anchored = zhens.map((z) => anchorZhen(z, treasures))
  // 文明画像只作推演解读，不参与战力 / 胜负；器物层与阵法依托层合并成一张画像
  const civProfile = civilizationSpaceProfile({ treasures, zhens })
  const civHarmony = civilizationHarmony(treasures)

  const handleDrop = (e) => {
    e.preventDefault()
    setOver(false)
    const d = readDrag(e)
    if (!d) return
    onDrop(side, d.type, d.id)
  }

  return (
    <div
      className={`zw-space zw-space--${side}${over ? ' is-over' : ''}`}
      onDragOver={(e) => { e.preventDefault(); e.dataTransfer.dropEffect = 'move'; setOver(true) }}
      onDragEnter={(e) => { e.preventDefault(); setOver(true) }}
      onDragLeave={(e) => { if (e.currentTarget.contains(e.relatedTarget)) return; setOver(false) }}
      onDrop={handleDrop}
    >
      <header className="zw-space__head">
        <span className="zw-space__badge" aria-hidden>{side}</span>
        <div className="zw-space__id">
          <b>{SIDE_NAME[side]}</b>
          <span>{SIDE_ROLE[side]} · 同空间自动融合</span>
        </div>
        <Btn
          variant="ghost" size="sm" icon="⊘"
          className="zw-space__clear"
          onClick={() => onClear(side)}
          aria-label={`清空${SIDE_NAME[side]}`}
          title={`清空${SIDE_NAME[side]}全部阵法与压阵之物`}
        >清空</Btn>
      </header>

      <div className="zw-space__stats">
        <span>阵法 <b>{zhens.length}</b></span>
        <span>压阵 <b>{treasures.length}</b></span>
        <span>自身战力 <b>{entityPower}</b></span>
        {synthTitle && <span className="zw-space__synth">⚒ {synthTitle}</span>}
        {rootTitle && <span className="zw-space__root">反本归元</span>}
      </div>

      {civProfile.layers.length > 0 && (
        <div className="zw-space__civ" title={civProfile.note}>
          <span className="zw-space__civ-k">文明</span>
          <b>{civilizationTier(civProfile.top)?.name}</b>
          <span>{civProfile.layers.length} 层 · 器物 {civProfile.treasure.total} 件 / 阵法 {civProfile.formationTotal} 座 · 跨 {civProfile.span} 层</span>
          <em>{civProfile.treasure.total ? civHarmony.label : civProfile.institutionNames.join(' / ')}</em>
          {civProfile.formationTotal > 0 && (
            <span className="zw-space__civ-inst">
              {civProfile.institutionNames.join(' · ')} → {civProfile.formationLayers.map((k) => civilizationTier(k)?.name).join(' / ')}
            </span>
          )}
        </div>
      )}

      {over && <div className="zw-space__drop-hint">松手加入{SIDE_NAME[side]} · 若已在另一空间则自动移出</div>}

      <div className="zw-space__zone zw-space__zone--zhen">
        <div className="zw-space__zhead">
          <span className="zw-space__zlabel">▦ 阵法区 <em>{zhens.length}</em></span>
          <span className="zw-space__znote">同空间多阵自动融合 · 卡片可拖走</span>
        </div>
        {zhens.length === 0 && <div className="zw-zone__empty">把阵法拖到这里（至少 1 座）</div>}
        <div className="zw-zone__zhen">
          {anchored.map((z) => (
            <ZhenCard
              key={z.to}
              z={z}
              treasures={treasures}
              side={side}
              onRemove={() => onRemove(side, 'zhen', z.to)}
              onContextMenu={onContextMenu}
            />
          ))}
        </div>
      </div>

      <div className="zw-space__zone zw-space__zone--tr">
        <div className="zw-space__zhead">
          <span className="zw-space__zlabel">◈ 法宝区 <em>{treasures.length}</em></span>
          <span className="zw-space__znote">只压本空间阵法 · 按适配度发挥</span>
        </div>
        {treasures.length === 0 && <div className="zw-zone__empty">把法宝 / 灵根 / 洞天拖到这里压阵</div>}
        <div className="zw-zone__tr">
          {treasures.map((tr) => (
            <TreasureChip
              key={tr.id}
              tr={tr}
              sum={fitSummary(tr, zhens)}
              side={side}
              onRemove={() => onRemove(side, 'treasure', tr.id)}
              onContextMenu={onContextMenu}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

/* ==================== 合成契 / 互斥共融 ==================== */

/** 单个空间的多宝规则面板：反本归元 + 合成契 + 共融 / 互斥明细 + 净战力拆解。 */
function SynergyPanel({ side, obj }) {
  if (!obj || !obj.synergy) return null
  const s = obj.synergy
  const hasAny = s.sets.length || s.cohere.length || s.conflicts.length
  return (
    <div className={`zw-syn zw-syn--${side}`} style={{ '--c': SIDE_COLOR[side] }}>
      <div className="zw-syn__head">
        <span className="zw-syn__side">{SIDE_NAME[side]} · 多宝规则</span>
        <span className={`zw-syn__grade zw-syn__grade--${SYN_GRADE_CLASS[s.grade] || 'none'}`}>{s.grade}</span>
        <span className="zw-syn__net">净战力 {s.net >= 0 ? '+' : ''}{s.net}</span>
      </div>

      {(s.reunions || []).map((r) => (
        <div className="zw-root" key={r.id}>
          <div className="zw-root__head">
            <span aria-hidden>{r.id === 'qinglian' ? '✿' : '⚒'}</span>
            <b>{r.name} · {r.title}</b>
            <em>{r.count} 件同源分体</em>
          </div>
          <p>{r.basis}；归元之际本出一源，故不作互斥、反得「本源归一」共融。</p>
        </div>
      ))}

      {s.sets.map((set) => (
        <div className="zw-set" key={set.id} style={{ '--c': set.accent }}>
          <span className="zw-set__sym" aria-hidden>{set.symbol}</span>
          <div className="zw-set__body">
            <div className="zw-set__line">
              <b>{set.name}</b>
              <span className="zw-set__grade">{set.grade}</span>
              <span className="zw-set__pow">+{set.power}</span>
            </div>
            <span className="zw-set__recipe">配方：{setRecipe(set)}</span>
            <p className="zw-set__basis">{set.basis}</p>
            <span className="zw-set__src">依据：{set.literature}</span>
          </div>
        </div>
      ))}

      <div className="zw-syn__counts">
        <span>合成契 {s.sets.length} 式（+{s.setBonus}）</span>
        <span>共融 {s.cohere.length} 组（+{s.cohereBonus}）</span>
        <span>互斥 {s.conflicts.length} 组（{s.conflictPenalty}）</span>
        {s.gradePenalty ? <span>品第相压（{s.gradePenalty}）</span> : null}
      </div>

      {s.conflicts.length > 0 && (
        <ul className="zw-syn__list">
          {s.conflicts.slice(0, 3).map((c, i) => (
            <li key={i}><b>{c.a} × {c.b}</b> · {c.label} <em>{c.value}</em><span>：{c.basis}</span></li>
          ))}
        </ul>
      )}
      {s.cohere.length > 0 && (
        <ul className="zw-syn__list zw-syn__list--co">
          {s.cohere.slice(0, 3).map((c, i) => (
            <li key={i}><b>{c.a} × {c.b}</b> · {c.label} <em>+{c.value}</em></li>
          ))}
        </ul>
      )}
      {!hasAny && (
        <p className="zw-syn__empty">本空间尚无多宝组合：拖入 ≥2 件压阵之物，即按传统洪荒规则判共融 / 互斥。</p>
      )}
    </div>
  )
}

/**
 * 契谱筛选口径：与 civilizationCoverage.setByCarrierLayer 同源——
 * 成员素材层 ∪ 阵法条件所依托的器物层（48 式契中 24 式带 zhens，旧口径
 * 只看素材会漏掉仅由阵法命中的层）。模块级纯函数，不进 hook 依赖。
 */
const setLayersOf = (s) => civilizationSetLayers(s, treasureById, { resolveZhen })

/** 合成契谱与互斥规则速查（置于页尾，不挤占战场与结果）。 */
function SetCodex({ civFilter, onCivFilter }) {
  const [open, setOpen] = useState(false)
  const shownSets = useMemo(() => (civFilter === 'all'
    ? TREASURE_SETS
    : TREASURE_SETS.filter((s) => setLayersOf(s).includes(civFilter))), [civFilter])
  return (
    <Section
      className="page-card zw-codex"
      title="合成契谱 · 互斥共融规则"
      desc={`${TREASURE_SETS.length} 式合成契、${SYNERGY_RULES.length} 条阵营互斥规则。本源归元为盘古 / 青莲 / 开天一源三系之特例（含开天后玄黄功德双器）：同源分体不作阵营互斥，非源宝仍照常判巫妖、佛魔。每式契按成员素材标注文明跨度与层间演化型（跨层者列出返本 / 散化等演化边，同层者标「层内凝练」），契谱按「成员素材层 ∪ 阵法条件所依托的器物层」的承载口径与素材库共用同一文明层筛选（带阵法条件的契式由 setLayersOf 派生，与覆盖统计同源）。`}
    >
      <div className="zw-filters zw-filters--civ zw-codex__civfilters" role="group" aria-label="按器物文明层筛选合成契">
        <span className="zw-filters__kicker">文明层</span>
        <Btn variant="chip" size="sm" active={civFilter === 'all'} onClick={() => onCivFilter('all')} aria-pressed={civFilter === 'all'}>
          全部 <em>{TREASURE_SETS.length}</em>
        </Btn>
        {CIVILIZATION_TIERS.map((c) => (
          <Btn
            key={c.key}
            variant="chip"
            size="sm"
            active={civFilter === c.key}
            className={civFilter !== 'all' && civFilter !== c.key ? 'is-dim' : ''}
            onClick={() => onCivFilter(civFilter === c.key ? 'all' : c.key)}
            aria-pressed={civFilter === c.key}
            title={`${c.name} · 按器物层 ∪ 阵法依托层命中 ${TREASURE_SETS.filter((s) => setLayersOf(s).includes(c.key)).length} 式契`}
          >{c.icon} {c.name}</Btn>
        ))}
      </div>
      <Btn
        variant="soft" size="md"
        icon={open ? '▲' : '▼'}
        className="zw-codex__toggle"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >{open ? '收起配方与规则' : `展开 ${shownSets.length} 式配方与 ${SYNERGY_RULES.length} 条互斥规则`}</Btn>

      {open && (
        <>
          <div className="zw-codex__grid">
            {shownSets.map((s) => {
              const setCiv = civilizationOfSet(s, treasureById, { resolveZhen })
              return (
                <div className="zw-codex__item" key={s.id} style={{ '--c': s.accent }}>
                  <div className="zw-codex__line"><b>{s.symbol} {s.name}</b><span>+{s.power}</span></div>
                  <span className="zw-codex__recipe">配方：{setRecipe(s)}</span>
                  <span className="zw-codex__grade">{s.grade}</span>
                  <span className="zw-codex__civ">文明 · {setCiv.note}</span>
                  <span className="zw-codex__carriers" title="契的文明承载 = 成员素材层 ∪ 阵法条件依托层；此口径与文明层筛选同源">
                    承载 · {setCiv.carrierLayers.map((k) => civilizationTier(k)?.name).join(' / ') || '无'} · {setCiv.formationNote}
                  </span>
                  <span className="zw-codex__evo" title="层间演化边描述层与层之间的来路；多数契为同层凝练，不跨演化边">演化 · {setCiv.relationNote}</span>
                  <p>{s.basis}</p>
                  <span className="zw-codex__src">依据：{s.literature}</span>
                </div>
              )
            })}
          </div>
          <div className="zw-codex__rules">
            <span className="zw-codex__rtitle">互斥 / 共融规则（同空间内两两判定）</span>
            {SYNERGY_RULES.map((r) => (
              <span className="zw-codex__rule" key={r.id}>{r.a} × {r.b} · {r.label} <em>{r.value}</em></span>
            ))}
            <span className="zw-codex__rule">功德之宝 × 杀伐之宝 · 功德杀伐相冲 <em>-8</em></span>
            <span className="zw-codex__rule">同阵营 / 五行相生 / 契内锁合 · 共融 <em>+2 ~ +4</em></span>
            <span className="zw-codex__rule zw-codex__rule--root">本源归元 · 盘古 / 青莲 / 开天一源三系 · 本源归一 <em>+4 / 不作互斥</em></span>
          </div>
        </>
      )}
    </Section>
  )
}

/* ======================== 结果展示 ======================== */

/** 单条属性对比条（跨空间对比：甲 / 乙两条）。 */
function AttrRow({ meta, aVal, bVal }) {
  return (
    <div className="zw-attr">
      <div className="zw-attr__head">
        <b title={meta.hint}>{meta.label}</b>
        <span className="zw-attr__vals">
          <span style={{ color: SIDE_COLOR.A }}>{aVal}</span>
          <span className="zw-attr__sep">/</span>
          <span style={{ color: SIDE_COLOR.B }}>{bVal}</span>
        </span>
      </div>
      <div className="zw-bars">
        <span className="zw-bar zw-bar--a"><span className="zw-bar__fill" style={{ width: `${aVal}%`, background: SIDE_COLOR.A }} /></span>
        <span className="zw-bar zw-bar--b"><span className="zw-bar__fill" style={{ width: `${bVal}%`, background: SIDE_COLOR.B }} /></span>
      </div>
    </div>
  )
}

/** 侧栏实体卡（甲 / 乙 的合阵或单阵概览）。 */
function SideCard({ side, obj, score }) {
  const e = obj.entity
  return (
    <div className="zw-side" style={{ '--c': SIDE_COLOR[side] }}>
      <span className="zw-side__tag">{SIDE_NAME[side]}{obj.fused ? ' · 融合' : ' · 单阵'}</span>
      <span className="zw-side__sym" aria-hidden>{e.symbol}</span>
      <b>{e.title}</b>
      {e._synthTitle && <span className="zw-side__synth">⚒ {e._synthTitle}</span>}
      <span className="zw-side__pow">
        自身战力 {Math.round(power(e))}
        {typeof score === 'number' && <em className="zw-side__score"> · 推演加权 {score}</em>}
      </span>
      <MiniAttrs attrs={e.attrs} color={SIDE_COLOR[side]} />
    </div>
  )
}

/** 战力口径说明（解释「自身战力」与「推演加权」为何不相等）。 */
function Caliber() {
  return (
    <div className="zw-caliber">
      <b>战力口径</b>
      <span>自身战力 = 阵法规模 + 本源 + 压阵增益（本源共鸣 ×1.5 / 相性适配 ×1.0 / 相性不合 ×0.4）+ 合成契 · 共融 · 互斥净修正（每空间整笔计入一次，不按阵数摊薄）；推演加权 = 自身战力再叠加本源关系、五行生克、小说克制、规模品级差与境界压制。两者用途不同，数值本就不等。五行标「全」者五行俱全、与任何单五行之宝相合，不参与相克。</span>
      <span>境界位阶（realm.js 唯一真源）：天道 100 ＞ 战天道 90 ＞ 都天阵基 75 ＞ 周天星斗 70 ＞ 混元圣人 60 ＞ 伪圣 50 ＞ 准圣 40 ＞ 大罗金仙 30 ＞ 太乙金仙 20 ＞ 金仙 10。修为进阶链 金仙 → 太乙 → 大罗 → 准圣 → 伪圣 → 圣人 → 天道，数术序列九阵由简入繁对齐此链（一元→金仙／两仪→太乙／三才→大罗／四象·五行·六道→准圣／七星·八卦·九宫→伪圣）。位阶差按档数平方折算压制（差 1 档 +240、2 档 +960），只计入推演加权；「圣人之下皆蝼蚁」，低阶堆宝不可越级，单件压阵之物不带越级资格。素材库只收法宝 / 灵根 / 洞天，灵根按品第分层，极品恒高于先天。</span>
    </div>
  )
}

/**
 * 双空间文明对读：器物层 + 阵法依托层并成一张画像，两侧并排展示。
 * 阵法本身有文明归属，纯阵法空间不再被误判为「文明维度未展开」。
 * ⚠️ 纯展示层，读的是 spaces 里的 id 数组，不触碰 entity / power / confront。
 */
function CivilizationDuel({ spaceA, spaceB }) {
  const itemsOf = (space) => space.treasures.map(treasureById).filter(Boolean)
  const zhensOf = (space) => space.zhens.map(resolveZhen).filter(Boolean)
  const aItems = itemsOf(spaceA)
  const bItems = itemsOf(spaceB)
  const a = civilizationSpaceProfile({ treasures: aItems, zhens: zhensOf(spaceA) })
  const b = civilizationSpaceProfile({ treasures: bItems, zhens: zhensOf(spaceB) })
  const ha = civilizationHarmony(aItems)
  const hb = civilizationHarmony(bItems)
  const cell = (side, p, h) => (
    <div className={`zw-duel__side zw-duel__side--${side}`}>
      <span className="zw-duel__kicker">{SIDE_NAME[side]} · 文明构成</span>
      <b>{p.top ? civilizationTier(p.top).name : '空空间'}</b>
      <span className="zw-duel__meta">{p.layers.length} 层 · 跨 {p.span} 层 · {p.treasure.total} 件器物 / {p.formationTotal} 座阵法</span>
      <span className="zw-duel__harmony" title={h.hint}>相性 · {h.label}</span>
      <span className="zw-duel__layers">
        {p.layers.length
          ? p.layers.map((k) => (
            <em key={k} style={{ '--c': civilizationTier(k).accent }}>
              {civilizationTier(k).icon} {civilizationTier(k).name} × {p.byLayer[k].treasures + p.byLayer[k].formations}
              {p.byLayer[k].formations > 0 && <small>（阵 {p.byLayer[k].formations}）</small>}
            </em>
          ))
          : <em>未布阵、未压器物</em>}
      </span>
      {p.formationTotal > 0 && (
        <span className="zw-duel__inst">制度型 · {p.institutionNames.join(' / ')} → {p.formationLayers.map((k) => civilizationTier(k)?.name).join(' / ')}</span>
      )}
    </div>
  )
  return (
    <Section
      className="page-card zw-duel"
      title="文明对读 · 甲乙器物与阵法谱系"
      desc={`按 ${CIVILIZATION_TIERS.length} 层器物文明统计两个空间的压阵之物与阵法依托层，并列出阵法制度型（道统 / 族裔 / 空门）：最高层、层数、跨度与相性。此区只作推演解读，不参与任何战力加权、境界位阶或胜负判定。`}
    >
      <div className="zw-duel__grid">{cell('A', a, ha)}{cell('B', b, hb)}</div>
      <p className="zw-duel__note">
        ⚠️ 文明层级高不等于战力高：玄黄功德（制之力）低于开天三宝（道之力）却在人族纪完成度量衡与九州疆理；
        返本归元亦恒 ≤{CIVILIZATION_SCALE.reunionCap}，不追平 {CIVILIZATION_SCALE.hundunFloor} 本体。相性标签只是器物谱系的读法，不构成加成。
      </p>
    </Section>
  )
}

/** 跨空间对比结果（两空间实体对抗 + 六维对照）。 */
function CompareResult({ aObj, bObj, cmp }) {
  const aE = aObj.entity
  const bE = bObj.entity
  const powA = Math.round(power(aE))
  const powB = Math.round(power(bE))
  const winner = cmp.winner === 'draw' ? '势均力敌' : cmp.winner === 'A' ? `${aE.title} 胜` : `${bE.title} 胜`
  return (
    <Section
      className="page-card zw-result"
      title="对比推演 · 空间甲 vs 空间乙"
      desc={`自身战力 甲 ${powA} · 乙 ${powB} → 推演加权 甲 ${cmp.scoreA} · 乙 ${cmp.scoreB}（${cmp.level}）· ${winner}；境界 甲 ${cmp.realmA.name}（${cmp.realmA.rank}）/ 乙 ${cmp.realmB.name}（${cmp.realmB.rank}）${cmp.realmEdge ? ` · 压制 +${cmp.realmEdge}` : ''}`}
    >
      <div className="zw-battle">
        <SideCard side="A" obj={aObj} score={cmp.scoreA} />
        <div className="zw-versus">VS</div>
        <SideCard side="B" obj={bObj} score={cmp.scoreB} />
      </div>

      <Caliber />

      <div className="zw-attrs">
        {ATTR_META.map((meta) => (
          <AttrRow key={meta.key} meta={meta} aVal={aE.attrs[meta.key]} bVal={bE.attrs[meta.key]} />
        ))}
      </div>

      <div className="zw-reasons__title">对抗推演依据（文献 / 小说）</div>
      <ul className="zw-reasons">{cmp.reasons.map((r, i) => <li key={i}>{r}</li>)}</ul>
      <div className="zw-effect">
        <span className="zw-effect__kicker">阵法演武效果</span>
        <p>{cmp.effect}</p>
      </div>

      {aObj.fused && (
        <div className="zw-fuse-note">
          <div className="zw-reasons__title">{SIDE_NAME.A} · 融合依据（{aE.title}）</div>
          <ul className="zw-reasons">{aE.reasons.map((r, i) => <li key={i}>{r}</li>)}</ul>
        </div>
      )}
      {bObj.fused && (
        <div className="zw-fuse-note">
          <div className="zw-reasons__title">{SIDE_NAME.B} · 融合依据（{bE.title}）</div>
          <ul className="zw-reasons">{bE.reasons.map((r, i) => <li key={i}>{r}</li>)}</ul>
        </div>
      )}
    </Section>
  )
}

/** 仅一侧有阵法时：展示该空间融合 / 单阵详情，提示填充另一侧以对比。 */
function SingleResult({ side, obj }) {
  const e = obj.entity
  const pow = Math.round(power(e))
  return (
    <Section
      className="page-card zw-result"
      title={`${SIDE_NAME[side]} · ${obj.fused ? '融合推演' : '单阵推演'}`}
      desc={`${e.title} · 自身战力 ${pow} · 另一空间待填充阵法后即可跨空间对比`}
    >
      {obj.fused && (
        <div className="zw-fuse-head">
          {obj.zhens.map((z, i) => (
            <span key={z.to} className="zw-fuse-head__member" style={{ color: z.accent }}>
              {i > 0 && <span className="zw-fuse-head__plus" aria-hidden>＋</span>}
              <span className="zw-fuse-head__sym" aria-hidden>{z.symbol}</span>
              {z.title}
            </span>
          ))}
          <span className="zw-fuse-head__eq" aria-hidden>⟶</span>
          <span className="zw-fuse-head__name">{e.title}</span>
        </div>
      )}
      <Caliber />
      <div className="zw-attrs">
        {ATTR_META.map((meta) => {
          const v = e.attrs[meta.key]
          return (
            <div className="zw-attr" key={meta.key}>
              <div className="zw-attr__head"><b title={meta.hint}>{meta.label}</b><span className="zw-attr__val">{v}</span></div>
              <div className="zw-bar"><span className="zw-bar__fill" style={{ width: `${v}%`, background: SIDE_COLOR[side] }} /></div>
            </div>
          )
        })}
      </div>
      {obj.fused && (
        <>
          <div className="zw-reasons__title">融合依据（文献 / 小说）</div>
          <ul className="zw-reasons">{e.reasons.map((r, i) => <li key={i}>{r}</li>)}</ul>
        </>
      )}
      <div className="zw-effect">
        <span className="zw-effect__kicker">{obj.fused ? '合阵效果' : '阵法效果'}</span>
        <p>{e.effect || `${e.title} 六维如上；往另一空间拖入阵法，即可演其对抗与相生相克之效。`}</p>
      </div>
    </Section>
  )
}

/* ============================ 页面主体 ============================ */

function ZhenWar() {
  const { t } = useI18n()
  // 两个空间合并为单一 state：跨空间「移动」必须在同一次更新里完成，
  // 否则读闭包旧值 + 两次 setState 会让快速连点 / 拖拽出现重复占用或丢失。
  const [spaces, setSpaces] = useState(() => ({
    A: { zhens: [...DEFAULT_A.zhens], treasures: [...DEFAULT_A.treasures] },
    B: { zhens: [...DEFAULT_B.zhens], treasures: [...DEFAULT_B.treasures] },
  }))
  const [target, setTarget] = useState('A')
  const [paletteOpen, setPaletteOpen] = useState(true)
  const [scenarioOpen, setScenarioOpen] = useState(false)
  // 首屏默认露出「洪荒招牌 + 先天至宝」两栏（不至于全部铺开，又让右键有落点）；
  // 载入预设时重挂素材库，改为展开「本局用到的栏目」。
  const [paletteSeed, setPaletteSeed] = useState({ version: 0, openKeys: ['zhen-novel', 'zhbao'] })
  const [ctx, setCtx] = useState(null)
  // 文明层筛选提升到主体：页首谱系、素材库、契谱三处共用一份 state，点层即联动。
  const [civFilter, setCivFilter] = useState('all')
  const jumpToPalette = () => {
    if (typeof window !== 'undefined') {
      window.requestAnimationFrame(() => {
        document.querySelector('.zw-palette')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      })
    }
  }
  const spaceA = spaces.A
  const spaceB = spaces.B

  /** 右击素材卡弹出菜单：加入 / 移出甲 · 乙。 */
  const openCtx = (kind, id, e) => {
    e.preventDefault()
    setCtx({ kind, id, x: e.clientX, y: e.clientY })
  }
  const ctxLabel = ctx
    ? (ctx.kind === 'zhen' ? resolveZhen(ctx.id)?.title : treasureById(ctx.id)?.name)
    : ''
  // 加入某侧是否会被「同源整器 ↔ 分化灵宝」互斥阻断：本卡未占用、且同组已有别的成员占用时阻断。
  const ctxBlockedFor = () => {
    if (!ctx) return false
    const occupied = new Set([...spaces.A.treasures, ...spaces.B.treasures])
    if (occupied.has(ctx.id)) return false
    const grp = EXCLUSIVE_GROUPS.find((g) => g.includes(ctx.id))
    if (!grp) return false
    return grp.some((m) => m !== ctx.id && occupied.has(m))
  }

  const keyOf = (kind) => (kind === 'zhen' ? 'zhens' : 'treasures')
  const otherSide = (side) => (side === 'A' ? 'B' : 'A')

  /** 全局唯一占用：点按已在当前空间则移除，在另一空间则原子移动过来。 */
  const toggleInSpace = (side, kind, id) => {
    const key = keyOf(kind)
    const other = otherSide(side)
    setSpaces((prev) => {
      const cur = prev[side][key]
      if (cur.includes(id)) {
        return { ...prev, [side]: { ...prev[side], [key]: cur.filter((x) => x !== id) } }
      }
      return {
        ...prev,
        [other]: { ...prev[other], [key]: prev[other][key].filter((x) => x !== id) },
        [side]: { ...prev[side], [key]: [...cur, id] },
      }
    })
  }

  /** 拖拽落点：落在乙即自甲移出，支持两个空间之间直接互拖。 */
  const dropInto = (side, type, id) => {
    const key = keyOf(type)
    const other = otherSide(side)
    setSpaces((prev) => {
      if (prev[side][key].includes(id)) return prev
      return {
        ...prev,
        [other]: { ...prev[other], [key]: prev[other][key].filter((x) => x !== id) },
        [side]: { ...prev[side], [key]: [...prev[side][key], id] },
      }
    })
  }
  /** 移除是明确删除，不复用 toggle（避免误把另一空间的同 id 移过来）。 */
  const removeFrom = (side, kind, id) => {
    const key = keyOf(kind)
    setSpaces((prev) => ({
      ...prev,
      [side]: { ...prev[side], [key]: prev[side][key].filter((x) => x !== id) },
    }))
  }
  const clearSpace = (side) => setSpaces((prev) => ({ ...prev, [side]: { zhens: [], treasures: [] } }))
  const clearAll = () => setSpaces({ A: { zhens: [], treasures: [] }, B: { zhens: [], treasures: [] } })
  const resetAll = () => {
    setSpaces({
      A: { zhens: [...DEFAULT_A.zhens], treasures: [...DEFAULT_A.treasures] },
      B: { zhens: [...DEFAULT_B.zhens], treasures: [...DEFAULT_B.treasures] },
    })
    setTarget('A')
    setPaletteOpen(true)
  }
  const swapSides = () => setSpaces((prev) => ({ A: prev.B, B: prev.A }))

  const spaceAObj = useMemo(() => buildSpaceEntity(spaceA), [spaceA])
  const spaceBObj = useMemo(() => buildSpaceEntity(spaceB), [spaceB])
  const cmp = useMemo(
    () => (spaceAObj && spaceBObj ? confront(spaceAObj.entity, spaceBObj.entity) : null),
    [spaceAObj, spaceBObj],
  )

  /** 载入预设战役时再做一次全局唯一保险：甲优先占用，乙剔重。 */
  const loadScenario = (sc) => {
    const aZ = [...new Set(sc.a.zhens)]
    const aT = [...new Set(sc.a.treasures)]
    const used = new Set([...aZ, ...aT])
    const bZ = [...new Set(sc.b.zhens)].filter((x) => !used.has(x))
    const bT = [...new Set(sc.b.treasures)].filter((x) => !used.has(x))
    setSpaces({ A: { zhens: aZ, treasures: aT }, B: { zhens: bZ, treasures: bT } })
    // 自动展开本局用到的栏目 + 收起预设区：点完立刻看到战场与可操作的卡片，不再一片空。
    const trKeys = [...aT, ...bT]
      .map(treasureById).filter(Boolean).map(groupOf).filter(Boolean)
    const zhenKeys = [...aZ, ...bZ].map((to) => {
      const z = resolveZhen(to)
      if (!z) return ''
      return z.group === 'sequence' ? 'zhen-sq' : z.group === 'novel' ? 'zhen-novel' : 'zhen-hh'
    }).filter(Boolean)
    setPaletteSeed((prev) => ({ version: prev.version + 1, openKeys: [...new Set([...trKeys, ...zhenKeys])] }))
    setScenarioOpen(false)
    setPaletteOpen(true)
    // 收起预设区会让文档高度骤减，视口可能停在空白处；载入后把战场带回视野。
    if (typeof window !== 'undefined') {
      window.requestAnimationFrame(() => {
        document.querySelector('.zw-stage')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      })
    }
  }

  const curSig = `${spaceA.zhens.slice().sort().join(',')}|${spaceA.treasures.slice().sort().join(',')}+++${spaceB.zhens.slice().sort().join(',')}|${spaceB.treasures.slice().sort().join(',')}`
  const scenSig = (sc) => `${sc.a.zhens.slice().sort().join(',')}|${sc.a.treasures.slice().sort().join(',')}+++${sc.b.zhens.slice().sort().join(',')}|${sc.b.treasures.slice().sort().join(',')}`
  const isActiveScenario = (sc) => scenSig(sc) === curSig

  const bothEmpty = !spaceAObj && !spaceBObj
  const stats = {
    zhenTotal: ZHEN_SEQUENCE.length + ZHEN_NOVEL.length + ZHEN_HONGHUANG.length,
    trTotal: TREASURE_LIST.length,
    used: spaceA.zhens.length + spaceA.treasures.length + spaceB.zhens.length + spaceB.treasures.length,
    free: ZHEN_SEQUENCE.length + ZHEN_NOVEL.length + ZHEN_HONGHUANG.length + TREASURE_LIST.length
      - (spaceA.zhens.length + spaceA.treasures.length + spaceB.zhens.length + spaceB.treasures.length),
    powA: spaceAObj ? Math.round(power(spaceAObj.entity)) : 0,
    powB: spaceBObj ? Math.round(power(spaceBObj.entity)) : 0,
  }

  return (
    <Page
      className="zhen-war"
      eyebrow="阵法 · 洪荒战场"
      title={t('nav.zhenWar')}
      subtitle={`素材库按 ${MATERIAL_GROUPS.length} 类目收录 ${ZHEN_SEQUENCE.length + ZHEN_NOVEL.length + ZHEN_HONGHUANG.length} 座阵法与 ${TREASURE_LIST.length} 件压阵之物（含后天功德至宝·轩辕剑 / 九州鼎、天地人三书、五行灵珠拆五颗、海外仙岛、补天五彩石 / 昊天镜 / 雷部三器，新增九霄雷罚 / 须弥芥子二阵）；可按名称 / 品第 / 起源搜索；各栏目默认收起、可点按或右键展开，搜索命中时自动展开对应栏目，载入预设战役时自动展开本局所用栏目。洪荒事件谱按 ${EVENT_ERAS.length} 个纪元排布 ${WAR_SCENARIOS.length} 件事件，每局预设战役即一件洪荒事件，悬停可读缘起与文献；事件谱整区与各纪元组均可收缩。${TREASURE_SETS.length} 式合成契覆盖全部素材与阵法，件件可入契；素材库只收法宝 / 灵根 / 洞天，不设人物神兽类目；右键任意卡片（含空间内卡片）可直接指定加入 / 移出甲、乙空间。战力按境界位阶分层：天道 ＞ 十二都天＋完整盘古斧 ＞ 都天阵基 ＞ 周天星斗 ＞ 其余，低阶不可单靠堆宝越级。拖入空间甲 / 空间乙：同空间多阵自动融合，跨空间自动对比，两空间之间可直接拖动移防；每件素材全局只用一次。开天三宝配十二都天大阵可反本归元，玄黄塔与功德量天尺则成「开天定衡量」。页首另设「洪荒文明谱系」，按 ${CIVILIZATION_TIERS.length} 层器物文明、${CIVILIZATION_STAGES.length} 段文明阶段与 ${CIVILIZATION_AXIOMS.length} 条公理收束全体系，默认收起可展开查阅；素材卡、阵法卡、契谱、事件谱与双空间亦按真源显示文明层级与相性；${CIVILIZATION_RELATIONS.length} 条层间演化关系逐条列出体系内实证、零空叙事，${ALL_FORMATIONS.length} 座阵法按制度三型归入文明阶段；点任一器物层可联动筛选素材库、阵法与合成契谱（阵法按依托层归入同一筛选轴），事件谱按 ${Object.keys(CIVILIZATION_DRIFT).length} 类文明时差解读阵容与纪元的错位并报出阵法归属，结果区另设甲乙文明对读（器物层＋阵法制度型）。文明维度只作解读不改战力。此为推演设定，非史实战力榜。`}
      accent="accent"
      shine
      gap="xl"
      actions={<><NewMark route="/zhen-war" /><BackButton /></>}
    >
      <CivilizationPanel civFilter={civFilter} onCivFilter={setCivFilter} onJump={jumpToPalette} />

      <Scenarios
        onLoad={loadScenario}
        activeSig={isActiveScenario}
        open={scenarioOpen}
        onToggle={() => setScenarioOpen((v) => !v)}
      />

      <Toolbar
        target={target}
        onTarget={setTarget}
        onReset={resetAll}
        onSwap={swapSides}
        onClearAll={clearAll}
        paletteOpen={paletteOpen}
        onToggle={() => setPaletteOpen((v) => !v)}
        stats={stats}
      />

      {/* 上方：素材库（全宽、类目筛选、可收起） → 下方：双空间 + 规则 + 对比结果 */}
      <div className="zw-stage">
        <Palette
          key={paletteSeed.version}
          target={target}
          spaceA={spaceA}
          spaceB={spaceB}
          onPick={(kind, id) => toggleInSpace(target, kind, id)}
          onContextMenu={openCtx}
          open={paletteOpen}
          initialOpenKeys={paletteSeed.openKeys}
          civFilter={civFilter}
          onCivFilter={setCivFilter}
        />

        <div className="zw-spaces">
          <SpaceDrop
            side="A"
            space={spaceA}
            onDrop={dropInto}
            onRemove={removeFrom}
            onClear={clearSpace}
            onContextMenu={openCtx}
            synthTitle={spaceAObj?.entity?._synthTitle}
            rootTitle={spaceAObj?.entity?._rootActive ? spaceAObj.entity._rootTitle : ''}
            entityPower={stats.powA}
          />
          <SpaceDrop
            side="B"
            space={spaceB}
            onDrop={dropInto}
            onRemove={removeFrom}
            onClear={clearSpace}
            onContextMenu={openCtx}
            synthTitle={spaceBObj?.entity?._synthTitle}
            rootTitle={spaceBObj?.entity?._rootActive ? spaceBObj.entity._rootTitle : ''}
            entityPower={stats.powB}
          />
        </div>
      </div>

      {/* 各空间的多宝合成契 / 互斥共融 */}
      <div className="zw-syn-grid">
        <SynergyPanel side="A" obj={spaceAObj} />
        <SynergyPanel side="B" obj={spaceBObj} />
      </div>

      {/* 结果 */}
      {bothEmpty ? (
        <Section className="page-card zw-result zw-result--warn" title="请拖入阵法">
          <p>从上方素材库拖阵法到「空间甲」「空间乙」，或在工具条选好目标空间后点选卡片。同空间多阵自动融合，两个空间之间自动对比；压阵之物落在哪个空间就只压那个空间。</p>
        </Section>
      ) : (!spaceAObj || !spaceBObj) ? (
        <SingleResult side={!spaceAObj ? 'B' : 'A'} obj={!spaceAObj ? spaceBObj : spaceAObj} />
      ) : (
        <CompareResult aObj={spaceAObj} bObj={spaceBObj} cmp={cmp} />
      )}

      <CivilizationDuel spaceA={spaceA} spaceB={spaceB} />

      <SetCodex civFilter={civFilter} onCivFilter={setCivFilter} />

      {/* 右击素材卡弹出的「加入 / 移出甲 · 乙」菜单 */}
      {ctx && (
        <>
          <div
            className="zw-ctx__backdrop"
            onClick={() => setCtx(null)}
            onContextMenu={(e) => { e.preventDefault(); setCtx(null) }}
          />
          <div
            className="zw-ctx"
            role="menu"
            style={{
              left: Math.min(ctx.x, (typeof window !== 'undefined' ? window.innerWidth : 9999) - 190),
              top: Math.min(ctx.y, (typeof window !== 'undefined' ? window.innerHeight : 9999) - 130),
            }}
          >
            <div className="zw-ctx__title">{ctxLabel}</div>
            <button
              type="button"
              className="zw-ctx__item"
              role="menuitem"
              disabled={ctxBlockedFor()}
              onClick={() => { toggleInSpace('A', ctx.kind, ctx.id); setCtx(null) }}
            >
              {spaces.A[ctx.kind === 'zhen' ? 'zhens' : 'treasures'].includes(ctx.id) ? '移出甲空间' : '加入甲空间'}
            </button>
            <button
              type="button"
              className="zw-ctx__item"
              role="menuitem"
              disabled={ctxBlockedFor()}
              onClick={() => { toggleInSpace('B', ctx.kind, ctx.id); setCtx(null) }}
            >
              {spaces.B[ctx.kind === 'zhen' ? 'zhens' : 'treasures'].includes(ctx.id) ? '移出乙空间' : '加入乙空间'}
            </button>
          </div>
        </>
      )}
    </Page>
  )
}

export default ZhenWar
