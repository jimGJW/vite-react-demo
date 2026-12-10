/**
 * backend/data/aiContent/kbQaData.js · 知识库问答实验室数据（服务端内容，可被单测直接 import）
 * ===============================================================
 * 知识点全部提炼自 hc-apm-mobile-old 知识库问答链路的源码注释与实测记录，
 * 每条带出处（文件:行号），双语对象 { 'zh-CN', en }，页面用 pickText 取值。
 */

export const CATS = ['protocol', 'frontend', 'engineering']

/* ---------------------------------------------------------------- 知识点 */

export const KNOWLEDGE = [
  {
    id: 'sse-cross-chunk',
    cat: 'protocol',
    alias: 'SSE Parser',
    hot: true,
    name: { 'zh-CN': 'SSE 解析的三个漂移点', en: 'Three SSE Parser Pitfalls' },
    desc: {
      'zh-CN': '手写 SSE 解析只要手抄就会漂的三处细节，漂了等于丢段落或直接抛。',
      en: 'Three details that drift whenever the SSE parser is hand-copied — drifting means lost frames or throws.',
    },
    points: [
      { 'zh-CN': 'event: 与它的 data: 可能被网络切成两个 chunk，eventType 必须跨 chunk 保留。', en: 'event: and its data: may land in different network chunks; eventType must survive across chunks.' },
      { 'zh-CN': '一个事件的多行 data 按规范以 \\n 相连——实测一帧 content 被拆成 10 行 data，其中 5 行是空的 data:。', en: 'Multi-line data of one event joins with \\n per spec — a real content frame arrived as 10 data lines, 5 of them empty.' },
      { 'zh-CN': 'content / tool_call 的 data 是纯文本不是 JSON，不能无脑 JSON.parse；空 data 只有 done 帧例外（纯状态帧）。', en: 'content / tool_call data is plain text, not JSON; empty data is only meaningful for done (a pure status frame).' },
    ],
    source: 'ai-assistant/sample-stream.js:80-116',
  },
  {
    id: 'thinking-content-invariant',
    cat: 'protocol',
    alias: 'Frame Invariant',
    hot: true,
    name: { 'zh-CN': 'thinking 追加 / content 覆盖', en: 'thinking Appends, content Overwrites' },
    desc: {
      'zh-CN': '两种正文帧的累积不变量：都追加会把答案上屏两遍。',
      en: 'The accumulation invariant of two text frame kinds: appending both prints the answer twice.',
    },
    points: [
      { 'zh-CN': 'thinking 是服务端切好的脱敏增量，直接追加；实测 thinking 拼起来与 content 逐字节相同，前端再剥推理前缀只会切掉真答案开头。', en: 'thinking is sanitized delta cut server-side — append directly; it concatenates byte-identical to content, so stripping reasoning prefixes client-side only cuts the real answer.' },
      { 'zh-CN': 'content 是整段累积的权威文本，经 accumulator 去重后覆盖：startsWith 判前缀取增量，重复帧返回空串。', en: 'content is cumulative authoritative text — dedupe via accumulator then overwrite: prefix check yields the delta, duplicate frames return empty.' },
      { 'zh-CN': 'accumulator 顺手挡掉拒答轮的 {"text":"…"} JSON 包裹；与已见内容无关的帧当整段新文本。', en: 'The accumulator also unwraps refusal-round {"text":"…"} JSON; unrelated frames are treated as whole new text.' },
    ],
    source: 'acctChatbotDrawer.js:2626-2637 · sample-stream.js:123-146',
  },
  {
    id: 'references-done-only',
    cat: 'protocol',
    alias: 'Late References',
    name: { 'zh-CN': '引用只在 done 帧到', en: 'References Arrive Only at done' },
    desc: {
      'zh-CN': 'references 随流结束才落地，角标与来源面板只能在这一刻补上。',
      en: 'references land only when the stream ends; markers and the source panel appear at that moment.',
    },
    points: [
      { 'zh-CN': '流式期间 cites 为空，正文原样渲染；done 落地后重算一次，角标和来源面板随最后一帧一起出现（再 paint 一次）。', en: 'During streaming cites is empty and text renders as-is; after done, recompute once so markers and sources appear with the last frame.' },
      { 'zh-CN': 'references 挂在最后一轮助手消息上，Message 用同一份数据画角标和来源面板——单一数据源。', en: 'references hang on the last assistant message; the same data drives both markers and the source panel — single source of truth.' },
      { 'zh-CN': '短路轮（拒答/澄清/通知/停用）根本不发 done，读不到 usage 就是 null，不能假设有。', en: 'Short-circuit rounds (refusal/clarification/notice/disabled) never send done; usage may be null — never assume it.' },
    ],
    source: 'acctChatbotDrawer.js:2568-2571,2658-2676',
  },
  {
    id: 'safeid-session',
    cat: 'protocol',
    alias: 'SafeId',
    name: { 'zh-CN': '前端自持 sessionId', en: 'Client-owned sessionId' },
    desc: {
      'zh-CN': 'sessionId 改由前端自持后，形状与唯一性都要过服务端白名单。',
      en: 'Once the client owns sessionId, its shape and uniqueness must pass the server whitelist.',
    },
    points: [
      { 'zh-CN': '拒答轮的 done 不回传服务端自造的 id，靠服务端那份会永远丢会话（续不上也删不掉），所以前端自持。', en: 'Refusal rounds never echo the server-made id; relying on it loses the session forever (cannot resume or delete) — hence client-owned.' },
      { 'zh-CN': '形状要过 SafeId：白名单 [A-Za-z0-9._@+-]{1,128} 且不含 ".."；UUID 合规，冒号/斜杠/空格都不合规。', en: 'Shape must pass SafeId: whitelist [A-Za-z0-9._@+-]{1,128}, no ".."; UUID complies, colons/slashes/spaces do not.' },
      { 'zh-CN': '"session-" + Date.now() 没有随机位会撞——它同时是数据库会话列的值，必须唯一。', en: '"session-" + Date.now() has no random bits and collides — it is also the DB session column value and must be unique.' },
    ],
    source: 'ai-assistant/sample-stream.js:25-29,148-151',
  },
  {
    id: 'citation-numbering',
    cat: 'frontend',
    alias: 'Cite Numbering',
    name: { 'zh-CN': '三处共用一个引用编号', en: 'One Number Across Three Places' },
    desc: {
      'zh-CN': '角标、来源面板行、正文 href 必须同编号，否则点 #8 打开 #1 的片段。',
      en: 'Marker, source-panel row and body href must share one number, or clicking #8 opens chunk #1.',
    },
    points: [
      { 'zh-CN': '编号优先用后端 citationId（S8 → 8），没有时沿用 references 下标 + 1，与后端 ref[n] 对齐。', en: 'Prefer backend citationId (S8 → 8); otherwise index + 1, aligned with backend ref[n].' },
      { 'zh-CN': '来源面板按文档归组但行内显示原始编号，同一文档下编号可能不连续（如 #1、#11）。', en: 'The panel groups by document but rows keep original numbers — numbers under one doc may be non-contiguous (#1, #11).' },
      { 'zh-CN': '没有关键词的片段进不了正文，但仍占一个编号；带 citationId 的片段即使无关键词也必须留在索引里。', en: 'Keyword-less chunks never enter the body but still occupy a number; chunks with citationId must stay in the index even without keywords.' },
    ],
    source: 'chatbot/common/citations.js:41-49,204-240',
  },
  {
    id: 'kb-tag-vs-keyword',
    cat: 'frontend',
    alias: 'Dual Anchoring',
    hot: true,
    name: { 'zh-CN': '双通道角标落点', en: 'Dual-channel Marker Anchoring' },
    desc: {
      'zh-CN': '新后端精确标签 + 老历史关键词匹配，两种都要能显示。',
      en: 'Exact tags from the new backend plus keyword matching for legacy history — both must render.',
    },
    points: [
      { 'zh-CN': '新后端在正文写 <kb citation_id="S8" doc chunk_id kb_id />；按 id → chunk → doc → kb 四级兜底找引用，S8/8 写法漂移按数字再兜一次。', en: 'New backend writes <kb citation_id="S8" …/> inline; lookup falls back id → chunk → doc → kb, with a numeric retry for S8/8 drift.' },
      { 'zh-CN': '老历史没有标签：matchSnippet/content 抽关键词，段落命中 ≥2 个或 ≥30% 才加角标；代码块与表格不标（样例/数据挂来源会误导）。', en: 'Legacy history has no tags: extract keywords from matchSnippet/content, anchor only on ≥2 hits or ≥30%; never annotate code blocks or tables.' },
      { 'zh-CN': '一个答案最多 3 个角标；流式期间的半截标签（没有 >）先藏起来，等完整了再落角标，不把内部标签露给用户。', en: 'At most 3 markers per answer; half-streamed tags (no closing >) are hidden until complete — internal tags never leak to users.' },
    ],
    source: 'chatbot/common/citations.js:90-109,256-303',
  },
  {
    id: 'hash-cite-link',
    cat: 'frontend',
    alias: 'uriTransformer',
    name: { 'zh-CN': '角标用 hash 链接', en: 'Hash Links for Markers' },
    desc: {
      'zh-CN': '[n](#hc-cite-n) 而不是自定义协议，不用关掉 markdown 安全校验。',
      en: '[n](#hc-cite-n) instead of a custom protocol — no need to disable markdown sanitization.',
    },
    points: [
      { 'zh-CN': 'react-markdown 默认 uriTransformer 会过滤未知协议（cite: 之类会被吃掉），hash 形式天然通过。', en: 'react-markdown\'s default uriTransformer filters unknown protocols (cite: gets eaten); hash form passes naturally.' },
      { 'zh-CN': '渲染时把 a[href^="#hc-cite-"] 换成可点 <sup>，其余链接保持默认——安全校验全程不关。', en: 'At render, swap a[href^="#hc-cite-"] for a clickable <sup>; other links stay default — sanitization never disabled.' },
      { 'zh-CN': '角标键盘可达：role=button + tabIndex + Enter/Space 触发，不是装饰。', en: 'Markers are keyboard-reachable: role=button + tabIndex + Enter/Space — not decoration.' },
    ],
    source: 'chatbot/common/citations.js:8-9 · common/Message.js:350-383',
  },
  {
    id: 'chunk-title-fallback',
    cat: 'frontend',
    alias: 'Chunk Title',
    name: { 'zh-CN': '片段行标题兜底', en: 'Chunk Title Fallback' },
    desc: {
      'zh-CN': 'locators 为空时从正文找第一行有内容的东西当标题。',
      en: 'When locators are empty, derive the row title from the first meaningful content line.',
    },
    points: [
      { 'zh-CN': '跳过纯图片行——chunk 常以 ![image 461](images/imageFile461.png) 开头，拿它当标题是一串文件名。', en: 'Skip image-only lines — chunks often start with ![image 461](…); using that as title yields a filename.' },
      { 'zh-CN': '第一行是 Markdown 标题 → 取标题文本；是正文 → 去掉图片/链接/HTML 后截断 48 字。', en: 'First line a heading → take its text; plain prose → strip images/links/HTML and clip to 48 chars.' },
      { 'zh-CN': '只取第一段有内容的行：正文中间的标题属于后面的段落，拿来当整条片段的名字会指错。', en: 'Only the first contentful line: mid-body headings belong to later paragraphs and would misname the chunk.' },
    ],
    source: 'chatbot/common/citations.js:164-202',
  },
  {
    id: 'br-normalize',
    cat: 'frontend',
    alias: '<br> Normalize',
    name: { 'zh-CN': '<br> 按行归一化', en: 'Per-line <br> Normalization' },
    desc: {
      'zh-CN': '知识库 chunk 里的 <br> 直接换行会拆断表格行。',
      en: 'Raw <br> in KB chunks would break table rows if converted blindly.',
    },
    points: [
      { 'zh-CN': '没挂 rehype-raw 时 <br> 渲染成字面量；知识库这类标签基本都在表格单元格里。', en: 'Without rehype-raw, <br> renders literally; in the KB these tags live mostly inside table cells.' },
      { 'zh-CN': '按行判断：表格行（^|）内换成空格，普通段落换成空行；连续 <br><br> 合一次避免堆空行。', en: 'Per line: inside table rows (^|) replace with space, in prose with a blank line; collapse repeated <br><br>.' },
    ],
    source: 'chatbot/common/citations.js:242-254',
  },
  {
    id: 'referrer-hotlink',
    cat: 'frontend',
    alias: 'no-referrer',
    name: { 'zh-CN': '手册插图防盗链', en: 'Hotlink Protection for Manual Images' },
    desc: {
      'zh-CN': '本地开发图片必裂不是资源没了，是 Referer 被当盗链。',
      en: 'Broken images in local dev are not missing assets — the Referer is treated as hotlinking.',
    },
    points: [
      { 'zh-CN': 'nginx 对 knowledge/proxy 路径拦本地 Referer：带 localhost Referer → 403，不带 → 200，与 url 参数无关。', en: 'nginx blocks local Referer on the knowledge/proxy path: localhost Referer → 403, none → 200, regardless of url param.' },
      { 'zh-CN': '<img> 发不了 Authorization 自定义头，不能像 fetch 那样补鉴权；referrerPolicy="no-referrer" 是唯一道。', en: '<img> cannot send Authorization headers like fetch; referrerPolicy="no-referrer" is the only way.' },
      { 'zh-CN': '只影响图片请求本身，不改变页面其他行为；与线上 Referer 是自家域名本就能过的行为一致。', en: 'Affects only the image request; matches production where the Referer is the site\'s own domain and passes anyway.' },
    ],
    source: 'chatbot/common/Message.js:392-406',
  },
  {
    id: 'stopwords-match',
    cat: 'frontend',
    alias: 'Stop Words',
    name: { 'zh-CN': '关键词抽取与命中阈值', en: 'Keyword Extraction & Hit Threshold' },
    desc: {
      'zh-CN': '停用词过滤 + 双阈值，防止「的、了、the」把角标挂得到处都是。',
      en: 'Stop-word filtering plus dual thresholds keep markers from landing everywhere.',
    },
    points: [
      { 'zh-CN': '停用词表覆盖中文虚词（的/了/关于/根据…）与英文情态动词/介词；只留 ≥2 字的词。', en: 'Stop words cover Chinese function words and English modals/prepositions; keep only words ≥2 chars.' },
      { 'zh-CN': '命中阈值：≥2 个关键词或 ≥30% 关键词命中才落角标——单关键词命中太容易误标。', en: 'Threshold: ≥2 keyword hits or ≥30% of keywords — a single hit anchors too easily.' },
      { 'zh-CN': 'matchSnippet 与 content 的关键词取并集（Set 去重），提高短片段召回。', en: 'Keywords from matchSnippet and content are unioned (Set-deduped) to improve recall on short chunks.' },
    ],
    source: 'chatbot/common/citations.js:115-145,296',
  },
  {
    id: 'shallow-paint',
    cat: 'engineering',
    alias: 'Per-frame Paint',
    hot: true,
    name: { 'zh-CN': '每帧只浅拷贝当前轮', en: 'Shallow-copy Only the Active Round' },
    desc: {
      'zh-CN': '流式渲染的性能与正确性：深拷贝整份会话是实测过的性能坑。',
      en: 'Streaming performance and correctness: deep-copying the whole session is a measured pitfall.',
    },
    points: [
      { 'zh-CN': '旧版每帧把整份会话深拷贝一遍，thinking 实测 66 帧 = 66 次全量 JSON 往返；换浅拷贝后 React 只拿到新数组与新的那一项。', en: 'The old code deep-copied the whole session per frame — 66 thinking frames meant 66 full JSON round-trips; shallow copy gives React only a new array and item.' },
      { 'zh-CN': '认轮用 __seq 不用「最后一个」：流中间用户翻历史/点旧轮赞，按位置写会把答案贴到隔壁轮气泡。', en: 'Identify rounds by __seq, not "the last one": mid-stream history browsing would otherwise paste the answer into a neighboring bubble.' },
      { 'zh-CN': '收尾取每帧刷过的最新那份，不是请求发出时的快照——后者正文还是空的，回写会抹掉刚流出来的答案。', en: 'Finalize from the freshest per-frame copy, not the request-time snapshot whose body is still empty.' },
    ],
    source: 'acctChatbotDrawer.js:2552-2615,2699-2708',
  },
  {
    id: 'error-frame-scope',
    cat: 'engineering',
    alias: 'try/catch Scope',
    name: { 'zh-CN': 'frameMessage 的作用域', en: 'frameMessage Scope' },
    desc: {
      'zh-CN': 'error 帧靠 throw 传出，读它的变量声明在 try 内会让 catch 自身崩掉。',
      en: 'error frames travel via throw; declaring the reader variable inside try crashes the catch itself.',
    },
    points: [
      { 'zh-CN': 'let 是块级作用域：声明在 try 内，catch 里根本看不见——ReferenceError 把 catch 打断，本该有的提示一个都弹不出，屏幕只剩空轮。', en: 'let is block-scoped: declared inside try it is invisible in catch — the ReferenceError breaks the catch, no error hint shows, only an empty round.' },
      { 'zh-CN': '同理 token 用量也要声明在 try 外：中止轮根本没有 done 帧，正常收尾与中止两条路都要读它。', en: 'Token usage likewise lives outside try: aborted rounds have no done frame, and both finalize paths read it.' },
      { 'zh-CN': 'error 帧两种形态：带码 JSON 与纯文本；1001/1003 是身份失效（重发令牌），其余是这一轮没成（稍后重试）。', en: 'Two error shapes: coded JSON and plain text; 1001/1003 mean identity failure (re-token), others mean round failure (retry later).' },
    ],
    source: 'acctChatbotDrawer.js:2556-2562 · sample-stream.js:49-73',
  },
  {
    id: 'cache-ttl-owner',
    cat: 'engineering',
    alias: 'TTL + Owner',
    name: { 'zh-CN': '缓存 TTL 与主人判据', en: 'Cache TTL & Owner Gate' },
    desc: {
      'zh-CN': 'localStorage 缓存跨标签页活着，过期与换人都要整份丢掉。',
      en: 'localStorage cache lives across tabs; expiry and user switch must both discard it wholesale.',
    },
    points: [
      { 'zh-CN': '落盘带 savedAt，读取超龄即弃（旧版 5 分钟管「刚才那次刷新」，新版 12h 管「上一会话说到哪」）。', en: 'Persist savedAt and drop on expiry (old 5-min TTL covered "that refresh"; new 12h covers "where the last session left off").' },
      { 'zh-CN': '主人判据用稳定 uid 而不是 token 串：建工单等业务会刷新 token，拿串当指纹会把好端端的会话凭空清掉。', en: 'Owner fingerprint is a stable uid, not the token string: business flows refresh tokens, and string-matching would wipe healthy sessions.' },
      { 'zh-CN': '开闸不顺手落盘：挂载时内存还是空的，开闸即 persist 会把上一会话覆盖成空壳，刷新后读回自己刚写的空。', en: 'Enabling persistence must not write immediately: memory is empty at mount, and an eager persist overwrites the previous session with an empty shell.' },
      { 'zh-CN': '配额满丢最老的一半再试，别把会话本身弄崩；所有缓存操作 try-catch，失败只告警不影响功能。', en: 'On quota overflow drop the oldest half and retry; every cache op is try-caught — failures warn, never break the chat.' },
    ],
    source: 'ai-assistant/session-store.js:38-46,182-226 · CACHE_FEATURE.md',
  },
  {
    id: 'born-sid-binding',
    cat: 'engineering',
    alias: 'Born Marker',
    name: { 'zh-CN': '出生标记绑定 sessionId', en: 'Born Marker Binds sessionId' },
    desc: {
      'zh-CN': 'sid 只对自己出生的那份时间线有效，换一份必须换新 id。',
      en: 'A sid is valid only for the timeline it was born with; a new timeline demands a new id.',
    },
    points: [
      { 'zh-CN': 'sid 挂 sessionStorage（标签页级永不过期），时间线挂 localStorage（12h 过期）——两个寿命不一致就会拿旧 sid 写新时间线。', en: 'sid lives in sessionStorage (tab-level, never expires) while the timeline lives in localStorage (12h TTL) — mismatched lifetimes pair an old sid with a new timeline.' },
      { 'zh-CN': '新时间线 seq 从头数，打进旧会话会触发 ON CONFLICT (session_id, seq) DO UPDATE 就地覆盖：标题不变、时间不变、内容已换。', en: 'Restarted seq written into the old session hits ON CONFLICT DO UPDATE and overwrites in place: same title, same time, different content.' },
      { 'zh-CN': '出生标记用随机串不用时刻——两次加载可以落在同一毫秒；时间线换一份（过期/清空/点历史），sid 一定跟着换新。', en: 'The born marker is random, not a timestamp — two loads can share a millisecond; any timeline replacement rotates the sid.' },
    ],
    source: 'ai-assistant/session-store.js:124-148,532-542',
  },
  {
    id: 'idle-rotate',
    cat: 'engineering',
    alias: 'Idle Rotate',
    name: { 'zh-CN': '空闲分段', en: 'Idle Session Rotation' },
    desc: {
      'zh-CN': '常开的标签页不会刷新，没有 load() 可跑，只能按空闲时长判。',
      en: 'Always-open tabs never refresh, so rotation must judge by idle time alone.',
    },
    points: [
      { 'zh-CN': '实测一条会话被跨天多轮测试接着写进 72 项——计数器和 sid 一直活着，没有刷新就没有判据。', en: 'A real session accumulated 72 items across days of testing — counter and sid stayed alive; without refresh there is no signal.' },
      { 'zh-CN': '只在用户真的开口时起作用（submit 里调），挂着不动不会自己清屏。', en: 'Only fires when the user actually speaks (called in submit); idling alone never clears the screen.' },
      { 'zh-CN': '判据宁可偏小：合并的代价是真的丢数据（seq 覆盖旧行），分段的代价只是历史列表多一条。', en: 'Bias the threshold small: merging truly loses data (seq overwrites old rows), splitting only adds a history entry.' },
    ],
    source: 'ai-assistant/session-store.js:103-118',
  },
  {
    id: 'digest-no-llm',
    cat: 'engineering',
    alias: 'L1 Digest',
    name: { 'zh-CN': '一页纸摘要不过 LLM', en: 'Code-built Digest, No LLM' },
    desc: {
      'zh-CN': '跨轮记忆由代码拼：问题 + 答案摘要 + 渲染过什么卡。',
      en: 'Cross-turn memory is assembled in code: question + answer clip + rendered cards.',
    },
    points: [
      { 'zh-CN': '每轮多一次 LLM 调用不值，而且总结本身也会漏——压缩用 clip 截断（问 120 字 / 答 220 字）而不是二次生成。', en: 'An extra LLM call per turn is not worth it and summaries leak anyway — compress by clipping (Q 120 / A 220 chars), not regeneration.' },
      { 'zh-CN': '从最新往回收，收到 maxTurns 个用户发言或 budgetChars 字为止，返回正序文本；本轮原话排除（它已在 user_request 里）。', en: 'Collect backwards until maxTurns user turns or budgetChars, return in chronological order; exclude the current utterance (already in user_request).' },
      { 'zh-CN': '设备列表卡要把解析结果本身写进摘要行（名称/编号/科室 + id + 翻页位置），否则下一轮模型只剩不透明的码原文，查 0 条答「搜不到」。', en: 'Device-list cards must write resolved items into the digest line (name/serial/dept + id + page), or the next turn only sees opaque codes and answers "not found".' },
    ],
    source: 'ai-assistant/session-store.js:356-479',
  },
  {
    id: 'usage-partial',
    cat: 'engineering',
    alias: 'Partial Usage',
    name: { 'zh-CN': 'token 两套都攒', en: 'Account Tokens Both Ways' },
    desc: {
      'zh-CN': 'done 到了认它，done 没来用 step 增量和并标 partial。',
      en: 'Trust done when it arrives; otherwise sum step deltas and mark partial.',
    },
    points: [
      { 'zh-CN': 'token 在掐断之前已经烧掉了；只数 done 会系统性漏掉「白烧」的中止轮。', en: 'Tokens burn before the abort; counting only done systematically misses aborted rounds.' },
      { 'zh-CN': '只认模型段（phase === "llm"）：plan/answer 两段固定 0，算进去只是噪声；键只在 >0 时才发，必须 || 0。', en: 'Count only the llm phase: plan/answer are always 0 (noise); token keys are emitted only when >0, so default with || 0.' },
      { 'zh-CN': '一个字都没采到返回 null 而不是 {prompt:0,completion:0}——那是「这轮没花钱」的假话。', en: 'Return null when nothing was collected, not {prompt:0,completion:0} — that would falsely claim the round was free.' },
    ],
    source: 'acctChatbotDrawer.js:2563-2575,2649-2655',
  },
  {
    id: 'locator-derivation',
    cat: 'protocol',
    alias: 'Locator Path',
    name: { 'zh-CN': 'locator 先原样后推导', en: 'Locators: Copy First, Derive Second' },
    desc: {
      'zh-CN': '旧库片段基本没有 source_locators，章节大多是前端/后端从正文推出来的，不是手册原始章节号。',
      en: 'Legacy chunks rarely carry source_locators; most section labels are derived from body text, not real manual numbering.',
    },
    points: [
      { 'zh-CN': '取值顺序：source_locators 非空就原样拷贝；为空才用 match_snippet 在 content 里定位锚点，只取锚点之前的 Markdown 标题拼 A › B › C。', en: 'Order: copy source_locators when present; otherwise locate match_snippet in content and join only the headings before the anchor as A › B › C.' },
      { 'zh-CN': '实测 32/32 条旧片段 source_locators 全空；页码靠印刷页脚（形如 2-1）反推，推不出就留空数组。', en: 'Measured 32/32 legacy chunks had empty source_locators; page numbers come from printed footers (e.g. 2-1), otherwise locators stay empty.' },
      { 'zh-CN': 'locators 是 chunk 级数组，不跨文档、也没有 1.1/1.2 这种层级编号；一个 reference 的多个 locator 收在同一行。', en: 'Locators belong to one chunk, never cross documents, and carry no 1.1/1.2 numbering; all locators of one reference stay in the same row.' },
    ],
    source: 'docs/ai-assistant/knowledge-citations.md:64-95',
  },
  {
    id: 'citation-limits',
    cat: 'frontend',
    alias: 'Cite Limits',
    name: { 'zh-CN': '猜角标的三条边界', en: 'Three Limits of Guessed Markers' },
    desc: {
      'zh-CN': '正文没有服务端锚点，角标只能按关键词猜；知道边界才不会把漏标当 bug。',
      en: 'The body carries no server anchor, so markers are keyword-guessed; knowing the limits keeps misses from looking like bugs.',
    },
    points: [
      { 'zh-CN': '一个答案最多 3 个角标（MAX_CITES = 3），一个段落只挂得分最高的 1 个来源，多来源支撑的段落会丢其他引用。', en: 'At most 3 markers per answer (MAX_CITES = 3) and only the best source per paragraph — multi-source support loses the other citations.' },
      { 'zh-CN': '模板化警告、页眉页脚容易误命中；命中阈值只是降低误标，不能把「猜」变成「准」。', en: 'Template warnings and headers/footers still false-positive; thresholds reduce noise but never turn guessing into certainty.' },
      { 'zh-CN': '彻底方案要服务端在正文写稳定锚点（如 [[ref:12]]）并校验合法性，前端按 chunkId 直接定位，不再做文本相似度匹配。', en: 'The real fix is server-emitted anchors (e.g. [[ref:12]]) validated by the backend, with the frontend locating by chunkId instead of similarity.' },
    ],
    source: 'docs/ai-assistant/knowledge-citations.md:113-137,140-155',
  },
  {
    id: 'reference-history',
    cat: 'engineering',
    alias: 'History Gap',
    name: { 'zh-CN': '实时与历史引用的不对称', en: 'Live vs Historical References' },
    desc: {
      'zh-CN': '引用只在实时流与新时间线历史里完整，老会话 / 分享 / 续写轮恢复后没有角标。',
      en: 'References survive live streams and ua- timelines, but old sessions, shares and resumed turns come back without markers.',
    },
    points: [
      { 'zh-CN': 'done 帧的 references 挂到本轮 assistant 消息后，整轮 payload 存进 ua_turns；恢复时原样铺回，所以 ua- 开头的历史有角标。', en: 'done references are attached to the assistant turn and stored in ua_turns; restoring replays them verbatim, so ua- histories keep markers.' },
      { 'zh-CN': 'apm-agent 的 SessionDetailStore 在 detailList 里只回 type/message/messageState，不回 references；服务端记录契约没变之前，前端补不出来。', en: 'apm-agent SessionDetailStore returns only type/message/messageState in detailList; without a backend contract change the frontend cannot synthesize references.' },
      { 'zh-CN': '因此「实时正常、历史没角标」不是渲染 bug；要修得让接口 owner 在 recordTurn / packageReturnData 里补 references。', en: 'So "live works, history has no markers" is not a renderer bug — the interface owner must add references in recordTurn / packageReturnData.' },
    ],
    source: 'docs/ai-assistant/knowledge-citations.md:157-169',
  },
  {
    id: 'ref-count-always',
    cat: 'frontend',
    alias: 'Chunk Count',
    hot: true,
    name: { 'zh-CN': '来源标题的片段数始终可见', en: 'Always Show the Chunk Count' },
    desc: {
      'zh-CN': '最新修复：单片段文档也要显示「N 个片段」，长文档名不能把计数挤出可视区。',
      en: 'Latest fix: even a single-chunk document shows "N chunks", and a long title cannot push the count out of view.',
    },
    points: [
      { 'zh-CN': '条件由 group.rows.length > 1 改成 > 0：1 个片段同样要显示计数，它告诉用户这轮只命中一条，不是列表坏了。', en: 'The condition changed from group.rows.length > 1 to > 0: one chunk still shows the count, telling users only one hit landed.' },
      { 'zh-CN': '标题容器 min-width: 0 让长名字能收缩；计数 flex: none + white-space: nowrap 固定在右侧不被换行拆掉。', en: 'The heading gets min-width: 0 so long names can shrink; the count uses flex: none plus white-space: nowrap and stays on the right.' },
      { 'zh-CN': '文档名 flex: 1 + overflow-wrap: anywhere 换行显示，既保留全名又不挤掉计数；本组件沿用同一套样式。', en: 'The document name uses flex: 1 and overflow-wrap: anywhere to wrap instead of ellipsis, keeping the full name without stealing the count.' },
    ],
    source: 'chatbot/common/Message.js:469-473 · common/index.less:406-432（最新提交 5e1bd4ba）',
  },
  {
    id: 'timeout-abort-no-retry',
    cat: 'engineering',
    alias: 'Timeout vs Abort',
    name: { 'zh-CN': '超时要抛 AbortError，别让库重试', en: 'Timeouts Must Abort, Not Retry' },
    desc: {
      'zh-CN': '流式问答的建连超时若抛 TimeoutError，请求库会重试，造成用户只点一次却发多条。',
      en: 'A TimeoutError on a streaming connect makes the HTTP library retry — one user click turns into several requests.',
    },
    points: [
      { 'zh-CN': '旧仓库把 LLM_TIMEOUT_MS 从 45000 提到 130000（服务端读超时 120s 再加 10s 余量），超时改抛 AbortError，库因此不重试。', en: 'The old repo raised LLM_TIMEOUT_MS from 45000 to 130000 (server read timeout 120s plus 10s slack) and throws AbortError so the library does not retry.' },
      { 'zh-CN': '用 consumeLlmTimeout(withinMs) 把「超时」原因传给上层，避免把服务端慢误报成「用户主动停止」。', en: 'consumeLlmTimeout(withinMs) carries the timeout reason upward, so a slow server is not misreported as a user stop.' },
      { 'zh-CN': '本项目 SSE 适配器必须同样区分 abort / timeout；单测断言超时只发一次请求。', en: 'The SSE adapter here must distinguish abort from timeout, with a test asserting only one request is sent.' },
    ],
    source: 'fetch-timeout.js（提交 65c3623ca）',
  },
  {
    id: 'ask-user-wait-state',
    cat: 'frontend',
    alias: 'Ask User Steps',
    name: { 'zh-CN': '追问等待态不是历史动作', en: 'Ask-User Wait State Is Not History' },
    desc: {
      'zh-CN': '「等待回答」只是 ask_user 工具的进行中状态，用户回答后必须从步骤流里移除。',
      en: '"Waiting for your answer" is an in-progress state of ask_user, not a completed step — remove it once the user replies.',
    },
    points: [
      { 'zh-CN': 'isAskUserStep() 认 step.tool === "ask_user" 或 text 以「等待回答」开头；dropAskUserSteps() 从步骤流剔除这些项。', en: 'isAskUserStep() recognizes step.tool === "ask_user" or text starting with the wait phrase; dropAskUserSteps() removes them from the step list.' },
      { 'zh-CN': '提问卡片本身保留，用户仍能看到当初问了什么；被移除的只是等待态，不是问题内容。', en: 'The question card stays so users still see what was asked; only the wait state is dropped, not the question.' },
      { 'zh-CN': 'describeStep() 给 done 与普通步骤补 tool 字段，否则步骤流里认不出哪些属于 ask_user。', en: 'describeStep() adds a tool field to done and normal steps, otherwise ask_user steps cannot be identified.' },
    ],
    source: 'ai-assistant/agent-steps.js:215-229（提交 bddf44628）',
  },
  {
    id: 'drawer-two-modes',
    cat: 'frontend',
    alias: 'Drawer Modes',
    name: { 'zh-CN': '来源抽屉两种模式与稳定 key', en: 'Two Drawer Modes and Stable Keys' },
    desc: {
      'zh-CN': '点章节行只看该 ref，点文档标题看该文档本轮全部 chunk；列表 key 不能用 chunkId。',
      en: 'Clicking a section row shows only that ref; clicking the document title shows all chunks of that document in this turn. Never key rows by chunkId.',
    },
    points: [
      { 'zh-CN': 'openCite / openRow 走 mode:"section"，openGroup 走 mode:"doc"；两种模式共用同一个抽屉组件。', en: 'openCite / openRow use mode:"section"; openGroup uses mode:"doc"; both share one drawer component.' },
      { 'zh-CN': '行 key 用 `${row.n}-${i}`，因为旧库里存在重复或空的 chunkId，用它做 key 会让 React 复用错行。', en: 'Row keys use `${row.n}-${i}` because the old library has duplicate and empty chunkIds, which make React reuse the wrong row.' },
      { 'zh-CN': '文档标题打开的是「本轮命中的全部片段」，不是整本 PDF 原文；文案要说明这一点。', en: 'The document title opens "all chunks hit in this turn", not the whole PDF; the copy should say so.' },
    ],
    source: 'chatbot/common/Message.js:301-335,654-728',
  },
  {
    id: 'drawer-content-fallback',
    cat: 'frontend',
    alias: 'Chunk Fallback',
    name: { 'zh-CN': '抽屉正文三级回退', en: 'Three-Level Chunk Fallback' },
    desc: {
      'zh-CN': 'chunk 的 content 可能为空，抽屉必须按 content → matchSnippet → 占位文案回退，且空正文也占一行。',
      en: 'A chunk may have empty content; the drawer falls back content → matchSnippet → placeholder, and an empty chunk still occupies a row.',
    },
    points: [
      { 'zh-CN': '图片型或超长切片被服务端裁过后 content 为空，此时用 matchSnippet 仍能给出命中语境。', en: 'Image-only or overlong chunks may arrive with empty content; matchSnippet still provides the hit context.' },
      { 'zh-CN': 'citeChunks 不能按 content 过滤，否则「有定位、没正文」的片段点开后整行消失，用户以为引用丢了。', en: 'citeChunks must not filter by content, otherwise a located-but-empty chunk disappears when opened and looks like a lost citation.' },
      { 'zh-CN': '三级都空时给固定占位文案，不要渲染空白抽屉。', en: 'When all three levels are empty, render a fixed placeholder instead of a blank drawer.' },
    ],
    source: 'chatbot/common/Message.js:330-335,709-725 · docs/ai-assistant/knowledge-citations.md:135-136',
  },
  {
    id: 'relevance-filter',
    cat: 'engineering',
    alias: 'Relevance Filter',
    name: { 'zh-CN': '服务端会二次过滤引用', en: 'References Are Filtered Again' },
    desc: {
      'zh-CN': 'done 帧的 references 已按回答内容过滤，数量可能少于检索服务原始命中数。',
      en: 'done references are filtered again against the answer, so the count can be lower than the retriever\'s raw hits.',
    },
    points: [
      { 'zh-CN': 'ReferenceRelevanceFilter 命中某文档的强标识时可能只保留该文档引用，其余命中不再下发。', en: 'ReferenceRelevanceFilter may keep only the document whose strong identifier appears in the answer and drop the other hits.' },
      { 'zh-CN': '因此「检索命中 6 条、来源面板 2 条」不一定是前端 bug；先看 done.references 再判断。', en: 'So "6 retriever hits, 2 source rows" is not necessarily a frontend bug — inspect done.references first.' },
      { 'zh-CN': 'mock 后端要能复现这种「命中多、回传少」，避免联调时误判为渲染丢数据。', en: 'The mock backend should reproduce "many hits, few returned" so integration tests do not blame the renderer.' },
    ],
    source: 'docs/ai-assistant/knowledge-citations.md:154-156',
  },
  {
    id: 'locator-dedup-key',
    cat: 'protocol',
    alias: 'Locator Signature',
    name: { 'zh-CN': 'locator 去重键要含 quote', en: 'Locator Dedup Key Must Include Quote' },
    desc: {
      'zh-CN': 'section|page 只适合有章节或页码的定位点；纯 quote 的多个定位点必须各自保留。',
      en: 'section|page works for section/page locators; quote-only locators must each keep their own row.',
    },
    points: [
      { 'zh-CN': 'referenceLocations() 用 section + "|" + page 做 sig 去重；只有 quote 时改用 quote 本身作为键。', en: 'referenceLocations() dedups by section + "|" + page; when only quote exists, the quote itself becomes the key.' },
      { 'zh-CN': '否则同一片段里「引文一 / 引文二」会被并成一条，来源抽屉少一行。', en: 'Otherwise two quotes in one chunk collapse into one row and the source drawer loses an entry.' },
      { 'zh-CN': '显示文本优先 pageDisplay || pageLabel || String(page)，不要直接拼成 "[object Object]"。', en: 'Display text prefers pageDisplay || pageLabel || String(page), never a raw object string.' },
    ],
    source: 'chatbot/common/citations.js:148-162 · citations.test.js:161-179',
  },
  {
    id: 'early-finish',
    cat: 'engineering',
    alias: 'Early Done',
    name: { 'zh-CN': '工具产出即终局', en: 'Tool Output Can Be Terminal' },
    desc: {
      'zh-CN': '卡片 / 页面入口 / 转交类工具产出后应由代码收尾，不必再等一次 15–20s 的 done 生成。',
      en: 'Once a card, page entry or handoff tool produces output, code can finish the turn instead of waiting for another 15–20s done generation.',
    },
    points: [
      { 'zh-CN': '旧仓库用 __AGENT_EARLY_DONE__ / __AGENT_EARLY_DONE_SILENT__ 两个标记通知前端收尾。', en: 'The old repo uses __AGENT_EARLY_DONE__ and __AGENT_EARLY_DONE_SILENT__ to tell the frontend the turn is over.' },
      { 'zh-CN': '开关放在 localStorage，可按用户灰度；它是延迟优化，不改变回答内容。', en: 'A localStorage flag allows gradual rollout; this is a latency optimization and does not change answer content.' },
      { 'zh-CN': '前端收到标记后必须关闭 loading、落缓存、按已有产出渲染，不能继续等 done 帧。', en: 'On receiving the marker the frontend must close loading, persist the cache and render the existing output without waiting for done.' },
    ],
    source: 'ai-assistant/early-finish.js:1-44',
  },
  {
    id: 'table-node-prop',
    cat: 'frontend',
    alias: 'Markdown Table',
    name: { 'zh-CN': 'Markdown 表格横滑与 node prop', en: 'Markdown Tables and the node Prop' },
    desc: {
      'zh-CN': 'react-markdown 会把内部 node 混进自定义组件 props，直接展开到 DOM 会产生未知属性。',
      en: 'react-markdown leaks its internal node into custom component props; spreading it onto the DOM creates an invalid attribute.',
    },
    points: [
      { 'zh-CN': '自定义 table 渲染器外层套 .md-table-wrap { overflow-x: auto }，表格本身保持 display: table; width: 100%。', en: 'Wrap a custom table renderer in .md-table-wrap { overflow-x: auto } and keep the table itself display: table; width: 100%.' },
      { 'zh-CN': '解构时剔除 node（delete rest.node 或 ({ node, ...rest }) 后不展开 node），再展开剩余 props。', en: 'Strip node in destructuring before spreading the rest onto the DOM element.' },
      { 'zh-CN': '旧库的长表格横滑经验已在本项目 CitationPlayground 以 kqa-table-wrap 复用。', en: 'The old horizontal-scroll pattern is reused here as kqa-table-wrap in CitationPlayground.' },
    ],
    source: 'chatbot/common/Message.js:337-349 · common/index.less:122-169',
  },
  {
    id: 'done-provenance',
    cat: 'protocol',
    alias: 'Done Provenance',
    name: { 'zh-CN': 'done 帧的三种 provenance 形状', en: 'Three done Frame Shapes' },
    desc: {
      'zh-CN': '常规回答、澄清引导、拒答三种收尾的 done 负载不同，拒答甚至没有 sessionId。',
      en: 'Normal answers, clarification prompts and refusals carry different done payloads; refusals even omit sessionId.',
    },
    points: [
      { 'zh-CN': '常规 done 带 elapsed / planMs / length / inputTokens / outputTokens / agent / sessionId。', en: 'A normal done carries elapsed, planMs, length, inputTokens, outputTokens, agent and sessionId.' },
      { 'zh-CN': '引导轮 provenance:"CLARIFY"，只带 sessionId；拒答 provenance:"REFUSE:…"，没有 sessionId。', en: 'Clarification uses provenance:"CLARIFY" with only sessionId; refusal uses provenance:"REFUSE:…" and has no sessionId.' },
      { 'zh-CN': '拒答正文被包成 {"text": "…"}，contentAccumulator() 必须解开，否则屏幕直接显示一段 JSON。', en: 'Refusal text arrives as {"text": "…"}; contentAccumulator() must unwrap it or the screen shows raw JSON.' },
    ],
    source: 'docs/plans/2026-10-20-ai-assistant-generation-to-chat-stream.md:223-235',
  },
  {
    id: 'frame-sequence',
    cat: 'protocol',
    alias: 'Frame Sequence',
    name: { 'zh-CN': '真实帧序与收尾判据', en: 'Real Frame Order and Stop Rule' },
    desc: {
      'zh-CN': '真实流的收尾看 done 或自然结束，finish_reason 分支在移动端是死代码。',
      en: 'A real stream ends on done or natural EOF; the finish_reason branch is dead code on mobile.',
    },
    points: [
      { 'zh-CN': '实测顺序：step(plan) → agent → tool_call×2 → thinking×N → step(llm) → step(answer) → content → done，中间夹 :ping 注释帧。', en: 'Observed order: step(plan) → agent → tool_call×2 → thinking×N → step(llm) → step(answer) → content → done, with :ping comments interleaved.' },
      { 'zh-CN': 'content 是最终权威正文，单一 stop 帧；不能把 thinking 增量当正文累加。', en: 'content is the single authoritative final text; thinking deltas must not be appended to the answer.' },
      { 'zh-CN': 'mock 后端按这个顺序吐字节，才能测出「半截流 / 乱序事件」的容错，而不是只测理想路径。', en: 'The mock backend must emit bytes in this order to exercise half-stream and out-of-order tolerance, not only the happy path.' },
    ],
    source: 'docs/plans/2026-10-20-ai-assistant-generation-to-chat-stream.md:110-113,274',
  },
]

