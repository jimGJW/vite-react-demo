/**
 * color-icons.test.mjs · 本地彩色图标集守卫
 * ===============================================================
 * 用户 12/02 要求：全站 icon 更高亮，使用 iconfont 风格彩色图标。
 * 本项目不依赖外网 iconfont CDN：path 从 antd icons-svg 离线提取到
 * ColorIcon/icons.js，运行时纯本地渲染（双色渐变 + 微发光），SSR 安全。
 *
 * 钉死：
 *   1. 图标数据完整（path 非空 / 配色齐全 / 两端字节一致）；
 *   2. 侧栏导航全部走 ColorIcon（12/16 定稿 103+ 处），按钮等操作图标保留 antd；
 *   3. 页头（五模块页 + 47 生成页 + Vue 生成页）已落地彩色图标；
 *   4. 全局图标提亮样式仍在；渐变 id 用 useId / uid 派生（SSR 不冲突）。
 */
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8')

export default [
  ['图标数据完整：path / viewBox / 双色配色齐全，两端字节一致', async () => {
    const { COLOR_ICONS, ICON_PALETTES, iconNames } = await import(
      pathToFileURL(path.join(ROOT, 'src/components/ColorIcon/icons.js')).href
    )
    assert.ok(iconNames.length >= 80, `图标数量不足：${iconNames.length}`)
    for (const name of iconNames) {
      const icon = COLOR_ICONS[name]
      assert.ok(icon.viewBox, `${name} 缺 viewBox`)
      assert.ok(Array.isArray(icon.paths) && icon.paths.length > 0, `${name} 缺 path`)
      const colors = ICON_PALETTES[name]
      assert.ok(colors && colors.length === 2 && colors.every((c) => /^#[0-9a-fA-F]{6}$/.test(c)),
        `${name} 配色不完整：${JSON.stringify(colors)}`)
    }
    for (const must of ['Home', 'Robot', 'Code', 'FolderOpen', 'Appstore', 'Bulb', 'Cluster']) {
      assert.ok(COLOR_ICONS[must], `缺少导航/页头核心图标 ${must}`)
    }
    assert.equal(
      read('src/components/ColorIcon/icons.js'),
      read('micro-apps/vue-app/src/components/color-icon-data.js'),
      'React / Vue 两端图标数据不一致',
    )
  }],

  ['侧栏导航彩色图标全量覆盖，操作按钮仍用 antd', () => {
    /* 12/16：6 个文档分类 menu + 2 个生产取证页留 AI 文档组，
       7 个范式案例页归 Agent 框架组，实测 103 处；下限按当前实际值钉死。 */
    const nav = read('src/layouts/Layout.jsx')
    const colored = (nav.match(/icon: <ColorIcon name="/g) || []).length
    assert.ok(colored >= 103, `侧栏彩色图标只落地 ${colored} 处（应 ≥103）`)
    /* 导航字段里不应再有 Outlined（操作按钮不在 icon: 字段里，不受影响） */
    const navOutlined = (nav.match(/icon: <[A-Za-z]+Outlined/g) || []).length
    assert.equal(navOutlined, 0, `侧栏导航仍有 ${navOutlined} 处单色图标`)
    assert.ok(nav.includes("import ColorIcon from '../components/ColorIcon/index.jsx'"),
      'Layout 未引入 ColorIcon')
    /* 顶栏折叠 / 搜索 / 返回等操作图标保留 antd 语义色 */
    for (const keep of ['MenuFoldOutlined', 'MenuUnfoldOutlined', 'SearchOutlined', 'DownOutlined']) {
      assert.ok(nav.includes(keep), `操作图标 ${keep} 被误删`)
    }
  }],

  ['页头：五模块页 + 两端生成页全部落地彩色图标', () => {
    for (const [file, needle] of [
      ['src/pages/LegacyLab/index.jsx', '<ColorIcon name="Appstore"'],
      ['src/pages/LegacyIntro/index.jsx', '<ColorIcon name="Appstore"'],
      ['src/pages/LegacyFeatures/index.jsx', '<ColorIcon name="Cluster"'],
      ['src/pages/LegacyModules/index.jsx', '<ColorIcon name="Appstore"'],
      ['src/pages/LegacyMethods/index.jsx', '<ColorIcon name="Bulb"'],
      ['scripts/legacy-port-react.mjs', '<ColorIcon name="FolderOpen" size={20} />'],
      ['scripts/legacy-port-vue.mjs', '<ColorIcon name="FolderOpen" :size="22" />'],
    ]) {
      assert.ok(read(file).includes(needle), `${file} 页头未落地彩色图标`)
    }
    /* 生成器已重跑：47 React + 14 Vue 生成页都带组件 import 与页头调用 */
    const reactPages = fs.readdirSync(path.join(ROOT, 'src/pages/legacy'), { withFileTypes: true })
      .filter((e) => e.isDirectory() && e.name !== 'components')
    for (const dir of reactPages) {
      const page = read(`src/pages/legacy/${dir.name}/index.jsx`)
      assert.ok(page.includes("import ColorIcon from '@components/ColorIcon/index.jsx'"),
        `${dir.name} 生成页缺 ColorIcon import`)
      assert.ok(page.includes('<ColorIcon name="FolderOpen"'), `${dir.name} 页头未用彩色图标`)
    }
    const vuePages = fs.readdirSync(path.join(ROOT, 'micro-apps/vue-app/src/pages/legacy'), { withFileTypes: true })
      .filter((e) => e.isDirectory())
    for (const dir of vuePages) {
      const page = read(`micro-apps/vue-app/src/pages/legacy/${dir.name}/index.vue`)
      assert.ok(page.includes('components/color-icon.vue'), `${dir.name} Vue 页缺 ColorIcon`)
      assert.ok(/<h1[^>]*>\s*<ColorIcon name="\w+"/.test(page), `${dir.name} Vue 页头未用彩色图标`)
    }
  }],

  ['SSR 安全与全局提亮：渐变 id 逐实例派生，antd 图标仍有提亮', () => {
    const react = read('src/components/ColorIcon/index.jsx')
    assert.ok(react.includes('useId()'), 'React ColorIcon 渐变 id 未用 useId（SSR 多实例会冲突）')
    assert.ok(react.includes('COLOR_ICONS[name] || COLOR_ICONS.Appstore'), '未知 name 无兜底')
    const vue = read('micro-apps/vue-app/src/components/color-icon.vue')
    assert.ok(vue.includes('getCurrentInstance') && vue.includes('uid'), 'Vue ColorIcon 渐变 id 未逐实例派生')
    const global = read('src/index.scss')
    assert.ok(/\.anticon\s*\{[\s\S]*?brightness\(/.test(global), '全局 antd 图标提亮样式丢失')
    assert.ok(global.includes('.ant-btn-dangerous .anticon'), 'danger 按钮图标语义色保护丢失')
  }],
]
