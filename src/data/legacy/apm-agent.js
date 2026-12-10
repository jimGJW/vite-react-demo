/**
 * data/legacy/apm-agent.js · apm-agent 存量功能内容层
 * ===============================================================
 * 脱敏重实现自存量项目 apm-agent（Java）。
 *
 * 这一层只放**数据**：按业务域组织的列 / 表单项 / 动作 / 枚举 / 示例数据行。
 * 页面层（src/pages/legacy/）只负责渲染与交互，不硬编码任何业务字段。
 *
 * 体例对齐手工精修的 VehicleConfig（车型配置中心）：
 * 一个业务域 = 一个可筛选、可增删改的表，域与域之间并列成 Tab。
 *
 * ⚠ 全部为脱敏的通用示例数据（示例中心 / 示例用户 A / 正常 / 待处理…），
 *   不含任何真实客户名、内部域名、人名或凭据。
 *
 * ⚠ 本文件由 scripts/legacy-port-react.mjs 生成，勿手改；
 *   改数据请改扫描器 / 抽取器后重跑生成器。
 */

/** 项目元信息（来源 / 技术栈 / 规模） */
export const APMAGENT_PROJECT = {
  name: "apm-agent",
  slug: "apm-agent",
  stack: ["Java"],
  source: "front-end",
  sourceLabel: "前端项目库",
  description: "",
  domainCount: 1,
  moduleCount: 1,
}

