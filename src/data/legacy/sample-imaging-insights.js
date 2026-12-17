/**
 * data/legacy/sample-imaging-insights.js · sample-imaging-insights 存量功能内容层
 * ===============================================================
 * 脱敏重实现自存量项目 sample-imaging-insights（React / Ant Design / ECharts）。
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
export const SAMPLEIMAGINGINSIGHTS_PROJECT = {
  name: "sample-imaging-insights",
  slug: "sample-imaging-insights",
  stack: ["React","Ant Design","ECharts"],
  source: "front-end",
  sourceLabel: "前端项目库",
  description: "imaging insights在移动端的实现",
  domainCount: 1,
  moduleCount: 4,
}

/** 业务域清单：每个域是一张能筛选、能增删改的表 */
export const SAMPLEIMAGINGINSIGHTS_DOMAINS = [
  {
    "key": "sample-imaging-insights::CHANGELOG.md",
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
        "lines": 7,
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
            "Changelog for imaging-insights",
            "1.0.0"
          ],
          "entries": [],
          "libs": [],
          "assets": [],
          "dirFiles": []
        }
      },
      {
        "name": "CODE_OF_CONDUCT.md",
        "label": "CODE_OF_CONDUCT（文档）",
        "dir": "CODE_OF_CONDUCT.md",
        "type": "文档",
        "file": "CODE_OF_CONDUCT.md",
        "lines": 77,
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
            "Contributor Covenant Code of Conduct",
            "Our Pledge",
            "Our Standards",
            "Our Responsibilities",
            "Scope",
            "Enforcement"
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
            "Other conduct which could reasonably be considered inappropriate in a"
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
        "lines": 34,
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
            "Contributing to dva-react-hook",
            "Our Development Process",
            "Pull Requests",
            "Contributor License Agreement (\"CLA\")",
            "Issues",
            "Coding Style",
            "License"
          ],
          "entries": [
            "Fork the repo and create your branch from `master`.",
            "If you've added code that should be tested, add tests.",
            "If you've changed APIs, update the documentation.",
            "Ensure the test suite passes.",
            "Make sure your code lints.",
            "If you haven't already, complete the Contributor License Agreement (\"CLA\")."
          ],
          "libs": [],
          "assets": [],
          "dirFiles": []
        }
      },
      {
        "name": "SpecialCheck",
        "label": "测试",
        "dir": "src/content/clinicEffective/components/SpecialCheck.js",
        "type": "自研组件",
        "file": "src/content/clinicEffective/components/SpecialCheck.js",
        "lines": 208,
        "fileCount": 1,
        "empty": "",
        "pattern": "chart",
        "patternLabel": "图表看板",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "react",
            "antd",
            "moment"
          ],
          "elements": [],
          "props": [],
          "state": [
            "loading",
            "nodata",
            "data",
            "date"
          ],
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
      "entries": [],
      "libs": [],
      "assets": []
    },
    "files": [],
    "confidence": 0,
    "aliases": [
      {
        "key": "sample-imaging-insights::CODE_OF_CONDUCT.md",
        "name": "CODE_OF_CONDUCT.md",
        "label": "CODE_OF_CONDUCT.md",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "sample-imaging-insights::CONTRIBUTING.md",
        "name": "CONTRIBUTING.md",
        "label": "CONTRIBUTING.md",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "sample-imaging-insights::components",
        "name": "components",
        "label": "components",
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
export const SAMPLEIMAGINGINSIGHTS_BY_PATTERN = SAMPLEIMAGINGINSIGHTS_DOMAINS.reduce((acc, d) => {
  const key = d.patternLabel || '通用页面'
  if (!acc[key]) acc[key] = []
  acc[key].push(d)
  return acc
}, {})

/** 查单个业务域（按 key） */
export function SAMPLEIMAGINGINSIGHTS_findDomain(key) {
  return SAMPLEIMAGINGINSIGHTS_DOMAINS.find((d) => d.key === key) || null
}

export default {
  project: SAMPLEIMAGINGINSIGHTS_PROJECT,
  domains: SAMPLEIMAGINGINSIGHTS_DOMAINS,
  byPattern: SAMPLEIMAGINGINSIGHTS_BY_PATTERN,
}
