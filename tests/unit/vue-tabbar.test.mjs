/**
 * vue-tabbar.test.mjs · Vue 子应用存量工作台「顶部 Tabbar」守卫
 * ===============================================================
 * 与 React 侧 tests/unit/legacy-tabbar.test.mjs 同口径：
 * 用户要求「子项目 vue 也需要同样处理」。14 个生成页原先统一用
 * <el-tabs tab-position="left">：域多时左栏把内容挤出屏幕，
 * .el-tabs__nav-wrap 同样没有横滑能力。
 *
 * 现统一走共享 components/legacy-page-nav.vue 顶部 tabbar。本守卫钉死：
 *   - 14 个生成页全部接入、开 sticky + 滚轮横滑、无 el-tabs 左栏；
 *   - 生成器模板同步改造，重跑生成器不会回退；
 *   - 共享组件守住五条布局铁律（min-width / 可见滚动条 / 滚轮边界放行 /
 *     选中滚进视野只改 scrollLeft / sticky 吸顶）；
 *   - 两个手工精修页（VehicleConfig / DealerWorkbench）本来就是顶部 el-tabs，
 *     保持各自业务布局，不被生成器的改造误伤。
 *
 * ⚠ 不做 i18n（用户 11/17 约定）：守卫文本为中文直给。
 */
import { ok, eq } from './harness.mjs'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8')
const PAGE_DIR = path.join(ROOT, 'micro-apps/vue-app/src/pages/legacy')
const NAV_REL = 'micro-apps/vue-app/src/components/legacy-page-nav.vue'
const GEN_REL = 'scripts/legacy-port-vue.mjs'

