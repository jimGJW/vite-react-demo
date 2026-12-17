# mobile-old 知识库问答知识点整理

<!-- doc-time-meta -->
> 🕐 生成时间：2026-11-19 ｜ 最后升级修改：2026-12-10

> 来源仓库：`<素材库路径>/mobile-old`
> 核对基线：`5e1bd4ba1`（2026-11-16，`fix: 引用列表始终显示片段数`）
> 整理日期：2026-11-16 · 落地位置：`backend/data/aiContent/kbQaData.js`（`/kb-qa` 知识点库）
> 知识点总数：**32 条**（首批 22 条 + 二次梳理新增 10 条）

---

## 0. 先澄清一个易踩空的点

`src/containers/zkb/` 里的 `zkb` 是**智康保备件订单**（`zkbSp` / `partOrder/handleLetter` / `queryPoHistory`），
全目录没有 `citation` / `references` / `stream` / `知识库问答` 相关实现 —— 名字像「知识库」，实际与本文无关。
真正承载知识库问答经验的是：

| 位置 | 作用 |
| --- | --- |
| `docs/ai-assistant/knowledge-citations.md` | 引用链路的权威说明（202 行），本文主线 |
| `src/containers/chatbot/common/citations.js` | 角标 / 归组 / 标题兜底的纯函数（343 行） |
| `src/containers/chatbot/common/Message.js` + `index.less` | 来源面板、抽屉、角标渲染与样式 |
| `src/ai-assistant/sample-stream.js` | `/chat/stream` 的 SSE 字节解析与累积规则 |
| `src/ai-assistant/session-store.js` | TTL / 主人 / 出生标记 / 空闲分段缓存 |
| `docs/plans/2026-10-20-ai-assistant-generation-to-chat-stream.md` | 帧序列、done 三形状与延迟预算 |

`docs/ai-assistant/PROJECT-CONTEXT.md` 是旧版语音助手（WebSocket ASR + 工具），不属于知识库问答主线，只借鉴了「错误码必须映射」这一条工程经验。

---

## 1. 端到端链路（一句话版）

```text
WeKnora search_knowledge（平铺 chunk）
 → apm-agent 转成 KnowledgeReference（每 chunk 一条）
 → 本轮 REPS_CACHE + ReferenceRelevanceFilter 二次过滤
 → SSE done 帧下发 references[]
 → 前端 buildCitationIndex() 按下标编号
 → annotateCitations() 关键词猜落点，追加 [n](#hc-cite-n)
 → Message.js 渲染 <sup class="cite-chip">#n</sup>
 → 来源面板按文档归组，点标题看全部 chunk，点章节行只看该 ref
```

服务端 prompt 明确禁止回答里出现编号 / id / 片段序号（`agent-system-base.md:122-124`），
所以**正文里没有服务端锚点**，角标落点是前端猜出来的 —— 这是后面大多数坑的根因。

---

## 2. 32 条知识点总表

分类沿用项目 `kbQaData.js` 的三分法：`protocol` 协议 / `frontend` 前端渲染 / `engineering` 工程治理。
「新增」列指 11/16 二次梳理时才补入的 10 条。

