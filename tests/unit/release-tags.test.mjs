/**
 * 时间轴版本 tag 守卫：钉死 r1~r20 每个版本都有同名 annotated tag，
 * 且 tag 指向与 releases.js 的 commit 字段派生锚点一致。
 *
 * 纯 Node + git 命令，零第三方依赖。锚点规则与 scripts/release-tags.mjs 一致：
 * 多提交批次取 git 拓扑最新（rank 最小）的提交。
 */
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import { ok, eq } from './harness.mjs'
import { RELEASES } from '../../src/components/Changelog/releases.js'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const git = (args) =>
  execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim()

const topoOrder = git(['log', '--format=%H']).split('\n')
const rank = new Map(topoOrder.map((hash, i) => [hash, i]))
const pick = (field) => (typeof field === 'object' ? field?.['zh-CN'] || field?.en || '' : String(field || ''))

/** 与脚本同口径：commit 字段 → 拓扑最新的完整 hash */
function anchorOf(release) {
  const commits = String(release.commit)
    .split('+')
    .map((s) => s.trim())
    .filter(Boolean)
  ok(commits.length > 0, `${release.id} commit 字段为空`)
  return commits
    .map((short) => {
      const full = git(['rev-parse', short])
      ok(rank.has(full), `${release.id} 的 commit ${short} 不在当前分支历史中`)
      return { short, full, order: rank.get(full) }
    })
    .sort((a, b) => a.order - b.order)[0]
}

const TAGS = new Set(git(['tag', '-l']).split('\n').filter(Boolean))

export default [
  ['版本 tag：20 个版本 commit 字段无占位符，全部是真实 hash', () => {
    eq(RELEASES.length, 20)
    for (const r of RELEASES) {
      const commits = String(r.commit).split('+').map((s) => s.trim())
      for (const c of commits) {
        ok(/^[0-9a-f]{7}$/.test(c), `${r.id} commit 字段含非 hash 占位：${r.commit}`)
        ok(git(['rev-parse', `${c}^{commit}`]).length > 0, `${r.id} 的 commit ${c} 不存在`)
      }
    }
  }],

  ['版本 tag：每个版本都有同名 annotated tag，指向拓扑最新锚点', () => {
    for (const r of RELEASES) {
      const { full } = anchorOf(r)
      ok(TAGS.has(r.id), `缺少版本 tag ${r.id}`)
      eq(git(['rev-parse', `${r.id}^{commit}`]), full, `tag ${r.id} 指向与锚点不一致`)
      eq(git(['cat-file', '-t', r.id]), 'tag', `tag ${r.id} 不是 annotated tag`)
    }
  }],

  ['版本 tag：附注含完整改动清单（标题/日期/锚点/逐条路由+标题+说明）', () => {
    for (const r of RELEASES) {
      const note = git(['tag', '-n99', r.id])
      ok(note.includes(r.date), `tag ${r.id} 附注缺日期`)
      ok(note.includes('锚点提交：'), `tag ${r.id} 附注缺锚点提交`)
      ok(note.includes(`改动 ${r.changes.length} 项`), `tag ${r.id} 附注改动条数不符`)
      for (const c of r.changes) {
        ok(note.includes(`[${c.route || '__infra__'}]`), `tag ${r.id} 附注缺路由 ${c.route}`)
        ok(note.includes(pick(c.title)), `tag ${r.id} 附注缺改动标题 ${pick(c.title)}`)
      }
    }
  }],

  ['版本 tag：打 tag 脚本幂等，dry-run 识别为全部已存在', () => {
    const script = path.join(ROOT, 'scripts/release-tags.mjs')
    const dry = execFileSync('node', [script, '--dry-run'], { cwd: ROOT, encoding: 'utf8' })
    ok(/已存在且一致 20 个/.test(dry), 'tag 已打齐后脚本应识别为全部一致')
    ok(/待打 tag 0 个/.test(dry), 'tag 已打齐后不应有待打项')
  }],
]
