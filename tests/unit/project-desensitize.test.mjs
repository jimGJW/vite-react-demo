/**
 * project-desensitize.test.mjs · 全项目展示层脱敏守卫
 * ===============================================================
 * 口径（与用户确认的「展示层优先」一致）：
 *   · 文档 / 注释 / 演示数据 / 包元信息 / 源码片段：不得残留个人账号、作者名、本机路径；
 *   · sample 脱敏后残留的 apm 产品线缩写也要换成无含义的 sample；
 *   · 扫描器与一致性测试里的源根路径是工程配置，保留真实值，不参与本守卫。
 *
 * 规则原文（脚本与规则表）本身必须保留，否则脱敏器失效，按文件名排除。
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { ok, deepEq } from './harness.mjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8')

const SKIP_DIRS = new Set([
  'node_modules', '.git', 'dist', 'dist-local', 'coverage', '.workbuddy',
  'public', '.trae-html-share-packages',
])
const TEXT_EXT = new Set(['.js', '.jsx', '.mjs', '.ts', '.tsx', '.vue', '.md', '.json', '.scss', '.css', '.html', '.yml', '.yaml'])

/** 规则输入原文 / 工程配置：允许出现，但不许出现在展示层 */
const KEEP_FILES = new Set([
  'tests/unit/project-desensitize.test.mjs',
  'scripts/desensitize-project.mjs',
  'scripts/legacy-scan.mjs',
  'src/lib/legacy/sanitize.js',
  'src/lib/legacy/projects.js',
  'tests/unit/legacy-projects.test.mjs',
  'tests/unit/agent-project-map.test.mjs',
  'tests/unit/agent-conversation-client.test.mjs',
  'tests/unit/msiq-client.test.mjs',
  'package-lock.json',
])

/** 敏感原文：用拼接避免本测试文件自身成为泄漏源 */
const BAD = [
  ['个人账号', ['jim', 'GJW'].join('')],
  ['Gitee 账号', ['jim', '_gjw'].join('')],
  ['作者名', ['gujia', 'wei']],
  ['中文姓名', ['古佳', '玮']],
  ['本机用户目录', ['/Users/', 'gujiawei'].join('')],
  ['旧机迁移路径', ['Previously Relocated Items'].join('')],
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

export default [
  ['展示层零残留：个人账号 / 作者名 / 本机路径不得出现在非配置文件', () => {
    const leaks = []
    for (const file of walk(ROOT)) {
      const rel = path.relative(ROOT, file).split(path.sep).join('/')
      if (KEEP_FILES.has(rel)) continue
      const text = fs.readFileSync(file, 'utf8')
      for (const [label, needle] of BAD) {
        if (text.includes(needle)) leaks.push(`${rel}: ${label}`)
      }
    }
    deepEq(leaks, [], `展示层残留敏感信息：${leaks.slice(0, 8).join(' / ')}`)
  }],

  ['脱敏目标：旧品牌名换成中性词，项目 id（sample/mobile 代号）原样保留', () => {
    const sanitize = read('src/lib/legacy/sanitize.js')
    /* 2026-12-16：hc-apm 家族已正式改名为 sample / mobile，
       内容字段里的 sample 不再脱敏（原 ['hc-apm','sample'] 规则已移除）；
       带空格的旧品牌名 HC APM → SAMPLE 仍保留。 */
    ok(sanitize.includes("['HC APM', 'SAMPLE']"), '旧品牌名 HC APM 仍应脱敏为 SAMPLE')
    ok(!sanitize.includes("['sample', 'sample']"), 'sample 已是正式代号，不应留自映射规则')
    ok(!sanitize.includes("['sample', 'apm']"), '旧映射 apm 识别度太高，不能留')

    const projects = read('src/lib/legacy/projects.js')
    ok(projects.includes('sample-app'), '项目 id 是菜单 key，sample 代号必须保留')
    ok(projects.includes('mobile'), '项目 id 是菜单 key，mobile 代号必须保留')
  }],

  ['工程配置仍可用：三个测试按真实路径读 back-AI 源码', () => {
    for (const rel of [
      'tests/unit/agent-project-map.test.mjs',
      'tests/unit/agent-conversation-client.test.mjs',
      'tests/unit/msiq-client.test.mjs',
    ]) {
      ok(read(rel).includes('back-AI'), `${rel} 丢失 back-AI 工程路径`)
      ok(!read(rel).includes('<素材库路径>'), `${rel} 把工程路径换成了占位符，读不到源码`)
    }
  }],
]
