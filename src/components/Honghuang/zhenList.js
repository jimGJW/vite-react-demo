/* =====================================================================
   阵法总览清单（共享常量 · 唯一真源）
   ---------------------------------------------------------------------
   二十四阵的路由、符号、中文名、强调色、分组，阵法级档案（起源 / 使用功能 /
   文献记载），阵法级表征（attrs：攻伐 / 守御 / 困锁 / 幻化 / 变化 / 气势，
   0–100，属**推演表征**而非史实战力），克制关系（restrains：小说主流克制），
   以及洪荒战场用的本源字段（school 本源流派 / element 五行 / scale 规模品级 /
   faction 阵营），和总览页入口卡简介（desc），全部集中在此。

   顺序即「数术序列一元 → 九宫」九阵（group: 'sequence'），洪荒流名阵
   十三阵（group: 'honghuang'，战场专用、无独立页；11/07 补九霄雷罚 / 须弥芥子），
   后接洪荒招牌二阵（group: 'novel'）。共 24 座。

   诚实分层（沿用本项目规矩）：
   - 古籍可核：先秦两汉唐宋经典原文，列于「文献记载」
   - 小说演绎：周天星斗 / 十二都天为洪荒流设定，已明确标注
   - attrs / 战场推演为**趣味模拟（推演设定）**，判定逻辑则以「古代文献 + 洪荒
     小说主流观念」为根基（见 zhenWar-data.js 的 relation 体系），不宣称某阵
     真实强于某阵。
   ===================================================================== */

/**
 * 本源流派（文献 / 小说归类）：用于判定阵法间「同源相生 / 异源相争」关系。
 *  易道：源出《周易》太极阴阳、黄老
 *  数术：洛书九宫、天文星占、遁甲
 *  兵家：实战阵法（诸葛亮八阵、戚继光三才等）
 *  佛家：佛教六道轮回宇宙观
 *  妖族：洪荒流妖族（周天星斗）
 *  巫族：洪荒流巫族（十二都天）
 * 易道 / 数术 / 兵家 三者皆出《易》与黄老、数术体系，归为「道统一脉」，可相生相融。
 */
const SCHOOL = {
  YIDAO: '易道',
  SHUSHU: '数术',
  BINGJIA: '兵家',
  FOJIA: '佛家',
  YAOZU: '妖族',
  WUZU: '巫族',
}

/**
 * 阵法清单：二十四阵全部入口与阵法级档案。
 * element 五行：单五行取《尚书·洪范》；五行俱全者记「全」（两仪 / 四象 /
 * 五行 / 六道 / 八卦），「全」不参与相克、却与任何单五行之宝相性相合
 * （见 zhenWar-data.js 的 treasureFit），避免「数术阵无五行 → 生克与适配全失效」。
 * faction 阵营一律显式写出，供合成契 / 互斥共融与压阵判定取用。
 * @type {Array<{
 *   to: string, symbol: string, title: string, desc: string, accent: string,
 *   group: 'sequence'|'honghuang'|'novel',
 *   origin: string, usage: string, literature: string,
 *   attrs: {atk:number,def:number,trap:number,illusion:number,speed:number,momentum:number},
 *   restrains: string[],
 *   school: string, element: '金'|'木'|'水'|'火'|'土'|'全', faction: string, scale: number
 * }>}
 */