/* ---------------------------------------------------------------- 帧协议 */

export const FRAMES = [
  {
    frame: 'thinking',
    shape: { 'zh-CN': '纯文本 · 增量', en: 'plain text · delta' },
    handle: { 'zh-CN': 'text += data，直接追加（服务端已脱敏切好）', en: 'text += data — append directly (sanitized server-side)' },
  },
  {
    frame: 'content',
    shape: { 'zh-CN': '纯文本 · 整段累积（可多行 data）', en: 'plain text · cumulative (may be multi-line data)' },
    handle: { 'zh-CN': 'accumulator 去重后覆盖；重复帧返回空串', en: 'dedupe via accumulator then overwrite; duplicates yield empty' },
  },
  {
    frame: 'step',
    shape: { 'zh-CN': 'JSON { name, phase, inputTokens?, outputTokens? }', en: 'JSON { name, phase, inputTokens?, outputTokens? }' },
    handle: { 'zh-CN': '步骤条实时上屏；llm 段累计 token', en: 'live step strip; accumulate tokens on llm phase' },
  },
  {
    frame: 'tool_call',
    shape: { 'zh-CN': '纯文本 · 工具名（如 knowledge_search）', en: 'plain text · tool name (e.g. knowledge_search)' },
    handle: { 'zh-CN': '中文映射后进步骤流（内部工具名不给用户看）', en: 'map to localized label, push into step strip' },
  },
  {
    frame: 'done',
    shape: { 'zh-CN': 'JSON { inputTokens, outputTokens, references, followUps* }', en: 'JSON { inputTokens, outputTokens, references, followUps* }' },
    handle: { 'zh-CN': 'usage 落地 + 角标/来源面板随最后一帧出现（*followUps 为演示扩展）', en: 'finalize usage; markers & sources appear with the last frame (*followUps is a demo extension)' },
  },
  {
    frame: 'error',
    shape: { 'zh-CN': 'JSON { code, message } 或纯文本', en: 'JSON { code, message } or plain text' },
    handle: { 'zh-CN': '1001/1003 身份失效 → 重发令牌；其余 → 提示重试', en: '1001/1003 identity failure → re-token; others → retry hint' },
  },
]

