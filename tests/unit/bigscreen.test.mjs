/**
 * bigscreen.test.mjs · 大屏模式隔离守卫
 * ===============================================================
 * 钉死「大屏默认不随正常启动出现」这套约定，防止回归：
 *  1. 三块大屏源码归拢在 src/bigscreen/ 独立目录，旧 src/pages/DataViz* 不再残留；
 *  2. config.js 单一开关真源存在，默认（无 VITE_ENABLE_SCREEN）为关闭；
 *  3. App.jsx 的四个大屏路由与预热都挂在 SCREEN_ENABLED 条件里，不是无条件注册；
 *  4. Layout.jsx 的「数据大屏」分组同样走条件展开；
 *  5. package.json 提供 dev:screen / build:screen 两个独立启动命令；
 *  6. 所有受控路由路径在 pageMeta 注册表里仍有对应项（开关打开时不至于白屏/无 meta）。
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { ok, eq, length } from './harness.mjs'
import { SCREEN_ENABLED, SCREEN_FLAG, SCREEN_ROUTE_PATHS } from '../../src/bigscreen/config.js'
import { PAGE_META } from '../../src/lib/pageMeta.js'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8')
const exists = (rel) => fs.existsSync(path.join(ROOT, rel))

export default [
  ['三块大屏源码归拢到 src/bigscreen 独立目录', () => {
    ok(exists('src/bigscreen/gallery/index.jsx'), '展厅入口应在 src/bigscreen/gallery')
    ok(exists('src/bigscreen/editor/index.jsx'), '编辑器入口应在 src/bigscreen/editor')
    ok(exists('src/bigscreen/preview/index.jsx'), '预览入口应在 src/bigscreen/preview')
    ok(exists('src/bigscreen/gallery/components/screenRegistry.js'), '大屏注册表应随展厅一并归拢')
    ok(exists('src/bigscreen/config.js'), '开关真源 config.js 缺失')
  }],

  ['旧 src/pages/DataViz* 目录不再残留', () => {
    ok(!exists('src/pages/DataVizGallery'), '旧展厅目录应已迁走')
    ok(!exists('src/pages/DataVizEditor'), '旧编辑器目录应已迁走')
    ok(!exists('src/pages/DataVizPreview'), '旧预览目录应已迁走')
  }],

  ['源码与脚本中无残留的旧大屏 import 路径', () => {
    const stale = /pages\/DataViz(Gallery|Editor|Preview)\//
    const app = read('src/App.jsx')
    const layout = read('src/layouts/Layout.jsx')
    const ssr = read('scripts/ssr-smoke.mjs')
    ok(!stale.test(app), 'App.jsx 仍有旧大屏 import 路径')
    ok(!stale.test(layout), 'Layout.jsx 仍有旧大屏 import 路径')
    ok(!stale.test(ssr), 'ssr-smoke.mjs 仍有旧大屏路径')
    const bigscreenSrc = fs.readdirSync(path.join(ROOT, 'src/bigscreen'))
    for (const sub of ['gallery', 'editor', 'preview']) {
      const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
        const p = path.join(dir, e.name)
        return e.isDirectory() ? walk(p) : [p]
      })
      for (const file of walk(path.join(ROOT, 'src/bigscreen', sub))) {
        ok(!stale.test(fs.readFileSync(file, 'utf8')), `bigscreen/${sub} 内残留旧路径：${file}`)
      }
    }
    eq(bigscreenSrc.includes('gallery') && bigscreenSrc.includes('editor') && bigscreenSrc.includes('preview'), true)
  }],

  ['开关真源：默认关闭、标志名与受控路由齐全', () => {
    eq(SCREEN_FLAG, 'VITE_ENABLE_SCREEN', '开关环境变量名不得随意改动')
    eq(SCREEN_ENABLED, false, '默认（无环境变量）必须是关闭态')
    length(SCREEN_ROUTE_PATHS, 4, '受控路由应为 4 条')
    for (const p of ['/data-viz-gallery', '/data-viz-gallery/:id', '/data-viz-editor', '/data-viz-preview']) {
      ok(SCREEN_ROUTE_PATHS.includes(p), `受控路由缺少 ${p}`)
    }
  }],

  ['App.jsx：大屏路由与预热都挂在 SCREEN_ENABLED 条件里', () => {
    const app = read('src/App.jsx')
    ok(/import\s*\{\s*SCREEN_ENABLED\s*\}\s*from\s*'[^']*bigscreen\/config\.js'/.test(app),
      'App.jsx 应从 bigscreen/config.js 引入开关')
    /* 四个大屏 <Route> 必须出现在 SCREEN_ENABLED && [ ... ] 条件块内 */
    const guarded = app.match(/SCREEN_ENABLED\s*&&\s*\[([\s\S]*?)\]\s*\}/)
    ok(guarded, 'App.jsx 未找到大屏路由的条件块')
    for (const p of ['data-viz-gallery', 'data-viz-editor', 'data-viz-preview']) {
      ok(guarded[1].includes(`path="${p}"`), `条件块内缺少路由 ${p}`)
    }
    /* 预热数组里同样条件展开，默认不下载大屏 chunk */
    ok(/SCREEN_ENABLED[\s\S]{0,80}loadDataVizGallery/.test(app), '大屏 loader 未挂到开关条件里')
    /* 大屏 lazy import 指向新目录 */
    ok(app.includes("import('./bigscreen/gallery/index.jsx')"), '展厅 lazy 路径应指向 bigscreen')
    ok(app.includes("import('./bigscreen/editor/index.jsx')"), '编辑器 lazy 路径应指向 bigscreen')
    ok(app.includes("import('./bigscreen/preview/index.jsx')"), '预览 lazy 路径应指向 bigscreen')
  }],

  ['Layout.jsx：数据大屏分组随开关显隐', () => {
    const layout = read('src/layouts/Layout.jsx')
    ok(/import\s*\{\s*SCREEN_ENABLED\s*\}\s*from\s*'[^']*bigscreen\/config\.js'/.test(layout),
      'Layout.jsx 应从 bigscreen/config.js 引入开关')
    const guarded = layout.match(/SCREEN_ENABLED\s*\?\s*\[\{([\s\S]*?)\}\]\s*:\s*\[\]/)
    ok(guarded, 'Layout.jsx 未找到数据大屏分组的条件块')
    ok(guarded[1].includes('group-dataviz'), '条件块内应含 group-dataviz 分组')
    ok(guarded[1].includes('/data-viz-gallery'), '条件块内应含大屏展厅入口')
  }],

  ['package.json 提供 dev:screen / build:screen 独立命令', () => {
    const pkg = JSON.parse(read('package.json'))
    ok(/VITE_ENABLE_SCREEN=1/.test(pkg.scripts['dev:screen'] || ''), 'dev:screen 应带 VITE_ENABLE_SCREEN=1')
    ok(/VITE_ENABLE_SCREEN=1/.test(pkg.scripts['build:screen'] || ''), 'build:screen 应带 VITE_ENABLE_SCREEN=1')
    eq(pkg.scripts.dev, 'vite', '默认 dev 不应带大屏开关')
    eq(pkg.scripts.build, 'vite build', '默认 build 不应带大屏开关')
  }],

  ['受控路由在 pageMeta 注册表里均有对应项', () => {
    for (const p of SCREEN_ROUTE_PATHS) {
      ok(p in PAGE_META, `大屏路由 ${p} 缺少 pageMeta 登记`)
    }
  }],
]
