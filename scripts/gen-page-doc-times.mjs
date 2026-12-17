/**
 * gen-page-doc-times.mjs · 重新生成侧边栏「AI 文档」菜单下各页面的时间真源
 * ===============================================================
 * 用法：node scripts/gen-page-doc-times.mjs
 * 口径与 gen-doc-time-meta.mjs 一致：
 *   createdAt = git 首次提交日期；无提交记录取文件修改时间；
 *   updatedAt = 工作区有未提交改动取文件修改时间，否则取末次提交日期。
 * 只覆盖 group-aidocs 下、除 /ai-guide 之外的 9 个页面（ai-guide 用当前文档动态时间）。
 */
import fs from 'node:fs'
import { execFileSync } from 'node:child_process'
import { DOC_TIME_META } from '../src/features/agent-ui/backend/data/aiContent/docTimeMeta.js'

const git = (args) => {
  try { return execFileSync('git', args, { cwd: process.cwd(), encoding: 'utf8' }).trim() } catch { return '' }
}

/**
 * 文档解析页：顶部时间必须与其展示的 md 正文时间块一致（docTimeMeta），
 * 而非页面壳 jsx 的 git 时间（壳文件常未提交、会退化成当天，和内容对不上）。
 * 取所列 md 的并集：createdAt = 最早生成，updatedAt = 最晚升级。
 */
const DOC_PAGE_MDS = {
  '/apm-agent-branches': [
    'docs/APM-AGENT-BRANCHES-COMPARE.md',
    'docs/APM-AGENT-AGUI-BRANCH.md',
    'docs/APM-AGENT-MASTER-BRANCH.md',
  ],
  '/agui-mobile-old': ['docs/AGUI-MOBILE-OLD-FULLCHAIN.md'],
}

const docPageTime = (route) => {
  const paths = DOC_PAGE_MDS[route]
  if (!paths?.length) return null
  const times = paths.map((p) => DOC_TIME_META[p]).filter(Boolean)
  if (!times.length) return null
  return {
    createdAt: times.map((t) => t.createdAt).sort()[0],
    updatedAt: times.map((t) => t.updatedAt).sort().at(-1),
  }
}

const PAGE_FILES = {
  '/backend-patterns': 'src/pages/BackendPatterns/index.jsx',
  '/pattern-typed-contract': 'src/pages/PatternTypedContract/index.jsx',
  '/pattern-bff': 'src/pages/PatternBff/index.jsx',
  '/pattern-rsc': 'src/pages/PatternRsc/index.jsx',
  '/pattern-event-sourcing': 'src/pages/PatternEventSourcing/index.jsx',
  '/pattern-crdt': 'src/pages/PatternCrdt/index.jsx',
  '/pattern-sdui': 'src/pages/PatternSdui/index.jsx',
  '/apm-agent-branches': 'src/pages/ApmAgentBranches/index.jsx',
  '/agui-mobile-old': 'src/pages/AguiMobileOld/index.jsx',
}

const rows = []
for (const [route, p] of Object.entries(PAGE_FILES)) {
  /* 文档解析页优先取 md 并集时间，保证与正文时间块一致 */
  const fromDoc = docPageTime(route)
  if (fromDoc) { rows.push({ route, ...fromDoc }); continue }

  if (!fs.existsSync(p)) { console.warn(`skip missing: ${p}`); continue }
  const first = git(['log', '--diff-filter=A', '--follow', '--format=%ad', '--date=short', '--reverse', '--', p]).split('\n')[0] || ''
  const last = git(['log', '-1', '--format=%ad', '--date=short', '--', p])
  const dirty = git(['status', '--porcelain', '--', p]) !== ''
  const mtime = fs.statSync(p).mtime.toISOString().slice(0, 10)
  const createdAt = first || mtime
  let updatedAt = dirty ? mtime : (last || mtime)
  if (updatedAt < createdAt) updatedAt = createdAt
  rows.push({ route, createdAt, updatedAt })
}

const lines = [
  '/**',
  ' * pageDocTimes.js · 侧边栏「AI 文档」菜单下各页面的生成 / 最后升级时间',
  ' * ===============================================================',
  ' * 与 docTimeMeta.js 同口径（git 首次提交=生成，末次提交/工作区改动=最后升级），',
  ' * 但按「页面路由」索引，供各文档页顶部统一展示 DocTimeStamp。',
  ' *',
  ' * 只覆盖侧边栏 group-aidocs 下、除 /ai-guide 之外的 9 个页面：',
  ' * /ai-guide 顶部已按「当前打开文档」显示动态时间（catalog 驱动），不再叠加页面级时间。',
  ' * 两个文档解析页（/apm-agent-branches、/agui-mobile-old）取所展示 md 的时间并集，',
  ' * 与 docTimeMeta.js 正文时间块一致；其余 7 页取页面文件 git 时间。',
  ' *',
  ' * ⚠ 由 scripts/gen-page-doc-times.mjs 生成，改页面无需手动改这里，跑脚本刷新即可。',
  ' * 纯数据、无副作用，SSR / 浏览器均可 import。',
  ' */',
  'export const PAGE_DOC_TIMES = Object.freeze({',
  ...rows.flatMap((r) => {
    const line = `  '${r.route}': { createdAt: '${r.createdAt}', updatedAt: '${r.updatedAt}' },`
    return r.route === '/apm-agent-branches'
      ? ['  /* 文档解析页：时间取所展示 md 的并集（与 docTimeMeta 正文时间块一致），不取页面壳的 git 时间 */', line]
      : [line]
  }),
  '})',
  '',
  '/**',
  ' * 按路由取页面文档时间。',
  ' * @param {string} route - 页面路由，如 \'/pattern-bff\'',
  ' * @returns {{createdAt: string, updatedAt: string}|null}',
  ' */',
  'export function getPageDocTime(route) {',
  '  return PAGE_DOC_TIMES[route] || null',
  '}',
  '',
]
const out = 'src/lib/pageDocTimes.js'
fs.writeFileSync(out, lines.join('\n'), 'utf8')
console.log(`wrote ${out} with ${rows.length} routes`)
