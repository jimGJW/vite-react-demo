/**
 * 遮天·完美三部曲 · 器物库（唯一真源）
 * ===============================================================
 * 30 件器物按六层文明排列（与 CIVILIZATION_LAYERS 同序），**不收人物**
 * （人物在 eras.js 的 TRILOGY_FIGURES，天地格局在 WORLD_REALMS）。
 * 库内顺序即文明位阶；同层按 power 降序。power 是「器物量级」推演值，
 * 上界取所属层的 ceiling，层与层之间不交叠——与洪荒「理论极限 + 档内差异」
 * 同一套口径，但数值全部按三部曲器物重定。
 *
 * 字段约束（由 tests/unit/trilogy.test.mjs 钉死）：
 *   id 唯一且 ^[a-z0-9-]+$；layer / grade 必须是 civilization.js 与 power.js
 *   已定义的 key；grade 对应境界档的 ceiling 恰等于该层 ceiling；
 *   originEra 必在 activeEras 内，activeEras 按纪元 order 升序且无重复；
 *   book / figure / material / literature / desc 齐备；
 *   heritage:true 标记「前史源器」，SOURCE_ARTIFACT_IDS 由该字段派生。
 *
 * ⚠️ activeEras 是「器物活跃纪元」的唯一真源，事件时差全靠它判定；
 *    它和层 activeStages 是两张不同粒度的表（纪元级 / 阶段级），
 *    由守卫分别校验，不互相代替。
 *
 * 依赖方向：power.js / eras.js（纪元顺序）→ artifacts.js。本文件**不 import**
 *   civilization.js，层与档的合法性交给守卫交叉校验，避免真源互相倒挂。
 */

import { TRILOGY_ERAS } from './eras.js'

/**
 * 仙道之世以后的 8 段纪元（仙珍层通用活跃表），由纪元真源的 stage 派生，
 * 不再手写 8 个 key；原道之世两段（原初 / 帝落）尚不出仙金材料。
 * 世界石是复苏时代才现世的例外，单独声明活跃纪元。
 */
export const LATE_ERAS = Object.freeze(
  TRILOGY_ERAS.filter((e) => e.stage !== 'yuandao').map((e) => e.key),
)

