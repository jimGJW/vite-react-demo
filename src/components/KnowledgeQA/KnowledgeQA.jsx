/**
 * KnowledgeQA —— 知识库问答可复用组件
 * ===============================================================
 * 移植自 hc-apm-mobile-old 的知识库问答链路（apm-agent /chat/stream 腿）：
 *   SSE 传输（sse.js）→ 帧状态机（本文件）→ 引用溯源（citations.js）→ 会话缓存（sessionCache.js）
 *
 * 用法（api 引用必须稳定，否则每次渲染重建会话）：
 *   const api = useMemo(() => createKbMockApi({ docs: catalog.docs, scripts: catalog.scripts }), [])
 *   <KnowledgeQA api={api} cacheKey="kqa-demo" height={640} recommend={[...]} />
 *
 * 帧不变量（旧项目实测教训，改这里前先读 sse.js 头部）：
 *   · thinking 是增量 → 追加；content 是累积权威 → 覆盖。两者不能都追加，否则答案上屏两遍；
 *   · references 只在 done 帧到，角标与来源面板随最后一帧一起出现；
 *   · 每帧只浅拷贝当前这一轮（旧版每帧深拷贝整份会话，66 帧 thinking = 66 次全量 JSON 往返）；
 *   · 认轮用 seq 不用「最后一个」：流中间用户翻历史/点旧轮，按位置写会把答案贴到隔壁气泡。
 *
 * 运行步骤可在浏览器 Console 看 `[kb-qa]/round NN`（提问 → 检索 → SSE 帧 → done 引用 → 落盘），
 * 详见 trace.js 与 README「Console 运行步骤追踪」；node / SSR 自动静默。
 */

import { useCallback, useMemo, useRef, useState } from 'react'
import { Button, Input, Modal, Tag, Tooltip } from 'antd'
import { FileTextOutlined, PlusOutlined, SendOutlined, StopOutlined } from '@ant-design/icons'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { useI18n } from '@i18n/index.js'
import ThinkingStrip from '@components/ChatBot/ThinkingStrip.jsx'
import { useAutoScroll } from '@components/ChatBot/useAutoScroll.js'
import { contentAccumulator, isAuthFailure, newSessionId, parseError } from './sse.js'
import {
  CITE_HREF_PREFIX,
  annotateCitations,
  buildCitationIndex,
  groupReferences,
  normalizeChunkMarkdown,
} from './citations.js'
import { createSessionCache } from './sessionCache.js'
import { createTracer, KB_TRACE_STEPS as S } from './trace.js'
import './KnowledgeQA.scss'

const safeJson = s => {
  try {
    return JSON.parse(s)
  } catch {
    return null
  }
}

/* ---------------------------------------------------------------- 引用角标与来源面板 */

