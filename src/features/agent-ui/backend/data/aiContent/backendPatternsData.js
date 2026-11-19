/**
 * backend/data/aiContent/backendPatternsData.js · 前后端分离实现模式对照内容
 * ===============================================================
 * 六类「与 AI 有关」的实现范式，逐类下发：与现行 AG-UI/A2UI 的区别、
 * 优缺点、项目落地关键、疑难点、风险、可运行 demo 的脚本数据。
 *
 * 【为什么整套内容在后端】
 * 对照选型结论属于 CMS 内容：改一条优缺点、加一个疑难点，不应发前端版本。
 * 前端只拿到 JSON，用通用引擎（steps / fanin / stream / replay / merge / tree）
 * 把 demo 脚本演出来；demo 里没有任何业务关键词或数值常量。
 *
 * 【demo 的信任模型】
 * 与 A2UI 一致：下发的是「数据描述」，不是代码。六种 kind 是前端通用解释器，
 * 新增一种模式只要加数据，不需要写新的渲染分支（除非要加新的通用引擎）。
 *
 * 关联守卫：tests/unit/backend-patterns.test.mjs（模式数量 / 六维齐全 / 前端零业务）。
 */
import { FRAMEWORKS } from './agentLabData.js'
import { ORDER_DRAFT_DATASET, REVENUE_DATASET } from '../datasets.js'

const Z = (zh, en) => Object.freeze({ 'zh-CN': zh, en })

