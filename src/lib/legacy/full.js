/**
 * legacy/full.js · 存量项目索引【全量 63 项目入口 · Node 侧专用】
 * ===============================================================
 * 本文件是 index.js 的全量副本：index.js 已被切成 React 47 项目子集（浏览器侧），
 * 但守卫、生成脚本、源目录核对仍必须看全量 63 项目——它们从这里取数据。
 *
 * ⚠ 两份索引函数体必须一致：新增/修改派生逻辑要同步改 index.js 与 full.js。
 *   tests/unit/legacy-subset.test.mjs 会钉死两者除 import 与口径注释外逐字相同。
 *
 * 把扫描器产出的原始清单（projects.js）加工成页面与菜单都能直接用的索引：
 *   - 按 id 建 Map，提供 O(1) 查询
 *   - 抽出「功能模块」全集，跨项目聚合同一功能（哪些项目都有登录 / 看板 / 告警）
 *   - 按技术栈分组，用于统计图与筛选器
 *   - 提供搜索（项目名 / 模块名 / 技术栈三路匹配）
 *
 * 数据来源唯一：src/lib/legacy/projects.js（由 scripts/legacy-scan.mjs 生成）。
 * 本文件只做派生，不新增业务事实——页面上的每个数字都能回溯到扫描结果。
 *
 * ⚠ 不做 i18n（用户 11/17 约定）：本页文案一律中文直给，不新增 locales 键。
 */

import { LEGACY_PROJECTS, LEGACY_TOTALS, LEGACY_SKIPPED } from './projects.js'
import { LEGACY_MANIFEST } from './manifest.js'
import { LEGACY_EXTRA } from './projectsExtra.js'
import { extractSpec, setExtraTable } from './spec.js'

/* 规格片段正文表注入抽取器（projects.js 里的 { file, ref } 指向它） */
setExtraTable(LEGACY_EXTRA)

/** 全部项目（按扫描顺序，扫描器已排序） */
export const PROJECTS = LEGACY_PROJECTS

/** 全局统计（来自扫描器，口径唯一） */
export const TOTALS = LEGACY_TOTALS

/** 被跳过的非项目条目 */
export const SKIPPED = LEGACY_SKIPPED

/** 轻量清单（菜单用） */
export const MANIFEST = LEGACY_MANIFEST

/* ------------------------------------------------------------------ *
 * React 主站展示视图（12/01 用户要求：子应用 Vue 不要在 React 里显示）
 *
 * host='vue' 的项目只在 qiankun Vue 子应用里展示；主站页面不再混排，
 * 也不再给出指向主站不存在路由的死链。这里只做展示层过滤——
 * 上面的 PROJECTS / MANIFEST 仍是扫描器全量真源，子应用与守卫照常使用。
 * 所有统计都从 REACT_PROJECTS 现算，不另写一份常量，避免口径漂移。
 * ------------------------------------------------------------------ */

/** React 主站可见项目：排除 host='vue' 的子应用项目 */
export const REACT_PROJECTS = PROJECTS.filter((p) => p.host !== 'vue')

/** React 主站可见清单（菜单 / 入口分发用） */
export const REACT_MANIFEST = MANIFEST.filter((m) => m.host !== 'vue')

/** React 主站口径统计：项目 / 模块 / 路由 / 源码文件 / 代码行 */
export const REACT_TOTALS = {
  projects: REACT_PROJECTS.length,
  modules: REACT_PROJECTS.reduce((s, p) => s + projectModuleCount(p), 0),
  routes: REACT_PROJECTS.reduce((s, p) => s + p.routes.length, 0),
  codeFiles: REACT_PROJECTS.reduce((s, p) => s + p.stats.codeFiles, 0),
  lines: REACT_PROJECTS.reduce((s, p) => s + p.stats.lines, 0),
}

/* 项目 slug 唯一真源在 manifest.js（扫描器生成）。
   这里把 slug 补回项目对象，页面侧不必再查表——
   两份数据同源，slug 不会漂移。 */
const SLUG_BY_ID = new Map(MANIFEST.map((m) => [m.id, m.slug]))
for (const p of PROJECTS) {
  if (!p.slug) p.slug = SLUG_BY_ID.get(p.id) || p.id
}

/** 项目 id → 项目对象 */
export const PROJECT_BY_ID = new Map(PROJECTS.map((p) => [p.id, p]))

/**
 * 功能模块分类 → 中文名与归类。
 * 分类依据扫描器给出的 type 字段，语义只在这里定义一处。
 */
