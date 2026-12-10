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
    ok(layout.includes("key: '/ai-guide'"), '侧边栏缺少 /ai-guide 入口')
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

  ['侧边栏「AI 助手 / AI Agent 实验场 / Agent 框架接入」：AI 相关分组排前面，齐全且不重号', () => {
    const layout = fs.readFileSync(path.join(ROOT, 'src', 'layouts', 'Layout.jsx'), 'utf8')

    /* AI 相关分组排在最前面（紧跟首页） */
    const aiIdx = layout.indexOf("key: 'group-ai'")
    const agentlabIdx = layout.indexOf("key: 'group-agentlab'")
    const agentscopeIdx = layout.indexOf("key: 'group-agentscope'")
    ok(aiIdx > 0, 'Layout.jsx 缺少 group-ai 分组')
    ok(agentlabIdx > aiIdx, 'group-agentlab 应在 group-ai 之后')
    ok(agentscopeIdx > agentlabIdx, 'group-agentscope 应在 group-agentlab 之后')

    /* NAV_GROUP_KEYS 顺序与页面一致；二级子菜单不能混进顶层手风琴 key */
    ok(layout.includes("'group-ai', 'group-agentlab'"), 'NAV_GROUP_KEYS 里 group-agentlab 应紧跟 group-ai')
    const navGroupBlock = layout.slice(
      layout.indexOf('const NAV_GROUP_KEYS'),
      layout.indexOf(']', layout.indexOf('const NAV_GROUP_KEYS')),
    )
    ok(!navGroupBlock.includes('group-agentlab-docs'), '二级子菜单 group-agentlab-docs 不应混进 NAV_GROUP_KEYS')
    ok(!navGroupBlock.includes('group-agentlab-split'), '二级子菜单 group-agentlab-split 不应混进 NAV_GROUP_KEYS')
    ok(layout.includes("'group-agentscope', 'group-learn'"), 'NAV_GROUP_KEYS 里 group-learn 应紧跟 group-agentscope 之后')

    /* group-ai：四个 AI 助手页面 */
    const aiBlock = layout.slice(aiIdx, layout.indexOf('key: \'group-learn\'', aiIdx))
    for (const route of ['/chatbot', '/share', '/voice', '/agent']) {
      ok(aiBlock.includes(`key: '${route}'`), `「AI 助手」缺少 ${route}`)
    }

    /* group-agentlab：三个演示页 + 配套文档链接 */
    const agentlabBlock = layout.slice(agentlabIdx, layout.indexOf('key: \'group-agentscope\'', agentlabIdx))
    for (const route of ['/ag-ui', '/a2ui', '/agent-lab', '/kb-qa']) {
      ok(agentlabBlock.includes(`key: '${route}'`), `「AI Agent 实验场」缺少 ${route}`)
      const all = layout.match(new RegExp(`key: '${route}'`, 'g')) || []
      eq(all.length, 1, `${route} 只应出现在一个菜单分组里（现在 ${all.length} 处）`)
    }
    ok(agentlabBlock.includes("key: 'group-agentlab-docs'"), '协议文档应收进可展开的子菜单，不与演示页平铺')
    const docsBlock = agentlabBlock.slice(agentlabBlock.indexOf("key: 'group-agentlab-docs'"))
    ok(docsBlock.includes('/ai-guide?doc=agentuithreelists'), '子菜单缺少三张清单速查链接')
    ok(docsBlock.includes("/ai-guide?doc=agentui"), '子菜单缺少 AG-UI 指南链接')
    ok(docsBlock.includes("/ai-guide?doc=agentuicases"), '子菜单缺少 AG-UI 案例手册链接')
    ok(docsBlock.includes("/ai-guide?doc=agentuilayers"), '子菜单缺少 AG-UI 分层链接')
    ok(docsBlock.includes("/ai-guide?doc=agentuilearning"), '子菜单缺少 AG-UI 分层学习手册链接')
    ok(docsBlock.includes("/ai-guide?doc=agentuipipeline"), '子菜单缺少 AG-UI 处理逻辑链接')
    ok(docsBlock.includes("/ai-guide?doc=agentuisessioncase"), '子菜单缺少 AG-UI 会话案例链接')
    ok(docsBlock.includes("/ai-guide?doc=agentuicompare"), '子菜单缺少协议对照链接')
    ok(docsBlock.includes("/ai-guide?doc=agentuifilemap"), '子菜单缺少文件地图链接')
    ok(!docsBlock.includes('/ai-guide?doc=guide'), '通用 AI 指南应留在智学馆，不在协议文档子菜单里重复')

    /* group-agentscope：三个 Agent 框架 + Microsoft IQ 平台接入演示页（结束于 group-learn） */
    const agentscopeBlock = layout.slice(agentscopeIdx, layout.indexOf('key: \'group-learn\'', agentscopeIdx))
    for (const route of ['/agent-scope', '/haeness-agent', '/react-agent', '/msiq']) {
      ok(agentscopeBlock.includes(`key: '${route}'`), `「Agent 框架」缺少 ${route}`)
      const all = layout.match(new RegExp(`key: '${route}'`, 'g')) || []
      eq(all.length, 1, `${route} 只应出现在一个菜单分组里（现在 ${all.length} 处）`)
    }

    /* 智学馆：通用 AI 指南留在智学馆，不与协议文档子菜单重复入口 */
    const learnIdx = layout.indexOf("key: 'group-learn'")
    const learnBlock = layout.slice(learnIdx, layout.indexOf('key: \'group-zhen\'', learnIdx))
    ok(learnBlock.includes("key: '/ai-guide'"), '通用 AI 指南应留在智学馆')

    /* 页面两级 tab：一级选分类（弱化、不吸顶）、二级选文档（唯一吸顶） */
    const page = fs.readFileSync(path.join(ROOT, 'src', 'pages', 'AiGuide', 'index.jsx'), 'utf8')
    ok(page.includes('const groupOptions'), '页面缺少一级「文档分类」tab（应由目录下发）')
    ok(page.includes('ai-guide__group-nav'), '一级 tab 应走弱化样式类，与二级拉开主次')
    eq((page.match(/^\s+sticky$/gm) || []).length, 1, '只允许二级文档 tab 吸顶（两条都 sticky 会叠层）')
    ok(page.includes("groups.find((g) => g.value === group)?.docs"), '二级 tab 应按接口下发的当前分组过滤文档')

    /* 文档 key 必须与 URL 真源一致：页面用 ?doc= 定位，菜单也用 ?doc= 定位 */
    ok(page.includes("searchParams.get('doc')"), '页面应以 ?doc= 作为文档定位真源')
    ok(layout.includes('${pathname}${search}'), '侧边栏选中态需按「路径 + 查询串」比对（否则进文档后不高亮）')
    ok(layout.includes('collectKeys(navItems)'), '选中态需递归收集嵌套子菜单的 key')
    ok(layout.includes("key: 'group-agentlab-docs'"), '协议文档子菜单必须存在')
    ok(layout.includes('NESTED_GROUP_PARENT'), '二级子菜单需登记父级，切换顶层分组时才不会残留')
  }],
]