/* ---------------------------------------------------------------- 移植对照 */

export const PORT_MAP = [
  {
    from: 'ai-assistant/sample-stream.js',
    to: 'KnowledgeQA/sse.js',
    note: {
      'zh-CN': 'readSse / contentAccumulator / parseError 原样移植；UUID 改 crypto.randomUUID，token 改 getToken 注入，去掉部署前缀耦合。',
      en: 'readSse / contentAccumulator / parseError ported verbatim; UUID via crypto.randomUUID, token via getToken injection, deploy-prefix coupling removed.',
    },
  },
  {
    from: 'containers/chatbot/common/citations.js',
    to: 'KnowledgeQA/citations.js',
    note: {
      'zh-CN': '纯函数逐字保留（角标算法/关键词/归组/标题兜底），只整理注释；这是整条链路最值得复用的资产。',
      en: 'Pure functions kept verbatim (anchoring/keywords/grouping/title fallback), comments tidied — the most reusable asset of the whole chain.',
    },
  },
  {
    from: 'containers/chatbot/common/Message.js（引用部分）',
    to: 'KnowledgeQA/KnowledgeQA.jsx · AnswerBody',
    note: {
      'zh-CN': '角标 sup / 来源面板 / 原文预览剥离 dva、antd-mobile 与业务卡片，改 antd + react-markdown 10。',
      en: 'Marker sup / source panel / chunk preview decoupled from dva, antd-mobile and business cards; rebuilt on antd + react-markdown 10.',
    },
  },
  {
    from: 'containers/chatbot/common/Message.js + index.less（最新提交 5e1bd4ba）',
    to: 'KnowledgeQA/KnowledgeQA.jsx · 来源面板 + KnowledgeQA.scss',
    note: {
      'zh-CN': '同步「片段数始终显示」：> 0 即渲染计数，标题容器 min-width: 0、名字换行、计数 nowrap；长文档名不再把计数顶出视野。',
      en: 'Ported the "always show chunk count" fix: render at > 0, heading min-width: 0, wrapping name and nowrap count so long titles cannot hide it.',
    },
  },
  {
    from: 'containers/chatbot/acctChatbotDrawer.js（onFrame 状态机）',
    to: 'KnowledgeQA/KnowledgeQA.jsx · submit',
    note: {
      'zh-CN': '帧分发/浅拷贝 paint/seq 认轮/try 外声明保留；去掉 window.messageData、postMessage、配额与工单腿。',
      en: 'Frame dispatch / shallow paint / seq round-matching / outside-try declarations kept; window.messageData, postMessage, quota and work-order leg removed.',
    },
  },
  {
    from: 'ai-assistant/session-store.js + CACHE_FEATURE.md',
    to: 'KnowledgeQA/sessionCache.js',
    note: {
      'zh-CN': '模块全局改实例工厂（可多实例共存、storage 可注入单测）；保留 TTL/主人/出生标记/空闲分段/摘要，去掉服务端上行。',
      en: 'Module globals become an instance factory (multi-instance, injectable storage for tests); TTL/owner/born/idle/digest kept, server sync dropped.',
    },
  },
  {
    from: '（新增）',
    to: 'KnowledgeQA/mockKbBackend.js',
    note: {
      'zh-CN': '本地模拟后端：生成真实 SSE 字节流并故意切散 chunk，完整考验解析器；与 createKbHttpApi 同签名可无缝替换。',
      en: 'Local mock backend: emits real SSE bytes with deliberately scattered chunks to exercise the parser; same signature as createKbHttpApi.',
    },
  },
]

