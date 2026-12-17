/**
 * data/legacy/sample-room-front-monitor.js · sample-room-front-monitor 存量功能内容层
 * ===============================================================
 * 脱敏重实现自存量项目 sample-room-front-monitor（React / Ant Design / Vite / ECharts）。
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
export const SAMPLEROOMFRONTMONITOR_PROJECT = {
  name: "sample-room-front-monitor",
  slug: "sample-room-front-monitor",
  stack: ["React","Ant Design","Vite","ECharts"],
  source: "front-end",
  sourceLabel: "前端项目库",
  description: "医院环境温湿度监测中央平台（前端）",
  domainCount: 4,
  moduleCount: 30,
}

/** 业务域清单：每个域是一张能筛选、能增删改的表 */
export const SAMPLEROOMFRONTMONITOR_DOMAINS = [
  {
    "key": "sample-room-front-monitor::layout",
    "label": "layout",
    "name": "layout",
    "page": null,
    "modules": [
      {
        "name": "Shell",
        "label": "Shell",
        "dir": "src/components/layout/Shell.jsx",
        "type": "自研组件",
        "file": "src/components/layout/Shell.jsx",
        "lines": 209,
        "fileCount": 1,
        "empty": "",
        "pattern": "dashboard",
        "patternLabel": "仪表盘",
        "confidence": 0.35,
        "columnCount": 4,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Shell",
            "default"
          ],
          "imports": [
            "react",
            "react-router-dom",
            "antd",
            "@ant-design/icons"
          ],
          "elements": [],
          "props": [],
          "state": [
            "tipOff",
            "lastRefresh",
            "kpi"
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
    "pattern": "dashboard",
    "patternLabel": "仪表盘",
    "columns": [
      {
        "key": "workbench",
        "label": "监控工作台"
      },
      {
        "key": "report",
        "label": "报表中心"
      },
      {
        "key": "alarm",
        "label": "报警记录"
      },
      {
        "key": "config",
        "label": "配置中心"
      }
    ],
    "fields": [
      {
        "key": "workbench",
        "label": "监控工作台",
        "type": "input"
      },
      {
        "key": "report",
        "label": "报表中心",
        "type": "input"
      },
      {
        "key": "alarm",
        "label": "报警记录",
        "type": "input"
      },
      {
        "key": "config",
        "label": "配置中心",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "workbench",
        "label": "监控工作台",
        "type": "input"
      },
      {
        "key": "report",
        "label": "报表中心",
        "type": "input"
      },
      {
        "key": "alarm",
        "label": "报警记录",
        "type": "input"
      },
      {
        "key": "config",
        "label": "配置中心",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "sample-room-front-monitor::src/components/layout/Shell.jsx#0",
        "workbench": "监控工作台-99",
        "report": "报表中心-72",
        "alarm": "报警记录-19",
        "config": "配置中心-74"
      },
      {
        "__id": "sample-room-front-monitor::src/components/layout/Shell.jsx#1",
        "workbench": "监控工作台-26",
        "report": "报表中心-51",
        "alarm": "报警记录-48",
        "config": "配置中心-49"
      },
      {
        "__id": "sample-room-front-monitor::src/components/layout/Shell.jsx#2",
        "workbench": "监控工作台-23",
        "report": "报表中心-78",
        "alarm": "报警记录-39",
        "config": "配置中心-26"
      },
      {
        "__id": "sample-room-front-monitor::src/components/layout/Shell.jsx#3",
        "workbench": "监控工作台-58",
        "report": "报表中心-37",
        "alarm": "报警记录-84",
        "config": "配置中心-97"
      },
      {
        "__id": "sample-room-front-monitor::src/components/layout/Shell.jsx#4",
        "workbench": "监控工作台-13",
        "report": "报表中心-48",
        "alarm": "报警记录-23",
        "config": "配置中心-78"
      },
      {
        "__id": "sample-room-front-monitor::src/components/layout/Shell.jsx#5",
        "workbench": "监控工作台-34",
        "report": "报表中心-23",
        "alarm": "报警记录-52",
        "config": "配置中心-31"
      },
      {
        "__id": "sample-room-front-monitor::src/components/layout/Shell.jsx#6",
        "workbench": "监控工作台-53",
        "report": "报表中心-22",
        "alarm": "报警记录-35",
        "config": "配置中心-72"
      },
      {
        "__id": "sample-room-front-monitor::src/components/layout/Shell.jsx#7",
        "workbench": "监控工作台-40",
        "report": "报表中心-79",
        "alarm": "报警记录-70",
        "config": "配置中心-83"
      }
    ],
    "profile": {
      "exports": [
        "Shell",
        "default"
      ],
      "imports": [
        "react",
        "react-router-dom",
        "antd",
        "@ant-design/icons"
      ],
      "elements": [],
      "props": [],
      "state": [
        "tipOff",
        "lastRefresh",
        "kpi"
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
    "confidence": 0.35
  },
  {
    "key": "sample-room-front-monitor::common",
    "label": "common",
    "name": "common",
    "page": null,
    "modules": [
      {
        "name": "Card",
        "label": "Card",
        "dir": "src/components/common/Card.jsx",
        "type": "自研组件",
        "file": "src/components/common/Card.jsx",
        "lines": 43,
        "fileCount": 1,
        "empty": "",
        "pattern": "list",
        "patternLabel": "卡片列表",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Card",
            "default"
          ],
          "imports": [
            "react"
          ],
          "elements": [
            "Card"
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
        "name": "CascadeScope",
        "label": "CascadeScope",
        "dir": "src/components/common/CascadeScope.jsx",
        "type": "自研组件",
        "file": "src/components/common/CascadeScope.jsx",
        "lines": 109,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 3,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "CascadeScope",
            "default"
          ],
          "imports": [
            "react",
            "antd"
          ],
          "elements": [
            "Row"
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
        "name": "DictInput",
        "label": "DictInput",
        "dir": "src/components/common/DictInput.jsx",
        "type": "自研组件",
        "file": "src/components/common/DictInput.jsx",
        "lines": 47,
        "fileCount": 1,
        "empty": "",
        "pattern": "settings",
        "patternLabel": "设置配置",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "DictInput",
            "default"
          ],
          "imports": [
            "react",
            "antd"
          ],
          "elements": [
            "AutoComplete"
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
        "name": "EmptyState",
        "label": "EmptyState",
        "dir": "src/components/common/EmptyState.jsx",
        "type": "自研组件",
        "file": "src/components/common/EmptyState.jsx",
        "lines": 12,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "EmptyState",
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
        "name": "FilterChips",
        "label": "FilterChips",
        "dir": "src/components/common/FilterChips.jsx",
        "type": "自研组件",
        "file": "src/components/common/FilterChips.jsx",
        "lines": 30,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "FilterChips",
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
        "name": "InfoGrid",
        "label": "InfoGrid",
        "dir": "src/components/common/InfoGrid.jsx",
        "type": "自研组件",
        "file": "src/components/common/InfoGrid.jsx",
        "lines": 16,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "InfoGrid",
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
        "name": "MetricVal",
        "label": "MetricVal",
        "dir": "src/components/common/MetricVal.jsx",
        "type": "自研组件",
        "file": "src/components/common/MetricVal.jsx",
        "lines": 23,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "MetricVal",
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
        "name": "PageHeader",
        "label": "PageHeader",
        "dir": "src/components/common/PageHeader.jsx",
        "type": "自研组件",
        "file": "src/components/common/PageHeader.jsx",
        "lines": 30,
        "fileCount": 1,
        "empty": "",
        "pattern": "detail",
        "patternLabel": "详情页",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "PageHeader",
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
        "name": "SecTitle",
        "label": "SecTitle",
        "dir": "src/components/common/SecTitle.jsx",
        "type": "自研组件",
        "file": "src/components/common/SecTitle.jsx",
        "lines": 12,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "SecTitle",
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
        "name": "StatusBadge",
        "label": "StatusBadge",
        "dir": "src/components/common/StatusBadge.jsx",
        "type": "自研组件",
        "file": "src/components/common/StatusBadge.jsx",
        "lines": 22,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "AlarmLevelBadge",
            "HandleStatusBadge"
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
      }
    ],
    "pattern": "unknown",
    "patternLabel": "通用页面",
    "columns": [
      {
        "key": "building",
        "label": "楼栋"
      },
      {
        "key": "floor",
        "label": "楼层"
      },
      {
        "key": "dept",
        "label": "部门"
      }
    ],
    "fields": [
      {
        "key": "building",
        "label": "楼栋",
        "type": "input"
      },
      {
        "key": "floor",
        "label": "楼层",
        "type": "input"
      },
      {
        "key": "dept",
        "label": "部门",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "building",
        "label": "楼栋",
        "type": "input"
      },
      {
        "key": "floor",
        "label": "楼层",
        "type": "input"
      },
      {
        "key": "dept",
        "label": "部门",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "sample-room-front-monitor::src/components/common/CascadeScope.jsx#0",
        "building": "楼栋-63",
        "floor": "楼层-93",
        "dept": "示例分中心"
      },
      {
        "__id": "sample-room-front-monitor::src/components/common/CascadeScope.jsx#1",
        "building": "楼栋-96",
        "floor": "楼层-30",
        "dept": "示例分中心"
      },
      {
        "__id": "sample-room-front-monitor::src/components/common/CascadeScope.jsx#2",
        "building": "楼栋-41",
        "floor": "楼层-93",
        "dept": "示例区域中心"
      },
      {
        "__id": "sample-room-front-monitor::src/components/common/CascadeScope.jsx#3",
        "building": "楼栋-68",
        "floor": "楼层-34",
        "dept": "示例区域中心"
      },
      {
        "__id": "sample-room-front-monitor::src/components/common/CascadeScope.jsx#4",
        "building": "楼栋-17",
        "floor": "楼层-83",
        "dept": "示例区域中心"
      },
      {
        "__id": "sample-room-front-monitor::src/components/common/CascadeScope.jsx#5",
        "building": "楼栋-70",
        "floor": "楼层-70",
        "dept": "示例区域中心"
      },
      {
        "__id": "sample-room-front-monitor::src/components/common/CascadeScope.jsx#6",
        "building": "楼栋-13",
        "floor": "楼层-39",
        "dept": "示例区域中心"
      },
      {
        "__id": "sample-room-front-monitor::src/components/common/CascadeScope.jsx#7",
        "building": "楼栋-50",
        "floor": "楼层-94",
        "dept": "示例中心"
      }
    ],
    "profile": {
      "exports": [
        "Card",
        "default",
        "CascadeScope",
        "DictInput",
        "EmptyState",
        "FilterChips",
        "InfoGrid",
        "MetricVal",
        "PageHeader",
        "SecTitle",
        "AlarmLevelBadge",
        "HandleStatusBadge"
      ],
      "imports": [
        "react",
        "antd"
      ],
      "elements": [
        "Card",
        "Row",
        "AutoComplete"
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
      "assets": []
    },
    "files": [],
    "confidence": 0.03
  },
  {
    "key": "sample-room-front-monitor::alarms",
    "label": "alarms",
    "name": "alarms",
    "page": null,
    "modules": [
      {
        "name": "AlarmTable",
        "label": "告警中心",
        "dir": "src/components/alarms/AlarmTable.jsx",
        "type": "自研组件",
        "file": "src/components/alarms/AlarmTable.jsx",
        "lines": 185,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 1,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "AlarmTable",
            "default"
          ],
          "imports": [
            "react",
            "antd"
          ],
          "elements": [
            "AlarmLevelBadge"
          ],
          "props": [
            "rows",
            "showRoom",
            "onOpen",
            "expandable",
            "emptyText",
            "scrollX",
            "pagination",
            "busy",
            "className",
            "scope"
          ],
          "state": [
            "expandedKeys"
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
        "name": "BatchAlarmHandleDrawer",
        "label": "告警中心",
        "dir": "src/components/alarms/BatchAlarmHandleDrawer.jsx",
        "type": "自研组件",
        "file": "src/components/alarms/BatchAlarmHandleDrawer.jsx",
        "lines": 306,
        "fileCount": 1,
        "empty": "",
        "pattern": "dashboard",
        "patternLabel": "仪表盘",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "BatchAlarmHandleDrawer",
            "default"
          ],
          "imports": [
            "react",
            "antd"
          ],
          "elements": [],
          "props": [],
          "state": [
            "alarmList",
            "loading",
            "missCnt"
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
        "name": "HandleDrawerHost",
        "label": "HandleDrawerHost",
        "dir": "src/components/alarms/HandleDrawerHost.jsx",
        "type": "自研组件",
        "file": "src/components/alarms/HandleDrawerHost.jsx",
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
            "HandleDrawerHost",
            "default"
          ],
          "imports": [
            "react"
          ],
          "elements": [
            "App",
            "AppProvider",
            "BatchAlarmHandleDrawer",
            "SingleAlarmHandleDrawer"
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
        "name": "SingleAlarmHandleDrawer",
        "label": "告警中心",
        "dir": "src/components/alarms/SingleAlarmHandleDrawer.jsx",
        "type": "自研组件",
        "file": "src/components/alarms/SingleAlarmHandleDrawer.jsx",
        "lines": 669,
        "fileCount": 1,
        "empty": "",
        "pattern": "detail",
        "patternLabel": "详情页",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "SingleAlarmHandleDrawer",
            "default"
          ],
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
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "no",
        "label": "报警编号"
      }
    ],
    "fields": [
      {
        "key": "no",
        "label": "报警编号",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "no",
        "label": "报警编号",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "sample-room-front-monitor::src/components/alarms/AlarmTable.jsx#0",
        "no": "报警-4162"
      },
      {
        "__id": "sample-room-front-monitor::src/components/alarms/AlarmTable.jsx#1",
        "no": "报警-2789"
      },
      {
        "__id": "sample-room-front-monitor::src/components/alarms/AlarmTable.jsx#2",
        "no": "报警-6301"
      },
      {
        "__id": "sample-room-front-monitor::src/components/alarms/AlarmTable.jsx#3",
        "no": "报警-3666"
      },
      {
        "__id": "sample-room-front-monitor::src/components/alarms/AlarmTable.jsx#4",
        "no": "报警-5115"
      },
      {
        "__id": "sample-room-front-monitor::src/components/alarms/AlarmTable.jsx#5",
        "no": "报警-9138"
      },
      {
        "__id": "sample-room-front-monitor::src/components/alarms/AlarmTable.jsx#6",
        "no": "报警-3802"
      },
      {
        "__id": "sample-room-front-monitor::src/components/alarms/AlarmTable.jsx#7",
        "no": "报警-2836"
      }
    ],
    "profile": {
      "exports": [
        "AlarmTable",
        "default",
        "BatchAlarmHandleDrawer",
        "HandleDrawerHost",
        "SingleAlarmHandleDrawer"
      ],
      "imports": [
        "react",
        "antd",
        "@ant-design/icons"
      ],
      "elements": [
        "AlarmLevelBadge",
        "App",
        "AppProvider",
        "BatchAlarmHandleDrawer",
        "SingleAlarmHandleDrawer"
      ],
      "props": [
        "rows",
        "showRoom",
        "onOpen",
        "expandable",
        "emptyText",
        "scrollX",
        "pagination",
        "busy",
        "className",
        "scope"
      ],
      "state": [
        "expandedKeys",
        "alarmList",
        "loading",
        "missCnt"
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
    "confidence": 0.09
  },
  {
    "key": "sample-room-front-monitor::src/pages/ConfigCenter",
    "label": "源码档案",
    "name": "源码档案",
    "page": null,
    "modules": [
      {
        "name": "BoxChart",
        "label": "可视化看板",
        "dir": "src/components/charts/BoxChart.jsx",
        "type": "自研组件",
        "file": "src/components/charts/BoxChart.jsx",
        "lines": 107,
        "fileCount": 1,
        "empty": "",
        "pattern": "chart",
        "patternLabel": "图表看板",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "BoxChart",
            "default"
          ],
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
        "name": "DonutChart",
        "label": "可视化看板",
        "dir": "src/components/charts/DonutChart.jsx",
        "type": "自研组件",
        "file": "src/components/charts/DonutChart.jsx",
        "lines": 63,
        "fileCount": 1,
        "empty": "",
        "pattern": "chart",
        "patternLabel": "图表看板",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "DonutChart",
            "default"
          ],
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
        "name": "HBarChart",
        "label": "可视化看板",
        "dir": "src/components/charts/HBarChart.jsx",
        "type": "自研组件",
        "file": "src/components/charts/HBarChart.jsx",
        "lines": 87,
        "fileCount": 1,
        "empty": "",
        "pattern": "chart",
        "patternLabel": "图表看板",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "HBarChart",
            "default"
          ],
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
        "name": "PeakBadge",
        "label": "PeakBadge",
        "dir": "src/components/charts/PeakBadge.jsx",
        "type": "自研组件",
        "file": "src/components/charts/PeakBadge.jsx",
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
            "PeakBadge",
            "default"
          ],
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
          "assets": [],
          "dirFiles": []
        }
      },
      {
        "name": "TrendChart",
        "label": "可视化看板",
        "dir": "src/components/charts/TrendChart.jsx",
        "type": "自研组件",
        "file": "src/components/charts/TrendChart.jsx",
        "lines": 242,
        "fileCount": 1,
        "empty": "",
        "pattern": "chart",
        "patternLabel": "图表看板",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "TrendChart",
            "default"
          ],
          "imports": [
            "react",
            "echarts-for-react"
          ],
          "elements": [],
          "props": [
            "series",
            "yL",
            "yR",
            "bands",
            "marks",
            "xTicks",
            "tip",
            "isBad",
            "dots",
            "labelBad",
            "height"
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
        "name": "RoomStatusBadge",
        "label": "房间管理",
        "dir": "src/components/rooms/RoomStatusBadge.jsx",
        "type": "自研组件",
        "file": "src/components/rooms/RoomStatusBadge.jsx",
        "lines": 13,
        "fileCount": 1,
        "empty": "",
        "pattern": "detail",
        "patternLabel": "详情页",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "RoomStatusBadge",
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
        "name": "RoomStatusCell",
        "label": "房间管理",
        "dir": "src/components/rooms/RoomStatusCell.jsx",
        "type": "自研组件",
        "file": "src/components/rooms/RoomStatusCell.jsx",
        "lines": 15,
        "fileCount": 1,
        "empty": "",
        "pattern": "dashboard",
        "patternLabel": "仪表盘",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "RoomStatusCell",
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
        "name": "RoomValCell",
        "label": "房间管理",
        "dir": "src/components/rooms/RoomValCell.jsx",
        "type": "自研组件",
        "file": "src/components/rooms/RoomValCell.jsx",
        "lines": 49,
        "fileCount": 1,
        "empty": "",
        "pattern": "dashboard",
        "patternLabel": "仪表盘",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "RoomValCell",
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
        "name": "AlarmCenter",
        "label": "告警中心",
        "dir": "src/pages/AlarmCenter",
        "type": "功能目录",
        "file": "src/pages/AlarmCenter/index.jsx",
        "lines": 292,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "AlarmCenter",
            "default"
          ],
          "imports": [
            "react",
            "react-router-dom",
            "antd"
          ],
          "elements": [],
          "props": [],
          "state": [
            "af",
            "page",
            "acc",
            "total",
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
              "file": "src/pages/AlarmCenter/index.jsx",
              "lines": 292
            }
          ]
        }
      },
      {
        "name": "ConfigCenter",
        "label": "配置中心",
        "dir": "src/pages/ConfigCenter",
        "type": "功能目录",
        "file": "src/pages/ConfigCenter/index.jsx",
        "lines": 1332,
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
            "react-router-dom",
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
              "file": "src/pages/ConfigCenter/index.jsx",
              "lines": 1332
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
        "lines": 18,
        "fileCount": 1,
        "empty": "",
        "pattern": "settings",
        "patternLabel": "设置配置",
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
            "环境温湿度监控中央平台"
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
        "name": "Login",
        "label": "登录",
        "dir": "src/pages/Login",
        "type": "功能目录",
        "file": "src/pages/Login/index.jsx",
        "lines": 120,
        "fileCount": 1,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Login",
            "default"
          ],
          "imports": [
            "react",
            "react-router-dom",
            "antd",
            "@ant-design/icons"
          ],
          "elements": [
            "Navigate"
          ],
          "props": [],
          "state": [
            "loading",
            "err"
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
              "file": "src/pages/Login/index.jsx",
              "lines": 120
            }
          ]
        }
      },
      {
        "name": "Report",
        "label": "报表分析",
        "dir": "src/pages/Report",
        "type": "功能目录",
        "file": "src/pages/Report/index.jsx",
        "lines": 624,
        "fileCount": 1,
        "empty": "",
        "pattern": "dashboard",
        "patternLabel": "仪表盘",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Report",
            "default"
          ],
          "imports": [
            "react",
            "antd",
            "dayjs"
          ],
          "elements": [],
          "props": [],
          "state": [
            "tab",
            "roomList"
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
              "file": "src/pages/Report/index.jsx",
              "lines": 624
            }
          ]
        }
      },
      {
        "name": "RoomDetail",
        "label": "房间管理",
        "dir": "src/pages/RoomDetail",
        "type": "功能目录",
        "file": "src/pages/RoomDetail/index.jsx",
        "lines": 1280,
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
            "react-router-dom",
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
              "file": "src/pages/RoomDetail/index.jsx",
              "lines": 1280
            }
          ]
        }
      },
      {
        "name": "Workbench",
        "label": "首页 / 工作台",
        "dir": "src/pages/Workbench",
        "type": "功能目录",
        "file": "src/pages/Workbench/index.jsx",
        "lines": 1212,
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
          "dirFiles": [
            {
              "file": "src/pages/Workbench/index.jsx",
              "lines": 1212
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
        "file": "src/pages/AlarmCenter/index.jsx",
        "lines": 292
      },
      {
        "file": "src/pages/ConfigCenter/index.jsx",
        "lines": 1332
      },
      {
        "file": "src/pages/Login/index.jsx",
        "lines": 120
      },
      {
        "file": "src/pages/Report/index.jsx",
        "lines": 624
      },
      {
        "file": "src/pages/RoomDetail/index.jsx",
        "lines": 1280
      },
      {
        "file": "src/pages/Workbench/index.jsx",
        "lines": 1212
      }
    ],
    "confidence": 0,
    "aliases": [
      {
        "key": "sample-room-front-monitor::rooms",
        "name": "rooms",
        "label": "rooms",
        "path": "",
        "dir": "",
        "modules": 3
      },
      {
        "key": "sample-room-front-monitor::src/pages/AlarmCenter",
        "name": "src/pages/AlarmCenter",
        "label": "AlarmCenter",
        "path": "/alarmcenter",
        "dir": "src/pages/AlarmCenter",
        "modules": 1
      },
      {
        "key": "sample-room-front-monitor::src/pages/ConfigCenter",
        "name": "src/pages/ConfigCenter",
        "label": "ConfigCenter",
        "path": "/configcenter",
        "dir": "src/pages/ConfigCenter",
        "modules": 1
      },
      {
        "key": "sample-room-front-monitor::index.html",
        "name": "index.html",
        "label": "index.html",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "sample-room-front-monitor::src/pages/Login",
        "name": "src/pages/Login",
        "label": "Login",
        "path": "/login",
        "dir": "src/pages/Login",
        "modules": 1
      },
      {
        "key": "sample-room-front-monitor::src/pages/Report",
        "name": "src/pages/Report",
        "label": "Report",
        "path": "/report",
        "dir": "src/pages/Report",
        "modules": 1
      },
      {
        "key": "sample-room-front-monitor::src/pages/RoomDetail",
        "name": "src/pages/RoomDetail",
        "label": "RoomDetail",
        "path": "/roomdetail",
        "dir": "src/pages/RoomDetail",
        "modules": 1
      },
      {
        "key": "sample-room-front-monitor::src/pages/Workbench",
        "name": "src/pages/Workbench",
        "label": "Workbench",
        "path": "/workbench",
        "dir": "src/pages/Workbench",
        "modules": 1
      }
    ],
    "family": "archive",
    "familyLabel": "源码档案",
    "archive": true
  }
]

/** 按 UI 形态分组，便于页面分区展示 */
export const SAMPLEROOMFRONTMONITOR_BY_PATTERN = SAMPLEROOMFRONTMONITOR_DOMAINS.reduce((acc, d) => {
  const key = d.patternLabel || '通用页面'
  if (!acc[key]) acc[key] = []
  acc[key].push(d)
  return acc
}, {})

/** 查单个业务域（按 key） */
export function SAMPLEROOMFRONTMONITOR_findDomain(key) {
  return SAMPLEROOMFRONTMONITOR_DOMAINS.find((d) => d.key === key) || null
}

export default {
  project: SAMPLEROOMFRONTMONITOR_PROJECT,
  domains: SAMPLEROOMFRONTMONITOR_DOMAINS,
  byPattern: SAMPLEROOMFRONTMONITOR_BY_PATTERN,
}