const generatedDirs = fs
  .readdirSync(PAGE_DIR, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .filter((entry) =>
    fs.existsSync(path.join(PAGE_DIR, entry.name, 'index.vue')) &&
    fs.readFileSync(path.join(PAGE_DIR, entry.name, 'index.vue'), 'utf8').includes('class="lvw-page"'),
  )
  .map((entry) => entry.name)
  .sort()

const navSrc = read(NAV_REL)
const genSrc = read(GEN_REL)
const rxNavSrc = read('src/components/PageNav/index.jsx')
const rxNavStyle = read('src/components/PageNav/PageNav.scss')

export default [
  ['14 个 Vue 生成页全部改为顶部 Tabbar', () => {
    eq(generatedDirs.length, 14, 'Vue 生成页数量变化，需同步守卫与生成器')
    for (const dir of generatedDirs) {
      const rel = `micro-apps/vue-app/src/pages/legacy/${dir}/index.vue`
      const text = read(rel)
      ok(text.includes("import LegacyPageNav from '../../../components/legacy-page-nav.vue'"),
        `${rel} 没有引入共享 tabbar`)
      ok(/<legacy-page-nav[\s\S]*?\/>/.test(text), `${rel} 没有渲染顶部 tabbar`)
      ok(/wheel-scroll/.test(text), `${rel} 的 tabbar 没开滚轮横滑`)
      ok(/\bsticky\b/.test(text), `${rel} 的 tabbar 没开 sticky`)
      ok(/const navOptions = computed/.test(text), `${rel} 没有把业务域映射成 tabbar 选项`)
      ok(/const d = computed\(\(\) => current\.value\)/.test(text),
        `${rel} 没有把当前域暴露给模板（域内容会整片消失）`)
      ok(/class="lvw-domain-outer"/.test(text), `${rel} 的域内容外层容器缺失`)
      ok(!/el-tabs/.test(text), `${rel} 仍在使用 el-tabs`)
      ok(!/tab-position="left"/.test(text), `${rel} 仍有左侧竖排 Tab`)
      ok(!/class="lvw-tabs"/.test(text), `${rel} 仍残留左侧 Tab 样式`)
    }
  }],

  ['生成器模板已是顶部 Tabbar，重跑不会回退', () => {
    ok(genSrc.includes('<legacy-page-nav'), '生成器仍生成 el-tabs 左栏')
    ok(genSrc.includes("import LegacyPageNav from '../../../components/legacy-page-nav.vue'"),
      '生成器没有导入共享 tabbar')
    ok(!/tab-position="left"/.test(genSrc), '生成器模板仍有左侧竖排 Tab')
    ok(!/:deep\(\.el-tabs__header\.is-left\)/.test(genSrc), '生成器仍保留左栏滚动样式')
    ok(genSrc.includes('.lvw-domain-outer'), '生成器没有给域内容容器留最小宽度')
    ok(genSrc.includes('const navOptions = computed'), '生成器没有映射业务域选项')
  }],

  ['Vue 共享 tabbar 守住滚动与布局铁律', () => {
    ok(/min-width:\s*0/.test(navSrc), 'tabbar 根 / 轨道没有 min-width: 0（overflow-x 永不触发）')
    ok(/overflow-x:\s*auto/.test(navSrc), '横向轨道没有 overflow-x: auto')
    ok(/scrollbar-width:\s*thin/.test(navSrc), '滚动条被隐藏，用户看不出右边还有域')
    ok(!/scrollbar-width:\s*none/.test(navSrc), '滚动条被强制隐藏')
    ok(!/::-webkit-scrollbar[\s\S]{0,100}display:\s*none/.test(navSrc),
      '滚动条被 display:none 藏掉（窄屏隐藏 label 是允许的）')
    ok(/position:\s*sticky/.test(navSrc), 'tabbar 没有吸顶样式')
    ok(/data-pg-value/.test(navSrc), '按钮没有稳定的定位属性，选中项无法滚进视野')
    ok(/:aria-selected="modelValue === o\.value"/.test(navSrc), '选中态没有无障碍标记')
    ok(/\.is-active/.test(navSrc), '选中项没有实色高亮样式')
    ok(/@media \(max-width: 640px\)/.test(navSrc), '窄屏没有收紧 tabbar 间距')
  }],

  ['滚轮横滑在两端放行，不困住页面滚动', () => {
    ok(/Math\.abs\(event\.deltaY\) <= Math\.abs\(event\.deltaX\)/.test(navSrc),
      '横向手势被错误接管')
    ok(/el\.scrollLeft \+ event\.deltaY/.test(navSrc), '纵向滚轮没有转成横向滚动')
    ok(/next <= 0 \|\| next >= max/.test(navSrc), '到达轨道两端没有放行')
    ok(/event\.preventDefault\(\)/.test(navSrc), '轨道中间没有阻止默认纵向滚动')
    ok(/if \(!props\.wheelScroll\) return/.test(navSrc), 'wheelScroll 开关失效')
  }],

  ['选中项滚进视野只改轨道 scrollLeft', () => {
    ok(/function scrollActiveIntoView/.test(navSrc), '缺少选中项定位函数')
    ok(/el\.scrollLeft = Math\.max\(0, left - 12\)/.test(navSrc), '左侧越界没有回滚')
    ok(/el\.scrollLeft = right - el\.clientWidth \+ 12/.test(navSrc), '右侧越界没有回滚')
    ok(!/\.scrollIntoView\(/.test(navSrc),
      '调用了 scrollIntoView，会连带滚动整个页面（qiankun 宿主的唯一滚动容器）')
    ok(/watch\(\s*\(\) => props\.modelValue/.test(navSrc), '切换域后没有重新定位')
  }],

  ['两端 tabbar 关键行为对齐', () => {
    for (const [name, src, style] of [
      ['React', rxNavSrc, rxNavStyle],
      ['Vue', navSrc, navSrc],
    ]) {
      ok(/min-width:\s*0/.test(style), `${name} 侧样式缺少 min-width: 0`)
      ok(/overflow-x:\s*auto/.test(style), `${name} 侧样式缺少 overflow-x: auto`)
      ok(/scrollbar/.test(style), `${name} 侧滚动条设置丢失`)
      ok(/sticky/.test(style), `${name} 侧样式缺少 sticky`)
      ok(/scrollLeft/.test(src), `${name} 侧没有横向滚动态`)
      ok(!/\.scrollIntoView\(/.test(src), `${name} 侧误用 scrollIntoView`)
    }
  }],

  ['手工精修页保留各自业务布局，不被误伤', () => {
    const vc = read('micro-apps/vue-app/src/pages/legacy/VehicleConfig/index.vue')
    const dw = read('micro-apps/vue-app/src/pages/legacy/DealerWorkbench/index.vue')
    ok(/<el-tabs/.test(vc) && /class="vc-tabs"/.test(vc), 'VehicleConfig 顶部 Tab 被误删')
    ok(/<el-tabs/.test(dw) && /class="dw-tabs"/.test(dw), 'DealerWorkbench 顶部 Tab 被误删')
    ok(!/tab-position="left"/.test(vc) && !/tab-position="left"/.test(dw),
      '手工页退化成左侧竖排 Tab')
  }],
]
