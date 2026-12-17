#!/usr/bin/env node
/**
 * 给 catalog 登记的本地归档文档在 H1 标题下插入统一时间块（幂等）。
 * ===============================================================
 * 时间取自 docTimeMeta.js（与页面 meta / 顶部 / tabbar 展示同源），
 * 保证「页面看到的时间」与「文档正文标注的时间」永远一致。
 * 已有 <!-- doc-time-meta --> 标记的文件跳过，重复执行不会叠加。
 *
 * 用法：node scripts/gen-doc-time-meta.mjs && node scripts/stamp-doc-time.mjs
 */
import fs from 'node:fs'
import { DOC_TIME_META } from '../src/features/agent-ui/backend/data/aiContent/docTimeMeta.js'

const MARK = '<!-- doc-time-meta -->'
let changed = 0
let skipped = 0
for (const [p, { createdAt, updatedAt }] of Object.entries(DOC_TIME_META)) {
  if (!fs.existsSync(p)) continue
  const text = fs.readFileSync(p, 'utf8')
  if (text.includes(MARK)) { skipped += 1; continue }
  const lines = text.split('\n')
  const h1 = lines.findIndex((l) => /^#\s+/.test(l))
  if (h1 < 0) { console.warn('NO H1, skip:', p); continue }
  let idx = h1 + 1
  while (idx < lines.length && lines[idx].trim() === '') idx += 1
  lines.splice(idx, 0, `${MARK}\n> 🕐 生成时间：${createdAt} ｜ 最后升级修改：${updatedAt}`, '')
  fs.writeFileSync(p, lines.join('\n'), 'utf8')
  changed += 1
}
console.log(`stamped ${changed} files, skipped ${skipped} already-marked`)
