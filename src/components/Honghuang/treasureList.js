/* =====================================================================
   洪荒法宝 / 灵根清单（洪荒战场 · 压阵真源）
   ---------------------------------------------------------------------
   可作为「压阵」之物，按属性增益阵法六维、提升加权威能；若法宝与本阵
   「共鸣」（resonance 含该阵路由），增益翻倍并额外加威能。

   分级（回应「标注先天至宝 / 极品 / 上品 / 中品 / 下品先天灵宝」）：
   - 混沌至宝  ：造化玉碟 / 混沌珠 / 混沌青莲（开天前之物）
   - 先天至宝  ：混沌钟 / 太极图 / 盘古幡（开天三宝，洪荒流三大至宝）＋
                  弑神枪（魔道至宝，品第有争议，此从至宝一说）
   - 后天功德至宝：天地玄黄玲珑宝塔 / 功德量天尺（**开天后**玄黄功德凝成，
                  非开天前混沌之物；守御镇世第一，攻伐不显，故列先天至宝之下。见 GONGDE_IDS）＋ 轩辕剑 / 九州鼎（人族圣器，
                  黄帝采铜铸剑、大禹铸鼎镇九州，皆**后天人族功德**所凝、不入先天；
                  守御镇运，列后天功德至宝一档）—— 按 11/07 新标尺，玄黄塔（战 299）
                  与量天尺（战 245）同极品灵宝量级带，轩辕剑（战 130）/ 九州鼎（战 158）
                  仅≈上品灵宝；文明层级仍位在开天三宝之下（真源见 civilization.js）
   - 极品先天灵宝：诛仙四剑 / 山河社稷图 / 都天神煞旗 / 五行旗 /
                  乾坤鼎 / 造化青莲 / 定海神珠 /
                  河图洛书 / 灭世大磨 / 诛仙阵图 / 六魂幡 / 三品莲台 /
                  七宝妙树 / 封神榜 / 天地人三书（地书 / 幽冥宝书）等
                  —— 先天五行珠（五行灵珠）已拆为金木水火土五颗（单珠上品、五气朝元重凝为极品），见下方补遗
   - 中品先天灵宝：招妖幡（其要在号令，非攻伐，绝非至宝）等
   - 上品先天灵宝：先天五行灵珠（金木水火土五颗）/ 紫金铃 / 紫金红葫芦 / 羊脂玉净瓶
   - 中品先天灵宝：太乙拂尘 / 青萍剑 / 三宝玉如意（三清证道三宝，造化青莲一分为三）
                  / 阴阳二气瓶 / 打神鞭 / 五火七禽扇
   - 下品先天灵宝：捆仙绳 / 紫绶仙衣 / 玉清神雷符 / 太清符
   - 后天灵宝（圣人 / 大能后天炼制，非开天所生，亦非鸿钧紫霄宫分宝崖所颁；葫芦藤所结之
     紫金红葫芦 / 羊脂玉净瓶及紫金铃等，为灵根自然所化或分宝崖所颁，仍归先天）。内分三档、
     按 per-grade 对标同档先天 ×80%（严格低于同档先天下限、不再全局垫底，类目仍排在灵宝之末）：
       · 上品后天灵宝（极限 125）：斩仙飞刀 / 先天芭蕉扇 / 番天印 / 金刚琢 / 混元金斗 / 金蛟剪
       · 中品后天灵宝（极限 78）：九龙神火罩 / 三尖两刃刀 / 落宝金钱 / 紫电锤 / 阴阳镜 / 乾坤圈·混天绫
       · 下品后天灵宝（极限 35）：九齿钉耙 / 降妖宝杖
   - 先天灵根  ：葫芦藤 / 人参果 / 蟠桃 / 苦竹 / 建木 / 扶桑 / 悟道茶 等；
                  黄中李独列「极品灵根」，战力高于一切先天灵根（ROOT_GRADE_BAND）

   素材库只收「法宝 · 灵根 · 洞天」三类压阵之物，不设人物 / 神兽类目。

   诚实分层（与 zhenList 同规）：
   - 古籍可核：四象 / 太极 / 五行见《礼记》《淮南子》
     《山海经》《尚书·洪范》《周易》《封神演义》等
   - 小说演绎：混沌钟 / 太极图 / 盘古幡 / 诛仙 / 都天旗 / 玄黄塔 / 定海珠 /
     葫芦藤及「共鸣·翻倍」增益，皆为洪荒流 / 封神流设定，已明确标注
   - 压阵增益为**推演设定**，用于趣味模拟，不宣称某宝真实强于某阵

   说明：部分灵宝本身可演为「大阵」（formsArray 标注），如三十六 / 二十四颗
   定海神珠结定海大阵、先天葫芦藤化七葫大阵、先天芭蕉扇起风罡大阵——故其
   对相应水 / 木 / 风属性阵法有更广适配；即便与某阵不属同本源，在体系相合
   时仍可得微弱呼应、增加战力（见 treasureFit）。

   开天一源（回应「盘古开天诸灵宝碎裂后化生无数灵宝」）：洪荒流以开天为万宝
   之源——盘古斧一气分三成混沌钟 / 太极图 / 盘古幡；混沌青莲解体，花化造化 /
   功德 / 业火 / 灭世四座十二品莲台，叶化五方旗，茎（花径）化弑神枪，莲子与
   根须化先天葫芦藤 / 建木 / 扶桑 / 悟道茶 / 黄中李 / 蟠桃 / 苦竹 / 人参果等
   灵根；其中造化青莲又再一分为三，为三清证道之宝（太乙拂尘 / 三宝玉如意 /
   青萍剑）。诸宝开天后分属玄门 / 佛门 / 魔道 / 妖族 / 巫族，后天阵营虽成死敌，
   本源之气仍出一源——故「开天一源」成员之间不判阵营互斥（见 REUNION_SYSTEMS
   的 kaitian-source 体系），而非体系成员（金乌 / 罗睺 / 冥河 / 封神诸宝）照常判。

   同源归元（与盘古斧同理）：五方旗拆为五面独立分旗，五旗齐聚由「五方归位」
   合成契重聚；四莲齐聚只算「花归位」，须再聚五方旗（叶）方成混沌青莲，若
   混沌青莲本源道标同在则成完全体；造化玉碟 / 混沌珠 / 混沌青莲三大混沌至宝
   本出混沌一源；三仙岛、三清宫亦各有同源之契——归元时本出一源，不作互斥。

   海外仙岛 / 洞天祖庭（cat: '仙岛'）：洞天非法器，另立「先天洞天 / 洪荒祖庭」
   品目，以地脉气运镇阵，同样带 faction / element / attrs / resonance；
   战力为推演值，与法宝品第不直接同序（圣人权能、祖庭地脉可高于寻常灵宝）。

   品第校正：河图洛书（妖族阵眼伴生灵宝）→ 极品先天灵宝；招妖幡（《封神》
   女娲号令之幡）→ 中品先天灵宝；灭世大磨 → 极品先天灵宝。三者皆非先天至宝，
   先天至宝仅开天三宝与魔道弑神枪一档，勿以「名头大」误升品第。
   功德校正：量天尺原误列上品先天灵宝，实为「开天后的功德量天尺」——
   盘古开天量定天地高厚、周天度数，受开天功德而圣，与玄黄塔同出玄黄一气，
   升为后天功德至宝（11/07 新标尺理论极限 299，档内按属性定 245）。玄黄塔亦自
   极品先天灵宝正名为功德至宝（理论极限 299、档内居首即 299），其防御冠绝、
   不得与河图洛书一类阵眼辅宝同序。

   全配置检查（90 件）：每件齐备 cat 类别 / grade 品第 / tier 配色 / power 战力 /
   element 五行 / attrs 六维 / resonance 共鸣阵路由 / faction 阵营（早期条目由
   treasureFaction 按 school 回推）/ origin 起源 / literature 文献；可成阵者另有
   formsArray，参与返本归元者由 KAITIAN_SOURCE_IDS / QINGLIAN_SOURCE_IDS 登记。
   MATERIAL_GROUPS 为素材库类目唯一真源，覆盖全部 cat / grade 组合（含仙岛），
   单测 zhen-war.test.mjs 钉住「每件素材必属且只属一个类目」，避免再出现
   「配置在库里、页面却不显示」的漏分组。

   素材库只收「法宝 · 灵根 · 洞天」三类压阵之物，不设人物 / 神兽（先天生灵）类目；
   魔祖罗睺、冥河、女娲等神话人物不入素材库，其名下法宝（弑神枪 / 灭世大磨 /
   诛仙阵图 / 元屠阿鼻 / 十二品莲台系列 / 七宝妙树 / 封神榜 等）仍按阵营收录。
   每件带 faction 阵营（玄门 / 截教 / 佛门 / 妖族 / 巫族 / 魔道 / 天道），
   供 zhenWar-data.js 的「合成契」与「互斥共融」判定。
   注意：盘古斧不入库，只作为「混沌钟＋太极图＋盘古幡＋十二都天大阵」的
   合成产物出现（见 TREASURE_SETS）。
   ===================================================================== */

/**
 * 法宝 / 灵根清单。
 * @type {Array<{
 *   id:string, name:string, cat:'至宝'|'灵宝'|'灵根'|'仙岛',
 *   grade:string, tier:string, symbol:string, accent:string,
 *   desc:string, origin:string, literature:string,
 *   school:string, element:string|null, power:number,
 *   attrs:{atk?:number,def?:number,trap?:number,illusion?:number,speed?:number,momentum?:number},
 *   resonance:string[], formsArray?:string
 * }>}
 */
