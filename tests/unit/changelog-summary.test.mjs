/**
 * changelog-summary.test.mjs · 首屏 changelog 瘦身守卫
 * ===============================================================
 * 背景：首屏 4 个壳层组件（Layout / ChangelogMenu / PeriodTag / NewMark）只需批次摘要，
 *   却静态 import 了完整 releases.js（118KB，含 148 条 changes 的中英双语 desc），
 *   让整份数据进首屏 preload。现改为消费派生摘要（19KB），完整数据由抽屉按需加载。
 *
 * 钉死：
 *   1. 摘要与真源逐字段一致（壳层读到的 id/title/color/date/changes.length/ROUTE_* 不能漂移）；
 *   2. 摘要不含 changes 的 desc/title 详情（否则瘦身失效）；
 *   3. 4 个壳层组件只 import 摘要，抽屉仍用完整数据且被 lazy 挂载；
 *   4. 生成器幂等（重跑字节一致）。
 */
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8')
const load = async (p) => import(pathToFileURL(path.join(ROOT, p)).href)

export default [
    ['摘要与真源逐字段一致：批次 id/date/color/title、changes 条数、ROUTE_* 全部对齐', async () => {
        const full = await load('src/components/Changelog/releases.js')
        const brief = await load('src/components/Changelog/releases-summary.js')
        assert.equal(brief.RELEASES.length, full.RELEASES.length, '批次数不一致')
        for (let i = 0; i < full.RELEASES.length; i++) {
            const a = full.RELEASES[i]
            const b = brief.RELEASES[i]
            for (const key of ['id', 'short', 'label', 'date', 'color', 'commit']) {
                assert.equal(b[key], a[key], `第 ${i} 批 ${key} 漂移`)
            }
            assert.deepEqual(b.title, a.title, `第 ${i} 批 title 漂移`)
            assert.equal(b.changes.length, a.changes.length, `第 ${i} 批 changes 条数漂移`)
        }
        assert.equal(brief.TOTAL_CHANGES, full.TOTAL_CHANGES, 'TOTAL_CHANGES 漂移')
        assert.deepEqual(brief.ROUTE_LATEST, full.ROUTE_LATEST, 'ROUTE_LATEST 漂移')
        assert.deepEqual(brief.ROUTE_RELEASES, full.ROUTE_RELEASES, 'ROUTE_RELEASES 漂移')
        assert.equal(brief.FRESH_DAYS, full.FRESH_DAYS, 'FRESH_DAYS 漂移')
    }],

    ['摘要真的瘦了：不含 changes 的 desc/title 详情，体积显著小于真源', async () => {
        const brief = await load('src/components/Changelog/releases-summary.js')
        for (const r of brief.RELEASES) {
            for (const c of r.changes) {
                assert.deepEqual(Object.keys(c), ['route'], `${r.id} 的 change 携带了非摘要字段`)
            }
        }
        const size = (p) => fs.statSync(path.join(ROOT, p)).size
        const fullSize = size('src/components/Changelog/releases.js')
        const briefSize = size('src/components/Changelog/releases-summary.js')
        assert.ok(briefSize < fullSize * 0.4,
            `摘要 ${briefSize}B 未显著小于真源 ${fullSize}B —— 首屏瘦身失效`)
    }],

    ['壳层只 import 摘要；抽屉仍用完整数据且被 lazy + everOpened 挂载', async () => {
        const shellFiles = [
            'src/layouts/Layout.jsx',
            'src/components/Changelog/ChangelogMenu.jsx',
            'src/components/Changelog/PeriodTag.jsx',
            'src/components/Changelog/NewMark.jsx',
        ]
        for (const f of shellFiles) {
            const src = read(f)
            assert.match(src, /releases-summary\.js/, `${f} 未消费摘要`)
            assert.ok(!/from\s+['"][^'"]*releases\.js['"]/.test(src), `${f} 仍静态 import 完整 releases.js`)
        }
        const drawer = read('src/components/Changelog/ChangelogDrawer.jsx')
        assert.match(drawer, /from\s+['"]\.\/releases\.js['"]/, '抽屉未用完整数据')
        const layout = read('src/layouts/Layout.jsx')
        assert.match(layout, /lazy\(\(\)\s*=>\s*import\(['"][^'"]*ChangelogDrawer\.jsx['"]\)\)/, '抽屉未 lazy 化')
        assert.match(layout, /changelogEverOpened[\s\S]{0,200}ChangelogDrawer/, '抽屉未按打开状态挂载')
        const ctx = read('src/contexts/ChangelogContext.jsx')
        assert.match(ctx, /everOpened/, 'context 未提供 everOpened')
        assert.match(ctx, /setEverOpened\(true\)/, 'openChangelog 未置位 everOpened')
    }],

    ['生成脚本幂等：重跑后摘要字节不变', async () => {
        const before = read('src/components/Changelog/releases-summary.js')
        const { execFileSync } = await import('node:child_process')
        execFileSync(process.execPath, ['scripts/changelog-summary-gen.mjs'], {
            cwd: ROOT,
            env: { ...process.env, NODE_OPTIONS: '' },
            stdio: 'pipe',
        })
        assert.equal(read('src/components/Changelog/releases-summary.js'), before, '重跑生成器后摘要变化')
    }],
]
