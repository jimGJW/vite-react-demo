/**
 * legacy-subset.test.mjs · React 数据子集与全量真源的一致性守卫
 * ===============================================================
 * index.js 已被切成 React 47 项目子集（浏览器侧），full.js 保留全量 63 项目（Node 侧）。
 * 这组用例钉死「派生层只过滤、不改事实」：
 *  1. subset 项目/manifest 与全量过滤结果逐字一致；
 *  2. extra 表保留原下标——ref 不重映射，React 引用处与全量相同，其余为 null 占位；
 *  3. 两份索引除头部注释与 import 外函数体逐字一致，防派生层逻辑漂移；
 *  4. 守卫 / 生成脚本必须走全量入口，浏览器入口必须走 subset。
 *
 * ⚠ 本文件不 import index.js：setExtraTable 是全局单例，
 *   同进程测试里加载浏览器入口会把全量片段表换成子集表，污染其它守卫。
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { eq, ok, deepEq, length } from './harness.mjs'
import {
  LEGACY_PROJECTS as ALL_PROJECTS,
  LEGACY_TOTALS as ALL_TOTALS,
} from '../../src/lib/legacy/projects.js'
import { LEGACY_MANIFEST as ALL_MANIFEST } from '../../src/lib/legacy/manifest.js'
import { LEGACY_EXTRA as ALL_EXTRA } from '../../src/lib/legacy/projectsExtra.js'
import {
  LEGACY_PROJECTS as REACT_PROJECTS,
  LEGACY_TOTALS as REACT_TOTALS,
} from '../../src/lib/legacy/subset/projects.js'
import { LEGACY_MANIFEST as REACT_MANIFEST } from '../../src/lib/legacy/subset/manifest.js'
import { LEGACY_EXTRA as REACT_EXTRA } from '../../src/lib/legacy/subset/projectsExtra.js'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8')

/** 去掉块注释与 import 行，只比函数体 —— 两份索引必须同步维护 */
function body(file) {
  return read(file)
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .split('\n')
    .filter((line) => !/^\s*import\s/.test(line))
    .join('\n')
    .trim()
}

export default [
  ['子集项目与全量过滤结果逐字一致（只过滤不改事实）', () => {
    const expected = ALL_PROJECTS.filter((p) => ALL_MANIFEST.some((m) => m.id === p.id && m.host === 'react'))
    eq(REACT_PROJECTS.length, 47, 'React 项目数应为 47')
    eq(ALL_PROJECTS.length, 63, '全量项目数应为 63')
    deepEq(REACT_PROJECTS, expected, '子集项目对象被改写——派生层只能过滤')
  }],

  ['子集 manifest 与全量 React 项逐字一致', () => {
    const expected = ALL_MANIFEST.filter((m) => m.host === 'react')
    length(REACT_MANIFEST, REACT_PROJECTS.length, 'manifest 与项目子集数量应一致')
    deepEq(REACT_MANIFEST, expected, '子集菜单项被改写')
  }],

  ['extra 原下标保留：React 引用处相同，其余 null 占位', () => {
    length(REACT_EXTRA, ALL_EXTRA.length, 'extra 数组长度必须不变，否则所有 ref 都会错位')
    const used = new Set()
    for (const p of REACT_PROJECTS) {
      for (const mod of [...p.modules, ...p.backendModules]) {
        for (const r of mod?.snippet?.extra || []) {
          if (typeof r.ref !== 'number') continue
          ok(r.ref >= 0 && r.ref < ALL_EXTRA.length, `extra ref 越界：${r.ref}`)
          deepEq(REACT_EXTRA[r.ref], ALL_EXTRA[r.ref], `ref ${r.ref} 处片段与全量不一致`)
          used.add(r.ref)
        }
      }
    }
    ok(used.size > 1000, `React 引用的片段过少（${used.size}），派生可能退化了`)
    let nulls = 0
    let kept = 0
    for (let i = 0; i < REACT_EXTRA.length; i += 1) {
      if (used.has(i)) kept += 1
      else if (REACT_EXTRA[i] === null) nulls += 1
    }
    eq(kept + nulls, REACT_EXTRA.length, '非引用位置必须是 null 占位，不能有第三种形态')
  }],

  ['子集统计口径自洽：47 项目 / 0 Vue / 模块与行数从项目现算', () => {
    eq(REACT_TOTALS.projects, REACT_PROJECTS.length, '子集总项目数不符')
    eq(REACT_TOTALS.vueProjects, 0, 'React 子集不应有 Vue 项目')
    eq(REACT_TOTALS.modules,
      REACT_PROJECTS.reduce((s, p) => s + p.modules.length + p.backendModules.length, 0),
      '子集模块数应等于各项目模块数之和')
    ok(ALL_TOTALS.reactProjects === REACT_PROJECTS.length, '全量真源的 React 计数与子集不一致')
  }],

  ['两份索引函数体逐字一致（改派生逻辑必须同步两处）', () => {
    eq(body('src/lib/legacy/index.js'), body('src/lib/legacy/full.js'),
      'index.js 与 full.js 的派生函数出现差异——浏览器与 Node 口径会漂移')
  }],

  ['入口指向正确：浏览器用 subset，Node 侧用全量', () => {
    const web = read('src/lib/legacy/index.js')
    const full = read('src/lib/legacy/full.js')
    ok(/from '\.\/subset\/projects\.js'/.test(web), '浏览器入口没有切到 React 子集')
    ok(/from '\.\/subset\/projectsExtra\.js'/.test(web), '浏览器入口仍引全量片段表')
    ok(/from '\.\/projects\.js'/.test(full), '全量入口没有指向 upstream projects.js')
    for (const file of [
      'tests/unit/legacy-projects.test.mjs',
      'scripts/legacy-port-react.mjs',
      'scripts/legacy-port-vue.mjs',
      'scripts/legacy-archives.mjs',
      'scripts/legacy-modules.mjs',
    ]) {
      ok(read(file).includes('lib/legacy/full.js'), `${file} 没切到全量入口，会漏掉 Vue 项目`)
    }
  }],
]
