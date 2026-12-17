/**
 * data/legacy/sample-app-inhouse.js · sample-app-inhouse 存量功能内容层
 * ===============================================================
 * 脱敏重实现自存量项目 sample-app-inhouse（Java）。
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
export const SAMPLEAPPINHOUSE_PROJECT = {
  name: "sample-app-inhouse",
  slug: "sample-app-inhouse",
  stack: ["Java"],
  source: "front-end",
  sourceLabel: "前端项目库",
  description: "APM 移动终端是一个基于 Android WebView 的混合应用，主要用于连接和管理设备。项目采用原生 Android + Web 混合开发模式，实现了灵活的网络切换和设备管理功能。",
  domainCount: 2,
  moduleCount: 4,
}

/** 业务域清单：每个域是一张能筛选、能增删改的表 */
export const SAMPLEAPPINHOUSE_DOMAINS = [
  {
    "key": "sample-app-inhouse::app",
    "label": "app",
    "name": "app",
    "page": null,
    "modules": [
      {
        "name": "build",
        "label": "build",
        "dir": "app/build",
        "type": "功能目录",
        "file": "app/build/intermediates/assets/debug/index.html",
        "lines": 79,
        "fileCount": 4,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0.3,
        "columnCount": 0,
        "fieldCount": 2,
        "profile": {
          "exports": [],
          "imports": [],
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
            "Custom Fetch Demo"
          ],
          "entries": [],
          "libs": [],
          "assets": [],
          "dirFiles": [
            {
              "file": "app/build/intermediates/merged_res/debug/values-v31_values-v31.arsc.flat",
              "lines": 1097
            },
            {
              "file": "app/build/intermediates/merged_res/debug/values-v21_values-v21.arsc.flat",
              "lines": 1058
            },
            {
              "file": "app/build/tmp/compileDebugJavaWithJavac/previous-compilation-data.bin",
              "lines": 627
            },
            {
              "file": "app/build/outputs/logs/manifest-merger-debug-report.txt",
              "lines": 414
            },
            {
              "file": "app/build/intermediates/merged_java_res/debug/base.jar",
              "lines": 325
            },
            {
              "file": "app/build/intermediates/merged_res/debug/values-ar_values-ar.arsc.flat",
              "lines": 325
            },
            {
              "file": "app/build/intermediates/merged_res/debug/values-iw_values-iw.arsc.flat",
              "lines": 325
            },
            {
              "file": "app/build/intermediates/merged_res/debug/values-zh-rCN_values-zh-rCN.arsc.flat",
              "lines": 325
            },
            {
              "file": "app/build/intermediates/merged_res/debug/values-ko_values-ko.arsc.flat",
              "lines": 324
            },
            {
              "file": "app/build/intermediates/merged_res/debug/values-zh-rHK_values-zh-rHK.arsc.flat",
              "lines": 324
            },
            {
              "file": "app/build/intermediates/merged_res/debug/values-zh-rTW_values-zh-rTW.arsc.flat",
              "lines": 323
            },
            {
              "file": "app/build/intermediates/merged_res/debug/values-af_values-af.arsc.flat",
              "lines": 322
            },
            {
              "file": "app/build/intermediates/merged_res/debug/values-fa_values-fa.arsc.flat",
              "lines": 322
            },
            {
              "file": "app/build/intermediates/merged_res/debug/values-hr_values-hr.arsc.flat",
              "lines": 322
            },
            {
              "file": "app/build/intermediates/merged_res/debug/values-sw_values-sw.arsc.flat",
              "lines": 322
            },
            {
              "file": "app/build/intermediates/merged_res/debug/values-ru_values-ru.arsc.flat",
              "lines": 321
            },
            {
              "file": "app/build/intermediates/merged_res/debug/values-sl_values-sl.arsc.flat",
              "lines": 321
            },
            {
              "file": "app/build/intermediates/merged_res/debug/values-et_values-et.arsc.flat",
              "lines": 320
            },
            {
              "file": "app/build/intermediates/merged_res/debug/values-pl_values-pl.arsc.flat",
              "lines": 319
            },
            {
              "file": "app/build/intermediates/merged_res/debug/values-gl_values-gl.arsc.flat",
              "lines": 318
            },
            {
              "file": "app/build/intermediates/merged_res/debug/values-sk_values-sk.arsc.flat",
              "lines": 318
            },
            {
              "file": "app/build/intermediates/merged_res/debug/values-da_values-da.arsc.flat",
              "lines": 317
            },
            {
              "file": "app/build/intermediates/merged_res/debug/values-is_values-is.arsc.flat",
              "lines": 317
            },
            {
              "file": "app/build/intermediates/merged_res/debug/values-az_values-az.arsc.flat",
              "lines": 316
            },
            {
              "file": "app/build/intermediates/merged_res/debug/values-en-rGB_values-en-rGB.arsc.flat",
              "lines": 316
            },
            {
              "file": "app/build/intermediates/merged_res/debug/values-es_values-es.arsc.flat",
              "lines": 316
            },
            {
              "file": "app/build/intermediates/merged_res/debug/values-nb_values-nb.arsc.flat",
              "lines": 316
            },
            {
              "file": "app/build/intermediates/merged_res/debug/values-sv_values-sv.arsc.flat",
              "lines": 316
            },
            {
              "file": "app/build/intermediates/merged_res/debug/values-as_values-as.arsc.flat",
              "lines": 315
            },
            {
              "file": "app/build/intermediates/merged_res/debug/values-bs_values-bs.arsc.flat",
              "lines": 315
            },
            {
              "file": "app/build/intermediates/merged_res/debug/values-b+sr+Latn_values-b+sr+Latn.arsc.flat",
              "lines": 314
            },
            {
              "file": "app/build/intermediates/merged_res/debug/values-be_values-be.arsc.flat",
              "lines": 314
            },
            {
              "file": "app/build/intermediates/merged_res/debug/values-cs_values-cs.arsc.flat",
              "lines": 314
            },
            {
              "file": "app/build/intermediates/merged_res/debug/values-de_values-de.arsc.flat",
              "lines": 314
            },
            {
              "file": "app/build/intermediates/merged_res/debug/values-fi_values-fi.arsc.flat",
              "lines": 314
            },
            {
              "file": "app/build/intermediates/merged_res/debug/values-it_values-it.arsc.flat",
              "lines": 314
            },
            {
              "file": "app/build/intermediates/merged_res/debug/values-ky_values-ky.arsc.flat",
              "lines": 314
            },
            {
              "file": "app/build/intermediates/merged_res/debug/values-pt-rPT_values-pt-rPT.arsc.flat",
              "lines": 314
            },
            {
              "file": "app/build/intermediates/merged_res/debug/values-ro_values-ro.arsc.flat",
              "lines": 314
            },
            {
              "file": "app/build/intermediates/merged_res/debug/values-sq_values-sq.arsc.flat",
              "lines": 314
            }
          ]
        }
      },
      {
        "name": "debug",
        "label": "debug",
        "dir": "app/debug",
        "type": "功能目录",
        "file": "",
        "lines": 0,
        "fileCount": 1,
        "empty": "no-source",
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
          "dirFiles": [
            {
              "file": "app/debug/output-metadata.json",
              "lines": 21
            },
            {
              "file": "app/debug/app-debug.apk",
              "lines": 0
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
        "label": "输入要保存的数据",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "f_1",
        "label": "输入要保存的数据",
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
      "apis": [
        "fetch"
      ],
      "functions": [],
      "classes": [],
      "routes": [],
      "sections": [
        "Custom Fetch Demo"
      ],
      "entries": [],
      "libs": [],
      "assets": []
    },
    "files": [
      {
        "file": "app/build/intermediates/merged_res/debug/values-v31_values-v31.arsc.flat",
        "lines": 1097
      },
      {
        "file": "app/build/intermediates/merged_res/debug/values-v21_values-v21.arsc.flat",
        "lines": 1058
      },
      {
        "file": "app/build/tmp/compileDebugJavaWithJavac/previous-compilation-data.bin",
        "lines": 627
      },
      {
        "file": "app/build/outputs/logs/manifest-merger-debug-report.txt",
        "lines": 414
      },
      {
        "file": "app/build/intermediates/merged_java_res/debug/base.jar",
        "lines": 325
      },
      {
        "file": "app/build/intermediates/merged_res/debug/values-ar_values-ar.arsc.flat",
        "lines": 325
      },
      {
        "file": "app/build/intermediates/merged_res/debug/values-iw_values-iw.arsc.flat",
        "lines": 325
      },
      {
        "file": "app/build/intermediates/merged_res/debug/values-zh-rCN_values-zh-rCN.arsc.flat",
        "lines": 325
      },
      {
        "file": "app/build/intermediates/merged_res/debug/values-ko_values-ko.arsc.flat",
        "lines": 324
      },
      {
        "file": "app/build/intermediates/merged_res/debug/values-zh-rHK_values-zh-rHK.arsc.flat",
        "lines": 324
      },
      {
        "file": "app/build/intermediates/merged_res/debug/values-zh-rTW_values-zh-rTW.arsc.flat",
        "lines": 323
      },
      {
        "file": "app/build/intermediates/merged_res/debug/values-af_values-af.arsc.flat",
        "lines": 322
      },
      {
        "file": "app/build/intermediates/merged_res/debug/values-fa_values-fa.arsc.flat",
        "lines": 322
      },
      {
        "file": "app/build/intermediates/merged_res/debug/values-hr_values-hr.arsc.flat",
        "lines": 322
      },
      {
        "file": "app/build/intermediates/merged_res/debug/values-sw_values-sw.arsc.flat",
        "lines": 322
      },
      {
        "file": "app/build/intermediates/merged_res/debug/values-ru_values-ru.arsc.flat",
        "lines": 321
      },
      {
        "file": "app/build/intermediates/merged_res/debug/values-sl_values-sl.arsc.flat",
        "lines": 321
      },
      {
        "file": "app/build/intermediates/merged_res/debug/values-et_values-et.arsc.flat",
        "lines": 320
      },
      {
        "file": "app/build/intermediates/merged_res/debug/values-pl_values-pl.arsc.flat",
        "lines": 319
      },
      {
        "file": "app/build/intermediates/merged_res/debug/values-gl_values-gl.arsc.flat",
        "lines": 318
      },
      {
        "file": "app/build/intermediates/merged_res/debug/values-sk_values-sk.arsc.flat",
        "lines": 318
      },
      {
        "file": "app/build/intermediates/merged_res/debug/values-da_values-da.arsc.flat",
        "lines": 317
      },
      {
        "file": "app/build/intermediates/merged_res/debug/values-is_values-is.arsc.flat",
        "lines": 317
      },
      {
        "file": "app/build/intermediates/merged_res/debug/values-az_values-az.arsc.flat",
        "lines": 316
      },
      {
        "file": "app/build/intermediates/merged_res/debug/values-en-rGB_values-en-rGB.arsc.flat",
        "lines": 316
      },
      {
        "file": "app/build/intermediates/merged_res/debug/values-es_values-es.arsc.flat",
        "lines": 316
      },
      {
        "file": "app/build/intermediates/merged_res/debug/values-nb_values-nb.arsc.flat",
        "lines": 316
      },
      {
        "file": "app/build/intermediates/merged_res/debug/values-sv_values-sv.arsc.flat",
        "lines": 316
      },
      {
        "file": "app/build/intermediates/merged_res/debug/values-as_values-as.arsc.flat",
        "lines": 315
      },
      {
        "file": "app/build/intermediates/merged_res/debug/values-bs_values-bs.arsc.flat",
        "lines": 315
      },
      {
        "file": "app/build/intermediates/merged_res/debug/values-b+sr+Latn_values-b+sr+Latn.arsc.flat",
        "lines": 314
      },
      {
        "file": "app/build/intermediates/merged_res/debug/values-be_values-be.arsc.flat",
        "lines": 314
      },
      {
        "file": "app/build/intermediates/merged_res/debug/values-cs_values-cs.arsc.flat",
        "lines": 314
      },
      {
        "file": "app/build/intermediates/merged_res/debug/values-de_values-de.arsc.flat",
        "lines": 314
      },
      {
        "file": "app/build/intermediates/merged_res/debug/values-fi_values-fi.arsc.flat",
        "lines": 314
      },
      {
        "file": "app/build/intermediates/merged_res/debug/values-it_values-it.arsc.flat",
        "lines": 314
      },
      {
        "file": "app/build/intermediates/merged_res/debug/values-ky_values-ky.arsc.flat",
        "lines": 314
      },
      {
        "file": "app/build/intermediates/merged_res/debug/values-pt-rPT_values-pt-rPT.arsc.flat",
        "lines": 314
      },
      {
        "file": "app/build/intermediates/merged_res/debug/values-ro_values-ro.arsc.flat",
        "lines": 314
      },
      {
        "file": "app/build/intermediates/merged_res/debug/values-sq_values-sq.arsc.flat",
        "lines": 314
      },
      {
        "file": "app/debug/output-metadata.json",
        "lines": 21
      },
      {
        "file": "app/debug/app-debug.apk",
        "lines": 0
      }
    ],
    "confidence": 0.15
  },
  {
    "key": "sample-app-inhouse::gradle",
    "label": "源码档案",
    "name": "源码档案",
    "page": null,
    "modules": [
      {
        "name": "gradle",
        "label": "gradle",
        "dir": "gradle",
        "type": "子工程",
        "file": "",
        "lines": 0,
        "fileCount": 1,
        "empty": "no-source",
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
          "dirFiles": [
            {
              "file": "gradle/wrapper/gradle-wrapper.jar",
              "lines": 349
            },
            {
              "file": "gradle/libs.versions.toml",
              "lines": 36
            },
            {
              "file": "gradle/wrapper/gradle-wrapper.properties",
              "lines": 5
            }
          ]
        }
      },
      {
        "name": "service",
        "label": "服务层",
        "dir": "app/src/main/java/com/product/webview/service",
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
        "file": "gradle/wrapper/gradle-wrapper.jar",
        "lines": 349
      },
      {
        "file": "gradle/libs.versions.toml",
        "lines": 36
      },
      {
        "file": "gradle/wrapper/gradle-wrapper.properties",
        "lines": 5
      }
    ],
    "confidence": 0,
    "aliases": [
      {
        "key": "sample-app-inhouse::webview",
        "name": "webview",
        "label": "webview",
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
export const SAMPLEAPPINHOUSE_BY_PATTERN = SAMPLEAPPINHOUSE_DOMAINS.reduce((acc, d) => {
  const key = d.patternLabel || '通用页面'
  if (!acc[key]) acc[key] = []
  acc[key].push(d)
  return acc
}, {})

/** 查单个业务域（按 key） */
export function SAMPLEAPPINHOUSE_findDomain(key) {
  return SAMPLEAPPINHOUSE_DOMAINS.find((d) => d.key === key) || null
}

export default {
  project: SAMPLEAPPINHOUSE_PROJECT,
  domains: SAMPLEAPPINHOUSE_DOMAINS,
  byPattern: SAMPLEAPPINHOUSE_BY_PATTERN,
}
