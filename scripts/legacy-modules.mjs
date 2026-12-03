#!/usr/bin/env node
/**
 * scripts/legacy-modules.mjs · 全库功能模块索引生成器
 * ===============================================================
 * 做什么：
 *   把扫描器采集到的 1880 个功能模块，整理成一张**轻量可检索索引**，
 *   落到 src/lib/legacy/modules.js。
 *
 * 为什么要有这一层：
 *   1. 用户诉求：「优化补充你整理的具体功能模块」——业务域工作台已经能看
 *      「每个域长什么样」，但还需要一张**平铺的模块总览**，
 *      能按模块名 / 目录 / 项目 / 形态把全库模块逐个翻出来；
 *   2. projects.js（含源码片段）有 4.4MB、projectsExtra.js 有 5.2MB，
 *      纯列表页带上它们太重。索引层只留元信息（约 0.5MB），
 *      真正的源码正文走 src/lib/legacy/sources/<项目>.js 按需加载；
 *   3. 索引里的「业务域」按模块目录的父目录聚合，与生成器产出工作台的
 *      分区规则一致（同一份口径，不能两处各算一遍）。
 *
 * 数据来源唯一：src/lib/legacy/projects.js + manifest.js（扫描器生成）。
 * 形态判定复用 @lib/legacy/spec.js 的语义抽取器，语义只定义一处。
 *
 * 用法：node scripts/legacy-modules.mjs
 */

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const OUT_FILE = path.join(ROOT, 'src/lib/legacy/modules.js')

/**
 * 模块所属业务域：按模块目录的父目录聚合。
 * 与 scripts/legacy-port-react.mjs 的 toDomains 同一口径。
 *
 * @param {string} dir 模块源码目录
 * @returns {string} 业务域名
 */
function domainOf(dir) {
  const parts = String(dir || '').split('/')
  return parts.length > 1 ? parts[parts.length - 2] : parts[parts.length - 1]
}

/**
 * 把模块目录与路由表关联：路由路径里出现模块目录名（或其末段）就算这条模块的。
 * 关联不上就空数组——不猜、不硬凑。
 *
 * @param {object[]} routes 项目路由表
 * @param {string} dir 模块源码目录
 * @returns {string[]} 命中的路由路径
 */
function routesOf(routes, dir) {
  const parts = String(dir || '').split('/')
  const name = parts[parts.length - 1]
  const parent = parts.length > 1 ? parts[parts.length - 2] : ''
  const out = []
  for (const r of routes || []) {
    const path = String(r.path || '')
    if (!path) continue
    const hit =
      (name && path.includes(name)) ||
      (parent && parent.length > 2 && path.includes(parent))
    if (hit) out.push(path)
    if (out.length >= 6) break
  }
  return out
}

