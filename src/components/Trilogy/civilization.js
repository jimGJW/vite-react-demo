/**
 * 遮天·完美三部曲 · 文明谱系（纯派生，唯一真源）
 * ===============================================================
 * 仿 /zhen-war 的 civilization.js 分层，但内容完全按三部曲实际设定重造：
 *   - 洪荒是「宝之三阶 + 地之三属」，三部曲是「仙道器物四阶 + 人道帝兵二阶」；
 *   - 洪荒的时差来自「开天一源分体跨纪」，三部曲的时差来自
 *     「前史遗泽跨书流传」——圣墟揭示的原初 / 诡异 / 尸骸 / 帝落在
 *     故事时间线上最前，却由最晚一部书补述；
 *   - 洪荒「道之力 ＞ 族之力 ＞ 制之力」，三部曲是
 *     「源之力 ＞ 仙之力 ＞ 帝之力 ＞ 生之力」，且天地越衰、人越近路尽。
 *
 * ⚠️ 依赖方向：本文件**只依赖 power.js**；artifacts.js / eras.js / sets.js
 *    都会引用本文件的层定义与 relationCap，故这里禁止反向 import 它们（成环）。
 *    所有数据一律由调用方注入，派生函数只读入参、不改写任何对象，
 *    **严禁参与战力 / 胜负 / 位阶计算**；器物 id 白名单也不得留在本模块。
 *
 * 双份真源须严格双向等价，由 tests/unit/trilogy.test.mjs 钉死：
 *    CIVILIZATION_LAYERS[].activeStages  ⇄  CIVILIZATION_STAGES[].layers
 *    CIVILIZATION_STAGES[].eras          ⇄  TRILOGY_ERAS[].stage（外部传入校验）
 */

import { REALM_GRADES, REALM_LADDER, ERA_POWER_BAND, TRILOGY_PEAK } from './power.js'

/* ---------------------------------------------------------------- 器物文明六层 */

/**
 * 六层器物文明。ceiling 是**该层最强器的理论极限**（不是每件固定值），
 * 与 power.js 的境界档 ceiling 同源引用，避免两处各写一份数字。
 * activeStages 与 CIVILIZATION_STAGES[].layers 是同一张 6×5 表的两个视图。
 */
export const CIVILIZATION_LAYERS = Object.freeze([
  {
    key: 'lujin', name: '路尽遗器', short: '路尽', order: 1,
    ceiling: TRILOGY_PEAK,
    activeStages: ['yuandao', 'lujin'],
    tenet: '铜棺之主自葬高原所留，非炼器可得；一器即是一段被掩埋的创世史。',
    legacy: '三世铜棺 · 石罐 · 花粉路祖种',
  },
  {
    key: 'xiandiqi', name: '仙帝器', short: '帝器', order: 2,
    ceiling: REALM_GRADES.find((g) => g.key === 'xiandi').ceiling,
    activeStages: ['yuandao', 'xiandao', 'lujin'],
    tenet: '仙帝手笔或准仙帝倾力所炼，可斩断时间长河的一角。',
    legacy: '大罗剑胎 · 起源古器之骨冠与白骨杖',
  },
  {
    key: 'xianwangqi', name: '仙王 · 准帝器', short: '王器', order: 3,
    ceiling: REALM_GRADES.find((g) => g.key === 'zhunxiandi').ceiling,
    activeStages: ['yuandao', 'xiandao', 'lujin'],
    tenet: '仙古大战的主力遗器，仙王器与准仙帝所炼古器同列此层。',
    legacy: '小塔 · 世界树幼苗 · 仙古祖坛 · 万物土',
  },
  {
    key: 'xianqi', name: '仙器 · 仙药', short: '仙器', order: 4,
    ceiling: REALM_GRADES.find((g) => g.key === 'zhenxian').ceiling,
    activeStages: ['xiandao', 'dihuang', 'mofa', 'lujin'],
    tenet: '真仙层级器物与不死药，人道帝兵难以撼动，却可被大帝温养。',
    legacy: '青铜仙殿 · 成仙鼎 · 九转仙丹 · 长生药',
  },
  {
    key: 'dibing', name: '帝兵 · 皇兵', short: '帝兵', order: 5,
    ceiling: REALM_GRADES.find((g) => g.key === 'dadi').ceiling,
    activeStages: ['dihuang', 'mofa', 'lujin'],
    tenet: '人道绝巅以天心印记铸极道帝兵，镇一个时代，也是末法时代的上限。',
    legacy: '吞天魔罐 · 无始钟 · 天帝鼎 · 虚空镜',
  },
  {
    key: 'xianzhen', name: '圣兵 · 仙珍', short: '仙珍', order: 6,
    ceiling: REALM_GRADES.find((g) => g.key === 'shengzhe').ceiling,
    activeStages: ['xiandao', 'dihuang', 'mofa', 'lujin'],
    tenet: '仙金与母气是铸兵之基，本身不成极道，却贯穿三部曲始终。',
    legacy: '龙纹黑金 · 仙泪绿金 · 万物母气 · 世界石',
  },
])

