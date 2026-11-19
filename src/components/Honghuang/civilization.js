/* =====================================================================
   洪荒文明谱系 · 唯一真源
   ---------------------------------------------------------------------
   此前「文明」只是散落在注释、测试名与文档里的隐性约定：文明层级靠
   MATERIAL_GROUPS 的排列与「品第排序不变量」守卫钉着，纪元量级带靠
   gradePower.js 的数值钉着，但没有任何一处回答「这个体系的文明是什么」。
   本文件把两套口径收束为一份可读、可渲染、可守卫的谱系：

     ① 器物文明六层 = 宝之三阶（用户钦定：混沌至宝 ＞ 先天至宝 ＞
        后天功德至宝）＋ 地之三属（灵宝分化 / 地脉灵根 / 洞天祖庭）。
        库内排列顺序即文明层级，civilizationOf(tr) 是素材到层级的唯一映射。
     ② 文明阶段五段 = EVENT_ERAS 的洪荒史时间轴。同一段时间轴上，文明
        由「道之力」降为「族之力」，再入「制之力」：混沌纪 ≥999 最高，
        人族纪 ≤200 最低，而文明贡献反而递增——不靠杀伐而靠制度镇世。
        阶段与 gradePower.js 的 ERA_POWER_BAND 同源，不另写一套战力口径。
     ③ 文明公理六条 = 把用户钦定铁律写成页面可读的体系总纲，每条 guard
        指向真正钉死它的单测用例名，避免「文案说了、代码没做」。另设
        文明阶段递降关系（道→族→制 四跳 CIVILIZATION_STAGE_TRANSITIONS），
        与层间演化关系正交，描述五段时间轴自身的演进，纯派生不参与战力。

   11/08（二）深化：文明不再只服务于页首那块面板。器物层由单值 era 改为
   originEra（文明发生纪元）＋ activeEras（主要活跃纪元），修掉「灵根归
   巫妖纪 / 洞天归封神纪」这类牵强归属；阶段新增 layers 与器物层交叉关联；
   并补一层**纯派生分析函数**（civilizationProfile / civilizationOfSet /
   civilizationHarmony / civilizationLabel），供素材卡、契谱、事件谱与双
   空间解读共用。⚠️ 这组函数只做解读，**不参与任何战力、胜负或位阶计算**，
   故既有 39 局战役战果零回归；参数一律注入，不反向 import 消费方模块。

   11/08（三）闭环：补齐三件此前缺的东西——
     ④ 器物层与文明阶段的活跃关系原本是两份手写表（层 activeEras / 阶段
        layers），审计抓出 kaitian × fengshen 一格只有单边。现由
        civilizationMatrix() 派生 6×5 视图，并由单测钉死两份表严格等价。
     ⑤ 层间演化关系 CIVILIZATION_RELATIONS：把静态阶梯补成有来路的谱系
        （散化 / 演化 / 返本 / 相济），返本边一律指向更高文明层且 ≤799。
     ⑥ 文明时差 CIVILIZATION_DRIFT：39 局事件里有 17 局的阵容不在本期活跃
        器物层内。这不是脏数据，而是「器物跨纪流传」的常态，故建模为四类
        显式解读：本期契合 22 / 开天一源遗存 7 / 跨期器物沿用 9 / 纯阵法 1。
        守卫既钉「每局都可解释」，也由不变量⑭写死四类分布，防止注释与
        文案重演旧口径漂移，而不是硬改数据去凑契合率。
   ⚠️ 以上新增全部是**派生与解读**，不参与任何战力 / 胜负 / 位阶计算。

   11/08（四）实证闭环：审计抓出两处「叙事悬空」——
     ⑦ CIVILIZATION_RELATIONS 十条边里有 6 条没有任何体系内实证，纯属
        文案；现由 civilizationRelationEvidence() 从四类真实数据派生实证
        （契成员共现 / 事件阵容共现 / 同纪元活跃层共现 / 器物层发生学），
        并由守卫钉死「零空叙事 + 实证 id 零悬空 + 返本边必有返本契」。
     ⑧ 24 座阵法是体系一等公民，却完全没有文明归属；现由
        CIVILIZATION_FORMATION_SCHOOLS / _GROUPS 把 6 本源流派、3 分组
        映射为「制度三型 × 文明阶段 × 器物层」，civilizationOfFormation()
        纯派生且不改 zhenList.js 任何一个对象，守卫钉死零遗漏与双向自洽。
   ⚠️ 阵法与契的实证统计仍**只作解读**，不参与任何战力 / 胜负 / 位阶计算。

   11/08（五～六）阵法接入与制度轴闭环：审计抓出「维度只建了一半」——
     ⑨ 39 局事件**全部**布有阵法（合计 101 座次），但阵法制度型此前只在
        唯一一局「纯阵法」的解读里出现；其余 38 局的文明解读只讲器物层，
        「制之力」这条主线在事件谱里等于没落地。现新增制度时差四分类
        CIVILIZATION_INSTITUTION_DRIFT（本期制度 / 前史追认 / 前制沿用 /
        多制并用），由事件纪元与所用制度型的发生纪元纯派生，并把
        institutionAlignment 等字段并入 civilizationOfScenario 返回值。
        ⚠️ 这是与「器物时差」正交的第二条解读轴，**不改写 alignment 四分类**
        （本期契合 22 / 源宝遗存 7 / 跨期沿用 9 / 纯阵法 1 守恒，由守卫⑭
        写死具体分布），也不参与战力、胜负与位阶。
     ⑩ 48 式契里 24 式带 zhens 阵法条件，但 civilizationOfSet 只吃素材
        成员，契谱按文明层筛选时把阵法依托层整个漏掉，与「阵法已接入
        文明筛选」自相矛盾。现由 civilizationSetLayers() 给出
        「器物层 ∪ 阵法依托层」的筛选唯一真源，并在覆盖统计里补
        setByCarrierLayer。旧的两参调用返回字段一字不改（守卫④零回归）。
   ⚠️ 以上新增全部是**派生与解读**，不参与任何战力 / 胜负 / 位阶计算。

   ⚠️ 本文件只依赖 gradePower.js，**不得反向 import treasureList.js /
   zhenWar-data.js**：那两个模块是消费方，反向引用会形成循环依赖。
   开天一源 id 集合（KAITIAN_SOURCE_IDS）一律由调用方注入，不在此复制。
   键（key）与顺序由 tests/unit/zhen-war.test.mjs 的「文明谱系不变量」
   守卫与 EVENT_ERAS / MATERIAL_GROUPS 交叉钉死；11/09 增不变量⑭，把
   「四类时差 / 四类制度时差 / 阵法座次 / 实证条数 / 活跃格 / 契谱承载」
   等全部基线分布计数写死，避免注释或页面文案再次与真数据漂移。

   诚实分层：以下文明叙事为洪荒流 / 封神流小说演绎的推演设定，古籍可核者
   仅《三五历纪》《淮南子》《尚书》《山海经》《封神演义》等文献与器物名号；
   不宣称真实神话存在此文明分期，也不构成史实战力榜。
   ===================================================================== */
import {
  GRADE_POWER, PANGU_AXE_POWER, REUNION_CAP, ERA_POWER_BAND,
} from './gradePower.js'

/**
 * 器物文明六层（order 越小文明层级越高，数组顺序即库内品第顺序）。
 * tiers / grades 与 MATERIAL_GROUPS 同构：每件素材恰好命中一层。
 * limit 为该层「理论极限」——不是逐件固定值，同档按属性六维拉开差异。
 * originEra = 文明发生纪元；activeEras = 主要活跃纪元（按纪元时序排列）。
 * @type {Array<{key:string,order:number,band:'treasure'|'earth',name:string,
 *   icon:string,accent:string,originEra:string,activeEras:string[],
 *   tiers:string[],grades:string[],limit:number,limitNote:string,
 *   tenet:string,legacy:string,literature:string}>}
 */
