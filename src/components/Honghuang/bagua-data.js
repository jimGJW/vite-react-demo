/* =====================================================================
   八卦阵（乾 · 兑 · 离 · 震 · 巽 · 坎 · 艮 · 坤 + 中宫太极）
   ---------------------------------------------------------------------
   与「九宫八卦阵」区分：九宫突出洛书幻方数与九宫格，本阵突出「八卦本身」——
   八纯卦的卦象、三爻、卦德、配属，按《周易·说卦》后天方位环布，中心为太极。

   诚实分层（沿用 jiugong-data 的考据规矩）：
   - quote / origin   → 《周易·说卦》《易经》原文，可核实
   - image / virtue   → 卦象与卦德，《说卦》明载，可核
   - family/body/animal → 《说卦》所传配属，通行
   - lore             → 「以八卦布阵」来自演义／小说，属演绎

   数据被 BaguaArray 组件与 tests/unit/bagua.test.mjs 复用。
   ===================================================================== */

/** 后天八卦标准序（Unicode 卦符 U+2630 起即按此序排列） */
export const BAGUA_ORDER = ['乾', '兑', '离', '震', '巽', '坎', '艮', '坤']
/** 三爻（自下而上，1 为阳爻），与 jiugong-data 同一真源 */
export const LINES_YAO = { 乾: '111', 兑: '110', 离: '101', 震: '100', 巽: '011', 坎: '010', 艮: '001', 坤: '000' }
/** 《说卦》后天方位：坎北、离南、震东、兑西、艮东北、巽东南、坤西南、乾西北 */
export const GUA_DIR = { 坎: '北', 坤: '西南', 震: '东', 巽: '东南', 乾: '西北', 兑: '西', 艮: '东北', 离: '南' }
/** 方位 → 角度（度）：北在上、顺时针（与星斗盘／九宫盘同向） */
export const DIR_ANGLE = { 北: 0, 东北: 45, 东: 90, 东南: 135, 南: 180, 西南: 225, 西: 270, 西北: 315 }

export const BAGUA = [
  {
    key: '乾',
    symbol: '☰',
    lines: '111',
    virtue: '健',
    image: '天',
    direction: '西北',
    family: '父',
    body: '首',
    animal: '马',
    origin: '《周易·说卦》',
    quote: '乾，健也……乾为天，为圜，为君，为父。',
    lore: '阵中乾位在西北，六爻皆阳，主「刚健不息」的开阵之气。',
  },
  {
    key: '兑',
    symbol: '☱',
    lines: '110',
    virtue: '悦',
    image: '泽',
    direction: '西',
    family: '少女',
    body: '口',
    animal: '羊',
    origin: '《周易·说卦》',
    quote: '兑，说也……兑为泽，为少女，为巫。',
    lore: '阵中兑位在西，上缺之象，主「和悦而缺」的收束之气。',
  },
  {
    key: '离',
    symbol: '☲',
    lines: '101',
    virtue: '丽',
    image: '火',
    direction: '南',
    family: '中女',
    body: '目',
    animal: '雉',
    origin: '《周易·说卦》',
    quote: '离，丽也……离为火，为日，为中女。',
    lore: '阵中离位在南，中虚之象，主「光明附丽」的焕明之气。',
  },
  {
    key: '震',
    symbol: '☳',
    lines: '100',
    virtue: '动',
    image: '雷',
    direction: '东',
    family: '长男',
    body: '足',
    animal: '龙',
    origin: '《周易·说卦》',
    quote: '震，动也……帝出乎震……震为雷，为长男。',
    lore: '阵中震位在东，一阳初动，主「惊雷始发」的发动之气。',
  },
  {
    key: '巽',
    symbol: '☴',
    lines: '011',
    virtue: '入',
    image: '风',
    direction: '东南',
    family: '长女',
    body: '股',
    animal: '鸡',
    origin: '《周易·说卦》',
    quote: '巽，入也……巽为木，为风，为长女。',
    lore: '阵中巽位在东南，二阳在上，主「无孔不入」的渗透之气。',
  },
  {
    key: '坎',
    symbol: '☵',
    lines: '010',
    virtue: '陷',
    image: '水',
    direction: '北',
    family: '中男',
    body: '耳',
    animal: '豕',
    origin: '《周易·说卦》',
    quote: '坎，陷也……坎为水，为月，为中男。',
    lore: '阵中坎位在北，中满之象，主「险陷而藏」的幽深之气。',
  },
  {
    key: '艮',
    symbol: '☶',
    lines: '001',
    virtue: '止',
    image: '山',
    direction: '东北',
    family: '少男',
    body: '手',
    animal: '狗',
    origin: '《周易·说卦》',
    quote: '艮，止也……艮为山，为径路，为少男。',
    lore: '阵中艮位在东北，一阳在上，主「止而后定」的镇守之气。',
  },
  {
    key: '坤',
    symbol: '☷',
    lines: '000',
    virtue: '顺',
    image: '地',
    direction: '西南',
    family: '母',
    body: '腹',
    animal: '牛',
    origin: '《周易·说卦》',
    quote: '坤，顺也……坤为地，为母，为布。',
    lore: '阵中坤位在西南，六爻皆阴，主「厚载包容」的归藏之气。',
  },
]

