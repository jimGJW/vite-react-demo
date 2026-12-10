/**
 * docLoaders.js · AiGuide 文档 loader 的 key 归一化（纯函数）
 * ===============================================================
 * Vite 把 import.meta.glob('@root/docs/*.md') 的 key 转成 '/docs/xxx.md'（前导斜杠），
 * 而后端 catalog 下发的 path 是 'docs/xxx.md'（无斜杠）。两边必须归一化到同一形状，
 * 否则 getDocLoader 永远返回 null、正文静默全空（SSR 不断言正文，测不出来）。
 *
 * 独立成模块的原因：Node 单测无法 import 含 import.meta.glob 的 JSX，
 * 把纯函数抽出来才能钉死这条契约。
 */

/**
 * 归一化 glob key 或 catalog path 为统一形状：'docs/xxx.md'
 * 兼容 '/docs/xxx.md'、'./docs/xxx.md'、'@root/docs/xxx.md' 等前缀。
 */
export function normalizeDocKey(key) {
  if (typeof key !== 'string' || !key) return ''
  return key.replace(/^(\.?\/|@root\/)+/, '')
}

/**
 * 把 import.meta.glob 结果构建成 path → loader 映射。
 * @param {Record<string, Function>} globResult import.meta.glob 的原始结果
 * @returns {Record<string, Function>} 归一化后的映射
 */
export function buildDocLoaders(globResult) {
  return Object.fromEntries(
    Object.entries(globResult || {}).map(([key, loader]) => [normalizeDocKey(key), loader]),
  )
}

/** 从映射里取 loader；未命中返回 null（乐享文档走 doc.raw 分支） */
export function getDocLoader(loaders, path) {
  const key = normalizeDocKey(path)
  return key ? (loaders[key] || null) : null
}
