/**
 * 内容防抓取守卫（零依赖）
 * ===============================================================
 * 声明式防护是君子协定，守卫只保证配置没被误删或只改一半：
 *  1. 本地 AI 工具 ignore 三件套存在且字节一致；
 *  2. robots.txt 显式拒绝主流 AI 爬虫与其余爬虫；
 *  3. Vite 同时输出 noindex 响应头与静态 meta；
 *  4. canary token 固定、手册与页面都展示、文档中心可直达。
 */
import fs from 'node:fs'
import path from 'node:path'
import { eq, ok } from './harness.mjs'
import { CANARY_TOKEN, CANARY_SEARCH_URL, CANARY_DOC_KEY } from '../../src/lib/crawlerGuard/canary.js'

const ROOT = path.resolve(import.meta.dirname, '../..')
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8')

const IGNORE_FILES = ['.cursorignore', '.claudeignore', '.windsurferignore']
const AI_BOTS = [
  'GPTBot', 'ClaudeBot', 'anthropic-ai', 'CCBot',
  'Google-Extended', 'Bytespider', 'PerplexityBot',
]

export default [
  ['本地 AI 工具 ignore 三件套存在且字节一致', () => {
    const texts = IGNORE_FILES.map((f) => read(f))
    for (const t of texts) {
      ok(t.includes('.env'), '必须排除 .env')
      ok(t.includes('.npmrc'), '必须排除 .npmrc（可能含 token）')
      ok(t.includes('*.pem'), '必须排除证书私钥')
      ok(t.includes('node_modules/'), '必须排除 node_modules')
    }
    eq(texts[1], texts[0], '.claudeignore 与 .cursorignore 不一致')
    eq(texts[2], texts[0], '.windsurferignore 与 .cursorignore 不一致')
  }],

  ['robots.txt 显式拒绝主流 AI 爬虫与其余爬虫', () => {
    const robots = read('public/robots.txt')
    for (const bot of AI_BOTS) {
      ok(new RegExp(`User-agent:\\s*${bot}[\\s\\S]*?Disallow:\\s*/`).test(robots), `${bot} 未被禁止`)
    }
    ok(/User-agent:\s*\*\s*\nDisallow:\s*\//.test(robots), '未对所有爬虫声明 Disallow')
  }],

  ['Vite 同时输出 noindex 响应头与静态 meta', () => {
    const vite = read('vite.config.js')
    ok(vite.includes("res.setHeader('X-Robots-Tag', ROBOTS_DIRECTIVE)"), 'dev 响应头缺失')
    ok(vite.includes('name="robots"'), '静态产物 meta 缺失')
    ok(vite.includes('noindex, nofollow, noarchive, nosnippet'), 'noindex 指令不完整')
    ok(vite.includes('noindexResponses(),'), '插件未挂进 plugins')
  }],

  ['canary token 固定，且手册、页面、文档中心注册、侧边栏不重复', () => {
    eq(CANARY_TOKEN, 'CNRY-8f4b-2026-v1-guard', 'token 改动会断掉历史溯源链')
    ok(CANARY_SEARCH_URL.includes(CANARY_TOKEN), '搜索链接没带精确 token')
    eq(CANARY_DOC_KEY, 'crawlerguard')

    const doc = read('docs/PROJECT-CRAWLER-GUARD.md')
    ok(doc.includes(CANARY_TOKEN), '手册没写 token')

    const catalog = read('src/features/agent-ui/backend/data/aiContent/aiGuide.js')
    ok(catalog.includes(`key: '${CANARY_DOC_KEY}'`), '文档中心未注册')
    ok(catalog.includes('docs/PROJECT-CRAWLER-GUARD.md'), 'catalog 没指向手册')

    const layout = read('src/layouts/Layout.jsx')
    /* 12/15 定稿：文档只在 /ai-guide 页内 tab 索引，侧边栏不再铺 ?doc= 菜单项
       （注释里仍可能提到历史深链举例，故按真实 key 精确断言） */
    /* 12/16 定稿：侧栏 6 个「分类级」menu 各带一个 ?doc= 深链，对齐页面一级分类 tabbar。 */
    eq((layout.match(/key: '\/ai-guide\?doc=/g) || []).length, 6, '侧栏应恰好 6 个分类级 ?doc= 深链')

    const page = read('src/pages/AiWorkspace/index.jsx')
    ok(page.includes('CANARY_TOKEN'), '工作台页面没展示溯源标识')
    ok(page.includes('workspace-page__canary'), '页面缺少溯源卡片样式锚点')
  }],
]