/* ---------------------------------------------------------------- 组件 API */

export const PROPS = [
  { name: 'api', type: '{ streamChat }', required: true, desc: { 'zh-CN': '后端适配器（createKbMockApi / createKbHttpApi），引用必须稳定（useMemo）', en: 'Backend adapter (createKbMockApi / createKbHttpApi); reference must be stable (useMemo)' } },
  { name: 'title / subtitle', type: 'string', required: false, desc: { 'zh-CN': '头部标题与副标题，缺省走 i18n', en: 'Header title & subtitle; defaults via i18n' } },
  { name: 'height', type: 'number', required: false, desc: { 'zh-CN': '组件总高度（默认 620）', en: 'Total component height (default 620)' } },
  { name: 'recommend', type: 'string[]', required: false, desc: { 'zh-CN': '空态推荐问题 chips', en: 'Empty-state recommended question chips' } },
  { name: 'cacheKey', type: 'string | null', required: false, desc: { 'zh-CN': '传入即启用会话缓存（TTL 12h / 空闲 1h 分段）', en: 'Enables session cache when set (12h TTL / 1h idle rotation)' } },
  { name: 'getOwner', type: '() => string|null', required: false, desc: { 'zh-CN': '缓存主人指纹（uid），换人即弃缓存', en: 'Cache owner fingerprint (uid); switch discards cache' } },
]

