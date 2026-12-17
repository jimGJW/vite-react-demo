# AG-UI / A2UI 前后端分层学习手册
<!-- doc-time-meta -->
> 🕐 生成时间：2026-11-19 ｜ 最后升级修改：2026-12-15

> **页面分工（11/24）**：`/ag-ui`、`/a2ui` 只讲知识与协议流程；全部具体案例与「输入一句话」对话已独立到 `/ag-ui-cases`、`/a2ui-cases`。本文中出现「下方对话 / 底部案例库」的历史描述，均按此分工理解。


> 配套：`AG-UI-A2UI-LAYERS.md`（目录与调用链）、`AG-UI-A2UI-GUIDE.md`（协议与模块地图）、`AG-UI-A2UI-CASES.md`（20 个案例解释）。
> 本文只回答一件事：**写这个演示的每一行代码时，前端要注意什么、后端要注意什么，两边为什么不能混。**
> 演示入口：知识流程 `/ag-ui`、`/a2ui`，案例对话 `/ag-ui-cases`、`/a2ui-cases`；文档中心第 9 份；守卫：`tests/unit/agent-boundary.test.mjs` + `tests/unit/agent-learning.test.mjs`。

---

## 零、先记住一条判据

> **把 `backend/` 整个删掉、换成一台真的 Go / Node 服务，前端页面一行都不该改。**

所有 22 条注意点都是这一句的展开。判断某段代码该放哪，不要问「它是数据还是逻辑」，
要问「**它在浏览器进程里跑，还是在服务进程里跑**」：

| 问自己 | 答「是」就放 |
| --- | --- |
| 这段代码需要用户的输入、屏幕、React 状态吗？ | `frontend/` |
| 这段代码决定答案是什么、数字是多少、规则怎么算吗？ | `backend/` |
| 这段代码两边都要认，但自己不产生任何业务内容吗？ | `shared/` |

真实产品里，浏览器拿到的产物中**连一行后端源码都没有**。本演示因为要「不起服务也能跑」，
假后端也跑在浏览器进程里，所以额外用了 `shared/runtime.js` 做依赖注入槽位（见 SH-03）——
这是演示环境的妥协，不是产品架构；换真服务时这一层应当整体删除（见 SH-04）。

### 编号怎么读

源码里每个文件头都有一段注释，格式统一：

```text
【FE-01 · 前端学习注意点：只传意图，不传业务数据】
【BE-01 · 后端学习注意点：业务数值唯一真源】
【SH-01 · 契约层学习注意点：协议 stub 不含业务】
```

- `FE-xx` 只出现在 `frontend/` 与两个演示页，**只谈浏览器职责**；
- `BE-xx` 只出现在 `backend/`，**只谈服务职责**；
- `SH-xx` 只出现在 `shared/`，谈两侧共同链接的契约；
- 其他文件里引用写作「见 BE-01」，不带方括号，不另立定义。

`tests/unit/agent-learning.test.mjs` 会把源码里的 22 个编号与本文的 22 个条目做交叉校验：
少一条、多一条、编号串到对侧目录、条目缺要素，单测都会红。

---

## 一、前端要注意的 10 件事（浏览器进程）

> 本章只谈**浏览器该做什么、不该做什么**。这里不会出现「后端应该怎么实现业务」的说明——
> 前端本来就不该知道后端怎么实现。前端的终极职责只有四个字：**发请求、画界面**。

### FE-01 · 只传意图，不传业务数据

- **现象**：`frontend/client/turnClient.js` 的请求体只有 `input / scope / threadId / runId / surfaceId`。没有 `datasets`、没有关键词表、没有「我觉得该走哪个意图」。
- **为什么**：一旦把业务数据或路由判断塞进请求，服务端就不再是唯一决策方。换真 LLM、改口径、加权限校验时还得发前端版本，且客户端可以绕过规则。
- **判断标准**：请求体里出现任何一个业务数值或业务字段名，都说明分工漏了。前端允许携带的只有「用户说了什么」和「本轮会话标识」两类信息；鉴权走 header。
- **代码位置**：`src/features/agent-ui/frontend/client/turnClient.js`
- **真项目等价物**：`POST /api/agent/run` 的 body。
- **关联守卫**：`agent-boundary.test.mjs`「后端只信自己的数据集，前端伪造 datasets 改不了答案」。

### FE-02 · 首屏注水与 revalidate 是两件事

