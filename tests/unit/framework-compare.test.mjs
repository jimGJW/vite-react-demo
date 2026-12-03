/**
 * framework-compare.test.mjs · 四框架差异模块「单一真源」守卫
 * ===============================================================
 * 钉死四件事：
 *  1. FRAMEWORKS 固定为四个，顺序与四页路由一一对应；
 *  2. 每个维度的四列文案齐全，不允许某页落下一列；
 *  3. 四个 content.js 只声明 current/variant，不再内联各写各的旧差异表；
 *  4. 四个 index.jsx 统一走 RichSections，不再各自拼 markdown；
 *  5. 表格类模块全部卡片化（三框架 2 张 + MSIQ 6 张），steps/layers 区块走 SectionBlocks。
 * 以后有人在某一页偷偷加回私有差异表或 markdown 表格，npm test 立刻变红。
 */
import { eq, ok, length } from './harness.mjs'
import {
  FRAMEWORKS, POSITIONING_ROWS, CAPABILITY_ROWS, COMPARE_VARIANTS,
} from '../../src/components/FrameworkCompare/data.js'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const PAGES = [
  ['AgentScopeDemo', 'agentScope'],
  ['HaenessAgentDemo', 'haenessAgent'],
  ['ReActAgentDemo', 'reactAgent'],
  ['MsiqDemo', 'msiq'],
]
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8')

export default [
  ['四框架清单固定为四个且顺序一致', () => {
    length(FRAMEWORKS, 4)
    eq(FRAMEWORKS.map((f) => f.key).join(','), 'agentScope,haenessAgent,reactAgent,msiq')
    eq(FRAMEWORKS.map((f) => f.route).join(','), '/agent-scope,/haeness-agent,/react-agent,/msiq')
    for (const f of FRAMEWORKS) {
      ok(f.name && f.kind && f.tagline, `${f.key} 的身份卡字段必须齐全`)
      ok(/^#[0-9a-f]{6}$/i.test(f.accent), `${f.key} 需有品牌色`)
    }
  }],

  ['定位 / 能力维度覆盖全部四列且文案非空', () => {
    for (const rows of [POSITIONING_ROWS, CAPABILITY_ROWS]) {
      ok(rows.length >= 7, '维度数不得少于 7 个，否则差异不够清晰')
      for (const row of rows) {
        ok(row.label, '每个维度必须有名称')
        for (const f of FRAMEWORKS) {
          const v = row.values[f.key]
          ok(typeof v === 'string' && v.trim().length > 0, `${row.label} 缺少 ${f.key} 的文案`)
        }
      }
    }
  }],

  ['两种 variant 指向各自维度且只有定位表显示身份卡', () => {
    eq(COMPARE_VARIANTS.positioning.rows, POSITIONING_ROWS)
    eq(COMPARE_VARIANTS.capability.rows, CAPABILITY_ROWS)
    eq(COMPARE_VARIANTS.positioning.showCards, true)
    eq(COMPARE_VARIANTS.capability.showCards, false)
    ok(COMPARE_VARIANTS.positioning.title && COMPARE_VARIANTS.capability.title)
  }],

  ['四页都声明两个对照区块且 current 各自正确', () => {
    for (const [name, key] of PAGES) {
      const src = read(`src/pages/${name}/content.js`)
      const found = [...src.matchAll(/type: 'frameworkCompare'[\s\S]*?current: '([^']+)'/g)].map((m) => m[1])
      length(found, 2, `${name} 必须同时有定位与能力两个对照区块`)
      ok(found.every((k) => k === key), `${name} 的 current 必须都是 ${key}`)
      eq(src.includes('的定位差异'), false, `${name} 不得保留旧的私有差异表`)
      eq(src.includes('的知识点对比'), false, `${name} 不得保留旧的私有知识点表`)
      eq(src.includes("columnOrder: ['框架', '定位'"), false)
      eq(src.includes("columnOrder: ['概念', '"), false)

      const jsx = read(`src/pages/${name}/index.jsx`)
      ok(jsx.includes("RichSections from '@components/FrameworkCompare/RichSections.jsx'"),
        `${name} 必须走共享渲染器（别名，不得用 ../../）`)
      eq(jsx.includes('ReactMarkdown'), false, `${name} 不得再自行拼 markdown`)
    }
  }],

  ['表格类模块全部卡片化，steps / layers 走 SectionBlocks', () => {
    const expectedCards = { AgentScopeDemo: 2, HaenessAgentDemo: 2, ReActAgentDemo: 2, MsiqDemo: 6 }
    for (const [name, count] of Object.entries(expectedCards)) {
      const src = read(`src/pages/${name}/content.js`)
      eq(src.includes("type: 'table'"), false, `${name} 不得再有 type:table 模块`)
      length([...src.matchAll(/type: 'infoCards'/g)], count, `${name} 卡片化表格数量`)
    }
    const renderer = read('src/components/FrameworkCompare/RichSections.jsx')
    ok(renderer.includes("import InfoCards from '../InfoCards/index.jsx'"))
    ok(renderer.includes("s.type === 'infoCards'"))
    ok(renderer.includes("import SectionBlocks from '../SectionBlocks/index.jsx'"),
      'RichSections 必须接入 SectionBlocks')
    ok(renderer.includes("s.type === 'steps'") && renderer.includes("s.type === 'layers'"),
      'RichSections 必须分发 steps / layers 两种区块')
    const blocks = read('src/components/SectionBlocks/index.jsx')
    ok(blocks.includes("type === 'steps'") && blocks.includes("type === 'layers'"))
  }],
]
