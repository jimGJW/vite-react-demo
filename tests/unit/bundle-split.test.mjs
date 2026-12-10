/**
 * bundle-split.test.mjs · 分包策略守卫
 * ===============================================================
 * 钉死 vendor-react 只装真正的 React 核心，防止路径误伤回流：
 *  1. manualChunks 不用 id.includes('react') 这类模糊匹配（仓库路径含 vite-react-demo，
 *     会把 lodash / markdown / qiankun 等所有 node_modules 包塞进首屏）；
 *  2. React 核心按 node_modules/<包名>/ 路径段精确匹配；
 *  3. 其余 node_modules 不兜底归块，交给 rolldown 按真实可达性分块；
 *  4. 首屏预加载摘除 vendor-ai 的插件仍在（按麦克风才加载的 200K+ 依赖）。
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { ok } from './harness.mjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8')
const CONFIG = read('vite.config.js')

/** 取 manualChunks 函数体（到匹配的收尾 }），避免注释干扰 */
function manualChunksBody() {
  const at = CONFIG.indexOf('manualChunks(id)')
  if (at < 0) return ''
  const open = CONFIG.indexOf('{', at)
  let depth = 0
  for (let i = open; i < CONFIG.length; i += 1) {
    if (CONFIG[i] === '{') depth += 1
    if (CONFIG[i] === '}' && --depth === 0) return CONFIG.slice(open + 1, i)
  }
  return ''
}

/** 去掉行注释与块注释后再检测，避免注释里的反例文本误伤 */
const BODY = manualChunksBody()
  .replace(/\/\*[\s\S]*?\*\//g, '')
  .replace(/\/\/[^\n]*/g, '')

export default [
  ['分包守卫：manualChunks 存在', () => ok(BODY.length > 0 && BODY.includes('node_modules'))],

  ['分包守卫：不用 id.includes 模糊匹配 react（路径误伤）', () => {
    ok(!/id\.includes\(\s*['"]react['"]\s*\)/.test(BODY), '仍有 id.includes("react") 模糊匹配')
  }],

  ['分包守卫：React 核心按路径段精确匹配', () => {
    ok(/node_modules.*react.*react-dom.*react-router.*scheduler|react\|react-dom\|react-router/.test(BODY),
      '未找到 react / react-dom / react-router / scheduler 的精确路径段匹配')
    ok(/node_modules.*\[\\\\\/\]/.test(BODY) || /node_modules.*[\\/]/.test(BODY),
      '精确匹配未锚定 node_modules 路径段')
  }],

  ['分包守卫：其余 node_modules 不兜底归块', () => {
    ok(!/return\s+['"]vendor['"]/.test(BODY), '仍有 return "vendor" 兜底，会把懒加载依赖塞进首屏')
    ok(/return undefined/.test(BODY), '缺少 return undefined 交给 rolldown 自然分块')
  }],

  ['分包守卫：vendor-ai 首屏摘除插件仍在', () => {
    ok(CONFIG.includes('trim-ai-vendor-preload'), '摘除插件缺失')
    ok(/vendor-ai/.test(CONFIG) && /modulepreload/.test(CONFIG), '摘除目标不正确')
  }],
]
