/**
 * data/legacy/hbulider.js · HBulider 存量功能内容层
 * ===============================================================
 * 脱敏重实现自存量项目 HBulider（Vue）。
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
export const HBULIDER_PROJECT = {
  name: "HBulider",
  slug: "hbulider",
  stack: ["Vue"],
  source: "front-end",
  sourceLabel: "前端项目库",
  description: "",
  domainCount: 4,
  moduleCount: 6,
}

/** 业务域清单：每个域是一张能筛选、能增删改的表 */
export const HBULIDER_DOMAINS = [
  {
    "key": "HBulider::vue-uni-app/src/views/HomePage",
    "label": "HomePage",
    "name": "vue-uni-app/src/views/HomePage",
    "page": {
      "path": "/",
      "rawPath": "/",
      "name": "HomePage",
      "kind": "home",
      "dir": "vue-uni-app/src/views/HomePage",
      "from": "route",
      "content": {
        "labels": [
          "主要按钮"
        ],
        "stateKeys": [
          "dialogVisible",
          "form",
          "name",
          "region",
          "date1",
          "date2",
          "delivery",
          "type",
          "resource",
          "desc",
          "tableHeader",
          "value",
          "key",
          "label",
          "prop",
          "fixed",
          "width",
          "edit",
          "button",
          "size",
          "methods",
          "tableData",
          "date",
          "province",
          "city",
          "address",
          "zip"
        ],
        "actions": [],
        "enums": [],
        "actionFns": [
          "onSubmit",
          "look",
          "handleClose",
          "handleClick"
        ],
        "components": [
          {
            "name": "el-button",
            "from": "vue-template"
          },
          {
            "name": "el-table",
            "from": "vue-template"
          },
          {
            "name": "el-table-column",
            "from": "vue-template"
          }
        ]
      }
    },
    "modules": [],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "label0",
        "label": "主要按钮"
      }
    ],
    "fields": [
      {
        "key": "label0",
        "label": "主要按钮"
      }
    ],
    "filters": [
      {
        "key": "label0",
        "label": "主要按钮"
      }
    ],
    "actions": [
      {
        "label": "onSubmit",
        "kind": "action"
      },
      {
        "label": "look",
        "kind": "action"
      },
      {
        "label": "handleClose",
        "kind": "action"
      },
      {
        "label": "handleClick",
        "kind": "action"
      }
    ],
    "options": [],
    "metrics": [
      {
        "label": "dialogVisible"
      },
      {
        "label": "form"
      },
      {
        "label": "name"
      },
      {
        "label": "region"
      },
      {
        "label": "date1"
      },
      {
        "label": "date2"
      }
    ],
    "rows": [
      {
        "__id": "HBulider::vue-uni-app/src/views/HomePage#0",
        "label0": "主要按钮-26"
      },
      {
        "__id": "HBulider::vue-uni-app/src/views/HomePage#1",
        "label0": "主要按钮-35"
      },
      {
        "__id": "HBulider::vue-uni-app/src/views/HomePage#2",
        "label0": "主要按钮-98"
      },
      {
        "__id": "HBulider::vue-uni-app/src/views/HomePage#3",
        "label0": "主要按钮-31"
      },
      {
        "__id": "HBulider::vue-uni-app/src/views/HomePage#4",
        "label0": "主要按钮-22"
      },
      {
        "__id": "HBulider::vue-uni-app/src/views/HomePage#5",
        "label0": "主要按钮-41"
      },
      {
        "__id": "HBulider::vue-uni-app/src/views/HomePage#6",
        "label0": "主要按钮-88"
      },
      {
        "__id": "HBulider::vue-uni-app/src/views/HomePage#7",
        "label0": "主要按钮-63"
      }
    ],
    "profile": null,
    "files": [
      {
        "file": "index.vue",
        "lines": 0
      }
    ],
    "confidence": 0.6
  },
  {
    "key": "HBulider::vue-element-app",
    "label": "vue-element-app",
    "name": "vue-element-app",
    "page": null,
    "modules": [
      {
        "name": "vue-element-app",
        "label": "vue element app（子工程）",
        "dir": "vue-element-app",
        "type": "子工程",
        "file": "vue-element-app/src/index.html",
        "lines": 13,
        "fileCount": 5,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0.2,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "vue",
            "element-ui",
            "path",
            "webpack",
            "html-webpack-plugin",
            "url",
            "autoprefixer"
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
          "sections": [
            "element-starter"
          ],
          "entries": [],
          "libs": [],
          "assets": [],
          "dirFiles": [
            {
              "file": "vue-element-app/yarn.lock",
              "lines": 3991
            },
            {
              "file": "vue-element-app/webpack.config.js",
              "lines": 78
            },
            {
              "file": "vue-element-app/package.json",
              "lines": 40
            },
            {
              "file": "vue-element-app/src/assets/logo.png",
              "lines": 36
            },
            {
              "file": "vue-element-app/README.md",
              "lines": 33
            },
            {
              "file": "vue-element-app/src/App.vue",
              "lines": 31
            },
            {
              "file": "vue-element-app/src/index.html",
              "lines": 13
            },
            {
              "file": "vue-element-app/src/main.js",
              "lines": 12
            },
            {
              "file": "vue-element-app/Makefile",
              "lines": 10
            },
            {
              "file": "vue-element-app/postcss.config.js",
              "lines": 6
            },
            {
              "file": "vue-element-app/src/vendor.js",
              "lines": 2
            },
            {
              "file": "vue-element-app/package-lock.json",
              "lines": 0
            }
          ]
        }
      },
      {
        "name": "vue-element-app",
        "label": "vue element app",
        "dir": "vue-element-app",
        "type": "子工程",
        "file": "vue-element-app/src/index.html",
        "lines": 13,
        "fileCount": 5,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0.2,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "vue",
            "element-ui",
            "path",
            "webpack",
            "html-webpack-plugin",
            "url",
            "autoprefixer"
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
          "sections": [
            "element-starter"
          ],
          "entries": [],
          "libs": [],
          "assets": [],
          "dirFiles": [
            {
              "file": "vue-element-app/yarn.lock",
              "lines": 3991
            },
            {
              "file": "vue-element-app/webpack.config.js",
              "lines": 78
            },
            {
              "file": "vue-element-app/package.json",
              "lines": 40
            },
            {
              "file": "vue-element-app/src/assets/logo.png",
              "lines": 36
            },
            {
              "file": "vue-element-app/README.md",
              "lines": 33
            },
            {
              "file": "vue-element-app/src/App.vue",
              "lines": 31
            },
            {
              "file": "vue-element-app/src/index.html",
              "lines": 13
            },
            {
              "file": "vue-element-app/src/main.js",
              "lines": 12
            },
            {
              "file": "vue-element-app/Makefile",
              "lines": 10
            },
            {
              "file": "vue-element-app/postcss.config.js",
              "lines": 6
            },
            {
              "file": "vue-element-app/src/vendor.js",
              "lines": 2
            },
            {
              "file": "vue-element-app/package-lock.json",
              "lines": 0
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
        "label": "Start"
      }
    ],
    "options": [],
    "metrics": [],
    "rows": [],
    "profile": {
      "exports": [],
      "imports": [
        "vue",
        "element-ui",
        "path",
        "webpack",
        "html-webpack-plugin",
        "url",
        "autoprefixer"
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
      "sections": [
        "element-starter"
      ],
      "entries": [],
      "libs": [],
      "assets": []
    },
    "files": [
      {
        "file": "vue-element-app/yarn.lock",
        "lines": 3991
      },
      {
        "file": "vue-element-app/webpack.config.js",
        "lines": 78
      },
      {
        "file": "vue-element-app/package.json",
        "lines": 40
      },
      {
        "file": "vue-element-app/src/assets/logo.png",
        "lines": 36
      },
      {
        "file": "vue-element-app/README.md",
        "lines": 33
      },
      {
        "file": "vue-element-app/src/App.vue",
        "lines": 31
      },
      {
        "file": "vue-element-app/src/index.html",
        "lines": 13
      },
      {
        "file": "vue-element-app/src/main.js",
        "lines": 12
      },
      {
        "file": "vue-element-app/Makefile",
        "lines": 10
      },
      {
        "file": "vue-element-app/postcss.config.js",
        "lines": 6
      },
      {
        "file": "vue-element-app/src/vendor.js",
        "lines": 2
      },
      {
        "file": "vue-element-app/package-lock.json",
        "lines": 0
      }
    ],
    "confidence": 0.2
  },
  {
    "key": "HBulider::vue-uni-app",
    "label": "vue-uni-app",
    "name": "vue-uni-app",
    "page": null,
    "modules": [
      {
        "name": "vue-uni-app",
        "label": "vue uni app（子工程）",
        "dir": "vue-uni-app",
        "type": "子工程",
        "file": "vue-uni-app/src/views/HomePage/index.vue",
        "lines": 225,
        "fileCount": 7,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.5,
        "columnCount": 0,
        "fieldCount": 4,
        "profile": {
          "exports": [
            "getRequest",
            "postRequest",
            "default",
            "HelloWorld"
          ],
          "imports": [
            "vue",
            "vue-router",
            "axios",
            "qs",
            "element-ui"
          ],
          "elements": [
            "el-button",
            "el-table",
            "el-table-column",
            "el-dialog",
            "el-form",
            "el-form-item",
            "el-input",
            "el-select",
            "el-option",
            "el-col",
            "el-date-picker",
            "el-time-picker",
            "el-switch",
            "el-checkbox-group",
            "el-checkbox",
            "el-radio-group",
            "el-radio"
          ],
          "props": [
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
          "dirFiles": [
            {
              "file": "vue-uni-app/src/views/HomePage/index.vue",
              "lines": 225
            },
            {
              "file": "vue-uni-app/src/utils/http.js",
              "lines": 111
            },
            {
              "file": "vue-uni-app/src/components/HelloWorld.vue",
              "lines": 58
            },
            {
              "file": "vue-uni-app/src/router/README.md",
              "lines": 39
            },
            {
              "file": "vue-uni-app/src/assets/logo.png",
              "lines": 36
            },
            {
              "file": "vue-uni-app/README.md",
              "lines": 30
            },
            {
              "file": "vue-uni-app/src/App.vue",
              "lines": 30
            },
            {
              "file": "vue-uni-app/src/router/index.js",
              "lines": 27
            },
            {
              "file": "vue-uni-app/package.json",
              "lines": 25
            },
            {
              "file": "vue-uni-app/public/index.html",
              "lines": 18
            },
            {
              "file": "vue-uni-app/src/main.js",
              "lines": 18
            },
            {
              "file": "vue-uni-app/src/router/routes.js",
              "lines": 17
            },
            {
              "file": "vue-uni-app/src/views/ErrorPage/404.vue",
              "lines": 12
            },
            {
              "file": "vue-uni-app/src/utils/validate.js",
              "lines": 10
            },
            {
              "file": "vue-uni-app/src/views/HomePage/router.js",
              "lines": 10
            },
            {
              "file": "vue-uni-app/babel.config.js",
              "lines": 6
            },
            {
              "file": "vue-uni-app/postcss.config.js",
              "lines": 6
            },
            {
              "file": "vue-uni-app/src/router/global.js",
              "lines": 6
            },
            {
              "file": "vue-uni-app/public/favicon.ico",
              "lines": 1
            },
            {
              "file": "vue-uni-app/src/views/HomePage/new_file.js",
              "lines": 1
            },
            {
              "file": "vue-uni-app/package-lock.json",
              "lines": 0
            }
          ]
        }
      },
      {
        "name": "vue-uni-app",
        "label": "vue uni app",
        "dir": "vue-uni-app",
        "type": "子工程",
        "file": "vue-uni-app/src/views/HomePage/index.vue",
        "lines": 225,
        "fileCount": 7,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.5,
        "columnCount": 0,
        "fieldCount": 4,
        "profile": {
          "exports": [
            "getRequest",
            "postRequest",
            "default",
            "HelloWorld"
          ],
          "imports": [
            "vue",
            "vue-router",
            "axios",
            "qs",
            "element-ui"
          ],
          "elements": [
            "el-button",
            "el-table",
            "el-table-column",
            "el-dialog",
            "el-form",
            "el-form-item",
            "el-input",
            "el-select",
            "el-option",
            "el-col",
            "el-date-picker",
            "el-time-picker",
            "el-switch",
            "el-checkbox-group",
            "el-checkbox",
            "el-radio-group",
            "el-radio"
          ],
          "props": [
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
          "dirFiles": [
            {
              "file": "vue-uni-app/src/views/HomePage/index.vue",
              "lines": 225
            },
            {
              "file": "vue-uni-app/src/utils/http.js",
              "lines": 111
            },
            {
              "file": "vue-uni-app/src/components/HelloWorld.vue",
              "lines": 58
            },
            {
              "file": "vue-uni-app/src/router/README.md",
              "lines": 39
            },
            {
              "file": "vue-uni-app/src/assets/logo.png",
              "lines": 36
            },
            {
              "file": "vue-uni-app/README.md",
              "lines": 30
            },
            {
              "file": "vue-uni-app/src/App.vue",
              "lines": 30
            },
            {
              "file": "vue-uni-app/src/router/index.js",
              "lines": 27
            },
            {
              "file": "vue-uni-app/package.json",
              "lines": 25
            },
            {
              "file": "vue-uni-app/public/index.html",
              "lines": 18
            },
            {
              "file": "vue-uni-app/src/main.js",
              "lines": 18
            },
            {
              "file": "vue-uni-app/src/router/routes.js",
              "lines": 17
            },
            {
              "file": "vue-uni-app/src/views/ErrorPage/404.vue",
              "lines": 12
            },
            {
              "file": "vue-uni-app/src/utils/validate.js",
              "lines": 10
            },
            {
              "file": "vue-uni-app/src/views/HomePage/router.js",
              "lines": 10
            },
            {
              "file": "vue-uni-app/babel.config.js",
              "lines": 6
            },
            {
              "file": "vue-uni-app/postcss.config.js",
              "lines": 6
            },
            {
              "file": "vue-uni-app/src/router/global.js",
              "lines": 6
            },
            {
              "file": "vue-uni-app/public/favicon.ico",
              "lines": 1
            },
            {
              "file": "vue-uni-app/src/views/HomePage/new_file.js",
              "lines": 1
            },
            {
              "file": "vue-uni-app/package-lock.json",
              "lines": 0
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
        "key": "即时配送",
        "label": "即时配送",
        "type": "switch"
      },
      {
        "key": "活动性质",
        "label": "活动性质",
        "type": "checkbox"
      },
      {
        "key": "特殊资源",
        "label": "特殊资源",
        "type": "radio"
      },
      {
        "key": "活动形式",
        "label": "活动形式",
        "type": "textarea"
      }
    ],
    "filters": [
      {
        "key": "即时配送",
        "label": "即时配送",
        "type": "switch"
      },
      {
        "key": "活动性质",
        "label": "活动性质",
        "type": "checkbox"
      },
      {
        "key": "特殊资源",
        "label": "特殊资源",
        "type": "radio"
      },
      {
        "key": "活动形式",
        "label": "活动形式",
        "type": "textarea"
      }
    ],
    "actions": [
      {
        "label": "主要按钮"
      },
      {
        "label": "{{i.label}}"
      }
    ],
    "options": [],
    "metrics": [],
    "rows": [],
    "profile": {
      "exports": [
        "getRequest",
        "postRequest",
        "default",
        "HelloWorld"
      ],
      "imports": [
        "vue",
        "vue-router",
        "axios",
        "qs",
        "element-ui"
      ],
      "elements": [
        "el-button",
        "el-table",
        "el-table-column",
        "el-dialog",
        "el-form",
        "el-form-item",
        "el-input",
        "el-select",
        "el-option",
        "el-col",
        "el-date-picker",
        "el-time-picker",
        "el-switch",
        "el-checkbox-group",
        "el-checkbox",
        "el-radio-group",
        "el-radio"
      ],
      "props": [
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
      "assets": []
    },
    "files": [
      {
        "file": "vue-uni-app/src/views/HomePage/index.vue",
        "lines": 225
      },
      {
        "file": "vue-uni-app/src/utils/http.js",
        "lines": 111
      },
      {
        "file": "vue-uni-app/src/components/HelloWorld.vue",
        "lines": 58
      },
      {
        "file": "vue-uni-app/src/router/README.md",
        "lines": 39
      },
      {
        "file": "vue-uni-app/src/assets/logo.png",
        "lines": 36
      },
      {
        "file": "vue-uni-app/README.md",
        "lines": 30
      },
      {
        "file": "vue-uni-app/src/App.vue",
        "lines": 30
      },
      {
        "file": "vue-uni-app/src/router/index.js",
        "lines": 27
      },
      {
        "file": "vue-uni-app/package.json",
        "lines": 25
      },
      {
        "file": "vue-uni-app/public/index.html",
        "lines": 18
      },
      {
        "file": "vue-uni-app/src/main.js",
        "lines": 18
      },
      {
        "file": "vue-uni-app/src/router/routes.js",
        "lines": 17
      },
      {
        "file": "vue-uni-app/src/views/ErrorPage/404.vue",
        "lines": 12
      },
      {
        "file": "vue-uni-app/src/utils/validate.js",
        "lines": 10
      },
      {
        "file": "vue-uni-app/src/views/HomePage/router.js",
        "lines": 10
      },
      {
        "file": "vue-uni-app/babel.config.js",
        "lines": 6
      },
      {
        "file": "vue-uni-app/postcss.config.js",
        "lines": 6
      },
      {
        "file": "vue-uni-app/src/router/global.js",
        "lines": 6
      },
      {
        "file": "vue-uni-app/public/favicon.ico",
        "lines": 1
      },
      {
        "file": "vue-uni-app/src/views/HomePage/new_file.js",
        "lines": 1
      },
      {
        "file": "vue-uni-app/package-lock.json",
        "lines": 0
      }
    ],
    "confidence": 0.5
  },
  {
    "key": "HBulider::uni-app-ios/pages/component",
    "label": "源码档案",
    "name": "源码档案",
    "page": null,
    "modules": [
      {
        "name": "uni-app-ios",
        "label": "uni app ios（子工程）",
        "dir": "uni-app-ios",
        "type": "子工程",
        "file": "uni-app-ios/components/mpvueGestureLock/index.vue",
        "lines": 139,
        "fileCount": 7,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "index"
          ],
          "imports": [
            "vue",
            "vuex"
          ],
          "elements": [],
          "props": [],
          "state": [
            "noData",
            "minWidth",
            "multiTableHeads",
            "isChecked",
            "isDisabled",
            "isIndeterminate"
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
              "file": "uni-app-ios/components/mpvue-citypicker/city-data/area.js",
              "lines": 12543
            },
            {
              "file": "uni-app-ios/components/u-charts/u-charts.js",
              "lines": 5047
            },
            {
              "file": "uni-app-ios/components/marked/lib/marked.js",
              "lines": 1574
            },
            {
              "file": "uni-app-ios/components/mpvue-citypicker/city-data/city.js",
              "lines": 1504
            },
            {
              "file": "uni-app-ios/common/uni.css",
              "lines": 1459
            },
            {
              "file": "uni-app-ios/pages.json",
              "lines": 1373
            },
            {
              "file": "uni-app-ios/pages/template/ucharts/ucharts.vue",
              "lines": 1227
            },
            {
              "file": "uni-app-ios/static/image/uniui-header-bg.png",
              "lines": 837
            },
            {
              "file": "uni-app-ios/pages/API/bluetooth/bluetooth.vue",
              "lines": 724
            },
            {
              "file": "uni-app-ios/pages/template/crop/crop.vue",
              "lines": 640
            },
            {
              "file": "uni-app-ios/pages/extUI/icons/icons.nvue",
              "lines": 570
            },
            {
              "file": "uni-app-ios/pages/tabBar/API/API.nvue",
              "lines": 495
            },
            {
              "file": "uni-app-ios/components/mpvue-picker/mpvuePicker.vue",
              "lines": 485
            },
            {
              "file": "uni-app-ios/pages/API/map/map.nvue",
              "lines": 448
            },
            {
              "file": "uni-app-ios/pages/template/tabbar/tabbar.nvue",
              "lines": 437
            },
            {
              "file": "uni-app-ios/pages/template/swiper-list-nvue/swiper-list-nvue.nvue",
              "lines": 394
            },
            {
              "file": "uni-app-ios/pages/API/canvas/canvas.vue",
              "lines": 367
            },
            {
              "file": "uni-app-ios/pages/template/swiper-list/swiper-list.nvue",
              "lines": 364
            },
            {
              "file": "uni-app-ios/pages/extUI/forms/forms.vue",
              "lines": 356
            },
            {
              "file": "uni-app-ios/common/html-parser.js",
              "lines": 353
            },
            {
              "file": "uni-app-ios/pages/extUI/swipe-action/swipe-action.vue",
              "lines": 351
            },
            {
              "file": "uni-app-ios/pages/API/login/login.vue",
              "lines": 323
            },
            {
              "file": "uni-app-ios/pages/API/ibeacon/ibeacon.vue",
              "lines": 301
            },
            {
              "file": "uni-app-ios/pages/component/map/map.nvue",
              "lines": 296
            },
            {
              "file": "uni-app-ios/pages/API/share/share.vue",
              "lines": 294
            },
            {
              "file": "uni-app-ios/pages/extUI/grid/grid.nvue",
              "lines": 283
            },
            {
              "file": "uni-app-ios/pages/extUI/popup/popup.vue",
              "lines": 277
            },
            {
              "file": "uni-app-ios/pages/tabBar/extUI/extUI.nvue",
              "lines": 267
            },
            {
              "file": "uni-app-ios/pages/component/canvas/canvas.vue",
              "lines": 264
            },
            {
              "file": "uni-app-ios/common/airport.js",
              "lines": 263
            },
            {
              "file": "uni-app-ios/pages/API/request-payment/request-payment.vue",
              "lines": 257
            },
            {
              "file": "uni-app-ios/common/permission.js",
              "lines": 246
            },
            {
              "file": "uni-app-ios/pages/component/input/input.nvue",
              "lines": 246
            },
            {
              "file": "uni-app-ios/static/uni.ttf",
              "lines": 246
            },
            {
              "file": "uni-app-ios/pages/extUI/swiper-dot/swiper-dot.nvue",
              "lines": 245
            },
            {
              "file": "uni-app-ios/pages/API/voice/voice.vue",
              "lines": 244
            },
            {
              "file": "uni-app-ios/pages/API/image/image.vue",
              "lines": 240
            },
            {
              "file": "uni-app-ios/pages/component/editor/editor-icon.css",
              "lines": 239
            },
            {
              "file": "uni-app-ios/platforms/app-plus/feedback/feedback.vue",
              "lines": 233
            },
            {
              "file": "uni-app-ios/components/mpvue-citypicker/mpvueCityPicker.vue",
              "lines": 231
            }
          ]
        }
      },
      {
        "name": "HelloWorld",
        "label": "HelloWorld",
        "dir": "vue-uni-app/src/components/HelloWorld.vue",
        "type": "自研组件",
        "file": "vue-uni-app/src/components/HelloWorld.vue",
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
            "HelloWorld"
          ],
          "imports": [],
          "elements": [],
          "props": [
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
        "file": "uni-app-ios/components/mpvue-citypicker/city-data/area.js",
        "lines": 12543
      },
      {
        "file": "uni-app-ios/components/u-charts/u-charts.js",
        "lines": 5047
      },
      {
        "file": "uni-app-ios/components/marked/lib/marked.js",
        "lines": 1574
      },
      {
        "file": "uni-app-ios/components/mpvue-citypicker/city-data/city.js",
        "lines": 1504
      },
      {
        "file": "uni-app-ios/common/uni.css",
        "lines": 1459
      },
      {
        "file": "uni-app-ios/pages.json",
        "lines": 1373
      },
      {
        "file": "uni-app-ios/pages/template/ucharts/ucharts.vue",
        "lines": 1227
      },
      {
        "file": "uni-app-ios/static/image/uniui-header-bg.png",
        "lines": 837
      },
      {
        "file": "uni-app-ios/pages/API/bluetooth/bluetooth.vue",
        "lines": 724
      },
      {
        "file": "uni-app-ios/pages/template/crop/crop.vue",
        "lines": 640
      },
      {
        "file": "uni-app-ios/pages/extUI/icons/icons.nvue",
        "lines": 570
      },
      {
        "file": "uni-app-ios/pages/tabBar/API/API.nvue",
        "lines": 495
      },
      {
        "file": "uni-app-ios/components/mpvue-picker/mpvuePicker.vue",
        "lines": 485
      },
      {
        "file": "uni-app-ios/pages/API/map/map.nvue",
        "lines": 448
      },
      {
        "file": "uni-app-ios/pages/template/tabbar/tabbar.nvue",
        "lines": 437
      },
      {
        "file": "uni-app-ios/pages/template/swiper-list-nvue/swiper-list-nvue.nvue",
        "lines": 394
      },
      {
        "file": "uni-app-ios/pages/API/canvas/canvas.vue",
        "lines": 367
      },
      {
        "file": "uni-app-ios/pages/template/swiper-list/swiper-list.nvue",
        "lines": 364
      },
      {
        "file": "uni-app-ios/pages/extUI/forms/forms.vue",
        "lines": 356
      },
      {
        "file": "uni-app-ios/common/html-parser.js",
        "lines": 353
      },
      {
        "file": "uni-app-ios/pages/extUI/swipe-action/swipe-action.vue",
        "lines": 351
      },
      {
        "file": "uni-app-ios/pages/API/login/login.vue",
        "lines": 323
      },
      {
        "file": "uni-app-ios/pages/API/ibeacon/ibeacon.vue",
        "lines": 301
      },
      {
        "file": "uni-app-ios/pages/component/map/map.nvue",
        "lines": 296
      },
      {
        "file": "uni-app-ios/pages/API/share/share.vue",
        "lines": 294
      },
      {
        "file": "uni-app-ios/pages/extUI/grid/grid.nvue",
        "lines": 283
      },
      {
        "file": "uni-app-ios/pages/extUI/popup/popup.vue",
        "lines": 277
      },
      {
        "file": "uni-app-ios/pages/tabBar/extUI/extUI.nvue",
        "lines": 267
      },
      {
        "file": "uni-app-ios/pages/component/canvas/canvas.vue",
        "lines": 264
      },
      {
        "file": "uni-app-ios/common/airport.js",
        "lines": 263
      },
      {
        "file": "uni-app-ios/pages/API/request-payment/request-payment.vue",
        "lines": 257
      },
      {
        "file": "uni-app-ios/common/permission.js",
        "lines": 246
      },
      {
        "file": "uni-app-ios/pages/component/input/input.nvue",
        "lines": 246
      },
      {
        "file": "uni-app-ios/static/uni.ttf",
        "lines": 246
      },
      {
        "file": "uni-app-ios/pages/extUI/swiper-dot/swiper-dot.nvue",
        "lines": 245
      },
      {
        "file": "uni-app-ios/pages/API/voice/voice.vue",
        "lines": 244
      },
      {
        "file": "uni-app-ios/pages/API/image/image.vue",
        "lines": 240
      },
      {
        "file": "uni-app-ios/pages/component/editor/editor-icon.css",
        "lines": 239
      },
      {
        "file": "uni-app-ios/platforms/app-plus/feedback/feedback.vue",
        "lines": 233
      },
      {
        "file": "uni-app-ios/components/mpvue-citypicker/mpvueCityPicker.vue",
        "lines": 231
      }
    ],
    "confidence": 0,
    "aliases": [
      {
        "key": "HBulider::components",
        "name": "components",
        "label": "components",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "HBulider::uni-app-ios/pages/component",
        "name": "uni-app-ios/pages/component",
        "label": "component",
        "path": "/component",
        "dir": "uni-app-ios/pages/component",
        "modules": 0
      },
      {
        "key": "HBulider::uni-app-ios/pages/extUI",
        "name": "uni-app-ios/pages/extUI",
        "label": "extUI",
        "path": "/extui",
        "dir": "uni-app-ios/pages/extUI",
        "modules": 0
      },
      {
        "key": "HBulider::index.vue",
        "name": "index.vue",
        "label": "index.vue",
        "path": "/",
        "dir": "",
        "modules": 0
      },
      {
        "key": "HBulider::uni-app-ios/pages/tabBar",
        "name": "uni-app-ios/pages/tabBar",
        "label": "tabBar",
        "path": "/tabbar",
        "dir": "uni-app-ios/pages/tabBar",
        "modules": 0
      },
      {
        "key": "HBulider::uni-app-ios/pages/template",
        "name": "uni-app-ios/pages/template",
        "label": "template",
        "path": "/template",
        "dir": "uni-app-ios/pages/template",
        "modules": 0
      }
    ],
    "family": "archive",
    "familyLabel": "源码档案",
    "archive": true
  }
]

/** 按 UI 形态分组，便于页面分区展示 */
export const HBULIDER_BY_PATTERN = HBULIDER_DOMAINS.reduce((acc, d) => {
  const key = d.patternLabel || '通用页面'
  if (!acc[key]) acc[key] = []
  acc[key].push(d)
  return acc
}, {})

/** 查单个业务域（按 key） */
export function HBULIDER_findDomain(key) {
  return HBULIDER_DOMAINS.find((d) => d.key === key) || null
}

export default {
  project: HBULIDER_PROJECT,
  domains: HBULIDER_DOMAINS,
  byPattern: HBULIDER_BY_PATTERN,
}