async function main() {
  const { PROJECTS, MANIFEST } = await import(
    `file://${path.join(ROOT, 'src/lib/legacy/index.js')}`
  )
  const { extractSpec } = await import(
    `file://${path.join(ROOT, 'src/lib/legacy/spec.js')}`
  )

  const metaById = new Map(MANIFEST.map((m) => [m.id, m]))
  const index = []
  const patternCount = new Map()
  const typeCount = new Map()

  for (const project of PROJECTS) {
    const meta = metaById.get(project.id)
    const projectSlug = meta?.slug || project.id
    const host = meta?.host || 'react'
    for (const mod of [...project.modules, ...project.backendModules]) {
      const spec = extractSpec(mod)
      patternCount.set(spec.pattern, (patternCount.get(spec.pattern) || 0) + 1)
      typeCount.set(mod.type || '未分类', (typeCount.get(mod.type || '未分类') || 0) + 1)
      const routePaths = routesOf(project.routes, mod.dir)
      index.push({
        project: project.name,
        projectSlug,
        host,
        domain: domainOf(mod.dir),
        name: mod.name,
        label: mod.label,
        dir: mod.dir,
        type: mod.type || '未分类',
        pattern: spec.pattern,
        patternLabel: spec.patternLabel,
        patternHint: spec.patternHint,
        confidence: spec.confidence,
        columnCount: spec.columns.length,
        fieldCount: spec.fields.length,
        actionCount: spec.actions.length,
        optionCount: spec.options.length,
        metricCount: spec.metrics.length,
        hasSource: Boolean(mod.snippet?.code),
        /* —— 源码体量与位置：让「这个模块到底有多大」一眼可见 —— */
        file: mod.snippet?.file || '',
        lines: mod.snippet?.lines || 0,
        fileCount: 1 + (mod.snippet?.extra?.length || 0),
        extraFiles: (mod.snippet?.extra || []).slice(0, 6).map((e) => e.file),
        /* 源文件状态：'' 正常 / 'missing' 未定位到 / 'no-source' 目录内无源码 */
        empty: mod.snippet?.empty || '',
        /* —— 路由归属 —— */
        routeCount: routePaths.length,
        routePaths,
        /* —— 结构化规格：紧凑元组，页面侧再展开成对象 ——
           用元组而不是对象键，是因为这里有 1880 × 几十项，
           对象形态会把索引撑到两倍体积。 */
        columns: spec.columns.map((c) => [c.key, c.label]),
        fields: spec.fields.map((f) => [f.key, f.label, f.type || 'input']),
        filters: spec.filters.map((f) => [f.key, f.label]),
        actions: spec.actions.map((a) => a.label),
        options: spec.options.flatMap((o) => o.items).filter((x) => typeof x === 'string').slice(0, 12),
        metrics: spec.metrics.map((m) => m.label),
        /* —— 代码档案：第 4 轮新增。
           小组件 / 目录 / 文档类模块抽不到列与字段，
           这份档案（依赖 / UI 组件 / 导出 / props / 状态 / 接口 / 目录文件）
           是它们唯一且真实的信息来源。
           这里存成紧凑数组，页面侧再展开成对象。 */
        profile: {
          imports: (spec.profile?.imports || []).slice(0, 16),
          elements: (spec.profile?.elements || []).slice(0, 20),
          exports: (spec.profile?.exports || []).slice(0, 16),
          props: (spec.profile?.props || []).slice(0, 16),
          state: (spec.profile?.state || []).slice(0, 16),
          apis: (spec.profile?.apis || []).slice(0, 12),
          functions: (spec.profile?.functions || []).slice(0, 16),
          classes: (spec.profile?.classes || []).slice(0, 12),
          routes: (spec.profile?.routes || []).slice(0, 12),
          sections: (spec.profile?.sections || []).slice(0, 16),
          entries: (spec.profile?.entries || []).slice(0, 16),
          libs: (spec.profile?.libs || []).slice(0, 8),
          assets: (spec.profile?.assets || []).slice(0, 12),
        },
        /* 目录型模块的文件清单（前 20 个） */
        dirFiles: (mod.snippet?.dirFiles || []).slice(0, 20),
      })
    }
  }

  /* 稳定排序：项目 → 业务域 → 模块名，列表翻页时不会跳来跳去 */
  index.sort(
    (a, b) =>
      a.projectSlug.localeCompare(b.projectSlug, 'zh-Hans-CN') ||
      a.domain.localeCompare(b.domain, 'zh-Hans-CN') ||
      a.label.localeCompare(b.label, 'zh-Hans-CN'),
  )

  const patterns = [...patternCount.entries()]
    .map(([pattern, count]) => ({ pattern, count }))
    .sort((a, b) => b.count - a.count)

  const types = [...typeCount.entries()]
    .map(([type, count]) => ({ type, count }))
    .sort((a, b) => b.count - a.count)

  const body = `/**
 * lib/legacy/modules.js · 全库功能模块索引（生成物，勿手改）
 * ===============================================================
 * 由 scripts/legacy-modules.mjs 生成。
 *
 * 这是「业务域工作台」之外的**平铺视图**：全库 ${index.length} 个功能模块逐个可检索，
 * 每条给出归属项目、业务域、源码目录、界面形态与抽取置信度。
 *
 * 第 4 轮扩列：每条模块额外带上
 *   - 源码体量（入口文件 / 行数 / 文件数 / 同目录文件名列）
 *   - 路由归属（该模块命中的路由路径）
 *   - 结构化规格（列 / 字段 / 筛选项 / 动作 / 枚举 / 指标，紧凑元组）
 * 点开任意一条即可看到「这个模块到底是什么、含哪些字段、能做什么动作」。
 *
 * ⚠ 只含元信息（约 ${(JSON.stringify(index).length / 1024).toFixed(0)}KB），不带源码正文——
 *   源码正文在 src/lib/legacy/sources/<项目>.js，点开谁才加载谁。
 *
 * ⚠ 改数据请改扫描器后重跑：node scripts/legacy-scan.mjs && node scripts/legacy-modules.mjs
 */
export const LEGACY_MODULE_INDEX = ${JSON.stringify(index)}

/** 界面形态分布（口径唯一：来自语义抽取器） */
export const LEGACY_MODULE_PATTERNS = ${JSON.stringify(patterns)}

/** 模块类型分布（功能目录 / 自研组件 / 后端模块 …） */
export const LEGACY_MODULE_TYPES = ${JSON.stringify(types)}

/** 模块总数 */
export const LEGACY_MODULE_TOTAL = ${index.length}

/** 业务域总数（按项目 + 业务域去重） */
export const LEGACY_DOMAIN_TOTAL = new Set(LEGACY_MODULE_INDEX.map((m) => \`\${m.projectSlug}::\${m.domain}\`)).size

/**
 * 按关键词检索模块。
 * 命中判定：模块名 / 中文标签 / 源码目录 / 所属项目 / 业务域。
 *
 * @param {string} query 关键词
 * @returns {Array<object>} 命中的模块条目
 */
export function searchLegacyModules(query) {
  const q = String(query || '').trim().toLowerCase()
  if (!q) return LEGACY_MODULE_INDEX
  return LEGACY_MODULE_INDEX.filter((m) =>
    \`\${m.name} \${m.label} \${m.dir} \${m.project} \${m.domain}\`.toLowerCase().includes(q),
  )
}

/**
 * 按项目聚合模块。
 * @returns {Array<{project:string, projectSlug:string, host:string, count:number, modules:Array<object>}>}
 */
export function groupLegacyModulesByProject() {
  const map = new Map()
  for (const m of LEGACY_MODULE_INDEX) {
    if (!map.has(m.projectSlug)) {
      map.set(m.projectSlug, {
        project: m.project,
        projectSlug: m.projectSlug,
        host: m.host,
        count: 0,
        modules: [],
      })
    }
    const g = map.get(m.projectSlug)
    g.count += 1
    g.modules.push(m)
  }
  return [...map.values()]
}

/**
 * 取某个业务域下的全部模块（平铺索引里筛出来）。
 *
 * @param {string} projectSlug 项目 slug
 * @param {string} domain 业务域名
 * @returns {Array<object>} 该域的模块条目
 */
export function getLegacyDomainModules(projectSlug, domain) {
  return LEGACY_MODULE_INDEX.filter(
    (m) => m.projectSlug === projectSlug && m.domain === domain,
  )
}

export default LEGACY_MODULE_INDEX
`
  fs.writeFileSync(OUT_FILE, body, 'utf8')
  console.log(`✓ 功能模块索引已生成：${index.length} 个模块 / ${patterns.length} 种界面形态`)
  console.log(`  文件：src/lib/legacy/modules.js（${(body.length / 1024).toFixed(0)}KB）`)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
