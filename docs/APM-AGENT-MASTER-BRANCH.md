# apm-agent · master 分支代码解析：功能作用与使用方式

<!-- doc-time-meta -->
> 🕐 生成时间：2026-12-15 ｜ 最后升级修改：2026-12-15

> 本文解析 `apm-agent` 仓库的 **`master` 分支**（HEAD `20f1b8a`，= `origin/master`），回答三件事：这个分支是什么、有哪些功能、怎么跑起来用起来；并逐项说明它相对 `agui` 分支多了什么。
>
> 取证口径：全部基于 `git show master:<path>` 逐文件读取，不切换工作分支、不运行服务。配套：`agui` 分支解析见 `docs/APM-AGENT-AGUI-BRANCH.md`，两分支对照见 `docs/APM-AGENT-BRANCHES-COMPARE.md`。

---

## 目录

- [第一章 · 一句话定性：master 才是主线](#第一章--一句话定性master-才是主线)
- [第二章 · 与 agui 分支的关系](#第二章--与-agui-分支的关系)
- [第三章 · 技术栈与代码规模](#第三章--技术栈与代码规模)
- [第四章 · 系统架构与域体系](#第四章--系统架构与域体系)
- [第五章 · 一次问答的执行链路](#第五章--一次问答的执行链路)
- [第六章 · 核心子系统详解](#第六章--核心子系统详解)
- [第七章 · REST API 全清单](#第七章--rest-api-全清单)
- [第八章 · master 相对 agui 新增的 6 个类](#第八章--master-相对-agui-新增的-6-个类)
- [第九章 · 怎么跑起来（使用方式）](#第九章--怎么跑起来使用方式)
- [第十章 · 配置速查与安全运维](#第十章--配置速查与安全运维)

---

## 第一章 · 一句话定性：master 才是主线

`master` 是 `apm-agent` 的**生产主线**：Spring Boot 3.3.4 + AgentScope Java 2.0.4 的医疗设备资产管理（APM）多域智能问答后端，13 个业务域统一自然语言入口，真实 API / SQL / 知识库取数，**并完整包含 AG-UI 通道**（因为 agui 分支已合入它，且后续又在 master 上继续增强）。

**结论先给**：要部署、要二次开发、要看最新代码，一律用 master。agui 分支只是 master 历史上"AG-UI 刚接入"那个干净快照，适合对照协议接入过程。

```
浏览器(/static UI)  ──/chat /chat/stream──┐
外部 AG-UI 客户端   ──/agui/run──────────┼──► Spring Boot(/api/apm/agent)
                                          │     ├─ router 44 类：合并裁判 → 域路由 → 影子评估
                                          │     ├─ agentscope 16 类：ReAct + 子 Agent + 工具面收窄
                                          │     ├─ agui 8 类：AG-UI 装配/鉴权/引用/预检（master 增强）
                                          │     ├─ knowledge 22 类：RAG + 引用溯源
                                          │     ├─ governance 10 类：配额/确认/脱敏/围栏
                                          │     └─ tool 7 类：API 编排/SQL/知识/确定性汇总
                                          ▼
                      DashScope LLM + APM Gateway + DaVinci SQL + ChromaDB + WeKnora MCP
```

---

## 第二章 · 与 agui 分支的关系

```
9eba9a5 (agui HEAD)  ── merge-base(master, agui) ──► … 29+ 提交 … ──► 20f1b8a (master HEAD)
```

- `git merge-base master agui` = `9eba9a5` = agui HEAD ⇒ **agui 是 master 的祖先，被完整包含**。
- master 不减少任何 agui 功能，只在它之上迭代：多 6 个主类、9 个测试类，若干类有增强（引用序列化、预检、工具面收窄、密钥密文）。

| 维度 | agui 分支 | master 分支 |
|---|---|---|
| HEAD | `9eba9a5` | `20f1b8a` |
| 主代码类 | 178 | 184 |
| 测试类 | 118 | 127 |
| `agentscope` 包 | 14 | 16（+ToolSurface×2） |
| `agui` 包 | 6 | 8（+AguiCitations/AguiPreflight） |
| `security` 包 | 5 | 6（+LlmApiKeyDecryptor） |
| `tool` 包 | 6 | 7（+ToolRollups） |
| AGUI yml 参数 | 14 项 | 16 项（+密钥密文注释/+tool-surface.narrow） |
| 13 域注册表 | 13 份 | 13 份（内容有修补） |

> master 最近提交方向：引用标签粘连形态修复、外修工单话术、医疗技术名词不再误判 UNSUPPORTED、平台操作先检索再表态、机型问法锚定补枪——都是**问答质量与路由准确性**的持续打磨。

---

## 第三章 · 技术栈与代码规模

与 agui 分支完全一致（`pom.xml` 两分支逐字节相同）：Java 17、Spring Boot 3.3.4、AgentScope Java 2.0.4（`agentscope-harness` + DashScope 扩展 + `agentscope-agui-spring-boot-starter`）、OkHttp 4.12.0、Jackson 2.17.2、JUnit 5.10.3 + MockWebServer。

**主代码类数**：master 184 个（agui 178）。按包分布：

| 包 | 数 | 职责 |
|---|---|---|
| `router` | 44 | 合并裁判 TurnRouter、IntentClassifier、DomainRouter、ClarifyGate、AdministratorRouter、shadow 影子评估、evidence 证据体系（20 类） |
| `knowledge` | 22 | ChromaDB / DashScopeEmbedder / WeKnora MCP / 引用锚点扩写过滤 / PageGuide |
| `agentscope` | 16 | HarnessAgent 工厂、AgentPool、ToolSurfaceMiddleware/Policy、域上下文、TurnPlanner |
| `memory` | 13 | STM/LTM/UPM、WorkingMemory、TurnSummary |
| `web` | 11 | 同步/SSE chat、历史、配额、鉴权、知识代理、UI embed |
| `governance` | 10 | 配额、域开关、确认门、脱敏、限流、拒答 |
| `registry` | 9 | YAML 加载与模型 |
| `agui` | 8 | AG-UI 装配/鉴权/上下文/引用/预检/录制 |
| `observability` | 7 | 指标、reload、sessions/cleanup |
| `tool` | 7 | API 编排/SQL/知识/导航/确定性汇总 |
| `security` | 6 | DataFence、IdentityResolver、SafeId、密钥解密 |
| 其余 | — | watch / preflight / persistence / llm / auth / domain.sql / sql / rest / config / executor / http |

**代码规模 Top**（行数，master）：`StreamingChatController` ~1900+、AppConfig ~1100、Router 的 `RoutingPipeline`、`security/DataFence`、`executor/RegistryExecutor`、`knowledge/KnowledgeRetriever`、`persistence/SessionDetailStore`、`web/ChatController`、`knowledge/ChromaClient`。

---

## 第四章 · 系统架构与域体系

架构与 agui 分支一致（单例 Agent + 每请求 RuntimeContext、YAML 注册表热重载、JWT pass-through、按 (userId, sessionId) 的 Working Memory），详见 `AGUI-BRANCH` 文档第一/四章。13 域（D0_CONTEXT / D1_WORKORDER / D2_ASSET / D3_PM_ORDER / D4_ALLOCATION / D5_REPORT / D6_COMMON / D7_WECHAT_SUMMARY / D8_DAILY_CHECK / D9_ADVERSE_EVENT / D10_PERFORMANCE / D11_INVENTORY / D12_KNOWLEDGE_BASE / D13_MEASURING）不变。

master 对注册表和提示词做了修补（`git diff master agui` 可见）：`kb-d1-workorder.yaml`、`kb-d3-maintenance.yaml`、`workorder.yaml`、`pmorder.yaml` 有增删；`prompts/agent-system-base.md`、`refuse-templates.yaml`、`operations.yaml` 有调整——对应"机型锚定""外修话术""引用粘连"那批问答质量修复。

---

## 第五章 · 一次问答的执行链路

与 agui 分支同构（入口→配额→LLM-first 路由→ReAct→取数腿→知识腿→治理→记忆），master 在以下环节新增能力：

1. **工具面收窄**（master 新）：AG-UI 轮带来本轮路由投影 `turn.route`，`ToolSurfaceMiddleware` 据此只让编排器看到相关域工具，减少误选；`/chat/stream` 与工具回灌轮无该键，保持全量不变。
2. **轮前判定**（master 新）：`AguiPreflight` 让硬拒答、现成话术、澄清反问三类由服务端整句作答、不进模型——与 `/chat/stream` 同口径，省 token 且口径一致。
3. **确定性汇总**（master 新）：`ToolRollups` 对"返回一组数还要自己加总"的工具补一行算好的合计，专治模型抄对分项却算错合计。
4. **引用序列化**（master 新）：`AguiCitations` 把 AG-UI 的知识引用序列化成与 `/chat/stream` done 帧 `references` 逐字段一致的结构，移动端 citations.js 两端通用。

---

## 第六章 · 核心子系统详解

### 6.1 路由（router，44 类，最复杂的一块）

- `TurnRouter`：每轮一次 LLM 调用给意图/任务/域/澄清结论；规则引擎只作同轮证据与兜底，超时/异常/非 JSON = 无结论 → 反问或 D0+D6 兜底。
- `evidence/` 20 类：EvidenceBundle/EvidenceExtractor/ConflictResolver/OptimizationKind、Dimension/Slot/Operation/TurnIntent 等，把词面命中结构化为可判定的证据。
- `shadow/`：RoutingShadowRecorder 对新旧路由做影子评估，配 `routing-corpus.sh` 跑语料。
- `PromptAssembler` / `RoutingOutcome` / `ClarifyGate`：提示装配、结果封装、澄清门。

### 6.2 AgentScope 执行（agentscope 16 类）

- `ApmAgentFactory` 构建 `HarnessAgent`（`maxIters=10`）；`AgentPool` 管理实例。
- `DomainSubagents` 把每域映射为子 Agent：知识域只挂 `knowledge_search`，业务域挂 shared tools + `RequestOrchestrationTool`。
- `AgentContextKeys.TURN_ROUTE` 存本轮路由投影——只有 AG-UI 装配器写它，是 `ToolSurfaceMiddleware` 收窄工具面的判定源。
- `AgentMetricsHook` 采集指标；`ValidationAgent`/`FeedbackResponder`/`OrchestrationHandoff` 做校验、反馈、交接。

### 6.3 知识 RAG（knowledge 22 类）

`KnowledgeRetriever` → ChromaClient（DashScope embedding，降级本地 n-gram 384 维）+ WeKnoraKnowledgeSource（MCP 手册库，url/token 空则"暂未接入"）→ AnchorCitationEnforcer / ReferenceRelevanceFilter / KnowledgeCitationExpander 精确溯源。`RerankService` 做跨库重排与章节取证排序。

## 第七章 · REST API 全清单

context-path = `/api/apm/agent`。

| 控制器 | Endpoint |
|---|---|
| ChatController `/chat` | `POST /chat`、`GET /chat/domains` |
| StreamingChatController `/chat` | `POST /chat/stream`、`GET /chat/stream/health` |
| ChatHistoryController `/model` | `GET /historyList`、`GET /detailList`、`POST /commentStatus`、`POST /share`、`GET /shareMessage`、`DELETE /share/{id}`、`POST /stopGenerating`、`DELETE /deleteHistoryInf` |
| AuthController `/auth` | `GET /validate`、`GET /usage`、`GET /userUsage` |
| QuotaController | `GET /quota/status` |
| WatchController | `POST /watch/items`、`DELETE /watch/items/{type}/{id}`、`GET /proactive/candidates` |
| ContextController `/context` | `POST /turns`、`GET /turns` |
| PageGuideController `/knowledge` | `POST /page-guides` |
| KnowledgeProxyController `/knowledge/proxy` | `GET` |
| ObservabilityController `/` | `GET /metrics`、`/metrics/prometheus`、`/stats`、`POST /registry/reload`、`GET|POST /domains/switches`、`DELETE /memory/{userId}`、`POST /sessions/cleanup` |
| UiEmbedController | `GET /ui/embed-config` |
| PreflightController `/preflight` | `POST /preflight` |
| AG-UI starter | `POST /agui/run` |
| Actuator | `/actuator/health|info|metrics` |

---

## 第八章 · master 相对 agui 新增的 6 个类

这是 master 比 agui 多出来的全部主代码（6 类 597 行），逐类说明功能作用：

### 8.1 `agentscope/ToolSurfaceMiddleware.java`（87 行）

按本轮路由域收窄**编排器**可见工具。判定源 `AgentContextKeys.TURN_ROUTE`（只有 AG-UI 装配器写），无该键的通道（`/chat/stream`、工具回灌轮）保持全量、行为不变。子 Agent 工具面在构建时已按各自允许清单收窄，此类只管编排器。

### 8.2 `agentscope/ToolSurfacePolicy.java`（78 行）

"路由域 → 注册表工具名"的计算规则。公共面固定保留 D0（名称解析/组织树）、`davinci_sql`、`knowledge_search`；其余业务工具只在所属域被本轮路由命中时可见。非注册表工具（`agent_*` 平台工具、前端 `page_*` 外部工具）不在索引里，一律保留——不受域约束。

### 8.3 `agui/AguiCitations.java`

把 AG-UI 通道的知识引用序列化成与 `/chat/stream` done 帧一致的形态，两通道引用展示口径统一。

### 8.4 `agui/AguiPreflight.java`（record）

轮前判定结果：这一轮由服务端整句作答、不进模型。三来源与 `/chat/stream` 一致——硬拒答（`REFUSE:D1/D2/D3`）、现成话术（`NOTICE:原因`）、澄清反问（`CLARIFY`）。provenance 进会话历史，便于两通道同口径统计。

### 8.5 `security/LlmApiKeyDecryptor.java`（216 行）

解密运维加密工具生成的 LLM API Key 密文。密文格式 `enc:v1:{iterations}:{base64(salt(16)||iv(12)||ciphertext||tag(16))}`；PBKDF2-HMAC-SHA256 → 32B key，AES-256-GCM 128-bit tag。运行期统一入口，明文值原样直通；`LLM_API_KEY` 支持密文后，回滚只需把 env 换回明文。

### 8.6 `tool/ToolRollups.java`（146 行）

对"返回一组数、模型还要自己加总"的工具补确定性汇总。起因是实测事故：`inventoryOrderOverview` 9 行抄对、合计写成矛盾数；`cardPmHeadCount` 分项与"共 20 单"自相矛盾。结论：**模型可以转写数字，不能对它做算术**——合计由代码算，模型只引用。

另新增 9 个测试类（ToolSurfaceMiddlewareTest / ToolSurfacePolicyTest / AguiContextAssemblerPreflightTest / AguiTurnRecorderPreflightTest / IntentClassifierRefuseOrderTest / PromptRegistryGuardTest / LlmApiKeyDecryptorTest / ApiCallToolRollupTest / ToolRollupsTest），覆盖上述新行为。

yml 差异仅两处：LLM key 支持密文的注释、`agentscope.agui.emit-token-usage`/`enable-reasoning` 等在两分支均为 `${...}`（参数化），master 多 `tool-surface.narrow` 相关注释。

---

## 第九章 · 怎么跑起来（使用方式）

与 agui 分支完全一致，master 同样可用 `run-local.sh` 本机起：

```bash
cd /path/to/apm-agent
cp .env.example .env          # 填 LLM_API_KEY（必填）
./run-local.sh                # JDK17 + Maven spring-boot:run，STATE_DIR=/tmp/apm-agent-state
# 服务：http://127.0.0.1:8080，前缀 /api/apm/agent
```

发一个问答：

```bash
curl -X POST http://127.0.0.1:8080/api/apm/agent/chat \
  -H 'Authorization: <JWT>' -H 'Content-Type: application/json' \
  -d '{"message":"本月维修工单有多少","sessionId":"abc-123"}'
```

请求体 `record ChatRequest(String message, String sessionId)`；message 必填、sessionId 可选（走 SafeId 校验）。AG-UI 用法同 agui 文档第 8.3 节。Docker 用 `Dockerfile.runtime` + `docker-compose.runtime.yml`（本机打包后仅装 jar，绕开容器内 Maven 的企业 TLS 代理）。

> master 额外能力的使用入口：密文 key 直接把 `LLM_API_KEY` 配成 `enc:v1:...` 即可（无需改代码）；工具面收窄是 AG-UI 通道自动生效（无需配置）；知识引用在两通道自动同形。

## 第十章 · 配置速查与安全运维

配置一级块：`server / spring / apm / llm / agent / registry / davinci / management / chromadb / weknora / embedding / state / guide / session / memory / quota / metrics / router / sse / agentscope / logging`。

| 配置 | 默认/要点 |
|---|---|
| `server.port` | 8080；context-path `/api/apm/agent` |
| LLM | 主 `deepseek-v4.1-flash`、fallback `qwen3.8-flash`；temperature 0.3、reasoning-effort minimal、max-tokens 4096；**`LLM_API_KEY` 缺失启动即失败**，master 支持 `enc:v1:` 密文 |
| 路由 | `ROUTER_JUDGE_EVERY_TURN=true`、`ROUTER_TURN_TIMEOUT_MS=9000`；master 持续打磨拒答顺序/术语识别/机型锚定 |
| SSE | 超时 300s、心跳 10s、`SSE_HEARTBEAT_MS=10000` |
| 配额 | `quota.daily-limit=50` |
| 域 | 13 份 YAML；D0/D6 受保护；运行级 `POST /domains/switches` + 部署级 `TOOLS_DISABLED_DOMAINS` 两层 |
| 外部 | APM Gateway（默认 stg，JWT 透传）、DaVinci SQL（只读/1000 行）、ChromaDB（required:false）、WeKnora MCP（留空不接入） |
| AG-UI | `path-prefix: /agui`、`server-side-memory: true`、`max-thread-sessions: 256`、`interrupt-on-disconnect: true`、`run-timeout: 10m`；master 新增工具面收窄开关 `agent.tool-surface.narrow`（默认 true） |

**安全与运维**（两分支一致，master 更严）：JWT 网关验签 + 本服务解 payload；租户键隔离所有 map/存储/磁盘，解析失败 503 不落 `__anon__`；默认只绑 `127.0.0.1`、CORS 默认空、iframe 白名单；50 会话/用户与 2000/500 上限；DataFence 字段围栏 + 出站/流式脱敏 + INFO 日志；会话 TTL 7 天、03:00 cron 清理；`STATE_DIR` 落会话/偏好/LTM/域开关/指标/引用台账；热运维 `POST /registry/reload`（新 YAML 校验失败不动运行注册表）、`routing-corpus.sh` 语料评估。

**测试**：master `src/test` 127 个类（agui 118），新增 9 个覆盖工具面收窄、预检、密钥解密、确定性汇总、拒答顺序、提示词守卫。

> 取证边界：本文基于 `master` 分支 HEAD `20f1b8a`（=`origin/master`）逐文件读取；未切分支、未运行服务。`curl` 示例依据 Controller 签名给出，非实机录屏。
