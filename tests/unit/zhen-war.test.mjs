/**
 * 洪荒战场 · 压阵素材、本源归元与推演逻辑单测（零依赖）
 * 覆盖 src/components/Honghuang/{zhenList, treasureList, zhenWar-data}.js。
 *
 * 为什么值得单测：这一模块最容易「改了设定、忘了改判定」——
 * 十二品造化青莲一分为三的三清证道之宝、弑神枪为青莲花径、混沌青莲须
 * 四莲（花）＋ 五方旗（叶）方成、开天一源豁免跨体系互斥，任何一条被改坏，
 * 页面上「返本归元」的推演依据就与文案自相矛盾，而肉眼很难逐项核对。
 * 另有两类静默回归：① 素材配好了却没有类目 → 页面上根本看不见（仙岛曾如此）；
 * ② 合成契净加成被摊薄 / 五行「全」被判不合 → 数值与设定自相矛盾。
 */
import { eq, length, ok } from './harness.mjs'
import {
  TREASURE_LIST, treasureById, treasureFaction,
  MATERIAL_GROUPS, groupOf, GRADE_AUDIT, EXCLUSIVE_GROUPS, JINLINGZHU_IDS,
  BANNER_IDS, LOTUS_IDS, HUNDUN_IDS, KAITIAN_IDS, GONGDE_IDS,
  SANQING_ZHENGDAO_IDS, QINGLIAN_SOURCE_IDS, KAITIAN_SOURCE_IDS,
} from '../../src/components/Honghuang/treasureList.js'
import {
  TREASURE_SETS, WAR_SCENARIOS, EVENT_ERAS, REUNION_SYSTEMS, SYNERGY_RULES,
  activeTreasureSets, treasureSynergy, resolveZhen,
  treasureFit, buildSpaceEntity, power, confront, spaceRealm,
} from '../../src/components/Honghuang/zhenWar-data.js'
import { ZHEN_LIST, ZHEN_TIER_POWER } from '../../src/components/Honghuang/zhenList.js'
import {
  GRADE_POWER, PANGU_AXE_POWER, REUNION_CAP,
  HUNDUN_FLOOR, RENZU_CEIL, MID_CEIL,
  HUNDUN_GRADE_IDS, HUNDUN_SET_IDS, RENZU_GRADE_IDS,
  ERA_POWER_BAND, inEraBand,
} from '../../src/components/Honghuang/gradePower.js'
import {
  REALM_TIERS, ROOT_GRADE_BAND,
  REALM_ASCENTS, REALM_EDGE, realmRank, realmEdge,
} from '../../src/components/Honghuang/realm.js'
import {
  CIVILIZATION_TIERS, CIVILIZATION_STAGES, CIVILIZATION_AXIOMS, CIVILIZATION_SCALE,
  CIVILIZATION_RELATIONS, CIVILIZATION_RELATION_KINDS, CIVILIZATION_DRIFT,
  CIVILIZATION_INSTITUTION_DRIFT,
  CIVILIZATION_STAGE_TRANSITIONS, CIVILIZATION_STAGE_TRANSITION_KINDS,
  civilizationOf, civilizationTier, civilizationStage, civilizationLayersOfStage,
  civilizationLabel, civilizationProfile, civilizationOfSet, civilizationHarmony,
  civilizationSetLayers, civilizationMatrix, civilizationOfScenario, civilizationCoverage,
  CIVILIZATION_FORMATION_INSTITUTIONS, CIVILIZATION_FORMATION_SCHOOLS,
  CIVILIZATION_FORMATION_GROUPS,
  civilizationOfFormation, civilizationRelationCoverage, civilizationRelationEvidence,
  civilizationSpaceProfile, civilizationInstitutionAlignment, civilizationStageTransitions,
} from '../../src/components/Honghuang/civilization.js'

const objs = (ids) => ids.map(treasureById).filter(Boolean)
const setIds = (ids, zhens = []) => activeTreasureSets(objs(ids), zhens).map((s) => s.id)
const has = (arr, id) => arr.includes(id)

/** 已下线的先天生灵 id（钉住「不得重新混进素材库」）。 */
const RETIRED_BEING_IDS = [
  'sishou', 'zugu', 'jinwu', 'qilin', 'fenghuang', 'zulong', 'kunpeng', 'kongxuan',
  'sanxiao', 'luohou', 'hongjun', 'minghe', 'dijun', 'nvwa',
  'taishang', 'yuanshi', 'tongtian', 'jieyin', 'zhunti', 'fuxi',
  'zhenyuanzi', 'zhaogongming', 'luya', 'haotian', 'hongyun',
]

/** 11/07（十）扩容批次 12 式新契 + 8 局新事件，11/11（二十七～二十九）续增
 *  6 式新契 + 6 局新事件。钉死「旧战役不激活新契」，防止日后调整配方时
 *  无意改写既有 31 局战役的激活契与战果。 */
const NEW_SET_IDS = [
  'shushu-yinyang', 'shushu-sancai', 'shushu-liudao', 'shushu-guiyi',
  'laojun-danqi', 'laojun-sanqing', 'xiyou-faqi', 'jiejiao-shuangzhen',
  'xuehai-wanyao', 'jipin-sanji', 'linggen-shuangxiu', 'dongtian-huaguo',
  'xiashu-heji', 'zhongpin-heji',
  'shengren-gongde', 'houtian-zhousha', 'shangpin-sanbao', 'zhongpin-sanzhu',
]
const NEW_SCENARIO_IDS = [
  'epoch-shushu-chupan', 'epoch-shushu-guiyi', 'epoch-shushu-liudao', 'epoch-danqi',
  'epoch-sanqing', 'epoch-xuehai', 'epoch-jipin', 'epoch-huaguo',
  'epoch-xiashu', 'epoch-zhongpin',
  'epoch-shengqi', 'epoch-zhousha', 'epoch-shangpin2', 'epoch-zhongxia',
]
/** 扩容前既有的 31 局战役（本批次不得改动其素材 / 阵法 / 战果）。 */
const LEGACY_SCENARIO_IDS = WAR_SCENARIOS.filter((s) => !NEW_SCENARIO_IDS.includes(s.id)).map((s) => s.id)