/** 业务域清单：每个域是一张能筛选、能增删改的表 */
export const APMAGENT_DOMAINS = [
  {
    "key": "apm-agent::java",
    "label": "java",
    "name": "java",
    "page": null,
    "modules": [
      {
        "name": "cn",
        "label": "cn",
        "dir": "src/main/java/cn",
        "type": "功能目录",
        "file": "src/main/java/cn/gehealth/sample/agent/config/AppConfig.java",
        "lines": 1028,
        "fileCount": 7,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "cn.gehealth.sample.agent.agentscope.ApmAgentFactory",
            "cn.gehealth.sample.agent.agentscope.ApmToolkitFactory",
            "cn.gehealth.sample.agent.agentscope.AgentPool",
            "cn.gehealth.sample.agent.agentscope.AgentRuntime",
            "cn.gehealth.sample.agent.agentscope.ActionAgent",
            "cn.gehealth.sample.agent.agentscope.DomainSubagents",
            "cn.gehealth.sample.agent.agentscope.ValidationAgent",
            "cn.gehealth.sample.agent.auth.UserContextStore",
            "cn.gehealth.sample.agent.domain.sql.DavinciSqlExecutor",
            "cn.gehealth.sample.agent.domain.sql.SqlReadOnlyValidator",
            "cn.gehealth.sample.agent.executor.RegistryExecutor",
            "cn.gehealth.sample.agent.governance.AnswerRedactor",
            "cn.gehealth.sample.agent.governance.ConfirmGate",
            "cn.gehealth.sample.agent.governance.DomainSwitch",
            "cn.gehealth.sample.agent.governance.OutboundThrottle",
            "cn.gehealth.sample.agent.governance.QuotaManager",
            "cn.gehealth.sample.agent.governance.RefuseGuard",
            "cn.gehealth.sample.agent.governance.SessionLock",
            "cn.gehealth.sample.agent.http.SecureHttp",
            "cn.gehealth.sample.agent.llm.LlmClient",
            "cn.gehealth.sample.agent.llm.OpenAiCompatModel",
            "cn.gehealth.sample.agent.memory.MemoryRecorder",
            "cn.gehealth.sample.agent.memory.WorkingMemoryStore",
            "cn.gehealth.sample.agent.memory.ltm.EntityAnchorStore"
          ],
          "elements": [
            "String"
          ],
          "props": [],
          "state": [],
          "apis": [],
          "functions": [
            "addCorsMappings",
            "parseOrigins",
            "from",
            "collect",
            "add",
            "tenantLevel",
            "unresolved",
            "scopeUndetermined",
            "orgLevel",
            "tenantUid",
            "institutionUid",
            "hospitalUid",
            "siteUid",
            "deptUid",
            "isResolved",
            "isScopeUndetermined",
            "levelName"
          ],
          "classes": [
            "WebSecurityConfig",
            "SchemaVocabulary",
            "StreamingChatController",
            "RoutingPipeline",
            "DataFence",
            "handles",
            "RegistryExecutor"
          ],
          "routes": [
            "/chat"
          ],
          "sections": [],
          "entries": [],
          "libs": [],
          "assets": [],
          "dirFiles": [
            {
              "file": "src/main/java/cn/gehealth/sample/agent/ApmAgentApplication.java",
              "lines": 23
            }
          ]
        }
      }
    ],
    "pattern": "login",
    "patternLabel": "登录注册",
    "columns": [],
    "fields": [],
    "filters": [],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [],
    "profile": {
      "exports": [],
      "imports": [
        "cn.gehealth.sample.agent.agentscope.ApmAgentFactory",
        "cn.gehealth.sample.agent.agentscope.ApmToolkitFactory",
        "cn.gehealth.sample.agent.agentscope.AgentPool",
        "cn.gehealth.sample.agent.agentscope.AgentRuntime",
        "cn.gehealth.sample.agent.agentscope.ActionAgent",
        "cn.gehealth.sample.agent.agentscope.DomainSubagents",
        "cn.gehealth.sample.agent.agentscope.ValidationAgent",
        "cn.gehealth.sample.agent.auth.UserContextStore",
        "cn.gehealth.sample.agent.domain.sql.DavinciSqlExecutor",
        "cn.gehealth.sample.agent.domain.sql.SqlReadOnlyValidator",
        "cn.gehealth.sample.agent.executor.RegistryExecutor",
        "cn.gehealth.sample.agent.governance.AnswerRedactor",
        "cn.gehealth.sample.agent.governance.ConfirmGate",
        "cn.gehealth.sample.agent.governance.DomainSwitch",
        "cn.gehealth.sample.agent.governance.OutboundThrottle",
        "cn.gehealth.sample.agent.governance.QuotaManager",
        "cn.gehealth.sample.agent.governance.RefuseGuard",
        "cn.gehealth.sample.agent.governance.SessionLock",
        "cn.gehealth.sample.agent.http.SecureHttp",
        "cn.gehealth.sample.agent.llm.LlmClient",
        "cn.gehealth.sample.agent.llm.OpenAiCompatModel",
        "cn.gehealth.sample.agent.memory.MemoryRecorder",
        "cn.gehealth.sample.agent.memory.WorkingMemoryStore",
        "cn.gehealth.sample.agent.memory.ltm.EntityAnchorStore"
      ],
      "elements": [
        "String"
      ],
      "props": [],
      "state": [],
      "apis": [],
      "functions": [
        "addCorsMappings",
        "parseOrigins",
        "from",
        "collect",
        "add",
        "tenantLevel",
        "unresolved",
        "scopeUndetermined",
        "orgLevel",
        "tenantUid",
        "institutionUid",
        "hospitalUid",
        "siteUid",
        "deptUid",
        "isResolved",
        "isScopeUndetermined",
        "levelName"
      ],
      "classes": [
        "WebSecurityConfig",
        "SchemaVocabulary",
        "StreamingChatController",
        "RoutingPipeline",
        "DataFence",
        "handles",
        "RegistryExecutor"
      ],
      "routes": [
        "/chat"
      ],
      "sections": [],
      "entries": [],
      "libs": [],
      "assets": []
    },
    "files": [
      {
        "file": "src/main/java/cn/gehealth/sample/agent/ApmAgentApplication.java",
        "lines": 23
      }
    ],
    "confidence": 0
  }
]

/** 按 UI 形态分组，便于页面分区展示 */
export const APMAGENT_BY_PATTERN = APMAGENT_DOMAINS.reduce((acc, d) => {
  const key = d.patternLabel || '通用页面'
  if (!acc[key]) acc[key] = []
  acc[key].push(d)
  return acc
}, {})

/** 查单个业务域（按 key） */
export function APMAGENT_findDomain(key) {
  return APMAGENT_DOMAINS.find((d) => d.key === key) || null
}

export default {
  project: APMAGENT_PROJECT,
  domains: APMAGENT_DOMAINS,
  byPattern: APMAGENT_BY_PATTERN,
}
