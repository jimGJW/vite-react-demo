/**
 * data/legacy/sample-flutter-mobile.js · sample-flutter-mobile 存量功能内容层
 * ===============================================================
 * 脱敏重实现自存量项目 sample-flutter-mobile（Flutter）。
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
export const SAMPLEFLUTTERMOBILE_PROJECT = {
  name: "sample-flutter-mobile",
  slug: "sample-flutter-mobile",
  stack: ["Flutter"],
  source: "front-end",
  sourceLabel: "前端项目库",
  description: "A new Flutter project for APM",
  domainCount: 1,
  moduleCount: 6,
}

/** 业务域清单：每个域是一张能筛选、能增删改的表 */
export const SAMPLEFLUTTERMOBILE_DOMAINS = [
  {
    "key": "sample-flutter-mobile::lib",
    "label": "lib",
    "name": "lib",
    "page": null,
    "modules": [
      {
        "name": "flash",
        "label": "flash",
        "dir": "lib/flash",
        "type": "功能目录",
        "file": "lib/flash/index.dart",
        "lines": 73,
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
            "package:flash",
            "package:flutter"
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
              "file": "lib/flash/index.dart",
              "lines": 73
            }
          ]
        }
      },
      {
        "name": "generated",
        "label": "generated",
        "dir": "lib/generated",
        "type": "功能目录",
        "file": "lib/generated/l10n.dart",
        "lines": 248,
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
            "package:flutter",
            "package:intl",
            "intl",
            "dart:async",
            "messages_en.dart",
            "messages_zh_CN.dart"
          ],
          "elements": [
            "String"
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
              "file": "lib/generated/l10n.dart",
              "lines": 248
            },
            {
              "file": "lib/generated/intl/messages_all.dart",
              "lines": 68
            },
            {
              "file": "lib/generated/intl/messages_en.dart",
              "lines": 50
            },
            {
              "file": "lib/generated/intl/messages_zh_CN.dart",
              "lines": 50
            }
          ]
        }
      },
      {
        "name": "localStorage",
        "label": "localStorage",
        "dir": "lib/localStorage",
        "type": "功能目录",
        "file": "lib/localStorage/storage.dart",
        "lines": 61,
        "fileCount": 2,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "dart:ui",
            "package:hc_apm_flutter_mobile",
            "package:intl",
            "package:shared_preferences",
            "package:flutter_sound"
          ],
          "elements": [
            "String"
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
              "file": "lib/localStorage/storage.dart",
              "lines": 61
            },
            {
              "file": "lib/localStorage/temp_global.dart",
              "lines": 7
            }
          ]
        }
      },
      {
        "name": "page",
        "label": "page",
        "dir": "lib/page",
        "type": "功能目录",
        "file": "lib/page/apmview/circleMenu/index.dart",
        "lines": 263,
        "fileCount": 7,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "dart:convert",
            "package:barcode_scan",
            "package:circular_menu",
            "package:flutter",
            "package:flutter_inappwebview",
            "package:flutter_sound",
            "package:hc_apm_flutter_mobile",
            "package:intl",
            "package:provider",
            "channel",
            "circleMenu",
            "js",
            "loadding",
            "dart:async",
            "dart:io",
            "package:dio",
            "overlay.dart",
            "dart:ui",
            "package:file",
            "package:path_provider",
            "package:http_parser",
            "package:permission_handler"
          ],
          "elements": [
            "String",
            "APMView",
            "JPushWrapped",
            "Widget",
            "ServerPicker",
            "EdgeInsetsGeometry"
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
              "file": "lib/page/apmview/circleMenu/index.dart",
              "lines": 263
            },
            {
              "file": "lib/page/apmview/index.dart",
              "lines": 239
            },
            {
              "file": "lib/page/apmview/channel/recordChannel.dart",
              "lines": 216
            },
            {
              "file": "lib/page/apmview/message/dialog.dart",
              "lines": 152
            },
            {
              "file": "lib/page/serverpick/index.dart",
              "lines": 149
            },
            {
              "file": "lib/page/apmview/channel/imageChannel.dart",
              "lines": 94
            },
            {
              "file": "lib/page/apmview/channel/qrChannel.dart",
              "lines": 73
            },
            {
              "file": "lib/page/apmview/js/gfc_audio.dart",
              "lines": 72
            },
            {
              "file": "lib/page/apmview/loadding/index.dart",
              "lines": 65
            },
            {
              "file": "lib/page/apmview/channel/apmChannel.dart",
              "lines": 63
            },
            {
              "file": "lib/page/apmview/js/gfc_image.dart",
              "lines": 50
            },
            {
              "file": "lib/page/apmview/js/gfc_qr.dart",
              "lines": 35
            },
            {
              "file": "lib/page/serverpick/overlay.dart",
              "lines": 35
            },
            {
              "file": "lib/page/apmview/channel/messageChannel.dart",
              "lines": 22
            },
            {
              "file": "lib/page/apmview/js/gfc_urlChanged.dart",
              "lines": 22
            },
            {
              "file": "lib/page/apmview/js/gfc_apm.dart",
              "lines": 20
            },
            {
              "file": "lib/page/apmview/loadding/lightloading.dart",
              "lines": 17
            },
            {
              "file": "lib/page/notfound/index.dart",
              "lines": 15
            },
            {
              "file": "lib/page/apmview/js/gfc_message.dart",
              "lines": 12
            }
          ]
        }
      },
      {
        "name": "provider",
        "label": "provider",
        "dir": "lib/provider",
        "type": "功能目录",
        "file": "lib/provider/jpush_model.dart",
        "lines": 148,
        "fileCount": 2,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "dart:convert",
            "dart:io",
            "package:flutter",
            "package:hc_apm_flutter_mobile",
            "package:intl"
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
              "file": "lib/provider/jpush_model.dart",
              "lines": 148
            },
            {
              "file": "lib/provider/login_model.dart",
              "lines": 15
            }
          ]
        }
      },
      {
        "name": "route",
        "label": "route",
        "dir": "lib/route",
        "type": "功能目录",
        "file": "lib/route/route.dart",
        "lines": 25,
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
            "package:flutter",
            "package:hc_apm_flutter_mobile"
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
              "file": "lib/route/route.dart",
              "lines": 25
            }
          ]
        }
      }
    ],
    "pattern": "unknown",
    "patternLabel": "通用页面",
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
        "package:flash",
        "package:flutter",
        "package:intl",
        "intl",
        "dart:async",
        "messages_en.dart",
        "messages_zh_CN.dart",
        "dart:ui",
        "package:hc_apm_flutter_mobile",
        "package:shared_preferences",
        "package:flutter_sound",
        "dart:convert",
        "package:barcode_scan",
        "package:circular_menu",
        "package:flutter_inappwebview",
        "package:provider",
        "channel",
        "circleMenu",
        "js",
        "loadding",
        "dart:io",
        "package:dio",
        "overlay.dart",
        "package:file"
      ],
      "elements": [
        "String",
        "APMView",
        "JPushWrapped",
        "Widget",
        "ServerPicker",
        "EdgeInsetsGeometry"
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
        "file": "lib/flash/index.dart",
        "lines": 73
      },
      {
        "file": "lib/generated/l10n.dart",
        "lines": 248
      },
      {
        "file": "lib/generated/intl/messages_all.dart",
        "lines": 68
      },
      {
        "file": "lib/generated/intl/messages_en.dart",
        "lines": 50
      },
      {
        "file": "lib/generated/intl/messages_zh_CN.dart",
        "lines": 50
      },
      {
        "file": "lib/localStorage/storage.dart",
        "lines": 61
      },
      {
        "file": "lib/localStorage/temp_global.dart",
        "lines": 7
      },
      {
        "file": "lib/page/apmview/circleMenu/index.dart",
        "lines": 263
      },
      {
        "file": "lib/page/apmview/index.dart",
        "lines": 239
      },
      {
        "file": "lib/page/apmview/channel/recordChannel.dart",
        "lines": 216
      },
      {
        "file": "lib/page/apmview/message/dialog.dart",
        "lines": 152
      },
      {
        "file": "lib/page/serverpick/index.dart",
        "lines": 149
      },
      {
        "file": "lib/page/apmview/channel/imageChannel.dart",
        "lines": 94
      },
      {
        "file": "lib/page/apmview/channel/qrChannel.dart",
        "lines": 73
      },
      {
        "file": "lib/page/apmview/js/gfc_audio.dart",
        "lines": 72
      },
      {
        "file": "lib/page/apmview/loadding/index.dart",
        "lines": 65
      },
      {
        "file": "lib/page/apmview/channel/apmChannel.dart",
        "lines": 63
      },
      {
        "file": "lib/page/apmview/js/gfc_image.dart",
        "lines": 50
      },
      {
        "file": "lib/page/apmview/js/gfc_qr.dart",
        "lines": 35
      },
      {
        "file": "lib/page/serverpick/overlay.dart",
        "lines": 35
      },
      {
        "file": "lib/page/apmview/channel/messageChannel.dart",
        "lines": 22
      },
      {
        "file": "lib/page/apmview/js/gfc_urlChanged.dart",
        "lines": 22
      },
      {
        "file": "lib/page/apmview/js/gfc_apm.dart",
        "lines": 20
      },
      {
        "file": "lib/page/apmview/loadding/lightloading.dart",
        "lines": 17
      },
      {
        "file": "lib/page/notfound/index.dart",
        "lines": 15
      },
      {
        "file": "lib/page/apmview/js/gfc_message.dart",
        "lines": 12
      },
      {
        "file": "lib/provider/jpush_model.dart",
        "lines": 148
      },
      {
        "file": "lib/provider/login_model.dart",
        "lines": 15
      },
      {
        "file": "lib/route/route.dart",
        "lines": 25
      }
    ],
    "confidence": 0,
    "archive": true
  }
]

/** 按 UI 形态分组，便于页面分区展示 */
export const SAMPLEFLUTTERMOBILE_BY_PATTERN = SAMPLEFLUTTERMOBILE_DOMAINS.reduce((acc, d) => {
  const key = d.patternLabel || '通用页面'
  if (!acc[key]) acc[key] = []
  acc[key].push(d)
  return acc
}, {})

/** 查单个业务域（按 key） */
export function SAMPLEFLUTTERMOBILE_findDomain(key) {
  return SAMPLEFLUTTERMOBILE_DOMAINS.find((d) => d.key === key) || null
}

export default {
  project: SAMPLEFLUTTERMOBILE_PROJECT,
  domains: SAMPLEFLUTTERMOBILE_DOMAINS,
  byPattern: SAMPLEFLUTTERMOBILE_BY_PATTERN,
}
