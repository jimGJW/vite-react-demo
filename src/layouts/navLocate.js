/**
 * navLocate.js · 菜单定位纯函数（无副作用，可单测）
 * ===============================================================
 * 解决的问题：侧边栏菜单条目过多（100+ 条，存量项目还多套一层），
 * 刷新后搜索词清零，靠滚动翻找某个入口成本很高。
 * 「菜单定位器」据此提供一条直达路径：列出全量菜单条目 → 点一下 →
 * 自动展开祖先分组 + 跳到路由 + 把目标项滚动到视野中央并闪烁高亮。
 *
 * 与 navSearch.js 的分工：
 *  - navSearch.js 负责「过滤」（把菜单树裁剪成命中子集，喂给 antd Menu）
 *  - navLocate.js 负责「定位」（把菜单树摊平成带面包屑的条目清单 + 找祖先链）
 *
 * 关键约定：
 *  - 分隔符项（disabled / __sep- 前缀）一律不进定位清单；
 *  - 分组节点（带 children）产出 type='group' 条目，路由叶子产出 type='route'；
 *  - 每个条目自带 ancestors（祖先分组 key 链）—— 定位时用它把折叠的分组撑开；
 *  - 子应用动态菜单的 key 形如 micro:vue:/kit，同样按 route 处理，交给调用方分流。
 * 改坏影响：定位器列不出菜单 / 定位后分组不展开 / 滚动找不到目标项。
 */

/** 最近访问记录在 localStorage 的键（刷新后仍可快速回到上次的页面） */
export const NAV_RECENT_KEY = 'app.nav.recent.v1'

/** 最近访问最多保留条数 */
export const NAV_RECENT_LIMIT = 8

/** 是否为不可导航的分隔符项（与 navSearch.js 同口径） */
function isSeparator(item) {
  return item?.disabled === true || (typeof item?.key === 'string' && item.key.startsWith('__sep-'))
}

/**
 * 递归提取 label 里的纯文本（字符串 / 数字 / React 节点 children）。
 * 菜单 label 可能是 antd 的 React 节点（如分隔符标题），定位清单只取可读文本。
 */
function nodeText(node) {
  if (node == null || node === false || node === true) return ''
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(nodeText).join('')
  if (typeof node === 'object' && 'props' in node) return nodeText(node.props?.children)
  return ''
}

/**
 * 统计一棵菜单子树里可跳转叶子（路由项）的数量。
 * @param {Array} arr antd Menu items 结构
 * @returns {number}
 */
export function countNavLeaves(arr) {
  let n = 0
  for (const item of arr || []) {
    if (!item || isSeparator(item)) continue
    if (Array.isArray(item.children) && item.children.length) n += countNavLeaves(item.children)
    else if (typeof item?.key === 'string' && item.key) n += 1
  }
  return n
}

/**
 * 摊平导航树 → 定位条目清单。
 *
 * 每个条目形如：
 * { type:'route'|'group', key, label, icon, ancestors:string[], breadcrumb:string[], leafCount?:number }
 *  - ancestors：祖先分组 key 链（定位时用来展开折叠的分组）
 *  - breadcrumb：祖先分组名链（面板里显示「分组 › 子分组」）
 *  - leafCount：仅分组条目有值，表示其下可跳转条目的数量
 *
 * @param {Array} items antd Menu items 结构（原始未装饰的 navItems 或子应用菜单）
 * @returns {Array} 定位条目清单（按菜单原有顺序）
 */
export function flattenNavItems(items) {
  const out = []
  const walk = (arr, trail) => {
    for (const item of arr || []) {
      if (!item || isSeparator(item)) continue
      const key = typeof item.key === 'string' ? item.key : ''
      if (!key) continue
      const label = nodeText(item.label)
      const hasChildren = Array.isArray(item.children) && item.children.length > 0

      if (hasChildren) {
        /* 分组本身也是一个可定位目标：点它 = 展开它并把分组标题滚到眼前 */
        out.push({
          type: 'group',
          key,
          label,
          icon: item.icon,
          ancestors: trail.map((g) => g.key),
          breadcrumb: trail.map((g) => g.label),
          leafCount: countNavLeaves(item.children),
        })
        walk(item.children, [...trail, { key, label }])
      } else {
        out.push({
          type: 'route',
          key,
          label,
          icon: item.icon,
          ancestors: trail.map((g) => g.key),
          breadcrumb: trail.map((g) => g.label),
        })
      }
    }
  }
  walk(items || [], [])
  return out
}

/**
 * 在定位清单里按 key 找条目。
 * @param {Array} entries flattenNavItems 的产物
 * @param {string} key 菜单 key
 * @returns {object|null}
 */
export function findNavEntry(entries, key) {
  if (!key) return null
  return (entries || []).find((e) => e.key === key) || null
}

/**
 * 取定位清单里所有「可跳转」的条目（排除分组节点）。
 * @param {Array} entries flattenNavItems 的产物
 * @returns {Array}
 */
export function routeEntries(entries) {
  return (entries || []).filter((e) => e.type === 'route')
}

/**
 * 读取最近访问的菜单 key 列表（最近在前）。
 * @returns {string[]} 解析失败按空列表处理
 */
export function readNavRecent() {
  try {
    const raw = localStorage.getItem(NAV_RECENT_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed.filter((k) => typeof k === 'string') : []
  } catch {
    return []
  }
}

/**
 * 把一个 key 记入最近访问（去重、置顶、最多 NAV_RECENT_LIMIT 条）。
 * 纯函数：返回新数组，不写 localStorage（写入由调用方负责）。
 * @param {string} key 菜单 key
 * @param {string[]} list 当前列表（最近在前）
 * @returns {string[]} 新列表
 */
export function pushNavRecent(key, list) {
  if (!key) return list || []
  const rest = (list || []).filter((k) => k !== key)
  return [key, ...rest].slice(0, NAV_RECENT_LIMIT)
}

/**
 * 把最近访问列表写回 localStorage（隐私模式写入失败时静默忽略）。
 * @param {string[]} list
 */
export function writeNavRecent(list) {
  try { localStorage.setItem(NAV_RECENT_KEY, JSON.stringify(list || [])) } catch { /* ignore */ }
}

/**
 * 生成定位条目在面板里的分组标题（面包屑）。
 *
 * 规则（保证「分组标题项」与「它下面的路由项」落在同一组，面板里自然合并）：
 *  - 分组条目：面包屑 + 自身名，例如「存量项目（63） › Vue 系」
 *  - 路由条目：面包屑，例如「存量项目（63） › Vue 系」
 *  - 顶层路由：统一归到 topGroup（默认「顶层」）
 *
 * @param {object} entry 定位条目
 * @param {string} topGroup 顶层分组的兜底标题
 * @returns {string}
 */
export function paletteGroupTitle(entry, topGroup = '顶层') {
  const bc = entry?.breadcrumb || []
  if (entry?.type === 'group') return [...bc, entry.label].filter(Boolean).join(' › ')
  return bc.length ? bc.join(' › ') : topGroup
}
