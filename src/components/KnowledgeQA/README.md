# KnowledgeQA · 知识库问答组件

<!-- doc-time-meta -->
> 🕐 生成时间：2026-11-19 ｜ 最后升级修改：2026-11-19

从 `mobile-old`（apm-agent `/chat/stream` 链路）提炼的可复用知识库问答组件：
SSE 流式问答 + 引用角标溯源 + 会话缓存。零第三方依赖（纯函数层），UI 层只依赖
antd / react-markdown 与本项目已有的 `ThinkingStrip`、`useAutoScroll`。

演示页：`/kb-qa`（AI Agent 实验场菜单下），源码见 `src/pages/KbQaLab/`。

## 模块结构

| 文件 | 职责 | 依赖 |
| --- | --- | --- |
| `sse.js` | SSE 传输层：`readSse` 解析、`contentAccumulator` 累积去重、`parseError`、`createKbHttpApi` 真实后端适配器 | 无 |
| `citations.js` | 引用管线：`buildCitationIndex` → `annotateCitations` → `groupReferences`，角标写成 `[n](#hc-cite-n)` hash 链接 | 无 |
| `sessionCache.js` | 会话缓存实例工厂：TTL / 主人判据 / 出生标记 / 空闲分段 / 代码拼摘要 | 无（storage 可注入） |
| `mockKbBackend.js` | 本地模拟后端：生成**真实 SSE 字节流**（17 字符小 chunk + 多行 data），与 http 适配器同签名 | `sse.js` |
| `KnowledgeQA.jsx` | 完整容器组件：流式状态机、引用渲染、来源面板、片段预览、缓存恢复 | antd / react-markdown |
| `trace.js` | 运行步骤 console 追踪器：一轮共用一个自增序号，浏览器外自动静默 | 无 |
| `KnowledgeQA.scss` | `kqa-*` 样式，走项目 `--c-*` 主题变量 | — |

## 快速接入

```jsx
import { KnowledgeQA, createKbMockApi, createKbHttpApi } from '@components/KnowledgeQA'

// 离线演示 / 联调前占位
const api = createKbMockApi({ chunkDelayMs: 24, docs, scripts }) // docs/scripts 来自 GET /api/catalog

// 真实后端（与 mock 同签名，可无缝替换）
const api = createKbHttpApi({
  url: '/apm-agent/chat/stream',
  getToken: () => localStorage.getItem('access_token') || '',
})

<KnowledgeQA
  api={api}
  title="设备手册知识库"
  subtitle="RAG · SSE 流式 · 引用溯源"
  height={680}
  recommend={['输液泵阻塞报警怎么处理？']}
  cacheKey="my-kb-session"        // 传 null 关闭缓存
  getOwner={() => user?.uid}      // 稳定 uid，勿用 token 串
/>
```

### Props

| Prop | 类型 | 说明 |
| --- | --- | --- |
| `api` | `{ streamChat({ message, sessionId, signal, onFrame }) }` | 后端适配器，mock / http 同签名 |
| `title` / `subtitle` | `string` | 头部标题 / 副标题 |
| `height` | `number` | 组件高度（默认 620） |
| `recommend` | `string[]` | 空态推荐问题 |
| `cacheKey` | `string \| null` | localStorage 键；null 关闭会话缓存 |
| `getOwner` | `() => string \| null` | 用户指纹（uid）；换人整份丢缓存 |

## 帧协议（按帧名分发，不按位置）

| 帧 | 数据形状 | 前端处置 |
| --- | --- | --- |
| `thinking` | 脱敏增量纯文本 | 直接追加到思考区 |
| `content` | 整段累积纯文本 | 经 `contentAccumulator` 去重后**覆盖**（直接追加会把答案重打 N 遍） |
| `step` | `{ name, phase, inputTokens?, outputTokens? }` JSON | 步骤条；只有 `phase==='llm'` 计 token |
| `tool_call` | 工具名纯文本（如 `knowledge_search`） | 本地化标签 |
| `done` | `{ inputTokens, outputTokens, references, followUps? }` | **引用只在这一帧到**；收尾 |
| `error` | `{ code, message }` JSON 或纯文本 | 1001/1003 → 请重新登录；其余稍后重试 |

