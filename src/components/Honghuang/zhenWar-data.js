/* =====================================================================
   洪荒战场 · 阵法对抗 / 融合 / 对比引擎（推演设定 · 文献 / 小说本源）
   ---------------------------------------------------------------------
   纯函数模块，零依赖。输入为 zhenList.js 中的阵法配置（含 school / element /
   scale / attrs / restrains），输出对抗、融合或多阵对比的结果，供 ZhenWar 渲染。

   判定根基（回应「需以古代文献 + 洪荒小说主流观念为据」）：
   所有判定都先经 relation(阵A, 阵B) 求出两阵的「本源关系」——
     · 死敌    ：巫族（十二都天）↔ 妖族（周天星斗）——洪荒流「巫妖大战」主流
     · 同源相生：道统一脉（易道 / 数术 / 兵家同源《易》黄老）或佛门一脉，可相生相融
     · 佛道异源：佛家（六道）↔ 道统，佛道之争、各擅胜场
     · 仙妖异源：妖 / 巫 ↔ 道统 / 佛，封神 / 洪荒主流的妖巫 vs 道佛
   再叠加 五行生克（尚书洪范 / 黄帝内经）与 规模品级（小说 / 文献定性），
   由此同时推导出「对抗胜负」与「融合增益 / 内耗」——融合能否相生，正是判断
   对抗能否分高下、融合是否安稳的共同根源。

   多宝同处一空间另有两层规则（TREASURE_SETS / treasureSynergy）：
     · 合成契：开天三宝（混沌钟 / 太极图 / 盘古幡）配十二都天神煞大阵可合成
       盘古斧；诛仙四剑配阵图成诛仙剑阵；弑神枪＋灭世大磨＋黑莲成魔祖灭世等。
     · 互斥共融：巫妖不两立 / 玄魔龙汉之仇 / 佛魔正邪 / 阐截同门相残 /
       功德杀伐相冲为互斥；同源、五行相生、契内锁合为共融。
       契内诸宝气机归一，不再按原族裔互斥（否则盘古斧无从合成）。
     · 开天一源（KAITIAN_SOURCE_IDS）：盘古开天，混沌诸宝本出一源，开天后
       碎裂化生无数灵宝 / 灵根——斧分三宝、青莲分四花（莲台）/ 五叶（五方旗）/
       一茎（弑神枪）/ 三清证道三宝，玄黄功德凝成玄黄塔与功德量天尺（此二宝
       **开天后**方成，故品第另立「后天功德至宝」，位在先天至宝之下
       （文明层级与库内排序：混沌至宝 ＞ 先天至宝 ＞ 后天功德至宝；
        六层器物文明与五段文明阶段的唯一真源见 civilization.js）。
       成员之间虽后天分属死敌，本源归一不作互斥（故混沌青莲与混沌钟
       不相冲）；非成员仍照常按阵营判。

   重要：本模块皆为**推演设定**，用于趣味模拟洪荒流「阵法对抗、融合与群阵对比」，
   非史实战力榜，不宣称某阵真实强于某阵；文献 / 小说出处均已在 zhenList 标注。
   ===================================================================== */
import { zhenByPath, ZHEN_TIER_POWER } from './zhenList.js'
import {
  TREASURE_LIST, treasureById, treasureFaction,
  BANNER_IDS, LOTUS_IDS, HUNDUN_IDS, KAITIAN_IDS, GONGDE_IDS,
  SANQING_ZHENGDAO_IDS, QINGLIAN_SOURCE_IDS, KAITIAN_SOURCE_IDS,
  JINLINGZHU_IDS,
} from './treasureList.js'
import { REALM_TIERS, realmRank, realmName, realmEdge, REALM_ASCENTS } from './realm.js'

// 开天三宝 / 功德双器 id 的唯一真源在 treasureList.js，此处仅转出以保持既有引用不变
export { KAITIAN_IDS, GONGDE_IDS }

/** rank → 境界名称（裸阵法配置没有 _realmRank 时兜底用）。 */
const rankName = (rank) => realmName(REALM_TIERS.find((r) => r.rank === rank)?.key || 'fan')

/** 六维表征元数据：键 / 中文标签 / 释义（仅作可视化表征，不参与胜负判定）。 */
export const ATTR_META = [
  { key: 'atk', label: '攻伐', hint: '杀伐锐气，正面破敌之力' },
  { key: 'def', label: '守御', hint: '结界稳固，御敌于外之能' },
  { key: 'trap', label: '困锁', hint: '围困锁拿，令敌不得脱身' },
  { key: 'illusion', label: '幻化', hint: '虚实变幻，乱敌之心神' },
  { key: 'speed', label: '变化', hint: '运转迅疾，枢机之灵动' },
  { key: 'momentum', label: '气势', hint: '阵势规模，笼罩天地之威' },
]

/** 本源流派归系：道统一脉（易道 / 数术 / 兵家）可相生；佛门一脉；妖族；巫族。 */
const LINEAGE = {
  易道: '道统', 数术: '道统', 兵家: '道统',
  佛家: '佛', 妖族: '妖', 巫族: '巫',
}
const lineageOf = (school) => LINEAGE[school] || '异'

/** 五行生克（尚书洪范 / 黄帝内经）：我克、我生。 */
const WUXING_KE = { 金: '木', 木: '土', 土: '水', 水: '火', 火: '金' }
const WUXING_SHENG = { 木: '火', 火: '土', 土: '金', 金: '水', 水: '木' }

/** 小说主流克制（洪荒流）：都天克星斗（以力破巧）；星斗笼罩天地压数术小阵。 */
const NOVEL_RESTRAIN = {
  '/zhen-dutian': ['/zhen-xingdou'],
  '/zhen-xingdou': ['/zhen-yiyuan', '/zhen-liangyi', '/zhen-jiugong'],
}

/**
 * 反本归元体系（回应「混沌钟 / 太极图 / 盘古幡为何与十二都天互斥」）：
 * 洪荒流主流：盘古斧开天后一气分三——混沌钟、太极图、盘古幡；十二都天
 * 神煞大阵凝的就是「盘古真身」。故三宝与都天体系
 * 本出一体：巫妖虽为死敌，一旦「反本归元」，气机同归盘古一源，不复相冲。
 * 分档：一宝引动 → 斧影虚体；二宝 → 斧形半凝；三宝齐 → 开天斧实体。
 */
export const PANGU_ROOT_IDS = [...KAITIAN_IDS, 'dutianqi']

/**
 * 本源归元体系（「同源分体 → 聚齐归一」的通用规则）
 * ---------------------------------------------------------------------
 * 洪荒流里凡「一体分化」者，分则各承一脉、聚则返本还源：归元之际本出一源，
 * 故不按分化后的族裔 / 阵营互斥，反得「本源归一」共融。三系同理：
 *  · 盘古系：盘古斧一气分三宝，须都天大阵承载；一宝虚体 / 二宝半凝 / 三宝实体。
 *  · 青莲系：混沌青莲解体，花化四莲台、叶化五方旗、茎化弑神枪；造化青莲又分三清证道三宝。
 *    四莲齐只是「四花归位」，须再聚五方旗（叶）方成混沌青莲，本源道标同在则成完全体。
 *  · 开天一源：盘古开天，混沌诸宝本出一源，开天后碎裂化生无数灵宝 / 灵根。凡在
 *    KAITIAN_SOURCE_IDS 内者，虽后天分属玄佛 / 巫妖 / 魔道，本源之气仍归一，
 *    故混沌青莲与混沌钟不相冲。此系覆盖跨体系配对（如青莲系 × 盘古系）。
 * 判定为「两件同属任一已激活体系」即豁免（求体系交集，见 treasureSynergy），
 * 非体系成员（如魔道 / 封神诸宝）仍照常按巫妖、佛魔等规则互斥。
 * @type {Array<{id:string,name:string,cores:string[],members:string[],zhen?:string,
 *   tiers:Array<{count:number,title:string}>,basis:string}>}
 */
export const REUNION_SYSTEMS = [
  {
    id: 'pangu', name: '反本归元',
    cores: KAITIAN_IDS, members: PANGU_ROOT_IDS, zhen: '/zhen-dutian',
    tiers: [
      { count: 1, title: '盘古斧 · 虚体' },
      { count: 2, title: '盘古斧 · 半凝' },
      { count: 3, title: '盘古斧 · 实体' },
    ],
    basis: '开天三宝为盘古斧一气所化，虽在巫妖大战中分属两脉，返本归元时同出盘古一体，气机归一、不复相冲',
  },
  {
    id: 'qinglian', name: '四莲归元',
    cores: LOTUS_IDS, members: QINGLIAN_SOURCE_IDS, zhen: null,
    // 三莲起方「归元」：二莲只成虚影契，仍照常按佛魔 / 玄门判互斥，避免豁免过宽
    tiers: [
      { count: 3, title: '莲台渐凝' },
      { count: 4, title: '青莲 · 四花归位' },
    ],
    basis: '造化 / 功德 / 业火 / 灭世四座十二品莲台本为混沌青莲之四花，虽分归玄门 / 佛门 / 魔道、有佛魔正邪之别，三莲以上归元时同出青莲一源，故不作互斥；然四花只是花归位，须五方旗（叶）齐聚方成混沌青莲',
  },
  {
    id: 'kaitian-source', name: '开天一源',
    cores: KAITIAN_SOURCE_IDS, members: KAITIAN_SOURCE_IDS, zhen: null,
    // 二件同出一源即本源相引：混沌青莲（玄门）与混沌钟（妖族）等跨体系配对由此豁免
    tiers: [
      { count: 2, title: '本源相引' },
      { count: 4, title: '开天一源' },
      { count: 8, title: '万宝同源' },
    ],
    basis: '盘古开天，混沌诸宝本出一源：斧化开天三宝，青莲解体为四莲 / 五方旗 / 弑神枪（花径）/ 三清证道三宝，莲子根须化诸般先天灵根，开天后更碎裂化生无数灵宝。虽分化后分属巫妖 / 玄佛 / 魔道，本源归一之气不以后天阵营相冲',
  },
]

/** 本源权重：道统 / 佛门有典籍体系，妖巫为洪荒小说顶级族裔。 */
const SCHOOL_W = { 易道: 8, 数术: 8, 兵家: 6, 佛家: 10, 妖族: 18, 巫族: 18 }
/** 分组规模加成：洪荒招牌二阵（星斗 / 都天）20；洪荒名阵十三座 12；数术序列 0。 */
const FORMATION_W = { sequence: 0, honghuang: 12, novel: 20 }

/** 阵法阵营归一（合成契 / 互斥共融判定用）。 */
const ZHEN_FACTION_BY_SCHOOL = {
  易道: '玄门', 数术: '玄门', 兵家: '玄门', 佛家: '佛门', 妖族: '妖族', 巫族: '巫族',
}
export const formationFaction = (z) => z.faction || ZHEN_FACTION_BY_SCHOOL[z.school] || '玄门'

/**
 * 阵法「本源关系」判定（对抗与融合的共同根基）。
 * @param {object} a 阵法配置
 * @param {object} b 阵法配置
 * @returns {{kind:'死敌'|'同源相生'|'佛道异源'|'仙妖异源'|'异源相济', basis:string[]}}
 */
export function relation(a, b) {
  const la = lineageOf(a.school)
  const lb = lineageOf(b.school)
  // 巫妖死敌（洪荒流巫妖大战主流：以力破巧、两族俱损）
  if ((la === '巫' && lb === '妖') || (la === '妖' && lb === '巫')) {
    return {
      kind: '死敌',
      basis: [
        '洪荒流「巫妖大战」主流：巫族掌地（十二都天）、妖族掌天（周天星斗），两族不两立',
        '《佛本是道》等演绎：都天神煞以力证道、肉身横推，星斗以巧笼罩——力可破巧',
      ],
    }
  }
  // 同系同源
  if (la === lb) {
    if (la === '道统') return { kind: '同源相生', basis: ['道统一脉（易 / 数 / 兵皆出《易》与黄老），同气连枝、八卦衍万物，可相生相融'] }
    if (la === '佛') return { kind: '同源相生', basis: ['佛门一脉，六道轮回同源，相生相济'] }
    if (la === '妖') return { kind: '同源相生', basis: ['妖族同源，周天星斗一系，可相生'] }
    if (la === '巫') return { kind: '同源相生', basis: ['巫族同源，十二祖巫一系，可相生'] }
  }
  // 佛 vs 道统
  if ((la === '佛' && lb === '道统') || (la === '道统' && lb === '佛')) {
    return { kind: '佛道异源', basis: ['佛道之争：佛门六道轮回 vs 道统易数，异源相参、各擅胜场，非死敌'] }
  }
  // 妖 / 巫 vs 道统 / 佛（封神 / 洪荒主流：妖巫 vs 道佛）
  const novelLineage = (l) => l === '妖' || l === '巫'
  const orthoLineage = (l) => l === '道统' || l === '佛'
  if ((novelLineage(la) && orthoLineage(lb)) || (novelLineage(lb) && orthoLineage(la))) {
    return { kind: '仙妖异源', basis: ['封神 / 洪荒主流：妖巫（掌天地的上古族裔）vs 道佛（后起圣人一脉），异源相争、需调和'] }
  }
  return { kind: '异源相济', basis: ['异源相济，各承其统，胜负系于专项与规模'] }
}

/**
 * 五行生克边（仅当两阵皆有明确单五行）。
 * @returns {null|{type:'克A胜'|'克B胜'|'生'|'比和', text:string}}
 */
export function wuxingEdge(a, b) {
  const ea = a.element
  const eb = b.element
  if (!ea || !eb || ea === '全' || eb === '全') return null
  if (WUXING_KE[ea] === eb) return { type: '克A胜', text: `五行相克（${ea}克${eb}，《尚书·洪范》《黄帝内经》）` }
  if (WUXING_KE[eb] === ea) return { type: '克B胜', text: `五行相克（${eb}克${ea}，《尚书·洪范》《黄帝内经》）` }
  if (WUXING_SHENG[ea] === eb || WUXING_SHENG[eb] === ea) return { type: '生', text: `五行相生（${ea}与${eb}相生，《尚书·洪范》）` }
  return { type: '比和', text: `五行比和（同属${ea}）` }
}

/**
 * 阵法推演战力（规模品级 + 本源权重 + 分组加成 + 压阵 / 合成契加成）。
 * 优先取显式分档 ZHEN_TIER_POWER（按洪荒实际分层拉开大档差的唯一真源）；
 * 融合生成的实体则带自身的 tierPower；两者都不在时回退旧公式。
 * 自身战力口径 = 阵法本体(base) + 压阵增益(_bonus)：base 取 tierPower（或旧公式），
 * _bonus 含「法宝压阵共鸣 / 适配增益」与「合成契 · 共融 · 互斥净修正」（每空间整笔计入一次）。
 */
export function power(z) {
  let base
  if (typeof z.tierPower === 'number') base = z.tierPower
  else if (z.to && ZHEN_TIER_POWER && ZHEN_TIER_POWER[z.to] != null) base = ZHEN_TIER_POWER[z.to]
  else base = z.scale * 15 + (SCHOOL_W[z.school] || 0) + (FORMATION_W[z.group] || 0)
  return base + (z._bonus || 0)
}

/**
 * 法宝 / 灵根与某阵的「适配度」（回应「法宝须对应、适配方能发挥」）。
 * - resonant：本源共鸣（resonance 命中本阵）——增益翻倍 ×1.5 并额外加威能
 * - fit     ：同流派、同五行，或任一为「全」（五行俱全 / 不偏一行）——增益如常 ×1.0
 * - misfit  ：本源、五行皆异——仅微弱呼应 ×0.4（几乎发挥不出）
 * 注：「全」表示五行俱全（两仪 / 四象 / 五行 / 六道 / 八卦、四神兽、孔宣等），
 *     与任何单五行之宝皆无所不合；旧版把「全」直接跳过，反使至宝压任何阵都判
 *     「相性不合」，与「五行俱全」的本义相悖，此处正之。
 * @param {object} z 阵法配置
 * @param {object} tr 法宝 / 灵根配置
 * @returns {{level:'resonant'|'fit'|'misfit',label:string,mult:number,note:string}}
 */
export function treasureFit(z, tr) {
  const isResonant = (tr.resonance || []).includes(z.to)
  if (isResonant) {
    return { level: 'resonant', label: '本源共鸣', mult: 1.5, note: `与${z.title}本源共鸣，增益翻倍、威能额外提升` }
  }
  // 反本归元：开天三宝压十二都天神煞大阵，虽分属妖 / 道 / 巫，然本出盘古一体
  if (z.to === '/zhen-dutian' && KAITIAN_IDS.includes(tr.id)) {
    return {
      level: 'resonant', label: '反本归元', mult: 1.5,
      note: `${tr.name}本为盘古斧一气所化，与十二祖巫（盘古精血）同出一源；返本归元时不以巫妖异源论，反成共鸣`,
    }
  }
  const sameSchool = z.school === tr.school
  const universal = z.element === '全' || tr.element === '全'
  const sameElement = !!z.element && !!tr.element && z.element === tr.element
  if (sameSchool || universal || sameElement) {
    const note = sameSchool ? `同属${z.school}，增益如常`
      : universal ? '五行俱全（或本阵兼摄五行），与诸气无所不合，增益如常'
        : `五行同属${z.element}，增益如常`
    return { level: 'fit', label: '相性适配', mult: 1.0, note }
  }
  return { level: 'misfit', label: '相性不合', mult: 0.4, note: `与${z.title}本源、五行皆异，仅得微弱呼应（增益大打折扣）` }
}

/**
 * 压阵：将先天法宝 / 灵根附加到某阵，按其与本阵的「适配度」增益六维、提升威能；
 * 共鸣者翻倍、相性不合者仅微弱加成（对应 / 适配方能发挥）。
 * 返回带 _bonus / _treasures / _resonant / _misfit 标记的新阵对象（原阵不变）。
 * @param {object} z 阵法配置
 * @param {object[]} treasures 法宝 / 灵根配置数组
 */
export function anchorZhen(z, treasures) {
  if (!treasures || !treasures.length) {
    return { ...z, attrs: { ...z.attrs }, _bonus: 0, _treasures: [], _resonant: [], _misfit: [] }
  }
  let powerBonus = 0
  const boost = { ...z.attrs }
  const names = []
  const resonant = []
  const misfit = []
  for (const tr of treasures) {
    names.push(tr.name)
    const fit = treasureFit(z, tr)
    if (fit.level === 'resonant') resonant.push(tr.name)
    else if (fit.level === 'misfit') misfit.push(tr.name)
    const mult = fit.mult
    const effPower = Math.round(tr.power * mult)
    powerBonus += effPower + (fit.level === 'resonant' ? Math.round(tr.power * 0.5) : 0)
    for (const [k, v] of Object.entries(tr.attrs || {})) {
      boost[k] = Math.min(99, (boost[k] || 0) + Math.round(v * mult))
    }
  }
  return { ...z, attrs: boost, _bonus: powerBonus, _treasures: names, _resonant: resonant, _misfit: misfit }
}

/* =====================================================================
   合成契 · 互斥共融（以古代文献 + 洪荒 / 封神小说主流观念为根基）
   ---------------------------------------------------------------------
   1) 合成契：多件灵宝齐聚、或再配特定大阵，可合成更高一层的至宝 / 大阵。
      其中最著者即洪荒流「开天三宝 + 十二都天神煞大阵 → 盘古斧」：
      盘古斧一气分三（太极图 / 盘古幡 / 混沌钟），三宝归一，再以十二祖巫
      都天神煞之气凝盘古真身，方能重演开天之斧。
   2) 互斥共融：多件灵宝同处一空间，按阵营与性质判相冲或相济——
      巫妖不两立、玄魔龙汉之仇、佛魔正邪、阐截同门相残、佛道异源；
      功德之宝与杀伐之宝气机相冲；同阵营、五行相生则共融。
   全部为**推演设定**，用于趣味模拟，不宣称真实法宝品第。
   ===================================================================== */

/**
 * 合成契清单（按品第从高到低）。
 * @type {Array<{id:string,name:string,grade:string,symbol:string,accent:string,
 *   requires:string[],zhens?:string[],power:number,attrs:object,
 *   basis:string,literature:string,supersedes?:string[]}>}
 */
