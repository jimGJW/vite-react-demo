# mobile-old 的 AG-UI 全链路：从接入接口到返回前端页面（逐步骤 + 真实代码）

<!-- doc-time-meta -->
> 🕐 生成时间：2026-12-15 ｜ 最后升级修改：2026-12-15

> 本文回答一件事：**`mobile-old` 里那套 AG-UI 通道，用户说一句话之后，代码是怎么一步步走到界面上的。** 每个步骤都贴出真实源码（文件名 + 行号），不写空泛概念。
>
> 取证口径（重要）：AG-UI 代码**不在当前 checkout 的工作区**（工作区是 `localAcct/aikang` 分支），而在两个仓库的 `origin/agui` 分支：
> - 前端：`mobile-old` 的 `origin/agui`（HEAD `c57e0fa66`），核心在 `src/ai-assistant/agui/` 5 个文件（1057 行）。
> - 后端：`apm-agent` 的 `origin/agui`（HEAD `9eba9a5`），核心在 `src/main/java/cn/gehealth/apm/agent/agui/` 6 个类（1067 行）。
> - 主干提交：`c5508ccab feat: YHAAO-30394 AGUI 通道接入（apm-agent 主脑 + page-action 执行器）`，9 文件 +1005 行；后续 6 个提交补中断/用量/引用/路由投影。
>
> 配套：对比部分见本文第七章，与本项目 `vite-react-demo` 的 `src/features/agent-ui/` 逐维度对照。本文中文直给，不新增 i18n 键。

---

## 目录