- **现象**：`useCatalog()` 的初始 state 来自 `readHydration()`（SSR 注入的目录快照），挂载后再发一次真请求刷新，并把来源标成 `http`。
- **为什么**：首屏 HTML 必须有内容、不能先空一帧；但注水数据可能过期，所以必须由 HTTP 再校验一次。只做前者会显示旧配置，只做后者会白屏闪一下。
- **判断标准**：`source` 能区分 `hydration` / `http`，两条路径的数据结构必须完全一致；页面**不许**针对其中一种写分支。
- **代码位置**：`src/features/agent-ui/frontend/hooks/useCatalog.js`、`shared/hydration.js`
- **真项目等价物**：Next.js 的 `getServerSideProps` + SWR `revalidateOnMount`。
- **关联守卫**：`agent-boundary.test.mjs`「浏览器与 SSR 冒烟都在挂载前完成运行时装配」。

### FE-03 · transport 与 payload 是两个正交维度

- **现象**：判别结果永远是一对值，如 `sse/agui`、`ndjson/a2ui`、`json/answer`。`transport` 回答「字节怎么传」，`payload` 回答「字节里装什么」。
- **为什么**：揉成一个 `format` 字符串后，遇到「`text/plain` 里其实是 SSE」或「JSON 里装的是 A2UI 消息」就表达不了，只能到处打补丁。
- **判断标准**：先定 transport，再定 payload。判据优先级固定为 **后端声明头 > Content-Type > 首块嗅探 > 兜底**，`by` 字段全程可追溯；`Content-Type` 说文本但首块是结构化数据时，信内容不信头（`sniff-over-ct`）。
- **代码位置**：`src/features/agent-ui/frontend/client/agentClient.js`
- **真项目等价物**：网关的 `Content-Type` 与业务协议头；网关改写 ct 是真实事故。
- **关联守卫**：`agent-client.test.mjs` 的 `resolveFormat` / `sniff-over-ct` 用例组。

### FE-04 · 数据接口与推理接口是两个服务

- **现象**：`dataClient` 取「哪份数字」，`turnClient` / `agentClient` 取「哪句回答」。两个客户端不共用 url，也不互相调用。
- **为什么**：混成一个接口后，权限、缓存、超时、降级策略全不一样却被迫同步——指标接口能缓存 5 分钟，推理接口一秒都不能缓存。
- **判断标准**：看 url 就能说出它属于哪个服务。页面默认路径只依赖推理接口；数据接口仅作为「业务数据也走接口」的演示保留（`mock://data/metrics`、`mock://data/ops`）。
- **代码位置**：`src/features/agent-ui/frontend/client/dataClient.js`
- **真项目等价物**：`GET /api/metrics`（指标服务）与 `POST /api/agent/run`（Agent 服务）。
- **关联守卫**：`agent-mock.test.mjs` 端点清单引用完整性。

### FE-05 · Hook 只搬运，不加工

- **现象**：`useCatalog()` 里除了「取字段 / 塞进 state」，没有任何 `filter` / `sort` / 字符串拼接，更没有「没有案例时补几条默认示例」。
- **为什么**：筛选规则、排序权重、默认文案一旦进入浏览器，就成了第二份业务口径。后端调整案例优先级必须发前端版本；更糟的是 SSR 首屏与 HTTP revalidate 会走出不同结果，属于最难查的「刷新前后不一样」。
- **判断标准**：页面要筛选，就筛选**接口给的字段**；规则本身仍来自后端。连「有几个案例」这种计数也只能 `catalog.workCases.length` 派生。
- **代码位置**：`src/features/agent-ui/frontend/hooks/useCatalog.js`
- **真项目等价物**：React Query / SWR 的 query 层，只负责缓存与失效。
- **关联守卫**：`agent-boundary.test.mjs`「六个页面文件都从 useCatalog 取内容」+「前端与页面里没有案例脚本 / 业务数值」。

### FE-06 · 默认路径必须走接口，流式只是另一种接法

- **现象**：默认提问发 POST 拿一份完整回合剧本，再本地逐帧播放；只有用户在「回答来源」里选了具体流式端点，才走真 SSE 归约。
- **为什么**：早期版本在 Hook 里现场 `buildTurn()` 造答案，看起来能跑，实际是把 Agent 服务编译进了浏览器；换真后端时整条链路要重写。
- **判断标准**：本文件不出现答案生成、意图匹配、案例命中的任何符号。两条路径的差别只在「字节怎么读」，不在「答案谁生成」。
- **代码位置**：`src/features/agent-ui/frontend/hooks/useAgUiChat.js`
- **真项目等价物**：调试 / 回放模式读 JSON 剧本，生产模式读 SSE 流。
- **关联守卫**：`agent-boundary.test.mjs`「前端不许出现后端业务函数定义」。

### FE-07 · 协议归约是纯函数，不是业务判断