export const TREASURE_LIST = [
{
    id: 'zaohua',
    name: '造化玉碟',
    cat: '至宝', grade: '混沌至宝', tier: '混沌',
    symbol: '◈', accent: '#7c3aed',
    desc: '孕育于混沌、载大道三千之玉碟，鸿钧得之合道；洪荒流以其为「大道之书」，与混沌珠、混沌青莲并称混沌三宝。',
    origin: '洪荒流小说设定：混沌中有一玉碟，录三千大道，后为鸿钧所得、参悟合道；其「载道」意象源出《周易·系辞》「易与天地准，故能弥纶天地之道」。',
    literature: '载道意象：《周易·系辞上》；造化玉碟：洪荒流小说演绎',
    faction: '天道', school: '道统', element: '土', power: 999,
    attrs: { illusion: 12, def: 10, momentum: 10 },
    resonance: ['/zhen-yiyuan', '/zhen-hunyuanqi', '/zhen-xuanhuang'],
  },
{
    id: 'hundunzhu',
    name: '混沌珠',
    cat: '至宝', grade: '混沌至宝', tier: '混沌',
    symbol: '●', accent: '#4338ca',
    desc: '混沌至宝，内蕴一方混沌世界，可开天辟地、纳须弥于芥子；与造化玉碟、混沌青莲同为开天前之物。',
    origin: '洪荒流小说设定：混沌珠内含一完整世界，为开天前三大混沌至宝之一；「芥子纳须弥」意象出《维摩诘经·不思议品》。',
    literature: '芥子纳须弥：《维摩诘经·不思议品》；混沌珠：洪荒流小说演绎',
    faction: '玄门', school: '道统', element: '水', power: 999,
    attrs: { def: 12, trap: 10, illusion: 8 },
    resonance: ['/zhen-yiyuan', '/zhen-weichen', '/zhen-hunyuanqi'],
  },
{
    id: 'hundunlian',
    name: '混沌青莲',
    cat: '至宝', grade: '混沌至宝', tier: '混沌',
    symbol: '✿', accent: '#0f766e',
    desc: '开天前孕育盘古之混沌灵根，一莲化诸宝：莲台、葫芦藤、弑神枪等皆出其枝叶根茎，为万宝之源。',
    origin: '洪荒流小说设定：混沌青莲生于混沌，盘古孕育其中；开天后青莲解体，化为三大至宝与诸般先天灵宝、灵根。',
    literature: '混沌生万有：《老子》第四十二章「道生一」之演绎；青莲化宝：洪荒流小说演绎',
    faction: '玄门', school: '道统', element: '木', power: 999,
    attrs: { def: 10, illusion: 10, momentum: 8 },
    resonance: ['/zhen-yiyuan', '/zhen-liangyi', '/zhen-hunyuanqi'],
  },
{
    id: 'hundunzhong',
    name: '混沌钟',
    cat: '至宝', grade: '先天至宝', tier: '至宝',
    symbol: '☼', accent: '#f59e0b',
    desc: '混沌先天至宝，东皇太一执掌，与盘古幡、太极图并称三大先天至宝（洪荒流）。镇时空、御万法，攻守兼备。',
    origin: '洪荒流设定：东皇太一以混沌钟镇压妖族天庭，钟声撼动周天。太一即北辰之神（《淮南子·天文训》），妖族天庭托名帝俊、东皇。',
    literature: '太一神名：《淮南子·天文训》；至宝形制：洪荒流小说演绎',
    school: '妖族', element: '金', power: 399,
    attrs: { def: 12, momentum: 10, atk: 4 },
    resonance: ['/zhen-xingdou'],
  },
{
    id: 'shishen',
    name: '弑神枪',
    cat: '至宝', grade: '先天至宝', tier: '至宝',
    symbol: '⤙', accent: '#7f1d1d',
    desc: '魔祖罗睺之杀伐至宝，混沌青莲之「花径」（莲茎）合无量杀戮之气所化，专斩元神、血光冲霄。后天教派上与功德之宝正邪相冲；然本出青莲一源，与四莲（花）、五方旗（叶）、开天三宝同归「开天一源」，归元时不作互斥。品第在洪荒流有争议（或列极品先天灵宝之极），此从「魔道至宝」一说。',
    origin: '洪荒流小说设定：混沌青莲解体，花径（茎）化弑神枪，落罗睺之手；龙汉初劫罗睺以弑神枪、灭世大磨、诛仙阵图抗衡鸿钧等玄门诸圣，最终身陨化魔道。',
    literature: '龙汉初劫 / 魔祖罗睺 / 青莲花径：洪荒流小说演绎（托名《封神》《山海》神系）',
    faction: '魔道', school: '魔道', element: '金', power: 389,
    attrs: { atk: 18, momentum: 8, speed: 6 },
    resonance: ['/zhen-xuehai', '/zhen-zhuxian', '/zhen-shijue'],
  },
{
    id: 'taijitu',
    name: '太极图',
    cat: '至宝', grade: '先天至宝', tier: '至宝',
    symbol: '◐', accent: '#ca8a04',
    desc: '太上老君证道至宝，阴阳轮转、定地水火风、镇压万物于无量。',
    origin: '洪荒流设定：太极图乃道祖分段化胡之物，可定地水火风、演化阴阳。源出《周易》太极阴阳之学。',
    literature: '太极：《周易·系辞上》 · 河图洛书；至宝形制：洪荒流小说演绎',
    school: '道统', element: '土', power: 350,
    attrs: { def: 12, illusion: 8, momentum: 4 },
    resonance: ['/zhen-yiyuan', '/zhen-liangyi', '/zhen-bagua'],
  },
{
    id: 'pangufan',
    name: '盘古幡',
    cat: '至宝', grade: '先天至宝', tier: '至宝',
    symbol: '⚜', accent: '#e11d48',
    desc: '元始天尊先天至宝，撕裂混沌、开辟虚空，攻伐无双、可定地水火风。',
    origin: '洪荒流设定：盘古幡专破混沌、攻伐第一。元始天尊为玉清圣人，源出道教三清信仰。',
    literature: '三清信仰：《云笈七签》；至宝形制：洪荒流小说演绎',
    school: '道统', element: '金', power: 327,
    attrs: { atk: 14, speed: 8, def: 2 },
    resonance: ['/zhen-bagua', '/zhen-jiugong'],
  },
{
    id: 'taixuan',
    name: '天地玄黄玲珑宝塔',
    cat: '至宝', grade: '后天功德至宝', tier: 'gongde',
    symbol: '⌂', accent: '#a16207',
    desc: '开天后天地玄黄之气凝成的后天功德圣器，太上老君护道之宝；玄黄气层层垂落，顶之则万法不侵、诸邪避让，洪荒流推为「防御第一」。《封神演义》老子入诛仙阵即顶现此塔。其受开天功德而圣，为后天功德至宝——位在极品先天灵宝之上、先天至宝之下，弱于开天三宝与三大混沌至宝，亦弱于弑神枪；然主守不主杀，守御冠绝同档，非河图洛书一类阵眼辅宝可比。',
    origin: '洪荒流设定：盘古开天后清玄之气与重黄之精凝结为玄黄气，受开天功德而化塔，与功德量天尺同出一气（开天一源）。源出道教太上老君信仰。',
    literature: '太上老君信仰：《云笈七签》 · 《封神演义》（老子入诛仙阵）；玄黄功德：洪荒流小说演绎',
    faction: '玄门', school: '道统', element: '土', power: 299,
    attrs: { def: 16, trap: 4, momentum: 4 },
    resonance: ['/zhen-yiyuan', '/zhen-liangyi', '/zhen-bagua', '/zhen-zhuxian', '/zhen-xuanhuang'],
  },
{
    id: 'liangtianchi',
    name: '功德量天尺',
    cat: '至宝', grade: '后天功德至宝', tier: 'gongde',
    symbol: '▤', accent: '#0f766e',
    desc: '开天功德之器，非寻常先天灵宝：盘古开天后以此尺量定天地高厚、周天度数、地脉深浅，受开天功德而圣。一尺落下则方圆既定，镇一方空间、破一切挪移遁法；与天地玄黄玲珑宝塔同出玄黄一气，合则「开天定衡量」契。诸说或归太上老君、或归燃灯道人，此从「开天后功德凝成」一说，故不列上品灵宝。',
    origin: '洪荒流设定：盘古开天，天高地厚未有定数，功德量天尺量之而后天地定位，与玄黄塔同受开天功德（开天一源）。「度量天地」意象本于《尚书·尧典》历象授时、《周髀算经》测天之术与《三五历纪》盘古开天。',
    literature: '历象授时：《尚书·尧典》 · 测天：《周髀算经》 · 开天：《三五历纪》；功德量天尺：洪荒流小说演绎',
    faction: '玄门', school: '道统', element: '土', power: 245,
    attrs: { trap: 12, def: 10, illusion: 6, momentum: 6 },
    resonance: ['/zhen-xingdou', '/zhen-jiugong', '/zhen-weichen', '/zhen-xuanhuang'],
  },
{
    id: 'jiuzhouding',
    name: '九州鼎',
    cat: '至宝', grade: '后天功德至宝', tier: 'gongde',
    symbol: '⚱', accent: '#b45309',
    desc: '大禹铸九鼎以镇九州、定社稷，一鼎象一州，鼎成而天下归心；后天人族功德所凝、不入先天，主守御与天命气运。',
    origin: '《左传·宣公三年》「远方图物，贡金九牧，铸鼎象物」；大禹治水受天命、定九州（天命观见《尚书·尧典》《孟子》），人族功德昭著，故九鼎列后天功德至宝（非先天灵宝）。',
    literature: '《左传·宣公三年》 · 《尚书·禹贡》；九州鼎：洪荒流小说演绎',
    faction: '人族', school: '人族', element: '土', power: 158,
    attrs: { def: 13, momentum: 8, trap: 4 },
    resonance: ['/zhen-jiugong', '/zhen-wuxing', '/zhen-yiyuan'],
  },
{
    id: 'xuanyuanjian',
    name: '轩辕剑',
    cat: '至宝', grade: '后天功德至宝', tier: 'gongde',
    symbol: '⚔', accent: '#ca8a04',
    desc: '黄帝采首山铜铸轩辕剑，斩蚩尤、定华夏，剑气凌厉而秉人族正统之威；后天人族功德所凝、不入先天，主杀伐与镇运。',
    origin: '《史记·五帝本纪》载黄帝「与蚩尤战于涿鹿之野」；轩辕剑为后世剑侠所尊之圣剑，剑仙信仰见《云笈七签》。黄帝一统华夏、立人族功德，故轩辕剑列后天功德至宝（非先天灵宝）。',
    literature: '《史记·五帝本纪》 · 剑仙信仰：《云笈七签》；轩辕剑：洪荒流小说演绎',
    faction: '人族', school: '人族', element: '金', power: 130,
    attrs: { atk: 13, momentum: 8, def: 6 },
    resonance: ['/zhen-bagua', '/zhen-liangyi', '/zhen-sancai'],
  },
{
    id: 'zhuxian',
    name: '诛仙四剑',
    cat: '灵宝', grade: '极品先天灵宝', tier: '极品',
    symbol: '✠', accent: '#be123c',
    desc: '通天教主截教至宝（诛仙·戮仙·陷仙·绝仙四剑＋诛仙阵图），非四圣齐临不可破。',
    origin: '《封神演义》第四十七回起大书诛仙阵；洪荒流推为天道第一杀阵。通天教主截教之源出道教。',
    literature: '《封神演义》（诛仙阵）；至宝形制：洪荒流小说演绎',
    school: '道统', element: '金', power: 299,
    attrs: { atk: 12, trap: 10, illusion: 4 },
    resonance: ['/zhen-bagua', '/zhen-liudao'],
    formsArray: '诛仙剑阵（四剑＋阵图，非四圣不可破）',
  },
{
    id: 'dutianqi',
    name: '都天神煞旗',
    cat: '灵宝', grade: '极品先天灵宝', tier: '极品',
    symbol: '⚑', accent: '#dc2626',
    desc: '十二祖巫的本命神旗，聚都天神煞之气，乃十二都天神煞大阵的阵眼信物。',
    origin: '洪荒流小说设定：十二祖巫各掌一旗，十一旗合则都天神煞大阵成形、可凝盘古真身。祖巫名号所本见《山海经》《淮南子·天文训》。',
    literature: '祖巫名号：《山海经》 · 《淮南子·天文训》；大阵形制：洪荒流小说演绎',
    school: '巫族', element: '土', power: 275,
    attrs: { atk: 10, momentum: 8, def: 4 },
    resonance: ['/zhen-dutian'],
  },
{
    id: 'qiankun',
    name: '乾坤鼎',
    cat: '灵宝', grade: '极品先天灵宝', tier: '极品',
    symbol: '⚱', accent: '#7c3aed',
    desc: '太上老君炼器炼丹之鼎，鼎中演乾坤、可炼后天返先天。',
    origin: '洪荒流设定：乾坤鼎为炼器总纲，与道祖一脉。源出道教丹鼎信仰。',
    literature: '丹鼎信仰：《云笈七签》；鼎制：洪荒流小说演绎',
    school: '道统', element: '土', power: 272,
    attrs: { def: 8, illusion: 6, momentum: 6 },
    resonance: ['/zhen-yiyuan', '/zhen-liangyi'],
  },
{
    id: 'qinglian',
    name: '十二品造化青莲',
    cat: '灵宝', grade: '极品先天灵宝', tier: '极品',
    symbol: '❀', accent: '#0d9488',
    desc: '混沌青莲四花之一，十二品莲台镇压气运、防御无双。洪荒流又以造化青莲再一分为三，化三清证道之宝（太乙拂尘 / 三宝玉如意 / 青萍剑）；三宝齐聚可重凝此莲。',
    origin: '洪荒流设定：混沌青莲生于开天之前，开天后解体，莲花化造化 / 功德 / 业火 / 灭世四座十二品莲台，造化青莲归三清后又「一分为三」成三件证道之宝（太乙拂尘 / 三宝玉如意 / 青萍剑）。源出《道德经》「道生一，一生二，二生三」之演绎。',
    literature: '《道德经》第四十二章；莲台分流 / 一分为三：洪荒流小说演绎',
    faction: '玄门', school: '道统', element: '木', power: 275,
    attrs: { def: 10, illusion: 8, trap: 4 },
    resonance: ['/zhen-yiyuan', '/zhen-liangyi', '/zhen-bagua'],
  },
{
    id: 'fengshenbang',
    name: '封神榜',
    cat: '灵宝', grade: '极品先天灵宝', tier: '极品',
    symbol: '▥', accent: '#1d4ed8',
    desc: '天道承运之榜，榜上有名者身死后封神；与打神鞭合用则「鞭打榜中人」，专克仙神之属。',
    origin: '《封神演义》鸿钧门下三教共议封神榜，姜子牙奉榜下山；洪荒流以之为天道量劫之凭据。',
    literature: '《封神演义》（封神榜）；天道量劫：洪荒流小说演绎',
    faction: '天道', school: '道统', element: '土', power: 272,
    attrs: { trap: 12, momentum: 8 },
    resonance: ['/zhen-wanxian', '/zhen-shijue', '/zhen-hunyuanqi'],
  },
{
    id: 'shanhe',
    name: '山河社稷图',
    cat: '灵宝', grade: '极品先天灵宝', tier: '极品',
    symbol: '⛰', accent: '#db2777',
    desc: '女娲娘娘先天至宝，内藏天地山河、无量量劫，困人于图中山河永世不得出。',
    origin: '《封神演义》女娲以山河社稷图收伏妖怪；洪荒流以女娲为妖族之母，故此图与妖族天庭、四象有缘。',
    literature: '《封神演义》（女娲）；至宝形制：洪荒流小说演绎',
    school: '妖族', element: '土', power: 269,
    attrs: { illusion: 12, trap: 10, def: 2 },
    resonance: ['/zhen-xingdou', '/zhen-sixiang'],
  },
{
    id: 'dinghai',
    name: '定海神珠',
    cat: '灵宝', grade: '极品先天灵宝', tier: '极品',
    symbol: '◍', accent: '#0ea5e9',
    desc: '三十六颗（一说二十四颗）先天神珠，一颗镇一路水脉，合则成定海大阵，锁水安澜、困敌于无量水界。',
    origin: '封神 / 洪荒流设定：赵公明以二十四颗定海神珠大败阐教（封神），洪荒流扩为三十六颗演定海大阵。水系先天灵宝。',
    literature: '《封神演义》（定海神珠）；大阵形制：洪荒流小说演绎',
    school: '道统', element: '水', power: 260,
    attrs: { def: 12, trap: 6 },
    resonance: ['/zhen-wuxing', '/zhen-jiugong', '/zhen-xingdou'],
    formsArray: '定海大阵（三十六颗镇三十六路水脉；亦有二十四颗之说）',
  },
{
    id: 'haotiantower',
    name: '昊天塔',
    cat: '灵宝', grade: '极品先天灵宝', tier: '极品',
    symbol: '⌂', accent: '#a16207',
    desc: '昊天上帝（玉帝）镇妖之玲珑塔，塔成则万邪不近、诸妖难逃；洪荒流推为极品先天灵宝，与天地玄黄大阵同气，主镇守与收摄。',
    origin: '昊天上帝之名见《尚书·尧典》「钦若昊天」、《诗经·小雅》；塔为佛道镇煞之器。洪荒流以昊天塔为天庭镇妖重宝。',
    literature: '《尚书·尧典》 · 《诗经·小雅》；昊天塔：洪荒流小说演绎',
    faction: '玄门', school: '道统', element: '土', power: 269,
    attrs: { def: 12, trap: 8, momentum: 4 },
    resonance: ['/zhen-xuanhuang', '/zhen-liangyi', '/zhen-jiugong'],
  },
{
    id: 'zhuxiantu',
    name: '诛仙阵图',
    cat: '灵宝', grade: '极品先天灵宝', tier: '极品',
    symbol: '▤', accent: '#9f1239',
    desc: '承载诛仙四剑之阵图，四剑无图则只是四柄利剑，图剑合一始成「非四圣不可破」之绝阵。',
    origin: '《封神演义》诛仙阵以阵图布四门、悬四剑；洪荒流以阵图为独立灵宝，与四剑构成合成契。',
    literature: '《封神演义》（诛仙阵图）；图剑合一：洪荒流小说演绎',
    faction: '截教', school: '道统', element: '金', power: 272,
    attrs: { trap: 12, atk: 8, momentum: 6 },
    resonance: ['/zhen-zhuxian', '/zhen-wanxian'],
    formsArray: '诛仙剑阵（诛仙四剑 + 诛仙阵图，四门齐开）',
  },
{
    id: 'gongdelian',
    name: '十二品功德金莲',
    cat: '灵宝', grade: '极品先天灵宝', tier: '极品',
    symbol: '❀', accent: '#f59e0b',
    desc: '接引道人（阿弥陀佛）之莲台，以功德金光护持，诸邪不侵；与灭世黑莲、弑神枪等魔道至宝正邪不两立。',
    origin: '洪荒流小说设定：西方二圣以功德金莲立教，与玄门三清、魔道罗睺鼎足；莲台意象源出佛教莲花座。',
    literature: '莲座：佛教造像与《华严经》莲华藏世界；功德金莲：洪荒流小说演绎',
    faction: '佛门', school: '佛门', element: '金', power: 263,
    attrs: { def: 14, illusion: 6 },
    resonance: ['/zhen-liudao', '/zhen-xuanhuang'],
  },
{
    id: 'liudaolunhui',
    name: '六道轮回盘',
    cat: '灵宝', grade: '极品先天灵宝', tier: '极品',
    symbol: '☸', accent: '#6d28d9',
    desc: '后土化轮回、掌六道之盘，转生往死、因果不昧，与六道阵同纲；洪荒流推为极品先天灵宝，主困锁与轮回运化。',
    origin: '轮回观出佛教六道（《杂阿含经》《大智度论》），洪荒流以「后土身化轮回」演为地道之宝，与六道阵一脉相承。',
    literature: '六道：《杂阿含经》 · 《大智度论》；后土化轮回：洪荒流小说演绎',
    faction: '玄门', school: '道统', element: '全', power: 263,
    attrs: { trap: 12, illusion: 8, momentum: 6 },
    resonance: ['/zhen-liudao', '/zhen-hunyuanqi'],
  },
{
    id: 'mieshi',
    name: '灭世大磨',
    cat: '灵宝', grade: '极品先天灵宝', tier: '极品',
    symbol: '◉', accent: '#581c87',
    desc: '魔祖罗睺之灭世重宝，双盘相磨、碾碎万物生机。洪荒流多列极品先天灵宝（魔道諸宝之极），非先天至宝。',
    origin: '洪荒流小说设定：罗睺于龙汉初劫以灭世大磨吞噬天地灵气，配合诛仙阵图聚杀劫，欲以魔道倾覆玄门。',
    literature: '魔祖灭世：洪荒流小说演绎；「磨」之意象取《周易》阴阳相推、《庄子》「天道运而无所积」之反用',
    faction: '魔道', school: '魔道', element: '土', power: 263,
    attrs: { atk: 12, def: 8, trap: 6 },
    resonance: ['/zhen-xuehai', '/zhen-zhuxian', '/zhen-wanxian'],
  },
{
    id: 'hetu',
    name: '河图洛书',
    cat: '灵宝', grade: '极品先天灵宝', tier: '极品',
    symbol: '▩', accent: '#e879f9',
    desc: '妖族二皇伴生之灵宝，河图定星数、洛书定方位，为周天星斗大阵阵眼。原典只是祥瑞图谶，洪荒流器物化后多列极品先天灵宝；其要在「推演方位」而非攻伐守御，故战力低于玄黄塔一类护道重宝。',
    origin: '《易·系辞上》「河出图，洛出书，圣人则之」；洪荒流以河图洛书为帝俊、东皇太一推演周天星斗之阵眼。原典中河图洛书是祥瑞图谶而非器物。',
    literature: '《周易·系辞上》 · 《尚书·顾命》（河图） · 《汉书·律历志》；器物化与极品品第：洪荒流小说演绎',
    faction: '妖族', school: '妖族', element: '水', power: 260,
    attrs: { illusion: 8, trap: 8, momentum: 8 },
    resonance: ['/zhen-xingdou', '/zhen-wanyao', '/zhen-jiugong'],
  },
{
    id: 'liuhunfan',
    name: '六魂幡',
    cat: '灵宝', grade: '极品先天灵宝', tier: '极品',
    symbol: '☠', accent: '#6d28d9',
    desc: '幡上书六圣名讳，设坛拜幡、遥取元神，截教咒杀之极宝。',
    origin: '《封神演义》第八十四回通天教主制六魂幡，欲拜去老子、元始、接引、准提、姜子牙、武王六人之魂。',
    literature: '《封神演义》（六魂幡）；厌胜术：《汉书·艺文志》杂占类',
    faction: '截教', school: '道统', element: '金', power: 257,
    attrs: { illusion: 14, trap: 8 },
    resonance: ['/zhen-liuhun', '/zhen-wanxian'],
  },
{
    id: 'heilian',
    name: '十二品灭世黑莲',
    cat: '灵宝', grade: '极品先天灵宝', tier: '极品',
    symbol: '✤', accent: '#3f3f46',
    desc: '罗睺所执魔道莲台，黑焰焚元神、灭生机，与功德金莲正邪相冲。',
    origin: '洪荒流小说设定：混沌青莲一分为四，灭世黑莲归罗睺，业火红莲归冥河，功德金莲归接引，造化青莲归三清。',
    literature: '莲台分流：洪荒流小说演绎；莲之象征：《楚辞·离骚》「制芰荷以为衣」',
    faction: '魔道', school: '魔道', element: '水', power: 263,
    attrs: { atk: 12, def: 8, illusion: 6 },
    resonance: ['/zhen-xuehai', '/zhen-zhuxian'],
  },
{
    id: 'yuantu',
    name: '元屠阿鼻二剑',
    cat: '灵宝', grade: '极品先天灵宝', tier: '极品',
    symbol: '⚔', accent: '#881337',
    desc: '冥河老祖以血海煞气所炼之双剑，杀人不见血、元神俱灭，与业火红莲同镇幽冥。',
    origin: '洪荒流小说设定：元屠、阿鼻二剑为冥河老祖本命杀器，配合血神子与幽冥血海大阵。',
    literature: '阿鼻（无间地狱）：《俱舍论》《地藏经》；二剑：洪荒流小说演绎',
    faction: '魔道', school: '魔道', element: '水', power: 257,
    attrs: { atk: 14, speed: 8 },
    resonance: ['/zhen-xuehai'],
  },
{
    id: 'dishu',
    name: '地书',
    cat: '灵宝', grade: '极品先天灵宝', tier: '极品',
    symbol: '▦', accent: '#65a30d',
    desc: '镇元大仙「地仙之祖」所执之大地胎膜，与天书（封神榜）、人书（幽冥宝书）并称「天地人三书」，掌地脉山川、社稷安危；洪荒流推为土属极品先天灵宝。',
    origin: '《西游记》五庄观镇元子为「地仙之祖」；洪荒流以「地书」为其本命之宝，与天书封神榜、人书生死簿（幽冥宝书）三书分立、各掌天地人一秩序。',
    literature: '《西游记》（五庄观 / 镇元子）；三书分立：洪荒流小说演绎',
    faction: '玄门', school: '道统', element: '土', power: 254,
    attrs: { def: 12, trap: 8 },
    resonance: ['/zhen-yiyuan', '/zhen-liangyi', '/zhen-bagua'],
  },
{
    id: 'youmingbaoshu',
    name: '幽冥宝书',
    cat: '灵宝', grade: '极品先天灵宝', tier: '极品',
    symbol: '☥', accent: '#6d28d9',
    desc: '幽冥地府之生死簿，载众生寿夭轮回、生死有籍，与天书（封神榜）、地书并称「天地人三书」；洪荒流推为极品先天灵宝，掌幽冥轮回、五行俱全。',
    origin: '生死簿出《西游记》地府崔珏、十殿阎罗；洪荒流以「人书·幽冥宝书」与天书封神榜、地书镇元子鼎足，分掌封神 / 地脉 / 轮回三序。',
    literature: '《西游记》（地府生死簿）；三书分立：洪荒流小说演绎',
    faction: '玄门', school: '道统', element: '全', power: 263,
    attrs: { trap: 12, illusion: 8, momentum: 6 },
    resonance: ['/zhen-liudao', '/zhen-hunyuanqi'],
  },
{
    id: 'haotianjing',
    name: '昊天镜',
    cat: '灵宝', grade: '极品先天灵宝', tier: '极品',
    symbol: '◎', accent: '#0284c7',
    desc: '洪荒流天庭镇界之镜，悬于凌霄、照彻三界十方，妖形、遁法、气运皆无所匿；与昊天塔一守一照，共为天庭权柄之器。',
    origin: '洪荒流小说设定：昊天上帝执掌天庭，以昊天镜照察三界、佐周天星斗调度星君。「镜照万物」意象源出《庄子·天道》「圣人之心静乎，天地之鉴也，万物之镜也」；天庭昊天之名出《尚书·尧典》「乃命羲和，钦若昊天」。',
    literature: '《尚书·尧典》昊天 · 《庄子·天道》天地之鉴 · 天庭镜鉴设定：洪荒流小说演绎',
    faction: '妖族', school: '天庭', element: '金', power: 261,
    attrs: { illusion: 9, trap: 7, def: 5, momentum: 4 },
    resonance: ['/zhen-xingdou', '/zhen-heluo', '/zhen-leifa'],
  },
{
    id: 'honglian',
    name: '十二品业火红莲',
    cat: '灵宝', grade: '极品先天灵宝', tier: '极品',
    symbol: '✺', accent: '#dc2626',
    desc: '冥河老祖之莲台，业火焚罪、不沾因果，端坐其上可御万法。',
    origin: '洪荒流小说设定：业火红莲为冥河老祖护道之宝，与元屠阿鼻二剑同出幽冥血海。',
    literature: '业火：《俱舍论》《楞严经》火狱说之演绎；红莲归属：洪荒流小说演绎',
    faction: '魔道', school: '魔道', element: '火', power: 245,
    attrs: { def: 12, atk: 8 },
    resonance: ['/zhen-xuehai'],
  },
{
    id: 'qibaoshu',
    name: '七宝妙树',
    cat: '灵宝', grade: '极品先天灵宝', tier: '极品',
    symbol: '♧', accent: '#059669',
    desc: '准提道人证道之宝，七宝枝叶一刷，无物不收、无宝不落，专克诸般飞剑法宝。',
    origin: '《封神演义》准提以七宝妙树刷落孔宣五色神光、通天青萍剑；佛典有「七宝树」（《阿弥陀经》）。',
    literature: '《阿弥陀经》（七宝树） · 《封神演义》（七宝妙树）',
    faction: '佛门', school: '佛门', element: '木', power: 245,
    attrs: { def: 10, trap: 10 },
    resonance: ['/zhen-liudao', '/zhen-weichen'],
  },
{
    id: 'jinlingzhu',
    name: '金灵珠',
    cat: '灵宝', grade: '上品先天灵宝', tier: '上品',
    symbol: '❖', accent: '#ca8a04',
    desc: '先天五行灵珠之金珠，内蕴西方庚辛金气，主肃杀与攻伐；与定海神珠同出先天水脉一系。五珠之一，齐聚则五行俱全、重凝五行灵珠。',
    origin: '洪荒流设定：先天五行珠拆为金木水火土五珠，各主一德；与定海神珠并出先天水属灵宝。',
    literature: '五行本源：《尚书·洪范》 · 《礼记·月令》；五珠同源：洪荒流小说演绎',
    faction: '玄门', school: '道统', element: '金', power: 158,
    attrs: { atk: 10, def: 4 },
    resonance: ['/zhen-wuxing', '/zhen-jiugong', '/zhen-bagua'],
    formsArray: '先天五行大阵 · 金灵珠（五气朝元之一）',
  },
{
    id: 'mulingzhu',
    name: '木灵珠',
    cat: '灵宝', grade: '上品先天灵宝', tier: '上品',
    symbol: '❖', accent: '#16a34a',
    desc: '先天五行灵珠之木珠，内蕴东方甲乙木气，主生发与幻化；五珠之一，齐聚则五行俱全、重凝五行灵珠。',
    origin: '洪荒流设定：先天五行珠拆为金木水火土五珠，各主一德。',
    literature: '五行本源：《尚书·洪范》 · 《礼记·月令》；五珠同源：洪荒流小说演绎',
    faction: '玄门', school: '道统', element: '木', power: 157,
    attrs: { illusion: 8, def: 4 },
    resonance: ['/zhen-wuxing', '/zhen-sixiang', '/zhen-yiyuan'],
    formsArray: '先天五行大阵 · 木灵珠（五气朝元之一）',
  },
{
    id: 'shuilingzhu',
    name: '水灵珠',
    cat: '灵宝', grade: '上品先天灵宝', tier: '上品',
    symbol: '❖', accent: '#0369a1',
    desc: '先天五行灵珠之水珠，内蕴北方壬癸水气，主变化与流转；五珠之一，齐聚则五行俱全、重凝五行灵珠。',
    origin: '洪荒流设定：先天五行珠拆为金木水火土五珠，各主一德。',
    literature: '五行本源：《尚书·洪范》 · 《礼记·月令》；五珠同源：洪荒流小说演绎',
    faction: '玄门', school: '道统', element: '水', power: 157,
    attrs: { illusion: 6, trap: 6 },
    resonance: ['/zhen-wuxing', '/zhen-qixing', '/zhen-jiugong'],
    formsArray: '先天五行大阵 · 水灵珠（五气朝元之一）',
  },
{
    id: 'huolingzhu',
    name: '火灵珠',
    cat: '灵宝', grade: '上品先天灵宝', tier: '上品',
    symbol: '❖', accent: '#dc2626',
    desc: '先天五行灵珠之火珠，内蕴南方丙丁火气，主焚荡与攻伐；五珠之一，齐聚则五行俱全、重凝五行灵珠。',
    origin: '洪荒流设定：先天五行珠拆为金木水火土五珠，各主一德。',
    literature: '五行本源：《尚书·洪范》 · 《礼记·月令》；五珠同源：洪荒流小说演绎',
    faction: '玄门', school: '道统', element: '火', power: 158,
    attrs: { atk: 8, momentum: 6 },
    resonance: ['/zhen-wuxing', '/zhen-xingdou', '/zhen-liudao'],
    formsArray: '先天五行大阵 · 火灵珠（五气朝元之一）',
  },
{
    id: 'tulingzhu',
    name: '土灵珠',
    cat: '灵宝', grade: '上品先天灵宝', tier: '上品',
    symbol: '❖', accent: '#b45309',
    desc: '先天五行灵珠之土珠，内蕴中央戊己土气，主守御与镇运；五珠之枢，齐聚则五行俱全、重凝五行灵珠。',
    origin: '洪荒流设定：先天五行珠拆为金木水火土五珠，各主一德。',
    literature: '五行本源：《尚书·洪范》 · 《礼记·月令》；五珠同源：洪荒流小说演绎',
    faction: '玄门', school: '道统', element: '土', power: 158,
    attrs: { def: 10, momentum: 4 },
    resonance: ['/zhen-wuxing', '/zhen-bagua', '/zhen-liangyi'],
    formsArray: '先天五行大阵 · 土灵珠（五气朝元之一）',
  },
{
    id: 'zhansxian',
    name: '斩仙飞刀',
    cat: '灵宝', grade: '上品后天灵宝', tier: '上品后天',
    symbol: '☄', accent: '#d97706',
    desc: '陆压道君之宝，葫芦中飞出一线红光，专斩仙神之首，出手必中。',
    origin: '《封神演义》陆压以斩仙飞刀斩袁洪、余元；洪荒流推为火属极品灵宝。',
    literature: '《封神演义》（斩仙飞刀）；形制：洪荒流小说演绎',
    school: '道统', element: '火', power: 125,
    attrs: { atk: 12, speed: 6 },
    resonance: ['/zhen-xingdou'],
  },
{
    id: 'wuxingqi_central',
    name: '戊己杏黄旗',
    cat: '灵宝', grade: '极品先天灵宝', tier: '极品',
    symbol: '⚑', accent: '#b45309',
    desc: '五方旗之首、中央土旗，祭起金莲万朵护体、诸邪不侵，主守御；中央统四方，故威能略胜其余四旗。单旗可压阵，五旗齐则归位成先天五行旗。',
    origin: '《封神演义》戊己杏黄旗为中央戊己土之旗、元始天尊所持；洪荒流以五方旗分镇五方、合则五行俱全。',
    literature: '五行本源：《尚书·洪范》 · 《礼记·月令》；旗制：封神 / 洪荒流小说演绎',
    faction: '玄门', school: '道统', element: '土', power: 270,
    attrs: { def: 10 },
    resonance: ['/zhen-wuxing', '/zhen-jiugong', '/zhen-sancai'],
    formsArray: '先天五行大阵 · 中央土旗（五方归位之一）',
  },
{
    id: 'bazuo',
    name: '先天芭蕉扇',
    cat: '灵宝', grade: '上品后天灵宝', tier: '上品后天',
    symbol: '❧', accent: '#15803d',
    desc: '先天灵根所结之芭蕉叶炼成的宝扇，一扇黑风起、再扇火力现，变化无方。',
    origin: '《西游记》《封神演义》俱见芭蕉扇（铁扇公主 / 罗宣之火），洪荒流推为先天芭蕉所炼。属木、主风火。',
    literature: '《西游记》 · 《封神演义》（芭蕉扇）；形制：洪荒流小说演绎',
    school: '道统', element: '木', power: 110,
    attrs: { atk: 8, speed: 10 },
    resonance: ['/zhen-sixiang', '/zhen-bagua'],
    formsArray: '风罡大阵（扇出黑风，卷敌于无形）',
  },
{
    id: 'hunyuan',
    name: '混元金斗',
    cat: '灵宝', grade: '上品后天灵宝', tier: '上品后天',
    symbol: '⧉', accent: '#b91c1c',
    desc: '三霄娘娘之宝，祭起则乾坤颠倒、一切人物兵器尽收其中。',
    origin: '《封神演义》三霄以混元金斗擒拿众仙（九曲黄河阵）；洪荒流推为截教极品灵宝。',
    literature: '《封神演义》（九曲黄河阵）；形制：洪荒流小说演绎',
    school: '道统', element: '金', power: 118,
    attrs: { trap: 10, def: 4 },
    resonance: ['/zhen-liudao', '/zhen-bagua'],
  },
{
    id: 'jinjiao',
    name: '金蛟剪',
    cat: '灵宝', grade: '上品后天灵宝', tier: '上品后天',
    symbol: '✂', accent: '#c2410c',
    desc: '两条蛟龙所化之剪，祭起则金光缠绕、一剪两断，破法利器。',
    origin: '《封神演义》三霄以金蛟剪伤敌；洪荒流推为截教极品灵宝，属金、主杀伐。',
    literature: '《封神演义》（金蛟剪）；形制：洪荒流小说演绎',
    school: '道统', element: '金', power: 115,
    attrs: { atk: 12, def: 2 },
    resonance: ['/zhen-bagua'],
  },
{
    id: 'jiulong',
    name: '九龙神火罩',
    cat: '灵宝', grade: '中品后天灵宝', tier: '中品后天',
    symbol: '♨', accent: '#ea580c',
    desc: '太乙真人以九龙神火罩罩敌，九条火龙喷三昧真火，顷刻炼化；洪荒流推为火属上品灵宝。',
    origin: '《封神演义》哪吒以九龙神火罩炼杀石矶娘娘；洪荒流推为太乙真人镇火之宝。',
    literature: '《封神演义》（九龙神火罩）；三昧真火：丹经典故',
    faction: '玄门', school: '道统', element: '火', power: 78,
    attrs: { atk: 10, trap: 8 },
    resonance: ['/zhen-xingdou', '/zhen-liudao'],
  },
{
    id: 'sanjian',
    name: '三尖两刃刀',
    cat: '灵宝', grade: '中品后天灵宝', tier: '中品后天',
    symbol: '⚔', accent: '#c2410c',
    desc: '二郎真君杨戬之三尖两刃戟，一刺两削、变化无方，兼通三界；洪荒流推为金属上品灵宝。',
    origin: '《西游记》《封神演义》杨戬持三尖两刃刀；二郎神信仰源出巴蜀李冰次子传说（《搜神记》等）。',
    literature: '《西游记》 · 《封神演义》；二郎神：《搜神记》',
    faction: '玄门', school: '道统', element: '金', power: 76,
    attrs: { atk: 12, def: 4 },
    resonance: ['/zhen-sancai', '/zhen-bagua'],
  },
{
    id: 'fantian',
    name: '番天印',
    cat: '灵宝', grade: '上品后天灵宝', tier: '上品后天',
    symbol: '▣', accent: '#b45309',
    desc: '广成子以补天残石所炼之印，祭起则山岳压顶、专破护体神通。',
    origin: '《封神演义》广成子以番天印破金光阵、击龟灵圣母；洪荒流推为土属极品灵宝。',
    literature: '《封神演义》（番天印）；补天石意象：《淮南子·览冥训》女娲补天',
    faction: '玄门', school: '道统', element: '土', power: 121,
    attrs: { atk: 12, def: 4 },
    resonance: ['/zhen-xuanhuang', '/zhen-bagua'],
  },
{
    id: 'jingang',
    name: '金刚琢',
    cat: '灵宝', grade: '上品后天灵宝', tier: '上品后天',
    symbol: '◯', accent: '#a16207',
    desc: '太上老君化胡之宝，祭起套尽诸般兵器法宝，水火不侵、万法难伤。',
    origin: '《西游记》太上老君以金刚琢（金刚套）收孙悟空；《封神演义》亦见圈类法宝；洪荒流推为金属极品灵宝。',
    literature: '《西游记》（金刚琢）；化胡说：《老子化胡经》（已佚）；品第：洪荒流小说演绎',
    faction: '玄门', school: '道统', element: '金', power: 123,
    attrs: { def: 10, trap: 6 },
    resonance: ['/zhen-yiyuan', '/zhen-bagua'],
  },
{
    id: 'zijin',
    name: '紫金红葫芦',
    cat: '灵宝', grade: '上品先天灵宝', tier: '上品',
    symbol: '⧗', accent: '#c2410c',
    desc: '先天葫芦藤所结七葫之一，太上取之炼为装人化水之宝，叫名应者即收。',
    origin: '《西游记》金角、银角大王执紫金红葫芦；《封神演义》亦有葫芦类法宝；洪荒流推为葫芦藤七葫之一。',
    literature: '《西游记》（紫金红葫芦） · 《封神演义》；七葫归属：洪荒流小说演绎',
    faction: '玄门', school: '道统', element: '火', power: 146,
    attrs: { trap: 12, atk: 4 },
    resonance: ['/zhen-wuxing', '/zhen-bagua'],
  },
{
    id: 'butianshi',
    name: '补天五彩石',
    cat: '灵宝', grade: '上品先天灵宝', tier: '上品',
    symbol: '⬟', accent: '#0f766e',
    desc: '开天后遗于洪荒的先天灵石，五色具备、可熔可镇；女娲炼之以补苍天，余石散入山河，与社稷图、九州鼎同主「镇地脉、定方圆」。',
    origin: '《淮南子·览冥训》「女娲炼五色石以补苍天，断鳌足以立四极」；《列子·汤问》「天地亦物也，物有不足，故昔者女娲氏炼五色石以补其阙」。洪荒流以其为先天灵石所化，非后天功德圣器，故仍列上品先天灵宝。',
    literature: '《淮南子·览冥训》 · 《列子·汤问》 · 《史记·补三皇本纪》；先天灵石设定：洪荒流小说演绎',
    faction: '玄门', school: '道统', element: '土', power: 149,
    attrs: { def: 8, trap: 5, momentum: 4, illusion: 3 },
    resonance: ['/zhen-xuanhuang', '/zhen-jiugong', '/zhen-heluo'],
  },
{
    id: 'luobao',
    name: '落宝金钱',
    cat: '灵宝', grade: '中品后天灵宝', tier: '中品后天',
    symbol: '⊙', accent: '#1d4ed8',
    desc: '萧升、曹宝之宝，祭起则落尽敌方法宝，专克一切灵宝飞剑。',
    origin: '《封神演义》燃灯以落宝金钱收赵公明之宝；洪荒流推为金属上品灵宝。',
    literature: '《封神演义》（落宝金钱）；形制：洪荒流小说演绎',
    school: '道统', element: '金', power: 74,
    attrs: { def: 4, illusion: 8 },
    resonance: ['/zhen-bagua', '/zhen-jiugong'],
  },
{
    id: 'zidian',
    name: '紫电锤',
    cat: '灵宝', grade: '中品后天灵宝', tier: '中品后天',
    symbol: '⚡', accent: '#7c3aed',
    desc: '邓婵玉之父邓九公之宝，锤发紫电、破甲摧坚，雷属利器。',
    origin: '《封神演义》邓九公、土行孙以紫电锤临阵；洪荒流推为金雷上品灵宝。',
    literature: '《封神演义》（紫电锤）；形制：洪荒流小说演绎',
    school: '道统', element: '金', power: 72,
    attrs: { atk: 10, momentum: 4 },
    resonance: ['/zhen-bagua'],
  },
{
    id: 'jiuchi',
    name: '九齿钉耙',
    cat: '灵宝', grade: '下品后天灵宝', tier: '下品后天',
    symbol: '⚓', accent: '#a16207',
    desc: '猪八戒之兵，太上老君亲锻、九齿钉耙，重五千零四十八斤，锄妖破甲；洪荒流推为金属上品灵宝。',
    origin: '《西游记》猪八戒使九齿钉耙，自言「老君自己动钤锤」所造；洪荒流以之为上品灵宝。',
    literature: '《西游记》（九齿钉耙）；老君锻器：《西游记》内证',
    faction: '玄门', school: '道统', element: '金', power: 35,
    attrs: { atk: 10, trap: 6 },
    resonance: ['/zhen-sancai', '/zhen-bagua'],
  },
{
    id: 'xiangyao',
    name: '降妖宝杖',
    cat: '灵宝', grade: '下品后天灵宝', tier: '下品后天',
    symbol: '⚖', accent: '#0891b2',
    desc: '沙僧之降妖宝杖，鲁班以吴宫梭檀木雕成、外裹宝霜，重五千零四十八斤，镇水降妖；洪荒流推为水属上品灵宝。',
    origin: '《西游记》沙僧使降妖宝杖（亦称「梭罗宝杖」），鲁班营造；洪荒流以之为水德上品灵宝。',
    literature: '《西游记》（降妖宝杖）；鲁班营造：《墨子·鲁问》',
    faction: '玄门', school: '道统', element: '水', power: 31,
    attrs: { trap: 8, def: 6 },
    resonance: ['/zhen-liudao', '/zhen-sancai'],
  },
{
    id: 'zijinling',
    name: '紫金铃',
    cat: '灵宝', grade: '上品先天灵宝', tier: '上品',
    symbol: '⚛', accent: '#d97706',
    desc: '观音坐骑金毛犼之紫金铃，晃一晃火起、二晃烟生、三晃沙飞，三灾齐发；洪荒流推为火属上品灵宝。',
    origin: '《西游记》第七十回金毛犼盗紫金铃困朱紫国；观音座骑意象出《法华经》金毛犼。洪荒流以之为上品灵宝。',
    literature: '《西游记》（紫金铃）；金毛犼：《法华经》注疏',
    faction: '玄门', school: '道统', element: '火', power: 141,
    attrs: { atk: 8, illusion: 6, trap: 4 },
    resonance: ['/zhen-wuxing', '/zhen-xingdou'],
  },
{
    id: 'yangzhi',
    name: '羊脂玉净瓶',
    cat: '灵宝', grade: '上品先天灵宝', tier: '上品',
    symbol: '⚱', accent: '#0d9488',
    desc: '与紫金红葫芦同出葫芦藤之净瓶，瓶纳甘露、可活死人肉白骨，亦能收人。',
    origin: '《西游记》观音 / 金角银角之羊脂玉净瓶；洪荒流推为葫芦藤七葫之一。',
    literature: '《西游记》（羊脂玉净瓶）；净瓶甘露：佛教观音信仰',
    faction: '玄门', school: '道统', element: '水', power: 140,
    attrs: { def: 8, trap: 8 },
    resonance: ['/zhen-liangyi', '/zhen-wuxing'],
  },
{
    id: 'yinyangjing',
    name: '阴阳镜',
    cat: '灵宝', grade: '中品后天灵宝', tier: '中品后天',
    symbol: '◐', accent: '#0891b2',
    desc: '太乙真人之宝，镜分阴阳两面：红面生、白面死，照之定人生死。',
    origin: '《封神演义》赤精子以阴阳镜照姚宾、落魂阵；洪荒流推为阴阳属上品灵宝。',
    literature: '《封神演义》（阴阳镜）；阴阳：《周易·系辞上》',
    faction: '玄门', school: '道统', element: '水', power: 66,
    attrs: { illusion: 10, trap: 6 },
    resonance: ['/zhen-liangyi', '/zhen-liudao'],
  },
{
    id: 'huntian',
    name: '乾坤圈·混天绫',
    cat: '灵宝', grade: '中品后天灵宝', tier: '中品后天',
    symbol: '◎', accent: '#dc2626',
    desc: '哪吒降世所携之双宝：圈击万钧、绫卷千重，一主攻、一主缚。',
    origin: '《封神演义》《西游记》哪吒以乾坤圈、混天绫闹海；洪荒流推为太乙真人所赐上品灵宝。',
    literature: '《封神演义》（哪吒） · 《西游记》（三太子）',
    faction: '玄门', school: '道统', element: '火', power: 69,
    attrs: { atk: 10, trap: 8 },
    resonance: ['/zhen-sancai', '/zhen-bagua'],
  },
{
    id: 'wuxingqi_east',
    name: '青莲宝色旗',
    cat: '灵宝', grade: '极品先天灵宝', tier: '极品',
    symbol: '⚑', accent: '#15803d',
    desc: '五方旗之东方木旗，青莲宝光舍利毫光、主生发与幻化。',
    origin: '《封神演义》青莲宝色旗属东方甲乙木；洪荒流以之配四象青龙、主生气。',
    literature: '五行本源：《尚书·洪范》 · 《礼记·月令》；旗制：封神 / 洪荒流小说演绎',
    faction: '玄门', school: '道统', element: '木', power: 268,
    attrs: { illusion: 6, def: 3 },
    resonance: ['/zhen-wuxing', '/zhen-sixiang'],
    formsArray: '先天五行大阵 · 东方木旗（五方归位之一）',
  },
{
    id: 'wuxingqi_south',
    name: '离地焰光旗',
    cat: '灵宝', grade: '极品先天灵宝', tier: '极品',
    symbol: '⚑', accent: '#dc2626',
    desc: '五方旗之南方火旗，焰光焚天、主攻伐。',
    origin: '《封神演义》离地焰光旗属南方丙丁火；洪荒流以之配朱雀、主焚荡。',
    literature: '五行本源：《尚书·洪范》 · 《礼记·月令》；旗制：封神 / 洪荒流小说演绎',
    faction: '玄门', school: '道统', element: '火', power: 266,
    attrs: { atk: 8 },
    resonance: ['/zhen-wuxing', '/zhen-xingdou'],
    formsArray: '先天五行大阵 · 南方火旗（五方归位之一）',
  },
{
    id: 'wuxingqi_west',
    name: '素色云界旗',
    cat: '灵宝', grade: '极品先天灵宝', tier: '极品',
    symbol: '⚑', accent: '#a16207',
    desc: '五方旗之西方金旗，素云界开、主困锁收摄。',
    origin: '《封神演义》素色云界旗属西方庚辛金；洪荒流以之配白虎、主肃杀。',
    literature: '五行本源：《尚书·洪范》 · 《礼记·月令》；旗制：封神 / 洪荒流小说演绎',
    faction: '玄门', school: '道统', element: '金', power: 264,
    attrs: { trap: 7, def: 3 },
    resonance: ['/zhen-wuxing', '/zhen-bagua'],
    formsArray: '先天五行大阵 · 西方金旗（五方归位之一）',
  },
{
    id: 'wuxingqi_north',
    name: '玄元控水旗',
    cat: '灵宝', grade: '极品先天灵宝', tier: '极品',
    symbol: '⚑', accent: '#0369a1',
    desc: '五方旗之北方水旗，玄元控水、主变化流转。',
    origin: '《封神演义》玄元控水旗属北方壬癸水；洪荒流以之配玄武、主润下。',
    literature: '五行本源：《尚书·洪范》 · 《礼记·月令》；旗制：封神 / 洪荒流小说演绎',
    faction: '玄门', school: '道统', element: '水', power: 262,
    attrs: { illusion: 6, trap: 4 },
    resonance: ['/zhen-wuxing', '/zhen-qixing'],
    formsArray: '先天五行大阵 · 北方水旗（五方归位之一）',
  },
{
    id: 'taiyifuchen',
    name: '太乙拂尘',
    cat: '灵宝', grade: '中品先天灵宝', tier: '中品',
    symbol: '〰', accent: '#0f766e',
    desc: '太上老君证道之宝，拂尘一扫、化消万法，主守御与化解。洪荒流以造化青莲一分为三：太上得拂尘、元始得三宝玉如意、通天得青萍剑；三宝齐聚可重凝十二品造化青莲。',
    origin: '洪荒流设定：十二品造化青莲一分为三，三清各执其一证道，太乙拂尘为太清信物。源出道教拂尘法器与太上老君信仰。',
    literature: '太上老君信仰：《云笈七签》；拂尘法器：道教仪轨；青莲一分为三 / 三清证道：洪荒流小说演绎',
    faction: '玄门', school: '道统', element: '木', power: 99,
    attrs: { def: 8, illusion: 4, trap: 2 },
    resonance: ['/zhen-yiyuan', '/zhen-liangyi', '/zhen-bagua'],
  },
{
    id: 'qingping',
    name: '青萍剑',
    cat: '灵宝', grade: '中品先天灵宝', tier: '中品',
    symbol: '✣', accent: '#0d9488',
    desc: '通天教主随身佩剑，剑光清越、随主演化万法，截教信物。洪荒流以之为造化青莲一分为三之「通天一份」，与太乙拂尘、三宝玉如意同出青莲。',
    origin: '洪荒流设定：青萍剑为通天教主本命之剑，亦为造化青莲三分之一，源出道教剑仙信仰。',
    literature: '剑仙信仰：《云笈七签》；剑制 / 青莲三分：洪荒流小说演绎',
    faction: '截教', school: '道统', element: '金', power: 99,
    attrs: { atk: 10, speed: 4 },
    resonance: ['/zhen-bagua', '/zhen-liudao'],
  },
{
    id: 'ruyi',
    name: '三宝玉如意',
    cat: '灵宝', grade: '中品先天灵宝', tier: '中品',
    symbol: '⚘', accent: '#a16207',
    desc: '元始天尊执掌之如意，玉质温润、可定可化，主守御与化解。洪荒流以之为造化青莲一分为三之「元始一份」。',
    origin: '洪荒流设定：三宝玉如意为玉清信物，亦为造化青莲三分之一，源出道教如意法器。',
    literature: '道教法器：《云笈七签》；形制 / 青莲三分：洪荒流小说演绎',
    faction: '玄门', school: '道统', element: '土', power: 81,
    attrs: { def: 8, illusion: 4 },
    resonance: ['/zhen-yiyuan', '/zhen-liangyi'],
  },
{
    id: 'yiner',
    name: '阴阳二气瓶',
    cat: '灵宝', grade: '中品先天灵宝', tier: '中品',
    symbol: '⊚', accent: '#0891b2',
    desc: '慈航道人（观音）之宝，瓶纳阴阳二气，收人化脓血，困锁无方。',
    origin: '《封神演义》慈航以阴阳二气瓶收余元；洪荒流推为水属中品灵宝。',
    literature: '《封神演义》（阴阳二气瓶）；形制：洪荒流小说演绎',
    school: '道统', element: '水', power: 83,
    attrs: { trap: 10, illusion: 4 },
    resonance: ['/zhen-wuxing', '/zhen-liangyi'],
  },
{
    id: 'dashen',
    name: '打神鞭',
    cat: '灵宝', grade: '中品先天灵宝', tier: '中品',
    symbol: '⚚', accent: '#65a30d',
    desc: '姜子牙封神之鞭，专打封神榜上有名之人，对榜外无效。',
    origin: '《封神演义》姜子牙执打神鞭行封神；洪荒流推为木属中品灵宝。',
    literature: '《封神演义》（打神鞭）；形制：洪荒流小说演绎',
    school: '道统', element: '木', power: 83,
    attrs: { atk: 8, trap: 6 },
    resonance: ['/zhen-bagua', '/zhen-liudao'],
  },
{
    id: 'wuhuo',
    name: '五火七禽扇',
    cat: '灵宝', grade: '中品先天灵宝', tier: '中品',
    symbol: '❦', accent: '#ea580c',
    desc: '罗宣之宝，以空中五火（空中火、石中火、木中火、三昧火、人间火）炼扇，扇出烈焰焚敌。',
    origin: '《封神演义》罗宣以五火七禽扇焚西岐；洪荒流推为火属中品灵宝。',
    literature: '《封神演义》（五火七禽扇）；形制：洪荒流小说演绎',
    school: '道统', element: '火', power: 83,
    attrs: { atk: 10, illusion: 4 },
    resonance: ['/zhen-xingdou', '/zhen-liudao'],
  },
{
    id: 'zhaoyao',
    name: '招妖幡',
    cat: '灵宝', grade: '中品先天灵宝', tier: '中品',
    symbol: '⚑', accent: '#f97316',
    desc: '女娲娘娘聚天下妖族之幡，幡展则万妖朝宗、应召而至。品第只在中品先天灵宝——其要在「号令」而非攻伐，绝非至宝。',
    origin: '《封神演义》第一回女娲以招妖幡召轩辕坟三妖（九尾狐、雉鸡精、琵琶精）；洪荒流以之为妖族聚众之信物。原典中只是一面幡，无品第之说，洪荒流多归中品先天灵宝。',
    literature: '《封神演义》第一回（招妖幡）；中品品第：洪荒流小说演绎',
    faction: '妖族', school: '妖族', element: '木', power: 81,
    attrs: { momentum: 8, speed: 4 },
    resonance: ['/zhen-wanyao', '/zhen-xingdou'],
  },
{
    id: 'fuyao',
    name: '缚妖索',
    cat: '灵宝', grade: '中品先天灵宝', tier: '中品',
    symbol: '⊗', accent: '#64748b',
    desc: '女娲一脉缚妖之索，专锁妖族元神，与招妖幡一收一放。',
    origin: '《封神演义》《西游记》俱见捆缚类法宝；洪荒流以缚妖索配招妖幡为妖族一收一放之对宝。',
    literature: '《封神演义》（捆缚类法宝）；对宝设定：洪荒流小说演绎',
    faction: '妖族', school: '妖族', element: '木', power: 81,
    attrs: { trap: 12 },
    resonance: ['/zhen-wanyao', '/zhen-xingdou'],
  },
{
    id: 'qiankungong',
    name: '乾坤弓 · 震天箭',
    cat: '灵宝', grade: '中品先天灵宝', tier: '中品',
    symbol: '➶', accent: '#b45309',
    desc: '《封神》陈塘关镇关之宝，弓箭相须，一发震天；哪吒偶引一箭，遥中石矶门人，遂启陈塘之劫。',
    origin: '《封神演义》第十三回：陈塘关楼上乾坤弓、震天箭，为镇关之物，自轩辕黄帝破蚩尤后无人能开；哪吒习射，一箭射死石矶娘娘门人碧云童子。',
    literature: '《封神演义》第十三回 · 轩辕弓矢传说：《史记·五帝本纪》黄帝战蚩尤',
    faction: '玄门', school: '兵家', element: '金', power: 85,
    attrs: { atk: 7, speed: 6, momentum: 4 },
    resonance: ['/zhen-leifa', '/zhen-qixing', '/zhen-sancai'],
  },
{
    id: 'zhaoyaojian',
    name: '照妖鉴',
    cat: '灵宝', grade: '中品先天灵宝', tier: '中品',
    symbol: '◍', accent: '#7c3aed',
    desc: '照形现本之鉴，妖魅变化、幻阵遮蔽皆不能隐；《封神》中屡以此辨白骨、识原形，为破幻之专器而非攻伐重宝。',
    origin: '《封神演义》云中子献照妖鉴（照妖镜）以辨妖形；「镜照精怪」母题见《抱朴子·登涉》「万物之老者，其精悉能假托人形，唯于镜中不能易其本形」。',
    literature: '《封神演义》 · 《抱朴子·登涉》镜照精怪 · 《太平广记》镜异；照妖鉴：封神流演绎',
    faction: '玄门', school: '数术', element: '火', power: 84,
    attrs: { illusion: 8, trap: 5, speed: 3 },
    resonance: ['/zhen-xumi', '/zhen-liudao', '/zhen-wanyao'],
  },
{
    id: 'kunshen',
    name: '捆仙绳',
    cat: '灵宝', grade: '下品先天灵宝', tier: '下品',
    symbol: '⊝', accent: '#64748b',
    desc: '惧留孙之宝，一道红光飞出即捆缚仙人，使其动弹不得。',
    origin: '《封神演义》惧留孙以捆仙绳擒敌；洪荒流推为木属下品灵宝。',
    literature: '《封神演义》（捆仙绳）；形制：洪荒流小说演绎',
    school: '道统', element: '木', power: 45,
    attrs: { trap: 10, def: 2 },
    resonance: ['/zhen-bagua'],
  },
{
    id: 'zishou',
    name: '八卦紫绶仙衣',
    cat: '灵宝', grade: '下品先天灵宝', tier: '下品',
    symbol: '❂', accent: '#64748b',
    desc: '元始天尊所赐护身仙衣，水火不侵、刀兵难伤，纯守御之宝。',
    origin: '《封神演义》余元等受赐仙衣护体；洪荒流推为土属下品灵宝。',
    literature: '《封神演义》（仙衣）；形制：洪荒流小说演绎',
    school: '道统', element: '土', power: 44,
    attrs: { def: 10 },
    resonance: ['/zhen-bagua', '/zhen-liangyi'],
  },
{
    id: 'taiqing',
    name: '混元一气太清符',
    cat: '灵宝', grade: '下品先天灵宝', tier: '下品',
    symbol: '✻', accent: '#64748b',
    desc: '太清一脉所传符箓，一气化三清、衍清气化妙，攻幻兼备。',
    origin: '洪荒流设定：太清符出自太上老君一脉，源出道教符箓。',
    literature: '道教符箓：《云笈七签》；符制：洪荒流小说演绎',
    school: '道统', element: '火', power: 44,
    attrs: { atk: 6, illusion: 4 },
    resonance: ['/zhen-liangyi', '/zhen-bagua'],
  },
{
    id: 'yulei',
    name: '玉清神雷符',
    cat: '灵宝', grade: '下品先天灵宝', tier: '下品',
    symbol: '⁂', accent: '#64748b',
    desc: '玉清一脉所传雷符，焚符召九天神雷，破邪显威。',
    origin: '洪荒流设定：神雷符出自玉清一脉，源出道教雷法。',
    literature: '道教雷法：《云笈七签》；符制：洪荒流小说演绎',
    school: '道统', element: '金', power: 37,
    attrs: { atk: 8, momentum: 2 },
    resonance: ['/zhen-bagua'],
  },
{
    id: 'fenghuolun',
    name: '风火轮',
    cat: '灵宝', grade: '下品先天灵宝', tier: '下品',
    symbol: '◉', accent: '#ea580c',
    desc: '太乙真人所授踏轮，轮转风火、足不沾地，专主遁速与机动；力弱而捷，属「行阵之器」，不列攻伐重宝。',
    origin: '《封神演义》第十四回：太乙真人以风火轮、乾坤圈、混天绫授哪吒，莲花化身之后踏轮而行，风火相生、瞬息千里。',
    literature: '《封神演义》第十四回 · 风火遁法母题：《淮南子·览冥训》列子御风；踏轮形制：封神流演绎',
    faction: '玄门', school: '道统', element: '火', power: 39,
    attrs: { speed: 8, momentum: 4, atk: 2 },
    resonance: ['/zhen-leifa', '/zhen-qixing', '/zhen-liangyi'],
  },
{
    id: 'huangzhong',
    name: '黄中李',
    cat: '灵根', grade: '极品灵根', tier: '灵根',
    symbol: '✸', accent: '#16a34a',
    desc: '昆仑极品先天灵根，花果俱实、食之可证大罗，与人参果、蟠桃并称三大先天灵根。品第居灵根之首（极品），战力须高于一切先天灵根，旧版「黄中李 15 ＜ 建木 20」的倒挂已正；11/09 起按用户钦定与极品先天灵宝同级别，理论极限同为 299（此前误挂中品 99）。',
    origin: '洪荒流设定：黄中李生于昆仑，与天地同寿，属木、主生气。',
    literature: '灵根：洪荒流小说演绎',
    school: '道统', element: '木', power: 299,
    attrs: { def: 6, illusion: 8 },
    resonance: ['/zhen-yiyuan'],
  },
{
    id: 'jianmu',
    name: '建木',
    cat: '灵根', grade: '先天灵根', tier: '灵根',
    symbol: '┃', accent: '#15803d',
    desc: '天地之中枢神木，众神缘之上天下地；日中无影、呼而无响，立之可通天地。',
    origin: '《山海经·海内经》「有木名曰建木，百仞无枝……大暤爰过，黄帝所为」；《淮南子·墬形训》「建木在都广，众帝所自上下」。',
    literature: '《山海经·海内经》 · 《淮南子·墬形训》 · 《吕氏春秋·有始》',
    faction: '玄门', school: '道统', element: '木', power: 66,
    attrs: { momentum: 10, def: 8 },
    resonance: ['/zhen-sancai', '/zhen-yiyuan'],
    formsArray: '通天建木阵（缘木升降、贯通三界）',
  },
{
    id: 'fusang',
    name: '扶桑',
    cat: '灵根', grade: '先天灵根', tier: '灵根',
    symbol: '❦', accent: '#16a34a',
    desc: '东海汤谷之巨木，十日所浴、金乌所栖；与三足金乌、妖族天庭同气。',
    origin: '《山海经·海外东经》「汤谷上有扶桑，十日所浴」；《淮南子·天文训》「日出于汤谷，浴于咸池，拂于扶桑」。',
    literature: '《山海经·海外东经》 · 《山海经·大荒东经》 · 《淮南子·天文训》',
    faction: '妖族', school: '妖族', element: '木', power: 62,
    attrs: { atk: 8, momentum: 10 },
    resonance: ['/zhen-xingdou', '/zhen-wanyao'],
  },
{
    id: 'hulu',
    name: '先天葫芦藤',
    cat: '灵根', grade: '先天灵根', tier: '灵根',
    symbol: '☘', accent: '#16a34a',
    desc: '混沌青莲之根所化的先天灵根，结七只先天葫芦（红、黄、青……），各蕴神通、可炼至宝。',
    origin: '洪荒流设定：葫芦藤生于不周山，太上·元始·通天各取葫芦炼先天灵宝（紫金红葫芦、羊脂玉净瓶等）。',
    literature: '葫芦炼宝：《封神演义》 · 洪荒流小说演绎',
    school: '道统', element: '木', power: 58,
    attrs: { def: 8, illusion: 8 },
    resonance: ['/zhen-yiyuan', '/zhen-liangyi', '/zhen-bagua'],
    formsArray: '七葫大阵（七只先天葫芦各镇一方，太上·元始·通天各取）',
  },
{
    id: 'putishu',
    name: '菩提树',
    cat: '灵根', grade: '先天灵根', tier: '灵根',
    symbol: '✾', accent: '#16a34a',
    desc: '灵台方寸山菩提老祖所植之先天灵根，叶可明心见性、助人参悟大道，与悟道茶树同主「悟」；洪荒流推为木属先天灵根。',
    origin: '菩提树本为佛教圣树（释迦于菩提树下成道，《大唐西域记》）；《西游记》菩提老祖传道灵台方寸山。洪荒流以菩提树为先天灵根。',
    literature: '菩提树：《大唐西域记》 · 《西游记》（菩提老祖）；灵根：洪荒流小说演绎',
    faction: '佛门', school: '佛门', element: '木', power: 54,
    attrs: { illusion: 10, def: 6 },
    resonance: ['/zhen-liudao', '/zhen-liangyi', '/zhen-yiyuan'],
  },
{
    id: 'renshen',
    name: '人参果树',
    cat: '灵根', grade: '先天灵根', tier: '灵根',
    symbol: '✿', accent: '#16a34a',
    desc: '镇元大仙「地仙之祖」的先天灵根，三千年一开花、三千年一结果，闻香即活、食之成圣。',
    origin: '《西游记》五庄观人参果（草还丹）；洪荒流推为地脉先天灵根，与地仙一脉同源。',
    literature: '《西游记》（人参果）；灵根：洪荒流小说演绎',
    school: '道统', element: '土', power: 72,
    attrs: { def: 8, illusion: 6 },
    resonance: ['/zhen-yiyuan', '/zhen-liangyi'],
  },
{
    id: 'wudao',
    name: '悟道茶树',
    cat: '灵根', grade: '先天灵根', tier: '灵根',
    symbol: '❧', accent: '#0d9488',
    desc: '鸿钧讲道处之先天灵根，叶可泡茶、饮之明心见性，助人参悟大道。',
    origin: '洪荒流小说设定：紫霄宫讲道，座前悟道茶树所出之茶为众仙争抢；茶之清心意象源出禅门「茶禅一味」。',
    literature: '茶禅一味：禅门公案（《五灯会元》系统）；悟道茶树：洪荒流小说演绎',
    faction: '天道', school: '道统', element: '木', power: 50,
    attrs: { illusion: 10, def: 6 },
    resonance: ['/zhen-yiyuan', '/zhen-hunyuanqi'],
  },
{
    id: 'pantao',
    name: '蟠桃树',
    cat: '灵根', grade: '先天灵根', tier: '灵根',
    symbol: '❁', accent: '#16a34a',
    desc: '瑶池王母的先天灵根，三千年一熟、六千年一熟、九千年一熟，食之延寿。',
    origin: '《西游记》王母蟠桃会；洪荒流推为东方木德先天灵根，与四象·青龙有缘。',
    literature: '《西游记》（蟠桃）；灵根：洪荒流小说演绎',
    school: '道统', element: '木', power: 68,
    attrs: { def: 6, illusion: 6 },
    resonance: ['/zhen-sixiang'],
  },
{
    id: 'kuzhu',
    name: '苦竹',
    cat: '灵根', grade: '先天灵根', tier: '灵根',
    symbol: '❘', accent: '#16a34a',
    desc: '终南山先天灵根，竹节藏乾坤、可做打神鞭之材，主守御。',
    origin: '洪荒流设定：苦竹为打神鞭（封神榜）之材，属木、主坚。',
    literature: '灵根：洪荒流小说演绎',
    school: '道统', element: '木', power: 45,
    attrs: { def: 8 },
    resonance: ['/zhen-bagua'],
  },
{
    id: 'penglai',
    name: '蓬莱仙岛',
    cat: '仙岛', grade: '先天洞天', tier: 'xiandao',
    symbol: '⛰', accent: '#0ea5e9',
    desc: '东海三仙岛之首，洪荒流为东王公 / 仙道祖庭；云涛隔断尘世，岛蕴先天清气，镇阵则气机绵长。',
    origin: '《史记·封禅书》载蓬莱、方丈、瀛洲为渤海三神山；《列子·汤问》详其「五山」之属。洪荒流演为仙道祖庭。',
    literature: '《史记·封禅书》 · 《列子·汤问》；仙岛镇阵：洪荒流小说演绎',
    faction: '玄门', school: '道统', element: '木', power: 66,
    attrs: { def: 10, illusion: 6, momentum: 6 },
    resonance: ['/zhen-sancai', '/zhen-wuxing', '/zhen-xingdou'],
  },
{
    id: 'kunlun',
    name: '昆仑山',
    cat: '仙岛', grade: '先天洞天', tier: 'xiandao',
    symbol: '⛰', accent: '#ca8a04',
    desc: '万山之祖、昆仑虚，西王母所居、瑶池之源，地脉气运之极；洪荒流推为先天洞天，与五庄观、三仙岛鼎足，镇阵则天地枢机稳固。',
    origin: '《山海经·西山经》「昆仑之虚……百神之所在」；《淮南子·地形训》昆仑为天下之中、河水之源；西王母见《山海经·大荒西经》。',
    literature: '《山海经·西山经》 · 《淮南子·地形训》 · 《楚辞·天问》；洞天镇阵：洪荒流小说演绎',
    faction: '玄门', school: '道统', element: '土', power: 66,
    attrs: { def: 10, momentum: 8, illusion: 6 },
    resonance: ['/zhen-sancai', '/zhen-yiyuan', '/zhen-wuxing'],
  },
{
    id: 'fangzhang',
    name: '方丈仙岛',
    cat: '仙岛', grade: '先天洞天', tier: 'xiandao',
    symbol: '⛰', accent: '#0284c7',
    desc: '东海三仙岛之一，群龙所居、水脉所汇；以水德镇阵，主困锁与流转。',
    origin: '《史记·封禅书》三神山之一；《列子·汤问》「方丈」为五山之列。洪荒流以之配北方水德。',
    literature: '《史记·封禅书》 · 《列子·汤问》；仙岛镇阵：洪荒流小说演绎',
    faction: '玄门', school: '道统', element: '水', power: 59,
    attrs: { trap: 8, def: 6, speed: 4 },
    resonance: ['/zhen-wuxing', '/zhen-qixing', '/zhen-sancai'],
  },
{
    id: 'yingzhou',
    name: '瀛洲仙岛',
    cat: '仙岛', grade: '先天洞天', tier: 'xiandao',
    symbol: '⛰', accent: '#16a34a',
    desc: '东海三仙岛之一，生不死之草、蕴先天生气；以木德养元气，主幻化与回复。',
    origin: '《史记·封禅书》三神山之一；《十洲记》载瀛洲生神芝仙草。洪荒流以之配东方木德。',
    literature: '《史记·封禅书》 · 《海内十洲记》；仙岛镇阵：洪荒流小说演绎',
    faction: '玄门', school: '道统', element: '木', power: 59,
    attrs: { illusion: 8, def: 6 },
    resonance: ['/zhen-wuxing', '/zhen-sixiang', '/zhen-sancai'],
  },
{
    id: 'wuzhuang',
    name: '五庄观',
    cat: '仙岛', grade: '先天洞天', tier: 'xiandao',
    symbol: '✿', accent: '#16a34a',
    desc: '镇元大仙「地仙之祖」道场，人参果树所植；地脉深厚、生气不绝，与灵根最相契。',
    origin: '《西游记》第二十四回万寿山五庄观、镇元子与人参果；洪荒流推为地仙一脉洞天。',
    literature: '《西游记》（五庄观 / 人参果）；洞天镇阵：洪荒流小说演绎',
    faction: '玄门', school: '道统', element: '木', power: 45,
    attrs: { def: 8, illusion: 8 },
    resonance: ['/zhen-sancai', '/zhen-yiyuan', '/zhen-wuxing'],
  },
{
    id: 'huaguoshan',
    name: '花果山',
    cat: '仙岛', grade: '先天洞天', tier: 'xiandao',
    symbol: '☀', accent: '#ea580c',
    desc: '十洲之祖脉、三岛之来龙，仙石孕育灵明石猴；水帘洞天主变化与气势。',
    origin: '《西游记》第一回「花果山福地，水帘洞洞天」；洪荒流以之为东胜神洲祖脉。',
    literature: '《西游记》第一回；祖脉镇阵：洪荒流小说演绎',
    faction: '妖族', school: '妖族', element: '木', power: 45,
    attrs: { speed: 8, momentum: 8, atk: 4 },
    resonance: ['/zhen-xingdou', '/zhen-wanyao', '/zhen-sancai'],
  }
]

