/**
 * data/legacy/sample-app.js · sample-app 存量功能内容层
 * ===============================================================
 * 脱敏重实现自存量项目 sample-app（Flutter）。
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
export const SAMPLEAPP_PROJECT = {
  name: "sample-app",
  slug: "sample-app",
  stack: ["Flutter"],
  source: "front-end",
  sourceLabel: "前端项目库",
  description: "Offline Project of Flutter",
  domainCount: 1,
  moduleCount: 20,
}

/** 业务域清单：每个域是一张能筛选、能增删改的表 */
export const SAMPLEAPP_DOMAINS = [
  {
    "key": "sample-app::appid_config.js",
    "label": "源码档案",
    "name": "源码档案",
    "page": null,
    "modules": [
      {
        "name": "auth_wraper",
        "label": "auth wraper",
        "dir": "lib/pages/auth_wraper",
        "type": "功能目录",
        "file": "lib/pages/auth_wraper/main_content.dart/header_info/bar_btn/index.dart",
        "lines": 90,
        "fileCount": 6,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "package:flutter",
            "package:flutter_bloc",
            "package:flutter_screenutil",
            "package:offline_solution",
            "package:background_fetch",
            "background_hint.dart",
            "package:fluttertoast",
            "main_content.dart",
            "dart:convert"
          ],
          "elements": [
            "AppBarBtn",
            "CommonRespository",
            "OfflineBloc",
            "String",
            "MainContent",
            "AuthWraperView",
            "GlobalBloc"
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
              "file": "lib/pages/auth_wraper/main_content.dart/header_info/bar_btn/index.dart",
              "lines": 90
            },
            {
              "file": "lib/pages/auth_wraper/main_content.dart/content.dart",
              "lines": 89
            },
            {
              "file": "lib/pages/auth_wraper/auto_wraper.dart",
              "lines": 62
            },
            {
              "file": "lib/pages/auth_wraper/main_content.dart/background_hint.dart",
              "lines": 35
            },
            {
              "file": "lib/pages/auth_wraper/main_content.dart/header_info/setModelOfOfflineJs.dart",
              "lines": 20
            },
            {
              "file": "lib/pages/auth_wraper/main_content.dart/bottom_info/index.dart",
              "lines": 15
            }
          ]
        }
      },
      {
        "name": "empty",
        "label": "empty",
        "dir": "lib/pages/empty",
        "type": "功能目录",
        "file": "lib/pages/empty/empty.dart",
        "lines": 13,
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
              "file": "lib/pages/empty/empty.dart",
              "lines": 13
            }
          ]
        }
      },
      {
        "name": "home",
        "label": "首页 / 工作台",
        "dir": "lib/pages/home",
        "type": "功能目录",
        "file": "lib/pages/home/home/about_apm/index.dart",
        "lines": 147,
        "fileCount": 7,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "package:flutter",
            "package:video_player",
            "package:flutter_staggered_animations",
            "package:flutter_staggered_grid_view",
            "package:offline_solution",
            "package:flutter_bloc",
            "package:flutter_screenutil",
            "package:url_launcher",
            "about_apm",
            "asset_report",
            "how_register",
            "package:carousel_slider"
          ],
          "elements": [
            "AboutAPM",
            "Widget",
            "HomeContent",
            "Map",
            "MaterialColor",
            "CommonRespository",
            "String",
            "Tile"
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
              "file": "lib/pages/home/home/about_apm/index.dart",
              "lines": 147
            },
            {
              "file": "lib/pages/home/home/index.dart",
              "lines": 136
            },
            {
              "file": "lib/pages/home/gridview/tile.dart",
              "lines": 117
            },
            {
              "file": "lib/pages/home/news/index.dart",
              "lines": 100
            },
            {
              "file": "lib/pages/home/container.dart",
              "lines": 68
            },
            {
              "file": "lib/pages/home/home/how_register/index.dart",
              "lines": 55
            },
            {
              "file": "lib/pages/home/home/asset_report/index.dart",
              "lines": 39
            }
          ]
        }
      },
      {
        "name": "login",
        "label": "登录",
        "dir": "lib/pages/login",
        "type": "功能目录",
        "file": "lib/pages/login/view/form.dart",
        "lines": 151,
        "fileCount": 6,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "package:flutter",
            "package:flutter_bloc",
            "package:flutter_screenutil",
            "package:offline_solution",
            "components",
            "inkwellbutton.dart"
          ],
          "elements": [
            "LoginForm",
            "FormState",
            "LoginBloc",
            "ShortKeyLogin",
            "CommonRespository"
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
              "file": "lib/pages/login/view/form.dart",
              "lines": 151
            },
            {
              "file": "lib/pages/login/view/components/short_key_login.dart",
              "lines": 71
            },
            {
              "file": "lib/pages/login/view/view.dart",
              "lines": 44
            },
            {
              "file": "lib/pages/login/view/components/inkwellbutton.dart",
              "lines": 40
            },
            {
              "file": "lib/pages/login/view/title.dart",
              "lines": 29
            },
            {
              "file": "lib/pages/login/view/components/container.dart",
              "lines": 14
            },
            {
              "file": "lib/pages/login/view/components/a.dart",
              "lines": 3
            }
          ]
        }
      },
      {
        "name": "notification",
        "label": "notification",
        "dir": "lib/pages/notification",
        "type": "功能目录",
        "file": "lib/pages/notification/index.dart",
        "lines": 195,
        "fileCount": 5,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "package:flutter",
            "package:flutter_bloc",
            "package:offline_solution",
            "dart:convert",
            "package:flutter_screenutil",
            "package:infinite_scroll_pagination",
            "package:dio",
            "package:badges"
          ],
          "elements": [
            "NotificationContainer",
            "CmExtras",
            "CommonRespository",
            "NotificationBloc",
            "OfflineBloc",
            "String",
            "T",
            "InfiniteScroll",
            "Widget"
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
              "file": "lib/pages/notification/index.dart",
              "lines": 195
            },
            {
              "file": "lib/pages/notification/list.dart",
              "lines": 126
            },
            {
              "file": "lib/pages/notification/badge.dart",
              "lines": 23
            },
            {
              "file": "lib/pages/notification/header.dart",
              "lines": 21
            },
            {
              "file": "lib/pages/notification/setModelOfOfflineJs.dart",
              "lines": 20
            }
          ]
        }
      },
      {
        "name": "profile",
        "label": "用户 / 账号",
        "dir": "lib/pages/profile",
        "type": "功能目录",
        "file": "lib/pages/profile/body/offline_summary/body/pm_order/index.dart",
        "lines": 198,
        "fileCount": 7,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "package:flutter",
            "package:flutter_bloc",
            "package:flutter_screenutil",
            "package:offline_solution",
            "package:flutter_treeview",
            "inventory",
            "nurse_site",
            "pm_work_order",
            "switch_container.dart",
            "work_order",
            "offline_summary",
            "personal_info",
            "personal_setting"
          ],
          "elements": [
            "OfflineSummaryBloc",
            "MaterialColor",
            "CommonRespository",
            "ServerBloc",
            "OfflineBloc",
            "ProfileBody",
            "GlobalBloc"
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
              "file": "lib/pages/profile/body/personal_setting/body/index.dart",
              "lines": 162
            },
            {
              "file": "lib/pages/profile/body/index.dart",
              "lines": 118
            },
            {
              "file": "lib/pages/profile/body/personal_info/body/index.dart",
              "lines": 97
            },
            {
              "file": "lib/pages/profile/body/offline_summary/body/task_item.dart",
              "lines": 87
            },
            {
              "file": "lib/pages/profile/body/personal_setting/body/api_loading.dart",
              "lines": 86
            },
            {
              "file": "lib/pages/profile/body/personal_setting/body/switch_container.dart",
              "lines": 86
            },
            {
              "file": "lib/pages/profile/body/personal_info/body/item_title.dart",
              "lines": 70
            },
            {
              "file": "lib/pages/profile/body/cache_online/index.dart",
              "lines": 69
            },
            {
              "file": "lib/pages/profile/body/bench_mode/index.dart",
              "lines": 67
            },
            {
              "file": "lib/pages/profile/body/offline_summary/results.dart",
              "lines": 45
            },
            {
              "file": "lib/pages/profile/header/unlogin/index.dart",
              "lines": 40
            },
            {
              "file": "lib/pages/profile/header/logined/index.dart",
              "lines": 39
            },
            {
              "file": "lib/pages/profile/header/index.dart",
              "lines": 38
            },
            {
              "file": "lib/pages/profile/body/logout/index.dart",
              "lines": 35
            },
            {
              "file": "lib/pages/profile/body/offline_summary/body/index.dart",
              "lines": 30
            },
            {
              "file": "lib/pages/profile/body/short_code_login/index.dart",
              "lines": 28
            },
            {
              "file": "lib/pages/profile/index.dart",
              "lines": 28
            },
            {
              "file": "lib/pages/profile/body/about/index.dart",
              "lines": 23
            },
            {
              "file": "lib/pages/profile/body/connect_us/index.dart",
              "lines": 23
            },
            {
              "file": "lib/pages/profile/body/offline_summary/index.dart",
              "lines": 23
            },
            {
              "file": "lib/pages/profile/body/personal_info/index.dart",
              "lines": 23
            },
            {
              "file": "lib/pages/profile/body/personal_setting/index.dart",
              "lines": 23
            },
            {
              "file": "lib/pages/profile/body/switch_account/index.dart",
              "lines": 23
            }
          ]
        }
      },
      {
        "name": "splash",
        "label": "splash",
        "dir": "lib/pages/splash",
        "type": "功能目录",
        "file": "lib/pages/splash/splash.dart",
        "lines": 42,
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
            "package:animated_text_kit",
            "package:flutter",
            "package:flutter_bloc",
            "package:flutter_screenutil",
            "package:shimmer",
            "package:offline_solution"
          ],
          "elements": [
            "CommonRespository"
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
              "file": "lib/pages/splash/splash.dart",
              "lines": 42
            }
          ]
        }
      },
      {
        "name": "workbench",
        "label": "首页 / 工作台",
        "dir": "lib/pages/workbench",
        "type": "功能目录",
        "file": "lib/pages/workbench/index.dart",
        "lines": 146,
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
            "package:flutter",
            "package:flutter_bloc",
            "package:flutter_screenutil",
            "package:offline_solution",
            "dart:async",
            "dart:convert",
            "package:flutter_sound",
            "package:path",
            "package:permission_handler",
            "package:webview_flutter",
            "package:flutter_sound_platform_interface",
            "dart:io",
            "dart:typed_data",
            "package:flutter_image_compress",
            "package:url_launcher",
            "package:dio"
          ],
          "elements": [
            "WorkBench",
            "String",
            "GlobalBloc",
            "ServerBloc",
            "OfflineBloc",
            "NavigatorState"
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
              "file": "lib/pages/workbench/js_bridge/audio/handler.dart",
              "lines": 204
            },
            {
              "file": "lib/pages/workbench/index.dart",
              "lines": 146
            },
            {
              "file": "lib/pages/workbench/js_bridge/audio/js.dart",
              "lines": 145
            },
            {
              "file": "lib/pages/workbench/js_bridge/audio/index.dart",
              "lines": 88
            },
            {
              "file": "lib/pages/workbench/js_bridge/image/handler.dart",
              "lines": 59
            },
            {
              "file": "lib/pages/workbench/js_bridge/setUserRes/handler.dart",
              "lines": 43
            },
            {
              "file": "lib/pages/workbench/js_bridge/scanner/handler.dart",
              "lines": 40
            },
            {
              "file": "lib/pages/workbench/js_bridge/image/index.dart",
              "lines": 32
            },
            {
              "file": "lib/pages/workbench/js_bridge/scanner/index.dart",
              "lines": 28
            },
            {
              "file": "lib/pages/workbench/js_bridge/image/js.dart",
              "lines": 22
            },
            {
              "file": "lib/pages/workbench/js_bridge/tel/index.dart",
              "lines": 21
            },
            {
              "file": "lib/pages/workbench/js_bridge/closeWebview/index.dart",
              "lines": 20
            },
            {
              "file": "lib/pages/workbench/js_bridge/scanner/js.dart",
              "lines": 20
            },
            {
              "file": "lib/pages/workbench/js_bridge/setUserRes/index.dart",
              "lines": 19
            },
            {
              "file": "lib/pages/workbench/js_bridge/param_object/param_object.dart",
              "lines": 16
            },
            {
              "file": "lib/pages/workbench/js_bridge/tel/handler.dart",
              "lines": 16
            },
            {
              "file": "lib/pages/workbench/js_bridge/param_object/param_object.g.dart",
              "lines": 15
            },
            {
              "file": "lib/pages/workbench/js_bridge/tel/js.dart",
              "lines": 15
            },
            {
              "file": "lib/pages/workbench/js_bridge/setUserRes/js.dart",
              "lines": 13
            },
            {
              "file": "lib/pages/workbench/js_bridge/closeWebview/js.dart",
              "lines": 12
            },
            {
              "file": "lib/pages/workbench/js_bridge/closeWebview/handler.dart",
              "lines": 8
            },
            {
              "file": "lib/pages/workbench/js_bridge/index.dart",
              "lines": 7
            }
          ]
        }
      },
      {
        "name": "abstract",
        "label": "abstract",
        "dir": "lib/abstract",
        "type": "功能目录",
        "file": "lib/abstract/value_text.dart",
        "lines": 9,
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
              "file": "lib/abstract/value_text.dart",
              "lines": 9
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
        "lines": 330,
        "fileCount": 4,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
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
            "messages_zh.dart"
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
              "lines": 330
            },
            {
              "file": "lib/generated/intl/messages_all.dart",
              "lines": 67
            },
            {
              "file": "lib/generated/intl/messages_en.dart",
              "lines": 61
            },
            {
              "file": "lib/generated/intl/messages_zh.dart",
              "lines": 55
            }
          ]
        }
      },
      {
        "name": "global_respository",
        "label": "global respository",
        "dir": "lib/global_respository",
        "type": "功能目录",
        "file": "lib/global_respository/common.dart",
        "lines": 20,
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
            "package:flutter"
          ],
          "elements": [
            "String",
            "MaterialColor"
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
              "file": "lib/global_respository/common.dart",
              "lines": 20
            }
          ]
        }
      },
      {
        "name": "map_to_blocs",
        "label": "地图",
        "dir": "lib/map_to_blocs",
        "type": "功能目录",
        "file": "lib/map_to_blocs/offline_bloc/pm_work_order/query_params/index.dart",
        "lines": 89,
        "fileCount": 7,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "package:offline_solution",
            "query_params",
            "dart:async",
            "package:bloc_concurrency",
            "package:dio",
            "package:flutter",
            "package:flutter_bloc",
            "assets_query",
            "inventory",
            "dart:convert",
            "dart:io",
            "dart:typed_data",
            "package:audio_session",
            "package:flutter_easyloading",
            "package:flutter_sound",
            "package:http_parser",
            "package:mime",
            "package:open_file",
            "package:path",
            "package:path_provider",
            "package:permission_handler",
            "package:cookie_jar",
            "package:dio_cookie_manager",
            "package:flutter_screenutil"
          ],
          "elements": [
            "String",
            "BatchMsg",
            "OfflineEvent",
            "ToggleOfflineSwitchEvent",
            "ToggleCacheOnlineSwitchEvent",
            "ToggleAssetsQuerySwitchEvent",
            "AssetQueryFilterInitEvent",
            "SetAssetQueryParamtersEvent",
            "QueryAssetRowCountEvent",
            "RefreshAssetsQueryEvent",
            "InitOfflineStateEvent",
            "ToggleNurseSiteSwitchEvent",
            "RefreshNurseSiteEvent",
            "ToggleInventorySwitchEvent",
            "RefreshInventoryEvent",
            "ToggleWorkOrderSwitchEvent",
            "RefreshWorkOrderEvent",
            "AppendCompletedAPI",
            "EmptyCompletedAPI",
            "SetQueryStatusEvent",
            "TogglePmWorkOrderSwitchEvent",
            "RefreshPmWorkOrderEvent",
            "PmWorkOrderFilterInitEvent",
            "SetPmWorkOrderParamtersEvent",
            "PmWorkOrderRowCountEvent",
            "OfflineState",
            "GlobalEvent",
            "TranslateEvent",
            "InitDioInstanceEvent",
            "InitUserEvent",
            "SetWarningEvent",
            "RemoveWarningByKey"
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
              "file": "lib/map_to_blocs/offline_bloc/bloc.dart",
              "lines": 608
            },
            {
              "file": "lib/map_to_blocs/server_bloc/bloc.dart",
              "lines": 569
            },
            {
              "file": "lib/map_to_blocs/global_bloc/bloc.dart",
              "lines": 419
            },
            {
              "file": "lib/map_to_blocs/offline_summary_bloc/part_bloc/asset_query_bloc.dart",
              "lines": 391
            },
            {
              "file": "lib/map_to_blocs/notification_bloc/bloc/bloc.dart",
              "lines": 345
            },
            {
              "file": "lib/map_to_blocs/offline_summary_bloc/bloc.dart",
              "lines": 297
            },
            {
              "file": "lib/map_to_blocs/offline_summary_bloc/part_bloc/inventory_bloc.dart",
              "lines": 256
            },
            {
              "file": "lib/map_to_blocs/offline_summary_bloc/part_bloc/nurse_site_bloc.dart",
              "lines": 219
            },
            {
              "file": "lib/map_to_blocs/notification_bloc/models/cm_extras/cm_extras.dart",
              "lines": 160
            },
            {
              "file": "lib/map_to_blocs/offline_summary_bloc/part_bloc/pm_order_bloc.dart",
              "lines": 159
            },
            {
              "file": "lib/map_to_blocs/offline_summary_bloc/part_bloc/work_order_bloc.dart",
              "lines": 132
            },
            {
              "file": "lib/map_to_blocs/login_bloc/bloc/bloc.dart",
              "lines": 123
            },
            {
              "file": "lib/map_to_blocs/global_bloc/state.dart",
              "lines": 117
            },
            {
              "file": "lib/map_to_blocs/offline_summary_bloc/event.dart",
              "lines": 105
            },
            {
              "file": "lib/map_to_blocs/offline_bloc/pm_work_order/query_params/index.dart",
              "lines": 89
            },
            {
              "file": "lib/map_to_blocs/offline_bloc/assets_query/query_params/query_params.dart",
              "lines": 83
            },
            {
              "file": "lib/map_to_blocs/offline_bloc/event.dart",
              "lines": 81
            },
            {
              "file": "lib/map_to_blocs/offline_bloc/state.dart",
              "lines": 76
            },
            {
              "file": "lib/map_to_blocs/notification_bloc/models/cm_extras/cm_extras.g.dart",
              "lines": 74
            },
            {
              "file": "lib/map_to_blocs/offline_bloc/pm_work_order/index.dart",
              "lines": 65
            },
            {
              "file": "lib/map_to_blocs/notification_bloc/bloc/event.dart",
              "lines": 55
            },
            {
              "file": "lib/map_to_blocs/global_bloc/event.dart",
              "lines": 54
            },
            {
              "file": "lib/map_to_blocs/offline_summary_bloc/state.dart",
              "lines": 52
            },
            {
              "file": "lib/map_to_blocs/offline_bloc/assets_query/assets_query.dart",
              "lines": 51
            },
            {
              "file": "lib/map_to_blocs/timer_bloc/bloc.dart",
              "lines": 42
            },
            {
              "file": "lib/map_to_blocs/server_bloc/state.dart",
              "lines": 37
            },
            {
              "file": "lib/map_to_blocs/news_bloc/bloc/bloc.dart",
              "lines": 36
            },
            {
              "file": "lib/map_to_blocs/notification_bloc/bloc/state.dart",
              "lines": 34
            },
            {
              "file": "lib/map_to_blocs/server_bloc/event.dart",
              "lines": 31
            },
            {
              "file": "lib/map_to_blocs/offline_summary_bloc/part_state/inventory.dart",
              "lines": 30
            },
            {
              "file": "lib/map_to_blocs/login_bloc/bloc/state.dart",
              "lines": 26
            },
            {
              "file": "lib/map_to_blocs/timer_bloc/state.dart",
              "lines": 26
            },
            {
              "file": "lib/map_to_blocs/login_bloc/bloc/event.dart",
              "lines": 24
            },
            {
              "file": "lib/map_to_blocs/offline_bloc/inventory/inventory.dart",
              "lines": 24
            },
            {
              "file": "lib/map_to_blocs/offline_bloc/nurse_site/nurse_site.dart",
              "lines": 24
            },
            {
              "file": "lib/map_to_blocs/offline_bloc/work_order/work_order.dart",
              "lines": 24
            },
            {
              "file": "lib/map_to_blocs/offline_summary_bloc/part_state/nurse_site.dart",
              "lines": 24
            },
            {
              "file": "lib/map_to_blocs/offline_bloc/assets_query/assets_query.g.dart",
              "lines": 22
            },
            {
              "file": "lib/map_to_blocs/offline_summary_bloc/part_state/assets_query.dart",
              "lines": 19
            },
            {
              "file": "lib/map_to_blocs/timer_bloc/event.dart",
              "lines": 15
            }
          ]
        }
      },
      {
        "name": "pages",
        "label": "pages",
        "dir": "lib/pages",
        "type": "功能目录",
        "file": "lib/pages/notification/index.dart",
        "lines": 195,
        "fileCount": 7,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "package:flutter",
            "package:flutter_bloc",
            "package:offline_solution",
            "package:flutter_screenutil",
            "package:flutter_treeview",
            "inventory",
            "nurse_site",
            "pm_work_order",
            "switch_container.dart",
            "work_order",
            "package:video_player",
            "package:flutter_staggered_animations",
            "package:flutter_staggered_grid_view",
            "package:url_launcher",
            "about_apm",
            "asset_report",
            "how_register",
            "offline_summary",
            "personal_info",
            "personal_setting"
          ],
          "elements": [
            "NotificationContainer",
            "CmExtras",
            "CommonRespository",
            "NotificationBloc",
            "OfflineBloc",
            "String",
            "AboutAPM",
            "Widget",
            "Duration",
            "WorkBench",
            "GlobalBloc",
            "ServerBloc",
            "HomeContent",
            "Map",
            "MaterialColor",
            "ProfileBody"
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
              "file": "lib/pages/workbench/js_bridge/audio/handler.dart",
              "lines": 204
            },
            {
              "file": "lib/pages/notification/index.dart",
              "lines": 195
            },
            {
              "file": "lib/pages/login/view/form.dart",
              "lines": 151
            },
            {
              "file": "lib/pages/home/home/about_apm/index.dart",
              "lines": 147
            },
            {
              "file": "lib/pages/workbench/index.dart",
              "lines": 146
            },
            {
              "file": "lib/pages/workbench/js_bridge/audio/js.dart",
              "lines": 145
            },
            {
              "file": "lib/pages/home/home/index.dart",
              "lines": 136
            },
            {
              "file": "lib/pages/notification/list.dart",
              "lines": 126
            },
            {
              "file": "lib/pages/profile/body/index.dart",
              "lines": 118
            },
            {
              "file": "lib/pages/home/gridview/tile.dart",
              "lines": 117
            },
            {
              "file": "lib/pages/home/news/index.dart",
              "lines": 100
            },
            {
              "file": "lib/pages/auth_wraper/main_content.dart/content.dart",
              "lines": 89
            },
            {
              "file": "lib/pages/workbench/js_bridge/audio/index.dart",
              "lines": 88
            },
            {
              "file": "lib/pages/login/view/components/short_key_login.dart",
              "lines": 71
            },
            {
              "file": "lib/pages/profile/body/cache_online/index.dart",
              "lines": 69
            },
            {
              "file": "lib/pages/home/container.dart",
              "lines": 68
            },
            {
              "file": "lib/pages/profile/body/bench_mode/index.dart",
              "lines": 67
            },
            {
              "file": "lib/pages/auth_wraper/auto_wraper.dart",
              "lines": 62
            },
            {
              "file": "lib/pages/workbench/js_bridge/image/handler.dart",
              "lines": 59
            },
            {
              "file": "lib/pages/home/home/how_register/index.dart",
              "lines": 55
            },
            {
              "file": "lib/pages/profile/body/offline_summary/results.dart",
              "lines": 45
            },
            {
              "file": "lib/pages/login/view/view.dart",
              "lines": 44
            },
            {
              "file": "lib/pages/workbench/js_bridge/setUserRes/handler.dart",
              "lines": 43
            },
            {
              "file": "lib/pages/splash/splash.dart",
              "lines": 42
            },
            {
              "file": "lib/pages/login/view/components/inkwellbutton.dart",
              "lines": 40
            },
            {
              "file": "lib/pages/profile/header/unlogin/index.dart",
              "lines": 40
            },
            {
              "file": "lib/pages/workbench/js_bridge/scanner/handler.dart",
              "lines": 40
            },
            {
              "file": "lib/pages/home/home/asset_report/index.dart",
              "lines": 39
            },
            {
              "file": "lib/pages/profile/header/logined/index.dart",
              "lines": 39
            },
            {
              "file": "lib/pages/profile/header/index.dart",
              "lines": 38
            },
            {
              "file": "lib/pages/auth_wraper/main_content.dart/background_hint.dart",
              "lines": 35
            },
            {
              "file": "lib/pages/profile/body/logout/index.dart",
              "lines": 35
            },
            {
              "file": "lib/pages/workbench/js_bridge/image/index.dart",
              "lines": 32
            },
            {
              "file": "lib/pages/login/view/title.dart",
              "lines": 29
            },
            {
              "file": "lib/pages/profile/body/short_code_login/index.dart",
              "lines": 28
            },
            {
              "file": "lib/pages/profile/index.dart",
              "lines": 28
            },
            {
              "file": "lib/pages/workbench/js_bridge/scanner/index.dart",
              "lines": 28
            },
            {
              "file": "lib/pages/notification/badge.dart",
              "lines": 23
            },
            {
              "file": "lib/pages/profile/body/about/index.dart",
              "lines": 23
            },
            {
              "file": "lib/pages/profile/body/connect_us/index.dart",
              "lines": 23
            }
          ]
        }
      },
      {
        "name": "task",
        "label": "任务管理",
        "dir": "lib/task",
        "type": "功能目录",
        "file": "lib/task/index.dart",
        "lines": 98,
        "fileCount": 7,
        "empty": "",
        "pattern": "detail",
        "patternLabel": "详情页",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "dart:convert",
            "dart:io",
            "package:mime",
            "package:offline_solution",
            "package:path",
            "asset_query_task.dart",
            "inventory_task.dart",
            "nurse_site_task.dart",
            "pm_work_order.dart",
            "work_order.dart",
            "package:dio",
            "package:http_parser",
            "sync_task.dart"
          ],
          "elements": [
            "String",
            "Map",
            "List",
            "TaskType",
            "SyncTask"
          ],
          "props": [],
          "state": [],
          "apis": [
            "fetch"
          ],
          "functions": [],
          "classes": [],
          "routes": [],
          "sections": [],
          "entries": [],
          "libs": [],
          "assets": [],
          "dirFiles": [
            {
              "file": "lib/task/work_order.dart",
              "lines": 543
            },
            {
              "file": "lib/task/pm_work_order.dart",
              "lines": 528
            },
            {
              "file": "lib/task/nurse_site_task.dart",
              "lines": 350
            },
            {
              "file": "lib/task/sync_task.dart",
              "lines": 209
            },
            {
              "file": "lib/task/inventory_task.dart",
              "lines": 186
            },
            {
              "file": "lib/task/asset_query_task.dart",
              "lines": 143
            },
            {
              "file": "lib/task/index.dart",
              "lines": 98
            }
          ]
        }
      },
      {
        "name": "widgets",
        "label": "widgets",
        "dir": "lib/widgets",
        "type": "功能目录",
        "file": "lib/widgets/scan/index.dart",
        "lines": 192,
        "fileCount": 7,
        "empty": "",
        "pattern": "detail",
        "patternLabel": "详情页",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "package:flutter",
            "package:flutter_bloc",
            "package:flutter_screenutil",
            "package:image_picker",
            "package:mobile_scanner",
            "package:offline_solution",
            "package:permission_handler",
            "swipe.dart",
            "dart:async",
            "dart:math",
            "dart:ui",
            "package:image",
            "dart:io",
            "package:webview_flutter",
            "package:flutter_markdown",
            "package:flutter_downloader",
            "package:path_provider",
            "package:url_launcher"
          ],
          "elements": [
            "BarcodeScannerWithController",
            "String",
            "CommonRespository",
            "TextSpan",
            "Signature",
            "WebViewController",
            "JavascriptHandler",
            "WebContainer",
            "JavascriptChannel",
            "InputForm",
            "T",
            "Widget",
            "TextFrom"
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
              "file": "lib/widgets/signature.dart",
              "lines": 467
            },
            {
              "file": "lib/widgets/webview.dart",
              "lines": 232
            },
            {
              "file": "lib/widgets/scan/index.dart",
              "lines": 192
            },
            {
              "file": "lib/widgets/input_form.dart",
              "lines": 189
            },
            {
              "file": "lib/widgets/update_version_alert.dart",
              "lines": 147
            },
            {
              "file": "lib/widgets/textform.dart",
              "lines": 139
            },
            {
              "file": "lib/widgets/modal.dart",
              "lines": 128
            },
            {
              "file": "lib/widgets/image_picker.dart",
              "lines": 116
            },
            {
              "file": "lib/widgets/infinite_scroll.dart",
              "lines": 103
            },
            {
              "file": "lib/widgets/alert.dart",
              "lines": 93
            },
            {
              "file": "lib/widgets/tree_view_select.dart",
              "lines": 90
            },
            {
              "file": "lib/widgets/datetime_picker.dart",
              "lines": 80
            },
            {
              "file": "lib/widgets/photo_info.dart",
              "lines": 79
            },
            {
              "file": "lib/widgets/slideable.dart",
              "lines": 78
            },
            {
              "file": "lib/widgets/column_item.dart",
              "lines": 66
            },
            {
              "file": "lib/widgets/order_card.dart",
              "lines": 63
            },
            {
              "file": "lib/widgets/row_item.dart",
              "lines": 57
            },
            {
              "file": "lib/widgets/common_dropdown.dart",
              "lines": 54
            },
            {
              "file": "lib/widgets/scan/swipe.dart",
              "lines": 41
            },
            {
              "file": "lib/widgets/time_picker.dart",
              "lines": 38
            },
            {
              "file": "lib/widgets/expandable_with_controller.dart",
              "lines": 35
            },
            {
              "file": "lib/widgets/icon_text.dart",
              "lines": 29
            },
            {
              "file": "lib/widgets/datenullable_text.dart",
              "lines": 28
            },
            {
              "file": "lib/widgets/preview_file.dart",
              "lines": 25
            },
            {
              "file": "lib/widgets/avoid_over_lapping.dart",
              "lines": 15
            },
            {
              "file": "lib/widgets/scan/scan_object/scan_object.dart",
              "lines": 10
            }
          ]
        }
      },
      {
        "name": "icons",
        "label": "icons",
        "dir": "web/icons",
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
              "file": "web/icons/Icon-maskable-512.png",
              "lines": 33
            },
            {
              "file": "web/icons/Icon-maskable-192.png",
              "lines": 27
            },
            {
              "file": "web/icons/Icon-192.png",
              "lines": 20
            },
            {
              "file": "web/icons/Icon-512.png",
              "lines": 17
            }
          ]
        }
      },
      {
        "name": "splash",
        "label": "splash",
        "dir": "web/splash",
        "type": "功能目录",
        "file": "web/splash/splash.js",
        "lines": 8,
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
          "dirFiles": [
            {
              "file": "web/splash/img/dark-3x.png",
              "lines": 364
            },
            {
              "file": "web/splash/img/light-3x.png",
              "lines": 364
            },
            {
              "file": "web/splash/img/dark-4x.png",
              "lines": 330
            },
            {
              "file": "web/splash/img/light-4x.png",
              "lines": 330
            },
            {
              "file": "web/splash/img/dark-2x.png",
              "lines": 141
            },
            {
              "file": "web/splash/img/light-2x.png",
              "lines": 141
            },
            {
              "file": "web/splash/img/dark-1x.png",
              "lines": 46
            },
            {
              "file": "web/splash/img/light-1x.png",
              "lines": 46
            },
            {
              "file": "web/splash/style.css",
              "lines": 44
            },
            {
              "file": "web/splash/splash.js",
              "lines": 8
            }
          ]
        }
      },
      {
        "name": "android_preprod_to_prod.js",
        "label": "android preprod to prod",
        "dir": "android_preprod_to_prod.js",
        "type": "单页",
        "file": "android_preprod_to_prod.js",
        "lines": 54,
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
            "esdk-obs-nodejs",
            "readline"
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
        "name": "appid_config.js",
        "label": "配置中心",
        "dir": "appid_config.js",
        "type": "单页",
        "file": "appid_config.js",
        "lines": 91,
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
        "name": "upload_to_obs.js",
        "label": "文件管理",
        "dir": "upload_to_obs.js",
        "type": "单页",
        "file": "upload_to_obs.js",
        "lines": 140,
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
            "esdk-obs-nodejs",
            "path",
            "fs",
            "child_process"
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
      "imports": [
        "package:intl",
        "intl",
        "dart:async",
        "messages_en.dart",
        "messages_zh.dart",
        "query_params",
        "package:bloc_concurrency",
        "assets_query",
        "dart:io",
        "dart:typed_data",
        "package:audio_session",
        "package:flutter_easyloading",
        "package:flutter_sound",
        "package:http_parser",
        "package:mime",
        "package:open_file",
        "package:path",
        "package:path_provider",
        "esdk-obs-nodejs",
        "readline",
        "path",
        "fs",
        "child_process"
      ],
      "elements": [
        "ProfileBody",
        "WorkBench",
        "NavigatorState",
        "BatchMsg",
        "OfflineEvent",
        "ToggleOfflineSwitchEvent",
        "ToggleCacheOnlineSwitchEvent",
        "ToggleAssetsQuerySwitchEvent",
        "AssetQueryFilterInitEvent",
        "SetAssetQueryParamtersEvent",
        "QueryAssetRowCountEvent",
        "RefreshAssetsQueryEvent",
        "InitOfflineStateEvent",
        "ToggleNurseSiteSwitchEvent",
        "RefreshNurseSiteEvent",
        "ToggleInventorySwitchEvent",
        "RefreshInventoryEvent",
        "ToggleWorkOrderSwitchEvent",
        "RefreshWorkOrderEvent",
        "AppendCompletedAPI",
        "EmptyCompletedAPI",
        "SetQueryStatusEvent",
        "TogglePmWorkOrderSwitchEvent",
        "RefreshPmWorkOrderEvent",
        "PmWorkOrderFilterInitEvent",
        "SetPmWorkOrderParamtersEvent",
        "PmWorkOrderRowCountEvent",
        "OfflineState",
        "GlobalEvent",
        "TranslateEvent",
        "InitDioInstanceEvent",
        "InitUserEvent",
        "SetWarningEvent"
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
        "file": "lib/pages/auth_wraper/main_content.dart/header_info/bar_btn/index.dart",
        "lines": 90
      },
      {
        "file": "lib/pages/auth_wraper/main_content.dart/content.dart",
        "lines": 89
      },
      {
        "file": "lib/pages/auth_wraper/auto_wraper.dart",
        "lines": 62
      },
      {
        "file": "lib/pages/auth_wraper/main_content.dart/background_hint.dart",
        "lines": 35
      },
      {
        "file": "lib/pages/auth_wraper/main_content.dart/header_info/setModelOfOfflineJs.dart",
        "lines": 20
      },
      {
        "file": "lib/pages/auth_wraper/main_content.dart/bottom_info/index.dart",
        "lines": 15
      },
      {
        "file": "lib/pages/empty/empty.dart",
        "lines": 13
      },
      {
        "file": "lib/pages/home/home/about_apm/index.dart",
        "lines": 147
      },
      {
        "file": "lib/pages/home/home/index.dart",
        "lines": 136
      },
      {
        "file": "lib/pages/home/gridview/tile.dart",
        "lines": 117
      },
      {
        "file": "lib/pages/home/news/index.dart",
        "lines": 100
      },
      {
        "file": "lib/pages/home/container.dart",
        "lines": 68
      },
      {
        "file": "lib/pages/home/home/how_register/index.dart",
        "lines": 55
      },
      {
        "file": "lib/pages/home/home/asset_report/index.dart",
        "lines": 39
      },
      {
        "file": "lib/pages/login/view/form.dart",
        "lines": 151
      },
      {
        "file": "lib/pages/login/view/components/short_key_login.dart",
        "lines": 71
      },
      {
        "file": "lib/pages/login/view/view.dart",
        "lines": 44
      },
      {
        "file": "lib/pages/login/view/components/inkwellbutton.dart",
        "lines": 40
      },
      {
        "file": "lib/pages/login/view/title.dart",
        "lines": 29
      },
      {
        "file": "lib/pages/login/view/components/container.dart",
        "lines": 14
      },
      {
        "file": "lib/pages/login/view/components/a.dart",
        "lines": 3
      },
      {
        "file": "lib/pages/notification/index.dart",
        "lines": 195
      },
      {
        "file": "lib/pages/notification/list.dart",
        "lines": 126
      },
      {
        "file": "lib/pages/notification/badge.dart",
        "lines": 23
      },
      {
        "file": "lib/pages/notification/header.dart",
        "lines": 21
      },
      {
        "file": "lib/pages/notification/setModelOfOfflineJs.dart",
        "lines": 20
      },
      {
        "file": "lib/pages/profile/body/personal_setting/body/index.dart",
        "lines": 162
      },
      {
        "file": "lib/pages/profile/body/index.dart",
        "lines": 118
      },
      {
        "file": "lib/pages/profile/body/personal_info/body/index.dart",
        "lines": 97
      },
      {
        "file": "lib/pages/profile/body/offline_summary/body/task_item.dart",
        "lines": 87
      },
      {
        "file": "lib/pages/profile/body/personal_setting/body/api_loading.dart",
        "lines": 86
      },
      {
        "file": "lib/pages/profile/body/personal_setting/body/switch_container.dart",
        "lines": 86
      },
      {
        "file": "lib/pages/profile/body/personal_info/body/item_title.dart",
        "lines": 70
      },
      {
        "file": "lib/pages/profile/body/cache_online/index.dart",
        "lines": 69
      },
      {
        "file": "lib/pages/profile/body/bench_mode/index.dart",
        "lines": 67
      },
      {
        "file": "lib/pages/profile/body/offline_summary/results.dart",
        "lines": 45
      },
      {
        "file": "lib/pages/profile/header/unlogin/index.dart",
        "lines": 40
      },
      {
        "file": "lib/pages/profile/header/logined/index.dart",
        "lines": 39
      },
      {
        "file": "lib/pages/profile/header/index.dart",
        "lines": 38
      },
      {
        "file": "lib/pages/profile/body/logout/index.dart",
        "lines": 35
      },
      {
        "file": "lib/pages/profile/body/offline_summary/body/index.dart",
        "lines": 30
      },
      {
        "file": "lib/pages/profile/body/short_code_login/index.dart",
        "lines": 28
      },
      {
        "file": "lib/pages/profile/index.dart",
        "lines": 28
      },
      {
        "file": "lib/pages/profile/body/about/index.dart",
        "lines": 23
      },
      {
        "file": "lib/pages/profile/body/connect_us/index.dart",
        "lines": 23
      },
      {
        "file": "lib/pages/profile/body/offline_summary/index.dart",
        "lines": 23
      },
      {
        "file": "lib/pages/profile/body/personal_info/index.dart",
        "lines": 23
      },
      {
        "file": "lib/pages/profile/body/personal_setting/index.dart",
        "lines": 23
      },
      {
        "file": "lib/pages/profile/body/switch_account/index.dart",
        "lines": 23
      },
      {
        "file": "lib/pages/splash/splash.dart",
        "lines": 42
      },
      {
        "file": "lib/pages/workbench/js_bridge/audio/handler.dart",
        "lines": 204
      },
      {
        "file": "lib/pages/workbench/index.dart",
        "lines": 146
      },
      {
        "file": "lib/pages/workbench/js_bridge/audio/js.dart",
        "lines": 145
      },
      {
        "file": "lib/pages/workbench/js_bridge/audio/index.dart",
        "lines": 88
      },
      {
        "file": "lib/pages/workbench/js_bridge/image/handler.dart",
        "lines": 59
      },
      {
        "file": "lib/pages/workbench/js_bridge/setUserRes/handler.dart",
        "lines": 43
      },
      {
        "file": "lib/pages/workbench/js_bridge/scanner/handler.dart",
        "lines": 40
      },
      {
        "file": "lib/pages/workbench/js_bridge/image/index.dart",
        "lines": 32
      },
      {
        "file": "lib/pages/workbench/js_bridge/scanner/index.dart",
        "lines": 28
      },
      {
        "file": "lib/pages/workbench/js_bridge/image/js.dart",
        "lines": 22
      }
    ],
    "confidence": 0,
    "aliases": [
      {
        "key": "sample-app::lib",
        "name": "lib",
        "label": "lib",
        "path": "",
        "dir": "",
        "modules": 7
      },
      {
        "key": "sample-app::web",
        "name": "web",
        "label": "web",
        "path": "",
        "dir": "",
        "modules": 2
      },
      {
        "key": "sample-app::android_preprod_to_prod.js",
        "name": "android_preprod_to_prod.js",
        "label": "android_preprod_to_prod.js",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "sample-app::appid_config.js",
        "name": "appid_config.js",
        "label": "appid_config.js",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "sample-app::upload_to_obs.js",
        "name": "upload_to_obs.js",
        "label": "upload_to_obs.js",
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
export const SAMPLEAPP_BY_PATTERN = SAMPLEAPP_DOMAINS.reduce((acc, d) => {
  const key = d.patternLabel || '通用页面'
  if (!acc[key]) acc[key] = []
  acc[key].push(d)
  return acc
}, {})

/** 查单个业务域（按 key） */
export function SAMPLEAPP_findDomain(key) {
  return SAMPLEAPP_DOMAINS.find((d) => d.key === key) || null
}

export default {
  project: SAMPLEAPP_PROJECT,
  domains: SAMPLEAPP_DOMAINS,
  byPattern: SAMPLEAPP_BY_PATTERN,
}
