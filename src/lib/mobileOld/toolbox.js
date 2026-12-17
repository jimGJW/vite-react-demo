/**
 * toolbox.js · 助手工具箱统一真源（把 mobile-old 的全部功能按版本收进工具箱）
 * ===============================================================
 * 汇总三份真源，给顶部「能力工具箱」提供一份带版本维度的清单：
 *   - updates.js      → v1 首批 8 项 + v2 本批 20 项（有明确版本 / 更新时间）
 *   - aiAtlas.js      → AI 体系全景 62 项（8 域，无版本，归「AI 体系」）
 *   - assistantCaps.js → 对话增强演示 7 项（归「对话增强」）
 *
 * 一级分组按版本更新区分：全部 / v1 / v2 / AI 体系 / 对话增强。
 * 点任意非演示项 → 生成一条「介绍 XX」预设问题，助手在对话里回一张说明卡
 * （标题 + 说明 + 来源 + 落点 + 引用角标 + 用量），做到「清单即入口」。
 * 演示项仍走 assistantCaps.resolveCapabilityAnswer 原链路（工具调用/表单/视频等）。
 *
 * 文案中文直给，不新增 i18n 键。纯数据 + 纯函数，无模块级可变状态。
 */

import { ALL_FEATURE_ITEMS, UPDATE_CATEGORIES } from './updates.js'
import { AI_CAPABILITIES, AI_DOMAIN_MAP } from './aiAtlas.js'
import { ASSISTANT_CAPABILITIES, resolveCapabilityAnswer } from './assistantCaps.js'

/** 版本分组（顺序即工具箱 Tab 顺序）；count 由真源派生，不写死 */
export const TOOLBOX_GROUPS = [
  { id: 'all', label: '全部', hint: '所有功能', color: 'primary' },
  { id: 'v1', label: 'v1', hint: '2026-12-04 首批', version: 'v1', date: '2026-12-04', color: 'blue' },
  { id: 'v2', label: 'v2', hint: '2026-12-14 本批', version: 'v2', date: '2026-12-14', color: 'gold' },
  { id: 'atlas', label: 'AI 体系', hint: '8 域全景', color: 'purple' },
  { id: 'demo', label: '对话增强', hint: '实机演示', color: 'green' },
]

/** 版本徽标文案：带更新时间，工具箱项与筛选条共用 */
export const TOOLBOX_BADGES = {
  v1: { label: 'v1 · 12/04', version: 'v1', date: '2026-12-04', color: 'blue' },
  v2: { label: 'v2 · 12/14', version: 'v2', date: '2026-12-14', color: 'gold' },
  atlas: { label: 'AI 体系', version: '体系', date: '全景', color: 'purple' },
  demo: { label: '对话增强', version: '增强', date: '演示', color: 'green' },
}

const introPrompt = (title) => `介绍一下「${title}」这项能力`

/** v1 + v2 更新项（按版本分组的主角） */
const UPDATE_TOOLBOX_ITEMS = ALL_FEATURE_ITEMS.map((item) => {
  const category = UPDATE_CATEGORIES[item.category] || {}
  return {
    id: `update:${item.id}`,
    group: item.version,
    version: item.version,
    date: item.date,
    title: item.title,
    desc: item.detail,
    tag: category.label || item.category,
    tagColor: category.color || 'default',
    source: item.source,
    landing: item.landing,
    prompt: introPrompt(item.title),
  }
})

/** AI 体系全景 62 项 */
const ATLAS_TOOLBOX_ITEMS = AI_CAPABILITIES.map((item) => {
  const domain = AI_DOMAIN_MAP[item.domain] || {}
  return {
    id: `atlas:${item.id}`,
    group: 'atlas',
    version: '体系',
    date: '全景',
    title: item.title,
    desc: item.detail,
    tag: domain.label || item.domain,
    tagColor: domain.color || 'default',
    source: item.source,
    landing: item.landing,
    prompt: introPrompt(item.title),
  }
})

/** 对话增强演示 7 项（保留原预设问题，走原有增强链路） */
const DEMO_TOOLBOX_ITEMS = ASSISTANT_CAPABILITIES.map((item) => ({
  id: `demo:${item.id}`,
  group: 'demo',
  version: '增强',
  date: '演示',
  title: item.label,
  desc: item.desc,
  tag: '实机演示',
  tagColor: item.color,
  source: 'src/components/ChatBot/AnswerEnrichments.jsx',
  landing: item.desc,
  prompt: item.prompt,
}))

/** 工具箱全部功能项（v1 8 + v2 20 + AI 体系 62 + 对话增强 7 = 97） */
export const TOOLBOX_ITEMS = [
  ...UPDATE_TOOLBOX_ITEMS,
  ...ATLAS_TOOLBOX_ITEMS,
  ...DEMO_TOOLBOX_ITEMS,
]

/** 每个分组的项数（含 all），供筛选条显示，真源派生 */
export const TOOLBOX_COUNTS = Object.fromEntries(
  TOOLBOX_GROUPS.map((g) => [
    g.id,
    g.id === 'all' ? TOOLBOX_ITEMS.length : TOOLBOX_ITEMS.filter((i) => i.group === g.id).length,
  ]),
)

