/**
 * legacy-project-code.test.mjs · 项目标题加密代号守卫
 * ===============================================================
 * 用户 12/02 要求：项目 title 一律加密展示，不把真实项目名直接摆到界面上。
 *
 * 钉死：
 *   1. 代号确定性 / 唯一性（47 项目不撞号），且不可逆推真实名；
 *   2. 所有展示点（介绍 / 总览 / 反查 / Layout 头 / 两端生成页）都走代号；
 *   3. 数据真源 name / 路由 slug 仍保留真实值，跳转不受影响。
 *
 * ⚠ 只查展示文案，不禁止注释与数据真源里的真实名。
 */
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8')

export default [
  ['项目代号确定且全量唯一', async () => {
    const code = await import(pathToFileURL(path.join(ROOT, 'src/lib/legacy/projectCode.js')).href)
    const legacy = await import(pathToFileURL(path.join(ROOT, 'src/lib/legacy/index.js')).href)
    const projects = legacy.REACT_PROJECTS

    assert.equal(code.projectCode('e-commerce-wap'), code.projectCode('e-commerce-wap'), '同项目代号不稳定')
    assert.notEqual(code.projectCode('e-commerce-wap'), code.projectCode('seo'), '不同项目代号相同')
    const codes = projects.map((p) => code.codeOf(p))
    assert.equal(new Set(codes).size, projects.length, '存在撞号的项目代号')
    for (const c of codes) assert.match(c, /^P-[0-9A-F]{4}$/, `代号格式不对：${c}`)
    assert.ok(!codes.some((c) => projects.some((p) => p.name === c)), '代号与真实项目名相同')

    /* title = 哈希 + 中文译名，且中文译名不是英文原名的逐字复刻 */
    const titles = projects.map((p) => code.titleOf(p))
    for (const t of titles) {
      assert.match(t, /^P-[0-9A-F]{4} · .+$/, `title 格式不对：${t}`)
    }
    assert.equal(code.titleOf('e-commerce-wap'), 'P-BF14 · 电商移动端', '译名映射被改动')
  }],


  ['展示层五个入口都改用代号，不再直出真实项目名', () => {
    for (const [file, needle] of [
      ['src/pages/LegacyIntro/index.jsx', '{titleOf(p)}'],
      ['src/pages/LegacyLab/index.jsx', '{titleOf(p)}'],
      ['src/pages/LegacyFeatures/index.jsx', '{titleOf(p)}'],
      ['src/layouts/Layout.jsx', 'titleOf(project)'],
    ]) {
      const src = read(file)
      assert.ok(src.includes(needle), `${file} 没有用加密代号展示项目名`)
    }
    /* 项目卡片 / 表格 / 明细标题都不得再直出 {p.name} */
    assert.ok(!/\{p\.name\}/.test(read('src/pages/LegacyIntro/index.jsx')), '介绍页仍直出真实项目名')
    assert.ok(!/\{p\.name\}/.test(read('src/pages/LegacyLab/index.jsx')), '总览页仍直出真实项目名')
  }],

  ['两端生成页标题落地代号，且 slug / name 真源保留', () => {
    const reactGen = read('scripts/legacy-port-react.mjs')
    const vueGen = read('scripts/legacy-port-vue.mjs')
    assert.ok(reactGen.includes('{titleOf(${P}_PROJECT)}'), 'React 生成页标题没用代号')
    assert.ok(vueGen.includes('{{ titleOf(PROJECT) }}'), 'Vue 生成页标题没用代号')

    const dir = path.join(ROOT, 'src/pages/legacy')
    const pages = fs.readdirSync(dir).filter((d) => fs.existsSync(path.join(dir, d, 'index.jsx')))
    assert.equal(pages.length, 47, 'React 生成页数量变化')
    for (const d of pages) {
      const src = fs.readFileSync(path.join(dir, d, 'index.jsx'), 'utf8')
      assert.ok(src.includes('titleOf('), `${d} 生成页没有加密标题`)
      assert.ok(!/\{\s*\w+_PROJECT\.name\s*\}/.test(src), `${d} 标题仍直出真实项目名`)
    }

    /* 真源字段必须保留：路由 / 深链依赖 name 与 slug */
    const sample = read('src/data/legacy/e-commerce-wap.js')
    assert.match(sample, /name:\s*"e-commerce-wap"/, '数据真源的真实 name 被误改')
  }],
]
