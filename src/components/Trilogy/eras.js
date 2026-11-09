/**
 * 遮天·完美三部曲 · 纪元轴 / 人物 / 天地格局 / 事件谱（唯一真源）
 * ===============================================================
 * ⚠️ 时间线按**故事内先后**，不是按小说出版或阅读顺序：
 *    原初·诡异（圣墟补述的创世前史）→ 尸骸·帝落 → 仙古 → 乱古
 *    → 冥古·神话 → 太古 → 荒古 → 后荒古·末法 → 绝灵·复苏 → 高原终局。
 *    阅读顺序是《完美世界》→《遮天》→《圣墟》，book 字段标「主要由哪部书叙述」，
 *    因此 shengxu 会同时出现在最前（前史）与最后（终局），这不是排序错误。
 *
 * 事件谱 CHRONICLE_EVENTS 与洪荒 WAR_SCENARIOS 同构：每局即一段文明史，
 *    power 是**事件史量级刻度**（落在 ERA_POWER_BAND 所属纪元带内），
 *    不是人物实时战力；两套口径见 power.js 与文明公理 dual。
 *    figures / artifacts / realms 一律存 id，由守卫钉死零悬空引用。
 *
 * 本文件只依赖 power.js；器物 id 的真源在 artifacts.js，这里仅引用不 import。
 * artifacts.js 会反向引用 TRILOGY_ERAS 派生仙珍层的活跃纪元表，故 eras.js
 * 绝不可再 import artifacts.js / civilization.js，否则成环（解析由调用方注入）。
 */

import { ERA_POWER_BAND } from './power.js'

/** 三部曲：阅读顺序 = order，与纪元时间线是两回事。 */
export const TRILOGY_BOOKS = Object.freeze([
  { key: 'perfect', name: '完美世界', order: 1, hero: '石昊 · 荒天帝', note: '乱古为主，追述尸骸 / 帝落 / 仙古。' },
  { key: 'zhetian', name: '遮天', order: 2, hero: '叶凡 · 叶天帝', note: '后荒古为主，追述神话 / 太古 / 荒古。' },
  { key: 'shengxu', name: '圣墟', order: 3, hero: '楚风', note: '绝灵复苏与高原终局，并补述原初·诡异前史。' },
])

/**
 * 十段主要纪元。stage 必须与 civilization.js 的 CIVILIZATION_STAGES[].eras
 * 逐段对齐；本文件**不得自带 min/max**，量级带一律取 ERA_POWER_BAND。
 */
