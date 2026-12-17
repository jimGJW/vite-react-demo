/**
 * ai-guide-docs.test.mjs · AiGuide 文档按需加载守卫
 * ===============================================================
 * 钉死以下契约，防止「正文静默全空」回归：
 *  1. glob key 归一化能命中 catalog 下发的 path（Vite 会给 key 加 '/docs/' 前导斜杠）；
 *  2. 兼容 './docs/'、'@root/docs/' 等前缀，非 docs 路径返回空；
 *  3. buildDocLoaders 构建出可直接查的映射，乐享文档未命中返回 null；
 *  4. AiGuide 页面源码无静态 ?raw import、glob 非 eager、effect 里按 path 加载；
 *  5. 29 份归档文档与 catalog 的 path 一一对应（不多不少）。
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { ok, eq } from './harness.mjs'
import { normalizeDocKey, buildDocLoaders, getDocLoader } from '../../src/pages/AiGuide/docLoaders.js'
import {
  GENERAL_DOCS, AGENT_DOCS, PROJECT_DOCS, REPORT_DOCS, AI_GUIDE_DOCS, AI_GUIDE_GROUPS,
} from '../../src/features/agent-ui/backend/data/aiContent/aiGuide.js'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8')
const PAGE = read('src/pages/AiGuide/index.jsx')
const CATALOG = read('src/features/agent-ui/backend/data/aiContent/aiGuide.js')

const DOC_PATHS = [...CATALOG.matchAll(/path:\s*'(docs\/[^']+\.md)'/g)].map((m) => m[1])

export default [
  ['文档守卫：Vite 转换后的 /docs/ key 能归一化命中', () => {
    eq(normalizeDocKey('/docs/FEATURES.md'), 'docs/FEATURES.md')
  }],

  ['文档守卫：兼容 ./ 与 @root/ 前缀', () => {
    eq(normalizeDocKey('./docs/FEATURES.md'), 'docs/FEATURES.md')
    eq(normalizeDocKey('@root/docs/FEATURES.md'), 'docs/FEATURES.md')
  }],

  ['文档守卫：非 docs 路径与空值返回空串', () => {
    eq(normalizeDocKey('other/file.md'), 'other/file.md')
    eq(normalizeDocKey(''), '')
    eq(normalizeDocKey(null), '')
  }],

  ['文档守卫：映射查表命中、乐享文档未命中返回 null', () => {
    const loader = () => Promise.resolve('正文')
    const map = buildDocLoaders({ '/docs/FEATURES.md': loader, '/docs/AI-PITFALLS.md': loader })
    ok(getDocLoader(map, 'docs/FEATURES.md') === loader, 'catalog path 未命中 loader')
    ok(getDocLoader(map, 'docs/AI-PITFALLS.md') === loader, '第二份文档未命中')
    eq(getDocLoader(map, 'docs/NOT-EXIST.md'), null)
    eq(getDocLoader(map, ''), null)
  }],

  ['文档守卫： catalog 29 份 path 全部是 docs/ 形状', () => {
    eq(DOC_PATHS.length, 29)
    ok(DOC_PATHS.every((p) => p.startsWith('docs/') && p.endsWith('.md')), '存在非 docs/*.md 的 path')
  }],

  ['文档守卫：磁盘上 29 份 md 与 catalog path 一一对应', () => {
    const files = fs.readdirSync(path.join(ROOT, 'docs')).filter((f) => f.endsWith('.md')).map((f) => `docs/${f}`)
    for (const p of DOC_PATHS) ok(files.includes(p), `catalog 引用了不存在的文档 ${p}`)
    eq(files.length, DOC_PATHS.length)
  }],

  ['文档守卫：页面无静态 ?raw import、glob 非 eager', () => {
    // 只看 import 语句行，避开注释与 glob 的 query:'?raw' 参数
    const importLines = PAGE.split('\n').filter((l) => /^\s*import\s/.test(l)).join('\n')
    ok(!/\?raw/.test(importLines), '仍有静态 ?raw import（正文会被打回大 chunk）')
    ok(/import\.meta\.glob\([^)]*@root\/docs\/\*\.md/.test(PAGE), '缺少 docs glob')
    ok(!/eager:\s*true/.test(PAGE), 'glob 用了 eager:true，会退化成静态全量打包')
    ok(/query:\s*'\?raw'/.test(PAGE), 'glob 未用 query:?raw，加载不到文本')
  }],

  ['文档守卫：effect 里按 path 加载并防过期覆盖', () => {
    ok(/useEffect\(\(\)\s*=>/.test(PAGE), '缺少按需加载 effect')
    ok(/getDocLoader\(path\)/.test(PAGE), '未按 doc.path 取 loader')
    ok(/stale\s*=\s*true/.test(PAGE), '缺少 stale 标志，切文档会串台')
    ok(/doc\.raw/.test(PAGE), '乐享文档 doc.raw 分支丢失')
  }],

  ['项目文档守卫：34 份散落 md 路径真实存在且 key 唯一', () => {
    eq(PROJECT_DOCS.length, 34)
    const keys = new Set()
    for (const d of PROJECT_DOCS) {
      ok(!keys.has(d.key), `key 重复：${d.key}`)
      keys.add(d.key)
      ok(fs.existsSync(path.join(ROOT, d.path)), `文档不存在：${d.path}`)
      ok(d.name && !d.nameKey, `${d.key} 名称应中文直给`)
    }
    const allKeys = AI_GUIDE_DOCS.map((d) => d.key)
    eq(new Set(allKeys).size, allKeys.length, '全量文档 key 有重复')
  }],

  ['项目文档守卫：glob 覆盖每个 catalog path', () => {
    for (const d of PROJECT_DOCS) {
      const root = d.path.startsWith('tests/test-reports/')
        ? 'tests/test-reports'
        : d.path.split('/')[0]
      ok(PAGE.includes(`@root/${root}`), `glob 未覆盖 ${d.path}`)
    }
  }],

  ['分类守卫：AI 归 AI、项目归项目，六组顺序固定', () => {
    const values = AI_GUIDE_GROUPS.map((g) => g.value)
    /* 12/16 合并：原 production（生产实战）组并入 prod-updates（生产项目更新）——
       8 份生产文档（apm-agent 分支解析 + mobile-old 全链路 + 两项目解析 / 更新清单）
       共用一条 tabbar，排在 agent（协议）之后、lexiang（乐享）之前。 */
    const expected = ['general', 'agent', 'prod-updates', 'lexiang', 'project', 'report']
    eq(JSON.stringify(values), JSON.stringify(expected), '分组顺序被打乱（AI 类应在前、项目类在后）')
    ok(AI_GUIDE_GROUPS.some((g) => g.value === 'lexiang'), '乐享知识库分组丢失（目录接口守卫依赖它）')
    /* 生产项目更新组必须收齐原两组的 8 份文档，且 production 组已撤销 */
    const prod = AI_GUIDE_GROUPS.find((g) => g.value === 'prod-updates')
    eq(prod.docs.length, 8, '生产项目更新组应含 8 份文档（原生产实战 4 + 原生产更新 4）')
    for (const key of ['agentuimobileoldfullchain', 'apm-agent-master-branch', 'apm-agent-agui-branch', 'apm-agent-branches-compare', 'prod-analysis-dashboard', 'prod-analysis-bi', 'prod-update-dashboard', 'prod-update-bi']) {
      ok(prod.docs.some((d) => d.key === key), `生产项目更新组漏了 ${key}`)
    }
  }],

  ['分类守卫：跨组错配归位，归组后 key 全集不变', () => {
    const keyIn = (group, key) => group.docs.some((d) => d.key === key)
    const general = AI_GUIDE_GROUPS.find((g) => g.value === 'general')
    const agent = AI_GUIDE_GROUPS.find((g) => g.value === 'agent')
    const project = AI_GUIDE_GROUPS.find((g) => g.value === 'project')
    const report = AI_GUIDE_GROUPS.find((g) => g.value === 'report')
    /* A2UI 内容归协议组，不再混在通用 AI */
    ok(keyIn(agent, 'a2ui-frontend-data-flow'), 'A2UI 数据处理未归到协议组')
    ok(!keyIn(general, 'a2ui-frontend-data-flow'), 'A2UI 数据处理仍混在通用 AI 组')
    /* 项目实践手册归项目组，不再混在 AI 组 */
    for (const key of ['features', 'kb-qa-from-old-repo', 'chatbot-features', 'aiworkspace', 'crawlerguard']) {
      ok(keyIn(project, key), `${key} 未归到项目工程文档组`)
    }
    /* 测试报告独立成组，不混在项目文档组 */
    for (const d of REPORT_DOCS) ok(keyIn(report, d.key), `测试报告 ${d.key} 未独立成组`)
    eq(REPORT_DOCS.length, 4)
    /* 归组后五组 key 仍等于全量且唯一 */
    const grouped = AI_GUIDE_GROUPS.flatMap((g) => g.docs.map((d) => d.key))
    eq(grouped.length, AI_GUIDE_DOCS.length)
    eq(new Set(grouped).size, grouped.length, '归组后 key 有重复或遗漏')
    for (const d of AI_GUIDE_DOCS) ok(grouped.includes(d.key), `归组漏了 key ${d.key}`)
  }],
]
