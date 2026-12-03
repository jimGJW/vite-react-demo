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
    "file": "src/main/java/cn/gehealth/apm/agent/config/AppConfig.java",
    "lang": "java",
    "lines": 1028,
    "code": "package cn.gehealth.apm.agent.config;\n\nimport cn.gehealth.apm.agent.agentscope.ApmAgentFactory;\nimport cn.gehealth.apm.agent.agentscope.ApmToolkitFactory;\nimport cn.gehealth.apm.agent.agentscope.AgentPool;\nimport cn.gehealth.apm.agent.agentscope.AgentRuntime;\nimport cn.gehealth.apm.agent.agentscope.ActionAgent;\nimport cn.gehealth.apm.agent.agentscope.DomainSubagents;\nimport cn.gehealth.apm.agent.agentscope.ValidationAgent;\nimport cn.gehealth.apm.agent.auth.UserContextStore;\nimport cn.gehealth.apm.agent.domain.sql.DavinciSqlExecutor;\nimport cn.gehealth.apm.agent.domain.sql.SqlReadOnlyValidator;\nimport cn.gehealth.apm.agent.executor.RegistryExecutor;\nimport cn.gehealth.apm.agent.governance.AnswerRedactor;\nimport cn.gehealth.apm.agent.governance.ConfirmGate;\nimport cn.gehealth.apm.agent.governance.DomainSwitch;\nimport cn.gehealth.apm.agent.governance.OutboundThrottle;\nimport cn.gehealth.apm.agent.governance.QuotaManager;\nimport cn.gehealth.apm.agent.governance.RefuseGuard;\nimport cn.gehealth.apm.agent.governance.SessionLock;\nimport cn.gehealth.apm.agent.http.SecureHttp;\nimport cn.gehealth.apm.agent.llm.LlmClient;\nimport cn.gehealth.apm.agent.llm.OpenAiCompatModel;\nimport cn.gehealth.apm.agent.memory.MemoryRecorder;\nimport cn.gehealth.apm.agent.memory.WorkingMemoryStore;\nimport cn.gehealth.apm.agent.memory.ltm.EntityAnchorStore;\nimport cn.gehealth.apm.agent.memory.ltm.LongTermMemoryStore;\nimport cn.gehealth.apm.agent.memory.stm.ShortTermMemoryStore;\nimport cn.gehealth.apm.agent.memory.stm.TurnSummaryService;\nimport cn.gehealth.apm.agent.memory.upm.UserPreferenceStore;\nimport cn.gehealth.apm.agent.observability.MetricsCollector;\nimport cn.gehealth.apm.agent.observability.MetricsPersistor;\nimport cn.gehealth.apm.agent.observability.SessionTtlCleaner;\nimport cn.gehealth.apm.agent.persistence.SessionDetailStore;\nimport cn.gehealth.apm.agent.registry.YamlRegistryLoader;\nimport cn.gehealth.apm.agent.router.IntentClassifier;\nimport cn.gehealth.apm.agent.router.ClarifyGate;\nimport cn.gehealth.apm.agent.router.DomainRouter;\nimport cn.gehealth.apm.agent.router.IntentAxis;\nimport cn.gehealth.apm.agent.router.KnowledgeTarget;\nimport cn.gehealth.apm.agent.router.PromptAssembler;\nimport cn.gehealth.apm.agent.router.RoutingPipeline;\nimport cn.gehealth.apm.agent.router.TaskStateStore;\nimport cn.gehealth.apm.agent.router.TurnRouter;\nimport cn.gehealth.apm.agent.security.IdentityResolver;\nimport cn.gehealth.apm.agent.knowledge.ChromaClient;\nimport cn.gehealth.apm.agent.knowledge.KnowledgeBaseLoader;\nimport cn.gehealth.apm.agent.knowledge.KnowledgeRetriever;\nimport cn.gehealth.apm.agent.knowledge.SchemaVocabulary;\nimport cn.gehealth.apm.agent.knowledge.KnowledgeSource;\nimport cn.gehealth.apm.agent.knowledge.PageGuideAnswer;\nimport cn.gehealth.apm.agent.knowledge.PageGuideStore;\nimport cn.gehealth.apm.agent.knowledge.UnavailableKnowledgeSource;\nimport cn.gehealth.apm.agent.knowledge.WeknoraKnowledgeSource;\nimport cn.gehealth.apm.agent.tool.ApiCallTool;\nimport cn.gehealth.apm.agent.tool.KnowledgeSearchTool;\nimport cn.gehealth.apm.agent.tool.NavigateTool;\nimport cn.gehealth.apm.agent.tool.RequestOrchestrationTool;\nimport cn.gehealth.apm.agent.tool.SqlQueryTool;\nimport cn.gehealth.apm.agent.tool.ToolRegistry;"
  }
]

export default PROJECT_SOURCES
