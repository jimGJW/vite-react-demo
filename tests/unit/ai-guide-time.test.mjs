/**
 * AI 文档时间标注 + 正文交叉引用链接不变量
 * - 时间真源完整：catalog 每条本地文档都有 createdAt/updatedAt，格式与先后关系正确
 * - 时间三处一致：目录数据 / md 正文时间块 / 页面展示（meta + 顶部 + 文档 tabbar）同源
 * - 正文交叉引用：md 纯函数把 .md 引用转成 /ai-guide?doc= 链接，代码块与已有链接不误伤
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { eq, ok } from './harness.mjs'
import { DOC_TIME_META } from '../../src/features/agent-ui/backend/data/aiContent/docTimeMeta.js'
import { AI_GUIDE_CATALOG } from '../../src/features/agent-ui/backend/data/aiContent/aiGuide.js'
import {
  buildDocRefMap, linkifyDocRefTree, splitTextByRefs,
} from '../../src/pages/AiGuide/docRefLinks.js'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const DATE = /^\d{4}-\d{2}-\d{2}$/
const CATALOG_DOCS = AI_GUIDE_CATALOG.groups.flatMap((g) => g.docs || [])
const LOCAL_DOCS = CATALOG_DOCS.filter((d) => d.path && !d.path.startsWith('lexiang://'))
const MARK = '<!-- doc-time-meta -->'

export default [
  ['时间真源：每条本地归档文档都有合规的 createdAt / updatedAt', () => {
    ok(Object.keys(DOC_TIME_META).length >= 50, '时间真源条目偏少')
    for (const [p, tm] of Object.entries(DOC_TIME_META)) {
      ok(DATE.test(tm.createdAt), `${p} createdAt 格式错误：${tm.createdAt}`)
      ok(DATE.test(tm.updatedAt), `${p} updatedAt 格式错误：${tm.updatedAt}`)
      ok(tm.createdAt <= tm.updatedAt, `${p} 生成时间晚于升级时间`)
      ok(fs.existsSync(path.join(ROOT, p)), `${p} 文件不存在（真源有陈旧条目）`)
    }
  }],

  ['catalog 时间透传：本地文档带 createdAt+updatedAt，乐享带 updatedAt', () => {
    for (const d of LOCAL_DOCS) {
      const tm = DOC_TIME_META[d.path]
      ok(tm, `catalog 文档 ${d.key} 的路径 ${d.path} 未登记时间真源`)
      eq(d.createdAt, tm.createdAt, `${d.key} catalog createdAt 与真源不一致`)
      eq(d.updatedAt, tm.updatedAt, `${d.key} catalog updatedAt 与真源不一致`)
    }
    const lx = CATALOG_DOCS.filter((d) => d.path?.startsWith('lexiang://'))
    ok(lx.length > 0, 'catalog 应有乐享文档')
    for (const d of lx) ok(DATE.test(d.updatedAt || ''), `乐享文档 ${d.key} 缺 updatedAt`)
  }],

  ['md 正文顶部时间块：每份本地文档都有标记且与真源一致（幂等）', () => {
    for (const [p, tm] of Object.entries(DOC_TIME_META)) {
      const text = fs.readFileSync(path.join(ROOT, p), 'utf8')
      ok(text.includes(MARK), `${p} 缺正文时间块标记`)
      eq((text.match(new RegExp(MARK, 'g')) || []).length, 1, `${p} 时间块重复插入`)
      ok(text.includes(`生成时间：${tm.createdAt}`), `${p} 正文生成时间与真源不一致`)
      ok(text.includes(`最后升级修改：${tm.updatedAt}`), `${p} 正文升级时间与真源不一致`)
    }
  }],

  ['页面时间展示：顶部 + tabbar + meta 三处都同时有生成与升级时间 + 文档直达链接', () => {
    const page = fs.readFileSync(path.join(ROOT, 'src', 'pages', 'AiGuide', 'index.jsx'), 'utf8')
    /* 生成 / 升级 Tag 必须在顶部与 meta 两处都出现（顶部醒目 + 下方详情），故各 ≥2 次 */
    const createdTags = page.match(/生成 · \{doc\.createdAt\}/g) || []
    const updatedTags = page.match(/最后升级 · \{doc\.updatedAt\}/g) || []
    ok(createdTags.length >= 2, `顶部与 meta 都要有「生成」Tag（现 ${createdTags.length} 处）`)
    ok(updatedTags.length >= 2, `顶部与 meta 都要有「最后升级」Tag（现 ${updatedTags.length} 处）`)
    /* 顶部 actions 区块内两处时间并列（防止只在 meta 补齐、顶部遗漏）——截到顶部第一个 </Space> */
    const actionsStart = page.indexOf('actions={(')
    const actionsBlock = page.slice(actionsStart, page.indexOf('</Space>', actionsStart))
    ok(actionsBlock.includes('生成 · {doc.createdAt}'), '顶部 actions 缺生成时间')
    ok(actionsBlock.includes('最后升级 · {doc.updatedAt}'), '顶部 actions 缺最后升级时间')
    /* 文档 tabbar 标签同时挂生成与修改时间 */
    const tabbarBlock = page.slice(page.indexOf('二级：选具体文档'), page.indexOf("t('aiGuide.searchTitle')"))
    ok(tabbarBlock.includes('生成 {doc.createdAt}'), '文档 tabbar 标签缺生成时间')
    ok(tabbarBlock.includes('修改 {doc.updatedAt}'), '文档 tabbar 标签缺修改时间')
    ok(page.includes('ai-guide__doc-link'), '归档路径缺文档直达链接')
    ok(page.includes('/ai-guide?doc=${encodeURIComponent(doc?.key'), '文档直达链接未按 key 定位')
  }],

  ['时间字段配色：生成=黄、最后升级=红（顶部/meta/Tab/文档页统一）', () => {
    const page = fs.readFileSync(path.join(ROOT, 'src', 'pages', 'AiGuide', 'index.jsx'), 'utf8')
    const comp = fs.readFileSync(path.join(ROOT, 'src', 'components', 'DocTimeStamp', 'index.jsx'), 'utf8')
    const scss = fs.readFileSync(path.join(ROOT, 'src', 'pages', 'AiGuide', 'index.scss'), 'utf8')
    /* 顶部 + meta：生成 Tag 全用 gold，升级 Tag 全用 red，不允许残留旧 blue/volcano */
    eq((page.match(/<Tag color="gold">生成 · \{doc\.createdAt\}<\/Tag>/g) || []).length, 2, '顶部+meta 生成 Tag 应为 gold（2 处）')
    eq((page.match(/<Tag color="red">最后升级 · \{doc\.updatedAt\}<\/Tag>/g) || []).length, 2, '顶部+meta 升级 Tag 应为 red（2 处）')
    ok(!/color="(blue|volcano)">生成/.test(page), '生成 Tag 不应残留蓝色')
    ok(!/color="(blue|volcano)">最后升级/.test(page), '升级 Tag 不应残留橙红')
    /* 文档 tab 时间小字：生成挂 created 类、修改挂 updated 类 */
    ok(page.includes('ai-guide__time-created'), '文档 tab 生成时间缺配色类')
    ok(page.includes('ai-guide__time-updated'), '文档 tab 升级时间缺配色类')
    /* 其他文档页顶部组件同口径 */
    ok(comp.includes('<Tag color="gold">生成 · {tm.createdAt}</Tag>'), 'DocTimeStamp 生成 Tag 应为 gold')
    ok(comp.includes('<Tag color="red">最后升级 · {tm.updatedAt}</Tag>'), 'DocTimeStamp 升级 Tag 应为 red')
    /* SCSS 两种颜色类 + 选中态提亮，缺一则选中实底上会糊 */
    ok(/\.ai-guide__time-created\s*\{[^}]*--c-warning-text/.test(scss), '生成时间配色未用黄色变量')
    ok(/\.ai-guide__time-updated\s*\{[^}]*--c-danger/.test(scss), '升级时间配色未用红色变量')
    ok(scss.includes('.is-active .ai-guide__time-created'), '选中态缺提亮规则')
  }],

  ['buildDocRefMap：按文件名与路径映射到 key，跳过乐享', () => {
    const map = buildDocRefMap([
      { key: 'agentui', path: 'docs/AG-UI-A2UI-GUIDE.md' },
      { key: 'lx', path: 'lexiang://abc' },
      { key: 'root', path: 'README.md' },
    ])
    eq(map.get('AG-UI-A2UI-GUIDE.md'), 'agentui', '文件名映射失败')
    eq(map.get('docs/AG-UI-A2UI-GUIDE.md'), 'agentui', '路径映射失败')
    eq(map.get('README.md'), 'root', '根文档映射失败')
    eq(map.get('abc'), undefined, '乐享文档不应映射')
  }],

  ['splitTextByRefs：裸文本 .md 引用拆成 /ai-guide?doc= 链接', () => {
    const map = buildDocRefMap([{ key: 'agentui', path: 'docs/AG-UI-A2UI-GUIDE.md' }])
    const parts = splitTextByRefs('配套文档见 docs/AG-UI-A2UI-GUIDE.md 第 0 章', map)
    ok(parts && parts.length >= 2, '应拆出文本 + 链接')
    const link = parts.find((p) => p.type === 'link')
    ok(link, '未生成 link 节点')
    eq(link.url, '/ai-guide?doc=agentui', '链接 url 错误')
    eq(link.children[0].value, 'docs/AG-UI-A2UI-GUIDE.md', '链接文本应保留原文')
    eq(splitTextByRefs('没有任何引用的段落', map), null, '无引用应返回 null')
  }],

  ['linkifyDocRefTree：inlineCode 引用转链接，代码块与已有链接不误伤', () => {
    const map = buildDocRefMap([
      { key: 'agentui', path: 'docs/AG-UI-A2UI-GUIDE.md' },
      { key: 'proto', path: 'docs/AG-UI-A2UI-PROTOCOL-1.0.md' },
    ])
    const tree = {
      type: 'root',
      children: [
        { type: 'paragraph', children: [{ type: 'text', value: '见 ' }, { type: 'inlineCode', value: 'docs/AG-UI-A2UI-GUIDE.md' }] },
        { type: 'paragraph', children: [{ type: 'text', value: '常规文本不转' }] },
        { type: 'code', value: 'docs/AG-UI-A2UI-GUIDE.md' }, // 代码块：无 children，不应被遍历
        { type: 'paragraph', children: [{ type: 'link', url: 'https://x', children: [{ type: 'text', value: 'AG-UI-A2UI-PROTOCOL-1.0.md' }] }] },
      ],
    }
    linkifyDocRefTree(tree, map)
    const inlineLink = tree.children[0].children.find((n) => n.type === 'link')
    ok(inlineLink, 'inlineCode 引用应转成链接')
    eq(inlineLink.url, '/ai-guide?doc=agentui', 'inlineCode 链接 url 错误')
    eq(tree.children[1].children[0].type, 'text', '常规文本不应变化')
    eq(tree.children[2].type, 'code', '代码块节点类型不应变化')
    eq(tree.children[3].children[0].url, 'https://x', '已有链接不应被改写')
    eq(tree.children[3].children[0].children[0].type, 'text', '已有链接内部不应嵌套链接')
  }],
]
