/**
 * official-guide.test.mjs · 官网详解单一真源守卫
 * ===============================================================
 * 钉死四件事：
 *  1. 六套详解齐全（agentscope / react / haeness / msiq / agui / a2ui）；
 *  2. 每套都有完整六段式（定义+出处 / 原理 / API卡 / 带注释代码 / do-don't / 避坑）；
 *  3. 四个 Demo 页 + AGUI/A2UI 文档页都接入了 OfficialGuide，tech key 正确；
 *  4. RichSections 能分发 officialGuide 区块。
 */
import { eq, ok, length } from './harness.mjs'
import { OFFICIAL_GUIDES, OFFICIAL_GUIDE_KEYS } from '../../src/components/OfficialGuide/data.js'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8')

const DEMO_PAGES = [
  ['AgentScopeDemo', 'agentscope'],
  ['HaenessAgentDemo', 'haeness'],
  ['ReActAgentDemo', 'react'],
  ['MsiqDemo', 'msiq'],
]

export default [
  ['六套官网详解齐全且 key 固定', () => {
    length(OFFICIAL_GUIDE_KEYS, 6)
    eq(OFFICIAL_GUIDE_KEYS.join(','), 'agentscope,react,haeness,msiq,agui,a2ui')
    length(Object.values(OFFICIAL_GUIDES), 6)
  }],

  ['每套详解六段式字段齐全且非空', () => {
    for (const [key, g] of Object.entries(OFFICIAL_GUIDES)) {
      ok(g.name && g.source, `${key} 缺 name / source`)
      ok(g.definition?.tagline && g.definition?.points?.length >= 3, `${key} 官方定义不足`)
      ok(g.principles?.length >= 2, `${key} 设计原理不足`)
      for (const p of g.principles) {
        ok(p.title && p.text, `${key} 原理条目字段不全`)
      }
      ok(g.apiCards?.content?.length >= 4 && g.apiCards?.columnOrder?.length >= 3, `${key} API 速查卡不足`)
      ok(g.code?.body && g.code?.title, `${key} 带注释代码缺失`)
      ok(g.code.body.length >= 300, `${key} 代码/注释太短，不足以称「详细」`)
      ok(g.rules?.do?.length >= 3 && g.rules?.dont?.length >= 3, `${key} 使用规则 do/don't 不足`)
      ok(g.pitfalls?.length >= 2, `${key} 常见坑不足`)
      for (const p of g.pitfalls) {
        ok(p.title && p.text, `${key} 坑位字段不全`)
      }
    }
  }],

  ['出处如实：五套有官方 URL，HaenessAgent 明确无官网', () => {
    for (const key of ['agentscope', 'react', 'msiq', 'agui', 'a2ui']) {
      ok(/^https:\/\//.test(OFFICIAL_GUIDES[key].url), `${key} 应有官方出处 URL`)
    }
    eq(OFFICIAL_GUIDES.haeness.url, '', 'HaenessAgent 无公开官网，url 必须为空，不得编造')
    ok(OFFICIAL_GUIDES.haeness.source.includes('无公开官网'), 'HaenessAgent 须如实标注无官网')
  }],

  ['四个 Demo 页都接入且 tech key 正确', () => {
    for (const [name, tech] of DEMO_PAGES) {
      const src = read(`src/pages/${name}/content.js`)
      length([...src.matchAll(/type: 'officialGuide'/g)], 1, `${name} 应恰好一个官网详解区块`)
      ok(src.includes(`tech: '${tech}'`), `${name} 的 tech key 应为 ${tech}`)
    }
  }],

  ['官网详解是左侧独立模块，不是藏在知识点里的子区块', () => {
    for (const [name] of DEMO_PAGES) {
      const content = read(`src/pages/${name}/content.js`)
      ok(content.includes("  'official',\n"), `${name} MODULE_ORDER 缺 official`)
      ok(content.includes("  official: '官网详解',\n"), `${name} MODULE_LABELS 缺「官网详解」标签`)
      ok(content.includes('  official: {\n'), `${name} catalog 缺独立 official 模块`)
      /* officialGuide 必须位于 official 模块内，不能退回 knowledge 里 */
      const officialIdx = content.indexOf('  official: {\n')
      const faqIdx = content.indexOf('  faq: {\n')
      const guideIdx = content.indexOf("type: 'officialGuide'")
      ok(officialIdx > 0 && guideIdx > officialIdx && guideIdx < faqIdx,
        `${name} 官网详解区块必须落在 official 模块内`)
      const jsx = read(`src/pages/${name}/index.jsx`)
      ok(jsx.includes('  official: <ReadOutlined />,'), `${name} 菜单缺官网详解图标`)
    }
  }],

  ['AGUI / A2UI 官网详解一致：都是顶部独立模块，不藏在文档页签里', () => {
    for (const [page, tech, cls] of [
      ['AguiDemo', 'agui', 'agui-demo__official'],
      ['A2uiDemo', 'a2ui', 'a2ui-demo__official'],
    ]) {
      const src = read(`src/pages/${page}/index.jsx`)
      ok(src.includes("import OfficialGuide from '@components/OfficialGuide/index.jsx'"),
        `${page} 页面须直接引入 OfficialGuide`)
      ok(src.includes(`<OfficialGuide tech="${tech}" />`), `${page} 须渲染 ${tech} 详解`)
      ok(src.includes(cls), `${page} 官网详解须是独立卡片模块 ${cls}`)
      ok(src.includes('官网详解：官方定义'), `${page} 独立模块须有可辨认的标题`)
      /* 必须置顶：在 hero 结束（</div>）之后、控制台 <Row> 之前 */
      const heroEnd = src.indexOf('page-hero')
      const cardIdx = src.indexOf(cls)
      const rowIdx = src.indexOf('<Row gutter={[16, 16]}>')
      ok(heroEnd > 0 && cardIdx > heroEnd && cardIdx < rowIdx,
        `${page} 官网详解须置顶（hero 之后、控制台之前），不能藏在页签或页面底部`)

      const tabs = read(`src/pages/${page}/DocsTabs.jsx`)
      eq(tabs.includes("OfficialGuide from '@components/OfficialGuide/index.jsx'"), false,
        `${page} DocsTabs 不得再引入 OfficialGuide`)
      eq(tabs.includes("key: 'official'"), false, `${page} DocsTabs 不得再有官网详解页签`)
      const i18nKey = `t('agentUi.${tech === 'agui' ? 'agui' : 'a2ui'}.tabOfficial')`
      ok(!src.includes(i18nKey) && !tabs.includes(i18nKey), `${page} 官网详解不得新增 i18n 键`)
    }
  }],

  ['RichSections 能分发 officialGuide 区块', () => {
    const renderer = read('src/components/FrameworkCompare/RichSections.jsx')
    ok(renderer.includes("import OfficialGuide from '../OfficialGuide/index.jsx'"))
    ok(renderer.includes("s.type === 'officialGuide'"))
    ok(renderer.includes("b.tech"))
  }],
]