export const TRILOGY_ERAS = Object.freeze([
  {
    key: 'yuanchu', name: '原初 · 诡异时代', short: '原初', order: 1, stage: 'yuandao',
    book: 'shengxu', period: '创世之初 · 高原未陷',
    tenet: '源之力：祭道之上已是极限，不祥自此埋根。',
    chronicle: '三世铜棺之主证得祭道之上，因寿尽病变自焚于石罐、葬身高；高原塌陷后十人沾骨灰蜕为诡异始祖，花粉女帝自上苍携祖种平乱而殒。',
    literature: '《圣墟》铜棺之主、诡异始祖、花粉女帝；由最晚一部书补述，在时间线上最早。',
  },
  {
    key: 'diluo', name: '尸骸 · 帝落时代', short: '帝落', order: 2, stage: 'yuandao',
    book: 'perfect', period: '开天之后 · 仙帝初证',
    tenet: '仙帝初现，黑暗已侵入最高处。',
    chronicle: '尸骸仙帝成为开天以来第一位仙帝，著《原始真解》、炼大罗剑胎，后被黑暗污染；帝落时代一位准仙帝陨于界海，起源古器被用以造就异域与葬域。',
    literature: '《完美世界》尸骸仙帝、帝落时代、界海脚印；《圣墟》补明黑暗源头。',
  },
  {
    key: 'xiangu', name: '仙古纪元', short: '仙古', order: 3, stage: 'xiandao',
    book: 'perfect', period: '仙域诸王并立 · 九天十地全盛',
    tenet: '仙之力：仙王满地，却在一场大战里折尽。',
    chronicle: '异域与九天十地开战，无终仙王、轮回仙王、柳神与十凶尽出；终因起源古器与不朽之王压境，仙王真仙几乎战死，九天十地被打残，仙古法与祖坛只余遗泽。',
    literature: '《完美世界》仙古大战、十凶、无终仙王、轮回仙王；《遮天》后世称仙古遗泽。',
  },
  {
    key: 'luangu', name: '乱古纪元', short: '乱古', order: 4, stage: 'xiandao',
    book: 'perfect', period: '仙古之后 · 荒天帝一生',
    tenet: '一人由搬血走到仙帝，再一剑断万古。',
    chronicle: '石昊出大荒，历七神下界、帝关大战、九天十地劫，入界海斩黑暗四帝、磨灭尸骸仙帝而证仙帝；登临上苍之上一剑劈开万古，留故乡一个完美世界。',
    literature: '《完美世界》主线；《圣墟》「在，我一直都在」与高原远征。',
  },
  {
    key: 'shenhua', name: '冥古 · 神话时代', short: '神话', order: 5, stage: 'dihuang',
    book: 'zhetian', period: '乱古之后 · 天地剧变',
    tenet: '仙路渐窄，人道开始以帝位接续秩序。',
    chronicle: '帝尊立天庭、集诸圣之力开成仙路，欲举教飞仙；仙域早已残缺，天庭最终崩塌，神话时代落幕，只留成仙鼎与九转仙丹的传说。',
    literature: '《遮天》帝尊、天庭、成仙路、成仙鼎（绿铜鼎）。',
  },
  {
    key: 'taigu', name: '太古时代', short: '太古', order: 6, stage: 'dihuang',
    book: 'zhetian', period: '古皇称尊 · 人族为奴',
    tenet: '帝之力：古族执掌天地，人族尚在血里。',
    chronicle: '不死天皇镇世，太古皇并起、万族以人为食；太阴太阳圣皇以人族之身证道护世，皇兵与极道之势成为此后一切帝兵的范式。',
    literature: '《遮天》不死天皇、太古皇、太阴太阳圣皇、人族古史。',
  },
  {
    key: 'huanggu', name: '荒古时代', short: '荒古', order: 7, stage: 'dihuang',
    book: 'zhetian', period: '人族大帝轮替 · 黑暗动乱',
    tenet: '大帝镇一时代，也终要面对禁区。',
    chronicle: '九大圣体接力护世，狠人大帝、无始大帝、虚空大帝、青帝相继证道；禁区至尊自斩以待仙域开启，掠夺生灵元气引发黑暗动乱，大帝以命相搏。',
    literature: '《遮天》九大圣体、狠人、无始、虚空、青帝、黑暗动乱。',
  },
  {
    key: 'houhuanggu', name: '后荒古 · 末法时代', short: '末法', order: 8, stage: 'mofa',
    book: 'zhetian', period: '天地法则最衰 · 叶凡一生',
    tenet: '生之力：越难成仙，越有人逆活九世。',
    chronicle: '九龙拉棺抵北斗，叶凡以荒古圣体在末法逆流而上，铸天帝鼎、扫平禁区、终结黑暗动乱；逆活九世成红尘仙，与狠人、无始、段德打开残缺仙域，举天庭飞仙。',
    literature: '《遮天》主线；叶凡、段德、黑皇、天帝历。',
  },
  {
    key: 'jueling', name: '绝灵 · 复苏时代', short: '复苏', order: 9, stage: 'lujin',
    book: 'shengxu', period: '后文明 · 地球复苏',
    tenet: '旧法尽绝，进化之路重启；前史遗器一一出土。',
    chronicle: '地球灵气复苏、昆仑现异人，楚风自小阴间入阳间，走花粉路与场域之路；轮回之地牵出界海旧事，三世铜棺、石罐、小塔等前史遗器重见天日。',
    literature: '《圣墟》主线；楚风、妖妖、小阴间、阳间、花粉路。',
  },
  {
    key: 'gaoyuan', name: '高原终局', short: '终局', order: 10, stage: 'lujin',
    book: 'shengxu', period: '界海尽头 · 三帝共赴高原',
    tenet: '路尽之力：所有前史在此收束。',
    chronicle: '诡异始祖与高原真相浮出，荒天帝、叶天帝与楚风跨书联手；三世铜棺之主的旧因被了结，主角们走到祭道之上，诸天得存。',
    literature: '《圣墟》高原、诡异始祖、三帝联手、祭道之上。',
  },
])

