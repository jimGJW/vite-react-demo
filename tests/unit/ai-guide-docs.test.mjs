/**
 * ai-guide-docs.test.mjs · AiGuide 文档按需加载守卫
 * ===============================================================
 * 钉死以下契约，防止「正文静默全空」回归：
 *  1. glob key 归一化能命中 catalog 下发的 path（Vite 会给 key 加 '/docs/' 前导斜杠）；
 *  2. 兼容 './docs/'、'@root/docs/' 等前缀，非 docs 路径返回空；
 *  3. buildDocLoaders 构建出可直接查的映射，乐享文档未命中返回 null；
 *  4. AiGuide 页面源码无静态 ?raw import、glob 非 eager、effect 里按 path 加载；
 *  5. 20 份归档文档与 catalog 的 path 一一对应（不多不少）。
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { ok, eq } from './harness.mjs'
import { normalizeDocKey, buildDocLoaders, getDocLoader } from '../../src/pages/AiGuide/docLoaders.js'
import { PROJECT_DOCS, AI_GUIDE_DOCS } from '../../src/features/agent-ui/backend/data/aiContent/aiGuide.js'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8')
const PAGE = read('src/pages/AiGuide/index.jsx')
const CATALOG = read('src/features/agent-ui/backend/data/aiContent/aiGuide.js')

const DOC_PATHS = [...CATALOG.matchAll(/path:\s*'(docs\/[^']+\.md)'/g)].map((m) => m[1])

export default [
  ['文档守卫：Vite 转换后的 /docs/ key 能归一化命中', () => {
    eq(normalizeDocKey('/docs/FEATURES.md'), 'docs/FEATURES.md')
  }],

  ['文档守卫：兼容 ./ 与 @root/ 前缀', () => {
    eq(normalizeDocKey('./docs/FEATURES.md'), 'docs/FEATURES.md')
    eq(normalizeDocKey('@root/docs/FEATURES.md'), 'docs/FEATURES.md')
  }],

  ['文档守卫：非 docs 路径与空值返回空串', () => {
    eq(normalizeDocKey('other/file.md'), 'other/file.md')
    eq(normalizeDocKey(''), '')
    eq(normalizeDocKey(null), '')
  }],

  ['文档守卫：映射查表命中、乐享文档未命中返回 null', () => {
    const loader = () => Promise.resolve('正文')
    const map = buildDocLoaders({ '/docs/FEATURES.md': loader, '/docs/AI-PITFALLS.md': loader })
    ok(getDocLoader(map, 'docs/FEATURES.md') === loader, 'catalog path 未命中 loader')
    ok(getDocLoader(map, 'docs/AI-PITFALLS.md') === loader, '第二份文档未命中')
    eq(getDocLoader(map, 'docs/NOT-EXIST.md'), null)
    eq(getDocLoader(map, ''), null)
  }],

  ['文档守卫： catalog 20 份 path 全部是 docs/ 形状', () => {
    eq(DOC_PATHS.length, 20)
    ok(DOC_PATHS.every((p) => p.startsWith('docs/') && p.endsWith('.md')), '存在非 docs/*.md 的 path')
  }],

  ['文档守卫：磁盘上 20 份 md 与 catalog path 一一对应', () => {
    const files = fs.readdirSync(path.join(ROOT, 'docs')).filter((f) => f.endsWith('.md')).map((f) => `docs/${f}`)
    for (const p of DOC_PATHS) ok(files.includes(p), `catalog 引用了不存在的文档 ${p}`)
    eq(files.length, DOC_PATHS.length)
  }],

  ['文档守卫：页面无静态 ?raw import、glob 非 eager', () => {
    // 只看 import 语句行，避开注释与 glob 的 query:'?raw' 参数
    const importLines = PAGE.split('\n').filter((l) => /^\s*import\s/.test(l)).join('\n')
    ok(!/\?raw/.test(importLines), '仍有静态 ?raw import（正文会被打回大 chunk）')
    ok(/import\.meta\.glob\([^)]*@root\/docs\/\*\.md/.test(PAGE), '缺少 docs glob')
    ok(!/eager:\s*true/.test(PAGE), 'glob 用了 eager:true，会退化成静态全量打包')
    ok(/query:\s*'\?raw'/.test(PAGE), 'glob 未用 query:?raw，加载不到文本')
  }],

  ['文档守卫：effect 里按 path 加载并防过期覆盖', () => {
    ok(/useEffect\(\(\)\s*=>/.test(PAGE), '缺少按需加载 effect')
    ok(/getDocLoader\(path\)/.test(PAGE), '未按 doc.path 取 loader')
    ok(/stale\s*=\s*true/.test(PAGE), '缺少 stale 标志，切文档会串台')
    ok(/doc\.raw/.test(PAGE), '乐享文档 doc.raw 分支丢失')
  }],

  ['项目文档守卫：33 份散落 md 路径真实存在且 key 唯一', () => {
    eq(PROJECT_DOCS.length, 33)
    const keys = new Set()
    for (const d of PROJECT_DOCS) {
      ok(!keys.has(d.key), `key 重复：${d.key}`)
      keys.add(d.key)
      ok(fs.existsSync(path.join(ROOT, d.path)), `文档不存在：${d.path}`)
      ok(d.name && !d.nameKey, `${d.key} 名称应中文直给`)
    }
    const allKeys = AI_GUIDE_DOCS.map((d) => d.key)
    eq(new Set(allKeys).size, allKeys.length, '全量文档 key 有重复')
  }],

  ['项目文档守卫：glob 覆盖每个 catalog path', () => {
    for (const d of PROJECT_DOCS) {
      const root = d.path.startsWith('tests/test-reports/')
        ? 'tests/test-reports'
        : d.path.split('/')[0]
      ok(PAGE.includes(`@root/${root}`), `glob 未覆盖 ${d.path}`)
    }
  }],
]
