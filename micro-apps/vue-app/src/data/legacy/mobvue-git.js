/**
 * data/legacy/mobvue-git.js · mobvue.git 存量功能内容层
 * ===============================================================
 * 脱敏重实现自存量项目 mobvue.git（Vue / Vite / TypeScript）。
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
export const MOBVUEGIT_PROJECT = {
  name: "mobvue.git",
  slug: "mobvue-git",
  stack: ["Vue","Vite","TypeScript"],
  source: "front-end",
  sourceLabel: "前端项目库",
  description: "A crafted mobile template, built with Vue3, Vite, TypeScript, Vant, and more",
  domainCount: 3,
  moduleCount: 15,
}

/** 业务域清单：每个域是一张能筛选、能增删改的表 */
export const MOBVUEGIT_DOMAINS = [
  {
    "key": "mobvue.git::src/pages/login",
    "label": "index.vue",
    "name": "src/pages/login",
    "page": {
      "path": "/login",
      "rawPath": "/login",
      "name": "index.vue",
      "kind": "home",
      "dir": "src/pages/login",
      "from": "route",
      "content": {
        "labels": [
          "登 录",
          "用户名",
          "密码"
        ],
        "stateKeys": [
          "loading"
        ],
        "actions": [],
        "enums": [],
        "actionFns": [],
        "components": [
          {
            "name": "Description",
            "from": "vue-template"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "login",
        "label": "登录",
        "dir": "src/pages/login",
        "type": "功能目录",
        "file": "src/pages/login/index.vue",
        "lines": 67,
        "fileCount": 3,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0.3,
        "columnCount": 0,
        "fieldCount": 1,
        "profile": {
          "exports": [
            "getCaptchaApi",
            "loginApi"
          ],
          "imports": [
            "@@/components"
          ],
          "elements": [
            "Description",
            "van-form",
            "van-cell-group",
            "van-field",
            "van-button"
          ],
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
          "dirFiles": [
            {
              "file": "src/pages/login/index.vue",
              "lines": 67
            },
            {
              "file": "src/pages/login/apis/index.ts",
              "lines": 20
            },
            {
              "file": "src/pages/login/apis/type.ts",
              "lines": 11
            }
          ]
        }
      }
    ],
    "pattern": "login",
    "patternLabel": "登录注册",
    "columns": [],
    "fields": [
      {
        "key": "f_2",
        "label": "密码",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "f_2",
        "label": "密码",
        "type": "input"
      }
    ],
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
        "file": "src/pages/login/index.vue",
        "lines": 67
      },
      {
        "file": "src/pages/login/apis/index.ts",
        "lines": 20
      },
      {
        "file": "src/pages/login/apis/type.ts",
        "lines": 11
      }
    ],
    "confidence": 0.3,
    "aliases": []
  },
  {
    "key": "mobvue.git::pages",
    "label": "pages",
    "name": "pages",
    "page": null,
    "modules": [
      {
        "name": "demo",
        "label": "示例",
        "dir": "src/pages/demo",
        "type": "功能目录",
        "file": "src/pages/demo/watermark.vue",
        "lines": 78,
        "fileCount": 7,
        "empty": "",
        "pattern": "form-editor",
        "patternLabel": "表单编辑",
        "confidence": 0.3,
        "columnCount": 0,
        "fieldCount": 1,
        "profile": {
          "exports": [],
          "imports": [
            "@@/composables",
            "vant",
            "vue-i18n",
            "@@/utils"
          ],
          "elements": [
            "HTMLElement",
            "NoticeBar",
            "van-button",
            "van-radio-group",
            "van-cell-group",
            "van-cell",
            "van-radio",
            "van-calendar",
            "Mode",
            "van-field",
            "Props",
            "van-notice-bar",
            "van-empty"
          ],
          "props": [
            "text"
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
              "file": "src/pages/demo/watermark.vue",
              "lines": 78
            },
            {
              "file": "src/pages/demo/i18n.vue",
              "lines": 45
            },
            {
              "file": "src/pages/demo/permission.vue",
              "lines": 42
            },
            {
              "file": "src/pages/demo/color.vue",
              "lines": 39
            },
            {
              "file": "src/pages/demo/keep-alive.vue",
              "lines": 19
            },
            {
              "file": "src/pages/demo/components/NoticeBar.vue",
              "lines": 17
            },
            {
              "file": "src/pages/demo/chart.vue",
              "lines": 6
            },
            {
              "file": "src/pages/demo/markdown.vue",
              "lines": 6
            }
          ]
        }
      },
      {
        "name": "error",
        "label": "error",
        "dir": "src/pages/error",
        "type": "功能目录",
        "file": "src/pages/error/403.vue",
        "lines": 11,
        "fileCount": 3,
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
            "Layout",
            "Svg403",
            "Svg404",
            "van-button"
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
              "file": "src/pages/error/403.vue",
              "lines": 11
            },
            {
              "file": "src/pages/error/404.vue",
              "lines": 11
            },
            {
              "file": "src/pages/error/components/Layout.vue",
              "lines": 11
            },
            {
              "file": "src/pages/error/images/403.svg",
              "lines": 2
            },
            {
              "file": "src/pages/error/images/404.svg",
              "lines": 2
            }
          ]
        }
      },
      {
        "name": "home",
        "label": "首页 / 工作台",
        "dir": "src/pages/home",
        "type": "功能目录",
        "file": "src/pages/home/index.vue",
        "lines": 34,
        "fileCount": 3,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "@@/components"
          ],
          "elements": [
            "Description",
            "Title",
            "Cell",
            "van-divider",
            "Props",
            "van-icon"
          ],
          "props": [
            "path",
            "title",
            "text"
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
              "file": "src/pages/home/components/Cell.vue",
              "lines": 36
            },
            {
              "file": "src/pages/home/index.vue",
              "lines": 34
            },
            {
              "file": "src/pages/home/components/Title.vue",
              "lines": 14
            }
          ]
        }
      },
      {
        "name": "me",
        "label": "me",
        "dir": "src/pages/me",
        "type": "功能目录",
        "file": "src/pages/me/index.vue",
        "lines": 54,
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
            "@@/composables"
          ],
          "elements": [
            "van-cell-group",
            "van-cell",
            "van-image",
            "van-switch",
            "van-button"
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
              "file": "src/pages/me/index.vue",
              "lines": 54
            }
          ]
        }
      }
    ],
    "pattern": "unknown",
    "patternLabel": "通用页面",
    "columns": [],
    "fields": [
      {
        "key": "f_1",
        "label": "请输入",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "f_1",
        "label": "请输入",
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
        "@@/composables",
        "vant",
        "vue-i18n",
        "@@/utils",
        "@@/components"
      ],
      "elements": [
        "HTMLElement",
        "NoticeBar",
        "van-button",
        "van-radio-group",
        "van-cell-group",
        "van-cell",
        "van-radio",
        "van-calendar",
        "Mode",
        "van-field",
        "Props",
        "van-notice-bar",
        "van-empty",
        "Layout",
        "Svg403",
        "Svg404",
        "Description",
        "Title",
        "Cell",
        "van-divider",
        "van-icon",
        "van-image",
        "van-switch"
      ],
      "props": [
        "text",
        "path",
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
      "assets": []
    },
    "files": [
      {
        "file": "src/pages/demo/watermark.vue",
        "lines": 78
      },
      {
        "file": "src/pages/demo/i18n.vue",
        "lines": 45
      },
      {
        "file": "src/pages/demo/permission.vue",
        "lines": 42
      },
      {
        "file": "src/pages/demo/color.vue",
        "lines": 39
      },
      {
        "file": "src/pages/demo/keep-alive.vue",
        "lines": 19
      },
      {
        "file": "src/pages/demo/components/NoticeBar.vue",
        "lines": 17
      },
      {
        "file": "src/pages/demo/chart.vue",
        "lines": 6
      },
      {
        "file": "src/pages/demo/markdown.vue",
        "lines": 6
      },
      {
        "file": "src/pages/error/403.vue",
        "lines": 11
      },
      {
        "file": "src/pages/error/404.vue",
        "lines": 11
      },
      {
        "file": "src/pages/error/components/Layout.vue",
        "lines": 11
      },
      {
        "file": "src/pages/error/images/403.svg",
        "lines": 2
      },
      {
        "file": "src/pages/error/images/404.svg",
        "lines": 2
      },
      {
        "file": "src/pages/home/components/Cell.vue",
        "lines": 36
      },
      {
        "file": "src/pages/home/index.vue",
        "lines": 34
      },
      {
        "file": "src/pages/home/components/Title.vue",
        "lines": 14
      },
      {
        "file": "src/pages/me/index.vue",
        "lines": 54
      }
    ],
    "confidence": 0.07
  },
  {
    "key": "mobvue.git::uno.config.ts",
    "label": "源码档案",
    "name": "源码档案",
    "page": null,
    "modules": [
      {
        "name": "Description",
        "label": "Description",
        "dir": "src/common/components/Description.vue",
        "type": "自研组件",
        "file": "src/common/components/Description.vue",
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
          "imports": [],
          "elements": [
            "Props"
          ],
          "props": [
            "text"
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
        "name": "Footer",
        "label": "Footer",
        "dir": "src/layout/components/Footer.vue",
        "type": "自研组件",
        "file": "src/layout/components/Footer.vue",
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
        "name": "NavBar",
        "label": "NavBar",
        "dir": "src/layout/components/NavBar.vue",
        "type": "自研组件",
        "file": "src/layout/components/NavBar.vue",
        "lines": 23,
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
            "van-nav-bar"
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
        "name": "Tabbar",
        "label": "Tabbar",
        "dir": "src/layout/components/Tabbar.vue",
        "type": "自研组件",
        "file": "src/layout/components/Tabbar.vue",
        "lines": 32,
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
            "van-tabbar",
            "van-tabbar-item"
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
        "name": "NoticeBar",
        "label": "消息通知",
        "dir": "src/pages/demo/components/NoticeBar.vue",
        "type": "自研组件",
        "file": "src/pages/demo/components/NoticeBar.vue",
        "lines": 17,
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
            "Props",
            "van-notice-bar"
          ],
          "props": [
            "text"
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
        "name": "Layout",
        "label": "Layout",
        "dir": "src/pages/error/components/Layout.vue",
        "type": "自研组件",
        "file": "src/pages/error/components/Layout.vue",
        "lines": 11,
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
            "van-button"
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
        "name": "Cell",
        "label": "Cell",
        "dir": "src/pages/home/components/Cell.vue",
        "type": "自研组件",
        "file": "src/pages/home/components/Cell.vue",
        "lines": 36,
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
            "Props",
            "van-icon"
          ],
          "props": [
            "path",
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
        "name": "Title",
        "label": "Title",
        "dir": "src/pages/home/components/Title.vue",
        "type": "自研组件",
        "file": "src/pages/home/components/Title.vue",
        "lines": 14,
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
            "Props"
          ],
          "props": [
            "text"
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
        "name": "index.html",
        "label": "首页 / 工作台",
        "dir": "index.html",
        "type": "单页",
        "file": "index.html",
        "lines": 23,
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
            "%VITE_APP_TITLE%"
          ],
          "entries": [],
          "libs": [],
          "assets": [
            "/apple-touch-icon.png",
            "/favicon.png",
            "/app-loading.css",
            "/src/main.ts"
          ],
          "dirFiles": []
        }
      },
      {
        "name": "uno.config.ts",
        "label": "配置中心",
        "dir": "uno.config.ts",
        "type": "单页",
        "file": "uno.config.ts",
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
            "default"
          ],
          "imports": [
            "@unocss/preset-rem-to-px",
            "unocss"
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
    "files": [],
    "confidence": 0,
    "aliases": [
      {
        "key": "mobvue.git::index.html",
        "name": "index.html",
        "label": "index.html",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "mobvue.git::uno.config.ts",
        "name": "uno.config.ts",
        "label": "uno.config.ts",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "mobvue.git::403",
        "name": "403",
        "label": "403",
        "path": "/403",
        "dir": "",
        "modules": 0
      },
      {
        "key": "mobvue.git::403.vue",
        "name": "403.vue",
        "label": "403.vue",
        "path": "/403",
        "dir": "",
        "modules": 0
      },
      {
        "key": "mobvue.git::404",
        "name": "404",
        "label": "404",
        "path": "/404",
        "dir": "",
        "modules": 0
      },
      {
        "key": "mobvue.git::404.vue",
        "name": "404.vue",
        "label": "404.vue",
        "path": "/404",
        "dir": "",
        "modules": 0
      },
      {
        "key": "mobvue.git::Chart",
        "name": "Chart",
        "label": "Chart",
        "path": "/chart",
        "dir": "",
        "modules": 0
      },
      {
        "key": "mobvue.git::chart.vue",
        "name": "chart.vue",
        "label": "chart.vue",
        "path": "/chart",
        "dir": "",
        "modules": 0
      },
      {
        "key": "mobvue.git::Color",
        "name": "Color",
        "label": "Color",
        "path": "/color",
        "dir": "",
        "modules": 0
      },
      {
        "key": "mobvue.git::color.vue",
        "name": "color.vue",
        "label": "color.vue",
        "path": "/color",
        "dir": "",
        "modules": 0
      },
      {
        "key": "mobvue.git::Home",
        "name": "Home",
        "label": "Home",
        "path": "/",
        "dir": "",
        "modules": 0
      },
      {
        "key": "mobvue.git::i18n.vue",
        "name": "i18n.vue",
        "label": "i18n.vue",
        "path": "/i18n",
        "dir": "",
        "modules": 0
      },
      {
        "key": "mobvue.git::index.vue",
        "name": "index.vue",
        "label": "index.vue",
        "path": "/",
        "dir": "",
        "modules": 0
      },
      {
        "key": "mobvue.git::keep-alive.vue",
        "name": "keep-alive.vue",
        "label": "keep-alive.vue",
        "path": "/keep-alive",
        "dir": "",
        "modules": 0
      },
      {
        "key": "mobvue.git::KeepAlive",
        "name": "KeepAlive",
        "label": "KeepAlive",
        "path": "/keep-alive",
        "dir": "",
        "modules": 0
      },
      {
        "key": "mobvue.git::Markdown",
        "name": "Markdown",
        "label": "Markdown",
        "path": "/markdown",
        "dir": "",
        "modules": 0
      },
      {
        "key": "mobvue.git::markdown.vue",
        "name": "markdown.vue",
        "label": "markdown.vue",
        "path": "/markdown",
        "dir": "",
        "modules": 0
      },
      {
        "key": "mobvue.git::Me",
        "name": "Me",
        "label": "Me",
        "path": "/me",
        "dir": "",
        "modules": 0
      },
      {
        "key": "mobvue.git::no-permission-page",
        "name": "no-permission-page",
        "label": "no-permission-page",
        "path": "/no-permission-page",
        "dir": "",
        "modules": 0
      },
      {
        "key": "mobvue.git::Permission",
        "name": "Permission",
        "label": "Permission",
        "path": "/permission",
        "dir": "",
        "modules": 0
      },
      {
        "key": "mobvue.git::permission.vue",
        "name": "permission.vue",
        "label": "permission.vue",
        "path": "/permission",
        "dir": "",
        "modules": 0
      },
      {
        "key": "mobvue.git::Watermark",
        "name": "Watermark",
        "label": "Watermark",
        "path": "/watermark",
        "dir": "",
        "modules": 0
      },
      {
        "key": "mobvue.git::watermark.vue",
        "name": "watermark.vue",
        "label": "watermark.vue",
        "path": "/watermark",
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
export const MOBVUEGIT_BY_PATTERN = MOBVUEGIT_DOMAINS.reduce((acc, d) => {
  const key = d.patternLabel || '通用页面'
  if (!acc[key]) acc[key] = []
  acc[key].push(d)
  return acc
}, {})

/** 查单个业务域（按 key） */
export function MOBVUEGIT_findDomain(key) {
  return MOBVUEGIT_DOMAINS.find((d) => d.key === key) || null
}

export default {
  project: MOBVUEGIT_PROJECT,
  domains: MOBVUEGIT_DOMAINS,
  byPattern: MOBVUEGIT_BY_PATTERN,
}
