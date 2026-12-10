/**
 * legacy-react-subset.mjs · 从扫描器全量产物派生 React 主站数据子集
 * ===============================================================
 * 为什么需要这一层：
 *   src/lib/legacy/index.js 静态 import 了全量 projects.js(4.0MB) +
 *   projectsExtra.js(5.0MB) + manifest.js。React 主站只用其中 47/63 个项目，
 *   另外 16 个 Vue 项目由 qiankun 子应用消费，却跟着进了 legacy chunk。
 *
 * 本脚本只做「过滤 + 保留结构」，不改扫描器真源、不改任何业务事实：
 *   - subset/projects.js      React 47 个项目（字段原样）
 *   - subset/manifest.js      React 47 条菜单项（字段原样）
 *   - subset/projectsExtra.js 只保留 React 引用的片段，**保留原数组下标**
 *
 * ⚠ 关键：extra 表用 null 占位而不是压缩下标。projects.js 里
 *   snippet.extra[].ref 指向的正是 LEGACY_EXTRA 的下标；若去掉未引用项，
 *   下标会整体位移，所有 React 模块抽出的规格都会错位。null 占位让 ref 原样可用。
 *
 * 生成物：src/lib/legacy/subset/*.js（勿手改，改数据请改扫描器后重跑本脚本）
 * 用法：node scripts/legacy-react-subset.mjs
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { LEGACY_PROJECTS, LEGACY_TOTALS, LEGACY_SKIPPED } from '../src/lib/legacy/projects.js'
import { LEGACY_MANIFEST } from '../src/lib/legacy/manifest.js'
import { LEGACY_EXTRA } from '../src/lib/legacy/projectsExtra.js'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const OUT_DIR = path.join(ROOT, 'src', 'lib', 'legacy', 'subset')

const reactIds = new Set(LEGACY_MANIFEST.filter((m) => m.host === 'react').map((m) => m.id))
const projects = LEGACY_PROJECTS.filter((p) => reactIds.has(p.id))
const manifest = LEGACY_MANIFEST.filter((m) => m.host === 'react')

/* React 项目实际引用到的 extra 下标（含 UI 模块与后端模块） */
const usedRefs = new Set()
for (const p of projects) {
  for (const mod of [...p.modules, ...p.backendModules]) {
    for (const r of mod?.snippet?.extra || []) {
      if (typeof r.ref === 'number') usedRefs.add(r.ref)
    }
  }
}
/* 保留下标：未引用的位置放 null，ref 语义不变 */
const extra = LEGACY_EXTRA.map((item, i) => (usedRefs.has(i) ? item : null))

const totals = {
  ...LEGACY_TOTALS,
  projects: projects.length,
  modules: projects.reduce((s, p) => s + projectModuleCount(p), 0),
  routes: projects.reduce((s, p) => s + (p.routes?.length || 0), 0),
  codeFiles: projects.reduce((s, p) => s + (p.stats?.codeFiles || 0), 0),
  lines: projects.reduce((s, p) => s + (p.stats?.lines || 0), 0),
  reactProjects: projects.length,
  vueProjects: 0,
}

function projectModuleCount(p) {
  return (p.modules?.length || 0) + (p.backendModules?.length || 0)
}

const header = (title, source) => `/**
 * ${title} · React 主站数据子集（生成物，勿手改）
 * ===============================================================
 * 由 scripts/legacy-react-subset.mjs 从 ${source} 派生，只含 host='react' 的 47 个项目。
 * 全量真源仍在 upstream 文件里，Node 侧守卫 / 生成脚本请用 lib/legacy/full.js。
 *
 * ⚠ 改数据请改扫描器后重跑：node scripts/legacy-scan.mjs && node scripts/legacy-react-subset.mjs
 */
`

fs.mkdirSync(OUT_DIR, { recursive: true })
const files = [
  ['projects.js', header('subset/projects', 'projects.js') +
    `export const LEGACY_PROJECTS = ${JSON.stringify(projects, null, 2)}\n\n` +
    `export const LEGACY_TOTALS = ${JSON.stringify(totals, null, 2)}\n\n` +
    `export const LEGACY_SKIPPED = ${JSON.stringify(LEGACY_SKIPPED, null, 2)}\n\n` +
    `export default LEGACY_PROJECTS\n`],
  ['manifest.js', header('subset/manifest', 'manifest.js') +
    `export const LEGACY_MANIFEST = ${JSON.stringify(manifest, null, 2)}\n\n` +
    `export default LEGACY_MANIFEST\n`],
  ['projectsExtra.js', header('subset/projectsExtra', 'projectsExtra.js') +
    `/* ref 原样指向本表下标；Vue 项目专用片段保留 null 占位，绝不压缩数组 */\n` +
    `export const LEGACY_EXTRA = ${JSON.stringify(extra, null, 2)}\n\n` +
    `export default LEGACY_EXTRA\n`],
]

for (const [name, content] of files) {
  fs.writeFileSync(path.join(OUT_DIR, name), content)
  console.log(`✓ subset/${name}  ${(Buffer.byteLength(content) / 1024 / 1024).toFixed(2)}MB`)
}
console.log(`React 项目 ${projects.length}/${LEGACY_PROJECTS.length}，extra 有效 ${usedRefs.size}/${LEGACY_EXTRA.length}（null 占位 ${LEGACY_EXTRA.length - usedRefs.size}）`)
