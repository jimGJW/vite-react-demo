/**
 * tests/unit/gallery-completeness.test.mjs · 大屏「不再有空白区 / 占位文案」守卫
 * ==============================================================================
 * 背景：只读检测发现 5 处地图/画布是明确不实现的空白区，Screen03/13 有 31 处
 * 用户可见的 XXXX 占位文案，Screen05 跑马灯写了浏览器不接受的 CSS 值。
 * 这些都能通过 lint / build / SSR，只有真实渲染才看得见——所以用源码契约钉死。
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { ok, eq } from './harness.mjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const COMP = path.join(ROOT, 'screen-app', 'src', 'bigscreen', 'gallery', 'components')
const VUE_PROTO = path.join(ROOT, 'micro-apps/vue-app/src/components/legacy-page-proto.vue')
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8')
const srcOf = (name) => fs.readFileSync(path.join(COMP, name, 'index.jsx'), 'utf8')

export default [
  ['五处地图/画布都不再是空白占位', () => {
    for (const name of ['Screen05', 'Screen11', 'Screen25', 'Screen27']) {
      const s = srcOf(name)
      ok(s.includes('chinaMapOption('), `${name} 没有接入真实地图配置`)
    }
    const s7 = srcOf('Screen07')
    ok(s7.includes('requestAnimationFrame'), 'Screen07 的 canvas 仍是空画布')
    ok(!/保留空 canvas 占位|保留占位|此处不实现/.test(
      ['Screen05', 'Screen07', 'Screen11', 'Screen25', 'Screen27'].map(srcOf).join('\n'),
    ), '仍有大屏注释自称地图/画布不实现')

    const mapMod = read('screen-app/src/bigscreen/gallery/chinaMapOption.js')
    ok(mapMod.includes("from './components/Screen04/mapData.js'"), '地图模块未复用真实 geoJSON')
    ok(mapMod.includes("echarts.registerMap('china', chinaMap)"), '地图模块没有注册真实地图')
  }],

  ['地图依赖的 geoJSON 源确实存在且非空', () => {
    const p = path.join(COMP, 'Screen04', 'mapData.js')
    ok(fs.existsSync(p), 'Screen04/mapData.js 不存在——地图会画不出来')
    const s = fs.readFileSync(p, 'utf8')
    ok(s.includes('"type":"FeatureCollection"'), 'geoJSON 结构不对')
    ok(s.includes('台湾') && s.includes('北京'), 'geoJSON 缺失省级要素')
  }],

  ['占位文案已从用户可见文案里清掉', () => {
    for (const name of ['Screen03', 'Screen13']) {
      const s = srcOf(name)
      ok(!/X{2,}/.test(s), `${name} 仍有 XXX/XXXX 占位文案`)
      ok(!s.includes('占位公开'), `${name} 仍有「占位公开」文案`)
    }
  }],

  ['跑马灯用合法 CSS calc 值', () => {
    const s = srcOf('Screen05')
    ok(s.includes('`calc(-0.52rem * ${i})`'), 'Screen05 第一个跑马灯的 marginTop 仍是非法值')
    ok(s.includes('`calc(-0.5rem * ${a})`'), 'Screen05 第二个跑马灯的 marginTop 仍是非法值')
    eq(
      (s.match(/style\.marginTop = `calc\(/g) || []).length,
      2,
      'Screen05 必须恰好有两处 calc 跑马灯位移',
    )
  }],

  ['Screen06 事件监听注册与移除用同一个函数引用', () => {
    const s = srcOf('Screen06')
    ok(/addEventListener\('mouseenter', stopXc\)/.test(s), 'xc enter 没用具名 handler')
    ok(/removeEventListener\('mouseenter', stopXc\)/.test(s), 'xc enter 移除没用同一个 handler')
    ok(/addEventListener\('mouseleave', startXc\)/.test(s), 'xc leave 没用具名 handler')
    ok(/removeEventListener\('mouseleave', startXc\)/.test(s), 'xc leave 移除没用同一个 handler')
    ok(s.includes('clearTimeout(xcFadeTimer)'), '滚动动画的 setTimeout 没清理')
    ok(!/setInterval\(\(\) => \{\}, 3000\)/.test(s), 'cleanup 里仍在制造空 interval')
  }],

  ['引用不存在的死代码文件已清除', () => {
    ok(
      !fs.existsSync(path.join(COMP, 'LegacyScreen.jsx')),
      'LegacyScreen.jsx 仍存在——它导入了不存在的 LegacyScreen.scss，被引用即构建失败',
    )
  }],

  ['Vue 页面原型与 React 侧功能对齐', () => {
    const vue = fs.readFileSync(VUE_PROTO, 'utf8')
    ok(vue.includes('切换示例用户'), 'Vue account 缺切换用户')
    ok(vue.includes('绑定手机号'), 'Vue account 缺绑定手机号')
    /* 12/01 去重：other 原型的「内容列表」表已删（与账户页同源重复），
       改为钉住原型仍保留独有内容（动作按钮 + 反馈）。 */
    ok(vue.includes('可执行动作'), 'Vue other 原型缺可执行动作区')
    ok(vue.includes('actionFeedback'), 'Vue other 原型缺动作反馈')
    ok(vue.includes('el-timeline'), 'Vue doc 缺变更时间线')
    ok(vue.includes('分类分布'), 'Vue dashboard 缺分类分布')
    ok(vue.includes("favorited ? '已收藏' : '收藏'"), 'Vue detail 缺收藏切换')
    ok(
      vue.includes("v-else-if=\"domain.page && domain.page.from === 'dir'\""),
      'Vue 页头 tag 的 v-else 会误标「目录推导」',
    )
  }],

  ['两侧状态色调规则一致（不同 UI 库的 default/info 等价）', () => {
    const vue = fs.readFileSync(VUE_PROTO, 'utf8')
    const react = read('src/components/LegacyDomainView/index.jsx')
    for (const token of ['已结算', '已交付', '已确认', '在售', '预售', '停产', '超时']) {
      ok(vue.includes(token), `Vue 状态色调缺「${token}」规则`)
      ok(react.includes(token), `React 状态色调缺「${token}」规则`)
    }
  }],

  ['滚动条宽度可拖曳（不再 1px/2px）', () => {
    for (const rel of [
      'screen-app/src/bigscreen/gallery/components/Screen09/index.scss',
      'screen-app/src/bigscreen/gallery/components/Screen06/index.scss',
    ]) {
      const s = read(rel)
      ok(!/scrollbar\s*\{[^}]*width:\s*[12]px/.test(s), `${rel} 仍有 1~2px 滚动条`)
    }
  }],

  ['无引用的 DomainFallback 已清除', () => {
    const s = read('src/components/LegacyDomainView/Archive.jsx')
    ok(!s.includes('DomainFallback'), 'DomainFallback 仍是死代码')
  }],
]
