/**
 * data/legacy/sample-monitor-web.js · sample-monitor-web 存量功能内容层
 * ===============================================================
 * 脱敏重实现自存量项目 sample-monitor-web（React / Ant Design / Vite / ECharts / 二维码）。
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
export const SAMPLEMONITORWEB_PROJECT = {
  name: "sample-monitor-web",
  slug: "sample-monitor-web",
  stack: ["React","Ant Design","Vite","ECharts","二维码"],
  source: "front-end",
  sourceLabel: "前端项目库",
  description: "示范医院数据监控平台",
  domainCount: 8,
  moduleCount: 51,
}

/** 业务域清单：每个域是一张能筛选、能增删改的表 */
export const SAMPLEMONITORWEB_DOMAINS = [
  {
    "key": "sample-monitor-web::src/pages/userConfig",
    "label": "配置与设置",
    "name": "配置与设置",
    "page": {
      "path": "/userconfig",
      "rawPath": "/userconfig",
      "name": "userConfig",
      "kind": "form",
      "dir": "src/pages/userConfig",
      "from": "dir",
      "content": null
    },
    "modules": [
      {
        "name": "userConfig",
        "label": "配置中心",
        "dir": "src/pages/userConfig",
        "type": "功能目录",
        "file": "src/pages/userConfig/userConfig.jsx",
        "lines": 186,
        "fileCount": 2,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.65,
        "columnCount": 1,
        "fieldCount": 1,
        "profile": {
          "exports": [],
          "imports": [
            "react",
            "antd"
          ],
          "elements": [],
          "props": [
            "onClose"
          ],
          "state": [
            "data",
            "pagination",
            "total",
            "editParams",
            "show",
            "roleList",
            "loading",
            "isEdit"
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
              "file": "src/pages/userConfig/edit/edit.jsx",
              "lines": 246
            },
            {
              "file": "src/pages/userConfig/userConfig.jsx",
              "lines": 186
            },
            {
              "file": "src/pages/userConfig/index.scss",
              "lines": 44
            },
            {
              "file": "src/pages/userConfig/edit/edit.scss",
              "lines": 16
            }
          ]
        }
      },
      {
        "name": "configCenter",
        "label": "配置中心",
        "dir": "src/pages/configCenter",
        "type": "功能目录",
        "file": "src/pages/configCenter/configCenter.jsx",
        "lines": 424,
        "fileCount": 2,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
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
            "antd",
            "@ant-design/icons"
          ],
          "elements": [],
          "props": [],
          "state": [
            "data",
            "deviceTypeOptions",
            "importanceOption",
            "sensitivityOption",
            "filterValue",
            "tableLoading",
            "error",
            "tableParams",
            "editParams",
            "editingId"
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
              "file": "src/pages/configCenter/configCenter.jsx",
              "lines": 424
            },
            {
              "file": "src/pages/configCenter/index.scss",
              "lines": 81
            },
            {
              "file": "src/pages/configCenter/assetReducer.js",
              "lines": 54
            }
          ]
        }
      },
      {
        "name": "deviceConfig",
        "label": "配置中心",
        "dir": "src/pages/deviceConfig",
        "type": "功能目录",
        "file": "src/pages/deviceConfig/deviceConfig.jsx",
        "lines": 533,
        "fileCount": 3,
        "empty": "",
        "pattern": "chart",
        "patternLabel": "图表看板",
        "confidence": 0.3,
        "columnCount": 0,
        "fieldCount": 1,
        "profile": {
          "exports": [],
          "imports": [
            "react",
            "react-router-dom",
            "antd",
            "@ant-design/icons",
            "dayjs"
          ],
          "elements": [],
          "props": [
            "data"
          ],
          "state": [
            "data",
            "deviceTypeOptions",
            "branchOptions",
            "pagination",
            "total",
            "editParams",
            "show",
            "bindModalVisible",
            "selectedDevice",
            "sortConfig",
            "loading",
            "deviceList",
            "selectedRowKeys",
            "searchValue"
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
              "file": "src/pages/deviceConfig/deviceConfig.jsx",
              "lines": 533
            },
            {
              "file": "src/pages/deviceConfig/edit/edit.jsx",
              "lines": 521
            },
            {
              "file": "src/pages/deviceConfig/bind/bind.jsx",
              "lines": 401
            },
            {
              "file": "src/pages/deviceConfig/index.scss",
              "lines": 38
            },
            {
              "file": "src/pages/deviceConfig/bind/bind.scss",
              "lines": 33
            },
            {
              "file": "src/pages/deviceConfig/edit/edit.scss",
              "lines": 16
            }
          ]
        }
      },
      {
        "name": "DeviceOverview",
        "label": "总览",
        "dir": "src/components/DeviceConfigList/DeviceOverview.jsx",
        "type": "自研组件",
        "file": "src/components/DeviceConfigList/DeviceOverview.jsx",
        "lines": 917,
        "fileCount": 1,
        "empty": "",
        "pattern": "dashboard",
        "patternLabel": "仪表盘",
        "confidence": 0.3,
        "columnCount": 0,
        "fieldCount": 1,
        "profile": {
          "exports": [],
          "imports": [
            "react",
            "react-router-dom",
            "antd",
            "@ant-design/icons",
            "echarts-for-react"
          ],
          "elements": [],
          "props": [],
          "state": [
            "data",
            "filteredData",
            "groupedData",
            "deviceTypeOptions",
            "departmentOptions",
            "brandOptions",
            "hospitalOptions",
            "expandedHospitals",
            "pageSize",
            "examCounts",
            "kpisData",
            "isSmallScreen",
            "filters"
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
    "columns": [
      {
        "key": "loginName",
        "label": "登录用户名"
      }
    ],
    "fields": [
      {
        "key": "name",
        "label": "姓名",
        "type": "input"
      },
      {
        "key": "f_1",
        "label": "要绑定的设备",
        "type": "input"
      },
      {
        "key": "hospital",
        "label": "机构",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "name",
        "label": "姓名",
        "type": "input"
      },
      {
        "key": "f_1",
        "label": "要绑定的设备",
        "type": "input"
      },
      {
        "key": "hospital",
        "label": "机构",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "sample-monitor-web::src/pages/userConfig#0",
        "loginName": "示例用户 A"
      },
      {
        "__id": "sample-monitor-web::src/pages/userConfig#1",
        "loginName": "示例用户 B"
      },
      {
        "__id": "sample-monitor-web::src/pages/userConfig#2",
        "loginName": "示例用户 C"
      },
      {
        "__id": "sample-monitor-web::src/pages/userConfig#3",
        "loginName": "示例用户 A"
      },
      {
        "__id": "sample-monitor-web::src/pages/userConfig#4",
        "loginName": "示例用户 C"
      },
      {
        "__id": "sample-monitor-web::src/pages/userConfig#5",
        "loginName": "示例用户 A"
      },
      {
        "__id": "sample-monitor-web::src/pages/userConfig#6",
        "loginName": "示例用户 C"
      },
      {
        "__id": "sample-monitor-web::src/pages/userConfig#7",
        "loginName": "示例用户 B"
      }
    ],
    "profile": {
      "exports": [],
      "imports": [],
      "elements": [],
      "props": [],
      "state": [
        "groupedData",
        "departmentOptions",
        "brandOptions",
        "hospitalOptions",
        "expandedHospitals",
        "pageSize",
        "examCounts",
        "kpisData",
        "isSmallScreen",
        "filters"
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
        "file": "src/pages/userConfig/edit/edit.jsx",
        "lines": 246
      },
      {
        "file": "src/pages/userConfig/userConfig.jsx",
        "lines": 186
      },
      {
        "file": "src/pages/userConfig/index.scss",
        "lines": 44
      },
      {
        "file": "src/pages/userConfig/edit/edit.scss",
        "lines": 16
      },
      {
        "file": "src/pages/configCenter/configCenter.jsx",
        "lines": 424
      },
      {
        "file": "src/pages/configCenter/index.scss",
        "lines": 81
      },
      {
        "file": "src/pages/configCenter/assetReducer.js",
        "lines": 54
      },
      {
        "file": "src/pages/deviceConfig/deviceConfig.jsx",
        "lines": 533
      },
      {
        "file": "src/pages/deviceConfig/edit/edit.jsx",
        "lines": 521
      },
      {
        "file": "src/pages/deviceConfig/bind/bind.jsx",
        "lines": 401
      },
      {
        "file": "src/pages/deviceConfig/index.scss",
        "lines": 38
      },
      {
        "file": "src/pages/deviceConfig/bind/bind.scss",
        "lines": 33
      },
      {
        "file": "src/pages/deviceConfig/edit/edit.scss",
        "lines": 16
      }
    ],
    "confidence": 0.65,
    "aliases": [
      {
        "key": "sample-monitor-web::src/pages/configCenter",
        "name": "src/pages/configCenter",
        "label": "configCenter",
        "path": "/configcenter",
        "dir": "src/pages/configCenter",
        "modules": 1
      },
      {
        "key": "sample-monitor-web::src/pages/deviceConfig",
        "name": "src/pages/deviceConfig",
        "label": "deviceConfig",
        "path": "/deviceconfig",
        "dir": "src/pages/deviceConfig",
        "modules": 1
      },
      {
        "key": "sample-monitor-web::DeviceConfigList",
        "name": "DeviceConfigList",
        "label": "DeviceConfigList",
        "path": "",
        "dir": "",
        "modules": 1
      }
    ],
    "family": "config",
    "familyLabel": "配置与设置"
  },
  {
    "key": "sample-monitor-web::deviceMetrics",
    "label": "deviceMetrics",
    "name": "deviceMetrics",
    "page": null,
    "modules": [
      {
        "name": "DeviceMetrics",
        "label": "设备管理",
        "dir": "src/components/deviceMetrics/DeviceMetrics.jsx",
        "type": "自研组件",
        "file": "src/components/deviceMetrics/DeviceMetrics.jsx",
        "lines": 101,
        "fileCount": 1,
        "empty": "",
        "pattern": "dashboard",
        "patternLabel": "仪表盘",
        "confidence": 0.35,
        "columnCount": 10,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "react",
            "antd",
            "@ant-design/icons"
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
        "name": "DeviceMutilMetrics",
        "label": "设备管理",
        "dir": "src/components/deviceMetrics/DeviceMutilMetrics.jsx",
        "type": "自研组件",
        "file": "src/components/deviceMetrics/DeviceMutilMetrics.jsx",
        "lines": 147,
        "fileCount": 1,
        "empty": "",
        "pattern": "dashboard",
        "patternLabel": "仪表盘",
        "confidence": 0.35,
        "columnCount": 10,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "react",
            "antd",
            "@ant-design/icons"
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
    "pattern": "dashboard",
    "patternLabel": "仪表盘",
    "columns": [
      {
        "key": "averagePowerOnRate",
        "label": "平均开机率"
      },
      {
        "key": "totalPowerOnDays",
        "label": "总开机天数"
      },
      {
        "key": "averageUsageRate",
        "label": "平均使用率"
      },
      {
        "key": "totalExamCount",
        "label": "检查总人次"
      },
      {
        "key": "dailyExamCount",
        "label": "日均检查人次"
      },
      {
        "key": "totalExamParts",
        "label": "检查总部位数"
      },
      {
        "key": "totalExamDuration",
        "label": "总检查时长"
      },
      {
        "key": "dailyExamDuration",
        "label": "日均检查时长"
      }
    ],
    "fields": [
      {
        "key": "averagePowerOnRate",
        "label": "平均开机率",
        "type": "input"
      },
      {
        "key": "totalPowerOnDays",
        "label": "总开机天数",
        "type": "input"
      },
      {
        "key": "averageUsageRate",
        "label": "平均使用率",
        "type": "input"
      },
      {
        "key": "totalExamCount",
        "label": "检查总人次",
        "type": "input"
      },
      {
        "key": "dailyExamCount",
        "label": "日均检查人次",
        "type": "input"
      },
      {
        "key": "totalExamParts",
        "label": "检查总部位数",
        "type": "input"
      },
      {
        "key": "totalExamDuration",
        "label": "总检查时长",
        "type": "input"
      },
      {
        "key": "dailyExamDuration",
        "label": "日均检查时长",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "averagePowerOnRate",
        "label": "平均开机率",
        "type": "input"
      },
      {
        "key": "totalPowerOnDays",
        "label": "总开机天数",
        "type": "input"
      },
      {
        "key": "averageUsageRate",
        "label": "平均使用率",
        "type": "input"
      },
      {
        "key": "totalExamCount",
        "label": "检查总人次",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "sample-monitor-web::src/components/deviceMetrics/DeviceMetrics.jsx#0",
        "averagePowerOnRate": "平均开机率-34",
        "totalPowerOnDays": "391",
        "averageUsageRate": "平均使用率-83",
        "totalExamCount": "132",
        "dailyExamCount": "827",
        "totalExamParts": "571",
        "totalExamDuration": "261",
        "dailyExamDuration": "日均检查时长-65",
        "averageExamTime": "4月25日",
        "averageIntervalTime": "2月27日"
      },
      {
        "__id": "sample-monitor-web::src/components/deviceMetrics/DeviceMetrics.jsx#1",
        "averagePowerOnRate": "平均开机率-33",
        "totalPowerOnDays": "16",
        "averageUsageRate": "平均使用率-28",
        "totalExamCount": "799",
        "dailyExamCount": "636",
        "totalExamParts": "872",
        "totalExamDuration": "844",
        "dailyExamDuration": "日均检查时长-68",
        "averageExamTime": "3月22日",
        "averageIntervalTime": "9月28日"
      },
      {
        "__id": "sample-monitor-web::src/components/deviceMetrics/DeviceMetrics.jsx#2",
        "averagePowerOnRate": "平均开机率-18",
        "totalPowerOnDays": "529",
        "averageUsageRate": "平均使用率-53",
        "totalExamCount": "702",
        "dailyExamCount": "141",
        "totalExamParts": "53",
        "totalExamDuration": "911",
        "dailyExamDuration": "日均检查时长-47",
        "averageExamTime": "10月27日",
        "averageIntervalTime": "4月17日"
      },
      {
        "__id": "sample-monitor-web::src/components/deviceMetrics/DeviceMetrics.jsx#3",
        "averagePowerOnRate": "平均开机率-39",
        "totalPowerOnDays": "306",
        "averageUsageRate": "平均使用率-74",
        "totalExamCount": "537",
        "dailyExamCount": "386",
        "totalExamParts": "886",
        "totalExamDuration": "238",
        "dailyExamDuration": "日均检查时长-60",
        "averageExamTime": "9月24日",
        "averageIntervalTime": "7月6日"
      },
      {
        "__id": "sample-monitor-web::src/components/deviceMetrics/DeviceMetrics.jsx#4",
        "averagePowerOnRate": "平均开机率-46",
        "totalPowerOnDays": "115",
        "averageUsageRate": "平均使用率-81",
        "totalExamCount": "396",
        "dailyExamCount": "411",
        "totalExamParts": "963",
        "totalExamDuration": "257",
        "dailyExamDuration": "日均检查时长-97",
        "averageExamTime": "4月9日",
        "averageIntervalTime": "6月3日"
      },
      {
        "__id": "sample-monitor-web::src/components/deviceMetrics/DeviceMetrics.jsx#5",
        "averagePowerOnRate": "平均开机率-93",
        "totalPowerOnDays": "428",
        "averageUsageRate": "平均使用率-54",
        "totalExamCount": "135",
        "dailyExamCount": "288",
        "totalExamParts": "692",
        "totalExamDuration": "912",
        "dailyExamDuration": "日均检查时长-80",
        "averageExamTime": "7月22日",
        "averageIntervalTime": "9月28日"
      },
      {
        "__id": "sample-monitor-web::src/components/deviceMetrics/DeviceMetrics.jsx#6",
        "averagePowerOnRate": "平均开机率-90",
        "totalPowerOnDays": "973",
        "averageUsageRate": "平均使用率-67",
        "totalExamCount": "758",
        "dailyExamCount": "977",
        "totalExamParts": "833",
        "totalExamDuration": "403",
        "dailyExamDuration": "日均检查时长-17",
        "averageExamTime": "2月7日",
        "averageIntervalTime": "12月13日"
      },
      {
        "__id": "sample-monitor-web::src/components/deviceMetrics/DeviceMetrics.jsx#7",
        "averagePowerOnRate": "平均开机率-25",
        "totalPowerOnDays": "466",
        "averageUsageRate": "平均使用率-22",
        "totalExamCount": "825",
        "dailyExamCount": "906",
        "totalExamParts": "430",
        "totalExamDuration": "314",
        "dailyExamDuration": "日均检查时长-94",
        "averageExamTime": "9月8日",
        "averageIntervalTime": "7月14日"
      }
    ],
    "profile": {
      "exports": [],
      "imports": [
        "react",
        "antd",
        "@ant-design/icons"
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
    "confidence": 0.35
  },
  {
    "key": "sample-monitor-web::src/pages/equipmentHealthStatus",
    "label": "EquipmentHealthStatus",
    "name": "src/pages/equipmentHealthStatus",
    "page": {
      "path": "/equipment/health-status",
      "rawPath": "/equipment/health-status",
      "name": "EquipmentHealthStatus",
      "kind": "other",
      "dir": "src/pages/equipmentHealthStatus",
      "from": "route",
      "content": {
        "labels": [],
        "stateKeys": [],
        "actions": [],
        "enums": [],
        "actionFns": [],
        "components": [
          {
            "name": "HealthStatusCardDeatil",
            "from": "./HealthStatusCardDeatil/HealthStatusCardDeatil"
          },
          {
            "name": "MutiDetail",
            "from": "./MutiDetail"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "equipmentHealthStatus",
        "label": "设备管理",
        "dir": "src/pages/equipmentHealthStatus",
        "type": "功能目录",
        "file": "src/pages/equipmentHealthStatus/index.jsx",
        "lines": 93,
        "fileCount": 7,
        "empty": "",
        "pattern": "dashboard",
        "patternLabel": "仪表盘",
        "confidence": 0.75,
        "columnCount": 11,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "updateCTData",
            "arrayToObject",
            "formatObjectToArray",
            "transformTimeSlotData",
            "formatNestedObject",
            "seriesownConfig",
            "formatEChartsData",
            "default"
          ],
          "imports": [
            "react",
            "antd",
            "react-router-dom",
            "@ant-design/icons",
            "echarts"
          ],
          "elements": [
            "DeviceHealthDashboardTotal",
            "AlertCenterList",
            "WorkOrderManagement",
            "Tabs",
            "DeviceHealthDashboard",
            "DeviceStatusDetail"
          ],
          "props": [
            "data"
          ],
          "state": [
            "deviceList",
            "selectValue",
            "defaultValue",
            "defauitActiveValue",
            "drillState",
            "formattedData",
            "isNoData",
            "isLoading",
            "levelStack",
            "currentData",
            "value",
            "range",
            "check",
            "deviceType",
            "cardList"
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
              "file": "src/pages/equipmentHealthStatus/TabCard/DeviceHealthDashboardTotal.jsx",
              "lines": 460
            },
            {
              "file": "src/pages/equipmentHealthStatus/default.jsx",
              "lines": 440
            },
            {
              "file": "src/pages/equipmentHealthStatus/TabCard/DrillDownPie.jsx",
              "lines": 285
            },
            {
              "file": "src/pages/equipmentHealthStatus/TabCard/default.js",
              "lines": 205
            },
            {
              "file": "src/pages/equipmentHealthStatus/HealthStatusCardDeatil/HealthStatusCardDeatil.jsx",
              "lines": 173
            },
            {
              "file": "src/pages/equipmentHealthStatus/DefaultCard.jsx",
              "lines": 129
            },
            {
              "file": "src/pages/equipmentHealthStatus/index.jsx",
              "lines": 93
            },
            {
              "file": "src/pages/equipmentHealthStatus/TabCard/AlarPositionChart.jsx",
              "lines": 89
            },
            {
              "file": "src/pages/equipmentHealthStatus/MutiDetail.jsx",
              "lines": 82
            },
            {
              "file": "src/pages/equipmentHealthStatus/StatusTabBar.jsx",
              "lines": 67
            },
            {
              "file": "src/pages/equipmentHealthStatus/TabCard/useBreakpoint.js",
              "lines": 62
            },
            {
              "file": "src/pages/equipmentHealthStatus/TabCard/index.scss",
              "lines": 39
            },
            {
              "file": "src/pages/equipmentHealthStatus/index.scss",
              "lines": 21
            }
          ]
        }
      }
    ],
    "pattern": "dashboard",
    "patternLabel": "仪表盘",
    "columns": [
      {
        "key": "deviceRepair",
        "label": "维修工单"
      },
      {
        "key": "devicePm",
        "label": "保养工单"
      },
      {
        "key": "totalMa",
        "label": "当前球管曝光量"
      },
      {
        "key": "totalMaGrowth",
        "label": "选定范围内曝光量"
      },
      {
        "key": "avg",
        "label": "平均值"
      },
      {
        "key": "max",
        "label": "最大值"
      },
      {
        "key": "min",
        "label": "最小值"
      },
      {
        "key": "remoteHours",
        "label": "远程修复"
      }
    ],
    "fields": [
      {
        "key": "deviceRepair",
        "label": "维修工单",
        "type": "input"
      },
      {
        "key": "devicePm",
        "label": "保养工单",
        "type": "input"
      },
      {
        "key": "totalMa",
        "label": "当前球管曝光量",
        "type": "input"
      },
      {
        "key": "totalMaGrowth",
        "label": "选定范围内曝光量",
        "type": "input"
      },
      {
        "key": "avg",
        "label": "平均值",
        "type": "input"
      },
      {
        "key": "max",
        "label": "最大值",
        "type": "input"
      },
      {
        "key": "min",
        "label": "最小值",
        "type": "input"
      },
      {
        "key": "remoteHours",
        "label": "远程修复",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "deviceRepair",
        "label": "维修工单",
        "type": "input"
      },
      {
        "key": "devicePm",
        "label": "保养工单",
        "type": "input"
      },
      {
        "key": "totalMa",
        "label": "当前球管曝光量",
        "type": "input"
      },
      {
        "key": "totalMaGrowth",
        "label": "选定范围内曝光量",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [
      {
        "label": "部门A"
      },
      {
        "label": "小组A1"
      },
      {
        "label": "小组A2"
      },
      {
        "label": "小组A3"
      },
      {
        "label": "部门B"
      },
      {
        "label": "小组B1"
      }
    ],
    "rows": [
      {
        "__id": "sample-monitor-web::src/pages/equipmentHealthStatus#0",
        "deviceRepair": "维修工单-64",
        "devicePm": "保养工单-92",
        "totalMa": "162",
        "totalMaGrowth": "507",
        "avg": "平均值-17",
        "max": "最大值-43",
        "min": "最小值-29",
        "remoteHours": "远程修复-32",
        "activeHours": "主动维修-34",
        "remote": "远程修复-43",
        "active": "主动维修-27"
      },
      {
        "__id": "sample-monitor-web::src/pages/equipmentHealthStatus#1",
        "deviceRepair": "维修工单-43",
        "devicePm": "保养工单-83",
        "totalMa": "259",
        "totalMaGrowth": "534",
        "avg": "平均值-42",
        "max": "最大值-32",
        "min": "最小值-62",
        "remoteHours": "远程修复-89",
        "activeHours": "主动维修-85",
        "remote": "远程修复-52",
        "active": "主动维修-64"
      },
      {
        "__id": "sample-monitor-web::src/pages/equipmentHealthStatus#2",
        "deviceRepair": "维修工单-26",
        "devicePm": "保养工单-32",
        "totalMa": "836",
        "totalMaGrowth": "333",
        "avg": "平均值-53",
        "max": "最大值-75",
        "min": "最小值-59",
        "remoteHours": "远程修复-76",
        "activeHours": "主动维修-36",
        "remote": "远程修复-57",
        "active": "主动维修-69"
      },
      {
        "__id": "sample-monitor-web::src/pages/equipmentHealthStatus#3",
        "deviceRepair": "维修工单-91",
        "devicePm": "保养工单-93",
        "totalMa": "113",
        "totalMaGrowth": "284",
        "avg": "平均值-98",
        "max": "最大值-22",
        "min": "最小值-64",
        "remoteHours": "远程修复-59",
        "activeHours": "主动维修-99",
        "remote": "远程修复-52",
        "active": "主动维修-38"
      },
      {
        "__id": "sample-monitor-web::src/pages/equipmentHealthStatus#4",
        "deviceRepair": "维修工单-84",
        "devicePm": "保养工单-68",
        "totalMa": "406",
        "totalMaGrowth": "371",
        "avg": "平均值-95",
        "max": "最大值-35",
        "min": "最小值-29",
        "remoteHours": "远程修复-34",
        "activeHours": "主动维修-30",
        "remote": "远程修复-33",
        "active": "主动维修-49"
      },
      {
        "__id": "sample-monitor-web::src/pages/equipmentHealthStatus#5",
        "deviceRepair": "维修工单-79",
        "devicePm": "保养工单-99",
        "totalMa": "959",
        "totalMaGrowth": "718",
        "avg": "平均值-54",
        "max": "最大值-16",
        "min": "最小值-54",
        "remoteHours": "远程修复-97",
        "activeHours": "主动维修-81",
        "remote": "远程修复-50",
        "active": "主动维修-14"
      },
      {
        "__id": "sample-monitor-web::src/pages/equipmentHealthStatus#6",
        "deviceRepair": "维修工单-62",
        "devicePm": "保养工单-36",
        "totalMa": "472",
        "totalMaGrowth": "269",
        "avg": "平均值-27",
        "max": "最大值-19",
        "min": "最小值-71",
        "remoteHours": "远程修复-66",
        "activeHours": "主动维修-62",
        "remote": "远程修复-33",
        "active": "主动维修-67"
      },
      {
        "__id": "sample-monitor-web::src/pages/equipmentHealthStatus#7",
        "deviceRepair": "维修工单-11",
        "devicePm": "保养工单-43",
        "totalMa": "525",
        "totalMaGrowth": "32",
        "avg": "平均值-58",
        "max": "最大值-20",
        "min": "最小值-54",
        "remoteHours": "远程修复-87",
        "activeHours": "主动维修-19",
        "remote": "远程修复-62",
        "active": "主动维修-44"
      }
    ],
    "profile": {
      "exports": [
        "updateCTData",
        "arrayToObject",
        "formatObjectToArray",
        "transformTimeSlotData",
        "formatNestedObject",
        "seriesownConfig",
        "formatEChartsData",
        "default"
      ],
      "imports": [
        "react",
        "antd",
        "react-router-dom",
        "@ant-design/icons",
        "echarts"
      ],
      "elements": [
        "DeviceHealthDashboardTotal",
        "AlertCenterList",
        "WorkOrderManagement",
        "Tabs",
        "DeviceHealthDashboard",
        "DeviceStatusDetail"
      ],
      "props": [
        "data"
      ],
      "state": [
        "deviceList",
        "selectValue",
        "defaultValue",
        "defauitActiveValue",
        "drillState",
        "formattedData",
        "isNoData",
        "isLoading",
        "levelStack",
        "currentData",
        "value",
        "range",
        "check",
        "deviceType",
        "cardList"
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
        "file": "src/pages/equipmentHealthStatus/TabCard/DeviceHealthDashboardTotal.jsx",
        "lines": 460
      },
      {
        "file": "src/pages/equipmentHealthStatus/default.jsx",
        "lines": 440
      },
      {
        "file": "src/pages/equipmentHealthStatus/TabCard/DrillDownPie.jsx",
        "lines": 285
      },
      {
        "file": "src/pages/equipmentHealthStatus/TabCard/default.js",
        "lines": 205
      },
      {
        "file": "src/pages/equipmentHealthStatus/HealthStatusCardDeatil/HealthStatusCardDeatil.jsx",
        "lines": 173
      },
      {
        "file": "src/pages/equipmentHealthStatus/DefaultCard.jsx",
        "lines": 129
      },
      {
        "file": "src/pages/equipmentHealthStatus/index.jsx",
        "lines": 93
      },
      {
        "file": "src/pages/equipmentHealthStatus/TabCard/AlarPositionChart.jsx",
        "lines": 89
      },
      {
        "file": "src/pages/equipmentHealthStatus/MutiDetail.jsx",
        "lines": 82
      },
      {
        "file": "src/pages/equipmentHealthStatus/StatusTabBar.jsx",
        "lines": 67
      },
      {
        "file": "src/pages/equipmentHealthStatus/TabCard/useBreakpoint.js",
        "lines": 62
      },
      {
        "file": "src/pages/equipmentHealthStatus/TabCard/index.scss",
        "lines": 39
      },
      {
        "file": "src/pages/equipmentHealthStatus/index.scss",
        "lines": 21
      }
    ],
    "confidence": 0.75
  },
  {
    "key": "sample-monitor-web::deviceDetail",
    "label": "deviceDetail",
    "name": "deviceDetail",
    "page": null,
    "modules": [
      {
        "name": "DeviceDetail",
        "label": "详情页",
        "dir": "src/components/deviceDetail/DeviceDetail.jsx",
        "type": "自研组件",
        "file": "src/components/deviceDetail/DeviceDetail.jsx",
        "lines": 203,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 5,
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
        "name": "ExamTimeDistTimePicker",
        "label": "ExamTimeDistTimePicker",
        "dir": "src/components/deviceDetail/ExamTimeDistTimePicker.jsx",
        "type": "自研组件",
        "file": "src/components/deviceDetail/ExamTimeDistTimePicker.jsx",
        "lines": 376,
        "fileCount": 1,
        "empty": "",
        "pattern": "form-editor",
        "patternLabel": "表单编辑",
        "confidence": 0.3,
        "columnCount": 0,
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
            "timeRange",
            "currentMonth",
            "chartData",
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
          "dirFiles": []
        }
      }
    ],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "powerOnTime",
        "label": "开关机时间"
      },
      {
        "key": "usageRate",
        "label": "使用率"
      },
      {
        "key": "scanPart",
        "label": "扫描部位/序列分布"
      },
      {
        "key": "examTimeDist",
        "label": "检查时间分布"
      },
      {
        "key": "sequenceDetail",
        "label": "检查与序列详情"
      }
    ],
    "fields": [
      {
        "key": "powerOnTime",
        "label": "开关机时间",
        "type": "input"
      },
      {
        "key": "usageRate",
        "label": "使用率",
        "type": "input"
      },
      {
        "key": "scanPart",
        "label": "扫描部位/序列分布",
        "type": "input"
      },
      {
        "key": "examTimeDist",
        "label": "检查时间分布",
        "type": "input"
      },
      {
        "key": "sequenceDetail",
        "label": "检查与序列详情",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "powerOnTime",
        "label": "开关机时间",
        "type": "input"
      },
      {
        "key": "usageRate",
        "label": "使用率",
        "type": "input"
      },
      {
        "key": "scanPart",
        "label": "扫描部位/序列分布",
        "type": "input"
      },
      {
        "key": "examTimeDist",
        "label": "检查时间分布",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "sample-monitor-web::src/components/deviceDetail/DeviceDetail.jsx#0",
        "powerOnTime": "12月9日",
        "usageRate": "使用率-40",
        "scanPart": "扫描部位/序列分布-17",
        "examTimeDist": "9月4日",
        "sequenceDetail": "检查与序列详情-99"
      },
      {
        "__id": "sample-monitor-web::src/components/deviceDetail/DeviceDetail.jsx#1",
        "powerOnTime": "3月14日",
        "usageRate": "使用率-31",
        "scanPart": "扫描部位/序列分布-22",
        "examTimeDist": "8月17日",
        "sequenceDetail": "检查与序列详情-10"
      },
      {
        "__id": "sample-monitor-web::src/components/deviceDetail/DeviceDetail.jsx#2",
        "powerOnTime": "6月7日",
        "usageRate": "使用率-40",
        "scanPart": "扫描部位/序列分布-83",
        "examTimeDist": "11月14日",
        "sequenceDetail": "检查与序列详情-57"
      },
      {
        "__id": "sample-monitor-web::src/components/deviceDetail/DeviceDetail.jsx#3",
        "powerOnTime": "1月16日",
        "usageRate": "使用率-13",
        "scanPart": "扫描部位/序列分布-52",
        "examTimeDist": "6月7日",
        "sequenceDetail": "检查与序列详情-24"
      },
      {
        "__id": "sample-monitor-web::src/components/deviceDetail/DeviceDetail.jsx#4",
        "powerOnTime": "12月17日",
        "usageRate": "使用率-64",
        "scanPart": "扫描部位/序列分布-97",
        "examTimeDist": "5月4日",
        "sequenceDetail": "检查与序列详情-73"
      },
      {
        "__id": "sample-monitor-web::src/components/deviceDetail/DeviceDetail.jsx#5",
        "powerOnTime": "7月2日",
        "usageRate": "使用率-65",
        "scanPart": "扫描部位/序列分布-98",
        "examTimeDist": "4月17日",
        "sequenceDetail": "检查与序列详情-40"
      },
      {
        "__id": "sample-monitor-web::src/components/deviceDetail/DeviceDetail.jsx#6",
        "powerOnTime": "6月23日",
        "usageRate": "使用率-90",
        "scanPart": "扫描部位/序列分布-55",
        "examTimeDist": "11月22日",
        "sequenceDetail": "检查与序列详情-61"
      },
      {
        "__id": "sample-monitor-web::src/components/deviceDetail/DeviceDetail.jsx#7",
        "powerOnTime": "9月16日",
        "usageRate": "使用率-65",
        "scanPart": "扫描部位/序列分布-68",
        "examTimeDist": "6月3日",
        "sequenceDetail": "检查与序列详情-42"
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
        "timeRange",
        "currentMonth",
        "chartData",
        "loading"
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
    "confidence": 0.32
  },
  {
    "key": "sample-monitor-web::commonTable",
    "label": "commonTable",
    "name": "commonTable",
    "page": null,
    "modules": [
      {
        "name": "ExamTimeTable",
        "label": "ExamTimeTable",
        "dir": "src/components/commonTable/ExamTimeTable.jsx",
        "type": "自研组件",
        "file": "src/components/commonTable/ExamTimeTable.jsx",
        "lines": 452,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "react",
            "antd",
            "@ant-design/icons"
          ],
          "elements": [],
          "props": [],
          "state": [
            "searchParams"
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
        "name": "SequenceDetailTable",
        "label": "详情页",
        "dir": "src/components/commonTable/SequenceDetailTable.jsx",
        "type": "自研组件",
        "file": "src/components/commonTable/SequenceDetailTable.jsx",
        "lines": 359,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.65,
        "columnCount": 2,
        "fieldCount": 2,
        "profile": {
          "exports": [],
          "imports": [
            "react",
            "antd"
          ],
          "elements": [],
          "props": [],
          "state": [
            "searchParams",
            "tempSearchParams",
            "dataSource",
            "pagination",
            "loading",
            "sorter"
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
    "columns": [
      {
        "key": "index",
        "label": "行号"
      },
      {
        "key": "description",
        "label": "检查描述"
      }
    ],
    "fields": [
      {
        "key": "columnKey",
        "label": "column 键值",
        "type": "input"
      },
      {
        "key": "order",
        "label": "排序",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "columnKey",
        "label": "column 键值",
        "type": "input"
      },
      {
        "key": "order",
        "label": "排序",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "sample-monitor-web::src/components/commonTable/SequenceDetailTable.jsx#0",
        "index": "行号-98",
        "description": "检查描述-22"
      },
      {
        "__id": "sample-monitor-web::src/components/commonTable/SequenceDetailTable.jsx#1",
        "index": "行号-43",
        "description": "检查描述-85"
      },
      {
        "__id": "sample-monitor-web::src/components/commonTable/SequenceDetailTable.jsx#2",
        "index": "行号-70",
        "description": "检查描述-70"
      },
      {
        "__id": "sample-monitor-web::src/components/commonTable/SequenceDetailTable.jsx#3",
        "index": "行号-49",
        "description": "检查描述-33"
      },
      {
        "__id": "sample-monitor-web::src/components/commonTable/SequenceDetailTable.jsx#4",
        "index": "行号-26",
        "description": "检查描述-36"
      },
      {
        "__id": "sample-monitor-web::src/components/commonTable/SequenceDetailTable.jsx#5",
        "index": "行号-69",
        "description": "检查描述-71"
      },
      {
        "__id": "sample-monitor-web::src/components/commonTable/SequenceDetailTable.jsx#6",
        "index": "行号-72",
        "description": "检查描述-48"
      },
      {
        "__id": "sample-monitor-web::src/components/commonTable/SequenceDetailTable.jsx#7",
        "index": "行号-21",
        "description": "检查描述-59"
      }
    ],
    "profile": {
      "exports": [],
      "imports": [
        "react",
        "antd",
        "@ant-design/icons"
      ],
      "elements": [],
      "props": [],
      "state": [
        "searchParams",
        "tempSearchParams",
        "dataSource",
        "pagination",
        "loading",
        "sorter"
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
    "confidence": 0.33
  },
  {
    "key": "sample-monitor-web::src/pages/equipmentOperationDynamic",
    "label": "EquipmentOperationDynamic",
    "name": "src/pages/equipmentOperationDynamic",
    "page": {
      "path": "/equipment/operation-dynamic",
      "rawPath": "/equipment/operation-dynamic/:id",
      "name": "EquipmentOperationDynamic",
      "kind": "other",
      "dir": "src/pages/equipmentOperationDynamic",
      "from": "route",
      "content": {
        "labels": [],
        "stateKeys": [],
        "actions": [],
        "enums": [],
        "actionFns": [],
        "components": [
          {
            "name": "DeviceOperationDetail",
            "from": "./DeviceOperationDetail"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "equipmentOperationDynamic",
        "label": "设备管理",
        "dir": "src/pages/equipmentOperationDynamic",
        "type": "功能目录",
        "file": "src/pages/equipmentOperationDynamic/index.jsx",
        "lines": 92,
        "fileCount": 6,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.3,
        "columnCount": 0,
        "fieldCount": 2,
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
            "DeviceMutilMetrics",
            "TimeSelectBar",
            "NavBar",
            "DefaultMutilMetricsCard",
            "Card",
            "DefaultMutilStatusTabBar"
          ],
          "props": [],
          "state": [
            "deviceList",
            "selectedDevice",
            "loading",
            "examCountData",
            "onRateData",
            "usageRateData",
            "usingTimeData",
            "examPartData",
            "keyTechData",
            "chartData",
            "selectedExamRow",
            "currentDay",
            "currentDateRange",
            "defaultActiveValue",
            "dateChangeExtension",
            "tabChangeExtension",
            "deviceMetrics",
            "metricsChangeRate",
            "defaultValue",
            "range",
            "day",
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
              "file": "src/pages/equipmentOperationDynamic/DeviceOperationDetail.jsx",
              "lines": 384
            },
            {
              "file": "src/pages/equipmentOperationDynamic/DefaultMutilStatusTabBar.jsx",
              "lines": 237
            },
            {
              "file": "src/pages/equipmentOperationDynamic/DeviceOperationBase.jsx",
              "lines": 177
            },
            {
              "file": "src/pages/equipmentOperationDynamic/deviceOperationDetail.scss",
              "lines": 92
            },
            {
              "file": "src/pages/equipmentOperationDynamic/index.jsx",
              "lines": 92
            },
            {
              "file": "src/pages/equipmentOperationDynamic/DefaultMutilMetricsCard.jsx",
              "lines": 76
            },
            {
              "file": "src/pages/equipmentOperationDynamic/DeviceOperationMutilDetail.jsx",
              "lines": 50
            },
            {
              "file": "src/pages/equipmentOperationDynamic/deviceOperationMutilDetail.scss",
              "lines": 47
            },
            {
              "file": "src/pages/equipmentOperationDynamic/index.scss",
              "lines": 24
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
        "label": "全周",
        "type": "input"
      },
      {
        "key": "f_2",
        "label": "7天内",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "f_1",
        "label": "全周",
        "type": "input"
      },
      {
        "key": "f_2",
        "label": "7天内",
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
        "antd",
        "react-router-dom"
      ],
      "elements": [
        "DeviceMutilMetrics",
        "TimeSelectBar",
        "NavBar",
        "DefaultMutilMetricsCard",
        "Card",
        "DefaultMutilStatusTabBar"
      ],
      "props": [],
      "state": [
        "deviceList",
        "selectedDevice",
        "loading",
        "examCountData",
        "onRateData",
        "usageRateData",
        "usingTimeData",
        "examPartData",
        "keyTechData",
        "chartData",
        "selectedExamRow",
        "currentDay",
        "currentDateRange",
        "defaultActiveValue",
        "dateChangeExtension",
        "tabChangeExtension",
        "deviceMetrics",
        "metricsChangeRate",
        "defaultValue",
        "range",
        "day",
        "list"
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
        "file": "src/pages/equipmentOperationDynamic/DeviceOperationDetail.jsx",
        "lines": 384
      },
      {
        "file": "src/pages/equipmentOperationDynamic/DefaultMutilStatusTabBar.jsx",
        "lines": 237
      },
      {
        "file": "src/pages/equipmentOperationDynamic/DeviceOperationBase.jsx",
        "lines": 177
      },
      {
        "file": "src/pages/equipmentOperationDynamic/deviceOperationDetail.scss",
        "lines": 92
      },
      {
        "file": "src/pages/equipmentOperationDynamic/index.jsx",
        "lines": 92
      },
      {
        "file": "src/pages/equipmentOperationDynamic/DefaultMutilMetricsCard.jsx",
        "lines": 76
      },
      {
        "file": "src/pages/equipmentOperationDynamic/DeviceOperationMutilDetail.jsx",
        "lines": 50
      },
      {
        "file": "src/pages/equipmentOperationDynamic/deviceOperationMutilDetail.scss",
        "lines": 47
      },
      {
        "file": "src/pages/equipmentOperationDynamic/index.scss",
        "lines": 24
      }
    ],
    "confidence": 0.3
  },
  {
    "key": "sample-monitor-web::pages",
    "label": "pages",
    "name": "pages",
    "page": null,
    "modules": [
      {
        "name": "Login",
        "label": "登录",
        "dir": "src/pages/Login",
        "type": "单页组件",
        "file": "src/pages/Login.jsx",
        "lines": 582,
        "fileCount": 1,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0.3,
        "columnCount": 0,
        "fieldCount": 1,
        "profile": {
          "exports": [],
          "imports": [
            "react",
            "react-router-dom",
            "antd",
            "axios"
          ],
          "elements": [],
          "props": [],
          "state": [
            "loading",
            "error",
            "loginName",
            "password",
            "rememberMe",
            "smsModalVisible",
            "count",
            "phone",
            "smsCode",
            "hint",
            "sent",
            "tempLoginData",
            "activeTab"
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
      }
    ],
    "pattern": "login",
    "patternLabel": "登录注册",
    "columns": [],
    "fields": [
      {
        "key": "f_1",
        "label": "获取验证码",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "f_1",
        "label": "获取验证码",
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
        "react-router-dom",
        "antd",
        "axios"
      ],
      "elements": [
        "Result"
      ],
      "props": [],
      "state": [
        "loading",
        "error",
        "loginName",
        "password",
        "rememberMe",
        "smsModalVisible",
        "count",
        "phone",
        "smsCode",
        "hint",
        "sent",
        "tempLoginData",
        "activeTab"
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
    "confidence": 0.15
  },
  {
    "key": "sample-monitor-web::src/pages/alertCenter",
    "label": "源码档案",
    "name": "源码档案",
    "page": null,
    "modules": [
      {
        "name": "BrandDistributionChart",
        "label": "可视化看板",
        "dir": "src/components/CommonChart/BrandDistributionChart.jsx",
        "type": "自研组件",
        "file": "src/components/CommonChart/BrandDistributionChart.jsx",
        "lines": 95,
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
            "react",
            "echarts-for-react"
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
        "name": "DeviceAvgExamIdleChart",
        "label": "可视化看板",
        "dir": "src/components/CommonChart/DeviceAvgExamIdleChart.jsx",
        "type": "自研组件",
        "file": "src/components/CommonChart/DeviceAvgExamIdleChart.jsx",
        "lines": 235,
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
          "props": [
            "style",
            "data",
            "loading"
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
        "name": "DeviceExamCountChart",
        "label": "可视化看板",
        "dir": "src/components/CommonChart/DeviceExamCountChart.jsx",
        "type": "自研组件",
        "file": "src/components/CommonChart/DeviceExamCountChart.jsx",
        "lines": 316,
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
          "props": [
            "style",
            "data",
            "loading"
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
        "name": "DeviceExamDurationChart",
        "label": "可视化看板",
        "dir": "src/components/CommonChart/DeviceExamDurationChart.jsx",
        "type": "自研组件",
        "file": "src/components/CommonChart/DeviceExamDurationChart.jsx",
        "lines": 307,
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
          "props": [
            "style",
            "data",
            "loading"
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
        "name": "DeviceExamIdleRatioChart",
        "label": "可视化看板",
        "dir": "src/components/CommonChart/DeviceExamIdleRatioChart.jsx",
        "type": "自研组件",
        "file": "src/components/CommonChart/DeviceExamIdleRatioChart.jsx",
        "lines": 171,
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
          "props": [
            "style",
            "data",
            "loading"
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
        "name": "DeviceExamPartChart",
        "label": "可视化看板",
        "dir": "src/components/CommonChart/DeviceExamPartChart.jsx",
        "type": "自研组件",
        "file": "src/components/CommonChart/DeviceExamPartChart.jsx",
        "lines": 331,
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
          "props": [
            "style",
            "data",
            "loading"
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
        "name": "DeviceExamPartDistributionChart",
        "label": "可视化看板",
        "dir": "src/components/CommonChart/DeviceExamPartDistributionChart.jsx",
        "type": "自研组件",
        "file": "src/components/CommonChart/DeviceExamPartDistributionChart.jsx",
        "lines": 258,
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
          "props": [
            "style",
            "data",
            "loading"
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
        "name": "DeviceKeyTechSankeyChart",
        "label": "可视化看板",
        "dir": "src/components/CommonChart/DeviceKeyTechSankeyChart.jsx",
        "type": "自研组件",
        "file": "src/components/CommonChart/DeviceKeyTechSankeyChart.jsx",
        "lines": 177,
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
            "react",
            "echarts"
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
        "name": "DeviceSummaryExamPart",
        "label": "设备管理",
        "dir": "src/components/CommonChart/DeviceSummaryExamPart.jsx",
        "type": "自研组件",
        "file": "src/components/CommonChart/DeviceSummaryExamPart.jsx",
        "lines": 35,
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
            "DeviceExamPartChart",
            "DeviceExamPartDistributionChart"
          ],
          "props": [
            "style",
            "data",
            "loading"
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
        "name": "DeviceSummaryOnRate",
        "label": "设备管理",
        "dir": "src/components/CommonChart/DeviceSummaryOnRate.jsx",
        "type": "自研组件",
        "file": "src/components/CommonChart/DeviceSummaryOnRate.jsx",
        "lines": 239,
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
          "props": [
            "style",
            "data",
            "loading"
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
        "name": "DeviceSummaryUsageRate",
        "label": "设备管理",
        "dir": "src/components/CommonChart/DeviceSummaryUsageRate.jsx",
        "type": "自研组件",
        "file": "src/components/CommonChart/DeviceSummaryUsageRate.jsx",
        "lines": 239,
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
          "props": [
            "style",
            "data",
            "loading"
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
        "name": "DeviceSummaryUsingTime",
        "label": "设备管理",
        "dir": "src/components/CommonChart/DeviceSummaryUsingTime.jsx",
        "type": "自研组件",
        "file": "src/components/CommonChart/DeviceSummaryUsingTime.jsx",
        "lines": 42,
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
            "DeviceExamDurationChart",
            "DeviceExamIdleRatioChart",
            "DeviceAvgExamIdleChart"
          ],
          "props": [
            "style",
            "data",
            "loading"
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
        "name": "DynamicLegendChart",
        "label": "可视化看板",
        "dir": "src/components/CommonChart/DynamicLegendChart.jsx",
        "type": "自研组件",
        "file": "src/components/CommonChart/DynamicLegendChart.jsx",
        "lines": 424,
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
            "react",
            "echarts"
          ],
          "elements": [],
          "props": [
            "dataUrl",
            "itemsPerPage",
            "style",
            "title",
            "onFetchError"
          ],
          "state": [
            "fetchedData",
            "loading",
            "error",
            "currentPage"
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
          "dirFiles": []
        }
      },
      {
        "name": "ExamTimeBarChart",
        "label": "可视化看板",
        "dir": "src/components/CommonChart/ExamTimeBarChart.jsx",
        "type": "自研组件",
        "file": "src/components/CommonChart/ExamTimeBarChart.jsx",
        "lines": 233,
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
            "react",
            "echarts"
          ],
          "elements": [],
          "props": [
            "style",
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
          "dirFiles": []
        }
      },
      {
        "name": "ExamTimeDistChart",
        "label": "可视化看板",
        "dir": "src/components/CommonChart/ExamTimeDistChart.jsx",
        "type": "自研组件",
        "file": "src/components/CommonChart/ExamTimeDistChart.jsx",
        "lines": 410,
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
            "react",
            "echarts"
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
        "name": "PowerOnRateChart",
        "label": "可视化看板",
        "dir": "src/components/CommonChart/PowerOnRateChart.jsx",
        "type": "自研组件",
        "file": "src/components/CommonChart/PowerOnRateChart.jsx",
        "lines": 245,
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
            "react",
            "echarts"
          ],
          "elements": [],
          "props": [
            "data",
            "style"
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
        "name": "ScanPartPieChart",
        "label": "可视化看板",
        "dir": "src/components/CommonChart/ScanPartPieChart.jsx",
        "type": "自研组件",
        "file": "src/components/CommonChart/ScanPartPieChart.jsx",
        "lines": 234,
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
            "react",
            "echarts"
          ],
          "elements": [],
          "props": [
            "style",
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
          "dirFiles": []
        }
      },
      {
        "name": "ScanSequenceBarChart",
        "label": "可视化看板",
        "dir": "src/components/CommonChart/ScanSequenceBarChart.jsx",
        "type": "自研组件",
        "file": "src/components/CommonChart/ScanSequenceBarChart.jsx",
        "lines": 34,
        "fileCount": 1,
        "empty": "",
        "pattern": "chart",
        "patternLabel": "图表看板",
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
            "DynamicLegendChart"
          ],
          "props": [
            "style",
            "data",
            "title",
            "itemsPerPage"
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
        "name": "UsageRateLineChart",
        "label": "可视化看板",
        "dir": "src/components/CommonChart/UsageRateLineChart.jsx",
        "type": "自研组件",
        "file": "src/components/CommonChart/UsageRateLineChart.jsx",
        "lines": 200,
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
            "react",
            "echarts"
          ],
          "elements": [],
          "props": [
            "style",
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
          "dirFiles": []
        }
      },
      {
        "name": "UsageRatePieChart",
        "label": "可视化看板",
        "dir": "src/components/CommonChart/UsageRatePieChart.jsx",
        "type": "自研组件",
        "file": "src/components/CommonChart/UsageRatePieChart.jsx",
        "lines": 168,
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
            "react",
            "echarts"
          ],
          "elements": [],
          "props": [
            "style",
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
          "dirFiles": []
        }
      },
      {
        "name": "ECahrtsPie",
        "label": "ECahrtsPie",
        "dir": "src/components/EchartCols/ECahrtsPie.jsx",
        "type": "自研组件",
        "file": "src/components/EchartCols/ECahrtsPie.jsx",
        "lines": 395,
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
            "react",
            "echarts"
          ],
          "elements": [],
          "props": [
            "onChartClick",
            "onBlankClick",
            "pieData",
            "name",
            "title"
          ],
          "state": [
            "isNoData",
            "isLoading"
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
        "name": "EChartsBarWithAxisBreak",
        "label": "可视化看板",
        "dir": "src/components/EchartCols/EChartsBarWithAxisBreak.jsx",
        "type": "自研组件",
        "file": "src/components/EchartCols/EChartsBarWithAxisBreak.jsx",
        "lines": 500,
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
            "react",
            "echarts"
          ],
          "elements": [],
          "props": [
            "categoryList",
            "seriesList",
            "avgThreshold"
          ],
          "state": [
            "isNoData",
            "isLoading"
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
        "name": "EChartsData",
        "label": "可视化看板",
        "dir": "src/components/EchartCols/EChartsData.jsx",
        "type": "自研组件",
        "file": "src/components/EchartCols/EChartsData.jsx",
        "lines": 270,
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
            "react",
            "echarts"
          ],
          "elements": [],
          "props": [
            "time",
            "data",
            "name"
          ],
          "state": [
            "isNoData",
            "isLoading"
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
        "name": "EChartsLine",
        "label": "可视化看板",
        "dir": "src/components/EchartCols/EChartsLine.jsx",
        "type": "自研组件",
        "file": "src/components/EchartCols/EChartsLine.jsx",
        "lines": 378,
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
            "react",
            "echarts-v3"
          ],
          "elements": [],
          "props": [
            "time",
            "data",
            "name"
          ],
          "state": [
            "isNoData",
            "isLoading"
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
        "name": "EChartsStackedBar",
        "label": "可视化看板",
        "dir": "src/components/EchartCols/EChartsStackedBar.jsx",
        "type": "自研组件",
        "file": "src/components/EchartCols/EChartsStackedBar.jsx",
        "lines": 318,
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
            "react",
            "echarts"
          ],
          "elements": [],
          "props": [
            "categoryList",
            "name",
            "seriesData",
            "title",
            "legendPosition",
            "legendTop",
            "gridBottom",
            "xAxisName"
          ],
          "state": [
            "isNoData",
            "isLoading"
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
        "name": "EChartsStackedBarWithLine",
        "label": "可视化看板",
        "dir": "src/components/EchartCols/EChartsStackedBarWithLine.jsx",
        "type": "自研组件",
        "file": "src/components/EchartCols/EChartsStackedBarWithLine.jsx",
        "lines": 167,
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
            "react",
            "echarts"
          ],
          "elements": [],
          "props": [
            "categoryList",
            "name",
            "seriesData",
            "lineData",
            "lineName",
            "lineColor",
            "legendPosition",
            "legendTop"
          ],
          "state": [
            "isNoData",
            "isLoading"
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
        "name": "EchartsBar",
        "label": "可视化看板",
        "dir": "src/components/EchartCols/EchartsBar.jsx",
        "type": "自研组件",
        "file": "src/components/EchartCols/EchartsBar.jsx",
        "lines": 350,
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
            "react",
            "echarts"
          ],
          "elements": [],
          "props": [
            "onChartClick",
            "onBlankClick",
            "name",
            "categoryList",
            "dataList",
            "seriesName",
            "title",
            "isDrillDown"
          ],
          "state": [
            "isNoData",
            "isLoading",
            "userName"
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
        "name": "EchartsBarsDouble",
        "label": "可视化看板",
        "dir": "src/components/EchartCols/EchartsBarsDouble.jsx",
        "type": "自研组件",
        "file": "src/components/EchartCols/EchartsBarsDouble.jsx",
        "lines": 326,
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
            "react",
            "echarts"
          ],
          "elements": [],
          "props": [
            "categoryList",
            "isTime",
            "seriesData",
            "dataList",
            "seriesName",
            "seriesColor",
            "name"
          ],
          "state": [
            "isNoData",
            "isLoading"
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
        "name": "EchartsDoubleYAxisBar",
        "label": "可视化看板",
        "dir": "src/components/EchartCols/EchartsDoubleYAxisBar.jsx",
        "type": "自研组件",
        "file": "src/components/EchartCols/EchartsDoubleYAxisBar.jsx",
        "lines": 321,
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
            "react",
            "echarts"
          ],
          "elements": [],
          "props": [
            "categoryList",
            "isTime",
            "seriesData",
            "name"
          ],
          "state": [
            "isNoData",
            "isLoading"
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
        "name": "alertCenter",
        "label": "告警中心",
        "dir": "src/pages/alertCenter",
        "type": "功能目录",
        "file": "src/pages/alertCenter/TableItem.jsx",
        "lines": 117,
        "fileCount": 3,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "ImportanceColorOption",
            "sensitivityColorOption",
            "default"
          ],
          "imports": [
            "react",
            "antd",
            "dayjs",
            "@ant-design/icons",
            "qrcode.react"
          ],
          "elements": [
            "QRCodeCanvas"
          ],
          "props": [],
          "state": [
            "tableParams",
            "selectedRowKeys",
            "dateChecked",
            "importanceOption",
            "fieldOption",
            "assetOption",
            "sensitivityOption",
            "filter",
            "allData",
            "allChecked",
            "selectIds",
            "qrCodeOpen",
            "qrCodeParams",
            "src"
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
              "file": "src/pages/alertCenter/alertCenter.jsx",
              "lines": 385
            },
            {
              "file": "src/pages/alertCenter/index.scss",
              "lines": 124
            },
            {
              "file": "src/pages/alertCenter/TableItem.jsx",
              "lines": 117
            },
            {
              "file": "src/pages/alertCenter/qrCode.jsx",
              "lines": 65
            }
          ]
        }
      },
      {
        "name": "deviceDetail",
        "label": "详情页",
        "dir": "src/pages/deviceDetail",
        "type": "功能目录",
        "file": "src/pages/deviceDetail/deviceDetail.jsx",
        "lines": 85,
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
            "react-router-dom",
            "antd"
          ],
          "elements": [],
          "props": [],
          "state": [
            "tab"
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
              "file": "src/pages/deviceDetail/deviceDetail.jsx",
              "lines": 85
            },
            {
              "file": "src/pages/deviceDetail/index.scss",
              "lines": 48
            }
          ]
        }
      },
      {
        "name": "DeviceHeader",
        "label": "设备管理",
        "dir": "src/components/deviceHeader/DeviceHeader.jsx",
        "type": "自研组件",
        "file": "src/components/deviceHeader/DeviceHeader.jsx",
        "lines": 31,
        "fileCount": 1,
        "empty": "",
        "pattern": "detail",
        "patternLabel": "详情页",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "default"
          ],
          "imports": [
            "react",
            "@ant-design/icons"
          ],
          "elements": [
            "LeftOutlined",
            "TimeSelectBar",
            "CardTitle"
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
        "name": "EcahrtsDefault",
        "label": "EcahrtsDefault",
        "dir": "src/components/deviceHealthDashboard/EcahrtsDefault.jsx",
        "type": "自研组件",
        "file": "src/components/deviceHealthDashboard/EcahrtsDefault.jsx",
        "lines": 129,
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
            "react",
            "echarts"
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
        "name": "home",
        "label": "首页 / 工作台",
        "dir": "src/pages/home",
        "type": "功能目录",
        "file": "src/pages/home/home.jsx",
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
            "antd",
            "@ant-design/icons"
          ],
          "elements": [],
          "props": [],
          "state": [
            "deviceList",
            "menuDeviceList"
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
              "file": "src/pages/home/index.scss",
              "lines": 228
            },
            {
              "file": "src/pages/home/home.jsx",
              "lines": 109
            }
          ]
        }
      },
      {
        "name": "hospitalWideEquipmentOverview",
        "label": "总览",
        "dir": "src/pages/hospitalWideEquipmentOverview",
        "type": "功能目录",
        "file": "src/pages/hospitalWideEquipmentOverview/index.jsx",
        "lines": 31,
        "fileCount": 3,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "updateCTData",
            "default"
          ],
          "imports": [
            "react",
            "antd",
            "react-router-dom",
            "@ant-design/icons"
          ],
          "elements": [
            "DeviceOverview"
          ],
          "props": [],
          "state": [
            "selectValue",
            "deviceList",
            "value",
            "range",
            "check",
            "deviceType",
            "cardList",
            "countdata",
            "loading",
            "powerOnTimeData",
            "usageRateData",
            "deviceMetrics",
            "metricsChangeRate"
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
              "file": "src/pages/hospitalWideEquipmentOverview/OverviewCardDetail.jsx",
              "lines": 571
            },
            {
              "file": "src/pages/hospitalWideEquipmentOverview/default.jsx",
              "lines": 388
            },
            {
              "file": "src/pages/hospitalWideEquipmentOverview/index.scss",
              "lines": 40
            },
            {
              "file": "src/pages/hospitalWideEquipmentOverview/index.jsx",
              "lines": 31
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
        "lines": 19,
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
            "monitor"
          ],
          "entries": [],
          "libs": [],
          "assets": [
            "/favicon.ico",
            "/src/main.jsx"
          ],
          "dirFiles": []
        }
      },
      {
        "name": "PageHeader",
        "label": "PageHeader",
        "dir": "src/components/layout/PageHeader.jsx",
        "type": "自研组件",
        "file": "src/components/layout/PageHeader.jsx",
        "lines": 82,
        "fileCount": 1,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "PageHeader",
            "default"
          ],
          "imports": [
            "react",
            "react-router-dom",
            "@ant-design/icons",
            "antd"
          ],
          "elements": [
            "Divider"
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
      "props": [
        "seriesName",
        "isDrillDown",
        "isTime",
        "seriesColor"
      ],
      "state": [
        "selectValue",
        "value",
        "range",
        "check",
        "deviceType",
        "cardList",
        "countdata",
        "powerOnTimeData",
        "usageRateData",
        "deviceMetrics",
        "metricsChangeRate"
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
        "file": "src/pages/alertCenter/alertCenter.jsx",
        "lines": 385
      },
      {
        "file": "src/pages/alertCenter/index.scss",
        "lines": 124
      },
      {
        "file": "src/pages/alertCenter/TableItem.jsx",
        "lines": 117
      },
      {
        "file": "src/pages/alertCenter/qrCode.jsx",
        "lines": 65
      },
      {
        "file": "src/pages/deviceDetail/deviceDetail.jsx",
        "lines": 85
      },
      {
        "file": "src/pages/deviceDetail/index.scss",
        "lines": 48
      },
      {
        "file": "src/pages/home/index.scss",
        "lines": 228
      },
      {
        "file": "src/pages/home/home.jsx",
        "lines": 109
      },
      {
        "file": "src/pages/hospitalWideEquipmentOverview/OverviewCardDetail.jsx",
        "lines": 571
      },
      {
        "file": "src/pages/hospitalWideEquipmentOverview/default.jsx",
        "lines": 388
      },
      {
        "file": "src/pages/hospitalWideEquipmentOverview/index.scss",
        "lines": 40
      },
      {
        "file": "src/pages/hospitalWideEquipmentOverview/index.jsx",
        "lines": 31
      }
    ],
    "confidence": 0,
    "aliases": [
      {
        "key": "sample-monitor-web::EchartCols",
        "name": "EchartCols",
        "label": "EchartCols",
        "path": "",
        "dir": "",
        "modules": 9
      },
      {
        "key": "sample-monitor-web::src/pages/alertCenter",
        "name": "src/pages/alertCenter",
        "label": "alertCenter",
        "path": "/alertcenter",
        "dir": "src/pages/alertCenter",
        "modules": 1
      },
      {
        "key": "sample-monitor-web::src/pages/deviceDetail",
        "name": "src/pages/deviceDetail",
        "label": "deviceDetail",
        "path": "/devicedetail",
        "dir": "src/pages/deviceDetail",
        "modules": 1
      },
      {
        "key": "sample-monitor-web::deviceHeader",
        "name": "deviceHeader",
        "label": "deviceHeader",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "sample-monitor-web::deviceHealthDashboard",
        "name": "deviceHealthDashboard",
        "label": "deviceHealthDashboard",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "sample-monitor-web::src/pages/home",
        "name": "src/pages/home",
        "label": "home",
        "path": "/home",
        "dir": "src/pages/home",
        "modules": 1
      },
      {
        "key": "sample-monitor-web::src/pages/hospitalWideEquipmentOverview",
        "name": "src/pages/hospitalWideEquipmentOverview",
        "label": "HospitalWideEquipmentOverview",
        "path": "/hospital/equipment-overview",
        "dir": "src/pages/hospitalWideEquipmentOverview",
        "modules": 1
      },
      {
        "key": "sample-monitor-web::index.html",
        "name": "index.html",
        "label": "index.html",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "sample-monitor-web::layout",
        "name": "layout",
        "label": "layout",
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
export const SAMPLEMONITORWEB_BY_PATTERN = SAMPLEMONITORWEB_DOMAINS.reduce((acc, d) => {
  const key = d.patternLabel || '通用页面'
  if (!acc[key]) acc[key] = []
  acc[key].push(d)
  return acc
}, {})

/** 查单个业务域（按 key） */
export function SAMPLEMONITORWEB_findDomain(key) {
  return SAMPLEMONITORWEB_DOMAINS.find((d) => d.key === key) || null
}

export default {
  project: SAMPLEMONITORWEB_PROJECT,
  domains: SAMPLEMONITORWEB_DOMAINS,
  byPattern: SAMPLEMONITORWEB_BY_PATTERN,
}
