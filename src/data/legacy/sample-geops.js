/**
 * data/legacy/sample-geops.js · sample-geops 存量功能内容层
 * ===============================================================
 * 脱敏重实现自存量项目 sample-geops（React / Ant Design / Webpack / ECharts / PDF/Excel / 二维码）。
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
export const SAMPLEGEOPS_PROJECT = {
  name: "sample-geops",
  slug: "sample-geops",
  stack: ["React","Ant Design","Webpack","ECharts","PDF/Excel","二维码"],
  source: "front-end",
  sourceLabel: "前端项目库",
  description: "health care asset properties management system for 某集团运维",
  domainCount: 17,
  moduleCount: 35,
}

/** 业务域清单：每个域是一张能筛选、能增删改的表 */
export const SAMPLEGEOPS_DOMAINS = [
  {
    "key": "sample-geops::src/js/containers/ibConfig",
    "label": "配置与设置",
    "name": "配置与设置",
    "page": {
      "path": "/ibconfig",
      "rawPath": "/ibconfig",
      "name": "ibConfig",
      "kind": "form",
      "dir": "src/js/containers/ibConfig",
      "from": "dir",
      "content": null
    },
    "modules": [
      {
        "name": "ibConfig",
        "label": "配置中心",
        "dir": "src/js/containers/ibConfig",
        "type": "功能目录",
        "file": "src/js/containers/ibConfig/index.js",
        "lines": 5,
        "fileCount": 4,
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
            "dva",
            "react",
            "axios",
            "antd",
            "react-awesome-query-builder"
          ],
          "elements": [
            "Query",
            "Layout",
            "Header",
            "Search",
            "Icon",
            "Sider",
            "Spin"
          ],
          "props": [
            "data"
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
              "file": "src/js/containers/ibConfig/RuleConfig.jsx",
              "lines": 578
            },
            {
              "file": "src/js/containers/ibConfig/RuleList.jsx",
              "lines": 268
            },
            {
              "file": "src/js/containers/ibConfig/index.less",
              "lines": 176
            },
            {
              "file": "src/js/containers/ibConfig/config.js",
              "lines": 159
            },
            {
              "file": "src/js/containers/ibConfig/index.js",
              "lines": 5
            }
          ]
        }
      },
      {
        "name": "qrcodeconfig",
        "label": "配置中心",
        "dir": "src/js/containers/qrcodeconfig",
        "type": "功能目录",
        "file": "src/js/containers/qrcodeconfig/index.js",
        "lines": 7,
        "fileCount": 5,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.1,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "URLS",
            "default"
          ],
          "imports": [
            "dva",
            "react",
            "antd",
            "lodash",
            "axios"
          ],
          "elements": [
            "Icon",
            "Popconfirm",
            "Row"
          ],
          "props": [
            "removeRule",
            "getRules",
            "testAllResult",
            "testResult",
            "removeResult",
            "updatedRuleId",
            "resetTestAll",
            "resetTest",
            "resetRemoveResult",
            "resetUpdateResult",
            "getTenants",
            "getOrgInfo",
            "rule",
            "onSubmit"
          ],
          "state": [],
          "apis": [
            "get",
            "post",
            "delete"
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
              "file": "src/js/containers/qrcodeconfig/QRCodeRuleCreate.jsx",
              "lines": 244
            },
            {
              "file": "src/js/containers/qrcodeconfig/QRCodeConfig.jsx",
              "lines": 200
            },
            {
              "file": "src/js/containers/qrcodeconfig/model.js",
              "lines": 158
            },
            {
              "file": "src/js/containers/qrcodeconfig/QRCodeConfig.less",
              "lines": 80
            },
            {
              "file": "src/js/containers/qrcodeconfig/service.js",
              "lines": 27
            },
            {
              "file": "src/js/containers/qrcodeconfig/index.js",
              "lines": 7
            }
          ]
        }
      }
    ],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [],
    "fields": [],
    "filters": [],
    "actions": [],
    "options": [],
    "metrics": [
      {
        "label": "以特征值开始"
      },
      {
        "label": "包含特征值"
      }
    ],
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
        "file": "src/js/containers/ibConfig/RuleConfig.jsx",
        "lines": 578
      },
      {
        "file": "src/js/containers/ibConfig/RuleList.jsx",
        "lines": 268
      },
      {
        "file": "src/js/containers/ibConfig/index.less",
        "lines": 176
      },
      {
        "file": "src/js/containers/ibConfig/config.js",
        "lines": 159
      },
      {
        "file": "src/js/containers/ibConfig/index.js",
        "lines": 5
      },
      {
        "file": "src/js/containers/qrcodeconfig/QRCodeRuleCreate.jsx",
        "lines": 244
      },
      {
        "file": "src/js/containers/qrcodeconfig/QRCodeConfig.jsx",
        "lines": 200
      },
      {
        "file": "src/js/containers/qrcodeconfig/model.js",
        "lines": 158
      },
      {
        "file": "src/js/containers/qrcodeconfig/QRCodeConfig.less",
        "lines": 80
      },
      {
        "file": "src/js/containers/qrcodeconfig/service.js",
        "lines": 27
      },
      {
        "file": "src/js/containers/qrcodeconfig/index.js",
        "lines": 7
      }
    ],
    "confidence": 0,
    "aliases": [
      {
        "key": "sample-geops::src/js/containers/qrcodeconfig",
        "name": "src/js/containers/qrcodeconfig",
        "label": "qrcodeconfig",
        "path": "/qrcodeconfig",
        "dir": "src/js/containers/qrcodeconfig",
        "modules": 1
      }
    ],
    "family": "config",
    "familyLabel": "配置与设置"
  },
  {
    "key": "sample-geops::src/js/containers/approval",
    "label": "approval",
    "name": "src/js/containers/approval",
    "page": {
      "path": "/approval",
      "rawPath": "/approval",
      "name": "approval",
      "kind": "other",
      "dir": "src/js/containers/approval",
      "from": "dir",
      "content": null
    },
    "modules": [
      {
        "name": "approval",
        "label": "approval",
        "dir": "src/js/containers/approval",
        "type": "功能目录",
        "file": "src/js/containers/approval/index.js",
        "lines": 5,
        "fileCount": 5,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.55,
        "columnCount": 9,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Approval",
            "URLS",
            "default"
          ],
          "imports": [
            "dva",
            "react",
            "antd",
            "moment",
            "axios",
            "querystring"
          ],
          "elements": [
            "EditableTagGroup",
            "Popover",
            "Tag",
            "Tabs",
            "TabPane",
            "Pending",
            "ApprovalList"
          ],
          "props": [],
          "state": [
            "data",
            "selectedRowKeys",
            "loading",
            "limit",
            "start",
            "total",
            "sorter"
          ],
          "apis": [
            "post",
            "put",
            "delete"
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
              "file": "src/js/containers/approval/Pending.jsx",
              "lines": 309
            },
            {
              "file": "src/js/containers/approval/Approval.jsx",
              "lines": 276
            },
            {
              "file": "src/js/containers/approval/Approval.less",
              "lines": 58
            },
            {
              "file": "src/js/containers/approval/Pending.less",
              "lines": 49
            },
            {
              "file": "src/js/containers/approval/ApprovalMain.jsx",
              "lines": 33
            },
            {
              "file": "src/js/containers/approval/service.js",
              "lines": 23
            },
            {
              "file": "src/js/containers/approval/index.js",
              "lines": 5
            }
          ]
        }
      }
    ],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "systemId",
        "label": "System ID"
      },
      {
        "key": "hospitalName",
        "label": "医院和科室"
      },
      {
        "key": "clinicalName",
        "label": "客户科室"
      },
      {
        "key": "deviceName",
        "label": "设备名称"
      },
      {
        "key": "name",
        "label": "姓名"
      },
      {
        "key": "positionName",
        "label": "职务"
      },
      {
        "key": "phone",
        "label": "手机号"
      },
      {
        "key": "mail",
        "label": "邮箱"
      }
    ],
    "fields": [
      {
        "key": "systemId",
        "label": "System ID",
        "type": "input"
      },
      {
        "key": "hospitalName",
        "label": "医院和科室",
        "type": "input"
      },
      {
        "key": "clinicalName",
        "label": "客户科室",
        "type": "input"
      },
      {
        "key": "deviceName",
        "label": "设备名称",
        "type": "input"
      },
      {
        "key": "name",
        "label": "姓名",
        "type": "input"
      },
      {
        "key": "positionName",
        "label": "职务",
        "type": "input"
      },
      {
        "key": "phone",
        "label": "手机号",
        "type": "input"
      },
      {
        "key": "mail",
        "label": "邮箱",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "systemId",
        "label": "System ID",
        "type": "input"
      },
      {
        "key": "hospitalName",
        "label": "医院和科室",
        "type": "input"
      },
      {
        "key": "clinicalName",
        "label": "客户科室",
        "type": "input"
      },
      {
        "key": "deviceName",
        "label": "设备名称",
        "type": "input"
      }
    ],
    "actions": [
      {
        "label": "deleteItem(row.id)}>删除"
      }
    ],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "sample-geops::src/js/containers/approval#0",
        "systemId": "System ID-23",
        "hospitalName": "示例用户 B",
        "clinicalName": "示例用户 B",
        "deviceName": "示例用户 C",
        "name": "示例用户 B",
        "positionName": "示例用户 A",
        "phone": "手机号-55",
        "mail": "邮箱-26",
        "remark": "备注-29"
      },
      {
        "__id": "sample-geops::src/js/containers/approval#1",
        "systemId": "System ID-40",
        "hospitalName": "示例用户 C",
        "clinicalName": "示例用户 C",
        "deviceName": "示例用户 B",
        "name": "示例用户 A",
        "positionName": "示例用户 A",
        "phone": "手机号-58",
        "mail": "邮箱-55",
        "remark": "备注-78"
      },
      {
        "__id": "sample-geops::src/js/containers/approval#2",
        "systemId": "System ID-21",
        "hospitalName": "示例用户 B",
        "clinicalName": "示例用户 B",
        "deviceName": "示例用户 A",
        "name": "示例用户 C",
        "positionName": "示例用户 B",
        "phone": "手机号-41",
        "mail": "邮箱-48",
        "remark": "备注-15"
      },
      {
        "__id": "sample-geops::src/js/containers/approval#3",
        "systemId": "System ID-40",
        "hospitalName": "示例用户 A",
        "clinicalName": "示例用户 B",
        "deviceName": "示例用户 C",
        "name": "示例用户 B",
        "positionName": "示例用户 B",
        "phone": "手机号-34",
        "mail": "邮箱-81",
        "remark": "备注-24"
      },
      {
        "__id": "sample-geops::src/js/containers/approval#4",
        "systemId": "System ID-11",
        "hospitalName": "示例用户 B",
        "clinicalName": "示例用户 C",
        "deviceName": "示例用户 A",
        "name": "示例用户 B",
        "positionName": "示例用户 C",
        "phone": "手机号-37",
        "mail": "邮箱-22",
        "remark": "备注-19"
      },
      {
        "__id": "sample-geops::src/js/containers/approval#5",
        "systemId": "System ID-76",
        "hospitalName": "示例用户 A",
        "clinicalName": "示例用户 A",
        "deviceName": "示例用户 C",
        "name": "示例用户 B",
        "positionName": "示例用户 A",
        "phone": "手机号-54",
        "mail": "邮箱-77",
        "remark": "备注-96"
      },
      {
        "__id": "sample-geops::src/js/containers/approval#6",
        "systemId": "System ID-61",
        "hospitalName": "示例用户 B",
        "clinicalName": "示例用户 B",
        "deviceName": "示例用户 C",
        "name": "示例用户 A",
        "positionName": "示例用户 C",
        "phone": "手机号-69",
        "mail": "邮箱-24",
        "remark": "备注-93"
      },
      {
        "__id": "sample-geops::src/js/containers/approval#7",
        "systemId": "System ID-42",
        "hospitalName": "示例用户 A",
        "clinicalName": "示例用户 A",
        "deviceName": "示例用户 A",
        "name": "示例用户 B",
        "positionName": "示例用户 B",
        "phone": "手机号-30",
        "mail": "邮箱-69",
        "remark": "备注-26"
      }
    ],
    "profile": {
      "exports": [
        "Approval",
        "URLS",
        "default"
      ],
      "imports": [
        "dva",
        "react",
        "antd",
        "moment",
        "axios",
        "querystring"
      ],
      "elements": [
        "EditableTagGroup",
        "Popover",
        "Tag",
        "Tabs",
        "TabPane",
        "Pending",
        "ApprovalList"
      ],
      "props": [],
      "state": [
        "data",
        "selectedRowKeys",
        "loading",
        "limit",
        "start",
        "total",
        "sorter"
      ],
      "apis": [
        "post",
        "put",
        "delete"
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
        "file": "src/js/containers/approval/Pending.jsx",
        "lines": 309
      },
      {
        "file": "src/js/containers/approval/Approval.jsx",
        "lines": 276
      },
      {
        "file": "src/js/containers/approval/Approval.less",
        "lines": 58
      },
      {
        "file": "src/js/containers/approval/Pending.less",
        "lines": 49
      },
      {
        "file": "src/js/containers/approval/ApprovalMain.jsx",
        "lines": 33
      },
      {
        "file": "src/js/containers/approval/service.js",
        "lines": 23
      },
      {
        "file": "src/js/containers/approval/index.js",
        "lines": 5
      }
    ],
    "confidence": 0.55
  },
  {
    "key": "sample-geops::src/js/containers/ehr",
    "label": "ehr",
    "name": "src/js/containers/ehr",
    "page": {
      "path": "/ehr",
      "rawPath": "/ehr",
      "name": "ehr",
      "kind": "other",
      "dir": "src/js/containers/ehr",
      "from": "dir",
      "content": null
    },
    "modules": [
      {
        "name": "ehr",
        "label": "ehr",
        "dir": "src/js/containers/ehr",
        "type": "功能目录",
        "file": "src/js/containers/ehr/index.js",
        "lines": 7,
        "fileCount": 3,
        "empty": "",
        "pattern": "chart",
        "patternLabel": "图表看板",
        "confidence": 0.55,
        "columnCount": 7,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "URLS",
            "default"
          ],
          "imports": [
            "dva",
            "react",
            "antd",
            "lodash",
            "moment",
            "axios"
          ],
          "elements": [
            "Icon",
            "Upload"
          ],
          "props": [],
          "state": [
            "loading",
            "uploading",
            "expanded",
            "filterSystemId",
            "pager",
            "managedata",
            "expandedRowKeys",
            "pagerchild",
            "url",
            "loadingchild",
            "open",
            "sysid"
          ],
          "apis": [
            "post"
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
              "file": "src/js/containers/ehr/Ehrequipment.jsx",
              "lines": 316
            },
            {
              "file": "src/js/containers/ehr/service.js",
              "lines": 12
            },
            {
              "file": "src/js/containers/ehr/index.less",
              "lines": 8
            },
            {
              "file": "src/js/containers/ehr/index.js",
              "lines": 7
            }
          ]
        }
      }
    ],
    "pattern": "chart",
    "patternLabel": "图表看板",
    "columns": [
      {
        "key": "systemId",
        "label": "设备编号"
      },
      {
        "key": "assetName",
        "label": "设备名称"
      },
      {
        "key": "userFlag",
        "label": "USER"
      },
      {
        "key": "salesFlag",
        "label": "SALES"
      },
      {
        "key": "feFlag",
        "label": "FE"
      },
      {
        "key": "createdDate",
        "label": "创建时间"
      },
      {
        "key": "upload",
        "label": "操作"
      }
    ],
    "fields": [
      {
        "key": "systemId",
        "label": "设备编号",
        "type": "input"
      },
      {
        "key": "assetName",
        "label": "设备名称",
        "type": "input"
      },
      {
        "key": "userFlag",
        "label": "USER",
        "type": "input"
      },
      {
        "key": "salesFlag",
        "label": "SALES",
        "type": "input"
      },
      {
        "key": "feFlag",
        "label": "FE",
        "type": "input"
      },
      {
        "key": "createdDate",
        "label": "创建时间",
        "type": "input"
      },
      {
        "key": "upload",
        "label": "操作",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "systemId",
        "label": "设备编号",
        "type": "input"
      },
      {
        "key": "assetName",
        "label": "设备名称",
        "type": "input"
      },
      {
        "key": "userFlag",
        "label": "USER",
        "type": "input"
      },
      {
        "key": "salesFlag",
        "label": "SALES",
        "type": "input"
      }
    ],
    "actions": [
      {
        "label": "上传报告"
      }
    ],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "sample-geops::src/js/containers/ehr#0",
        "systemId": "设备-5735",
        "assetName": "示例用户 B",
        "userFlag": "示例用户 C",
        "salesFlag": "SALES-61",
        "feFlag": "FE-38",
        "createdDate": "3月18日",
        "upload": "操作-54"
      },
      {
        "__id": "sample-geops::src/js/containers/ehr#1",
        "systemId": "设备-6062",
        "assetName": "示例用户 B",
        "userFlag": "示例用户 A",
        "salesFlag": "SALES-84",
        "feFlag": "FE-11",
        "createdDate": "12月25日",
        "upload": "操作-73"
      },
      {
        "__id": "sample-geops::src/js/containers/ehr#2",
        "systemId": "设备-5188",
        "assetName": "示例用户 A",
        "userFlag": "示例用户 A",
        "salesFlag": "SALES-71",
        "feFlag": "FE-38",
        "createdDate": "9月12日",
        "upload": "操作-90"
      },
      {
        "__id": "sample-geops::src/js/containers/ehr#3",
        "systemId": "设备-4156",
        "assetName": "示例用户 C",
        "userFlag": "示例用户 C",
        "salesFlag": "SALES-72",
        "feFlag": "FE-79",
        "createdDate": "6月11日",
        "upload": "操作-77"
      },
      {
        "__id": "sample-geops::src/js/containers/ehr#4",
        "systemId": "设备-8823",
        "assetName": "示例用户 B",
        "userFlag": "示例用户 B",
        "salesFlag": "SALES-35",
        "feFlag": "FE-82",
        "createdDate": "7月14日",
        "upload": "操作-34"
      },
      {
        "__id": "sample-geops::src/js/containers/ehr#5",
        "systemId": "设备-4119",
        "assetName": "示例用户 A",
        "userFlag": "示例用户 B",
        "salesFlag": "SALES-28",
        "feFlag": "FE-63",
        "createdDate": "4月9日",
        "upload": "操作-11"
      },
      {
        "__id": "sample-geops::src/js/containers/ehr#6",
        "systemId": "设备-4242",
        "assetName": "示例用户 B",
        "userFlag": "示例用户 A",
        "salesFlag": "SALES-21",
        "feFlag": "FE-18",
        "createdDate": "5月16日",
        "upload": "操作-92"
      },
      {
        "__id": "sample-geops::src/js/containers/ehr#7",
        "systemId": "设备-5938",
        "assetName": "示例用户 B",
        "userFlag": "示例用户 A",
        "salesFlag": "SALES-62",
        "feFlag": "FE-21",
        "createdDate": "10月11日",
        "upload": "操作-77"
      }
    ],
    "profile": {
      "exports": [
        "URLS",
        "default"
      ],
      "imports": [
        "dva",
        "react",
        "antd",
        "lodash",
        "moment",
        "axios"
      ],
      "elements": [
        "Icon",
        "Upload"
      ],
      "props": [],
      "state": [
        "loading",
        "uploading",
        "expanded",
        "filterSystemId",
        "pager",
        "managedata",
        "expandedRowKeys",
        "pagerchild",
        "url",
        "loadingchild",
        "open",
        "sysid"
      ],
      "apis": [
        "post"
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
        "file": "src/js/containers/ehr/Ehrequipment.jsx",
        "lines": 316
      },
      {
        "file": "src/js/containers/ehr/service.js",
        "lines": 12
      },
      {
        "file": "src/js/containers/ehr/index.less",
        "lines": 8
      },
      {
        "file": "src/js/containers/ehr/index.js",
        "lines": 7
      }
    ],
    "confidence": 0.55
  },
  {
    "key": "sample-geops::src/js/containers/mediaposts",
    "label": "mediaposts",
    "name": "src/js/containers/mediaposts",
    "page": {
      "path": "/mediaposts",
      "rawPath": "/mediaposts",
      "name": "mediaposts",
      "kind": "other",
      "dir": "src/js/containers/mediaposts",
      "from": "dir",
      "content": null
    },
    "modules": [
      {
        "name": "mediaposts",
        "label": "mediaposts",
        "dir": "src/js/containers/mediaposts",
        "type": "功能目录",
        "file": "src/js/containers/mediaposts/index.js",
        "lines": 52,
        "fileCount": 7,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.75,
        "columnCount": 7,
        "fieldCount": 1,
        "profile": {
          "exports": [
            "GeOpsMediaPosts",
            "MediaPost",
            "MediaPostHistory",
            "TextMessageCreate",
            "TextMessageList",
            "AutoResponseList",
            "AutoResponseEdit"
          ],
          "imports": [
            "dva",
            "react",
            "antd",
            "axios",
            "moment",
            "react-color",
            "uuid",
            "lodash"
          ],
          "elements": [
            "Option",
            "Divider",
            "Row",
            "Popover",
            "DatePicker",
            "Popconfirm",
            "Icon",
            "SearchFilter",
            "TimePicker",
            "MessageContent",
            "Remove"
          ],
          "props": [
            "sendOptions",
            "onIBChange",
            "deviceType",
            "type",
            "onSearchSystemIdChange",
            "searchIBMessages",
            "geDeviceTypes",
            "removeIBMessage",
            "match",
            "getResponse",
            "form",
            "saveResponse",
            "history",
            "ibDeviceType"
          ],
          "state": [],
          "apis": [
            "get"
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
              "file": "src/js/containers/mediaposts/textMessage/TextMessageCreate.jsx",
              "lines": 867
            },
            {
              "file": "src/js/containers/mediaposts/model.js",
              "lines": 388
            },
            {
              "file": "src/js/containers/mediaposts/textMessage/TextMessageList.jsx",
              "lines": 354
            },
            {
              "file": "src/js/containers/mediaposts/IBMessages/IBMessages.jsx",
              "lines": 287
            },
            {
              "file": "src/js/containers/mediaposts/autoResponse/AutoResponseEdit.jsx",
              "lines": 285
            },
            {
              "file": "src/js/containers/mediaposts/MediaPostSendSelector.jsx",
              "lines": 220
            },
            {
              "file": "src/js/containers/mediaposts/WEditor.jsx",
              "lines": 215
            },
            {
              "file": "src/js/containers/mediaposts/MediaPostSendIBConfig.jsx",
              "lines": 175
            },
            {
              "file": "src/js/containers/mediaposts/MediaPostList.jsx",
              "lines": 167
            },
            {
              "file": "src/js/containers/mediaposts/autoResponse/AutoResponseList.jsx",
              "lines": 159
            },
            {
              "file": "src/js/containers/mediaposts/autoResponse/ReplyDialog.jsx",
              "lines": 159
            },
            {
              "file": "src/js/containers/mediaposts/MediaPostPreview.less",
              "lines": 145
            },
            {
              "file": "src/js/containers/mediaposts/IBMessages/model.js",
              "lines": 127
            },
            {
              "file": "src/js/containers/mediaposts/MediaPostSendGroup.jsx",
              "lines": 118
            },
            {
              "file": "src/js/containers/mediaposts/MediaPostSendSelector.less",
              "lines": 116
            },
            {
              "file": "src/js/containers/mediaposts/MediaPostPreview.jsx",
              "lines": 109
            },
            {
              "file": "src/js/containers/mediaposts/message/MessageList.less",
              "lines": 109
            },
            {
              "file": "src/js/containers/mediaposts/MediaPost.jsx",
              "lines": 108
            },
            {
              "file": "src/js/containers/mediaposts/ImageUploader.jsx",
              "lines": 84
            },
            {
              "file": "src/js/containers/mediaposts/textMessage/TextMessageCreate.less",
              "lines": 82
            },
            {
              "file": "src/js/containers/mediaposts/message/MessageInfo.jsx",
              "lines": 81
            },
            {
              "file": "src/js/containers/mediaposts/MediaPostList.less",
              "lines": 79
            },
            {
              "file": "src/js/containers/mediaposts/TemplateInfo.jsx",
              "lines": 76
            },
            {
              "file": "src/js/containers/mediaposts/autoResponse/AutoResponseEdit.less",
              "lines": 76
            },
            {
              "file": "src/js/containers/mediaposts/mediaPostHistory/MediaPostHistory.jsx",
              "lines": 70
            },
            {
              "file": "src/js/containers/mediaposts/IBMessages/IBMessages.less",
              "lines": 61
            },
            {
              "file": "src/js/containers/mediaposts/message/MessageList.jsx",
              "lines": 61
            },
            {
              "file": "src/js/containers/mediaposts/MediaPostListCard.jsx",
              "lines": 58
            },
            {
              "file": "src/js/containers/mediaposts/tenantSelector/TenantSelector.jsx",
              "lines": 58
            },
            {
              "file": "src/js/containers/mediaposts/autoResponse/AutoResponseList.less",
              "lines": 53
            },
            {
              "file": "src/js/containers/mediaposts/index.js",
              "lines": 52
            },
            {
              "file": "src/js/containers/mediaposts/MediaPost.less",
              "lines": 47
            },
            {
              "file": "src/js/containers/mediaposts/textMessage/model.js",
              "lines": 40
            },
            {
              "file": "src/js/containers/mediaposts/mediaPostHistory/model.js",
              "lines": 34
            },
            {
              "file": "src/js/containers/mediaposts/message/MessageEditor.less",
              "lines": 34
            },
            {
              "file": "src/js/containers/mediaposts/MediaSelector.jsx",
              "lines": 33
            },
            {
              "file": "src/js/containers/mediaposts/MediaSelector.less",
              "lines": 33
            },
            {
              "file": "src/js/containers/mediaposts/autoResponse/model.js",
              "lines": 32
            },
            {
              "file": "src/js/containers/mediaposts/message/MessageEditor.jsx",
              "lines": 27
            },
            {
              "file": "src/js/containers/mediaposts/message/MessageTool.jsx",
              "lines": 27
            }
          ]
        }
      }
    ],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "createTime",
        "label": "创建时间"
      },
      {
        "key": "sendTime",
        "label": "发送时间"
      },
      {
        "key": "createdBy",
        "label": "创建人"
      },
      {
        "key": "sysId",
        "label": "System ID"
      },
      {
        "key": "deviceType",
        "label": "设备类型"
      },
      {
        "key": "message",
        "label": "消息内容"
      },
      {
        "key": "color",
        "label": "颜色"
      }
    ],
    "fields": [
      {
        "key": "key",
        "label": "键值",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "key",
        "label": "键值",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [
      {
        "label": "类型"
      },
      {
        "label": "多个设备号"
      },
      {
        "label": "单个设备号"
      },
      {
        "label": "多个设备号"
      },
      {
        "label": "Sales"
      },
      {
        "label": "FE"
      }
    ],
    "rows": [
      {
        "__id": "sample-geops::src/js/containers/mediaposts#0",
        "createTime": "2月7日",
        "sendTime": "4月21日",
        "createdBy": "12月9日",
        "sysId": "System ID-53",
        "deviceType": "设备类型-11",
        "message": "消息内容-82",
        "color": "颜色-80"
      },
      {
        "__id": "sample-geops::src/js/containers/mediaposts#1",
        "createTime": "11月26日",
        "sendTime": "1月28日",
        "createdBy": "11月14日",
        "sysId": "System ID-66",
        "deviceType": "设备类型-70",
        "message": "消息内容-51",
        "color": "颜色-29"
      },
      {
        "__id": "sample-geops::src/js/containers/mediaposts#2",
        "createTime": "12月9日",
        "sendTime": "2月19日",
        "createdBy": "10月23日",
        "sysId": "System ID-35",
        "deviceType": "设备类型-27",
        "message": "消息内容-40",
        "color": "颜色-14"
      },
      {
        "__id": "sample-geops::src/js/containers/mediaposts#3",
        "createTime": "1月20日",
        "sendTime": "3月22日",
        "createdBy": "1月20日",
        "sysId": "System ID-58",
        "deviceType": "设备类型-22",
        "message": "消息内容-29",
        "color": "颜色-21"
      },
      {
        "__id": "sample-geops::src/js/containers/mediaposts#4",
        "createTime": "2月11日",
        "sendTime": "12月13日",
        "createdBy": "4月21日",
        "sysId": "System ID-37",
        "deviceType": "设备类型-23",
        "message": "消息内容-72",
        "color": "颜色-90"
      },
      {
        "__id": "sample-geops::src/js/containers/mediaposts#5",
        "createTime": "11月10日",
        "sendTime": "9月12日",
        "createdBy": "3月6日",
        "sysId": "System ID-12",
        "deviceType": "设备类型-12",
        "message": "消息内容-15",
        "color": "颜色-33"
      },
      {
        "__id": "sample-geops::src/js/containers/mediaposts#6",
        "createTime": "12月1日",
        "sendTime": "10月27日",
        "createdBy": "10月15日",
        "sysId": "System ID-87",
        "deviceType": "设备类型-53",
        "message": "消息内容-16",
        "color": "颜色-10"
      },
      {
        "__id": "sample-geops::src/js/containers/mediaposts#7",
        "createTime": "1月16日",
        "sendTime": "7月22日",
        "createdBy": "9月8日",
        "sysId": "System ID-26",
        "deviceType": "设备类型-14",
        "message": "消息内容-59",
        "color": "颜色-55"
      }
    ],
    "profile": {
      "exports": [
        "GeOpsMediaPosts",
        "MediaPost",
        "MediaPostHistory",
        "TextMessageCreate",
        "TextMessageList",
        "AutoResponseList",
        "AutoResponseEdit"
      ],
      "imports": [
        "dva",
        "react",
        "antd",
        "axios",
        "moment",
        "react-color",
        "uuid",
        "lodash"
      ],
      "elements": [
        "Option",
        "Divider",
        "Row",
        "Popover",
        "DatePicker",
        "Popconfirm",
        "Icon",
        "SearchFilter",
        "TimePicker",
        "MessageContent",
        "Remove"
      ],
      "props": [
        "sendOptions",
        "onIBChange",
        "deviceType",
        "type",
        "onSearchSystemIdChange",
        "searchIBMessages",
        "geDeviceTypes",
        "removeIBMessage",
        "match",
        "getResponse",
        "form",
        "saveResponse",
        "history",
        "ibDeviceType"
      ],
      "state": [],
      "apis": [
        "get"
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
        "file": "src/js/containers/mediaposts/textMessage/TextMessageCreate.jsx",
        "lines": 867
      },
      {
        "file": "src/js/containers/mediaposts/model.js",
        "lines": 388
      },
      {
        "file": "src/js/containers/mediaposts/textMessage/TextMessageList.jsx",
        "lines": 354
      },
      {
        "file": "src/js/containers/mediaposts/IBMessages/IBMessages.jsx",
        "lines": 287
      },
      {
        "file": "src/js/containers/mediaposts/autoResponse/AutoResponseEdit.jsx",
        "lines": 285
      },
      {
        "file": "src/js/containers/mediaposts/MediaPostSendSelector.jsx",
        "lines": 220
      },
      {
        "file": "src/js/containers/mediaposts/WEditor.jsx",
        "lines": 215
      },
      {
        "file": "src/js/containers/mediaposts/MediaPostSendIBConfig.jsx",
        "lines": 175
      },
      {
        "file": "src/js/containers/mediaposts/MediaPostList.jsx",
        "lines": 167
      },
      {
        "file": "src/js/containers/mediaposts/autoResponse/AutoResponseList.jsx",
        "lines": 159
      },
      {
        "file": "src/js/containers/mediaposts/autoResponse/ReplyDialog.jsx",
        "lines": 159
      },
      {
        "file": "src/js/containers/mediaposts/MediaPostPreview.less",
        "lines": 145
      },
      {
        "file": "src/js/containers/mediaposts/IBMessages/model.js",
        "lines": 127
      },
      {
        "file": "src/js/containers/mediaposts/MediaPostSendGroup.jsx",
        "lines": 118
      },
      {
        "file": "src/js/containers/mediaposts/MediaPostSendSelector.less",
        "lines": 116
      },
      {
        "file": "src/js/containers/mediaposts/MediaPostPreview.jsx",
        "lines": 109
      },
      {
        "file": "src/js/containers/mediaposts/message/MessageList.less",
        "lines": 109
      },
      {
        "file": "src/js/containers/mediaposts/MediaPost.jsx",
        "lines": 108
      },
      {
        "file": "src/js/containers/mediaposts/ImageUploader.jsx",
        "lines": 84
      },
      {
        "file": "src/js/containers/mediaposts/textMessage/TextMessageCreate.less",
        "lines": 82
      },
      {
        "file": "src/js/containers/mediaposts/message/MessageInfo.jsx",
        "lines": 81
      },
      {
        "file": "src/js/containers/mediaposts/MediaPostList.less",
        "lines": 79
      },
      {
        "file": "src/js/containers/mediaposts/TemplateInfo.jsx",
        "lines": 76
      },
      {
        "file": "src/js/containers/mediaposts/autoResponse/AutoResponseEdit.less",
        "lines": 76
      },
      {
        "file": "src/js/containers/mediaposts/mediaPostHistory/MediaPostHistory.jsx",
        "lines": 70
      },
      {
        "file": "src/js/containers/mediaposts/IBMessages/IBMessages.less",
        "lines": 61
      },
      {
        "file": "src/js/containers/mediaposts/message/MessageList.jsx",
        "lines": 61
      },
      {
        "file": "src/js/containers/mediaposts/MediaPostListCard.jsx",
        "lines": 58
      },
      {
        "file": "src/js/containers/mediaposts/tenantSelector/TenantSelector.jsx",
        "lines": 58
      },
      {
        "file": "src/js/containers/mediaposts/autoResponse/AutoResponseList.less",
        "lines": 53
      },
      {
        "file": "src/js/containers/mediaposts/index.js",
        "lines": 52
      },
      {
        "file": "src/js/containers/mediaposts/MediaPost.less",
        "lines": 47
      },
      {
        "file": "src/js/containers/mediaposts/textMessage/model.js",
        "lines": 40
      },
      {
        "file": "src/js/containers/mediaposts/mediaPostHistory/model.js",
        "lines": 34
      },
      {
        "file": "src/js/containers/mediaposts/message/MessageEditor.less",
        "lines": 34
      },
      {
        "file": "src/js/containers/mediaposts/MediaSelector.jsx",
        "lines": 33
      },
      {
        "file": "src/js/containers/mediaposts/MediaSelector.less",
        "lines": 33
      },
      {
        "file": "src/js/containers/mediaposts/autoResponse/model.js",
        "lines": 32
      },
      {
        "file": "src/js/containers/mediaposts/message/MessageEditor.jsx",
        "lines": 27
      },
      {
        "file": "src/js/containers/mediaposts/message/MessageTool.jsx",
        "lines": 27
      }
    ],
    "confidence": 0.75
  },
  {
    "key": "sample-geops::src/js/containers/monthlyreport",
    "label": "monthlyreport",
    "name": "src/js/containers/monthlyreport",
    "page": {
      "path": "/monthlyreport",
      "rawPath": "/monthlyreport",
      "name": "monthlyreport",
      "kind": "other",
      "dir": "src/js/containers/monthlyreport",
      "from": "dir",
      "content": null
    },
    "modules": [
      {
        "name": "monthlyreport",
        "label": "报表分析",
        "dir": "src/js/containers/monthlyreport",
        "type": "功能目录",
        "file": "src/js/containers/monthlyreport/index.js",
        "lines": 12,
        "fileCount": 5,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.85,
        "columnCount": 5,
        "fieldCount": 2,
        "profile": {
          "exports": [
            "TipList",
            "TipEdit",
            "URLS",
            "default"
          ],
          "imports": [
            "dva",
            "react",
            "react-router-dom",
            "antd",
            "moment",
            "axios"
          ],
          "elements": [
            "DatePicker",
            "Option"
          ],
          "props": [
            "getTipList",
            "deviceType",
            "deviceList",
            "history",
            "tips",
            "getDeviceType",
            "match",
            "getTip",
            "form",
            "saveTip",
            "deleteTip",
            "t",
            "setTips",
            "location",
            "getFieldDecorator"
          ],
          "state": [],
          "apis": [
            "fetch",
            "delete",
            "post",
            "put",
            "get"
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
              "file": "src/js/containers/monthlyreport/TipList.jsx",
              "lines": 178
            },
            {
              "file": "src/js/containers/monthlyreport/TipEdit.jsx",
              "lines": 137
            },
            {
              "file": "src/js/containers/monthlyreport/TipEdit.less",
              "lines": 61
            },
            {
              "file": "src/js/containers/monthlyreport/model.js",
              "lines": 61
            },
            {
              "file": "src/js/containers/monthlyreport/service.js",
              "lines": 39
            },
            {
              "file": "src/js/containers/monthlyreport/index.js",
              "lines": 12
            },
            {
              "file": "src/js/containers/monthlyreport/TipList.less",
              "lines": 11
            }
          ]
        }
      }
    ],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "publishTime",
        "label": "发布日期"
      },
      {
        "key": "modality",
        "label": "Modality"
      },
      {
        "key": "title",
        "label": "标题"
      },
      {
        "key": "url",
        "label": "链接"
      },
      {
        "key": "operate",
        "label": "操作"
      }
    ],
    "fields": [
      {
        "key": "标题",
        "label": "标题",
        "type": "input"
      },
      {
        "key": "链接",
        "label": "链接",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "标题",
        "label": "标题",
        "type": "input"
      },
      {
        "key": "链接",
        "label": "链接",
        "type": "input"
      }
    ],
    "actions": [
      {
        "label": "保存"
      }
    ],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "sample-geops::src/js/containers/monthlyreport#0",
        "publishTime": "7月6日",
        "modality": "Modality-52",
        "title": "标题-59",
        "url": "链接-22",
        "operate": "操作-59"
      },
      {
        "__id": "sample-geops::src/js/containers/monthlyreport#1",
        "publishTime": "8月21日",
        "modality": "Modality-89",
        "title": "标题-44",
        "url": "链接-13",
        "operate": "操作-94"
      },
      {
        "__id": "sample-geops::src/js/containers/monthlyreport#2",
        "publishTime": "9月4日",
        "modality": "Modality-26",
        "title": "标题-69",
        "url": "链接-10",
        "operate": "操作-57"
      },
      {
        "__id": "sample-geops::src/js/containers/monthlyreport#3",
        "publishTime": "6月27日",
        "modality": "Modality-13",
        "title": "标题-16",
        "url": "链接-63",
        "operate": "操作-28"
      },
      {
        "__id": "sample-geops::src/js/containers/monthlyreport#4",
        "publishTime": "3月18日",
        "modality": "Modality-30",
        "title": "标题-17",
        "url": "链接-30",
        "operate": "操作-55"
      },
      {
        "__id": "sample-geops::src/js/containers/monthlyreport#5",
        "publishTime": "4月13日",
        "modality": "Modality-35",
        "title": "标题-14",
        "url": "链接-13",
        "operate": "操作-74"
      },
      {
        "__id": "sample-geops::src/js/containers/monthlyreport#6",
        "publishTime": "9月24日",
        "modality": "Modality-54",
        "title": "标题-41",
        "url": "链接-22",
        "operate": "操作-79"
      },
      {
        "__id": "sample-geops::src/js/containers/monthlyreport#7",
        "publishTime": "6月3日",
        "modality": "Modality-61",
        "title": "标题-20",
        "url": "链接-93",
        "operate": "操作-86"
      }
    ],
    "profile": {
      "exports": [
        "TipList",
        "TipEdit",
        "URLS",
        "default"
      ],
      "imports": [
        "dva",
        "react",
        "react-router-dom",
        "antd",
        "moment",
        "axios"
      ],
      "elements": [
        "DatePicker",
        "Option"
      ],
      "props": [
        "getTipList",
        "deviceType",
        "deviceList",
        "history",
        "tips",
        "getDeviceType",
        "match",
        "getTip",
        "form",
        "saveTip",
        "deleteTip",
        "t",
        "setTips",
        "location",
        "getFieldDecorator"
      ],
      "state": [],
      "apis": [
        "fetch",
        "delete",
        "post",
        "put",
        "get"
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
        "file": "src/js/containers/monthlyreport/TipList.jsx",
        "lines": 178
      },
      {
        "file": "src/js/containers/monthlyreport/TipEdit.jsx",
        "lines": 137
      },
      {
        "file": "src/js/containers/monthlyreport/TipEdit.less",
        "lines": 61
      },
      {
        "file": "src/js/containers/monthlyreport/model.js",
        "lines": 61
      },
      {
        "file": "src/js/containers/monthlyreport/service.js",
        "lines": 39
      },
      {
        "file": "src/js/containers/monthlyreport/index.js",
        "lines": 12
      },
      {
        "file": "src/js/containers/monthlyreport/TipList.less",
        "lines": 11
      }
    ],
    "confidence": 0.85
  },
  {
    "key": "sample-geops::src/js/containers/advertisement",
    "label": "advertisement",
    "name": "src/js/containers/advertisement",
    "page": {
      "path": "/advertisement",
      "rawPath": "/advertisement",
      "name": "advertisement",
      "kind": "other",
      "dir": "src/js/containers/advertisement",
      "from": "dir",
      "content": null
    },
    "modules": [
      {
        "name": "advertisement",
        "label": "advertisement",
        "dir": "src/js/containers/advertisement",
        "type": "功能目录",
        "file": "src/js/containers/advertisement/index.js",
        "lines": 5,
        "fileCount": 3,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.45,
        "columnCount": 3,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "default"
          ],
          "imports": [
            "dva",
            "react",
            "antd",
            "axios",
            "react-color",
            "moment"
          ],
          "elements": [
            "Divider",
            "Spin",
            "AdvDetail"
          ],
          "props": [
            "data",
            "form",
            "onNewData"
          ],
          "state": [
            "color",
            "bgColor",
            "type",
            "onType",
            "pos",
            "def",
            "data",
            "edit",
            "loading",
            "detail"
          ],
          "apis": [
            "get",
            "put"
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
              "file": "src/js/containers/advertisement/AdvDetail.jsx",
              "lines": 371
            },
            {
              "file": "src/js/containers/advertisement/Advertisement.jsx",
              "lines": 119
            },
            {
              "file": "src/js/containers/advertisement/index.js",
              "lines": 5
            },
            {
              "file": "src/js/containers/advertisement/adver.less",
              "lines": 0
            }
          ]
        }
      }
    ],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "title",
        "label": "广告内容"
      },
      {
        "key": "link",
        "label": "链接地址"
      },
      {
        "key": "time",
        "label": "时间区间"
      }
    ],
    "fields": [
      {
        "key": "title",
        "label": "广告内容",
        "type": "input"
      },
      {
        "key": "link",
        "label": "链接地址",
        "type": "input"
      },
      {
        "key": "time",
        "label": "时间区间",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "title",
        "label": "广告内容",
        "type": "input"
      },
      {
        "key": "link",
        "label": "链接地址",
        "type": "input"
      },
      {
        "key": "time",
        "label": "时间区间",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [
      {
        "label": "周日"
      },
      {
        "label": "周一"
      },
      {
        "label": "周二"
      },
      {
        "label": "周三"
      },
      {
        "label": "周四"
      },
      {
        "label": "周五"
      }
    ],
    "rows": [
      {
        "__id": "sample-geops::src/js/containers/advertisement#0",
        "title": "广告内容-23",
        "link": "链接地址-31",
        "time": "4月21日"
      },
      {
        "__id": "sample-geops::src/js/containers/advertisement#1",
        "title": "广告内容-60",
        "link": "链接地址-52",
        "time": "1月20日"
      },
      {
        "__id": "sample-geops::src/js/containers/advertisement#2",
        "title": "广告内容-13",
        "link": "链接地址-81",
        "time": "6月27日"
      },
      {
        "__id": "sample-geops::src/js/containers/advertisement#3",
        "title": "广告内容-88",
        "link": "链接地址-88",
        "time": "11月18日"
      },
      {
        "__id": "sample-geops::src/js/containers/advertisement#4",
        "title": "广告内容-85",
        "link": "链接地址-73",
        "time": "4月21日"
      },
      {
        "__id": "sample-geops::src/js/containers/advertisement#5",
        "title": "广告内容-64",
        "link": "链接地址-52",
        "time": "5月24日"
      },
      {
        "__id": "sample-geops::src/js/containers/advertisement#6",
        "title": "广告内容-61",
        "link": "链接地址-23",
        "time": "10月11日"
      },
      {
        "__id": "sample-geops::src/js/containers/advertisement#7",
        "title": "广告内容-58",
        "link": "链接地址-42",
        "time": "3月26日"
      }
    ],
    "profile": {
      "exports": [
        "default"
      ],
      "imports": [
        "dva",
        "react",
        "antd",
        "axios",
        "react-color",
        "moment"
      ],
      "elements": [
        "Divider",
        "Spin",
        "AdvDetail"
      ],
      "props": [
        "data",
        "form",
        "onNewData"
      ],
      "state": [
        "color",
        "bgColor",
        "type",
        "onType",
        "pos",
        "def",
        "data",
        "edit",
        "loading",
        "detail"
      ],
      "apis": [
        "get",
        "put"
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
        "file": "src/js/containers/advertisement/AdvDetail.jsx",
        "lines": 371
      },
      {
        "file": "src/js/containers/advertisement/Advertisement.jsx",
        "lines": 119
      },
      {
        "file": "src/js/containers/advertisement/index.js",
        "lines": 5
      },
      {
        "file": "src/js/containers/advertisement/adver.less",
        "lines": 0
      }
    ],
    "confidence": 0.45
  },
  {
    "key": "sample-geops::src/js/containers/aiKeyWords",
    "label": "aiKeyWords",
    "name": "src/js/containers/aiKeyWords",
    "page": {
      "path": "/aikeywords",
      "rawPath": "/aikeywords",
      "name": "aiKeyWords",
      "kind": "other",
      "dir": "src/js/containers/aiKeyWords",
      "from": "dir",
      "content": null
    },
    "modules": [
      {
        "name": "aiKeyWords",
        "label": "aiKeyWords",
        "dir": "src/js/containers/aiKeyWords",
        "type": "功能目录",
        "file": "src/js/containers/aiKeyWords/index.js",
        "lines": 8,
        "fileCount": 5,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.65,
        "columnCount": 3,
        "fieldCount": 2,
        "profile": {
          "exports": [
            "URLS",
            "default"
          ],
          "imports": [
            "dva",
            "react",
            "antd",
            "axios",
            "querystring"
          ],
          "elements": [
            "Icon",
            "Popconfirm",
            "Modal"
          ],
          "props": [
            "form",
            "history",
            "children"
          ],
          "state": [
            "data",
            "pagination",
            "filter",
            "loading",
            "delLoading",
            "addLoading",
            "visible",
            "status",
            "options",
            "editData"
          ],
          "apis": [
            "get",
            "post",
            "delete"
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
              "file": "src/js/containers/aiKeyWords/main.jsx",
              "lines": 249
            },
            {
              "file": "src/js/containers/aiKeyWords/function.jsx",
              "lines": 197
            },
            {
              "file": "src/js/containers/aiKeyWords/modal.jsx",
              "lines": 81
            },
            {
              "file": "src/js/containers/aiKeyWords/service.js",
              "lines": 35
            },
            {
              "file": "src/js/containers/aiKeyWords/index.less",
              "lines": 29
            },
            {
              "file": "src/js/containers/aiKeyWords/index.js",
              "lines": 8
            }
          ]
        }
      }
    ],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "keyWord",
        "label": "关键词"
      },
      {
        "key": "function",
        "label": "功能"
      },
      {
        "key": "describe",
        "label": "备注"
      }
    ],
    "fields": [
      {
        "key": "功能",
        "label": "功能",
        "type": "input"
      },
      {
        "key": "备注",
        "label": "备注",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "功能",
        "label": "功能",
        "type": "input"
      },
      {
        "key": "备注",
        "label": "备注",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "sample-geops::src/js/containers/aiKeyWords#0",
        "keyWord": "关键词-27",
        "function": "功能-56",
        "describe": "备注-57"
      },
      {
        "__id": "sample-geops::src/js/containers/aiKeyWords#1",
        "keyWord": "关键词-20",
        "function": "功能-11",
        "describe": "备注-72"
      },
      {
        "__id": "sample-geops::src/js/containers/aiKeyWords#2",
        "keyWord": "关键词-27",
        "function": "功能-10",
        "describe": "备注-19"
      },
      {
        "__id": "sample-geops::src/js/containers/aiKeyWords#3",
        "keyWord": "关键词-32",
        "function": "功能-19",
        "describe": "备注-20"
      },
      {
        "__id": "sample-geops::src/js/containers/aiKeyWords#4",
        "keyWord": "关键词-75",
        "function": "功能-40",
        "describe": "备注-53"
      },
      {
        "__id": "sample-geops::src/js/containers/aiKeyWords#5",
        "keyWord": "关键词-34",
        "function": "功能-21",
        "describe": "备注-94"
      },
      {
        "__id": "sample-geops::src/js/containers/aiKeyWords#6",
        "keyWord": "关键词-81",
        "function": "功能-70",
        "describe": "备注-27"
      },
      {
        "__id": "sample-geops::src/js/containers/aiKeyWords#7",
        "keyWord": "关键词-46",
        "function": "功能-95",
        "describe": "备注-98"
      }
    ],
    "profile": {
      "exports": [
        "URLS",
        "default"
      ],
      "imports": [
        "dva",
        "react",
        "antd",
        "axios",
        "querystring"
      ],
      "elements": [
        "Icon",
        "Popconfirm",
        "Modal"
      ],
      "props": [
        "form",
        "history",
        "children"
      ],
      "state": [
        "data",
        "pagination",
        "filter",
        "loading",
        "delLoading",
        "addLoading",
        "visible",
        "status",
        "options",
        "editData"
      ],
      "apis": [
        "get",
        "post",
        "delete"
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
        "file": "src/js/containers/aiKeyWords/main.jsx",
        "lines": 249
      },
      {
        "file": "src/js/containers/aiKeyWords/function.jsx",
        "lines": 197
      },
      {
        "file": "src/js/containers/aiKeyWords/modal.jsx",
        "lines": 81
      },
      {
        "file": "src/js/containers/aiKeyWords/service.js",
        "lines": 35
      },
      {
        "file": "src/js/containers/aiKeyWords/index.less",
        "lines": 29
      },
      {
        "file": "src/js/containers/aiKeyWords/index.js",
        "lines": 8
      }
    ],
    "confidence": 0.65
  },
  {
    "key": "sample-geops::src/js/containers/ibAdmin",
    "label": "ibAdmin",
    "name": "src/js/containers/ibAdmin",
    "page": {
      "path": "/ibadmin",
      "rawPath": "/ibadmin",
      "name": "ibAdmin",
      "kind": "other",
      "dir": "src/js/containers/ibAdmin",
      "from": "dir",
      "content": null
    },
    "modules": [
      {
        "name": "ibAdmin",
        "label": "后台管理",
        "dir": "src/js/containers/ibAdmin",
        "type": "功能目录",
        "file": "src/js/containers/ibAdmin/index.js",
        "lines": 11,
        "fileCount": 7,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.55,
        "columnCount": 3,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "dva",
            "react",
            "moment",
            "antd",
            "axios",
            "lodash",
            "qrcode.react",
            "xlsx"
          ],
          "elements": [
            "Search",
            "RangePicker",
            "Badge",
            "Icon",
            "Divider",
            "Row",
            "Col",
            "Option",
            "DatePicker"
          ],
          "props": [
            "id",
            "contractNum",
            "contractType",
            "startDate",
            "endDate",
            "name",
            "exportTokens",
            "getTokens",
            "success",
            "getAssetTypes",
            "updatedAsset",
            "resetUpdatedAsset",
            "information",
            "resetInformation",
            "getAssetInfo",
            "assetInfo",
            "contractInfos",
            "updateAssetInfo",
            "setContractInfos",
            "removeContract",
            "pageSize",
            "systemIdTokens",
            "total",
            "current"
          ],
          "state": [
            "IBstatus",
            "tubewatchScope",
            "brands"
          ],
          "apis": [
            "get"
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
              "file": "src/js/containers/ibAdmin/AssetInfoGrid.jsx",
              "lines": 400
            },
            {
              "file": "src/js/containers/ibAdmin/IBAdmin.jsx",
              "lines": 369
            },
            {
              "file": "src/js/containers/ibAdmin/ExcelUploader.jsx",
              "lines": 225
            },
            {
              "file": "src/js/containers/ibAdmin/model.js",
              "lines": 177
            },
            {
              "file": "src/js/containers/ibAdmin/ContractInfos.jsx",
              "lines": 146
            },
            {
              "file": "src/js/containers/ibAdmin/SystemIdTokensTable.jsx",
              "lines": 144
            },
            {
              "file": "src/js/containers/ibAdmin/BatchManageDevice.jsx",
              "lines": 123
            },
            {
              "file": "src/js/containers/ibAdmin/systemIdSelector/SystemIdSelector.jsx",
              "lines": 97
            },
            {
              "file": "src/js/containers/ibAdmin/systemIdTokens/model.js",
              "lines": 97
            },
            {
              "file": "src/js/containers/ibAdmin/systemIdTokens/SystemIdTokens.jsx",
              "lines": 89
            },
            {
              "file": "src/js/containers/ibAdmin/service.js",
              "lines": 67
            },
            {
              "file": "src/js/containers/ibAdmin/systemIdTokens/SystemIdTokens.less",
              "lines": 57
            },
            {
              "file": "src/js/containers/ibAdmin/systemIdSelector/model.js",
              "lines": 43
            },
            {
              "file": "src/js/containers/ibAdmin/BatchManageDevice.less",
              "lines": 28
            },
            {
              "file": "src/js/containers/ibAdmin/ExcelUploader.less",
              "lines": 28
            },
            {
              "file": "src/js/containers/ibAdmin/ContractInfos.less",
              "lines": 22
            },
            {
              "file": "src/js/containers/ibAdmin/IBAdmin.less",
              "lines": 21
            },
            {
              "file": "src/js/containers/ibAdmin/AssetInfoGrid.less",
              "lines": 19
            },
            {
              "file": "src/js/containers/ibAdmin/index.js",
              "lines": 11
            },
            {
              "file": "src/js/containers/ibAdmin/systemIdSelector/SystemIdSelector.less",
              "lines": 9
            }
          ]
        }
      }
    ],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "startDate",
        "label": "合同开始时间"
      },
      {
        "key": "endDate",
        "label": "合同结束时间"
      },
      {
        "key": "isDelete",
        "label": "是否删除"
      }
    ],
    "fields": [
      {
        "key": "startDate",
        "label": "合同开始时间",
        "type": "input"
      },
      {
        "key": "endDate",
        "label": "合同结束时间",
        "type": "input"
      },
      {
        "key": "isDelete",
        "label": "是否删除",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "startDate",
        "label": "合同开始时间",
        "type": "input"
      },
      {
        "key": "endDate",
        "label": "合同结束时间",
        "type": "input"
      },
      {
        "key": "isDelete",
        "label": "是否删除",
        "type": "input"
      }
    ],
    "actions": [
      {
        "label": "\n \n字段"
      }
    ],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "sample-geops::src/js/containers/ibAdmin#0",
        "startDate": "8月17日",
        "endDate": "9月28日",
        "isDelete": "是否删除-67"
      },
      {
        "__id": "sample-geops::src/js/containers/ibAdmin#1",
        "startDate": "11月26日",
        "endDate": "2月27日",
        "isDelete": "是否删除-28"
      },
      {
        "__id": "sample-geops::src/js/containers/ibAdmin#2",
        "startDate": "10月11日",
        "endDate": "3月26日",
        "isDelete": "是否删除-89"
      },
      {
        "__id": "sample-geops::src/js/containers/ibAdmin#3",
        "startDate": "5月12日",
        "endDate": "4月17日",
        "isDelete": "是否删除-48"
      },
      {
        "__id": "sample-geops::src/js/containers/ibAdmin#4",
        "startDate": "4月25日",
        "endDate": "9月20日",
        "isDelete": "是否删除-35"
      },
      {
        "__id": "sample-geops::src/js/containers/ibAdmin#5",
        "startDate": "11月10日",
        "endDate": "6月19日",
        "isDelete": "是否删除-52"
      },
      {
        "__id": "sample-geops::src/js/containers/ibAdmin#6",
        "startDate": "6月27日",
        "endDate": "3月14日",
        "isDelete": "是否删除-45"
      },
      {
        "__id": "sample-geops::src/js/containers/ibAdmin#7",
        "startDate": "5月12日",
        "endDate": "8月13日",
        "isDelete": "是否删除-16"
      }
    ],
    "profile": {
      "exports": [],
      "imports": [
        "dva",
        "react",
        "moment",
        "antd",
        "axios",
        "lodash",
        "qrcode.react",
        "xlsx"
      ],
      "elements": [
        "Search",
        "RangePicker",
        "Badge",
        "Icon",
        "Divider",
        "Row",
        "Col",
        "Option",
        "DatePicker"
      ],
      "props": [
        "id",
        "contractNum",
        "contractType",
        "startDate",
        "endDate",
        "name",
        "exportTokens",
        "getTokens",
        "success",
        "getAssetTypes",
        "updatedAsset",
        "resetUpdatedAsset",
        "information",
        "resetInformation",
        "getAssetInfo",
        "assetInfo",
        "contractInfos",
        "updateAssetInfo",
        "setContractInfos",
        "removeContract",
        "pageSize",
        "systemIdTokens",
        "total",
        "current"
      ],
      "state": [
        "IBstatus",
        "tubewatchScope",
        "brands"
      ],
      "apis": [
        "get"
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
        "file": "src/js/containers/ibAdmin/AssetInfoGrid.jsx",
        "lines": 400
      },
      {
        "file": "src/js/containers/ibAdmin/IBAdmin.jsx",
        "lines": 369
      },
      {
        "file": "src/js/containers/ibAdmin/ExcelUploader.jsx",
        "lines": 225
      },
      {
        "file": "src/js/containers/ibAdmin/model.js",
        "lines": 177
      },
      {
        "file": "src/js/containers/ibAdmin/ContractInfos.jsx",
        "lines": 146
      },
      {
        "file": "src/js/containers/ibAdmin/SystemIdTokensTable.jsx",
        "lines": 144
      },
      {
        "file": "src/js/containers/ibAdmin/BatchManageDevice.jsx",
        "lines": 123
      },
      {
        "file": "src/js/containers/ibAdmin/systemIdSelector/SystemIdSelector.jsx",
        "lines": 97
      },
      {
        "file": "src/js/containers/ibAdmin/systemIdTokens/model.js",
        "lines": 97
      },
      {
        "file": "src/js/containers/ibAdmin/systemIdTokens/SystemIdTokens.jsx",
        "lines": 89
      },
      {
        "file": "src/js/containers/ibAdmin/service.js",
        "lines": 67
      },
      {
        "file": "src/js/containers/ibAdmin/systemIdTokens/SystemIdTokens.less",
        "lines": 57
      },
      {
        "file": "src/js/containers/ibAdmin/systemIdSelector/model.js",
        "lines": 43
      },
      {
        "file": "src/js/containers/ibAdmin/BatchManageDevice.less",
        "lines": 28
      },
      {
        "file": "src/js/containers/ibAdmin/ExcelUploader.less",
        "lines": 28
      },
      {
        "file": "src/js/containers/ibAdmin/ContractInfos.less",
        "lines": 22
      },
      {
        "file": "src/js/containers/ibAdmin/IBAdmin.less",
        "lines": 21
      },
      {
        "file": "src/js/containers/ibAdmin/AssetInfoGrid.less",
        "lines": 19
      },
      {
        "file": "src/js/containers/ibAdmin/index.js",
        "lines": 11
      },
      {
        "file": "src/js/containers/ibAdmin/systemIdSelector/SystemIdSelector.less",
        "lines": 9
      }
    ],
    "confidence": 0.55
  },
  {
    "key": "sample-geops::src/js/containers/apmServicedesk",
    "label": "apmServicedesk",
    "name": "src/js/containers/apmServicedesk",
    "page": {
      "path": "/apmservicedesk",
      "rawPath": "/apmservicedesk",
      "name": "apmServicedesk",
      "kind": "other",
      "dir": "src/js/containers/apmServicedesk",
      "from": "dir",
      "content": null
    },
    "modules": [
      {
        "name": "apmServicedesk",
        "label": "服务层",
        "dir": "src/js/containers/apmServicedesk",
        "type": "功能目录",
        "file": "src/js/containers/apmServicedesk/index.js",
        "lines": 6,
        "fileCount": 7,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.45,
        "columnCount": 2,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "URLS",
            "default"
          ],
          "imports": [
            "dva",
            "react",
            "antd",
            "moment",
            "lodash",
            "axios"
          ],
          "elements": [
            "Tooltip",
            "Icon",
            "IssuePlatform",
            "APMIssueContent",
            "APMIssueReply",
            "LazyImage",
            "Row",
            "Col",
            "Voice",
            "Divider",
            "Reply"
          ],
          "props": [
            "getIssues",
            "issues",
            "reset",
            "getTenantOrg",
            "issue",
            "orgMap",
            "id",
            "getReplies",
            "list",
            "replyIssue",
            "loading",
            "replyMap"
          ],
          "state": [],
          "apis": [
            "get",
            "post"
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
              "file": "src/js/containers/apmServicedesk/APMServiceDesk.jsx",
              "lines": 289
            },
            {
              "file": "src/js/containers/apmServicedesk/APMServiceDesk.less",
              "lines": 148
            },
            {
              "file": "src/js/containers/apmServicedesk/model.js",
              "lines": 92
            },
            {
              "file": "src/js/containers/apmServicedesk/APMIssueContent.jsx",
              "lines": 91
            },
            {
              "file": "src/js/containers/apmServicedesk/APMIssueReply.jsx",
              "lines": 70
            },
            {
              "file": "src/js/containers/apmServicedesk/orgService.js",
              "lines": 30
            },
            {
              "file": "src/js/containers/apmServicedesk/reportService.js",
              "lines": 17
            },
            {
              "file": "src/js/containers/apmServicedesk/index.js",
              "lines": 6
            }
          ]
        }
      }
    ],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "moduleLevelOne",
        "label": "systemId"
      },
      {
        "key": "id",
        "label": "是否回复"
      }
    ],
    "fields": [
      {
        "key": "moduleLevelOne",
        "label": "systemId",
        "type": "input"
      },
      {
        "key": "id",
        "label": "是否回复",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "moduleLevelOne",
        "label": "systemId",
        "type": "input"
      },
      {
        "key": "id",
        "label": "是否回复",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [
      {
        "label": "全选"
      },
      {
        "label": "使用手册-新"
      },
      {
        "label": "全选"
      },
      {
        "label": "是"
      },
      {
        "label": "否"
      }
    ],
    "rows": [
      {
        "__id": "sample-geops::src/js/containers/apmServicedesk#0",
        "moduleLevelOne": "systemId-72",
        "id": "是否-5005"
      },
      {
        "__id": "sample-geops::src/js/containers/apmServicedesk#1",
        "moduleLevelOne": "systemId-93",
        "id": "是否-1979"
      },
      {
        "__id": "sample-geops::src/js/containers/apmServicedesk#2",
        "moduleLevelOne": "systemId-58",
        "id": "是否-3351"
      },
      {
        "__id": "sample-geops::src/js/containers/apmServicedesk#3",
        "moduleLevelOne": "systemId-23",
        "id": "是否-3398"
      },
      {
        "__id": "sample-geops::src/js/containers/apmServicedesk#4",
        "moduleLevelOne": "systemId-18",
        "id": "是否-8383"
      },
      {
        "__id": "sample-geops::src/js/containers/apmServicedesk#5",
        "moduleLevelOne": "systemId-91",
        "id": "是否-9526"
      },
      {
        "__id": "sample-geops::src/js/containers/apmServicedesk#6",
        "moduleLevelOne": "systemId-54",
        "id": "是否-9729"
      },
      {
        "__id": "sample-geops::src/js/containers/apmServicedesk#7",
        "moduleLevelOne": "systemId-69",
        "id": "是否-6421"
      }
    ],
    "profile": {
      "exports": [
        "URLS",
        "default"
      ],
      "imports": [
        "dva",
        "react",
        "antd",
        "moment",
        "lodash",
        "axios"
      ],
      "elements": [
        "Tooltip",
        "Icon",
        "IssuePlatform",
        "APMIssueContent",
        "APMIssueReply",
        "LazyImage",
        "Row",
        "Col",
        "Voice",
        "Divider",
        "Reply"
      ],
      "props": [
        "getIssues",
        "issues",
        "reset",
        "getTenantOrg",
        "issue",
        "orgMap",
        "id",
        "getReplies",
        "list",
        "replyIssue",
        "loading",
        "replyMap"
      ],
      "state": [],
      "apis": [
        "get",
        "post"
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
        "file": "src/js/containers/apmServicedesk/APMServiceDesk.jsx",
        "lines": 289
      },
      {
        "file": "src/js/containers/apmServicedesk/APMServiceDesk.less",
        "lines": 148
      },
      {
        "file": "src/js/containers/apmServicedesk/model.js",
        "lines": 92
      },
      {
        "file": "src/js/containers/apmServicedesk/APMIssueContent.jsx",
        "lines": 91
      },
      {
        "file": "src/js/containers/apmServicedesk/APMIssueReply.jsx",
        "lines": 70
      },
      {
        "file": "src/js/containers/apmServicedesk/orgService.js",
        "lines": 30
      },
      {
        "file": "src/js/containers/apmServicedesk/reportService.js",
        "lines": 17
      },
      {
        "file": "src/js/containers/apmServicedesk/index.js",
        "lines": 6
      }
    ],
    "confidence": 0.45
  },
  {
    "key": "sample-geops::src/js/containers/applog",
    "label": "applog",
    "name": "src/js/containers/applog",
    "page": {
      "path": "/applog",
      "rawPath": "/applog",
      "name": "applog",
      "kind": "other",
      "dir": "src/js/containers/applog",
      "from": "dir",
      "content": null
    },
    "modules": [
      {
        "name": "applog",
        "label": "日志",
        "dir": "src/js/containers/applog",
        "type": "功能目录",
        "file": "src/js/containers/applog/index.js",
        "lines": 6,
        "fileCount": 3,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.55,
        "columnCount": 2,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "default"
          ],
          "imports": [
            "dva",
            "react",
            "antd",
            "lodash",
            "moment"
          ],
          "elements": [],
          "props": [],
          "state": [
            "loading",
            "appdata",
            "pager",
            "logdata",
            "visible",
            "drawerVisible",
            "tabLoading",
            "userName"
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
              "file": "src/js/containers/applog/Applog.jsx",
              "lines": 210
            },
            {
              "file": "src/js/containers/applog/request.js",
              "lines": 42
            },
            {
              "file": "src/js/containers/applog/index.less",
              "lines": 20
            },
            {
              "file": "src/js/containers/applog/index.js",
              "lines": 6
            }
          ]
        }
      }
    ],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "linkURL",
        "label": "网络请求"
      },
      {
        "key": "createdDate",
        "label": "日期"
      }
    ],
    "fields": [
      {
        "key": "linkURL",
        "label": "网络请求",
        "type": "input"
      },
      {
        "key": "createdDate",
        "label": "日期",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "linkURL",
        "label": "网络请求",
        "type": "input"
      },
      {
        "key": "createdDate",
        "label": "日期",
        "type": "input"
      }
    ],
    "actions": [
      {
        "label": "viewClick(row)}>详情"
      }
    ],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "sample-geops::src/js/containers/applog#0",
        "linkURL": "网络请求-74",
        "createdDate": "5月20日"
      },
      {
        "__id": "sample-geops::src/js/containers/applog#1",
        "linkURL": "网络请求-21",
        "createdDate": "2月7日"
      },
      {
        "__id": "sample-geops::src/js/containers/applog#2",
        "linkURL": "网络请求-54",
        "createdDate": "11月6日"
      },
      {
        "__id": "sample-geops::src/js/containers/applog#3",
        "linkURL": "网络请求-83",
        "createdDate": "8月21日"
      },
      {
        "__id": "sample-geops::src/js/containers/applog#4",
        "linkURL": "网络请求-58",
        "createdDate": "1月4日"
      },
      {
        "__id": "sample-geops::src/js/containers/applog#5",
        "linkURL": "网络请求-87",
        "createdDate": "2月15日"
      },
      {
        "__id": "sample-geops::src/js/containers/applog#6",
        "linkURL": "网络请求-10",
        "createdDate": "7月22日"
      },
      {
        "__id": "sample-geops::src/js/containers/applog#7",
        "linkURL": "网络请求-23",
        "createdDate": "8月17日"
      }
    ],
    "profile": {
      "exports": [
        "default"
      ],
      "imports": [
        "dva",
        "react",
        "antd",
        "lodash",
        "moment"
      ],
      "elements": [],
      "props": [],
      "state": [
        "loading",
        "appdata",
        "pager",
        "logdata",
        "visible",
        "drawerVisible",
        "tabLoading",
        "userName"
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
        "file": "src/js/containers/applog/Applog.jsx",
        "lines": 210
      },
      {
        "file": "src/js/containers/applog/request.js",
        "lines": 42
      },
      {
        "file": "src/js/containers/applog/index.less",
        "lines": 20
      },
      {
        "file": "src/js/containers/applog/index.js",
        "lines": 6
      }
    ],
    "confidence": 0.55
  },
  {
    "key": "sample-geops::src/js/containers/aiPromptSlide",
    "label": "aiPromptSlide",
    "name": "src/js/containers/aiPromptSlide",
    "page": {
      "path": "/aipromptslide",
      "rawPath": "/aipromptslide",
      "name": "aiPromptSlide",
      "kind": "other",
      "dir": "src/js/containers/aiPromptSlide",
      "from": "dir",
      "content": null
    },
    "modules": [
      {
        "name": "aiPromptSlide",
        "label": "aiPromptSlide",
        "dir": "src/js/containers/aiPromptSlide",
        "type": "功能目录",
        "file": "src/js/containers/aiPromptSlide/index.js",
        "lines": 7,
        "fileCount": 6,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.85,
        "columnCount": 1,
        "fieldCount": 1,
        "profile": {
          "exports": [
            "URLS"
          ],
          "imports": [
            "dva",
            "react",
            "antd",
            "axios"
          ],
          "elements": [
            "Affix",
            "Tree",
            "CustomsConnectivity",
            "Popconfirm",
            "Icon"
          ],
          "props": [
            "title",
            "uploadImage",
            "opstion"
          ],
          "state": [
            "search",
            "title",
            "slideType",
            "data",
            "modalVisible",
            "editIndex",
            "currentIndex",
            "formData",
            "fileList",
            "editObj",
            "creat",
            "newObj",
            "tableHeight"
          ],
          "apis": [
            "get",
            "post",
            "delete"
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
              "file": "src/js/containers/aiPromptSlide/main.jsx",
              "lines": 314
            },
            {
              "file": "src/js/containers/aiPromptSlide/treeData.js",
              "lines": 232
            },
            {
              "file": "src/js/containers/aiPromptSlide/connectivity/connectivity.jsx",
              "lines": 183
            },
            {
              "file": "src/js/containers/aiPromptSlide/index.less",
              "lines": 24
            },
            {
              "file": "src/js/containers/aiPromptSlide/service.js",
              "lines": 22
            },
            {
              "file": "src/js/containers/aiPromptSlide/model.js",
              "lines": 21
            },
            {
              "file": "src/js/containers/aiPromptSlide/connectivity/connectivity.less",
              "lines": 20
            },
            {
              "file": "src/js/containers/aiPromptSlide/index.js",
              "lines": 7
            }
          ]
        }
      }
    ],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "title",
        "label": "问题标题"
      }
    ],
    "fields": [
      {
        "key": "f_1",
        "label": "AI示例问题",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "f_1",
        "label": "AI示例问题",
        "type": "input"
      }
    ],
    "actions": [
      {
        "label": "Delete"
      }
    ],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "sample-geops::src/js/containers/aiPromptSlide#0",
        "title": "问题标题-17"
      },
      {
        "__id": "sample-geops::src/js/containers/aiPromptSlide#1",
        "title": "问题标题-72"
      },
      {
        "__id": "sample-geops::src/js/containers/aiPromptSlide#2",
        "title": "问题标题-13"
      },
      {
        "__id": "sample-geops::src/js/containers/aiPromptSlide#3",
        "title": "问题标题-16"
      },
      {
        "__id": "sample-geops::src/js/containers/aiPromptSlide#4",
        "title": "问题标题-73"
      },
      {
        "__id": "sample-geops::src/js/containers/aiPromptSlide#5",
        "title": "问题标题-58"
      },
      {
        "__id": "sample-geops::src/js/containers/aiPromptSlide#6",
        "title": "问题标题-39"
      },
      {
        "__id": "sample-geops::src/js/containers/aiPromptSlide#7",
        "title": "问题标题-10"
      }
    ],
    "profile": {
      "exports": [
        "URLS"
      ],
      "imports": [
        "dva",
        "react",
        "antd",
        "axios"
      ],
      "elements": [
        "Affix",
        "Tree",
        "CustomsConnectivity",
        "Popconfirm",
        "Icon"
      ],
      "props": [
        "title",
        "uploadImage",
        "opstion"
      ],
      "state": [
        "search",
        "title",
        "slideType",
        "data",
        "modalVisible",
        "editIndex",
        "currentIndex",
        "formData",
        "fileList",
        "editObj",
        "creat",
        "newObj",
        "tableHeight"
      ],
      "apis": [
        "get",
        "post",
        "delete"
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
        "file": "src/js/containers/aiPromptSlide/main.jsx",
        "lines": 314
      },
      {
        "file": "src/js/containers/aiPromptSlide/treeData.js",
        "lines": 232
      },
      {
        "file": "src/js/containers/aiPromptSlide/connectivity/connectivity.jsx",
        "lines": 183
      },
      {
        "file": "src/js/containers/aiPromptSlide/index.less",
        "lines": 24
      },
      {
        "file": "src/js/containers/aiPromptSlide/service.js",
        "lines": 22
      },
      {
        "file": "src/js/containers/aiPromptSlide/model.js",
        "lines": 21
      },
      {
        "file": "src/js/containers/aiPromptSlide/connectivity/connectivity.less",
        "lines": 20
      },
      {
        "file": "src/js/containers/aiPromptSlide/index.js",
        "lines": 7
      }
    ],
    "confidence": 0.85
  },
  {
    "key": "sample-geops::src/js/containers/customslideShow",
    "label": "customslideShow",
    "name": "src/js/containers/customslideShow",
    "page": {
      "path": "/customslideshow",
      "rawPath": "/customslideshow",
      "name": "customslideShow",
      "kind": "detail",
      "dir": "src/js/containers/customslideShow",
      "from": "dir",
      "content": null
    },
    "modules": [
      {
        "name": "customslideShow",
        "label": "customslideShow",
        "dir": "src/js/containers/customslideShow",
        "type": "功能目录",
        "file": "src/js/containers/customslideShow/index.js",
        "lines": 7,
        "fileCount": 5,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.55,
        "columnCount": 1,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "URLS"
          ],
          "imports": [
            "dva",
            "react",
            "antd",
            "axios"
          ],
          "elements": [
            "Tabs",
            "TabPane",
            "CustomsConnectivity",
            "Popconfirm",
            "Icon",
            "Modal"
          ],
          "props": [
            "uploadImage",
            "opstion"
          ],
          "state": [
            "slideType",
            "tab",
            "data",
            "modalVisible",
            "editIndex",
            "currentIndex",
            "formData",
            "fileList",
            "editObj",
            "creat",
            "newObj"
          ],
          "apis": [
            "get",
            "post",
            "delete"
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
              "file": "src/js/containers/customslideShow/main.jsx",
              "lines": 299
            },
            {
              "file": "src/js/containers/customslideShow/connectivity/connectivity.jsx",
              "lines": 186
            },
            {
              "file": "src/js/containers/customslideShow/service.js",
              "lines": 22
            },
            {
              "file": "src/js/containers/customslideShow/model.js",
              "lines": 21
            },
            {
              "file": "src/js/containers/customslideShow/connectivity/connectivity.less",
              "lines": 20
            },
            {
              "file": "src/js/containers/customslideShow/index.less",
              "lines": 15
            },
            {
              "file": "src/js/containers/customslideShow/index.js",
              "lines": 7
            }
          ]
        }
      }
    ],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "title",
        "label": "标题"
      }
    ],
    "fields": [
      {
        "key": "title",
        "label": "标题",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "title",
        "label": "标题",
        "type": "input"
      }
    ],
    "actions": [
      {
        "label": "Delete"
      },
      {
        "label": "取消"
      }
    ],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "sample-geops::src/js/containers/customslideShow#0",
        "title": "标题-17"
      },
      {
        "__id": "sample-geops::src/js/containers/customslideShow#1",
        "title": "标题-44"
      },
      {
        "__id": "sample-geops::src/js/containers/customslideShow#2",
        "title": "标题-61"
      },
      {
        "__id": "sample-geops::src/js/containers/customslideShow#3",
        "title": "标题-72"
      },
      {
        "__id": "sample-geops::src/js/containers/customslideShow#4",
        "title": "标题-23"
      },
      {
        "__id": "sample-geops::src/js/containers/customslideShow#5",
        "title": "标题-50"
      },
      {
        "__id": "sample-geops::src/js/containers/customslideShow#6",
        "title": "标题-21"
      },
      {
        "__id": "sample-geops::src/js/containers/customslideShow#7",
        "title": "标题-46"
      }
    ],
    "profile": {
      "exports": [
        "URLS"
      ],
      "imports": [
        "dva",
        "react",
        "antd",
        "axios"
      ],
      "elements": [
        "Tabs",
        "TabPane",
        "CustomsConnectivity",
        "Popconfirm",
        "Icon",
        "Modal"
      ],
      "props": [
        "uploadImage",
        "opstion"
      ],
      "state": [
        "slideType",
        "tab",
        "data",
        "modalVisible",
        "editIndex",
        "currentIndex",
        "formData",
        "fileList",
        "editObj",
        "creat",
        "newObj"
      ],
      "apis": [
        "get",
        "post",
        "delete"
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
        "file": "src/js/containers/customslideShow/main.jsx",
        "lines": 299
      },
      {
        "file": "src/js/containers/customslideShow/connectivity/connectivity.jsx",
        "lines": 186
      },
      {
        "file": "src/js/containers/customslideShow/service.js",
        "lines": 22
      },
      {
        "file": "src/js/containers/customslideShow/model.js",
        "lines": 21
      },
      {
        "file": "src/js/containers/customslideShow/connectivity/connectivity.less",
        "lines": 20
      },
      {
        "file": "src/js/containers/customslideShow/index.less",
        "lines": 15
      },
      {
        "file": "src/js/containers/customslideShow/index.js",
        "lines": 7
      }
    ],
    "confidence": 0.55
  },
  {
    "key": "sample-geops::src/js/containers/mission",
    "label": "mission",
    "name": "src/js/containers/mission",
    "page": {
      "path": "/mission",
      "rawPath": "/mission",
      "name": "mission",
      "kind": "other",
      "dir": "src/js/containers/mission",
      "from": "dir",
      "content": null
    },
    "modules": [
      {
        "name": "mission",
        "label": "mission",
        "dir": "src/js/containers/mission",
        "type": "功能目录",
        "file": "src/js/containers/mission/index.js",
        "lines": 6,
        "fileCount": 4,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 1,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "URLS",
            "default"
          ],
          "imports": [
            "dva",
            "react",
            "antd",
            "axios"
          ],
          "elements": [],
          "props": [
            "deviceType",
            "postMission"
          ],
          "state": [
            "visible",
            "data",
            "deviceObj",
            "systemId",
            "pagination",
            "currentpage",
            "confirmLoading",
            "loading"
          ],
          "apis": [
            "get",
            "post"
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
              "file": "src/js/containers/mission/Main.jsx",
              "lines": 172
            },
            {
              "file": "src/js/containers/mission/model.js",
              "lines": 18
            },
            {
              "file": "src/js/containers/mission/index.less",
              "lines": 16
            },
            {
              "file": "src/js/containers/mission/service.js",
              "lines": 16
            },
            {
              "file": "src/js/containers/mission/index.js",
              "lines": 6
            }
          ]
        }
      }
    ],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "systemId",
        "label": "SystemId"
      }
    ],
    "fields": [
      {
        "key": "systemId",
        "label": "SystemId",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "systemId",
        "label": "SystemId",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "sample-geops::src/js/containers/mission#0",
        "systemId": "SystemId-72"
      },
      {
        "__id": "sample-geops::src/js/containers/mission#1",
        "systemId": "SystemId-17"
      },
      {
        "__id": "sample-geops::src/js/containers/mission#2",
        "systemId": "SystemId-18"
      },
      {
        "__id": "sample-geops::src/js/containers/mission#3",
        "systemId": "SystemId-89"
      },
      {
        "__id": "sample-geops::src/js/containers/mission#4",
        "systemId": "SystemId-62"
      },
      {
        "__id": "sample-geops::src/js/containers/mission#5",
        "systemId": "SystemId-13"
      },
      {
        "__id": "sample-geops::src/js/containers/mission#6",
        "systemId": "SystemId-18"
      },
      {
        "__id": "sample-geops::src/js/containers/mission#7",
        "systemId": "SystemId-85"
      }
    ],
    "profile": {
      "exports": [
        "URLS",
        "default"
      ],
      "imports": [
        "dva",
        "react",
        "antd",
        "axios"
      ],
      "elements": [],
      "props": [
        "deviceType",
        "postMission"
      ],
      "state": [
        "visible",
        "data",
        "deviceObj",
        "systemId",
        "pagination",
        "currentpage",
        "confirmLoading",
        "loading"
      ],
      "apis": [
        "get",
        "post"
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
        "file": "src/js/containers/mission/Main.jsx",
        "lines": 172
      },
      {
        "file": "src/js/containers/mission/model.js",
        "lines": 18
      },
      {
        "file": "src/js/containers/mission/index.less",
        "lines": 16
      },
      {
        "file": "src/js/containers/mission/service.js",
        "lines": 16
      },
      {
        "file": "src/js/containers/mission/index.js",
        "lines": 6
      }
    ],
    "confidence": 0.35
  },
  {
    "key": "sample-geops::src/js/containers/myCroton",
    "label": "myCroton",
    "name": "src/js/containers/myCroton",
    "page": {
      "path": "/mycroton",
      "rawPath": "/mycroton",
      "name": "myCroton",
      "kind": "account",
      "dir": "src/js/containers/myCroton",
      "from": "dir",
      "content": null
    },
    "modules": [
      {
        "name": "myCroton",
        "label": "myCroton",
        "dir": "src/js/containers/myCroton",
        "type": "功能目录",
        "file": "src/js/containers/myCroton/index.js",
        "lines": 32,
        "fileCount": 7,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.95,
        "columnCount": 1,
        "fieldCount": 1,
        "profile": {
          "exports": [
            "CourseManage",
            "PublishCourse",
            "HotSearch",
            "PublishContext",
            "getTree",
            "UploadImage",
            "UploadFile",
            "Preview",
            "PushMessage",
            "PubTime",
            "Tips",
            "IBMessage",
            "Source",
            "Tags",
            "DeviceRelation",
            "Channel"
          ],
          "imports": [
            "dva",
            "react",
            "moment",
            "antd",
            "axios"
          ],
          "elements": [
            "Spin",
            "Radio",
            "MediaPostSendSelector",
            "Drawer",
            "IBMessageTable",
            "IBMessages"
          ],
          "props": [
            "mainchannel",
            "getmainChannel",
            "channel3",
            "getChannel3",
            "subchannel",
            "getChannel2",
            "onTaskTableChange",
            "form",
            "getEditData",
            "getFileName",
            "getTags"
          ],
          "state": [
            "channelOptions",
            "channel2Options",
            "channel3Options",
            "publishedDate",
            "selectModality",
            "picture",
            "image",
            "editData",
            "submitLoading",
            "submitDisabled",
            "videoText",
            "IsGetFeedBack",
            "showPreview",
            "previewSrc",
            "previewid",
            "buttonWidth",
            "activeTab",
            "data",
            "mainChannelOption",
            "subChannelOption",
            "Channel3Option",
            "loading",
            "uploadPicture",
            "uploadFile"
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
              "file": "src/js/containers/myCroton/courseManage/courseTable.jsx",
              "lines": 724
            },
            {
              "file": "src/js/containers/myCroton/publishCourse/courseForm.jsx",
              "lines": 692
            },
            {
              "file": "src/js/containers/myCroton/publishCourse/publishCourse.jsx",
              "lines": 351
            },
            {
              "file": "src/js/containers/myCroton/publishCourse/FormComponent/IBMessage.jsx",
              "lines": 298
            },
            {
              "file": "src/js/containers/myCroton/publishCourse/FormComponent/channel.jsx",
              "lines": 231
            },
            {
              "file": "src/js/containers/myCroton/hotSearch/hotSearch.jsx",
              "lines": 194
            },
            {
              "file": "src/js/containers/myCroton/publishCourse/FormComponent/DeviceRelation.jsx",
              "lines": 194
            },
            {
              "file": "src/js/containers/myCroton/publishCourse/FormComponent/Tips.jsx",
              "lines": 174
            },
            {
              "file": "src/js/containers/myCroton/courseManage/courseManage.jsx",
              "lines": 171
            },
            {
              "file": "src/js/containers/myCroton/publishCourse/FormComponent/uploadFile.jsx",
              "lines": 163
            },
            {
              "file": "src/js/containers/myCroton/publishCourse/FormComponent/uploadImage.jsx",
              "lines": 138
            },
            {
              "file": "src/js/containers/myCroton/publishCourse/FormComponent/pushMessage.jsx",
              "lines": 130
            },
            {
              "file": "src/js/containers/myCroton/publishCourse/FormComponent/IBMessageTable.jsx",
              "lines": 126
            },
            {
              "file": "src/js/containers/myCroton/publishCourse/FormComponent/source.jsx",
              "lines": 124
            },
            {
              "file": "src/js/containers/myCroton/publishCourse/FormComponent/PubTime.jsx",
              "lines": 93
            },
            {
              "file": "src/js/containers/myCroton/publishCourse/FormComponent/Tags.jsx",
              "lines": 88
            },
            {
              "file": "src/js/containers/myCroton/service.js",
              "lines": 72
            },
            {
              "file": "src/js/containers/myCroton/model.js",
              "lines": 55
            },
            {
              "file": "src/js/containers/myCroton/publishCourse/model.js",
              "lines": 39
            },
            {
              "file": "src/js/containers/myCroton/croton.less",
              "lines": 34
            },
            {
              "file": "src/js/containers/myCroton/index.js",
              "lines": 32
            },
            {
              "file": "src/js/containers/myCroton/publishCourse/FormComponent/index.js",
              "lines": 26
            },
            {
              "file": "src/js/containers/myCroton/hotSearch/model.js",
              "lines": 25
            },
            {
              "file": "src/js/containers/myCroton/publishCourse/FormComponent/preview.jsx",
              "lines": 23
            },
            {
              "file": "src/js/containers/myCroton/courseManage/model.js",
              "lines": 16
            },
            {
              "file": "src/js/containers/myCroton/hotSearch/hotSearch.less",
              "lines": 13
            }
          ]
        }
      }
    ],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "id",
        "label": "任务ID"
      }
    ],
    "fields": [
      {
        "key": "是否配置IB消息",
        "label": "是否配置IB消息",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "是否配置IB消息",
        "label": "是否配置IB消息",
        "type": "input"
      }
    ],
    "actions": [
      {
        "label": "callback(record.id)}>\n          查看"
      }
    ],
    "options": [],
    "metrics": [
      {
        "label": "文章"
      },
      {
        "label": "手册"
      },
      {
        "label": "短视频"
      },
      {
        "label": "直播"
      }
    ],
    "rows": [
      {
        "__id": "sample-geops::src/js/containers/myCroton#0",
        "id": "任务-2624"
      },
      {
        "__id": "sample-geops::src/js/containers/myCroton#1",
        "id": "任务-3544"
      },
      {
        "__id": "sample-geops::src/js/containers/myCroton#2",
        "id": "任务-6509"
      },
      {
        "__id": "sample-geops::src/js/containers/myCroton#3",
        "id": "任务-6402"
      },
      {
        "__id": "sample-geops::src/js/containers/myCroton#4",
        "id": "任务-8255"
      },
      {
        "__id": "sample-geops::src/js/containers/myCroton#5",
        "id": "任务-4950"
      },
      {
        "__id": "sample-geops::src/js/containers/myCroton#6",
        "id": "任务-3486"
      },
      {
        "__id": "sample-geops::src/js/containers/myCroton#7",
        "id": "任务-2691"
      }
    ],
    "profile": {
      "exports": [
        "CourseManage",
        "PublishCourse",
        "HotSearch",
        "PublishContext",
        "getTree",
        "UploadImage",
        "UploadFile",
        "Preview",
        "PushMessage",
        "PubTime",
        "Tips",
        "IBMessage",
        "Source",
        "Tags",
        "DeviceRelation",
        "Channel"
      ],
      "imports": [
        "dva",
        "react",
        "moment",
        "antd",
        "axios"
      ],
      "elements": [
        "Spin",
        "Radio",
        "MediaPostSendSelector",
        "Drawer",
        "IBMessageTable",
        "IBMessages"
      ],
      "props": [
        "mainchannel",
        "getmainChannel",
        "channel3",
        "getChannel3",
        "subchannel",
        "getChannel2",
        "onTaskTableChange",
        "form",
        "getEditData",
        "getFileName",
        "getTags"
      ],
      "state": [
        "channelOptions",
        "channel2Options",
        "channel3Options",
        "publishedDate",
        "selectModality",
        "picture",
        "image",
        "editData",
        "submitLoading",
        "submitDisabled",
        "videoText",
        "IsGetFeedBack",
        "showPreview",
        "previewSrc",
        "previewid",
        "buttonWidth",
        "activeTab",
        "data",
        "mainChannelOption",
        "subChannelOption",
        "Channel3Option",
        "loading",
        "uploadPicture",
        "uploadFile"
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
        "file": "src/js/containers/myCroton/courseManage/courseTable.jsx",
        "lines": 724
      },
      {
        "file": "src/js/containers/myCroton/publishCourse/courseForm.jsx",
        "lines": 692
      },
      {
        "file": "src/js/containers/myCroton/publishCourse/publishCourse.jsx",
        "lines": 351
      },
      {
        "file": "src/js/containers/myCroton/publishCourse/FormComponent/IBMessage.jsx",
        "lines": 298
      },
      {
        "file": "src/js/containers/myCroton/publishCourse/FormComponent/channel.jsx",
        "lines": 231
      },
      {
        "file": "src/js/containers/myCroton/hotSearch/hotSearch.jsx",
        "lines": 194
      },
      {
        "file": "src/js/containers/myCroton/publishCourse/FormComponent/DeviceRelation.jsx",
        "lines": 194
      },
      {
        "file": "src/js/containers/myCroton/publishCourse/FormComponent/Tips.jsx",
        "lines": 174
      },
      {
        "file": "src/js/containers/myCroton/courseManage/courseManage.jsx",
        "lines": 171
      },
      {
        "file": "src/js/containers/myCroton/publishCourse/FormComponent/uploadFile.jsx",
        "lines": 163
      },
      {
        "file": "src/js/containers/myCroton/publishCourse/FormComponent/uploadImage.jsx",
        "lines": 138
      },
      {
        "file": "src/js/containers/myCroton/publishCourse/FormComponent/pushMessage.jsx",
        "lines": 130
      },
      {
        "file": "src/js/containers/myCroton/publishCourse/FormComponent/IBMessageTable.jsx",
        "lines": 126
      },
      {
        "file": "src/js/containers/myCroton/publishCourse/FormComponent/source.jsx",
        "lines": 124
      },
      {
        "file": "src/js/containers/myCroton/publishCourse/FormComponent/PubTime.jsx",
        "lines": 93
      },
      {
        "file": "src/js/containers/myCroton/publishCourse/FormComponent/Tags.jsx",
        "lines": 88
      },
      {
        "file": "src/js/containers/myCroton/service.js",
        "lines": 72
      },
      {
        "file": "src/js/containers/myCroton/model.js",
        "lines": 55
      },
      {
        "file": "src/js/containers/myCroton/publishCourse/model.js",
        "lines": 39
      },
      {
        "file": "src/js/containers/myCroton/croton.less",
        "lines": 34
      },
      {
        "file": "src/js/containers/myCroton/index.js",
        "lines": 32
      },
      {
        "file": "src/js/containers/myCroton/publishCourse/FormComponent/index.js",
        "lines": 26
      },
      {
        "file": "src/js/containers/myCroton/hotSearch/model.js",
        "lines": 25
      },
      {
        "file": "src/js/containers/myCroton/publishCourse/FormComponent/preview.jsx",
        "lines": 23
      },
      {
        "file": "src/js/containers/myCroton/courseManage/model.js",
        "lines": 16
      },
      {
        "file": "src/js/containers/myCroton/hotSearch/hotSearch.less",
        "lines": 13
      }
    ],
    "confidence": 0.95
  },
  {
    "key": "sample-geops::components",
    "label": "components",
    "name": "components",
    "page": null,
    "modules": [
      {
        "name": "Article",
        "label": "Article",
        "dir": "src/js/components/Article",
        "type": "单页组件",
        "file": "src/js/components/Article.jsx",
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
          "dirFiles": []
        }
      },
      {
        "name": "LazyImage",
        "label": "LazyImage",
        "dir": "src/js/components/LazyImage",
        "type": "单页组件",
        "file": "src/js/components/LazyImage.jsx",
        "lines": 88,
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
            "lodash"
          ],
          "elements": [],
          "props": [
            "eager",
            "innerScroll",
            "className"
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
        "name": "RegionSelector",
        "label": "RegionSelector",
        "dir": "src/js/components/RegionSelector",
        "type": "单页组件",
        "file": "src/js/components/RegionSelector.jsx",
        "lines": 32,
        "fileCount": 1,
        "empty": "",
        "pattern": "form-editor",
        "patternLabel": "表单编辑",
        "confidence": 0.3,
        "columnCount": 0,
        "fieldCount": 1,
        "profile": {
          "exports": [
            "RegionSelector",
            "default"
          ],
          "imports": [
            "react",
            "antd"
          ],
          "elements": [
            "Option"
          ],
          "props": [
            "onChange",
            "className",
            "value"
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
        "name": "SearchFilter",
        "label": "检索",
        "dir": "src/js/components/SearchFilter",
        "type": "单页组件",
        "file": "src/js/components/SearchFilter.jsx",
        "lines": 41,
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
          "elements": [],
          "props": [
            "onSearch",
            "placeholder"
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
        "name": "Tags",
        "label": "Tags",
        "dir": "src/js/components/Tags",
        "type": "单页组件",
        "file": "src/js/components/Tags.jsx",
        "lines": 114,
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
            "dva",
            "antd",
            "rc-tween-one"
          ],
          "elements": [
            "Tag"
          ],
          "props": [
            "tags",
            "saveTags"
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
        "name": "Voice",
        "label": "Voice",
        "dir": "src/js/components/Voice",
        "type": "单页组件",
        "file": "src/js/components/Voice.jsx",
        "lines": 102,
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
            "antd"
          ],
          "elements": [],
          "props": [
            "src"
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
        "name": "Article",
        "label": "Article",
        "dir": "src/js/components/Article.jsx",
        "type": "自研组件",
        "file": "src/js/components/Article.jsx",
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
          "dirFiles": []
        }
      },
      {
        "name": "LazyImage",
        "label": "LazyImage",
        "dir": "src/js/components/LazyImage.jsx",
        "type": "自研组件",
        "file": "src/js/components/LazyImage.jsx",
        "lines": 88,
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
            "lodash"
          ],
          "elements": [],
          "props": [
            "eager",
            "innerScroll",
            "className"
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
        "name": "RegionSelector",
        "label": "RegionSelector",
        "dir": "src/js/components/RegionSelector.jsx",
        "type": "自研组件",
        "file": "src/js/components/RegionSelector.jsx",
        "lines": 32,
        "fileCount": 1,
        "empty": "",
        "pattern": "form-editor",
        "patternLabel": "表单编辑",
        "confidence": 0.3,
        "columnCount": 0,
        "fieldCount": 1,
        "profile": {
          "exports": [
            "RegionSelector",
            "default"
          ],
          "imports": [
            "react",
            "antd"
          ],
          "elements": [
            "Option"
          ],
          "props": [
            "onChange",
            "className",
            "value"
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
        "name": "SearchFilter",
        "label": "检索",
        "dir": "src/js/components/SearchFilter.jsx",
        "type": "自研组件",
        "file": "src/js/components/SearchFilter.jsx",
        "lines": 41,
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
          "elements": [],
          "props": [
            "onSearch",
            "placeholder"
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
        "name": "Tags",
        "label": "Tags",
        "dir": "src/js/components/Tags.jsx",
        "type": "自研组件",
        "file": "src/js/components/Tags.jsx",
        "lines": 114,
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
            "dva",
            "antd",
            "rc-tween-one"
          ],
          "elements": [
            "Tag"
          ],
          "props": [
            "tags",
            "saveTags"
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
        "name": "Voice",
        "label": "Voice",
        "dir": "src/js/components/Voice.jsx",
        "type": "自研组件",
        "file": "src/js/components/Voice.jsx",
        "lines": 102,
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
            "antd"
          ],
          "elements": [],
          "props": [
            "src"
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
    "patternLabel": "通用页面",
    "columns": [],
    "fields": [
      {
        "key": "msgKey",
        "label": "msg 键值",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "msgKey",
        "label": "msg 键值",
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
        "RegionSelector"
      ],
      "imports": [
        "react",
        "lodash",
        "antd",
        "dva",
        "rc-tween-one"
      ],
      "elements": [
        "Option",
        "Tag"
      ],
      "props": [
        "eager",
        "innerScroll",
        "className",
        "onChange",
        "value",
        "onSearch",
        "placeholder",
        "tags",
        "saveTags",
        "src"
      ],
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
    "confidence": 0.05
  },
  {
    "key": "sample-geops::src/js/containers/wechatexternal",
    "label": "wechatexternal",
    "name": "src/js/containers/wechatexternal",
    "page": {
      "path": "/wechatexternal",
      "rawPath": "/wechatexternal",
      "name": "wechatexternal",
      "kind": "other",
      "dir": "src/js/containers/wechatexternal",
      "from": "dir",
      "content": null
    },
    "modules": [
      {
        "name": "wechatexternal",
        "label": "wechatexternal",
        "dir": "src/js/containers/wechatexternal",
        "type": "功能目录",
        "file": "src/js/containers/wechatexternal/index.js",
        "lines": 12,
        "fileCount": 7,
        "empty": "",
        "pattern": "form-editor",
        "patternLabel": "表单编辑",
        "confidence": 0.3,
        "columnCount": 0,
        "fieldCount": 1,
        "profile": {
          "exports": [
            "WechatExternal",
            "URLS",
            "EditButton",
            "UploadButton",
            "PreviewButton",
            "SendButton",
            "RemoveButton",
            "default"
          ],
          "imports": [
            "dva",
            "lodash",
            "moment",
            "react",
            "react-router-dom",
            "antd",
            "axios"
          ],
          "elements": [
            "MediaPostPreview",
            "Row",
            "Col",
            "PostCard",
            "Pagination",
            "Link",
            "Tabs",
            "Modal",
            "Divider",
            "RadioGroup",
            "Radio",
            "MediaPostSendGroup",
            "Tooltip",
            "Icon",
            "Popconfirm"
          ],
          "props": [
            "getAllPosts",
            "getTemplate",
            "uploadPost",
            "removePost",
            "posts",
            "previewPost",
            "sendPost",
            "template",
            "sentPostId",
            "resetSentPostId",
            "getSystemRoles",
            "getTenants",
            "getRemainTimes",
            "resetGroupPeople",
            "groupPeople",
            "onModalConfirm",
            "visible",
            "onModalClose",
            "remainTimes",
            "getOrgInfo",
            "getPeopleFromOrg",
            "removeGroupPeople",
            "location",
            "postId"
          ],
          "state": [],
          "apis": [
            "get",
            "fetch",
            "put",
            "post"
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
              "file": "src/js/containers/wechatexternal/WechatExternal.jsx",
              "lines": 167
            },
            {
              "file": "src/js/containers/wechatexternal/wechatService.js",
              "lines": 157
            },
            {
              "file": "src/js/containers/wechatexternal/ExternalPostSendSelector.jsx",
              "lines": 131
            },
            {
              "file": "src/js/containers/wechatexternal/sendOptionsModel.js",
              "lines": 83
            },
            {
              "file": "src/js/containers/wechatexternal/MediaPostListActions.jsx",
              "lines": 49
            },
            {
              "file": "src/js/containers/wechatexternal/orgService.js",
              "lines": 25
            },
            {
              "file": "src/js/containers/wechatexternal/weditor.js",
              "lines": 22
            },
            {
              "file": "src/js/containers/wechatexternal/index.js",
              "lines": 12
            }
          ]
        }
      }
    ],
    "pattern": "form-editor",
    "patternLabel": "表单编辑",
    "columns": [],
    "fields": [
      {
        "key": "f_1",
        "label": "微信号",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "f_1",
        "label": "微信号",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [],
    "profile": {
      "exports": [
        "WechatExternal",
        "URLS",
        "EditButton",
        "UploadButton",
        "PreviewButton",
        "SendButton",
        "RemoveButton",
        "default"
      ],
      "imports": [
        "dva",
        "lodash",
        "moment",
        "react",
        "react-router-dom",
        "antd",
        "axios"
      ],
      "elements": [
        "MediaPostPreview",
        "Row",
        "Col",
        "PostCard",
        "Pagination",
        "Link",
        "Tabs",
        "Modal",
        "Divider",
        "RadioGroup",
        "Radio",
        "MediaPostSendGroup",
        "Tooltip",
        "Icon",
        "Popconfirm"
      ],
      "props": [
        "getAllPosts",
        "getTemplate",
        "uploadPost",
        "removePost",
        "posts",
        "previewPost",
        "sendPost",
        "template",
        "sentPostId",
        "resetSentPostId",
        "getSystemRoles",
        "getTenants",
        "getRemainTimes",
        "resetGroupPeople",
        "groupPeople",
        "onModalConfirm",
        "visible",
        "onModalClose",
        "remainTimes",
        "getOrgInfo",
        "getPeopleFromOrg",
        "removeGroupPeople",
        "location",
        "postId"
      ],
      "state": [],
      "apis": [
        "get",
        "fetch",
        "put",
        "post"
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
        "file": "src/js/containers/wechatexternal/WechatExternal.jsx",
        "lines": 167
      },
      {
        "file": "src/js/containers/wechatexternal/wechatService.js",
        "lines": 157
      },
      {
        "file": "src/js/containers/wechatexternal/ExternalPostSendSelector.jsx",
        "lines": 131
      },
      {
        "file": "src/js/containers/wechatexternal/sendOptionsModel.js",
        "lines": 83
      },
      {
        "file": "src/js/containers/wechatexternal/MediaPostListActions.jsx",
        "lines": 49
      },
      {
        "file": "src/js/containers/wechatexternal/orgService.js",
        "lines": 25
      },
      {
        "file": "src/js/containers/wechatexternal/weditor.js",
        "lines": 22
      },
      {
        "file": "src/js/containers/wechatexternal/index.js",
        "lines": 12
      }
    ],
    "confidence": 0.3
  },
  {
    "key": "sample-geops::src/js/containers/login",
    "label": "源码档案",
    "name": "源码档案",
    "page": null,
    "modules": [
      {
        "name": "aiMaxKb",
        "label": "aiMaxKb",
        "dir": "src/js/containers/aiMaxKb",
        "type": "功能目录",
        "file": "src/js/containers/aiMaxKb/index.js",
        "lines": 15,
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
            "dva"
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
              "file": "src/js/containers/aiMaxKb/index.js",
              "lines": 15
            }
          ]
        }
      },
      {
        "name": "icons",
        "label": "icons",
        "dir": "src/js/containers/icons",
        "type": "功能目录",
        "file": "src/js/containers/icons/index.js",
        "lines": 7,
        "fileCount": 4,
        "empty": "",
        "pattern": "form-editor",
        "patternLabel": "表单编辑",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "URLS"
          ],
          "imports": [
            "dva",
            "react",
            "antd",
            "masonry-layout",
            "axios"
          ],
          "elements": [
            "Spin",
            "Tabs",
            "TabPane",
            "UsIcons",
            "Modal"
          ],
          "props": [
            "tabkey",
            "iconsType"
          ],
          "state": [
            "tab",
            "loading",
            "confirmLoading",
            "modalvisible",
            "deviceType",
            "iconsType",
            "showCustom"
          ],
          "apis": [
            "get",
            "put"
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
              "file": "src/js/containers/icons/UsIcons.jsx",
              "lines": 502
            },
            {
              "file": "src/js/containers/icons/Icons.jsx",
              "lines": 201
            },
            {
              "file": "src/js/containers/icons/index.less",
              "lines": 147
            },
            {
              "file": "src/js/containers/icons/service.js",
              "lines": 9
            },
            {
              "file": "src/js/containers/icons/index.js",
              "lines": 7
            }
          ]
        }
      },
      {
        "name": "login",
        "label": "登录",
        "dir": "src/js/containers/login",
        "type": "功能目录",
        "file": "src/js/containers/login/index.jsx",
        "lines": 138,
        "fileCount": 2,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "URLs"
          ],
          "imports": [
            "react",
            "dva",
            "axios"
          ],
          "elements": [],
          "props": [],
          "state": [],
          "apis": [
            "post",
            "get"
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
              "file": "src/js/containers/login/index.jsx",
              "lines": 138
            },
            {
              "file": "src/js/containers/login/index.less",
              "lines": 65
            },
            {
              "file": "src/js/containers/login/service.js",
              "lines": 21
            }
          ]
        }
      },
      {
        "name": "mvsPosts",
        "label": "mvsPosts",
        "dir": "src/js/containers/mvsPosts",
        "type": "功能目录",
        "file": "src/js/containers/mvsPosts/index.js",
        "lines": 10,
        "fileCount": 6,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "URLS",
            "default"
          ],
          "imports": [
            "dva",
            "react",
            "antd",
            "axios"
          ],
          "elements": [
            "Row",
            "Col",
            "TenantSelector",
            "UserSelector",
            "Option"
          ],
          "props": [
            "result",
            "resetResult",
            "setMvsData",
            "subUserName",
            "subTenantUid",
            "mainUserUid",
            "subUid",
            "orgUid",
            "getUserInfos",
            "onChange",
            "value",
            "title",
            "userInfos"
          ],
          "state": [],
          "apis": [
            "get",
            "post"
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
              "file": "src/js/containers/mvsPosts/GeOpsMvsPosts.jsx",
              "lines": 110
            },
            {
              "file": "src/js/containers/mvsPosts/userSelector/UserSelector.jsx",
              "lines": 63
            },
            {
              "file": "src/js/containers/mvsPosts/GeOpsMvsPosts.less",
              "lines": 39
            },
            {
              "file": "src/js/containers/mvsPosts/model.js",
              "lines": 31
            },
            {
              "file": "src/js/containers/mvsPosts/userSelector/model.js",
              "lines": 29
            },
            {
              "file": "src/js/containers/mvsPosts/service.js",
              "lines": 17
            },
            {
              "file": "src/js/containers/mvsPosts/index.js",
              "lines": 10
            },
            {
              "file": "src/js/containers/mvsPosts/userSelector/UserSelector.less",
              "lines": 5
            }
          ]
        }
      },
      {
        "name": "notFound",
        "label": "notFound",
        "dir": "src/js/containers/notFound",
        "type": "功能目录",
        "file": "src/js/containers/notFound/NotFound.jsx",
        "lines": 6,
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
            "react-router-dom"
          ],
          "elements": [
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
          "dirFiles": [
            {
              "file": "src/js/containers/notFound/NotFound.jsx",
              "lines": 6
            },
            {
              "file": "src/js/containers/notFound/notFound.less",
              "lines": 3
            }
          ]
        }
      },
      {
        "name": "permission",
        "label": "permission",
        "dir": "src/js/containers/permission",
        "type": "功能目录",
        "file": "src/js/containers/permission/Permission.jsx",
        "lines": 73,
        "fileCount": 2,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "URLS"
          ],
          "imports": [
            "react",
            "antd",
            "axios"
          ],
          "elements": [],
          "props": [],
          "state": [
            "selected",
            "name",
            "id"
          ],
          "apis": [
            "get",
            "put"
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
              "file": "src/js/containers/permission/Permission.jsx",
              "lines": 73
            },
            {
              "file": "src/js/containers/permission/permission.less",
              "lines": 16
            },
            {
              "file": "src/js/containers/permission/service.js",
              "lines": 13
            }
          ]
        }
      },
      {
        "name": "usIcons",
        "label": "usIcons",
        "dir": "src/js/containers/usIcons",
        "type": "功能目录",
        "file": "src/js/containers/usIcons/index.js",
        "lines": 8,
        "fileCount": 4,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "URLS",
            "default"
          ],
          "imports": [
            "dva",
            "react",
            "antd",
            "masonry-layout",
            "axios"
          ],
          "elements": [],
          "props": [
            "getImgList",
            "saveIcons"
          ],
          "state": [],
          "apis": [
            "post",
            "put",
            "get"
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
              "file": "src/js/containers/usIcons/UsIcons.jsx",
              "lines": 501
            },
            {
              "file": "src/js/containers/usIcons/UsIcons.less",
              "lines": 145
            },
            {
              "file": "src/js/containers/usIcons/service.js",
              "lines": 28
            },
            {
              "file": "src/js/containers/usIcons/model.js",
              "lines": 25
            },
            {
              "file": "src/js/containers/usIcons/index.js",
              "lines": 8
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
        "file": "src/js/containers/aiMaxKb/index.js",
        "lines": 15
      },
      {
        "file": "src/js/containers/icons/UsIcons.jsx",
        "lines": 502
      },
      {
        "file": "src/js/containers/icons/Icons.jsx",
        "lines": 201
      },
      {
        "file": "src/js/containers/icons/index.less",
        "lines": 147
      },
      {
        "file": "src/js/containers/icons/service.js",
        "lines": 9
      },
      {
        "file": "src/js/containers/icons/index.js",
        "lines": 7
      },
      {
        "file": "src/js/containers/login/index.jsx",
        "lines": 138
      },
      {
        "file": "src/js/containers/login/index.less",
        "lines": 65
      },
      {
        "file": "src/js/containers/login/service.js",
        "lines": 21
      },
      {
        "file": "src/js/containers/mvsPosts/GeOpsMvsPosts.jsx",
        "lines": 110
      },
      {
        "file": "src/js/containers/mvsPosts/userSelector/UserSelector.jsx",
        "lines": 63
      },
      {
        "file": "src/js/containers/mvsPosts/GeOpsMvsPosts.less",
        "lines": 39
      },
      {
        "file": "src/js/containers/mvsPosts/model.js",
        "lines": 31
      },
      {
        "file": "src/js/containers/mvsPosts/userSelector/model.js",
        "lines": 29
      },
      {
        "file": "src/js/containers/mvsPosts/service.js",
        "lines": 17
      },
      {
        "file": "src/js/containers/mvsPosts/index.js",
        "lines": 10
      },
      {
        "file": "src/js/containers/mvsPosts/userSelector/UserSelector.less",
        "lines": 5
      },
      {
        "file": "src/js/containers/notFound/NotFound.jsx",
        "lines": 6
      },
      {
        "file": "src/js/containers/notFound/notFound.less",
        "lines": 3
      },
      {
        "file": "src/js/containers/permission/Permission.jsx",
        "lines": 73
      },
      {
        "file": "src/js/containers/permission/permission.less",
        "lines": 16
      },
      {
        "file": "src/js/containers/permission/service.js",
        "lines": 13
      },
      {
        "file": "src/js/containers/usIcons/UsIcons.jsx",
        "lines": 501
      },
      {
        "file": "src/js/containers/usIcons/UsIcons.less",
        "lines": 145
      },
      {
        "file": "src/js/containers/usIcons/service.js",
        "lines": 28
      },
      {
        "file": "src/js/containers/usIcons/model.js",
        "lines": 25
      },
      {
        "file": "src/js/containers/usIcons/index.js",
        "lines": 8
      }
    ],
    "confidence": 0,
    "aliases": [
      {
        "key": "sample-geops::src/js/containers/icons",
        "name": "src/js/containers/icons",
        "label": "icons",
        "path": "/icons",
        "dir": "src/js/containers/icons",
        "modules": 1
      },
      {
        "key": "sample-geops::src/js/containers/login",
        "name": "src/js/containers/login",
        "label": "login",
        "path": "/login",
        "dir": "src/js/containers/login",
        "modules": 1
      },
      {
        "key": "sample-geops::src/js/containers/mvsPosts",
        "name": "src/js/containers/mvsPosts",
        "label": "mvsPosts",
        "path": "/mvsposts",
        "dir": "src/js/containers/mvsPosts",
        "modules": 1
      },
      {
        "key": "sample-geops::src/js/containers/notFound",
        "name": "src/js/containers/notFound",
        "label": "notFound",
        "path": "/notfound",
        "dir": "src/js/containers/notFound",
        "modules": 1
      },
      {
        "key": "sample-geops::src/js/containers/permission",
        "name": "src/js/containers/permission",
        "label": "permission",
        "path": "/permission",
        "dir": "src/js/containers/permission",
        "modules": 1
      },
      {
        "key": "sample-geops::src/js/containers/usIcons",
        "name": "src/js/containers/usIcons",
        "label": "usIcons",
        "path": "/usicons",
        "dir": "src/js/containers/usIcons",
        "modules": 1
      }
    ],
    "family": "archive",
    "familyLabel": "源码档案",
    "archive": true
  }
]

/** 按 UI 形态分组，便于页面分区展示 */
export const SAMPLEGEOPS_BY_PATTERN = SAMPLEGEOPS_DOMAINS.reduce((acc, d) => {
  const key = d.patternLabel || '通用页面'
  if (!acc[key]) acc[key] = []
  acc[key].push(d)
  return acc
}, {})

/** 查单个业务域（按 key） */
export function SAMPLEGEOPS_findDomain(key) {
  return SAMPLEGEOPS_DOMAINS.find((d) => d.key === key) || null
}

export default {
  project: SAMPLEGEOPS_PROJECT,
  domains: SAMPLEGEOPS_DOMAINS,
  byPattern: SAMPLEGEOPS_BY_PATTERN,
}
