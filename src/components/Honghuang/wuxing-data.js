/* =====================================================================
   五行阵（金 · 木 · 水 · 火 · 土）
   ---------------------------------------------------------------------
   传统五行学说可视化：五方定位（东木 / 南火 / 中土 / 西金 / 北水）、
   相生（木→火→土→金→水→木）、相克（木→土→水→火→金→木），
   以及每行的配属（神兽 / 星宿 / 色 / 季 / 脏 / 味 / 数）。

   诚实分层（沿用本模块「数字要对得上、来历要分清」的原则）：
   - quote / origin   → 先秦两汉古籍原文（《尚书·洪范》《礼记·月令》
                        《黄帝内经·素问》），可核实
   - common           → 后世术数与四象神兽配属（青龙白虎朱雀玄武黄龙），通行
   - lore             → 「以五行布阵」本身来自演义／小说，属演绎

   数据被 WuxingArray 组件与 tests/unit/wuxing.test.mjs 复用，
   任何一处改坏（相生相克不自洽、五行不是 5、配属缺失）单测都会红。
   ===================================================================== */

/** 五行五色（与四象同系：青木 / 赤火 / 黄中 / 白金 / 黑水） */
export const WUXING = [
  {
    key: 'mu',
    name: '木',
    element: '木',
    direction: '东',
    color: '#22d3ee',
    season: '春',
    organ: '肝',
    taste: '酸',
    number: 3,
    animal: '青龙',
    star: '角宿（东方苍龙之角）',
    virtue: '生发 · 曲直',
    /** 相生：木生火（我生）、水生木（生我） */
    sheng: { from: 'shui', to: 'huo' },
    /** 相克：木克土（我克）、金克木（克我） */
    ke: { from: 'jin', to: 'tu' },
    origin: '《礼记·月令》／《黄帝内经·素问》',
    quote: '东方生风，风生木……其音角，其数八。',
    common: '四象之青龙，东方木德之兽；小说以木气主「万物生发」，阵中掌青气一脉。',
    lore: '阵中木位在东，青龙盘其方，主「一切可再长一遍」的回春之气。',
  },
  {
    key: 'huo',
    name: '火',
    element: '火',
    direction: '南',
    color: '#fb7185',
    season: '夏',
    organ: '心',
    taste: '苦',
    number: 2,
    animal: '朱雀',
    star: '柳宿（南方朱鸟之喙）',
    virtue: '炎上 · 明丽',
    sheng: { from: 'mu', to: 'tu' },
    /** 相克：火克金（我克）、水克火（克我） */
    ke: { from: 'shui', to: 'jin' },
    origin: '《尚书·洪范》／《礼记·月令》',
    quote: '火曰炎上……南方火也，其帝炎帝，其佐朱明。',
    common: '四象之朱雀，南方火德之禽；小说以火气主「焚尽与淬炼」。',
    lore: '阵中火位在南，朱雀翔其方，主「破而后立」的烈气。',
  },
  {
    key: 'tu',
    name: '土',
    element: '土',
    direction: '中',
    color: '#fbbf24',
    season: '长夏（四时寄旺）',
    organ: '脾',
    taste: '甘',
    number: 5,
    animal: '黄龙 · 后土',
    star: '轩辕（中央黄帝之星）',
    virtue: '稼穑 · 承载',
    sheng: { from: 'huo', to: 'jin' },
    /** 相克：土克水（我克）、木克土（克我） */
    ke: { from: 'mu', to: 'shui' },
    origin: '《尚书·洪范》／《礼记·月令》',
    quote: '土爰稼穑……中央土也，其帝黄帝，其佐后土。',
    common: '黄龙居中央、后土为社神；五行以土为枢，寄旺于四时。',
    lore: '阵中土位在中，黄龙镇其枢，主「万气归一」的承载。',
  },
  {
    key: 'jin',
    name: '金',
    element: '金',
    direction: '西',
    color: '#e2e8f0',
    season: '秋',
    organ: '肺',
    taste: '辛',
    number: 4,
    animal: '白虎',
    star: '昴宿（西方白虎之毛）',
    virtue: '从革 · 肃杀',
    sheng: { from: 'tu', to: 'shui' },
    /** 相克：金克木（我克）、火克金（克我） */
    ke: { from: 'huo', to: 'mu' },
    origin: '《尚书·洪范》／《礼记·月令》',
    quote: '金曰从革……西方金也，其帝少皞，其佐蓐收。',
    common: '四象之白虎，西方金德之兽；小说以金气主「锋刃与收敛」。',
    lore: '阵中金位在西，白虎啸其方，主「破阵之锋」的煞气。',
  },
  {
    key: 'shui',
    name: '水',
    element: '水',
    direction: '北',
    color: '#818cf8',
    season: '冬',
    organ: '肾',
    taste: '咸',
    number: 1,
    animal: '玄武',
    star: '斗宿（北方玄武之斗）',
    virtue: '润下 · 幽藏',
    sheng: { from: 'jin', to: 'mu' },
    /** 相克：水克火（我克）、土克水（克我） */
    ke: { from: 'tu', to: 'huo' },
    origin: '《尚书·洪范》／《礼记·月令》',
    quote: '水曰润下……北方水也，其帝颛顼，其佐玄冥。',
    common: '四象之玄武，北方水德之龟蛇；小说以水气主「凝寒与幽潜」。',
    lore: '阵中水位在北，玄武伏其方，主「气不外泄」的幽藏。',
  },
]