export const TREASURE_SETS = [
  {
    id: 'gongde-dingheng',
    name: '玄黄功德 · 开天定衡量',
    grade: '后天功德至宝（合成 · 双器归一）',
    symbol: '▤', accent: '#b45309',
    requires: GONGDE_IDS,
    power: 449,
    attrs: { def: 16, trap: 12, illusion: 8, momentum: 8 },
    recipe: '天地玄黄玲珑宝塔 ＋ 功德量天尺（开天功德双器）',
    basis:
      '洪荒流：盘古开天之后，玄黄之气凝为玲珑宝塔、量天之功德凝为量天尺，二器同受开天功德、本出玄黄一气。塔主「守」、尺主「定」，一者万法不侵、一者方圆既定，双器同压则空间封镇、遁法尽绝，是「开天后功德圣器」而非开天前混沌至宝。二器属开天一源，与开天三宝、混沌青莲同归一气，不以阵营相冲；若再以天地玄黄大阵承载，守御更盛。',
    literature: '《封神演义》（老子顶现玲珑塔） · 《尚书·尧典》历象授时 · 《周髀算经》测天 · 《三五历纪》盘古开天；玄黄功德双器：洪荒流小说演绎',
    supersedes: [],
  },
  {
    id: 'pangu-axe',
    name: '盘古斧 · 开天重现（实体）',
    grade: '混沌至宝（合成 · 实体）',
    symbol: '⚒', accent: '#7c3aed',
    requires: [],
    anyOf: ['hundunzhong', 'taijitu', 'pangufan'], minOf: 3,
    zhens: ['/zhen-dutian'],
    power: 1288,
    attrs: { atk: 12, momentum: 10, def: 7, trap: 5, illusion: 4, speed: 4 },
    recipe: '混沌钟 ＋ 太极图 ＋ 盘古幡（三宝齐） ＋ 十二都天神煞大阵',
    basis:
      '洪荒流主流：盘古斧开天后一气分三——太极图、盘古幡、混沌钟即其斧之所化；三宝归一，再以十二都天神煞大阵凝盘古真身为承载，开天之斧成「实体」。三宝与都天体系虽在巫妖大战中为死敌，然返本归元时同出盘古一源，气机归一、不复相冲。缺都天大阵则只是斧形之雏。',
    literature: '盘古开天：《三五历纪》 · 《五运历年记》；三宝归一 / 盘古真身 / 反本归元：洪荒流小说演绎',
    supersedes: ['pangu-axe-half', 'pangu-axe-void', 'pangu-sanbao', 'pangu-zhenshen'],
  },
  {
    id: 'pangu-axe-half',
    name: '盘古斧 · 半凝（二宝归元）',
    grade: '斧形半凝（合成 · 非法宝品第）',
    symbol: '⚒', accent: '#8b5cf6',
    requires: [],
    anyOf: ['hundunzhong', 'taijitu', 'pangufan'], minOf: 2, maxOf: 2,
    zhens: ['/zhen-dutian'],
    power: 550,
    attrs: { atk: 9, momentum: 7, def: 5, trap: 3, illusion: 3, speed: 2 },
    recipe: '开天三宝中任选二件 ＋ 十二都天神煞大阵',
    basis:
      '二宝归元、都天真身承载，斧形由虚渐凝而未成实体：威能逊于三宝齐聚，然已远非单件灵宝可比。此时二宝与都天体系同归盘古一源，亦不以巫妖死敌论。',
    literature: '三宝同源 / 反本归元分档：洪荒流小说演绎',
    supersedes: ['pangu-axe-void', 'pangu-sanbao'],
  },
  {
    id: 'pangu-axe-void',
    name: '盘古斧 · 虚体（一宝反本归元）',
    grade: '斧影虚体（合成 · 非法宝品第）',
    symbol: '⚒', accent: '#a78bfa',
    requires: [],
    anyOf: ['hundunzhong', 'taijitu', 'pangufan'], minOf: 1, maxOf: 1,
    zhens: ['/zhen-dutian'],
    power: 386,
    attrs: { atk: 10, momentum: 8, def: 5, trap: 4, illusion: 3, speed: 3 },
    recipe: '开天三宝中任选一件 ＋ 十二都天神煞大阵',
    basis:
      '洪荒流「反本归元」之始：一件开天至宝即与都天神煞之气相引，斧影自都天神煞中浮现，然仅得虚体、不得开天。此即「虽为巫妖死敌而本出一体」之特例——一宝压都天不但不相冲，反成共鸣；再添一宝则半凝，三宝齐方为实体。',
    literature: '盘古斧一气分三 / 都天真身：洪荒流小说演绎',
    supersedes: [],
  },
  {
    id: 'pangu-sanbao',
    name: '开天三宝 · 归一雏形',
    grade: '先天至宝（共融）',
    symbol: '◈', accent: '#a16207',
    requires: ['hundunzhong', 'taijitu', 'pangufan'],
    power: 701,
    attrs: { atk: 8, def: 8, momentum: 8 },
    recipe: "混沌钟 ＋ 太极图 ＋ 盘古幡（三宝齐，无都天大阵承载）",
    basis: '三大先天至宝同出盘古斧一气所化，本源相同故极善共融；然无十二都天神煞大阵承载盘古真身，仅成斧形之雏。',
    literature: '三宝同源：洪荒流小说演绎',
    supersedes: [],
  },
  {
    id: 'pangu-zhenshen',
    name: '盘古真身 · 都天圆满',
    grade: '盘古真身（合成 · 非法宝品第）',
    symbol: '⛰', accent: '#b91c1c',
    requires: ['dutianqi'],
    zhens: ['/zhen-dutian'],
    power: 323,
    attrs: { atk: 12, def: 8, momentum: 10 },
    recipe: "都天神煞旗 ＋ 十二都天神煞大阵",
    basis: '都天神煞旗镇十二都天神煞大阵，煞气圆满可凝盘古真身（洪荒流满配之相）。',
    literature: '都天神煞：《淮南子·天文训》；都天圆满：洪荒流小说演绎',
    supersedes: [],
  },
  {
    id: 'luohou-mieshi',
    name: '灭世杀劫 · 龙汉魔劫',
    grade: '魔道杀阵（合成 · 非法宝品第）',
    symbol: '✖', accent: '#4c1d95',
    requires: ['shishen', 'mieshi', 'heilian'],
    power: 575,
    attrs: { atk: 16, illusion: 10, trap: 8, momentum: 8 },
    recipe: "弑神枪 ＋ 灭世大磨 ＋ 十二品灭世黑莲",
    basis: '龙汉初劫，魔道执弑神枪、灭世大磨，端坐十二品灭世黑莲，以西方灵脉布诛仙阵聚天下杀劫——三宝同出魔道杀戮之气，故共融而威能暴涨；然与玄门功德之宝天然死冲。',
    literature: '龙汉初劫 / 魔祖罗睺：洪荒流小说演绎',
    supersedes: [],
  },
  {
    id: 'hongjun-he-dao',
    name: '造化演道 · 道基归一',
    grade: '天道至宝（合成）',
    symbol: '◉', accent: '#6d28d9',
    requires: ['zaohua', 'hundunzhu'],
    power: 512,
    attrs: { def: 10, illusion: 12, momentum: 10, trap: 6 },
    recipe: "造化玉碟 ＋ 混沌珠",
    basis: '造化玉碟载大道三千，混沌珠内含一方混沌世界；以世界载道、以道演化世界，二者相合即洪荒流「以身合道」之基。',
    literature: '载道：《周易·系辞上》 · 芥子纳须弥：《维摩诘经》；合道：洪荒流小说演绎',
    supersedes: [],
  },
  {
    id: 'zhuxian-array',
    name: '诛仙剑阵 · 图剑合一',
    grade: '极品先天灵宝（合成）',
    symbol: '✠', accent: '#9f1239',
    requires: ['zhuxian', 'zhuxiantu'],
    power: 386,
    attrs: { atk: 14, trap: 12 },
    recipe: "诛仙四剑 ＋ 诛仙阵图",
    basis: '《封神演义》诛仙四剑须悬于诛仙阵图四门方成绝阵，有剑无图只是四柄利剑；图剑合一方是「非四圣不可破」之局。',
    literature: '《封神演义》（界牌关诛仙阵）',
    supersedes: [],
  },
  {
    id: 'sanxiao-jiuqu',
    name: '九曲黄河 · 锁仙困阵',
    grade: '极品先天灵宝 ＋ 后天至宝（合成）',
    symbol: '≋', accent: '#0e7490',
    requires: ['hunyuan', 'jinjiao'],
    zhens: ['/zhen-jiuqu'],
    power: 386,
    attrs: { trap: 16, illusion: 8, def: 6 },
    recipe: "混元金斗 ＋ 金蛟剪 ＋ 九曲黄河阵",
    basis: '混元金斗（极品先天灵宝）与金蛟剪（后天至宝，通天以两条先天蛟龙炼制、11/11 正名）合布九曲黄河阵，削十二金仙顶上三花、消胸中五气——二宝来源虽分先天 / 后天，威力同带 299，与阵相合方显「困而不杀」之能。',
    literature: '《封神演义》（九曲黄河阵）；品第换算：百度文库《洪荒世界修行境界设定》',
    supersedes: [],
  },
  {
    id: 'yao-tian',
    name: '妖族天庭 · 星斗阵眼全开',
    grade: '极品灵宝级 · 阵眼（合成）',
    symbol: '✦', accent: '#f59e0b',
    requires: ['hundunzhong', 'hetu', 'zhaoyao'],
    zhens: ['/zhen-xingdou'],
    power: 449,
    attrs: { momentum: 14, trap: 10, illusion: 8 },
    recipe: "混沌钟 ＋ 河图洛书 ＋ 招妖幡 ＋ 周天星斗大阵",
    basis: '混沌钟镇时空、河图洛书推周天星位、招妖幡聚万妖，三者共镇周天星斗大阵之眼，妖族天庭由是「上抵三十三天，下镇十八层地狱」。',
    literature: '河图洛书：《周易·系辞上》；天庭阵眼：洪荒流小说演绎',
    supersedes: [],
  },
  {
    id: 'xifang-ersheng',
    name: '功德金莲 · 七宝共融',
    grade: '极品先天灵宝（共融）',
    symbol: '❀', accent: '#059669',
    requires: ['gongdelian', 'qibaoshu'],
    power: 260,
    attrs: { def: 10, trap: 8 },
    recipe: "十二品功德金莲 ＋ 七宝妙树",
    basis: '十二品功德金莲与七宝妙树同出西方佛门一脉，二宝同气、功德相济，故共融无碍；遇魔道杀伐之宝则正邪立判。',
    literature: '莲座：《华严经》 · 七宝树：《阿弥陀经》；二圣共融：洪荒流小说演绎',
    supersedes: [],
  },
  {
    id: 'fengshen-liangjie',
    name: '天道封神 · 量劫执掌',
    grade: '天道灵宝（共融）',
    symbol: '▥', accent: '#1d4ed8',
    requires: ['fengshenbang', 'dashen'],
    power: 222,
    attrs: { trap: 10, momentum: 8 },
    recipe: "封神榜 ＋ 打神鞭",
    basis: '《封神演义》打神鞭「只打封神榜上有名之人」，榜与鞭本是一体；榜定其名、鞭行其罚，合则执掌量劫。',
    literature: '《封神演义》（封神榜 / 打神鞭）',
    supersedes: [],
  },
  {
    id: 'hundun-guiyi',
    name: '混沌归一 · 三宝同铸',
    grade: '混沌至宝（共融）',
    symbol: '◉', accent: '#4338ca',
    requires: HUNDUN_IDS,
    power: 575,
    attrs: { def: 10, illusion: 10, momentum: 8 },
    recipe: "造化玉碟 ＋ 混沌珠 ＋ 混沌青莲（三大混沌至宝）",
    basis: '造化玉碟载大道三千、混沌珠内蕴一方世界、混沌青莲为万宝之源，三者在开天前本出混沌一源，聚齐即「混沌归一」；与开天三宝（盘古斧一气分三）同属开天一源之两端，虽分属天道 / 玄门亦不作互斥。',
    literature: '载道：《周易·系辞上》；芥子纳须弥：《维摩诘经·不思议品》；混沌归一：洪荒流小说演绎',
    supersedes: ['hongjun-he-dao'],
  },
  {
    id: 'hundun-zhu-pin',
    name: '混沌珠 · 勉强拼凑（分身归元）',
    grade: '混沌至宝（合成 · 分身归元）',
    symbol: '●', accent: '#4338ca',
    requires: [...JINLINGZHU_IDS, 'dinghai'],
    power: 764,
    attrs: { def: 12, trap: 10, illusion: 8, momentum: 6 },
    recipe: '五颗先天五行灵珠 ＋ 定海神珠（五珠合参，勉强拼凑混沌珠）',
    basis:
      '洪荒流：混沌珠内蕴一方混沌世界，为开天前三大混沌至宝之一；而五颗先天五行灵珠配合定海神珠，五珠合参仅能「勉强拼凑」混沌珠之形——分身归元、终非本体，故威能低于真混沌珠（999），更低于实体盘古斧（1288）与真青莲完全体（777）。真混沌珠、混沌青莲、造化玉碟三者本出混沌一源，非此五珠所能拟。',
    literature: '五行本源：《尚书·洪范》 · 《礼记·月令》；混沌珠与二珠同源：洪荒流小说演绎',
    supersedes: ['wuxing-guiyuan', 'wuxing-pearls-array'],
  },
  {
    id: 'wuxing-guiyuan',
    name: '五行归元 · 五气朝元',
    grade: '极品先天灵宝（合成 · 归元）',
    symbol: '❖', accent: '#b45309',
    requires: JINLINGZHU_IDS,
    power: 196,
    attrs: { def: 8, trap: 5, illusion: 5, momentum: 4 },
    recipe: '金灵珠 ＋ 木灵珠 ＋ 水灵珠 ＋ 火灵珠 ＋ 土灵珠（五气朝元）',
    basis: '先天五行珠本含金木水火土五气、五行俱全，今拆为五颗单一五行的灵珠；五珠齐聚则五气朝元、重凝五行灵珠之全体——五行相生、环环相扣，故威能远超单珠、却仍不及真混沌珠（999）与盘古斧（1288）。',
    literature: '五行本源：《尚书·洪范》 · 《礼记·月令》；五气朝元：洪荒流小说演绎',
    supersedes: [],
  },
  {
    id: 'wuxing-pearls-array',
    name: '先天五行大阵 · 五灵朝元',
    grade: '极品先天灵宝（合成 · 阵成）',
    symbol: '❖', accent: '#b45309',
    requires: JINLINGZHU_IDS,
    zhens: ['/zhen-wuxing'],
    power: 171,
    attrs: { def: 6, trap: 6, illusion: 4, atk: 3 },
    recipe: '五颗先天五行灵珠 ＋ 先天五行阵',
    basis: '五颗先天五行灵珠各主一行，齐聚再配先天五行阵，五行珠随阵环生环克、五灵朝元——与五方旗「五方镇世」同理而微异：旗为阵之定制信物、契合更密，灵珠乃五行本源所凝、随阵亦成却稍逊旗制一筹，故威能略低于五方镇世（196）。五珠既已合成阵，则不再单列「五气朝元」重凝之契。',
    literature: '五行本源：《尚书·洪范》 · 《礼记·月令》；阵法：封神 / 洪荒流小说演绎',
    supersedes: ['wuxing-guiyuan'],
  },
  {
    id: 'sanshu',
    name: '天地人三书 · 量劫总纲',
    grade: '天道灵宝（共融）',
    symbol: '▥', accent: '#1d4ed8',
    requires: ['fengshenbang', 'dishu', 'youmingbaoshu'],
    power: 386,
    attrs: { trap: 12, momentum: 10, illusion: 8 },
    recipe: '封神榜（天书） ＋ 地书 ＋ 幽冥宝书（人书）',
    basis: '天地人三书分立：天书封神榜掌封神量劫、地书镇元子掌地脉山川、人书幽冥宝书掌轮回生死；三书齐聚则天地人三才秩序尽归掌握，封神 / 地脉 / 轮回三位一体，量劫之下无所遁形。',
    literature: '《封神演义》（封神榜） · 《西游记》（地书镇元子 / 幽冥宝书生死簿）；三书分立：洪荒流小说演绎',
    supersedes: ['fengshen-liangjie'],
  },
  {
    id: 'qinglian-origin',
    name: '混沌青莲 · 开天完全体',
    grade: '混沌至宝（合成 · 完全体）',
    symbol: '✿', accent: '#0f766e',
    requires: ['hundunlian', ...LOTUS_IDS, ...BANNER_IDS],
    power: 777,
    attrs: { def: 12, illusion: 11, atk: 6, trap: 6, momentum: 6 },
    recipe: '混沌青莲（本源道标） ＋ 四座十二品莲台（花） ＋ 五面先天五行旗（叶）',
    basis: '洪荒流：混沌青莲开天后解体，花化造化 / 功德 / 业火 / 灭世四莲台，叶化五方旗，花径（茎）化弑神枪。四花与五叶归位方复青莲之全体，再以本源道标相引，成开天前完全之体——只聚四莲不算青莲。四莲分属玄门 / 佛门 / 魔道，与盘古斧同理同归「开天一源」，归元时不作互斥。',
    literature: '混沌生万有：《老子》第四十二章「道生一」之演绎；青莲解体化花叶 / 花叶归位：洪荒流小说演绎',
    supersedes: ['qinglian-full', 'qinglian-stem', 'qinglian-reunion', 'qinglian-half', 'qinglian-void', 'wuxing-banners'],
  },
  {
    id: 'qinglian-full',
    name: '混沌青莲 · 花叶重凝',
    grade: '混沌至宝（合成 · 分身归元）',
    symbol: '✿', accent: '#0d9488',
    requires: [...LOTUS_IDS, ...BANNER_IDS],
    power: 739,
    attrs: { def: 12, illusion: 11, trap: 6, momentum: 6 },
    recipe: '四座十二品莲台（花） ＋ 五面先天五行旗（叶）',
    basis: '四花归位、五叶复生，青莲之形重凝；虽无本源道标在侧，已具混沌至宝之实。花本出青莲、旗本为青莲之叶，二者同归一源，不因玄门 / 佛门 / 魔道之后天教派相冲。',
    literature: '青莲解体化花叶 / 花叶重凝：洪荒流小说演绎',
    supersedes: ['qinglian-stem', 'qinglian-reunion', 'qinglian-half', 'qinglian-void', 'wuxing-banners'],
  },
  {
    id: 'qinglian-stem',
    name: '青莲 · 花径归位',
    grade: '莲台归位（合成 · 茎承四花）',
    symbol: '⤙', accent: '#7f1d1d',
    requires: ['shishen', ...LOTUS_IDS],
    power: 701,
    attrs: { atk: 12, def: 8, trap: 5 },
    recipe: '弑神枪（青莲花径 / 茎） ＋ 四座十二品莲台',
    basis: '洪荒流以弑神枪为混沌青莲之花径（莲茎）所化，罗睺得之而染杀劫。茎归则四花有所承，虽魔道杀气与功德金莲在后天为正邪死敌，本出青莲一源，归元时气机归一、不作互斥。',
    literature: '弑神枪为青莲花径 / 龙汉初劫：洪荒流小说演绎',
    supersedes: ['qinglian-reunion', 'qinglian-half', 'qinglian-void'],
  },
  {
    id: 'qinglian-reunion',
    name: '青莲 · 四花归位',
    grade: '莲台归位（合成 · 未圆）',
    symbol: '✿', accent: '#14b8a6',
    requires: [], anyOf: LOTUS_IDS, minOf: 4,
    power: 512,
    attrs: { def: 12, illusion: 10, trap: 5 },
    recipe: '造化青莲 ＋ 功德金莲 ＋ 业火红莲 ＋ 灭世黑莲（四花齐）',
    basis: '四座十二品莲台本为混沌青莲之四花，聚齐只算「花归位」；叶（五方旗）未归，故只是莲台归位、不得称混沌青莲。虽分属玄门 / 佛门 / 魔道、有佛魔正邪之别，归元时同出青莲一源，不作阵营互斥。',
    literature: '莲台分流 / 四花归位：洪荒流小说演绎',
    supersedes: ['qinglian-half', 'qinglian-void'],
  },
  {
    id: 'qinglian-half',
    name: '青莲 · 莲台渐凝',
    grade: '莲台渐凝（合成 · 非法宝品第）',
    symbol: '❀', accent: '#14b8a6',
    requires: [], anyOf: LOTUS_IDS, minOf: 3, maxOf: 3,
    power: 348,
    attrs: { def: 9, illusion: 8, trap: 4 },
    recipe: '四座十二品莲台中任选三座',
    basis: '三莲相引，青莲之形渐凝而未圆；同出青莲一源，三莲之间不作佛魔 / 玄魔互斥。',
    literature: '莲台分流：洪荒流小说演绎',
    supersedes: ['qinglian-void'],
  },
  {
    id: 'qinglian-void',
    name: '青莲 · 二莲虚影',
    grade: '青莲虚影（合成 · 非法宝品第）',
    symbol: '❀', accent: '#2dd4bf',
    requires: [], anyOf: LOTUS_IDS, minOf: 2, maxOf: 2,
    power: 121,
    attrs: { def: 6, illusion: 5 },
    recipe: '四座十二品莲台中任选二座',
    basis: '二莲相照，本源互引，青莲虚影初现。然二莲未成归元，仍按各自教派（佛魔 / 玄魔）判相冲；须三莲以上方「本源归一」豁免互斥。',
    literature: '莲台分流：洪荒流小说演绎',
    supersedes: [],
  },
  {
    id: 'sanqing-zhengdao',
    name: '三清证道 · 造化青莲再凝',
    grade: '极品先天灵宝（合成 · 分体归元）',
    symbol: '❀', accent: '#0f766e',
    requires: SANQING_ZHENGDAO_IDS,
    power: 386,
    attrs: { def: 8, illusion: 6, trap: 4 },
    recipe: '太乙拂尘 ＋ 三宝玉如意 ＋ 青萍剑',
    basis: '洪荒流：十二品造化青莲一分为三，太上得太乙拂尘、元始得三宝玉如意、通天得青萍剑，三清各执其一证道。三宝齐聚则莲花重凝；玄门与截教虽在封神中相争，本出青莲一源故不作互斥，亦与四莲 / 五方旗 / 开天三宝同归「开天一源」。',
    literature: '三宝玉如意 / 青萍剑：《封神演义》；三清信仰：《云笈七签》；造化青莲一分为三：洪荒流小说演绎',
    supersedes: [],
  },
  {
    id: 'wuxing-array',
    name: '先天五行大阵 · 五方镇世',
    grade: '极品先天灵宝（合成 · 阵成）',
    symbol: '❖', accent: '#b45309',
    requires: BANNER_IDS,
    zhens: ['/zhen-wuxing'],
    power: 430,
    attrs: { def: 7, trap: 7, illusion: 4, atk: 3 },
    recipe: '五面分旗齐聚 ＋ 先天五行阵',
    basis: '五方旗分镇中央土 / 东方木 / 南方火 / 西方金 / 北方水，五旗归位再配先天五行阵，五行环生环克、阵成镇世，威能远胜单旗之和。',
    literature: '五行本源：《尚书·洪范》 · 《礼记·月令》；旗制与阵法：封神 / 洪荒流小说演绎',
    supersedes: ['wuxing-banners'],
  },
  {
    id: 'wuxing-banners',
    name: '先天五行旗 · 五方归位',
    grade: '极品先天灵宝（合成）',
    symbol: '❖', accent: '#d97706',
    requires: BANNER_IDS,
    power: 300,
    attrs: { def: 7, trap: 5, illusion: 4 },
    recipe: '戊己杏黄旗 ＋ 青莲宝色旗 ＋ 离地焰光旗 ＋ 素色云界旗 ＋ 玄元控水旗',
    basis: '五面分旗本为一套先天五行旗所拆：分则各主一行、可单独压阵；五旗齐聚则五行俱全、重聚为先天五行旗（若再配先天五行阵，更成五方镇世大阵）。',
    literature: '五行本源：《尚书·洪范》 · 《礼记·月令》；旗制：封神 / 洪荒流小说演绎',
    supersedes: [],
  },
  {
    id: 'butian-zhenshi',
    name: '炼石补天 · 玄黄镇世',
    grade: '极品先天灵宝（合成 · 补天遗泽）',
    symbol: '⬟', accent: '#0f766e',
    requires: ['butianshi', 'shanhe', 'jiuzhouding'],
    power: 146,
    attrs: { def: 9, trap: 7, illusion: 5, momentum: 5 },
    recipe: '补天五彩石 ＋ 山河社稷图 ＋ 九州鼎（镇地脉三器）',
    basis:
      '《淮南子·览冥训》女娲炼五色石补苍天、断鳌足立四极；《史记·封禅书》禹收九牧之金铸九鼎、象九州。洪荒流以补天遗石镇天、社稷图载山河、九鼎定地脉，三器同压则天地方圆俱定，属「镇世」而非攻伐；合算战力 146 仍远在 80% 封顶（799）之内，下级拼凑不得追平混沌至宝本体。',
    literature: '《淮南子·览冥训》 · 《列子·汤问》 · 《史记·封禅书》禹铸九鼎；三器合契：洪荒流小说演绎',
    supersedes: [],
  },
  {
    id: 'leifa-tianwei',
    name: '九霄雷罚 · 天威号令',
    grade: '中品先天灵宝（合成 · 雷部法器）',
    symbol: '⚡', accent: '#d97706',
    requires: ['zidian', 'yulei', 'qiankungong'],
    zhens: ['/zhen-leifa'],
    power: 121,
    attrs: { atk: 8, speed: 7, trap: 5, illusion: 4 },
    recipe: '紫电锤 ＋ 玉清神雷符 ＋ 乾坤弓·震天箭（雷部三器） ＋ 九霄雷罚大阵',
    basis:
      '《封神演义》雷部二十四天君掌雷罚、云中子以神雷符敕令；《道法会元》五雷法以符、印、锤、箭为行法之器。三器分则各主一用，同压九霄雷罚大阵则雷令齐发、破幻断遁；三器皆中下品，合算战力 121 严守「下级拼凑不得追平上级本体」，且须阵法在场方成立。',
    literature: '《山海经·海内东经》雷泽 · 《道法会元》五雷法 · 《封神演义》雷部 / 乾坤弓；雷部合契：洪荒流小说演绎',
    supersedes: [],
  },
  {
    id: 'renzu-huangzhi',
    name: '人皇镇世 · 轩辕铸鼎',
    grade: '后天功德至宝（合成 · 人皇气运）',
    symbol: '⬟', accent: '#b45309',
    requires: ['xuanyuanjian', 'jiuzhouding', 'butianshi'],
    power: 247,
    attrs: { def: 10, trap: 8, momentum: 7, illusion: 5 },
    recipe: '轩辕剑 ＋ 九州鼎 ＋ 补天五彩石（后天人族功德三器）',
    basis:
      '《史记·封禅书》禹收九牧之金铸九鼎以象九州，《淮南子·览冥训》女娲炼五色石补苍天；洪荒流以轩辕剑定人皇气运、九鼎镇九州、补天遗石承女娲之泽，三器同压则人族气运与地脉相引，成「人皇镇世」。三器皆开天后功德所凝，故品第仍列先天至宝之下；合算战力 247 低于玄黄功德双器之 449，亦远在 80% 封顶（799）之内——下级拼凑不得追平上级本体。若再以山河社稷图同压，则上位契压制「炼石补天 · 玄黄镇世」，不重复计入。',
    literature: '《史记·五帝本纪》黄帝 · 《史记·封禅书》禹铸九鼎 · 《淮南子·览冥训》女娲补天；轩辕剑 / 人皇气运：洪荒流小说演绎',
    supersedes: ['butian-zhenshi'],
  },
  {
    id: 'haotian-sanjian',
    name: '昊天三鉴 · 照彻三界',
    grade: '极品先天灵宝（合成 · 天庭名器）',
    symbol: '◉', accent: '#0891b2',
    requires: ['haotianjing', 'zhaoyaojian', 'haotiantower'],
    power: 146,
    attrs: { illusion: 9, trap: 7, def: 5, speed: 4 },
    recipe: '昊天镜 ＋ 照妖鉴 ＋ 昊天塔（天庭照形 / 辨形 / 镇形三器）',
    basis:
      '昊天镜照彻三界而不遗形，照妖鉴辨妖魔之本相，昊天塔镇已现之形；三器同压则「照—辨—镇」层层相扣，幻遁变化无所遁形。三器分属极品与中品，合算战力 146 属叠加到空间实体的增益、不替换成员本体，严格守住下级拼凑不得追平混沌至宝本体的封顶。',
    literature: '《封神演义》照妖鉴 · 《西游记》托塔天王玲珑宝塔 · 昊天镜 / 三鉴合契：洪荒流小说演绎',
    supersedes: [],
  },
  {
    id: 'fenghuo-santan',
    name: '三坛法器 · 风火同轮',
    grade: '上品先天灵宝（合成 · 火遁法器）',
    symbol: '✺', accent: '#d97706',
    requires: ['fenghuolun', 'huntian', 'jiulong'],
    power: 45,
    attrs: { atk: 7, speed: 7, trap: 4, momentum: 4 },
    recipe: '风火轮 ＋ 乾坤圈·混天绫 ＋ 九龙神火罩（三坛海会法器）',
    basis:
      '《封神演义》哪吒以风火轮遁行、乾坤圈与混天绫近战缚敌，太乙真人以九龙神火罩炼化；一主遁、一主缚、一主炼，三器同压则火遁与困锁相济。三器皆上 / 下品，合算战力 45 远在 80% 封顶（799）之内，属专项法器相济而非返本归元。',
    literature: '《封神演义》风火轮 / 乾坤圈 / 混天绫 / 九龙神火罩；三器合契：本项目推演',
    supersedes: [],
  },
  {
    id: 'linggen-wanyun',
    name: '灵根五蕴 · 万木朝宗',
    grade: '极品灵根（合成 · 地脉生机）',
    symbol: '❦', accent: '#0f766e',
    requires: ['huangzhong', 'pantao', 'renshen', 'hulu', 'putishu'],
    power: 95,
    attrs: { def: 8, illusion: 6, momentum: 5, trap: 4 },
    recipe: '黄中李 ＋ 蟠桃树 ＋ 人参果树 ＋ 先天葫芦藤 ＋ 菩提树（五株先天灵根）',
    basis:
      '《山海经》载建木扶桑通天地，《西游记》有蟠桃、人参果延寿，洪荒流更以黄中李、先天葫芦藤、菩提树分主生、养、化、藏、悟；五株同压则地脉元气周流不息，是「生机镇阵」而非攻伐之器。除极品灵根（黄中李）已与极品先天灵宝同极限 299 外，先天灵根仍属地脉推演值、与法宝品第不同序，合算 95 严守 80% 封顶（799）。',
    literature: '《山海经》建木 / 扶桑 · 《西游记》蟠桃 / 人参果 · 《封神演义》先天葫芦藤；黄中李 / 菩提树：洪荒流小说演绎',
    supersedes: [],
  },
  {
    id: 'sanxian-dongtian',
    name: '三仙岛 · 芥子洞天',
    grade: '先天洞天（合成 · 海外三山）',
    symbol: '❖', accent: '#6d28d9',
    requires: ['penglai', 'fangzhang', 'yingzhou'],
    zhens: ['/zhen-xumi'],
    power: 70,
    attrs: { illusion: 8, trap: 7, def: 5 },
    recipe: '蓬莱 ＋ 方丈 ＋ 瀛洲（海外三神山） ＋ 须弥芥子大阵',
    basis:
      '《史记·封禅书》记渤海中蓬莱、方丈、瀛洲三神山，各有洞天、别有乾坤；《维摩诘经·不思议品》以芥子纳须弥明空间无碍。三岛同压须弥芥子大阵，则界中有界、遁法尽锁，须阵法在场方成立。仙岛战力为地脉气运推演值，合算 70 远在 80% 封顶（799）之内。',
    literature: '《史记·封禅书》三神山 · 《维摩诘经·不思议品》芥子纳须弥 · 须弥芥子大阵：洪荒流小说演绎',
    supersedes: [],
  },
  {
    id: 'shijue-liuhun',
    name: '十绝六魂 · 截教杀枢',
    grade: '后天至宝 ＋ 极品先天灵宝（合成 · 杀阵法器）',
    symbol: '⚔', accent: '#b91c1c',
    requires: ['liuhunfan', 'zhansxian', 'luobao'],
    zhens: ['/zhen-shijue', '/zhen-liuhun'],
    power: 171,
    attrs: { atk: 9, trap: 8, illusion: 5, speed: 4 },
    recipe: '六魂幡 ＋ 斩仙飞刀 ＋ 落宝金钱，配十绝阵或六魂幡阵任一',
    basis:
      '《封神演义》截教以十绝阵困敌、六魂幡书名摄魂，陆压以斩仙飞刀取首，落宝金钱专落法宝；六魂幡与斩仙飞刀为后天至宝（通天亲制 / 东皇炼葫，11/11 正名），落宝金钱为极品先天灵宝，三器分主魂、命、宝，配杀阵则「摄—取—落」成枢。合算战力 171 低于封神量劫契（222），且须杀阵在场方成立，守「下级拼凑不得追平上级本体」。',
    literature: '《封神演义》十绝阵 / 六魂幡 / 斩仙飞刀 / 落宝金钱；三器合契：本项目推演',
    supersedes: [],
  },
  {
    id: 'kunlun-dimai',
    name: '昆仑地脉 · 万山祖庭',
    grade: '先天洞天（合成 · 地脉祖庭）',
    symbol: '⛰', accent: '#92400e',
    requires: ['kunlun', 'wuzhuang', 'jianmu', 'fusang'],
    zhens: ['/zhen-heluo'],
    power: 121,
    attrs: { def: 9, trap: 7, momentum: 5, illusion: 4 },
    recipe: '昆仑山 ＋ 五庄观 ＋ 建木 ＋ 扶桑，配混元河洛大阵',
    basis:
      '《山海经》以昆仑为万山之祖、建木通天地、扶桑载十日，《西游记》五庄观镇人参果地脉；四者同压混元河洛大阵，则河洛定枢、地脉归宗，是镇守而非攻伐。须河洛大阵在场方成立；合算 121 远在 80% 封顶（799）之内。',
    literature: '《山海经·大荒西经》昆仑 · 《山海经·海内经》建木 · 《山海经·海外东经》扶桑 · 《西游记》五庄观；混元河洛：洪荒流小说演绎',
    supersedes: [],
  },

  /* ── 11/07 体系扩容：数术九阵 / 玄门法器 / 截教双阵 / 极品三极 / 灵根洞天 ──
     此前 90 件素材中 22 件、24 座阵法中 15 座完全游离在契体系之外（页面上可见、
     却永远凑不出任何契）。下列 12 式按「一契覆盖一组阵法」补齐，使素材与阵法
     入契率均达 100%；每式 requires 至少含一件旧战役从未使用的素材，故 31 局
     既有战役的激活契与战果一律不变（见 tests/unit/zhen-war.test.mjs 基线守卫）。 */

  {
    id: 'shushu-yinyang',
    name: '一元两仪 · 阴阳初判',
    grade: '数术合阵（合成 · 非法宝品第）',
    symbol: '☯', accent: '#0f766e',
    requires: ['yinyangjing', 'yiner'],
    zhens: ['/zhen-yiyuan', '/zhen-liangyi'],
    power: 118,
    attrs: { illusion: 6, trap: 5, def: 4, speed: 3 },
    recipe: '阴阳镜 ＋ 阴阳二气瓶，配一元阵或两仪阵任一',
    basis:
      '《封神演义》阴阳镜照人生死二面、阴阳二气瓶纳阴阳二气而收敌；《周易》以「易有太极，是生两仪」为数术之始，一元为气之未分、两仪为阴阳初判。二宝同压则未分之一气与初判之两仪相引，数术序列由此立基。仅为下品 / 中品二器拼凑，合算 118 远低于九阵归宗（620），守「下级拼凑不得追平上级」。',
    literature: '《周易·系辞上》易有太极是生两仪 · 《老子》第四十二章道生一 · 《封神演义》阴阳镜 / 阴阳二气瓶',
    supersedes: [],
  },
  {
    id: 'shushu-sancai',
    name: '三才四象 · 方位既立',
    grade: '数术合阵（合成 · 非法宝品第）',
    symbol: '✣', accent: '#0d9488',
    requires: ['bazuo', 'fuyao', 'kunshen'],
    zhens: ['/zhen-sancai', '/zhen-sixiang'],
    power: 158,
    attrs: { trap: 8, speed: 5, def: 5, illusion: 3 },
    recipe: '先天芭蕉扇 ＋ 缚妖索 ＋ 捆仙绳，配三才阵或四象阵任一',
    basis:
      '芭蕉扇主天风、缚妖索主人收、捆仙绳主地缚，三器恰应《说卦传》天地人三才；四象定四方，方位既立而后阵可布。三器分主风、收、缚，同压则「扇散之、索收之、绳缚之」层层不脱。合算 158 略高于一元两仪（118），仍为数术下阶。',
    literature: '《周易·说卦传》立天之道曰阴与阳 · 《礼记·曲礼》前朱鸟后玄武 · 《西游记》《封神演义》芭蕉扇 / 捆缚类法宝',
    supersedes: [],
  },
  {
    id: 'shushu-liudao',
    name: '六道七星 · 幽冥照命',
    grade: '数术合阵（合成 · 非法宝品第）',
    symbol: '☸', accent: '#7c3aed',
    requires: ['liudaolunhui', 'wuhuo', 'yangzhi'],
    zhens: ['/zhen-liudao', '/zhen-qixing'],
    power: 286,
    attrs: { illusion: 9, trap: 8, momentum: 6, atk: 5 },
    recipe: '六道轮回盘 ＋ 五火七禽扇 ＋ 羊脂玉净瓶，配六道阵或七星阵任一',
    basis:
      '六道轮回盘掌众生趣向、五火七禽扇焚业障、羊脂玉净瓶以甘露度亡；六道定去处、北斗七星照命数，三宝同压则幽冥照命、业力无所遁。佛家六道与数术星占本为两源，此处借「照命」一词合流，属本项目推演，非经籍所载之阵。',
    literature: '《杂阿含经》《大智度论》六道 · 《史记·天官书》斗为帝车 · 《封神演义》五火七禽扇 · 《西游记》羊脂玉净瓶',
    supersedes: [],
  },
  {
    id: 'shushu-guiyi',
    name: '九阵归宗 · 数术大成',
    grade: '数术合阵（合成 · 非法宝品第）',
    symbol: '⑨', accent: '#4338ca',
    requires: ['yinyangjing', 'yiner', 'bazuo', 'fuyao', 'kunshen', 'liudaolunhui', 'qiankun', 'zishou', 'taiqing'],
    zhens: ['/zhen-bagua', '/zhen-jiugong'],
    power: 620,
    attrs: { trap: 12, illusion: 11, def: 10, momentum: 9, speed: 8, atk: 7 },
    recipe: '阴阳镜 ＋ 阴阳二气瓶 ＋ 先天芭蕉扇 ＋ 缚妖索 ＋ 捆仙绳 ＋ 六道轮回盘 ＋ 乾坤鼎 ＋ 八卦紫绶仙衣 ＋ 混元一气太清符，配八卦阵或九宫阵任一',
    basis:
      '一元至九宫九阵递相生发：阴阳判其始、三才四象立其方、六道七星照其命、洛书九宫与八卦定其枢。九器分主阴阳、方位、幽冥、炼器、护体、符箓，九气同归而数术之全在一炉。此为本体系最重的拼凑契，合算 620 仍严格小于 80% 封顶（799），且远不及混沌至宝本体 999——「由下级凑不成上级本体」之铁律不因件数多而破。压一元两仪 / 三才四象 / 六道七星三式，同族只取最高一式，不重复叠加。',
    literature: '《周易·系辞上》 · 洛书九宫：《汉书·律历志》 · 《云笈七签》丹鼎符箓 · 《封神演义》诸法器',
    supersedes: ['shushu-yinyang', 'shushu-sancai', 'shushu-liudao'],
  },
  {
    id: 'laojun-danqi',
    name: '太清丹器 · 金刚紫金',
    grade: '丹器合契（合成 · 非法宝品第）',
    symbol: '◍', accent: '#b45309',
    requires: ['jingang', 'zijin', 'yangzhi'],
    zhens: ['/zhen-hunyuanqi'],
    power: 210,
    attrs: { trap: 8, def: 7, illusion: 4, momentum: 4 },
    recipe: '金刚琢 ＋ 紫金红葫芦 ＋ 羊脂玉净瓶，配混元一气大阵',
    basis:
      '《西游记》金刚琢套取诸般兵器、紫金红葫芦与羊脂玉净瓶装人化水，三器皆出老君丹炉一脉：一收器、一收人、一盛甘露。同压混元一气大阵则「一气」统诸器而不相冲。合算 210 低于一气三清（386），为丹器下阶。',
    literature: '《西游记》金刚琢 / 紫金红葫芦 / 羊脂玉净瓶 · 一气化三清：《云笈七签》道教神系',
    supersedes: [],
  },
  {
    id: 'laojun-sanqing',
    name: '一气三清 · 丹炉全开',
    grade: '丹器合契（合成 · 非法宝品第）',
    symbol: '☰', accent: '#92400e',
    requires: ['jingang', 'zijin', 'yangzhi', 'jiuchi', 'taiqing', 'zishou'],
    zhens: ['/zhen-hunyuanqi', '/zhen-xuanhuang'],
    power: 386,
    attrs: { trap: 11, def: 10, illusion: 7, momentum: 7, atk: 5 },
    recipe: '金刚琢 ＋ 紫金红葫芦 ＋ 羊脂玉净瓶 ＋ 九齿钉耙 ＋ 混元一气太清符 ＋ 八卦紫绶仙衣，配混元一气或天地玄黄大阵任一',
    basis:
      '九齿钉耙自称「老君自己动钤锤」所锻，太清符出老君符箓一脉，八卦紫绶仙衣护体、玄黄大阵承载，六器合则丹炉、符箓、护体、阵基四层俱足，应「一气化三清」之象，故名丹炉全开。压太清丹器一式，同族不重复计。合算 386 仍在封顶之内。',
    literature: '《西游记》九齿钉耙 · 《周易·坤卦·文言》天玄而地黄 · 《云笈七签》符箓 · 一气化三清：道教神系与洪荒流演绎',
    supersedes: ['laojun-danqi'],
  },
  {
    id: 'xiyou-faqi',
    name: '天庭法驾 · 取经四器',
    grade: '法器合契（合成 · 非法宝品第）',
    symbol: '⚒', accent: '#0891b2',
    requires: ['sanjian', 'jiuchi', 'xiangyao', 'zijinling'],
    zhens: ['/zhen-weichen'],
    power: 226,
    attrs: { atk: 9, speed: 7, trap: 5, def: 5 },
    recipe: '三尖两刃刀 ＋ 九齿钉耙 ＋ 降妖宝杖 ＋ 紫金铃，配两仪微尘大阵',
    basis:
      '杨戬三尖两刃刀、猪八戒九齿钉耙、沙僧降妖宝杖、金毛犼紫金铃，四器分主斩、筑、镇、惑，皆《西游记》天庭 / 取经一脉法驾。同压两仪微尘大阵，则「微尘藏器、两仪分形」，四器各归其位而不以品第相轧。此契专收游离法器，合算 226 与丹器下阶相仿。',
    literature: '《西游记》三尖两刃刀 / 九齿钉耙 / 降妖宝杖 / 紫金铃 · 二郎神：《搜神记》 · 芥子纳须弥：《维摩诘经·不思议品》',
    supersedes: [],
  },
  {
    id: 'jiejiao-shuangzhen',
    name: '诛仙万仙 · 阐截尽入',
    grade: '杀阵合契（合成 · 非法宝品第）',
    symbol: '⚔', accent: '#b91c1c',
    requires: ['wuhuo', 'fantian', 'yinyangjing'],
    zhens: ['/zhen-zhuxian', '/zhen-wanxian'],
    power: 420,
    attrs: { atk: 13, illusion: 8, trap: 7, momentum: 7 },
    recipe: '五火七禽扇 ＋ 番天印 ＋ 阴阳镜，配诛仙剑阵或万仙大阵任一',
    basis:
      '《封神演义》万仙阵中阐截门人各持本命法宝厮杀：罗宣五火七禽扇焚阵、广成子番天印破阵、赤精子阴阳镜照魂，三器虽分属两教，入杀阵则只问阵眼、不问出身。火、土、水三行相济于剑阵之前，故合算 420 高于法器诸契而仍低于魔道灭世杀劫（575）。',
    literature: '《封神演义》诛仙阵 / 万仙阵 / 番天印 / 阴阳镜 / 五火七禽扇 · 《淮南子·览冥训》女娲补天',
    supersedes: [],
  },
  {
    id: 'xuehai-wanyao',
    name: '血海万妖 · 幽冥聚煞',
    grade: '魔妖合契（合成 · 非法宝品第）',
    symbol: '☠', accent: '#7e22ce',
    requires: ['yuantu', 'zijinling', 'xiangyao'],
    zhens: ['/zhen-xuehai', '/zhen-wanyao'],
    power: 398,
    attrs: { atk: 12, illusion: 9, trap: 8, def: 5 },
    recipe: '元屠阿鼻二剑 ＋ 紫金铃 ＋ 降妖宝杖，配幽冥血海阵或万妖朝宗阵任一',
    basis:
      '冥河老祖元屠、阿鼻二剑本命杀器依血海而立，金毛犼紫金铃聚妖、降妖宝杖镇水，魔道血煞与妖族朝宗之气合流，即龙汉以来「幽冥聚煞」之象。二剑与铃、杖非开天一源分体，故仍按玄魔 / 佛魔互斥旧例判，不享本源豁免。',
    literature: '《俱舍论》《地藏经》阿鼻 · 《楚辞·九歌》幽都想象 · 《西游记》紫金铃 / 降妖宝杖 · 幽冥血海：洪荒流小说演绎',
    supersedes: [],
  },
  {
    id: 'jipin-sanji',
    name: '鼎盘剑 · 造化三极',
    grade: '极品合契（合成 · 非法宝品第）',
    symbol: '◈', accent: '#a16207',
    requires: ['qiankun', 'liudaolunhui', 'yuantu'],
    zhens: ['/zhen-liudao', '/zhen-hunyuanqi'],
    power: 486,
    attrs: { atk: 10, def: 9, trap: 9, illusion: 8, momentum: 7 },
    recipe: '乾坤鼎 ＋ 六道轮回盘 ＋ 元屠阿鼻二剑，配六道阵或混元一气大阵任一',
    basis:
      '三件极品先天灵宝各主一极：乾坤鼎炼器造化、六道轮回盘掌生死趣向、元屠阿鼻二剑司杀伐。造化、轮回、杀戮三极同归一炉，是「极品拼凑」之顶，合算 486 仍严格低于 80% 封顶 799、更低于先天至宝 399 之上的混沌本体 999；三宝品第相同而属性有别，故不设阶梯压制。',
    literature: '《云笈七签》丹鼎信仰 · 《杂阿含经》《大智度论》六道 · 《俱舍论》阿鼻 · 品第拼凑：本项目推演',
    supersedes: [],
  },
  {
    id: 'linggen-shuangxiu',
    name: '灵根双秀 · 茶竹同参',
    grade: '灵根合契（合成 · 非法宝品第）',
    symbol: '❦', accent: '#15803d',
    requires: ['wudao', 'kuzhu'],
    zhens: ['/zhen-xumi'],
    power: 95,
    attrs: { def: 7, illusion: 6, momentum: 4, speed: 3 },
    recipe: '悟道茶树 ＋ 苦竹，配须弥芥子阵',
    basis:
      '紫霄宫座前悟道茶树主清心见性，苦竹坚而可为打神鞭之材，一柔一坚、一悟一执，同植须弥芥子之界则界中有界、灵根自养。先天灵根为地脉推演值、与法宝品第不同序（极品灵根已与极品先天灵宝同极限 299）；合算 95 低于灵根五蕴（95 同级）而为洞天契之下阶。',
    literature: '茶禅一味：禅门公案（《五灯会元》系统） · 《封神演义》打神鞭 · 芥子纳须弥：《维摩诘经·不思议品》',
    supersedes: [],
  },
  {
    id: 'dongtian-huaguo',
    name: '花果福地 · 水帘洞天',
    grade: '洞天合契（合成 · 非法宝品第）',
    symbol: '⛰', accent: '#166534',
    requires: ['huaguoshan', 'wudao', 'kuzhu'],
    zhens: ['/zhen-xumi', '/zhen-weichen'],
    power: 168,
    attrs: { def: 10, trap: 8, illusion: 7, momentum: 6 },
    recipe: '花果山 ＋ 悟道茶树 ＋ 苦竹，配须弥芥子阵或两仪微尘大阵任一',
    basis:
      '《西游记》第一回「花果山福地，水帘洞洞天」，洪荒流推为东胜神洲祖脉；以祖脉承二灵根，再压须弥芥子或两仪微尘，则洞天自立、灵根有归，是「地脉镇阵」而非攻伐。压灵根双秀一式；合算 168 仍为下阶洞天契，不入品第序列。',
    literature: '《西游记》第一回花果山福地水帘洞洞天 · 《维摩诘经·不思议品》 · 《周易·系辞上》两仪',
    supersedes: ['linggen-shuangxiu'],
  },
  {
    id: 'xiashu-heji',
    name: '下品合击 · 小辈暗器',
    grade: '下品先天灵宝（合成）',
    symbol: '⚝', accent: '#64748b',
    requires: ['zuanxinding', 'lumuzhu', 'dingfengzhu'],
    zhens: ['/zhen-bagua'],
    power: 110,
    attrs: { atk: 8, trap: 5, illusion: 4 },
    recipe: '攒心钉 ＋ 戮目珠 ＋ 定风珠（下品三器合击）',
    basis: '《封神演义》攒心钉、戮目珠、定风珠皆下品先天灵宝，三器合击则暗器破守、迷目乱神，威能远超单器而仍严守「下级拼凑不得追平上级本体」，且须阵法在场方成立。',
    literature: '《封神演义》攒心钉 / 戮目珠 / 风吼阵定风珠',
    supersedes: [],
  },
  {
    id: 'zhongpin-heji',
    name: '中品合击 · 魔家天王',
    grade: '中品先天灵宝（合成）',
    symbol: '⚔', accent: '#16a34a',
    requires: ['huntiegun', 'qingyunjian', 'hunyuanzhushan'],
    zhens: ['/zhen-bagua'],
    power: 180,
    attrs: { atk: 10, def: 6, momentum: 4 },
    recipe: '混铁棍 ＋ 青云剑 ＋ 混元珍珠伞（中品三器合击）',
    basis: '《封神演义》乌云仙混铁棍、魔礼青青云剑、魔礼红混元珍珠伞皆中品先天灵宝，三器合击横扫千军；威能高于单器而仍低于极品本体，须阵法在场方成立。',
    literature: '《封神演义》乌云仙混铁棍 · 魔家四将青云剑 / 混元珍珠伞',
    supersedes: [],
  },
  /* ---- 11/11（二十九）扩容：4 式新契覆盖 15 件新增素材，每式均带阵法条件 ---- */
  {
    id: 'shengren-gongde',
    name: '先天功德 · 六圣器合参',
    grade: '极品＋上品先天灵宝（合成 · 圣人功德）',
    symbol: '✺', accent: '#be123c',
    requires: ['jingshi', 'hongxiuqiu', 'jieyinzhuang', 'jiazhenchu', 'baoliandeng', 'lingjiudeng'],
    zhens: ['/zhen-liudao'],
    power: 700,
    attrs: { def: 14, illusion: 12, trap: 8, momentum: 6 },
    recipe: '十二品净世白莲 ＋ 红绣球（极品）＋ 接引宝幢 ＋ 加持神杵 ＋ 宝莲灯 ＋ 灵柩宫灯（上品）＝ 先天功德六圣器',
    basis: '净世白莲补四大莲台之缺、红绣球补先天十大灵宝之缺，二件各有带禁制数的主流分级表确证为极品先天灵宝；接引宝幢与加持神杵为西方二圣镇教之器，宝莲灯与灵柩宫灯为四大灵灯之首与天地人三灯之人灯，三十批次按《洪荒混元仙君》《封神长平传》《洪荒：入股不亏》等明确等级表正名为上品先天灵宝——「四大灵灯之首」只是灯系内部之最，非极品档之最。六者同承分宝岩 / 创世青莲一脉的先天功德，以六道轮回阵承载则净世、接引、姻缘、加持、妙火、幽冥六义相生；合算 700 是六器合参的推演值，不随单件品第正名而改，仍守「返本归元不得追平 999 本体」的 80% 封顶 799。归元阶梯不变：四莲为莲子、四灯为花瓣，补入的莲 / 灯均不列入钦定四莲。',
    literature: '《佛本是道》（红绣球 / 分宝岩） · 搜狗百科「红绣球」 · 《洪荒混元仙君》法宝分级表（四件上品） · 顶点《封神长平传》灵宝体系（三大神灯） · 《封神演义》第六十三回天地人三灯；六圣器合参：项目推演',
    supersedes: [],
  },
  {
    id: 'houtian-zhousha',
    name: '后天咒杀 · 锁魂暗袭',
    grade: '后天至宝（合成 · 咒杀暗器）',
    symbol: '➶', accent: '#be123c',
    requires: ['dingtou', 'dunlong', 'wuguangshi', 'taiyangzhen'],
    zhens: ['/zhen-bagua'],
    power: 400,
    attrs: { trap: 12, illusion: 10, atk: 6 },
    recipe: '钉头七箭书 ＋ 遁龙桩 ＋ 五光石 ＋ 太阳神针（咒—锁—袭三枢）',
    basis: '《封神演义》陆压钉头七箭书拜魂、文殊遁龙桩锁形、邓婵玉五光石与高兰英太阳神针专取头面，四器分主魂、形、目、面，配数术八卦阵则「咒—锁—袭」成枢。钉头七箭书按主流分级表列后天至宝，遁龙桩按后天祭炼归上品后天，五光石 / 太阳神针按封神三品归下品；合算 400 低于封神量劫诸契，守「下级拼凑不得追平上级本体」。',
    literature: '《封神演义》钉头七箭书 / 遁龙桩 / 五光石 / 太阳神针 · 百度文库《洪荒世界修行境界设定》后天至宝清单 · kknews《封神演义法宝全排行》三品清单',
    supersedes: [],
  },
  {
    id: 'shangpin-sanbao',
    name: '上品三宝 · 镇塔净瓶',
    grade: '上品先天灵宝（合成）',
    symbol: '▤', accent: '#0891b2',
    requires: ['linglongta', 'qiankunchi', 'qingjingping', 'fengdai'],
    zhens: ['/zhen-wuxing'],
    power: 300,
    attrs: { trap: 9, def: 8, illusion: 5 },
    recipe: '三十三天玲珑黄金塔 ＋ 乾坤尺 ＋ 清净琉璃瓶 ＋ 风袋（镇—量—净—乱）',
    basis: '四器皆见主流「上品先天灵宝」清单（风袋另见封神三品，此处取其「乱阵」之专能入契）：玲珑塔镇、乾坤尺量、琉璃瓶净、风袋乱，配五行阵则一镇一量一养一扰。须与同名异物区分——本契之玲珑塔是燃灯授李靖的三十三天黄金塔，非开天功德所凝的天地玄黄玲珑宝塔；乾坤尺亦非功德量天尺。',
    literature: '《封神演义》玲珑塔 / 乾坤尺 / 清净琉璃瓶 / 风袋 · 百度文库《洪荒世界修行境界设定》上品清单 · 人人文库《洪荒介绍》',
    supersedes: [],
  },
  {
    id: 'zhongpin-sanzhu',
    name: '中品三珠 · 暗器合击',
    grade: '中品先天灵宝（合成）',
    symbol: '◈', accent: '#7e22ce',
    requires: ['hunyuanchui', 'sixiangta', 'kaitianzhu'],
    zhens: ['/zhen-bagua'],
    power: 200,
    attrs: { atk: 9, speed: 5 },
    recipe: '混元锤 ＋ 四象塔 ＋ 开天珠（封神二代弟子三投掷器）',
    basis: '《封神演义法宝全排行》把混元锤、四象塔、开天珠同列「二品级别」，谓「二代弟子们主要拿这个档次的法宝参与战斗」；三器皆投掷攻坚，开天珠又为定海珠之削弱版，配数术八卦阵成暗器合击。合算 200 高于下品合击（110）而低于极品本体，守同档递进。',
    literature: '《封神演义》混元锤 / 四象塔 / 开天珠 · kknews《封神演义法宝全排行》二品清单 · DigFamily《封神法宝大解析》',
    supersedes: [],
  },
]

