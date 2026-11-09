/**
 * 遮天·完美三部曲 · 铸器契谱（唯一真源）
 * ===============================================================
 * 洪荒体系是「素材 → 合成契 → 战役」，三部曲此前只有「器物 → 事件」两跳，
 * 中间缺了「器物如何成为器物」这一层。本文件补齐第三根轴：
 *   器物（材料 / 前体 / 产物）→ 铸器契 → 事件谱（实证）→ 演化关系边。
 *
 * 每式契的 relation 指向 CIVILIZATION_RELATIONS 的一条边，因此：
 *   - 契按边分组，天然与「文明对读」的 8 条演化边同一口径；
 *   - 返本类（fanben）契的 power 由 relationCap(rel) 统一封顶，
 *     不另算一遍 239 / 319；其余契 power 不得超过目标层 ceiling。
 *
 * ⚠️ 两套口径不可互代（与洪荒同律）：power 是**契对局面的增益量级**，
 *    result 只是叙事上指认的产物；产物在器物库里的 power 是另一套标尺，
 *    二者不要求相等，守卫钉死「不得互代」。result: null 表示该契不产出
 *    独立器物（散化、相济、温养只改变用法，不新增库内条目）。
 * ⚠️ 契只作文明解读，不参与任何战力 / 胜负 / 位阶计算。
 *
 * 字段约束（由 tests/unit/trilogy.test.mjs 钉死）：
 *   id 唯一且 ^[a-z0-9-]+$；relation / era / requires / result / events 零悬空；
 *   requires ≥1；events ≥1 且至少一局真的用到了该契成员或产物；
 *   era 至少与一个实证事件同纪元；30 件器物 100% 入契、8 条边零空契。
 *
 * 依赖方向：power.js → civilization.js → sets.js；器物 / 事件 id 只引用不
 * import，解析一律由调用方注入，避免与 artifacts.js / eras.js 成环。
 */

import { CIVILIZATION_RELATIONS, relationCap } from './civilization.js'