/** 预设问题 → 工具箱项（模块级常量，避免每次点选重复遍历） */
const PROMPT_TO_ITEM = new Map(TOOLBOX_ITEMS.map((item) => [item.prompt, item]))

/** 手打问题 → 关键词集合：英文/数字整词 + 中文 2~4 字词组 */
function keywordOf(text) {
  const s = String(text ?? '').toLowerCase()
  const keys = new Set()
  for (const w of s.match(/[a-z0-9]{2,}/g) || []) keys.add(w)
  const zh = s.replace(/[^\u4e00-\u9fa5]/g, '')
  for (let n = 2; n <= 4; n += 1) {
    for (let i = 0; i + n <= zh.length; i += 1) keys.add(zh.slice(i, i + n))
  }
  return keys
}

/** 关键词倒排索引（模块级常量，手打时零重建） */
const KEYWORD_INDEX = (() => {
  const index = new Map()
  TOOLBOX_ITEMS.forEach((item, i) => {
    for (const key of [...keywordOf(item.title), ...keywordOf(item.tag)]) {
      if (!index.has(key)) index.set(key, [])
      const rows = index.get(key)
      if (!rows.includes(i)) rows.push(i)
    }
  })
  return index
})()

/**
 * 手打问题 → 命中的工具箱项（关键词权重最高者；权重 = 命中词长度之和）。
 * 与精确 prompt 不同，这一层让「直接输入功能名」也能拿到说明卡。
 * @param {string} question 用户手打内容
 * @returns {object|null} 命中的工具箱项；无有效关键词时返回 null
 */
export function matchToolboxItem(question) {
  const q = String(question ?? '').toLowerCase().trim()
  if (!q) return null
  const scores = new Map()
  for (const key of keywordOf(q)) {
    for (const i of KEYWORD_INDEX.get(key) || []) {
      scores.set(i, (scores.get(i) || 0) + key.length)
    }
  }
  if (!scores.size) return null
  const best = [...scores.entries()].sort((a, b) => b[1] - a[1])[0]
  // 至少命中一个 2 字以上关键词（中文词组 / 英文缩写都算），避免空泛输入误触发
  if (best[1] < 2) return null
  return TOOLBOX_ITEMS[best[0]]
}

/**
 * 按版本分组 + 关键词过滤工具箱功能。
 * @param {string} groupId 'all' 或分组 id
 * @param {string} query 搜索词（标题/说明/分类/来源/落点/版本/日期上做小写包含）
 * @returns {Array} 命中的功能项（保持声明顺序）
 */
export function filterToolboxItems(groupId = 'all', query = '') {
  const q = String(query || '').trim().toLowerCase()
  return TOOLBOX_ITEMS.filter((item) => {
    if (groupId !== 'all' && item.group !== groupId) return false
    if (!q) return true
    return [item.title, item.desc, item.tag, item.source, item.landing, item.version, item.date]
      .some((v) => String(v || '').toLowerCase().includes(q))
  })
}

/** 生成一项功能的说明卡（点选 / 手打共用同一形态） */
function buildIntroAnswer(item) {
  return {
    payload: [
      `**${item.title}**`,
      '',
      item.desc,
      '',
      `> 来源模块：${item.source}`,
      `> 本项目落点：${item.landing}`,
    ].join('\n'),
    refs: [
      {
        index: 1,
        title: item.title,
        source: item.source,
        snippet: item.desc.length > 72 ? `${item.desc.slice(0, 72)}…` : item.desc,
      },
    ],
    usage: { prompt: 96, completion: 132 },
    steps: [
      { label: '识别工具箱问题', ms: 14, state: 'done' },
      { label: '检索功能真源', ms: 38, state: 'done' },
      { label: '生成说明卡', ms: 52, state: 'done' },
    ],
  }
}

/**
 * 工具箱回答解析器：交给 createMockApi({ answers }) 使用。
 * - 工具箱点选（精确 prompt）→ 说明卡；演示项 → assistantCaps 原增强链路；
 * - 手打问题 → 先走 assistantCaps 意图（token/引用/步骤/工具卡等），
 *   未命中再按关键词匹配 97 项功能说明卡；都没命中才回落内置样本。
 * @param {string} question 用户问题（工具箱点选或手动输入）
 * @returns {object|null} 增强回答 payload
 */
export function resolveToolboxAnswer(question) {
  const q = String(question == null ? '' : question).trim()
  const item = PROMPT_TO_ITEM.get(q)

  if (!item) {
    // 手打：先走增强意图（大小写不敏感 + 中英同义词），命中即返回功能卡
    const enhanced = resolveCapabilityAnswer(question)
    if (enhanced) return enhanced
    // 未命中增强：手打功能名也给出对应说明卡
    const matched = matchToolboxItem(q)
    return matched ? buildIntroAnswer(matched) : null
  }
  if (item.group === 'demo') return resolveCapabilityAnswer(question)
  return buildIntroAnswer(item)
}