/** 未显式标注 faction 的法宝按 id 兜底回推阵营（灵宝多无阵营字段）。 */
const FACTION_BY_ID = {
  zhuxian: '截教', hunyuan: '截教', jinjiao: '截教', qingping: '截教',
  wuhuo: '截教', dashen: '玄门', luobao: '玄门', zidian: '玄门',
  shanhe: '妖族', kongxuan: '佛门',
}

/** 未显式标注 faction 的法宝按 school 兜底回推阵营（孔宣已随清理移除，保留原映射无害）。 */
const FACTION_BY_SCHOOL = { 道统: '玄门', 妖族: '妖族', 巫族: '巫族', 佛门: '佛门', 魔道: '魔道', 截教: '截教', 天道: '天道', 天庭: '妖族', 玄门: '玄门' }

/** 法宝阵营：优先取显式 faction，其次按 id / school 兜底，最终归玄门。 */
export const treasureFaction = (tr) => tr.faction || FACTION_BY_ID[tr.id] || FACTION_BY_SCHOOL[tr.school] || '玄门'

export const BANNER_IDS = [
  'wuxingqi_central', 'wuxingqi_east', 'wuxingqi_south', 'wuxingqi_west', 'wuxingqi_north',
]

/** 混沌青莲解体所化四座十二品莲台（花）：四莲齐只是「花归位」，须再聚五方旗方成混沌青莲。 */
export const LOTUS_IDS = ['qinglian', 'gongdelian', 'honglian', 'heilian']