export const CIVILIZATION_TIERS = [
  {
    key: 'hundun', order: 1, band: 'treasure', name: '混沌大道', icon: '◈', accent: '#7c3aed',
    originEra: 'hundun', activeEras: ['hundun'], tiers: ['混沌'], grades: [],
    limit: GRADE_POWER.混沌, limitNote: '混沌三宝恒 999，为 80% 封顶的本体锚点、不随属性浮动',
    tenet: '大道未判，器即道体：开天前无「造物」，只有道之自显，故量级最高而制度全无。',
    legacy: '三千大道 · 混沌三宝（造化玉碟 / 混沌珠 / 混沌青莲）· 开天一源',
    literature: '《周易·系辞上》「易与天地准，故能弥纶天地之道」；混沌三宝：洪荒流小说演绎',
  },
  {
    key: 'kaitian', order: 2, band: 'treasure', name: '开天先天', icon: '☯', accent: '#4338ca',
    originEra: 'hundun', activeEras: ['hundun', 'longhan', 'wuyao'], tiers: ['至宝'], grades: [],
    limit: GRADE_POWER.至宝, limitNote: '开天三宝 327–399，魔道弑神枪同入此档',
    tenet: '盘古斧一气分三，先天之气判清浊、定天地；此层是「开天」而非「造物」。',
    legacy: '开天三宝 · 清浊分判 · 后天诸宝由开天碎裂化生',
    literature: '《三五历纪》《五运历年记》盘古开天；斧分三宝：洪荒流小说演绎',
  },
  {
    key: 'gongde', order: 3, band: 'treasure', name: '玄黄功德', icon: '⬟', accent: '#b45309',
    originEra: 'hundun', activeEras: ['hundun', 'renzu'], tiers: ['gongde'], grades: [],
    limit: GRADE_POWER.gongdeHigh, limitNote: '玄黄双器 299 / 245，人族功德二器 158 / 130',
    tenet: '开天后玄黄功德凝器、人族圣器镇世；功德成于开天之后，故文明位阶列先天至宝之下。',
    legacy: '守御与定衡量 · 炼石补天 · 轩辕铸剑 / 大禹铸鼎 · 度量衡与疆理',
    literature: '《淮南子·览冥训》女娲补天 · 《尚书·尧典》历象授时 · 《尚书·禹贡》九州；《封神演义》玲珑塔',
  },
  {
    key: 'lingbao', order: 4, band: 'earth', name: '灵宝分化', icon: '◇', accent: '#0f766e',
    originEra: 'longhan', activeEras: ['longhan', 'wuyao', 'fengshen'], tiers: ['极品', '后天至宝', '上品', '中品', '下品', '上品后天', '中品后天', '下品后天'], grades: [],
    limit: GRADE_POWER.极品, limitNote: '灵宝八档理论极限：极品与后天至宝共用 299 / 上品 158 / 中品 99 / 下品 45 / 上品后天 125 / 中品后天 78 / 下品后天 35（后天三档列品第之末，per-grade 对标同档先天 ×80%、严格低于同档先天；后天至宝对标极品先天、不受此约束），档内按属性六维拉开 82%–100%',
    tenet: '开天一源散为万宝，各承一脉、专主一能；品第由「全能」降为「专能」。',
    legacy: '诸宝散落三族 · 阵图与法器分工 · 可自成阵者另标 formsArray',
    literature: '《封神演义》法宝品第 · 《云笈七签》丹鼎信仰',
  },
  {
    key: 'linggen', order: 5, band: 'earth', name: '地脉灵根', icon: '❈', accent: '#0891b2',
    originEra: 'hundun', activeEras: ['hundun', 'longhan', 'wuyao', 'renzu'], tiers: ['灵根'], grades: ['极品灵根', '先天灵根'],
    limit: GRADE_POWER.极品,
    limitNote: '11/09 起极品灵根与极品先天灵宝同级别、理论极限同为 299（此前误挂中品 99）；先天灵根 45–71 仍为地脉推演值',
    tenet: '青莲根须与莲子化生灵根，主生养而不主攻伐；文明由「夺」转向「养」。极品灵根与极品灵宝同级不同位：战力同极限，文明层级仍在其后。',
    legacy: '建木扶桑通天地 · 蟠桃人参果延寿 · 悟道茶清心见性 · 黄中李独列极品且同极限 299',
    literature: '《山海经·海内经》建木 · 《山海经·海外东经》扶桑；《西游记》五庄观人参果',
  },
  {
    key: 'dongtian', order: 6, band: 'earth', name: '洞天祖庭', icon: '⌂', accent: '#6d28d9',
    originEra: 'longhan', activeEras: ['longhan', 'wuyao', 'renzu', 'fengshen'], tiers: ['xiandao'], grades: ['先天洞天'],
    limit: GRADE_POWER.中品, limitNote: '地脉气运镇阵 45–66，非器非宝、不列入法宝品第序列',
    tenet: '地脉自立为界、道场各有所归：文明由「随身之器」进于「居处之制」。',
    legacy: '三仙岛 · 昆仑祖脉 · 花果山水帘洞 · 洞天福地观念',
    literature: '《山海经·大荒西经》昆仑；《西游记》第一回「花果山福地，水帘洞洞天」',
  },
]

/**
 * 文明阶段五段（key / order 必须与 EVENT_ERAS 一一对应，由单测钉死）。
 * layers 把「洪荒史时间轴」与「器物文明层级」交叉关联：一段纪元中活跃
 * 的器物层。powerNote 不复写数值口径，只解释量级背后的文明含义；带区间
 * 一律取 ERA_POWER_BAND，避免出现第二套战力说明。
 * @type {Array<{key:string,order:number,name:string,stage:string,tenet:string,
 *   legacy:string,institution:string,powerNote:string,literature:string,
 *   layers:string[]}>}
 */
export const CIVILIZATION_STAGES = [
  {
    key: 'hundun', order: 1, name: '混沌纪', stage: '大道未判 · 道体自显',
    tenet: '无族、无制、无史，只有道与器的同一；文明尚未开始，量级却居全部纪元之顶。',
    legacy: '三千大道 / 混沌三宝 / 开天一源',
    institution: '无（道即秩序）',
    powerNote: '道之力：混沌纪 ≥999，量级最高而文明未萌',
    literature: '《三五历纪》「天地混沌如鸡子」；《周易·系辞上》',
    layers: ['hundun', 'kaitian', 'gongde', 'linggen'],
  },
  {
    key: 'longhan', order: 2, name: '龙汉初劫', stage: '气化三族 · 道统初立',
    tenet: '开天后诸宝散落、族裔分流，紫霄讲道立「道统」；文明由道体降为可传承的谱系。',
    legacy: '三族分流 / 紫霄讲道 / 三清分宝 / 诸宝散落',
    institution: '道统师承 · 分宝定脉',
    powerNote: '族之力：0–777 有高有低，诸宝与阵法各承一脉',
    literature: '《山海经》三族名号；紫霄讲道 / 龙汉初劫：洪荒流小说演绎',
    layers: ['kaitian', 'lingbao', 'linggen', 'dongtian'],
  },
  {
    key: 'wuyao', order: 3, name: '巫妖量劫', stage: '巫掌地 · 妖掌天',
    tenet: '两套秩序争衡：周天星斗以星象立法，十二都天以血气凝身；天庭制度于此现雏形。',
    legacy: '周天星斗 / 十二都天 / 天庭雏形 / 巫妖终战',
    institution: '妖族天庭 · 巫族祖巫共治',
    powerNote: '族之力：0–777，星斗与都天为中间三纪之顶',
    literature: '《淮南子·天文训》《山海经》祖巫名号；星斗 / 都天：洪荒流小说演绎',
    layers: ['kaitian', 'lingbao', 'linggen', 'dongtian'],
  },
  {
    key: 'renzu', order: 4, name: '人族纪元', stage: '补天铸鼎 · 人文功德',
    tenet: '文明由「力」转向「制」：补天、定衡量、铸九鼎，不靠杀伐而靠制度镇世。',
    legacy: '炼石补天 / 玄黄功德双器 / 轩辕剑 · 九州鼎 / 度量衡与九州疆理',
    institution: '度量衡 · 九州疆理 · 礼法之始',
    powerNote: '制之力：人族纪 ≤200，量级最低而文明贡献最高',
    literature: '《淮南子·览冥训》女娲补天 · 《尚书·禹贡》九州 · 《尚书·尧典》历象授时',
    layers: ['gongde', 'linggen', 'dongtian'],
  },
  {
    key: 'fengshen', order: 5, name: '封神量劫', stage: '三教签押 · 天命定序',
    tenet: '量劫收束为「榜」：神职有额、名分有序，天命由征战转为官僚定序。',
    legacy: '封神榜 / 天地人三书 / 诛仙万仙 / 三教签押',
    institution: '天庭神职体系 · 三教共签',
    powerNote: '制之力：0–777，杀伐仍盛而终归于定名',
    literature: '《封神演义》；天地人三书 / 量劫总纲：本项目推演',
    layers: ['lingbao', 'dongtian'],
  },
]

