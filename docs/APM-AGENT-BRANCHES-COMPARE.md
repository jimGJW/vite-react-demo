# apm-agent 两分支对照：agui vs master

<!-- doc-time-meta -->
> 🕐 生成时间：2026-12-15 ｜ 最后升级修改：2026-12-15

> 一张表看清 `agui` 与 `master` 的关系与差异。两份独立解析见 `APM-AGENT-AGUI-BRANCH.md` 与 `APM-AGENT-MASTER-BRANCH.md`。

## 一、关系：agui 是 master 的祖先

```
git merge-base master agui  =  9eba9a5  =  agui 分支 HEAD
```

- agui 分支 HEAD = `9eba9a5`（`origin/agui`）。
- master 分支 HEAD = `20f1b8a`（`origin/master`）。
- 分叉点就是 agui 的 HEAD ⇒ **agui 的完整历史被 master 包含**，master 在其上继续提交了 29+ 个 commit。
- 含义：`agui` 不是比 master 更新的功能分支，而是 AG-UI 通道"刚接入时"的干净快照；master 才是生产主线，且 AG-UI 能力只增不减。

## 二、规模对照

| 维度 | agui (`9eba9a5`) | master (`20f1b8a`) | 差值 |
|---|---|---|---|
| 主代码类 | 178 | 184 | +6 |
| 测试类 | 118 | 127 | +9 |
| `agentscope` 包 | 14 | 16 | +2 |
| `agui` 包 | 6 | 8 | +2 |
| `security` 包 | 5 | 6 | +1 |
| `tool` 包 | 6 | 7 | +1 |
| 业务域注册表 | 13 | 13 | 0 |
| `pom.xml` | — | — | 逐字节相同 |
| REST 端点 | 同 | 同 + 增强 | 端点集合一致 |

## 三、master 多出的 6 个主类

| 类 | 包 | 作用 |
|---|---|---|
| `ToolSurfaceMiddleware` | agentscope | 按本轮路由域收窄编排器可见工具（AG-UI 通道自动生效） |
| `ToolSurfacePolicy` | agentscope | "路由域 → 工具名"规则：D0/davinci_sql/knowledge_search 常驻，业务工具按域可见 |
| `AguiCitations` | agui | AG-UI 知识引用序列化，与 `/chat/stream` done 帧同形 |
| `AguiPreflight` | agui | 轮前判定：硬拒答/现成话术/澄清由服务端整句作答，不进模型 |
| `LlmApiKeyDecryptor` | security | 解密 `enc:v1:` LLM key（PBKDF2 + AES-256-GCM） |
| `ToolRollups` | tool | 给"返回一组数"的工具补确定性合计，防模型算错数 |

## 四、配置差异（`application.yml`）

仅两处语义增量：
1. `llm.api-key` / `embedding.api-key` 支持 `enc:v1:` 密文注释（由 `LLM_KEY_PASSPHRASE` 解密）。
2. `agent.tool-surface.narrow`（默认 `${AGENT_TOOL_SURFACE_NARROW:true}`）：关掉回到"全量工具 + 提示词选工具"旧行为。

其余一级块（`server/spring/apm/llm/agent/registry/davinci/management/chromadb/weknora/embedding/state/guide/session/memory/quota/metrics/router/sse/agentscope/logging`）两分支一致。

## 五、问答质量修补（master 独有提交）

| 提交 | 修复 |
|---|---|
| `20f1b8a` | 机型问法被业务话术挤出上下文，补锚定 keyword |
| `b5af1c7` | 引用标签粘连形态 `refid/ref_id` 也展开，正文溯源只留 `<kb>` |
| `4900b07` | 外修第二部分改称 GE外修工单，回答禁露类型编号 |
| `9aee845` | 知识子 Agent 改写保留原话标识符 |
| `7940ca1` | 短缩写字面补枪，主检索已命中则跳过 |
| `07bc215` | 医疗设备技术名词不再误判 UNSUPPORTED |
| `7b17b7b` | 平台操作类问题先检索再表态 |

## 六、该用哪个

| 场景 | 选择 |
|---|---|
| 生产部署 / 二次开发 | **master** |
| 看 AG-UI 通道最干净的接入形态 | agui（对照用） |
| 追协议接入过程 / 教学 | agui + `AGUI-MOBILE-OLD-FULLCHAIN.md` |
| 需要密钥密文 / 工具面收窄 / 引用同形 / 确定性汇总 | **master** |

> 一句话：功能 master 全都有，agui 只是它的一个历史快照；除非专门研究"通道刚接入"的过程，否则一律 master。
