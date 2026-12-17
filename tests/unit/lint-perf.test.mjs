/**
 * lint-perf.test.mjs · ESLint 性能守卫
 * ===============================================================
 * 背景：legacy 扫描器生成 6 个超大纯数据文件（合计 ~21MB）：
 *   lib/legacy/projects.js(4.9M) / projectsExtra.js(5M) / modules.js(2M)
 *   subset/projects.js(4M) / subset/projectsExtra.js(4M) / data/e-commerce-wap.js(0.6M)
 * 它们没有逻辑、注释明确"生成物勿手改"，却被 ESLint 每次全量解析——
 * 实测 lint 从应然的秒级拖到 194s，且 babel 报 "exceeds 500KB" deoptimise。
 *
 * 钉死：eslint.config.js 的 globalIgnores 必须精确列出这 6 个生成物；
 *   且不得笼统忽略整个 lib/legacy/ 目录（否则手写工具模块逃脱 lint）。
 */
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8')

/** 必须被忽略的 6 个生成物（路径按 POSIX 写，配置里就是这么列的） */
const GENERATED = [
    'src/lib/legacy/projects.js',
    'src/lib/legacy/projectsExtra.js',
    'src/lib/legacy/modules.js',
    'src/lib/legacy/subset/projects.js',
    'src/lib/legacy/subset/projectsExtra.js',
    'src/data/legacy/e-commerce-wap.js',
]

/** 必须仍参与 lint 的手写工具模块（防有人图省事把整个目录 ignore 掉） */
const HANDWRITTEN = [
    'src/lib/legacy/hub.js',
    'src/lib/legacy/pageKind.js',
    'src/lib/legacy/sanitize.js',
]

export default [
    ['六个超大生成数据文件都进了 ESLint globalIgnores', async () => {
        const cfg = read('eslint.config.js')
        for (const f of GENERATED) {
            assert.ok(cfg.includes(`'${f}'`), `ESLint 未忽略生成物 ${f}（lint 会被 21MB 数据拖慢）`)
        }
    }],

    ['未笼统忽略整个 legacy 目录，手写工具模块仍受检', async () => {
        const cfg = read('eslint.config.js')
        const ignoreBlock = cfg.slice(cfg.indexOf('globalIgnores'), cfg.indexOf('],', cfg.indexOf('globalIgnores')))
        for (const f of HANDWRITTEN) {
            const rel = f.replace('src/lib/legacy/', '')
            assert.ok(!ignoreBlock.includes(`'src/lib/legacy/${rel}'`), `手写模块 ${f} 被误忽略`)
        }
        assert.ok(!/['"]src\/lib\/legacy\/\*\*['"]/.test(ignoreBlock), '不得整目录忽略 src/lib/legacy/')
    }],

    ['被忽略的文件确实超过 500KB 且标注了生成物', async () => {
        for (const f of GENERATED) {
            const body = read(f)
            assert.ok(fs.statSync(path.join(ROOT, f)).size > 500 * 1024, `${f} 不再是超大文件，忽略理由需重估`)
            // lib/legacy 的标注写「生成物/勿手改」，data/legacy 内容层写「只放数据/由脚本生成」，两种都算
            // 注意 e-commerce-wap.js 写的是「只放**数据**」，星号夹在中间，正则要容忍
            assert.ok(/生成物|勿手改|只放\*{0,2}数据|由脚本生成/.test(body.slice(0, 400)), `${f} 缺少纯数据层标注，不能盲目忽略`)
        }
    }],
]
