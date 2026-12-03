/**
 * data/legacy/vue-typescript-admin-template.js · vue-typescript-admin-template 存量功能内容层
 * ===============================================================
 * 脱敏重实现自存量项目 vue-typescript-admin-template（Vue / Webpack / TypeScript / ECharts / CodeMirror / PDF/Excel）。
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
export const VUETYPESCRIPTADMINTEMPLATE_PROJECT = {
  name: "vue-typescript-admin-template",
  slug: "vue-typescript-admin-template",
  stack: ["Vue","Webpack","TypeScript","ECharts","CodeMirror","PDF/Excel"],
  source: "front-end",
  sourceLabel: "前端项目库",
  description: "<p align=\"center\"",
  domainCount: 6,
  moduleCount: 54,
}

/** 业务域清单：每个域是一张能筛选、能增删改的表 */
export const VUETYPESCRIPTADMINTEMPLATE_DOMAINS = [
  {
    "key": "vue-typescript-admin-template::views",
    "label": "views",
    "name": "views",
    "page": null,
    "modules": [
      {
        "name": "charts",
        "label": "可视化看板",
        "dir": "src/views/charts",
        "type": "功能目录",
        "file": "src/views/charts/bar-chart.vue",
        "lines": 30,
        "fileCount": 3,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "extends",
            "default"
          ],
          "imports": [
            "vue-property-decorator"
          ],
          "elements": [
            "bar-chart",
            "line-chart",
            "mixed-chart"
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
              "file": "src/views/charts/bar-chart.vue",
              "lines": 30
            },
            {
              "file": "src/views/charts/line-chart.vue",
              "lines": 30
            },
            {
              "file": "src/views/charts/mixed-chart.vue",
              "lines": 30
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
        "lines": 57,
        "fileCount": 1,
        "empty": "",
        "pattern": "form-editor",
        "patternLabel": "表单编辑",
        "confidence": 0.5,
        "columnCount": 0,
        "fieldCount": 3,
        "profile": {
          "exports": [
            "extends",
            "default"
          ],
          "imports": [
            "vue-property-decorator"
          ],
          "elements": [
            "el-tabs",
            "el-tab-pane",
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
          "dirFiles": [
            {
              "file": "src/views/clipboard/index.vue",
              "lines": 57
            }
          ]
        }
      },
      {
        "name": "components-demo",
        "label": "示例",
        "dir": "src/views/components-demo",
        "type": "功能目录",
        "file": "src/views/components-demo/mixin.vue",
        "lines": 336,
        "fileCount": 7,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.85,
        "columnCount": 3,
        "fieldCount": 2,
        "profile": {
          "exports": [
            "extends",
            "default"
          ],
          "imports": [
            "vue-property-decorator",
            "vue-count-to",
            "element-ui"
          ],
          "elements": [
            "el-row",
            "el-card",
            "el-col",
            "router-link",
            "count-to",
            "el-dropdown",
            "el-button",
            "el-dropdown-menu",
            "el-checkbox-group",
            "el-checkbox",
            "el-input",
            "el-date-picker",
            "el-tag",
            "markdown-editor",
            "el-alert",
            "el-tooltip",
            "draggable-kanban",
            "el-dialog",
            "el-select",
            "el-option",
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
              "file": "src/views/components-demo/mixin.vue",
              "lines": 336
            },
            {
              "file": "src/views/components-demo/count-to.vue",
              "lines": 289
            },
            {
              "file": "src/views/components-demo/sticky.vue",
              "lines": 169
            },
            {
              "file": "src/views/components-demo/markdown.vue",
              "lines": 166
            },
            {
              "file": "src/views/components-demo/back-to-top.vue",
              "lines": 159
            },
            {
              "file": "src/views/components-demo/draggable-kanban.vue",
              "lines": 92
            },
            {
              "file": "src/views/components-demo/draggable-dialog.vue",
              "lines": 88
            },
            {
              "file": "src/views/components-demo/split-pane.vue",
              "lines": 83
            },
            {
              "file": "src/views/components-demo/avatar-upload.vue",
              "lines": 75
            },
            {
              "file": "src/views/components-demo/draggable-select.vue",
              "lines": 59
            },
            {
              "file": "src/views/components-demo/tinymce.vue",
              "lines": 59
            },
            {
              "file": "src/views/components-demo/draggable-list.vue",
              "lines": 47
            },
            {
              "file": "src/views/components-demo/json-editor.vue",
              "lines": 45
            },
            {
              "file": "src/views/components-demo/dropzone.vue",
              "lines": 43
            }
          ]
        }
      },
      {
        "name": "dashboard",
        "label": "仪表盘",
        "dir": "src/views/dashboard",
        "type": "功能目录",
        "file": "src/views/dashboard/admin/components/TodoList/index.vue",
        "lines": 529,
        "fileCount": 7,
        "empty": "",
        "pattern": "dashboard",
        "patternLabel": "仪表盘",
        "confidence": 0.65,
        "columnCount": 3,
        "fieldCount": 1,
        "profile": {
          "exports": [
            "extends",
            "default"
          ],
          "imports": [
            "vue-property-decorator",
            "echarts"
          ],
          "elements": [
            "github-corner",
            "panel-group",
            "el-row",
            "line-chart",
            "el-col",
            "radar-chart",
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
              "file": "src/views/dashboard/admin/components/TodoList/index.vue",
              "lines": 529
            },
            {
              "file": "src/views/dashboard/admin/components/PanelGroup.vue",
              "lines": 251
            },
            {
              "file": "src/views/dashboard/admin/index.vue",
              "lines": 157
            },
            {
              "file": "src/views/dashboard/admin/components/BoxCard.vue",
              "lines": 138
            },
            {
              "file": "src/views/dashboard/admin/components/LineChart.vue",
              "lines": 122
            },
            {
              "file": "src/views/dashboard/admin/components/RadarChart.vue",
              "lines": 105
            },
            {
              "file": "src/views/dashboard/editor/index.vue",
              "lines": 95
            },
            {
              "file": "src/views/dashboard/admin/components/BarChart.vue",
              "lines": 93
            },
            {
              "file": "src/views/dashboard/admin/components/TodoList/Todo.vue",
              "lines": 93
            },
            {
              "file": "src/views/dashboard/admin/components/TransactionTable.vue",
              "lines": 72
            },
            {
              "file": "src/views/dashboard/admin/components/PieChart.vue",
              "lines": 70
            },
            {
              "file": "src/views/dashboard/index.vue",
              "lines": 34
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
        "lines": 42,
        "fileCount": 3,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "extends",
            "default"
          ],
          "imports": [
            "vue-property-decorator"
          ],
          "elements": [
            "error-a",
            "error-b"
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
              "lines": 42
            },
            {
              "file": "src/views/error-log/components/ErrorTestA.vue",
              "lines": 17
            },
            {
              "file": "src/views/error-log/components/ErrorTestB.vue",
              "lines": 17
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
        "lines": 284,
        "fileCount": 2,
        "empty": "",
        "pattern": "dashboard",
        "patternLabel": "仪表盘",
        "confidence": 0.2,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "extends",
            "default"
          ],
          "imports": [
            "vue-property-decorator"
          ],
          "elements": [
            "el-button",
            "el-row",
            "el-col",
            "router-link",
            "el-dialog"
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
              "file": "src/views/error-page/404.vue",
              "lines": 284
            },
            {
              "file": "src/views/error-page/401.vue",
              "lines": 132
            }
          ]
        }
      },
      {
        "name": "excel",
        "label": "excel",
        "dir": "src/views/excel",
        "type": "功能目录",
        "file": "src/views/excel/components/AutoWidthOption.vue",
        "lines": 39,
        "fileCount": 7,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 8,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "extends",
            "default"
          ],
          "imports": [
            "vue-property-decorator",
            "element-ui"
          ],
          "elements": [
            "el-radio-group",
            "el-radio",
            "el-select",
            "el-option",
            "el-input",
            "el-button",
            "el-tag",
            "el-table",
            "el-table-column",
            "filename-option",
            "auto-width-option",
            "book-type-option",
            "upload-excel-component"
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
              "file": "src/views/excel/select-excel.vue",
              "lines": 140
            },
            {
              "file": "src/views/excel/export-excel.vue",
              "lines": 139
            },
            {
              "file": "src/views/excel/merge-header.vue",
              "lines": 115
            },
            {
              "file": "src/views/excel/upload-excel.vue",
              "lines": 55
            },
            {
              "file": "src/views/excel/components/AutoWidthOption.vue",
              "lines": 39
            },
            {
              "file": "src/views/excel/components/BookTypeOption.vue",
              "lines": 38
            },
            {
              "file": "src/views/excel/components/FilenameOption.vue",
              "lines": 34
            }
          ]
        }
      },
      {
        "name": "i18n-demo",
        "label": "示例",
        "dir": "src/views/i18n-demo",
        "type": "功能目录",
        "file": "src/views/i18n-demo/index.vue",
        "lines": 262,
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
            "el-card",
            "svg-icon",
            "el-radio-group",
            "el-radio",
            "el-tag"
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
              "file": "src/views/i18n-demo/index.vue",
              "lines": 262
            },
            {
              "file": "src/views/i18n-demo/local.ts",
              "lines": 123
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
        "lines": 346,
        "fileCount": 3,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "extends",
            "default"
          ],
          "imports": [
            "vue-property-decorator"
          ],
          "elements": [
            "el-form",
            "lang-select",
            "el-form-item",
            "svg-icon",
            "el-input",
            "el-tooltip"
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
              "lines": 346
            },
            {
              "file": "src/views/login/components/SocialSignin.vue",
              "lines": 88
            },
            {
              "file": "src/views/login/auth-redirect.vue",
              "lines": 21
            }
          ]
        }
      },
      {
        "name": "nested",
        "label": "nested",
        "dir": "src/views/nested",
        "type": "功能目录",
        "file": "src/views/nested/menu1/menu1-2/index.vue",
        "lines": 26,
        "fileCount": 7,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "extends",
            "default"
          ],
          "imports": [
            "vue-property-decorator"
          ],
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
              "file": "src/views/nested/menu1/menu1-2/index.vue",
              "lines": 26
            },
            {
              "file": "src/views/nested/menu1/index.vue",
              "lines": 25
            },
            {
              "file": "src/views/nested/menu1/menu1-1/index.vue",
              "lines": 21
            },
            {
              "file": "src/views/nested/menu1/menu1-2/menu1-2-1/index.vue",
              "lines": 19
            },
            {
              "file": "src/views/nested/menu1/menu1-2/menu1-2-2/index.vue",
              "lines": 19
            },
            {
              "file": "src/views/nested/menu1/menu1-3/index.vue",
              "lines": 19
            },
            {
              "file": "src/views/nested/menu2/index.vue",
              "lines": 18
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
        "lines": 363,
        "fileCount": 4,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.65,
        "columnCount": 4,
        "fieldCount": 3,
        "profile": {
          "exports": [
            "extends",
            "default"
          ],
          "imports": [
            "vue-property-decorator"
          ],
          "elements": [
            "el-button",
            "el-table",
            "el-table-column",
            "switch-roles",
            "el-tag",
            "el-tabs",
            "el-tab-pane",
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
          "dirFiles": [
            {
              "file": "src/views/permission/role.vue",
              "lines": 363
            },
            {
              "file": "src/views/permission/directive.vue",
              "lines": 169
            },
            {
              "file": "src/views/permission/components/SwitchRoles.vue",
              "lines": 37
            },
            {
              "file": "src/views/permission/page.vue",
              "lines": 25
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
        "lines": 108,
        "fileCount": 5,
        "empty": "",
        "pattern": "form-editor",
        "patternLabel": "表单编辑",
        "confidence": 0.2,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "extends",
            "default"
          ],
          "imports": [
            "vue-property-decorator"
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
              "file": "src/views/profile/components/Activity.vue",
              "lines": 200
            },
            {
              "file": "src/views/profile/components/UserCard.vue",
              "lines": 149
            },
            {
              "file": "src/views/profile/index.vue",
              "lines": 108
            },
            {
              "file": "src/views/profile/components/Timeline.vue",
              "lines": 50
            },
            {
              "file": "src/views/profile/components/Account.vue",
              "lines": 39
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
        "lines": 21,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "extends",
            "default"
          ],
          "imports": [
            "vue-property-decorator"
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
              "file": "src/views/redirect/index.vue",
              "lines": 21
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
        "lines": 80,
        "fileCount": 2,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 7,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "extends",
            "default"
          ],
          "imports": [
            "vue-property-decorator"
          ],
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
              "lines": 124
            },
            {
              "file": "src/views/tab/index.vue",
              "lines": 80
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
        "lines": 29,
        "fileCount": 6,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.85,
        "columnCount": 11,
        "fieldCount": 1,
        "profile": {
          "exports": [
            "extends",
            "default"
          ],
          "imports": [
            "vue-property-decorator",
            "sortablejs"
          ],
          "elements": [
            "fixed-header-table",
            "unfixed-header-table",
            "el-input",
            "el-select",
            "el-option",
            "el-button",
            "el-checkbox",
            "el-table",
            "el-table-column",
            "svg-icon",
            "el-tag",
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
              "lines": 576
            },
            {
              "file": "src/views/table/draggable-table.vue",
              "lines": 195
            },
            {
              "file": "src/views/table/inline-edit-table.vue",
              "lines": 188
            },
            {
              "file": "src/views/table/dynamic-table/components/FixedHeaderTable.vue",
              "lines": 79
            },
            {
              "file": "src/views/table/dynamic-table/components/UnfixedHeaderTable.vue",
              "lines": 67
            },
            {
              "file": "src/views/table/dynamic-table/index.vue",
              "lines": 29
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
        "lines": 117,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.55,
        "columnCount": 4,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [],
          "elements": [
            "el-input",
            "el-button",
            "el-table",
            "el-table-column",
            "el-tag"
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
              "file": "src/views/zip/index.vue",
              "lines": 117
            }
          ]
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
      },
      {
        "key": "Drag",
        "label": "Drag"
      }
    ],
    "fields": [
      {
        "key": "f_1",
        "label": "use clipboard directly",
        "type": "input"
      },
      {
        "key": "f_2",
        "label": "Please input",
        "type": "input"
      },
      {
        "key": "f_4",
        "label": "Please select",
        "type": "input"
      },
      {
        "key": "f_7",
        "label": "Admin-OR-Editor",
        "type": "input"
      },
      {
        "key": "f_5",
        "label": "item.displayName+",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "f_1",
        "label": "use clipboard directly",
        "type": "input"
      },
      {
        "key": "f_2",
        "label": "Please input",
        "type": "input"
      },
      {
        "key": "f_4",
        "label": "Please select",
        "type": "input"
      },
      {
        "key": "f_7",
        "label": "Admin-OR-Editor",
        "type": "input"
      }
    ],
    "actions": [
      {
        "label": "copy"
      },
      {
        "label": "Platform"
      },
      {
        "label": "Link"
      },
      {
        "label": "publish"
      },
      {
        "label": "placeholder"
      }
    ],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "vue-typescript-admin-template::src/views/table#0",
        "ID": "ID-1154",
        "Date": "8月13日",
        "Title": "Title-14",
        "Author": "Author-71",
        "Importance": "Importance-10",
        "Readings": "Readings-77",
        "Status": "已离线",
        "Drag": "Drag-98",
        "Actions": "Actions-95",
        "name": "示例用户 C",
        "fruit": "fruit-90"
      },
      {
        "__id": "vue-typescript-admin-template::src/views/table#1",
        "ID": "ID-2890",
        "Date": "9月12日",
        "Title": "Title-45",
        "Author": "Author-22",
        "Importance": "Importance-79",
        "Readings": "Readings-52",
        "Status": "异常",
        "Drag": "Drag-31",
        "Actions": "Actions-60",
        "name": "示例用户 C",
        "fruit": "fruit-31"
      },
      {
        "__id": "vue-typescript-admin-template::src/views/table#2",
        "ID": "ID-4940",
        "Date": "2月15日",
        "Title": "Title-54",
        "Author": "Author-43",
        "Importance": "Importance-52",
        "Readings": "Readings-15",
        "Status": "正常",
        "Drag": "Drag-22",
        "Actions": "Actions-97",
        "name": "示例用户 C",
        "fruit": "fruit-74"
      },
      {
        "__id": "vue-typescript-admin-template::src/views/table#3",
        "ID": "ID-1654",
        "Date": "3月22日",
        "Title": "Title-65",
        "Author": "Author-32",
        "Importance": "Importance-63",
        "Readings": "Readings-44",
        "Status": "待处理",
        "Drag": "Drag-73",
        "Actions": "Actions-22",
        "name": "示例用户 C",
        "fruit": "fruit-69"
      },
      {
        "__id": "vue-typescript-admin-template::src/views/table#4",
        "ID": "ID-4405",
        "Date": "4月21日",
        "Title": "Title-42",
        "Author": "Author-81",
        "Importance": "Importance-40",
        "Readings": "Readings-21",
        "Status": "已离线",
        "Drag": "Drag-56",
        "Actions": "Actions-59",
        "name": "示例用户 C",
        "fruit": "fruit-60"
      },
      {
        "__id": "vue-typescript-admin-template::src/views/table#5",
        "ID": "ID-3533",
        "Date": "1月4日",
        "Title": "Title-37",
        "Author": "Author-72",
        "Importance": "Importance-91",
        "Readings": "Readings-42",
        "Status": "异常",
        "Drag": "Drag-97",
        "Actions": "Actions-62",
        "name": "示例用户 C",
        "fruit": "fruit-33"
      },
      {
        "__id": "vue-typescript-admin-template::src/views/table#6",
        "ID": "ID-7957",
        "Date": "10月3日",
        "Title": "Title-64",
        "Author": "Author-69",
        "Importance": "Importance-60",
        "Readings": "Readings-69",
        "Status": "正常",
        "Drag": "Drag-72",
        "Actions": "Actions-79",
        "name": "示例用户 B",
        "fruit": "fruit-40"
      },
      {
        "__id": "vue-typescript-admin-template::src/views/table#7",
        "ID": "ID-8125",
        "Date": "7月6日",
        "Title": "Title-15",
        "Author": "Author-28",
        "Importance": "Importance-55",
        "Readings": "Readings-58",
        "Status": "待处理",
        "Drag": "Drag-33",
        "Actions": "Actions-40",
        "name": "示例用户 A",
        "fruit": "fruit-57"
      }
    ],
    "profile": {
      "exports": [
        "extends",
        "default"
      ],
      "imports": [
        "vue-property-decorator",
        "vue-count-to",
        "element-ui",
        "echarts",
        "sortablejs"
      ],
      "elements": [
        "bar-chart",
        "line-chart",
        "mixed-chart",
        "el-tabs",
        "el-tab-pane",
        "el-input",
        "el-button",
        "el-row",
        "el-card",
        "el-col",
        "router-link",
        "count-to",
        "el-dropdown",
        "el-dropdown-menu",
        "el-checkbox-group",
        "el-checkbox",
        "el-date-picker",
        "el-tag",
        "markdown-editor",
        "el-alert",
        "el-tooltip",
        "draggable-kanban",
        "el-dialog",
        "el-select",
        "el-option",
        "el-table",
        "el-table-column",
        "github-corner",
        "panel-group",
        "radar-chart",
        "pie-chart",
        "transaction-table"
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
        "file": "src/views/charts/bar-chart.vue",
        "lines": 30
      },
      {
        "file": "src/views/charts/line-chart.vue",
        "lines": 30
      },
      {
        "file": "src/views/charts/mixed-chart.vue",
        "lines": 30
      },
      {
        "file": "src/views/clipboard/index.vue",
        "lines": 57
      },
      {
        "file": "src/views/components-demo/mixin.vue",
        "lines": 336
      },
      {
        "file": "src/views/components-demo/count-to.vue",
        "lines": 289
      },
      {
        "file": "src/views/components-demo/sticky.vue",
        "lines": 169
      },
      {
        "file": "src/views/components-demo/markdown.vue",
        "lines": 166
      },
      {
        "file": "src/views/components-demo/back-to-top.vue",
        "lines": 159
      },
      {
        "file": "src/views/components-demo/draggable-kanban.vue",
        "lines": 92
      },
      {
        "file": "src/views/components-demo/draggable-dialog.vue",
        "lines": 88
      },
      {
        "file": "src/views/components-demo/split-pane.vue",
        "lines": 83
      },
      {
        "file": "src/views/components-demo/avatar-upload.vue",
        "lines": 75
      },
      {
        "file": "src/views/components-demo/draggable-select.vue",
        "lines": 59
      },
      {
        "file": "src/views/components-demo/tinymce.vue",
        "lines": 59
      },
      {
        "file": "src/views/components-demo/draggable-list.vue",
        "lines": 47
      },
      {
        "file": "src/views/components-demo/json-editor.vue",
        "lines": 45
      },
      {
        "file": "src/views/components-demo/dropzone.vue",
        "lines": 43
      },
      {
        "file": "src/views/dashboard/admin/components/TodoList/index.vue",
        "lines": 529
      },
      {
        "file": "src/views/dashboard/admin/components/PanelGroup.vue",
        "lines": 251
      },
      {
        "file": "src/views/dashboard/admin/index.vue",
        "lines": 157
      },
      {
        "file": "src/views/dashboard/admin/components/BoxCard.vue",
        "lines": 138
      },
      {
        "file": "src/views/dashboard/admin/components/LineChart.vue",
        "lines": 122
      },
      {
        "file": "src/views/dashboard/admin/components/RadarChart.vue",
        "lines": 105
      },
      {
        "file": "src/views/dashboard/editor/index.vue",
        "lines": 95
      },
      {
        "file": "src/views/dashboard/admin/components/BarChart.vue",
        "lines": 93
      },
      {
        "file": "src/views/dashboard/admin/components/TodoList/Todo.vue",
        "lines": 93
      },
      {
        "file": "src/views/dashboard/admin/components/TransactionTable.vue",
        "lines": 72
      },
      {
        "file": "src/views/dashboard/admin/components/PieChart.vue",
        "lines": 70
      },
      {
        "file": "src/views/dashboard/index.vue",
        "lines": 34
      },
      {
        "file": "src/views/error-log/index.vue",
        "lines": 42
      },
      {
        "file": "src/views/error-log/components/ErrorTestA.vue",
        "lines": 17
      },
      {
        "file": "src/views/error-log/components/ErrorTestB.vue",
        "lines": 17
      },
      {
        "file": "src/views/error-page/404.vue",
        "lines": 284
      },
      {
        "file": "src/views/error-page/401.vue",
        "lines": 132
      },
      {
        "file": "src/views/excel/select-excel.vue",
        "lines": 140
      },
      {
        "file": "src/views/excel/export-excel.vue",
        "lines": 139
      },
      {
        "file": "src/views/excel/merge-header.vue",
        "lines": 115
      },
      {
        "file": "src/views/excel/upload-excel.vue",
        "lines": 55
      },
      {
        "file": "src/views/excel/components/AutoWidthOption.vue",
        "lines": 39
      },
      {
        "file": "src/views/excel/components/BookTypeOption.vue",
        "lines": 38
      },
      {
        "file": "src/views/excel/components/FilenameOption.vue",
        "lines": 34
      },
      {
        "file": "src/views/i18n-demo/index.vue",
        "lines": 262
      },
      {
        "file": "src/views/i18n-demo/local.ts",
        "lines": 123
      },
      {
        "file": "src/views/login/index.vue",
        "lines": 346
      },
      {
        "file": "src/views/login/components/SocialSignin.vue",
        "lines": 88
      },
      {
        "file": "src/views/login/auth-redirect.vue",
        "lines": 21
      },
      {
        "file": "src/views/nested/menu1/menu1-2/index.vue",
        "lines": 26
      },
      {
        "file": "src/views/nested/menu1/index.vue",
        "lines": 25
      },
      {
        "file": "src/views/nested/menu1/menu1-1/index.vue",
        "lines": 21
      },
      {
        "file": "src/views/nested/menu1/menu1-2/menu1-2-1/index.vue",
        "lines": 19
      },
      {
        "file": "src/views/nested/menu1/menu1-2/menu1-2-2/index.vue",
        "lines": 19
      },
      {
        "file": "src/views/nested/menu1/menu1-3/index.vue",
        "lines": 19
      },
      {
        "file": "src/views/nested/menu2/index.vue",
        "lines": 18
      },
      {
        "file": "src/views/permission/role.vue",
        "lines": 363
      },
      {
        "file": "src/views/permission/directive.vue",
        "lines": 169
      },
      {
        "file": "src/views/permission/components/SwitchRoles.vue",
        "lines": 37
      },
      {
        "file": "src/views/permission/page.vue",
        "lines": 25
      },
      {
        "file": "src/views/profile/components/Activity.vue",
        "lines": 200
      },
      {
        "file": "src/views/profile/components/UserCard.vue",
        "lines": 149
      },
      {
        "file": "src/views/redirect/index.vue",
        "lines": 21
      },
      {
        "file": "src/views/tab/components/TabPane.vue",
        "lines": 124
      },
      {
        "file": "src/views/table/complex-table.vue",
        "lines": 576
      },
      {
        "file": "src/views/zip/index.vue",
        "lines": 117
      }
    ],
    "confidence": 0.32
  },
  {
    "key": "vue-typescript-admin-template::src/views/example",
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
        "file": "src/views/example/components/Dropdown/index.ts",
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
            "extends",
            "default"
          ],
          "imports": [
            "vue-property-decorator"
          ],
          "elements": [
            "el-form",
            "comment-dropdown",
            "platform-dropdown",
            "source-url-dropdown",
            "el-button",
            "el-row",
            "el-col",
            "el-form-item",
            "material-input",
            "el-select",
            "el-option",
            "el-date-picker",
            "el-rate",
            "el-input",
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
              "lines": 388
            },
            {
              "file": "src/views/example/list.vue",
              "lines": 159
            },
            {
              "file": "src/views/example/components/Dropdown/Platform.vue",
              "lines": 52
            },
            {
              "file": "src/views/example/components/Dropdown/SourceUrl.vue",
              "lines": 51
            },
            {
              "file": "src/views/example/components/Dropdown/Comment.vue",
              "lines": 49
            },
            {
              "file": "src/views/example/components/Warning.vue",
              "lines": 19
            },
            {
              "file": "src/views/example/create.vue",
              "lines": 17
            },
            {
              "file": "src/views/example/edit.vue",
              "lines": 17
            },
            {
              "file": "src/views/example/components/Dropdown/index.ts",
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
        "lines": 388,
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
            "comment-dropdown",
            "platform-dropdown",
            "source-url-dropdown",
            "el-button",
            "el-row",
            "el-col",
            "el-form-item",
            "material-input",
            "el-select"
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
        "lines": 49,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "extends",
            "default"
          ],
          "imports": [
            "vue-property-decorator"
          ],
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
        "lines": 52,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 3,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "extends",
            "default"
          ],
          "imports": [
            "vue-property-decorator"
          ],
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
        "lines": 51,
        "fileCount": 1,
        "empty": "",
        "pattern": "form-editor",
        "patternLabel": "表单编辑",
        "confidence": 0.2,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "extends",
            "default"
          ],
          "imports": [
            "vue-property-decorator"
          ],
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
            "extends",
            "default"
          ],
          "imports": [
            "vue-property-decorator"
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
        "__id": "vue-typescript-admin-template::src/views/example#0",
        "ID": "ID-8726",
        "Date": "6月3日",
        "Author": "Author-47",
        "Importance": "Importance-66",
        "Status": "正常",
        "Title": "Title-70",
        "Actions": "Actions-41"
      },
      {
        "__id": "vue-typescript-admin-template::src/views/example#1",
        "ID": "ID-8862",
        "Date": "11月2日",
        "Author": "Author-52",
        "Importance": "Importance-35",
        "Status": "待处理",
        "Title": "Title-47",
        "Actions": "Actions-60"
      },
      {
        "__id": "vue-typescript-admin-template::src/views/example#2",
        "ID": "ID-3904",
        "Date": "12月25日",
        "Author": "Author-13",
        "Importance": "Importance-88",
        "Status": "已离线",
        "Title": "Title-56",
        "Actions": "Actions-81"
      },
      {
        "__id": "vue-typescript-admin-template::src/views/example#3",
        "ID": "ID-5626",
        "Date": "1月24日",
        "Author": "Author-84",
        "Importance": "Importance-27",
        "Status": "异常",
        "Title": "Title-99",
        "Actions": "Actions-22"
      },
      {
        "__id": "vue-typescript-admin-template::src/views/example#4",
        "ID": "ID-5015",
        "Date": "10月27日",
        "Author": "Author-81",
        "Importance": "Importance-60",
        "Status": "正常",
        "Title": "Title-38",
        "Actions": "Actions-59"
      },
      {
        "__id": "vue-typescript-admin-template::src/views/example#5",
        "ID": "ID-7179",
        "Date": "3月2日",
        "Author": "Author-34",
        "Importance": "Importance-49",
        "Status": "待处理",
        "Title": "Title-17",
        "Actions": "Actions-32"
      },
      {
        "__id": "vue-typescript-admin-template::src/views/example#6",
        "ID": "ID-3247",
        "Date": "12月21日",
        "Author": "Author-75",
        "Importance": "Importance-90",
        "Status": "已离线",
        "Title": "Title-46",
        "Actions": "Actions-45"
      },
      {
        "__id": "vue-typescript-admin-template::src/views/example#7",
        "ID": "ID-2357",
        "Date": "9月16日",
        "Author": "Author-12",
        "Importance": "Importance-89",
        "Status": "异常",
        "Title": "Title-63",
        "Actions": "Actions-58"
      }
    ],
    "profile": {
      "exports": [
        "extends",
        "default"
      ],
      "imports": [
        "vue-property-decorator"
      ],
      "elements": [
        "el-form",
        "comment-dropdown",
        "platform-dropdown",
        "source-url-dropdown",
        "el-button",
        "el-row",
        "el-col",
        "el-form-item",
        "material-input",
        "el-select",
        "el-option",
        "el-date-picker",
        "el-rate",
        "el-input",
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
        "lines": 388
      },
      {
        "file": "src/views/example/list.vue",
        "lines": 159
      },
      {
        "file": "src/views/example/components/Dropdown/Platform.vue",
        "lines": 52
      },
      {
        "file": "src/views/example/components/Dropdown/SourceUrl.vue",
        "lines": 51
      },
      {
        "file": "src/views/example/components/Dropdown/Comment.vue",
        "lines": 49
      },
      {
        "file": "src/views/example/components/Warning.vue",
        "lines": 19
      },
      {
        "file": "src/views/example/create.vue",
        "lines": 17
      },
      {
        "file": "src/views/example/edit.vue",
        "lines": 17
      },
      {
        "file": "src/views/example/components/Dropdown/index.ts",
        "lines": 4
      }
    ],
    "confidence": 0.27
  },
  {
    "key": "vue-typescript-admin-template::components",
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
            "extends",
            "default"
          ],
          "imports": [
            "vue-property-decorator"
          ],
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
        "name": "ServiceWorkerUpdatePopup",
        "label": "服务层",
        "dir": "src/pwa/components/ServiceWorkerUpdatePopup.vue",
        "type": "自研组件",
        "file": "src/pwa/components/ServiceWorkerUpdatePopup.vue",
        "lines": 68,
        "fileCount": 1,
        "empty": "",
        "pattern": "detail",
        "patternLabel": "详情页",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "extends",
            "default"
          ],
          "imports": [
            "vue-property-decorator"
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
        "name": "BoxCard",
        "label": "BoxCard",
        "dir": "src/views/dashboard/admin/components/BoxCard.vue",
        "type": "自研组件",
        "file": "src/views/dashboard/admin/components/BoxCard.vue",
        "lines": 138,
        "fileCount": 1,
        "empty": "",
        "pattern": "list",
        "patternLabel": "卡片列表",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "extends",
            "default"
          ],
          "imports": [
            "vue-property-decorator"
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
        "name": "PanelGroup",
        "label": "PanelGroup",
        "dir": "src/views/dashboard/admin/components/PanelGroup.vue",
        "type": "自研组件",
        "file": "src/views/dashboard/admin/components/PanelGroup.vue",
        "lines": 251,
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
        "lines": 70,
        "fileCount": 1,
        "empty": "",
        "pattern": "chart",
        "patternLabel": "图表看板",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "extends",
            "default"
          ],
          "imports": [
            "echarts",
            "vue-property-decorator",
            "vue-class-component"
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
        "name": "RadarChart",
        "label": "可视化看板",
        "dir": "src/views/dashboard/admin/components/RadarChart.vue",
        "type": "自研组件",
        "file": "src/views/dashboard/admin/components/RadarChart.vue",
        "lines": 105,
        "fileCount": 1,
        "empty": "",
        "pattern": "chart",
        "patternLabel": "图表看板",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "extends",
            "default"
          ],
          "imports": [
            "echarts",
            "vue-property-decorator",
            "vue-class-component"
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
        "name": "TransactionTable",
        "label": "TransactionTable",
        "dir": "src/views/dashboard/admin/components/TransactionTable.vue",
        "type": "自研组件",
        "file": "src/views/dashboard/admin/components/TransactionTable.vue",
        "lines": 72,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 3,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "extends",
            "default"
          ],
          "imports": [
            "vue-property-decorator"
          ],
          "elements": [
            "el-table",
            "el-table-column",
            "el-tag"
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
        "lines": 17,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "extends",
            "default"
          ],
          "imports": [
            "vue-property-decorator"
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
        "name": "ErrorTestB",
        "label": "测试",
        "dir": "src/views/error-log/components/ErrorTestB.vue",
        "type": "自研组件",
        "file": "src/views/error-log/components/ErrorTestB.vue",
        "lines": 17,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "extends",
            "default"
          ],
          "imports": [
            "vue-property-decorator"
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
        "name": "AutoWidthOption",
        "label": "AutoWidthOption",
        "dir": "src/views/excel/components/AutoWidthOption.vue",
        "type": "自研组件",
        "file": "src/views/excel/components/AutoWidthOption.vue",
        "lines": 39,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "extends",
            "default"
          ],
          "imports": [
            "vue-property-decorator"
          ],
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
        "lines": 38,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "extends",
            "default"
          ],
          "imports": [
            "vue-property-decorator"
          ],
          "elements": [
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
          "dirFiles": []
        }
      },
      {
        "name": "FilenameOption",
        "label": "文件管理",
        "dir": "src/views/excel/components/FilenameOption.vue",
        "type": "自研组件",
        "file": "src/views/excel/components/FilenameOption.vue",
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
            "extends",
            "default"
          ],
          "imports": [
            "vue-property-decorator"
          ],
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
        "lines": 88,
        "fileCount": 1,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "extends",
            "default"
          ],
          "imports": [
            "vue-property-decorator"
          ],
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
        "lines": 37,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "extends",
            "default"
          ],
          "imports": [
            "vue-property-decorator"
          ],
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
          "exports": [
            "extends",
            "default"
          ],
          "imports": [
            "vue-property-decorator"
          ],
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
        "lines": 200,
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
        "lines": 50,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "extends",
            "default"
          ],
          "imports": [
            "vue-property-decorator"
          ],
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
        "lines": 124,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 5,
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
        "name": "FixedHeaderTable",
        "label": "FixedHeaderTable",
        "dir": "src/views/table/dynamic-table/components/FixedHeaderTable.vue",
        "type": "自研组件",
        "file": "src/views/table/dynamic-table/components/FixedHeaderTable.vue",
        "lines": 79,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 2,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "extends",
            "default"
          ],
          "imports": [
            "vue-property-decorator"
          ],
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
        "name": "UnfixedHeaderTable",
        "label": "UnfixedHeaderTable",
        "dir": "src/views/table/dynamic-table/components/UnfixedHeaderTable.vue",
        "type": "自研组件",
        "file": "src/views/table/dynamic-table/components/UnfixedHeaderTable.vue",
        "lines": 67,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 2,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "extends",
            "default"
          ],
          "imports": [
            "vue-property-decorator"
          ],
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
        "__id": "vue-typescript-admin-template::src/views/tab/components/TabPane.vue#0",
        "ID": "ID-7882",
        "Date": "12月9日",
        "Title": "Title-72",
        "Author": "Author-53",
        "Importance": "Importance-98"
      },
      {
        "__id": "vue-typescript-admin-template::src/views/tab/components/TabPane.vue#1",
        "ID": "ID-6284",
        "Date": "5月8日",
        "Title": "Title-11",
        "Author": "Author-54",
        "Importance": "Importance-95"
      },
      {
        "__id": "vue-typescript-admin-template::src/views/tab/components/TabPane.vue#2",
        "ID": "ID-1741",
        "Date": "10月19日",
        "Title": "Title-38",
        "Author": "Author-23",
        "Importance": "Importance-96"
      },
      {
        "__id": "vue-typescript-admin-template::src/views/tab/components/TabPane.vue#3",
        "ID": "ID-6782",
        "Date": "11月18日",
        "Title": "Title-59",
        "Author": "Author-14",
        "Importance": "Importance-77"
      },
      {
        "__id": "vue-typescript-admin-template::src/views/tab/components/TabPane.vue#4",
        "ID": "ID-5207",
        "Date": "4月5日",
        "Title": "Title-46",
        "Author": "Author-13",
        "Importance": "Importance-18"
      },
      {
        "__id": "vue-typescript-admin-template::src/views/tab/components/TabPane.vue#5",
        "ID": "ID-5673",
        "Date": "5月16日",
        "Title": "Title-75",
        "Author": "Author-78",
        "Importance": "Importance-69"
      },
      {
        "__id": "vue-typescript-admin-template::src/views/tab/components/TabPane.vue#6",
        "ID": "ID-7029",
        "Date": "2月19日",
        "Title": "Title-72",
        "Author": "Author-41",
        "Importance": "Importance-84"
      },
      {
        "__id": "vue-typescript-admin-template::src/views/tab/components/TabPane.vue#7",
        "ID": "ID-3743",
        "Date": "3月18日",
        "Title": "Title-19",
        "Author": "Author-72",
        "Importance": "Importance-77"
      }
    ],
    "profile": {
      "exports": [
        "extends",
        "default"
      ],
      "imports": [
        "vue-property-decorator",
        "echarts",
        "vue-class-component"
      ],
      "elements": [
        "keep-alive",
        "router-view",
        "el-card",
        "pan-thumb",
        "el-progress",
        "el-row",
        "el-col",
        "svg-icon",
        "count-to",
        "el-table",
        "el-table-column",
        "el-tag",
        "el-radio-group",
        "el-radio",
        "el-select",
        "el-option",
        "el-input",
        "el-radio-button",
        "el-form",
        "el-form-item",
        "el-button",
        "el-timeline",
        "el-timeline-item",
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
      "assets": []
    },
    "files": [],
    "confidence": 0.08
  },
  {
    "key": "vue-typescript-admin-template::src/views/icons",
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
        "lines": 113,
        "fileCount": 3,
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
            "vue-property-decorator"
          ],
          "elements": [
            "el-tabs",
            "el-tab-pane",
            "el-tooltip",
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
              "file": "src/views/icons/index.vue",
              "lines": 113
            },
            {
              "file": "src/views/icons/element-icons.ts",
              "lines": 75
            },
            {
              "file": "src/views/icons/svg-icons.ts",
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
        "default"
      ],
      "imports": [
        "vue-property-decorator"
      ],
      "elements": [
        "el-tabs",
        "el-tab-pane",
        "el-tooltip",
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
      "assets": []
    },
    "files": [
      {
        "file": "src/views/icons/index.vue",
        "lines": 113
      },
      {
        "file": "src/views/icons/element-icons.ts",
        "lines": 75
      },
      {
        "file": "src/views/icons/svg-icons.ts",
        "lines": 12
      }
    ],
    "confidence": 0.3
  },
  {
    "key": "vue-typescript-admin-template::src/views/pdf",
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
        "lines": 25,
        "fileCount": 3,
        "empty": "",
        "pattern": "detail",
        "patternLabel": "详情页",
        "confidence": 0.2,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "extends",
            "default"
          ],
          "imports": [
            "vue-property-decorator"
          ],
          "elements": [
            "router-link",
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
              "file": "src/views/pdf/download.vue",
              "lines": 198
            },
            {
              "file": "src/views/pdf/content.ts",
              "lines": 59
            },
            {
              "file": "src/views/pdf/index.vue",
              "lines": 25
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
        "extends",
        "default"
      ],
      "imports": [
        "vue-property-decorator"
      ],
      "elements": [
        "router-link",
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
      "assets": []
    },
    "files": [
      {
        "file": "src/views/pdf/download.vue",
        "lines": 198
      },
      {
        "file": "src/views/pdf/content.ts",
        "lines": 59
      },
      {
        "file": "src/views/pdf/index.vue",
        "lines": 25
      }
    ],
    "confidence": 0.2
  },
  {
    "key": "vue-typescript-admin-template::ErrorPages",
    "label": "源码档案",
    "name": "源码档案",
    "page": null,
    "modules": [
      {
        "name": "BarChart",
        "label": "可视化看板",
        "dir": "src/components/Charts/BarChart.vue",
        "type": "自研组件",
        "file": "src/components/Charts/BarChart.vue",
        "lines": 137,
        "fileCount": 1,
        "empty": "",
        "pattern": "chart",
        "patternLabel": "图表看板",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "extends",
            "default"
          ],
          "imports": [
            "echarts",
            "vue-property-decorator",
            "vue-class-component"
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
        "name": "LineChart",
        "label": "可视化看板",
        "dir": "src/components/Charts/LineChart.vue",
        "type": "自研组件",
        "file": "src/components/Charts/LineChart.vue",
        "lines": 193,
        "fileCount": 1,
        "empty": "",
        "pattern": "chart",
        "patternLabel": "图表看板",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "extends",
            "default"
          ],
          "imports": [
            "echarts",
            "vue-property-decorator",
            "vue-class-component"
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
        "name": "MixedChart",
        "label": "可视化看板",
        "dir": "src/components/Charts/MixedChart.vue",
        "type": "自研组件",
        "file": "src/components/Charts/MixedChart.vue",
        "lines": 249,
        "fileCount": 1,
        "empty": "",
        "pattern": "dashboard",
        "patternLabel": "仪表盘",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "extends",
            "default"
          ],
          "imports": [
            "echarts",
            "vue-property-decorator",
            "vue-class-component"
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
        "name": "SidebarItem",
        "label": "SidebarItem",
        "dir": "src/layout/components/Sidebar/SidebarItem.vue",
        "type": "自研组件",
        "file": "src/layout/components/Sidebar/SidebarItem.vue",
        "lines": 184,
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
            "path",
            "vue-property-decorator",
            "vue-router"
          ],
          "elements": [
            "sidebar-item-link",
            "el-menu-item",
            "svg-icon",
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
        "name": "SidebarItemLink",
        "label": "SidebarItemLink",
        "dir": "src/layout/components/Sidebar/SidebarItemLink.vue",
        "type": "自研组件",
        "file": "src/layout/components/Sidebar/SidebarItemLink.vue",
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
            "extends",
            "default"
          ],
          "imports": [
            "vue-property-decorator"
          ],
          "elements": [
            "router-link"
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
        "name": "SidebarLogo",
        "label": "日志",
        "dir": "src/layout/components/Sidebar/SidebarLogo.vue",
        "type": "自研组件",
        "file": "src/layout/components/Sidebar/SidebarLogo.vue",
        "lines": 99,
        "fileCount": 1,
        "empty": "",
        "pattern": "settings",
        "patternLabel": "设置配置",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "extends",
            "default"
          ],
          "imports": [
            "vue-property-decorator"
          ],
          "elements": [
            "router-link"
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
        "name": "guide",
        "label": "guide",
        "dir": "src/views/guide",
        "type": "功能目录",
        "file": "src/views/guide/index.vue",
        "lines": 44,
        "fileCount": 2,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "extends",
            "default"
          ],
          "imports": [
            "driver.js",
            "vue-property-decorator"
          ],
          "elements": [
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
              "file": "src/views/guide/steps.ts",
              "lines": 54
            },
            {
              "file": "src/views/guide/index.vue",
              "lines": 44
            }
          ]
        }
      },
      {
        "name": "ScrollPane",
        "label": "ScrollPane",
        "dir": "src/layout/components/TagsView/ScrollPane.vue",
        "type": "自研组件",
        "file": "src/layout/components/TagsView/ScrollPane.vue",
        "lines": 102,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "extends",
            "default"
          ],
          "imports": [
            "vue-property-decorator"
          ],
          "elements": [
            "el-scrollbar"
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
        "name": "Mallki",
        "label": "Mallki",
        "dir": "src/components/TextHoverEffect/Mallki.vue",
        "type": "自研组件",
        "file": "src/components/TextHoverEffect/Mallki.vue",
        "lines": 115,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "extends",
            "default"
          ],
          "imports": [
            "vue-property-decorator"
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
        "name": "Todo",
        "label": "Todo",
        "dir": "src/views/dashboard/admin/components/TodoList/Todo.vue",
        "type": "自研组件",
        "file": "src/views/dashboard/admin/components/TodoList/Todo.vue",
        "lines": 93,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "extends",
            "default"
          ],
          "imports": [
            "vue-property-decorator"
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
        "file": "src/views/guide/steps.ts",
        "lines": 54
      },
      {
        "file": "src/views/guide/index.vue",
        "lines": 44
      }
    ],
    "confidence": 0,
    "aliases": [
      {
        "key": "vue-typescript-admin-template::Sidebar",
        "name": "Sidebar",
        "label": "Sidebar",
        "path": "",
        "dir": "",
        "modules": 3
      },
      {
        "key": "vue-typescript-admin-template::src/views/guide",
        "name": "src/views/guide",
        "label": "Layout",
        "path": "/guide",
        "dir": "src/views/guide",
        "modules": 1
      },
      {
        "key": "vue-typescript-admin-template::TagsView",
        "name": "TagsView",
        "label": "TagsView",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "vue-typescript-admin-template::TextHoverEffect",
        "name": "TextHoverEffect",
        "label": "TextHoverEffect",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "vue-typescript-admin-template::TodoList",
        "name": "TodoList",
        "label": "TodoList",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "vue-typescript-admin-template::401",
        "name": "401",
        "label": "401",
        "path": "/401",
        "dir": "",
        "modules": 0
      },
      {
        "key": "vue-typescript-admin-template::401.vue",
        "name": "401.vue",
        "label": "401.vue",
        "path": "/401",
        "dir": "",
        "modules": 0
      },
      {
        "key": "vue-typescript-admin-template::404",
        "name": "404",
        "label": "404",
        "path": "/404",
        "dir": "",
        "modules": 0
      },
      {
        "key": "vue-typescript-admin-template::404.vue",
        "name": "404.vue",
        "label": "404.vue",
        "path": "/404",
        "dir": "",
        "modules": 0
      },
      {
        "key": "vue-typescript-admin-template::auth-redirect",
        "name": "auth-redirect",
        "label": "auth-redirect",
        "path": "/auth-redirect",
        "dir": "",
        "modules": 0
      },
      {
        "key": "vue-typescript-admin-template::auth-redirect.vue",
        "name": "auth-redirect.vue",
        "label": "auth-redirect.vue",
        "path": "/auth-redirect",
        "dir": "",
        "modules": 0
      },
      {
        "key": "vue-typescript-admin-template::Clipboard",
        "name": "Clipboard",
        "label": "Clipboard",
        "path": "/clipboard",
        "dir": "",
        "modules": 0
      },
      {
        "key": "vue-typescript-admin-template::ComponentDemo",
        "name": "ComponentDemo",
        "label": "ComponentDemo",
        "path": "/components",
        "dir": "",
        "modules": 0
      },
      {
        "key": "vue-typescript-admin-template::Documentation",
        "name": "Documentation",
        "label": "Documentation",
        "path": "/documentation",
        "dir": "",
        "modules": 0
      },
      {
        "key": "vue-typescript-admin-template::download.vue",
        "name": "download.vue",
        "label": "download.vue",
        "path": "/pdf-download-example",
        "dir": "",
        "modules": 0
      },
      {
        "key": "vue-typescript-admin-template::ErrorLog",
        "name": "ErrorLog",
        "label": "ErrorLog",
        "path": "/error-log",
        "dir": "",
        "modules": 0
      },
      {
        "key": "vue-typescript-admin-template::ErrorPages",
        "name": "ErrorPages",
        "label": "ErrorPages",
        "path": "/error",
        "dir": "",
        "modules": 0
      },
      {
        "key": "vue-typescript-admin-template::Excel",
        "name": "Excel",
        "label": "Excel",
        "path": "/excel",
        "dir": "",
        "modules": 0
      },
      {
        "key": "vue-typescript-admin-template::index.vue",
        "name": "index.vue",
        "label": "index.vue",
        "path": "/redirect",
        "dir": "",
        "modules": 0
      },
      {
        "key": "vue-typescript-admin-template::Layout",
        "name": "Layout",
        "label": "Layout",
        "path": "/redirect",
        "dir": "",
        "modules": 0
      },
      {
        "key": "vue-typescript-admin-template::login",
        "name": "login",
        "label": "login",
        "path": "/login",
        "dir": "",
        "modules": 0
      },
      {
        "key": "vue-typescript-admin-template::Nested",
        "name": "Nested",
        "label": "Nested",
        "path": "/nested",
        "dir": "",
        "modules": 0
      },
      {
        "key": "vue-typescript-admin-template::permission",
        "name": "permission",
        "label": "permission",
        "path": "/permission",
        "dir": "",
        "modules": 0
      },
      {
        "key": "vue-typescript-admin-template::redirect",
        "name": "redirect",
        "label": "redirect",
        "path": "/redirect",
        "dir": "",
        "modules": 0
      },
      {
        "key": "vue-typescript-admin-template::redirect/:path(.*)",
        "name": "redirect/:path(.*)",
        "label": "redirect/:path(.*)",
        "path": "/redirect",
        "dir": "",
        "modules": 0
      },
      {
        "key": "vue-typescript-admin-template::Tab",
        "name": "Tab",
        "label": "Tab",
        "path": "/tab",
        "dir": "",
        "modules": 0
      },
      {
        "key": "vue-typescript-admin-template::Table",
        "name": "Table",
        "label": "Table",
        "path": "/table",
        "dir": "",
        "modules": 0
      },
      {
        "key": "vue-typescript-admin-template::Theme",
        "name": "Theme",
        "label": "Theme",
        "path": "/theme",
        "dir": "",
        "modules": 0
      },
      {
        "key": "vue-typescript-admin-template::zip",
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
export const VUETYPESCRIPTADMINTEMPLATE_BY_PATTERN = VUETYPESCRIPTADMINTEMPLATE_DOMAINS.reduce((acc, d) => {
  const key = d.patternLabel || '通用页面'
  if (!acc[key]) acc[key] = []
  acc[key].push(d)
  return acc
}, {})

/** 查单个业务域（按 key） */
export function VUETYPESCRIPTADMINTEMPLATE_findDomain(key) {
  return VUETYPESCRIPTADMINTEMPLATE_DOMAINS.find((d) => d.key === key) || null
}

export default {
  project: VUETYPESCRIPTADMINTEMPLATE_PROJECT,
  domains: VUETYPESCRIPTADMINTEMPLATE_DOMAINS,
  byPattern: VUETYPESCRIPTADMINTEMPLATE_BY_PATTERN,
}
