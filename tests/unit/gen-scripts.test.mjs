/**
 * gen-scripts.test.mjs · 生成脚本入口守卫
 * ===============================================================
 * 背景：项目的生成物（changelog 摘要 / legacy 全链）都有对应守卫测试钉死
 * 「生成物与真源一致」。但守卫报错时若没有便捷的 npm script 入口，
 * 开发者得翻源码才知道重跑命令——尤其 legacy 整链 12 步，顺序错一步就静默产出旧数据。
 *
 * 钉死：
 *  1. gen:changelog-summary 指向真实存在的脚本；
 *  2. regen:legacy 覆盖完整 12 步且顺序正确（scan 在最前、subset 在最后），
 *     每一步脚本文件都真实存在；
 *  3. 每个入口命令都是 node scripts/*.mjs，不会误用 shell 特性导致跨平台失效。
 */
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8')
const SCRIPTS = JSON.parse(read('package.json')).scripts

/** legacy 生成链的固定顺序（MEMORY.md 铁律，改顺序前先想清楚依赖） */
const LEGACY_CHAIN = [
    'legacy-scan', 'legacy-modules', 'legacy-pages', 'legacy-domain-families',
    'legacy-handmade', 'legacy-archives', 'legacy-sources', 'legacy-page-content',
    'legacy-port-react', 'legacy-port-vue', 'legacy-kit-sources', 'legacy-react-subset',
]

export default [
    ['changelog 摘要生成器有 npm 入口且脚本真实存在', async () => {
        const cmd = SCRIPTS['gen:changelog-summary']
        assert.ok(cmd, '缺 gen:changelog-summary 入口：改了 releases.js 后无便捷命令重跑摘要')
        assert.match(cmd, /^node scripts\/[\w-]+\.mjs$/, `命令应是纯 node 调用，实际是 ${cmd}`)
        const script = cmd.match(/scripts\/([\w-]+\.mjs)/)[1]
        assert.ok(fs.existsSync(path.join(ROOT, 'scripts', script)), `脚本 ${script} 不存在`)
        assert.match(script, /changelog-summary/, '入口必须指向 changelog 摘要生成器')
    }],

    ['regen:legacy 覆盖完整 12 步且顺序正确', async () => {
        const cmd = SCRIPTS['regen:legacy']
        assert.ok(cmd, '缺 regen:legacy 入口：改了 legacy 扫描器后无一条命令重跑整链')
        const chain = [...cmd.matchAll(/scripts\/([\w-]+)\.mjs/g)].map(m => m[1])
        assert.deepStrictEqual(chain, LEGACY_CHAIN)
        for (const name of chain) {
            assert.ok(fs.existsSync(path.join(ROOT, 'scripts', `${name}.mjs`)), `脚本 ${name}.mjs 不存在`)
        }
    }],

    ['生成入口用 && 串联，且无跨平台 shell 特性', async () => {
        const cmd = SCRIPTS['regen:legacy']
        assert.ok(cmd.includes(' && '), '整链必须用 && 串联，保证前一步失败即中止')
        assert.ok(!/[|;<>]/.test(cmd), '整链命令不得含管道/重定向等 shell 特性')
    }],
]