/**
 * 文明阶段递降关系：文明由「道之力」降为「族之力」、再入「制之力」的递降链。
 * 与层间演化关系（器物层之间）正交，描述五段文明时间轴自身的演进。
 * from.order ＜ to.order 须严格顺流（文明层级递降），端点须为相邻阶段，由单测钉死。
 * ⚠️ 只作推演解读，不参与任何战力 / 胜负 / 位阶计算。
 */
export const CIVILIZATION_STAGE_TRANSITION_KINDS = Object.freeze({
  descend: { name: '文明递降', icon: '⤵', accent: '#b45309', note: '道之力 → 族之力 → 制之力，量级随文明入制而降、贡献反增' },
})

export const CIVILIZATION_STAGE_TRANSITIONS = [
  {
    key: 'dao-zu', from: 'hundun', to: 'longhan', kind: 'descend', title: '道体入史',
    note: '大道自显而盘古开天，诸宝散落、族裔分流，文明由无史入有史（道之力 ＞ 族之力）。',
  },
  {
    key: 'zu-zheng', from: 'longhan', to: 'wuyao', kind: 'descend', title: '道统争衡',
    note: '道统师承与分宝定脉，在龙汉初劫后转为巫妖两族秩序争衡，族之力盛极。',
  },
  {
    key: 'li-zhi', from: 'wuyao', to: 'renzu', kind: 'descend', title: '力转于制',
    note: '族裔之力终局，人族以补天铸鼎立制度，文明由力入制（族之力 ＞ 制之力）。',
  },
  {
    key: 'zhi-xu', from: 'renzu', to: 'fengshen', kind: 'descend', title: '制归于序',
    note: '度量衡与九州疆理，至封神量劫收束为榜，制之力归于定名定序。',
  },
]

/** 阶段递降链：把五段文明阶段串成一条由道入制的演进路径（纯派生）。 */
export function civilizationStageTransitions() {
  return CIVILIZATION_STAGE_TRANSITIONS.map((t) => ({
    ...t,
    fromName: civilizationStage(t.from)?.name || t.from,
    toName: civilizationStage(t.to)?.name || t.to,
    kindName: CIVILIZATION_STAGE_TRANSITION_KINDS[t.kind]?.name || t.kind,
  }))
}

/**
 * 文明公理（用户钦定铁律的可读总纲，页面直接渲染，不参与战力计算）。
 * basis 指向代码执行点，guard 指向钉死它的单测用例名。
 */
export const CIVILIZATION_AXIOMS = [
  {
    key: 'order', icon: '▤', title: '文明层级',
    text: '混沌至宝 ＞ 先天至宝 ＞ 后天功德至宝 ＞ 灵宝四品 ＞ 灵根 · 洞天。功德成于开天之后，故位在开天三宝之下；库内排列顺序即文明层级。⚠️ 此序是文明位阶、不是逐件战力序：极品灵根与极品灵宝同理论极限 299，仍按文明层级列在其后。',
    basis: 'MATERIAL_GROUPS 前三组 + TREASURE_LIST 前 11 件 · 由「品第排序不变量」守卫钉死',
    guard: '文明谱系不变量① / 品第排序不变量',
  },
  {
    key: 'power', icon: '◈', title: '道 ＞ 族 ＞ 制',
    text: '混沌纪 ≥999 为道之力，龙汉 / 巫妖 / 封神 0–777 为族之力，人族纪 ≤200 为制之力；量级随文明由「力」入「制」而降，文明贡献反而递增。',
    basis: 'ERA_POWER_BAND · 混沌纪最小值恒大于其余纪元最大值',
    guard: '文明谱系不变量② / 纪元量级带双层不变量',
  },
  {
    key: 'reunion', icon: '⟲', title: '返本不追平',
    text: '下级拼凑 / 返本归元成上级本体，合算战力恒 ≤ 本体 999 × 80% = 799；盘古斧 1288 是开天之器、不在混沌灵宝品第内，不得援引豁免。',
    basis: 'REUNION_CAP · 80% 封顶铁律继续适用',
    guard: '战力体系不变量①',
  },
  {
    key: 'variance', icon: '◇', title: '同档异材',
    text: '钦定值是各品第的理论极限而非逐件固定值；同档按 0.8 × 旧战力序 + 0.2 × 属性六维总和 映射到极限的 82%–100%，属性不同则战力有差。',
    basis: 'GRADE_POWER · 混沌三宝为封顶锚点，恒 999 不浮动',
    guard: '战力体系不变量①',
  },
  {
    key: 'xianhou', icon: '✸', title: '先天为本 · 后天为用',
    text: '开天所生、灵根自然成形（紫金红葫芦 / 羊脂玉净瓶）、紫霄宫分宝崖所颁者（紫金铃 / 诛仙四剑 / 太极图 / 山河社稷图 / 招妖幡等）＝先天；圣人 / 大能后天炼制或本命者＝后天。后天灵宝内分上中下三档、per-grade 对标同档先天 ×80%，严格低于同档先天，但类目仍列灵宝之末。',
    basis: 'MATERIAL_GROUPS 后天三档 · treasureList.js 先天/后天判定铁律',
    guard: '文明谱系不变量① / 品第排序不变量',
  },
  {
    key: 'tongyuan', icon: '✦', title: '开天一源 · 不互斥',
    text: '开天一源（三宝、四莲、五旗、弑神枪花径、三清证道三宝、灵根、功德双器）本出一源，不作阵营互斥；豁免靠 REUNION_SYSTEMS 体系交集判定。非源宝照常互斥，下级拼凑返本归元仍受 80% 封顶 ≤799 约束。',
    basis: 'REUNION_SYSTEMS · KAITIAN_SOURCE_IDS',
    guard: '战力体系不变量① / 契体系不变量',
  },
]

/**
 * 层间演化关系：把静态六层阶梯补成「有来路」的文明谱系。
 * kind 四型见 CIVILIZATION_RELATION_KINDS；方向由 order 约束：
 *   scatter / evolve 顺流（from.order ＜ to.order，文明由全能降为专能、由器入制）
 *   return 逆流（to.order ＜ from.order，返本归元且受 80% 封顶 ≤799 约束）
 *   bridge 跨带（两端 band 不同，宝之三阶与地之三属相济）
 * 端点、方向与「6 层全连通」由 zhen-war 单测钉死，不另在页面维护一份。
 */