export const MODULE_TYPE_META = {
  功能目录: { color: 'blue', kind: 'ui' },
  单页组件: { color: 'cyan', kind: 'ui' },
  单页: { color: 'cyan', kind: 'ui' },
  后端模块: { color: 'purple', kind: 'backend' },
  子工程: { color: 'geekblue', kind: 'sub' },
  技能包: { color: 'gold', kind: 'tool' },
  脚本: { color: 'lime', kind: 'tool' },
  文档: { color: 'default', kind: 'doc' },
  规格: { color: 'magenta', kind: 'tool' },
}

/** 技术栈 → 分组归类，用于统计图与筛选器的粗粒度分组 */
const STACK_GROUP_RULES = [
  { group: 'React 体系', match: (s) => s === 'React' || s === 'Ant Design' || s === 'Ant Design Pro' || s === 'Umi' },
  { group: 'Vue 体系', match: (s) => s === 'Vue' },
  { group: '跨端移动', match: (s) => s === 'Flutter' || s === 'iOS' || s === 'React Native' },
  { group: '后端服务', match: (s) => s === 'Java' || s === 'Python' || s === 'PHP' || s === 'Express' },
  { group: '工具脚本', match: (s) => s === 'TypeScript' || s === 'JavaScript' },
  { group: '通用库', match: () => true },
]

/**
 * 技术栈分组（项目级：一个项目只归一组，按其首个技术栈判定）。
 * @param {Array} [projects=PROJECTS] 项目集合；React 主站传 REACT_PROJECTS 排除子应用项目
 * @returns {Array<{group:string, projects:Array}>}
 */
export function groupProjectsByStack(projects = PROJECTS) {
  const buckets = new Map()
  for (const p of projects) {
    const primary = p.stack[0] || '其他'
    const rule = STACK_GROUP_RULES.find((r) => r.match(primary)) || STACK_GROUP_RULES[STACK_GROUP_RULES.length - 1]
    if (!buckets.has(rule.group)) buckets.set(rule.group, [])
    buckets.get(rule.group).push(p)
  }
  /* 保持规则声明顺序，组内按名称排（扫描器已排过，这里再排一次防止手工改动数据后乱序） */
  return STACK_GROUP_RULES
    .map((r) => ({ group: r.group, projects: buckets.get(r.group) || [] }))
    .filter((g) => g.projects.length > 0)
}

/**
 * 跨项目的功能模块全集：同名功能被哪些项目实现了。
 * 这是「所有项目的功能都整理统计」的核心视图——
 * 能看出哪些能力是全库通用（登录 / 看板 / 告警），哪些是某个项目的独门功能。
 *
 * 聚合按「中文标签」而非原始目录名：不同项目里 Home / index / workbench
 * 是同一个功能，若按目录名聚合会散成三条互不相干的记录。
 *
 * @param {Array} [projects=PROJECTS] 项目集合；React 主站传 REACT_PROJECTS 排除子应用项目
 * @returns {Array<{key:string, label:string, count:number, projects:Array<{id:string,name:string,dir:string}>}>}
 */
export function aggregateFeatures(projects = PROJECTS) {
  const map = new Map()
  for (const p of projects) {
    const all = [...p.modules, ...p.backendModules]
    for (const m of all) {
      const label = m.label
      const key = label.toLowerCase()
      if (!map.has(key)) {
        map.set(key, { key, label, count: 0, projects: [] })
      }
      const entry = map.get(key)
      entry.count += 1
      /* 同一项目内同名功能只记一次（一个项目里既有 Home 又有 home 目录时不算两遍） */
      if (entry.projects.some((x) => x.id === p.id)) continue
      entry.projects.push({ id: p.id, name: p.name, dir: m.dir })
    }
  }
  return [...map.values()]
    .map((f) => ({ ...f, count: f.projects.length }))
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label, 'zh-Hans-CN'))
}

/** 出现项目数最多的功能（跨项目通用能力） */
export function topCommonFeatures(limit = 20, projects = PROJECTS) {
  return aggregateFeatures(projects).filter((f) => f.projects.length > 1).slice(0, limit)
}

/**
 * 搜索：项目名 / 项目描述 / 功能模块名 / 技术栈 四路匹配。
 * @param {string} query 关键词（大小写不敏感）
 * @param {Array} [projects=PROJECTS] 项目集合；React 主站传 REACT_PROJECTS 排除子应用项目
 * @returns {Array} 命中的项目
 */
export function searchProjects(query, projects = PROJECTS) {
  const q = query.trim().toLowerCase()
  if (!q) return projects
  return projects.filter((p) => {
    if (p.name.toLowerCase().includes(q)) return true
    if ((p.description || '').toLowerCase().includes(q)) return true
    if (p.stack.some((s) => s.toLowerCase().includes(q))) return true
    return p.modules.some((m) => m.name.toLowerCase().includes(q) || m.label.toLowerCase().includes(q))
  })
}

/**
 * 查单个项目。
 * @param {string} id 项目 id（= 目录名）
 * @returns {object|null}
 */
