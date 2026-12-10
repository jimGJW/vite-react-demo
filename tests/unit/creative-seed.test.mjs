/**
 * 创意 demo 的种子化随机守卫。
 *
 * 背景：88 个 demo 里 57 个靠随机数决定初始布局或随机事件。改造前用 Math.random，
 * 薄壳的「重开」只是重建实例，于是同一组参数每次画面都不同，没法复现好看的初始条件。
 * 现在统一走 src/creative/utils/random.js 的 mulberry32，每个 demo 自带模块级种子状态。
 *
 * 这里钉死四件事：
 *   1. demo 里不再有直接的 Math.random()（否则那条随机流不受种子控制）
 *   2. 用随机的 demo 都有 seed 参数，且 create() 里重置序列
 *   3. seed 的 value 是动态 getter —— 薄壳重开时灌默认值不会覆盖用户选的种子
 *   4. 真的跑起来：同种子重开两次，绘制指令序列逐字一致
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { DEMOS } from '../../src/creative/index.js'
import { applySeed, random } from '../../src/creative/utils/random.js'
import { eq, ok } from './harness.mjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const DEMOS_DIR = path.join(ROOT, 'src/creative/demos')

/* ==================== 记录型假 canvas ==================== */

/** 把绘制调用记成字符串——两次运行逐字比较，就是画面是否可复现的证明 */
function makeCtx(ops) {
  const fmt = (v) => (typeof v === 'number' ? v.toFixed(4) : String(v))
  const ctx = {
    fillStyle: '', strokeStyle: '', lineWidth: 1, globalAlpha: 1,
    font: '', textAlign: '', textBaseline: '', lineCap: '', lineJoin: '',
    miterLimit: 10, lineDashOffset: 0, globalCompositeOperation: '',
    shadowBlur: 0, shadowColor: '', shadowOffsetX: 0, shadowOffsetY: 0,
    filter: '', imageSmoothingEnabled: true, imageSmoothingQuality: '', direction: '',
  }
  const rec = (name) => (...args) => {
    ops.push(`${name}|${ctx.strokeStyle}|${ctx.fillStyle}|${ctx.globalAlpha}|${args.map(fmt).join(',')}`)
  }
  for (const name of [
    'save', 'restore', 'translate', 'rotate', 'scale', 'transform', 'setTransform',
    'resetTransform', 'beginPath', 'closePath', 'moveTo', 'lineTo', 'arc', 'arcTo',
    'ellipse', 'rect', 'roundRect', 'quadraticCurveTo', 'bezierCurveTo', 'clip',
    'fill', 'stroke', 'fillRect', 'strokeRect', 'clearRect', 'fillText', 'strokeText',
    'setLineDash', 'drawImage',
  ]) ctx[name] = rec(name)
  ctx.getLineDash = () => []
  ctx.createRadialGradient = () => ({ addColorStop() {} })
  ctx.createLinearGradient = () => ({ addColorStop() {} })
  ctx.createConicGradient = () => ({ addColorStop() {} })
  ctx.createPattern = () => null
  ctx.measureText = (t) => ({ width: String(t).length * 6 })
  ctx.createImageData = (w, h) => ({ width: w, height: h, data: new Uint8ClampedArray(w * h * 4) })
  ctx.getImageData = (x, y, w, h) => ({ width: w, height: h, data: new Uint8ClampedArray(w * h * 4) })
  /* 逐像素 demo 的真正输出在这里，抓整块数据的哈希而不是首像素 */
  ctx.putImageData = (img) => {
    let h = 2166136261
    for (let i = 0; i < img.data.length; i += 17) {
      h = Math.imul(h ^ img.data[i], 16777619)
    }
    ops.push(`put|${h >>> 0}`)
  }
  return ctx
}

if (typeof globalThis.document === 'undefined') {
  globalThis.document = {
    createElement: () => ({
      width: 0, height: 0,
      getContext() { return makeCtx([]) },
    }),
  }
}

/** 按薄壳的真实调用顺序跑一遍：create → resize → 灌参数 → 8 帧 → destroy */
function snapshot(demo) {
  const ops = []
  const inst = demo.create(makeCtx(ops))
  inst.resize(64, 40)
  for (const p of demo.params) inst.setParam(p.key, p.value)
  for (let i = 0; i < 8; i += 1) inst.frame(1000 + i * 16, 16 / 1000)
  inst.destroy()
  return ops.join(';')
}

/**
 * id → 源码文本。demo 的 id 与文件名不一定一致（particle-text → particleText.js），
 * 所以从源码里的 `id: 'xxx'` 反查，别猜文件名。
 */