/** 六种范式。顺序即页面 tab 顺序，也是对照表的行顺序。 */
export const PATTERNS = Object.freeze([
  Object.freeze({
    id: 'typed-contract',
    name: Z('类型契约 + Codegen', 'Typed contract + Codegen'),
    origin: Z('tRPC / OpenAPI / GraphQL', 'tRPC / OpenAPI / GraphQL'),
    kind: Z('接口层范式', 'Interface-layer pattern'),
    tone: 'blue',
    deliver: Z('后端出 schema，前端编译期生成 client 类型', 'Backend publishes schema; client types generated at build time'),
    restore: Z('调用像本地函数，契约漂移在 tsc 阶段就炸', 'Calls look local; drift breaks tsc, not runtime'),
    diff: [
      Z('现行 catalog 是「运行时下发 + 边界守卫扫字符串」：字段改名要等 npm test 才发现。类型契约把这件事前移到编译期。', 'Today catalog is runtime-delivered and guarded by string scanning; a renamed field surfaces only in npm test. Typed contracts move that check to compile time.'),
      Z('AG-UI / A2UI 解决的是「Agent 产出怎么变成界面」；类型契约解决的是「前后端调用怎么不跑偏」——不在同一层，可以叠加。', 'AG-UI/A2UI solve how agent output becomes UI; typed contracts solve how calls stay in sync — different layers, composable.'),
      Z('不需要动现有归约器；只要把 catalog 与 /api/catalog 的形状抽成一份 schema，供两端生成代码。', 'No reducer changes: extract catalog and /api/catalog shapes into one schema and generate both sides.'),
    ],
    pros: [
      Z('契约漂移编译期暴露，不靠人记住同步', 'Drift fails at compile time, not in review'),
      Z('IDE 自动补全与重构安全', 'IDE completion and safe refactors'),
      Z('前后端共用一份 schema，文档不再手写', 'One schema for both sides; docs stop being hand-written'),
    ],
    cons: [
      Z('要引入 codegen 步骤，构建链变长', 'Adds a codegen step and lengthens the build'),
      Z('schema 版本与前端生成物必须同步发布', 'Schema version and generated client must ship together'),
      Z('对流式、增量补丁的表达力弱于事件协议', 'Weaker than event protocols for streams and incremental patches'),
    ],
    impl: [
      Z('把 catalog scope 结构抽成 .proto / OpenAPI / zod schema，作为唯一真源。', 'Extract catalog scope shapes into one .proto / OpenAPI / zod schema as the source of truth.'),
      Z('mock transport 与真 transport 共用生成的 client，删掉装配层即可切真后端。', 'Mock and real transports share the generated client; removing the bootstrap switches backend.'),
      Z('边界守卫从「静态扫字符串」升级为「类型检查 + 运行时 double check」两层。', 'Upgrade the boundary guard from static scanning to type checking plus a runtime double check.'),
    ],
    hard: [
      Z('AGUI_EVENT 是字符串联合类型，schema 里要建成 enum 而不是自由字符串。', 'AGUI_EVENT is a string union; model it as an enum, not free-form strings.'),
      Z('STATE_DELTA 是 RFC 6902 补丁数组，类型只能约束操作名，约束不了路径语义。', 'STATE_DELTA is an RFC 6902 patch array; types constrain op names, not path semantics.'),
    ],
    problems: [
      Z('生成物一旦被手改，下次 codegen 会静默覆盖——必须把生成目录设为只读并进 .gitignore。', 'Hand-edited generated files get silently overwritten; mark the output dir read-only and gitignore it.'),
      Z('多语种文案是运行时数据，不进类型契约，仍需 i18n 键对齐守卫。', 'Runtime locale text stays outside the contract and still needs key-alignment guards.'),
    ],
    decision: Z('适合接口稳定、多人协作、重构频繁的业务；不适合一次性 demo 或纯流式产物。', 'Fits stable, multi-team, refactor-heavy business code; not one-off demos or pure streaming output.'),
    demo: Object.freeze({
      kind: 'split',
      insight: Z('左边是现在的做法：字段靠约定，错了要等运行；右边是类型契约：改 schema 的那一刻编辑器就报红。', 'Left is today: fields by convention, errors at runtime. Right is a typed contract: the editor turns red the moment the schema changes.'),
      left: Object.freeze({
        title: Z('无契约 · 运行时才发现', 'No contract · fails at runtime'),
        tag: Z('现状', 'Current'),
        lines: Object.freeze([
          'GET /api/catalog',
          'const title = catalog.patterns[0].nam',
          '// undefined → 页面空白，测试里才发现',
          '// 改字段名：前端无感知',
        ]),
      }),
      right: Object.freeze({
        title: Z('有契约 · 编译期拦截', 'Typed · caught at build time'),
        tag: Z('类型契约', 'Typed'),
        lines: Object.freeze([
          'type Catalog = { patterns: Pattern[] }',
          'const title: string = catalog.patterns[0].name',
          '// 字段改名 → tsc error，构建直接失败',
          '// IDE 自动提示可用字段',
        ]),
      }),
    }),
  }),

  Object.freeze({
    id: 'bff',
    name: Z('BFF 聚合层', 'Backend For Frontend'),
    origin: Z('Backend For Frontend（微服务时代）', 'Backend For Frontend (microservice era)'),
    kind: Z('拓扑层范式', 'Topology pattern'),
    tone: 'purple',
    deliver: Z('一个页面专用响应，后端替前端扇入多个上游', 'One page-specific response; backend fans in multiple upstreams'),
    restore: Z('前端零拼装，拿到就是视图模型', 'Frontend does zero assembly; it receives a view model'),
    diff: [
      Z('现在的 catalog 已经是 BFF 雏形：六处页面统一从 /api/catalog 取各自 scope。差别在于它跑在浏览器进程内的 mock runtime 里，没有独立部署边界。', 'Today catalog is already a BFF in embryo: six pages read their scope from /api/catalog. The difference is that it runs inside the browser-process mock runtime with no separate deploy boundary.'),
      Z('AG-UI / A2UI 是消息形状；BFF 是「谁负责把数据拼成页面要的样子」。两者正交：BFF 可以产出 AG-UI 帧，也可以产出 A2UI 消息。', 'AG-UI/A2UI define message shapes; BFF decides who assembles data into the page view. They are orthogonal: a BFF can emit either.'),
      Z('你现在把五处 AI 内容收进 backend/data/aiContent/ 经统一 scope 下发——这正是 BFF 的「后端定制」思想，只差把它移出浏览器。', 'Collecting five AI content scopes under backend/data/aiContent is exactly the BFF idea, short of moving it out of the browser.'),
    ],
    pros: [
      Z('页面请求数从 N 降到 1，首屏注水更快', 'Page requests drop from N to 1; hydration gets faster'),
      Z('上游字段变动被挡在 BFF 内，前端不用跟着改', 'Upstream changes are absorbed by the BFF'),
      Z('权限、裁剪、聚合规则集中在后端，边界更清晰', 'Auth, trimming, and assembly stay on the backend'),
    ],
    cons: [
      Z('多一层要部署、要监控、要扩容', 'One more deploy, monitor, and scale target'),
      Z('BFF 自己容易变成新的大泥球', 'The BFF itself can become a new monolith'),
      Z('页面多时 scope 数量膨胀，治理成本高', 'Many pages mean many scopes and governance overhead'),
    ],
    impl: [
      Z('把 catalog.js 的 buildCatalogPayload 原样搬到独立 Node 服务，前端只留 client。', 'Move buildCatalogPayload into a standalone Node service; keep only the client in frontend.'),
      Z('按 scope 拆 endpoint：/api/catalog/:scope，页面只请求自己那一份。', 'Split by scope into /api/catalog/:scope so a page fetches only its own slice.'),
      Z('保留注水快照机制：真 BFF 返回的数据序列化进 HTML，首屏零请求。', 'Keep hydration: serialize the BFF payload into HTML for a zero-request first paint.'),
    ],
    hard: [
      Z('mock 与真 BFF 必须共用同一份契约，否则「删掉装配行」的承诺失效。', 'Mock and real BFF must share one contract, or the "delete one line" promise breaks.'),
      Z('scope 之间的公共数据（intents/endpoints/domains）要决定复制还是共享。', 'Decide whether cross-scope data (intents/endpoints/domains) is copied or shared.'),
    ],
    problems: [
      Z('BFF 里写 UI 文案等于把业务又塞回后端——文案应留在 content 层。', 'UI copy inside the BFF pushes business logic back to the backend; keep copy in the content layer.'),
      Z('扇出调用没有并发会叠加延迟，必须 Promise.all + 超时兜底。', 'Sequential fan-out multiplies latency; use Promise.all with timeouts.'),
    ],
    decision: Z('适合多上游、多端、首屏敏感的产品；单页 demo 直接用 catalog 更省事。', 'Fits multi-upstream, multi-client, latency-sensitive products; a single-page demo is simpler with direct catalog.'),
    demo: Object.freeze({
      kind: 'fanin',
      insight: Z('点击「扇入一次」：三个上游被后端并行取回，合并成一个页面响应；前端只发一个请求。', 'Click "Fan in": three upstreams are fetched in parallel and merged into one page response; the frontend sends a single request.'),
      upstreams: Object.freeze([
        Object.freeze({ name: 'agent-lab', fields: 9, note: Z('知识点 / 框架 / 规则', 'Knowledge / frameworks / rules') }),
        Object.freeze({ name: 'kb-qa', fields: 8, note: Z('文档 / 脚本 / 案例', 'Docs / scripts / cases') }),
        Object.freeze({ name: 'lexiang', fields: 3, note: Z('乐享知识库 5 篇', 'Five Lexiang docs') }),
      ]),
      result: Object.freeze({ name: '/api/catalog', fields: 20, note: Z('一次注水，六处页面各取所需', 'One hydration, six page scopes') }),
    }),
  }),

  Object.freeze({
    id: 'rsc',
    name: Z('RSC / Streaming UI', 'RSC / Streaming UI'),
    origin: Z('Vercel AI SDK streamUI / React Server Components', 'Vercel AI SDK streamUI / React Server Components'),
    kind: Z('渲染层范式', 'Rendering pattern'),
    tone: 'orange',
    deliver: Z('服务端直接产出组件或组件流，前端接收已渲染片段', 'Server emits components or component streams; client receives rendered fragments'),
    restore: Z('模型选组件、你写组件；组件代码不进浏览器包', 'Model picks components, you author them; component code stays out of the client bundle'),
    diff: [
      Z('A2UI 下发 JSON 描述、客户端按白名单映射原生组件；RSC 把「选组件」也放到服务端，下发的是渲染结果或组件引用。', 'A2UI sends JSON descriptions mapped by a client whitelist; RSC moves component selection server-side and sends rendered output or references.'),
      Z('AG-UI 的 TEXT_MESSAGE_CONTENT 逐 token 推文本；RSC 逐块推的是界面片段——流的东西从「字」变成「组件」。', 'AG-UI streams tokens via TEXT_MESSAGE_CONTENT; RSC streams UI fragments — the unit changes from text to component.'),
      Z('你现有的 ArtifactView / A2uiSurface 是客户端渲染器；RSC 范式要求把它们搬进服务端或在服务端预渲染。', 'Your ArtifactView and A2uiSurface are client renderers; RSC would move them server-side or pre-render there.'),
    ],
    pros: [
      Z('设计系统与 a11y 天然保住：组件是你写的', 'Design system and a11y survive: you author the components'),
      Z('前端包体积更小，首屏更快', 'Smaller client bundle and faster first paint'),
      Z('数据获取贴近组件，减少 waterfall', 'Data fetching sits next to the component, reducing waterfalls'),
    ],
    cons: [
      Z('需要 React Server Components 运行环境，不能纯静态托管', 'Needs an RSC runtime; cannot be purely static-hosted'),
      Z('调试链路长：服务端渲染错误在客户端只看到占位', 'Long debug loop: server render errors show as placeholders on the client'),
      Z('Vercel 2026 已把 AI SDK RSC 标为实验，推荐 AI SDK UI 的 UIMessage/tool parts', 'Vercel marked AI SDK RSC experimental in 2026 and recommends AI SDK UI UIMessage/tool parts'),
    ],
    impl: [
      Z('把通用视图（ArtifactView / DataTable）做成 Server Component，客户端只保留交互岛。', 'Turn generic views into Server Components and keep only interactive islands on the client.'),
      Z('流式 chunk 用 UIMessage 的 tool parts 承载，前端按 part.type 分发。', 'Carry streamed chunks in UIMessage tool parts and dispatch on part.type.'),
      Z('保留现有 SSR smoke：RSC 页面同样要在挂载前完成 bootstrapRuntime。', 'Keep SSR smoke: RSC pages also need bootstrapRuntime before mount.'),
    ],
    hard: [
      Z('HITL 中断需要客户端事件回写服务端，RSC 的单向流要补一条反向通道。', 'HITL interrupts need client-to-server writes, so the one-way RSC stream needs a reverse channel.'),
      Z('已有 mock runtime 在浏览器进程内，RSC 范式要求把它移到服务端——这是最大的改动。', 'The current mock runtime lives in the browser; RSC requires moving it server-side — the biggest change.'),
    ],
    problems: [
      Z('把业务判断写进 Server Component，等于换了个地方重复 contentType switch。', 'Business decisions inside Server Components just recreate a contentType switch elsewhere.'),
      Z('客户端交互状态与服务端渲染结果不同步时，会出现「刷新前后不一样」。', 'Out-of-sync client state and server output cause "different before and after refresh".'),
    ],
    decision: Z('适合已有 Next.js / RSC 运行时且组件库成熟的项目；纯 Vite SPA 不要硬上。', 'Fits projects already on Next.js/RSC with a mature component library; do not force it into a plain Vite SPA.'),
    demo: Object.freeze({
      kind: 'stream',
      insight: Z('点击播放：服务端按块推送界面片段，客户端边到边画；注意流里传的是「组件」而不是「数据」。', 'Press play: the server pushes UI fragments chunk by chunk and the client paints as they arrive — the stream carries components, not data.'),
      chunks: Object.freeze([
        Object.freeze({ kind: 'server', label: '① Server Component 读取目录', code: 'const catalog = await getCatalog()' }),
        Object.freeze({ kind: 'server', label: '② 服务端选定组件', code: '<PatternTable rows={catalog.patterns} />' }),
        Object.freeze({ kind: 'stream', label: '③ 流式下发渲染片段', code: '0:"<div class=…>"  ·  1:"<table…>"' }),
        Object.freeze({ kind: 'client', label: '④ 客户端只做交互水合', code: 'hydrateRoot(el, <Shell />)' }),
      ]),
    }),
  }),

  Object.freeze({
    id: 'event-sourcing',
    name: Z('事件溯源 / CQRS', 'Event Sourcing / CQRS'),
    origin: Z('Event Sourcing（DDD）', 'Event Sourcing (DDD)'),
    kind: Z('状态层范式', 'State pattern'),
    tone: 'green',
    deliver: Z('后端只追加事件，状态由事件日志重放出来', 'Backend appends events; state is replayed from the log'),
    restore: Z('前端归约器即投影器，可任意时间点回放', 'The frontend reducer is the projector; replay to any point in time'),
    diff: [
      Z('AG-UI 已经有事件流，但归约后状态随 run 结束就丢；事件溯源把事件日志当真源，state 只是可重建的投影。', 'AG-UI already has an event stream, but reduced state is discarded when the run ends; event sourcing treats the log as truth and state as a rebuildable projection.'),
      Z('你现在用 threadId/runId 做会话登记；事件溯源会再给每个 run 一个全局序号，支持断线按序号续传。', 'You already use threadId/runId for sessions; event sourcing adds a global sequence number for resume-after-disconnect.'),
      Z('STATE_SNAPSHOT 对应快照加速，STATE_DELTA 对应增量事件——现有协议已经是轻量事件溯源。', 'STATE_SNAPSHOT maps to snapshots and STATE_DELTA to incremental events — your protocol is already lightweight event sourcing.'),
    ],
    pros: [
      Z('任意时间点回放，调试「当时界面为什么那样」有据可查', 'Replay any moment; answer "why did the UI look like that" with evidence'),
      Z('断线重连按序号续，不重复不丢失', 'Resume by sequence number after disconnect, with no duplicates'),
      Z('一份事件可投影成多个视图（列表 / 图表 / 审计）', 'One event log can project into many views'),
    ],
    cons: [
      Z('事件结构一旦上线就难改，要设计版本迁移', 'Event schemas are hard to change once live; version migration is needed'),
      Z('存储与查询成本高于只存最新状态', 'Storage and query costs exceed storing only latest state'),
      Z('读写模型分离带来最终一致性心智负担', 'Read/write separation brings eventual-consistency overhead'),
    ],
    impl: [
      Z('给 AGUI_EVENT 事件加 seq 与 threadId，落库形成 append-only log。', 'Add seq and threadId to AGUI_EVENT and persist an append-only log.'),
      Z('applyAgUiEvent 已经是可重放投影器：输入相同序列，输出逐字相同。', 'applyAgUiEvent is already a replayable projector: same sequence in, identical state out.'),
      Z('用 STATE_SNAPSHOT 做定期快照，重放时从最近快照起步而非第 0 条。', 'Use STATE_SNAPSHOT for periodic snapshots; replay from the latest snapshot instead of event zero.'),
    ],
    hard: [
      Z('事件里不能放时间戳由前端生成——重放结果会随机器时间漂移。', 'Never let clients generate event timestamps; replay would drift with local clocks.'),
      Z('副作用（发邮件、扣款）不能在重放时重复执行，要隔离到 projector 之外。', 'Side effects must not re-run on replay; isolate them outside the projector.'),
    ],
    problems: [
      Z('CUSTOM 事件携带富内容产物，日志体积会膨胀，要设大小上限。', 'CUSTOM events carry rich artifacts and bloat the log; cap their size.'),
      Z('前端重放与后端重放若用两套归约器，结果必然分叉——必须共用同一份纯函数。', 'Two reducers for client and server replay will diverge; share one pure function.'),
    ],
    decision: Z('适合长时间任务、需要审计与断线续传的场景；一次性问答不值得引入。', 'Fits long-running jobs, audits, and resumable sessions; not worth it for one-shot Q&A.'),
    demo: Object.freeze({
      kind: 'replay',
      insight: Z('拖动进度条回放：状态不是被保存下来的，而是从第 0 条事件重新算出来的。', 'Drag the scrubber: state is not stored, it is recomputed from event zero.'),
      initial: Object.freeze({ status: 'idle', messages: 0, steps: 0 }),
      ops: Object.freeze([
        Object.freeze({ op: 'set', path: 'status', value: 'running', label: 'RUN_STARTED' }),
        Object.freeze({ op: 'set', path: 'steps', value: 1, label: 'STEP_STARTED' }),
        Object.freeze({ op: 'set', path: 'messages', value: 1, label: 'TEXT_MESSAGE_CONTENT' }),
        Object.freeze({ op: 'set', path: 'steps', value: 2, label: 'STEP_STARTED' }),
        Object.freeze({ op: 'set', path: 'status', value: 'done', label: 'RUN_FINISHED' }),
      ]),
    }),
  }),

  Object.freeze({
    id: 'crdt',
    name: Z('CRDT 协同状态', 'CRDT shared state'),
    origin: Z('Yjs / Automerge', 'Yjs / Automerge'),
    kind: Z('协同层范式', 'Collaboration pattern'),
    tone: 'cyan',
    deliver: Z('下发带版本向量或时间戳的操作，而非整份状态', 'Sends operations with version vectors or timestamps, not whole state'),
    restore: Z('各端按确定性规则合并，无需中心裁决', 'Each side merges by a deterministic rule, no central arbiter'),
    diff: [
      Z('AG-UI 的 STATE_DELTA 是单向补丁：后端改、前端收。CRDT 允许前端也改，并发冲突自动收敛。', 'AG-UI STATE_DELTA is a one-way patch: backend changes, frontend receives. CRDT lets both sides edit and converge.'),
      Z('你的 threadId 是后端权威；CRDT 更进一步——连「谁有权限写这份状态」也变成协商而非单点分配。', 'Your threadId is backend-authoritative; CRDT goes further by making write authority negotiated instead of centrally assigned.'),
      Z('A2UI 的动作回传是「名字 + 上下文」，服务端决定后果；CRDT 里动作直接改共享结构，后果由合并规则决定。', 'A2UI actions send name plus context and the server decides; CRDT actions mutate shared structure and merge rules decide.'),
    ],
    pros: [
      Z('离线可编辑，联网后自动合并', 'Offline editing with automatic merge on reconnect'),
      Z('无中心冲突裁决，弱网体验好', 'No central conflict resolver; good on weak networks'),
      Z('天然支持多人同时看同一个 Agent 产物', 'Naturally supports multiple people viewing one agent artifact'),
    ],
    cons: [
      Z('数据类型受限：计数器、寄存器、序列，复杂业务对象要拆字段', 'Limited data types: counters, registers, sequences; complex objects need splitting'),
      Z('元数据（版本向量）随协作者数量增长', 'Metadata grows with the number of collaborators'),
      Z('调试困难：同一操作顺序不同，中间态不同', 'Hard to debug: different orders yield different intermediate states'),
    ],
    impl: [
      Z('共享状态从 plain object 换成 Y.Map，字段级 LWW 是最小可行实现。', 'Replace plain shared objects with Y.Map; field-level LWW is the minimum viable version.'),
      Z('时钟由服务端分配（沿用 threadId 的权威策略），前端不许自己造版本。', 'Clocks come from the server, reusing the threadId authority rule; clients never invent versions.'),
      Z('保留 applyAgUiEvent 作为「最终一致后的一次投影」，与 CRDT 层分工。', 'Keep applyAgUiEvent as the post-convergence projector, separate from the CRDT layer.'),
    ],
    hard: [
      Z('HITL 审批是强一致语义，不能与 LWW 混用——审批必须走中心裁决。', 'HITL approval is strongly consistent and must not mix with LWW; keep it centrally arbitrated.'),
      Z('与现有 STATE_SNAPSHOT 双轨并存时，要决定哪份是真相。', 'When running alongside STATE_SNAPSHOT, decide which source is authoritative.'),
    ],
    problems: [
      Z('把金额、库存这类强一致数据塞进 CRDT，会出现「看起来对、算起来错」。', 'Putting money or inventory into CRDT yields states that look right but compute wrong.'),
      Z('前端自行生成时间戳会让合并结果不可复现，回放守卫直接失效。', 'Client-generated timestamps make merges irreproducible and break replay guards.'),
    ],
    decision: Z('适合多人协作编辑、离线优先的产物；审批、计费等强一致流程不要碰。', 'Fits collaborative editing and offline-first artifacts; keep approvals and billing away from it.'),
    demo: Object.freeze({
      kind: 'merge',
      insight: Z('两个副本并发改同一字段：点「应用下一条」按不同顺序合并，最终值收敛一致——这就是 CRDT 的确定性。', 'Two replicas edit one field: apply the next edit in different orders and the final value converges — that is CRDT determinism.'),
      key: 'status',
      fields: Object.freeze([
        Object.freeze({
          key: '状态',
          base: Object.freeze({ value: 'draft', ts: 0, site: 'server' }),
          edits: Object.freeze([
            Object.freeze({ site: 'client-A', value: 'approve', ts: 2 }),
            Object.freeze({ site: 'client-B', value: 'reject', ts: 1 }),
          ]),
        }),
      ]),
    }),
  }),

  Object.freeze({
    id: 'industrial-sdui',
    name: Z('工业 SDUI（服务端驱动 UI）', 'Industrial SDUI'),
    origin: Z('Airbnb Ghost Server / Shopify', 'Airbnb Ghost Server / Shopify'),
    kind: Z('内容层范式', 'Content pattern'),
    tone: 'gold',
    deliver: Z('服务端下发组件树描述 + 数据绑定', 'Server sends a component tree plus data bindings'),
    restore: Z('客户端白名单映射原生控件，零代码执行', 'Client maps a whitelist to native widgets, executing no code'),
    diff: [
      Z('A2UI 就是 SDUI 的 AI 版：把驱动源从「服务端规则引擎」换成「LLM」。你的 20 种原语白名单与 A2uiSurface switch 完全沿用工业 SDUI 的思路。', 'A2UI is SDUI with an LLM as the driver instead of a server rule engine. Your 20-primitive whitelist and A2uiSurface switch are straight from industrial SDUI.'),
      Z('工业版的 catalog 由人维护、版本受控；A2UI 的 catalog 要额外防模型幻觉字段，所以多了 filterProps 第二道防线。', 'Industrial catalogs are human-maintained and versioned; A2UI must also resist model hallucination, hence the second filterProps defense.'),
      Z('与 AG-UI 组合时，AG-UI 负责事件管道，SDUI/A2UI 负责界面描述——你的项目已经是这个组合。', 'Combined with AG-UI, the event protocol is the pipe and SDUI/A2UI is the UI description — your project already uses this pairing.'),
    ],
    pros: [
      Z('一次改服务端，Web / App / Desktop 同步生效', 'One server change propagates to web, app, and desktop'),
      Z('零代码过界：下发的是数据，注入面极小', 'No code crosses the boundary; the injection surface is tiny'),
      Z('原生渲染，体验与设计系统一致', 'Native rendering keeps UX and design system consistent'),
    ],
    cons: [
      Z('白名单 catalog 要先设计好，新增组件要前后端同步', 'The whitelist must be designed up front; new components need both sides'),
      Z('复杂交互要定义 action 协议，比本地组件繁琐', 'Complex interactions need an action protocol, heavier than local components'),
      Z('渲染器要做多端实现，维护成本按端数增长', 'Renderers must be implemented per platform; cost grows with platform count'),
    ],
    impl: [
      Z('a2uiCatalog.js 是白名单唯一真源，a2uiMessages.js 做归约，A2uiSurface.jsx 做渲染——三层不能合并。', 'a2uiCatalog is the sole whitelist source, a2uiMessages reduces, A2uiSurface renders — keep the three layers separate.'),
      Z('组件类型与 props 一一对应：catalog 里加一条，switch 里就要有分支，单测双向钉死。', 'Types and props correspond one-to-one; adding a catalog entry requires a switch branch, pinned by two-way tests.'),
      Z('动作只回传名字与上下文，业务后果仍在后端决定。', 'Actions carry only name and context; business consequences stay on the backend.'),
    ],
    hard: [
      Z('递归自引用炸弹：A 引用 B、B 又引用 A，要靠 MAX_DEPTH 截断。', 'Recursive self-reference bombs need MAX_DEPTH to cut off.'),
      Z('图片 URL 必须过 isSafeUrl，否则 javascript: 伪协议直接进 img。', 'Image URLs must pass isSafeUrl or a javascript: URL lands in img.'),
    ],
    problems: [
      Z('catalog 与 switch 不同步时界面会静默少一块——必须降级成可见提示，不能 return null。', 'Out-of-sync catalog and switch silently drop UI; degrade to a visible hint instead of return null.'),
      Z('把业务数值写进组件描述，等于把规则下发到浏览器——描述里只放展示数据。', 'Business numbers in descriptors push rules into the browser; descriptors should carry display data only.'),
    ],
    decision: Z('适合多端一致、强安全、需要模型动态生成界面的场景；简单页面直接用本地组件更省事。', 'Fits cross-platform consistency, strong security, and model-generated UIs; simple pages are cheaper as local components.'),
    demo: Object.freeze({
      kind: 'tree',
      insight: Z('服务端下发的只是组件描述：白名单内的类型映射成原生控件，白名单外的一律降级拦截。', 'The server sends only descriptions: whitelisted types map to native widgets, anything else is degraded and blocked.'),
      root: Object.freeze({
        type: 'card',
        title: Z('服务端下发的界面树', 'Server-authored UI tree'),
        children: Object.freeze([
          Object.freeze({ type: 'stat', label: Z('白名单原语', 'Whitelisted primitives'), value: '20' }),
          Object.freeze({ type: 'tags', label: Z('允许的组件', 'Allowed components'), items: Object.freeze(['Text', 'Card', 'DataTable', 'Chart']) }),
          Object.freeze({ type: 'text', value: Z('onClick 只回传 action.name + context，不回传整棵树。', 'onClick sends action.name + context, never the whole tree.') }),
          Object.freeze({ type: 'script', value: Z('<script>alert(1)</script>', '<script>alert(1)</script>') }),
        ]),
      }),
    }),
  }),
])

