/**
 * docRefLinks.js · 正文 .md 交叉引用 → 文档中心直达链接（纯函数 + remark 插件）
 * ===============================================================
 * 归档文档正文里有大量「见 docs/AG-UI-A2UI-GUIDE.md」「配套文档：XXX.md」这类引用，
 * 以前是死文本，读者点不了。这里在 mdast 层把它们改写成
 *   [原文](/ai-guide?doc=<key>)
 * 点击即在 /ai-guide 内跳到对应文档 —— 与页面内的文档 tabbar、归档路径链接同一套定位。
 *
 * 为什么放在渲染层而不是批量改 58 个 md：
 *   1. md 是唯一真源，改正文会动到代码块里的路径示例，容易误伤；
 *   2. 渲染层按当次 catalog 的「文件名 → key」映射生成，新增文档自动生效，
 *      不用回头改历史文档；
 *   3. 纯函数 + mdast 树操作，可被 Node 单测直接构造树验证（无需浏览器）。
 *
 * 安全边界：
 *   · 已经是 link / linkReference 的节点跳过内部，绝不产生嵌套链接；
 *   · 代码块（mdast 的 code 节点没有 children）天然不进入遍历；
 *   · 只在映射里存在的 .md 才转链接，README.md 之类不误伤。
 */

/** 匹配一段文本里可能的 .md 引用（路径前缀可选，文件名可含中文/点/连字符） */
const DOC_REF_RE = /(?:@root\/|\.?\/)?(?:docs\/)?([\w\u4e00-\u9fa5.-]+\.md)/g

/** 取路径末段文件名：docs/AG-UI-A2UI-GUIDE.md → AG-UI-A2UI-GUIDE.md */
const refBase = (s) => String(s || '').replace(/^.*\//, '').trim()

/**
 * 构建「文件名 / 路径 → 文档 key」映射（乐享文档无本地路径，跳过）。
 * @param {Array<object>} docs catalog 扁平文档清单
 * @returns {Map<string,string>}
 */
export function buildDocRefMap(docs) {
  const map = new Map()
  for (const d of Array.isArray(docs) ? docs : []) {
    const path = d?.path
    const key = d?.key
    if (!path || !key || path.startsWith('lexiang://')) continue
    map.set(path, key)
    const base = refBase(path)
    if (base) map.set(base, key)
  }
  return map
}

/** 在文本里找第一个命中映射的 .md 引用，返回位置与 key */
function firstRef(text, refMap) {
  DOC_REF_RE.lastIndex = 0
  let m = DOC_REF_RE.exec(text)
  while (m) {
    const full = m[0]
    const key = refMap.get(full) || refMap.get(refBase(full))
    if (key) return { start: m.index, end: m.index + full.length, full, key }
    m = DOC_REF_RE.exec(text)
  }
  return null
}

/** 生成一个指向文档中心的 mdast link 节点 */
const linkNode = (key, text) => ({
  type: 'link',
  url: `/ai-guide?doc=${encodeURIComponent(key)}`,
  title: `打开文档：${text}`,
  children: [{ type: 'text', value: text }],
})

/**
 * 把一段纯文本按已知文档引用拆成 mdast 节点数组。
 * @returns {Array<object>|null} 没有引用时返回 null（调用方保留原 text 节点）
 */
export function splitTextByRefs(text, refMap) {
  if (!(refMap instanceof Map) || !refMap.size) return null
  const out = []
  let rest = String(text || '')
  let guard = 0
  while (guard++ < 200) {
    const hit = firstRef(rest, refMap)
    if (!hit) break
    if (hit.start > 0) out.push({ type: 'text', value: rest.slice(0, hit.start) })
    out.push(linkNode(hit.key, hit.full))
    rest = rest.slice(hit.end)
  }
  if (!out.length) return null
  if (rest) out.push({ type: 'text', value: rest })
  return out
}

/**
 * 直接改写 mdast 树：把 .md 引用变成文档直达链接（原地修改并返回同一棵树）。
 * @param {object} tree mdast 根节点
 * @param {Map<string,string>} refMap buildDocRefMap 的结果
 */
export function linkifyDocRefTree(tree, refMap) {
  if (!tree || typeof tree !== 'object' || !(refMap instanceof Map)) return tree
  const visit = (node) => {
    const children = node?.children
    if (!Array.isArray(children)) return
    for (let i = 0; i < children.length; i += 1) {
      const child = children[i]
      if (!child || typeof child !== 'object') continue
      /* 已是链接：跳过其内部，避免链接套链接 */
      if (child.type === 'link' || child.type === 'linkReference') continue
      /* 行内代码里的文件名（正文绝大多数引用形式）：保留代码样式，套上链接 */
      if (child.type === 'inlineCode' && typeof child.value === 'string') {
        const key = refMap.get(child.value) || refMap.get(refBase(child.value))
        if (key) {
          children[i] = {
            type: 'link',
            url: `/ai-guide?doc=${encodeURIComponent(key)}`,
            title: `打开文档：${child.value}`,
            children: [{ type: 'inlineCode', value: child.value }],
          }
        }
        continue
      }
      /* 裸文本里的引用：拆成多节点 */
      if (child.type === 'text' && typeof child.value === 'string') {
        const parts = splitTextByRefs(child.value, refMap)
        if (parts && parts.length > 1) {
          children.splice(i, 1, ...parts)
          i += parts.length - 1
          continue
        }
      }
      visit(child)
    }
  }
  visit(tree)
  return tree
}

/**
 * remark 插件工厂：给 react-markdown 传 remarkAiDocLinks(refMap)。
 * @param {Map<string,string>} refMap
 * @returns {(tree: object) => object}
 */
export function remarkAiDocLinks(refMap) {
  return (tree) => linkifyDocRefTree(tree, refMap)
}
