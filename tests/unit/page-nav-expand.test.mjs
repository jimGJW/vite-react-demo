/**
 * PageNav 一键展开守卫（零依赖）
 * ===============================================================
 * 钉死 React / Vue 两端 tabbar 都有「展开全部」入口，
 * 且原有横向滑动契约（滚轮转 scrollLeft、边界放行、选中滚进视野）没被挤掉。
 * 滑动是存量 58 + 14 个页面的命脉，展开只是新增的便捷入口。
 */
import fs from 'node:fs'
import path from 'node:path'
import { ok } from './harness.mjs'

const ROOT = path.resolve(import.meta.dirname, '../..')
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8')

const RX = read('src/components/PageNav/index.jsx')
const RX_SCSS = read('src/components/PageNav/PageNav.scss')
const VUE = read('micro-apps/vue-app/src/components/legacy-page-nav.vue')
const VUE_STYLE = VUE.slice(VUE.indexOf('<style'))

export default [
  ['React PageNav：展开入口、面板与收起逻辑齐全', () => {
    ok(RX.includes('expandable = true'), '默认未开启展开入口')
    ok(RX.includes('pg-navbar__expand'), '缺少展开按钮')
    ok(RX.includes('pg-navbar__panel'), '缺少展开面板')
    ok(RX.includes("event.key === 'Escape'"), 'Esc 不能收起面板')
    ok(RX.includes('rootRef.current?.contains'), '点击外部不能收起面板')
    ok(RX.includes('setExpanded(false)'), '选中后没有收起面板')
  }],

  ['Vue LegacyPageNav：与 React 同口径的展开入口', () => {
    ok(VUE.includes('expandable: { type: Boolean, default: true }'), 'Vue 侧默认未开启')
    ok(VUE.includes('pg-navbar__expand'), 'Vue 缺少展开按钮')
    ok(VUE.includes('pg-navbar__panel'), 'Vue 缺少展开面板')
    ok(VUE.includes("event.key === 'Escape'"), 'Vue Esc 不能收起')
    ok(VUE.includes('selectFromPanel'), 'Vue 选中面板项没有收起')
  }],

  ['展开功能不挤掉滑动契约', () => {
    for (const [name, src] of [['React', RX], ['Vue', VUE]]) {
      ok(/scrollLeft\s*=\s*next/.test(src), `${name} 滚轮转横向逻辑丢失`)
      ok(/next\s*<=\s*0\s*\|\|\s*next\s*>=\s*max/.test(src), `${name} 边界放行丢失`)
      ok(/Math\.max\(0, left - 12\)/.test(src), `${name} 选中滚进视野丢失`)
    }
    ok(/min-width:\s*0/.test(RX_SCSS), '轨道可收缩规则丢失')
    ok(/overflow-x:\s*auto/.test(RX_SCSS), '轨道横向滚动丢失')
  }],

  ['展开面板 portal 到 body：脱离祖先层叠上下文，不被正文盖住', () => {
    /* <Reveal> / .page-transition 的 transform / opacity / will-change 会建层叠上下文，
       面板留在原 DOM 树里无论 z-index 多高都会被后面绘制的内容盖住。 */
    ok(/createPortal\(/.test(RX), 'React 面板未 portal')
    ok(/document\.body/.test(RX), 'React 面板未挂到 body')
    ok(/<Teleport to="body">/.test(VUE), 'Vue 面板未 teleport 到 body')

    for (const [name, src] of [['React', RX], ['Vue', VUE]]) {
      ok(/getBoundingClientRect\(\)/.test(src), `${name} 未同步面板坐标`)
      ok(/panel\.style\.top|panelRef\.value\.style\.top/.test(src), `${name} 未写入 fixed 面板位置`)
      ok(/getPropertyValue\('--pg-accent'\)/.test(src), `${name} portal 后面板丢了强调色`)
      ok(/'scroll', sync/.test(src), `${name} 滚动时面板不跟随`)
      ok(/panelRef\.current\?\.contains|panelRef\.value\?\.contains/.test(src), `${name} 点面板被当成外部收起`)
    }
  }],

  ['展开面板浮层契约：高层级、不锁滚动、展开时取消吸顶', () => {
    for (const [name, css] of [['React', RX_SCSS], ['Vue', VUE_STYLE]]) {
      ok(/is-expanded[\s\S]{0,140}z-index:\s*50/.test(css), `${name} 展开态未抬高层级`)
      const panel = css.match(/__panel\s*\{([\s\S]*?)\}/)?.[1] || ''
      ok(/position:\s*fixed/.test(panel), `${name} 面板不是 fixed 浮层`)
      ok(/z-index:\s*120/.test(panel), `${name} 面板层级不够，会被内容盖住`)
      ok(!/overflow-y:\s*auto/.test(panel), `${name} 面板内层滚动会锁住唯一滚动容器`)
      const button = css.match(/__expand\s*\{([\s\S]*?)\}/)?.[1] || ''
      ok(/position:\s*absolute/.test(button), `${name} 展开按钮未悬浮，占了轨道空间`)
    }
  }],
]