- **现象**：`applyAgUiEvent(state, event)` 只把事件折成 run state，不认识「营收」「退款」，也不决定「该不该挂起」。
- **为什么**：归约器掺入业务语义后，同一份事件流在不同页面会归约出不同状态，协议失去可移植性，而且无法用零依赖单测覆盖。
- **判断标准**：输入相同事件序列，输出必须逐字相同；函数体内不允许 `Date.now()`、`fetch`、读 `ref`，也不允许 import `backend/`。
- **代码位置**：`src/features/agent-ui/frontend/protocol/aguiEvents.js`
- **真项目等价物**：Redux reducer / protobuf 解码器，属于 SDK 而非业务代码。
- **关联守卫**：`agent-ui.test.mjs` 的事件归并、交错到达、JSON Patch 用例组。

### FE-08 · 白名单渲染，动作只回传名字与上下文

- **现象**：组件类型先过 `a2uiCatalog` 白名单才渲染；用户点按钮时，组件只抛 `action.name + context`，不自己改数据、不自己发请求。
- **为什么**：服务端下发的 JSON 属于不可信输入。允许任意组件或内嵌回调，等于把模型输出当代码执行；让前端替后端决定「点了通过要改哪几张表」，业务规则就又漏回浏览器了。
- **判断标准**：`views/` 里不出现 `fetch`、不出现后端 import、不出现业务数字；组件拿不到也不该拿到「这个动作意味着什么」的知识。
- **代码位置**：`src/features/agent-ui/frontend/views/A2uiSurface.jsx`、`frontend/protocol/a2uiCatalog.js`
- **真项目等价物**：低代码渲染器的组件注册表 + 事件总线（只发事件名）。
- **关联守卫**：`agent-boundary.test.mjs`「views 只渲染」、`a2uiCatalog` 安全用例。

### FE-09 · 标识符只能来自后端（threadId / runId / surfaceId）

- **现象**：前端挂载时向 `POST mock://agent/session` 要一段会话，服务端回一个 `threadId`；此后每一轮请求都把它原样带回去。`runId`（一次运行）与 `surfaceId`（一个界面单元）也由服务端分配 —— 前端在请求里留空表示「你分配」，收到什么用什么。本地那份 threadId 只当「续用请求」的提示，服务端回传的值才是权威。
- **为什么**：会话 id 是服务端上下文（历史、权限、配额）的唯一钥匙。客户端自己造，等于把上下文归属权落到浏览器手里 —— 多标签页撞车、刷新接不上、还能伪造别人的会话 id 去读别人的上下文。`runId` / `surfaceId` 同理：界面叫什么、这一轮是哪一轮，都该由服务端命名，否则客户端就能自己「造」出一个不存在的界面实例。
- **判断标准**：前端代码里出现 `threadId: 'thr_xxx'` 字面量、或 `runId: \`run_${n}\`` / `surfaceId: \`chat_${n}\`` 这类自造写法，就是错的；三个 id 只能来自接口响应。服务端认得的 id 复用，认不出的当场换新的并回传，客户端照单全收。前端自己的 `turn.id`（React key）与 `scope` / `output`（请求参数）不算在内 —— 那些本来就属于浏览器。
- **归属域补充（scope）**：一段会话属于哪个页面（`agui` / `a2ui`）要**前后端都对得上** —— 前端本地存储**按 scope 分键**（`agent-ui-thread-id:agui` 与 `:a2ui` 各存各的），服务端复用时**校验 `session.scope`**，归属域不符就当不认识、当场换新。只做前端那道能被「直接改 localStorage / 手工调接口」绕过；只做后端那道，两个页面会互相把对方的会话顶掉。**两道都要有。**
- **代码位置**：`src/features/agent-ui/frontend/hooks/useAgentThread.js`、`frontend/client/sessionClient.js`、`frontend/client/agentClient.js`、`backend/agent/session.js`
- **真项目等价物**：`POST /api/agent/session` 的响应体，或首次 run 响应里的 `session` 字段；AG-UI 的 `RUN_STARTED` 帧里本来就自带 `threadId` / `runId`，A2UI 的 `createSurface` 里带 `surfaceId`。
- **关联守卫**：`agent-boundary.test.mjs`「前端不许自造标识符」、`agent-mock.test.mjs` 的会话端点用例（含归属域不符即换新）。

---

### FE-10 · 同一件事只判一次（mock 协议判定）

