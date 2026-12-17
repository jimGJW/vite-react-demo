/**
 * build-perf.test.mjs · 构建性能守卫
 * ===============================================================
 * 背景：React Compiler 通过 @rolldown/plugin-babel 对每个 src 下的 JS 文件跑 transform。
 * 但 legacy 数据是生成物（88 + 47 个文件，零 JSX / 零 hooks），其中 4 个超 500KB：
 *   modules.js 609K / subset/projects.js 2.0M / subset/projectsExtra.js 3.9M /
 *   data/e-commerce-wap.js 3.9M
 * 它们被逐字节解析再生成，纯白跑且触发 babel 的 500KB deoptimise 告警，
 * 是构建期 babel transform 调用（约 898 次、137s）里的大头。
 *
 * 钉死：babel 排除列表必须覆盖 legacy 数据目录与 creative 算法目录；
 *   且被排除的目录确实是纯数据（无 .jsx/.tsx 组件），避免误伤 React 代码。
 */
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8')

export default [
    ['babel 排除列表覆盖 legacy 数据目录与 creative 算法目录', async () => {
        const cfg = read('vite.config.js')
        // 排除规则用 [\\/] 兼容 Win/POSIX 分隔符，直接比对源码里的字面量最稳
        const required = [
            '[\\\\/]src[\\\\/]creative[\\\\/]',
            '[\\\\/]src[\\\\/]lib[\\\\/]legacy[\\\\/]',
            '[\\\\/]src[\\\\/]data[\\\\/]legacy[\\\\/]',
        ]
        for (const rule of required) {
            assert.ok(cfg.includes(rule), `babel 排除规则缺失：${rule}`)
        }
    }],

    ['被排除目录确实是纯数据：不含 JSX / TSX 组件文件', async () => {
        const dirs = [
            'src/lib/legacy',
            'src/data/legacy',
            'src/creative',
        ]
        const walk = (d) => fs.readdirSync(path.join(ROOT, d), { withFileTypes: true })
            .flatMap((e) => e.isDirectory()
                ? walk(path.join(d, e.name))
                : /\.(jsx|tsx)$/.test(e.name) ? [path.join(d, e.name)] : [])
        for (const dir of dirs) {
            const components = walk(dir)
            assert.equal(components.length, 0,
                `${dir} 出现组件文件 ${components.slice(0, 3).join(', ')} —— 不能整体排除 babel，否则 JSX 未编译`)
        }
    }],

    ['超大生成数据文件仍在（排除规则不应删数据，只是不让它过 babel）', async () => {
        for (const f of [
            'src/lib/legacy/modules.js',
            'src/lib/legacy/subset/projects.js',
            'src/data/legacy/e-commerce-wap.js',
        ]) {
            assert.ok(fs.existsSync(path.join(ROOT, f)), `${f} 缺失`)
            assert.match(read(f), /生成物|只放数据|勿手改/, `${f} 不再是生成数据文件，请复核排除规则`)
        }
    }],
]
