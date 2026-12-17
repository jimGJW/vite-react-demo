/**
 * data/legacy/sample-news.js · sample-news 存量功能内容层
 * ===============================================================
 * 脱敏重实现自存量项目 sample-news（React / Ant Design）。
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
export const SAMPLENEWS_PROJECT = {
  name: "sample-news",
  slug: "sample-news",
  stack: ["React","Ant Design"],
  source: "front-end",
  sourceLabel: "前端项目库",
  description: "for sample news",
  domainCount: 1,
  moduleCount: 6,
}

/** 业务域清单：每个域是一张能筛选、能增删改的表 */
export const SAMPLENEWS_DOMAINS = [
  {
    "key": "sample-news::src/routes/content",
    "label": "源码档案",
    "name": "源码档案",
    "page": null,
    "modules": [
      {
        "name": "full",
        "label": "full",
        "dir": "src/routes/full",
        "type": "单页组件",
        "file": "src/routes/full.js",
        "lines": 28,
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
            "react"
          ],
          "elements": [
            "PageNotFound"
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
        "name": "home",
        "label": "首页 / 工作台",
        "dir": "src/routes/home",
        "type": "单页组件",
        "file": "src/routes/home.js",
        "lines": 62,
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
            "react",
            "dva-react-hook"
          ],
          "elements": [
            "Head",
            "Content"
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
        "name": "page",
        "label": "page",
        "dir": "src/routes/page",
        "type": "单页组件",
        "file": "src/routes/page.js",
        "lines": 36,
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
            "react"
          ],
          "elements": [
            "PageNotFound"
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
        "name": "content",
        "label": "content",
        "dir": "src/routes/content",
        "type": "功能目录",
        "file": "src/routes/content/index.js",
        "lines": 89,
        "fileCount": 6,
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
            "react",
            "react-router-dom",
            "dva-react-hook"
          ],
          "elements": [
            "Sharing",
            "OfficeAccount",
            "List",
            "ToolBar",
            "Carsoul"
          ],
          "props": [
            "homedom",
            "path"
          ],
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
              "file": "src/routes/content/index.js",
              "lines": 89
            },
            {
              "file": "src/routes/content/bg.png",
              "lines": 76
            },
            {
              "file": "src/routes/content/info/index.less",
              "lines": 44
            },
            {
              "file": "src/routes/content/index.less",
              "lines": 33
            },
            {
              "file": "src/routes/content/toolbar/qrcode.svg",
              "lines": 32
            },
            {
              "file": "src/routes/content/toolbar/index.less",
              "lines": 24
            },
            {
              "file": "src/routes/content/action/index.js",
              "lines": 23
            },
            {
              "file": "src/routes/content/info/index.js",
              "lines": 22
            },
            {
              "file": "src/routes/content/action/index.less",
              "lines": 20
            },
            {
              "file": "src/routes/content/toolbar/index.js",
              "lines": 20
            },
            {
              "file": "src/routes/content/toolbar/sharing.svg",
              "lines": 20
            },
            {
              "file": "src/routes/content/tabs.js",
              "lines": 16
            },
            {
              "file": "src/routes/content/notfound/index.less",
              "lines": 15
            },
            {
              "file": "src/routes/content/toolbar/subscribe.svg",
              "lines": 15
            },
            {
              "file": "src/routes/content/notfound/index.js",
              "lines": 9
            }
          ]
        }
      },
      {
        "name": "footer",
        "label": "footer",
        "dir": "src/routes/footer",
        "type": "功能目录",
        "file": "src/routes/footer/index.js",
        "lines": 6,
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
            "react"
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
          "dirFiles": [
            {
              "file": "src/routes/footer/index.js",
              "lines": 6
            },
            {
              "file": "src/routes/footer/index.less",
              "lines": 4
            }
          ]
        }
      },
      {
        "name": "head",
        "label": "head",
        "dir": "src/routes/head",
        "type": "功能目录",
        "file": "src/routes/head/index.js",
        "lines": 21,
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
            "react",
            "dva-react-hook"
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
          "dirFiles": [
            {
              "file": "src/routes/head/index.less",
              "lines": 23
            },
            {
              "file": "src/routes/head/index.js",
              "lines": 21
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
        "file": "src/routes/content/index.js",
        "lines": 89
      },
      {
        "file": "src/routes/content/bg.png",
        "lines": 76
      },
      {
        "file": "src/routes/content/info/index.less",
        "lines": 44
      },
      {
        "file": "src/routes/content/index.less",
        "lines": 33
      },
      {
        "file": "src/routes/content/toolbar/qrcode.svg",
        "lines": 32
      },
      {
        "file": "src/routes/content/toolbar/index.less",
        "lines": 24
      },
      {
        "file": "src/routes/content/action/index.js",
        "lines": 23
      },
      {
        "file": "src/routes/content/info/index.js",
        "lines": 22
      },
      {
        "file": "src/routes/content/action/index.less",
        "lines": 20
      },
      {
        "file": "src/routes/content/toolbar/index.js",
        "lines": 20
      },
      {
        "file": "src/routes/content/toolbar/sharing.svg",
        "lines": 20
      },
      {
        "file": "src/routes/content/tabs.js",
        "lines": 16
      },
      {
        "file": "src/routes/content/notfound/index.less",
        "lines": 15
      },
      {
        "file": "src/routes/content/toolbar/subscribe.svg",
        "lines": 15
      },
      {
        "file": "src/routes/content/notfound/index.js",
        "lines": 9
      },
      {
        "file": "src/routes/footer/index.js",
        "lines": 6
      },
      {
        "file": "src/routes/footer/index.less",
        "lines": 4
      },
      {
        "file": "src/routes/head/index.less",
        "lines": 23
      },
      {
        "file": "src/routes/head/index.js",
        "lines": 21
      }
    ],
    "confidence": 0,
    "aliases": [
      {
        "key": "sample-news::src/routes/content",
        "name": "src/routes/content",
        "label": "content",
        "path": "/content",
        "dir": "src/routes/content",
        "modules": 1
      },
      {
        "key": "sample-news::src/routes/footer",
        "name": "src/routes/footer",
        "label": "footer",
        "path": "/footer",
        "dir": "src/routes/footer",
        "modules": 1
      },
      {
        "key": "sample-news::src/routes/head",
        "name": "src/routes/head",
        "label": "head",
        "path": "/head",
        "dir": "src/routes/head",
        "modules": 1
      }
    ],
    "family": "archive",
    "familyLabel": "源码档案",
    "archive": true
  }
]

/** 按 UI 形态分组，便于页面分区展示 */
export const SAMPLENEWS_BY_PATTERN = SAMPLENEWS_DOMAINS.reduce((acc, d) => {
  const key = d.patternLabel || '通用页面'
  if (!acc[key]) acc[key] = []
  acc[key].push(d)
  return acc
}, {})

/** 查单个业务域（按 key） */
export function SAMPLENEWS_findDomain(key) {
  return SAMPLENEWS_DOMAINS.find((d) => d.key === key) || null
}

export default {
  project: SAMPLENEWS_PROJECT,
  domains: SAMPLENEWS_DOMAINS,
  byPattern: SAMPLENEWS_BY_PATTERN,
}