/* ————————————————— 输入 → 回答：五个实战案例的公共素材 —————————————————
 * 与 agui/a2ui 案例库同一批业务：咖啡点单（下单服务草稿）、渠道报表、
 * 差旅报销、库存看板、退款审核。数字全部来自 data/datasets.js，不另抄副本。 */
const ORDER = ORDER_DRAFT_DATASET
const ORDER_TAGS = Object.freeze([ORDER.size, ORDER.sweetness, ORDER.cup])
const ORDER_TEXT = `下单草稿 ${ORDER.id}：${ORDER.item} · ${ORDER.size} · ${ORDER.sweetness} · ${ORDER.cup} · ¥${ORDER.price} · 预计 ${ORDER.etaMinutes} 分钟`

const revNow = REVENUE_DATASET.series[0].data.reduce((a, b) => a + b, 0)
const revPrev = REVENUE_DATASET.series[1].data.reduce((a, b) => a + b, 0)
const revDelta = Math.round(((revNow - revPrev) / revPrev) * 1000) / 10
const money = (n) => `¥${(Math.round(n * 10) / 10).toFixed(1)}`
const REPORT_TEXT = `渠道营收（${REVENUE_DATASET.range}）：合计 ${money(revNow)}，环比 ${revDelta >= 0 ? '+' : ''}${revDelta}%；${REVENUE_DATASET.categories[0]} ${money(REVENUE_DATASET.series[0].data[0])} 领跑，${REVENUE_DATASET.categories[3]} ${money(REVENUE_DATASET.series[0].data[3])} 待提振。`