export const CIVILIZATION_RELATION_KINDS = Object.freeze({
  scatter: { name: '一源散化', icon: '⋔', accent: '#0f766e', note: '高层散为低层，由全能降为专能' },
  evolve: { name: '顺流演化', icon: '→', accent: '#4338ca', note: '文明沿时间轴渐次立制' },
  return: { name: '返本归元', icon: '⟲', accent: '#b45309', note: '低层拼凑回高层，恒不追平本体' },
  bridge: { name: '宝地相济', icon: '⇌', accent: '#6d28d9', note: '宝之三阶与地之三属同压一阵' },
})

export const CIVILIZATION_RELATIONS = [
  {
    key: 'yuan-pan', from: 'hundun', to: 'kaitian', kind: 'evolve', title: '开天判分',
    note: '道体自显而盘古斧一气分三，清浊既判始有「开天三宝」；文明由无史入有史。',
    basis: '开天一源 · 三宝同源不作阵营互斥',
  },
  {
    key: 'de-qi', from: 'kaitian', to: 'gongde', kind: 'evolve', title: '玄黄凝器',
    note: '开天之后玄黄功德凝器、人族圣器镇世；功德成于开天后，故位在开天三宝之下。',
    basis: 'GRADE_POWER.gongdeHigh · 功德双器 299 / 245，人族功德 158 / 130',
  },
  {
    key: 'yuan-san', from: 'kaitian', to: 'lingbao', kind: 'scatter', title: '一源散万宝',
    note: '开天一源散为极品 / 上品 / 中品 / 下品四档，各承一脉、专主一能；品第由全能降为专能。',
    basis: 'MATERIAL_GROUPS · 灵宝四档理论极限 299 / 158 / 99 / 45',
  },
  {
    key: 'lian-gen', from: 'hundun', to: 'linggen', kind: 'scatter', title: '青莲化生根',
    note: '混沌青莲根须与莲子化生灵根，主生养而不主攻伐；文明由「夺」转向「养」。',
    basis: 'QINGLIAN_SOURCE_IDS / LINGGEN_SOURCE_IDS',
  },
  {
    key: 'gen-jie', from: 'linggen', to: 'dongtian', kind: 'evolve', title: '地脉立界',
    note: '生养之根进而自立为界、道场各有所归，文明由「随身之物」进于「居处之制」。',
    basis: '洞天祖庭 · 地脉气运镇阵',
  },
  {
    key: 'qi-chang', from: 'lingbao', to: 'dongtian', kind: 'evolve', title: '法器归道场',
    note: '诸宝不再只是随身法器，而与祖庭、阵图绑定，出现「器有所归」的制度雏形。',
    basis: '三仙岛 / 昆仑祖脉 / 花果山水帘洞',
  },
  {
    key: 'de-zhi', from: 'gongde', to: 'dongtian', kind: 'bridge', title: '制度承功德',
    note: '玄黄定衡量、九州分疆理，功德之器转为洞天各有归属的制度依据。',
    basis: '《尚书·禹贡》九州 · 度量衡与疆理',
  },
  {
    key: 'bao-di', from: 'kaitian', to: 'linggen', kind: 'bridge', title: '宝地相济',
    note: '开天先天（宝之三阶）与地脉灵根（地之三属）同压一阵，以道体统地脉，相济而不相轧。',
    basis: 'civilizationHarmony · 宝地相济标签',
  },
  {
    key: 'fan-kai', from: 'lingbao', to: 'kaitian', kind: 'return', title: '三宝返本',
    note: '下级法宝 / 灵宝拼凑返本归元，合算战力恒 ≤ 本体 999 × 80% = 799，不追平开天三宝。',
    basis: 'REUNION_CAP · 战力体系不变量①',
  },
  {
    key: 'fan-lian', from: 'lingbao', to: 'hundun', kind: 'return', title: '青莲重凝',
    note: '四莲（花）＋五方旗（叶）＋本源道标重凝混沌青莲完全体 777，仍 ≤ 799 且 < 999 本体。',
    basis: 'REUNION_CAP · 青莲六阶 ladder 严格递增',
  },
  {
    key: 'bao-gen', from: 'lingbao', to: 'linggen', kind: 'evolve', title: '宝养相济',
    note: '灵宝分化主专能用、地脉灵根主生养，同属地之三属，文明由「夺」入「养」递降相济而不相轧。',
    basis: 'lingbao.linggen 同属地之三属 · 文明相性「宝地相济」',
  },
  {
    key: 'de-gen', from: 'gongde', to: 'linggen', kind: 'bridge', title: '功德泽养',
    note: '玄黄功德凝器而定衡量，余蕴泽被地脉生养；功德之器与灵根同承开天余蕴，由制入养。',
    basis: 'gongde.linggen 同承开天 · 玄黄功德与灵根',
  },
  {
    key: 'kai-dong', from: 'kaitian', to: 'dongtian', kind: 'bridge', title: '道体统居',
    note: '开天先天（道体所判）与洞天祖庭（居处之制）跨宝地两带，道体统摄居处，由器入制。',
    basis: 'kaitian.dongtian 宝地相济 · 洞天祖庭为居处之制',
  },
]

/**
 * 阵法文明 · 制度三型（阵法不是器物，不进六层器物阶梯，但自有制度归属）。
 * 24 座阵法按 school 归制度型、按 group 归所依托的器物文明层：
 *   道统之制（易道 / 数术 / 兵家）→ 龙汉初劫「道统师承 · 分宝定脉」
 *   族裔之制（妖族 / 巫族）      → 巫妖量劫「妖族天庭 · 祖巫共治」
 *   空门之制（佛家）            → 封神量劫「因果定序 · 六道轮回」
 *   sequence 数术九阵 → 灵宝分化（阵图与法器分工）；
 *   honghuang / novel 洪荒诸阵 → 洞天祖庭（祖庭道场、器有所归）。
 * 正向映射与「阶段 layers 必含该器物层」的双向自洽由守卫⑧钉死。
 */
export const CIVILIZATION_FORMATION_INSTITUTIONS = Object.freeze({
  daotong: {
    key: 'daotong', name: '道统之制', icon: '☯', accent: '#4338ca', era: 'longhan',
    note: '易道 / 数术 / 兵家同出《易》与黄老，以师承定谱系，文明由道体降为可传之制。',
  },
  zuyi: {
    key: 'zuyi', name: '族裔之制', icon: '⚑', accent: '#b45309', era: 'wuyao',
    note: '周天星斗以星象立法、十二都天以血气凝身，两套族裔秩序争衡而天庭制度现雏形。',
  },
  kongmen: {
    key: 'kongmen', name: '空门之制', icon: '☸', accent: '#6d28d9', era: 'fengshen',
    note: '六道轮回以因果定序、须弥芥子以芥子纳界，杀伐之外另立一套名分秩序。',
  },
})

/** 本源流派 → 制度型（zhenList.js 的 6 个 school 必须全部登记，由守卫钉死）。 */
export const CIVILIZATION_FORMATION_SCHOOLS = Object.freeze({
  易道: 'daotong', 数术: 'daotong', 兵家: 'daotong',
  妖族: 'zuyi', 巫族: 'zuyi', 佛家: 'kongmen',
})

/** 阵法分组 → 所依托的器物文明层（3 个 group 必须全部登记）。 */
export const CIVILIZATION_FORMATION_GROUPS = Object.freeze({
  sequence: 'lingbao', honghuang: 'dongtian', novel: 'dongtian',
})

/**
 * 文明时差四分类：事件阵容未必落在所属纪元的活跃器物层内。
 * 与其硬改数据凑契合率，不如把「器物跨纪流传」建成显式规则。
 */