| # | id | 分类 | 知识点 | 旧仓库依据 | 新增 |
| --- | --- | --- | --- | --- | --- |
| 1 | `sse-cross-chunk` | protocol | SSE 解析的三个漂移点 | `sample-stream.js:80-116` | |
| 2 | `thinking-content-invariant` | protocol | thinking 追加 / content 覆盖 | `sample-stream.js:123-146` | |
| 3 | `references-done-only` | protocol | 引用只在 done 帧到 | `acctChatbotDrawer.js:2568,2658` | |
| 4 | `safeid-session` | protocol | 前端自持 sessionId | `sample-stream.js:25-29,148-151` | |
| 5 | `citation-numbering` | frontend | 三处共用一个引用编号 | `citations.js:41-49,204-240` | |
| 6 | `kb-tag-vs-keyword` | frontend | 双通道角标落点 | `citations.js:90-109,256-303` | |
| 7 | `hash-cite-link` | frontend | 角标用 hash 链接 | `Message.js:350-383` | |
| 8 | `chunk-title-fallback` | frontend | 片段行标题兜底 | `citations.js:164-202` | |
| 9 | `br-normalize` | frontend | `<br>` 按行归一化 | `citations.js:242-254` | |
| 10 | `referrer-hotlink` | frontend | 手册插图防盗链 | `Message.js:392-406` | |
| 11 | `stopwords-match` | frontend | 关键词抽取与命中阈值 | `citations.js:115-145,296` | |
| 12 | `shallow-paint` | engineering | 每帧只浅拷贝当前轮 | `acctChatbotDrawer.js:2552-2615` | |
| 13 | `error-frame-scope` | engineering | frameMessage 的作用域 | `sample-stream.js:49-73` | |
| 14 | `cache-ttl-owner` | engineering | 缓存 TTL 与主人判据 | `session-store.js:38-46,182-226` | |
| 15 | `born-sid-binding` | engineering | 出生标记绑定 sessionId | `session-store.js:124-148` | |
| 16 | `idle-rotate` | engineering | 空闲分段 | `session-store.js:103-118` | |
| 17 | `digest-no-llm` | engineering | 一页纸摘要不过 LLM | `session-store.js:356-479` | |
| 18 | `usage-partial` | engineering | token 两套都攒 | `acctChatbotDrawer.js:2563-2575` | |
| 19 | `locator-derivation` | protocol | locator 先原样后推导 | `knowledge-citations.md:64-95` | |
| 20 | `citation-limits` | frontend | 猜角标的三条边界 | `knowledge-citations.md:113-155` | |
| 21 | `reference-history` | engineering | 实时与历史引用不对称 | `knowledge-citations.md:157-169` | |
| 22 | `ref-count-always` | frontend | 来源标题片段数始终可见 | `Message.js:469` / `index.less:406`（`5e1bd4ba`） | |
| 23 | `timeout-abort-no-retry` | engineering | 超时抛 AbortError 防重试 | `fetch-timeout.js`（`65c3623ca`） | ✅ |
| 24 | `ask-user-wait-state` | frontend | 追问等待态不是历史动作 | `agent-steps.js:215-229`（`bddf44628`） | ✅ |
| 25 | `drawer-two-modes` | frontend | 来源抽屉两种模式与稳定 key | `Message.js:301-335,654-728` | ✅ |
| 26 | `drawer-content-fallback` | frontend | 抽屉正文三级回退 | `Message.js:709-725` | ✅ |
| 27 | `relevance-filter` | engineering | 服务端二次过滤引用 | `knowledge-citations.md:154-156` | ✅ |
| 28 | `locator-dedup-key` | protocol | locator 去重键含 quote | `citations.js:148-162` | ✅ |
| 29 | `early-finish` | engineering | 工具产出即终局 | `early-finish.js:1-44` | ✅ |
| 30 | `table-node-prop` | frontend | 表格横滑与 node prop | `Message.js:337-349` | ✅ |
| 31 | `done-provenance` | protocol | done 三种 provenance 形状 | 方案文档 §2.8 `223-235` | ✅ |
| 32 | `frame-sequence` | protocol | 真实帧序与收尾判据 | 方案文档 §2.4/§4 `110-113,274` | ✅ |

---

## 3. 按主题详解（只写结论与坑，完整字段见知识点库）

### 3.1 数据模型与引用链路

