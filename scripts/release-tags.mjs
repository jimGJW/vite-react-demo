/**
 * 给时间轴每个版本打对应 git tag（r1 ~ r21），附注写入完整改动清单。
 *
 * 用法：
 *   node scripts/release-tags.mjs --dry-run     # 只预览，不打 tag
 *   node scripts/release-tags.mjs               # 打 tag（已存在且一致则跳过）
 *   node scripts/release-tags.mjs --refresh     # 重打全部 tag 以更新附注（先删后建）
 *
 * 规则（与 releases.js 的版本数据单一真源对齐）：
 *   - tag 名 = 版本 id（r1 / r2 / ... / r21），与时间轴一一对应；
 *   - commit 字段单个 hash → 直接作为锚点；
 *   - commit 字段「a + b + c」多提交 → 用 git 拓扑顺序取最新那个提交为锚点
 *     （批次完成时的最后一次提交，不能按字符串顺序猜）；
 *   - 默认已存在同名 tag 时校验指向一致才跳过，不一致报错（不覆盖、不 force）；
 *   - --refresh 显式重打：对每个已存在 tag 先 git tag -d，再按最新附注重建；
 *   - annotated tag，附注含版本标题/日期/锚点 commit/每条改动的路由 + 标题 + 说明。
 *
 * 这是维护脚本，不打 tag 时零副作用；git 命令在仓库根目录执行。
 */
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import { RELEASES } from '../src/components/Changelog/releases.js'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const DRY_RUN = process.argv.includes('--dry-run')
const REFRESH = process.argv.includes('--refresh')

const git = (args, opts = {}) =>
  execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], ...opts }).trim()

/** 全量提交按拓扑新→旧的完整 hash 序列，用于比较多提交的先后 */
const topoOrder = git(['log', '--format=%H']).split('\n')
const rank = new Map(topoOrder.map((hash, i) => [hash, i]))

/** 解析 commit 字段为短 hash 数组 */
function parseCommits(field) {
  return String(field)
    .split('+')
    .map((part) => part.trim())
    .filter(Boolean)
}

/** 取批次锚点：多提交时按 git 拓扑顺序选最新（rank 最小）的那个 */
function anchorOf(release) {
  const commits = parseCommits(release.commit)
  if (!commits.length) throw new Error(`${release.id} commit 字段为空`)

  const resolved = commits.map((short) => {
    const full = git(['rev-parse', short])
    if (!rank.has(full)) throw new Error(`commit ${short} 不在当前分支历史中`)
    return { short, full, order: rank.get(full) }
  })
  resolved.sort((a, b) => a.order - b.order) // order 越小越新
  return resolved[0]
}

const pick = (field) => (typeof field === 'object' ? field?.['zh-CN'] || field?.en || '' : String(field || ''))

/** 生成富文本附注：版本标题 + 日期 + 锚点 + 逐条改动（路由 / 标题 / 说明） */
function buildMessage(release, anchor) {
  const title = pick(release.title)
  const lines = [
    `${release.id} · ${release.date} · ${title}`,
    `锚点提交：${anchor.short}（${release.commit}）`,
    `改动 ${release.changes.length} 项：`,
    '',
  ]
  release.changes.forEach((c, i) => {
    const route = c.route || '__infra__'
    lines.push(`${String(i + 1).padStart(2, '0')}. [${route}] ${pick(c.title)}`)
    const desc = pick(c.desc)
    if (desc) {
      for (const part of desc.split(/(?<=。)/).map((s) => s.trim()).filter(Boolean)) {
        lines.push(`    ${part}`)
      }
    }
    if (c.changedAt) lines.push(`    改动于 ${c.changedAt}`)
  })
  return lines.join('\n')
}

/** 已存在 tag 的指向（annotated tag 用 ^{commit} 解到真实 commit） */
function existingTagTarget(tag) {
  try {
    return git(['rev-parse', `${tag}^{commit}`])
  } catch {
    return null
  }
}

const plan = RELEASES.map((release) => ({ release, anchor: anchorOf(release) }))
const conflicts = []
const todo = []

for (const { release, anchor } of plan) {
  const tag = release.id
  const existing = existingTagTarget(tag)
  if (REFRESH) {
    todo.push({ tag, anchor, release })
  } else if (existing && existing !== anchor.full) {
    conflicts.push({ tag, want: anchor.full, got: existing })
  } else if (!existing) {
    todo.push({ tag, anchor, release })
  }
}

console.log(`时间轴版本 ${RELEASES.length} 个 / ${REFRESH ? '待重打' : '待打'} tag ${todo.length} 个 / 已存在且一致 ${REFRESH ? 0 : plan.length - todo.length - conflicts.length} 个\n`)

if (DRY_RUN && todo.length) {
  const sample = todo[0]
  console.log(`=== 附注样例（${sample.tag}）===\n${buildMessage(sample.release, sample.anchor)}\n`)
}

for (const { tag, anchor, release } of todo) {
  console.log(`  ${tag.padEnd(4)} → ${anchor.short}  ${release.date}  ${pick(release.title)}`)
}

if (conflicts.length) {
  console.error('\n[冲突] 同名 tag 指向不一致，已中止（不覆盖、不 force）：')
  for (const c of conflicts) console.error(`  ${c.tag}: 期望 ${c.want} / 实际 ${c.got}`)
  process.exitCode = 1
} else if (DRY_RUN) {
  console.log('\n[dry-run] 未写入任何 tag。')
} else {
  for (const { tag, anchor, release } of todo) {
    if (existingTagTarget(tag)) git(['tag', '-d', tag])
    git(['tag', '-a', tag, anchor.full, '-m', buildMessage(release, anchor)])
  }
  console.log(`\n[完成] 已${REFRESH ? '重打' : '打'} ${todo.length} 个 annotated tag（含完整改动清单附注）。`)
}