export const CIVILIZATION_DRIFT = Object.freeze({
  aligned: {
    key: 'aligned', label: '本期契合', icon: '◎', accent: '#0f766e',
    hint: '所用器物层全部属于本期活跃层，阵容与文明阶段同步。',
  },
  source: {
    key: 'source', label: '开天一源遗存', icon: '✦', accent: '#7c3aed',
    hint: '阵容含开天一源分体，本体虽生于此纪之前，分体可跨纪流传。',
  },
  legacy: {
    key: 'legacy', label: '跨期器物沿用', icon: '⧗', accent: '#b45309',
    hint: '本期动用了不在活跃层内的既有器物（前代法器或更早的灵宝分化），制度已进而器物未改，属文明时差。',
  },
  formation: {
    key: 'formation', label: '纯阵法 · 无器物', icon: '◇', accent: '#0891b2',
    hint: '本局纯以阵法成局，未压器物；文明维度落在阵法所依托的器物层与制度型上，而非压阵之器。',
  },
})

/**
 * 制度时差四分类：与「器物时差」CIVILIZATION_DRIFT 正交的第二条解读轴。
 * 事件纪元 vs 该局所用阵法制度型的发生纪元（institutions[].era）：
 *   aligned       本期制度 —— 全部制度型的发生纪元即事件纪元
 *   retrospective 前史追认 —— 事件早于所用制度型；混沌 / 人族之世本无此制，
 *                  后起制度追认其编排（「道之力无制」「制之力托于器物」的印证）
 *   borrowed      前制沿用 —— 事件晚于所用制度型；后世纪仍沿用前代制度
 *   mixed         多制并用 —— 一局内出现两种以上制度型（含本期＋跨期并存）
 * 判定纯由 civilizationInstitutionAlignment() 派生，未注入阵法解析时返回 ''，
 * 不伪造制度归属；四类都不得参与战力 / 胜负 / 位阶计算。
 */
export const CIVILIZATION_INSTITUTION_DRIFT = Object.freeze({
  aligned: {
    key: 'aligned', label: '本期制度', icon: '◎', accent: '#0f766e',
    hint: '本局阵法全属该纪元的制度型，器物与制度同步成局。',
  },
  retrospective: {
    key: 'retrospective', label: '前史追认', icon: '✦', accent: '#7c3aed',
    hint: '事件早于所用制度型的发生纪元：混沌 / 人族之世本无此制，后起制度追认其编排。',
  },
  borrowed: {
    key: 'borrowed', label: '前制沿用', icon: '⧗', accent: '#b45309',
    hint: '事件晚于所用制度型的发生纪元：后世纪仍沿用前代制度，器物已进而制度未改。',
  },
  mixed: {
    key: 'mixed', label: '多制并用', icon: '⇌', accent: '#6d28d9',
    hint: '同一局并用两种以上制度型（或本期制度与跨期制度并存），制度来源不一。',
  },
})

/** 文明标尺汇总（页面与守卫共用，避免各处再算一次上下限）。 */
export const CIVILIZATION_SCALE = Object.freeze({
  reunionCap: REUNION_CAP,
  panguAxe: PANGU_AXE_POWER,
  hundunFloor: ERA_POWER_BAND.hundun.min,
  renzuCeil: ERA_POWER_BAND.renzu.max,
  midCeil: ERA_POWER_BAND.wuyao.max,
})

/** 某件素材所属的器物文明层级 key（tiers / grades 不重叠，零悬空）。 */
export const civilizationOf = (tr) => CIVILIZATION_TIERS.find(
  (c) => c.tiers.includes(tr?.tier) || (c.grades || []).includes(tr?.grade),
)?.key || ''

/** 查表助手。 */
export const civilizationTier = (key) => CIVILIZATION_TIERS.find((c) => c.key === key)
export const civilizationStage = (key) => CIVILIZATION_STAGES.find((s) => s.key === key)

/** 某段文明阶段活跃的器物层（供页面时间轴显示）。 */
export const civilizationLayersOfStage = (era) => (
  civilizationStage(era)?.layers || []
).map(civilizationTier).filter(Boolean)

/**
 * 制度时差判定：把一局事件用到的制度型 key 列表与事件纪元比对，落成
 * CIVILIZATION_INSTITUTION_DRIFT 四类之一。无制度型 / 未登记纪元时返回 ''，
 * 由调用方决定「未展开」而不伪造归属。纯函数，只读入参。
 */
export function civilizationInstitutionAlignment(era, institutionKeys = []) {
  const keys = Array.isArray(institutionKeys) ? institutionKeys : []
  const eras = [...new Set(keys.map(
    (k) => CIVILIZATION_FORMATION_INSTITUTIONS[k]?.era,
  ).filter(Boolean))]
  const stage = civilizationStage(era)
  if (!eras.length || !stage) return ''
  if (eras.length > 1) return 'mixed'
  if (eras[0] === era) return 'aligned'
  const target = civilizationStage(eras[0])
  if (!target) return ''
  return target.order > stage.order ? 'retrospective' : 'borrowed'
}

/** 素材卡用的短标签（不额外存一份层名）。 */
export const civilizationLabel = (tr) => {
  const c = civilizationTier(civilizationOf(tr))
  return c ? { short: c.band === 'treasure' ? '宝三阶' : '地三属', name: c.name, order: c.order } : null
}

/**
 * 阵法的文明归属（纯派生、只读入参、不改 zhenList.js 任何对象）。
 * school 定制度型与文明阶段，group 定所依托的器物文明层；二者必须双向自洽
 * ——该阶段的 layers 必须包含该器物层（否则映射写错，由守卫⑧钉死）。
 * 返回 null 表示有未登记的本源流派 / 分组，覆盖统计会计入「未映射」。
 */
export function civilizationOfFormation(zhen) {
  if (!zhen) return null
  const institutionKey = CIVILIZATION_FORMATION_SCHOOLS[zhen.school]
  const layer = CIVILIZATION_FORMATION_GROUPS[zhen.group]
  const institution = CIVILIZATION_FORMATION_INSTITUTIONS[institutionKey]
  const stage = institution ? civilizationStage(institution.era) : null
  const tier = civilizationTier(layer)
  if (!institution || !stage || !tier) return null
  return {
    key: zhen.to, name: zhen.title || zhen.to, school: zhen.school, group: zhen.group,
    institution: institutionKey, institutionName: institution.name,
    institutionIcon: institution.icon, institutionAccent: institution.accent,
    institutionNote: institution.note,
    era: stage.key, eraName: stage.name,
    layer, layerName: tier.name, layerIcon: tier.icon,
    selfConsistent: stage.layers.includes(layer) && tier.activeEras.includes(stage.key),
    label: `${institution.name} · ${tier.name}`,
    note: `${stage.name}「${stage.institution}」· ${institution.note}`,
  }
}

/**
 * 一组压阵之物的文明画像（纯派生，只读入参、不参与战力与胜负）。
 * top = 命中的最高文明层（order 最小），span = 最高到最低之间跨了几层，
 * crossBand = 是否同时动用「宝之三阶」与「地之三属」两套文明器物。
 */
export function civilizationProfile(items = []) {
  const list = Array.isArray(items) ? items : []
  const counts = new Map()
  for (const tr of list) {
    const key = civilizationOf(tr)
    if (key) counts.set(key, (counts.get(key) || 0) + 1)
  }
  const layers = [...counts.keys()].sort(
    (a, b) => civilizationTier(a).order - civilizationTier(b).order,
  )
  const top = layers[0] || ''
  const bottom = layers[layers.length - 1] || ''
  const span = layers.length ? civilizationTier(bottom).order - civilizationTier(top).order + 1 : 0
  const crossBand = new Set(layers.map((k) => civilizationTier(k).band)).size > 1
  const label = !layers.length ? '空空间'
    : layers.length === 1 ? `${civilizationTier(top).name} · 同层同源`
      : crossBand ? `宝地相济 · ${layers.length} 层` : `同带递降 · ${layers.length} 层`
  return {
    total: layers.reduce((n, k) => n + counts.get(k), 0),
    byLayer: Object.fromEntries(counts),
    layers,
    top,
    bottom,
    span,
    crossBand,
    label,
  }
}

