/**
 * lib/legacy/sources/ · apm-agent 的脱敏原始源码索引（生成物，勿手改）
 * ===============================================================
 * 采集自存量项目 apm-agent，正文已在扫描阶段完成脱敏。
 * 共 1 个模块带源码片段。
 *
 * ⚠ 由 scripts/legacy-sources.mjs 生成；改数据请改扫描器后重跑。
 */
export const PROJECT_SOURCES = [
  {
    "name": "cn",
    "label": "cn",
    "dir": "src/main/java/cn",
    "file": "src/main/java/cn/gehealth/sample/agent/config/AppConfig.java",
    "lang": "java",
    "lines": 1028,
    "code": "package cn.gehealth.sample.agent.config;\n\nimport cn.gehealth.sample.agent.agentscope.ApmAgentFactory;\nimport cn.gehealth.sample.agent.agentscope.ApmToolkitFactory;\nimport cn.gehealth.sample.agent.agentscope.AgentPool;\nimport cn.gehealth.sample.agent.agentscope.AgentRuntime;\nimport cn.gehealth.sample.agent.agentscope.ActionAgent;\nimport cn.gehealth.sample.agent.agentscope.DomainSubagents;\nimport cn.gehealth.sample.agent.agentscope.ValidationAgent;\nimport cn.gehealth.sample.agent.auth.UserContextStore;\nimport cn.gehealth.sample.agent.domain.sql.DavinciSqlExecutor;\nimport cn.gehealth.sample.agent.domain.sql.SqlReadOnlyValidator;\nimport cn.gehealth.sample.agent.executor.RegistryExecutor;\nimport cn.gehealth.sample.agent.governance.AnswerRedactor;\nimport cn.gehealth.sample.agent.governance.ConfirmGate;\nimport cn.gehealth.sample.agent.governance.DomainSwitch;\nimport cn.gehealth.sample.agent.governance.OutboundThrottle;\nimport cn.gehealth.sample.agent.governance.QuotaManager;\nimport cn.gehealth.sample.agent.governance.RefuseGuard;\nimport cn.gehealth.sample.agent.governance.SessionLock;\nimport cn.gehealth.sample.agent.http.SecureHttp;\nimport cn.gehealth.sample.agent.llm.LlmClient;\nimport cn.gehealth.sample.agent.llm.OpenAiCompatModel;\nimport cn.gehealth.sample.agent.memory.MemoryRecorder;\nimport cn.gehealth.sample.agent.memory.WorkingMemoryStore;\nimport cn.gehealth.sample.agent.memory.ltm.EntityAnchorStore;\nimport cn.gehealth.sample.agent.memory.ltm.LongTermMemoryStore;\nimport cn.gehealth.sample.agent.memory.stm.ShortTermMemoryStore;\nimport cn.gehealth.sample.agent.memory.stm.TurnSummaryService;\nimport cn.gehealth.sample.agent.memory.upm.UserPreferenceStore;\nimport cn.gehealth.sample.agent.observability.MetricsCollector;\nimport cn.gehealth.sample.agent.observability.MetricsPersistor;\nimport cn.gehealth.sample.agent.observability.SessionTtlCleaner;\nimport cn.gehealth.sample.agent.persistence.SessionDetailStore;\nimport cn.gehealth.sample.agent.registry.YamlRegistryLoader;\nimport cn.gehealth.sample.agent.router.IntentClassifier;\nimport cn.gehealth.sample.agent.router.ClarifyGate;\nimport cn.gehealth.sample.agent.router.DomainRouter;\nimport cn.gehealth.sample.agent.router.IntentAxis;\nimport cn.gehealth.sample.agent.router.KnowledgeTarget;\nimport cn.gehealth.sample.agent.router.PromptAssembler;\nimport cn.gehealth.sample.agent.router.RoutingPipeline;\nimport cn.gehealth.sample.agent.router.TaskStateStore;\nimport cn.gehealth.sample.agent.router.TurnRouter;\nimport cn.gehealth.sample.agent.security.IdentityResolver;\nimport cn.gehealth.sample.agent.knowledge.ChromaClient;\nimport cn.gehealth.sample.agent.knowledge.KnowledgeBaseLoader;\nimport cn.gehealth.sample.agent.knowledge.KnowledgeRetriever;\nimport cn.gehealth.sample.agent.knowledge.SchemaVocabulary;\nimport cn.gehealth.sample.agent.knowledge.KnowledgeSource;\nimport cn.gehealth.sample.agent.knowledge.PageGuideAnswer;\nimport cn.gehealth.sample.agent.knowledge.PageGuideStore;\nimport cn.gehealth.sample.agent.knowledge.UnavailableKnowledgeSource;\nimport cn.gehealth.sample.agent.knowledge.WeknoraKnowledgeSource;\nimport cn.gehealth.sample.agent.tool.ApiCallTool;\nimport cn.gehealth.sample.agent.tool.KnowledgeSearchTool;\nimport cn.gehealth.sample.agent.tool.NavigateTool;\nimport cn.gehealth.sample.agent.tool.RequestOrchestrationTool;\nimport cn.gehealth.sample.agent.tool.SqlQueryTool;\nimport cn.gehealth.sample.agent.tool.ToolRegistry;"
  }
]

export default PROJECT_SOURCES
