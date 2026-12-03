/**
 * data/legacy/asunrabbit.js · asunrabbit 存量功能内容层
 * ===============================================================
 * 脱敏重实现自存量项目 asunrabbit（Vue / Vite / TypeScript）。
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
export const ASUNRABBIT_PROJECT = {
  name: "asunrabbit",
  slug: "asunrabbit",
  stack: ["Vue","Vite","TypeScript"],
  source: "front-end",
  sourceLabel: "前端项目库",
  description: "This template should help get you started developing with Vue 3 and TypeScript in Vite. The template uses Vue 3 <script setup SFCs, check out the script setup docs to learn more.",
  domainCount: 2,
  moduleCount: 2,
}

/** 业务域清单：每个域是一张能筛选、能增删改的表 */
export const ASUNRABBIT_DOMAINS = [
  {
    "key": "asunrabbit::src/views/user",
    "label": "user",
    "name": "src/views/user",
    "page": {
      "path": "/user",
      "rawPath": "/user",
      "name": "user",
      "kind": "account",
      "dir": "src/views/user",
      "from": "dir",
      "content": {
        "labels": [
          "登 录",
          "免费注册",
          "使用说明",
          "1、点击下载",
          "《拼拼看平台账户开设申请材料.PDF》",
          "文件；",
          "3、盖章后将扫描件PDF版本发送至",
          "5、如您遇到任何问题，可致电：",
          "，或将问题以邮件形式发送至",
          "用户名",
          "密码",
          "请输入密码",
          "账号注册"
        ],
        "stateKeys": [
          "loginRole",
          "heightTotal",
          "dialogVisible",
          "dialogConnect",
          "form",
          "userName",
          "password",
          "orgForm",
          "rules",
          "required",
          "message",
          "trigger",
          "btnLoading"
        ],
        "actions": [
          "user/login",
          "params/initParams"
        ],
        "enums": [],
        "actionFns": [
          "connect",
          "createAccount",
          "login",
          "operatorLogin",
          "adminLogin",
          "toUseState",
          "handleRole",
          "goFirstPage"
        ],
        "components": [
          {
            "name": "el-form",
            "from": "vue-template"
          },
          {
            "name": "el-form-item",
            "from": "vue-template"
          },
          {
            "name": "el-input",
            "from": "vue-template"
          },
          {
            "name": "el-button",
            "from": "vue-template"
          },
          {
            "name": "el-link",
            "from": "vue-template"
          },
          {
            "name": "el-dialog",
            "from": "vue-template"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "user",
        "label": "用户 / 账号",
        "dir": "src/views/user",
        "type": "功能目录",
        "file": "src/views/user/register/index.vue",
        "lines": 82,
        "fileCount": 4,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0.5,
        "columnCount": 0,
        "fieldCount": 6,
        "profile": {
          "exports": [],
          "imports": [
            "vue"
          ],
          "elements": [
            "el-form",
            "el-form-item",
            "el-input",
            "el-button",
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
              "file": "src/views/user/register/index.vue",
              "lines": 82
            },
            {
              "file": "src/views/user/homepage/index.vue",
              "lines": 22
            },
            {
              "file": "src/views/user/login/index.vue",
              "lines": 7
            },
            {
              "file": "src/views/user/router.ts",
              "lines": 5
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
        "key": "邮箱",
        "label": "邮箱",
        "type": "input"
      },
      {
        "key": "手机号",
        "label": "手机号",
        "type": "input"
      },
      {
        "key": "验证码",
        "label": "验证码",
        "type": "number"
      },
      {
        "key": "密码",
        "label": "密码",
        "type": "input"
      },
      {
        "key": "昵称",
        "label": "昵称",
        "type": "input"
      },
      {
        "key": "性别",
        "label": "性别",
        "type": "select"
      }
    ],
    "filters": [
      {
        "key": "邮箱",
        "label": "邮箱",
        "type": "input"
      },
      {
        "key": "手机号",
        "label": "手机号",
        "type": "input"
      },
      {
        "key": "验证码",
        "label": "验证码",
        "type": "number"
      },
      {
        "key": "密码",
        "label": "密码",
        "type": "input"
      }
    ],
    "actions": [
      {
        "label": "发送验证码"
      },
      {
        "label": "{{ countDownText }}"
      }
    ],
    "options": [],
    "metrics": [],
    "rows": [],
    "profile": {
      "exports": [],
      "imports": [
        "vue"
      ],
      "elements": [
        "el-form",
        "el-form-item",
        "el-input",
        "el-button",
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
      "assets": []
    },
    "files": [
      {
        "file": "src/views/user/register/index.vue",
        "lines": 82
      },
      {
        "file": "src/views/user/homepage/index.vue",
        "lines": 22
      },
      {
        "file": "src/views/user/login/index.vue",
        "lines": 7
      },
      {
        "file": "src/views/user/router.ts",
        "lines": 5
      }
    ],
    "confidence": 0.5
  },
  {
    "key": "asunrabbit::env.d.ts",
    "label": "源码档案",
    "name": "源码档案",
    "page": null,
    "modules": [
      {
        "name": "env.d.ts",
        "label": "env.d",
        "dir": "env.d.ts",
        "type": "单页",
        "file": "env.d.ts",
        "lines": 5,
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
            "vue"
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
        "key": "asunrabbit::src/views/common",
        "name": "src/views/common",
        "label": "common",
        "path": "/common",
        "dir": "src/views/common",
        "modules": 0
      },
      {
        "key": "asunrabbit::dashboard",
        "name": "dashboard",
        "label": "dashboard",
        "path": "/dashboard",
        "dir": "",
        "modules": 0
      },
      {
        "key": "asunrabbit::index",
        "name": "index",
        "label": "index",
        "path": "/",
        "dir": "",
        "modules": 0
      },
      {
        "key": "asunrabbit::index.vue",
        "name": "index.vue",
        "label": "index.vue",
        "path": "/dashboard",
        "dir": "",
        "modules": 0
      },
      {
        "key": "asunrabbit::register",
        "name": "register",
        "label": "register",
        "path": "/register",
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
export const ASUNRABBIT_BY_PATTERN = ASUNRABBIT_DOMAINS.reduce((acc, d) => {
  const key = d.patternLabel || '通用页面'
  if (!acc[key]) acc[key] = []
  acc[key].push(d)
  return acc
}, {})

/** 查单个业务域（按 key） */
export function ASUNRABBIT_findDomain(key) {
  return ASUNRABBIT_DOMAINS.find((d) => d.key === key) || null
}

export default {
  project: ASUNRABBIT_PROJECT,
  domains: ASUNRABBIT_DOMAINS,
  byPattern: ASUNRABBIT_BY_PATTERN,
}