/**
 * 一个空间的完整文明画像：器物层（压阵之物）＋ 阵法依托层（制度型）。
 * 上一轮已把 24 座阵法映射到器物层，但空间画像此前只吃素材，于是
 * 「有阵法无器物」被判空空间、战役里 59/78 个空间漏掉文明层。本函数把
 * 两条线索并成一张画像；civilizationProfile 本身保持不变（守卫④⑥零回归）。
 * ⚠️ 纯派生、只读入参、不参与战力 / 胜负 / 位阶。参数一律由调用方注入。
 */
export function civilizationSpaceProfile({ treasures = [], zhens = [] } = {}) {
  const items = Array.isArray(treasures) ? treasures : []
  const formationList = Array.isArray(zhens) ? zhens : []
  const treasure = civilizationProfile(items)
  const formations = formationList.map(civilizationOfFormation).filter(Boolean)
  const byLayer = {}
  for (const [k, n] of Object.entries(treasure.byLayer)) {
    byLayer[k] = { treasures: n, formations: 0 }
  }
  for (const z of formations) {
    if (!byLayer[z.layer]) byLayer[z.layer] = { treasures: 0, formations: 0 }
    byLayer[z.layer].formations += 1
  }
  const orderOf = (k) => civilizationTier(k).order
  const layers = Object.keys(byLayer).sort((a, b) => orderOf(a) - orderOf(b))
  const formationLayers = [...new Set(formations.map((z) => z.layer))].sort(
    (a, b) => orderOf(a) - orderOf(b),
  )
  const institutions = [...new Set(formations.map((z) => z.institution))]
  const institutionNames = institutions.map((k) => CIVILIZATION_FORMATION_INSTITUTIONS[k].name)
  const layerNames = formationLayers.map((k) => civilizationTier(k).name)
  const top = layers[0] || ''
  const bottom = layers[layers.length - 1] || ''
  const span = layers.length ? orderOf(bottom) - orderOf(top) + 1 : 0
  const crossBand = new Set(layers.map((k) => civilizationTier(k).band)).size > 1
  const label = !layers.length ? '空空间'
    : !treasure.layers.length ? `阵法成局 · ${layerNames.join(' / ')}`
      : !formations.length ? treasure.label
        : `${treasure.layers.length} 层器物 + ${formationLayers.length} 层阵法 · ${crossBand ? '宝地相济' : '同带递降'}`
  const note = !formations.length
    ? '未布阵，文明维度只由压阵之物承载。'
    : `${formations.length} 座阵法（${institutionNames.join(' / ')}）依托 ${layerNames.join(' / ')}；器物 ${treasure.total} 件归 ${treasure.layers.length} 层。`
  return {
    treasure, formations, formationTotal: formations.length, formationLayers,
    institutions, institutionNames, byLayer, layers, top, bottom, span, crossBand,
    label, note,
  }
}

/**
 * 合成契的文明跨度：由成员素材（requires + anyOf）推导该契动用了哪些
 * 器物层。resolve 由消费方注入（页面传 treasureById），避免循环依赖。
 * 只作解读，不改写 set，也不改变契的战力与压制链。
 */
export function civilizationOfSet(set, resolve, options = {}) {
  const { resolveZhen } = options
  const ids = [...(set?.requires || []), ...(set?.anyOf || [])]
  const members = typeof resolve === 'function'
    ? ids.map(resolve).filter(Boolean)
    : []
  const profile = civilizationProfile(members)
  const topName = profile.top ? civilizationTier(profile.top).name : '无素材成员'
  // 该契的成员层同时命中某条演化边两端，即为这条边的「契实证」。
  // ⚠️ 演化边两端只认器物层：阵法条件提供的是「文明承载」而非层间演化来路。
  const relations = CIVILIZATION_RELATIONS.filter(
    (r) => profile.layers.includes(r.from) && profile.layers.includes(r.to),
  )
  const relationKinds = [...new Set(relations.map((r) => r.kind))]
  // 48 式契里 24 式带 zhens 阵法条件。阵法所依托的器物层同样是这式契的
  // 文明承载，但**不计入 members / total / span**（那些是器物成员口径）。
  // resolveZhen 不注入时 formationLayers 为空，旧的两参调用零回归。
  const zhenCivs = typeof resolveZhen === 'function'
    ? (set?.zhens || []).map(resolveZhen).filter(Boolean)
      .map(civilizationOfFormation).filter(Boolean)
    : []
  const byOrder = (a, b) => civilizationTier(a).order - civilizationTier(b).order
  const formationLayers = [...new Set(zhenCivs.map((z) => z.layer))].sort(byOrder)
  const formationInstitutions = [...new Set(zhenCivs.map((z) => z.institution))]
  const carrierLayers = [...new Set([...profile.layers, ...formationLayers])].sort(byOrder)
  const formationNote = zhenCivs.length
    ? `阵法条件 ${zhenCivs.length} 座 · ${formationLayers.map((k) => civilizationTier(k).name).join(' / ')} · ${formationInstitutions.map((k) => CIVILIZATION_FORMATION_INSTITUTIONS[k].name).join(' / ')}`
    : '无阵法条件 · 文明承载全由成员素材给出'
  return {
    ...profile,
    members: members.length,
    relations: relations.map((r) => r.key),
    relationKinds,
    // 演化边描述的是「层与层之间的文明来路」，不是每式契都必须跨层：
    // 多数契由同层素材凝练而成，属层内成契，需与「跨层未入谱」分开表述。
    relationNote: relations.length
      ? relations.map((r) => `${CIVILIZATION_RELATION_KINDS[r.kind].icon} ${r.title}`).join(' / ')
      : profile.layers.length === 1
        ? `◌ ${topName} · 层内凝练（同层成契，不跨演化边）`
        : `◌ 跨 ${profile.layers.length} 层 · 未落在既有演化边上`,
    note: profile.top
      ? `${topName} · ${profile.layers.length} 层器物 / 跨 ${profile.span} 层${profile.crossBand ? ' · 宝地相济' : ''}`
      : '无素材成员可推文明层',
    formationLayers, formationInstitutions, formationTotal: zhenCivs.length,
    carrierLayers, formationNote,
  }
}

/**
 * 契谱文明筛选的**唯一口径**：成员素材层 ∪ 阵法条件所依托的器物层。
 * 页面按层筛选契、覆盖统计 setByCarrierLayer、守卫⑫都走这里，避免三处
 * 各写一份并集。resolveZhen 不注入时退化为「只看成员素材」的旧口径。
 * ⚠️ 纯派生，不改写 set，也不改变任何契的战力与压制链。
 */
export function civilizationSetLayers(set, resolve, options = {}) {
  return civilizationOfSet(set, resolve, options).carrierLayers
}

/**
 * 文明相性标签：只作推演解读，不加权、不改变胜负判定。
 * 同层纯一 ＞ 同带递降 ＞ 宝地相济 ＞ 宝地驳杂（跨 4 层以上）。
 */
