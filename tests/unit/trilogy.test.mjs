/**
 * 遮天·完美三部曲文明谱 · 体系守卫
 * ===============================================================
 * 与 zhen-war.test.mjs 同构：真源一旦被改动，这里立刻打红。
 * 重点钉死五类东西：
 *   ① 设定事实（故事时间线、三书境界对照、前史由圣墟补述）；
 *   ② 基线计数（32 局 / 30 器 / 17 契 / 10 纪元 / 19 活跃格 / 36 条实证 / 33 条契实证…）；
 *   ③ 双份真源双向等价（层 activeStages ⇄ 阶段 layers、纪元 ⇄ 阶段）；
 *   ④ 单源化（量级带由境界档边界派生、源器白名单由 heritage 派生、cap 一处算）；
 *   ⑤ 纯派生只读入参，绝不改写任何事件 / 器物 / 人物 / 契对象。
 * 用例名集中在 CASES，公理 guard 与⑪的 caseNames 都从它自取，不另抄一份。
 */

import { eq, ok, deepEq, length, notEq } from './harness.mjs'
import {
  REALM_GRADES, REALM_LADDER, ERA_POWER_BAND, ERA_BAND_SPAN,
  TRILOGY_SCALE, TRILOGY_PEAK,
  realmGrade, gradeOfPower, inEraBand, eraBandLabel,
} from '../../src/components/Trilogy/power.js'
import {
  CIVILIZATION_LAYERS, CIVILIZATION_STAGES, CIVILIZATION_AXIOMS,
  CIVILIZATION_RELATIONS, CIVILIZATION_RELATION_KINDS, CHRONICLE_DRIFT,
  RELATION_CAP_RATIO, relationCap,
  civilizationLayer, civilizationStage, civilizationStageOfEra,
  civilizationOfArtifact, artifactProfile, civilizationHarmony,
  civilizationOfEvent, civilizationMatrix,
  civilizationRelationEvidence, civilizationRelationCoverage,
  civilizationCoverage,
} from '../../src/components/Trilogy/civilization.js'
import {
  ARTIFACT_LIST, artifactById, artifactsByLayer,
  SOURCE_ARTIFACT_IDS, LATE_ERAS,
} from '../../src/components/Trilogy/artifacts.js'
import {
  ARTIFACT_SETS, setById, setsByRelation, setRelationOf, setArtifactIds,
  setCapOf, setLayersOf, SET_SUMMARY,
} from '../../src/components/Trilogy/sets.js'
import {
  TRILOGY_BOOKS, TRILOGY_ERAS, TRILOGY_FIGURES, WORLD_REALMS,
  CHRONICLE_EVENTS, eraBandOf, eventsByEra, eventById, figureById, realmById, eraByKey,
} from '../../src/components/Trilogy/eras.js'

const COVERAGE = () => civilizationCoverage({
  artifacts: ARTIFACT_LIST, events: CHRONICLE_EVENTS, figures: TRILOGY_FIGURES,
  eras: TRILOGY_ERAS, sets: ARTIFACT_SETS, resolve: artifactById,
  sourceIds: SOURCE_ARTIFACT_IDS,
})
const civOf = (ev) => civilizationOfEvent(ev, artifactById, { sourceIds: SOURCE_ARTIFACT_IDS })
const orderOf = Object.fromEntries(TRILOGY_ERAS.map((e) => [e.key, e.order]))
const sum = (obj) => Object.values(obj).reduce((n, v) => n + v, 0)

