/**
 * KnowledgeQA 知识库问答组件单测
 * 覆盖：SSE 解析（跨 chunk / 多行 data / 累积去重）、引用管线（标签 / 关键词 / 归组）、
 *       会话缓存（TTL / 主人 / 出生标记 / 空闲分段 / 摘要）、模拟后端帧契约。
 */
import {
  authError, isAuthFailure, parseError, readSse, contentAccumulator, newSessionId,
} from '../../src/components/KnowledgeQA/sse.js'
import {
  CITE_HREF_PREFIX, citationNumber, extractCiteKeywords, referenceLocations,
  chunkTitle, buildCitationIndex, normalizeChunkMarkdown, annotateCitations, groupReferences,
} from '../../src/components/KnowledgeQA/citations.js'
import { createSessionCache } from '../../src/components/KnowledgeQA/sessionCache.js'
import { createKbMockApi, matchKbAnswer } from '../../src/components/KnowledgeQA/mockKbBackend.js'
import { KB_DOCS, KB_SCRIPTS } from '../../src/features/agent-ui/backend/data/aiContent/kbMockContent.js'
import { KNOWLEDGE, PORT_MAP } from '../../src/features/agent-ui/backend/data/aiContent/kbQaData.js'
import { eq, ok, deepEq } from './harness.mjs'

const enc = new TextEncoder()

/** 把字符串 chunk 数组伪装成 fetch Response（readSse 只用到 body.getReader） */
function sseResponse(chunks) {
  let i = 0
  return {
    body: {
      getReader: () => ({
        read: async () => (i < chunks.length
          ? { done: false, value: enc.encode(chunks[i++]) }
          : { done: true }),
      }),
    },
  }
}

async function collect(chunks) {
  const frames = []
  await readSse(sseResponse(chunks), (type, data) => frames.push([type, data]))
  return frames
}

function memStorage() {
  const m = new Map()
  return {
    getItem: k => (m.has(k) ? m.get(k) : null),
    setItem: (k, v) => m.set(k, String(v)),
    removeItem: k => m.delete(k),
    _map: m,
  }
}

