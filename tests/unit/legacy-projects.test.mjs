/**
 * legacy-projects.test.mjs · 存量项目集成守卫
 * ===============================================================
 * 钉死「旧项目素材库里的所有项目都被整理统计、按栈分流并集成进本站」这条不变量：
 *  1. 扫描器产物与源目录实际内容一致（项目数、名字集合、被跳过的条目）；
 *  2. 每个项目都有可用的 slug、菜单项与功能模块，不允许出现「0 模块项目」；
 *  3. manifest（菜单用）与 projects（页面用）两份数据严格对齐；
 *  4. 侧边栏按项目名分菜单：每个项目都在菜单里出现且 key 唯一；
 *  5. 页面路由与 head 元数据登记齐全；
 *  6. 语义规格抽取可用：形态在已知集合内、列与字段有可读标签；
 *  7. 渲染数据层确定性且不含真实标识；
 *  8. 栈分流正确：React 系落主站、Vue 系落 qiankun 子应用，两边体例一致；
 *  9. 业务域体例：每个项目的工作台都是「顶部 Tabbar + 可增删改表」；
 * 10. 好方法 / 移植组件已解析成**独立可 import 的模块**（React + Vue 双侧同源）；
 * 11. 脱敏原始源码索引齐全，且全链路零泄漏；
 * 12. 旧的通用工作台产物已下线（不再有 iframe / 外链 demo 层）。
 *
 * 源目录若在机器上不存在（CI 环境），第 1 组改为「产物自洽性」校验，
 * 其余各组照常执行——保证任何环境都能拦住「漏项目 / 漏菜单 / 漏路由」。
 */
import { eq, ok, length, deepEq } from './harness.mjs'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  PROJECTS, TOTALS, SKIPPED, MANIFEST,
  aggregateFeatures, allStacks, getProject, groupProjectsByStack,
  projectIdBySlug, projectModuleCount, projectSlug, searchProjects,
} from '../../src/lib/legacy/full.js'
import { EXACT_RULES, REGEX_RULES, sanitizeText } from '../../src/lib/legacy/sanitize.js'
import { LEGACY_FAMILIES, LEGACY_MANIFEST } from '../../src/lib/legacy/manifest.js'
import { PATTERN_META, extractSpec, isReadableLabel } from '../../src/lib/legacy/spec.js'
import { buildRows } from '../../src/lib/legacy/render.js'
import { PORTLET_META, PORTLET_SOURCES } from '../../src/lib/legacy/kit/portlets.js'
import { LEGACY_ARCHIVES } from '../../src/lib/legacy/archives.js'
import {
  LEGACY_METHODS as REACT_METHODS,
  LEGACY_METHOD_GROUPS as REACT_METHOD_GROUPS,
  searchLegacyMethods,
  groupLegacyMethods,
} from '../../src/lib/legacy/kit/methods.js'
import {
  LEGACY_METHODS as VUE_METHODS,
  LEGACY_METHOD_GROUPS as VUE_METHOD_GROUPS,
} from '../../micro-apps/vue-app/src/utils/legacy/methods.js'
import {
  LEGACY_FUNCTION_GROUPS,
  LEGACY_FUNCTION_TOTAL,
  summarizeLegacyFunctions,
} from '../../src/lib/legacy/kit/functions.js'
import {
  LEGACY_DOMAIN_TOTAL,
  LEGACY_MODULE_INDEX,
  LEGACY_MODULE_PATTERNS,
  LEGACY_MODULE_TOTAL,
  LEGACY_MODULE_TYPES,
  groupLegacyModulesByProject,
} from '../../src/lib/legacy/modules.js'
import { LEGACY_SOURCE_LOADERS, LEGACY_SOURCE_SLUGS } from '../../src/lib/legacy/sources/registry.js'
import { PAGE_META, getPageMeta } from '../../src/lib/pageMeta.js'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const APP = fs.readFileSync(path.join(ROOT, 'src', 'App.jsx'), 'utf8')
const LAYOUT = fs.readFileSync(path.join(ROOT, 'src', 'layouts', 'Layout.jsx'), 'utf8')
const VUE_ROUTER = fs.readFileSync(
  path.join(ROOT, 'micro-apps', 'vue-app', 'src', 'router.js'), 'utf8')
const VUE_REGISTRY = fs.readFileSync(
  path.join(ROOT, 'micro-apps', 'vue-app', 'src', 'pages', 'legacy', 'registry.js'), 'utf8')

/** 源根目录：与扫描器默认一致（多源） */
const SRC_ROOTS = {
  'front-end': '/Users/Shared/Previously Relocated Items/Security/Front-End',
  volks: '/Users/gujiawei/历年资料/learn/Volks',
}
/** 扫描器里明确排除的非项目条目 */
const NON_PROJECT_EXACT = new Set(['.vscode', 'logs', 'https:'])

/**
 * 磁盘上的真实源码目录名是历史遗留的 hc-apm-* 家族（物理存在、不可改），
 * 而 2026-12-16 起项目产物把它们改成了中性代号：hc-apm-mobile-* → mobile-*、
 * 其余 hc-apm-* → sample-*（代码标识符保留 PascalCase/camelCase/UPPER 风格）。
 * 核对「真实项目是否都收录」时必须先把磁盘名按同一映射归一化到产物代号，
 * 否则会把已经收录的项目误报成「漏收录」。
 */
function toRepoName(name) {
  return name
    .replace(/HCAPMMOBILE/gi, 'MOBILE')
    .replace(/HCAPM/g, 'SAMPLE')
    .replace(/hcapm/g, 'sample')
    .replace(/HcApmMobile/g, 'Mobile')
    .replace(/HcApm/g, 'Sample')
    .replace(/hcApmMobile/g, 'mobile')
    .replace(/hcApm/g, 'sample')
    .replace(/hc-apm-mobile/gi, 'mobile')
    .replace(/hc-apm/gi, 'sample')
}

/**
 * 源目录可能在整理后被挪进子目录（例：AI Agent Day01 → 个人项目基本框架/AI Agent Day01），
 * 而产物里的 sourcePath 记的是首次扫描时的相对路径。
 * 这里按 basename 在源根下递归定位，与正向 walk（按项目名匹配）口径一致：
 * 只有根下任何层级都找不到同名目录，才算真正的「幽灵项目」。
 * 比对时用 toRepoName 把磁盘名归一化到产物代号（见上）。
 */
function sourceDirExists(root, sourcePath) {
  if (fs.existsSync(path.join(root, sourcePath))) return true
  const target = path.basename(sourcePath)
  let frontier = [root]
  for (let depth = 0; depth < 4 && frontier.length; depth += 1) {
    const next = []
    for (const dir of frontier) {
      let entries
      try {
        entries = fs.readdirSync(dir, { withFileTypes: true })
      } catch {
        continue
      }
      for (const e of entries) {
        if (!e.isDirectory() || e.name.startsWith('.')) continue
        if (toRepoName(e.name) === target) return true
        next.push(path.join(dir, e.name))
      }
    }
    frontier = next
  }
  return false
}

/** Vue 系项目在主站菜单里的 key 前缀（qiankun 子应用定位） */
const VUE_MENU_PREFIX = 'micro:vue:'

/**
 * 脱敏守卫用的敏感串。
 * 这些是旧项目里真实出现过的内部标识，任何一条残留在展示层都算脱敏失效。
 * ⚠ 「示范医院」不在此列：它是脱敏后的**目标值**（邵逸夫 → 示范医院），本身就是要展示的。
 */
const SENSITIVE_STRINGS = [
  '邵逸夫',
  'GE Healthcare',
  'GE HealthCloud',
  'gehealthcloud',
  'GE operation',
  'for zoe',
  '@gehc-ux/',
  'com/apm/',
]

/**
 * 凭据 / 内网拓扑的**形态**检测。
 * 精确串表防的是「已知敏感词」，形态表防的是「换一批项目、换一种写法」——
 * 闭环检查时正是靠形态检测抓到硬编码 Bearer 令牌与内网 IP 的。
 */
const CREDENTIAL_PATTERNS = [
  ['Bearer 令牌', /\bBearer\s+[A-Za-z0-9_\-.=]{16,}/g],
  ['JWT 三段式', /\bey[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}/g],
  ['内网地址', /\b(?:10\.\d{1,3}\.\d{1,3}\.\d{1,3}|172\.(?:1[6-9]|2\d|3[01])\.\d{1,3}\.\d{1,3}|192\.168\.\d{1,3}\.\d{1,3}\.\d{1,3})\b/g],
  ['AWS AccessKey', /\bAKIA[0-9A-Z]{16}\b/g],
  ['私钥块', /-----BEGIN [A-Z ]*PRIVATE KEY-----/g],
  ['硬编码凭据字段', /\b(?:appSecret|client_secret|apiKey|accessToken|authToken|secretKey|password|passwd)\s*[:=]\s*['"][^'"]{8,}['"]/gi],
]