- **现象**：五个 client 都写过 `url.startsWith('mock://') || url.startsWith('/mock/')` 来决定要不要注入假 fetch，而且老注释还宣称「已收敛为唯一真源」——其实只是各自收敛了一份。
- **为什么**：判定规则一旦要改（加协议头、加白名单、支持真地址别名），漏改一处就会出现「这个页面走 mock、那个页面走原生 fetch」的静默分叉；这类分叉只在特定页面复现，排查成本极高。
- **判断标准**：`frontend/client/` 下只准 `mockUrl.js` 有 mock 协议判定实现，其余 client 一律 import；新增客户端也不许再写第二份。允许保留的是**导出别名**（如 `isMockEndpoint`），不是第二份实现。
- **代码位置**：`src/features/agent-ui/frontend/client/mockUrl.js`，调用方 `agentClient.js` / `catalogClient.js` / `dataClient.js` / `sessionClient.js` / `turnClient.js`
- **真项目等价物**：统一的 endpoint resolver / transport factory —— 由它决定用哪套实现，调用方只管发请求。
- **关联守卫**：`agent-boundary.test.mjs`「mock 协议判定只有一份实现（FE-10）」。

---

## 二、后端要注意的 8 件事（服务进程）

> 本章只谈**服务该做什么、不该做什么**。这里不会出现 React、useEffect、组件白名单——
> 服务端只认请求与字节。后端的终极职责是：**决定答案、决定数字、决定规则、决定怎么发**。

### BE-01 · 业务数值唯一真源

- **现象**：`backend/data/datasets.js` 里 7 份数据集（营收 / 新增 / 订单草稿 / 退款 / 发布 / 排班 / 风控）是全部业务数字的唯一出处。案例脚本、意图模板、文档示例、`GET /api/ops` 响应都从它取值。
- **为什么**：以前每个案例脚本把单号、金额、用例数直接写进文案，改一个数要同时改案例帧表、文档示例、意图回答三处；两处副本必然在某次迭代后对不上，而副本会被当成真值继续展示，属于静默错误。
- **判断标准**：把这里任意一个数字改掉，页面、文档、回答、案例回放应当一起变，且 `frontend/` 与两个演示页里搜不到这个数字。
- **代码位置**：`src/features/agent-ui/backend/data/datasets.js`
- **真项目等价物**：数据库 / 指标服务。
- **关联守卫**：`agent-boundary.test.mjs`「前端与页面里没有业务数值」、`agent-learning.test.mjs`「案例与数据集同源」。

### BE-02 · 内容数据也是后端资产

- **现象**：示例问题、输入框例句（`inputPlaceholder`）、案例库、场景脚本、协议示例、端点清单、业务域映射，全部由 `catalog.js` 装配后经 `GET /api/catalog` 下发。
- **为什么**：这些看起来像「界面文案」，但真实产品里由 CMS / 配置中心维护，运营要能不发版就改一条示例；写进页面就成了前端代码。
- **判断标准**：前端任何文件里都不该出现 chips 数组、案例常量或文档示例字符串；连「有几个案例」这种计数也只能从接口返回的数组长度派生。
- **代码位置**：`src/features/agent-ui/backend/data/catalog.js`
- **真项目等价物**：CMS + 配置中心 + 一次 SSR 注水，客户端再 revalidate。
- **关联守卫**：`agent-boundary.test.mjs`「六个页面文件都从 useCatalog 取内容」。

### BE-03 · 关键词表、回复模板、指标口径只在服务端

- **现象**：`INTENTS` 的 `keywords / examples / reply()` 全在 `backend/agent/intents.js`；`reply` 只接收服务端查好的 `datasets`，数字由它算，取不到就明说没有，绝不编。
- **为什么**：路由规则与话术是 Agent 服务的资产。放在前端既可被绕过，又会让「改一条话术」变成发版；口径（含税 / 剔除退款）更不能由客户端决定。
- **判断标准**：把任一条 keywords 或模板挪到 `frontend/` 即破坏边界。新增意图的关键词不得撞案例触发词，也不得吞掉基础应答示例——单测会逐条遍历验证。
- **代码位置**：`src/features/agent-ui/backend/agent/intents.js`（现有 7 类意图：营收 / 趋势 / FAQ / 点单 / 周报 / 售后指标 / 发布检查）
- **真项目等价物**：LLM 的路由模型 / function calling + 提示词模板管理后台。
- **关联守卫**：`agent-ui.test.mjs` 遍历 `AGENT_INTENTS` 的路由与答案自检。

### BE-04 · 三层路由，且只信自己的数据库