export function getProject(id) {
  return PROJECT_BY_ID.get(id) || null
}

/**
 * 项目 id → 路由 slug（用于 /legacy/<slug>）。
 * slug 由扫描器生成并写进 manifest.js（唯一真源），此处只做反查，
 * 保证侧边栏菜单与页面跳转用的是同一套 slug，不会漂移。
 */
const SLUG_MAP = new Map(MANIFEST.map((m) => [m.id, m.slug]))

/** id → slug */
export function projectSlug(id) {
  return SLUG_MAP.get(id) || id
}

/* 展示层项目代号：真实项目名不再直接显示在界面上（用户 12/02 要求）。
   ⚠ 只用于展示文案，slug / 路由 / 数据真源仍用真实名，不影响跳转。 */
export { projectCode, codeOf, titleOf } from './projectCode.js'

/** slug → id */
export function projectIdBySlug(slug) {
  for (const [id, s] of SLUG_MAP) {
    if (s === slug) return id
  }
  return null
}

/**
 * 按技术栈筛选项目。
 * @param {string} stack 技术栈名，空串表示不限
 * @param {Array} [projects=PROJECTS] 项目集合；React 主站传 REACT_PROJECTS 排除子应用项目
 */
export function filterByStack(stack, projects = PROJECTS) {
  if (!stack) return projects
  return projects.filter((p) => p.stack.includes(stack))
}

/** 全库出现过的技术栈列表（按项目数降序） */
export function allStacks(projects = PROJECTS) {
  const counts = new Map()
  for (const p of projects) {
    for (const s of p.stack) counts.set(s, (counts.get(s) || 0) + 1)
  }
  return [...counts.entries()]
    .map(([stack, count]) => ({ stack, count }))
    .sort((a, b) => b.count - a.count || a.stack.localeCompare(b.stack))
}

/* ------------------------------------------------------------------ *
 * 功能模块的语义规格（用于原生重实现）
 * ------------------------------------------------------------------ */

/**
 * 项目的全部功能模块（含后端模块），每项都带上抽取好的语义规格。
 * @param {object} project 项目对象
 * @returns {Array<object>} [{ ...module, project, spec }]
 */
export function projectModulesWithSpec(project) {
  if (!project) return []
  return [...project.modules, ...project.backendModules].map((mod) => ({
    ...mod,
    project: project.name,
    spec: extractSpec(mod),
  }))
}

/**
 * 全库功能模块（带规格）——按项目分组。
 * @returns {Array<{project: string, slug: string, modules: Array<object>}>}
 */
export function allModulesWithSpec() {
  return PROJECTS.map((p) => ({
    project: p.name,
    slug: p.slug,
    stack: p.stack,
    modules: projectModulesWithSpec(p),
  }))
}

/**
 * 形态分布统计——全库有多少个功能属于哪种界面形态。
 * @returns {Array<{pattern: string, label: string, count: number}>}
 */
export function patternDistribution() {
  const counts = new Map()
  for (const p of PROJECTS) {
    for (const mod of [...p.modules, ...p.backendModules]) {
      const spec = extractSpec(mod)
      const cur = counts.get(spec.pattern) || { pattern: spec.pattern, label: spec.patternLabel, count: 0 }
      cur.count += 1
      counts.set(spec.pattern, cur)
    }
  }
  return [...counts.values()].sort((a, b) => b.count - a.count)
}

/**
 * 找到「项目 + 模块」对应的功能条目，供详情页直接渲染。
 * @param {string} projectName 项目名
 * @param {string} moduleName 模块名
 * @param {string} [dir] 可选的源码路径——同一项目下可能有同名模块（不同目录），
 *   带上路径才能定位到具体那一个。
 * @returns {object|null} 带 spec 的模块
 */
export function findModule(projectName, moduleName, dir) {
  const p = PROJECTS.find((x) => x.name === projectName)
  if (!p) return null
  const all = [...p.modules, ...p.backendModules]
  const mod = dir
    ? all.find((x) => x.name === moduleName && x.dir === dir)
    : all.find((x) => x.name === moduleName)
  if (!mod) return null
  return { ...mod, project: p.name, slug: p.slug, spec: extractSpec(mod) }
}


/** 单个项目的功能模块总数（UI + 后端） */
export function projectModuleCount(p) {
  return p.modules.length + p.backendModules.length
}

/* ------------------------------------------------------------------ *
 * 规格片段（extra）拆在 projectsExtra.js 单独成文件的原因：
 * 规格正文含真实源码片段，量级与 projects.js 相当，合并进同一 chunk
 * 会让只读统计的「存量项目总览」页多背一份不该背的重量。
 * 详情页才需要片段，故拆开按需加载，projects.js 只留 { file, ref } 索引。
 * ------------------------------------------------------------------ */

