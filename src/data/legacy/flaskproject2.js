/**
 * data/legacy/flaskproject2.js · flaskProject2 存量功能内容层
 * ===============================================================
 * 脱敏重实现自存量项目 flaskProject2（Python）。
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
export const FLASKPROJECT2_PROJECT = {
  name: "flaskProject2",
  slug: "flaskproject2",
  stack: ["Python"],
  source: "front-end",
  sourceLabel: "前端项目库",
  description: "",
  domainCount: 2,
  moduleCount: 2,
}

/** 业务域清单：每个域是一张能筛选、能增删改的表 */
export const FLASKPROJECT2_DOMAINS = [
  {
    "key": "flaskProject2::app.py",
    "label": "app.py",
    "name": "app.py",
    "page": null,
    "modules": [
      {
        "name": "app.py",
        "label": "Flask 应用入口",
        "dir": "app.py",
        "type": "脚本",
        "file": "app.py",
        "lines": 140,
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
            "flask",
            "pymysql"
          ],
          "elements": [],
          "props": [],
          "state": [],
          "apis": [],
          "functions": [
            "home",
            "connect_db",
            "query",
            "get_user_table_data",
            "charts",
            "get_warehouse_data",
            "get_default_warehouse_data"
          ],
          "classes": [],
          "routes": [
            "/",
            "/charts",
            "/get_warehouse_data/<warehouse_code>",
            "/get_default_warehouse_data"
          ],
          "sections": [],
          "entries": [],
          "libs": [],
          "assets": [],
          "dirFiles": []
        }
      }
    ],
    "pattern": "login",
    "patternLabel": "登录注册",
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
        "flask",
        "pymysql"
      ],
      "elements": [],
      "props": [],
      "state": [],
      "apis": [],
      "functions": [
        "home",
        "connect_db",
        "query",
        "get_user_table_data",
        "charts",
        "get_warehouse_data",
        "get_default_warehouse_data"
      ],
      "classes": [],
      "routes": [
        "/",
        "/charts",
        "/get_warehouse_data/<warehouse_code>",
        "/get_default_warehouse_data"
      ],
      "sections": [],
      "entries": [],
      "libs": [],
      "assets": []
    },
    "files": [],
    "confidence": 0
  },
  {
    "key": "flaskProject2::util.py",
    "label": "util.py",
    "name": "util.py",
    "page": null,
    "modules": [
      {
        "name": "util.py",
        "label": "工具函数",
        "dir": "util.py",
        "type": "脚本",
        "file": "util.py",
        "lines": 26,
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
            "app"
          ],
          "elements": [],
          "props": [],
          "state": [],
          "apis": [],
          "functions": [
            "get_database",
            "close_database",
            "query"
          ],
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
    "pattern": "login",
    "patternLabel": "登录注册",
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
        "app"
      ],
      "elements": [],
      "props": [],
      "state": [],
      "apis": [],
      "functions": [
        "get_database",
        "close_database",
        "query"
      ],
      "classes": [],
      "routes": [],
      "sections": [],
      "entries": [],
      "libs": [],
      "assets": []
    },
    "files": [],
    "confidence": 0,
    "archive": true
  }
]

/** 按 UI 形态分组，便于页面分区展示 */
export const FLASKPROJECT2_BY_PATTERN = FLASKPROJECT2_DOMAINS.reduce((acc, d) => {
  const key = d.patternLabel || '通用页面'
  if (!acc[key]) acc[key] = []
  acc[key].push(d)
  return acc
}, {})

/** 查单个业务域（按 key） */
export function FLASKPROJECT2_findDomain(key) {
  return FLASKPROJECT2_DOMAINS.find((d) => d.key === key) || null
}

export default {
  project: FLASKPROJECT2_PROJECT,
  domains: FLASKPROJECT2_DOMAINS,
  byPattern: FLASKPROJECT2_BY_PATTERN,
}