- **现象**：`runAgent()` 依次查「实战案例 → 精准意图 → 基础应答」，命中层写进 `layer` 返回；`datasets` 直接取服务端 `DATASETS`，**忽略入参**。
- **为什么**：如果采信请求里带的 `datasets`，客户端就能伪造指标让 Agent 说出任意结论——这不是显示问题，是数据完整性问题。
- **判断标准**：`options.datasets` 传什么都不影响输出；任意输入都有答案，不存在「没有匹配就返回空」的分支。
- **代码位置**：`src/features/agent-ui/backend/agent/index.js`
- **真项目等价物**：`POST /api/agent/run` 的 handler，内部才去查库 / 调 LLM / 走权限。
- **关联守卫**：`agent-boundary.test.mjs`「伪造 datasets 改不了答案」。

### BE-05 · 预录剧本必须按本轮重绑 id

- **现象**：案例脚本里写死 `threadId / runId / surfaceId`，进对话时由服务端重新绑定，HITL 与按钮的续跑剧本同样要重绑。
- **为什么**：不重绑 AG-UI 会出现「本轮 run 与事件头对不上」，A2UI 会让第二轮骨架覆盖第一轮；增量消息不重绑更会被归约器静默丢弃，表现为「点了按钮没反应」，不报错、最难查。
- **判断标准**：重绑只改 id，帧数、时间轴、内容都不许变；`approve` / `reject` 两条续跑流各自独立，且都要能折叠成完成态。
- **代码位置**：`src/features/agent-ui/backend/agent/workCaseChat.js`
- **真项目等价物**：服务端按 requestId 组装事件流，历史轮次在库里冻结快照。
- **关联守卫**：`agent-ui.test.mjs` 的重绑与续跑用例组。

### BE-06 · 端点目录是后端配置，不是前端下拉数组

- **现象**：`url / kind / fixture / profile` 一份清单（现 24 个端点），服务端按它组装响应，前端的「回答来源」下拉只是把接口返回的清单画出来。
- **为什么**：前端硬编码一份端点列表，等于把服务拓扑写死在 bundle 里；灰度新增一个端点、下线一个旧端点都得发版。
- **判断标准**：新增端点只改 `endpoints.js`（必要时加 `server.js` 的 kind 分支），页面下拉自动多一项，前端零改动。
- **代码位置**：`src/features/agent-ui/backend/transport/endpoints.js`
- **真项目等价物**：服务注册发现 / API 网关路由表 / 配置中心。
- **关联守卫**：`agent-mock.test.mjs` 端点字段、URL 唯一、引用完整性。

### BE-07 · 后端有权无视协商，前端以实际返回为准

- **现象**：前端通过 `Accept` / `X-Agent-Output` / `body.output` 表达期望形态，服务端仍按自己的 `kind` 与 `profile` 决定发什么，甚至改写响应头。
- **为什么**：协商是「请求」不是「命令」；网关会改 `Content-Type`，服务也可能因为降级、灰度、限流临时换形态。
- **判断标准**：响应头、分块节奏、协议声明都由服务端算。演示里故意提供谎报头、断流、空 body、挂死、限流等档位，用来演练前端容错。
- **代码位置**：`src/features/agent-ui/backend/transport/server.js`、`profiles.js`
- **真项目等价物**：路由层 + 序列化层 + 反向代理；前端不能假设 ct 一定可信。
- **关联守卫**：`agent-client.test.mjs` 的四层判别、`agent-mock.test.mjs` 的六种异常。

### BE-08 · 取消连接要 error，不能 close

- **现象**：模拟断流 / 超时用 `controller.error(new DOMException(..., 'AbortError'))`，不用 `controller.close()`；取消后还要让 `wire` 标成 `none`。
- **为什么**：`close()` 表示「正常读完」，上层会把半截响应当成完整结果继续渲染，界面不报错但数据缺一半；只有错误才能让 fetch 的 promise reject。
- **判断标准**：任何「中途停止」的路径都必须产生 `AbortError`，且不留 `[DONE]`、不发 `RUN_FINISHED`。
- **代码位置**：`src/features/agent-ui/backend/transport/fetch.js`
- **真项目等价物**：`AbortController` / `ReadableStream.cancel` / 网关 504。
- **关联守卫**：`agent-client.test.mjs` 的超时与取消用例、`agent-mock.test.mjs` 的 `drop` 档位。

---

## 三、两侧共同契约 4 件事（`shared/`）

> 这一层最容易被写成「什么都往里塞的公共工具目录」。判据很硬：
> **它只放两侧都要认的形状，不放任何一侧的业务内容。**

### SH-01 · 协议 stub 不含业务

