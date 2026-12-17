/**
 * data/legacy/sample-ole.js · sample-ole 存量功能内容层
 * ===============================================================
 * 脱敏重实现自存量项目 sample-ole（React / Ant Design）。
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
export const SAMPLEOLE_PROJECT = {
  name: "sample-ole",
  slug: "sample-ole",
  stack: ["React","Ant Design"],
  source: "front-end",
  sourceLabel: "前端项目库",
  description: "面向业务方",
  domainCount: 4,
  moduleCount: 9,
}

/** 业务域清单：每个域是一张能筛选、能增删改的表 */
export const SAMPLEOLE_DOMAINS = [
  {
    "key": "sample-ole::src/routes/add",
    "label": "add",
    "name": "src/routes/add",
    "page": {
      "path": "/add",
      "rawPath": "/add",
      "name": "add",
      "kind": "other",
      "dir": "src/routes/add",
      "from": "dir",
      "content": {
        "labels": [],
        "stateKeys": [],
        "actions": [],
        "enums": [],
        "actionFns": [],
        "components": [
          {
            "name": "style",
            "from": "./index.less"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "add",
        "label": "add",
        "dir": "src/routes/add",
        "type": "功能目录",
        "file": "src/routes/add/index.js",
        "lines": 247,
        "fileCount": 2,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 2,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "getItem",
            "sendMsg"
          ],
          "imports": [
            "react",
            "react-dom",
            "animejs",
            "dva-react-hook",
            "antd"
          ],
          "elements": [
            "Loading"
          ],
          "props": [
            "uid"
          ],
          "state": [
            "items",
            "state"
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
              "file": "src/routes/add/index.less",
              "lines": 271
            },
            {
              "file": "src/routes/add/index.js",
              "lines": 247
            },
            {
              "file": "src/routes/add/search.js",
              "lines": 18
            }
          ]
        }
      }
    ],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "name",
        "label": "Name"
      },
      {
        "key": "telephone",
        "label": "Tel"
      }
    ],
    "fields": [
      {
        "key": "name",
        "label": "Name",
        "type": "input"
      },
      {
        "key": "telephone",
        "label": "Tel",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "name",
        "label": "Name",
        "type": "input"
      },
      {
        "key": "telephone",
        "label": "Tel",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "sample-ole::src/routes/add#0",
        "name": "示例用户 C",
        "telephone": "Tel-91"
      },
      {
        "__id": "sample-ole::src/routes/add#1",
        "name": "示例用户 B",
        "telephone": "Tel-72"
      },
      {
        "__id": "sample-ole::src/routes/add#2",
        "name": "示例用户 C",
        "telephone": "Tel-29"
      },
      {
        "__id": "sample-ole::src/routes/add#3",
        "name": "示例用户 C",
        "telephone": "Tel-82"
      },
      {
        "__id": "sample-ole::src/routes/add#4",
        "name": "示例用户 A",
        "telephone": "Tel-53"
      },
      {
        "__id": "sample-ole::src/routes/add#5",
        "name": "示例用户 C",
        "telephone": "Tel-78"
      },
      {
        "__id": "sample-ole::src/routes/add#6",
        "name": "示例用户 B",
        "telephone": "Tel-13"
      },
      {
        "__id": "sample-ole::src/routes/add#7",
        "name": "示例用户 A",
        "telephone": "Tel-38"
      }
    ],
    "profile": {
      "exports": [
        "getItem",
        "sendMsg"
      ],
      "imports": [
        "react",
        "react-dom",
        "animejs",
        "dva-react-hook",
        "antd"
      ],
      "elements": [
        "Loading"
      ],
      "props": [
        "uid"
      ],
      "state": [
        "items",
        "state"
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
        "file": "src/routes/add/index.less",
        "lines": 271
      },
      {
        "file": "src/routes/add/index.js",
        "lines": 247
      },
      {
        "file": "src/routes/add/search.js",
        "lines": 18
      }
    ],
    "confidence": 0.35
  },
  {
    "key": "sample-ole::src/routes/resend",
    "label": "resend",
    "name": "src/routes/resend",
    "page": {
      "path": "/resend",
      "rawPath": "/resend",
      "name": "resend",
      "kind": "other",
      "dir": "src/routes/resend",
      "from": "dir",
      "content": {
        "labels": [],
        "stateKeys": [],
        "actions": [],
        "enums": [],
        "actionFns": [],
        "components": [
          {
            "name": "style",
            "from": "./index.less"
          },
          {
            "name": "Multi",
            "from": "./multi"
          },
          {
            "name": "Single",
            "from": "./single"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "resend",
        "label": "resend",
        "dir": "src/routes/resend",
        "type": "功能目录",
        "file": "src/routes/resend/multi/index.js",
        "lines": 808,
        "fileCount": 6,
        "empty": "",
        "pattern": "dashboard",
        "patternLabel": "仪表盘",
        "confidence": 0.65,
        "columnCount": 2,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "addedCategory",
            "getItem",
            "pushMessage",
            "queryCust",
            "tracking",
            "search",
            "getOleRule",
            "multisearch",
            "multimsgpush",
            "resend"
          ],
          "imports": [
            "react",
            "dva-react-hook",
            "antd",
            "uuid",
            "react-color",
            "react-dom",
            "animejs"
          ],
          "elements": [
            "Loading"
          ],
          "props": [
            "setPushBtn",
            "pushBtn",
            "setCharNum",
            "charNum",
            "items",
            "insertLoading",
            "removeLoading",
            "setMsg",
            "btnhidden",
            "setBtnH",
            "loading",
            "sysParams",
            "setSysParams",
            "setItems",
            "rule",
            "ruleList",
            "deviceItems",
            "model",
            "uid"
          ],
          "state": [
            "rocket",
            "params",
            "colorShow",
            "ruleList",
            "rule",
            "pushBtn",
            "loading",
            "btnhidden",
            "msg",
            "items",
            "charNum",
            "linkurl",
            "create",
            "state"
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
              "file": "src/routes/resend/multi/index.js",
              "lines": 808
            },
            {
              "file": "src/routes/resend/single/index.js",
              "lines": 659
            },
            {
              "file": "src/routes/resend/index.js",
              "lines": 334
            },
            {
              "file": "src/routes/resend/multi/index.less",
              "lines": 287
            },
            {
              "file": "src/routes/resend/index.less",
              "lines": 239
            },
            {
              "file": "src/routes/resend/single/index.less",
              "lines": 230
            },
            {
              "file": "src/routes/resend/specialRule.js",
              "lines": 66
            },
            {
              "file": "src/routes/resend/model/index.js",
              "lines": 57
            },
            {
              "file": "src/routes/resend/model/service.js",
              "lines": 50
            }
          ]
        }
      }
    ],
    "pattern": "dashboard",
    "patternLabel": "仪表盘",
    "columns": [
      {
        "key": "name",
        "label": "Name"
      },
      {
        "key": "telephone",
        "label": "Tel"
      }
    ],
    "fields": [
      {
        "key": "name",
        "label": "Name",
        "type": "input"
      },
      {
        "key": "telephone",
        "label": "Tel",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "name",
        "label": "Name",
        "type": "input"
      },
      {
        "key": "telephone",
        "label": "Tel",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "sample-ole::src/routes/resend#0",
        "name": "示例用户 C",
        "telephone": "Tel-97"
      },
      {
        "__id": "sample-ole::src/routes/resend#1",
        "name": "示例用户 C",
        "telephone": "Tel-26"
      },
      {
        "__id": "sample-ole::src/routes/resend#2",
        "name": "示例用户 C",
        "telephone": "Tel-75"
      },
      {
        "__id": "sample-ole::src/routes/resend#3",
        "name": "示例用户 B",
        "telephone": "Tel-84"
      },
      {
        "__id": "sample-ole::src/routes/resend#4",
        "name": "示例用户 C",
        "telephone": "Tel-99"
      },
      {
        "__id": "sample-ole::src/routes/resend#5",
        "name": "示例用户 C",
        "telephone": "Tel-54"
      },
      {
        "__id": "sample-ole::src/routes/resend#6",
        "name": "示例用户 C",
        "telephone": "Tel-15"
      },
      {
        "__id": "sample-ole::src/routes/resend#7",
        "name": "示例用户 C",
        "telephone": "Tel-66"
      }
    ],
    "profile": {
      "exports": [
        "addedCategory",
        "getItem",
        "pushMessage",
        "queryCust",
        "tracking",
        "search",
        "getOleRule",
        "multisearch",
        "multimsgpush",
        "resend"
      ],
      "imports": [
        "react",
        "dva-react-hook",
        "antd",
        "uuid",
        "react-color",
        "react-dom",
        "animejs"
      ],
      "elements": [
        "Loading"
      ],
      "props": [
        "setPushBtn",
        "pushBtn",
        "setCharNum",
        "charNum",
        "items",
        "insertLoading",
        "removeLoading",
        "setMsg",
        "btnhidden",
        "setBtnH",
        "loading",
        "sysParams",
        "setSysParams",
        "setItems",
        "rule",
        "ruleList",
        "deviceItems",
        "model",
        "uid"
      ],
      "state": [
        "rocket",
        "params",
        "colorShow",
        "ruleList",
        "rule",
        "pushBtn",
        "loading",
        "btnhidden",
        "msg",
        "items",
        "charNum",
        "linkurl",
        "create",
        "state"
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
        "file": "src/routes/resend/multi/index.js",
        "lines": 808
      },
      {
        "file": "src/routes/resend/single/index.js",
        "lines": 659
      },
      {
        "file": "src/routes/resend/index.js",
        "lines": 334
      },
      {
        "file": "src/routes/resend/multi/index.less",
        "lines": 287
      },
      {
        "file": "src/routes/resend/index.less",
        "lines": 239
      },
      {
        "file": "src/routes/resend/single/index.less",
        "lines": 230
      },
      {
        "file": "src/routes/resend/specialRule.js",
        "lines": 66
      },
      {
        "file": "src/routes/resend/model/index.js",
        "lines": 57
      },
      {
        "file": "src/routes/resend/model/service.js",
        "lines": 50
      }
    ],
    "confidence": 0.65
  },
  {
    "key": "sample-ole::src/routes/pages",
    "label": "pages",
    "name": "src/routes/pages",
    "page": {
      "path": "/pages",
      "rawPath": "/pages",
      "name": "pages",
      "kind": "other",
      "dir": "src/routes/pages",
      "from": "dir",
      "content": null
    },
    "modules": [
      {
        "name": "pages",
        "label": "pages",
        "dir": "src/routes/pages",
        "type": "功能目录",
        "file": "src/routes/pages/mr/server/index.js",
        "lines": 473,
        "fileCount": 7,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.3,
        "columnCount": 0,
        "fieldCount": 1,
        "profile": {
          "exports": [
            "default",
            "mr"
          ],
          "imports": [
            "react",
            "react-dom",
            "antd",
            "dva-react-hook"
          ],
          "elements": [
            "Loading",
            "Popconfirm"
          ],
          "props": [
            "uid",
            "children",
            "title",
            "name",
            "rightBtn"
          ],
          "state": [
            "state",
            "items",
            "idOrder",
            "timeOrder"
          ],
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
          "dirFiles": [
            {
              "file": "src/routes/pages/mr/model/list.json",
              "lines": 1911
            },
            {
              "file": "src/routes/pages/mr/model/ruleid.json",
              "lines": 763
            },
            {
              "file": "src/routes/pages/audit/Audit.js",
              "lines": 599
            },
            {
              "file": "src/routes/pages/mr/server/index.js",
              "lines": 473
            },
            {
              "file": "src/routes/pages/mr/monitor/index.js",
              "lines": 451
            },
            {
              "file": "src/routes/pages/audit/AuditHistory.js",
              "lines": 399
            },
            {
              "file": "src/routes/pages/mr/hlist/index.js",
              "lines": 258
            },
            {
              "file": "src/routes/pages/mr/model/query.json",
              "lines": 175
            },
            {
              "file": "src/routes/pages/mr/server/index.less",
              "lines": 157
            },
            {
              "file": "src/routes/pages/ct/index.less",
              "lines": 143
            },
            {
              "file": "src/routes/pages/mr/hlist/index.less",
              "lines": 132
            },
            {
              "file": "src/routes/pages/mr/monitor/index.less",
              "lines": 131
            },
            {
              "file": "src/routes/pages/audit/components/upload.js",
              "lines": 116
            },
            {
              "file": "src/routes/pages/X-ray/index.less",
              "lines": 112
            },
            {
              "file": "src/routes/pages/audit/components/components.js",
              "lines": 111
            },
            {
              "file": "src/routes/pages/mr/index.less",
              "lines": 109
            },
            {
              "file": "src/routes/pages/Mammo/index.less",
              "lines": 108
            },
            {
              "file": "src/routes/pages/us/index.less",
              "lines": 108
            },
            {
              "file": "src/routes/pages/igs/index.less",
              "lines": 105
            },
            {
              "file": "src/routes/pages/errorList/index.js",
              "lines": 102
            },
            {
              "file": "src/routes/pages/ct/hlist/index.less",
              "lines": 99
            },
            {
              "file": "src/routes/pages/scrollTab/index.js",
              "lines": 86
            },
            {
              "file": "src/routes/pages/audit/index.less",
              "lines": 85
            },
            {
              "file": "src/routes/pages/mr/model/index.js",
              "lines": 85
            },
            {
              "file": "src/routes/pages/scrollTab/index.less",
              "lines": 76
            },
            {
              "file": "src/routes/pages/Mammo/model/index.js",
              "lines": 75
            },
            {
              "file": "src/routes/pages/Mammo/service/index.js",
              "lines": 75
            },
            {
              "file": "src/routes/pages/X-ray/model/index.js",
              "lines": 75
            },
            {
              "file": "src/routes/pages/ct/server/index.less",
              "lines": 72
            },
            {
              "file": "src/routes/pages/mr/index.js",
              "lines": 60
            },
            {
              "file": "src/routes/pages/ct/monitor/index.less",
              "lines": 58
            },
            {
              "file": "src/routes/pages/ct/model/index.js",
              "lines": 45
            },
            {
              "file": "src/routes/pages/ct/index.js",
              "lines": 44
            },
            {
              "file": "src/routes/pages/mr/service/index.js",
              "lines": 44
            },
            {
              "file": "src/routes/pages/report/index.js",
              "lines": 42
            },
            {
              "file": "src/routes/pages/audit/components/exportExcel.js",
              "lines": 41
            },
            {
              "file": "src/routes/pages/audit/service.js",
              "lines": 40
            },
            {
              "file": "src/routes/pages/ct/service/index.js",
              "lines": 40
            },
            {
              "file": "src/routes/pages/Mammo/index.js",
              "lines": 39
            },
            {
              "file": "src/routes/pages/X-ray/index.js",
              "lines": 38
            }
          ]
        }
      }
    ],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [],
    "fields": [
      {
        "key": "f_1",
        "label": "SR nr",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "f_1",
        "label": "SR nr",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [],
    "profile": {
      "exports": [
        "default",
        "mr"
      ],
      "imports": [
        "react",
        "react-dom",
        "antd",
        "dva-react-hook"
      ],
      "elements": [
        "Loading",
        "Popconfirm"
      ],
      "props": [
        "uid",
        "children",
        "title",
        "name",
        "rightBtn"
      ],
      "state": [
        "state",
        "items",
        "idOrder",
        "timeOrder"
      ],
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
    "files": [
      {
        "file": "src/routes/pages/mr/model/list.json",
        "lines": 1911
      },
      {
        "file": "src/routes/pages/mr/model/ruleid.json",
        "lines": 763
      },
      {
        "file": "src/routes/pages/audit/Audit.js",
        "lines": 599
      },
      {
        "file": "src/routes/pages/mr/server/index.js",
        "lines": 473
      },
      {
        "file": "src/routes/pages/mr/monitor/index.js",
        "lines": 451
      },
      {
        "file": "src/routes/pages/audit/AuditHistory.js",
        "lines": 399
      },
      {
        "file": "src/routes/pages/mr/hlist/index.js",
        "lines": 258
      },
      {
        "file": "src/routes/pages/mr/model/query.json",
        "lines": 175
      },
      {
        "file": "src/routes/pages/mr/server/index.less",
        "lines": 157
      },
      {
        "file": "src/routes/pages/ct/index.less",
        "lines": 143
      },
      {
        "file": "src/routes/pages/mr/hlist/index.less",
        "lines": 132
      },
      {
        "file": "src/routes/pages/mr/monitor/index.less",
        "lines": 131
      },
      {
        "file": "src/routes/pages/audit/components/upload.js",
        "lines": 116
      },
      {
        "file": "src/routes/pages/X-ray/index.less",
        "lines": 112
      },
      {
        "file": "src/routes/pages/audit/components/components.js",
        "lines": 111
      },
      {
        "file": "src/routes/pages/mr/index.less",
        "lines": 109
      },
      {
        "file": "src/routes/pages/Mammo/index.less",
        "lines": 108
      },
      {
        "file": "src/routes/pages/us/index.less",
        "lines": 108
      },
      {
        "file": "src/routes/pages/igs/index.less",
        "lines": 105
      },
      {
        "file": "src/routes/pages/errorList/index.js",
        "lines": 102
      },
      {
        "file": "src/routes/pages/ct/hlist/index.less",
        "lines": 99
      },
      {
        "file": "src/routes/pages/scrollTab/index.js",
        "lines": 86
      },
      {
        "file": "src/routes/pages/audit/index.less",
        "lines": 85
      },
      {
        "file": "src/routes/pages/mr/model/index.js",
        "lines": 85
      },
      {
        "file": "src/routes/pages/scrollTab/index.less",
        "lines": 76
      },
      {
        "file": "src/routes/pages/Mammo/model/index.js",
        "lines": 75
      },
      {
        "file": "src/routes/pages/Mammo/service/index.js",
        "lines": 75
      },
      {
        "file": "src/routes/pages/X-ray/model/index.js",
        "lines": 75
      },
      {
        "file": "src/routes/pages/ct/server/index.less",
        "lines": 72
      },
      {
        "file": "src/routes/pages/mr/index.js",
        "lines": 60
      },
      {
        "file": "src/routes/pages/ct/monitor/index.less",
        "lines": 58
      },
      {
        "file": "src/routes/pages/ct/model/index.js",
        "lines": 45
      },
      {
        "file": "src/routes/pages/ct/index.js",
        "lines": 44
      },
      {
        "file": "src/routes/pages/mr/service/index.js",
        "lines": 44
      },
      {
        "file": "src/routes/pages/report/index.js",
        "lines": 42
      },
      {
        "file": "src/routes/pages/audit/components/exportExcel.js",
        "lines": 41
      },
      {
        "file": "src/routes/pages/audit/service.js",
        "lines": 40
      },
      {
        "file": "src/routes/pages/ct/service/index.js",
        "lines": 40
      },
      {
        "file": "src/routes/pages/Mammo/index.js",
        "lines": 39
      },
      {
        "file": "src/routes/pages/X-ray/index.js",
        "lines": 38
      }
    ],
    "confidence": 0.3
  },
  {
    "key": "sample-ole::src/routes/login",
    "label": "源码档案",
    "name": "源码档案",
    "page": null,
    "modules": [
      {
        "name": "PreviewImage",
        "label": "审核",
        "dir": "src/routes/pages/audit/components/PreviewImage.js",
        "type": "自研组件",
        "file": "src/routes/pages/audit/components/PreviewImage.js",
        "lines": 34,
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
            "antd"
          ],
          "elements": [
            "Modal",
            "Carousel"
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
        "name": "login",
        "label": "登录",
        "dir": "src/routes/login",
        "type": "功能目录",
        "file": "src/routes/login/index.js",
        "lines": 83,
        "fileCount": 3,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "logins",
            "login"
          ],
          "imports": [
            "react",
            "dva-react-hook",
            "antd"
          ],
          "elements": [],
          "props": [],
          "state": [
            "loading"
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
              "file": "src/routes/login/index.less",
              "lines": 208
            },
            {
              "file": "src/routes/login/index.js",
              "lines": 83
            },
            {
              "file": "src/routes/login/service.js",
              "lines": 22
            },
            {
              "file": "src/routes/login/model.js",
              "lines": 17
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
        "lines": 9,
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
              "lines": 9
            }
          ]
        }
      },
      {
        "name": "private",
        "label": "private",
        "dir": "src/routes/private",
        "type": "功能目录",
        "file": "src/routes/private/index.js",
        "lines": 17,
        "fileCount": 3,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "myself",
            "default"
          ],
          "imports": [
            "react",
            "dva-react-hook",
            "antd"
          ],
          "elements": [],
          "props": [
            "children"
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
              "file": "src/routes/private/model.js",
              "lines": 30
            },
            {
              "file": "src/routes/private/service.js",
              "lines": 20
            },
            {
              "file": "src/routes/private/index.js",
              "lines": 17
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
        "lines": 45,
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
            "react-router-dom",
            "dva-react-hook"
          ],
          "elements": [
            "Welcome",
            "Route",
            "Private",
            "Layout",
            "Switch",
            "Dynamic"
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
        "lines": 38,
        "fileCount": 2,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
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
              "file": "src/routes/welcome/fun.js",
              "lines": 69
            },
            {
              "file": "src/routes/welcome/index.less",
              "lines": 53
            },
            {
              "file": "src/routes/welcome/index.js",
              "lines": 38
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
        "file": "src/routes/login/index.less",
        "lines": 208
      },
      {
        "file": "src/routes/login/index.js",
        "lines": 83
      },
      {
        "file": "src/routes/login/service.js",
        "lines": 22
      },
      {
        "file": "src/routes/login/model.js",
        "lines": 17
      },
      {
        "file": "src/routes/notfound/index.less",
        "lines": 15
      },
      {
        "file": "src/routes/notfound/index.js",
        "lines": 9
      },
      {
        "file": "src/routes/private/model.js",
        "lines": 30
      },
      {
        "file": "src/routes/private/service.js",
        "lines": 20
      },
      {
        "file": "src/routes/private/index.js",
        "lines": 17
      },
      {
        "file": "src/routes/welcome/fun.js",
        "lines": 69
      },
      {
        "file": "src/routes/welcome/index.less",
        "lines": 53
      },
      {
        "file": "src/routes/welcome/index.js",
        "lines": 38
      }
    ],
    "confidence": 0,
    "aliases": [
      {
        "key": "sample-ole::src/routes/login",
        "name": "src/routes/login",
        "label": "login",
        "path": "/login",
        "dir": "src/routes/login",
        "modules": 1
      },
      {
        "key": "sample-ole::src/routes/notfound",
        "name": "src/routes/notfound",
        "label": "notfound",
        "path": "/notfound",
        "dir": "src/routes/notfound",
        "modules": 1
      },
      {
        "key": "sample-ole::src/routes/private",
        "name": "src/routes/private",
        "label": "private",
        "path": "/private",
        "dir": "src/routes/private",
        "modules": 1
      },
      {
        "key": "sample-ole::routes",
        "name": "routes",
        "label": "routes",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "sample-ole::src/routes/welcome",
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
export const SAMPLEOLE_BY_PATTERN = SAMPLEOLE_DOMAINS.reduce((acc, d) => {
  const key = d.patternLabel || '通用页面'
  if (!acc[key]) acc[key] = []
  acc[key].push(d)
  return acc
}, {})

/** 查单个业务域（按 key） */
export function SAMPLEOLE_findDomain(key) {
  return SAMPLEOLE_DOMAINS.find((d) => d.key === key) || null
}

export default {
  project: SAMPLEOLE_PROJECT,
  domains: SAMPLEOLE_DOMAINS,
  byPattern: SAMPLEOLE_BY_PATTERN,
}
