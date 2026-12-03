/**
 * data/legacy/shai-hulud-2-0-detector.js · Shai-Hulud-2.0-Detector 存量功能内容层
 * ===============================================================
 * 脱敏重实现自存量项目 Shai-Hulud-2.0-Detector（TypeScript）。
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
export const SHAIHULUD20DETECTOR_PROJECT = {
  name: "Shai-Hulud-2.0-Detector",
  slug: "shai-hulud-2-0-detector",
  stack: ["TypeScript"],
  source: "front-end",
  sourceLabel: "前端项目库",
  description: "GitHub Action to detect Shai-Hulud 2.0 supply chain attack with SHA256 hash matching, on:discussion trigger detection, and runner installation scanning",
  domainCount: 1,
  moduleCount: 4,
}

/** 业务域清单：每个域是一张能筛选、能增删改的表 */
export const SHAIHULUD20DETECTOR_DOMAINS = [
  {
    "key": "Shai-Hulud-2.0-Detector::CHANGELOG.md",
    "label": "源码档案",
    "name": "源码档案",
    "page": null,
    "modules": [
      {
        "name": "CHANGELOG.md",
        "label": "CHANGELOG（文档）",
        "dir": "CHANGELOG.md",
        "type": "文档",
        "file": "CHANGELOG.md",
        "lines": 173,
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
            "Changelog",
            "[2.0.0] - 2025-12-02",
            "Why This Release?",
            "Added",
            "SHA256 Hash Matching (Critical)",
            "on:discussion Workflow Trigger Detection (Critical)",
            "Runner Installation Path Detection (Critical)",
            "New Exfiltration File Detection",
            "Enhanced IOC Database (v2.0.0)",
            "New Security Finding Types"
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
            "`primaryInfectionVectors` - Known initial infection packages"
          ],
          "libs": [],
          "assets": [],
          "dirFiles": []
        }
      },
      {
        "name": "CONTRIBUTING.md",
        "label": "CONTRIBUTING（文档）",
        "dir": "CONTRIBUTING.md",
        "type": "文档",
        "file": "CONTRIBUTING.md",
        "lines": 342,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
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
            "Contributing to Shai-Hulud 2.0 Detector",
            "Table of Contents",
            "Code of Conduct",
            "How Can I Contribute?",
            "Reporting Bugs",
            "Bug: Scanner fails on yarn.lock v2 format",
            "Environment",
            "Steps to Reproduce",
            "Expected Behavior",
            "Actual Behavior"
          ],
          "entries": [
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
            "**Steps to reproduce** - Detailed steps to reproduce the issue"
          ],
          "libs": [],
          "assets": [],
          "dirFiles": []
        }
      },
      {
        "name": "SECURITY.md",
        "label": "SECURITY（文档）",
        "dir": "SECURITY.md",
        "type": "文档",
        "file": "SECURITY.md",
        "lines": 84,
        "fileCount": 1,
        "empty": "",
        "pattern": "detail",
        "patternLabel": "详情页",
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
          "assets": [],
          "dirFiles": []
        }
      },
      {
        "name": "update-ioc-database.js",
        "label": "update ioc database",
        "dir": "scripts/update-ioc-database.js",
        "type": "脚本",
        "file": "scripts/update-ioc-database.js",
        "lines": 228,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "https",
            "fs",
            "path"
          ],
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
          "dirFiles": []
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
      "entries": [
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
    "files": [],
    "confidence": 0,
    "aliases": [
      {
        "key": "Shai-Hulud-2.0-Detector::CONTRIBUTING.md",
        "name": "CONTRIBUTING.md",
        "label": "CONTRIBUTING.md",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "Shai-Hulud-2.0-Detector::SECURITY.md",
        "name": "SECURITY.md",
        "label": "SECURITY.md",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "Shai-Hulud-2.0-Detector::scripts",
        "name": "scripts",
        "label": "scripts",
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
export const SHAIHULUD20DETECTOR_BY_PATTERN = SHAIHULUD20DETECTOR_DOMAINS.reduce((acc, d) => {
  const key = d.patternLabel || '通用页面'
  if (!acc[key]) acc[key] = []
  acc[key].push(d)
  return acc
}, {})

/** 查单个业务域（按 key） */
export function SHAIHULUD20DETECTOR_findDomain(key) {
  return SHAIHULUD20DETECTOR_DOMAINS.find((d) => d.key === key) || null
}

export default {
  project: SHAIHULUD20DETECTOR_PROJECT,
  domains: SHAIHULUD20DETECTOR_DOMAINS,
  byPattern: SHAIHULUD20DETECTOR_BY_PATTERN,
}