/** 三清证道三宝：十二品造化青莲（qinglian）再一分为三，三件齐可重凝造化青莲。 */
export const SANQING_ZHENGDAO_IDS = ['taiyifuchen', 'ruyi', 'qingping']

/** 同源「整器 ↔ 分化灵宝」选择互斥：十二品造化青莲一分为三为太乙拂尘 / 青萍剑 /
 *  三宝玉如意（三清证道三宝）；青莲（整器）与任一分化的碎片互斥——持任一碎片即
 *  不可再持整莲，反之亦然。但三碎片之间并不互斥：三碎片可共存，并由「三清证道 ·
 *  青莲再凝」合成契重凝青莲。故拆为三组「青莲＋单碎片」配对，而非四件一锅烩。 */
export const EXCLUSIVE_GROUPS = [
  ['qinglian', 'taiyifuchen'],
  ['qinglian', 'ruyi'],
  ['qinglian', 'qingping'],
]

/** 五行灵珠拆出的五颗先天五行灵珠（金 / 木 / 水 / 火 / 土），五珠齐聚由「五行归元·五气朝元」合成契重凝五行灵珠。 */
export const JINLINGZHU_IDS = ['jinlingzhu', 'mulingzhu', 'shuilingzhu', 'huolingzhu', 'tulingzhu']