/** 五条案例的触发词（正则）与一句话回答——所有范式共用，形状各异 */
const ASK_RULES_SOURCE = Object.freeze([
  Object.freeze({ key: 'order', pattern: '拿铁|点单|咖啡|下单|外带|少糖|三分糖' }),
  Object.freeze({ key: 'expense', pattern: '报销|差旅|发票' }),
  Object.freeze({ key: 'report', pattern: '报表|营收|销售|环比|渠道' }),
  Object.freeze({ key: 'inventory', pattern: '库存|断货|华东仓' }),
  Object.freeze({ key: 'refund', pattern: '退款|风控|预警|审核' }),
])

/** 每范式一套 ask 控制台：placeholder / 示例句 / 命中规则 → 范式形状的回答载荷 */
export const PATTERN_ASK = Object.freeze({
  'typed-contract': Object.freeze({
    placeholder: '试试：来杯燕麦拿铁 / 报销单 / 渠道报表',
    examples: Object.freeze(['来杯燕麦拿铁', '帮我填一张报销单', '看下渠道营收报表', '华东仓库存', '退款审核']),
    rules: Object.freeze(ASK_RULES_SOURCE.map((r) => Object.freeze({
      pattern: r.pattern,
      flags: '',
      answer: Object.freeze({
        payload: JSON.stringify({
          order: { id: 2048, name: ORDER.item, tags: ORDER_TAGS },
          expense: { id: 7, name: '差旅报销单', tags: ['杭州', '交通', '住宿'] },
          report: { id: 1, name: '渠道营收报表', tags: ['周报', `环比 ${revDelta >= 0 ? '+' : ''}${revDelta}%`] },
          inventory: { id: 5, name: '库存健康看板', tags: ['华东仓', '2 个 SKU 预警'] },
          refund: { id: 9, name: '退款审核台', tags: ['待审 1 单', 'SLA 48h'] },
        }[r.key], null, 2),
        note: {
          order: '载荷通过契约校验；价格与 ETA 是 number 字段，由下单服务补齐，不进请求体。',
          expense: '报销单走同一份契约：科目只能落在 tags 里，改字段名会编译失败。',
          report: '报表名与口径是 string / string[]；数字留在服务端，不进契约载荷。',
          inventory: '看板查询载荷同样过类型检查，多余字段直接被 TS2353 拦下。',
          refund: '审核台载荷复用同一 schema，前后端各编译一次即可对齐。',
        }[r.key],
      }),
    }))),
  }),

  bff: Object.freeze({
    placeholder: '试试：来杯燕麦拿铁 / 渠道营收报表',
    examples: Object.freeze(['来杯燕麦拿铁', '看下渠道营收报表', '华东仓库存', '退款审核']),
    rules: Object.freeze(ASK_RULES_SOURCE.map((r) => Object.freeze({
      pattern: r.pattern,
      flags: '',
      answer: Object.freeze({
        upstreams: {
          order: [
            { name: 'menu-svc', latency: 180, fields: ['item', 'size', 'sweetness'] },
            { name: 'store-svc', latency: 260, fields: ['cup', 'etaMinutes'] },
            { name: 'pay-svc', latency: 140, fields: ['price'] },
          ],
          expense: [
            { name: 'trip-svc', latency: 200, fields: ['行程'] },
            { name: 'invoice-svc', latency: 300, fields: ['发票'] },
            { name: 'policy-svc', latency: 160, fields: ['标准'] },
          ],
          report: [
            { name: 'metrics-svc', latency: 320, fields: ['本月', '上月'] },
            { name: 'dims-svc', latency: 240, fields: ['categories'] },
            { name: 'calc-svc', latency: 200, fields: ['合计', '环比'] },
          ],
          inventory: [
            { name: 'stock-svc', latency: 280, fields: ['在库'] },
            { name: 'forecast-svc', latency: 340, fields: ['消耗预测'] },
            { name: 'alarm-svc', latency: 150, fields: ['预警'] },
          ],
          refund: [
            { name: 'ticket-svc', latency: 220, fields: ['工单'] },
            { name: 'evidence-svc', latency: 260, fields: ['凭证'] },
            { name: 'sla-svc', latency: 180, fields: ['时效'] },
          ],
        }[r.key].map((u) => Object.freeze(u)),
        merged: {
          order: ORDER_TEXT,
          expense: '报销单已拼装：杭州行程 + 发票 2 张 + 差标校验通过，可提交审批。',
          report: REPORT_TEXT,
          inventory: '华东仓看板就绪：2 个 SKU 预计三天内断货，建议补货 240 件。',
          refund: '退款审核台就绪：1 单待审，凭证齐全，SLA 剩 40 小时。',
        }[r.key],
        note: {
          order: '前端只发一个请求：BFF 并行取菜单 / 门店 / 支付三个上游再拼装。',
          expense: '行程、发票、差标三个系统的字段被 BFF 挡在后端，前端拿到即视图模型。',
          report: '报表数字全部由上游算好，BFF 只做拼装，不做业务计算。',
          inventory: '三个上游的延迟被 Promise.all 吸收，总耗时只看最慢那个。',
          refund: '工单 / 凭证 / SLA 一次取齐，前端零拼装。',
        }[r.key],
      }),
    }))),
  }),

  rsc: Object.freeze({
    placeholder: '试试：来杯燕麦拿铁 / 渠道营收报表',
    examples: Object.freeze(['来杯燕麦拿铁', '看下渠道营收报表', '退款审核']),
    rules: Object.freeze(ASK_RULES_SOURCE.map((r) => Object.freeze({
      pattern: r.pattern,
      flags: '',
      answer: Object.freeze({
        fragments: {
          order: [
            { label: '服务端骨架', markup: '<div class="order-card">······</div>' },
            { label: '订单摘要（服务组件）', markup: `<p>${ORDER.item} · ${ORDER.size} · ${ORDER.sweetness}</p>` },
            { label: '取餐信息（服务组件）', markup: `<span>${ORDER.cup} · 预计 ${ORDER.etaMinutes} 分钟</span>` },
            { label: '交互岛（客户端）', markup: `<button>确认下单 ¥${ORDER.price}</button>` },
          ],
          expense: [
            { label: '服务端骨架', markup: '<div class="form-card">······</div>' },
            { label: '行程摘要（服务组件）', markup: '<p>杭州 · 高铁往返 · 2 晚住宿</p>' },
            { label: '发票校验（服务组件）', markup: '<span>增值税发票 2 张 · 校验通过</span>' },
            { label: '交互岛（客户端）', markup: '<button>提交审批</button>' },
          ],
          report: [
            { label: '服务端骨架', markup: '<table>······</table>' },
            { label: '表格头（服务组件）', markup: `<thead><tr><th>${REVENUE_DATASET.categories.join('</th><th>')}</th></tr></thead>` },
            { label: '数据行（服务组件）', markup: `<tr><td>${REVENUE_DATASET.series[0].data.map(money).join('</td><td>')}</td></tr>` },
            { label: '交互岛（客户端）', markup: `<button>切换环比 ${revDelta >= 0 ? '+' : ''}${revDelta}%</button>` },
          ],
          inventory: [
            { label: '服务端骨架', markup: '<div class="board">······</div>' },
            { label: '预警列表（服务组件）', markup: '<ul><li>SKU-A 预计 2 天断货</li><li>SKU-B 预计 3 天断货</li></ul>' },
            { label: '交互岛（客户端）', markup: '<button>生成补货单</button>' },
          ],
          refund: [
            { label: '服务端骨架', markup: '<div class="ticket">······</div>' },
            { label: '工单摘要（服务组件）', markup: '<p>退款 ¥129 · 凭证齐全</p>' },
            { label: '交互岛（客户端）', markup: '<button>通过 · 剩余 SLA 40h</button>' },
          ],
        }[r.key].map((f) => Object.freeze(f)),
        note: '流里传的是渲染好的组件片段，不是数据 —— 客户端只负责把交互岛水合。',
      }),
    }))),
  }),

  'event-sourcing': Object.freeze({
    placeholder: '试试：来杯燕麦拿铁 / 渠道报表 / 退款',
    examples: Object.freeze(['来杯燕麦拿铁', '看下渠道报表', '华东仓库存', '退款审核']),
    rules: Object.freeze(ASK_RULES_SOURCE.map((r) => Object.freeze({
      pattern: r.pattern,
      flags: '',
      answer: Object.freeze({
        events: {
          order: [
            { label: 'ORDER_RECEIVED', path: 'status', value: 'received' },
            { label: 'ITEM_SET', path: 'item', value: `${ORDER.item}（${ORDER.size}·${ORDER.sweetness}）` },
            { label: 'BREWING', path: 'status', value: 'making' },
            { label: 'ETA_SET', path: 'eta', value: `${ORDER.etaMinutes}min` },
            { label: 'READY', path: 'status', value: 'ready' },
          ],
          expense: [
            { label: 'DRAFT_OPENED', path: 'status', value: 'draft' },
            { label: 'INVOICE_CHECKED', path: 'status', value: 'checked' },
            { label: 'SUBMITTED', path: 'status', value: 'in-approval' },
            { label: 'APPROVED', path: 'status', value: 'approved' },
          ],
          report: [
            { label: 'DATASET_LOADED', path: 'rows', value: `${REVENUE_DATASET.categories.length} 渠道` },
            { label: 'TOTAL_COMPUTED', path: 'total', value: money(revNow) },
            { label: 'DELTA_COMPUTED', path: 'delta', value: `${revDelta >= 0 ? '+' : ''}${revDelta}%` },
            { label: 'REPORT_READY', path: 'status', value: 'ready' },
          ],
          inventory: [
            { label: 'SNAPSHOT_LOADED', path: 'status', value: 'loaded' },
            { label: 'RISK_FLAGGED', path: 'risk', value: '2 SKU' },
            { label: 'PLAN_DRAFTED', path: 'status', value: 'replenish-plan' },
          ],
          refund: [
            { label: 'TICKET_OPENED', path: 'status', value: 'opened' },
            { label: 'EVIDENCE_RECEIVED', path: 'status', value: 'evidenced' },
            { label: 'SLA_SET', path: 'sla', value: '48h' },
            { label: 'UNDER_REVIEW', path: 'status', value: 'reviewing' },
          ],
        }[r.key].map((e) => Object.freeze(e)),
        note: '回答不是存出来的：这串事件落进日志，状态永远由重放算出，可回溯到任何一步。',
      }),
    }))),
  }),

  crdt: Object.freeze({
    placeholder: '试试：来杯燕麦拿铁 / 报销单（两个副本同时改）',
    examples: Object.freeze(['来杯燕麦拿铁', '帮我填一张报销单', '看下渠道报表', '华东仓库存', '退款审核']),
    rules: Object.freeze(ASK_RULES_SOURCE.map((r) => Object.freeze({
      pattern: r.pattern,
      flags: '',
      answer: Object.freeze({
        fields: {
          order: [
            { key: '甜度', base: { value: ORDER.sweetness, ts: 1, site: 'server' }, edits: [{ site: 'client-A', value: '五分糖', ts: 12 }] },
            { key: '杯型', base: { value: ORDER.cup, ts: 1, site: 'server' }, edits: [{ site: 'client-B', value: '堂食', ts: 11 }] },
            { key: '备注', base: { value: '无', ts: 1, site: 'server' }, edits: [{ site: 'client-A', value: '加急', ts: 13 }, { site: 'client-B', value: '常规', ts: 10 }] },
          ],
          expense: [
            { key: '金额', base: { value: 1080, ts: 1, site: 'server' }, edits: [{ site: 'client-A', value: 1280, ts: 12 }] },
            { key: '事由', base: { value: '杭州出差', ts: 1, site: 'server' }, edits: [{ site: 'client-B', value: '客户拜访', ts: 11 }] },
            { key: '科目', base: { value: '交通', ts: 1, site: 'server' }, edits: [{ site: 'client-A', value: '交通+住宿', ts: 13 }, { site: 'client-B', value: '住宿', ts: 10 }] },
          ],
          report: [
            { key: '周期', base: { value: REVENUE_DATASET.range, ts: 1, site: 'server' }, edits: [{ site: 'client-A', value: '本月', ts: 12 }] },
            { key: '口径', base: { value: '含税', ts: 1, site: 'server' }, edits: [{ site: 'client-B', value: '不含税', ts: 11 }, { site: 'client-A', value: '含税（复核）', ts: 10 }] },
          ],
          inventory: [
            { key: '目标仓', base: { value: '华东仓', ts: 1, site: 'server' }, edits: [{ site: 'client-A', value: '华东主仓', ts: 12 }] },
            { key: '补货量', base: { value: 0, ts: 1, site: 'server' }, edits: [{ site: 'client-B', value: 240, ts: 11 }] },
            { key: '优先级', base: { value: '中', ts: 1, site: 'server' }, edits: [{ site: 'client-A', value: '高', ts: 13 }, { site: 'client-B', value: '高', ts: 10 }] },
          ],
          refund: [
            { key: '时效', base: { value: '48h', ts: 1, site: 'server' }, edits: [{ site: 'client-A', value: '24h', ts: 12 }] },
            { key: '凭证', base: { value: '齐全', ts: 1, site: 'server' }, edits: [{ site: 'client-B', value: '待补', ts: 11 }] },
          ],
        }[r.key].map((f) => Object.freeze(f)),
        note: '两个副本并发编辑：无冲突字段双双保留；冲突字段由 LWW 按服务端时钟确定性收敛，换任何合并顺序结果一致。',
      }),
    }))),
  }),

  'industrial-sdui': Object.freeze({
    placeholder: '试试：来杯燕麦拿铁 / 渠道营收报表',
    examples: Object.freeze(['来杯燕麦拿铁', '看下渠道营收报表', '退款审核']),
    rules: Object.freeze(ASK_RULES_SOURCE.map((r) => Object.freeze({
      pattern: r.pattern,
      flags: '',
      answer: Object.freeze({
        tree: {
          order: {
            type: 'card',
            title: `下单草稿 ${ORDER.id}`,
            children: [
              { type: 'stat', label: '商品', value: `${ORDER.item}（${ORDER.size}·${ORDER.sweetness}）` },
              { type: 'stat', label: '价格', value: `¥${ORDER.price}` },
              { type: 'stat', label: '预计', value: `${ORDER.etaMinutes} 分钟` },
              { type: 'tags', label: '规格', items: ORDER_TAGS },
              { type: 'text', value: '确认后进入制作队列；按钮只回传 action.name，决策在后端。' },
            ],
          },
          expense: {
            type: 'card',
            title: '差旅报销单',
            children: [
              { type: 'stat', label: '行程', value: '杭州 · 2 晚' },
              { type: 'tags', label: '科目', items: ['交通', '住宿'] },
              { type: 'text', value: '发票 2 张校验通过，可提交审批。' },
            ],
          },
          report: {
            type: 'card',
            title: `渠道营收 · ${REVENUE_DATASET.range}`,
            children: [
              { type: 'stat', label: '合计', value: money(revNow) },
              { type: 'stat', label: '环比', value: `${revDelta >= 0 ? '+' : ''}${revDelta}%` },
              { type: 'tags', label: '渠道', items: REVENUE_DATASET.categories },
              { type: 'text', value: '数字来自 metrics-svc；白名单外的一切类型都会被拦截。' },
            ],
          },
          inventory: {
            type: 'card',
            title: '库存健康看板 · 华东仓',
            children: [
              { type: 'stat', label: '预警 SKU', value: '2' },
              { type: 'tags', label: '建议动作', items: ['补货 240 件', '调拨评估'] },
              { type: 'text', value: '看板是服务端拼好的组件树，客户端零代码执行。' },
            ],
          },
          refund: {
            type: 'card',
            title: '退款审核台',
            children: [
              { type: 'stat', label: '待审', value: '1 单' },
              { type: 'stat', label: 'SLA 剩余', value: '40h' },
              { type: 'text', value: '通过 / 驳回只回传动作名，金额计算留在后端。' },
            ],
          },
        }[r.key],
        note: '服务端按案例现场下发组件树：白名单内映射原生控件，越界的类型 / 深度 / props 全部拦截。',
      }),
    }))),
  }),
})