export const ZHEN_LIST = [
  {
    to: '/zhen-yiyuan',
    symbol: '◉',
    title: '一元阵',
    desc: '数术之始。太一为北极高名、天地之心，太极为易学未分之态，一炁未分而万化已伏。',
    accent: '#a78bfa',
    group: 'sequence',
    origin:
      '数术序列之始。「一」为气之未分：《老子》第四十二章「道生一，一生二，二生三，三生万物」；《易·系辞上》「易有太极，是生两仪」；《淮南子·天文训》以「太一」为北辰之神、天地之心。太一与太极二名，实同指未分之元气。',
    usage:
      '道家与易学的宇宙生成论起点，象征万物未判之统体。后世内丹「守一」、道教斋醮「存思太一」、风水「一元运」皆以之为枢机；阵法中为独尊居中之位。',
    literature: '《老子》第四十二章 · 《周易·系辞上》 · 《淮南子·天文训》 · 《庄子·大宗师》 · 《吕氏春秋·仲夏纪》',
    attrs: { atk: 40, def: 90, trap: 30, illusion: 70, speed: 20, momentum: 95 },
    restrains: [],
    // element 依据：《尚书·洪范》「一曰水」，太一北辰属水；一元为水德之始
    school: SCHOOL.YIDAO, element: '水', faction: '玄门', scale: 2,
  },
  {
    to: '/zhen-liangyi',
    symbol: '☯',
    title: '两仪阵',
    desc: '《易·系辞》「是生两仪」：阴阳分判，天地日月、刚柔动静皆由此出。',
    accent: '#818cf8',
    group: 'sequence',
    origin:
      '《易·系辞上》「易有太极，是生两仪，两仪生四象，四象生八卦」；《说卦传》「立天之道曰阴与阳」。阴阳二分自此为华夏思维的基本对偶范式。',
    usage:
      '阴阳配天地、日月、刚柔、动静、奇正，是易学、中医、历法、兵法共用的底层框架。阵法中分明暗二权、雌雄两仪，主辅相生。',
    literature: '《周易·系辞上》 · 《周易·说卦传》 · 《黄帝内经·阴阳应象大论》 · 《老子》第二章',
    attrs: { atk: 55, def: 65, trap: 50, illusion: 60, speed: 70, momentum: 60 },
    restrains: [],
    // element 依据：阴阳兼摄，五行未分，故为「全」
    school: SCHOOL.YIDAO, element: '全', faction: '玄门', scale: 2,
  },
  {
    to: '/zhen-sancai',
    symbol: '△',
    title: '三才阵',
    desc: '天尊地卑而人居其间，一卦六爻兼三才而两之；阵以天地为势、以人为枢。',
    accent: '#34d399',
    group: 'sequence',
    origin:
      '《易·说卦传》「立天之道曰阴与阳，立地之道曰柔与刚，立人之道曰仁与义」；《礼记·中庸》「可以与天地参」。天、地、人三才并列，为儒道共许的宇宙三分法。',
    usage:
      '三才范式用于兵法（天时·地利·人和，《孙子》）、中医（天地人三才诊）、风水与棋势。明代戚继光《纪效新书》亦以「三才阵」为伍卒分合之实战布阵。',
    literature: '《周易·说卦传》 · 《礼记·中庸》 · 《孙子兵法·计篇》 · 《纪效新书》（戚继光）',
    attrs: { atk: 60, def: 70, trap: 55, illusion: 45, speed: 55, momentum: 65 },
    restrains: ['/zhen-liangyi'],
    // element 依据：人居天地之中，中央土为三才之枢
    school: SCHOOL.BINGJIA, element: '土', faction: '玄门', scale: 2,
  },
  {
    to: '/zhen-sixiang',
    symbol: '✧',
    title: '四象阵',
    desc: '易家言太阳少阳少阴太阴，天家言苍龙朱雀白虎玄武；本阵取后天四正方位。',
    accent: '#22d3ee',
    group: 'sequence',
    origin:
      '四象（青龙·白虎·朱雀·玄武）源自先秦星官：二十八宿依四宫分属四象，《礼记·曲礼》已列「前朱鸟而后玄武，左青龙而右白虎」；《史记·天官书》《淮南子·天文训》详载。',
    usage:
      '四象主方位分野、星占、军事旗帜与营垒布防（四兽旗）、风水四灵、道教护法。阵法中为四方镇位，主守四隅。',
    literature: '《礼记·曲礼上》 · 《史记·天官书》 · 《淮南子·天文训》 · 《云笈七签》',
    attrs: { atk: 65, def: 75, trap: 60, illusion: 50, speed: 60, momentum: 70 },
    restrains: ['/zhen-yiyuan'],
    // element 依据：苍龙木 / 朱雀火 / 白虎金 / 玄武水，中央土统之，五行俱全
    school: SCHOOL.YIDAO, element: '全', faction: '玄门', scale: 3,
  },
  {
    to: '/zhen-wuxing',
    symbol: '⬡',
    title: '五行阵',
    desc: '五元素按相生序排成五边形，隔一连线即五角星（相克环）；五气朝元归太极。',
    accent: '#fb923c',
    group: 'sequence',
    origin:
      '《尚书·洪范》「五行：一曰水，二曰火，三曰木，四曰金，五曰土」为最早系统表述；《左传》《礼记·月令》敷演其生克与四时配属。',
    usage:
      '五行生克（相生相克）为中医、历法、风水、命理、兵法共用的配属逻辑。戚继光《纪效新书》以「五行阵」为伍卒变阵之一；阵法中五方五权、环生环克。',
    literature: '《尚书·洪范》 · 《礼记·月令》 · 《黄帝内经·素问》 · 《春秋繁露·五行之义》',
    attrs: { atk: 70, def: 70, trap: 65, illusion: 55, speed: 65, momentum: 70 },
    restrains: ['/zhen-bagua'],
    school: SCHOOL.SHUSHU, element: '全', faction: '玄门', scale: 3,
  },
  {
    to: '/zhen-liudao',
    symbol: '☸',
    title: '六道阵',
    desc: '佛典六道：前三为天、人、阿修罗三善道，后三为畜生、饿鬼、地狱三恶道，中心轮转。',
    accent: '#c084fc',
    group: 'sequence',
    origin:
      '六道（天·人·阿修罗·畜生·饿鬼·地狱）为佛教轮回说的基本框架，见于《杂阿含经》《大智度论》《瑜伽师地论》等，以业力因果分众生趣向。',
    usage:
      '本为宗教哲学之宇宙分层，非实战阵法。后世小说与游戏（如「六道轮回阵」）借其名设阵，喻六趣往复、困锁心神。本阵沿用其名以演六位循环。',
    literature: '《杂阿含经》 · 《大智度论》 · 《瑜伽师地论》 · （小说取用：六道轮回阵）',
    attrs: { atk: 50, def: 60, trap: 90, illusion: 85, speed: 40, momentum: 55 },
    restrains: ['/zhen-sancai'],
    // element 依据：六道通三界、摄诸趣，不偏一行
    school: SCHOOL.FOJIA, element: '全', faction: '佛门', scale: 4,
  },
  {
    to: '/zhen-qixing',
    symbol: '✶',
    title: '七星阵',
    desc: '《天官书》称「日、月五星」，五星依五行相生相接：金生水、水生木、木生火、火生土、土生金。',
    accent: '#fbbf24',
    group: 'sequence',
    origin:
      '七星即北斗（天枢·天璇·天玑·天权·玉衡·开阳·摇光）。《史记·天官书》「斗为帝车，运于中央，临制四乡」；《鹖冠子·环流》「斗柄东指，天下皆春」。',
    usage:
      '北斗自古主辨向、定时、建历，亦为道教「北斗延生」信仰与风水「七星打劫」之核。军事以北斗旗为号；阵法中七位环斗，主枢机运转。',
    literature: '《史记·天官书》 · 《鹖冠子·环流》 · 《抱朴子内篇》 · 《云笈七签》',
    attrs: { atk: 60, def: 55, trap: 50, illusion: 40, speed: 80, momentum: 65 },
    restrains: ['/zhen-sixiang'],
    school: SCHOOL.SHUSHU, element: '水', faction: '玄门', scale: 3,
  },
  {
    to: '/zhen-bagua',
    symbol: '☷',
    title: '八卦阵',
    desc: '八纯卦按《说卦》后天方位环布，中心太极；点亮八卦触发「八卦成列」。',
    accent: '#60a5fa',
    group: 'sequence',
    origin:
      '八卦源于《周易》八经卦；而以八卦布阵的「八阵图」实有军事传承——《三国志·诸葛亮传》注引「八阵图」；杜甫有《八阵图》诗；李靖《唐太宗李卫公问对》论八阵之变。',
    usage:
      '真实军事阵法（诸葛亮八阵图，可休、生、伤、杜诸门变化）；亦为易学、奇门遁甲、风水（八宅）之基本图式。阵法中八位环绕、奇正相生。',
    literature: '《周易》 · 《三国志·诸葛亮传》注 · 杜甫《八阵图》 · 《唐太宗李卫公问对》',
    attrs: { atk: 65, def: 80, trap: 85, illusion: 80, speed: 65, momentum: 75 },
    restrains: ['/zhen-liudao'],
    // element 依据：乾兑金 / 坤艮土 / 震巽木 / 坎水 / 离火，八卦五行俱全
    school: SCHOOL.YIDAO, element: '全', faction: '玄门', scale: 4,
  },
  {
    to: '/zhen-jiugong',
    symbol: '▦',
    title: '九宫阵',
    desc: '三阶洛书幻方，横竖斜八条线各十五；九宫数与卦位可核，八门八风后世术数。',
    accent: '#2dd4bf',
    group: 'sequence',
    origin:
      '九宫本于洛书「戴九履一，左三右七，二四为肩，六八为足，五居中央」之数；《易·系辞上》「河出图，洛出书，圣人则之」；《黄帝内经·九宫八风》已用九宫配八方风。',
    usage:
      '九宫为太乙、奇门遁甲、六壬等术数之盘基，亦用于风水（九宫飞星）与棋枰（九宫）。阵法中九位按洛书数布，中宫统御八方。',
    literature: '《易·系辞上》 · 《黄帝内经·九宫八风篇》 · 《抱朴子》 · 《烟波钓叟歌》（遁甲）',
    attrs: { atk: 60, def: 85, trap: 75, illusion: 60, speed: 55, momentum: 70 },
    restrains: ['/zhen-qixing'],
    school: SCHOOL.SHUSHU, element: '土', faction: '玄门', scale: 3,
  },
  {
    to: '/zhen-xingdou',
    symbol: '✦',
    title: '周天星斗大阵',
    desc: '内盘 365 星，按《汉书·律历志》汉制二十八宿宿度布算，日月绕眼、河图洛书镇眼。',
    accent: '#e879f9',
    group: 'novel',
    origin:
      '洪荒流小说设定（托名帝俊、东皇太一），以周天三百六十五星为基、日月为二主星、河图洛书镇眼布成笼罩天地之大阵。其星官骨架本于真实天文：二十八宿宿度见《汉书·律历志》，星官体系见《步天歌》。',
    usage:
      '小说中妖族用来「上抵三十三天，下镇十八层地狱」、困锁圣人的顶级杀阵。本项目以《汉书·律历志》汉制二十八宿宿度真实还原星盘（365 星，各宿弧长与宿度成正比），非均分装饰圈。',
    literature:
      '星官骨架：《汉书·律历志》二十八宿宿度 · 《步天歌》 · 道教星斗崇拜；大阵形制：洪荒流小说演绎（《佛本是道》等）',
    attrs: { atk: 98, def: 90, trap: 80, illusion: 70, speed: 75, momentum: 99 },
    restrains: ['/zhen-yiyuan', '/zhen-liangyi', '/zhen-jiugong'],
    school: SCHOOL.YAOZU, element: '金', faction: '妖族', scale: 5,
  },
  /* ==================== 洪荒名阵（战场专用 · 无独立演武页） ====================
     以下十阵为封神 / 洪荒流小说常见阵型，仅作为「洪荒战场」素材参与融合与对比，
     不设独立页面路由；总览页以「名阵谱」列出并统一指向 /zhen-war。
     faction 用于灵宝「合成契 / 互斥共融」判定（见 zhenWar-data.js）。          */
  {
    to: '/zhen-zhuxian',
    symbol: '⚔',
    title: '诛仙剑阵',
    desc: '通天教主以诛仙·戮仙·陷仙·绝仙四剑配诛仙阵图布于界牌关，洪荒流推为天道第一杀阵，非四圣齐临不可破。',
    accent: '#be123c',
    group: 'honghuang', faction: '截教',
    origin:
      '《封神演义》第七十三回起「诛仙阵」：通天教主摆阵于界牌关，老子、元始、接引、准提四圣会破。洪荒流以四剑为先天灵宝、阵图为阵眼，推为杀伐第一阵。',
    usage: '四剑分镇四门（诛仙、戮仙、陷仙、绝仙），阵中雷火交作、剑气削顶上三花；小说中专为「圣人以下皆斩」的绝地。',
    literature: '《封神演义》（界牌关诛仙阵）；「天道第一杀阵」品第：洪荒流小说演绎',
    attrs: { atk: 99, def: 70, trap: 92, illusion: 45, speed: 75, momentum: 95 },
    restrains: ['/zhen-wanxian'],
    school: SCHOOL.SHUSHU, element: '金', scale: 5,
  },
  {
    to: '/zhen-wanxian',
    symbol: '☰',
    title: '万仙大阵',
    desc: '通天教主聚截教万仙朝宗，阵中三山五岳、四海八方之仙各按方位，为封神终局之阵。',
    accent: '#b91c1c',
    group: 'honghuang', faction: '截教',
    origin: '《封神演义》第八十二回「万仙阵」：通天教主尽起截教门人，摆万仙阵与阐教、西方二圣决战。',
    usage: '以人数与阵位铺陈取胜，万仙各执一法宝、共成一局；小说中因门人各异、心志不齐，终被四圣与三大士破去。',
    literature: '《封神演义》（万仙阵）；阵图品第：洪荒流小说演绎',
    attrs: { atk: 88, def: 88, trap: 78, illusion: 60, speed: 62, momentum: 98 },
    restrains: [],
    school: SCHOOL.BINGJIA, element: '土', scale: 5,
  },
  {
    to: '/zhen-weichen',
    symbol: '❂',
    title: '两仪微尘大阵',
    desc: '以两仪阴阳为枢、微尘纳须弥，一尘一世界，最善幻化困锁。',
    accent: '#7c3aed',
    group: 'honghuang', faction: '玄门',
    origin: '源出《周易·系辞上》「易有太极，是生两仪」与佛典「芥子纳须弥」（《维摩诘经·不思议品》）；「两仪微尘阵」之名盛行于蜀山 / 洪荒流小说。',
    usage: '阴阳二气推磨，微尘之中自成一界，入阵者不辨虚实、难寻生门；主幻化与困锁，非正面杀伐之阵。',
    literature: '《周易·系辞上》 · 《维摩诘经·不思议品》；阵名与形制：蜀山 / 洪荒流小说演绎',
    attrs: { atk: 55, def: 85, trap: 95, illusion: 98, speed: 70, momentum: 80 },
    restrains: [],
    school: SCHOOL.YIDAO, element: '土', scale: 4,
  },
  {
    to: '/zhen-jiuqu',
    symbol: '≋',
    title: '九曲黄河阵',
    desc: '三霄以混元金斗布九曲黄河，入阵者削顶上三花、消胸中五气，十二金仙一时尽失道行。',
    accent: '#0891b2',
    group: 'honghuang', faction: '截教',
    origin: '《封神演义》第四十七至五十回：云霄、琼霄、碧霄为兄赵公明报仇，摆九曲黄河阵困阐教十二金仙，元始、老子亲至方破。',
    usage: '九曲连环、按九宫曲折布门，以混元金斗收人法宝与道行；专克已成道之仙，不重杀伐而重「削」与「困」。',
    literature: '《封神演义》（九曲黄河阵）；阵图品第：洪荒流小说演绎',
    attrs: { atk: 60, def: 78, trap: 98, illusion: 82, speed: 48, momentum: 85 },
    restrains: [],
    school: SCHOOL.SHUSHU, element: '水', scale: 4,
  },
  {
    to: '/zhen-shijue',
    symbol: '✺',
    title: '十绝阵',
    desc: '截教十天君各守一阵（天绝、地烈、风吼、寒冰、金光、化血、烈焰、落魂、红水、红沙），十方杀劫连环。',
    accent: '#ea580c',
    group: 'honghuang', faction: '截教',
    origin: '《封神演义》第四十一回起「十绝阵」：闻仲请金鳌岛十天君助阵，各以一法布十阵，阐教众仙逐一破之。',
    usage: '十阵各主一害（雷、火、风、冰、砂、血、魂……），连环相扣、层层递进；小说中专为消耗对方阵中能手而设。',
    literature: '《封神演义》（十绝阵）；阵图品第：洪荒流小说演绎',
    attrs: { atk: 92, def: 62, trap: 88, illusion: 72, speed: 80, momentum: 82 },
    restrains: [],
    school: SCHOOL.SHUSHU, element: '火', scale: 4,
  },
  {
    to: '/zhen-xuehai',
    symbol: '☵',
    title: '幽冥血海阵',
    desc: '冥河老祖以幽冥血海为基、元屠阿鼻二剑为锋，血海不枯、杀戮不灭，四亿八千万血神子随之。',
    accent: '#9f1239',
    group: 'honghuang', faction: '魔道',
    origin: '洪荒流小说设定：冥河老祖居幽冥血海，为「血海不枯、冥河不死」；名号与「幽冥」观念源出《楚辞·九歌》《山海经》之幽都想象，非先秦实战阵法。',
    usage: '以血海为阵基、以杀戮之气补阵，入阵者精血被夺、越战越助其势；洪荒流中与玄门功德之宝天然相冲。',
    literature: '幽都 / 冥府想象：《楚辞·九歌》 · 《山海经》；血海与冥河：洪荒流小说演绎',
    attrs: { atk: 95, def: 88, trap: 85, illusion: 78, speed: 65, momentum: 92 },
    restrains: [],
    school: SCHOOL.WUZU, element: '水', scale: 5,
  },
  {
    to: '/zhen-wanyao',
    symbol: '✹',
    title: '万妖朝宗阵',
    desc: '妖族天庭聚万妖而朝帝俊、东皇，以招妖幡为号、河图洛书定星位，群妖各按星宿列阵。',
    accent: '#f59e0b',
    group: 'honghuang', faction: '妖族',
    origin: '洪荒流小说设定：妖族天庭以招妖幡聚万妖、以河图洛书推演周天，与周天星斗大阵互为表里。帝俊、东皇太一之名托于上古神话（帝俊见《山海经》，太一见《淮南子》）。',
    usage: '以万妖之形充作阵位、以星宿定其序，重在「众」与「星位呼应」；小说中为妖族与巫族争霸的军阵根基。',
    literature: '帝俊：《山海经·大荒经》 · 太一：《淮南子·天文训》；天庭军阵：洪荒流小说演绎',
    attrs: { atk: 90, def: 82, trap: 70, illusion: 68, speed: 85, momentum: 96 },
    restrains: [],
    school: SCHOOL.YAOZU, element: '木', scale: 4,
  },
  {
    to: '/zhen-hunyuanqi',
    symbol: '◍',
    title: '混元一气大阵',
    desc: '太清一脉以混元一气统摄诸阵，一气分三清、三清归一处，最宜承载多宝共融。',
    accent: '#a16207',
    group: 'honghuang', faction: '玄门',
    origin: '源出道教「一气化三清」与《老子》「道生一」；「混元一气阵」之名见于洪荒流小说，为太清 / 玄门一系包容诸宝的统御之阵。',
    usage: '不专主杀伐，专主「调和」：能把同源诸宝、诸阵纳入一气而不相冲，故洪荒流常以其承载多件至宝。',
    literature: '《老子》第四十二章 · 道教「一气化三清」；阵名与形制：洪荒流小说演绎',
    attrs: { atk: 72, def: 90, trap: 72, illusion: 80, speed: 68, momentum: 90 },
    restrains: [],
    school: SCHOOL.YIDAO, element: '土', scale: 4,
  },
  {
    to: '/zhen-xuanhuang',
    symbol: '⌂',
    title: '天地玄黄大阵',
    desc: '以天地玄黄玲珑之气结界，万法不侵、诸邪避让，洪荒流守御第一之阵。',
    accent: '#ca8a04',
    group: 'honghuang', faction: '玄门',
    origin: '「天地玄黄」出《周易·坤卦·文言》「天玄而地黄」，后为《千字文》首句；洪荒流以玄黄之气为先天功德之气，配天地玄黄玲珑宝塔演为守阵。',
    usage: '专守不攻，以玄黄气罩定阵内，外劫不入；小说中常作圣人护道、承载开天之余气用。',
    literature: '《周易·坤卦·文言》 · 《千字文》；玄黄气结阵：洪荒流小说演绎',
    attrs: { atk: 45, def: 99, trap: 62, illusion: 55, speed: 40, momentum: 92 },
    restrains: [],
    school: SCHOOL.YIDAO, element: '土', scale: 4,
  },
  {
    to: '/zhen-liuhun',
    symbol: '☠',
    title: '六魂幡阵',
    desc: '通天教主以六魂幡书六圣名讳，拜幡咒杀、遥取元神，为万仙阵后之绝念。',
    accent: '#6d28d9',
    group: 'honghuang', faction: '截教',
    origin: '《封神演义》第八十四回：通天教主于万仙阵败后制六魂幡，书老子、元始、接引、准提、姜子牙、武王六人名讳，欲以拜幡之术取人性命。',
    usage: '非阵前搏杀之阵，乃咒杀厌胜之术，配合幡、坛、拜礼而成局；小说中因门人泄机而未竟其功。',
    literature: '《封神演义》（六魂幡）；厌胜术源流：《汉书·艺文志》杂占类；阵形：洪荒流小说演绎',
    attrs: { atk: 78, def: 55, trap: 90, illusion: 95, speed: 58, momentum: 78 },
    restrains: [],
    school: SCHOOL.SHUSHU, element: '金', scale: 4,
  },
  {
    to: '/zhen-heluo',
    symbol: '⚛',
    title: '混元河洛大阵',
    desc: '以河图洛书为枢、混元一气为纲，演先天八卦、推周天度数，最善推算与御守；与周天星斗、两仪微尘并称玄门推演之阵。',
    accent: '#6366f1',
    group: 'honghuang', faction: '玄门',
    origin:
      '河图洛书出《易·系辞上》「河出图，洛出书，圣人则之」；混元一气出《老子》「道生一，一生二，二生三」。「混元河洛阵」之名多见于洪荒流小说，为玄门推演、御守兼擅之阵。',
    usage:
      '以洛书数定方位、河图数推星度，可未战先算、困敌于无形；主推算与幻化，攻伐不显，常与昊天塔、混元一气大阵相佐。',
    literature: '《周易·系辞上》 · 《尚书·顾命》（河图） · 《汉书·律历志》；阵名与形制：洪荒流小说演绎',
    attrs: { atk: 58, def: 88, trap: 80, illusion: 92, speed: 60, momentum: 78 },
    restrains: [],
    school: SCHOOL.YIDAO, element: '土', scale: 4,
  },
  {
    to: '/zhen-leifa',
    symbol: '⚡',
    title: '九霄雷罚大阵',
    desc: '天庭雷部三十六雷将布九霄雷罡，以紫电锤、神雷符、震天箭为引，雷罚自上而下、专破遁法与幻形；雷令一出，阵中无所遁形。',
    accent: '#d97706',
    group: 'honghuang', faction: '妖族',
    origin:
      '雷泽雷神见《山海经·海内东经》「雷泽中有雷神，龙身而人头，鼓其腹」；《道法会元》立五雷法、雷部将班；《封神演义》闻仲率二十四天君掌雷部。洪荒流合此三者，演为天庭「九霄雷罚」之阵。',
    usage:
      '雷部法器（紫电锤 / 玉清神雷符 / 乾坤弓震天箭）同压此阵，则雷令齐发、天威号令；主破幻、断遁、迅击，守御薄弱，故战力列洪荒名阵末段，位阶仍止于混元圣人。',
    literature: '《山海经·海内东经》雷泽 · 《道法会元》五雷法 · 《封神演义》雷部二十四天君；阵名与形制：洪荒流小说演绎',
    attrs: { atk: 86, def: 52, trap: 72, illusion: 78, speed: 92, momentum: 80 },
    restrains: [],
    school: SCHOOL.SHUSHU, element: '火', scale: 4,
  },
  {
    to: '/zhen-xumi',
    symbol: '◍',
    title: '须弥芥子大阵',
    desc: '以「芥子纳须弥」立空间之界，一尘一世界，纳敌于须弥、困之于芥子；佛门清净地，最擅困锁幻化而攻伐不显。',
    accent: '#0891b2',
    group: 'honghuang', faction: '佛门',
    origin:
      '《维摩诘经·不思议品》「以须弥之高广内芥子中，无所增减，须弥山王本相如故」；后世禅门以「芥子纳须弥」喻大小无碍、法界圆融。洪荒流取其空间意象，演为佛门困锁大阵。',
    usage:
      '与混沌珠（内蕴一方世界）、紫金红葫芦、照妖鉴一类「纳物 / 照形」之宝相合最盛；主困锁与幻化，不擅正面攻伐，故列洪荒名阵末段、位阶比肩圣人，不得越周天星斗。',
    literature: '《维摩诘经·不思议品》 · 《华严经》法界无碍 · 空间困锁阵：洪荒流小说演绎',
    attrs: { atk: 48, def: 84, trap: 94, illusion: 96, speed: 50, momentum: 74 },
    restrains: [],
    school: SCHOOL.FOJIA, element: '全', scale: 4,
  },

  {
    to: '/zhen-dutian',
    symbol: '⚔',
    title: '十二都天神煞大阵',
    desc: '外盘十二宫，十一位祖巫环布、戌位虚置天门；点齐十二宫则都天齐聚，凝盘古真身。',
    accent: '#f87171',
    group: 'novel',
    origin:
      '洪荒流小说设定，以十二祖巫（盘古化身）对应十二地支、十二月布成。祖巫名号多采上古神话：共工、祝融、句芒、蓐收、玄冥、后土等见《山海经》《淮南子·天文训》；句芒、蓐收本即四时之神。',
    usage:
      '小说中巫族对抗妖族「周天星斗大阵」的顶级大阵，都天神煞之气可肉身横推、重立地水火风。本项目以十二地支盘位十二祖巫，外环与星斗共用一套角度真源。',
    literature: '祖巫名号：《山海经》 · 《淮南子·天文训》 · 《礼记·月令》；大阵形制：洪荒流小说演绎',
    attrs: { atk: 99, def: 95, trap: 70, illusion: 40, speed: 60, momentum: 98 },
    restrains: ['/zhen-xingdou'],
    school: SCHOOL.WUZU, element: '土', faction: '巫族', scale: 5,
  },
]

