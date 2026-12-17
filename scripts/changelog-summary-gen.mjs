/**
 * changelog-summary-gen.mjs · 从 releases.js 派生「壳层摘要」数据
 * ===============================================================
 * 为什么需要这一层：
 *   Layout / ChangelogMenu / PeriodTag / NewMark 四个首屏壳层组件静态 import
 *   releases.js，把 121KB 的完整数据（20 批次 / 148 条 changes 的中英双语 desc）
 *   带进首屏 preload。但壳层只读 id/short/label/date/color/title + changes.length，
 *   真正的 changes[] 详情只有 ChangelogDrawer（抽屉，按需打开）才用。
 *
 * 本脚本只做「投影 + 保留结构」，不改任何业务事实：
 *   - 每个 release 的完整字段原样保留，唯独 changes[] 只留 { route }（ROUTE_* 派生需要）；
 *     壳层读 r.changes.length 仍得到真实条数，读不到 desc 也用不到。
 *   - ROUTE_LATEST / ROUTE_RELEASES / TOTAL_CHANGES 从同一份投影重算，口径与 releases.js 一致。
 *   - isFreshRelease 保留运行时 Date.now() 计算（不在生成期固化），过窗行为与原版完全相同。
 *
 * ⚠ 单一真源：数据只在 releases.js 维护。改批次/改文案请改真源后重跑本脚本，
 *   不要手改生成物 src/components/Changelog/releases-summary.js。守卫会核对两者一致。
 *
 * 生成物：src/components/Changelog/releases-summary.js（勿手改）
 * 用法：node scripts/changelog-summary-gen.mjs
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { RELEASES, FRESH_DAYS, TOTAL_CHANGES } from '../src/components/Changelog/releases.js'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const OUT = path.join(ROOT, 'src', 'components', 'Changelog', 'releases-summary.js')

/** 投影：changes[] 只保留 route，其余字段原样（title 是双语对象，直接透传） */
const summary = RELEASES.map((r) => ({
    id: r.id,
    short: r.short,
    label: r.label,
    date: r.date,
    color: r.color,
    title: r.title,
    commit: r.commit,
    changes: r.changes.map((c) => ({ route: c.route })),
}))

const NEWEST_RELEASE_ID = summary[summary.length - 1].id

/** 与 releases.js 同口径：route → 最近一次改动所属 release */
const routeLatest = {}
const routeReleases = {}
for (const r of summary) {
    for (const c of r.changes) {
        if (typeof c.route === 'string' && c.route.startsWith('/')) {
            routeLatest[c.route] = r.id
            ;(routeReleases[c.route] ||= []).push(r.id)
        }
    }
}

/** 生成器的 JSON 序列化：保持缩进可读，与项目其它生成物风格一致 */
const j = (v) => JSON.stringify(v, null, 2)

const out = `/**
 * releases-summary.js · 首屏壳层用的轻量批次摘要（生成物，勿手改）
 * ===============================================================
 * 由 scripts/changelog-summary-gen.mjs 从 releases.js 派生。
 * 只含壳层需要的字段：id/short/label/date/color/title/commit + changes 的 route。
 * changes[] 的 desc/title/changedAt 详情只在 ChangelogDrawer（抽屉按需打开）里，
 * 由 releases.js 提供 —— 切走后首屏 preload 不再背负 121KB 完整数据。
 *
 * ⚠ 改数据请改 releases.js 后重跑：node scripts/changelog-summary-gen.mjs
 * 纯数据文件（无 React），可被单测直接 import。
 */

/** 批次摘要（字段与 releases.js 的 RELEASES 同名，changes 只留 route） */
export const RELEASES = ${j(summary)}

/** 「新功能」标红窗口天数（与 releases.js 一致） */
export const FRESH_DAYS = ${FRESH_DAYS}

/* 运行时计算「新」窗口（不在生成期固化，过窗自动恢复，与原版行为一致） */
const NOW_MS = Date.now()
const DAY_MS = 24 * 60 * 60 * 1000
const releaseTs = (r) => new Date(\`\${r.date}T00:00:00\`).getTime()
export const FRESH_RELEASE_IDS = RELEASES
  .filter((r) => NOW_MS - releaseTs(r) < FRESH_DAYS * DAY_MS)
  .map((r) => r.id)
export const isFreshRelease = (id) => FRESH_RELEASE_IDS.includes(id)

/** 按批次 id 取摘要，找不到返回 null */
export const getRelease = (id) => RELEASES.find((r) => r.id === id) || null

/** 路由 → 最近一次改动所属 release（与 releases.js 同口径） */
export const ROUTE_LATEST = ${j(routeLatest)}

/** 路由 → 所有包含它的批次 id 数组 */
export const ROUTE_RELEASES = ${j(routeReleases)}

/** 全部改动条目数（与 releases.js 一致） */
export const TOTAL_CHANGES = ${TOTAL_CHANGES}
`

fs.writeFileSync(OUT, out, 'utf8')
console.log(
    `[changelog-summary] 派生 ${summary.length} 批次摘要 → ${path.relative(ROOT, OUT)} ` +
    `（${(Buffer.byteLength(out) / 1024).toFixed(1)}KB，完整数据 ${(fs.statSync(path.join(ROOT, 'src/components/Changelog/releases.js')).size / 1024).toFixed(1)}KB）`,
)
