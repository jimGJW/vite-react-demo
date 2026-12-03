/**
 * data/legacy/vue-3-0.js · vue-3.0 存量功能内容层
 * ===============================================================
 * 脱敏重实现自存量项目 vue-3.0（Vue / Express）。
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
export const VUE30_PROJECT = {
  name: "vue-3.0",
  slug: "vue-3-0",
  stack: ["Vue","Express"],
  source: "volks",
  sourceLabel: "Volks 素材库",
  description: "vue-3.0",
  domainCount: 1,
  moduleCount: 5,
}

/** 业务域清单：每个域是一张能筛选、能增删改的表 */
export const VUE30_DOMAINS = [
  {
    "key": "vue-3.0::about",
    "label": "源码档案",
    "name": "源码档案",
    "page": null,
    "modules": [
      {
        "name": "About",
        "label": "About",
        "dir": "src/views/About",
        "type": "单页组件",
        "file": "src/views/About.vue",
        "lines": 45,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "tinymce"
          ],
          "imports": [
            "tinymce",
            "@tinymce/tinymce-vue"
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
        "name": "Home",
        "label": "首页 / 工作台",
        "dir": "src/views/Home",
        "type": "单页组件",
        "file": "src/views/Home.vue",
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
            "home"
          ],
          "imports": [],
          "elements": [
            "HelloWorld"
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
        "name": "flex",
        "label": "flex",
        "dir": "src/views/flex",
        "type": "功能目录",
        "file": "src/views/flex/flex.vue",
        "lines": 125,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "flex"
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
              "file": "src/views/flex/flex.vue",
              "lines": 125
            }
          ]
        }
      },
      {
        "name": "homepage",
        "label": "homepage",
        "dir": "src/views/homepage",
        "type": "功能目录",
        "file": "src/views/homepage/homepage.vue",
        "lines": 184,
        "fileCount": 1,
        "empty": "",
        "pattern": "form-editor",
        "patternLabel": "表单编辑",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "homepage"
          ],
          "imports": [
            "axios",
            "vuex"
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
              "file": "src/views/homepage/homepage.vue",
              "lines": 184
            }
          ]
        }
      },
      {
        "name": "HelloWorld",
        "label": "HelloWorld",
        "dir": "src/components/HelloWorld.vue",
        "type": "自研组件",
        "file": "src/components/HelloWorld.vue",
        "lines": 130,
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
        "file": "src/views/flex/flex.vue",
        "lines": 125
      },
      {
        "file": "src/views/homepage/homepage.vue",
        "lines": 184
      }
    ],
    "confidence": 0,
    "aliases": [
      {
        "key": "vue-3.0::components",
        "name": "components",
        "label": "components",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "vue-3.0::about",
        "name": "about",
        "label": "about",
        "path": "/about",
        "dir": "",
        "modules": 0
      },
      {
        "key": "vue-3.0::About.vue",
        "name": "About.vue",
        "label": "About.vue",
        "path": "/about",
        "dir": "",
        "modules": 0
      },
      {
        "key": "vue-3.0::flex",
        "name": "flex",
        "label": "flex",
        "path": "/flex",
        "dir": "",
        "modules": 0
      },
      {
        "key": "vue-3.0::flex.vue",
        "name": "flex.vue",
        "label": "flex.vue",
        "path": "/flex",
        "dir": "",
        "modules": 0
      },
      {
        "key": "vue-3.0::Home",
        "name": "Home",
        "label": "Home",
        "path": "/",
        "dir": "",
        "modules": 0
      },
      {
        "key": "vue-3.0::homepage",
        "name": "homepage",
        "label": "homepage",
        "path": "/homepage",
        "dir": "",
        "modules": 0
      },
      {
        "key": "vue-3.0::homepage.vue",
        "name": "homepage.vue",
        "label": "homepage.vue",
        "path": "/homepage",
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
export const VUE30_BY_PATTERN = VUE30_DOMAINS.reduce((acc, d) => {
  const key = d.patternLabel || '通用页面'
  if (!acc[key]) acc[key] = []
  acc[key].push(d)
  return acc
}, {})

/** 查单个业务域（按 key） */
export function VUE30_findDomain(key) {
  return VUE30_DOMAINS.find((d) => d.key === key) || null
}

export default {
  project: VUE30_PROJECT,
  domains: VUE30_DOMAINS,
  byPattern: VUE30_BY_PATTERN,
}