/** 传统洪荒 / 封神规则下的「阵营互斥」表（值恒为负，无序匹配）。 */
export const SYNERGY_RULES = [
  { id: 'wuyao', a: '巫族', b: '妖族', label: '巫妖不两立', value: -12, basis: '洪荒流巫妖大战：巫掌地、妖掌天，两族气机不共戴天' },
  { id: 'xuanmo', a: '玄门', b: '魔道', label: '玄魔龙汉之仇', value: -12, basis: '龙汉初劫罗睺与玄门诸圣争道统，功德与杀戮不能同炉' },
  { id: 'fomo', a: '佛门', b: '魔道', label: '佛魔正邪', value: -12, basis: '西方功德清净与魔道灭世杀劫，正邪不两立' },
  { id: 'daomo', a: '天道', b: '魔道', label: '天道诛魔', value: -9, basis: '量劫由天道所定，魔道欲逆天改劫，故相冲' },
  { id: 'jiedao', a: '截教', b: '玄门', label: '阐截同门相残', value: -6, basis: '《封神演义》诛仙、万仙二阵，阐截同出玄门而相争' },
  { id: 'fodao', a: '佛门', b: '玄门', label: '佛道异源', value: -5, basis: '佛门六道轮回与玄门易数异源，各擅胜场、略有龃龉' },
  { id: 'yaoxuan', a: '妖族', b: '玄门', label: '仙妖异源', value: -5, basis: '封神 / 洪荒主流：妖巫为上古族裔，玄门为后起圣人一脉' },
  { id: 'wuxuan', a: '巫族', b: '玄门', label: '巫玄异源', value: -5, basis: '巫族只修肉身、不拜圣人，与玄门道统异趣' },
]