- **一条 hit 就是一个 chunk**，不是一篇文章；同一文档返回多条很正常（`match_count=5` 之外还有同文档扩展片段）。字段有 `knowledge_id / knowledge_title / content / match_snippet / chunk_id / chunk_index / document_url / source_locators / image_urls`。
- `source_locators` 是 **chunk 级数组**，0 / 1 / 多条都可能，数组内不会混入别的文档；WeKnora 不提供 locator 序号，也不提供 `1.1 / 1.2` 这种层级编号，章节只有标题文本。
- 实测 **32/32 条旧片段 `source_locators` 全空**，所以页面看到的「章节」大多是 `locatorsOf()` 从 `match_snippet` 锚点之前的 Markdown 标题推导出来的（`A › B › C`），页码从印刷页脚（`2-1`）反推 —— 不是手册真实章节号。
- `ReferenceRelevanceFilter` 会按回答内容二次过滤：命中某文档强标识时可能只留该文档引用，**来源数少于原始命中数不是前端丢数据**。

### 3.2 帧契约

- 手写 SSE 三处漂移：`event:` 与 `data:` 跨 chunk；多行 `data:` 用 `\n` 相连（实测一帧 10 行、5 行空）；`agent / tool_call / content` 是纯文本不能 `JSON.parse`，空 `data` 只有 `done` 例外。
- `thinking` 是服务端脱敏切好的增量，直接 `text += data`；`content` 是整段权威文本，用 `startsWith` 取增量、重复帧吐空串，并解开拒答轮 `{"text":"…"}` 包裹。
- 实测帧序：`step(plan) → agent → tool_call×2 → thinking×N → step(llm) → step(answer) → content → done`，中间夹 `:ping`。**收尾看 done 或自然结束，`finish_reason` 是死代码。**
- `done` 有三形状：常规（含 token / elapsed / sessionId）、`provenance:"CLARIFY"`（只带 sessionId）、`provenance:"REFUSE:…"`（无 sessionId，正文包 JSON）。
- 错误帧两种形态：`{"code":4000|4290|5030|1001|1003,"message"}` 或纯文本；`4290` 是排队 30s 超时（不是并发即拒），`1001/1003` 是身份失效。

### 3.3 角标编号与落点

- **编号三处同源**：`citationNumber(ref, index)` 优先 `citationId`（`S8 → 8`），否则 `index + 1`；正文 `#n`、来源面板行、抽屉定位必须同号。
- 双通道：新后端精确标签 `<kb citation_id="S8" doc chunk_id kb_id />` 走 `buildCiteLookup()` 的 byId / byChunk / byDoc / byKb 四张 Map；老历史正文没标签，走关键词打分。
- 关键词阈值：`bestScore >= 2 || bestScore / best.keywords.length >= 0.3`；停用词与单字过滤，`matchSnippet + content` 关键词并集；代码块、表格、短于 5 字的段落跳过。
- **固有限制**：`MAX_CITES = 3`，一个段落只挂得分最高的一个 cite，模板化警告 / 页眉页脚容易误命中；多来源支撑的段落会丢其他来源。
- 根治方案（旧仓库给的路径）：检索结果按 `R1..Rn` 结构化注入 prompt → 模型输出 `[[ref:12]]` → 后端校验锚点合法 → 前端按 `chunkId` 定位，不再猜文本相似度。

### 3.4 来源面板与抽屉

- 点章节行 / 正文角标 → `mode:"section"`（只看该 ref）；点文档标题 → `mode:"doc"`（该文档本轮全部 chunk）。
- 文档抽屉**不是整本 PDF**，后端没有全文预览地址；只显示本轮检索命中的片段，未命中章节在 `references` 里根本不存在。
- 抽屉正文三级回退：`content → matchSnippet → 占位文案`；`citeChunks` 不能按 content 过滤，空正文也占一行，否则用户以为引用丢了。
- 列表 key 用 `${row.n}-${i}`，**不要用 chunkId**（旧库有重复 / 空 chunkId）。
- 无 locator 时 `chunkTitle()` 跳过纯图片行，优先取 Markdown 标题，否则去掉图片 / URL / HTML 后取首行，48 字截断；`<br>` 在表格单元格内换空格、普通段落换空行。
- 角标样式曾因 `margin-left:-10px / top:-5px` 压字，改为 `margin-left:2px + vertical-align:0.35em`；`role="button"` + `tabIndex=0` + Enter/Space 全键盘可达；插图 `referrerPolicy="no-referrer"`。

