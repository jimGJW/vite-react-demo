/**
 * data/legacy/sample-local-admin.js · sample-local-admin 存量功能内容层
 * ===============================================================
 * 脱敏重实现自存量项目 sample-local-admin（React / Ant Design / Vite）。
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
export const SAMPLELOCALADMIN_PROJECT = {
  name: "sample-local-admin",
  slug: "sample-local-admin",
  stack: ["React","Ant Design","Vite"],
  source: "front-end",
  sourceLabel: "前端项目库",
  description: "<!-- @format --",
  domainCount: 6,
  moduleCount: 14,
}

/** 业务域清单：每个域是一张能筛选、能增删改的表 */
export const SAMPLELOCALADMIN_DOMAINS = [
  {
    "key": "sample-local-admin::src/pages/accountConfig",
    "label": "accountConfig",
    "name": "src/pages/accountConfig",
    "page": {
      "path": "/accountconfig",
      "rawPath": "/accountconfig",
      "name": "accountConfig",
      "kind": "form",
      "dir": "src/pages/accountConfig",
      "from": "dir",
      "content": null
    },
    "modules": [
      {
        "name": "accountConfig",
        "label": "配置中心",
        "dir": "src/pages/accountConfig",
        "type": "功能目录",
        "file": "src/pages/accountConfig/AccountConfig.jsx",
        "lines": 411,
        "fileCount": 3,
        "empty": "",
        "pattern": "form-editor",
        "patternLabel": "表单编辑",
        "confidence": 0.3,
        "columnCount": 0,
        "fieldCount": 1,
        "profile": {
          "exports": [
            "ACTION_TYPE",
            "INITIAL_STATE",
            "accountReducer",
            "default"
          ],
          "imports": [
            "react",
            "@internal-ux/eds-react",
            "antd",
            "@gehc-ux/eds-react",
            "react-hook-form"
          ],
          "elements": [
            "Datagrid"
          ],
          "props": [],
          "state": [
            "modalState",
            "modalTitle"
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
              "file": "src/pages/accountConfig/childPage/Admintstrator.jsx",
              "lines": 417
            },
            {
              "file": "src/pages/accountConfig/AccountConfig.jsx",
              "lines": 411
            },
            {
              "file": "src/pages/accountConfig/accountReducer.js",
              "lines": 107
            },
            {
              "file": "src/pages/accountConfig/childPage/index.scss",
              "lines": 90
            },
            {
              "file": "src/pages/accountConfig/index.scss",
              "lines": 88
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
        "label": "Loading...",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "f_1",
        "label": "Loading...",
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
        "file": "src/pages/accountConfig/childPage/Admintstrator.jsx",
        "lines": 417
      },
      {
        "file": "src/pages/accountConfig/AccountConfig.jsx",
        "lines": 411
      },
      {
        "file": "src/pages/accountConfig/accountReducer.js",
        "lines": 107
      },
      {
        "file": "src/pages/accountConfig/childPage/index.scss",
        "lines": 90
      },
      {
        "file": "src/pages/accountConfig/index.scss",
        "lines": 88
      }
    ],
    "confidence": 0.3,
    "aliases": []
  },
  {
    "key": "sample-local-admin::src/pages/alarmLog",
    "label": "alarmLog",
    "name": "src/pages/alarmLog",
    "page": {
      "path": "/alarmlog",
      "rawPath": "/alarmlog",
      "name": "alarmLog",
      "kind": "other",
      "dir": "src/pages/alarmLog",
      "from": "dir",
      "content": null
    },
    "modules": [
      {
        "name": "alarmLog",
        "label": "告警中心",
        "dir": "src/pages/alarmLog",
        "type": "功能目录",
        "file": "src/pages/alarmLog/AlarmLog.jsx",
        "lines": 228,
        "fileCount": 2,
        "empty": "",
        "pattern": "form-editor",
        "patternLabel": "表单编辑",
        "confidence": 0.3,
        "columnCount": 0,
        "fieldCount": 1,
        "profile": {
          "exports": [
            "ACTION_TYPE",
            "INITIAL_STATE",
            "alarmLogReducer",
            "default"
          ],
          "imports": [
            "react",
            "dayjs",
            "@internal-ux/eds-react",
            "antd"
          ],
          "elements": [],
          "props": [],
          "state": [
            "pageshow"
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
              "file": "src/pages/alarmLog/AlarmLog.jsx",
              "lines": 228
            },
            {
              "file": "src/pages/alarmLog/index.scss",
              "lines": 65
            },
            {
              "file": "src/pages/alarmLog/alarmLogReducer.js",
              "lines": 54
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
        "label": "Loading...",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "f_1",
        "label": "Loading...",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [],
    "profile": {
      "exports": [
        "ACTION_TYPE",
        "INITIAL_STATE",
        "alarmLogReducer",
        "default"
      ],
      "imports": [
        "react",
        "dayjs",
        "@internal-ux/eds-react",
        "antd"
      ],
      "elements": [],
      "props": [],
      "state": [
        "pageshow"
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
        "file": "src/pages/alarmLog/AlarmLog.jsx",
        "lines": 228
      },
      {
        "file": "src/pages/alarmLog/index.scss",
        "lines": 65
      },
      {
        "file": "src/pages/alarmLog/alarmLogReducer.js",
        "lines": 54
      }
    ],
    "confidence": 0.3
  },
  {
    "key": "sample-local-admin::src/pages/backUp",
    "label": "backUp",
    "name": "src/pages/backUp",
    "page": {
      "path": "/backup",
      "rawPath": "/backup",
      "name": "backUp",
      "kind": "other",
      "dir": "src/pages/backUp",
      "from": "dir",
      "content": null
    },
    "modules": [
      {
        "name": "backUp",
        "label": "backUp",
        "dir": "src/pages/backUp",
        "type": "功能目录",
        "file": "src/pages/backUp/BackUp.jsx",
        "lines": 162,
        "fileCount": 1,
        "empty": "",
        "pattern": "form-editor",
        "patternLabel": "表单编辑",
        "confidence": 0.3,
        "columnCount": 0,
        "fieldCount": 1,
        "profile": {
          "exports": [],
          "imports": [
            "react",
            "@internal-ux/eds-react",
            "antd"
          ],
          "elements": [
            "Textbox",
            "ActionButton"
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
              "file": "src/pages/backUp/BackUp.jsx",
              "lines": 162
            },
            {
              "file": "src/pages/backUp/index.scss",
              "lines": 66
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
        "key": "address",
        "label": "地址",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "address",
        "label": "地址",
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
        "@internal-ux/eds-react",
        "antd"
      ],
      "elements": [
        "Textbox",
        "ActionButton"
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
        "file": "src/pages/backUp/BackUp.jsx",
        "lines": 162
      },
      {
        "file": "src/pages/backUp/index.scss",
        "lines": 66
      }
    ],
    "confidence": 0.3
  },
  {
    "key": "sample-local-admin::src/pages/home",
    "label": "home",
    "name": "src/pages/home",
    "page": {
      "path": "/home",
      "rawPath": "/home",
      "name": "home",
      "kind": "home",
      "dir": "src/pages/home",
      "from": "dir",
      "content": null
    },
    "modules": [
      {
        "name": "home",
        "label": "首页 / 工作台",
        "dir": "src/pages/home",
        "type": "功能目录",
        "file": "src/pages/home/home.jsx",
        "lines": 198,
        "fileCount": 2,
        "empty": "",
        "pattern": "form-editor",
        "patternLabel": "表单编辑",
        "confidence": 0.3,
        "columnCount": 0,
        "fieldCount": 1,
        "profile": {
          "exports": [
            "ACTION_TYPE",
            "INITIAL_STATE",
            "assetReducer",
            "default"
          ],
          "imports": [
            "react",
            "dayjs",
            "@internal-ux/eds-react",
            "antd"
          ],
          "elements": [],
          "props": [],
          "state": [
            "pageshow"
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
              "file": "src/pages/home/home.jsx",
              "lines": 198
            },
            {
              "file": "src/pages/home/index.scss",
              "lines": 81
            },
            {
              "file": "src/pages/home/assetReducer.js",
              "lines": 54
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
        "label": "Loading...",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "f_1",
        "label": "Loading...",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [],
    "profile": {
      "exports": [
        "ACTION_TYPE",
        "INITIAL_STATE",
        "assetReducer",
        "default"
      ],
      "imports": [
        "react",
        "dayjs",
        "@internal-ux/eds-react",
        "antd"
      ],
      "elements": [],
      "props": [],
      "state": [
        "pageshow"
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
        "file": "src/pages/home/home.jsx",
        "lines": 198
      },
      {
        "file": "src/pages/home/index.scss",
        "lines": 81
      },
      {
        "file": "src/pages/home/assetReducer.js",
        "lines": 54
      }
    ],
    "confidence": 0.3
  },
  {
    "key": "sample-local-admin::src/pages/operationlog",
    "label": "operationlog",
    "name": "src/pages/operationlog",
    "page": {
      "path": "/operationlog",
      "rawPath": "/operationlog",
      "name": "operationlog",
      "kind": "other",
      "dir": "src/pages/operationlog",
      "from": "dir",
      "content": null
    },
    "modules": [
      {
        "name": "operationlog",
        "label": "日志",
        "dir": "src/pages/operationlog",
        "type": "功能目录",
        "file": "src/pages/operationlog/Operationlog.jsx",
        "lines": 133,
        "fileCount": 2,
        "empty": "",
        "pattern": "form-editor",
        "patternLabel": "表单编辑",
        "confidence": 0.3,
        "columnCount": 0,
        "fieldCount": 1,
        "profile": {
          "exports": [
            "ACTION_TYPE",
            "INITIAL_STATE",
            "logReducer"
          ],
          "imports": [
            "react",
            "dayjs",
            "@internal-ux/eds-react",
            "antd"
          ],
          "elements": [
            "Datagrid",
            "Empty",
            "Fragment"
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
              "file": "src/pages/operationlog/Operationlog.jsx",
              "lines": 133
            },
            {
              "file": "src/pages/operationlog/logReducer.js",
              "lines": 45
            },
            {
              "file": "src/pages/operationlog/index.scss",
              "lines": 22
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
        "label": "Loading...",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "f_1",
        "label": "Loading...",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [],
    "profile": {
      "exports": [
        "ACTION_TYPE",
        "INITIAL_STATE",
        "logReducer"
      ],
      "imports": [
        "react",
        "dayjs",
        "@internal-ux/eds-react",
        "antd"
      ],
      "elements": [
        "Datagrid",
        "Empty",
        "Fragment"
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
        "file": "src/pages/operationlog/Operationlog.jsx",
        "lines": 133
      },
      {
        "file": "src/pages/operationlog/logReducer.js",
        "lines": 45
      },
      {
        "file": "src/pages/operationlog/index.scss",
        "lines": 22
      }
    ],
    "confidence": 0.3
  },
  {
    "key": "sample-local-admin::src/pages/emailConfig",
    "label": "源码档案",
    "name": "源码档案",
    "page": null,
    "modules": [
      {
        "name": "Menu",
        "label": "菜单导航",
        "dir": "src/components/Menu.jsx",
        "type": "自研组件",
        "file": "src/components/Menu.jsx",
        "lines": 85,
        "fileCount": 1,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Menu",
            "default"
          ],
          "imports": [
            "react-router-dom",
            "react",
            "@internal-ux/eds-react"
          ],
          "elements": [
            "SideNav"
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
        "name": "MyForm",
        "label": "表单",
        "dir": "src/components/MyForm.jsx",
        "type": "自研组件",
        "file": "src/components/MyForm.jsx",
        "lines": 204,
        "fileCount": 1,
        "empty": "",
        "pattern": "form-editor",
        "patternLabel": "表单编辑",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "MyForm",
            "FormInput"
          ],
          "imports": [
            "react",
            "react-hook-form",
            "@internal-ux/eds-react",
            "antd"
          ],
          "elements": [
            "Controller"
          ],
          "props": [
            "oncancel"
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
        "name": "PageHeader",
        "label": "PageHeader",
        "dir": "src/components/PageHeader.jsx",
        "type": "自研组件",
        "file": "src/components/PageHeader.jsx",
        "lines": 59,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "PageHeader",
            "default"
          ],
          "imports": [
            "react-router-dom",
            "react",
            "@internal-ux/eds-react"
          ],
          "elements": [
            "Panel",
            "ActivityIndicator",
            "Masthead",
            "Breadcrumb",
            "Icon"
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
        "name": "Login",
        "label": "登录",
        "dir": "src/pages/Login",
        "type": "单页组件",
        "file": "src/pages/Login.jsx",
        "lines": 121,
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
            "react-hook-form",
            "react-router-dom",
            "@internal-ux/eds-react"
          ],
          "elements": [
            "Panel"
          ],
          "props": [],
          "state": [
            "loading",
            "error"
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
        "name": "page404",
        "label": "page404",
        "dir": "src/pages/page404",
        "type": "单页组件",
        "file": "src/pages/page404.jsx",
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
            "default"
          ],
          "imports": [
            "react",
            "react-router-dom",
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
      },
      {
        "name": "emailConfig",
        "label": "配置中心",
        "dir": "src/pages/emailConfig",
        "type": "功能目录",
        "file": "src/pages/emailConfig/EmailConfig.jsx",
        "lines": 670,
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
            "@internal-ux/eds-react",
            "antd"
          ],
          "elements": [],
          "props": [],
          "state": [
            "pageshow"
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
              "file": "src/pages/emailConfig/EmailConfig.jsx",
              "lines": 670
            },
            {
              "file": "src/pages/emailConfig/index.scss",
              "lines": 154
            }
          ]
        }
      },
      {
        "name": "icon",
        "label": "icon",
        "dir": "src/pages/icon",
        "type": "功能目录",
        "file": "src/pages/icon/iconArry.js",
        "lines": 647,
        "fileCount": 2,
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
            "@gehc-ux/eds-react"
          ],
          "elements": [
            "StaticIcon",
            "Icon"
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
              "file": "src/pages/icon/iconArry.js",
              "lines": 647
            },
            {
              "file": "src/pages/icon/Icon.jsx",
              "lines": 40
            },
            {
              "file": "src/pages/icon/index.scss",
              "lines": 39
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
        "lines": 16,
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
            "远程守护设备管理"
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
        "name": "version",
        "label": "version",
        "dir": "src/pages/version",
        "type": "功能目录",
        "file": "src/pages/version/Version.jsx",
        "lines": 27,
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
          "state": [
            "data"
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
              "file": "src/pages/version/Version.jsx",
              "lines": 27
            },
            {
              "file": "src/pages/version/index.scss",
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
        "file": "src/pages/emailConfig/EmailConfig.jsx",
        "lines": 670
      },
      {
        "file": "src/pages/emailConfig/index.scss",
        "lines": 154
      },
      {
        "file": "src/pages/icon/iconArry.js",
        "lines": 647
      },
      {
        "file": "src/pages/icon/Icon.jsx",
        "lines": 40
      },
      {
        "file": "src/pages/icon/index.scss",
        "lines": 39
      },
      {
        "file": "src/pages/version/Version.jsx",
        "lines": 27
      },
      {
        "file": "src/pages/version/index.scss",
        "lines": 11
      }
    ],
    "confidence": 0,
    "aliases": [
      {
        "key": "sample-local-admin::pages",
        "name": "pages",
        "label": "pages",
        "path": "",
        "dir": "",
        "modules": 2
      },
      {
        "key": "sample-local-admin::src/pages/emailConfig",
        "name": "src/pages/emailConfig",
        "label": "emailConfig",
        "path": "/emailconfig",
        "dir": "src/pages/emailConfig",
        "modules": 1
      },
      {
        "key": "sample-local-admin::src/pages/icon",
        "name": "src/pages/icon",
        "label": "icon",
        "path": "/icon",
        "dir": "src/pages/icon",
        "modules": 1
      },
      {
        "key": "sample-local-admin::index.html",
        "name": "index.html",
        "label": "index.html",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "sample-local-admin::src/pages/version",
        "name": "src/pages/version",
        "label": "version",
        "path": "/version",
        "dir": "src/pages/version",
        "modules": 1
      }
    ],
    "family": "archive",
    "familyLabel": "源码档案",
    "archive": true
  }
]

/** 按 UI 形态分组，便于页面分区展示 */
export const SAMPLELOCALADMIN_BY_PATTERN = SAMPLELOCALADMIN_DOMAINS.reduce((acc, d) => {
  const key = d.patternLabel || '通用页面'
  if (!acc[key]) acc[key] = []
  acc[key].push(d)
  return acc
}, {})

/** 查单个业务域（按 key） */
export function SAMPLELOCALADMIN_findDomain(key) {
  return SAMPLELOCALADMIN_DOMAINS.find((d) => d.key === key) || null
}

export default {
  project: SAMPLELOCALADMIN_PROJECT,
  domains: SAMPLELOCALADMIN_DOMAINS,
  byPattern: SAMPLELOCALADMIN_BY_PATTERN,
}