export const ARTIFACT_SETS = Object.freeze([
  /* ---------- 高原散化：路尽遗器 → 仙帝器 ---------- */
  {
    id: 'tongguan-sanhua', name: '铜棺散化 · 骨灰遗器', relation: 'lujin-xiandiqi', era: 'yuanchu',
    requires: ['sanshi-tongguan', 'shiguan'], result: null, power: 799,
    events: ['tongguan-zizang', 'gaoyuan-shizu'],
    literature: '《圣墟》三世铜棺、石罐骨灰、高原十强者。',
    basis: '路尽遗器不可炼、只能散：铜棺之主自葬后骨灰与石质外泄，后世仙帝器与起源古器皆取这一脉前史遗泽。',
    chronicle: '原初之世的最高器物不以完整形态传世，而是化作骨灰、石罐与不祥，成为其后一切仙帝器的源材料。',
  },
  {
    id: 'zuzhong-yize', name: '祖种遗泽 · 前史入器', relation: 'lujin-xiandiqi', era: 'diluo',
    requires: ['huafen-zuzhong', 'shiguan'], result: null, power: 760,
    events: ['huafen-pingluan', 'shihai-xiandi'],
    literature: '《圣墟》花粉女帝、上苍祖种；《完美世界》尸骸仙帝、大罗剑胎。',
    basis: '花粉路祖种与石罐骨灰同属原初一脉，女帝殒身后遗泽散入上苍与诸天，直到帝落时代才被首位仙帝以器承之。',
    chronicle: '前史的进化之根没有随女帝消失，而是在帝落时代化作仙帝器的道纹底本，跨书续上了路尽之因。',
  },

  /* ---------- 帝器降格：仙帝器 → 仙王器 ---------- */
  {
    id: 'diqi-jiangge', name: '帝器降格 · 仙古残塔', relation: 'xiandiqi-xianwangqi', era: 'xiangu',
    requires: ['daluoluo-jiantai', 'gugu', 'baiguzhang'], result: 'xiaota', power: 621,
    events: ['qiyuan-gugi', 'xiangu-dazhan'],
    literature: '《完美世界》起源古器、仙古祖坛、小塔历多主。',
    basis: '仙帝器失主、起源古器被用以开异域葬域，其残片与法则在仙古大战中降为仙王器层级，小塔即历多主而降。',
    chronicle: '仙古一战折尽的不只是仙王，还有前代帝器的位阶：自此最高器物再无完整传承，只剩残器与遗法。',
  },
  {
    id: 'jiantai-kuaji', name: '剑胎跨纪 · 界海归主', relation: 'xiandiqi-xianwangqi', era: 'luangu',
    requires: ['daluoluo-jiantai', 'xiaota'], result: null, power: 600,
    events: ['jiehai-zhanhei', 'qianshi-yiqi'],
    literature: '《完美世界》界海、大罗剑胎；《圣墟》前史遗器重现。',
    basis: '同一件仙帝器在帝落、乱古、复苏三度易主，每次现世都压过当期王器，却始终不入库为新器。',
    chronicle: '石昊于界海持剑胎斩黑暗四帝，残塔随行；前史源器跨纪沿用不计文明时差，是「遗泽」而非「借用」。',
  },

  /* ---------- 仙古遗法：仙王器 → 仙器 ---------- */
  {
    id: 'xiangu-yifa', name: '仙古遗法 · 绿铜成鼎', relation: 'xianwangqi-xianqi', era: 'shenhua',
    requires: ['xiangu-zutan', 'wanwutu'], result: 'chengxian-ding', power: 319,
    events: ['shixiong-yunluo', 'dizun-tianting'],
    literature: '《遮天》帝尊成仙鼎、绿铜鼎；《完美世界》仙古祖坛、万物土。',
    basis: '仙古祖坛的符文与万物土的生机被后世以真仙级材料仿铸，才有神话时代聚万道的成仙鼎。',
    chronicle: '仙王满地的时代留下的不是器，是法；帝尊把这份遗法收进一尊鼎，试图替整个人道打开仙路。',
  },

  /* ---------- 人道仿仙：仙器 → 帝兵 ---------- */
  {
    id: 'rendao-fangxian', name: '人道仿仙 · 皇兵之始', relation: 'xianqi-dibing', era: 'taigu',
    requires: ['qingtong-xiandian', 'chengxian-ding'], result: 'busi-tiandao', power: 239,
    events: ['jiulong-laguan', 'busi-tianhuang'],
    literature: '《遮天》不死天皇、不死天刀、成仙鼎；九龙拉棺所牵的仙古线索。',
    basis: '仙路断绝后，古皇以仙器形制为范、以仙域残金为材铸皇兵，不死天刀是这一范式的开端。',
    chronicle: '人道不再能成仙，便仿仙器而铸极道帝兵；太古皇兵自此成为此后一切帝兵的祖宗法式。',
  },
  {
    id: 'huangbing-fanshi', name: '仙药入器 · 古皇定式', relation: 'xianqi-dibing', era: 'taigu',
    requires: ['jiuzhuan-xiandan', 'changsheng-yao'], result: 'taihuang-jian', power: 220,
    events: ['chengxianlu-kai', 'guhuang-bingqi'],
    literature: '《遮天》九转仙丹、不死药、太皇剑、古皇并起。',
    basis: '九转仙丹与不死药续的是寿元，古皇却把这份生机炼进兵刃，补上人道帝兵最缺的长存之性。',
    chronicle: '神话时代举教飞仙失败后，仙药从「飞仙之资」降为「铸兵之用」，太古皇兵由此批量成型。',
  },

  /* ---------- 帝兵解体：帝兵 → 仙珍 ---------- */
  {
    id: 'dibing-jieti', name: '帝兵解体 · 仙金归材', relation: 'dibing-xianzhen', era: 'huanggu',
    requires: ['tuntian-moguan', 'wushi-zhong'], result: 'longwen-heijin', power: 126,
    events: ['henren-tuntian', 'heian-dongluan'],
    literature: '《遮天》吞天魔罐、无始钟、龙纹黑金、黑暗动乱。',
    basis: '帝兵失主或战时自毁，仙金与母气重回材料层，等下一次铸兵；这也是仙珍层贯穿三部曲的原因。',
    chronicle: '黑暗动乱里极道帝兵以命相搏，器可毁而材不灭，荒古留下的仙金后来又进了叶凡的天帝鼎。',
  },

  /* ---------- 仙金铸兵（返本）：仙珍 → 帝兵，守 80% 封顶 ---------- */
  {
    id: 'muqi-zhuding', name: '母气铸鼎 · 天帝成器', relation: 'xianzhen-dibing', era: 'houhuanggu',
    requires: ['wanwu-muqi', 'xianlei-lvjin', 'longwen-heijin'], result: 'tiandi-ding', power: 239,
    events: ['shengti-niliu', 'tiandi-dingcheng'],
    literature: '《遮天》叶凡以万物母气铸天帝鼎；《完美世界》石昊以母气筑基。',
    basis: '材料层返本为帝兵的标准样本：母气为根、仙金为骨，合算恰取帝兵层理论极限的 80% 封顶。',
    chronicle: '末法时代最难成器的一世，叶凡偏以最基础的万物母气铸出天帝鼎，扫平禁区、终结黑暗动乱。',
  },
  {
    id: 'xianjin-zhulu', name: '三金合炉 · 恒宇定式', relation: 'xianzhen-dibing', era: 'taigu',
    requires: ['huangxue-chijin', 'daojie-huangjin', 'shenhen-zijin'], result: 'hengyu-lu', power: 210,
    events: ['dizun-tianting', 'guhuang-bingqi', 'jiuda-shengti'],
    literature: '《遮天》恒宇炉、太阴太阳圣皇、仙金谱。',
    basis: '三种仙金合炉是太古皇兵的通用配方，合算低于母气铸鼎，故列为返本契的下阶。',
    chronicle: '神话天庭崩散的紫金、古皇并起的赤金与圣体补器的道劫黄金，最终汇成一炉护世之器。',
  },
  {
    id: 'shengti-buqi', name: '圣体补器 · 虚空镜全', relation: 'xianzhen-dibing', era: 'huanggu',
    requires: ['daojie-huangjin', 'changsheng-yao'], result: 'xukong-jing', power: 200,
    events: ['jiuda-shengti', 'heian-dongluan'],
    literature: '《遮天》九大圣体、虚空大帝、虚空镜、道劫黄金。',
    basis: '九大圣体接力护世，以道劫黄金与不死药反复补器，直到虚空大帝证道，镜才成极道。',
    chronicle: '一件帝兵不必由一位大帝一次铸成；荒古最漫长的一次铸器，是几代圣体用命续出来的。',
  },

  /* ---------- 红尘温养（返本）：帝兵 → 仙器，守 80% 封顶 ---------- */
  {
    id: 'qingdi-wenyang', name: '青帝温养 · 帝身化仙', relation: 'dibing-xianqi', era: 'houhuanggu',
    requires: ['qingdi-bing', 'changsheng-yao'], result: null, power: 319,
    events: ['heian-dongluan', 'hongchen-xian'],
    literature: '《遮天》青帝「万古青天一株莲」、欲以帝身化仙；长生药。',
    basis: '帝兵经红尘仙长久温养可显仙器之威，但本体位阶不变，故不入库为新器；末法以帝身成仙即此路。',
    chronicle: '荒古之后唯一证道者没有另铸一器，而是想把自身与帝兵一同养过那道仙门。',
  },
  {
    id: 'xukong-wenyang', name: '双鼎同温 · 红尘显仙', relation: 'dibing-xianqi', era: 'houhuanggu',
    requires: ['xukong-jing', 'tiandi-ding', 'chengxian-ding'], result: null, power: 300,
    events: ['heian-dongluan', 'hongchen-xian'],
    literature: '《遮天》叶凡举天庭飞仙、天帝鼎、成仙鼎、虚空镜。',
    basis: '末法之人以帝身成仙，靠的是仙器遗法与两代帝兵互相温养，而非任何一件器物单独晋阶。',
    chronicle: '叶凡逆活九世、与狠人无始段德共开残缺仙域，人道帝兵在红尘里第一次显出仙器之用。',
  },

  /* ---------- 王法加持（相济）：仙器 ↔ 仙王器，不晋阶 ---------- */
  {
    id: 'wangfa-jiachi', name: '王法加持 · 帝关显威', relation: 'xianqi-xianwangqi', era: 'luangu',
    requires: ['qingtong-xiandian', 'xiaota'], result: null, power: 399,
    events: ['diguan-dazhan'],
    literature: '《完美世界》帝关大战、小塔、青铜仙殿残法。',
    basis: '仙器受仙王法则加持而显王器之威，本体位阶不变，故只记相济、不记晋阶。',
    chronicle: '石昊与十冠王、谪仙同守帝关时，人道绝巅之局里响的却是仙古残塔与仙殿的旧法。',
  },
  {
    id: 'shengji-xiangji', name: '生机相济 · 树与不死药', relation: 'xianqi-xianwangqi', era: 'jueling',
    requires: ['shijieshu-youmiao', 'changsheng-yao'], result: null, power: 380,
    events: ['liushan-jiuchu', 'diqiu-fusu'],
    literature: '《完美世界》世界树幼苗、柳神；《遮天》不死药；《圣墟》复苏异人灵根。',
    basis: '王器级世界树与真仙级不死药同为生机一脉，跨书相济而各自位阶不改，是「天地在衰、生之力不衰」的物证。',
    chronicle: '柳神九进九出异域留下的根，与荒古不死药留下的种，在地球复苏时以另一种形态同时发芽。',
  },
  {
    id: 'sandi-gongming', name: '三帝共鸣 · 高原尽出', relation: 'xianqi-xianwangqi', era: 'gaoyuan',
    requires: ['tiandi-ding', 'daluoluo-jiantai', 'wushi-zhong'], result: null, power: 620,
    events: ['sandi-lianshou', 'jidao-zhishang'],
    literature: '《圣墟》三帝联手、「在，我一直都在」、高原终局。',
    basis: '路尽之世六层器物同时活跃，仙帝器、王器残塔与人道帝兵同现高原；相济而不相代，是矩阵末段全亮的实证。',
    chronicle: '荒天帝、叶天帝与楚风跨书并肩，大罗剑胎、天帝鼎、无始钟同现，三部曲所有器物伏线在此收束。',
  },

  /* ---------- 散材流通：帝兵 → 仙珍，材料层不断 ---------- */
  {
    id: 'yinyang-liutong', name: '散材流通 · 界石载金', relation: 'dibing-xianzhen', era: 'jueling',
    requires: ['yongheng-lanjin', 'shijie-shi'], result: null, power: 120,
    events: ['yinyang-tonglu'],
    literature: '《圣墟》小阴间与阳间、世界石、永恒蓝金、场域之路。',
    basis: '帝兵解体后的仙金与复苏时代才现世的界石，在阴阳两间重新成为跨界通货；材料层不随纪元更替而断。',
    chronicle: '到了旧法尽绝的复苏之世，最管用的反而是最底层的材料：一块界石、一撮蓝金，就能接通两个世界。',
  },
])

