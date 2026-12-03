/**
 * data/legacy/iot-rcc-dashboard.js · iot-rcc-dashboard 存量功能内容层
 * ===============================================================
 * 脱敏重实现自存量项目 iot-rcc-dashboard（React / Ant Design / ECharts）。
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
export const IOTRCCDASHBOARD_PROJECT = {
  name: "iot-rcc-dashboard",
  slug: "iot-rcc-dashboard",
  stack: ["React","Ant Design","ECharts"],
  source: "front-end",
  sourceLabel: "前端项目库",
  description: "demo",
  domainCount: 1,
  moduleCount: 5,
}

/** 业务域清单：每个域是一张能筛选、能增删改的表 */
export const IOTRCCDASHBOARD_DOMAINS = [
  {
    "key": "iot-rcc-dashboard::src/routes/notfound",
    "label": "源码档案",
    "name": "源码档案",
    "page": null,
    "modules": [
      {
        "name": "content",
        "label": "content",
        "dir": "src/routes/content",
        "type": "功能目录",
        "file": "src/routes/content/mr-scan-distribution/model/index.js",
        "lines": 81,
        "fileCount": 7,
        "empty": "",
        "pattern": "chart",
        "patternLabel": "图表看板",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "default",
            "mr-scan-distribution"
          ],
          "imports": [
            "lodash-es",
            "react",
            "dva-react-hook"
          ],
          "elements": [
            "Draggable",
            "Card",
            "Dynamic"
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
              "file": "src/routes/content/mr-scan-distribution/model/index.js",
              "lines": 81
            },
            {
              "file": "src/routes/content/ct-scan-distribution/model/index.js",
              "lines": 80
            },
            {
              "file": "src/routes/content/dsa-scan-distribution/model/index.js",
              "lines": 80
            },
            {
              "file": "src/routes/content/index.js",
              "lines": 68
            },
            {
              "file": "src/routes/content/ct-last7days-turnon/model/index.js",
              "lines": 62
            },
            {
              "file": "src/routes/content/ct-last7days-shutdown/model/index.js",
              "lines": 61
            },
            {
              "file": "src/routes/content/mr-last7days-shutdown/model/index.js",
              "lines": 61
            },
            {
              "file": "src/routes/content/mr-last7days-turnon/model/index.js",
              "lines": 61
            },
            {
              "file": "src/routes/content/rf-last7days-shutdown/model/index.js",
              "lines": 61
            },
            {
              "file": "src/routes/content/rf-last7days-turnon/model/index.js",
              "lines": 61
            },
            {
              "file": "src/routes/content/mr-free-distribution/model/index.js",
              "lines": 56
            },
            {
              "file": "src/routes/content/ct-last7days-checked/index.js",
              "lines": 54
            },
            {
              "file": "src/routes/content/rf-free-distribution/model/index.js",
              "lines": 53
            },
            {
              "file": "src/routes/content/mr-last7days-checked/index.js",
              "lines": 52
            },
            {
              "file": "src/routes/content/nm-last7days-checked/index.js",
              "lines": 52
            },
            {
              "file": "src/routes/content/rf-last7days-checked/index.js",
              "lines": 52
            },
            {
              "file": "src/routes/content/ct-free-distribution/model/index.js",
              "lines": 46
            },
            {
              "file": "src/routes/content/nm-last7days-last-scantime/model/index.js",
              "lines": 44
            },
            {
              "file": "src/routes/content/dsa-interval-distribution/index.js",
              "lines": 43
            },
            {
              "file": "src/routes/content/nm-last7days-first-scantime/model/index.js",
              "lines": 43
            },
            {
              "file": "src/routes/content/dsa-first-start-time/model/index.js",
              "lines": 39
            },
            {
              "file": "src/routes/content/rf-last7days-shutdown/index.js",
              "lines": 38
            },
            {
              "file": "src/routes/content/rf-last7days-turnon/index.js",
              "lines": 38
            },
            {
              "file": "src/routes/content/rf-last7days-checked/model/index.js",
              "lines": 37
            },
            {
              "file": "src/routes/content/nm-last7days-checked/model/index.js",
              "lines": 35
            },
            {
              "file": "src/routes/content/ct-last7days-checked/model/index.js",
              "lines": 34
            },
            {
              "file": "src/routes/content/ct-last7days-shutdown/index.js",
              "lines": 34
            },
            {
              "file": "src/routes/content/ct-last7days-turnon/index.js",
              "lines": 34
            },
            {
              "file": "src/routes/content/mr-last7days-checked/model/index.js",
              "lines": 34
            },
            {
              "file": "src/routes/content/rf-equipment-dep/index.js",
              "lines": 33
            },
            {
              "file": "src/routes/content/mr-last7days-shutdown/index.js",
              "lines": 32
            },
            {
              "file": "src/routes/content/mr-last7days-turnon/index.js",
              "lines": 32
            },
            {
              "file": "src/routes/content/dsa-interval-distribution/model/index.js",
              "lines": 31
            },
            {
              "file": "src/routes/content/dsa-dap/index.js",
              "lines": 30
            },
            {
              "file": "src/routes/content/dsa-first-start-time/index.js",
              "lines": 30
            },
            {
              "file": "src/routes/content/nm-last7days-first-scantime/index.js",
              "lines": 30
            },
            {
              "file": "src/routes/content/nm-last7days-last-scantime/index.js",
              "lines": 30
            },
            {
              "file": "src/routes/content/rf-equipment-online/index.js",
              "lines": 29
            },
            {
              "file": "src/routes/content/ct-equipment-dep/index.js",
              "lines": 28
            },
            {
              "file": "src/routes/content/rf-free-distribution/index.js",
              "lines": 28
            }
          ]
        }
      },
      {
        "name": "copy.js",
        "label": "copy",
        "dir": "copy.js",
        "type": "单页",
        "file": "copy.js",
        "lines": 4,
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
            "fs-extra"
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
        "name": "header",
        "label": "header",
        "dir": "src/routes/header",
        "type": "功能目录",
        "file": "src/routes/header/time/menu/design/layout/index.js",
        "lines": 419,
        "fileCount": 7,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.3,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "default"
          ],
          "imports": [
            "react",
            "dva-react-hook",
            "antd"
          ],
          "elements": [
            "Modal",
            "Screen",
            "Layout"
          ],
          "props": [],
          "state": [
            "addState",
            "carsoulState",
            "visible",
            "curTime"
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
              "file": "src/routes/header/theme/index.less",
              "lines": 73
            },
            {
              "file": "src/routes/header/period/index.js",
              "lines": 43
            },
            {
              "file": "src/routes/header/time/menu/multiscreens/index.js",
              "lines": 42
            },
            {
              "file": "src/routes/header/time/menu/adjust/index.js",
              "lines": 39
            },
            {
              "file": "src/routes/header/time/menu/design/index.js",
              "lines": 39
            },
            {
              "file": "src/routes/header/time/clock/index.js",
              "lines": 34
            },
            {
              "file": "src/routes/header/time/menu/utils.js",
              "lines": 34
            },
            {
              "file": "src/routes/header/time/index.less",
              "lines": 33
            },
            {
              "file": "src/routes/header/period/index.less",
              "lines": 32
            },
            {
              "file": "src/routes/header/theme/index.js",
              "lines": 32
            },
            {
              "file": "src/routes/header/site/index.js",
              "lines": 27
            },
            {
              "file": "src/routes/header/time/menu/fullscreen/index.js",
              "lines": 27
            },
            {
              "file": "src/routes/header/time/index.js",
              "lines": 20
            },
            {
              "file": "src/routes/header/index.js",
              "lines": 19
            },
            {
              "file": "src/routes/header/index.less",
              "lines": 18
            },
            {
              "file": "src/routes/header/time/menu/index.js",
              "lines": 18
            },
            {
              "file": "src/routes/header/site/index.less",
              "lines": 16
            },
            {
              "file": "src/routes/header/logo/index.js",
              "lines": 13
            },
            {
              "file": "src/routes/header/logo/index.less",
              "lines": 11
            },
            {
              "file": "src/routes/header/time/clock/index.less",
              "lines": 9
            },
            {
              "file": "src/routes/header/time/menu/adjust/index.less",
              "lines": 0
            },
            {
              "file": "src/routes/header/time/menu/design/index.less",
              "lines": 0
            },
            {
              "file": "src/routes/header/time/menu/fullscreen/index.less",
              "lines": 0
            },
            {
              "file": "src/routes/header/time/menu/index.less",
              "lines": 0
            },
            {
              "file": "src/routes/header/time/menu/multiscreens/index.less",
              "lines": 0
            }
          ]
        }
      },
      {
        "name": "notfound",
        "label": "notfound",
        "dir": "src/routes/notfound",
        "type": "功能目录",
        "file": "src/routes/notfound/index.js",
        "lines": 9,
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
              "file": "src/routes/notfound/index.less",
              "lines": 15
            },
            {
              "file": "src/routes/notfound/index.js",
              "lines": 9
            }
          ]
        }
      },
      {
        "name": "home",
        "label": "首页 / 工作台",
        "dir": "src/routes/home",
        "type": "单页组件",
        "file": "src/routes/home.js",
        "lines": 72,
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
            "react",
            "dva-react-hook"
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
        "file": "src/routes/content/mr-scan-distribution/model/index.js",
        "lines": 81
      },
      {
        "file": "src/routes/content/ct-scan-distribution/model/index.js",
        "lines": 80
      },
      {
        "file": "src/routes/content/dsa-scan-distribution/model/index.js",
        "lines": 80
      },
      {
        "file": "src/routes/content/index.js",
        "lines": 68
      },
      {
        "file": "src/routes/content/ct-last7days-turnon/model/index.js",
        "lines": 62
      },
      {
        "file": "src/routes/content/ct-last7days-shutdown/model/index.js",
        "lines": 61
      },
      {
        "file": "src/routes/content/mr-last7days-shutdown/model/index.js",
        "lines": 61
      },
      {
        "file": "src/routes/content/mr-last7days-turnon/model/index.js",
        "lines": 61
      },
      {
        "file": "src/routes/content/rf-last7days-shutdown/model/index.js",
        "lines": 61
      },
      {
        "file": "src/routes/content/rf-last7days-turnon/model/index.js",
        "lines": 61
      },
      {
        "file": "src/routes/content/mr-free-distribution/model/index.js",
        "lines": 56
      },
      {
        "file": "src/routes/content/ct-last7days-checked/index.js",
        "lines": 54
      },
      {
        "file": "src/routes/content/rf-free-distribution/model/index.js",
        "lines": 53
      },
      {
        "file": "src/routes/content/mr-last7days-checked/index.js",
        "lines": 52
      },
      {
        "file": "src/routes/content/nm-last7days-checked/index.js",
        "lines": 52
      },
      {
        "file": "src/routes/content/rf-last7days-checked/index.js",
        "lines": 52
      },
      {
        "file": "src/routes/content/ct-free-distribution/model/index.js",
        "lines": 46
      },
      {
        "file": "src/routes/content/nm-last7days-last-scantime/model/index.js",
        "lines": 44
      },
      {
        "file": "src/routes/content/dsa-interval-distribution/index.js",
        "lines": 43
      },
      {
        "file": "src/routes/content/nm-last7days-first-scantime/model/index.js",
        "lines": 43
      },
      {
        "file": "src/routes/content/dsa-first-start-time/model/index.js",
        "lines": 39
      },
      {
        "file": "src/routes/content/rf-last7days-shutdown/index.js",
        "lines": 38
      },
      {
        "file": "src/routes/content/rf-last7days-turnon/index.js",
        "lines": 38
      },
      {
        "file": "src/routes/content/rf-last7days-checked/model/index.js",
        "lines": 37
      },
      {
        "file": "src/routes/content/nm-last7days-checked/model/index.js",
        "lines": 35
      },
      {
        "file": "src/routes/content/ct-last7days-checked/model/index.js",
        "lines": 34
      },
      {
        "file": "src/routes/content/ct-last7days-shutdown/index.js",
        "lines": 34
      },
      {
        "file": "src/routes/content/ct-last7days-turnon/index.js",
        "lines": 34
      },
      {
        "file": "src/routes/content/mr-last7days-checked/model/index.js",
        "lines": 34
      },
      {
        "file": "src/routes/content/rf-equipment-dep/index.js",
        "lines": 33
      },
      {
        "file": "src/routes/content/mr-last7days-shutdown/index.js",
        "lines": 32
      },
      {
        "file": "src/routes/content/mr-last7days-turnon/index.js",
        "lines": 32
      },
      {
        "file": "src/routes/content/dsa-interval-distribution/model/index.js",
        "lines": 31
      },
      {
        "file": "src/routes/content/dsa-dap/index.js",
        "lines": 30
      },
      {
        "file": "src/routes/content/dsa-first-start-time/index.js",
        "lines": 30
      },
      {
        "file": "src/routes/content/nm-last7days-first-scantime/index.js",
        "lines": 30
      },
      {
        "file": "src/routes/content/nm-last7days-last-scantime/index.js",
        "lines": 30
      },
      {
        "file": "src/routes/content/rf-equipment-online/index.js",
        "lines": 29
      },
      {
        "file": "src/routes/content/ct-equipment-dep/index.js",
        "lines": 28
      },
      {
        "file": "src/routes/content/rf-free-distribution/index.js",
        "lines": 28
      },
      {
        "file": "src/routes/header/theme/index.less",
        "lines": 73
      },
      {
        "file": "src/routes/header/period/index.js",
        "lines": 43
      },
      {
        "file": "src/routes/header/time/menu/multiscreens/index.js",
        "lines": 42
      },
      {
        "file": "src/routes/header/time/menu/adjust/index.js",
        "lines": 39
      },
      {
        "file": "src/routes/header/time/menu/design/index.js",
        "lines": 39
      },
      {
        "file": "src/routes/header/time/clock/index.js",
        "lines": 34
      },
      {
        "file": "src/routes/header/time/menu/utils.js",
        "lines": 34
      },
      {
        "file": "src/routes/header/time/index.less",
        "lines": 33
      },
      {
        "file": "src/routes/header/period/index.less",
        "lines": 32
      },
      {
        "file": "src/routes/header/theme/index.js",
        "lines": 32
      },
      {
        "file": "src/routes/header/site/index.js",
        "lines": 27
      },
      {
        "file": "src/routes/header/time/menu/fullscreen/index.js",
        "lines": 27
      },
      {
        "file": "src/routes/header/time/index.js",
        "lines": 20
      },
      {
        "file": "src/routes/header/index.js",
        "lines": 19
      },
      {
        "file": "src/routes/header/index.less",
        "lines": 18
      },
      {
        "file": "src/routes/header/time/menu/index.js",
        "lines": 18
      },
      {
        "file": "src/routes/header/site/index.less",
        "lines": 16
      },
      {
        "file": "src/routes/header/logo/index.js",
        "lines": 13
      },
      {
        "file": "src/routes/header/logo/index.less",
        "lines": 11
      },
      {
        "file": "src/routes/header/time/clock/index.less",
        "lines": 9
      }
    ],
    "confidence": 0,
    "aliases": [
      {
        "key": "iot-rcc-dashboard::copy.js",
        "name": "copy.js",
        "label": "copy.js",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "iot-rcc-dashboard::src/routes/header",
        "name": "src/routes/header",
        "label": "header",
        "path": "/header",
        "dir": "src/routes/header",
        "modules": 1
      },
      {
        "key": "iot-rcc-dashboard::src/routes/notfound",
        "name": "src/routes/notfound",
        "label": "notfound",
        "path": "/notfound",
        "dir": "src/routes/notfound",
        "modules": 1
      },
      {
        "key": "iot-rcc-dashboard::routes",
        "name": "routes",
        "label": "routes",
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
export const IOTRCCDASHBOARD_BY_PATTERN = IOTRCCDASHBOARD_DOMAINS.reduce((acc, d) => {
  const key = d.patternLabel || '通用页面'
  if (!acc[key]) acc[key] = []
  acc[key].push(d)
  return acc
}, {})

/** 查单个业务域（按 key） */
export function IOTRCCDASHBOARD_findDomain(key) {
  return IOTRCCDASHBOARD_DOMAINS.find((d) => d.key === key) || null
}

export default {
  project: IOTRCCDASHBOARD_PROJECT,
  domains: IOTRCCDASHBOARD_DOMAINS,
  byPattern: IOTRCCDASHBOARD_BY_PATTERN,
}