/**
 * 阵法「推演战力」显式分层（回应「战力体系须按洪荒实际分层、拉开大档差」）：
 * 混沌 / 先天 / 后天至宝同理，阵法也按「招牌二阵 ≫ 洪荒名阵 ≫ 数术序列」拉开档差，
 * 并让十二都天明显压过周天星斗。本表为阵法战力的唯一真源，power() 优先取此值。
 *
 * ⚠️ 用户钦定的秩序（见 realm.js，不要改回去）：
 *     天道 ＞ 十二都天神煞大阵 ＋ 完整盘古斧 ＞ 周天星斗 ＞ 其余阵法
 *   此前都天 130 / 星斗 115 只差 15，而混沌钟压星斗共鸣 +132、都天旗压都天 +52，
 *   压阵增益直接盖过档差 → 页面上「周天星斗 247 压过 十二都天 182」的越级翻盘。
 *   现将都天本体提到 200（战天道阵基，天道以下无敌）、星斗降到 110（第三档），
 *   档差 90 足以让单件至宝压阵翻不了盘；confront 另有「境界压制」二次兜底。
 *   · 招牌二阵：十二都天 200 ＞ 周天星斗 110（巫妖死敌，都天以力破巧）
 *   · 洪荒名阵（战场专用）：诛仙 100 → 六魂幡 80，明显低于招牌二阵
 *   · 数术序列：六道 58 / 八卦 56 为最著，九宫 / 四象 / 五行 / 七星 44，三才 / 一元 / 两仪 30
 * 与旧公式（scale×15 + 本源 + 规模 + 压阵）不同，本表直接标定战力，避免同档挤在一起。
 */
