/**
 * legacy-domain-facts.test.mjs · 空白业务域「真实档案」兜底守卫
 * ===============================================================
 * 用户反馈（12/02）：「很多进入存量工作台都是空白的，没有任何注释和内容」。
 *
 * 根因：12/01 去重删掉每个域都重复的示例内容后，约 160+ 个域只剩页头；
 *   而 legacy-page-probe 用 `html.length >= 100` 判定，页头外壳就超阈值，
 *   于是 364/364 全绿是假阳性。
 *
 * 守卫三件事：
 *   1. 展示层用真实源码档案（DomainFacts）兜底空白域，不复活示例指标 / 假动作；
 *   2. 兜底接入所有会纯留白 / 编造内容的分支（PageProto 各原型 + 9 种形态视图）；
 *   3. 探针覆盖全部 700 个域（不再跳过无 page），正文标记判定含 lp-* 自绘块。
 *
 * ⚠ 不做 i18n（用户 11/17 约定）：守卫文本为中文直给。
 */
import { ok, eq } from './harness.mjs'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8')

export default [
  ['真实档案兜底组件只展示源码抽取的事实，不编造示例', () => {
    const facts = read('src/components/LegacyDomainView/DomainFacts.jsx')
    ok(facts.includes('页面档案'), '档案卡标题缺失')
    ok(facts.includes('profile.imports'), '没有展示真实依赖库')
    ok(facts.includes('profile.dirFiles'), '没有展示真实源码文件')
    ok(facts.includes('profile.exports'), '没有展示真实导出符号')
    ok(facts.includes('page?.content?.labels'), '没有展示源项目界面文案')
    /* 诚实标注源码状态，不把空文件说成有内容 */
    ok(facts.includes('missing') && facts.includes('empty-file'), '没有如实标注源码空状态')
    ok(facts.includes('该域的模块在原项目里没有可采集的有效源码'), '全空域缺少如实说明')
    /* 绝不渲染被删掉的假内容：只查 JSX 渲染字面量，避免误匹配注释里对它的说明 */
    ok(!facts.includes('title="可执行动作"'), '档案兜底渲染了被去重删除的可执行动作卡')
    ok(!facts.includes('>示例指标<') && !facts.includes('>示例商品<'),
      '档案兜底渲染了示例指标 / 示例商品')
  }],

  ['所有会纯留白的分支都接入真实档案兜底', () => {
    const proto = read('src/components/LegacyDomainView/PageProto/index.jsx')
    ok(proto.includes("import DomainFacts from '../DomainFacts.jsx'"), '页面原型没有引入档案兜底')
    /* OtherProto：指标与动作都没有时兜底 */
    ok(/metrics\.length === 0 && actions\.length === 0 && <DomainFacts/.test(proto),
      'OtherProto 正文全空时没有档案兜底')
    /* ListProto：源项目无条目时兜底（不能只留空搜索条） */
    ok(/items\.length === 0 \?[\s\S]{0,240}<DomainFacts/.test(proto),
      'ListProto 无条目时没有档案兜底')

    const view = read('src/components/LegacyDomainView/index.jsx')
    ok(view.includes("import DomainFacts from './DomainFacts.jsx'"), '形态视图没有引入档案兜底')
    /* 12/02 升级：兜底从 4 个纯留白分支扩到 9 个——Table/Form/Chart/Dashboard/
       Detail/Settings/List/Login/Generic 全覆盖，杜绝空表 / 恒 0 KPI / 假登录表单。 */
    const factCount = (view.match(/<DomainFacts domain=\{domain\} \/>/g) || []).length
    ok(factCount >= 9, `形态视图档案兜底分支不足（当前 ${factCount}，应至少覆盖 9 种形态）`)
    ok(!/DomainComposition domain=\{domain\}/.test(view), 'GenericDomain 仍用会返回 null 的 DomainComposition 兜底')
    ok(view.includes('tree: GenericDomain'), 'tree 形态仍未注册（9 个 tree 域静默落 fallback）')
  }],

  ['页面原型无真实内容时不留编造数值 / 假交互', () => {
    const proto = read('src/components/LegacyDomainView/PageProto/index.jsx')
    /* 12/02 升级：以下编造内容在无真实数据时不再渲染，改为 DomainFacts 兜底。
       只查 JSX 渲染字面量（>文本< / onClick 文案），避免误匹配注释里对它的说明。 */
    ok(!proto.includes('>示例评价 128 条<'), '详情页仍渲染假评分人数')
    ok(!proto.includes('function pickRate'), '详情页仍按 key 长度编造评分小数')
    ok(!proto.includes('>近 7 日趋势<'), '仪表盘仍编造 D1–D7 假趋势')
    ok(!proto.includes("['概述', '快速开始', '配置', '接口', '部署']"), '文档页仍渲染假目录')
    ok(!proto.includes('>切换示例用户<'), '账户页仍渲染「切换示例用户」假交互')
    ok(!proto.includes('>绑定手机号<'), '账户页仍渲染「绑定手机号」假交互')
    ok(!proto.includes("'示例品牌'"), '首页仍渲染「示例品牌」假横幅')
    /* 有真实内容时的完整交互仍在 */
    ok(proto.includes('确认从购物车移除'), '购物车删除二次确认被误删')
    ok(proto.includes('保存配置'), '配置页保存交互被误删')
  }],

  ['探针覆盖全部业务域并用正文标记判定，杜绝假阳性', () => {
    const probe = read('scripts/legacy-page-probe.mjs')
    ok(probe.includes("'/src/components/LegacyDomainView/index.jsx'"),
      '探针没有渲染完整域视图（仍在只测 PageProto / 跳过无 page 域）')
    ok(!/if \(!domain\.page\) continue/.test(probe), '探针仍跳过无 page 域')
    ok(!/html\.length < MIN_HTML/.test(probe), '探针仍用 HTML 字符串长度判定空白（假阳性根源）')
    ok(probe.includes('hasBody(html)'), '探针没有用正文标记判定')
    ok(probe.includes("'lp-facts'") && probe.includes("'lp-card'"),
      '探针正文标记缺少 PageProto 自绘内容类，会误判有内容的页为空白')

    /* 数据真源口径：47 个项目文件（域总数由生成器输出，守卫只看文件数） */
    const files = fs.readdirSync(path.join(ROOT, 'src/data/legacy')).filter((f) => f.endsWith('.js'))
    eq(files.length, 47, '存量数据文件数变化，需同步守卫')
  }],

  ['同类业务域归并：退款列表 / 申请退款 / 退货详情只留一个 Tab', async () => {
    const helper = await import(
      pathToFileURL(path.join(ROOT, 'scripts/legacy-domain-families.mjs')).href
    )
    eq(helper.familyOf({ label: 'ApplyRefunds', name: 'app/containers/ApplyRefunds' })?.key,
      'refund', '申请退款没有被归入退款退货家族')
    const merged = helper.mergeDomainFamilies([
      { key: 'p::Refundlist', label: 'Refundlist', name: 'Refundlist', modules: [{}], columns: [{}] },
      { key: 'p::ApplyRefunds', label: 'ApplyRefunds', name: 'ApplyRefunds', modules: [{}] },
      { key: 'p::ReturnDetail', label: 'ReturnDetail', name: 'ReturnDetail', modules: [{}] },
    ])
    eq(merged.length, 1, '同类域没有被合成一个')
    eq(merged[0].label, '退款退货', '合并后没有使用统一中文家族名')
    ok(merged[0].aliases.some((a) => a.label === 'ApplyRefunds'), '被合并的原域没有留痕')
  }],

  ['生成物已落地归并，两端生成器共用同一套规则', async () => {
    const reactGen = read('scripts/legacy-port-react.mjs')
    const vueGen = read('scripts/legacy-port-vue.mjs')
    ok(reactGen.includes("from './legacy-domain-families.mjs'"), 'React 生成器没有引入归并真源')
    ok(vueGen.includes("from './legacy-domain-families.mjs'"), 'Vue 生成器没有引入归并真源')
    ok(reactGen.includes('mergeDomainFamilies(') && vueGen.includes('mergeDomainFamilies('),
      '有一端生成器没有调用归并')

    const mod = await import(pathToFileURL(path.join(ROOT, 'src/data/legacy/e-commerce-wap.js')).href)
    const refund = mod.ECOMMERCEWAP_DOMAINS.find((d) => d.label === '退款退货')
    ok(refund, '电商项目没有落地的退款退货归并域')
    ok(!mod.ECOMMERCEWAP_DOMAINS.some((d) => ['ApplyRefunds', 'Refundlist', 'ApplyReturns'].includes(d.label)),
      '退款 / 退货页仍是独立 Tab')
    ok(refund.aliases?.some((a) => a.label === 'ApplyRefunds'), '归并域缺少申请退款来源留痕')
    const labels = refund.page?.content?.labels || []
    ok(labels.includes('退款列表') && labels.includes('申请退款'),
      '归并时丢了源项目真实文案（列表 / 申请两个来源都应保留）')

    const vuePage = read('micro-apps/vue-app/src/pages/legacy/Webpool/index.vue')
    ok(vuePage.includes('findDomainByParam'), 'Vue 生成页没有兼容归并别名的深链定位')
  }],

  ['项目总览详情就地展开，模块总览深链按源码目录定位', () => {
    const lab = read('src/pages/LegacyLab/index.jsx')
    ok(lab.includes('legacy-lab__detail-slot'), '项目卡片内没有就地展开明细')
    ok(!lab.includes('expandedDetail'), '明细仍被统一渲染到整页底部（点了看不见）')
    const labStyle = read('src/pages/LegacyLab/index.scss')
    ok(labStyle.includes('grid-column: 1 / -1'), '就地明细没有占满整行')

    const modules = read('src/pages/LegacyModules/index.jsx')
    ok(modules.includes('const domainNameOf'), '模块总览仍用父目录当业务域深链')
    ok(modules.includes('encodeURIComponent(domainNameOf(row))'), '定位按钮没有改用源码目录末段')
  }],
]
