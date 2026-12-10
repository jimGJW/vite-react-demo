/**
 * data/legacy/code-safety-checker.js · code-safety-checker 存量功能内容层
 * ===============================================================
 * 脱敏重实现自存量项目 code-safety-checker（Python）。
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
export const CODESAFETYCHECKER_PROJECT = {
  name: "code-safety-checker",
  slug: "code-safety-checker",
  stack: ["Python"],
  source: "front-end",
  sourceLabel: "前端项目库",
  description: "一套开箱即用的代码安全与可靠性检查框架，可直接部署在 GitHub Actions 和 GitLab CI 中，作为 Pull Request / Merge Request 的「强制门禁」，阻止存在安全漏洞、敏感信息泄露、高危依赖、许可证合规风险、可靠性缺陷的代码合入主分支。",
  domainCount: 1,
  moduleCount: 15,
}

/** 业务域清单：每个域是一张能筛选、能增删改的表 */
export const CODESAFETYCHECKER_DOMAINS = [
  {
    "key": "code-safety-checker::reports",
    "label": "源码档案",
    "name": "源码档案",
    "page": null,
    "modules": [
      {
        "name": "backend-check.sh",
        "label": "后端代码安全检查",
        "dir": "scripts/backend-check.sh",
        "type": "脚本",
        "file": "scripts/backend-check.sh",
        "lines": 297,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [],
          "elements": [],
          "props": [],
          "state": [],
          "apis": [],
          "functions": [],
          "classes": [],
          "routes": [],
          "sections": [
            "==============================================================================",
            "后端代码安全与可靠性检查 (Backend Security & Reliability)",
            "支持 Node.js / Python / Go / Java / Ruby 主流后端栈",
            "检查: SQL注入、命令注入、SSRF、XXE、路径穿越、认证绕过、空指针、资源泄露等",
            "后端代码典型目录：也用作兜底扫描",
            "按不同语言返回相应文件列表"
          ],
          "entries": [],
          "libs": [],
          "assets": [],
          "dirFiles": []
        }
      },
      {
        "name": "check-remote.sh",
        "label": "远程仓库检查",
        "dir": "scripts/check-remote.sh",
        "type": "脚本",
        "file": "scripts/check-remote.sh",
        "lines": 267,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [],
          "elements": [
            "repo-name",
            "github-url"
          ],
          "props": [],
          "state": [],
          "apis": [],
          "functions": [],
          "classes": [],
          "routes": [],
          "sections": [
            "==============================================================================",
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
            "./scripts/check-remote.sh https://github.com/xxx/yyy.git --only secret,dep --branch dev"
          ],
          "entries": [],
          "libs": [],
          "assets": [],
          "dirFiles": []
        }
      },
      {
        "name": "check-repos.sh",
        "label": "批量仓库检查",
        "dir": "scripts/check-repos.sh",
        "type": "脚本",
        "file": "scripts/check-repos.sh",
        "lines": 249,
        "fileCount": 1,
        "empty": "",
        "pattern": "settings",
        "patternLabel": "设置配置",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [],
          "elements": [],
          "props": [],
          "state": [],
          "apis": [],
          "functions": [],
          "classes": [],
          "routes": [],
          "sections": [
            "==============================================================================",
            "check-repos.sh —— 批量检查 config/repos.json 中登记的所有远程仓库",
            "# 工作流：",
            "1. 读取 ${CHECKER_ROOT}/config/repos.json",
            "2. 对每个 enabled!=false 的仓库调用 check-remote.sh",
            "3. 汇总每个仓库的结果，生成 reports/index.md 总览文档",
            "# 用法:",
            "./scripts/check-repos.sh                      # 检查 repos.json 中所有启用的仓库",
            "./scripts/check-repos.sh --only secret,dep    # 对所有仓库只跑指定检查",
            "./scripts/check-repos.sh --strict             # 所有仓库启用严格模式",
            "./scripts/check-repos.sh --config /path/repos.json",
            "./scripts/check-repos.sh --filter <name>      # 只检查名称匹配的仓库（grep 模糊匹配）",
            "# 注：命令行传入的 --only/--skip/--strict 会覆盖 repos.json 里每条记录的对应字段。",
            "-------------------- 参数解析 --------------------",
            "-------------------- JSON 解析（jq 优先，Python 兜底） --------------------",
            "返回 repos 数组长度"
          ],
          "entries": [],
          "libs": [],
          "assets": [],
          "dirFiles": []
        }
      },
      {
        "name": "dependency-scan.sh",
        "label": "依赖漏洞扫描",
        "dir": "scripts/dependency-scan.sh",
        "type": "脚本",
        "file": "scripts/dependency-scan.sh",
        "lines": 209,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [],
          "elements": [],
          "props": [],
          "state": [],
          "apis": [],
          "functions": [],
          "classes": [],
          "routes": [],
          "sections": [
            "==============================================================================",
            "依赖漏洞检查 (Dependency Vulnerability Scan)",
            "支持 npm / yarn / pnpm / pip / go / mvn / gradle 生态"
          ],
          "entries": [],
          "libs": [],
          "assets": [],
          "dirFiles": []
        }
      },
      {
        "name": "frontend-check.sh",
        "label": "前端代码安全检查",
        "dir": "scripts/frontend-check.sh",
        "type": "脚本",
        "file": "scripts/frontend-check.sh",
        "lines": 278,
        "fileCount": 1,
        "empty": "",
        "pattern": "settings",
        "patternLabel": "设置配置",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [],
          "elements": [],
          "props": [],
          "state": [],
          "apis": [],
          "functions": [],
          "classes": [],
          "routes": [],
          "sections": [
            "==============================================================================",
            "前端代码安全与质量检查 (Frontend Security & Quality)",
            "检测 XSS、eval、硬编码密钥、未转义 HTML、CSP 问题、npm 脚本命令注入等",
            "前端源码典型目录",
            "构造 extension 参数",
            "去重 & 输出（空数组时避免 set -u 报错）"
          ],
          "entries": [],
          "libs": [],
          "assets": [],
          "dirFiles": []
        }
      },
      {
        "name": "gitee-comment.sh",
        "label": "Gitee 评论推送",
        "dir": "scripts/gitee-comment.sh",
        "type": "脚本",
        "file": "scripts/gitee-comment.sh",
        "lines": 145,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [],
          "elements": [],
          "props": [],
          "state": [],
          "apis": [],
          "functions": [],
          "classes": [],
          "routes": [],
          "sections": [
            "==============================================================================",
            "gitee-comment.sh —— Gitee 流水线（Gitee Go）中调用 Gitee OpenAPI 的工具脚本",
            "# 功能:",
            "1) comment-pr          给指定 PR（合并请求）发一条评论",
            "2) commit-state        给指定 commit 写一个状态（pending / success / failure）",
            "# 前提（Gitee 仓库设置里做一次即可）:",
            "- 在 https://gitee.com/profile/personal_access_tokens 创建「私人令牌」",
            "权限建议：projects、pull_requests、notes、user_info",
            "- 在仓库 → 管理 → 流水线变量（Environment Variables / Secrets）",
            "新增一条变量: GITEE_TOKEN=<你的私人令牌>",
            "# 用法:",
            "./scripts/gitee-comment.sh comment-pr  <pr_number> \"<md_body_file_or_text>\"",
            "./scripts/gitee-comment.sh commit-state <commit_sha> <pending|success|failure> [描述]",
            "# 注: GITEE_TOKEN / GITEE_OWNER / GITEE_REPO 优先从环境变量读取，",
            "未设置时则尝试从 Gitee 注入的流水线默认变量（如 GITEE_PRS_REPO、GITEE_OWNER）推导。",
            "---------- 从环境变量推导 owner / repo ----------",
            "Gitee Go 会注入一些环境变量（GITEE_REPO、GITEE_OWNER、GITEE_PRS_REPO 等）",
            "从 git remote 推导（兜底）"
          ],
          "entries": [],
          "libs": [],
          "assets": [],
          "dirFiles": []
        }
      },
      {
        "name": "iac-container-check.sh",
        "label": "IaC / 容器检查",
        "dir": "scripts/iac-container-check.sh",
        "type": "脚本",
        "file": "scripts/iac-container-check.sh",
        "lines": 255,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [],
          "elements": [],
          "props": [],
          "state": [],
          "apis": [],
          "functions": [],
          "classes": [],
          "routes": [],
          "sections": [
            "==============================================================================",
            "基础设施即代码 (IaC) 与容器镜像安全检查",
            "覆盖: Dockerfile / Docker Compose / Terraform / Kubernetes YAML / Helm",
            "bash 3.2 兼容：用独立计数器替代关联数组",
            "---- Dockerfile 最佳实践检查 (内置零依赖) ----"
          ],
          "entries": [],
          "libs": [],
          "assets": [],
          "dirFiles": []
        }
      },
      {
        "name": "install-git-hooks.sh",
        "label": "Git Hooks 安装",
        "dir": "scripts/install-git-hooks.sh",
        "type": "脚本",
        "file": "scripts/install-git-hooks.sh",
        "lines": 63,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [],
          "elements": [],
          "props": [],
          "state": [],
          "apis": [],
          "functions": [],
          "classes": [],
          "routes": [],
          "sections": [
            "==============================================================================",
            "install-git-hooks.sh — 把「提交前代码安全审查」hook 安装到任意 git 仓库",
            "# 用法:",
            "./scripts/install-git-hooks.sh                 # 安装到当前目录的仓库",
            "./scripts/install-git-hooks.sh /path/to/repo   # 安装到指定仓库",
            "./scripts/install-git-hooks.sh --global        # 安装到全局 git 模板（对所有新仓库生效）",
            "# 安装后，无论用 SourceTree / 命令行 git / IDE，每次 commit 都会自动跑",
            "review.sh --staged，命中高危密钥时阻止提交，并打印审查结论。",
            "全局模板：git init 新仓库时自动带上（需用 git config --global init.templateDir 启用）"
          ],
          "entries": [],
          "libs": [],
          "assets": [],
          "dirFiles": []
        }
      },
      {
        "name": "license-check.sh",
        "label": "许可证检查",
        "dir": "scripts/license-check.sh",
        "type": "脚本",
        "file": "scripts/license-check.sh",
        "lines": 133,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [],
          "elements": [],
          "props": [],
          "state": [],
          "apis": [],
          "functions": [],
          "classes": [],
          "routes": [],
          "sections": [
            "==============================================================================",
            "许可证合规性检查 (License Compliance)",
            "防止引入 GPL/AGPL 等\"传染性\"许可证导致商业项目法律风险",
            "检查 blocklist"
          ],
          "entries": [],
          "libs": [],
          "assets": [],
          "dirFiles": []
        }
      },
      {
        "name": "pgrep.py",
        "label": "进程匹配工具",
        "dir": "scripts/pgrep.py",
        "type": "脚本",
        "file": "scripts/pgrep.py",
        "lines": 202,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "MAX_HITS",
            "DEFAULT_EXCLUDE_DIRS",
            "DEFAULT_EXCLUDE_FILES"
          ],
          "imports": [
            "sys",
            "os",
            "re",
            "fnmatch"
          ],
          "elements": [
            "DIR",
            "TAB"
          ],
          "props": [],
          "state": [],
          "apis": [],
          "functions": [
            "parse_args"
          ],
          "classes": [],
          "routes": [],
          "sections": [],
          "entries": [],
          "libs": [],
          "assets": [],
          "dirFiles": []
        }
      },
      {
        "name": "review.sh",
        "label": "代码评审",
        "dir": "scripts/review.sh",
        "type": "脚本",
        "file": "scripts/review.sh",
        "lines": 211,
        "fileCount": 1,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [],
          "elements": [],
          "props": [],
          "state": [],
          "apis": [],
          "functions": [],
          "classes": [],
          "routes": [],
          "sections": [
            "==============================================================================",
            "review.sh — 本地快速代码安全审查引擎（自包含）",
            "# 与 run-checks.sh（Linux/Docker/CI 全量检查）互补，专为本地快速审查设计：",
            "- 兼容 macOS 自带 bash 3.2（不用 declare -A / mapfile / ${var,,}）",
            "- 兼容 toybox/BSD grep（不用 grep -P，只用 ERE：grep -E / grep -Ei）",
            "- 零外部依赖，几秒内出结果，可直接接入 git pre-commit hook",
            "# 用法:",
            "./review.sh --dir <路径>      扫描整个目录（密钥 + 常见代码安全模式）",
            "./review.sh --staged          仅扫描 git 暂存区文件（提交前快速门禁）",
            "./review.sh --diff <base>     扫描与 <base> 的差异（merge/review 场景）",
            "./review.sh --json            输出 JSON 便于程序解析",
            "# 退出码: 0=通过  1=发现 critical/high 问题  2=参数错误",
            "---- 颜色（无 tty 时自动关闭，避免 CI 乱码）----",
            "---- 全局状态 ----",
            "---- 参数解析 ----",
            "---- 规则定义（并行数组，bash 3.2 安全）----",
            "---- 密钥类 ----"
          ],
          "entries": [],
          "libs": [],
          "assets": [],
          "dirFiles": []
        }
      },
      {
        "name": "run-checks.sh",
        "label": "检查编排入口",
        "dir": "scripts/run-checks.sh",
        "type": "脚本",
        "file": "scripts/run-checks.sh",
        "lines": 190,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [],
          "elements": [],
          "props": [],
          "state": [],
          "apis": [],
          "functions": [],
          "classes": [],
          "routes": [],
          "sections": [
            "==============================================================================",
            "主入口脚本 run-checks.sh",
            "串联执行所有检查模块，输出报告，最终返回非零退出码阻塞 MR/PR",
            "-------------------- 参数解析 --------------------",
            "全量检查当前目录",
            "只检查前端 + 敏感信息 + 依赖",
            "跳过 IaC 和 License（快路径）",
            "CI 中启用严格模式"
          ],
          "entries": [],
          "libs": [],
          "assets": [],
          "dirFiles": []
        }
      },
      {
        "name": "secret-scan.sh",
        "label": "密钥泄露扫描",
        "dir": "scripts/secret-scan.sh",
        "type": "脚本",
        "file": "scripts/secret-scan.sh",
        "lines": 198,
        "fileCount": 1,
        "empty": "",
        "pattern": "settings",
        "patternLabel": "设置配置",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [],
          "elements": [],
          "props": [],
          "state": [],
          "apis": [],
          "functions": [],
          "classes": [],
          "routes": [],
          "sections": [
            "==============================================================================",
            "敏感信息泄露扫描 (Secret Scan)",
            "使用 gitleaks 作为主引擎，trufflehog 为备选，并附加自定义正则扫描",
            "内置正则扫描：遍历项目文件匹配 config/secret-patterns.json",
            "直接写死关键模式（避免依赖 jq；并行数组兼容 bash 3.2）"
          ],
          "entries": [],
          "libs": [],
          "assets": [],
          "dirFiles": []
        }
      },
      {
        "name": "utils.sh",
        "label": "公共 Shell 工具",
        "dir": "scripts/utils.sh",
        "type": "脚本",
        "file": "scripts/utils.sh",
        "lines": 253,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [],
          "elements": [],
          "props": [],
          "state": [],
          "apis": [],
          "functions": [],
          "classes": [],
          "routes": [],
          "sections": [
            "==============================================================================",
            "通用工具函数库",
            "提供日志输出、颜色显示、结果统计等公共功能",
            "-------------------- 颜色定义 --------------------",
            "-------------------- 全局变量 --------------------",
            "允许外部覆盖 REPORT_DIR（供 check-remote.sh 为每个被检查仓库生成独立报告目录）",
            "bash 3.2 无关联数组：用独立计数器 + 并行索引数组存结果（macOS 兼容）",
            "-------------------- 日志函数 --------------------",
            "-------------------- 结果记录函数 --------------------"
          ],
          "entries": [],
          "libs": [],
          "assets": [],
          "dirFiles": []
        }
      },
      {
        "name": "reports",
        "label": "报表分析",
        "dir": "reports",
        "type": "子工程",
        "file": "",
        "lines": 0,
        "fileCount": 1,
        "empty": "no-source",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [],
          "elements": [],
          "props": [],
          "state": [],
          "apis": [],
          "functions": [],
          "classes": [],
          "routes": [],
          "sections": [],
          "entries": [],
          "libs": [],
          "assets": [],
          "dirFiles": [
            {
              "file": "reports/Hello-World/20260903-141958-report.md",
              "lines": 115
            },
            {
              "file": "reports/Hello-World/latest-report.md",
              "lines": 115
            },
            {
              "file": "reports/vite-react-demo/20260903-145953-report.md",
              "lines": 114
            },
            {
              "file": "reports/vite-react-demo/latest-report.md",
              "lines": 114
            },
            {
              "file": "reports/checker.log",
              "lines": 96
            },
            {
              "file": "reports/Hello-World/run-output.log",
              "lines": 45
            },
            {
              "file": "reports/vite-react-demo/run-output.log",
              "lines": 44
            },
            {
              "file": "reports/Hello-World/checker.log",
              "lines": 35
            },
            {
              "file": "reports/vite-react-demo/checker.log",
              "lines": 35
            },
            {
              "file": "reports/Hello-World/ci-summary.md",
              "lines": 23
            },
            {
              "file": "reports/vite-react-demo/ci-summary.md",
              "lines": 23
            },
            {
              "file": "reports/backend-check.txt",
              "lines": 10
            },
            {
              "file": "reports/secret-scan.json",
              "lines": 5
            },
            {
              "file": "reports/Hello-World/backend-check.txt",
              "lines": 2
            },
            {
              "file": "reports/frontend-reliability.txt",
              "lines": 2
            },
            {
              "file": "reports/npm-licenses.json",
              "lines": 2
            },
            {
              "file": "reports/vite-react-demo/backend-check.txt",
              "lines": 2
            },
            {
              "file": "reports/license-check.txt",
              "lines": 0
            }
          ]
        }
      }
    ],
    "pattern": "unknown",
    "patternLabel": "源码档案",
    "columns": [],
    "fields": [],
    "filters": [],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [],
    "profile": {
      "exports": [],
      "imports": [],
      "elements": [],
      "props": [],
      "state": [],
      "apis": [],
      "functions": [],
      "classes": [],
      "routes": [],
      "sections": [],
      "entries": [],
      "libs": [],
      "assets": []
    },
    "files": [
      {
        "file": "reports/Hello-World/20260903-141958-report.md",
        "lines": 115
      },
      {
        "file": "reports/Hello-World/latest-report.md",
        "lines": 115
      },
      {
        "file": "reports/vite-react-demo/20260903-145953-report.md",
        "lines": 114
      },
      {
        "file": "reports/vite-react-demo/latest-report.md",
        "lines": 114
      },
      {
        "file": "reports/checker.log",
        "lines": 96
      },
      {
        "file": "reports/Hello-World/run-output.log",
        "lines": 45
      },
      {
        "file": "reports/vite-react-demo/run-output.log",
        "lines": 44
      },
      {
        "file": "reports/Hello-World/checker.log",
        "lines": 35
      },
      {
        "file": "reports/vite-react-demo/checker.log",
        "lines": 35
      },
      {
        "file": "reports/Hello-World/ci-summary.md",
        "lines": 23
      },
      {
        "file": "reports/vite-react-demo/ci-summary.md",
        "lines": 23
      },
      {
        "file": "reports/backend-check.txt",
        "lines": 10
      },
      {
        "file": "reports/secret-scan.json",
        "lines": 5
      },
      {
        "file": "reports/Hello-World/backend-check.txt",
        "lines": 2
      },
      {
        "file": "reports/frontend-reliability.txt",
        "lines": 2
      },
      {
        "file": "reports/npm-licenses.json",
        "lines": 2
      },
      {
        "file": "reports/vite-react-demo/backend-check.txt",
        "lines": 2
      },
      {
        "file": "reports/license-check.txt",
        "lines": 0
      }
    ],
    "confidence": 0,
    "aliases": [
      {
        "key": "code-safety-checker::reports",
        "name": "reports",
        "label": "reports",
        "path": "",
        "dir": "",
        "modules": 1
      }
    ],
    "family": "archive",
    "familyLabel": "源码档案",
    "archive": true
  }
]

/** 按 UI 形态分组，便于页面分区展示 */
export const CODESAFETYCHECKER_BY_PATTERN = CODESAFETYCHECKER_DOMAINS.reduce((acc, d) => {
  const key = d.patternLabel || '通用页面'
  if (!acc[key]) acc[key] = []
  acc[key].push(d)
  return acc
}, {})

/** 查单个业务域（按 key） */
export function CODESAFETYCHECKER_findDomain(key) {
  return CODESAFETYCHECKER_DOMAINS.find((d) => d.key === key) || null
}

export default {
  project: CODESAFETYCHECKER_PROJECT,
  domains: CODESAFETYCHECKER_DOMAINS,
  byPattern: CODESAFETYCHECKER_BY_PATTERN,
}