function demoSources() {
  const map = new Map()
  const walk = (dir) => {
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, ent.name)
      if (ent.isDirectory()) walk(p)
      else if (ent.name.endsWith('.js')) {
        const src = fs.readFileSync(p, 'utf8')
        const m = src.match(/\bid:\s*'([^']+)'/)
        if (m) map.set(m[1], src)
      }
    }
  }
  walk(DEMOS_DIR)
  return map
}

const SOURCES = demoSources()

/* ==================== 用例 ==================== */

const CASES = [
  ['PRNG 本身确定：同种子同序列、异种子不同序列', () => {
    applySeed(1234)
    const a = Array.from({ length: 32 }, () => random())
    applySeed(1234)
    const b = Array.from({ length: 32 }, () => random())
    applySeed(4321)
    const c = Array.from({ length: 32 }, () => random())
    eq(b.join(','), a.join(','), '同种子两次序列不一致')
    ok(a.join(',') !== c.join(','), '不同种子却产生了相同序列')
    ok(a.every((n) => n >= 0 && n < 1), '随机值越出 [0,1)')
  }],

  ['demo 里没有直接的 Math.random（随机流全部受种子控制）', () => {
    const bad = []
    for (const [id, src] of demoSources()) {
      if (/\bMath\.random\s*\(/.test(src)) bad.push(id)
    }
    eq(bad.length, 0, `仍有 demo 用 Math.random：${bad.join(', ')}`)
  }],

  ['用随机的 demo 都有 seed 参数 + applySeed 重置，无随机的不加假控件', () => {
    const seeded = []
    const plain = []
    for (const d of DEMOS) {
      const src = SOURCES.get(d.id) || ''
      const usesRandom = /\brandom\s*\(|\brand\s*\(/.test(src)
      const hasSeed = d.params.some((p) => p.key === 'seed')
      if (usesRandom) {
        seeded.push(d.id)
        ok(hasSeed, `${d.id} 用了随机却没有 seed 参数`)
        ok(src.includes('applySeed(demoSeed)'), `${d.id} 的 create() 没有重置随机序列`)
        const p = d.params.find((x) => x.key === 'seed')
        eq(p.min, 1, `${d.id} 的 seed 下界应为 1`)
        eq(p.max, 9999, `${d.id} 的 seed 上界应为 9999`)
        ok(Number.isFinite(p.value), `${d.id} 的 seed value 不是数字`)
      } else if (hasSeed) {
        plain.push(d.id)
      }
    }
    eq(seeded.length, 57, `种子化 demo 应为 57 个，实际 ${seeded.length}`)
    eq(plain.length, 0, `无随机源的 demo 不该有 seed 控件：${plain.join(', ')}`)
  }],

  ['seed 的 value 是动态 getter：重开灌默认值不会覆盖用户选的种子', () => {
    const d = DEMOS.find((x) => x.id === 'life')
    const p = d.params.find((x) => x.key === 'seed')
    const before = p.value
    const inst = d.create(makeCtx([]))
    inst.resize(64, 40)
    inst.setParam('seed', 4321)
    eq(p.value, 4321, 'setParam 后 seed 参数值没跟上当前种子')
    inst.destroy()
    eq(p.value, 4321, 'destroy 后种子状态被意外重置')
    ok(before >= 1 && before <= 9999, 'seed 默认值越界')
  }],

  ['同种子重开两次：57 个 demo 的绘制指令逐字一致', () => {
    const bad = []
    let checked = 0
    for (const d of DEMOS) {
      if (!d.params.some((p) => p.key === 'seed')) continue
      checked += 1
      const a = snapshot(d)
      const b = snapshot(d)
      if (a !== b) bad.push(d.id)
    }
    eq(checked, 57, '应逐一验证 57 个种子化 demo')
    eq(bad.length, 0, `重开后画面不一致：${bad.join(', ')}`)
  }],

  ['换种子不破坏契约：调到 4321 后仍能稳定复现', () => {
    const d = DEMOS.find((x) => x.id === 'life')
    const inst = d.create(makeCtx([]))
    inst.resize(64, 40)
    inst.setParam('seed', 4321)
    inst.destroy()
    const a = snapshot(d)
    const b = snapshot(d)
    eq(a, b, '换种子后重开两次画面仍应一致')
    /* 恢复默认种子，避免本用例影响同进程里其它守卫 */
    const reset = d.create(makeCtx([]))
    reset.resize(64, 40)
    reset.setParam('seed', 417)
    reset.destroy()
  }],
]

export default CASES
