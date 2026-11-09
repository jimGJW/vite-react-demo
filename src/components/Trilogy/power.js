/**
 * 遮天·完美三部曲 · 战力标尺与纪元量级带（唯一真源）
 * ===============================================================
 * ⚠️ 原著从未给出数值战力。本文件是**为跨书对读而设的推演刻度**，把
 *    「人道 → 仙道 → 路尽」的生命层次压成一条可比较的量级轴，供事件谱
 *    与器物文明层引用；它不是官方设定，也不与洪荒体系的数值互通。
 *    与洪荒盘古斧同为 1288 只表示两套标尺共用同一「天花板刻度」，
 *    **不代表两书人物/器物战力可直接比较**。
 *
 * 三条已被读者广泛接受的对照（写进公理并由守卫钉死）：
 *   ① 《遮天》大帝 / 古皇 ≈ 《完美世界》至尊，都是「人道绝巅」；
 *      《遮天》红尘仙 ≈ 真仙，是末法时代以帝身成仙。
 *   ② 《完美世界》仙帝 = 《圣墟》路尽级；其上还有祭道 / 祭道之上。
 *   ③ 三书低阶名称不同（搬血·洞天 / 轮海·道宫 / 觉醒·枷锁），
 *      但都属「筑基」，由 REALM_GRADES.aliases 一处对照，不各写一份。
 *
 * 两套口径不可互代（仿洪荒 gradePower.js）：
 *   ① 境界位阶层：REALM_GRADES 的 ceiling 是各档**理论极限**；
 *   ② 事件量级层：ERA_POWER_BAND 是事件在文明史中的量级带，
 *      由 CHRONICLE_EVENTS[].power 落位，与人物实时战力无关。
 *
 * 本文件不依赖任何其它模块，civilization.js / eras.js / artifacts.js
 * 一律从这里取刻度，禁止另写 999 / 1288 这类字面量。
 */

/** 全标尺天花板：祭道之上（铜棺之主 / 三世铜棺之主）。 */
export const TRILOGY_PEAK = 1288

/**
 * 九档境界「理论极限」。floor 为上一档 ceiling + 1，首尾闭合。
 * aliases 是三书同层次的常见叫法，属对照说明而非严格换算。
 */
