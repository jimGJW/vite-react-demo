/**
 * data/legacy/sample-quora.js · sample-quora 存量功能内容层
 * ===============================================================
 * 脱敏重实现自存量项目 sample-quora（React / Ant Design / Webpack / ECharts）。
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
export const SAMPLEQUORA_PROJECT = {
  name: "sample-quora",
  slug: "sample-quora",
  stack: ["React","Ant Design","Webpack","ECharts"],
  source: "front-end",
  sourceLabel: "前端项目库",
  description: "",
  domainCount: 2,
  moduleCount: 11,
}

/** 业务域清单：每个域是一张能筛选、能增删改的表 */
export const SAMPLEQUORA_DOMAINS = [
  {
    "key": "sample-quora::src/views/hotQuestionManage",
    "label": "HotQuestionManage",
    "name": "src/views/hotQuestionManage",
    "page": {
      "path": "/hotQuestionManage",
      "rawPath": "/hotQuestionManage",
      "name": "HotQuestionManage",
      "kind": "list",
      "dir": "src/views/hotQuestionManage",
      "from": "route",
      "content": null
    },
    "modules": [
      {
        "name": "hotQuestionManage",
        "label": "hotQuestionManage",
        "dir": "src/views/hotQuestionManage",
        "type": "功能目录",
        "file": "src/views/hotQuestionManage/index.js",
        "lines": 355,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 2,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "react",
            "react-router-dom",
            "react-redux",
            "antd",
            "moment"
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
              "file": "src/views/hotQuestionManage/index.js",
              "lines": 355
            },
            {
              "file": "src/views/hotQuestionManage/index.scss",
              "lines": 55
            }
          ]
        }
      }
    ],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "content",
        "label": "问题"
      },
      {
        "key": "modality",
        "label": "适用科室"
      }
    ],
    "fields": [
      {
        "key": "content",
        "label": "问题",
        "type": "input"
      },
      {
        "key": "modality",
        "label": "适用科室",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "content",
        "label": "问题",
        "type": "input"
      },
      {
        "key": "modality",
        "label": "适用科室",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "sample-quora::src/views/hotQuestionManage#0",
        "content": "问题-99",
        "modality": "示例分中心"
      },
      {
        "__id": "sample-quora::src/views/hotQuestionManage#1",
        "content": "问题-64",
        "modality": "示例区域中心"
      },
      {
        "__id": "sample-quora::src/views/hotQuestionManage#2",
        "content": "问题-77",
        "modality": "示例中心"
      },
      {
        "__id": "sample-quora::src/views/hotQuestionManage#3",
        "content": "问题-44",
        "modality": "示例分中心"
      },
      {
        "__id": "sample-quora::src/views/hotQuestionManage#4",
        "content": "问题-91",
        "modality": "示例区域中心"
      },
      {
        "__id": "sample-quora::src/views/hotQuestionManage#5",
        "content": "问题-54",
        "modality": "示例中心"
      },
      {
        "__id": "sample-quora::src/views/hotQuestionManage#6",
        "content": "问题-31",
        "modality": "示例分中心"
      },
      {
        "__id": "sample-quora::src/views/hotQuestionManage#7",
        "content": "问题-74",
        "modality": "示例分中心"
      }
    ],
    "profile": {
      "exports": [],
      "imports": [
        "react",
        "react-router-dom",
        "react-redux",
        "antd",
        "moment"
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
      "assets": []
    },
    "files": [
      {
        "file": "src/views/hotQuestionManage/index.js",
        "lines": 355
      },
      {
        "file": "src/views/hotQuestionManage/index.scss",
        "lines": 55
      }
    ],
    "confidence": 0.35
  },
  {
    "key": "sample-quora::src/views/auth",
    "label": "源码档案",
    "name": "源码档案",
    "page": null,
    "modules": [
      {
        "name": "build.js",
        "label": "build",
        "dir": "scripts/build.js",
        "type": "脚本",
        "file": "scripts/build.js",
        "lines": 192,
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
            "path",
            "react-dev-utils",
            "fs-extra",
            "webpack"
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
      },
      {
        "name": "start.js",
        "label": "start",
        "dir": "scripts/start.js",
        "type": "脚本",
        "file": "scripts/start.js",
        "lines": 146,
        "fileCount": 1,
        "empty": "",
        "pattern": "settings",
        "patternLabel": "设置配置",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "fs",
            "react-dev-utils",
            "webpack",
            "webpack-dev-server"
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
      },
      {
        "name": "test.js",
        "label": "测试",
        "dir": "scripts/test.js",
        "type": "脚本",
        "file": "scripts/test.js",
        "lines": 53,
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
            "jest",
            "child_process"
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
      },
      {
        "name": "FullScreen",
        "label": "FullScreen",
        "dir": "src/components/FullScreen.js",
        "type": "自研组件",
        "file": "src/components/FullScreen.js",
        "lines": 67,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "FullScreen",
            "default"
          ],
          "imports": [
            "react",
            "antd"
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
      },
      {
        "name": "NoData",
        "label": "NoData",
        "dir": "src/components/NoData.js",
        "type": "自研组件",
        "file": "src/components/NoData.js",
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
          "props": [
            "text"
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
          "dirFiles": []
        }
      },
      {
        "name": "auth",
        "label": "auth",
        "dir": "src/views/auth",
        "type": "功能目录",
        "file": "src/views/auth/AuthRouter.js",
        "lines": 16,
        "fileCount": 1,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "default"
          ],
          "imports": [
            "react",
            "react-router",
            "react-router-dom"
          ],
          "elements": [
            "Route",
            "Component",
            "Redirect"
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
          "dirFiles": [
            {
              "file": "src/views/auth/AuthRouter.js",
              "lines": 16
            }
          ]
        }
      },
      {
        "name": "cloudExpert",
        "label": "cloudExpert",
        "dir": "src/views/cloudExpert",
        "type": "功能目录",
        "file": "src/views/cloudExpert/index.js",
        "lines": 103,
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
            "antd",
            "react-router-dom"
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
              "file": "src/views/cloudExpert/index.js",
              "lines": 103
            }
          ]
        }
      },
      {
        "name": "error",
        "label": "error",
        "dir": "src/views/error",
        "type": "功能目录",
        "file": "src/views/error/Error404.js",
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
            "react",
            "antd",
            "react-router-dom"
          ],
          "elements": [
            "Row",
            "Col"
          ],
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
              "file": "src/views/error/Error404.js",
              "lines": 27
            }
          ]
        }
      },
      {
        "name": "hotQuestionPublish",
        "label": "hotQuestionPublish",
        "dir": "src/views/hotQuestionPublish",
        "type": "功能目录",
        "file": "src/views/hotQuestionPublish/index.js",
        "lines": 452,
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
            "react-router-dom",
            "antd",
            "moment"
          ],
          "elements": [],
          "props": [
            "form"
          ],
          "state": [
            "deviceTypeList",
            "questionTypeList",
            "question",
            "deviceType",
            "model",
            "deviceNumber",
            "questionType",
            "link",
            "loading",
            "uploadingImg",
            "previewVisible",
            "previewImage",
            "images",
            "imageList",
            "uploading",
            "files",
            "attachmentList",
            "answer"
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
              "file": "src/views/hotQuestionPublish/index.js",
              "lines": 452
            },
            {
              "file": "src/views/hotQuestionPublish/index.scss",
              "lines": 44
            }
          ]
        }
      },
      {
        "name": "Login",
        "label": "登录",
        "dir": "src/views/Login",
        "type": "单页组件",
        "file": "src/views/Login.js",
        "lines": 151,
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
            "react-particles-js",
            "antd",
            "react-redux"
          ],
          "elements": [],
          "props": [
            "form",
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
    "files": [
      {
        "file": "src/views/auth/AuthRouter.js",
        "lines": 16
      },
      {
        "file": "src/views/cloudExpert/index.js",
        "lines": 103
      },
      {
        "file": "src/views/error/Error404.js",
        "lines": 27
      },
      {
        "file": "src/views/hotQuestionPublish/index.js",
        "lines": 452
      },
      {
        "file": "src/views/hotQuestionPublish/index.scss",
        "lines": 44
      }
    ],
    "confidence": 0,
    "aliases": [
      {
        "key": "sample-quora::components",
        "name": "components",
        "label": "components",
        "path": "",
        "dir": "",
        "modules": 2
      },
      {
        "key": "sample-quora::src/views/auth",
        "name": "src/views/auth",
        "label": "auth",
        "path": "/auth",
        "dir": "src/views/auth",
        "modules": 1
      },
      {
        "key": "sample-quora::src/views/cloudExpert",
        "name": "src/views/cloudExpert",
        "label": "CloudExpert",
        "path": "/cloudExpert",
        "dir": "src/views/cloudExpert",
        "modules": 1
      },
      {
        "key": "sample-quora::src/views/error",
        "name": "src/views/error",
        "label": "Error404",
        "path": "/error/404",
        "dir": "src/views/error",
        "modules": 1
      },
      {
        "key": "sample-quora::src/views/hotQuestionPublish",
        "name": "src/views/hotQuestionPublish",
        "label": "HotQuestionPublish",
        "path": "/hotQuestionPublish",
        "dir": "src/views/hotQuestionPublish",
        "modules": 1
      },
      {
        "key": "sample-quora::views",
        "name": "views",
        "label": "views",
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
export const SAMPLEQUORA_BY_PATTERN = SAMPLEQUORA_DOMAINS.reduce((acc, d) => {
  const key = d.patternLabel || '通用页面'
  if (!acc[key]) acc[key] = []
  acc[key].push(d)
  return acc
}, {})

/** 查单个业务域（按 key） */
export function SAMPLEQUORA_findDomain(key) {
  return SAMPLEQUORA_DOMAINS.find((d) => d.key === key) || null
}

export default {
  project: SAMPLEQUORA_PROJECT,
  domains: SAMPLEQUORA_DOMAINS,
  byPattern: SAMPLEQUORA_BY_PATTERN,
}