/**
 * 六个范式页的路由映射。放在后端是为了让集中比较页能通用地生成跳转链接，
 * 前端不需要写死「哪种范式对应哪个路径」。
 */
export const PATTERN_ROUTES = Object.freeze({
  'typed-contract': 'pattern-typed-contract',
  bff: 'pattern-bff',
  rsc: 'pattern-rsc',
  'event-sourcing': 'pattern-event-sourcing',
  crdt: 'pattern-crdt',
  'industrial-sdui': 'pattern-sdui',
})

/** 深递归炸弹样本：工业 SDUI 页用它演示 MAX_DEPTH 截断 */
const deepNode = (depth) => (depth === 0
  ? Object.freeze({ type: 'text', value: Z('到底了', 'bottom') })
  : Object.freeze({
    type: 'card',
    title: Z(`第 ${depth} 层`, `Level ${depth}`),
    children: Object.freeze([deepNode(depth - 1)]),
  }))

/**
 * 各范式独立页面的「真功能工作台」数据。
 * 前端六台引擎只认这里的结构，不认任何业务词：
 *   contract 字段校验 / fanin 真并发与缓存 / stream 逐字流出 / replay 事件重放与快照
 *   / crdt 服务端时钟与确定性合并 / sdui 白名单 + 深度 + props 过滤
 */
