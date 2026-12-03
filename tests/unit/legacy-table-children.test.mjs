/* 守卫：存量页表格不得把业务字段 children 当成 antd 树节点。
   ── 真实事故：eds-react 的 Menu/Navigation/SideNav 三个域，示例行里
      children 是字符串（"下级-14"）。antd Table 默认 childrenColumnName='children'，
      flattenData 递归时对它调 .forEach → TypeError → 整页白屏。
   本守卫钉死两件事：① 所有存量表格显式关掉树递归；② 事故数据形态仍在（防止守卫变空转）。 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { EDSREACT_DOMAINS } from '../../src/data/legacy/eds-react.js'
import { ok, eq } from './harness.mjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const FILES = [
  'src/components/LegacyDomainView/index.jsx',
  'src/components/LegacyDomainView/Archive.jsx',
  'src/components/LegacyDomainView/PageProto/index.jsx',
]
const MARK = 'childrenColumnName="__legacy_no_tree__"'

export default [
  ['事故数据形态仍存在（守卫不是空转）', () => {
    const hit = EDSREACT_DOMAINS.filter((d) =>
      (d.rows || []).some((r) => typeof r.children === 'string'),
    )
    ok(hit.length >= 3, `期望至少 3 个域含字符串 children，实际 ${hit.length}——守卫可能已失效`)
    eq(
      hit.map((d) => d.name).sort().join(','),
      'Menu,Navigation,SideNav',
      '事故域清单变了，请复核守卫是否仍覆盖真实场景',
    )
  }],

  ['每张存量表格都显式关闭树递归', () => {
    let total = 0
    for (const rel of FILES) {
      const src = fs.readFileSync(path.join(ROOT, rel), 'utf8')
      const re = /<Table\b/g
      let m
      while ((m = re.exec(src))) {
        total += 1
        const tail = src.slice(m.index, m.index + 400)
        ok(
          tail.includes(MARK),
          `${rel}:${src.slice(0, m.index).split('\n').length} 的 Table 未设 childrenColumnName——业务 children 字段会让它白屏`,
        )
      }
    }
    eq(total, 4, `域渲染器表格数应为 4，实际 ${total}——新增表格请同步加防护`)
  }],

  ['关闭树递归用的是不存在的字段名', () => {
    const all = FILES.map((rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8')).join('\n')
    ok(!all.includes('__legacy_no_tree__:'), '占位字段名不该出现在数据结构里')
    ok(
      !EDSREACT_DOMAINS.some((d) => (d.rows || []).some((r) => '__legacy_no_tree__' in r)),
      '占位字段名不该被写进数据',
    )
  }],
]
