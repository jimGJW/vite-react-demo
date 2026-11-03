/**
 * 五行阵 · 数据底座单测（零依赖）
 *
 * 这一阵的诚实全压在三件事上：
 *   1. 五行确实相生成一个闭环（木→火→土→金→水→木）；
 *   2. 相克也是一个闭环且与相生不错位（木→土→水→火→金→木）；
 *   3. 每个元素的「生我／我生／克我／我克」四个字段与上面两个环自洽。
 * 前两条错了，页面上的五边形／五角星连线就是假几何；第三条错了，HUD 里
 * 那句「相生：…相克：…」会自相矛盾。
 */
import { deepEq, eq, length, ok } from './harness.mjs'
import {
  WUXING,
  WUXING_COUNT,
  SHENG,
  KE,
  CENTER_KEY,
  WUXING_BY_KEY,
  DIR_ANGLE,
  wuxingRelation,
  REL_KIND,
  SHENG_CYCLE,
  KE_CYCLE,
} from '../../src/components/Honghuang/wuxing-data.js'

const KEYS = ['mu', 'huo', 'tu', 'jin', 'shui']
/** 相生序（木→火→土→金→水→木） */
const SHENG_ORDER = ['mu', 'huo', 'tu', 'jin', 'shui']
/** 相克序（木→土→水→火→金→木） */
const KE_ORDER = ['mu', 'tu', 'shui', 'huo', 'jin']

export default [
  ['五行恰为金木水火土五位', () => {
    eq(WUXING_COUNT, 5, '五行应为 5 位')
    length(WUXING, 5, '五行数组长度')
    deepEq(WUXING.map((w) => w.key), KEYS, '五行次序或 key 不符')
    eq(new Set(WUXING.map((w) => w.key)).size, 5, '五行 key 不唯一')
  }],

  ['相生成环：木→火→土→金→水→木', () => {
    length(SHENG, 5, '相生环应有 5 条')
    for (let i = 0; i < SHENG.length; i++) {
      eq(SHENG[i].from, SHENG_ORDER[i], `相生第 ${i + 1} 条起点错`)
      eq(SHENG[i].to, SHENG_ORDER[(i + 1) % 5], `相生第 ${i + 1} 条终点错`)
    }
  }],

  ['相克成环：木→土→水→火→金→木', () => {
    length(KE, 5, '相克环应有 5 条')
    for (let i = 0; i < KE.length; i++) {
      eq(KE[i].from, KE_ORDER[i], `相克第 ${i + 1} 条起点错`)
      eq(KE[i].to, KE_ORDER[(i + 1) % 5], `相克第 ${i + 1} 条终点错`)
    }
  }],

  ['每个元素的生我／我生／克我／我克四字段与两环自洽', () => {
    for (const w of WUXING) {
      eq(w.sheng.from, SHENG.find((r) => r.to === w.key)?.from, `${w.name} 的「生我」对不上相生环`)
      eq(w.sheng.to, SHENG.find((r) => r.from === w.key)?.to, `${w.name} 的「我生」对不上相生环`)
      eq(w.ke.from, KE.find((r) => r.to === w.key)?.from, `${w.name} 的「克我」对不上相克环`)
      eq(w.ke.to, KE.find((r) => r.from === w.key)?.to, `${w.name} 的「我克」对不上相克环`)
      ok(w.sheng.from !== w.key && w.sheng.to !== w.key, `${w.name} 不该与自己相生`)
      ok(w.ke.from !== w.key && w.ke.to !== w.key, `${w.name} 不该与自己相克`)
    }
  }],

  ['土居中宫且方向为「中」；中宫键唯一', () => {
    eq(CENTER_KEY, 'tu', '中宫应为土')
    eq(WUXING_BY_KEY.tu.direction, '中', '土的方向应为中')
    ok(DIR_ANGLE.中 !== undefined, '方位角度表缺「中」')
    for (const d of ['北', '东', '南', '西']) {
      ok(typeof DIR_ANGLE[d] === 'number', `方位角度表缺「${d}」`)
    }
  }],

  ['每行的数（1–5）互不重复，配属字段齐备', () => {
    const nums = WUXING.map((w) => w.number).sort()
    deepEq(nums, [1, 2, 3, 4, 5], '五行之数应恰为 1–5')
    for (const w of WUXING) {
      for (const f of ['direction', 'season', 'organ', 'taste', 'animal', 'star', 'virtue']) {
        ok(w[f] && String(w[f]).length > 0, `${w.name} 缺 ${f}`)
      }
      ok(w.origin && w.quote && w.common && w.lore, `${w.name} 的三档诚实分层不全`)
    }
  }],

  ['四象神兽配属一一对应（青龙朱雀白虎玄武 + 黄龙）', () => {
    const animals = WUXING.map((w) => w.animal)
    for (const a of ['青龙', '朱雀', '白虎', '玄武']) {
      eq(animals.filter((x) => x.includes(a)).length, 1, `${a} 应只配一行`)
    }
    ok(animals.some((x) => x.includes('黄龙')), '中土应配黄龙／后土')
  }],

  ['wuxingRelation 四向关系正确（以木为主体）', () => {
    eq(wuxingRelation('mu', 'shui'), '生我', '水生木 → 生我')
    eq(wuxingRelation('mu', 'huo'), '我生', '木生火 → 我生')
    eq(wuxingRelation('mu', 'jin'), '克我', '金克木 → 克我')
    eq(wuxingRelation('mu', 'tu'), '我克', '木克土 → 我克')
    eq(wuxingRelation('mu', 'mu'), null, '自身无关系')
    // 任意元素对四向关系应覆盖其余四行且互斥
    for (const w of WUXING) {
      const rels = WUXING.filter((o) => o.key !== w.key).map((o) => wuxingRelation(w.key, o.key))
      deepEq([...rels].sort(), ['克我', '我克', '我生', '生我'], `${w.name} 的四向关系应齐备`)
    }
  }],

  ['REL_KIND 生系／克系归类与两环图例序正确', () => {
    eq(REL_KIND['生我'], 'sheng')
    eq(REL_KIND['我生'], 'sheng')
    eq(REL_KIND['克我'], 'ke')
    eq(REL_KIND['我克'], 'ke')
    deepEq(SHENG_CYCLE, ['mu', 'huo', 'tu', 'jin', 'shui'], '相生图例序')
    deepEq(KE_CYCLE, ['mu', 'tu', 'shui', 'huo', 'jin'], '相克图例序')
  }],
]