/** 东海三仙岛（同源分体 · 十洲祖脉）。 */
export const SANXIAN_IDS = ['penglai', 'fangzhang', 'yingzhou']

/** 开天三宝（盘古斧一气分三）与开天前三大混沌至宝，同出混沌一源。 */
export const KAITIAN_IDS = ['hundunzhong', 'taijitu', 'pangufan']
export const HUNDUN_IDS = ['zaohua', 'hundunzhu', 'hundunlian']

/** 开天后玄黄功德凝成的两件功德圣器（非开天前混沌之物，故另立品第）。 */
export const GONGDE_IDS = ['taixuan', 'liangtianchi']

/** 青莲解体化生之先天灵根（莲子 / 根须 / 枝叶所化）。 */
export const LINGGEN_SOURCE_IDS = [
  'hulu', 'renshen', 'huangzhong', 'pantao', 'kuzhu', 'jianmu', 'fusang', 'wudao',
]

/**
 * 青莲一源：母体（混沌青莲）＋ 四莲（花）＋ 五方旗（叶）＋ 弑神枪（花径 / 茎）
 * ＋ 造化青莲再分之三清证道三宝。彼此本出一源，归元时不作阵营互斥。
 */
export const QINGLIAN_SOURCE_IDS = [
  'hundunlian', ...LOTUS_IDS, ...BANNER_IDS, 'shishen', ...SANQING_ZHENGDAO_IDS,
]