/** 功德之宝 / 杀伐之宝（依《封神演义》「功德」与「杀劫」之分辨）。 */
const MERIT_IDS = new Set(['gongdelian', 'zaohua', 'fengshenbang', 'qinglian', 'taixuan', 'liangtianchi', 'hundunlian', 'qibaoshu'])
const KILL_IDS = new Set(['shishen', 'mieshi', 'heilian', 'honglian', 'yuantu', 'zhuxian', 'zhuxiantu', 'liuhunfan'])

/** 查两阵营是否命中某条互斥规则（无序）。 */
function ruleFor(f1, f2) {
  return SYNERGY_RULES.find((r) =>
    (r.a === f1 && r.b === f2) || (r.a === f2 && r.b === f1))
}

/**
 * 当前空间已激活的合成契（取最高层级，被 supersedes 指定者不重复计入）。
 * @param {object[]} treasures 本空间压阵之物
 * @param {object[]} zhens 本空间阵法（原始配置即可）
 */
function matchedSets(ids, ztos) {
  return TREASURE_SETS.filter((s) => {
    if (!(s.requires || []).every((r) => ids.has(r))) return false
    if (s.zhens && s.zhens.length && !s.zhens.some((to) => ztos.has(to))) return false
    // 任选配方（如反本归元三档）：命中数落在 [minOf, maxOf] 区间方成立
    if (s.anyOf && s.anyOf.length) {
      const hit = s.anyOf.filter((r) => ids.has(r)).length
      if (hit < (s.minOf || 1)) return false
      if (s.maxOf && hit > s.maxOf) return false
    }
    return true
  })
}

export function activeTreasureSets(treasures, zhens = []) {
  const ids = new Set(treasures.map((t) => t.id))
  const ztos = new Set(zhens.map((z) => z.to))
  const hits = matchedSets(ids, ztos)
  const suppressed = new Set(hits.flatMap((h) => h.supersedes || []))
  return hits.filter((h) => !suppressed.has(h.id)).sort((x, y) => y.power - x.power)
}

/**
 * 多宝互斥共融判定（按传统洪荒 / 封神规则）。
 * - 合成契：多宝齐聚（可配阵）合成更高至宝，首契全量、后续递减叠加防失衡；
 * - 阵营互斥：巫妖 / 玄魔 / 佛魔 / 阐截 / 佛道等，按 SYNERGY_RULES 扣分；
 * - 性质相冲：功德之宝与杀伐之宝同炉，额外扣分；
 * - 共融：同阵营、五行相生，逐对加分；
 * - 品第：至宝过多而杂下品灵宝，判「宝气驳杂」扣分。
 * @returns {{sets:object[],setBonus:number,cohere:object[],conflicts:object[],
 *   cohereBonus:number,conflictPenalty:number,net:number,grade:string,reasons:string[]}}
 */
export function treasureSynergy(treasures = [], zhens = []) {
  const sets = activeTreasureSets(treasures, zhens)
  // 契递减叠加：100% / 60% / 40% / 25% …
  const stepWeights = [1, 0.6, 0.4, 0.25, 0.15]
  const setBonus = sets.reduce((sum, s, i) => sum + Math.round(s.power * (stepWeights[i] || 0.1)), 0)

  const cohere = []
  const conflicts = []
  const fact = treasures.map(treasureFaction)
  // 契内锁合：凡归同一合成契（含被高层契取代的底层契）的诸宝，气机归一、彼此不再互斥。
  // 例如开天三宝分属玄门 / 妖族、都天旗与祖巫属巫族，本不相容；然三宝归一 + 都天
  // 凝盘古真身，正是洪荒流「同源锁合」之典型，故盘古斧成而诸宝无冲。
  const locked = new Set(matchedSets(
    new Set(treasures.map((t) => t.id)),
    new Set(zhens.map((z) => z.to)),
  ).flatMap((s) => [...(s.requires || []), ...(s.anyOf || [])]))

  // 本源归元：凡「一体分化」之体系（盘古 / 青莲 / 开天一源）在本空间聚齐核心
  // 分体，该体系成员即气机归一；虽分化后分属死敌阵营，归元之际不作互斥。
  // 两件只要同属任一已激活体系即豁免（体系交集），故混沌钟 × 混沌青莲亦不相冲。
  // 非体系成员照常判。
  const ztos = new Set(zhens.map((z) => z.to))
  const reunions = REUNION_SYSTEMS.map((sys) => {
    const count = treasures.filter((t) => sys.cores.includes(t.id)).length
    const active = count >= sys.tiers[0].count && (!sys.zhen || ztos.has(sys.zhen))
    const tier = [...sys.tiers].reverse().find((x) => count >= x.count) || sys.tiers[0]
    return {
      id: sys.id, name: sys.name, basis: sys.basis, count, active,
      title: active ? tier.title : '',
      locked: new Set(active ? treasures.filter((t) => sys.members.includes(t.id)).map((t) => t.id) : []),
    }
  }).filter((x) => x.active)
  const reunionsOf = (id) => reunions.filter((x) => x.locked.has(id))

  for (let i = 0; i < treasures.length; i++) {
    for (let j = i + 1; j < treasures.length; j++) {
      const a = treasures[i]
      const b = treasures[j]
      const shared = reunionsOf(a.id).find((x) => reunionsOf(b.id).some((y) => y.id === x.id))
      if (shared) {
        cohere.push({ a: a.name, b: b.name, value: 4, label: `${shared.name} · 本源归一`, basis: shared.basis })
        continue
      }
      if (locked.has(a.id) && locked.has(b.id)) {
        cohere.push({ a: a.name, b: b.name, value: 3, label: '合成契锁合', basis: '同归一契、气机为一，虽本源分属不同族裔亦不复相冲（洪荒流三宝归一 / 都天圆满）' })
        continue
      }
      const rule = ruleFor(fact[i], fact[j])
      const meritKill =
        (MERIT_IDS.has(a.id) && KILL_IDS.has(b.id)) ||
        (KILL_IDS.has(a.id) && MERIT_IDS.has(b.id))
      if (rule || meritKill) {
        // 同一对只记最重的一条（取更负者），避免重复扣分
        const rVal = rule ? rule.value : 0
        const mVal = meritKill ? -8 : 0
        const worst = Math.min(rVal, mVal)
        const r = rule && rVal <= mVal ? rule : null
        conflicts.push({
          a: a.name, b: b.name, value: worst,
          label: r ? r.label : '功德杀伐相冲',
          basis: r ? r.basis : '《封神演义》功德之宝主护持、杀伐之宝主劫数，清净与血光不能同炉',
        })
        continue
      }
      // 五行生克作微调（《尚书·洪范》《黄帝内经》根基），不覆盖阵营主线、不阻断共融
      const ea = a.element
      const eb = b.element
      let wx = null
      if (ea && eb && ea !== '全' && eb !== '全' && ea !== eb) {
        if (WUXING_KE[ea] === eb || WUXING_KE[eb] === ea) {
          wx = { value: -2, label: '五行相克', basis: '《尚书·洪范》《黄帝内经》五行相克，两宝气机微制' }
        } else if (WUXING_SHENG[ea] === eb || WUXING_SHENG[eb] === ea) {
          wx = { value: 2, label: '五行相生', basis: '《尚书·洪范》五行相生，两宝气机相续' }
        }
      }
      // 同阵营同源共融（主线）
      if (fact[i] === fact[j]) {
        cohere.push({ a: a.name, b: b.name, value: 3, label: `${fact[i]}同源共融`, basis: '同出一脉、本源相同，诸宝同气连枝（洪荒流同源共融）' })
      }

      if (wx) {
        const bucket = wx.value > 0 ? cohere : conflicts
        bucket.push({ a: a.name, b: b.name, ...wx })
      }
    }
  }

  let cohereBonus = Math.min(24, cohere.reduce((s, x) => s + x.value, 0))
  const conflictPenalty = Math.max(-40, conflicts.reduce((s, x) => s + x.value, 0))

  // 至宝镇灵宝：至宝气机压下品灵宝，宝多而杂则驳杂
  const zbao = treasures.filter((t) => ['至宝', '混沌', 'gongde'].includes(t.tier)).length
  const xiapin = treasures.filter((t) => t.tier === '下品').length
  let gradePenalty = 0
  let gradeNote = ''
  if (zbao >= 2 && xiapin >= 3) {
    gradePenalty = -6
    gradeNote = '至宝气机压下品灵宝，宝气驳杂（《封神演义》法宝品第之差）'
  }
  if (cohereBonus === 0 && treasures.length > 1 && conflicts.length === 0) cohereBonus = 2

  // 上限留出档差：一宝虚体 / 二宝半凝 / 三宝实体的合成契加成须在净战力上可辨
  const net = Math.max(-45, Math.min(130, setBonus + cohereBonus + conflictPenalty + gradePenalty))

  // 仅「死敌级」互斥（巫妖 / 玄魔 / 佛魔 / 天道诛魔 / 功德杀伐）或重度扣分才判死敌相冲；
  // 阐截龃龉、佛道异源、五行微克只算「宝气相冲 / 小有龃龉」，不掩盖同源共融。
  const major = conflicts.filter((c) => c.value <= -8)
  const grade = major.length > 0 || conflictPenalty <= -32 ? '死敌相冲'
    : conflicts.some((c) => c.value <= -5) ? '宝气相冲'
      : conflicts.length > 0 ? '小有龃龉'
        : reunions.length > 0 ? '本源归元'
          : sets.length > 0 ? '至宝共融'
            : cohere.length > 0 ? '圆融无碍' : '无相冲'

  const reasons = []
  for (const r of reunions) {
    reasons.push(`${r.name}「${r.title}」：本空间聚齐 ${r.count} 件同源分体，${r.basis}；归元之际判本源归一、不作互斥。`)
  }
  for (const s of sets) reasons.push(`合成契「${s.name}」：${s.basis}`)
  for (const c of conflicts.slice(0, 4)) reasons.push(`互斥「${c.a} × ${c.b}」· ${c.label}：${c.basis}（${c.value}）`)
  if (conflicts.length > 4) reasons.push(`另有 ${conflicts.length - 4} 组互斥未逐条列出，已合计计入战力修正`)
  if (cohere.length) reasons.push(`共融 ${cohere.length} 组（${[...new Set(cohere.map((c) => c.label))].join('、')}）：同气相济 +${cohereBonus}`)
  if (gradeNote) reasons.push(`品第相压：${gradeNote}（${gradePenalty}）`)
  if (sets.length || conflicts.length || cohere.length) {
    reasons.push(`合成契 +${setBonus} · 共融 +${cohereBonus} · 互斥 ${conflictPenalty} · 品第 ${gradePenalty} → 净战力 ${net >= 0 ? '+' : ''}${net}（${grade}）`)
  } else if (treasures.length <= 1) {
    reasons.push('仅一件压阵之物，无多宝共融 / 互斥之判')
  }

  const reunionBrief = reunions.map(({ id, name, title, count, basis }) => ({ id, name, title, count, basis }))
  return {
    sets, setBonus, cohere, conflicts, cohereBonus, conflictPenalty, gradePenalty, gradeNote,
    net, grade, reasons,
    reunions: reunionBrief,
    root: { active: reunions.length > 0, title: reunionBrief[0]?.title || '', count: reunionBrief[0]?.count || 0 },
  }
}