解析三处易漂细节（`sse.js` 已固化）：
1. `event:` 与 `data:` 可能被网络切成两个 chunk，`eventType` 必须跨 chunk 保留；
2. 多行 data 按 SSE 规范以 `\n` 连接（含空 `data:` 行）；`data:` 后不留空格；
3. `content`/`tool_call` 的 data 是纯文本不是 JSON，不能无脑 `JSON.parse`。

## 引用管线

```
references(done 帧) ──► buildCitationIndex ──► annotateCitations(正文) ──► react-markdown
                                              │                            a[href^=#hc-cite-] → sup 角标
                                              └─ groupReferences ──► 来源面板（按文档归组）
```

- 新后端口径：正文自带 `<kb citation_id="S8" doc chunk_id kb_id/>`，按 id→chunk→doc→kb 兜底查找；
- 老历史口径：无标签，`matchSnippet`/`content` 抽关键词，段落命中 ≥2 个或 ≥30% 才落角标；
- 编号三处一致（角标 / 来源行 / href）：`citationId` S8→8，否则下标 +1；
- 一个答案最多 3 个角标；代码块 / 表格不标；流式半截标签先藏起来；
- 角标用 hash 链接而非自定义协议，不用关 react-markdown 的 `uriTransformer` 安全校验；
- 片段正文先过 `normalizeChunkMarkdown`：表格行内 `<br>` 换空格、普通段落换空行。

## 会话缓存四判据

1. **TTL**：落盘带 `savedAt`，超龄（默认 12h）即弃；
2. **主人**：换账号整份丢；判据用稳定 uid 而非 token 串（token 刷新会误清）；
3. **出生标记 born**：时间线换一份，`sessionId` 必换新——否则新时间线的序号会就地覆盖旧会话；
4. **空闲分段**：常开标签页没有 load() 可跑，提交时按「上次写入距今」判（默认 1h），超时整份重开。

摘要 `digest()` 由代码拼（问题 + 答案截断），不过 LLM 二次总结。配额满时丢最老一半再试。

## Console 运行步骤追踪

`/kb-qa` 提问后打开 DevTools → Console，能看到 `[kb-qa]/round NN` 前缀的完整链路：

```
01 用户提问                { seq, sessionId, chars }
02 启动流式请求            { adapter: mock-sse | http-sse }
03 服务端：检索脚本匹配    { pattern, flags, scripts }
04 服务端：生成帧序列      { frames, sseBytes, chunks, events }
05 服务端：首字节 chunk    { bytes }
06.. 收到帧                { type: step | tool_call | thinking | content | done, chars }
..   服务端：末字节 chunk  { chunk }
..   done 帧：引用到齐    { refs, followUps, groups }
..   服务端：SSE 流结束    { kind }
..   回合完成              { seq, chars, steps, elapsedMs }
..   缓存落盘              { rounds, key }
```

- 一轮共用一个自增 tracer，前端与 mock 后端序号连续；`stop` / `newChat` 也各打一条；
- 只打摘要（长度 / 条数 / 帧名），不打正文与引用原文；node 单测 / SSR 无 `window`，自动静默；
- 想关掉：DevTools 里执行 `window.__KB_TRACE__ = false`，重新设为 `true` 或删掉即恢复；
- 步骤名唯一真源是 `trace.js` 的 `KB_TRACE_STEPS`，新增步骤先加表再打点。

## 测试

```bash
npm test   # tests/unit/kb-qa.test.mjs：35 条，覆盖解析 / 引用 / 缓存 / mock 帧契约
```