### 3.5 历史、分享与缓存

- `ua-` 时间线把 `done.references` 挂到 `conversation[1]`，整轮 payload 存 `ua_turns`，恢复时原样铺回 → 有角标。
- apm-agent 的 `detailList` 只回 `type/message/messageState`，**老历史 / 分享 / 续写轮没有角标**，前端补不出来，得接口 owner 在 `recordTurn` / `packageReturnData` 补 `references`。
- 缓存四件套：TTL 12h / 空闲 1h 分段 / owner 取稳定 uid（不是 token 串）/ 出生标记绑 sid；摘要 clip 问 120 字、答 220 字，不过 LLM。
- token 两套都攒：优先 `doneUsage`，否则 `stepUsage` 里 `phase==='llm'` 的部分数据并标 `partial:true`。

### 3.6 失败与延迟治理

- **超时抛 `AbortError` 而不是 `TimeoutError`**：后者会被请求库自动重试，用户点一次发多条；`LLM_TIMEOUT_MS=130000` 对齐服务端 120s 读超时，`consumeLlmTimeout()` 把超时与用户主动停止区分开。
- `ask_user` 的「等待回答」是等待态，用户回答后用 `isAskUserStep()` / `dropAskUserSteps()` 从步骤流移除，提问卡保留。
- `__AGENT_EARLY_DONE__` / `__AGENT_EARLY_DONE_SILENT__`：卡片 / 页面入口 / 转交类工具产出后由代码收尾，省一次 15–20s 的 done LLM；用 localStorage 灰度。

---

## 4. 最新提交 `5e1bd4ba` 专项

| 位置 | 修复前 | 修复后 |
| --- | --- | --- |
| `Message.js:472` | `group.rows.length > 1` 才显示「N 个片段」 | `> 0` —— 单片段也显示「1 个片段」 |
| `index.less` `.ref-doc-heading` | 无 `min-width` | `min-width: 0`，长名可收缩 |
| `.ref-doc-count` | 可被换行拆掉 | `flex: none` + `white-space: nowrap` |
| `.ref-doc-name` | 无 `flex` | `flex: 1` + `overflow-wrap: anywhere`，全名换行 |

为什么：长文档名会把计数挤出可视区；单片段不显示计数会被误读成「列表坏了」。
本项目已在 `KnowledgeQA.scss` 的 `-title / -name / -count` 三处沿用同一套修复，并由 `kb-qa.test.mjs` 钉死。

**该提交没有解决、仍然存在的坑**：

1. 同一文档下编号不连续（`#1` / `#11`）是严格对应 ref 的设计取舍，但用户常当成错号。
2. `locators` 全空的旧文档只能靠 `chunkTitle` 猜标题，可能不是真实章节名。
3. 猜角标三大边界照旧：`MAX_CITES = 3`、一段只挂一个来源、模板化警告 / 页眉页脚误命中。
4. 老历史 / 分享 / 续写轮恢复后仍无角标（依赖 apm-agent 接口契约）。
5. `<br>`、图片型 chunk、重复 / 空 chunkId 全是兜底，不是根治。

---

## 5. 在项目里的落地状态

| 项 | 位置 | 状态 |
| --- | --- | --- |
| 32 条知识点（双语 + 出处） | `backend/data/aiContent/kbQaData.js` | 已上线，`/kb-qa` 知识点页签从目录接口读取 |
| 3 份设备手册 / 4 条回答脚本 | `backend/data/aiContent/kbMockContent.js` | 已从组件迁到后端，经 `GET /api/catalog` 下发 |
| 引用角标纯函数管线 | `src/components/KnowledgeQA/citations.js` | 已移植，`kb-qa.test.mjs` 覆盖阈值、归组、去重键等 |
| SSE 解析 / 累积 | `src/components/KnowledgeQA/sse.js` | 已移植，跨 chunk / 多行 data / 重复帧均有单测 |
| 会话缓存 | `src/components/KnowledgeQA/sessionCache.js` | 已移植 TTL / 主人 / 出生标记 / 空闲分段 / 摘要 |
| 最新样式修复 | `src/components/KnowledgeQA/KnowledgeQA.scss` | 已对齐 `5e1bd4ba` |

