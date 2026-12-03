#!/usr/bin/env node
/**
 * legacy-port-vue.mjs · 存量项目功能移植生成器（Vue 侧）
 * ===============================================================
 * 与 scripts/legacy-port-react.mjs 同源不同端：
 *   React 侧产物落在主站（src/data/legacy/ + src/pages/legacy/）
 *   Vue 侧产物落在 qiankun 子应用（micro-apps/vue-app/src/data/legacy/
 *   + micro-apps/vue-app/src/pages/legacy/）
 *
 * 两端共用同一份语义规格（src/lib/legacy/spec.js），所以同一个项目在
 * 两端的界面形态一致——这正是用户要的「体系结构要和 react 一样」。
 *
 * 体例（与已手工完成的 VehicleConfig / DealerWorkbench 对齐）：
 *   - 内容层（data/legacy/<slug>.js）：只有数据，投影自语义规格 + 确定性示例值
 *   - 页面层（pages/legacy/<Name>/index.vue + index.scss）：只有渲染与交互
 *   - 交互是真的：筛选收敛、增删改改列表、状态机能推进
 *   - 数据全部脱敏：示例中心 / 示例用户 A / 正常 / 待处理…
 *
 * 用法：node scripts/legacy-port-vue.mjs [--only <slug>] [--dry]
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { extractSpec, PATTERN_META } from '../src/lib/legacy/spec.js'
import { PROJECTS, MANIFEST } from '../src/lib/legacy/index.js'
import { LEGACY_PAGES, LEGACY_PAGE_BY_KEY } from '../src/lib/legacy/pages.js'
import { getPageContent } from '../src/lib/legacy/pageContent.js'
import { refineKind } from '../src/lib/legacy/pageKind.js'
import { collapseArchiveDomains, mergeDomainFamilies } from './legacy-domain-families.mjs'
import { titleOf } from '../src/lib/legacy/projectCode.js'
import {
  HANDCRAFTED_VUE_DIRS,
  HANDCRAFTED_VUE_ROUTES,
  HANDCRAFTED_VUE_SLUGS,
  HANDCRAFTED_VUE_TITLES,
} from './legacy-handmade.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const PROJECT_ROOT = path.resolve(__dirname, '..')
const VUE_APP = path.join(PROJECT_ROOT, 'micro-apps/vue-app')

const OUT_DATA_DIR = path.join(VUE_APP, 'src/data/legacy')
const OUT_PAGE_DIR = path.join(VUE_APP, 'src/pages/legacy')

const args = process.argv.slice(2)
const onlyIdx = args.indexOf('--only')
const ONLY = onlyIdx >= 0 ? args[onlyIdx + 1] : null
const DRY = args.includes('--dry')

/**
 * 手工精修过的页面：生成器不覆盖它们。
 *
 * 这两个页面是按「真业务域」手写的（车型配置中心 / 经销商订单工作台），
 * 内容深度高于自动生成的通用工作台——自动生成会退回去，糟蹋已有成果。
 *
 * ⚠ 路由 / 目录 / 标题的对照表在 scripts/legacy-handmade.mjs（唯一真源），
 *   扫描器算 manifest.hostRoute 时也从那里取，保证主站菜单与子应用路由同路径。
 */
const HANDCRAFTED = HANDCRAFTED_VUE_SLUGS

/* ---------------- 名称工具 ---------------- */

/** 项目名 → PascalCase（中文保留） */
function pascal(name) {
  return name
    .replace(/[^a-zA-Z0-9一-龥]+/g, ' ')
    .split(' ')
    .filter(Boolean)
    .map((w) => (/^[a-zA-Z0-9]/.test(w) ? w[0].toUpperCase() + w.slice(1) : w))
    .join('')
}

/** 项目名 → 目录名 */
function dirName(name) {
  return pascal(name) || 'LegacyProject'
}

/**
 * 目录名（带来源消歧）。
 *
 * ⚠ 同一份源码在素材库里有两份副本时（Volks 的 dcop），项目名相同但 slug 不同。
 *   目录名必须跟着 slug 走，否则两个项目会写进同一个目录、互相覆盖。
 *   这里用 slug 的**完整**尾巴（去掉与项目名重复的前缀），
 *   保证「volks-saic-backend」与「saic-backend」落到不同目录。
 */
function dirNameWithSlug(project) {
  const base = dirName(project.name)
  const slugTail = routeSlug(project.slug)
  const nameTail = routeSlug(project.name)
  if (!slugTail.startsWith(nameTail)) {
    /* slug 与项目名无关：直接用 slug 派生，保证唯一 */
    const extra = slugTail.charAt(0).toUpperCase() + slugTail.slice(1)
    return `${base}${extra}`
  }
  const suffix = slugTail.slice(nameTail.length).replace(/^-+|-+$/g, '')
  return suffix ? `${base}${suffix.charAt(0).toUpperCase()}${suffix.slice(1)}` : base
}

/** 项目名 → 内容层常量前缀（只留字母数字） */
function constPrefix(name) {
  const c = pascal(name).replace(/[^a-zA-Z0-9]/g, '')
  return c ? c.toUpperCase() : 'LEGACY'
}

/** slug → 路由路径片段（只留 ASCII，非法字符转连字符） */
function routeSlug(slug) {
  /* ⚠ 中文必须保留：存量项目名大量是中文，全滤成 ASCII 会让所有项目
     都退化成同一个 'legacy' 片段，路由与菜单定位全部失效。
     规则须与 scripts/legacy-scan.mjs 的 routeSlug 完全一致。 */
  const s = String(slug || '')
    .toLowerCase()
    .replace(/[^a-z0-9一-龥]+/g, '-')
    .replace(/^-+|-+$/g, '')
  return s || 'legacy'
}

/* ---------------- 确定性示例值 ---------------- */

/** FNV-1a 哈希 */
function hash(str) {
  let h = 0x811c9dc5
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 0x01000193) >>> 0
  }
  return h >>> 0
}

function pick(pool, seed) {
  return pool[hash(seed) % pool.length]
}

const STATUS_POOL = ['正常', '待处理', '已离线', '异常']
const ORG_POOL = ['示例中心', '示例分中心', '示例区域中心']
const PERSON_POOL = ['示例用户 A', '示例用户 B', '示例用户 C']

/**
 * 为单列生成脱敏示例值。
 * @param {object} col 列定义
 * @param {string} seed 种子
 * @param {string[]} options 枚举候选
 * @returns {string} 示例值
 */
function cellValueFor(col, seed, options) {
  const t = `${col.key} ${col.label}`
  if (options.length) return pick(options, seed)
  if (/status|state|状态/i.test(t)) return pick(STATUS_POOL, seed)
  if (/time|date|时间|日期|创建/i.test(t)) {
    const m = 1 + (hash(seed + 'm') % 12)
    const d = 1 + (hash(seed + 'd') % 28)
    return `${m}月${d}日`
  }
  if (/^(id|code|no|sn|number|uuid)$/i.test(col.key) || /编号|编码/i.test(col.label)) {
    return `${(col.label || 'ID').slice(0, 2)}-${1000 + (hash(seed) % 8999)}`
  }
  if (/user|name|人员|姓名|创建人/i.test(t)) return pick(PERSON_POOL, seed)
  if (/dept|org|company|room|部门|科室|区域|机构/i.test(t)) return pick(ORG_POOL, seed)
  if (/count|num|qty|amount|price|value|score|total|数量|金额|评分/i.test(t)) {
    return String(1 + (hash(seed) % 980))
  }
  return `${col.label || '字段'}-${String(hash(seed) % 90 + 10)}`
}

/* ---------------- 规格 → 内容层记录 ---------------- */

/**
 * 把模块规格转成内容层记录。
 * @param {object} project 项目对象
 * @param {object} mod 模块对象
 * @returns {object} 内容层记录
 */
/**
 * 取项目的页面清单（与 React 侧同一把钥匙：素材库::库内相对目录）。
 *
 * ⚠ 不能按 name 取：多个不同项目共用同一个 package.json name，
 *   同一个 name 还可能同时存在于两个素材库。
 *
 * @param {object} project 项目对象
 * @returns {Array<object>} 页面数组
 */