/** 中宫：太极（无卦，居中，象征无极而太极） */
export const TAIJI = {
  key: 'taiji',
  name: '太极',
  symbol: '☯',
  image: '无极而太极',
  direction: '中',
  lore: '《周易·系辞》：易有太极，是生两仪。八卦由太极而出，故八卦阵以太极居枢。',
}

export const BAGUA_COUNT = BAGUA.length // 8
export const GUA_BY_KEY = BAGUA.reduce((acc, g) => {
  acc[g.key] = g
  return acc
}, {})

/** 八卦配色（八纯卦各取一鲜明色，便于在阵盘与八卦全图里区分彼此） */
export const GUA_COLOR = {
  乾: '#fbbf24', // 天/金 · 金
  兑: '#2dd4bf', // 泽 · 青绿
  离: '#fb7185', // 火 · 朱红
  震: '#34d399', // 雷 · 翠绿
  巽: '#22d3ee', // 风 · 青
  坎: '#60a5fa', // 水 · 蓝
  艮: '#a78bfa', // 山 · 紫
  坤: '#f472b6', // 地 · 粉
}
BAGUA.forEach((g) => { g.color = GUA_COLOR[g.key] })
/** 八纯卦按方位角的排序（用于环布） */
export const GUA_RING = BAGUA.map((g) => ({ ...g, angle: DIR_ANGLE[g.direction] }))

/** 三爻取反（阳↔阴），即「错卦」算法：乾☰(111) 错 坤☷(000) */
const invertLines = (lines) => lines.split('').map((c) => (c === '1' ? '0' : '1')).join('')
/** 三爻倒置（自下而上 ↔ 自上而下），即「综卦」算法：震☳(100) 综 艮☶(001) */
const reverseLines = (lines) => lines.split('').reverse().join('')

/**
 * 错卦（对卦）：六爻全反，纯卦层面即三爻全反。
 * @param {string} key 卦名
 * @returns {string} 错卦名
 */
export const guaCuo = (key) => {
  const target = invertLines(GUA_BY_KEY[key].lines)
  return BAGUA.find((g) => g.lines === target).key
}

/**
 * 综卦（覆卦）：整卦上下倒置。部分纯卦倒置后仍是自身（乾/离/坎/坤）。
 * @param {string} key 卦名
 * @returns {string} 综卦名（若为自身则返回同 key）
 */
export const guaZong = (key) => {
  const target = reverseLines(GUA_BY_KEY[key].lines)
  const g = BAGUA.find((x) => x.lines === target)
  return g ? g.key : key
}
