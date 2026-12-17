/**
 * ci-gate.test.mjs · CI 质量门禁守卫
 * ===============================================================
 * 背景：GitHub CI 原先只跑 lint + build，1825 个单测根本没进流水线——
 *   本机加的守卫测试在 CI 上等于没写。本轮补上 npm test，并给 lint
 *   加内容缓存（fresh checkout 下 mtime 全变，默认 mtime 策略会全失效）。
 *
 * 钉死：
 *   1) CI 必须跑 lint + 单测 + build 三步，缺一即红；
 *   2) lint 脚本必须用 --cache-strategy content，CI 必须持久化 .eslintcache；
 *   3) 读外部绝对路径的单测必须有 existsSync 跳过保护——否则 CI 干净
 *      checkout 无这些目录，readFileSync 直接 ENOENT 让整条流水线崩。
 */
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8')

export default [
    ['CI 门禁包含 lint + 单测 + build 三步', () => {
        const ci = read('.github/workflows/ci.yml')
        assert.match(ci, /npm run lint/, 'CI 未跑 lint')
        assert.match(ci, /npm test\b/, 'CI 未跑单测（大量守卫测试在 CI 上形同虚设）')
        assert.match(ci, /npm run build/, 'CI 未跑构建')
    }],

    ['ESLint 缓存按内容 hash 且 CI 持久化 .eslintcache', () => {
        const pkg = JSON.parse(read('package.json'))
        assert.match(pkg.scripts.lint, /--cache\b/, 'lint 脚本缺 --cache')
        assert.match(pkg.scripts.lint, /--cache-strategy\s+content/,
            'lint 缺 content 策略：CI fresh checkout 的 mtime 全变，缓存会全失效')
        const ci = read('.github/workflows/ci.yml')
        assert.match(ci, /actions\/cache@/, 'CI 未配置缓存动作')
        assert.match(ci, /path:\s*\.eslintcache/, 'CI 未缓存 .eslintcache')
        assert.match(ci, /hashFiles\([^)]*package-lock\.json/, '缓存 key 未绑定依赖锁文件')
    }],

    ['读外部绝对路径的单测必须有 existsSync 跳过保护', () => {
        const dir = path.join(ROOT, 'tests/unit')
        const files = fs.readdirSync(dir).filter(f => f.endsWith('.test.mjs'))
        // 外部路径特征：绝对路径前缀 / 旧机迁移目录 / Windows 盘符
        const external = /\/(Users|home|mnt|opt)\/|Previously Relocated|[A-Za-z]:\\{2}/
        const bad = []
        for (const f of files) {
            const body = read(`tests/unit/${f}`)
            if (!external.test(body)) continue
            // 同一行既含外部路径字面量、又读文件 → 无保护时 CI 必崩
            const risky = body.split('\n').some((line) =>
                external.test(line) && /readFileSync|readFile\b|openSync/.test(line))
            if (risky && !/existsSync/.test(body)) bad.push(f)
        }
        assert.deepStrictEqual(bad, [],
            `以下单测读外部路径却无跳过保护，CI 干净 checkout 会 ENOENT: ${bad.join(', ')}`)
    }],
]