/** 取阵法六维中的最高维（用于效果文案点名其长板）。 */
function topAttr(z) {
  return ATTR_META
    .map((a) => ({ ...a, v: z.attrs[a.key] || 0 }))
    .sort((x, y) => y.v - x.v)[0]
}

/**
 * 两阵对抗推演（本源关系 + 五行生克 + 小说克制 + 规模品级）。
 * @returns {object} { mode, scoreA, scoreB, winner, level, margin, aRestrainsB,
 *   bRestrainsA, reasons[], effect }
 *   reasons 即「推演依据（文献 / 小说）」，供页面展示。
 */
export function confront(az, bz) {
  let scoreA = power(az)
  let scoreB = power(bz)
  const aRestrainsB = (NOVEL_RESTRAIN[az.to] || []).includes(bz.to)
  const bRestrainsA = (NOVEL_RESTRAIN[bz.to] || []).includes(az.to)

  const rel = relation(az, bz)
  const reasons = [...rel.basis]

  // 境界压制（用户钦定秩序的硬约束）：天道 ＞ 都天＋完整盘古斧 ＞
  // 都天阵基 ＞ 周天星斗 ＞ 其余。位阶差按档数平方折算，低阶方堆宝不可越级。
  // 批次二十六全面解绑：阵法不再标 rank，rank 仅来自合成契升阶(_realmRank)，
  // 裸阵法兜底 0（凡阵），故纯阵法对阵之间不再触发境界压制，只靠战力分高下。
  const rankA = Number.isFinite(az._realmRank) ? az._realmRank : 0
  const rankB = Number.isFinite(bz._realmRank) ? bz._realmRank : 0
  const realmGap = rankA - rankB
  const edge = realmEdge(realmGap)
  if (edge > 0) {
    if (realmGap > 0) scoreA += edge
    else scoreB += edge
    reasons.push(
      `境界压制：${rankName(Math.max(rankA, rankB))}（${Math.max(rankA, rankB)} 档）高于 ` +
      `${rankName(Math.min(rankA, rankB))}（${Math.min(rankA, rankB)} 档）${Math.abs(realmGap) / 10} 档，` +
      `折算 +${edge} 战力；洪荒流「圣人之下皆蝼蚁」，境界不可单靠堆宝越级`,
    )
  }
  for (const [side, z] of [['甲', az], ['乙', bz]]) {
    for (const r of (z._realmAscents || [])) {
      reasons.push(`${side}方「${r}」组合升阶入战天道层：天道 ＞ 十二都天＋完整盘古斧 ＞ 周天星斗`)
    }
  }

  // 死敌特判：都天以力破巧，略压星斗（巫妖大战主流：两族俱损 → 险胜）
  if (rel.kind === '死敌') {
    // 11/07 新标尺：修正量随战力整体 ×10 放大，保持相对权重不被稀释
    if (az.school === '巫族') { scoreA += 100; reasons.push('都天神煞以力破巧，压制星斗（巫妖大战主流：力克巧）') }
    if (bz.school === '巫族') { scoreB += 100; reasons.push('都天神煞以力破巧，压制星斗（巫妖大战主流：力克巧）') }
  } else if (rel.kind === '同源相生') {
    reasons.push('同源相生，胜负系于规模与五行微差，多呈势均')
  }

  // 五行生克修饰
  const wf = wuxingEdge(az, bz)
  if (wf) {
    reasons.push(wf.text)
    if (wf.type === '克A胜') scoreA += 80
    else if (wf.type === '克B胜') scoreB += 80
    else if (wf.type === '生') { scoreA += 40; scoreB += 40 }
  }

  // 小说主流克制（按实际对阵双方点名，不再固定写「星斗压数术小阵」）
  const novelNote = (from, to) => from.to === '/zhen-dutian'
    ? '洪荒流主流：十二都天以力破巧，压过周天星斗'
    : `洪荒流主流：${from.title} 笼罩天地，规模压过 ${to.title}`
  if (aRestrainsB) { scoreA += 100; reasons.push(novelNote(az, bz)) }
  if (bRestrainsA) { scoreB += 100; reasons.push(novelNote(bz, az)) }

  // 规模品级差
  if (az.scale > bz.scale) scoreA += (az.scale - bz.scale) * 40
  if (bz.scale > az.scale) scoreB += (bz.scale - az.scale) * 40

  // 「战天道不可越级」：天道之下唯「十二都天＋完整盘古斧」与「周天星斗＋
  // 青莲完全体」入战天道层。低阶方即便堆满至宝，也不得靠 power 翻盘；
  // 补足到险胜即可，不虚增碾压感。
  const war = realmRank('zhantiandao')
  const aUntouchable = rankA >= war && rankB < war
  const bUntouchable = rankB >= war && rankA < war
  const untouchableSide = aUntouchable && !bUntouchable ? 'A' : bUntouchable && !aUntouchable ? 'B' : null
  if (untouchableSide === 'A' && scoreA <= scoreB) {
    scoreA = scoreB + 80
    reasons.push(`战天道不可越级：甲方 ${rankName(rankA)} 未逢同层之敌，乙方纵堆至宝亦不得翻盘`)
  }
  if (untouchableSide === 'B' && scoreB <= scoreA) {
    scoreB = scoreA + 80
    reasons.push(`战天道不可越级：乙方 ${rankName(rankB)} 未逢同层之敌，甲方纵堆至宝亦不得翻盘`)
  }

  const hi = Math.max(scoreA, scoreB)
  const lo = Math.min(scoreA, scoreB)
  const margin = lo === 0 ? Infinity : hi / lo
  const draw = Math.abs(scoreA - scoreB) <= 60

  let winner = 'draw'
  let level = '僵持'
  if (!draw) {
    winner = scoreA > scoreB ? 'A' : 'B'
    level = margin >= 1.35 ? '碾压' : margin >= 1.12 ? '胜' : '险胜'
  }

  const aTop = topAttr(az)
  const bTop = topAttr(bz)
  if (draw) reasons.push('两阵推演威能几乎持平，胜负系于临阵调度与天时')

  // 压阵（先天法宝 / 灵根）说明：压阵增益与多宝规则净修正分列，口径不再含混
  const pressNote = (side, z) => {
    if (!z._treasures || !z._treasures.length) return
    const r = z._resonant && z._resonant.length ? `（${z._resonant.join('、')}本源共鸣·翻倍）` : ''
    const m = z._misfit && z._misfit.length ? `（${z._misfit.join('、')}相性不合·微弱）` : ''
    const net = z._synergyNet ? `，多宝规则净修正 ${z._synergyNet >= 0 ? '+' : ''}${z._synergyNet}（合成契 / 共融 / 互斥）` : ''
    reasons.push(`${side}方压阵 ${z._treasures.join('、')}${r}${m}，压阵增益 +${z._anchorBonus ?? z._bonus}${net}`)
  }
  pressNote('甲', az)
  pressNote('乙', bz)

  // 本源归元（盘古 / 青莲 / 开天一源等「一体分化」体系：分化后的死敌不作互斥）
  for (const r of (az._reunions || [])) reasons.push(`甲方${r.name}「${r.title}」：${r.basis}`)
  for (const r of (bz._reunions || [])) reasons.push(`乙方${r.name}「${r.title}」：${r.basis}`)

  // 合成契 / 互斥共融（多宝同处一空间时按传统洪荒规则生效）
  if (az._sets && az._sets.length) reasons.push(`甲方合成契 ${az._sets.join('、')}（${az._synergyGrade || '共融'}）`)
  if (bz._sets && bz._sets.length) reasons.push(`乙方合成契 ${bz._sets.join('、')}（${bz._synergyGrade || '共融'}）`)
  if (az._synergyGrade && ['死敌相冲', '宝气相冲'].includes(az._synergyGrade)) reasons.push(`甲方多宝${az._synergyGrade}，气机相冲已折入战力`)
  if (bz._synergyGrade && ['死敌相冲', '宝气相冲'].includes(bz._synergyGrade)) reasons.push(`乙方多宝${bz._synergyGrade}，气机相冲已折入战力`)

  return {
    mode: 'confront',
    scoreA: Math.round(scoreA),
    scoreB: Math.round(scoreB),
    realmA: { rank: rankA, name: rankName(rankA) },
    realmB: { rank: rankB, name: rankName(rankB) },
    realmGap,
    realmEdge: edge,
    winner,
    level,
    margin,
    aRestrainsB,
    bRestrainsA,
    reasons,
    effect: buildConfrontEffect({ az, bz, winner, level, rel, aTop, bTop }),
  }
}

/** 对抗效果文案（据关系 / 胜负 / 长板合成，落脚文献 / 小说）。 */
function buildConfrontEffect({ az, bz, winner, level, rel, aTop, bTop }) {
  if (winner === 'draw') {
    return `${az.title} 与 ${bz.title} 旗鼓相当、${rel.kind === '死敌' ? '却又彼此死克' : '同气连枝'}。两阵对冲，天地色变——此乃「势均力敌」之局，${rel.kind === '死敌' ? '巫妖不两立，非至宝（混沌钟 / 太极图）不能调和' : '需外力或天时方能破僵'}。`
  }
  const W = winner === 'A' ? az : bz
  const L = winner === 'A' ? bz : az
  const Wtop = winner === 'A' ? aTop : bTop
  const Ltop = winner === 'A' ? bTop : aTop
  const levelWord = level === '碾压' ? '碾压之势' : level === '胜' ? '稳胜之局' : '险胜之果'
  const root = rel.kind === '死敌'
    ? '巫妖死敌相争'
    : rel.kind === '同源相生'
      ? '同源相生、微差定胜负'
      : rel.kind === '佛道异源'
        ? '佛道异源、各擅胜场'
        : '异源相争'
  return `${W.title} 以「${levelWord}」压过 ${L.title}（根由：${root}）。胜方凭「${Wtop.label}」（${Wtop.v}）之长板主导，败方虽有「${Ltop.label}」（${Ltop.v}）撑持，终被压制。此战可载入洪荒战册。`
}

/** 两阵互相克制（任一方向，含死敌 / 小说 / 五行）→ 融合张力判定用。 */
function pairClash(a, b) {
  const rel = relation(a, b)
  if (rel.kind === '死敌') return 'death'
  if ((NOVEL_RESTRAIN[a.to] || []).includes(b.to) || (NOVEL_RESTRAIN[b.to] || []).includes(a.to)) return 'novel'
  const wf = wuxingEdge(a, b)
  if (wf && (wf.type === '克A胜' || wf.type === '克B胜')) return 'wuxing'
  return null
}

/**
 * N 阵（≥2）融合推演：取众阵所长（各维取成员最高值）+ 协同增益（由本源关系推导）
 * + 内耗折扣（死敌 / 异源），生成合阵名与「推演依据」。
 * @param {object[]} zhens 阵法配置数组（≥2）
 * @returns {object|null} 融合结果：{ mode, name, memberCount, attrs, bonus,
 *   tension, complement, conflict, kind, reasons[], effect }，不足两阵返回 null
 */
export function fuse(zhens) {
  if (!zhens || zhens.length < 2) return null
  const n = zhens.length

  // 1) 取众阵所长：逐维取成员最高值（集长，不取均值，避免稀释长板）
  const base = {}
  for (const a of ATTR_META) {
    base[a.key] = zhens.reduce((m, z) => Math.max(m, z.attrs[a.key] || 0), 0)
  }

  // 2) 关系聚合：是否含死敌 / 仙妖异源 / 佛道异源，是否尽属道统（同源相生）
  let hasDeath = false
  let hasNovelOrtho = false
  let hasBuddhaDao = false
  let allDao = true
  let wuxingSheng = 0
  for (let i = 0; i < n; i++) {
    const li = lineageOf(zhens[i].school)
    if (li === '妖' || li === '巫') allDao = false
    for (let j = i + 1; j < n; j++) {
      const clash = pairClash(zhens[i], zhens[j])
      if (clash === 'death') hasDeath = true
      else if (clash === 'novel' || clash === 'wuxing') hasNovelOrtho = true
      const rel = relation(zhens[i], zhens[j])
      if (rel.kind === '佛道异源') hasBuddhaDao = true
      const wf = wuxingEdge(zhens[i], zhens[j])
      if (wf && wf.type === '生') wuxingSheng += 1
    }
  }

  // 3) 协同 / 内耗（由关系推导）
  const baseSynergy = hasDeath ? 0.04
    : hasNovelOrtho ? 0.12
    : hasBuddhaDao ? 0.16
    : allDao ? Math.min(0.40, 0.06 * (n - 1))
    : 0.10
  const conflict = hasDeath || hasNovelOrtho
  const reasons = []
  if (hasDeath) {
    reasons.push('巫妖不两立：强融则内耗鼎沸，非至宝（混沌钟 / 太极图）不能调和 —— 取长仍在，然阵基不稳')
  } else if (hasNovelOrtho) {
    reasons.push('妖巫与道佛异源：强融需调和，略生内耗')
  } else if (hasBuddhaDao) {
    reasons.push('佛道相参：异源互补，增益中平')
  } else if (allDao) {
    reasons.push('道统一脉（易 / 数 / 兵同源）：诸阵相生，融合顺畅增益')
  } else {
    reasons.push('异源相济，增益有限')
  }

  // 压阵（先天法宝 / 灵根）
  const treasureNames = [...new Set(zhens.flatMap((z) => z._treasures || []))]
  if (treasureNames.length) {
    const resonanceHits = zhens.filter((z) => (z._resonant || []).length).length
    const misfitHits = zhens.filter((z) => (z._misfit || []).length).length
    reasons.push(`压阵 ${treasureNames.join('、')}${resonanceHits ? `（${resonanceHits} 阵获本源共鸣·翻倍）` : ''}${misfitHits ? `（${misfitHits} 阵相性不合·微弱）` : ''}：宝光镇阵，合阵六维与威能皆涨`)
  }

  // 五行相生加成
  let synergy = baseSynergy
  if (wuxingSheng > 0) {
    synergy += Math.min(0.10, wuxingSheng * 0.03)
    reasons.push(`五行相生 ${wuxingSheng} 处：相生流转，额外增益`)
  }
  // 数量边际基数（非死敌时叠加，边际恒定、封顶防失衡）
  if (!hasDeath) synergy += Math.min(0.10, 0.02 * (n - 1))
  const synergyCapped = Math.min(0.55, synergy)

  const fused = {}
  for (const a of ATTR_META) {
    fused[a.key] = Math.min(99, Math.round(base[a.key] * (1 + synergyCapped)))
  }

  reasons.unshift(`逐维取 ${n} 阵之所长（非均值），长板尽留`)
  reasons.push(`协同增益 ×${(1 + synergyCapped).toFixed(2)}（${conflict ? '含内耗折扣' : '无内耗'}、上限封顶防失衡）`)

  const kind = hasDeath ? '死敌相融' : hasNovelOrtho ? '异源强融' : hasBuddhaDao ? '佛道相参' : allDao ? '同源相生' : '异源相济'

  // 合阵实体可直接参与「跨空间对比 / 对抗」：补齐威能所需字段与展示字段
  const topMember = [...zhens].sort((a, b) => power(b) - power(a))[0]
  const fusedScale = Math.max(...zhens.map((z) => z.scale || 0))
  const fusedGroup = zhens.some((z) => z.group === 'novel') ? 'novel'
    : zhens.some((z) => z.group === 'honghuang') ? 'honghuang' : undefined
  // 合阵战力：本体取「最强成员」为地板（融合 ≥ 最强单体，不稀释长板），
  // 再叠加协同增益与成员数加成（写入 _bonus，与单阵压阵增益口径一致）。
  const maxMemberPower = Math.max(...zhens.map((z) => power(z)))
  const synergyBonus = Math.round(maxMemberPower * synergyCapped)
  const fusedBonus = synergyBonus + (n - 1) * 8

  return {
    mode: 'fuse',
    name: fusionName(zhens),
    title: fusionName(zhens),
    symbol: '⚛',
    accent: topMember ? topMember.accent : '#6d8bff',
    scale: fusedScale,
    school: topMember ? topMember.school : undefined,
    group: fusedGroup,
    tierPower: maxMemberPower,
    _bonus: fusedBonus,
    _treasures: [...new Set(zhens.flatMap((z) => z._treasures || []))],
    _resonant: [...new Set(zhens.flatMap((z) => z._resonant || []))],
    _misfit: [...new Set(zhens.flatMap((z) => z._misfit || []))],
    memberCount: n,
    attrs: fused,
    bonus: synergyCapped,
    tension: hasDeath || hasNovelOrtho,
    complement: wuxingSheng,
    conflict,
    kind,
    reasons,
    effect: buildFuseEffect({ zhens, fused, kind, conflict }),
  }
}

/**
 * 计算「空间」的境界位阶（唯一真源：realm.js + REALM_ASCENTS）。
 *
 * 口径（批次二十六全面解绑）：
 *  - 阵法不再标 rank，base 恒为 0（凡阵）；空间境界只由合成契升阶产生；
 *  - 压阵素材不带越级资格，单件法宝 / 灵根再强也不抬升空间位阶；
 *  - 组合升阶须「合成契激活 ＋ 指定阵法在场」双条件（REALM_ASCENTS）：
 *    十二都天 ＋ 完整盘古斧、周天星斗 ＋ 混沌青莲完全体 → 战天道（90）。
 *
 * @returns {{rank:number,key:string,name:string,ascents:string[],basis:string[]}}
 */
export function spaceRealm(zhens = [], sets = []) {
  const base = 0 // 阵法不标 rank（批次二十六）；rank 仅由合成契升阶产生，见 REALM_ASCENTS
  const setIds = new Set(sets.map((s) => s.id))
  const ztos = new Set(zhens.map((z) => z.to))
  const ascents = REALM_ASCENTS.filter((a) => setIds.has(a.set) && ztos.has(a.zhen))
  const fromAscents = ascents.reduce((m, a) => Math.max(m, realmRank(a.realm)), 0)
  const rank = Math.max(base, fromAscents)
  const tier = REALM_TIERS.find((r) => r.rank === rank) || REALM_TIERS[REALM_TIERS.length - 1]
  return {
    rank, key: tier.key, name: tier.name,
    ascents: ascents.map((a) => a.name),
    basis: ascents.map((a) => a.basis),
  }
}

