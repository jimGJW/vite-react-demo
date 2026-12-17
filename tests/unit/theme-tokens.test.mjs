/**
 * theme-tokens.test.mjs · 全局样式主题一致性守卫
 * ===============================================================
 * 背景：项目有一套 CSS 变量设计系统（src/index.scss 的 :root token +
 *   ThemeProvider.scss 的 [data-theme='dark'] 覆盖）。两套体系必须同步：
 *   1. light 里每个「需要随主题切换」的 token，dark 都要覆盖，否则切暗色后
 *      光晕/阴影/滚动条仍是亮色值，露出违和的白光或看不见的滑块；
 *   2. 明确消费 var(--c-*) 体系的样板文件（App.scss / Studio / index.scss）
 *       里不得出现裸白底背景 —— 暗色主题下会露白块，这正是"全局样式主题统一"要根治的问题。
 *
 * 不碰：局部 SCSS 变量自成体系的 demo 页、装饰性白点（星点/徽标/签名区固定浅底）、
 *   洪荒/星空等专题语义色 —— 它们不属于全局主题 token 体系。
 */
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8')

const indexScss = read('src/index.scss')
const darkScss = read('src/components/ThemeProvider/ThemeProvider.scss')

/** 抽取某个 :root / [data-theme='dark'] 块内定义的 token 名集合 */
function tokensIn(block) {
    const names = new Set()
    for (const m of block.matchAll(/(--[\w-]+)\s*:/g)) names.add(m[1])
    return names
}

/** 取 :root 顶层块（到第一个独立的 `}` 前） */
function rootBlock(src) {
    const start = src.indexOf(':root')
    const open = src.indexOf('{', start)
    const end = src.indexOf('\n}', open)
    return src.slice(open, end)
}

/** 取 [data-theme='dark'] 块 */
function darkBlock(src) {
    const start = src.indexOf("[data-theme='dark']")
    const open = src.indexOf('{', start)
    let depth = 0
    for (let i = open; i < src.length; i++) {
        if (src[i] === '{') depth++
        else if (src[i] === '}') {
            depth--
            if (depth === 0) return src.slice(open, i)
        }
    }
    return ''
}

export default [
    ['主题机制健全：light 定义 token、dark 块存在且写 data-theme', async () => {
        assert.match(indexScss, /:root\s*\{/, ':root token 块缺失')
        assert.match(darkScss, /\[data-theme=['"]dark['"]\]\s*\{/, 'dark 覆盖块缺失')
        const provider = read('src/components/ThemeProvider/ThemeProvider.jsx')
        assert.match(provider, /setAttribute\(['"]data-theme['"]/, 'ThemeProvider 未把主题写到 html[data-theme]')
    }],

    ['暗色必须覆盖所有随主题切换的 token（含 RGB 通道 / 阴影 / 滚动条 / 遮罩）', async () => {
        const dark = tokensIn(darkBlock(darkScss))
        const mustCover = [
            '--c-primary-rgb', // rgba(var(--c-primary-rgb), …) 光晕随主题
            '--c-primary', '--c-primary-600', '--c-primary-soft', '--c-primary-ring',
            '--c-text-1', '--c-text-2', '--c-text-3',
            '--c-bg', '--c-bg-soft', '--c-card', '--c-border', '--c-border-soft',
            '--sh-sm', '--sh-md', '--sh-lg', '--sh-glass',
            '--sh-xs', '--sh-pop', '--sh-card-hover',
            '--glass-bg', '--glass-border',
            '--scroll-thumb', '--scroll-thumb-hover', '--c-overlay',
        ]
        for (const token of mustCover) {
            assert.ok(dark.has(token), `dark 主题未覆盖 token ${token} —— 切暗色会残留亮色值`)
        }
    }],

    ['RGB 通道与实色一致：暗色 primary RGB 必须对齐 indigo-400，不是 light 的蓝', async () => {
        const root = rootBlock(indexScss)
        const dark = darkBlock(darkScss)
        assert.match(root, /--c-primary-rgb:\s*22,\s*119,\s*255/, 'light RGB 通道应为 daybreak blue')
        assert.match(dark, /--c-primary-rgb:\s*129,\s*140,\s*248/, 'dark RGB 通道应对齐 --c-primary indigo-400')
    }],

    ['滚动条滑块的明暗两态都走 token（不再写死 rgba(0,0,0)）', async () => {
        const root = rootBlock(indexScss)
        assert.match(root, /--scroll-thumb:/, 'light 缺 --scroll-thumb 定义')
        assert.match(root, /--scroll-thumb-hover:/, 'light 缺 --scroll-thumb-hover 定义')
        assert.match(indexScss, /::-webkit-scrollbar-thumb\s*\{[\s\S]*?background:\s*var\(--scroll-thumb\)/,
            '滚动条滑块未消费 --scroll-thumb token')
        assert.match(indexScss, /::-webkit-scrollbar-thumb:hover\s*\{[\s\S]*?background:\s*var\(--scroll-thumb-hover\)/,
            '滚动条 hover 未消费 --scroll-thumb-hover token')
    }],

    ['token 体系样板文件不得出现裸白底背景（暗色露白块）', async () => {
        // 只查明确承诺"全部走 --c-* token"的样板文件；装饰白点/localStorage 白底不在此列
        const sampleFiles = [
            'src/index.scss',
            'src/App.scss',
            'src/components/Studio/studio.scss',
        ]
        const bareWhite = /background(?:-color)?:\s*#(?:fff|ffffff)\b/i
        for (const f of sampleFiles) {
            const lines = read(f).split('\n')
            lines.forEach((line, i) => {
                // 允许 var(--token, #fff) 兜底
                const stripped = line.replace(/var\([^)]*\)/g, '')
                assert.ok(!bareWhite.test(stripped),
                    `${f}:${i + 1} 出现裸白底背景：${line.trim()}`)
            })
        }
    }],
]