export function civilizationHarmony(items = []) {
  const p = civilizationProfile(items)
  if (!p.layers.length) {
    return {
      key: 'empty', label: '无压阵之物',
      hint: '未压器物；若已布阵，文明维度由阵法制度型与所依托的器物层承载（见空间文明构成）。',
    }
  }
  if (p.layers.length === 1) {
    return {
      key: 'pure', label: '同层同源',
      hint: `全部归于「${civilizationTier(p.top).name}」一层，气机纯粹、无文明位差。`,
    }
  }
  if (p.crossBand && p.span >= 4) {
    return {
      key: 'mixed', label: '宝地驳杂',
      hint: `自「${civilizationTier(p.top).name}」直落「${civilizationTier(p.bottom).name}」，跨 ${p.span} 层且兼用宝地两属，文明位差最大。`,
    }
  }
  if (p.crossBand) {
    return {
      key: 'bridge', label: '宝地相济',
      hint: `宝之三阶与地之三属同压一阵，跨 ${p.span} 层；以道体统地脉，相济而不相轧。`,
    }
  }
  return {
    key: 'graded', label: '同带递降',
    hint: `同属${civilizationTier(p.top).band === 'treasure' ? '宝之三阶' : '地之三属'}，自「${civilizationTier(p.top).name}」递降 ${p.span} 层，位阶有序。`,
  }
}

/**
 * 6 × 5 活跃矩阵：器物层 × 文明阶段。
 * 唯一真源是 CIVILIZATION_TIERS[].activeEras 与 CIVILIZATION_STAGES[].layers；
 * 两份表必须严格等价（由守卫钉死），本函数只派生视图，不产生第三份口径。
 */
export function civilizationMatrix() {
  return CIVILIZATION_TIERS.map((tier) => ({
    key: tier.key, name: tier.name, icon: tier.icon, accent: tier.accent,
    order: tier.order, band: tier.band,
    cells: CIVILIZATION_STAGES.map((stage) => {
      const fromTier = tier.activeEras.includes(stage.key)
      const fromStage = stage.layers.includes(tier.key)
      return {
        era: stage.key, eraName: stage.name, fromTier, fromStage,
        active: fromTier && fromStage,
        drift: fromTier !== fromStage,
      }
    }),
  }))
}

/**
 * 一局洪荒事件的文明时差画像（纯派生、只读入参）。
 * 用所属纪元的活跃器物层比对实际阵容，落成 CIVILIZATION_DRIFT 四类之一：
 * aligned 本期契合 / source 开天一源遗存 / legacy 前代器物沿用 / formation 纯阵法。
 * 判定关键是「开天一源分体可跨纪流传」：源宝落在非活跃层不算文明时差，
 * 只有**非源宝**越过活跃层才算「前代器物沿用」，否则含一件源宝就把整局
 * 判为遗存，会让解释力失效。sourceIds 由调用方注入（KAITIAN_SOURCE_IDS）。
 * ⚠️ 阵法自身亦有文明归属：resolveZhen 注入后，纯阵法局会报出其依托的
 * 器物层与制度型（否则旧文案「文明不落在器物层」与阵法映射自相矛盾）。
 * 注入是可选的，不传时四类判定与旧行为完全一致（守卫⑥零回归）。
 * ⚠️ 制度时差（institutionAlignment / institutionNote 等）是与器物
 * alignment 正交的第二条解读轴，同样只在注入 resolveZhen 后才有值；
 * 两组分类互不覆盖，守卫⑪钉死 39 局两条轴都零遗漏。
 * ⚠️ 只作解读，不改写 sc，也不改变任何战力、胜负或位阶。
 */
export function civilizationOfScenario(sc, resolve, options = {}) {
  const { sourceIds = [], resolveZhen } = options
  const ids = [...new Set([...(sc?.a?.treasures || []), ...(sc?.b?.treasures || [])])]
  const items = (typeof resolve === 'function' ? ids.map(resolve) : []).filter(Boolean)
  const profile = civilizationProfile(items)
  const stage = civilizationStage(sc?.event?.era)
  const activeLayers = stage?.layers || []
  const active = new Set(activeLayers)
  const src = new Set(sourceIds)
  const driftItems = items.filter((tr) => !active.has(civilizationOf(tr)))
  const alienItems = driftItems.filter((tr) => !src.has(tr.id))
  const sourceHits = items.filter((tr) => src.has(tr.id)).length
  const sourceDrift = driftItems.length - alienItems.length
  const driftLayers = [...new Set(driftItems.map(civilizationOf))]
  const zhenPaths = [...(sc?.a?.zhens || []), ...(sc?.b?.zhens || [])]
  const formations = zhenPaths.length
  const zhenCivs = typeof resolveZhen === 'function'
    ? zhenPaths.map(resolveZhen).filter(Boolean).map(civilizationOfFormation).filter(Boolean)
    : []
  const formationLayers = [...new Set(zhenCivs.map((z) => z.layer))].sort(
    (a, b) => civilizationTier(a).order - civilizationTier(b).order,
  )
  const formationInstitutions = [...new Set(zhenCivs.map((z) => z.institution))]
  let alignment = 'aligned'
  if (!items.length && formations) alignment = 'formation'
  else if (alienItems.length) alignment = 'legacy'
  else if (sourceDrift) alignment = 'source'
  const drift = CIVILIZATION_DRIFT[alignment]
  const layerNames = (keys) => keys.map((k) => civilizationTier(k)?.name).filter(Boolean)
  const formationNote = formationLayers.length
    ? `${formations} 座阵法成局、未压器物，文明落在「${layerNames(formationLayers).join(' / ')}」· ${formationInstitutions.map((k) => CIVILIZATION_FORMATION_INSTITUTIONS[k].name).join(' / ')}`
    : `${formations} 座阵法成局、未压器物，文明维度落在阵法所依托的器物层与制度型上`
  // 制度时差：与器物 alignment 正交的第二条解读轴，39 局全部有阵法，
  // 此前只有唯一一局纯阵法局的 note 提到制度；现逐局给出可读画像。
  const institutionCounts = Object.fromEntries(
    Object.keys(CIVILIZATION_FORMATION_INSTITUTIONS).map((k) => [k, 0]),
  )
  for (const z of zhenCivs) institutionCounts[z.institution] += 1
  const institutionNames = formationInstitutions.map(
    (k) => CIVILIZATION_FORMATION_INSTITUTIONS[k].name,
  )
  const institutionEras = [...new Set(formationInstitutions.map(
    (k) => CIVILIZATION_FORMATION_INSTITUTIONS[k].era,
  ))]
  const institutionAlignment = civilizationInstitutionAlignment(sc?.event?.era, formationInstitutions)
  const inst = CIVILIZATION_INSTITUTION_DRIFT[institutionAlignment]
  const institutionNote = !zhenCivs.length
    ? '未注入阵法解析，制度维度不展开'
    : `${formations} 座阵法 · ${institutionNames.join(' / ')}（${institutionEras.map((k) => civilizationStage(k)?.name || k).join(' / ')}）· ${inst?.label || '未分类'}`
  const note = alignment === 'aligned'
    ? `本期活跃层内成局：${layerNames(profile.layers).join(' / ') || '无器物'}`
    : alignment === 'source'
      ? `含 ${sourceHits} 件开天一源分体（${sourceDrift} 件越本期层），源宝跨纪流传不算时差`
      : alignment === 'legacy'
        ? `动用 ${alienItems.length} 件跨期器物：${layerNames(driftLayers).join(' / ')} 不在本期活跃层内`
        : formationNote
  return {
    era: sc?.event?.era || '', stageName: stage?.name || '',
    profile, activeLayers, driftLayers, sourceHits, sourceDrift, alienCount: alienItems.length, formations,
    formationLayers, formationInstitutions, formationCivs: zhenCivs.length,
    alignment, label: drift.label, icon: drift.icon, accent: drift.accent,
    hint: drift.hint, note,
    institutionAlignment, institutionLabel: inst?.label || '', institutionIcon: inst?.icon || '',
    institutionAccent: inst?.accent || '', institutionHint: inst?.hint || '',
    institutionNames, institutionEras, institutionCounts, institutionNote,
  }
}

