#!/usr/bin/env node
/**
 * scripts/legacy-sources.mjs · 存量项目「脱敏原始源码」索引生成器
 * ===============================================================
 * 做什么：
 *   把扫描器采集到的源码片段（projects.js 里每个模块的 snippet）按项目
 *   拆成**一个项目一个文件**，落到 src/lib/legacy/sources/<file>.js，
 *   并生成一张 slug → 懒加载函数的注册表。
 *
 * 为什么拆：
 *   1. 用户诉求里「代码内容，具体效果」是一对——重实现给「效果」，
 *      本索引给「代码内容」，两者都要在本站能看；
 *   2. 整包 projects.js（4.4MB）+ projectsExtra.js（5.2MB）进主 chunk 太重，
 *      按项目拆开后，一个项目平均只有十几 KB，点开谁才加载谁；
 *   3. Vite 会把每个文件切成独立 chunk，天然按需加载。
 *
 * 数据来源唯一：src/lib/legacy/projects.js（扫描器生成，片段已脱敏）。
 * 本脚本只做「拆分 + 索引」，不新增任何业务事实。
 *
 * 用法：node scripts/legacy-sources.mjs
 */

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')

const SRC_LIB = path.join(ROOT, 'src/lib/legacy')
const OUT_DIR = path.join(SRC_LIB, 'sources')

/**
 * 把 slug 变成安全的文件名（slug 可能含中文，这里只做「文件名安全」处理）。
 * @param {string} slug
 * @param {number} index 序号，避免清洗后重名
 * @returns {string}
 */
function safeFileName(slug, index) {
  const ascii = String(slug)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
  return ascii ? `${ascii}.js` : `project-${index}.js`
}

/**
 * 生成单个项目的源码索引文件正文。
 * @param {object} project 项目对象（来自 projects.js）
 * @returns {string}
 */
function renderSourceFile(project) {
  const modules = []
  for (const m of [...project.modules, ...project.backendModules]) {
    const sn = m.snippet
    if (!sn?.code || !String(sn.code).trim()) continue
    modules.push({
      name: m.name,
      label: m.label,
      dir: m.dir,
      file: sn.file,
      lang: sn.lang || 'text',
      lines: sn.total || sn.lines || String(sn.code).split('\n').length,
      code: sn.code,
    })
  }
  const body = JSON.stringify(modules, null, 2)
  return `/**
 * lib/legacy/sources/ · ${project.name} 的脱敏原始源码索引（生成物，勿手改）
 * ===============================================================
 * 采集自存量项目 ${project.name}，正文已在扫描阶段完成脱敏。
 * 共 ${modules.length} 个模块带源码片段。
 *
 * ⚠ 由 scripts/legacy-sources.mjs 生成；改数据请改扫描器后重跑。
 */
export const PROJECT_SOURCES = ${body}

export default PROJECT_SOURCES
`
}

/**
 * 生成注册表（slug → 懒加载）。
 * @param {Array<{slug:string,file:string}>} entries
 * @returns {string}
 */
function renderRegistry(entries) {
  const lines = []
  lines.push('/**')
  lines.push(' * lib/legacy/sources/registry.js · 存量项目源码索引注册表（生成物，勿手改）')
  lines.push(' * ===============================================================')
  lines.push(' * slug → 该项目源码索引文件的懒加载函数。')
  lines.push(' *')
  lines.push(' * 为什么要注册表而不是一条动态路由直接 import：')
  lines.push(' *   「按 slug 拼出来的 import 路径」是变量路径，Vite 静态分析不到，')
  lines.push(' *   构建期不会生成 chunk，运行时必然 404。这里每条都是字面量 import，')
  lines.push(' *   构建期就能切出独立 chunk。')
  lines.push(' *')
  lines.push(' * ⚠ 由 scripts/legacy-sources.mjs 生成，勿手改。')
  lines.push(' */')
  lines.push('')
  lines.push('/** slug → 懒加载函数 */')
  lines.push('export const LEGACY_SOURCE_LOADERS = {')
  for (const e of entries) {
    lines.push(`  ${JSON.stringify(e.slug)}: () => import('./${e.file}'),`)
  }
  lines.push('}')
  lines.push('')
  lines.push('/** 全部可查看源码的项目 slug */')
  lines.push('export const LEGACY_SOURCE_SLUGS = Object.keys(LEGACY_SOURCE_LOADERS)')
  lines.push('')
  lines.push('/**')
  lines.push(' * 该 slug 是否有源码索引。')
  lines.push(' * @param {string} slug')
  lines.push(' * @returns {boolean}')
  lines.push(' */')
  lines.push('export function hasLegacySource(slug) {')
  lines.push('  return Boolean(slug) && Object.prototype.hasOwnProperty.call(LEGACY_SOURCE_LOADERS, slug)')
  lines.push('}')
  lines.push('')
  lines.push('export default LEGACY_SOURCE_LOADERS')
  lines.push('')
  return lines.join('\n')
}

async function main() {
  const projectsFile = path.join(SRC_LIB, 'projects.js')
  const manifestFile = path.join(SRC_LIB, 'manifest.js')
  if (!fs.existsSync(projectsFile) || !fs.existsSync(manifestFile)) {
    console.error('✗ 缺少扫描结果：先跑 node scripts/legacy-scan.mjs')
    process.exit(1)
  }

  const { LEGACY_PROJECTS } = await import(`file://${projectsFile}`)
  const { LEGACY_MANIFEST } = await import(`file://${manifestFile}`)

  const slugById = new Map(LEGACY_MANIFEST.map((m) => [m.id, m.slug]))

  fs.mkdirSync(OUT_DIR, { recursive: true })

  /* 清掉上一轮的旧产物（只删本目录下的 .js，目录本身保留） */
  for (const f of fs.readdirSync(OUT_DIR)) {
    if (f.endsWith('.js')) fs.unlinkSync(path.join(OUT_DIR, f))
  }

  const usedFiles = new Set()
  const entries = []
  let totalModules = 0
  let totalBytes = 0

  LEGACY_PROJECTS.forEach((project, i) => {
    const slug = slugById.get(project.id) || project.id
    let file = safeFileName(slug, i)
    /* 清洗后重名时补序号 */
    let n = 2
    while (usedFiles.has(file)) {
      file = safeFileName(`${slug}-${n}`, i)
      n += 1
    }
    usedFiles.add(file)

    const content = renderSourceFile(project)
    fs.writeFileSync(path.join(OUT_DIR, file), content)
    totalBytes += content.length
    const count = (content.match(/"file":/g) || []).length
    totalModules += count
    entries.push({ slug, file })
  })

  fs.writeFileSync(path.join(OUT_DIR, 'registry.js'), renderRegistry(entries))

  console.log(`✓ 源码索引已生成：${entries.length} 个项目 / ${totalModules} 个模块片段`)
  console.log(`  目录：src/lib/legacy/sources/（含 registry.js）`)
  console.log(`  体积：${(totalBytes / 1024 / 1024).toFixed(2)} MB（按项目分片，点开谁加载谁）`)
}

main()