/** id → 契。 */
export const setById = (id) => ARTIFACT_SETS.find((s) => s.id === id)

/** 按演化边分组（页面与守卫共用，不另写一份分组表）。 */
export const setsByRelation = (key) => ARTIFACT_SETS.filter((s) => s.relation === key)

/** 每式契挂在哪个演化边上；kind / 目标层一律由这条边派生，契不自存一份。 */
export const setRelationOf = (set) => CIVILIZATION_RELATIONS.find((r) => r.key === set?.relation)

/** 契的器物覆盖 = 成员 ∪ 产物（产物也是体系内的器物，故计入 100% 入契）。 */
export const setArtifactIds = (set) => [...new Set([
  ...(set?.requires || []),
  ...(set?.result ? [set.result] : []),
])]

/** 返本契的 80% 封顶；非返本契返回 null。算法唯一真源在 civilization.js。 */
export const setCapOf = (set) => {
  const rel = setRelationOf(set)
  return rel?.kind === 'fanben' ? relationCap(rel) : null
}

/** 契的文明承载层（成员 ∪ 产物所属层），resolve 由调用方注入。 */
export const setLayersOf = (set, resolve) => (typeof resolve === 'function'
  ? [...new Set(setArtifactIds(set).map(resolve).filter(Boolean).map((a) => a.layer))]
  : [])

const ALL_SET_ARTIFACT_IDS = ARTIFACT_SETS.flatMap(setArtifactIds)

/** 契谱规模摘要，页面与守卫共用。 */
export const SET_SUMMARY = Object.freeze({
  total: ARTIFACT_SETS.length,
  relationCount: [...new Set(ARTIFACT_SETS.map((s) => s.relation))].length,
  artifactCount: [...new Set(ALL_SET_ARTIFACT_IDS)].length,
  evidenceTotal: ARTIFACT_SETS.reduce((n, s) => n + s.events.length, 0),
})
