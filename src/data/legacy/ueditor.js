/**
 * data/legacy/ueditor.js · ueditor 存量功能内容层
 * ===============================================================
 * 脱敏重实现自存量项目 ueditor（PHP）。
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
export const UEDITOR_PROJECT = {
  name: "ueditor",
  slug: "ueditor",
  stack: ["PHP"],
  source: "front-end",
  sourceLabel: "前端项目库",
  description: "",
  domainCount: 1,
  moduleCount: 1,
}

/** 业务域清单：每个域是一张能筛选、能增删改的表 */
export const UEDITOR_DOMAINS = [
  {
    "key": "ueditor::dist",
    "label": "dist",
    "name": "dist",
    "page": null,
    "modules": [
      {
        "name": "utf8-php",
        "label": "utf8 php",
        "dir": "dist/utf8-php",
        "type": "功能目录",
        "file": "dist/utf8-php/index.html",
        "lines": 175,
        "fileCount": 7,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.85,
        "columnCount": 3,
        "fieldCount": 6,
        "profile": {
          "exports": [],
          "imports": [],
          "elements": [],
          "props": [
            "style",
            "size"
          ],
          "state": [],
          "apis": [],
          "functions": [],
          "classes": [],
          "routes": [],
          "sections": [
            "完整demo"
          ],
          "entries": [],
          "libs": [],
          "assets": [
            "ueditor.config.js",
            "ueditor.all.min.js",
            "lang/zh-cn/zh-cn.js",
            "../internal.js",
            "edittable.css",
            "edittable.js"
          ],
          "dirFiles": [
            {
              "file": "dist/utf8-php/third-party/video-js/video.dev.js",
              "lines": 7109
            },
            {
              "file": "dist/utf8-php/third-party/SyntaxHighlighter/shCore.js",
              "lines": 3656
            },
            {
              "file": "dist/utf8-php/third-party/codemirror/codemirror.js",
              "lines": 3582
            },
            {
              "file": "dist/utf8-php/third-party/highcharts/modules/canvas-tools.src.js",
              "lines": 3114
            },
            {
              "file": "dist/utf8-php/third-party/highcharts/highcharts-more.src.js",
              "lines": 2431
            },
            {
              "file": "dist/utf8-php/themes/default/css/ueditor.css",
              "lines": 1823
            },
            {
              "file": "dist/utf8-php/dialogs/tangram.js",
              "lines": 1496
            },
            {
              "file": "dist/utf8-php/third-party/swfupload/swfupload.js",
              "lines": 1133
            },
            {
              "file": "dist/utf8-php/ueditor.parse.js",
              "lines": 1015
            },
            {
              "file": "dist/utf8-php/third-party/highcharts/modules/map.src.js",
              "lines": 1003
            },
            {
              "file": "dist/utf8-php/third-party/video-js/video-js.css",
              "lines": 767
            },
            {
              "file": "dist/utf8-php/dialogs/image/image.js",
              "lines": 714
            },
            {
              "file": "dist/utf8-php/third-party/highcharts/modules/exporting.src.js",
              "lines": 710
            },
            {
              "file": "dist/utf8-php/third-party/swfupload/swfupload.swf",
              "lines": 689
            },
            {
              "file": "dist/utf8-php/dialogs/scrawl/scrawl.js",
              "lines": 656
            },
            {
              "file": "dist/utf8-php/lang/en/en.js",
              "lines": 638
            },
            {
              "file": "dist/utf8-php/lang/zh-cn/zh-cn.js",
              "lines": 605
            },
            {
              "file": "dist/utf8-php/third-party/highcharts/adapters/standalone-framework.src.js",
              "lines": 584
            },
            {
              "file": "dist/utf8-php/third-party/highcharts/modules/data.src.js",
              "lines": 583
            },
            {
              "file": "dist/utf8-php/dialogs/charts/charts.js",
              "lines": 519
            },
            {
              "file": "dist/utf8-php/dialogs/video/video.js",
              "lines": 471
            },
            {
              "file": "dist/utf8-php/ueditor.config.js",
              "lines": 453
            },
            {
              "file": "dist/utf8-php/third-party/highcharts/modules/drilldown.src.js",
              "lines": 448
            },
            {
              "file": "dist/utf8-php/third-party/highcharts/modules/annotations.src.js",
              "lines": 402
            },
            {
              "file": "dist/utf8-php/dialogs/emotion/images/wface.gif",
              "lines": 376
            },
            {
              "file": "dist/utf8-php/third-party/swfupload/swfupload.speed.js",
              "lines": 346
            },
            {
              "file": "dist/utf8-php/third-party/highcharts/adapters/prototype-adapter.src.js",
              "lines": 317
            },
            {
              "file": "dist/utf8-php/lang/en/images/music.png",
              "lines": 314
            },
            {
              "file": "dist/utf8-php/third-party/highcharts/adapters/mootools-adapter.src.js",
              "lines": 314
            },
            {
              "file": "dist/utf8-php/third-party/highcharts/modules/funnel.src.js",
              "lines": 290
            },
            {
              "file": "dist/utf8-php/third-party/highcharts/highcharts.js",
              "lines": 284
            },
            {
              "file": "dist/utf8-php/dialogs/wordimage/imageUploader.swf",
              "lines": 273
            },
            {
              "file": "dist/utf8-php/dialogs/image/image.html",
              "lines": 261
            },
            {
              "file": "dist/utf8-php/dialogs/image/imageUploader.swf",
              "lines": 261
            },
            {
              "file": "dist/utf8-php/third-party/highcharts/themes/gray.js",
              "lines": 258
            },
            {
              "file": "dist/utf8-php/third-party/highcharts/themes/dark-green.js",
              "lines": 256
            },
            {
              "file": "dist/utf8-php/third-party/highcharts/themes/dark-blue.js",
              "lines": 255
            },
            {
              "file": "dist/utf8-php/dialogs/background/background.js",
              "lines": 251
            },
            {
              "file": "dist/utf8-php/php/Uploader.class.php",
              "lines": 249
            },
            {
              "file": "dist/utf8-php/dialogs/emotion/images/yface.gif",
              "lines": 243
            }
          ]
        }
      }
    ],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "col_1",
        "label": "\" + lang.titleName + \""
      },
      {
        "key": "col_2",
        "label": "\" + lang.titleName + \""
      },
      {
        "key": "col_3",
        "label": "\" + lang.titleName + \""
      }
    ],
    "fields": [
      {
        "key": "f_1",
        "label": "Title center",
        "type": "input"
      },
      {
        "key": "f_3",
        "label": "Title left",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "f_1",
        "label": "Title center",
        "type": "input"
      },
      {
        "key": "f_3",
        "label": "Title left",
        "type": "input"
      }
    ],
    "actions": [
      {
        "label": "获得整个html的内容"
      },
      {
        "label": "获得内容"
      },
      {
        "label": "写入内容"
      },
      {
        "label": "追加内容"
      },
      {
        "label": "获得纯文本"
      }
    ],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "ueditor::dist/utf8-php#0",
        "col_1": "示例用户 A",
        "col_2": "示例用户 B",
        "col_3": "示例用户 C"
      },
      {
        "__id": "ueditor::dist/utf8-php#1",
        "col_1": "示例用户 B",
        "col_2": "示例用户 B",
        "col_3": "示例用户 A"
      },
      {
        "__id": "ueditor::dist/utf8-php#2",
        "col_1": "示例用户 A",
        "col_2": "示例用户 A",
        "col_3": "示例用户 B"
      },
      {
        "__id": "ueditor::dist/utf8-php#3",
        "col_1": "示例用户 A",
        "col_2": "示例用户 C",
        "col_3": "示例用户 B"
      },
      {
        "__id": "ueditor::dist/utf8-php#4",
        "col_1": "示例用户 C",
        "col_2": "示例用户 A",
        "col_3": "示例用户 B"
      },
      {
        "__id": "ueditor::dist/utf8-php#5",
        "col_1": "示例用户 B",
        "col_2": "示例用户 B",
        "col_3": "示例用户 A"
      },
      {
        "__id": "ueditor::dist/utf8-php#6",
        "col_1": "示例用户 B",
        "col_2": "示例用户 B",
        "col_3": "示例用户 C"
      },
      {
        "__id": "ueditor::dist/utf8-php#7",
        "col_1": "示例用户 B",
        "col_2": "示例用户 A",
        "col_3": "示例用户 C"
      }
    ],
    "profile": {
      "exports": [],
      "imports": [],
      "elements": [],
      "props": [
        "style",
        "size"
      ],
      "state": [],
      "apis": [],
      "functions": [],
      "classes": [],
      "routes": [],
      "sections": [
        "完整demo"
      ],
      "entries": [],
      "libs": [],
      "assets": [
        "ueditor.config.js",
        "ueditor.all.min.js",
        "lang/zh-cn/zh-cn.js",
        "../internal.js",
        "edittable.css",
        "edittable.js"
      ]
    },
    "files": [
      {
        "file": "dist/utf8-php/third-party/video-js/video.dev.js",
        "lines": 7109
      },
      {
        "file": "dist/utf8-php/third-party/SyntaxHighlighter/shCore.js",
        "lines": 3656
      },
      {
        "file": "dist/utf8-php/third-party/codemirror/codemirror.js",
        "lines": 3582
      },
      {
        "file": "dist/utf8-php/third-party/highcharts/modules/canvas-tools.src.js",
        "lines": 3114
      },
      {
        "file": "dist/utf8-php/third-party/highcharts/highcharts-more.src.js",
        "lines": 2431
      },
      {
        "file": "dist/utf8-php/themes/default/css/ueditor.css",
        "lines": 1823
      },
      {
        "file": "dist/utf8-php/dialogs/tangram.js",
        "lines": 1496
      },
      {
        "file": "dist/utf8-php/third-party/swfupload/swfupload.js",
        "lines": 1133
      },
      {
        "file": "dist/utf8-php/ueditor.parse.js",
        "lines": 1015
      },
      {
        "file": "dist/utf8-php/third-party/highcharts/modules/map.src.js",
        "lines": 1003
      },
      {
        "file": "dist/utf8-php/third-party/video-js/video-js.css",
        "lines": 767
      },
      {
        "file": "dist/utf8-php/dialogs/image/image.js",
        "lines": 714
      },
      {
        "file": "dist/utf8-php/third-party/highcharts/modules/exporting.src.js",
        "lines": 710
      },
      {
        "file": "dist/utf8-php/third-party/swfupload/swfupload.swf",
        "lines": 689
      },
      {
        "file": "dist/utf8-php/dialogs/scrawl/scrawl.js",
        "lines": 656
      },
      {
        "file": "dist/utf8-php/lang/en/en.js",
        "lines": 638
      },
      {
        "file": "dist/utf8-php/lang/zh-cn/zh-cn.js",
        "lines": 605
      },
      {
        "file": "dist/utf8-php/third-party/highcharts/adapters/standalone-framework.src.js",
        "lines": 584
      },
      {
        "file": "dist/utf8-php/third-party/highcharts/modules/data.src.js",
        "lines": 583
      },
      {
        "file": "dist/utf8-php/dialogs/charts/charts.js",
        "lines": 519
      },
      {
        "file": "dist/utf8-php/dialogs/video/video.js",
        "lines": 471
      },
      {
        "file": "dist/utf8-php/ueditor.config.js",
        "lines": 453
      },
      {
        "file": "dist/utf8-php/third-party/highcharts/modules/drilldown.src.js",
        "lines": 448
      },
      {
        "file": "dist/utf8-php/third-party/highcharts/modules/annotations.src.js",
        "lines": 402
      },
      {
        "file": "dist/utf8-php/dialogs/emotion/images/wface.gif",
        "lines": 376
      },
      {
        "file": "dist/utf8-php/third-party/swfupload/swfupload.speed.js",
        "lines": 346
      },
      {
        "file": "dist/utf8-php/third-party/highcharts/adapters/prototype-adapter.src.js",
        "lines": 317
      },
      {
        "file": "dist/utf8-php/lang/en/images/music.png",
        "lines": 314
      },
      {
        "file": "dist/utf8-php/third-party/highcharts/adapters/mootools-adapter.src.js",
        "lines": 314
      },
      {
        "file": "dist/utf8-php/third-party/highcharts/modules/funnel.src.js",
        "lines": 290
      },
      {
        "file": "dist/utf8-php/third-party/highcharts/highcharts.js",
        "lines": 284
      },
      {
        "file": "dist/utf8-php/dialogs/wordimage/imageUploader.swf",
        "lines": 273
      },
      {
        "file": "dist/utf8-php/dialogs/image/image.html",
        "lines": 261
      },
      {
        "file": "dist/utf8-php/dialogs/image/imageUploader.swf",
        "lines": 261
      },
      {
        "file": "dist/utf8-php/third-party/highcharts/themes/gray.js",
        "lines": 258
      },
      {
        "file": "dist/utf8-php/third-party/highcharts/themes/dark-green.js",
        "lines": 256
      },
      {
        "file": "dist/utf8-php/third-party/highcharts/themes/dark-blue.js",
        "lines": 255
      },
      {
        "file": "dist/utf8-php/dialogs/background/background.js",
        "lines": 251
      },
      {
        "file": "dist/utf8-php/php/Uploader.class.php",
        "lines": 249
      },
      {
        "file": "dist/utf8-php/dialogs/emotion/images/yface.gif",
        "lines": 243
      }
    ],
    "confidence": 0.85
  }
]

/** 按 UI 形态分组，便于页面分区展示 */
export const UEDITOR_BY_PATTERN = UEDITOR_DOMAINS.reduce((acc, d) => {
  const key = d.patternLabel || '通用页面'
  if (!acc[key]) acc[key] = []
  acc[key].push(d)
  return acc
}, {})

/** 查单个业务域（按 key） */
export function UEDITOR_findDomain(key) {
  return UEDITOR_DOMAINS.find((d) => d.key === key) || null
}

export default {
  project: UEDITOR_PROJECT,
  domains: UEDITOR_DOMAINS,
  byPattern: UEDITOR_BY_PATTERN,
}