export default [
  ['全配置：113 件素材 id 唯一、字段齐备、可判阵营', () => {
    length(TREASURE_LIST, 113)
    const ids = new Set()
    for (const t of TREASURE_LIST) {
      ok(!ids.has(t.id), `素材 id 重复：${t.id}`)
      ids.add(t.id)
      for (const k of ['name', 'cat', 'grade', 'tier', 'symbol', 'accent', 'desc', 'origin', 'literature']) {
        ok(t[k], `${t.id} 缺字段 ${k}`)
      }
      ok(typeof t.power === 'number' && t.power > 0, `${t.id} 缺战力数值`)
      ok(t.element, `${t.id} 缺五行属性`)
      ok(t.attrs && Object.keys(t.attrs).length > 0, `${t.id} 缺六维属性`)
      ok(Array.isArray(t.resonance) && t.resonance.length > 0, `${t.id} 缺共鸣阵路由`)
      ok(treasureFaction(t), `${t.id} 无法判定阵营`)
    }
  }],

  ['类目覆盖：14 组覆盖全部 113 件，功德至宝 / 后天至宝 / 海外仙岛在素材库可见', () => {
    length(MATERIAL_GROUPS, 14)
    eq(new Set(MATERIAL_GROUPS.map((g) => g.key)).size, 14)
    for (const t of TREASURE_LIST) {
      ok(groupOf(t), `${t.id} 未归入任何类目（页面上将不可见）`)
      const hit = MATERIAL_GROUPS.filter((g) => g.cat === t.cat &&
        (g.tiers ? g.tiers.includes(t.tier) : (g.grades || []).includes(t.grade)))
      length(hit, 1, `${t.id} 命中 ${hit.length} 个类目，应恰好一个`)
    }
    const island = TREASURE_LIST.filter((t) => t.cat === '仙岛')
    length(island, 6)
    for (const t of island) {
      ok(['dongtian'].includes(groupOf(t)), `${t.id} 仙岛未归入洞天`)
    }
    for (const id of GONGDE_IDS) eq(groupOf(treasureById(id)), 'gongde')
  }],

  ['素材库只收法宝 / 灵根 / 洞天：不设先天生灵类目，全部生灵 id 已下线', () => {
    const cats = new Set(TREASURE_LIST.map((t) => t.cat))
    eq(cats.size, 4, '只应有至宝 / 灵宝 / 灵根 / 仙岛四类')
    for (const c of ['至宝', '灵宝', '灵根', '仙岛']) ok(cats.has(c), `缺类目 ${c}`)
    ok(!cats.has('生灵'), '素材库不得再收先天生灵')
    ok(!MATERIAL_GROUPS.some((g) => g.cat === '生灵'), '不得再有生灵分组')
    for (const t of TREASURE_LIST) ok(!t.realm, `${t.id} 不应带境界位阶字段`)
    for (const id of RETIRED_BEING_IDS) ok(!treasureById(id), `已下线的生灵 ${id} 不应还在库中`)
    // 预设 / 合成契 / 归元体系均不得再引用生灵 id
    for (const sc of WAR_SCENARIOS) {
      for (const id of [...sc.a.treasures, ...sc.b.treasures]) {
        ok(!RETIRED_BEING_IDS.includes(id), `${sc.id} 仍引用生灵 ${id}`)
      }
    }
    for (const s of TREASURE_SETS) {
      for (const id of [...(s.requires || []), ...(s.anyOf || [])]) {
        ok(!RETIRED_BEING_IDS.includes(id), `合成契 ${s.id} 仍引用生灵 ${id}`)
      }
    }
    for (const sys of REUNION_SYSTEMS) {
      for (const id of [...sys.cores, ...sys.members]) {
        ok(!RETIRED_BEING_IDS.includes(id), `归元体系 ${sys.id} 仍引用生灵 ${id}`)
      }
    }
  }],

  ['阵法 24 座：五行与阵营齐备，「全」为五行俱全之阵', () => {
    length(ZHEN_LIST, 24)
    const valid = ['金', '木', '水', '火', '土', '全']
    for (const z of ZHEN_LIST) {
      ok(valid.includes(z.element), `${z.to} 五行缺失或非法：${z.element}`)
      ok(z.faction, `${z.to} 缺阵营`)
    }
    const all = ZHEN_LIST.filter((z) => z.element === '全').map((z) => z.to)
    for (const to of ['/zhen-liangyi', '/zhen-sixiang', '/zhen-wuxing', '/zhen-liudao', '/zhen-bagua']) {
      ok(all.includes(to), `${to} 应标五行俱全`)
    }
  }],

  ['品第校正：招妖幡中品 / 河图洛书与灭世大磨极品 / 弑神枪至宝 / 三清三宝极品 / 六件后天至宝正名 / 二十九批次补件', () => {
    eq(treasureById('zhaoyao').grade, '中品先天灵宝')
    eq(treasureById('hetu').grade, '极品先天灵宝')
    eq(treasureById('mieshi').grade, '极品先天灵宝')
    eq(treasureById('shishen').grade, '先天至宝')
    eq(treasureById('taiyifuchen').grade, '极品先天灵宝')
    eq(treasureById('qingping').grade, '极品先天灵宝')
    eq(treasureById('ruyi').grade, '极品先天灵宝')
    eq(treasureById('hundunlian').grade, '混沌至宝')
    for (const id of ['fantian', 'jinjiao', 'zhansxian', 'liuhunfan', 'jingang', 'dingtou']) {
      const t = treasureById(id)
      eq(t.grade, '后天至宝', `${id} 须正名为后天至宝`)
      eq(t.tier, '后天至宝', `${id} tier 须与品第同名`)
      eq(groupOf(t), 'houtian-zhibao', `${id} 须在「后天至宝」栏目可见`)
      ok(`${t.origin}${t.literature}`.includes('后天'), `${id} 须写明后天炼制出处`)
    }
    // 11/11（二十九）极品档「是否完满」五轮核查按四条硬指标补 6 件；
    // 三十批次（第六轮）复核后只有前两条证据稳固：后两条所依赖的 360 百科 / kknews
    // 「按圣人归属一股脑罗列极品」盘点文与百度百科「创世青莲」单一词条口径不严，
    // 带禁制数的主流分级表一致列上品，故四件正名退回上品先天灵宝。
    for (const id of ['jingshi', 'hongxiuqiu']) {
      const t = treasureById(id)
      eq(t.grade, '极品先天灵宝', `${id} 须为极品先天灵宝（四大莲台 / 先天十大，禁制数分级表互证）`)
      eq(groupOf(t), 'jipin', `${id} 须在极品栏目可见`)
    }
    // 三十批次品第正名：宝莲灯 / 灵柩宫灯 / 接引宝幢 / 加持神杵 → 上品先天灵宝。
    // 依据：《洪荒混元仙君》上品 36–39 禁制、顶点《封神长平传》「三大神灯」、
    // 《洪荒：入股不亏》「四灵灯皆是先天上品」「加持神杵只是先天上品」、
    // 《云中子在洪荒》38 / 37 禁制；优先于按圣人归属粗放罗列的盘点文。
    for (const id of ['baoliandeng', 'lingjiudeng', 'jieyinzhuang', 'jiazhenchu']) {
      const t = treasureById(id)
      eq(t.grade, '上品先天灵宝', `${id} 须正名为上品先天灵宝`)
      eq(t.tier, '上品', `${id} tier 须与品第同名`)
      eq(groupOf(t), 'shangpin', `${id} 须在上品栏目可见`)
      ok(t.power <= GRADE_POWER.上品 && t.power >= Math.floor(GRADE_POWER.上品 * 0.8),
        `${id} 须落在上品 158 带的 82%–100%`)
      ok(`${t.origin}${t.literature}`.includes('上品'), `${id} 须写明主流分级表出处`)
      const a = GRADE_AUDIT.find((x) => x.id === id)
      ok(a && a.grade === '上品先天灵宝' && a.sources.length >= 2, `${id} 正名须在台账留痕`)
    }
    eq(treasureById('baoliandeng').power, 156, '宝莲灯须为上品档内最高（四大灵灯之首，仍不越 158 极限）')
    ok(treasureById('baoliandeng').power > Math.max(...['lingjiudeng', 'jieyinzhuang', 'jiazhenchu']
      .map((id) => treasureById(id).power)), '宝莲灯须为四件正名法宝之首')
    // 四莲为莲子、四灯为花瓣，两件补入的莲 / 灯都不得改写钦定四莲归元阶梯
    for (const id of ['jingshi', 'baoliandeng', 'lingjiudeng']) {
      ok(!LOTUS_IDS.includes(id), `${id} 不得改写钦定四莲归元阶梯`)
      ok(!KAITIAN_SOURCE_IDS.includes(id), `${id} 不得混入开天一源集合`)
    }
    // 金刚琢移出后「上品后天」档不可为空，且须由遁龙桩独占理论极限 125
    eq(treasureById('dunlong').grade, '上品后天灵宝')
    eq(groupOf(treasureById('dunlong')), 'houtian-shang')
    eq(treasureById('dunlong').power, GRADE_POWER.上品后天, '遁龙桩须为上品后天档的理论极限锚点')
    // 上 / 中 / 下品各补 3 件有名法宝，逐件钉死档位，避免日后批量误标
    const added = {
      上品先天灵宝: ['linglongta', 'qiankunchi', 'qingjingping'],
      中品先天灵宝: ['hunyuanchui', 'sixiangta', 'kaitianzhu'],
      下品先天灵宝: ['wuguangshi', 'fengdai', 'taiyangzhen'],
    }
    for (const [grade, ids] of Object.entries(added)) {
      for (const id of ids) eq(treasureById(id).grade, grade, `${id} 品第须与主流分级表一致`)
    }
  }],

  ['全库品第核查：113 件逐档分布与争议裁定台账逐条自洽', () => {
    // 11/11 用户追问「有没有对这些法宝全部合理化等级」：把逐档分布写死后，
    // 任何一件改 grade 都会同时打破本断言，强制重新逐件核查而非批量误标。
    // 11/11（二十九）五轮网络核查补 17 件有名法宝、金刚琢正名后天至宝，分布同步重钉；
    // 三十批次第六轮复核把宝莲灯 / 灵柩宫灯 / 接引宝幢 / 加持神杵由极品降上品，
    // 极品 37→33、上品 13→17，总件数仍 113。
    const dist = {}
    for (const t of TREASURE_LIST) dist[t.grade] = (dist[t.grade] || 0) + 1
    const norm = (o) => JSON.stringify(Object.entries(o).sort((x, y) => (x[0] < y[0] ? -1 : x[0] > y[0] ? 1 : 0)))
    eq(norm(dist), norm({
      混沌至宝: 3, 先天至宝: 4, 后天功德至宝: 4, 极品先天灵宝: 33, 后天至宝: 6,
      上品先天灵宝: 17, 中品先天灵宝: 14, 下品先天灵宝: 11,
      上品后天灵宝: 1, 中品后天灵宝: 3, 下品后天灵宝: 2,
      极品灵根: 1, 先天灵根: 8, 先天洞天: 6,
    }), '113 件逐档品第分布须守恒（改任一 grade 都须重跑全库核查）')
    eq(TREASURE_LIST.length, 113, '素材件数须与分布合计一致')
    length(GRADE_AUDIT, 31, '争议 / 误标裁定台账条数')
    eq(new Set(GRADE_AUDIT.map((a) => a.id)).size, GRADE_AUDIT.length, '台账 id 不得重复')
    for (const a of GRADE_AUDIT) {
      const t = treasureById(a.id)
      ok(t, `台账 ${a.id} 引用了不存在的素材`)
      eq(t.grade, a.grade, `台账 ${a.id} 的裁定与素材品第不一致`)
      ok(a.mainstream.length > 0, `台账 ${a.id} 缺主流品第记载`)
      ok(a.alternatives.length > 0, `台账 ${a.id} 缺异说（多源冲突须留痕）`)
      ok(a.reason.length >= 20, `台账 ${a.id} 裁定理由过短`)
      ok(a.sources.length > 0, `台账 ${a.id} 缺可核查出处`)
    }
    for (const id of ['fantian', 'jinjiao', 'zhansxian', 'liuhunfan', 'jingang', 'dingtou']) {
      ok(GRADE_AUDIT.some((a) => a.id === id && a.grade === '后天至宝'),
        `${id} 正名须在台账留痕`)
    }
    // 二十九批次 17 件新增法宝逐件登记：不留台账者即视为「未核查」
    const addedIds = ['jingshi', 'hongxiuqiu', 'jieyinzhuang', 'jiazhenchu',
      'baoliandeng', 'lingjiudeng',
      'dingtou', 'linglongta', 'qiankunchi', 'qingjingping', 'hunyuanchui',
      'sixiangta', 'kaitianzhu', 'wuguangshi', 'fengdai', 'taiyangzhen', 'dunlong']
    for (const id of addedIds) {
      const a = GRADE_AUDIT.find((x) => x.id === id)
      ok(a, `${id} 新增件须在品第台账逐条留痕`)
      ok(a && a.sources.length >= 2, `${id} 须给出至少两处可核查出处`)
    }
  }],

  ['功德校正：量天尺 / 玄黄塔为开天后后天功德至宝，战力不与极品灵宝同序', () => {
    eq(GONGDE_IDS.join(','), 'taixuan,liangtianchi')
    for (const id of GONGDE_IDS) {
      const t = treasureById(id)
      eq(t.grade, '后天功德至宝')
      eq(t.tier, 'gongde')
      ok(`${t.desc}${t.origin}`.includes('开天'), `${id} 未写明开天后功德凝成`)
    }
    // 11/07 新标尺：299 是功德双器的「理论极限」，档内按属性六维拉开高低差
    const topJipin = Math.max(...TREASURE_LIST.filter((t) => t.tier === '极品').map((t) => t.power))
    ok(treasureById('taixuan').power >= topJipin, '功德双器之冠（玄黄塔）不该弱于极品先天灵宝')
    ok(GRADE_POWER.gongdeHigh >= GRADE_POWER.极品, '功德双器理论极限不低于极品档')
    ok(treasureById('taixuan').power > treasureById('liangtianchi').power, '玄黄塔守御第一，当胜量天尺')
    ok(treasureById('taixuan').power > treasureById('hetu').power, '玄黄塔不该弱于河图洛书')
    ok(treasureById('wuxingqi_central').power > treasureById('wuxingqi_east').power, '中央戊己杏黄旗为五旗之首')
  }],

  ['三清证道三宝：造化青莲一分为三，弑神枪为青莲花径', () => {
    length(SANQING_ZHENGDAO_IDS, 3)
    eq(SANQING_ZHENGDAO_IDS.join(','), 'taiyifuchen,ruyi,qingping')
    for (const id of SANQING_ZHENGDAO_IDS) {
      const text = `${treasureById(id).desc}${treasureById(id).origin}`
      ok(text.includes('造化青莲') || text.includes('青莲'), `${id} 未写明青莲所化`)
    }
    ok(treasureById('qinglian').origin.includes('一分为三'), '造化青莲未写明一分为三')
    ok(treasureById('shishen').desc.includes('花径'), '弑神枪未写明青莲花径')
    ok(treasureById('shishen').origin.includes('花径'), '弑神枪起源未写明花径')
  }],

  ['开天一源：29 件源宝含三宝 / 青莲 / 四莲 / 五旗 / 功德双器 / 三清三宝 / 灵根', () => {
    length(KAITIAN_IDS, 3)
    length(HUNDUN_IDS, 3)
    length(LOTUS_IDS, 4)
    length(BANNER_IDS, 5)
    length(QINGLIAN_SOURCE_IDS, 14)
    length(KAITIAN_SOURCE_IDS, 29)
    for (const id of [
      ...KAITIAN_IDS, ...HUNDUN_IDS, ...LOTUS_IDS, ...BANNER_IDS, ...GONGDE_IDS,
      'shishen', ...SANQING_ZHENGDAO_IDS, 'hulu', 'jianmu',
    ]) ok(has(KAITIAN_SOURCE_IDS, id), `开天一源漏收 ${id}`)
    // 非源宝不得豁免：七宝妙树 / 元屠阿鼻 / 封神诸宝仍照常判阵营互斥
    for (const id of ['qibaoshu', 'yuantu', 'liuhunfan']) {
      ok(!has(KAITIAN_SOURCE_IDS, id), `${id} 不应列入开天一源`)
    }
  }],

  ['归元体系三条：盘古 / 青莲 / 开天一源，开天一源二件即本源相引', () => {
    length(REUNION_SYSTEMS, 3)
    eq(REUNION_SYSTEMS.map((s) => s.id).join(','), 'pangu,qinglian,kaitian-source')
    const src = REUNION_SYSTEMS.find((s) => s.id === 'kaitian-source')
    eq(src.tiers[0].count, 2)
    eq(src.cores.length, KAITIAN_SOURCE_IDS.length)
    const qing = REUNION_SYSTEMS.find((s) => s.id === 'qinglian')
    eq(qing.cores.length, 4)
    eq(qing.members.length, QINGLIAN_SOURCE_IDS.length)
  }],

  ['青莲归元阶梯：四莲只是四花归位，四莲＋五旗方成青莲，再加道标成完全体', () => {
    const only = setIds(LOTUS_IDS)
    ok(has(only, 'qinglian-reunion'), '四莲应命中四花归位')
    ok(!has(only, 'qinglian-full') && !has(only, 'qinglian-origin'), '仅四莲不得成混沌青莲')
    const flowerLeaf = setIds([...LOTUS_IDS, ...BANNER_IDS])
    ok(has(flowerLeaf, 'qinglian-full'), '四莲＋五旗应命中花叶重凝')
    ok(!has(flowerLeaf, 'qinglian-origin'), '无本源道标不得成完全体')
    const full = setIds([...LOTUS_IDS, ...BANNER_IDS, 'hundunlian'])
    ok(has(full, 'qinglian-origin'), '花叶＋道标应命中开天完全体')
    ok(!has(full, 'qinglian-full') && !has(full, 'qinglian-reunion'), '高层契应取代低层契，不重复计入')
    const stem = setIds([...LOTUS_IDS, 'shishen'])
    ok(has(stem, 'qinglian-stem'), '弑神枪归茎应命中花径归位')
  }],

  ['新增合成契：三清证道再凝 / 混沌归一 / 花径归位 / 开天定衡量', () => {
    ok(has(setIds(SANQING_ZHENGDAO_IDS), 'sanqing-zhengdao'), '三清三宝未触发再凝契')
    ok(has(setIds(HUNDUN_IDS), 'hundun-guiyi'), '混沌三宝未触发归一契')
    ok(has(setIds(GONGDE_IDS), 'gongde-dingheng'), '玄黄塔＋功德量天尺未触发开天定衡量')
    eq(TREASURE_SETS.length, 54)
    for (const s of TREASURE_SETS) {
      ok(s.basis && s.literature && s.recipe, `合成契 ${s.id} 缺依据 / 文献 / 配方`)
      for (const id of [...(s.requires || []), ...(s.anyOf || [])]) {
        ok(treasureById(id), `合成契 ${s.id} 引用了不存在的素材 ${id}`)
      }
      for (const to of (s.zhens || [])) ok(resolveZhen(to), `合成契 ${s.id} 引用了不存在的阵法 ${to}`)
    }
  }],

  ['适配逻辑：五行俱全之宝压单五行阵不判不合，反本归元仍为共鸣', () => {
    const zhu = treasureById('liudaolunhui')
    eq(zhu.name, '六道轮回盘')
    eq(zhu.element, '全', '六道轮回盘应标五行俱全')
    for (const z of ZHEN_LIST.filter((x) => ['金', '木', '水', '火', '土'].includes(x.element))) {
      ok(treasureFit(z, zhu).level !== 'misfit', `${z.to} 不应把五行俱全之宝判为相性不合`)
    }
    eq(treasureFit(resolveZhen('/zhen-dutian'), treasureById('hundunzhong')).level, 'resonant')
    eq(treasureFit(resolveZhen('/zhen-xingdou'), treasureById('taixuan')).level, 'misfit')
  }],

  ['空间实体：多宝净修正整笔计入，合阵不摊薄且不弱于单阵', () => {
    const one = buildSpaceEntity({ zhens: ['/zhen-xuanhuang'], treasures: GONGDE_IDS })
    const two = buildSpaceEntity({ zhens: ['/zhen-xuanhuang', '/zhen-yiyuan'], treasures: GONGDE_IDS })
    ok(one && two, '空间实体解析失败')
    eq(one.synergy.net, two.synergy.net, '同一组素材的净修正不应随阵数变化')
    eq(one.entity._synergyNet, one.synergy.net)
    eq(two.entity._synergyNet, two.synergy.net, '合阵不得只享受 1/n 的合成契加成')
    ok(two.fused && power(two.entity) > power(one.entity), '合阵战力不得弱于最强单体')
    ok(typeof one.entity._anchorBonus === 'number', '压阵增益应单独可查，便于口径拆分')
  }],

  ['开天一源豁免：混沌青莲 × 混沌钟 × 功德金莲 × 弑神枪不作互斥', () => {
    const s = treasureSynergy(objs(['hundunlian', 'hundunzhong', 'gongdelian', 'shishen']))
    eq(s.conflicts.length, 0, `本出一源却判了互斥：${s.conflicts.map((c) => c.label).join('、')}`)
    ok(s.cohere.some((c) => c.label.includes('本源归一')), '未判本源归一共融')
    ok(s.reunions.some((r) => r.id === 'kaitian-source'), '未激活开天一源体系')
    eq(s.grade, '本源归元')
  }],

  ['豁免边界：非源宝的佛魔正邪 / 功德杀伐仍照常互斥', () => {
    const s = treasureSynergy(objs(['qibaoshu', 'yuantu', 'liuhunfan']))
    ok(s.conflicts.length >= 2, `非源宝应有互斥，实际 ${s.conflicts.length}`)
    eq(s.grade, '死敌相冲')
  }],

  ['选择互斥：十二品青莲与任一分化的三清证道三宝互斥，但三碎片可共存（上行整器 ↔ 下行分化灵宝，反之亦然）', () => {
    length(EXCLUSIVE_GROUPS, 3)
    for (const g of EXCLUSIVE_GROUPS) {
      eq(g.length, 2, '每组应为「青莲 + 一件碎片」配对')
      ok(g.includes('qinglian'), '每组都应含十二品造化青莲')
    }
    // 复刻页面的 exclusiveBlock 语义：同组内有任一项已占，则其余项被禁用
    const blockedBy = (id, occupied) => {
      const grp = EXCLUSIVE_GROUPS.find((g) => g.includes(id))
      if (!grp) return null
      if (occupied.has(id)) return null
      const other = grp.find((m) => m !== id && occupied.has(m))
      return other ? treasureById(other)?.name : null
    }
    const nameOf = (id) => treasureById(id)?.name
    // 选了青莲 → 三碎片皆被禁（整器 ↔ 任一碎片互斥）
    const occupied = new Set(['qinglian'])
    for (const other of ['taiyifuchen', 'ruyi', 'qingping']) {
      eq(blockedBy(other, occupied), nameOf('qinglian'), `${other} 选了青莲后不应被放行`)
    }
    // 选了拂尘 → 青莲被禁，但青萍剑 / 三宝玉如意仍可共存（三碎片之间不互斥）
    const occF = new Set(['taiyifuchen'])
    eq(blockedBy('qinglian', occF), nameOf('taiyifuchen'), '选了拂尘后青莲不应被放行')
    eq(blockedBy('qingping', occF), null, '选了拂尘后青萍剑不应被互斥')
    eq(blockedBy('ruyi', occF), null, '选了拂尘后三宝玉如意不应被互斥')
    // 三碎片齐聚（触发三清证道契）时，青莲仍被禁、碎片之间互不禁
    const occThree = new Set(['taiyifuchen', 'ruyi', 'qingping'])
    for (const f of ['taiyifuchen', 'ruyi', 'qingping']) eq(blockedBy(f, occThree), null, `${f} 不应与另一碎片互斥`)
    eq(blockedBy('qinglian', occThree), nameOf('taiyifuchen'), '三碎片齐聚时青莲仍被禁')
    // 不同组 / 空占用不互斥
    eq(blockedBy('hundunlian', new Set(['qinglian'])), null, '混沌青莲与十二品青莲不在互斥组')
  }],

  ['后天功德至宝与天地人三书：轩辕剑/九州鼎为后天功德、三书契齐、五气朝元', () => {
    // 轩辕剑 / 九州鼎 后天功德至宝（人族功德，不入先天）
    for (const id of ['xuanyuanjian', 'jiuzhouding']) {
      const t = treasureById(id)
      eq(t.cat, '至宝', `${id} 应为至宝`)
      eq(t.grade, '后天功德至宝', `${id} 应为后天功德至宝`)
      eq(t.tier, 'gongde', `${id} 应为 gongde 配色档`)
      eq(t.faction, '人族', `${id} 应为人族阵营`)
      eq(groupOf(t), 'gongde', `${id} 须归入后天功德至宝类目`)
      ok(t.power < treasureById('taixuan').power, `${id} 战力应低于玄黄玲珑塔`)
      ok(t.power < treasureById('liangtianchi').power, `${id} 战力应低于功德量天尺`)
    }
    // 天地人三书
    for (const id of ['fengshenbang', 'dishu', 'youmingbaoshu']) ok(treasureById(id), `${id} 缺三书之一`)
    ok(has(setIds(['fengshenbang', 'dishu', 'youmingbaoshu']), 'sanshu'), '天地人三书未触发三书契')
    // 五行灵珠拆五颗 + 五气朝元
    ok(has(setIds(JINLINGZHU_IDS), 'wuxing-guiyuan'), '五颗五行灵珠未触发五气朝元契')
  }],

  ['档差不变量：阵法层级符合洪荒战力哲学（都天＞星斗＞诛仙＞…＞奠基阵）', () => {
    const tp = ZHEN_TIER_POWER
    for (const z of ZHEN_LIST) ok(typeof tp[z.to] === 'number', `${z.to} 缺档差战力`)
    // 核心哲学层级（回应「十二都天天道以下无敌、周天星斗仅次、余阵至多比肩圣人」）
    ok(tp['/zhen-dutian'] > tp['/zhen-xingdou'], '十二都天应压过周天星斗（天道以下无敌）')
    ok(tp['/zhen-xingdou'] > tp['/zhen-zhuxian'], '周天星斗为阵法之巅，仅次都天')
    ok(tp['/zhen-zhuxian'] > tp['/zhen-wanxian'], '诛仙剑阵为诛仙系之首')
    ok(tp['/zhen-liuhun'] > tp['/zhen-bagua'], '六魂幡阵应高于八卦阵')
    ok(tp['/zhen-liudao'] > tp['/zhen-bagua'], '六道轮回应高于八卦阵')
    ok(tp['/zhen-bagua'] > tp['/zhen-sixiang'], '八卦阵应高于四象阵')
    ok(tp['/zhen-sixiang'] > tp['/zhen-yiyuan'], '四象阵应高于一元阵')
    // 奠基三阵同级且为最低档
    eq(tp['/zhen-yiyuan'], 45)
    eq(tp['/zhen-liangyi'], 45)
    eq(tp['/zhen-sancai'], 45)
    eq(Math.min(...ZHEN_LIST.map((z) => tp[z.to])), 45, '一元 / 两仪 / 三才应为最低档（45）')
  }],

  ['境界位阶真源：钦定秩序单调递增，压制按档数平方放大', () => {
    const r = realmRank
    ok(r('tiandao') > r('zhantiandao'), '天道最高')
    ok(r('zhantiandao') > r('dutian'), '十二都天＋完整盘古斧压过单摆都天阵基')
    ok(r('dutian') > r('xingdou'), '十二都天压过周天星斗')
    ok(r('xingdou') > r('shengren'), '周天星斗高于其余阵法（其余至多比肩圣人）')
    ok(r('shengren') > r('weisheng') && r('weisheng') > r('zhunsheng')
      && r('zhunsheng') > r('daluo') && r('daluo') > r('taiyi') && r('taiyi') > r('jinxian')
      && r('jinxian') > r('fan'), '混元圣人／伪圣／准圣／大罗／太乙／金仙／凡阵依次递减')
    eq(new Set(REALM_TIERS.map((x) => x.key)).size, REALM_TIERS.length, '位阶 key 不得重复')
    ok(!REALM_TIERS.some((x) => x.key === 'daozu'), '道祖档已随先天生灵类目一并移除')
    // 11/07 新标尺：战力放大约 10 倍，压制基数同步由 24 → 240
    eq(REALM_EDGE, 240)
    eq(realmEdge(0), 0)
    eq(realmEdge(10), 240, '差 1 档压制 +240')
    eq(realmEdge(20), 960, '差 2 档压制 +960')
    eq(realmEdge(-20), 960, '压制取绝对值')
    length(REALM_ASCENTS, 2)
    for (const a of REALM_ASCENTS) {
      eq(a.realm, 'zhantiandao')
      ok(TREASURE_SETS.some((s) => s.id === a.set), a.id + ' 引用了不存在的合成契')
      ok(resolveZhen(a.zhen), a.id + ' 引用了不存在的阵法')
    }
  }],

  ['品第校正：极品灵根恒高于先天灵根，五行灵珠拆五颗归上品、五气朝元重凝为极品', () => {
    const roots = TREASURE_LIST.filter((t) => t.cat === '灵根')
    for (const t of roots) {
      const b = ROOT_GRADE_BAND[t.grade]
      ok(b, t.id + ' 品第不在灵根品第表')
      ok(t.power >= b[0] && t.power <= b[1], t.id + ' 战力越出品第区间')
    }
    ok(ROOT_GRADE_BAND['极品灵根'][0] > ROOT_GRADE_BAND['先天灵根'][1], '极品灵根下界须高于先天灵根上界')
    const maxCommon = Math.max(...roots.filter((t) => t.grade === '先天灵根').map((t) => t.power))
    for (const t of roots.filter((x) => x.grade === '极品灵根')) {
      ok(t.power > maxCommon, t.id + ' 极品灵根不可低于任何先天灵根')
    }
    // 五行灵珠已拆为五颗单一五行之上品先天灵宝；单珠带不到极品，
    // 五珠齐聚由「五行归元·五气朝元」合成契重凝为极品五行灵珠（wuxing-guiyuan.grade 即标极品）
    const pearls = JINLINGZHU_IDS.map(treasureById)
    eq(pearls.length, 5, '五行灵珠须拆为五颗')
    for (const t of pearls) {
      eq(t.grade, '上品先天灵宝', `${t.id} 单珠应为上品先天灵宝`)
      eq(groupOf(t), 'shangpin', `${t.id} 须在上品先天灵宝栏目可见`)
      ok(['金', '木', '水', '火', '土'].includes(t.element), `${t.id} 五行须为单一五行`)
      ok(t.desc.includes('先天五行珠') || t.desc.includes('五行灵珠'), `${t.id} 应保留旧称以便检索`)
    }
    eq(new Set(pearls.map((t) => t.element)).size, 5, '五颗须分属五行')
    ok(setIds([...JINLINGZHU_IDS, 'dinghai']).length > 0, '五颗五行灵珠须与定海神珠共成合成契')
    // 五珠合一 → 极品五行灵珠（合成契承担极品品第）
    const guiYuan = TREASURE_SETS.find((s) => s.id === 'wuxing-guiyuan')
    ok(guiYuan, '须存在「五行归元·五气朝元」合成契')
    ok(guiYuan.grade.includes('极品'), '五气朝元重凝的五行灵珠须为极品')
    // 五行灵珠亦可契先天五行阵（五灵朝元），与五方旗同理而微异：略低于五方镇世、且取代单五气朝元
    const pearlsArr = TREASURE_SETS.find((s) => s.id === 'wuxing-pearls-array')
    ok(pearlsArr, '须存在「先天五行大阵·五灵朝元」合成契（五行灵珠＋先天五行阵）')
    ok(pearlsArr.requires.length === 5 && pearlsArr.requires.every((r) => JINLINGZHU_IDS.includes(r)), '五灵朝元须以五颗五行灵珠为必备')
    ok((pearlsArr.zhens || []).includes('/zhen-wuxing'), '五灵朝元须配先天五行阵')
    ok(pearlsArr.supersedes.includes('wuxing-guiyuan'), '五灵朝元须取代单五气朝元（避免重复计入）')
    ok(pearlsArr.power < TREASURE_SETS.find((s) => s.id === 'wuxing-array').power,
      '五灵朝元威能须略低于五方镇世（微弱不一样）')
    // 五珠 ＋ 先天五行阵：激活五灵朝元、且不重复计入五气朝元
    const wuxingZhen = resolveZhen('/zhen-wuxing')
    const activeArr = activeTreasureSets(pearls, [wuxingZhen])
    ok(has(activeArr.map((s) => s.id), 'wuxing-pearls-array'), '五珠＋先天五行阵须激活五灵朝元')
    ok(!has(activeArr.map((s) => s.id), 'wuxing-guiyuan'), '五灵朝元须取代五气朝元、不重复计入')
  }],

  ['位阶压制：都天胜星斗、战天道不可越级、余阵加混沌宝至多比肩圣人', () => {
    const duel = (a, b) => {
      const A = buildSpaceEntity(a)
      const B = buildSpaceEntity(b)
      ok(A && B, '空间实体解析失败')
      return { A, B, c: confront(A.entity, B.entity) }
    }
    const xingdou = { zhens: ['/zhen-xingdou'], treasures: ['hundunzhong'] }
    const dutian = { zhens: ['/zhen-dutian'], treasures: ['dutianqi'] }
    const pangu = { zhens: ['/zhen-dutian'], treasures: ['hundunzhong', 'taijitu', 'pangufan', 'dutianqi'] }
    const qinglian = { zhens: ['/zhen-xingdou'], treasures: ['hundunlian', ...LOTUS_IDS, ...BANNER_IDS] }
    const d1 = duel(xingdou, dutian)
    eq(d1.c.winner, 'B', '周天星斗不可压过十二都天')
    ok(d1.c.scoreB > d1.c.scoreA, '都天推演加权应高于星斗')
    eq(duel(pangu, xingdou).c.winner, 'A', '十二都天＋完整盘古斧为战天道层，不可被低阶翻盘')
    const d2 = duel(qinglian, pangu)
    eq(d2.c.realmA.rank, realmRank('zhantiandao'), '星斗＋青莲完全体应升战天道层')
    eq(d2.c.realmB.rank, realmRank('zhantiandao'), '都天＋盘古斧实体应升战天道层')
    eq(d2.c.realmEdge, 0, '同为战天道层不判压制，靠战力分高下')
    const soloZhen = resolveZhen('/zhen-xuanhuang')
    const soloTr = objs(['hundunlian', ...LOTUS_IDS, ...BANNER_IDS])
    const solo = spaceRealm([soloZhen], activeTreasureSets(soloTr, [soloZhen]))
    eq(solo.rank, 0, '批次二十六解绑：阵法不标 rank，其余阵法加混沌至宝默认凡阵位阶 0')
    length(solo.ascents, 0, '无周天星斗承载不得升战天道层')
  }],

  ['洪荒事件 / 预设战役 45 局：素材有效、不重复占用、战果符合钦定秩序', () => {
    length(WAR_SCENARIOS, 45)
    const ids = new Set()
    for (const sc of WAR_SCENARIOS) {
      ok(!ids.has(sc.id), `预设 id 重复：${sc.id}`)
      ids.add(sc.id)
      const all = [...sc.a.treasures, ...sc.b.treasures]
      const uniq = new Set(all)
      eq(uniq.size, all.length, `${sc.id} 甲乙重复占用素材`)
      for (const id of all) ok(treasureById(id), `${sc.id} 引用不存在的素材 ${id}`)
      for (const to of [...sc.a.zhens, ...sc.b.zhens]) ok(resolveZhen(to), `${sc.id} 引用不存在的阵法 ${to}`)
    }
    // 战果校准（用户钦定：巫妖三局巫族胜、盘古斧实体胜、龙汉魔劫玄门胜）
    const expected = {
      'witches-demons': 'B', 'heqi': 'B', 'longhan': 'B',
      'kaitian': 'A', 'longhan-majie': 'B',
    }
    for (const [id, side] of Object.entries(expected)) {
      const sc = WAR_SCENARIOS.find((x) => x.id === id)
      const A = buildSpaceEntity(sc.a)
      const B = buildSpaceEntity(sc.b)
      eq(confront(A.entity, B.entity).winner, side, `${id} 战果不符洪荒秩序`)
    }
  }],

  ['战力体系不变量①：80% 封顶（新标尺 799）、文明层级、归元阶梯完整计算后合理化', () => {
    // 11/07 新标尺：混沌至宝本体 999；80% 封顶铁律保留，上限由 76 重算为 799
    const BODY = GRADE_POWER.混沌
    const CAP = REUNION_CAP
    eq(BODY, 999, '混沌至宝本体须为 999')
    eq(CAP, 799, '80% 封顶按新本体 999 重算须为 799')
    const chaos = TREASURE_LIST.filter((t) => t.tier === '混沌')
    length(chaos, 3, '混沌至宝须为三件（盘古斧不在该品第内）')
    for (const t of chaos) eq(t.power, BODY, `${t.id} 混沌至宝本体战力须为 999`)
    // 品第「理论极限」逐档核对：最强者恰为钦定值，其余按属性六维拉开到 82%–100%
    for (const [tier, value] of [['至宝', 399], ['极品', 299], ['上品', 158], ['中品', 99], ['下品', 45], ['上品后天', 125], ['中品后天', 78], ['下品后天', 35]]) {
      const list = TREASURE_LIST.filter((t) => t.tier === tier)
      ok(list.length > 0, `${tier} 档不可为空`)
      const vals = list.map((t) => t.power)
      eq(Math.max(...vals), value, `${tier} 理论极限须为钦定值 ${value}`)
      const floor = Math.floor(value * 0.8)
      for (const t of list) {
        ok(t.power <= value && t.power >= floor,
          `${t.id} ${tier} 须落在理论极限的 82%–100%（${floor}–${value}）`)
      }
      if (list.length > 1) {
        ok(new Set(vals).size > 1, `${tier} 同档须有属性差异，不可齐平（用户钦定：同类法宝亦有战力差异）`)
      } else {
        ok(true, `${tier} 仅单件（上品后天仅余遁龙桩），无齐平之虞`)
      }
    }
    // 后天灵宝（除功德至宝）须严格低于「同等级」先天灵宝（用户钦定 per-grade ×80%）：
    // 各后天档峰值须 < 同档先天下限（上品后天<130 / 中品后天<81 / 下品后天<37）
    const xianTierOf = { 上品后天: '上品', 中品后天: '中品', 下品后天: '下品' }
    for (const [ht, xt] of Object.entries(xianTierOf)) {
      const peak = Math.max(...TREASURE_LIST.filter((t) => t.tier === ht).map((t) => t.power))
      const floor = Math.floor(GRADE_POWER[xt] * 0.8)
      ok(peak < floor,
        `后天 ${ht} 峰值 ${peak} 须低于同档先天 ${xt} 下限 ${floor}（用户钦定：后天 ≈ 先天同级 80%）`)
    }
    for (const s of TREASURE_SETS) {
      if (s.id === 'pangu-axe') continue
      ok(s.power <= CAP, `${s.id} 合算战力 ${s.power} 超出 80% 上限 ${CAP}（返本归元不得追平本体）`)
    }
    // 盘古斧：开天之器，非混沌灵宝品第，是唯一不受 80% 封顶比较的独立顶峰
    const axe = TREASURE_SETS.find((s) => s.id === 'pangu-axe')
    ok(axe, '须存在盘古斧实体契')
    eq(axe.power, PANGU_AXE_POWER, '盘古斧恒为 1288')
    ok(axe.power > BODY, '盘古斧非混沌灵宝，作为混沌纪顶峰高于本体 999')
    ok(!treasureById('pangu-axe'), '盘古斧不得入库为素材（只由契生成）')

    // 文明层级：混沌至宝 ＞ 先天至宝 ＞ 后天功德至宝，各档战力区间不得交叠
    const band = (pred) => {
      const v = TREASURE_LIST.filter(pred).map((t) => t.power)
      ok(v.length > 0, '品第区间不可为空')
      return [Math.min(...v), Math.max(...v)]
    }
    const [, cMax] = band((t) => t.tier === '混沌')
    const [zMin, zMax] = band((t) => t.tier === '至宝')
    const [, gMax] = band((t) => t.tier === 'gongde')
    ok(gMax < zMin, `后天功德至宝上界 ${gMax} 须低于先天至宝下界 ${zMin}`)
    ok(zMax < cMax, `先天至宝上界 ${zMax} 须低于混沌至宝本体 ${cMax}`)

    // 后天功德内部分野：理论极限 299 / 158，档内按属性拉开，双器远高于人族功德
    ok(treasureById('taixuan').power > treasureById('liangtianchi').power, '玄黄塔守御第一，当胜量天尺')
    eq(Math.max(...['taixuan', 'liangtianchi'].map((id) => treasureById(id).power)), GRADE_POWER.gongdeHigh,
      '功德双器理论极限须为 299')
    for (const id of ['xuanyuanjian', 'jiuzhouding']) {
      const pw = treasureById(id).power
      ok(pw <= GRADE_POWER.gongdeLow && pw >= Math.floor(GRADE_POWER.gongdeLow * 0.8),
        `${id} 人族功德须落在理论极限 158 的 82%–100%`)
      ok(pw < GRADE_POWER.极品, `${id} 人族功德不可越出极品档 299`)
      ok(treasureById('liangtianchi').power - pw >= 8, `${id} 与功德双器须拉开明显差距（远高于）`)
    }
    eq(Math.max(...['xuanyuanjian', 'jiuzhouding'].map((id) => treasureById(id).power)), GRADE_POWER.gongdeLow,
      '人族功德理论极限须为 158')

    // 归元阶梯：少一件差一档，最终完全体仍严格小于原混沌青莲
    const powerOf = (id) => {
      const s = TREASURE_SETS.find((x) => x.id === id)
      ok(s, `缺合成契 ${id}`)
      return s ? s.power : -1
    }
    const ladder = (ids, label) => {
      for (let i = 1; i < ids.length; i++) {
        ok(powerOf(ids[i - 1]) < powerOf(ids[i]),
          `${label} 阶梯倒挂：${ids[i - 1]}(${powerOf(ids[i - 1])}) ≥ ${ids[i]}(${powerOf(ids[i])})`)
      }
    }
    ladder(['pangu-axe-void', 'pangu-axe-half', 'pangu-axe'], '盘古斧三档')
    ladder(['qinglian-void', 'qinglian-half', 'qinglian-reunion', 'qinglian-stem', 'qinglian-full', 'qinglian-origin'], '青莲归元阶梯')
    ok(powerOf('qinglian-origin') < BODY, '青莲完全体合算战力仍须小于原混沌青莲本体')
    ok(powerOf('qinglian-origin') <= CAP, '青莲完全体须守 80% 封顶')

    // 五行家族：五旗／五珠＋阵成，归位 < 阵成，五灵朝元略逊五方镇世
    ok(powerOf('wuxing-banners') < powerOf('wuxing-array'), '五方归位须弱于五方镇世（阵成）')
    ok(powerOf('wuxing-pearls-array') < powerOf('wuxing-array'), '五灵朝元须略逊五方镇世')
    ok(powerOf('wuxing-array') <= CAP, '五方镇世须在 80% 封顶之内')
  }],

  ['后天至宝：与极品先天灵宝共用 299 带，威力同级、来源不同，不受后天三档 ×80% 约束', () => {
    const ht = TREASURE_LIST.filter((t) => t.tier === '后天至宝')
    length(ht, 6, '后天至宝须恰为番天印 / 金蛟剪 / 斩仙飞刀 / 六魂幡 / 金刚琢 / 钉头七箭书六件')
    for (const id of ['jingang', 'dingtou']) {
      ok(ht.some((t) => t.id === id), `${id} 五轮核查后须归入后天至宝`)
    }
    // 金刚琢曾以「照搬后天至宝会与后天三档 ×80% 冲突」为由压在 125；该档补齐后
    // 原理由已消失，须确认它真正离开后天三档，而不是只改了名字
    ok(treasureById('jingang').power > GRADE_POWER.上品后天,
      '金刚琢正名后战力须高于上品后天理论极限，不得仍被 ×80% 压制')
    eq(GRADE_POWER.后天至宝, GRADE_POWER.极品, '后天至宝与极品先天灵宝须共用理论极限 299')
    eq(GRADE_POWER.后天至宝, GRADE_POWER.gongdeHigh, '须与既有「后天功德至宝 299 = 极品」同级先例一致')
    for (const t of ht) {
      eq(t.grade, '后天至宝', `${t.id} 品第须与 tier 同名`)
      eq(civilizationOf(t), 'lingbao', `${t.id} 文明层仍属灵宝分化（零覆盖漂移）`)
      ok(t.power <= GRADE_POWER.后天至宝 && t.power >= Math.floor(GRADE_POWER.后天至宝 * 0.8),
        `${t.id} 须落在 299 的 82%–100%（239–299）`)
      ok(t.power >= Math.floor(GRADE_POWER.上品 * 0.8), `${t.id} 不可掉进上品带`)
    }
    // 「档内最强恰为理论极限」对联合 299 带成立即可，不要求两档各自摆一件 299 锚点
    const joint = TREASURE_LIST.filter((t) => ['极品', '后天至宝'].includes(t.tier)).map((t) => t.power)
    eq(Math.max(...joint), GRADE_POWER.极品, '联合极品带最强者须恰为理论极限 299')
    ok(new Set(ht.map((t) => t.power)).size > 1, '后天至宝同档须有属性差异，不可齐平')
    // 后天至宝不进入「后天三档 per-grade ×80%」的对标表；那三档的压制仍须成立
    for (const [htTier, xtTier] of Object.entries({ 上品后天: '上品', 中品后天: '中品', 下品后天: '下品' })) {
      const peak = Math.max(...TREASURE_LIST.filter((t) => t.tier === htTier).map((t) => t.power))
      ok(peak < Math.floor(GRADE_POWER[xtTier] * 0.8),
        `后天 ${htTier} 峰值仍须严格低于同档先天 ${xtTier} 下限`)
    }
    ok(Math.max(...ht.map((t) => t.power)) > Math.max(...TREASURE_LIST.filter((t) => t.tier === '上品').map((t) => t.power)),
      '后天至宝属至宝级威力，须高于上品先天灵宝（≠ 后天灵宝三档）')
  }],

  ['战力体系不变量②：id 规范、引用无悬空、阵营兜底不可丢', () => {
    const ID_RE = /^[a-z0-9_-]+$/
    const ids = [
      ...TREASURE_LIST.map((t) => t.id),
      ...TREASURE_SETS.map((s) => s.id),
      ...WAR_SCENARIOS.map((s) => s.id),
      ...REUNION_SYSTEMS.map((s) => s.id),
      ...SYNERGY_RULES.map((s) => s.id),
    ]
    for (const id of ids) ok(ID_RE.test(id), `id 含空格／大写／非法字符：${id}`)

    const setIds = new Set(TREASURE_SETS.map((s) => s.id))
    const trIds = new Set(TREASURE_LIST.map((t) => t.id))
    eq(setIds.size, TREASURE_SETS.length, '合成契 id 须唯一')
    eq(trIds.size, TREASURE_LIST.length, '素材 id 须唯一')
    for (const s of TREASURE_SETS) {
      for (const d of s.supersedes || []) ok(setIds.has(d), `${s.id} supersedes 悬空：${d}`)
      for (const r of [...(s.requires || []), ...(s.anyOf || [])]) ok(trIds.has(r), `${s.id} 成员悬空：${r}`)
    }

    // treasureFaction 曾在重建 treasureList.js 时被整段丢弃，导致模块加载失败；此处钉死导出与无 faction 素材的兜底路径
    eq(typeof treasureFaction, 'function', 'treasureFaction 导出不可丢失')
    const implicit = TREASURE_LIST.filter((t) => !t.faction)
    ok(implicit.length > 0, '须保留无显式 faction 的素材以检验按 id / school 兜底')
    for (const t of implicit) ok(treasureFaction(t), `${t.id} 阵营兜底失效`)
  }],

  ['品第排序不变量：文明层级即库内排列顺序，功德至宝恒在开天三宝之后', () => {
    // 类目组顺序：混沌至宝 → 先天至宝 → 后天功德至宝
    const keys = MATERIAL_GROUPS.map((g) => g.key)
    eq(keys[0], 'hundun', '混沌至宝须为类目之首')
    eq(keys[1], 'zhbao', '先天至宝须紧随混沌至宝')
    eq(keys[2], 'gongde', '后天功德至宝须列在先天至宝之后')
    ok(keys.indexOf('gongde') > keys.indexOf('zhbao'), '功德至宝不得再排到开天三宝之前')

    // 数组顺序：混沌 3 件 ＜ 先天至宝 4 件 ＜ 后天功德至宝 4 件
    const idx = (pred) => TREASURE_LIST.map((t, i) => (pred(t) ? i : -1)).filter((i) => i >= 0)
    const chaos = idx((t) => t.tier === '混沌')
    const zhibao = idx((t) => t.tier === '至宝')
    const gongde = idx((t) => t.tier === 'gongde')
    length(chaos, 3, '混沌至宝须 3 件')
    length(zhibao, 4, '先天至宝须 4 件')
    length(gongde, 4, '后天功德至宝须 4 件')
    ok(Math.max(...chaos) < Math.min(...zhibao), '混沌至宝须全部排在先天至宝之前')
    ok(Math.max(...zhibao) < Math.min(...gongde), '开天三宝须全部排在后天功德至宝之前')
    eq(Math.min(...gongde), Math.max(...zhibao) + 1, '功德至宝须紧接开天三宝之后，不可插入其它档')

    // 至宝三档内部按战力降序（灵根 / 仙岛为地脉推演值，与法宝品第不同序，不纳入此断言）
    const top = TREASURE_LIST.slice(0, Math.max(...gongde) + 1)
    for (let i = 1; i < top.length; i++) {
      ok(top[i].power <= top[i - 1].power,
        `至宝序列战力倒挂：${top[i - 1].id}(${top[i - 1].power}) < ${top[i].id}(${top[i].power})`)
    }
  }],

  ['洪荒事件谱：每局预设战役即一件事件，纪元唯一真源且引用无悬空', () => {
    const eras = EVENT_ERAS.map((e) => e.key)
    eq(EVENT_ERAS.length, 5, '纪元须为 5 段')
    eq(new Set(eras).size, EVENT_ERAS.length, '纪元 key 不得重复')
    eq(EVENT_ERAS.map((e) => e.order).join(','), '1,2,3,4,5', '纪元时间轴顺序须连续')
    // 钦定时序：女娲造人补天、禹铸九鼎属上古，商周封神在其后
    eq(eras.join(','), 'hundun,longhan,wuyao,renzu,fengshen', '纪元顺序须为 混沌→龙汉→巫妖→人族→封神')
    const orderOf = (k) => EVENT_ERAS.find((e) => e.key === k).order
    ok(orderOf('renzu') < orderOf('fengshen'), '人族纪元须排在封神量劫之前')
    for (const e of EVENT_ERAS) ok(e.name && e.icon && e.note, `${e.key} 缺纪元展示字段`)

    const fields = ['era', 'period', 'kind', 'chronicle', 'literature']
    const usedEras = new Set()
    for (const sc of WAR_SCENARIOS) {
      ok(sc.event, `${sc.id} 缺事件字段（预设战役与洪荒事件须一体）`)
      if (!sc.event) continue
      for (const f of fields) ok(sc.event[f], `${sc.id} 事件缺 ${f}`)
      ok(eras.includes(sc.event.era), `${sc.id} 引用了不存在的纪元 ${sc.event.era}`)
      ok(sc.event.chronicle.length >= 30, `${sc.id} 事件缘起过短`)
      ok(sc.event.literature.includes('《'), `${sc.id} 事件文献须给出典籍出处`)
      usedEras.add(sc.event.era)
    }
    eq(usedEras.size, EVENT_ERAS.length, '每段纪元都须至少挂一件事件')

    // 页面分组由 EVENT_ERAS 派生，故每个战役必须且只能落在一个纪元
    eq(WAR_SCENARIOS.length, EVENT_ERAS.reduce((n, e) =>
      n + WAR_SCENARIOS.filter((sc) => sc.event.era === e.key).length, 0),
    '事件须被纪元分组完整覆盖且不重复')

    // 新增阵法 / 灵宝 / 契必须已在战役中可用（不留死数据）
    const ztos = new Set(ZHEN_LIST.map((z) => z.to))
    for (const to of ['/zhen-leifa', '/zhen-xumi']) ok(ztos.has(to), `缺新增阵法 ${to}`)
    for (const id of ['haotianjing', 'butianshi', 'qiankungong', 'zhaoyaojian', 'fenghuolun',
      'jingshi', 'hongxiuqiu', 'jieyinzhuang', 'jiazhenchu', 'baoliandeng', 'lingjiudeng', 'dingtou',
      'linglongta', 'qiankunchi', 'qingjingping', 'hunyuanchui', 'sixiangta',
      'kaitianzhu', 'wuguangshi', 'fengdai', 'taiyangzhen', 'dunlong']) {
      ok(treasureById(id), `缺新增灵宝 ${id}`)
    }
    for (const id of ['butian-zhenshi', 'leifa-tianwei', 'renzu-huangzhi', 'haotian-sanjian',
      'fenghuo-santan', 'linggen-wanyun', 'sanxian-dongtian', 'shijue-liuhun', 'kunlun-dimai',
      ...NEW_SET_IDS]) {
      ok(TREASURE_SETS.some((x) => x.id === id), `缺新增合成契 ${id}`)
    }
    for (const id of ['epoch-kaitian', 'epoch-zixiao', 'epoch-butian', 'epoch-fengshen', 'epoch-leifa',
      'epoch-renhuang', 'epoch-zhupin', 'epoch-banhua', 'epoch-huaye', 'epoch-huajing',
      'epoch-sanshu', 'epoch-dongtian', 'epoch-faqi', ...NEW_SCENARIO_IDS]) {
      ok(WAR_SCENARIOS.some((x) => x.id === id), `缺新增纪元事件 ${id}`)
    }
  }],

  ['体系守卫④：契字段齐备 / 同族压制链 / 零死契 / 覆盖率', () => {
    // ① 结构齐备：曾有 9 式契漏写 supersedes，运行时全靠兜底才不报错
    const fields = ['id', 'name', 'grade', 'symbol', 'accent', 'power', 'attrs',
      'recipe', 'basis', 'literature', 'supersedes']
    for (const s of TREASURE_SETS) {
      for (const f of fields) ok(s[f] !== undefined && s[f] !== null, `合成契 ${s.id} 缺字段 ${f}`)
      ok(Array.isArray(s.supersedes), `合成契 ${s.id} 的 supersedes 须为数组`)
    }

    // ② 同族全成员齐聚时只能激活阶梯最高一式，不得上下位重复叠加
    const only = (ids, family, top, zhens = []) => {
      const hit = setIds(ids, zhens).filter((id) => family.includes(id))
      eq(hit.length, 1, `${top} 同族须只激活一式，实得 ${hit.join(',') || '无'}`)
      eq(hit[0], top, `${top} 须为同族最高档`)
    }
    const QL = ['qinglian-origin', 'qinglian-full', 'qinglian-stem',
      'qinglian-reunion', 'qinglian-half', 'qinglian-void']
    only(['hundunlian', ...LOTUS_IDS, ...BANNER_IDS, 'shishen'], QL, 'qinglian-origin')
    only([...LOTUS_IDS, ...BANNER_IDS], QL, 'qinglian-full')
    only([...LOTUS_IDS, 'shishen'], QL, 'qinglian-stem')
    const WX = ['hundun-zhu-pin', 'wuxing-guiyuan', 'wuxing-pearls-array']
    only([...JINLINGZHU_IDS, 'dinghai'], WX, 'hundun-zhu-pin', [resolveZhen('/zhen-wuxing')])
    const PG = ['pangu-axe', 'pangu-axe-half', 'pangu-axe-void', 'pangu-sanbao', 'pangu-zhenshen']
    only([...KAITIAN_IDS, 'dutianqi'], PG, 'pangu-axe', [resolveZhen('/zhen-dutian')])
    only(HUNDUN_IDS, ['hundun-guiyi', 'hongjun-he-dao'], 'hundun-guiyi')
    only(['fengshenbang', 'dishu', 'youmingbaoshu', 'dashen'],
      ['sanshu', 'fengshen-liangjie'], 'sanshu')
    only(['xuanyuanjian', 'jiuzhouding', 'butianshi', 'shanhe'],
      ['renzu-huangzhi', 'butian-zhenshi'], 'renzu-huangzhi')

    // ③ 零死契：每式契都须能被至少一局预设战役实际载入触发
    const activated = new Set()
    for (const sc of WAR_SCENARIOS) {
      for (const side of ['a', 'b']) {
        const sp = sc[side]
        const sets = activeTreasureSets(objs(sp.treasures), sp.zhens.map(resolveZhen).filter(Boolean))
        for (const s of sets) activated.add(s.id)
      }
    }
    eq(activated.size, TREASURE_SETS.length, '每式合成契都须有可载入的战役，不得留死配置')

    // ④ 覆盖率：11/07（十）扩容后 90 件素材 / 24 座阵法全部入契，零游离数据。
    //   此前 22 件素材、15 座阵法「页面上可见却永远凑不出任何契」，故从阈值守卫升为全覆盖守卫。
    const refT = new Set(TREASURE_SETS.flatMap((s) => [...(s.requires || []), ...(s.anyOf || [])]))
    const orphanT = TREASURE_LIST.filter((t) => !refT.has(t.id)).map((t) => t.id)
    eq(orphanT.length, 0, `仍有游离素材：${orphanT.join(',')}`)
    const refZ = new Set(TREASURE_SETS.flatMap((s) => s.zhens || []))
    const ztos = new Set(ZHEN_LIST.map((z) => z.to))
    const orphanZ = [...ztos].filter((to) => !refZ.has(to))
    eq(orphanZ.length, 0, `仍有游离阵法：${orphanZ.join(',')}`)
    for (const to of refZ) ok(ztos.has(to), `合成契引用了不存在的阵法 ${to}`)
  }],

  ['体系守卫⑥：扩容零回归 · 旧战役不激活新契 · 三条新压制链', () => {
    // ① 既有 31 局战役的阵容不得因新增 18 式契而激活新配置（20 局新事件已登记于
    //   NEW_SCENARIO_IDS）。做法：每式新契的 requires 至少含一件旧战役从未使用的素材；
    //   此处直接跑引擎验证。战果侧唯一预期变化是 11/11（二十九）金刚琢品第正名令
    //   epoch-danqi 由平转 A，已在守卫⑬重钉基线并说明，不属阵容回归。
    length(LEGACY_SCENARIO_IDS, 31, '扩容前既有战役须恒为 31 局')
    for (const id of LEGACY_SCENARIO_IDS) {
      const sc = WAR_SCENARIOS.find((x) => x.id === id)
      ok(sc, `既有战役 ${id} 不应被删除`)
      if (!sc) continue
      for (const side of ['a', 'b']) {
        const sp = sc[side]
        const hit = activeTreasureSets(sp.treasures.map(treasureById).filter(Boolean),
          sp.zhens.map(resolveZhen).filter(Boolean)).map((s) => s.id)
        for (const nid of NEW_SET_IDS) {
          ok(!hit.includes(nid), `既有战役 ${id}:${side} 意外激活新契 ${nid}（将改写战果）`)
        }
      }
    }

    // ② 新契同族阶梯：全成员齐聚时只激活最高一式，不重复叠加。
    const onlyNew = (ids, ztos, family, top) => {
      const hit = setIds(ids, ztos.map(resolveZhen).filter(Boolean)).filter((id) => family.includes(id))
      eq(hit.length, 1, `${top} 同族须只激活一式，实得 ${hit.join(',') || '无'}`)
      eq(hit[0], top, `${top} 须为同族最高档`)
    }
    onlyNew(['yinyangjing', 'yiner', 'bazuo', 'fuyao', 'kunshen', 'liudaolunhui',
      'qiankun', 'zishou', 'taiqing'], ['/zhen-bagua'],
    ['shushu-guiyi', 'shushu-yinyang', 'shushu-sancai', 'shushu-liudao'], 'shushu-guiyi')
    onlyNew(['jingang', 'zijin', 'yangzhi', 'jiuchi', 'taiqing', 'zishou'], ['/zhen-hunyuanqi'],
      ['laojun-sanqing', 'laojun-danqi'], 'laojun-sanqing')
    onlyNew(['huaguoshan', 'wudao', 'kuzhu'], ['/zhen-xumi'],
      ['dongtian-huaguo', 'linggen-shuangxiu'], 'dongtian-huaguo')

    // ③ 新契须落在中间三纪带内且不越 80% 封顶（盘古斧为独立顶峰，不在此列）。
    for (const id of NEW_SET_IDS) {
      const s = TREASURE_SETS.find((x) => x.id === id)
      ok(s, `缺新契 ${id}`)
      if (!s) continue
      ok(s.power > 0 && s.power <= MID_CEIL, `${id} 战力 ${s.power} 越出 0–777 带`)
      ok(s.power <= REUNION_CAP, `${id} 越出 80% 封顶 ${REUNION_CAP}`)
    }
    // ④ 每局新事件必须命中至少一式新契，避免「加了战役却没承载新契」。
    for (const id of NEW_SCENARIO_IDS) {
      const sc = WAR_SCENARIOS.find((x) => x.id === id)
      ok(sc, `缺新事件 ${id}`)
      if (!sc) continue
      const hit = ['a', 'b'].flatMap((side) => {
        const sp = sc[side]
        return activeTreasureSets(sp.treasures.map(treasureById).filter(Boolean),
          sp.zhens.map(resolveZhen).filter(Boolean)).map((s) => s.id)
      })
      ok(hit.some((h) => NEW_SET_IDS.includes(h)), `新事件 ${id} 未激活任何新契`)
    }
  }],

  ['战力体系不变量⑤：纪元量级带双层（单件 + 事件），混沌纪恒高于其余纪元', () => {
    // ① 单件层：混沌级 ≥999、人族级 ≤200、其余 0–777 且有高有低（阵法与法宝同受约束）
    for (const id of HUNDUN_GRADE_IDS) {
      ok(treasureById(id).power >= HUNDUN_FLOOR, `${id} 混沌灵宝须 ≥999`)
    }
    for (const id of RENZU_GRADE_IDS) {
      ok(treasureById(id).power <= RENZU_CEIL, `${id} 人族功德须 ≤200`)
    }
    for (const id of HUNDUN_SET_IDS) {
      const s = TREASURE_SETS.find((x) => x.id === id)
      ok(s && s.power >= HUNDUN_FLOOR, `${id} 混沌纪之器须 ≥999`)
    }
    const middle = [
      ...TREASURE_LIST.filter((t) => !HUNDUN_GRADE_IDS.includes(t.id) && !RENZU_GRADE_IDS.includes(t.id)).map((t) => t.power),
      ...Object.values(ZHEN_TIER_POWER),
      ...TREASURE_SETS.filter((s) => !HUNDUN_SET_IDS.includes(s.id)).map((s) => s.power),
    ]
    for (const v of middle) ok(v > 0 && v <= MID_CEIL, `单件战力 ${v} 越出中间三纪带 0–777`)
    ok(new Set(middle).size >= 5, '中间三纪带须有高有低，不可齐平')
    ok(Math.max(...middle) - Math.min(...middle) >= 300, '中间三纪带高低差须拉开')

    // ② 事件层：每局 event.power 落在所属纪元带内
    for (const sc of WAR_SCENARIOS) {
      ok(typeof sc.event.power === 'number', `${sc.id} 缺纪元量级刻度`)
      ok(inEraBand(sc.event.era, sc.event.power), `${sc.id} 量级 ${sc.event.power} 越出 ${sc.event.era} 带`)
    }
    const of = (era) => WAR_SCENARIOS.filter((s) => s.event.era === era).map((s) => s.event.power)
    const hMin = Math.min(...of('hundun'))
    const otherMax = Math.max(...['longhan', 'wuyao', 'renzu', 'fengshen'].flatMap(of))
    ok(hMin > otherMax, `混沌纪最低 ${hMin} 须高于其余纪元最高 ${otherMax}（混沌纪远高于其他纪元）`)
    ok(Math.max(...of('renzu')) <= RENZU_CEIL, '人族纪事件不得高于 200')
    for (const era of ['longhan', 'wuyao', 'fengshen']) {
      const v = of(era)
      ok(v.every((x) => x > 0 && x <= MID_CEIL), `${era} 事件须在 0–777 内`)
      ok(Math.max(...v) - Math.min(...v) >= 200, `${era} 须有高有低，不得齐平`)
    }
    // 带定义与纪元元数据一一对应，且人族纪元在封神量劫之前
    eq(Object.keys(ERA_POWER_BAND).length, EVENT_ERAS.length, '量级带须覆盖全部纪元')
    for (const e of EVENT_ERAS) ok(ERA_POWER_BAND[e.key], `${e.key} 缺量级带`)
    ok(EVENT_ERAS.findIndex((e) => e.key === 'renzu') < EVENT_ERAS.findIndex((e) => e.key === 'fengshen'),
      '人族纪元须在封神量劫之前')
  }],

  ['文明谱系不变量①：六层器物文明零遗漏、钦定三阶顺序与理论极限一致', () => {
    length(CIVILIZATION_TIERS, 6, '器物文明须 6 层')
    eq(CIVILIZATION_TIERS.map((c) => c.order).join(','), '1,2,3,4,5,6', '层级 order 须连续')
    eq(new Set(CIVILIZATION_TIERS.map((c) => c.key)).size, 6, '层级 key 不得重复')

    // 钦定文明层级：混沌至宝 ＞ 先天至宝 ＞ 后天功德至宝，且与类目组前三组同序
    eq(CIVILIZATION_TIERS.slice(0, 3).map((c) => c.key).join(','), 'hundun,kaitian,gongde',
      '宝之三阶须为 混沌大道→开天先天→玄黄功德')
    eq(MATERIAL_GROUPS.slice(0, 3).map((g) => g.key).join(','), 'hundun,zhbao,gongde',
      '类目组前三组须与文明三阶同序')
    eq(CIVILIZATION_TIERS.slice(0, 3).map((c) => c.band).join(','), 'treasure,treasure,treasure',
      '前三阶须同属「宝之三阶」')
    eq(CIVILIZATION_TIERS.slice(3).map((c) => c.band).join(','), 'earth,earth,earth',
      '后三层须同属「地之三属」')
    for (const c of CIVILIZATION_TIERS) {
      ok(c.name && c.icon && c.accent && c.tenet && c.legacy && c.literature && c.limitNote,
        `${c.key} 缺文明层级字段`)
      ok(ERA_POWER_BAND[c.originEra], `${c.key} 的发生纪元不合法`)
      ok(c.activeEras.length > 0 && c.activeEras.every((k) => ERA_POWER_BAND[k]),
        `${c.key} 的活跃纪元不合法`)
      ok(c.activeEras.includes(c.originEra), `${c.key} 的发生纪元须在活跃纪元内`)
      ok(c.tiers.length + c.grades.length > 0, `${c.key} 未登记任何品第`)
    }

    // 每件素材恰好命中一个文明层，且映射结果一致
    let covered = 0
    for (const tr of TREASURE_LIST) {
      const hits = CIVILIZATION_TIERS.filter((c) => c.tiers.includes(tr.tier) || c.grades.includes(tr.grade))
      length(hits, 1, `${tr.id} 命中 ${hits.length} 个文明层`)
      eq(hits[0].key, civilizationOf(tr), `${tr.id} 映射不一致`)
      covered += 1
    }
    eq(covered, TREASURE_LIST.length, '素材须全部命中文明层级')

    // 理论极限来自 gradePower.js 唯一真源，实际峰值不得越限
    const peak = (key) => Math.max(...TREASURE_LIST.filter((t) => civilizationOf(t) === key).map((t) => t.power))
    for (const c of CIVILIZATION_TIERS) {
      ok(peak(c.key) <= c.limit, `${c.key} 实际峰值 ${peak(c.key)} 超过理论极限 ${c.limit}`)
    }
    ok(peak('hundun') > peak('kaitian') && peak('kaitian') > peak('gongde'),
      '宝之三阶峰值须严格降序、区间不交叠')
    eq(civilizationTier('hundun').limit, GRADE_POWER.混沌)
    eq(civilizationTier('kaitian').limit, GRADE_POWER.至宝)
    eq(civilizationTier('gongde').limit, GRADE_POWER.gongdeHigh)
    eq(civilizationTier('lingbao').limit, GRADE_POWER.极品)
    eq(civilizationTier('__none__'), undefined, '未登记层级须返回 undefined')
  }],

  ['文明谱系不变量②：五段文明阶段对齐纪元 / 量级带 / 事件，四条公理钉死', () => {
    length(CIVILIZATION_STAGES, 5, '文明阶段须 5 段')
    eq(CIVILIZATION_STAGES.map((s) => s.order).join(','), '1,2,3,4,5', '阶段 order 须连续')
    eq(CIVILIZATION_STAGES.map((s) => s.key).join(','), EVENT_ERAS.map((e) => e.key).join(','),
      '文明阶段须与 EVENT_ERAS 逐段对齐（含人族纪在封神之前）')
    for (const s of CIVILIZATION_STAGES) {
      ok(s.name && s.stage && s.tenet && s.legacy && s.institution && s.powerNote && s.literature,
        `${s.key} 缺文明阶段字段`)
      eq(s.name, EVENT_ERAS.find((e) => e.key === s.key).name, `${s.key} 纪元名不一致`)
      eq(civilizationStage(s.key).key, s.key)
      ok(!('min' in s) && !('max' in s) && !('band' in s),
        `${s.key} 不得自带量级带数值，须取 ERA_POWER_BAND 唯一真源`)
      ok(ERA_POWER_BAND[s.key], `${s.key} 缺量级带`)
    }
    // 事件零悬空、阶段零空段
    for (const sc of WAR_SCENARIOS) ok(civilizationStage(sc.event.era), `${sc.id} 的纪元无文明阶段`)
    for (const s of CIVILIZATION_STAGES) {
      ok(WAR_SCENARIOS.some((sc) => sc.event.era === s.key), `${s.key} 无事件承载`)
    }

    // 标尺同源：不得另写一套上下限；「道之力」须高于其余全部纪元
    ok(Object.isFrozen(CIVILIZATION_SCALE), '文明标尺须冻结')
    eq(CIVILIZATION_SCALE.hundunFloor, ERA_POWER_BAND.hundun.min)
    eq(CIVILIZATION_SCALE.renzuCeil, ERA_POWER_BAND.renzu.max)
    eq(CIVILIZATION_SCALE.midCeil, ERA_POWER_BAND.wuyao.max)
    eq(CIVILIZATION_SCALE.reunionCap, REUNION_CAP)
    eq(CIVILIZATION_SCALE.panguAxe, PANGU_AXE_POWER)
    ok(ERA_POWER_BAND.hundun.min > Math.max(
      ...['longhan', 'wuyao', 'renzu', 'fengshen'].map((k) => ERA_POWER_BAND[k].max),
    ), '道之力须高于族之力 / 制之力全部纪元')

    // 六条公理：字段齐备、key 唯一、顺序固定
    length(CIVILIZATION_AXIOMS, 6, '文明公理须 6 条')
    eq(new Set(CIVILIZATION_AXIOMS.map((a) => a.key)).size, 6, '公理 key 不得重复')
    eq(CIVILIZATION_AXIOMS.map((a) => a.key).join(','), 'order,power,reunion,variance,xianhou,tongyuan',
      '公理顺序须为 层级→量级→封顶→异材→先天后天→一源')
    for (const a of CIVILIZATION_AXIOMS) {
      ok(a.icon && a.title && a.text && a.basis, `${a.key} 缺公理字段`)
      ok(a.basis.length > 8, `${a.key} 须写明执行点，不得空泛`)
    }
    eq(CIVILIZATION_AXIOMS.find((a) => a.key === 'reunion').text.includes(String(REUNION_CAP)), true,
      '返本公理须写明 80% 封顶的实际上限')
  }],

  ['文明谱系不变量③：纪元互引自洽、阶段器物层零悬空、公理守卫可追溯', () => {
    const eraOrder = (k) => EVENT_ERAS.find((e) => e.key === k)?.order ?? 0
    for (const c of CIVILIZATION_TIERS) {
      ok(c.originEra && Array.isArray(c.activeEras) && c.activeEras.length > 0,
        `${c.key} 缺纪元归属`)
      ok(ERA_POWER_BAND[c.originEra], `${c.key} 发生纪元不在量级带内`)
      ok(c.activeEras.every((k) => ERA_POWER_BAND[k]), `${c.key} 活跃纪元含非法 key`)
      ok(c.activeEras.includes(c.originEra), `${c.key} 发生纪元须属于活跃纪元`)
      eq(new Set(c.activeEras).size, c.activeEras.length, `${c.key} 活跃纪元不得重复`)
      const orders = c.activeEras.map(eraOrder)
      ok(orders.every((o) => o > 0), `${c.key} 活跃纪元须为已登记纪元`)
      ok(orders.every((o, i) => i === 0 || o > orders[i - 1]), `${c.key} 活跃纪元须按洪荒史时序排列`)
    }

    // 阶段 layers 与器物层 / 活跃纪元双向自洽，避免两张表各说各话
    const covered = new Set()
    for (const s of CIVILIZATION_STAGES) {
      ok(Array.isArray(s.layers) && s.layers.length > 0, `${s.key} 未关联器物层`)
      eq(new Set(s.layers).size, s.layers.length, `${s.key} 关联了重复器物层`)
      eq(civilizationLayersOfStage(s.key).length, s.layers.length, `${s.key} 器物层解析不一致`)
      for (const k of s.layers) {
        const c = civilizationTier(k)
        ok(c, `${s.key} 关联了不存在的器物层 ${k}`)
        ok(c.activeEras.includes(s.key), `${s.key} 关联 ${k}，但该层活跃纪元不含此段`)
        covered.add(k)
      }
    }
    eq(covered.size, CIVILIZATION_TIERS.length, '六层器物文明须全部被至少一段纪元关联')
    eq(civilizationLayersOfStage('__none__').length, 0, '未登记纪元须返回空数组')

    // 公理必须写明钉死它的守卫，且短标签与层级表同源
    for (const a of CIVILIZATION_AXIOMS) {
      ok(a.guard && a.guard.length > 2, `${a.key} 缺守卫名，公理不可追溯`)
    }
    const lab = civilizationLabel(treasureById('zaohua'))
    eq(lab.name, civilizationTier('hundun').name)
    eq(lab.order, 1)
    eq(civilizationLabel({ tier: '__none__' }), null)
  }],

  ['文明谱系不变量④：派生画像 / 契跨度 / 相性标签纯只读、战力零回归', () => {
    const frozen = Object.freeze([...TREASURE_LIST])
    const p = civilizationProfile(frozen)
    eq(p.total, TREASURE_LIST.length, '画像件数须守恒')
    eq(Object.values(p.byLayer).reduce((a, b) => a + b, 0), p.total, '分层计数须守恒')
    eq(p.top, 'hundun')
    eq(p.bottom, 'dongtian')
    eq(p.span, CIVILIZATION_TIERS.length)
    eq(p.crossBand, true)
    ok(p.layers.every((k, i) => i === 0 || civilizationTier(k).order > civilizationTier(p.layers[i - 1]).order),
      '画像层级须按 order 升序')

    eq(civilizationProfile([]).total, 0)
    eq(civilizationProfile([]).span, 0)
    eq(civilizationHarmony([]).key, 'empty')
    const one = [treasureById('zaohua')]
    eq(civilizationProfile(one).layers.length, 1)
    eq(civilizationProfile(one).span, 1)
    eq(civilizationHarmony(one).key, 'pure')
    for (const h of [civilizationHarmony(frozen), civilizationHarmony(one)]) {
      ok(h.key && h.label && h.hint, '相性标签三字段须齐备')
    }

    // 每式契都能由成员素材推出文明层，且不改写契对象
    for (const s of TREASURE_SETS) {
      const cs = civilizationOfSet(s, treasureById)
      eq(cs.total, cs.members, `${s.id} 文明画像件数须等于成员数`)
      ok(typeof cs.note === 'string' && cs.note.length > 0, `${s.id} 缺文明跨度说明`)
      if (cs.top) ok(cs.span >= 1 && cs.span <= CIVILIZATION_TIERS.length, `${s.id} 跨度越界`)
    }

    // 派生只是解读层：跑完所有函数，素材 / 契 / 事件的战力数值一字不改
    const snapshot = () => [
      ...TREASURE_LIST.map((t) => t.power),
      ...TREASURE_SETS.map((s) => s.power),
      ...WAR_SCENARIOS.map((s) => s.event.power),
    ].join(',')
    const before = snapshot()
    civilizationProfile(TREASURE_LIST)
    civilizationHarmony(TREASURE_LIST)
    TREASURE_SETS.forEach((s) => civilizationOfSet(s, treasureById))
    eq(snapshot(), before, '文明派生不得改写任何战力数值')
    eq(TREASURE_LIST[0].power, 999, '素材字段不得被派生函数污染')
  }],

  ['文明谱系不变量⑤：6×5 活跃矩阵严格双向等价、层间演化关系零悬空', () => {
    // 曾漏检 kaitian × fengshen：器物层 activeEras 写了 fengshen，阶段 layers 却没有它。
    // 旧守卫只查「阶段 → 层」单向，本条把反向也钉死，两份手写表必须严格等价。
    const matrix = civilizationMatrix()
    length(matrix, CIVILIZATION_TIERS.length, '矩阵行数须等于器物层数')
    const eraKeys = CIVILIZATION_STAGES.map((s) => s.key).join(',')
    for (const row of matrix) {
      length(row.cells, CIVILIZATION_STAGES.length, `${row.key} 矩阵列数错位`)
      eq(row.cells.map((x) => x.era).join(','), eraKeys, `${row.key} 矩阵列序须与纪元一致`)
      ok(row.cells.some((x) => x.active), `${row.key} 器物层未在任何纪元活跃`)
      for (const cell of row.cells) {
        eq(cell.drift, false, `${row.key} × ${cell.era} 两份真源不一致`)
        eq(cell.active, cell.fromTier && cell.fromStage, `${row.key} × ${cell.era} 活跃判定错误`)
      }
    }
    for (const s of CIVILIZATION_STAGES) {
      ok(matrix.some((row) => row.cells.find((x) => x.era === s.key)?.active),
        `${s.key} 阶段无任何活跃器物层`)
    }

    const kinds = CIVILIZATION_RELATION_KINDS
    length(CIVILIZATION_RELATIONS, 13, '层间演化关系须 13 条')
    eq(new Set(CIVILIZATION_RELATIONS.map((r) => r.key)).size, CIVILIZATION_RELATIONS.length,
      '演化关系 key 不得重复')
    const covered = new Set()
    for (const r of CIVILIZATION_RELATIONS) {
      ok(kinds[r.kind], `${r.key} 用了未登记的演化型 ${r.kind}`)
      const from = civilizationTier(r.from)
      const to = civilizationTier(r.to)
      ok(from && to, `${r.key} 端点引用了不存在的器物层`)
      if (!from || !to) continue
      ok(r.from !== r.to, `${r.key} 不得自环`)
      for (const f of ['key', 'title', 'note', 'basis']) ok(r[f], `${r.key} 缺字段 ${f}`)
      if (r.kind === 'return') {
        ok(to.order < from.order, `${r.key} 返本边须指向更高文明层`)
        ok(r.note.includes(String(REUNION_CAP)), `${r.key} 返本说明须写明 80% 封顶上限`)
      } else if (r.kind === 'bridge') {
        ok(from.band !== to.band, `${r.key} 相济边须跨宝 / 地两带`)
      } else {
        ok(from.order < to.order, `${r.key} ${r.kind} 边须顺流（高层散向低层）`)
      }
      covered.add(r.from)
      covered.add(r.to)
    }
    eq(covered.size, CIVILIZATION_TIERS.length, '六层器物文明须全部出现在演化关系中')
    for (const k of Object.keys(kinds)) {
      ok(CIVILIZATION_RELATIONS.some((r) => r.kind === k), `${k} 型演化关系不得空缺`)
    }
  }],

  ['文明谱系不变量⑥：39 局事件文明时差全覆盖、四类可解释、派生零回归', () => {
    // 事件阵容未必落在所属纪元活跃器物层内。与其硬改数据凑契合率，不如把
    // 「开天一源分体可跨纪流传」建成显式规则：源宝越层不算时差，非源宝越层
    // 才算跨期沿用。本条钉死每局都可解释，且四类均有实例。
    const sourceIds = KAITIAN_SOURCE_IDS
    const tally = Object.fromEntries(Object.keys(CIVILIZATION_DRIFT).map((k) => [k, 0]))
    for (const sc of WAR_SCENARIOS) {
      const x = civilizationOfScenario(sc, treasureById, { sourceIds })
      ok(CIVILIZATION_DRIFT[x.alignment], `${sc.id} 落在未登记的时差分类 ${x.alignment}`)
      ok(x.note && x.hint && x.label && x.icon && x.stageName, `${sc.id} 缺文明时差解读字段`)
      eq(x.era, sc.event.era, `${sc.id} 文明画像纪元错位`)
      ok(x.alignment === 'aligned'
        ? x.profile.layers.every((k) => x.activeLayers.includes(k))
        : true, `${sc.id} 判为本期契合却含非活跃层`)
      if (x.alignment === 'aligned') eq(x.driftLayers.length, 0, `${sc.id} 契合局不得有时差层`)
      if (x.alignment === 'source') ok(x.sourceDrift > 0 && x.alienCount === 0,
        `${sc.id} 源宝遗存局须越层全为源宝`)
      if (x.alignment === 'legacy') ok(x.alienCount > 0, `${sc.id} 跨期沿用局须含非源宝越层器物`)
      if (x.alignment === 'formation') {
        eq(x.profile.total, 0, `${sc.id} 纯阵法局不得压器物`)
        ok(x.formations > 0, `${sc.id} 纯阵法局须确有阵法`)
      }
      tally[x.alignment] += 1
    }
    eq(Object.values(tally).reduce((a, b) => a + b, 0), WAR_SCENARIOS.length,
      '每局事件须恰好落入一类文明时差')
    for (const k of Object.keys(CIVILIZATION_DRIFT)) {
      ok(tally[k] > 0, `${k} 类文明时差须有实例，不得成为死配置`)
    }

    const cov = civilizationCoverage({
      treasures: TREASURE_LIST, sets: TREASURE_SETS, scenarios: WAR_SCENARIOS,
      resolve: treasureById, sourceIds,
    })
    eq(cov.treasureTotal, TREASURE_LIST.length)
    eq(cov.uncoveredLayers.length, 0, '不得有素材游离于六层之外')
    eq(Object.values(cov.byLayer).reduce((a, b) => a + b, 0), TREASURE_LIST.length, '逐层计数须守恒')
    eq(cov.setTotal, TREASURE_SETS.length)
    eq(cov.scenarioTotal, WAR_SCENARIOS.length)
    for (const k of Object.keys(CIVILIZATION_DRIFT)) eq(cov.drifts[k], tally[k], `${k} 覆盖统计须与逐局一致`)

    // 时差派生只是解读层：跑完 39 局，阵容 id 与全部战力数值一字不改
    const snapshot = () => [
      ...TREASURE_LIST.map((t) => t.power),
      ...TREASURE_SETS.map((s) => s.power),
      ...WAR_SCENARIOS.map((s) => `${s.event.power}:${s.a.treasures.join('/')}:${s.b.treasures.join('/')}`),
    ].join(',')
    const before = snapshot()
    WAR_SCENARIOS.forEach((sc) => civilizationOfScenario(sc, treasureById, { sourceIds }))
    civilizationCoverage({
      treasures: TREASURE_LIST, sets: TREASURE_SETS, scenarios: WAR_SCENARIOS,
      resolve: treasureById, sourceIds,
    })
    eq(snapshot(), before, '文明时差派生不得改写任何阵容或战力')
  }],

  ['文明谱系不变量⑦ · 演化边实证零空叙事且返本边受 80% 封顶', () => {
    const cov = civilizationRelationCoverage({
      sets: TREASURE_SETS, scenarios: WAR_SCENARIOS, resolve: treasureById,
    })
    eq(cov.totalEdges, CIVILIZATION_RELATIONS.length)
    eq(cov.evidencedEdges, cov.totalEdges, '每条层间演化边都必须有体系内实证，不得留纯文案')
    eq(cov.emptyEdges.length, 0, `空叙事边：${cov.emptyEdges.join(',')}`)
    ok(cov.totalEvidence >= cov.totalEdges, '实证总数不得少于边数')
    for (const k of Object.keys(CIVILIZATION_RELATION_KINDS)) {
      ok(cov.byKind[k] > 0, `${k} 型演化边不得缺席`)
    }

    // 实证 id 零悬空：契 / 事件 / 纪元都必须是真源里真实存在的键
    const setKeys = new Set(TREASURE_SETS.map((s) => s.id))
    const scKeys = new Set(WAR_SCENARIOS.map((s) => s.id))
    const eraKeys = new Set(CIVILIZATION_STAGES.map((s) => s.key))
    for (const e of cov.edges) {
      for (const id of e.sets) ok(setKeys.has(id), `${e.key} 的契实证 ${id} 悬空`)
      for (const id of e.scenarios) ok(scKeys.has(id), `${e.key} 的事件实证 ${id} 悬空`)
      for (const k of [...e.coActive, ...e.origin]) ok(eraKeys.has(k), `${e.key} 的纪元实证 ${k} 悬空`)
      eq(e.counts.sets, e.sets.length, `${e.key} 契实证计数须与 id 清单一致`)
      eq(e.counts.scenarios, e.scenarios.length, `${e.key} 事件实证计数须与 id 清单一致`)
      eq(e.total, e.counts.sets + e.counts.scenarios + e.counts.coActive + e.counts.origin,
        `${e.key} 实证总数须等于四类之和`)
    }

    // 返本边必须有返本契作为直接实证，且除盘古斧外一律 ≤799
    const axeId = TREASURE_SETS.find((s) => s.power === PANGU_AXE_POWER)?.id
    for (const e of cov.edges.filter((x) => x.kind === 'return')) {
      ok(e.counts.sets > 0, `返本边 ${e.key} 必须有返本契实证`)
      e.sets.forEach((id, i) => {
        if (id !== axeId) ok(e.setPowers[i] <= REUNION_CAP, `返本边 ${e.key} 的实证契 ${id} 越过 80% 封顶`)
      })
    }

    // 契的演化语义零空标签：跨层者入边、同层者标层内凝练
    for (const s of TREASURE_SETS) {
      const x = civilizationOfSet(s, treasureById)
      ok(x.relationNote.length > 0, `${s.id} 的演化标签不得为空`)
      ok(x.relationKinds.length <= x.relations.length, `${s.id} 的演化型去重不得超过命中边数`)
      for (const k of x.relations) ok(CIVILIZATION_RELATIONS.some((r) => r.key === k), `${s.id} 命中了悬空演化边 ${k}`)
    }

    // 实证派生只是解读层：不改关系边 / 契 / 事件任何字段
    const relBefore = JSON.stringify(CIVILIZATION_RELATIONS[0])
    const setBefore = JSON.stringify(TREASURE_SETS[0])
    const scBefore = JSON.stringify(WAR_SCENARIOS[0])
    civilizationRelationEvidence(CIVILIZATION_RELATIONS[0], {
      sets: TREASURE_SETS, scenarios: WAR_SCENARIOS, resolve: treasureById,
    })
    eq(JSON.stringify(CIVILIZATION_RELATIONS[0]), relBefore, '实证派生不得改写关系边')
    eq(JSON.stringify(TREASURE_SETS[0]), setBefore, '实证派生不得改写合成契')
    eq(JSON.stringify(WAR_SCENARIOS[0]), scBefore, '实证派生不得改写事件')
  }],

  ['文明谱系不变量⑧ · 24 座阵法文明归属零遗漏且双向自洽', () => {
    const civs = ZHEN_LIST.map((z) => civilizationOfFormation(z))
    eq(civs.filter(Boolean).length, ZHEN_LIST.length, '每座阵法都必须归入文明谱系')

    // 6 本源流派 / 3 分组全登记，且不多写 dead key
    const schools = [...new Set(ZHEN_LIST.map((z) => z.school))]
    const groups = [...new Set(ZHEN_LIST.map((z) => z.group))]
    for (const s of schools) ok(CIVILIZATION_FORMATION_SCHOOLS[s], `本源流派 ${s} 未登记制度型`)
    for (const g of groups) ok(CIVILIZATION_FORMATION_GROUPS[g], `阵法分组 ${g} 未登记器物层`)
    eq(Object.keys(CIVILIZATION_FORMATION_SCHOOLS).length, schools.length, '流派表不得留未用项')
    eq(Object.keys(CIVILIZATION_FORMATION_GROUPS).length, groups.length, '分组表不得留未用项')

    // 阶段 layers 含器物层、器物层 activeEras 含阶段：双向自洽
    for (const x of civs) {
      ok(CIVILIZATION_FORMATION_INSTITUTIONS[x.institution], `${x.name} 的制度型悬空`)
      ok(civilizationStage(x.era)?.layers.includes(x.layer), `${x.name} 的阶段活跃层不含 ${x.layer}`)
      ok(civilizationTier(x.layer)?.activeEras.includes(x.era), `${x.name} 的器物层活跃纪元不含 ${x.era}`)
      ok(x.selfConsistent, `${x.name} 的阵法文明映射双向不自洽`)
      ok(x.label.includes(x.layerName), `${x.name} 的短标签须带器物层名`)
    }
    const tally = {}
    for (const x of civs) tally[x.institution] = (tally[x.institution] || 0) + 1
    for (const k of Object.keys(CIVILIZATION_FORMATION_INSTITUTIONS)) {
      ok(tally[k] > 0, `${k} 制度型须有实例，不得成为死配置`)
    }

    // 覆盖统计把阵法与关系实证一并纳入，且逐项守恒
    const cov = civilizationCoverage({
      treasures: TREASURE_LIST, sets: TREASURE_SETS, scenarios: WAR_SCENARIOS,
      formations: ZHEN_LIST, resolve: treasureById, sourceIds: KAITIAN_SOURCE_IDS,
    })
    eq(cov.formationTotal, ZHEN_LIST.length)
    eq(cov.formationUnmapped.length, 0, '不得有阵法游离于文明谱系之外')
    eq(cov.formationInconsistent.length, 0, '不得有双向不自洽的阵法')
    eq(Object.values(cov.formationByInstitution).reduce((a, b) => a + b, 0), ZHEN_LIST.length, '制度型计数须守恒')
    eq(Object.values(cov.formationByEra).reduce((a, b) => a + b, 0), ZHEN_LIST.length, '阶段计数须守恒')
    eq(Object.values(cov.formationByLayer).reduce((a, b) => a + b, 0), ZHEN_LIST.length, '器物层计数须守恒')
    eq(cov.relations.evidencedEdges, CIVILIZATION_RELATIONS.length, '覆盖统计里的关系边也须零空叙事')

    const zBefore = JSON.stringify(ZHEN_LIST[0])
    ZHEN_LIST.forEach((z) => civilizationOfFormation(z))
    eq(JSON.stringify(ZHEN_LIST[0]), zBefore, '阵法文明派生不得改写 zhenList 任何对象')
  }],

  ['文明谱系不变量⑨ · 阵法逐层筛选与覆盖统计严格等价、空间画像器物＋阵法守恒', () => {
    // 页面筛选口径是 civilizationOfFormation(z).layer === civFilter。上一轮补了
    // 阵法器物层映射，本条钉死「筛选口径」与「覆盖统计」两份读法不打架。
    const cov = civilizationCoverage({
      treasures: TREASURE_LIST, sets: TREASURE_SETS, scenarios: WAR_SCENARIOS,
      formations: ZHEN_LIST, resolve: treasureById, sourceIds: KAITIAN_SOURCE_IDS,
    })
    for (const tier of CIVILIZATION_TIERS) {
      const hits = ZHEN_LIST.filter((z) => civilizationOfFormation(z)?.layer === tier.key)
      eq(hits.length, cov.formationByLayer[tier.key], `${tier.key} 的筛选口径与覆盖统计不一致`)
    }
    eq(Object.values(cov.formationByLayer).reduce((a, b) => a + b, 0), ZHEN_LIST.length,
      '阵法零游离于六层之外')
    const carriers = CIVILIZATION_TIERS.filter((c) => cov.formationByLayer[c.key] > 0).map((c) => c.key)
    eq(carriers.join(','), 'lingbao,dongtian', '阵法依托层须恰为地三属中的两层')
    eq(cov.formationByLayer.lingbao + cov.formationByLayer.dongtian, ZHEN_LIST.length)

    // 纯阵法空间此前被判「空空间 / 文明维度尚未展开」，现在须由阵法承载
    const zhens = [ZHEN_LIST.find((z) => z.group === 'sequence'), ZHEN_LIST.find((z) => z.group === 'honghuang')]
    const pure = civilizationSpaceProfile({ treasures: [], zhens })
    eq(pure.treasure.total, 0, '纯阵法空间器物数须为 0')
    eq(pure.formationTotal, zhens.length)
    ok(pure.layers.length > 0, '纯阵法空间不得判为空文明')
    ok(pure.label.includes('阵法成局'), '纯阵法空间须标注阵法成局')
    ok(pure.institutionNames.length > 0 && pure.note.includes(pure.institutionNames[0]),
      '纯阵法空间须报出制度型')

    // 器物 + 阵法并集守恒
    const mixedItems = TREASURE_LIST.slice(0, 5)
    const mixed = civilizationSpaceProfile({ treasures: mixedItems, zhens })
    eq(mixed.treasure.total, mixedItems.length)
    eq(mixed.layers.length, new Set([...mixed.treasure.layers, ...mixed.formationLayers]).size,
      '空间层级须为器物层与阵法层的并集')
    eq(Object.values(mixed.byLayer).reduce((a, r) => a + r.treasures, 0), mixed.treasure.total,
      '器物逐层计数须守恒')
    eq(Object.values(mixed.byLayer).reduce((a, r) => a + r.formations, 0), mixed.formationTotal,
      '阵法逐层计数须守恒')
    eq(civilizationSpaceProfile({}).label, '空空间')

    // 派生只是解读层：素材与阵法对象一字不改
    const tBefore = JSON.stringify(TREASURE_LIST[0])
    const zBefore = JSON.stringify(ZHEN_LIST[0])
    civilizationSpaceProfile({ treasures: TREASURE_LIST, zhens: ZHEN_LIST })
    eq(JSON.stringify(TREASURE_LIST[0]), tBefore, '空间画像不得改写素材对象')
    eq(JSON.stringify(ZHEN_LIST[0]), zBefore, '空间画像不得改写阵法对象')
    eq(TREASURE_LIST[0].power, 999)
  }],

  ['文明谱系不变量⑩ · 注入阵法解析后时差四类守恒、纯阵法局报出依托层', () => {
    const sourceIds = KAITIAN_SOURCE_IDS
    const tallyOf = (options) => {
      const t = Object.fromEntries(Object.keys(CIVILIZATION_DRIFT).map((k) => [k, 0]))
      for (const sc of WAR_SCENARIOS) t[civilizationOfScenario(sc, treasureById, options).alignment] += 1
      return t
    }
    const plain = tallyOf({ sourceIds })
    const enriched = tallyOf({ sourceIds, resolveZhen })
    eq(JSON.stringify(enriched), JSON.stringify(plain), '注入阵法解析不得改写四类时差判定')
    eq(Object.values(enriched).reduce((a, b) => a + b, 0), WAR_SCENARIOS.length)

    // 注入是可选的：旧调用（守卫⑥ / 未升级的消费方）行为完全兼容
    const bare = civilizationOfScenario(WAR_SCENARIOS[0], treasureById, { sourceIds })
    eq(bare.formationCivs, 0, '未注入 resolveZhen 时不得凭空造出阵法层')

    let formationOnly = 0
    for (const sc of WAR_SCENARIOS) {
      const x = civilizationOfScenario(sc, treasureById, { sourceIds, resolveZhen })
      eq(x.formationCivs, x.formations, `${sc.id} 有阵法未映射到文明层`)
      for (const k of x.formationLayers) ok(civilizationTier(k), `${sc.id} 阵法依托层 ${k} 悬空`)
      for (const k of x.formationInstitutions) {
        ok(CIVILIZATION_FORMATION_INSTITUTIONS[k], `${sc.id} 制度型 ${k} 悬空`)
      }
      if (x.alignment !== 'formation') continue
      formationOnly += 1
      ok(x.formationLayers.length > 0, `${sc.id} 纯阵法局须报出依托器物层`)
      ok(x.note.includes(civilizationTier(x.formationLayers[0]).name), `${sc.id} 须在解读里写出层名`)
      ok(!x.note.includes('不落在器物层'), `${sc.id} 不得保留与阵法映射矛盾的旧文案`)
      eq(x.profile.total, 0, `${sc.id} 纯阵法局不得压器物`)
    }
    ok(formationOnly > 0, '纯阵法时差类须仍有实例')
    ok(!CIVILIZATION_DRIFT.formation.hint.includes('不落在器物层'),
      '时差分类说明不得与阵法映射矛盾')

    // 派生零回归：阵容 id 与全部战力数值一字不改
    const snapshot = () => [
      ...TREASURE_LIST.map((t) => t.power),
      ...TREASURE_SETS.map((s) => s.power),
      ...WAR_SCENARIOS.map((s) => [
        s.event.power, s.a.treasures.join('/'), s.b.treasures.join('/'),
        (s.a.zhens || []).join('/'), (s.b.zhens || []).join('/'),
      ].join(':')),
    ].join(',')
    const before = snapshot()
    WAR_SCENARIOS.forEach((sc) => civilizationOfScenario(sc, treasureById, { sourceIds, resolveZhen }))
    eq(snapshot(), before, '阵法文明派生不得改写任何阵容或战力')
  }],

  ['文明谱系不变量⑪ · 事件制度时差四分类零遗漏、与器物时差正交且零回归', () => {
    // 39 局事件全部布有阵法，此前制度型只在唯一一局「纯阵法」的解读里出现。
    // 本条钉死：每局都能由「事件纪元 × 所用制度型发生纪元」解释，且这条轴
    // 与器物时差 alignment 正交——注入阵法解析不得改写既有四分类。
    const sourceIds = KAITIAN_SOURCE_IDS
    length(Object.keys(CIVILIZATION_INSTITUTION_DRIFT), 4, '制度时差须 4 类')
    for (const [k, d] of Object.entries(CIVILIZATION_INSTITUTION_DRIFT)) {
      ok(d.key === k && d.label && d.icon && d.accent && d.hint, `${k} 制度时差字段不齐`)
    }
    eq(civilizationInstitutionAlignment('wuyao', ['zuyi']), 'aligned', '本期制度判定错误')
    eq(civilizationInstitutionAlignment('hundun', ['daotong']), 'retrospective', '前史追认判定错误')
    eq(civilizationInstitutionAlignment('fengshen', ['daotong']), 'borrowed', '前制沿用判定错误')
    eq(civilizationInstitutionAlignment('wuyao', ['daotong', 'zuyi']), 'mixed', '多制并用判定错误')
    eq(civilizationInstitutionAlignment('wuyao', []), '', '无制度型不得伪造归属')
    eq(civilizationInstitutionAlignment('__none__', ['zuyi']), '', '未登记纪元不得伪造归属')

    const tally = Object.fromEntries(Object.keys(CIVILIZATION_INSTITUTION_DRIFT).map((k) => [k, 0]))
    const driftTally = Object.fromEntries(Object.keys(CIVILIZATION_DRIFT).map((k) => [k, 0]))
    let seats = 0
    for (const sc of WAR_SCENARIOS) {
      const x = civilizationOfScenario(sc, treasureById, { sourceIds, resolveZhen })
      ok(CIVILIZATION_INSTITUTION_DRIFT[x.institutionAlignment], `${sc.id} 制度时差落在未登记分类`)
      ok(CIVILIZATION_DRIFT[x.alignment], `${sc.id} 器物时差仍须可解释`)
      ok(x.institutionLabel && x.institutionIcon && x.institutionAccent
        && x.institutionHint && x.institutionNote, `${sc.id} 缺制度解读字段`)
      ok(x.institutionNames.length > 0 && x.institutionEras.length > 0, `${sc.id} 未报出制度型`)
      eq(x.formationCivs, x.formations, `${sc.id} 有阵法未映射到制度型`)
      eq(Object.values(x.institutionCounts).reduce((a, b) => a + b, 0), x.formations,
        `${sc.id} 制度型座数不守恒`)
      for (const k of x.institutionEras) ok(civilizationStage(k), `${sc.id} 制度发生纪元 ${k} 悬空`)
      ok(x.institutionNote.includes(x.institutionNames[0]), `${sc.id} 制度解读须写出制度型名`)
      seats += x.formations
      tally[x.institutionAlignment] += 1
      driftTally[civilizationOfScenario(sc, treasureById, { sourceIds }).alignment] += 1
    }
    eq(Object.values(tally).reduce((a, b) => a + b, 0), WAR_SCENARIOS.length,
      '每局须恰好落入一类制度时差')
    for (const k of Object.keys(CIVILIZATION_INSTITUTION_DRIFT)) {
      ok(tally[k] > 0, `${k} 类制度时差须有实例，不得成为死配置`)
    }
    ok(seats >= WAR_SCENARIOS.length, '39 局须全部布有阵法')

    const cov = civilizationCoverage({
      treasures: TREASURE_LIST, sets: TREASURE_SETS, scenarios: WAR_SCENARIOS,
      formations: ZHEN_LIST, resolve: treasureById, resolveZhen, sourceIds,
    })
    eq(cov.scenarioInstitutionResolved, WAR_SCENARIOS.length, '制度时差覆盖统计须与逐局一致')
    eq(cov.scenarioFormationTotal, seats, '阵法座次须守恒')
    for (const k of Object.keys(CIVILIZATION_INSTITUTION_DRIFT)) {
      eq(cov.institutionDrifts[k], tally[k], `${k} 制度时差覆盖统计须与逐局一致`)
    }
    for (const k of Object.keys(CIVILIZATION_DRIFT)) {
      eq(cov.drifts[k], driftTally[k], `${k} 器物时差不得被制度轴改写`)
    }
    eq(Object.values(cov.scenarioInstitutions).reduce((a, b) => a + b, 0), seats,
      '制度型逐型座数须守恒')
    eq(civilizationOfScenario(WAR_SCENARIOS[0], treasureById, { sourceIds }).institutionAlignment, '',
      '未注入 resolveZhen 不得凭空造出制度归属')
    const bareCov = civilizationCoverage({
      treasures: TREASURE_LIST, sets: TREASURE_SETS, scenarios: WAR_SCENARIOS,
      resolve: treasureById, sourceIds,
    })
    eq(bareCov.scenarioInstitutionResolved, 0, '未注入时制度统计须为空')
    eq(JSON.stringify(bareCov.drifts), JSON.stringify(cov.drifts), '注入不得改写器物四分类统计')

    const snapshot = () => WAR_SCENARIOS.map((s) => [
      s.event.power, s.a.treasures.join('/'), s.b.treasures.join('/'),
      (s.a.zhens || []).join('/'), (s.b.zhens || []).join('/'),
    ].join(':')).join(',')
    const before = snapshot()
    WAR_SCENARIOS.forEach((sc) => civilizationOfScenario(sc, treasureById, { sourceIds, resolveZhen }))
    civilizationCoverage({
      treasures: TREASURE_LIST, sets: TREASURE_SETS, scenarios: WAR_SCENARIOS,
      formations: ZHEN_LIST, resolve: treasureById, resolveZhen, sourceIds,
    })
    eq(snapshot(), before, '制度时差派生不得改写任何阵容或战力')
  }],

  ['文明谱系不变量⑫ · 契谱承载口径（器物∪阵法）与覆盖统计严格等价、旧调用零回归', () => {
    // 48 式契里 24 式带 zhens 阵法条件。旧口径只看成员素材，按文明层筛选
    // 契谱时会漏掉仅由阵法依托命中的层；本条钉死新口径与页面 / 覆盖统计
    // 三处严格等价，且旧的两参调用所有旧字段一字不改。
    const cov = civilizationCoverage({
      treasures: TREASURE_LIST, sets: TREASURE_SETS, scenarios: WAR_SCENARIOS,
      formations: ZHEN_LIST, resolve: treasureById, resolveZhen, sourceIds: KAITIAN_SOURCE_IDS,
    })
    const withZhens = TREASURE_SETS.filter((s) => (s.zhens || []).length)
    eq(cov.setWithFormations, withZhens.length, '带阵法条件的契数须由真源派生')
    ok(withZhens.length > 0, '须确有带阵法条件的契')
    const byCarrier = Object.fromEntries(CIVILIZATION_TIERS.map((c) => [c.key, 0]))
    let widened = 0
    for (const s of TREASURE_SETS) {
      const bare = civilizationOfSet(s, treasureById)
      const full = civilizationOfSet(s, treasureById, { resolveZhen })
      const carrier = civilizationSetLayers(s, treasureById, { resolveZhen })
      eq(JSON.stringify(carrier), JSON.stringify(full.carrierLayers), `${s.id} 筛选口径与画像不一致`)
      eq(JSON.stringify(civilizationSetLayers(s, treasureById)), JSON.stringify(bare.layers),
        `${s.id} 未注入时须退化为旧器物口径`)
      eq(full.total, bare.total, `${s.id} 器物件数被阵法口径改写`)
      eq(full.members, bare.members, `${s.id} 成员数被阵法口径改写`)
      eq(full.span, bare.span, `${s.id} 文明跨度被阵法口径改写`)
      eq(full.note, bare.note, `${s.id} 文明说明被阵法口径改写`)
      eq(full.relationNote, bare.relationNote, `${s.id} 演化边说明被阵法口径改写`)
      eq(JSON.stringify(full.relations), JSON.stringify(bare.relations),
        `${s.id} 演化边实证不得受阵法影响`)
      eq(full.formationTotal, (s.zhens || []).length, `${s.id} 阵法条件未全部解析`)
      for (const k of full.formationLayers) ok(civilizationTier(k), `${s.id} 阵法依托层 ${k} 悬空`)
      for (const k of full.formationInstitutions) {
        ok(CIVILIZATION_FORMATION_INSTITUTIONS[k], `${s.id} 阵法制度型 ${k} 悬空`)
      }
      ok(full.carrierLayers.length >= bare.layers.length, `${s.id} 承载口径不得窄于器物口径`)
      eq(new Set(full.carrierLayers).size, full.carrierLayers.length, `${s.id} 承载层须去重`)
      ok(full.formationNote.length > 0, `${s.id} 缺阵法承载说明`)
      if (full.carrierLayers.length > bare.layers.length) widened += 1
      for (const k of carrier) byCarrier[k] += 1
    }
    ok(widened > 0, '须确有契仅靠阵法条件扩出文明层（否则新口径是死配置）')
    for (const c of CIVILIZATION_TIERS) {
      eq(byCarrier[c.key], cov.setByCarrierLayer[c.key], `${c.key} 承载口径与覆盖统计不一致`)
      ok(cov.setByCarrierLayer[c.key] >= cov.setByLayer[c.key], `${c.key} 承载口径不得窄于旧器物口径`)
      const hits = TREASURE_SETS.filter(
        (s) => civilizationSetLayers(s, treasureById, { resolveZhen }).includes(c.key),
      ).length
      eq(hits, cov.setByCarrierLayer[c.key], `${c.key} 页面筛选数须与覆盖统计一致`)
    }
    const sBefore = JSON.stringify(TREASURE_SETS[0])
    const zBefore = JSON.stringify(ZHEN_LIST[0])
    TREASURE_SETS.forEach((s) => civilizationSetLayers(s, treasureById, { resolveZhen }))
    eq(JSON.stringify(TREASURE_SETS[0]), sBefore, '契谱承载派生不得改写任何契对象')
    eq(JSON.stringify(ZHEN_LIST[0]), zBefore, '契谱承载派生不得改写任何阵法对象')
  }],

  ['体系守卫⑬：极品灵根与极品先天灵宝同级别、三处口径同源、战果零回归', () => {
    // 11/09 用户钦定「同系列极品灵根战力也需要和同级别一样」：功德至宝已
    // 按同级别对齐（前二 299 = 极品 / 后二 158 = 上品），极品灵根补齐此例，
    // 不再误挂中品档 99。三处口径（标尺 / 灵根品第区间 / 文明层极限）
    // 必须同出 GRADE_POWER.极品，禁止任何一处再写 299 字面量。
    const premium = TREASURE_LIST.filter((t) => t.grade === '极品灵根')
    length(premium, 1, '极品灵根须恰为黄中李一件')
    const peakPrecious = Math.max(...TREASURE_LIST.filter(
      (t) => t.grade === '极品先天灵宝',
    ).map((t) => t.power))
    eq(peakPrecious, GRADE_POWER.极品, '极品先天灵宝理论极限须为 299')
    for (const t of premium) {
      eq(t.power, GRADE_POWER.极品, `${t.id} 极品灵根须与极品先天灵宝同理论极限`)
      eq(t.power, peakPrecious, `${t.id} 不得与同级别峰值脱钩`)
      const b = ROOT_GRADE_BAND[t.grade]
      ok(t.power >= b[0] && t.power <= b[1], `${t.id} 越出 ROOT_GRADE_BAND 极品档`)
    }
    eq(ROOT_GRADE_BAND['极品灵根'][1], GRADE_POWER.极品, '极品灵根上界须取标尺、不得自写数值')
    eq(ROOT_GRADE_BAND['极品灵根'][0], Math.floor(GRADE_POWER.极品 * 0.8),
      '极品灵根下界须与法宝档同一 82% 口径')
    eq(civilizationTier('linggen').limit, GRADE_POWER.极品, '地脉灵根层理论极限须同步为 299')
    eq(civilizationOf(premium[0]), 'linggen', '极品灵根仍归地脉灵根层，不因战力前移')
    const peakLinggen = Math.max(...TREASURE_LIST.filter(
      (t) => civilizationOf(t) === 'linggen',
    ).map((t) => t.power))
    eq(peakLinggen, GRADE_POWER.极品, '灵根层实际峰值须恰为理论极限')

    // 先天灵根仍为地脉推演值，且极品灵根恒高于一切先天灵根
    const commons = TREASURE_LIST.filter((t) => t.grade === '先天灵根')
    ok(commons.length > 0, '先天灵根不可为空档')
    for (const t of commons) ok(t.power < premium[0].power, `${t.id} 先天灵根不得低于极品灵根`)

    // 同极限但不同位：库内排列顺序仍由文明层级决定，灵根整体在灵宝之后
    const lastLingbao = Math.max(...TREASURE_LIST.map(
      (t, i) => (t.grade === '极品先天灵宝' ? i : -1),
    ).filter((i) => i >= 0))
    const firstLinggen = Math.min(...TREASURE_LIST.map(
      (t, i) => (t.tier === '灵根' ? i : -1),
    ).filter((i) => i >= 0))
    ok(firstLinggen > lastLingbao, '极品灵根同极限但文明层级仍须列在灵宝之后')

    // 零回归基线（11/11 二十九重钉）：41 局 A22/B17/平2 → 45 局 A25/B18/平2。
    // 变化全部可解释：① 金刚琢由「上品后天 125」正名后天至宝、战力 262，
    // epoch-danqi 由平转 A（A+1、平-1），属品第正名的预期后果；
    // ② 新增 4 局事件贡献 A+2 / B+1 / 平+1。除此之外旧 41 局战果零偏离。
    // 11/11（三十）四件灯 / 西方二圣器降上品后基线**仍为 A25/B18/平2**：
    // epoch-shengqi 的 A 侧由 700 合参契主导，四件素材降档不改变任何一局胜负，
    // 文明覆盖各计数亦零漂移，故⑬⑭两处写死值无需重钉。
    const tally = { A: 0, B: 0, draw: 0 }
    for (const sc of WAR_SCENARIOS) {
      const w = confront(buildSpaceEntity(sc.a).entity, buildSpaceEntity(sc.b).entity).winner || 'draw'
      tally[w] += 1
    }
    eq(tally.A, 25, '甲方胜局数（11/11 二十九：金刚琢正名 + 四局新事件后基线）')
    eq(tally.B, 18, '乙方胜局数（11/11 二十九：金刚琢正名 + 四局新事件后基线）')
    eq(tally.draw, 2, '平局数（11/11 二十九：金刚琢正名 + 四局新事件后基线）')
    eq(tally.A + tally.B + tally.draw, WAR_SCENARIOS.length, '战果总数须守恒')
  }],

  ['文明谱系不变量⑭ · 基线分布计数与展示字段齐备（防注释 / 文案漂移）', () => {
    // 11/09 全体系查漏补缺：旧注释敢写「39 局只有 4 局不在活跃层」、
    // 「22 / 1 / 7 / 9 守恒」，正因为守卫只查「四类都有实例」，从不写死
    // 具体分布。此处把关键基线计数一次性钉死，任何数据改动都须显式同步。
    const cov = civilizationCoverage({
      treasures: TREASURE_LIST, sets: TREASURE_SETS, scenarios: WAR_SCENARIOS,
      formations: ZHEN_LIST, resolve: treasureById, resolveZhen,
      sourceIds: KAITIAN_SOURCE_IDS,
    })

    // 体系规模基线
    eq(CIVILIZATION_TIERS.length, 6, '器物文明层数')
    eq(CIVILIZATION_STAGES.length, 5, '文明阶段数')
    eq(CIVILIZATION_AXIOMS.length, 6, '文明公理数')
    eq(CIVILIZATION_RELATIONS.length, 13, '层间演化边数')
    eq(TREASURE_LIST.length, 113, '素材件数')
    eq(ZHEN_LIST.length, 24, '阵法座数')
    eq(TREASURE_SETS.length, 54, '合成契式数')
    eq(WAR_SCENARIOS.length, 45, '洪荒事件 / 预设战役局数')

    // 器物时差 × 制度时差两条正交轴，分布逐类写死
    // 11/11（二十九）新增 4 局封神事件：aligned 24→28、borrowed 8→11、
    // mixed 19→20、阵法座次 105→113、制度三型 68/26/11→74/27/12。
    eq(JSON.stringify(cov.drifts), JSON.stringify({ aligned: 28, source: 7, legacy: 9, formation: 1 }),
      '器物时差四分类分布不得漂移')
    eq(JSON.stringify(cov.institutionDrifts),
      JSON.stringify({ aligned: 11, retrospective: 3, borrowed: 11, mixed: 20 }),
      '制度时差四分类分布不得漂移')
    eq(cov.scenarioInstitutionResolved, cov.scenarioTotal, '每局制度时差都须可解释')
    eq(cov.scenarioFormationTotal, 113, '45 局阵法座次须守恒')
    eq(JSON.stringify(cov.scenarioInstitutions),
      JSON.stringify({ daotong: 74, zuyi: 27, kongmen: 12 }), '制度三型座次须守恒')
    eq(Object.values(cov.scenarioInstitutions).reduce((a, b) => a + b, 0),
      cov.scenarioFormationTotal, '三型座次之和须等于阵法座次')

    // 关系实证 / 活跃矩阵 / 阵法与契谱承载
    eq(cov.relations.totalEdges, 13)
    eq(cov.relations.evidencedEdges, 13, '演化边不得出现空叙事')
    eq(cov.relations.totalEvidence, 87, '演化实证总条数须守恒')
    eq(JSON.stringify(cov.relations.byKind),
      JSON.stringify({ scatter: 2, evolve: 5, return: 2, bridge: 4 }), '四型边数须守恒')
    const matrix = civilizationMatrix()
    eq(matrix.reduce((n, r) => n + r.cells.filter((c) => c.active).length, 0), 17,
      '6×5 活跃矩阵活跃格数须守恒')
    eq(matrix.reduce((n, r) => n + r.cells.filter((c) => c.drift).length, 0), 0,
      '层 activeEras 与阶段 layers 须严格双向等价')
    eq(cov.formationByLayer.lingbao, 9, '灵宝分化承载阵法座数')
    eq(cov.formationByLayer.dongtian, 15, '洞天祖庭承载阵法座数')
    eq(cov.setWithFormations, 30, '带阵法条件的契数须守恒')
    eq(TREASURE_SETS.reduce((n, s) => n + (s.zhens || []).length, 0), 40,
      '契谱阵法条件总数须守恒')
    eq(cov.setByLayer.dongtian, 3, '旧器物口径基线')
    eq(cov.setByCarrierLayer.dongtian, 18, '新承载口径基线')
    ok(cov.setByCarrierLayer.dongtian > cov.setByLayer.dongtian, '承载口径须严格扩层')

    // 展示型常量字段齐备：此前只查「键存在」，label/icon/accent/hint 全无断言
    for (const [k, d] of Object.entries(CIVILIZATION_DRIFT)) {
      eq(d.key, k, `${k} 器物时差 key 须与字典键一致`)
      ok(d.label && d.icon && d.accent && d.hint, `${k} 器物时差展示字段不得缺失`)
    }
    for (const [k, d] of Object.entries(CIVILIZATION_INSTITUTION_DRIFT)) {
      eq(d.key, k, `${k} 制度时差 key 须与字典键一致`)
      ok(d.label && d.icon && d.accent && d.hint, `${k} 制度时差展示字段不得缺失`)
    }
    for (const [k, d] of Object.entries(CIVILIZATION_RELATION_KINDS)) {
      ok(d.name && d.icon && d.accent && d.note, `${k} 演化型展示字段不得缺失`)
    }
    for (const [k, d] of Object.entries(CIVILIZATION_FORMATION_INSTITUTIONS)) {
      eq(d.key, k, `${k} 制度型 key 须与字典键一致`)
      ok(d.name && d.icon && d.accent && d.note && d.era, `${k} 制度型展示字段不得缺失`)
      ok(civilizationStage(d.era), `${k} 制度型发生纪元须有文明阶段`)
    }

    // 页面文明标尺：CIVILIZATION_SCALE 冻结且全部同源，页面不再写死 799 / 999
    ok(Object.isFrozen(CIVILIZATION_SCALE), '文明标尺须冻结')
    eq(CIVILIZATION_SCALE.reunionCap, REUNION_CAP)
    eq(CIVILIZATION_SCALE.hundunFloor, GRADE_POWER.混沌)
    eq(CIVILIZATION_SCALE.panguAxe, PANGU_AXE_POWER)
    eq(CIVILIZATION_SCALE.renzuCeil, ERA_POWER_BAND.renzu.max)
    eq(CIVILIZATION_SCALE.midCeil, ERA_POWER_BAND.wuyao.max)

    // 实证函数返回值此前零直接断言：逐字段钉死，防「有调用无校验」
    const ev = civilizationRelationEvidence(CIVILIZATION_RELATIONS[0], {
      sets: TREASURE_SETS, scenarios: WAR_SCENARIOS, resolve: treasureById,
    })
    eq(ev.key, CIVILIZATION_RELATIONS[0].key)
    eq(ev.from, CIVILIZATION_RELATIONS[0].from)
    eq(ev.to, CIVILIZATION_RELATIONS[0].to)
    ok(ev.total > 0, '首条演化边必须有实证')
    eq(ev.total, Object.values(ev.counts).reduce((a, b) => a + b, 0))
    eq(ev.types, Object.values(ev.counts).filter(Boolean).length)
    eq(ev.setPowers.length, ev.sets.length, '实证契战力清单须与 id 清单等长')
    ok(ev.note.includes(String(ev.counts.sets)), '实证说明须同步计数')

    // 零回归：批次二十六「阵法·修为全面解绑」后，39 局战果基线为 A19 / B17 / 平 3（非预期战力改动须在此之上零偏离）
    const tally = { A: 0, B: 0, draw: 0 }
    for (const sc of WAR_SCENARIOS) {
      const w = confront(buildSpaceEntity(sc.a).entity, buildSpaceEntity(sc.b).entity).winner || 'draw'
      tally[w] += 1
    }
    eq(JSON.stringify(tally), JSON.stringify({ A: 25, B: 18, draw: 2 }), '45 局战果须零回归（11/11 二十九：金刚琢正名 + 四局新事件后基线）')
  }],
  ['文明谱系不变量⑮ · 阶段递降关系四跳闭环、严格顺流、五段全连通', () => {
    // 11/09 新增：文明阶段递降链（道→族→制）与层间演化关系正交，描述
    // 五段时间轴自身的演进。须形成一条贯穿全部五段的单链、严格顺流。
    const trans = CIVILIZATION_STAGE_TRANSITIONS
    length(trans, 4, '阶段递降须 4 跳')
    eq(new Set(trans.map((t) => t.key)).size, trans.length, '递降 key 不得重复')
    const kinds = CIVILIZATION_STAGE_TRANSITION_KINDS
    const nodes = new Set()
    for (const t of trans) {
      ok(kinds[t.kind], `${t.key} 用了未登记的递降型 ${t.kind}`)
      const from = civilizationStage(t.from)
      const to = civilizationStage(t.to)
      ok(from && to, `${t.key} 端点引用了不存在的文明阶段`)
      if (!from || !to) continue
      ok(from.order < to.order, `${t.key} 须严格顺流（文明层级递降）`)
      for (const f of ['key', 'title', 'note']) ok(t[f], `${t.key} 缺字段 ${f}`)
      nodes.add(t.from)
      nodes.add(t.to)
    }
    eq(nodes.size, CIVILIZATION_STAGES.length, '五段文明阶段须全部出现在递降链中')
    // 递降四跳须首尾相接成一条连续路径（无分叉 / 无断点）
    const orderSeq = CIVILIZATION_STAGES.map((s) => s.key)
    let cursor = trans[0].from
    const chainOk = trans.every((t) => {
      if (t.from !== cursor) return false
      cursor = t.to
      return true
    })
    ok(chainOk, '递降四跳须首尾相接成一条连续路径（无分叉 / 无断点）')
    eq(cursor, orderSeq[orderSeq.length - 1], '递降链终点须为最后一段文明阶段')
    // 派生函数须回填阶段名，且与阶段表同源
    const enriched = civilizationStageTransitions()
    eq(enriched.length, trans.length, '派生链长度须一致')
    for (const e of enriched) {
      ok(e.fromName && e.toName && e.kindName, `${e.key} 派生链缺阶段名 / 递降型名`)
      eq(e.fromName, civilizationStage(e.from)?.name, `${e.key} 起点名须与阶段表同源`)
    }
  }],
]
