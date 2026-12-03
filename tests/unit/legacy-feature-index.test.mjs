/**
 * legacy-feature-index.test.mjs · 功能反向索引 + 重复占位去重守卫
 * ===============================================================
 * 用户反馈（12/01）：「可执行动作 / 我的菜单 / 示例指标 / 该业务域未抽取到
 * 配置项等等不都是一样的吗，为什么你没有进行剔除」+「每个功能在哪个项目里面
 * 出现，反向整理，避免不同项目下面功能模块一样的情况」。
 *
 * 本守卫钉死两件事：
 *   1. 反向索引页存在且接线完整（loader → lazy → Route → allLoaders → nav →
 *      pageMeta → SSR target），数据取自唯一真源 aggregateFeatures()；
 *   2. 那批逐域重复的占位区块 / 示例补足文案不得在两端复活。
 *
 * ⚠ 不做 i18n（用户 11/17 约定）：守卫文本为中文直给。
 */
import { ok, eq } from './harness.mjs'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8')

export default [
  ['反向索引页接线完整（loader → lazy → Route → nav → meta）', () => {
    const app = read('src/App.jsx')
    ok(app.includes('loadLegacyFeatures'), 'App.jsx 没有 features 页的 loader')
    ok(app.includes('const LegacyFeatures = lazy(loadLegacyFeatures)'), 'features 页没有 lazy 包装')
    ok(app.includes('path="legacy/features"'), 'App.jsx 没有 features 路由')
    ok(/allLoaders[\s\S]*?loadLegacyFeatures/.test(app), 'features 页没有进 allLoaders 预热')
    /* 必须放在 legacy/:slug 之前，否则被动态路由吃掉 */
    ok(
      app.indexOf('path="legacy/features"') < app.indexOf('path="legacy/:slug"'),
      'features 路由必须放在 legacy/:slug 之前',
    )
    const nav = read('src/layouts/Layout.jsx')
    ok(nav.includes("key: 'group-legacy'"), '侧栏缺少存量项目分组')
    ok(nav.includes('LEGACY_HUB_ITEMS.map('), '侧栏缺少五模块工作台菜单项')
    /* 18 轮：五模块回归侧栏 menu，功能索引是其中一个真实菜单项 */
    ok(nav.includes("value: '/legacy/features'") || nav.includes('LEGACY_HUB_ITEMS.map('),
      '功能索引没有作为侧栏菜单项')
    ok(nav.includes('LEGACY_HUB_ITEMS.map('), '侧栏没有从真源派生五模块菜单')
    /* 路由清单唯一真源仍是 hub.js */
    const hubLib = read('src/lib/legacy/hub.js')
    ok(hubLib.includes("value: '/legacy/features'"), '功能索引没有登记到路由清单真源')
    const meta = read('src/lib/pageMeta.js')
    ok(meta.includes("'/legacy/features': {"), 'pageMeta 没有登记 features 路由')
    const ssr = read('scripts/ssr-smoke.mjs')
    ok(ssr.includes('LegacyFeatures 功能反向索引'), 'SSR 冒烟没有覆盖 features 页')
  }],

  ['反向索引页以功能为主体、数据取自唯一真源', () => {
    const page = read('src/pages/LegacyFeatures/index.jsx')
    ok(page.includes('aggregateFeatures'), '没有使用唯一真源 aggregateFeatures()')
    ok(page.includes('projectSlug'), '项目跳转没有走 slug 反查')
    ok(page.includes('childrenColumnName="__legacy_no_tree__"'), '表格没有防 children 树递归')
    ok(page.includes('出现在哪些项目'), '没有「出现在哪些项目」列')
    ok(page.includes('仅跨项目能力'), '没有跨项目能力筛选')
    ok(page.includes('min-width: 0') === false, 'JSX 里不该写 CSS（样式在 scss）')
    const scss = read('src/pages/LegacyFeatures/index.scss')
    ok(/min-width: 0/.test(scss), '反向索引页缺少横向滚动的 min-width:0')
    ok(/@media \(max-width: 720px\)/.test(scss), '反向索引页缺少窄屏适配')
  }],

  ['反向聚合数据一次成表，不做二次硬编码', () => {
    const lib = read('src/lib/legacy/index.js')
    ok(/export function aggregateFeatures\(projects = PROJECTS\)/.test(lib),
      '唯一真源缺少可传项目集合的 aggregateFeatures()')
    ok(/entry\.projects\.push/.test(lib), '聚合没有记录出现的项目')
    /* 12/01 用户要求：React 主站只聚合 React 项目，Vue 体系不在这里出现 */
    const page = read('src/pages/LegacyFeatures/index.jsx')
    ok(/aggregateFeatures\(REACT_PROJECTS\)/.test(page), '反向索引没有限定 React 主站项目')
    ok(!/host === 'vue'/.test(page), '反向索引仍残留 Vue 体系分支')
    const d = read('src/data/legacy/eds-react.js')
    ok(d.length > 0, '数据文件不可读')
  }],

  ['React 原型不再补示例占位（指标 / 菜单 / 动作 / 配置 / 参数）', () => {
    const proto = read('src/components/LegacyDomainView/PageProto/index.jsx')
    ok(!proto.includes('title="我的菜单"'), '「我的菜单」写死侧栏复活了')
    ok(!proto.includes('全部订单'), '兜底菜单项复活了')
    ok(!proto.includes('description="该页面未抽到配置项"'), '配置项空态占位复活了')
    ok(!proto.includes('该页面未抽到可执行动作'), '空动作占位复活了')
    ok(!proto.includes('该页面未抽到结构化参数'), '空参数占位复活了')
    const view = read('src/components/LegacyDomainView/index.jsx')
    ok(!view.includes('description="该业务域未抽取到配置项"'), '域配置项空态占位复活了')
    ok(!/label: '可执行动作'/.test(view), '看板兜底「可执行动作」计数复活了')
    ok(!/function GenericDomain[\s\S]*?title="可执行动作"/.test(view), '通用形态动作卡片复活了')
  }],

  ['两端推导源码字节一致且无示例补足池', () => {
    const react = read('src/components/LegacyDomainView/PageProto/data.js')
    const vue = read('micro-apps/vue-app/src/lib/legacy-page-proto-data.js')
    eq(vue, react, 'Vue / React 推导源码必须字节一致')
    for (const bad of [
      '示例指标 ${i + 1}',
      '示例板块 ${String.fromCharCode(65 + i)}',
      '示例选项 ${String.fromCharCode(65 + i)}',
      "['提交', '重置', '导出', '刷新', '更多']",
      "['全部', '待处理', '进行中', '已完成', '已关闭']",
    ]) {
      ok(!react.includes(bad), `推导源码仍含示例补足代码：${bad}`)
    }
    ok(!react.includes('ITEM_POOL'), '示例商品池未清除')
    ok(/if \(!out\.length\) return \[\]/.test(react), '选项推导缺少空数组早退')
  }],

  ['Vue 子应用原型与生成页同步去占位', () => {
    const proto = read('micro-apps/vue-app/src/components/legacy-page-proto.vue')
    ok(!proto.includes('<template #header>我的菜单</template>'), 'Vue 账户页菜单占位复活了')
    ok(!proto.includes('description="该页面未抽到可执行动作"'), 'Vue 空动作占位复活了')
    const gen = read('scripts/legacy-port-vue.mjs')
    ok(!gen.includes('description="该业务域未抽取到配置项"'), 'Vue 生成器仍有配置项空态占位')
    ok(!gen.includes("label: '可执行动作'"), 'Vue 生成器仍有动作兜底计数')
    const files = fs.readdirSync(path.join(ROOT, 'micro-apps/vue-app/src/pages/legacy'), {
      withFileTypes: true,
    }).filter((e) => e.isDirectory()).map((e) => e.name)
    /* 只抽查生成页：手工精修页的 el-tabs 不在去重口径内 */
    const generated = files.filter((d) => d !== 'VehicleConfig' && d !== 'DealerWorkbench')
    ok(generated.length > 0, '没有可检查的生成页')
    for (const dir of generated) {
      const src = read(`micro-apps/vue-app/src/pages/legacy/${dir}/index.vue`)
      ok(!src.includes('description="该业务域未抽取到配置项"'), `${dir} 的配置项空态占位复活了`)
      ok(!src.includes("label: '可执行动作'"), `${dir} 的动作兜底计数复活了`)
    }
  }],
]
