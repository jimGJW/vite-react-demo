/**
 * data/legacy/sample-wechat-menu.js · sample-wechat-menu 存量功能内容层
 * ===============================================================
 * 脱敏重实现自存量项目 sample-wechat-menu（JavaScript）。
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
export const SAMPLEWECHATMENU_PROJECT = {
  name: "sample-wechat-menu",
  slug: "sample-wechat-menu",
  stack: ["JavaScript"],
  source: "front-end",
  sourceLabel: "前端项目库",
  description: "将创建微信公众号菜单的程序从sample-mobile移出来",
  domainCount: 1,
  moduleCount: 3,
}

/** 业务域清单：每个域是一张能筛选、能增删改的表 */
export const SAMPLEWECHATMENU_DOMAINS = [
  {
    "key": "sample-wechat-menu::menu.config.js",
    "label": "源码档案",
    "name": "源码档案",
    "page": null,
    "modules": [
      {
        "name": "index.js",
        "label": "首页 / 工作台",
        "dir": "index.js",
        "type": "单页",
        "file": "index.js",
        "lines": 149,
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
            "superagent",
            "fs"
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
        "name": "menu.config.js",
        "label": "配置中心",
        "dir": "menu.config.js",
        "type": "单页",
        "file": "menu.config.js",
        "lines": 282,
        "fileCount": 1,
        "empty": "",
        "pattern": "dashboard",
        "patternLabel": "仪表盘",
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
        "name": "qy.js",
        "label": "qy",
        "dir": "qy.js",
        "type": "单页",
        "file": "qy.js",
        "lines": 136,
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
            "superagent",
            "fs"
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
        "key": "sample-wechat-menu::menu.config.js",
        "name": "menu.config.js",
        "label": "menu.config.js",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "sample-wechat-menu::qy.js",
        "name": "qy.js",
        "label": "qy.js",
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
export const SAMPLEWECHATMENU_BY_PATTERN = SAMPLEWECHATMENU_DOMAINS.reduce((acc, d) => {
  const key = d.patternLabel || '通用页面'
  if (!acc[key]) acc[key] = []
  acc[key].push(d)
  return acc
}, {})

/** 查单个业务域（按 key） */
export function SAMPLEWECHATMENU_findDomain(key) {
  return SAMPLEWECHATMENU_DOMAINS.find((d) => d.key === key) || null
}

export default {
  project: SAMPLEWECHATMENU_PROJECT,
  domains: SAMPLEWECHATMENU_DOMAINS,
  byPattern: SAMPLEWECHATMENU_BY_PATTERN,
}