const CASES = [
  ['① 体系规模与字段齐备', () => {
    length(TRILOGY_ERAS, 10)
    length(TRILOGY_BOOKS, 3)
    length(TRILOGY_FIGURES, 22)
    length(WORLD_REALMS, 12)
    length(CHRONICLE_EVENTS, 32)
    length(ARTIFACT_LIST, 30)
    length(CIVILIZATION_LAYERS, 6)
    length(CIVILIZATION_STAGES, 5)
    length(REALM_GRADES, 9)
    length(REALM_LADDER, 19)
    length(CIVILIZATION_RELATIONS, 8)
    length(CIVILIZATION_AXIOMS, 5)
    length(Object.keys(CHRONICLE_DRIFT), 4)
    length(Object.keys(TRILOGY_SCALE), 6)
    length(SOURCE_ARTIFACT_IDS, 9)
    length(LATE_ERAS, 8)
    length(ARTIFACT_SETS, 17)
    eq(SET_SUMMARY.total, ARTIFACT_SETS.length, '契谱摘要同源')
    eq(REALM_GRADES.length, 9, '境界档规模')
    eq(new Set(CIVILIZATION_LAYERS.map((c) => c.key)).size, 6, '层 key 不得重复')
    deepEq(SOURCE_ARTIFACT_IDS, ARTIFACT_LIST.filter((a) => a.heritage).map((a) => a.id), '源器白名单须由 heritage 字段派生')

    for (const e of TRILOGY_ERAS) {
      for (const k of ['key', 'name', 'short', 'order', 'stage', 'book', 'period', 'tenet', 'chronicle', 'literature']) {
        ok(e[k], `纪元 ${e.key} 缺字段 ${k}`)
      }
      ok(!('min' in e) && !('max' in e), `纪元 ${e.key} 不得自带 min/max（量级带只在 power.js）`)
    }
    for (const ev of CHRONICLE_EVENTS) {
      for (const k of ['id', 'name', 'era', 'period', 'kind', 'power', 'chronicle', 'literature', 'figures', 'artifacts', 'realms']) {
        ok(ev[k] !== undefined, `事件 ${ev.id} 缺字段 ${k}`)
      }
    }
    for (const a of ARTIFACT_LIST) {
      for (const k of ['id', 'name', 'layer', 'grade', 'power', 'originEra', 'activeEras', 'book', 'figure', 'material', 'literature', 'desc']) {
        ok(a[k] !== undefined, `器物 ${a.id} 缺字段 ${k}`)
      }
    }
    for (const f of TRILOGY_FIGURES) {
      for (const k of ['id', 'name', 'title', 'book', 'era', 'grade', 'note']) ok(f[k] !== undefined, `人物 ${f.id} 缺字段 ${k}`)
    }
  }],

  ['② 三部曲纪元顺序与阶段归属', () => {
    deepEq(TRILOGY_ERAS.map((e) => e.order), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], '纪元 order 必须连续')
    deepEq(TRILOGY_ERAS.map((e) => e.key), [
      'yuanchu', 'diluo', 'xiangu', 'luangu', 'shenhua', 'taigu', 'huanggu', 'houhuanggu', 'jueling', 'gaoyuan',
    ], '故事时间线不得排反')
    // 用户易错点：圣墟是最后一部，却补述了最早的前史，故 book 在首尾各出现一次
    eq(TRILOGY_ERAS[0].book, 'shengxu', '原初·诡异由圣墟补述，时间线最前')
    eq(TRILOGY_ERAS[9].book, 'shengxu', '高原终局亦属圣墟')
    eq(TRILOGY_BOOKS.map((b) => b.key).join(','), 'perfect,zhetian,shengxu', '阅读顺序 = 完美 → 遮天 → 圣墟')
    eq(TRILOGY_ERAS.filter((e) => e.book === 'perfect').length, 3, '完美世界主述 3 段纪元（帝落 / 仙古 / 乱古）')
    eq(TRILOGY_ERAS.filter((e) => e.book === 'zhetian').length, 4, '遮天主述 4 段纪元')
    eq(TRILOGY_ERAS.filter((e) => e.book === 'shengxu').length, 3, '圣墟主述 3 段（前史 / 复苏 / 终局）')

    for (const e of TRILOGY_ERAS) {
      const stage = civilizationStageOfEra(e.key)
      ok(stage, `纪元 ${e.key} 无所属阶段`)
      eq(stage.key, e.stage, `纪元 ${e.key} 与阶段归属不一致`)
      ok(stage.eras.includes(e.key), `阶段 ${stage.key} 未登记纪元 ${e.key}`)
      ok(ERA_POWER_BAND[e.key], `纪元 ${e.key} 无量级带`)
      eq(eraBandOf(e.key), ERA_POWER_BAND[e.key], 'eraBandOf 须直接取真源')
      eq(eraByKey(e.key), e, 'eraByKey 须可解析')
    }
    for (const s of CIVILIZATION_STAGES) {
      ok(s.name && s.tenet, `阶段 ${s.key} 字段不齐`)
      ok(s.eras.every((k) => ERA_POWER_BAND[k]), `阶段 ${s.key} 的纪元须都能取到量级带`)
      ok(!('min' in s) && !('max' in s), `阶段 ${s.key} 不得自带 min/max`)
      for (const er of s.eras) eq(eraByKey(er).stage, s.key, `阶段 ${s.key} 与纪元 ${er} 双向不自洽`)
      for (const l of s.layers) ok(civilizationLayer(l), `阶段 ${s.key} 层悬空: ${l}`)
    }
    eq(sum(Object.fromEntries(CIVILIZATION_STAGES.map((s) => [s.key, s.eras.length]))), 10, '阶段 eras 总数须等于纪元数')
    eq(CIVILIZATION_STAGES.map((s) => s.order).join(','), '1,2,3,4,5', '阶段 order 连续')
  }],

  ['③ 三部曲战力标尺不变量', () => {
    eq(TRILOGY_PEAK, 1288, '天花板刻度')
    eq(REALM_GRADES[REALM_GRADES.length - 1].ceiling, TRILOGY_PEAK, '最高档 ceiling 须等于天花板')
    eq(REALM_GRADES[0].floor, 1, '最低档下限')
    for (let i = 0; i < REALM_GRADES.length; i += 1) {
      const g = REALM_GRADES[i]
      eq(g.order, i + 1, `境界档 ${g.key} order 不连续`)
      eq(g.floor <= g.ceiling, true, `境界档 ${g.key} 区间倒置`)
      if (i > 0) eq(g.floor, REALM_GRADES[i - 1].ceiling + 1, `境界档 ${g.key} 与上一档不闭合`)
      for (const b of TRILOGY_BOOKS) ok(g.aliases[b.key], `境界档 ${g.key} 缺 ${b.name} 别名`)
      ok(g.tenet, `境界档 ${g.key} 缺 tenet`)
    }
    eq(realmGrade('dadi').ceiling, 299, '至尊·大帝档理论极限')
    eq(realmGrade('zhenxian').ceiling, 399, '真仙·红尘仙档理论极限')
    eq(realmGrade('xiandi').ceiling, 999, '仙帝·路尽档理论极限')
    eq(gradeOfPower(45)?.key, 'zhuji', '45 落筑基')
    eq(gradeOfPower(46)?.key, 'zunzhe', '46 落尊者')
    eq(gradeOfPower(1288)?.key, 'jidao', '1288 落祭道之上')
    eq(gradeOfPower(1289), null, '越出天花板须返回空')
    eq(gradeOfPower('x'), null, '非数值须返回空')
    eq(TRILOGY_SCALE.peak.value, TRILOGY_PEAK, '标尺 peak 同源')
    eq(TRILOGY_SCALE.xiandi.value, realmGrade('xiandi').ceiling, '标尺仙帝同源')
    eq(TRILOGY_SCALE.dadi.value, realmGrade('dadi').ceiling, '标尺大帝同源')
    for (const item of Object.values(TRILOGY_SCALE)) ok(item.label && item.value > 0, `标尺项 ${item.key} 不齐`)
    const scaleValues = Object.values(TRILOGY_SCALE).map((i) => i.value)
    ok(scaleValues.every((v, i) => i === 0 || v <= scaleValues[i - 1]), '页首标尺须按战力降序')
    eq(TRILOGY_SCALE.xianwang.value, realmGrade('xianwang').ceiling, '仙王档同源')
    deepEq(Object.keys(TRILOGY_SCALE), ['peak', 'xiandi', 'zhunxiandi', 'xianwang', 'hongchen', 'dadi'], '标尺项齐备且有序')

    // 19 步晋阶链：档位非递减，首尾落在最低 / 最高档
    let last = 0
    for (const step of REALM_LADDER) {
      const g = realmGrade(step.grade)
      ok(g, `阶梯 ${step.key} 档位悬空`)
      ok(g.order >= last, `阶梯 ${step.key} 档位倒退`)
      last = g.order
    }
    eq(REALM_LADDER[0].grade, 'zhuji', '阶梯起点')
    eq(REALM_LADDER[REALM_LADDER.length - 1].grade, 'jidao', '阶梯终点')
    eq(new Set(REALM_LADDER.map((s) => s.key)).size, REALM_LADDER.length, '阶梯 key 不得重复')
    eq(eraBandLabel('xiangu'), ERA_POWER_BAND.xiangu.label, '带标签须取真源')
  }],

  ['④ 三部曲纪元量级带不变量', () => {
    eq(Object.keys(ERA_POWER_BAND).length, TRILOGY_ERAS.length, '量级带与纪元一一对应')
    // 声明式真源：min / max / label 必须全由境界档边界派生，杜绝数值与标签两份手写
    const boundaries = new Set(REALM_GRADES.flatMap((g) => [g.floor, g.ceiling]))
    for (const [era, span] of Object.entries(ERA_BAND_SPAN)) {
      const b = ERA_POWER_BAND[era]
      ok(b, `${era} 未派生出量级带`)
      eq(b.min, realmGrade(span.min[0])?.[span.min[1]], `${era} 下界派生不一致`)
      eq(b.max, realmGrade(span.max[0])?.[span.max[1]], `${era} 上界派生不一致`)
      ok(boundaries.has(b.min) && boundaries.has(b.max), `${era} 边界须取境界档 floor / ceiling`)
      eq(b.label, `${span.name} · ${b.min}–${b.max}`, `${era} 标签须由 min/max 派生`)
    }
    deepEq(Object.keys(ERA_BAND_SPAN), TRILOGY_ERAS.map((e) => e.key), '量级带声明与纪元真源同序')
    for (const e of TRILOGY_ERAS) {
      const b = ERA_POWER_BAND[e.key]
      ok(b.min <= b.max, `${e.key} 量级带倒置`)
      const rows = eventsByEra(e.key)
      ok(rows.length >= 2, `${e.key} 事件不足 2 局`)
      for (const ev of rows) ok(inEraBand(e.key, ev.power), `事件 ${ev.id} power ${ev.power} 越出 ${e.key} 量级带`)
    }
    eq(inEraBand('yuanchu', 998), false, '原初纪不得低于 999')
    eq(inEraBand('gaoyuan', 998), false, '高原终局不得低于 999')
    eq(inEraBand('huanggu', 400), false, '荒古量级上限 399')
    eq(inEraBand('nope', 1), false, '未知纪元不得落入带内')
    eq(inEraBand('xiangu', '777'), false, '非数值不得判为带内')
    // 天地越衰而人越近路尽，后段跨度反而最大
    const span = (k) => ERA_POWER_BAND[k].max - ERA_POWER_BAND[k].min
    ok(span('luangu') > span('xiangu'), '乱古跨度须大于仙古')
    ok(span('jueling') > span('huanggu'), '绝灵跨度须大于荒古')
    eq(ERA_POWER_BAND.luangu.min, 45, '乱古自搬血起')
    eq(ERA_POWER_BAND.luangu.max, TRILOGY_PEAK, '乱古终至路尽')
  }],

  ['⑤ 三部曲器物层级不变量', () => {
    const ids = ARTIFACT_LIST.map((a) => a.id)
    eq(new Set(ids).size, ids.length, '器物 id 不得重复')
    for (const a of ARTIFACT_LIST) {
      ok(/^[a-z0-9-]+$/.test(a.id), `器物 id 不规范: ${a.id}`)
      const layer = civilizationLayer(a.layer)
      ok(layer, `器物 ${a.id} 层悬空`)
      eq(realmGrade(a.grade)?.ceiling, layer.ceiling, `器物 ${a.id} 层与境界档上限须同源`)
      ok(a.power <= layer.ceiling, `器物 ${a.id} 越过层上限`)
      ok(a.activeEras.includes(a.originEra), `器物 ${a.id} originEra 不在活跃纪元内`)
      ok(orderOf[a.originEra], `器物 ${a.id} originEra 悬空`)
      const ord = a.activeEras.map((k) => orderOf[k])
      ok(ord.every((x) => Number.isInteger(x)), `器物 ${a.id} activeEras 含未知纪元`)
      ok(ord.every((x, i) => i === 0 || x > ord[i - 1]), `器物 ${a.id} activeEras 未按时间升序且无重复`)
      ok(['perfect', 'zhetian', 'shengxu'].includes(a.book), `器物 ${a.id} book 非法`)
      ok(!a.figure || figureById(a.figure), `器物 ${a.id} 执掌者悬空`)
      eq(civilizationOfArtifact(a)?.key, a.layer, `器物 ${a.id} 短标签层级不一致`)
      eq(artifactById(a.id), a, 'id 解析须命中本体')
    }
    eq(new Set(ARTIFACT_LIST.map((a) => a.grade)).size, 6, '六层须各对应一个境界档')
    for (const layer of CIVILIZATION_LAYERS) {
      const group = artifactsByLayer(layer.key)
      ok(group.length > 0, `层 ${layer.key} 无器物`)
      eq(Math.max(...group.map((a) => a.power)), layer.ceiling, `层 ${layer.key} 峰值须恰为理论极限`)
      const ps = group.map((a) => a.power)
      ok(ps.every((v, i) => i === 0 || v <= ps[i - 1]), `层 ${layer.key} 同层未按战力降序`)
      const higher = CIVILIZATION_LAYERS.filter((l) => l.order > layer.order).map((l) => l.ceiling)
      ok(higher.every((c) => Math.min(...ps) > c), `层 ${layer.key} 与更高层战力交叠`)
      ok(layer.name && layer.short && layer.tenet && layer.legacy, `层 ${layer.key} 字段不齐`)
      eq(layer.order, CIVILIZATION_LAYERS.findIndex((l) => l.key === layer.key) + 1, `层 ${layer.key} order 不连续`)
    }
    // 同极限不同位：天帝鼎（帝兵）虽强仍排在仙器之后，文明位阶 ≠ 逐件战力序
    const idxTiandi = ids.indexOf('tiandi-ding')
    const idxChengxian = ids.indexOf('chengxian-ding')
    ok(idxChengxian < idxTiandi, '库内顺序即文明层级，仙器须在帝兵之前')
    ok(artifactById('tiandi-ding').power < artifactById('chengxian-ding').power, '同层级序不随战力前移')
  }],

  ['⑥ 引用零悬空与 100% 入事件', () => {
    const artIds = new Set(ARTIFACT_LIST.map((a) => a.id))
    const figIds = new Set(TRILOGY_FIGURES.map((f) => f.id))
    const realmIds = new Set(WORLD_REALMS.map((r) => r.id))
    const eraKeys = new Set(TRILOGY_ERAS.map((e) => e.key))
    const used = new Set()
    const evIds = new Set()
    for (const ev of CHRONICLE_EVENTS) {
      ok(/^[a-z0-9-]+$/.test(ev.id), `事件 id 不规范: ${ev.id}`)
      ok(!evIds.has(ev.id), `事件 id 重复: ${ev.id}`)
      evIds.add(ev.id)
      ok(eraKeys.has(ev.era), `事件 ${ev.id} 纪元悬空`)
      for (const id of ev.artifacts) { ok(artIds.has(id), `事件 ${ev.id} 器物悬空: ${id}`); used.add(id) }
      for (const id of ev.figures) ok(figIds.has(id), `事件 ${ev.id} 人物悬空: ${id}`)
      for (const id of ev.realms) ok(realmIds.has(id), `事件 ${ev.id} 格局悬空: ${id}`)
      eq(eventById(ev.id), ev, '事件 id 解析须命中本体')
    }
    eq(used.size, ARTIFACT_LIST.length, `器物入事件须 100%（当前 ${used.size}/30）`)
    for (const f of TRILOGY_FIGURES) {
      ok(realmGrade(f.grade), `人物 ${f.id} 境界档悬空`)
      ok(eraKeys.has(f.era), `人物 ${f.id} 纪元悬空`)
      eq(figureById(f.id), f, '人物 id 解析须命中本体')
    }
    for (const r of WORLD_REALMS) {
      ok(eraKeys.has(r.era), `格局 ${r.id} 纪元悬空`)
      eq(realmById(r.id), r, '格局 id 解析须命中本体')
    }
    for (const id of SOURCE_ARTIFACT_IDS) {
      ok(artIds.has(id), `前史源器白名单悬空: ${id}`)
      ok(artifactById(id).heritage, `${id} 缺 heritage 标记`)
      ok(['yuanchu', 'diluo', 'xiangu'].includes(artifactById(id).originEra), `${id} 源出纪元不属前史`)
    }
    eq(new Set(SOURCE_ARTIFACT_IDS).size, SOURCE_ARTIFACT_IDS.length, '源器白名单不得重复')
  }],

  ['⑦ 三部曲事件时差不变量', () => {
    const tally = { aligned: 0, heritage: 0, borrowed: 0, mixed: 0 }
    for (const ev of CHRONICLE_EVENTS) {
      const civ = civOf(ev)
      ok(CHRONICLE_DRIFT[civ.alignment], `事件 ${ev.id} 时差分类非法`)
      tally[civ.alignment] += 1
      eq(civ.artifactTotal, ev.artifacts.length, `事件 ${ev.id} 器物引用数不符`)
      eq(civ.resolved, ev.artifacts.length, `事件 ${ev.id} 存在未解析器物`)
      eq(civ.unresolved, 0, `事件 ${ev.id} 未解析引用须为 0`)
      eq(civ.stage, eraByKey(ev.era).stage, `事件 ${ev.id} 阶段解析不一致`)
      eq(civ.activeCount + civ.driftCount, ev.artifacts.length, `事件 ${ev.id} 时差件数不守恒`)
      eq(civ.sourceCount + civ.crossCount, civ.driftCount, `事件 ${ev.id} 源器 / 非源拆分不守恒`)
      ok(civ.note && civ.label && civ.icon && civ.hint, `事件 ${ev.id} 解读字段不齐`)
      ok(Array.isArray(civ.originEras), `事件 ${ev.id} 缺越期来源纪元`)
    }
    deepEq(tally, { aligned: 27, heritage: 2, borrowed: 1, mixed: 2 }, '事件时差四类基线分布')
    // 具体样本：源器豁免 / 非源跨期 / 本期 + 越期混用 / 纯本期
    eq(civOf(eventById('shangcang-yuanzheng')).alignment, 'heritage', '前史源器跨纪应判遗泽')
    eq(civOf(eventById('qianshi-yiqi')).alignment, 'heritage', '前史遗器重现应判遗泽')
    eq(civOf(eventById('diqiu-fusu')).alignment, 'borrowed', '纯非源越期应判跨期沿用')
    eq(civOf(eventById('sandi-lianshou')).alignment, 'mixed', '本期器物 + 越期帝兵应判多纪并用')
    eq(civOf(eventById('tongguan-zizang')).alignment, 'aligned', '本期器物应判契合')
    // 未注入白名单时不得擅自豁免：源器越期会退回 borrowed / mixed
    const bare = civilizationOfEvent(eventById('shangcang-yuanzheng'), artifactById)
    notEq(bare.alignment, 'heritage', '未注入 sourceIds 时不得伪造源器豁免')
    eq(bare.sourceCount, 0, '未注入白名单时源器计数须为 0')
    for (const d of Object.values(CHRONICLE_DRIFT)) {
      ok(d.key && d.label && d.icon && d.accent && d.hint, `时差 ${d.key} 字段不齐`)
    }
  }],

  ['⑧ 活跃矩阵双向等价', () => {
    const matrix = civilizationMatrix()
    length(matrix, CIVILIZATION_LAYERS.length)
    let active = 0
    let driftCells = 0
    for (const row of matrix) {
      length(row.cells, CIVILIZATION_STAGES.length)
      for (const cell of row.cells) {
        eq(cell.fromLayer, cell.fromStage, `矩阵格 ${row.key}×${cell.stage} 两份真源不自洽`)
        eq(cell.active, cell.fromLayer, `矩阵格 ${row.key}×${cell.stage} active 判定不一致`)
        if (cell.active) active += 1
        if (cell.drift) {
          driftCells += 1
          eq(cell.active, false, `矩阵格 ${row.key}×${cell.stage} 不得同时活跃与时差`)
        }
      }
    }
    eq(active, 19, '6×5 矩阵活跃格基线')
    eq(driftCells, 7, '时差格基线：高层器物前段活跃、后段缺位')
    eq(COVERAGE().matrixActive, active, '覆盖统计的活跃格须与矩阵一致')
    for (const layer of CIVILIZATION_LAYERS) {
      for (const st of layer.activeStages) ok(civilizationStage(st).layers.includes(layer.key), `层 ${layer.key} → 阶段 ${st} 反向不成立`)
    }
    for (const stage of CIVILIZATION_STAGES) {
      for (const l of stage.layers) ok(civilizationLayer(l).activeStages.includes(stage.key), `阶段 ${stage.key} → 层 ${l} 反向不成立`)
    }
    eq(sum(COVERAGE().byStage), CHRONICLE_EVENTS.length, '阶段格与事件总数守恒')
  }],

  ['⑨ 层间演化关系与实证', () => {
    const ids = new Set()
    const layerKeys = new Set(CIVILIZATION_LAYERS.map((c) => c.key))
    for (const rel of CIVILIZATION_RELATIONS) {
      ok(!ids.has(rel.key), `关系 key 重复: ${rel.key}`)
      ids.add(rel.key)
      ok(layerKeys.has(rel.from) && layerKeys.has(rel.to), `关系 ${rel.key} 端点悬空`)
      ok(CIVILIZATION_RELATION_KINDS[rel.kind], `关系 ${rel.key} 类型悬空`)
      ok(rel.name && rel.basis, `关系 ${rel.key} 缺名称或实证说明`)
      if (rel.kind === 'fanben') {
        ok(civilizationLayer(rel.to).order < civilizationLayer(rel.from).order, `返本边 ${rel.key} 未指向更高层`)
      }
    }
    const cov = civilizationRelationCoverage({ events: CHRONICLE_EVENTS, resolve: artifactById })
    eq(cov.totalEdges, 8, '演化边总数')
    eq(cov.evidencedEdges, 8, '演化边须零空叙事')
    eq(cov.totalEvidence, 36, '实证条数基线')
    deepEq(cov.byKind, { sanhua: 3, yanhua: 2, fanben: 2, xiangji: 1 }, '关系类型分布')
    for (const k of Object.keys(CIVILIZATION_RELATION_KINDS)) ok(cov.byKind[k] > 0, `关系类型 ${k} 无实例`)
    const caps = cov.rows.filter((r) => r.cap !== null).map((r) => `${r.key}=${r.cap}`)
    deepEq(caps, ['xianzhen-dibing=239', 'dibing-xianqi=319'], '返本封顶须按目标层上限 80% 派生')
    eq(RELATION_CAP_RATIO, 0.8, '返本比例与洪荒 80% 规则同义')
    for (const row of cov.rows.filter((r) => r.cap !== null)) {
      eq(row.cap, relationCap(CIVILIZATION_RELATIONS.find((r) => r.key === row.key)), `返本边 ${row.key} cap 须与契谱同源`)
    }
    const ev = civilizationRelationEvidence(CIVILIZATION_RELATIONS[0], { events: CHRONICLE_EVENTS, resolve: artifactById })
    ok(ev.count > 0 && ev.evidenced, '实证函数须返回可计数的实证')
    ok(Array.isArray(ev.cooccurrence) && Array.isArray(ev.sharedStages), '实证返回值字段不齐')
    const noResolve = civilizationRelationEvidence(CIVILIZATION_RELATIONS[0], { events: CHRONICLE_EVENTS })
    eq(noResolve.cooccurrence.length, 0, '未注入 resolve 不得伪造同局共现')
    ok(noResolve.sharedStages.length > 0, '阶段共现实证不依赖 resolve')
    eq(ev.validReturn, true, '散化边不应被判为非法返本')
    eq(COVERAGE().relations.totalEvidence, cov.totalEvidence, '覆盖统计的关系实证须同源')
  }],

  ['⑩ 覆盖统计与全部基线计数', () => {
    const c = COVERAGE()
    deepEq(c.byLayer, { lujin: 3, xiandiqi: 3, xianwangqi: 4, xianqi: 4, dibing: 8, xianzhen: 8 }, '器物逐层分布')
    deepEq(c.byEra, {
      yuanchu: 3, diluo: 3, xiangu: 3, luangu: 5, shenhua: 3,
      taigu: 2, huanggu: 3, houhuanggu: 4, jueling: 3, gaoyuan: 3,
    }, '事件逐纪元分布')
    deepEq(c.byStage, { yuandao: 6, xiandao: 8, dihuang: 8, mofa: 4, lujin: 6 }, '事件逐阶段分布')
    eq(c.byBook.perfect, 11, '完美世界事件数')
    eq(c.byBook.zhetian, 12, '遮天事件数')
    eq(c.byBook.shengxu, 9, '圣墟事件数')
    eq(Object.keys(c.byBook).length, TRILOGY_BOOKS.length, '部曲键须由注入的 eras 派生')
    deepEq(c.drifts, { aligned: 27, heritage: 2, borrowed: 1, mixed: 2 }, '时差分布')
    deepEq(c.byGrade, {
      zhuji: 0, zunzhe: 0, shengzhe: 0, dadi: 9, zhenxian: 1,
      xianwang: 5, zhunxiandi: 1, xiandi: 2, jidao: 4,
    }, '人物境界分布')
    eq(sum(c.byLayer), ARTIFACT_LIST.length, '器物逐层求和守恒')
    eq(sum(c.byEra), CHRONICLE_EVENTS.length, '事件逐纪元求和守恒')
    eq(sum(c.byStage), CHRONICLE_EVENTS.length, '事件逐阶段求和守恒')
    eq(sum(c.byBook), CHRONICLE_EVENTS.length, '事件逐部曲求和守恒')
    eq(sum(c.drifts), CHRONICLE_EVENTS.length, '时差求和守恒')
    eq(sum(c.byGrade), TRILOGY_FIGURES.length, '人物逐档求和守恒')
    eq(c.artifactTotal, 30, '器物总数')
    eq(c.eventTotal, 32, '事件总数')
    eq(c.figureTotal, 22, '人物总数')
    eq(c.ladderTotal, REALM_LADDER.length, '阶梯总数同源')
    eq(c.bandTotal, TRILOGY_ERAS.length, '量级带总数同源')
    eq(c.sourceTotal, SOURCE_ARTIFACT_IDS.length, '源器豁免总数同源')
    eq(c.matrixActive, 19, '活跃格同源')
    eq(c.unresolvedTotal, 0, '注入 resolve 后引用须 100% 解析')
    eq(c.setTotal, ARTIFACT_SETS.length, '契谱总数同源')
    eq(c.setArtifactCoverage, ARTIFACT_LIST.length, '器物 100% 入契')
    eq(c.setEvidenceTotal, SET_SUMMARY.evidenceTotal, '契实证总数同源')
    eq(sum(c.setByRelation), ARTIFACT_SETS.length, '契逐边求和守恒')
    eq(sum(c.setByEra), ARTIFACT_SETS.length, '契逐纪元求和守恒')
  }],

  ['⑪ 展示常量字段齐备与公理守卫名', () => {
    for (const layer of CIVILIZATION_LAYERS) {
      ok(layer.activeStages.every((s) => civilizationStage(s)), `层 ${layer.key} 活跃阶段悬空`)
    }
    for (const a of CIVILIZATION_AXIOMS) ok(a.key && a.icon && a.text && a.guard, `公理 ${a.key} 字段不齐`)
    const guards = CIVILIZATION_AXIOMS.map((a) => a.guard)
    // 用例名直接从 CASES 取（去掉编号前缀），不再手抄一份名字表
    const caseNames = CASES.map(([name]) => name.replace(/^\S+\s+/, ''))
    for (const g of guards) ok(caseNames.includes(g), `公理 guard 指向不存在的守卫: ${g}`)
    for (const k of Object.keys(CIVILIZATION_RELATION_KINDS)) {
      const item = CIVILIZATION_RELATION_KINDS[k]
      ok(item.key === k && item.name && item.color && item.note, `关系类型 ${k} 字段不齐`)
    }
    ok(artifactProfile().count === 0, '空画像不得伪造器物')
    eq(civilizationHarmony().label, '空阵', '空相性标签')
    eq(civilizationHarmony(ARTIFACT_LIST).label, '仙凡相济', '全库画像须跨仙道 / 人道两界')
    eq(civilizationStage('nope'), undefined, '未知阶段须返回空')
    eq(civilizationLayer('nope'), undefined, '未知层须返回空')
    eq(civilizationOfArtifact(null), null, '空器物须返回空')
  }],

  ['⑫ 纯派生不改写入参（零回归）', () => {
    const before = {
      artifact: JSON.stringify(ARTIFACT_LIST[0]),
      event: JSON.stringify(CHRONICLE_EVENTS[0]),
      figure: JSON.stringify(TRILOGY_FIGURES[0]),
      era: JSON.stringify(TRILOGY_ERAS[0]),
      relation: JSON.stringify(CIVILIZATION_RELATIONS[0]),
    }
    CHRONICLE_EVENTS.forEach((ev) => civOf(ev))
    civilizationCoverage({
      artifacts: ARTIFACT_LIST, events: CHRONICLE_EVENTS, figures: TRILOGY_FIGURES,
      eras: TRILOGY_ERAS, resolve: artifactById, sourceIds: SOURCE_ARTIFACT_IDS,
    })
    civilizationMatrix()
    civilizationRelationCoverage({ events: CHRONICLE_EVENTS, resolve: artifactById })
    artifactProfile(ARTIFACT_LIST)
    civilizationHarmony(ARTIFACT_LIST)
    eq(JSON.stringify(ARTIFACT_LIST[0]), before.artifact, '文明派生不得改写器物对象')
    eq(JSON.stringify(CHRONICLE_EVENTS[0]), before.event, '文明派生不得改写事件对象')
    eq(JSON.stringify(TRILOGY_FIGURES[0]), before.figure, '文明派生不得改写人物对象')
    eq(JSON.stringify(TRILOGY_ERAS[0]), before.era, '文明派生不得改写纪元对象')
    eq(JSON.stringify(CIVILIZATION_RELATIONS[0]), before.relation, '文明派生不得改写关系对象')
    // 事件 power 是史量刻度，不是人物战力；两者不得互相代入
    const ev = eventById('sandi-lianshou')
    eq(ev.power, ERA_POWER_BAND.gaoyuan.max, '终局史量刻度')
    ok(figureById('yefan').grade !== 'xiandi', '叶凡在遮天本书内仍记红尘仙，不得提前写成仙帝')
    ok(figureById('chufeng').grade === 'jidao', '楚风终点为祭道之上')
  }],

  ['⑬ 单源化与派生鲁棒性', () => {
    deepEq(Object.keys(ERA_POWER_BAND), Object.keys(ERA_BAND_SPAN), '量级带键须逐一派生')
    ok(Object.values(ERA_POWER_BAND).every((b) => b.label.includes(`${b.min}–${b.max}`)), '标签数字须与派生值一致')
    eq(ARTIFACT_LIST.filter((a) => a.heritage).length, 9, '源器标记基线')
    ok(SOURCE_ARTIFACT_IDS.every((id) => artifactById(id).heritage), '白名单不得含未标记源器')
    deepEq(LATE_ERAS, TRILOGY_ERAS.filter((e) => e.stage !== 'yuandao').map((e) => e.key), '仙珍活跃表须派生自纪元 stage')
    eq(artifactById('shijie-shi').originEra, 'jueling', '世界石源出复苏时代')
    ok(!artifactById('shijie-shi').activeEras.includes('yuanchu'), '复苏器物不得活跃于创世前史')
    // 不注入 resolve 时必须如实暴露未解析引用，不得静默伪装成「本期契合」
    const bare = civilizationCoverage({
      artifacts: ARTIFACT_LIST, events: CHRONICLE_EVENTS, eras: TRILOGY_ERAS,
      sourceIds: SOURCE_ARTIFACT_IDS,
    })
    eq(bare.unresolvedTotal, CHRONICLE_EVENTS.reduce((n, ev) => n + ev.artifacts.length, 0), '未注入 resolve 时应报出全部引用')
    eq(bare.drifts.aligned, CHRONICLE_EVENTS.length, '未解析时分类退化为 aligned，须由 unresolvedTotal 暴露')
    const snap = JSON.stringify(CHRONICLE_EVENTS[0])
    civilizationOfEvent(CHRONICLE_EVENTS[0], artifactById, { sourceIds: SOURCE_ARTIFACT_IDS })
    eq(JSON.stringify(CHRONICLE_EVENTS[0]), snap, '整理后事件解读仍为只读')
  }],

  ['⑭ 铸器契谱不变量', () => {
    const artIds = new Set(ARTIFACT_LIST.map((a) => a.id))
    const evMap = new Map(CHRONICLE_EVENTS.map((e) => [e.id, e]))
    const eraKeys = new Set(TRILOGY_ERAS.map((e) => e.key))
    const relMap = new Map(CIVILIZATION_RELATIONS.map((r) => [r.key, r]))
    const ids = new Set()
    const covered = new Set()
    let fanben = 0
    for (const s of ARTIFACT_SETS) {
      ok(/^[a-z0-9-]+$/.test(s.id), `契 id 不规范: ${s.id}`)
      ok(!ids.has(s.id), `契 id 重复: ${s.id}`)
      ids.add(s.id)
      for (const k of ['name', 'relation', 'era', 'power', 'literature', 'basis', 'chronicle']) {
        ok(s[k], `契 ${s.id} 缺字段 ${k}`)
      }
      ok(Array.isArray(s.requires) && s.requires.length > 0, `契 ${s.id} 无成员`)
      ok(Array.isArray(s.events) && s.events.length > 0, `契 ${s.id} 无事件实证`)
      const rel = setRelationOf(s)
      ok(rel, `契 ${s.id} 演化边悬空`)
      eq(relMap.get(s.relation), rel, `契 ${s.id} 边解析不一致`)
      ok(eraKeys.has(s.era), `契 ${s.id} 纪元悬空`)
      ok(CIVILIZATION_RELATION_KINDS[rel.kind], `契 ${s.id} 类型悬空`)
      const members = setArtifactIds(s)
      ok(members.length >= s.requires.length, `契 ${s.id} 成员去重后不守恒`)
      for (const id of members) {
        ok(artIds.has(id), `契 ${s.id} 器物悬空: ${id}`)
        covered.add(id)
      }
      ok(s.result === null || artIds.has(s.result), `契 ${s.id} 产物悬空`)
      let sameEra = false
      let realEvidence = false
      for (const id of s.events) {
        const ev = evMap.get(id)
        ok(ev, `契 ${s.id} 事件悬空: ${id}`)
        if (!ev) continue
        if (ev.era === s.era) sameEra = true
        if (members.some((m) => ev.artifacts.includes(m))) realEvidence = true
      }
      ok(sameEra, `契 ${s.id} 无同纪元实证事件`)
      ok(realEvidence, `契 ${s.id} 事件未用到任何成员 / 产物`)
      const ceiling = civilizationLayer(rel.to).ceiling
      ok(s.power > 0 && s.power <= ceiling, `契 ${s.id} 增益 ${s.power} 越过目标层 ${ceiling}`)
      const cap = setCapOf(s)
      if (rel.kind === 'fanben') {
        fanben += 1
        eq(cap, relationCap(rel), `返本契 ${s.id} 封顶算法不同源`)
        ok(s.power <= cap, `返本契 ${s.id} 越 80% 封顶 ${cap}`)
      } else eq(cap, null, `非返本契 ${s.id} 不应有封顶`)
      if (s.result) notEq(s.power, artifactById(s.result).power, `契 ${s.id} 增益不得与产物战力互代`)
      const layers = setLayersOf(s, artifactById)
      ok(layers.length > 0, `契 ${s.id} 承载层为空`)
      for (const l of layers) ok(civilizationLayer(l), `契 ${s.id} 承载层悬空: ${l}`)
      eq(setById(s.id), s, '契 id 解析须命中本体')
    }
    eq(fanben, 5, '返本契基线')
    eq(covered.size, ARTIFACT_LIST.length, `器物 100% 入契（当前 ${covered.size}/30）`)
    for (const rel of CIVILIZATION_RELATIONS) {
      ok(setsByRelation(rel.key).length > 0, `演化边 ${rel.key} 无契（死边）`)
    }
    deepEq(SET_SUMMARY, { total: 17, relationCount: 8, artifactCount: 30, evidenceTotal: 33 }, '契谱规模摘要')
  }],

  ['⑮ 契谱零回归与纯派生', () => {
    const cov = COVERAGE()
    deepEq(cov.setByRelation, {
      'lujin-xiandiqi': 2, 'xiandiqi-xianwangqi': 2, 'xianwangqi-xianqi': 1,
      'xianqi-dibing': 2, 'dibing-xianzhen': 2, 'xianzhen-dibing': 3,
      'dibing-xianqi': 2, 'xianqi-xianwangqi': 3,
    }, '契逐边分布基线')
    for (const rel of CIVILIZATION_RELATIONS) {
      eq(cov.setByRelation[rel.key], setsByRelation(rel.key).length, `边 ${rel.key} 契数与页面分组不一致`)
    }
    eq(Object.values(cov.setByEra).filter((n) => n > 0).length, 10, '10 段纪元均有铸器契')
    eq(cov.setArtifactCoverage, SET_SUMMARY.artifactCount, '覆盖统计与摘要同源')
    // 契谱只作解读：不得改写器物 / 事件 / 契对象，也不得影响任何事件史量
    const before = {
      set: JSON.stringify(ARTIFACT_SETS[0]),
      artifact: JSON.stringify(ARTIFACT_LIST[0]),
      event: JSON.stringify(CHRONICLE_EVENTS[0]),
    }
    const powers = CHRONICLE_EVENTS.map((e) => e.power)
    setLayersOf(ARTIFACT_SETS[0], artifactById)
    setCapOf(ARTIFACT_SETS[0])
    setArtifactIds(ARTIFACT_SETS[0])
    COVERAGE()
    eq(JSON.stringify(ARTIFACT_SETS[0]), before.set, '契谱派生不得改写契对象')
    eq(JSON.stringify(ARTIFACT_LIST[0]), before.artifact, '契谱派生不得改写器物对象')
    eq(JSON.stringify(CHRONICLE_EVENTS[0]), before.event, '契谱派生不得改写事件对象')
    deepEq(CHRONICLE_EVENTS.map((e) => e.power), powers, '事件史量刻度不得被契谱改动')
    eq(eventById('tiandi-dingcheng').power, 299, '天帝鼎成局史量仍为 299')
    eq(artifactById('tiandi-ding').power, 278, '产物器物战力仍为 278，与契增益 239 两套口径')
  }],
]

export default CASES
