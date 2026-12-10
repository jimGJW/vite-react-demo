/**
 * lib/legacy/archives.js · 项目级代码档案（生成物，勿手改）
 * ===============================================================
 * 由 scripts/legacy-archives.mjs 生成。
 *
 * 每个项目一份「跨模块横向档案」：这个项目整体依赖哪些库、
 * 用了哪些 UI 组件、导出哪些符号、注册哪些接口路径。
 *
 * 单模块档案在内容层（src/data/legacy/<项目>.js），
 * 本文件是项目层的汇总，供存量总览页按需加载。
 *
 * ⚠ 改数据请改扫描器后重跑：
 *   node scripts/legacy-scan.mjs && node scripts/legacy-archives.mjs
 */
export const LEGACY_ARCHIVES = [
 {
  "project": "个人项目基本框架",
  "slug": "个人项目基本框架",
  "host": "react",
  "stack": [
   "Python"
  ],
  "moduleCount": 9,
  "routeCount": 2,
  "fileCount": 415,
  "lines": 94875,
  "domainCount": 8,
  "domains": [
   {
    "key": "components",
    "count": 1
   },
   {
    "key": "layout",
    "count": 1
   },
   {
    "key": "program—vite-react",
    "count": 2
   },
   {
    "key": "AUI",
    "count": 1
   },
   {
    "key": "back-AI",
    "count": 1
   },
   {
    "key": "monitor_room_test",
    "count": 1
   },
   {
    "key": "app",
    "count": 1
   },
   {
    "key": "src",
    "count": 1
   }
  ],
  "imports": [
   "react-router-dom",
   "react",
   "vite",
   "@vitejs/plugin-react",
   "path",
   "@ag-ui/client",
   "fs",
   "__future__",
   "json",
   "os",
   "re",
   "ssl",
   "threading",
   "time",
   "urllib.parse",
   "urllib.request",
   "datetime",
   "app",
   "base64",
   "binascii",
   "html",
   "math",
   "random",
   "uuid",
   "app.agui_encoder",
   "app.cases",
   "app.closure",
   "app.intents",
   "typing",
   "app.data",
   "app.fuzzy",
   "playwright.sync_api",
   "config",
   "core.reporter",
   "core.api",
   "core.registry",
   "tools.db_query",
   "core.db",
   "tools",
   "pages.config_center",
   "http.server",
   "pathlib"
  ],
  "elements": [
   "Navigate",
   "T",
   "W",
   "An",
   "c-f",
   "f-c",
   "Un",
   "Link",
   "AuthProvider",
   "BEARER_TOKEN"
  ],
  "exports": [
   "default",
   "AppProvider",
   "DICT_URL",
   "USER_AGENT",
   "DICT_NOUNS",
   "DICT_QUERY",
   "NOT_DICT_QUERY",
   "TIMEOUT",
   "ALLOWED_HOSTS",
   "SAMPLES",
   "ENV",
   "API_BASE",
   "SSO_URLS",
   "SSO_URL",
   "DB_HOST",
   "DB_PORT",
   "DB_NAME",
   "DB_USER",
   "DB_PASSWORD",
   "UI_HEADLESS",
   "UI_WAIT_MS",
   "UI_IFRAME",
   "ROOM_NAME",
   "SENSOR_UID",
   "ROOM_BUILDING",
   "ROOM_FLOOR",
   "ROOM_DEPT",
   "ROOM_OWNER",
   "TASK_CRON_SECONDS",
   "OFFLINE_THRESHOLD_MIN",
   "REPORT_INTERVAL_MIN",
   "APP_NAME",
   "TEST_ENTITY_NAME",
   "TEST_ENTITY_UID"
  ],
  "functions": [
   "_env",
   "_timeout",
   "_cache_ttl",
   "_ssl_context",
   "_now",
   "_fetched_at",
   "detect_dict_command",
   "_fmt_list",
   "build_dict_answer",
   "build_dict_unavailable_answer",
   "failure",
   "_success",
   "assert_allowed_host",
   "fetch_json",
   "_clean_domain",
   "_number",
   "ensure_thread",
   "_hitl",
   "_custom",
   "_timeline",
   "_order_case",
   "_llm_classify",
   "_sum",
   "_round1",
   "_resolve_root",
   "__init__",
   "ensure_in_app",
   "goto_config_center",
   "open_create_drawer",
   "fill_room_form",
   "_mode_desc",
   "next_report_time",
   "snap_to_slot",
   "wait_until",
   "_pick",
   "calc_values",
   "_poll_sensor_row",
   "_match",
   "assert_field",
   "assert_room_online",
   "assert_room_offline",
   "assert_room_alarm",
   "assert_room_enabled",
   "assert_room_disabled",
   "build_unique_room",
   "delete_room_if_exists",
   "verify_room_exists",
   "_fetch_sensor_uid"
  ],
  "classes": [
   "ConfigCenterPage",
   "_Handler"
  ],
  "routes": [],
  "apis": [
   "fetch"
  ],
  "sections": [
   "A2UI 快速开始 · 中文学习包"
  ],
  "entries": [],
  "libs": [],
  "assets": [
   "data:image/svg+xml,%3Csvg xmlns=",
   "styles.css"
  ]
 },
 {
  "project": "AI Agent Day01",
  "slug": "ai-agent-day01",
  "host": "react",
  "stack": [
   "Python"
  ],
  "moduleCount": 2,
  "routeCount": 0,
  "fileCount": 2,
  "lines": 2098,
  "domainCount": 2,
  "domains": [
   {
    "key": "AI_Agent开发环境配置完整指南.md",
    "count": 1
   },
   {
    "key": "ai_poet.py",
    "count": 1
   }
  ],
  "imports": [
   "openai"
  ],
  "elements": [],
  "exports": [],
  "functions": [],
  "classes": [],
  "routes": [],
  "apis": [],
  "sections": [
   "AI Agent开发环境配置完整指南",
   "📋 文档概览",
   "🎯 配置流程概述",
   "🎯 配置目标",
   "🏗️ 系统架构概述",
   "⏱️ 预计时间",
   "🖥️ 第一步：Python环境安装",
   "Windows系统安装Python",
   "方法一：官方安装包（推荐）"
  ],
  "entries": [
   "✅ Python 3.7+ 开发环境",
   "✅ Streamlit Web框架",
   "✅ 网络请求库 Requests",
   "✅ 硅基流动API配置",
   "✅ 开发工具和编辑器",
   "Python 3.7+ 核心环境",
   "pip包管理器",
   "Streamlit Web框架",
   "Requests HTTP库",
   "代码编辑器（VS Code/PyCharm）",
   "Python解释器",
   "Git版本控制",
   "终端/命令行工具",
   "硅基流动API服务",
   "API Key认证",
   "环境变量配置",
   "新手用户：30-60分钟",
   "有经验用户：15-30分钟",
   "安装Python环境（Windows/Mac/Linux）",
   "配置pip镜像源"
  ],
  "libs": [],
  "assets": []
 },
 {
  "project": "AI Agent Day02",
  "slug": "ai-agent-day02",
  "host": "react",
  "stack": [
   "Python"
  ],
  "moduleCount": 2,
  "routeCount": 0,
  "fileCount": 2,
  "lines": 422,
  "domainCount": 2,
  "domains": [
   {
    "key": "resume.py",
    "count": 1
   },
   {
    "key": "智能简历分析Agent产品文档.md",
    "count": 1
   }
  ],
  "imports": [
   "streamlit",
   "openai",
   "PyPDF2",
   "io"
  ],
  "elements": [],
  "exports": [
   "API_BASE_URL",
   "TRAGET_POSITION"
  ],
  "functions": [
   "extract_file_content"
  ],
  "classes": [],
  "routes": [],
  "apis": [],
  "sections": [
   "智能简历分析Agent系统 - 产品文档",
   "1. 产品概述",
   "1.1 产品定位",
   "1.2 市场机会",
   "2. 核心功能",
   "2.1 功能模块",
   "智能简历上传",
   "AI智能分析",
   "优化建议生成",
   "2.2 页面详情",
   "3. 核心流程",
   "3.1 用户使用流程",
   "3.2 系统流程图"
  ],
  "entries": [
   "**目标市场**：面向求职者、职业规划师、HR从业者的智能化简历分析工具",
   "**核心价值**：通过AI技术降低简历优化成本，提升求职成功率",
   "**差异化优势**：个性化分析、多岗位适配、即时反馈、成本可控",
   "中国每年有超过900万大学毕业生进入就业市场",
   "职场人士平均每3-5年会考虑跳槽一次",
   "传统简历优化服务成本高昂（单次服务300-1000元）",
   "AI技术的成熟为智能化简历分析提供了技术基础",
   "**多格式支持**：支持TXT、PDF、DOCX等主流简历格式",
   "**灵活输入方式**：支持文件上传和文本直接输入两种方式",
   "**内容提取**：自动提取简历关键信息，支持中英文简历",
   "**专业评估**：基于HR专业视角进行简历评估",
   "**量化评分**：提供0-100分的客观评分系统",
   "**个性化分析**：根据简历内容生成针对性分析报告",
   "**岗位匹配**：针对不同目标岗位提供差异化建议",
   "**结构化建议**：从简历结构、内容、表达等多维度提供改进建议",
   "**实用性指导**：提供具体可操作的优化方案",
   "**职业规划**：基于简历分析提供职业发展建议",
   "**配置准备**：在侧边栏输入API密钥",
   "**岗位选择**：从预设岗位列表中选择目标职位",
   "**简历上传**：通过文件上传或文本输入提供简历内容"
  ],
  "libs": [],
  "assets": []
 },
 {
  "project": "apm-agent",
  "slug": "apm-agent",
  "host": "react",
  "stack": [
   "Java"
  ],
  "moduleCount": 1,
  "routeCount": 0,
  "fileCount": 252,
  "lines": 64727,
  "domainCount": 1,
  "domains": [
   {
    "key": "java",
    "count": 1
   }
  ],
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
  "exports": [],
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
  "apis": [],
  "sections": [],
  "entries": [],
  "libs": [],
  "assets": []
 },
 {
  "project": "apm-audit",
  "slug": "apm-audit",
  "host": "react",
  "stack": [
   "React",
   "Ant Design",
   "PDF/Excel"
  ],
  "moduleCount": 6,
  "routeCount": 0,
  "fileCount": 47,
  "lines": 23956,
  "domainCount": 1,
  "domains": [
   {
    "key": "routes",
    "count": 6
   }
  ],
  "imports": [
   "react",
   "antd",
   "dva-react-hook",
   "react-router-dom",
   "@ant-design/icons",
   "moment",
   "animejs"
  ],
  "elements": [
   "Welcome",
   "Route"
  ],
  "exports": [
   "default",
   "ClickBubble"
  ],
  "functions": [],
  "classes": [],
  "routes": [],
  "apis": [],
  "sections": [],
  "entries": [],
  "libs": [],
  "assets": []
 },
 {
  "project": "asunrabbit",
  "slug": "asunrabbit",
  "host": "vue",
  "stack": [
   "Vue",
   "Vite",
   "TypeScript"
  ],
  "moduleCount": 2,
  "routeCount": 3,
  "fileCount": 31,
  "lines": 2037,
  "domainCount": 2,
  "domains": [
   {
    "key": "views",
    "count": 1
   },
   {
    "key": "env.d.ts",
    "count": 1
   }
  ],
  "imports": [
   "vue"
  ],
  "elements": [
   "el-form",
   "el-form-item",
   "el-input",
   "el-button",
   "el-select",
   "el-option"
  ],
  "exports": [
   "default"
  ],
  "functions": [],
  "classes": [],
  "routes": [],
  "apis": [],
  "sections": [],
  "entries": [],
  "libs": [],
  "assets": []
 },
 {
  "project": "Back Program",
  "slug": "back-program",
  "host": "react",
  "stack": [
   "Java"
  ],
  "moduleCount": 4,
  "routeCount": 0,
  "fileCount": 43,
  "lines": 6603,
  "domainCount": 3,
  "domains": [
   {
    "key": "java",
    "count": 1
   },
   {
    "key": "client-sdk",
    "count": 2
   },
   {
    "key": "backprogram",
    "count": 1
   }
  ],
  "imports": [
   "com.example.backprogram.model.ColumnInfo",
   "com.example.backprogram.model.PageResult",
   "com.example.backprogram.model.TableInfo",
   "com.example.backprogram.web.ApiException",
   "org.springframework.dao.DataAccessException",
   "org.springframework.jdbc.core.ConnectionCallback",
   "org.springframework.jdbc.core.JdbcTemplate",
   "org.springframework.jdbc.support.GeneratedKeyHolder",
   "org.springframework.jdbc.support.KeyHolder",
   "org.springframework.stereotype.Service",
   "java.math.BigDecimal",
   "java.sql.Connection",
   "java.sql.DatabaseMetaData",
   "java.sql.PreparedStatement",
   "java.sql.ResultSet",
   "java.sql.SQLException",
   "java.sql.Statement",
   "java.sql.Time",
   "java.sql.Timestamp",
   "java.sql.Types",
   "java.time.LocalDate",
   "java.time.LocalDateTime",
   "java.time.LocalTime",
   "java.time.format.DateTimeFormatter"
  ],
  "elements": [
   "Integer",
   "String",
   "Map",
   "ColumnInfo",
   "OrderDto",
   "Object"
  ],
  "exports": [],
  "functions": [
   "health",
   "info",
   "tables",
   "table",
   "row",
   "insert",
   "update",
   "delete",
   "addCorsMappings",
   "backProgramOpenAPI",
   "list",
   "get",
   "create"
  ],
  "classes": [
   "TableService",
   "TableController",
   "WebConfig",
   "OpenApiConfig",
   "OrderService"
  ],
  "routes": [
   "/api",
   "/health",
   "/info",
   "/tables",
   "/tables/{table}",
   "/tables/{table}/rows",
   "/tables/{table}/rows/{id}"
  ],
  "apis": [],
  "sections": [],
  "entries": [],
  "libs": [],
  "assets": []
 },
 {
  "project": "cdp-admin-portal",
  "slug": "cdp-admin-portal",
  "host": "vue",
  "stack": [
   "Vue",
   "Webpack"
  ],
  "moduleCount": 23,
  "routeCount": 20,
  "fileCount": 76,
  "lines": 22222,
  "domainCount": 4,
  "domains": [
   {
    "key": "views",
    "count": 19
   },
   {
    "key": "components",
    "count": 2
   },
   {
    "key": "Sidebar",
    "count": 1
   },
   {
    "key": "index.html",
    "count": 1
   }
  ],
  "imports": [
   "vuex",
   "vue-quill-editor",
   "axios",
   "quill",
   "config"
  ],
  "elements": [
   "el-button",
   "el-table",
   "el-table-column",
   "el-dialog",
   "el-form",
   "el-form-item",
   "el-input",
   "el-select",
   "el-option",
   "el-tag",
   "el-row",
   "el-col",
   "MDinput",
   "quill-editor",
   "el-date-picker",
   "el-time-picker",
   "el-switch",
   "el-checkbox-group",
   "el-checkbox",
   "el-radio-group",
   "el-radio",
   "svg-icon",
   "el-table-column--",
   "el-tree",
   "router-view",
   "el-menu",
   "el-dropdown",
   "el-dropdown-menu",
   "router-link",
   "el-dropdown-item",
   "el-menu-item",
   "el-submenu",
   "sidebar-item",
   "META"
  ],
  "exports": [
   "dashboard",
   "login",
   "AppMain",
   "SidebarItem"
  ],
  "functions": [],
  "classes": [],
  "routes": [],
  "apis": [
   "http.get",
   "get"
  ],
  "sections": [
   "vue-admin-template"
  ],
  "entries": [],
  "libs": [],
  "assets": []
 },
 {
  "project": "code-safety-checker",
  "slug": "code-safety-checker",
  "host": "react",
  "stack": [
   "Python"
  ],
  "moduleCount": 15,
  "routeCount": 0,
  "fileCount": 27,
  "lines": 4329,
  "domainCount": 2,
  "domains": [
   {
    "key": "scripts",
    "count": 14
   },
   {
    "key": "reports",
    "count": 1
   }
  ],
  "imports": [
   "sys",
   "os",
   "re",
   "fnmatch"
  ],
  "elements": [
   "repo-name",
   "github-url",
   "DIR",
   "TAB"
  ],
  "exports": [
   "MAX_HITS",
   "DEFAULT_EXCLUDE_DIRS",
   "DEFAULT_EXCLUDE_FILES"
  ],
  "functions": [
   "parse_args"
  ],
  "classes": [],
  "routes": [],
  "apis": [],
  "sections": [
   "==============================================================================",
   "后端代码安全与可靠性检查 (Backend Security & Reliability)",
   "支持 Node.js / Python / Go / Java / Ruby 主流后端栈",
   "检查: SQL注入、命令注入、SSRF、XXE、路径穿越、认证绕过、空指针、资源泄露等",
   "后端代码典型目录：也用作兜底扫描",
   "按不同语言返回相应文件列表",
   "check-remote.sh —— 远程 GitHub 仓库一键检查入口",
   "# 功能：",
   "传入一个 GitHub 仓库地址（HTTPS 或 SSH），自动 clone 到临时目录，",
   "跑全量安全与可靠性检查，生成独立的 Markdown 检查文档保存到",
   "reports/<repo-name>/<timestamp>-report.md（同时更新 latest-report.md）。",
   "# 用法:",
   "./scripts/check-remote.sh <github-url> [选项]",
   "# 选项:",
   "-b, --branch <name>    指定分支（默认: 仓库默认分支）",
   "-d, --depth <n>        clone 深度（默认: 1，浅克隆加速；历史敏感信息扫描需完整历史时设 0 表示全量）",
   "-o, --only <list>      只执行指定检查: secret,dep,frontend,backend,iac,license",
   "-s, --skip <list>      跳过指定检查",
   "--strict           严格模式：medium 及以上问题视为失败",
   "--no-cleanup       检查完保留 clone 的临时目录（便于排查）",
   "-h, --help             显示帮助",
   "# 示例:",
   "./scripts/check-remote.sh https://github.com/octocat/Hello-World.git",
   "./scripts/check-remote.sh git@github.com:demo-owner/code-safety-checker.git --strict",
   "./scripts/check-remote.sh https://github.com/xxx/yyy.git --only secret,dep --branch dev",
   "check-repos.sh —— 批量检查 config/repos.json 中登记的所有远程仓库",
   "# 工作流：",
   "1. 读取 ${CHECKER_ROOT}/config/repos.json",
   "2. 对每个 enabled!=false 的仓库调用 check-remote.sh",
   "3. 汇总每个仓库的结果，生成 reports/index.md 总览文档",
   "./scripts/check-repos.sh                      # 检查 repos.json 中所有启用的仓库",
   "./scripts/check-repos.sh --only secret,dep    # 对所有仓库只跑指定检查",
   "./scripts/check-repos.sh --strict             # 所有仓库启用严格模式",
   "./scripts/check-repos.sh --config /path/repos.json",
   "./scripts/check-repos.sh --filter <name>      # 只检查名称匹配的仓库（grep 模糊匹配）",
   "# 注：命令行传入的 --only/--skip/--strict 会覆盖 repos.json 里每条记录的对应字段。",
   "-------------------- 参数解析 --------------------",
   "-------------------- JSON 解析（jq 优先，Python 兜底） --------------------",
   "返回 repos 数组长度",
   "依赖漏洞检查 (Dependency Vulnerability Scan)"
  ],
  "entries": [],
  "libs": [],
  "assets": []
 },
 {
  "project": "e-commerce-wap",
  "slug": "e-commerce-wap",
  "host": "react",
  "stack": [
   "React",
   "Webpack",
   "Express",
   "二维码"
  ],
  "moduleCount": 154,
  "routeCount": 40,
  "fileCount": 1479,
  "lines": 85146,
  "domainCount": 9,
  "domains": [
   {
    "key": "containers",
    "count": 67
   },
   {
    "key": "components",
    "count": 76
   },
   {
    "key": "app",
    "count": 4
   },
   {
    "key": "LoadingIndicator",
    "count": 2
   },
   {
    "key": "Menu",
    "count": 1
   },
   {
    "key": "Toggle",
    "count": 1
   },
   {
    "key": "index.js",
    "count": 1
   },
   {
    "key": "internals",
    "count": 1
   },
   {
    "key": "server",
    "count": 1
   }
  ],
  "imports": [
   "react",
   "antd-mobile",
   "react-redux",
   "reselect",
   "react-router-redux",
   "components",
   "immutable",
   "enzyme",
   "react-intl",
   "redux-saga",
   "react-router",
   "config",
   "react-helmet",
   "react-input-just-numbers",
   "react-web-tabs",
   "containers",
   "react-dom",
   "react-tapredux",
   "styled-components",
   "moment",
   "qrcode.react",
   "react-id-swiper",
   "js-md5",
   "react-collapse",
   "array-tree-filter",
   "antd-mobile-demo-data",
   "react-scroll",
   "material-ui",
   "iscroll",
   "react-router-scroll",
   "babel-polyfill",
   "sanitize.css",
   "flex.css",
   "!file-loader?name=[name].[ext]!.",
   "file-loader?name=[name].[ext]!.",
   "utils",
   "react-tap-event-plugin",
   ",",
   "fs",
   "child_process",
   "path",
   "lodash",
   "express",
   "minimist",
   "ngrok",
   "compression",
   "webpack",
   "webpack-dev-middleware",
   "webpack-hot-middleware",
   "chalk",
   "ip"
  ],
  "elements": [
   "AddAddress",
   "AddressManager",
   "AliPayInWeiXin",
   "App",
   "ApplyExpresses",
   "ApplyRefunds",
   "ApplyReturns",
   "CarLists",
   "ChangeCity",
   "ChangeSex",
   "Comment",
   "Couponcenter",
   "PageTitle",
   "SubHeader",
   "DealerIntroduction",
   "Distributor",
   "Errpage",
   "ErrPage",
   "FinanceDetails",
   "Finance",
   "Finances",
   "GooodsList",
   "LoadingIndicator",
   "Header",
   "GoodsLists",
   "HomePage",
   "FormattedMessage",
   "Inquiry",
   "Insurance",
   "Insurances",
   "LanguageProvider",
   "ConnectedLanguageProvider",
   "Provider",
   "IntlProvider",
   "Wrapper",
   "Toggle",
   "Qqheader",
   "LoginSuccess",
   "Logistics",
   "MapDistributor",
   "MyAcount",
   "MyCarConfig",
   "MyCoupon",
   "CustomizationList",
   "EmptyPage",
   "MyCustomizationList",
   "MyScroll",
   "CollectShop",
   "CollectStore",
   "MyFavorite",
   "MyNewsDetails",
   "OtdOrderDetail",
   "MyOrderDetail",
   "MyOrderList",
   "Mycomment",
   "NewsTit",
   "News",
   "NotFoundPage",
   "Order",
   "OtdlogisticsContent",
   "Otdlogistics",
   "Otdorder",
   "PaySucceed",
   "PayType",
   "Privacy",
   "PrivacyContent",
   "ProductLagal",
   "ProductList",
   "ProductLists",
   "ProductListSearch",
   "ProductListsSearch",
   "TemplateSwiper",
   "TemplatePic",
   "TemplateShopFive",
   "SketchMap",
   "PromotionShop",
   "Swiper",
   "PromotionShopItem",
   "PromotionCouponItem",
   "PromotionTagItem"
  ],
  "exports": [
   "params",
   "AddAddress",
   "DEFAULT_ACTION",
   "ADDADDRESS_ACTION",
   "ADDADDRESS_ERROR",
   "addAddress",
   "defaultSaga",
   "defaultAction",
   "addAddressAction",
   "addAddressError",
   "default",
   "AddressManager",
   "selectAddressManagerDomain",
   "AliPayInWeiXin",
   "selectAliPayInWeiXinDomain",
   "App",
   "YOUR_ACTION_CONSTANT",
   "GET_CONFIG_ACTION",
   "GET_CONFIG_ACTION_ERR",
   "GET_CONFIG_ACTION_SUCC",
   "CONFIG_DATA",
   "GET_COLORINFO",
   "CONFIG_ENGINE_LINE_LIST",
   "CONFIG_ENGINE",
   "DEFAULT_LOCALE",
   "INIT_OUTSIDE_COLOR",
   "INIT_INSIDE_COLOR",
   "INIT_ENGINE",
   "CHANGE_OUTSIDE_INDEX",
   "CHANGE_OUT_COLOR",
   "CHANGE_ENGINE_INDEX",
   "CHANGE_ENGINE",
   "CHANGE_ENGINE_LINE",
   "CHANGE_ENGINE_LINE_INDEX",
   "CHANGE_INSIDE_COLOR",
   "CHANGE_INSIDE_COLOR_INDEX",
   "ADD_PACKAGE_ACTION",
   "CHANGE_CAR_ACTION",
   "CHANGE_HEADER_OPEN_ACTION",
   "ApplyExpresses",
   "DVY_ACTION",
   "DVY_DONE_ACTION",
   "POST_DVY_ACTION",
   "POST_DVY_DONE_ACTION",
   "DVY_ERR_ACTION",
   "DvySaga",
   "getDataJson",
   "changeStateDvy",
   "postinformationSaga",
   "postExpress",
   "express",
   "getDvyComPon",
   "DVYDONEACTION",
   "postDvyMsg",
   "postDvyDoneMsg",
   "DvyError",
   "ApplyRefunds",
   "POST_APPLYREFUND_ACTION",
   "POST_APPLYREFUND_DONE_ACTION",
   "POST_APPLYREFUND__ERROR_ACTION"
  ],
  "functions": [],
  "classes": [],
  "routes": [],
  "apis": [],
  "sections": [],
  "entries": [],
  "libs": [],
  "assets": []
 },
 {
  "project": "eds-react",
  "slug": "eds-react",
  "host": "react",
  "stack": [
   "React",
   "Vite",
   "TypeScript"
  ],
  "moduleCount": 63,
  "routeCount": 0,
  "fileCount": 250,
  "lines": 25030,
  "domainCount": 51,
  "domains": [
   {
    "key": "components",
    "count": 3
   },
   {
    "key": "Accordion",
    "count": 1
   },
   {
    "key": "ActionButton",
    "count": 2
   },
   {
    "key": "Badge",
    "count": 1
   },
   {
    "key": "Breadcrumb",
    "count": 1
   },
   {
    "key": "ButtonGroup",
    "count": 1
   },
   {
    "key": "Datagrid",
    "count": 2
   },
   {
    "key": "DatePicker",
    "count": 1
   },
   {
    "key": "DateRange",
    "count": 1
   },
   {
    "key": "FileUpload",
    "count": 1
   },
   {
    "key": "Filter",
    "count": 1
   },
   {
    "key": "FilterTag",
    "count": 1
   },
   {
    "key": "Footer",
    "count": 1
   },
   {
    "key": "Icon",
    "count": 3
   },
   {
    "key": "IconNotificationBadge",
    "count": 1
   },
   {
    "key": "InformationalBadge",
    "count": 1
   },
   {
    "key": "KeyValuePair",
    "count": 1
   },
   {
    "key": "LayoutPanel",
    "count": 4
   },
   {
    "key": "List",
    "count": 1
   },
   {
    "key": "Masthead",
    "count": 1
   },
   {
    "key": "Menu",
    "count": 1
   },
   {
    "key": "Modal",
    "count": 1
   },
   {
    "key": "MultiSelect",
    "count": 1
   },
   {
    "key": "MultiStepWizard",
    "count": 1
   },
   {
    "key": "Navigation",
    "count": 1
   },
   {
    "key": "Pagination",
    "count": 2
   },
   {
    "key": "PatientBanner",
    "count": 1
   },
   {
    "key": "Popover",
    "count": 1
   },
   {
    "key": "ProgressIndicator",
    "count": 1
   },
   {
    "key": "ReactFormHook",
    "count": 1
   },
   {
    "key": "Search",
    "count": 1
   },
   {
    "key": "Select",
    "count": 1
   },
   {
    "key": "SideNav",
    "count": 1
   },
   {
    "key": "Slider",
    "count": 1
   },
   {
    "key": "Spinbox",
    "count": 1
   },
   {
    "key": "SwapList",
    "count": 1
   },
   {
    "key": "SystemNotification",
    "count": 1
   },
   {
    "key": "Tabs",
    "count": 2
   },
   {
    "key": "TextNotificationBadge",
    "count": 1
   },
   {
    "key": "Textarea",
    "count": 1
   },
   {
    "key": "TimePicker",
    "count": 1
   },
   {
    "key": "ToggleSwitch",
    "count": 1
   },
   {
    "key": "Toolbar",
    "count": 1
   },
   {
    "key": "Tooltip",
    "count": 1
   },
   {
    "key": "Tree",
    "count": 1
   },
   {
    "key": "DefectHighlight",
    "count": 1
   },
   {
    "key": "scripts",
    "count": 2
   },
   {
    "key": "CONTRIBUTING.md",
    "count": 1
   },
   {
    "key": "TESTING.md",
    "count": 1
   },
   {
    "key": "changelog.md",
    "count": 1
   },
   {
    "key": "versions.js",
    "count": 1
   }
  ],
  "imports": [
   "react",
   "@internal-ux/eds-react",
   "classnames",
   "uniqid",
   "@internal-ux/eds-datagrid",
   "moment",
   "@internal-ux/eds-list",
   "@internal-ux/eds-navigation",
   "@internal-ux/eds-popover",
   "@internal-ux/eds-select",
   "@internal-ux/eds-swaplist",
   "@internal-ux/eds-system-notification",
   "fs",
   "path",
   "~@internal-ux",
   "@testing-library/react"
  ],
  "elements": [
   "ActionButton",
   "Modal",
   "StepProps",
   "MultiStepWizard",
   "AccordionProps",
   "AccordionItemProps",
   "HTMLButtonElement",
   "AutoIcon",
   "HTMLAnchorElement",
   "BadgeProps",
   "HTMLElement",
   "HTMLInputElement",
   "HTMLDivElement",
   "T",
   "RowDetail",
   "CustomCellProps",
   "DatePickerProps",
   "DateRangeProps",
   "FileUploadProps",
   "FilterItem",
   "FilterProps",
   "FilterTagProps",
   "FooterProps",
   "HTMLSpanElement",
   "AutoIconProps",
   "Icon",
   "StaticIcon",
   "IconProps",
   "IconNotificationProps",
   "Badge",
   "InformationalProps",
   "DragDataModel",
   "DropPositionModel",
   "ItemModel",
   "ItemViewModel",
   "ListProps",
   "MastheadProps",
   "MenuItem",
   "MenuProps",
   "ModalProps",
   "SelectItem",
   "SelectProps",
   "MultiSelectProps",
   "MultiStepWizardProps",
   "NavigationItemProps",
   "NavigationProps",
   "Record",
   "Patient",
   "PatientBannerProps",
   "PopoverProps",
   "ProgressIndicatorProps",
   "SearchProps",
   "SideNavMainItemProps",
   "SideNavItemProps",
   "SideNavSubItemProps",
   "SliderError",
   "SliderProps",
   "SpinboxProps",
   "SwaplistProps",
   "TabsItemProps",
   "TabsProps",
   "TextNotificationProps",
   "HTMLTextAreaElement",
   "TextareaProps",
   "TimePickerProps",
   "Item",
   "TooltipProps",
   "TreeNode",
   "TreeNodeProps",
   "TreeProps",
   "DefectHighlightProps",
   "SystemNotification",
   "MyComponent"
  ],
  "exports": [
   "default",
   "AccordionItem",
   "CustomCell",
   "ExpandRow",
   "PrevButton"
  ],
  "functions": [],
  "classes": [],
  "routes": [],
  "apis": [],
  "sections": [
   "What is the right time to update EDS React ?",
   "New component basics",
   "Implement CSS-Only components",
   "Step 1: Carefully Read EDS \"Usage Patterns & Guidelines\"",
   "Step 2: Look at the \"Component Code\" tab (if available)",
   "Step 3: Get the component's code",
   "Step 4: Implement, Test, Create the story",
   "Testing",
   "Writing tests",
   "React Testing Library",
   "Release Notes",
   "[1.12.0] - 2022-09-26",
   "[1.11.2] - 2022-09-07",
   "[1.11.1] - 2022-08-22",
   "[1.11.0] - 2022-07-22",
   "[1.10.5] - 2022-06-17",
   "[1.10.4] - 2022-06-02",
   "[1.10.3] - 2022-05-16"
  ],
  "entries": [
   "A `.tsx` main file where the component is implemented/wrapped",
   "An `index.ts` file which exports everything from the component",
   "A `.stories.tsx` file where the component is showcased",
   "A `tests` folder which will contain the test files (for CSS-Only components)",
   "Possibly a `components` subfolder in case the component needs to be broken down into several subcomponents.",
   "If the component has an EDS wrapped version, this version should be the main file named `MyComponent.tsx`",
   "If the component only has a CSS-Only implementation, this version should be the main file named `MyComponent.tsx`",
   "`describe` represents the declaration of a set/collection of tests. It can be useful to separate your tests in different categories.",
   "`expect` represents the assertion that must be fulfilled so the test is considered as passed.",
   "feat: EDS React update of 1.12.0",
   "feat: import now EDS components",
   "Feature/update 1.11.2 (#345)",
   "fix: list onSelectionChanged should be optional (#344)",
   "feat: add info about update timing in contributing.md (#328)",
   "Update types and icons to match EDS 1.11.1",
   "feat: add new icons (#322)",
   "feat: EDS React update of 1.11.0 (#321)",
   "fix: add exports case for src and lib (#308)",
   "Update types and icons to match EDS 1.10.5",
   "fix: update class to apply action button styling on pagination icon … (#305)",
   "Update types and icons to match EDS 1.10.4",
   "DateRange's `DateChangedEvent` has been renamed as `DateRangeDateChangedEvent`",
   "MultiSelect's `ChangeEvent` has been renamed as `MultiSelectChangedEvent`",
   "Search's `ChangeEvent` has been renamed as `SearchChangeEvent`",
   "SideNav's `ItemSelectedEvent` has been renamed as `SideNavItemSelectedEvent`",
   "Spinbox's `ValueChangedEvent` has been renamed as `SpinboxValueChangedEvent`",
   "Textarea's `ValueEvent` has been renamed as `TextareaValueEvent`",
   "TimePicker's `ErrorEvent` has been renamed as `TimePickerErrorEvent`",
   "Update types and icons to match EDS 1.10.3"
  ],
  "libs": [],
  "assets": []
 },
 {
  "project": "erp-supervise",
  "slug": "erp-supervise",
  "host": "vue",
  "stack": [
   "Vue",
   "ECharts",
   "PDF/Excel"
  ],
  "moduleCount": 24,
  "routeCount": 40,
  "fileCount": 202,
  "lines": 61558,
  "domainCount": 3,
  "domains": [
   {
    "key": "views",
    "count": 16
   },
   {
    "key": "components",
    "count": 7
   },
   {
    "key": "TodoList",
    "count": 1
   }
  ],
  "imports": [
   "echarts",
   "vuex",
   "axios",
   "vuedraggable",
   "vue",
   "vue-fullpage.js",
   "echarts-gl",
   "qs",
   "vue-count-to"
  ],
  "elements": [
   "router-view",
   "cm-crumb",
   "cm-collapse",
   "el-form",
   "el-form-item",
   "el-date-picker",
   "el-button",
   "el-select",
   "el-option",
   "el-cascader",
   "el-option-group",
   "el-input",
   "el-date-picker--",
   "el-popover",
   "cm-panel",
   "cm-title",
   "el-divider",
   "el-table",
   "el-table-column",
   "el-row",
   "el-col",
   "el-upload--",
   "el-pagination",
   "el-dialog",
   "el-input-number",
   "el-alert",
   "panel-group",
   "el-header",
   "app-header",
   "full-page",
   "count-to",
   "vue-seamless-scroll",
   "el-carousel",
   "el-carousel-item",
   "el-card",
   "el-badge",
   "el-table-column--",
   "el-switch--",
   "el-tree",
   "cm-profess",
   "cm-add-dialog",
   "el-upload",
   "cm-guanzhu",
   "cm-daiban",
   "cm-daiyue",
   "el-tabs",
   "el-tab-pane",
   "el-link",
   "github-corner",
   "line-chart",
   "raddar-chart",
   "pie-chart",
   "bar-chart",
   "transaction-table",
   "todo-list",
   "box-card",
   "pan-thumb",
   "el-tag",
   "el-progress"
  ],
  "exports": [
   "index",
   "errorPage",
   "homePage",
   "retrievingquery",
   "Login",
   "DashboardAdmin",
   "Todo"
  ],
  "functions": [],
  "classes": [],
  "routes": [],
  "apis": [
   "get"
  ],
  "sections": [],
  "entries": [],
  "libs": [],
  "assets": []
 },
 {
  "project": "flaskProject2",
  "slug": "flaskproject2",
  "host": "react",
  "stack": [
   "Python"
  ],
  "moduleCount": 2,
  "routeCount": 0,
  "fileCount": 7,
  "lines": 552,
  "domainCount": 2,
  "domains": [
   {
    "key": "app.py",
    "count": 1
   },
   {
    "key": "util.py",
    "count": 1
   }
  ],
  "imports": [
   "flask",
   "pymysql",
   "app"
  ],
  "elements": [],
  "exports": [],
  "functions": [
   "home",
   "connect_db",
   "query",
   "get_user_table_data",
   "charts",
   "get_warehouse_data",
   "get_default_warehouse_data",
   "get_database",
   "close_database"
  ],
  "classes": [],
  "routes": [
   "/",
   "/charts",
   "/get_warehouse_data/<warehouse_code>",
   "/get_default_warehouse_data"
  ],
  "apis": [],
  "sections": [],
  "entries": [],
  "libs": [],
  "assets": []
 },
 {
  "project": "fyhwechat",
  "slug": "fyhwechat",
  "host": "vue",
  "stack": [
   "Vue",
   "Webpack"
  ],
  "moduleCount": 39,
  "routeCount": 11,
  "fileCount": 121,
  "lines": 40584,
  "domainCount": 2,
  "domains": [
   {
    "key": "views",
    "count": 38
   },
   {
    "key": "index.html",
    "count": 1
   }
  ],
  "imports": [
   "mint-ui",
   "better-scroll",
   "vuex",
   "exif-js"
  ],
  "elements": [
   "app-layout",
   "app-main",
   "mt-popup",
   "mt-picker",
   "app-footer",
   "app-header",
   "better-scroll",
   "empty-view",
   "input-number",
   "circle-css",
   "router-view",
   "coupon-item",
   "order-cell",
   "order-footer",
   "mt-actionsheet",
   "mt-datetime-picker",
   "Seats",
   "mt-button",
   "mt-tab-container",
   "mt-tab-container-item",
   "mt-cell"
  ],
  "exports": [
   "addressManage",
   "articleInfo",
   "articlePage",
   "index",
   "demo",
   "fxDetail",
   "feedback",
   "goodsSuccess",
   "login",
   "logisticsInfo",
   "FW",
   "myMessage",
   "myTemple",
   "namingInfo",
   "paySuccess",
   "orderList",
   "orderNaming",
   "personalInfo",
   "pray",
   "prayUpdate",
   "search",
   "selectSeat",
   "templeItem",
   "templeOrder",
   "updateMobile",
   "updateNickname"
  ],
  "functions": [],
  "classes": [],
  "routes": [],
  "apis": [
   "get"
  ],
  "sections": [],
  "entries": [],
  "libs": [],
  "assets": [
   "http://res.wx.qq.com/open/js/jweixin-1.2.0.js",
   "//cdn.jsdelivr.net/npm/eruda"
  ]
 },
 {
  "project": "HBulider",
  "slug": "hbulider",
  "host": "vue",
  "stack": [
   "Vue"
  ],
  "moduleCount": 7,
  "routeCount": 1,
  "fileCount": 647,
  "lines": 108498,
  "domainCount": 4,
  "domains": [
   {
    "key": "components",
    "count": 1
   },
   {
    "key": "uni-app-ios",
    "count": 2
   },
   {
    "key": "vue-element-app",
    "count": 2
   },
   {
    "key": "vue-uni-app",
    "count": 2
   }
  ],
  "imports": [
   "vue",
   "vuex",
   "element-ui",
   "path",
   "webpack",
   "html-webpack-plugin",
   "url",
   "autoprefixer",
   "vue-router",
   "axios",
   "qs"
  ],
  "elements": [
   "el-button",
   "el-table",
   "el-table-column",
   "el-dialog",
   "el-form",
   "el-form-item",
   "el-input",
   "el-select",
   "el-option",
   "el-col",
   "el-date-picker",
   "el-time-picker",
   "el-switch",
   "el-checkbox-group",
   "el-checkbox",
   "el-radio-group",
   "el-radio"
  ],
  "exports": [
   "HelloWorld",
   "index",
   "getRequest",
   "postRequest",
   "default"
  ],
  "functions": [],
  "classes": [],
  "routes": [],
  "apis": [],
  "sections": [
   "element-starter"
  ],
  "entries": [],
  "libs": [],
  "assets": []
 },
 {
  "project": "hc-apm-app",
  "slug": "hc-apm-app",
  "host": "react",
  "stack": [
   "Flutter"
  ],
  "moduleCount": 20,
  "routeCount": 0,
  "fileCount": 264,
  "lines": 22980,
  "domainCount": 6,
  "domains": [
   {
    "key": "pages",
    "count": 8
   },
   {
    "key": "lib",
    "count": 7
   },
   {
    "key": "web",
    "count": 2
   },
   {
    "key": "android_preprod_to_prod.js",
    "count": 1
   },
   {
    "key": "appid_config.js",
    "count": 1
   },
   {
    "key": "upload_to_obs.js",
    "count": 1
   }
  ],
  "imports": [
   "package:flutter",
   "package:flutter_bloc",
   "package:flutter_screenutil",
   "package:offline_solution",
   "package:background_fetch",
   "background_hint.dart",
   "package:fluttertoast",
   "main_content.dart",
   "dart:convert",
   "package:video_player",
   "package:flutter_staggered_animations",
   "package:flutter_staggered_grid_view",
   "package:url_launcher",
   "about_apm",
   "asset_report",
   "how_register",
   "package:carousel_slider",
   "components",
   "inkwellbutton.dart",
   "package:infinite_scroll_pagination",
   "package:dio",
   "package:badges",
   "package:flutter_treeview",
   "inventory",
   "nurse_site",
   "pm_work_order",
   "switch_container.dart",
   "work_order",
   "offline_summary",
   "personal_info",
   "personal_setting",
   "package:animated_text_kit",
   "package:shimmer",
   "dart:async",
   "package:flutter_sound",
   "package:path",
   "package:permission_handler",
   "package:webview_flutter",
   "package:flutter_sound_platform_interface",
   "dart:io",
   "dart:typed_data",
   "package:flutter_image_compress",
   "package:intl",
   "intl",
   "messages_en.dart",
   "messages_zh.dart",
   "query_params",
   "package:bloc_concurrency",
   "assets_query",
   "package:audio_session",
   "package:flutter_easyloading",
   "package:http_parser",
   "package:mime",
   "package:open_file",
   "package:path_provider",
   "package:cookie_jar",
   "package:dio_cookie_manager",
   "asset_query_task.dart",
   "inventory_task.dart",
   "nurse_site_task.dart"
  ],
  "elements": [
   "AppBarBtn",
   "CommonRespository",
   "OfflineBloc",
   "String",
   "MainContent",
   "AuthWraperView",
   "GlobalBloc",
   "AboutAPM",
   "Widget",
   "HomeContent",
   "Map",
   "MaterialColor",
   "Tile",
   "LoginForm",
   "FormState",
   "LoginBloc",
   "ShortKeyLogin",
   "NotificationContainer",
   "CmExtras",
   "NotificationBloc",
   "T",
   "InfiniteScroll",
   "OfflineSummaryBloc",
   "ServerBloc",
   "ProfileBody",
   "WorkBench",
   "NavigatorState",
   "BatchMsg",
   "OfflineEvent",
   "ToggleOfflineSwitchEvent",
   "ToggleCacheOnlineSwitchEvent",
   "ToggleAssetsQuerySwitchEvent",
   "AssetQueryFilterInitEvent",
   "SetAssetQueryParamtersEvent",
   "QueryAssetRowCountEvent",
   "RefreshAssetsQueryEvent",
   "InitOfflineStateEvent",
   "ToggleNurseSiteSwitchEvent",
   "RefreshNurseSiteEvent",
   "ToggleInventorySwitchEvent",
   "RefreshInventoryEvent",
   "ToggleWorkOrderSwitchEvent",
   "RefreshWorkOrderEvent",
   "AppendCompletedAPI",
   "EmptyCompletedAPI",
   "SetQueryStatusEvent",
   "TogglePmWorkOrderSwitchEvent",
   "RefreshPmWorkOrderEvent",
   "PmWorkOrderFilterInitEvent",
   "SetPmWorkOrderParamtersEvent",
   "PmWorkOrderRowCountEvent",
   "OfflineState",
   "GlobalEvent",
   "TranslateEvent",
   "InitDioInstanceEvent",
   "InitUserEvent",
   "SetWarningEvent",
   "RemoveWarningByKey",
   "Duration",
   "List",
   "TaskType",
   "SyncTask",
   "BarcodeScannerWithController",
   "TextSpan",
   "Signature",
   "WebViewController",
   "JavascriptHandler",
   "WebContainer",
   "JavascriptChannel",
   "InputForm",
   "TextFrom"
  ],
  "exports": [],
  "functions": [],
  "classes": [],
  "routes": [],
  "apis": [
   "fetch"
  ],
  "sections": [],
  "entries": [],
  "libs": [],
  "assets": []
 },
 {
  "project": "hc-apm-app-inhouse",
  "slug": "hc-apm-app-inhouse",
  "host": "react",
  "stack": [
   "Java"
  ],
  "moduleCount": 4,
  "routeCount": 0,
  "fileCount": 19,
  "lines": 2764,
  "domainCount": 3,
  "domains": [
   {
    "key": "app",
    "count": 2
   },
   {
    "key": "gradle",
    "count": 1
   },
   {
    "key": "webview",
    "count": 1
   }
  ],
  "imports": [],
  "elements": [],
  "exports": [],
  "functions": [],
  "classes": [],
  "routes": [],
  "apis": [
   "fetch"
  ],
  "sections": [
   "Custom Fetch Demo"
  ],
  "entries": [],
  "libs": [],
  "assets": []
 },
 {
  "project": "hc-apm-bi-davinci",
  "slug": "hc-apm-bi-davinci",
  "host": "react",
  "stack": [
   "Java"
  ],
  "moduleCount": 84,
  "routeCount": 3,
  "fileCount": 1301,
  "lines": 162579,
  "domainCount": 25,
  "domains": [
   {
    "key": "Container",
    "count": 4
   },
   {
    "key": "DataDrill",
    "count": 2
   },
   {
    "key": "Filters",
    "count": 2
   },
   {
    "key": "components",
    "count": 39
   },
   {
    "key": "Linkages",
    "count": 2
   },
   {
    "key": "ProgressBar",
    "count": 1
   },
   {
    "key": "SharePanel",
    "count": 1
   },
   {
    "key": "SplitPane",
    "count": 1
   },
   {
    "key": "StarPanel",
    "count": 1
   },
   {
    "key": "fullScreenPanel",
    "count": 1
   },
   {
    "key": "Layer",
    "count": 3
   },
   {
    "key": "Setting",
    "count": 3
   },
   {
    "key": "Toolbar",
    "count": 7
   },
   {
    "key": "ScheduleVizConfig",
    "count": 2
   },
   {
    "key": "SlideThumbnail",
    "count": 2
   },
   {
    "key": "Widget",
    "count": 1
   },
   {
    "key": "assembly",
    "count": 2
   },
   {
    "key": "server",
    "count": 2
   },
   {
    "key": "webapp",
    "count": 2
   },
   {
    "key": "CONTRIBUTING-CH.md",
    "count": 1
   },
   {
    "key": "MAINTAINING-CH.md",
    "count": 1
   },
   {
    "key": "common",
    "count": 1
   },
   {
    "key": "core",
    "count": 1
   },
   {
    "key": "davinci",
    "count": 1
   },
   {
    "key": "mybatis",
    "count": 1
   }
  ],
  "imports": [
   "react",
   "classnames",
   "antd",
   "containers",
   "app",
   "assets",
   "echarts",
   "utils",
   "libs",
   "components",
   "react-router-dom",
   "rc-animate",
   "react-quill",
   "quill-image-resize-module",
   "lodash",
   "react-hot-loader",
   "memoize-one",
   "codemirror",
   "react-dom",
   "reselect",
   "react-redux",
   "redux",
   "com.google.common.collect.Lists",
   "edp.core.consts.Consts",
   "edp.core.enums.HttpCodeEnum",
   "org.springframework.context.annotation.Bean",
   "org.springframework.context.annotation.Configuration",
   "org.springframework.web.bind.annotation.RequestMethod",
   "springfox.documentation.builders.ApiInfoBuilder",
   "springfox.documentation.builders.PathSelectors",
   "springfox.documentation.builders.RequestHandlerSelectors",
   "springfox.documentation.builders.ResponseMessageBuilder",
   "springfox.documentation.service.ApiInfo",
   "springfox.documentation.service.ApiKey",
   "springfox.documentation.service.ResponseMessage",
   "springfox.documentation.spi.DocumentationType",
   "springfox.documentation.spring.web.plugins.Docket",
   "springfox.documentation.swagger2.annotations.EnableSwagger2",
   "java.util.ArrayList",
   "java.util.List",
   "org.springframework.boot.SpringApplication",
   "org.springframework.boot.autoconfigure.EnableAutoConfiguration",
   "org.springframework.boot.autoconfigure.SpringBootApplication",
   "org.springframework.scheduling.annotation.EnableScheduling",
   "react-helmet",
   "moment"
  ],
  "elements": [
   "IContainerProps",
   "Breadcrumb",
   "Icon",
   "IFilterControlProps",
   "IFilterPanelProps",
   "ILinkageConfigProps",
   "ILinkageFormProps",
   "IShareFormProps",
   "Row",
   "Col",
   "IStar",
   "IUploadProps",
   "AntUpload",
   "IVideoProps",
   "IMenusProps",
   "Link",
   "Menu",
   "IDashboardActionProps",
   "IDashboardFormProps",
   "IFormedView",
   "IQueryConditions",
   "IDashboardLinkageConfigProps",
   "IDashboardToolbarProps",
   "ButtonProps",
   "IDisplayBottomProps",
   "Tooltip",
   "Slider",
   "IDisplayContainerProps",
   "Chart",
   "Rectangle",
   "Timer",
   "LayerContextMenu",
   "LayerDraggable",
   "LayerResizable",
   "LayerBox",
   "LayerTool",
   "LayerTooltip",
   "LayerCore",
   "IDisplayParams",
   "ILayerParams",
   "ILayerSettingFormProps",
   "WrappedFormUtils",
   "SlideLayerSettingForm",
   "ISlideParams",
   "ISlideSettingFormProps",
   "IChartProps",
   "IOperationBarProps",
   "ButtonGroup",
   "IToolbarPreviewProps",
   "IconFont",
   "IToolbarSettingProps",
   "IShareProps",
   "Popover",
   "IToolbarSlideProps",
   "IScheduleVizConfigProps",
   "TreeProps",
   "IVizSelectTreeProps",
   "IResetConnectionModalProps",
   "ISourceFormValues",
   "IUploadCsvFormProps",
   "IViewBase",
   "ICopyModalProps",
   "InputNumber",
   "IEditorContainerProps",
   "HTMLDivElement",
   "IEditorContainerStates",
   "IEditorStepProps",
   "Steps",
   "Step",
   "IModelAuthModalProps",
   "IModelAuthModalStates",
   "ISourceTableProps",
   "HTMLInputElement",
   "ISqlEditorProps",
   "HTMLTextAreaElement",
   "ISqlPreviewProps",
   "ColumnProps",
   "IVariableModalProps",
   "Option",
   "IViewVariableListProps"
  ],
  "exports": [
   "Body",
   "default",
   "Title",
   "DataDrillHistory",
   "DataDrill",
   "FilterControl",
   "FilterPanel",
   "LinkageConfig",
   "LinkageForm",
   "ShareForm",
   "Star",
   "Video",
   "Menus",
   "DashboardAction",
   "DashboardForm",
   "DashboardItemControlPanel",
   "DashboardLinkageConfig",
   "DashboardToolbar",
   "UploadCsvForm",
   "CopyModal",
   "EditorBottom",
   "EditorContainer",
   "EditorSteps",
   "ModelAuthModal",
   "SourceTable",
   "SqlEditor",
   "SqlPreview",
   "VariableModal",
   "ViewVariableList",
   "DisplayFormModal",
   "DisplayList",
   "PortalForm",
   "PortalList",
   "Widget",
   "WidgetList",
   "Workbench",
   "VariableConfigForm",
   "VariableConfigTable",
   "WidgetSelector",
   "ViewList",
   "ConditionValuesControl",
   "SharePanel",
   "Register"
  ],
  "functions": [
   "createRestApi",
   "main"
  ],
  "classes": [
   "SwaggerConfiguration",
   "DavinciServerApplication"
  ],
  "routes": [],
  "apis": [],
  "sections": [
   "Contributing",
   "贡献范畴",
   "Bug 反馈与修复",
   "功能交流、实现、重构",
   "Issue 答疑",
   "文档改进",
   "国际化",
   "贡献流程",
   "分支结构",
   "开发指引",
   "前端",
   "Maintaining",
   "项目管理",
   "开发计划",
   "维护清单",
   "版本发布周期及流程"
  ],
  "entries": [
   "dev-0.3: 默认分支，主要开发分支；",
   "master: 最近一次稳定 release 的源码，偶尔会多几次 hotfix 提交；",
   "dev-0.2: 0.2 版本源码，目前 0.2 版本已经停止更新，如有 0.2 版本使用者或是需要进行二次开发的用户可以参考此分支。",
   "功能描述标题",
   "功能设计明细及原理",
   "如果包含子功能项，请逐一列出",
   "所有功能可以正常运行",
   "与此版本相关的 Issue 和 PR 已经被正确处理",
   "新建一个 PR 将 dev-0.3 分支合并到 master，所有发布操作需要在 master 分支上进行。**注意！不要使用 squash merge！防止提交信息丢失！**",
   "从 master 新建一个 release 分支用来做发布的修改（例如：git checkout -b release-beta.7）",
   "在 CHANGELOG.md 里添加发布日志，可以用 compare 功能找到当前和之前版本的区别，将有价值的改动如实反馈给用户",
   "对用户使用上无感知的改动建议（文档修补、微小的样式优化、代码风格重构等等）不要提及，保持 changelog 的内容有效性",
   "用面向开发者的角度和叙述方式撰写 changelog，不描述修复细节，描述问题和对开发者的影响",
   "尽量给出原始的 PR 链接，社区提交的 PR 改动加上提交者的链接或 Issue 链接",
   "如果不确定改动的真实目的，可以向提交者进行咨询",
   "push release 分支并发起 changelog 的 PR 请其他 Committee 成员进行 Review",
   "PR 的内容里填上 changelog 内容，好处是版本 changelog 的 PR 会关联在各个 issue 中，很容易知道 Issue 在哪个版本被改了",
   "更新日志的修改合并后，删除 release-x 分支，给当前 master 分支打上版本号 tag",
   "上传 release 包，发布 release note"
  ],
  "libs": [],
  "assets": []
 },
 {
  "project": "hc-apm-bi-react",
  "slug": "hc-apm-bi-react",
  "host": "react",
  "stack": [
   "React",
   "Ant Design",
   "Webpack",
   "ECharts",
   "WebSocket",
   "二维码"
  ],
  "moduleCount": 30,
  "routeCount": 24,
  "fileCount": 224,
  "lines": 94590,
  "domainCount": 3,
  "domains": [
   {
    "key": "views",
    "count": 13
   },
   {
    "key": "components",
    "count": 14
   },
   {
    "key": "scripts",
    "count": 3
   }
  ],
  "imports": [
   "react",
   "antd",
   "echarts",
   "lodash",
   "moment",
   "@ant-design/icons",
   "file-saver",
   "docx",
   "@components/Hooks",
   "echarts-for-react",
   "xlsx-js-style",
   "html2canvas",
   "@urls/axios",
   "reconnecting-websocket",
   "classnames",
   "@urls/utils",
   "react-tsparticles",
   "query-string",
   "axios",
   "react-hook-form",
   "sockjs-client",
   "stompjs",
   "qrcode.react",
   "react-beautiful-dnd",
   "path",
   "react-dev-utils",
   "fs-extra",
   "webpack",
   "fs",
   "webpack-dev-server",
   "jest",
   "child_process"
  ],
  "elements": [
   "Space",
   "Row",
   "Col",
   "TitleCard",
   "AssetOverview",
   "AssetsInMaintain",
   "ResponseTime",
   "PayCircleFilled",
   "CreditCardFilled",
   "RedEnvelopeFilled",
   "SafetyCertificateFilled",
   "PieChartFilled",
   "CheckCircleFilled",
   "GoldFilled",
   "PauseCircleFilled",
   "ApiFilled",
   "SignalFilled",
   "FundFilled",
   "TransactionOutlined",
   "Option",
   "DatePicker",
   "Period",
   "ReactEcharts",
   "TreeNode",
   "Result",
   "NoTask",
   "AlertSvg",
   "WarningSvg",
   "PassSvg",
   "PassNodelayNoteSvg",
   "PassDelayNoteSvg",
   "PassDelayNonoteSvg",
   "NoStartSvg",
   "WorkingSvg",
   "Layout",
   "Header",
   "ConfigProvider",
   "Content",
   "Spin",
   "Xscroll",
   "Chart",
   "Percent",
   "GroupItem",
   "RowItem",
   "Descriptions",
   "EditOutlined",
   "Modal",
   "MyForm",
   "ButtonGroup",
   "UserInfo",
   "KpiEcharts",
   "ContractTab",
   "MendApr",
   "TotalApr",
   "Radio",
   "Carousel"
  ],
  "exports": [
   "AssetOverview",
   "AssetsInMaintain",
   "ApmIndex",
   "TitleCard",
   "Chart",
   "default",
   "//   echarts\n//",
   "handleExportExcel",
   "format",
   "menuList",
   "deviceColumns",
   "calendarContext",
   "AlertSvg",
   "WarningSvg",
   "filterOptions",
   "UrlParams",
   "sweeper_distribution",
   "venderContext",
   "VenderContextProvider",
   "echartsOpt",
   "useQuery",
   "MyForm"
  ],
  "functions": [],
  "classes": [],
  "routes": [],
  "apis": [
   "fetch"
  ],
  "sections": [],
  "entries": [],
  "libs": [],
  "assets": []
 },
 {
  "project": "hc-apm-county-dashboard2",
  "slug": "hc-apm-county-dashboard2",
  "host": "react",
  "stack": [
   "React",
   "Ant Design",
   "ECharts",
   "二维码"
  ],
  "moduleCount": 31,
  "routeCount": 0,
  "fileCount": 330,
  "lines": 57833,
  "domainCount": 7,
  "domains": [
   {
    "key": "routes",
    "count": 25
   },
   {
    "key": "MenuTree",
    "count": 1
   },
   {
    "key": "components",
    "count": 1
   },
   {
    "key": "autoscroll",
    "count": 1
   },
   {
    "key": "canvas",
    "count": 1
   },
   {
    "key": "echarts",
    "count": 1
   },
   {
    "key": "item",
    "count": 1
   }
  ],
  "imports": [
   "react",
   "antd",
   "react-redux",
   "@ant-design/icons",
   "moment",
   "react-dom",
   "@antv/l7",
   "@antv/l7-maps",
   "qrcode.react",
   "svg-path-to-canvas",
   "animejs",
   "parse5",
   "uuid",
   "immutability-helper",
   "tree-tool",
   "ellipsus",
   "noru-utils",
   "lodash-es",
   "echarts",
   "@amap/amap-jsapi-loader",
   "echarts-for-react",
   "react-router-dom",
   "react-countup",
   "split-type",
   "gsap",
   "react-horselight"
  ],
  "elements": [
   "FivePage",
   "TwoPage",
   "Pad",
   "Checkbox",
   "SvgCircle",
   "FileProtectOutlined",
   "ExclamationCircleOutlined",
   "LvOther",
   "Lv1",
   "Lv2",
   "Lv3",
   "BorderDiv",
   "Battery",
   "QRCode",
   "QrcodeOutlined",
   "GEFadeInOut",
   "Radio",
   "LayoutSetting",
   "Tree",
   "Modal",
   "NodeInfo",
   "PageConfig",
   "Space",
   "Popconfirm",
   "Row",
   "Col",
   "Item",
   "MapBasic",
   "WrapMapCanChangeOrg",
   "AutoCarousel",
   "DeviceControl",
   "Pie",
   "GEGauge",
   "Total",
   "AssetTable",
   "Fade",
   "Line",
   "Card",
   "Spin",
   "PieHeadChart",
   "PiePelvisChart",
   "PieSpineChart",
   "PieShoulderChart",
   "PieRibsChart",
   "PieAldomenChart",
   "PieExtremityChart",
   "ReactEcharts",
   "Device",
   "Scannum",
   "Trendchart",
   "ScanPosition",
   "Keytech",
   "Round",
   "Countup",
   "Topround",
   "Iotmap",
   "Tablescroll",
   "Industry",
   "Teacher",
   "Specialized",
   "TimelineCard",
   "ScorllCard",
   "ScrollImg",
   "Progress",
   "Timeline",
   "PageTitle"
  ],
  "exports": [
   "DevPreview",
   "FivePage",
   "TwoPage",
   "default",
   "mockData",
   "UnitySetting",
   "PageConfig",
   "MenuTree",
   "NodeInfo",
   "Layout1",
   "Layout2",
   "Layout4",
   "ApmPage",
   "AcctComponentPropsConfigForm",
   "ScalePage",
   "TitleRender"
  ],
  "functions": [],
  "classes": [],
  "routes": [],
  "apis": [
   "post",
   "get"
  ],
  "sections": [],
  "entries": [],
  "libs": [],
  "assets": []
 },
 {
  "project": "hc-apm-ec-rule",
  "slug": "hc-apm-ec-rule",
  "host": "react",
  "stack": [
   "React",
   "Ant Design",
   "Vite"
  ],
  "moduleCount": 12,
  "routeCount": 0,
  "fileCount": 39,
  "lines": 5800,
  "domainCount": 3,
  "domains": [
   {
    "key": "pages",
    "count": 7
   },
   {
    "key": "components",
    "count": 4
   },
   {
    "key": "index.html",
    "count": 1
   }
  ],
  "imports": [
   "react",
   "react-router-dom",
   "antd",
   "dayjs",
   "react-hook-form"
  ],
  "elements": [
   "Result",
   "Switch",
   "Controller"
  ],
  "exports": [
   "ACTION_TYPE",
   "INITIAL_STATE",
   "assetReducer",
   "default",
   "MyForm",
   "FormInput",
   "PageHeader"
  ],
  "functions": [],
  "classes": [],
  "routes": [],
  "apis": [],
  "sections": [
   "EC rule"
  ],
  "entries": [],
  "libs": [],
  "assets": [
   "/favicon.ico",
   "/src/main.jsx"
  ]
 },
 {
  "project": "hc-apm-flutter-mobile",
  "slug": "hc-apm-flutter-mobile",
  "host": "react",
  "stack": [
   "Flutter"
  ],
  "moduleCount": 6,
  "routeCount": 0,
  "fileCount": 50,
  "lines": 3541,
  "domainCount": 1,
  "domains": [
   {
    "key": "lib",
    "count": 6
   }
  ],
  "imports": [
   "package:flash",
   "package:flutter",
   "package:intl",
   "intl",
   "dart:async",
   "messages_en.dart",
   "messages_zh_CN.dart",
   "dart:ui",
   "package:hc_apm_flutter_mobile",
   "package:shared_preferences",
   "package:flutter_sound",
   "dart:convert",
   "package:barcode_scan",
   "package:circular_menu",
   "package:flutter_inappwebview",
   "package:provider",
   "channel",
   "circleMenu",
   "js",
   "loadding",
   "dart:io",
   "package:dio",
   "overlay.dart",
   "package:file",
   "package:path_provider",
   "package:http_parser",
   "package:permission_handler"
  ],
  "elements": [
   "String",
   "APMView",
   "JPushWrapped",
   "Widget",
   "ServerPicker",
   "EdgeInsetsGeometry"
  ],
  "exports": [],
  "functions": [],
  "classes": [],
  "routes": [],
  "apis": [],
  "sections": [],
  "entries": [],
  "libs": [],
  "assets": []
 },
 {
  "project": "hc-apm-geops",
  "slug": "hc-apm-geops",
  "host": "react",
  "stack": [
   "React",
   "Ant Design",
   "Webpack",
   "ECharts",
   "PDF/Excel",
   "二维码"
  ],
  "moduleCount": 35,
  "routeCount": 0,
  "fileCount": 239,
  "lines": 32411,
  "domainCount": 2,
  "domains": [
   {
    "key": "containers",
    "count": 23
   },
   {
    "key": "components",
    "count": 12
   }
  ],
  "imports": [
   "dva",
   "react",
   "antd",
   "axios",
   "react-color",
   "moment",
   "querystring",
   "lodash",
   "qrcode.react",
   "xlsx",
   "react-awesome-query-builder",
   "masonry-layout",
   "uuid",
   "react-router-dom",
   "rc-tween-one"
  ],
  "elements": [
   "Divider",
   "Spin",
   "AdvDetail",
   "Icon",
   "Popconfirm",
   "Modal",
   "Affix",
   "Tree",
   "CustomsConnectivity",
   "Tooltip",
   "IssuePlatform",
   "APMIssueContent",
   "APMIssueReply",
   "LazyImage",
   "Row",
   "Col",
   "Voice",
   "Reply",
   "EditableTagGroup",
   "Popover",
   "Tag",
   "Tabs",
   "TabPane",
   "Pending",
   "ApprovalList",
   "Upload",
   "Search",
   "RangePicker",
   "Badge",
   "Option",
   "DatePicker",
   "Query",
   "Layout",
   "Header",
   "Sider",
   "UsIcons",
   "SearchFilter",
   "TimePicker",
   "MessageContent",
   "Remove",
   "TenantSelector",
   "UserSelector",
   "Radio",
   "MediaPostSendSelector",
   "Drawer",
   "IBMessageTable",
   "IBMessages",
   "Link",
   "MediaPostPreview",
   "PostCard",
   "Pagination",
   "RadioGroup",
   "MediaPostSendGroup"
  ],
  "exports": [
   "default",
   "URLS",
   "Approval",
   "URLs",
   "GeOpsMediaPosts",
   "MediaPost",
   "MediaPostHistory",
   "TextMessageCreate",
   "TextMessageList",
   "AutoResponseList",
   "AutoResponseEdit",
   "TipList",
   "TipEdit",
   "CourseManage",
   "PublishCourse",
   "HotSearch",
   "PublishContext",
   "getTree",
   "UploadImage",
   "UploadFile",
   "Preview",
   "PushMessage",
   "PubTime",
   "Tips",
   "IBMessage",
   "Source",
   "Tags",
   "DeviceRelation",
   "Channel",
   "WechatExternal",
   "EditButton",
   "UploadButton",
   "PreviewButton",
   "SendButton",
   "RemoveButton",
   "RegionSelector"
  ],
  "functions": [],
  "classes": [],
  "routes": [],
  "apis": [
   "get",
   "put",
   "post",
   "delete",
   "fetch"
  ],
  "sections": [],
  "entries": [],
  "libs": [],
  "assets": []
 },
 {
  "project": "hc-apm-getc-system",
  "slug": "hc-apm-getc-system",
  "host": "vue",
  "stack": [
   "Vue"
  ],
  "moduleCount": 4,
  "routeCount": 8,
  "fileCount": 159,
  "lines": 44771,
  "domainCount": 2,
  "domains": [
   {
    "key": "java",
    "count": 1
   },
   {
    "key": "components",
    "count": 3
   }
  ],
  "imports": [
   "java.math.BigDecimal",
   "com.getc.system.security.filter.JwtAuthenticationFilter",
   "com.getc.system.security.handler.AccessDeniedHandlerImpl",
   "com.getc.system.security.handler.AuthenticationEntryPointImpl",
   "com.getc.system.security.handler.LogoutSuccessHandlerImpl",
   "lombok.AllArgsConstructor",
   "org.springframework.beans.factory.annotation.Autowired",
   "org.springframework.context.annotation.Bean",
   "org.springframework.context.annotation.Configuration",
   "org.springframework.http.HttpMethod",
   "org.springframework.security.authentication.AuthenticationManager",
   "org.springframework.security.authentication.AuthenticationProvider",
   "org.springframework.security.authentication.ProviderManager",
   "org.springframework.security.authentication.dao.DaoAuthenticationProvider",
   "org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity",
   "org.springframework.security.config.annotation.web.builders.HttpSecurity",
   "org.springframework.security.config.annotation.web.configuration.EnableWebSecurity",
   "org.springframework.security.config.annotation.web.configuration.WebSecurityCustomizer",
   "org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer",
   "org.springframework.security.config.annotation.web.configurers.HeadersConfigurer",
   "org.springframework.security.core.context.SecurityContextHolder",
   "org.springframework.security.core.userdetails.UserDetailsService",
   "org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder",
   "org.springframework.security.crypto.password.PasswordEncoder",
   "vue",
   "vue-router",
   "vuex"
  ],
  "elements": [
   "AuthenticationProvider"
  ],
  "exports": [],
  "functions": [
   "passwordEncoder",
   "daoAuthenticationProvider",
   "authenticationManager",
   "ignoringCustomizer",
   "getDb1DataSource",
   "getMysqlDataSource",
   "corsFilter",
   "addResourceHandlers",
   "claimSetVerifier",
   "registerWebSocketHandlers"
  ],
  "classes": [
   "Constant",
   "WebSecurityConfig",
   "DataSourceConfigForGetc",
   "DataSourceConfigForMysql",
   "ConfigurerAdapter",
   "SysStartConfig",
   "WebSocketConfig"
  ],
  "routes": [],
  "apis": [],
  "sections": [],
  "entries": [],
  "libs": [],
  "assets": []
 },
 {
  "project": "hc-apm-iconnect",
  "slug": "hc-apm-iconnect",
  "host": "react",
  "stack": [
   "React",
   "Ant Design",
   "Webpack"
  ],
  "moduleCount": 4,
  "routeCount": 3,
  "fileCount": 52,
  "lines": 22918,
  "domainCount": 2,
  "domains": [
   {
    "key": "views",
    "count": 1
   },
   {
    "key": "scripts",
    "count": 3
   }
  ],
  "imports": [
   "react",
   "react-dom",
   "@utils/system",
   "@service/wx",
   "@utils/axios",
   "@utils/util",
   "query-string",
   "moment",
   "antd-mobile",
   "antd",
   "@ant-design/icons",
   "@hooks/hooks",
   "recorder-core",
   "path",
   "react-dev-utils",
   "fs-extra",
   "webpack",
   "fs",
   "webpack-dev-server",
   "jest",
   "child_process"
  ],
  "elements": [
   "AudioFilled",
   "CaretRightFilled",
   "PauseOutlined",
   "DeleteFilled",
   "PhoneOutlined",
   "Asterisk",
   "Popover",
   "QuestionCircleTwoTone",
   "AutoComplete",
   "ImagePicker"
  ],
  "exports": [
   "Iconnect",
   "default"
  ],
  "functions": [],
  "classes": [],
  "routes": [],
  "apis": [],
  "sections": [],
  "entries": [],
  "libs": [],
  "assets": []
 },
 {
  "project": "hc-apm-imaging-insights",
  "slug": "hc-apm-imaging-insights",
  "host": "react",
  "stack": [
   "React",
   "Ant Design",
   "ECharts"
  ],
  "moduleCount": 4,
  "routeCount": 0,
  "fileCount": 154,
  "lines": 25758,
  "domainCount": 4,
  "domains": [
   {
    "key": "components",
    "count": 1
   },
   {
    "key": "CHANGELOG.md",
    "count": 1
   },
   {
    "key": "CODE_OF_CONDUCT.md",
    "count": 1
   },
   {
    "key": "CONTRIBUTING.md",
    "count": 1
   }
  ],
  "imports": [
   "react",
   "antd",
   "moment"
  ],
  "elements": [],
  "exports": [],
  "functions": [],
  "classes": [],
  "routes": [],
  "apis": [],
  "sections": [
   "Changelog for imaging-insights",
   "1.0.0",
   "Contributor Covenant Code of Conduct",
   "Our Pledge",
   "Our Standards",
   "Our Responsibilities",
   "Scope",
   "Enforcement",
   "Contributing to dva-react-hook",
   "Our Development Process",
   "Pull Requests",
   "Contributor License Agreement (\"CLA\")",
   "Issues",
   "Coding Style",
   "License"
  ],
  "entries": [
   "Using welcoming and inclusive language",
   "Being respectful of differing viewpoints and experiences",
   "Gracefully accepting constructive criticism",
   "Focusing on what is best for the community",
   "Showing empathy towards other community members",
   "The use of sexualized language or imagery and unwelcome sexual attention or",
   "Trolling, insulting/derogatory comments, and personal or political attacks",
   "Public or private harassment",
   "Publishing others' private information, such as a physical or electronic",
   "Other conduct which could reasonably be considered inappropriate in a",
   "Fork the repo and create your branch from `master`.",
   "If you've added code that should be tested, add tests.",
   "If you've changed APIs, update the documentation.",
   "Ensure the test suite passes.",
   "Make sure your code lints.",
   "If you haven't already, complete the Contributor License Agreement (\"CLA\")."
  ],
  "libs": [],
  "assets": []
 },
 {
  "project": "hc-apm-local-admin",
  "slug": "hc-apm-local-admin",
  "host": "react",
  "stack": [
   "React",
   "Ant Design",
   "Vite"
  ],
  "moduleCount": 14,
  "routeCount": 0,
  "fileCount": 48,
  "lines": 17550,
  "domainCount": 3,
  "domains": [
   {
    "key": "pages",
    "count": 10
   },
   {
    "key": "components",
    "count": 3
   },
   {
    "key": "index.html",
    "count": 1
   }
  ],
  "imports": [
   "react",
   "react-hook-form",
   "react-router-dom",
   "@internal-ux/eds-react",
   "antd",
   "@gehc-ux/eds-react",
   "dayjs"
  ],
  "elements": [
   "Panel",
   "Datagrid",
   "Textbox",
   "ActionButton",
   "StaticIcon",
   "Icon",
   "Empty",
   "Fragment",
   "Result",
   "SideNav",
   "Controller",
   "ActivityIndicator",
   "Masthead",
   "Breadcrumb"
  ],
  "exports": [
   "ACTION_TYPE",
   "INITIAL_STATE",
   "accountReducer",
   "default",
   "alarmLogReducer",
   "assetReducer",
   "logReducer",
   "Menu",
   "MyForm",
   "FormInput",
   "PageHeader"
  ],
  "functions": [],
  "classes": [],
  "routes": [],
  "apis": [],
  "sections": [
   "远程守护设备管理"
  ],
  "entries": [],
  "libs": [],
  "assets": [
   "/favicon.ico",
   "/src/main.jsx"
  ]
 },
 {
  "project": "hc-apm-mobile",
  "slug": "hc-apm-mobile",
  "host": "react",
  "stack": [
   "React",
   "Ant Design",
   "Webpack",
   "TypeScript",
   "ECharts",
   "PDF/Excel",
   "二维码",
   "表单引擎"
  ],
  "moduleCount": 144,
  "routeCount": 38,
  "fileCount": 904,
  "lines": 160999,
  "domainCount": 10,
  "domains": [
   {
    "key": "containers",
    "count": 43
   },
   {
    "key": "components",
    "count": 75
   },
   {
    "key": "floatingBox",
    "count": 1
   },
   {
    "key": "pulltorefresh",
    "count": 1
   },
   {
    "key": "select",
    "count": 13
   },
   {
    "key": "watermark",
    "count": 1
   },
   {
    "key": "common",
    "count": 7
   },
   {
    "key": "QWEN.md",
    "count": 1
   },
   {
    "key": "optimization-guide.md",
    "count": 1
   },
   {
    "key": "polyfill-globalthis.js",
    "count": 1
   }
  ],
  "imports": [
   "react",
   "antd-form-builder",
   "antd",
   "moment",
   "react-router",
   "@constants",
   "antd-mobile",
   "react-redux",
   "react-weui",
   "dva",
   "@components",
   "rc-form",
   "noru-utils",
   "react-redux-form",
   "dva-react-hook",
   "@ant-design/icons",
   "qrcode.react",
   "react-papaparse",
   "jszip",
   "react-markdown",
   "remark-gfm",
   "react-countup",
   "echarts-for-react",
   "echarts",
   "@components/Slides",
   "@components/IBQ&A",
   "react-dom",
   "lodash",
   "query-string",
   "url-pattern",
   "src",
   "redux",
   "@components/RepairContact",
   "dayjs",
   "prop-types",
   "querystring",
   "@components/TagInput",
   "@components/select",
   "react-i18next",
   "@components/UserInfo",
   "vconsole",
   "@components/QrCode",
   "fs",
   "@components/ImageUploader",
   "@constants/util",
   "@containers/device",
   "immutable",
   "react-transition-group",
   "weixin-js-sdk",
   "image-compressor.js",
   "exif-js",
   "qr-scanner",
   "react-canvas-draw",
   "@images/aiSlide.png",
   "react-sortable-hoc",
   "classnames"
  ],
  "elements": [
   "NotFe",
   "Hint",
   "Done",
   "ListItem",
   "Divider",
   "Icon",
   "Deadline",
   "Tabs",
   "SegmentedControl",
   "Collapse",
   "Panel",
   "RegList",
   "Search",
   "Popconfirm",
   "Loading",
   "Title",
   "ValidateHint",
   "EventInput",
   "EventDatePicker",
   "SelectOrgNew",
   "InputItem",
   "EventRadio",
   "Result",
   "WhiteSpace",
   "NavBar",
   "List",
   "SearchBar",
   "DP",
   "ConfirmContent",
   "Props",
   "DetailItem",
   "TeamOutlined",
   "FieldTimeOutlined",
   "FieldNumberOutlined",
   "AccountBookOutlined",
   "Xscroll",
   "AddList",
   "SaveOutlined",
   "Option",
   "CodepenOutlined",
   "HighlightOutlined",
   "IdcardOutlined",
   "InputNumber",
   "TransactionOutlined",
   "DatabaseOutlined",
   "CloseOutlined",
   "Fragment",
   "Modal",
   "Checkbox",
   "LeftMessage",
   "LoadingOutlined",
   "LeftOutlined",
   "UsabilityHeader",
   "HeaderData",
   "Items",
   "SelectOpt",
   "RadioGroup",
   "PullToRefreshList",
   "ActicleItem",
   "IframeBox",
   "DetailEchart",
   "Link",
   "MoreInfo",
   "Tag",
   "Item",
   "DatePicker",
   "Radio",
   "ImageUploader",
   "ImageUploaderByWindow",
   "Calendar",
   "Logo",
   "Upload",
   "APMList",
   "Page",
   "FormWrapper",
   "FormCell",
   "Dialog",
   "PanelBody",
   "MediaBox",
   "MediaBoxTitle"
  ],
  "exports": [
   "default",
   "GeneralMsg",
   "EventsState_Action_to_Status_Mapping",
   "REPORTER_TABS",
   "APPROVER_TABS",
   "adverseEventStatus_valueLabel",
   "STATE_ACTION_HTTP_URL",
   "EventsContext",
   "ColdHeadList",
   "EEDetail",
   "EEList",
   "myContext",
   "MyContextProvider",
   "Usability",
   "ChannelActicle",
   "Detail",
   "searcCont",
   "search",
   "Form",
   "Trainee",
   "Result",
   "ImageUploader",
   "eventsState_role",
   "eventsState_signatureId",
   "TRANSACTION_CATEGORY",
   "FormWrapper",
   "PersonInfo",
   "FormSelector",
   "FormInput",
   "FormCheckbox",
   "monitoredIbStatus",
   "Colors",
   "SeriesColors",
   "DeviceMonitor",
   "DeviceEEList",
   "DeviceEdit",
   "DeviceUploader",
   "DeviceProps",
   "DeviceFilter",
   "DeviceList",
   "Device",
   "默认",
   "FormSelectorWithPlaceholder",
   "PmOrderContext",
   "PM_RULE_SESSION_KEY",
   "PmOrder",
   "Preview",
   "PmOrderForm",
   "List",
   "ListHeader",
   "FilterHeader",
   "HorizontalList",
   "Alarm",
   "Inventory",
   "Common",
   "Pmorder",
   "Inspection",
   "User",
   "Workorder",
   "WX"
  ],
  "functions": [],
  "classes": [],
  "routes": [],
  "apis": [
   "post"
  ],
  "sections": [
   "Healthcare APM Mobile (sample-mobile)",
   "Project Overview",
   "Key Characteristics",
   "Tech Stack",
   "Core Frameworks",
   "UI Libraries",
   "Key Dependencies",
   "Development Tools",
   "Project Structure",
   "sample-mobile 构建与性能优化指南",
   "P0 — 高优先级（首屏体积影响最大）",
   "1. echarts 从 vendor 移除 + 按需导入"
  ],
  "entries": [
   "**Platform**: Mobile-first PWA targeting WeChat, DingTalk, and Feishu browser environments",
   "**Architecture**: DvaJS (Redux-based) with React Router v3",
   "**Dual Backend Support**: Supports two independent backend environments:",
   "**IB (Integrated Business)**: `sample-ib-*` domains",
   "**ACCT (Account)**: `sample-acct-*` domains",
   "**Multi-environment**: Development, staging (stg/stg_ib), pre-production (pre/pre_ib), and production (prod/prod_ib)",
   "**Ant Design** (^3.22.0) - Desktop components",
   "**Ant Design Mobile** (^2.3.1) - Mobile components",
   "**WeUI** (^1.1.3) - WeChat-native UI components",
   "**React WeUI** (^1.2.2)",
   "**i18n**: `i18next`, `react-i18next` - Internationalization",
   "**HTTP**: `superagent` - API requests",
   "**Charts**: `echarts`, `echarts-for-react`",
   "**Utils**: `lodash`, `moment`, `classnames`, `jwt-decode`",
   "**Native SDKs**: `weixin-js-sdk`, `dingtalk-jsapi`",
   "**Transpilers**: Babel (^7.x), TypeScript (^3.7.4)",
   "**Linting**: ESLint (^6.8.0), TSLint",
   "**Formatting**: Prettier",
   "**CSS Preprocessors**: LESS, SASS",
   "`webpack.config.js` — vendor entry",
   "`src/containers/report/quarterlyReport/components/echartsItem.js`",
   "`src/containers/report/health/rose_pie.js`",
   "`src/containers/device/DeviceUS.js`",
   "`src/containers/device/DeviceMonitor.js`",
   "从 vendor entry 中移除 `echarts`：",
   "将 4 个文件的全量导入改为按需导入：",
   "或者改为动态 import（推荐，延迟到页面真正需要时再加载）："
  ],
  "libs": [],
  "assets": []
 },
 {
  "project": "hc-apm-monitor-web",
  "slug": "hc-apm-monitor-web",
  "host": "react",
  "stack": [
   "React",
   "Ant Design",
   "Vite",
   "ECharts",
   "二维码"
  ],
  "moduleCount": 51,
  "routeCount": 8,
  "fileCount": 144,
  "lines": 32499,
  "domainCount": 11,
  "domains": [
   {
    "key": "pages",
    "count": 11
   },
   {
    "key": "CommonChart",
    "count": 20
   },
   {
    "key": "DeviceConfigList",
    "count": 1
   },
   {
    "key": "EchartCols",
    "count": 9
   },
   {
    "key": "commonTable",
    "count": 2
   },
   {
    "key": "deviceDetail",
    "count": 2
   },
   {
    "key": "deviceHeader",
    "count": 1
   },
   {
    "key": "deviceHealthDashboard",
    "count": 1
   },
   {
    "key": "deviceMetrics",
    "count": 2
   },
   {
    "key": "layout",
    "count": 1
   },
   {
    "key": "index.html",
    "count": 1
   }
  ],
  "imports": [
   "react",
   "react-router-dom",
   "antd",
   "axios",
   "dayjs",
   "@ant-design/icons",
   "qrcode.react",
   "echarts",
   "echarts-for-react",
   "echarts-v3"
  ],
  "elements": [
   "QRCodeCanvas",
   "DeviceHealthDashboardTotal",
   "AlertCenterList",
   "WorkOrderManagement",
   "Tabs",
   "DeviceHealthDashboard",
   "DeviceStatusDetail",
   "DeviceMutilMetrics",
   "TimeSelectBar",
   "NavBar",
   "DefaultMutilMetricsCard",
   "Card",
   "DefaultMutilStatusTabBar",
   "DeviceOverview",
   "Result",
   "DeviceExamPartChart",
   "DeviceExamPartDistributionChart",
   "DeviceExamDurationChart",
   "DeviceExamIdleRatioChart",
   "DeviceAvgExamIdleChart",
   "DynamicLegendChart",
   "LeftOutlined",
   "CardTitle",
   "Divider"
  ],
  "exports": [
   "ImportanceColorOption",
   "sensitivityColorOption",
   "default",
   "ACTION_TYPE",
   "INITIAL_STATE",
   "assetReducer",
   "updateCTData",
   "arrayToObject",
   "formatObjectToArray",
   "transformTimeSlotData",
   "formatNestedObject",
   "seriesownConfig",
   "formatEChartsData",
   "PageHeader"
  ],
  "functions": [],
  "classes": [],
  "routes": [],
  "apis": [
   "fetch"
  ],
  "sections": [
   "monitor"
  ],
  "entries": [],
  "libs": [],
  "assets": [
   "/favicon.ico",
   "/src/main.jsx"
  ]
 },
 {
  "project": "hc-apm-news",
  "slug": "hc-apm-news",
  "host": "react",
  "stack": [
   "React",
   "Ant Design"
  ],
  "moduleCount": 6,
  "routeCount": 0,
  "fileCount": 49,
  "lines": 22107,
  "domainCount": 1,
  "domains": [
   {
    "key": "routes",
    "count": 6
   }
  ],
  "imports": [
   "react",
   "react-router-dom",
   "dva-react-hook"
  ],
  "elements": [
   "Sharing",
   "OfficeAccount",
   "List",
   "ToolBar",
   "Carsoul",
   "PageNotFound",
   "Head",
   "Content"
  ],
  "exports": [
   "default"
  ],
  "functions": [],
  "classes": [],
  "routes": [],
  "apis": [],
  "sections": [],
  "entries": [],
  "libs": [],
  "assets": []
 },
 {
  "project": "hc-apm-ole",
  "slug": "hc-apm-ole",
  "host": "react",
  "stack": [
   "React",
   "Ant Design"
  ],
  "moduleCount": 9,
  "routeCount": 0,
  "fileCount": 126,
  "lines": 32959,
  "domainCount": 2,
  "domains": [
   {
    "key": "routes",
    "count": 8
   },
   {
    "key": "components",
    "count": 1
   }
  ],
  "imports": [
   "react",
   "react-dom",
   "animejs",
   "dva-react-hook",
   "antd",
   "react-router-dom",
   "uuid",
   "react-color"
  ],
  "elements": [
   "Loading",
   "Welcome",
   "Route",
   "Private",
   "Layout",
   "Switch",
   "Dynamic",
   "Popconfirm",
   "Modal",
   "Carousel"
  ],
  "exports": [
   "getItem",
   "sendMsg",
   "default",
   "logins",
   "login",
   "mr",
   "myself",
   "addedCategory",
   "pushMessage",
   "queryCust",
   "tracking",
   "search",
   "getOleRule",
   "multisearch",
   "multimsgpush",
   "resend",
   "ClickBubble"
  ],
  "functions": [],
  "classes": [],
  "routes": [],
  "apis": [
   "fetch"
  ],
  "sections": [],
  "entries": [],
  "libs": [],
  "assets": []
 },
 {
  "project": "hc-apm-pad",
  "slug": "hc-apm-pad",
  "host": "react",
  "stack": [
   "React",
   "Ant Design",
   "ECharts",
   "PDF/Excel",
   "二维码"
  ],
  "moduleCount": 38,
  "routeCount": 0,
  "fileCount": 429,
  "lines": 72186,
  "domainCount": 6,
  "domains": [
   {
    "key": "routes",
    "count": 8
   },
   {
    "key": "APM",
    "count": 11
   },
   {
    "key": "Cart",
    "count": 1
   },
   {
    "key": "DescriptionList",
    "count": 2
   },
   {
    "key": "components",
    "count": 15
   },
   {
    "key": "CODE_OF_CONDUCT.md",
    "count": 1
   }
  ],
  "imports": [
   "react",
   "dva",
   "lodash",
   "moment",
   "antd",
   "echarts-for-react",
   "html2canvas",
   "qrcode.react",
   "query-string",
   "animate.css",
   "react-clipboard.js",
   "animejs",
   "parse5",
   "svg-path-to-canvas",
   "react-router",
   "prop-types",
   "core-js",
   "papaparse",
   "jszip",
   "classnames",
   "echarts",
   "react-router-dom"
  ],
  "elements": [
   "EchartsCol",
   "Messages",
   "IgsPower",
   "CTInfo",
   "Title",
   "Filter",
   "StatusTable",
   "Popover",
   "Icon",
   "PetSource",
   "PetInfo",
   "GEFadeInOut",
   "CTStatus",
   "Spin",
   "Conent",
   "MsgModal",
   "Exception",
   "RecentDevices",
   "PetCt",
   "NmCt",
   "AlertBlur",
   "CtMrIgs",
   "US",
   "UsPdf",
   "Qrcode",
   "Row",
   "Col",
   "Tag",
   "GetNoData",
   "Yjjl",
   "Modal",
   "Alert",
   "FormItem",
   "GELineChartJ",
   "GELineChart",
   "GECustomChart",
   "CacheImage",
   "QRCode",
   "Ev",
   "HeaderTitle",
   "EventBody",
   "ReactEcharts",
   "APMChart",
   "Nothing",
   "Value",
   "List",
   "RangePicker",
   "Flex",
   "Center",
   "Tip",
   "Carousel",
   "Popconfirm",
   "Avatar",
   "GERouteComponent",
   "Route",
   "Redirect",
   "GEComponent"
  ],
  "exports": [
   "CtMrIgs",
   "NmCt",
   "PetCt",
   "Device",
   "default",
   "getStyledDivProps1",
   "getStyledDivProps2",
   "DMIDetail",
   "getStaus",
   "GetNoData",
   "getWeeklyStatusColor",
   "smallCard",
   "getMrCard",
   "Login",
   "EventMsg",
   "CountOfExam",
   "CacheImage",
   "NoticeList",
   "GEComponent"
  ],
  "functions": [],
  "classes": [],
  "routes": [],
  "apis": [],
  "sections": [
   "Contributor Covenant Code of Conduct",
   "Our Pledge",
   "Our Standards",
   "Our Responsibilities",
   "Scope",
   "Enforcement",
   "Attribution"
  ],
  "entries": [
   "Using welcoming and inclusive language",
   "Being respectful of differing viewpoints and experiences",
   "Gracefully accepting constructive criticism",
   "Focusing on what is best for the community",
   "Showing empathy towards other community members",
   "The use of sexualized language or imagery and unwelcome sexual attention or advances",
   "Trolling, insulting/derogatory comments, and personal or political attacks",
   "Public or private harassment",
   "Publishing others' private information, such as a physical or electronic address, without explicit permission",
   "Other conduct which could reasonably be considered inappropriate in a professional setting"
  ],
  "libs": [],
  "assets": []
 },
 {
  "project": "hc-apm-pad-ios",
  "slug": "hc-apm-pad-ios",
  "host": "react",
  "stack": [
   "iOS"
  ],
  "moduleCount": 5,
  "routeCount": 0,
  "fileCount": 19,
  "lines": 1877,
  "domainCount": 5,
  "domains": [
   {
    "key": "AppStoreConnect_Metadata.md",
    "count": 1
   },
   {
    "key": "privacy_policy.html",
    "count": 1
   },
   {
    "key": "AssetManager",
    "count": 1
   },
   {
    "key": "AssetManager.xcodeproj",
    "count": 1
   },
   {
    "key": "Frameworks",
    "count": 1
   }
  ],
  "imports": [],
  "elements": [],
  "exports": [],
  "functions": [],
  "classes": [],
  "routes": [],
  "apis": [],
  "sections": [
   "App Store Connect 元数据 — 资产智管家",
   "1. App 基本信息",
   "2. 分发方式",
   "3. 描述信息",
   "App 描述 (Description)",
   "App 副标题 (Subtitle)",
   "关键词 (Keywords)",
   "推广文本 (Promotional Text)",
   "4. URL 配置",
   "资产智管家 隐私政策"
  ],
  "entries": [
   "**类型**: Unlisted App Distribution",
   "**申请理由**: Internal enterprise tool for asset management, distributed to authorized field engineers via direct link.",
   "**Apple Unlisted App Distribution 申请页面**: https://developer.apple.com/support/unlisted-app-distribution/"
  ],
  "libs": [],
  "assets": []
 },
 {
  "project": "hc-apm-pdf",
  "slug": "hc-apm-pdf",
  "host": "react",
  "stack": [
   "JavaScript"
  ],
  "moduleCount": 3,
  "routeCount": 0,
  "fileCount": 7,
  "lines": 18992,
  "domainCount": 1,
  "domains": [
   {
    "key": "web",
    "count": 3
   }
  ],
  "imports": [],
  "elements": [],
  "exports": [],
  "functions": [],
  "classes": [],
  "routes": [],
  "apis": [],
  "sections": [
   "PDF.js viewer"
  ],
  "entries": [],
  "libs": [],
  "assets": [
   "viewer.css",
   "index.css",
   "locale/locale.properties",
   "../build/pdf.js",
   "viewer.js"
  ]
 },
 {
  "project": "hc-apm-quora",
  "slug": "hc-apm-quora",
  "host": "react",
  "stack": [
   "React",
   "Ant Design",
   "Webpack",
   "ECharts"
  ],
  "moduleCount": 11,
  "routeCount": 4,
  "fileCount": 68,
  "lines": 24471,
  "domainCount": 3,
  "domains": [
   {
    "key": "views",
    "count": 6
   },
   {
    "key": "components",
    "count": 2
   },
   {
    "key": "scripts",
    "count": 3
   }
  ],
  "imports": [
   "react",
   "react-particles-js",
   "antd",
   "react-redux",
   "react-router",
   "react-router-dom",
   "moment",
   "path",
   "react-dev-utils",
   "fs-extra",
   "webpack",
   "fs",
   "webpack-dev-server",
   "jest",
   "child_process"
  ],
  "elements": [
   "Route",
   "Component",
   "Redirect",
   "Row",
   "Col"
  ],
  "exports": [
   "default",
   "FullScreen"
  ],
  "functions": [],
  "classes": [],
  "routes": [],
  "apis": [],
  "sections": [],
  "entries": [],
  "libs": [],
  "assets": []
 },
 {
  "project": "hc-apm-room-front-monitor",
  "slug": "hc-apm-room-front-monitor",
  "host": "react",
  "stack": [
   "React",
   "Ant Design",
   "Vite",
   "ECharts"
  ],
  "moduleCount": 30,
  "routeCount": 1,
  "fileCount": 70,
  "lines": 21750,
  "domainCount": 7,
  "domains": [
   {
    "key": "pages",
    "count": 6
   },
   {
    "key": "alarms",
    "count": 4
   },
   {
    "key": "charts",
    "count": 5
   },
   {
    "key": "common",
    "count": 10
   },
   {
    "key": "layout",
    "count": 1
   },
   {
    "key": "rooms",
    "count": 3
   },
   {
    "key": "index.html",
    "count": 1
   }
  ],
  "imports": [
   "react",
   "react-router-dom",
   "antd",
   "@ant-design/icons",
   "dayjs",
   "echarts-for-react"
  ],
  "elements": [
   "Navigate",
   "AlarmLevelBadge",
   "App",
   "AppProvider",
   "BatchAlarmHandleDrawer",
   "SingleAlarmHandleDrawer",
   "Card",
   "Row",
   "AutoComplete"
  ],
  "exports": [
   "AlarmCenter",
   "default",
   "Login",
   "Report",
   "AlarmTable",
   "BatchAlarmHandleDrawer",
   "HandleDrawerHost",
   "SingleAlarmHandleDrawer",
   "BoxChart",
   "DonutChart",
   "HBarChart",
   "PeakBadge",
   "TrendChart",
   "Card",
   "CascadeScope",
   "DictInput",
   "EmptyState",
   "FilterChips",
   "InfoGrid",
   "MetricVal",
   "PageHeader",
   "SecTitle",
   "AlarmLevelBadge",
   "HandleStatusBadge",
   "Shell",
   "RoomStatusBadge",
   "RoomStatusCell",
   "RoomValCell"
  ],
  "functions": [],
  "classes": [],
  "routes": [],
  "apis": [],
  "sections": [
   "环境温湿度监控中央平台"
  ],
  "entries": [],
  "libs": [],
  "assets": [
   "/favicon.ico",
   "/src/main.jsx"
  ]
 },
 {
  "project": "hc-apm-training",
  "slug": "hc-apm-training",
  "host": "react",
  "stack": [
   "React",
   "Ant Design",
   "Webpack",
   "ECharts"
  ],
  "moduleCount": 18,
  "routeCount": 15,
  "fileCount": 102,
  "lines": 29771,
  "domainCount": 3,
  "domains": [
   {
    "key": "views",
    "count": 13
   },
   {
    "key": "components",
    "count": 2
   },
   {
    "key": "scripts",
    "count": 3
   }
  ],
  "imports": [
   "react",
   "react-particles-js",
   "antd",
   "react-redux",
   "moment",
   "react-router",
   "react-router-dom",
   "react-color",
   "path",
   "react-dev-utils",
   "fs-extra",
   "webpack",
   "fs",
   "webpack-dev-server",
   "jest",
   "child_process"
  ],
  "elements": [
   "Route",
   "Component",
   "Redirect",
   "Upload",
   "Modal",
   "Row",
   "Col",
   "Divider",
   "Icon",
   "Tabs",
   "TabPane",
   "G5",
   "PreAudit",
   "AuditHistory"
  ],
  "exports": [
   "default",
   "selectType",
   "radioType",
   "uploadColumns",
   "statusArr",
   "ModalContext",
   "FullScreen"
  ],
  "functions": [],
  "classes": [],
  "routes": [],
  "apis": [
   "get",
   "delete",
   "post",
   "fetch"
  ],
  "sections": [],
  "entries": [],
  "libs": [],
  "assets": []
 },
 {
  "project": "hc-apm-wechat-menu",
  "slug": "hc-apm-wechat-menu",
  "host": "react",
  "stack": [
   "JavaScript"
  ],
  "moduleCount": 3,
  "routeCount": 0,
  "fileCount": 7,
  "lines": 943,
  "domainCount": 3,
  "domains": [
   {
    "key": "index.js",
    "count": 1
   },
   {
    "key": "menu.config.js",
    "count": 1
   },
   {
    "key": "qy.js",
    "count": 1
   }
  ],
  "imports": [
   "superagent",
   "fs"
  ],
  "elements": [],
  "exports": [],
  "functions": [],
  "classes": [],
  "routes": [],
  "apis": [],
  "sections": [],
  "entries": [],
  "libs": [],
  "assets": []
 },
 {
  "project": "hc-cpm2-dashboard",
  "slug": "hc-cpm2-dashboard",
  "host": "react",
  "stack": [
   "React",
   "Ant Design",
   "TypeScript",
   "ECharts"
  ],
  "moduleCount": 2,
  "routeCount": 0,
  "fileCount": 51,
  "lines": 3656,
  "domainCount": 2,
  "domains": [
   {
    "key": "pages",
    "count": 1
   },
   {
    "key": "typings.d.ts",
    "count": 1
   }
  ],
  "imports": [
   "react",
   "umi",
   "antd"
  ],
  "elements": [
   "PageProps",
   "Card",
   "Spin",
   "ProgressYoyMom",
   "BodyPart",
   "GaugeChart",
   "DevicePerformance",
   "ScanNumChart",
   "TrendChart",
   "ScanPosition",
   "KeyTechChart",
   "ScanPositionModelState",
   "SVGSVGElement"
  ],
  "exports": [
   "IndexPage",
   "default",
   "ReactComponent"
  ],
  "functions": [],
  "classes": [],
  "routes": [],
  "apis": [],
  "sections": [],
  "entries": [],
  "libs": [],
  "assets": []
 },
 {
  "project": "hc-mvs-frontend-pc",
  "slug": "hc-mvs-frontend-pc",
  "host": "react",
  "stack": [
   "React",
   "Ant Design",
   "Ant Design Pro",
   "Umi",
   "TypeScript",
   "ECharts",
   "WebSocket",
   "PDF/Excel",
   "二维码",
   "表单引擎"
  ],
  "moduleCount": 58,
  "routeCount": 23,
  "fileCount": 299,
  "lines": 52192,
  "domainCount": 10,
  "domains": [
   {
    "key": "pages",
    "count": 24
   },
   {
    "key": "ActionBar",
    "count": 1
   },
   {
    "key": "BatchRulesForm",
    "count": 1
   },
   {
    "key": "FieldConfigCom",
    "count": 1
   },
   {
    "key": "Guide",
    "count": 1
   },
   {
    "key": "PanelConfigCom",
    "count": 1
   },
   {
    "key": "components",
    "count": 24
   },
   {
    "key": "DragSort",
    "count": 3
   },
   {
    "key": "Summarize",
    "count": 1
   },
   {
    "key": "typings.d.ts",
    "count": 1
   }
  ],
  "imports": [
   "react",
   "@ant-design/pro-components",
   "antd",
   "umi",
   "@umijs/max",
   "@ant-design/icons",
   "lodash",
   "uuid",
   "tree-tool",
   "react-highlight-words",
   "fr-generator",
   "form-render",
   "moment",
   "antd-form-builder",
   "react-dnd",
   "immutability-helper"
  ],
  "elements": [
   "TableParams",
   "ProColumns",
   "AssetIB",
   "Contract",
   "Person",
   "Comments",
   "Attachment",
   "PageContainer",
   "BaseFieldForm",
   "Card",
   "Skeleton",
   "FormBuilder",
   "IProps",
   "ZoneDataNode",
   "Modal",
   "TreeSelect",
   "ProTable",
   "IDetail",
   "Services",
   "Epop",
   "Spin",
   "ExpendRow",
   "Popover",
   "IdServiceDesc",
   "Space",
   "EachService",
   "Item",
   "RenderPanelFormMvs",
   "Summarize",
   "Search",
   "Tooltip",
   "InfoCircleOutlined",
   "ServiceData",
   "OtherAccount",
   "CheckboxValueType",
   "DataType",
   "InputRef",
   "MaintenanceRecords",
   "ArrivalInstallationRecord",
   "RelatedDocuments",
   "ChangeLog",
   "RelatedContract",
   "MasterAndSubDevice",
   "Row",
   "Col",
   "QrcodeArea",
   "Tabs",
   "Generator",
   "FormRender",
   "Array",
   "SummarizeAccount",
   "Tag",
   "TitleCard",
   "AssetOverview",
   "AssetsInMaintain",
   "ResponseTime",
   "NurseHome",
   "SelectLang",
   "Guide",
   "WorkOrder",
   "Plan",
   "Info",
   "HistoryRecord",
   "Follow",
   "QrCodeLogin",
   "ISiteMsgItem",
   "ActionType",
   "IOptionItem",
   "RenderPanelForm",
   "PageLoading",
   "InternalWorkOrderTable",
   "TimeFilter",
   "InternalWorkOrder",
   "ExternalWorkOrder",
   "ModalForm",
   "ProFormText",
   "TableConfigValue",
   "PanelConfigValue",
   "ServiceConfigValue",
   "ProFormTextArea"
  ],
  "exports": [
   "BaseFieldForm",
   "default",
   "Page",
   "Summarize",
   "ExpendRow",
   "SuperSearch",
   "addItems",
   "ContractUpdate",
   "ServiceCard",
   "SummarizeAccount",
   "canBeAdd",
   "CreateChance",
   "DataDictionary",
   "DemoPlayGround",
   "MaintenanceRecords",
   "SupplierManagement",
   "MasterAndSubDevice",
   "ChangeLog",
   "FieldConfig",
   "FromEpop",
   "FromEpopReadOnly",
   "AssetOverview",
   "ApmIndex",
   "AssetsInMaintain",
   "TitleCard",
   "Home",
   "AssetList",
   "AssetDetail",
   "Login",
   "PanelConfig",
   "InternalWorkOrder",
   "ExternalWorkOrder",
   "MaintenanceWorkbench",
   "TimeFilter",
   "AttrSetting",
   "Setting",
   "ActionBar",
   "BatchRulesForm",
   "SingleFieldConfigForm",
   "SinglePanelFieldConfigForm",
   "AddAccount",
   "AddByAccount",
   "AddByAlready",
   "AddByExcel",
   "AddBySystemId",
   "Card",
   "Container",
   "ItemTypes",
   "SelectCurrentAccount",
   "SelectCurrentOwner",
   "SelectService",
   "AddStepModal",
   "AddEditSupplierForm"
  ],
  "functions": [],
  "classes": [],
  "routes": [],
  "apis": [],
  "sections": [],
  "entries": [],
  "libs": [],
  "assets": []
 },
 {
  "project": "iot-rcc-dashboard",
  "slug": "iot-rcc-dashboard",
  "host": "react",
  "stack": [
   "React",
   "Ant Design",
   "ECharts"
  ],
  "moduleCount": 5,
  "routeCount": 0,
  "fileCount": 244,
  "lines": 30514,
  "domainCount": 2,
  "domains": [
   {
    "key": "routes",
    "count": 4
   },
   {
    "key": "copy.js",
    "count": 1
   }
  ],
  "imports": [
   "lodash-es",
   "react",
   "dva-react-hook",
   "antd",
   "fs-extra"
  ],
  "elements": [
   "Draggable",
   "Card",
   "Dynamic",
   "Modal",
   "Screen",
   "Layout"
  ],
  "exports": [
   "default",
   "mr-scan-distribution"
  ],
  "functions": [],
  "classes": [],
  "routes": [],
  "apis": [],
  "sections": [],
  "entries": [],
  "libs": [],
  "assets": []
 },
 {
  "project": "iws-web",
  "slug": "iws-web",
  "host": "react",
  "stack": [
   "React",
   "Ant Design",
   "WebSocket"
  ],
  "moduleCount": 214,
  "routeCount": 34,
  "fileCount": 2301,
  "lines": 371469,
  "domainCount": 95,
  "domains": [
   {
    "key": "pages",
    "count": 30
   },
   {
    "key": "BasicHeader",
    "count": 1
   },
   {
    "key": "BatchRegistArriveModal",
    "count": 4
   },
   {
    "key": "ConfigSearch",
    "count": 2
   },
   {
    "key": "ExtendPlugin",
    "count": 2
   },
   {
    "key": "FramePlayer",
    "count": 1
   },
   {
    "key": "ImgCode",
    "count": 1
   },
   {
    "key": "ImgHolder",
    "count": 1
   },
   {
    "key": "ImgHolderEditable",
    "count": 4
   },
   {
    "key": "PictureAnnotation",
    "count": 3
   },
   {
    "key": "ReactViewer",
    "count": 7
   },
   {
    "key": "RichTable",
    "count": 1
   },
   {
    "key": "RichTableHooks",
    "count": 2
   },
   {
    "key": "SrTemplate",
    "count": 4
   },
   {
    "key": "SystemSetting",
    "count": 3
   },
   {
    "key": "TdValue",
    "count": 1
   },
   {
    "key": "calm",
    "count": 1
   },
   {
    "key": "medicalRecord",
    "count": 1
   },
   {
    "key": "components",
    "count": 9
   },
   {
    "key": "accordion",
    "count": 1
   },
   {
    "key": "autocomplete",
    "count": 2
   },
   {
    "key": "breadcrumb",
    "count": 1
   },
   {
    "key": "button",
    "count": 1
   },
   {
    "key": "calendar",
    "count": 2
   },
   {
    "key": "captcha",
    "count": 1
   },
   {
    "key": "card",
    "count": 1
   },
   {
    "key": "carousel",
    "count": 1
   },
   {
    "key": "chart",
    "count": 1
   },
   {
    "key": "checkbox",
    "count": 1
   },
   {
    "key": "chips",
    "count": 1
   },
   {
    "key": "colorpicker",
    "count": 2
   },
   {
    "key": "column",
    "count": 1
   },
   {
    "key": "columngroup",
    "count": 1
   },
   {
    "key": "contextmenu",
    "count": 1
   },
   {
    "key": "datascroller",
    "count": 1
   },
   {
    "key": "datatable",
    "count": 13
   },
   {
    "key": "dataview",
    "count": 1
   },
   {
    "key": "deferredcontent",
    "count": 1
   },
   {
    "key": "dialog",
    "count": 1
   },
   {
    "key": "dropdown",
    "count": 3
   },
   {
    "key": "editor",
    "count": 1
   },
   {
    "key": "fieldset",
    "count": 1
   },
   {
    "key": "fileupload",
    "count": 1
   },
   {
    "key": "fullcalendar",
    "count": 1
   },
   {
    "key": "galleria",
    "count": 3
   },
   {
    "key": "gmap",
    "count": 1
   },
   {
    "key": "growl",
    "count": 2
   },
   {
    "key": "inplace",
    "count": 1
   },
   {
    "key": "inputmask",
    "count": 1
   },
   {
    "key": "inputnumber",
    "count": 1
   },
   {
    "key": "inputswitch",
    "count": 1
   },
   {
    "key": "inputtext",
    "count": 1
   },
   {
    "key": "inputtextarea",
    "count": 1
   },
   {
    "key": "keyfilter",
    "count": 1
   },
   {
    "key": "lightbox",
    "count": 1
   },
   {
    "key": "listbox",
    "count": 3
   },
   {
    "key": "megamenu",
    "count": 1
   },
   {
    "key": "menu",
    "count": 1
   },
   {
    "key": "menubar",
    "count": 2
   },
   {
    "key": "message",
    "count": 1
   },
   {
    "key": "messages",
    "count": 2
   },
   {
    "key": "multiselect",
    "count": 4
   },
   {
    "key": "orderlist",
    "count": 3
   },
   {
    "key": "organizationchart",
    "count": 1
   },
   {
    "key": "overlaypanel",
    "count": 1
   },
   {
    "key": "paginator",
    "count": 8
   },
   {
    "key": "panel",
    "count": 1
   },
   {
    "key": "panelmenu",
    "count": 1
   },
   {
    "key": "password",
    "count": 1
   },
   {
    "key": "picklist",
    "count": 5
   },
   {
    "key": "progressbar",
    "count": 1
   },
   {
    "key": "progressspinner",
    "count": 1
   },
   {
    "key": "radiobutton",
    "count": 1
   },
   {
    "key": "rating",
    "count": 1
   },
   {
    "key": "row",
    "count": 1
   },
   {
    "key": "scrollpanel",
    "count": 1
   },
   {
    "key": "selectbutton",
    "count": 2
   },
   {
    "key": "sidebar",
    "count": 1
   },
   {
    "key": "slidemenu",
    "count": 1
   },
   {
    "key": "slider",
    "count": 1
   },
   {
    "key": "spinner",
    "count": 1
   },
   {
    "key": "splitbutton",
    "count": 3
   },
   {
    "key": "steps",
    "count": 1
   },
   {
    "key": "tabmenu",
    "count": 1
   },
   {
    "key": "tabview",
    "count": 1
   },
   {
    "key": "tieredmenu",
    "count": 2
   },
   {
    "key": "togglebutton",
    "count": 1
   },
   {
    "key": "toolbar",
    "count": 1
   },
   {
    "key": "tooltip",
    "count": 1
   },
   {
    "key": "tree",
    "count": 2
   },
   {
    "key": "treetable",
    "count": 8
   },
   {
    "key": "tristatecheckbox",
    "count": 1
   },
   {
    "key": "utils",
    "count": 4
   },
   {
    "key": "scripts",
    "count": 6
   },
   {
    "key": "typings.d.ts",
    "count": 1
   }
  ],
  "imports": [
   "react",
   "dva",
   "antd",
   "@ant-design/icons",
   "lodash",
   "umi-plugin-react",
   "primereact",
   "moment",
   "classnames",
   "umi",
   "uuid",
   "braft-editor",
   "react-viewer",
   "fabric",
   "video-react",
   "react-dom",
   "react-picture-annotation",
   "prop-types",
   "redux",
   "re-resizable",
   "pinyin",
   "react-router",
   "react-router-dom",
   "primeicons",
   "primeflex",
   "mobx-react",
   "react-dnd",
   "react-dnd-html5-backend",
   "react-transition-group",
   "chart.js",
   "quill",
   "@fullcalendar/core",
   "fs-extra",
   "iws-locales",
   "merge-umi-mock-data",
   "path",
   "glob",
   "prettier",
   "fs",
   "chalk",
   "child_process"
  ],
  "elements": [
   "Modal",
   "Checkbox",
   "Redirect",
   "LicenseManagementMod",
   "BraftEditor",
   "RichTableHooks",
   "GoBack",
   "SaveFollowUp",
   "SubmitFollowUp",
   "Layout",
   "PHeader",
   "Content",
   "HistoryTable",
   "DiagnosePane",
   "FollowUpToolbar",
   "Spin",
   "FollowUpPane",
   "Tooltip",
   "Icon",
   "IProps",
   "IConnectedProps",
   "ConectedProps",
   "HTMLElement",
   "IReferenceDocProps",
   "Divider",
   "Popconfirm",
   "ReactPictureAnnotation",
   "Exception",
   "Sider",
   "LeftPane",
   "Main",
   "MenuItems",
   "SearchBar",
   "Toolbar",
   "ReportList",
   "IFormState",
   "Empty",
   "Tabs",
   "TabPane",
   "MedicalRecord",
   "Injection",
   "SuppliesInfo",
   "Calm",
   "CreateCalm",
   "ConfigSearchBar",
   "WorkList",
   "ModifyTime",
   "Column",
   "DatePicker",
   "InputNumber",
   "IAction",
   "HTMLInputElement",
   "Option",
   "ResultChooseModal",
   "Menu",
   "OperationList",
   "AdvancedSearchModal",
   "AssessList",
   "SameResultList",
   "TableList",
   "FormItem",
   "PatinetHeader",
   "ConnectedRichTable",
   "TrackExam",
   "CancelExamModal",
   "BatchRegistArriveModal",
   "MergePatientModal",
   "MergePatientHistoryModal",
   "MemoModal",
   "SelectExpressSearchListModal",
   "ToolBar",
   "ResultShowFrame",
   "TreeNode",
   "TreeTitle",
   "RangeAgeInput",
   "RangePicker",
   "FixedInput",
   "Item",
   "ItemContent",
   "UpdateImgModal"
  ],
  "exports": [
   "MenuItems",
   "SideMenu",
   "AdvancedSearchContent",
   "AdvancedSearchModal",
   "NewExpressSearchModal",
   "SelectExpressSearchListModal",
   "EditExpressSearchModal",
   "default",
   "FollowUpToolbar",
   "extraColumns",
   "ImgCapture",
   "VideoCamera",
   "ImgSelector",
   "ImgAnnotation",
   "enum",
   "getActionType",
   "getTarget",
   "getUrl",
   "FollowUp",
   "LeftPan",
   "getCommand",
   "Login",
   "DistributeBtn",
   "ForwardBtn",
   "EditQCTemplates",
   "AssessList",
   "ResultList",
   "QualityControl",
   "MultiPageExams",
   "SameResultList",
   "Core",
   "TableTransfer",
   "MergePatientHistoryModal",
   "ExamsTableTransfer",
   "MergePatientModal",
   "Register",
   "ScanPane",
   "ScanList",
   "ScanSearchBar",
   "ImgTable",
   "Scan",
   "ImgTablePane",
   "TaskCollectionSetting",
   "NoDistributeFilterProject",
   "NoDistributeTaskSetting",
   "ManualSchedule",
   "DistributeCollectionSetting",
   "PostMgt",
   "Header",
   "Content",
   "SaveAs",
   "ExamDescribe",
   "Statistic",
   "UnmatchedImg",
   "MatchedImg",
   "DeviceException",
   "Technician",
   "Logo",
   "CreateComponent",
   "DrawerSearch"
  ],
  "functions": [],
  "classes": [],
  "routes": [],
  "apis": [
   "fetch"
  ],
  "sections": [],
  "entries": [],
  "libs": [],
  "assets": []
 },
 {
  "project": "learnnextjs-demo",
  "slug": "learnnextjs-demo",
  "host": "react",
  "stack": [
   "React"
  ],
  "moduleCount": 3,
  "routeCount": 0,
  "fileCount": 7,
  "lines": 6489,
  "domainCount": 1,
  "domains": [
   {
    "key": "pages",
    "count": 3
   }
  ],
  "imports": [
   "next",
   "node-fetch"
  ],
  "elements": [
   "Layout",
   "Header",
   "Head",
   "Link"
  ],
  "exports": [
   "Index",
   "default"
  ],
  "functions": [],
  "classes": [],
  "routes": [],
  "apis": [
   "fetch"
  ],
  "sections": [],
  "entries": [],
  "libs": [],
  "assets": []
 },
 {
  "project": "mobvue.git",
  "slug": "mobvue-git",
  "host": "vue",
  "stack": [
   "Vue",
   "Vite",
   "TypeScript"
  ],
  "moduleCount": 15,
  "routeCount": 13,
  "fileCount": 72,
  "lines": 20773,
  "domainCount": 4,
  "domains": [
   {
    "key": "pages",
    "count": 5
   },
   {
    "key": "components",
    "count": 8
   },
   {
    "key": "index.html",
    "count": 1
   },
   {
    "key": "uno.config.ts",
    "count": 1
   }
  ],
  "imports": [
   "@@/composables",
   "vant",
   "vue-i18n",
   "@@/utils",
   "@@/components",
   "@unocss/preset-rem-to-px",
   "unocss"
  ],
  "elements": [
   "HTMLElement",
   "NoticeBar",
   "van-button",
   "van-radio-group",
   "van-cell-group",
   "van-cell",
   "van-radio",
   "van-calendar",
   "Mode",
   "van-field",
   "Props",
   "van-notice-bar",
   "van-empty",
   "Layout",
   "Svg403",
   "Svg404",
   "Description",
   "Title",
   "Cell",
   "van-divider",
   "van-icon",
   "van-form",
   "van-image",
   "van-switch",
   "van-nav-bar",
   "van-tabbar",
   "van-tabbar-item"
  ],
  "exports": [
   "getCaptchaApi",
   "loginApi",
   "default"
  ],
  "functions": [],
  "classes": [],
  "routes": [],
  "apis": [],
  "sections": [
   "%VITE_APP_TITLE%"
  ],
  "entries": [],
  "libs": [],
  "assets": [
   "/apple-touch-icon.png",
   "/favicon.png",
   "/app-loading.css",
   "/src/main.ts"
  ]
 },
 {
  "project": "pdf.js",
  "slug": "pdf-js",
  "host": "react",
  "stack": [
   "Webpack",
   "TypeScript",
   "PDF/Excel"
  ],
  "moduleCount": 51,
  "routeCount": 0,
  "fileCount": 373,
  "lines": 159450,
  "domainCount": 7,
  "domains": [
   {
    "key": "web",
    "count": 45
   },
   {
    "key": "CODE_OF_CONDUCT.md",
    "count": 1
   },
   {
    "key": "gulpfile.js",
    "count": 1
   },
   {
    "key": "systemjs.config.js",
    "count": 1
   },
   {
    "key": "extensions",
    "count": 1
   },
   {
    "key": "external",
    "count": 1
   },
   {
    "key": "l10n",
    "count": 1
   }
  ],
  "imports": [
   "pdfjs-lib",
   "autoprefixer",
   "postcss-calc",
   "postcss-css-variables",
   "fs",
   "gulp",
   "gulp-postcss",
   "gulp-rename",
   "gulp-replace",
   "mkdirp",
   "path",
   "rimraf",
   "stream",
   "child_process",
   "streamqueue",
   "merge-stream",
   "gulp-zip",
   "webpack",
   "webpack-stream",
   "vinyl",
   "vinyl-fs",
   "through2",
   "acorn",
   "escodegen",
   "vm"
  ],
  "elements": [
   "OptionalContentConfig"
  ],
  "exports": [
   "GenericL10n",
   "viewerCompatibilityParams"
  ],
  "functions": [],
  "classes": [],
  "routes": [],
  "apis": [],
  "sections": [
   "PDF.js viewer",
   "Community Participation Guidelines",
   "How to Report",
   "Project Specific Etiquette"
  ],
  "entries": [],
  "libs": [],
  "assets": [
   "viewer.css",
   "locale/locale.properties",
   "../node_modules/es-module-shims/dist/es-module-shims.js",
   "viewer.js"
  ]
 },
 {
  "project": "saic-backend",
  "slug": "saic-backend",
  "host": "vue",
  "stack": [
   "Vue",
   "Webpack",
   "ECharts",
   "Express",
   "CodeMirror",
   "PDF/Excel"
  ],
  "moduleCount": 33,
  "routeCount": 40,
  "fileCount": 214,
  "lines": 41257,
  "domainCount": 4,
  "domains": [
   {
    "key": "views",
    "count": 24
   },
   {
    "key": "Charts",
    "count": 6
   },
   {
    "key": "SplitPane",
    "count": 2
   },
   {
    "key": "index.html",
    "count": 1
   }
  ],
  "imports": [
   "components",
   "vuex",
   "assets",
   "api",
   "vendor",
   "utils",
   "views",
   "store",
   "router",
   "src",
   "echarts"
  ],
  "elements": [
   "el-form",
   "el-form-item",
   "el-date-picker",
   "el-input-number",
   "el-button",
   "el-tabs",
   "el-tab-pane",
   "el-dialog",
   "sx-checklist",
   "el-row",
   "el-col",
   "el-input",
   "el-radio-group",
   "el-radio",
   "el-select",
   "el-option",
   "el-cascader",
   "el-table",
   "el-table-column",
   "PanThumb",
   "BarPercent",
   "line-chart",
   "err-code",
   "router-link",
   "wscn-icon-svg",
   "el-tag",
   "Sticky",
   "el-dropdown",
   "el-dropdown-menu",
   "el-dropdown-item",
   "el-checkbox-group",
   "el-checkbox",
   "MDinput",
   "el-tooltip",
   "Tinymce",
   "Upload",
   "el-radio-button",
   "el-pagination",
   "sx-targetpopup",
   "sx-leaveshop",
   "el-popover",
   "Sidebar",
   "Navbar",
   "App-main",
   "META"
  ],
  "exports": [
   "aimreach",
   "OptionalPack",
   "dashboard-default",
   "inline_edit-table_demo",
   "navList",
   "invoice",
   "sso",
   "OrderPopup",
   "layout",
   "CreditDetails",
   "ExchangeDetails",
   "ExhibitionDetails",
   "ExtendDetails",
   "InsuranceDetails",
   "PhoneDetails",
   "Pane"
  ],
  "functions": [],
  "classes": [],
  "routes": [],
  "apis": [
   "http.get",
   "http.post"
  ],
  "sections": [
   "大众e销"
  ],
  "entries": [],
  "libs": [],
  "assets": [
   "../saic-bankend/favicon.ico",
   "./static/jquery-3.2.1/jquery-3.2.1.min.js",
   "https://code.jquery.com/jquery-3.2.1.min.js",
   "static/tinymce1.3/tinymce.min.js"
  ]
 },
 {
  "project": "saic-backend",
  "slug": "volks-saic-backend",
  "host": "vue",
  "stack": [
   "Vue",
   "Webpack",
   "ECharts",
   "Express",
   "CodeMirror",
   "PDF/Excel"
  ],
  "moduleCount": 33,
  "routeCount": 40,
  "fileCount": 230,
  "lines": 46649,
  "domainCount": 4,
  "domains": [
   {
    "key": "views",
    "count": 24
   },
   {
    "key": "Charts",
    "count": 6
   },
   {
    "key": "SplitPane",
    "count": 2
   },
   {
    "key": "index.html",
    "count": 1
   }
  ],
  "imports": [
   "components",
   "vuex",
   "assets",
   "api",
   "sortablejs",
   "vendor",
   "utils",
   "js-md5",
   "store",
   "views",
   "router",
   "src",
   "echarts"
  ],
  "elements": [
   "el-form",
   "el-form-item",
   "el-date-picker",
   "el-input-number",
   "el-button",
   "el-tabs",
   "el-tab-pane",
   "el-dialog",
   "sx-checklist",
   "el-row",
   "el-col",
   "el-input",
   "el-radio-group",
   "el-radio",
   "el-select",
   "el-option",
   "el-cascader",
   "el-table",
   "el-table-column",
   "PanThumb",
   "BarPercent",
   "line-chart",
   "err-code",
   "router-link",
   "el-checkbox",
   "el-tag",
   "wscn-icon-svg",
   "el-checkbox-group",
   "Sticky",
   "el-dropdown",
   "el-dropdown-menu",
   "el-dropdown-item",
   "MDinput",
   "el-tooltip",
   "Tinymce",
   "Upload",
   "el-menu",
   "el-submenu",
   "el-menu-item",
   "el-card",
   "el-collapse",
   "el-collapse-item",
   "el-radio-button",
   "el-pagination",
   "sx-targetpopup",
   "sx-leaveshop",
   "Sidebar",
   "Navbar",
   "App-main",
   "META"
  ],
  "exports": [
   "aimreach",
   "OptionalPack",
   "dashboard-default",
   "drag-table_demo",
   "navList",
   "help",
   "invoice",
   "sso",
   "OrderPopup",
   "layout",
   "CreditDetails",
   "ExchangeDetails",
   "ExhibitionDetails",
   "ExtendDetails",
   "InsuranceDetails",
   "PhoneDetails",
   "Pane"
  ],
  "functions": [],
  "classes": [],
  "routes": [],
  "apis": [
   "http.get",
   "http.post"
  ],
  "sections": [
   "大众e销"
  ],
  "entries": [],
  "libs": [],
  "assets": [
   "../saic-bankend/favicon.ico",
   "./static/jquery-3.2.1/jquery-3.2.1.min.js",
   "https://code.jquery.com/jquery-3.2.1.min.js",
   "static/tinymce1.3/tinymce.min.js"
  ]
 },
 {
  "project": "SEO",
  "slug": "seo",
  "host": "react",
  "stack": [
   "React",
   "Ant Design",
   "Webpack",
   "Express",
   "Swiper",
   "二维码"
  ],
  "moduleCount": 92,
  "routeCount": 18,
  "fileCount": 611,
  "lines": 35017,
  "domainCount": 17,
  "domains": [
   {
    "key": "containers",
    "count": 25
   },
   {
    "key": "components",
    "count": 43
   },
   {
    "key": "app",
    "count": 7
   },
   {
    "key": "Button",
    "count": 3
   },
   {
    "key": "List",
    "count": 1
   },
   {
    "key": "ListItem",
    "count": 1
   },
   {
    "key": "LoadingIndicator",
    "count": 1
   },
   {
    "key": "Menu",
    "count": 1
   },
   {
    "key": "ProgressBar",
    "count": 2
   },
   {
    "key": "Toggle",
    "count": 1
   },
   {
    "key": "CODE_OF_CONDUCT.md",
    "count": 1
   },
   {
    "key": "CONTRIBUTING.md",
    "count": 1
   },
   {
    "key": "Changelog.md",
    "count": 1
   },
   {
    "key": "LICENSE.md",
    "count": 1
   },
   {
    "key": "static-pages.js",
    "count": 1
   },
   {
    "key": "internals",
    "count": 1
   },
   {
    "key": "server",
    "count": 1
   }
  ],
  "imports": [
   "react",
   "prop-types",
   "react-redux",
   "react-router-redux",
   "reselect",
   "enzyme",
   "immutable",
   "react-helmet",
   "styled-components",
   "components",
   "config",
   "redux-immutable",
   "containers",
   "antd-mobile",
   "swiper",
   "react-web-tabs",
   "react-intl",
   "react-dom",
   "react-tapredux",
   "redux-saga",
   "react-router",
   "antd-mobile-demo-data",
   "material-ui",
   "iscroll",
   "sinon",
   "babel-polyfill",
   "!file-loader?name=[name].[ext]!.",
   "file-loader?name=[name].[ext]!.",
   "sanitize.css",
   "antd",
   "flex.css",
   "react-router-scroll",
   "utils",
   "store",
   "routes",
   "setup",
   "fontfaceobserver",
   "htmlescape",
   "fs",
   "child_process",
   "path",
   "express",
   "ngrok",
   "http",
   "chalk",
   "server-destroy",
   "webpack",
   "webpack-dev-middleware",
   "webpack-hot-middleware",
   "http-proxy",
   "isomorphic-fetch",
   "ip"
  ],
  "elements": [
   "AliPayInWeiXin",
   "AppWrapper",
   "App",
   "Provider",
   "LanguageProvider",
   "AppRoot",
   "Article",
   "ArticleHeader",
   "ArticleContainer",
   "TemplateSwiper",
   "TemplatePic",
   "TemplateShopFive",
   "SketchMap",
   "PromotionShop",
   "PageTitle",
   "Header",
   "LoadingIndicator",
   "Footer",
   "CarLists",
   "ChangeCity",
   "MyScroll",
   "EmptyPage",
   "CouponCenterBody",
   "CouponCenter",
   "SubHeader",
   "DealerIntList",
   "DealerIntroduction",
   "DistributorList",
   "DistributorTop",
   "Distributor",
   "GooodsList",
   "GoodsLists",
   "ConnectedLanguageProvider",
   "FormattedMessage",
   "IntlProvider",
   "LocaleToggle",
   "Wrapper",
   "Toggle",
   "MapDistributor",
   "Order",
   "PaySucceed",
   "PayType",
   "ProductDetailSwiper",
   "ProductDetail",
   "ProductLists",
   "ProductListSearch",
   "ProductListsSearch",
   "Seach",
   "ShoppingCard",
   "VolkSwagens",
   "BackToTop",
   "StyledButton",
   "CarFooter",
   "CardItem",
   "CardList",
   "Copyright",
   "DealerList",
   "GoodsList",
   "Carousel",
   "HomePageSwiper",
   "HomeSwiper",
   "HtmlDocument",
   "IssueIcon",
   "ComponentToRender",
   "List",
   "ListItem",
   "Item",
   "Circle",
   "CirclePrimitive",
   "ImageContentDiv",
   "Menu",
   "IconLocationOn",
   "FontIcon",
   "Paper",
   "BottomNavigation",
   "BottomNavigationItem",
   "OrderAddress",
   "OrderCoupon",
   "OrderMessage",
   "OrderSubtotal"
  ],
  "exports": [
   "AliPayInWeiXin",
   "DEFAULT_ACTION",
   "default",
   "selectAliPayInWeiXinDomain",
   "App",
   "YOUR_ACTION_CONSTANT",
   "LOAD_REPOS",
   "LOAD_REPOS_SUCCESS",
   "LOAD_REPOS_ERROR",
   "DEFAULT_LOCALE",
   "yourAction",
   "loadRepos",
   "reposLoaded",
   "repoLoadingError",
   "Article",
   "defaultAction",
   "selectArticleDomain",
   "ArticleContainer",
   "selectArticleContainerDomain",
   "Campaign",
   "CarLists",
   "selectCarListsDomain",
   "ChangeCity",
   "CITY_ACTION",
   "CITY_DONE_ACTION",
   "HOT_ACTION",
   "HOT_DONE_ACTION",
   "LOCATION_ACTION",
   "LOCATION_DONE_ACTION",
   "CITY_ERROR",
   "CityLists",
   "getDataSaga",
   "hotDataSaga",
   "locationDataSaga",
   "getDataJson",
   "defaultSaga",
   "cityAction",
   "cityDoneAction",
   "hotAction",
   "hotDoneAction",
   "locationAction",
   "locationDoneAction",
   "cityError",
   "CouponCenter",
   "COIL_ACTION",
   "DCOUPON_ACTION",
   "getCoup",
   "getCoupSaga",
   "DealerIntroduction",
   "DEALERINT_ACTION",
   "RESULTDEALERINT_ACTION",
   "POST_SHOPID_ACTION",
   "POST_DELSHOPID_ACTION",
   "POST_DELSHOPID_DONE_ACTION",
   "CLEARSTORE_ACTION",
   "getDelerIntData",
   "delShop",
   "delIdSaga",
   "postShop",
   "ShopIdSaga"
  ],
  "functions": [],
  "classes": [],
  "routes": [],
  "apis": [
   "http.get"
  ],
  "sections": [
   "Contributor Code of Conduct",
   "Contributing to react-boilerplate",
   "Using the issue tracker",
   "Bug reports",
   "Feature requests",
   "Pull requests",
   "Changelog",
   "3.4 January 2017",
   "Main",
   "Other Updates",
   "News",
   "Supporters",
   "RBP v3.0: The \"JS Fatigue Antivenin\" Edition"
  ],
  "entries": [
   "The use of sexualized language or imagery",
   "Personal attacks",
   "Trolling or insulting/derogatory comments",
   "Public or private harassment",
   "Publishing other's private information, such as physical or electronic",
   "Other unethical or unprofessional conduct",
   "**Use the GitHub issue search** &mdash; check if the issue has already been reported.",
   "**Check if the issue has been fixed** &mdash; try to reproduce it using the latest `master` or development branch in the repository.",
   "**Isolate the problem** &mdash; ideally create a [reduced test case](https://css-tricks.com/reduced-test-cases/) and a live example.",
   "**Switch to Jest for testing**, massive thanks to @dmitriiabramov",
   "**Update to webpack 2 RC** (includes switching from `System.import` to `import()`), thanks to @Dattaya",
   "**Add progress bar while loading code splitted routes**, thanks to @KarandikarMihir",
   "**Add the \"Hitchhikers Guide to `react-boilerplate` to the docs**, massive thanks to @KarandikarMihir",
   "Update all dependencies, as always huge thanks to @gihrig, our master of dependencies",
   "Enable `import/first` eslint rule and rewrite all imports, huge thanks to @KarandikarMihir",
   "Add Node v7 support and deprecate v4 support, thanks to @samit4me @MariusRumpf",
   "Prevent i18n language duplication, thanks to @harijoe",
   "Add the webpack circular dependency plugin to avoid hard to debug errors, thanks to @haikyuu",
   "Refactor all selectors and generators with new naming convention, thanks to @Dattaya",
   "Update generator templates, thanks to @Virsaviya @jeremyadavis",
   "Add support for the `--host` parameter when running `npm start`, thanks to @ifedotov",
   "Showcase reselects `createStructuredSelector` in the example, thanks to @Dattaya",
   "Exclude test files from coverage report, thanks to @samit4me",
   "Lint the templates for the generators, thanks to @Dattaya",
   "Huge improvement to DX testing a freshly cleaned project, thanks to @outdooricon",
   "**Remove the webpack DedupePlugin** as it leads to errors in production and is now included by default, thanks to @samit4me",
   "Remove the `npm run pagespeed` command and all related dependencies and files, thanks to @mkhazov",
   "Trigger a full page reload when HMR fails, thanks @kachkaev",
   "Don't import all of lodash, thanks to @jwinn"
  ],
  "libs": [],
  "assets": []
 },
 {
  "project": "server",
  "slug": "server",
  "host": "react",
  "stack": [
   "React",
   "Webpack",
   "Express"
  ],
  "moduleCount": 15,
  "routeCount": 0,
  "fileCount": 110,
  "lines": 22367,
  "domainCount": 8,
  "domains": [
   {
    "key": "containers",
    "count": 4
   },
   {
    "key": "app",
    "count": 5
   },
   {
    "key": "CODE_OF_CONDUCT.md",
    "count": 1
   },
   {
    "key": "CONTRIBUTING.md",
    "count": 1
   },
   {
    "key": "Changelog.md",
    "count": 1
   },
   {
    "key": "LICENSE.md",
    "count": 1
   },
   {
    "key": "internals",
    "count": 1
   },
   {
    "key": "server",
    "count": 1
   }
  ],
  "imports": [
   "react",
   "react-router-dom",
   "containers",
   "enzyme",
   "immutable",
   "reselect",
   "react-intl",
   "react-loadable",
   "react-redux",
   "prop-types",
   "react-dom",
   "react-router-redux",
   "history",
   "babel-polyfill",
   "sanitize.css",
   "!file-loader?name=[name].[ext]!.",
   "file-loader?name=[name].[ext]!.",
   "redux",
   "redux-saga",
   "styled-components",
   "fs",
   "child_process",
   "path",
   "lodash",
   "glob",
   "babel-core",
   "shelljs",
   "webpack",
   "html-webpack-plugin",
   "add-asset-html-webpack-plugin",
   "circular-dependency-plugin",
   "express",
   "ngrok",
   "chalk",
   "ip",
   "webpack-dev-middleware",
   "webpack-hot-middleware",
   "compression"
  ],
  "elements": [
   "Switch",
   "Route",
   "App",
   "FormattedMessage",
   "HomePage",
   "LanguageProvider",
   "ConnectedLanguageProvider",
   "Provider",
   "IntlProvider",
   "NotFoundPage",
   "ConnectedRouter",
   "List"
  ],
  "exports": [
   "App",
   "YOUR_ACTION_CONSTANT",
   "DEFAULT_LOCALE",
   "default",
   "makeSelectLocation",
   "HomePage",
   "LanguageProvider",
   "CHANGE_LOCALE",
   "selectLanguage",
   "makeSelectLocale",
   "NotFound",
   "configureStore"
  ],
  "functions": [],
  "classes": [],
  "routes": [],
  "apis": [],
  "sections": [
   "Contributor Code of Conduct",
   "Contributing to react-boilerplate",
   "Using the issue tracker",
   "Bug reports",
   "Feature requests",
   "Pull requests",
   "Changelog",
   "3.5 September 2017",
   "News",
   "Breaking",
   "Main",
   "Other Updates"
  ],
  "entries": [
   "The use of sexualized language or imagery",
   "Personal attacks",
   "Trolling or insulting/derogatory comments",
   "Public or private harassment",
   "Publishing other's private information, such as physical or electronic",
   "Other unethical or unprofessional conduct",
   "**Use the GitHub issue search** &mdash; check if the issue has already been reported.",
   "**Check if the issue has been fixed** &mdash; try to reproduce it using the latest `master` or development branch in the repository.",
   "**Isolate the problem** &mdash; ideally create a [reduced test case](https://css-tricks.com/reduced-test-cases/) and a live example.",
   "Static output designed for CDN and edge caches",
   "Extreme Developer Ergonomics",
   "Parallelized Tests",
   "DLL manifest in development for blazing rebuilds",
   "Scaffolding tools",
   "Pre-baked i18n support",
   "Low level tooling that gives developer complete control",
   "**Upgrade React Router to v4.x.x** (@anuraaga, @Dattaya, et al)",
   "Use React-Loadable for data lifecycle management",
   "Refactor `asyncInjectors`: improve code splitting/saga management",
   "For a complete overview of changes, please see #1746",
   "**Upgrade React to v15.6** (@g0ddish)",
   "**Upgrade Webpack and related dependencies to v3.x.x** (@KarandikarMihir)",
   "**Upgrade `styled-components` to v2.x.x** (@justingreenberg)",
   "Replace `babel-preset-hmre` with vanilla Webpack HMR (@Dattaya)",
   "Serve Dlls via `add-asset-html-webpack-plugin` (@skidding)",
   "Migrate from `React.PropTypes` to `prop-types` (@dennybiasioll",
   "Add Stateless Functions to Container generator (@outdooricon)",
   "Change development sourcemap style (@samit4me)",
   "Create new documentation for dependency updates (@gihrig)"
  ],
  "libs": [],
  "assets": []
 },
 {
  "project": "Shai-Hulud-2.0-Detector",
  "slug": "shai-hulud-2-0-detector",
  "host": "react",
  "stack": [
   "TypeScript"
  ],
  "moduleCount": 4,
  "routeCount": 0,
  "fileCount": 14,
  "lines": 12174,
  "domainCount": 4,
  "domains": [
   {
    "key": "scripts",
    "count": 1
   },
   {
    "key": "CHANGELOG.md",
    "count": 1
   },
   {
    "key": "CONTRIBUTING.md",
    "count": 1
   },
   {
    "key": "SECURITY.md",
    "count": 1
   }
  ],
  "imports": [
   "https",
   "fs",
   "path"
  ],
  "elements": [],
  "exports": [],
  "functions": [],
  "classes": [],
  "routes": [],
  "apis": [],
  "sections": [
   "Changelog",
   "[2.0.0] - 2025-12-02",
   "Why This Release?",
   "Added",
   "SHA256 Hash Matching (Critical)",
   "on:discussion Workflow Trigger Detection (Critical)",
   "Runner Installation Path Detection (Critical)",
   "New Exfiltration File Detection",
   "Enhanced IOC Database (v2.0.0)",
   "New Security Finding Types",
   "Contributing to Shai-Hulud 2.0 Detector",
   "Table of Contents",
   "Code of Conduct",
   "How Can I Contribute?",
   "Reporting Bugs",
   "Bug: Scanner fails on yarn.lock v2 format",
   "Environment",
   "Steps to Reproduce",
   "Expected Behavior",
   "Actual Behavior",
   "Security Policy",
   "Supported Versions",
   "Reporting a Vulnerability",
   "How to Report",
   "What to Expect",
   "Scope",
   "In Scope",
   "Out of Scope",
   "Safe Harbor"
  ],
  "entries": [
   "**What**: Cryptographic signature matching against known Shai-Hulud malware variants",
   "**How**: Files named `setup_bun.js` or `bun_environment.js` are hashed and compared against the IOC database from Datadog Security Labs",
   "**Source**: [Datadog Security Labs - Shai-Hulud 2.0 npm Worm Analysis](https://securitylabs.datadoghq.com/articles/shai-hulud-2.0-npm-worm/)",
   "**What**: Detects GitHub Actions workflows with `on: discussion` triggers",
   "**How**: Scans all `.yml`/`.yaml` files in `.github/workflows/` for the `on: discussion` pattern",
   "**Source**: [Wiz - Shai-Hulud 2.0 Aftermath Analysis](https://www.wiz.io/blog/shai-hulud-2-0-aftermath-ongoing-supply-chain-attack)",
   "**What**: Detects `.dev-env/` directories and specific GitHub Actions runner artifacts",
   "**How**: Scans the repository and home directory for `.dev-env/` directories and runner installation files",
   "**Source**: [Wiz - Shai-Hulud 2.0 Investigation](https://www.wiz.io/blog/shai-hulud-2-0-ongoing-supply-chain-attack)",
   "**What**: Added detection for `actionsSecrets.json` and `trufflehog_output.json`",
   "**How**: File existence checks during directory scanning",
   "**What**: Expanded Indicators of Compromise database",
   "**Why**: Provides comprehensive threat intelligence from multiple security research sources",
   "**New fields**:",
   "`fileHashes.*.sha256` - SHA256 hashes (single or array for variants)",
   "`gitHubIndicators.repoNamePattern` - Regex for malicious repo names (`[0-9a-z]{18}`)",
   "`gitHubIndicators.workflowTrigger` - Malicious trigger pattern",
   "`runnerPaths` - Runner installation locations",
   "`credentialPaths` - Targeted credential files",
   "`primaryInfectionVectors` - Known initial infection packages",
   "[Code of Conduct](#code-of-conduct)",
   "[How Can I Contribute?](#how-can-i-contribute)",
   "[Reporting Bugs](#reporting-bugs)",
   "[Suggesting Enhancements](#suggesting-enhancements)",
   "[Updating Package Database](#updating-package-database)",
   "[Code Contributions](#code-contributions)",
   "[Development Setup](#development-setup)",
   "[Style Guidelines](#style-guidelines)",
   "[Pull Request Process](#pull-request-process)",
   "[Recognition](#recognition)",
   "Be respectful and inclusive",
   "Accept constructive criticism gracefully",
   "Focus on what is best for the community",
   "Show empathy towards other community members",
   "Node.js: 20.10.0",
   "OS: Ubuntu 22.04 (GitHub Actions)",
   "Action version: v1.0.0",
   "**Clear title** - Summarize the issue in one line",
   "**Environment details** - Node.js version, OS, GitHub Actions runner",
   "**Steps to reproduce** - Detailed steps to reproduce the issue",
   "Description of the vulnerability",
   "Steps to reproduce",
   "Potential impact",
   "Suggested fix (if any)",
   "**Initial response**: Within 48 hours",
   "**Status update**: Within 7 days",
   "**Fix timeline**: Depends on severity",
   "Critical: 24-48 hours",
   "High: 7 days",
   "Medium: 30 days",
   "Low: Next release",
   "Vulnerabilities in the detector code",
   "Issues that could lead to false negatives (missing detections)",
   "Information disclosure vulnerabilities",
   "Denial of service in the scanning process",
   "The Shai-Hulud 2.0 attack itself (report to npm/GitHub)",
   "Packages listed in our database (that's the point!)",
   "Social engineering attacks",
   "Physical security",
   "Authorized in accordance with this policy"
  ],
  "libs": [],
  "assets": []
 },
 {
  "project": "Skill knowledge",
  "slug": "skill-knowledge",
  "host": "react",
  "stack": [
   "其他"
  ],
  "moduleCount": 9,
  "routeCount": 0,
  "fileCount": 4,
  "lines": 537,
  "domainCount": 5,
  "domains": [
   {
    "key": "skills",
    "count": 5
   },
   {
    "key": "SKILL模板.md",
    "count": 1
   },
   {
    "key": "Skill使用指南.md",
    "count": 1
   },
   {
    "key": "什么是Skill.md",
    "count": 1
   },
   {
    "key": "常用Skill示例与讲解.md",
    "count": 1
   }
  ],
  "imports": [],
  "elements": [],
  "exports": [],
  "functions": [],
  "classes": [],
  "routes": [],
  "apis": [],
  "sections": [
   "SKILL 模板（含参数说明）",
   "一、参数说明",
   "1. frontmatter（文件头部的 `---` 之间）",
   "2. `allowed-tools` 常用取值及含义",
   "二、模板骨架（复制即用）",
   "- Bash    # 需要跑命令（git/脚本/CLI）时取消注释",
   "- Glob    # 需要按文件名扫项目时取消注释",
   "- Grep    # 需要搜文件内容时取消注释",
   "- AskUserQuestion  # 需要向用户提问/收集选择时取消注释",
   "- WebSearch       # 需要联网查实时信息时取消注释",
   "- WebFetch        # 需要抓取网页/接口时取消注释",
   "Skill 使用指南（现有技能 · 使用方式 · 注意事项）",
   "一、当前已有的 Skill（项目级，本工作区）",
   "二、使用方式",
   "1. 自然说话（自动触发，推荐）",
   "2. 明确点名 / 斜杠命令（手动指定）",
   "3. 作用域（务必注意）",
   "三、注意事项",
   "四、快速自查",
   "什么是 Skill（技能）—— 一份系统讲解",
   "一、Skill 是什么",
   "Skill 与普通提示词（Prompt）的区别",
   "二、Skill 是怎么来的",
   "三、Skill 的原理",
   "1. 存在：文件系统即数据库",
   "常用 Skill 示例与讲解",
   "先说结论：Skill 不是只有一种写法",
   "示例 1：`commit-msg`（Git 提交信息生成）",
   "示例 2：`meeting-notes`（会议纪要整理）",
   "示例 3：`explain-concept`（概念分层讲解）"
  ],
  "entries": [
   "Read      # 读文件",
   "Write     # 写文件",
   "Edit      # 改文件",
   "例：「帮我生成提交信息」→ 自动触发 `commit-msg`，它会先跑 `git diff` 再出信息。",
   "输入 `/commit-msg`，或说「用 commit-msg 技能帮我处理」。",
   "这是「绕过自动猜测」的指定通道。",
   "当前这些 Skill 在**项目级**目录（本工作区 `.workbuddy/skills/`）。",
   "因此**只在打开这个工作区时会被自动触发**；切到其他项目/工作区不会生效。",
   "若要所有项目都能用，需将来提升到用户级 `~/.workbuddy/skills/`（本次按你的要求暂不处理）。",
   "**想用但没触发？** → 先确认是否在本工作区；再看表述是否靠近 `description` 里的信号词；或直接 `/技能名` 点名强制调用。",
   "**想在所有项目用？** → 本次暂不提升（按你的要求）；后续可复制到用户级 `~/.workbuddy/skills/`。",
   "**不用背关键字**：`description` 才是触发依据，用大白话描述需求即可；你写的信号词越贴近描述，触发越稳。",
   "**不是「启动」**：Skill 是被动驻留的，没有单独的启动步骤——你一对话、命中即加载，无需手动开。",
   "**作用域限制**：目前仅本工作区可用（项目级）；其他工作区看不到也触发不了。",
   "**怎么确认触发了**：回复开始按技能结构输出（如先出「结论+要点」、或先跑 `git diff`、或产出文件），即说明已加载；不确定就直接 `/技能名` 点名。",
   "**`quick-digest` 与已有 `text-digest` 撞车**：用户级 `~/.workbuddy/skills/` 里已有一个功能相近的 `text-digest`。将来若提升到用户级，两个「总结」类技能会同时匹配，可能重复触发——建议二选一保留。",
   "**改了 `SKILL.md` 立即生效**：保存后下一次触发即用新版本，无需重启客户端。",
   "**`allowed-tools` 是权限边界**：Skill 只能用声明过的工具。例如 `commit-msg` 声明了 `Bash` 才能跑 git 命令；纯文本类技能则不会拿到 Bash 权限。",
   "**输出有契约，输入要给足**：Skill 追求稳定格式（结论+要点 / 表格 / 文档）。若结果「不完整」，多半是输入缺项——比如 `meeting-notes` 发现某待办没负责人，会标红请你补，这不是 bug，是质量兜底。",
   "**别什么都写成 Skill**：一次性、临时性的小任务不必固化成技能，反而增加维护负担。适合固化的是「有固定套路、值得复用、容易出错」的任务。",
   "**可读、可改**：你打开 `SKILL.md` 就能看懂、就能改，不需要编译。",
   "**轻量**：一个最小可用 Skill 只要一个文件，零依赖。",
   "**贴近人话**：说明书式的写法，人和智能体都能直接消费。",
   "**外置**：把某领域的经验（命令、API 用法、约定、踩坑点）写成一份结构化文档。",
   "**注入**：任务相关时，把这份文档临时加载进智能体的上下文。",
   "**执行**：智能体不再凭空推理，而是「照说明书办事」。",
   "输入用可选参数 `type` / `scope` / `lang` 让结果可控，但默认「自动判断」，降低使用门槛。",
   "输出给「可复制的文本」，贴合开发者真实动作。",
   "`allowed-tools` 只放开需要的工具（Bash/Read/Grep/Glob），不做权限泛滥。",
   "明确区分「已决定」与「待确认」，避免把猜测当结论（这是会议纪最容易翻车的地方）。",
   "用表格作为输出骨架，比自由段落更可执行。",
   "步骤 5 的「校验」专门兜底缺失信息，体现 Skill 的可靠性设计。",
   "`level` 决定用词深度；`analogy` 控制是否用比喻（小白档强制用）。"
  ],
  "libs": [],
  "assets": []
 },
 {
  "project": "SPEC",
  "slug": "spec",
  "host": "react",
  "stack": [
   "JavaScript"
  ],
  "moduleCount": 3,
  "routeCount": 0,
  "fileCount": 12,
  "lines": 1668,
  "domainCount": 2,
  "domains": [
   {
    "key": "my-first-speckit",
    "count": 2
   },
   {
    "key": "2048",
    "count": 1
   }
  ],
  "imports": [
   "node:test",
   "node:assert",
   "assert",
   "http"
  ],
  "elements": [],
  "exports": [
   "add"
  ],
  "functions": [],
  "classes": [],
  "routes": [],
  "apis": [
   "fetch"
  ],
  "sections": [
   "简易加法工具",
   "2048 · Speckit Edition"
  ],
  "entries": [],
  "libs": [],
  "assets": [
   "manifest.json",
   "apple-touch-icon.png"
  ]
 },
 {
  "project": "starzs_web_v2的副本",
  "slug": "starzs-web-v2的副本",
  "host": "vue",
  "stack": [
   "Vue",
   "Webpack"
  ],
  "moduleCount": 1,
  "routeCount": 12,
  "fileCount": 106,
  "lines": 6877,
  "domainCount": 1,
  "domains": [
   {
    "key": "pages",
    "count": 1
   }
  ],
  "imports": [
   "mint-ui",
   "vuex",
   "qs"
  ],
  "elements": [
   "app-layout",
   "jade-popup",
   "jade-icon",
   "app-head",
   "jade-search",
   "app-main",
   "mt-swipe",
   "mt-swipe-item",
   "Tip",
   "jade-nav-bar",
   "keep-alive"
  ],
  "exports": [
   "简介"
  ],
  "functions": [],
  "classes": [],
  "routes": [],
  "apis": [],
  "sections": [],
  "entries": [],
  "libs": [],
  "assets": []
 },
 {
  "project": "svg",
  "slug": "svg",
  "host": "react",
  "stack": [
   "JavaScript"
  ],
  "moduleCount": 2,
  "routeCount": 0,
  "fileCount": 2,
  "lines": 4843,
  "domainCount": 2,
  "domains": [
   {
    "key": "jquery.js",
    "count": 1
   },
   {
    "key": "svg.html",
    "count": 1
   }
  ],
  "imports": [],
  "elements": [],
  "exports": [],
  "functions": [],
  "classes": [],
  "routes": [],
  "apis": [],
  "sections": [
   "Document"
  ],
  "entries": [],
  "libs": [
   "jQuery 3.5.1"
  ],
  "assets": [
   "./jquery.js"
  ]
 },
 {
  "project": "SVW-WEB",
  "slug": "svw-web",
  "host": "react",
  "stack": [
   "React",
   "Ant Design",
   "Webpack",
   "Express",
   "Swiper",
   "二维码"
  ],
  "moduleCount": 97,
  "routeCount": 32,
  "fileCount": 914,
  "lines": 67230,
  "domainCount": 17,
  "domains": [
   {
    "key": "containers",
    "count": 35
   },
   {
    "key": "components",
    "count": 35
   },
   {
    "key": "app",
    "count": 8
   },
   {
    "key": "Button",
    "count": 3
   },
   {
    "key": "Header",
    "count": 3
   },
   {
    "key": "List",
    "count": 1
   },
   {
    "key": "ListItem",
    "count": 1
   },
   {
    "key": "LoadingIndicator",
    "count": 1
   },
   {
    "key": "ProgressBar",
    "count": 2
   },
   {
    "key": "Toggle",
    "count": 1
   },
   {
    "key": "CODE_OF_CONDUCT.md",
    "count": 1
   },
   {
    "key": "CONTRIBUTING.md",
    "count": 1
   },
   {
    "key": "Changelog.md",
    "count": 1
   },
   {
    "key": "LICENSE.md",
    "count": 1
   },
   {
    "key": "static-pages.js",
    "count": 1
   },
   {
    "key": "internals",
    "count": 1
   },
   {
    "key": "server",
    "count": 1
   }
  ],
  "imports": [
   "react",
   "react-redux",
   "react-intl",
   "reselect",
   "react-router-redux",
   "antd",
   "prop-types",
   "enzyme",
   "react-helmet",
   "styled-components",
   "components",
   "config",
   "redux-immutable",
   "immutable",
   "containers",
   "redux-saga",
   "react-router",
   "qrcode.react",
   "js-md5",
   "store",
   "utils",
   "htmlescape",
   "sinon",
   "babel-polyfill",
   "!file-loader?name=[name].[ext]!.",
   "file-loader?name=[name].[ext]!.",
   "sanitize.css",
   "global-styles",
   "flex.css",
   "react-dom",
   "react-router-scroll",
   "routes",
   "setup",
   "fontfaceobserver",
   "fs",
   "child_process",
   "path",
   "express",
   "ngrok",
   "http",
   "chalk",
   "server-destroy",
   "webpack",
   "webpack-dev-middleware",
   "webpack-hot-middleware",
   "http-proxy",
   "isomorphic-fetch",
   "ip"
  ],
  "elements": [
   "FormattedMessage",
   "PageTitle",
   "LoginHeader",
   "LoginContent",
   "LoginFooter",
   "Copyright",
   "FindPassword",
   "RegisterContent",
   "ChangePassword",
   "Login",
   "AboutPageSantanafamily",
   "AboutPageLamandoGts",
   "AboutPageAlltiguan",
   "AboutPageAllNewTiguanL",
   "AboutPagephideon",
   "AboutPageListOther",
   "Header",
   "Anchor",
   "AppWrapper",
   "Helmet",
   "Footer",
   "App",
   "Provider",
   "LanguageProvider",
   "AppRoot",
   "CarList",
   "Loading",
   "CollectCouponBody",
   "CollectCoupon",
   "DealerList",
   "DealerMap",
   "Dealer",
   "DealerIntroduction",
   "List",
   "ListItem",
   "ListItemTitle",
   "FeaturePage",
   "Finance",
   "HeaderLogin",
   "HomePageNav",
   "HomePageSwiper",
   "HomePageHotPro",
   "OrderLoveCar",
   "HomePageDiscount",
   "HomePageModul",
   "HomePageDefault",
   "HomeTitle",
   "HomeInformation",
   "ConnectedLanguageProvider",
   "IntlProvider",
   "LocaleToggle",
   "Wrapper",
   "Toggle",
   "My",
   "HeaderMenu",
   "UserCenterNav",
   "Left",
   "SaveAddress",
   "AddressLists",
   "MyAddress",
   "MyCarConfigList",
   "MyFavoritesList",
   "MessageTop",
   "MessageLeft",
   "MessageContent",
   "Pagination",
   "MyMessageDetail",
   "Progress",
   "Logistics",
   "OrderDetailList",
   "MyOrderDetail",
   "SystemContent",
   "MySystem",
   "MySystemDetail",
   "TopMenu",
   "Myaccount",
   "Indicator",
   "CouponContent",
   "Mycoupon",
   "PassContent"
  ],
  "exports": [
   "ThirdLogin",
   "Login",
   "ChangePassword",
   "Register",
   "SvwClubRegister",
   "default",
   "AboutPage",
   "App",
   "YOUR_ACTION_CONSTANT",
   "LOAD_REPOS",
   "LOAD_REPOS_SUCCESS",
   "LOAD_REPOS_ERROR",
   "DEFAULT_LOCALE",
   "LOAD_HOME_ACTION",
   "LOAD_HOME_DONE_ACTION",
   "LOAD_ERROR_ACTION",
   "yourAction",
   "loadRepos",
   "reposLoaded",
   "repoLoadingError",
   "loadHomeInfoAction",
   "loadHomeInfoDoneAction",
   "loadErrorAction",
   "CarList",
   "DEFAULT_ACTION",
   "defaultAction",
   "selectCarListDomain",
   "CollectCoupon",
   "COIL_ACTION",
   "DCOUPON_ACTION",
   "defaultSaga",
   "getCoup",
   "getCoupSaga",
   "Dealer",
   "GET_SHOPDEALERLIST_ACTION",
   "GET_SHOPDEALERLIST_SUC_ACTION",
   "GET_SHOPDEALERLIST_ERR_ACTION",
   "GET_AREA_ACTION",
   "GET_AREA_SUC_ACTION",
   "GET_AREA_ERR_ACTION",
   "GET_CITY_ACTION",
   "GET_CITY_SUC_ACTION",
   "GET_CITY_ERR_ACTION",
   "getShopDealerSaga",
   "getShopDealerList",
   "getAreaSaga",
   "getAreaList",
   "getCitySaga",
   "getCityList",
   "getShopDealerListAction",
   "getShopDealerListSucAction",
   "getShopDealerListErrAction",
   "getAreaAction",
   "getAreaSucAction",
   "getAreaErrAction",
   "DealerIntroduction",
   "GET_DETAIL_ACTION",
   "GET_DETAIL_SUC_ACTION",
   "GET_DETAIL_ERR_ACTION",
   "COLLECT_ACTION"
  ],
  "functions": [],
  "classes": [],
  "routes": [],
  "apis": [
   "http.get"
  ],
  "sections": [
   "Contributor Code of Conduct",
   "Contributing to react-boilerplate",
   "Using the issue tracker",
   "Bug reports",
   "Feature requests",
   "Pull requests",
   "Changelog",
   "3.4 January 2017",
   "Main",
   "Other Updates",
   "News",
   "Supporters",
   "RBP v3.0: The \"JS Fatigue Antivenin\" Edition"
  ],
  "entries": [
   "The use of sexualized language or imagery",
   "Personal attacks",
   "Trolling or insulting/derogatory comments",
   "Public or private harassment",
   "Publishing other's private information, such as physical or electronic",
   "Other unethical or unprofessional conduct",
   "**Use the GitHub issue search** &mdash; check if the issue has already been reported.",
   "**Check if the issue has been fixed** &mdash; try to reproduce it using the latest `master` or development branch in the repository.",
   "**Isolate the problem** &mdash; ideally create a [reduced test case](https://css-tricks.com/reduced-test-cases/) and a live example.",
   "**Switch to Jest for testing**, massive thanks to @dmitriiabramov",
   "**Update to webpack 2 RC** (includes switching from `System.import` to `import()`), thanks to @Dattaya",
   "**Add progress bar while loading code splitted routes**, thanks to @KarandikarMihir",
   "**Add the \"Hitchhikers Guide to `react-boilerplate` to the docs**, massive thanks to @KarandikarMihir",
   "Update all dependencies, as always huge thanks to @gihrig, our master of dependencies",
   "Enable `import/first` eslint rule and rewrite all imports, huge thanks to @KarandikarMihir",
   "Add Node v7 support and deprecate v4 support, thanks to @samit4me @MariusRumpf",
   "Prevent i18n language duplication, thanks to @harijoe",
   "Add the webpack circular dependency plugin to avoid hard to debug errors, thanks to @haikyuu",
   "Refactor all selectors and generators with new naming convention, thanks to @Dattaya",
   "Update generator templates, thanks to @Virsaviya @jeremyadavis",
   "Add support for the `--host` parameter when running `npm start`, thanks to @ifedotov",
   "Showcase reselects `createStructuredSelector` in the example, thanks to @Dattaya",
   "Exclude test files from coverage report, thanks to @samit4me",
   "Lint the templates for the generators, thanks to @Dattaya",
   "Huge improvement to DX testing a freshly cleaned project, thanks to @outdooricon",
   "**Remove the webpack DedupePlugin** as it leads to errors in production and is now included by default, thanks to @samit4me",
   "Remove the `npm run pagespeed` command and all related dependencies and files, thanks to @mkhazov",
   "Trigger a full page reload when HMR fails, thanks @kachkaev",
   "Don't import all of lodash, thanks to @jwinn"
  ],
  "libs": [],
  "assets": []
 },
 {
  "project": "ThinkPHP5",
  "slug": "thinkphp5",
  "host": "react",
  "stack": [
   "PHP"
  ],
  "moduleCount": 4,
  "routeCount": 0,
  "fileCount": 206,
  "lines": 42919,
  "domainCount": 3,
  "domains": [
   {
    "key": "application",
    "count": 1
   },
   {
    "key": "thinkphp",
    "count": 2
   },
   {
    "key": "index",
    "count": 1
   }
  ],
  "imports": [
   "PDO",
   "think\\App",
   "think\\Cache",
   "think\\Collection",
   "think\\Config",
   "think\\Db",
   "think\\db\\exception\\BindParamException",
   "think\\db\\exception\\DataNotFoundException",
   "think\\db\\exception\\ModelNotFoundException",
   "think\\Exception",
   "think\\exception\\DbException",
   "think\\exception\\PDOException",
   "think\\Loader",
   "think\\Model",
   "think\\model\\Relation",
   "think\\model\\relation\\OneToOne",
   "think\\Paginator",
   "BadMethodCallException",
   "InvalidArgumentException",
   "think\\db\\Query",
   "think\\exception\\ValidateException",
   "think\\model\\Collection",
   "think\\model\\relation\\BelongsTo",
   "think\\model\\relation\\BelongsToMany"
  ],
  "elements": [],
  "exports": [],
  "functions": [
   "range",
   "parse",
   "__construct",
   "getShortcut",
   "getName",
   "acceptValue",
   "isValueRequired",
   "__call",
   "getConnection",
   "connect",
   "pattern",
   "domain",
   "setDomain"
  ],
  "classes": [
   "Config",
   "Option",
   "Query",
   "Model",
   "Request",
   "Route",
   "Validate"
  ],
  "routes": [],
  "apis": [],
  "sections": [
   "商品特性智能辅助画像管理平台",
   "namespace think",
   "namespace think\\console\\input",
   "namespace think\\db"
  ],
  "entries": [],
  "libs": [],
  "assets": [
   "__PUBLIC__layui/css/layui.css",
   "__PUBLIC__style/admin.css",
   "__PUBLIC__Js/jquery-2.0.3.min.js",
   "__PUBLIC__jquery-easyui-1.6.3/themes/default/easyui.css",
   "__PUBLIC__jquery-easyui-1.6.3/themes/icon.css",
   "__PUBLIC__jquery-easyui-1.6.3/demo/demo.css",
   "__PUBLIC__bootstrap/css/bootstrap.min.css",
   "__PUBLIC__css/rule_configuration_platform.css",
   "__PUBLIC__css/guizequanshengming.css",
   "__PUBLIC__jquery-ui-1.12.1/jquery-ui.css"
  ]
 },
 {
  "project": "ueditor",
  "slug": "ueditor",
  "host": "react",
  "stack": [
   "PHP"
  ],
  "moduleCount": 1,
  "routeCount": 0,
  "fileCount": 125,
  "lines": 61028,
  "domainCount": 1,
  "domains": [
   {
    "key": "dist",
    "count": 1
   }
  ],
  "imports": [],
  "elements": [],
  "exports": [],
  "functions": [],
  "classes": [],
  "routes": [],
  "apis": [],
  "sections": [
   "完整demo"
  ],
  "entries": [],
  "libs": [],
  "assets": [
   "ueditor.config.js",
   "ueditor.all.min.js",
   "lang/zh-cn/zh-cn.js",
   "../internal.js",
   "edittable.css",
   "edittable.js"
  ]
 },
 {
  "project": "vue-3.0",
  "slug": "vue-3-0",
  "host": "vue",
  "stack": [
   "Vue",
   "Express"
  ],
  "moduleCount": 5,
  "routeCount": 4,
  "fileCount": 26,
  "lines": 16332,
  "domainCount": 2,
  "domains": [
   {
    "key": "views",
    "count": 4
   },
   {
    "key": "components",
    "count": 1
   }
  ],
  "imports": [
   "tinymce",
   "@tinymce/tinymce-vue",
   "axios",
   "vuex"
  ],
  "elements": [
   "HelloWorld"
  ],
  "exports": [
   "tinymce",
   "home",
   "flex",
   "homepage",
   "HelloWorld"
  ],
  "functions": [],
  "classes": [],
  "routes": [],
  "apis": [],
  "sections": [],
  "entries": [],
  "libs": [],
  "assets": []
 },
 {
  "project": "vue-cli-pc",
  "slug": "vue-cli-pc",
  "host": "vue",
  "stack": [
   "Vue"
  ],
  "moduleCount": 10,
  "routeCount": 12,
  "fileCount": 53,
  "lines": 17051,
  "domainCount": 2,
  "domains": [
   {
    "key": "views",
    "count": 9
   },
   {
    "key": "components",
    "count": 1
   }
  ],
  "imports": [],
  "elements": [
   "HelloWorld",
   "router-view",
   "el-button",
   "el-table",
   "el-table-column",
   "el-pagination",
   "el-dialog",
   "el-form",
   "el-row",
   "el-col",
   "el-form-item",
   "el-date-picker",
   "el-select",
   "el-option",
   "el-input",
   "V-orderDetail",
   "TimePlan",
   "el-link"
  ],
  "exports": [
   "errorPage",
   "home",
   "homePage",
   "Punctuate",
   "suppliers",
   "type",
   "trade_modes",
   "currency",
   "goods",
   "Purchase",
   "Sell",
   "timePlan",
   "Login",
   "HelloWorld"
  ],
  "functions": [],
  "classes": [],
  "routes": [],
  "apis": [],
  "sections": [],
  "entries": [],
  "libs": [],
  "assets": []
 },
 {
  "project": "vue-element",
  "slug": "vue-element",
  "host": "vue",
  "stack": [
   "Vue",
   "ECharts",
   "CodeMirror",
   "PDF/Excel"
  ],
  "moduleCount": 65,
  "routeCount": 28,
  "fileCount": 236,
  "lines": 41989,
  "domainCount": 12,
  "domains": [
   {
    "key": "views",
    "count": 21
   },
   {
    "key": "Charts",
    "count": 3
   },
   {
    "key": "Share",
    "count": 1
   },
   {
    "key": "TextHoverEffect",
    "count": 1
   },
   {
    "key": "Upload",
    "count": 3
   },
   {
    "key": "components",
    "count": 24
   },
   {
    "key": "Sidebar",
    "count": 5
   },
   {
    "key": "TagsView",
    "count": 1
   },
   {
    "key": "TodoList",
    "count": 1
   },
   {
    "key": "Dropdown",
    "count": 3
   },
   {
    "key": "plopfile.js",
    "count": 1
   },
   {
    "key": "plop-templates",
    "count": 1
   }
  ],
  "imports": [
   "vue-count-to",
   "vue-splitpane",
   "vuex",
   "echarts",
   "driver.js",
   "sortablejs",
   "path"
  ],
  "elements": [
   "el-tabs",
   "el-tab-pane",
   "el-input",
   "el-button",
   "count-to",
   "el-row",
   "el-card",
   "el-col",
   "router-link",
   "el-form",
   "el-form-item",
   "md-input",
   "pan-thumb",
   "dropdown-menu",
   "el-dropdown",
   "el-dropdown-menu",
   "el-checkbox-group",
   "el-checkbox",
   "el-date-picker",
   "el-tag",
   "markdown-editor",
   "el-alert",
   "split-pane",
   "Kanban",
   "github-corner",
   "panel-group",
   "line-chart",
   "raddar-chart",
   "pie-chart",
   "bar-chart",
   "transaction-table",
   "todo-list",
   "box-card",
   "el-table",
   "el-table-column",
   "svg-icon",
   "ErrorA",
   "ErrorB",
   "el-dialog",
   "CommentDropdown",
   "PlatformDropdown",
   "SourceUrlDropdown",
   "Warning",
   "MDinput",
   "el-select",
   "el-option",
   "el-rate",
   "Tinymce",
   "Upload",
   "el-dropdown-item",
   "el-radio-group",
   "el-radio",
   "FilenameOption",
   "AutoWidthOption",
   "BookTypeOption",
   "upload-excel-component",
   "el-tooltip",
   "router-view",
   "el-tree",
   "switch-roles",
   "el-radio-button",
   "user-card",
   "el-carousel",
   "el-carousel-item",
   "el-progress",
   "el-timeline",
   "el-timeline-item",
   "el-upload",
   "keep-alive",
   "tab-pane",
   "fixed-thead",
   "unfixed-thead",
   "error-log",
   "size-select",
   "app-link",
   "el-menu-item",
   "el-submenu",
   "sidebar-item",
   "el-scrollbar"
  ],
  "exports": [
   "KeyboardChart",
   "ClipboardDemo",
   "CountToDemo",
   "DashboardAdmin",
   "Documentation",
   "ErrorLog",
   "Page404",
   "default",
   "ArticleDetail",
   "ExportExcel",
   "Guide",
   "Icons",
   "SocialSignin",
   "DirectivePermission",
   "Profile",
   "Tab",
   "DynamicTable",
   "ExportZip",
   "SingleImageUpload",
   "SingleImageUpload2",
   "SingleImageUpload3",
   "AppMain",
   "MenuItem",
   "SidebarLogo",
   "SidebarItem",
   "ScrollPane",
   "Todo",
   "ErrorTestA",
   "fruit-1"
  ],
  "functions": [],
  "classes": [],
  "routes": [],
  "apis": [],
  "sections": [],
  "entries": [],
  "libs": [],
  "assets": []
 },
 {
  "project": "vue-typescript-admin-template",
  "slug": "vue-typescript-admin-template",
  "host": "vue",
  "stack": [
   "Vue",
   "Webpack",
   "TypeScript",
   "ECharts",
   "CodeMirror",
   "PDF/Excel"
  ],
  "moduleCount": 54,
  "routeCount": 27,
  "fileCount": 284,
  "lines": 25448,
  "domainCount": 8,
  "domains": [
   {
    "key": "views",
    "count": 20
   },
   {
    "key": "Charts",
    "count": 3
   },
   {
    "key": "TextHoverEffect",
    "count": 1
   },
   {
    "key": "components",
    "count": 22
   },
   {
    "key": "Sidebar",
    "count": 3
   },
   {
    "key": "TagsView",
    "count": 1
   },
   {
    "key": "TodoList",
    "count": 1
   },
   {
    "key": "Dropdown",
    "count": 3
   }
  ],
  "imports": [
   "vue-property-decorator",
   "vue-count-to",
   "element-ui",
   "echarts",
   "driver.js",
   "sortablejs",
   "vue-class-component",
   "path",
   "vue-router"
  ],
  "elements": [
   "bar-chart",
   "line-chart",
   "mixed-chart",
   "el-tabs",
   "el-tab-pane",
   "el-input",
   "el-button",
   "el-row",
   "el-card",
   "el-col",
   "router-link",
   "count-to",
   "el-dropdown",
   "el-dropdown-menu",
   "el-checkbox-group",
   "el-checkbox",
   "el-date-picker",
   "el-tag",
   "markdown-editor",
   "el-alert",
   "el-tooltip",
   "draggable-kanban",
   "el-dialog",
   "el-select",
   "el-option",
   "el-table",
   "el-table-column",
   "github-corner",
   "panel-group",
   "radar-chart",
   "pie-chart",
   "transaction-table",
   "todo-list",
   "box-card",
   "pan-thumb",
   "svg-icon",
   "el-progress",
   "error-a",
   "error-b",
   "el-form",
   "comment-dropdown",
   "platform-dropdown",
   "source-url-dropdown",
   "el-form-item",
   "material-input",
   "el-rate",
   "el-dropdown-item",
   "el-radio-group",
   "el-radio",
   "filename-option",
   "auto-width-option",
   "book-type-option",
   "upload-excel-component",
   "lang-select",
   "router-view",
   "switch-roles",
   "el-radio-button",
   "user-card",
   "el-carousel",
   "el-carousel-item",
   "el-timeline",
   "el-timeline-item",
   "keep-alive",
   "tab-pane",
   "fixed-header-table",
   "unfixed-header-table",
   "sidebar-item-link",
   "el-menu-item",
   "el-submenu",
   "sidebar-item",
   "el-scrollbar"
  ],
  "exports": [
   "extends",
   "default"
  ],
  "functions": [],
  "classes": [],
  "routes": [],
  "apis": [],
  "sections": [],
  "entries": [],
  "libs": [],
  "assets": []
 },
 {
  "project": "web-carpool",
  "slug": "web-carpool",
  "host": "vue",
  "stack": [
   "Vue"
  ],
  "moduleCount": 4,
  "routeCount": 25,
  "fileCount": 142,
  "lines": 50676,
  "domainCount": 1,
  "domains": [
   {
    "key": "views",
    "count": 4
   }
  ],
  "imports": [
   "vuex",
   "axios",
   "md5"
  ],
  "elements": [
   "cm-collapse",
   "el-form",
   "el-form-item",
   "el-input",
   "el-date-picker",
   "el-button",
   "cm-title",
   "cm-panel",
   "el-table",
   "el-table-column",
   "router-view",
   "el-dialog",
   "el-row",
   "el-col",
   "el-radio-group",
   "el-radio",
   "el-select",
   "el-option",
   "el-tabs",
   "el-tab-pane",
   "el-pagination",
   "cm-entrust",
   "el-menu",
   "el-menu-item",
   "el-link",
   "el-steps",
   "el-step",
   "register-operator-first",
   "register-operator-second",
   "register-operator-third",
   "register-admin-first",
   "register-admin-user-info",
   "register-admin-second",
   "register-admin-third",
   "register-admin-forth",
   "el-collapse",
   "el-collapse-item",
   "el-upload"
  ],
  "exports": [
   "statusList",
   "tradeTypeList",
   "accountTypeList",
   "Carpool",
   "typeList",
   "ioTypeList",
   "passportTypeList",
   "optStatusList",
   "dclTypeList",
   "rltTbTypeList",
   "index",
   "RegisterAdmin"
  ],
  "functions": [],
  "classes": [],
  "routes": [],
  "apis": [],
  "sections": [],
  "entries": [],
  "libs": [],
  "assets": []
 },
 {
  "project": "webpool",
  "slug": "webpool",
  "host": "vue",
  "stack": [
   "Vue"
  ],
  "moduleCount": 4,
  "routeCount": 25,
  "fileCount": 142,
  "lines": 50699,
  "domainCount": 1,
  "domains": [
   {
    "key": "views",
    "count": 4
   }
  ],
  "imports": [
   "vuex",
   "axios",
   "md5"
  ],
  "elements": [
   "cm-collapse",
   "el-form",
   "el-form-item",
   "el-input",
   "el-date-picker",
   "el-button",
   "cm-title",
   "cm-panel",
   "el-table",
   "el-table-column",
   "router-view",
   "el-dialog",
   "el-row",
   "el-col",
   "el-radio-group",
   "el-radio",
   "el-select",
   "el-option",
   "el-tabs",
   "el-tab-pane",
   "el-pagination",
   "cm-entrust",
   "el-menu",
   "el-menu-item",
   "el-link",
   "el-steps",
   "el-step",
   "register-operator-first",
   "register-operator-second",
   "register-operator-third",
   "register-admin-first",
   "register-admin-user-info",
   "register-admin-second",
   "register-admin-third",
   "register-admin-forth",
   "el-collapse",
   "el-collapse-item",
   "el-upload"
  ],
  "exports": [
   "statusList",
   "tradeTypeList",
   "accountTypeList",
   "Carpool",
   "typeList",
   "ioTypeList",
   "passportTypeList",
   "optStatusList",
   "dclTypeList",
   "rltTbTypeList",
   "index",
   "RegisterAdmin"
  ],
  "functions": [],
  "classes": [],
  "routes": [],
  "apis": [],
  "sections": [],
  "entries": [],
  "libs": [],
  "assets": []
 }
]

export const LEGACY_ARCHIVE_TOTAL = 63

/**
 * 按项目 slug 取档案。
 * @param {string} slug 项目 slug
 * @returns {object|null} 档案
 */
export function getLegacyArchive(slug) {
  return LEGACY_ARCHIVES.find((a) => a.slug === slug) || null
}

export default LEGACY_ARCHIVES
