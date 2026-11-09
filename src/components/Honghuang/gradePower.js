/**
 * 洪荒战力标尺 · 唯一真源（11/07 用户钦定的大重制，80% 封顶规则继续适用）。
 *
 * 旧体系用 6–95 的小数值，混沌纪与其余纪元拉不开量级；新体系以「纪元量级带」
 * 为第一维度，把整个战力尺度放大一个数量级，并分两层钉死：
 *   返本归元 / 下级拼凑成上级本体，合算战力恒 ≤ 上级本体 × 80%（旧铁律保留，
 *   上限由 76 重算为 799）。混沌灵宝（999）只有造化玉碟 / 混沌珠 / 混沌青莲三件，
 *   **盘古斧不在该品第内**——它是开天之器、由契生成且不入库为素材，故 1288 属
 *   独立顶峰，不参与「不得追平本体」的比较，也不得据此废弃 80% 封顶。
 *
 *   ① 单件层：素材 / 阵法 / 合成契的 power 落在其所属带内
 *       混沌纪 ≥ 999（混沌至宝 999、盘古斧 1288）
 *       人族纪 ≤ 200（轩辕剑 / 九州鼎 158）
 *       龙汉 / 巫妖 / 封神 0–777，且带内有高有低
 *   ② 事件层：WAR_SCENARIOS 每局 event.power 为「洪荒史量级刻度」，
 *       落在所属纪元的带内；混沌纪最小值恒大于其余纪元最大值。
 *
 * 品第基准值由用户钦定：混沌灵宝 999 / 盘古斧 1288 / 开天三宝 399 /
 * 功德至宝前二 299 · 后二 158 / 极品 299 / 上品 158 / 中品 99 / 下品 45 / 后天灵宝三档：上品后天 125 · 中品后天 78 · 下品后天 35（圣人 / 大能后天炼制，per-grade 对标同档先天 ×80%、严格低于同档先天下限，不再全局垫底）。
 * ⚠️ 这些是各品第的**理论极限（档内上限）**，不是每件的固定值：不同灵宝
 * 属性（attrs 六维）不同，同档亦有战力差异。数据层按
 * `0.8 × 旧战力序 + 0.2 × 属性六维总和` 的档内归一化综合分，把同档成员
 * 映射到「理论极限的 82%–100%」，最强者恰为钦定值；既让属性参与战力，
 * 又不打乱「玄黄塔守御第一 / 至宝三档降序 / 中央戊己旗为五旗之首」等既有秩序。
 * 例外：混沌三宝是 80% 封顶的本体标定锚点，恒 999 不浮动（否则「混沌纪
 * ≥999」与「999 为理论极限」互相冲突）。
 * 11/09 用户钦定「同系列极品灵根战力也需要和同级别一样」：**极品灵根与
 * 极品先天灵宝同级别**，理论极限同为 299（此前误挂中品档 99）。功德至宝
 * 已先行按同级别对齐（前二 299 = 极品 / 后二 158 = 上品），灵根补齐此例。
 * `ROOT_GRADE_BAND['极品灵根']` 与 `CIVILIZATION_TIERS.linggen.limit` 一律
 * 由 `GRADE_POWER.极品` 派生，不得另写 299 字面量；先天灵根 / 先天洞天
 * 仍是地脉推演值、与法宝品第不同序（库内位置由文明层级决定，不随战力前移）。
 * 数据层保留字面量以便逐件阅读，本文件负责定义标尺并由
 * tests/unit/zhen-war.test.mjs 的「纪元量级带不变量」守卫钉死一致性。
 *
 * 注：event.power 是事件在洪荒史中的量级评定，与战局内由 power() 实时推演的
 * 「阵法本体 + 压阵增益 + 契净修正」分属两套口径，不可互相代入。
 */

/** 品第「理论极限」战力（用户钦定，各档上限；档内按属性六维拉开 82%–100%）。 */
export const GRADE_POWER = Object.freeze({
  混沌: 999,
  至宝: 399,
  gongdeHigh: 299,
  gongdeLow: 158,
  极品: 299,
  上品: 158,
  中品: 99,
  下品: 45,
  上品后天: 125,
  中品后天: 78,
  下品后天: 35,
})

/**
 * 混沌纪顶峰：盘古斧为开天之器，不属于「混沌灵宝」品第，1288 是本体系最高值。
 * 其余返本归元 / 拼凑类契仍须守 80% 封顶，不得援引本值豁免。
 */
export const PANGU_AXE_POWER = 1288

/** 三档量级边界。 */
export const HUNDUN_FLOOR = 999
export const RENZU_CEIL = 200
export const MID_CEIL = 777

/** 返本归元 / 拼凑成上级本体的合算战力上限（旧铁律 80%，按新本体 999 重算）。 */
export const REUNION_CAP = Math.floor(GRADE_POWER.混沌 * 0.8)

/**
 * 纪元量级带。order 与 EVENT_ERAS 一致：
 * 混沌纪 → 龙汉初劫 → 巫妖量劫 → 人族纪元 → 封神量劫。
 * 人族纪元在封神量劫之前（用户钦定，勿排反）。
 */
export const ERA_POWER_BAND = Object.freeze({
  hundun: { min: HUNDUN_FLOOR, max: PANGU_AXE_POWER, label: '混沌纪 · 不得低于 999' },
  longhan: { min: 0, max: MID_CEIL, label: '龙汉初劫 · 0–777' },
  wuyao: { min: 0, max: MID_CEIL, label: '巫妖量劫 · 0–777' },
  renzu: { min: 0, max: RENZU_CEIL, label: '人族纪元 · 不得高于 200' },
  fengshen: { min: 0, max: MID_CEIL, label: '封神量劫 · 0–777' },
})

/** 单件层的纪元归属白名单（其余一律归 0–777 的中间三纪带）。 */
export const HUNDUN_GRADE_IDS = Object.freeze(['zaohua', 'hundunzhu', 'hundunlian'])
export const HUNDUN_SET_IDS = Object.freeze(['pangu-axe'])
export const RENZU_GRADE_IDS = Object.freeze(['xuanyuanjian', 'jiuzhouding'])

/** 判断某个数值是否落在指定纪元带内。 */
export function inEraBand(era, value) {
  const b = ERA_POWER_BAND[era]
  return Boolean(b) && typeof value === 'number' && value >= b.min && value <= b.max
}

/** 供页面取带标签。 */
export function eraBandLabel(era) {
  return ERA_POWER_BAND[era]?.label || ''
}