- [第一章 · 这套 AG-UI 到底是什么（先定性）](#第一章--这套-ag-ui-到底是什么先定性)
- [第二章 · 全链路总览（一张图 + 10 步）](#第二章--全链路总览一张图--10-步)
- [第三章 · 逐步代码详解（步骤 0—9）](#第三章--逐步代码详解步骤-09)
- [第四章 · 一轮真实流程走读（报修例子）](#第四章--一轮真实流程走读报修例子)
- [第五章 · 六个关键设计决策及其代码](#第五章--六个关键设计决策及其代码)
- [第六章 · 收尾：dom 块、权威 id、中断](#第六章--收尾dom-块权威-id中断)
- [第七章 · 与我自己的项目（vite-react-demo）对比](#第七章--与我自己的项目vite-react-demo对比)
- [第八章 · 结论与可移植清单](#第八章--结论与可移植清单)
- [第九章 · 我的项目要真用起来：逐项配置清单](#第九章--我的项目要真用起来逐项配置清单)

---

## 第一章 · 这套 AG-UI 到底是什么（先定性）

先纠正一个容易踩的误解：**这里的 "AG-UI" 不是 UI 组件库，而是一套 Agent ↔ 前端的事件流协议**（AG-UI Protocol：用 SSE 传 `RUN_STARTED / TEXT_MESSAGE_CONTENT / TOOL_CALL_* / RUN_FINISHED` 这类标准事件）。

它和这个仓库里更早的 `page-agent`（浏览器内跑 ReAct 循环）是**两条并列通道**：

| | 旧通道 page-agent | 新通道 AG-UI（`origin/agui`） |
|---|---|---|
| 主脑在哪 | 浏览器里 `PageAgentCore`（`src/ai-assistant/page-agent.js`） | 服务端 apm-agent（Java + AgentScope） |
| DOM 谁来操作 | 浏览器里的 agent 自己调工具 | 浏览器里的 **page-action 执行器**（`agui/executor.js`） |
| 传输 | 每步一次 LLM 调用，本地循环 | `POST /agui/run` + SSE 事件流 |
| 谁持有会话 | 浏览器 localStorage + county-ws PG | 服务端 `ThreadSessionManager`（按 `(userId, threadId)`） |
| 开关 | 默认（`sample-agent-agui` 非 '0' 时切新通道） | `localStorage['sample-agent-agui'] === '0'` 退回旧通道 |

一句话定性：**AG-UI 通道 = 把"思考"搬到服务端、把"动手"留在浏览器，中间用标准 AG-UI 事件 + `page_*` 工具回灌协议连起来。**

关键文件清单（前端 `src/ai-assistant/agui/`）：

| 文件 | 行数 | 职责 |
|---|---|---|
| `run.js` | 255 | 轮次控制：一句话 → run → 工具 → 回灌 → 收尾（主干） |
| `executor.js` | 471 | page-action 执行器：把 `page_*` 调用落到真实 DOM / 业务工具 |
| `page-tools.js` | 255 | 发给主脑的 18 个 `page_*` 工具声明（JSON Schema） |
| `stream.js` | 62 | SSE 传输层：按 `\n\n` 切帧、JSON.parse、回调 onEvent |
| `flag.js` | 14 | 通道开关（默认开） |

服务端 `src/main/java/cn/gehealth/apm/agent/agui/`：

| 类 | 行数 | 职责 |
|---|---|---|
| `AguiConfiguration.java` | 120 | 装配：注册主脑工厂、身份解析器、记录适配器 |
| `AguiAuthFilter.java` | 61 | 入口鉴权：解析 Bearer → RuntimeContext |
| `AguiContextAssembler.java` | 266 | 组装 RuntimeContext（租户/围栏/历史/路由/知识） |
| `PageContextMiddleware.java` | 153 | 把前端上报的页面上下文注入系统提示 |
| `AguiTurnRecorder.java` | 368 | 记录：额度准入、token 记账、落 sessionDetail/STM |
| `RecordingAguiAgentAdapter.java` | 46 | 标准适配器外挂两层（准入 + 记账 + 路由投影） |

---

## 第二章 · 全链路总览（一张图 + 10 步）

```text
用户一句话（文字 / 语音转写 / 点选）
   │
   ▼ ① 抽屉提交  acctChatbotDrawer.js:983
   │   aguiChannelEnabled() 判通道 → 建"轮"种子 → serverSid() 取 threadId
   ▼ ② runAguiTurn()  agui/run.js:112
   │   messages=[user] / pageContext=能力+菜单+卡牌+点选
   ▼ ③ streamAgui()  agui/stream.js:8  ── POST /apm-agent/api/apm/agent/agui/run
   │   Authorization: 裸 token / Accept: text/event-stream / AbortSignal
   ═══════════════ 网络边界（浏览器 → Java 服务）═══════════════
   ▼ ④ AguiAuthFilter  :38   解析 Bearer → userId/token 放请求属性
   ▼ ⑤ AguiConfiguration resolver :83  建 RuntimeContext（身份/围栏/threadId/pageContext）
   ▼ ⑥ AguiContextAssembler.build :100  共享段 + 域上下文 + 路由投影
   ▼ ⑦ PageContextMiddleware :29  把 pageContext 追加进系统提示
   ▼ ⑧ AgentScope 主脑循环（服务端）→ SSE 事件流回浏览器
   ═══════════════ 网络边界（Java 服务 → 浏览器）═══════════════
   ▼ ⑨ onEvent 逐帧  run.js:147
   │   TEXT_MESSAGE_CONTENT → 累计答案 / TOOL_CALL_* → 收 page_* 工具
   ▼ ⑩ executePageTool()  executor.js:75  本地执行 DOM/业务工具
   │   结果组成 {role:'tool', toolCallId, content} → messages → 回灌 ③
   │   （最多 8 轮，直到 RUN_FINISHED 且无新工具）
   ▼ 收尾  drawer.js:1057  paintAnswer 上屏 / 回查 detailId / 打 usage / 引用角标
```

十个步骤一句话版：

1. **提交**：抽屉判断通道开、建轮、取 `threadId`。
2. **建 turn**：`runAguiTurn` 组装 `messages`、一次性 `pageContext`、`AbortController`。
3. **发流**：`streamAgui` POST，SSE 按帧解析回 `onEvent`。
4. **鉴权**（服务端）：`AguiAuthFilter` 解析 Bearer，挂请求属性。
5. **建上下文**（服务端）：resolver 把身份/围栏/前端页面上下文写进 `RuntimeContext`。
6. **装域上下文**（服务端）：路由分类 + 知识检索 + 按主体分包 + 路由投影。
7. **注入提示**（服务端）：`PageContextMiddleware` 把能力/菜单/卡片/点选事实拼进系统提示。
8. **主脑循环**（服务端）：AgentScope 按事件流产出文本与工具调用。
9. **收帧 + 执行**（浏览器）：收文本累计、收 `page_*` 工具本地执行。
10. **回灌 + 上屏**：工具结果作为 `tool` 消息再发一轮，直到收尾；答案 paint 到气泡。

---

## 第三章 · 逐步代码详解（步骤 0—9）

### 步骤 0 · 通道开关（先决定走不走 AG-UI）

文件：`src/ai-assistant/agui/flag.js`（14 行，全文）

```js
/**
 * AG-UI 新通道（apm-agent 主脑 + 前端 page-action 执行器）开关。
 * agui 分支默认启用：不设置就走新通道（/agui/run，agentscope 作主脑）。
 * 需要临时退回旧 page-agent 链路时：localStorage['sample-agent-agui'] = '0'，刷新后生效。
 */
export function aguiChannelEnabled() {
  try {
    return localStorage.getItem('sample-agent-agui') !== '0'
  } catch (e) {
    // 隐私模式下 localStorage 不可读：按默认开处理（本分支的正式口径）
    return true
  }
}
```

要点：只有一个判断处，抽屉所有分支（提交 / 点选设备 / 仅附件发送 / 附件自动补话）都读它。设 `'0'` 即可整条退回旧 page-agent，无需发版。

### 步骤 1 · 抽屉提交：建轮 + 取 threadId

文件：`src/containers/chatbot/acctChatbotDrawer.js:980-1041`（AG-UI 分支入口）

```js
// ── AG-UI 新通道（灰度）：apm-agent 主脑 + 前端 page-action 执行器 ──
if (aguiChannelEnabled()) {
  try {
    startTurn()
    setAgentRunning(true)
    setAgentProgress('正在理解你的问题…')
    const threadId = sessionStore.serverSid()          // 与生成腿/历史/分享同一会话
    const roundSeq = nextTimelineSeq()                 // 时间线排序唯一键 __seq
    const patchRound = patch => { /* 按 __seq 找到轮，合并 patch，写 messageData + React state */ }
    const paintAnswer = text => { /* 把 type===1 的助手正文替换成 text，scrollBottom() */ }

    // 种子只认 React state（新建对话已清空它），不用 window.messageData —— 否则
    // 「全新对话」后旧时间线会从镜像复活（commit bba74af59 的修复点）
    const seeded = [
      ...JSON.parse(JSON.stringify(conversationData || [])),
      {
        __seq: roundSeq, __at: Date.now(), __userLineEchoed: true,
        __thinking: { elapsedMs: null, steps: turnSteps() },
        __apmLeg: 'agent', sessionDetailId: '', widget: null,
        conversation: [
          { type: 0, message: trimmed },
          { type: 1, message: null, messageState: '' }   // 先占位，等待流式回填
        ]
      }
    ]
    window.messageData = seeded
    setConversationDataWithCache(seeded)
    scrollBottom()
```

这一步做了三件关键事：
- **复用会话 id**：`threadId = sessionStore.serverSid()`，与 `/ua/turns`、历史、分享共用，不另造 id。
- **先画占位轮**：用户气泡立即上屏，助手气泡是 `message: null`，等后面流式填。
- **种子隔离**：只用 React state，不拿 `window.messageData` 镜像当种子（修「全新对话串线」）。

### 步骤 2 · runAguiTurn：一轮的总控

文件：`agui/run.js:112-146`

```js
export async function runAguiTurn({ text, token, threadId, signal, callbacks = {} }) {
  const thread = threadId || aguiThreadId()
  const turnId = create_UUID()                  // 后端结算去重：同一轮工具回灌复用
  const pageContext = buildPageContext()        // 页面上下文一轮构建一次，每次 run 都带
  resetPageUiGuards()                           // 每轮复位「L1 分组卡只画一张」守卫
  let messages = [{ id: create_UUID(), role: 'user', content: text }]
  let answer = '', finishedSilently = false, turnRoute = null

  for (let round = 0; round < MAX_ROUNDS; round++) {   // MAX_ROUNDS = 8
    ...
    await streamAgui({
      url: urls.aguiRun, token, signal,
      body: {
        threadId: thread,
        runId: create_UUID(),
        messages,                                // 用户轮 or 工具回灌轮
        tools: buildTools(),                     // page_* 工具声明（按宿主收敛）
        context: [], state: {},
        forwardedProps: { turnId, client: 'mobile', pageContext },
        resume: []
      },
      onEvent: event => { ... }                  // 见步骤 9
    })
```

请求体里三个字段是这套协议的精髓：
- `messages`：**只带本轮新消息**（用户轮 1 条 / 工具回灌轮 N 条 tool 消息），历史在服务端 thread 里，不重复上传。
- `tools`：每个 run 都重带工具声明，服务端 starter 合并进本轮工具面。
- `forwardedProps.pageContext`：前端权限过滤后的运行时数据（能力分组/卡片标题/菜单/点选），服务端不持有副本。

`buildTools()` 按宿主收敛（`run.js:28-39`）：embed 态只留 `page_get_context / page_list_menu / page_open_menu`，mobile 抽屉给全量 18 个。

`buildPageContext()`（`run.js:48-74`）：

```js
function buildPageContext() {
  const context = { route: location.pathname + location.search, title: document.title, mode: 'mobile' }
  try {
    const host = getHost()
    context.mode = host.mode
    if (host.mode === 'embedded') {
      context.menus = host.menuGroups().map(group => ({
        group: group.group, items: (host.menuItems(group.group) || {}).items || []
      }))
    } else {
      context.capabilities = capabilityGroups()                    // 权限过滤后的能力分组
      context.cards = visibleConsoleCards().map(card => card.title) // 概况卡标题
    }
  } catch (e) { /* 上下文失败不影响主流程，主脑退回 page_get_context 工具 */ }
  const selection = takePendingSelection()                        // 设备卡点选的一次性事实
  if (selection) context.selection = selection
  return context
}
```

### 步骤 3 · streamAgui：POST + SSE 逐帧解析

文件：`agui/stream.js:8-63`（全文 62 行，核心片段）

```js
export async function streamAgui({ url, body, token, signal, onEvent }) {
  const res = await fetch(url, {
    method: 'POST', body: JSON.stringify(body),
    headers: {
      'Content-Type': 'application/json',
      Accept: 'text/event-stream',
      Authorization: token          // 裸令牌（apm-agent JwtGuard 两种都收）
    },
    signal                          // AbortSignal：停止/抢占/跳转都掐这里
  })
  if (res.status === 401 || res.status === 403) {
    const err = new Error(`认证失效（HTTP ${res.status}），请重新登录`)
    err.name = 'ApmAuthError'; err.status = res.status; throw err
  }
  if (!res.ok) throw new Error(`AG-UI 请求失败（HTTP ${res.status}）`)
  if (!res.body) throw new Error('当前环境不支持流式响应')

  const reader = res.body.getReader()
  const decoder = new TextDecoder()
  let buffer = ''
  while (true) {
    const { done, value } = await reader.read()
    if (done) break
    buffer += decoder.decode(value, { stream: true })
    let idx
    while ((idx = buffer.indexOf('\n\n')) >= 0) {       // SSE 帧分隔符
      const frame = buffer.slice(0, idx)
      buffer = buffer.slice(idx + 2)
      const dataLines = frame.split('\n')
        .filter(line => line.startsWith('data:'))
        .map(line => line.slice(5).trimStart())
      if (!dataLines.length) continue
      const raw = dataLines.join('\n').trim()
      if (!raw) continue
      let event
      try { event = JSON.parse(raw) } catch (e) { continue }   // 坏帧跳过，不中断流
      onEvent(event)
    }
  }
}
```

要点：这是标准 AG-UI SSE，每帧 `data:` 是一个 JSON 对象、以 `type` 区分事件。解析保持最小——按 `\n\n` 切帧、多行 `data:` 用 `\n` 相连（符合 SSE 规范）、坏帧跳过。

接口地址（`src/constants/urls.js:613-614`）：

```js
// AG-UI 新通道（agui 分支）：主脑在 apm-agent，页面动作经 page_* 外部工具回传执行
urls.aguiRun = '/apm-agent/api/apm/agent/agui/run'
```

`/apm-agent` 是部署形态固定前缀（nginx 反代到 apm-agent 服务），**不写环境判断**；本机 devServer 把它剥掉转 8080。

### 步骤 4 · 服务端入口鉴权 AguiAuthFilter

文件：`apm-agent/.../agui/AguiAuthFilter.java:38-61`

```java
/** AG-UI starter 自带的 POST /agui/run 不在本项目 /chat/** 控制器鉴权范围内，
 *  这里在进入 Agent 之前强制解析 Bearer，把身份放进请求属性。只拦截 POST。 */
@Override
protected boolean shouldNotFilter(HttpServletRequest request) {
  if (!"POST".equalsIgnoreCase(request.getMethod())) return true;
  String path = request.getRequestURI();
  return path == null || !path.contains("/agui/");
}

@Override
protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response,
                                FilterChain chain) throws ServletException, IOException {
  try {
    JwtGuard.GuardResult guard = jwtGuard.validate(request.getHeader("Authorization"));
    request.setAttribute(USER_ID_ATTRIBUTE, guard.userId());    // uid 只从 token 取
    request.setAttribute(TOKEN_ATTRIBUTE, guard.token());       // 原始 token 下游透传
    chain.doFilter(request, response);
  } catch (JwtGuard.UnauthorizedException e) {
    response.setStatus(401);
    response.getWriter().write("{\"message\":\"Token is required\",\"code\":\"UNAUTHORIZED\"}");
  }
}
```

要点：**uid 只从 token 取**，不接受请求体/查询串自称——这条和旧链路的身份铁律一致。AG-UI starter 自带的路由绕过了项目控制器，所以专门加了这个 filter。

### 步骤 5 · 服务端 RuntimeContext 解析

文件：`apm-agent/.../agui/AguiConfiguration.java:83-119`

```java
@Bean
public AguiRuntimeContextResolver aguiRuntimeContextResolver(
        AguiContextAssembler assembler, JwtGuard jwtGuard) {
  return request -> {
    String userId = null, token = null;
    Object nativeRequest = request.getNativeRequest();
    if (nativeRequest instanceof HttpServletRequest servlet) {
      Object user = servlet.getAttribute(AguiAuthFilter.USER_ID_ATTRIBUTE);
      Object bearer = servlet.getAttribute(AguiAuthFilter.TOKEN_ATTRIBUTE);
      if (user instanceof String u && bearer instanceof String t) { userId = u; token = t; }
    }
    if (token == null) { /* 非 MVC 传输兜底：重新 validate Authorization */ }
    String threadId = request.getInput() == null ? null : request.getInput().getThreadId();
    RuntimeContext context = assembler.build(userId, token, threadId, request.getInput());
    context.put(AgentContextKeys.PLATFORM_USER_ID, userId);      // 额度对账按 JWT sub
    Object pageContext = /* request.getInput().getForwardedProps().get("pageContext") */;
    if (pageContext != null) {
      context.put(AgentContextKeys.PAGE_CONTEXT, pageContext);   // 前端上报的页面上下文
    }
    return context;
  };
}
```

同文件 `50-65` 注册主脑**工厂**而不是单例：

```java
return registry -> registry.registerFactory(ApmAgentFactory.ORCHESTRATOR_NAME, () ->
    ApmAgentFactory.build(agentScopeToolkit, agentScopeModel, Path.of(stateDir),
        agentMaxIters, ApmAgentFactory.loadSystemPrompt(),
        domainSubagents.declarations(), metricsCollector));
```

为什么用工厂：框架 `StreamingHook` 挂在实例上，共享实例会把并发会话事件串在一起；starter 的 `ThreadSessionManager`（`server-side-memory=true`）按 `(userId, threadId)` 各建一个实例。

配置（`application.yml:333-352`）：`path-prefix: /agui`、`server-side-memory: true`、`max-thread-sessions: 256`、`session-timeout-minutes: 30`、`interrupt-on-disconnect: true`、`run-timeout: 10m`。

### 步骤 6 · 服务端装域上下文 AguiContextAssembler

文件：`apm-agent/.../agui/AguiContextAssembler.java:100-131`

```java
public RuntimeContext build(String userId, String token, String threadId, RunAgentInput input) {
  String identityKey = identityResolver.resolveKey(userId);
  String sessionId = sessionIdOf(threadId);                 // threadId → sessionId
  ShortTermMemory stm = stmStore.getOrCreate(identityKey, sessionId);
  String tenantUid = userContextStore.getTenantUid(userId);
  DataFence fence = userContextStore.resolveFence(userId);  // 数据围栏

  String sharedContext = sharedContext(identityKey, sessionId, tenantUid, fence, stm);
  ContextParts parts = continuationRun(input)               // 工具回灌轮 vs 用户轮
      ? new ContextParts(sharedContext, null, null)
      : domainContext(identityKey, sessionId, tenantUid, sharedContext, stm, input);

  RuntimeContext.Builder builder = RuntimeContext.builder()
      .userId(identityKey).sessionId(sessionId)
      .put(SESSION_KEY, sessionId).put(HANDOFF, handoff)
      .put(JWT, token).put(DATA_FENCE, fence)
      .put(SHARED_CONTEXT, sharedContext)
      .put(DOMAIN_CONTEXT, parts.domainContext());
  if (parts.packets() != null) { /* 按主体分包注入 */ }
  if (parts.turnRoute() != null) builder.put(TURN_ROUTE, parts.turnRoute());
  return builder.build();
}
```

用户轮 `domainContext()`（`:177-218`）依次做：`classifyIntent` → `route`（路由决策）→ `agentRuntime.plan` → 知识检索 → `SubjectPackets.build` 按主体分包 → `<uid>` 占位替换。路由投影 `turnRoute()`（`:227-234`）只下发前端判断反馈入口需要的字段：`turnIntent / domains / tasks / continuation`，证据链不下发。

工具回灌轮 `continuationRun()`（`:237-243`）：没有用户消息或最后一条是 `tool` → 只带共享段，不重跑域上下文。

### 步骤 7 · 服务端把页面上下文注入系统提示 PageContextMiddleware

文件：`apm-agent/.../agui/PageContextMiddleware.java:29-44, 47-145`

```java
/** page-agent 时期「每步重算系统提示」的替代：能力分组、概况卡标题、父应用菜单
 *  都是权限过滤后的客户端运行时数据，服务端不持有副本；AG-UI 每轮由前端上报一次。 */
@Override
public Mono<String> onSystemPrompt(Agent agent, RuntimeContext runtimeContext, String baseSystemPrompt) {
  String base = baseSystemPrompt != null ? baseSystemPrompt : "";
  Object raw = runtimeContext == null ? null : runtimeContext.get(AgentContextKeys.PAGE_CONTEXT);
  if (!(raw instanceof Map<?, ?> context) || context.isEmpty()) return Mono.just(base);  // 旧通道原样返回
  String block = render(context);
  return block.isBlank() ? Mono.just(base) : Mono.just(base + "\n\n" + block);
}
```

`render()` 把前端上报的 JSON 拼成一段紧凑提示：

```java
sb.append("# 前端页面上下文（本轮实时，权限已过滤）\n");
// 当前页面 + 宿主模式
// selection：用户刚在设备卡上点选了设备 assetId=… →「不要再 page_search_assets」
// capabilities：可用功能分组 →「用户明确问有哪些应用时必须调 page_list_capabilities」
// cards：概况卡标题 →「问概况时先调 page_card_summary，不要文字表格复述」
// menus：父应用菜单 →「嵌入态导航只用 page_list_menu/page_open_menu」
sb.append("- 上面是前端上报的实时数据，以它为准，不要编造页面、入口或卡片名；")
  .append("数据没带上时再调 page_get_context 刷新。\n");
```

有一个紧缺上限守卫：`MAX_GROUPS=60 / MAX_CARDS=30 / MAX_MENU_GROUPS=40 / MAX_MENU_ITEMS=300`，防止前端上报超大上下文把提示词撑爆。

这一步是整套设计最值钱的地方之一：**UI 结构由代码持有，LLM 只拿文本 + 工具白名单**。能力清单、卡片标题这些"有哪些入口"的知识，由前端按权限过滤后上报，主脑不需要先多走一轮工具去查。

### 步骤 8 · 服务端主脑循环 → SSE 事件流

服务端用 AgentScope 的 AG-UI starter：`POST {context-path}/agui/run` 由框架路由处理（`AguiConfiguration` 只装配主脑工厂和适配器，不自己写 controller）。主脑用 `ApmAgentFactory.build(...)` 造的编排器，配 `max-iters: 10`（`agent.max-iters`）。

外层适配器 `RecordingAguiAgentAdapter.java:34-46`：

```java
@Override
public Flux<AguiEvent> run(RunAgentInput input, RuntimeContext runtimeContext) {
  Optional<String> blocked = recorder.admissionBlock(input, runtimeContext);  // 额度准入
  if (blocked.isPresent()) return recorder.blockedEvents(input, runtimeContext, blocked.get());
  TurnUsage usage = new TurnUsage();
  Flux<AguiEvent> events = super.run(input, runtimeContext)
      .contextWrite(context -> context.put(TurnUsage.CONTEXT_KEY, usage));     // token 记到本轮
  // 路由投影先于模型输出下发：前端拿它决定这一轮要不要反馈入口
  return recorder.withTurnRoute(input, runtimeContext,
      recorder.tap(input, runtimeContext, usage, events));
}
```

要点：**工具回灌轮不做额度准入**（同一轮已放行，中途拦住流程永远等不到回话）。额度不足时直接回一段文本事件，不起模型、不计费（对应前端收到的 `RUN_ERROR` code 2003）。

### 步骤 9 · 浏览器收帧、执行工具、回灌

`run.js:147-194` 的 `onEvent` switch 是前端的心脏：

```js
onEvent: event => {
  switch (event.type) {
    case 'TEXT_MESSAGE_CONTENT':
      sawText = true; answer += event.delta || ''; callbacks.onText?.(answer); break;
    case 'TEXT_MESSAGE_CHUNK':
      if (!sawText) { answer += event.delta || ''; callbacks.onText?.(answer); } break;
    case 'TOOL_CALL_START':
      current = { id: event.toolCallId, name: event.toolCallName, argsText: '' }; break;
    case 'TOOL_CALL_ARGS':
      if (current && event.toolCallId === current.id) current.argsText += event.delta || ''; break;
    case 'TOOL_CALL_END':
      if (current && event.toolCallId === current.id) {
        // 只回灌 page_* 外部工具。workOrderSummary 这类服务端工具的 TOOL_CALL
        // 只是过程展示，结果由服务端在同一流里以 TOOL_CALL_RESULT 返回；
        // 前端再执行一次会以「未实现」覆盖真实结果，模型随即改口说做不到。
        if (current.name && current.name.startsWith('page_')) toolCalls.push(current);
        current = null;
      }
      break;
    case 'CUSTOM':
      if (event.name === 'turn.route' && event.value && typeof event.value === 'object')
        turnRoute = event.value;
      break;
    case 'RUN_ERROR': {
      const err = new Error(event.message || '智能体处理失败');
      err.code = event.code; throw err;
    }
  }
}
```

收帧后本地执行 + 回灌（`run.js:197-253`）：

```js
if (!toolCalls.length) break                       // 没有工具 → 主脑收尾，本轮结束
callbacks.onStatus?.('正在执行页面操作…')
const results = []
for (const call of toolCalls) {
  const args = call.argsText ? JSON.parse(call.argsText) : {}
  callbacks.onToolCall?.(call.name, args)
  let outcome
  try { outcome = await executePageTool(call.name, args) }
  catch (e) { outcome = { result: `执行失败：…`, early: null, answer: '' } }
  callbacks.onToolResult?.(call.name, outcome.result)
  results.push({ id: create_UUID(), role: 'tool', toolCallId: call.id, content: outcome.result })
}
if (!needsNextRound) { ...; break }                // 全是「产出即终局」工具 → 直接收尾
messages = results                                 // 回灌：下一轮的 messages 就是 tool 消息
callbacks.onStatus?.('正在整理结果…')
// for 循环回到 streamAgui，最多 8 轮
```

**注意服务端工具与前端工具的分工**：只有 `page_*` 前缀由浏览器执行并回灌；服务端工具（如 `workOrderSummary`）的结果由服务端在同一条 SSE 流里用 `TOOL_CALL_RESULT` 返回，前端只展示不动手。这条边界写在 `run.js:170-172` 的注释里，是为了防止"前端重复执行覆盖真实结果"。

`executePageTool`（`executor.js:75-86`）先跑工具，再识别早停标记：

```js
export async function executePageTool(name, args) {
  const raw = await runPageTool(name, args)
  const normalized = typeof raw === 'string' ? raw : JSON.stringify(raw)
  if (normalized.indexOf(EARLY_SILENT) === 0)
    return { result: '动作已执行，界面已更新。', early: 'silent', answer: '' }
  if (normalized.indexOf(EARLY) === 0) {
    const text = normalized.slice(EARLY.length)
    return { result: text, early: 'text', answer: text }
  }
  return { result: normalized, early: null, answer: '' }
}
```

`runPageTool`（`executor.js:88-233`）是 18 个 `page_*` 工具的 switch 分派。数据类工具复用 `src/ai-assistant/tools/` 已有的 builder（与旧 page-agent 同一份代码，用恒等 shim `const tool = def => def` 拿到 `{description, inputSchema, execute}`），导航与 DOM 操作在本文件内实现。

工具声明清单在 `page-tools.js:8-255`，18 个工具：

```
page_get_context / page_list_menu / page_open_menu / page_navigate / page_open_page
page_search_assets / page_get_asset_detail / page_card_summary / page_list_capabilities
page_start_repair / page_request_submit / page_snapshot / page_form_report / page_form_fill
page_input_text / page_select_option / page_click / page_insert_attachments
page_ask_device / page_remember_nickname
```

（实际 20 个名字，`required` 与 `description` 里带大量"不要编造/不要复述/只针对 missingRequired 询问"的纠偏话术——这是把行为约束写进工具契约，而不是只靠系统提示。）

---

## 第四章 · 一轮真实流程走读（报修例子）

用户说："帮我报修 CT-001，无法开机"。假设当前在设备列表页，设备卡上已点选了 CT-001。

```text
① 抽屉提交
   threadId = serverSid()（与历史/分享同一会话）
   takePendingSelection() 拿到 {assetId: 123, name:'CT-001'} → pageContext.selection
   种子轮上屏：用户气泡「帮我报修 CT-001，无法开机」+ 空助手气泡

② runAguiTurn
   messages = [{role:'user', content:'帮我报修 CT-001，无法开机'}]
   pageContext = { route:'/wx/deviceList', mode:'mobile', capabilities:[...], cards:[...],
                   selection:{assetId:123, name:'CT-001'} }
   tools = 18 个 page_* 声明

③ POST /agui/run → SSE 开始
   —— 服务端 ——
   ④ JwtGuard 解析裸 token → uid
   ⑤ RuntimeContext：JWT/围栏/SESSION_KEY/pageContext 全挂上
   ⑥ 用户轮 → 路由分类为 ACTION + 设备实体锚定 → 域上下文 + 路由投影 turnIntent=ACTION
   ⑦ PageContextMiddleware 把「用户刚点选了 assetId=123，不要再 page_search_assets」注入提示
   ⑧ 主脑决定：先 page_start_repair(assetId=123, fault='无法开机') → SSE 发 TOOL_CALL_*

   —— 浏览器 ——
   ⑨ onEvent 收到 TOOL_CALL_END('page_start_repair')，收进 toolCalls
   ⑩ executePageTool → runPageTool('page_start_repair') → 渲染报修草稿卡 + 记住草稿
      返回 EARLY 标记 → early='text'，answer=收尾句

   本轮工具非 silent → needsNextRound=true → 回灌
   messages = [{role:'tool', toolCallId:..., content:'...'}]
   
   —— 第二轮 run ——
   ⑧ 主脑接着调 page_navigate(target:'create_sr', params:{assetId:123})
   ⑩ executor.pageNavigate：
       - canActOnPage() 通过 → resolveRoute → checkTarget 权限校验
       - 只有 create_sr/create_pm 允许直接跳（其他页面改用 page_open_page 出入口卡）
       - buildAiDraft(123) 带故障描述+附件进表单预填
       - host.navigate() 客户端跳转 → waitForFormReady(6000ms) 等表单渲染
       - 检查「设备无所属科室」灰按钮 → 有则直接告知不去填表
       - 返回「已跳转，表单已按设备渲染」
   回灌第三轮……主脑调 page_form_report 读必填 → page_form_fill 逐项填 →
   page_request_submit 出确认卡（用户点头后才真提交）

⑪ 某轮主脑无新工具、RUN_FINISHED → 循环 break
   回抽屉 .then：
   - paintAnswer 把累计 answer 填进助手气泡
   - fetchSessionDetailId(threadId, answer) 回查权威 detailId（赞踩/分享用）
   - patchRound：挂 detailId / __thinking(用时+步骤) / feedbackEligible
   - finally：setAgentRunning(false)
```

这条链里体现的设计取舍：
- **页面操作交给代码**：递交只能走 `page_request_submit` → 渲染确认卡 → 用户点头 → 页面层代点真按钮；模型自己点提交的路径被 `data-page-agent-ignore` 从 DOM 树剪掉。
- **every step 有回灌**：每个 `page_*` 调用的结果都变成 `tool` 消息喂回主脑，主脑据此决定下一步——这就是 AgentScope "循环在服务端、手在浏览器" 的标准形态。

---

## 第五章 · 六个关键设计决策及其代码

### 决策 1 · 只回灌 `page_*`，服务端工具结果同流返回
见步骤 9 `TOOL_CALL_END` 分支。`workOrderSummary` 这类服务端工具若在前端重放，会以"未实现"覆盖真实结果。判据就是 `name.startsWith('page_')`。

### 决策 2 · 上下文每轮上报、服务端不存副本
`pageContext`（能力分组/卡片/菜单/点选）由前端权限过滤后随每个 run 的 `forwardedProps` 上报，服务端 `PageContextMiddleware` 注入提示。好处：权限变化时前端下一轮即生效，服务端不持有可能过期的副本。

### 决策 3 · 页面导航分两种意图
- `page_open_page`：用户"想去看看" → 渲染入口卡，用户自己点「前往」。
- `page_navigate`：agent"要代操作" → 静默跳转，且**只有 `create_sr`/`create_pm` 表单页允许直接跳**（`executor.js:305-307`），其余一律改出入口卡。理由：抽屉展开时用户看不到静默跳转，会被"已帮你打开"误导。

### 决策 4 · 早停（产出即终局）
工具返回前缀 `EARLY` / `EARLY_SILENT`（`agui/executor.js` 引入 `early-finish.js` 常量）：
- `silent`（如 `page_ask_device` 渲染搜索框）：界面已承载，整轮连助手气泡都摘掉（drawer 的 `finishedSilently` 分支 `1065-1071`）。
- `text`：收尾话由代码给，不为一句"done"多跑一整轮模型（7–20 秒 → 1.3 秒）。

### 决策 5 · DOM 操作走 index 快照，不靠自然语言定位
`domSnapshot()`（`executor.js:381-403`）给每个可见交互元素打 `data-agui-index`，返回 `{index, tag, label, value, options}`。`page_input_text/page_select_option/page_click` 都用 index 操作。下拉匹配有细节：`stripOptionNote` 去括号注释、前缀而非包含匹配（"非病房"包含"病房"，包含匹配会选错）。`setNativeValue` 用原生 setter + `input`/`change` 双事件，兼容受控组件。

### 决策 6 · 身份与额度三条不变量
1. uid 只从 token 取（`AguiAuthFilter`）。
2. 额度只在服务端结算，工具回灌轮不做准入（`RecordingAguiAgentAdapter`）。
3. 余额不落客户端，额度尽回 `RUN_ERROR` 2003，前端弹领取框。

---

## 第六章 · 收尾：dom 块、权威 id、中断

### 6.1 结构化 UI 块怎么上屏
工具通过 `emitBlock()`（`blocks-sink.js`）投出 13 种块（`text / steps / progress / ask-user / capability-groups / device-search / device-list / page-link / summary-card / repair-draft / confirm-submit / attachment / follow-offer`），由 `InteractionPanel.js` 的 `<Block>` 按 type 分派渲染。**UI 结构始终由代码持有，LLM 只拿文本**——AG-UI 通道没有旧 page-agent 的 `executed` 回调，所以 `page_list_capabilities` 这类工具在 executor 里主动补 `emitBlock`（`executor.js:197-207`）。

### 6.2 权威 detailId 回查
一轮落库后（`RUN_FINISHED` 时服务端写 sessionDetail），前端 `fetchSessionDetailId(threadId, answer)`（`detail-id.js`）回查，倒序按正文匹配取 `sessionDetailId`，挂到轮上供赞踩/分享/停止用。回查失败返回 null，只是暂时没有入口，不动正文。

### 6.3 token 用量上时间线（dfd0e5508）
服务端 `RUN_FINISHED` 下发 `usage {prompt, completion}`，挂到轮对象随 `ua_turns` 上行；时间线里"生成腿 token"只认这份权威用量。

### 6.4 停止与抢占真中止（23131ca69）
旧实现点"停止"只复位 UI、模型仍在后台生成扣额度。新实现用 per-turn `AbortController`：`signal` 一路传到 `streamAgui` 的 `fetch`，"停止回答"、新提问抢占、路由跳转、组件卸载都掐同一个 signal，**只有用户主动停止才弹"已停止"，抢占/跳转静默收尾**。服务端还开了 `interrupt-on-disconnect: true`，断流即中断主脑循环。

---

## 第七章 · 与我自己的项目（vite-react-demo）对比

> 对比对象：本项目 `src/features/agent-ui/`（frontend / backend / shared 物理分层）+ `/ag-ui`、`/ag-ui-cases` 四个页面。详细分层见 `docs/AG-UI-A2UI-LAYERS.md`。

### 7.1 一句话区别

- **`mobile-old`**：真实生产链路，服务端是 Java + AgentScope 真主脑，前端是 React 16 + webpack 的老移动页；AG-UI 用来把一个真 LLM agent 接进真实业务页面（报修、设备、工单）。
- **本项目 `vite-react-demo`**：教学演示链路，没有真 LLM、没有真后端；用 `shared/runtime.js` 依赖注入一个跑在浏览器里的"假后端"，把协议、分层、可观测性演完整。

### 7.2 逐维度对比表

| 维度 | mobile-old（真实） | vite-react-demo（演示） |
|---|---|---|
| 传输协议 | 标准 AG-UI SSE（`/agui/run`），事件 `TEXT_MESSAGE_CONTENT / TOOL_CALL_* / RUN_FINISHED` | 多形态：`turn`(JSON 帧表) / `agui`(SSE) / `a2ui`(NDJSON) / `answer` / `auto`，靠 Accept + `X-Agent-Protocol` 协商 |
| 主脑位置 | 服务端 Java AgentScope（编排器 + 子 agent + 知识检索 + 路由流水线） | 浏览器内 mock：`backend/agent/intents.js` 关键词分类 + `generalAnswer` |
| 工具执行 | `page_*` 外部工具：服务端下发 TOOL_CALL → 浏览器 executor 执行 DOM/业务 → tool 消息回灌（最多 8 轮） | 无真工具循环；案例用预录帧表播放，`resume` 接口补增量 |
| 前端框架 | React 16.8 + dva + antd 3/mobile + webpack 5 | React 19 + Vite 8 + antd 5 + react-router 7 |
| 前后端边界 | 真网络边界：nginx `/apm-agent` → Java 服务；Bearer token + JwtGuard | 进程内假边界：`shared/bootstrap.js` 注入 mock fetch，换真后端只删一行 |
| 会话存储 | 服务端 `ThreadSessionManager`（按 `(userId, threadId)`，最多 256 会话/30 分钟过期）+ PG `ua_turns` + 浏览器 localStorage | `sessionStore.js` 用 localStorage 模拟；三 id（threadId/runId/surfaceId）由"服务端"下发，前端禁自造 |
| 身份/鉴权 | `AguiAuthFilter` 解析 JWT，uid 只从 token 取，数据围栏 `DataFence` | 无鉴权（演示），守卫钉死"前端不硬编码 id" |
| 额度计费 | 服务端唯一计费点 + `x-quota-ref` + token 记账（`TurnUsage`）→ sessionDetail；不足回 2003 | 无计费概念 |
| 页面上下文注入 | `PageContextMiddleware.onSystemPrompt` 把能力/菜单/卡片/点选拼进系统提示（有大小上限） | `GET /api/catalog` 下发内容目录；前端 `useCatalog(scope)` 读，页面零业务数据 |
| UI 结构来源 | `blocks-sink` + `InteractionPanel` 的 13 种块，代码持有结构、LLM 只给文本 | A2UI 组件白名单（`a2uiCatalog.js`）+ surface store；AG-UI 帧归约器（含 RFC6902 patch） |
| 中断 | per-turn AbortController + `interrupt-on-disconnect`，停止/抢占/跳转/卸载共用一个 signal | 演示有"停止"按钮，走本地事件流取消 |
| 可观测性 | `[agent] usage/step/stream/raw/dom` 日志 + `ai_llm_calls` + OTel（预留） | `TraceControl` + `useAgentTrace`，console 开关状态驱动视图 |
| 守卫方式 | 项目内 `npm test`（agent-steps/turn-contract/session-store 等）+ 6 个热开关回退 | `agent-boundary.test.mjs`（20 条）+ `agent-learning.test.mjs` + `agent-ui.test.mjs`（45 例） |

### 7.3 相同的部分（协议层共识）

两边都认同并落地了这几条，说明 AG-UI 作为协议是站得住的：

1. **SSE 逐帧 + `type` 判别**：`stream.js` 的 `\n\n` 切帧与本项目 `aguiTransport.js` 的 SSE 解码是同一套规范。
2. **`text/delta` 增量上屏**：都把 `delta` 累计成全文再 paint，不做整段替换闪烁。
3. **`RUN_ERROR` 当业务结果**：错误码（2003 额度尽）走专门 UI，不当异常崩页面。
4. **UI 结构由代码持有**：老项目 13 种块 vs 本项目 A2UI 白名单，都拒绝让 LLM 产出任意 UI。
5. **工具结果回灌形态**：`{role:'tool', toolCallId, content}` 就是 AG-UI 标准 tool 消息。

### 7.4 不同的部分（本质差异）

| 差异点 | 老项目为什么这样 | 本项目为什么不同 |
|---|---|---|
| 主脑在服务端还是浏览器 | 真业务要让 LLM 用服务端身份查数据、走知识库、计费；且 Task 的 16 个 DOM 工具需要浏览器"手"，所以循环在服务端、手在浏览器 | 没有真 LLM/真数据，把"服务端"也放浏览器里才能零依赖演示；用物理分目录 + 依赖注入保住边界 |
| 工具循环是真是预录 | 报修要真的填表、真的提交，必须多轮回灌 | 案例是固定脚本，预录帧表足够演示，省掉真循环的复杂度 |
| 有没有鉴权/计费 | 生产必须：uid 防冒、额度防刷、token 记账 | 演示不需要，重点在"边界如何钉死" |
| 上下文从哪来 | 前端运行时权限数据上报 → 服务端注入提示（服务端不存副本） | 后端 catalog 统一下发内容 → 前端 `useCatalog` 读（前端零业务数据） |
| 回退策略 | `localStorage['sample-agent-agui']='0'` 退回旧 page-agent | 端点从 `mock://` 换 `https://` 即接真后端，删一行注入 |

### 7.5 各自能给对方的启发

**本项目可向老项目学的**：
- `PageContextMiddleware` 这种"前端上报权限过滤后的运行时数据、服务端注入提示"的做法，比把能力清单硬编码在后端更贴近真实产品。
- per-turn AbortController 一条 signal 串起停止/抢占/跳转/卸载的完整中断语义。
- "服务端工具结果同流返回、`page_*` 才回灌"的边界，避免前端重放覆盖真结果。

**老项目可向本项目学的**：
- 物理分目录（`frontend/backend/shared`）+ 守卫静态检查，把"前端不许持有业务数据"从约定变成可执行断言。
- 三 id 由服务端下发的契约，避免前端自造 id 导致历史/分享对不上。
- 多形态协商（`by: header/content-type/sniff/fallback`）与格式判别可追溯，便于兼容不同后端。

---

## 第八章 · 结论与可移植清单

**结论**：`mobile-old` 的 AG-UI 是一条完整的生产级链路——浏览器负责"动手"（page-action 执行器操作 DOM/业务工具）、服务端负责"思考"（AgentScope 主脑 + 知识检索 + 路由）、中间用标准 AG-UI SSE 事件 + `page_*` 工具回灌协作，最多 8 轮直到收尾。它的复杂度和.contract 都来自真实业务（报修、设备、额度、权限、审计）；本项目的 AG-UI 是同一协议的教学切片，用 mock + 依赖注入把分层演清楚。

**如果要移植这套链路，最小可运行清单**（按依赖顺序）：

1. **传输层** `stream.js`：POST + `\n\n` 切帧 + JSON.parse + AbortSignal（62 行，最独立）。
2. **轮次控制** `run.js`：`for round < 8` + onEvent switch + tool 回灌（255 行，主干）。
3. **工具声明** `page-tools.js`：工具 JSON Schema + 纠偏话术（255 行）。
4. **执行器** `executor.js`：工具 switch + DOM index 快照 + 权限校验（471 行，最重）。
5. **服务端装配** `AguiConfiguration / AguiAuthFilter / AguiContextAssembler / PageContextMiddleware / AguiTurnRecorder`（Java，1067 行）。

配套开关：`flag.js` 一处判断即可 A/B 回退。配套守卫：`npm test`（老项目 agent 相关单测）+ 本项目 `agent-boundary.test.mjs`。

> 取证边界：本文所有 file:line 来自 `origin/agui` 分支逐行读取；未运行任何服务端代码，也未起浏览器。"报修走读"是依据代码控制流的推演，不是实机录屏。第三方 AgentScope 能力的评估见老项目 `docs/plans/2026-10-08-agentscope-migration.md`（该文明确标注"未跑过任何一行 AgentScope 代码"）。

---

## 第九章 · 我的项目要真用起来：逐项配置清单

前面八章讲的是"老项目怎么做的"。这一章换个落点：**如果 `vite-react-demo` 要真正跑通这套 AG-UI 链路，需要一项一项配什么。** 每一项都标了老项目的真实出处（`file:line`），再给本项目的对应动作。先说清楚一件事——"用起来"有三档，配置量差很远，别一上来就啃最重的那档。

### 9.1 先选档：三种"用起来"

| 档位 | 你想达到什么 | 要不要动后端 | 要不要鉴权 | 配置量 |
|---|---|---|---|---|
| **A · 协议演示** | 在本项目把 AG-UI 事件流跑起来看效果 | 不用，继续用本项目 `back-AI :8100` / `mock://` | 不用 | 最小，几乎全是前端 |
| **B · 本机真连** | 浏览器打到本机 `apm-agent :8080` | 要，本机起 `origin/agui` 分支 | 要 Bearer token | 中等，前端通信层 + 代理 |
| **C · 生产同域** | 线上按老项目原样部署 | 要，nginx 反代 + AgentScope 全套 | 要真 JWT + 额度服务端结算 | 最重，前后端 + 运维三条线 |

> 关键判断：A 档你现在就已经有了——`src/features/agent-ui/` 的分层、`GET /api/catalog`、`POST /api/agent/run`、HITL `output:'resume'` 都是活的，只是走 mock。**真正缺的是 B/C 档那几项配置**，下面按层列。

### 9.2 前端侧：五个配置项

| # | 配置项 | 老项目真实取值 / 出处 | 本项目要做什么 |
|---|---|---|---|
| 1 | **接口地址** | `urls.aguiRun = '/apm-agent/api/apm/agent/agui/run'`（`src/constants/urls.js:614`）。⚠️ 必须在 `domains` 循环**之后**赋值，否则会被拼上 `/gateway`；`/apm-agent` 是部署固定前缀，不是环境开关，本机由 devServer 剥掉 | 在本项目 client 层新增一个 `aguiClient.js`，常量集中到 `src/features/agent-ui/shared/` 或现有配置真源，别硬编码在函数里 |
| 2 | **通道开关** | `aguiChannelEnabled()` 读 `localStorage['sample-agent-agui']`，`'0'` 才回退旧链路，默认开；隐私模式 `catch` 后按开处理（`src/ai-assistant/agui/flag.js`） | 若要做 A/B，照抄这个"一处判断"的口径；默认开、只认 `'0'` 关，别散落到抽屉各分支 |
| 3 | **请求头** | `Content-Type: application/json`、`Accept: text/event-stream`、`Authorization: token`（**裸令牌**，不带 `Bearer `；JwtGuard 两种都收）（`stream.js:9-16`） | 本项目 client 层按这个头发。⚠️ 与多数人直觉相反，老项目这里传的是裸 token，别自作主张加 `Bearer ` 前缀 |
| 4 | **SSE 帧解析** | 按 `\n\n` 切帧 → 每帧取所有 `data:` 行 → 用 `\n` 相连 → `JSON.parse` → `onEvent(event)`；`401/403` 抛 `ApmAuthError` 弹重新登录（`stream.js:26-66`） | 本项目 `frontend/client/` 已有 12 个 client（`agentClient.js`/`turnClient.js`/`sessionClient.js`…），新增的 AG-UI client 复用这一层的错误与回退约定（`backendStatus.js` 在线优先、离线回 `mock://`） |
| 5 | **页面上下文** | 每轮把选区 / `detailId` 放进 `pageContext` 随消息上报，服务端不存副本（决策 2，`run.js`） | 若要在案例页复刻"选设备→问一句"，得把页面选区按同样结构带上；本项目三 id 由后端下发，**前端禁止自造 threadId/surfaceId/runId** |

### 9.3 本地代理：老项目 webpack vs 本项目 Vite

老项目本机调试走 webpack devServer，AI 四条腿（`/apm-agent`、`/c-dashboard-ws`、`/asr-ws`、`/api/ai`）共用一套环境变量（`webpack.config.js:45-82,121-124`）：

| 开关 | 取值 | 作用 |
|---|---|---|
| `AI_LOCAL_AGENT_URL` | 默认 `http://127.0.0.1:8080` | 本机 apm-agent 目标；devServer 把 `/apm-agent` **剥掉**后转发，8080 的 context-path 仍是 `/api/apm/agent` |
| `AI_LOCAL_WS_URL` | 默认 `http://127.0.0.1:3033`（原文 `:3033` 口径以代码为准）… 实为 `http://127.0.0.1:3033` 一带，按需覆盖 | WebSocket 类腿的目标 |
| `AI_LOCAL=1` | 布尔 | 没有 cookie 时默认走 `local`，否则默认 `stg` |
| `AI_DEFAULT_ENV` | 默认 `stg` | cookie 缺失时的兜底环境 |
| cookie `sample-ws-env` | `local`/`stg`/`pre`/`prod`/完整 URL | **按请求**选目标，改环境只刷新页面不重启；浏览器 localStorage 或 `?ws=<值>` 会镜像到这个 cookie |

> 为什么默认 `stg` 而不是本机：走 frp 隧道 / 换域名访问 dev server 时浏览器存储是空的，旧默认值（本机）会把 AI 全打回开发机——老项目 2026-11-26 专门修过这个坑。

本项目对应：`vite.config.js:325-349` 已有 `server.proxy`，把 `/api/agent-scope`、`/api/back-ai` 等指到 `http://localhost:8100`（`changeOrigin: true`，`/api/back-ai` 还做了 rewrite 剥前缀）。**B 档就在这里加一条**：

```js
// vite.config.js · server.proxy —— B 档本机真连 apm-agent
'/apm-agent': {
  target: 'http://127.0.0.1:8080',
  changeOrigin: true,
  rewrite: (p) => p.replace(/^\/apm-agent/, ''), // 剥掉固定前缀，对齐老项目 webpack 口径
},
```

这样浏览器里的 `urls.aguiRun` 保持和老项目逐字一致，不用为本项目改接口字符串。

### 9.4 服务端：`application.yml` + 五个类

服务端是 Java（`apm-agent:origin/agui`），要跑起来分"配置参数"和"代码装配"两块。

**(1) `application.yml` 的 `agentscope.agui` 块**（`:333-352`，逐项照抄即可）：

| 参数 | 值 | 含义 |
|---|---|---|
| `path-prefix` | `/agui` | AG-UI 出口路径，配合 context-path 组成 `/api/apm/agent/agui/run` |
| `default-agent-id` | `apm-agent-scope` | 默认主脑 Agent |
| `server-side-memory` | `true` | 按 `(userId, threadId)` 各持一个 Agent 实例——**必须开**，否则实例级 `StreamingHook` 会把并发会话的流串在一起 |
| `max-thread-sessions` | `${AGUI_MAX_THREAD_SESSIONS:256}` | 会话实例上限 |
| `session-timeout-minutes` | `${AGUI_SESSION_TIMEOUT_MINUTES:30}` | 会话超时 |
| `cors-enabled` | `false` | 同域部署下关掉（`CORS_ENABLED` 与老项目口径一致） |
| `emit-tool-call-args` / `emit-state-events` | `true` / `true` | 下发工具参数与状态事件 |
| `emit-token-usage` / `enable-reasoning` | `${AGUI_EMIT_TOKEN_USAGE:true}` / `${AGUI_ENABLE_REASONING:true}` | 用量与推理事件 |
| `interrupt-on-disconnect` | `true` | 客户端断开即中断主脑（配合前端 `AbortController`） |
| `run-timeout` / `sse-timeout` | `10m` / `${AGUI_SSE_TIMEOUT:600000}` | 单轮与 SSE 超时 |
| `SSE_HEARTBEAT_MS` | 默认 `10000`（`:331`） | 心跳，防长连接被代理掐断 |

**(2) 五个类各管一段**（都在 `src/main/java/cn/gehealth/apm/agent/agui/`，共 1067 行）：

| 类 | 职责 | 配置动作 |
|---|---|---|
| `AguiAuthFilter` | 拦 `POST` 且路径含 `/agui/`，从 `Authorization` 解 JWT；`GET` 不拦（`:38-60`） | 注入 `JwtGuard`；401 返回 `{"message":"Token is required","code":"UNAUTHORIZED"}` |
| `AguiConfiguration` | 把已解析身份写进 RuntimeContext | 注册 resolver，读 `AguiAuthFilter` 放的两个 request attribute |
| `AguiContextAssembler` | 装域上下文：身份键、thread 会话、租户与额度、`plan/domains`（`:100-113`） | `identityResolver`/`userContextStore` 要接本项目真实用户体系；`SafeId` 校验 threadId |
| `PageContextMiddleware` | 把页面上下文注入系统提示 | 白名单控制哪些 `page_*` 字段能进提示，别让客户端塞任意内容 |
| `AguiTurnRecorder` / `RecordingAguiAgentAdapter` | 轮次落库、额度只在服务端结算 | 接本项目计费/审计；回灌轮不做准入（红线见 9.5） |

### 9.5 三条红线（动之前先记住）

1. **uid 只从 token 取**——`AguiAuthFilter` 解析，不信客户端传的 userId。
2. **额度只在服务端结算**——工具回灌轮不做准入检查（`RecordingAguiAgentAdapter`）；前端报多少轮都不参与扣费判断。
3. **余额不落客户端**——额度不足走 `RUN_ERROR` code `2003`，前端弹领取框；别把余额塞进 state 或 SSE 事件。

> 这三条正好对应本项目 AG-UI 专题的既有铁律："三 id 全后端下发，前端禁自造"。**两套体系在这点上完全一致**——凡是涉及身份与钱的东西，前端只做展示，不做决策。

### 9.6 落地到 `vite-react-demo`：建议路径

- **先 A 档打底**：在 `src/features/agent-ui/frontend/client/` 加一个 AG-UI 事件流 client，继续吃 `mock://`，把"十步速览"里的收帧/回灌环节在本项目演一遍。零外部依赖，风险最低。
- **再 B 档真连**：按 9.3 加 `vite.config.js` 代理，按 9.2 配接口/头/开关，`apm-agent` 本机起 `origin/agui`；前端 `AbortController` 对齐 `interrupt-on-disconnect`。
- **最后 C 档生产**：nginx 按 `/apm-agent` 反代（同域，`cors-enabled:false`），cookie `sample-ws-env` 切环境，真 JWT + 服务端额度结算，心跳 `SSE_HEARTBEAT_MS` 兜底。
- **守住本项目约定**：新增 client 走既有分层（frontend 不 import backend、shared 仅 bootstrap 跨界），编号注释按 FE/BE/SH 分区；**不新增 i18n 键**，中文直给；若新增路由记得在 `pageMeta.js` 登记 + `ssr-smoke.mjs` 加用例，否则守卫会红。

### 9.7 一页速查

| 层 | 缺什么就配什么 | 出处 |
|---|---|---|
| 前端常量 | `urls.aguiRun` + 循环后赋值 | `urls.js:614` |
| 前端开关 | `localStorage['sample-agent-agui']` | `flag.js` |
| 前端通信 | 裸 token 头 + `\n\n` 切帧 + 401 弹框 | `stream.js:9-66` |
| 前端代理 | Vite `server.proxy` 加 `/apm-agent` | 本项目 `vite.config.js:325` |
| 服务端路由 | `path-prefix: /agui` + `server-side-memory: true` | `application.yml:333-352` |
| 服务端鉴权 | `AguiAuthFilter` + `JwtGuard` | `AguiAuthFilter.java:38-60` |
| 服务端上下文 | `AguiContextAssembler` + `PageContextMiddleware` | 两文件 |
| 服务端计费 | `AguiTurnRecorder` + `RUN_ERROR 2003` | 决策 6 |
| 三条红线 | uid 从 token / 额度服务端 / 余额不落客户端 | 9.5 |

> 一句话收尾：老项目这套链路的"配置"不神秘——**前端五个常量、代理一条、服务端 yml 一段 + 五个类、红线三条**。难的不是配，是守住"身份和钱都在服务端"这条边界；这一点你自己的 `agent-ui` 分层其实已经站在同一边了。
