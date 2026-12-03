/**
 * data/legacy/apm-audit.js · apm-audit 存量功能内容层
 * ===============================================================
 * 脱敏重实现自存量项目 apm-audit（React / Ant Design / PDF/Excel）。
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
export const APMAUDIT_PROJECT = {
  name: "apm-audit",
  slug: "apm-audit",
  stack: ["React","Ant Design","PDF/Excel"],
  source: "front-end",
  sourceLabel: "前端项目库",
  description: "demo",
  domainCount: 1,
  moduleCount: 6,
}

/** 业务域清单：每个域是一张能筛选、能增删改的表 */
export const APMAUDIT_DOMAINS = [
  {
    "key": "apm-audit::src/routes/login",
    "label": "源码档案",
    "name": "源码档案",
    "page": null,
    "modules": [
      {
        "name": "dashboard",
        "label": "仪表盘",
        "dir": "src/routes/dashboard",
        "type": "功能目录",
        "file": "src/routes/dashboard/index.js",
        "lines": 79,
        "fileCount": 1,
        "empty": "",
        "pattern": "dashboard",
        "patternLabel": "仪表盘",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "react",
            "antd",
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
              "file": "src/routes/dashboard/index.js",
              "lines": 79
            },
            {
              "file": "src/routes/dashboard/background pattern-down.png",
              "lines": 73
            },
            {
              "file": "src/routes/dashboard/background pattern-top.png",
              "lines": 43
            },
            {
              "file": "src/routes/dashboard/index.less",
              "lines": 35
            },
            {
              "file": "src/routes/dashboard/ic_excel_label_48.png",
              "lines": 6
            }
          ]
        }
      },
      {
        "name": "login",
        "label": "登录",
        "dir": "src/routes/login",
        "type": "功能目录",
        "file": "src/routes/login/index.js",
        "lines": 76,
        "fileCount": 1,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "react",
            "dva-react-hook",
            "antd"
          ],
          "elements": [],
          "props": [
            "history"
          ],
          "state": [
            "messages"
          ],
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
              "file": "src/routes/login/img/login-bg.jpg",
              "lines": 275
            },
            {
              "file": "src/routes/login/index.less",
              "lines": 209
            },
            {
              "file": "src/routes/login/index.js",
              "lines": 76
            }
          ]
        }
      },
      {
        "name": "module",
        "label": "module",
        "dir": "src/routes/module",
        "type": "功能目录",
        "file": "src/routes/module/index.js",
        "lines": 304,
        "fileCount": 1,
        "empty": "",
        "pattern": "detail",
        "patternLabel": "详情页",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "react",
            "@ant-design/icons",
            "antd",
            "moment",
            "dva-react-hook"
          ],
          "elements": [],
          "props": [],
          "state": [
            "color",
            "imgs",
            "title",
            "sum",
            "tenantEdition",
            "loadingGolbal"
          ],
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
              "file": "src/routes/module/index.js",
              "lines": 304
            },
            {
              "file": "src/routes/module/img/bg1.png",
              "lines": 285
            },
            {
              "file": "src/routes/module/img/bg3.png",
              "lines": 236
            },
            {
              "file": "src/routes/module/img/bg2.png",
              "lines": 205
            },
            {
              "file": "src/routes/module/index.less",
              "lines": 191
            },
            {
              "file": "src/routes/module/box.css",
              "lines": 27
            }
          ]
        }
      },
      {
        "name": "notfound",
        "label": "notfound",
        "dir": "src/routes/notfound",
        "type": "功能目录",
        "file": "src/routes/notfound/index.js",
        "lines": 10,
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
              "file": "src/routes/notfound/index.less",
              "lines": 15
            },
            {
              "file": "src/routes/notfound/index.js",
              "lines": 10
            }
          ]
        }
      },
      {
        "name": "home",
        "label": "首页 / 工作台",
        "dir": "src/routes/home",
        "type": "单页组件",
        "file": "src/routes/home.js",
        "lines": 18,
        "fileCount": 1,
        "empty": "",
        "pattern": "dashboard",
        "patternLabel": "仪表盘",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "default"
          ],
          "imports": [
            "react",
            "react-router-dom"
          ],
          "elements": [
            "Welcome",
            "Route"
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
        "name": "welcome",
        "label": "welcome",
        "dir": "src/routes/welcome",
        "type": "功能目录",
        "file": "src/routes/welcome/index.js",
        "lines": 49,
        "fileCount": 2,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "ClickBubble",
            "default"
          ],
          "imports": [
            "react",
            "react-router-dom",
            "animejs",
            "dva-react-hook"
          ],
          "elements": [],
          "props": [
            "history"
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
              "file": "src/routes/welcome/fun.js",
              "lines": 68
            },
            {
              "file": "src/routes/welcome/index.less",
              "lines": 52
            },
            {
              "file": "src/routes/welcome/index.js",
              "lines": 49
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
        "file": "src/routes/dashboard/index.js",
        "lines": 79
      },
      {
        "file": "src/routes/dashboard/background pattern-down.png",
        "lines": 73
      },
      {
        "file": "src/routes/dashboard/background pattern-top.png",
        "lines": 43
      },
      {
        "file": "src/routes/dashboard/index.less",
        "lines": 35
      },
      {
        "file": "src/routes/dashboard/ic_excel_label_48.png",
        "lines": 6
      },
      {
        "file": "src/routes/login/img/login-bg.jpg",
        "lines": 275
      },
      {
        "file": "src/routes/login/index.less",
        "lines": 209
      },
      {
        "file": "src/routes/login/index.js",
        "lines": 76
      },
      {
        "file": "src/routes/module/index.js",
        "lines": 304
      },
      {
        "file": "src/routes/module/img/bg1.png",
        "lines": 285
      },
      {
        "file": "src/routes/module/img/bg3.png",
        "lines": 236
      },
      {
        "file": "src/routes/module/img/bg2.png",
        "lines": 205
      },
      {
        "file": "src/routes/module/index.less",
        "lines": 191
      },
      {
        "file": "src/routes/module/box.css",
        "lines": 27
      },
      {
        "file": "src/routes/notfound/index.less",
        "lines": 15
      },
      {
        "file": "src/routes/notfound/index.js",
        "lines": 10
      },
      {
        "file": "src/routes/welcome/fun.js",
        "lines": 68
      },
      {
        "file": "src/routes/welcome/index.less",
        "lines": 52
      },
      {
        "file": "src/routes/welcome/index.js",
        "lines": 49
      }
    ],
    "confidence": 0,
    "aliases": [
      {
        "key": "apm-audit::src/routes/login",
        "name": "src/routes/login",
        "label": "login",
        "path": "/login",
        "dir": "src/routes/login",
        "modules": 1
      },
      {
        "key": "apm-audit::src/routes/module",
        "name": "src/routes/module",
        "label": "module",
        "path": "/module",
        "dir": "src/routes/module",
        "modules": 1
      },
      {
        "key": "apm-audit::src/routes/notfound",
        "name": "src/routes/notfound",
        "label": "notfound",
        "path": "/notfound",
        "dir": "src/routes/notfound",
        "modules": 1
      },
      {
        "key": "apm-audit::routes",
        "name": "routes",
        "label": "routes",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "apm-audit::src/routes/welcome",
        "name": "src/routes/welcome",
        "label": "welcome",
        "path": "/welcome",
        "dir": "src/routes/welcome",
        "modules": 1
      }
    ],
    "family": "archive",
    "familyLabel": "源码档案",
    "archive": true
  }
]

/** 按 UI 形态分组，便于页面分区展示 */
export const APMAUDIT_BY_PATTERN = APMAUDIT_DOMAINS.reduce((acc, d) => {
  const key = d.patternLabel || '通用页面'
  if (!acc[key]) acc[key] = []
  acc[key].push(d)
  return acc
}, {})

/** 查单个业务域（按 key） */
export function APMAUDIT_findDomain(key) {
  return APMAUDIT_DOMAINS.find((d) => d.key === key) || null
}

export default {
  project: APMAUDIT_PROJECT,
  domains: APMAUDIT_DOMAINS,
  byPattern: APMAUDIT_BY_PATTERN,
}
