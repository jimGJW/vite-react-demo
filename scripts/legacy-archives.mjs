/**
 * scripts/legacy-archives.mjs · 生成项目级代码档案
 * ===============================================================
 * 产出 src/lib/legacy/archives.js：
 * 每个项目的「跨模块横向档案」——这个项目整体用了哪些依赖库、
 * 哪些 UI 组件、导出了哪些符号、注册了哪些接口路径。
 *
 * 为什么单独一份文件：
 *   - manifest.js 是侧边栏菜单用的，必须保持轻量（首屏加载）；
 *   - projects.js 含全量源码片段，5MB，不能进首屏；
 *   - 档案汇总只有百来 KB，独立成文件后由存量总览页按需加载。
 *
 * 用法：node scripts/legacy-archives.mjs
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { PROJECTS, MANIFEST } from '../src/lib/legacy/index.js'
import { extractSpec } from '../src/lib/legacy/spec.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const PROJECT_ROOT = path.resolve(__dirname, '..')
const OUT = path.join(PROJECT_ROOT, 'src/lib/legacy/archives.js')

/** 各维度保留上限（项目级要宽，模块级才做裁剪） */
const CAP = {
  imports: 60,
  elements: 80,
  exports: 60,
  functions: 60,
  classes: 40,
  routes: 40,
  apis: 30,
  sections: 40,
  entries: 60,
  libs: 20,
  assets: 40,
}

/**
 * 合并模块档案里的一个维度（去重 + 截断）。
 * @param {Array<object>} specs 各模块的规格
 * @param {string} key 维度名
 * @param {number} cap 上限
 * @returns {string[]} 合并结果
 */
function mergeDim(specs, key, cap) {
  const out = []
  for (const spec of specs) {
    for (const v of spec.profile?.[key] || []) {
      if (typeof v !== 'string' || !v) continue
      if (!out.includes(v)) out.push(v)
      if (out.length >= cap) return out
    }
  }
  return out
}

function main() {
  const metaById = new Map(MANIFEST.map((m) => [m.id, m]))
  const archives = []

  for (const project of PROJECTS) {
    const meta = metaById.get(project.id)
    const specs = [...project.modules, ...project.backendModules].map((m) => extractSpec(m))

    /* 项目下的业务域（与生成器同口径：模块目录的父级） */
    const domainMap = new Map()
    for (const m of [...project.modules, ...project.backendModules]) {
      const parts = String(m.dir || '').split('/')
      const key = parts.length > 1 ? parts[parts.length - 2] : parts[parts.length - 1]
      if (!domainMap.has(key)) domainMap.set(key, [])
      domainMap.get(key).push(m.name)
    }

    /* 技术栈（沿用扫描器结果） */
    const stacks = [...new Set(project.stack || [])]

    archives.push({
      project: project.name,
      slug: meta?.slug || project.id,
      host: meta?.host || 'react',
      stack: stacks,
      moduleCount: project.modules.length + project.backendModules.length,
      routeCount: (project.routes || []).length,
      fileCount: project.stats?.codeFiles || 0,
      lines: project.stats?.lines || 0,
      domainCount: domainMap.size,
      domains: [...domainMap.entries()].map(([key, mods]) => ({ key, count: mods.length })),
      /* 跨模块横向档案 */
      imports: mergeDim(specs, 'imports', CAP.imports),
      elements: mergeDim(specs, 'elements', CAP.elements),
      exports: mergeDim(specs, 'exports', CAP.exports),
      functions: mergeDim(specs, 'functions', CAP.functions),
      classes: mergeDim(specs, 'classes', CAP.classes),
      routes: mergeDim(specs, 'routes', CAP.routes),
      apis: mergeDim(specs, 'apis', CAP.apis),
      sections: mergeDim(specs, 'sections', CAP.sections),
      entries: mergeDim(specs, 'entries', CAP.entries),
      libs: mergeDim(specs, 'libs', CAP.libs),
      assets: mergeDim(specs, 'assets', CAP.assets),
    })
  }

  const body = `/**
 * lib/legacy/archives.js · 项目级代码档案（生成物，勿手改）
 * ===============================================================
 * 由 scripts/legacy-archives.mjs 生成。
 *
 * 每个项目一份「跨模块横向档案」：这个项目整体依赖哪些库、
 * 用了哪些 UI 组件、导出哪些符号、注册哪些接口路径。
 *
 * 单模块档案在内容层（src/data/legacy/<项目>.js），
 * 本文件是项目层的汇总，供存量总览页按需加载。
 *
 * ⚠ 改数据请改扫描器后重跑：
 *   node scripts/legacy-scan.mjs && node scripts/legacy-archives.mjs
 */
export const LEGACY_ARCHIVES = ${JSON.stringify(archives, null, 1)}

export const LEGACY_ARCHIVE_TOTAL = ${archives.length}

/**
 * 按项目 slug 取档案。
 * @param {string} slug 项目 slug
 * @returns {object|null} 档案
 */
export function getLegacyArchive(slug) {
  return LEGACY_ARCHIVES.find((a) => a.slug === slug) || null
}

export default LEGACY_ARCHIVES
`

  fs.writeFileSync(OUT, body, 'utf8')
  const size = (fs.statSync(OUT).size / 1024).toFixed(0)
  console.log(`✓ 项目级代码档案已生成：${archives.length} 个项目`)
  console.log(`  文件：src/lib/legacy/archives.js（${size} KB）`)
}

main()