/* ---------------------------------------------------------------- 文明五阶段 */

/**
 * 五段文明阶段，与 TRILOGY_ERAS（10 段纪元）逐段对齐。阶段不自带 min/max，
 * 也不再复写「量级带取 ERA_POWER_BAND.xxx」的说明文字（旧 powerNote 字段零消费，
 * 且把同一份出处抄了五遍）：由守卫逐段用 eras 反查 ERA_POWER_BAND 即可。
 */
export const CIVILIZATION_STAGES = Object.freeze([
  {
    key: 'yuandao', name: '原道之世', order: 1,
    eras: ['yuanchu', 'diluo'],
    layers: ['lujin', 'xiandiqi', 'xianwangqi'],
    tenet: '源之力：铜棺之主祭道之上，尸骸仙帝证得首位仙帝，黑暗自此埋根。',
  },
  {
    key: 'xiandao', name: '仙道之世', order: 2,
    eras: ['xiangu', 'luangu'],
    layers: ['xiandiqi', 'xianwangqi', 'xianqi', 'xianzhen'],
    tenet: '仙之力：仙古大战折尽仙王，乱古石昊由搬血一路证到仙帝、独断万古。',
  },
  {
    key: 'dihuang', name: '帝皇之世', order: 3,
    eras: ['shenhua', 'taigu', 'huanggu'],
    layers: ['xianqi', 'dibing', 'xianzhen'],
    tenet: '帝之力：仙路已断，人道以天心印记称帝，古皇与大帝轮替镇世。',
  },
  {
    key: 'mofa', name: '末法之世', order: 4,
    eras: ['houhuanggu'],
    layers: ['xianqi', 'dibing', 'xianzhen'],
    tenet: '生之力：天地法则最衰，叶凡以圣体逆活九世成红尘仙，举天庭飞仙。',
  },
  {
    key: 'lujin', name: '路尽之世', order: 5,
    eras: ['jueling', 'gaoyuan'],
    layers: ['lujin', 'xiandiqi', 'xianwangqi', 'xianqi', 'dibing', 'xianzhen'],
    tenet: '路尽之力：绝灵之后地球复苏，前史遗器尽出，三帝共赴高原终局。',
  },
])

/* ---------------------------------------------------------------- 公理 */

