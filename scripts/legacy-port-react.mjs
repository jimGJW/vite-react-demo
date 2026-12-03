#!/usr/bin/env node
/**
 * legacy-port-react.mjs · 存量项目功能移植生成器（React 侧）
 * ===============================================================
 * 把扫描器 + 语义规格抽取器的产物，转成主站里**可交互**的功能页：
 *
 *   src/data/legacy/<slug>.js       内容层：该项目的业务数据（确定性、已脱敏）
 *   src/pages/legacy/<Name>/index.jsx 页面层：按规格渲染真界面（筛选 / 增删改 / 状态流转）
 *   src/pages/legacy/<Name>/index.scss
 *
 * 为什么用生成器而不是手写：
 *   React 侧有 58 个项目、上千个功能模块，手写不可能覆盖完；
 *   但「每个项目的每个功能都有一张真表格」正是用户的诉求。
 *   生成器把「语义规格 → 可交互界面」这一步自动化，
 *   产出物是**确定性的**（同规格必得同界面），可重跑、可 diff。
 *
 * 关键约定（与 Vue 侧体例对齐）：
 *   - 内容层与页面层分离：数据在 src/data/legacy/，界面在 src/pages/legacy/；
 *   - 数据全部是脱敏的通用示例（示例中心 / 示例用户 A / 正常 / 待处理…），
 *     不含任何真实客户名、内部域名、人名、凭据；
 *   - 每个功能按抽取到的 UI 形态选对应渲染器（表格 / 表单 / 看板 / 图表…）；
 *   - 交互是真的：筛选会收敛、增删改会改列表、状态机能推进。
 *
 * 用法：node scripts/legacy-port-react.mjs [--only <slug>] [--dry]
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

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const PROJECT_ROOT = path.resolve(__dirname, '..')

const OUT_DATA_DIR = path.join(PROJECT_ROOT, 'src/data/legacy')
const OUT_PAGE_DIR = path.join(PROJECT_ROOT, 'src/pages/legacy')

/* ---------------- 命令行参数 ---------------- */
const args = process.argv.slice(2)
const onlyIdx = args.indexOf('--only')
const ONLY = onlyIdx >= 0 ? args[onlyIdx + 1] : null
const DRY = args.includes('--dry')

/* ---------------- 名称工具 ---------------- */

/** 项目名 → React 组件名（PascalCase，中文保留） */
function componentName(name) {
  const cleaned = name.replace(/[^a-zA-Z0-9一-龥]+/g, ' ')
  const pascal = cleaned
    .split(' ')
    .filter(Boolean)
    .map((w) => (/^[a-zA-Z0-9]/.test(w) ? w[0].toUpperCase() + w.slice(1) : w))
    .join('')
  return pascal
}

/**
 * 项目名 → 组件名（带 Workbench 后缀）。
 *
 * ⚠ 组件名必须以 ASCII 大写字母开头，否则 react-hooks 规则不认它是组件
 *   （中文项目名「个人项目基本框架」就没有 ASCII 首字母）。
 *   后缀是英文，所以判断「加完后缀之后」的首字符。
 */
function workbenchName(name) {
  const base = componentName(name)
  const full = `${base}Workbench`
  if (!/^[A-Z]/.test(full)) return `Legacy${full}`
  return full
}

/** 项目名 → 目录名（slug 的 Pascal 形态） */
function dirName(name) {
  const c = componentName(name)
  return c || 'LegacyProject'
}

/**
 * 目录名（带来源消歧）。
 *
 * ⚠ 同一份源码在素材库里有两份副本时（Volks 的 dcop），项目名相同但 slug 不同。
 *   目录名必须跟着 slug 走，否则两个项目会写进同一个目录、互相覆盖。
 */
