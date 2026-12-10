/**
 * styles-determinism.test.mjs · 构建确定性守卫
 * ===============================================================
 * 事故背景：Login/index.scss 用 math.random() 在 SCSS 编译期生成星点坐标，
 * 导致每次构建的 CSS 都不同 → Login chunk hash 变 → 入口 chunk 引用变 →
 * 整条缓存链失效（三次连续构建得到三个不同的 index hash）。
 * 同批还发现尺寸参数已带 px 单位、函数内又拼一次 px，产物里是无效的 `1pxpx`，
 * 星星层其实一直没渲染。本守卫钉死这两项，防止回归。
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { ok } from './harness.mjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
  const p = path.join(dir, e.name)
  return e.isDirectory() ? walk(p) : [p]
})
/** 去掉 SCSS 块注释再检查，避免注释里的说明文字被误判为真实调用 */
const codeOf = (file) => fs.readFileSync(file, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')

const LOGIN = path.join(ROOT, 'src/pages/Login/index.scss')

export default [
  ['SCSS 无编译期随机源（构建产物必须字节确定）', () => {
    for (const base of ['src', 'screen-app/src']) {
      const dir = path.join(ROOT, base)
      if (!fs.existsSync(dir)) continue
      for (const file of walk(dir).filter((f) => f.endsWith('.scss'))) {
        ok(!/\b(?:math\.)?random\s*\(/.test(codeOf(file)),
          `${path.relative(ROOT, file)} 含编译期 random()，每次构建 hash 都会变`)
      }
    }
  }],

  ['Login 星层用确定性 seed 而非随机坐标', () => {
    const code = codeOf(LOGIN)
    ok((code.match(/\$seed:\s*0/g) || []).length === 2,
      'star-field / streak-field 应各有确定性 seed 默认值')
    ok(code.includes('(($i * 197 + $seed * 31) % $tile) + 1'), '星点 x 坐标不是确定性公式')
    ok(!/sass:math/.test(code), '不再需要 sass:math')
  }],

  ['尺寸参数带单位，插值时不再重复拼 px', () => {
    const code = codeOf(LOGIN)
    ok(!/#\{\$(?:size|w|h)\}px/.test(code), '尺寸参数已带 px，再拼接会产生无效的 1pxpx')
    ok((code.match(/star-field\(/g) || []).length >= 5, '星层调用数异常')
  }],
]