/** 五条公理（含标尺口径），guard 指向单测用例名，防止注释与数据漂移。 */
export const CIVILIZATION_AXIOMS = Object.freeze([
  {
    key: 'order', icon: '◈',
    text: '器物品第 = 文明位阶：路尽遗器 ＞ 仙帝器 ＞ 仙王器 ＞ 仙器 ＞ 帝兵 ＞ 仙珍。库内排列顺序即层级，同层按战力降序而层级不交叠；文明位阶不等于逐件战力序。',
    guard: '三部曲器物层级不变量',
  },
  {
    key: 'decline', icon: '◉',
    text: '天地在衰而人在进：仙古仙王满地，荒古只余大帝，末法甚至难成仙；但个体反而从至尊走到路尽。故后段纪元的量级带跨度最大属设定使然。',
    guard: '三部曲纪元量级带不变量',
  },
  {
    key: 'timeline', icon: '◎',
    text: '三部曲故事时间线单向：原初·诡异 → 尸骸·帝落 → 仙古 → 乱古 → 冥古·神话 → 太古 → 荒古 → 后荒古 → 绝灵 → 高原终局。圣墟补述的前史在时间线最前，不在最后。',
    guard: '三部曲纪元顺序与阶段归属',
  },
  {
    key: 'source', icon: '◇',
    text: '前史源器跨纪流传不算时差：三世铜棺、大罗剑胎、成仙鼎等本出原初或仙古，后世沿用是「遗泽」；只有非源器越出自身活跃纪元才算跨期沿用。',
    guard: '三部曲事件时差不变量',
  },
  {
    key: 'dual', icon: '✦',
    text: '两套口径不可互代：REALM_GRADES 是境界位阶的理论极限，ERA_POWER_BAND 是事件在文明史中的量级刻度；事件 power 不得当作人物实时战力。',
    guard: '三部曲战力标尺不变量',
  },
])

/* ---------------------------------------------------------------- 层间演化关系 */

export const CIVILIZATION_RELATION_KINDS = Object.freeze({
  sanhua: { key: 'sanhua', name: '散化', color: '#8b7cf6', note: '高层器物崩解 / 分体，降为下层之用' },
  yanhua: { key: 'yanhua', name: '演化', color: '#3f9d8f', note: '制度与炼器之法下移，后世仿前代而作' },
  fanben: { key: 'fanben', name: '返本', color: '#e0764a', note: '下层重铸为上层，须指向更高层且守 80% 封顶' },
  xiangji: { key: 'xiangji', name: '相济', color: '#d8a441', note: '两层相互加持，不改变各自位阶' },
})

/** 返本封顶比例：与洪荒 80% 规则同义，但按三部曲器物层上限重算。 */
export const RELATION_CAP_RATIO = 0.8

export const CIVILIZATION_RELATIONS = Object.freeze([
  {
    key: 'lujin-xiandiqi', from: 'lujin', to: 'xiandiqi', kind: 'sanhua', name: '高原散化',
    basis: '三世铜棺之主自葬高原，骨灰与石罐散出；大罗剑胎、起源古器皆后世准仙帝 / 仙帝取前史遗泽所炼。',
  },
  {
    key: 'xiandiqi-xianwangqi', from: 'xiandiqi', to: 'xianwangqi', kind: 'sanhua', name: '帝器降格',
    basis: '仙古一战后仙帝器失主，残器与法则碎片沦为仙王器层级，小塔即历多主而降。',
  },
  {
    key: 'xianwangqi-xianqi', from: 'xianwangqi', to: 'xianqi', kind: 'yanhua', name: '仙古遗法',
    basis: '仙王器与仙古祖坛的符文传承，被后世以真仙级材料仿铸为青铜仙殿、成仙鼎一类仙器。',
  },
  {
    key: 'xianqi-dibing', from: 'xianqi', to: 'dibing', kind: 'yanhua', name: '人道仿仙',
    basis: '仙路断绝后，大帝以仙金仿仙器形制铸极道帝兵，天帝鼎、吞天魔罐皆由此路。',
  },
  {
    key: 'dibing-xianzhen', from: 'dibing', to: 'xianzhen', kind: 'sanhua', name: '帝兵解体',
    basis: '帝兵失主或战时自毁，仙金与母气重归材料层，等待下一次铸兵。',
  },
  {
    key: 'xianzhen-dibing', from: 'xianzhen', to: 'dibing', kind: 'fanben', name: '仙金铸兵',
    basis: '龙纹黑金、万物母气等重铸为极道帝兵；合算不得超过帝兵层上限的 80%。',
  },
  {
    key: 'dibing-xianqi', from: 'dibing', to: 'xianqi', kind: 'fanben', name: '红尘温养',
    basis: '帝兵经红尘仙长久温养可晋仙器；末法以帝身成仙即此路，合算不得超过仙器层上限的 80%。',
  },
  {
    key: 'xianqi-xianwangqi', from: 'xianqi', to: 'xianwangqi', kind: 'xiangji', name: '王法加持',
    basis: '仙器受仙王法则加持而显王器之威，本体位阶不变，故只记相济不记晋阶。',
  },
])