- **现象**：`toAguiFrames` / `toA2uiMessages` 只做「一份 answer → 两种协议字节」，不认识关键词、不查数据、不决定答案内容。
- **为什么**：前后端都要链接这一层；一旦掺入业务，浏览器会被塞进服务端规则，服务端也会被绑上前端的渲染假设。
- **判断标准**：`shared/` 下除 `bootstrap.js` 外，任何文件都不许 import `backend/` 或 `frontend/`。
- **代码位置**：`src/features/agent-ui/shared/encoder.js`
- **真项目等价物**：protobuf / OpenAPI 生成的 SDK stub，由 schema 编译而来。
- **关联守卫**：`agent-boundary.test.mjs`「shared 只有 bootstrap 可以跨进程边界」。

### SH-02 · 注水键名是两侧共同的约定

- **现象**：`window.__AGENT_CATALOG__` 的键名与数据结构只在这里定义一次，服务端模板写、浏览器 Hook 读，两边 import 同一个常量。
- **为什么**：各写一份字符串字面量，改名时只会改到其中一侧，表现为「本地好好的，SSR 首屏是空的」，且没有任何报错。
- **判断标准**：键名不许在别处再出现字符串常量；读不到注水要有空结构兜底，不能让页面因缺少 window 数据而崩。
- **代码位置**：`src/features/agent-ui/shared/hydration.js`
- **真项目等价物**：SSR 的 `__INITIAL_STATE__` / dehydrate 协议。
- **关联守卫**：`agent-boundary.test.mjs`「挂载前完成运行时装配」。

### SH-03 · 依赖注入，而不是依赖导入

- **现象**：`runtime.js` 是一个纯槽位，前端 client 调 `getMockFetch()` 拿实现，既不知道它来自 `backend/`，也不知道它是否真在发网络包。
- **为什么**：本仓库要在不起服务的前提下把前后端演完整，假后端只能跑在浏览器进程里；若各处直接 import 后端传输层，物理分层就名存实亡。
- **判断标准**：`runtime.js` 零 import、零业务、零数据；未装配时返回 `null`，调用方自动退回原生 fetch。
- **代码位置**：`src/features/agent-ui/shared/runtime.js`
- **真项目等价物**：DI 容器 / 测试替身；换真服务时删掉一行装配即可。
- **关联守卫**：`agent-boundary.test.mjs` 的槽位行为用例。

### SH-04 · 这是唯一允许跨进程边界的文件

- **现象**：只有 `bootstrap.js` 同时 import `backend/` 的 fetch 工厂与 `data/catalog`，在 React 挂载前完成「装假后端 + 首屏注水」两件事。
- **为什么**：演示环境没有服务端模板，必须有一个装配点；但它若被业务代码引用，边界就破了，所以必须唯一且可整体删除。
- **判断标准**：删掉本文件与 `main.jsx` / `ssr-smoke.mjs` 里的 `bootstrapRuntime()` 调用，前端应能直接指向真服务，其余文件一行不改。
- **代码位置**：`src/features/agent-ui/shared/bootstrap.js`
- **真项目等价物**：SSR 模板 + 服务端入口的初始化代码，浏览器产物里不存在。
- **关联守卫**：`agent-boundary.test.mjs`「shared 只有 bootstrap 可以跨」。

---

## 四、最容易搞混的 8 组对照

| 看起来像 | 实际属于 | 判断依据 | 相关编号 |
| --- | --- | --- | --- |
| 事件归约器决定了「这轮有没有挂起」 | 前端纯函数 | 挂起是服务端**不发** `RUN_FINISHED` 造成的，归约器只是照实折叠 | FE-07 / BE-05 |
| 组件白名单是「后端配置」 | 前端安全边界 | 白名单限制的是浏览器能执行什么，属于 SDK | FE-08 |
| 案例库、示例问题是「界面文案」 | 后端内容数据 | 运营要能不发版就改，来自 CMS | BE-02 / FE-05 |
| 关键词表放前端能「少一次请求」 | 后端业务资产 | 规则可被绕过，且改话术要发版 | BE-03 / FE-01 |
| 图表数值写进页面能「加载更快」 | 后端数据 | 两处副本必然对不上，且前端会被当真值展示 | BE-01 |
| 「后端只回一段文本」要前端自己包协议 | 前端桥接，不是业务 | `answer → 帧/消息` 是编码，不是生成答案 | FE-03 / SH-01 |
| `mock://` 需要前端 import 后端传输层 | 运行时注入 | 真实浏览器根本拿不到后端源码 | SH-03 / SH-04 |
| 按钮点了要前端改 dataModel 才「有反馈」 | 后端补发增量 | 前端改数据等于替后端做业务判断 | FE-08 / BE-05 |

一句话总结这一章：**凡是「决定内容」的都在后端，凡是「决定怎么显示 / 怎么读字节」的都在前端；
凡是「两边都得认的形状」在 shared，而且 shared 不能存内容。**

