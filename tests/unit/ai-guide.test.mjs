/**
 * 前端 AI 指南页（/ai-guide）不变量
 * - Markdown 章节切分器：按二级标题切分、id 稳定、块过滤生效
 * - 归档文档本体：章节数量、关键内容存在、表格与列表统计非零
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { eq, ok, length } from './harness.mjs'
import {
  countListItems, countTableRows, filterBlocks, slugify, splitBlocks, splitSections,
} from '../../src/lib/markdownSections.js'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const DOC_PATH = path.join(ROOT, 'docs', 'FRONTEND-AI-GUIDE.md')
const DOC = fs.readFileSync(DOC_PATH, 'utf8')

export default [
  ['归档文档存在且结构完整（标题 / 六大章节 / 归档信息）', () => {
    ok(fs.existsSync(DOC_PATH), 'docs/FRONTEND-AI-GUIDE.md 不存在')
    ok(DOC.startsWith('# '), '文档应以一级标题开头')
    const sections = splitSections(DOC)
    ok(sections.length >= 9, `章节数应不少于 9，实际 ${sections.length}`)
    const titles = sections.map((s) => s.title)
    for (const need of ['能力地图', '学习篇', '使用篇', '选型速查', '协议速查', '反模式', '归档索引']) {
      ok(titles.some((x) => x.includes(need)), `缺少章节：${need}`)
    }
    ok(DOC.includes('docs/FRONTEND-AI-GUIDE.md'), '文档应包含自身归档路径')
  }],
  ['章节切分：正文非空、id 唯一且带序号', () => {
    const sections = splitSections(DOC)
    const ids = sections.map((s) => s.id)
    eq(new Set(ids).size, ids.length, '章节 id 重复')
    for (const s of sections) {
      ok(s.id.startsWith('sec-'), `章节 id 应以 sec- 开头：${s.id}`)
      ok(s.body.length > 0, `章节正文为空：${s.title || '(前言)'}`)
    }
    eq(sections[0].title, '', '第 0 章应为前言（无二级标题）')
  }],
  ['块级过滤：命中才保留，空关键词原样返回', () => {
    const blocks = splitBlocks('第一块内容\n\n第二块 AbortController\n\n第三块')
    eq(blocks.length, 3, '应切成 3 块')
    eq(filterBlocks(blocks, '').length, 3, '空关键词应原样返回')
    eq(filterBlocks(blocks, 'abort').length, 1, '大小写不敏感命中')
    eq(filterBlocks(blocks, '不存在的词').length, 0, '无命中应为空')
  }],
  ['slugify：中文保留、符号转连字符、首尾去横线', () => {
    eq(slugify('  §2 学习篇 · 十八要点 ', 1), 'sec-2-2-学习篇-十八要点')
    eq(slugify('', 0), 'sec-1')
  }],
  ['文档统计：表格行与列表项均非零（KPI 展示依赖）', () => {
    ok(countTableRows(DOC) > 20, '表格行数偏少，KPI 会失真')
    ok(countListItems(DOC) > 20, '列表项数偏少，KPI 会失真')
  }],
  ['页面路由与导航已注册', () => {
    const app = fs.readFileSync(path.join(ROOT, 'src', 'App.jsx'), 'utf8')
    ok(app.includes('path="ai-guide"'), 'App.jsx 缺少 /ai-guide 路由')
    ok(app.includes('./pages/AiGuide/index.jsx'), 'App.jsx 缺少 AiGuide 懒加载')
    const layout = fs.readFileSync(path.join(ROOT, 'src', 'layouts', 'Layout.jsx'), 'utf8')
    /* 12/16：总入口已去掉，侧栏改为 6 个分类级 ?doc= 深链，均为 /ai-guide 路由 */
    ok((layout.match(/key: '\/ai-guide(\?doc=)?/g) || []).length >= 6, '侧边栏缺少 /ai-guide 分类入口')
  }],
  ['i18n：aiGuide 命名空间 10 语种齐备且键一致', () => {
    const LANGS = ['zh-CN', 'zh-TW', 'en', 'ja', 'ko', 'de', 'fr', 'th', 'mn', 'bo']
    let base = null
    for (const lang of LANGS) {
      const p = path.join(ROOT, 'src', 'i18n', 'locales', lang, 'aiGuide.json')
      ok(fs.existsSync(p), `${lang} 缺 aiGuide.json`)
      const obj = JSON.parse(fs.readFileSync(p, 'utf8'))
      const keys = Object.keys(obj).sort()
      if (!base) base = keys
      eq(keys.length, base.length, `${lang} 的 aiGuide 键数与基准不一致`)
      for (const k of base) ok(keys.includes(k), `${lang} 缺键 ${k}`)
    }
    /* 32 → 33 → 34 → 35 → 36 → 37 → 39 → 40 → 41：案例手册 / 分层说明 / 分层学习手册 /
       处理逻辑与流程规则 / 会话全链路案例 / 切换器分两组 / 一级分组标签 / 协议 vs 传统形式对照 */
    length(base, 41)
  }],
  ['文档中心：18 份 docs 由后端下发清单、前端按路径按需加载正文', () => {
    const page = fs.readFileSync(path.join(ROOT, 'src', 'pages', 'AiGuide', 'index.jsx'), 'utf8')
    const globDecl = page.slice(page.indexOf('import.meta.glob'), page.indexOf('import.meta.glob') + 120)
    const registry = fs.readFileSync(path.join(ROOT, 'src/features/agent-ui/backend/data/aiContent/aiGuide.js'), 'utf8')
    const DOC_FILES = [
      'FRONTEND-AI-GUIDE.md', 'FEATURES.md', 'AI-KNOWLEDGE-BASE.md', 'AI-PITFALLS.md', 'AI-FAQ-TRIAGE.md',
      'AG-UI-A2UI-GUIDE.md', 'AG-UI-A2UI-CASES.md', 'AG-UI-A2UI-LAYERS.md', 'AG-UI-A2UI-LEARNING.md',
      'A2UI-AGUI-PIPELINE.md', 'AG-UI-A2UI-SESSION-CASE.md', 'AGUI-A2UI-VS-LEGACY-COMPARE.md',
      'AGUI-A2UI-AGENTLAB-FILE-MAP.md', 'AGUI-A2UI-THREE-LISTS.md',
      'A2UI-FRONTEND-DATA-FLOW.md', 'KB-QA-KNOWLEDGE-FROM-OLD-REPO.md', 'CHATBOT-FEATURES-REUSE.md',
      'AI-FRONTEND-PATTERNS-FULL-COMPARE.md',
    ]
    for (const f of DOC_FILES) {
      ok(fs.existsSync(path.join(ROOT, 'docs', f)), `docs/${f} 不存在`)
      ok(registry.includes(`docs/${f}`), `后端清单未登记 docs/${f}`)
      ok(globDecl.includes('@root/docs/*.md'), `glob 未覆盖 docs/${f}（应整目录按需加载）`)
    }
    ok(page.includes("useCatalog('ai-guide')"), '页面没走目录接口')
    ok(page.includes('getDocLoader(doc.path)'), '页面没有按后端路径加载正文')
  }],

  ['侧边栏「AI 文档 / AI 助手 / AI Agent 实验场 / Agent 框架接入」：AI 相关分组排前面，齐全且不重号', () => {
    const layout = fs.readFileSync(path.join(ROOT, 'src', 'layouts', 'Layout.jsx'), 'utf8')

    /* AI 相关分组排在最前面（紧跟首页）；12/15 起「AI 文档」是第一个分组 */
    const aidocsIdx = layout.indexOf("key: 'group-aidocs'")
    const aiIdx = layout.indexOf("key: 'group-ai'")
    const agentlabIdx = layout.indexOf("key: 'group-agentlab'")
    const agentscopeIdx = layout.indexOf("key: 'group-agentscope'")
    ok(aidocsIdx > 0, 'Layout.jsx 缺少 group-aidocs 分组')
    /* 12/16 定稿：aidocs → agentlab → agentscope → group-ai（智能交互）；chatbot 归 agentlab */
    ok(agentlabIdx > aidocsIdx, 'group-agentlab 应在 group-aidocs 之后')
    ok(agentscopeIdx > agentlabIdx, 'group-agentscope 应在 group-agentlab 之后')
    ok(aiIdx > agentscopeIdx, 'group-ai（智能交互）应挪到 group-agentscope 之后')

    /* NAV_GROUP_KEYS 顺序与页面一致；二级子菜单不能混进顶层手风琴 key */
    ok(layout.includes("'group-aidocs', 'group-agentlab'"), 'NAV_GROUP_KEYS 里 group-agentlab 应紧跟 group-aidocs')
    ok(layout.includes("'group-agentscope', 'group-ai'"), 'NAV_GROUP_KEYS 里 group-ai（智能交互）应在 group-agentscope 之后')
    ok(layout.includes("'group-ai', 'group-learn'"), 'NAV_GROUP_KEYS 里 group-learn 应紧跟 group-ai（智能交互）之后')
    const navGroupBlock = layout.slice(
      layout.indexOf('const NAV_GROUP_KEYS'),
      layout.indexOf(']', layout.indexOf('const NAV_GROUP_KEYS')),
    )
    for (const nested of ['group-aidocs-split', 'group-aidocs-prod', 'group-aidocs-proto']) {
      ok(!navGroupBlock.includes(nested), `二级子菜单 ${nested} 不应混进 NAV_GROUP_KEYS`)
    }
    /* 12/16：group-ai（智能交互）插在 agentscope 与 learn 之间 */

    /* group-aidocs：整站最前的一级入口，menu 与页面一级分类 tabbar 一一对应（12/16 定稿）。
       6 个分类 menu 各带 ?doc=<代表文档 key>，无裸总入口（用户要求去掉「AI 开发文档中心」）。 */
    const aidocsBlock = layout.slice(aidocsIdx, layout.indexOf('key: \'group-agentlab\'', aidocsIdx))
    ok(!aidocsBlock.includes("key: '/ai-guide'"), '「AI 开发文档中心」总入口应已去掉')
    const classKeys = [
      'guide', 'agentui', 'prod-analysis-dashboard', 'lx-nav', 'features', 'report-page-list',
    ]
    for (const key of classKeys) {
      ok(aidocsBlock.includes(`key: '/ai-guide?doc=${key}'`), `「AI 文档」缺少分类 menu ?doc=${key}`)
    }
    const docDeepLinks = aidocsBlock.match(/\/ai-guide\?doc=/g) || []
    eq(docDeepLinks.length, 6, '侧栏分类 menu 应恰好 6 个 ?doc= 深链，实际 ' + docDeepLinks.length)
    ok(!/key: 'group-aidocs-(split|prod|proto)'/.test(layout), 'AI 文档不该再有二级子菜单（分类都在页面 tab 内）')
    /* 六范式案例页归「Agent 框架」，不在 AI 文档组 */
    for (const route of ['/backend-patterns', '/pattern-typed-contract', '/pattern-sdui']) {
      ok(!aidocsBlock.includes(`key: '${route}'`), `${route} 不该出现在侧栏 AI 文档分组（归 Agent 框架）`)
    }
    /* 两份生产取证页按用户要求仍留在 AI 文档组 */
    for (const route of ['/apm-agent-branches', '/agui-mobile-old']) {
      ok(aidocsBlock.includes(`key: '${route}'`), `${route} 应保留在侧栏 AI 文档分组`)
    }

    /* group-ai（智能交互）：12/16 改名 + 挪到 agentscope 之后；chatbot 已移走，剩三项 */
    const aiBlock = layout.slice(aiIdx, layout.indexOf('key: \'group-learn\'', aiIdx))
    ok(layout.includes("label: '智能交互'"), 'group-ai 应改名为「智能交互」')
    for (const route of ['/share', '/voice', '/agent']) {
      ok(aiBlock.includes(`key: '${route}'`), `「智能交互」缺少 ${route}`)
    }
    ok(!aiBlock.includes(`key: '/chatbot'`), 'chatbot 不该留在智能交互组')

    /* group-agentlab：可操作演示页 + 对话助手 chatbot，全部平铺一级（无二级子菜单） */
    const agentlabBlock = layout.slice(agentlabIdx, layout.indexOf('key: \'group-agentscope\'', agentlabIdx))
    for (const route of ['/chatbot', '/ag-ui', '/ag-ui-cases', '/a2ui', '/a2ui-cases', '/ai-workspace', '/agent-lab', '/kb-qa']) {
      ok(agentlabBlock.includes(`key: '${route}'`), `「AI Agent 实验场」缺少 ${route}`)
      const all = layout.match(new RegExp(`key: '${route}'`, 'g')) || []
      eq(all.length, 1, `${route} 只应出现在一个菜单分组里（现在 ${all.length} 处）`)
    }
    ok(!/key: 'group-agentlab-/.test(agentlabBlock), '实验场不该再有二级子菜单（文档 / 模式说明已上移 AI 文档）')
    /* 文档链接与模式页已全部上移到「AI 文档」分组，这里不再重复 */
    ok(!agentlabBlock.includes('/ai-guide?doc='), '协议文档链接应只出现在「AI 文档」分组，不在实验场重复')

    /* group-agentscope：三个 Agent 框架 + Microsoft IQ 平台接入演示页（结束于 group-learn） */
    const agentscopeBlock = layout.slice(agentscopeIdx, layout.indexOf('key: \'group-learn\'', agentscopeIdx))
    for (const route of ['/agent-scope', '/haeness-agent', '/react-agent', '/msiq']) {
      ok(agentscopeBlock.includes(`key: '${route}'`), `「Agent 框架」缺少 ${route}`)
      const all = layout.match(new RegExp(`key: '${route}'`, 'g')) || []
      eq(all.length, 1, `${route} 只应出现在一个菜单分组里（现在 ${all.length} 处）`)
    }

    /* 智学馆：12/15 起只留纯学习向入口，AI 文档已上移到「AI 文档」分组 */
    const learnIdx = layout.indexOf("key: 'group-learn'")
    const learnBlock = layout.slice(learnIdx, layout.indexOf('key: \'group-zhen\'', learnIdx))
    ok(learnBlock.includes("key: '/react-hooks'"), '智学馆应保留 React Hooks 教学')
    ok(learnBlock.includes("key: '/functions'"), '智学馆应保留函数图谱')
    ok(!learnBlock.includes("key: '/ai-guide'"), 'AI 指南已上移到「AI 文档」分组，不应在智学馆重复')
    ok(!learnBlock.includes('/agui-mobile-old'), '生产链路全解已上移，不应在智学馆重复')
    ok(!learnBlock.includes('/apm-agent-branches'), '双分支解析已上移，不应在智学馆重复')

    /* 页面两级 tab：一级选分类（弱化、不吸顶）、二级选文档（唯一吸顶） */
    const page = fs.readFileSync(path.join(ROOT, 'src', 'pages', 'AiGuide', 'index.jsx'), 'utf8')
    ok(page.includes('const groupOptions'), '页面缺少一级「文档分类」tab（应由目录下发）')
    ok(page.includes('ai-guide__group-nav'), '一级 tab 应走弱化样式类，与二级拉开主次')
    eq((page.match(/^\s+sticky$/gm) || []).length, 1, '只允许二级文档 tab 吸顶（两条都 sticky 会叠层）')
    ok(page.includes("groups.find((g) => g.value === group)?.docs"), '二级 tab 应按接口下发的当前分组过滤文档')

    /* 文档 key 与 URL 真源一致：页面用 ?doc= 定位；侧边栏选中态兼容历史 ?doc= 深链 */
    ok(page.includes("searchParams.get('doc')"), '页面应以 ?doc= 作为文档定位真源')
    ok(layout.includes('${pathname}${search}'), '侧边栏选中态需按「路径 + 查询串」比对（兼容历史深链）')
    ok(layout.includes('collectKeys(navItems)'), '选中态需递归收集菜单 key')
    /* 12/15 定稿：保留 NESTED_GROUP_PARENT 机制（accordionKeys 依赖它过滤），
       但全站已无二级子菜单 —— 旧的三组 AI 文档子菜单 key 必须从机制里清空 */
    ok(layout.includes('NESTED_GROUP_PARENT'), '应保留二级子菜单父级过滤机制（accordionKeys 依赖）')
    ok(!layout.includes("'group-aidocs-split': 'group-aidocs'"), '分离模式二级 key 应已清空')
    ok(!layout.includes("'group-aidocs-prod': 'group-aidocs'"), '生产实战二级 key 应已清空')
    ok(!layout.includes("'group-aidocs-proto': 'group-aidocs'"), '协议文档二级 key 应已清空')
    ok(!layout.includes("'group-agentlab-proto'"), '实验场二级子菜单 group-agentlab-proto 应已撤销')
    ok(!layout.includes("'group-agentlab-scene'"), '实验场二级子菜单 group-agentlab-scene 应已撤销')
    ok(!layout.includes("'group-agentlab-split'"), '实验场二级子菜单 group-agentlab-split 应已上移 AI 文档')
  }],
]