/* ---------------------------------------------------------------- 事件时差 */

export const CHRONICLE_DRIFT = Object.freeze({
  aligned: {
    key: 'aligned', label: '本期契合', icon: '◉', accent: '#3f9d8f',
    hint: '事件所用器物全部出自本期活跃层，无跨纪遗留。',
  },
  heritage: {
    key: 'heritage', label: '前史遗泽', icon: '◇', accent: '#8b7cf6',
    hint: '源器出自更早纪元但属前史一脉，跨纪流传不计为时差。',
  },
  borrowed: {
    key: 'borrowed', label: '跨期沿用', icon: '◈', accent: '#e0764a',
    hint: '非源器越出自身活跃纪元被后世沿用，是真正的文明时差。',
  },
  mixed: {
    key: 'mixed', label: '多纪并用', icon: '✦', accent: '#d8a441',
    hint: '同局兼有本期器物与越期器物，或跨两个以上前代纪元。',
  },
})

/*
 * 前史源器白名单**不在本文件**：真源是 artifacts.js 器物对象的 heritage 标记，
 * 由该文件的 SOURCE_ARTIFACT_IDS 派生后经 options.sourceIds 注入。
 * 纯派生模块不持有任何器物 id，避免体系里出现第二份器物清单。
 */

/* ---------------------------------------------------------------- 基础查询 */

export const civilizationLayer = (key) => CIVILIZATION_LAYERS.find((c) => c.key === key)
export const civilizationStage = (key) => CIVILIZATION_STAGES.find((s) => s.key === key)
export const civilizationStageOfEra = (era) => CIVILIZATION_STAGES.find((s) => s.eras.includes(era))

/** 层位序只供本模块派生使用，不再对外转发一份同名查询。 */
const civilizationOrder = (key) => civilizationLayer(key)?.order ?? 0

/**
 * 返本封顶的唯一算法：目标层理论极限 × 80%，向下取整。
 * 关系边实证（civilizationRelationEvidence）与铸器契谱（sets.js）共用此函数，
 * 禁止两处各算一遍 239 / 319。
 */
export const relationCap = (rel) => Math.floor(
  (civilizationLayer(rel?.to)?.ceiling ?? 0) * RELATION_CAP_RATIO,
)

/** 器物卡短标签：层级名 + 在该层的位次，不另存一份层名。 */
export const civilizationOfArtifact = (art) => {
  const layer = civilizationLayer(art?.layer)
  return layer ? { key: layer.key, name: layer.name, short: layer.short, order: layer.order } : null
}

/* ---------------------------------------------------------------- 画像派生 */

/**
 * 器物集合画像：最高层、层数、跨度、是否跨仙道 / 人道两界。
 * 纯派生，只读入参，不改 civilizationProfile 的旧语义。
 */
export function artifactProfile(artifacts = []) {
  const layers = [...new Set(artifacts.map((a) => a?.layer).filter(Boolean))]
    .sort((a, b) => civilizationOrder(a) - civilizationOrder(b))
  const byLayer = Object.fromEntries(CIVILIZATION_LAYERS.map((c) => [c.key, 0]))
  for (const a of artifacts) if (a?.layer in byLayer) byLayer[a.layer] += 1
  const orders = layers.map(civilizationOrder)
  const top = layers[0] || null
  const bottom = layers[layers.length - 1] || null
  const span = orders.length ? Math.max(...orders) - Math.min(...orders) + 1 : 0
  return {
    layers, byLayer, top, bottom, span, count: artifacts.length,
    crossBand: Boolean(top && bottom && civilizationOrder(top) <= 4 && civilizationOrder(bottom) >= 5),
  }
}