export const USAGE_SNIPPET = `import { KnowledgeQA, createKbMockApi, createKbHttpApi } from '@components/KnowledgeQA/index.js'

// 离线演示：本地 SSE 字节流模拟
const api = useMemo(() => createKbMockApi(), [])

// 真实后端：同签名无缝替换
// const api = useMemo(() => createKbHttpApi({
//   url: '/apm-agent/api/sample/agent/chat/stream',
//   getToken: () => localStorage.getItem('token'),
// }), [])

<KnowledgeQA
  api={api}
  cacheKey="kqa-demo"
  height={640}
  recommend={['输液泵阻塞报警怎么处理？']}
/>`

/* ---------------------------------------------------------------- 角标实验台预设 */

const PRESET_REFS_KB = [
  {
    citationId: 'S1',
    documentId: 'doc-infusion',
    documentTitle: '输液泵操作与维护手册',
    chunkId: 'chunk-inf-alarm',
    content: '## 4.2 阻塞报警处理\n\n检查输液管路是否打折、受压或夹闭；检查留置针是否堵塞；排除后按 ALARM SILENCE 消音复位。',
    matchSnippet: '阻塞报警 管路 打折 受压 夹闭 留置针 复位',
    locators: [{ section: '4.2 阻塞报警处理', page: 23 }],
  },
  {
    citationId: 'S2',
    documentId: 'doc-infusion',
    documentTitle: '输液泵操作与维护手册',
    chunkId: 'chunk-inf-maint',
    content: '## 3.1 日常维护\n\n每周用 75% 酒精擦拭泵体表面；每月流速精度自检，误差超 ±5% 送校准。',
    matchSnippet: '日常维护 酒精 擦拭 流速 精度 自检 校准',
    locators: [{ section: '3.1 日常维护', page: 12 }],
  },
]

