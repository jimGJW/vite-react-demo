/**
 * navSearch.js · 侧边栏菜单前端搜索（纯函数，无副作用）
 * ===============================================================
 * 供 Layout.jsx 在渲染前过滤 navItems / 子应用动态菜单：
 *  - label 可能是字符串，也可能是 antd Menu 用的 React 节点（分隔符标题），
 *    这里递归取出其中的纯文本参与匹配；
 *  - 同时匹配路由 key（去掉前导斜杠），因此输入「sdui」也能找到 /pattern-sdui；
 *  - 分组自身命中时保留其全部子项，子项命中时只保留命中的子项；
 *  - 分隔符（disabled / __sep- 前缀）在搜索态下一律不显示。
 * 改坏影响：侧边栏搜索结果缺失或展开态异常，不影响路由本体。
 */

/** 递归提取 label 里的纯文本（字符串 / 数字 / React 节点 children） */
function nodeText(node) {
  if (node == null || node === false || node === true) return ''
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(nodeText).join('')
  if (typeof node === 'object' && 'props' in node) return nodeText(node.props?.children)
  return ''
}

/**
 * 提取一个菜单项的可搜索文本（label + 完整 key + 纯路由路径），统一小写。
 * 子应用菜单 key 形如 `micro:vue:/kit`：既匹配「vue」也匹配「kit」。
 */
export function searchableText(item) {
  const label = nodeText(item.label)
  const key = typeof item.key === 'string' ? item.key : ''
  const path = key.replace(/^micro:[^:]*:/, '').replace(/^\//, '')
  return `${label} ${key} ${path}`.toLowerCase()
}

/** 是否为不可导航的分隔符项 */
function isSeparator(item) {
  return item.disabled === true || (typeof item.key === 'string' && item.key.startsWith('__sep-'))
}

/**
 * 按关键词过滤菜单树（大小写不敏感、label 与路由 key 双通道匹配）。
 * @param {Array} items antd Menu items 结构
 * @param {string} query 关键词（内部自行 trim）
 * @returns {Array} 过滤后的菜单树；query 为空时原样返回
 */
export function filterNavItems(items, query) {
  const q = query.trim().toLowerCase()
  if (!q) return items

  const result = []
  for (const item of items) {
    if (isSeparator(item)) continue

    if (Array.isArray(item.children) && item.children.length) {
      const matchedChildren = filterNavItems(item.children, q)
      if (matchedChildren.length) {
        result.push({ ...item, children: matchedChildren })
      } else if (searchableText(item).includes(q)) {
        // 分组自身命中：展示其下全部可导航子项（孙级如有分隔符同样剔除）
        result.push({ ...item, children: item.children.filter((c) => !isSeparator(c)) })
      }
      continue
    }

    if (searchableText(item).includes(q)) result.push(item)
  }
  return result
}

/**
 * 按功能版本批次过滤菜单树：只保留属于该批次的路由项及其祖先分组。
 * @param {Array} items antd Menu items 结构
 * @param {string} releaseId 批次 id；'all' / 空时原样返回
 * @param {Object} routeReleases ROUTE_RELEASES（route -> release id[]）
 * @returns {Array} 过滤后的菜单树
 */
export function filterByRelease(items, releaseId, routeReleases) {
  if (!releaseId || releaseId === 'all') return items

  const result = []
  for (const item of items) {
    if (isSeparator(item)) continue
    if (Array.isArray(item.children) && item.children.length) {
      const matchedChildren = filterByRelease(item.children, releaseId, routeReleases)
      if (matchedChildren.length) result.push({ ...item, children: matchedChildren })
      continue
    }
    /* 分组 key / 子应用 micro: key 不在版本表里，只认主应用路由 */
    const key = typeof item.key === 'string' ? item.key : ''
    if (!key.startsWith('/')) continue
    const route = key.split('?')[0]
    if ((routeReleases[route] || []).includes(releaseId)) result.push(item)
  }
  return result
}

/** 收集菜单树里所有带 children 的分组 key（搜索态用于自动展开） */
export function collectGroupKeys(items) {
  return items.flatMap((item) => (
    Array.isArray(item.children) && item.children.length
      ? [item.key, ...collectGroupKeys(item.children)]
      : []
  ))
}