/** 一组器物的文明相性短句，只作解读。 */
export function civilizationHarmony(artifacts = []) {
  const p = artifactProfile(artifacts)
  if (!p.count) return { label: '空阵', note: '无器物可推文明层', accent: '#8a8f9c' }
  const topName = civilizationLayer(p.top)?.name || ''
  if (p.crossBand) return { label: '仙凡相济', note: `${topName}压阵、人道帝兵承法，跨两界而不越位`, accent: '#d8a441' }
  return { label: '同层凝练', note: `${topName} · ${p.layers.length} 层器物 / 跨 ${p.span} 层`, accent: '#3f9d8f' }
}

/* ---------------------------------------------------------------- 事件时差派生 */

/**
 * 单局事件的文明解读。resolve(id) → 器物对象；sourceIds 由调用方注入。
 * 判据（与洪荒「源宝豁免」同构）：
 *   ① 无器物 → aligned（纯人物局，不伪造归属）
 *   ② 所有越期器物都在 sourceIds → heritage
 *   ③ 同局既有本期器物又有非源越期器物，或跨 ≥2 个前代纪元 → mixed
 *   ④ 其余越期 → borrowed
 * 未注入 sourceIds 时一律按越期处理，不擅自豁免；未注入 resolve 时
 * unresolved 会如实报出未解析的引用数，不再静默伪装成「本期契合」。
 */
export function civilizationOfEvent(ev, resolve, options = {}) {
  const { sourceIds = [] } = options
  const src = new Set(sourceIds)
  const ids = [...new Set(ev?.artifacts || [])]
  const arts = typeof resolve === 'function' ? ids.map(resolve).filter(Boolean) : []
  const profile = artifactProfile(arts)
  const stage = civilizationStageOfEra(ev?.era)
  const activeLayers = stage?.layers || []
  // 时差按「器物活跃纪元」而非「层的活跃阶段」判：帝兵铸于荒古、用于末法，
  // 同属帝皇/末法两阶段却仍是跨纪沿用；层阶段只保留在 activeLayers 里作解读。
  const activeHere = arts.filter((a) => (a.activeEras || []).includes(ev?.era))
  const offEra = arts.filter((a) => !(a.activeEras || []).includes(ev?.era))
  const exempt = offEra.filter((a) => src.has(a.id))
  const realCross = offEra.filter((a) => !src.has(a.id))
  const originEras = [...new Set(offEra.map((a) => a.originEra).filter(Boolean))]
  let alignment = 'aligned'
  if (offEra.length > 0) {
    // ① 越期器物全是前史源器 → 遗泽，不计时差
    // ② 夹有本期器物 / 源器与非源器混用 / 越期器物出自多个前代纪元 → 多纪并用
    // ③ 纯非源器越期且无本期器物 → 跨期沿用
    // ⚠️ 此处用 originEra 而非层的 activeStages：后者是阶段级粗表，
    //    一件仙器天然活跃 4 段阶段，拿它判「多纪并用」会把所有借用局都误判。
    if (realCross.length === 0) alignment = 'heritage'
    else if (activeHere.length > 0 || exempt.length > 0 || originEras.length > 1) alignment = 'mixed'
    else alignment = 'borrowed'
  }
  const drift = CHRONICLE_DRIFT[alignment]
  const layerNames = profile.layers.map((k) => civilizationLayer(k)?.name).filter(Boolean)
  const note = alignment === 'aligned'
    ? `本期契合 · ${layerNames.join(' / ') || '无器物'}，器物全部活跃于「${stage?.name || ''}」本期纪元`
    : `${drift.label} · ${layerNames.join(' / ')}；本期活跃层 ${activeLayers.length} 层，越期器物 ${offEra.length} 件（源器 ${exempt.length} / 非源 ${realCross.length}）`
  return {
    alignment, label: drift.label, icon: drift.icon, accent: drift.accent,
    hint: drift.hint, note,
    artifactTotal: ids.length, resolved: arts.length, unresolved: ids.length - arts.length,
    layers: profile.layers, top: profile.top, span: profile.span,
    activeLayers, driftLayers: [...new Set(offEra.map((a) => a.layer))],
    activeCount: activeHere.length, driftCount: offEra.length,
    sourceCount: exempt.length, crossCount: realCross.length,
    originEras, stage: stage?.key || null, stageName: stage?.name || '',
    gradeKeys: [...new Set(arts.map((a) => a.grade).filter(Boolean))],
  }
}