const countCites = s => (s.match(/#hc-cite-/g) || []).length

export default [
  /* ------------------------------------------------------------ sse.js */
  ['readSse：event: 与 data: 被切成不同 chunk 时类型不丢', async () => {
    const frames = await collect(['event:con', 'tent\ndata:hel', 'lo\n\n'])
    deepEq(frames, [['content', 'hello']])
  }],
  ['readSse：多行 data 按 \\n 连接，空 data: 行保留为空行', async () => {
    const frames = await collect(['event:content\ndata:line1\ndata:\ndata:line2\n\n'])
    deepEq(frames, [['content', 'line1\n\nline2']])
  }],
  ['readSse：data: 后不留空格，slice(5) 原样保留前导空格', async () => {
    const frames = await collect(['event:content\ndata: x\n\n'])
    deepEq(frames, [['content', ' x']])
  }],
  ['readSse：空 data 帧丢弃，唯独 done 例外', async () => {
    const frames = await collect(['event:content\ndata:\n\nevent:done\ndata:\n\n'])
    deepEq(frames, [['done', '']])
  }],
  ['readSse：流结束没有空行收尾也要 flush 最后一帧', async () => {
    const frames = await collect(['event:thinking\ndata:tail'])
    deepEq(frames, [['thinking', 'tail']])
  }],
  ['contentAccumulator：累积文本只吐增量，重复帧吐空串', () => {
    const acc = contentAccumulator()
    eq(acc.push('abc'), 'abc')
    eq(acc.push('abcdef'), 'def')
    eq(acc.push('abcdef'), '')
    eq(acc.push('abc'), '', '文本变短（回退帧）不重打')
    eq(acc.text(), 'abc')
  }],
  ['contentAccumulator：拒答轮 {"text":…} JSON 包裹要解开', () => {
    const acc = contentAccumulator()
    eq(acc.push('{"text":"abcdef"}'), 'abcdef')
    eq(acc.push('{"text":"abcdefg"}'), 'g')
    eq(acc.push('{不是 JSON'), '{不是 JSON', '坏 JSON 当纯文本')
  }],
  ['parseError：带码 JSON / 纯文本 / 身份失效码', () => {
    const a = parseError('{"code":1001,"message":"身份不被接受"}')
    eq(a.code, 1001)
    ok(a.auth)
    ok(parseError('{"code":1003,"message":"x"}').auth)
    const b = parseError('{"code":3001,"message":"服务异常"}')
    eq(b.code, 3001)
    ok(!b.auth)
    const c = parseError('就是一句话')
    eq(c.code, null)
    eq(c.message, '就是一句话')
    const d = parseError('{坏 JSON')
    eq(d.message, '{坏 JSON')
  }],
  ['authError / isAuthFailure：401/403 独立命名', () => {
    const err = authError(401)
    eq(err.name, 'ApmAuthError')
    eq(err.status, 401)
    ok(isAuthFailure(err))
    ok(!isAuthFailure(new Error('x')))
    ok(!isAuthFailure(null))
  }],
  ['newSessionId：过 SafeId 白名单且唯一', () => {
    const a = newSessionId()
    const b = newSessionId()
    ok(/^[A-Za-z0-9._@+-]{1,128}$/.test(a), 'SafeId 白名单')
    ok(a !== b, '两次生成不重复')
  }],

  /* ------------------------------------------------------------ citations.js */
  ['citationNumber：S8 → 8，无 citationId 用下标 + 1', () => {
    eq(citationNumber({ citationId: 'S8' }, 0), 8)
    eq(citationNumber({ citation_id: '11' }, 3), 11)
    eq(citationNumber({}, 4), 5)
    eq(citationNumber({ citationId: 'abc' }, 0), 1, '非法 id 退回下标')
  }],
  ['extractCiteKeywords：滤停用词与单字，保留实词', () => {
    const kws = extractCiteKeywords('## 阻塞报警 OCCLUSION 的 管路')
    ok(kws.includes('阻塞报警'))
    ok(kws.includes('OCCLUSION'))
    ok(kws.includes('管路'))
    ok(!kws.includes('的'))
  }],
  ['buildCitationIndex：无关键词且无 citationId 的片段不进索引', () => {
    const cites = buildCitationIndex([
      { documentTitle: 'D1', matchSnippet: 'alpha beta gamma' },
      { documentTitle: 'D2', content: '' },
      { documentTitle: 'D3', citationId: 'S5' },
    ])
    eq(cites.length, 2)
    eq(cites[0].n, 1)
    eq(cites[1].n, 5, '按 n 排序，编号沿用 citationId')
    deepEq(buildCitationIndex(null), [])
  }],
  ['annotateCitations：<kb> 精确标签换成 hash 角标', () => {
    const cites = buildCitationIndex([{ citationId: 'S1', documentTitle: 'D', matchSnippet: 'kw1 kw2' }])
    const out = annotateCitations('答案正文。<kb citation_id="S1" doc="D" />', cites)
    ok(out.includes(`[1](${CITE_HREF_PREFIX}1)`))
    ok(!out.includes('<kb'))
  }],
  ['annotateCitations：找不到对应引用的标签直接丢掉，不露内部标签', () => {
    const cites = buildCitationIndex([{ citationId: 'S1', documentTitle: 'D', matchSnippet: 'kw1 kw2' }])
    const out = annotateCitations('正文<kb citation_id="S9" />尾巴', cites)
    eq(out, '正文尾巴')
  }],
  ['annotateCitations：流式半截标签先藏起来；references 未到时也吃标签', () => {
    const out = annotateCitations('正文<kb citation_id="S1"', [])
    ok(!out.includes('<kb'))
    eq(out, '正文')
  }],
  ['annotateCitations：关键词模式 ≥2 命中才落角标', () => {
    const cites = buildCitationIndex([{ documentTitle: 'D', matchSnippet: '消毒 频次 外表面' }])
    const out = annotateCitations('呼吸机外表面每日清洁消毒一次，注意频次要求。', cites)
    ok(out.endsWith(`[1](${CITE_HREF_PREFIX}1)`))
  }],
  ['annotateCitations：单命中走 30% 阈值（1/2 落、1/4 不落）', () => {
    const two = buildCitationIndex([{ documentTitle: 'D', matchSnippet: 'alpha beta' }])
    ok(countCites(annotateCitations('only alpha appears here', two)) === 1)
    const four = buildCitationIndex([{ documentTitle: 'D', matchSnippet: 'alpha beta gamma delta' }])
    eq(countCites(annotateCitations('only alpha appears here', four)), 0)
  }],
  ['annotateCitations：一个答案最多 3 个角标', () => {
    const cites = buildCitationIndex([{ documentTitle: 'D', matchSnippet: 'alpha beta' }])
    const text = ['alpha beta one', 'alpha beta two', 'alpha beta three', 'alpha beta four'].join('\n\n')
    eq(countCites(annotateCitations(text, cites)), 3)
  }],
  ['annotateCitations：代码块与表格不标；已标注正文不重复标', () => {
    const cites = buildCitationIndex([{ documentTitle: 'D', matchSnippet: 'alpha beta' }])
    const code = '```\nalpha beta sample\n```'
    eq(annotateCitations(code, cites), code)
    const table = '| alpha | beta |\n| --- | --- |\n| 1 | 2 |'
    eq(annotateCitations(table, cites), table)
    const done = `已标注[1](${CITE_HREF_PREFIX}1)`
    eq(annotateCitations(done, cites), done)
  }],
  ['normalizeChunkMarkdown：表格行 <br> 换空格，普通段落换空行', () => {
    eq(normalizeChunkMarkdown('| a<br>b |'), '| a b |')
    eq(normalizeChunkMarkdown('para<br>more'), 'para\n\nmore')
    eq(normalizeChunkMarkdown('a<br><br>b'), 'a\n\nb', '连续 <br> 合一次')
  }],
  ['chunkTitle：跳过纯图片行取标题；无标题取首行正文', () => {
    eq(chunkTitle({ content: '![image 461](images/x.png)\n\n## 4.2 阻塞报警处理\n正文' }), '4.2 阻塞报警处理')
    eq(chunkTitle({ content: '普通正文第一行\n第二行' }), '普通正文第一行')
    eq(chunkTitle({ content: '![only](x.png)' }), '')
    ok(chunkTitle({ content: 'x'.repeat(80) }, 10).endsWith('…'))
  }],
  ['referenceLocations：section|page 去重，quote-only 各自保留', () => {
    const locs = referenceLocations({
      locators: [
        { section: '2.1', page: 5 },
        { section: '2.1', page: 5 },
        { quote: '引文一' },
        { quote: '引文二' },
        {},
      ],
    })
    eq(locs.length, 3)
  }],
  ['groupReferences：按文档归组，行编号沿用原始 citationId', () => {
    const groups = groupReferences([
      { documentId: 'doc-a', documentTitle: 'A', citationId: 'S1', content: '## 标题一' },
      { documentId: 'doc-a', documentTitle: 'A', citationId: 'S11', content: '## 标题二' },
      { documentId: 'doc-b', documentTitle: 'B', content: '## 标题三' },
    ])
    eq(groups.length, 2)
    eq(groups[0].rows.length, 2)
    deepEq(groups[0].rows.map(r => r.n), [1, 11], '同文档编号可不连续')
    eq(groups[1].rows[0].n, 3)
  }],

  /* ------------------------------------------------------------ sessionCache.js */
  ['sessionCache：save/load 往返，maxSeq 取最大序号', () => {
    const storage = memStorage()
    const cache = createSessionCache({ key: 'k', storage })
    cache.save([{ seq: 1, question: 'q1', answer: 'a1' }, { seq: 3, question: 'q3' }])
    const got = cache.load()
    eq(got.rounds.length, 2)
    eq(got.maxSeq, 3)
  }],
  ['sessionCache：TTL 过期整份丢弃并清存储', () => {
    const storage = memStorage()
    storage.setItem('k', JSON.stringify({ v: 1, owner: null, born: 'b', savedAt: Date.now() - 2000, rounds: [{ seq: 1 }] }))
    const cache = createSessionCache({ key: 'k', maxAgeMs: 1000, storage })
    eq(cache.load(), null)
    eq(storage.getItem('k'), null)
  }],
  ['sessionCache：换主人整份丢掉；取不到主人时放行', () => {
    const storage = memStorage()
    const c1 = createSessionCache({ key: 'k', storage, getOwner: () => 'u1' })
    c1.save([{ seq: 1, question: 'q' }])
    const c2 = createSessionCache({ key: 'k', storage, getOwner: () => 'u2' })
    eq(c2.load(), null, '换账号不显示上一个人的对话')
    const c3 = createSessionCache({ key: 'k', storage, getOwner: () => 'u1' })
    c3.save([{ seq: 1, question: 'q' }])
    const c4 = createSessionCache({ key: 'k', storage, getOwner: () => null })
    ok(c4.load(), '宁可少清不可误清')
  }],
  ['sessionCache：出生标记绑定 sid，时间线换新 sid 必换新', () => {
    const storage = memStorage()
    const cache = createSessionCache({ key: 'k', storage })
    eq(cache.sessionId('id-1'), 'id-1')
    eq(cache.sessionId('id-2'), 'id-1', '同一份时间线内 sid 稳定')
    cache.clear()
    eq(cache.sessionId('id-2'), 'id-2', '清空后换新 sid')
    cache.save([{ seq: 1, question: 'q' }])
    cache.load()
    eq(cache.sessionId('id-3'), 'id-3', '恢复出的时间线重新认 sid')
  }],
  ['sessionCache：空闲超阈值，下一句开新会话', () => {
    const storage = memStorage()
    const cache = createSessionCache({ key: 'k', idleRotateMs: 1000, storage })
    cache.save([{ seq: 1, question: 'q' }])
    ok(!cache.rotateIfIdle(), '刚写过不算空闲')
    const doc = JSON.parse(storage.getItem('k'))
    doc.savedAt = Date.now() - 2000
    storage.setItem('k', JSON.stringify(doc))
    cache.load()
    ok(cache.rotateIfIdle(), '空闲超阈值整份重开')
    eq(storage.getItem('k'), null)
  }],
  ['sessionCache：digest 由代码拼，限轮数 / 排除当前问 / 正序输出', () => {
    const cache = createSessionCache({ key: 'k', storage: memStorage() })
    const rounds = [
      { question: 'q1', answer: 'a1' },
      { question: 'q2', answer: 'a2' },
      { question: 'q3' },
    ]
    const d = cache.digest(rounds, { maxTurns: 2 })
    ok(d.includes('q2') && d.includes('q3'))
    ok(!d.includes('q1'))
    ok(d.indexOf('q2') < d.indexOf('q3'), '正序')
    const e = cache.digest(rounds, { excludeText: 'q3' })
    ok(!e.includes('q3'))
    ok(e.includes('q1') && e.includes('q2'))
  }],
  ['sessionCache：配额满时丢最老一半再试，不弄崩会话', () => {
    const base = memStorage()
    let throws = true
    const storage = {
      getItem: k => base.getItem(k),
      removeItem: k => base.removeItem(k),
      setItem: (k, v) => {
        if (throws) { throws = false; throw new Error('QuotaExceededError') }
        base.setItem(k, v)
      },
    }
    const cache = createSessionCache({ key: 'k', storage })
    const rounds = Array.from({ length: 30 }, (_, i) => ({ seq: i + 1, question: `q${i + 1}` }))
    cache.save(rounds)
    const got = cache.load()
    eq(got.rounds.length, 10, '兜底只留最近 10 轮')
    eq(got.rounds[0].seq, 21)
  }],

  /* ------------------------------------------------------------ mockKbBackend.js */
  ['matchKbAnswer：四类问题路由到对应脚本，兜底无引用', () => {
    ok(matchKbAnswer('输液泵阻塞报警怎么处理？', KB_SCRIPTS).text.includes('OCCLUSION'))
    ok(matchKbAnswer('呼吸机消毒频次', KB_SCRIPTS).text.includes('消毒频次'))
    ok(matchKbAnswer('输液架安全检查要点', KB_SCRIPTS).text.includes('输液架'))
    eq(matchKbAnswer('今天天气如何', KB_SCRIPTS).references.length, 0)
    eq(KB_DOCS.length, 3)
  }],
  ['mock 全链路：真实 SSE 字节走 readSse，帧契约完整', async () => {
    const api = createKbMockApi({ chunkDelayMs: 0, docs: KB_DOCS, scripts: KB_SCRIPTS })
    const frames = []
    await api.streamChat({ message: '输液泵阻塞报警怎么处理？', onFrame: (t, d) => frames.push([t, d]) })
    eq(frames[0][0], 'step', '第一帧是 step 不是 agent')
    ok(frames.some(([t, d]) => t === 'tool_call' && d === 'knowledge_search'))

    const script = matchKbAnswer('输液泵阻塞报警怎么处理？', KB_SCRIPTS)
    const thinking = frames.filter(([t]) => t === 'thinking').map(([, d]) => d).join('')
    eq(thinking, script.text.slice(0, Math.ceil(script.text.length * 0.6)), 'thinking 增量拼接')

    const acc = contentAccumulator()
    frames.filter(([t]) => t === 'content').forEach(([, d]) => acc.push(d))
    eq(acc.text(), script.text, 'content 累积去重后等于全文（含重复帧）')

    const llm = frames.filter(([t, d]) => t === 'step' && JSON.parse(d).phase === 'llm')
    eq(llm.length, 1, '只有 llm 步带 token')
    ok(JSON.parse(llm[0][1]).inputTokens > 0)

    const done = frames.find(([t]) => t === 'done')
    ok(done, 'done 帧收尾')
    const payload = JSON.parse(done[1])
    eq(payload.references.length, 2, '引用只在 done 帧到')
    ok(Array.isArray(payload.followUps))
  }],
  ['mock 错误演示：error 帧带码，无 done', async () => {
    const api = createKbMockApi({ chunkDelayMs: 0, docs: KB_DOCS, scripts: KB_SCRIPTS })
    const frames = []
    await api.streamChat({ message: '触发错误', onFrame: (t, d) => frames.push([t, d]) })
    const err = frames.find(([t]) => t === 'error')
    ok(err)
    eq(JSON.parse(err[1]).code, 3001)
    ok(!frames.some(([t]) => t === 'done'))
  }],
  ['mock 中止：signal.abort 抛 AbortError', async () => {
    const api = createKbMockApi({ chunkDelayMs: 5, docs: KB_DOCS, scripts: KB_SCRIPTS })
    const ctrl = new AbortController()
    const p = api.streamChat({ message: '输液泵阻塞报警', signal: ctrl.signal, onFrame: () => {} })
    ctrl.abort()
    let name = ''
    try { await p } catch (e) { name = e.name }
    eq(name, 'AbortError')
  }],
  ['后端 kbQaData：32 个知识点结构完整，含旧仓库最新提交的片段数修复', () => {
    eq(KNOWLEDGE.length, 32, '知识点数量应与实验室 KPI 一致')
    const ids = KNOWLEDGE.map((k) => k.id)
    deepEq([...new Set(ids)].sort(), [...ids].sort(), '知识点 id 不能重复')
    for (const k of KNOWLEDGE) {
      ok(k.source, `${k.id} 缺出处`)
      ok(k.name['zh-CN'] && k.name.en, `${k.id} 缺双语标题`)
      ok(k.desc['zh-CN'] && k.desc.en, `${k.id} 缺双语说明`)
      ok(k.points.length >= 2, `${k.id} 的要点不足`)
      for (const point of k.points) ok(point['zh-CN'] && point.en, `${k.id} 有未翻译的要点`)
    }
    const latest = KNOWLEDGE.find((k) => k.id === 'ref-count-always')
    ok(latest, '缺「片段数始终可见」知识点')
    ok(latest.source.includes('5e1bd4ba'), '知识点应标出旧仓库最新提交')
    ok(latest.points.some((p) => p['zh-CN'].includes('> 0')), '应写清 > 0 的条件变化')
    ok(PORT_MAP.some((m) => m.from.includes('5e1bd4ba')), '移植对照表未记录最新提交')
    /* 11/16 二次梳理：旧仓库另有 10 条未收录知识点，已补齐到 32 条 */
    const added = [
      'timeout-abort-no-retry', 'ask-user-wait-state', 'drawer-two-modes', 'drawer-content-fallback',
      'relevance-filter', 'locator-dedup-key', 'early-finish', 'table-node-prop',
      'done-provenance', 'frame-sequence',
    ]
    for (const id of added) ok(KNOWLEDGE.some((k) => k.id === id), `缺旧仓库补充知识点 ${id}`)
  }],
]