---

## 五、改一行代码前的自检清单

按顺序问自己，任意一条答不上来就先停手：

1. 我改的这个数字 / 文案 / 规则，用户能不能通过不发前端版本就改掉？**不能 → 它不该在前端。**（BE-01 / BE-02）
2. 这段代码放到一台没有浏览器的服务器上能跑吗？**能跑却写在 `frontend/` → 放错了。**（零、FE-06）
3. 我在页面里写的这个数，是从接口返回的数组 / 字段派生的吗？**写死的 → 改成派生。**（FE-05）
4. 我新增的业务判断，前端有没有必要知道？**没有必要 → 只回结果，不回规则。**（FE-01 / BE-04）
5. 我 import 的这个文件，和我在同一进程吗？**跨了进程 → 改用接口或注入槽位。**（SH-03 / SH-04）
6. 我写的这段注释，是「前端注意点」还是「后端注意点」？**两边混着写 → 拆开，并补对应编号。**（零）

---

## 六、换成真后端时，两侧各自要改什么

| 层 | 前端要改 | 后端要改 |
| --- | --- | --- |
| 目录 / 配置 | 不改动（`catalogClient` 的 url 换成 `/api/catalog`） | 把 `catalog.js` 换成 CMS 查询 |
| 提问 | 不改动（`turnClient` 的 url 换成 `/api/agent/run`） | 把 `runAgent()` 换成真 LLM / 检索 / 权限 |
| 业务数据 | 不改动 | 把 `DATASETS` 换成数据库 / 指标服务 |
| 案例与场景 | 不改动 | 把 `workCases/` 换成内容库表 |
| 传输 | 不改动（`agentClient` 已按真实返回判别） | 提供 SSE / NDJSON / JSON 三种真实响应与正确响应头 |
| 运行时装配 | **删掉** `main.jsx` 的 `bootstrapRuntime()` 与 `shared/bootstrap.js` | 不需要（本来就不在浏览器里） |
| 首屏注水 | 保留 `readHydration()`，改由 SSR 模板写入 | SSR 模板输出 `window.__AGENT_CATALOG__` |
| 守卫 | 不改动（断依赖注入后，边界守卫只会更严格） | 不改动 |

关键信号：**前端那一列几乎全是「不改动」**。如果换真后端时需要改页面组件或 Hook，说明分层还没做干净。

---

## 七、新增一个业务场景的标准流程

11/13 新增的 4 个场景（售后退款审核、发布前回归、周末值班调整、风控预警处置台）
就是严格照这个流程做的，可以作为模板：

1. **数据先行**：在 `backend/data/datasets.js` 加一份数据集，所有数字 / 判定结果只写一次。（BE-01）
2. **业务域登记**：在 `BUSINESS_DOMAINS` 加一行映射，目录接口自动下发，文档页表格自动多一行。（BE-02）
3. **接口**：需要独立服务时在 `endpoints.js` 加端点、`server.js` 加 kind 分支。（BE-06 / BE-07）
4. **精准回答**：在 `intents.js` 加意图，`reply()` 从 `datasets` 算文案；关键词避开案例触发词与基础应答示例。（BE-03）
5. **案例脚本**：AG-UI 用 `timeline()` 生成帧表（**1.0 口径：`RUN_STARTED` 带 `protocolVersion`、`RUN_FINISHED` 带 `outcome`**），A2UI 用 `createSurface → updateComponents → updateDataModel` 三段（**1.0 口径：每条消息带 `version: "1.0"`**）；**引用数据集，不抄数字**。
6. **闭环动作**：涉及资金 / 不可逆操作必须 HITL 挂起并给 `resume` / `reject` 两条流；A2UI 按钮的 `replies` 键必须能在某个 `Button.action.name` 里找到。（BE-05 / FE-08）
7. **目录装配**：案例加进 `*_WORK_CASES` 数组，`catalog.js` 自动下发，页面案例库与文档表格自动跟随，前端零改动。
8. **守卫**：同步 `agent-ui.test.mjs` 的案例数量、`agent-mock.test.mjs` 的端点数量；跑一遍「20 句原话都能命中自己」。
9. **文档**：`CASES.md` 加一节（痛点 / 用户说 / Agent 做 / 事件形状 / 前后端分工 / 可复用到），`LAYERS.md` 与 `FEATURES.md` 同步计数。
10. **回归**：`npm test` → `eslint` → `build` → `test:ssr` → `test:browser`。

一句话：**加场景只动 `backend/` 与文档，不动页面**。这正是「页面只包括功能」的可执行版本。

---

## 八、守卫怎么保证注释与文档不脱节

