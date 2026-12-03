/**
 * data/legacy/hc-cpm2-dashboard.js · hc-cpm2-dashboard 存量功能内容层
 * ===============================================================
 * 脱敏重实现自存量项目 hc-cpm2-dashboard（React / Ant Design / TypeScript / ECharts）。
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
export const HCCPM2DASHBOARD_PROJECT = {
  name: "hc-cpm2-dashboard",
  slug: "hc-cpm2-dashboard",
  stack: ["React","Ant Design","TypeScript","ECharts"],
  source: "front-end",
  sourceLabel: "前端项目库",
  description: "Install dependencies,",
  domainCount: 2,
  moduleCount: 2,
}

/** 业务域清单：每个域是一张能筛选、能增删改的表 */
export const HCCPM2DASHBOARD_DOMAINS = [
  {
    "key": "hc-cpm2-dashboard::src/pages/EntryPage",
    "label": "EntryPage",
    "name": "src/pages/EntryPage",
    "page": {
      "path": "/entrypage",
      "rawPath": "/entrypage",
      "name": "EntryPage",
      "kind": "other",
      "dir": "src/pages/EntryPage",
      "from": "dir",
      "content": {
        "labels": [],
        "stateKeys": [],
        "actions": [],
        "enums": [],
        "actionFns": [],
        "components": [
          {
            "name": "DevicePerformance",
            "from": "./DdevicePerformance"
          },
          {
            "name": "ScanNumChart",
            "from": "./ScanNumChart"
          },
          {
            "name": "TrendChart",
            "from": "./TrendChart"
          },
          {
            "name": "KeyTechChart",
            "from": "./KeyTechChart"
          },
          {
            "name": "ScanPosition",
            "from": "./ScanPosition"
          },
          {
            "name": "styles",
            "from": "./index.less"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "EntryPage",
        "label": "EntryPage",
        "dir": "src/pages/EntryPage",
        "type": "功能目录",
        "file": "src/pages/EntryPage/KeyTechChart/index.tsx",
        "lines": 186,
        "fileCount": 7,
        "empty": "",
        "pattern": "dashboard",
        "patternLabel": "仪表盘",
        "confidence": 0.35,
        "columnCount": 5,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "IndexPage",
            "default"
          ],
          "imports": [
            "react",
            "umi",
            "antd"
          ],
          "elements": [
            "PageProps",
            "Card",
            "Spin",
            "ProgressYoyMom",
            "BodyPart",
            "GaugeChart",
            "DevicePerformance",
            "ScanNumChart",
            "TrendChart",
            "ScanPosition",
            "KeyTechChart",
            "ScanPositionModelState"
          ],
          "props": [
            "loading",
            "data",
            "currentDateKey",
            "deviceKey",
            "xAxisData",
            "seriesData",
            "seriesDataTotal",
            "deviceInfo",
            "avgUseRate",
            "avgCheckNum",
            "avgUseTime"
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
              "file": "src/pages/EntryPage/ScanPosition/index.less",
              "lines": 293
            },
            {
              "file": "src/pages/EntryPage/ScanPosition/model.ts",
              "lines": 203
            },
            {
              "file": "src/pages/EntryPage/KeyTechChart/index.tsx",
              "lines": 186
            },
            {
              "file": "src/pages/EntryPage/TrendChart/model.ts",
              "lines": 172
            },
            {
              "file": "src/pages/EntryPage/ScanNumChart/index.tsx",
              "lines": 157
            },
            {
              "file": "src/pages/EntryPage/index.less",
              "lines": 140
            },
            {
              "file": "src/pages/EntryPage/ScanPosition/GaugeChart.tsx",
              "lines": 139
            },
            {
              "file": "src/pages/EntryPage/TrendChart/index.tsx",
              "lines": 134
            },
            {
              "file": "src/pages/EntryPage/DdevicePerformance/index.tsx",
              "lines": 119
            },
            {
              "file": "src/pages/EntryPage/ScanPosition/index.tsx",
              "lines": 95
            },
            {
              "file": "src/pages/EntryPage/ScanNumChart/model.ts",
              "lines": 79
            },
            {
              "file": "src/pages/EntryPage/KeyTechChart/model.ts",
              "lines": 75
            },
            {
              "file": "src/pages/EntryPage/DdevicePerformance/index.less",
              "lines": 41
            },
            {
              "file": "src/pages/EntryPage/ScanPosition/BodyPart.tsx",
              "lines": 38
            },
            {
              "file": "src/pages/EntryPage/ScanPosition/types.ts",
              "lines": 37
            },
            {
              "file": "src/pages/EntryPage/index.tsx",
              "lines": 29
            },
            {
              "file": "src/pages/EntryPage/ScanNumChart/types.ts",
              "lines": 28
            },
            {
              "file": "src/pages/EntryPage/TrendChart/types.ts",
              "lines": 27
            },
            {
              "file": "src/pages/EntryPage/KeyTechChart/types.ts",
              "lines": 23
            }
          ]
        }
      }
    ],
    "pattern": "dashboard",
    "patternLabel": "仪表盘",
    "columns": [
      {
        "key": "data",
        "label": "data字段"
      },
      {
        "key": "namespace",
        "label": "namespace字段"
      },
      {
        "key": "state",
        "label": "状态"
      },
      {
        "key": "getData",
        "label": "get Data字段"
      },
      {
        "key": "updateState",
        "label": "update 状态"
      }
    ],
    "fields": [
      {
        "key": "data",
        "label": "data字段",
        "type": "input"
      },
      {
        "key": "namespace",
        "label": "namespace字段",
        "type": "input"
      },
      {
        "key": "state",
        "label": "状态",
        "type": "input"
      },
      {
        "key": "getData",
        "label": "get Data字段",
        "type": "input"
      },
      {
        "key": "updateState",
        "label": "update 状态",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "data",
        "label": "data字段",
        "type": "input"
      },
      {
        "key": "namespace",
        "label": "namespace字段",
        "type": "input"
      },
      {
        "key": "state",
        "label": "状态",
        "type": "input"
      },
      {
        "key": "getData",
        "label": "get Data字段",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "hc-cpm2-dashboard::src/pages/EntryPage#0",
        "data": "data字段-29",
        "namespace": "示例用户 C",
        "state": "已离线",
        "getData": "get Data字段-13",
        "updateState": "待处理"
      },
      {
        "__id": "hc-cpm2-dashboard::src/pages/EntryPage#1",
        "data": "data字段-64",
        "namespace": "示例用户 B",
        "state": "待处理",
        "getData": "get Data字段-10",
        "updateState": "已离线"
      },
      {
        "__id": "hc-cpm2-dashboard::src/pages/EntryPage#2",
        "data": "data字段-21",
        "namespace": "示例用户 C",
        "state": "正常",
        "getData": "get Data字段-73",
        "updateState": "异常"
      },
      {
        "__id": "hc-cpm2-dashboard::src/pages/EntryPage#3",
        "data": "data字段-68",
        "namespace": "示例用户 C",
        "state": "异常",
        "getData": "get Data字段-94",
        "updateState": "正常"
      },
      {
        "__id": "hc-cpm2-dashboard::src/pages/EntryPage#4",
        "data": "data字段-43",
        "namespace": "示例用户 C",
        "state": "已离线",
        "getData": "get Data字段-79",
        "updateState": "待处理"
      },
      {
        "__id": "hc-cpm2-dashboard::src/pages/EntryPage#5",
        "data": "data字段-12",
        "namespace": "示例用户 A",
        "state": "待处理",
        "getData": "get Data字段-44",
        "updateState": "已离线"
      },
      {
        "__id": "hc-cpm2-dashboard::src/pages/EntryPage#6",
        "data": "data字段-77",
        "namespace": "示例用户 A",
        "state": "正常",
        "getData": "get Data字段-25",
        "updateState": "异常"
      },
      {
        "__id": "hc-cpm2-dashboard::src/pages/EntryPage#7",
        "data": "data字段-90",
        "namespace": "示例用户 A",
        "state": "异常",
        "getData": "get Data字段-58",
        "updateState": "正常"
      }
    ],
    "profile": {
      "exports": [
        "IndexPage",
        "default"
      ],
      "imports": [
        "react",
        "umi",
        "antd"
      ],
      "elements": [
        "PageProps",
        "Card",
        "Spin",
        "ProgressYoyMom",
        "BodyPart",
        "GaugeChart",
        "DevicePerformance",
        "ScanNumChart",
        "TrendChart",
        "ScanPosition",
        "KeyTechChart",
        "ScanPositionModelState"
      ],
      "props": [
        "loading",
        "data",
        "currentDateKey",
        "deviceKey",
        "xAxisData",
        "seriesData",
        "seriesDataTotal",
        "deviceInfo",
        "avgUseRate",
        "avgCheckNum",
        "avgUseTime"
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
    "files": [
      {
        "file": "src/pages/EntryPage/ScanPosition/index.less",
        "lines": 293
      },
      {
        "file": "src/pages/EntryPage/ScanPosition/model.ts",
        "lines": 203
      },
      {
        "file": "src/pages/EntryPage/KeyTechChart/index.tsx",
        "lines": 186
      },
      {
        "file": "src/pages/EntryPage/TrendChart/model.ts",
        "lines": 172
      },
      {
        "file": "src/pages/EntryPage/ScanNumChart/index.tsx",
        "lines": 157
      },
      {
        "file": "src/pages/EntryPage/index.less",
        "lines": 140
      },
      {
        "file": "src/pages/EntryPage/ScanPosition/GaugeChart.tsx",
        "lines": 139
      },
      {
        "file": "src/pages/EntryPage/TrendChart/index.tsx",
        "lines": 134
      },
      {
        "file": "src/pages/EntryPage/DdevicePerformance/index.tsx",
        "lines": 119
      },
      {
        "file": "src/pages/EntryPage/ScanPosition/index.tsx",
        "lines": 95
      },
      {
        "file": "src/pages/EntryPage/ScanNumChart/model.ts",
        "lines": 79
      },
      {
        "file": "src/pages/EntryPage/KeyTechChart/model.ts",
        "lines": 75
      },
      {
        "file": "src/pages/EntryPage/DdevicePerformance/index.less",
        "lines": 41
      },
      {
        "file": "src/pages/EntryPage/ScanPosition/BodyPart.tsx",
        "lines": 38
      },
      {
        "file": "src/pages/EntryPage/ScanPosition/types.ts",
        "lines": 37
      },
      {
        "file": "src/pages/EntryPage/index.tsx",
        "lines": 29
      },
      {
        "file": "src/pages/EntryPage/ScanNumChart/types.ts",
        "lines": 28
      },
      {
        "file": "src/pages/EntryPage/TrendChart/types.ts",
        "lines": 27
      },
      {
        "file": "src/pages/EntryPage/KeyTechChart/types.ts",
        "lines": 23
      }
    ],
    "confidence": 0.35
  },
  {
    "key": "hc-cpm2-dashboard::typings.d.ts",
    "label": "typings.d.ts",
    "name": "typings.d.ts",
    "page": null,
    "modules": [
      {
        "name": "typings.d.ts",
        "label": "typings.d",
        "dir": "typings.d.ts",
        "type": "单页",
        "file": "typings.d.ts",
        "lines": 11,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "ReactComponent",
            "default"
          ],
          "imports": [],
          "elements": [
            "SVGSVGElement"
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
    "files": [],
    "confidence": 0,
    "aliases": [],
    "archive": true
  }
]

/** 按 UI 形态分组，便于页面分区展示 */
export const HCCPM2DASHBOARD_BY_PATTERN = HCCPM2DASHBOARD_DOMAINS.reduce((acc, d) => {
  const key = d.patternLabel || '通用页面'
  if (!acc[key]) acc[key] = []
  acc[key].push(d)
  return acc
}, {})

/** 查单个业务域（按 key） */
export function HCCPM2DASHBOARD_findDomain(key) {
  return HCCPM2DASHBOARD_DOMAINS.find((d) => d.key === key) || null
}

export default {
  project: HCCPM2DASHBOARD_PROJECT,
  domains: HCCPM2DASHBOARD_DOMAINS,
  byPattern: HCCPM2DASHBOARD_BY_PATTERN,
}
