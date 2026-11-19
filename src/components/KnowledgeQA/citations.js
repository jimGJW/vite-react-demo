/**
 * KnowledgeQA 引用溯源管线（纯函数 · 零依赖）
 * ===============================================================
 * 移植自 hc-apm-mobile-old/src/containers/chatbot/common/citations.js。
 * done 帧的 references 是结构化数据，但正文里没有锚点；这里把引用挂回段落：
 *   · 新后端：正文自带 <kb citation_id="S8" doc="…" chunk_id="…" kb_id="…" /> 精确落点；
 *   · 老历史：没有标签，用 matchSnippet/content 抽关键词，段落命中 ≥2 个（或 ≥30%）才加角标。
 *
 * 角标写成 markdown 链接 [n](#hc-cite-n) 而不是自定义协议：
 * react-markdown 默认 uriTransformer 会过滤未知协议，hash 形式不用关掉安全校验。
 */

export const CITE_HREF_PREFIX = '#hc-cite-'

/** 一个答案最多 3 个角标，再多气泡里就只剩角标了 */
const MAX_CITES = 3

const KB_TAG = /<kb\b[^>]*\/?>/gi
const KB_ATTR = /([\w-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g

function xmlUnescape(s) {
  return String(s || '')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
}

function attributesOf(raw) {
  const attrs = {}
  let m
  KB_ATTR.lastIndex = 0
  while ((m = KB_ATTR.exec(raw))) {
    attrs[m[1].toLowerCase()] = xmlUnescape(m[2] !== undefined ? m[2] : m[3])
  }
  return attrs
}

/**
 * 引用编号：优先用后端给的 citationId（S8 → 8），没有时沿用 references 下标 + 1。
 * 角标、来源面板行、正文 href 三处必须用同一个编号，否则点 #8 会打开 #1 的片段。
 */
export function citationNumber(ref, index) {
  const raw = ref && (ref.citationId || ref.citation_id)
  const m = /^S?(\d+)$/i.exec(String(raw || '').trim())
  return m ? Number(m[1]) : index + 1
}

function buildCiteLookup(cites) {
  const byId = new Map()
  const byChunk = new Map()
  const byDoc = new Map()
  const byKb = new Map()
  ;(cites || []).forEach(cite => {
    if (!cite) return
    const ref = cite.ref || {}
    const id = String(cite.citationId || ref.citationId || '').trim()
    if (id) byId.set(id.toUpperCase(), cite)
    if (ref.chunkId) byChunk.set(String(ref.chunkId), cite)
    if (ref.documentTitle) byDoc.set(String(ref.documentTitle), cite)
    if (ref.knowledgeBaseId) byKb.set(String(ref.knowledgeBaseId), cite)
  })
  return { byId, byChunk, byDoc, byKb }
}

function citeForTag(attrs, lookup) {
  const id = String(attrs.citation_id || attrs.citationid || '').trim()
  if (id) {
    const exact = lookup.byId.get(id.toUpperCase())
    if (exact) return exact
    // citation_id 写法可能在 S8 / 8 之间漂移，按数字再兜一次
    const m = /^S?(\d+)$/i.exec(id)
    if (m) {
      const n = Number(m[1])
      const byS = lookup.byId.get(`S${n}`) || lookup.byId.get(String(n))
      if (byS) return byS
    }
  }
  const chunk = String(attrs.chunk_id || attrs.chunkid || '').trim()
  if (chunk && lookup.byChunk.has(chunk)) return lookup.byChunk.get(chunk)
  const doc = String(attrs.doc || '').trim()
  if (doc && lookup.byDoc.has(doc)) return lookup.byDoc.get(doc)
  const kb = String(attrs.kb_id || attrs.kbid || '').trim()
  if (kb && lookup.byKb.has(kb)) return lookup.byKb.get(kb)
  return null
}

/** 把 <kb …/> 换成 [n](#hc-cite-n)；没有对应引用时丢掉标签，不把内部标签露给用户 */
function replaceKbTags(source, cites) {
  if (!source || source.toLowerCase().indexOf('<kb') < 0) {
    return { text: source, changed: false }
  }
  const lookup = buildCiteLookup(cites)
  let changed = false
  let text = source.replace(KB_TAG, raw => {
    changed = true
    const cite = citeForTag(attributesOf(raw), lookup)
    return cite ? `[${cite.n}](${CITE_HREF_PREFIX}${cite.n})` : ''
  })
  // 流式期间可能只收到半截标签（还没有结束的 >）：先藏起来，等完整了再落角标
  text = text.replace(/<kb\b[^>]*$/i, () => {
    changed = true
    return ''
  })
  // 兼容成对写法 <kb …>…</kb>；后端目前是自闭合的
  return { text: text.replace(/<\/kb>/gi, ''), changed }
}

function docKeyOf(ref, index) {
  return ref.documentId || ref.documentTitle || 'anon-' + index
}

const STOP_WORDS = new Set([
  '的', '了', '在', '是', '我', '有', '和', '就', '不', '人', '都', '一', '一个', '上', '也',
  '很', '到', '说', '要', '去', '你', '会', '着', '没有', '看', '好', '自己', '这', '那',
  '个', '之', '与', '及', '等', '或', '为', '以', '而', '因', '于', '被', '将', '从',
  '对', '把', '让', '向', '给', '使', '由', '关于', '根据', '按照', '通过', '进行',
  '需要', '可以', '使用', '建议', '确保', '注意', '可能', '应该', '必须',
  'the', 'a', 'an', 'is', 'are', 'was', 'were', 'be', 'been', 'being', 'have', 'has', 'had',
  'do', 'does', 'did', 'will', 'would', 'could', 'should', 'may', 'might', 'can', 'must',
  'to', 'of', 'in', 'for', 'on', 'with', 'at', 'by', 'from', 'as', 'into', 'through', 'during',
])

/** 从引用片段抽关键词：去标点、按空白/标点切词、滤停用词与单字 */
export function extractCiteKeywords(text) {
  const cleaned = String(text || '')
    .replace(/^#+\s*/, '')
    .replace(/[【】[\]()（）"'`~!@#$%^&*+=|\\{}:;<>?/]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

  return cleaned
    .split(/[\s,，.。;；:：!?！?/\\-]+/)
    .filter(w => w.length >= 2)
    .filter(w => !STOP_WORDS.has(w.toLowerCase()))
}

function computeMatchScore(keywords, lowerText) {
  let count = 0
  keywords.forEach(kw => {
    if (lowerText.indexOf(kw.toLowerCase()) >= 0) count++
  })
  return count
}

/** 一个引用片段自己的原文定位点；一个片段可能有多处章节/页码 */
export function referenceLocations(ref) {
  const sections = []
  ;(ref.locators || []).forEach(loc => {
    const section = loc.section || ''
    const page = loc.pageDisplay || loc.pageLabel || (loc.page != null ? String(loc.page) : '')
    const quote = loc.quote || ''
    if (!section && !page && !quote.trim()) return
    // 只有引用原文时用原文做去重键，否则多个 quote-only 定位点会被并成一条
    const sig = section || page ? section + '|' + page : quote
    if (!sections.some(s => s.sig === sig)) {
      sections.push({ sig, section, page, quote })
    }
  })
  return sections
}

/**
 * locators 为空时的行标题兜底：从正文往下找第一行有内容的东西，
 * 跳过纯图片行（chunk 常以 ![image 461](images/imageFile461.png) 开头）和空行。
 * 是 Markdown 标题 → 取标题文本；是普通正文 → 去掉图片/链接/HTML 后截断成一行。
 * 只取第一段有内容的行：正文中间的标题属于后面的段落，拿来当整条片段的名字会指错。
 */
const IMAGE_ONLY_LINE = /^\s*(?:!\[[^\]]*\]\([^)]*\)\s*)+$/i

export function chunkTitle(ref, max = 48) {
  const text = String((ref && (ref.content || ref.matchSnippet)) || '')
  let first = ''
  for (const line of text.split(/\r?\n/)) {
    const probe = line.replace(/<br\s*\/?>/gi, ' ').trim()
    if (!probe || IMAGE_ONLY_LINE.test(probe)) continue
    first = probe
    break
  }
  if (!first) return ''

  const heading = first.match(/^\s{0,3}#{1,6}\s+(.*?)\s*#*\s*$/)
  if (heading) {
    const title = heading[1].trim()
    return title.length > max ? title.slice(0, max) + '…' : title
  }

  const cleaned = first
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/https?:\/\/\S+/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#*_`>[\]()|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  if (!cleaned) return ''
  return cleaned.length > max ? cleaned.slice(0, max) + '…' : cleaned
}

/**
 * references → 可标到正文里的引用条目。
 * n 是 ref 序号（与后端 ref[n] 对齐）；来源面板按文档归组，但章节行显示原始编号，
 * 所以同一文档下的编号可能不连续（如 #1、#11）。没有关键词的片段进不了正文，但仍占编号。
 * 带 citationId 的片段即使没有关键词也必须留在索引里，否则 <kb> 标签找不到对应引用会被丢掉。
 */
export function buildCitationIndex(references) {
  if (!Array.isArray(references)) return []

  const cites = []
  references.forEach((ref, index) => {
    if (!ref) return
    const citationId = String(ref.citationId || ref.citation_id || '').trim()
    const phrases = []
    if (ref.matchSnippet && String(ref.matchSnippet).trim()) phrases.push(String(ref.matchSnippet).trim())
    if (ref.content && String(ref.content).trim()) phrases.push(String(ref.content).trim())

    const keywords = new Set()
    phrases.forEach(text => extractCiteKeywords(text).forEach(kw => keywords.add(kw)))
    if (!keywords.size && !citationId) return

    cites.push({
      n: citationNumber(ref, index),
      citationId,
      ref,
      docTitle: ref.documentTitle || '未知文档',
      docId: ref.documentId || ref.documentTitle || '',
      keywords: Array.from(keywords),
      sections: referenceLocations(ref),
    })
  })
  return cites.sort((a, b) => a.n - b.n)
}

/**
 * 引用正文里的 <br> 不能原样交给 react-markdown（没挂 rehype-raw 会渲染成字面量）。
 * 知识库这类标签基本都在表格单元格里，直接换行会把表格行拆断，所以按行判断：
 * 表格行内换成空格，普通段落换成空行；连续 <br><br> 合一次。
 */
export function normalizeChunkMarkdown(text) {
  if (!text) return text
  return String(text)
    .split(/\r?\n/)
    .map(line => line.replace(/(?:<br\s*\/?>\s*)+/gi, /^\s*\|/.test(line) ? ' ' : '\n\n'))
    .join('\n')
}

/**
 * 在每个命中的段落末尾追加 [n](#hc-cite-n)。
 * 代码块和表格不标：那里的文本是样例/数据，挂来源角标会误导。
 * 有 <kb> 标签就只按标签落点；即使 references 还没到（流式期间 cites 为空），
 * 也先把标签吃掉，免得把内部标签当正文露出来。
 */
export function annotateCitations(text, cites) {
  const source = String(text || '')
  if (!source) return source

  const inline = replaceKbTags(source, cites)
  if (inline.changed) return inline.text

  if (!Array.isArray(cites) || !cites.length) return source
  if (source.indexOf(CITE_HREF_PREFIX) >= 0) return source

  let placed = 0
  const parts = source.split(/(\n{2,})/)

  for (let i = 0; i < parts.length && placed < MAX_CITES; i += 2) {
    const block = parts[i]
    const trimmed = block.trim()
    if (!trimmed) continue
    if (/^```/.test(trimmed) || /^\|/.test(trimmed)) continue
    if (trimmed.replace(/\s/g, '').length < 5) continue

    const lower = trimmed.toLowerCase()
    let best = null
    let bestScore = 0
    cites.forEach(cite => {
      const score = computeMatchScore(cite.keywords, lower)
      if (score > bestScore) {
        bestScore = score
        best = cite
      }
    })

    if (best && (bestScore >= 2 || bestScore / best.keywords.length >= 0.3)) {
      parts[i] = block.replace(/\s+$/, '') + `[${best.n}](${CITE_HREF_PREFIX}${best.n})`
      placed++
    }
  }

  return parts.join('')
}

/**
 * 来源面板按文档归组。文档不编号，组内每个片段一行、各自带原始 ref 编号；
 * 同一片段的多个 locator 收在同一行里，不合并不同片段。
 */
export function groupReferences(references) {
  if (!Array.isArray(references)) return []

  const groups = []
  const byDoc = new Map()

  references.forEach((ref, index) => {
    if (!ref) return
    const key = docKeyOf(ref, index)
    let group = byDoc.get(key)
    if (!group) {
      group = {
        key,
        title: ref.documentTitle || '未知文档',
        id: ref.documentId || '',
        rows: [],
      }
      byDoc.set(key, group)
      groups.push(group)
    }
    group.rows.push({
      n: citationNumber(ref, index),
      ref,
      locations: referenceLocations(ref),
      title: chunkTitle(ref),
    })
  })

  groups.forEach(group => {
    group.ref = group.rows[0] ? group.rows[0].ref : null
  })

  return groups
}