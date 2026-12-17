#!/usr/bin/env node
/**
 * 生成文档时间真源：src/features/agent-ui/backend/data/aiContent/docTimeMeta.js
 * ===============================================================
 * 从 catalog 清单（aiGuide.js）枚举本地归档文档，按 git 历史计算：
 *   createdAt = 首次提交日期（--diff-filter=A --follow --reverse）；无提交记录取文件 mtime
 *   updatedAt = 有未提交改动取文件 mtime；否则取 git 末次提交日期
 * 乐享文档（lexiang:// 在线资源）无本地文件，不入库。
 *
 * 用法：node scripts/gen-doc-time-meta.mjs （在仓库根目录执行）
 * 结果由 catalog 展示与 md 正文时间块共用，保证两处时间一致。
 */
import fs from 'node:fs'
import { execFileSync } from 'node:child_process'

const ROOT = process.cwd()
const REG_PATH = 'src/features/agent-ui/backend/data/aiContent/aiGuide.js'
const OUT_PATH = 'src/features/agent-ui/backend/data/aiContent/docTimeMeta.js'

const reg = fs.readFileSync(REG_PATH, 'utf8')
const paths = [...reg.matchAll(/path:\s*'([^']+)'/g)]
  .map((m) => m[1])
  .filter((p) => !p.startsWith('lexiang://'))
const uniq = [...new Set(paths)].sort()

const git = (args) => {
  try { return execFileSync('git', args, { cwd: ROOT, encoding: 'utf8' }).trim() } catch { return '' }
}

const rows = []
for (const p of uniq) {
  if (!fs.existsSync(p)) continue
  const first = git(['log', '--diff-filter=A', '--follow', '--format=%ad', '--date=short', '--reverse', '--', p]).split('\n')[0] || ''
  const last = git(['log', '-1', '--format=%ad', '--date=short', '--', p])
  const dirty = git(['status', '--porcelain', '--', p]) !== ''
  const mtime = fs.statSync(p).mtime.toISOString().slice(0, 10)
  const createdAt = first || mtime
  let updatedAt = dirty ? mtime : (last || mtime)
  if (updatedAt < createdAt) updatedAt = createdAt
  rows.push({ path: p, createdAt, updatedAt })
}

const lines = [
  '/**',
  ' * 文档时间真源（生成时间 / 最后升级修改时间）',
  ' * ===============================================================',
  ' * 由 scripts/gen-doc-time-meta.mjs 依据 git 历史生成，catalog 展示与 md 正文',
  ' * 时间块共用这一份，保证「页面看到的时间」与「文档正文标注的时间」永远一致。',
  ' *',
  ' * 语义：',
  ' *   createdAt = git 首次提交日期；无提交记录的新文档取文件实际修改时间。',
  ' *   updatedAt = 有未提交改动时取文件实际修改时间；否则取 git 末次提交日期。',
  ' * 乐享文档（lexiang:// 在线资源）无本地文件，不在此表内。',
  ' */',
  'export const DOC_TIME_META = Object.freeze({',
  ...rows.map((r) => `  '${r.path}': { createdAt: '${r.createdAt}', updatedAt: '${r.updatedAt}' },`),
  '})',
  '',
]
fs.writeFileSync(OUT_PATH, lines.join('\n'), 'utf8')
console.log(`wrote ${OUT_PATH} (${rows.length} entries)`)