/* ---------------------------------------------------------------- 6×5 活跃矩阵 */

/**
 * 器物层 × 文明阶段的活跃矩阵，两份真源由守卫钉为严格双向等价。
 * active 由两份真源**共同确认**（页面注释一直这么写，旧实现却只认 fromLayer）；
 * drift 改为「该层曾在更早阶段活跃、本阶段却不活跃」的派生判据，不再写死
 * layer.order<=3 && stage.order>=4，也就不会再出现「活跃格同时标时差」。
 */
export function civilizationMatrix() {
  return CIVILIZATION_LAYERS.map((layer) => ({
    key: layer.key, name: layer.name, order: layer.order,
    cells: CIVILIZATION_STAGES.map((stage) => {
      const fromLayer = layer.activeStages.includes(stage.key)
      const fromStage = stage.layers.includes(layer.key)
      const active = fromLayer && fromStage
      const earlierActive = CIVILIZATION_STAGES.some(
        (s) => s.order < stage.order && layer.activeStages.includes(s.key),
      )
      return {
        stage: stage.key, stageName: stage.name,
        active, fromLayer, fromStage,
        drift: !active && earlierActive,
      }
    }),
  }))
}

/* ---------------------------------------------------------------- 关系实证 */

/**
 * 一条演化边的实证：从事件谱里取「两端器物同局共现」与「同纪活跃层共现」。
 * 与洪荒同构，但三部曲事件用 artifacts 数组而非契成员。
 */
export function civilizationRelationEvidence(rel, { events = [], resolve } = {}) {
  const resolveFn = typeof resolve === 'function' ? resolve : () => null
  const cooccurrence = []
  for (const ev of events) {
    const arts = (ev.artifacts || []).map(resolveFn).filter(Boolean)
    const from = arts.filter((a) => a.layer === rel.from)
    const to = arts.filter((a) => a.layer === rel.to)
    if (from.length && to.length) {
      cooccurrence.push({ id: ev.id, name: ev.name, from: from.length, to: to.length })
    }
  }
  const fromLayer = civilizationLayer(rel.from)
  const toLayer = civilizationLayer(rel.to)
  const sharedStages = fromLayer.activeStages.filter((s) => toLayer.activeStages.includes(s))
  const isReturn = rel.kind === 'fanben'
  const cap = isReturn ? relationCap(rel) : null
  return {
    key: rel.key, cooccurrence, count: cooccurrence.length + sharedStages.length,
    sharedStages, cap,
    validReturn: !isReturn || civilizationOrder(rel.to) < civilizationOrder(rel.from),
    evidenced: cooccurrence.length + sharedStages.length > 0,
  }
}

export function civilizationRelationCoverage({ events = [], resolve } = {}) {
  const rows = CIVILIZATION_RELATIONS.map((rel) => civilizationRelationEvidence(rel, { events, resolve }))
  return {
    totalEdges: rows.length,
    evidencedEdges: rows.filter((r) => r.evidenced).length,
    totalEvidence: rows.reduce((n, r) => n + r.count, 0),
    byKind: Object.fromEntries(Object.keys(CIVILIZATION_RELATION_KINDS).map(
      (k) => [k, CIVILIZATION_RELATIONS.filter((r) => r.kind === k).length],
    )),
    rows,
  }
}