export const REALM_GRADES = Object.freeze([
  {
    key: 'zhuji', name: '筑基', ceiling: 45, floor: 1, order: 1,
    aliases: { perfect: '搬血 · 洞天 · 化灵', zhetian: '轮海 · 道宫', shengxu: '觉醒 · 枷锁 · 逍遥' },
    tenet: '肉身与神力启蒙，三书名称不同、生命层次相同。',
  },
  {
    key: 'zunzhe', name: '尊者', ceiling: 99, floor: 46, order: 2,
    aliases: { perfect: '铭纹 · 列阵 · 尊者', zhetian: '四极 · 化龙', shengxu: '观想 · 餐霞 · 塑形' },
    tenet: '神通初成，一方宗门骨干。',
  },
  {
    key: 'shengzhe', name: '圣者', ceiling: 158, floor: 100, order: 3,
    aliases: { perfect: '神火 · 真一 · 圣祭', zhetian: '仙台一 · 仙台二（大能）', shengxu: '金身 · 亚圣 · 圣者' },
    tenet: '教祖 / 圣主级，镇一域。',
  },
  {
    key: 'dadi', name: '至尊 · 大帝', ceiling: 299, floor: 159, order: 4,
    aliases: { perfect: '天神 · 虚道 · 斩我 · 遁一 · 至尊', zhetian: '仙台三…八（王者 → 大帝 / 古皇）', shengxu: '映照 · 神祇 · 天尊 → 大能' },
    tenet: '人道绝巅：遮天大帝与完美至尊同层，但末法时代大帝有寿元之限。',
  },
  {
    key: 'zhenxian', name: '真仙 · 红尘仙', ceiling: 399, floor: 300, order: 5,
    aliases: { perfect: '真仙', zhetian: '红尘仙（叶凡逆活九世）', shengxu: '大宇 · 究极 · 究宇合一' },
    tenet: '长生不朽，超脱轮回；末法以帝身成仙者亦归此层。',
  },
  {
    key: 'xianwang', name: '仙王', ceiling: 599, floor: 400, order: 6,
    aliases: { perfect: '仙王（含巨头 / 无上 / 绝顶）', zhetian: '仙域仙王（本书未正面展开）', shengxu: '仙王级 · 魂河准无上' },
    tenet: '统御仙域、法则加身；仙古大战的主要参战层。',
  },
  {
    key: 'zhunxiandi', name: '准仙帝', ceiling: 777, floor: 600, order: 7,
    aliases: { perfect: '准仙帝（界海四帝）', zhetian: '—', shengxu: '道祖 · 魂河无上 · 终极进化者' },
    tenet: '踏帝路，一念可灭仙王；乱古末期与界海的主战场。',
  },
  {
    key: 'xiandi', name: '仙帝 · 路尽', ceiling: 999, floor: 778, order: 8,
    aliases: { perfect: '仙帝（荒天帝）', zhetian: '荒 / 叶后世所证', shengxu: '路尽级 · 主祭者' },
    tenet: '诸天至高，可逆时间长河、独断万古。',
  },
  {
    key: 'jidao', name: '祭道 · 祭道之上', ceiling: TRILOGY_PEAK, floor: 1000, order: 9,
    aliases: { perfect: '—（上苍之上另有天地）', zhetian: '—', shengxu: '祭道 · 祭道之上 · 超脱' },
    tenet: '铜棺之主所证，路尽之上的极限；花粉女帝曾至祭道。',
  },
])

/** 按 key 取境界档。 */
export const realmGrade = (key) => REALM_GRADES.find((g) => g.key === key)

/** 数值落入哪一档（页首标尺与守卫共用）。 */
export function gradeOfPower(value) {
  if (typeof value !== 'number') return null
  return REALM_GRADES.find((g) => value >= g.floor && value <= g.ceiling) || null
}

/**
 * 《完美世界》主线晋阶链，19 步贯通人道 → 仙道 → 路尽。
 * 遮天 / 圣墟的别名一律由所属 grade 的 aliases 派生，不在此另写。
 */
export const REALM_LADDER = Object.freeze([
  { key: 'banxue', name: '搬血', grade: 'zhuji' },
  { key: 'dongtian', name: '洞天', grade: 'zhuji' },
  { key: 'hualing', name: '化灵', grade: 'zhuji' },
  { key: 'mingwen', name: '铭纹', grade: 'zunzhe' },
  { key: 'liezhen', name: '列阵', grade: 'zunzhe' },
  { key: 'zunzhe-jing', name: '尊者', grade: 'zunzhe' },
  { key: 'shenhuo', name: '神火', grade: 'shengzhe' },
  { key: 'zhenyi', name: '真一', grade: 'shengzhe' },
  { key: 'shengji', name: '圣祭', grade: 'shengzhe' },
  { key: 'tianshen', name: '天神', grade: 'dadi' },
  { key: 'xudao', name: '虚道', grade: 'dadi' },
  { key: 'zhanwo', name: '斩我', grade: 'dadi' },
  { key: 'dunyi', name: '遁一', grade: 'dadi' },
  { key: 'zhizun', name: '至尊', grade: 'dadi' },
  { key: 'zhenxian-jing', name: '真仙', grade: 'zhenxian' },
  { key: 'xianwang-jing', name: '仙王', grade: 'xianwang' },
  { key: 'zhunxiandi-jing', name: '准仙帝', grade: 'zhunxiandi' },
  { key: 'xiandi-jing', name: '仙帝', grade: 'xiandi' },
  { key: 'jidao-jing', name: '祭道', grade: 'jidao' },
])

