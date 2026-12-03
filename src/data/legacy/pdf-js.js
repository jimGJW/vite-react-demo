/**
 * data/legacy/pdf-js.js · pdf.js 存量功能内容层
 * ===============================================================
 * 脱敏重实现自存量项目 pdf.js（Webpack / TypeScript / PDF/Excel）。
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
export const PDFJS_PROJECT = {
  name: "pdf.js",
  slug: "pdf-js",
  stack: ["Webpack","TypeScript","PDF/Excel"],
  source: "front-end",
  sourceLabel: "前端项目库",
  description: "PDF.js is a Portable Document Format (PDF) viewer that is built with HTML5.",
  domainCount: 1,
  moduleCount: 51,
}

/** 业务域清单：每个域是一张能筛选、能增删改的表 */
export const PDFJS_DOMAINS = [
  {
    "key": "pdf.js::CODE_OF_CONDUCT.md",
    "label": "源码档案",
    "name": "源码档案",
    "page": null,
    "modules": [
      {
        "name": "annotation_layer_builder",
        "label": "annotation layer builder",
        "dir": "web/annotation_layer_builder",
        "type": "单页组件",
        "file": "web/annotation_layer_builder.js",
        "lines": 169,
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
            "pdfjs-lib"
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
        "name": "app",
        "label": "app",
        "dir": "web/app",
        "type": "单页组件",
        "file": "web/app.js",
        "lines": 3316,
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
      },
      {
        "name": "app_options",
        "label": "app options",
        "dir": "web/app_options",
        "type": "单页组件",
        "file": "web/app_options.js",
        "lines": 337,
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
      },
      {
        "name": "base_tree_viewer",
        "label": "base tree viewer",
        "dir": "web/base_tree_viewer",
        "type": "单页组件",
        "file": "web/base_tree_viewer.js",
        "lines": 112,
        "fileCount": 1,
        "empty": "",
        "pattern": "tree",
        "patternLabel": "树形导航",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "pdfjs-lib"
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
        "name": "base_viewer",
        "label": "base viewer",
        "dir": "web/base_viewer",
        "type": "单页组件",
        "file": "web/base_viewer.js",
        "lines": 1482,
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
            "pdfjs-lib"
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
        "name": "chromecom",
        "label": "chromecom",
        "dir": "web/chromecom",
        "type": "单页组件",
        "file": "web/chromecom.js",
        "lines": 435,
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
      },
      {
        "name": "debugger",
        "label": "debugger",
        "dir": "web/debugger",
        "type": "单页组件",
        "file": "web/debugger.js",
        "lines": 624,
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
      },
      {
        "name": "download_manager",
        "label": "文件管理",
        "dir": "web/download_manager",
        "type": "单页组件",
        "file": "web/download_manager.js",
        "lines": 81,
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
            "pdfjs-lib"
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
        "name": "firefox_print_service",
        "label": "服务层",
        "dir": "web/firefox_print_service",
        "type": "单页组件",
        "file": "web/firefox_print_service.js",
        "lines": 184,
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
            "pdfjs-lib"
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
        "name": "firefoxcom",
        "label": "firefoxcom",
        "dir": "web/firefoxcom",
        "type": "单页组件",
        "file": "web/firefoxcom.js",
        "lines": 405,
        "fileCount": 1,
        "empty": "",
        "pattern": "detail",
        "patternLabel": "详情页",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "pdfjs-lib"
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
        "name": "genericcom",
        "label": "genericcom",
        "dir": "web/genericcom",
        "type": "单页组件",
        "file": "web/genericcom.js",
        "lines": 85,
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
            "pdfjs-lib"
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
        "name": "genericl10n",
        "label": "genericl10n",
        "dir": "web/genericl10n",
        "type": "单页组件",
        "file": "web/genericl10n.js",
        "lines": 52,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "GenericL10n"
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
      },
      {
        "name": "grab_to_pan",
        "label": "grab to pan",
        "dir": "web/grab_to_pan",
        "type": "单页组件",
        "file": "web/grab_to_pan.js",
        "lines": 228,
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
      },
      {
        "name": "overlay_manager",
        "label": "overlay manager",
        "dir": "web/overlay_manager",
        "type": "单页组件",
        "file": "web/overlay_manager.js",
        "lines": 142,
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
      },
      {
        "name": "password_prompt",
        "label": "password prompt",
        "dir": "web/password_prompt",
        "type": "单页组件",
        "file": "web/password_prompt.js",
        "lines": 114,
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
            "pdfjs-lib"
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
        "name": "pdf_attachment_viewer",
        "label": "pdf attachment viewer",
        "dir": "web/pdf_attachment_viewer",
        "type": "单页组件",
        "file": "web/pdf_attachment_viewer.js",
        "lines": 230,
        "fileCount": 1,
        "empty": "",
        "pattern": "tree",
        "patternLabel": "树形导航",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "pdfjs-lib"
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
        "name": "pdf_cursor_tools",
        "label": "pdf cursor tools",
        "dir": "web/pdf_cursor_tools",
        "type": "单页组件",
        "file": "web/pdf_cursor_tools.js",
        "lines": 151,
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
      },
      {
        "name": "pdf_document_properties",
        "label": "文档",
        "dir": "web/pdf_document_properties",
        "type": "单页组件",
        "file": "web/pdf_document_properties.js",
        "lines": 422,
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
            "pdfjs-lib"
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
        "name": "pdf_find_bar",
        "label": "pdf find bar",
        "dir": "web/pdf_find_bar",
        "type": "单页组件",
        "file": "web/pdf_find_bar.js",
        "lines": 268,
        "fileCount": 1,
        "empty": "",
        "pattern": "settings",
        "patternLabel": "设置配置",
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
        "name": "pdf_find_controller",
        "label": "pdf find controller",
        "dir": "web/pdf_find_controller",
        "type": "单页组件",
        "file": "web/pdf_find_controller.js",
        "lines": 745,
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
            "pdfjs-lib"
          ],
          "elements": [],
          "props": [],
          "state": [
            "FOUND",
            "NOT_FOUND",
            "WRAPPED",
            "PENDING"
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
        "name": "pdf_find_utils",
        "label": "工具函数",
        "dir": "web/pdf_find_utils",
        "type": "单页组件",
        "file": "web/pdf_find_utils.js",
        "lines": 116,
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
      },
      {
        "name": "pdf_history",
        "label": "pdf history",
        "dir": "web/pdf_history",
        "type": "单页组件",
        "file": "web/pdf_history.js",
        "lines": 804,
        "fileCount": 1,
        "empty": "",
        "pattern": "settings",
        "patternLabel": "设置配置",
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
        "name": "pdf_layer_viewer",
        "label": "pdf layer viewer",
        "dir": "web/pdf_layer_viewer",
        "type": "单页组件",
        "file": "web/pdf_layer_viewer.js",
        "lines": 213,
        "fileCount": 1,
        "empty": "",
        "pattern": "tree",
        "patternLabel": "树形导航",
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
        "name": "pdf_link_service",
        "label": "服务层",
        "dir": "web/pdf_link_service",
        "type": "单页组件",
        "file": "web/pdf_link_service.js",
        "lines": 629,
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
      },
      {
        "name": "pdf_outline_viewer",
        "label": "pdf outline viewer",
        "dir": "web/pdf_outline_viewer",
        "type": "单页组件",
        "file": "web/pdf_outline_viewer.js",
        "lines": 172,
        "fileCount": 1,
        "empty": "",
        "pattern": "tree",
        "patternLabel": "树形导航",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "pdfjs-lib"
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
        "name": "pdf_page_view",
        "label": "pdf page view",
        "dir": "web/pdf_page_view",
        "type": "单页组件",
        "file": "web/pdf_page_view.js",
        "lines": 746,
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
            "pdfjs-lib"
          ],
          "elements": [
            "OptionalContentConfig"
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
        "name": "pdf_presentation_mode",
        "label": "pdf presentation mode",
        "dir": "web/pdf_presentation_mode",
        "type": "单页组件",
        "file": "web/pdf_presentation_mode.js",
        "lines": 502,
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
      },
      {
        "name": "pdf_print_service",
        "label": "服务层",
        "dir": "web/pdf_print_service",
        "type": "单页组件",
        "file": "web/pdf_print_service.js",
        "lines": 400,
        "fileCount": 1,
        "empty": "",
        "pattern": "settings",
        "patternLabel": "设置配置",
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
        "name": "pdf_rendering_queue",
        "label": "pdf rendering queue",
        "dir": "web/pdf_rendering_queue",
        "type": "单页组件",
        "file": "web/pdf_rendering_queue.js",
        "lines": 187,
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
            "pdfjs-lib"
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
        "name": "pdf_sidebar",
        "label": "pdf sidebar",
        "dir": "web/pdf_sidebar",
        "type": "单页组件",
        "file": "web/pdf_sidebar.js",
        "lines": 502,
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
      },
      {
        "name": "pdf_sidebar_resizer",
        "label": "pdf sidebar resizer",
        "dir": "web/pdf_sidebar_resizer",
        "type": "单页组件",
        "file": "web/pdf_sidebar_resizer.js",
        "lines": 172,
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
      },
      {
        "name": "pdf_single_page_viewer",
        "label": "pdf single page viewer",
        "dir": "web/pdf_single_page_viewer",
        "type": "单页组件",
        "file": "web/pdf_single_page_viewer.js",
        "lines": 123,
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
            "pdfjs-lib"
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
        "name": "pdf_thumbnail_view",
        "label": "pdf thumbnail view",
        "dir": "web/pdf_thumbnail_view",
        "type": "单页组件",
        "file": "web/pdf_thumbnail_view.js",
        "lines": 510,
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
            "pdfjs-lib"
          ],
          "elements": [
            "OptionalContentConfig"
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
        "name": "pdf_thumbnail_viewer",
        "label": "pdf thumbnail viewer",
        "dir": "web/pdf_thumbnail_viewer",
        "type": "单页组件",
        "file": "web/pdf_thumbnail_viewer.js",
        "lines": 324,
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
      },
      {
        "name": "pdf_viewer.component",
        "label": "pdf viewer.component",
        "dir": "web/pdf_viewer.component",
        "type": "单页组件",
        "file": "",
        "lines": 0,
        "fileCount": 1,
        "empty": "missing",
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
      },
      {
        "name": "pdf_viewer",
        "label": "pdf viewer",
        "dir": "web/pdf_viewer",
        "type": "单页组件",
        "file": "web/pdf_viewer.js",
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
            "pdfjs-lib"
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
        "name": "pdfjs",
        "label": "pdfjs",
        "dir": "web/pdfjs",
        "type": "单页组件",
        "file": "web/pdfjs.js",
        "lines": 26,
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
      },
      {
        "name": "preferences",
        "label": "preferences",
        "dir": "web/preferences",
        "type": "单页组件",
        "file": "web/preferences.js",
        "lines": 164,
        "fileCount": 1,
        "empty": "",
        "pattern": "settings",
        "patternLabel": "设置配置",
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
        "name": "secondary_toolbar",
        "label": "secondary toolbar",
        "dir": "web/secondary_toolbar",
        "type": "单页组件",
        "file": "web/secondary_toolbar.js",
        "lines": 352,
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
      },
      {
        "name": "text_layer_builder",
        "label": "text layer builder",
        "dir": "web/text_layer_builder",
        "type": "单页组件",
        "file": "web/text_layer_builder.js",
        "lines": 467,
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
            "pdfjs-lib"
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
        "name": "toolbar",
        "label": "toolbar",
        "dir": "web/toolbar",
        "type": "单页组件",
        "file": "web/toolbar.js",
        "lines": 289,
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
      },
      {
        "name": "ui_utils",
        "label": "工具函数",
        "dir": "web/ui_utils",
        "type": "单页组件",
        "file": "web/ui_utils.js",
        "lines": 1098,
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
          "state": [
            "UNKNOWN",
            "NORMAL",
            "CHANGING",
            "FULLSCREEN"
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
        "name": "view_history",
        "label": "view history",
        "dir": "web/view_history",
        "type": "单页组件",
        "file": "web/view_history.js",
        "lines": 108,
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
      },
      {
        "name": "viewer",
        "label": "viewer",
        "dir": "web/viewer",
        "type": "单页组件",
        "file": "web/viewer.html",
        "lines": 434,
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
            "PDF.js viewer"
          ],
          "entries": [],
          "libs": [],
          "assets": [
            "viewer.css",
            "locale/locale.properties",
            "../node_modules/es-module-shims/dist/es-module-shims.js",
            "viewer.js"
          ],
          "dirFiles": []
        }
      },
      {
        "name": "viewer_compatibility",
        "label": "viewer compatibility",
        "dir": "web/viewer_compatibility",
        "type": "单页组件",
        "file": "web/viewer_compatibility.js",
        "lines": 52,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "viewerCompatibilityParams"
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
      },
      {
        "name": "CODE_OF_CONDUCT.md",
        "label": "CODE_OF_CONDUCT（文档）",
        "dir": "CODE_OF_CONDUCT.md",
        "type": "文档",
        "file": "CODE_OF_CONDUCT.md",
        "lines": 16,
        "fileCount": 1,
        "empty": "",
        "pattern": "detail",
        "patternLabel": "详情页",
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
            "Community Participation Guidelines",
            "How to Report",
            "Project Specific Etiquette"
          ],
          "entries": [],
          "libs": [],
          "assets": [],
          "dirFiles": []
        }
      },
      {
        "name": "extensions",
        "label": "extensions",
        "dir": "extensions",
        "type": "子工程",
        "file": "extensions/chromium/options/options.js",
        "lines": 211,
        "fileCount": 7,
        "empty": "",
        "pattern": "detail",
        "patternLabel": "详情页",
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
              "file": "extensions/chromium/pdfHandler.js",
              "lines": 263
            },
            {
              "file": "extensions/chromium/contentscript.js",
              "lines": 224
            },
            {
              "file": "extensions/chromium/preferences_schema.json",
              "lines": 213
            },
            {
              "file": "extensions/chromium/options/options.js",
              "lines": 211
            },
            {
              "file": "extensions/chromium/preserve-referer.js",
              "lines": 195
            },
            {
              "file": "extensions/chromium/options/options.html",
              "lines": 168
            },
            {
              "file": "extensions/chromium/telemetry.js",
              "lines": 163
            },
            {
              "file": "extensions/chromium/options/migration.js",
              "lines": 161
            },
            {
              "file": "extensions/firefox/tools/l10n.js",
              "lines": 132
            },
            {
              "file": "extensions/chromium/extension-router.js",
              "lines": 129
            },
            {
              "file": "extensions/chromium/pdfHandler-vcros.js",
              "lines": 103
            },
            {
              "file": "extensions/chromium/manifest.json",
              "lines": 72
            },
            {
              "file": "extensions/chromium/pageAction/background.js",
              "lines": 46
            },
            {
              "file": "extensions/chromium/pageAction/popup.html",
              "lines": 45
            },
            {
              "file": "extensions/chromium/restoretab.js",
              "lines": 32
            },
            {
              "file": "extensions/chromium/suppress-update.js",
              "lines": 27
            },
            {
              "file": "extensions/chromium/pageAction/popup.js",
              "lines": 26
            },
            {
              "file": "extensions/chromium/pdfHandler.html",
              "lines": 25
            },
            {
              "file": "extensions/chromium/contentstyle.css",
              "lines": 23
            },
            {
              "file": "extensions/firefox/content/PdfJsDefaultPreferences.jsm",
              "lines": 23
            },
            {
              "file": "extensions/chromium/restoretab.html",
              "lines": 18
            },
            {
              "file": "extensions/chromium/icon128.png",
              "lines": 17
            },
            {
              "file": "extensions/chromium/icon48.png",
              "lines": 13
            },
            {
              "file": "extensions/chromium/icon16.png",
              "lines": 8
            },
            {
              "file": "extensions/chromium/icon38.png",
              "lines": 7
            },
            {
              "file": "extensions/firefox/README.mozilla",
              "lines": 6
            },
            {
              "file": "extensions/chromium/icon19.png",
              "lines": 5
            }
          ]
        }
      },
      {
        "name": "external",
        "label": "external",
        "dir": "external",
        "type": "子工程",
        "file": "external/builder/fixtures_esprima/constants-expected.js",
        "lines": 16,
        "fileCount": 7,
        "empty": "",
        "pattern": "settings",
        "patternLabel": "设置配置",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "fs",
            "path",
            "acorn",
            "escodegen",
            "vm"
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
              "file": "external/webL10n/l10n.js",
              "lines": 1029
            },
            {
              "file": "external/bcmaps/Adobe-Japan1-UCS2.bcmap",
              "lines": 547
            },
            {
              "file": "external/bcmaps/UniCNS-UTF32-H.bcmap",
              "lines": 503
            },
            {
              "file": "external/bcmaps/UniCNS-UTF8-H.bcmap",
              "lines": 496
            },
            {
              "file": "external/bcmaps/UniCNS-UTF16-H.bcmap",
              "lines": 494
            },
            {
              "file": "external/bcmaps/UniGB-UTF16-H.bcmap",
              "lines": 464
            },
            {
              "file": "external/bcmaps/UniCNS-UCS2-H.bcmap",
              "lines": 462
            },
            {
              "file": "external/bcmaps/UniGB-UTF32-H.bcmap",
              "lines": 462
            },
            {
              "file": "external/cmapscompress/compress.js",
              "lines": 438
            },
            {
              "file": "external/bcmaps/UniGB-UTF8-H.bcmap",
              "lines": 430
            },
            {
              "file": "external/bcmaps/UniJIS-UTF16-H.bcmap",
              "lines": 430
            },
            {
              "file": "external/bcmaps/UniJIS2004-UTF16-H.bcmap",
              "lines": 430
            },
            {
              "file": "external/bcmaps/UniJIS2004-UTF32-H.bcmap",
              "lines": 430
            },
            {
              "file": "external/bcmaps/UniJISX02132004-UTF32-H.bcmap",
              "lines": 430
            },
            {
              "file": "external/bcmaps/UniJIS-UTF32-H.bcmap",
              "lines": 429
            },
            {
              "file": "external/bcmaps/UniJISX0213-UTF32-H.bcmap",
              "lines": 429
            },
            {
              "file": "external/bcmaps/UniJIS2004-UTF8-H.bcmap",
              "lines": 389
            },
            {
              "file": "external/bcmaps/UniJIS-UTF8-H.bcmap",
              "lines": 383
            },
            {
              "file": "external/bcmaps/Adobe-CNS1-UCS2.bcmap",
              "lines": 360
            },
            {
              "file": "external/bcmaps/UniKS-UTF16-H.bcmap",
              "lines": 349
            },
            {
              "file": "external/bcmaps/UniKS-UTF32-H.bcmap",
              "lines": 349
            },
            {
              "file": "external/builder/preprocessor2.js",
              "lines": 349
            },
            {
              "file": "external/bcmaps/Adobe-GB1-UCS2.bcmap",
              "lines": 339
            },
            {
              "file": "external/bcmaps/UniKS-UTF8-H.bcmap",
              "lines": 329
            },
            {
              "file": "external/builder/builder.js",
              "lines": 290
            },
            {
              "file": "external/bcmaps/UniJIS-UCS2-H.bcmap",
              "lines": 249
            },
            {
              "file": "external/cmapscompress/optimize.js",
              "lines": 212
            },
            {
              "file": "external/bcmaps/UniKS-UCS2-H.bcmap",
              "lines": 188
            },
            {
              "file": "external/bcmaps/UniGB-UCS2-H.bcmap",
              "lines": 184
            },
            {
              "file": "external/bcmaps/GBK2K-H.bcmap",
              "lines": 182
            },
            {
              "file": "external/cmapscompress/README.md",
              "lines": 172
            },
            {
              "file": "external/bcmaps/Adobe-Korea1-UCS2.bcmap",
              "lines": 164
            },
            {
              "file": "external/importL10n/locales.js",
              "lines": 151
            },
            {
              "file": "external/bcmaps/KSC-Johab-H.bcmap",
              "lines": 148
            },
            {
              "file": "external/systemjs/plugin-babel-cached.js",
              "lines": 148
            },
            {
              "file": "external/cmapscompress/parse.js",
              "lines": 101
            },
            {
              "file": "external/bcmaps/GBK-EUC-H.bcmap",
              "lines": 74
            },
            {
              "file": "external/bcmaps/GBKp-EUC-H.bcmap",
              "lines": 74
            },
            {
              "file": "external/builder/test-fixtures_esprima.js",
              "lines": 69
            },
            {
              "file": "external/builder/test-fixtures.js",
              "lines": 63
            }
          ]
        }
      },
      {
        "name": "gulpfile.js",
        "label": "文件管理",
        "dir": "gulpfile.js",
        "type": "单页",
        "file": "gulpfile.js",
        "lines": 2207,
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
            "autoprefixer",
            "postcss-calc",
            "postcss-css-variables",
            "fs",
            "gulp",
            "gulp-postcss",
            "gulp-rename",
            "gulp-replace",
            "mkdirp",
            "path",
            "rimraf",
            "stream",
            "child_process",
            "streamqueue",
            "merge-stream",
            "gulp-zip",
            "webpack",
            "webpack-stream",
            "vinyl",
            "vinyl-fs",
            "through2"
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
        "name": "l10n",
        "label": "l10n",
        "dir": "l10n",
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
              "file": "l10n/an/viewer.properties",
              "lines": 252
            },
            {
              "file": "l10n/ar/viewer.properties",
              "lines": 252
            },
            {
              "file": "l10n/be/viewer.properties",
              "lines": 252
            },
            {
              "file": "l10n/cak/viewer.properties",
              "lines": 252
            },
            {
              "file": "l10n/cs/viewer.properties",
              "lines": 252
            },
            {
              "file": "l10n/cy/viewer.properties",
              "lines": 252
            },
            {
              "file": "l10n/da/viewer.properties",
              "lines": 252
            },
            {
              "file": "l10n/de/viewer.properties",
              "lines": 252
            },
            {
              "file": "l10n/dsb/viewer.properties",
              "lines": 252
            },
            {
              "file": "l10n/el/viewer.properties",
              "lines": 252
            },
            {
              "file": "l10n/en-CA/viewer.properties",
              "lines": 252
            },
            {
              "file": "l10n/en-GB/viewer.properties",
              "lines": 252
            },
            {
              "file": "l10n/eo/viewer.properties",
              "lines": 252
            },
            {
              "file": "l10n/es-AR/viewer.properties",
              "lines": 252
            },
            {
              "file": "l10n/es-CL/viewer.properties",
              "lines": 252
            },
            {
              "file": "l10n/es-ES/viewer.properties",
              "lines": 252
            },
            {
              "file": "l10n/es-MX/viewer.properties",
              "lines": 252
            },
            {
              "file": "l10n/fi/viewer.properties",
              "lines": 252
            },
            {
              "file": "l10n/fr/viewer.properties",
              "lines": 252
            },
            {
              "file": "l10n/fy-NL/viewer.properties",
              "lines": 252
            },
            {
              "file": "l10n/gl/viewer.properties",
              "lines": 252
            },
            {
              "file": "l10n/gn/viewer.properties",
              "lines": 252
            },
            {
              "file": "l10n/he/viewer.properties",
              "lines": 252
            },
            {
              "file": "l10n/hr/viewer.properties",
              "lines": 252
            },
            {
              "file": "l10n/hsb/viewer.properties",
              "lines": 252
            },
            {
              "file": "l10n/hu/viewer.properties",
              "lines": 252
            },
            {
              "file": "l10n/hye/viewer.properties",
              "lines": 252
            },
            {
              "file": "l10n/ia/viewer.properties",
              "lines": 252
            },
            {
              "file": "l10n/id/viewer.properties",
              "lines": 252
            },
            {
              "file": "l10n/ja/viewer.properties",
              "lines": 252
            },
            {
              "file": "l10n/ka/viewer.properties",
              "lines": 252
            },
            {
              "file": "l10n/kab/viewer.properties",
              "lines": 252
            },
            {
              "file": "l10n/kk/viewer.properties",
              "lines": 252
            },
            {
              "file": "l10n/ko/viewer.properties",
              "lines": 252
            },
            {
              "file": "l10n/lt/viewer.properties",
              "lines": 252
            },
            {
              "file": "l10n/nb-NO/viewer.properties",
              "lines": 252
            },
            {
              "file": "l10n/nl/viewer.properties",
              "lines": 252
            },
            {
              "file": "l10n/nn-NO/viewer.properties",
              "lines": 252
            },
            {
              "file": "l10n/oc/viewer.properties",
              "lines": 252
            },
            {
              "file": "l10n/pl/viewer.properties",
              "lines": 252
            }
          ]
        }
      },
      {
        "name": "systemjs.config.js",
        "label": "配置中心",
        "dir": "systemjs.config.js",
        "type": "单页",
        "file": "systemjs.config.js",
        "lines": 96,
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
      "imports": [
        "through2"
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
      "assets": []
    },
    "files": [
      {
        "file": "extensions/chromium/pdfHandler.js",
        "lines": 263
      },
      {
        "file": "extensions/chromium/contentscript.js",
        "lines": 224
      },
      {
        "file": "extensions/chromium/preferences_schema.json",
        "lines": 213
      },
      {
        "file": "extensions/chromium/options/options.js",
        "lines": 211
      },
      {
        "file": "extensions/chromium/preserve-referer.js",
        "lines": 195
      },
      {
        "file": "extensions/chromium/options/options.html",
        "lines": 168
      },
      {
        "file": "extensions/chromium/telemetry.js",
        "lines": 163
      },
      {
        "file": "extensions/chromium/options/migration.js",
        "lines": 161
      },
      {
        "file": "extensions/firefox/tools/l10n.js",
        "lines": 132
      },
      {
        "file": "extensions/chromium/extension-router.js",
        "lines": 129
      },
      {
        "file": "extensions/chromium/pdfHandler-vcros.js",
        "lines": 103
      },
      {
        "file": "extensions/chromium/manifest.json",
        "lines": 72
      },
      {
        "file": "extensions/chromium/pageAction/background.js",
        "lines": 46
      },
      {
        "file": "extensions/chromium/pageAction/popup.html",
        "lines": 45
      },
      {
        "file": "extensions/chromium/restoretab.js",
        "lines": 32
      },
      {
        "file": "extensions/chromium/suppress-update.js",
        "lines": 27
      },
      {
        "file": "extensions/chromium/pageAction/popup.js",
        "lines": 26
      },
      {
        "file": "extensions/chromium/pdfHandler.html",
        "lines": 25
      },
      {
        "file": "extensions/chromium/contentstyle.css",
        "lines": 23
      },
      {
        "file": "extensions/firefox/content/PdfJsDefaultPreferences.jsm",
        "lines": 23
      },
      {
        "file": "extensions/chromium/restoretab.html",
        "lines": 18
      },
      {
        "file": "extensions/chromium/icon128.png",
        "lines": 17
      },
      {
        "file": "extensions/chromium/icon48.png",
        "lines": 13
      },
      {
        "file": "extensions/chromium/icon16.png",
        "lines": 8
      },
      {
        "file": "extensions/chromium/icon38.png",
        "lines": 7
      },
      {
        "file": "extensions/firefox/README.mozilla",
        "lines": 6
      },
      {
        "file": "extensions/chromium/icon19.png",
        "lines": 5
      },
      {
        "file": "external/webL10n/l10n.js",
        "lines": 1029
      },
      {
        "file": "external/bcmaps/Adobe-Japan1-UCS2.bcmap",
        "lines": 547
      },
      {
        "file": "external/bcmaps/UniCNS-UTF32-H.bcmap",
        "lines": 503
      },
      {
        "file": "external/bcmaps/UniCNS-UTF8-H.bcmap",
        "lines": 496
      },
      {
        "file": "external/bcmaps/UniCNS-UTF16-H.bcmap",
        "lines": 494
      },
      {
        "file": "external/bcmaps/UniGB-UTF16-H.bcmap",
        "lines": 464
      },
      {
        "file": "external/bcmaps/UniCNS-UCS2-H.bcmap",
        "lines": 462
      },
      {
        "file": "external/bcmaps/UniGB-UTF32-H.bcmap",
        "lines": 462
      },
      {
        "file": "external/cmapscompress/compress.js",
        "lines": 438
      },
      {
        "file": "external/bcmaps/UniGB-UTF8-H.bcmap",
        "lines": 430
      },
      {
        "file": "external/bcmaps/UniJIS-UTF16-H.bcmap",
        "lines": 430
      },
      {
        "file": "external/bcmaps/UniJIS2004-UTF16-H.bcmap",
        "lines": 430
      },
      {
        "file": "external/bcmaps/UniJIS2004-UTF32-H.bcmap",
        "lines": 430
      },
      {
        "file": "external/bcmaps/UniJISX02132004-UTF32-H.bcmap",
        "lines": 430
      },
      {
        "file": "external/bcmaps/UniJIS-UTF32-H.bcmap",
        "lines": 429
      },
      {
        "file": "external/bcmaps/UniJISX0213-UTF32-H.bcmap",
        "lines": 429
      },
      {
        "file": "external/bcmaps/UniJIS2004-UTF8-H.bcmap",
        "lines": 389
      },
      {
        "file": "external/bcmaps/UniJIS-UTF8-H.bcmap",
        "lines": 383
      },
      {
        "file": "external/bcmaps/Adobe-CNS1-UCS2.bcmap",
        "lines": 360
      },
      {
        "file": "external/bcmaps/UniKS-UTF16-H.bcmap",
        "lines": 349
      },
      {
        "file": "external/bcmaps/UniKS-UTF32-H.bcmap",
        "lines": 349
      },
      {
        "file": "external/builder/preprocessor2.js",
        "lines": 349
      },
      {
        "file": "external/bcmaps/Adobe-GB1-UCS2.bcmap",
        "lines": 339
      },
      {
        "file": "external/bcmaps/UniKS-UTF8-H.bcmap",
        "lines": 329
      },
      {
        "file": "external/builder/builder.js",
        "lines": 290
      },
      {
        "file": "external/bcmaps/UniJIS-UCS2-H.bcmap",
        "lines": 249
      },
      {
        "file": "external/cmapscompress/optimize.js",
        "lines": 212
      },
      {
        "file": "external/bcmaps/UniKS-UCS2-H.bcmap",
        "lines": 188
      },
      {
        "file": "external/bcmaps/UniGB-UCS2-H.bcmap",
        "lines": 184
      },
      {
        "file": "external/bcmaps/GBK2K-H.bcmap",
        "lines": 182
      },
      {
        "file": "external/cmapscompress/README.md",
        "lines": 172
      },
      {
        "file": "external/bcmaps/Adobe-Korea1-UCS2.bcmap",
        "lines": 164
      },
      {
        "file": "external/importL10n/locales.js",
        "lines": 151
      }
    ],
    "confidence": 0,
    "aliases": [
      {
        "key": "pdf.js::CODE_OF_CONDUCT.md",
        "name": "CODE_OF_CONDUCT.md",
        "label": "CODE_OF_CONDUCT.md",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "pdf.js::extensions",
        "name": "extensions",
        "label": "extensions",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "pdf.js::external",
        "name": "external",
        "label": "external",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "pdf.js::gulpfile.js",
        "name": "gulpfile.js",
        "label": "gulpfile.js",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "pdf.js::l10n",
        "name": "l10n",
        "label": "l10n",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "pdf.js::systemjs.config.js",
        "name": "systemjs.config.js",
        "label": "systemjs.config.js",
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
export const PDFJS_BY_PATTERN = PDFJS_DOMAINS.reduce((acc, d) => {
  const key = d.patternLabel || '通用页面'
  if (!acc[key]) acc[key] = []
  acc[key].push(d)
  return acc
}, {})

/** 查单个业务域（按 key） */
export function PDFJS_findDomain(key) {
  return PDFJS_DOMAINS.find((d) => d.key === key) || null
}

export default {
  project: PDFJS_PROJECT,
  domains: PDFJS_DOMAINS,
  byPattern: PDFJS_BY_PATTERN,
}
