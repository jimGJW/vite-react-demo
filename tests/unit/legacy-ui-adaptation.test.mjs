/**
 * legacy-ui-adaptation.test.mjs · React 存量工作台 UI / 适配 / 功能闭环守卫
 * ===============================================================
 * 用户诉求：「react 主项目下的重新处理下适配、UI，把所有功能补充完整，
 * 并设计出比较完善的 UI」。
 *
 * 本守卫钉死本轮修复的四个真实缺陷，防止生成器重跑或手工改动把问题带回来：
 *   1. 页面层零 padding、且无响应式断点（与已加大的 Vue 版留白不对齐）；
 *   2. .lw-card overflow:hidden + 业务表格无 scroll.x → 横向内容被裁掉且无滚动条；
 *   3. 返回入口是无 href 的 <a>；空域时 Card 里是 null（整块空白）；
 *   4. 详情 / 设置 / 表单 / 登录 / 通用动作是静态展示或空壳按钮。
 *
 * ⚠ 不做 i18n（用户 11/17 约定）：守卫文本为中文直给。
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { ok, eq } from './harness.mjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8')
const PAGE_DIR = path.join(ROOT, 'src/pages/legacy')
const dirs = fs
  .readdirSync(PAGE_DIR, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort()

export default [
  ['47 个页面补齐留白、响应式与空状态', () => {
    eq(dirs.length, 47, 'React 存量页面数量变化，需同步守卫与生成器')
    for (const dir of dirs) {
      const jsx = read(`src/pages/legacy/${dir}/index.jsx`)
      const scss = read(`src/pages/legacy/${dir}/index.scss`)

      /* 留白：父容器 --pad 已有 14–28px，这里补差值到 28/36/40 视觉口径 */
      ok(/padding:\s*0 8px 12px/.test(scss), `${dir} 缺少桌面留白补偿`)
      ok(/max-width:\s*1100px/.test(scss), `${dir} 缺少 1100px 断点`)
      ok(/max-width:\s*720px/.test(scss), `${dir} 缺少 720px 断点`)

      /* 横向内容不能被外层裁切（表格自己有 scroll.x） */
      ok(!/\.lw-card\s*\{[^}]*overflow:\s*hidden/.test(scss), `${dir} 的 .lw-card 仍裁切横向内容`)

      /* 返回入口：真实 <Link> 可新标签打开，且目标是存量工作台而非「项目总览」 */
      ok(jsx.includes('<Link className="lw-back" to="/legacy/intro"'),
        `${dir} 的返回入口没有指向存量工作台`)
      ok(!/<Button[\s\S]{0,160}className="lw-back"/.test(jsx), `${dir} 仍用仅 onClick 的 Button 做返回`)
      ok(!/<a className="lw-back"/.test(jsx), `${dir} 仍用无 href 的 a 标签做返回`)
      ok(jsx.includes('Workbench key={domainParam || \'\'}'), `${dir} 的 ?domain= 深链不同步`)
      ok(jsx.includes('该项目暂无可展示的业务域'), `${dir} 空域时仍是白板`)
    }
  }],

  ['生成器是 UI / 适配模板的唯一真源', () => {
    const gen = read('scripts/legacy-port-react.mjs')
    ok(gen.includes('padding: 0 8px 12px'), '生成器没写桌面留白补偿')
    ok(gen.includes('@media (max-width: 1100px)'), '生成器没写 1100px 断点')
    ok(gen.includes('@media (max-width: 720px)'), '生成器没写 720px 断点')
    ok(gen.includes('该项目暂无可展示的业务域'), '生成器没写空状态')
    ok(gen.includes('<Link className="lw-back" to="/legacy/intro"'), '生成器没写返回工作台入口')
    ok(gen.includes("Workbench key={domainParam || ''}"), '生成器没写深链同步 key')
    ok(!/function renderStyleFile\(project\)/.test(gen), '生成器样式函数没接 dir，注释仍会指错目录')
    ok(/function renderStyleFile\(project, dir\)/.test(gen), '生成器样式函数签名未带 dir')
  }],

  ['业务域表格全部具备横向滚动', () => {
    const src = read('src/components/LegacyDomainView/index.jsx')
    const tailCount = (src.match(/<Table\b/g) || []).length
    eq(tailCount, 3, 'LegacyDomainView 表格数量变化，请确认新表也带 scroll.x')
    ok(
      (src.match(/scroll=\{\{ x: 'max-content' \}\}/g) || []).length >= 3,
      '不是所有业务表格都配置了横向滚动，窄屏内容会被裁掉',
    )
    /* 模块明细表（原 x:860）已随公共区块去重移出逐域页面 */
  }],

  ['详情 / 设置 / 表单 / 登录 / 通用形态不是空壳', () => {
    const src = read('src/components/LegacyDomainView/index.jsx')
    ok(/function DetailDomain[\s\S]*?选择记录/.test(src), '详情域没有记录切换')
    ok(/function DetailDomain[\s\S]*?编辑本条/.test(src), '详情域没有编辑入口')
    ok(/function SettingsDomain[\s\S]*?放弃修改/.test(src), '设置域没有回滚入口')
    ok(/function FormDomain[\s\S]*?提交记录/.test(src), '表单提交后没有可见记录')
    ok(/function LoginDomain[\s\S]*?rules=\{\[\{ required: true/.test(src), '登录表单没有必填校验')
    /* 12/01 去重：GenericDomain 的「可执行动作」卡片已删（每页重复的占位），
       真动作改由功能反向索引页按功能聚合；这里钉死它不再复活。 */
    ok(/function GenericDomain[\s\S]*?结构化字段/.test(src), '通用形态没有真实字段区')
    ok(!/function GenericDomain[\s\S]*?title="可执行动作"/.test(src), '通用形态的可执行动作占位复活了')
    ok(/Modal\.confirm/.test(src), '删除操作没有二次确认')
  }],

  ['样式层响应式覆盖到原型与导航', () => {
    const domainScss = read('src/components/LegacyDomainView/index.scss')
    const protoScss = read('src/components/LegacyDomainView/PageProto/proto.scss')
    const navScss = read('src/components/PageNav/PageNav.scss')
    ok(/@media \(max-width: 900px\)/.test(domainScss), '域视图缺少 900px 断点')
    ok(/@media \(max-width: 640px\)/.test(domainScss), '域视图缺少 640px 断点')
    ok(/@media \(max-width: 900px\)/.test(protoScss), '页面原型横幅缺少 900px 断点')
    ok(/@media \(max-width: 640px\)/.test(protoScss), '页面原型缺少 640px 断点')
    ok(/@media \(max-width: 900px\)/.test(navScss), 'Tabbar 缺少 900px 断点')
    ok(/min-width:\s*0/.test(navScss), 'Tabbar 轨道缺少 min-width:0')
  }],

  ['购物车结算与删除状态一致', () => {
    const src = read('src/components/LegacyDomainView/PageProto/index.jsx')
    const start = src.indexOf('setCheckedOut({ count: selectedCount')
    const checkout = src.slice(start, start + 500)
    ok(/setItems\(\[\]\)/.test(checkout), '结算后没有清空购物车')
    ok(/setSelected\(\[\]\)/.test(checkout), '结算后没有清空选中项')
    ok(/确认从购物车移除/.test(src), '购物车删除没有二次确认')
    ok(!/title="内容列表"/.test(src), '重复的内容列表表又回来了')
  }],

  ['全空项目已彻底移除且扫描器有防复活规则', () => {
    const vacants = ['ai-agent-day03', 'python-knowledge']
    for (const slug of vacants) {
      ok(!fs.existsSync(path.join(ROOT, 'src/pages/legacy', slug)), `${slug} 的页面目录又回来了`)
      ok(!fs.existsSync(path.join(ROOT, 'src/data/legacy', `${slug}.js`)), `${slug} 的数据文件又回来了`)
      ok(!read('src/pages/legacy/registry.js').includes(slug), `${slug} 又在注册表里`)
      ok(!read('src/lib/legacy/manifest.js').includes(slug), `${slug} 又在菜单清单里`)
      ok(!read('src/lib/legacy/sources/registry.js').includes(slug), `${slug} 又在源码索引里`)
    }
    const scan = read('scripts/legacy-scan.mjs')
    ok(/function isVacantProject\(p\)/.test(scan), '扫描器缺少全空项目过滤函数')
    ok(/isVacantProject\(p\)/.test(scan.split('function main()')[1] || ''), '扫描器主流程没有调用过滤函数')
    ok(/所有模块均无源码内容/.test(read('src/lib/legacy/projects.js')), '被剔除的全空项目没有留痕')
  }],

  ['相似项目已去重，每组只保留一个', () => {
    const dropped = {
      'hc-apm-mobile-ib': 'hc-apm-mobile',
      'hc-apm-mobile-old': 'hc-apm-mobile',
      'hc-apm-monitor-new': 'hc-apm-monitor-web',
      'hc-apm-monitor': 'hc-apm-monitor-web',
      'hc-apm-pad-inhouseteam': 'hc-apm-pad',
      'rcc-dashboar': 'iot-rcc-dashboard',
      'hc-apm-xinhe': 'iot-rcc-dashboard',
      'hc-apm-local-defend': 'hc-apm-local-admin',
      'hc-apm-web-page': 'hc-mvs-frontend-pc',
    }
    const registry = read('src/pages/legacy/registry.js')
    const manifest = read('src/lib/legacy/manifest.js')
    for (const [slug, kept] of Object.entries(dropped)) {
      ok(!fs.existsSync(path.join(ROOT, 'src/pages/legacy', slug)), `${slug} 的页面目录又回来了`)
      ok(!registry.includes(`"${slug}":`), `${slug} 又在注册表里`)
      ok(!manifest.includes(`"slug": "${slug}"`), `${slug} 又在菜单清单里`)
      ok(registry.includes(`"${kept}":`), `保留项 ${kept} 反而丢失了`)
    }
    const scan = read('scripts/legacy-scan.mjs')
    ok(/SIMILAR_DROP/.test(scan), '扫描器缺少相似项目去重表')
    ok(/内容与 \$\{keepInstead\} 高度重合/.test(scan), '扫描器没有对去重项留痕')
  }],

  ['条目推导只取真实文案、不补同名示例卡片', () => {
    const react = read('src/components/LegacyDomainView/PageProto/data.js')
    const vue = read('micro-apps/vue-app/src/lib/legacy-page-proto-data.js')
    /* 12/01 去重：示例商品池与「· 示例 N」后缀已删，条目数不超过真实文案数 */
    ok(!react.includes('ITEM_POOL'), '示例商品池未清除')
    ok(!react.includes('示例 ${round + 1}'), '仍在补同名示例卡片')
    ok(/if \(!nameLabels\.length\) return out/.test(react), '无真实文案时没有留空')
    eq(react, vue, 'Vue / React 页面推导源码必须字节一致')
  }],
]
