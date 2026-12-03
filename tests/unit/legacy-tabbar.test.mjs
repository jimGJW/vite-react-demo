/**
 * legacy-tabbar.test.mjs · 全部 React 存量工作台「顶部 Tabbar」守卫
 * ===============================================================
 * 用户反馈「react 项目里面 ant-tabs-nav-list 这一块适配也有问题，
 * 所有 react 主项目里面，变成 tabbar 形式，注意布局，适配」。
 *
 * 根因：58 个存量页统一用 antd <Tabs tabPosition="left">，业务域最多的
 * iws-web 有 121 个域，左侧 .ant-tabs-nav 被拉到几千像素，内容区被主容器
 * overflow-x:hidden 裁掉；.ant-tabs-nav-list 自身也没有横向滚动能力。
 *
 * 现统一改为共享 PageNav 顶部 tabbar。本守卫钉死：
 *   - 58 个页面全部接 PageNav，并开 wheelScroll + sticky；
 *   - 页面与生成器都不再残留 antd 左栏 / ant-tabs-left 样式；
 *   - 样式给轨道项设 min-width:0 / max-width，长标签省略而非撑破；
 *   - PageNav 选中项变化时自动滚进视野（?domain= 直达必须看得见）。
 *
 * ⚠ 不做 i18n（用户 11/17 约定）：守卫文本为中文直给。
 */
import { ok, eq } from './harness.mjs'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8')
const PAGE_DIR = path.join(ROOT, 'src/pages/legacy')

const dirs = fs
  .readdirSync(PAGE_DIR, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort()

export default [
  ['47 个 React 存量页面全部改为顶部 Tabbar', () => {
    eq(dirs.length, 47, 'React 存量页面数量变化，需同步守卫与生成器')
    for (const dir of dirs) {
      const rel = `src/pages/legacy/${dir}/index.jsx`
      const text = read(rel)
      ok(text.includes("import PageNav from '@components/PageNav/index.jsx'"), `${rel} 没有引入共享 PageNav`)
      ok(/<PageNav[\s\S]*?\/>/.test(text), `${rel} 没有渲染 PageNav`)
      ok(/wheelScroll/.test(text), `${rel} 的 Tabbar 没开 wheelScroll（macOS 滚轮横滑失效）`)
      ok(/sticky/.test(text), `${rel} 的 Tabbar 没开 sticky（长列表切换后要能随时换域）`)
      ok(/const navOptions = useMemo/.test(text), `${rel} 没有把业务域映射成 Tabbar 选项`)
      ok(!/<Tabs[\s>]/.test(text), `${rel} 仍在使用 antd Tabs`)
      ok(!/import \{[^}]*\bTabs\b/.test(text), `${rel} 仍从 antd 导入 Tabs`)
      ok(!/tabPosition\s*=\s*"left"/.test(text), `${rel} 仍有左侧 Tabs 布局`)
      ok(!/ant-tabs-left/.test(text), `${rel} 仍引用 ant-tabs-left 选择器`)
    }
  }],

  ['47 个存量页样式不再依赖左侧 Tab 栏', () => {
    for (const dir of dirs) {
      const rel = `src/pages/legacy/${dir}/index.scss`
      const text = read(rel)
      ok(/\.lw-tabbar/.test(text), `${rel} 缺少 Tabbar 页面级样式`)
      ok(/min-width:\s*0/.test(text), `${rel} 的 Tabbar 项没有 min-width:0（flex 子项撑破容器）`)
      ok(/max-width:\s*\d+px/.test(text), `${rel} 的长标签没有 max-width 约束`)
      ok(!/ant-tabs-left/.test(text), `${rel} 仍残留 ant-tabs-left 样式`)
    }
  }],

  ['生成器是 Tabbar 体例的唯一真源', () => {
    const gen = read('scripts/legacy-port-react.mjs')
    ok(gen.includes("import PageNav from '@components/PageNav/index.jsx'"), '生成器模板没有引入 PageNav')
    ok(/tabPosition\s*=\s*"left"/.test(gen) === false, '生成器模板仍会产出左侧 Tabs')
    ok(!/ant-tabs-left/.test(gen), '生成器样式模板仍会产出 ant-tabs-left')
    ok(/wheelScroll/.test(gen), '生成器模板没有开启 wheelScroll')
    ok(/sticky/.test(gen), '生成器模板没有开启 sticky')
  }],

  ['PageNav 选中项变化时滚进视野', () => {
    const src = read('src/components/PageNav/index.jsx')
    ok(/data-pg-value/.test(src), 'PageNav 按钮没有稳定标识，无法定位选中项')
    ok(/dataset\.pgValue/.test(src), 'PageNav 没有按选中值查找按钮')
    ok(/getBoundingClientRect\(\)/.test(src), 'PageNav 没有用几何位置计算滚动偏移')
    ok(/scrollLeft\s*=/.test(src), 'PageNav 选中项变化时没有改 scrollLeft')
    ok(!/\.scrollIntoView\(/.test(src), 'PageNav 不应调用 scrollIntoView（会连带滚动整页）')
  }],
]