export const ZHEN_TIER_POWER = {
  // 数术序列九阵（group: 'sequence'）
  '/zhen-yiyuan': 45, '/zhen-liangyi': 45, '/zhen-sancai': 45,
  '/zhen-sixiang': 105, '/zhen-wuxing': 105, '/zhen-qixing': 105, '/zhen-jiugong': 105,
  '/zhen-liudao': 166, '/zhen-bagua': 157,
  // 洪荒名阵十三阵（group: 'honghuang'，战场专用、无独立页）
  '/zhen-zhuxian': 346, '/zhen-wanxian': 329, '/zhen-xuehai': 312, '/zhen-wanyao': 295,
  '/zhen-weichen': 278, '/zhen-jiuqu': 269, '/zhen-shijue': 260, '/zhen-hunyuanqi': 260,
  '/zhen-xuanhuang': 260, '/zhen-liuhun': 260, '/zhen-heluo': 243,
  '/zhen-leifa': 234, '/zhen-xumi': 226,
  // 洪荒招牌二阵（group: 'novel'）：都天（战天道阵基）≫ 星斗（第三档）
  '/zhen-xingdou': 389, '/zhen-dutian': 777,
}

/**
 * 阵法境界位阶（唯一真源，配合 realm.js 的 REALM_TIERS）。
 * confront 据双方 rank 差折算「境界压制」：圣人之下皆蝼蚁，低阶不能靠堆宝越级。
 *   · 十二都天 = 都天阵基（75）：压过星斗、超越圣人；
 *     须激活「盘古斧 · 实体」合成契才由 REALM_ASCENTS 升入战天道（90）
 *   · 周天星斗 = 周天星斗档（70），须再得混沌青莲完全体方升战天道层
 *   · 洪荒名阵 = 混元圣人档（60，其余阵法加混沌灵宝最多比肩圣人）
 *   · 数术序列 = 伪圣 / 准圣档
 */
