/**
 * data/legacy/sample-pdf.js · sample-pdf 存量功能内容层
 * ===============================================================
 * 脱敏重实现自存量项目 sample-pdf（JavaScript）。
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
export const SAMPLEPDF_PROJECT = {
  name: "sample-pdf",
  slug: "sample-pdf",
  stack: ["JavaScript"],
  source: "front-end",
  sourceLabel: "前端项目库",
  description: "Mozilla的开源PDF预览下载打印组件",
  domainCount: 1,
  moduleCount: 3,
}

/** 业务域清单：每个域是一张能筛选、能增删改的表 */
export const SAMPLEPDF_DOMAINS = [
  {
    "key": "sample-pdf::web",
    "label": "web",
    "name": "web",
    "page": null,
    "modules": [
      {
        "name": "debugger",
        "label": "debugger",
        "dir": "web/debugger",
        "type": "单页组件",
        "file": "web/debugger.js",
        "lines": 625,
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
          "sections": [],
          "entries": [],
          "libs": [],
          "assets": [],
          "dirFiles": []
        }
      },
      {
        "name": "util",
        "label": "工具函数",
        "dir": "web/util",
        "type": "单页组件",
        "file": "web/util.js",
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
          "sections": [],
          "entries": [],
          "libs": [],
          "assets": [],
          "dirFiles": []
        }
      },
      {
        "name": "viewer",
        "label": "viewer",
        "dir": "web/viewer",
        "type": "单页组件",
        "file": "web/viewer.html",
        "lines": 406,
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
          ],
          "dirFiles": []
        }
      }
    ],
    "pattern": "unknown",
    "patternLabel": "通用页面",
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
    "files": [],
    "confidence": 0,
    "archive": true
  }
]

/** 按 UI 形态分组，便于页面分区展示 */
export const SAMPLEPDF_BY_PATTERN = SAMPLEPDF_DOMAINS.reduce((acc, d) => {
  const key = d.patternLabel || '通用页面'
  if (!acc[key]) acc[key] = []
  acc[key].push(d)
  return acc
}, {})

/** 查单个业务域（按 key） */
export function SAMPLEPDF_findDomain(key) {
  return SAMPLEPDF_DOMAINS.find((d) => d.key === key) || null
}

export default {
  project: SAMPLEPDF_PROJECT,
  domains: SAMPLEPDF_DOMAINS,
  byPattern: SAMPLEPDF_BY_PATTERN,
}