/** 纪元 key → 量级带（页面与守卫共用，避免 eras.js 自带数字）。 */
export const eraBandOf = (era) => ERA_POWER_BAND[era] || null

/* ---------------------------------------------------------------- 人物位阶 */

/**
 * 人物不进器物文明层（与洪荒「不收人物神兽」同律），只作事件参与者与
 * 境界位阶样本。grade 一律取 REALM_GRADES 的 key。
 * 叶凡在本书记为红尘仙（399 档），后世所证仙帝 / 路尽在 note 里说明。
 */
export const TRILOGY_FIGURES = Object.freeze([
  { id: 'tongguan-zhuzhu', name: '三世铜棺之主', title: '祭道之上', book: 'shengxu', era: 'yuanchu', grade: 'jidao', note: '自知已至极限，自葬高原；一切不祥与铜棺之因。' },
  { id: 'guiyi-shizu', name: '诡异始祖', title: '高原十强者', book: 'shengxu', era: 'yuanchu', grade: 'jidao', note: '沾铜棺骨灰蜕变，得高原庇护，黑暗动乱的发动者。' },
  { id: 'huafen-nvdi', name: '花粉女帝', title: '祭道', book: 'shengxu', era: 'yuanchu', grade: 'jidao', note: '自上苍得祖种，独战数位始祖而殒，伏尸高原。' },
  { id: 'shihai-xiandi', name: '尸骸仙帝', title: '开天以来第一位仙帝', book: 'perfect', era: 'diluo', grade: 'xiandi', note: '著《原始真解》、炼大罗剑胎，后被黑暗污染。' },
  { id: 'dizhe', name: '帝者', title: '帝落时代准仙帝', book: 'perfect', era: 'diluo', grade: 'zhunxiandi', note: '陨于界海，只留脚印与后世追忆。' },
  { id: 'wuzhong-xianwang', name: '无终仙王', title: '仙古仙王', book: 'perfect', era: 'xiangu', grade: 'xianwang', note: '仙古大战中征战异域，与无始钟的传说相牵。' },
  { id: 'lunhui-xianwang', name: '轮回仙王', title: '仙古仙王', book: 'perfect', era: 'xiangu', grade: 'xianwang', note: '主轮回之道，战后只余轮回遗法。' },
  { id: 'liushen', name: '柳神', title: '仙古祖祭灵', book: 'perfect', era: 'xiangu', grade: 'xianwang', note: '九进九出异域，石村之根，乱古再起。' },
  { id: 'zhenlong', name: '真龙', title: '十凶之首', book: 'perfect', era: 'xiangu', grade: 'xianwang', note: '十凶殒落后真龙巢空，只存真龙宝术。' },
  { id: 'shihao', name: '石昊', title: '荒天帝', book: 'perfect', era: 'luangu', grade: 'xiandi', note: '由搬血至仙帝，独断万古，后远征上苍与高原。' },
  { id: 'shiguanwang', name: '十冠王', title: '乱古天骄', book: 'perfect', era: 'luangu', grade: 'dadi', note: '执世界树幼苗，与谪仙并称。' },
  { id: 'zhexian', name: '谪仙', title: '乱古天骄', book: 'perfect', era: 'luangu', grade: 'dadi', note: '帝关一代，与石昊同守九天十地。' },
  { id: 'dizun', name: '帝尊', title: '神话时代天庭之主', book: 'zhetian', era: 'shenhua', grade: 'dadi', note: '立天庭、开成仙路，终致天庭崩塌。' },
  { id: 'busi-tianhuang', name: '不死天皇', title: '太古皇', book: 'zhetian', era: 'taigu', grade: 'dadi', note: '执不死天刀，自仙域坠落而镇太古。' },
  { id: 'henren-dadi', name: '狠人大帝', title: '吞天大帝', book: 'zhetian', era: 'huanggu', grade: 'dadi', note: '以吞天魔罐证道，后世与叶凡共开仙域。' },
  { id: 'wushi-dadi', name: '无始大帝', title: '无始', book: 'zhetian', era: 'huanggu', grade: 'dadi', note: '仙路尽头谁为峰，一见无始道成空。' },
  { id: 'xukong-dadi', name: '虚空大帝', title: '虚空', book: 'zhetian', era: 'huanggu', grade: 'dadi', note: '以虚空镜镇禁区，殉于黑暗动乱。' },
  { id: 'qingdi', name: '青帝', title: '万古青天一株莲', book: 'zhetian', era: 'huanggu', grade: 'dadi', note: '荒古后唯一证道者，欲以帝身化仙。' },
  { id: 'yefan', name: '叶凡', title: '叶天帝', book: 'zhetian', era: 'houhuanggu', grade: 'zhenxian', note: '本书内逆活九世成红尘仙；后世于圣墟证得更高层次。' },
  { id: 'duande', name: '段德', title: '渡劫天尊', book: 'zhetian', era: 'houhuanggu', grade: 'dadi', note: '与叶凡、狠人、无始共开残缺仙域。' },
  { id: 'yaoyao', name: '妖妖', title: '阳间女战神', book: 'shengxu', era: 'jueling', grade: 'xianwang', note: '地球复苏一代，与楚风同入阳间。' },
  { id: 'chufeng', name: '楚风', title: '人王', book: 'shengxu', era: 'jueling', grade: 'jidao', note: '自小阴间起，终与荒、叶共赴高原，走到祭道之上。' },
])

