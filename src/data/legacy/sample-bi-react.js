/**
 * data/legacy/sample-bi-react.js · sample-bi-react 存量功能内容层
 * ===============================================================
 * 脱敏重实现自存量项目 sample-bi-react（React / Ant Design / Webpack / ECharts / WebSocket / 二维码）。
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
export const SAMPLEBIREACT_PROJECT = {
  name: "sample-bi-react",
  slug: "sample-bi-react",
  stack: ["React","Ant Design","Webpack","ECharts","WebSocket","二维码"],
  source: "front-end",
  sourceLabel: "前端项目库",
  description: "本项目是 APM (Asset Performance Management) BI (Business Intelligence) 平台的前端应用，使用 React 技术栈构建。平台旨在为医疗保健行业提供强大的数据可视化、资产性能管理和质量控制仪表板。",
  domainCount: 9,
  moduleCount: 30,
}

/** 业务域清单：每个域是一张能筛选、能增删改的表 */
export const SAMPLEBIREACT_DOMAINS = [
  {
    "key": "sample-bi-react::src/views/benefit",
    "label": "OfficesBenefit",
    "name": "src/views/benefit",
    "page": {
      "path": "/officebenefit",
      "rawPath": "/officebenefit",
      "name": "OfficesBenefit",
      "kind": "other",
      "dir": "src/views/benefit",
      "from": "route",
      "content": {
        "labels": [],
        "stateKeys": [],
        "actions": [],
        "enums": [],
        "actionFns": [],
        "components": [
          {
            "name": "Card",
            "from": "./components/card"
          },
          {
            "name": "EChart",
            "from": "./components/Echart.jsx"
          },
          {
            "name": "Slider",
            "from": "./components/Slider.jsx"
          },
          {
            "name": "CheckboxWrap",
            "from": "./components/CheckboxWrap.jsx"
          },
          {
            "name": "ExcelExport",
            "from": "./ExcelExport.jsx"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "benefit",
        "label": "benefit",
        "dir": "src/views/benefit",
        "type": "功能目录",
        "file": "src/views/benefit/index.jsx",
        "lines": 1149,
        "fileCount": 7,
        "empty": "",
        "pattern": "dashboard",
        "patternLabel": "仪表盘",
        "confidence": 0.65,
        "columnCount": 8,
        "fieldCount": 1,
        "profile": {
          "exports": [
            "handleExportExcel"
          ],
          "imports": [
            "react",
            "antd",
            "@ant-design/icons",
            "moment",
            "file-saver",
            "docx",
            "@components/Hooks",
            "echarts-for-react",
            "xlsx-js-style",
            "html2canvas"
          ],
          "elements": [
            "PayCircleFilled",
            "CreditCardFilled",
            "RedEnvelopeFilled",
            "SafetyCertificateFilled",
            "PieChartFilled",
            "CheckCircleFilled",
            "GoldFilled",
            "PauseCircleFilled",
            "ApiFilled",
            "SignalFilled",
            "FundFilled",
            "TransactionOutlined"
          ],
          "props": [
            "data"
          ],
          "state": [
            "filterTime",
            "radioValue",
            "configStatus",
            "reportConfigData",
            "checkObj",
            "loading",
            "loadingTip",
            "deptList",
            "selectDep",
            "assetGroup",
            "selectAsset",
            "assetTags",
            "selectTag",
            "mergeData",
            "deviceData"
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
              "file": "src/views/benefit/components/OfficeDataEchart.jsx",
              "lines": 1289
            },
            {
              "file": "src/views/benefit/index.jsx",
              "lines": 1149
            },
            {
              "file": "src/views/benefit/officebenefit.jsx",
              "lines": 870
            },
            {
              "file": "src/views/benefit/benefitConfig.jsx",
              "lines": 645
            },
            {
              "file": "src/views/benefit/components/Echart.jsx",
              "lines": 543
            },
            {
              "file": "src/views/benefit/components/createExcel.js",
              "lines": 493
            },
            {
              "file": "src/views/benefit/officebenefit.less",
              "lines": 447
            },
            {
              "file": "src/views/benefit/docx.jsx",
              "lines": 433
            },
            {
              "file": "src/views/benefit/index.less",
              "lines": 388
            },
            {
              "file": "src/views/benefit/ExcelExport.jsx",
              "lines": 339
            },
            {
              "file": "src/views/benefit/components/index.less",
              "lines": 279
            },
            {
              "file": "src/views/benefit/components/CheckboxGroupDrag.jsx",
              "lines": 276
            },
            {
              "file": "src/views/benefit/components/card.jsx",
              "lines": 181
            },
            {
              "file": "src/views/benefit/components/CheckboxWrap.jsx",
              "lines": 98
            },
            {
              "file": "src/views/benefit/components/PerformanceItem.jsx",
              "lines": 88
            },
            {
              "file": "src/views/benefit/iconfont.less",
              "lines": 59
            },
            {
              "file": "src/views/benefit/components/Slider.jsx",
              "lines": 24
            }
          ]
        }
      },
      {
        "name": "CheckboxGroupDrag",
        "label": "CheckboxGroupDrag",
        "dir": "src/views/benefit/components/CheckboxGroupDrag.jsx",
        "type": "自研组件",
        "file": "src/views/benefit/components/CheckboxGroupDrag.jsx",
        "lines": 276,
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
            "@ant-design/icons",
            "react-beautiful-dnd"
          ],
          "elements": [
            "Space",
            "Radio"
          ],
          "props": [],
          "state": [
            "checkList",
            "switchDrag",
            "popoverVisible",
            "paybackPopoverVisible",
            "radioValue",
            "payback"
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
        "name": "CheckboxWrap",
        "label": "CheckboxWrap",
        "dir": "src/views/benefit/components/CheckboxWrap.jsx",
        "type": "自研组件",
        "file": "src/views/benefit/components/CheckboxWrap.jsx",
        "lines": 98,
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
          "props": [],
          "state": [
            "checkboxState",
            "indeterminate",
            "checkAll"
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
        "name": "Echart",
        "label": "可视化看板",
        "dir": "src/views/benefit/components/Echart.jsx",
        "type": "自研组件",
        "file": "src/views/benefit/components/Echart.jsx",
        "lines": 543,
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
            "antd",
            "@ant-design/icons",
            "echarts-for-react"
          ],
          "elements": [],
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
          "dirFiles": []
        }
      },
      {
        "name": "OfficeDataEchart",
        "label": "可视化看板",
        "dir": "src/views/benefit/components/OfficeDataEchart.jsx",
        "type": "自研组件",
        "file": "src/views/benefit/components/OfficeDataEchart.jsx",
        "lines": 1289,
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
            "antd",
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
        "name": "PerformanceItem",
        "label": "表单",
        "dir": "src/views/benefit/components/PerformanceItem.jsx",
        "type": "自研组件",
        "file": "src/views/benefit/components/PerformanceItem.jsx",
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
        "name": "Slider",
        "label": "Slider",
        "dir": "src/views/benefit/components/Slider.jsx",
        "type": "自研组件",
        "file": "src/views/benefit/components/Slider.jsx",
        "lines": 24,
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
      }
    ],
    "pattern": "unknown",
    "patternLabel": "通用页面",
    "columns": [
      {
        "key": "siteName",
        "label": "所属院区"
      },
      {
        "key": "clinicalDeptName",
        "label": "所属科室"
      },
      {
        "key": "assetGroupName",
        "label": "设备分类"
      },
      {
        "key": "makerShortName",
        "label": "品牌/制造商简称"
      },
      {
        "key": "name",
        "label": "设备名称"
      },
      {
        "key": "functionType",
        "label": "设备型号"
      },
      {
        "key": "serialNum",
        "label": "制造商序列号"
      },
      {
        "key": "qrCode",
        "label": "二维码编号"
      }
    ],
    "fields": [
      {
        "key": "f_1",
        "label": "数据加载中...",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "f_1",
        "label": "数据加载中...",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "sample-bi-react::src/views/benefit#0",
        "siteName": "示例用户 A",
        "clinicalDeptName": "示例用户 C",
        "assetGroupName": "示例用户 C",
        "makerShortName": "示例用户 C",
        "name": "示例用户 B",
        "functionType": "设备型号-14",
        "serialNum": "627",
        "qrCode": "二维-6791"
      },
      {
        "__id": "sample-bi-react::src/views/benefit#1",
        "siteName": "示例用户 B",
        "clinicalDeptName": "示例用户 C",
        "assetGroupName": "示例用户 C",
        "makerShortName": "示例用户 B",
        "name": "示例用户 A",
        "functionType": "设备型号-47",
        "serialNum": "550",
        "qrCode": "二维-3817"
      },
      {
        "__id": "sample-bi-react::src/views/benefit#2",
        "siteName": "示例用户 A",
        "clinicalDeptName": "示例用户 C",
        "assetGroupName": "示例用户 A",
        "makerShortName": "示例用户 C",
        "name": "示例用户 A",
        "functionType": "设备型号-82",
        "serialNum": "825",
        "qrCode": "二维-1276"
      },
      {
        "__id": "sample-bi-react::src/views/benefit#3",
        "siteName": "示例用户 B",
        "clinicalDeptName": "示例用户 C",
        "assetGroupName": "示例用户 C",
        "makerShortName": "示例用户 C",
        "name": "示例用户 A",
        "functionType": "设备型号-15",
        "serialNum": "72",
        "qrCode": "二维-5853"
      },
      {
        "__id": "sample-bi-react::src/views/benefit#4",
        "siteName": "示例用户 C",
        "clinicalDeptName": "示例用户 A",
        "assetGroupName": "示例用户 B",
        "makerShortName": "示例用户 B",
        "name": "示例用户 C",
        "functionType": "设备型号-10",
        "serialNum": "699",
        "qrCode": "二维-7876"
      },
      {
        "__id": "sample-bi-react::src/views/benefit#5",
        "siteName": "示例用户 C",
        "clinicalDeptName": "示例用户 C",
        "assetGroupName": "示例用户 B",
        "makerShortName": "示例用户 A",
        "name": "示例用户 B",
        "functionType": "设备型号-51",
        "serialNum": "50",
        "qrCode": "二维-8097"
      },
      {
        "__id": "sample-bi-react::src/views/benefit#6",
        "siteName": "示例用户 C",
        "clinicalDeptName": "示例用户 A",
        "assetGroupName": "示例用户 C",
        "makerShortName": "示例用户 A",
        "name": "示例用户 C",
        "functionType": "设备型号-96",
        "serialNum": "433",
        "qrCode": "二维-1505"
      },
      {
        "__id": "sample-bi-react::src/views/benefit#7",
        "siteName": "示例用户 A",
        "clinicalDeptName": "示例用户 C",
        "assetGroupName": "示例用户 B",
        "makerShortName": "示例用户 C",
        "name": "示例用户 A",
        "functionType": "设备型号-79",
        "serialNum": "684",
        "qrCode": "二维-7199"
      }
    ],
    "profile": {
      "exports": [
        "handleExportExcel",
        "default"
      ],
      "imports": [
        "react",
        "antd",
        "@ant-design/icons",
        "moment",
        "file-saver",
        "docx",
        "@components/Hooks",
        "echarts-for-react",
        "xlsx-js-style",
        "html2canvas",
        "react-beautiful-dnd"
      ],
      "elements": [
        "PayCircleFilled",
        "CreditCardFilled",
        "RedEnvelopeFilled",
        "SafetyCertificateFilled",
        "PieChartFilled",
        "CheckCircleFilled",
        "GoldFilled",
        "PauseCircleFilled",
        "ApiFilled",
        "SignalFilled",
        "FundFilled",
        "TransactionOutlined",
        "Space",
        "Radio",
        "Carousel"
      ],
      "props": [
        "data"
      ],
      "state": [
        "filterTime",
        "radioValue",
        "configStatus",
        "reportConfigData",
        "checkObj",
        "loading",
        "loadingTip",
        "deptList",
        "selectDep",
        "assetGroup",
        "selectAsset",
        "assetTags",
        "selectTag",
        "mergeData",
        "deviceData",
        "checkList",
        "switchDrag",
        "popoverVisible",
        "paybackPopoverVisible",
        "payback",
        "checkboxState",
        "indeterminate",
        "checkAll"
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
        "file": "src/views/benefit/components/OfficeDataEchart.jsx",
        "lines": 1289
      },
      {
        "file": "src/views/benefit/index.jsx",
        "lines": 1149
      },
      {
        "file": "src/views/benefit/officebenefit.jsx",
        "lines": 870
      },
      {
        "file": "src/views/benefit/benefitConfig.jsx",
        "lines": 645
      },
      {
        "file": "src/views/benefit/components/Echart.jsx",
        "lines": 543
      },
      {
        "file": "src/views/benefit/components/createExcel.js",
        "lines": 493
      },
      {
        "file": "src/views/benefit/officebenefit.less",
        "lines": 447
      },
      {
        "file": "src/views/benefit/docx.jsx",
        "lines": 433
      },
      {
        "file": "src/views/benefit/index.less",
        "lines": 388
      },
      {
        "file": "src/views/benefit/ExcelExport.jsx",
        "lines": 339
      },
      {
        "file": "src/views/benefit/components/index.less",
        "lines": 279
      },
      {
        "file": "src/views/benefit/components/CheckboxGroupDrag.jsx",
        "lines": 276
      },
      {
        "file": "src/views/benefit/components/card.jsx",
        "lines": 181
      },
      {
        "file": "src/views/benefit/components/CheckboxWrap.jsx",
        "lines": 98
      },
      {
        "file": "src/views/benefit/components/PerformanceItem.jsx",
        "lines": 88
      },
      {
        "file": "src/views/benefit/iconfont.less",
        "lines": 59
      },
      {
        "file": "src/views/benefit/components/Slider.jsx",
        "lines": 24
      }
    ],
    "confidence": 0.09
  },
  {
    "key": "sample-bi-react::src/views/radiologyQCDashboard",
    "label": "RadiologyQCDashboard",
    "name": "src/views/radiologyQCDashboard",
    "page": {
      "path": "/RadQCBoard",
      "rawPath": "/RadQCBoard",
      "name": "RadiologyQCDashboard",
      "kind": "dashboard",
      "dir": "src/views/radiologyQCDashboard",
      "from": "route",
      "content": {
        "labels": [],
        "stateKeys": [],
        "actions": [],
        "enums": [],
        "actionFns": [],
        "components": [
          {
            "name": "DataEchart",
            "from": "./components/DataEchart.jsx"
          },
          {
            "name": "Rate",
            "from": "./components/Rate.jsx"
          },
          {
            "name": "QCSystemCarousel",
            "from": "./components/QCSystemCarousel.jsx"
          },
          {
            "name": "ResizeFontSize",
            "from": "./components/ResizeFontSize.jsx"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "radiologyQCDashboard",
        "label": "仪表盘",
        "dir": "src/views/radiologyQCDashboard",
        "type": "功能目录",
        "file": "src/views/radiologyQCDashboard/index.jsx",
        "lines": 410,
        "fileCount": 7,
        "empty": "",
        "pattern": "dashboard",
        "patternLabel": "仪表盘",
        "confidence": 0.45,
        "columnCount": 12,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "default"
          ],
          "imports": [
            "react",
            "antd",
            "moment",
            "echarts-for-react"
          ],
          "elements": [
            "Layout",
            "Header",
            "ConfigProvider",
            "Content",
            "Spin",
            "Xscroll"
          ],
          "props": [
            "children"
          ],
          "state": [
            "currentState",
            "progress",
            "isPaused"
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
              "file": "src/views/radiologyQCDashboard/components/DataEchart.jsx",
              "lines": 457
            },
            {
              "file": "src/views/radiologyQCDashboard/index.less",
              "lines": 427
            },
            {
              "file": "src/views/radiologyQCDashboard/index.jsx",
              "lines": 410
            },
            {
              "file": "src/views/radiologyQCDashboard/components/index.less",
              "lines": 389
            },
            {
              "file": "src/views/radiologyQCDashboard/components/QCSystemCarousel.jsx",
              "lines": 350
            },
            {
              "file": "src/views/radiologyQCDashboard/components/ResizeFontSize.jsx",
              "lines": 62
            },
            {
              "file": "src/views/radiologyQCDashboard/components/xautoscroll/index.jsx",
              "lines": 37
            },
            {
              "file": "src/views/radiologyQCDashboard/components/Rate.jsx",
              "lines": 34
            },
            {
              "file": "src/views/radiologyQCDashboard/components/ScrollLegend.jsx",
              "lines": 19
            },
            {
              "file": "src/views/radiologyQCDashboard/components/xautoscroll/index.less",
              "lines": 18
            }
          ]
        }
      },
      {
        "name": "DataEchart",
        "label": "可视化看板",
        "dir": "src/views/radiologyQCDashboard/components/DataEchart.jsx",
        "type": "自研组件",
        "file": "src/views/radiologyQCDashboard/components/DataEchart.jsx",
        "lines": 457,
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
        "name": "QCSystemCarousel",
        "label": "QCSystemCarousel",
        "dir": "src/views/radiologyQCDashboard/components/QCSystemCarousel.jsx",
        "type": "自研组件",
        "file": "src/views/radiologyQCDashboard/components/QCSystemCarousel.jsx",
        "lines": 350,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 6,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "react",
            "moment",
            "antd"
          ],
          "elements": [],
          "props": [],
          "state": [
            "currentState",
            "progress",
            "isPaused"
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
        "name": "Rate",
        "label": "Rate",
        "dir": "src/views/radiologyQCDashboard/components/Rate.jsx",
        "type": "自研组件",
        "file": "src/views/radiologyQCDashboard/components/Rate.jsx",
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
        "name": "ResizeFontSize",
        "label": "ResizeFontSize",
        "dir": "src/views/radiologyQCDashboard/components/ResizeFontSize.jsx",
        "type": "自研组件",
        "file": "src/views/radiologyQCDashboard/components/ResizeFontSize.jsx",
        "lines": 62,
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
        "name": "ScrollLegend",
        "label": "ScrollLegend",
        "dir": "src/views/radiologyQCDashboard/components/ScrollLegend.jsx",
        "type": "自研组件",
        "file": "src/views/radiologyQCDashboard/components/ScrollLegend.jsx",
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
            "Xscroll"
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
    "columns": [
      {
        "key": "planedCount",
        "label": "已计划"
      },
      {
        "key": "finishCount",
        "label": "已完成"
      },
      {
        "key": "firstCheckPassRate",
        "label": "初检合格率"
      },
      {
        "key": "finishedOnTimeRate",
        "label": "按时完成率"
      },
      {
        "key": "reCheckPassRate",
        "label": "复检合格率"
      },
      {
        "key": "totalFinishRate",
        "label": "整体完成率"
      },
      {
        "key": "assetName",
        "label": "设备名称"
      },
      {
        "key": "clinicalDeptName",
        "label": "所属科室"
      }
    ],
    "fields": [
      {
        "key": "planedCount",
        "label": "已计划",
        "type": "input"
      },
      {
        "key": "finishCount",
        "label": "已完成",
        "type": "input"
      },
      {
        "key": "firstCheckPassRate",
        "label": "初检合格率",
        "type": "input"
      },
      {
        "key": "finishedOnTimeRate",
        "label": "按时完成率",
        "type": "input"
      },
      {
        "key": "reCheckPassRate",
        "label": "复检合格率",
        "type": "input"
      },
      {
        "key": "totalFinishRate",
        "label": "整体完成率",
        "type": "input"
      },
      {
        "key": "assetName",
        "label": "设备名称",
        "type": "input"
      },
      {
        "key": "clinicalDeptName",
        "label": "所属科室",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "planedCount",
        "label": "已计划",
        "type": "input"
      },
      {
        "key": "finishCount",
        "label": "已完成",
        "type": "input"
      },
      {
        "key": "firstCheckPassRate",
        "label": "初检合格率",
        "type": "input"
      },
      {
        "key": "finishedOnTimeRate",
        "label": "按时完成率",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [
      {
        "label": "近一年"
      },
      {
        "label": "近90天"
      },
      {
        "label": "近30天"
      },
      {
        "label": "近七天"
      }
    ],
    "rows": [
      {
        "__id": "sample-bi-react::src/views/radiologyQCDashboard#0",
        "planedCount": "261",
        "finishCount": "980",
        "firstCheckPassRate": "初检合格率-10",
        "finishedOnTimeRate": "7月26日",
        "reCheckPassRate": "复检合格率-51",
        "totalFinishRate": "443",
        "assetName": "示例用户 C",
        "clinicalDeptName": "示例用户 B",
        "woType": "工单类型-51",
        "finishedDate": "5月8日",
        "zkResult": "质控结果-67",
        "planTime": "5月24日"
      },
      {
        "__id": "sample-bi-react::src/views/radiologyQCDashboard#1",
        "planedCount": "440",
        "finishCount": "205",
        "firstCheckPassRate": "初检合格率-39",
        "finishedOnTimeRate": "10月11日",
        "reCheckPassRate": "复检合格率-80",
        "totalFinishRate": "734",
        "assetName": "示例用户 A",
        "clinicalDeptName": "示例用户 B",
        "woType": "工单类型-66",
        "finishedDate": "12月1日",
        "zkResult": "质控结果-22",
        "planTime": "8月5日"
      },
      {
        "__id": "sample-bi-react::src/views/radiologyQCDashboard#2",
        "planedCount": "615",
        "finishCount": "742",
        "firstCheckPassRate": "初检合格率-16",
        "finishedOnTimeRate": "5月8日",
        "reCheckPassRate": "复检合格率-83",
        "totalFinishRate": "173",
        "assetName": "示例用户 C",
        "clinicalDeptName": "示例用户 B",
        "woType": "工单类型-99",
        "finishedDate": "3月6日",
        "zkResult": "质控结果-27",
        "planTime": "11月2日"
      },
      {
        "__id": "sample-bi-react::src/views/radiologyQCDashboard#3",
        "planedCount": "822",
        "finishCount": "79",
        "firstCheckPassRate": "初检合格率-93",
        "finishedOnTimeRate": "4月5日",
        "reCheckPassRate": "复检合格率-16",
        "totalFinishRate": "868",
        "assetName": "示例用户 A",
        "clinicalDeptName": "示例用户 C",
        "woType": "工单类型-78",
        "finishedDate": "10月7日",
        "zkResult": "质控结果-80",
        "planTime": "6月7日"
      },
      {
        "__id": "sample-bi-react::src/views/radiologyQCDashboard#4",
        "planedCount": "261",
        "finishCount": "568",
        "firstCheckPassRate": "初检合格率-36",
        "finishedOnTimeRate": "11月10日",
        "reCheckPassRate": "复检合格率-83",
        "totalFinishRate": "635",
        "assetName": "示例用户 C",
        "clinicalDeptName": "示例用户 A",
        "woType": "工单类型-99",
        "finishedDate": "1月16日",
        "zkResult": "质控结果-87",
        "planTime": "5月20日"
      },
      {
        "__id": "sample-bi-react::src/views/radiologyQCDashboard#5",
        "planedCount": "468",
        "finishCount": "553",
        "firstCheckPassRate": "初检合格率-81",
        "finishedOnTimeRate": "10月23日",
        "reCheckPassRate": "复检合格率-90",
        "totalFinishRate": "378",
        "assetName": "示例用户 C",
        "clinicalDeptName": "示例用户 A",
        "woType": "工单类型-42",
        "finishedDate": "4月25日",
        "zkResult": "质控结果-10",
        "planTime": "4月25日"
      },
      {
        "__id": "sample-bi-react::src/views/radiologyQCDashboard#6",
        "planedCount": "227",
        "finishCount": "50",
        "firstCheckPassRate": "初检合格率-40",
        "finishedOnTimeRate": "1月28日",
        "reCheckPassRate": "复检合格率-39",
        "totalFinishRate": "673",
        "assetName": "示例用户 A",
        "clinicalDeptName": "示例用户 A",
        "woType": "工单类型-21",
        "finishedDate": "3月26日",
        "zkResult": "质控结果-13",
        "planTime": "11月26日"
      },
      {
        "__id": "sample-bi-react::src/views/radiologyQCDashboard#7",
        "planedCount": "410",
        "finishCount": "363",
        "firstCheckPassRate": "初检合格率-89",
        "finishedOnTimeRate": "4月5日",
        "reCheckPassRate": "复检合格率-42",
        "totalFinishRate": "596",
        "assetName": "示例用户 B",
        "clinicalDeptName": "示例用户 A",
        "woType": "工单类型-94",
        "finishedDate": "2月7日",
        "zkResult": "质控结果-10",
        "planTime": "10月19日"
      }
    ],
    "profile": {
      "exports": [
        "default"
      ],
      "imports": [
        "react",
        "antd",
        "moment",
        "echarts-for-react"
      ],
      "elements": [
        "Layout",
        "Header",
        "ConfigProvider",
        "Content",
        "Spin",
        "Xscroll"
      ],
      "props": [
        "children"
      ],
      "state": [
        "currentState",
        "progress",
        "isPaused"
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
        "file": "src/views/radiologyQCDashboard/components/DataEchart.jsx",
        "lines": 457
      },
      {
        "file": "src/views/radiologyQCDashboard/index.less",
        "lines": 427
      },
      {
        "file": "src/views/radiologyQCDashboard/index.jsx",
        "lines": 410
      },
      {
        "file": "src/views/radiologyQCDashboard/components/index.less",
        "lines": 389
      },
      {
        "file": "src/views/radiologyQCDashboard/components/QCSystemCarousel.jsx",
        "lines": 350
      },
      {
        "file": "src/views/radiologyQCDashboard/components/ResizeFontSize.jsx",
        "lines": 62
      },
      {
        "file": "src/views/radiologyQCDashboard/components/xautoscroll/index.jsx",
        "lines": 37
      },
      {
        "file": "src/views/radiologyQCDashboard/components/Rate.jsx",
        "lines": 34
      },
      {
        "file": "src/views/radiologyQCDashboard/components/ScrollLegend.jsx",
        "lines": 19
      },
      {
        "file": "src/views/radiologyQCDashboard/components/xautoscroll/index.less",
        "lines": 18
      }
    ],
    "confidence": 0.13
  },
  {
    "key": "sample-bi-react::src/views/survey",
    "label": "Survey",
    "name": "src/views/survey",
    "page": {
      "path": "/survey",
      "rawPath": "/survey",
      "name": "Survey",
      "kind": "other",
      "dir": "src/views/survey",
      "from": "route",
      "content": {
        "labels": [],
        "stateKeys": [],
        "actions": [],
        "enums": [],
        "actionFns": [],
        "components": [
          {
            "name": "SendDashboard",
            "from": "./SendDashboard"
          },
          {
            "name": "ResultDashboard",
            "from": "./resultDashboard"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "survey",
        "label": "survey",
        "dir": "src/views/survey",
        "type": "功能目录",
        "file": "src/views/survey/index.jsx",
        "lines": 177,
        "fileCount": 6,
        "empty": "",
        "pattern": "dashboard",
        "patternLabel": "仪表盘",
        "confidence": 0.35,
        "columnCount": 26,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "default"
          ],
          "imports": [
            "react",
            "antd",
            "moment",
            "axios"
          ],
          "elements": [
            "GroupItem",
            "RowItem"
          ],
          "props": [
            "location"
          ],
          "state": [
            "data",
            "loading",
            "dateLoading",
            "downloadLoading",
            "date"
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
              "file": "src/views/survey/config.js",
              "lines": 1698
            },
            {
              "file": "src/views/survey/index.jsx",
              "lines": 177
            },
            {
              "file": "src/views/survey/SendDashboard.jsx",
              "lines": 116
            },
            {
              "file": "src/views/survey/index.less",
              "lines": 109
            },
            {
              "file": "src/views/survey/resultDashboard.jsx",
              "lines": 82
            },
            {
              "file": "src/views/survey/groupItem.jsx",
              "lines": 52
            },
            {
              "file": "src/views/survey/RowItem.jsx",
              "lines": 29
            }
          ]
        }
      }
    ],
    "pattern": "dashboard",
    "patternLabel": "仪表盘",
    "columns": [
      {
        "key": "pushSum",
        "label": "总发送数"
      },
      {
        "key": "success",
        "label": "总发送成功数"
      },
      {
        "key": "failure",
        "label": "总发送失败数"
      },
      {
        "key": "forwarded",
        "label": "推送FE转发数"
      },
      {
        "key": "successPercent",
        "label": "总发送成功率"
      },
      {
        "key": "failurePercent",
        "label": "总发送失败率"
      },
      {
        "key": "forwardedPercent",
        "label": "推送FE转发率"
      },
      {
        "key": "submitSum",
        "label": "总问卷提交数"
      }
    ],
    "fields": [
      {
        "key": "pushSum",
        "label": "总发送数",
        "type": "input"
      },
      {
        "key": "success",
        "label": "总发送成功数",
        "type": "input"
      },
      {
        "key": "failure",
        "label": "总发送失败数",
        "type": "input"
      },
      {
        "key": "forwarded",
        "label": "推送FE转发数",
        "type": "input"
      },
      {
        "key": "successPercent",
        "label": "总发送成功率",
        "type": "input"
      },
      {
        "key": "failurePercent",
        "label": "总发送失败率",
        "type": "input"
      },
      {
        "key": "forwardedPercent",
        "label": "推送FE转发率",
        "type": "input"
      },
      {
        "key": "submitSum",
        "label": "总问卷提交数",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "pushSum",
        "label": "总发送数",
        "type": "input"
      },
      {
        "key": "success",
        "label": "总发送成功数",
        "type": "input"
      },
      {
        "key": "failure",
        "label": "总发送失败数",
        "type": "input"
      },
      {
        "key": "forwarded",
        "label": "推送FE转发数",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "sample-bi-react::src/views/survey#0",
        "pushSum": "总发送数-44",
        "success": "总发送成功数-46",
        "failure": "总发送失败数-31",
        "forwarded": "推送FE转发数-23",
        "successPercent": "总发送成功率-39",
        "failurePercent": "总发送失败率-58",
        "forwardedPercent": "推送FE转发率-14",
        "submitSum": "总问卷提交数-62",
        "forwardedSubmit": "推送FE转发后提交数-23",
        "invalidSum": "总作废数-51",
        "forwardedInvalid": "推送FE转发后作废数-68",
        "submitSumPercent": "总提交率-79",
        "forwardedSubmitPercent": "推送FE转发后提交率-64",
        "invalidSumPercent": "总作废率-60",
        "forwardedInvalidPercent": "推送FE转发后作废率-45",
        "closedSum": "关单应发送问卷总数-38",
        "pmSum": "PM问卷总发送数-15",
        "crSum": "CR问卷总发送数-85",
        "pmSuccessSum": "PM问卷发送成功数-70",
        "crSuccessSum": "CR问卷发送成功数-20",
        "pmInvalidSum": "PM问卷作废数-98",
        "crInvalidSum": "CR问卷作废数-52",
        "pushSumPercent": "关单已发送问卷覆盖率-67",
        "pmSumPercent": "PM问卷发送占比-82",
        "crSumPercent": "CR问卷发送占比-14",
        "pmSuccessSumPercent": "PM问卷发成功率-51"
      },
      {
        "__id": "sample-bi-react::src/views/survey#1",
        "pushSum": "总发送数-47",
        "success": "总发送成功数-75",
        "failure": "总发送失败数-44",
        "forwarded": "推送FE转发数-64",
        "successPercent": "总发送成功率-14",
        "failurePercent": "总发送失败率-41",
        "forwardedPercent": "推送FE转发率-45",
        "submitSum": "总问卷提交数-17",
        "forwardedSubmit": "推送FE转发后提交数-48",
        "invalidSum": "总作废数-56",
        "forwardedInvalid": "推送FE转发后作废数-41",
        "submitSumPercent": "总提交率-28",
        "forwardedSubmitPercent": "推送FE转发后提交率-29",
        "invalidSumPercent": "总作废率-97",
        "forwardedInvalidPercent": "推送FE转发后作废率-72",
        "closedSum": "关单应发送问卷总数-71",
        "pmSum": "PM问卷总发送数-84",
        "crSum": "CR问卷总发送数-74",
        "pmSuccessSum": "PM问卷发送成功数-19",
        "crSuccessSum": "CR问卷发送成功数-83",
        "pmInvalidSum": "PM问卷作废数-73",
        "crInvalidSum": "CR问卷作废数-89",
        "pushSumPercent": "关单已发送问卷覆盖率-36",
        "pmSumPercent": "PM问卷发送占比-69",
        "crSumPercent": "CR问卷发送占比-21",
        "pmSuccessSumPercent": "PM问卷发成功率-68"
      },
      {
        "__id": "sample-bi-react::src/views/survey#2",
        "pushSum": "总发送数-30",
        "success": "总发送成功数-46",
        "failure": "总发送失败数-63",
        "forwarded": "推送FE转发数-15",
        "successPercent": "总发送成功率-23",
        "failurePercent": "总发送失败率-30",
        "forwardedPercent": "推送FE转发率-52",
        "submitSum": "总问卷提交数-88",
        "forwardedSubmit": "推送FE转发后提交数-71",
        "invalidSum": "总作废数-51",
        "forwardedInvalid": "推送FE转发后作废数-42",
        "submitSumPercent": "总提交率-33",
        "forwardedSubmitPercent": "推送FE转发后提交率-66",
        "invalidSumPercent": "总作废率-66",
        "forwardedInvalidPercent": "推送FE转发后作废率-45",
        "closedSum": "关单应发送问卷总数-96",
        "pmSum": "PM问卷总发送数-89",
        "crSum": "CR问卷总发送数-77",
        "pmSuccessSum": "PM问卷发送成功数-72",
        "crSuccessSum": "CR问卷发送成功数-38",
        "pmInvalidSum": "PM问卷作废数-84",
        "crInvalidSum": "CR问卷作废数-30",
        "pushSumPercent": "关单已发送问卷覆盖率-25",
        "pmSumPercent": "PM问卷发送占比-90",
        "crSumPercent": "CR问卷发送占比-78",
        "pmSuccessSumPercent": "PM问卷发成功率-59"
      },
      {
        "__id": "sample-bi-react::src/views/survey#3",
        "pushSum": "总发送数-71",
        "success": "总发送成功数-27",
        "failure": "总发送失败数-76",
        "forwarded": "推送FE转发数-90",
        "successPercent": "总发送成功率-82",
        "failurePercent": "总发送失败率-17",
        "forwardedPercent": "推送FE转发率-61",
        "submitSum": "总问卷提交数-83",
        "forwardedSubmit": "推送FE转发后提交数-96",
        "invalidSum": "总作废数-68",
        "forwardedInvalid": "推送FE转发后作废数-95",
        "submitSumPercent": "总提交率-74",
        "forwardedSubmitPercent": "推送FE转发后提交率-19",
        "invalidSumPercent": "总作废率-67",
        "forwardedInvalidPercent": "推送FE转发后作废率-40",
        "closedSum": "关单应发送问卷总数-31",
        "pmSum": "PM问卷总发送数-58",
        "crSum": "CR问卷总发送数-22",
        "pmSuccessSum": "PM问卷发送成功数-55",
        "crSuccessSum": "CR问卷发送成功数-43",
        "pmInvalidSum": "PM问卷作废数-83",
        "crInvalidSum": "CR问卷作废数-47",
        "pushSumPercent": "关单已发送问卷覆盖率-32",
        "pmSumPercent": "PM问卷发送占比-85",
        "crSumPercent": "CR问卷发送占比-73",
        "pmSuccessSumPercent": "PM问卷发成功率-68"
      },
      {
        "__id": "sample-bi-react::src/views/survey#4",
        "pushSum": "总发送数-72",
        "success": "总发送成功数-16",
        "failure": "总发送失败数-17",
        "forwarded": "推送FE转发数-87",
        "successPercent": "总发送成功率-41",
        "failurePercent": "总发送失败率-24",
        "forwardedPercent": "推送FE转发率-26",
        "submitSum": "总问卷提交数-34",
        "forwardedSubmit": "推送FE转发后提交数-49",
        "invalidSum": "总作废数-85",
        "forwardedInvalid": "推送FE转发后作废数-96",
        "submitSumPercent": "总提交率-53",
        "forwardedSubmitPercent": "推送FE转发后提交率-72",
        "invalidSumPercent": "总作废率-84",
        "forwardedInvalidPercent": "推送FE转发后作废率-51",
        "closedSum": "关单应发送问卷总数-16",
        "pmSum": "PM问卷总发送数-99",
        "crSum": "CR问卷总发送数-89",
        "pmSuccessSum": "PM问卷发送成功数-22",
        "crSuccessSum": "CR问卷发送成功数-74",
        "pmInvalidSum": "PM问卷作废数-34",
        "crInvalidSum": "CR问卷作废数-68",
        "pushSumPercent": "关单已发送问卷覆盖率-69",
        "pmSumPercent": "PM问卷发送占比-98",
        "crSumPercent": "CR问卷发送占比-86",
        "pmSuccessSumPercent": "PM问卷发成功率-75"
      },
      {
        "__id": "sample-bi-react::src/views/survey#5",
        "pushSum": "总发送数-19",
        "success": "总发送成功数-43",
        "failure": "总发送失败数-22",
        "forwarded": "推送FE转发数-22",
        "successPercent": "总发送成功率-38",
        "failurePercent": "总发送失败率-89",
        "forwardedPercent": "推送FE转发率-43",
        "submitSum": "总问卷提交数-45",
        "forwardedSubmit": "推送FE转发后提交数-28",
        "invalidSum": "总作废数-84",
        "forwardedInvalid": "推送FE转发后作废数-25",
        "submitSumPercent": "总提交率-58",
        "forwardedSubmitPercent": "推送FE转发后提交率-45",
        "invalidSumPercent": "总作废率-73",
        "forwardedInvalidPercent": "推送FE转发后作废率-94",
        "closedSum": "关单应发送问卷总数-15",
        "pmSum": "PM问卷总发送数-54",
        "crSum": "CR问卷总发送数-34",
        "pmSuccessSum": "PM问卷发送成功数-51",
        "crSuccessSum": "CR问卷发送成功数-65",
        "pmInvalidSum": "PM问卷作废数-65",
        "crInvalidSum": "CR问卷作废数-39",
        "pushSumPercent": "关单已发送问卷覆盖率-88",
        "pmSumPercent": "PM问卷发送占比-85",
        "crSumPercent": "CR问卷发送占比-11",
        "pmSuccessSumPercent": "PM问卷发成功率-14"
      },
      {
        "__id": "sample-bi-react::src/views/survey#6",
        "pushSum": "总发送数-22",
        "success": "总发送成功数-24",
        "failure": "总发送失败数-19",
        "forwarded": "推送FE转发数-55",
        "successPercent": "总发送成功率-71",
        "failurePercent": "总发送失败率-26",
        "forwardedPercent": "推送FE转发率-28",
        "submitSum": "总问卷提交数-60",
        "forwardedSubmit": "推送FE转发后提交数-67",
        "invalidSum": "总作废数-21",
        "forwardedInvalid": "推送FE转发后作废数-32",
        "submitSumPercent": "总提交率-97",
        "forwardedSubmitPercent": "推送FE转发后提交率-66",
        "invalidSumPercent": "总作废率-66",
        "forwardedInvalidPercent": "推送FE转发后作废率-59",
        "closedSum": "关单应发送问卷总数-16",
        "pmSum": "PM问卷总发送数-49",
        "crSum": "CR问卷总发送数-51",
        "pmSuccessSum": "PM问卷发送成功数-92",
        "crSuccessSum": "CR问卷发送成功数-52",
        "pmInvalidSum": "PM问卷作废数-56",
        "crInvalidSum": "CR问卷作废数-18",
        "pushSumPercent": "关单已发送问卷覆盖率-13",
        "pmSumPercent": "PM问卷发送占比-12",
        "crSumPercent": "CR问卷发送占比-82",
        "pmSuccessSumPercent": "PM问卷发成功率-39"
      },
      {
        "__id": "sample-bi-react::src/views/survey#7",
        "pushSum": "总发送数-93",
        "success": "总发送成功数-29",
        "failure": "总发送失败数-14",
        "forwarded": "推送FE转发数-56",
        "successPercent": "总发送成功率-78",
        "failurePercent": "总发送失败率-45",
        "forwardedPercent": "推送FE转发率-79",
        "submitSum": "总问卷提交数-77",
        "forwardedSubmit": "推送FE转发后提交数-58",
        "invalidSum": "总作废数-70",
        "forwardedInvalid": "推送FE转发后作废数-59",
        "submitSumPercent": "总提交率-64",
        "forwardedSubmitPercent": "推送FE转发后提交率-59",
        "invalidSumPercent": "总作废率-25",
        "forwardedInvalidPercent": "推送FE转发后作废率-86",
        "closedSum": "关单应发送问卷总数-71",
        "pmSum": "PM问卷总发送数-86",
        "crSum": "CR问卷总发送数-80",
        "pmSuccessSum": "PM问卷发送成功数-99",
        "crSuccessSum": "CR问卷发送成功数-79",
        "pmInvalidSum": "PM问卷作废数-61",
        "crInvalidSum": "CR问卷作废数-47",
        "pushSumPercent": "关单已发送问卷覆盖率-58",
        "pmSumPercent": "PM问卷发送占比-69",
        "crSumPercent": "CR问卷发送占比-91",
        "pmSuccessSumPercent": "PM问卷发成功率-42"
      }
    ],
    "profile": {
      "exports": [
        "default"
      ],
      "imports": [
        "react",
        "antd",
        "moment",
        "axios"
      ],
      "elements": [
        "GroupItem",
        "RowItem"
      ],
      "props": [
        "location"
      ],
      "state": [
        "data",
        "loading",
        "dateLoading",
        "downloadLoading",
        "date"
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
        "file": "src/views/survey/config.js",
        "lines": 1698
      },
      {
        "file": "src/views/survey/index.jsx",
        "lines": 177
      },
      {
        "file": "src/views/survey/SendDashboard.jsx",
        "lines": 116
      },
      {
        "file": "src/views/survey/index.less",
        "lines": 109
      },
      {
        "file": "src/views/survey/resultDashboard.jsx",
        "lines": 82
      },
      {
        "file": "src/views/survey/groupItem.jsx",
        "lines": 52
      },
      {
        "file": "src/views/survey/RowItem.jsx",
        "lines": 29
      }
    ],
    "confidence": 0.35
  },
  {
    "key": "sample-bi-react::src/views/vender",
    "label": "venderLayout",
    "name": "src/views/vender",
    "page": {
      "path": "/vender",
      "rawPath": "/vender",
      "name": "venderLayout",
      "kind": "other",
      "dir": "src/views/vender",
      "from": "route",
      "content": null
    },
    "modules": [
      {
        "name": "vender",
        "label": "vender",
        "dir": "src/views/vender",
        "type": "功能目录",
        "file": "src/views/vender/certification/index.jsx",
        "lines": 1438,
        "fileCount": 7,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.95,
        "columnCount": 19,
        "fieldCount": 3,
        "profile": {
          "exports": [
            "venderContext",
            "VenderContextProvider"
          ],
          "imports": [
            "react",
            "antd",
            "@ant-design/icons",
            "@urls/axios",
            "moment"
          ],
          "elements": [
            "Descriptions",
            "EditOutlined",
            "Modal",
            "MyForm",
            "ButtonGroup"
          ],
          "props": [
            "history"
          ],
          "state": [
            "companyData",
            "editType",
            "editState",
            "formOption",
            "assetList",
            "page",
            "assetListTotal",
            "assetItem",
            "deptListData",
            "i8nData",
            "formConfig",
            "inviteModal",
            "userList",
            "purchaseList",
            "unPurchaseList",
            "showEdit",
            "purchaseListTotal",
            "itemData",
            "openDrawer",
            "contractList",
            "contractTotal",
            "model"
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
              "file": "src/views/vender/arrived/arrivalList.jsx",
              "lines": 1467
            },
            {
              "file": "src/views/vender/certification/index.jsx",
              "lines": 1438
            },
            {
              "file": "src/views/vender/contract/contractDetail.jsx",
              "lines": 1099
            },
            {
              "file": "src/views/vender/contract/contractConfig.jsx",
              "lines": 663
            },
            {
              "file": "src/views/vender/device/index.jsx",
              "lines": 477
            },
            {
              "file": "src/views/vender/index.jsx",
              "lines": 355
            },
            {
              "file": "src/views/vender/userManage/index.jsx",
              "lines": 350
            },
            {
              "file": "src/views/vender/tenderManagement/index.jsx",
              "lines": 349
            },
            {
              "file": "src/views/vender/Login.jsx",
              "lines": 323
            },
            {
              "file": "src/views/vender/arrived/arrivalItemsDetail.jsx",
              "lines": 234
            },
            {
              "file": "src/views/vender/common/Header.jsx",
              "lines": 195
            },
            {
              "file": "src/views/vender/menu.js",
              "lines": 187
            },
            {
              "file": "src/views/vender/contract/index.jsx",
              "lines": 163
            },
            {
              "file": "src/views/vender/arrived/arrivalItemsList.jsx",
              "lines": 157
            },
            {
              "file": "src/views/vender/contract/detail.less",
              "lines": 111
            },
            {
              "file": "src/views/vender/arrived/index.less",
              "lines": 110
            },
            {
              "file": "src/views/vender/certification/index.less",
              "lines": 101
            },
            {
              "file": "src/views/vender/common/Layout.jsx",
              "lines": 100
            },
            {
              "file": "src/views/vender/index.less",
              "lines": 60
            },
            {
              "file": "src/views/vender/context/index.jsx",
              "lines": 50
            },
            {
              "file": "src/views/vender/login.less",
              "lines": 44
            },
            {
              "file": "src/views/vender/tenderManagement/index.less",
              "lines": 43
            },
            {
              "file": "src/views/vender/common/venderLayout.less",
              "lines": 41
            },
            {
              "file": "src/views/vender/common/common.less",
              "lines": 39
            },
            {
              "file": "src/views/vender/userManage/index.less",
              "lines": 39
            },
            {
              "file": "src/views/vender/device/index.less",
              "lines": 36
            },
            {
              "file": "src/views/vender/contract/index.less",
              "lines": 19
            }
          ]
        }
      }
    ],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "purchaseNum",
        "label": "采购单号"
      },
      {
        "key": "applicationAssetName",
        "label": "设备名称"
      },
      {
        "key": "purchaseQuantity",
        "label": "采购数量"
      },
      {
        "key": "totalPrice",
        "label": "采购金额"
      },
      {
        "key": "stepStatus",
        "label": "标的状态"
      },
      {
        "key": "lastModifiedDate",
        "label": "状态更新日期"
      },
      {
        "key": "createdDate",
        "label": "上传时间"
      },
      {
        "key": "objectType",
        "label": "文档类型"
      }
    ],
    "fields": [
      {
        "key": "f_2",
        "label": "法人信息",
        "type": "input"
      },
      {
        "key": "f_3",
        "label": "公司所在地",
        "type": "input"
      },
      {
        "key": "f_4",
        "label": "当前登录人",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "f_2",
        "label": "法人信息",
        "type": "input"
      },
      {
        "key": "f_3",
        "label": "公司所在地",
        "type": "input"
      },
      {
        "key": "f_4",
        "label": "当前登录人",
        "type": "input"
      }
    ],
    "actions": [
      {
        "label": "复制链接"
      }
    ],
    "options": [],
    "metrics": [
      {
        "label": "正常"
      },
      {
        "label": "停机"
      },
      {
        "label": "限制功能使用"
      },
      {
        "label": "待报废"
      },
      {
        "label": "停用"
      }
    ],
    "rows": [
      {
        "__id": "sample-bi-react::src/views/vender#0",
        "purchaseNum": "343",
        "applicationAssetName": "示例用户 B",
        "purchaseQuantity": "276",
        "totalPrice": "43",
        "stepStatus": "待处理",
        "lastModifiedDate": "已离线",
        "createdDate": "3月18日",
        "objectType": "文档类型-32",
        "objectStorageId": "查看-40",
        "contractNum": "合同-7711",
        "bidName": "示例用户 B",
        "name": "示例用户 B",
        "status": "异常",
        "reportNum": "项目-6554",
        "contractType": "合同类型-97",
        "startDate": "11月22日",
        "endDate": "6月19日",
        "amount": "346",
        "edit": "操作-31"
      },
      {
        "__id": "sample-bi-react::src/views/vender#1",
        "purchaseNum": "194",
        "applicationAssetName": "示例用户 C",
        "purchaseQuantity": "795",
        "totalPrice": "880",
        "stepStatus": "正常",
        "lastModifiedDate": "异常",
        "createdDate": "12月17日",
        "objectType": "文档类型-17",
        "objectStorageId": "查看-27",
        "contractNum": "合同-7712",
        "bidName": "示例用户 C",
        "name": "示例用户 A",
        "status": "已离线",
        "reportNum": "项目-2207",
        "contractType": "合同类型-22",
        "startDate": "8月13日",
        "endDate": "5月20日",
        "amount": "841",
        "edit": "操作-16"
      },
      {
        "__id": "sample-bi-react::src/views/vender#2",
        "purchaseNum": "893",
        "applicationAssetName": "示例用户 B",
        "purchaseQuantity": "510",
        "totalPrice": "233",
        "stepStatus": "异常",
        "lastModifiedDate": "正常",
        "createdDate": "5月8日",
        "objectType": "文档类型-18",
        "objectStorageId": "查看-36",
        "contractNum": "合同-7055",
        "bidName": "示例用户 B",
        "name": "示例用户 A",
        "status": "待处理",
        "reportNum": "项目-9887",
        "contractType": "合同类型-43",
        "startDate": "9月24日",
        "endDate": "4月17日",
        "amount": "812",
        "edit": "操作-49"
      },
      {
        "__id": "sample-bi-react::src/views/vender#3",
        "purchaseNum": "376",
        "applicationAssetName": "示例用户 A",
        "purchaseQuantity": "809",
        "totalPrice": "634",
        "stepStatus": "已离线",
        "lastModifiedDate": "待处理",
        "createdDate": "2月19日",
        "objectType": "文档类型-17",
        "objectStorageId": "查看-89",
        "contractNum": "合同-7397",
        "bidName": "示例用户 A",
        "name": "示例用户 C",
        "status": "正常",
        "reportNum": "项目-3940",
        "contractType": "合同类型-52",
        "startDate": "10月27日",
        "endDate": "11月2日",
        "amount": "123",
        "edit": "操作-56"
      },
      {
        "__id": "sample-bi-react::src/views/vender#4",
        "purchaseNum": "403",
        "applicationAssetName": "示例用户 B",
        "purchaseQuantity": "280",
        "totalPrice": "283",
        "stepStatus": "待处理",
        "lastModifiedDate": "已离线",
        "createdDate": "11月26日",
        "objectType": "文档类型-68",
        "objectStorageId": "查看-34",
        "contractNum": "合同-1897",
        "bidName": "示例用户 A",
        "name": "示例用户 B",
        "status": "异常",
        "reportNum": "项目-7024",
        "contractType": "合同类型-61",
        "startDate": "7月10日",
        "endDate": "10月23日",
        "amount": "374",
        "edit": "操作-21"
      },
      {
        "__id": "sample-bi-react::src/views/vender#5",
        "purchaseNum": "918",
        "applicationAssetName": "示例用户 B",
        "purchaseQuantity": "291",
        "totalPrice": "260",
        "stepStatus": "正常",
        "lastModifiedDate": "异常",
        "createdDate": "4月13日",
        "objectType": "文档类型-61",
        "objectStorageId": "查看-73",
        "contractNum": "合同-6826",
        "bidName": "示例用户 C",
        "name": "示例用户 A",
        "status": "已离线",
        "reportNum": "项目-1007",
        "contractType": "合同类型-76",
        "startDate": "4月13日",
        "endDate": "5月28日",
        "amount": "61",
        "edit": "操作-92"
      },
      {
        "__id": "sample-bi-react::src/views/vender#6",
        "purchaseNum": "177",
        "applicationAssetName": "示例用户 C",
        "purchaseQuantity": "274",
        "totalPrice": "281",
        "stepStatus": "异常",
        "lastModifiedDate": "正常",
        "createdDate": "5月28日",
        "objectType": "文档类型-68",
        "objectStorageId": "查看-32",
        "contractNum": "合同-6544",
        "bidName": "示例用户 C",
        "name": "示例用户 A",
        "status": "待处理",
        "reportNum": "项目-1276",
        "contractType": "合同类型-19",
        "startDate": "1月16日",
        "endDate": "12月25日",
        "amount": "928",
        "edit": "操作-95"
      },
      {
        "__id": "sample-bi-react::src/views/vender#7",
        "purchaseNum": "576",
        "applicationAssetName": "示例用户 B",
        "purchaseQuantity": "677",
        "totalPrice": "130",
        "stepStatus": "已离线",
        "lastModifiedDate": "待处理",
        "createdDate": "10月3日",
        "objectType": "文档类型-59",
        "objectStorageId": "查看-41",
        "contractNum": "合同-7525",
        "bidName": "示例用户 A",
        "name": "示例用户 B",
        "status": "正常",
        "reportNum": "项目-9351",
        "contractType": "合同类型-14",
        "startDate": "2月3日",
        "endDate": "7月18日",
        "amount": "191",
        "edit": "操作-44"
      }
    ],
    "profile": {
      "exports": [
        "venderContext",
        "VenderContextProvider"
      ],
      "imports": [
        "react",
        "antd",
        "@ant-design/icons",
        "@urls/axios",
        "moment"
      ],
      "elements": [
        "Descriptions",
        "EditOutlined",
        "Modal",
        "MyForm",
        "ButtonGroup"
      ],
      "props": [
        "history"
      ],
      "state": [
        "companyData",
        "editType",
        "editState",
        "formOption",
        "assetList",
        "page",
        "assetListTotal",
        "assetItem",
        "deptListData",
        "i8nData",
        "formConfig",
        "inviteModal",
        "userList",
        "purchaseList",
        "unPurchaseList",
        "showEdit",
        "purchaseListTotal",
        "itemData",
        "openDrawer",
        "contractList",
        "contractTotal",
        "model"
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
        "file": "src/views/vender/arrived/arrivalList.jsx",
        "lines": 1467
      },
      {
        "file": "src/views/vender/certification/index.jsx",
        "lines": 1438
      },
      {
        "file": "src/views/vender/contract/contractDetail.jsx",
        "lines": 1099
      },
      {
        "file": "src/views/vender/contract/contractConfig.jsx",
        "lines": 663
      },
      {
        "file": "src/views/vender/device/index.jsx",
        "lines": 477
      },
      {
        "file": "src/views/vender/index.jsx",
        "lines": 355
      },
      {
        "file": "src/views/vender/userManage/index.jsx",
        "lines": 350
      },
      {
        "file": "src/views/vender/tenderManagement/index.jsx",
        "lines": 349
      },
      {
        "file": "src/views/vender/Login.jsx",
        "lines": 323
      },
      {
        "file": "src/views/vender/arrived/arrivalItemsDetail.jsx",
        "lines": 234
      },
      {
        "file": "src/views/vender/common/Header.jsx",
        "lines": 195
      },
      {
        "file": "src/views/vender/menu.js",
        "lines": 187
      },
      {
        "file": "src/views/vender/contract/index.jsx",
        "lines": 163
      },
      {
        "file": "src/views/vender/arrived/arrivalItemsList.jsx",
        "lines": 157
      },
      {
        "file": "src/views/vender/contract/detail.less",
        "lines": 111
      },
      {
        "file": "src/views/vender/arrived/index.less",
        "lines": 110
      },
      {
        "file": "src/views/vender/certification/index.less",
        "lines": 101
      },
      {
        "file": "src/views/vender/common/Layout.jsx",
        "lines": 100
      },
      {
        "file": "src/views/vender/index.less",
        "lines": 60
      },
      {
        "file": "src/views/vender/context/index.jsx",
        "lines": 50
      },
      {
        "file": "src/views/vender/login.less",
        "lines": 44
      },
      {
        "file": "src/views/vender/tenderManagement/index.less",
        "lines": 43
      },
      {
        "file": "src/views/vender/common/venderLayout.less",
        "lines": 41
      },
      {
        "file": "src/views/vender/common/common.less",
        "lines": 39
      },
      {
        "file": "src/views/vender/userManage/index.less",
        "lines": 39
      },
      {
        "file": "src/views/vender/device/index.less",
        "lines": 36
      },
      {
        "file": "src/views/vender/contract/index.less",
        "lines": 19
      }
    ],
    "confidence": 0.95
  },
  {
    "key": "sample-bi-react::src/views/zkb-home",
    "label": "ZKBHome",
    "name": "src/views/zkb-home",
    "page": {
      "path": "/zkb-home",
      "rawPath": "/zkb-home",
      "name": "ZKBHome",
      "kind": "home",
      "dir": "src/views/zkb-home",
      "from": "route",
      "content": null
    },
    "modules": [
      {
        "name": "zkb-home",
        "label": "zkb home",
        "dir": "src/views/zkb-home",
        "type": "功能目录",
        "file": "src/views/zkb-home/common/contractTab/ContractTab.jsx",
        "lines": 111,
        "fileCount": 7,
        "empty": "",
        "pattern": "dashboard",
        "patternLabel": "仪表盘",
        "confidence": 0.35,
        "columnCount": 16,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "echartsOpt",
            "default"
          ],
          "imports": [
            "react",
            "antd",
            "@urls/axios",
            "classnames",
            "echarts-for-react"
          ],
          "elements": [
            "Spin",
            "Layout",
            "Content",
            "Row",
            "Col",
            "UserInfo",
            "KpiEcharts",
            "ContractTab",
            "MendApr",
            "TotalApr",
            "ReactEcharts"
          ],
          "props": [],
          "state": [
            "useZkbData"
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
              "file": "src/views/zkb-home/echartsOpt.js",
              "lines": 164
            },
            {
              "file": "src/views/zkb-home/ZKBHome.jsx",
              "lines": 142
            },
            {
              "file": "src/views/zkb-home/common/contractTab/ContractTab.jsx",
              "lines": 111
            },
            {
              "file": "src/views/zkb-home/zkbHome.module.less",
              "lines": 85
            },
            {
              "file": "src/views/zkb-home/common/userInfo/userInfo.module.less",
              "lines": 66
            },
            {
              "file": "src/views/zkb-home/common/mendApr/MendApr.jsx",
              "lines": 65
            },
            {
              "file": "src/views/zkb-home/common/totalApr/TotalApr.jsx",
              "lines": 53
            },
            {
              "file": "src/views/zkb-home/common/userInfo/UserInfo.jsx",
              "lines": 52
            },
            {
              "file": "src/views/zkb-home/common/mendApr/MendApr.module.less",
              "lines": 28
            },
            {
              "file": "src/views/zkb-home/common/totalApr/TotalApr.module.less",
              "lines": 24
            },
            {
              "file": "src/views/zkb-home/common/kpiEcharts/KpiEcharts.jsx",
              "lines": 21
            },
            {
              "file": "src/views/zkb-home/common/contractTab/ContractTab.module.less",
              "lines": 16
            },
            {
              "file": "src/views/zkb-home/common/kpiEcharts/KpiEcharts.module.less",
              "lines": 16
            }
          ]
        }
      }
    ],
    "pattern": "dashboard",
    "patternLabel": "仪表盘",
    "columns": [
      {
        "key": "contractNo",
        "label": "合同号"
      },
      {
        "key": "region",
        "label": "区域"
      },
      {
        "key": "contractType",
        "label": "合同类型"
      },
      {
        "key": "ibNumber",
        "label": "IB数量"
      },
      {
        "key": "spareQuotaTotal",
        "label": "备件总额"
      },
      {
        "key": "spareQuota",
        "label": "备件剩余名额"
      },
      {
        "key": "probeQuotaTotal",
        "label": "探头总额"
      },
      {
        "key": "probeQuota",
        "label": "探头剩余名额"
      }
    ],
    "fields": [
      {
        "key": "contractNo",
        "label": "合同号",
        "type": "input"
      },
      {
        "key": "region",
        "label": "区域",
        "type": "input"
      },
      {
        "key": "contractType",
        "label": "合同类型",
        "type": "input"
      },
      {
        "key": "ibNumber",
        "label": "IB数量",
        "type": "input"
      },
      {
        "key": "spareQuotaTotal",
        "label": "备件总额",
        "type": "input"
      },
      {
        "key": "spareQuota",
        "label": "备件剩余名额",
        "type": "input"
      },
      {
        "key": "probeQuotaTotal",
        "label": "探头总额",
        "type": "input"
      },
      {
        "key": "probeQuota",
        "label": "探头剩余名额",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "contractNo",
        "label": "合同号",
        "type": "input"
      },
      {
        "key": "region",
        "label": "区域",
        "type": "input"
      },
      {
        "key": "contractType",
        "label": "合同类型",
        "type": "input"
      },
      {
        "key": "ibNumber",
        "label": "IB数量",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "sample-bi-react::src/views/zkb-home#0",
        "contractNo": "合同号-11",
        "region": "示例分中心",
        "contractType": "合同类型-82",
        "ibNumber": "13",
        "spareQuotaTotal": "860",
        "spareQuota": "备件剩余名额-85",
        "probeQuotaTotal": "335",
        "probeQuota": "探头剩余名额-22",
        "geArtificialSupportTimesTotal": "1月4日",
        "deviceName": "示例用户 C",
        "assetNo": "资产-4778",
        "warrantDate": "11月18日",
        "reporter": "报修人-53",
        "section": "示例中心",
        "status": "正常",
        "deviceType": "设备分类-28"
      },
      {
        "__id": "sample-bi-react::src/views/zkb-home#1",
        "contractNo": "合同号-68",
        "region": "示例中心",
        "contractType": "合同类型-43",
        "ibNumber": "630",
        "spareQuotaTotal": "801",
        "spareQuota": "备件剩余名额-48",
        "probeQuotaTotal": "126",
        "probeQuota": "探头剩余名额-73",
        "geArtificialSupportTimesTotal": "10月15日",
        "deviceName": "示例用户 C",
        "assetNo": "资产-4057",
        "warrantDate": "4月1日",
        "reporter": "报修人-42",
        "section": "示例区域中心",
        "status": "待处理",
        "deviceType": "设备分类-67"
      },
      {
        "__id": "sample-bi-react::src/views/zkb-home#2",
        "contractNo": "合同号-11",
        "region": "示例分中心",
        "contractType": "合同类型-14",
        "ibNumber": "979",
        "spareQuotaTotal": "902",
        "spareQuota": "备件剩余名额-13",
        "probeQuotaTotal": "933",
        "probeQuota": "探头剩余名额-42",
        "geArtificialSupportTimesTotal": "7月2日",
        "deviceName": "示例用户 A",
        "assetNo": "资产-5733",
        "warrantDate": "1月12日",
        "reporter": "报修人-43",
        "section": "示例中心",
        "status": "已离线",
        "deviceType": "设备分类-18"
      },
      {
        "__id": "sample-bi-react::src/views/zkb-home#3",
        "contractNo": "合同号-44",
        "region": "示例中心",
        "contractType": "合同类型-85",
        "ibNumber": "588",
        "spareQuotaTotal": "651",
        "spareQuota": "备件剩余名额-76",
        "probeQuotaTotal": "288",
        "probeQuota": "探头剩余名额-11",
        "geArtificialSupportTimesTotal": "12月13日",
        "deviceName": "示例用户 C",
        "assetNo": "资产-8113",
        "warrantDate": "2月27日",
        "reporter": "报修人-58",
        "section": "示例中心",
        "status": "异常",
        "deviceType": "设备分类-17"
      },
      {
        "__id": "sample-bi-react::src/views/zkb-home#4",
        "contractNo": "合同号-55",
        "region": "示例区域中心",
        "contractType": "合同类型-72",
        "ibNumber": "769",
        "spareQuotaTotal": "968",
        "spareQuota": "备件剩余名额-53",
        "probeQuotaTotal": "871",
        "probeQuota": "探头剩余名额-22",
        "geArtificialSupportTimesTotal": "9月20日",
        "deviceName": "示例用户 B",
        "assetNo": "资产-3314",
        "warrantDate": "7月14日",
        "reporter": "报修人-19",
        "section": "示例区域中心",
        "status": "正常",
        "deviceType": "设备分类-74"
      },
      {
        "__id": "sample-bi-react::src/views/zkb-home#5",
        "contractNo": "合同号-36",
        "region": "示例分中心",
        "contractType": "合同类型-99",
        "ibNumber": "714",
        "spareQuotaTotal": "249",
        "spareQuota": "备件剩余名额-40",
        "probeQuotaTotal": "386",
        "probeQuota": "探头剩余名额-57",
        "geArtificialSupportTimesTotal": "6月3日",
        "deviceName": "示例用户 C",
        "assetNo": "资产-8645",
        "warrantDate": "12月25日",
        "reporter": "报修人-90",
        "section": "示例中心",
        "status": "待处理",
        "deviceType": "设备分类-17"
      },
      {
        "__id": "sample-bi-react::src/views/zkb-home#6",
        "contractNo": "合同号-21",
        "region": "示例中心",
        "contractType": "合同类型-78",
        "ibNumber": "499",
        "spareQuotaTotal": "106",
        "spareQuota": "备件剩余名额-19",
        "probeQuotaTotal": "709",
        "probeQuota": "探头剩余名额-42",
        "geArtificialSupportTimesTotal": "3月22日",
        "deviceName": "示例用户 C",
        "assetNo": "资产-5499",
        "warrantDate": "5月20日",
        "reporter": "报修人-59",
        "section": "示例分中心",
        "status": "已离线",
        "deviceType": "设备分类-58"
      },
      {
        "__id": "sample-bi-react::src/views/zkb-home#7",
        "contractNo": "合同号-80",
        "region": "示例中心",
        "contractType": "合同类型-27",
        "ibNumber": "412",
        "spareQuotaTotal": "747",
        "spareQuota": "备件剩余名额-60",
        "probeQuotaTotal": "880",
        "probeQuota": "探头剩余名额-93",
        "geArtificialSupportTimesTotal": "4月25日",
        "deviceName": "示例用户 C",
        "assetNo": "资产-8154",
        "warrantDate": "10月19日",
        "reporter": "报修人-70",
        "section": "示例中心",
        "status": "异常",
        "deviceType": "设备分类-21"
      }
    ],
    "profile": {
      "exports": [
        "echartsOpt",
        "default"
      ],
      "imports": [
        "react",
        "antd",
        "@urls/axios",
        "classnames",
        "echarts-for-react"
      ],
      "elements": [
        "Spin",
        "Layout",
        "Content",
        "Row",
        "Col",
        "UserInfo",
        "KpiEcharts",
        "ContractTab",
        "MendApr",
        "TotalApr",
        "ReactEcharts"
      ],
      "props": [],
      "state": [
        "useZkbData"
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
        "file": "src/views/zkb-home/echartsOpt.js",
        "lines": 164
      },
      {
        "file": "src/views/zkb-home/ZKBHome.jsx",
        "lines": 142
      },
      {
        "file": "src/views/zkb-home/common/contractTab/ContractTab.jsx",
        "lines": 111
      },
      {
        "file": "src/views/zkb-home/zkbHome.module.less",
        "lines": 85
      },
      {
        "file": "src/views/zkb-home/common/userInfo/userInfo.module.less",
        "lines": 66
      },
      {
        "file": "src/views/zkb-home/common/mendApr/MendApr.jsx",
        "lines": 65
      },
      {
        "file": "src/views/zkb-home/common/totalApr/TotalApr.jsx",
        "lines": 53
      },
      {
        "file": "src/views/zkb-home/common/userInfo/UserInfo.jsx",
        "lines": 52
      },
      {
        "file": "src/views/zkb-home/common/mendApr/MendApr.module.less",
        "lines": 28
      },
      {
        "file": "src/views/zkb-home/common/totalApr/TotalApr.module.less",
        "lines": 24
      },
      {
        "file": "src/views/zkb-home/common/kpiEcharts/KpiEcharts.jsx",
        "lines": 21
      },
      {
        "file": "src/views/zkb-home/common/contractTab/ContractTab.module.less",
        "lines": 16
      },
      {
        "file": "src/views/zkb-home/common/kpiEcharts/KpiEcharts.module.less",
        "lines": 16
      }
    ],
    "confidence": 0.35
  },
  {
    "key": "sample-bi-react::src/views/qc-calendar",
    "label": "QcCalendar",
    "name": "src/views/qc-calendar",
    "page": {
      "path": "/qc-calendar",
      "rawPath": "/qc-calendar",
      "name": "QcCalendar",
      "kind": "other",
      "dir": "src/views/qc-calendar",
      "from": "route",
      "content": null
    },
    "modules": [
      {
        "name": "qc-calendar",
        "label": "qc calendar",
        "dir": "src/views/qc-calendar",
        "type": "功能目录",
        "file": "src/views/qc-calendar/DataContainerColumns.js",
        "lines": 301,
        "fileCount": 7,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.55,
        "columnCount": 6,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "calendarContext",
            "AlertSvg",
            "WarningSvg",
            "filterOptions",
            "UrlParams"
          ],
          "imports": [
            "react",
            "antd",
            "xlsx-js-style",
            "moment",
            "@ant-design/icons"
          ],
          "elements": [
            "NoTask",
            "AlertSvg",
            "WarningSvg",
            "PassSvg",
            "PassNodelayNoteSvg",
            "PassDelayNoteSvg",
            "PassDelayNonoteSvg",
            "NoStartSvg",
            "WorkingSvg"
          ],
          "props": [],
          "state": [
            "currentDate",
            "today",
            "mode",
            "modalOpen",
            "tab",
            "filter",
            "startDate",
            "endDate",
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
              "file": "src/views/qc-calendar/DataContainer.jsx",
              "lines": 588
            },
            {
              "file": "src/views/qc-calendar/Calendar.css",
              "lines": 445
            },
            {
              "file": "src/views/qc-calendar/Calendar.jsx",
              "lines": 353
            },
            {
              "file": "src/views/qc-calendar/DayContentAll.jsx",
              "lines": 321
            },
            {
              "file": "src/views/qc-calendar/DataContainerColumns.js",
              "lines": 301
            },
            {
              "file": "src/views/qc-calendar/App.js",
              "lines": 294
            },
            {
              "file": "src/views/qc-calendar/ScrollDetailModal.jsx",
              "lines": 252
            },
            {
              "file": "src/views/qc-calendar/Filter.js",
              "lines": 227
            },
            {
              "file": "src/views/qc-calendar/DayContentAll.css",
              "lines": 178
            },
            {
              "file": "src/views/qc-calendar/CalendarHeader.jsx",
              "lines": 151
            },
            {
              "file": "src/views/qc-calendar/CalendarContainer.jsx",
              "lines": 149
            },
            {
              "file": "src/views/qc-calendar/CalendarHeader.css",
              "lines": 125
            },
            {
              "file": "src/views/qc-calendar/styles.css",
              "lines": 122
            },
            {
              "file": "src/views/qc-calendar/DataContainer.css",
              "lines": 113
            },
            {
              "file": "src/views/qc-calendar/MonthContentAll.css",
              "lines": 88
            },
            {
              "file": "src/views/qc-calendar/MonthContentAll.jsx",
              "lines": 81
            },
            {
              "file": "src/views/qc-calendar/ScrollDetailModal.css",
              "lines": 76
            }
          ]
        }
      }
    ],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "col_1",
        "label": "全部"
      },
      {
        "key": "col_2",
        "label": "{totalFinished}"
      },
      {
        "key": "col_3",
        "label": "{totalPlan}"
      },
      {
        "key": "col_4",
        "label": "配置名称"
      },
      {
        "key": "col_5",
        "label": "班次"
      },
      {
        "key": "col_6",
        "label": "工单状态"
      }
    ],
    "fields": [
      {
        "key": "col_1",
        "label": "全部",
        "type": "input"
      },
      {
        "key": "col_2",
        "label": "{totalFinished}",
        "type": "input"
      },
      {
        "key": "col_3",
        "label": "{totalPlan}",
        "type": "input"
      },
      {
        "key": "col_4",
        "label": "配置名称",
        "type": "input"
      },
      {
        "key": "col_5",
        "label": "班次",
        "type": "input"
      },
      {
        "key": "col_6",
        "label": "工单状态",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "col_1",
        "label": "全部",
        "type": "input"
      },
      {
        "key": "col_2",
        "label": "{totalFinished}",
        "type": "input"
      },
      {
        "key": "col_3",
        "label": "{totalPlan}",
        "type": "input"
      },
      {
        "key": "col_4",
        "label": "配置名称",
        "type": "input"
      }
    ],
    "actions": [
      {
        "label": "×"
      }
    ],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "sample-bi-react::src/views/qc-calendar#0",
        "col_1": "全部-10",
        "col_2": "252",
        "col_3": "233",
        "col_4": "配置名称-95",
        "col_5": "班次-96",
        "col_6": "异常"
      },
      {
        "__id": "sample-bi-react::src/views/qc-calendar#1",
        "col_1": "全部-23",
        "col_2": "137",
        "col_3": "156",
        "col_4": "配置名称-28",
        "col_5": "班次-27",
        "col_6": "正常"
      },
      {
        "__id": "sample-bi-react::src/views/qc-calendar#2",
        "col_1": "全部-20",
        "col_2": "178",
        "col_3": "159",
        "col_4": "配置名称-15",
        "col_5": "班次-16",
        "col_6": "待处理"
      },
      {
        "__id": "sample-bi-react::src/views/qc-calendar#3",
        "col_1": "全部-87",
        "col_2": "247",
        "col_3": "266",
        "col_4": "配置名称-92",
        "col_5": "班次-91",
        "col_6": "已离线"
      },
      {
        "__id": "sample-bi-react::src/views/qc-calendar#4",
        "col_1": "全部-50",
        "col_2": "692",
        "col_3": "673",
        "col_4": "配置名称-53",
        "col_5": "班次-54",
        "col_6": "异常"
      },
      {
        "__id": "sample-bi-react::src/views/qc-calendar#5",
        "col_1": "全部-29",
        "col_2": "373",
        "col_3": "392",
        "col_4": "配置名称-26",
        "col_5": "班次-25",
        "col_6": "正常"
      },
      {
        "__id": "sample-bi-react::src/views/qc-calendar#6",
        "col_1": "全部-30",
        "col_2": "718",
        "col_3": "699",
        "col_4": "配置名称-33",
        "col_5": "班次-34",
        "col_6": "待处理"
      },
      {
        "__id": "sample-bi-react::src/views/qc-calendar#7",
        "col_1": "全部-55",
        "col_2": "335",
        "col_3": "354",
        "col_4": "配置名称-52",
        "col_5": "班次-51",
        "col_6": "已离线"
      }
    ],
    "profile": {
      "exports": [
        "calendarContext",
        "AlertSvg",
        "WarningSvg",
        "filterOptions",
        "UrlParams"
      ],
      "imports": [
        "react",
        "antd",
        "xlsx-js-style",
        "moment",
        "@ant-design/icons"
      ],
      "elements": [
        "NoTask",
        "AlertSvg",
        "WarningSvg",
        "PassSvg",
        "PassNodelayNoteSvg",
        "PassDelayNoteSvg",
        "PassDelayNonoteSvg",
        "NoStartSvg",
        "WorkingSvg"
      ],
      "props": [],
      "state": [
        "currentDate",
        "today",
        "mode",
        "modalOpen",
        "tab",
        "filter",
        "startDate",
        "endDate",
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
      "assets": []
    },
    "files": [
      {
        "file": "src/views/qc-calendar/DataContainer.jsx",
        "lines": 588
      },
      {
        "file": "src/views/qc-calendar/Calendar.css",
        "lines": 445
      },
      {
        "file": "src/views/qc-calendar/Calendar.jsx",
        "lines": 353
      },
      {
        "file": "src/views/qc-calendar/DayContentAll.jsx",
        "lines": 321
      },
      {
        "file": "src/views/qc-calendar/DataContainerColumns.js",
        "lines": 301
      },
      {
        "file": "src/views/qc-calendar/App.js",
        "lines": 294
      },
      {
        "file": "src/views/qc-calendar/ScrollDetailModal.jsx",
        "lines": 252
      },
      {
        "file": "src/views/qc-calendar/Filter.js",
        "lines": 227
      },
      {
        "file": "src/views/qc-calendar/DayContentAll.css",
        "lines": 178
      },
      {
        "file": "src/views/qc-calendar/CalendarHeader.jsx",
        "lines": 151
      },
      {
        "file": "src/views/qc-calendar/CalendarContainer.jsx",
        "lines": 149
      },
      {
        "file": "src/views/qc-calendar/CalendarHeader.css",
        "lines": 125
      },
      {
        "file": "src/views/qc-calendar/styles.css",
        "lines": 122
      },
      {
        "file": "src/views/qc-calendar/DataContainer.css",
        "lines": 113
      },
      {
        "file": "src/views/qc-calendar/MonthContentAll.css",
        "lines": 88
      },
      {
        "file": "src/views/qc-calendar/MonthContentAll.jsx",
        "lines": 81
      },
      {
        "file": "src/views/qc-calendar/ScrollDetailModal.css",
        "lines": 76
      }
    ],
    "confidence": 0.55
  },
  {
    "key": "sample-bi-react::src/views/home",
    "label": "Home",
    "name": "src/views/home",
    "page": {
      "path": "/asset-overview",
      "rawPath": "/asset-overview",
      "name": "Home",
      "kind": "home",
      "dir": "src/views/home",
      "from": "route",
      "content": {
        "labels": [],
        "stateKeys": [],
        "actions": [],
        "enums": [
          "format"
        ],
        "actionFns": [],
        "components": []
      }
    },
    "modules": [
      {
        "name": "home",
        "label": "首页 / 工作台",
        "dir": "src/views/home",
        "type": "功能目录",
        "file": "src/views/home/constants.js",
        "lines": 663,
        "fileCount": 4,
        "empty": "",
        "pattern": "dashboard",
        "patternLabel": "仪表盘",
        "confidence": 0.35,
        "columnCount": 4,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "format",
            "menuList",
            "deviceColumns"
          ],
          "imports": [
            "react",
            "classnames",
            "antd",
            "echarts-for-react",
            "@components/Hooks",
            "@urls/axios",
            "@urls/utils",
            "@ant-design/icons",
            "moment"
          ],
          "elements": [
            "TreeNode"
          ],
          "props": [],
          "state": [
            "assetData",
            "hospitalData",
            "showSpin",
            "assetGroup",
            "assetGroupSecondary",
            "startDate",
            "endDate",
            "startInstallDate",
            "endInstallDate",
            "treeData",
            "clinicalDeptUID",
            "siteUID",
            "hospitalUID",
            "showExit",
            "assetGroupOne",
            "assetGroupTwo",
            "deviceInfo"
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
              "file": "src/views/home/constants.js",
              "lines": 663
            },
            {
              "file": "src/views/home/Home.jsx",
              "lines": 566
            },
            {
              "file": "src/views/home/selectList/SelectList.jsx",
              "lines": 311
            },
            {
              "file": "src/views/home/cards/Cards.jsx",
              "lines": 233
            },
            {
              "file": "src/views/home/Home.module.less",
              "lines": 213
            },
            {
              "file": "src/views/home/cards/Cards.module.less",
              "lines": 88
            },
            {
              "file": "src/views/home/selectList/SelectList.module.less",
              "lines": 45
            }
          ]
        }
      }
    ],
    "pattern": "dashboard",
    "patternLabel": "仪表盘",
    "columns": [
      {
        "key": "index",
        "label": "放射放疗及核医学设备"
      },
      {
        "key": "assetName",
        "label": "设备名称"
      },
      {
        "key": "departNum",
        "label": "设备编号"
      },
      {
        "key": "locationName",
        "label": "安装位置"
      }
    ],
    "fields": [
      {
        "key": "index",
        "label": "放射放疗及核医学设备",
        "type": "input"
      },
      {
        "key": "assetName",
        "label": "设备名称",
        "type": "input"
      },
      {
        "key": "departNum",
        "label": "设备编号",
        "type": "input"
      },
      {
        "key": "locationName",
        "label": "安装位置",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "index",
        "label": "放射放疗及核医学设备",
        "type": "input"
      },
      {
        "key": "assetName",
        "label": "设备名称",
        "type": "input"
      },
      {
        "key": "departNum",
        "label": "设备编号",
        "type": "input"
      },
      {
        "key": "locationName",
        "label": "安装位置",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "sample-bi-react::src/views/home#0",
        "index": "放射放疗及核医学设备-30",
        "assetName": "示例用户 B",
        "departNum": "设备-5538",
        "locationName": "示例用户 C"
      },
      {
        "__id": "sample-bi-react::src/views/home#1",
        "index": "放射放疗及核医学设备-85",
        "assetName": "示例用户 B",
        "departNum": "设备-6095",
        "locationName": "示例用户 C"
      },
      {
        "__id": "sample-bi-react::src/views/home#2",
        "index": "放射放疗及核医学设备-98",
        "assetName": "示例用户 C",
        "departNum": "设备-4770",
        "locationName": "示例用户 A"
      },
      {
        "__id": "sample-bi-react::src/views/home#3",
        "index": "放射放疗及核医学设备-19",
        "assetName": "示例用户 B",
        "departNum": "设备-7345",
        "locationName": "示例用户 C"
      },
      {
        "__id": "sample-bi-react::src/views/home#4",
        "index": "放射放疗及核医学设备-44",
        "assetName": "示例用户 B",
        "departNum": "设备-7856",
        "locationName": "示例用户 C"
      },
      {
        "__id": "sample-bi-react::src/views/home#5",
        "index": "放射放疗及核医学设备-23",
        "assetName": "示例用户 C",
        "departNum": "设备-5076",
        "locationName": "示例用户 C"
      },
      {
        "__id": "sample-bi-react::src/views/home#6",
        "index": "放射放疗及核医学设备-56",
        "assetName": "示例用户 C",
        "departNum": "设备-6248",
        "locationName": "示例用户 A"
      },
      {
        "__id": "sample-bi-react::src/views/home#7",
        "index": "放射放疗及核医学设备-39",
        "assetName": "示例用户 C",
        "departNum": "设备-4306",
        "locationName": "示例用户 B"
      }
    ],
    "profile": {
      "exports": [
        "format",
        "menuList",
        "deviceColumns"
      ],
      "imports": [
        "react",
        "classnames",
        "antd",
        "echarts-for-react",
        "@components/Hooks",
        "@urls/axios",
        "@urls/utils",
        "@ant-design/icons",
        "moment"
      ],
      "elements": [
        "TreeNode"
      ],
      "props": [],
      "state": [
        "assetData",
        "hospitalData",
        "showSpin",
        "assetGroup",
        "assetGroupSecondary",
        "startDate",
        "endDate",
        "startInstallDate",
        "endInstallDate",
        "treeData",
        "clinicalDeptUID",
        "siteUID",
        "hospitalUID",
        "showExit",
        "assetGroupOne",
        "assetGroupTwo",
        "deviceInfo"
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
        "file": "src/views/home/constants.js",
        "lines": 663
      },
      {
        "file": "src/views/home/Home.jsx",
        "lines": 566
      },
      {
        "file": "src/views/home/selectList/SelectList.jsx",
        "lines": 311
      },
      {
        "file": "src/views/home/cards/Cards.jsx",
        "lines": 233
      },
      {
        "file": "src/views/home/Home.module.less",
        "lines": 213
      },
      {
        "file": "src/views/home/cards/Cards.module.less",
        "lines": 88
      },
      {
        "file": "src/views/home/selectList/SelectList.module.less",
        "lines": 45
      }
    ],
    "confidence": 0.35
  },
  {
    "key": "sample-bi-react::src/views/dispensing-center",
    "label": "DispensingCenter",
    "name": "src/views/dispensing-center",
    "page": {
      "path": "/dispensing-center",
      "rawPath": "/dispensing-center",
      "name": "DispensingCenter",
      "kind": "account",
      "dir": "src/views/dispensing-center",
      "from": "route",
      "content": null
    },
    "modules": [
      {
        "name": "dispensing-center",
        "label": "dispensing center",
        "dir": "src/views/dispensing-center",
        "type": "功能目录",
        "file": "src/views/dispensing-center/common/EquipmentBarOption.js",
        "lines": 111,
        "fileCount": 7,
        "empty": "",
        "pattern": "chart",
        "patternLabel": "图表看板",
        "confidence": 0.3,
        "columnCount": 0,
        "fieldCount": 2,
        "profile": {
          "exports": [],
          "imports": [
            "react",
            "antd",
            "moment",
            "@urls/axios",
            "reconnecting-websocket",
            "echarts-for-react",
            "classnames"
          ],
          "elements": [
            "Option",
            "DatePicker",
            "Period",
            "ReactEcharts"
          ],
          "props": [],
          "state": [
            "hospitalName",
            "hospitalDepartment",
            "deviceList",
            "randomNumber",
            "bigPicture",
            "doesBigPicShow",
            "isConnectModalVisible",
            "modalTitle",
            "wsState",
            "doorId",
            "returnTime",
            "updateTime",
            "version",
            "countdown",
            "direction",
            "equipment",
            "atime",
            "btime",
            "chartdate",
            "equipmentList",
            "time",
            "department",
            "chartsList",
            "departmentList"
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
              "file": "src/views/dispensing-center/EquipmentMonitoring.jsx",
              "lines": 716
            },
            {
              "file": "src/views/dispensing-center/common/EquipmentUsingState.jsx",
              "lines": 633
            },
            {
              "file": "src/views/dispensing-center/EquipmentMonitoring.less",
              "lines": 254
            },
            {
              "file": "src/views/dispensing-center/common/common.less",
              "lines": 212
            },
            {
              "file": "src/views/dispensing-center/images/DefaultAccountTile.png",
              "lines": 189
            },
            {
              "file": "src/views/dispensing-center/common/EquipmentBarcharts.js",
              "lines": 170
            },
            {
              "file": "src/views/dispensing-center/common/EquipmentUsingDetail.jsx",
              "lines": 150
            },
            {
              "file": "src/views/dispensing-center/common/DepartmentUsingDetail.jsx",
              "lines": 143
            },
            {
              "file": "src/views/dispensing-center/common/EquipmentBarOption.js",
              "lines": 111
            },
            {
              "file": "src/views/dispensing-center/common/websocket.js",
              "lines": 96
            },
            {
              "file": "src/views/dispensing-center/images/Dualchannel-close.svg",
              "lines": 96
            },
            {
              "file": "src/views/dispensing-center/images/Dualchannel-open.svg",
              "lines": 96
            },
            {
              "file": "src/views/dispensing-center/images/Dualchannel-stand by.svg",
              "lines": 96
            },
            {
              "file": "src/views/dispensing-center/images/pacemaker-close.svg",
              "lines": 76
            },
            {
              "file": "src/views/dispensing-center/images/pacemaker-open.svg",
              "lines": 76
            },
            {
              "file": "src/views/dispensing-center/images/pacemaker-stand by.svg",
              "lines": 76
            },
            {
              "file": "src/views/dispensing-center/common/OverviewSquare.jsx",
              "lines": 66
            },
            {
              "file": "src/views/dispensing-center/DispensingCenter.jsx",
              "lines": 63
            },
            {
              "file": "src/views/dispensing-center/images/Infusion-close.svg",
              "lines": 56
            },
            {
              "file": "src/views/dispensing-center/images/Infusion-open.svg",
              "lines": 56
            },
            {
              "file": "src/views/dispensing-center/images/Infusion-stand by.svg",
              "lines": 56
            },
            {
              "file": "src/views/dispensing-center/DispensingCenter.less",
              "lines": 46
            },
            {
              "file": "src/views/dispensing-center/common/Period.jsx",
              "lines": 40
            },
            {
              "file": "src/views/dispensing-center/images/Chemotherapy-close.svg",
              "lines": 40
            },
            {
              "file": "src/views/dispensing-center/images/Chemotherapy-open.svg",
              "lines": 40
            },
            {
              "file": "src/views/dispensing-center/images/Chemotherapystand by.svg",
              "lines": 40
            },
            {
              "file": "src/views/dispensing-center/images/img-export.js",
              "lines": 40
            },
            {
              "file": "src/views/dispensing-center/images/equipment-off.svg",
              "lines": 36
            },
            {
              "file": "src/views/dispensing-center/images/equipment-open.svg",
              "lines": 36
            },
            {
              "file": "src/views/dispensing-center/images/equipment-use.svg",
              "lines": 36
            },
            {
              "file": "src/views/dispensing-center/images/nodata_return.png",
              "lines": 35
            },
            {
              "file": "src/views/dispensing-center/images/Intestines-close.svg",
              "lines": 34
            },
            {
              "file": "src/views/dispensing-center/images/Intestines-open.svg",
              "lines": 34
            },
            {
              "file": "src/views/dispensing-center/images/Intestines-stand by.svg",
              "lines": 34
            },
            {
              "file": "src/views/dispensing-center/images/Monitor-close.svg",
              "lines": 34
            },
            {
              "file": "src/views/dispensing-center/images/Monitor-open.svg",
              "lines": 34
            },
            {
              "file": "src/views/dispensing-center/images/Monitor-stand by.svg",
              "lines": 34
            },
            {
              "file": "src/views/dispensing-center/images/thrombus-close.svg",
              "lines": 34
            },
            {
              "file": "src/views/dispensing-center/images/thrombus-open.svg",
              "lines": 34
            },
            {
              "file": "src/views/dispensing-center/images/thrombus-stand by.svg",
              "lines": 34
            }
          ]
        }
      }
    ],
    "pattern": "chart",
    "patternLabel": "图表看板",
    "columns": [],
    "fields": [
      {
        "key": "f_1",
        "label": "门id",
        "type": "input"
      },
      {
        "key": "f_3",
        "label": "借出",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "f_1",
        "label": "门id",
        "type": "input"
      },
      {
        "key": "f_3",
        "label": "借出",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [],
    "profile": {
      "exports": [],
      "imports": [
        "react",
        "antd",
        "moment",
        "@urls/axios",
        "reconnecting-websocket",
        "echarts-for-react",
        "classnames"
      ],
      "elements": [
        "Option",
        "DatePicker",
        "Period",
        "ReactEcharts"
      ],
      "props": [],
      "state": [
        "hospitalName",
        "hospitalDepartment",
        "deviceList",
        "randomNumber",
        "bigPicture",
        "doesBigPicShow",
        "isConnectModalVisible",
        "modalTitle",
        "wsState",
        "doorId",
        "returnTime",
        "updateTime",
        "version",
        "countdown",
        "direction",
        "equipment",
        "atime",
        "btime",
        "chartdate",
        "equipmentList",
        "time",
        "department",
        "chartsList",
        "departmentList"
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
        "file": "src/views/dispensing-center/EquipmentMonitoring.jsx",
        "lines": 716
      },
      {
        "file": "src/views/dispensing-center/common/EquipmentUsingState.jsx",
        "lines": 633
      },
      {
        "file": "src/views/dispensing-center/EquipmentMonitoring.less",
        "lines": 254
      },
      {
        "file": "src/views/dispensing-center/common/common.less",
        "lines": 212
      },
      {
        "file": "src/views/dispensing-center/images/DefaultAccountTile.png",
        "lines": 189
      },
      {
        "file": "src/views/dispensing-center/common/EquipmentBarcharts.js",
        "lines": 170
      },
      {
        "file": "src/views/dispensing-center/common/EquipmentUsingDetail.jsx",
        "lines": 150
      },
      {
        "file": "src/views/dispensing-center/common/DepartmentUsingDetail.jsx",
        "lines": 143
      },
      {
        "file": "src/views/dispensing-center/common/EquipmentBarOption.js",
        "lines": 111
      },
      {
        "file": "src/views/dispensing-center/common/websocket.js",
        "lines": 96
      },
      {
        "file": "src/views/dispensing-center/images/Dualchannel-close.svg",
        "lines": 96
      },
      {
        "file": "src/views/dispensing-center/images/Dualchannel-open.svg",
        "lines": 96
      },
      {
        "file": "src/views/dispensing-center/images/Dualchannel-stand by.svg",
        "lines": 96
      },
      {
        "file": "src/views/dispensing-center/images/pacemaker-close.svg",
        "lines": 76
      },
      {
        "file": "src/views/dispensing-center/images/pacemaker-open.svg",
        "lines": 76
      },
      {
        "file": "src/views/dispensing-center/images/pacemaker-stand by.svg",
        "lines": 76
      },
      {
        "file": "src/views/dispensing-center/common/OverviewSquare.jsx",
        "lines": 66
      },
      {
        "file": "src/views/dispensing-center/DispensingCenter.jsx",
        "lines": 63
      },
      {
        "file": "src/views/dispensing-center/images/Infusion-close.svg",
        "lines": 56
      },
      {
        "file": "src/views/dispensing-center/images/Infusion-open.svg",
        "lines": 56
      },
      {
        "file": "src/views/dispensing-center/images/Infusion-stand by.svg",
        "lines": 56
      },
      {
        "file": "src/views/dispensing-center/DispensingCenter.less",
        "lines": 46
      },
      {
        "file": "src/views/dispensing-center/common/Period.jsx",
        "lines": 40
      },
      {
        "file": "src/views/dispensing-center/images/Chemotherapy-close.svg",
        "lines": 40
      },
      {
        "file": "src/views/dispensing-center/images/Chemotherapy-open.svg",
        "lines": 40
      },
      {
        "file": "src/views/dispensing-center/images/Chemotherapystand by.svg",
        "lines": 40
      },
      {
        "file": "src/views/dispensing-center/images/img-export.js",
        "lines": 40
      },
      {
        "file": "src/views/dispensing-center/images/equipment-off.svg",
        "lines": 36
      },
      {
        "file": "src/views/dispensing-center/images/equipment-open.svg",
        "lines": 36
      },
      {
        "file": "src/views/dispensing-center/images/equipment-use.svg",
        "lines": 36
      },
      {
        "file": "src/views/dispensing-center/images/nodata_return.png",
        "lines": 35
      },
      {
        "file": "src/views/dispensing-center/images/Intestines-close.svg",
        "lines": 34
      },
      {
        "file": "src/views/dispensing-center/images/Intestines-open.svg",
        "lines": 34
      },
      {
        "file": "src/views/dispensing-center/images/Intestines-stand by.svg",
        "lines": 34
      },
      {
        "file": "src/views/dispensing-center/images/Monitor-close.svg",
        "lines": 34
      },
      {
        "file": "src/views/dispensing-center/images/Monitor-open.svg",
        "lines": 34
      },
      {
        "file": "src/views/dispensing-center/images/Monitor-stand by.svg",
        "lines": 34
      },
      {
        "file": "src/views/dispensing-center/images/thrombus-close.svg",
        "lines": 34
      },
      {
        "file": "src/views/dispensing-center/images/thrombus-open.svg",
        "lines": 34
      },
      {
        "file": "src/views/dispensing-center/images/thrombus-stand by.svg",
        "lines": 34
      }
    ],
    "confidence": 0.3
  },
  {
    "key": "sample-bi-react::src/views/login",
    "label": "源码档案",
    "name": "源码档案",
    "page": null,
    "modules": [
      {
        "name": "Hooks",
        "label": "Hooks",
        "dir": "src/components/Hooks.js",
        "type": "自研组件",
        "file": "src/components/Hooks.js",
        "lines": 53,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "useQuery"
          ],
          "imports": [
            "react",
            "query-string"
          ],
          "elements": [],
          "props": [],
          "state": [
            "query"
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
        "name": "MyForm",
        "label": "表单",
        "dir": "src/components/MyForm.jsx",
        "type": "自研组件",
        "file": "src/components/MyForm.jsx",
        "lines": 615,
        "fileCount": 1,
        "empty": "",
        "pattern": "form-editor",
        "patternLabel": "表单编辑",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "MyForm"
          ],
          "imports": [
            "react",
            "react-hook-form",
            "antd",
            "@ant-design/icons",
            "moment"
          ],
          "elements": [],
          "props": [
            "oncancel",
            "onSubmitText"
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
        "name": "QrCodeLogin",
        "label": "日志",
        "dir": "src/components/QrCodeLogin.jsx",
        "type": "自研组件",
        "file": "src/components/QrCodeLogin.jsx",
        "lines": 93,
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
            "antd",
            "sockjs-client",
            "stompjs",
            "qrcode.react"
          ],
          "elements": [],
          "props": [
            "purchaseNum",
            "name",
            "venderCompanyId",
            "onSuccess"
          ],
          "state": [
            "clientId",
            "status"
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
        "name": "build.js",
        "label": "build",
        "dir": "scripts/build.js",
        "type": "脚本",
        "file": "scripts/build.js",
        "lines": 213,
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
      },
      {
        "name": "sample-home",
        "label": "sample home",
        "dir": "src/views/sample-home",
        "type": "功能目录",
        "file": "src/views/sample-home/components/ResponseTime/index.js",
        "lines": 147,
        "fileCount": 6,
        "empty": "",
        "pattern": "dashboard",
        "patternLabel": "仪表盘",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "AssetOverview",
            "AssetsInMaintain",
            "ApmIndex",
            "TitleCard",
            "Chart",
            "default",
            "//   echarts\n//"
          ],
          "imports": [
            "react",
            "antd",
            "echarts",
            "lodash",
            "moment"
          ],
          "elements": [
            "Space",
            "Row",
            "Col",
            "TitleCard",
            "AssetOverview",
            "AssetsInMaintain",
            "ResponseTime"
          ],
          "props": [
            "setTotal",
            "title",
            "children",
            "id",
            "option",
            "chart"
          ],
          "state": [
            "loading",
            "data",
            "countAll",
            "page",
            "assetslength",
            "typeCount"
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
              "file": "src/views/sample-home/components/AssetOverview/img/tableHeader.png",
              "lines": 228
            },
            {
              "file": "src/views/sample-home/components/ResponseTime/index.js",
              "lines": 147
            },
            {
              "file": "src/views/sample-home/components/AssetOverview/index.js",
              "lines": 103
            },
            {
              "file": "src/views/sample-home/components/AssetsInMaintain/index.js",
              "lines": 101
            },
            {
              "file": "src/views/sample-home/components/ResponseTime/chart.js",
              "lines": 53
            },
            {
              "file": "src/views/sample-home/index.jsx",
              "lines": 44
            },
            {
              "file": "src/views/sample-home/components/AssetOverview/AssetOverview.module.less",
              "lines": 22
            },
            {
              "file": "src/views/sample-home/components/ResponseTime/index.scss",
              "lines": 20
            },
            {
              "file": "src/views/sample-home/components/TitleCard/TitleCard.module.less",
              "lines": 14
            },
            {
              "file": "src/views/sample-home/ApmHome.module.less",
              "lines": 13
            },
            {
              "file": "src/views/sample-home/components/TitleCard/index.jsx",
              "lines": 10
            },
            {
              "file": "src/views/sample-home/components/AssetsInMaintain/assetsInMaintain.less",
              "lines": 5
            }
          ]
        }
      },
      {
        "name": "purchaseInfo",
        "label": "purchaseInfo",
        "dir": "src/views/purchaseInfo",
        "type": "功能目录",
        "file": "src/views/purchaseInfo/index.jsx",
        "lines": 950,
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
            "@components/Hooks",
            "antd",
            "@ant-design/icons",
            "@urls/axios"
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
              "file": "src/views/purchaseInfo/index.jsx",
              "lines": 950
            },
            {
              "file": "src/views/purchaseInfo/index.less",
              "lines": 104
            }
          ]
        }
      },
      {
        "name": "rui-jin",
        "label": "rui jin",
        "dir": "src/views/rui-jin",
        "type": "功能目录",
        "file": "src/views/rui-jin/common/table/index.js",
        "lines": 334,
        "fileCount": 7,
        "empty": "",
        "pattern": "dashboard",
        "patternLabel": "仪表盘",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "default",
            "sweeper_distribution"
          ],
          "imports": [
            "react",
            "antd",
            "moment",
            "query-string"
          ],
          "elements": [
            "Chart",
            "Percent"
          ],
          "props": [
            "flexable",
            "speed",
            "sizeType"
          ],
          "state": [
            "downX",
            "downY",
            "srctarget",
            "draggable",
            "isScroll",
            "selfTimer",
            "tableData",
            "modalitySelected",
            "visibleList",
            "scanTopData",
            "orderSort"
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
              "file": "src/views/rui-jin/images/Force.png",
              "lines": 994
            },
            {
              "file": "src/views/rui-jin/images/img_ruijin_logo.png",
              "lines": 968
            },
            {
              "file": "src/views/rui-jin/images/heatmap-3.png",
              "lines": 813
            },
            {
              "file": "src/views/rui-jin/images/heatmap-1.png",
              "lines": 771
            },
            {
              "file": "src/views/rui-jin/images/heatmap-2.png",
              "lines": 667
            },
            {
              "file": "src/views/rui-jin/RJHome.jsx",
              "lines": 620
            },
            {
              "file": "src/views/rui-jin/ruijin.less",
              "lines": 592
            },
            {
              "file": "src/views/rui-jin/AssetDetail.jsx",
              "lines": 574
            },
            {
              "file": "src/views/rui-jin/building/GeneralHospital.js",
              "lines": 503
            },
            {
              "file": "src/views/rui-jin/images/Iqon.jpg",
              "lines": 465
            },
            {
              "file": "src/views/rui-jin/images/Brilliance.jpg",
              "lines": 464
            },
            {
              "file": "src/views/rui-jin/HospitalEquipment.jsx",
              "lines": 397
            },
            {
              "file": "src/views/rui-jin/common/common.less",
              "lines": 381
            },
            {
              "file": "src/views/rui-jin/building/GeneralHospital.less",
              "lines": 334
            },
            {
              "file": "src/views/rui-jin/common/table/index.js",
              "lines": 334
            },
            {
              "file": "src/views/rui-jin/building/images/map1.png",
              "lines": 316
            },
            {
              "file": "src/views/rui-jin/images/map4.svg",
              "lines": 295
            },
            {
              "file": "src/views/rui-jin/equipmentPerformance/scan_time_top/chart.js",
              "lines": 262
            },
            {
              "file": "src/views/rui-jin/equipmentPerformance/sweeper_distribution/chart.js",
              "lines": 256
            },
            {
              "file": "src/views/rui-jin/common/Detail.jsx",
              "lines": 253
            },
            {
              "file": "src/views/rui-jin/images/heatmap-1.svg",
              "lines": 252
            },
            {
              "file": "src/views/rui-jin/images/heatmap-3.svg",
              "lines": 242
            },
            {
              "file": "src/views/rui-jin/equipmentPerformance/equip_radio_overview/index.js",
              "lines": 239
            },
            {
              "file": "src/views/rui-jin/images/heatmap-2.svg",
              "lines": 239
            },
            {
              "file": "src/views/rui-jin/HospitalAssets.jsx",
              "lines": 224
            },
            {
              "file": "src/views/rui-jin/HospitalEquipment.less",
              "lines": 223
            },
            {
              "file": "src/views/rui-jin/common/assetsOption.js",
              "lines": 211
            },
            {
              "file": "src/views/rui-jin/equipmentPerformance/high_fault_ranking/index.js",
              "lines": 207
            },
            {
              "file": "src/views/rui-jin/images/Ingenia-1.jpg",
              "lines": 204
            },
            {
              "file": "src/views/rui-jin/images/map1.png",
              "lines": 160
            },
            {
              "file": "src/views/rui-jin/images/carousel-1.jpg",
              "lines": 157
            },
            {
              "file": "src/views/rui-jin/equipmentPerformance/EquipmentPerformance.jsx",
              "lines": 152
            },
            {
              "file": "src/views/rui-jin/equipmentPerformance/index.less",
              "lines": 151
            },
            {
              "file": "src/views/rui-jin/common/table/autoscroll/index.js",
              "lines": 146
            },
            {
              "file": "src/views/rui-jin/common/performanceOption.js",
              "lines": 136
            },
            {
              "file": "src/views/rui-jin/common/assetsBarLineOption.js",
              "lines": 134
            },
            {
              "file": "src/views/rui-jin/HospitalAssets.less",
              "lines": 133
            },
            {
              "file": "src/views/rui-jin/equipmentPerformance/scan_time_top/index.js",
              "lines": 129
            },
            {
              "file": "src/views/rui-jin/images/map2.png",
              "lines": 127
            },
            {
              "file": "src/views/rui-jin/common/table/index.less",
              "lines": 121
            }
          ]
        }
      },
      {
        "name": "login",
        "label": "登录",
        "dir": "src/views/login",
        "type": "功能目录",
        "file": "src/views/login/Login.jsx",
        "lines": 168,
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
            "antd",
            "react-tsparticles",
            "@urls/axios",
            "@ant-design/icons"
          ],
          "elements": [],
          "props": [
            "location",
            "history"
          ],
          "state": [
            "clientHeight",
            "showTips"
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
              "file": "src/views/login/Login.jsx",
              "lines": 168
            },
            {
              "file": "src/views/login/Login.module.less",
              "lines": 34
            }
          ]
        }
      },
      {
        "name": "page404",
        "label": "page404",
        "dir": "src/views/page404",
        "type": "单页组件",
        "file": "src/views/page404.jsx",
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
            "default"
          ],
          "imports": [
            "react",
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
        "file": "src/views/sample-home/components/AssetOverview/img/tableHeader.png",
        "lines": 228
      },
      {
        "file": "src/views/sample-home/components/ResponseTime/index.js",
        "lines": 147
      },
      {
        "file": "src/views/sample-home/components/AssetOverview/index.js",
        "lines": 103
      },
      {
        "file": "src/views/sample-home/components/AssetsInMaintain/index.js",
        "lines": 101
      },
      {
        "file": "src/views/sample-home/components/ResponseTime/chart.js",
        "lines": 53
      },
      {
        "file": "src/views/sample-home/index.jsx",
        "lines": 44
      },
      {
        "file": "src/views/sample-home/components/AssetOverview/AssetOverview.module.less",
        "lines": 22
      },
      {
        "file": "src/views/sample-home/components/ResponseTime/index.scss",
        "lines": 20
      },
      {
        "file": "src/views/sample-home/components/TitleCard/TitleCard.module.less",
        "lines": 14
      },
      {
        "file": "src/views/sample-home/ApmHome.module.less",
        "lines": 13
      },
      {
        "file": "src/views/sample-home/components/TitleCard/index.jsx",
        "lines": 10
      },
      {
        "file": "src/views/sample-home/components/AssetsInMaintain/assetsInMaintain.less",
        "lines": 5
      },
      {
        "file": "src/views/purchaseInfo/index.jsx",
        "lines": 950
      },
      {
        "file": "src/views/purchaseInfo/index.less",
        "lines": 104
      },
      {
        "file": "src/views/rui-jin/images/Force.png",
        "lines": 994
      },
      {
        "file": "src/views/rui-jin/images/img_ruijin_logo.png",
        "lines": 968
      },
      {
        "file": "src/views/rui-jin/images/heatmap-3.png",
        "lines": 813
      },
      {
        "file": "src/views/rui-jin/images/heatmap-1.png",
        "lines": 771
      },
      {
        "file": "src/views/rui-jin/images/heatmap-2.png",
        "lines": 667
      },
      {
        "file": "src/views/rui-jin/RJHome.jsx",
        "lines": 620
      },
      {
        "file": "src/views/rui-jin/ruijin.less",
        "lines": 592
      },
      {
        "file": "src/views/rui-jin/AssetDetail.jsx",
        "lines": 574
      },
      {
        "file": "src/views/rui-jin/building/GeneralHospital.js",
        "lines": 503
      },
      {
        "file": "src/views/rui-jin/images/Iqon.jpg",
        "lines": 465
      },
      {
        "file": "src/views/rui-jin/images/Brilliance.jpg",
        "lines": 464
      },
      {
        "file": "src/views/rui-jin/HospitalEquipment.jsx",
        "lines": 397
      },
      {
        "file": "src/views/rui-jin/common/common.less",
        "lines": 381
      },
      {
        "file": "src/views/rui-jin/building/GeneralHospital.less",
        "lines": 334
      },
      {
        "file": "src/views/rui-jin/common/table/index.js",
        "lines": 334
      },
      {
        "file": "src/views/rui-jin/building/images/map1.png",
        "lines": 316
      },
      {
        "file": "src/views/rui-jin/images/map4.svg",
        "lines": 295
      },
      {
        "file": "src/views/rui-jin/equipmentPerformance/scan_time_top/chart.js",
        "lines": 262
      },
      {
        "file": "src/views/rui-jin/equipmentPerformance/sweeper_distribution/chart.js",
        "lines": 256
      },
      {
        "file": "src/views/rui-jin/common/Detail.jsx",
        "lines": 253
      },
      {
        "file": "src/views/rui-jin/images/heatmap-1.svg",
        "lines": 252
      },
      {
        "file": "src/views/rui-jin/images/heatmap-3.svg",
        "lines": 242
      },
      {
        "file": "src/views/rui-jin/equipmentPerformance/equip_radio_overview/index.js",
        "lines": 239
      },
      {
        "file": "src/views/rui-jin/images/heatmap-2.svg",
        "lines": 239
      },
      {
        "file": "src/views/rui-jin/HospitalAssets.jsx",
        "lines": 224
      },
      {
        "file": "src/views/rui-jin/HospitalEquipment.less",
        "lines": 223
      },
      {
        "file": "src/views/rui-jin/common/assetsOption.js",
        "lines": 211
      },
      {
        "file": "src/views/rui-jin/equipmentPerformance/high_fault_ranking/index.js",
        "lines": 207
      },
      {
        "file": "src/views/rui-jin/images/Ingenia-1.jpg",
        "lines": 204
      },
      {
        "file": "src/views/rui-jin/images/map1.png",
        "lines": 160
      },
      {
        "file": "src/views/rui-jin/images/carousel-1.jpg",
        "lines": 157
      },
      {
        "file": "src/views/rui-jin/equipmentPerformance/EquipmentPerformance.jsx",
        "lines": 152
      },
      {
        "file": "src/views/rui-jin/equipmentPerformance/index.less",
        "lines": 151
      },
      {
        "file": "src/views/rui-jin/common/table/autoscroll/index.js",
        "lines": 146
      },
      {
        "file": "src/views/rui-jin/common/performanceOption.js",
        "lines": 136
      },
      {
        "file": "src/views/rui-jin/common/assetsBarLineOption.js",
        "lines": 134
      },
      {
        "file": "src/views/rui-jin/HospitalAssets.less",
        "lines": 133
      },
      {
        "file": "src/views/rui-jin/equipmentPerformance/scan_time_top/index.js",
        "lines": 129
      },
      {
        "file": "src/views/rui-jin/images/map2.png",
        "lines": 127
      },
      {
        "file": "src/views/rui-jin/common/table/index.less",
        "lines": 121
      },
      {
        "file": "src/views/login/Login.jsx",
        "lines": 168
      },
      {
        "file": "src/views/login/Login.module.less",
        "lines": 34
      }
    ],
    "confidence": 0,
    "aliases": [
      {
        "key": "sample-bi-react::scripts",
        "name": "scripts",
        "label": "scripts",
        "path": "",
        "dir": "",
        "modules": 3
      },
      {
        "key": "sample-bi-react::src/views/sample-home",
        "name": "src/views/sample-home",
        "label": "ApmHome",
        "path": "/sample-nurse-home",
        "dir": "src/views/sample-home",
        "modules": 1
      },
      {
        "key": "sample-bi-react::src/views/purchaseInfo",
        "name": "src/views/purchaseInfo",
        "label": "PurchaseInfo",
        "path": "/purchaseInfo",
        "dir": "src/views/purchaseInfo",
        "modules": 1
      },
      {
        "key": "sample-bi-react::src/views/rui-jin",
        "name": "src/views/rui-jin",
        "label": "rui-jin",
        "path": "/rui-jin",
        "dir": "src/views/rui-jin",
        "modules": 1
      },
      {
        "key": "sample-bi-react::src/views/login",
        "name": "src/views/login",
        "label": "venderLogin",
        "path": "/venderLogin",
        "dir": "src/views/login",
        "modules": 1
      },
      {
        "key": "sample-bi-react::views",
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
export const SAMPLEBIREACT_BY_PATTERN = SAMPLEBIREACT_DOMAINS.reduce((acc, d) => {
  const key = d.patternLabel || '通用页面'
  if (!acc[key]) acc[key] = []
  acc[key].push(d)
  return acc
}, {})

/** 查单个业务域（按 key） */
export function SAMPLEBIREACT_findDomain(key) {
  return SAMPLEBIREACT_DOMAINS.find((d) => d.key === key) || null
}

export default {
  project: SAMPLEBIREACT_PROJECT,
  domains: SAMPLEBIREACT_DOMAINS,
  byPattern: SAMPLEBIREACT_BY_PATTERN,
}
