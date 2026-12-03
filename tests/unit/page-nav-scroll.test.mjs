/**
 * 顶部导航条（PageNav）横向滚动契约单测
 * ===============================================================
 * 背景（真实缺陷）：存量项目总览页 `/legacy` 的「全部技术栈」筛选条
 * 横向排布 13 个条目，用户反馈「无法滑动」——后面的技术栈点不到。
 *
 * 根因有两层，都不是「少写了个 overflow」：
 *   1. `.__track` 是 flex item，而 flex item 的 `min-width` 默认是 `auto`
 *      （= 内容宽度）。不显式置 0，它永远不会收缩，`overflow-x` 也就永远
 *      不触发——内容直接溢出 nav，被主容器（`.app-main-scroll` 的
 *      `overflow-x: hidden`）裁掉，表现为「内容被裁且没有滚动条」。
 *   2. 横向滚动条被 `scrollbar-width: none` / `::-webkit-scrollbar{display:none}`
 *      整个隐藏了。macOS 上纵向滚轮默认也不驱动 `overflow-x` 容器，
 *      于是鼠标用户既看不到滚动条、也滑不动。
 *
 * 这里把三条不变量钉死：
 *   - 轨道必须可收缩（min-width: 0）+ 可横向滚动（overflow-x: auto）
 *   - 滚动条不得隐藏（否则用户不知道右边还有内容）
 *   - 组件必须支持滚轮转横向滚动（wheelScroll），且到边界要把滚动交还页面
 */
import { eq, ok } from './harness.mjs'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const HUB = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const read = (rel) => fs.readFileSync(path.join(HUB, rel), 'utf8')

const JSX = read('src/components/PageNav/index.jsx')
const SCSS = read('src/components/PageNav/PageNav.scss')

export default [
  ['PageNav 轨道：flex 子项必须可收缩且可横向滚动', () => {
    const track = SCSS.slice(SCSS.indexOf('&__track'))
    const block = track.slice(0, track.indexOf('}'))

    ok(/min-width:\s*0/.test(block),
      '.__track 缺少 min-width: 0（flex item 默认 min-width:auto，内容永远撑破容器，overflow-x 不会触发）')
    ok(/overflow-x:\s*auto/.test(block), '.__track 缺少 overflow-x: auto（横向溢出没有滚动条）')
  }],

  ['PageNav 轨道：滚动条不得被隐藏', () => {
    ok(!/scrollbar-width:\s*none/.test(SCSS),
      '.__track 把滚动条隐藏了（scrollbar-width: none）——用户不知道右边还有内容')
    ok(!/::-webkit-scrollbar\s*\{[^}]*display:\s*none/.test(SCSS),
      '.__track 把滚动条隐藏了（::-webkit-scrollbar display:none）')
    /* 反过来：必须有一份可见的细滚动条样式 */
    ok(/::-webkit-scrollbar/.test(SCSS) && /scrollbar-width:\s*thin/.test(SCSS),
      '.__track 没有可见的细滚动条样式')
  }],

  ['PageNav 根节点：不能被内容撑破（横向溢出主容器会被裁掉）', () => {
    const root = SCSS.slice(0, SCSS.indexOf('&__label'))
    ok(/max-width:\s*100%/.test(root),
      '.pg-navbar 缺少 max-width: 100%（nav 会被内容撑开，溢出后被主容器裁掉）')
  }],

  ['PageNav 支持滚轮横向滚动，且到边界不困住鼠标', () => {
    ok(/wheelScroll/.test(JSX), 'PageNav 没有 wheelScroll prop（macOS 纵向滚轮不驱动 overflow-x，鼠标用户会「滑不动」）')
    ok(/addEventListener\('wheel'/.test(JSX), 'PageNav 没有挂 wheel 监听')
    ok(/scrollLeft\s*=\s*next/.test(JSX), 'PageNav 的 wheel 处理没有写 scrollLeft')
    /* 到边界必须放行：既不能拦掉页面的纵向滚动，也不能把鼠标困在轨道里 */
    ok(/next\s*<=\s*0\s*\|\|\s*next\s*>=\s*max/.test(JSX),
      'PageNav 的 wheel 处理在边界没有放行（会把鼠标困在横向轨道里）')
    ok(/passive:\s*false/.test(JSX),
      'PageNav 的 wheel 监听必须 passive: false，否则 preventDefault 无效、滚轮转横向不生效')
  }],

  ['横向排布多选项的页面都开启了滚轮横滑', () => {
    for (const [file, marker] of [
      ['src/pages/LegacyLab/index.jsx', '全部技术栈'],
      ['src/pages/UtilsDemo/index.jsx', 'utils-demo__seg'],
      ['src/pages/AiGuide/index.jsx', 'ai-guide__group-nav'],
      ['src/pages/TemplatesDemo/index.jsx', 'templates-demo__filter'],
    ]) {
      const text = read(file)
      ok(text.includes(marker), `${file} 里找不到 ${marker}（页面结构变了？）`)
      ok(/wheelScroll/.test(text), `${file} 的横向导航条没有开 wheelScroll`)
    }
  }],
]