export const PLAYGROUND_PRESETS = [
  {
    id: 'kb-tag',
    name: { 'zh-CN': '精确落点（kb 标签）', en: 'Exact anchors (kb tags)' },
    answer: '### 阻塞报警处理\n\n先检查输液管路是否打折、受压或夹闭，再确认留置针是否堵塞。<kb citation_id="S1" doc="输液泵操作与维护手册" />\n\n排除后按 ALARM SILENCE 消音复位；日常每周酒精擦拭泵体，每月流速自检。<kb citation_id="S2" />',
    references: PRESET_REFS_KB,
  },
  {
    id: 'keyword',
    name: { 'zh-CN': '关键词匹配（老历史）', en: 'Keyword matching (legacy)' },
    answer: '### 阻塞报警处理\n\n输液泵阻塞报警时检查管路是否打折、受压或夹闭，确认留置针是否堵塞，排除后消音复位。\n\n日常维护用酒精擦拭泵体表面，每月做流速精度自检，误差超标送校准。',
    references: PRESET_REFS_KB.map((ref) => Object.fromEntries(Object.entries(ref).filter(([key]) => key !== "citationId"))),
  },
  {
    id: 'half-tag',
    name: { 'zh-CN': '流式半截标签', en: 'Half-streamed tag' },
    answer: '先检查输液管路是否打折、受压或夹闭。<kb citation_id="S1" doc="输液泵操作',
    references: PRESET_REFS_KB,
  },
  {
    id: 'table-code',
    name: { 'zh-CN': '表格/代码不标', en: 'Tables & code skipped' },
    answer: '输液泵阻塞报警先查管路打折受压夹闭，再查留置针堵塞。\n\n| 步骤 | 动作 |\n| --- | --- |\n| 1 | 检查管路打折受压夹闭 |\n| 2 | 检查留置针堵塞 |\n\n```\nALARM SILENCE → 复位\n```\n\n维护时用酒精擦拭泵体，每月流速精度自检送校准。',
    references: PRESET_REFS_KB.map((ref) => Object.fromEntries(Object.entries(ref).filter(([key]) => key !== "citationId"))),
  },
]