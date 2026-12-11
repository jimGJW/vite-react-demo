/**
 * 给时间轴每个版本打对应 git tag（r1 ~ r20）。
 *
 * 用法：
 *   node scripts/release-tags.mjs --dry-run   # 只预览，不打 tag
 *   node scripts/release-tags.mjs             # 实际打 annotated tag
 *
 * 规则（与 releases.js 的版本数据单一真源对齐）：
 *   - tag 名 = 版本 id（r1 / r2 / ... / r20），与时间轴一一对应；
 *   - commit 字段单个 hash → 直接作为锚点；
 *   - commit 字段「a + b + c」多提交 → 用 git 拓扑顺序取最新那个提交为锚点
 *     （批次完成时的最后一次提交，不能按字符串顺序猜）；
 *   - 已存在的同名 tag 先校验指向一致，一致就跳过，不一致直接报错（不覆盖、不 force）；
 *   - annotated tag，附注写明版本标题与日期，便于 git tag -n 查看。
 *
 * 这是维护脚本，不打 tag 时零副作用；git 命令在仓库根目录执行。
 */
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import { RELEASES } from '../src/components/Changelog/releases.js'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const DRY_RUN = process.argv.includes('--dry-run')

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
  if (existing && existing !== anchor.full) {
    conflicts.push({ tag, want: anchor.full, got: existing })
  } else if (!existing) {
    todo.push({ tag, anchor, release })
  }
}

console.log(`时间轴版本 ${RELEASES.length} 个 / 待打 tag ${todo.length} 个 / 已存在且一致 ${plan.length - todo.length - conflicts.length} 个\n`)

for (const { tag, anchor, release } of todo) {
  const title = release.title?.['zh-CN'] || release.title?.en || ''
  console.log(`  ${tag.padEnd(4)} → ${anchor.short}  ${release.date}  ${title}`)
}

if (conflicts.length) {
  console.error('\n[冲突] 同名 tag 指向不一致，已中止（不覆盖、不 force）：')
  for (const c of conflicts) console.error(`  ${c.tag}: 期望 ${c.want} / 实际 ${c.got}`)
  process.exitCode = 1
} else if (DRY_RUN) {
  console.log('\n[dry-run] 未写入任何 tag。')
} else {
  for (const { tag, anchor, release } of todo) {
    const title = release.title?.['zh-CN'] || release.title?.en || ''
    git(['tag', '-a', tag, anchor.full, '-m', `${tag} ${release.date} ${title}`])
  }
  console.log(`\n[完成] 已打 ${todo.length} 个 annotated tag。`)
}