export const ZHEN_REALM = {
  '/zhen-dutian': 'dutian',
  '/zhen-xingdou': 'xingdou',
  // 洪荒名阵十三座（其余阵法加混沌灵宝最多比肩圣人，新增二阵同此限）
  '/zhen-zhuxian': 'shengren', '/zhen-wanxian': 'shengren', '/zhen-xuehai': 'shengren',
  '/zhen-wanyao': 'shengren', '/zhen-weichen': 'shengren', '/zhen-jiuqu': 'shengren',
  '/zhen-shijue': 'shengren', '/zhen-hunyuanqi': 'shengren', '/zhen-xuanhuang': 'shengren',
  '/zhen-liuhun': 'shengren', '/zhen-heluo': 'shengren',
  '/zhen-leifa': 'shengren', '/zhen-xumi': 'shengren',
  // 数术序列九阵
  '/zhen-yiyuan': 'zhunsheng', '/zhen-liangyi': 'zhunsheng', '/zhen-sancai': 'zhunsheng',
  '/zhen-sixiang': 'weisheng', '/zhen-wuxing': 'weisheng', '/zhen-qixing': 'weisheng',
  '/zhen-jiugong': 'weisheng', '/zhen-liudao': 'weisheng', '/zhen-bagua': 'weisheng',
}

/** 数术序列九阵（一元 → 九宫）。 */
export const ZHEN_SEQUENCE = ZHEN_LIST.filter((z) => z.group === 'sequence')

/** 洪荒招牌二阵（周天星斗 / 十二都天）。 */
export const ZHEN_NOVEL = ZHEN_LIST.filter((z) => z.group === 'novel')

/** 洪荒名阵十三座（战场专用，不设独立演武页；总览页以名阵谱列出并统一指向战场）。 */
export const ZHEN_HONGHUANG = ZHEN_LIST.filter((z) => z.group === 'honghuang')

/** 按路由取阵法配置（穿梭导航 / 档案卡 / 战场复用）。 */
export const zhenByPath = (pathname) => ZHEN_LIST.find((z) => z.to === pathname)
