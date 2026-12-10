/**
 * json-polling.test.mjs · 看板轮询 hook 收敛守卫
 * ===============================================================
 * 钉死以下契约，防止三看板实现再次漂移：
 *  1. ocean / geo / astro 三处不再各自定义 usePolling / getJSON，都引用公共 hook；
 *  2. 公共 hook 保持「0ms 首拉 + 卸载忽略 + AbortError 不算错误」既有语义；
 *  3. 后台暂停轮询 + 回前台补拉（原 astro 注释声称但没实现，三处收敛后做对）；
 *  4. SSR 安全：document 不存在时不注册 visibilitychange；
 *  5. 三看板仍各自保留 POLL 间隔表与 useXxxData 导出（行为契约不变）。
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { ok } from './harness.mjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8')

const HOOK = 'src/hooks/useJsonPolling.js'
const BOARDS = [
  ['src/lib/astro/useAstroData.js', 'useAstroData', 'POLL'],
  ['src/lib/geo/useGeoData.js', 'useGeoData', 'POLL'],
  ['src/lib/ocean/useOceanData.js', 'useOceanData', 'POLL'],
]

export default [
  ['轮询守卫：公共 hook 存在且导出 useJsonPolling', () => {
    const s = read(HOOK)
    ok(/export function useJsonPolling\(/.test(s), '公共 hook 未导出')
    ok(/export async function getJSON\(/.test(s), 'getJSON 未收敛到公共模块')
  }],

  ['轮询守卫：三看板不再各自定义 usePolling/getJSON', () => {
    for (const [file] of BOARDS) {
      const s = read(file)
      ok(!/function usePolling\s*\(/.test(s), `${file} 仍有本地 usePolling 定义`)
      ok(!/(?:async\s+)?function getJSON\s*\(/.test(s), `${file} 仍有本地 getJSON 定义`)
    }
  }],

  ['轮询守卫：三看板都引用公共 hook', () => {
    for (const [file] of BOARDS) {
      ok(read(file).includes("from '@/hooks/useJsonPolling.js'"), `${file} 未引用公共 hook`)
    }
  }],

  ['轮询守卫：三看板保留各自 POLL 表与导出（行为不变）', () => {
    for (const [file, exportName] of BOARDS) {
      const s = read(file)
      ok(/const POLL\s*=/.test(s), `${file} 丢了 POLL 间隔表`)
      ok(s.includes(`export function ${exportName}(`), `${file} 丢了 ${exportName} 导出`)
      ok(s.includes('reloadAll'), `${file} 丢了 reloadAll 聚合`)
    }
  }],

  ['轮询守卫：首拉用 0ms 定时器、避开同步 setState', () => {
    const s = read(HOOK)
    ok(/setTimeout\(load,\s*0\)/.test(s), '首拉不是 0ms 定时器，会触发 set-state-in-effect')
    ok(!/useEffect\(\(\)\s*=>\s*\{\s*load\(\)/.test(s), 'effect 里同步调用了 load()')
  }],

  ['轮询守卫：后台暂停 + 回前台补拉', () => {
    const s = read(HOOK)
    ok(/setInterval\(\(\)\s*=>\s*\{[\s\S]{0,120}isVisible\(\)[\s\S]{0,60}load\(\)/.test(s),
      '定时器未做后台暂停判断')
    ok(/document\.visibilityState\s*===\s*'visible'/.test(s) && /visibilitychange/.test(s),
      '缺少回前台补拉')
    ok(/function isVisible\(\)/.test(s), '缺少 isVisible 判定')
  }],

  ['轮询守卫：SSR 安全（document 守卫）', () => {
    const s = read(HOOK)
    ok(/typeof document === 'undefined'/.test(s), '未做 document 存在性守卫')
    ok(/isVisible\(\)/.test(s.replace(/typeof document === 'undefined'[^;]*;/g, '')), 'isVisible 应处理 SSR')
  }],

  ['轮询守卫：卸载后忽略回调与 AbortError 容错', () => {
    const s = read(HOOK)
    ok(/aliveRef\.current\s*=\s*false/.test(s), '卸载未清理 aliveRef')
    ok(/e\.name\s*!==\s*'AbortError'/.test(s), 'AbortError 未做容错')
    ok(/if \(!aliveRef\.current\) return/.test(s), '回调未检查 aliveRef')
  }],
]
