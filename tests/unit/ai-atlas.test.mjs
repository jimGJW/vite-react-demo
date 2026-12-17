/**
 * AI 能力全景守卫（/chatbot 页「AI 能力全景」）
 * ===============================================================
 * mobile-old 的 AI 是一整套 8 大域体系，不是零散功能。这里把全景真源的
 * 完整性、可追溯性、搜索与分组钉死，防止后续误删域或能力点却无人察觉。
 *
 * 用项目 harness 的 export default [[名称, fn], ...] 格式（非 node:test 顶层断言）。
 */
import fs from 'node:fs'
import path from 'node:path'
import { eq, ok, length } from './harness.mjs'
import {
  AI_DOMAINS,
  AI_CAPABILITIES,
  AI_DOMAIN_MAP,
  groupByDomain,
  searchAiCapabilities,
} from '@lib/mobileOld/aiAtlas.js'

const REPO = process.cwd()
// 旧机仓库根路径不写死（去敏守卫禁止字面量）；如需严格核对来源文件，
// 运行时用 MOBILE_OLD_ROOT 环境变量注入即可，缺省只做来源格式校验（零依赖）。
const OLD = process.env.MOBILE_OLD_ROOT || ''

const EXPECTED_DOMAIN_COUNTS = {
  stream: 6, turn: 7, session: 7, tools: 14,
  guard: 7, rich: 8, host: 7, quota: 6,
}

export default [
  ['AI 全景恰好 8 大域，顺序为流→轮次→会话→工具→门禁→富块→宿主→额度', () => {
    length(AI_DOMAINS, 8, 'AI 大域应为 8 个')
    eq(AI_DOMAINS.map((d) => d.id).join(','),
      'stream,turn,session,tools,guard,rich,host,quota', '域顺序应固定')
  }],

  ['AI 能力总数 62，id 唯一，无空字段', () => {
    length(AI_CAPABILITIES, 62, 'AI 能力总数应为 62')
    eq(new Set(AI_CAPABILITIES.map((x) => x.id)).size, 62, '能力 id 必须唯一')
    for (const c of AI_CAPABILITIES) {
      ok(c.id && c.title && c.detail && c.source && c.landing, `能力 ${c.id} 字段不得为空`)
      ok(/^[a-z0-9-]+$/.test(c.id), `能力 ${c.id} id 应为 kebab-case`)
    }
  }],

  ['每域能力数与确期一致，无孤儿域', () => {
    for (const [domainId, count] of Object.entries(EXPECTED_DOMAIN_COUNTS)) {
      const actual = AI_CAPABILITIES.filter((c) => c.domain === domainId).length
      eq(actual, count, `域 ${domainId} 能力数应为 ${count}`)
    }
    for (const c of AI_CAPABILITIES) {
      ok(AI_DOMAIN_MAP[c.domain], `能力 ${c.id} 的域 ${c.domain} 必须已登记`)
    }
  }],

  ['来源可追溯：source 格式为 mobile-old 模块路径，注入根路径则查文件存在', () => {
    const oldRepoPresent = Boolean(OLD) && fs.existsSync(OLD)
    for (const c of AI_CAPABILITIES) {
      const src = c.source
      ok(src.startsWith('src/') && src.endsWith('.js'),
        `能力 ${c.id} 来源应为 src/ 下的 .js 模块路径：${src}`)
      // 旧仓库在本机时做严格文件存在性校验；CI / 他机无旧仓库则退回格式校验，保持零依赖。
      if (oldRepoPresent) {
        ok(fs.existsSync(path.join(OLD, src)), `能力 ${c.id} 的来源文件应存在：${src}`)
      }
    }
  }],

  ['groupByDomain 保持域顺序，域内分组无遗漏', () => {
    const groups = groupByDomain()
    length(groups, 8, '分组应含 8 个域')
    eq(groups.reduce((n, g) => n + g.items.length, 0), 62, '分组后能力总数应守恒')
    eq(groups[0].id, 'stream', '首域应为 stream')
    eq(groups[7].id, 'quota', '末域应为 quota')
    for (const g of groups) {
      ok(g.items.every((i) => i.domain === g.id), `域 ${g.id} 内不得混入其它域能力`)
    }
  }],

  ['searchAiCapabilities：关键词与域过滤正确', () => {
    eq(searchAiCapabilities('超时').length, 2, '「超时」应命中 stream-timeout 与 quota-timeout-flag')
    eq(searchAiCapabilities('', 'tools').length, 14, 'tools 域过滤应得 14 项')
    eq(searchAiCapabilities('', 'all').length, 62, 'all 过滤应得全量 62 项')
    ok(searchAiCapabilities('高频不存在的词xyz').length === 0, '无命中词应返回空')
    ok(searchAiCapabilities('SSE').length >= 1, '英文关键词也应命中')
  }],

  ['全景与两批清单不重复登记，各自独立', () => {
    // updates.js 是「两批 28 项」真源，aiAtlas.js 是「8 域 62 项」全景真源；
    // 两者 id 命名空间不同，不允许串用。
    const atlasIds = new Set(AI_CAPABILITIES.map((x) => x.id))
    ok(!atlasIds.has('v1-recommend-pool'), '全景不应混入 v1 清单 id')
    ok([...atlasIds].every((id) => id.startsWith('stream-') || id.startsWith('turn-') ||
      id.startsWith('session-') || id.startsWith('tool-') || id.startsWith('guard-') ||
      id.startsWith('rich-') || id.startsWith('host-') || id.startsWith('quota-')),
    '全景 id 应全部以域名为前缀')
  }],
]
