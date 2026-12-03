/**
 * data/legacy/volks-saic-backend.js · saic-backend 存量功能内容层
 * ===============================================================
 * 脱敏重实现自存量项目 saic-backend（Vue / Webpack / ECharts / Express / CodeMirror / PDF/Excel）。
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
 * ⚠ 本文件由 scripts/legacy-port-vue.mjs 生成，勿手改；
 *   改数据请改扫描器 / 抽取器后重跑生成器。
 */

/** 项目元信息（来源 / 技术栈 / 规模） */
export const SAICBACKEND_PROJECT = {
  name: "saic-backend",
  slug: "volks-saic-backend",
  stack: ["Vue","Webpack","ECharts","Express","CodeMirror","PDF/Excel"],
  source: "volks",
  sourceLabel: "Volks 素材库",
  description: "A Vue.js admin",
  domainCount: 3,
  moduleCount: 33,
}

/** 业务域清单：每个域是一张能筛选、能增删改的表 */
export const SAICBACKEND_DOMAINS = [
  {
    "key": "volks-saic-backend::views",
    "label": "views",
    "name": "views",
    "page": null,
    "modules": [
      {
        "name": "boardreports",
        "label": "报表分析",
        "dir": "src/views/boardreports",
        "type": "功能目录",
        "file": "src/views/boardreports/aimsetting/index.vue",
        "lines": 336,
        "fileCount": 2,
        "empty": "",
        "pattern": "form-editor",
        "patternLabel": "表单编辑",
        "confidence": 0.5,
        "columnCount": 0,
        "fieldCount": 1,
        "profile": {
          "exports": [
            "aimreach"
          ],
          "imports": [],
          "elements": [
            "el-form",
            "el-form-item",
            "el-date-picker",
            "el-input-number",
            "el-button",
            "el-tabs",
            "el-tab-pane"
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
              "file": "src/views/boardreports/aimsetting/index.vue",
              "lines": 336
            },
            {
              "file": "src/views/boardreports/aimreach/index.vue",
              "lines": 18
            },
            {
              "file": "src/views/boardreports/index.vue",
              "lines": 0
            }
          ]
        }
      },
      {
        "name": "charts",
        "label": "可视化看板",
        "dir": "src/views/charts",
        "type": "功能目录",
        "file": "src/views/charts/index.vue",
        "lines": 8,
        "fileCount": 7,
        "empty": "",
        "pattern": "chart",
        "patternLabel": "图表看板",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "components"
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
              "file": "src/views/charts/cardetails.vue",
              "lines": 29
            },
            {
              "file": "src/views/charts/currentmonth.vue",
              "lines": 28
            },
            {
              "file": "src/views/charts/testdriveorder.vue",
              "lines": 28
            },
            {
              "file": "src/views/charts/customerprofiles.vue",
              "lines": 27
            },
            {
              "file": "src/views/charts/eveningsessionprofile.vue",
              "lines": 27
            },
            {
              "file": "src/views/charts/exhibitiondetails.vue",
              "lines": 27
            },
            {
              "file": "src/views/charts/line.vue",
              "lines": 27
            },
            {
              "file": "src/views/charts/morningsessionprofile.vue",
              "lines": 27
            },
            {
              "file": "src/views/charts/opportunitydetails.vue",
              "lines": 27
            },
            {
              "file": "src/views/charts/orderdetails.vue",
              "lines": 27
            },
            {
              "file": "src/views/charts/phonedetails.vue",
              "lines": 27
            },
            {
              "file": "src/views/charts/reporthomepage.vue",
              "lines": 27
            },
            {
              "file": "src/views/charts/dccoutline.vue",
              "lines": 26
            },
            {
              "file": "src/views/charts/dccoutlineclue.vue",
              "lines": 26
            },
            {
              "file": "src/views/charts/dccoutlineinvoice.vue",
              "lines": 26
            },
            {
              "file": "src/views/charts/dccoutlineorderform.vue",
              "lines": 26
            },
            {
              "file": "src/views/charts/dccoutlineordershop.vue",
              "lines": 26
            },
            {
              "file": "src/views/charts/dccoutlinepocustomer.vue",
              "lines": 26
            },
            {
              "file": "src/views/charts/exchangedetails.vue",
              "lines": 26
            },
            {
              "file": "src/views/charts/extenddetails.vue",
              "lines": 26
            },
            {
              "file": "src/views/charts/insurancedetails.vue",
              "lines": 26
            },
            {
              "file": "src/views/charts/creditdetails.vue",
              "lines": 25
            },
            {
              "file": "src/views/charts/keyboard.vue",
              "lines": 25
            },
            {
              "file": "src/views/charts/keyboard2.vue",
              "lines": 25
            },
            {
              "file": "src/views/charts/mixchart.vue",
              "lines": 25
            },
            {
              "file": "src/views/charts/linestack.vue",
              "lines": 24
            },
            {
              "file": "src/views/charts/index.vue",
              "lines": 8
            }
          ]
        }
      },
      {
        "name": "createYC",
        "label": "createYC",
        "dir": "src/views/createYC",
        "type": "功能目录",
        "file": "src/views/createYC/optionalPackage.vue",
        "lines": 251,
        "fileCount": 3,
        "empty": "",
        "pattern": "form-editor",
        "patternLabel": "表单编辑",
        "confidence": 0.5,
        "columnCount": 0,
        "fieldCount": 7,
        "profile": {
          "exports": [
            "OptionalPack"
          ],
          "imports": [
            "vuex"
          ],
          "elements": [
            "el-dialog",
            "sx-checklist",
            "el-button",
            "el-form",
            "el-row",
            "el-col",
            "el-form-item",
            "el-input",
            "el-radio-group",
            "el-radio",
            "el-select",
            "el-option"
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
              "file": "src/views/createYC/createYC.vue",
              "lines": 2068
            },
            {
              "file": "src/views/createYC/optionalPackage.vue",
              "lines": 251
            },
            {
              "file": "src/views/createYC/CheckList.vue",
              "lines": 100
            }
          ]
        }
      },
      {
        "name": "dashboard",
        "label": "仪表盘",
        "dir": "src/views/dashboard",
        "type": "功能目录",
        "file": "src/views/dashboard/editor/index.vue",
        "lines": 708,
        "fileCount": 5,
        "empty": "",
        "pattern": "dashboard",
        "patternLabel": "仪表盘",
        "confidence": 0.85,
        "columnCount": 5,
        "fieldCount": 6,
        "profile": {
          "exports": [
            "dashboard-default"
          ],
          "imports": [
            "vuex",
            "components"
          ],
          "elements": [
            "el-select",
            "el-option",
            "el-cascader",
            "el-button",
            "el-table",
            "el-table-column",
            "PanThumb",
            "BarPercent",
            "line-chart"
          ],
          "props": [],
          "state": [
            "emptyGif",
            "currentRole",
            "month"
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
              "file": "src/views/dashboard/editor/index.vue",
              "lines": 708
            },
            {
              "file": "src/views/dashboard/default/index.vue",
              "lines": 83
            },
            {
              "file": "src/views/dashboard/editor/monthKpi.vue",
              "lines": 62
            },
            {
              "file": "src/views/dashboard/index.vue",
              "lines": 40
            },
            {
              "file": "src/views/dashboard/editor/articlesChart.vue",
              "lines": 35
            }
          ]
        }
      },
      {
        "name": "dataList",
        "label": "列表页",
        "dir": "src/views/dataList",
        "type": "功能目录",
        "file": "src/views/dataList/index.vue",
        "lines": 704,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.85,
        "columnCount": 5,
        "fieldCount": 5,
        "profile": {
          "exports": [],
          "imports": [],
          "elements": [
            "el-select",
            "el-option",
            "el-cascader",
            "el-button",
            "el-table",
            "el-table-column"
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
              "file": "src/views/dataList/index.vue",
              "lines": 704
            }
          ]
        }
      },
      {
        "name": "errlog",
        "label": "日志",
        "dir": "src/views/errlog",
        "type": "功能目录",
        "file": "src/views/errlog/index.vue",
        "lines": 32,
        "fileCount": 2,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [],
          "elements": [
            "err-code"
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
              "file": "src/views/errlog/index.vue",
              "lines": 32
            },
            {
              "file": "src/views/errlog/errcode.vue",
              "lines": 8
            }
          ]
        }
      },
      {
        "name": "error",
        "label": "error",
        "dir": "src/views/error",
        "type": "功能目录",
        "file": "src/views/error/404.vue",
        "lines": 218,
        "fileCount": 2,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0.2,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "assets"
          ],
          "elements": [
            "el-button",
            "el-row",
            "el-col",
            "router-link",
            "el-dialog"
          ],
          "props": [],
          "state": [
            "errGif",
            "ewizardClap",
            "dialogVisible"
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
              "file": "src/views/error/404.vue",
              "lines": 218
            },
            {
              "file": "src/views/error/401.vue",
              "lines": 84
            }
          ]
        }
      },
      {
        "name": "example",
        "label": "example",
        "dir": "src/views/example",
        "type": "功能目录",
        "file": "src/views/example/table.vue",
        "lines": 349,
        "fileCount": 5,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.95,
        "columnCount": 15,
        "fieldCount": 3,
        "profile": {
          "exports": [
            "drag-table_demo"
          ],
          "imports": [
            "api",
            "sortablejs",
            "components"
          ],
          "elements": [
            "el-input",
            "el-select",
            "el-option",
            "el-button",
            "el-checkbox",
            "el-table",
            "el-table-column",
            "el-tag",
            "wscn-icon-svg",
            "el-checkbox-group",
            "el-form",
            "Sticky",
            "el-dropdown",
            "el-dropdown-menu",
            "el-dropdown-item",
            "el-radio-group",
            "el-radio",
            "el-form-item",
            "el-row",
            "el-col",
            "MDinput",
            "el-tooltip",
            "el-date-picker",
            "Tinymce",
            "Upload"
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
              "file": "src/views/example/table.vue",
              "lines": 349
            },
            {
              "file": "src/views/example/form1.vue",
              "lines": 292
            },
            {
              "file": "src/views/example/dragTable.vue",
              "lines": 218
            },
            {
              "file": "src/views/example/inlineEditTable.vue",
              "lines": 98
            },
            {
              "file": "src/views/example/dynamictable.vue",
              "lines": 40
            }
          ]
        }
      },
      {
        "name": "excel",
        "label": "excel",
        "dir": "src/views/excel",
        "type": "功能目录",
        "file": "src/views/excel/index.vue",
        "lines": 71,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.85,
        "columnCount": 5,
        "fieldCount": 3,
        "profile": {
          "exports": [],
          "imports": [
            "api",
            "vendor"
          ],
          "elements": [
            "el-button",
            "el-table",
            "el-table-column"
          ],
          "props": [],
          "state": [
            "list",
            "listLoading"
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
              "file": "src/views/excel/index.vue",
              "lines": 71
            }
          ]
        }
      },
      {
        "name": "help",
        "label": "help",
        "dir": "src/views/help",
        "type": "功能目录",
        "file": "src/views/help/index.vue",
        "lines": 156,
        "fileCount": 2,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "navList",
            "help"
          ],
          "imports": [],
          "elements": [
            "el-menu",
            "el-submenu",
            "el-menu-item",
            "el-row",
            "el-col",
            "el-card"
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
              "file": "src/views/help/video.js",
              "lines": 458
            },
            {
              "file": "src/views/help/index.vue",
              "lines": 156
            }
          ]
        }
      },
      {
        "name": "introduction",
        "label": "introduction",
        "dir": "src/views/introduction",
        "type": "功能目录",
        "file": "src/views/introduction/index.vue",
        "lines": 737,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.5,
        "columnCount": 0,
        "fieldCount": 6,
        "profile": {
          "exports": [],
          "imports": [],
          "elements": [
            "el-select",
            "el-option",
            "el-cascader",
            "el-button",
            "el-table",
            "el-table-column",
            "el-form",
            "el-form-item"
          ],
          "props": [
            "row"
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
              "file": "src/views/introduction/index.vue",
              "lines": 737
            }
          ]
        }
      },
      {
        "name": "invoice",
        "label": "invoice",
        "dir": "src/views/invoice",
        "type": "功能目录",
        "file": "src/views/invoice/index.vue",
        "lines": 303,
        "fileCount": 2,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0.2,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "invoice"
          ],
          "imports": [
            "vuex"
          ],
          "elements": [
            "el-button"
          ],
          "props": [],
          "state": [
            "userId",
            "pwd",
            "randomId",
            "custAddress",
            "noteFlag"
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
              "file": "src/views/invoice/index.vue",
              "lines": 303
            },
            {
              "file": "src/views/invoice/index2.vue",
              "lines": 130
            }
          ]
        }
      },
      {
        "name": "leads",
        "label": "leads",
        "dir": "src/views/leads",
        "type": "功能目录",
        "file": "src/views/leads/index.vue",
        "lines": 612,
        "fileCount": 2,
        "empty": "",
        "pattern": "dashboard",
        "patternLabel": "仪表盘",
        "confidence": 0.85,
        "columnCount": 5,
        "fieldCount": 5,
        "profile": {
          "exports": [],
          "imports": [
            "assets"
          ],
          "elements": [
            "el-select",
            "el-option",
            "el-cascader",
            "el-button",
            "el-table",
            "el-table-column",
            "el-row",
            "el-col",
            "router-link",
            "el-dialog"
          ],
          "props": [],
          "state": [
            "errGif",
            "ewizardClap",
            "dialogVisible"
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
              "file": "src/views/leads/index.vue",
              "lines": 612
            },
            {
              "file": "src/views/leads/401.vue",
              "lines": 84
            }
          ]
        }
      },
      {
        "name": "login",
        "label": "登录",
        "dir": "src/views/login",
        "type": "功能目录",
        "file": "src/views/login/index.vue",
        "lines": 404,
        "fileCount": 6,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0.2,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "sso"
          ],
          "imports": [
            "vuex",
            "utils",
            "js-md5",
            "store",
            "api"
          ],
          "elements": [
            "el-form",
            "el-form-item",
            "wscn-icon-svg",
            "el-input",
            "el-button",
            "router-link",
            "el-dialog"
          ],
          "props": [],
          "state": [],
          "apis": [
            "http.get",
            "http.post"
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
              "file": "src/views/login/index.vue",
              "lines": 404
            },
            {
              "file": "src/views/login/sso.vue",
              "lines": 305
            },
            {
              "file": "src/views/login/reset.vue",
              "lines": 235
            },
            {
              "file": "src/views/login/sendpwd.vue",
              "lines": 173
            },
            {
              "file": "src/views/login/socialsignin.vue",
              "lines": 69
            },
            {
              "file": "src/views/login/authredirect.vue",
              "lines": 11
            }
          ]
        }
      },
      {
        "name": "order",
        "label": "订单管理",
        "dir": "src/views/order",
        "type": "功能目录",
        "file": "src/views/order/index.vue",
        "lines": 1564,
        "fileCount": 4,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.65,
        "columnCount": 2,
        "fieldCount": 6,
        "profile": {
          "exports": [
            "OrderPopup"
          ],
          "imports": [],
          "elements": [
            "el-dialog",
            "el-form",
            "el-collapse",
            "el-collapse-item",
            "el-row",
            "el-col",
            "el-form-item",
            "el-input",
            "el-radio-group",
            "el-radio",
            "el-select",
            "el-option",
            "el-table",
            "el-table-column"
          ],
          "props": [],
          "state": [
            "isShow",
            "editContent"
          ],
          "apis": [
            "http.get"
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
              "file": "src/views/order/index.vue",
              "lines": 1564
            },
            {
              "file": "src/views/order/orderdetails.vue",
              "lines": 1079
            },
            {
              "file": "src/views/order/popup.vue",
              "lines": 142
            },
            {
              "file": "src/views/order/input.vue",
              "lines": 111
            }
          ]
        }
      },
      {
        "name": "outactive",
        "label": "outactive",
        "dir": "src/views/outactive",
        "type": "功能目录",
        "file": "src/views/outactive/index.vue",
        "lines": 1040,
        "fileCount": 1,
        "empty": "",
        "pattern": "form-editor",
        "patternLabel": "表单编辑",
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
          "dirFiles": [
            {
              "file": "src/views/outactive/index.vue",
              "lines": 1040
            }
          ]
        }
      },
      {
        "name": "output",
        "label": "output",
        "dir": "src/views/output",
        "type": "功能目录",
        "file": "src/views/output/index.vue",
        "lines": 380,
        "fileCount": 3,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.85,
        "columnCount": 5,
        "fieldCount": 1,
        "profile": {
          "exports": [],
          "imports": [
            "vuex"
          ],
          "elements": [
            "el-form",
            "el-row",
            "el-col",
            "el-form-item",
            "el-select",
            "el-option",
            "el-date-picker",
            "el-button",
            "el-radio-group",
            "el-radio-button",
            "el-table",
            "el-table-column",
            "el-pagination"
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
              "file": "src/views/output/index(old).vue",
              "lines": 552
            },
            {
              "file": "src/views/output/index2.vue",
              "lines": 391
            },
            {
              "file": "src/views/output/index.vue",
              "lines": 380
            }
          ]
        }
      },
      {
        "name": "permission",
        "label": "permission",
        "dir": "src/views/permission",
        "type": "功能目录",
        "file": "src/views/permission/index.vue",
        "lines": 454,
        "fileCount": 1,
        "empty": "",
        "pattern": "form-editor",
        "patternLabel": "表单编辑",
        "confidence": 0.5,
        "columnCount": 0,
        "fieldCount": 4,
        "profile": {
          "exports": [],
          "imports": [
            "vuex"
          ],
          "elements": [
            "el-radio-group",
            "el-radio-button",
            "el-input",
            "el-select",
            "el-option",
            "el-button",
            "el-checkbox"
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
              "file": "src/views/permission/index.vue",
              "lines": 454
            }
          ]
        }
      },
      {
        "name": "report",
        "label": "报表分析",
        "dir": "src/views/report",
        "type": "功能目录",
        "file": "src/views/report/index.vue",
        "lines": 639,
        "fileCount": 7,
        "empty": "",
        "pattern": "dashboard",
        "patternLabel": "仪表盘",
        "confidence": 0.85,
        "columnCount": 54,
        "fieldCount": 6,
        "profile": {
          "exports": [],
          "imports": [],
          "elements": [
            "el-dialog",
            "el-table",
            "el-table-column",
            "el-date-picker",
            "el-select",
            "el-option",
            "el-button",
            "sx-targetpopup",
            "el-radio-group",
            "el-radio"
          ],
          "props": [
            "row"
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
              "file": "src/views/report/index.vue",
              "lines": 639
            },
            {
              "file": "src/views/report/customeranaly.vue",
              "lines": 374
            },
            {
              "file": "src/views/report/orderanaly.vue",
              "lines": 364
            },
            {
              "file": "src/views/report/ElecNetAnaly.vue",
              "lines": 360
            },
            {
              "file": "src/views/report/turnoveranaly.vue",
              "lines": 347
            },
            {
              "file": "src/views/report/shopflow.vue",
              "lines": 269
            },
            {
              "file": "src/views/report/outactiveanaly.vue",
              "lines": 262
            },
            {
              "file": "src/views/report/component/trage.vue",
              "lines": 53
            }
          ]
        }
      },
      {
        "name": "rulecreation",
        "label": "rulecreation",
        "dir": "src/views/rulecreation",
        "type": "功能目录",
        "file": "src/views/rulecreation/index.vue",
        "lines": 341,
        "fileCount": 3,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.85,
        "columnCount": 8,
        "fieldCount": 6,
        "profile": {
          "exports": [],
          "imports": [],
          "elements": [
            "el-button",
            "el-table",
            "el-table-column",
            "el-input",
            "el-radio",
            "el-select",
            "el-option",
            "el-dialog",
            "el-checkbox",
            "el-checkbox-group"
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
              "file": "src/views/rulecreation/creatrule.vue",
              "lines": 718
            },
            {
              "file": "src/views/rulecreation/index.vue",
              "lines": 341
            },
            {
              "file": "src/views/rulecreation/people.vue",
              "lines": 249
            }
          ]
        }
      },
      {
        "name": "tabview",
        "label": "tabview",
        "dir": "src/views/tabview",
        "type": "功能目录",
        "file": "src/views/tabview/components/orderTable.vue",
        "lines": 252,
        "fileCount": 7,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.85,
        "columnCount": 13,
        "fieldCount": 13,
        "profile": {
          "exports": [],
          "imports": [
            "vuex"
          ],
          "elements": [
            "el-table",
            "el-table-column",
            "el-form",
            "el-form-item",
            "el-button",
            "sx-leaveshop",
            "el-row",
            "el-col",
            "el-select",
            "el-option",
            "el-input",
            "el-dialog",
            "el-radio"
          ],
          "props": [],
          "state": [
            "list",
            "Cuestate",
            "carInfo",
            "carSeries",
            "carModel",
            "carModelDict",
            "firstInit1",
            "firstInit2",
            "handle"
          ],
          "apis": [
            "http.post"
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
              "file": "src/views/tabview/components/orderTable.vue",
              "lines": 252
            },
            {
              "file": "src/views/tabview/components/callTable.vue",
              "lines": 219
            },
            {
              "file": "src/views/tabview/components/clueTable.vue",
              "lines": 215
            },
            {
              "file": "src/views/tabview/components/trafficTable.vue",
              "lines": 197
            },
            {
              "file": "src/views/tabview/components/carType.vue",
              "lines": 183
            },
            {
              "file": "src/views/tabview/components/failed.vue",
              "lines": 172
            },
            {
              "file": "src/views/tabview/components/dispatch.vue",
              "lines": 141
            },
            {
              "file": "src/views/tabview/components/leaveShop.vue",
              "lines": 76
            },
            {
              "file": "src/views/tabview/index.vue",
              "lines": 1
            }
          ]
        }
      },
      {
        "name": "template",
        "label": "template",
        "dir": "src/views/template",
        "type": "功能目录",
        "file": "src/views/template/Template.vue",
        "lines": 97,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "layout"
          ],
          "imports": [
            "views",
            "store",
            "router",
            "src"
          ],
          "elements": [
            "Sidebar",
            "Navbar",
            "App-main"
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
              "file": "src/views/template/Template.vue",
              "lines": 97
            }
          ]
        }
      },
      {
        "name": "users",
        "label": "用户 / 账号",
        "dir": "src/views/users",
        "type": "功能目录",
        "file": "src/views/users/index.vue",
        "lines": 931,
        "fileCount": 3,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.85,
        "columnCount": 14,
        "fieldCount": 9,
        "profile": {
          "exports": [],
          "imports": [],
          "elements": [
            "el-input",
            "el-select",
            "el-option",
            "el-button",
            "el-table",
            "el-table-column",
            "el-form",
            "el-form-item",
            "el-pagination",
            "el-dialog",
            "el-row",
            "el-col",
            "el-radio"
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
              "file": "src/views/users/index.vue",
              "lines": 931
            },
            {
              "file": "src/views/users/orgDuty.vue",
              "lines": 422
            },
            {
              "file": "src/views/users/duty.vue",
              "lines": 344
            }
          ]
        }
      },
      {
        "name": "yellowcard",
        "label": "yellowcard",
        "dir": "src/views/yellowcard",
        "type": "功能目录",
        "file": "src/views/yellowcard/index.vue",
        "lines": 905,
        "fileCount": 1,
        "empty": "",
        "pattern": "form-editor",
        "patternLabel": "表单编辑",
        "confidence": 0.3,
        "columnCount": 0,
        "fieldCount": 4,
        "profile": {
          "exports": [],
          "imports": [],
          "elements": [
            "el-select",
            "el-option",
            "el-date-picker"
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
              "file": "src/views/yellowcard/index.vue",
              "lines": 905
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
        "label": "KPI"
      },
      {
        "key": "content",
        "label": "解释"
      },
      {
        "key": "name",
        "label": "车系"
      },
      {
        "key": "LiftData",
        "label": "tableTitle"
      },
      {
        "key": "activityOppCnt",
        "label": "活跃潜客"
      },
      {
        "key": "beginOppCnt",
        "label": "期初保有潜客"
      },
      {
        "key": "increaseOppCnt",
        "label": "本月新增潜客"
      },
      {
        "key": "oppSleepCnt",
        "label": "潜客休眠数"
      }
    ],
    "fields": [
      {
        "key": "成交目标",
        "label": "成交目标",
        "type": "number"
      },
      {
        "key": "姓名",
        "label": "姓名",
        "type": "input"
      },
      {
        "key": "性别",
        "label": "性别",
        "type": "radio"
      },
      {
        "key": "意向车系",
        "label": "意向车系",
        "type": "select"
      },
      {
        "key": "车型代码",
        "label": "车型代码",
        "type": "input"
      },
      {
        "key": "购买区分",
        "label": "购买区分",
        "type": "select"
      },
      {
        "key": "购买性质",
        "label": "购买性质",
        "type": "select"
      },
      {
        "key": "评估师",
        "label": "评估师",
        "type": "select"
      }
    ],
    "filters": [
      {
        "key": "成交目标",
        "label": "成交目标",
        "type": "number"
      },
      {
        "key": "姓名",
        "label": "姓名",
        "type": "input"
      },
      {
        "key": "性别",
        "label": "性别",
        "type": "radio"
      },
      {
        "key": "意向车系",
        "label": "意向车系",
        "type": "select"
      }
    ],
    "actions": [
      {
        "label": "设置"
      },
      {
        "label": "取 消"
      },
      {
        "label": "确 定"
      },
      {
        "label": "搜索"
      },
      {
        "label": "新建流量"
      }
    ],
    "options": [],
    "metrics": [
      {
        "label": "apple"
      },
      {
        "label": "banana"
      },
      {
        "label": "orange"
      },
      {
        "label": "apple2"
      },
      {
        "label": "banana2"
      },
      {
        "label": "orange"
      }
    ],
    "rows": [
      {
        "__id": "volks-saic-backend::src/views/report#0",
        "title": "KPI-82",
        "content": "解释-75",
        "name": "示例用户 A",
        "LiftData": "tableTitle-55",
        "activityOppCnt": "活跃潜客-63",
        "beginOppCnt": "期初保有潜客-29",
        "increaseOppCnt": "本月新增潜客-42",
        "oppSleepCnt": "潜客休眠数-79",
        "oppDefeatCnt": "潜客战败数-51",
        "sleepActiveCnt": "休眠激活数-40",
        "defeatActiveCnt": "战败激活数-90",
        "testDriveCnt": "试乘试驾数-31",
        "testDriveRate": "试乘试驾率-12",
        "effectiveOrderCnt": "有效订单数-88",
        "beginOrderCnt": "月初保有订单数-40",
        "increaseOrderCnt": "新增订单数-93",
        "firstOrderCnt": "首次订单数-61",
        "transferOrderCnt": "转化订单数-32",
        "cancelOrderCnt": "退订数-27",
        "cancelOrderRate": "退订率-56",
        "transferOpportunityRate": "潜客转化率-98",
        "beginTransferOrderCnt": "保有潜客转化数-71",
        "beginTransferOrderRate": "保有潜客转化率-12",
        "increaseTransferOrderCnt": "新增潜客转化数-98",
        "increaseTransferOrderRate": "新增潜客转化率-55",
        "channelName": "示例用户 C",
        "leadsTotal": "592",
        "leadsNotDuplicateTotal": "350",
        "leadsIstimelyRate": "7月2日",
        "leadsNetYellowCnt": "网电客源建卡数-29",
        "leadsNetYellowRate": "网电客源建卡率-68",
        "leadsNetWalkinCnt": "网络邀约到店数-61",
        "leadsNetWalkinRate": "网络邀约到店率-38",
        "orderDeliveryCnt": "订单成交数-39",
        "orderDeliveryRate": "订单成交率-70",
        "beginDeliveryCnt": "保有订单成交数-76",
        "beginDeliveryRate": "保有订单成交率-87",
        "increaseDeliveryCnt": "新增订单成交数-51",
        "increaseDeliveryRate": "新增订单成交率-74",
        "userName": "示例用户 A",
        "walkinLeadsTotal": "518",
        "walkinLeadsFirstYellowCnt": "首次到店建卡-84",
        "walkinLeadsFirstYellowRate": "客流建卡率-19",
        "walkinLeadsFirstNotyellowCnt": "首次到店未建卡-65",
        "walkinLeadsNoCarCnt": "非购车及售后等-97",
        "walkinLeadsSrcNetCnt": "网络邀约到店数-61",
        "walkinLeadsSrcEventCnt": "外拓邀约到店数-90",
        "walkinLeadsOrderCnt": "订单后到店-78",
        "walkinLeadsBackCnt": "再回展厅客流数-63",
        "eventLeadsTotal": "404",
        "eventYellowCnt": "外拓建卡数-13",
        "eventYellowRate": "外拓建卡率-42",
        "eventWalkinCnt": "外拓邀约到店数-27",
        "eventWalkinRate": "外拓邀约到店率-32"
      },
      {
        "__id": "volks-saic-backend::src/views/report#1",
        "title": "KPI-99",
        "content": "解释-92",
        "name": "示例用户 C",
        "LiftData": "tableTitle-12",
        "activityOppCnt": "活跃潜客-74",
        "beginOppCnt": "期初保有潜客-34",
        "increaseOppCnt": "本月新增潜客-69",
        "oppSleepCnt": "潜客休眠数-86",
        "oppDefeatCnt": "潜客战败数-22",
        "sleepActiveCnt": "休眠激活数-21",
        "defeatActiveCnt": "战败激活数-21",
        "testDriveCnt": "试乘试驾数-66",
        "testDriveRate": "试乘试驾率-51",
        "effectiveOrderCnt": "有效订单数-87",
        "beginOrderCnt": "月初保有订单数-43",
        "increaseOrderCnt": "新增订单数-58",
        "firstOrderCnt": "首次订单数-60",
        "transferOrderCnt": "转化订单数-53",
        "cancelOrderCnt": "退订数-50",
        "cancelOrderRate": "退订率-55",
        "transferOpportunityRate": "潜客转化率-49",
        "beginTransferOrderCnt": "保有潜客转化数-94",
        "beginTransferOrderRate": "保有潜客转化率-27",
        "increaseTransferOrderCnt": "新增潜客转化数-25",
        "increaseTransferOrderRate": "新增潜客转化率-50",
        "channelName": "示例用户 A",
        "leadsTotal": "655",
        "leadsNotDuplicateTotal": "669",
        "leadsIstimelyRate": "12月21日",
        "leadsNetYellowCnt": "网电客源建卡数-10",
        "leadsNetYellowRate": "网电客源建卡率-45",
        "leadsNetWalkinCnt": "网络邀约到店数-32",
        "leadsNetWalkinRate": "网络邀约到店率-19",
        "orderDeliveryCnt": "订单成交数-32",
        "orderDeliveryRate": "订单成交率-85",
        "beginDeliveryCnt": "保有订单成交数-55",
        "beginDeliveryRate": "保有订单成交率-28",
        "increaseDeliveryCnt": "新增订单成交数-20",
        "increaseDeliveryRate": "新增订单成交率-27",
        "userName": "示例用户 A",
        "walkinLeadsTotal": "865",
        "walkinLeadsFirstYellowCnt": "首次到店建卡-21",
        "walkinLeadsFirstYellowRate": "客流建卡率-24",
        "walkinLeadsFirstNotyellowCnt": "首次到店未建卡-44",
        "walkinLeadsNoCarCnt": "非购车及售后等-94",
        "walkinLeadsSrcNetCnt": "网络邀约到店数-64",
        "walkinLeadsSrcEventCnt": "外拓邀约到店数-25",
        "walkinLeadsOrderCnt": "订单后到店-13",
        "walkinLeadsBackCnt": "再回展厅客流数-16",
        "eventLeadsTotal": "717",
        "eventYellowCnt": "外拓建卡数-44",
        "eventYellowRate": "外拓建卡率-67",
        "eventWalkinCnt": "外拓邀约到店数-42",
        "eventWalkinRate": "外拓邀约到店率-37"
      },
      {
        "__id": "volks-saic-backend::src/views/report#2",
        "title": "KPI-38",
        "content": "解释-77",
        "name": "示例用户 A",
        "LiftData": "tableTitle-49",
        "activityOppCnt": "活跃潜客-41",
        "beginOppCnt": "期初保有潜客-67",
        "increaseOppCnt": "本月新增潜客-88",
        "oppSleepCnt": "潜客休眠数-23",
        "oppDefeatCnt": "潜客战败数-29",
        "sleepActiveCnt": "休眠激活数-20",
        "defeatActiveCnt": "战败激活数-46",
        "testDriveCnt": "试乘试驾数-35",
        "testDriveRate": "试乘试驾率-26",
        "effectiveOrderCnt": "有效订单数-28",
        "beginOrderCnt": "月初保有订单数-40",
        "increaseOrderCnt": "新增订单数-41",
        "firstOrderCnt": "首次订单数-97",
        "transferOrderCnt": "转化订单数-18",
        "cancelOrderCnt": "退订数-37",
        "cancelOrderRate": "退订率-64",
        "transferOpportunityRate": "潜客转化率-64",
        "beginTransferOrderCnt": "保有潜客转化数-71",
        "beginTransferOrderRate": "保有潜客转化率-18",
        "increaseTransferOrderCnt": "新增潜客转化数-40",
        "increaseTransferOrderRate": "新增潜客转化率-61",
        "channelName": "示例用户 C",
        "leadsTotal": "466",
        "leadsNotDuplicateTotal": "148",
        "leadsIstimelyRate": "1月16日",
        "leadsNetYellowCnt": "网电客源建卡数-63",
        "leadsNetYellowRate": "网电客源建卡率-94",
        "leadsNetWalkinCnt": "网络邀约到店数-63",
        "leadsNetWalkinRate": "网络邀约到店率-36",
        "orderDeliveryCnt": "订单成交数-25",
        "orderDeliveryRate": "订单成交率-98",
        "beginDeliveryCnt": "保有订单成交数-90",
        "beginDeliveryRate": "保有订单成交率-15",
        "increaseDeliveryCnt": "新增订单成交数-59",
        "increaseDeliveryRate": "新增订单成交率-68",
        "userName": "示例用户 B",
        "walkinLeadsTotal": "500",
        "walkinLeadsFirstYellowCnt": "首次到店建卡-72",
        "walkinLeadsFirstYellowRate": "客流建卡率-49",
        "walkinLeadsFirstNotyellowCnt": "首次到店未建卡-75",
        "walkinLeadsNoCarCnt": "非购车及售后等-35",
        "walkinLeadsSrcNetCnt": "网络邀约到店数-39",
        "walkinLeadsSrcEventCnt": "外拓邀约到店数-32",
        "walkinLeadsOrderCnt": "订单后到店-94",
        "walkinLeadsBackCnt": "再回展厅客流数-51",
        "eventLeadsTotal": "474",
        "eventYellowCnt": "外拓建卡数-69",
        "eventYellowRate": "外拓建卡率-16",
        "eventWalkinCnt": "外拓邀约到店数-91",
        "eventWalkinRate": "外拓邀约到店率-14"
      },
      {
        "__id": "volks-saic-backend::src/views/report#3",
        "title": "KPI-75",
        "content": "解释-42",
        "name": "示例用户 A",
        "LiftData": "tableTitle-94",
        "activityOppCnt": "活跃潜客-24",
        "beginOppCnt": "期初保有潜客-46",
        "increaseOppCnt": "本月新增潜客-87",
        "oppSleepCnt": "潜客休眠数-42",
        "oppDefeatCnt": "潜客战败数-86",
        "sleepActiveCnt": "休眠激活数-97",
        "defeatActiveCnt": "战败激活数-61",
        "testDriveCnt": "试乘试驾数-70",
        "testDriveRate": "试乘试驾率-27",
        "effectiveOrderCnt": "有效订单数-25",
        "beginOrderCnt": "月初保有订单数-75",
        "increaseOrderCnt": "新增订单数-84",
        "firstOrderCnt": "首次订单数-30",
        "transferOrderCnt": "转化订单数-79",
        "cancelOrderCnt": "退订数-44",
        "cancelOrderRate": "退订率-27",
        "transferOpportunityRate": "潜客转化率-41",
        "beginTransferOrderCnt": "保有潜客转化数-18",
        "beginTransferOrderRate": "保有潜客转化率-93",
        "increaseTransferOrderCnt": "新增潜客转化数-97",
        "increaseTransferOrderRate": "新增潜客转化率-70",
        "channelName": "示例用户 B",
        "leadsTotal": "661",
        "leadsNotDuplicateTotal": "959",
        "leadsIstimelyRate": "2月11日",
        "leadsNetYellowCnt": "网电客源建卡数-42",
        "leadsNetYellowRate": "网电客源建卡率-83",
        "leadsNetWalkinCnt": "网络邀约到店数-96",
        "leadsNetWalkinRate": "网络邀约到店率-79",
        "orderDeliveryCnt": "订单成交数-94",
        "orderDeliveryRate": "订单成交率-79",
        "beginDeliveryCnt": "保有订单成交数-97",
        "beginDeliveryRate": "保有订单成交率-38",
        "increaseDeliveryCnt": "新增订单成交数-80",
        "increaseDeliveryRate": "新增订单成交率-27",
        "userName": "示例用户 C",
        "walkinLeadsTotal": "295",
        "walkinLeadsFirstYellowCnt": "首次到店建卡-89",
        "walkinLeadsFirstYellowRate": "客流建卡率-54",
        "walkinLeadsFirstNotyellowCnt": "首次到店未建卡-24",
        "walkinLeadsNoCarCnt": "非购车及售后等-46",
        "walkinLeadsSrcNetCnt": "网络邀约到店数-46",
        "walkinLeadsSrcEventCnt": "外拓邀约到店数-15",
        "walkinLeadsOrderCnt": "订单后到店-75",
        "walkinLeadsBackCnt": "再回展厅客流数-58",
        "eventLeadsTotal": "383",
        "eventYellowCnt": "外拓建卡数-62",
        "eventYellowRate": "外拓建卡率-29",
        "eventWalkinCnt": "外拓邀约到店数-20",
        "eventWalkinRate": "外拓邀约到店率-15"
      },
      {
        "__id": "volks-saic-backend::src/views/report#4",
        "title": "KPI-82",
        "content": "解释-83",
        "name": "示例用户 A",
        "LiftData": "tableTitle-59",
        "activityOppCnt": "活跃潜客-57",
        "beginOppCnt": "期初保有潜客-79",
        "increaseOppCnt": "本月新增潜客-48",
        "oppSleepCnt": "潜客休眠数-37",
        "oppDefeatCnt": "潜客战败数-47",
        "sleepActiveCnt": "休眠激活数-72",
        "defeatActiveCnt": "战败激活数-66",
        "testDriveCnt": "试乘试驾数-89",
        "testDriveRate": "试乘试驾率-26",
        "effectiveOrderCnt": "有效订单数-74",
        "beginOrderCnt": "月初保有订单数-78",
        "increaseOrderCnt": "新增订单数-41",
        "firstOrderCnt": "首次订单数-37",
        "transferOrderCnt": "转化订单数-36",
        "cancelOrderCnt": "退订数-43",
        "cancelOrderRate": "退订率-44",
        "transferOpportunityRate": "潜客转化率-74",
        "beginTransferOrderCnt": "保有潜客转化数-29",
        "beginTransferOrderRate": "保有潜客转化率-94",
        "increaseTransferOrderCnt": "新增潜客转化数-16",
        "increaseTransferOrderRate": "新增潜客转化率-93",
        "channelName": "示例用户 C",
        "leadsTotal": "96",
        "leadsNotDuplicateTotal": "566",
        "leadsIstimelyRate": "7月22日",
        "leadsNetYellowCnt": "网电客源建卡数-39",
        "leadsNetYellowRate": "网电客源建卡率-18",
        "leadsNetWalkinCnt": "网络邀约到店数-55",
        "leadsNetWalkinRate": "网络邀约到店率-76",
        "orderDeliveryCnt": "订单成交数-43",
        "orderDeliveryRate": "订单成交率-30",
        "beginDeliveryCnt": "保有订单成交数-90",
        "beginDeliveryRate": "保有订单成交率-41",
        "increaseDeliveryCnt": "新增订单成交数-29",
        "increaseDeliveryRate": "新增订单成交率-40",
        "userName": "示例用户 A",
        "walkinLeadsTotal": "370",
        "walkinLeadsFirstYellowCnt": "首次到店建卡-18",
        "walkinLeadsFirstYellowRate": "客流建卡率-67",
        "walkinLeadsFirstNotyellowCnt": "首次到店未建卡-59",
        "walkinLeadsNoCarCnt": "非购车及售后等-61",
        "walkinLeadsSrcNetCnt": "网络邀约到店数-99",
        "walkinLeadsSrcEventCnt": "外拓邀约到店数-84",
        "walkinLeadsOrderCnt": "订单后到店-30",
        "walkinLeadsBackCnt": "再回展厅客流数-67",
        "eventLeadsTotal": "216",
        "eventYellowCnt": "外拓建卡数-35",
        "eventYellowRate": "外拓建卡率-98",
        "eventWalkinCnt": "外拓邀约到店数-99",
        "eventWalkinRate": "外拓邀约到店率-12"
      },
      {
        "__id": "volks-saic-backend::src/views/report#5",
        "title": "KPI-83",
        "content": "解释-40",
        "name": "示例用户 B",
        "LiftData": "tableTitle-38",
        "activityOppCnt": "活跃潜客-10",
        "beginOppCnt": "期初保有潜客-78",
        "increaseOppCnt": "本月新增潜客-83",
        "oppSleepCnt": "潜客休眠数-44",
        "oppDefeatCnt": "潜客战败数-64",
        "sleepActiveCnt": "休眠激活数-65",
        "defeatActiveCnt": "战败激活数-19",
        "testDriveCnt": "试乘试驾数-56",
        "testDriveRate": "试乘试驾率-71",
        "effectiveOrderCnt": "有效订单数-29",
        "beginOrderCnt": "月初保有订单数-99",
        "increaseOrderCnt": "新增订单数-80",
        "firstOrderCnt": "首次订单数-44",
        "transferOrderCnt": "转化订单数-45",
        "cancelOrderCnt": "退订数-80",
        "cancelOrderRate": "退订率-11",
        "transferOpportunityRate": "潜客转化率-39",
        "beginTransferOrderCnt": "保有潜客转化数-20",
        "beginTransferOrderRate": "保有潜客转化率-67",
        "increaseTransferOrderCnt": "新增潜客转化数-95",
        "increaseTransferOrderRate": "新增潜客转化率-52",
        "channelName": "示例用户 B",
        "leadsTotal": "339",
        "leadsNotDuplicateTotal": "101",
        "leadsIstimelyRate": "4月17日",
        "leadsNetYellowCnt": "网电客源建卡数-90",
        "leadsNetYellowRate": "网电客源建卡率-33",
        "leadsNetWalkinCnt": "网络邀约到店数-88",
        "leadsNetWalkinRate": "网络邀约到店率-27",
        "orderDeliveryCnt": "订单成交数-70",
        "orderDeliveryRate": "订单成交率-79",
        "beginDeliveryCnt": "保有订单成交数-35",
        "beginDeliveryRate": "保有订单成交率-88",
        "increaseDeliveryCnt": "新增订单成交数-94",
        "increaseDeliveryRate": "新增订单成交率-53",
        "userName": "示例用户 A",
        "walkinLeadsTotal": "441",
        "walkinLeadsFirstYellowCnt": "首次到店建卡-19",
        "walkinLeadsFirstYellowRate": "客流建卡率-26",
        "walkinLeadsFirstNotyellowCnt": "首次到店未建卡-46",
        "walkinLeadsNoCarCnt": "非购车及售后等-66",
        "walkinLeadsSrcNetCnt": "网络邀约到店数-42",
        "walkinLeadsSrcEventCnt": "外拓邀约到店数-37",
        "walkinLeadsOrderCnt": "订单后到店-65",
        "walkinLeadsBackCnt": "再回展厅客流数-24",
        "eventLeadsTotal": "45",
        "eventYellowCnt": "外拓建卡数-42",
        "eventYellowRate": "外拓建卡率-59",
        "eventWalkinCnt": "外拓邀约到店数-98",
        "eventWalkinRate": "外拓邀约到店率-73"
      },
      {
        "__id": "volks-saic-backend::src/views/report#6",
        "title": "KPI-82",
        "content": "解释-71",
        "name": "示例用户 C",
        "LiftData": "tableTitle-73",
        "activityOppCnt": "活跃潜客-97",
        "beginOppCnt": "期初保有潜客-89",
        "increaseOppCnt": "本月新增潜客-36",
        "oppSleepCnt": "潜客休眠数-57",
        "oppDefeatCnt": "潜客战败数-19",
        "sleepActiveCnt": "休眠激活数-92",
        "defeatActiveCnt": "战败激活数-48",
        "testDriveCnt": "试乘试驾数-45",
        "testDriveRate": "试乘试驾率-38",
        "effectiveOrderCnt": "有效订单数-54",
        "beginOrderCnt": "月初保有订单数-96",
        "increaseOrderCnt": "新增订单数-77",
        "firstOrderCnt": "首次订单数-71",
        "transferOrderCnt": "转化订单数-78",
        "cancelOrderCnt": "退订数-27",
        "cancelOrderRate": "退订率-90",
        "transferOpportunityRate": "潜客转化率-54",
        "beginTransferOrderCnt": "保有潜客转化数-67",
        "beginTransferOrderRate": "保有潜客转化率-70",
        "increaseTransferOrderCnt": "新增潜客转化数-38",
        "increaseTransferOrderRate": "新增潜客转化率-37",
        "channelName": "示例用户 B",
        "leadsTotal": "586",
        "leadsNotDuplicateTotal": "660",
        "leadsIstimelyRate": "5月12日",
        "leadsNetYellowCnt": "网电客源建卡数-91",
        "leadsNetYellowRate": "网电客源建卡率-66",
        "leadsNetWalkinCnt": "网络邀约到店数-27",
        "leadsNetWalkinRate": "网络邀约到店率-74",
        "orderDeliveryCnt": "订单成交数-17",
        "orderDeliveryRate": "订单成交率-22",
        "beginDeliveryCnt": "保有订单成交数-72",
        "beginDeliveryRate": "保有订单成交率-75",
        "increaseDeliveryCnt": "新增订单成交数-37",
        "increaseDeliveryRate": "新增订单成交率-26",
        "userName": "示例用户 C",
        "walkinLeadsTotal": "236",
        "walkinLeadsFirstYellowCnt": "首次到店建卡-24",
        "walkinLeadsFirstYellowRate": "客流建卡率-79",
        "walkinLeadsFirstNotyellowCnt": "首次到店未建卡-51",
        "walkinLeadsNoCarCnt": "非购车及售后等-69",
        "walkinLeadsSrcNetCnt": "网络邀约到店数-31",
        "walkinLeadsSrcEventCnt": "外拓邀约到店数-16",
        "walkinLeadsOrderCnt": "订单后到店-72",
        "walkinLeadsBackCnt": "再回展厅客流数-85",
        "eventLeadsTotal": "34",
        "eventYellowCnt": "外拓建卡数-49",
        "eventYellowRate": "外拓建卡率-92",
        "eventWalkinCnt": "外拓邀约到店数-99",
        "eventWalkinRate": "外拓邀约到店率-34"
      },
      {
        "__id": "volks-saic-backend::src/views/report#7",
        "title": "KPI-63",
        "content": "解释-60",
        "name": "示例用户 A",
        "LiftData": "tableTitle-30",
        "activityOppCnt": "活跃潜客-14",
        "beginOppCnt": "期初保有潜客-44",
        "increaseOppCnt": "本月新增潜客-25",
        "oppSleepCnt": "潜客休眠数-90",
        "oppDefeatCnt": "潜客战败数-88",
        "sleepActiveCnt": "休眠激活数-87",
        "defeatActiveCnt": "战败激活数-21",
        "testDriveCnt": "试乘试驾数-16",
        "testDriveRate": "试乘试驾率-25",
        "effectiveOrderCnt": "有效订单数-95",
        "beginOrderCnt": "月初保有订单数-45",
        "increaseOrderCnt": "新增订单数-82",
        "firstOrderCnt": "首次订单数-34",
        "transferOrderCnt": "转化订单数-63",
        "cancelOrderCnt": "退订数-68",
        "cancelOrderRate": "退订率-93",
        "transferOpportunityRate": "潜客转化率-55",
        "beginTransferOrderCnt": "保有潜客转化数-84",
        "beginTransferOrderRate": "保有潜客转化率-53",
        "increaseTransferOrderCnt": "新增潜客转化数-41",
        "increaseTransferOrderRate": "新增潜客转化率-52",
        "channelName": "示例用户 C",
        "leadsTotal": "557",
        "leadsNotDuplicateTotal": "543",
        "leadsIstimelyRate": "2月7日",
        "leadsNetYellowCnt": "网电客源建卡数-72",
        "leadsNetYellowRate": "网电客源建卡率-19",
        "leadsNetWalkinCnt": "网络邀约到店数-22",
        "leadsNetWalkinRate": "网络邀约到店率-75",
        "orderDeliveryCnt": "订单成交数-24",
        "orderDeliveryRate": "订单成交率-99",
        "beginDeliveryCnt": "保有订单成交数-53",
        "beginDeliveryRate": "保有订单成交率-34",
        "increaseDeliveryCnt": "新增订单成交数-14",
        "increaseDeliveryRate": "新增订单成交率-97",
        "userName": "示例用户 A",
        "walkinLeadsTotal": "339",
        "walkinLeadsFirstYellowCnt": "首次到店建卡-57",
        "walkinLeadsFirstYellowRate": "客流建卡率-86",
        "walkinLeadsFirstNotyellowCnt": "首次到店未建卡-98",
        "walkinLeadsNoCarCnt": "非购车及售后等-22",
        "walkinLeadsSrcNetCnt": "网络邀约到店数-34",
        "walkinLeadsSrcEventCnt": "外拓邀约到店数-41",
        "walkinLeadsOrderCnt": "订单后到店-95",
        "walkinLeadsBackCnt": "再回展厅客流数-36",
        "eventLeadsTotal": "315",
        "eventYellowCnt": "外拓建卡数-46",
        "eventYellowRate": "外拓建卡率-77",
        "eventWalkinCnt": "外拓邀约到店数-98",
        "eventWalkinRate": "外拓邀约到店率-61"
      }
    ],
    "profile": {
      "exports": [
        "aimreach",
        "OptionalPack",
        "dashboard-default",
        "drag-table_demo",
        "navList",
        "help",
        "invoice",
        "sso",
        "OrderPopup",
        "layout"
      ],
      "imports": [
        "components",
        "vuex",
        "assets",
        "api",
        "sortablejs",
        "vendor",
        "utils",
        "js-md5",
        "store",
        "views",
        "router",
        "src"
      ],
      "elements": [
        "el-form",
        "el-form-item",
        "el-date-picker",
        "el-input-number",
        "el-button",
        "el-tabs",
        "el-tab-pane",
        "el-dialog",
        "sx-checklist",
        "el-row",
        "el-col",
        "el-input",
        "el-radio-group",
        "el-radio",
        "el-select",
        "el-option",
        "el-cascader",
        "el-table",
        "el-table-column",
        "PanThumb",
        "BarPercent",
        "line-chart",
        "err-code",
        "router-link",
        "el-checkbox",
        "el-tag",
        "wscn-icon-svg",
        "el-checkbox-group",
        "Sticky",
        "el-dropdown",
        "el-dropdown-menu",
        "el-dropdown-item"
      ],
      "props": [
        "row"
      ],
      "state": [
        "emptyGif",
        "currentRole",
        "month",
        "errGif",
        "ewizardClap",
        "dialogVisible",
        "list",
        "listLoading",
        "userId",
        "pwd",
        "randomId",
        "custAddress",
        "noteFlag",
        "isShow",
        "editContent",
        "Cuestate",
        "carInfo",
        "carSeries",
        "carModel",
        "carModelDict",
        "firstInit1",
        "firstInit2",
        "handle"
      ],
      "apis": [
        "http.get",
        "http.post"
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
        "file": "src/views/boardreports/aimsetting/index.vue",
        "lines": 336
      },
      {
        "file": "src/views/boardreports/aimreach/index.vue",
        "lines": 18
      },
      {
        "file": "src/views/boardreports/index.vue",
        "lines": 0
      },
      {
        "file": "src/views/charts/cardetails.vue",
        "lines": 29
      },
      {
        "file": "src/views/charts/currentmonth.vue",
        "lines": 28
      },
      {
        "file": "src/views/charts/testdriveorder.vue",
        "lines": 28
      },
      {
        "file": "src/views/charts/customerprofiles.vue",
        "lines": 27
      },
      {
        "file": "src/views/charts/eveningsessionprofile.vue",
        "lines": 27
      },
      {
        "file": "src/views/charts/exhibitiondetails.vue",
        "lines": 27
      },
      {
        "file": "src/views/charts/line.vue",
        "lines": 27
      },
      {
        "file": "src/views/charts/morningsessionprofile.vue",
        "lines": 27
      },
      {
        "file": "src/views/charts/opportunitydetails.vue",
        "lines": 27
      },
      {
        "file": "src/views/charts/orderdetails.vue",
        "lines": 27
      },
      {
        "file": "src/views/charts/phonedetails.vue",
        "lines": 27
      },
      {
        "file": "src/views/charts/reporthomepage.vue",
        "lines": 27
      },
      {
        "file": "src/views/charts/dccoutline.vue",
        "lines": 26
      },
      {
        "file": "src/views/charts/dccoutlineclue.vue",
        "lines": 26
      },
      {
        "file": "src/views/charts/dccoutlineinvoice.vue",
        "lines": 26
      },
      {
        "file": "src/views/charts/dccoutlineorderform.vue",
        "lines": 26
      },
      {
        "file": "src/views/charts/dccoutlineordershop.vue",
        "lines": 26
      },
      {
        "file": "src/views/charts/dccoutlinepocustomer.vue",
        "lines": 26
      },
      {
        "file": "src/views/charts/exchangedetails.vue",
        "lines": 26
      },
      {
        "file": "src/views/charts/extenddetails.vue",
        "lines": 26
      },
      {
        "file": "src/views/charts/insurancedetails.vue",
        "lines": 26
      },
      {
        "file": "src/views/charts/creditdetails.vue",
        "lines": 25
      },
      {
        "file": "src/views/charts/keyboard.vue",
        "lines": 25
      },
      {
        "file": "src/views/charts/keyboard2.vue",
        "lines": 25
      },
      {
        "file": "src/views/charts/mixchart.vue",
        "lines": 25
      },
      {
        "file": "src/views/charts/linestack.vue",
        "lines": 24
      },
      {
        "file": "src/views/charts/index.vue",
        "lines": 8
      },
      {
        "file": "src/views/createYC/createYC.vue",
        "lines": 2068
      },
      {
        "file": "src/views/createYC/optionalPackage.vue",
        "lines": 251
      },
      {
        "file": "src/views/createYC/CheckList.vue",
        "lines": 100
      },
      {
        "file": "src/views/dashboard/editor/index.vue",
        "lines": 708
      },
      {
        "file": "src/views/dashboard/default/index.vue",
        "lines": 83
      },
      {
        "file": "src/views/dashboard/editor/monthKpi.vue",
        "lines": 62
      },
      {
        "file": "src/views/dashboard/index.vue",
        "lines": 40
      },
      {
        "file": "src/views/dashboard/editor/articlesChart.vue",
        "lines": 35
      },
      {
        "file": "src/views/dataList/index.vue",
        "lines": 704
      },
      {
        "file": "src/views/errlog/index.vue",
        "lines": 32
      },
      {
        "file": "src/views/errlog/errcode.vue",
        "lines": 8
      },
      {
        "file": "src/views/error/404.vue",
        "lines": 218
      },
      {
        "file": "src/views/error/401.vue",
        "lines": 84
      },
      {
        "file": "src/views/example/table.vue",
        "lines": 349
      },
      {
        "file": "src/views/example/form1.vue",
        "lines": 292
      },
      {
        "file": "src/views/example/dragTable.vue",
        "lines": 218
      },
      {
        "file": "src/views/example/inlineEditTable.vue",
        "lines": 98
      },
      {
        "file": "src/views/example/dynamictable.vue",
        "lines": 40
      },
      {
        "file": "src/views/excel/index.vue",
        "lines": 71
      },
      {
        "file": "src/views/help/video.js",
        "lines": 458
      },
      {
        "file": "src/views/help/index.vue",
        "lines": 156
      },
      {
        "file": "src/views/introduction/index.vue",
        "lines": 737
      },
      {
        "file": "src/views/invoice/index.vue",
        "lines": 303
      },
      {
        "file": "src/views/invoice/index2.vue",
        "lines": 130
      },
      {
        "file": "src/views/leads/index.vue",
        "lines": 612
      },
      {
        "file": "src/views/leads/401.vue",
        "lines": 84
      },
      {
        "file": "src/views/login/index.vue",
        "lines": 404
      },
      {
        "file": "src/views/login/sso.vue",
        "lines": 305
      },
      {
        "file": "src/views/login/reset.vue",
        "lines": 235
      },
      {
        "file": "src/views/login/sendpwd.vue",
        "lines": 173
      },
      {
        "file": "src/views/order/index.vue",
        "lines": 1564
      },
      {
        "file": "src/views/outactive/index.vue",
        "lines": 1040
      },
      {
        "file": "src/views/output/index(old).vue",
        "lines": 552
      },
      {
        "file": "src/views/permission/index.vue",
        "lines": 454
      },
      {
        "file": "src/views/report/index.vue",
        "lines": 639
      },
      {
        "file": "src/views/rulecreation/creatrule.vue",
        "lines": 718
      },
      {
        "file": "src/views/tabview/components/orderTable.vue",
        "lines": 252
      },
      {
        "file": "src/views/template/Template.vue",
        "lines": 97
      },
      {
        "file": "src/views/users/index.vue",
        "lines": 931
      },
      {
        "file": "src/views/yellowcard/index.vue",
        "lines": 905
      }
    ],
    "confidence": 0.51
  },
  {
    "key": "volks-saic-backend::src/views/layout",
    "label": "Layout",
    "name": "src/views/layout",
    "page": {
      "path": "/users",
      "rawPath": "/users",
      "name": "Layout",
      "kind": "account",
      "dir": "src/views/layout",
      "from": "route",
      "content": {
        "labels": [],
        "stateKeys": [],
        "actions": [],
        "enums": [],
        "actionFns": [
          "sidebar"
        ],
        "components": []
      }
    },
    "modules": [],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [],
    "fields": [],
    "filters": [],
    "actions": [
      {
        "label": "sidebar",
        "kind": "action"
      }
    ],
    "options": [],
    "metrics": [],
    "rows": [],
    "profile": null,
    "files": [
      {
        "file": "Layout.vue",
        "lines": 0
      }
    ],
    "confidence": 0.6
  },
  {
    "key": "volks-saic-backend::CustomerProfiles",
    "label": "源码档案",
    "name": "源码档案",
    "page": null,
    "modules": [
      {
        "name": "CreditDetails",
        "label": "详情页",
        "dir": "src/components/Charts/CreditDetails.vue",
        "type": "自研组件",
        "file": "src/components/Charts/CreditDetails.vue",
        "lines": 496,
        "fileCount": 1,
        "empty": "",
        "pattern": "chart",
        "patternLabel": "图表看板",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "CreditDetails"
          ],
          "imports": [
            "echarts"
          ],
          "elements": [],
          "props": [],
          "state": [
            "chart",
            "byChannelAmount",
            "audiAmount",
            "seriesNameCn",
            "channelDesc",
            "tmpValue"
          ],
          "apis": [
            "http.get"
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
        "name": "ExchangeDetails",
        "label": "详情页",
        "dir": "src/components/Charts/ExchangeDetails.vue",
        "type": "自研组件",
        "file": "src/components/Charts/ExchangeDetails.vue",
        "lines": 496,
        "fileCount": 1,
        "empty": "",
        "pattern": "chart",
        "patternLabel": "图表看板",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "ExchangeDetails"
          ],
          "imports": [
            "echarts"
          ],
          "elements": [],
          "props": [],
          "state": [
            "chart",
            "byChannelAmount",
            "audiAmount",
            "seriesNameCn",
            "channelDesc",
            "tmpValue"
          ],
          "apis": [
            "http.get"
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
        "name": "ExhibitionDetails",
        "label": "详情页",
        "dir": "src/components/Charts/ExhibitionDetails.vue",
        "type": "自研组件",
        "file": "src/components/Charts/ExhibitionDetails.vue",
        "lines": 496,
        "fileCount": 1,
        "empty": "",
        "pattern": "chart",
        "patternLabel": "图表看板",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "ExhibitionDetails"
          ],
          "imports": [
            "echarts"
          ],
          "elements": [],
          "props": [],
          "state": [
            "chart",
            "byChannelAmount",
            "audiAmount",
            "seriesNameCn",
            "channelDesc",
            "tmpValue"
          ],
          "apis": [
            "http.get"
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
        "name": "ExtendDetails",
        "label": "详情页",
        "dir": "src/components/Charts/ExtendDetails.vue",
        "type": "自研组件",
        "file": "src/components/Charts/ExtendDetails.vue",
        "lines": 496,
        "fileCount": 1,
        "empty": "",
        "pattern": "chart",
        "patternLabel": "图表看板",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "ExtendDetails"
          ],
          "imports": [
            "echarts"
          ],
          "elements": [],
          "props": [],
          "state": [
            "chart",
            "byChannelAmount",
            "audiAmount",
            "seriesNameCn",
            "channelDesc",
            "tmpValue"
          ],
          "apis": [
            "http.get"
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
        "name": "InsuranceDetails",
        "label": "详情页",
        "dir": "src/components/Charts/InsuranceDetails.vue",
        "type": "自研组件",
        "file": "src/components/Charts/InsuranceDetails.vue",
        "lines": 496,
        "fileCount": 1,
        "empty": "",
        "pattern": "chart",
        "patternLabel": "图表看板",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "InsuranceDetails"
          ],
          "imports": [
            "echarts"
          ],
          "elements": [],
          "props": [],
          "state": [
            "chart",
            "byChannelAmount",
            "audiAmount",
            "seriesNameCn",
            "channelDesc",
            "tmpValue"
          ],
          "apis": [
            "http.get"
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
        "name": "PhoneDetails",
        "label": "详情页",
        "dir": "src/components/Charts/PhoneDetails.vue",
        "type": "自研组件",
        "file": "src/components/Charts/PhoneDetails.vue",
        "lines": 496,
        "fileCount": 1,
        "empty": "",
        "pattern": "chart",
        "patternLabel": "图表看板",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "PhoneDetails"
          ],
          "imports": [
            "echarts"
          ],
          "elements": [],
          "props": [],
          "state": [
            "chart",
            "byChannelAmount",
            "audiAmount",
            "seriesNameCn",
            "channelDesc",
            "tmpValue"
          ],
          "apis": [
            "http.get"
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
        "name": "Pane",
        "label": "Pane",
        "dir": "src/components/SplitPane/Pane.vue",
        "type": "自研组件",
        "file": "src/components/SplitPane/Pane.vue",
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
            "Pane"
          ],
          "imports": [],
          "elements": [],
          "props": [],
          "state": [
            "classes",
            "percent"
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
        "name": "Resizer",
        "label": "Resizer",
        "dir": "src/components/SplitPane/Resizer.vue",
        "type": "自研组件",
        "file": "src/components/SplitPane/Resizer.vue",
        "lines": 72,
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
          "state": [
            "classes"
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
        "name": "index.html",
        "label": "首页 / 工作台",
        "dir": "index.html",
        "type": "单页",
        "file": "index.html",
        "lines": 37,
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
          "elements": [
            "META"
          ],
          "props": [],
          "state": [],
          "apis": [],
          "functions": [],
          "classes": [],
          "routes": [],
          "sections": [
            "大众e销"
          ],
          "entries": [],
          "libs": [],
          "assets": [
            "../saic-bankend/favicon.ico",
            "./static/jquery-3.2.1/jquery-3.2.1.min.js",
            "https://code.jquery.com/jquery-3.2.1.min.js",
            "static/tinymce1.3/tinymce.min.js"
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
    "files": [],
    "confidence": 0,
    "aliases": [
      {
        "key": "volks-saic-backend::SplitPane",
        "name": "SplitPane",
        "label": "SplitPane",
        "path": "",
        "dir": "",
        "modules": 2
      },
      {
        "key": "volks-saic-backend::index.html",
        "name": "index.html",
        "label": "index.html",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "volks-saic-backend::OrderDetails",
        "name": "订单",
        "label": "订单",
        "path": "/orderdetails",
        "dir": "",
        "modules": 0
      },
      {
        "key": "volks-saic-backend::CustomerProfiles",
        "name": "账户与个人中心",
        "label": "账户与个人中心",
        "path": "/customerprofiles",
        "dir": "",
        "modules": 0
      },
      {
        "key": "volks-saic-backend::authRedirect",
        "name": "authRedirect",
        "label": "authRedirect",
        "path": "/authredirect",
        "dir": "",
        "modules": 0
      },
      {
        "key": "volks-saic-backend::CarDetails",
        "name": "CarDetails",
        "label": "CarDetails",
        "path": "/cardetails",
        "dir": "",
        "modules": 0
      },
      {
        "key": "volks-saic-backend::CreditDetails",
        "name": "CreditDetails",
        "label": "CreditDetails",
        "path": "/creditdetails",
        "dir": "",
        "modules": 0
      },
      {
        "key": "volks-saic-backend::CurrentMonth",
        "name": "CurrentMonth",
        "label": "CurrentMonth",
        "path": "/currentmonth",
        "dir": "",
        "modules": 0
      },
      {
        "key": "volks-saic-backend::DCCoutline",
        "name": "DCCoutline",
        "label": "DCCoutline",
        "path": "/dccoutline",
        "dir": "",
        "modules": 0
      },
      {
        "key": "volks-saic-backend::DCCoutlineClue",
        "name": "DCCoutlineClue",
        "label": "DCCoutlineClue",
        "path": "/dccoutlineclue",
        "dir": "",
        "modules": 0
      },
      {
        "key": "volks-saic-backend::Err401",
        "name": "Err401",
        "label": "Err401",
        "path": "/401",
        "dir": "",
        "modules": 0
      },
      {
        "key": "volks-saic-backend::Err404",
        "name": "Err404",
        "label": "Err404",
        "path": "/404",
        "dir": "",
        "modules": 0
      },
      {
        "key": "volks-saic-backend::ExchangeDetails",
        "name": "ExchangeDetails",
        "label": "ExchangeDetails",
        "path": "/exchangedetails",
        "dir": "",
        "modules": 0
      },
      {
        "key": "volks-saic-backend::ExhibitionDetails",
        "name": "ExhibitionDetails",
        "label": "ExhibitionDetails",
        "path": "/exhibitiondetails",
        "dir": "",
        "modules": 0
      },
      {
        "key": "volks-saic-backend::ExtendDetails",
        "name": "ExtendDetails",
        "label": "ExtendDetails",
        "path": "/extenddetails",
        "dir": "",
        "modules": 0
      },
      {
        "key": "volks-saic-backend::InsuranceDetails",
        "name": "InsuranceDetails",
        "label": "InsuranceDetails",
        "path": "/insurancedetails",
        "dir": "",
        "modules": 0
      },
      {
        "key": "volks-saic-backend::OpportunityDetails",
        "name": "OpportunityDetails",
        "label": "OpportunityDetails",
        "path": "/opportunitydetails",
        "dir": "",
        "modules": 0
      },
      {
        "key": "volks-saic-backend::PhoneDetails",
        "name": "PhoneDetails",
        "label": "PhoneDetails",
        "path": "/phonedetails",
        "dir": "",
        "modules": 0
      },
      {
        "key": "volks-saic-backend::reportHomePage",
        "name": "reportHomePage",
        "label": "reportHomePage",
        "path": "/charts",
        "dir": "",
        "modules": 0
      },
      {
        "key": "volks-saic-backend::reset",
        "name": "reset",
        "label": "reset",
        "path": "/reset",
        "dir": "",
        "modules": 0
      },
      {
        "key": "volks-saic-backend::sendPWD",
        "name": "sendPWD",
        "label": "sendPWD",
        "path": "/sendpwd",
        "dir": "",
        "modules": 0
      },
      {
        "key": "volks-saic-backend::sso",
        "name": "sso",
        "label": "sso",
        "path": "/login",
        "dir": "",
        "modules": 0
      }
    ],
    "family": "archive",
    "familyLabel": "源码档案",
    "archive": true
  }
]

/** 按 UI 形态分组，便于页面分区展示 */
export const SAICBACKEND_BY_PATTERN = SAICBACKEND_DOMAINS.reduce((acc, d) => {
  const key = d.patternLabel || '通用页面'
  if (!acc[key]) acc[key] = []
  acc[key].push(d)
  return acc
}, {})

/** 查单个业务域（按 key） */
export function SAICBACKEND_findDomain(key) {
  return SAICBACKEND_DOMAINS.find((d) => d.key === key) || null
}

export default {
  project: SAICBACKEND_PROJECT,
  domains: SAICBACKEND_DOMAINS,
  byPattern: SAICBACKEND_BY_PATTERN,
}
