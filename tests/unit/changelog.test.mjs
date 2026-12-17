import { eq, length, ok, deepEq } from './harness.mjs'
import { pickText } from '../../src/i18n/translate.mjs'
import {
  RELEASES, getRelease, ROUTE_LATEST, ROUTE_RELEASES, TOTAL_CHANGES,
  FRESH_DAYS, FRESH_RELEASE_IDS, isFreshRelease,
} from '../../src/components/Changelog/releases.js'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const LOCALE_DIR = path.join(ROOT, 'src', 'i18n', 'locales')
const LANGS = ['zh-CN', 'zh-TW', 'en', 'ja', 'ko', 'de', 'fr', 'th', 'mn', 'bo']
const HAS_CJK = /[一-鿿]/

export default [
  ['批次数量与顺序正确', () => {
    length(RELEASES, 21)
    eq(RELEASES[0].id, 'r1')
    eq(RELEASES[7].id, 'r8')
    eq(RELEASES[8].id, 'r9')
    eq(RELEASES[9].id, 'r10')
    eq(RELEASES[10].id, 'r11')
    eq(RELEASES[11].id, 'r12')
    /* r18 是 11/09 的补登记批次，按真实提交日插在 r12(11/03) 与 r13(11/19) 之间 */
    eq(RELEASES[12].id, 'r18')
    eq(RELEASES[13].id, 'r13')
    eq(RELEASES[14].id, 'r14')
    eq(RELEASES[15].id, 'r15')
    eq(RELEASES[16].id, 'r16')
    eq(RELEASES[17].id, 'r17')
    eq(RELEASES[18].id, 'r19')
    eq(RELEASES[19].id, 'r20')
    eq(RELEASES[20].id, 'r21')
    /* AGUI/A2UI + 三框架 + 文档更新都是 11/19 同日提交，合并为单一 r13（无虚构的 11-12）。
       r14 是 11/20 新增的 Microsoft IQ 案例，真实存在，与早先移除的虚构 r14/11-12 无关；
       r15 是 11/23 结合培训幻灯片的知识点丰满批次 */
    eq(getRelease('r18').date, '2026-11-09')
    eq(getRelease('r14').date, '2026-11-20')
    eq(getRelease('r15').date, '2026-11-23')
    eq(getRelease('r16').date, '2026-11-24')
    eq(getRelease('r17').date, '2026-12-03')
    eq(getRelease('r19').date, '2026-12-04')
    eq(getRelease('r20').date, '2026-12-10')
    eq(getRelease('r21').date, '2026-12-17')
  }],
  ['getRelease 按 id 查找 / 缺失返回 null', () => {
    eq(pickText(getRelease('r2').title, 'zh-CN'), '核心 API 演示 + 验证体系')
    eq(getRelease('r4').short, '9/30')
    eq(getRelease('r5').short, '10/10')
    eq(getRelease('nope'), null)
  }],
  ['字段格式统一：每个批次都有 short/label/date/color/commit，且 date 互不相同（同日已合并）', () => {
    const dates = new Set()
    for (const r of RELEASES) {
      ok(typeof r.short === 'string' && /^\d{1,2}\/\d{1,2}$/.test(r.short), `release ${r.id} short 不是 M/D 格式`)
      ok(/^\d{4}-\d{2}-\d{2}$/.test(r.label) && r.label === r.date, `release ${r.id} label/date 不是或不同为 YYYY-MM-DD`)
      ok(typeof r.color === 'string' && r.color.startsWith('#'), `release ${r.id} color 缺失`)
      ok(typeof r.commit === 'string' && r.commit.length > 0, `release ${r.id} commit 缺失`)
      ok(!dates.has(r.date), `release ${r.id} 与其他批次同日期（同日改动必须合并为一个批次）`)
      dates.add(r.date)
    }
  }],
  ['批次配色互不相同（同一时间轴里颜色明显区分）', () => {
    const colors = RELEASES.map((r) => r.color)
    eq(new Set(colors).size, colors.length, '存在重复配色')
  }],
  ['批次配色相邻明显区分（时间轴上下两批不撞色）', () => {
    // 与 releases.js 的 withDistinctColors 同一判定：RGB 欧氏距离 < 100 视为相邻撞色
    const dist = (a, b) => {
      const pa = parseInt(a.slice(1), 16)
      const pb = parseInt(b.slice(1), 16)
      return Math.sqrt((((pa >> 16) & 255) - ((pb >> 16) & 255)) ** 2
        + (((pa >> 8) & 255) - ((pb >> 8) & 255)) ** 2
        + ((pa & 255) - (pb & 255)) ** 2)
    }
    for (let i = 1; i < RELEASES.length; i += 1) {
      const d = dist(RELEASES[i - 1].color, RELEASES[i].color)
      ok(d >= 100, `相邻批次 ${RELEASES[i - 1].id}(${RELEASES[i - 1].color}) 与 ${RELEASES[i].id}(${RELEASES[i].color}) 距离 ${Math.round(d)} < 100，上下颜色区分不明显`)
    }
  }],
  ['「新」标红窗口不变量：FRESH_RELEASE_IDS ⊆ 批次集合，且与日期窗口一致', () => {
    ok(FRESH_DAYS >= 1 && FRESH_DAYS <= 30, 'FRESH_DAYS 应在 1~30 天')
    for (const id of FRESH_RELEASE_IDS) ok(getRelease(id) !== null, `fresh id ${id} 不是真实批次`)
    const DAY = 24 * 60 * 60 * 1000
    const now = Date.now()
    for (const r of RELEASES) {
      const fresh = now - new Date(`${r.date}T00:00:00`).getTime() < FRESH_DAYS * DAY
      eq(isFreshRelease(r.id), fresh, `release ${r.id} 的 fresh 判定与日期窗口不一致`)
    }
    eq(isFreshRelease('r0-nope'), false)
  }],
  ['每条 release / change 的 title / desc 双语齐备（zh-CN + en 双稿）', () => {
    for (const r of RELEASES) {
      ok(r.title && typeof r.title === 'object', `release ${r.id} title 未改为双语对象`)
      ok(typeof r.title['zh-CN'] === 'string' && r.title['zh-CN'].length > 0, `release ${r.id} 缺 zh-CN 标题`)
      ok(typeof r.title.en === 'string' && r.title.en.length > 0, `release ${r.id} 缺 en 标题`)
      ok(!HAS_CJK.test(r.title.en), `release ${r.id} en 标题残留中文`)
      ok(r.title.en !== r.title['zh-CN'], `release ${r.id} en 标题未翻译`)
      for (const c of r.changes) {
        ok(c.title && typeof c.title === 'object', `release ${r.id} change 缺双语 title`)
        ok(typeof c.title['zh-CN'] === 'string' && c.title['zh-CN'].length > 0, `release ${r.id} change 缺 zh-CN title`)
        ok(typeof c.title.en === 'string' && c.title.en.length > 0, `release ${r.id} change 缺 en title`)
        ok(!HAS_CJK.test(c.title.en), `release ${r.id} change en 标题残留中文`)
        ok(c.title.en !== c.title['zh-CN'], `release ${r.id} change en 标题未翻译`)
        ok(c.desc && typeof c.desc === 'object', `release ${r.id} change 缺双语 desc`)
        ok(typeof c.desc['zh-CN'] === 'string' && c.desc['zh-CN'].length > 0, `release ${r.id} change 缺 zh-CN desc`)
        ok(typeof c.desc.en === 'string' && c.desc.en.length > 0, `release ${r.id} change 缺 en desc`)
        ok(!HAS_CJK.test(c.desc.en), `release ${r.id} change en desc 残留中文`)
        ok(c.desc.en !== c.desc['zh-CN'], `release ${r.id} change en desc 未翻译`)
      }
    }
  }],
  ['ROUTE_LATEST 路由映射到最新批次（/utils 取 r3，数据看板取 r5）', () => {
    eq(ROUTE_LATEST['/perf-lab'], 'r3')
    eq(ROUTE_LATEST['/kit'], 'r1')
    eq(ROUTE_LATEST['/utils'], 'r3')
    /* r4 的路由：/playground 只在 r4 出现，所以取 r4 */
    eq(ROUTE_LATEST['/playground'], 'r4')
    eq(ROUTE_LATEST['/micro-frontend'], 'r4')
    /* r5 数据看板批次 */
    eq(ROUTE_LATEST['/astro'], 'r5')
    eq(ROUTE_LATEST['/geo'], 'r5')
    /* 12/4 的 r19 改了 /agent（会话恢复）；12/17 的 r21 补命令面板 / 工作流，升级为 r21 */
    eq(ROUTE_LATEST['/agent'], 'r21')
    /* r6 新增台风页签，/ocean 最新批次升级为 r6 */
    eq(ROUTE_LATEST['/ocean'], 'r6')
    /* r7（10/23 合并批：经纬度检查 + 城市词典 + 洪荒三阵 + 全站外壳） */
    eq(ROUTE_LATEST['/timeline'], 'r7')
    eq(ROUTE_LATEST['/stars'], 'r7')
    /* r12（11/3 批：阵法系统重构 + 十一阵）—— /honghuang 最新批次已升级为 r12 */
    eq(ROUTE_LATEST['/honghuang'], 'r12')
    for (const z of ['/zhen-yiyuan', '/zhen-liangyi', '/zhen-sancai', '/zhen-sixiang',
      '/zhen-wuxing', '/zhen-liudao', '/zhen-qixing', '/zhen-bagua', '/zhen-jiugong',
      '/zhen-xingdou', '/zhen-dutian']) {
      eq(ROUTE_LATEST[z], 'r12', `${z} 未登记到 r12`)
    }
    /* r8（10/27 合并批）ChatBot 思考态体验 + 全项目性能优化 + AI Agent 实验室 */
    /* 12/10 的 r20 接入语音、工具卡片、消息操作；12/17 的 r21 再补工具箱 / 回答增强，升级为 r21 */
    eq(ROUTE_LATEST['/chatbot'], 'r21')
    /* r10（10/30 批）AI 开发文档中心 + 三份归档文档；11/19 又有三张清单速查等文档接入，
       /ai-guide 最新批次按实际提交日升级为 r13；12/4 又接入聊天能力移植说明，升级为 r19 */
    eq(ROUTE_LATEST['/agent-lab'], 'r9')
    eq(ROUTE_LATEST['/ai-guide'], 'r21')
    /* r10（10/30 批）函数图谱页 /functions 与文档中心同日，合并进 r10；r11（10/31）又改了它 */
    eq(ROUTE_LATEST['/functions'], 'r11')
    /* r13（11/19 真实提交批，原误标 11/12 的虚构 r13 与 r14 已合并）：
       AI 文档中心归这一批；AGUI/A2UI 11/24、三框架页 11/23 又改，见 r15/r16 */
    eq(getRelease('r13').date, '2026-11-19')
    eq(getRelease('r13').short, '11/19')
    eq(ROUTE_LATEST['/ai-guide'], 'r21', '/ai-guide 应归属 12/17 的 r21 批次')
    /* r20 起工作台正式进批次，UNDATED_ROUTES 兜底清空 */
    eq(ROUTE_LATEST['/ai-workspace'], 'r20', '工作台应归属 12/10 的 r20 批次')
    /* r14（11/20 真实新增）：Microsoft IQ 案例按实际日期单列 */
    eq(getRelease('r14').short, '11/20')
    /* r15（11/23）：知识点丰满批次 */
    eq(getRelease('r15').short, '11/23')
    /* r16（11/24）：六页官网详解，四个框架页与两个案例页的最新归属都升级到这里 */
    eq(getRelease('r16').short, '11/24')
    for (const route of [
      '/msiq', '/agent-scope', '/haeness-agent', '/react-agent',
      '/ag-ui-cases', '/a2ui-cases',
    ]) {
      eq(ROUTE_LATEST[route], 'r16', `${route} 应归属 11/24 的 r16 批次`)
    }
    /* r19（12/4）两个协议页加「体验升级」页签；r21（12/17）补协议 1.0 / token 用量，升级为 r21 */
    for (const route of ['/ag-ui', '/a2ui']) {
      eq(ROUTE_LATEST[route], 'r21', `${route} 应归属 12/17 的 r21 批次`)
    }
    /* r21 新增页面必须能在时间轴里被索引，否则「做了但看不到」 */
    for (const route of ['/agui-mobile-old', '/apm-agent-branches', '/market', '/reader']) {
      eq(ROUTE_LATEST[route], 'r21', `${route} 应归属 12/17 的 r21 批次`)
    }
    /* r17（12/3）：Galaxy 两页必须能在功能时间轴里被索引，否则新功能「做了但看不到」 */
    eq(getRelease('r17').short, '12/3')
    eq(ROUTE_LATEST['/galaxy'], 'r17')
    /* 12/4 的 r19 又优化了展厅分类计数，最新批次升级为 r19 */
    eq(ROUTE_LATEST['/galaxy-demo'], 'r19')
    /* r18（11/9）三部曲与 r13（11/19）后端模式六页此前完全没登记 */
    eq(ROUTE_LATEST['/trilogy'], 'r18')
    for (const route of ['/backend-patterns', '/pattern-typed-contract', '/pattern-bff',
      '/pattern-rsc', '/pattern-event-sourcing', '/pattern-crdt', '/pattern-sdui']) {
      eq(ROUTE_LATEST[route], 'r13', `${route} 应归属 11/19 的 r13 批次`)
    }
    eq(ROUTE_LATEST['/home-missing'] === undefined, true)
  }],
  ['ROUTE_RELEASES 路由归属全部批次（/utils 在 r1、r3）', () => {
    eq(ROUTE_RELEASES['/utils'].includes('r1'), true)
    eq(ROUTE_RELEASES['/utils'].includes('r3'), true)
    deepEq(ROUTE_RELEASES['/perf-lab'], ['r3'])
    deepEq(ROUTE_RELEASES['/orbit'], ['r4'])
    eq(ROUTE_RELEASES['/home-missing'] === undefined, true)
  }],
  ['补齐批次覆盖：大屏、存量整合、三部曲与后端模式都能在时间轴索引到', () => {
    for (const route of ['/data-viz-gallery', '/data-viz-editor', '/data-viz-preview']) {
      eq(ROUTE_LATEST[route], 'r14', `${route} 应归属 11/20 的 r14 批次`)
    }
    for (const route of ['/legacy/intro', '/legacy/modules', '/legacy/features', '/legacy/methods']) {
      eq(ROUTE_LATEST[route], 'r17', `${route} 应归属 12/3 的 r17 批次`)
    }
    const r14Titles = getRelease('r14').changes.map((c) => pickText(c.title, 'zh-CN')).join('|')
    for (const kw of ['大屏', '编辑器', '预览']) ok(r14Titles.includes(kw), `r14 缺少 ${kw} 改动`)
    const r17Titles = getRelease('r17').changes.map((c) => pickText(c.title, 'zh-CN')).join('|')
    for (const kw of ['存量', '模块', '功能', '档案', 'Vue', '图标', 'Galaxy']) {
      ok(r17Titles.includes(kw), `r17 缺少 ${kw} 主题改动`)
    }
    ok(pickText(getRelease('r18').changes[0].title, 'zh-CN').includes('三部曲'), 'r18 缺少三部曲改动')
    const r19Titles = getRelease('r19').changes.map((c) => pickText(c.title, 'zh-CN')).join('|')
    for (const kw of ['三池', '思考步骤', 'Markdown', '高度差值', '点踩', '上下文恢复', '体验升级', '手风琴', '弹窗', '文档中心']) {
      ok(r19Titles.includes(kw), `r19 缺少 ${kw} 主题改动`)
    }
    const r20Titles = getRelease('r20').changes.map((c) => pickText(c.title, 'zh-CN')).join('|')
    for (const kw of ['AI 工作台', 'Canary', '文档', '语音', '脱敏', '爬虫', 'tabbar', 'portal']) {
      ok(r20Titles.includes(kw), `r20 缺少 ${kw} 主题改动`)
    }
    const r21Titles = getRelease('r21').changes.map((c) => pickText(c.title, 'zh-CN')).join('|')
    for (const kw of ['工具箱', '回答增强层', '输入栏', '命令面板', '分组重组', '生产项目',
      '时间徽标', '协议 1.0', '组件契约', '老移动端', '分支谱系', '行情看板', '阅读器',
      '批量改名', '首屏瘦身']) {
      ok(r21Titles.includes(kw), `r21 缺少 ${kw} 主题改动`)
    }
    const r13Titles = getRelease('r13').changes.map((c) => pickText(c.title, 'zh-CN')).join('|')
    for (const kw of ['后端架构模式', '类型化契约', 'BFF', 'RSC', '事件溯源', 'CRDT', 'SDUI']) {
      ok(r13Titles.includes(kw), `r13 缺少 ${kw} 主题改动`)
    }
  }],
  ['TOTAL_CHANGES 等于各批次之和（148 + r21 的 16 条 = 164）', () => {
    const sum = RELEASES.reduce((n, r) => n + r.changes.length, 0)
    eq(sum, TOTAL_CHANGES)
    eq(TOTAL_CHANGES, 164)
  }],
  ['每条改动都有必填字段', () => {
    for (const r of RELEASES) {
      for (const c of r.changes) {
        const title = pickText(c.title, 'zh-CN')
        ok(typeof title === 'string' && title.length > 0, `release ${r.id} change 缺 title`)
        ok(typeof c.changedAt === 'string', `release ${r.id} change 缺 changedAt`)
      }
    }
  }],
  ['双层时间节点：外层提交日期 + 内层每条改动的修改时间都已接线', () => {
    const drawer = fs.readFileSync(path.join(ROOT, 'src', 'components', 'Changelog', 'ChangelogDrawer.jsx'), 'utf8')
    const scss = fs.readFileSync(path.join(ROOT, 'src', 'components', 'Changelog', 'Changelog.scss'), 'utf8')
    ok(drawer.includes('changelog-release__date'), '外层提交日期节点缺失')
    ok(drawer.includes('cl-change-time'), '内层修改时间节点缺失')
    ok(drawer.includes("t('changelog.changedAt'"), '内层时间节点未接完整日期提示')
    ok(scss.includes('.cl-change-time'), '内层时间节点样式缺失')
    for (const r of RELEASES) {
      for (const c of r.changes) {
        ok(/^\d{4}-\d{2}-\d{2}$/.test(c.changedAt), `${r.id} change changedAt 不是 YYYY-MM-DD: ${c.changedAt}`)
      }
    }
  }],
  ['changelog 命名空间 UI 文案：10 语种齐备、英文真译、占位符保留', () => {
    const base = JSON.parse(fs.readFileSync(path.join(LOCALE_DIR, 'zh-CN', 'changelog.json'), 'utf8'))
    const baseKeys = Object.keys(base)
    length(baseKeys, 8, 'changelog UI 键数')
    for (const lang of LANGS) {
      const j = JSON.parse(fs.readFileSync(path.join(LOCALE_DIR, lang, 'changelog.json'), 'utf8'))
      for (const k of baseKeys) {
        ok(typeof j[k] === 'string' && j[k].trim().length > 0, `${lang}.changelog.${k} 缺失或为空`)
      }
    }
    const zh = base
    const en = JSON.parse(fs.readFileSync(path.join(LOCALE_DIR, 'en', 'changelog.json'), 'utf8'))
    for (const k of baseKeys) {
      ok(!HAS_CJK.test(en[k]), `en.changelog.${k} 残留中文：${en[k]}`)
      ok(en[k] !== zh[k], `en.changelog.${k} 未翻译（与简体相同）`)
    }
    /* 插值占位符跨语种一致：{n} / {date} / {title} 必须保留，否则页面会渲染字面量 */
    for (const lang of LANGS) {
      const j = JSON.parse(fs.readFileSync(path.join(LOCALE_DIR, lang, 'changelog.json'), 'utf8'))
      ok(j.items.includes('{n}'), `${lang}.changelog.items 丢失 {n} 占位符`)
      ok(j.changesCount.includes('{n}'), `${lang}.changelog.changesCount 丢失 {n} 占位符`)
      ok(j.changedAt.includes('{date}'), `${lang}.changelog.changedAt 丢失 {date} 占位符`)
      ok(j.batchTip.includes('{date}') && j.batchTip.includes('{title}'), `${lang}.changelog.batchTip 丢失占位符`)
    }
  }],
]
