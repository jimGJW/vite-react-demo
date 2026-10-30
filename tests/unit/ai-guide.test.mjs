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
    length(base, 31)
  }],
  ['文档中心：页面注册 5 份 docs（?raw 导入且文件存在）', () => {
    const page = fs.readFileSync(path.join(ROOT, 'src', 'pages', 'AiGuide', 'index.jsx'), 'utf8')
    const DOC_FILES = [
      'FRONTEND-AI-GUIDE.md', 'FEATURES.md', 'AI-KNOWLEDGE-BASE.md', 'AI-PITFALLS.md', 'AI-FAQ-TRIAGE.md',
    ]
    for (const f of DOC_FILES) {
      ok(fs.existsSync(path.join(ROOT, 'docs', f)), `docs/${f} 不存在`)
      ok(page.includes(`@root/docs/${f}?raw`), `页面未注册 docs/${f}`)
    }
  }],
]