/** 单条助手消息：markdown 正文 + 引用角标 + 来源面板 + 追问 */
function AnswerBody({ round, onOpenCite, onOpenGroup, onOpenRow, onFollow, t }) {
  const cites = useMemo(() => buildCitationIndex(round.references), [round.references])
  const refGroups = useMemo(() => groupReferences(round.references), [round.references])
  const messageText = useMemo(() => annotateCitations(round.answer, cites), [round.answer, cites])

  const mdComponents = useMemo(() => ({
    table: ({ node, ...rest }) => ( // eslint-disable-line no-unused-vars
      <div className="kqa-table-wrap">
        <table {...rest} />
      </div>
    ),
    // 引用角标是正文里的 [n](#hc-cite-n)，换成可点上标；其余链接保持默认
    a: ({ node, href, children, ...rest }) => { // eslint-disable-line no-unused-vars
      if (href && href.indexOf(CITE_HREF_PREFIX) === 0) {
        const n = Number(href.slice(CITE_HREF_PREFIX.length))
        const cite = cites.find(c => c.n === n)
        if (!cite) return <span>{children}</span>
        return (
          <sup
            className="kqa-cite"
            role="button"
            tabIndex={0}
            onClick={e => {
              e.preventDefault()
              e.stopPropagation()
              onOpenCite(cite)
            }}
            onKeyDown={e => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                onOpenCite(cite)
              }
            }}
          >
            #{n}
          </sup>
        )
      }
      return <a {...rest}>{children}</a>
    },
  }), [cites, onOpenCite])

  return (
    <div className="kqa-answer">
      <div className="kqa-md">
        <ReactMarkdown remarkPlugins={[remarkGfm]} components={mdComponents}>
          {messageText}
        </ReactMarkdown>
        {round.status === 'streaming' && <span className="kqa-cursor" aria-hidden="true">▍</span>}
      </div>

      {round.status !== 'streaming' && round.elapsedMs != null && (
        <ThinkingStrip
          elapsedMs={round.elapsedMs}
          steps={round.steps || []}
          prefixDone={t('kbqa.chat.thoughtPrefix')}
          prefixPlain={t('kbqa.chat.elapsedPrefix')}
          unit={t('kbqa.chat.secUnit')}
        />
      )}

      {refGroups.length > 0 && (
        <details className="kqa-refs">
          <summary>{t('kbqa.chat.sources', { n: refGroups.length })}</summary>
          <div className="kqa-refs-body">
            {refGroups.map(group => (
              <div className="kqa-ref-doc" key={group.key}>
                <div
                  className="kqa-ref-doc-title"
                  role="button"
                  tabIndex={0}
                  onClick={() => onOpenGroup(group)}
                  onKeyDown={e => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      onOpenGroup(group)
                    }
                  }}
                >
                  <FileTextOutlined aria-hidden="true" />
                  <span className="kqa-ref-doc-name">{group.title}</span>
                  <span className="kqa-ref-doc-count">{t('kbqa.chat.chunks', { n: group.rows.length })}</span>
                </div>
                {group.rows.map(row => (
                  <div
                    className="kqa-ref-row"
                    key={row.n}
                    role="button"
                    tabIndex={0}
                    onClick={() => onOpenRow(row)}
                    onKeyDown={e => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        onOpenRow(row)
                      }
                    }}
                  >
                    <span className="kqa-ref-index">#{row.n}</span>
                    <span className="kqa-ref-loc">
                      {row.locations.length > 0
                        ? row.locations.map(loc => (
                            <span key={loc.sig}>
                              {loc.section}
                              {loc.page ? ` · ${t('kbqa.chat.page', { page: loc.page })}` : ''}
                              {!loc.section && !loc.page && loc.quote ? `「${loc.quote}」` : ''}
                            </span>
                          ))
                        : row.title}
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </details>
      )}

      {round.status === 'done' && round.usage && (
        <div className="kqa-usage">
          {t('kbqa.chat.tokens', { prompt: round.usage.prompt ?? '—', completion: round.usage.completion ?? '—' })}
          {round.usage.partial ? t('kbqa.chat.tokensPartial') : ''}
        </div>
      )}

      {round.status === 'done' && (round.followUps || []).length > 0 && (
        <div className="kqa-followups">
          {round.followUps.map(q => (
            <button type="button" key={q} className="kqa-chip" onClick={() => onFollow(q)}>{q}</button>
          ))}
        </div>
      )}

      {round.status === 'aborted' && <div className="kqa-note">{t('kbqa.chat.aborted')}</div>}
      {round.status === 'error' && <div className="kqa-error">{round.error}</div>}
    </div>
  )
}

/* ---------------------------------------------------------------- 主组件 */

/**
 * @param {object} props
 * @param {{streamChat:Function}} props.api 后端适配器（createKbMockApi / createKbHttpApi），引用须稳定
 * @param {string} [props.title] 头部标题
 * @param {string} [props.subtitle] 头部副标题
 * @param {number} [props.height] 组件总高度
 * @param {string[]} [props.recommend] 空态推荐问题
 * @param {string|null} [props.cacheKey] 传入则启用 localStorage 会话缓存（TTL 12h / 空闲 1h 分段）
 * @param {() => (string|null)} [props.getOwner] 缓存主人指纹（uid），换人即弃缓存
 */
export default function KnowledgeQA({
  api,
  title,
  subtitle,
  height = 620,
  recommend = [],
  cacheKey = null,
  getOwner,
}) {
  const { t } = useI18n()
  const cache = useMemo(
    () => (cacheKey ? createSessionCache({ key: cacheKey, getOwner }) : null),
    [cacheKey, getOwner],
  )
  /* 缓存恢复放在 state 初始化里：不在 effect 里同步 setState（react-hooks v7）。
     boot 同时带出 maxSeq，首帧与后续帧同源；ref 只用初始值创建，渲染期不读写 current。 */
  const [boot] = useState(() => {
    const doc = cache?.load?.()
    return {
      rounds: doc?.rounds?.length ? doc.rounds : [],
      maxSeq: doc?.maxSeq || 0,
    }
  })
  const [rounds, setRounds] = useState(boot.rounds)
  const [input, setInput] = useState('')
  const [streaming, setStreaming] = useState(false)
  const [phase, setPhase] = useState('')
  const [restored, setRestored] = useState(() => boot.rounds.length > 0)
  const [preview, setPreview] = useState(null)
  const roundsRef = useRef(boot.rounds)
  const seqRef = useRef(boot.maxSeq)
  const sidRef = useRef(null)
  const abortRef = useRef(null)
  const listRef = useRef(null)
  const traceRef = useRef(null)
  const { pinToBottom } = useAutoScroll(listRef, rounds)

  /* 每帧只换这一轮：ref 与 state 同步更新，缓存落盘读 ref 拿最新快照 */
  const updateRounds = useCallback(fn => {
    const next = fn(roundsRef.current)
    roundsRef.current = next
    setRounds(next)
  }, [])

  const patchRound = useCallback((seq, patch) => {
    updateRounds(list => list.map(r => (r.seq === seq ? { ...r, ...patch } : r)))
  }, [updateRounds])

  const toolLabel = useCallback(name => {
    const key = `kbqa.tool.${name}`
    const label = t(key)
    return label === key ? t('kbqa.tool.default') : label
  }, [t])

  const submit = useCallback(async raw => {
    const message = String(raw || '').trim()
    if (!message || streaming) return
    setInput('')

    /* 一轮共用一个 tracer：前端与 mock 后端传同一个函数，控制台序号连续 */
    const trace = createTracer('round')
    traceRef.current = trace

    // 空闲分段：常开标签页不刷新，空了一阵的下一句按新会话开始
    if (cache?.rotateIfIdle()) {
      trace(S.ROTATE)
      roundsRef.current = []
      seqRef.current = 0
      sidRef.current = null
      setRounds([])
      setRestored(false)
    }
    if (!sidRef.current) sidRef.current = cache ? cache.sessionId(newSessionId()) : newSessionId()

    const seq = ++seqRef.current
    trace(S.SUBMIT, { seq, sessionId: sidRef.current, chars: message.length })
    const round = {
      seq,
      question: message,
      answer: '',
      references: null,
      steps: [],
      elapsedMs: null,
      usage: null,
      followUps: [],
      status: 'streaming',
      error: null,
    }
    updateRounds(list => [...list, round])
    setStreaming(true)
    setPhase('')
    setRestored(false)
    pinToBottom()

    const ctrl = new AbortController()
    abortRef.current = ctrl
    const startedAt = performance.now()
    const acc = contentAccumulator()
    let text = ''
    let refs = null
    let followUps = []
    let doneUsage = null
    const stepUsage = { prompt: 0, completion: 0, seen: false }
    const steps = []
    let stepStart = startedAt
    // 必须声明在 try 外：error 帧靠 throw 传出，读它的分支在 catch 里（块级作用域教训）
    let frameMessage = null

    const closeStep = () => {
      if (steps.length) steps[steps.length - 1].ms = Math.round(performance.now() - stepStart)
    }
    const pushStep = label => {
      closeStep()
      steps.push({ label, ms: 0 })
      stepStart = performance.now()
      setPhase(label)
    }
    const paint = () => patchRound(seq, { answer: text, references: refs, steps: steps.slice() })

    try {
      trace(S.REQUEST, { adapter: api?.adapter || 'custom' })
      await api.streamChat({
        message,
        sessionId: sidRef.current,
        signal: ctrl.signal,
        trace,
        onFrame: (type, data) => {
          trace(S.FRAME, { type, chars: String(data || '').length })
          switch (type) {
            case 'thinking':
              text += data
              paint()
              break
            case 'content':
              acc.push(data)
              text = acc.text()
              paint()
              break
            case 'step': {
              const rec = safeJson(data)
              if (rec?.name) pushStep(rec.name)
              if (rec?.phase === 'llm') {
                stepUsage.prompt += rec.inputTokens || 0
                stepUsage.completion += rec.outputTokens || 0
                stepUsage.seen = true
              }
              break
            }
            case 'tool_call':
              pushStep(toolLabel(data))
              break
            case 'done': {
              const rec = safeJson(data)
              if (rec) {
                doneUsage = {
                  prompt: Number.isFinite(rec.inputTokens) ? rec.inputTokens : null,
                  completion: Number.isFinite(rec.outputTokens) ? rec.outputTokens : null,
                  partial: false,
                }
                if (Array.isArray(rec.references)) refs = rec.references
                if (Array.isArray(rec.followUps)) followUps = rec.followUps
                trace(S.DONE, {
                  refs: refs?.length || 0,
                  followUps: followUps.length,
                  groups: groupReferences(refs || []).length,
                })
                paint()
              }
              break
            }
            case 'error': {
              const out = parseError(data)
              frameMessage = out.message
              throw out.code != null ? String(out.code) : out.message || 'error'
            }
            default:
              break
          }
        },
      })

      closeStep()
      const usage = doneUsage || (stepUsage.seen ? { ...stepUsage, partial: true } : null)
      const elapsedMs = Math.round(performance.now() - startedAt)
      patchRound(seq, {
        answer: text,
        references: refs,
        followUps,
        steps,
        usage,
        elapsedMs,
        status: 'done',
      })
      trace(S.FINISH, { seq, chars: text.length, steps: steps.length, elapsedMs })
    } catch (err) {
      closeStep()
      if (err?.name === 'AbortError') {
        trace(S.ABORT, { seq, chars: text.length })
        patchRound(seq, {
          answer: text,
          references: refs,
          steps,
          elapsedMs: Math.round(performance.now() - startedAt),
          status: 'aborted',
        })
      } else {
        const msg = isAuthFailure(err)
          ? t('kbqa.chat.errorAuth')
          : frameMessage || err?.message || t('kbqa.chat.errorGeneric')
        trace(S.FAIL, { seq, reason: msg })
        patchRound(seq, { answer: text, steps, status: 'error', error: msg })
      }
    } finally {
      abortRef.current = null
      setStreaming(false)
      setPhase('')
      // 落盘只在轮收尾时做一次（流式每帧写 localStorage 是浪费； aborted/error 轮也存，半截正文同样是历史）
      if (cache) {
        cache.save(roundsRef.current)
        trace(S.CACHE, { rounds: roundsRef.current.length, key: cacheKey })
      }
    }
  }, [api, cache, cacheKey, streaming, t, toolLabel, updateRounds, patchRound, pinToBottom])

  const stop = useCallback(() => {
    traceRef.current?.(S.STOP)
    abortRef.current?.abort()
  }, [])

  const newChat = useCallback(() => {
    createTracer('new')(S.NEW_CHAT, { clearedRounds: roundsRef.current.length })
    if (streaming) stop()
    cache?.clear()
    roundsRef.current = []
    seqRef.current = 0
    sidRef.current = null
    setRounds([])
    setRestored(false)
    setPhase('')
  }, [cache, streaming, stop])

  /* 原文预览：角标只开这一条片段；文档标题开整篇全部片段 */
  const openCite = useCallback(cite => {
    setPreview({
      title: cite.docTitle,
      rows: [{ n: cite.n, ref: cite.ref, locations: cite.sections || [] }],
    })
  }, [])
  const openGroup = useCallback(group => {
    setPreview({ title: group.title, rows: group.rows || [] })
  }, [])
  const openRow = useCallback(row => {
    setPreview({
      title: row.ref?.documentTitle || t('kbqa.chat.unknownDoc'),
      rows: [row],
    })
  }, [t])

  const onKeyDown = e => {
    // IME 合成守卫：中文输入法选词的回车不能当发送
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault()
      submit(input)
    }
  }

  return (
    <div className="kqa-root" style={{ height }}>
      <div className="kqa-header">
        <div className="kqa-header__title">
          <span className="kqa-header__logo"><FileTextOutlined /></span>
          <span>
            <span className="kqa-header__main">{title || t('kbqa.chat.defaultTitle')}</span>
            {subtitle ? <span className="kqa-header__sub">{subtitle}</span> : null}
          </span>
        </div>
        <div className="kqa-header__actions">
          {restored && <Tag color="blue">{t('kbqa.chat.restored')}</Tag>}
          <Tooltip title={t('kbqa.chat.newChat')}>
            <Button size="small" icon={<PlusOutlined />} onClick={newChat} aria-label={t('kbqa.chat.newChat')} />
          </Tooltip>
        </div>
      </div>

      <div className="kqa-list" ref={listRef}>
        {rounds.length === 0 && (
          <div className="kqa-empty">
            <div className="kqa-empty__title">{t('kbqa.chat.emptyTitle')}</div>
            <div className="kqa-empty__desc">{t('kbqa.chat.emptyDesc')}</div>
            {recommend.length > 0 && (
              <div className="kqa-empty__chips">
                {recommend.map(q => (
                  <button type="button" key={q} className="kqa-chip" onClick={() => submit(q)}>{q}</button>
                ))}
              </div>
            )}
          </div>
        )}
        {rounds.map(round => (
          <div className="kqa-round" key={round.seq}>
            <div className="kqa-question">{round.question}</div>
            <AnswerBody
              round={round}
              onOpenCite={openCite}
              onOpenGroup={openGroup}
              onOpenRow={openRow}
              onFollow={submit}
              t={t}
            />
          </div>
        ))}
        {streaming && phase && (
          <div className="kqa-phase"><span className="kqa-phase__dot" />{phase}…</div>
        )}
      </div>

      <div className="kqa-inputbar">
        <Input.TextArea
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder={t('kbqa.chat.placeholder')}
          autoSize={{ minRows: 1, maxRows: 4 }}
          disabled={streaming}
        />
        {streaming ? (
          <Button danger icon={<StopOutlined />} onClick={stop}>{t('kbqa.chat.stop')}</Button>
        ) : (
          <Button type="primary" icon={<SendOutlined />} onClick={() => submit(input)} disabled={!input.trim()}>
            {t('kbqa.chat.send')}
          </Button>
        )}
      </div>

      <Modal
        open={!!preview}
        title={preview?.title}
        footer={null}
        width={640}
        onCancel={() => setPreview(null)}
        className="kqa-preview"
      >
        {(preview?.rows || []).map(row => (
          <div className="kqa-preview__chunk" key={row.n}>
            <div className="kqa-preview__head">
              <span className="kqa-ref-index">#{row.n}</span>
              {(row.locations || []).map(loc => (
                <span className="kqa-preview__loc" key={loc.sig}>
                  {loc.section}
                  {loc.page ? ` · ${t('kbqa.chat.page', { page: loc.page })}` : ''}
                </span>
              ))}
            </div>
            {row.ref?.content ? (
              <div className="kqa-md">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {normalizeChunkMarkdown(row.ref.content)}
                </ReactMarkdown>
              </div>
            ) : (
              <div className="kqa-note">{t('kbqa.chat.noContent')}</div>
            )}
          </div>
        ))}
      </Modal>
    </div>
  )
}