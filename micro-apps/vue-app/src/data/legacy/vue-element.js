/**
 * data/legacy/vue-element.js · vue-element 存量功能内容层
 * ===============================================================
 * 脱敏重实现自存量项目 vue-element（Vue / ECharts / CodeMirror / PDF/Excel）。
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
export const VUEELEMENT_PROJECT = {
  name: "vue-element",
  slug: "vue-element",
  stack: ["Vue","ECharts","CodeMirror","PDF/Excel"],
  source: "volks",
  sourceLabel: "Volks 素材库",
  description: "A magical vue admin. An out-of-box UI solution for enterprise applications. Newest development stack of vue. Lots of awesome features",
  domainCount: 9,
  moduleCount: 65,
}

/** 业务域清单：每个域是一张能筛选、能增删改的表 */
export const VUEELEMENT_DOMAINS = [
  {
    "key": "vue-element::views",
    "label": "views",
    "name": "views",
    "page": null,
    "modules": [
      {
        "name": "charts",
        "label": "可视化看板",
        "dir": "src/views/charts",
        "type": "功能目录",
        "file": "src/views/charts/keyboard.vue",
        "lines": 24,
        "fileCount": 3,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "KeyboardChart"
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
          "dirFiles": [
            {
              "file": "src/views/charts/keyboard.vue",
              "lines": 24
            },
            {
              "file": "src/views/charts/line.vue",
              "lines": 24
            },
            {
              "file": "src/views/charts/mix-chart.vue",
              "lines": 24
            }
          ]
        }
      },
      {
        "name": "clipboard",
        "label": "可视化看板",
        "dir": "src/views/clipboard",
        "type": "功能目录",
        "file": "src/views/clipboard/index.vue",
        "lines": 50,
        "fileCount": 1,
        "empty": "",
        "pattern": "form-editor",
        "patternLabel": "表单编辑",
        "confidence": 0.5,
        "columnCount": 0,
        "fieldCount": 3,
        "profile": {
          "exports": [
            "ClipboardDemo"
          ],
          "imports": [],
          "elements": [
            "el-tabs",
            "el-tab-pane",
            "el-input",
            "el-button"
          ],
          "props": [],
          "state": [
            "activeName",
            "inputData"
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
              "file": "src/views/clipboard/index.vue",
              "lines": 50
            }
          ]
        }
      },
      {
        "name": "components-demo",
        "label": "示例",
        "dir": "src/views/components-demo",
        "type": "功能目录",
        "file": "src/views/components-demo/count-to.vue",
        "lines": 219,
        "fileCount": 7,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.65,
        "columnCount": 3,
        "fieldCount": 2,
        "profile": {
          "exports": [
            "CountToDemo"
          ],
          "imports": [
            "vue-count-to",
            "vue-splitpane"
          ],
          "elements": [
            "count-to",
            "el-row",
            "el-card",
            "el-col",
            "router-link",
            "el-form",
            "el-form-item",
            "md-input",
            "pan-thumb",
            "el-button",
            "dropdown-menu",
            "el-dropdown",
            "el-dropdown-menu",
            "el-checkbox-group",
            "el-checkbox",
            "el-input",
            "el-date-picker",
            "el-tag",
            "markdown-editor",
            "el-alert",
            "split-pane",
            "Kanban"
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
              "file": "src/views/components-demo/count-to.vue",
              "lines": 219
            },
            {
              "file": "src/views/components-demo/mixin.vue",
              "lines": 170
            },
            {
              "file": "src/views/components-demo/back-to-top.vue",
              "lines": 155
            },
            {
              "file": "src/views/components-demo/sticky.vue",
              "lines": 136
            },
            {
              "file": "src/views/components-demo/markdown.vue",
              "lines": 102
            },
            {
              "file": "src/views/components-demo/split-pane.vue",
              "lines": 68
            },
            {
              "file": "src/views/components-demo/drag-kanban.vue",
              "lines": 67
            },
            {
              "file": "src/views/components-demo/avatar-upload.vue",
              "lines": 62
            },
            {
              "file": "src/views/components-demo/drag-dialog.vue",
              "lines": 62
            },
            {
              "file": "src/views/components-demo/drag-select.vue",
              "lines": 44
            },
            {
              "file": "src/views/components-demo/dnd-list.vue",
              "lines": 40
            },
            {
              "file": "src/views/components-demo/json-editor.vue",
              "lines": 37
            },
            {
              "file": "src/views/components-demo/tinymce.vue",
              "lines": 37
            },
            {
              "file": "src/views/components-demo/dropzone.vue",
              "lines": 32
            }
          ]
        }
      },
      {
        "name": "documentation",
        "label": "文档",
        "dir": "src/views/documentation",
        "type": "功能目录",
        "file": "src/views/documentation/index.vue",
        "lines": 58,
        "fileCount": 1,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Documentation"
          ],
          "imports": [],
          "elements": [
            "dropdown-menu"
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
              "file": "src/views/documentation/index.vue",
              "lines": 58
            }
          ]
        }
      },
      {
        "name": "error-log",
        "label": "日志",
        "dir": "src/views/error-log",
        "type": "功能目录",
        "file": "src/views/error-log/index.vue",
        "lines": 33,
        "fileCount": 3,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "ErrorLog"
          ],
          "imports": [],
          "elements": [
            "ErrorA",
            "ErrorB"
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
              "file": "src/views/error-log/index.vue",
              "lines": 33
            },
            {
              "file": "src/views/error-log/components/ErrorTestA.vue",
              "lines": 14
            },
            {
              "file": "src/views/error-log/components/ErrorTestB.vue",
              "lines": 12
            }
          ]
        }
      },
      {
        "name": "error-page",
        "label": "error page",
        "dir": "src/views/error-page",
        "type": "功能目录",
        "file": "src/views/error-page/404.vue",
        "lines": 229,
        "fileCount": 2,
        "empty": "",
        "pattern": "dashboard",
        "patternLabel": "仪表盘",
        "confidence": 0.2,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Page404"
          ],
          "imports": [],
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
              "file": "src/views/error-page/404.vue",
              "lines": 229
            },
            {
              "file": "src/views/error-page/401.vue",
              "lines": 100
            }
          ]
        }
      },
      {
        "name": "excel",
        "label": "excel",
        "dir": "src/views/excel",
        "type": "功能目录",
        "file": "src/views/excel/components/BookTypeOption.vue",
        "lines": 40,
        "fileCount": 7,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.55,
        "columnCount": 8,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "ExportExcel"
          ],
          "imports": [],
          "elements": [
            "el-select",
            "el-option",
            "el-radio-group",
            "el-radio",
            "el-input",
            "FilenameOption",
            "AutoWidthOption",
            "BookTypeOption",
            "el-button",
            "el-tag",
            "el-table",
            "el-table-column",
            "upload-excel-component"
          ],
          "props": [],
          "state": [
            "options",
            "list",
            "listLoading",
            "downloadLoading",
            "filename",
            "autoWidth",
            "bookType",
            "multipleSelection",
            "tableData",
            "tableHeader"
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
              "file": "src/views/excel/export-excel.vue",
              "lines": 117
            },
            {
              "file": "src/views/excel/select-excel.vue",
              "lines": 108
            },
            {
              "file": "src/views/excel/merge-header.vue",
              "lines": 102
            },
            {
              "file": "src/views/excel/upload-excel.vue",
              "lines": 43
            },
            {
              "file": "src/views/excel/components/BookTypeOption.vue",
              "lines": 40
            },
            {
              "file": "src/views/excel/components/AutoWidthOption.vue",
              "lines": 35
            },
            {
              "file": "src/views/excel/components/FilenameOption.vue",
              "lines": 28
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
        "lines": 325,
        "fileCount": 3,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0.2,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "SocialSignin"
          ],
          "imports": [],
          "elements": [
            "el-form",
            "el-form-item",
            "svg-icon",
            "el-input",
            "el-tooltip",
            "el-button"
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
              "file": "src/views/login/index.vue",
              "lines": 325
            },
            {
              "file": "src/views/login/components/SocialSignin.vue",
              "lines": 73
            },
            {
              "file": "src/views/login/auth-redirect.vue",
              "lines": 16
            }
          ]
        }
      },
      {
        "name": "nested",
        "label": "nested",
        "dir": "src/views/nested",
        "type": "功能目录",
        "file": "src/views/nested/menu1/index.vue",
        "lines": 8,
        "fileCount": 7,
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
            "el-alert",
            "router-view"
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
              "file": "src/views/nested/menu1/index.vue",
              "lines": 8
            },
            {
              "file": "src/views/nested/menu1/menu1-1/index.vue",
              "lines": 8
            },
            {
              "file": "src/views/nested/menu1/menu1-2/index.vue",
              "lines": 8
            },
            {
              "file": "src/views/nested/menu1/menu1-2/menu1-2-1/index.vue",
              "lines": 6
            },
            {
              "file": "src/views/nested/menu1/menu1-2/menu1-2-2/index.vue",
              "lines": 6
            },
            {
              "file": "src/views/nested/menu1/menu1-3/index.vue",
              "lines": 6
            },
            {
              "file": "src/views/nested/menu2/index.vue",
              "lines": 6
            }
          ]
        }
      },
      {
        "name": "permission",
        "label": "permission",
        "dir": "src/views/permission",
        "type": "功能目录",
        "file": "src/views/permission/role.vue",
        "lines": 271,
        "fileCount": 4,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.55,
        "columnCount": 4,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "DirectivePermission"
          ],
          "imports": [],
          "elements": [
            "el-button",
            "el-table",
            "el-table-column",
            "el-dialog",
            "el-form",
            "el-form-item",
            "el-input",
            "el-tree",
            "switch-roles",
            "el-tag",
            "el-tabs",
            "el-tab-pane",
            "el-radio-group",
            "el-radio-button"
          ],
          "props": [],
          "state": [
            "key"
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
              "file": "src/views/permission/role.vue",
              "lines": 271
            },
            {
              "file": "src/views/permission/directive.vue",
              "lines": 112
            },
            {
              "file": "src/views/permission/components/SwitchRoles.vue",
              "lines": 33
            },
            {
              "file": "src/views/permission/page.vue",
              "lines": 20
            }
          ]
        }
      },
      {
        "name": "profile",
        "label": "用户 / 账号",
        "dir": "src/views/profile",
        "type": "功能目录",
        "file": "src/views/profile/index.vue",
        "lines": 69,
        "fileCount": 5,
        "empty": "",
        "pattern": "form-editor",
        "patternLabel": "表单编辑",
        "confidence": 0.2,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Profile"
          ],
          "imports": [
            "vuex"
          ],
          "elements": [
            "el-row",
            "el-col",
            "user-card",
            "el-card",
            "el-tabs",
            "el-tab-pane",
            "svg-icon",
            "el-carousel",
            "el-carousel-item",
            "pan-thumb",
            "el-progress",
            "el-timeline",
            "el-timeline-item",
            "el-form",
            "el-form-item",
            "el-input",
            "el-button"
          ],
          "props": [],
          "state": [
            "carouselImages",
            "avatarPrefix",
            "carouselPrefix"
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
              "file": "src/views/profile/components/Activity.vue",
              "lines": 186
            },
            {
              "file": "src/views/profile/components/UserCard.vue",
              "lines": 135
            },
            {
              "file": "src/views/profile/index.vue",
              "lines": 69
            },
            {
              "file": "src/views/profile/components/Timeline.vue",
              "lines": 44
            },
            {
              "file": "src/views/profile/components/Account.vue",
              "lines": 39
            }
          ]
        }
      },
      {
        "name": "qiniu",
        "label": "qiniu",
        "dir": "src/views/qiniu",
        "type": "功能目录",
        "file": "src/views/qiniu/upload.vue",
        "lines": 42,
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
            "el-upload"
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
              "file": "src/views/qiniu/upload.vue",
              "lines": 42
            }
          ]
        }
      },
      {
        "name": "redirect",
        "label": "redirect",
        "dir": "src/views/redirect",
        "type": "功能目录",
        "file": "src/views/redirect/index.vue",
        "lines": 13,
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
          "sections": [],
          "entries": [],
          "libs": [],
          "assets": [],
          "dirFiles": [
            {
              "file": "src/views/redirect/index.vue",
              "lines": 13
            }
          ]
        }
      },
      {
        "name": "tab",
        "label": "tab",
        "dir": "src/views/tab",
        "type": "功能目录",
        "file": "src/views/tab/index.vue",
        "lines": 58,
        "fileCount": 2,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 7,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Tab"
          ],
          "imports": [],
          "elements": [
            "el-tag",
            "el-alert",
            "el-tabs",
            "el-tab-pane",
            "keep-alive",
            "tab-pane",
            "el-table",
            "el-table-column",
            "svg-icon"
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
              "file": "src/views/tab/components/TabPane.vue",
              "lines": 104
            },
            {
              "file": "src/views/tab/index.vue",
              "lines": 58
            }
          ]
        }
      },
      {
        "name": "table",
        "label": "table",
        "dir": "src/views/table",
        "type": "功能目录",
        "file": "src/views/table/dynamic-table/index.vue",
        "lines": 25,
        "fileCount": 6,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.55,
        "columnCount": 14,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "DynamicTable"
          ],
          "imports": [
            "sortablejs"
          ],
          "elements": [
            "fixed-thead",
            "unfixed-thead",
            "el-input",
            "el-select",
            "el-option",
            "el-button",
            "el-checkbox",
            "el-table",
            "el-table-column",
            "el-tag",
            "svg-icon",
            "el-dialog",
            "el-form",
            "el-form-item",
            "el-date-picker",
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
              "file": "src/views/table/complex-table.vue",
              "lines": 380
            },
            {
              "file": "src/views/table/drag-table.vue",
              "lines": 154
            },
            {
              "file": "src/views/table/inline-edit-table.vue",
              "lines": 150
            },
            {
              "file": "src/views/table/dynamic-table/components/FixedThead.vue",
              "lines": 63
            },
            {
              "file": "src/views/table/dynamic-table/components/UnfixedThead.vue",
              "lines": 51
            },
            {
              "file": "src/views/table/dynamic-table/index.vue",
              "lines": 25
            }
          ]
        }
      },
      {
        "name": "zip",
        "label": "zip",
        "dir": "src/views/zip",
        "type": "功能目录",
        "file": "src/views/zip/index.vue",
        "lines": 78,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.55,
        "columnCount": 5,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "ExportZip"
          ],
          "imports": [],
          "elements": [
            "el-input",
            "el-button",
            "el-table",
            "el-table-column",
            "el-tag"
          ],
          "props": [],
          "state": [
            "list",
            "listLoading",
            "downloadLoading",
            "filename"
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
              "file": "src/views/zip/index.vue",
              "lines": 78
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
        "label": "ID"
      },
      {
        "key": "Date",
        "label": "Date"
      },
      {
        "key": "Title",
        "label": "Title"
      },
      {
        "key": "Author",
        "label": "Author"
      },
      {
        "key": "Reviewer",
        "label": "Reviewer"
      },
      {
        "key": "Imp",
        "label": "Imp"
      },
      {
        "key": "Readings",
        "label": "Readings"
      },
      {
        "key": "Status",
        "label": "Status"
      }
    ],
    "fields": [
      {
        "key": "f_1",
        "label": "use clipboard  directly",
        "type": "input"
      },
      {
        "key": "f_2",
        "label": "Please input",
        "type": "input"
      },
      {
        "key": "f_3",
        "label": "Please enter the content",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "f_1",
        "label": "use clipboard  directly",
        "type": "input"
      },
      {
        "key": "f_2",
        "label": "Please input",
        "type": "input"
      },
      {
        "key": "f_3",
        "label": "Please enter the content",
        "type": "input"
      }
    ],
    "actions": [
      {
        "label": "copy"
      },
      {
        "label": "返回"
      },
      {
        "label": "Export Excel"
      },
      {
        "label": "Export Selected Items"
      },
      {
        "label": "Export"
      }
    ],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "vue-element::src/views/table#0",
        "id": "ID-1365",
        "Date": "10月15日",
        "Title": "Title-14",
        "Author": "Author-69",
        "Reviewer": "Reviewer-45",
        "Imp": "Imp-88",
        "Readings": "Readings-57",
        "Status": "正常",
        "Actions": "Actions-25",
        "ID": "ID-8293",
        "Importance": "Importance-20",
        "Drag": "Drag-18",
        "name": "示例用户 A",
        "fruit": "fruit-44"
      },
      {
        "__id": "vue-element::src/views/table#1",
        "id": "ID-1412",
        "Date": "11月18日",
        "Title": "Title-47",
        "Author": "Author-72",
        "Reviewer": "Reviewer-80",
        "Imp": "Imp-59",
        "Readings": "Readings-38",
        "Status": "待处理",
        "Actions": "Actions-54",
        "ID": "ID-6971",
        "Importance": "Importance-11",
        "Drag": "Drag-51",
        "name": "示例用户 A",
        "fruit": "fruit-97"
      },
      {
        "__id": "vue-element::src/views/table#2",
        "id": "ID-3019",
        "Date": "4月17日",
        "Title": "Title-12",
        "Author": "Author-53",
        "Reviewer": "Reviewer-49",
        "Imp": "Imp-98",
        "Readings": "Readings-67",
        "Status": "已离线",
        "Actions": "Actions-31",
        "ID": "ID-9947",
        "Importance": "Importance-70",
        "Drag": "Drag-44",
        "name": "示例用户 B",
        "fruit": "fruit-12"
      },
      {
        "__id": "vue-element::src/views/table#3",
        "id": "ID-8992",
        "Date": "1月8日",
        "Title": "Title-57",
        "Author": "Author-62",
        "Reviewer": "Reviewer-70",
        "Imp": "Imp-35",
        "Readings": "Readings-70",
        "Status": "异常",
        "Actions": "Actions-26",
        "ID": "ID-2811",
        "Importance": "Importance-35",
        "Drag": "Drag-21",
        "name": "示例用户 B",
        "fruit": "fruit-37"
      },
      {
        "__id": "vue-element::src/views/table#4",
        "id": "ID-7743",
        "Date": "10月7日",
        "Title": "Title-36",
        "Author": "Author-27",
        "Reviewer": "Reviewer-99",
        "Imp": "Imp-14",
        "Readings": "Readings-87",
        "Status": "正常",
        "Actions": "Actions-19",
        "ID": "ID-7751",
        "Importance": "Importance-96",
        "Drag": "Drag-30",
        "name": "示例用户 B",
        "fruit": "fruit-72"
      },
      {
        "__id": "vue-element::src/views/table#5",
        "id": "ID-4435",
        "Date": "7月10日",
        "Title": "Title-81",
        "Author": "Author-84",
        "Reviewer": "Reviewer-94",
        "Imp": "Imp-67",
        "Readings": "Readings-44",
        "Status": "待处理",
        "Actions": "Actions-74",
        "ID": "ID-4443",
        "Importance": "Importance-17",
        "Drag": "Drag-97",
        "name": "示例用户 A",
        "fruit": "fruit-77"
      },
      {
        "__id": "vue-element::src/views/table#6",
        "id": "ID-6397",
        "Date": "12月1日",
        "Title": "Title-70",
        "Author": "Author-57",
        "Reviewer": "Reviewer-31",
        "Imp": "Imp-54",
        "Readings": "Readings-61",
        "Status": "已离线",
        "Actions": "Actions-57",
        "ID": "ID-9146",
        "Importance": "Importance-78",
        "Drag": "Drag-18",
        "name": "示例用户 B",
        "fruit": "fruit-70"
      },
      {
        "__id": "vue-element::src/views/table#7",
        "id": "ID-7540",
        "Date": "1月20日",
        "Title": "Title-71",
        "Author": "Author-12",
        "Reviewer": "Reviewer-96",
        "Imp": "Imp-71",
        "Readings": "Readings-26",
        "Status": "异常",
        "Actions": "Actions-62",
        "ID": "ID-7548",
        "Importance": "Importance-53",
        "Drag": "Drag-53",
        "name": "示例用户 A",
        "fruit": "fruit-15"
      }
    ],
    "profile": {
      "exports": [
        "KeyboardChart",
        "ClipboardDemo",
        "CountToDemo",
        "Documentation",
        "ErrorLog",
        "Page404",
        "ExportExcel",
        "SocialSignin",
        "DirectivePermission",
        "Profile",
        "Tab",
        "DynamicTable",
        "ExportZip"
      ],
      "imports": [
        "vue-count-to",
        "vue-splitpane",
        "vuex",
        "sortablejs"
      ],
      "elements": [
        "el-tabs",
        "el-tab-pane",
        "el-input",
        "el-button",
        "count-to",
        "el-row",
        "el-card",
        "el-col",
        "router-link",
        "el-form",
        "el-form-item",
        "md-input",
        "pan-thumb",
        "dropdown-menu",
        "el-dropdown",
        "el-dropdown-menu",
        "el-checkbox-group",
        "el-checkbox",
        "el-date-picker",
        "el-tag",
        "markdown-editor",
        "el-alert",
        "split-pane",
        "Kanban",
        "ErrorA",
        "ErrorB",
        "el-dialog",
        "el-select",
        "el-option",
        "el-radio-group",
        "el-radio",
        "FilenameOption"
      ],
      "props": [],
      "state": [
        "activeName",
        "inputData",
        "errGif",
        "ewizardClap",
        "dialogVisible",
        "options",
        "list",
        "listLoading",
        "downloadLoading",
        "filename",
        "autoWidth",
        "bookType",
        "multipleSelection",
        "tableData",
        "tableHeader",
        "key",
        "carouselImages",
        "avatarPrefix",
        "carouselPrefix"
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
        "file": "src/views/charts/keyboard.vue",
        "lines": 24
      },
      {
        "file": "src/views/charts/line.vue",
        "lines": 24
      },
      {
        "file": "src/views/charts/mix-chart.vue",
        "lines": 24
      },
      {
        "file": "src/views/clipboard/index.vue",
        "lines": 50
      },
      {
        "file": "src/views/components-demo/count-to.vue",
        "lines": 219
      },
      {
        "file": "src/views/components-demo/mixin.vue",
        "lines": 170
      },
      {
        "file": "src/views/components-demo/back-to-top.vue",
        "lines": 155
      },
      {
        "file": "src/views/components-demo/sticky.vue",
        "lines": 136
      },
      {
        "file": "src/views/components-demo/markdown.vue",
        "lines": 102
      },
      {
        "file": "src/views/components-demo/split-pane.vue",
        "lines": 68
      },
      {
        "file": "src/views/components-demo/drag-kanban.vue",
        "lines": 67
      },
      {
        "file": "src/views/components-demo/avatar-upload.vue",
        "lines": 62
      },
      {
        "file": "src/views/components-demo/drag-dialog.vue",
        "lines": 62
      },
      {
        "file": "src/views/components-demo/drag-select.vue",
        "lines": 44
      },
      {
        "file": "src/views/components-demo/dnd-list.vue",
        "lines": 40
      },
      {
        "file": "src/views/components-demo/json-editor.vue",
        "lines": 37
      },
      {
        "file": "src/views/components-demo/tinymce.vue",
        "lines": 37
      },
      {
        "file": "src/views/components-demo/dropzone.vue",
        "lines": 32
      },
      {
        "file": "src/views/documentation/index.vue",
        "lines": 58
      },
      {
        "file": "src/views/error-log/index.vue",
        "lines": 33
      },
      {
        "file": "src/views/error-log/components/ErrorTestA.vue",
        "lines": 14
      },
      {
        "file": "src/views/error-log/components/ErrorTestB.vue",
        "lines": 12
      },
      {
        "file": "src/views/error-page/404.vue",
        "lines": 229
      },
      {
        "file": "src/views/error-page/401.vue",
        "lines": 100
      },
      {
        "file": "src/views/excel/export-excel.vue",
        "lines": 117
      },
      {
        "file": "src/views/excel/select-excel.vue",
        "lines": 108
      },
      {
        "file": "src/views/excel/merge-header.vue",
        "lines": 102
      },
      {
        "file": "src/views/excel/upload-excel.vue",
        "lines": 43
      },
      {
        "file": "src/views/excel/components/BookTypeOption.vue",
        "lines": 40
      },
      {
        "file": "src/views/excel/components/AutoWidthOption.vue",
        "lines": 35
      },
      {
        "file": "src/views/excel/components/FilenameOption.vue",
        "lines": 28
      },
      {
        "file": "src/views/login/index.vue",
        "lines": 325
      },
      {
        "file": "src/views/login/components/SocialSignin.vue",
        "lines": 73
      },
      {
        "file": "src/views/login/auth-redirect.vue",
        "lines": 16
      },
      {
        "file": "src/views/nested/menu1/index.vue",
        "lines": 8
      },
      {
        "file": "src/views/nested/menu1/menu1-1/index.vue",
        "lines": 8
      },
      {
        "file": "src/views/nested/menu1/menu1-2/index.vue",
        "lines": 8
      },
      {
        "file": "src/views/nested/menu1/menu1-2/menu1-2-1/index.vue",
        "lines": 6
      },
      {
        "file": "src/views/nested/menu1/menu1-2/menu1-2-2/index.vue",
        "lines": 6
      },
      {
        "file": "src/views/nested/menu1/menu1-3/index.vue",
        "lines": 6
      },
      {
        "file": "src/views/nested/menu2/index.vue",
        "lines": 6
      },
      {
        "file": "src/views/permission/role.vue",
        "lines": 271
      },
      {
        "file": "src/views/permission/directive.vue",
        "lines": 112
      },
      {
        "file": "src/views/permission/components/SwitchRoles.vue",
        "lines": 33
      },
      {
        "file": "src/views/permission/page.vue",
        "lines": 20
      },
      {
        "file": "src/views/profile/components/Activity.vue",
        "lines": 186
      },
      {
        "file": "src/views/profile/components/UserCard.vue",
        "lines": 135
      },
      {
        "file": "src/views/profile/index.vue",
        "lines": 69
      },
      {
        "file": "src/views/profile/components/Timeline.vue",
        "lines": 44
      },
      {
        "file": "src/views/profile/components/Account.vue",
        "lines": 39
      },
      {
        "file": "src/views/qiniu/upload.vue",
        "lines": 42
      },
      {
        "file": "src/views/redirect/index.vue",
        "lines": 13
      },
      {
        "file": "src/views/tab/components/TabPane.vue",
        "lines": 104
      },
      {
        "file": "src/views/tab/index.vue",
        "lines": 58
      },
      {
        "file": "src/views/table/complex-table.vue",
        "lines": 380
      },
      {
        "file": "src/views/table/drag-table.vue",
        "lines": 154
      },
      {
        "file": "src/views/table/inline-edit-table.vue",
        "lines": 150
      },
      {
        "file": "src/views/table/dynamic-table/components/FixedThead.vue",
        "lines": 63
      },
      {
        "file": "src/views/table/dynamic-table/components/UnfixedThead.vue",
        "lines": 51
      },
      {
        "file": "src/views/table/dynamic-table/index.vue",
        "lines": 25
      },
      {
        "file": "src/views/zip/index.vue",
        "lines": 78
      }
    ],
    "confidence": 0.27
  },
  {
    "key": "vue-element::components",
    "label": "components",
    "name": "components",
    "page": null,
    "modules": [
      {
        "name": "AppMain",
        "label": "AppMain",
        "dir": "src/layout/components/AppMain.vue",
        "type": "自研组件",
        "file": "src/layout/components/AppMain.vue",
        "lines": 58,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "AppMain"
          ],
          "imports": [],
          "elements": [
            "keep-alive",
            "router-view"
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
        "name": "Navbar",
        "label": "Navbar",
        "dir": "src/layout/components/Navbar.vue",
        "type": "自研组件",
        "file": "src/layout/components/Navbar.vue",
        "lines": 168,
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
            "vuex"
          ],
          "elements": [
            "error-log",
            "el-tooltip",
            "size-select",
            "el-dropdown",
            "el-dropdown-menu",
            "router-link",
            "el-dropdown-item"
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
        "name": "ErrorTestA",
        "label": "测试",
        "dir": "src/views/error-log/components/ErrorTestA.vue",
        "type": "自研组件",
        "file": "src/views/error-log/components/ErrorTestA.vue",
        "lines": 14,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "ErrorTestA"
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
        "name": "ErrorTestB",
        "label": "测试",
        "dir": "src/views/error-log/components/ErrorTestB.vue",
        "type": "自研组件",
        "file": "src/views/error-log/components/ErrorTestB.vue",
        "lines": 12,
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
          "sections": [],
          "entries": [],
          "libs": [],
          "assets": [],
          "dirFiles": []
        }
      },
      {
        "name": "AutoWidthOption",
        "label": "AutoWidthOption",
        "dir": "src/views/excel/components/AutoWidthOption.vue",
        "type": "自研组件",
        "file": "src/views/excel/components/AutoWidthOption.vue",
        "lines": 35,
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
            "el-radio-group",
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
          "dirFiles": []
        }
      },
      {
        "name": "BookTypeOption",
        "label": "BookTypeOption",
        "dir": "src/views/excel/components/BookTypeOption.vue",
        "type": "自研组件",
        "file": "src/views/excel/components/BookTypeOption.vue",
        "lines": 40,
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
            "el-select",
            "el-option"
          ],
          "props": [],
          "state": [
            "options"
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
        "name": "FilenameOption",
        "label": "文件管理",
        "dir": "src/views/excel/components/FilenameOption.vue",
        "type": "自研组件",
        "file": "src/views/excel/components/FilenameOption.vue",
        "lines": 28,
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
            "el-input"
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
        "name": "SocialSignin",
        "label": "SocialSignin",
        "dir": "src/views/login/components/SocialSignin.vue",
        "type": "自研组件",
        "file": "src/views/login/components/SocialSignin.vue",
        "lines": 73,
        "fileCount": 1,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "SocialSignin"
          ],
          "imports": [],
          "elements": [
            "svg-icon"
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
        "name": "SwitchRoles",
        "label": "SwitchRoles",
        "dir": "src/views/permission/components/SwitchRoles.vue",
        "type": "自研组件",
        "file": "src/views/permission/components/SwitchRoles.vue",
        "lines": 33,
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
            "el-radio-group",
            "el-radio-button"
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
        "name": "Account",
        "label": "用户 / 账号",
        "dir": "src/views/profile/components/Account.vue",
        "type": "自研组件",
        "file": "src/views/profile/components/Account.vue",
        "lines": 39,
        "fileCount": 1,
        "empty": "",
        "pattern": "form-editor",
        "patternLabel": "表单编辑",
        "confidence": 0.2,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [],
          "elements": [
            "el-form",
            "el-form-item",
            "el-input",
            "el-button"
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
        "name": "Activity",
        "label": "Activity",
        "dir": "src/views/profile/components/Activity.vue",
        "type": "自研组件",
        "file": "src/views/profile/components/Activity.vue",
        "lines": 186,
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
            "svg-icon"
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
        "name": "Timeline",
        "label": "Timeline",
        "dir": "src/views/profile/components/Timeline.vue",
        "type": "自研组件",
        "file": "src/views/profile/components/Timeline.vue",
        "lines": 44,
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
            "el-timeline",
            "el-timeline-item",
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
          "dirFiles": []
        }
      },
      {
        "name": "TabPane",
        "label": "TabPane",
        "dir": "src/views/tab/components/TabPane.vue",
        "type": "自研组件",
        "file": "src/views/tab/components/TabPane.vue",
        "lines": 104,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 7,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [],
          "elements": [
            "el-table",
            "el-table-column",
            "el-tag",
            "svg-icon"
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
        "name": "FixedThead",
        "label": "FixedThead",
        "dir": "src/views/table/dynamic-table/components/FixedThead.vue",
        "type": "自研组件",
        "file": "src/views/table/dynamic-table/components/FixedThead.vue",
        "lines": 63,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 2,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "fruit-1"
          ],
          "imports": [],
          "elements": [
            "el-checkbox-group",
            "el-checkbox",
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
          "dirFiles": []
        }
      },
      {
        "name": "UnfixedThead",
        "label": "UnfixedThead",
        "dir": "src/views/table/dynamic-table/components/UnfixedThead.vue",
        "type": "自研组件",
        "file": "src/views/table/dynamic-table/components/UnfixedThead.vue",
        "lines": 51,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 2,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "fruit-1"
          ],
          "imports": [],
          "elements": [
            "el-checkbox-group",
            "el-checkbox",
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
          "dirFiles": []
        }
      }
    ],
    "pattern": "unknown",
    "patternLabel": "通用页面",
    "columns": [
      {
        "key": "ID",
        "label": "ID"
      },
      {
        "key": "Date",
        "label": "Date"
      },
      {
        "key": "Title",
        "label": "Title"
      },
      {
        "key": "Author",
        "label": "Author"
      },
      {
        "key": "Importance",
        "label": "Importance"
      },
      {
        "key": "Readings",
        "label": "Readings"
      },
      {
        "key": "Status",
        "label": "Status"
      }
    ],
    "fields": [
      {
        "key": "ID",
        "label": "ID",
        "type": "input"
      },
      {
        "key": "Date",
        "label": "Date",
        "type": "input"
      },
      {
        "key": "Title",
        "label": "Title",
        "type": "input"
      },
      {
        "key": "Author",
        "label": "Author",
        "type": "input"
      },
      {
        "key": "Importance",
        "label": "Importance",
        "type": "input"
      },
      {
        "key": "Readings",
        "label": "Readings",
        "type": "input"
      },
      {
        "key": "Status",
        "label": "Status",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "ID",
        "label": "ID",
        "type": "input"
      },
      {
        "key": "Date",
        "label": "Date",
        "type": "input"
      },
      {
        "key": "Title",
        "label": "Title",
        "type": "input"
      },
      {
        "key": "Author",
        "label": "Author",
        "type": "input"
      }
    ],
    "actions": [
      {
        "label": "Update"
      }
    ],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "vue-element::src/views/tab/components/TabPane.vue#0",
        "ID": "ID-3999",
        "Date": "10月15日",
        "Title": "Title-14",
        "Author": "Author-63",
        "Importance": "Importance-14",
        "Readings": "Readings-77",
        "Status": "正常"
      },
      {
        "__id": "vue-element::src/views/tab/components/TabPane.vue#1",
        "ID": "ID-9018",
        "Date": "3月10日",
        "Title": "Title-71",
        "Author": "Author-22",
        "Importance": "Importance-57",
        "Readings": "Readings-32",
        "Status": "待处理"
      },
      {
        "__id": "vue-element::src/views/tab/components/TabPane.vue#2",
        "ID": "ID-5086",
        "Date": "12月1日",
        "Title": "Title-54",
        "Author": "Author-99",
        "Importance": "Importance-94",
        "Readings": "Readings-77",
        "Status": "已离线"
      },
      {
        "__id": "vue-element::src/views/tab/components/TabPane.vue#3",
        "ID": "ID-4196",
        "Date": "9月16日",
        "Title": "Title-69",
        "Author": "Author-72",
        "Importance": "Importance-77",
        "Readings": "Readings-74",
        "Status": "异常"
      },
      {
        "__id": "vue-element::src/views/tab/components/TabPane.vue#4",
        "ID": "ID-6322",
        "Date": "6月11日",
        "Title": "Title-70",
        "Author": "Author-93",
        "Importance": "Importance-54",
        "Readings": "Readings-85",
        "Status": "正常"
      },
      {
        "__id": "vue-element::src/views/tab/components/TabPane.vue#5",
        "ID": "ID-7846",
        "Date": "11月22日",
        "Title": "Title-75",
        "Author": "Author-64",
        "Importance": "Importance-93",
        "Readings": "Readings-64",
        "Status": "待处理"
      },
      {
        "__id": "vue-element::src/views/tab/components/TabPane.vue#6",
        "ID": "ID-7067",
        "Date": "8月9日",
        "Title": "Title-14",
        "Author": "Author-23",
        "Importance": "Importance-38",
        "Readings": "Readings-97",
        "Status": "已离线"
      },
      {
        "__id": "vue-element::src/views/tab/components/TabPane.vue#7",
        "ID": "ID-1898",
        "Date": "5月24日",
        "Title": "Title-75",
        "Author": "Author-48",
        "Importance": "Importance-15",
        "Readings": "Readings-42",
        "Status": "异常"
      }
    ],
    "profile": {
      "exports": [
        "AppMain",
        "ErrorTestA",
        "SocialSignin",
        "fruit-1"
      ],
      "imports": [
        "vuex"
      ],
      "elements": [
        "keep-alive",
        "router-view",
        "error-log",
        "el-tooltip",
        "size-select",
        "el-dropdown",
        "el-dropdown-menu",
        "router-link",
        "el-dropdown-item",
        "el-radio-group",
        "el-radio",
        "el-select",
        "el-option",
        "el-input",
        "svg-icon",
        "el-radio-button",
        "el-form",
        "el-form-item",
        "el-button",
        "el-timeline",
        "el-timeline-item",
        "el-card",
        "el-table",
        "el-table-column",
        "el-tag",
        "el-checkbox-group",
        "el-checkbox"
      ],
      "props": [],
      "state": [
        "options"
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
    "confidence": 0.08
  },
  {
    "key": "vue-element::src/views/example",
    "label": "Layout",
    "name": "src/views/example",
    "page": {
      "path": "/example",
      "rawPath": "/example",
      "name": "Layout",
      "kind": "other",
      "dir": "src/views/example",
      "from": "route",
      "content": {
        "labels": [],
        "stateKeys": [],
        "actions": [],
        "enums": [],
        "actionFns": [],
        "components": [
          {
            "name": "ArticleDetail",
            "from": "./components/ArticleDetail"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "example",
        "label": "example",
        "dir": "src/views/example",
        "type": "功能目录",
        "file": "src/views/example/components/Dropdown/index.js",
        "lines": 4,
        "fileCount": 7,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.85,
        "columnCount": 7,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "default",
            "ArticleDetail"
          ],
          "imports": [],
          "elements": [
            "el-form",
            "CommentDropdown",
            "PlatformDropdown",
            "SourceUrlDropdown",
            "el-button",
            "el-row",
            "Warning",
            "el-col",
            "el-form-item",
            "MDinput",
            "el-select",
            "el-option",
            "el-date-picker",
            "el-rate",
            "el-input",
            "Tinymce",
            "Upload",
            "el-table",
            "el-table-column",
            "svg-icon",
            "el-tag",
            "router-link",
            "el-dropdown",
            "el-dropdown-menu",
            "el-checkbox-group",
            "el-checkbox",
            "el-dropdown-item",
            "el-radio-group",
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
              "file": "src/views/example/components/ArticleDetail.vue",
              "lines": 290
            },
            {
              "file": "src/views/example/list.vue",
              "lines": 113
            },
            {
              "file": "src/views/example/components/Dropdown/Platform.vue",
              "lines": 47
            },
            {
              "file": "src/views/example/components/Dropdown/Comment.vue",
              "lines": 42
            },
            {
              "file": "src/views/example/components/Dropdown/SourceUrl.vue",
              "lines": 39
            },
            {
              "file": "src/views/example/components/Warning.vue",
              "lines": 14
            },
            {
              "file": "src/views/example/create.vue",
              "lines": 14
            },
            {
              "file": "src/views/example/edit.vue",
              "lines": 14
            },
            {
              "file": "src/views/example/components/Dropdown/index.js",
              "lines": 4
            }
          ]
        }
      },
      {
        "name": "ArticleDetail",
        "label": "详情页",
        "dir": "src/views/example/components/ArticleDetail.vue",
        "type": "自研组件",
        "file": "src/views/example/components/ArticleDetail.vue",
        "lines": 290,
        "fileCount": 1,
        "empty": "",
        "pattern": "form-editor",
        "patternLabel": "表单编辑",
        "confidence": 0.5,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [],
          "elements": [
            "el-form",
            "CommentDropdown",
            "PlatformDropdown",
            "SourceUrlDropdown",
            "el-button",
            "el-row",
            "Warning",
            "el-col",
            "el-form-item",
            "MDinput",
            "el-select",
            "el-option",
            "el-date-picker",
            "el-rate"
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
        "name": "Comment",
        "label": "Comment",
        "dir": "src/views/example/components/Dropdown/Comment.vue",
        "type": "自研组件",
        "file": "src/views/example/components/Dropdown/Comment.vue",
        "lines": 42,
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
            "el-dropdown",
            "el-button",
            "el-dropdown-menu",
            "el-dropdown-item",
            "el-radio-group",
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
          "dirFiles": []
        }
      },
      {
        "name": "Platform",
        "label": "表单",
        "dir": "src/views/example/components/Dropdown/Platform.vue",
        "type": "自研组件",
        "file": "src/views/example/components/Dropdown/Platform.vue",
        "lines": 47,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 3,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [],
          "elements": [
            "el-dropdown",
            "el-button",
            "el-dropdown-menu",
            "el-checkbox-group",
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
          "dirFiles": []
        }
      },
      {
        "name": "SourceUrl",
        "label": "SourceUrl",
        "dir": "src/views/example/components/Dropdown/SourceUrl.vue",
        "type": "自研组件",
        "file": "src/views/example/components/Dropdown/SourceUrl.vue",
        "lines": 39,
        "fileCount": 1,
        "empty": "",
        "pattern": "form-editor",
        "patternLabel": "表单编辑",
        "confidence": 0.2,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [],
          "elements": [
            "el-dropdown",
            "el-button",
            "el-dropdown-menu",
            "el-form-item",
            "el-input"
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
        "name": "Warning",
        "label": "Warning",
        "dir": "src/views/example/components/Warning.vue",
        "type": "自研组件",
        "file": "src/views/example/components/Warning.vue",
        "lines": 14,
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
        "key": "ID",
        "label": "ID"
      },
      {
        "key": "Date",
        "label": "Date"
      },
      {
        "key": "Author",
        "label": "Author"
      },
      {
        "key": "Importance",
        "label": "Importance"
      },
      {
        "key": "Status",
        "label": "Status"
      },
      {
        "key": "Title",
        "label": "Title"
      },
      {
        "key": "Actions",
        "label": "Actions"
      }
    ],
    "fields": [
      {
        "key": "ID",
        "label": "ID",
        "type": "input"
      },
      {
        "key": "Date",
        "label": "Date",
        "type": "input"
      },
      {
        "key": "Author",
        "label": "Author",
        "type": "input"
      },
      {
        "key": "Importance",
        "label": "Importance",
        "type": "input"
      },
      {
        "key": "Status",
        "label": "Status",
        "type": "input"
      },
      {
        "key": "Title",
        "label": "Title",
        "type": "input"
      },
      {
        "key": "Actions",
        "label": "Actions",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "ID",
        "label": "ID",
        "type": "input"
      },
      {
        "key": "Date",
        "label": "Date",
        "type": "input"
      },
      {
        "key": "Author",
        "label": "Author",
        "type": "input"
      },
      {
        "key": "Importance",
        "label": "Importance",
        "type": "input"
      }
    ],
    "actions": [
      {
        "label": "Publish"
      },
      {
        "label": "Draft"
      },
      {
        "label": "Edit"
      },
      {
        "label": "Link"
      }
    ],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "vue-element::src/views/example#0",
        "ID": "ID-3489",
        "Date": "12月1日",
        "Author": "Author-71",
        "Importance": "Importance-62",
        "Status": "已离线",
        "Title": "Title-84",
        "Actions": "Actions-79"
      },
      {
        "__id": "vue-element::src/views/example#1",
        "ID": "ID-1923",
        "Date": "1月20日",
        "Author": "Author-72",
        "Importance": "Importance-67",
        "Status": "异常",
        "Title": "Title-73",
        "Actions": "Actions-80"
      },
      {
        "__id": "vue-element::src/views/example#2",
        "ID": "ID-9823",
        "Date": "10月15日",
        "Author": "Author-33",
        "Importance": "Importance-98",
        "Status": "正常",
        "Title": "Title-30",
        "Actions": "Actions-37"
      },
      {
        "__id": "vue-element::src/views/example#3",
        "ID": "ID-7785",
        "Date": "11月14日",
        "Author": "Author-82",
        "Importance": "Importance-93",
        "Status": "待处理",
        "Title": "Title-87",
        "Actions": "Actions-10"
      },
      {
        "__id": "vue-element::src/views/example#4",
        "ID": "ID-4290",
        "Date": "12月25日",
        "Author": "Author-17",
        "Importance": "Importance-42",
        "Status": "已离线",
        "Title": "Title-48",
        "Actions": "Actions-49"
      },
      {
        "__id": "vue-element::src/views/example#5",
        "ID": "ID-1280",
        "Date": "9月24日",
        "Author": "Author-12",
        "Importance": "Importance-15",
        "Status": "异常",
        "Title": "Title-41",
        "Actions": "Actions-48"
      },
      {
        "__id": "vue-element::src/views/example#6",
        "ID": "ID-2636",
        "Date": "10月15日",
        "Author": "Author-57",
        "Importance": "Importance-56",
        "Status": "正常",
        "Title": "Title-90",
        "Actions": "Actions-83"
      },
      {
        "__id": "vue-element::src/views/example#7",
        "ID": "ID-9043",
        "Date": "7月22日",
        "Author": "Author-98",
        "Importance": "Importance-93",
        "Status": "待处理",
        "Title": "Title-17",
        "Actions": "Actions-74"
      }
    ],
    "profile": {
      "exports": [
        "default",
        "ArticleDetail"
      ],
      "imports": [],
      "elements": [
        "el-form",
        "CommentDropdown",
        "PlatformDropdown",
        "SourceUrlDropdown",
        "el-button",
        "el-row",
        "Warning",
        "el-col",
        "el-form-item",
        "MDinput",
        "el-select",
        "el-option",
        "el-date-picker",
        "el-rate",
        "el-input",
        "Tinymce",
        "Upload",
        "el-table",
        "el-table-column",
        "svg-icon",
        "el-tag",
        "router-link",
        "el-dropdown",
        "el-dropdown-menu",
        "el-checkbox-group",
        "el-checkbox",
        "el-dropdown-item",
        "el-radio-group",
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
      "assets": []
    },
    "files": [
      {
        "file": "src/views/example/components/ArticleDetail.vue",
        "lines": 290
      },
      {
        "file": "src/views/example/list.vue",
        "lines": 113
      },
      {
        "file": "src/views/example/components/Dropdown/Platform.vue",
        "lines": 47
      },
      {
        "file": "src/views/example/components/Dropdown/Comment.vue",
        "lines": 42
      },
      {
        "file": "src/views/example/components/Dropdown/SourceUrl.vue",
        "lines": 39
      },
      {
        "file": "src/views/example/components/Warning.vue",
        "lines": 14
      },
      {
        "file": "src/views/example/create.vue",
        "lines": 14
      },
      {
        "file": "src/views/example/edit.vue",
        "lines": 14
      },
      {
        "file": "src/views/example/components/Dropdown/index.js",
        "lines": 4
      }
    ],
    "confidence": 0.32
  },
  {
    "key": "vue-element::src/views/dashboard",
    "label": "dashboard",
    "name": "src/views/dashboard",
    "page": {
      "path": "/dashboard",
      "rawPath": "/dashboard",
      "name": "dashboard",
      "kind": "dashboard",
      "dir": "src/views/dashboard",
      "from": "dir",
      "content": {
        "labels": [],
        "stateKeys": [
          "currentRole"
        ],
        "actions": [],
        "enums": [],
        "actionFns": [],
        "components": [
          {
            "name": "adminDashboard",
            "from": "./admin"
          },
          {
            "name": "editorDashboard",
            "from": "./editor"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "dashboard",
        "label": "仪表盘",
        "dir": "src/views/dashboard",
        "type": "功能目录",
        "file": "src/views/dashboard/admin/components/TodoList/index.vue",
        "lines": 128,
        "fileCount": 7,
        "empty": "",
        "pattern": "dashboard",
        "patternLabel": "仪表盘",
        "confidence": 0.65,
        "columnCount": 3,
        "fieldCount": 1,
        "profile": {
          "exports": [
            "DashboardAdmin"
          ],
          "imports": [
            "vuex",
            "vue-count-to",
            "echarts"
          ],
          "elements": [
            "github-corner",
            "panel-group",
            "el-row",
            "line-chart",
            "el-col",
            "raddar-chart",
            "pie-chart",
            "bar-chart",
            "transaction-table",
            "todo-list",
            "box-card",
            "pan-thumb",
            "el-table",
            "el-table-column",
            "el-tag",
            "svg-icon",
            "count-to"
          ],
          "props": [],
          "state": [
            "lineChartData",
            "emptyGif",
            "currentRole",
            "list",
            "chart"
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
              "file": "src/views/dashboard/admin/components/TodoList/index.scss",
              "lines": 321
            },
            {
              "file": "src/views/dashboard/admin/components/PanelGroup.vue",
              "lines": 182
            },
            {
              "file": "src/views/dashboard/admin/components/LineChart.vue",
              "lines": 136
            },
            {
              "file": "src/views/dashboard/admin/components/TodoList/index.vue",
              "lines": 128
            },
            {
              "file": "src/views/dashboard/admin/index.vue",
              "lines": 125
            },
            {
              "file": "src/views/dashboard/admin/components/BoxCard.vue",
              "lines": 119
            },
            {
              "file": "src/views/dashboard/admin/components/RaddarChart.vue",
              "lines": 117
            },
            {
              "file": "src/views/dashboard/admin/components/BarChart.vue",
              "lines": 103
            },
            {
              "file": "src/views/dashboard/admin/components/TodoList/Todo.vue",
              "lines": 82
            },
            {
              "file": "src/views/dashboard/admin/components/PieChart.vue",
              "lines": 80
            },
            {
              "file": "src/views/dashboard/editor/index.vue",
              "lines": 75
            },
            {
              "file": "src/views/dashboard/admin/components/TransactionTable.vue",
              "lines": 56
            },
            {
              "file": "src/views/dashboard/admin/components/mixins/resize.js",
              "lines": 56
            },
            {
              "file": "src/views/dashboard/index.vue",
              "lines": 32
            }
          ]
        }
      },
      {
        "name": "BarChart",
        "label": "可视化看板",
        "dir": "src/views/dashboard/admin/components/BarChart.vue",
        "type": "自研组件",
        "file": "src/views/dashboard/admin/components/BarChart.vue",
        "lines": 103,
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
            "echarts"
          ],
          "elements": [],
          "props": [],
          "state": [
            "chart"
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
        "name": "BoxCard",
        "label": "BoxCard",
        "dir": "src/views/dashboard/admin/components/BoxCard.vue",
        "type": "自研组件",
        "file": "src/views/dashboard/admin/components/BoxCard.vue",
        "lines": 119,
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
            "vuex"
          ],
          "elements": [
            "el-card",
            "pan-thumb",
            "el-progress"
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
        "name": "LineChart",
        "label": "可视化看板",
        "dir": "src/views/dashboard/admin/components/LineChart.vue",
        "type": "自研组件",
        "file": "src/views/dashboard/admin/components/LineChart.vue",
        "lines": 136,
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
            "echarts"
          ],
          "elements": [],
          "props": [],
          "state": [
            "chart"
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
        "name": "PanelGroup",
        "label": "PanelGroup",
        "dir": "src/views/dashboard/admin/components/PanelGroup.vue",
        "type": "自研组件",
        "file": "src/views/dashboard/admin/components/PanelGroup.vue",
        "lines": 182,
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
            "vue-count-to"
          ],
          "elements": [
            "el-row",
            "el-col",
            "svg-icon",
            "count-to"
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
        "name": "PieChart",
        "label": "可视化看板",
        "dir": "src/views/dashboard/admin/components/PieChart.vue",
        "type": "自研组件",
        "file": "src/views/dashboard/admin/components/PieChart.vue",
        "lines": 80,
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
            "echarts"
          ],
          "elements": [],
          "props": [],
          "state": [
            "chart"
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
        "name": "RaddarChart",
        "label": "可视化看板",
        "dir": "src/views/dashboard/admin/components/RaddarChart.vue",
        "type": "自研组件",
        "file": "src/views/dashboard/admin/components/RaddarChart.vue",
        "lines": 117,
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
            "echarts"
          ],
          "elements": [],
          "props": [],
          "state": [
            "chart"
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
        "name": "Todo",
        "label": "Todo",
        "dir": "src/views/dashboard/admin/components/TodoList/Todo.vue",
        "type": "自研组件",
        "file": "src/views/dashboard/admin/components/TodoList/Todo.vue",
        "lines": 82,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Todo"
          ],
          "imports": [],
          "elements": [],
          "props": [],
          "state": [
            "editing"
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
        "name": "TransactionTable",
        "label": "TransactionTable",
        "dir": "src/views/dashboard/admin/components/TransactionTable.vue",
        "type": "自研组件",
        "file": "src/views/dashboard/admin/components/TransactionTable.vue",
        "lines": 56,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 3,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [],
          "elements": [
            "el-table",
            "el-table-column",
            "el-tag"
          ],
          "props": [],
          "state": [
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
          "dirFiles": []
        }
      }
    ],
    "pattern": "chart",
    "patternLabel": "图表看板",
    "columns": [
      {
        "key": "Order_No",
        "label": "Order_No"
      },
      {
        "key": "Price",
        "label": "Price"
      },
      {
        "key": "Status",
        "label": "Status"
      }
    ],
    "fields": [
      {
        "key": "f_1",
        "label": "Todo List",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "f_1",
        "label": "Todo List",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "vue-element::src/views/dashboard#0",
        "Order_No": "Order_No-80",
        "Price": "68",
        "Status": "正常"
      },
      {
        "__id": "vue-element::src/views/dashboard#1",
        "Order_No": "Order_No-39",
        "Price": "405",
        "Status": "待处理"
      },
      {
        "__id": "vue-element::src/views/dashboard#2",
        "Order_No": "Order_No-84",
        "Price": "330",
        "Status": "已离线"
      },
      {
        "__id": "vue-element::src/views/dashboard#3",
        "Order_No": "Order_No-63",
        "Price": "595",
        "Status": "异常"
      },
      {
        "__id": "vue-element::src/views/dashboard#4",
        "Order_No": "Order_No-20",
        "Price": "416",
        "Status": "正常"
      },
      {
        "__id": "vue-element::src/views/dashboard#5",
        "Order_No": "Order_No-81",
        "Price": "213",
        "Status": "待处理"
      },
      {
        "__id": "vue-element::src/views/dashboard#6",
        "Order_No": "Order_No-24",
        "Price": "842",
        "Status": "已离线"
      },
      {
        "__id": "vue-element::src/views/dashboard#7",
        "Order_No": "Order_No-75",
        "Price": "119",
        "Status": "异常"
      }
    ],
    "profile": {
      "exports": [
        "DashboardAdmin",
        "Todo"
      ],
      "imports": [
        "vuex",
        "vue-count-to",
        "echarts"
      ],
      "elements": [
        "github-corner",
        "panel-group",
        "el-row",
        "line-chart",
        "el-col",
        "raddar-chart",
        "pie-chart",
        "bar-chart",
        "transaction-table",
        "todo-list",
        "box-card",
        "pan-thumb",
        "el-table",
        "el-table-column",
        "el-tag",
        "svg-icon",
        "count-to",
        "el-card",
        "el-progress"
      ],
      "props": [],
      "state": [
        "lineChartData",
        "emptyGif",
        "currentRole",
        "list",
        "chart",
        "editing"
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
        "file": "src/views/dashboard/admin/components/TodoList/index.scss",
        "lines": 321
      },
      {
        "file": "src/views/dashboard/admin/components/PanelGroup.vue",
        "lines": 182
      },
      {
        "file": "src/views/dashboard/admin/components/LineChart.vue",
        "lines": 136
      },
      {
        "file": "src/views/dashboard/admin/components/TodoList/index.vue",
        "lines": 128
      },
      {
        "file": "src/views/dashboard/admin/index.vue",
        "lines": 125
      },
      {
        "file": "src/views/dashboard/admin/components/BoxCard.vue",
        "lines": 119
      },
      {
        "file": "src/views/dashboard/admin/components/RaddarChart.vue",
        "lines": 117
      },
      {
        "file": "src/views/dashboard/admin/components/BarChart.vue",
        "lines": 103
      },
      {
        "file": "src/views/dashboard/admin/components/TodoList/Todo.vue",
        "lines": 82
      },
      {
        "file": "src/views/dashboard/admin/components/PieChart.vue",
        "lines": 80
      },
      {
        "file": "src/views/dashboard/editor/index.vue",
        "lines": 75
      },
      {
        "file": "src/views/dashboard/admin/components/TransactionTable.vue",
        "lines": 56
      },
      {
        "file": "src/views/dashboard/admin/components/mixins/resize.js",
        "lines": 56
      },
      {
        "file": "src/views/dashboard/index.vue",
        "lines": 32
      }
    ],
    "confidence": 0.11
  },
  {
    "key": "vue-element::src/views/icons",
    "label": "Icons",
    "name": "src/views/icons",
    "page": {
      "path": "/icon",
      "rawPath": "/icon",
      "name": "Icons",
      "kind": "other",
      "dir": "src/views/icons",
      "from": "route",
      "content": {
        "labels": [],
        "stateKeys": [],
        "actions": [],
        "enums": [],
        "actionFns": [
          "generateIconCode",
          "generateElementIconCode",
          "handleClipboard"
        ],
        "components": [
          {
            "name": "el-tabs",
            "from": "vue-template"
          },
          {
            "name": "el-tab-pane",
            "from": "vue-template"
          },
          {
            "name": "el-tooltip",
            "from": "vue-template"
          },
          {
            "name": "svgIcons",
            "from": "./svg-icons"
          },
          {
            "name": "elementIcons",
            "from": "./element-icons"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "icons",
        "label": "icons",
        "dir": "src/views/icons",
        "type": "功能目录",
        "file": "src/views/icons/index.vue",
        "lines": 102,
        "fileCount": 3,
        "empty": "",
        "pattern": "form-editor",
        "patternLabel": "表单编辑",
        "confidence": 0.3,
        "columnCount": 0,
        "fieldCount": 1,
        "profile": {
          "exports": [
            "default",
            "Icons"
          ],
          "imports": [],
          "elements": [
            "el-tabs",
            "el-tab-pane",
            "el-tooltip",
            "svg-icon"
          ],
          "props": [],
          "state": [
            "svgIcons",
            "elementIcons"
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
              "file": "src/views/icons/index.vue",
              "lines": 102
            },
            {
              "file": "src/views/icons/svg-icons.js",
              "lines": 11
            },
            {
              "file": "src/views/icons/element-icons.js",
              "lines": 4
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
        "key": "f_2",
        "label": "Element-UI Icons",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "f_2",
        "label": "Element-UI Icons",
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
        "Icons"
      ],
      "imports": [],
      "elements": [
        "el-tabs",
        "el-tab-pane",
        "el-tooltip",
        "svg-icon"
      ],
      "props": [],
      "state": [
        "svgIcons",
        "elementIcons"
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
        "file": "src/views/icons/index.vue",
        "lines": 102
      },
      {
        "file": "src/views/icons/svg-icons.js",
        "lines": 11
      },
      {
        "file": "src/views/icons/element-icons.js",
        "lines": 4
      }
    ],
    "confidence": 0.3
  },
  {
    "key": "vue-element::src/views/guide",
    "label": "Layout",
    "name": "src/views/guide",
    "page": {
      "path": "/guide",
      "rawPath": "/guide",
      "name": "Layout",
      "kind": "doc",
      "dir": "src/views/guide",
      "from": "route",
      "content": {
        "labels": [],
        "stateKeys": [
          "driver"
        ],
        "actions": [],
        "enums": [],
        "actionFns": [
          "guide"
        ],
        "components": [
          {
            "name": "el-button",
            "from": "vue-template"
          },
          {
            "name": "steps",
            "from": "./steps"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "guide",
        "label": "guide",
        "dir": "src/views/guide",
        "type": "功能目录",
        "file": "src/views/guide/index.vue",
        "lines": 37,
        "fileCount": 2,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0.2,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "default",
            "Guide"
          ],
          "imports": [
            "driver.js"
          ],
          "elements": [
            "el-button"
          ],
          "props": [],
          "state": [
            "driver"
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
              "file": "src/views/guide/steps.js",
              "lines": 54
            },
            {
              "file": "src/views/guide/index.vue",
              "lines": 37
            }
          ]
        }
      }
    ],
    "pattern": "unknown",
    "patternLabel": "通用页面",
    "columns": [],
    "fields": [],
    "filters": [],
    "actions": [
      {
        "label": "Show Guide"
      }
    ],
    "options": [],
    "metrics": [],
    "rows": [],
    "profile": {
      "exports": [
        "default",
        "Guide"
      ],
      "imports": [
        "driver.js"
      ],
      "elements": [
        "el-button"
      ],
      "props": [],
      "state": [
        "driver"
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
        "file": "src/views/guide/steps.js",
        "lines": 54
      },
      {
        "file": "src/views/guide/index.vue",
        "lines": 37
      }
    ],
    "confidence": 0.2
  },
  {
    "key": "vue-element::src/views/pdf",
    "label": "Layout",
    "name": "src/views/pdf",
    "page": {
      "path": "/pdf",
      "rawPath": "/pdf",
      "name": "Layout",
      "kind": "other",
      "dir": "src/views/pdf",
      "from": "route",
      "content": {
        "labels": [],
        "stateKeys": [],
        "actions": [],
        "enums": [],
        "actionFns": [],
        "components": [
          {
            "name": "el-button",
            "from": "vue-template"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "pdf",
        "label": "pdf",
        "dir": "src/views/pdf",
        "type": "功能目录",
        "file": "src/views/pdf/index.vue",
        "lines": 14,
        "fileCount": 3,
        "empty": "",
        "pattern": "detail",
        "patternLabel": "详情页",
        "confidence": 0.2,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "default"
          ],
          "imports": [],
          "elements": [
            "router-link",
            "el-button"
          ],
          "props": [],
          "state": [
            "article",
            "fullscreenLoading"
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
              "file": "src/views/pdf/download.vue",
              "lines": 202
            },
            {
              "file": "src/views/pdf/content.js",
              "lines": 59
            },
            {
              "file": "src/views/pdf/index.vue",
              "lines": 14
            }
          ]
        }
      }
    ],
    "pattern": "detail",
    "patternLabel": "详情页",
    "columns": [],
    "fields": [],
    "filters": [],
    "actions": [
      {
        "label": "Click to download PDF"
      }
    ],
    "options": [],
    "metrics": [],
    "rows": [],
    "profile": {
      "exports": [
        "default"
      ],
      "imports": [],
      "elements": [
        "router-link",
        "el-button"
      ],
      "props": [],
      "state": [
        "article",
        "fullscreenLoading"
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
        "file": "src/views/pdf/download.vue",
        "lines": 202
      },
      {
        "file": "src/views/pdf/content.js",
        "lines": 59
      },
      {
        "file": "src/views/pdf/index.vue",
        "lines": 14
      }
    ],
    "confidence": 0.2
  },
  {
    "key": "vue-element::plop-templates",
    "label": "plop-templates",
    "name": "plop-templates",
    "page": null,
    "modules": [
      {
        "name": "plop-templates",
        "label": "plop templates",
        "dir": "plop-templates",
        "type": "子工程",
        "file": "plop-templates/store/prompt.js",
        "lines": 63,
        "fileCount": 3,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0.1,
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
              "file": "plop-templates/store/prompt.js",
              "lines": 63
            },
            {
              "file": "plop-templates/component/prompt.js",
              "lines": 56
            },
            {
              "file": "plop-templates/view/prompt.js",
              "lines": 56
            },
            {
              "file": "plop-templates/component/index.hbs",
              "lines": 27
            },
            {
              "file": "plop-templates/view/index.hbs",
              "lines": 27
            },
            {
              "file": "plop-templates/store/index.hbs",
              "lines": 17
            },
            {
              "file": "plop-templates/utils.js",
              "lines": 3
            }
          ]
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
    "metrics": [
      {
        "label": "state"
      },
      {
        "label": "mutations"
      },
      {
        "label": "actions"
      },
      {
        "label": "<template>"
      },
      {
        "label": "<script>"
      },
      {
        "label": "style"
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
        "file": "plop-templates/store/prompt.js",
        "lines": 63
      },
      {
        "file": "plop-templates/component/prompt.js",
        "lines": 56
      },
      {
        "file": "plop-templates/view/prompt.js",
        "lines": 56
      },
      {
        "file": "plop-templates/component/index.hbs",
        "lines": 27
      },
      {
        "file": "plop-templates/view/index.hbs",
        "lines": 27
      },
      {
        "file": "plop-templates/store/index.hbs",
        "lines": 17
      },
      {
        "file": "plop-templates/utils.js",
        "lines": 3
      }
    ],
    "confidence": 0.1
  },
  {
    "key": "vue-element::ErrorPages",
    "label": "源码档案",
    "name": "源码档案",
    "page": null,
    "modules": [
      {
        "name": "FixiOSBug",
        "label": "FixiOSBug",
        "dir": "src/layout/components/Sidebar/FixiOSBug.js",
        "type": "自研组件",
        "file": "src/layout/components/Sidebar/FixiOSBug.js",
        "lines": 27,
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
        "dir": "src/layout/components/Sidebar/Item.vue",
        "type": "自研组件",
        "file": "src/layout/components/Sidebar/Item.vue",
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
            "MenuItem"
          ],
          "imports": [],
          "elements": [
            "svg-icon"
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
        "name": "Link",
        "label": "Link",
        "dir": "src/layout/components/Sidebar/Link.vue",
        "type": "自研组件",
        "file": "src/layout/components/Sidebar/Link.vue",
        "lines": 44,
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
          "sections": [],
          "entries": [],
          "libs": [],
          "assets": [],
          "dirFiles": []
        }
      },
      {
        "name": "Logo",
        "label": "日志",
        "dir": "src/layout/components/Sidebar/Logo.vue",
        "type": "自研组件",
        "file": "src/layout/components/Sidebar/Logo.vue",
        "lines": 83,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "SidebarLogo"
          ],
          "imports": [],
          "elements": [
            "router-link"
          ],
          "props": [],
          "state": [
            "title",
            "logo"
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
        "name": "SidebarItem",
        "label": "SidebarItem",
        "dir": "src/layout/components/Sidebar/SidebarItem.vue",
        "type": "自研组件",
        "file": "src/layout/components/Sidebar/SidebarItem.vue",
        "lines": 96,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "SidebarItem"
          ],
          "imports": [
            "path"
          ],
          "elements": [
            "app-link",
            "el-menu-item",
            "el-submenu",
            "sidebar-item"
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
        "name": "Keyboard",
        "label": "可视化看板",
        "dir": "src/components/Charts/Keyboard.vue",
        "type": "自研组件",
        "file": "src/components/Charts/Keyboard.vue",
        "lines": 156,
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
            "echarts"
          ],
          "elements": [],
          "props": [],
          "state": [
            "chart"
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
        "name": "LineMarker",
        "label": "LineMarker",
        "dir": "src/components/Charts/LineMarker.vue",
        "type": "自研组件",
        "file": "src/components/Charts/LineMarker.vue",
        "lines": 228,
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
            "echarts"
          ],
          "elements": [],
          "props": [],
          "state": [
            "chart"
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
        "name": "MixChart",
        "label": "可视化看板",
        "dir": "src/components/Charts/MixChart.vue",
        "type": "自研组件",
        "file": "src/components/Charts/MixChart.vue",
        "lines": 272,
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
            "echarts"
          ],
          "elements": [],
          "props": [],
          "state": [
            "chart"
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
        "name": "SingleImage",
        "label": "SingleImage",
        "dir": "src/components/Upload/SingleImage.vue",
        "type": "自研组件",
        "file": "src/components/Upload/SingleImage.vue",
        "lines": 135,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "SingleImageUpload"
          ],
          "imports": [],
          "elements": [
            "el-upload"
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
        "name": "SingleImage2",
        "label": "SingleImage2",
        "dir": "src/components/Upload/SingleImage2.vue",
        "type": "自研组件",
        "file": "src/components/Upload/SingleImage2.vue",
        "lines": 131,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "SingleImageUpload2"
          ],
          "imports": [],
          "elements": [
            "el-upload"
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
        "name": "SingleImage3",
        "label": "SingleImage3",
        "dir": "src/components/Upload/SingleImage3.vue",
        "type": "自研组件",
        "file": "src/components/Upload/SingleImage3.vue",
        "lines": 158,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "SingleImageUpload3"
          ],
          "imports": [],
          "elements": [
            "el-upload"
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
        "name": "plopfile.js",
        "label": "文件管理",
        "dir": "plopfile.js",
        "type": "单页",
        "file": "plopfile.js",
        "lines": 10,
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
          "sections": [],
          "entries": [],
          "libs": [],
          "assets": [],
          "dirFiles": []
        }
      },
      {
        "name": "DropdownMenu",
        "label": "菜单导航",
        "dir": "src/components/Share/DropdownMenu.vue",
        "type": "自研组件",
        "file": "src/components/Share/DropdownMenu.vue",
        "lines": 104,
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
            "isActive"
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
        "name": "ScrollPane",
        "label": "ScrollPane",
        "dir": "src/layout/components/TagsView/ScrollPane.vue",
        "type": "自研组件",
        "file": "src/layout/components/TagsView/ScrollPane.vue",
        "lines": 95,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "ScrollPane"
          ],
          "imports": [],
          "elements": [
            "el-scrollbar"
          ],
          "props": [],
          "state": [
            "left"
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
        "name": "Mallki",
        "label": "Mallki",
        "dir": "src/components/TextHoverEffect/Mallki.vue",
        "type": "自研组件",
        "file": "src/components/TextHoverEffect/Mallki.vue",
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
        "key": "vue-element::Charts",
        "name": "Charts",
        "label": "Charts",
        "path": "/charts",
        "dir": "",
        "modules": 3
      },
      {
        "key": "vue-element::Upload",
        "name": "Upload",
        "label": "Upload",
        "path": "",
        "dir": "",
        "modules": 3
      },
      {
        "key": "vue-element::plopfile.js",
        "name": "plopfile.js",
        "label": "plopfile.js",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "vue-element::Share",
        "name": "Share",
        "label": "Share",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "vue-element::TagsView",
        "name": "TagsView",
        "label": "TagsView",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "vue-element::TextHoverEffect",
        "name": "TextHoverEffect",
        "label": "TextHoverEffect",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "vue-element::401",
        "name": "401",
        "label": "401",
        "path": "/401",
        "dir": "",
        "modules": 0
      },
      {
        "key": "vue-element::404",
        "name": "404",
        "label": "404",
        "path": "/404",
        "dir": "",
        "modules": 0
      },
      {
        "key": "vue-element::auth-redirect",
        "name": "auth-redirect",
        "label": "auth-redirect",
        "path": "/auth-redirect",
        "dir": "",
        "modules": 0
      },
      {
        "key": "vue-element::ClipboardDemo",
        "name": "ClipboardDemo",
        "label": "ClipboardDemo",
        "path": "/clipboard",
        "dir": "",
        "modules": 0
      },
      {
        "key": "vue-element::ComponentDemo",
        "name": "ComponentDemo",
        "label": "ComponentDemo",
        "path": "/components",
        "dir": "",
        "modules": 0
      },
      {
        "key": "vue-element::Documentation",
        "name": "Documentation",
        "label": "Documentation",
        "path": "/documentation",
        "dir": "",
        "modules": 0
      },
      {
        "key": "vue-element::download",
        "name": "download",
        "label": "download",
        "path": "/pdf/download",
        "dir": "",
        "modules": 0
      },
      {
        "key": "vue-element::ErrorLog",
        "name": "ErrorLog",
        "label": "ErrorLog",
        "path": "/error-log",
        "dir": "",
        "modules": 0
      },
      {
        "key": "vue-element::ErrorPages",
        "name": "ErrorPages",
        "label": "ErrorPages",
        "path": "/error",
        "dir": "",
        "modules": 0
      },
      {
        "key": "vue-element::Excel",
        "name": "Excel",
        "label": "Excel",
        "path": "/excel",
        "dir": "",
        "modules": 0
      },
      {
        "key": "vue-element::index",
        "name": "index",
        "label": "index",
        "path": "/redirect",
        "dir": "",
        "modules": 0
      },
      {
        "key": "vue-element::Layout",
        "name": "Layout",
        "label": "Layout",
        "path": "/redirect",
        "dir": "",
        "modules": 0
      },
      {
        "key": "vue-element::login",
        "name": "login",
        "label": "login",
        "path": "/login",
        "dir": "",
        "modules": 0
      },
      {
        "key": "vue-element::Nested",
        "name": "Nested",
        "label": "Nested",
        "path": "/nested",
        "dir": "",
        "modules": 0
      },
      {
        "key": "vue-element::pdf/download",
        "name": "pdf/download",
        "label": "pdf/download",
        "path": "/pdf/download",
        "dir": "",
        "modules": 0
      },
      {
        "key": "vue-element::permission",
        "name": "permission",
        "label": "permission",
        "path": "/permission",
        "dir": "",
        "modules": 0
      },
      {
        "key": "vue-element::redirect",
        "name": "redirect",
        "label": "redirect",
        "path": "/redirect",
        "dir": "",
        "modules": 0
      },
      {
        "key": "vue-element::Tab",
        "name": "Tab",
        "label": "Tab",
        "path": "/tab",
        "dir": "",
        "modules": 0
      },
      {
        "key": "vue-element::Theme",
        "name": "Theme",
        "label": "Theme",
        "path": "/theme",
        "dir": "",
        "modules": 0
      },
      {
        "key": "vue-element::zip",
        "name": "zip",
        "label": "zip",
        "path": "/zip",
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
export const VUEELEMENT_BY_PATTERN = VUEELEMENT_DOMAINS.reduce((acc, d) => {
  const key = d.patternLabel || '通用页面'
  if (!acc[key]) acc[key] = []
  acc[key].push(d)
  return acc
}, {})

/** 查单个业务域（按 key） */
export function VUEELEMENT_findDomain(key) {
  return VUEELEMENT_DOMAINS.find((d) => d.key === key) || null
}

export default {
  project: VUEELEMENT_PROJECT,
  domains: VUEELEMENT_DOMAINS,
  byPattern: VUEELEMENT_BY_PATTERN,
}
