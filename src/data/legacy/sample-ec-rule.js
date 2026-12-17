/**
 * data/legacy/sample-ec-rule.js · sample-ec-rule 存量功能内容层
 * ===============================================================
 * 脱敏重实现自存量项目 sample-ec-rule（React / Ant Design / Vite）。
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
export const SAMPLEECRULE_PROJECT = {
  name: "sample-ec-rule",
  slug: "sample-ec-rule",
  stack: ["React","Ant Design","Vite"],
  source: "front-end",
  sourceLabel: "前端项目库",
  description: "To make it easy for you to get started with GitLab, here's a list of recommended next steps.",
  domainCount: 5,
  moduleCount: 12,
}

/** 业务域清单：每个域是一张能筛选、能增删改的表 */
export const SAMPLEECRULE_DOMAINS = [
  {
    "key": "sample-ec-rule::src/pages/log",
    "label": "log",
    "name": "src/pages/log",
    "page": {
      "path": "/log",
      "rawPath": "/log",
      "name": "log",
      "kind": "other",
      "dir": "src/pages/log",
      "from": "dir",
      "content": null
    },
    "modules": [
      {
        "name": "log",
        "label": "日志",
        "dir": "src/pages/log",
        "type": "功能目录",
        "file": "src/pages/log/log.jsx",
        "lines": 224,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 7,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "react",
            "antd",
            "dayjs"
          ],
          "elements": [],
          "props": [],
          "state": [
            "data",
            "loading",
            "tableParams",
            "filterData"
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
              "file": "src/pages/log/log.jsx",
              "lines": 224
            },
            {
              "file": "src/pages/log/log.scss",
              "lines": 4
            }
          ]
        }
      }
    ],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "ruleId",
        "label": "Rule ID"
      },
      {
        "key": "equipmentType",
        "label": "Modality"
      },
      {
        "key": "modelTwo",
        "label": "设备机型Lvl2"
      },
      {
        "key": "ruleName",
        "label": "规则名称"
      },
      {
        "key": "alertCode",
        "label": "报警代码"
      },
      {
        "key": "createTime",
        "label": "执行时间"
      },
      {
        "key": "ruleResultCode",
        "label": "执行结果"
      }
    ],
    "fields": [
      {
        "key": "ruleId",
        "label": "Rule ID",
        "type": "input"
      },
      {
        "key": "equipmentType",
        "label": "Modality",
        "type": "input"
      },
      {
        "key": "modelTwo",
        "label": "设备机型Lvl2",
        "type": "input"
      },
      {
        "key": "ruleName",
        "label": "规则名称",
        "type": "input"
      },
      {
        "key": "alertCode",
        "label": "报警代码",
        "type": "input"
      },
      {
        "key": "createTime",
        "label": "执行时间",
        "type": "input"
      },
      {
        "key": "ruleResultCode",
        "label": "执行结果",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "ruleId",
        "label": "Rule ID",
        "type": "input"
      },
      {
        "key": "equipmentType",
        "label": "Modality",
        "type": "input"
      },
      {
        "key": "modelTwo",
        "label": "设备机型Lvl2",
        "type": "input"
      },
      {
        "key": "ruleName",
        "label": "规则名称",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "sample-ec-rule::src/pages/log#0",
        "ruleId": "Rule ID-64",
        "equipmentType": "Modality-87",
        "modelTwo": "设备机型Lvl2-50",
        "ruleName": "示例用户 B",
        "alertCode": "报警代码-10",
        "createTime": "12月9日",
        "ruleResultCode": "执行结果-49"
      },
      {
        "__id": "sample-ec-rule::src/pages/log#1",
        "ruleId": "Rule ID-41",
        "equipmentType": "Modality-86",
        "modelTwo": "设备机型Lvl2-91",
        "ruleName": "示例用户 C",
        "alertCode": "报警代码-27",
        "createTime": "9月16日",
        "ruleResultCode": "执行结果-90"
      },
      {
        "__id": "sample-ec-rule::src/pages/log#2",
        "ruleId": "Rule ID-76",
        "equipmentType": "Modality-69",
        "modelTwo": "设备机型Lvl2-80",
        "ruleName": "示例用户 A",
        "alertCode": "报警代码-62",
        "createTime": "10月15日",
        "ruleResultCode": "执行结果-77"
      },
      {
        "__id": "sample-ec-rule::src/pages/log#3",
        "ruleId": "Rule ID-97",
        "equipmentType": "Modality-54",
        "modelTwo": "设备机型Lvl2-31",
        "ruleName": "示例用户 B",
        "alertCode": "报警代码-43",
        "createTime": "3月18日",
        "ruleResultCode": "执行结果-60"
      },
      {
        "__id": "sample-ec-rule::src/pages/log#4",
        "ruleId": "Rule ID-44",
        "equipmentType": "Modality-49",
        "modelTwo": "设备机型Lvl2-88",
        "ruleName": "示例用户 A",
        "alertCode": "报警代码-46",
        "createTime": "8月21日",
        "ruleResultCode": "执行结果-91"
      },
      {
        "__id": "sample-ec-rule::src/pages/log#5",
        "ruleId": "Rule ID-31",
        "equipmentType": "Modality-66",
        "modelTwo": "设备机型Lvl2-67",
        "ruleName": "示例用户 B",
        "alertCode": "报警代码-77",
        "createTime": "9月28日",
        "ruleResultCode": "执行结果-42"
      },
      {
        "__id": "sample-ec-rule::src/pages/log#6",
        "ruleId": "Rule ID-54",
        "equipmentType": "Modality-39",
        "modelTwo": "设备机型Lvl2-28",
        "ruleName": "示例用户 C",
        "alertCode": "报警代码-84",
        "createTime": "2月3日",
        "ruleResultCode": "执行结果-87"
      },
      {
        "__id": "sample-ec-rule::src/pages/log#7",
        "ruleId": "Rule ID-71",
        "equipmentType": "Modality-90",
        "modelTwo": "设备机型Lvl2-79",
        "ruleName": "示例用户 C",
        "alertCode": "报警代码-59",
        "createTime": "3月22日",
        "ruleResultCode": "执行结果-56"
      }
    ],
    "profile": {
      "exports": [],
      "imports": [
        "react",
        "antd",
        "dayjs"
      ],
      "elements": [],
      "props": [],
      "state": [
        "data",
        "loading",
        "tableParams",
        "filterData"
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
        "file": "src/pages/log/log.jsx",
        "lines": 224
      },
      {
        "file": "src/pages/log/log.scss",
        "lines": 4
      }
    ],
    "confidence": 0.35
  },
  {
    "key": "sample-ec-rule::src/pages/rules",
    "label": "rules",
    "name": "src/pages/rules",
    "page": {
      "path": "/rules",
      "rawPath": "/rules",
      "name": "rules",
      "kind": "other",
      "dir": "src/pages/rules",
      "from": "dir",
      "content": null
    },
    "modules": [
      {
        "name": "rules",
        "label": "rules",
        "dir": "src/pages/rules",
        "type": "功能目录",
        "file": "src/pages/rules/rules.jsx",
        "lines": 221,
        "fileCount": 2,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 7,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "ACTION_TYPE",
            "INITIAL_STATE",
            "assetReducer",
            "default"
          ],
          "imports": [
            "react",
            "antd"
          ],
          "elements": [
            "Switch"
          ],
          "props": [],
          "state": [
            "data",
            "loading",
            "editParams",
            "tableParams",
            "visible",
            "filterData"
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
              "file": "src/pages/rules/rules.jsx",
              "lines": 221
            },
            {
              "file": "src/pages/rules/assetReducer.js",
              "lines": 54
            },
            {
              "file": "src/pages/rules/rules.scss",
              "lines": 33
            }
          ]
        }
      }
    ],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "ruleId",
        "label": "Rule ID"
      },
      {
        "key": "equipmentType",
        "label": "Modality"
      },
      {
        "key": "ruleName",
        "label": "规则名称"
      },
      {
        "key": "alertCode",
        "label": "报警代码"
      },
      {
        "key": "tryInterval",
        "label": "失败后重试间隔(秒)"
      },
      {
        "key": "status",
        "label": "规则启用状态"
      },
      {
        "key": "action",
        "label": "操作"
      }
    ],
    "fields": [
      {
        "key": "ruleId",
        "label": "Rule ID",
        "type": "input"
      },
      {
        "key": "equipmentType",
        "label": "Modality",
        "type": "input"
      },
      {
        "key": "ruleName",
        "label": "规则名称",
        "type": "input"
      },
      {
        "key": "alertCode",
        "label": "报警代码",
        "type": "input"
      },
      {
        "key": "tryInterval",
        "label": "失败后重试间隔(秒)",
        "type": "input"
      },
      {
        "key": "status",
        "label": "规则启用状态",
        "type": "input"
      },
      {
        "key": "action",
        "label": "操作",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "ruleId",
        "label": "Rule ID",
        "type": "input"
      },
      {
        "key": "equipmentType",
        "label": "Modality",
        "type": "input"
      },
      {
        "key": "ruleName",
        "label": "规则名称",
        "type": "input"
      },
      {
        "key": "alertCode",
        "label": "报警代码",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "sample-ec-rule::src/pages/rules#0",
        "ruleId": "Rule ID-57",
        "equipmentType": "Modality-90",
        "ruleName": "示例用户 B",
        "alertCode": "报警代码-37",
        "tryInterval": "失败后重试间隔(秒)-92",
        "status": "正常",
        "action": "操作-22"
      },
      {
        "__id": "sample-ec-rule::src/pages/rules#1",
        "ruleId": "Rule ID-16",
        "equipmentType": "Modality-75",
        "ruleName": "示例用户 C",
        "alertCode": "报警代码-84",
        "tryInterval": "失败后重试间隔(秒)-99",
        "status": "待处理",
        "action": "操作-19"
      },
      {
        "__id": "sample-ec-rule::src/pages/rules#2",
        "ruleId": "Rule ID-31",
        "equipmentType": "Modality-80",
        "ruleName": "示例用户 A",
        "alertCode": "报警代码-63",
        "tryInterval": "失败后重试间隔(秒)-82",
        "status": "已离线",
        "action": "操作-44"
      },
      {
        "__id": "sample-ec-rule::src/pages/rules#3",
        "ruleId": "Rule ID-80",
        "equipmentType": "Modality-37",
        "ruleName": "示例用户 C",
        "alertCode": "报警代码-48",
        "tryInterval": "失败后重试间隔(秒)-67",
        "status": "异常",
        "action": "操作-53"
      },
      {
        "__id": "sample-ec-rule::src/pages/rules#4",
        "ruleId": "Rule ID-79",
        "equipmentType": "Modality-14",
        "ruleName": "示例用户 B",
        "alertCode": "报警代码-73",
        "tryInterval": "失败后重试间隔(秒)-64",
        "status": "正常",
        "action": "操作-14"
      },
      {
        "__id": "sample-ec-rule::src/pages/rules#5",
        "ruleId": "Rule ID-62",
        "equipmentType": "Modality-59",
        "ruleName": "示例用户 C",
        "alertCode": "报警代码-20",
        "tryInterval": "失败后重试间隔(秒)-19",
        "status": "待处理",
        "action": "操作-77"
      },
      {
        "__id": "sample-ec-rule::src/pages/rules#6",
        "ruleId": "Rule ID-27",
        "equipmentType": "Modality-98",
        "ruleName": "示例用户 A",
        "alertCode": "报警代码-65",
        "tryInterval": "失败后重试间隔(秒)-70",
        "status": "已离线",
        "action": "操作-70"
      },
      {
        "__id": "sample-ec-rule::src/pages/rules#7",
        "ruleId": "Rule ID-72",
        "equipmentType": "Modality-29",
        "ruleName": "示例用户 B",
        "alertCode": "报警代码-52",
        "tryInterval": "失败后重试间隔(秒)-37",
        "status": "异常",
        "action": "操作-11"
      }
    ],
    "profile": {
      "exports": [
        "ACTION_TYPE",
        "INITIAL_STATE",
        "assetReducer",
        "default"
      ],
      "imports": [
        "react",
        "antd"
      ],
      "elements": [
        "Switch"
      ],
      "props": [],
      "state": [
        "data",
        "loading",
        "editParams",
        "tableParams",
        "visible",
        "filterData"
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
        "file": "src/pages/rules/rules.jsx",
        "lines": 221
      },
      {
        "file": "src/pages/rules/assetReducer.js",
        "lines": 54
      },
      {
        "file": "src/pages/rules/rules.scss",
        "lines": 33
      }
    ],
    "confidence": 0.35
  },
  {
    "key": "sample-ec-rule::src/pages/status",
    "label": "status",
    "name": "src/pages/status",
    "page": {
      "path": "/status",
      "rawPath": "/status",
      "name": "status",
      "kind": "other",
      "dir": "src/pages/status",
      "from": "dir",
      "content": null
    },
    "modules": [
      {
        "name": "status",
        "label": "status",
        "dir": "src/pages/status",
        "type": "功能目录",
        "file": "src/pages/status/status.jsx",
        "lines": 261,
        "fileCount": 2,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.45,
        "columnCount": 5,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "ACTION_TYPE",
            "INITIAL_STATE",
            "assetReducer",
            "default"
          ],
          "imports": [
            "react",
            "antd"
          ],
          "elements": [],
          "props": [],
          "state": [
            "data",
            "loading",
            "tableParams",
            "authMode",
            "filterData"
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
              "file": "src/pages/status/status.jsx",
              "lines": 261
            },
            {
              "file": "src/pages/status/assetReducer.js",
              "lines": 54
            },
            {
              "file": "src/pages/status/status.scss",
              "lines": 32
            }
          ]
        }
      }
    ],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "equipmentNumber",
        "label": "System ID"
      },
      {
        "key": "equipmentType",
        "label": "Modality"
      },
      {
        "key": "equipmentIp",
        "label": "设备IP"
      },
      {
        "key": "updateTime",
        "label": "上次配置时间"
      },
      {
        "key": "online",
        "label": "设备连接状态"
      }
    ],
    "fields": [
      {
        "key": "equipmentNumber",
        "label": "System ID",
        "type": "input"
      },
      {
        "key": "equipmentType",
        "label": "Modality",
        "type": "input"
      },
      {
        "key": "equipmentIp",
        "label": "设备IP",
        "type": "input"
      },
      {
        "key": "updateTime",
        "label": "上次配置时间",
        "type": "input"
      },
      {
        "key": "online",
        "label": "设备连接状态",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "equipmentNumber",
        "label": "System ID",
        "type": "input"
      },
      {
        "key": "equipmentType",
        "label": "Modality",
        "type": "input"
      },
      {
        "key": "equipmentIp",
        "label": "设备IP",
        "type": "input"
      },
      {
        "key": "updateTime",
        "label": "上次配置时间",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [
      {
        "label": "SSH"
      },
      {
        "label": "账密"
      }
    ],
    "rows": [
      {
        "__id": "sample-ec-rule::src/pages/status#0",
        "equipmentNumber": "925",
        "equipmentType": "Modality-67",
        "equipmentIp": "设备IP-54",
        "updateTime": "3月26日",
        "online": "正常"
      },
      {
        "__id": "sample-ec-rule::src/pages/status#1",
        "equipmentNumber": "808",
        "equipmentType": "Modality-28",
        "equipmentIp": "设备IP-13",
        "updateTime": "2月15日",
        "online": "待处理"
      },
      {
        "__id": "sample-ec-rule::src/pages/status#2",
        "equipmentNumber": "343",
        "equipmentType": "Modality-77",
        "equipmentIp": "设备IP-72",
        "updateTime": "9月4日",
        "online": "已离线"
      },
      {
        "__id": "sample-ec-rule::src/pages/status#3",
        "equipmentNumber": "770",
        "equipmentType": "Modality-94",
        "equipmentIp": "设备IP-37",
        "updateTime": "8月13日",
        "online": "异常"
      },
      {
        "__id": "sample-ec-rule::src/pages/status#4",
        "equipmentNumber": "953",
        "equipmentType": "Modality-97",
        "equipmentIp": "设备IP-14",
        "updateTime": "3月18日",
        "online": "正常"
      },
      {
        "__id": "sample-ec-rule::src/pages/status#5",
        "equipmentNumber": "664",
        "equipmentType": "Modality-82",
        "equipmentIp": "设备IP-83",
        "updateTime": "2月3日",
        "online": "待处理"
      },
      {
        "__id": "sample-ec-rule::src/pages/status#6",
        "equipmentNumber": "63",
        "equipmentType": "Modality-25",
        "equipmentIp": "设备IP-84",
        "updateTime": "1月28日",
        "online": "已离线"
      },
      {
        "__id": "sample-ec-rule::src/pages/status#7",
        "equipmentNumber": "638",
        "equipmentType": "Modality-24",
        "equipmentIp": "设备IP-53",
        "updateTime": "12月21日",
        "online": "异常"
      }
    ],
    "profile": {
      "exports": [
        "ACTION_TYPE",
        "INITIAL_STATE",
        "assetReducer",
        "default"
      ],
      "imports": [
        "react",
        "antd"
      ],
      "elements": [],
      "props": [],
      "state": [
        "data",
        "loading",
        "tableParams",
        "authMode",
        "filterData"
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
        "file": "src/pages/status/status.jsx",
        "lines": 261
      },
      {
        "file": "src/pages/status/assetReducer.js",
        "lines": 54
      },
      {
        "file": "src/pages/status/status.scss",
        "lines": 32
      }
    ],
    "confidence": 0.45
  },
  {
    "key": "sample-ec-rule::components",
    "label": "components",
    "name": "components",
    "page": null,
    "modules": [
      {
        "name": "FilterHeader",
        "label": "FilterHeader",
        "dir": "src/components/FilterHeader.jsx",
        "type": "自研组件",
        "file": "src/components/FilterHeader.jsx",
        "lines": 78,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.3,
        "columnCount": 0,
        "fieldCount": 1,
        "profile": {
          "exports": [],
          "imports": [
            "react",
            "dayjs",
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
        "name": "MyForm",
        "label": "表单",
        "dir": "src/components/MyForm.jsx",
        "type": "自研组件",
        "file": "src/components/MyForm.jsx",
        "lines": 246,
        "fileCount": 1,
        "empty": "",
        "pattern": "form-editor",
        "patternLabel": "表单编辑",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "MyForm",
            "FormInput"
          ],
          "imports": [
            "react",
            "react-hook-form",
            "antd"
          ],
          "elements": [
            "Controller"
          ],
          "props": [
            "oncancel"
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
        "name": "PageHeader",
        "label": "PageHeader",
        "dir": "src/components/PageHeader.jsx",
        "type": "自研组件",
        "file": "src/components/PageHeader.jsx",
        "lines": 67,
        "fileCount": 1,
        "empty": "",
        "pattern": "settings",
        "patternLabel": "设置配置",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "PageHeader",
            "default"
          ],
          "imports": [
            "react-router-dom",
            "react"
          ],
          "elements": [],
          "props": [],
          "state": [
            "current"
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
      },
      {
        "name": "TableList",
        "label": "列表页",
        "dir": "src/components/TableList.jsx",
        "type": "自研组件",
        "file": "src/components/TableList.jsx",
        "lines": 56,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "default"
          ],
          "imports": [
            "react",
            "dayjs",
            "antd"
          ],
          "elements": [],
          "props": [],
          "state": [
            "data",
            "loading",
            "tableParams"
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
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [],
    "fields": [
      {
        "key": "f_1",
        "label": "设备System ID",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "f_1",
        "label": "设备System ID",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [],
    "profile": {
      "exports": [
        "MyForm",
        "FormInput",
        "PageHeader",
        "default"
      ],
      "imports": [
        "react",
        "dayjs",
        "antd",
        "react-hook-form",
        "react-router-dom"
      ],
      "elements": [
        "Controller"
      ],
      "props": [
        "oncancel"
      ],
      "state": [
        "current",
        "data",
        "loading",
        "tableParams"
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
    "files": [],
    "confidence": 0.07
  },
  {
    "key": "sample-ec-rule::src/pages/edit",
    "label": "源码档案",
    "name": "源码档案",
    "page": null,
    "modules": [
      {
        "name": "Login",
        "label": "登录",
        "dir": "src/pages/Login",
        "type": "单页组件",
        "file": "src/pages/Login.jsx",
        "lines": 109,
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
            "react-router-dom",
            "antd"
          ],
          "elements": [],
          "props": [],
          "state": [
            "loading",
            "error",
            "loginName",
            "password"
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
      },
      {
        "name": "page404",
        "label": "page404",
        "dir": "src/pages/page404",
        "type": "单页组件",
        "file": "src/pages/page404.jsx",
        "lines": 32,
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
            "react-router-dom",
            "antd"
          ],
          "elements": [
            "Result"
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
        "name": "edit",
        "label": "edit",
        "dir": "src/pages/edit",
        "type": "功能目录",
        "file": "src/pages/edit/edit.jsx",
        "lines": 294,
        "fileCount": 1,
        "empty": "",
        "pattern": "form-editor",
        "patternLabel": "表单编辑",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "react",
            "antd"
          ],
          "elements": [],
          "props": [
            "data",
            "onClose"
          ],
          "state": [
            "data",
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
              "file": "src/pages/edit/edit.jsx",
              "lines": 294
            },
            {
              "file": "src/pages/edit/edit.scss",
              "lines": 22
            }
          ]
        }
      },
      {
        "name": "home",
        "label": "首页 / 工作台",
        "dir": "src/pages/home",
        "type": "功能目录",
        "file": "src/pages/home/assetReducer.js",
        "lines": 54,
        "fileCount": 2,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "ACTION_TYPE",
            "INITIAL_STATE",
            "assetReducer",
            "default"
          ],
          "imports": [
            "react",
            "dayjs",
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
          "dirFiles": [
            {
              "file": "src/pages/home/index.scss",
              "lines": 81
            },
            {
              "file": "src/pages/home/assetReducer.js",
              "lines": 54
            },
            {
              "file": "src/pages/home/home.jsx",
              "lines": 17
            }
          ]
        }
      },
      {
        "name": "index.html",
        "label": "首页 / 工作台",
        "dir": "index.html",
        "type": "单页",
        "file": "index.html",
        "lines": 16,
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
            "EC rule"
          ],
          "entries": [],
          "libs": [],
          "assets": [
            "/favicon.ico",
            "/src/main.jsx"
          ],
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
        "file": "src/pages/edit/edit.jsx",
        "lines": 294
      },
      {
        "file": "src/pages/edit/edit.scss",
        "lines": 22
      },
      {
        "file": "src/pages/home/index.scss",
        "lines": 81
      },
      {
        "file": "src/pages/home/assetReducer.js",
        "lines": 54
      },
      {
        "file": "src/pages/home/home.jsx",
        "lines": 17
      }
    ],
    "confidence": 0,
    "aliases": [
      {
        "key": "sample-ec-rule::src/pages/edit",
        "name": "src/pages/edit",
        "label": "edit",
        "path": "/edit",
        "dir": "src/pages/edit",
        "modules": 1
      },
      {
        "key": "sample-ec-rule::src/pages/home",
        "name": "src/pages/home",
        "label": "home",
        "path": "/home",
        "dir": "src/pages/home",
        "modules": 1
      },
      {
        "key": "sample-ec-rule::index.html",
        "name": "index.html",
        "label": "index.html",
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
export const SAMPLEECRULE_BY_PATTERN = SAMPLEECRULE_DOMAINS.reduce((acc, d) => {
  const key = d.patternLabel || '通用页面'
  if (!acc[key]) acc[key] = []
  acc[key].push(d)
  return acc
}, {})

/** 查单个业务域（按 key） */
export function SAMPLEECRULE_findDomain(key) {
  return SAMPLEECRULE_DOMAINS.find((d) => d.key === key) || null
}

export default {
  project: SAMPLEECRULE_PROJECT,
  domains: SAMPLEECRULE_DOMAINS,
  byPattern: SAMPLEECRULE_BY_PATTERN,
}
