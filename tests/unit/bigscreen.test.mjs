/**
 * bigscreen.test.mjs · 大屏「独立子项目」隔离守卫
 * ===============================================================
 * 钉死以下契约，防止大屏代码回流主站：
 *  1. 主站 src/ 无 bigscreen 目录，App / Layout / pageMeta / SSR 目标零大屏引用；
 *  2. screen-app/ 是完整独立 Vite 应用（package.json / index.html / 入口 / 路由）；
 *  3. 三块大屏源码与四条路由完整迁移；
 *  4. 子项目不反向引用主站源码，只依赖 npm 包与自身目录；
 *  5. 78MB 素材留在主站 public/，子项目用插件映射而非复制；
 *  6. 根脚本 dev:screen / build:screen 转发到子项目，默认 dev/build 不带任何开关。
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { ok, eq } from './harness.mjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8')
const exists = (rel) => fs.existsSync(path.join(ROOT, rel))

const APP = 'screen-app'
const SRC = `${APP}/src/bigscreen`
const ROUTES = ['/data-viz-gallery', '/data-viz-gallery/:id', '/data-viz-editor', '/data-viz-preview']

export default [
  ['主站源码彻底没有大屏目录与开关', () => {
    ok(!exists('src/bigscreen'), '主站 src/bigscreen 应已整体迁出')
    const targets = [
      ['src/App.jsx', read('src/App.jsx')],
      ['src/layouts/Layout.jsx', read('src/layouts/Layout.jsx')],
      ['src/lib/pageMeta.js', read('src/lib/pageMeta.js')],
      ['scripts/ssr-smoke.mjs', read('scripts/ssr-smoke.mjs')],
    ]
    for (const [name, text] of targets) {
      ok(!/SCREEN_ENABLED|VITE_ENABLE_SCREEN/.test(text), `${name} 仍有旧开关残留`)
      ok(!/bigscreen\/|data-viz-gallery|data-viz-editor|data-viz-preview/.test(text),
        `${name} 仍引用大屏源码或路由`)
    }
  }],

  ['子项目骨架齐全且入口独立', () => {
    for (const rel of [
      'package.json', 'index.html', 'vite.config.js',
      'src/main.jsx', 'src/App.jsx', 'src/index.scss', 'src/lib/echarts.js',
    ]) {
      ok(exists(`${APP}/${rel}`), `子项目缺少 ${rel}`)
    }
    ok(read(`${APP}/index.html`).includes('/src/main.jsx'), '独立 HTML 未指向子项目入口')
    const main = read(`${APP}/src/main.jsx`)
    ok(main.includes('BrowserRouter') && main.includes('createRoot'), '子项目缺少独立挂载/路由')
    ok(!/from\s+['"][^'"]*(I18nProvider|AuthProvider|StyleModeProvider|layouts\/Layout)/.test(main),
      '子项目仍 import 主站 Provider/Layout')
  }],

  ['三块大屏源码与四条路由完整迁移', () => {
    for (const rel of [
      'gallery/index.jsx', 'gallery/galleryData.js', 'gallery/components/screenRegistry.js',
      'gallery/components/ScreenShell.jsx', 'editor/index.jsx', 'preview/index.jsx',
    ]) {
      ok(exists(`${SRC}/${rel}`), `缺少 ${rel}`)
    }
    const app = read(`${APP}/src/App.jsx`)
    for (const p of ROUTES) {
      ok(app.includes(`path="${p}"`), `子项目路由缺少 ${p}`)
    }
  }],

  ['子项目不反向引用主站源码', () => {
    const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
      const p = path.join(dir, e.name)
      return e.isDirectory() ? walk(p) : [p]
    })
    const files = walk(path.join(ROOT, APP, 'src')).filter((f) => /\.(js|jsx)$/.test(f))
    ok(files.length > 50, '子项目源码文件数异常，迁移可能不完整')
    for (const file of files) {
      const src = fs.readFileSync(file, 'utf8')
      ok(!/\.\.\/\.\.\/(src|components|lib)\//.test(src), `${path.basename(file)} 反向引用了主站源码`)
      for (const m of src.matchAll(/from\s+['"]@\/([^'"]+)['"]/g)) {
        const target = m[1]
        ok(target.startsWith('bigscreen/') || target === 'lib/echarts.js',
          `${path.basename(file)} 引用了子项目外模块 @/${target}`)
      }
    }
  }],

  ['大屏素材留主站 public，子项目不复制源文件', () => {
    ok(exists('public/data-viz-gallery'), '主站公共素材目录应保留')
    ok(!exists(`${APP}/public/data-viz-gallery`), '子项目不应复制 78MB 素材')
    const cfg = read(`${APP}/vite.config.js`)
    ok(cfg.includes('data-viz-gallery') && cfg.includes('closeBundle'), 'vite 配置缺少素材映射插件')
    ok(cfg.includes('port: 7103'), '子项目应使用独立端口 7103')
  }],

  ['根命令转发到子项目，默认启动不带任何开关', () => {
    const pkg = JSON.parse(read('package.json'))
    ok(pkg.scripts['dev:screen'].includes('screen-app/vite.config.js'), 'dev:screen 未指向子项目')
    ok(pkg.scripts['build:screen'].includes('screen-app/vite.config.js'), 'build:screen 未指向子项目')
    ok(!/VITE_ENABLE_SCREEN/.test(JSON.stringify(pkg.scripts)), '根脚本仍有旧开关')
    eq(pkg.scripts.dev, 'vite', '默认 dev 不应带大屏开关')
    eq(pkg.scripts.build, 'vite build', '默认 build 不应带大屏开关')
  }],

  ['pageMeta 不再登记大屏路由，实验室仍在', () => {
    const meta = read('src/lib/pageMeta.js')
    for (const p of ROUTES) ok(!meta.includes(`'${p}'`), `pageMeta 仍登记 ${p}`)
    ok(meta.includes("'/data-viz'"), '主站数据可视化实验室应保留')
  }],
]