/**
 * 纪元量级带的**声明式真源**：每段只声明「上下界取哪一档境界档的哪个边界」
 * 与展示名，min / max / label 全在下方派生。
 * 这样 10 段带的 20 个数字不再散成「数值 + 标签字符串」两份手写真源，
 * 境界档一改，量级带与标签自动跟随（守卫⑬钉死双向一致）。
 * 天地越往后越衰（末法、绝灵），但个体反而走到路尽头，因此
 * 「后段纪元的带跨度最大」是设定使然，不是数据脏。
 * ⚠️ boundary 只能是 'floor' | 'ceiling'；eras.js 不得自带 min/max，一律从这里取。
 */
export const ERA_BAND_SPAN = Object.freeze({
  yuanchu: { name: '原初 · 诡异', min: ['xiandi', 'ceiling'], max: ['jidao', 'ceiling'] },
  diluo: { name: '尸骸 · 帝落', min: ['zhunxiandi', 'floor'], max: ['xiandi', 'ceiling'] },
  xiangu: { name: '仙古纪元', min: ['dadi', 'ceiling'], max: ['zhunxiandi', 'ceiling'] },
  luangu: { name: '乱古纪元', min: ['zhuji', 'ceiling'], max: ['jidao', 'ceiling'] },
  shenhua: { name: '冥古 · 神话', min: ['shengzhe', 'ceiling'], max: ['zhenxian', 'ceiling'] },
  taigu: { name: '太古时代', min: ['shengzhe', 'ceiling'], max: ['dadi', 'ceiling'] },
  huanggu: { name: '荒古时代', min: ['zunzhe', 'ceiling'], max: ['zhenxian', 'ceiling'] },
  houhuanggu: { name: '后荒古 · 末法', min: ['zhuji', 'ceiling'], max: ['zhenxian', 'ceiling'] },
  jueling: { name: '绝灵 · 复苏', min: ['zhuji', 'ceiling'], max: ['jidao', 'ceiling'] },
  gaoyuan: { name: '高原终局', min: ['xiandi', 'ceiling'], max: ['jidao', 'ceiling'] },
})

const boundaryOf = ([key, bound]) => realmGrade(key)?.[bound] ?? null

export const ERA_POWER_BAND = Object.freeze(Object.fromEntries(
  Object.entries(ERA_BAND_SPAN).map(([era, span]) => {
    const min = boundaryOf(span.min)
    const max = boundaryOf(span.max)
    return [era, Object.freeze({ min, max, label: `${span.name} · ${min}–${max}` })]
  }),
))

/** 判断事件量级是否落在所属纪元带内。 */
export function inEraBand(era, value) {
  const b = ERA_POWER_BAND[era]
  return Boolean(b) && typeof value === 'number' && value >= b.min && value <= b.max
}

/** 页面取带标签。 */
export const eraBandLabel = (era) => ERA_POWER_BAND[era]?.label || ''

/** 页首「体系标尺」六项，全部由本文件派生，页面不写死数字；顺序即战力降序。 */
export const TRILOGY_SCALE = Object.freeze({
  peak: { key: 'peak', label: '祭道之上（天花板）', value: TRILOGY_PEAK },
  xiandi: { key: 'xiandi', label: '仙帝 · 路尽', value: realmGrade('xiandi').ceiling },
  zhunxiandi: { key: 'zhunxiandi', label: '准仙帝', value: realmGrade('zhunxiandi').ceiling },
  xianwang: { key: 'xianwang', label: '仙王', value: realmGrade('xianwang').ceiling },
  hongchen: { key: 'hongchen', label: '真仙 · 红尘仙', value: realmGrade('zhenxian').ceiling },
  dadi: { key: 'dadi', label: '至尊 · 大帝（人道绝巅）', value: realmGrade('dadi').ceiling },
})
