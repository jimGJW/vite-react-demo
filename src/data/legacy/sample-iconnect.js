/**
 * data/legacy/sample-iconnect.js · sample-iconnect 存量功能内容层
 * ===============================================================
 * 脱敏重实现自存量项目 sample-iconnect（React / Ant Design / Webpack）。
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
export const SAMPLEICONNECT_PROJECT = {
  name: "sample-iconnect",
  slug: "sample-iconnect",
  stack: ["React","Ant Design","Webpack"],
  source: "front-end",
  sourceLabel: "前端项目库",
  description: "iconnect repo is for 400 page, develop on react framework.",
  domainCount: 2,
  moduleCount: 4,
}

/** 业务域清单：每个域是一张能筛选、能增删改的表 */
export const SAMPLEICONNECT_DOMAINS = [
  {
    "key": "sample-iconnect::src/views/iconnect",
    "label": "Iconnect",
    "name": "src/views/iconnect",
    "page": {
      "path": "/",
      "rawPath": "/",
      "name": "Iconnect",
      "kind": "other",
      "dir": "src/views/iconnect",
      "from": "route",
      "content": null
    },
    "modules": [
      {
        "name": "iconnect",
        "label": "iconnect",
        "dir": "src/views/iconnect",
        "type": "功能目录",
        "file": "src/views/iconnect/constants.js",
        "lines": 200,
        "fileCount": 7,
        "empty": "",
        "pattern": "settings",
        "patternLabel": "设置配置",
        "confidence": 0.1,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Iconnect",
            "default"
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
            "recorder-core"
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
          "props": [
            "match",
            "history"
          ],
          "state": [
            "loading",
            "success",
            "historyUrl",
            "systemIds",
            "assetUid",
            "recordingStatus",
            "asset",
            "showContactTime",
            "params",
            "recordingstate",
            "faultDescription",
            "assetStaff",
            "codeImg",
            "problemsDesc",
            "problem",
            "contactTime",
            "problemDesc",
            "showSelect",
            "showPop"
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
              "file": "src/views/iconnect/problem/Audio.jsx",
              "lines": 597
            },
            {
              "file": "src/views/iconnect/Iconnect.jsx",
              "lines": 581
            },
            {
              "file": "src/views/iconnect/VoiceRepair.jsx",
              "lines": 354
            },
            {
              "file": "src/views/iconnect/Oneclick.jsx",
              "lines": 314
            },
            {
              "file": "src/views/iconnect/Iconnect.module.less",
              "lines": 235
            },
            {
              "file": "src/views/iconnect/VoiceRepair.less",
              "lines": 205
            },
            {
              "file": "src/views/iconnect/constants.js",
              "lines": 200
            },
            {
              "file": "src/views/iconnect/problem/Problem.jsx",
              "lines": 194
            },
            {
              "file": "src/views/iconnect/Oneclick.less",
              "lines": 193
            },
            {
              "file": "src/views/iconnect/systemCode/SystemCode.jsx",
              "lines": 165
            },
            {
              "file": "src/views/iconnect/QrScanner.jsx",
              "lines": 132
            },
            {
              "file": "src/views/iconnect/lcsForm/LcsForm.jsx",
              "lines": 125
            },
            {
              "file": "src/views/iconnect/userManual/UserManual.jsx",
              "lines": 102
            },
            {
              "file": "src/views/iconnect/systemCode/SystemCode.module.less",
              "lines": 83
            },
            {
              "file": "src/views/iconnect/problem/Problem.module.less",
              "lines": 67
            },
            {
              "file": "src/views/iconnect/radioGroup/RadioGroup.jsx",
              "lines": 45
            },
            {
              "file": "src/views/iconnect/contactInfo/ContactInfo.jsx",
              "lines": 33
            },
            {
              "file": "src/views/iconnect/Notification.jsx",
              "lines": 32
            },
            {
              "file": "src/views/iconnect/radioGroup/RadioGroup.module.less",
              "lines": 30
            },
            {
              "file": "src/views/iconnect/router.js",
              "lines": 25
            },
            {
              "file": "src/views/iconnect/userManual/UserManual.module.less",
              "lines": 25
            },
            {
              "file": "src/views/iconnect/IframeDrawer.jsx",
              "lines": 13
            }
          ]
        }
      }
    ],
    "pattern": "settings",
    "patternLabel": "设置配置",
    "columns": [],
    "fields": [],
    "filters": [],
    "actions": [],
    "options": [],
    "metrics": [
      {
        "label": "能"
      },
      {
        "label": "不能"
      },
      {
        "label": "不确定"
      },
      {
        "label": "是"
      },
      {
        "label": "否"
      },
      {
        "label": "本人"
      }
    ],
    "rows": [],
    "profile": {
      "exports": [
        "Iconnect",
        "default"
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
        "recorder-core"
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
      "props": [
        "match",
        "history"
      ],
      "state": [
        "loading",
        "success",
        "historyUrl",
        "systemIds",
        "assetUid",
        "recordingStatus",
        "asset",
        "showContactTime",
        "params",
        "recordingstate",
        "faultDescription",
        "assetStaff",
        "codeImg",
        "problemsDesc",
        "problem",
        "contactTime",
        "problemDesc",
        "showSelect",
        "showPop"
      ],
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
        "file": "src/views/iconnect/problem/Audio.jsx",
        "lines": 597
      },
      {
        "file": "src/views/iconnect/Iconnect.jsx",
        "lines": 581
      },
      {
        "file": "src/views/iconnect/VoiceRepair.jsx",
        "lines": 354
      },
      {
        "file": "src/views/iconnect/Oneclick.jsx",
        "lines": 314
      },
      {
        "file": "src/views/iconnect/Iconnect.module.less",
        "lines": 235
      },
      {
        "file": "src/views/iconnect/VoiceRepair.less",
        "lines": 205
      },
      {
        "file": "src/views/iconnect/constants.js",
        "lines": 200
      },
      {
        "file": "src/views/iconnect/problem/Problem.jsx",
        "lines": 194
      },
      {
        "file": "src/views/iconnect/Oneclick.less",
        "lines": 193
      },
      {
        "file": "src/views/iconnect/systemCode/SystemCode.jsx",
        "lines": 165
      },
      {
        "file": "src/views/iconnect/QrScanner.jsx",
        "lines": 132
      },
      {
        "file": "src/views/iconnect/lcsForm/LcsForm.jsx",
        "lines": 125
      },
      {
        "file": "src/views/iconnect/userManual/UserManual.jsx",
        "lines": 102
      },
      {
        "file": "src/views/iconnect/systemCode/SystemCode.module.less",
        "lines": 83
      },
      {
        "file": "src/views/iconnect/problem/Problem.module.less",
        "lines": 67
      },
      {
        "file": "src/views/iconnect/radioGroup/RadioGroup.jsx",
        "lines": 45
      },
      {
        "file": "src/views/iconnect/contactInfo/ContactInfo.jsx",
        "lines": 33
      },
      {
        "file": "src/views/iconnect/Notification.jsx",
        "lines": 32
      },
      {
        "file": "src/views/iconnect/radioGroup/RadioGroup.module.less",
        "lines": 30
      },
      {
        "file": "src/views/iconnect/router.js",
        "lines": 25
      },
      {
        "file": "src/views/iconnect/userManual/UserManual.module.less",
        "lines": 25
      },
      {
        "file": "src/views/iconnect/IframeDrawer.jsx",
        "lines": 13
      }
    ],
    "confidence": 0.1
  },
  {
    "key": "sample-iconnect::scripts",
    "label": "scripts",
    "name": "scripts",
    "page": null,
    "modules": [
      {
        "name": "build.js",
        "label": "build",
        "dir": "scripts/build.js",
        "type": "脚本",
        "file": "scripts/build.js",
        "lines": 212,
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
        "lines": 167,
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
        "lines": 54,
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
      "imports": [
        "path",
        "react-dev-utils",
        "fs-extra",
        "webpack",
        "fs",
        "webpack-dev-server",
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
      "assets": []
    },
    "files": [],
    "confidence": 0,
    "archive": true
  }
]

/** 按 UI 形态分组，便于页面分区展示 */
export const SAMPLEICONNECT_BY_PATTERN = SAMPLEICONNECT_DOMAINS.reduce((acc, d) => {
  const key = d.patternLabel || '通用页面'
  if (!acc[key]) acc[key] = []
  acc[key].push(d)
  return acc
}, {})

/** 查单个业务域（按 key） */
export function SAMPLEICONNECT_findDomain(key) {
  return SAMPLEICONNECT_DOMAINS.find((d) => d.key === key) || null
}

export default {
  project: SAMPLEICONNECT_PROJECT,
  domains: SAMPLEICONNECT_DOMAINS,
  byPattern: SAMPLEICONNECT_BY_PATTERN,
}
