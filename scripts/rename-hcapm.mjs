/**
 * rename-hcapm.mjs · 把 sample 命名家族批量迁移为 mobile / sample
 * ===============================================================
 * 规则（用户 2026-12-16 确认）：
 *  - mobile 家族（含 -old/-ib 后缀）→ mobile
 *  - 其余 sample 家族                      → sample（中性名，不撞项目去敏禁用词 WC/hcdigital）
 *  - 文案/文档/路径（小写或连字符形态）：字面统一（mobile / sample）
 *  - 代码标识符保留原大小写风格：
 *      PascalCase  Mobile→Mobile   SampleGeops→SampleGeops
 *      camelCase   mobile→mobile   sampleGeops→sampleGeops
 *      UPPER_CASE  MOBILE→MOBILE   SAMPLEGEOPS→SAMPLEGEOPS
 *  - 文件名 / 目录名同步重命名，所有引用随内容替换自动指向新名字。
 *
 * 用法：
 *   node scripts/rename-hcapm.mjs --dry-run   # 只统计，不落盘
 *   node scripts/rename-hcapm.mjs             # 实际执行
 */
import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const DRY = process.argv.includes('--dry-run')
const BACKUP = path.join('/tmp', `vite-react-demo-hcapm-backup-${new Date().toISOString().replace(/[:.]/g, '-')}`)
const SKIP = new Set(['node_modules', '.git', 'dist', 'build', 'coverage', '.workbuddy'])
const EXTS = new Set(['.js', '.jsx', '.mjs', '.cjs', '.ts', '.tsx', '.vue', '.json', '.md', '.scss', '.css', '.html', '.txt', '.yml', '.yaml'])

const TOKEN_RE = /[A-Za-z-]*hc-?apm[A-Za-z-]*/gi

/** 判断 token 的大小写风格 */
function classify(tok) {
  const hasUpper = /[A-Z]/.test(tok)
  if (hasUpper && tok === tok.toUpperCase()) return 'upper'
  if (/^[A-Z]/.test(tok)) return 'pascal'
  if (hasUpper) return 'camel'
  return 'literal' // 全小写 / 连字符 → 文案/路径，字面统一
}

/** 按风格给出目标词根 */
function word(isMobile, style) {
  if (style === 'upper') return isMobile ? 'MOBILE' : 'SAMPLE'
  if (style === 'pascal') return isMobile ? 'Mobile' : 'Sample'
  if (style === 'camel') return isMobile ? 'mobile' : 'sample'
  return isMobile ? 'mobile' : 'sample' // literal
}

/** 替换单个 token */
function replaceToken(tok) {
  // mobile 家族优先（长前缀），后缀（如 -old / -ib）保留
  let m = tok.match(/^(hc-?apm-?mobile)(-?)(.*)$/i)
  let isMobile = true
  if (!m) {
    m = tok.match(/^(hc-?apm)(-?)(.*)$/i)
    isMobile = false
  }
  if (!m) return tok
  return word(isMobile, classify(tok)) + m[2] + m[3]
}

/** 替换整段文本，返回 { text, count } */
function replaceText(text) {
  let count = 0
  const out = text.replace(TOKEN_RE, (tok) => { count += 1; return replaceToken(tok) })
  return { text: out, count }
}

/** 收集所有待处理文本文件 */
function collectFiles(dir, acc = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP.has(e.name)) continue
    const p = path.join(dir, e.name)
    if (e.isDirectory()) collectFiles(p, acc)
    else if (EXTS.has(path.extname(e.name))) acc.push(p)
  }
  return acc
}

/** 收集待重命名的文件/目录（从深到浅，避免父目录先改名导致子路径失效） */
function collectRenameTargets(dir, acc = []) {
  const entries = fs.readdirSync(dir, { withFileTypes: true })
  for (const e of entries) {
    if (SKIP.has(e.name)) continue
    const p = path.join(dir, e.name)
    const renamed = replaceToken(e.name)
    if (renamed !== e.name) acc.push({ from: p, to: path.join(dir, renamed), isDir: e.isDirectory() })
    if (e.isDirectory() && !SKIP.has(e.name)) collectRenameTargets(p, acc)
  }
  return acc
}

// ---------- 执行 ----------
const files = collectFiles(ROOT)
let totalTokens = 0
const edits = [] // { path, before, after }
for (const f of files) {
  const before = fs.readFileSync(f, 'utf8')
  const { text, count } = replaceText(before)
  if (count > 0 && text !== before) {
    totalTokens += count
    edits.push({ path: f, before, after: text })
  }
}

const renames = collectRenameTargets(ROOT)
// 从深到浅排序（路径层级多的在前）
renames.sort((a, b) => b.from.split(path.sep).length - a.from.split(path.sep).length)

if (!DRY) {
  /* 改动前备份：内容文件 + 待重命名节点，按原相对路径镜像到 /tmp，便于一键回滚。
     工作区有大量未提交改动，git 无法回滚到当前态，故必须自行备份。 */
  const backupFile = (abs) => {
    const rel = path.relative(ROOT, abs)
    const dest = path.join(BACKUP, rel)
    fs.mkdirSync(path.dirname(dest), { recursive: true })
    fs.copyFileSync(abs, dest, fs.constants.COPYFILE_FICLOSED)
  }
  // 先把所有「将被覆盖的内容文件」的原始字节备份（此时尚未写盘）
  for (const e of edits) backupFile(e.path)
  for (const r of renames) {
    if (!r.isDir && fs.existsSync(r.from)) backupFile(r.from)
  }
  // 目录树整体镜像（含其中可能被内容替换改过的文件——它们已在上面单独备份原值）
  for (const r of renames) {
    if (!r.isDir) continue
    const copyDir = (src, rel) => {
      const dest = path.join(BACKUP, rel)
      fs.mkdirSync(dest, { recursive: true })
      for (const e of fs.readdirSync(src, { withFileTypes: true })) {
        const sp = path.join(src, e.name)
        const dp = path.join(dest, e.name)
        if (e.isDirectory()) copyDir(sp, path.join(rel, e.name))
        else if (!fs.existsSync(dp)) fs.copyFileSync(sp, dp, fs.constants.COPYFILE_FICLOSED)
      }
    }
    copyDir(r.from, path.relative(ROOT, r.from))
  }
  console.log(`[BACKUP] ${BACKUP}`)

  // 写回新内容
  for (const e of edits) fs.writeFileSync(e.path, e.after, 'utf8')
  // 重命名文件/目录
  for (const r of renames) {
    if (fs.existsSync(r.from)) fs.renameSync(r.from, r.to)
  }
}

console.log(`${DRY ? '[DRY-RUN] ' : ''}内容: ${edits.length} 文件 / ${totalTokens} 处 token 替换`)
console.log(`${DRY ? '[DRY-RUN] ' : ''}重命名: ${renames.length} 个文件/目录`)
for (const r of renames) {
  console.log(`  ${r.isDir ? 'DIR ' : 'FILE'} ${path.relative(ROOT, r.from)} -> ${path.relative(ROOT, r.to)}`)
}