function dirNameWithSlug(project) {
  const base = dirName(project.name)
  const slugTail = String(project.slug || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
  const nameTail = String(project.name || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
  if (!slugTail.startsWith(nameTail)) {
    const extra = slugTail.charAt(0).toUpperCase() + slugTail.slice(1)
    return `${base}${extra}`
  }
  const suffix = slugTail.slice(nameTail.length).replace(/^-+|-+$/g, '')
  return suffix ? `${base}${suffix.charAt(0).toUpperCase()}${suffix.slice(1)}` : base
}

/** 项目名 → 内容层里的常量名前缀 */
function constPrefix(name) {
  /* ⚠ 必须只保留字母数字：项目名里可能有空格 / 连字符 / 中文，
     直接 replace 会把它们混进标识符，生成出 BACKPROGRAM9m 这种非法名字。 */
  const c = componentName(name).replace(/[^a-zA-Z0-9]/g, '')
  return c ? c.toUpperCase() : 'LEGACY'
}

/* ---------------- 脱敏示例数据（内容层生成） ---------------- */

/**
 * 通用示例池：全部是中性占位，不含真实标识。
 * 刻意与 render.js 的取值池同源，避免两边口径漂移。
 */
const STATUS_POOL = [
  { v: '正常', tone: 'success' },
  { v: '待处理', tone: 'warning' },
  { v: '已离线', tone: 'default' },
  { v: '异常', tone: 'danger' },
]

const ORG_POOL = ['示例中心', '示例分中心', '示例区域中心']
const PERSON_POOL = ['示例用户 A', '示例用户 B', '示例用户 C']

/** FNV-1a 哈希（同种子同结果） */
function hash(str) {
  let h = 0x811c9dc5
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 0x01000193) >>> 0
  }
  return h >>> 0
}

/** 确定性取值 */
function pick(pool, seed) {
  return pool[hash(seed) % pool.length]
}

/* ---------------- 规格 → 业务域 ---------------- */

/**
 * 把模块按「业务域」聚合。
 *
 * 为什么按域聚合而不是按功能罗列：
 *   手工精修过的 VehicleConfig（车型配置中心）的结构是
 *   **车型 / 颜色 / 选装 / 参数** 四个 Tab，每个 Tab 是一张能筛选、
 *   能增删改的完整表——这才是「功能模块」在界面上的真实形态。
 *   若把项目里的模块平铺成一条条功能列表，界面就退化成清单，
 *   与「仿造存量移植模块」的要求不符。
 *
 * 域的判定：取模块路径的**父目录**（src/pages/AlarmCenter → AlarmCenter）。
 *   同父目录的模块归为一个域；顶层模块单独成域。
 *
 * @param {object} project 项目对象
 * @param {object[]} mods 模块数组
 * @returns {object[]} 业务域数组
 */
/**
 * 目录名归一化：用于「模块目录 ↔ 页面目录」的同级匹配。
 *
 * 存量项目里同一个页面的模块目录与路由页目录常常差一个字符：
 *   路由页 CarList  ↔  模块目录 CarLists
 *   路由页 ProductList ↔ 模块目录 product_list
 * 所以比较时：去下划线 / 短横、去大小写、**去尾部 s**（单复数不敏感）。
 *
 * ⚠ 去尾部 s 会把 'Address' 与 'Addres' 判等，但那只在**同父目录**下
 *   比较，而同父目录下的目录名本就一一对应，误判风险极低。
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
 * 取项目的页面清单。
 *
 * ⚠ 必须按**全局唯一键**（素材库::库内相对目录）关联，不能按 name：
 *   - 多个不同项目共用同一个 package.json name（hc-apm-ec / ant-design-pro /
 *     hc-dashboard 各有好几份）；
 *   - 同一个 name 还可能同时存在于两个素材库（SVW-WEB 与 e-commerce-wap
 *     的 package.json name 都是 "e-commerce-wap"）。
 *   按 name 取会拿到「规模小的那一份」，页面匹配率直接掉到个位数。
 *
 * @param {object} project 项目对象
 * @returns {Array<object>} 页面数组
 */
function projectPagesOf(project) {
  const key = `${project.source}::${project.sourcePath}`
  const hit = LEGACY_PAGE_BY_KEY.get(key)
  if (hit) return hit.pages
  /* 兜底：扫描器与页面生成器若源根配置不一致，退回目录名匹配 */
  const byDir = LEGACY_PAGES.find((p) => p.dirName === project.sourcePath)
  return byDir ? byDir.pages : []
}

