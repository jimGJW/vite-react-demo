/**
 * restore-hcapm.mjs · 从改名前的备份精确恢复 sample 原始状态
 * ===============================================================
 * 用途：把 WC 改名中间态回滚到改名前的 sample 状态，以便换用新的中性名重做。
 *
 * 原理：备份目录镜像了「改名那一刻」所有被 touch 的文件——
 *   - 内容文件按原始相对路径备份原值；
 *   - 被重命名的目录整棵镜像（含其中内容未变、不会被单独备份的文件）。
 * 因此恢复 = ① 删掉改名产生的新路径（Q）② 把备份原始文件写回原路径（P）。
 *
 * 配色改动（AiGuide / DocTimeStamp / index.scss / ai-guide-time.test.mjs）
 * 不含改名字符串、不在备份内，恢复过程完全不碰它们。
 *
 * 用法：
 *   node scripts/restore-hcapm.mjs --dry-run   # 只打印计划
 *   node scripts/restore-hcapm.mjs             # 实际恢复
 */
import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const BACKUP = '/tmp/vite-react-demo-hcapm-backup-2026-12-16T02-36-01-994Z'
const DRY = process.argv.includes('--dry-run')

if (!fs.existsSync(BACKUP)) {
  console.error(`备份不存在：${BACKUP}`)
  process.exit(1)
}

/* ——— 与 rename-hcapm.mjs 完全一致的映射，用于由原始路径 P 推出改名后路径 Q ——— */
function classify(tok) {
  const hasUpper = /[A-Z]/.test(tok)
  if (hasUpper && tok === tok.toUpperCase()) return 'upper'
  if (/^[A-Z]/.test(tok)) return 'pascal'
  if (hasUpper) return 'camel'
  return 'literal'
}
function word(isMobile, style) {
  if (style === 'upper') return isMobile ? 'MOBILE' : 'WC'
  if (style === 'pascal') return isMobile ? 'Mobile' : 'Wc'
  if (style === 'camel') return isMobile ? 'mobile' : 'wc'
  return isMobile ? 'mobile' : 'WC'
}
function replaceToken(tok) {
  let m = tok.match(/^(hc-?apm-?mobile)(-?)(.*)$/i)
  let isMobile = true
  if (!m) { m = tok.match(/^(hc-?apm)(-?)(.*)$/i); isMobile = false }
  if (!m) return tok
  return word(isMobile, classify(tok)) + m[2] + m[3]
}
function renameRel(rel) {
  return rel.split(path.sep).map((seg) => replaceToken(seg)).join(path.sep)
}

/* ——— 收集备份文件（原始相对路径） ——— */
const backupFiles = []
function walk(dir, rel = '') {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const r = rel ? path.join(rel, e.name) : e.name
    if (e.isDirectory()) walk(path.join(dir, e.name), r)
    else backupFiles.push(r)
  }
}
walk(BACKUP)

/* ——— 计划 ——— */
const removeFiles = new Set()
const restoreList = []
for (const rel of backupFiles) {
  restoreList.push(rel)
  const q = renameRel(rel)
  if (q !== rel && fs.existsSync(path.join(ROOT, q))) removeFiles.add(q)
}
const removeArr = [...removeFiles]

console.log(`${DRY ? '[DRY-RUN] ' : ''}备份文件 ${backupFiles.length} 个`)
console.log(`${DRY ? '[DRY-RUN] ' : ''}待删除改名路径 ${removeArr.length} 个 / 待恢复原始文件 ${restoreList.length} 个`)
console.log('\n=== 待删除的改名后路径（前 40）===')
removeArr.slice(0, 40).forEach((p) => console.log('  DEL', p))
if (removeArr.length > 40) console.log(`  … 另 ${removeArr.length - 40} 个`)
console.log('\n=== 待恢复的原始路径（前 15）===')
restoreList.slice(0, 15).forEach((p) => console.log('  PUT', p))
if (restoreList.length > 15) console.log(`  … 另 ${restoreList.length - 15} 个`)

if (!DRY) {
  // ① 删除改名产生的文件
  for (const q of removeArr) {
    const abs = path.join(ROOT, q)
    if (fs.existsSync(abs) && fs.statSync(abs).isFile()) fs.unlinkSync(abs)
  }
  // ② 把备份原始文件写回原路径
  for (const rel of restoreList) {
    const dst = path.join(ROOT, rel)
    fs.mkdirSync(path.dirname(dst), { recursive: true })
    fs.copyFileSync(path.join(BACKUP, rel), dst, fs.constants.COPYFILE_FICLOSED)
  }
  // ③ 清理改名产生的空目录（从深到浅，只删空目录，安全）
  const dirCandidates = new Set()
  for (const q of removeArr) {
    let d = path.dirname(q)
    while (d && d !== '.' && d !== path.sep) {
      dirCandidates.add(d)
      d = path.dirname(d)
    }
  }
  ;[...dirCandidates].sort((a, b) => b.split(path.sep).length - a.split(path.sep).length)
    .forEach((d) => {
      const abs = path.join(ROOT, d)
      if (fs.existsSync(abs) && fs.statSync(abs).isDirectory() && fs.readdirSync(abs).length === 0) {
        try { fs.rmdirSync(abs) } catch { /* 非空或有竞争，跳过 */ }
      }
    })
  console.log('\n[RESTORED] 已恢复到 sample 原始状态')
}