export const PATTERN_WORKBENCHES = Object.freeze({
  'typed-contract': Object.freeze({
    schema: Object.freeze([
      Object.freeze({ key: 'id', type: 'number', required: true }),
      Object.freeze({ key: 'name', type: 'string', required: true }),
      Object.freeze({ key: 'tags', type: 'string[]', required: false }),
    ]),
    renameFrom: 'name',
    renameTo: 'title',
    samples: Object.freeze([
      Object.freeze({
        label: Z('合法载荷', 'Valid payload'),
        json: '{"id": 7, "name": "catalog", "tags": ["a", "b"]}',
      }),
      Object.freeze({
        label: Z('字段拼错', 'Misspelled field'),
        json: '{"id": 7, "nam": "catalog"}',
      }),
      Object.freeze({
        label: Z('类型错误', 'Wrong type'),
        json: '{"id": "7", "name": "catalog"}',
      }),
    ]),
  }),

  bff: Object.freeze({
    upstreams: Object.freeze([
      Object.freeze({ name: 'catalog-svc', latency: 320, fields: Object.freeze(['patterns', 'columns']) }),
      Object.freeze({ name: 'answer-svc', latency: 480, fields: Object.freeze(['answers', 'rules']) }),
      Object.freeze({ name: 'lexiang-svc', latency: 240, fields: Object.freeze(['docs']) }),
    ]),
    cacheTtl: 5000,
  }),

  rsc: Object.freeze({
    tickMs: 32,
    charsPerTick: 4,
    fragments: Object.freeze([
      Object.freeze({ label: Z('服务端骨架', 'Server skeleton'), markup: '<div class="skeleton">············</div>' }),
      Object.freeze({ label: Z('表格片段', 'Table fragment'), markup: '<table><thead><tr><th>范式</th><th>下发物</th></tr></thead><tbody>…</tbody></table>' }),
      Object.freeze({ label: Z('交互岛', 'Interactive island'), markup: '<button data-action="compare">查看对照</button>' }),
    ]),
  }),

  'event-sourcing': Object.freeze({
    snapshotAfter: 3,
    projections: Object.freeze([
      Object.freeze({ key: 'status', label: Z('运行状态', 'Run status') }),
      Object.freeze({ key: 'steps', label: Z('步骤数', 'Step count') }),
      Object.freeze({ key: 'messages', label: Z('消息数', 'Message count') }),
    ]),
  }),

  crdt: Object.freeze({
    clockStart: 10,
    edits: Object.freeze([
      Object.freeze({ site: 'client-A', value: 'approve', ts: 12 }),
      Object.freeze({ site: 'client-B', value: 'reject', ts: 11 }),
    ]),
  }),

  'industrial-sdui': Object.freeze({
    allowed: Object.freeze(['card', 'stat', 'tags', 'text']),
    maxDepth: 2,
    propWhitelist: Object.freeze({
      card: Object.freeze(['title', 'children']),
      stat: Object.freeze(['label', 'value']),
      tags: Object.freeze(['label', 'items']),
      text: Object.freeze(['value']),
    }),
    injections: Object.freeze([
      Object.freeze({
        label: Z('注入 script 节点', 'Inject script node'),
        node: Object.freeze({ type: 'script', value: 'alert(1)' }),
      }),
      Object.freeze({
        label: Z('深递归炸弹', 'Deep recursion bomb'),
        node: deepNode(4),
      }),
    ]),
  }),
})