/* ---------------------------------------------------------------- 天地格局 */

/** 天地格局是「世界载体」而非器物，不计入六层器物文明，页面单列一区。 */
export const WORLD_REALMS = Object.freeze([
  { id: 'gaoyuan', name: '高原', era: 'yuanchu', kind: '源头', note: '铜棺埋骨之地，诡异一族与不祥的源头。' },
  { id: 'shangcang', name: '上苍之上', era: 'diluo', kind: '界外', note: '石昊一剑断万古后独自远征的更高天地。' },
  { id: 'jiehai', name: '界海', era: 'diluo', kind: '界外', note: '帝者留脚印、黑暗四帝与准仙帝战之处。' },
  { id: 'jiutian-shidi', name: '九天十地', era: 'xiangu', kind: '主界', note: '仙古大战后被打破，灵气与法则自此不全。' },
  { id: 'xianyu', name: '仙域', era: 'xiangu', kind: '主界', note: '真仙所居，后世残缺，成仙路的尽头。' },
  { id: 'yiyu', name: '异域', era: 'xiangu', kind: '敌界', note: '起源古器所助，不朽之王与黑暗的桥头堡。' },
  { id: 'zangyu', name: '葬域', era: 'xiangu', kind: '异界', note: '与异域同由起源古器牵出，置身大战之外。' },
  { id: 'sanqian-daozhou', name: '三千道州', era: 'luangu', kind: '主界', note: '乱古上界格局，石昊自此入帝关。' },
  { id: 'beidou', name: '北斗星域', era: 'huanggu', kind: '主界', note: '遮天五域中心，大帝与禁区共同的舞台。' },
  { id: 'diqiu', name: '地球 · 昆仑', era: 'jueling', kind: '复苏地', note: '九龙拉棺起点，也是复苏后异人现世之处。' },
  { id: 'xiaoyinjian', name: '小阴间', era: 'jueling', kind: '阴间', note: '楚风起点，与阳间以轮回路相连。' },
  { id: 'yangjian', name: '阳间', era: 'jueling', kind: '主界', note: '花粉路与究极进化者的世界。' },
])

/* ---------------------------------------------------------------- 事件谱 */

/**
 * 32 局事件（10 纪元各 2–5 局，乱古与后荒古为主角成长段故略多）。
 * power 只作史量刻度，必须落在 ERA_POWER_BAND[era] 内，由守卫逐局钉死。
 */