/**
 * 开天一源（KAITIAN_SOURCE_IDS）：盘古开天，混沌诸宝本出一源，开天后碎裂化生
 * 无数灵宝 / 灵根。成员之间虽分属巫妖 / 玄佛 / 魔道，本源归一之气不以后天阵营
 * 相冲；非成员（魔道 / 封神诸宝）仍照常判互斥。
 */
export const KAITIAN_SOURCE_IDS = [...new Set([
  ...KAITIAN_IDS, ...HUNDUN_IDS, ...GONGDE_IDS, ...QINGLIAN_SOURCE_IDS, ...LINGGEN_SOURCE_IDS,
])]

/** 按 id 取法宝 / 灵根配置。 */
export const treasureById = (id) => TREASURE_LIST.find((t) => t.id === id)

/**
 * 素材库类目（页面筛选 / 分组的唯一真源）。
 * 按 cat + tier（灵宝 / 至宝）或 cat + grade（灵根 / 仙岛）匹配；
 * 每件素材必须且只能命中一组——曾出现「仙岛配齐 13 件却无分组、页面上完全
 * 看不到」的漏分组，故把配置放在数据层，由单测钉住覆盖率。
 */
export const MATERIAL_GROUPS = [
  { key: 'hundun', cat: '至宝', short: '混沌至宝', title: '混沌至宝', tiers: ['混沌'], note: '开天前之物 · 大道之基' },
  { key: 'zhbao', cat: '至宝', short: '先天至宝', title: '先天至宝', tiers: ['至宝'], note: '开天三宝 + 魔道弑神枪' },
  { key: 'gongde', cat: '至宝', short: '功德至宝', title: '后天功德至宝', tiers: ['gongde'], note: '开天后玄黄功德凝成 · 位列先天至宝之下' },
  { key: 'jipin', cat: '灵宝', short: '极品', title: '极品先天灵宝', tiers: ['极品'], note: '灵宝之极 · 多可自成阵' },
  { key: 'shangpin', cat: '灵宝', short: '上品', title: '上品先天灵宝', grades: ['上品先天灵宝'], note: '攻伐 / 困锁之重器' },
  { key: 'zhongpin', cat: '灵宝', short: '中品', title: '中品先天灵宝', tiers: ['中品'], note: '专项见长 · 号令 / 变化' },
  { key: 'xiapin', cat: '灵宝', short: '下品', title: '下品先天灵宝', tiers: ['下品'], note: '守御 / 符箓 · 品第最轻' },
  { key: 'linggenji', cat: '灵根', short: '极品灵根', title: '极品灵根', grades: ['极品灵根'], note: '灵根之上品' },
  { key: 'linggen', cat: '灵根', short: '先天灵根', title: '先天灵根', grades: ['先天灵根'], note: '蕴生气 · 养元气' },
  { key: 'dongtian', cat: '仙岛', short: '先天洞天', title: '先天洞天 · 海外仙岛', grades: ['先天洞天'], note: '地脉气运镇阵 · 三仙岛同源' },
  { key: 'houtian-shang', cat: '灵宝', short: '上品后天', title: '上品后天灵宝', grades: ['上品后天灵宝'], note: '圣人 / 大能后天炼制 · 列品第之末（低于下品先天）' },
  { key: 'houtian-zhong', cat: '灵宝', short: '中品后天', title: '中品后天灵宝', grades: ['中品后天灵宝'], note: '圣人 / 大能后天炼制 · 列品第之末（低于下品先天）' },
  { key: 'houtian-xia', cat: '灵宝', short: '下品后天', title: '下品后天灵宝', grades: ['下品后天灵宝'], note: '圣人 / 大能后天炼制 · 列品第之末 · 品第最轻' },
]

/** 某件素材所属的类目 key（不重叠时唯一）。 */
export const groupOf = (t) => MATERIAL_GROUPS.find(
  (g) => g.cat === t.cat && (g.tiers ? g.tiers.includes(t.tier) : (g.grades || []).includes(t.grade)),
)?.key || ''