/** 相生序（木→火→土→金→水→木），用于常驻「两环」图例与重布局 */
export const SHENG_CYCLE = ['mu', 'huo', 'tu', 'jin', 'shui']
/** 相克序（木→土→水→火→金→木），用于常驻「两环」图例与重布局 */
export const KE_CYCLE = ['mu', 'tu', 'shui', 'huo', 'jin']

/** 五行的相生环（闭链，依次相邻） */
export const SHENG = [
  { from: 'mu', to: 'huo' },
  { from: 'huo', to: 'tu' },
  { from: 'tu', to: 'jin' },
  { from: 'jin', to: 'shui' },
  { from: 'shui', to: 'mu' },
]

/** 五行的相克环（闭链，间隔一位） */
export const KE = [
  { from: 'mu', to: 'tu' },
  { from: 'tu', to: 'shui' },
  { from: 'shui', to: 'huo' },
  { from: 'huo', to: 'jin' },
  { from: 'jin', to: 'mu' },
]

/** 中宫（土）单独标出，阵盘中心位 */
export const CENTER_KEY = 'tu'
export const WUXING_COUNT = WUXING.length // 5
export const PHASE_COUNT = WUXING.length

/** 查表：key → 五行条目 */
export const WUXING_BY_KEY = WUXING.reduce((acc, w) => {
  acc[w.key] = w
  return acc
}, {})

/** 方位 → 角度（度）：北在上、顺时针（与星斗盘／九宫盘同向） */
export const DIR_ANGLE = { 北: 0, 东: 90, 南: 180, 西: 270, 中: 0 }

/**
 * 两元素间的关系（以 selKey 为主体）。
 * 返回 '生我'（selKey 被 otherKey 生）/ '我生'（selKey 生 otherKey）/
 * '克我'（selKey 被 otherKey 克）/ '我克'（selKey 克 otherKey）/ null（同一元素）。
 * 数据源自每个元素的 sheng / ke 字段，与 SHENG / KE 两环自洽。
 * @param {string} selKey 主体元素 key
 * @param {string} otherKey 另一元素 key
 * @returns {('生我'|'我生'|'克我'|'我克'|null)} 关系标签
 */
export const wuxingRelation = (selKey, otherKey) => {
  if (selKey === otherKey) return null
  const s = WUXING_BY_KEY[selKey]
  if (!s) return null
  if (s.sheng.to === otherKey) return '我生'
  if (s.sheng.from === otherKey) return '生我'
  if (s.ke.to === otherKey) return '我克'
  if (s.ke.from === otherKey) return '克我'
  return null
}

/** 关系 → 类别（生系／克系），用于连线着色 */
export const REL_KIND = { 生我: 'sheng', 我生: 'sheng', 克我: 'ke', 我克: 'ke' }