/* ---------------------------------------------------------------- 覆盖统计 */

/**
 * 全体系覆盖统计：器物逐层、事件逐纪元 / 阶段 / 部曲、时差四类、人物境界分布、
 * 未解析引用数、铸器契逐边 / 逐纪元分布与器物覆盖率、关系边实证、矩阵活跃格。
 * 页面与守卫共用，避免各处再算一次；sets 由调用方注入，本模块不 import 它。
 */
export function civilizationCoverage({
  artifacts = [], events = [], figures = [], eras = [], sets = [], resolve, sourceIds = [],
} = {}) {
  const resolveFn = typeof resolve === 'function' ? resolve : () => null
  const byLayer = Object.fromEntries(CIVILIZATION_LAYERS.map((c) => [c.key, 0]))
  for (const a of artifacts) if (a.layer in byLayer) byLayer[a.layer] += 1
  const byEra = Object.fromEntries(eras.map((e) => [e.key, 0]))
  const byStage = Object.fromEntries(CIVILIZATION_STAGES.map((s) => [s.key, 0]))
  const drifts = Object.fromEntries(Object.keys(CHRONICLE_DRIFT).map((k) => [k, 0]))
  // 部曲键由注入的 eras 派生，不在纯派生模块里另写一份书名表。
  const byBook = Object.fromEntries([...new Set(eras.map((e) => e.book).filter(Boolean))].map((k) => [k, 0]))
  const eraBook = Object.fromEntries(eras.map((e) => [e.key, e.book]))
  let unresolvedTotal = 0
  for (const ev of events) {
    if (ev.era in byEra) byEra[ev.era] += 1
    const st = civilizationStageOfEra(ev.era)
    if (st) byStage[st.key] += 1
    const book = eraBook[ev.era]
    if (book in byBook) byBook[book] += 1
    const civ = civilizationOfEvent(ev, resolveFn, { sourceIds })
    drifts[civ.alignment] += 1
    unresolvedTotal += civ.unresolved
  }
  const byGrade = Object.fromEntries(REALM_GRADES.map((g) => [g.key, 0]))
  for (const f of figures) if (f.grade in byGrade) byGrade[f.grade] += 1
  // 契谱：按演化边 / 纪元分布，以及「成员 ∪ 产物」的器物覆盖率。
  const setByRelation = Object.fromEntries(CIVILIZATION_RELATIONS.map((r) => [r.key, 0]))
  const setByEra = Object.fromEntries(eras.map((e) => [e.key, 0]))
  const setArtifacts = new Set()
  let setEvidenceTotal = 0
  for (const set of sets) {
    if (set.relation in setByRelation) setByRelation[set.relation] += 1
    if (set.era in setByEra) setByEra[set.era] += 1
    setEvidenceTotal += (set.events || []).length
    for (const id of [...(set.requires || []), ...(set.result ? [set.result] : [])]) setArtifacts.add(id)
  }
  const matrix = civilizationMatrix()
  const activeCells = matrix.reduce((n, row) => n + row.cells.filter((c) => c.active).length, 0)
  const relations = civilizationRelationCoverage({ events, resolve: resolveFn })
  return {
    artifactTotal: artifacts.length, byLayer,
    eventTotal: events.length, byEra, byStage, byBook, drifts, unresolvedTotal,
    figureTotal: figures.length, byGrade,
    ladderTotal: REALM_LADDER.length,
    matrixActive: activeCells,
    bandTotal: Object.keys(ERA_POWER_BAND).length,
    relations,
    sourceTotal: sourceIds.length,
    setTotal: sets.length, setByRelation, setByEra, setEvidenceTotal,
    setArtifactCoverage: setArtifacts.size,
  }
}