/**
 * 把某「空间」（{ zhens:[to], treasures:[id] }）解析为一个参与对比的实体：
 *  - 阵法在「同一空间」内互相融合（≥2 阵 fuse，1 阵即该阵含压阵）；
 *  - 法宝只压「本空间」的阵法（同空间才生效，呼应「法宝须对应本阵方能发挥」）；
 *  - 空间境界位阶（仅合成契升阶产生，其余恒为凡阵 0）挂在最终实体上，
 *    供 confront 折算「境界压制」（仅战天道层对非战天道层的压制保留）。
 * @returns {null|{zhens:object[],entity:object,treasures:object[],fused:boolean,
 *   synergy:object,realm:object}}
 */
export function buildSpaceEntity(space) {
  const zhens = ((space && space.zhens) || []).map(resolveZhen).filter(Boolean)
  if (!zhens.length) return null
  const treasures = ((space && space.treasures) || []).map(treasureById).filter(Boolean)

  // 多宝合成契 / 互斥共融：净战力是「本空间一次判定」的结果，整笔计入最终实体。
  // 旧版先除以阵数摊进各阵，再由 fuse 取最强成员，导致同一张契在合阵里只剩 1/n
  // ——加的阵越多、契越弱，与「融合不稀释」的原则自相矛盾，此处正之。
  const synergy = treasureSynergy(treasures, zhens)
  const realm = spaceRealm(zhens, synergy.sets)
  const setAttrs = synergy.sets.reduce((acc, s) => {
    for (const [k, v] of Object.entries(s.attrs || {})) acc[k] = (acc[k] || 0) + v
    return acc
  }, {})
  const setNameList = synergy.sets.map((s) => s.name)
  const synthTitle = synergy.reunions.length ? synergy.reunions[0].title
    : (synergy.sets.length ? synergy.sets[0].name : '')
  const rootMark = {
    _rootActive: synergy.reunions.length > 0,
    _rootTitle: synergy.reunions[0]?.title || '',
    _rootCount: synergy.reunions[0]?.count || 0,
    _reunions: synergy.reunions,
  }

  const anchored = zhens.map((z) => {
    const a = anchorZhen(z, treasures)
    const attrs = { ...a.attrs }
    for (const [k, v] of Object.entries(setAttrs)) attrs[k] = Math.min(99, (attrs[k] || 0) + v)
    return {
      ...a,
      attrs,
      _bonus: a._bonus,
      _anchorBonus: a._bonus,
      _sets: setNameList,
      _synergyGrade: synergy.grade,
      _synthTitle: synthTitle,
      ...rootMark,
    }
  })

  /** 把「多宝规则净修正」整笔挂到最终实体上（各成员阵仍只保留自身压阵增益）。 */
  const withNet = (base, anchorBonus) => ({
    ...base,
    _bonus: base._bonus + synergy.net,
    _anchorBonus: anchorBonus,
    _synergyNet: synergy.net,
    _sets: setNameList,
    _synergyGrade: synergy.grade,
    _synthTitle: synthTitle,
    _realmRank: realm.rank,
    _realmName: realm.name,
    _realmAscents: realm.ascents,
    ...rootMark,
  })

  if (anchored.length === 1) {
    const single = withNet(anchored[0], anchored[0]._anchorBonus)
    return { zhens: anchored, entity: single, treasures, fused: false, synergy, realm }
  }
  const f = fuse(anchored)
  const topAnchor = Math.max(...anchored.map((z) => z._anchorBonus))
  const entity = withNet(f, topAnchor)
  return { zhens: anchored, entity, treasures, fused: true, synergy, realm }
}

/** 合阵名：预设映射优先（按排序后的 to 集合做键），否则通用拼接。 */
const FUSION_NAMES = {
  '/zhen-liangyi+/zhen-yiyuan': '太极两仪阵',
  '/zhen-bagua+/zhen-sixiang': '四象拱八卦阵',
  '/zhen-dutian+/zhen-xingdou': '混元归一阵',
  '/zhen-jiugong+/zhen-wuxing': '五行九宫阵',
  '/zhen-liudao+/zhen-qixing': '七曜轮回阵',
  '/zhen-liangyi+/zhen-sancai+/zhen-yiyuan': '三元归一阵',
  '/zhen-bagua+/zhen-qixing+/zhen-sixiang': '四灵演卦阵',
  '/zhen-jiugong+/zhen-liudao+/zhen-wuxing': '五行九宫阵',
  '/zhen-dutian+/zhen-xingdou+/zhen-yiyuan': '混元归一阵',
}
function fusionName(zhens) {
  const key = [...zhens].map((z) => z.to).sort().join('+')
  if (FUSION_NAMES[key]) return FUSION_NAMES[key]
  const shorts = zhens.map(shortName)
  if (zhens.length >= 3) return `${shorts.slice(0, 3).join('·')}${zhens.length > 3 ? '…' : ''} 合阵`
  return `${shorts[0]}·${shorts[1]} 合阵`
}
function shortName(z) {
  return z.title.replace(/阵$/, '')
}

/** 融合效果文案（多阵通用，落脚文献 / 小说）。 */
function buildFuseEffect({ zhens, fused, kind, conflict }) {
  const topTwo = ATTR_META
    .map((a) => ({ label: a.label, v: fused[a.key] }))
    .sort((x, y) => y.v - x.v)
    .slice(0, 2)
  const names = zhens.map((z) => z.title).join('、')
  const base = `${names} 交融，演化出「${fusionName(zhens)}」：`
  const trait = kind === '死敌相融'
    ? '然巫妖同源相仇，强行归一，阵基震荡、内耗鼎沸'
    : kind === '异源强融'
      ? '妖巫与道佛异源，强融需以无上法宝调和，方得暂稳'
      : kind === '佛道相参'
        ? '佛道二脉相参，异源互补、各取其长'
        : '同气连枝、相生相济，浑然一体'
  const peak = `此阵以「${topTwo[0].label}」（${topTwo[0].v}）与「${topTwo[1].label}」（${topTwo[1].v}）为双核${conflict ? '，虽强而危' : ''}，可演洪荒诸般异象。`
  return `${base}${trait}。${peak}`
}

/**
 * N 阵（≥2）两两对抗矩阵：穷举每对 i vs j 的实战胜负，并统计各阵胜场。
 * @returns {object|null} { members[], cells[][], tally[] }
 *   cells[i][j]：对角 {kind:'self'}；其余 {kind:'cell', winner, scoreI, scoreJ,
 *     level, iRestrainsJ, jRestrainsI, iWins, jWins}
 */
export function confrontMatrix(zhens) {
  if (!zhens || zhens.length < 2) return null
  const n = zhens.length
  const cells = zhens.map((zi, i) =>
    zhens.map((zj, j) => {
      if (i === j) return { kind: 'self' }
      const r = confront(zi, zj)
      return {
        kind: 'cell',
        winner: r.winner,
        scoreI: r.scoreA,
        scoreJ: r.scoreB,
        level: r.level,
        iRestrainsJ: r.aRestrainsB,
        jRestrainsI: r.bRestrainsA,
        iWins: r.winner === 'A',
        jWins: r.winner === 'B',
      }
    }),
  )
  const tally = zhens.map((_, i) => {
    let wins = 0
    for (let j = 0; j < n; j++) {
      if (i !== j && cells[i][j].winner === 'A') wins += 1
    }
    return wins
  })
  return { members: zhens, cells, tally }
}

/**
 * N 阵（≥2）对比推演：威能排行 + 关系矩阵（克制 / 相生 / 无）。
 * @returns {object|null} { members[], ranking[], matrix[][] }
 *   matrix[i][j]：'self' | 'restrain'(i克j) | 'restrained'(j克i) | 'sheng'(相生) | 'none'
 */
export function compareZhens(zhens) {
  if (!zhens || zhens.length < 2) return null
  const members = zhens.map((z) => ({ ...z, power: Math.round(power(z)) }))
  const ranking = [...members].sort((a, b) => b.power - a.power)
  const matrix = zhens.map((zi, i) =>
    zhens.map((zj, j) => {
      if (i === j) return 'self'
      const rel = relation(zi, zj)
      if (rel.kind === '死敌') return zi.school === '巫族' ? 'restrain' : 'restrained'
      if ((NOVEL_RESTRAIN[zi.to] || []).includes(zj.to)) return 'restrain'
      if ((NOVEL_RESTRAIN[zj.to] || []).includes(zi.to)) return 'restrained'
      const wf = wuxingEdge(zi, zj)
      if (wf && wf.type === '克A胜') return 'restrain'
      if (wf && wf.type === '克B胜') return 'restrained'
      if (wf && wf.type === '生') return 'sheng'
      return 'none'
    }),
  )
  return { members, ranking, matrix }
}

/**
 * 预设战役：两个独立空间（甲 / 乙），一键载入。
 * 同一空间内的阵法互相融合，跨空间自动对比；法宝落在哪个空间就压哪个空间。
 * @type {Array<{id:string,name:string,blurb:string,a:{zhens:string[],treasures:string[]},b:{zhens:string[],treasures:string[]}}>}
 */
/**
 * 洪荒纪元（事件谱分组的唯一真源）。
 * 「预设战役」与「洪荒事件」是同一件事：每局战役即一件洪荒事件，event 字段
 * 记其纪元 / 时序 / 缘起 / 文献；本表只给纪元的展示元数据，不另存一份事件清单，
 * 避免两套平行数据各自漂移。数组顺序即页面分组排布顺序，order 须与之一一对应；
 * 钦定时序：人族纪元在封神量劫之前（女娲造人补天、禹铸九鼎属上古，商周封神在其后）。
 */
export const EVENT_ERAS = [
  { key: 'hundun', name: '混沌纪', order: 1, icon: '◈', accent: '#7c3aed', note: '开天前 · 大道未判、万宝之源' },
  { key: 'longhan', name: '龙汉初劫', order: 2, icon: '☯', accent: '#0f766e', note: '开天后第一量劫 · 三族分流、诸宝散落' },
  { key: 'wuyao', name: '巫妖量劫', order: 3, icon: '⚔', accent: '#b45309', note: '巫掌地、妖掌天 · 星斗与都天争衡' },
  { key: 'renzu', name: '人族纪元', order: 4, icon: '⬟', accent: '#0891b2', note: '巫妖之后 · 补天铸鼎 · 后天人族功德镇世' },
  { key: 'fengshen', name: '封神量劫', order: 5, icon: '☠', accent: '#6d28d9', note: '人族商周 · 三教签押 · 诛仙万仙、榜上定名' },
]