export const ARTIFACT_LIST = Object.freeze([
  /* ---------- 一 · 路尽遗器（1000–1288） ---------- */
  {
    id: 'sanshi-tongguan', name: '三世铜棺', layer: 'lujin', grade: 'jidao', power: 1288, heritage: true,
    originEra: 'yuanchu', activeEras: ['yuanchu', 'jueling', 'gaoyuan'], book: 'shengxu',
    figure: 'tongguan-zhuzhu', material: '铜棺之主自凿之棺',
    literature: '《圣墟》三层铜棺分过去、现在、未来，葬于高原。',
    desc: '一切前史的起点：内藏石罐与骨灰，高原塌陷后牵出诡异一族，直到终局才被了结。',
  },
  {
    id: 'shiguan', name: '石罐', layer: 'lujin', grade: 'jidao', power: 1188, heritage: true,
    originEra: 'yuanchu', activeEras: ['yuanchu', 'jueling', 'gaoyuan'], book: 'shengxu',
    figure: 'tongguan-zhuzhu', material: '铜棺之主自凿石质',
    literature: '《圣墟》石罐盛骨灰，置于第三口小棺之内。',
    desc: '骨灰所寄，高原十强者沾之而蜕变；源器中的源器，跨纪沿用一律记作前史遗泽。',
  },
  {
    id: 'huafen-zuzhong', name: '花粉路祖种', layer: 'lujin', grade: 'jidao', power: 1088, heritage: true,
    originEra: 'yuanchu', activeEras: ['yuanchu', 'jueling', 'gaoyuan'], book: 'shengxu',
    figure: 'huafen-nvdi', material: '上苍祖种',
    literature: '《圣墟》花粉女帝得祖种证至祭道，楚风承花粉路。',
    desc: '贯穿前史与终局的进化之根；前史女帝殒身后，祖种在绝灵时代重新发芽。',
  },

  /* ---------- 二 · 仙帝器（778–999） ---------- */
  {
    id: 'daluoluo-jiantai', name: '大罗剑胎', layer: 'xiandiqi', grade: 'xiandi', power: 999, heritage: true,
    originEra: 'diluo', activeEras: ['diluo', 'luangu', 'gaoyuan'], book: 'perfect',
    figure: 'shihai-xiandi', material: '仙帝亲手所炼剑胎',
    literature: '《完美世界》尸骸仙帝炼大罗剑胎；后世石昊界海所得。',
    desc: '首位仙帝的手笔，历帝落、乱古、圣墟三度易主，是跨书流传最久的仙帝器。',
  },
  {
    id: 'gugu', name: '骨冠（起源古器）', layer: 'xiandiqi', grade: 'xiandi', power: 920, heritage: true,
    originEra: 'diluo', activeEras: ['diluo', 'xiangu'], book: 'perfect',
    figure: '', material: '准仙帝骨冠',
    literature: '《完美世界》起源古器之一，与白骨杖同用以造异域、葬域。',
    desc: '准仙帝倾力所炼，位在仙王器之上；其作用不是攻伐，而是改写诸天格局。',
  },
  {
    id: 'baiguzhang', name: '白骨杖（起源古器）', layer: 'xiandiqi', grade: 'xiandi', power: 900, heritage: true,
    originEra: 'diluo', activeEras: ['diluo', 'xiangu'], book: 'perfect',
    figure: '', material: '准仙帝骨杖',
    literature: '《完美世界》起源古器之二，与骨冠成双。',
    desc: '仙古大战中异域一方的倚仗；高层器物降格入世，正是「散化」关系的实证。',
  },

  /* ---------- 三 · 仙王 · 准帝器（400–777） ---------- */
  {
    id: 'xiaota', name: '小塔', layer: 'xianwangqi', grade: 'zhunxiandi', power: 777, heritage: true,
    originEra: 'xiangu', activeEras: ['xiangu', 'luangu'], book: 'perfect',
    figure: 'shihao', material: '仙古残塔',
    literature: '《完美世界》小塔历多主，随石昊入界海；《圣墟》前史遗器重现。',
    desc: '仙帝器崩解后降格的典型，一件器物串起仙古、乱古与绝灵三段。',
  },
  {
    id: 'shijieshu-youmiao', name: '世界树幼苗', layer: 'xianwangqi', grade: 'zhunxiandi', power: 720,
    originEra: 'xiangu', activeEras: ['xiangu', 'luangu'], book: 'perfect',
    figure: 'shiguanwang', material: '仙古世界树之苗',
    literature: '《完美世界》十冠王执世界树幼苗。',
    desc: '地脉级仙珍长成的王器，解释「仙珍 → 王器」为何是返本而非越级。',
  },
  {
    id: 'xiangu-zutan', name: '仙古祖坛', layer: 'xianwangqi', grade: 'zhunxiandi', power: 680, heritage: true,
    originEra: 'xiangu', activeEras: ['xiangu', 'luangu'], book: 'perfect',
    figure: '', material: '仙古祭坛与符文',
    literature: '《完美世界》仙古祖坛、仙古法与符文传承。',
    desc: '仙古大战后仅存遗泽，后世符文与炼器之法的源头。',
  },
  {
    id: 'wanwutu', name: '万物土', layer: 'xianwangqi', grade: 'zhunxiandi', power: 640,
    originEra: 'xiangu', activeEras: ['xiangu', 'luangu'], book: 'perfect',
    figure: '', material: '仙古神土',
    literature: '《完美世界》万物土；《遮天》后世仙土传说。',
    desc: '可载万物生长的王器级神土，跨到荒古仍被大帝寻访。',
  },

  /* ---------- 四 · 仙器 · 仙药（300–399） ---------- */
  {
    id: 'qingtong-xiandian', name: '青铜仙殿', layer: 'xianqi', grade: 'zhenxian', power: 399,
    originEra: 'xiangu', activeEras: ['xiangu', 'luangu'], book: 'perfect',
    figure: '', material: '仙道青铜',
    literature: '《完美世界》青铜仙殿；《遮天》青铜古棺与仙殿传说。',
    desc: '真仙层级的移动仙殿，末法时代以残片形态重现，是仙器跨纪沿用的标本。',
  },
  {
    id: 'chengxian-ding', name: '成仙鼎（绿铜鼎）', layer: 'xianqi', grade: 'zhenxian', power: 380, heritage: true,
    originEra: 'xiangu', activeEras: ['xiangu', 'shenhua', 'houhuanggu'], book: 'zhetian',
    figure: 'dizun', material: '仙绿铜',
    literature: '《遮天》帝尊成仙鼎、绿铜鼎碎片；《完美世界》仙古遗器。',
    desc: '仙器被帝尊当作举教飞仙之基，破碎后散入后世；三部曲里跨纪最频繁的一件仙器。',
  },
  {
    id: 'jiuzhuan-xiandan', name: '九转仙丹', layer: 'xianqi', grade: 'zhenxian', power: 350,
    originEra: 'shenhua', activeEras: ['shenhua', 'huanggu'], book: 'zhetian',
    figure: '', material: '仙药九转',
    literature: '《遮天》九转仙丹、成仙路。',
    desc: '人道大帝以仙药逆天续命的凭据，也是禁区至尊自斩待仙域之因。',
  },
  {
    id: 'changsheng-yao', name: '长生药 · 不死药', layer: 'xianqi', grade: 'zhenxian', power: 330,
    originEra: 'xiangu', activeEras: ['xiangu', 'taigu', 'huanggu', 'houhuanggu'], book: 'zhetian',
    figure: '', material: '不死药根',
    literature: '《遮天》不死药、神药；《圣墟》复苏时代的异人灵根。',
    desc: '从仙古到末法一直未绝的生机，是「天地在衰、生之力不衰」的物证；复苏时代另有异人灵根接续，非同一器物。',
  },

  /* ---------- 五 · 帝兵 · 皇兵（159–299） ---------- */
  {
    id: 'tuntian-moguan', name: '吞天魔罐', layer: 'dibing', grade: 'dadi', power: 299,
    originEra: 'huanggu', activeEras: ['huanggu', 'houhuanggu'], book: 'zhetian',
    figure: 'henren-dadi', material: '仙金与狠人帝身',
    literature: '《遮天》狠人大帝吞天魔罐。',
    desc: '人道绝巅的最强帝兵之一，以吞天之能补大帝寿元之限。',
  },
  {
    id: 'wushi-zhong', name: '无始钟', layer: 'dibing', grade: 'dadi', power: 288,
    originEra: 'huanggu', activeEras: ['huanggu', 'houhuanggu'], book: 'zhetian',
    figure: 'wushi-dadi', material: '仙泪绿金等仙金',
    literature: '《遮天》无始钟、无始大帝；与仙古无终之钟遥相牵连。',
    desc: '一钟镇仙路，后世在高原终局仍与天帝鼎同现。',
  },
  {
    id: 'tiandi-ding', name: '天帝鼎', layer: 'dibing', grade: 'dadi', power: 278,
    originEra: 'houhuanggu', activeEras: ['houhuanggu'], book: 'zhetian',
    figure: 'yefan', material: '万物母气 + 多种仙金',
    literature: '《遮天》叶凡以万物母气铸天帝鼎。',
    desc: '仙珍返本为帝兵的标准样本：材料层一路重铸到人道极巅，末法时代铸成。',
  },
  {
    id: 'busi-tiandao', name: '不死天刀', layer: 'dibing', grade: 'dadi', power: 268,
    originEra: 'taigu', activeEras: ['taigu'], book: 'zhetian',
    figure: 'busi-tianhuang', material: '仙域残金',
    literature: '《遮天》不死天皇、不死天刀。',
    desc: '皇兵范式之始，太古古皇称尊的器物化标志。',
  },
  {
    id: 'taihuang-jian', name: '太皇剑', layer: 'dibing', grade: 'dadi', power: 258,
    originEra: 'taigu', activeEras: ['taigu'], book: 'zhetian',
    figure: '', material: '古皇仙金',
    literature: '《遮天》太古皇兵、太皇剑。',
    desc: '古皇并起时代的代表性皇兵，后随太古落幕而沉寂。',
  },
  {
    id: 'xukong-jing', name: '虚空镜', layer: 'dibing', grade: 'dadi', power: 248,
    originEra: 'huanggu', activeEras: ['huanggu'], book: 'zhetian',
    figure: 'xukong-dadi', material: '虚空仙金',
    literature: '《遮天》虚空大帝、虚空镜、黑暗动乱。',
    desc: '九大圣体与虚空大帝接力护世的见证，多次在动乱中镇世。',
  },
  {
    id: 'hengyu-lu', name: '恒宇炉', layer: 'dibing', grade: 'dadi', power: 238,
    originEra: 'taigu', activeEras: ['taigu'], book: 'zhetian',
    figure: '', material: '太古神炉',
    literature: '《遮天》太阴太阳圣皇、恒宇炉系帝兵传说。',
    desc: '人族早期极道帝兵，与太阴太阳护世一线相承。',
  },
  {
    id: 'qingdi-bing', name: '青帝兵', layer: 'dibing', grade: 'dadi', power: 228,
    originEra: 'huanggu', activeEras: ['huanggu', 'houhuanggu'], book: 'zhetian',
    figure: 'qingdi', material: '混沌青莲一脉',
    literature: '《遮天》青帝、万古青天一株莲。',
    desc: '荒古之后唯一证道者所留，帝兵经红尘仙温养可晋仙器之例。',
  },

  /* ---------- 六 · 圣兵 · 仙珍（100–158） ---------- */
  {
    id: 'longwen-heijin', name: '龙纹黑金', layer: 'xianzhen', grade: 'shengzhe', power: 158,
    originEra: 'xiangu', activeEras: LATE_ERAS, book: 'zhetian',
    figure: 'yefan', material: '仙金', literature: '《遮天》仙金谱、龙纹黑金。',
    desc: '最常入帝兵的仙金之一，叶凡与狠人两代皆取其材。',
  },
  {
    id: 'xianlei-lvjin', name: '仙泪绿金', layer: 'xianzhen', grade: 'shengzhe', power: 150,
    originEra: 'xiangu', activeEras: LATE_ERAS, book: 'zhetian',
    figure: 'wushi-dadi', material: '仙金', literature: '《遮天》仙泪绿金、无始钟。',
    desc: '无始一脉的铸兵之基，也是仙器绿铜鼎的近亲材料。',
  },
  {
    id: 'huangxue-chijin', name: '凰血赤金', layer: 'xianzhen', grade: 'shengzhe', power: 142,
    originEra: 'xiangu', activeEras: LATE_ERAS, book: 'zhetian',
    figure: '', material: '仙金', literature: '《遮天》凰血赤金、不死天刀传说。',
    desc: '太古皇兵常用仙金，火性最烈。',
  },
  {
    id: 'daojie-huangjin', name: '道劫黄金', layer: 'xianzhen', grade: 'shengzhe', power: 134,
    originEra: 'xiangu', activeEras: LATE_ERAS, book: 'zhetian',
    figure: '', material: '仙金', literature: '《遮天》道劫黄金。',
    desc: '渡劫之器常用，九大圣体时代多以此补器。',
  },
  {
    id: 'shenhen-zijin', name: '神痕紫金', layer: 'xianzhen', grade: 'shengzhe', power: 126,
    originEra: 'xiangu', activeEras: LATE_ERAS, book: 'zhetian',
    figure: '', material: '仙金', literature: '《遮天》神痕紫金、帝尊成仙鼎。',
    desc: '神话时代举教飞仙所聚之材，天庭崩后散落诸圣。',
  },
  {
    id: 'yongheng-lanjin', name: '永恒蓝金', layer: 'xianzhen', grade: 'shengzhe', power: 118,
    originEra: 'xiangu', activeEras: LATE_ERAS, book: 'zhetian',
    figure: '', material: '仙金', literature: '《遮天》永恒蓝金；《圣墟》阳间神材。',
    desc: '跨到复苏时代仍在流通的仙金，证明材料层不随纪元更替而断。',
  },
  {
    id: 'wanwu-muqi', name: '万物母气', layer: 'xianzhen', grade: 'shengzhe', power: 110,
    originEra: 'xiangu', activeEras: LATE_ERAS, book: 'zhetian',
    figure: 'yefan', material: '本源母气', literature: '《遮天》万物母气、天帝鼎；《完美世界》石昊根基。',
    desc: '从乱古到末法反复入器，天帝鼎之基，仙珍返本关系的主要实证。',
  },
  {
    id: 'shijie-shi', name: '世界石', layer: 'xianzhen', grade: 'shengzhe', power: 102,
    originEra: 'jueling', activeEras: ['jueling', 'gaoyuan'], book: 'shengxu',
    figure: 'chufeng', material: '界石', literature: '《圣墟》世界石、小阴间与阳间通路。',
    desc: '复苏时代才现世的界石，是跨界场域的凭据；材料层一直服役到路尽之世。',
  },
])

/** id → 器物（页面与守卫注入 civilizationOfEvent / relationEvidence 用）。 */
export const artifactById = (id) => ARTIFACT_LIST.find((a) => a.id === id)

/** 按文明层分组（页面只引用，不另写一份分组表）。 */
export const artifactsByLayer = (layer) => ARTIFACT_LIST.filter((a) => a.layer === layer)

/**
 * 前史源器白名单：由器物自身的 heritage 标记派生，禁止另写一份 id 表。
 * 调用方注入 civilizationOfEvent / civilizationCoverage 的 sourceIds 即本表。
 */
export const SOURCE_ARTIFACT_IDS = Object.freeze(
  ARTIFACT_LIST.filter((a) => a.heritage).map((a) => a.id),
)