/**
 * 业务域划分：**优先按真实页面**。
 *
 * 旧做法是按「目录父级」分域，结果 e-commerce-wap 这类项目被抽成
 * app / index.js / internals / Menu …… —— 全是目录碎片，
 * 一个 67 页面的电商项目在界面上只剩几个看不出所以然的域。
 *
 * 现在优先用 pages.js 解析出的**真实页面**（来自源项目路由表）：
 *   路由 /item-list/:name/:id → 页面 productlist → 目录 app/containers/ProductLists
 * 一个页面 = 一个业务域，域里装这个页面的模块。
 *
 * 页面没覆盖到的模块，才退回旧的「目录父级」分域（兜底，不是主力）。
 *
 * @param {object} project 项目对象
 * @param {object[]} mods 模块数组
 * @returns {object[]} 业务域数组
 */
function toDomains(project, mods) {
  /* ---- 第一步：建立「模块目录 → 页面」的索引 ---- */
  const pageOfDir = new Map()
  const projectPages = projectPagesOf(project)

  /* 页面目录 → 页面 */
  for (const pg of projectPages) {
    if (!pg.dir) continue
    /* 目录前缀匹配：模块目录 app/containers/ProductLists/index.js
       属于页面目录 app/containers/ProductLists */
    pageOfDir.set(pg.dir, pg)
  }

  const groups = new Map()
  const usedModules = new Set()

  /* ---- 第二步：模块归入页面域 ----
     匹配三级：
       1. 目录完全相等 / 最长前缀命中（模块在页面目录内部）
       2. 目录名相等（大小写与下划线差异）
       3. 目录名单复数差异（CarList ↔ CarLists）—— 存量项目里很常见
     三级都找不到，才落到「目录父级」兜底分域。 */
  for (const mod of mods) {
    const dir = String(mod.dir || '')
    if (!dir) continue

    /* 1. 最长前缀匹配（目录越具体越优先） */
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
        /* 同名目录取更长的（更具体的路径优先） */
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

  /* ---- 第四步：把页面元信息（路径 / 语义原型）挂到域上 ---- */
  const pageMeta = new Map()
  for (const pg of projectPages) {
    pageMeta.set(pg.dir || pg.name, pg)
  }

  const domains = []
  for (const [domainKey, groupMods] of groups) {
    const specs = groupMods.map((mod) => ({ mod, spec: extractSpec(mod) }))

    /* 域的形态：取组内出现最多的形态（众数） */
    const patternCount = new Map()
    for (const { spec } of specs) {
      patternCount.set(spec.pattern, (patternCount.get(spec.pattern) || 0) + 1)
    }
    let pattern = 'unknown'
    let best = 0
    for (const [p, c] of patternCount) {
      if (c > best) { best = c; pattern = p }
    }

    /* 域的列：取组内列最多的那个模块的列 */
    let columns = []
    let columnOwner = null
    for (const { mod, spec } of specs) {
      if (spec.columns.length > columns.length) {
        columns = spec.columns
        columnOwner = mod
      }
    }

    /* 域的表单项：合并组内字段（同 key 只留一次） */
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

    /* 域的动作：合并组内动作（按 label 去重） */
    const actionSeen = new Set()
    const actions = []
    for (const { spec } of specs) {
      for (const a of spec.actions) {
        if (actionSeen.has(a.label)) continue
        actionSeen.add(a.label)
        actions.push(a)
      }
    }

    /* 域的枚举候选 / KPI 指标：合并 */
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

    /* 域的数据行：取列最多的模块的行 */
    const rowOwner = columnOwner || groupMods[0]
    const rows = buildRows(columns, options, `${project.id}::${rowOwner.dir}`)

    /* 域级代码档案：把组内模块的档案合并去重。
       表格型页面看「列 / 字段」，小组件与目录型页面看这份档案——
       两条路都不空，全库不再出现「只有一句空白提示」的域。 */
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

    /* 域涉及的文件清单（模块目录下的真实文件） */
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
       有 page 的域 = 「仿造出来的真实页面」；
       没有的域是兜底归组（目录碎片），界面上要如实区分。 */
    const pg = pageMeta.get(domainKey) || null

    /* 页面语义内容：源项目自己的文案 / 状态模型 / 动作。
       有了它，原型渲染器画出来的才是**这个页面本来的样子**
       （首页板块名、账户页指标名、订单页状态），而不是通用壳子。 */
    const pgContent = pg?.dir ? getPageContent(pg.dir) : null

    /* 语义原型二次判定：只用页面名判不准的（other），
       拿页面真实文案再判一次。
       AddAddress 的文案是「收货人 / 联系方式 / 详细地址 / 保存地址」——
       名字里没有 form，但它是货真价实的表单页。 */
    const finalKind = pg ? refineKind(pg.kind, pgContent) : 'other'

    domains.push({
      key: `${project.id}::${domainKey}`,
      label: pg ? pg.name : domainKey,
      name: domainKey,
      /* 页面信息：有真实页面的域带上 path / kind，界面据此渲染对应原型 */
      page: pg
        ? {
            path: pg.path,
            rawPath: pg.rawPath,
            name: pg.name,
            kind: finalKind,
            dir: pg.dir,
            from: pg.from,
            /* 页面真实语义内容（文案 / 状态模型 / 动作 / 枚举 / 子组件） */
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
      /* 域里包含哪些功能模块——页面头部要能说明这个域由哪些模块合成。
         第 3 轮：每条带上形态 / 置信度 / 源码文件等元信息，
         页面才能把「本域由哪几个模块构成」逐条摊开给用户看，
         而不只是拼一句模块名。
         第 4 轮：再带 profile（导出符号 / 依赖 / UI 组件 / props / 状态 / 接口 /
         目录文件清单）——小组件与目录类模块抽不出「列」，
         这份档案就是它们唯一且真实的信息来源，不带它这些域就��全空白。 */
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

  /* 域按列数降序（信息密度高的域排前面），同列数按名称排 */
  return domains.sort(
    (a, b) => b.columns.length - a.columns.length || a.label.localeCompare(b.label, 'zh-Hans-CN'),
  )
}

/**
 * 为单列生成一个脱敏示例值。
 *
 * 取值按字段语义走：状态列给状态词、时间列给日期、编号列给编号、
 * 人员列给示例用户、机构列给示例中心、数值列给数字——
 * 全部是中性占位，不含任何真实标识。
 *
 * @param {object} col 列定义
 * @param {string} seed 种子
 * @param {string[]} options 枚举候选
 * @returns {string} 示例值
 */
function cellValueFor(col, seed, options) {
  const t = `${col.key} ${col.label}`
  if (options.length) return pick(options, seed)
  if (/status|state|状态/i.test(t)) return pick(STATUS_POOL, seed).v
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

/* ---------------- 兜底域 ---------------- */

/**
 * 兜底域：项目没抽到任何结构化信息时，用模块清单与路由清单合成一张表。
 * （宁可给功能清单表，也不能给空白页。）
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
/* ---------------- 内容层文件生成 ---------------- */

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
  lines.push(' * ⚠ 本文件由 scripts/legacy-port-react.mjs 生成，勿手改；')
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

/* ---------------- 页面层文件生成 ---------------- */

/**
 * 生成一个项目的页面层文件（index.jsx）。
 *
 * 页面形态对齐手工精修的 VehicleConfig（车型配置中心）：
 *   页头（说明脱敏来源）+ KPI 区 + **按业务域分 Tab**，
 *   每个 Tab 是一张能关键字筛选、能按状态收敛、能编辑能删除的表。
 *
 * 与 VehicleConfig 的差别只在数据来源：这里的域与列由语义规格抽取器
 * 从真实源码解析而来，而不是手工枚举——但**界面体例完全一致**。
 *
 * @param {object} project 项目对象
 * @param {string} dir 页面目录名
 * @returns {string} 文件正文
 */
function renderPageFile(project, dir) {
  const P = constPrefix(project.name)
  const C = workbenchName(project.name)
  return `/**
 * pages/legacy/${dir}/index.jsx · ${project.name} 存量功能工作台
 * ===============================================================
 * 脱敏重实现自存量项目 ${project.name}（${project.stack.join(' / ')}）。
 *
 * 体例与手工精修的 VehicleConfig（车型配置中心）完全一致：
 *   页头 → KPI → **顶部业务域 Tabbar** → 每个域一张可筛选、可增删改的表。
 * 差别只在数据来源：域与列由语义规格抽取器从真实源码解析而来。
 *
 * ⚠ 统一用 PageNav（横向可滚动 tabbar）而不是 antd Tabs 左栏：
 *   95 个域的左侧 .ant-tabs-nav-list 会把布局撑破、页面只剩几个域；
 *   顶部 tabbar 走 PageNav 的 min-width:0 + overflow-x + wheelScroll 契约。
 *
 * 内容层（src/data/legacy/${project.slug}.js）只放数据，
 * 本页只负责渲染与交互——筛选真的收敛、增删改真的改列表。
 *
 * ⚠ 数据全部脱敏（示例中心 / 示例用户 A / 正常 / 待处理…）。
 * ⚠ 不做 i18n（用户 11/17 约定）：本页文案一律中文直给。
 */
import { useMemo, useState } from 'react'
import { Card, Empty, Space, Statistic, Tag, Typography } from 'antd'
import { ArrowLeftOutlined } from '@ant-design/icons'
import { Link, useSearchParams } from 'react-router-dom'
import ColorIcon from '@components/ColorIcon/index.jsx'
import PageNav from '@components/PageNav/index.jsx'
import { titleOf } from '@lib/legacy/index.js'
import {
  ${P}_DOMAINS,
  ${P}_PROJECT,
} from '@/data/legacy/${project.slug}.js'
import LegacyDomainView from '@components/LegacyDomainView/index.jsx'
import './index.scss'

const { Title, Paragraph, Text } = Typography

/* ?domain= 深链在同一 slug 内变化时（浏览器前进/后退、从模块总览再定位），
   组件不会重挂载，内部 state 会停在旧域。用 key 让内层按参数重建，
   既让 URL 与页面一致，也避开「effect 里 setState」的 hooks 规则。 */
export default function ${C}() {
  const [searchParams] = useSearchParams()
  const domainParam = searchParams.get('domain')
  return <${C}Workbench key={domainParam || ''} domainParam={domainParam} />
}

/** 模块总览传的是源码目录末段；同类归并后的原域名在 aliases 里，两边都要认 */
function ${C}findDomainByParam(param) {
  if (!param) return null
  const leaf = (s) => String(s || '').split('/').filter(Boolean).pop() || ''
  const matches = (d) =>
    d.key.endsWith('::' + param) ||
    d.label === param ||
    leaf(d.name) === param ||
    leaf(d.page?.dir) === param ||
    (d.aliases || []).some(
      (a) => a.label === param || leaf(a.name) === param || leaf(a.dir) === param,
    )
  return ${P}_DOMAINS.find(matches) || null
}

function ${C}Workbench({ domainParam }) {
  /* 业务域定位：模块总览页会带 ?domain=<源码目录> 跳过来，
     进来就直接落在那个域的 Tab 上，而不是第一个域。
     ⚠ 同类项归并后，被合并的原域名写在 aliases 里——它们也要能定位，
     否则「退款申请 / 退款列表」合成一个 Tab 后深链会失效。 */
  const [activeKey, setActiveKey] = useState(() => {
    const hit = ${C}findDomainByParam(domainParam)
    if (hit) return hit.key
    return ${P}_DOMAINS[0]?.key || null
  })

  const current = useMemo(
    () => ${P}_DOMAINS.find((d) => d.key === activeKey) || null,
    [activeKey],
  )

  /* KPI：数字全部来自内容层，不在页面里另算 */
  const stats = useMemo(
    () => [
      { title: '业务域', value: ${P}_DOMAINS.length },
      { title: '功能模块', value: ${P}_DOMAINS.reduce((s, d) => s + d.modules.length, 0) },
      { title: '表格类域', value: ${P}_DOMAINS.filter((d) => d.pattern === 'table-list').length },
      { title: '表单类域', value: ${P}_DOMAINS.filter((d) => d.pattern === 'form-editor').length },
    ],
    [],
  )

  /* 顶部 Tabbar：域标签 + 角标（模块数）。
     不再把 95 个域塞进 antd Tabs 左栏——那会让 .ant-tabs-nav-list 撑破布局；
     PageNav 横向轨道可滚、可滚轮横滑、选中项自动滚进视野。 */
  const navOptions = useMemo(
    () =>
      ${P}_DOMAINS.map((d) => ({
        value: d.key,
        label: (
          <span className="lw-tab">
            <span>{d.label}</span>
            {d.modules.length > 0 && <em>{d.modules.length}</em>}
          </span>
        ),
      })),
    [],
  )

  return (
    <div className="legacy-workbench">
      <div className="page-hero">
        <Link className="lw-back" to="/legacy/intro">
          <ArrowLeftOutlined /> 返回存量工作台
        </Link>
        <Title level={3} style={{ marginBottom: 4 }} title="加密代号（真实项目名不展示）">
          <ColorIcon name="FolderOpen" size={20} /> {titleOf(${P}_PROJECT)}
        </Title>
        <Paragraph type="secondary" style={{ marginBottom: 10 }}>
          {${P}_PROJECT.description || '脱敏重实现自存量项目，保留功能完整逻辑，数据全部为通用示例。'}
        </Paragraph>
        <Space size={[6, 8]} wrap>
          {${P}_PROJECT.stack.map((s) => (
            <Tag key={s} color="blue">{s}</Tag>
          ))}
          <Tag color="green">落地：React 主站</Tag>
          <Tag>来源：{${P}_PROJECT.sourceLabel}</Tag>
        </Space>
      </div>

      <div className="lw-stats">
        {stats.map((s) => (
          <Card size="small" className="lw-stat" key={s.title}>
            <Statistic title={s.title} value={s.value} />
          </Card>
        ))}
      </div>

      <PageNav
        label="业务域"
        options={navOptions}
        value={activeKey}
        onChange={setActiveKey}
        wheelScroll
        sticky
        className="lw-tabbar"
      />

      {current ? (
        <div className="lw-card-meta">
          <Space size={6} wrap>
            <Tag>{current.patternLabel}</Tag>
            <Tag color="blue">置信度 {Math.round((current.confidence || 0) * 100)}%</Tag>
            <Tag>列 {current.columns.length}</Tag>
            <Tag>字段 {current.fields.length}</Tag>
            <Text type="secondary" style={{ fontSize: 12 }}>
              {current.modules.length} 个模块：{current.modules.map((m) => m.label).join('、')}
            </Text>
            {current.aliases?.length > 0 && (
              <Text type="secondary" style={{ fontSize: 12 }}>
                同类归并：{current.aliases.map((a) => a.label || a.name).join('、')}
              </Text>
            )}
          </Space>
        </div>
      ) : null}

      <Card size="small" className="lw-card">
        {current ? (
          <LegacyDomainView domain={current} project={${P}_PROJECT} />
        ) : (
          <Empty description="该项目暂无可展示的业务域" />
        )}
      </Card>
    </div>
  )
}
`
}

function renderStyleFile(project, dir) {
  return `/**
 * pages/legacy/${dir}/index.scss
 * ===============================================================
 * ${project.name} 存量功能工作台的样式。
 * 布局：页头 → KPI → 顶部业务域 Tabbar → 业务域视图。
 *
 * 留白口径：主站唯一滚动容器 .app-main-scroll 已有 padding: var(--pad)
 * （桌面 28px / 1100px 16px / 640px 14px）。这里只补差值，
 * 让最终视觉留白与 Vue 子应用 .lvw-page 的 28/36/40 对齐，
 * 而不是把两层 padding 直接相加。
 * 响应式：720px 以下页头压缩、Tab 收窄、统计卡两列排布。
 */

.legacy-workbench {
  padding: 0 8px 12px;
  max-width: 100%;
  min-width: 0;

  /* 页头外观沿用全局 .page-hero（渐变色标 + 入场动效），
     这里只补最小宽度，避免长项目名把 flex 父项撑破。 */
  .page-hero {
    min-width: 0;
  }

  .lw-back {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 6px;
    font-size: 13px;
    color: var(--c-primary, #1677ff);

    &:hover { text-decoration: underline; }
  }

  .lw-stats {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 12px;
    margin-bottom: 16px;
    min-width: 0;
  }

  .lw-stat {
    min-width: 0;
    border-radius: 10px;
    background: var(--c-bg-soft, rgba(255, 255, 255, 0.72));
    transition: transform 0.16s ease, box-shadow 0.16s ease;

    &:hover {
      transform: translateY(-2px);
      box-shadow: var(--sh-sm);
    }
  }

  /* 顶部业务域 Tabbar：域可多达 121 个，横向滚动不撑破主容器。
     PageNav 已钉死 min-width:0 / overflow-x / 可见滚动条 / 滚轮横滑契约，
     这里只补页面级间距与长标签省略。

     ⚠ 双层 sticky 分层：Layout 在 .app-main-scroll 顶部还挂了一条 sticky 的
     工作台导航（.legacy-hub-nav，z-index:5 / top:0）。本页业务域 tabbar 同为
     sticky，若也停在 top:0 且层级相同，DOM 靠后的它会盖住「存量工作台」入口，
     长列表滚下去后用户就切不回其它模块了。故这里下移一个导航高度并降一层级：
     工作台导航保持最上层，业务域 tabbar 钉在它下方一层。 */
  .lw-tabbar {
    margin-bottom: 14px;

    &.is-sticky {
      top: 46px;
      z-index: 4;
    }

    .pg-navbar__item {
      min-width: 0;
      max-width: 240px;
      overflow: hidden;
      text-overflow: ellipsis;
    }
  }

  .lw-card-meta {
    display: flex;
    align-items: center;
    min-width: 0;
    min-height: 30px;
    margin-bottom: 12px;
  }

  .lw-card {
    border-radius: 10px;
    min-width: 0;
    /* 不再 overflow hidden：内部表格自带 scroll.x，
       外层裁切会让横向内容不可见且没有滚动条 */
    overflow: visible;
  }

  /* 域标签 + 模块数角标 */
  .lw-tab {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-width: 0;

    > span:first-child {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    em {
      flex: 0 0 auto;
      font-style: normal;
      padding: 0 5px;
      border-radius: 8px;
      background: var(--c-primary-soft, #e6f4ff);
      color: var(--c-primary, #1677ff);
      font-size: 11px;
    }
  }

  @media (max-width: 1100px) {
    padding: 12px 20px 24px;
  }

  @media (max-width: 720px) {
    padding: 14px 22px 26px;

    .page-hero {
      padding: 12px 14px;
    }

    .lw-stats {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 8px;
    }

    .lw-tabbar .pg-navbar__item {
      max-width: 180px;
    }

    .lw-card-meta {
      align-items: flex-start;
    }
  }
}

`
}

/* ---------------- 注册表生成 ---------------- */

/**
 * 生成 slug → 组件 的懒加载注册表。
 *
 * 为什么用注册表而不是 58 条 Route：
 *   58 条 Route 会把 58 个 chunk 的引用写死在 App.jsx 里，
 *   与项目既有的「loadXxx → lazy → allLoaders 预热」体例脱节；
 *   注册表把映射关系收敛到一处，路由侧只留一条 /legacy/:slug。
 *
 * @param {Array<object>} index 项目索引
 * @returns {string} 文件正文
 */
function renderRegistry(index) {
  const lines = []
  lines.push('/**')
  lines.push(' * pages/legacy/registry.js · 存量项目功能页注册表（生成物，勿手改）')
  lines.push(' * ===============================================================')
  lines.push(' * 把项目 slug 映射到对应的功能工作台组件（懒加载）。')
  lines.push(' *')
  lines.push(' * ⚠ 由 scripts/legacy-port-react.mjs 生成；新增项目请重跑生成器。')
  lines.push(' */')
  lines.push("import { lazy } from 'react'")
  lines.push('')
  lines.push('/** slug → 懒加载组件 */')
  lines.push('export const LEGACY_WORKBENCH = {')
  for (const item of index) {
    lines.push(`  ${JSON.stringify(item.slug)}: lazy(() => import('./${item.dir}/index.jsx')),`)
  }
  lines.push('}')
  lines.push('')
  lines.push('/** 全部 slug（用于预热） */')
  lines.push(`export const LEGACY_WORKBENCH_SLUGS = ${JSON.stringify(index.map((i) => i.slug))}`)
  lines.push('')
  lines.push('/** 组件是否已注册 */')
  lines.push('export function hasLegacyWorkbench(slug) {')
  lines.push('  return Object.prototype.hasOwnProperty.call(LEGACY_WORKBENCH, slug)')
  lines.push('}')
  lines.push('')
  lines.push('export default LEGACY_WORKBENCH')
  lines.push('')
  return lines.join('\n')
}

/* ---------------- 主流程 ---------------- */

function main() {
  const slugById = new Map(MANIFEST.map((m) => [m.id, m.slug]))

  /* slug 唯一真源在 manifest.js（扫描器生成），项目对象里未必带这个字段。
     先补齐，后面各处就能直接用 project.slug。 */
  for (const p of PROJECTS) {
    if (!p.slug) p.slug = slugById.get(p.id) || p.id
  }

  /* 只处理 React 侧项目（Vue 系在 vue-app 子应用里，由 legacy-port-vue.mjs 负责） */
  const targets = PROJECTS.filter((p) => (p.host || 'react') === 'react')
  const filtered = ONLY ? targets.filter((p) => p.slug === ONLY) : targets

  fs.mkdirSync(OUT_DATA_DIR, { recursive: true })
  fs.mkdirSync(OUT_PAGE_DIR, { recursive: true })

  let files = 0
  let domains = 0
  const index = []

  for (const project of filtered) {
    const slug = project.slug
    /* 按业务域聚合：同父目录的模块合成一个域 */
    /* 同类项归并：退款列表 / 申请退款 / 退货详情等只留一个业务域，
       源码事实与页面文案并入保留域（公共真源：legacy-domain-families.mjs）。 */
    /* 无真实界面内容的域（源码目录 / 文档文件）收敛成项目级 1 个「源码档案」Tab，
       消除几十张雷同的页面档案兜底卡；模块与原路径全部留在 aliases 里。 */
    const domainList = collapseArchiveDomains(
      mergeDomainFamilies(
        toDomains(project, [...project.modules, ...project.backendModules]),
      ),
    )

    /* 没有任何结构化信息的项目也要有页面——
       否则它在菜单里就是打不开的空白（用户明确投诉过这一点）。
       这里给它合成一个「功能总览」域：列出该项目的功能清单与路由。 */
    if (!domainList.length) {
      const fallback = fallbackDomain(project)
      if (fallback) domainList.push(fallback)
    }

    if (!domainList.length) continue

    const dir = dirNameWithSlug(project)
    const pageDir = path.join(OUT_PAGE_DIR, dir)

    if (!DRY) {
      fs.mkdirSync(pageDir, { recursive: true })
      fs.writeFileSync(
        path.join(OUT_DATA_DIR, `${slug}.js`),
        renderDataFile(project, domainList),
        'utf8',
      )
      fs.writeFileSync(path.join(pageDir, 'index.jsx'), renderPageFile(project, dir), 'utf8')
      fs.writeFileSync(path.join(pageDir, 'index.scss'), renderStyleFile(project, dir), 'utf8')
    }

    files += 3
    domains += domainList.length
    index.push({ slug, dir, name: project.name, domains: domainList.length })
    process.stdout.write(`${project.name} → ${domainList.length} 个业务域\n`)
  }

  console.log(`\n生成 ${files} 个文件（${index.length} 个项目 / ${domains} 个业务域）${DRY ? '（dry-run）' : ''}`)
  console.log(`内容层：${path.relative(PROJECT_ROOT, OUT_DATA_DIR)}`)
  console.log(`页面层：${path.relative(PROJECT_ROOT, OUT_PAGE_DIR)}`)

  /* 注册表：slug → 组件（路由侧只留一条 /legacy/:slug） */
  if (!DRY) {
    fs.writeFileSync(path.join(OUT_PAGE_DIR, 'registry.js'), renderRegistry(index), 'utf8')
    console.log(`注册表：src/pages/legacy/registry.js（${index.length} 项）`)
  }
}

main()