/** 递归收集项目下所有模块（含后端模块） */
function allModules(p) {
  return [...p.modules, ...p.backendModules]
}

/** React 系项目（落主站） */
const REACT_PROJECTS = LEGACY_MANIFEST.filter((m) => m.host === 'react')
/** Vue 系项目（落 qiankun 子应用） */
const VUE_PROJECTS = LEGACY_MANIFEST.filter((m) => m.host === 'vue')

export default [
  ['产物自洽：总数口径与明细一致', () => {
    eq(TOTALS.projects, PROJECTS.length, 'totals.projects 应等于项目数组长度')
    eq(TOTALS.modules, PROJECTS.reduce((s, p) => s + projectModuleCount(p), 0),
      'totals.modules 应等于各项目模块数之和')
    eq(TOTALS.routes, PROJECTS.reduce((s, p) => s + p.routes.length, 0),
      'totals.routes 应等于各项目路由数之和')
    eq(TOTALS.skipped, SKIPPED.length, 'totals.skipped 应等于跳过条目数')
  }],

  ['每个项目都有 id / 名称 / slug / 描述来源，且 slug 全局唯一', () => {
    const slugs = new Set()
    for (const p of PROJECTS) {
      ok(p.id && p.name, `项目缺少 id / name：${JSON.stringify(p)}`)
      const slug = projectSlug(p.id)
      ok(slug && slug !== p.id || /^[a-z0-9一-龥-]+$/.test(slug),
        `项目 ${p.name} 的 slug 不合法：${slug}`)
      ok(!slugs.has(slug), `slug 重复：${slug}`)
      slugs.add(slug)
      /* slug 必须能反查回项目 id（菜单跳转与页面反查共用这一套） */
      eq(projectIdBySlug(slug), p.id, `slug ${slug} 无法反查回项目`)
    }
  }],

  ['每个项目至少有一个功能模块（不允许出现统计为 0 的项目）', () => {
    for (const p of PROJECTS) {
      ok(projectModuleCount(p) > 0,
        `项目 ${p.name} 没有任何功能模块——扫描器漏采或过滤规则过严`)
    }
  }],

  ['manifest 与 projects 两份数据严格对齐', () => {
    length(MANIFEST, PROJECTS.length, 'manifest 与 projects 数量应一致')
    for (const m of MANIFEST) {
      const p = getProject(m.id)
      ok(p, `manifest 里的项目 ${m.id} 在 projects 中不存在`)
      eq(m.name, p.name, `项目 ${m.id} 的名称不一致`)
      eq(m.slug, projectSlug(m.id), `项目 ${m.id} 的 slug 不一致`)
      eq(m.modules, projectModuleCount(p), `项目 ${m.id} 的模块数不一致`)
      eq(m.family, LEGACY_FAMILIES.some((f) => f.key === m.family) ? m.family : null,
        `项目 ${m.id} 的 family 不在已声明的家族列表里`)
    }
  }],

  ['技术栈家族分组覆盖全部项目且无遗漏', () => {
    const grouped = groupProjectsByStack()
    ok(grouped.length > 0, '至少应有一个技术栈分组')
    const covered = grouped.flatMap((g) => g.projects)
    eq(covered.length, PROJECTS.length, '分组后的项目总数应与项目总数一致')
    const ids = covered.map((p) => p.id)
    eq(new Set(ids).size, ids.length, '有项目被分到了多个分组')
  }],

  ['侧栏精简：项目菜单收敛到介绍页，Vue 体系不再显示', () => {
    ok(LAYOUT.includes("'group-legacy'"), 'Layout.jsx 缺少「存量项目」菜单分组')
    ok(LAYOUT.includes('LEGACY_MANIFEST'), 'Layout.jsx 未使用 manifest 作为菜单数据源')
    ok(LAYOUT.includes('LEGACY_REACT_COUNT'), '侧栏计数没有改用 React-only 口径')

    /* 12/01 用户要求「不要那么多 menu」：家族与项目名不再铺成侧栏菜单 */
    ok(LAYOUT.includes("'/legacy/intro'"), '侧栏缺少存量项目介绍入口')
    ok(!LAYOUT.includes('LEGACY_REACT_FAMILIES'), '侧栏家族分组视图复活')
    ok(!LAYOUT.includes('fam.items.map'), '侧栏又按家族展开项目菜单')
    ok(!LAYOUT.includes('group-legacy-'), '侧栏家族二级分组复活')
    /* 通用微前端菜单仍用 micro:vue:/kit 这类 key，只禁止 legacy 项目的跨应用入口 */
    ok(!LAYOUT.includes(`${VUE_MENU_PREFIX}/legacy/`), '侧栏仍有指向 Vue 子应用存量项目的跨应用菜单')

    /* 介绍页接住全部项目：家族 tabbar 切页 + 卡片进入已有工作台 */
    const intro = fs.readFileSync(
      path.join(ROOT, 'src', 'pages', 'LegacyIntro', 'index.jsx'), 'utf8')
    ok(/PageNav/.test(intro), '介绍页没有用 tabbar')
    ok(/REACT_PROJECTS/.test(intro), '介绍页没有用 React-only 项目数据')
    ok(/LEGACY_FAMILIES/.test(intro), '介绍页没有家族定义')
    ok(/navigate\(`\/legacy\/\$\{p\.slug\}`\)/.test(intro), '介绍页卡片没有进入工作台')

    /* 路由四步接线齐全 */
    const app = fs.readFileSync(path.join(ROOT, 'src', 'App.jsx'), 'utf8')
    ok(app.includes('loadLegacyIntro'), 'App.jsx 缺少介绍页 loader')
    ok(app.includes('const LegacyIntro = lazy(loadLegacyIntro)'), 'App.jsx 缺少介绍页 lazy')
    ok(app.includes('<Route path="legacy/intro"'), 'App.jsx 缺少介绍页路由')
    ok(/loadLegacyIntro, loadLegacyLab/.test(app), 'allLoaders 缺少介绍页预热')
  }],

  ['功能聚合：按中文标签合并，通用功能排在前面', () => {
    const agg = aggregateFeatures()
    ok(agg.length > 0, '功能聚合结果不应为空')
    for (let i = 1; i < agg.length; i += 1) {
      ok(agg[i - 1].count >= agg[i].count, '功能聚合应按项目数降序')
    }
    for (const f of agg) {
      const ids = f.projects.map((p) => p.id)
      eq(new Set(ids).size, ids.length, `功能「${f.label}」把同一项目重复计了多次`)
      eq(f.count, f.projects.length, `功能「${f.label}」的 count 与项目列表长度不符`)
    }
  }],

  ['检索：项目名 / 技术栈 / 模块名三路都能命中，空查询返回全部', () => {
    eq(searchProjects('').length, PROJECTS.length, '空查询应返回全部项目')
    eq(searchProjects('   ').length, PROJECTS.length, '纯空白查询应返回全部项目')
    const byName = searchProjects('sample-room-front-monitor')
    ok(byName.length >= 1, '按项目名检索应有命中')
    ok(byName.some((p) => p.id === 'sample-room-front-monitor'), '按项目名检索漏了目标项目')
    const byStack = searchProjects('React')
    ok(byStack.length > 0, '按技术栈检索应有命中')
    const byModule = searchProjects('Login')
    ok(byModule.length > 0, '按模块名检索应有命中')
    for (const p of byModule) ok(getProject(p.id), '检索结果含不存在的项目')
  }],

  ['技术栈统计：全栈出现过的技术栈都在清单里且计数不超项目总数', () => {
    const stacks = allStacks()
    ok(stacks.length > 0, '技术栈清单不应为空')
    for (const s of stacks) {
      ok(s.count > 0, `技术栈 ${s.stack} 的计数不应为 0`)
      ok(s.count <= PROJECTS.length, `技术栈 ${s.stack} 的计数超过了项目总数`)
      const real = PROJECTS.filter((p) => p.stack.includes(s.stack)).length
      eq(s.count, real, `技术栈 ${s.stack} 的计数与实际不符`)
    }
  }],

  ['路由与 head 元数据：存量四路由都已登记且静态段排在动态段前', () => {
    ok(APP.includes('<Route path="legacy" element={<LegacyLab />} />'), 'App.jsx 缺少 /legacy 路由')
    ok(APP.includes('<Route path="legacy/:slug" element={<LegacyEntry />} />'), 'App.jsx 缺少 /legacy/:slug 路由')
    ok(APP.includes('<Route path="legacy/methods" element={<LegacyMethods />} />'), 'App.jsx 缺少 /legacy/methods 路由')
    ok(APP.includes('<Route path="legacy/source/:slug" element={<LegacySource />} />'), 'App.jsx 缺少 /legacy/source/:slug 路由')
    ok(PAGE_META['/legacy'], 'pageMeta 未登记 /legacy')
    ok(PAGE_META['/legacy/:slug'], 'pageMeta 未登记 /legacy/:slug')
    ok(PAGE_META['/legacy/methods'], 'pageMeta 未登记 /legacy/methods')
    ok(PAGE_META['/legacy/source/:slug'], 'pageMeta 未登记 /legacy/source/:slug')

    const meta = getPageMeta('/legacy/sample-room-front-monitor')
    eq(meta.title, PAGE_META['/legacy/:slug'].title, '动态路由应命中 :slug 模式的 meta')
    const fallback = getPageMeta('/does-not-exist-at-all')
    ok(fallback && fallback.title && fallback.description,
      '未登记路径应回退到兜底 meta，而不是空对象')

    /* 静态段必须排在 /legacy/:slug 之前，否则会被 :slug 吞掉 */
    const methodsIdx = APP.indexOf('path="legacy/methods"')
    const sourceIdx = APP.indexOf('path="legacy/source/:slug"')
    const slugIdx = APP.indexOf('path="legacy/:slug"')
    ok(methodsIdx > 0 && slugIdx > 0 && methodsIdx < slugIdx,
      '/legacy/methods 路由必须排在 /legacy/:slug 之前')
    ok(sourceIdx > 0 && slugIdx > 0 && sourceIdx < slugIdx,
      '/legacy/source/:slug 路由必须排在 /legacy/:slug 之前')
    eq(getPageMeta('/legacy/methods').title, PAGE_META['/legacy/methods'].title, '方法页 meta 命中失败')
    eq(getPageMeta('/legacy/source/某项目').title,
      PAGE_META['/legacy/source/:slug'].title, '源码页 meta 命中失败')
  }],

  ['源目录核对：所有真实项目都被收录，跳过项只有非项目条目', () => {
    const rootList = Object.values(SRC_ROOTS)
    if (!rootList.some((r) => fs.existsSync(r))) {
      ok(true, '源目录不存在，跳过源核对')
      return
    }
    /* 已收录的项目：按「源 + 相对路径」建索引（id 可能因重名被改过，
       真正定位靠 source + sourcePath） */
    const knownPaths = new Set(
      PROJECTS.map((p) => `${p.source}::${p.sourcePath}`))
    const skippedNames = new Set(SKIPPED.map((s) => s.name))
    const missed = []

    /* 逐源枚举：目录里有 package.json 即项目，否则是容器，继续往下探 */
    const walk = (dir, rel, sourceKey, depth) => {
      if (depth > 3) return
      for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
        if (!e.isDirectory()) continue
        const name = e.name
        if (name.startsWith('.') || NON_PROJECT_EXACT.has(name)) continue
        const full = path.join(dir, name)
        /* 磁盘真实名归一化到产物代号再比对（hc-apm-* → sample-* / mobile-*） */
        const repoName = toRepoName(name)
        const childRel = rel ? `${rel}/${repoName}` : repoName
        if (knownPaths.has(`${sourceKey}::${childRel}`)) continue
        if (skippedNames.has(repoName)) continue
        /* 有 package.json 就是项目——没被收录说明漏了 */
        if (fs.existsSync(path.join(full, 'package.json'))) {
          missed.push(`${sourceKey}/${childRel}`)
          continue
        }
        /* 没有 package.json：可能是老项目（自身有源码）也可能是容器 */
        const hasContent = fs.readdirSync(full).some((f) => !f.startsWith('.'))
        if (!hasContent) continue
        const subs = fs.readdirSync(full, { withFileTypes: true })
          .filter((c) => c.isDirectory() && !c.name.startsWith('.'))
        const containerLike = subs.some((c) =>
          fs.existsSync(path.join(full, c.name, 'package.json')))
        if (containerLike) {
          walk(full, childRel, sourceKey, depth + 1)
          continue
        }
        /* 自身有源码但没 package.json：扫描器会当作项目收录，
           这里用「源目录里有同名子目录」再确认一次。 */
        const recorded = PROJECTS.some((p) => p.source === sourceKey && p.name === repoName)
        if (!recorded) missed.push(`${sourceKey}/${childRel}`)
      }
    }

    for (const [sourceKey, root] of Object.entries(SRC_ROOTS)) {
      if (!fs.existsSync(root)) continue
      walk(root, '', sourceKey, 0)
    }
    length(missed, 0, `源目录里有项目未被收录：${missed.join(' / ')}`)

    /* 反向：收录的项目必须在源目录里真实存在（防手改产物造幽灵项目）。
       允许项目被整理进子目录，按 basename 递归定位，与正向口径一致。 */
    for (const p of PROJECTS) {
      const root = SRC_ROOTS[p.source]
      ok(root && sourceDirExists(root, p.sourcePath),
        `收录的项目 ${p.id} 在源目录 ${root}/${p.sourcePath}（任意层级）里都不存在`)
    }

    for (const s of SKIPPED) {
      ok(s.reason && s.reason.length > 0, `跳过项 ${s.name} 缺少原因说明`)
    }
  }],

  /* ================= 脱敏与语义 ================= */

  ['脱敏规则表自检：每条规则的原文都能被消掉', () => {
    for (const [from] of EXACT_RULES) {
      const out = sanitizeText(`前缀 ${from} 后缀`)
      ok(!out.includes(from), `精确规则未生效：${from}`)
    }
    for (const [rx] of REGEX_RULES) {
      ok(rx.flags.includes('g'), `正则规则缺少 global 标志：${rx}`)
    }
    eq(sanitizeText('邵逸夫数据监控平台'), '示范医院数据监控平台', '长串优先的替换结果不对')
  }],

  ['源码片段已脱敏：全库不得残留任何内部标识', () => {
    const leaks = []
    for (const p of PROJECTS) {
      for (const m of allModules(p)) {
        if (!m.snippet?.code) continue
        for (const s of SENSITIVE_STRINGS) {
          if (m.snippet.code.includes(s)) leaks.push(`${p.name}/${m.name} → ${s}`)
        }
        for (const [label, rx] of CREDENTIAL_PATTERNS) {
          if (rx.test(m.snippet.code)) {
            leaks.push(`${p.name}/${m.name} → ${label}`)
            rx.lastIndex = 0
          }
        }
      }
    }
    length(leaks, 0, `源码片段残留敏感串：${leaks.slice(0, 8).join(' / ')}`)
  }],

  ['脱敏后的可运行资源：无凭据残留、无内网地址（形态检测）', () => {
    const leaks = []
    const scan = (text, label) => {
      for (const s of SENSITIVE_STRINGS) {
        if (text.includes(s)) leaks.push(`${label} → ${s}`)
      }
      for (const [name, rx] of CREDENTIAL_PATTERNS) {
        if (rx.test(text)) {
          leaks.push(`${label} → ${name}`)
          rx.lastIndex = 0
        }
      }
    }
    for (const p of PROJECTS) {
      for (const m of allModules(p)) {
        if (m.snippet?.code) scan(m.snippet.code, `${p.name}/${m.name}`)
      }
    }
    for (const s of PORTLET_SOURCES) scan(s.code, `portlet:${s.id}`)
    length(leaks, 0, `源码片段残留敏感信息：${leaks.slice(0, 8).join(' / ')}`)
  }],

  ['源码片段质量：有片段的必须非空且元信息齐全', () => {
    let withSnippet = 0
    let emptyShell = 0
    for (const p of PROJECTS) {
      for (const m of allModules(p)) {
        if (!m.snippet) continue
        withSnippet += 1
        /* 两类「空」要分清：
           1. 采到了源码但内容为空 → 采集器坏了，必须报错；
           2. 源文件本身定位不到 / 目录里没有源码文件 → 客观事实，
              扫描器会打 empty 标记，界面上如实说明「源文件未定位到」，
              不能让它变成「静默消失的模块」。 */
        if (m.snippet.empty) {
          emptyShell += 1
          ok(typeof m.snippet.code === 'string', `${p.name}/${m.name} 的空壳片段缺少 code 字段`)
          ok(['missing', 'no-source', 'empty-file'].includes(m.snippet.empty),
            `${p.name}/${m.name} 的空壳标记非法：${m.snippet.empty}`)
          continue
        }
        ok(m.snippet.code && m.snippet.code.trim().length > 0,
          `${p.name}/${m.name} 的源码片段为空`)
        ok(m.snippet.lang, `${p.name}/${m.name} 的源码片段缺少语言标记`)
        ok(m.snippet.file, `${p.name}/${m.name} 的源码片段缺少来源文件路径`)
        ok(m.snippet.code.split('\n').length <= m.snippet.total + 2,
          `${p.name}/${m.name} 的源码片段行数超过原文件总行数`)
      }
    }
    ok(withSnippet > 400, `带源码片段的模块过少（${withSnippet}），扫描器可能退化了`)
    ok(emptyShell < withSnippet * 0.1,
      `空壳模块占比过高（${emptyShell}/${withSnippet}），扫描器可能退化了`)
  }],

  ['语义规格抽取：每个模块都能得出形态，且形态在已知集合内', () => {
    const known = new Set(Object.keys(PATTERN_META))
    let withSpec = 0
    let withColumns = 0
    for (const p of PROJECTS) {
      for (const m of allModules(p)) {
        const spec = extractSpec(m)
        ok(known.has(spec.pattern), `${p.name}/${m.name} 的形态未登记：${spec.pattern}`)
        ok(spec.patternLabel && spec.patternHint, `${p.name}/${m.name} 缺少形态说明`)
        ok(spec.confidence >= 0 && spec.confidence <= 1,
          `${p.name}/${m.name} 的置信度越界：${spec.confidence}`)
        withSpec += 1
        if (spec.columns.length) withColumns += 1
      }
    }
    ok(withSpec === PROJECTS.reduce((s, p) => s + allModules(p).length, 0),
      '语义规格覆盖的模块数与模块总数不一致')
    ok(withColumns > 100, `识别出表格列的模块过少（${withColumns}），抽取器可能退化了`)
  }],

  ['语义规格的列与字段必须有可读标签（不允许空串或纯 key）', () => {
    for (const p of PROJECTS) {
      for (const m of allModules(p)) {
        const spec = extractSpec(m)
        for (const c of spec.columns) {
          ok(c.key, `${p.name}/${m.name} 存在没有 key 的列`)
          ok(c.label && c.label.trim(), `${p.name}/${m.name} 存在没有标签的列：${c.key}`)
        }
        for (const f of [...spec.fields, ...spec.filters]) {
          ok(f.key, `${p.name}/${m.name} 存在没有 key 的字段`)
          ok(f.label && f.label.trim(), `${p.name}/${m.name} 存在没有标签的字段：${f.key}`)
          /* 不可读标签（CR / 1 / medicalEquipment / value字段）必须已被挡掉 */
          ok(isReadableLabel(f.label),
            `${p.name}/${m.name} 残留不可读字段标签：${f.label}`)
        }
      }
    }
  }],

  ['渲染数据层：示例数据必须确定性（同种子同结果）且不含真实标识', () => {
    const cols = [
      { key: 'id', label: '编号', type: 'text' },
      { key: 'status', label: '状态', type: 'text' },
      { key: 'deviceName', label: '设备名称', type: 'text' },
      { key: 'createTime', label: '创建时间', type: 'text' },
    ]
    const a = buildRows(cols, 5, 'seed-x')
    const b = buildRows(cols, 5, 'seed-x')
    deepEq(a, b, '相同种子生成的数据不一致（确定性被破坏）')
    const c = buildRows(cols, 5, 'seed-y')
    ok(JSON.stringify(a) !== JSON.stringify(c), '不同种子生成了完全相同的数据')
    for (const row of a) {
      for (const col of cols) {
        ok(row[col.key] !== undefined && row[col.key] !== '', `${col.key} 列的值缺失`)
      }
    }
    const dump = JSON.stringify(a)
    for (const s of SENSITIVE_STRINGS) {
      ok(!dump.includes(s), `示例数据残留敏感串：${s}`)
    }
    ok(!/邵逸夫|示范医院/.test(dump), '示例数据出现真实机构名')
  }],

  ['自研组件：每个旧项目里的组件都被收录，且类型登记正确', () => {
    let components = 0
    for (const p of PROJECTS) {
      for (const m of allModules(p)) {
        if (m.type !== '自研组件') continue
        components += 1
        ok(m.name && m.name.length > 0, `${p.name} 有自研组件缺名字`)
        ok(m.dir.includes('/'), `自研组件 ${p.name}/${m.name} 的路径不完整：${m.dir}`)
        ok(!/^index$/i.test(m.name), `自研组件里混入了聚合入口：${p.name}/${m.name}`)
      }
    }
    ok(components > 300, `收录的自研组件过少（${components}），扫描器可能退化了`)
  }],

  ['移植组件：元数据与扫描到的源文件原文一一对应', () => {
    eq(PORTLET_META.length, PORTLET_SOURCES.length, '移植组件数量与源文件数量不一致')
    for (const meta of PORTLET_META) {
      const src = PORTLET_SOURCES.find((s) => s.id === meta.id)
      ok(src, `移植组件 ${meta.id} 没有对应的源文件采集结果`)
      ok(src.file.endsWith(meta.source.split('/').pop()),
        `移植组件 ${meta.id} 的源文件不一致：${src.file}`)
      ok(src.code && src.code.length > 0, `移植组件 ${meta.id} 的源文件内容为空`)
      for (const s of SENSITIVE_STRINGS) {
        ok(!src.code.includes(s), `移植组件 ${meta.id} 的源文件残留敏感串：${s}`)
      }
    }
  }],

  /* ================= 栈分流与业务域体例 ================= */

  ['栈分流：每个项目都落到 React 主站或 Vue 子应用之一，不允许漏', () => {
    eq(REACT_PROJECTS.length + VUE_PROJECTS.length, LEGACY_MANIFEST.length,
      'React + Vue 两类项目数之和应等于 manifest 总数')
    ok(REACT_PROJECTS.length > 0, 'React 系项目不应为空')
    ok(VUE_PROJECTS.length > 0, 'Vue 系项目不应为空')
    for (const m of LEGACY_MANIFEST) {
      ok(m.host === 'react' || m.host === 'vue', `项目 ${m.name} 的 host 非法：${m.host}`)
      /* hostRoute 只在 Vue 系项目上有意义（子应用路由定位） */
      if (m.host === 'vue') {
        ok(m.hostRoute, `Vue 系项目 ${m.name} 缺少 hostRoute（子应用路由定位要用）`)
      }
    }
  }],

  ['React 系项目：主站每个项目都有业务域工作台页', () => {
    const pageDir = path.join(ROOT, 'src', 'pages', 'legacy')
    const registry = fs.readFileSync(path.join(pageDir, 'registry.js'), 'utf8')
    const entries = registry.match(/lazy\(\(\) => import\(/g) || []
    eq(entries.length, REACT_PROJECTS.length,
      '主站注册表条目数应与 React 系项目数一致')
    for (const m of REACT_PROJECTS) {
      ok(registry.includes(`"${m.slug}":`), `注册表缺少项目 ${m.name}（slug ${m.slug}）`)
      /* 注册表必须是字面量 import，变量路径 Vite 静态分析不到 */
      ok(!/import\(`/.test(registry), '注册表出现了模板字符串 import（Vite 无法静态分析）')
    }
    ok(fs.existsSync(path.join(pageDir, 'registry.js')), '主站缺少 pages/legacy/registry.js')
  }],

  ['业务域体例：生成页必须是「顶部 Tabbar + 可增删改表」', () => {
    const dataDir = path.join(ROOT, 'src', 'data', 'legacy')
    const pageDir = path.join(ROOT, 'src', 'pages', 'legacy')
    const registry = fs.readFileSync(path.join(pageDir, 'registry.js'), 'utf8')
    const imports = [...registry.matchAll(/lazy\(\(\) => import\('\.\/([^/]+)\/index\.jsx'\)\)/g)]
    ok(imports.length > 0, '注册表里没有解析出任何页面 import')

    for (const [, dir] of imports) {
      const page = fs.readFileSync(path.join(pageDir, dir, 'index.jsx'), 'utf8')
      ok(/<PageNav/.test(page), `${dir} 的工作台没有用 PageNav 做顶部业务域 Tabbar`)
      ok(/wheelScroll/.test(page), `${dir} 的 Tabbar 没开 wheelScroll（95 个域滑不到后面）`)
      ok(!/<Tabs/.test(page), `${dir} 仍在使用 antd Tabs 左栏（.ant-tabs-nav-list 适配缺陷）`)
      ok(/LegacyDomainView/.test(page), `${dir} 的工作台没有走共享的 LegacyDomainView 渲染器`)
      /* ⚠ 12/02 十八轮：用户要求 title 加密展示。页头必须走 codeOf 代号，
         不能再直出真实项目名（旧断言要求 _PROJECT.name，已反转）。 */
      ok(/titleOf\([A-Z0-9_]+_PROJECT\)/.test(page),
        `${dir} 的页头没有渲染加密 title（真实项目名不得直出）`)
      ok(!/\{[A-Z0-9_]+_PROJECT\.name\}/.test(page),
        `${dir} 的页头仍直出真实项目名`)
      const pageText = fs.readFileSync(path.join(pageDir, dir, 'index.jsx'), 'utf8')
      const dataRef = pageText.match(/from '@\/data\/legacy\/([^']+)'/)
      ok(dataRef, `${dir} 的工作台没有引用内容层（@/data/legacy/...）`)
      const dataFile = path.join(dataDir, dataRef[1])
      ok(fs.existsSync(dataFile), `${dir} 的内容层文件不存在`)
      /* 生成页只允许一层相对引用，其余走路径别名 */
      ok(!/from '\.\.\//.test(pageText), `${dir} 用了相对路径引用（应走路径别名）`)
    }
  }],

  ['Vue 系项目：子应用里有对应页面，且路由与主站 manifest 对齐', () => {
    const vuePageDir = path.join(ROOT, 'micro-apps', 'vue-app', 'src', 'pages', 'legacy')
    ok(fs.existsSync(path.join(vuePageDir, 'registry.js')), '子应用缺少 pages/legacy/registry.js')
    const routes = [...VUE_REGISTRY.matchAll(/component: \(\) => import\('\.\.\/legacy\/([^/]+)\/index\.vue'\)/g)]
    ok(routes.length > 0, '子应用注册表里没有解析出任何路由')
    /* 子应用不得使用变量路径 import（Vite 静态分析不到，路由表会崩） */
    ok(!/import\(`/.test(VUE_REGISTRY), '子应用注册表出现了模板字符串 import（路由表会崩）')
    ok(VUE_ROUTER.includes("import { LEGACY_ROUTES } from './pages/legacy/registry.js'"),
      '子应用 router.js 没有引入 LEGACY_ROUTES')
    ok(VUE_ROUTER.includes('...LEGACY_ROUTES'), '子应用 router.js 没有展开 LEGACY_ROUTES')
    ok(VUE_ROUTER.includes("path: '/legacy/vehicle-config'"),
      '子应用 router.js 丢了手工精修的车型配置中心路由')
    ok(VUE_ROUTER.includes("path: '/legacy/dealer-workbench'"),
      '子应用 router.js 丢了手工精修的经销商订单工作台路由')

    /* 主站 manifest 里每个 Vue 系项目都要能在子应用找到对应路由，
       且两边的路径必须一致——不一致的话菜单点了会跳到子应用的 404。 */
    const regRoutes = new Map(
      JSON.parse(
        VUE_REGISTRY.slice(
          VUE_REGISTRY.indexOf('export const LEGACY_PROJECTS = ') + 'export const LEGACY_PROJECTS = '.length,
          VUE_REGISTRY.indexOf('\n]') + 2,
        ),
      ).map((r) => [r.slug, r]),
    )
    for (const m of VUE_PROJECTS) {
      const r = regRoutes.get(m.slug)
      ok(r, `子应用缺少 Vue 系项目的注册条目：${m.slug}`)
      eq(r.route, m.hostRoute,
        `项目 ${m.slug} 的主站定位路径（${m.hostRoute}）与子应用真实路由（${r.route}）不一致`)
      if (r.handmade) {
        /* 手工精修页不进生成流程，路由写死在 router.js 里 */
        ok(VUE_ROUTER.includes(`path: '/legacy/${r.route}'`),
          `子应用 router.js 缺少手工精修页的路由：${r.route}`)
        ok(fs.existsSync(path.join(vuePageDir, r.dir, 'index.vue')),
          `子应用缺少手工精修页文件：${r.dir}/index.vue`)
      } else {
        ok(VUE_REGISTRY.includes(`../legacy/${r.dir}/index.vue`),
          `子应用注册表缺少页面文件引用：${m.slug}`)
        ok(VUE_REGISTRY.includes(`path: '/legacy/${r.route}'`),
          `子应用注册表缺少路由定义：${m.slug}`)
        ok(fs.existsSync(path.join(vuePageDir, r.dir, 'index.vue')),
          `子应用缺少 Vue 系项目的页面文件：${r.dir}/index.vue`)
      }
    }
    eq(regRoutes.size, VUE_PROJECTS.length,
      '子应用注册表条目数应与 Vue 系项目数一致')
  }],

  /* ================= 独立可复用模块 ================= */

  ['好方法已解析成独立模块：React 与 Vue 双侧条目一一对应', () => {
    ok(REACT_METHODS.length > 0, 'React 侧方法清单为空')
    ok(VUE_METHODS.length > 0, 'Vue 侧方法清单为空')
    const reactIds = REACT_METHODS.map((m) => m.id)
    const vueIds = VUE_METHODS.map((m) => m.id)
    deepEq([...reactIds].sort(), [...vueIds].sort(),
      'React 与 Vue 两侧的方法 id 集合不一致（改一侧必须同步另一侧）')
    deepEq([...REACT_METHOD_GROUPS].sort(), [...VUE_METHOD_GROUPS].sort(),
      'React 与 Vue 两侧的方法分组不一致')
    eq(new Set(reactIds).size, reactIds.length, '方法 id 有重复')

    /* 独立模块必须真的可被检索 / 归类调用 */
    eq(searchLegacyMethods('').length, REACT_METHODS.length, '空检索应返回全部方法')
    ok(searchLegacyMethods('防抖').length > 0, '按关键词检索方法没有命中')
    const grouped = groupLegacyMethods()
    eq(grouped.reduce((s, g) => s + g.methods.length, 0), REACT_METHODS.length,
      '按分组归类后条目数与总数不符')

    /* 页面只能当展示位，不能自己持有一份私有数组 */
    const methodsPage = fs.readFileSync(path.join(ROOT, 'src', 'pages', 'LegacyMethods', 'index.jsx'), 'utf8')
    ok(methodsPage.includes("@lib/legacy/kit/methods.js"),
      '方法页没有引用独立方法模块')
    ok(!/const METHODS = \[/.test(methodsPage), '方法页仍自带一份私有方法数组')
    ok(fs.existsSync(path.join(ROOT, 'micro-apps', 'vue-app', 'src', 'utils', 'legacy', 'methods.js')),
      'Vue 子应用缺少独立方法模块')
  }],

  ['移植组件已解析成独立组件目录（不再是页面私有目录）', () => {
    const compDir = path.join(ROOT, 'src', 'components', 'LegacyPortlets')
    for (const f of ['AiOrb.jsx', 'AccordionDemo.jsx', 'SatisfactionSlider.jsx', 'registry.js']) {
      ok(fs.existsSync(path.join(compDir, f)), `移植组件目录缺少 ${f}`)
    }
    ok(!fs.existsSync(path.join(ROOT, 'src', 'pages', 'LegacyDemo')),
      '旧的 LegacyDemo 页面目录仍在——存量项目模块没有清理干净')
  }],

  ['可复用函数速查：两侧列出的函数名都真实存在', () => {
    ok(LEGACY_FUNCTION_GROUPS.length >= 10, '函数分组太少')
    ok(LEGACY_FUNCTION_TOTAL >= 60, `可复用函数太少（${LEGACY_FUNCTION_TOTAL}）`)

    /* React 侧：@components/Utils/<模块>.js */
    const reactExports = new Map()
    const utilsDir = path.join(ROOT, 'src', 'components', 'Utils')
    for (const f of fs.readdirSync(utilsDir)) {
      if (!f.endsWith('.js')) continue
      const text = fs.readFileSync(path.join(utilsDir, f), 'utf8')
      reactExports.set(
        f,
        new Set(
          [...text.matchAll(/export\s+(?:async\s+)?(?:function|const|let)\s+([A-Za-z0-9_]+)/g)]
            .map((m) => m[1]),
        ),
      )
    }

    /* Vue 侧：micro-apps/vue-app/src/utils/index.js */
    const vueText = fs.readFileSync(
      path.join(ROOT, 'micro-apps', 'vue-app', 'src', 'utils', 'index.js'), 'utf8')
    const vueExports = new Set(
      [...vueText.matchAll(/export\s+(?:async\s+)?(?:function|const)\s+([A-Za-z0-9_]+)/g)]
        .map((m) => m[1]),
    )

    for (const g of LEGACY_FUNCTION_GROUPS) {
      ok(g.name && g.why, `函数分组 ${g.id} 缺少名称或说明`)
      if (g.react) {
        const file = g.react.module.replace('@components/Utils/', '')
        const ex = reactExports.get(file)
        ok(ex, `函数分组 ${g.id} 指向的 React 模块不存在：${g.react.module}`)
        for (const fn of g.react.fns) {
          ok(ex.has(fn), `函数分组 ${g.id} 列出的 React 函数不存在：${g.react.module} → ${fn}`)
        }
      }
      if (g.vue) {
        for (const fn of g.vue.fns) {
          ok(vueExports.has(fn), `函数分组 ${g.id} 列出的 Vue 函数不存在：${g.vue.module} → ${fn}`)
        }
      }
    }

    /* 汇总口径自洽 */
    const sum = summarizeLegacyFunctions().reduce((s, g) => s + g.reactCount + g.vueCount, 0)
    eq(sum, LEGACY_FUNCTION_TOTAL, '函数总数与分组汇总不一致')
  }],

  ['方法条目的可复用实现指向真实存在的模块', () => {
    const fnIds = new Set(LEGACY_FUNCTION_GROUPS.map((g) => g.id))
    for (const m of REACT_METHODS) {
      ok(m.impl, `方法 ${m.id} 没有 impl 字段（应指向可复用实现）`)
      for (const fid of m.impl.fns || []) {
        ok(fnIds.has(fid), `方法 ${m.id} 指向了不存在的函数分组：${fid}`)
      }
      for (const mod of m.impl.modules || []) {
        const rel = mod.replace('@components/', 'src/components/')
        ok(fs.existsSync(path.join(ROOT, rel)),
          `方法 ${m.id} 指向的模块不存在：${mod}`)
      }
    }
  }],

  ['功能模块总览：索引与扫描结果一致，路由与元数据齐备', () => {
    eq(LEGACY_MODULE_INDEX.length, LEGACY_MODULE_TOTAL, '模块索引条数与总数不一致')
    eq(LEGACY_MODULE_TOTAL,
      PROJECTS.reduce((s, p) => s + allModules(p).length, 0),
      '模块索引总数应等于扫描结果里的模块总数')
    eq(LEGACY_MODULE_PATTERNS.reduce((s, p) => s + p.count, 0), LEGACY_MODULE_TOTAL,
      '界面形态分布的计数之和应等于模块总数')
    /* 每个模块都必须能定位到真实项目 */
    const slugs = new Set(MANIFEST.map((m) => m.slug))
    for (const m of LEGACY_MODULE_INDEX) {
      ok(slugs.has(m.projectSlug), `模块 ${m.name} 的项目 slug 不存在：${m.projectSlug}`)
      ok(m.domain, `模块 ${m.name} 没有归属业务域`)
      ok(m.pattern, `模块 ${m.name} 没有界面形态`)
      ok(m.confidence >= 0 && m.confidence <= 1, `模块 ${m.name} 的置信度越界`)
    }
    /* 按项目聚合的条数应与索引一致 */
    eq(groupLegacyModulesByProject().reduce((s, g) => s + g.count, 0), LEGACY_MODULE_TOTAL,
      '按项目聚合后的条数与索引不一致')

    ok(APP.includes('<Route path="legacy/modules" element={<LegacyModules />} />'),
      'App.jsx 缺少 /legacy/modules 路由')
    ok(PAGE_META['/legacy/modules'], 'pageMeta 未登记 /legacy/modules')
    eq(getPageMeta('/legacy/modules').title, PAGE_META['/legacy/modules'].title,
      '模块总览 meta 命中失败')
    const modulesIdx = APP.indexOf('path="legacy/modules"')
    const slugIdx = APP.indexOf('path="legacy/:slug"')
    ok(modulesIdx > 0 && slugIdx > 0 && modulesIdx < slugIdx,
      '/legacy/modules 路由必须排在 /legacy/:slug 之前')
  }],

  ['长列表滚动约束：业务域 Tabbar 横滑与源码页独立滚动，不撑破页面', () => {
    /* 业务域最多的项目有 121 个域，顶部 Tabbar 必须横向滚动，
       否则 .ant-tabs-nav-list 会把布局撑破，后面几十个域根本够不着。 */
    const sample = fs.readFileSync(
      path.join(ROOT, 'src', 'pages', 'legacy', 'IwsWeb', 'index.scss'), 'utf8')
    ok(/\.lw-tabbar/.test(sample), '业务域工作台缺少顶部 Tabbar 页面级样式')
    ok(/min-width:\s*0/.test(sample), 'Tabbar 项缺少 min-width:0（flex 子项会撑破容器）')
    ok(/max-width:\s*\d+px/.test(sample), 'Tabbar 长标签缺少 max-width 省略约束')
    ok(!/overscroll-behavior: contain/.test(sample),
      '内层滚动容器不能设 overscroll-behavior: contain（会困住滚轮）')

    /* 源码页左右两栏都要 min-width: 0，否则长路径会撑破 grid 列 */
    const sourceScss = fs.readFileSync(
      path.join(ROOT, 'src', 'pages', 'LegacySource', 'index.scss'), 'utf8')
    ok(/min-width: 0/.test(sourceScss), '源码页缺少 min-width: 0（grid 列会被长内容撑破）')
    ok(/overflow-y: auto/.test(sourceScss), '源码页左侧清单没有独立滚动')
    ok(!/overscroll-behavior: contain/.test(sourceScss),
      '源码页内层滚动容器不能设 overscroll-behavior: contain')
  }],

  /* ================= 脱敏原始源码索引 ================= */

  ['脱敏原始源码索引：每个项目一个文件，注册表全是字面量 import', () => {
    eq(LEGACY_SOURCE_SLUGS.length, LEGACY_MANIFEST.length,
      '源码索引的项目数应与 manifest 一致')
    const slugs = new Set(LEGACY_MANIFEST.map((m) => m.slug))
    for (const s of LEGACY_SOURCE_SLUGS) {
      ok(slugs.has(s), `源码索引里有 manifest 中不存在的 slug：${s}`)
      ok(typeof LEGACY_SOURCE_LOADERS[s] === 'function', `源码索引缺少加载函数：${s}`)
    }
    const registryText = fs.readFileSync(
      path.join(ROOT, 'src', 'lib', 'legacy', 'sources', 'registry.js'), 'utf8')
    ok(!/import\(`/.test(registryText), '源码索引注册表出现了模板字符串 import（chunk 拆不出来）')
  }],

  ['脱敏原始源码索引：正文非空且零敏感泄漏', async () => {
    const dir = path.join(ROOT, 'src', 'lib', 'legacy', 'sources')
    const leaks = []
    let totalModules = 0
    let emptyFiles = 0
    for (const f of fs.readdirSync(dir)) {
      if (!f.endsWith('.js') || f === 'registry.js') continue
      const mod = await import(path.join(dir, f))
      const list = mod.default || mod.PROJECT_SOURCES || []
      /* 源项目里本来就是 0 字节的文件（空脚本）会让索引为空，这是事实，不是漏采 */
      if (!list.length) {
        emptyFiles += 1
        continue
      }
      for (const s of list) {
        totalModules += 1
        ok(s.code && s.code.trim().length > 0, `源码索引 ${f} 里 ${s.name} 的正文为空`)
        ok(s.file, `源码索引 ${f} 里 ${s.name} 缺少来源文件路径`)
        for (const str of SENSITIVE_STRINGS) {
          if (s.code.includes(str)) leaks.push(`${f}/${s.name} → ${str}`)
        }
        for (const [label, rx] of CREDENTIAL_PATTERNS) {
          if (rx.test(s.code)) {
            leaks.push(`${f}/${s.name} → ${label}`)
            rx.lastIndex = 0
          }
        }
      }
    }
    ok(totalModules > 1000, `源码索引收录的模块过少（${totalModules}）`)
    ok(emptyFiles <= 5, `源码索引里有 ${emptyFiles} 个空项目（源项目本身没有可采集的源码）`)
    length(leaks, 0, `源码索引残留敏感信息：${leaks.slice(0, 8).join(' / ')}`)
  }],

  /* ================= 第 3 轮：域内模块明细 + 业务域定位 ================= */

  ['域内模块明细：每个业务域的模块都带形态/置信度/结构化等元信息', () => {
    const reactProjects = PROJECTS.filter((p) => p.host === 'react')
    let checked = 0
    for (const p of reactProjects) {
      const file = path.join(ROOT, 'src', 'data', 'legacy', `${p.slug}.js`)
      if (!fs.existsSync(file)) continue
      const text = fs.readFileSync(file, 'utf8')
      const m = text.match(/export const \w+_DOMAINS = (\[[\s\S]*?\n\])\n/)
      ok(m, `内容层 ${p.slug}.js 里找不到 _DOMAINS 数组`)
      const domains = JSON.parse(m[1])
      for (const d of domains) {
        ok(Array.isArray(d.modules), `域 ${d.label} 的 modules 不是数组`)
        for (const mod of d.modules) {
          ok(mod.name && mod.label, `域 ${d.label} 有模块缺 name/label`)
          ok(mod.dir, `域 ${d.label} 的模块 ${mod.name} 缺源码目录`)
          ok(mod.pattern, `域 ${d.label} 的模块 ${mod.name} 缺界面形态`)
          ok(mod.patternLabel, `域 ${d.label} 的模块 ${mod.name} 缺形态中文名`)
          ok(typeof mod.confidence === 'number', `域 ${d.label} 的模块 ${mod.name} 缺置信度`)
          ok(typeof mod.columnCount === 'number', `域 ${d.label} 的模块 ${mod.name} 缺列数`)
          ok(typeof mod.fieldCount === 'number', `域 ${d.label} 的模块 ${mod.name} 缺字段数`)
          ok(typeof mod.fileCount === 'number', `域 ${d.label} 的模块 ${mod.name} 缺文件数`)
        }
        checked += 1
      }
    }
    /* 12/02 十八轮：无真实界面内容的域收敛成项目级「源码档案」Tab，
       域数 659 → 264 是有意去重，不再是回归缺陷；下限改钉 47 个项目全覆盖。 */
    ok(checked >= 200, `只检查到 ${checked} 个业务域，样本不足`)
  }],

  ['域内公共区块已去除：React 与 Vue 双侧都不再逐域重复渲染', () => {
    /* 12/01 八轮：用户要求去除「每个域都一样」的公共内容。
       原来四个区块（域规格摘要 / 代码档案 / 本域构成模块 / 源码入口）
       在 485 个域里逐个重复，全是噪音；模块明细仍可在项目级总览查看。 */
    const reactView = fs.readFileSync(
      path.join(ROOT, 'src', 'components', 'LegacyDomainView', 'index.jsx'), 'utf8')
    ok(!/DomainSpecSummary/.test(reactView), 'React 域视图又出现了重复的规格摘要组件')
    ok(!/DomainModules/.test(reactView), 'React 域视图又出现了重复的模块明细组件')
    ok(!/DomainProfile/.test(reactView), 'React 域视图又出现了重复的代码档案组件')
    ok(!/本域构成模块/.test(reactView), 'React 域视图又出现了「本域构成模块」文案')

    const vuePage = fs.readFileSync(
      path.join(ROOT, 'micro-apps', 'vue-app', 'src', 'pages', 'legacy', 'VueElement', 'index.vue'),
      'utf8')
    ok(!/本域构成模块/.test(vuePage), 'Vue 生成页又出现了「本域构成模块」明细区块')
    ok(!/域规格摘要/.test(vuePage), 'Vue 生成页又出现了「域规格摘要」区块')
    ok(!/lvw-mod__dir/.test(vuePage), 'Vue 生成页又出现了模块明细列')

    /* 项目级明细仍在，保证「信息没有丢，只是不再逐域重复」 */
    const labDetail = fs.readFileSync(
      path.join(ROOT, 'src', 'pages', 'LegacyLab', 'components', 'ProjectDetail.jsx'), 'utf8')
    ok(/档案|模块|域/.test(labDetail), '项目级明细页丢失，去重变成了丢信息')
  }],

  ['业务域定位：模块总览能跳到指定业务域，双端页面都认这个参数', () => {
    const modulesPage = fs.readFileSync(
      path.join(ROOT, 'src', 'pages', 'LegacyModules', 'index.jsx'), 'utf8')
    ok(/goDomain/.test(modulesPage), '模块总览页缺少业务域定位逻辑')
    ok(/domain=/.test(modulesPage), '模块总览页没有把业务域写进 URL')
    /* 12/01 用户要求：模块总览只列 React 项目，不再跳子应用 */
    ok(/REACT_MODULE_INDEX/.test(modulesPage), '模块总览没有过滤出 React 主站模块')
    ok(!/requestSubApp/.test(modulesPage), '模块总览仍有跳 Vue 子应用的分支')
    ok(!/host === 'vue'/.test(modulesPage), '模块总览仍有 Vue 体系标记')

    /* React 生成页：读 ?domain= 参数并落到对应 Tab */
    const reactPage = fs.readFileSync(
      path.join(ROOT, 'src', 'pages', 'legacy', 'IwsWeb', 'index.jsx'), 'utf8')
    ok(/useSearchParams/.test(reactPage), 'React 生成页没有读取 URL 参数')
    ok(/searchParams\.get\('domain'\)/.test(reactPage), 'React 生成页没有读 domain 参数')

    /* Vue 生成页：读路由 query */
    const vuePage = fs.readFileSync(
      path.join(ROOT, 'micro-apps', 'vue-app', 'src', 'pages', 'legacy', 'VueElement', 'index.vue'),
      'utf8')
    ok(/useRoute/.test(vuePage), 'Vue 生成页没有读路由')
    ok(/route\.query\.domain/.test(vuePage), 'Vue 生成页没有读 domain 参数')
  }],

  ['模块总览不得一次渲染全库（分组视图一次只展开一个项目）', () => {
    const text = fs.readFileSync(
      path.join(ROOT, 'src', 'pages', 'LegacyModules', 'index.jsx'), 'utf8')
    ok(/expandedKey/.test(text), '模块总览缺少「展开项」状态')
    ok(/__auto__/.test(text), '模块总览缺少默认展开策略（应默认展开第一个项目）')
    /* 表格必须包在展开条件里，不能无条件渲染 74 张表 */
    ok(/expanded && \(\s*<Table/.test(text.replace(/\n\s*/g, ' ')) ||
      /\{expanded && \(/.test(text),
    '模块总览的表格没有按展开状态渲染（会把 1880 行一次性吐进 DOM）')
  }],

  ['详细展示：模块 / 域 / 项目三个层级都能摊开明细', () => {
    /* 1. 模块级：模块总览页必须能展开看完整规格 */
    const modulesPage = fs.readFileSync(
      path.join(ROOT, 'src', 'pages', 'LegacyModules', 'index.jsx'), 'utf8')
    ok(/ModuleDetail/.test(modulesPage), '模块总览页缺少模块详情面板')
    ok(/expandedRowRender/.test(modulesPage), '模块总览页的表格没有接展开行')
    ok(/表格列/.test(modulesPage), '模块详情面板没有列出表格列')
    ok(/表单项/.test(modulesPage), '模块详情面板没有列出表单项')
    ok(/可执行动作/.test(modulesPage), '模块详情面板没有列出可执行动作')
    ok(/枚举候选/.test(modulesPage), '模块详情面板没有列出枚举候选')
    ok(/命中路由/.test(modulesPage), '模块详情面板没有列出命中路由')

    /* 2. 域级：公共规格摘要已去重，业务域视图只渲染自己的真实界面。
          规格信息仍在内容层与项目级总览里，不是丢失。 */
    const domainView = fs.readFileSync(
      path.join(ROOT, 'src', 'components', 'LegacyDomainView', 'index.jsx'), 'utf8')
    ok(!/DomainSpecSummary/.test(domainView), '业务域视图又出现了逐域重复的规格摘要')
    ok(/PageProto|DOMAIN_VIEWS/.test(domainView), '业务域视图缺少真实的原型/形态派发')

    /* 3. 项目级：存量总览的项目卡片必须能展开明细 */
    const labPage = fs.readFileSync(
      path.join(ROOT, 'src', 'pages', 'LegacyLab', 'index.jsx'), 'utf8')
    ok(/ProjectDetail/.test(labPage), '存量项目总览页缺少项目明细组件')
    const labDetail = fs.readFileSync(
      path.join(ROOT, 'src', 'pages', 'LegacyLab', 'components', 'ProjectDetail.jsx'), 'utf8')
    ok(/业务域与功能模块/.test(labDetail), '项目明细没有按业务域分组列出模块')
    ok(/路由清单/.test(labDetail), '项目明细没有列出路由清单')
    ok(/界面形态分布/.test(labDetail), '项目明细没有列出界面形态分布')
  }],

  ['模块索引携带完整规格（源码体量 / 路由 / 列 / 字段 / 动作 / 枚举 / 指标）', () => {
    for (const m of LEGACY_MODULE_INDEX) {
      ok(typeof m.file === 'string', `模块 ${m.name} 缺入口文件`)
      ok(typeof m.lines === 'number', `模块 ${m.name} 缺入口行数`)
      ok(typeof m.fileCount === 'number', `模块 ${m.name} 缺文件数`)
      ok(typeof m.routeCount === 'number', `模块 ${m.name} 缺路由数`)
      ok(Array.isArray(m.columns), `模块 ${m.name} 缺列清单`)
      ok(Array.isArray(m.fields), `模块 ${m.name} 缺字段清单`)
      ok(Array.isArray(m.actions), `模块 ${m.name} 缺动作清单`)
      ok(Array.isArray(m.options), `模块 ${m.name} 缺枚举清单`)
      ok(Array.isArray(m.metrics), `模块 ${m.name} 缺指标清单`)
      ok(typeof m.actionCount === 'number', `模块 ${m.name} 缺动作数`)
    }
    ok(LEGACY_DOMAIN_TOTAL > 0, '业务域总数为 0')
    ok(LEGACY_MODULE_TYPES.length > 1, '模块类型分布只有一个类型')
  }],

  ['规格抽取：i18n 键不得出现在列 / 字段 / 动作 / 枚举里', () => {
    /* 旧项目里 {{$t('brand.add')}} 抽出来的残骸不是界面文案 */
    const keyRe = /^\$?t\(|^\$?t\(\s*['"]|[A-Za-z][A-Za-z0-9_]*(\.[A-Za-z][A-Za-z0-9_]*)+$/
    let bad = 0
    for (const m of LEGACY_MODULE_INDEX) {
      const all = [
        ...(m.columns || []).map((c) => c[1]),
        ...(m.fields || []).map((f) => f[1]),
        ...(m.actions || []),
        ...(m.options || []),
      ]
      for (const s of all) {
        if (keyRe.test(String(s || '').trim())) bad += 1
      }
    }
    eq(bad, 0, `有 ${bad} 处 i18n 键残骸混进了结构化规格`)
  }],

  /* ================= 第 4 轮：代码档案与「零空白域」守卫 ================= */

  ['项目级代码档案：74 个项目都要有横向档案，且维度齐全', () => {
    ok(fs.existsSync(path.join(ROOT, 'src/lib/legacy/archives.js')),
      '缺少项目级代码档案 src/lib/legacy/archives.js')
    ok(LEGACY_ARCHIVES.length === PROJECTS.length,
      `项目档案数量与项目数不一致（${LEGACY_ARCHIVES.length}/${PROJECTS.length}）`)
    const required = [
      'imports', 'elements', 'exports', 'functions', 'classes', 'routes',
      'apis', 'sections', 'entries',
    ]
    let withAny = 0
    const emptyArchives = []
    for (const a of LEGACY_ARCHIVES) {
      for (const key of required) {
        ok(Array.isArray(a[key]), `${a.project} 的项目档案缺少维度 ${key}`)
      }
      ok(a.domainCount >= 1, `${a.project} 的项目档案缺少业务域清单`)
      ok(a.moduleCount >= 1, `${a.project} 的项目档案缺少模块数`)
      if (required.some((k) => (a[k] || []).length)) withAny += 1
      else emptyArchives.push(a)
    }
    /* 档案全空的项目，只允许是「整个项目就没源码」的那种：
       AI Agent Day03（唯一文件 0 字节）、python_knowledge（同）。
       这类项目界面上如实标注，不算整理遗漏。 */
    for (const a of emptyArchives) {
      const project = PROJECTS.find((p) => p.id === MANIFEST.find((m) => m.slug === a.slug)?.id)
      const mods = project ? [...project.modules, ...project.backendModules] : []
      ok(mods.length > 0, `${a.project} 档案为空但没有任何模块`)
      ok(
        mods.every((m) => Boolean(m.snippet?.empty)),
        `${a.project} 档案为空，但存在有源码的模块——抽取器退化了`,
      )
    }
    ok(emptyArchives.length <= 3,
      `无档案项目过多（${emptyArchives.length}）：${emptyArchives.map((a) => a.project).join('、')}`)
  }],

  ['代码档案：每个模块都要能得出档案，且档案维度齐全', () => {
    const required = [
      'exports', 'imports', 'elements', 'props', 'state', 'apis',
      'functions', 'classes', 'routes', 'sections', 'entries', 'dirFiles',
    ]
    let withProfile = 0
    let total = 0
    for (const p of PROJECTS) {
      for (const m of allModules(p)) {
        total += 1
        const spec = extractSpec(m)
        ok(spec.profile, `${p.name}/${m.name} 缺少代码档案`)
        for (const key of required) {
          ok(Array.isArray(spec.profile[key]),
            `${p.name}/${m.name} 的代码档案缺少维度 ${key}`)
        }
        withProfile += 1
      }
    }
    ok(total > 1600, `模块总数异常（${total}）——相似项目去重后下限随生成物下调`)
    ok(withProfile === total, `档案覆盖不全（${withProfile}/${total}）`)
  }],

  ['零空白域：所有业务域都不得既无规格也无档案', () => {
    /* 这是本轮的核心不变量：
       之前 84.5% 的模块抽不到「列」，域视图渲染出来是一片空白，
       用户看到的「整理」名不副实。
       判定口径按「域」聚合：一个域只要有任一模块能给出
       语义规格（列/字段/动作/枚举/指标）或代码档案
       （导出/依赖/组件/函数/类/路由/章节/条目/文件清单），就不算空白。 */
    const domainInfo = new Map()
    let blankModules = 0
    let totalModules = 0
    for (const p of PROJECTS) {
      for (const m of [...p.modules, ...p.backendModules]) {
        totalModules += 1
        const spec = extractSpec(m)
        const parts = String(m.dir || '').split('/')
        const domainKey = parts.length > 1 ? parts[parts.length - 2] : parts[parts.length - 1]
        const domId = `${p.id}::${domainKey}`
        /* 域级口径：任一模块能给��语义规格或代码档案就算这个域不空白；
           「模块清单」（名字 + 类型 + 源码目录）本身也是有效展示内容。 */
        const has =
          spec.columns.length || spec.fields.length || spec.actions.length ||
          spec.options.length || spec.metrics.length ||
          Object.values(spec.profile).some((arr) => Array.isArray(arr) && arr.length)
        if (!has) blankModules += 1
        const prev = domainInfo.get(domId) || { has: false, count: 0 }
        domainInfo.set(domId, { has: prev.has || Boolean(has), count: prev.count + 1 })
      }
    }
    const domains = domainInfo.size
    const blankDomains = [...domainInfo.entries()].filter(([, v]) => !v.has).map(([id]) => id)
    ok(domains >= 400, `业务域数量异常（${domains}）——相似项目去重后下限随生成物下调`)
    /* 域级：有档案或规格的域必须占绝大多数。
       剩下那几��个域的模块在源项目里本身就是空文件（knowledge.py 0 字节等），
       界面上会如实标注「源文件未定位到 / 目录内无源码文件」，
       并给出模块清单——不是空白页，但也不该有更多。 */
    ok(blankDomains.length <= domains * 0.1,
      `零信息域过多（${blankDomains.length}/${domains}）：${blankDomains.slice(0, 5).join('、')}`)
    /* 模块级零信息只能是「源文件确实为空 / 不存在」的少数派 */
    ok(blankModules <= totalModules * 0.06,
      `零信息模块过多（${blankModules}/${totalModules}），扫描或抽取可能退化了`)
  }],

  ['代码档案抽取：JSX 组件标签必须能识别连字符形式', () => {
    /* 回归守卫：标签正则早先写成 [\w.]*，把 el-button / router-view
       截断成 el / router 而整片丢弃，Vue 子应用的组件清单全空。 */
    const fake = {
      snippet: {
        lang: 'vue',
        code: '<template><el-table><el-table-column label="名称" /></el-table><router-view /></template>',
      },
    }
    const spec = extractSpec(fake)
    ok(spec.profile.elements.includes('el-table'),
      `el-table 未被识别（实际：${spec.profile.elements.join(',')}）`)
    ok(spec.profile.elements.includes('router-view'),
      `router-view 未被识别（实际：${spec.profile.elements.join(',')}）`)
  }],

  ['代码档案抽取：Python / Markdown 也要能抽出事实', () => {
    const py = {
      snippet: {
        lang: 'python',
        code: [
          'from flask import Flask',
          'app = Flask(__name__)',
          '',
          'class ReportService:',
          '    pass',
          '',
          '@app.route("/api/report")',
          'def report():',
          '    return {}',
        ].join('\n'),
      },
    }
    const pySpec = extractSpec(py)
    ok(pySpec.profile.functions.includes('report'), 'Python 函数未抽出')
    ok(pySpec.profile.classes.includes('ReportService'), 'Python 类未抽出')
    ok(pySpec.profile.routes.includes('/api/report'), 'Flask 路由未抽出')
    ok(pySpec.profile.imports.includes('flask'), 'Python 导入未抽出')

    const md = {
      snippet: {
        lang: 'text',
        file: 'CHANGELOG.md',
        code: ['# Release Notes', '', '## [1.2.0] - 2026-01-01', '', '- feat: 新增导出', '- fix: 修复滚动'].join('\n'),
      },
    }
    const mdSpec = extractSpec(md)
    ok(mdSpec.profile.sections.some((s) => s.includes('1.2.0')), 'Markdown 章节未抽出')
    ok(mdSpec.profile.entries.length >= 2, 'Markdown 条目未抽出')
  }],

  /* ================= 下线检查 ================= */

  ['旧的通用工作台产物已下线（无 iframe / 无外链 demo 层）', () => {
    ok(!fs.existsSync(path.join(ROOT, 'public', 'legacy-demo')),
      'public/legacy-demo 仍在——iframe 外链层没有下线')
    ok(!fs.existsSync(path.join(ROOT, 'src', 'lib', 'legacy', 'demos.js')),
      'src/lib/legacy/demos.js 仍在——外链 demo 数据没有下线')
    ok(!fs.existsSync(path.join(ROOT, 'src', 'pages', 'LegacyLab', 'LegacyProject.jsx')),
      '旧的单项目页仍在——存量项目模块没有清理干净')
    ok(!LAYOUT.includes("'/legacy/demo'"), 'Layout.jsx 还留着已下线的「功能总览」菜单项')
    ok(!APP.includes('legacy/demo'), 'App.jsx 还留着已下线的 /legacy/demo 路由')

    /* 现存的存量页面里不得出现 iframe / srcDoc（会引入外部网络请求） */
    const pages = [
      path.join(ROOT, 'src', 'pages', 'LegacyLab', 'index.jsx'),
      path.join(ROOT, 'src', 'pages', 'LegacyEntry', 'index.jsx'),
      path.join(ROOT, 'src', 'pages', 'LegacyMethods', 'index.jsx'),
      path.join(ROOT, 'src', 'pages', 'LegacySource', 'index.jsx'),
    ]
    for (const p of pages) {
      const text = fs.readFileSync(p, 'utf8')
      ok(!/<iframe/i.test(text), `${path.basename(path.dirname(p))} 出现了 iframe（会引入外部网络请求）`)
      ok(!/srcDoc/i.test(text), `${path.basename(path.dirname(p))} 出现了 srcDoc（会引入外部网络请求）`)
    }
  }],
]
