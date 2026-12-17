/**
 * data/legacy/sample-county-dashboard2.js · sample-county-dashboard2 存量功能内容层
 * ===============================================================
 * 脱敏重实现自存量项目 sample-county-dashboard2（React / Ant Design / ECharts / 二维码）。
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
export const SAMPLECOUNTYDASHBOARD2_PROJECT = {
  name: "sample-county-dashboard2",
  slug: "sample-county-dashboard2",
  stack: ["React","Ant Design","ECharts","二维码"],
  source: "front-end",
  sourceLabel: "前端项目库",
  description: "sample-county-dashboard2",
  domainCount: 5,
  moduleCount: 31,
}

/** 业务域清单：每个域是一张能筛选、能增删改的表 */
export const SAMPLECOUNTYDASHBOARD2_DOMAINS = [
  {
    "key": "sample-county-dashboard2::src/routes/entrypage",
    "label": "entrypage",
    "name": "src/routes/entrypage",
    "page": {
      "path": "/entrypage",
      "rawPath": "/entrypage",
      "name": "entrypage",
      "kind": "other",
      "dir": "src/routes/entrypage",
      "from": "dir",
      "content": {
        "labels": [],
        "stateKeys": [],
        "actions": [],
        "enums": [],
        "actionFns": [],
        "components": [
          {
            "name": "Style",
            "from": "./index.less"
          },
          {
            "name": "Device",
            "from": "./device/index"
          },
          {
            "name": "Scannum",
            "from": "./scanNum/index"
          },
          {
            "name": "Trendchart",
            "from": "./trendChart/index"
          },
          {
            "name": "Keytech",
            "from": "./keyTech/index"
          },
          {
            "name": "ScanPosition",
            "from": "./ScanPosition/index"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "entrypage",
        "label": "entrypage",
        "dir": "src/routes/entrypage",
        "type": "功能目录",
        "file": "src/routes/entrypage/keyTech/index.js",
        "lines": 111,
        "fileCount": 7,
        "empty": "",
        "pattern": "dashboard",
        "patternLabel": "仪表盘",
        "confidence": 0.35,
        "columnCount": 7,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "default"
          ],
          "imports": [
            "react",
            "echarts-for-react",
            "antd",
            "echarts"
          ],
          "elements": [
            "Card",
            "Spin",
            "PieHeadChart",
            "PiePelvisChart",
            "PieSpineChart",
            "PieShoulderChart",
            "PieRibsChart",
            "PieAldomenChart",
            "PieExtremityChart",
            "ReactEcharts",
            "Device",
            "Scannum",
            "Trendchart",
            "ScanPosition",
            "Keytech"
          ],
          "props": [],
          "state": [
            "loading",
            "tab",
            "deviceInfo"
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
              "file": "src/routes/entrypage/img/human.png",
              "lines": 1164
            },
            {
              "file": "src/routes/entrypage/ScanPosition/pieSpineChart.js",
              "lines": 244
            },
            {
              "file": "src/routes/entrypage/ScanPosition/index.less",
              "lines": 203
            },
            {
              "file": "src/routes/entrypage/ScanPosition/piePelvisChart.js",
              "lines": 171
            },
            {
              "file": "src/routes/entrypage/ScanPosition/PieShoulderChart.js",
              "lines": 165
            },
            {
              "file": "src/routes/entrypage/ScanPosition/PieExtremityChart.js",
              "lines": 162
            },
            {
              "file": "src/routes/entrypage/ScanPosition/PieRibsChart.js",
              "lines": 162
            },
            {
              "file": "src/routes/entrypage/ScanPosition/PieAldomenChart.js",
              "lines": 161
            },
            {
              "file": "src/routes/entrypage/ScanPosition/pieHeadChart.js",
              "lines": 159
            },
            {
              "file": "src/routes/entrypage/keyTech/index.js",
              "lines": 111
            },
            {
              "file": "src/routes/entrypage/ScanPosition/index.js",
              "lines": 92
            },
            {
              "file": "src/routes/entrypage/scanNum/index.js",
              "lines": 84
            },
            {
              "file": "src/routes/entrypage/trendChart/index.js",
              "lines": 76
            },
            {
              "file": "src/routes/entrypage/index.js",
              "lines": 69
            },
            {
              "file": "src/routes/entrypage/index.less",
              "lines": 46
            },
            {
              "file": "src/routes/entrypage/device/index.js",
              "lines": 36
            },
            {
              "file": "src/routes/entrypage/device/index.less",
              "lines": 27
            },
            {
              "file": "src/routes/entrypage/components/index.less",
              "lines": 24
            },
            {
              "file": "src/routes/entrypage/components/card.js",
              "lines": 21
            },
            {
              "file": "src/routes/entrypage/img/test.png",
              "lines": 0
            },
            {
              "file": "src/routes/entrypage/keyTech/index.less",
              "lines": 0
            },
            {
              "file": "src/routes/entrypage/scanNum/index.less",
              "lines": 0
            },
            {
              "file": "src/routes/entrypage/trendChart/index.less",
              "lines": 0
            }
          ]
        }
      }
    ],
    "pattern": "dashboard",
    "patternLabel": "仪表盘",
    "columns": [
      {
        "key": "pelvis",
        "label": "骨盆"
      },
      {
        "key": "spine",
        "label": "脊柱"
      },
      {
        "key": "shoulde",
        "label": "骨盆"
      },
      {
        "key": "ribs",
        "label": "骨盆"
      },
      {
        "key": "abdomen",
        "label": "骨盆"
      },
      {
        "key": "other",
        "label": "骨盆"
      },
      {
        "key": "head",
        "label": "头部"
      }
    ],
    "fields": [
      {
        "key": "pelvis",
        "label": "骨盆",
        "type": "input"
      },
      {
        "key": "spine",
        "label": "脊柱",
        "type": "input"
      },
      {
        "key": "shoulde",
        "label": "骨盆",
        "type": "input"
      },
      {
        "key": "ribs",
        "label": "骨盆",
        "type": "input"
      },
      {
        "key": "abdomen",
        "label": "骨盆",
        "type": "input"
      },
      {
        "key": "other",
        "label": "骨盆",
        "type": "input"
      },
      {
        "key": "head",
        "label": "头部",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "pelvis",
        "label": "骨盆",
        "type": "input"
      },
      {
        "key": "spine",
        "label": "脊柱",
        "type": "input"
      },
      {
        "key": "shoulde",
        "label": "骨盆",
        "type": "input"
      },
      {
        "key": "ribs",
        "label": "骨盆",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "sample-county-dashboard2::src/routes/entrypage#0",
        "pelvis": "骨盆-93",
        "spine": "脊柱-29",
        "shoulde": "骨盆-62",
        "ribs": "骨盆-10",
        "abdomen": "骨盆-80",
        "other": "骨盆-96",
        "head": "头部-90"
      },
      {
        "__id": "sample-county-dashboard2::src/routes/entrypage#1",
        "pelvis": "骨盆-12",
        "spine": "脊柱-24",
        "shoulde": "骨盆-71",
        "ribs": "骨盆-15",
        "abdomen": "骨盆-89",
        "other": "骨盆-27",
        "head": "头部-63"
      },
      {
        "__id": "sample-county-dashboard2::src/routes/entrypage#2",
        "pelvis": "骨盆-79",
        "spine": "脊柱-67",
        "shoulde": "骨盆-60",
        "ribs": "骨盆-18",
        "abdomen": "骨盆-68",
        "other": "骨盆-74",
        "head": "头部-44"
      },
      {
        "__id": "sample-county-dashboard2::src/routes/entrypage#3",
        "pelvis": "骨盆-32",
        "spine": "脊柱-84",
        "shoulde": "骨盆-61",
        "ribs": "骨盆-13",
        "abdomen": "骨盆-39",
        "other": "骨盆-33",
        "head": "头部-89"
      },
      {
        "__id": "sample-county-dashboard2::src/routes/entrypage#4",
        "pelvis": "骨盆-45",
        "spine": "脊柱-21",
        "shoulde": "骨盆-96",
        "ribs": "骨盆-76",
        "abdomen": "骨盆-74",
        "other": "骨盆-36",
        "head": "头部-20"
      },
      {
        "__id": "sample-county-dashboard2::src/routes/entrypage#5",
        "pelvis": "骨盆-42",
        "spine": "脊柱-74",
        "shoulde": "骨盆-85",
        "ribs": "骨盆-35",
        "abdomen": "骨盆-35",
        "other": "骨盆-97",
        "head": "头部-19"
      },
      {
        "__id": "sample-county-dashboard2::src/routes/entrypage#6",
        "pelvis": "骨盆-65",
        "spine": "脊柱-37",
        "shoulde": "骨盆-14",
        "ribs": "骨盆-20",
        "abdomen": "骨盆-34",
        "other": "骨盆-46",
        "head": "头部-26"
      },
      {
        "__id": "sample-county-dashboard2::src/routes/entrypage#7",
        "pelvis": "骨盆-42",
        "spine": "脊柱-82",
        "shoulde": "骨盆-43",
        "ribs": "骨盆-39",
        "abdomen": "骨盆-71",
        "other": "骨盆-57",
        "head": "头部-77"
      }
    ],
    "profile": {
      "exports": [
        "default"
      ],
      "imports": [
        "react",
        "echarts-for-react",
        "antd",
        "echarts"
      ],
      "elements": [
        "Card",
        "Spin",
        "PieHeadChart",
        "PiePelvisChart",
        "PieSpineChart",
        "PieShoulderChart",
        "PieRibsChart",
        "PieAldomenChart",
        "PieExtremityChart",
        "ReactEcharts",
        "Device",
        "Scannum",
        "Trendchart",
        "ScanPosition",
        "Keytech"
      ],
      "props": [],
      "state": [
        "loading",
        "tab",
        "deviceInfo"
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
        "file": "src/routes/entrypage/img/human.png",
        "lines": 1164
      },
      {
        "file": "src/routes/entrypage/ScanPosition/pieSpineChart.js",
        "lines": 244
      },
      {
        "file": "src/routes/entrypage/ScanPosition/index.less",
        "lines": 203
      },
      {
        "file": "src/routes/entrypage/ScanPosition/piePelvisChart.js",
        "lines": 171
      },
      {
        "file": "src/routes/entrypage/ScanPosition/PieShoulderChart.js",
        "lines": 165
      },
      {
        "file": "src/routes/entrypage/ScanPosition/PieExtremityChart.js",
        "lines": 162
      },
      {
        "file": "src/routes/entrypage/ScanPosition/PieRibsChart.js",
        "lines": 162
      },
      {
        "file": "src/routes/entrypage/ScanPosition/PieAldomenChart.js",
        "lines": 161
      },
      {
        "file": "src/routes/entrypage/ScanPosition/pieHeadChart.js",
        "lines": 159
      },
      {
        "file": "src/routes/entrypage/keyTech/index.js",
        "lines": 111
      },
      {
        "file": "src/routes/entrypage/ScanPosition/index.js",
        "lines": 92
      },
      {
        "file": "src/routes/entrypage/scanNum/index.js",
        "lines": 84
      },
      {
        "file": "src/routes/entrypage/trendChart/index.js",
        "lines": 76
      },
      {
        "file": "src/routes/entrypage/index.js",
        "lines": 69
      },
      {
        "file": "src/routes/entrypage/index.less",
        "lines": 46
      },
      {
        "file": "src/routes/entrypage/device/index.js",
        "lines": 36
      },
      {
        "file": "src/routes/entrypage/device/index.less",
        "lines": 27
      },
      {
        "file": "src/routes/entrypage/components/index.less",
        "lines": 24
      },
      {
        "file": "src/routes/entrypage/components/card.js",
        "lines": 21
      },
      {
        "file": "src/routes/entrypage/img/test.png",
        "lines": 0
      },
      {
        "file": "src/routes/entrypage/keyTech/index.less",
        "lines": 0
      },
      {
        "file": "src/routes/entrypage/scanNum/index.less",
        "lines": 0
      },
      {
        "file": "src/routes/entrypage/trendChart/index.less",
        "lines": 0
      }
    ],
    "confidence": 0.35
  },
  {
    "key": "sample-county-dashboard2::src/routes/Pad",
    "label": "Pad",
    "name": "src/routes/Pad",
    "page": {
      "path": "/pad",
      "rawPath": "/pad",
      "name": "Pad",
      "kind": "other",
      "dir": "src/routes/Pad",
      "from": "dir",
      "content": {
        "labels": [],
        "stateKeys": [],
        "actions": [],
        "enums": [],
        "actionFns": [],
        "components": [
          {
            "name": "PageWrapAutoZoom",
            "from": "../callOperationCenter/compontents/PageWrapAutoZoom"
          },
          {
            "name": "DeviceDetail",
            "from": "./component/DeviceDetail"
          },
          {
            "name": "Style",
            "from": "./index.less"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "Pad",
        "label": "Pad",
        "dir": "src/routes/Pad",
        "type": "功能目录",
        "file": "src/routes/Pad/component/DeviceDetail/component/Ct/index.js",
        "lines": 810,
        "fileCount": 7,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.65,
        "columnCount": 6,
        "fieldCount": 2,
        "profile": {
          "exports": [],
          "imports": [
            "react",
            "moment",
            "antd",
            "@ant-design/icons",
            "qrcode.react",
            "svg-path-to-canvas",
            "animejs",
            "parse5"
          ],
          "elements": [
            "Battery",
            "QRCode",
            "QrcodeOutlined",
            "GEFadeInOut"
          ],
          "props": [
            "key",
            "error",
            "current",
            "startAngle",
            "endAngle",
            "value",
            "lang",
            "state",
            "maintenance",
            "sty"
          ],
          "state": [
            "room",
            "info",
            "status",
            "tube",
            "bodyContour",
            "type",
            "alertMessage",
            "betweenTime",
            "spaceAlert",
            "reconAlert",
            "networkAlert",
            "mt",
            "fetchTime",
            "img",
            "appDone",
            "appScheduled",
            "dataSource",
            "grounding",
            "water",
            "height",
            "pressure",
            "coldhead",
            "statusArray",
            "ole"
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
              "file": "src/routes/Pad/component/DeviceDetail/mockProps.js",
              "lines": 1971
            },
            {
              "file": "src/routes/Pad/component/DeviceDetail/component/GEIgsItem.js",
              "lines": 401
            },
            {
              "file": "src/routes/Pad/component/DeviceDetail/component/GEBar.js",
              "lines": 256
            },
            {
              "file": "src/routes/Pad/component/DeviceDetail/component/GEPie.js",
              "lines": 231
            },
            {
              "file": "src/routes/Pad/component/DeviceDetail/component/GEIgsItem.less",
              "lines": 171
            },
            {
              "file": "src/routes/Pad/services/index.js",
              "lines": 110
            },
            {
              "file": "src/routes/Pad/component/DeviceDetail/component/index.js",
              "lines": 94
            },
            {
              "file": "src/routes/Pad/component/DeviceDetail/component/GERouteComponent.js",
              "lines": 92
            },
            {
              "file": "src/routes/Pad/ole-alert-map.js",
              "lines": 92
            },
            {
              "file": "src/routes/Pad/component/DeviceDetail/index.js",
              "lines": 86
            },
            {
              "file": "src/routes/Pad/component/DeviceDetail/component/GEBasic.js",
              "lines": 74
            },
            {
              "file": "src/routes/Pad/component/DeviceDetail/component/CacheImage.js",
              "lines": 43
            },
            {
              "file": "src/routes/Pad/component/DeviceDetail/component/GEBar.less",
              "lines": 35
            },
            {
              "file": "src/routes/Pad/index.js",
              "lines": 28
            },
            {
              "file": "src/routes/Pad/component/DeviceDetail/index.less",
              "lines": 20
            },
            {
              "file": "src/routes/Pad/component/DeviceDetail/component/GEPie.less",
              "lines": 15
            },
            {
              "file": "src/routes/Pad/index.less",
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
        "key": "type",
        "label": "类别"
      },
      {
        "key": "eventUid",
        "label": "外部工单号"
      },
      {
        "key": "createTime",
        "label": "关单时间"
      },
      {
        "key": "description",
        "label": "状态"
      },
      {
        "key": "reportName",
        "label": "报告名称"
      },
      {
        "key": "reportStorageId",
        "label": "文件"
      }
    ],
    "fields": [
      {
        "key": "title",
        "label": "标题",
        "type": "input"
      },
      {
        "key": "content",
        "label": "内容",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "title",
        "label": "标题",
        "type": "input"
      },
      {
        "key": "content",
        "label": "内容",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "sample-county-dashboard2::src/routes/Pad#0",
        "type": "类别-94",
        "eventUid": "外部工单号-10",
        "createTime": "9月16日",
        "description": "已离线",
        "reportName": "示例用户 B",
        "reportStorageId": "文件-68"
      },
      {
        "__id": "sample-county-dashboard2::src/routes/Pad#1",
        "type": "类别-19",
        "eventUid": "外部工单号-41",
        "createTime": "4月5日",
        "description": "待处理",
        "reportName": "示例用户 C",
        "reportStorageId": "文件-75"
      },
      {
        "__id": "sample-county-dashboard2::src/routes/Pad#2",
        "type": "类别-84",
        "eventUid": "外部工单号-10",
        "createTime": "3月10日",
        "description": "正常",
        "reportName": "示例用户 B",
        "reportStorageId": "文件-20"
      },
      {
        "__id": "sample-county-dashboard2::src/routes/Pad#3",
        "type": "类别-89",
        "eventUid": "外部工单号-97",
        "createTime": "2月19日",
        "description": "异常",
        "reportName": "示例用户 A",
        "reportStorageId": "文件-91"
      },
      {
        "__id": "sample-county-dashboard2::src/routes/Pad#4",
        "type": "类别-52",
        "eventUid": "外部工单号-26",
        "createTime": "5月28日",
        "description": "已离线",
        "reportName": "示例用户 B",
        "reportStorageId": "文件-68"
      },
      {
        "__id": "sample-county-dashboard2::src/routes/Pad#5",
        "type": "类别-39",
        "eventUid": "外部工单号-23",
        "createTime": "8月21日",
        "description": "待处理",
        "reportName": "示例用户 C",
        "reportStorageId": "文件-39"
      },
      {
        "__id": "sample-county-dashboard2::src/routes/Pad#6",
        "type": "类别-10",
        "eventUid": "外部工单号-10",
        "createTime": "3月6日",
        "description": "正常",
        "reportName": "示例用户 C",
        "reportStorageId": "文件-30"
      },
      {
        "__id": "sample-county-dashboard2::src/routes/Pad#7",
        "type": "类别-47",
        "eventUid": "外部工单号-53",
        "createTime": "6月27日",
        "description": "异常",
        "reportName": "示例用户 A",
        "reportStorageId": "文件-21"
      }
    ],
    "profile": {
      "exports": [],
      "imports": [
        "react",
        "moment",
        "antd",
        "@ant-design/icons",
        "qrcode.react",
        "svg-path-to-canvas",
        "animejs",
        "parse5"
      ],
      "elements": [
        "Battery",
        "QRCode",
        "QrcodeOutlined",
        "GEFadeInOut"
      ],
      "props": [
        "key",
        "error",
        "current",
        "startAngle",
        "endAngle",
        "value",
        "lang",
        "state",
        "maintenance",
        "sty"
      ],
      "state": [
        "room",
        "info",
        "status",
        "tube",
        "bodyContour",
        "type",
        "alertMessage",
        "betweenTime",
        "spaceAlert",
        "reconAlert",
        "networkAlert",
        "mt",
        "fetchTime",
        "img",
        "appDone",
        "appScheduled",
        "dataSource",
        "grounding",
        "water",
        "height",
        "pressure",
        "coldhead",
        "statusArray",
        "ole"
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
        "file": "src/routes/Pad/component/DeviceDetail/mockProps.js",
        "lines": 1971
      },
      {
        "file": "src/routes/Pad/component/DeviceDetail/component/GEIgsItem.js",
        "lines": 401
      },
      {
        "file": "src/routes/Pad/component/DeviceDetail/component/GEBar.js",
        "lines": 256
      },
      {
        "file": "src/routes/Pad/component/DeviceDetail/component/GEPie.js",
        "lines": 231
      },
      {
        "file": "src/routes/Pad/component/DeviceDetail/component/GEIgsItem.less",
        "lines": 171
      },
      {
        "file": "src/routes/Pad/services/index.js",
        "lines": 110
      },
      {
        "file": "src/routes/Pad/component/DeviceDetail/component/index.js",
        "lines": 94
      },
      {
        "file": "src/routes/Pad/component/DeviceDetail/component/GERouteComponent.js",
        "lines": 92
      },
      {
        "file": "src/routes/Pad/ole-alert-map.js",
        "lines": 92
      },
      {
        "file": "src/routes/Pad/component/DeviceDetail/index.js",
        "lines": 86
      },
      {
        "file": "src/routes/Pad/component/DeviceDetail/component/GEBasic.js",
        "lines": 74
      },
      {
        "file": "src/routes/Pad/component/DeviceDetail/component/CacheImage.js",
        "lines": 43
      },
      {
        "file": "src/routes/Pad/component/DeviceDetail/component/GEBar.less",
        "lines": 35
      },
      {
        "file": "src/routes/Pad/index.js",
        "lines": 28
      },
      {
        "file": "src/routes/Pad/component/DeviceDetail/index.less",
        "lines": 20
      },
      {
        "file": "src/routes/Pad/component/DeviceDetail/component/GEPie.less",
        "lines": 15
      },
      {
        "file": "src/routes/Pad/index.less",
        "lines": 0
      }
    ],
    "confidence": 0.65
  },
  {
    "key": "sample-county-dashboard2::src/routes/genUrl",
    "label": "genUrl",
    "name": "src/routes/genUrl",
    "page": {
      "path": "/genurl",
      "rawPath": "/genurl",
      "name": "genUrl",
      "kind": "other",
      "dir": "src/routes/genUrl",
      "from": "dir",
      "content": {
        "labels": [],
        "stateKeys": [],
        "actions": [],
        "enums": [],
        "actionFns": [],
        "components": [
          {
            "name": "Style",
            "from": "./index.less"
          },
          {
            "name": "axios",
            "from": "../../utils/request"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "genUrl",
        "label": "genUrl",
        "dir": "src/routes/genUrl",
        "type": "功能目录",
        "file": "src/routes/genUrl/index.js",
        "lines": 583,
        "fileCount": 1,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0.1,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "react",
            "antd"
          ],
          "elements": [],
          "props": [],
          "state": [
            "loading",
            "name",
            "password",
            "account",
            "show",
            "carouselPageList",
            "carouselTime",
            "carouselDeviceList",
            "carouselDeviceListMap",
            "carouselDeviceListMap2",
            "carouselDeviceTime",
            "carouselDeviceTimeMap",
            "carouselDeviceTimeMap2",
            "carouselCtDeviceTime",
            "carouselMrDeviceTime",
            "videoSrc"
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
              "file": "src/routes/genUrl/index.js",
              "lines": 583
            },
            {
              "file": "src/routes/genUrl/index.less",
              "lines": 6
            }
          ]
        }
      }
    ],
    "pattern": "login",
    "patternLabel": "登录注册",
    "columns": [],
    "fields": [],
    "filters": [],
    "actions": [],
    "options": [],
    "metrics": [
      {
        "label": "数字医工"
      },
      {
        "label": "资产一览"
      },
      {
        "label": "【常州中医院】资产一览"
      },
      {
        "label": "CT"
      },
      {
        "label": "MR"
      }
    ],
    "rows": [],
    "profile": {
      "exports": [],
      "imports": [
        "react",
        "antd"
      ],
      "elements": [],
      "props": [],
      "state": [
        "loading",
        "name",
        "password",
        "account",
        "show",
        "carouselPageList",
        "carouselTime",
        "carouselDeviceList",
        "carouselDeviceListMap",
        "carouselDeviceListMap2",
        "carouselDeviceTime",
        "carouselDeviceTimeMap",
        "carouselDeviceTimeMap2",
        "carouselCtDeviceTime",
        "carouselMrDeviceTime",
        "videoSrc"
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
        "file": "src/routes/genUrl/index.js",
        "lines": 583
      },
      {
        "file": "src/routes/genUrl/index.less",
        "lines": 6
      }
    ],
    "confidence": 0.1
  },
  {
    "key": "sample-county-dashboard2::src/routes/MapBasic",
    "label": "MapBasic",
    "name": "src/routes/MapBasic",
    "page": {
      "path": "/mapbasic",
      "rawPath": "/mapbasic",
      "name": "MapBasic",
      "kind": "other",
      "dir": "src/routes/MapBasic",
      "from": "dir",
      "content": {
        "labels": [],
        "stateKeys": [],
        "actions": [],
        "enums": [],
        "actionFns": [],
        "components": [
          {
            "name": "axios",
            "from": "../../utils/request"
          },
          {
            "name": "lv1",
            "from": "./img/lv1.png"
          },
          {
            "name": "lv2",
            "from": "./img/lv2.png"
          },
          {
            "name": "lv3",
            "from": "./img/lv3.png"
          },
          {
            "name": "other",
            "from": "./img/other.png"
          },
          {
            "name": "zmd",
            "from": "./img/zmdNoWrap.png"
          },
          {
            "name": "china",
            "from": "./img/chinamap2.png"
          },
          {
            "name": "s1",
            "from": "./img/s1.svg"
          },
          {
            "name": "s2",
            "from": "./img/s2.svg"
          },
          {
            "name": "s3",
            "from": "./img/s3.svg"
          },
          {
            "name": "Style",
            "from": "./index.less"
          },
          {
            "name": "mapBg",
            "from": "./img/yimaibg.jpg"
          },
          {
            "name": "nanHai",
            "from": "./img/nanhai.png"
          },
          {
            "name": "Legend",
            "from": "./component/Legend"
          },
          {
            "name": "DeviceInfoWindow",
            "from": "./component/DeviceInfoWindow"
          },
          {
            "name": "HospitalInfoWindow",
            "from": "./component/HospitalInfoWindow"
          },
          {
            "name": "PageTitle",
            "from": "../callOperationCenter/compontents/PageTitle"
          },
          {
            "name": "geoChina",
            "from": "./geoData/china.js"
          },
          {
            "name": "geoChinaFull",
            "from": "./geoData/china_full.js"
          },
          {
            "name": "mockData",
            "from": "./mockHospitalYimai"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "MapBasic",
        "label": "地图",
        "dir": "src/routes/MapBasic",
        "type": "功能目录",
        "file": "src/routes/MapBasic/index.js",
        "lines": 488,
        "fileCount": 7,
        "empty": "",
        "pattern": "form-editor",
        "patternLabel": "表单编辑",
        "confidence": 0.3,
        "columnCount": 0,
        "fieldCount": 1,
        "profile": {
          "exports": [
            "default"
          ],
          "imports": [
            "react",
            "react-dom",
            "@antv/l7",
            "@antv/l7-maps",
            "antd"
          ],
          "elements": [
            "LvOther",
            "Lv1",
            "Lv2",
            "Lv3",
            "BorderDiv"
          ],
          "props": [
            "popInfo",
            "data",
            "borderColor",
            "children"
          ],
          "state": [
            "placeholder",
            "hosPlaceholder",
            "scene",
            "assetOverview",
            "deviceImg",
            "grade",
            "ibDeviceStatusObj",
            "totalAsset",
            "totalMoney"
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
              "file": "src/routes/MapBasic/img/yimaibg.jpg",
              "lines": 1560
            },
            {
              "file": "src/routes/MapBasic/img/mapBg2.jpg",
              "lines": 883
            },
            {
              "file": "src/routes/MapBasic/img/lv2.png",
              "lines": 491
            },
            {
              "file": "src/routes/MapBasic/img/lv3.png",
              "lines": 491
            },
            {
              "file": "src/routes/MapBasic/index.js",
              "lines": 488
            },
            {
              "file": "src/routes/MapBasic/mockHospitalYimai.js",
              "lines": 453
            },
            {
              "file": "src/routes/MapBasic/img/lv1.png",
              "lines": 412
            },
            {
              "file": "src/routes/MapBasic/img/other.png",
              "lines": 356
            },
            {
              "file": "src/routes/MapBasic/img/chinaNoWrap2.png",
              "lines": 309
            },
            {
              "file": "src/routes/MapBasic/component/DeviceInfoWindow/img/MR.png",
              "lines": 304
            },
            {
              "file": "src/routes/MapBasic/img/nanhai.jpg",
              "lines": 264
            },
            {
              "file": "src/routes/MapBasic/component/DeviceInfoWindow/img/CT.png",
              "lines": 185
            },
            {
              "file": "src/routes/MapBasic/component/DeviceInfoWindow/index.js",
              "lines": 152
            },
            {
              "file": "src/routes/MapBasic/img/mapBg.jpg",
              "lines": 152
            },
            {
              "file": "src/routes/MapBasic/component/HospitalInfoWindow/index.js",
              "lines": 91
            },
            {
              "file": "src/routes/MapBasic/img/popBorder.png",
              "lines": 86
            },
            {
              "file": "src/routes/MapBasic/component/Legend/index.js",
              "lines": 81
            },
            {
              "file": "src/routes/MapBasic/component/Legend/index.less",
              "lines": 80
            },
            {
              "file": "src/routes/MapBasic/component/DeviceInfoWindow/index.less",
              "lines": 66
            },
            {
              "file": "src/routes/MapBasic/component/HospitalInfoWindow/index.less",
              "lines": 65
            },
            {
              "file": "src/routes/MapBasic/component/BoderDiv/index.js",
              "lines": 60
            },
            {
              "file": "src/routes/MapBasic/component/BoderDiv/index.less",
              "lines": 51
            },
            {
              "file": "src/routes/MapBasic/component/OverView/index.js",
              "lines": 27
            },
            {
              "file": "src/routes/MapBasic/component/Legend/img/hospital.svg",
              "lines": 20
            },
            {
              "file": "src/routes/MapBasic/component/OverView/index.less",
              "lines": 17
            },
            {
              "file": "src/routes/MapBasic/component/DeviceInfoWindow/img/s1.svg",
              "lines": 16
            },
            {
              "file": "src/routes/MapBasic/component/DeviceInfoWindow/img/s2.svg",
              "lines": 16
            },
            {
              "file": "src/routes/MapBasic/component/DeviceInfoWindow/img/s3.svg",
              "lines": 16
            },
            {
              "file": "src/routes/MapBasic/img/s1.svg",
              "lines": 16
            },
            {
              "file": "src/routes/MapBasic/img/s2.svg",
              "lines": 16
            },
            {
              "file": "src/routes/MapBasic/img/s3.svg",
              "lines": 16
            },
            {
              "file": "src/routes/MapBasic/component/Legend/img/greenOK.svg",
              "lines": 12
            },
            {
              "file": "src/routes/MapBasic/component/Legend/img/ico-unlink-24.svg",
              "lines": 12
            },
            {
              "file": "src/routes/MapBasic/component/Legend/img/red-alert.svg",
              "lines": 12
            },
            {
              "file": "src/routes/MapBasic/component/Legend/img/yellow-info.svg",
              "lines": 12
            },
            {
              "file": "src/routes/MapBasic/index.css",
              "lines": 12
            },
            {
              "file": "src/routes/MapBasic/index.less",
              "lines": 11
            },
            {
              "file": "src/routes/MapBasic/geoData/china.js",
              "lines": 3
            },
            {
              "file": "src/routes/MapBasic/geoData/china_full.js",
              "lines": 0
            },
            {
              "file": "src/routes/MapBasic/img/Picture1.png",
              "lines": 0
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
        "key": "assetGroup",
        "label": "资产 Group",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "assetGroup",
        "label": "资产 Group",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [],
    "profile": {
      "exports": [
        "default"
      ],
      "imports": [
        "react",
        "react-dom",
        "@antv/l7",
        "@antv/l7-maps",
        "antd"
      ],
      "elements": [
        "LvOther",
        "Lv1",
        "Lv2",
        "Lv3",
        "BorderDiv"
      ],
      "props": [
        "popInfo",
        "data",
        "borderColor",
        "children"
      ],
      "state": [
        "placeholder",
        "hosPlaceholder",
        "scene",
        "assetOverview",
        "deviceImg",
        "grade",
        "ibDeviceStatusObj",
        "totalAsset",
        "totalMoney"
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
        "file": "src/routes/MapBasic/img/yimaibg.jpg",
        "lines": 1560
      },
      {
        "file": "src/routes/MapBasic/img/mapBg2.jpg",
        "lines": 883
      },
      {
        "file": "src/routes/MapBasic/img/lv2.png",
        "lines": 491
      },
      {
        "file": "src/routes/MapBasic/img/lv3.png",
        "lines": 491
      },
      {
        "file": "src/routes/MapBasic/index.js",
        "lines": 488
      },
      {
        "file": "src/routes/MapBasic/mockHospitalYimai.js",
        "lines": 453
      },
      {
        "file": "src/routes/MapBasic/img/lv1.png",
        "lines": 412
      },
      {
        "file": "src/routes/MapBasic/img/other.png",
        "lines": 356
      },
      {
        "file": "src/routes/MapBasic/img/chinaNoWrap2.png",
        "lines": 309
      },
      {
        "file": "src/routes/MapBasic/component/DeviceInfoWindow/img/MR.png",
        "lines": 304
      },
      {
        "file": "src/routes/MapBasic/img/nanhai.jpg",
        "lines": 264
      },
      {
        "file": "src/routes/MapBasic/component/DeviceInfoWindow/img/CT.png",
        "lines": 185
      },
      {
        "file": "src/routes/MapBasic/component/DeviceInfoWindow/index.js",
        "lines": 152
      },
      {
        "file": "src/routes/MapBasic/img/mapBg.jpg",
        "lines": 152
      },
      {
        "file": "src/routes/MapBasic/component/HospitalInfoWindow/index.js",
        "lines": 91
      },
      {
        "file": "src/routes/MapBasic/img/popBorder.png",
        "lines": 86
      },
      {
        "file": "src/routes/MapBasic/component/Legend/index.js",
        "lines": 81
      },
      {
        "file": "src/routes/MapBasic/component/Legend/index.less",
        "lines": 80
      },
      {
        "file": "src/routes/MapBasic/component/DeviceInfoWindow/index.less",
        "lines": 66
      },
      {
        "file": "src/routes/MapBasic/component/HospitalInfoWindow/index.less",
        "lines": 65
      },
      {
        "file": "src/routes/MapBasic/component/BoderDiv/index.js",
        "lines": 60
      },
      {
        "file": "src/routes/MapBasic/component/BoderDiv/index.less",
        "lines": 51
      },
      {
        "file": "src/routes/MapBasic/component/OverView/index.js",
        "lines": 27
      },
      {
        "file": "src/routes/MapBasic/component/Legend/img/hospital.svg",
        "lines": 20
      },
      {
        "file": "src/routes/MapBasic/component/OverView/index.less",
        "lines": 17
      },
      {
        "file": "src/routes/MapBasic/component/DeviceInfoWindow/img/s1.svg",
        "lines": 16
      },
      {
        "file": "src/routes/MapBasic/component/DeviceInfoWindow/img/s2.svg",
        "lines": 16
      },
      {
        "file": "src/routes/MapBasic/component/DeviceInfoWindow/img/s3.svg",
        "lines": 16
      },
      {
        "file": "src/routes/MapBasic/img/s1.svg",
        "lines": 16
      },
      {
        "file": "src/routes/MapBasic/img/s2.svg",
        "lines": 16
      },
      {
        "file": "src/routes/MapBasic/img/s3.svg",
        "lines": 16
      },
      {
        "file": "src/routes/MapBasic/component/Legend/img/greenOK.svg",
        "lines": 12
      },
      {
        "file": "src/routes/MapBasic/component/Legend/img/ico-unlink-24.svg",
        "lines": 12
      },
      {
        "file": "src/routes/MapBasic/component/Legend/img/red-alert.svg",
        "lines": 12
      },
      {
        "file": "src/routes/MapBasic/component/Legend/img/yellow-info.svg",
        "lines": 12
      },
      {
        "file": "src/routes/MapBasic/index.css",
        "lines": 12
      },
      {
        "file": "src/routes/MapBasic/index.less",
        "lines": 11
      },
      {
        "file": "src/routes/MapBasic/geoData/china.js",
        "lines": 3
      },
      {
        "file": "src/routes/MapBasic/geoData/china_full.js",
        "lines": 0
      },
      {
        "file": "src/routes/MapBasic/img/Picture1.png",
        "lines": 0
      }
    ],
    "confidence": 0.3
  },
  {
    "key": "sample-county-dashboard2::src/routes/AutoLogin",
    "label": "源码档案",
    "name": "源码档案",
    "page": null,
    "modules": [
      {
        "name": "assetList",
        "label": "列表页",
        "dir": "src/routes/assetList",
        "type": "功能目录",
        "file": "src/routes/assetList/components/scroll/index.js",
        "lines": 137,
        "fileCount": 7,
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
            "react-redux",
            "react-dom",
            "animejs"
          ],
          "elements": [
            "Pie",
            "GEGauge",
            "Total",
            "AssetTable",
            "Fade"
          ],
          "props": [
            "tab",
            "children",
            "count",
            "interval",
            "style",
            "period",
            "org",
            "tag",
            "assetStatus",
            "imageUrl",
            "assetName",
            "inUseRate",
            "personCount",
            "totalMaintainCost",
            "kpiTitle",
            "mode",
            "startAngle",
            "endAngle",
            "value",
            "location"
          ],
          "state": [
            "list",
            "isScrolle",
            "tcount",
            "sun",
            "tabdata",
            "tab",
            "gauge",
            "autiTtem",
            "num",
            "mode"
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
              "file": "src/routes/assetList/imgs/Others.png",
              "lines": 981
            },
            {
              "file": "src/routes/assetList/imgs/DSA.png",
              "lines": 437
            },
            {
              "file": "src/routes/assetList/imgs/MR.png",
              "lines": 304
            },
            {
              "file": "src/routes/assetList/imgs/US.png",
              "lines": 290
            },
            {
              "file": "src/routes/assetList/imgs/XRAY.png",
              "lines": 273
            },
            {
              "file": "src/routes/assetList/components/canvas/AssetCanvas.js",
              "lines": 243
            },
            {
              "file": "src/routes/assetList/imgs/CT.png",
              "lines": 185
            },
            {
              "file": "src/routes/assetList/AsseList.js",
              "lines": 170
            },
            {
              "file": "src/routes/assetList/AsseListLayout2.js",
              "lines": 164
            },
            {
              "file": "src/routes/assetList/index.less",
              "lines": 162
            },
            {
              "file": "src/routes/assetList/AssetListLayout2.less",
              "lines": 151
            },
            {
              "file": "src/routes/assetList/components/autoscroll/AutoScroll.js",
              "lines": 145
            },
            {
              "file": "src/routes/assetList/components/scroll/index.js",
              "lines": 137
            },
            {
              "file": "src/routes/assetList/imgs/rla.jpg",
              "lines": 132
            },
            {
              "file": "src/routes/assetList/components/index.less",
              "lines": 118
            },
            {
              "file": "src/routes/assetList/imgs/mr.jpg",
              "lines": 118
            },
            {
              "file": "src/routes/assetList/components/echarts/bar.js",
              "lines": 115
            },
            {
              "file": "src/routes/assetList/imgs/ct.jpg",
              "lines": 110
            },
            {
              "file": "src/routes/assetList/imgs/igs.jpg",
              "lines": 110
            },
            {
              "file": "src/routes/assetList/components/item/index.less",
              "lines": 98
            },
            {
              "file": "src/routes/assetList/components/autoItem/index.less",
              "lines": 95
            },
            {
              "file": "src/routes/assetList/components/gauge.js",
              "lines": 88
            },
            {
              "file": "src/routes/assetList/components/echarts/Pie.js",
              "lines": 86
            },
            {
              "file": "src/routes/assetList/components/fade/index.less",
              "lines": 64
            },
            {
              "file": "src/routes/assetList/components/total/index.less",
              "lines": 60
            },
            {
              "file": "src/routes/assetList/components/AssetTable.js",
              "lines": 58
            },
            {
              "file": "src/routes/assetList/components/fade/index.js",
              "lines": 58
            },
            {
              "file": "src/routes/assetList/components/autoItem/index.js",
              "lines": 57
            },
            {
              "file": "src/routes/assetList/components/total/index.js",
              "lines": 52
            },
            {
              "file": "src/routes/assetList/components/total/pie.js",
              "lines": 51
            },
            {
              "file": "src/routes/assetList/components/scroll/index.less",
              "lines": 37
            },
            {
              "file": "src/routes/assetList/components/item/Item.js",
              "lines": 31
            },
            {
              "file": "src/routes/assetList/imgs/um_logo.png",
              "lines": 28
            },
            {
              "file": "src/routes/assetList/components/autoscroll/index.less",
              "lines": 15
            },
            {
              "file": "src/routes/assetList/components/canvas/index.less",
              "lines": 12
            }
          ]
        }
      },
      {
        "name": "AssetTable",
        "label": "AssetTable",
        "dir": "src/routes/assetList/components/AssetTable.js",
        "type": "自研组件",
        "file": "src/routes/assetList/components/AssetTable.js",
        "lines": 58,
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
            "react-redux"
          ],
          "elements": [],
          "props": [
            "tab"
          ],
          "state": [
            "tabdata"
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
          "dirFiles": []
        }
      },
      {
        "name": "AutoScroll",
        "label": "AutoScroll",
        "dir": "src/routes/assetList/components/autoscroll/AutoScroll.js",
        "type": "自研组件",
        "file": "src/routes/assetList/components/autoscroll/AutoScroll.js",
        "lines": 145,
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
            "react"
          ],
          "elements": [],
          "props": [
            "flexable",
            "speed"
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
        "name": "AssetCanvas",
        "label": "AssetCanvas",
        "dir": "src/routes/assetList/components/canvas/AssetCanvas.js",
        "type": "自研组件",
        "file": "src/routes/assetList/components/canvas/AssetCanvas.js",
        "lines": 243,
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
            "animejs"
          ],
          "elements": [],
          "props": [
            "startAngle",
            "endAngle",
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
        "name": "Pie",
        "label": "Pie",
        "dir": "src/routes/assetList/components/echarts/Pie.js",
        "type": "自研组件",
        "file": "src/routes/assetList/components/echarts/Pie.js",
        "lines": 86,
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
            "react-redux",
            "echarts-for-react",
            "echarts"
          ],
          "elements": [],
          "props": [
            "tab",
            "noTitle"
          ],
          "state": [
            "pielist"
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
          "dirFiles": []
        }
      },
      {
        "name": "Item",
        "label": "Item",
        "dir": "src/routes/assetList/components/item/Item.js",
        "type": "自研组件",
        "file": "src/routes/assetList/components/item/Item.js",
        "lines": 31,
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
            "eventType",
            "length",
            "index",
            "assetName",
            "content",
            "createTime"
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
        "name": "UnitySetting",
        "label": "系统设置",
        "dir": "src/routes/UnitySetting",
        "type": "功能目录",
        "file": "src/routes/UnitySetting/index.js",
        "lines": 166,
        "fileCount": 7,
        "empty": "",
        "pattern": "tree",
        "patternLabel": "树形导航",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "UnitySetting",
            "PageConfig",
            "MenuTree",
            "NodeInfo",
            "Layout1",
            "Layout2",
            "Layout4",
            "default"
          ],
          "imports": [
            "react",
            "antd",
            "uuid",
            "react-redux",
            "immutability-helper",
            "tree-tool"
          ],
          "elements": [
            "Radio",
            "LayoutSetting",
            "Tree",
            "Modal",
            "NodeInfo",
            "PageConfig",
            "Space",
            "Popconfirm",
            "Row",
            "Col",
            "Item"
          ],
          "props": [
            "children",
            "expanded"
          ],
          "state": [
            "showAdd",
            "newNodeData",
            "finalTreeData",
            "config",
            "currentNodeData",
            "showNodeInfo",
            "content"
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
              "file": "src/routes/UnitySetting/mockData.json",
              "lines": 875
            },
            {
              "file": "src/routes/UnitySetting/index.js",
              "lines": 166
            },
            {
              "file": "src/routes/UnitySetting/components/MenuTree/index.js",
              "lines": 114
            },
            {
              "file": "src/routes/UnitySetting/components/NodeInfo/index.js",
              "lines": 70
            },
            {
              "file": "src/routes/UnitySetting/components/MenuTree/TitleRender.js",
              "lines": 9
            }
          ]
        }
      },
      {
        "name": "TitleRender",
        "label": "TitleRender",
        "dir": "src/routes/UnitySetting/components/MenuTree/TitleRender.js",
        "type": "自研组件",
        "file": "src/routes/UnitySetting/components/MenuTree/TitleRender.js",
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
            "TitleRender",
            "default"
          ],
          "imports": [
            "react",
            "antd"
          ],
          "elements": [
            "Space"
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
        "name": "apmPage",
        "label": "apmPage",
        "dir": "src/routes/apmPage",
        "type": "功能目录",
        "file": "src/routes/apmPage/index.js",
        "lines": 40,
        "fileCount": 1,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "ApmPage",
            "default"
          ],
          "imports": [
            "react"
          ],
          "elements": [],
          "props": [
            "location"
          ],
          "state": [],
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
              "file": "src/routes/apmPage/index.js",
              "lines": 40
            }
          ]
        }
      },
      {
        "name": "AutoCarousel",
        "label": "AutoCarousel",
        "dir": "src/routes/AutoCarousel",
        "type": "功能目录",
        "file": "src/routes/AutoCarousel/index.js",
        "lines": 67,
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
            "react"
          ],
          "elements": [],
          "props": [
            "location"
          ],
          "state": [
            "currentPage"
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
              "file": "src/routes/AutoCarousel/index.js",
              "lines": 67
            }
          ]
        }
      },
      {
        "name": "AutoLogin",
        "label": "日志",
        "dir": "src/routes/AutoLogin",
        "type": "功能目录",
        "file": "src/routes/AutoLogin/index.js",
        "lines": 98,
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
            "react"
          ],
          "elements": [],
          "props": [
            "location"
          ],
          "state": [
            "isLogin"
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
              "file": "src/routes/AutoLogin/index.js",
              "lines": 98
            }
          ]
        }
      },
      {
        "name": "callOperationCenter",
        "label": "callOperationCenter",
        "dir": "src/routes/callOperationCenter",
        "type": "功能目录",
        "file": "src/routes/callOperationCenter/compontents/PageTitle/index.js",
        "lines": 367,
        "fileCount": 7,
        "empty": "",
        "pattern": "dashboard",
        "patternLabel": "仪表盘",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "AcctComponentPropsConfigForm",
            "default"
          ],
          "imports": [
            "react",
            "react-redux",
            "antd",
            "@ant-design/icons",
            "moment",
            "ellipsus",
            "noru-utils",
            "lodash-es",
            "immutability-helper",
            "echarts",
            "@amap/amap-jsapi-loader"
          ],
          "elements": [
            "Line"
          ],
          "props": [
            "label",
            "dept",
            "staff",
            "settingType",
            "onCancel",
            "location",
            "history"
          ],
          "state": [
            "now",
            "loading",
            "showModal",
            "orgTree",
            "treeValue",
            "layoutConfigModalShow",
            "isEmpty",
            "pageData",
            "rect",
            "currentWidget",
            "mapObj",
            "hospital",
            "videoSrc",
            "showL1",
            "showL2",
            "showR1",
            "showR2",
            "currentShowSection"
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
              "file": "src/routes/callOperationCenter/compontents/AntMapContainer/img/mapBg2.jpg",
              "lines": 883
            },
            {
              "file": "src/routes/callOperationCenter/compontents/rain/img/raindrop_unit_Copy.png",
              "lines": 561
            },
            {
              "file": "src/routes/callOperationCenter/compontents/rain/img/origin-cloud-@1x.png",
              "lines": 534
            },
            {
              "file": "src/routes/callOperationCenter/compontents/AntMapContainer/img/lv2.png",
              "lines": 491
            },
            {
              "file": "src/routes/callOperationCenter/compontents/AntMapContainer/img/lv3.png",
              "lines": 491
            },
            {
              "file": "src/routes/callOperationCenter/compontents/MapContainer/img/lv2.png",
              "lines": 491
            },
            {
              "file": "src/routes/callOperationCenter/compontents/MapContainer/img/lv3.png",
              "lines": 491
            },
            {
              "file": "src/routes/callOperationCenter/compontents/AntMapContainer/img/lv1.png",
              "lines": 412
            },
            {
              "file": "src/routes/callOperationCenter/compontents/MapContainer/img/lv1.png",
              "lines": 412
            },
            {
              "file": "src/routes/callOperationCenter/compontents/PageTitle/img/GE-HLTHCR_Standard_RGB-White.png",
              "lines": 382
            },
            {
              "file": "src/routes/callOperationCenter/compontents/PageTitle/index.js",
              "lines": 367
            },
            {
              "file": "src/routes/callOperationCenter/compontents/AntMapContainer/img/other.png",
              "lines": 356
            },
            {
              "file": "src/routes/callOperationCenter/compontents/MapContainer/img/other.png",
              "lines": 356
            },
            {
              "file": "src/routes/callOperationCenter/compontents/rain/img/truck-area@1x.png",
              "lines": 347
            },
            {
              "file": "src/routes/callOperationCenter/compontents/rain/img/Big-Cloud@1x.png",
              "lines": 281
            },
            {
              "file": "src/routes/callOperationCenter/compontents/AcctComponentPropsConfigForm/index.js",
              "lines": 264
            },
            {
              "file": "src/routes/callOperationCenter/compontents/rain/img/top-overlay@1x.png",
              "lines": 263
            },
            {
              "file": "src/routes/callOperationCenter/compontents/AntMapContainer/img/chinaNoWrap2.png",
              "lines": 242
            },
            {
              "file": "src/routes/callOperationCenter/compontents/AntMapContainer/img/chinaNoWrap.png",
              "lines": 223
            },
            {
              "file": "src/routes/callOperationCenter/compontents/MapContainer/index.js",
              "lines": 213
            },
            {
              "file": "src/routes/callOperationCenter/index.js",
              "lines": 205
            },
            {
              "file": "src/routes/callOperationCenter/compontents/table/index.js",
              "lines": 201
            },
            {
              "file": "src/routes/callOperationCenter/compontents/AntMapContainer/index.js",
              "lines": 175
            },
            {
              "file": "src/routes/callOperationCenter/compontents/chart/index.js",
              "lines": 162
            },
            {
              "file": "src/routes/callOperationCenter/compontents/AntMapContainer/img/mapBg.jpg",
              "lines": 152
            },
            {
              "file": "src/routes/callOperationCenter/compontents/PageWrapAutoZoom/img/mapBg.jpg",
              "lines": 152
            },
            {
              "file": "src/routes/callOperationCenter/compontents/AcctLayoutConfig/Dustbin.js",
              "lines": 149
            },
            {
              "file": "src/routes/callOperationCenter/compontents/table/autoscroll/index.js",
              "lines": 146
            },
            {
              "file": "src/routes/callOperationCenter/compontents/acct/index.js",
              "lines": 133
            },
            {
              "file": "src/routes/callOperationCenter/compontents/AcctLayoutConfig/Container.js",
              "lines": 127
            },
            {
              "file": "src/routes/callOperationCenter/compontents/adjustCenter/index.js",
              "lines": 108
            },
            {
              "file": "src/routes/callOperationCenter/compontents/table/index.less",
              "lines": 108
            },
            {
              "file": "src/routes/callOperationCenter/compontents/PageTitle/img/headerBg.png",
              "lines": 98
            },
            {
              "file": "src/routes/callOperationCenter/compontents/AcctLayoutConfig/acctLayoutConfig.xmind",
              "lines": 91
            },
            {
              "file": "src/routes/callOperationCenter/compontents/rain/index.css",
              "lines": 88
            },
            {
              "file": "src/routes/callOperationCenter/compontents/AntMapContainer/img/popBorder.png",
              "lines": 86
            },
            {
              "file": "src/routes/callOperationCenter/compontents/AcctLayoutConfig/Card.js",
              "lines": 80
            },
            {
              "file": "src/routes/callOperationCenter/index.less",
              "lines": 78
            },
            {
              "file": "src/routes/callOperationCenter/compontents/AcctLayoutConfig/拖拽逻辑.png",
              "lines": 72
            },
            {
              "file": "src/routes/callOperationCenter/compontents/PageTitle/img/GElogo_WH@2x.png",
              "lines": 65
            }
          ]
        }
      },
      {
        "name": "Device360",
        "label": "设备管理",
        "dir": "src/routes/Device360",
        "type": "功能目录",
        "file": "src/routes/Device360/index.js",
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
            "react",
            "antd"
          ],
          "elements": [
            "Pad"
          ],
          "props": [
            "location"
          ],
          "state": [
            "currentPage"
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
              "file": "src/routes/Device360/index.js",
              "lines": 36
            },
            {
              "file": "src/routes/Device360/index.less",
              "lines": 0
            }
          ]
        }
      },
      {
        "name": "DeviceControl",
        "label": "设备管理",
        "dir": "src/routes/DeviceControl",
        "type": "功能目录",
        "file": "src/routes/DeviceControl/index.js",
        "lines": 153,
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
            "react",
            "react-redux",
            "antd"
          ],
          "elements": [],
          "props": [
            "listenOrg"
          ],
          "state": [
            "currentPage"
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
              "file": "src/routes/DeviceControl/index.js",
              "lines": 153
            }
          ]
        }
      },
      {
        "name": "DevicePerfOverview",
        "label": "总览",
        "dir": "src/routes/DevicePerfOverview",
        "type": "功能目录",
        "file": "src/routes/DevicePerfOverview/index.js",
        "lines": 353,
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
              "file": "src/routes/DevicePerfOverview/index.js",
              "lines": 353
            },
            {
              "file": "src/routes/DevicePerfOverview/index.less",
              "lines": 86
            }
          ]
        }
      },
      {
        "name": "DevicePerfSingle",
        "label": "设备管理",
        "dir": "src/routes/DevicePerfSingle",
        "type": "功能目录",
        "file": "src/routes/DevicePerfSingle/index.js",
        "lines": 420,
        "fileCount": 2,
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
          "state": [
            "deviceInfo",
            "incomeOption",
            "expenditureOption",
            "profitsOption",
            "personexpenditureDepreciationOption",
            "maintanceFeeOption"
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
              "file": "src/routes/DevicePerfSingle/img/LIGHTSPEED.png",
              "lines": 767
            },
            {
              "file": "src/routes/DevicePerfSingle/img/DSA.png",
              "lines": 572
            },
            {
              "file": "src/routes/DevicePerfSingle/index.js",
              "lines": 420
            },
            {
              "file": "src/routes/DevicePerfSingle/img/VolusonS10.png",
              "lines": 298
            },
            {
              "file": "src/routes/DevicePerfSingle/img/SIGNAArchitectAIREdition2.png",
              "lines": 272
            },
            {
              "file": "src/routes/DevicePerfSingle/img/LOGIQe.png",
              "lines": 268
            },
            {
              "file": "src/routes/DevicePerfSingle/img/VolusonE10.png",
              "lines": 266
            },
            {
              "file": "src/routes/DevicePerfSingle/img/VolusonP8.png",
              "lines": 243
            },
            {
              "file": "src/routes/DevicePerfSingle/img/BRIGHTSPEED.png",
              "lines": 237
            },
            {
              "file": "src/routes/DevicePerfSingle/img/LOGIQE9XDClear.png",
              "lines": 226
            },
            {
              "file": "src/routes/DevicePerfSingle/img/LOGIQE10s.png",
              "lines": 223
            },
            {
              "file": "src/routes/DevicePerfSingle/img/LOGIQC9.png",
              "lines": 220
            },
            {
              "file": "src/routes/DevicePerfSingle/img/VolusonS8.png",
              "lines": 216
            },
            {
              "file": "src/routes/DevicePerfSingle/img/LOGIQV2_V1.png",
              "lines": 211
            },
            {
              "file": "src/routes/DevicePerfSingle/img/Venue50.png",
              "lines": 205
            },
            {
              "file": "src/routes/DevicePerfSingle/img/FC.png",
              "lines": 202
            },
            {
              "file": "src/routes/DevicePerfSingle/img/LOGIQE8XDClear.png",
              "lines": 197
            },
            {
              "file": "src/routes/DevicePerfSingle/img/VersanaActive.png",
              "lines": 192
            },
            {
              "file": "src/routes/DevicePerfSingle/img/RevolutionHD.png",
              "lines": 188
            },
            {
              "file": "src/routes/DevicePerfSingle/img/RevolutionFrontier.png",
              "lines": 181
            },
            {
              "file": "src/routes/DevicePerfSingle/img/VividS60N.png",
              "lines": 181
            },
            {
              "file": "src/routes/DevicePerfSingle/img/LOGIQS8.png",
              "lines": 177
            },
            {
              "file": "src/routes/DevicePerfSingle/img/VividS70N.png",
              "lines": 172
            },
            {
              "file": "src/routes/DevicePerfSingle/img/RevolutionMaxima.png",
              "lines": 170
            },
            {
              "file": "src/routes/DevicePerfSingle/img/DiscoveryRT.png",
              "lines": 167
            },
            {
              "file": "src/routes/DevicePerfSingle/img/LOGIQV5_V3.png",
              "lines": 167
            },
            {
              "file": "src/routes/DevicePerfSingle/img/VividE90.png",
              "lines": 166
            },
            {
              "file": "src/routes/DevicePerfSingle/img/VividE95.png",
              "lines": 157
            },
            {
              "file": "src/routes/DevicePerfSingle/img/VividE9.png",
              "lines": 151
            },
            {
              "file": "src/routes/DevicePerfSingle/img/SIGNAExplorerAIR.png",
              "lines": 150
            },
            {
              "file": "src/routes/DevicePerfSingle/img/RevolutionEVO.png",
              "lines": 147
            },
            {
              "file": "src/routes/DevicePerfSingle/img/VersanaEssential.png",
              "lines": 147
            },
            {
              "file": "src/routes/DevicePerfSingle/img/VolusonS6.png",
              "lines": 144
            },
            {
              "file": "src/routes/DevicePerfSingle/img/RevolutionAdvance.png",
              "lines": 143
            },
            {
              "file": "src/routes/DevicePerfSingle/img/VividE80.png",
              "lines": 139
            },
            {
              "file": "src/routes/DevicePerfSingle/img/LOGIQS7.png",
              "lines": 137
            },
            {
              "file": "src/routes/DevicePerfSingle/img/RevolutionFrontier2.png",
              "lines": 131
            },
            {
              "file": "src/routes/DevicePerfSingle/img/Vscan.png",
              "lines": 130
            },
            {
              "file": "src/routes/DevicePerfSingle/img/LOGIQP9.png",
              "lines": 127
            },
            {
              "file": "src/routes/DevicePerfSingle/img/DiscoveryCT750HD.png",
              "lines": 126
            }
          ]
        }
      },
      {
        "name": "DeviceQualityControl",
        "label": "设备管理",
        "dir": "src/routes/DeviceQualityControl",
        "type": "功能目录",
        "file": "src/routes/DeviceQualityControl/index.js",
        "lines": 424,
        "fileCount": 5,
        "empty": "",
        "pattern": "dashboard",
        "patternLabel": "仪表盘",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "mockData",
            "default"
          ],
          "imports": [
            "react",
            "@ant-design/icons",
            "moment",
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
              "file": "src/routes/DeviceQualityControl/index.js",
              "lines": 424
            },
            {
              "file": "src/routes/DeviceQualityControl/components/table/mock.js",
              "lines": 106
            },
            {
              "file": "src/routes/DeviceQualityControl/index.less",
              "lines": 101
            },
            {
              "file": "src/routes/DeviceQualityControl/components/DeptBar/index.js",
              "lines": 83
            },
            {
              "file": "src/routes/DeviceQualityControl/components/table/index.less",
              "lines": 58
            },
            {
              "file": "src/routes/DeviceQualityControl/components/QaNumPie/index.js",
              "lines": 54
            },
            {
              "file": "src/routes/DeviceQualityControl/components/table/index.js",
              "lines": 48
            }
          ]
        }
      },
      {
        "name": "DeviceQualityControlSingle",
        "label": "设备管理",
        "dir": "src/routes/DeviceQualityControlSingle",
        "type": "功能目录",
        "file": "src/routes/DeviceQualityControlSingle/components/SvgCircle/index.js",
        "lines": 34,
        "fileCount": 4,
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
            "@ant-design/icons"
          ],
          "elements": [
            "Checkbox",
            "SvgCircle",
            "FileProtectOutlined",
            "ExclamationCircleOutlined"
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
              "file": "src/routes/DeviceQualityControlSingle/imgs/LOGIQE8XDClear.png",
              "lines": 694
            },
            {
              "file": "src/routes/DeviceQualityControlSingle/infusion.js",
              "lines": 244
            },
            {
              "file": "src/routes/DeviceQualityControlSingle/imgs/OptimaCT620.png",
              "lines": 215
            },
            {
              "file": "src/routes/DeviceQualityControlSingle/index.less",
              "lines": 195
            },
            {
              "file": "src/routes/DeviceQualityControlSingle/CT.js",
              "lines": 122
            },
            {
              "file": "src/routes/DeviceQualityControlSingle/US.js",
              "lines": 109
            },
            {
              "file": "src/routes/DeviceQualityControlSingle/US.less",
              "lines": 69
            },
            {
              "file": "src/routes/DeviceQualityControlSingle/components/SvgCircle/index.js",
              "lines": 34
            },
            {
              "file": "src/routes/DeviceQualityControlSingle/infusion.less",
              "lines": 29
            },
            {
              "file": "src/routes/DeviceQualityControlSingle/imgs/picture_ct.png",
              "lines": 0
            }
          ]
        }
      },
      {
        "name": "DevPreview",
        "label": "审核",
        "dir": "src/routes/DevPreview",
        "type": "功能目录",
        "file": "src/routes/DevPreview/index.js",
        "lines": 62,
        "fileCount": 3,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "DevPreview",
            "FivePage",
            "TwoPage",
            "default"
          ],
          "imports": [
            "react"
          ],
          "elements": [
            "FivePage",
            "TwoPage"
          ],
          "props": [
            "location",
            "urls"
          ],
          "state": [
            "pageType",
            "urls"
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
              "file": "src/routes/DevPreview/index.js",
              "lines": 62
            },
            {
              "file": "src/routes/DevPreview/component/FivePage/index.js",
              "lines": 24
            },
            {
              "file": "src/routes/DevPreview/component/FivePage/index.less",
              "lines": 19
            },
            {
              "file": "src/routes/DevPreview/component/TwoPage/index.js",
              "lines": 15
            },
            {
              "file": "src/routes/DevPreview/component/TwoPage/index.less",
              "lines": 11
            },
            {
              "file": "src/routes/DevPreview/index.less",
              "lines": 6
            }
          ]
        }
      },
      {
        "name": "gradeReview",
        "label": "审核",
        "dir": "src/routes/gradeReview",
        "type": "功能目录",
        "file": "src/routes/gradeReview/components/SuperProgress/index.js",
        "lines": 341,
        "fileCount": 3,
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
            "antd",
            "moment"
          ],
          "elements": [],
          "props": [
            "show"
          ],
          "state": [
            "fromNow",
            "isLoading",
            "pageData"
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
              "file": "src/routes/gradeReview/img/canvas0320@1x.jpg",
              "lines": 408
            },
            {
              "file": "src/routes/gradeReview/components/SuperProgress/index.js",
              "lines": 341
            },
            {
              "file": "src/routes/gradeReview/index.js",
              "lines": 190
            },
            {
              "file": "src/routes/gradeReview/components/SuperProgress/index.less",
              "lines": 164
            },
            {
              "file": "src/routes/gradeReview/index.less",
              "lines": 119
            },
            {
              "file": "src/routes/gradeReview/mockDefault.js",
              "lines": 86
            },
            {
              "file": "src/routes/gradeReview/img/countdown@2x.png",
              "lines": 24
            },
            {
              "file": "src/routes/gradeReview/index.css",
              "lines": 15
            },
            {
              "file": "src/routes/gradeReview/img/infoIcon@2x.png",
              "lines": 13
            },
            {
              "file": "src/routes/gradeReview/components/SuperProgress/resetAnt.css",
              "lines": 4
            },
            {
              "file": "src/routes/gradeReview/components/SuperProgress/img/bgLight@2x.png",
              "lines": 0
            }
          ]
        }
      },
      {
        "name": "iotOverview",
        "label": "总览",
        "dir": "src/routes/iotOverview",
        "type": "功能目录",
        "file": "src/routes/iotOverview/components/table/index.js",
        "lines": 144,
        "fileCount": 6,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "mockData",
            "default"
          ],
          "imports": [
            "react",
            "antd",
            "react-countup",
            "@antv/l7",
            "@antv/l7-maps"
          ],
          "elements": [
            "Round",
            "Countup",
            "Topround",
            "Iotmap",
            "Tablescroll"
          ],
          "props": [
            "color"
          ],
          "state": [
            "time",
            "tabdate",
            "sum",
            "list"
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
              "file": "src/routes/iotOverview/components/table/index.js",
              "lines": 144
            },
            {
              "file": "src/routes/iotOverview/components/topround/index.js",
              "lines": 113
            },
            {
              "file": "src/routes/iotOverview/components/table/mock.js",
              "lines": 106
            },
            {
              "file": "src/routes/iotOverview/components/map/index.js",
              "lines": 91
            },
            {
              "file": "src/routes/iotOverview/components/table/index.less",
              "lines": 67
            },
            {
              "file": "src/routes/iotOverview/components/round/index.less",
              "lines": 52
            },
            {
              "file": "src/routes/iotOverview/index.less",
              "lines": 44
            },
            {
              "file": "src/routes/iotOverview/index.js",
              "lines": 24
            },
            {
              "file": "src/routes/iotOverview/components/round/index.js",
              "lines": 17
            },
            {
              "file": "src/routes/iotOverview/components/map/mapdata/jxfull.js",
              "lines": 2
            }
          ]
        }
      },
      {
        "name": "scalePage",
        "label": "scalePage",
        "dir": "src/routes/scalePage",
        "type": "功能目录",
        "file": "src/routes/scalePage/index.js",
        "lines": 39,
        "fileCount": 1,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "ScalePage",
            "default"
          ],
          "imports": [
            "react"
          ],
          "elements": [],
          "props": [
            "location"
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
              "file": "src/routes/scalePage/index.js",
              "lines": 39
            }
          ]
        }
      },
      {
        "name": "trainingCenter",
        "label": "trainingCenter",
        "dir": "src/routes/trainingCenter",
        "type": "功能目录",
        "file": "src/routes/trainingCenter/index.js",
        "lines": 142,
        "fileCount": 7,
        "empty": "",
        "pattern": "list",
        "patternLabel": "卡片列表",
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
            "split-type",
            "gsap",
            "react-horselight",
            "react-countup"
          ],
          "elements": [
            "Industry",
            "Teacher",
            "Specialized",
            "TimelineCard",
            "ScorllCard",
            "ScrollImg",
            "Progress",
            "Timeline",
            "Countup",
            "Card",
            "PageTitle"
          ],
          "props": [
            "noExpand",
            "title",
            "render"
          ],
          "state": [
            "showL1",
            "showL2",
            "showR1",
            "showR2",
            "currentShowSection"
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
              "file": "src/routes/trainingCenter/center.less",
              "lines": 485
            },
            {
              "file": "src/routes/trainingCenter/teacherPresentation.js",
              "lines": 369
            },
            {
              "file": "src/routes/trainingCenter/hotRecruitment.js",
              "lines": 245
            },
            {
              "file": "src/routes/trainingCenter/trainingOperations.js",
              "lines": 153
            },
            {
              "file": "src/routes/trainingCenter/index.js",
              "lines": 142
            },
            {
              "file": "src/routes/trainingCenter/img/photo.png",
              "lines": 128
            },
            {
              "file": "src/routes/trainingCenter/trainCenter.js",
              "lines": 98
            },
            {
              "file": "src/routes/trainingCenter/img/ljxs.png",
              "lines": 61
            },
            {
              "file": "src/routes/trainingCenter/img/title.png",
              "lines": 61
            },
            {
              "file": "src/routes/trainingCenter/img/header.png",
              "lines": 56
            },
            {
              "file": "src/routes/trainingCenter/img/ljrs.png",
              "lines": 48
            },
            {
              "file": "src/routes/trainingCenter/img/rzzs.png",
              "lines": 48
            },
            {
              "file": "src/routes/trainingCenter/img/ljkb.png",
              "lines": 44
            },
            {
              "file": "src/routes/trainingCenter/index.less",
              "lines": 35
            },
            {
              "file": "src/routes/trainingCenter/trainVideo.js",
              "lines": 19
            },
            {
              "file": "src/routes/trainingCenter/components/pageWrap.js",
              "lines": 13
            },
            {
              "file": "src/routes/trainingCenter/img/hotIcon.png",
              "lines": 11
            },
            {
              "file": "src/routes/trainingCenter/img/tutor2.png",
              "lines": 10
            },
            {
              "file": "src/routes/trainingCenter/img/circleorange.png",
              "lines": 9
            },
            {
              "file": "src/routes/trainingCenter/img/tutor1.png",
              "lines": 8
            },
            {
              "file": "src/routes/trainingCenter/img/Expert.png",
              "lines": 7
            },
            {
              "file": "src/routes/trainingCenter/img/name.png",
              "lines": 6
            },
            {
              "file": "src/routes/trainingCenter/components/pageWrap.less",
              "lines": 5
            },
            {
              "file": "src/routes/trainingCenter/img/plus icon.png",
              "lines": 5
            },
            {
              "file": "src/routes/trainingCenter/img/Polygon(1).png",
              "lines": 4
            },
            {
              "file": "src/routes/trainingCenter/img/Polygon.png",
              "lines": 4
            },
            {
              "file": "src/routes/trainingCenter/img/teacherIcon.png",
              "lines": 4
            },
            {
              "file": "src/routes/trainingCenter/img/circleblue.png",
              "lines": 3
            },
            {
              "file": "src/routes/trainingCenter/img/1-1.png",
              "lines": 0
            },
            {
              "file": "src/routes/trainingCenter/img/1-2.png",
              "lines": 0
            },
            {
              "file": "src/routes/trainingCenter/img/1-3.png",
              "lines": 0
            },
            {
              "file": "src/routes/trainingCenter/img/1.png",
              "lines": 0
            },
            {
              "file": "src/routes/trainingCenter/img/2-1.png",
              "lines": 0
            },
            {
              "file": "src/routes/trainingCenter/img/2-2.png",
              "lines": 0
            },
            {
              "file": "src/routes/trainingCenter/img/2-3.png",
              "lines": 0
            },
            {
              "file": "src/routes/trainingCenter/img/2.png",
              "lines": 0
            },
            {
              "file": "src/routes/trainingCenter/img/3-1.png",
              "lines": 0
            },
            {
              "file": "src/routes/trainingCenter/img/3-2.png",
              "lines": 0
            },
            {
              "file": "src/routes/trainingCenter/img/3-3.png",
              "lines": 0
            },
            {
              "file": "src/routes/trainingCenter/img/3.png",
              "lines": 0
            }
          ]
        }
      },
      {
        "name": "WrapMap",
        "label": "地图",
        "dir": "src/routes/WrapMap",
        "type": "功能目录",
        "file": "src/routes/WrapMap/index.js",
        "lines": 19,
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
            "MapBasic"
          ],
          "props": [
            "current"
          ],
          "state": [
            "hospital"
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
              "file": "src/routes/WrapMap/index.js",
              "lines": 19
            },
            {
              "file": "src/routes/WrapMap/index.less",
              "lines": 4
            }
          ]
        }
      },
      {
        "name": "WrapMapAcctAsset",
        "label": "地图",
        "dir": "src/routes/WrapMapAcctAsset",
        "type": "功能目录",
        "file": "src/routes/WrapMapAcctAsset/index.js",
        "lines": 18,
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
            "WrapMapCanChangeOrg",
            "AutoCarousel"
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
              "file": "src/routes/WrapMapAcctAsset/index.js",
              "lines": 18
            },
            {
              "file": "src/routes/WrapMapAcctAsset/index.less",
              "lines": 7
            }
          ]
        }
      },
      {
        "name": "WrapMapCanChangeOrg",
        "label": "地图",
        "dir": "src/routes/WrapMapCanChangeOrg",
        "type": "功能目录",
        "file": "src/routes/WrapMapCanChangeOrg/index.js",
        "lines": 20,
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
            "DeviceControl",
            "MapBasic"
          ],
          "props": [],
          "state": [
            "hospital"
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
              "file": "src/routes/WrapMapCanChangeOrg/index.js",
              "lines": 20
            },
            {
              "file": "src/routes/WrapMapCanChangeOrg/index.less",
              "lines": 4
            }
          ]
        }
      },
      {
        "name": "WrapMapPad",
        "label": "地图",
        "dir": "src/routes/WrapMapPad",
        "type": "功能目录",
        "file": "src/routes/WrapMapPad/index.js",
        "lines": 25,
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
            "MapBasic",
            "Pad"
          ],
          "props": [
            "current"
          ],
          "state": [
            "hospital"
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
              "file": "src/routes/WrapMapPad/index.js",
              "lines": 25
            },
            {
              "file": "src/routes/WrapMapPad/index.less",
              "lines": 7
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
      "elements": [
        "Progress",
        "Timeline",
        "Card",
        "PageTitle",
        "MapBasic",
        "WrapMapCanChangeOrg",
        "AutoCarousel",
        "DeviceControl"
      ],
      "props": [
        "label",
        "dept",
        "staff",
        "settingType",
        "onCancel",
        "history",
        "listenOrg",
        "urls",
        "show",
        "color",
        "noExpand",
        "title",
        "render",
        "current"
      ],
      "state": [
        "videoSrc",
        "showL1",
        "showL2",
        "showR1",
        "showR2",
        "currentShowSection",
        "deviceInfo",
        "incomeOption",
        "expenditureOption",
        "profitsOption",
        "personexpenditureDepreciationOption",
        "maintanceFeeOption",
        "pageType",
        "urls",
        "fromNow",
        "isLoading",
        "time",
        "tabdate",
        "sum"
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
        "file": "src/routes/assetList/imgs/Others.png",
        "lines": 981
      },
      {
        "file": "src/routes/assetList/imgs/DSA.png",
        "lines": 437
      },
      {
        "file": "src/routes/assetList/imgs/MR.png",
        "lines": 304
      },
      {
        "file": "src/routes/assetList/imgs/US.png",
        "lines": 290
      },
      {
        "file": "src/routes/assetList/imgs/XRAY.png",
        "lines": 273
      },
      {
        "file": "src/routes/assetList/components/canvas/AssetCanvas.js",
        "lines": 243
      },
      {
        "file": "src/routes/assetList/imgs/CT.png",
        "lines": 185
      },
      {
        "file": "src/routes/assetList/AsseList.js",
        "lines": 170
      },
      {
        "file": "src/routes/assetList/AsseListLayout2.js",
        "lines": 164
      },
      {
        "file": "src/routes/assetList/index.less",
        "lines": 162
      },
      {
        "file": "src/routes/assetList/AssetListLayout2.less",
        "lines": 151
      },
      {
        "file": "src/routes/assetList/components/autoscroll/AutoScroll.js",
        "lines": 145
      },
      {
        "file": "src/routes/assetList/components/scroll/index.js",
        "lines": 137
      },
      {
        "file": "src/routes/assetList/imgs/rla.jpg",
        "lines": 132
      },
      {
        "file": "src/routes/assetList/components/index.less",
        "lines": 118
      },
      {
        "file": "src/routes/assetList/imgs/mr.jpg",
        "lines": 118
      },
      {
        "file": "src/routes/assetList/components/echarts/bar.js",
        "lines": 115
      },
      {
        "file": "src/routes/assetList/imgs/ct.jpg",
        "lines": 110
      },
      {
        "file": "src/routes/assetList/imgs/igs.jpg",
        "lines": 110
      },
      {
        "file": "src/routes/assetList/components/item/index.less",
        "lines": 98
      },
      {
        "file": "src/routes/assetList/components/autoItem/index.less",
        "lines": 95
      },
      {
        "file": "src/routes/assetList/components/gauge.js",
        "lines": 88
      },
      {
        "file": "src/routes/assetList/components/echarts/Pie.js",
        "lines": 86
      },
      {
        "file": "src/routes/assetList/components/fade/index.less",
        "lines": 64
      },
      {
        "file": "src/routes/assetList/components/total/index.less",
        "lines": 60
      },
      {
        "file": "src/routes/assetList/components/AssetTable.js",
        "lines": 58
      },
      {
        "file": "src/routes/assetList/components/fade/index.js",
        "lines": 58
      },
      {
        "file": "src/routes/assetList/components/autoItem/index.js",
        "lines": 57
      },
      {
        "file": "src/routes/assetList/components/total/index.js",
        "lines": 52
      },
      {
        "file": "src/routes/assetList/components/total/pie.js",
        "lines": 51
      },
      {
        "file": "src/routes/assetList/components/scroll/index.less",
        "lines": 37
      },
      {
        "file": "src/routes/assetList/components/item/Item.js",
        "lines": 31
      },
      {
        "file": "src/routes/assetList/imgs/um_logo.png",
        "lines": 28
      },
      {
        "file": "src/routes/assetList/components/autoscroll/index.less",
        "lines": 15
      },
      {
        "file": "src/routes/assetList/components/canvas/index.less",
        "lines": 12
      },
      {
        "file": "src/routes/UnitySetting/mockData.json",
        "lines": 875
      },
      {
        "file": "src/routes/UnitySetting/index.js",
        "lines": 166
      },
      {
        "file": "src/routes/UnitySetting/components/MenuTree/index.js",
        "lines": 114
      },
      {
        "file": "src/routes/UnitySetting/components/NodeInfo/index.js",
        "lines": 70
      },
      {
        "file": "src/routes/UnitySetting/components/MenuTree/TitleRender.js",
        "lines": 9
      },
      {
        "file": "src/routes/apmPage/index.js",
        "lines": 40
      },
      {
        "file": "src/routes/AutoCarousel/index.js",
        "lines": 67
      },
      {
        "file": "src/routes/AutoLogin/index.js",
        "lines": 98
      },
      {
        "file": "src/routes/callOperationCenter/compontents/AntMapContainer/img/mapBg2.jpg",
        "lines": 883
      },
      {
        "file": "src/routes/callOperationCenter/compontents/rain/img/raindrop_unit_Copy.png",
        "lines": 561
      },
      {
        "file": "src/routes/callOperationCenter/compontents/rain/img/origin-cloud-@1x.png",
        "lines": 534
      },
      {
        "file": "src/routes/callOperationCenter/compontents/AntMapContainer/img/lv2.png",
        "lines": 491
      },
      {
        "file": "src/routes/callOperationCenter/compontents/AntMapContainer/img/lv3.png",
        "lines": 491
      },
      {
        "file": "src/routes/callOperationCenter/compontents/MapContainer/img/lv2.png",
        "lines": 491
      },
      {
        "file": "src/routes/callOperationCenter/compontents/MapContainer/img/lv3.png",
        "lines": 491
      },
      {
        "file": "src/routes/callOperationCenter/compontents/AntMapContainer/img/lv1.png",
        "lines": 412
      },
      {
        "file": "src/routes/callOperationCenter/compontents/MapContainer/img/lv1.png",
        "lines": 412
      },
      {
        "file": "src/routes/callOperationCenter/compontents/PageTitle/img/GE-HLTHCR_Standard_RGB-White.png",
        "lines": 382
      },
      {
        "file": "src/routes/callOperationCenter/compontents/PageTitle/index.js",
        "lines": 367
      },
      {
        "file": "src/routes/callOperationCenter/compontents/AntMapContainer/img/other.png",
        "lines": 356
      },
      {
        "file": "src/routes/callOperationCenter/compontents/MapContainer/img/other.png",
        "lines": 356
      },
      {
        "file": "src/routes/callOperationCenter/compontents/rain/img/truck-area@1x.png",
        "lines": 347
      },
      {
        "file": "src/routes/callOperationCenter/compontents/rain/img/Big-Cloud@1x.png",
        "lines": 281
      },
      {
        "file": "src/routes/callOperationCenter/compontents/AcctComponentPropsConfigForm/index.js",
        "lines": 264
      },
      {
        "file": "src/routes/callOperationCenter/compontents/rain/img/top-overlay@1x.png",
        "lines": 263
      }
    ],
    "confidence": 0,
    "aliases": [
      {
        "key": "sample-county-dashboard2::src/routes/UnitySetting",
        "name": "src/routes/UnitySetting",
        "label": "UnitySetting",
        "path": "/unitysetting",
        "dir": "src/routes/UnitySetting",
        "modules": 2
      },
      {
        "key": "sample-county-dashboard2::src/routes/apmPage",
        "name": "src/routes/apmPage",
        "label": "apmPage",
        "path": "/apmpage",
        "dir": "src/routes/apmPage",
        "modules": 1
      },
      {
        "key": "sample-county-dashboard2::src/routes/AutoCarousel",
        "name": "src/routes/AutoCarousel",
        "label": "AutoCarousel",
        "path": "/autocarousel",
        "dir": "src/routes/AutoCarousel",
        "modules": 1
      },
      {
        "key": "sample-county-dashboard2::src/routes/AutoLogin",
        "name": "src/routes/AutoLogin",
        "label": "AutoLogin",
        "path": "/autologin",
        "dir": "src/routes/AutoLogin",
        "modules": 1
      },
      {
        "key": "sample-county-dashboard2::src/routes/callOperationCenter",
        "name": "src/routes/callOperationCenter",
        "label": "callOperationCenter",
        "path": "/calloperationcenter",
        "dir": "src/routes/callOperationCenter",
        "modules": 1
      },
      {
        "key": "sample-county-dashboard2::src/routes/Device360",
        "name": "src/routes/Device360",
        "label": "Device360",
        "path": "/device360",
        "dir": "src/routes/Device360",
        "modules": 1
      },
      {
        "key": "sample-county-dashboard2::src/routes/DeviceControl",
        "name": "src/routes/DeviceControl",
        "label": "DeviceControl",
        "path": "/devicecontrol",
        "dir": "src/routes/DeviceControl",
        "modules": 1
      },
      {
        "key": "sample-county-dashboard2::src/routes/DevicePerfOverview",
        "name": "src/routes/DevicePerfOverview",
        "label": "DevicePerfOverview",
        "path": "/deviceperfoverview",
        "dir": "src/routes/DevicePerfOverview",
        "modules": 1
      },
      {
        "key": "sample-county-dashboard2::src/routes/DevicePerfSingle",
        "name": "src/routes/DevicePerfSingle",
        "label": "DevicePerfSingle",
        "path": "/deviceperfsingle",
        "dir": "src/routes/DevicePerfSingle",
        "modules": 1
      },
      {
        "key": "sample-county-dashboard2::src/routes/DeviceQualityControl",
        "name": "src/routes/DeviceQualityControl",
        "label": "DeviceQualityControl",
        "path": "/devicequalitycontrol",
        "dir": "src/routes/DeviceQualityControl",
        "modules": 1
      },
      {
        "key": "sample-county-dashboard2::src/routes/DeviceQualityControlSingle",
        "name": "src/routes/DeviceQualityControlSingle",
        "label": "DeviceQualityControlSingle",
        "path": "/devicequalitycontrolsingle",
        "dir": "src/routes/DeviceQualityControlSingle",
        "modules": 1
      },
      {
        "key": "sample-county-dashboard2::src/routes/DevPreview",
        "name": "src/routes/DevPreview",
        "label": "DevPreview",
        "path": "/devpreview",
        "dir": "src/routes/DevPreview",
        "modules": 1
      },
      {
        "key": "sample-county-dashboard2::src/routes/gradeReview",
        "name": "src/routes/gradeReview",
        "label": "gradeReview",
        "path": "/gradereview",
        "dir": "src/routes/gradeReview",
        "modules": 1
      },
      {
        "key": "sample-county-dashboard2::src/routes/iotOverview",
        "name": "src/routes/iotOverview",
        "label": "iotOverview",
        "path": "/iotoverview",
        "dir": "src/routes/iotOverview",
        "modules": 1
      },
      {
        "key": "sample-county-dashboard2::src/routes/scalePage",
        "name": "src/routes/scalePage",
        "label": "scalePage",
        "path": "/scalepage",
        "dir": "src/routes/scalePage",
        "modules": 1
      },
      {
        "key": "sample-county-dashboard2::src/routes/trainingCenter",
        "name": "src/routes/trainingCenter",
        "label": "trainingCenter",
        "path": "/trainingcenter",
        "dir": "src/routes/trainingCenter",
        "modules": 1
      },
      {
        "key": "sample-county-dashboard2::src/routes/WrapMap",
        "name": "src/routes/WrapMap",
        "label": "WrapMap",
        "path": "/wrapmap",
        "dir": "src/routes/WrapMap",
        "modules": 1
      },
      {
        "key": "sample-county-dashboard2::src/routes/WrapMapAcctAsset",
        "name": "src/routes/WrapMapAcctAsset",
        "label": "WrapMapAcctAsset",
        "path": "/wrapmapacctasset",
        "dir": "src/routes/WrapMapAcctAsset",
        "modules": 1
      },
      {
        "key": "sample-county-dashboard2::src/routes/WrapMapCanChangeOrg",
        "name": "src/routes/WrapMapCanChangeOrg",
        "label": "WrapMapCanChangeOrg",
        "path": "/wrapmapcanchangeorg",
        "dir": "src/routes/WrapMapCanChangeOrg",
        "modules": 1
      },
      {
        "key": "sample-county-dashboard2::src/routes/WrapMapPad",
        "name": "src/routes/WrapMapPad",
        "label": "WrapMapPad",
        "path": "/wrapmappad",
        "dir": "src/routes/WrapMapPad",
        "modules": 1
      }
    ],
    "family": "archive",
    "familyLabel": "源码档案",
    "archive": true
  }
]

/** 按 UI 形态分组，便于页面分区展示 */
export const SAMPLECOUNTYDASHBOARD2_BY_PATTERN = SAMPLECOUNTYDASHBOARD2_DOMAINS.reduce((acc, d) => {
  const key = d.patternLabel || '通用页面'
  if (!acc[key]) acc[key] = []
  acc[key].push(d)
  return acc
}, {})

/** 查单个业务域（按 key） */
export function SAMPLECOUNTYDASHBOARD2_findDomain(key) {
  return SAMPLECOUNTYDASHBOARD2_DOMAINS.find((d) => d.key === key) || null
}

export default {
  project: SAMPLECOUNTYDASHBOARD2_PROJECT,
  domains: SAMPLECOUNTYDASHBOARD2_DOMAINS,
  byPattern: SAMPLECOUNTYDASHBOARD2_BY_PATTERN,
}