/**
 * 一条层间演化关系的「体系实证」（纯派生、只读入参）。
 * 关系边此前只是文案，守卫只查端点合法；本函数从四类真实数据取实证，让
 * 每条边都能回答「凭什么说这两层之间有这条演化」：
 *   sets      合成契的成员器物层同时命中两端（返本 / 散化的直接实证）
 *   scenarios 洪荒事件的实际阵容层同时命中两端（跨层成局的实证）
 *   coActive  某段文明阶段的活跃层同时含两端（同纪共现的演化实证）
 *   origin    目标器物层发生纪元的活跃层含来源层（文明发生学实证）
 * ⚠️ 只作解读，不改写 rel / sets / scenarios，也不改变任何战力与胜负。
 * sets / scenarios / resolve 一律由调用方注入，不反向 import 消费方模块。
 */
export function civilizationRelationEvidence(rel, { sets = [], scenarios = [], resolve } = {}) {
  const from = rel?.from || ''
  const to = rel?.to || ''
  const resolveItems = typeof resolve === 'function' ? resolve : () => null
  const setHits = sets.filter((s) => {
    const layers = civilizationOfSet(s, resolveItems).layers
    return layers.includes(from) && layers.includes(to)
  })
  const scenarioHits = scenarios.filter((sc) => {
    const ids = [...new Set([...(sc?.a?.treasures || []), ...(sc?.b?.treasures || [])])]
    const layers = civilizationProfile(ids.map(resolveItems).filter(Boolean)).layers
    return layers.includes(from) && layers.includes(to)
  })
  const coActive = CIVILIZATION_STAGES.filter(
    (s) => s.layers.includes(from) && s.layers.includes(to),
  ).map((s) => s.key)
  const originStage = civilizationStage(civilizationTier(to)?.originEra)
  const origin = originStage && originStage.layers.includes(from) && originStage.layers.includes(to)
    ? [originStage.key]
    : []
  const counts = {
    sets: setHits.length, scenarios: scenarioHits.length,
    coActive: coActive.length, origin: origin.length,
  }
  return {
    key: rel?.key || '', kind: rel?.kind || '', from, to,
    sets: setHits.map((s) => s.id), setPowers: setHits.map((s) => s.power),
    scenarios: scenarioHits.map((sc) => sc.id), coActive, origin,
    counts,
    total: Object.values(counts).reduce((a, b) => a + b, 0),
    types: Object.values(counts).filter(Boolean).length,
    note: `契 ${counts.sets} 式 · 事件阵容 ${counts.scenarios} 局 · 同纪共现 ${counts.coActive} 段 · 发生学 ${counts.origin} 段`,
  }
}

/** 全部关系边的实证汇总（页面与守卫共用，避免各处再算一次）。 */
export function civilizationRelationCoverage({ sets = [], scenarios = [], resolve } = {}) {
  const edges = CIVILIZATION_RELATIONS.map(
    (r) => civilizationRelationEvidence(r, { sets, scenarios, resolve }),
  )
  const byKind = Object.fromEntries(Object.keys(CIVILIZATION_RELATION_KINDS).map((k) => [k, 0]))
  for (const e of edges) if (byKind[e.kind] !== undefined) byKind[e.kind] += 1
  return {
    edges, byKind,
    totalEdges: edges.length,
    evidencedEdges: edges.filter((e) => e.total > 0).length,
    emptyEdges: edges.filter((e) => e.total === 0).map((e) => e.key),
    totalEvidence: edges.reduce((n, e) => n + e.total, 0),
  }
}

/**
 * 全体系文明覆盖统计：素材逐层件数、契逐层命中数（器物口径 + 器物∪阵法
 * 承载口径）、事件器物时差与制度时差两组四分类计数、24 座阵法的制度三型
 * / 阶段 / 器物层分布，以及关系边实证汇总。
 * 页面文明面板与守卫共用，避免各处再算一次。
 * resolve / resolveZhen / sourceIds 一律注入；resolveZhen 不注入时制度统计
 * 为空而器物统计不变，旧的调用方零回归。
 */
export function civilizationCoverage({
  treasures = [], sets = [], scenarios = [], formations = [], resolve, resolveZhen, sourceIds = [],
} = {}) {
  const zeroByLayer = () => Object.fromEntries(CIVILIZATION_TIERS.map((c) => [c.key, 0]))
  const byLayer = zeroByLayer()
  for (const tr of treasures) {
    const k = civilizationOf(tr)
    if (k) byLayer[k] += 1
  }
  // setByLayer 保留「只看成员素材」的旧口径；setByCarrierLayer 是契谱筛选
  // 的新口径（并上阵法依托层）。两者并存便于守卫钉死单调不减，旧调用零回归。
  const setByLayer = zeroByLayer()
  const setByCarrierLayer = zeroByLayer()
  let setWithFormations = 0
  for (const s of sets) {
    const cs = civilizationOfSet(s, resolve, { resolveZhen })
    for (const k of cs.layers) setByLayer[k] += 1
    for (const k of cs.carrierLayers) setByCarrierLayer[k] += 1
    if (cs.formationTotal) setWithFormations += 1
  }
  // 器物时差四分类照旧用未注入阵法解析的调用（守卫⑩已证注入不改判定）；
  // 制度时差另起一条轴，仅在 resolveZhen 注入时统计，不伪造归属。
  const drifts = Object.fromEntries(Object.keys(CIVILIZATION_DRIFT).map((k) => [k, 0]))
  const institutionDrifts = Object.fromEntries(
    Object.keys(CIVILIZATION_INSTITUTION_DRIFT).map((k) => [k, 0]),
  )
  const scenarioInstitutions = Object.fromEntries(
    Object.keys(CIVILIZATION_FORMATION_INSTITUTIONS).map((k) => [k, 0]),
  )
  let scenarioFormationTotal = 0
  let scenarioInstitutionResolved = 0
  for (const sc of scenarios) {
    drifts[civilizationOfScenario(sc, resolve, { sourceIds }).alignment] += 1
    const x = civilizationOfScenario(sc, resolve, { sourceIds, resolveZhen })
    if (x.institutionAlignment) {
      institutionDrifts[x.institutionAlignment] += 1
      scenarioInstitutionResolved += 1
    }
    scenarioFormationTotal += x.formations
    for (const [k, n] of Object.entries(x.institutionCounts)) scenarioInstitutions[k] += n
  }
  const formationByInstitution = Object.fromEntries(
    Object.keys(CIVILIZATION_FORMATION_INSTITUTIONS).map((k) => [k, 0]),
  )
  const formationByEra = Object.fromEntries(CIVILIZATION_STAGES.map((s) => [s.key, 0]))
  const formationByLayer = zeroByLayer()
  const formationUnmapped = []
  const formationInconsistent = []
  for (const z of formations) {
    const civ = civilizationOfFormation(z)
    if (!civ) { formationUnmapped.push(z?.to || ''); continue }
    formationByInstitution[civ.institution] += 1
    formationByEra[civ.era] += 1
    formationByLayer[civ.layer] += 1
    if (!civ.selfConsistent) formationInconsistent.push(civ.key)
  }
  return {
    treasureTotal: treasures.length, byLayer,
    uncoveredLayers: CIVILIZATION_TIERS.filter((c) => !byLayer[c.key]).map((c) => c.key),
    setTotal: sets.length, setByLayer, setByCarrierLayer, setWithFormations,
    scenarioTotal: scenarios.length, drifts, institutionDrifts, scenarioInstitutions,
    scenarioFormationTotal, scenarioInstitutionResolved,
    formationTotal: formations.length, formationByInstitution, formationByEra, formationByLayer,
    formationUnmapped, formationInconsistent,
    relations: civilizationRelationCoverage({ sets, scenarios, resolve }),
  }
}