export const CHRONICLE_EVENTS = Object.freeze([
  {
    id: 'tongguan-zizang', name: '铜棺之主自葬高原', era: 'yuanchu', period: '创世之初',
    kind: '创世', power: 1288,
    chronicle: '祭道之上已是无上极限，铜棺之主欲再进一步反受不祥侵体，遂凿三层铜棺、焚骨灰入石罐，自葬于世外高原。',
    literature: '《圣墟》三世铜棺之主、石罐、高原。',
    figures: ['tongguan-zhuzhu'], artifacts: ['sanshi-tongguan', 'shiguan'], realms: ['gaoyuan'],
  },
  {
    id: 'gaoyuan-shizu', name: '十人入高原成诡异始祖', era: 'yuanchu', period: '高原塌陷后',
    kind: '异变', power: 1188,
    chronicle: '地裂掀开铜棺，骨灰飘洒高原；十名强者沾染原初物质蜕变为诡异始祖，得高原庇护，自此有诡异一族。',
    literature: '《圣墟》诡异始祖、黑暗动乱源头。',
    figures: ['guiyi-shizu'], artifacts: ['shiguan'], realms: ['gaoyuan'],
  },
  {
    id: 'huafen-pingluan', name: '花粉女帝平乱殒身', era: 'yuanchu', period: '诡异初起',
    kind: '殉道', power: 1088,
    chronicle: '上苍之上一女子得花粉路祖种，证至祭道，为平黑暗动乱独入高原力战数位始祖，寡不敌众伏尸高原。',
    literature: '《圣墟》花粉女帝、祖种、上苍之上。',
    figures: ['huafen-nvdi'], artifacts: ['huafen-zuzhong'], realms: ['shangcang', 'gaoyuan'],
  },
  {
    id: 'shihai-xiandi', name: '尸骸仙帝证道', era: 'diluo', period: '开天之后',
    kind: '证道', power: 999,
    chronicle: '开天以来第一位仙帝得道，著《原始真解》、炼大罗剑胎，却在漫长岁月后被黑暗侵蚀，成为后世动乱的暗线。',
    literature: '《完美世界》尸骸仙帝、原始真解、大罗剑胎。',
    figures: ['shihai-xiandi'], artifacts: ['daluoluo-jiantai'], realms: ['jiehai'],
  },
  {
    id: 'qiyuan-gugi', name: '起源古器造异域葬域', era: 'diluo', period: '帝落前后',
    kind: '布局', power: 900,
    chronicle: '四位准仙帝以起源古器骨冠与白骨杖造就葬士与异域两股势力，用以消磨仙域，为仙古大战埋下根由。',
    literature: '《完美世界》起源古器、骨冠、白骨杖、异域 / 葬域由来。',
    figures: ['dizhe'], artifacts: ['gugu', 'baiguzhang'], realms: ['yiyu', 'zangyu'],
  },
  {
    id: 'dizhe-yunluo', name: '帝者陨落界海', era: 'diluo', period: '帝落时代',
    kind: '陨落', power: 777,
    chronicle: '一位准仙帝踏过界海留下一串脚印，最终陨落，其时代因此被后世称为帝落；只余残器与传说。',
    literature: '《完美世界》帝落时代、界海脚印。',
    figures: ['dizhe'], artifacts: ['daluoluo-jiantai'], realms: ['jiehai'],
  },
  {
    id: 'xiangu-dazhan', name: '仙古大战 · 九天十地折戟', era: 'xiangu', period: '仙古末年',
    kind: '大战', power: 777,
    chronicle: '异域不朽之王压境，无终、轮回二仙王与柳神、十凶尽出，终因起源古器之助败北；仙王真仙几近战死，九天十地被打残。',
    literature: '《完美世界》仙古大战、十凶、异域。',
    figures: ['wuzhong-xianwang', 'lunhui-xianwang', 'liushen'], artifacts: ['xiaota', 'xiangu-zutan'], realms: ['jiutian-shidi', 'yiyu'],
  },
  {
    id: 'liushan-jiuchu', name: '柳神九进九出异域', era: 'xiangu', period: '仙古大战中',
    kind: '征伐', power: 720,
    chronicle: '柳神浴敌血纵横异域，九进九出杀得魔神闻风丧胆；其根须后来化作石村祭灵，成为乱古一线生机。',
    literature: '《完美世界》柳神、仙古祖祭灵。',
    figures: ['liushen'], artifacts: ['shijieshu-youmiao'], realms: ['yiyu'],
  },
  {
    id: 'shixiong-yunluo', name: '十凶殒落 · 真龙巢空', era: 'xiangu', period: '仙古末',
    kind: '陨落', power: 640,
    chronicle: '真龙、天角蚁、雷帝、九叶剑草等十凶相继殒落，十凶宝术散作后世遗法，祖坛与万物土只余残存。',
    literature: '《完美世界》十凶、真龙巢、九叶剑草。',
    figures: ['zhenlong'], artifacts: ['wanwutu', 'xiangu-zutan'], realms: ['jiutian-shidi'],
  },
  {
    id: 'shihao-chushi', name: '石昊出大荒', era: 'luangu', period: '乱古初',
    kind: '起点', power: 45,
    chronicle: '石村柳神之下，天生至尊自搬血、洞天起步；万物母气与骨文成为他最初的根基。',
    literature: '《完美世界》石村、柳神、搬血洞天。',
    figures: ['shihao'], artifacts: ['wanwu-muqi'], realms: ['sanqian-daozhou'],
  },
  {
    id: 'diguan-dazhan', name: '帝关大战', era: 'luangu', period: '乱古中',
    kind: '大战', power: 299,
    chronicle: '异域叩关，石昊与十冠王、谪仙同守帝关；小塔与青铜仙殿的残法在人道绝巅之局里显威。',
    literature: '《完美世界》帝关、十冠王、谪仙。',
    figures: ['shihao', 'shiguanwang', 'zhexian'], artifacts: ['xiaota', 'qingtong-xiandian'], realms: ['jiutian-shidi', 'yiyu'],
  },
  {
    id: 'jiehai-zhanhei', name: '界海斩黑暗四帝', era: 'luangu', period: '乱古末',
    kind: '证道', power: 777,
    chronicle: '石昊入界海，连斩四位准仙帝，磨灭被黑暗污染的尸骸仙帝，最终证得仙帝果位。',
    literature: '《完美世界》界海、黑暗四帝、准仙帝战。',
    figures: ['shihao'], artifacts: ['daluoluo-jiantai', 'xiaota'], realms: ['jiehai'],
  },
  {
    id: 'duanduan-wangu', name: '独断万古', era: 'luangu', period: '乱古终',
    kind: '终局', power: 999,
    chronicle: '登临上苍之上，荒天帝一剑劈开万古，隔断界海与黑暗，为故乡留下一方完美世界，自己独赴更高处。',
    literature: '《完美世界》结局；《圣墟》「在，我一直都在」。',
    figures: ['shihao'], artifacts: ['daluoluo-jiantai'], realms: ['shangcang', 'jiehai'],
  },
  {
    id: 'shangcang-yuanzheng', name: '上苍之上远征高原', era: 'luangu', period: '独断万古之后',
    kind: '远征', power: 1288,
    chronicle: '荒天帝在上苍之上继续征战高原，前史的三世铜棺之因由此跨书接续，直到圣墟终局才被了结。',
    literature: '《圣墟》补述荒天帝远征。',
    figures: ['shihao'], artifacts: ['sanshi-tongguan'], realms: ['shangcang', 'gaoyuan'],
  },
  {
    id: 'dizun-tianting', name: '帝尊立天庭', era: 'shenhua', period: '神话时代',
    kind: '建制', power: 399,
    chronicle: '帝尊一统神话时代、立天庭，以成仙鼎聚万道，欲集诸圣之力举教飞仙。',
    literature: '《遮天》帝尊、天庭、成仙鼎。',
    figures: ['dizun'], artifacts: ['chengxian-ding', 'shenhen-zijin'], realms: ['xianyu'],
  },
  {
    id: 'chengxianlu-kai', name: '成仙路开 · 仙域残缺', era: 'shenhua', period: '神话末',
    kind: '建制', power: 380,
    chronicle: '成仙路开启，仙域却早已残破；九转仙丹与成仙鼎没能换来举教飞仙，只留下后世反复争夺的仙路。',
    literature: '《遮天》成仙路、九转仙丹、残缺仙域。',
    figures: ['dizun'], artifacts: ['chengxian-ding', 'jiuzhuan-xiandan'], realms: ['xianyu'],
  },
  {
    id: 'tianting-beng', name: '天庭崩塌', era: 'shenhua', period: '神话落幕',
    kind: '崩解', power: 299,
    chronicle: '天庭倾覆、帝尊失踪，神话时代结束；帝位秩序转入太古皇与人族大帝相继镇世的长时段。',
    literature: '《遮天》神话时代与天庭始末。',
    figures: ['dizun'], artifacts: ['jiuzhuan-xiandan'], realms: ['xianyu'],
  },
  {
    id: 'busi-tianhuang', name: '不死天皇镇太古', era: 'taigu', period: '太古初',
    kind: '称尊', power: 299,
    chronicle: '不死天皇执不死天刀自仙域坠落，压过万族称尊太古，古皇体系由此确立。',
    literature: '《遮天》不死天皇、不死天刀。',
    figures: ['busi-tianhuang'], artifacts: ['busi-tiandao'], realms: ['beidou'],
  },
  {
    id: 'guhuang-bingqi', name: '古皇并起 · 人族为奴', era: 'taigu', period: '太古盛',
    kind: '称尊', power: 240,
    chronicle: '太古皇并立、皇兵频出，万族以人为食；太阴太阳圣皇以人族之身证道护世，为荒古人族大帝开路。',
    literature: '《遮天》太古皇、太阴太阳圣皇、太皇剑。',
    figures: [], artifacts: ['taihuang-jian', 'hengyu-lu', 'huangxue-chijin'], realms: ['beidou'],
  },
  {
    id: 'jiuda-shengti', name: '九大圣体接力护世', era: 'huanggu', period: '荒古中',
    kind: '护世', power: 199,
    chronicle: '大帝不出的年代，九位大成圣体以血肉接续秩序；虚空镜在一次次动乱里传下，直到虚空大帝证道。',
    literature: '《遮天》九大圣体、虚空镜。',
    figures: ['xukong-dadi'], artifacts: ['xukong-jing', 'changsheng-yao', 'daojie-huangjin'], realms: ['beidou'],
  },
  {
    id: 'henren-tuntian', name: '狠人大帝铸吞天魔罐', era: 'huanggu', period: '荒古',
    kind: '证道', power: 299,
    chronicle: '狠人大帝以吞天魔罐证道，一器镇一世；此后与无始、青帝并为人族极道的高峰。',
    literature: '《遮天》狠人大帝、吞天魔罐。',
    figures: ['henren-dadi'], artifacts: ['tuntian-moguan', 'longwen-heijin'], realms: ['beidou'],
  },
  {
    id: 'heian-dongluan', name: '荒古黑暗动乱', era: 'huanggu', period: '荒古末',
    kind: '动乱', power: 288,
    chronicle: '禁区至尊自斩待仙域，夺万灵元气补己，无始钟与虚空镜同镇动乱，大帝以命换一世安宁。',
    literature: '《遮天》黑暗动乱、无始大帝、虚空大帝。',
    figures: ['wushi-dadi', 'xukong-dadi'], artifacts: ['wushi-zhong', 'xukong-jing', 'qingdi-bing'], realms: ['beidou'],
  },
  {
    id: 'jiulong-laguan', name: '九龙拉棺抵北斗', era: 'houhuanggu', period: '后荒古',
    kind: '起点', power: 45,
    chronicle: '九龙拉棺自地球落在北斗，叶凡与同学踏上修行路；青铜古棺与成仙鼎的碎片，把末法与仙古悄悄接上。',
    literature: '《遮天》开篇九龙拉棺、青铜仙殿 / 绿铜。',
    figures: ['yefan'], artifacts: ['chengxian-ding', 'wanwu-muqi', 'qingtong-xiandian'], realms: ['diqiu', 'beidou'],
  },
  {
    id: 'shengti-niliu', name: '圣体逆流 · 大成圣体', era: 'houhuanggu', period: '叶凡中年',
    kind: '证道', power: 158,
    chronicle: '末法时代圣体本不可成，叶凡以龙纹黑金与万物母气重铸己身，破四极化龙之限，终成大成圣体。',
    literature: '《遮天》荒古圣体、万物母气、龙纹黑金。',
    figures: ['yefan'], artifacts: ['longwen-heijin', 'wanwu-muqi'], realms: ['beidou'],
  },
  {
    id: 'tiandi-dingcheng', name: '天帝鼎成 · 扫平禁区', era: 'houhuanggu', period: '天帝历',
    kind: '证道', power: 299,
    chronicle: '叶凡以万物母气铸天帝鼎，扫平禁区、终结黑暗动乱，人道帝兵在末法重回极巅。',
    literature: '《遮天》天帝鼎、叶凡成帝、平禁区。',
    figures: ['yefan', 'duande'], artifacts: ['tiandi-ding', 'wanwu-muqi', 'xianlei-lvjin'], realms: ['beidou'],
  },
  {
    id: 'hongchen-xian', name: '逆活九世 · 举天庭飞仙', era: 'houhuanggu', period: '天帝历末',
    kind: '飞仙', power: 399,
    chronicle: '叶凡逆活九世成红尘仙，与狠人、无始、段德合力打开残缺仙域，举天庭飞仙——末法之人以帝身成仙。',
    literature: '《遮天》结局、红尘仙、举教飞仙。',
    figures: ['yefan', 'henren-dadi', 'wushi-dadi', 'duande'], artifacts: ['tiandi-ding', 'chengxian-ding'], realms: ['xianyu'],
  },
  {
    id: 'diqiu-fusu', name: '地球复苏 · 昆仑异人', era: 'jueling', period: '后文明',
    kind: '复苏', power: 45,
    chronicle: '灵气回归，昆仑现异人，旧法尽绝而进化路重启；楚风与妖妖由此起步。',
    literature: '《圣墟》开篇、地球复苏、昆仑。',
    figures: ['chufeng', 'yaoyao'], artifacts: ['changsheng-yao'], realms: ['diqiu'],
  },
  {
    id: 'yinyang-tonglu', name: '小阴间与阳间通路', era: 'jueling', period: '复苏后',
    kind: '开拓', power: 158,
    chronicle: '小阴间、阳间与大阴间以轮回路相连，世界石与场域之法成为跨界的凭据。',
    literature: '《圣墟》小阴间、阳间、场域。',
    figures: ['chufeng', 'yaoyao'], artifacts: ['shijie-shi', 'yongheng-lanjin'], realms: ['xiaoyinjian', 'yangjian'],
  },
  {
    id: 'qianshi-yiqi', name: '前史遗器重现', era: 'jueling', period: '圣墟中后',
    kind: '遗泽', power: 777,
    chronicle: '轮回之地牵出界海旧事，三世铜棺、石罐与小塔等前史遗器重见天日；前史由此不再只是传说。',
    literature: '《圣墟》三世铜棺、石罐、小塔、轮回之地。',
    figures: ['chufeng'], artifacts: ['sanshi-tongguan', 'shiguan', 'xiaota'], realms: ['gaoyuan', 'xiaoyinjian'],
  },
  {
    id: 'gaoyuan-zaixian', name: '诡异再临 · 高原始祖', era: 'gaoyuan', period: '终局前',
    kind: '动乱', power: 1188,
    chronicle: '高原真相浮出，诡异始祖发动最后的献祭；铜棺之主留下的旧因，终要由后世了结。',
    literature: '《圣墟》高原、诡异始祖、祭道。',
    figures: ['guiyi-shizu'], artifacts: ['sanshi-tongguan', 'shiguan'], realms: ['gaoyuan'],
  },
  {
    id: 'sandi-lianshou', name: '三帝联手 · 在，我一直都在', era: 'gaoyuan', period: '高原决战',
    kind: '终局', power: 1288,
    chronicle: '荒天帝、叶天帝与楚风跨书并肩，大罗剑胎、天帝鼎、无始钟同现高原，三部曲所有伏线在此收束。',
    literature: '《圣墟》三帝联手、「在，我一直都在」。',
    figures: ['shihao', 'yefan', 'chufeng'], artifacts: ['daluoluo-jiantai', 'tiandi-ding', 'wushi-zhong'], realms: ['gaoyuan', 'shangcang'],
  },
  {
    id: 'jidao-zhishang', name: '祭道之上 · 高原终局', era: 'gaoyuan', period: '终局',
    kind: '终局', power: 1288,
    chronicle: '铜棺之主的自葬之因被了结，主角们走到祭道之上，花粉祖种与三世铜棺同归寂静，诸天得存。',
    literature: '《圣墟》结局、祭道之上、超脱。',
    figures: ['chufeng', 'shihao', 'yefan'], artifacts: ['sanshi-tongguan', 'huafen-zuzhong'], realms: ['gaoyuan'],
  },
])

/** 事件按纪元分组（页面与守卫共用，不另写一份分组表）。 */
export const eventsByEra = (era) => CHRONICLE_EVENTS.filter((ev) => ev.era === era)

/** 事件 / 人物 / 器物 / 格局的 id 解析函数（由页面与守卫注入真源）。 */
export const eventById = (id) => CHRONICLE_EVENTS.find((ev) => ev.id === id)
export const figureById = (id) => TRILOGY_FIGURES.find((f) => f.id === id)
export const realmById = (id) => WORLD_REALMS.find((r) => r.id === id)
export const eraByKey = (key) => TRILOGY_ERAS.find((e) => e.key === key)
