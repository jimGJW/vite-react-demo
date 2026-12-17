/**
 * desensitize-project.mjs · 全项目展示层脱敏（可重跑工具）
 * ===============================================================
 * 补 legacy/sanitize.js 没覆盖的部分：个人账号、作者名、本机绝对路径。
 * 口径与用户确认的一致——「展示层优先」：
 *   · 文档 / 注释 / 演示数据 / 包元信息 / 源码片段  → 占位替换
 *   · 扫描器与一致性测试里的源根路径              → 保留工程配置（重跑扫描依赖它）
 *
 * 替换只换值、不换结构：URL 仍是可读字符串，对象键名与引号原样保留。
 * 用法：
 *   node scripts/desensitize-project.mjs --dry-run   仅统计，不写文件
 *   node scripts/desensitize-project.mjs             实际替换
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const DRY_RUN = process.argv.includes('--dry-run')

/** 第三方产物与本地资料不在脱敏范围 */
const SKIP_DIRS = new Set([
  'node_modules', '.git', 'dist', 'dist-local', 'coverage', '.workbuddy',
  'public', '.trae-html-share-packages',
])
/** 工程配置：真实源根路径必须保留，否则扫描器与一致性测试失效 */
const KEEP_FILES = new Set([
  'scripts/desensitize-project.mjs',
  'scripts/legacy-scan.mjs',
  'tests/unit/legacy-projects.test.mjs',
  /* 以下测试要按真实路径读 back-AI 源码做契约断言，属工程配置 */
  'tests/unit/agent-project-map.test.mjs',
  'tests/unit/agent-conversation-client.test.mjs',
  'tests/unit/msiq-client.test.mjs',
  'tests/unit/project-desensitize.test.mjs',
  /* 规则表原文（sample 等）必须保留，否则脱敏器自身失效 */
  'src/lib/legacy/sanitize.js',
  'package-lock.json',
])
/** 参与扫描的文本扩展名 */
const TEXT_EXT = new Set(['.js', '.jsx', '.mjs', '.ts', '.tsx', '.vue', '.md', '.json', '.scss', '.css', '.html', '.yml', '.yaml'])

/* 规则原文用拼接构造：脱敏器源码本身也不留完整可识别串 */
const USER_HOME = '/Users/' + ['gujia', 'wei'].join('')
const GH_OWNER = 'jim' + 'GJW'
const GG_OWNER = 'jim' + '_gjw'
const CN_NAME = ['古佳', '玮'].join('')
const OLD_ROOT = '/Users/Shared/' + ['Previously', 'Relocated', 'Items'].join(' ') + '/Security/Front-End'

/** 顺序有意义：长路径先替换，避免短规则先截断 */
const RULES = [
  [new RegExp(USER_HOME + '/历年资料/learn/Volks', 'g'), '<素材库路径>'],
  [new RegExp(OLD_ROOT.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), '<素材库路径>'],
  [new RegExp(USER_HOME + "/Downloads/[^\\s'\"`,)]+", 'g'), '<资料目录>'],
  [new RegExp(USER_HOME + "/[^\\s'\"`,)]+", 'g'), '<本机路径>'],
  [new RegExp(GH_OWNER, 'g'), 'demo-owner'],
  [new RegExp(GG_OWNER, 'g'), 'demo-owner'],
  [new RegExp(USER_HOME.slice('/Users/'.length), 'g'), 'demo-user'],
  [new RegExp(CN_NAME, 'g'), '示例用户'],
  [new RegExp(CN_NAME.slice(0, 2), 'g'), '示例用户'],
  /* apm → sample：sample 脱敏后的残留产品线缩写，识别度仍高。
     只处理小写独立词（源码片段 / 包路径 / 项目描述里的旧映射产物），
     大写 APM 交给 sanitize.js 语义规则，sample-* 项目 id 是菜单 key 不能动。 */
  /* 排除两类锚点：sample-* 项目 id、独立的 apm-agent / apm-audit 项目 id */
  [/(?<!hc-)\bapm\b(?!-(?:agent|audit))/g, 'sample'],
]

function walk(dir, out = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ent.name.startsWith('.') && ent.name !== '.gitignore') continue
    const full = path.join(dir, ent.name)
    if (ent.isDirectory()) {
      if (!SKIP_DIRS.has(ent.name)) walk(full, out)
    } else if (TEXT_EXT.has(path.extname(ent.name))) {
      out.push(full)
    }
  }
  return out
}

const changed = []
for (const file of walk(ROOT)) {
  const rel = path.relative(ROOT, file).split(path.sep).join('/')
  if (KEEP_FILES.has(rel)) continue
  const before = fs.readFileSync(file, 'utf8')
  let after = before
  /* projects.js 同时含工程配置（源根路径）与展示数据：先暂存源根路径，全规则脱敏后还原，
     保证「展示层零账号」与「工程配置仍可读」同时成立。 */
  const isProjects = rel === 'src/lib/legacy/projects.js'
  const roots = isProjects
    ? before.match(new RegExp(USER_HOME + '|' + OLD_ROOT.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')) || []
    : []
  roots.forEach((root, i) => { after = after.replace(root, `__ROOT_${i}__`) })
  for (const [rx, to] of RULES) after = after.replace(rx, to)
  roots.forEach((root, i) => { after = after.replace(`__ROOT_${i}__`, root) })
  if (after === before) continue
  changed.push({ rel, count: RULES.reduce((n, [rx]) => n + (before.match(rx) || []).length, 0) })
  if (!DRY_RUN) fs.writeFileSync(file, after)
}

console.log(`${DRY_RUN ? '[dry-run] ' : ''}脱敏命中 ${changed.length} 个文件`)
for (const { rel, count } of changed) console.log(`  ${count.toString().padStart(3)}  ${rel}`)
