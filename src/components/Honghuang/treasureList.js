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
                  河图洛书 / 灭世大磨 / 诛仙阵图 / 三品莲台 /
                  七宝妙树 / 封神榜 / 天地人三书（地书 / 幽冥宝书）等
                  —— 先天五行珠（五行灵珠）已拆为金木水火土五颗（单珠上品、五气朝元重凝为极品），见下方补遗
   - 后天至宝（11/11 二十八补齐、二十九再核查扩至 6 件，见文末 GRADE_AUDIT 台账）：
                  番天印 / 金蛟剪 / 斩仙飞刀 / 六魂幡 / 金刚琢 / 钉头七箭书。六件皆三清 /
                  东皇 / 老君 / 陆压「后天炼制成器」，主流分级表（百度文库《洪荒世界修行境界设定》、
                  人人文库《洪荒介绍》、全本小说网《一些法宝及时间设定》、百度百科「洪荒流」词条）
                  列后天至宝，并给出换算 `极品先天灵宝 = 后天至宝`：**威力同级、来源不同**，
                  理论极限同取 299，只是不属「开天所生 / 灵根所结 / 分宝崖所颁」的先天序列。
                  二十八批次把前四件由误标极品先天正名；二十九批次四轮核查又纠出金刚琢
                  （百度百科「洪荒流」明定后天至宝）被压在上品后天 125 的旧误判，并补钉头七箭书。
   - 极品先天灵宝（11/11 二十九补 6 件 → 三十批次复核后**仅留 2 件**）：
                  十二品净世白莲 / 红绣球。两条硬指标：① 四大莲台原只有造化 / 功德 / 业火 /
                  灭世，缺净世白莲；② 先天十大灵宝清单唯缺红绣球。二者各有带明确禁制数的
                  分级表互证（《洪荒混元仙君》极品 40–44 禁制、搜狗百科红绣球、百度百科
                  「极品先天灵宝」词条），稳定列极品。两件均**不进 LOTUS_IDS /
                  KAITIAN_SOURCE_IDS**，不得改写钦定四莲的花叶重凝阶梯。
   - ⚠️ 三十批次品第正名（灯系与西方二圣，四件极品 → 上品先天灵宝）：
                  宝莲灯 / 灵柩宫灯 / 接引宝幢 / 加持神杵。二十九批次据 360 百科、kknews
                  「按圣人归属一股脑罗列极品」的粗放盘点，以及百度百科「创世青莲」单一词条
                  把它们抬进极品档，证据不足。多轮交叉检索后，带明确禁制数的主流分级表
                  一致列上品：《洪荒混元仙君》上品 36–39 禁制（八景宫灯 / 宝莲灯 / 灵柩灯 /
                  加持神杵）、《洪荒：入股不亏》「洪荒四灵灯，皆是先天上品灵宝」「加持神杵
                  只是先天上品」、百度知道上品清单（八景灯 / 宝莲灯）、《封神长平传》
                  「三大神灯：宝莲灯、灵鹫宫灯、八景宫灯」、《云中子在洪荒》38 禁制接引宝幢 /
                  37 禁制加持神杵。宝莲灯「四大灵灯之首」只是灯系内部之最，非整个极品档
                  之最；小说亦明言「虽然是先天上品灵宝，但是品级在先天上品灵宝中也是最高的」，
                  故取上品档内最高 156，仍不越 158 理论极限。更低异说（《洪荒青竹道》
                  「二流」、晋江《云中子》中品 35 禁制）已在 GRADE_AUDIT 留痕。
                  其余崆峒印 / 伏羲琴 / 渔鼓 / 八卦炉等属圣人随侍法器，名目过杂且多源互冲，
                  本库按「五莲 + 十大 + 主流分级表可确证者」收口，不无限膨胀。
   - 中品先天灵宝：招妖幡（其要在号令，非攻伐，绝非至宝）/ 阴阳二气瓶 / 打神鞭 / 五火七禽扇 等
   - 上品先天灵宝：先天五行灵珠（金木水火土五颗）/ 紫金铃 / 紫金红葫芦 / 羊脂玉净瓶
   - 极品先天灵宝（三清证道三宝 · 造化青莲一分为三）：太乙拂尘 / 青萍剑 / 三宝玉如意
     （百度百科「净世青莲」载三清立教后融无量功德，三宝品阶升至极品先天灵宝；11/11 网络核查由中品更正）
   - 上 / 中 / 下品有名法宝（11/11 二十九 · 据主流清单各补 3 件；三十批次上品再纳 4 件正名）：
       上品：三十三天玲珑黄金塔 / 乾坤尺 / 清净琉璃瓶（百度文库《洪荒世界修行境界设定》上品清单）
             ＋ 宝莲灯 / 灵柩宫灯 / 接引宝幢 / 加持神杵（三十批次由极品降上品，见上条）
       中品：混元锤 / 四象塔 / 开天珠（kknews《封神演义法宝全排行》二品级别）
       下品：五光石 / 风袋 / 太阳神针（同书三品级别、DigFamily 黄阶）
   - 下品先天灵宝：捆仙绳 / 紫绶仙衣 / 玉清神雷符 / 太清符 / 攒心钉 / 戮目珠 / 定风珠（11/11 新增）
   - 中品先天灵宝（新增补库）：混铁棍 / 青云剑 / 混元珍珠伞（11/11 据「补全其他等级法宝」补库）
   - 后天灵宝（圣人 / 大能后天炼制，非开天所生，亦非鸿钧紫霄宫分宝崖所颁；葫芦藤所结之
     紫金红葫芦 / 羊脂玉净瓶及紫金铃等，为灵根自然所化或分宝崖所颁，仍归先天）。内分三档、
     按 per-grade 对标同档先天 ×80%（严格低于同档先天下限、不再全局垫底，类目仍排在灵宝之末）：
       · 上品后天灵宝（极限 125）：仅遁龙桩（11/11 二十九补，金刚琢正名后天至宝后本档不可为空）
       · 中品后天灵宝（极限 78）：九龙神火罩 / 三尖两刃刀 / 乾坤圈·混天绫
       · 下品后天灵宝（极限 35）：九齿钉耙 / 降妖宝杖
     ⚠️ 后天三档属**灵宝序列**，与上面「后天至宝」的**至宝级威力**分属两条支脉：
     前者对标上 / 中 / 下品先天灵宝并受 ×80% 压制，后者对标极品先天灵宝而不受该约束。
     11/11 全库 113 件经五轮网络核查逐一比对主流分级表，凡记载冲突者一律登记于文末
     GRADE_AUDIT 台账、写明裁定与异说，由单测「全库品第核查」钉死逐档分布，
     杜绝「一律标极品先天」或「只改争议四件、其余不查」的批量误判。
     ⚠️ 三十批次第六轮复核再纠出：二十九批次据「按圣人归属粗放罗列极品」的盘点文
     与单一百科词条，把宝莲灯 / 灵柩宫灯 / 接引宝幢 / 加持神杵误抬极品；带禁制数的
     主流分级表一致列上品先天灵宝，故四件降上品，极品档只留净世白莲与红绣球。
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

   全配置检查（113 件）：每件齐备 cat 类别 / grade 品第 / tier 配色 / power 战力 /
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
    cat: '灵宝', grade: '后天至宝', tier: '后天至宝',
    symbol: '☠', accent: '#6d28d9',
    desc: '幡上书六圣名讳，设坛拜幡、遥取元神，截教咒杀之极宝。',
    origin: '《封神演义》第八十四回通天教主亲制六魂幡，欲拜去老子、元始、接引、准提、姜子牙、武王六人之魂；既由通天教主后天炼制，按项目「具体人物后天炼制＝后天」铁律归后天至宝，非先天。',
    literature: '《封神演义》（六魂幡）；厌胜术：《汉书·艺文志》杂占类；品第：百度文库 / 人人文库《洪荒介绍》「后天至宝」清单',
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
    cat: '灵宝', grade: '后天至宝', tier: '后天至宝',
    symbol: '☄', accent: '#d97706',
    desc: '陆压道君之宝，葫芦中飞出一线红光，专斩仙神之首，出手必中。',
    origin: '鸿蒙先天灵根葫芦藤所结七葫之一（东皇太一所得，炼为斩仙葫芦赐陆压）；虽源出先天灵根，主流洪荒分级表（百度文库 / 人人文库 / 飞鹿设定）一致列「后天至宝」，盖因经东皇炼制成器、非开天即自然成形，故按「后天炼制＝后天」归后天至宝。',
    literature: '《封神演义》（斩仙飞刀）；品第：百度文库 / 人人文库《洪荒介绍》「后天至宝」清单；等级换算 `极品先天灵宝 = 后天至宝`',
    school: '道统', element: '火', power: 260,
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
    cat: '灵宝', grade: '上品先天灵宝', tier: '上品',
    symbol: '❧', accent: '#15803d',
    desc: '先天灵根所结之芭蕉叶炼成的宝扇，一扇黑风起、再扇火力现，变化无方。',
    origin: '太上老君之先天芭蕉扇（昆仑后混沌开辟时生出的芭蕉树所结），与铁扇公主之后天芭蕉扇迥异；属木、主风火，洪荒流列为上品先天灵宝。',
    literature: '《封神演义》 · 《西游记》（芭蕉扇）；品第：上品先天灵宝',
    school: '道统', element: '木', power: 150,
    attrs: { atk: 8, speed: 10 },
    resonance: ['/zhen-sixiang', '/zhen-bagua'],
    formsArray: '风罡大阵（扇出黑风，卷敌于无形）',
  },
{
    id: 'hunyuan',
    name: '混元金斗',
    cat: '灵宝', grade: '极品先天灵宝', tier: '极品',
    symbol: '⧉', accent: '#b91c1c',
    desc: '三霄娘娘之宝，祭起则乾坤颠倒、一切人物兵器尽收其中。',
    origin: '《封神演义》三霄以混元金斗擒拿众仙（九曲黄河阵）；常见洪荒设定记为「混沌之气自然孕育、非人为炼制」，故按项目铁律归先天。部分清单（百度知道 / 顶点 /《佛门三教主》）列上品先天灵宝，此处取「源出先天且未经人物炼制」维持极品；裁定理由见 GRADE_AUDIT。',
    literature: '《封神演义》（九曲黄河阵）；品第：百度文库《洪荒世界修行境界设定》·《无极曲》法宝等级',
    school: '道统', element: '金', power: 260,
    attrs: { trap: 10, def: 4 },
    resonance: ['/zhen-liudao', '/zhen-bagua'],
  },
{
    id: 'jinjiao',
    name: '金蛟剪',
    cat: '灵宝', grade: '后天至宝', tier: '后天至宝',
    symbol: '✂', accent: '#c2410c',
    desc: '两条先天蛟龙所化之剪，祭起则金光缠绕、一剪两断，破法利刃。',
    origin: '《封神演义》三霄以金蛟剪伤敌；主流洪荒分级表（百度文库《洪荒世界修行境界设定》、百度知道法宝清单）列「后天至宝」，因通天教主取两条先天蛟龙炼化成器，成器在后天。按项目「开天所生 / 灵根所结 / 分宝崖所颁＝先天；具体人物后天炼制＝后天」铁律归后天至宝；主流换算 `极品先天灵宝 = 后天至宝`，故威力同带、来源不同，战力不因此下调。',
    literature: '《封神演义》（金蛟剪）；品第：百度文库《洪荒世界修行境界设定》「后天至宝」清单与等级换算表；异说：360 百科列极品先天灵宝',
    faction: '截教', school: '道统', element: '金', power: 258,
    attrs: { atk: 13, def: 3 },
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
    cat: '灵宝', grade: '后天至宝', tier: '后天至宝',
    symbol: '▣', accent: '#b45309',
    desc: '元始天尊取不周山断壁炼成、赐广成子之印，祭起则山岳压顶、专破护体神通。',
    origin: '《封神演义》广成子以番天印破金光阵、击龟灵圣母；元始天尊取不周山断壁亲炼成印，主流洪荒分级表（百度文库《洪荒世界修行境界设定》、中文百科《洪荒风行者》设定、《重生洪荒之佛门三教主》法宝划分）一致列「后天至宝」。虽 material 本属先天，成器却在后天炼制，按项目铁律归后天至宝；与极品先天灵宝「威力同级、来源不同」，战力不因此下调。',
    literature: '《封神演义》（番天印）；补天石意象：《淮南子·览冥训》女娲补天；品第：百度文库 / 中文百科《洪荒风行者》「后天至宝」；异说：部分清单列极品后天灵宝',
    faction: '玄门', school: '道统', element: '土', power: 272,
    attrs: { atk: 13, def: 5 },
    resonance: ['/zhen-xuanhuang', '/zhen-bagua'],
  },
{
    id: 'jingang',
    name: '金刚琢',
    cat: '灵宝', grade: '后天至宝', tier: '后天至宝',
    symbol: '◯', accent: '#a16207',
    desc: '太上老君化胡之宝，祭起白光一套，收尽诸般兵器法宝，水火不侵、万法难伤。',
    origin: '《西游记》太上老君以锟钢抟炼、还丹点成金刚琢（金刚套），化胡为佛时赖以护身；百度百科「洪荒流」词条明定「法宝品级为后天至宝」，QQ 阅读《洪荒法宝》亦称其「威力比肩极品先天灵宝、归类为后天至宝或功德至宝」。既由老君后天炼制成器，按项目「具体人物后天炼制＝后天」铁律正名为后天至宝，与极品先天「威力同级、来源不同」，不再受上品后天 ×80% 压制。',
    literature: '《西游记》（金刚琢 / 金刚套）；化胡说：《老子化胡经》（已佚）；品第：百度百科「洪荒流」后天至宝 · 百度文库《洪荒世界修行境界设定》后天极品功德灵宝（换算＝后天至宝）',
    faction: '玄门', school: '道统', element: '金', power: 262,
    attrs: { def: 12, trap: 8 },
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
    cat: '灵宝', grade: '极品先天灵宝', tier: '极品',
    symbol: '⊙', accent: '#1d4ed8',
    desc: '萧升、曹宝之宝，祭起则落尽敌方法宝，专克一切灵宝飞剑。',
    origin: '《封神演义》燃灯以落宝金钱收赵公明之宝；品第多源冲突：360 百科 / 百度知道列极品（或顶级），百度文库《洪荒世界修行境界设定》、顶点《封神长平传》、《无极曲》列上品先天灵宝。项目取「规则类先天灵宝、专克一切飞剑法宝」一说维持极品，非后天炼制；裁定理由见 GRADE_AUDIT。',
    literature: '《封神演义》（落宝金钱）；品第：360 百科「洪荒先天灵宝」· 百度文库 / 顶点 /《无极曲》分级表',
    school: '道统', element: '金', power: 250,
    attrs: { def: 4, illusion: 8 },
    resonance: ['/zhen-bagua', '/zhen-jiugong'],
  },
{
    id: 'zidian',
    name: '紫电锤',
    cat: '灵宝', grade: '极品先天灵宝', tier: '极品',
    symbol: '⚡', accent: '#7c3aed',
    desc: '通天教主近身强攻法宝，锤发紫电、雷光绕体，专伤元神。',
    origin: '《封神演义》万仙阵通天祭紫电锤拒四圣；常见洪荒设定记为鸿钧取九霄神雷、混沌神铁铸就、于分宝崖赐通天，按项目「分宝崖所颁＝先天」铁律归极品先天灵宝。《无极曲》另列上品先天灵宝，属异说；裁定理由见 GRADE_AUDIT。',
    literature: '《封神演义》（紫电锤）；品第：360 百科「洪荒先天灵宝」· 百度知道「洪荒的宝物有什么」',
    school: '道统', element: '金', power: 280,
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
    cat: '灵宝', grade: '中品先天灵宝', tier: '中品',
    symbol: '◐', accent: '#0891b2',
    desc: '赤精子之宝，镜分阴阳两面：红面生、白面死，照之定人生死。',
    origin: '《封神演义》赤精子以阴阳镜照姚宾、落魂阵；百度 / 网易等记为「先天灵宝」（太华山云霄洞本源孕育），非后天炼制。',
    literature: '《封神演义》（阴阳镜）；阴阳：《周易·系辞上》；品第：中品先天灵宝',
    faction: '玄门', school: '道统', element: '水', power: 90,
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
    cat: '灵宝', grade: '极品先天灵宝', tier: '极品',
    symbol: '〰', accent: '#0f766e',
    desc: '太上老君证道之宝，拂尘一扫、化消万法，主守御与化解。洪荒流以造化青莲一分为三：太上得拂尘、元始得三宝玉如意、通天得青萍剑；三宝齐聚可重凝十二品造化青莲。',
    origin: '洪荒流设定：十二品造化青莲一分为三，三清各执其一证道，太乙拂尘为太清信物。源出道教拂尘法器与太上老君信仰。',
    literature: '太上老君信仰：《云笈七签》；拂尘法器：道教仪轨；青莲一分为三 / 三清证道：洪荒流小说演绎',
    faction: '玄门', school: '道统', element: '木', power: 256,
    attrs: { def: 8, illusion: 4, trap: 2 },
    resonance: ['/zhen-yiyuan', '/zhen-liangyi', '/zhen-bagua'],
  },
{
    id: 'qingping',
    name: '青萍剑',
    cat: '灵宝', grade: '极品先天灵宝', tier: '极品',
    symbol: '✣', accent: '#0d9488',
    desc: '通天教主随身佩剑，剑光清越、随主演化万法，截教信物。洪荒流以之为造化青莲一分为三之「通天一份」，与太乙拂尘、三宝玉如意同出青莲。',
    origin: '洪荒流设定：青萍剑为通天教主本命之剑，亦为造化青莲三分之一，源出道教剑仙信仰。',
    literature: '剑仙信仰：《云笈七签》；剑制 / 青莲三分：洪荒流小说演绎',
    faction: '截教', school: '道统', element: '金', power: 253,
    attrs: { atk: 10, speed: 4 },
    resonance: ['/zhen-bagua', '/zhen-liudao'],
  },
{
    id: 'ruyi',
    name: '三宝玉如意',
    cat: '灵宝', grade: '极品先天灵宝', tier: '极品',
    symbol: '⚘', accent: '#a16207',
    desc: '元始天尊执掌之如意，玉质温润、可定可化，主守御与化解。洪荒流以之为造化青莲一分为三之「元始一份」。',
    origin: '洪荒流设定：三宝玉如意为玉清信物，亦为造化青莲三分之一，源出道教如意法器。',
    literature: '道教法器：《云笈七签》；形制 / 青莲三分：洪荒流小说演绎',
    faction: '玄门', school: '道统', element: '土', power: 259,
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
/* ---- 11/11（二十九）全库扩容 · 主流分级表逐件核查后补入的 15 件有名法宝 ----
 * 四轮网络核查口径：百度文库《洪荒世界修行境界设定》/ 人人文库《洪荒介绍》/
 * 全本小说网《一些法宝及时间设定》给出「极品先天灵宝」五莲清单与「上品先天
 * 灵宝」大表；kknews / 今日头条《封神演义法宝全排行》给出「二品 / 三品」= 中品 /
 * 下品清单；百度百科「洪荒流」「后天法宝」词条给出后天至宝判定。
 * 净世白莲虽为混沌青莲莲子所化，但项目归元体系钦定「四莲」（LOTUS_IDS 恒 4），
 * 故本件只作独立极品素材收录，不加入 LOTUS_IDS / KAITIAN_SOURCE_IDS，不改归元阶梯。
 */
{
    id: 'jingshi',
    name: '十二品净世白莲',
    cat: '灵宝', grade: '极品先天灵宝', tier: '极品',
    symbol: '❈', accent: '#0ea5e9',
    desc: '混沌青莲四莲子之末，白莲十二品、净光照世，端坐其中邪魔不侵、万法难染。',
    origin: '洪荒流「四大莲台」＝功德金莲 / 业火红莲 / 灭世黑莲 / 净世白莲；百度百科「极品先天灵宝」词条、全本小说网《一些法宝及时间设定》五莲清单皆列极品先天灵宝。相传净世白莲出世后无人知其下落、或隐匿于蓬莱，故本库作独立素材收录，不参与钦定四莲归元阶梯。',
    literature: '洪荒流四大莲台设定 · 百度百科「极品先天灵宝」 · 全本小说网《一些法宝及时间设定》；蓬莱隐莲：《洪荒世界顶尖法宝盘点》',
    faction: '天道', school: '道统', element: '水', power: 258,
    attrs: { def: 12, illusion: 6 },
    resonance: ['/zhen-liudao', '/zhen-xumi'],
  },
{
    id: 'hongxiuqiu',
    name: '红绣球',
    cat: '灵宝', grade: '极品先天灵宝', tier: '极品',
    symbol: '✿', accent: '#e11d48',
    desc: '女娲宫粉红绣球，璎珞垂珠、毫光别样；主三界姻缘、立天地人三婚，砸之必中，混元圣人亦吃痛。',
    origin: '《佛本是道》分宝岩遗留、女娲所得；搜狗百科「红绣球（女娲法宝）」明定「洪荒小说体系中，极品先天灵宝，为十大先天灵宝之一」，兼功德圣器。十大先天灵宝清单（流萤写作 / 百度文库）亦必列红绣球，本库据此补齐十大之缺。',
    literature: '《佛本是道》（红绣球） · 搜狗百科「红绣球（女娲法宝）」 · 先天十大灵宝清单；《淮南子·览冥训》女娲',
    faction: '妖族', school: '道统', element: '火', power: 266,
    attrs: { atk: 12, momentum: 6 },
    resonance: ['/zhen-liangyi', '/zhen-jiugong'],
  },
{
    id: 'jieyinzhuang',
    name: '接引宝幢',
    cat: '灵宝', grade: '上品先天灵宝', tier: '上品',
    symbol: '♜', accent: '#c2410c',
    desc: '西方接引道人镇教宝幢，幢展毫光、划破虚空，接引万灵、宁心静气。',
    origin: '360 百科与 kknews「极品先天灵宝」段按圣人归属一股脑罗列接引宝幢，属粗放盘点；带禁制数的主流分级表则列上品——晋江《云中子在洪荒》38 道禁制（上品）、《重生洪荒之佛门三教主》以四十重禁制归「圣人功德圣器」而非极品先天。二十九批次误采前一类口径抬高，三十批次按主流分级表正名为上品先天灵宝。',
    literature: '《云中子在洪荒》法宝等级（38 禁制） · 《重生洪荒之佛门三教主》本书法宝划分 · 360 百科「洪荒先天灵宝」 · kknews《先天灵宝盘点大全》；接引母题：《无量寿经》',
    faction: '佛门', school: '道统', element: '金', power: 151,
    attrs: { def: 10, illusion: 7 },
    resonance: ['/zhen-liudao', '/zhen-weichen'],
  },
{
    id: 'jiazhenchu',
    name: '加持神杵',
    cat: '灵宝', grade: '上品先天灵宝', tier: '上品',
    symbol: '⌁', accent: '#7c3aed',
    desc: '准提道人持杵，可祭起攻敌、可手执降魔，兼聚信念之力，西方教攻伐之重器。',
    origin: '360 百科准提段与 kknews「其他仙圣」段按圣人归属把加持神杵列入极品先天灵宝，但带禁制数的主流分级表一致列上品：《洪荒混元仙君》上品 36–39 禁制、《云中子在洪荒》37 道禁制、《洪荒：入股不亏》明言「加持神杵，只是先天上品灵宝」。三十批次按主流口径正名为上品先天灵宝。',
    literature: '《洪荒混元仙君》法宝分级表 · 《洪荒：入股不亏》 · 《云中子在洪荒》法宝等级 · 360 百科「洪荒先天灵宝」；准提法器母题：《封神演义》西方教',
    faction: '佛门', school: '道统', element: '土', power: 147,
    attrs: { atk: 10, trap: 5 },
    resonance: ['/zhen-liudao', '/zhen-bagua'],
  },
{
    id: 'baoliandeng',
    name: '宝莲灯',
    cat: '灵宝', grade: '上品先天灵宝', tier: '上品',
    symbol: '❂', accent: '#fb7185',
    desc: '四大灵灯之首，灯高九寸、洁白如雪，莲心为芯、蕴七宝妙火，长于防御兼能活死人肉白骨。',
    origin: '宝莲灯出自《八仙得道传》／沉香救母一脉，洪荒流以创世青莲花瓣所化尊为「四大灵灯之首」；百度百科「创世青莲」词条称极品先天灵宝，但带禁制数的主流分级表一致列上品先天灵宝——《洪荒混元仙君》上品 36–39 禁制、百度知道上品清单、《封神长平传》「三大神灯」、《洪荒：入股不亏》「洪荒四灵灯，皆是先天上品灵宝」且「品级在先天上品灵宝中也是最高的」。故取上品档内最高 156，不越 158 理论极限。四莲为莲子、四灯为花瓣，本源不同，仍不进 LOTUS_IDS 归元阶梯。',
    literature: '《洪荒混元仙君》法宝分级表 · 《洪荒：入股不亏》四灵灯 · 百度知道「洪荒的宝物有什么」上品清单 · 顶点《封神长平传》灵宝体系 · 《八仙得道传》宝莲灯原型 · 《封神演义》第六十三回天地人三灯',
    faction: '妖族', school: '道统', element: '火', power: 156,
    attrs: { def: 12, atk: 6 },
    resonance: ['/zhen-liudao', '/zhen-liangyi'],
  },
{
    id: 'lingjiudeng',
    name: '灵柩宫灯',
    cat: '灵宝', grade: '上品先天灵宝', tier: '上品',
    symbol: '☼', accent: '#64748b',
    desc: '天地人三灯之人灯，燃灯道人伴生之宝，幽冥鬼火直通幽冥、显逝者一生过往。',
    origin: '《封神演义》第六十三回「玄都洞八景宫有一盏灯，玉虚宫有一盏灯，灵鹫山有一盏灯」为天地人三灯原型；kknews「其他仙圣」段按圣人归属列极品，但主流分级表一致列上品先天灵宝——《洪荒混元仙君》上品 36–39 禁制、《封神长平传》「三大神灯」、《洪荒青竹道》「二流先天灵宝」、《洪荒：入股不亏》「四灵灯皆是先天上品」；晋江《云中子》更低列中品 35 禁制属异说。三十批次按上品正名。',
    literature: '《洪荒混元仙君》法宝分级表 · 顶点《封神长平传》灵宝体系 · 《洪荒：入股不亏》四灵灯 · 《洪荒青竹道》人物境界和法宝等级 · 《封神演义》第六十三回天地人三灯',
    faction: '佛门', school: '道统', element: '水', power: 144,
    attrs: { illusion: 10, trap: 6 },
    resonance: ['/zhen-liudao', '/zhen-xumi'],
  },
{
    id: 'dingtou',
    name: '钉头七箭书',
    cat: '灵宝', grade: '后天至宝', tier: '后天至宝',
    symbol: '➶', accent: '#be123c',
    desc: '陆压道君之书，扎草人书名、设灯拜礼二十一日，遥取敌魂，赵公明即殒于此术。',
    origin: '《封神演义》陆压以钉头七箭书拜死赵公明；百度文库《洪荒世界修行境界设定》、人人文库《洪荒介绍》、全本小说网《一些法宝及时间设定》三份分级表一致列「后天至宝」。既为术书、由人书符拜礼而成，非开天自然成形，按「后天炼制＝后天」归后天至宝；封神法宝排行另列「二品」属另一套口径，见 GRADE_AUDIT。',
    literature: '《封神演义》（钉头七箭书 / 陆压） · 百度文库《洪荒世界修行境界设定》后天至宝清单 · 国粹网《封神演义法宝大全》',
    faction: '妖族', school: '道统', element: '木', power: 256,
    attrs: { illusion: 12, trap: 8 },
    resonance: ['/zhen-liuhun', '/zhen-qixing'],
  },
{
    id: 'linglongta',
    name: '三十三天玲珑黄金塔',
    cat: '灵宝', grade: '上品先天灵宝', tier: '上品',
    symbol: '♙', accent: '#ca8a04',
    desc: '燃灯授李靖之七宝玲珑塔，塔镇三舍、罩人焚炼，托塔天王由此得名。',
    origin: '《封神演义》燃灯道人赠李靖玲珑塔以制哪吒；百度文库《洪荒世界修行境界设定》与全本小说网《一些法宝及时间设定》「上品先天灵宝」清单皆列「三十三天玲珑黄金塔」。注意与开天功德所凝之「天地玄黄玲珑宝塔」（后天功德至宝）同名异物，不可混为一档。',
    literature: '《封神演义》（玲珑塔 / 李靖） · 百度文库《洪荒世界修行境界设定》上品清单 · 全本小说网《一些法宝及时间设定》',
    faction: '玄门', school: '道统', element: '土', power: 152,
    attrs: { trap: 9, def: 7 },
    resonance: ['/zhen-bagua', '/zhen-jiugong'],
  },
{
    id: 'qiankunchi',
    name: '乾坤尺',
    cat: '灵宝', grade: '上品先天灵宝', tier: '上品',
    symbol: '▭', accent: '#0891b2',
    desc: '燃灯道人之尺，量定乾坤、祭起击人，与二十四颗定海珠同为其随身重宝。',
    origin: '《封神演义》燃灯以乾坤尺击赵公明；百度文库 / 人人文库 / 全本小说网三份「上品先天灵宝」清单均列乾坤尺。与「功德量天尺」不同源：后者为开天玄黄功德所凝、列后天功德至宝。',
    literature: '《封神演义》（乾坤尺 / 燃灯） · 人人文库《洪荒介绍》上品清单 · 国粹网《封神演义法宝大全》',
    faction: '玄门', school: '道统', element: '金', power: 148,
    attrs: { atk: 8, momentum: 5 },
    resonance: ['/zhen-liangyi', '/zhen-wuxing'],
  },
{
    id: 'qingjingping',
    name: '清净琉璃瓶',
    cat: '灵宝', grade: '上品先天灵宝', tier: '上品',
    symbol: '⛲', accent: '#059669',
    desc: '慈航道人之瓶，通体琉璃、内盛三光神水，净化邪术、滋养万物，西岐军中移动医疗之宝。',
    origin: '《封神演义》慈航道人（后为观音）持清净琉璃瓶、杨柳枝；百度文库《洪荒世界修行境界设定》与全本小说网《一些法宝及时间设定》「上品先天灵宝」清单明列「清净琉璃瓶」。部分法器图鉴按「中级后天灵宝」分级，属异说，见 GRADE_AUDIT。',
    literature: '《封神演义》（慈航道人 / 清净琉璃瓶） · 百度文库《洪荒世界修行境界设定》上品清单 · 今日头条《封神十二金仙法器图鉴》',
    faction: '佛门', school: '道统', element: '水', power: 143,
    attrs: { def: 8, illusion: 5 },
    resonance: ['/zhen-liudao', '/zhen-wuxing'],
  },
{
    id: 'hunyuanchui',
    name: '混元锤',
    cat: '灵宝', grade: '中品先天灵宝', tier: '中品',
    symbol: '⚒', accent: '#b45309',
    desc: '火灵圣母 / 乌云仙之小锤，投掷破甲、势沉力猛，封神二代弟子常用之攻坚器。',
    origin: '《封神演义》火灵圣母以混元锤击人、乌云仙亦持同名锤；kknews / 今日头条《封神演义法宝全排行》列「二品级别」（＝中品），国粹网《封神演义法宝大全》录其形制。',
    literature: '《封神演义》（混元锤） · kknews《封神演义法宝全排行》二品清单 · 国粹网《封神演义法宝大全》',
    faction: '截教', school: '道统', element: '金', power: 95,
    attrs: { atk: 8, momentum: 4 },
    resonance: ['/zhen-bagua', '/zhen-leifa'],
  },
{
    id: 'sixiangta',
    name: '四象塔',
    cat: '灵宝', grade: '中品先天灵宝', tier: '中品',
    symbol: '▣', accent: '#7e22ce',
    desc: '金灵圣母四面六层之塔，祭起投掷、镇压四方，取四象方位之力。',
    origin: '《封神演义》金灵圣母持四象塔、龙虎如意；kknews / 今日头条《封神演义法宝全排行》列「二品级别」（＝中品），国粹网《封神演义法宝大全》录其形制。',
    literature: '《封神演义》（四象塔 / 金灵圣母） · kknews《封神演义法宝全排行》二品清单 · 国粹网《封神演义法宝大全》',
    faction: '截教', school: '道统', element: '土', power: 92,
    attrs: { def: 7, trap: 5 },
    resonance: ['/zhen-sixiang', '/zhen-bagua'],
  },
{
    id: 'kaitianzhu',
    name: '开天珠',
    cat: '灵宝', grade: '中品先天灵宝', tier: '中品',
    symbol: '◍', accent: '#0369a1',
    desc: '九龙岛四圣王魔之珠，五色毫光眩目、投掷破敌，为定海神珠之削弱版。',
    origin: '《封神演义》王魔等九龙岛四圣各持开天珠 / 混元宝珠 / 劈地珠；kknews《封神演义法宝全排行》列「二品级别」（＝中品），DigFamily《封神法宝大解析》称「削弱版的定海珠」。',
    literature: '《封神演义》（九龙岛四圣） · kknews《封神演义法宝全排行》二品清单 · DigFamily《封神法宝大解析》',
    faction: '截教', school: '道统', element: '金', power: 89,
    attrs: { atk: 7, speed: 4 },
    resonance: ['/zhen-xingdou', '/zhen-bagua'],
  },
{
    id: 'wuguangshi',
    name: '五光石',
    cat: '灵宝', grade: '下品先天灵宝', tier: '下品',
    symbol: '✧', accent: '#f59e0b',
    desc: '邓婵玉之五色石子，百发百中、专打头脸，力弱而奇，散修暗器之最。',
    origin: '《封神演义》邓婵玉以五光石连打哪吒、黄天化；kknews / 今日头条《封神演义法宝全排行》与 DigFamily《封神法宝大解析》皆列「三品 / 黄阶」（＝下品）。',
    literature: '《封神演义》（五光石 / 邓婵玉） · kknews《封神演义法宝全排行》三品清单 · DigFamily《封神法宝大解析》黄阶',
    faction: '玄门', school: '道统', element: '土', power: 43,
    attrs: { atk: 5, speed: 4 },
    resonance: ['/zhen-bagua', '/zhen-qixing'],
  },
{
    id: 'fengdai',
    name: '风袋',
    cat: '灵宝', grade: '下品先天灵宝', tier: '下品',
    symbol: '〰', accent: '#65a30d',
    desc: '菡芝仙之黑风袋，袋开则黑风削骨、迷目乱阵，专主扰乱而非杀伤。',
    origin: '《封神演义》菡芝仙以风袋助三霄；kknews / 今日头条《封神演义法宝全排行》列「三品级别」（＝下品），国粹网《封神演义法宝大全》录其「放出黑风、削人骨肉」。',
    literature: '《封神演义》（风袋 / 菡芝仙） · kknews《封神演义法宝全排行》三品清单 · 国粹网《封神演义法宝大全》',
    faction: '截教', school: '道统', element: '木', power: 41,
    attrs: { illusion: 5, trap: 4 },
    resonance: ['/zhen-xingdou', '/zhen-liangyi'],
  },
{
    id: 'taiyangzhen',
    name: '太阳神针',
    cat: '灵宝', grade: '下品先天灵宝', tier: '下品',
    symbol: '⟡', accent: '#ea580c',
    desc: '高兰英之太阳神针，针出夺目、专取敌眼，曾连拿三岳与邓婵玉。',
    origin: '《封神演义》高兰英以太阳神针助张奎；kknews / 今日头条《封神演义法宝全排行》列「三品级别」（＝下品），并注明「威力不大、局限性很强，对仙人几无用」，故按下品最轻一档录入。',
    literature: '《封神演义》（太阳神针 / 高兰英） · kknews《封神演义法宝全排行》三品清单 · 国粹网《封神演义法宝大全》',
    faction: '玄门', school: '道统', element: '火', power: 38,
    attrs: { atk: 4, speed: 4 },
    resonance: ['/zhen-qixing', '/zhen-liudao'],
  },
{
    id: 'dunlong',
    name: '遁龙桩',
    cat: '灵宝', grade: '上品后天灵宝', tier: '上品后天',
    symbol: '⌗', accent: '#475569',
    desc: '文殊广法天尊（金吒）之七宝金莲桩，金光自动锁敌、缚其四肢，控场之极。',
    origin: '《封神演义》遁龙桩又名七宝金莲，文殊以之生擒虬首仙；今日头条《封神十二金仙法器图鉴》明定「A 级 · 高级后天灵宝」，属阐教后天祭炼之器。百度文库 / 全本小说网上品先天清单另有一说，按项目「具体人物后天炼制＝后天」铁律归入上品后天灵宝，异说见 GRADE_AUDIT。金刚琢正名后天至宝后，本件补上品后天一档之理论极限锚点（125）。',
    literature: '《封神演义》（遁龙桩 / 七宝金莲） · 今日头条《封神十二金仙法器图鉴》 · 百度文库《洪荒世界修行境界设定》上品清单（异说）',
    faction: '玄门', school: '道统', element: '土', power: 125,
    attrs: { trap: 9, def: 5 },
    resonance: ['/zhen-bagua', '/zhen-liangyi'],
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
  },
  {
    id: 'zuanxinding',
    name: '攒心钉',
    cat: '灵宝', grade: '下品先天灵宝', tier: '下品',
    symbol: '⚝', accent: '#64748b',
    desc: '道德真君之暗器，一发七钉、钉入敌手心足，专破护体神通。',
    origin: '《封神演义》道德真君以攒心钉助杨戬、雷震子破瘟癀阵，钉杀吕岳四徒；洪荒流推为金属下品先天灵宝。',
    literature: '《封神演义》（攒心钉）；形制：洪荒流小说演绎',
    faction: '玄门', school: '道统', element: '金', power: 42,
    attrs: { atk: 8, trap: 4 },
    resonance: ['/zhen-bagua'],
  },
  {
    id: 'lumuzhu',
    name: '戮目珠',
    cat: '灵宝', grade: '下品先天灵宝', tier: '下品',
    symbol: '⊛', accent: '#64748b',
    desc: '彩云仙子之宝，扬手一团光华迷目刺眼，乱敌视界、破其幻守。',
    origin: '《封神演义》彩云仙子以戮目珠伤黄天化、杨戬之目；洪荒流推为火属下品先天灵宝。',
    literature: '《封神演义》（戮目珠）；形制：洪荒流小说演绎',
    faction: '截教', school: '道统', element: '火', power: 39,
    attrs: { atk: 6, illusion: 4 },
    resonance: ['/zhen-liudao'],
  },
  {
    id: 'dingfengzhu',
    name: '定风珠',
    cat: '灵宝', grade: '下品先天灵宝', tier: '下品',
    symbol: '⊕', accent: '#64748b',
    desc: '破风吼阵之宝，珠现则万风平息、风煞不侵，专克诸般风系神通。',
    origin: '《封神演义》风吼阵以风刃伤人，定风珠出则风息阵破；洪荒流推为木属下品先天灵宝。',
    literature: '《封神演义》（风吼阵 / 定风珠）；形制：洪荒流小说演绎',
    faction: '玄门', school: '道统', element: '木', power: 37,
    attrs: { def: 6 },
    resonance: ['/zhen-wuxing'],
  },
  {
    id: 'huntiegun',
    name: '混铁棍',
    cat: '灵宝', grade: '中品先天灵宝', tier: '中品',
    symbol: '⚒', accent: '#0891b2',
    desc: '乌云仙之本命铁棍，棍沉力猛、横扫千军，截教水部护法之重器。',
    origin: '《封神演义》乌云仙（虬首仙）持混铁棍战阐教诸仙；洪荒流推为水属中品先天灵宝，为中品一档之冠。',
    literature: '《封神演义》（乌云仙 / 混铁棍）；形制：洪荒流小说演绎',
    faction: '截教', school: '道统', element: '水', power: 99,
    attrs: { atk: 10, def: 4 },
    resonance: ['/zhen-bagua'],
  },
  {
    id: 'qingyunjian',
    name: '青云剑',
    cat: '灵宝', grade: '中品先天灵宝', tier: '中品',
    symbol: '⚔', accent: '#16a34a',
    desc: '魔家四将之首魔礼青之剑，剑出青云、锋锐无匹，随天王征战。',
    origin: '《封神演义》魔礼青执青云剑、步风火轮；洪荒流推为木属中品先天灵宝。',
    literature: '《封神演义》（魔家四将 / 青云剑）；形制：洪荒流小说演绎',
    faction: '截教', school: '道统', element: '木', power: 94,
    attrs: { atk: 9, momentum: 4 },
    resonance: ['/zhen-liudao'],
  },
  {
    id: 'hunyuanzhushan',
    name: '混元珍珠伞',
    cat: '灵宝', grade: '中品先天灵宝', tier: '中品',
    symbol: '⛱', accent: '#0369a1',
    desc: '魔礼红之宝，伞张则收摄诸般法宝、化敌于无形，魔家天王镇运之器。',
    origin: '《封神演义》魔礼红执混元珍珠伞（混元伞），张开则乾坤暗暗、日月无光、收摄法宝；洪荒流推为水属中品先天灵宝。',
    literature: '《封神演义》（魔家四将 / 混元珍珠伞）；形制：洪荒流小说演绎',
    faction: '截教', school: '道统', element: '水', power: 88,
    attrs: { def: 8, trap: 4 },
    resonance: ['/zhen-bagua'],
  },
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
  { key: 'houtian-zhibao', cat: '灵宝', short: '后天至宝', title: '后天至宝（威同极品先天）', tiers: ['后天至宝'], note: '三清 / 大能后天炼制 · 威力同级、来源不同（极限 299）' },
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

/**
 * 11/11 全库品第核查台账 · 唯一真源
 * ---------------------------------------------------------------------
 * 113 件素材经六轮网络核查逐一比对主流洪荒分级表后，凡「此前误标」或「多源记载互相冲突」者
 * 登记于此：mainstream 写主流品第、alternatives 写异说、reason 写裁定理由、
 * sources 写可核查出处。未登记者表示其品第与主流分级表一致，或属项目推演值。
 * 三十批次（第六轮）新增裁定原则：**带禁制数 / 明确等级表的分级表优先于
 * 「按圣人归属一股脑罗列」的盘点文与单一百科词条**，误采者在 alternatives 留痕。
 * （灵根 / 洞天为地脉战力，与法宝品第不同序，不参与品第裁定）。
 * ⚠️ 台账只作裁定留痕，**不参与任何战力 / 胜负 / 位阶计算**；
 * 由 tests/unit/zhen-war.test.mjs「全库品第核查」逐条钉死，并把 113 件逐档
 * 分布写死——日后任何一件改 grade 都会同时打破分布断言，强制重新核查。
 */
export const GRADE_AUDIT = [
  {
    id: 'fantian', grade: '后天至宝',
    mainstream: ['后天至宝'],
    alternatives: ['极品先天灵宝', '极品后天灵宝'],
    reason: '元始取不周山断壁亲炼成器，成器在后天；主流换算「极品先天灵宝＝后天至宝」，威力同带、来源不同，故只正名、不下调战力。',
    sources: ['百度文库《洪荒世界修行境界设定》', '中文百科《洪荒风行者》', '《重生洪荒之佛门三教主》法宝划分'],
  },
  {
    id: 'jinjiao', grade: '后天至宝',
    mainstream: ['后天至宝'],
    alternatives: ['极品先天灵宝', '灵宝（后天）'],
    reason: '通天取两条先天蛟龙炼化成剪，material 虽先天、成器却在后天；与番天印同按「具体人物后天炼制＝后天」归位。',
    sources: ['百度文库《洪荒世界修行境界设定》', '百度知道「洪荒的宝物有什么」', '爆侃网文《正规的洪荒简介》'],
  },
  {
    id: 'zhansxian', grade: '后天至宝',
    mainstream: ['后天至宝'],
    alternatives: ['应运势先天灵宝', '后天灵宝'],
    reason: '葫芦藤所结之葫经东皇炼制成器、非开天即自然成形；主流分级表列后天至宝，与「灵根所结＝先天」的铁律以「是否经人炼制」区分。',
    sources: ['百度文库《洪荒世界修行境界设定》', '中文百科《洪荒风行者》', '《封神演义》斩仙飞刀'],
  },
  {
    id: 'liuhunfan', grade: '后天至宝',
    mainstream: ['后天至宝'],
    alternatives: ['上品先天灵宝', '先天奇宝'],
    reason: '《封神演义》第八十四回通天教主亲制、书名拜魂，是最明确的「后天炼制」实证，不属任何先天品第。',
    sources: ['百度文库《洪荒世界修行境界设定》', '《封神演义》第八十四回', '百度知道「洪荒的宝物有什么」'],
  },
  {
    id: 'luobao', grade: '极品先天灵宝',
    mainstream: ['上品先天灵宝', '规则先天灵宝（顶级）'],
    alternatives: ['极品先天灵宝'],
    reason: '多源冲突（360 百科 / 百度知道列极品，百度文库 / 顶点 / 《无极曲》列上品）。取「规则类先天灵宝、专克一切飞剑法宝」一说维持极品：其能在专而非全，但品第由所承规则定，且与项目 299 带一致，不因单一清单贸然降级改写战果。',
    sources: ['360 百科「洪荒先天灵宝」', '百度文库《洪荒世界修行境界设定》', '顶点《封神长平传》灵宝体系', '《无极曲》法宝等级'],
  },
  {
    id: 'hunyuan', grade: '极品先天灵宝',
    mainstream: ['极品先天灵宝', '上品先天灵宝'],
    alternatives: ['上品先天灵宝'],
    reason: '《封神演义》九曲黄河阵之宝，常见设定记为「开天辟地混沌之气自然孕育、非人为炼制」；源出先天且未经人物炼制，按项目铁律维持极品，不采「上品」异说。',
    sources: ['百度文库《洪荒世界修行境界设定》', '《封神演义》九曲黄河阵', '《无极曲》法宝等级'],
  },
  {
    id: 'zidian', grade: '极品先天灵宝',
    mainstream: ['极品先天灵宝'],
    alternatives: ['上品先天灵宝'],
    reason: '鸿钧取九霄神雷、混沌神铁铸就而赐通天，属「分宝崖所颁＝先天」；360 百科与百度知道均列极品，故不采《无极曲》上品一说。',
    sources: ['360 百科「洪荒先天灵宝」', '百度知道「洪荒的宝物有什么」', '《封神演义》万仙阵'],
  },
  {
    id: 'jingang', grade: '后天至宝',
    mainstream: ['后天至宝', '后天极品功德灵宝'],
    alternatives: ['上品后天灵宝', '上品先天灵宝'],
    reason: '11/11（二十八）时以「照搬后天至宝会与后天三档 ×80% 标尺冲突」为由压在上品后天 125；本批次四轮核查发现百度百科「洪荒流」词条明定「金刚琢：法宝品级为后天至宝」，且项目已补齐「后天至宝＝极品先天同带、不属后天三档」这一独立档位，原冲突理由已消失。按「老君后天炼制＝后天」铁律正名，战力由 125 升至 262；epoch-danqi 因此由平转 A，属品第正名的预期后果，已在基线重钉时说明。',
    sources: ['百度百科「洪荒流」词条', 'QQ 阅读《洪荒法宝：金刚琢》', '百度文库《洪荒世界修行境界设定》', '《西游记》金刚琢'],
  },
  {
    id: 'jiulong', grade: '中品后天灵宝',
    mainstream: ['上品先天灵宝'],
    alternatives: ['中品后天灵宝'],
    reason: '太乙真人炼制、哪吒用以炼杀石矶，成器在后天；主流清单列为上品先天是「以威力追平」而非「以来源定品」，按项目铁律归入后天中品。',
    sources: ['百度文库《洪荒世界修行境界设定》', '《封神演义》九龙神火罩', '《重生洪荒之佛门三教主》法宝划分'],
  },
  {
    id: 'dashen', grade: '中品先天灵宝',
    mainstream: ['上品先天灵宝'],
    alternatives: ['中品先天灵宝'],
    reason: '封神榜配套之器，专打榜上有名之人，属「专能」而非「全能」；按《佛门三教主》十二金仙法器一档取中品，与阴阳镜等同序。',
    sources: ['百度文库《洪荒世界修行境界设定》', '《重生洪荒之佛门三教主》法宝划分', '《封神演义》打神鞭'],
  },
  {
    id: 'yinyangjing', grade: '中品先天灵宝',
    mainstream: ['中品先天灵宝', '上品先天灵宝'],
    alternatives: ['后天至宝'],
    reason: '赤精子本命法器，《无极曲》列中品、百度文库列上品、《洪荒风行者》列后天至宝，三源互冲；按「十二金仙法器＝专能中品」定档，避免与番天印一类后天至宝同带。',
    sources: ['《无极曲》法宝等级', '百度文库《洪荒世界修行境界设定》', '中文百科《洪荒风行者》'],
  },
  {
    id: 'qingyunjian', grade: '中品先天灵宝',
    mainstream: ['中品先天灵宝'],
    alternatives: ['上品先天灵宝'],
    reason: '魔家四将法器，12 件补库时按「专能」收中品；主流清单上 / 中品并见，取与打神鞭、阴阳镜一致的十二金仙法器档。',
    sources: ['百度文库《洪荒世界修行境界设定》', '《重生洪荒之佛门三教主》法宝划分', '《封神演义》魔家四将'],
  },
  {
    id: 'zhaoyaojian', grade: '中品先天灵宝',
    mainstream: ['上品先天灵宝'],
    alternatives: ['中品先天灵宝'],
    reason: '云中子照妖之鉴，能照形而不能诛，属专能法器；与青云剑、打神鞭同档，不因「上品」单一清单上调。',
    sources: ['百度文库《洪荒世界修行境界设定》', '《封神演义》照妖鉴', '《重生洪荒之佛门三教主》法宝划分'],
  },
  {
    id: 'dingfengzhu', grade: '下品先天灵宝',
    mainstream: ['下品先天灵宝', '中品先天灵宝'],
    alternatives: ['上品先天灵宝'],
    reason: '《无极曲》《佛门三教主》均列下品，百度知道列中品、百度文库列上品；取两源下品，与项目「下品 45 带」一致，且不与五灵珠之上品带交叠。',
    sources: ['《无极曲》法宝等级', '《重生洪荒之佛门三教主》法宝划分', '百度知道「洪荒的宝物有什么」'],
  },
  /* ---- 11/11（二十九）扩容 15 件：逐件写明主流记载 / 异说 / 裁定 / 出处 ---- */
  {
    id: 'jingshi', grade: '极品先天灵宝',
    mainstream: ['极品先天灵宝', '四大莲台之一'],
    alternatives: ['不入项目钦定归元四莲', '净世青莲（部分小说异名）'],
    reason: '混沌青莲莲子所化，百度百科「极品先天灵宝」词条与全本小说网五莲清单均列极品；部分设定更称「极品中的极品」。项目归元体系钦定四莲（造化 / 功德 / 业火 / 灭世），故本件只作独立极品素材，不进 LOTUS_IDS 与开天一源集合，以免改写四莲＋五旗的花叶重凝阶梯。',
    sources: ['百度百科「极品先天灵宝」', '全本小说网《一些法宝及时间设定》五莲清单', '百度文库《洪荒世界修行境界设定》', '今日头条《洪荒世界顶尖法宝盘点》'],
  },
  {
    id: 'hongxiuqiu', grade: '极品先天灵宝',
    mainstream: ['极品先天灵宝', '先天十大灵宝之一'],
    alternatives: ['先天之宝（搜狗百科等级栏）', '功德圣器（非独立品第）'],
    reason: '搜狗百科明定「洪荒小说体系中，极品先天灵宝，为十大先天灵宝之一」，且各版先天十大灵宝清单必列红绣球；本库已有五旗、莲台、七宝妙树、山河社稷图、河图洛书、天书、地书、冥书，唯缺此件，本批次补齐十大。',
    sources: ['搜狗百科「红绣球（女娲法宝）」', '《佛本是道》', '流萤写作《先天灵宝名录与等级》十大灵宝清单'],
  },
  {
    id: 'jieyinzhuang', grade: '上品先天灵宝',
    mainstream: ['上品先天灵宝（38 道禁制）', '圣人功德圣器（另一套口径）'],
    alternatives: ['极品先天灵宝（360 百科 / kknews 按圣人归属粗放罗列，二十九批次误采）', '极品先天灵宝（全本小说网清单）'],
    reason: '二十九批次据 360 百科、kknews「极品先天灵宝」段把接引宝幢抬进极品；三十批次多轮核查发现这两处是按圣人归属一股脑罗列、不分禁制数，口径不严。带禁制数的主流分级表一致列上品：晋江《云中子在洪荒》38 道禁制属上品段，《重生洪荒之佛门三教主》以四十重禁制归「圣人功德圣器」而非极品先天。按上品正名，与加持神杵同为西方二圣之上品镇教器。',
    sources: ['《云中子在洪荒》法宝等级（38 禁制）', '《重生洪荒之佛门三教主》本书法宝划分', '360 百科「洪荒先天灵宝」（误采留痕）', 'kknews《先天灵宝盘点大全》（误采留痕）'],
  },
  {
    id: 'jiazhenchu', grade: '上品先天灵宝',
    mainstream: ['上品先天灵宝（36–39 / 37 道禁制）'],
    alternatives: ['极品先天灵宝（360 百科 / kknews 粗放罗列，二十九批次误采）', '中品先天灵宝（个别低配异说）'],
    reason: '《洪荒混元仙君》把加持神杵明列「上品先天灵宝 36–39 层禁制」，《云中子在洪荒》列 37 道禁制，《洪荒：入股不亏》更直书「加持神杵，只是先天上品灵宝」；三源互证，远比按圣人归属罗列极品的盘点文可靠。二十九批次误采后者，三十批次正名为上品先天灵宝。',
    sources: ['《洪荒混元仙君》法宝分级表', '《洪荒：入股不亏》西方二圣段', '《云中子在洪荒》法宝等级（37 禁制）', '360 百科「洪荒先天灵宝」（误采留痕）'],
  },
  {
    id: 'dingtou', grade: '后天至宝',
    mainstream: ['后天至宝'],
    alternatives: ['封神二品法宝', '第四等（另一等级划分）'],
    reason: '百度文库《洪荒世界修行境界设定》、人人文库《洪荒介绍》、全本小说网三份分级表一致把钉头七箭书列入「后天至宝」；kknews 按《封神演义》法宝威力另列「二品」，与洪荒流品第换算不是同一套口径。术书由陆压书符拜礼而成，非开天自然成形，按项目铁律归后天至宝。',
    sources: ['百度文库《洪荒世界修行境界设定》后天至宝清单', '人人文库《洪荒介绍》', '全本小说网《一些法宝及时间设定》', '《封神演义》陆压钉头七箭书'],
  },
  {
    id: 'linglongta', grade: '上品先天灵宝',
    mainstream: ['上品先天灵宝'],
    alternatives: ['第四等（另一等级划分）', '与天地玄黄玲珑宝塔同名混淆'],
    reason: '百度文库 / 人人文库 / 全本小说网三份「上品先天灵宝」清单均列三十三天玲珑黄金塔；另一套「第一等～第五等」划分把它摆在第四等，属不同标尺。必须与开天功德所凝、列后天功德至宝的天地玄黄玲珑宝塔区分，二者同名异物。',
    sources: ['百度文库《洪荒世界修行境界设定》上品清单', '人人文库《洪荒介绍》', '全本小说网《一些法宝及时间设定》', '《封神演义》燃灯赠塔'],
  },
  {
    id: 'qiankunchi', grade: '上品先天灵宝',
    mainstream: ['上品先天灵宝'],
    alternatives: ['第四等（另一等级划分）', '与功德量天尺同名混淆'],
    reason: '三份主流上品清单皆列乾坤尺，属燃灯道人随身重宝；另一等级划分列第四等属异说。与开天玄黄功德所凝、列后天功德至宝的「功德量天尺」不同源，不可合并或误升。',
    sources: ['百度文库《洪荒世界修行境界设定》上品清单', '人人文库《洪荒介绍》', '国粹网《封神演义法宝大全》'],
  },
  {
    id: 'qingjingping', grade: '上品先天灵宝',
    mainstream: ['上品先天灵宝'],
    alternatives: ['中级后天灵宝（十二金仙法器图鉴）'],
    reason: '百度文库与全本小说网上品清单明列清净琉璃瓶；今日头条《封神十二金仙法器图鉴》按「B 级 · 中级后天灵宝」另分，是「以威力与用途分档」而非「以来源定品」。项目按主流分级表取上品先天，与慈航道人三光神水之宝的定位一致。',
    sources: ['百度文库《洪荒世界修行境界设定》上品清单', '全本小说网《一些法宝及时间设定》', '今日头条《封神十二金仙法器图鉴》'],
  },
  {
    id: 'hunyuanchui', grade: '中品先天灵宝',
    mainstream: ['二品级别（＝中品）', '中品先天灵宝'],
    alternatives: ['第三等（另一等级划分）'],
    reason: 'kknews / 今日头条《封神演义法宝全排行》把混元锤列入「二品级别」，并注明「二品是二代弟子主要法器」，对应项目中品；另一套五等划分列第三等属不同标尺。按项目「二品＝中品」口径定 95，落在 99 带内。',
    sources: ['kknews《封神演义法宝全排行》', '今日头条《封神演义法宝全排行》', '国粹网《封神演义法宝大全》'],
  },
  {
    id: 'sixiangta', grade: '中品先天灵宝',
    mainstream: ['二品级别（＝中品）'],
    alternatives: ['上品先天灵宝（部分上品清单并见）'],
    reason: '《封神法宝全排行》二品清单列四象塔，属金灵圣母投掷之器；百度文库上品清单同时收「四象塔」，多源互冲。取「二代弟子攻伐法器」的二品口径定中品，避免把专能投掷器抬进 158 带。',
    sources: ['kknews《封神演义法宝全排行》二品清单', '国粹网《封神演义法宝大全》', '百度文库《洪荒世界修行境界设定》上品清单'],
  },
  {
    id: 'kaitianzhu', grade: '中品先天灵宝',
    mainstream: ['二品级别（＝中品）'],
    alternatives: ['上品先天灵宝（清单并见）', '与定海神珠同源之削弱版'],
    reason: '九龙岛四圣开天珠列《封神法宝全排行》二品，DigFamily 称其为「削弱版的定海珠」；既已明确弱于定海珠（项目极品带），自不应抬到上品。按二品＝中品定 89，与混元锤、四象塔同档。',
    sources: ['kknews《封神演义法宝全排行》二品清单', 'DigFamily《封神法宝大解析》', '《封神演义》九龙岛四圣'],
  },
  {
    id: 'wuguangshi', grade: '下品先天灵宝',
    mainstream: ['三品级别（＝下品）', '黄阶'],
    alternatives: ['仅列「灵宝」最低一等（洪荒青竹道）'],
    reason: '《封神演义法宝全排行》三品清单与 DigFamily 黄阶清单同列五光石，且明言「散修与特殊武将所用、威力不大」，对应项目下品 45 带；《洪荒青竹道》只写「灵宝：五光石等」属更粗的分法。',
    sources: ['kknews《封神演义法宝全排行》三品清单', 'DigFamily《封神法宝大解析》黄阶', '《洪荒青竹道》人物境界和法宝等级'],
  },
  {
    id: 'fengdai', grade: '下品先天灵宝',
    mainstream: ['三品级别（＝下品）', '三流先天灵宝'],
    alternatives: ['黄阶（另一分级名目）'],
    reason: '风袋既列《封神演义法宝全排行》三品，又列《洪荒青竹道》「三流先天灵宝（戳目珠 / 风袋 / 缚龙索 / 劈地珠）」，两源互证；专主扰乱而非攻伐，与项目下品档定位一致。',
    sources: ['kknews《封神演义法宝全排行》三品清单', '《洪荒青竹道》法宝等级', '国粹网《封神演义法宝大全》'],
  },
  {
    id: 'taiyangzhen', grade: '下品先天灵宝',
    mainstream: ['三品级别（＝下品）'],
    alternatives: ['黄阶（另一分级名目）'],
    reason: '《封神演义法宝全排行》三品清单列太阳神针，并特别注明「威力不大、局限性很强，对上仙人级别几乎没有用」，是下品档最典型的专能暗器；不因个别战绩（连拿三岳、邓婵玉）越档。',
    sources: ['kknews《封神演义法宝全排行》三品清单', '国粹网《封神演义法宝大全》', '《封神演义》高兰英'],
  },
  {
    id: 'dunlong', grade: '上品后天灵宝',
    mainstream: ['上品先天灵宝', '高级后天灵宝（A 级）'],
    alternatives: ['二品级别（＝中品）', '上品后天灵宝（项目裁定）'],
    reason: '百度文库 / 全本小说网上品清单列遁龙桩，今日头条《封神十二金仙法器图鉴》却明定「A 级 · 高级后天灵宝」，kknews 又列二品，三源互冲。按项目「具体人物后天祭炼成器＝后天」铁律取后天序列，且金刚琢正名后天至宝后上品后天档不可为空，本件以 125 补该档理论极限锚点。',
    sources: ['今日头条《封神十二金仙法器图鉴》', '百度文库《洪荒世界修行境界设定》上品清单', 'kknews《封神演义法宝全排行》二品清单', '《封神演义》遁龙桩 / 七宝金莲'],
  },
  /* ---- 第五轮补入、第三十批次品第正名：四大灵灯 ---- */
  {
    id: 'baoliandeng', grade: '上品先天灵宝',
    mainstream: ['上品先天灵宝（36–39 道禁制）', '四大灵灯之首 · 上品中品级最高'],
    alternatives: ['极品先天灵宝（百度百科「创世青莲」单一词条，二十九批次误采）', '中品先天灵宝（《云中子在洪荒》35 禁制）', '二流先天灵宝（《洪荒青竹道》）'],
    reason: '二十九批次仅凭百度百科「创世青莲」一句「极品先天灵宝」把宝莲灯抬进极品；三十批次五源交叉核查，带禁制数的主流分级表一致列上品：《洪荒混元仙君》上品 36–39 禁制、百度知道上品清单、顶点《封神长平传》「三大神灯」、《洪荒：入股不亏》「洪荒四灵灯，皆是先天上品灵宝」且明言「品级在先天上品灵宝中也是最高的」。「四大灵灯之首」只是灯系内部之最，非极品档之最；故取上品档内最高 156。本件为创世青莲**花瓣**所化，与四座莲台（莲子）本源不同，仍不进 LOTUS_IDS。',
    sources: ['《洪荒混元仙君》法宝分级表', '《洪荒：入股不亏》四灵灯', '百度知道「洪荒的宝物有什么」上品清单', '顶点《封神长平传》灵宝体系', '《八仙得道传》宝莲灯原型', '《封神演义》第六十三回天地人三灯'],
  },
  {
    id: 'lingjiudeng', grade: '上品先天灵宝',
    mainstream: ['上品先天灵宝（36–39 道禁制）', '天地人三灯之人灯 / 三大神灯之一'],
    alternatives: ['极品先天灵宝（kknews 按圣人归属粗放罗列，二十九批次误采）', '中品先天灵宝（《云中子在洪荒》35 禁制）', '二流先天灵宝（《洪荒青竹道》）'],
    reason: 'kknews「其他仙圣」段按圣人归属把灵柩灯列入极品，同样属不分禁制数的粗放盘点；主流分级表一致列上品：《洪荒混元仙君》上品 36–39 禁制、顶点《封神长平传》「三大神灯：宝莲灯、灵鹫宫灯、八景宫灯」、《洪荒：入股不亏》「四灵灯皆是先天上品」，《洪荒青竹道》列「二流」亦低于极品。《封神演义》第六十三回为天地人三灯原型，晋江《云中子》列中品 35 禁制属更低异说。三十批次按上品正名。',
    sources: ['《洪荒混元仙君》法宝分级表', '顶点《封神长平传》灵宝体系', '《洪荒：入股不亏》四灵灯', '《洪荒青竹道》人物境界和法宝等级', '《封神演义》第六十三回天地人三灯'],
  },
]
