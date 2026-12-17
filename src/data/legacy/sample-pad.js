/**
 * data/legacy/sample-pad.js · sample-pad 存量功能内容层
 * ===============================================================
 * 脱敏重实现自存量项目 sample-pad（React / Ant Design / ECharts / PDF/Excel / 二维码）。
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
export const SAMPLEPAD_PROJECT = {
  name: "sample-pad",
  slug: "sample-pad",
  stack: ["React","Ant Design","ECharts","PDF/Excel","二维码"],
  source: "front-end",
  sourceLabel: "前端项目库",
  description: "An out-of-box UI solution for enterprise applications",
  domainCount: 3,
  moduleCount: 38,
}

/** 业务域清单：每个域是一张能筛选、能增删改的表 */
export const SAMPLEPAD_DOMAINS = [
  {
    "key": "sample-pad::src/routes/V2",
    "label": "V2",
    "name": "src/routes/V2",
    "page": {
      "path": "/v2",
      "rawPath": "/v2",
      "name": "V2",
      "kind": "other",
      "dir": "src/routes/V2",
      "from": "dir",
      "content": null
    },
    "modules": [
      {
        "name": "V2",
        "label": "V2",
        "dir": "src/routes/V2",
        "type": "功能目录",
        "file": "src/routes/V2/routes/CT/index.js",
        "lines": 1048,
        "fileCount": 7,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 3,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "react",
            "moment",
            "dva",
            "antd",
            "animejs",
            "parse5",
            "svg-path-to-canvas"
          ],
          "elements": [
            "GELineChartJ",
            "GELineChart",
            "GECustomChart"
          ],
          "props": [
            "title",
            "data",
            "cleanArray",
            "alert",
            "dispatch",
            "startAngle",
            "endAngle",
            "value",
            "lang"
          ],
          "state": [
            "listAll",
            "activeAll"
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
              "file": "src/routes/V2/routes/CT/index.js",
              "lines": 1048
            },
            {
              "file": "src/routes/V2/routes/MR/index.js",
              "lines": 771
            },
            {
              "file": "src/routes/V2/components/GEAside.js",
              "lines": 576
            },
            {
              "file": "src/routes/V2/components/GESearchPop/index.js",
              "lines": 537
            },
            {
              "file": "src/routes/V2/routes/Igs/index.js",
              "lines": 521
            },
            {
              "file": "src/routes/V2/routes/MR/utils.js",
              "lines": 521
            },
            {
              "file": "src/routes/V2/components/GEModal.js",
              "lines": 488
            },
            {
              "file": "src/routes/V2/utils/utils.js",
              "lines": 451
            },
            {
              "file": "src/routes/V2/components/GEIgsItem.js",
              "lines": 436
            },
            {
              "file": "src/routes/V2/components/GEHeader.js",
              "lines": 434
            },
            {
              "file": "src/routes/V2/routes/CT/index.less",
              "lines": 427
            },
            {
              "file": "src/routes/V2/components/GEFooter/index.js",
              "lines": 373
            },
            {
              "file": "src/routes/V2/routes/newV3/event.less",
              "lines": 343
            },
            {
              "file": "src/routes/V2/routes/newV3/CardV3.js",
              "lines": 342
            },
            {
              "file": "src/routes/V2/components/GECanvasBasic/index.js",
              "lines": 332
            },
            {
              "file": "src/routes/V2/routes/newV3/PmListV3New.js",
              "lines": 286
            },
            {
              "file": "src/routes/V2/routes/Login/index.less",
              "lines": 277
            },
            {
              "file": "src/routes/V2/components/GEMRGauge/index.js",
              "lines": 263
            },
            {
              "file": "src/routes/V2/utils/cn_en.js",
              "lines": 244
            },
            {
              "file": "src/routes/V2/components/GEGauge.js",
              "lines": 243
            },
            {
              "file": "src/routes/V2/components/GEPie.js",
              "lines": 231
            },
            {
              "file": "src/routes/V2/components/GEPartsLine/index.js",
              "lines": 223
            },
            {
              "file": "src/routes/V2/components/GEPartMoni/index.js",
              "lines": 217
            },
            {
              "file": "src/routes/V2/components/GEBar.js",
              "lines": 212
            },
            {
              "file": "src/routes/V2/components/GEWifi/index.js",
              "lines": 212
            },
            {
              "file": "src/routes/V2/routes/Igs/index.less",
              "lines": 206
            },
            {
              "file": "src/routes/V2/services/index.js",
              "lines": 206
            },
            {
              "file": "src/routes/V2/models/igs.js",
              "lines": 205
            },
            {
              "file": "src/routes/V2/routes/newV3/PmechartsV3New.js",
              "lines": 203
            },
            {
              "file": "src/routes/V2/routes/newV3/EventMsgNew.js",
              "lines": 198
            },
            {
              "file": "src/routes/V2/models/ui.js",
              "lines": 193
            },
            {
              "file": "src/routes/V2/components/GESearchPop/index.less",
              "lines": 190
            },
            {
              "file": "src/routes/V2/models/search.js",
              "lines": 190
            },
            {
              "file": "src/routes/V2/routes/newV3/WoHistory.js",
              "lines": 188
            },
            {
              "file": "src/routes/V2/models/ct.js",
              "lines": 180
            },
            {
              "file": "src/routes/V2/models/mr.js",
              "lines": 174
            },
            {
              "file": "src/routes/V2/routes/newV3/index.js",
              "lines": 172
            },
            {
              "file": "src/routes/V2/components/GEIgsItem.less",
              "lines": 171
            },
            {
              "file": "src/routes/V2/components/GELineChart.js",
              "lines": 167
            },
            {
              "file": "src/routes/V2/components/GEContent.js",
              "lines": 155
            }
          ]
        }
      },
      {
        "name": "GEAside",
        "label": "GEAside",
        "dir": "src/routes/V2/components/GEAside.js",
        "type": "自研组件",
        "file": "src/routes/V2/components/GEAside.js",
        "lines": 576,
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
            "moment",
            "antd",
            "qrcode.react"
          ],
          "elements": [],
          "props": [
            "app"
          ],
          "state": [
            "datasource",
            "page",
            "total",
            "history"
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
        "name": "GEBar",
        "label": "GEBar",
        "dir": "src/routes/V2/components/GEBar.js",
        "type": "自研组件",
        "file": "src/routes/V2/components/GEBar.js",
        "lines": 212,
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
          "props": [
            "limit",
            "extend"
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
        "name": "GEBasic",
        "label": "GEBasic",
        "dir": "src/routes/V2/components/GEBasic.js",
        "type": "自研组件",
        "file": "src/routes/V2/components/GEBasic.js",
        "lines": 79,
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
            "prop-types"
          ],
          "elements": [
            "GERouteComponent"
          ],
          "props": [
            "childRoutes",
            "match",
            "models"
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
        "name": "GEContent",
        "label": "GEContent",
        "dir": "src/routes/V2/components/GEContent.js",
        "type": "自研组件",
        "file": "src/routes/V2/components/GEContent.js",
        "lines": 155,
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
          "state": [
            "modal",
            "keyFrames"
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
        "name": "GEExpand",
        "label": "GEExpand",
        "dir": "src/routes/V2/components/GEExpand.js",
        "type": "自研组件",
        "file": "src/routes/V2/components/GEExpand.js",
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
        "name": "GEGauge",
        "label": "GEGauge",
        "dir": "src/routes/V2/components/GEGauge.js",
        "type": "自研组件",
        "file": "src/routes/V2/components/GEGauge.js",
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
        "name": "GEHeader",
        "label": "GEHeader",
        "dir": "src/routes/V2/components/GEHeader.js",
        "type": "自研组件",
        "file": "src/routes/V2/components/GEHeader.js",
        "lines": 434,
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
            "dva",
            "moment",
            "antd"
          ],
          "elements": [],
          "props": [
            "dispatch"
          ],
          "state": [
            "endTime"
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
        "name": "GEIgsItem",
        "label": "GEIgsItem",
        "dir": "src/routes/V2/components/GEIgsItem.js",
        "type": "自研组件",
        "file": "src/routes/V2/components/GEIgsItem.js",
        "lines": 436,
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
            "extend",
            "title",
            "data",
            "alertMessage"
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
        "name": "GEInput",
        "label": "GEInput",
        "dir": "src/routes/V2/components/GEInput.js",
        "type": "自研组件",
        "file": "src/routes/V2/components/GEInput.js",
        "lines": 87,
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
            "onInput",
            "checkVal",
            "onChange",
            "onEnter",
            "type",
            "containerStyle",
            "iconText",
            "icon"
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
        "name": "GELineChart",
        "label": "可视化看板",
        "dir": "src/routes/V2/components/GELineChart.js",
        "type": "自研组件",
        "file": "src/routes/V2/components/GELineChart.js",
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
            "echarts-for-react",
            "echarts"
          ],
          "elements": [],
          "props": [
            "grounding",
            "show"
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
        "name": "GELoading",
        "label": "GELoading",
        "dir": "src/routes/V2/components/GELoading.js",
        "type": "自研组件",
        "file": "src/routes/V2/components/GELoading.js",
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
        "name": "GEModal",
        "label": "GEModal",
        "dir": "src/routes/V2/components/GEModal.js",
        "type": "自研组件",
        "file": "src/routes/V2/components/GEModal.js",
        "lines": 488,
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
            "moment",
            "qrcode.react",
            "papaparse",
            "antd"
          ],
          "elements": [],
          "props": [
            "visible",
            "onCancel",
            "ui",
            "dispatch"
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
        "name": "GEPie",
        "label": "GEPie",
        "dir": "src/routes/V2/components/GEPie.js",
        "type": "自研组件",
        "file": "src/routes/V2/components/GEPie.js",
        "lines": 231,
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
            "value",
            "title"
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
        "name": "GERouteComponent",
        "label": "GERouteComponent",
        "dir": "src/routes/V2/components/GERouteComponent.js",
        "type": "自研组件",
        "file": "src/routes/V2/components/GERouteComponent.js",
        "lines": 91,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "GEComponent"
          ],
          "imports": [
            "react",
            "react-router-dom"
          ],
          "elements": [
            "Route",
            "Redirect",
            "GEComponent"
          ],
          "props": [
            "models",
            "component"
          ],
          "state": [
            "AsyncComponent"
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
        "name": "GEScan",
        "label": "扫码",
        "dir": "src/routes/V2/components/GEScan.js",
        "type": "自研组件",
        "file": "src/routes/V2/components/GEScan.js",
        "lines": 100,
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
      }
    ],
    "pattern": "unknown",
    "patternLabel": "通用页面",
    "columns": [
      {
        "key": "title",
        "label": "标题"
      },
      {
        "key": "time",
        "label": "时间"
      },
      {
        "key": "content",
        "label": "内容"
      }
    ],
    "fields": [
      {
        "key": "title",
        "label": "标题",
        "type": "input"
      },
      {
        "key": "time",
        "label": "时间",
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
        "key": "time",
        "label": "时间",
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
        "__id": "sample-pad::src/routes/V2#0",
        "title": "标题-43",
        "time": "6月7日",
        "content": "内容-50"
      },
      {
        "__id": "sample-pad::src/routes/V2#1",
        "title": "标题-46",
        "time": "11月26日",
        "content": "内容-37"
      },
      {
        "__id": "sample-pad::src/routes/V2#2",
        "title": "标题-47",
        "time": "12月17日",
        "content": "内容-14"
      },
      {
        "__id": "sample-pad::src/routes/V2#3",
        "title": "标题-12",
        "time": "1月4日",
        "content": "内容-31"
      },
      {
        "__id": "sample-pad::src/routes/V2#4",
        "title": "标题-69",
        "time": "2月3日",
        "content": "内容-48"
      },
      {
        "__id": "sample-pad::src/routes/V2#5",
        "title": "标题-40",
        "time": "3月14日",
        "content": "内容-77"
      },
      {
        "__id": "sample-pad::src/routes/V2#6",
        "title": "标题-13",
        "time": "12月25日",
        "content": "内容-52"
      },
      {
        "__id": "sample-pad::src/routes/V2#7",
        "title": "标题-88",
        "time": "5月24日",
        "content": "内容-49"
      }
    ],
    "profile": {
      "exports": [
        "default",
        "GEComponent"
      ],
      "imports": [
        "react",
        "moment",
        "dva",
        "antd",
        "animejs",
        "parse5",
        "svg-path-to-canvas",
        "qrcode.react",
        "echarts-for-react",
        "prop-types",
        "echarts",
        "papaparse",
        "react-router-dom"
      ],
      "elements": [
        "GELineChartJ",
        "GELineChart",
        "GECustomChart",
        "GERouteComponent",
        "Route",
        "Redirect",
        "GEComponent"
      ],
      "props": [
        "title",
        "data",
        "cleanArray",
        "alert",
        "dispatch",
        "startAngle",
        "endAngle",
        "value",
        "lang",
        "app",
        "limit",
        "extend",
        "childRoutes",
        "match",
        "models",
        "alertMessage",
        "onInput",
        "checkVal",
        "onChange",
        "onEnter",
        "type",
        "containerStyle",
        "iconText",
        "icon"
      ],
      "state": [
        "listAll",
        "activeAll",
        "datasource",
        "page",
        "total",
        "history",
        "modal",
        "keyFrames",
        "endTime",
        "AsyncComponent"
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
        "file": "src/routes/V2/routes/CT/index.js",
        "lines": 1048
      },
      {
        "file": "src/routes/V2/routes/MR/index.js",
        "lines": 771
      },
      {
        "file": "src/routes/V2/components/GEAside.js",
        "lines": 576
      },
      {
        "file": "src/routes/V2/components/GESearchPop/index.js",
        "lines": 537
      },
      {
        "file": "src/routes/V2/routes/Igs/index.js",
        "lines": 521
      },
      {
        "file": "src/routes/V2/routes/MR/utils.js",
        "lines": 521
      },
      {
        "file": "src/routes/V2/components/GEModal.js",
        "lines": 488
      },
      {
        "file": "src/routes/V2/utils/utils.js",
        "lines": 451
      },
      {
        "file": "src/routes/V2/components/GEIgsItem.js",
        "lines": 436
      },
      {
        "file": "src/routes/V2/components/GEHeader.js",
        "lines": 434
      },
      {
        "file": "src/routes/V2/routes/CT/index.less",
        "lines": 427
      },
      {
        "file": "src/routes/V2/components/GEFooter/index.js",
        "lines": 373
      },
      {
        "file": "src/routes/V2/routes/newV3/event.less",
        "lines": 343
      },
      {
        "file": "src/routes/V2/routes/newV3/CardV3.js",
        "lines": 342
      },
      {
        "file": "src/routes/V2/components/GECanvasBasic/index.js",
        "lines": 332
      },
      {
        "file": "src/routes/V2/routes/newV3/PmListV3New.js",
        "lines": 286
      },
      {
        "file": "src/routes/V2/routes/Login/index.less",
        "lines": 277
      },
      {
        "file": "src/routes/V2/components/GEMRGauge/index.js",
        "lines": 263
      },
      {
        "file": "src/routes/V2/utils/cn_en.js",
        "lines": 244
      },
      {
        "file": "src/routes/V2/components/GEGauge.js",
        "lines": 243
      },
      {
        "file": "src/routes/V2/components/GEPie.js",
        "lines": 231
      },
      {
        "file": "src/routes/V2/components/GEPartsLine/index.js",
        "lines": 223
      },
      {
        "file": "src/routes/V2/components/GEPartMoni/index.js",
        "lines": 217
      },
      {
        "file": "src/routes/V2/components/GEBar.js",
        "lines": 212
      },
      {
        "file": "src/routes/V2/components/GEWifi/index.js",
        "lines": 212
      },
      {
        "file": "src/routes/V2/routes/Igs/index.less",
        "lines": 206
      },
      {
        "file": "src/routes/V2/services/index.js",
        "lines": 206
      },
      {
        "file": "src/routes/V2/models/igs.js",
        "lines": 205
      },
      {
        "file": "src/routes/V2/routes/newV3/PmechartsV3New.js",
        "lines": 203
      },
      {
        "file": "src/routes/V2/routes/newV3/EventMsgNew.js",
        "lines": 198
      },
      {
        "file": "src/routes/V2/models/ui.js",
        "lines": 193
      },
      {
        "file": "src/routes/V2/components/GESearchPop/index.less",
        "lines": 190
      },
      {
        "file": "src/routes/V2/models/search.js",
        "lines": 190
      },
      {
        "file": "src/routes/V2/routes/newV3/WoHistory.js",
        "lines": 188
      },
      {
        "file": "src/routes/V2/models/ct.js",
        "lines": 180
      },
      {
        "file": "src/routes/V2/models/mr.js",
        "lines": 174
      },
      {
        "file": "src/routes/V2/routes/newV3/index.js",
        "lines": 172
      },
      {
        "file": "src/routes/V2/components/GEIgsItem.less",
        "lines": 171
      },
      {
        "file": "src/routes/V2/components/GELineChart.js",
        "lines": 167
      },
      {
        "file": "src/routes/V2/components/GEContent.js",
        "lines": 155
      }
    ],
    "confidence": 0.02
  },
  {
    "key": "sample-pad::src/routes/SubversionBody",
    "label": "SubversionBody",
    "name": "src/routes/SubversionBody",
    "page": {
      "path": "/subversionbody",
      "rawPath": "/subversionbody",
      "name": "SubversionBody",
      "kind": "other",
      "dir": "src/routes/SubversionBody",
      "from": "dir",
      "content": null
    },
    "modules": [
      {
        "name": "SubversionBody",
        "label": "SubversionBody",
        "dir": "src/routes/SubversionBody",
        "type": "功能目录",
        "file": "src/routes/SubversionBody/sub.js",
        "lines": 4174,
        "fileCount": 7,
        "empty": "",
        "pattern": "chart",
        "patternLabel": "图表看板",
        "confidence": 0.3,
        "columnCount": 0,
        "fieldCount": 1,
        "profile": {
          "exports": [
            "default"
          ],
          "imports": [
            "react",
            "antd",
            "moment",
            "animate.css"
          ],
          "elements": [
            "Title",
            "Yjjl",
            "Modal"
          ],
          "props": [
            "callshowback",
            "asset",
            "echarts",
            "popoverCall",
            "eventUid",
            "showReportOrder",
            "callsetdefaultModal"
          ],
          "state": [
            "showclick",
            "visibleValue",
            "callshow",
            "newPadTemplates",
            "showFirstGroup",
            "popvisible",
            "countdown",
            "assetevent",
            "dayreport",
            "assetalerts",
            "showMsg",
            "defaultModal",
            "defaultanimateJson",
            "defaultNum"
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
              "file": "src/routes/SubversionBody/sub.js",
              "lines": 4174
            },
            {
              "file": "src/routes/SubversionBody/subbody.js",
              "lines": 1721
            },
            {
              "file": "src/routes/SubversionBody/sidebar.js",
              "lines": 638
            },
            {
              "file": "src/routes/SubversionBody/MrStatus.js",
              "lines": 524
            },
            {
              "file": "src/routes/SubversionBody/images/定义新服务.png",
              "lines": 390
            },
            {
              "file": "src/routes/SubversionBody/animate.js",
              "lines": 380
            },
            {
              "file": "src/routes/SubversionBody/ReportOrder.js",
              "lines": 254
            },
            {
              "file": "src/routes/SubversionBody/subbodyless.less",
              "lines": 206
            },
            {
              "file": "src/routes/SubversionBody/sidebarless.less",
              "lines": 159
            },
            {
              "file": "src/routes/SubversionBody/global.less",
              "lines": 155
            },
            {
              "file": "src/routes/SubversionBody/reportorder.less",
              "lines": 139
            },
            {
              "file": "src/routes/SubversionBody/images/隐患排除.png",
              "lines": 118
            },
            {
              "file": "src/routes/SubversionBody/images/制定方案.png",
              "lines": 38
            },
            {
              "file": "src/routes/SubversionBody/images/排查问题.png",
              "lines": 37
            },
            {
              "file": "src/routes/SubversionBody/images/发现故障.png",
              "lines": 32
            },
            {
              "file": "src/routes/SubversionBody/images/箭头.png",
              "lines": 25
            },
            {
              "file": "src/routes/SubversionBody/images/versionImage.js",
              "lines": 11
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
        "moment",
        "animate.css"
      ],
      "elements": [
        "Title",
        "Yjjl",
        "Modal"
      ],
      "props": [
        "callshowback",
        "asset",
        "echarts",
        "popoverCall",
        "eventUid",
        "showReportOrder",
        "callsetdefaultModal"
      ],
      "state": [
        "showclick",
        "visibleValue",
        "callshow",
        "newPadTemplates",
        "showFirstGroup",
        "popvisible",
        "countdown",
        "assetevent",
        "dayreport",
        "assetalerts",
        "showMsg",
        "defaultModal",
        "defaultanimateJson",
        "defaultNum"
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
        "file": "src/routes/SubversionBody/sub.js",
        "lines": 4174
      },
      {
        "file": "src/routes/SubversionBody/subbody.js",
        "lines": 1721
      },
      {
        "file": "src/routes/SubversionBody/sidebar.js",
        "lines": 638
      },
      {
        "file": "src/routes/SubversionBody/MrStatus.js",
        "lines": 524
      },
      {
        "file": "src/routes/SubversionBody/images/定义新服务.png",
        "lines": 390
      },
      {
        "file": "src/routes/SubversionBody/animate.js",
        "lines": 380
      },
      {
        "file": "src/routes/SubversionBody/ReportOrder.js",
        "lines": 254
      },
      {
        "file": "src/routes/SubversionBody/subbodyless.less",
        "lines": 206
      },
      {
        "file": "src/routes/SubversionBody/sidebarless.less",
        "lines": 159
      },
      {
        "file": "src/routes/SubversionBody/global.less",
        "lines": 155
      },
      {
        "file": "src/routes/SubversionBody/reportorder.less",
        "lines": 139
      },
      {
        "file": "src/routes/SubversionBody/images/隐患排除.png",
        "lines": 118
      },
      {
        "file": "src/routes/SubversionBody/images/制定方案.png",
        "lines": 38
      },
      {
        "file": "src/routes/SubversionBody/images/排查问题.png",
        "lines": 37
      },
      {
        "file": "src/routes/SubversionBody/images/发现故障.png",
        "lines": 32
      },
      {
        "file": "src/routes/SubversionBody/images/箭头.png",
        "lines": 25
      },
      {
        "file": "src/routes/SubversionBody/images/versionImage.js",
        "lines": 11
      }
    ],
    "confidence": 0.3
  },
  {
    "key": "sample-pad::Cart",
    "label": "源码档案",
    "name": "源码档案",
    "page": null,
    "modules": [
      {
        "name": "AssetSider",
        "label": "AssetSider",
        "dir": "src/components/APM/AssetSider.js",
        "type": "自研组件",
        "file": "src/components/APM/AssetSider.js",
        "lines": 258,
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
            "dva",
            "moment",
            "antd"
          ],
          "elements": [
            "Alert"
          ],
          "props": [
            "asset",
            "mt",
            "fetchTime",
            "login"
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
        "name": "Battery",
        "label": "Battery",
        "dir": "src/components/APM/Battery.js",
        "type": "自研组件",
        "file": "src/components/APM/Battery.js",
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
            "react"
          ],
          "elements": [],
          "props": [
            "width",
            "height",
            "count",
            "color",
            "length"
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
        "name": "CTInfo",
        "label": "CTInfo",
        "dir": "src/components/APM/CTInfo.js",
        "type": "自研组件",
        "file": "src/components/APM/CTInfo.js",
        "lines": 385,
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
            "moment",
            "antd"
          ],
          "elements": [
            "Title"
          ],
          "props": [
            "asset",
            "backgroundColor",
            "history",
            "tubewatch",
            "current"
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
        "name": "CTStatus",
        "label": "CTStatus",
        "dir": "src/components/APM/CTStatus.js",
        "type": "自研组件",
        "file": "src/components/APM/CTStatus.js",
        "lines": 136,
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
            "dva"
          ],
          "elements": [
            "Title",
            "Value",
            "List"
          ],
          "props": [
            "label",
            "children",
            "asset",
            "value",
            "title",
            "config",
            "titleProps"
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
        "name": "ExtIframeModal",
        "label": "ExtIframeModal",
        "dir": "src/components/APM/ExtIframeModal.js",
        "type": "自研组件",
        "file": "src/components/APM/ExtIframeModal.js",
        "lines": 251,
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
            "antd"
          ],
          "elements": [],
          "props": [
            "url"
          ],
          "state": [
            "countdown",
            "visible",
            "choiceUrl",
            "choicevisible"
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
        "name": "Filter",
        "label": "Filter",
        "dir": "src/components/APM/Filter.js",
        "type": "自研组件",
        "file": "src/components/APM/Filter.js",
        "lines": 457,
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
            "papaparse",
            "dva",
            "qrcode.react",
            "moment",
            "jszip"
          ],
          "elements": [
            "RangePicker"
          ],
          "props": [
            "filter",
            "dispatch",
            "active"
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
        "name": "IgsPower",
        "label": "IgsPower",
        "dir": "src/components/APM/IgsPower.js",
        "type": "自研组件",
        "file": "src/components/APM/IgsPower.js",
        "lines": 78,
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
          "elements": [
            "Title"
          ],
          "props": [
            "data",
            "config",
            "titleProps"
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
        "name": "IgsUptime",
        "label": "IgsUptime",
        "dir": "src/components/APM/IgsUptime.js",
        "type": "自研组件",
        "file": "src/components/APM/IgsUptime.js",
        "lines": 51,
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
            "Title"
          ],
          "props": [
            "setZoom",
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
        "name": "Messages",
        "label": "消息通知",
        "dir": "src/components/APM/Messages.js",
        "type": "自研组件",
        "file": "src/components/APM/Messages.js",
        "lines": 176,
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
            "antd"
          ],
          "elements": [],
          "props": [
            "htmls"
          ],
          "state": [
            "htmlData"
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
        "name": "Tips",
        "label": "Tips",
        "dir": "src/components/APM/Tips.js",
        "type": "自研组件",
        "file": "src/components/APM/Tips.js",
        "lines": 46,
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
            "Flex",
            "Title",
            "Center",
            "Tip",
            "Carousel"
          ],
          "props": [
            "style",
            "children",
            "msg"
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
        "name": "WoHistory",
        "label": "WoHistory",
        "dir": "src/components/APM/WoHistory.js",
        "type": "自研组件",
        "file": "src/components/APM/WoHistory.js",
        "lines": 178,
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
            "moment",
            "qrcode.react",
            "dva"
          ],
          "elements": [],
          "props": [
            "active",
            "uid"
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
        "name": "Description",
        "label": "Description",
        "dir": "src/components/DescriptionList/Description.js",
        "type": "自研组件",
        "file": "src/components/DescriptionList/Description.js",
        "lines": 18,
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
            "classnames",
            "antd"
          ],
          "elements": [
            "Col"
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
        "name": "DescriptionList",
        "label": "列表页",
        "dir": "src/components/DescriptionList/DescriptionList.js",
        "type": "自研组件",
        "file": "src/components/DescriptionList/DescriptionList.js",
        "lines": 22,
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
            "classnames",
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
        "name": "NoticeList",
        "label": "列表页",
        "dir": "src/components/Cart/NoticeList.js",
        "type": "自研组件",
        "file": "src/components/Cart/NoticeList.js",
        "lines": 68,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "NoticeList",
            "default"
          ],
          "imports": [
            "react",
            "antd",
            "classnames"
          ],
          "elements": [
            "List",
            "Popconfirm",
            "Avatar"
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
        "name": "CODE_OF_CONDUCT.md",
        "label": "CODE_OF_CONDUCT（文档）",
        "dir": "CODE_OF_CONDUCT.md",
        "type": "文档",
        "file": "CODE_OF_CONDUCT.md",
        "lines": 47,
        "fileCount": 1,
        "empty": "",
        "pattern": "detail",
        "patternLabel": "详情页",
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
            "Contributor Covenant Code of Conduct",
            "Our Pledge",
            "Our Standards",
            "Our Responsibilities",
            "Scope",
            "Enforcement",
            "Attribution"
          ],
          "entries": [
            "Using welcoming and inclusive language",
            "Being respectful of differing viewpoints and experiences",
            "Gracefully accepting constructive criticism",
            "Focusing on what is best for the community",
            "Showing empathy towards other community members",
            "The use of sexualized language or imagery and unwelcome sexual attention or advances",
            "Trolling, insulting/derogatory comments, and personal or political attacks",
            "Public or private harassment",
            "Publishing others' private information, such as a physical or electronic address, without explicit permission",
            "Other conduct which could reasonably be considered inappropriate in a professional setting"
          ],
          "libs": [],
          "assets": [],
          "dirFiles": []
        }
      },
      {
        "name": "IframeUse",
        "label": "IframeUse",
        "dir": "src/routes/IframeUse",
        "type": "功能目录",
        "file": "src/routes/IframeUse/index.js",
        "lines": 313,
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
            "dva",
            "lodash",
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
              "file": "src/routes/IframeUse/index.js",
              "lines": 313
            }
          ]
        }
      },
      {
        "name": "Monitor",
        "label": "实时监控",
        "dir": "src/routes/Monitor",
        "type": "功能目录",
        "file": "src/routes/Monitor/TubeWatchNew.js",
        "lines": 639,
        "fileCount": 7,
        "empty": "",
        "pattern": "dashboard",
        "patternLabel": "仪表盘",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "CtMrIgs",
            "NmCt",
            "PetCt",
            "Device",
            "default"
          ],
          "imports": [
            "react",
            "moment",
            "lodash",
            "antd",
            "echarts-for-react",
            "dva"
          ],
          "elements": [
            "EchartsCol",
            "Messages",
            "IgsPower",
            "CTInfo",
            "Title",
            "Filter",
            "StatusTable",
            "Popover",
            "Icon",
            "PetSource",
            "PetInfo",
            "GEFadeInOut",
            "CTStatus",
            "Spin",
            "Conent",
            "MsgModal",
            "Exception",
            "RecentDevices",
            "PetCt",
            "NmCt",
            "AlertBlur",
            "CtMrIgs",
            "US",
            "UsPdf",
            "Qrcode"
          ],
          "props": [
            "saved",
            "asset",
            "loading",
            "children",
            "dispatch",
            "oleAlertConfig",
            "qrCodeImage",
            "version",
            "option",
            "zoomed",
            "setZoom",
            "type",
            "titleProps",
            "showDate",
            "html"
          ],
          "state": [
            "zoomed",
            "color"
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
              "file": "src/routes/Monitor/TubeWatchNew.js",
              "lines": 639
            },
            {
              "file": "src/routes/Monitor/EchartsCol.js",
              "lines": 632
            },
            {
              "file": "src/routes/Monitor/CtMrIgs.js",
              "lines": 629
            },
            {
              "file": "src/routes/Monitor/Device.less",
              "lines": 203
            },
            {
              "file": "src/routes/Monitor/EchartsColDouble.js",
              "lines": 198
            },
            {
              "file": "src/routes/Monitor/NmCt.js",
              "lines": 157
            },
            {
              "file": "src/routes/Monitor/PetCt.js",
              "lines": 156
            },
            {
              "file": "src/routes/Monitor/Device.js",
              "lines": 139
            },
            {
              "file": "src/routes/Monitor/Us.js",
              "lines": 82
            },
            {
              "file": "src/routes/Monitor/tubeImage/Rectangle@1x.png",
              "lines": 81
            },
            {
              "file": "src/routes/Monitor/UsPdf.js",
              "lines": 61
            },
            {
              "file": "src/routes/Monitor/PetCt.less",
              "lines": 60
            },
            {
              "file": "src/routes/Monitor/Recent.js",
              "lines": 58
            },
            {
              "file": "src/routes/Monitor/tubeImage/Pointer With Shadow.svg",
              "lines": 34
            },
            {
              "file": "src/routes/Monitor/UsPdf.less",
              "lines": 33
            },
            {
              "file": "src/routes/Monitor/tubeImage/提前预警带背景.svg",
              "lines": 29
            },
            {
              "file": "src/routes/Monitor/tubeImage/更换无忧带背景.svg",
              "lines": 29
            },
            {
              "file": "src/routes/Monitor/tubeImage/稳定连接带背景.svg",
              "lines": 29
            },
            {
              "file": "src/routes/Monitor/tubeImage/Pointer No Shadow.svg",
              "lines": 25
            },
            {
              "file": "src/routes/Monitor/tubeImage/NoRecord_BaiscInfo.svg",
              "lines": 20
            },
            {
              "file": "src/routes/Monitor/tubeImage/NoRecord_ShutDown.svg",
              "lines": 20
            },
            {
              "file": "src/routes/Monitor/tubeImage/tubewatchiamge.gif",
              "lines": 0
            },
            {
              "file": "src/routes/Monitor/tubeImage/静态图标中清.png",
              "lines": 0
            }
          ]
        }
      },
      {
        "name": "Report",
        "label": "报表分析",
        "dir": "src/routes/Report",
        "type": "功能目录",
        "file": "src/routes/Report/index.js",
        "lines": 2603,
        "fileCount": 7,
        "empty": "",
        "pattern": "chart",
        "patternLabel": "图表看板",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "getStyledDivProps1",
            "getStyledDivProps2",
            "DMIDetail",
            "getStaus",
            "GetNoData",
            "getWeeklyStatusColor",
            "smallCard",
            "getMrCard"
          ],
          "imports": [
            "react",
            "antd",
            "echarts-for-react",
            "html2canvas",
            "qrcode.react",
            "moment",
            "query-string",
            "lodash"
          ],
          "elements": [
            "Row",
            "Col",
            "Tag",
            "Icon",
            "GetNoData"
          ],
          "props": [
            "defaultName",
            "category"
          ],
          "state": [
            "week"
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
              "file": "src/routes/Report/index.js",
              "lines": 2603
            },
            {
              "file": "src/routes/Report/json.js",
              "lines": 2064
            },
            {
              "file": "src/routes/Report/ctCardDetail.js",
              "lines": 1840
            },
            {
              "file": "src/routes/Report/DMICard.js",
              "lines": 1572
            },
            {
              "file": "src/routes/Report/NMCard.js",
              "lines": 1560
            },
            {
              "file": "src/routes/Report/defatulCardDetail.js",
              "lines": 1532
            },
            {
              "file": "src/routes/Report/mrCardDetail.js",
              "lines": 1385
            },
            {
              "file": "src/routes/Report/USCard.js",
              "lines": 1052
            },
            {
              "file": "src/routes/Report/report.less",
              "lines": 626
            },
            {
              "file": "src/routes/Report/images/logo_h.png",
              "lines": 582
            },
            {
              "file": "src/routes/Report/images/error.png",
              "lines": 156
            },
            {
              "file": "src/routes/Report/images/success.png",
              "lines": 152
            },
            {
              "file": "src/routes/Report/images/topImage.png",
              "lines": 76
            },
            {
              "file": "src/routes/Report/images/quanxian.jpg",
              "lines": 39
            },
            {
              "file": "src/routes/Report/images/无数据.png",
              "lines": 14
            },
            {
              "file": "src/routes/Report/images/must.svg",
              "lines": 2
            },
            {
              "file": "src/routes/Report/images/point.svg",
              "lines": 2
            },
            {
              "file": "src/routes/Report/images/报告.svg",
              "lines": 1
            }
          ]
        }
      },
      {
        "name": "V4locale",
        "label": "V4locale",
        "dir": "src/routes/V4locale",
        "type": "功能目录",
        "file": "",
        "lines": 0,
        "fileCount": 1,
        "empty": "no-source",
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
          "sections": [],
          "entries": [],
          "libs": [],
          "assets": [],
          "dirFiles": []
        }
      },
      {
        "name": "User",
        "label": "用户 / 账号",
        "dir": "src/routes/User",
        "type": "功能目录",
        "file": "src/routes/User/Download.js",
        "lines": 92,
        "fileCount": 3,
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
            "react-clipboard.js",
            "query-string",
            "antd",
            "dva"
          ],
          "elements": [
            "Alert",
            "FormItem",
            "Icon"
          ],
          "props": [
            "location",
            "form",
            "dispatch",
            "loading",
            "search",
            "login"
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
              "file": "src/routes/User/Login.less",
              "lines": 109
            },
            {
              "file": "src/routes/User/Download.js",
              "lines": 92
            },
            {
              "file": "src/routes/User/Login.js",
              "lines": 80
            },
            {
              "file": "src/routes/User/Token.js",
              "lines": 63
            }
          ]
        }
      },
      {
        "name": "V3",
        "label": "V3",
        "dir": "src/routes/V3",
        "type": "功能目录",
        "file": "src/routes/V3/HeaderCardV3.js",
        "lines": 487,
        "fileCount": 7,
        "empty": "",
        "pattern": "chart",
        "patternLabel": "图表看板",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "EventMsg",
            "CountOfExam",
            "CacheImage",
            "default"
          ],
          "imports": [
            "react",
            "dva",
            "antd",
            "react-router",
            "qrcode.react",
            "query-string",
            "moment",
            "prop-types",
            "core-js",
            "echarts-for-react"
          ],
          "elements": [
            "Row",
            "Col",
            "CacheImage",
            "QRCode",
            "Ev",
            "HeaderTitle",
            "EventBody",
            "ReactEcharts",
            "APMChart",
            "Nothing",
            "Spin"
          ],
          "props": [
            "asset",
            "data",
            "key",
            "saved",
            "list",
            "title",
            "eventLe",
            "listEcharts",
            "height",
            "option",
            "active"
          ],
          "state": [
            "zoomed",
            "query",
            "appId",
            "usData",
            "event1",
            "event2",
            "demoList",
            "nextTime",
            "_v",
            "timer",
            "judge",
            "event",
            "option",
            "res",
            "numbers",
            "url"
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
              "file": "src/routes/V3/HeaderCardV3.js",
              "lines": 487
            },
            {
              "file": "src/routes/V3/CardV3.js",
              "lines": 424
            },
            {
              "file": "src/routes/V3/images/插图.png",
              "lines": 347
            },
            {
              "file": "src/routes/V3/event.less",
              "lines": 339
            },
            {
              "file": "src/routes/V3/PmListV3.js",
              "lines": 316
            },
            {
              "file": "src/routes/V3/images/newpicture.png",
              "lines": 257
            },
            {
              "file": "src/routes/V3/EventMsg.js",
              "lines": 236
            },
            {
              "file": "src/routes/V3/PmechartsV3.js",
              "lines": 222
            },
            {
              "file": "src/routes/V3/CountUS.js",
              "lines": 152
            },
            {
              "file": "src/routes/V3/CacheImage.js",
              "lines": 43
            },
            {
              "file": "src/routes/V3/Nothing.js",
              "lines": 42
            },
            {
              "file": "src/routes/V3/AlertBlurV3.js",
              "lines": 37
            },
            {
              "file": "src/routes/V3/alertBlur.less",
              "lines": 35
            },
            {
              "file": "src/routes/V3/images/green.svg",
              "lines": 18
            },
            {
              "file": "src/routes/V3/images/grey.svg",
              "lines": 18
            },
            {
              "file": "src/routes/V3/images/orange.svg",
              "lines": 18
            },
            {
              "file": "src/routes/V3/images/picture.svg",
              "lines": 18
            },
            {
              "file": "src/routes/V3/images/red.svg",
              "lines": 18
            },
            {
              "file": "src/routes/V3/images/MaintainTwo.svg",
              "lines": 17
            },
            {
              "file": "src/routes/V3/images/Alert.svg",
              "lines": 16
            },
            {
              "file": "src/routes/V3/images/Maintain.svg",
              "lines": 16
            },
            {
              "file": "src/routes/V3/images/Normal.svg",
              "lines": 16
            },
            {
              "file": "src/routes/V3/images/Link.svg",
              "lines": 15
            },
            {
              "file": "src/routes/V3/images/Unlink.svg",
              "lines": 15
            },
            {
              "file": "src/routes/V3/images/new-ico-contract-16.svg",
              "lines": 15
            },
            {
              "file": "src/routes/V3/images/empty.svg",
              "lines": 14
            },
            {
              "file": "src/routes/V3/images/more history.svg",
              "lines": 14
            },
            {
              "file": "src/routes/V3/images/newnow.svg",
              "lines": 14
            },
            {
              "file": "src/routes/V3/images/now.svg",
              "lines": 14
            },
            {
              "file": "src/routes/V3/images/更多工单历史.svg",
              "lines": 14
            },
            {
              "file": "src/routes/V3/images/finish.svg",
              "lines": 12
            },
            {
              "file": "src/routes/V3/images/ico-alert-12.svg",
              "lines": 12
            },
            {
              "file": "src/routes/V3/images/ico-check-circle-12.svg",
              "lines": 12
            },
            {
              "file": "src/routes/V3/images/ico-formerror-12.svg",
              "lines": 12
            },
            {
              "file": "src/routes/V3/images/over.svg",
              "lines": 12
            },
            {
              "file": "src/routes/V3/images/history.svg",
              "lines": 11
            },
            {
              "file": "src/routes/V3/images/ico-contract-16.svg",
              "lines": 11
            },
            {
              "file": "src/routes/V3/images/newhistory.svg",
              "lines": 11
            },
            {
              "file": "src/routes/V3/images/next.svg",
              "lines": 11
            },
            {
              "file": "src/routes/V3/images/nexttime.svg",
              "lines": 11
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
        "Conent",
        "MsgModal",
        "Exception",
        "RecentDevices",
        "PetCt",
        "NmCt",
        "AlertBlur",
        "CtMrIgs",
        "US",
        "UsPdf",
        "Qrcode",
        "Tag",
        "GetNoData",
        "FormItem",
        "CacheImage",
        "QRCode",
        "Ev",
        "HeaderTitle",
        "EventBody",
        "ReactEcharts",
        "APMChart",
        "Nothing"
      ],
      "props": [
        "saved",
        "loading",
        "oleAlertConfig",
        "qrCodeImage",
        "version",
        "option",
        "zoomed",
        "setZoom",
        "type",
        "showDate",
        "html",
        "defaultName",
        "category",
        "location",
        "form",
        "search",
        "key",
        "list",
        "eventLe",
        "listEcharts"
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
        "file": "src/routes/IframeUse/index.js",
        "lines": 313
      },
      {
        "file": "src/routes/Monitor/TubeWatchNew.js",
        "lines": 639
      },
      {
        "file": "src/routes/Monitor/EchartsCol.js",
        "lines": 632
      },
      {
        "file": "src/routes/Monitor/CtMrIgs.js",
        "lines": 629
      },
      {
        "file": "src/routes/Monitor/Device.less",
        "lines": 203
      },
      {
        "file": "src/routes/Monitor/EchartsColDouble.js",
        "lines": 198
      },
      {
        "file": "src/routes/Monitor/NmCt.js",
        "lines": 157
      },
      {
        "file": "src/routes/Monitor/PetCt.js",
        "lines": 156
      },
      {
        "file": "src/routes/Monitor/Device.js",
        "lines": 139
      },
      {
        "file": "src/routes/Monitor/Us.js",
        "lines": 82
      },
      {
        "file": "src/routes/Monitor/tubeImage/Rectangle@1x.png",
        "lines": 81
      },
      {
        "file": "src/routes/Monitor/UsPdf.js",
        "lines": 61
      },
      {
        "file": "src/routes/Monitor/PetCt.less",
        "lines": 60
      },
      {
        "file": "src/routes/Monitor/Recent.js",
        "lines": 58
      },
      {
        "file": "src/routes/Monitor/tubeImage/Pointer With Shadow.svg",
        "lines": 34
      },
      {
        "file": "src/routes/Monitor/UsPdf.less",
        "lines": 33
      },
      {
        "file": "src/routes/Monitor/tubeImage/提前预警带背景.svg",
        "lines": 29
      },
      {
        "file": "src/routes/Monitor/tubeImage/更换无忧带背景.svg",
        "lines": 29
      },
      {
        "file": "src/routes/Monitor/tubeImage/稳定连接带背景.svg",
        "lines": 29
      },
      {
        "file": "src/routes/Monitor/tubeImage/Pointer No Shadow.svg",
        "lines": 25
      },
      {
        "file": "src/routes/Monitor/tubeImage/NoRecord_BaiscInfo.svg",
        "lines": 20
      },
      {
        "file": "src/routes/Monitor/tubeImage/NoRecord_ShutDown.svg",
        "lines": 20
      },
      {
        "file": "src/routes/Monitor/tubeImage/tubewatchiamge.gif",
        "lines": 0
      },
      {
        "file": "src/routes/Monitor/tubeImage/静态图标中清.png",
        "lines": 0
      },
      {
        "file": "src/routes/Report/index.js",
        "lines": 2603
      },
      {
        "file": "src/routes/Report/json.js",
        "lines": 2064
      },
      {
        "file": "src/routes/Report/ctCardDetail.js",
        "lines": 1840
      },
      {
        "file": "src/routes/Report/DMICard.js",
        "lines": 1572
      },
      {
        "file": "src/routes/Report/NMCard.js",
        "lines": 1560
      },
      {
        "file": "src/routes/Report/defatulCardDetail.js",
        "lines": 1532
      },
      {
        "file": "src/routes/Report/mrCardDetail.js",
        "lines": 1385
      },
      {
        "file": "src/routes/Report/USCard.js",
        "lines": 1052
      },
      {
        "file": "src/routes/Report/report.less",
        "lines": 626
      },
      {
        "file": "src/routes/Report/images/logo_h.png",
        "lines": 582
      },
      {
        "file": "src/routes/Report/images/error.png",
        "lines": 156
      },
      {
        "file": "src/routes/Report/images/success.png",
        "lines": 152
      },
      {
        "file": "src/routes/Report/images/topImage.png",
        "lines": 76
      },
      {
        "file": "src/routes/Report/images/quanxian.jpg",
        "lines": 39
      },
      {
        "file": "src/routes/Report/images/无数据.png",
        "lines": 14
      },
      {
        "file": "src/routes/Report/images/must.svg",
        "lines": 2
      },
      {
        "file": "src/routes/Report/images/point.svg",
        "lines": 2
      },
      {
        "file": "src/routes/Report/images/报告.svg",
        "lines": 1
      },
      {
        "file": "src/routes/User/Login.less",
        "lines": 109
      },
      {
        "file": "src/routes/User/Download.js",
        "lines": 92
      },
      {
        "file": "src/routes/User/Login.js",
        "lines": 80
      },
      {
        "file": "src/routes/User/Token.js",
        "lines": 63
      },
      {
        "file": "src/routes/V3/HeaderCardV3.js",
        "lines": 487
      },
      {
        "file": "src/routes/V3/CardV3.js",
        "lines": 424
      },
      {
        "file": "src/routes/V3/images/插图.png",
        "lines": 347
      },
      {
        "file": "src/routes/V3/event.less",
        "lines": 339
      },
      {
        "file": "src/routes/V3/PmListV3.js",
        "lines": 316
      },
      {
        "file": "src/routes/V3/images/newpicture.png",
        "lines": 257
      },
      {
        "file": "src/routes/V3/EventMsg.js",
        "lines": 236
      },
      {
        "file": "src/routes/V3/PmechartsV3.js",
        "lines": 222
      },
      {
        "file": "src/routes/V3/CountUS.js",
        "lines": 152
      },
      {
        "file": "src/routes/V3/CacheImage.js",
        "lines": 43
      },
      {
        "file": "src/routes/V3/Nothing.js",
        "lines": 42
      },
      {
        "file": "src/routes/V3/AlertBlurV3.js",
        "lines": 37
      },
      {
        "file": "src/routes/V3/alertBlur.less",
        "lines": 35
      },
      {
        "file": "src/routes/V3/images/green.svg",
        "lines": 18
      }
    ],
    "confidence": 0,
    "aliases": [
      {
        "key": "sample-pad::DescriptionList",
        "name": "DescriptionList",
        "label": "DescriptionList",
        "path": "",
        "dir": "",
        "modules": 2
      },
      {
        "key": "sample-pad::Cart",
        "name": "Cart",
        "label": "Cart",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "sample-pad::CODE_OF_CONDUCT.md",
        "name": "CODE_OF_CONDUCT.md",
        "label": "CODE_OF_CONDUCT.md",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "sample-pad::src/routes/IframeUse",
        "name": "src/routes/IframeUse",
        "label": "IframeUse",
        "path": "/iframeuse",
        "dir": "src/routes/IframeUse",
        "modules": 1
      },
      {
        "key": "sample-pad::src/routes/Monitor",
        "name": "src/routes/Monitor",
        "label": "Monitor",
        "path": "/monitor",
        "dir": "src/routes/Monitor",
        "modules": 1
      },
      {
        "key": "sample-pad::src/routes/Report",
        "name": "src/routes/Report",
        "label": "Report",
        "path": "/report",
        "dir": "src/routes/Report",
        "modules": 1
      },
      {
        "key": "sample-pad::routes",
        "name": "routes",
        "label": "routes",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "sample-pad::src/routes/User",
        "name": "src/routes/User",
        "label": "User",
        "path": "/user",
        "dir": "src/routes/User",
        "modules": 1
      },
      {
        "key": "sample-pad::src/routes/V3",
        "name": "src/routes/V3",
        "label": "V3",
        "path": "/v3",
        "dir": "src/routes/V3",
        "modules": 1
      }
    ],
    "family": "archive",
    "familyLabel": "源码档案",
    "archive": true
  }
]

/** 按 UI 形态分组，便于页面分区展示 */
export const SAMPLEPAD_BY_PATTERN = SAMPLEPAD_DOMAINS.reduce((acc, d) => {
  const key = d.patternLabel || '通用页面'
  if (!acc[key]) acc[key] = []
  acc[key].push(d)
  return acc
}, {})

/** 查单个业务域（按 key） */
export function SAMPLEPAD_findDomain(key) {
  return SAMPLEPAD_DOMAINS.find((d) => d.key === key) || null
}

export default {
  project: SAMPLEPAD_PROJECT,
  domains: SAMPLEPAD_DOMAINS,
  byPattern: SAMPLEPAD_BY_PATTERN,
}