/** 对照视图的维度列（前端通用表头，文案也由后端下发） */
export const COMPARE_COLUMNS = Object.freeze([
  Object.freeze({ key: 'name', label: Z('范式', 'Pattern') }),
  Object.freeze({ key: 'origin', label: Z('发起方 / 代表', 'Origin') }),
  Object.freeze({ key: 'deliver', label: Z('后端下发什么', 'Backend delivers') }),
  Object.freeze({ key: 'restore', label: Z('前端怎么还原', 'Client restores') }),
  Object.freeze({ key: 'decision', label: Z('什么时候用', 'When to use') }),
])

/** 每个模式的展示分区顺序：前端按此渲染，不在页面里写死分区名 */
export const SECTION_KEYS = Object.freeze([
  Object.freeze({ key: 'diff', title: Z('与现行 AG-UI / A2UI 的区别', 'Difference from current AG-UI/A2UI') }),
  Object.freeze({ key: 'pros', title: Z('优点', 'Pros') }),
  Object.freeze({ key: 'cons', title: Z('缺点', 'Cons') }),
  Object.freeze({ key: 'impl', title: Z('项目实现关键内容', 'Key implementation points') }),
  Object.freeze({ key: 'hard', title: Z('疑难点', 'Hard points') }),
  Object.freeze({ key: 'problems', title: Z('问题与风险', 'Problems and risks') }),
])

/** 派生统计：框架数量复用既有真源，不另写常数 */
export const PATTERN_STATS = Object.freeze({
  patterns: PATTERNS.length,
  dimensions: SECTION_KEYS.length,
  demos: PATTERNS.filter((p) => Boolean(p.demo?.kind)).length,
  frameworks: FRAMEWORKS.length,
})

/**
 * 下发给前端的目录：把路由与工作台按 id 合进每一份模式。
 * 这样六个独立页面只需要 patternId，就能拿到自己的全部内容与可运行数据。
 */
export const BACKEND_PATTERNS_CATALOG = Object.freeze({
  scope: 'backend-patterns',
  patterns: Object.freeze(PATTERNS.map((p) => Object.freeze({
    ...p,
    route: PATTERN_ROUTES[p.id],
    demo: Object.freeze({ ...p.demo, workbench: PATTERN_WORKBENCHES[p.id], ask: PATTERN_ASK[p.id] }),
  }))),
  columns: COMPARE_COLUMNS,
  sections: SECTION_KEYS,
  stats: PATTERN_STATS,
})

export default BACKEND_PATTERNS_CATALOG
