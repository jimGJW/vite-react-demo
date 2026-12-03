/**
 * data/legacy/spec.js · SPEC 存量功能内容层
 * ===============================================================
 * 脱敏重实现自存量项目 SPEC（JavaScript）。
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
export const SPEC_PROJECT = {
  name: "SPEC",
  slug: "spec",
  stack: ["JavaScript"],
  source: "front-end",
  sourceLabel: "前端项目库",
  description: "",
  domainCount: 2,
  moduleCount: 3,
}

/** 业务域清单：每个域是一张能筛选、能增删改的表 */
export const SPEC_DOMAINS = [
  {
    "key": "SPEC::my-first-speckit",
    "label": "my-first-speckit",
    "name": "my-first-speckit",
    "page": null,
    "modules": [
      {
        "name": "my-first-speckit",
        "label": "测试（子工程）",
        "dir": "my-first-speckit",
        "type": "子工程",
        "file": "my-first-speckit/index.html",
        "lines": 51,
        "fileCount": 3,
        "empty": "",
        "pattern": "form-editor",
        "patternLabel": "表单编辑",
        "confidence": 0.3,
        "columnCount": 0,
        "fieldCount": 2,
        "profile": {
          "exports": [
            "add"
          ],
          "imports": [
            "node:test",
            "node:assert"
          ],
          "elements": [],
          "props": [],
          "state": [],
          "apis": [],
          "functions": [],
          "classes": [],
          "routes": [],
          "sections": [
            "简易加法工具"
          ],
          "entries": [],
          "libs": [],
          "assets": [],
          "dirFiles": [
            {
              "file": "my-first-speckit/index.html",
              "lines": 51
            },
            {
              "file": "my-first-speckit/add.test.js",
              "lines": 20
            },
            {
              "file": "my-first-speckit/package.json",
              "lines": 9
            },
            {
              "file": "my-first-speckit/add.js",
              "lines": 8
            },
            {
              "file": "my-first-speckit/demo.spec.md",
              "lines": 8
            }
          ]
        }
      },
      {
        "name": "my-first-speckit",
        "label": "测试（规格）",
        "dir": "my-first-speckit",
        "type": "规格",
        "file": "my-first-speckit/index.html",
        "lines": 51,
        "fileCount": 3,
        "empty": "",
        "pattern": "form-editor",
        "patternLabel": "表单编辑",
        "confidence": 0.3,
        "columnCount": 0,
        "fieldCount": 2,
        "profile": {
          "exports": [
            "add"
          ],
          "imports": [
            "node:test",
            "node:assert"
          ],
          "elements": [],
          "props": [],
          "state": [],
          "apis": [],
          "functions": [],
          "classes": [],
          "routes": [],
          "sections": [
            "简易加法工具"
          ],
          "entries": [],
          "libs": [],
          "assets": [],
          "dirFiles": [
            {
              "file": "my-first-speckit/index.html",
              "lines": 51
            },
            {
              "file": "my-first-speckit/add.test.js",
              "lines": 20
            },
            {
              "file": "my-first-speckit/package.json",
              "lines": 9
            },
            {
              "file": "my-first-speckit/add.js",
              "lines": 8
            },
            {
              "file": "my-first-speckit/demo.spec.md",
              "lines": 8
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
        "label": "数字 a",
        "type": "input"
      },
      {
        "key": "f_2",
        "label": "数字 b",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "f_1",
        "label": "数字 a",
        "type": "input"
      },
      {
        "key": "f_2",
        "label": "数字 b",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [],
    "profile": {
      "exports": [
        "add"
      ],
      "imports": [
        "node:test",
        "node:assert"
      ],
      "elements": [],
      "props": [],
      "state": [],
      "apis": [],
      "functions": [],
      "classes": [],
      "routes": [],
      "sections": [
        "简易加法工具"
      ],
      "entries": [],
      "libs": [],
      "assets": []
    },
    "files": [
      {
        "file": "my-first-speckit/index.html",
        "lines": 51
      },
      {
        "file": "my-first-speckit/add.test.js",
        "lines": 20
      },
      {
        "file": "my-first-speckit/package.json",
        "lines": 9
      },
      {
        "file": "my-first-speckit/add.js",
        "lines": 8
      },
      {
        "file": "my-first-speckit/demo.spec.md",
        "lines": 8
      }
    ],
    "confidence": 0.3
  },
  {
    "key": "SPEC::2048",
    "label": "2048",
    "name": "2048",
    "page": null,
    "modules": [
      {
        "name": "2048",
        "label": "2048",
        "dir": "2048",
        "type": "子工程",
        "file": "2048/index.html",
        "lines": 358,
        "fileCount": 4,
        "empty": "",
        "pattern": "settings",
        "patternLabel": "设置配置",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "assert",
            "http"
          ],
          "elements": [],
          "props": [],
          "state": [],
          "apis": [
            "fetch"
          ],
          "functions": [],
          "classes": [],
          "routes": [],
          "sections": [
            "2048 · Speckit Edition"
          ],
          "entries": [],
          "libs": [],
          "assets": [
            "manifest.json",
            "apple-touch-icon.png"
          ],
          "dirFiles": [
            {
              "file": "2048/game.test.js",
              "lines": 438
            },
            {
              "file": "2048/index.html",
              "lines": 358
            },
            {
              "file": "2048/backend.js",
              "lines": 345
            },
            {
              "file": "2048/DEVELOPMENT.md",
              "lines": 193
            },
            {
              "file": "2048/2048.spec.md",
              "lines": 149
            },
            {
              "file": "2048/icon-192.png",
              "lines": 98
            },
            {
              "file": "2048/apple-touch-icon.png",
              "lines": 95
            },
            {
              "file": "2048/sw.js",
              "lines": 64
            },
            {
              "file": "2048/manifest.json",
              "lines": 25
            },
            {
              "file": "2048/icon-512.png",
              "lines": 0
            },
            {
              "file": "2048/vibe_images/icon-512_1784102966.png",
              "lines": 0
            }
          ]
        }
      }
    ],
    "pattern": "settings",
    "patternLabel": "设置配置",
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
        "assert",
        "http"
      ],
      "elements": [],
      "props": [],
      "state": [],
      "apis": [
        "fetch"
      ],
      "functions": [],
      "classes": [],
      "routes": [],
      "sections": [
        "2048 · Speckit Edition"
      ],
      "entries": [],
      "libs": [],
      "assets": [
        "manifest.json",
        "apple-touch-icon.png"
      ]
    },
    "files": [
      {
        "file": "2048/game.test.js",
        "lines": 438
      },
      {
        "file": "2048/index.html",
        "lines": 358
      },
      {
        "file": "2048/backend.js",
        "lines": 345
      },
      {
        "file": "2048/DEVELOPMENT.md",
        "lines": 193
      },
      {
        "file": "2048/2048.spec.md",
        "lines": 149
      },
      {
        "file": "2048/icon-192.png",
        "lines": 98
      },
      {
        "file": "2048/apple-touch-icon.png",
        "lines": 95
      },
      {
        "file": "2048/sw.js",
        "lines": 64
      },
      {
        "file": "2048/manifest.json",
        "lines": 25
      },
      {
        "file": "2048/icon-512.png",
        "lines": 0
      },
      {
        "file": "2048/vibe_images/icon-512_1784102966.png",
        "lines": 0
      }
    ],
    "confidence": 0,
    "archive": true
  }
]

/** 按 UI 形态分组，便于页面分区展示 */
export const SPEC_BY_PATTERN = SPEC_DOMAINS.reduce((acc, d) => {
  const key = d.patternLabel || '通用页面'
  if (!acc[key]) acc[key] = []
  acc[key].push(d)
  return acc
}, {})

/** 查单个业务域（按 key） */
export function SPEC_findDomain(key) {
  return SPEC_DOMAINS.find((d) => d.key === key) || null
}

export default {
  project: SPEC_PROJECT,
  domains: SPEC_DOMAINS,
  byPattern: SPEC_BY_PATTERN,
}
