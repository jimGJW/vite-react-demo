/**
 * KnowledgeQA 会话缓存（实例工厂 · 可注入 storage 供单测）
 * ===============================================================
 * 提炼自 hc-apm-mobile-old 的两份实践：
 *   · chatbot/CACHE_FEATURE.md —— localStorage + 时间戳的 TTL 缓存（旧版 5 分钟）；
 *   · ai-assistant/session-store.js —— 主人判据 / 出生标记 / 空闲分段 / 一页纸摘要。
 *
 * 四个关键设计（每条都是旧项目踩过的坑）：
 *   ① TTL 过期：落盘带 savedAt，读取时超龄即弃——「上一会话说到哪」不是永久记忆；
 *   ② 主人判据：缓存跨标签页活着，换账号后必须整份丢掉，否则显示上一个人的对话；
 *      判据用稳定的 uid 而不是 token 串（token 会因业务刷新，拿串当指纹会误清会话）；
 *   ③ 出生标记 born：sessionId 只对自己出生的那份时间线有效。时间线换一份（过期/清空），
 *      sid 一定跟着换新——否则新时间线从头数的序号会就地覆盖旧会话的数据；
 *   ④ 空闲分段：常开的标签页不会刷新，没有 load() 可跑，只能按「上次写入到现在多久」判，
 *      空了一阵之后再说的一句话按新会话开始。
 */

const DEFAULT_MAX_AGE_MS = 12 * 60 * 60 * 1000
const DEFAULT_IDLE_ROTATE_MS = 60 * 60 * 1000

const norm = text => (text || '').replace(/\s+/g, ' ').trim()
const clip = (text, n) => {
  const t = norm(text)
  return t.length > n ? `${t.slice(0, n)}…` : t
}

/**
 * @param {object} opts
 * @param {string} opts.key localStorage 键名
 * @param {number} [opts.maxAgeMs] 缓存寿命（默认 12h）
 * @param {number} [opts.idleRotateMs] 空闲多久后下一句开新会话（默认 1h）
 * @param {() => (string|null)} [opts.getOwner] 当前用户指纹（uid）；取不到时放行（宁可少清不可误清）
 * @param {Storage} [opts.storage] 存储注入（单测用内存实现）
 */
export function createSessionCache({
  key,
  maxAgeMs = DEFAULT_MAX_AGE_MS,
  idleRotateMs = DEFAULT_IDLE_ROTATE_MS,
  getOwner = () => null,
  storage,
}) {
  const store = storage || (typeof localStorage !== 'undefined' ? localStorage : null)
  let born = ''
  let lastWriteAt = 0
  let sid = null

  const ensureBorn = () => {
    if (!born) born = `b-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
    return born
  }

  const readRaw = () => {
    if (!store) return null
    try {
      return JSON.parse(store.getItem(key) || 'null')
    } catch {
      return null
    }
  }

  /** 读缓存：过期 / 换人 / 读坏都返回 null 并清掉 */
  function load() {
    const parsed = readRaw()
    if (!parsed || parsed.v !== 1 || !Array.isArray(parsed.rounds)) return null
    const now = getOwner()
    if (now && parsed.owner !== now) {
      clear()
      return null
    }
    if (Date.now() - (parsed.savedAt || 0) > maxAgeMs) {
      clear()
      return null
    }
    born = typeof parsed.born === 'string' ? parsed.born : ''
    lastWriteAt = parsed.savedAt || 0
    sid = null // 恢复出的时间线重新认 sid
    return { rounds: parsed.rounds, maxSeq: Math.max(0, ...parsed.rounds.map(r => r?.seq || 0)) }
  }

  /** 落盘：带主人/出生/时刻；配额满时丢最老的一半再试，别把会话本身弄崩 */
  function save(rounds) {
    if (!store || !Array.isArray(rounds) || !rounds.length) return
    lastWriteAt = Date.now()
    ensureBorn()
    const doc = { v: 1, owner: getOwner(), born, savedAt: lastWriteAt, rounds }
    try {
      store.setItem(key, JSON.stringify(doc))
    } catch {
      try {
        store.setItem(key, JSON.stringify({ ...doc, rounds: rounds.slice(-10) }))
      } catch {
        /* 存不下就算了，内存侧不受影响 */
      }
    }
  }

  function clear() {
    born = ''
    lastWriteAt = 0
    sid = null
    try {
      store?.removeItem(key)
    } catch {
      /* 清不掉不影响内存侧已清空 */
    }
  }

  /** 用户开口时调：空闲超阈值则整份重开（和点「新建对话」同一条路） */
  function rotateIfIdle() {
    if (!lastWriteAt) return false
    if (Date.now() - lastWriteAt <= idleRotateMs) return false
    clear()
    return true
  }

  /** 本份时间线的会话 id：出生标记换了就换新 id（见文件头 ③） */
  function sessionId(newId) {
    if (!sid) sid = newId
    return sid
  }

  /**
   * 最近若干轮的一页纸摘要（L1 跨轮记忆）：问题 + 答案摘要，由代码拼，
   * 不过 LLM 二次总结——每轮多一次调用不值，而且总结本身也会漏。
   * 从最新往回收，收到 maxTurns 轮或 budgetChars 字为止，返回正序文本。
   */
  function digest(rounds, { maxTurns = 6, budgetChars = 1600, excludeText = '' } = {}) {
    const exclude = norm(excludeText)
    const lines = []
    let turns = 0
    let chars = 0
    for (let i = (rounds || []).length - 1; i >= 0 && turns < maxTurns && chars < budgetChars; i--) {
      const r = rounds[i]
      if (!r || !r.question) continue
      if (exclude && norm(r.question) === exclude) continue
      const out = [`用户问：${clip(r.question, 120)}`]
      if (r.answer) out.push(`助手答：${clip(r.answer, 220)}`)
      const line = out.join('\n')
      lines.push(line)
      chars += line.length
      turns += 1
    }
    return lines.reverse().join('\n')
  }

  return { load, save, clear, rotateIfIdle, sessionId, digest }
}