function projectPagesOf(project) {
  const key = `${project.source}::${project.sourcePath}`
  const hit = LEGACY_PAGE_BY_KEY.get(key)
  if (hit) return hit.pages
  const byDir = LEGACY_PAGES.find((p) => p.dirName === project.sourcePath)
  return byDir ? byDir.pages : []
}

/**
 * 目录名归一化（单复数不敏感）——用于「模块目录 ↔ 页面目录」同级匹配。
 *
 * @param {string} name 目录名
 * @returns {string} 归一化结果
 */
function squashDir(name) {
  let s = String(name || '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
  if (s.length > 3 && s.endsWith('s')) s = s.slice(0, -1)
  return s
}

/**
 * 把模块按「业务域」聚合。
 *
 * 与 React 侧同一套判定（优先按真实页面分域），保证两端体例一致：
 * 一个业务域 = 一个可筛选、可增删改的表，域与域并列成 Tab。
 *
 * @param {object} project 项目对象
 * @param {object[]} mods 模块数组
 * @returns {object[]} 业务域数组
 */
function toDomains(project, mods) {
  /* ---- 第一步：建立「模块目录 → 页面」的索引 ---- */
  const pageOfDir = new Map()
  const projectPages = projectPagesOf(project)
  for (const pg of projectPages) {
    if (!pg.dir) continue
    pageOfDir.set(pg.dir, pg)
  }

  const groups = new Map()
  const usedModules = new Set()

  /* ---- 第二步：模块归入页面域（三级匹配） ---- */
  for (const mod of mods) {
    const dir = String(mod.dir || '')
    if (!dir) continue

    /* 1. 最长前缀匹配 */
    let hit = null
    let hitLen = -1
    for (const [pageDir, pg] of pageOfDir) {
      if (dir === pageDir || dir.startsWith(pageDir + '/')) {
        if (pageDir.length > hitLen) {
          hit = pg
          hitLen = pageDir.length
        }
      }
    }

    /* 2/3. 同级目录名匹配（单复数不敏感） */
    if (!hit) {
      const base = dir.split('/').pop()
      const norm = squashDir(base)
      let bestLen = -1
      for (const [pageDir, pg] of pageOfDir) {
        const pageBase = pageDir.split('/').pop()
        if (squashDir(pageBase) !== norm) continue
        if (pageDir.length > bestLen) {
          hit = pg
          bestLen = pageDir.length
        }
      }
    }

    if (hit) {
      const key = hit.dir || hit.name
      if (!groups.has(key)) groups.set(key, [])
      groups.get(key).push(mod)
      usedModules.add(mod)
    }
  }

  /* ---- 第三步：没归入页面的模块，按目录父级兜底 ---- */
  for (const mod of mods) {
    if (usedModules.has(mod)) continue
    const parts = String(mod.dir || '').split('/')
    const domainKey = parts.length > 1 ? parts[parts.length - 2] : parts[parts.length - 1]
    if (!groups.has(domainKey)) groups.set(domainKey, [])
    groups.get(domainKey).push(mod)
  }

  /* ---- 第四步：页面元信息索引 ---- */
  const pageMeta = new Map()
  for (const pg of projectPages) {
    pageMeta.set(pg.dir || pg.name, pg)
  }

  const domains = []
  for (const [domainKey, groupMods] of groups) {
    const specs = groupMods.map((mod) => ({ mod, spec: extractSpec(mod) }))

    /* 域的形态：组内众数 */
    const patternCount = new Map()
    for (const { spec } of specs) {
      patternCount.set(spec.pattern, (patternCount.get(spec.pattern) || 0) + 1)
    }
    let pattern = 'unknown'
    let best = 0
    for (const [p, c] of patternCount) {
      if (c > best) { best = c; pattern = p }
    }

    /* 域的列：取组内列最多的模块 */
    let columns = []
    let columnOwner = null
    for (const { mod, spec } of specs) {
      if (spec.columns.length > columns.length) {
        columns = spec.columns
        columnOwner = mod
      }
    }

    /* 域的字段 / 动作：合并去重 */
    const fieldSeen = new Set()
    const fieldLabels = new Set()
    const fields = []
    for (const { spec } of specs) {
      for (const f of spec.fields) {
        if (fieldSeen.has(f.key)) continue
        /* 同名标签只留一个：多个模块的同一张表单会推出一堆重复标题，
           界面上就是四行一模一样的输入框。 */
        if (fieldLabels.has(f.label)) continue
        fieldSeen.add(f.key)
        fieldLabels.add(f.label)
        fields.push(f)
      }
    }
    const actionSeen = new Set()
    const actions = []
    for (const { spec } of specs) {
      for (const a of spec.actions) {
        if (actionSeen.has(a.label)) continue
        actionSeen.add(a.label)
        actions.push(a)
      }
    }

    /* 域的枚举 / 指标：合并 */
    const enumItems = []
    for (const { spec } of specs) {
      for (const opt of spec.options) {
        for (const item of opt.items) {
          if (typeof item === 'string' && item.trim()) enumItems.push(item.trim())
        }
      }
    }
    const options = [...new Set(enumItems)].slice(0, 24)
    const metrics = []
    for (const { spec } of specs) {
      for (const m of spec.metrics) {
        if (metrics.length >= 6) break
        metrics.push(m)
      }
    }

    /* 表单项兜底：域内没抽到可读字段，但有列时用列派生字段——
       否则表单域会是一张没有标题的空白表单。 */
    let finalFields = fields.slice(0, 8)
    if (!finalFields.length && columns.length) {
      finalFields = columns.slice(0, 8).map((c) => ({ key: c.key, label: c.label, type: 'input' }))
    }

    /* 域的数据行 */
    const rowOwner = columnOwner || groupMods[0]
    const rows = buildRows(columns, options, `${project.id}::${rowOwner.dir}`)

    /* 域级代码档案（与 React 侧同口径）：
       小组件 / 目录 / 文档类模块抽不出「列」，
       档案（导出 / 依赖 / UI 组件 / props / 状态 / 接口 / 文件清单）
       是它们唯一且真实的信息来源。 */
    const mergeProfile = (key, cap) => {
      const out = []
      for (const { spec } of specs) {
        for (const v of spec.profile?.[key] || []) {
          if (typeof v !== 'string' || !v) continue
          if (!out.includes(v)) out.push(v)
          if (out.length >= cap) return out
        }
      }
      return out
    }
    const profile = {
      exports: mergeProfile('exports', 24),
      imports: mergeProfile('imports', 24),
      elements: mergeProfile('elements', 32),
      props: mergeProfile('props', 24),
      state: mergeProfile('state', 24),
      apis: mergeProfile('apis', 16),
      functions: mergeProfile('functions', 24),
      classes: mergeProfile('classes', 16),
      routes: mergeProfile('routes', 16),
      sections: mergeProfile('sections', 20),
      entries: mergeProfile('entries', 20),
      libs: mergeProfile('libs', 8),
      assets: mergeProfile('assets', 20),
    }

    /* 域涉及的文件清单 */
    const domainFiles = []
    const seenFile = new Set()
    for (const { mod } of specs) {
      for (const f of mod.snippet?.dirFiles || []) {
        if (seenFile.has(f.file)) continue
        seenFile.add(f.file)
        domainFiles.push(f)
        if (domainFiles.length >= 60) break
      }
    }

    /* 页面元信息：这个域对应源项目里的哪个页面（路径 / 语义原型）。
       有 page 的域 = 「仿造出来的真实页面」；没有的是兜底归组。 */
    const pg = pageMeta.get(domainKey) || null
    /* 页面真实语义内容（源项目自己的文案 / 状态模型 / 动作） */
    const pgContent = pg?.dir ? getPageContent(pg.dir) : null
    /* 语义原型二次判定：只用页面名判不准的（other），
       拿页面真实文案再判一次（与 React 侧同一套规则）。 */
    const finalKind = pg ? refineKind(pg.kind, pgContent) : 'other'

    domains.push({
      key: `${project.id}::${domainKey}`,
      label: pg ? pg.name : domainKey,
      name: domainKey,
      /* 页面信息：与 React 侧同构（path / kind / dir / from / content），
         子应用按 kind 派发对应的页面原型渲染器。 */
      page: pg
        ? {
            path: pg.path,
            rawPath: pg.rawPath,
            name: pg.name,
            kind: finalKind,
            dir: pg.dir,
            from: pg.from,
            content: pgContent
              ? {
                  labels: pgContent.labels,
                  stateKeys: pgContent.stateKeys,
                  actions: pgContent.actions,
                  enums: pgContent.enums,
                  actionFns: pgContent.actionFns,
                  components: pgContent.components,
                }
              : null,
          }
        : null,
      /* 域里包含哪些功能模块。第 3 轮补齐元信息：
         形态 / 置信度 / 源码文件与行数，让子应用页面
         也能把「本域由哪几个模块构成」逐条摊开。
         第 4 轮：再带 profile（导出 / 依赖 / UI 组件 / props / 状态 / 接口 /
         目录文件清单），小组件与目录类模块全靠它才不会空白。 */
      modules: groupMods.map((m, i) => ({
        name: m.name,
        label: m.label,
        dir: m.dir,
        type: m.type || '',
        file: m.snippet?.file || '',
        lines: m.snippet?.lines || 0,
        fileCount: 1 + (m.snippet?.extra?.length || 0),
        /* 源文件状态：'' = 正常；'missing' = 路径未定位到；'no-source' = 目录里没有源码文件。
           界面上要如实说明，不能让这些模块看起来像「没整理」。 */
        empty: m.snippet?.empty || '',
        pattern: specs[i].spec.pattern,
        patternLabel: specs[i].spec.patternLabel,
        confidence: specs[i].spec.confidence,
        columnCount: specs[i].spec.columns.length,
        fieldCount: specs[i].spec.fields.length,
        profile: specs[i].spec.profile || null,
      })),
      pattern,
      patternLabel: PATTERN_META[pattern]?.label || '通用页面',
      columns: columns.slice(0, 8).map((c) => ({ key: c.key, label: c.label })),
      fields: finalFields.map((f) => ({ key: f.key, label: f.label, type: f.type })),
      filters: finalFields.slice(0, 4).map((f) => ({ key: f.key, label: f.label, type: f.type })),
      actions: actions.slice(0, 5).map((a) => ({ label: a.label, kind: a.kind })),
      options,
      metrics: metrics.slice(0, 6).map((m) => ({ label: m.label })),
      rows,
      profile,
      files: domainFiles,
      confidence: Number(
        (specs.reduce((s, x) => s + x.spec.confidence, 0) / specs.length).toFixed(2),
      ),
    })
  }

  /* ---- 第五步：未被模块命中的源项目页面也要有原型 ----
     旧版只给「有模块归组」的目录建域，Vue 项目里大量 src/views/... 页面
     没有对应模块，结果主站清单能看到的 config / doc / list 等页面，
     进子应用就消失了。这里按 pages.js 的页面清单补齐页面原型域：
     内容来自 getPageContent（真实文案 / 状态 / 动作），没有就如实留空。 */
  const covered = new Set(domains.map((d) => d.name))
  for (const pg of projectPages) {
    const domainKey = pg.dir || pg.name
    if (!domainKey || covered.has(domainKey)) continue
    const content = getPageContent(domainKey)
    const kind = refineKind(pg.kind, content)
    const labels = (content?.labels || []).filter((x) => x && !/^This is /i.test(x))
    const columns = labels.slice(0, 8).map((label, i) => ({ key: `label${i}`, label }))
    const options = (content?.enums || []).slice(0, 5).filter(Boolean)
    domains.push({
      key: `${project.id}::${domainKey}`,
      label: pg.name || domainKey,
      name: domainKey,
      page: {
        path: pg.path,
        rawPath: pg.rawPath,
        name: pg.name,
        kind,
        dir: pg.dir,
        from: pg.from,
        content: content
          ? {
              labels: content.labels,
              stateKeys: content.stateKeys,
              actions: content.actions,
              enums: content.enums,
              actionFns: content.actionFns,
              components: content.components,
            }
          : null,
      },
      modules: [],
      pattern: 'table-list',
      patternLabel: PATTERN_META['table-list']?.label || '列表页',
      columns,
      fields: columns,
      filters: columns.slice(0, 4),
      actions: (content?.actionFns || []).slice(0, 5).map((label) => ({ label, kind: 'action' })),
      options,
      metrics: (content?.stateKeys || []).slice(0, 6).map((label) => ({ label })),
      rows: buildRows(columns, options, `${project.id}::${domainKey}`),
      profile: null,
      files: (content?.files || []).map((name) => ({ file: name, lines: 0 })),
      confidence: 0.6,
    })
    covered.add(domainKey)
  }

  return domains.sort(
    (a, b) => b.columns.length - a.columns.length || a.label.localeCompare(b.label, 'zh-Hans-CN'),
  )
}

/**
 * 生成确定性示例数据行。
 * @param {object[]} columns 列定义
 * @param {string[]} options 枚举候选
 * @param {string} seedBase 种子前缀
 * @returns {object[]} 数据行
 */
function buildRows(columns, options, seedBase) {
  if (!columns.length) return []
  const rows = []
  for (let i = 0; i < 8; i += 1) {
    const row = { __id: `${seedBase}#${i}` }
    for (const col of columns) {
      row[col.key] = cellValueFor(col, `${seedBase}:${i}:${col.key}`, options)
    }
    rows.push(row)
  }
  return rows
}

/**
 * 兜底域：项目没抽到结构化信息时，用模块清单与路由清单合成一张表。
 * @param {object} project 项目对象
 * @returns {object|null} 业务域
 */
function fallbackDomain(project) {
  const all = [...project.modules, ...project.backendModules]
  if (!all.length && !project.routes.length) return null
  const columns = [
    { key: 'label', label: '功能模块' },
    { key: 'type', label: '类型' },
    { key: 'dir', label: '源码路径' },
  ]
  const rows = all.map((mod, i) => ({
    __id: `${project.id}::fallback#${i}`,
    label: mod.label,
    type: mod.type,
    dir: mod.dir,
  }))
  for (const [i, r] of project.routes.entries()) {
    rows.push({ __id: `${project.id}::route#${i}`, label: r.name || r.path, type: '路由', dir: r.path })
  }
  return {
    key: `${project.id}::overview`,
    label: '功能总览',
    name: '功能总览',
    modules: [],
    pattern: 'table-list',
    patternLabel: '表格列表',
    columns,
    fields: [],
    filters: [],
    actions: [],
    options: [],
    metrics: [{ label: '功能模块' }, { label: '路由条目' }],
    rows,
    confidence: 0.2,
  }
}
/* ---------------- 内容层文件 ---------------- */

/**
 * 生成一个项目的内容层文件。
 *
 * 内容层的结构是「业务域」而不是「功能清单」——
 * 与手工精修的 VehicleConfig 对齐：域 = 一张能筛选、能增删改的表。
 *
 * @param {object} project 项目对象
 * @param {Array<object>} domains 业务域数组
 * @returns {string} 文件正文
 */
function renderDataFile(project, domains) {
  const P = constPrefix(project.name)
  const lines = []
  lines.push('/**')
  lines.push(` * data/legacy/${project.slug}.js · ${project.name} 存量功能内容层`)
  lines.push(' * ===============================================================')
  lines.push(` * 脱敏重实现自存量项目 ${project.name}（${project.stack.join(' / ')}）。`)
  lines.push(' *')
  lines.push(' * 这一层只放**数据**：按业务域组织的列 / 表单项 / 动作 / 枚举 / 示例数据行。')
  lines.push(' * 页面层（src/pages/legacy/）只负责渲染与交互，不硬编码任何业务字段。')
  lines.push(' *')
  lines.push(' * 体例对齐手工精修的 VehicleConfig（车型配置中心）：')
  lines.push(' * 一个业务域 = 一个可筛选、可增删改的表，域与域之间并列成 Tab。')
  lines.push(' *')
  lines.push(' * ⚠ 全部为脱敏的通用示例数据（示例中心 / 示例用户 A / 正常 / 待处理…），')
  lines.push(' *   不含任何真实客户名、内部域名、人名或凭据。')
  lines.push(' *')
  lines.push(' * ⚠ 本文件由 scripts/legacy-port-vue.mjs 生成，勿手改；')
  lines.push(' *   改数据请改扫描器 / 抽取器后重跑生成器。')
  lines.push(' */')
  lines.push('')
  lines.push('/** 项目元信息（来源 / 技术栈 / 规模） */')
  lines.push(`export const ${P}_PROJECT = {`)
  lines.push(`  name: ${JSON.stringify(project.name)},`)
  lines.push(`  slug: ${JSON.stringify(project.slug)},`)
  lines.push(`  stack: ${JSON.stringify(project.stack)},`)
  lines.push(`  source: ${JSON.stringify(project.source || 'front-end')},`)
  lines.push(`  sourceLabel: ${JSON.stringify(project.sourceLabel || '前端项目库')},`)
  lines.push(`  description: ${JSON.stringify(project.description || '')},`)
  lines.push(`  domainCount: ${domains.length},`)
  lines.push(`  moduleCount: ${domains.reduce((s, d) => s + d.modules.length, 0)},`)
  lines.push('}')
  lines.push('')
  lines.push('/** 业务域清单：每个域是一张能筛选、能增删改的表 */')
  lines.push(`export const ${P}_DOMAINS = ${JSON.stringify(domains, null, 2)}`)
  lines.push('')
  lines.push('/** 按 UI 形态分组，便于页面分区展示 */')
  lines.push(`export const ${P}_BY_PATTERN = ${P}_DOMAINS.reduce((acc, d) => {`)
  lines.push(`  const key = d.patternLabel || '通用页面'`)
  lines.push('  if (!acc[key]) acc[key] = []')
  lines.push('  acc[key].push(d)')
  lines.push('  return acc')
  lines.push('}, {})')
  lines.push('')
  lines.push('/** 查单个业务域（按 key） */')
  lines.push(`export function ${P}_findDomain(key) {`)
  lines.push(`  return ${P}_DOMAINS.find((d) => d.key === key) || null`)
  lines.push('}')
  lines.push('')
  lines.push('export default {')
  lines.push(`  project: ${P}_PROJECT,`)
  lines.push(`  domains: ${P}_DOMAINS,`)
  lines.push(`  byPattern: ${P}_BY_PATTERN,`)
  lines.push('}')
  lines.push('')
  return lines.join('\n')
}
/* ---------------- 页面层文件（Vue SFC） ---------------- */

/**
 * 生成 Vue 页面层：页头 + KPI + **业务域顶部 tabbar**，每个域一张可 CRUD 的表。
 *
 * 体例与 React 主站存量工作台一致：
 *   页头（说明脱敏来源）→ KPI → 顶部 tabbar → 域内是筛选区 + 表格 + 行操作。
 * 不用 el-tabs 左侧竖排：域多时左栏会把右内容挤出屏幕，
 * 且与 React 侧 PageNav 的滚动 / 吸顶 / 高亮口径不一致。
 *
 * @param {object} project 项目对象
 * @param {string} dir 页面目录名
 * @returns {string} SFC 正文
 */
function renderPageFile(project, dir) {
  const P = constPrefix(project.name)
  return `<template>
  <div class="lvw-page">
    <!-- ============ 页头 ============ -->
    <header class="page-header-vue lvw-head">
      <div>
        <h1 title="加密代号（真实项目名不展示）"><ColorIcon name="FolderOpen" :size="22" /> {{ titleOf(PROJECT) }}</h1>
        <p class="lvw-head__sub">
          脱敏重实现自存量项目 <b>{{ titleOf(PROJECT) }}</b>（{{ PROJECT.stack.join(' / ') }}）。
          下方按业务域分区，每个域是一张可筛选、可增删改的表。
        </p>
        <p class="lvw-head__meta">
          <el-tag size="small" type="info">来源：{{ PROJECT.sourceLabel }}</el-tag>
          <el-tag size="small">模块 {{ PROJECT.moduleCount }}</el-tag>
          <el-tag size="small">业务域 {{ PROJECT.domainCount }}</el-tag>
          <el-tag size="small">页面 {{ DOMAINS.filter((d) => d.page).length }}</el-tag>
        </p>
      </div>
      <div class="lvw-head__actions">
        <el-button size="small" @click="openSource">查看脱敏原始源码</el-button>
        <el-button type="primary" :icon="Refresh" @click="resetAll">重置演示数据</el-button>
      </div>
    </header>

    <!-- ============ KPI ============ -->
    <section class="lvw-kpi">
      <div v-for="k in kpiList" :key="k.label" class="lvw-kpi__item">
        <span class="lvw-kpi__num">{{ k.value }}</span>
        <span class="lvw-kpi__label">{{ k.label }}</span>
      </div>
    </section>

    <!-- ============ 业务域顶部 tabbar ============ -->
    <legacy-page-nav
      v-model="activeKey"
      label="业务域"
      :options="navOptions"
      sticky
      wheel-scroll
    />

    <div v-if="d" :key="d.key" class="lvw-domain-outer">
      <div class="lvw-domain">
          <p class="lvw-tip">
            形态：<b>{{ d.patternLabel }}</b>
            <template v-if="d.modules.length">
              · 由 {{ d.modules.map((m) => m.label).join('、') }} 合成
            </template>
          </p>

          <!-- ---------- 页面原型（域带真实页面时） ----------
               与 React 侧 LegacyDomainView/PageProto/ 同构：
               按语义原型渲染成首页 / 列表 / 详情 / 购物车 / 订单 …，
               用的是源项目自己的文案与状态模型。 -->
          <legacy-page-proto v-if="d.page" :domain="d" />

          <!-- ---------- 表格域 ---------- -->
          <template v-else-if="d.pattern === 'table-list'">
            <div class="lvw-filter">
              <el-input
                v-model="keyword"
                placeholder="关键字检索"
                clearable
                class="lvw-filter__kw"
              />
              <el-select v-model="statusFilter" placeholder="按状态筛选" clearable class="lvw-filter__sel">
                <el-option v-for="s in statusOptions" :key="s" :label="s" :value="s" />
              </el-select>
              <el-button :icon="Search" @click="applyFilter">查询</el-button>
              <el-button :icon="RefreshLeft" @click="resetFilter">重置</el-button>
              <el-button type="primary" :icon="Plus" @click="openCreate">新增</el-button>
              <span class="lvw-filter__count">
                共 <b>{{ filteredRows.length }}</b> / {{ rows.length }} 条
              </span>
            </div>

            <el-table
              :data="pagedRows"
              border
              stripe
              row-key="__id"
              size="small"
              class="lvw-table"
            >
              <el-table-column type="index" label="#" width="52" align="center" />
              <el-table-column
                v-for="c in d.columns"
                :key="c.key"
                :prop="c.key"
                :label="c.label"
                min-width="120"
                show-overflow-tooltip
              >
                <template #default="{ row }">
                  <el-tag v-if="isStatus(c)" size="small" :type="statusType(row[c.key])">
                    {{ row[c.key] }}
                  </el-tag>
                  <span v-else>{{ row[c.key] }}</span>
                </template>
              </el-table-column>
              <el-table-column label="操作" width="150" fixed="right">
                <template #default="{ row }">
                  <el-button link type="primary" size="small" @click="openEdit(row)">编辑</el-button>
                  <el-button link type="danger" size="small" @click="removeRow(row)">删除</el-button>
                </template>
              </el-table-column>
            </el-table>

            <el-pagination
              v-model:current-page="page"
              v-model:page-size="pageSize"
              :total="filteredRows.length"
              :page-sizes="[10, 20, 50]"
              layout="total, sizes, prev, pager, next"
              class="lvw-pager"
            />
          </template>

          <!-- ---------- 表单域 ---------- -->
          <template v-else-if="d.pattern === 'form-editor'">
            <el-alert
              type="info"
              show-icon
              :closable="false"
              title="脱敏演示表单：校验与提交都是真的，但不会连接任何真实服务。"
              style="margin-bottom: 12px"
            />
            <el-form :model="form" :rules="rules" label-width="110px" style="max-width: 560px">
              <el-form-item
                v-for="f in formFields"
                :key="f.key"
                :label="f.label"
                :prop="f.key"
              >
                <el-input
                  v-if="isLongText(f)"
                  v-model="form[f.key]"
                  type="textarea"
                  :rows="3"
                  :placeholder="'请输入' + f.label"
                />
                <el-input-number
                  v-else-if="isNum(f)"
                  v-model="form[f.key]"
                  style="width: 100%"
                  :placeholder="'请输入' + f.label"
                />
                <el-select
                  v-else-if="isStatus(f) && d.options.length"
                  v-model="form[f.key]"
                  style="width: 100%"
                  :placeholder="'请选择' + f.label"
                >
                  <el-option v-for="o in d.options" :key="o" :label="o" :value="o" />
                </el-select>
                <el-input v-else v-model="form[f.key]" :placeholder="'请输入' + f.label" />
              </el-form-item>
              <el-form-item>
                <el-button type="primary" @click="submitForm">提交</el-button>
                <el-button @click="resetForm">重置</el-button>
              </el-form-item>
            </el-form>
            <el-alert
              v-if="submitted"
              type="success"
              show-icon
              :closable="false"
              :title="'已提交（脱敏演示，未连接真实服务）：' + Object.keys(submitted).length + ' 个字段'"
            />
          </template>

          <!-- ---------- 看板域 ---------- -->
          <template v-else-if="d.pattern === 'dashboard'">
            <div class="lvw-dash">
              <div v-for="m in metricList" :key="m.label" class="lvw-dash__item">
                <span class="lvw-dash__num">{{ m.value }}</span>
                <span class="lvw-dash__label">{{ m.label }}</span>
              </div>
            </div>
            <el-table
              v-if="d.columns.length"
              :data="rows.slice(0, 5)"
              border
              stripe
              size="small"
              class="lvw-table"
            >
              <el-table-column
                v-for="c in d.columns"
                :key="c.key"
                :prop="c.key"
                :label="c.label"
                min-width="120"
              />
            </el-table>
          </template>

          <!-- ---------- 图表域 ---------- -->
          <template v-else-if="d.pattern === 'chart'">
            <p class="lvw-tip">
              按「{{ d.columns[0]?.label || '首列' }}」聚合的示例分布，数据来自脱敏内容层。
            </p>
            <div class="lvw-chart">
              <div v-for="s in series" :key="s.label" class="lvw-chart__col">
                <div class="lvw-chart__bar-wrap">
                  <div class="lvw-chart__bar" :style="{ height: barHeight(s.value) }" :title="s.label + '：' + s.value" />
                </div>
                <span class="lvw-chart__value">{{ s.value }}</span>
                <span class="lvw-chart__label">{{ s.label }}</span>
              </div>
            </div>
          </template>

          <!-- ---------- 详情域 ---------- -->
          <template v-else-if="d.pattern === 'detail'">
            <el-descriptions :column="2" border size="small">
              <el-descriptions-item v-for="c in d.columns" :key="c.key" :label="c.label">
                {{ rows[0]?.[c.key] ?? '—' }}
              </el-descriptions-item>
              <el-descriptions-item v-for="f in d.fields.slice(0, 6)" :key="f.key" :label="f.label">
                {{ f.type || 'text' }}
              </el-descriptions-item>
            </el-descriptions>
          </template>

          <!-- ---------- 设置域 ---------- -->
          <template v-else-if="d.pattern === 'settings'">
            <!-- ⚠ 12/01 去重：无源字段时不画「未抽取到配置项」空态（React 同口径） -->
            <div class="lvw-settings">
              <div v-for="f in d.fields.slice(0, 10)" :key="f.key" class="lvw-settings__row">
                <span>{{ f.label }}</span>
                <el-switch v-model="switches[f.key]" />
              </div>
            </div>
          </template>

          <!-- ---------- 卡片列表域 ---------- -->
          <template v-else-if="d.pattern === 'list'">
            <el-row :gutter="12">
              <el-col v-for="row in rows" :key="row.__id" :xs="24" :sm="12" :md="8" :lg="6">
                <el-card size="small" shadow="hover" class="lvw-card">
                  <div v-for="c in d.columns.slice(0, 4)" :key="c.key" class="lvw-card__row">
                    <span class="lvw-muted">{{ c.label }}</span>
                    <span>{{ row[c.key] }}</span>
                  </div>
                </el-card>
              </el-col>
            </el-row>
          </template>

          <!-- ---------- 登录域 ---------- -->
          <template v-else-if="d.pattern === 'login'">
            <el-card size="small" style="max-width: 360px">
              <el-form label-width="72px">
                <el-form-item v-for="f in formFields" :key="f.key" :label="f.label">
                  <el-input
                    v-model="form[f.key]"
                    type="password"
                    :placeholder="'请输入' + f.label"
                  />
                </el-form-item>
                <el-form-item>
                  <el-button type="primary" style="width: 100%" @click="submitForm">登录</el-button>
                </el-form-item>
              </el-form>
              <el-alert
                v-if="submitted"
                type="success"
                show-icon
                :closable="false"
                title="演示登录成功，未提交任何凭据"
              />
            </el-card>
          </template>

          <!-- ---------- 通用域 ---------- -->
          <template v-else>
            <el-table
              v-if="d.columns.length"
              :data="rows"
              border
              stripe
              size="small"
              class="lvw-table"
            >
              <el-table-column
                v-for="c in d.columns"
                :key="c.key"
                :prop="c.key"
                :label="c.label"
                min-width="120"
              />
            </el-table>
            <div v-if="d.actions.length" class="lvw-actions">
              <el-button v-for="a in d.actions" :key="a.label" size="small">
                {{ a.label }}
              </el-button>
              <p class="lvw-tip">
                动作来自源项目源码抽取，为脱敏演示，未连接真实服务。
              </p>
            </div>
            <div v-if="!d.columns.length && !d.actions.length" class="lvw-empty-domain">
              <p v-if="d.archive">
                源码档案：源项目中未构成独立业务页面的目录与文档已合并到这里，
                共 <b>{{ d.modules.length }}</b> 个模块、
                <b>{{ (d.aliases || []).length }}</b> 个来源；均为源码真实抽取。
              </p>
              <p v-else>
                本域由 <b>{{ d.modules.length }}</b> 个模块、
                <b>{{ d.files.length }}</b> 个源码文件构成；
                <template v-if="!d.modules.length && !d.files.length">
                  源项目页面存在，但源码定位不到或文件为空，界面如实标注，不编造内容。
                </template>
              </p>
            </div>
          </template>

      </div>
    </div>

    <!-- ============ 编辑对话框 ============ -->
    <el-dialog v-model="editVisible" title="编辑记录" width="480px">
      <el-form :model="editForm" label-width="110px">
        <el-form-item v-for="c in current?.columns || []" :key="c.key" :label="c.label">
          <el-input-number
            v-if="isNumColumn(c)"
            v-model="editForm[c.key]"
            :min="0"
            size="small"
          />
          <el-select v-else-if="isStatusColumn(c)" v-model="editForm[c.key]" size="small">
            <el-option v-for="o in current.options" :key="o" :label="o" :value="o" />
          </el-select>
          <el-input
            v-else-if="isLongColumn(c)"
            v-model="editForm[c.key]"
            type="textarea"
            :rows="2"
            :placeholder="'请输入' + c.label"
          />
          <el-input v-else v-model="editForm[c.key]" :placeholder="'请输入' + c.label" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="editVisible = false">取消</el-button>
        <el-button type="primary" @click="submitEdit">保存</el-button>
      </template>
    </el-dialog>

    <!-- ============ 新增对话框 ============ -->
    <el-dialog v-model="createVisible" title="新增记录" width="480px">
      <el-form :model="createForm" label-width="110px">
        <el-form-item v-for="c in current?.columns || []" :key="c.key" :label="c.label">
          <el-input-number
            v-if="isNumColumn(c)"
            v-model="createForm[c.key]"
            :min="0"
            size="small"
          />
          <el-select v-else-if="isStatusColumn(c)" v-model="createForm[c.key]" size="small">
            <el-option v-for="o in current.options" :key="o" :label="o" :value="o" />
          </el-select>
          <el-input
            v-else-if="isLongColumn(c)"
            v-model="createForm[c.key]"
            type="textarea"
            :rows="2"
            :placeholder="'请输入' + c.label"
          />
          <el-input v-else v-model="createForm[c.key]" :placeholder="'请输入' + c.label" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="createVisible = false">取消</el-button>
        <el-button type="primary" @click="submitCreate">创建</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
/**
 * pages/legacy/${dir}/index.vue · ${project.name} 存量功能工作台
 * ===============================================================
 * 脱敏重实现自存量项目 ${project.name}（${project.stack.join(' / ')}）。
 *
 * 体例与 React 主站存量工作台一致：
 *   页头 → KPI → **业务域顶部 tabbar** → 每张表可筛选、可增删改。
 * 差别只在数据来源：域与列由语义规格抽取器从真实源码解析而来。
 *
 * 内容层（src/data/legacy/${project.slug}.js）只放数据，
 * 本页只负责渲染与交互——筛选真的收敛、增删改真的改列表。
 *
 * ⚠ 数据全部脱敏（示例中心 / 示例用户 A / 正常 / 待处理…）。
 */
import { computed, reactive, ref, watch } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus, Refresh, RefreshLeft, Search } from '@element-plus/icons-vue'
import { useRoute } from 'vue-router'
import LegacyPageNav from '../../../components/legacy-page-nav.vue'
import LegacyPageProto from '../../../components/legacy-page-proto.vue'
import ColorIcon from '../../../components/color-icon.vue'
import { titleOf } from '../../../lib/projectCode.js'
import {
  ${P}_DOMAINS,
  ${P}_PROJECT,
} from '../../../data/legacy/${project.slug}.js'

const PROJECT = ${P}_PROJECT
const DOMAINS = ${P}_DOMAINS

/* ---------------- 选区 ---------------- */
/**
 * 业务域定位：模块总览页会带 ?domain=<业务域> 跳过来，
 * 进来就直接落在那个域的 Tab 上。域 key 形如 <projectId>::<业务域>。
 */
const route = useRoute()
/* 模块总览传源码目录末段；同类归并后的原域名在 aliases 里，两种都要认 */
function findDomainByParam(param) {
  if (!param) return null
  const leaf = (s) => String(s || '').split('/').filter(Boolean).pop() || ''
  return (
    DOMAINS.find(
      (d) =>
        d.key.endsWith('::' + param) ||
        d.label === param ||
        leaf(d.name) === param ||
        leaf(d.page?.dir) === param ||
        (d.aliases || []).some(
          (a) => a.label === param || leaf(a.name) === param || leaf(a.dir) === param,
        ),
    ) || null
  )
}
function pickInitialDomain() {
  const param = route.query.domain
  const hit = findDomainByParam(typeof param === 'string' ? param : '')
  if (hit) return hit.key
  return DOMAINS[0]?.key || null
}
const activeKey = ref(pickInitialDomain())
const current = computed(() => DOMAINS.find((d) => d.key === activeKey.value) || null)
/* 模板里仍用 d 引用当前域：顶部 tabbar 只负责选 key，域内容只渲染选中项，
   与原先 el-tab-pane 的懒加载口径一致，长列表不会一次铺开所有表。 */
const d = computed(() => current.value)

/**
 * tabbar 选项：域名 + 模块数角标。
 * 域最多近百个，滚动 / 吸顶 / 选中滚进视野由 LegacyPageNav 统一负责。
 */
const navOptions = computed(() =>
  DOMAINS.map((item) => ({
    value: item.key,
    label: item.label,
    count: item.modules.length,
  })),
)

/* ---------------- KPI ---------------- */
const kpiList = computed(() => [
  { label: '业务域', value: DOMAINS.length },
  { label: '功能模块', value: DOMAINS.reduce((s, d) => s + d.modules.length, 0) },
  { label: '表格类域', value: DOMAINS.filter((d) => d.pattern === 'table-list').length },
  { label: '表单类域', value: DOMAINS.filter((d) => d.pattern === 'form-editor').length },
])

/* ---------------- 表格态 ---------------- */
const rows = ref([])
const keyword = ref('')
const statusFilter = ref(null)
const page = ref(1)
const pageSize = ref(10)

/* 切换域时重置表格态 */
watch(
  current,
  (d) => {
    rows.value = d ? structuredClone(d.rows) : []
    keyword.value = ''
    statusFilter.value = null
    page.value = 1
  },
  { immediate: true },
)

/** 状态列 */
function statusCol() {
  const cols = current.value?.columns || []
  return cols.find((c) => isStatus(c)) || null
}

const statusOptions = computed(() => {
  const col = statusCol()
  if (!col) return []
  return [...new Set(rows.value.map((r) => String(r[col.key] ?? '')))].filter(Boolean)
})

const filteredRows = computed(() => {
  const kw = keyword.value.trim().toLowerCase()
  const col = statusCol()
  return rows.value.filter((r) => {
    if (col && statusFilter.value && String(r[col.key] ?? '') !== statusFilter.value) return false
    if (!kw) return true
    return (current.value?.columns || []).some((c) =>
      String(r[c.key] ?? '').toLowerCase().includes(kw),
    )
  })
})

const pagedRows = computed(() => {
  const start = (page.value - 1) * pageSize.value
  return filteredRows.value.slice(start, start + pageSize.value)
})

/* 查询按钮：筛选本身是响应式 computed（输入即生效），这里给明确反馈，
   不再只做「page=1」这个用户看不见的空操作。 */
function applyFilter() {
  page.value = 1
  ElMessage.info('筛选命中 ' + filteredRows.value.length + ' / ' + rows.value.length + ' 条')
}
function resetFilter() {
  keyword.value = ''
  statusFilter.value = null
  page.value = 1
}

function resetAll() {
  rows.value = current.value ? structuredClone(current.value.rows) : []
  resetFilter()
  ElMessage.success('已恢复到初始演示数据')
}

/** 与 React 侧同口径：从工作台直达主站的脱敏原始源码页。 */
function openSource() {
  const slug = PROJECT.slug || PROJECT.name
  window.open('/legacy/source/' + encodeURIComponent(slug), '_blank', 'noopener')
}

/* ---------------- 字段语义 ---------------- */
function isStatus(c) {
  return /status|state|状态|级别|等级/i.test((c.key || '') + ' ' + (c.label || ''))
}
function isNum(c) {
  return /count|num|qty|amount|price|value|score|total|数量|金额|评分|阈值/i.test(
    (c.key || '') + ' ' + (c.label || ''),
  )
}
function isLongText(c) {
  return /remark|note|comment|desc|备注|说明|描述/i.test(c.label || '')
}
function statusType(text) {
  const t = String(text || '')
  if (/正常|启用|在线|成功|完成/.test(t)) return 'success'
  if (/待|等待|处理中|进行/.test(t)) return 'warning'
  if (/异常|失败|离线|错误/.test(t)) return 'danger'
  return 'info'
}

/** 列语义：数值字段用数字输入，避免文本控件接受任意字符。 */
function isNumColumn(c) {
  return /金额|价格|数量|次数|price|count|qty|num/i.test(String(c.label) + ' ' + String(c.key))
}

/** 列语义：状态字段用枚举下拉，候选来自源项目 enum。 */
function isStatusColumn(c) {
  return /状态|阶段|status|state|stage/i.test(String(c.label) + ' ' + String(c.key))
}

/** 列语义：长文本字段用多行输入。 */
function isLongColumn(c) {
  return /描述|说明|备注|地址|详情|desc|remark|address/i.test(String(c.label) + ' ' + String(c.key))
}

/* ---------------- 编辑 / 删除 / 新增 ---------------- */
const editVisible = ref(false)
const editForm = reactive({})
const editTarget = ref(null)

function openEdit(row) {
  editTarget.value = row
  Object.keys(editForm).forEach((k) => delete editForm[k])
  Object.assign(editForm, row)
  editVisible.value = true
}

function submitEdit() {
  const idx = rows.value.findIndex((r) => r.__id === editTarget.value?.__id)
  if (idx >= 0) {
    rows.value[idx] = { ...rows.value[idx], ...editForm }
  }
  editVisible.value = false
  ElMessage.success('记录已保存')
}

function removeRow(row) {
  ElMessageBox.confirm('确认删除该记录？该操作在演示中不可撤销。', '删除确认', {
    type: 'warning',
    confirmButtonText: '确认删除',
    cancelButtonText: '取消',
  })
    .then(() => {
      rows.value = rows.value.filter((r) => r.__id !== row.__id)
      ElMessage.success('记录已删除')
    })
    .catch(() => {})
}

const createVisible = ref(false)
const createForm = reactive({})

function openCreate() {
  Object.keys(createForm).forEach((k) => delete createForm[k])
  createVisible.value = true
}

function submitCreate() {
  const row = { __id: current.value?.key + '#new-' + (rows.value.length + 1) }
  for (const c of current.value?.columns || []) row[c.key] = createForm[c.key]
  rows.value.unshift(row)
  createVisible.value = false
  page.value = 1
  ElMessage.success('已新增一条记录')
}

/* ---------------- 表单态 ---------------- */
const formFields = computed(() => {
  const d = current.value
  if (!d) return []
  return d.fields.length ? d.fields : d.filters
})

const form = reactive({})
const submitted = ref(null)
const switches = reactive({})

watch(
  formFields,
  (fs) => {
    Object.keys(form).forEach((k) => delete form[k])
    for (const f of fs) form[f.key] = ''
    submitted.value = null
  },
  { immediate: true },
)

const rules = computed(() => {
  const out = {}
  for (const f of formFields.value) {
    out[f.key] = [{ required: true, message: '请填写' + f.label, trigger: 'blur' }]
  }
  return out
})

function submitForm() {
  const payload = {}
  for (const f of formFields.value) payload[f.key] = form[f.key]
  submitted.value = payload
  ElMessage.success('已提交（脱敏演示，未连接真实服务）')
}

function resetForm() {
  for (const f of formFields.value) form[f.key] = ''
  submitted.value = null
}

/* ---------------- 看板 / 图表 ---------------- */
const metricList = computed(() => {
  const d = current.value
  if (!d) return []
  if (d.metrics.length) {
    return d.metrics.map((m, i) => ({ label: m.label, value: 10 + ((i * 37) % 90) }))
  }
  /* ⚠ 12/01 去重：删掉兜底 KPI 里的「可执行动作」（React 同口径） */
  return [
    { label: '记录总数', value: d.rows.length },
    { label: '字段数', value: d.columns.length },
    { label: '源码文件', value: d.files.length },
  ]
})

const series = computed(() => {
  const d = current.value
  if (!d || !d.columns.length) return []
  const col = d.columns[0]
  const buckets = new Map()
  for (const row of d.rows) {
    const key = String(row[col.key] ?? '')
    buckets.set(key, (buckets.get(key) || 0) + 1)
  }
  const out = [...buckets.entries()].map(([label, value]) => ({ label, value }))
  let i = 0
  while (out.length < 6 && d.rows.length) {
    out.push({ label: '序列 ' + (i + 1), value: 1 + ((i * 29) % 70) })
    i += 1
  }
  return out.slice(0, 10)
})

const seriesMax = computed(() => Math.max(...series.value.map((s) => s.value), 1))

function barHeight(v) {
  return Math.round((v / seriesMax.value) * 100) + '%'
}
</script>

<style lang="scss" src="./index.scss" scoped></style>
`
}

function renderStyleFile(project, dir) {
  return `/**
 * pages/legacy/${dir}/index.scss
 * ===============================================================
 * ${project.name} 存量功能工作台的样式。
 * 布局：页头 + KPI + 业务域顶部 tabbar + 域内容。
 */

.lvw-page {
  /* 与手工精修页（VehicleConfig / DealerWorkbench）、其它 Vue 页面同口径：
     根容器自带内边距。App.vue 的 .app-view 刻意 padding: 0，
     不能在那里统一加，否则会和这些页面的自身 padding 叠加成双倍留白。 */
  padding: 28px 36px 40px;
  max-width: 100%;
  min-width: 0;

  @media (max-width: 720px) {
    padding: 18px 16px 28px;
  }

  .lvw-head {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 16px;
    flex-wrap: wrap;
    margin-bottom: 12px;
  }

  .lvw-head__sub {
    margin: 4px 0 0;
    font-size: 13px;
    color: var(--c-text-weak, #999);
    max-width: 760px;
  }

  .lvw-head__meta {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 6px;
    min-width: 0;
    margin: 8px 0 0;
  }

  .lvw-empty-domain {
    padding: 8px 12px;
    min-width: 0;
    color: var(--c-text-weak, #999);
    font-size: 13px;
  }

  .lvw-step-click {
    cursor: pointer;
  }

  .lvw-kpi {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
    gap: 10px;
    margin-bottom: 12px;
  }

  .lvw-kpi__item {
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding: 10px 12px;
    border: 1px solid var(--c-border, #f0f0f0);
    border-radius: 8px;
    background: var(--c-surface, #fff);
  }

  .lvw-kpi__num {
    font-size: 20px;
    font-weight: 600;
    color: var(--c-primary, #1677ff);
  }

  .lvw-kpi__label {
    font-size: 12px;
    color: var(--c-text-weak, #999);
  }

  .lvw-body {
    display: grid;
    grid-template-columns: 250px minmax(0, 1fr);
    gap: 12px;
    align-items: start;
  }

  .lvw-side {
    border: 1px solid var(--c-border, #f0f0f0);
    border-radius: 8px;
    padding: 10px 12px;
    background: var(--c-surface, #fff);
    max-height: 66vh;
    overflow: auto;
  }

  .lvw-side__head {
    display: flex;
    align-items: center;
    gap: 6px;
    padding-bottom: 8px;
    margin-bottom: 6px;
    border-bottom: 1px solid var(--c-border, #f0f0f0);
    font-weight: 500;

    em {
      margin-left: auto;
      font-style: normal;
      color: var(--c-text-weak, #999);
      font-size: 12px;
    }
  }

  .lvw-tree-node__badge {
    margin-left: 6px;
    padding: 0 5px;
    border-radius: 8px;
    background: var(--c-primary-soft, #e6f4ff);
    color: var(--c-primary, #1677ff);
    font-size: 11px;
  }

  .lvw-main {
    border: 1px solid var(--c-border, #f0f0f0);
    border-radius: 8px;
    padding: 12px 14px;
    background: var(--c-surface, #fff);
    min-width: 0;
  }

  /* 业务域顶部 tabbar：横滑轨道 / sticky / 选中高亮全在 LegacyPageNav 里。
     这里只保证外层不撑破页面：域内长表格必须能横向滚动而不是裁掉。 */
  .lvw-domain-outer {
    margin-top: 12px;
    min-width: 0;
  }

  .lvw-domain {
    min-width: 0;
  }

  .lvw-main__head {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 10px;
    padding-bottom: 8px;
    border-bottom: 1px solid var(--c-border, #f0f0f0);
    font-size: 13px;
  }

  .lvw-muted {
    color: var(--c-text-weak, #999);
    font-size: 12px;
  }

  .lvw-filter {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
    margin-bottom: 10px;
  }

  .lvw-filter__kw {
    width: 210px;
  }

  .lvw-filter__sel {
    width: 150px;
  }

  .lvw-filter__count {
    font-size: 12px;
    color: var(--c-text-weak, #999);
  }

  .lvw-pager {
    margin-top: 10px;
    justify-content: flex-end;
  }

  .lvw-tip {
    margin: 0 0 10px;
    font-size: 12px;
    color: var(--c-text-weak, #999);
  }

  .lvw-dash {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
    gap: 10px;
    margin-bottom: 12px;
  }

  .lvw-dash__item {
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding: 10px 12px;
    border: 1px solid var(--c-border, #f0f0f0);
    border-radius: 8px;
  }

  .lvw-dash__num {
    font-size: 18px;
    font-weight: 600;
    color: var(--c-primary, #1677ff);
  }

  .lvw-dash__label {
    font-size: 12px;
    color: var(--c-text-weak, #999);
  }

  .lvw-chart {
    display: flex;
    align-items: flex-end;
    gap: 12px;
    height: 220px;
    padding: 8px 4px 0;
    border-bottom: 1px solid var(--c-border, #f0f0f0);
  }

  .lvw-chart__col {
    display: flex;
    flex-direction: column;
    align-items: center;
    flex: 1;
    min-width: 0;
    height: 100%;
  }

  .lvw-chart__bar-wrap {
    flex: 1;
    width: 100%;
    display: flex;
    align-items: flex-end;
    justify-content: center;
  }

  .lvw-chart__bar {
    width: 60%;
    max-width: 44px;
    min-height: 4px;
    border-radius: 3px 3px 0 0;
    background: linear-gradient(180deg, var(--c-primary, #1677ff) 0%, var(--c-primary-soft, #4096ff) 100%);
    transition: height 0.25s ease;
  }

  .lvw-chart__value {
    font-size: 12px;
    color: var(--c-text-weak, #999);
    margin-top: 4px;
  }

  .lvw-chart__label {
    font-size: 11px;
    color: var(--c-text-weak, #999);
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .lvw-settings__row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 8px 0;
    border-bottom: 1px solid var(--c-border, #f0f0f0);
    font-size: 13px;
  }

  .lvw-card__row {
    display: flex;
    justify-content: space-between;
    gap: 8px;
    font-size: 13px;
    padding: 2px 0;
  }

  .lvw-actions {
    margin-top: 12px;
  }


}

@media (max-width: 900px) {
  .lvw-page .lvw-body {
    grid-template-columns: minmax(0, 1fr);
  }

  .lvw-page .lvw-side {
    max-height: none;
  }
}
`
}

/* ---------------- 主流程 ---------------- */

function main() {
  const slugById = new Map(MANIFEST.map((m) => [m.id, m.slug]))
  for (const p of PROJECTS) {
    if (!p.slug) p.slug = slugById.get(p.id) || p.id
  }

  /* 只处理 Vue 侧项目 */
  const targets = PROJECTS.filter((p) => p.host === 'vue')
  const filtered = ONLY
    ? targets.filter((p) => p.slug === ONLY)
    : targets.filter((p) => !HANDCRAFTED.has(p.slug))

  fs.mkdirSync(OUT_DATA_DIR, { recursive: true })
  fs.mkdirSync(OUT_PAGE_DIR, { recursive: true })

  let features = 0
  const index = []

  for (const project of filtered) {
    /* 按业务域聚合：同父目录的模块合成一个域 */
    /* 与 React 侧同一套同类项归并规则（公共真源：legacy-domain-families.mjs） */
    /* 与 React 侧同口径：无真实界面内容的域收敛为 1 个「源码档案」Tab */
    const domainList = collapseArchiveDomains(
      mergeDomainFamilies(
        toDomains(project, [...project.modules, ...project.backendModules]),
      ),
    )

    /* 没有任何结构化信息的项目也要有页面——否则菜单里是打不开的空白 */
    if (!domainList.length) {
      const fallback = fallbackDomain(project)
      if (fallback) domainList.push(fallback)
    }
    if (!domainList.length) continue

    const dir = dirNameWithSlug(project)
    const pageDir = path.join(OUT_PAGE_DIR, dir)

    if (!DRY) {
      fs.mkdirSync(pageDir, { recursive: true })
      fs.writeFileSync(path.join(OUT_DATA_DIR, `${project.slug}.js`), renderDataFile(project, domainList), 'utf8')
      fs.writeFileSync(path.join(pageDir, 'index.vue'), renderPageFile(project, dir), 'utf8')
      fs.writeFileSync(path.join(pageDir, 'index.scss'), renderStyleFile(project, dir), 'utf8')
    }

    features += domainList.length
    index.push({
      slug: project.slug,
      dir,
      name: project.name,
      route: routeSlug(project.slug),
      features: domainList.length,
      handmade: false,
      title: titleOf(project),
    })
    process.stdout.write(`${project.name} → ${domainList.length} 个业务域\n`)
  }

  console.log(`\n生成 ${index.length * 3} 个文件（${index.length} 个项目 / ${features} 个功能）${DRY ? '（dry-run）' : ''}`)

  if (!DRY) {
    /* 路由注册表：给 router.js 消费。
       手工精修过的页面也一并登记——它们不进生成流程，但要在菜单里出现。 */
    const HANDCRAFTED_PAGES = [...HANDCRAFTED_VUE_SLUGS].map((slug) => ({
      slug,
      dir: HANDCRAFTED_VUE_DIRS[slug],
      name: slug,
      route: HANDCRAFTED_VUE_ROUTES[slug],
      features: null,
      handmade: true,
      title: HANDCRAFTED_VUE_TITLES[slug],
    }))
    /* 两个不同项目共用 name=saic-backend，菜单里会出现两条完全一样的入口。
       同名项用 hostRoute 后缀区分，用户才能分辨进的是哪个库的项目。 */
    const allPages = [...index, ...HANDCRAFTED_PAGES]
    const nameCount = new Map()
    for (const item of allPages) nameCount.set(item.name, (nameCount.get(item.name) || 0) + 1)
    for (const item of allPages) {
      if (nameCount.get(item.name) > 1) item.title = `${item.name}（${item.route}）`
    }
    const lines = []
    lines.push('/**')
    lines.push(' * pages/legacy/registry.js · 存量项目功能页注册表（生成物，勿手改）')
    lines.push(' * ===============================================================')
    lines.push(' * 项目 slug → 页面目录 / 路由路径 / 菜单标题，供 router.js 生成路由与菜单。')
    lines.push(' *')
    lines.push(' * handmade=true 的条目是手工精修页（不参与自动生成，但要在菜单里出现）。')
    lines.push(' *')
    lines.push(' * ⚠ 由 scripts/legacy-port-vue.mjs 生成；新增项目请重跑生成器。')
    lines.push(' */')
    lines.push('export const LEGACY_PROJECTS = ' + JSON.stringify([...HANDCRAFTED_PAGES, ...index], null, 2))
    lines.push('')
    lines.push('/**')
    lines.push(' * 路由定义：path / name / 组件懒加载 / 菜单标题。')
    lines.push(' *')
    lines.push(' * ⚠ 组件路径必须是**字面量**：写成「按目录变量拼出来的 import 路径」')
    lines.push(' *   这类变量路径的话，Vite 在打包时无法静态分析，chunk 拆不出来，')
    lines.push(' *   生产构建会直接报错。所以这里把每条路由的 import 写成字面量。')
    lines.push(' *')
    lines.push(' * ⚠ 相对路径是相对本文件（src/pages/legacy/registry.js）算的，')
    lines.push(' *   所以页面目录要写 `../legacy/<Dir>/index.vue`。')
    lines.push(' */')
    lines.push('export const LEGACY_ROUTES = [')
    for (const item of [...HANDCRAFTED_PAGES, ...index]) {
      /* 手工精修页的路由已在 router.js 里写死，不重复登记 */
      if (item.handmade) continue
      lines.push('  {')
      lines.push(`    path: '/legacy/${item.route}',`)
      lines.push(`    name: 'legacy-${item.route}',`)
      lines.push(`    component: () => import('../legacy/${item.dir}/index.vue'),`)
      lines.push(`    meta: { title: ${JSON.stringify(item.title)}, group: '存量移植' },`)
      lines.push('  },')
    }
    lines.push(']')
    lines.push('')
    lines.push('export default LEGACY_PROJECTS')
    lines.push('')
    fs.writeFileSync(path.join(OUT_PAGE_DIR, 'registry.js'), lines.join('\n'), 'utf8')
    console.log(`注册表：micro-apps/vue-app/src/pages/legacy/registry.js（${index.length + HANDCRAFTED_PAGES.length} 项）`)
  }
}

main()
