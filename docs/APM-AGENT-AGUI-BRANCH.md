# apm-agent · agui 分支代码解析：功能作用与使用方式

<!-- doc-time-meta -->
> 🕐 生成时间：2026-12-15 ｜ 最后升级修改：2026-12-15

> 本文解析 `apm-agent` 仓库的 **`agui` 分支**（HEAD `9eba9a5`），回答三件事：这个分支是什么、代码有哪些功能、怎么把它跑起来用起来。
>
> 取证口径：全部基于 `git show agui:<path>` 逐文件读取，不切换工作分支、不运行服务。所有结论带 `file:line`。配套阅读：完整链路见 `docs/AGUI-MOBILE-OLD-FULLCHAIN.md`，两分支对照见 `docs/APM-AGENT-BRANCHES-COMPARE.md`。

---

## 目录

- [第一章 · 一句话定性](#第一章--一句话定性)
- [第二章 · 分支关系：agui 是 master 的祖先](#第二章--分支关系agui-是-master-的祖先)
- [第三章 · 技术栈与工程结构](#第三章--技术栈与工程结构)
- [第四章 · 13 个业务域](#第四章--13-个业务域)
- [第五章 · 一次问答的执行链路](#第五章--一次问答的执行链路)
- [第六章 · agui 分支特有：AG-UI 通道](#第六章--agui-分支特有ag-ui-通道)
- [第七章 · REST API 全清单](#第七章--rest-api-全清单)
- [第八章 · 怎么跑起来（使用方式）](#第八章--怎么跑起来使用方式)
- [第九章 · 配置速查](#第九章--配置速查)
- [第十章 · 安全、记忆与运维](#第十章--安全记忆与运维)

---

## 第一章 · 一句话定性

`apm-agent` 是 **Spring Boot 3.3.4 + AgentScope Java 2.0.4 写的医疗设备资产管理（APM）多域智能问答后端**：把医院设备科日常业务（维修、保养、资产、计量、盘点、不良事件……13 个域）统一到一个自然语言入口，背后用真实 API / SQL / 知识库取数。

`agui` 分支在这个基础上加了一条 **AG-UI 通道**：除原有 `/chat/stream` SSE 问答外，多了一个 `POST /agui/run` 出口——主脑跑在服务端，浏览器通过 `page_*` 外部工具"动手"操作页面并把结果回灌，形成"服务端思考 + 浏览器执行"的多轮协作。

```
浏览器 ──/chat/stream(SSE)──┐
       ──/agui/run(SSE)────┼──► Spring Boot(/api/apm/agent)
                            │      ├─ router：TurnRouter 合并裁判 → 域路由
                            │      ├─ agentscope：HarnessAgent ReAct 循环 → 子 Agent
                            │      ├─ agui：AG-UI 装配 / 鉴权 / 页面上下文（本分支主线）
                            │      ├─ tool：API 编排 / SQL / 知识检索
                            │      └─ governance：配额 / 确认门 / 脱敏 / 数据围栏
                            ▼
                   DashScope LLM + APM Gateway(13域API) + DaVinci SQL + ChromaDB + WeKnora MCP
```

核心设计（类注释口径）：
- **Agent 单例 + 每请求 RuntimeContext**：`HarnessAgent` 单例，身份/租户按请求注入，不按用户建 Agent。
- **YAML 驱动工具注册表**：每域一份 `registries/*.yaml`，启动加载，`POST /registry/reload` 热重载（新文件校验失败不破坏运行中的注册表）。
- **JWT pass-through**：网关验签，本服务只解 payload 取身份，调下游 API 时原样透传用户 JWT。
- **按 (userId, sessionId) 的 Working Memory**：seenValues / orgContext / fanoutBudget 轮内状态隔离。

---

## 第二章 · 分支关系：agui 是 master 的祖先

这是使用本项目时**最容易踩的坑**，先把关系说死：

```
9eba9a5 (agui HEAD, origin/agui)  ← merge-base(master, agui) 就是它自己
   │
   └─► … master 后续 29+ 提交 …
         20f1b8a (master HEAD, origin/master)
```

- `git merge-base master agui` 的结果 = `9eba9a5` = agui 分支 HEAD。
- 结论：**agui 分支完全被 master 包含**，master 领先 agui；agui 不是"更新的功能分支"，而是 master 历史上的一个快照点。
- 数量对比：agui 主代码 178 类 / 测试 118 类；master 主代码 184 类 / 测试 127 类。master 多出 6 个主类 + 9 个测试类。

| | agui 分支 | master 分支 |
|---|---|---|
| HEAD | `9eba9a5` | `20f1b8a` |
| 主代码类 | 178 | 184 |
| 测试类 | 118 | 127 |
| 13 域注册表 | 13 份 | 13 份 |
| AG-UI 6 基础类 | 全有 | 全有（且增强） |
| AGUI yml 块 | 有 | 有（多 2 参数） |

> **使用建议**：如果要部署/二次开发，应以 **master 为准**（含全部修复）；agui 分支的价值在于"AG-UI 通道刚接入时最干净的形态"，适合对照学习和回溯协议接入过程。

---

## 第三章 · 技术栈与工程结构

| 项 | 内容 | 出处 |
|---|---|---|
| 语言 / JDK | Java 17（`-parameters` 开启） | `pom.xml` |
| 框架 | Spring Boot 3.3.4（Web + Actuator） | `pom.xml:28` |
| Agent 框架 | AgentScope Java 2.0.4（`agentscope-harness` + DashScope 扩展 + `agentscope-agui-spring-boot-starter`） | `pom.xml:18,39-71` |
| HTTP 客户端 | OkHttp 4.12.0（显式排除 AgentScope 拖入的 okhttp 5.x，规避 `okio` NoSuchMethodError） | `pom.xml:20,109` |
| 序列化 | Jackson 2.17.2 | `pom.xml:21,79-85` |
| 测试 | JUnit 5.10.3 + MockWebServer 4.12 | `pom.xml:128-135` |
| 日志 | SLF4J 2.0.13 + Logback 1.5.6（`cn.gehealth.apm.agent` 默认 INFO，用户消息含 PHI 不打 DEBUG） | `pom.xml:116-122`、`application.yml:355` |

**包结构**（`src/main/java/cn/gehealth/apm/agent/`，括号为类数）：

| 包 | 数 | 职责 |
|---|---|---|
| `router` | 44 | **路由子系统**：TurnRouter 合并裁判、IntentClassifier、DomainRouter、ClarifyGate、shadow 影子评估、evidence 证据体系 |
| `knowledge` | 22 | RAG：ChromaClient、DashScopeEmbedder、WeknoraKnowledgeSource（MCP）、引用锚点/扩写/过滤、PageGuide |
| `agentscope` | 14 | HarnessAgent 工厂、AgentPool、域上下文中间件、TurnPlanner、校验/反馈/编排交接 |
| `memory` | 13 | 会话内存：STM/LTM/UPM、WorkingMemory、TurnSummary |
| `web` | 11 | REST 层：同步 chat、SSE 流式、历史、配额、鉴权、知识代理、UI embed |
| `governance` | 10 | 配额、域开关、确认门、脱敏、限流、拒答 |
| `registry` | 9 | YAML 注册表加载与模型 |
| `observability` | 7 | 指标、registry/reload、sessions/cleanup |
| `tool` / `agui` | 6 / 6 | 工具桥；AG-UI 装配/鉴权/上下文（本分支主角） |
| `watch` / `security` | 5 / 5 | 关注与主动推送；DataFence 数据围栏、身份解析、SafeId |
| `preflight` / `persistence` / `llm` / `auth` | 4 / 4 / 4 / 3 | 预检、持久化、LLM 封装、JWT |
| `domain/sql` / `sql` / `rest` / `config` / `executor` / `http` | — | DaVinci SQL、只读校验、响应包装、Bean 装配、API 执行器、出站 HTTP |

---

## 第四章 · 13 个业务域

路由域码固定 `D0–D13`（`registries/*.yaml`，13 份）：

| 域码 | 业务范围 |
|---|---|
| D0_CONTEXT | **不参与业务问答**：组织树 UID 溯源，所有 `source:derived` 参数的合法来源；受保护不可热关 |
| D1_WORKORDER | 维修工单：查询/统计/排名/趋势、排班、备件审核 |
| D2_ASSET | 设备资产：搜索、分类树统计、科室分布 |
| D3_PM_ORDER | 保养工单：列表、完成率、科室分布 |
| D4_ALLOCATION | 调剂借调：集中调剂、科室借调、无人值守借用 |
| D5_REPORT | 报表看板（跨域卡片，如超期未计量 TOP5） |
| D6_COMMON | DaVinci SQL 兜底域（受保护）：API 拿不到的数据走 SQL 直查 |
| D7_WECHAT_SUMMARY | 微信端卡片概览：设备/报修/保养/调剂/不良事件计数 |
| D8_DAILY_CHECK | 护理站日常检查：汇总、检查单列表与完成情况 |
| D9_ADVERSE_EVENT | 不良事件：上报/审核概览、产品信息维护 |
| D10_PERFORMANCE | 绩效域 |
| D11_INVENTORY | 盘点与备件库存：盘点单/进度、到货安装、验收、出入库 |
| D12_KNOWLEDGE_BASE | 物理设备知识库（RAG）：故障诊断、手册、错误码、维修步骤 |
| D13_MEASURING | 计量管理：证书、检定结论/合格率、计量工单、超期计量 |

每份 YAML 声明 `domain`、`description`、`object:`（词面→路由证据）、`operations`、工具清单（name/description/参数 schema）。D0/D6 受保护；其他域可运行级开关（`POST /domains/switches`，落盘 `domain-switches.json`），部署级还有 `TOOLS_DISABLED_DOMAINS` 整域丢弃。

---

## 第五章 · 一次问答的执行链路

1. **入口**：`POST /chat`（同步）或 `POST /chat/stream`（SSE，心跳 10s、`POST /chat/stopGenerating` 可中断）。
2. **配额**：`QuotaManager.checkAndConsume`（每日 50 问/用户，0 点 cron 重置，提醒幂等）。
3. **路由（LLM-first）**：`TurnRouter` 一次 LLM 调用同时给意图/任务/域/是否澄清（预算 `ROUTER_TURN_TIMEOUT_MS=9000`）；规则引擎降为同轮证据与兜底，**绝不用规则候选冒充裁判裁决**。
4. **ReAct 执行**：`HarnessAgent`（`ApmAgentFactory` 构建，`maxIters=10`）按工具清单循环；`DomainSubagents` 把每域映射为子 Agent（知识域只挂 `knowledge_search`，业务域挂 shared tools + `RequestOrchestrationTool`）。
5. **取数腿**：`RegistryExecutor` 持用户 JWT 调 APM Gateway 业务 API；`source:derived` 的 UID 必须先从 D0 `orgTreeVisible` 拿；拿不到走 D6 DaVinci SQL（只读校验、max-rows=1000）。
6. **知识腿（D12）**：`KnowledgeRetriever` → ChromaDB 向量检索 + WeKnora MCP 手册库 → `AnchorCitationEnforcer`/`KnowledgeCitationExpander` 做精确溯源。
7. **治理与出站**：ConfirmGate 确认门、AnswerRedactor/StreamingRedactor 脱敏、OutboundThrottle 限流、DataFence 字段级围栏。
8. **记忆**：每轮结束异步做"主体+结论"摘要；会话/偏好/LTM 落 `STATE_DIR`。

---

## 第六章 · agui 分支特有：AG-UI 通道

这是本分支相对 master 之前基线的**全部增量**——6 个类 + starter 依赖。

### 6.1 依赖与出口

- `pom.xml:52-54` 引入 `agentscope-agui-spring-boot-starter`（2.0.4），它提供 `POST /agui/run` 端点（走 starter，不在本项目的 Controller 里）。
- `application.yml:333-352` 的 `agentscope.agui` 块：`path-prefix: /agui`、`default-agent-id: apm-agent-scope`、`server-side-memory: true`、`max-thread-sessions: 256`、`session-timeout-minutes: 30`、`cors-enabled: false`、`emit-tool-call-args/state-events: true`、`interrupt-on-disconnect: true`、`run-timeout: 10m`、`sse-timeout: 600000`。

> `server-side-memory: true` 是关键：按 `(userId, threadId)` 各持一个 Agent 实例，避免实例级 `StreamingHook` 把并发会话的流串在一起。

### 6.2 六个类各管什么

| 类 | 职责 | 关键代码 |
|---|---|---|
| `AguiAuthFilter` | 拦 `POST` 且 path 含 `/agui/`；从 `Authorization` 解 JWT，`GET` 不拦；401 返 `{"message":"Token is required","code":"UNAUTHORIZED"}` | `shouldNotFilter`/`doFilterInternal:38-60` |
| `AguiConfiguration` | 把已解析身份写进 RuntimeContext，注册 resolver 读 Filter 放的两个 request attribute | 类注释 + resolver |
| `AguiContextAssembler` | 装域上下文：identityKey、sessionId（SafeId 校验）、tenantUid/fence、`plan/domains`、SubjectPackets | `build():100-113`、`sessionIdOf():260-265` |
| `PageContextMiddleware` | 把页面上下文注入系统提示 | 白名单控制字段 |
| `AguiTurnRecorder` | 轮次落库、额度只在服务端结算 | 见 AGUI 全链路文档决策 6 |
| `RecordingAguiAgentAdapter` | SSE 事件录制/适配 | 类注释 |

### 6.3 身份与额度三条不变量

1. uid 只从 token 取（`AguiAuthFilter`），不信客户端传的 userId。
2. 额度只在服务端结算，工具回灌轮不做准入（`RecordingAguiAgentAdapter`）。
3. 余额不落客户端，额度尽回 `RUN_ERROR` 2003，前端弹领取框。

> 这三条和本项目 `vite-react-demo` 的 AG-UI 专题铁律"三 id 全后端下发、前端禁自造"完全同向——涉及身份与钱，前端只展示不决策。

---

## 第七章 · REST API 全清单

context-path = `/api/apm/agent`（`application.yml:4-13`）。

| 控制器 | Endpoint | 功能 |
|---|---|---|
| ChatController `/chat` | `POST /chat`、`GET /chat/domains` | 同步问答、域清单 |
| StreamingChatController `/chat` | `POST /chat/stream`、`GET /chat/stream/health` | SSE 流式问答、健康检查 |
| ChatHistoryController `/model` | `GET /historyList`、`GET /detailList`、`POST /commentStatus`、`POST /share`、`GET /shareMessage`、`DELETE /share/{id}`、`POST /stopGenerating`、`DELETE /deleteHistoryInf` | 历史/评价/分享/停止 |
| AuthController `/auth` | `GET /validate`、`GET /usage`、`GET /userUsage` | 令牌校验与用量 |
| QuotaController | `GET /quota/status` | 当日配额 |
| WatchController | `POST /watch/items`、`DELETE /watch/items/{type}/{id}`、`GET /proactive/candidates` | 关注与主动推送 |
| ContextController `/context` | `POST /turns`、`GET /turns` | 工具腿轮次上报/快照 |
| PageGuideController `/knowledge` | `POST /page-guides` | 页面操作语料 |
| KnowledgeProxyController `/knowledge/proxy` | `GET` | WeKnora 文件 URL 代理 |
| ObservabilityController `/` | `GET /metrics`、`/metrics/prometheus`、`/stats`、`POST /registry/reload`、`GET|POST /domains/switches`、`DELETE /memory/{userId}`、`POST /sessions/cleanup` | 管理端（管理员校验） |
| UiEmbedController | `GET /ui/embed-config` | iframe 嵌入白名单配置 |
| PreflightController `/preflight` | `POST /preflight` | 部署健康预检 |
| **AG-UI starter** | `POST /agui/run` | **本分支新增出口**（starter 提供） |
| Actuator | `/actuator/health|info|metrics` | 探活（shutdown 禁用） |

---

## 第八章 · 怎么跑起来（使用方式）

### 8.1 本机无 Docker（最快）

仓库自带 `run-local.sh`，已按 macOS 配好 JDK 17 与 Maven：

```bash
cd /path/to/apm-agent
cp .env.example .env          # 填入 LLM_API_KEY（必填，缺失启动即失败）
# .env 最小配置：
#   LLM_API_KEY=sk-xxx
#   DAVINCI_USERNAME=...
#   DAVINCI_PASSWORD=...
./run-local.sh
```

脚本做的事（`run-local.sh:1-31`）：设 `JAVA_HOME` 到 Corretto 17 → 校验 Maven `~/.local/lib/apache-maven-3.9.16` → source `.env` → 校验 `LLM_API_KEY` 非空 → 设 `STATE_DIR=/tmp/apm-agent-state` → `mvn -s _settings.xml spring-boot:run`。

启动后服务在 `http://127.0.0.1:8080`，完整接口前缀 `/api/apm/agent`。

### 8.2 发一个问答请求

```bash
# 同步问答（sessionId 可选，缺省自动生成）
curl -X POST http://127.0.0.1:8080/api/apm/agent/chat \
  -H 'Authorization: <你的JWT>' \
  -H 'Content-Type: application/json' \
  -d '{"message":"本月维修工单有多少","sessionId":"abc-123"}'
```

请求体是 `record ChatRequest(String message, String sessionId)`（`ChatController.java:905`）。`message` 必填非空，`sessionId` 走 `SafeId` 校验。JWT 由 APM 网关签发，本服务只解 payload 取身份。

### 8.3 走 AG-UI 通道

浏览器侧用 `@ag-ui/client` 风格的 `POST /agui/run`，`Accept: text/event-stream`，请求头 `Authorization: <裸token>`；请求体含 `threadId`、`messages`、`pageContext`、`runId`（留空由服务端分配）等。服务端以 SSE 回 `RUN_STARTED / TEXT_MESSAGE_CONTENT / TOOL_CALL_* / RUN_FINISHED` 事件，浏览器执行 `page_*` 工具后把结果当 tool 消息回灌，最多 8 轮。逐帧协议见 `AGUI-MOBILE-OLD-FULLCHAIN.md` 步骤 3/9。

### 8.4 Docker 路线

`Dockerfile`（完整构建）或 `Dockerfile.runtime`（本地 `mvn package -DskipTests` 后仅装 jar，规避企业 TLS 代理挡容器内 Maven）；`docker-compose.yml` / `docker-compose.runtime.yml` 含 ChromaDB 8000、app `8081:8080`、`apm-state` 卷。`rebuild-restart.sh` 串起 pull→build→compose up→健康检查轮询。

---

## 第九章 · 配置速查

`application.yml` 一级块：`server / spring / apm / llm / agent / registry / davinci / management / chromadb / weknora / embedding / state / guide / session / memory / quota / metrics / router / sse / agentscope / logging`。

| 配置 | 默认/要点 |
|---|---|
| `server.port` | 8080；`context-path=/api/apm/agent`；graceful shutdown 30s |
| LLM | DashScope compatible-mode；主 `deepseek-v4.1-flash`，fallback `qwen3.8-flash`；temperature 0.3、reasoning-effort minimal、max-tokens 4096；**`LLM_API_KEY` 无默认值，缺失启动即失败** |
| 路由 | `ROUTER_JUDGE_EVERY_TURN=true`（LLM-first）、`ROUTER_TURN_TIMEOUT_MS=9000` |
| SSE | 超时 300s、心跳 10s、`SSE_HEARTBEAT_MS=10000`（agentscope 块） |
| 配额 | `quota.daily-limit=50` |
| 域注册表 | `registry.yaml-dir` 可指外部目录热换；13 份 YAML |
| APM Gateway | 默认 `https://apm-acct-stg.gehealthcloud.cn`，JWT 透传 |
| DaVinci SQL | 只读、max-rows 1000、`SqlReadOnlyValidator` |
| ChromaDB | `required:false`，不可用降级为域过滤，不启动失败 |
| WeKnora MCP | url/token 留空 = 不接入，知识问题照实答"暂未接入" |
| AG-UI | 见 6.1；`interrupt-on-disconnect=true` 配合前端 `AbortController` |

---

## 第十章 · 安全、记忆与运维

- **JWT**：网关验签，本服务只解 payload；`auth` 声明含平台 SuperAdmin 即管理员，另有 `APM_JWT_ADMIN_ROLES`。
- **租户隔离**：所有内存 map key、存储 key、磁盘路径都归租户作用域身份键——同登录名跨租户互不可见；租户解析失败直接 503 `IDENTITY_CONTEXT_UNAVAILABLE`，绝不落无租户键。
- **网络面**：默认只绑 `127.0.0.1`；CORS 默认空（不发出头），iframe 嵌入需显式白名单。
- **DoS 防护**：50 会话/用户、2000 会话、500 用户上限；每日 50 问；SSE 心跳探测挂断防为无人烧 token。
- **PHI**：DataFence 字段级围栏 + 出站/流式脱敏 + INFO 级日志。
- **会话治理**：TTL 7 天、每日 03:00 清理，`POST /sessions/cleanup` 强制。
- **持久化**（`STATE_DIR`）：会话详情、用户偏好、LTM、`domain-switches.json`、指标快照（60s）、引用注入台账。
- **热运维**：`POST /registry/reload`（新 YAML 校验失败不动运行中注册表）、`GET|POST /domains/switches`（D0/D6 保护）、`routing-corpus.sh` 路由语料评估。
- **测试**：`src/test` 118 个类，覆盖 AgentScope 集成、鉴权冒烟、注册表冒烟、历史契约、SQL 只读、并发冒烟及分包单测。

> 取证边界：本文基于 `agui` 分支 HEAD `9eba9a5` 逐文件读取；未切分支、未运行服务、未发真实请求。`curl` 示例是依据 Controller 签名给出的调用口径，非实机录屏。
