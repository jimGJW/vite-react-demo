/**
 * galaxy.test.mjs · Uiverse Galaxy 专题守卫
 * ===============================================================
 * 钉死四件事：
 *  1. 目录统计逐类合计 = 总数，11 类齐全，数字不会写着写着漂移；
 *  2. 12 个展品的 raw/ 文件真实存在、作者署名与文件名一致、无外部资源依赖
 *     （保证 demo 不是编造素材，也不会因为外链失效变成空白）；
 *  3. buildSrcDoc 只注入舞台背景与 padding，组件源码原样出现在隔离文档里；
 *  4. 两页已完成路由 / 菜单 / pageMeta / SSR 冒烟四处的接线。
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { eq, ok, length } from './harness.mjs'
import {
  GALAXY_REPO, GALAXY_CATALOG, CATEGORY_LABEL,
  buildSrcDoc, uiverseUrl, repoFileUrl,
} from '../../src/lib/galaxy/catalog.js'
import { PAGE_META } from '../../src/lib/pageMeta.js'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const RAW_DIR = path.join(ROOT, 'src', 'lib', 'galaxy', 'raw')
const read = (relative) => fs.readFileSync(path.join(ROOT, relative), 'utf8')

export default [
  ['统计真源：11 类逐类合计等于总数', () => {
    eq(GALAXY_REPO.categories.length, 11, '分类数应为 11')
    const sum = GALAXY_REPO.categories.reduce((acc, item) => acc + item.count, 0)
    eq(sum, GALAXY_REPO.total, '逐类文件数合计应等于 total')
    ok(GALAXY_REPO.categories.every((item) => Number.isInteger(item.count) && item.count > 0), '每类数量必须是正整数')
    eq(GALAXY_REPO.total, 3802, '总数应钉在 clone @ adbd2ad 的实测值')
    eq(GALAXY_REPO.license, 'MIT', '仓库许可证应为 MIT')
  }],

  ['展品元信息：12 个、覆盖 11 类、id 与文件名唯一', () => {
    length(GALAXY_CATALOG, 12, '展厅应有 12 个真实展品')
    const ids = GALAXY_CATALOG.map((item) => item.id)
    const files = GALAXY_CATALOG.map((item) => item.file)
    eq(new Set(ids).size, ids.length, '展品 id 不得重复')
    eq(new Set(files).size, files.length, '展品文件名不得重复')
    const covered = new Set(GALAXY_CATALOG.map((item) => item.category))
    eq(covered.size, 11, '展品应覆盖全部 11 个分类')
    for (const dir of covered) ok(dir in CATEGORY_LABEL, `分类 ${dir} 缺少中文名`)
    for (const item of GALAXY_CATALOG) {
      ok(item.tags.length > 0, `${item.id} 缺少标签`)
      ok(item.padding && item.bg, `${item.id} 缺少舞台参数`)
      ok(item.height >= 120, `${item.id} 舞台高度过小`)
    }
  }],

  ['raw 文件：原样存在，作者署名与文件名对得上', () => {
    length(fs.readdirSync(RAW_DIR).filter((f) => f.endsWith('.html')), 12, 'raw/ 应有 12 份原始 HTML')
    for (const item of GALAXY_CATALOG) {
      const file = path.join(RAW_DIR, item.file)
      ok(fs.existsSync(file), `${item.file} 不存在`)
      const source = fs.readFileSync(file, 'utf8')
      const matched = source.match(/From Uiverse\.io by\s+(.+?)\s*- Tags:/)
      ok(matched, `${item.file} 缺少 Uiverse 作者注释`)
      eq(matched[1].trim(), item.author, `${item.file} 的作者署名与目录登记不一致`)
      eq(item.file, `${item.author}_${item.slug}.html`, `${item.id} 文件名应等于 作者_slug.html`)
      ok(source.includes('<style>'), `${item.file} 不是带内联样式的原始组件`)
    }
  }],

  ['样本无外部资源依赖：离线也能渲染', () => {
    for (const item of GALAXY_CATALOG) {
      const source = fs.readFileSync(path.join(RAW_DIR, item.file), 'utf8')
      ok(!/url\(['"]?https?:/i.test(source), `${item.file} 含外链图片 / 字体`)
      ok(!/@import/i.test(source), `${item.file} 含 @import 外链样式`)
      ok(!/<script|<link\b|<img\b/i.test(source), `${item.file} 含脚本 / 外链 / 图片标签`)
    }
  }],

  ['srcdoc：隔离舞台只注入背景与 padding，源码原样嵌入', () => {
    const sample = { ...GALAXY_CATALOG[0], source: '<button class="demo">Hi</button>' }
    const doc = buildSrcDoc(sample)
    ok(doc.startsWith('<!doctype html>'), 'srcdoc 应是完整 HTML 文档')
    ok(doc.includes('<div id="stage">'), '组件应装在隔离舞台里')
    ok(doc.includes(sample.source), '组件源码必须原样嵌入，不能改写')
    ok(doc.includes(`background: ${sample.bg}`), '舞台背景应来自展品登记')
    ok(doc.includes(`padding: ${sample.padding}`), '舞台 padding 应来自展品登记')
    eq(doc.split('<style>').length - 1, 1, 'srcdoc 只应注入一层舞台样式，其余交给组件自身')
  }],

  ['来源链接：作者页可点，仓库文件固定到 commit', () => {
    const sample = GALAXY_CATALOG[0]
    eq(uiverseUrl(sample), `https://uiverse.io/${sample.author}/${sample.slug}`, '作者页链接格式不对')
    eq(
      repoFileUrl(sample),
      `https://github.com/uiverse-io/galaxy/blob/${GALAXY_REPO.commit}/${sample.category}/${sample.file}`,
      '仓库文件链接应固定到拉取时的 commit',
    )
  }],

  ['接线：路由 / 菜单 / pageMeta / SSR 冒烟四处齐全', () => {
    const app = read('src/App.jsx')
    const layout = read('src/layouts/Layout.jsx')
    const ssr = read('scripts/ssr-smoke.mjs')
    for (const loader of ['loadGalaxyGuide', 'loadGalaxyDemo']) {
      ok(app.includes(`const ${loader} =`), `App.jsx 缺少 ${loader} 声明`)
      ok(app.includes(`lazy(${loader})`), `App.jsx 缺少 ${loader} 的 lazy 注册`)
      ok(app.includes(loader), 'App.jsx 预热列表应包含该 loader')
    }
    ok(app.includes('<Route path="galaxy" element={<GalaxyGuide />} />'), '缺少 /galaxy 路由')
    ok(app.includes('<Route path="galaxy-demo" element={<GalaxyDemo />} />'), '缺少 /galaxy-demo 路由')
    ok(layout.includes("key: '/galaxy'"), '侧栏缺少 Galaxy 指南入口')
    ok(layout.includes("key: '/galaxy-demo'"), '侧栏缺少 Galaxy 展厅入口')
    ok('/galaxy' in PAGE_META && '/galaxy-demo' in PAGE_META, 'pageMeta 缺少两页登记')
    ok(ssr.includes("'/src/pages/GalaxyGuide/index.jsx'"), 'SSR 冒烟缺少指南页')
    ok(ssr.includes("'/src/pages/GalaxyDemo/index.jsx'"), 'SSR 冒烟缺少展厅页')
  }],
]
