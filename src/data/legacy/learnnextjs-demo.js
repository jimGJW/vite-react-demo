/**
 * data/legacy/learnnextjs-demo.js · learnnextjs-demo 存量功能内容层
 * ===============================================================
 * 脱敏重实现自存量项目 learnnextjs-demo（React）。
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
export const LEARNNEXTJSDEMO_PROJECT = {
  name: "learnnextjs-demo",
  slug: "learnnextjs-demo",
  stack: ["React"],
  source: "volks",
  sourceLabel: "Volks 素材库",
  description: "",
  domainCount: 1,
  moduleCount: 3,
}

/** 业务域清单：每个域是一张能筛选、能增删改的表 */
export const LEARNNEXTJSDEMO_DOMAINS = [
  {
    "key": "learnnextjs-demo::pages",
    "label": "pages",
    "name": "pages",
    "page": null,
    "modules": [
      {
        "name": "about",
        "label": "about",
        "dir": "pages/about",
        "type": "单页组件",
        "file": "pages/about.js",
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
          "elements": [
            "Layout"
          ],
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
        "name": "index",
        "label": "首页 / 工作台",
        "dir": "pages/index",
        "type": "单页组件",
        "file": "pages/index.js",
        "lines": 45,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Index",
            "default"
          ],
          "imports": [
            "next",
            "node-fetch"
          ],
          "elements": [
            "Header",
            "Head",
            "Link"
          ],
          "props": [
            "userAgent",
            "stars"
          ],
          "state": [],
          "apis": [
            "fetch"
          ],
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
        "name": "learn",
        "label": "learn",
        "dir": "pages/learn",
        "type": "单页组件",
        "file": "pages/learn.js",
        "lines": 27,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "default"
          ],
          "imports": [
            "next"
          ],
          "elements": [
            "Header",
            "Link"
          ],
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
    "patternLabel": "通用页面",
    "columns": [],
    "fields": [],
    "filters": [],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [],
    "profile": {
      "exports": [
        "Index",
        "default"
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
      "props": [
        "userAgent",
        "stars"
      ],
      "state": [],
      "apis": [
        "fetch"
      ],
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
    "archive": true
  }
]

/** 按 UI 形态分组，便于页面分区展示 */
export const LEARNNEXTJSDEMO_BY_PATTERN = LEARNNEXTJSDEMO_DOMAINS.reduce((acc, d) => {
  const key = d.patternLabel || '通用页面'
  if (!acc[key]) acc[key] = []
  acc[key].push(d)
  return acc
}, {})

/** 查单个业务域（按 key） */
export function LEARNNEXTJSDEMO_findDomain(key) {
  return LEARNNEXTJSDEMO_DOMAINS.find((d) => d.key === key) || null
}

export default {
  project: LEARNNEXTJSDEMO_PROJECT,
  domains: LEARNNEXTJSDEMO_DOMAINS,
  byPattern: LEARNNEXTJSDEMO_BY_PATTERN,
}