`tests/unit/agent-learning.test.mjs` 把本文变成可执行约束：

| 检查 | 防的是什么 |
| --- | --- |
| 源码 22 个编号 ↔ 本文 22 个 `###` 条目，集合完全相等 | 注释加了没写文档、文档写了没写注释 |
| 每个编号恰好一个定义点，且 FE 在 `frontend/`、BE 在 `backend/`、SH 在 `shared/` | 前后端注意点串台 |
| 每条文档条目含「现象 / 判断标准 / 真项目等价物 / 关联守卫」 | 注释退化成一句口号 |
| 新增案例的原话都能从输入框命中自己，通用示例不被抢走 | 加了场景却用不了 |
| 案例脚本的业务数字能在 `DATASETS` 里找到 | 场景里又抄了一份数字 |
| `GET /api/ops` 真返回四份运营数据集 | 数据接口只是摆设 |

`agent-boundary.test.mjs` 的 20 条守卫继续负责**依赖方向**：`frontend/` 不 import `backend/`，
`backend/` 不 import `frontend/`，`shared/` 只有 `bootstrap.js` 可跨，页面零业务符号。

另外三处**未编号的内容层注意点**（不占用 FE/BE/SH 编号体系）：知识点与回答规则属于后端内容资产（`backend/data/aiContent/`）；前端只保留通用规则执行器，不复制关键词；乐享知识库条目经接口下发，页面不拼链接、不存正文副本。对应新增 3 条边界守卫（六页统一走目录 / 前端无规则 / 乐享内容随目录下发）。

---

## 九、22 条编号速查

| 编号 | 一句话 | 定义文件 |
| --- | --- | --- |
| FE-01 | 只传意图，不传业务数据 | `frontend/client/turnClient.js` |
| FE-02 | 首屏注水与 revalidate 是两件事 | `frontend/hooks/useCatalog.js` |
| FE-03 | transport 与 payload 正交 | `frontend/client/agentClient.js` |
| FE-04 | 数据接口 ≠ 推理接口 | `frontend/client/dataClient.js` |
| FE-05 | Hook 只搬运，不加工 | `frontend/hooks/useCatalog.js` |
| FE-06 | 默认路径必须走接口 | `frontend/hooks/useAgUiChat.js` |
| FE-07 | 协议归约是纯函数 | `frontend/protocol/aguiEvents.js` |
| FE-08 | 白名单渲染，动作只回名字 | `frontend/views/A2uiSurface.jsx` |
| FE-09 | 标识符只来自后端 | `frontend/hooks/useAgentThread.js` |
| FE-10 | 同一件事只判一次 | `frontend/client/mockUrl.js` |
| BE-01 | 业务数值唯一真源 | `backend/data/datasets.js` |
| BE-02 | 内容数据也是后端资产 | `backend/data/catalog.js` |
| BE-03 | 关键词表 / 模板 / 口径只在服务端 | `backend/agent/intents.js` |
| BE-04 | 三层路由，只信自己的库 | `backend/agent/index.js` |
| BE-05 | 预录剧本按本轮重绑 id | `backend/agent/workCaseChat.js` |
| BE-06 | 端点目录是后端配置 | `backend/transport/endpoints.js` |
| BE-07 | 后端有权无视协商 | `backend/transport/server.js` |
| BE-08 | 取消连接要 error 不能 close | `backend/transport/fetch.js` |
| SH-01 | 协议 stub 不含业务 | `shared/encoder.js` |
| SH-02 | 注水键名是共同约定 | `shared/hydration.js` |
| SH-03 | 依赖注入而非依赖导入 | `shared/runtime.js` |
| SH-04 | 唯一允许跨进程边界的文件 | `shared/bootstrap.js` |

---

## 增量补记（2026-12-04）

- **<mark>12/03</mark> · Vue 侧协议页**：Vue 子应用新增 <mark>`/ai/ag-ui`、`/ai/ag-ui-cases`、`/ai/a2ui`、`/ai/a2ui-cases` 四页</mark>（`/ai/chat` 为旧入口别名）。前端注意点同样适用：<mark>Vue 端数据本地内置是有意为之</mark>，不要把「本地数据」当成可以回流的业务逻辑。
- **<mark>12/04</mark> · 聊天体验升级**：<mark>`UpgradeTab` 为 `/ag-ui`、`/a2ui`、`/chatbot` 共用</mark>；<mark>A2UI 案例对话补流式吸底跟随</mark>；<mark>推荐问三池按 id 去重</mark>。三条都是视图层约定，未新增 FE/BE/SH 编号。
- 完整六项能力见 `docs/CHATBOT-FEATURES-REUSE.md`。