文档索引：`docs/FEATURES.md`（全功能权威）、`docs/AG-UI-A2UI-LAYERS.md`（前后端分层）、本文档（旧仓库知识点专项）。

---

## 6. Console 运行步骤追踪（可观测性）

知识库问答的运行链路已接入浏览器 Console：`/kb-qa` 提问后打开 DevTools，可见 `[kb-qa]/round NN` 前缀的连续步骤。
一轮问答共用一个自增序号，前端组件与 mock 后端**共用同一个 tracer**，因此服务端检索与前端帧处理在同一条序列里；真实后端 `createKbHttpApi` 也能收到 `trace` 参数（当前未打点，只保留适配口）。

一次「输液泵阻塞报警怎么处理？」的真实输出（节选，序号连续到 27）：

```
[kb-qa]/round 01 用户提问                 { seq: 1, sessionId: '4ae76ceb-…', chars: 12 }
[kb-qa]/round 02 启动流式请求             { adapter: 'mock-sse' }
[kb-qa]/round 03 服务端：检索脚本匹配     { pattern: '阻塞|报警|occlusion|alarm', flags: 'i', scripts: 4 }
[kb-qa]/round 04 服务端：生成帧序列       { frames: 17, sseBytes: 2515, chunks: 148, events: Array(5) }
[kb-qa]/round 05 服务端：首字节 chunk     { bytes: 17 }
[kb-qa]/round 06 收到帧                   { type: 'step', chars: 30 }
[kb-qa]/round 07 收到帧                   { type: 'tool_call', chars: 16 }
[kb-qa]/round 08 收到帧                   { type: 'step', chars: 30 }
[kb-qa]/round 09..16 收到帧               { type: 'thinking', chars: 23 } ×8
[kb-qa]/round 17 收到帧                   { type: 'content', chars: 238 }
[kb-qa]/round 18 收到帧                   { type: 'content', chars: 297 }
[kb-qa]/round 19 收到帧                   { type: 'content', chars: 297 }   ← 重复帧，accumulator 应判 0 增量
[kb-qa]/round 20..21 收到帧               { type: 'step', chars: 66 / 32 }
[kb-qa]/round 22 服务端：末字节 chunk     { chunk: 148 }
[kb-qa]/round 23 收到帧                   { type: 'done', chars: 868 }
[kb-qa]/round 24 done 帧：引用到齐        { refs: 2, followUps: 2, groups: 1 }
[kb-qa]/round 25 服务端：SSE 流结束       { kind: 'ok' }
[kb-qa]/round 26 回合完成                 { seq: 1, chars: 297, steps: 5, elapsedMs: 4064 }
[kb-qa]/round 27 缓存落盘                 { rounds: 1, key: 'kbqa-lab-session' }
```

这份日志直接印证旧仓库整理出的三条经验：
- **帧序按帧名分发**：第一帧是 `step` 而不是 `agent`，`thinking` 增量与 `content` 累积分开；
- **content 重复帧**：第 17/18/19 帧分别是 80% / 全文 / 全文，`contentAccumulator()` 必须去重；
- **引用只在 done 帧到齐**：第 23 帧收到 `done`，第 24 帧才出现角标与来源分组，不能边流边算引用。

边界与开关：
- `src/components/KnowledgeQA/trace.js` 的 `KB_TRACE_STEPS` 是步骤名唯一真源，新增步骤先加表再打点；
- 只打摘要（长度 / 条数 / 帧名），**不打正文与引用原文**；node 单测 / SSR 无 `window`，自动静默；
- 浏览器里执行 `window.__KB_TRACE__ = false` 可关闭，改回 `true` 或删掉即恢复；
- 点「停止」会额外打一条 `用户点击停止`，点「新建对话」用 `/new` 标签单独计数。