/** 预设战役 = 洪荒事件：每局自带 event（纪元 / 时序 / 缘起 / 文献）。 */
export const WAR_SCENARIOS = [
  {
    id: 'witches-demons',
    name: '巫妖大战',
    blurb: '妖族周天星斗（混沌钟压阵）对决巫族十二都天神煞大阵（都天神煞旗压阵）——洪荒终战，星河与煞气对冲。十二都天以力破巧、位阶压过星斗，天道之下近乎无敌。',
    event: { era: 'wuyao', period: '巫妖量劫·终战', kind: '量劫', chronicle: '妖族以周天星斗三百六十五星辰为阵眼、混沌钟镇压，巫族以十二祖巫合都天神煞之气横推；洪荒流以此役为巫妖两族气运之决，天道之下近乎无敌。此局为小说演绎，非史实战绩。', literature: '《山海经》《淮南子·天文训》祖巫名号；周天星斗 / 十二都天：洪荒流小说演绎', power: 580 },
    a: { zhens: ['/zhen-xingdou'], treasures: ['hundunzhong'] },
    b: { zhens: ['/zhen-dutian'], treasures: ['dutianqi'] },
  },
  {
    id: 'taiji-press',
    name: '至宝须适配',
    blurb: '太极图压周天星斗（相性不合·微弱）vs 盘古幡压八卦阵（本源共鸣·翻倍）——至宝须适配，然境界更不可越级：周天星斗（70 档）高出数术八卦（50 档）两档，境界压制 +96，纵有共鸣翻倍亦难翻盘。每件素材全局只用一次。',
    event: { era: 'wuyao', period: '巫妖量劫·前奏', kind: '阵演', chronicle: '开天三宝散入诸脉后，至宝须与阵法相性相合方能翻倍；然周天星斗高出数术八卦两档，境界压制不可单靠共鸣翻越。此局为推演设定，用以说明「适配」与「位阶」两层约束。', literature: '《周易·系辞上》太极两仪 · 《三五历纪》开天；共鸣翻倍与境界压制：本项目推演', power: 300 },
    a: { zhens: ['/zhen-xingdou'], treasures: ['taijitu'] },
    b: { zhens: ['/zhen-bagua'], treasures: ['pangufan'] },
  },
  {
    id: 'wuxing-array',
    name: '五行合阵',
    blurb: '五行·九宫·四象三阵融合，对比八卦·六道·七星三阵融合——道统一脉内部的比拼。',
    event: { era: 'longhan', period: '龙汉初劫·数术分流', kind: '阵演', chronicle: '开天后道统一脉以洛书九宫、五行生克、四象方位立阵，同脉诸阵可相生相融；此局取道统内部两路合阵相较，不涉佛魔巫妖。', literature: '《尚书·洪范》五行 · 《周易·系辞上》四象 · 洛书九宫：《汉书·律历志》', power: 210 },
    a: { zhens: ['/zhen-wuxing', '/zhen-jiugong', '/zhen-sixiang'], treasures: [] },
    b: { zhens: ['/zhen-bagua', '/zhen-liudao', '/zhen-qixing'], treasures: [] },
  },
  {
    id: 'zhuxian',
    name: '诛仙绝阵',
    blurb: '诛仙四剑压周天星斗（道统杀阵 vs 妖族笼罩），对比山河社稷图压十二都天（妖族至宝 vs 巫族横推）。',
    event: { era: 'wuyao', period: '巫妖量劫·杀阵初现', kind: '对垒', chronicle: '诛仙四剑非先天至宝而列极品，以杀阵之利压星斗；山河社稷图则载妖族山河本源，抗巫族都天横推。此局以小说设定对举，非经籍所载。', literature: '《封神演义》诛仙四剑 / 山河社稷图 · 洪荒流小说演绎', power: 390 },
    a: { zhens: ['/zhen-xingdou'], treasures: ['zhuxian'] },
    b: { zhens: ['/zhen-dutian'], treasures: ['shanhe'] },
  },
  {
    id: 'longhan',
    name: '龙汉初劫',
    blurb: '妖族天庭本源（河图洛书 · 招妖幡）压周天星斗，对比都天神煞旗压十二都天 —— 龙汉劫起，妖巫分流，看两族阵眼之别。',
    event: { era: 'longhan', period: '龙汉初劫·初', kind: '量劫', chronicle: '龙汉初劫妖巫分流，妖族天庭以河图洛书、招妖幡为阵眼，巫族以都天神煞旗聚十二都天之气；两族各立阵眼，遂成后世巫妖死敌之局。', literature: '《周易·系辞上》河出图洛出书 · 《封神演义》招妖幡；龙汉初劫：洪荒流小说演绎', power: 688 },
    a: { zhens: ['/zhen-xingdou'], treasures: ['hetu', 'zhaoyao'] },
    b: { zhens: ['/zhen-dutian'], treasures: ['dutianqi'] },
  },
  {
    id: 'four-spirit-guard',
    name: '四灵守护 / 五旗归位',
    blurb: '四象·八卦·三才融合（道统同源），对比五面分旗齐聚五行·九宫合成「先天五行大阵 · 五方镇世」——守御之道的两路解法。',
    event: { era: 'longhan', period: '龙汉初劫·五行归位', kind: '归元', chronicle: '先天五行旗拆为五面分旗各主一行，五旗齐聚方成五方镇世大阵；此局以道统四灵合阵对比五旗归位，见「守御之道」两路解法。', literature: '《尚书·洪范》五行 · 《礼记·月令》五方；五方旗：封神 / 洪荒流小说演绎', power: 430 },
    a: { zhens: ['/zhen-sixiang', '/zhen-bagua', '/zhen-sancai'], treasures: [] },
    b: { zhens: ['/zhen-wuxing', '/zhen-jiugong'], treasures: BANNER_IDS },
  },
  {
    id: 'guiyuan-void',
    name: '一宝归元 · 斧影虚体',
    blurb: '仅以混沌钟压十二都天神煞大阵：一件开天至宝即与都天神煞之气相引，成「盘古斧 · 虚体」；虽为巫妖死敌，返本归元时本出一体、不判互斥。对比妖族天庭阵眼全开。',
    event: { era: 'wuyao', period: '巫妖量劫·归元一阶', kind: '归元', chronicle: '仅凭一件混沌钟即与都天神煞之气相引，成盘古斧虚体；虽巫妖死敌，返本归元时本出盘古一源，故不作互斥。此即「一宝归元」之始。', literature: '《三五历纪》盘古开天 · 《五运历年记》；三宝归一：洪荒流小说演绎', power: 640 },
    a: { zhens: ['/zhen-dutian'], treasures: ['hundunzhong', 'dutianqi'] },
    b: { zhens: ['/zhen-xingdou'], treasures: ['hetu', 'zhaoyao'] },
  },
  {
    id: 'guiyuan-half',
    name: '二宝归元 · 斧形半凝',
    blurb: '太极图＋盘古幡压都天大阵成「半凝」，混沌钟则归妖族阵眼 —— 三宝分处两空间，正合「每件素材全局只用一次」，看分档战力之差。',
    event: { era: 'wuyao', period: '巫妖量劫·归元二阶', kind: '归元', chronicle: '开天三宝分处两空间，二宝归元成斧形半凝、一宝归妖族阵眼；每件素材全局只用一次，正可见分档战力之差与「少一件差一档」。', literature: '《三五历纪》盘古开天；斧形半凝：洪荒流小说演绎', power: 700 },
    a: { zhens: ['/zhen-dutian'], treasures: ['taijitu', 'pangufan', 'dutianqi'] },
    b: { zhens: ['/zhen-xingdou'], treasures: ['hundunzhong', 'hetu', 'zhaoyao'] },
  },
  {
    id: 'kaitian',
    name: '三宝归元 · 盘古斧实体',
    blurb: '混沌钟＋太极图＋盘古幡三宝齐归，十二都天神煞大阵凝盘古真身 —— 合成「盘古斧 · 实体（开天重现）」。三宝与都天体系虽在巫妖大战中分处两脉，同出盘古一源故不作互斥。',
    event: { era: 'wuyao', period: '巫妖量劫·归元三阶', kind: '归元', chronicle: '混沌钟、太极图、盘古幡三宝齐归，十二都天神煞大阵凝盘古真身，开天之斧成实体；盘古斧为开天之器、不在混沌灵宝品第内，战力 1288 高于本体 999，不参与 80% 封顶比较。', literature: '《三五历纪》 · 《五运历年记》；盘古真身 / 返本归元：洪荒流小说演绎', power: 760 },
    a: { zhens: ['/zhen-dutian'], treasures: ['hundunzhong', 'taijitu', 'pangufan', 'dutianqi'] },
    b: { zhens: ['/zhen-xingdou'], treasures: ['hetu', 'zhaoyao'] },
  },
  {
    id: 'longhan-majie',
    name: '龙汉魔劫',
    blurb: '幽冥血海＋诛仙剑阵合阵，弑神枪 / 灭世大磨 / 灭世黑莲成「灭世杀劫」契；对比混元一气＋天地玄黄承载造化玉碟 / 混沌珠之「造化演道」契。',
    event: { era: 'longhan', period: '龙汉初劫·魔劫', kind: '量劫', chronicle: '龙汉之末魔道以幽冥血海、诛仙剑阵结灭世杀劫，玄门以混元一气、天地玄黄承载造化玉碟与混沌珠成造化演道；两路同源共融之较。', literature: '《封神演义》诛仙 / 血海意象 · 罗睺灭世：洪荒流小说演绎', power: 777 },
    a: { zhens: ['/zhen-xuehai', '/zhen-zhuxian'], treasures: ['shishen', 'mieshi', 'heilian', 'yuantu'] },
    b: { zhens: ['/zhen-hunyuanqi', '/zhen-xuanhuang'], treasures: ['zaohua', 'hundunzhu', 'fengshenbang', 'dashen', 'taixuan'] },
  },
  {
    id: 'zhengxie',
    name: '正邪同炉 · 后天相冲',
    blurb: '七宝妙树（佛门功德）、元屠阿鼻二剑与六魂幡（杀伐）同压幽冥血海：这些皆非「开天一源」分体，故佛魔正邪 / 功德杀伐照常互斥；对比玄门诸宝本出一源、归元无冲 —— 看本源豁免的边界在哪。',
    event: { era: 'longhan', period: '龙汉初劫·正邪之辨', kind: '对垒', chronicle: '七宝妙树、元屠阿鼻与六魂幡非开天一源分体，佛魔正邪、功德杀伐照常互斥；对比玄门诸宝本出一源、归元无冲，划出本源豁免的边界。', literature: '《封神演义》六魂幡 / 七宝妙树 · 佛魔互斥规则：本项目推演', power: 490 },
    a: { zhens: ['/zhen-xuehai'], treasures: ['qibaoshu', 'yuantu', 'liuhunfan'] },
    b: { zhens: ['/zhen-xuanhuang'], treasures: ['hundunlian', 'taixuan', 'qiankun', 'qinglian'] },
  },
  {
    id: 'heqi',
    name: '同源共融 / 巫妖相冲',
    blurb: '妖族天庭本源（河图洛书 · 招妖幡）齐聚周天星斗（比肩圣人级），对比巫族十二都天神煞大阵 ＋ 都天神煞旗（以力破巧、天道之下近乎无敌，略压星斗）；两族分属死敌，对抗时判「巫妖不两立」，巫族以力证道取胜。',
    event: { era: 'wuyao', period: '巫妖量劫·同源共融', kind: '量劫', chronicle: '妖族天庭本源齐聚周天星斗，巫族都天神煞旗压十二都天；两族分属死敌判「巫妖不两立」，巫族以力证道取胜，与盘古斧归元之豁免恰成对照。', literature: '《山海经》《淮南子·天文训》祖巫名号；巫妖不两立：洪荒流小说演绎', power: 520 },
    a: { zhens: ['/zhen-xingdou'], treasures: ['hetu', 'zhaoyao'] },
    b: { zhens: ['/zhen-dutian'], treasures: ['dutianqi'] },
  },
  {
    id: 'tujian',
    name: '图剑合一 / 九曲锁仙',
    blurb: '诛仙四剑＋诛仙阵图成「图剑合一」契，对比混元金斗＋金蛟剪合布九曲黄河阵成「九曲锁仙」契 —— 极品先天灵宝与后天至宝两路 299 带合成之较。',
    event: { era: 'fengshen', period: '封神量劫·黄河阵', kind: '对垒', chronicle: '诛仙四剑合阵图成「图剑合一」，混元金斗（极品先天灵宝）与金蛟剪（后天至宝，威力同级、来源不同）合布九曲黄河成「九曲锁仙」；两路 299 带合成之较，见截教阵法之盛。', literature: '《封神演义》诛仙阵图 / 九曲黄河阵 / 混元金斗 / 金蛟剪', power: 380 },
    a: { zhens: ['/zhen-zhuxian'], treasures: ['zhuxian', 'zhuxiantu', 'liuhunfan', 'qingping'] },
    b: { zhens: ['/zhen-jiuqu'], treasures: ['hunyuan', 'jinjiao'] },
  },
  {
    id: 'lian-tai',
    name: '花叶重凝 · 青莲完全体',
    blurb: '造化 / 功德 / 业火 / 灭世四莲台（花）＋ 五面先天五行旗（叶）＋ 混沌青莲本源道标，合成「混沌青莲 · 开天完全体」：四莲分属玄门 / 佛门 / 魔道本该互斥，与盘古斧同理同归「开天一源」故豁免；只聚四莲仍只是「四花归位」，不得称青莲。然本局以天地玄黄大阵承载，未得周天星斗，故止于混元圣人档（其余阵法加混沌灵宝最多比肩圣人）——对比纯魔道诸宝同源共融，正可见「境界不可单靠堆至宝越级」；须周天星斗配青莲完全体方入战天道层。',
    event: { era: 'hundun', period: '混沌纪·青莲解体', kind: '归元', chronicle: '混沌青莲解体：花化四座十二品莲台、叶化五方旗、茎化弑神枪；四莲归位只是「四花」，须花叶并聚、本源道标同在方成完全体。合算 777 仍小于原青莲本体 999。', literature: '《老子》第四十二章道生一之演绎；青莲化宝：洪荒流小说演绎', power: 1120 },
    a: { zhens: ['/zhen-xuanhuang'], treasures: ['qinglian', 'gongdelian', 'honglian', 'heilian', 'hundunlian', ...BANNER_IDS] },
    b: { zhens: ['/zhen-xuehai'], treasures: ['yuantu', 'shishen', 'mieshi'] },
  },
  {
    id: 'sanqing-zhengdao',
    name: '三清证道 · 青莲再凝',
    blurb: '太乙拂尘 ＋ 三宝玉如意 ＋ 青萍剑同压两仪阵，成「三清证道 · 造化青莲再凝」契；再与造化青莲本体、混沌青莲道标同处一空间，正是「十二品青莲一分为三」的返本归元。对比玄门太极图 ＋ 玄黄双器之同源共融。',
    event: { era: 'longhan', period: '龙汉初劫·三清分宝', kind: '证道', chronicle: '十二品造化青莲一分为三，为太乙拂尘、三宝玉如意、青萍剑；三宝同压两仪阵则「三清证道 · 造化青莲再凝」，是返本归元而非新造至宝。', literature: '《封神演义》三清法器；青莲一分为三：洪荒流小说演绎', power: 620 },
    a: { zhens: ['/zhen-liangyi'], treasures: [...SANQING_ZHENGDAO_IDS, 'qinglian', 'hundunlian'] },
    b: { zhens: ['/zhen-sancai'], treasures: ['taijitu', 'taixuan', 'liangtianchi'] },
  },
  {
    id: 'kaitian-source',
    name: '开天一源 · 青莲遇钟',
    blurb: '混沌青莲（玄门）× 混沌钟（妖族）× 开天三宝 × 弑神枪（青莲花径，魔道）：后天分属死敌，然盘古开天诸宝本出一源、碎裂化生无数灵宝，故同压一元阵不判互斥，反成「本源归一」。对比未入开天一源者的阵营相冲。',
    event: { era: 'hundun', period: '混沌纪·开天一源', kind: '归元', chronicle: '混沌青莲、混沌钟、开天三宝与弑神枪后天分属玄门 / 妖族 / 魔道，然盘古开天诸宝本出一源、碎裂化生无数灵宝，故同压一元阵不判互斥，反成「本源归一」。', literature: '《三五历纪》盘古开天 · 《周易·系辞上》；开天一源体系：洪荒流小说演绎', power: 1199 },
    a: { zhens: ['/zhen-yiyuan'], treasures: ['hundunlian', 'hundunzhong', 'taijitu', 'pangufan', 'shishen'] },
    b: { zhens: ['/zhen-dutian'], treasures: ['dutianqi'] },
  },
  {
    id: 'banner-split',
    name: '五方分旗 · 各主一行',
    blurb: '先天五行旗拆为五面独立分旗：三面压五行阵、两面压八卦阵，各主一行、分别压阵而不合成；五旗齐聚（见「四灵守护 / 五旗归位」）方触发归位契。',
    event: { era: 'longhan', period: '龙汉初劫·五旗散落', kind: '归元', chronicle: '先天五行旗拆为五面独立分旗，三面压五行阵、两面压八卦阵，各主一行而不合成；须五旗齐聚方触发归位契，见「分则各主、聚则成套」。', literature: '《尚书·洪范》五行 · 《礼记·月令》五方；五方旗拆分：本项目推演设定', power: 288 },
    a: { zhens: ['/zhen-wuxing'], treasures: ['wuxingqi_central', 'wuxingqi_east', 'wuxingqi_south'] },
    b: { zhens: ['/zhen-bagua'], treasures: ['wuxingqi_west', 'wuxingqi_north'] },
  },
  {
    id: 'gongde-zhenshi',
    name: '玄黄功德 · 开天定衡量',
    blurb: '天地玄黄玲珑宝塔 ＋ 功德量天尺（开天后玄黄功德凝成，非开天前混沌之物）同压天地玄黄大阵，成「开天定衡量」契；二器与造化 / 功德二莲同属开天一源，本源归一不作互斥。对比幽冥血海以灭世大磨、元屠阿鼻结魔道同源 —— 功德守世与杀伐血海之较。',
    event: { era: 'renzu', period: '人族纪元·开天定衡量', kind: '功德', chronicle: '盘古开天后玄黄之气凝天地玄黄玲珑宝塔、量天功德凝功德量天尺，二器同出玄黄一气而非开天前混沌之物；塔主守、尺主定，合成「开天定衡量」，品第列先天至宝之下。', literature: '《封神演义》老子顶现玲珑塔 · 《尚书·尧典》历象授时 · 《周髀算经》测天', power: 128 },
    a: { zhens: ['/zhen-xuanhuang'], treasures: ['taixuan', 'liangtianchi', 'qinglian', 'gongdelian'] },
    b: { zhens: ['/zhen-xuehai'], treasures: ['mieshi', 'yuantu'] },
  },
  {
    id: 'epoch-kaitian',
    name: '盘古开天 · 一炁化三宝',
    blurb: '混沌三宝（造化玉碟 / 混沌珠 / 混沌青莲）同归一元阵，对比魔道灭世大磨、元屠阿鼻与弑神枪压幽冥血海——开天前与开天后杀劫之别。三宝本出混沌一源，归一不作互斥。',
    event: { era: 'hundun', period: '混沌纪·开天前', kind: '开天', chronicle: '混沌未判，造化玉碟载三千大道、混沌珠内蕴一方世界、混沌青莲孕育盘古；开天斧一击，三宝与万般灵宝自此分流，是为洪荒万宝之源。', literature: '《三五历纪》盘古开天 · 《五运历年记》；混沌三宝：洪荒流小说演绎', power: 1288 },
    a: { zhens: ['/zhen-yiyuan'], treasures: ['zaohua', 'hundunzhu', 'hundunlian'] },
    b: { zhens: ['/zhen-xuehai'], treasures: ['mieshi', 'yuantu', 'shishen'] },
  },
  {
    id: 'epoch-zixiao',
    name: '紫霄讲道 · 三清分宝',
    blurb: '太乙拂尘 / 三宝玉如意 / 青萍剑三件证道之宝齐聚（造化青莲一分为三），佐太极图压混元一气大阵，成「三清证道」契；对比佛门七宝妙树、功德金莲、菩提树压须弥芥子大阵之清净法界。',
    event: { era: 'longhan', period: '龙汉初劫·讲道分宝', kind: '证道', chronicle: '紫霄宫讲道、鸿钧合道之后，造化青莲所化三件证道之宝分归三清；佛门另以七宝妙树、功德金莲、菩提树立清净法界，道佛两脉自此分途。', literature: '《封神演义》三清法器 · 《维摩诘经·不思议品》；紫霄讲道：洪荒流小说演绎', power: 555 },
    a: { zhens: ['/zhen-hunyuanqi'], treasures: ['taiyifuchen', 'ruyi', 'qingping', 'taijitu'] },
    b: { zhens: ['/zhen-xumi'], treasures: ['qibaoshu', 'gongdelian', 'putishu'] },
  },
  {
    id: 'epoch-butian',
    name: '女娲补天 · 玄黄镇世',
    blurb: '补天五彩石 ＋ 山河社稷图 ＋ 九州鼎三器镇地脉，佐天地玄黄玲珑宝塔压天地玄黄大阵，成「炼石补天 · 玄黄镇世」契；对比幽冥血海灭世黑莲、灭世大磨之杀劫。合算战力 146 仍严守 80% 封顶（799）。',
    event: { era: 'renzu', period: '人族纪元·补天铸鼎', kind: '功德', chronicle: '女娲炼五色石补苍天、断鳌足立四极，大禹收九牧之金铸九鼎以象九州；补天遗石、社稷图、九鼎三器镇天载地定脉，佐玄黄塔成「玄黄镇世」，是为后天人族功德所凝。', literature: '《淮南子·览冥训》女娲补天 · 《列子·汤问》 · 《史记·封禅书》禹铸九鼎', power: 188 },
    a: { zhens: ['/zhen-xuanhuang'], treasures: ['butianshi', 'shanhe', 'jiuzhouding', 'taixuan'] },
    b: { zhens: ['/zhen-xuehai'], treasures: ['mieshi', 'heilian', 'yuantu'] },
  },
  {
    id: 'epoch-fengshen',
    name: '封神签榜 · 诛仙万仙',
    blurb: '诛仙四剑 ＋ 诛仙阵图 ＋ 六魂幡压诛仙 / 六魂幡二阵，对比封神榜、打神鞭、昊天镜压万仙阵——三教签押之后，截教杀阵与天庭名器之较。',
    event: { era: 'fengshen', period: '封神量劫·签榜之后', kind: '封神', chronicle: '三教签押封神榜，截教以诛仙剑阵、六魂幡抗天庭名器；昊天镜照彻三界、打神鞭专打榜上有名之人，万仙阵一役遂定三百六十五正神之位。', literature: '《封神演义》诛仙 / 万仙 / 六魂幡 / 封神榜 / 打神鞭 · 昊天镜：洪荒流小说演绎', power: 620 },
    a: { zhens: ['/zhen-zhuxian', '/zhen-liuhun'], treasures: ['zhuxian', 'zhuxiantu', 'liuhunfan', 'qingping'] },
    b: { zhens: ['/zhen-wanxian'], treasures: ['fengshenbang', 'dashen', 'haotianjing'] },
  },
  {
    id: 'epoch-leifa',
    name: '九霄雷罚 · 须弥纳天',
    blurb: '紫电锤 ＋ 玉清神雷符 ＋ 乾坤弓震天箭（雷部三器）压「九霄雷罚大阵」，成「天威号令」契；对比混沌珠、紫金红葫芦、照妖鉴压「须弥芥子大阵」——雷罚破幻与佛门困锁之较，二阵皆止于混元圣人档。',
    event: { era: 'wuyao', period: '巫妖量劫·天庭雷部', kind: '阵演', chronicle: '妖族天庭立雷部三十六雷将，紫电锤、神雷符、震天箭三器同压九霄雷罚大阵，雷令齐发破幻断遁；佛门则以芥子纳须弥立空间困锁之界，二阵皆比肩圣人而不得越周天星斗。', literature: '《山海经·海内东经》雷泽 · 《道法会元》五雷法 · 《维摩诘经·不思议品》', power: 460 },
    a: { zhens: ['/zhen-leifa'], treasures: ['zidian', 'yulei', 'qiankungong'] },
    b: { zhens: ['/zhen-xumi'], treasures: ['hundunzhu', 'zijin', 'zhaoyaojian'] },
  },
  {
    id: 'epoch-renhuang',
    name: '人皇镇世 · 轩辕铸鼎',
    blurb: '轩辕剑 ＋ 九州鼎 ＋ 补天五彩石（佐山河社稷图）压天地玄黄大阵，成「人皇镇世」；对比昊天镜、照妖鉴、昊天塔压万仙阵，成「昊天三鉴」——人族功德与天庭名器之较。',
    event: { era: 'renzu', period: '人族纪元·铸鼎定鼎', kind: '功德', chronicle: '大禹收九牧之金铸九鼎以象九州，女娲补天遗石镇天，轩辕剑定人皇气运；三器同出后天人族功德，合契「人皇镇世」，品第仍列先天至宝之下，不及开天玄黄功德双器。天庭则以昊天镜照形、照妖鉴辨形、昊天塔镇形，三鉴同压而幻遁无所遁形。', literature: '《史记·五帝本纪》黄帝 · 《史记·封禅书》禹铸九鼎 · 《淮南子·览冥训》女娲补天 · 《封神演义》照妖鉴', power: 158 },
    a: { zhens: ['/zhen-xuanhuang'], treasures: ['xuanyuanjian', 'jiuzhouding', 'butianshi', 'shanhe'] },
    b: { zhens: ['/zhen-wanxian'], treasures: ['haotianjing', 'zhaoyaojian', 'haotiantower'] },
  },
  {
    id: 'epoch-zhupin',
    name: '混沌珠 · 五气凝珠',
    blurb: '五行灵珠五颗 ＋ 定海神珠压一元阵，成「混沌珠」拼凑之契（战 75 守 80% 封顶）；对比四座十二品莲台压六道阵，只成「四花归位」——同阶拼凑与青莲阶梯之较。',
    event: { era: 'hundun', period: '混沌纪·珠莲分流', kind: '归元', chronicle: '混沌青莲解体后莲子化先天五行灵珠五颗，分主金木水火土；五珠再聚定海神珠，可拼凑出内蕴一界的混沌珠，合算战力 764 仍低于混沌至宝本体 999，守 80% 封顶（799）。四座莲台同压仅成「四花归位」，未聚五叶与本源道标，不得称青莲完全体。', literature: '《三五历纪》盘古开天 · 《周易·系辞上》 · 五行灵珠 / 定海神珠 / 青莲解体：洪荒流小说演绎', power: 1088 },
    a: { zhens: ['/zhen-yiyuan'], treasures: ['jinlingzhu', 'mulingzhu', 'shuilingzhu', 'huolingzhu', 'tulingzhu', 'dinghai'] },
    b: { zhens: ['/zhen-liudao'], treasures: ['qinglian', 'gongdelian', 'honglian', 'heilian'] },
  },
  {
    id: 'epoch-banhua',
    name: '三花渐凝 · 五灵朝元',
    blurb: '三座莲台压三才阵，成「三花渐凝」；对比五行灵珠五颗压先天五行阵，成「五灵朝元」大阵——莲台阶梯与灵珠阵法各自成形，少一件即差一档。',
    event: { era: 'hundun', period: '混沌纪·莲珠分途', kind: '阵演', chronicle: '青莲解体所化莲台与灵珠本出一源：三莲同压只成三花渐凝，须四花齐聚方称「四花归位」；五颗灵珠同压先天五行阵则另成五灵朝元大阵，威能略逊五旗五方镇世，二者同阶而不同序。此局为推演设定，用以说明「少一件差一档」的分档约束。', literature: '《周易·系辞上》四象 · 《尚书·洪范》五行 · 青莲化宝 / 五行灵珠：洪荒流小说演绎', power: 999 },
    a: { zhens: ['/zhen-sancai'], treasures: ['qinglian', 'gongdelian', 'honglian'] },
    b: { zhens: ['/zhen-wuxing'], treasures: ['jinlingzhu', 'mulingzhu', 'shuilingzhu', 'huolingzhu', 'tulingzhu'] },
  },
  {
    id: 'epoch-huaye',
    name: '花叶重凝 · 灵根化生',
    blurb: '四座莲台 ＋ 五面先天五行旗压两仪阵，成「花叶重凝」（战 73）；对比黄中李、蟠桃等五株先天灵根压六道阵，成「灵根五蕴」——青莲阶梯与地脉生机之较。',
    event: { era: 'hundun', period: '混沌纪·花叶与根须', kind: '归元', chronicle: '混沌青莲花化四座十二品莲台、叶化五方旗；花叶并聚方成「花叶重凝」，合算战力 739 仍低于原青莲本体 999。青莲莲子根须则另化黄中李、蟠桃、人参果、先天葫芦藤与菩提树，五株同压则地脉元气周流，是生机镇阵而非攻伐之器。', literature: '《山海经》建木 / 扶桑 · 《西游记》蟠桃 / 人参果 · 青莲解体 / 先天灵根：洪荒流小说演绎', power: 1018 },
    a: { zhens: ['/zhen-liangyi'], treasures: ['qinglian', 'gongdelian', 'honglian', 'heilian', 'wuxingqi_central', 'wuxingqi_east', 'wuxingqi_south', 'wuxingqi_west', 'wuxingqi_north'] },
    b: { zhens: ['/zhen-liudao'], treasures: ['huangzhong', 'pantao', 'renshen', 'hulu', 'putishu'] },
  },
  {
    id: 'epoch-huajing',
    name: '花径归位 · 五旗归位',
    blurb: '四座莲台 ＋ 弑神枪（青莲花径）压四象阵，成「花径归位」；对比五面分旗压八卦阵，成「五方归位」——茎承四花与五叶重聚之较。',
    event: { era: 'hundun', period: '混沌纪·茎叶各归', kind: '归元', chronicle: '弑神枪为混沌青莲之茎，承四花而立，与四莲同压成「花径归位」；五面分旗本先天五行旗所拆，五旗齐聚则重凝为一套，成「五方归位」。二者皆青莲解体后的分体归元，未聚本源道标，故仍不得称完全体，合算战力亦逐级低于本体。', literature: '《三五历纪》 · 《尚书·洪范》五行 · 《礼记·月令》五方 · 弑神枪 / 五方旗：洪荒流小说演绎', power: 1048 },
    a: { zhens: ['/zhen-sixiang'], treasures: ['qinglian', 'gongdelian', 'honglian', 'heilian', 'shishen'] },
    b: { zhens: ['/zhen-bagua'], treasures: ['wuxingqi_central', 'wuxingqi_east', 'wuxingqi_south', 'wuxingqi_west', 'wuxingqi_north'] },
  },
  {
    id: 'epoch-sanshu',
    name: '天地人三书 · 十绝六魂',
    blurb: '封神榜 ＋ 地书 ＋ 幽冥宝书压万仙阵，成「天地人三书」；对比六魂幡、斩仙飞刀、落宝金钱压十绝阵，成「截教杀枢」——定名之权与截教杀阵之较。',
    event: { era: 'fengshen', period: '封神量劫·三书定名', kind: '封神', chronicle: '封神榜为天书掌签押、地书镇地脉山川、幽冥宝书掌轮回生死，三书齐聚则天地人三才秩序尽归掌握；三教签押之后，截教以六魂幡摄魂、斩仙飞刀取首、落宝金钱落器，配十绝阵成杀枢，与三书定名之权相抗。', literature: '《封神演义》封神榜 / 十绝阵 / 六魂幡 / 斩仙飞刀 / 落宝金钱 · 《尚书·洪范》三才之演绎', power: 500 },
    a: { zhens: ['/zhen-wanxian'], treasures: ['fengshenbang', 'dishu', 'youmingbaoshu'] },
    b: { zhens: ['/zhen-shijue'], treasures: ['liuhunfan', 'zhansxian', 'luobao'] },
  },
  {
    id: 'epoch-dongtian',
    name: '三仙岛 · 昆仑地脉',
    blurb: '蓬莱 / 方丈 / 瀛洲三仙岛压须弥芥子阵，成「芥子洞天」；对比昆仑山、五庄观、建木、扶桑压混元河洛大阵，成「地脉祖庭」——两路皆以地脉气运镇阵。',
    event: { era: 'longhan', period: '龙汉初劫·洞天立脉', kind: '阵演', chronicle: '龙汉初劫之后海外三神山各成洞天、别有乾坤，三岛同压须弥芥子阵则界中有界、遁法尽锁；昆仑为万山之祖，建木通天地、扶桑载日、五庄观镇地脉，四者同压混元河洛大阵则河洛定枢、地脉归宗。两路皆非攻伐之器。', literature: '《史记·封禅书》三神山 · 《山海经》昆仑 / 建木 / 扶桑 · 《维摩诘经·不思议品》芥子纳须弥 · 《西游记》五庄观', power: 366 },
    a: { zhens: ['/zhen-xumi'], treasures: ['penglai', 'fangzhang', 'yingzhou'] },
    b: { zhens: ['/zhen-heluo'], treasures: ['kunlun', 'wuzhuang', 'jianmu', 'fusang'] },
  },
  {
    id: 'epoch-faqi',
    name: '三坛法器 · 五气朝元',
    blurb: '风火轮 ＋ 乾坤圈混天绫 ＋ 九龙神火罩压诛仙阵，成「三坛法器」；对比五行灵珠五颗压七星阵，只成「五气朝元」——火遁法器与五行归元之较。',
    event: { era: 'fengshen', period: '封神量劫·法器归元', kind: '对垒', chronicle: '封神之战中哪吒以风火轮、乾坤圈、混天绫纵横沙场，太乙真人以九龙神火罩炼敌，三器同压则火遁与困锁相济；五行灵珠五颗不配五行阵、不聚定海神珠，只成「五气朝元」之归位，与拼凑混沌珠、五灵朝元大阵各差一档。', literature: '《封神演义》风火轮 / 乾坤圈 / 混天绫 / 九龙神火罩 · 《尚书·洪范》五行 · 五行灵珠：洪荒流小说演绎', power: 260 },
    a: { zhens: ['/zhen-zhuxian'], treasures: ['fenghuolun', 'huntian', 'jiulong'] },
    b: { zhens: ['/zhen-qixing'], treasures: ['jinlingzhu', 'mulingzhu', 'shuilingzhu', 'huolingzhu', 'tulingzhu'] },
  },

  /* ── 11/07 事件谱扩容：8 局新事件承载 12 式新契，并补齐人族 / 封神两纪 ──
     每局甲乙素材全局只用一次；新契 requires 均含旧战役从未用过的素材，
     故既有 31 局激活契与战果不因本次扩容而改变。 */

  {
    id: 'epoch-shushu-chupan',
    name: '一元两仪 · 三才四象',
    blurb: '阴阳镜 ＋ 阴阳二气瓶压一元 / 两仪阵，成「阴阳初判」；对比芭蕉扇、缚妖索、捆仙绳压三才 / 四象阵，成「方位既立」——数术序列由一而四的两阶。',
    event: { era: 'longhan', period: '龙汉初劫·数术初判', kind: '阵演', chronicle: '开天之后道统一脉以《易》立数术：一元为气之未分、两仪为阴阳初判、三才并列天地人、四象分定四方。阴阳镜与二气瓶应其始，芭蕉扇、缚妖索、捆仙绳应其方；两阶相较，见数术序列自一元递生至四象的次第，非两教相争。', literature: '《周易·系辞上》易有太极是生两仪 · 《周易·说卦传》三才 · 《礼记·曲礼》四象 · 《封神演义》阴阳镜 / 捆仙绳', power: 250 },
    a: { zhens: ['/zhen-yiyuan', '/zhen-liangyi'], treasures: ['yinyangjing', 'yiner'] },
    b: { zhens: ['/zhen-sancai', '/zhen-sixiang'], treasures: ['bazuo', 'fuyao', 'kunshen'] },
  },
  {
    id: 'epoch-shushu-guiyi',
    name: '九阵归宗 · 数术大成',
    blurb: '九件分主阴阳 / 方位 / 幽冥 / 炼器 / 护体 / 符箓之器齐聚，压八卦 / 九宫阵成「九阵归宗」；对比混沌钟独压周天星斗——拼凑之极仍不追平开天至宝本体。',
    event: { era: 'longhan', period: '龙汉初劫·洛书定枢', kind: '归元', chronicle: '洛书九宫与八卦为数术之枢，一元至九宫九阵递相生发。九器同归一炉，阴阳判其始、三才四象立其方、六道七星照其命、八卦九宫定其枢，合算之威为拼凑之极；然九件皆下阶之器，较之开天至宝本体仍差一档，正合「由下级凑不成上级本体」之铁律。', literature: '《周易·系辞上》 · 洛书九宫：《汉书·律历志》 · 《云笈七签》丹鼎符箓 · 《三五历纪》盘古开天', power: 620 },
    a: { zhens: ['/zhen-bagua', '/zhen-jiugong', '/zhen-yiyuan', '/zhen-liangyi', '/zhen-sancai', '/zhen-sixiang'], treasures: ['yinyangjing', 'yiner', 'bazuo', 'fuyao', 'kunshen', 'liudaolunhui', 'qiankun', 'zishou', 'taiqing'] },
    b: { zhens: ['/zhen-xingdou'], treasures: ['hundunzhong'] },
  },
  {
    id: 'epoch-shushu-liudao',
    name: '六道七星 · 幽冥照命',
    blurb: '六道轮回盘 ＋ 五火七禽扇 ＋ 羊脂玉净瓶压六道 / 七星阵，成「幽冥照命」；对比天地玄黄玲珑宝塔独压天地玄黄大阵——佛家轮回、数术星占与玄门守御三路之别。',
    event: { era: 'fengshen', period: '封神量劫·幽冥照命', kind: '阵演', chronicle: '封神之战魂魄多归榜上，六道轮回盘掌众生趣向、五火七禽扇焚业、净瓶甘露度亡；北斗七星照命数，三者同压则幽冥之处无可遁形。另一路以天地玄黄玲珑宝塔独镇玄黄大阵，守御而不问幽冥，两相对举见「照命」与「镇守」之异趣。', literature: '《杂阿含经》《大智度论》六道 · 《史记·天官书》斗为帝车 · 《封神演义》五火七禽扇 · 《周易·坤卦·文言》天玄而地黄', power: 300 },
    a: { zhens: ['/zhen-liudao', '/zhen-qixing'], treasures: ['liudaolunhui', 'wuhuo', 'yangzhi'] },
    b: { zhens: ['/zhen-xuanhuang'], treasures: ['taixuan'] },
  },
  {
    id: 'epoch-danqi',
    name: '太清丹器 · 天庭法驾',
    blurb: '金刚琢 / 紫金红葫芦 / 羊脂玉净瓶压混元一气大阵，成「太清丹器」；对比三尖两刃刀等四器压两仪微尘大阵，成「取经四器」——丹炉收器与天庭法驾之较。',
    event: { era: 'renzu', period: '人族纪元·丹器分流', kind: '对垒', chronicle: '人族立世之后，丹鼎符箓与天庭法器各成一路：老君一脉以套、装、盛三器收诸般兵刃人命，一气统之；天庭法驾则以斩、筑、镇、惑四器各归其位，微尘藏之。两路皆后天人族器物之属，战力量级自当低于先天灵宝，故列人族纪元之低带。', literature: '《西游记》金刚琢 / 紫金红葫芦 / 三尖两刃刀 / 九齿钉耙 · 《云笈七签》一气化三清 · 《维摩诘经·不思议品》芥子纳须弥', power: 168 },
    a: { zhens: ['/zhen-hunyuanqi'], treasures: ['jingang', 'zijin', 'yangzhi'] },
    b: { zhens: ['/zhen-weichen'], treasures: ['sanjian', 'jiuchi', 'xiangyao', 'zijinling'] },
  },
  {
    id: 'epoch-sanqing',
    name: '一气三清 · 阐截尽入',
    blurb: '六器压混元一气 / 天地玄黄大阵，成「丹炉全开」（压太清丹器）；对比五火七禽扇、番天印、阴阳镜压诛仙 / 万仙阵，成「阐截尽入」——丹炉全开与杀阵阵眼之较。',
    event: { era: 'fengshen', period: '封神量劫·丹炉与杀阵', kind: '对垒', chronicle: '封神之际老君一脉丹炉、符箓、护体、阵基四层俱足，应一气化三清之象；截教则于界牌关摆诛仙阵、后又尽起门人成万仙阵，阐截两教各持本命法宝入阵厮杀，只问阵眼不问出身。一路以器全胜、一路以阵锐胜，皆不越先天至宝之限。', literature: '《封神演义》诛仙阵 / 万仙阵 / 番天印 / 阴阳镜 / 五火七禽扇 · 《西游记》九齿钉耙 · 《云笈七签》符箓', power: 420 },
    a: { zhens: ['/zhen-hunyuanqi', '/zhen-xuanhuang'], treasures: ['jingang', 'zijin', 'yangzhi', 'jiuchi', 'taiqing', 'zishou'] },
    b: { zhens: ['/zhen-zhuxian', '/zhen-wanxian'], treasures: ['wuhuo', 'fantian', 'yinyangjing'] },
  },
  {
    id: 'epoch-xuehai',
    name: '血海万妖 · 幽冥聚煞',
    blurb: '元屠阿鼻二剑 ＋ 紫金铃 ＋ 降妖宝杖压幽冥血海 / 万妖朝宗阵，成「幽冥聚煞」；对比河图洛书、招妖幡压周天星斗——魔妖合流与妖族天庭正统之别。',
    event: { era: 'wuyao', period: '巫妖量劫·魔妖合流', kind: '对垒', chronicle: '巫妖争衡之隙，冥河以元屠阿鼻二剑依血海而立，金毛犼紫金铃聚万妖之气、降妖宝杖镇水，魔道血煞与妖族旁支合流，遂成幽冥聚煞之象；与帝俊以河图洛书、招妖幡统御周天星斗的正统天庭判然两路。二剑与铃、杖非开天一源分体，故不享本源豁免，玄魔互斥照旧。', literature: '《俱舍论》《地藏经》阿鼻 · 《楚辞·九歌》幽都 · 《西游记》紫金铃 / 降妖宝杖 · 《周易·系辞上》河出图洛出书', power: 460 },
    a: { zhens: ['/zhen-xuehai', '/zhen-wanyao'], treasures: ['yuantu', 'zijinling', 'xiangyao'] },
    b: { zhens: ['/zhen-xingdou'], treasures: ['hetu', 'zhaoyao'] },
  },
  {
    id: 'epoch-jipin',
    name: '鼎盘剑 · 灵根双秀',
    blurb: '乾坤鼎 / 六道轮回盘 / 元屠阿鼻二剑三件极品齐聚，成「造化三极」；对比悟道茶树、苦竹压须弥芥子阵，成「灵根双秀」——极品拼凑之顶与地脉清养之较。',
    event: { era: 'longhan', period: '龙汉初劫·三极归炉', kind: '对垒', chronicle: '龙汉初劫诸宝散落，三件极品先天灵宝各主造化、轮回、杀戮一极，同归一炉即为极品拼凑之顶；另一路不取杀伐，只以紫霄宫悟道茶树与苦竹二灵根植于芥子之界，清心见性而已。一者器之极、一者地脉之养，品第不同序，故不以战力高下论短长。', literature: '《云笈七签》丹鼎信仰 · 《杂阿含经》《大智度论》六道 · 《俱舍论》阿鼻 · 《五灯会元》茶禅一味', power: 520 },
    a: { zhens: ['/zhen-liudao', '/zhen-hunyuanqi'], treasures: ['qiankun', 'liudaolunhui', 'yuantu'] },
    b: { zhens: ['/zhen-xumi'], treasures: ['wudao', 'kuzhu'] },
  },
  {
    id: 'epoch-huaguo',
    name: '花果福地 · 水帘洞天',
    blurb: '花果山承悟道茶树、苦竹，压须弥芥子 / 两仪微尘阵成「水帘洞天」（压灵根双秀）；对比轩辕剑独压一元阵——洞天地脉自养与人皇功德镇世之别。',
    event: { era: 'renzu', period: '人族纪元·洞天祖脉', kind: '阵演', chronicle: '东胜神洲花果山称「福地」，水帘洞称「洞天」，洪荒流推为祖脉所钟；以祖脉承二灵根、再压芥子微尘之阵，则界中有界、灵根自养，是地脉镇阵而非攻伐。另一路轩辕剑乃人皇功德之器，独压一元阵以镇世，二者一养一镇，同属人族纪元低带。', literature: '《西游记》第一回花果山福地水帘洞洞天 · 《维摩诘经·不思议品》 · 《史记·五帝本纪》黄帝 · 轩辕剑：洪荒流小说演绎', power: 188 },
    a: { zhens: ['/zhen-xumi', '/zhen-weichen'], treasures: ['huaguoshan', 'wudao', 'kuzhu'] },
    b: { zhens: ['/zhen-yiyuan'], treasures: ['xuanyuanjian'] },
  },
  {
    id: 'epoch-xiashu',
    name: '封神小辈 · 暗器合击',
    blurb: '攒心钉 / 戮目珠 / 定风珠三件下品先天灵宝齐聚，成「下品合击」；对比捆仙绳 / 八卦紫绶仙衣 / 玉清神雷符三件下品守御，成「下品困守」——同档以小博大、暗器破守之较。',
    event: { era: 'fengshen', period: '封神量劫·小辈暗器', kind: '对垒', chronicle: '封神量劫中，道德真君攒心钉、彩云仙子戮目珠、风吼阵定风珠皆下品先天灵宝，三器合击专破护体神通；另一路捆仙绳、紫绶仙衣、神雷符皆下品守御，以困锁护身见长。同属下品一档，一攻一守、以小博大，不以品第高下论短长。', literature: '《封神演义》攒心钉 / 戮目珠 / 风吼阵定风珠 · 捆仙绳 / 紫绶仙衣 / 玉清神雷符', power: 110 },
    a: { zhens: ['/zhen-bagua'], treasures: ['zuanxinding', 'lumuzhu', 'dingfengzhu'] },
    b: { zhens: ['/zhen-liangyi'], treasures: ['kunshen', 'zishou', 'yulei'] },
  },
  {
    id: 'epoch-zhongpin',
    name: '魔家天王 · 中品合击',
    blurb: '混铁棍 / 青云剑 / 混元珍珠伞三件中品先天灵宝齐聚，成「中品合击」；对比阴阳二气瓶 / 打神鞭 / 五火七禽扇三件中品专项，成「中品专项」——同档攻伐与变化之较。',
    event: { era: 'fengshen', period: '封神量劫·魔家天王', kind: '对垒', chronicle: '封神量劫，乌云仙混铁棍、魔礼青青云剑、魔礼红混元珍珠伞皆中品先天灵宝，三器合击横扫；另一路阴阳二气瓶、打神鞭、五火七禽扇皆中品专项之宝，各擅变化困锁。同属中品一档，攻伐与专项相争，不以品第高下论短长。', literature: '《封神演义》乌云仙混铁棍 · 魔家四将青云剑 / 混元珍珠伞 · 阴阳二气瓶 / 打神鞭 / 五火七禽扇', power: 180 },
    a: { zhens: ['/zhen-bagua'], treasures: ['huntiegun', 'qingyunjian', 'hunyuanzhushan'] },
    b: { zhens: ['/zhen-liudao'], treasures: ['yiner', 'dashen', 'wuhuo'] },
  },
  /* ---- 11/11（二十九）扩容：4 局新事件各载入一式新契 ---- */
  {
    id: 'epoch-shengqi',
    name: '先天功德 · 六圣器合参',
    blurb: '十二品净世白莲 / 红绣球（极品）与接引宝幢 / 加持神杵 / 宝莲灯 / 灵柩宫灯（上品）六件先天功德圣器齐聚，成「六圣器合参」；对比七宝妙树 / 功德金莲 / 业火红莲三件旧极品——四大莲台与先天十大补其缺，西方二圣与四大灵灯按主流分级表归上品，功德一脉的净世与接引之较。',
    event: { era: 'fengshen', period: '封神量劫·功德六器', kind: '对垒', chronicle: '洪荒流以创世青莲四莲子化四大莲台、花瓣化四大灵灯，净世白莲久隐蓬莱；分宝岩所遗红绣球主三界姻缘，二者各有带禁制数的主流分级表确证为极品先天灵宝。接引宝幢与加持神杵为西方二圣镇教之器，宝莲灯蕴七宝妙火、灵柩宫灯燃幽冥鬼火；二十九批次曾据「按圣人归属罗列极品」的盘点文把四件抬进极品，三十批次按《洪荒混元仙君》《封神长平传》《洪荒：入股不亏》等明确等级表正名为上品先天灵宝——「四大灵灯之首」只是灯系内部之最。封神量劫中功德一脉分流，六圣器以六道轮回阵承载，与七宝妙树、莲台诸宝相较，见「净世接引」与「刷落镇运」两条路线。此局为小说演绎，非史实战绩。', literature: '《佛本是道》（红绣球 / 分宝岩） · 《洪荒混元仙君》法宝分级表 · 顶点《封神长平传》灵宝体系 · 《封神演义》第六十三回天地人三灯；六圣器合参：洪荒流小说演绎', power: 700 },
    a: { zhens: ['/zhen-liudao'], treasures: ['jingshi', 'hongxiuqiu', 'jieyinzhuang', 'jiazhenchu', 'baoliandeng', 'lingjiudeng'] },
    b: { zhens: ['/zhen-xingdou'], treasures: ['qibaoshu', 'gongdelian', 'honglian'] },
  },
  {
    id: 'epoch-zhousha',
    name: '后天咒杀 · 锁魂暗袭',
    blurb: '钉头七箭书 / 遁龙桩 / 五光石 / 太阳神针成「咒—锁—袭」契，对比六魂幡 / 斩仙飞刀 / 金蛟剪三件后天至宝——同属后天炼制，一以术法暗取、一以器锋明杀。',
    event: { era: 'fengshen', period: '封神量劫·咒杀暗器', kind: '对垒', chronicle: '陆压以钉头七箭书拜去赵公明之魂，文殊以遁龙桩锁虬首仙之形，邓婵玉五光石、高兰英太阳神针专取头面，四器皆不以正面攻伐见长；另一路六魂幡书名摄魂、斩仙飞刀取首、金蛟剪断身，则是后天至宝的刚猛杀伐。配数术八卦阵，咒锁暗袭与器锋明杀相较，见封神量劫「术」与「器」之别。', literature: '《封神演义》钉头七箭书 / 遁龙桩 / 五光石 / 太阳神针 / 六魂幡 / 斩仙飞刀 / 金蛟剪 · kknews《封神演义法宝全排行》', power: 400 },
    a: { zhens: ['/zhen-bagua'], treasures: ['dingtou', 'dunlong', 'wuguangshi', 'taiyangzhen'] },
    b: { zhens: ['/zhen-liuhun'], treasures: ['liuhunfan', 'zhansxian', 'jinjiao'] },
  },
  {
    id: 'epoch-shangpin2',
    name: '上品三宝 · 镇塔净瓶',
    blurb: '三十三天玲珑黄金塔 / 乾坤尺 / 清净琉璃瓶 / 风袋成「镇—量—净—乱」契，对比金灵珠 / 木灵珠 / 先天芭蕉扇三件旧上品——上品一档「专能合参」与「本源五行」之较。',
    event: { era: 'fengshen', period: '封神量劫·上品专能', kind: '对垒', chronicle: '燃灯授李靖三十三天玲珑黄金塔以镇、乾坤尺以量，慈航清净琉璃瓶盛三光神水以净，菡芝仙风袋放黑风以乱，四器各专一能、合则相生；另一路金灵珠、木灵珠与先天芭蕉扇则本出先天五行与灵根，一脉相承。配五行阵与八卦阵相较，见上品先天灵宝「专能合参」与「本源相生」两路。', literature: '《封神演义》玲珑塔 / 乾坤尺 / 清净琉璃瓶 / 风袋 · 百度文库《洪荒世界修行境界设定》上品清单 · 《淮南子·览冥训》', power: 300 },
    a: { zhens: ['/zhen-wuxing'], treasures: ['linglongta', 'qiankunchi', 'qingjingping', 'fengdai'] },
    b: { zhens: ['/zhen-bagua'], treasures: ['jinlingzhu', 'mulingzhu', 'bazuo'] },
  },
  {
    id: 'epoch-zhongxia',
    name: '中品三珠 · 暗器合击',
    blurb: '混元锤 / 四象塔 / 开天珠三件封神二品投掷器成「中品三珠」契，对比招妖幡 / 阴阳镜 / 打神鞭三件中品专能——同档攻坚与号令变化之较。',
    event: { era: 'fengshen', period: '封神量劫·二代法器', kind: '对垒', chronicle: '封神二代弟子多持二品法器应战：混元锤、四象塔、开天珠皆投掷攻坚，开天珠尤为定海珠之削弱版；另一路招妖幡号令群妖、阴阳镜定生死、打神鞭专打榜上有名之人，则各擅专能。配数术八卦阵与两仪阵相较，见中品先天灵宝「攻坚合击」与「专项号令」之别，不以品第高下论短长。', literature: '《封神演义》混元锤 / 四象塔 / 开天珠 / 招妖幡 / 阴阳镜 / 打神鞭 · kknews《封神演义法宝全排行》二品清单', power: 200 },
    a: { zhens: ['/zhen-bagua'], treasures: ['hunyuanchui', 'sixiangta', 'kaitianzhu'] },
    b: { zhens: ['/zhen-liangyi'], treasures: ['zhaoyao', 'yinyangjing', 'dashen'] },
  },
]

/** 把 to 字符串解析为阵法配置（预设战役 members 用）。 */
export const resolveZhen = (to) => zhenByPath(to)

export { TREASURE_LIST, treasureById }
