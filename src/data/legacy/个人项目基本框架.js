/**
 * data/legacy/个人项目基本框架.js · 个人项目基本框架 存量功能内容层
 * ===============================================================
 * 脱敏重实现自存量项目 个人项目基本框架（Python）。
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
export const LEGACY_PROJECT = {
  name: "个人项目基本框架",
  slug: "个人项目基本框架",
  stack: ["Python"],
  source: "front-end",
  sourceLabel: "前端项目库",
  description: "",
  domainCount: 4,
  moduleCount: 9,
}

/** 业务域清单：每个域是一张能筛选、能增删改的表 */
export const LEGACY_DOMAINS = [
  {
    "key": "个人项目基本框架::program—vite-react",
    "label": "program—vite-react",
    "name": "program—vite-react",
    "page": null,
    "modules": [
      {
        "name": "program—vite-react",
        "label": "program—vite react（子工程）",
        "dir": "program—vite-react",
        "type": "子工程",
        "file": "program—vite-react/dist/assets/index.357802f0.js",
        "lines": 68,
        "fileCount": 7,
        "empty": "",
        "pattern": "dashboard",
        "patternLabel": "仪表盘",
        "confidence": 0.45,
        "columnCount": 3,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "AppProvider",
            "default"
          ],
          "imports": [
            "vite",
            "@vitejs/plugin-react",
            "path",
            "react"
          ],
          "elements": [
            "T",
            "W",
            "An",
            "c-f",
            "f-c",
            "Un",
            "Link",
            "AuthProvider"
          ],
          "props": [
            "children",
            "routeContext",
            "component"
          ],
          "state": [
            "activeTab",
            "notifications",
            "location",
            "revalidation",
            "error"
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
              "file": "program—vite-react/package-lock.json",
              "lines": 1725
            },
            {
              "file": "program—vite-react/src/pages/Settings.jsx",
              "lines": 230
            },
            {
              "file": "program—vite-react/src/pages/Dashboard.jsx",
              "lines": 222
            },
            {
              "file": "program—vite-react/src/pages/Users.jsx",
              "lines": 211
            },
            {
              "file": "program—vite-react/src/pages/Login.jsx",
              "lines": 199
            },
            {
              "file": "program—vite-react/src/components/layout/AdminLayout.jsx",
              "lines": 164
            },
            {
              "file": "program—vite-react/dist/assets/index.357802f0.js",
              "lines": 68
            },
            {
              "file": "program—vite-react/README.md",
              "lines": 56
            },
            {
              "file": "program—vite-react/src/context/AuthContext.jsx",
              "lines": 34
            },
            {
              "file": "program—vite-react/src/routers/routes.jsx",
              "lines": 33
            },
            {
              "file": "program—vite-react/src/styles/global.scss",
              "lines": 26
            },
            {
              "file": "program—vite-react/src/pages/Page404.jsx",
              "lines": 25
            },
            {
              "file": "program—vite-react/vite.config.js",
              "lines": 25
            },
            {
              "file": "program—vite-react/package.json",
              "lines": 21
            },
            {
              "file": "program—vite-react/dist/index.html",
              "lines": 19
            },
            {
              "file": "program—vite-react/index.html",
              "lines": 17
            },
            {
              "file": "program—vite-react/src/main.jsx",
              "lines": 16
            },
            {
              "file": "program—vite-react/src/components/AuthGuard.jsx",
              "lines": 15
            },
            {
              "file": "program—vite-react/dist/favicon.ico",
              "lines": 10
            },
            {
              "file": "program—vite-react/public/favicon.ico",
              "lines": 10
            },
            {
              "file": "program—vite-react/src/context/index.jsx",
              "lines": 9
            },
            {
              "file": "program—vite-react/dist/assets/index.53adebe9.css",
              "lines": 2
            }
          ]
        }
      },
      {
        "name": "program—vite-react",
        "label": "program—vite react",
        "dir": "program—vite-react",
        "type": "子工程",
        "file": "program—vite-react/dist/assets/index.357802f0.js",
        "lines": 68,
        "fileCount": 7,
        "empty": "",
        "pattern": "dashboard",
        "patternLabel": "仪表盘",
        "confidence": 0.45,
        "columnCount": 3,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "AppProvider",
            "default"
          ],
          "imports": [
            "vite",
            "@vitejs/plugin-react",
            "path",
            "react"
          ],
          "elements": [
            "T",
            "W",
            "An",
            "c-f",
            "f-c",
            "Un",
            "Link",
            "AuthProvider"
          ],
          "props": [
            "children",
            "routeContext",
            "component"
          ],
          "state": [
            "activeTab",
            "notifications",
            "location",
            "revalidation",
            "error"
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
              "file": "program—vite-react/package-lock.json",
              "lines": 1725
            },
            {
              "file": "program—vite-react/src/pages/Settings.jsx",
              "lines": 230
            },
            {
              "file": "program—vite-react/src/pages/Dashboard.jsx",
              "lines": 222
            },
            {
              "file": "program—vite-react/src/pages/Users.jsx",
              "lines": 211
            },
            {
              "file": "program—vite-react/src/pages/Login.jsx",
              "lines": 199
            },
            {
              "file": "program—vite-react/src/components/layout/AdminLayout.jsx",
              "lines": 164
            },
            {
              "file": "program—vite-react/dist/assets/index.357802f0.js",
              "lines": 68
            },
            {
              "file": "program—vite-react/README.md",
              "lines": 56
            },
            {
              "file": "program—vite-react/src/context/AuthContext.jsx",
              "lines": 34
            },
            {
              "file": "program—vite-react/src/routers/routes.jsx",
              "lines": 33
            },
            {
              "file": "program—vite-react/src/styles/global.scss",
              "lines": 26
            },
            {
              "file": "program—vite-react/src/pages/Page404.jsx",
              "lines": 25
            },
            {
              "file": "program—vite-react/vite.config.js",
              "lines": 25
            },
            {
              "file": "program—vite-react/package.json",
              "lines": 21
            },
            {
              "file": "program—vite-react/dist/index.html",
              "lines": 19
            },
            {
              "file": "program—vite-react/index.html",
              "lines": 17
            },
            {
              "file": "program—vite-react/src/main.jsx",
              "lines": 16
            },
            {
              "file": "program—vite-react/src/components/AuthGuard.jsx",
              "lines": 15
            },
            {
              "file": "program—vite-react/dist/favicon.ico",
              "lines": 10
            },
            {
              "file": "program—vite-react/public/favicon.ico",
              "lines": 10
            },
            {
              "file": "program—vite-react/src/context/index.jsx",
              "lines": 9
            },
            {
              "file": "program—vite-react/dist/assets/index.53adebe9.css",
              "lines": 2
            }
          ]
        }
      }
    ],
    "pattern": "dashboard",
    "patternLabel": "仪表盘",
    "columns": [
      {
        "key": "general",
        "label": "基本设置"
      },
      {
        "key": "notification",
        "label": "通知设置"
      },
      {
        "key": "security",
        "label": "安全设置"
      }
    ],
    "fields": [
      {
        "key": "general",
        "label": "基本设置",
        "type": "input"
      },
      {
        "key": "notification",
        "label": "通知设置",
        "type": "input"
      },
      {
        "key": "security",
        "label": "安全设置",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "general",
        "label": "基本设置",
        "type": "input"
      },
      {
        "key": "notification",
        "label": "通知设置",
        "type": "input"
      },
      {
        "key": "security",
        "label": "安全设置",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [
      {
        "label": "站点名称"
      },
      {
        "label": "管理员邮箱"
      },
      {
        "label": "时区"
      },
      {
        "label": "语言"
      },
      {
        "label": "总用户数"
      },
      {
        "label": "今日订单"
      }
    ],
    "rows": [
      {
        "__id": "个人项目基本框架::program—vite-react#0",
        "general": "基本设置-32",
        "notification": "通知设置-49",
        "security": "安全设置-88"
      },
      {
        "__id": "个人项目基本框架::program—vite-react#1",
        "general": "基本设置-11",
        "notification": "通知设置-36",
        "security": "安全设置-59"
      },
      {
        "__id": "个人项目基本框架::program—vite-react#2",
        "general": "基本设置-44",
        "notification": "通知设置-55",
        "security": "安全设置-94"
      },
      {
        "__id": "个人项目基本框架::program—vite-react#3",
        "general": "基本设置-81",
        "notification": "通知设置-28",
        "security": "安全设置-91"
      },
      {
        "__id": "个人项目基本框架::program—vite-react#4",
        "general": "基本设置-10",
        "notification": "通知设置-77",
        "security": "安全设置-76"
      },
      {
        "__id": "个人项目基本框架::program—vite-react#5",
        "general": "基本设置-39",
        "notification": "通知设置-92",
        "security": "安全设置-75"
      },
      {
        "__id": "个人项目基本框架::program—vite-react#6",
        "general": "基本设置-38",
        "notification": "通知设置-77",
        "security": "安全设置-32"
      },
      {
        "__id": "个人项目基本框架::program—vite-react#7",
        "general": "基本设置-17",
        "notification": "通知设置-10",
        "security": "安全设置-35"
      }
    ],
    "profile": {
      "exports": [
        "AppProvider",
        "default"
      ],
      "imports": [
        "vite",
        "@vitejs/plugin-react",
        "path",
        "react"
      ],
      "elements": [
        "T",
        "W",
        "An",
        "c-f",
        "f-c",
        "Un",
        "Link",
        "AuthProvider"
      ],
      "props": [
        "children",
        "routeContext",
        "component"
      ],
      "state": [
        "activeTab",
        "notifications",
        "location",
        "revalidation",
        "error"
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
      "assets": []
    },
    "files": [
      {
        "file": "program—vite-react/package-lock.json",
        "lines": 1725
      },
      {
        "file": "program—vite-react/src/pages/Settings.jsx",
        "lines": 230
      },
      {
        "file": "program—vite-react/src/pages/Dashboard.jsx",
        "lines": 222
      },
      {
        "file": "program—vite-react/src/pages/Users.jsx",
        "lines": 211
      },
      {
        "file": "program—vite-react/src/pages/Login.jsx",
        "lines": 199
      },
      {
        "file": "program—vite-react/src/components/layout/AdminLayout.jsx",
        "lines": 164
      },
      {
        "file": "program—vite-react/dist/assets/index.357802f0.js",
        "lines": 68
      },
      {
        "file": "program—vite-react/README.md",
        "lines": 56
      },
      {
        "file": "program—vite-react/src/context/AuthContext.jsx",
        "lines": 34
      },
      {
        "file": "program—vite-react/src/routers/routes.jsx",
        "lines": 33
      },
      {
        "file": "program—vite-react/src/styles/global.scss",
        "lines": 26
      },
      {
        "file": "program—vite-react/src/pages/Page404.jsx",
        "lines": 25
      },
      {
        "file": "program—vite-react/vite.config.js",
        "lines": 25
      },
      {
        "file": "program—vite-react/package.json",
        "lines": 21
      },
      {
        "file": "program—vite-react/dist/index.html",
        "lines": 19
      },
      {
        "file": "program—vite-react/index.html",
        "lines": 17
      },
      {
        "file": "program—vite-react/src/main.jsx",
        "lines": 16
      },
      {
        "file": "program—vite-react/src/components/AuthGuard.jsx",
        "lines": 15
      },
      {
        "file": "program—vite-react/dist/favicon.ico",
        "lines": 10
      },
      {
        "file": "program—vite-react/public/favicon.ico",
        "lines": 10
      },
      {
        "file": "program—vite-react/src/context/index.jsx",
        "lines": 9
      },
      {
        "file": "program—vite-react/dist/assets/index.53adebe9.css",
        "lines": 2
      }
    ],
    "confidence": 0.45
  },
  {
    "key": "个人项目基本框架::AUI",
    "label": "AUI",
    "name": "AUI",
    "page": null,
    "modules": [
      {
        "name": "AUI",
        "label": "AUI",
        "dir": "AUI",
        "type": "子工程",
        "file": "AUI/A2UI/quickstart-zh/index.html",
        "lines": 108,
        "fileCount": 7,
        "empty": "",
        "pattern": "form-editor",
        "patternLabel": "表单编辑",
        "confidence": 0.3,
        "columnCount": 0,
        "fieldCount": 8,
        "profile": {
          "exports": [],
          "imports": [
            "@ag-ui/client",
            "fs",
            "path"
          ],
          "elements": [],
          "props": [
            "push"
          ],
          "state": [],
          "apis": [],
          "functions": [],
          "classes": [],
          "routes": [],
          "sections": [
            "A2UI 快速开始 · 中文学习包"
          ],
          "entries": [],
          "libs": [],
          "assets": [
            "data:image/svg+xml,%3Csvg xmlns=",
            "styles.css"
          ],
          "dirFiles": [
            {
              "file": "AUI/AG-UI/articles/04-csdn-MCP-Apps-AG-UI-A2UI-fenceng.txt",
              "lines": 3466
            },
            {
              "file": "AUI/AG-UI/articles/02-csdn-shenru-lijie-AG-UI-yuanli.txt",
              "lines": 2481
            },
            {
              "file": "AUI/AG-UI/notes/04-核心机制详解.md",
              "lines": 2125
            },
            {
              "file": "AUI/AG-UI/spec/ag-ui-1.0-schema.json",
              "lines": 2110
            },
            {
              "file": "AUI/A2UI/docs/guides/defining-a-catalog.md",
              "lines": 1844
            },
            {
              "file": "AUI/A2UI/docs/guides/agent-integration.md",
              "lines": 1732
            },
            {
              "file": "AUI/A2UI/docs/specification/v1.0-a2ui.md",
              "lines": 1694
            },
            {
              "file": "AUI/A2UI/docs/guides/client-integration.md",
              "lines": 1456
            },
            {
              "file": "AUI/A2UI/spec/v0.9.1-basic-catalog.json",
              "lines": 1384
            },
            {
              "file": "AUI/A2UI/spec/v1.0-basic-catalog.json",
              "lines": 1207
            },
            {
              "file": "AUI/A2UI/quickstart-zh/app.js",
              "lines": 1019
            },
            {
              "file": "AUI/AG-UI/notes/06-快速上手实操.md",
              "lines": 1018
            },
            {
              "file": "AUI/A2UI/docs/guides/a2ui-over-mcp.md",
              "lines": 946
            },
            {
              "file": "AUI/AG-UI/articles/05-csdn-DeepAgents-AG-UI-shicao.txt",
              "lines": 935
            },
            {
              "file": "AUI/AG-UI/docs/concepts/events.md",
              "lines": 915
            },
            {
              "file": "AUI/AG-UI/notes/05-1.0规范要点-传输-处理模型-迁移.md",
              "lines": 905
            },
            {
              "file": "AUI/A2UI/docs/specification/v0.9.1-a2ui.md",
              "lines": 871
            },
            {
              "file": "AUI/AG-UI/notes/03-事件模型全表.md",
              "lines": 855
            },
            {
              "file": "AUI/A2UI/docs/guides/a2ui-in-mcp-apps.md",
              "lines": 842
            },
            {
              "file": "AUI/AG-UI/articles/08-tencentyun-A2A-AG-UI-A2UI-MCP-sida-xieyi.txt",
              "lines": 837
            },
            {
              "file": "AUI/A2UI/docs/concepts/messages.md",
              "lines": 762
            },
            {
              "file": "AUI/A2UI/quickstart-zh/styles.css",
              "lines": 737
            },
            {
              "file": "AUI/AG-UI/docs/quickstart/clients.md",
              "lines": 695
            },
            {
              "file": "AUI/A2UI/articles/09-googblogs-a2ui.txt",
              "lines": 678
            },
            {
              "file": "AUI/A2UI/docs/concepts/catalogs.md",
              "lines": 654
            },
            {
              "file": "AUI/AG-UI/docs/quickstart/server.md",
              "lines": 587
            },
            {
              "file": "AUI/A2UI/docs/guides/authoring-universal-components.md",
              "lines": 561
            },
            {
              "file": "AUI/AG-UI/articles/03-csdn-AG-UI-A2UI-MCP-UI-duibi.txt",
              "lines": 541
            },
            {
              "file": "AUI/AG-UI/articles/01-csdn-AG-UI-1.0-shijian.txt",
              "lines": 530
            },
            {
              "file": "AUI/AG-UI/docs/concepts/messages.md",
              "lines": 506
            },
            {
              "file": "AUI/A2UI/docs/guides/macros.md",
              "lines": 498
            },
            {
              "file": "AUI/AG-UI/docs/concepts/interrupts.md",
              "lines": 486
            },
            {
              "file": "AUI/AG-UI/docs/concepts/reasoning.md",
              "lines": 484
            },
            {
              "file": "AUI/AG-UI/docs/migrating-to-1-0.md",
              "lines": 481
            },
            {
              "file": "AUI/AG-UI/articles/06-csdn-AgentScope-Java-xieyi-jicheng.txt",
              "lines": 479
            },
            {
              "file": "AUI/AG-UI/notes/07-生态集成与SDK矩阵.md",
              "lines": 459
            },
            {
              "file": "AUI/AG-UI/docs/quickstart/middleware.md",
              "lines": 445
            },
            {
              "file": "AUI/AG-UI/articles/10-mslearn-Agent-Framework-AG-UI-jicheng.txt",
              "lines": 436
            },
            {
              "file": "AUI/AG-UI/articles/04-csdn-MCP-Apps-AG-UI-A2UI-fenceng.html.gz",
              "lines": 428
            },
            {
              "file": "AUI/AG-UI/docs/concepts/capabilities.md",
              "lines": 423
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
        "key": "f_1",
        "label": "打开目录",
        "type": "input"
      },
      {
        "key": "f_2",
        "label": "回到首页",
        "type": "input"
      },
      {
        "key": "f_3",
        "label": "页面",
        "type": "input"
      },
      {
        "key": "f_4",
        "label": "语言模式",
        "type": "input"
      },
      {
        "key": "f_5",
        "label": "（/）",
        "type": "input"
      },
      {
        "key": "f_6",
        "label": "术语表（G）",
        "type": "input"
      },
      {
        "key": "f_7",
        "label": "切换主题（T）",
        "type": "input"
      },
      {
        "key": "f_8",
        "label": "阅读进度",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "f_1",
        "label": "打开目录",
        "type": "input"
      },
      {
        "key": "f_2",
        "label": "回到首页",
        "type": "input"
      },
      {
        "key": "f_3",
        "label": "页面",
        "type": "input"
      },
      {
        "key": "f_4",
        "label": "语言模式",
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
        "@ag-ui/client",
        "fs",
        "path"
      ],
      "elements": [],
      "props": [
        "push"
      ],
      "state": [],
      "apis": [],
      "functions": [],
      "classes": [],
      "routes": [],
      "sections": [
        "A2UI 快速开始 · 中文学习包"
      ],
      "entries": [],
      "libs": [],
      "assets": [
        "data:image/svg+xml,%3Csvg xmlns=",
        "styles.css"
      ]
    },
    "files": [
      {
        "file": "AUI/AG-UI/articles/04-csdn-MCP-Apps-AG-UI-A2UI-fenceng.txt",
        "lines": 3466
      },
      {
        "file": "AUI/AG-UI/articles/02-csdn-shenru-lijie-AG-UI-yuanli.txt",
        "lines": 2481
      },
      {
        "file": "AUI/AG-UI/notes/04-核心机制详解.md",
        "lines": 2125
      },
      {
        "file": "AUI/AG-UI/spec/ag-ui-1.0-schema.json",
        "lines": 2110
      },
      {
        "file": "AUI/A2UI/docs/guides/defining-a-catalog.md",
        "lines": 1844
      },
      {
        "file": "AUI/A2UI/docs/guides/agent-integration.md",
        "lines": 1732
      },
      {
        "file": "AUI/A2UI/docs/specification/v1.0-a2ui.md",
        "lines": 1694
      },
      {
        "file": "AUI/A2UI/docs/guides/client-integration.md",
        "lines": 1456
      },
      {
        "file": "AUI/A2UI/spec/v0.9.1-basic-catalog.json",
        "lines": 1384
      },
      {
        "file": "AUI/A2UI/spec/v1.0-basic-catalog.json",
        "lines": 1207
      },
      {
        "file": "AUI/A2UI/quickstart-zh/app.js",
        "lines": 1019
      },
      {
        "file": "AUI/AG-UI/notes/06-快速上手实操.md",
        "lines": 1018
      },
      {
        "file": "AUI/A2UI/docs/guides/a2ui-over-mcp.md",
        "lines": 946
      },
      {
        "file": "AUI/AG-UI/articles/05-csdn-DeepAgents-AG-UI-shicao.txt",
        "lines": 935
      },
      {
        "file": "AUI/AG-UI/docs/concepts/events.md",
        "lines": 915
      },
      {
        "file": "AUI/AG-UI/notes/05-1.0规范要点-传输-处理模型-迁移.md",
        "lines": 905
      },
      {
        "file": "AUI/A2UI/docs/specification/v0.9.1-a2ui.md",
        "lines": 871
      },
      {
        "file": "AUI/AG-UI/notes/03-事件模型全表.md",
        "lines": 855
      },
      {
        "file": "AUI/A2UI/docs/guides/a2ui-in-mcp-apps.md",
        "lines": 842
      },
      {
        "file": "AUI/AG-UI/articles/08-tencentyun-A2A-AG-UI-A2UI-MCP-sida-xieyi.txt",
        "lines": 837
      },
      {
        "file": "AUI/A2UI/docs/concepts/messages.md",
        "lines": 762
      },
      {
        "file": "AUI/A2UI/quickstart-zh/styles.css",
        "lines": 737
      },
      {
        "file": "AUI/AG-UI/docs/quickstart/clients.md",
        "lines": 695
      },
      {
        "file": "AUI/A2UI/articles/09-googblogs-a2ui.txt",
        "lines": 678
      },
      {
        "file": "AUI/A2UI/docs/concepts/catalogs.md",
        "lines": 654
      },
      {
        "file": "AUI/AG-UI/docs/quickstart/server.md",
        "lines": 587
      },
      {
        "file": "AUI/A2UI/docs/guides/authoring-universal-components.md",
        "lines": 561
      },
      {
        "file": "AUI/AG-UI/articles/03-csdn-AG-UI-A2UI-MCP-UI-duibi.txt",
        "lines": 541
      },
      {
        "file": "AUI/AG-UI/articles/01-csdn-AG-UI-1.0-shijian.txt",
        "lines": 530
      },
      {
        "file": "AUI/AG-UI/docs/concepts/messages.md",
        "lines": 506
      },
      {
        "file": "AUI/A2UI/docs/guides/macros.md",
        "lines": 498
      },
      {
        "file": "AUI/AG-UI/docs/concepts/interrupts.md",
        "lines": 486
      },
      {
        "file": "AUI/AG-UI/docs/concepts/reasoning.md",
        "lines": 484
      },
      {
        "file": "AUI/AG-UI/docs/migrating-to-1-0.md",
        "lines": 481
      },
      {
        "file": "AUI/AG-UI/articles/06-csdn-AgentScope-Java-xieyi-jicheng.txt",
        "lines": 479
      },
      {
        "file": "AUI/AG-UI/notes/07-生态集成与SDK矩阵.md",
        "lines": 459
      },
      {
        "file": "AUI/AG-UI/docs/quickstart/middleware.md",
        "lines": 445
      },
      {
        "file": "AUI/AG-UI/articles/10-mslearn-Agent-Framework-AG-UI-jicheng.txt",
        "lines": 436
      },
      {
        "file": "AUI/AG-UI/articles/04-csdn-MCP-Apps-AG-UI-A2UI-fenceng.html.gz",
        "lines": 428
      },
      {
        "file": "AUI/AG-UI/docs/concepts/capabilities.md",
        "lines": 423
      }
    ],
    "confidence": 0.3
  },
  {
    "key": "个人项目基本框架::monitor_room_test",
    "label": "monitor_room_test",
    "name": "monitor_room_test",
    "page": null,
    "modules": [
      {
        "name": "monitor_room_test",
        "label": "实时监控",
        "dir": "monitor_room_test",
        "type": "子工程",
        "file": "monitor_room_test/pages/config_center.py",
        "lines": 287,
        "fileCount": 7,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0.3,
        "columnCount": 0,
        "fieldCount": 1,
        "profile": {
          "exports": [
            "ENV",
            "API_BASE",
            "SSO_URLS",
            "SSO_URL",
            "DB_HOST",
            "DB_PORT",
            "DB_NAME",
            "DB_USER",
            "DB_PASSWORD",
            "UI_HEADLESS",
            "UI_WAIT_MS",
            "UI_IFRAME",
            "ROOM_NAME",
            "SENSOR_UID",
            "ROOM_BUILDING",
            "ROOM_FLOOR",
            "ROOM_DEPT",
            "ROOM_OWNER",
            "TASK_CRON_SECONDS",
            "OFFLINE_THRESHOLD_MIN",
            "REPORT_INTERVAL_MIN",
            "APP_NAME",
            "TEST_ENTITY_NAME",
            "TEST_ENTITY_UID"
          ],
          "imports": [
            "re",
            "playwright.sync_api",
            "config",
            "core.reporter",
            "os",
            "time",
            "datetime",
            "core.api",
            "core.registry",
            "tools.db_query",
            "core.db",
            "tools",
            "pages.config_center",
            "json",
            "threading",
            "http.server",
            "pathlib",
            "urllib.parse"
          ],
          "elements": [
            "BEARER_TOKEN"
          ],
          "props": [],
          "state": [],
          "apis": [],
          "functions": [
            "_resolve_root",
            "__init__",
            "ensure_in_app",
            "goto_config_center",
            "open_create_drawer",
            "fill_room_form",
            "_mode_desc",
            "next_report_time",
            "snap_to_slot",
            "wait_until",
            "_pick",
            "calc_values",
            "_poll_sensor_row",
            "_match",
            "assert_field",
            "assert_room_online",
            "assert_room_offline",
            "assert_room_alarm",
            "assert_room_enabled",
            "assert_room_disabled",
            "build_unique_room",
            "delete_room_if_exists",
            "verify_room_exists",
            "_fetch_sensor_uid"
          ],
          "classes": [
            "ConfigCenterPage",
            "_Handler"
          ],
          "routes": [],
          "sections": [],
          "entries": [],
          "libs": [],
          "assets": [],
          "dirFiles": [
            {
              "file": "monitor_room_test/tools/push_data.py",
              "lines": 325
            },
            {
              "file": "monitor_room_test/docs/使用说明.md",
              "lines": 316
            },
            {
              "file": "monitor_room_test/templates/ai-test-scaffold/docs/使用说明书.md",
              "lines": 312
            },
            {
              "file": "monitor_room_test/pages/config_center.py",
              "lines": 287
            },
            {
              "file": "monitor_room_test/tools/assertions.py",
              "lines": 196
            },
            {
              "file": "monitor_room_test/docs/大模型调用说明书.md",
              "lines": 184
            },
            {
              "file": "monitor_room_test/skills/create_room.py",
              "lines": 158
            },
            {
              "file": "monitor_room_test/tools/__pycache__/push_data.cpython-313.pyc",
              "lines": 156
            },
            {
              "file": "monitor_room_test/templates/ai-test-scaffold/demo/demo_server.py",
              "lines": 153
            },
            {
              "file": "monitor_room_test/core/reporter.py",
              "lines": 143
            },
            {
              "file": "monitor_room_test/templates/ai-test-scaffold/core/reporter.py",
              "lines": 142
            },
            {
              "file": "monitor_room_test/templates/ai-test-scaffold/docs/用例翻译映射表.md",
              "lines": 137
            },
            {
              "file": "monitor_room_test/tools/__pycache__/push_data.cpython-310.pyc",
              "lines": 132
            },
            {
              "file": "monitor_room_test/tools/case_reader.py",
              "lines": 122
            },
            {
              "file": "monitor_room_test/templates/ai-test-scaffold/demo/demo_app.html",
              "lines": 121
            },
            {
              "file": "monitor_room_test/tools/db_query.py",
              "lines": 119
            },
            {
              "file": "monitor_room_test/templates/ai-test-scaffold/README.md",
              "lines": 116
            },
            {
              "file": "monitor_room_test/pages/__pycache__/config_center.cpython-310.pyc",
              "lines": 111
            },
            {
              "file": "monitor_room_test/tools/wait_task.py",
              "lines": 101
            },
            {
              "file": "monitor_room_test/templates/ai-test-scaffold/demo/run_demo.py",
              "lines": 94
            },
            {
              "file": "monitor_room_test/pages/__pycache__/config_center.cpython-313.pyc",
              "lines": 89
            },
            {
              "file": "monitor_room_test/templates/ai-test-scaffold/demo/README.md",
              "lines": 85
            },
            {
              "file": "monitor_room_test/templates/ai-test-scaffold/tools/wait_task.py",
              "lines": 84
            },
            {
              "file": "monitor_room_test/skills/enable_room.py",
              "lines": 71
            },
            {
              "file": "monitor_room_test/skills/disable_room.py",
              "lines": 67
            },
            {
              "file": "monitor_room_test/templates/ai-test-scaffold/pages/base_page.py",
              "lines": 67
            },
            {
              "file": "monitor_room_test/conftest.py",
              "lines": 66
            },
            {
              "file": "monitor_room_test/core/registry.py",
              "lines": 66
            },
            {
              "file": "monitor_room_test/templates/ai-test-scaffold/conftest.py",
              "lines": 64
            },
            {
              "file": "monitor_room_test/templates/ai-test-scaffold/core/registry.py",
              "lines": 64
            },
            {
              "file": "monitor_room_test/templates/ai-test-scaffold/tools/assertions.py",
              "lines": 63
            },
            {
              "file": "monitor_room_test/skills/__pycache__/create_room.cpython-313.pyc",
              "lines": 60
            },
            {
              "file": "monitor_room_test/templates/ai-test-scaffold/tools/db_query.py",
              "lines": 60
            },
            {
              "file": "monitor_room_test/tools/login.py",
              "lines": 59
            },
            {
              "file": "monitor_room_test/skills/__pycache__/create_room.cpython-310.pyc",
              "lines": 58
            },
            {
              "file": "monitor_room_test/templates/ai-test-scaffold/demo/demo_skill.py",
              "lines": 58
            },
            {
              "file": "monitor_room_test/tools/__pycache__/assertions.cpython-310.pyc",
              "lines": 58
            },
            {
              "file": "monitor_room_test/config.py",
              "lines": 57
            },
            {
              "file": "monitor_room_test/templates/ai-test-scaffold/core/browser.py",
              "lines": 55
            },
            {
              "file": "monitor_room_test/templates/ai-test-scaffold/demo/demo_page.py",
              "lines": 54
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
        "key": "f_1",
        "label": "等待采集点",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "f_1",
        "label": "等待采集点",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [],
    "profile": {
      "exports": [
        "ENV",
        "API_BASE",
        "SSO_URLS",
        "SSO_URL",
        "DB_HOST",
        "DB_PORT",
        "DB_NAME",
        "DB_USER",
        "DB_PASSWORD",
        "UI_HEADLESS",
        "UI_WAIT_MS",
        "UI_IFRAME",
        "ROOM_NAME",
        "SENSOR_UID",
        "ROOM_BUILDING",
        "ROOM_FLOOR",
        "ROOM_DEPT",
        "ROOM_OWNER",
        "TASK_CRON_SECONDS",
        "OFFLINE_THRESHOLD_MIN",
        "REPORT_INTERVAL_MIN",
        "APP_NAME",
        "TEST_ENTITY_NAME",
        "TEST_ENTITY_UID"
      ],
      "imports": [
        "re",
        "playwright.sync_api",
        "config",
        "core.reporter",
        "os",
        "time",
        "datetime",
        "core.api",
        "core.registry",
        "tools.db_query",
        "core.db",
        "tools",
        "pages.config_center",
        "json",
        "threading",
        "http.server",
        "pathlib",
        "urllib.parse"
      ],
      "elements": [
        "BEARER_TOKEN"
      ],
      "props": [],
      "state": [],
      "apis": [],
      "functions": [
        "_resolve_root",
        "__init__",
        "ensure_in_app",
        "goto_config_center",
        "open_create_drawer",
        "fill_room_form",
        "_mode_desc",
        "next_report_time",
        "snap_to_slot",
        "wait_until",
        "_pick",
        "calc_values",
        "_poll_sensor_row",
        "_match",
        "assert_field",
        "assert_room_online",
        "assert_room_offline",
        "assert_room_alarm",
        "assert_room_enabled",
        "assert_room_disabled",
        "build_unique_room",
        "delete_room_if_exists",
        "verify_room_exists",
        "_fetch_sensor_uid"
      ],
      "classes": [
        "ConfigCenterPage",
        "_Handler"
      ],
      "routes": [],
      "sections": [],
      "entries": [],
      "libs": [],
      "assets": []
    },
    "files": [
      {
        "file": "monitor_room_test/tools/push_data.py",
        "lines": 325
      },
      {
        "file": "monitor_room_test/docs/使用说明.md",
        "lines": 316
      },
      {
        "file": "monitor_room_test/templates/ai-test-scaffold/docs/使用说明书.md",
        "lines": 312
      },
      {
        "file": "monitor_room_test/pages/config_center.py",
        "lines": 287
      },
      {
        "file": "monitor_room_test/tools/assertions.py",
        "lines": 196
      },
      {
        "file": "monitor_room_test/docs/大模型调用说明书.md",
        "lines": 184
      },
      {
        "file": "monitor_room_test/skills/create_room.py",
        "lines": 158
      },
      {
        "file": "monitor_room_test/tools/__pycache__/push_data.cpython-313.pyc",
        "lines": 156
      },
      {
        "file": "monitor_room_test/templates/ai-test-scaffold/demo/demo_server.py",
        "lines": 153
      },
      {
        "file": "monitor_room_test/core/reporter.py",
        "lines": 143
      },
      {
        "file": "monitor_room_test/templates/ai-test-scaffold/core/reporter.py",
        "lines": 142
      },
      {
        "file": "monitor_room_test/templates/ai-test-scaffold/docs/用例翻译映射表.md",
        "lines": 137
      },
      {
        "file": "monitor_room_test/tools/__pycache__/push_data.cpython-310.pyc",
        "lines": 132
      },
      {
        "file": "monitor_room_test/tools/case_reader.py",
        "lines": 122
      },
      {
        "file": "monitor_room_test/templates/ai-test-scaffold/demo/demo_app.html",
        "lines": 121
      },
      {
        "file": "monitor_room_test/tools/db_query.py",
        "lines": 119
      },
      {
        "file": "monitor_room_test/templates/ai-test-scaffold/README.md",
        "lines": 116
      },
      {
        "file": "monitor_room_test/pages/__pycache__/config_center.cpython-310.pyc",
        "lines": 111
      },
      {
        "file": "monitor_room_test/tools/wait_task.py",
        "lines": 101
      },
      {
        "file": "monitor_room_test/templates/ai-test-scaffold/demo/run_demo.py",
        "lines": 94
      },
      {
        "file": "monitor_room_test/pages/__pycache__/config_center.cpython-313.pyc",
        "lines": 89
      },
      {
        "file": "monitor_room_test/templates/ai-test-scaffold/demo/README.md",
        "lines": 85
      },
      {
        "file": "monitor_room_test/templates/ai-test-scaffold/tools/wait_task.py",
        "lines": 84
      },
      {
        "file": "monitor_room_test/skills/enable_room.py",
        "lines": 71
      },
      {
        "file": "monitor_room_test/skills/disable_room.py",
        "lines": 67
      },
      {
        "file": "monitor_room_test/templates/ai-test-scaffold/pages/base_page.py",
        "lines": 67
      },
      {
        "file": "monitor_room_test/conftest.py",
        "lines": 66
      },
      {
        "file": "monitor_room_test/core/registry.py",
        "lines": 66
      },
      {
        "file": "monitor_room_test/templates/ai-test-scaffold/conftest.py",
        "lines": 64
      },
      {
        "file": "monitor_room_test/templates/ai-test-scaffold/core/registry.py",
        "lines": 64
      },
      {
        "file": "monitor_room_test/templates/ai-test-scaffold/tools/assertions.py",
        "lines": 63
      },
      {
        "file": "monitor_room_test/skills/__pycache__/create_room.cpython-313.pyc",
        "lines": 60
      },
      {
        "file": "monitor_room_test/templates/ai-test-scaffold/tools/db_query.py",
        "lines": 60
      },
      {
        "file": "monitor_room_test/tools/login.py",
        "lines": 59
      },
      {
        "file": "monitor_room_test/skills/__pycache__/create_room.cpython-310.pyc",
        "lines": 58
      },
      {
        "file": "monitor_room_test/templates/ai-test-scaffold/demo/demo_skill.py",
        "lines": 58
      },
      {
        "file": "monitor_room_test/tools/__pycache__/assertions.cpython-310.pyc",
        "lines": 58
      },
      {
        "file": "monitor_room_test/config.py",
        "lines": 57
      },
      {
        "file": "monitor_room_test/templates/ai-test-scaffold/core/browser.py",
        "lines": 55
      },
      {
        "file": "monitor_room_test/templates/ai-test-scaffold/demo/demo_page.py",
        "lines": 54
      }
    ],
    "confidence": 0.3
  },
  {
    "key": "个人项目基本框架::app",
    "label": "源码档案",
    "name": "源码档案",
    "page": null,
    "modules": [
      {
        "name": "routers",
        "label": "routers",
        "dir": "back-AI/app/routers",
        "type": "后端模块",
        "file": "",
        "lines": 0,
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
        "name": "back-AI",
        "label": "back AI",
        "dir": "back-AI",
        "type": "子工程",
        "file": "back-AI/app/dictionary_tool.py",
        "lines": 140,
        "fileCount": 7,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "DICT_URL",
            "USER_AGENT",
            "DICT_NOUNS",
            "DICT_QUERY",
            "NOT_DICT_QUERY",
            "TIMEOUT",
            "ALLOWED_HOSTS",
            "SAMPLES"
          ],
          "imports": [
            "__future__",
            "json",
            "os",
            "re",
            "ssl",
            "threading",
            "time",
            "urllib.parse",
            "urllib.request",
            "datetime",
            "app",
            "base64",
            "binascii",
            "html",
            "math",
            "random",
            "uuid",
            "app.agui_encoder",
            "app.cases",
            "app.closure",
            "app.intents",
            "typing",
            "app.data",
            "app.fuzzy"
          ],
          "elements": [],
          "props": [],
          "state": [],
          "apis": [],
          "functions": [
            "_env",
            "_timeout",
            "_cache_ttl",
            "_ssl_context",
            "_now",
            "_fetched_at",
            "detect_dict_command",
            "_fmt_list",
            "build_dict_answer",
            "build_dict_unavailable_answer",
            "failure",
            "_success",
            "assert_allowed_host",
            "fetch_json",
            "_clean_domain",
            "_number",
            "ensure_thread",
            "_hitl",
            "_custom",
            "_timeline",
            "_order_case",
            "_llm_classify",
            "_sum",
            "_round1"
          ],
          "classes": [],
          "routes": [],
          "sections": [],
          "entries": [],
          "libs": [],
          "assets": [],
          "dirFiles": [
            {
              "file": "back-AI/app/kit_tool.py",
              "lines": 2795
            },
            {
              "file": "back-AI/app/agent_service.py",
              "lines": 1291
            },
            {
              "file": "back-AI/app/cases.py",
              "lines": 834
            },
            {
              "file": "back-AI/app/intents.py",
              "lines": 545
            },
            {
              "file": "back-AI/tests/test_tool_kit.py",
              "lines": 476
            },
            {
              "file": "back-AI/app/local_tools_answer.py",
              "lines": 452
            },
            {
              "file": "back-AI/tests/test_contract.py",
              "lines": 435
            },
            {
              "file": "back-AI/app/db.py",
              "lines": 428
            },
            {
              "file": "back-AI/app/local_tools.py",
              "lines": 333
            },
            {
              "file": "back-AI/app/services.py",
              "lines": 332
            },
            {
              "file": "back-AI/tests/regression_last.json",
              "lines": 325
            },
            {
              "file": "back-AI/app/agui_encoder.py",
              "lines": 323
            },
            {
              "file": "back-AI/app/general_answer.py",
              "lines": 298
            },
            {
              "file": "back-AI/app/calculator_tool.py",
              "lines": 279
            },
            {
              "file": "back-AI/app/calculator_answer.py",
              "lines": 278
            },
            {
              "file": "back-AI/app/eastmoney_tool.py",
              "lines": 270
            },
            {
              "file": "back-AI/app/business_intents.py",
              "lines": 248
            },
            {
              "file": "back-AI/tests/regression_cycle.py",
              "lines": 241
            },
            {
              "file": "back-AI/app/routers/agent.py",
              "lines": 238
            },
            {
              "file": "back-AI/tests/test_new_tools.py",
              "lines": 236
            },
            {
              "file": "back-AI/app/weather_tool.py",
              "lines": 231
            },
            {
              "file": "back-AI/app/closure.py",
              "lines": 230
            },
            {
              "file": "back-AI/app/stock_history_tool.py",
              "lines": 230
            },
            {
              "file": "back-AI/app/stock_tool.py",
              "lines": 228
            },
            {
              "file": "back-AI/app/ssl_tool.py",
              "lines": 218
            },
            {
              "file": "back-AI/app/__pycache__/db.cpython-313.pyc",
              "lines": 217
            },
            {
              "file": "back-AI/app/__pycache__/db.cpython-313.pyc.4396194320",
              "lines": 217
            },
            {
              "file": "back-AI/app/weather_answer.py",
              "lines": 206
            },
            {
              "file": "back-AI/app/__pycache__/intents.cpython-312.pyc",
              "lines": 205
            },
            {
              "file": "back-AI/app/exchange_rate_answer.py",
              "lines": 204
            },
            {
              "file": "back-AI/app/timezone_tool.py",
              "lines": 202
            },
            {
              "file": "back-AI/app/weather_forecast_tool.py",
              "lines": 200
            },
            {
              "file": "back-AI/app/crypto_tool.py",
              "lines": 199
            },
            {
              "file": "back-AI/app/mortgage_answer.py",
              "lines": 182
            },
            {
              "file": "back-AI/app/timestamp_answer.py",
              "lines": 179
            },
            {
              "file": "back-AI/app/fund_tool.py",
              "lines": 178
            },
            {
              "file": "back-AI/app/holiday_tool.py",
              "lines": 178
            },
            {
              "file": "back-AI/app/itax_answer.py",
              "lines": 178
            },
            {
              "file": "back-AI/app/animal_tool.py",
              "lines": 177
            },
            {
              "file": "back-AI/app/books_tool.py",
              "lines": 176
            }
          ]
        }
      },
      {
        "name": "AuthGuard",
        "label": "AuthGuard",
        "dir": "program—vite-react/src/components/AuthGuard.jsx",
        "type": "自研组件",
        "file": "program—vite-react/src/components/AuthGuard.jsx",
        "lines": 15,
        "fileCount": 1,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "default"
          ],
          "imports": [
            "react-router-dom"
          ],
          "elements": [
            "Navigate"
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
        "name": "AdminLayout",
        "label": "后台管理",
        "dir": "program—vite-react/src/components/layout/AdminLayout.jsx",
        "type": "自研组件",
        "file": "program—vite-react/src/components/layout/AdminLayout.jsx",
        "lines": 164,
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
            "react-router-dom"
          ],
          "elements": [],
          "props": [],
          "state": [
            "collapsed"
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
        "name": "services",
        "label": "服务层",
        "dir": "program—vite-react/src/services",
        "type": "后端模块",
        "file": "",
        "lines": 0,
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
      "imports": [
        "react-router-dom",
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
      "assets": []
    },
    "files": [
      {
        "file": "back-AI/app/kit_tool.py",
        "lines": 2795
      },
      {
        "file": "back-AI/app/agent_service.py",
        "lines": 1291
      },
      {
        "file": "back-AI/app/cases.py",
        "lines": 834
      },
      {
        "file": "back-AI/app/intents.py",
        "lines": 545
      },
      {
        "file": "back-AI/tests/test_tool_kit.py",
        "lines": 476
      },
      {
        "file": "back-AI/app/local_tools_answer.py",
        "lines": 452
      },
      {
        "file": "back-AI/tests/test_contract.py",
        "lines": 435
      },
      {
        "file": "back-AI/app/db.py",
        "lines": 428
      },
      {
        "file": "back-AI/app/local_tools.py",
        "lines": 333
      },
      {
        "file": "back-AI/app/services.py",
        "lines": 332
      },
      {
        "file": "back-AI/tests/regression_last.json",
        "lines": 325
      },
      {
        "file": "back-AI/app/agui_encoder.py",
        "lines": 323
      },
      {
        "file": "back-AI/app/general_answer.py",
        "lines": 298
      },
      {
        "file": "back-AI/app/calculator_tool.py",
        "lines": 279
      },
      {
        "file": "back-AI/app/calculator_answer.py",
        "lines": 278
      },
      {
        "file": "back-AI/app/eastmoney_tool.py",
        "lines": 270
      },
      {
        "file": "back-AI/app/business_intents.py",
        "lines": 248
      },
      {
        "file": "back-AI/tests/regression_cycle.py",
        "lines": 241
      },
      {
        "file": "back-AI/app/routers/agent.py",
        "lines": 238
      },
      {
        "file": "back-AI/tests/test_new_tools.py",
        "lines": 236
      },
      {
        "file": "back-AI/app/weather_tool.py",
        "lines": 231
      },
      {
        "file": "back-AI/app/closure.py",
        "lines": 230
      },
      {
        "file": "back-AI/app/stock_history_tool.py",
        "lines": 230
      },
      {
        "file": "back-AI/app/stock_tool.py",
        "lines": 228
      },
      {
        "file": "back-AI/app/ssl_tool.py",
        "lines": 218
      },
      {
        "file": "back-AI/app/__pycache__/db.cpython-313.pyc",
        "lines": 217
      },
      {
        "file": "back-AI/app/__pycache__/db.cpython-313.pyc.4396194320",
        "lines": 217
      },
      {
        "file": "back-AI/app/weather_answer.py",
        "lines": 206
      },
      {
        "file": "back-AI/app/__pycache__/intents.cpython-312.pyc",
        "lines": 205
      },
      {
        "file": "back-AI/app/exchange_rate_answer.py",
        "lines": 204
      },
      {
        "file": "back-AI/app/timezone_tool.py",
        "lines": 202
      },
      {
        "file": "back-AI/app/weather_forecast_tool.py",
        "lines": 200
      },
      {
        "file": "back-AI/app/crypto_tool.py",
        "lines": 199
      },
      {
        "file": "back-AI/app/mortgage_answer.py",
        "lines": 182
      },
      {
        "file": "back-AI/app/timestamp_answer.py",
        "lines": 179
      },
      {
        "file": "back-AI/app/fund_tool.py",
        "lines": 178
      },
      {
        "file": "back-AI/app/holiday_tool.py",
        "lines": 178
      },
      {
        "file": "back-AI/app/itax_answer.py",
        "lines": 178
      },
      {
        "file": "back-AI/app/animal_tool.py",
        "lines": 177
      },
      {
        "file": "back-AI/app/books_tool.py",
        "lines": 176
      }
    ],
    "confidence": 0,
    "aliases": [
      {
        "key": "个人项目基本框架::back-AI",
        "name": "back-AI",
        "label": "back-AI",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "个人项目基本框架::components",
        "name": "components",
        "label": "components",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "个人项目基本框架::layout",
        "name": "layout",
        "label": "layout",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "个人项目基本框架::src",
        "name": "src",
        "label": "src",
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
export const LEGACY_BY_PATTERN = LEGACY_DOMAINS.reduce((acc, d) => {
  const key = d.patternLabel || '通用页面'
  if (!acc[key]) acc[key] = []
  acc[key].push(d)
  return acc
}, {})

/** 查单个业务域（按 key） */
export function LEGACY_findDomain(key) {
  return LEGACY_DOMAINS.find((d) => d.key === key) || null
}

export default {
  project: LEGACY_PROJECT,
  domains: LEGACY_DOMAINS,
  byPattern: LEGACY_BY_PATTERN,
}
