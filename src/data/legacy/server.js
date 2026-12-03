/**
 * data/legacy/server.js · server 存量功能内容层
 * ===============================================================
 * 脱敏重实现自存量项目 server（React / Webpack / Express）。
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
export const SERVER_PROJECT = {
  name: "server",
  slug: "server",
  stack: ["React","Webpack","Express"],
  source: "front-end",
  sourceLabel: "前端项目库",
  description: "A highly scalable, offline-first foundation with the best DX and a focus on performance and best practices",
  domainCount: 3,
  moduleCount: 15,
}

/** 业务域清单：每个域是一张能筛选、能增删改的表 */
export const SERVER_DOMAINS = [
  {
    "key": "server::app/containers/App",
    "label": "App",
    "name": "app/containers/App",
    "page": {
      "path": "/app",
      "rawPath": "/app",
      "name": "App",
      "kind": "other",
      "dir": "app/containers/App",
      "from": "dir",
      "content": {
        "labels": [
          "网络连接",
          "没有网络"
        ],
        "stateKeys": [
          "get_config_err",
          "configData",
          "outSideColorInfoData",
          "engineModelList",
          "engine",
          "outSideSelectColorIndex",
          "outSideColor",
          "engineSelectIndex",
          "engineSelect",
          "inSideSelectColorIndex",
          "insideColor",
          "insideColors",
          "engineLine",
          "engineLineIndex",
          "packages",
          "selectPackage",
          "outSideCar",
          "config_header_isopen",
          "rea",
          "reasonTitle",
          "reason"
        ],
        "actions": [
          "GET_CONFIG_ACTION",
          "ADD_PACKAGE_ACTION",
          "CHANGE_CAR_ACTION",
          "CHANGE_HEADER_OPEN_ACTION",
          "CHANGE_INSIDE_ARRAY_ACTION"
        ],
        "enums": [
          "YOUR_ACTION_CONSTANT",
          "GET_CONFIG_ACTION_ERR",
          "GET_CONFIG_ACTION_SUCC",
          "CONFIG_DATA",
          "GET_COLORINFO",
          "CONFIG_ENGINE_LINE_LIST",
          "CONFIG_ENGINE",
          "INIT_OUTSIDE_COLOR",
          "INIT_INSIDE_COLOR",
          "INIT_ENGINE",
          "CHANGE_OUTSIDE_INDEX",
          "CHANGE_OUT_COLOR",
          "CHANGE_ENGINE_INDEX",
          "CHANGE_ENGINE",
          "CHANGE_ENGINE_LINE",
          "CHANGE_ENGINE_LINE_INDEX",
          "CHANGE_INSIDE_COLOR",
          "CHANGE_INSIDE_COLOR_INDEX",
          "INIT_INSIDE_COLORS",
          "INIT_PACKAGES",
          "INIT_SELECT_PACKAGES",
          "RESET_CAR_CONFIG"
        ],
        "actionFns": [
          "getEngineListAction",
          "getEngineAction",
          "initOutsideColorAction",
          "initInsideColorAction",
          "initEngineAction",
          "changeOutSideIndexAction",
          "changeOutSideColorAction",
          "changeEngineIndexAction",
          "changeEngineAction",
          "changeEngineLineAction",
          "changeEngineLineIndexAction",
          "changeInsideColorAction",
          "changeInsideColorIndexAction",
          "updatePackageAction",
          "changeCarAction",
          "changeHeaderOpenAction",
          "changeInsideArrayAction",
          "initConfigData",
          "getConfigData",
          "getConfigurationSuccAction",
          "getConfigurationErrAction",
          "getConfigurationAction",
          "getColorInfo",
          "initInsideColorInfo",
          "initPackages",
          "initSelectPackages",
          "resetCarConfig"
        ],
        "components": [
          {
            "name": "Offline",
            "from": "../../components/Offline"
          },
          {
            "name": "PageTitle",
            "from": "../../components/PageTitle"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "App",
        "label": "App",
        "dir": "app/containers/App",
        "type": "功能目录",
        "file": "app/containers/App/index.js",
        "lines": 30,
        "fileCount": 5,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "App",
            "YOUR_ACTION_CONSTANT",
            "DEFAULT_LOCALE",
            "default",
            "makeSelectLocation"
          ],
          "imports": [
            "react",
            "react-router-dom",
            "containers",
            "enzyme",
            "immutable",
            "reselect"
          ],
          "elements": [
            "Switch",
            "Route",
            "App"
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
              "file": "app/containers/App/index.js",
              "lines": 30
            },
            {
              "file": "app/containers/App/tests/selectors.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/App/tests/index.test.js",
              "lines": 15
            },
            {
              "file": "app/containers/App/constants.js",
              "lines": 13
            },
            {
              "file": "app/containers/App/selectors.js",
              "lines": 13
            }
          ]
        }
      },
      {
        "name": "app",
        "label": "app",
        "dir": "app/app",
        "type": "单页组件",
        "file": "app/app.js",
        "lines": 99,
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
            "react",
            "react-dom",
            "react-redux",
            "react-router-redux",
            "history",
            "containers",
            "babel-polyfill",
            "sanitize.css",
            "!file-loader?name=[name].[ext]!.",
            "file-loader?name=[name].[ext]!."
          ],
          "elements": [
            "Provider",
            "LanguageProvider",
            "ConnectedRouter",
            "App"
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
      "exports": [
        "App",
        "YOUR_ACTION_CONSTANT",
        "DEFAULT_LOCALE",
        "default",
        "makeSelectLocation"
      ],
      "imports": [
        "react",
        "react-router-dom",
        "containers",
        "enzyme",
        "immutable",
        "reselect",
        "react-dom",
        "react-redux",
        "react-router-redux",
        "history",
        "babel-polyfill",
        "sanitize.css",
        "!file-loader?name=[name].[ext]!.",
        "file-loader?name=[name].[ext]!."
      ],
      "elements": [
        "Switch",
        "Route",
        "App",
        "Provider",
        "LanguageProvider",
        "ConnectedRouter"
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
        "file": "app/containers/App/index.js",
        "lines": 30
      },
      {
        "file": "app/containers/App/tests/selectors.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/App/tests/index.test.js",
        "lines": 15
      },
      {
        "file": "app/containers/App/constants.js",
        "lines": 13
      },
      {
        "file": "app/containers/App/selectors.js",
        "lines": 13
      }
    ],
    "confidence": 0
  },
  {
    "key": "server::app/containers/HomePage",
    "label": "HomePage",
    "name": "app/containers/HomePage",
    "page": {
      "path": "/homepage",
      "rawPath": "/homepage",
      "name": "HomePage",
      "kind": "home",
      "dir": "app/containers/HomePage",
      "from": "dir",
      "content": {
        "labels": [
          "定制爱车",
          "快捷订车",
          "数字展厅",
          "当期特惠",
          "车品",
          "保养",
          "金融",
          "保险",
          "延保",
          "两厢车",
          "三厢车",
          "原厂车品",
          "保险和增值服务",
          "没找到想要的？",
          "探索全部原厂车品",
          "探索全部保险和增值服务",
          "订金价格",
          "加入成功",
          "SUV",
          "MPV",
          "取消"
        ],
        "stateKeys": [
          "swipeResult",
          "swipeResult.res",
          "bannerResult",
          "bannerResult.res",
          "topSalesResult",
          "topSalesResult.res",
          "shopCarCount",
          "shopCarCount.res",
          "LocationResult",
          "LocationResult.res",
          "carlist",
          "carlist.res",
          "insurancelist",
          "insurancelist.res",
          "res",
          "err",
          "recommendList",
          "name",
          "imgUrl",
          "linkUrl",
          "typeList",
          "tabList",
          "type",
          "tabSelected",
          "originalMessage",
          "servicesMessage",
          "wantMessage",
          "expolreMessage",
          "valueaddMessage",
          "depositMessage",
          "joinsuccessfullyMessage",
          "cancelMessage"
        ],
        "actions": [
          "DEFAULT_ACTION",
          "LOAD_API_SWIPE_ACTION",
          "LOAD_API_SWIPE_DONE_ACTION",
          "LOAD_API_BANNER_ACTION",
          "LOAD_API_BANNER_DONE_ACTION",
          "LOAD_API_TOPSALES_ACTION",
          "LOAD_API_TOPSALES_DONE_ACTION",
          "LOAD_API_ERROR_ACTION",
          "LOCATION_ACTION",
          "LOCATION_DONE_ACTION",
          "HOME_CARLIST_ACTION",
          "HOME_CARLIST_DONE_ACTION",
          "HOME_INSURANCE_ACTION",
          "HOME_INSURANCE_DONE_ACTION"
        ],
        "enums": [
          "LOAD_SHOPCART_COUNT",
          "GET_SHOPCART_COUNT"
        ],
        "actionFns": [
          "loadShopcartCount",
          "getShopcartCount",
          "defaultAction",
          "loadSwipeApiAction",
          "loadSwipeApiDoneAction",
          "loadBannerApiAction",
          "loadBannerApiDoneAction",
          "loadTopSalesApiAction",
          "loadTopSalesApiDoneAction",
          "locationAction",
          "locationDoneAction",
          "loadApiErrorAction",
          "loadCarListAction",
          "loadCarListDoneAction",
          "loadInsuranceAction",
          "loadInsuranceDoneAction"
        ],
        "components": [
          {
            "name": "LoadingIndicator",
            "from": "../../components/LoadingIndicator"
          },
          {
            "name": "HomePageSwiper",
            "from": "../../components/HomePageSwiper"
          },
          {
            "name": "Header",
            "from": "../../components/Header"
          },
          {
            "name": "PageTitle",
            "from": "../../components/PageTitle"
          },
          {
            "name": "Copyright",
            "from": "../../components/Copyright"
          },
          {
            "name": "recordLog",
            "from": "../../config/recordLog.json"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "HomePage",
        "label": "HomePage",
        "dir": "app/containers/HomePage",
        "type": "功能目录",
        "file": "app/containers/HomePage/index.js",
        "lines": 26,
        "fileCount": 4,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "HomePage",
            "default"
          ],
          "imports": [
            "react",
            "react-intl",
            "enzyme",
            "react-loadable"
          ],
          "elements": [
            "FormattedMessage",
            "HomePage"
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
              "file": "app/containers/HomePage/index.js",
              "lines": 26
            },
            {
              "file": "app/containers/HomePage/tests/index.test.js",
              "lines": 18
            },
            {
              "file": "app/containers/HomePage/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/HomePage/Loadable.js",
              "lines": 10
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
      "exports": [
        "HomePage",
        "default"
      ],
      "imports": [
        "react",
        "react-intl",
        "enzyme",
        "react-loadable"
      ],
      "elements": [
        "FormattedMessage",
        "HomePage"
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
        "file": "app/containers/HomePage/index.js",
        "lines": 26
      },
      {
        "file": "app/containers/HomePage/tests/index.test.js",
        "lines": 18
      },
      {
        "file": "app/containers/HomePage/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/HomePage/Loadable.js",
        "lines": 10
      }
    ],
    "confidence": 0
  },
  {
    "key": "server::Changelog.md",
    "label": "源码档案",
    "name": "源码档案",
    "page": null,
    "modules": [
      {
        "name": "Changelog.md",
        "label": "Changelog（文档）",
        "dir": "Changelog.md",
        "type": "文档",
        "file": "Changelog.md",
        "lines": 198,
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
            "List"
          ],
          "props": [],
          "state": [],
          "apis": [],
          "functions": [],
          "classes": [],
          "routes": [],
          "sections": [
            "Changelog",
            "3.5 September 2017",
            "News",
            "Breaking",
            "Main",
            "Other Updates"
          ],
          "entries": [
            "Static output designed for CDN and edge caches",
            "Extreme Developer Ergonomics",
            "Parallelized Tests",
            "DLL manifest in development for blazing rebuilds",
            "Scaffolding tools",
            "Pre-baked i18n support",
            "Low level tooling that gives developer complete control",
            "**Upgrade React Router to v4.x.x** (@anuraaga, @Dattaya, et al)",
            "Use React-Loadable for data lifecycle management",
            "Refactor `asyncInjectors`: improve code splitting/saga management",
            "For a complete overview of changes, please see #1746",
            "**Upgrade React to v15.6** (@g0ddish)",
            "**Upgrade Webpack and related dependencies to v3.x.x** (@KarandikarMihir)",
            "**Upgrade `styled-components` to v2.x.x** (@justingreenberg)",
            "Replace `babel-preset-hmre` with vanilla Webpack HMR (@Dattaya)",
            "Serve Dlls via `add-asset-html-webpack-plugin` (@skidding)",
            "Migrate from `React.PropTypes` to `prop-types` (@dennybiasioll",
            "Add Stateless Functions to Container generator (@outdooricon)",
            "Change development sourcemap style (@samit4me)",
            "Create new documentation for dependency updates (@gihrig)"
          ],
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
        "lines": 51,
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
            "Contributor Code of Conduct"
          ],
          "entries": [
            "The use of sexualized language or imagery",
            "Personal attacks",
            "Trolling or insulting/derogatory comments",
            "Public or private harassment",
            "Publishing other's private information, such as physical or electronic",
            "Other unethical or unprofessional conduct"
          ],
          "libs": [],
          "assets": [],
          "dirFiles": []
        }
      },
      {
        "name": "CONTRIBUTING.md",
        "label": "CONTRIBUTING（文档）",
        "dir": "CONTRIBUTING.md",
        "type": "文档",
        "file": "CONTRIBUTING.md",
        "lines": 134,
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
            "Contributing to react-boilerplate",
            "Using the issue tracker",
            "Bug reports",
            "Feature requests",
            "Pull requests"
          ],
          "entries": [
            "**Use the GitHub issue search** &mdash; check if the issue has already been reported.",
            "**Check if the issue has been fixed** &mdash; try to reproduce it using the latest `master` or development branch in the repository.",
            "**Isolate the problem** &mdash; ideally create a [reduced test case](https://css-tricks.com/reduced-test-cases/) and a live example."
          ],
          "libs": [],
          "assets": [],
          "dirFiles": []
        }
      },
      {
        "name": "LICENSE.md",
        "label": "LICENSE（文档）",
        "dir": "LICENSE.md",
        "type": "文档",
        "file": "LICENSE.md",
        "lines": 22,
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
        "name": "configureStore",
        "label": "配置中心",
        "dir": "app/configureStore",
        "type": "单页组件",
        "file": "app/configureStore.js",
        "lines": 61,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "configureStore",
            "default"
          ],
          "imports": [
            "redux",
            "immutable",
            "react-router-redux",
            "redux-saga"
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
        "name": "containers",
        "label": "containers",
        "dir": "app/containers",
        "type": "功能目录",
        "file": "app/containers/LanguageProvider/tests/index.test.js",
        "lines": 50,
        "fileCount": 7,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "LanguageProvider",
            "App",
            "HomePage",
            "NotFound",
            "default"
          ],
          "imports": [
            "react",
            "enzyme",
            "react-intl",
            "react-redux",
            "react-router-dom",
            "prop-types",
            "reselect",
            "containers"
          ],
          "elements": [
            "LanguageProvider",
            "ConnectedLanguageProvider",
            "Provider",
            "FormattedMessage",
            "IntlProvider",
            "Switch",
            "Route",
            "HomePage",
            "NotFoundPage"
          ],
          "props": [
            "locale",
            "messages",
            "children"
          ],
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
              "file": "app/containers/LanguageProvider/tests/index.test.js",
              "lines": 50
            },
            {
              "file": "app/containers/LanguageProvider/index.js",
              "lines": 46
            },
            {
              "file": "app/containers/LanguageProvider/reducer.js",
              "lines": 31
            },
            {
              "file": "app/containers/App/index.js",
              "lines": 30
            },
            {
              "file": "app/containers/HomePage/index.js",
              "lines": 26
            },
            {
              "file": "app/containers/NotFoundPage/index.js",
              "lines": 26
            },
            {
              "file": "app/containers/LanguageProvider/selectors.js",
              "lines": 21
            },
            {
              "file": "app/containers/LanguageProvider/tests/reducer.test.js",
              "lines": 21
            },
            {
              "file": "app/containers/LanguageProvider/tests/actions.test.js",
              "lines": 20
            },
            {
              "file": "app/containers/HomePage/tests/index.test.js",
              "lines": 18
            },
            {
              "file": "app/containers/NotFoundPage/tests/index.test.js",
              "lines": 18
            },
            {
              "file": "app/containers/LanguageProvider/actions.js",
              "lines": 17
            },
            {
              "file": "app/containers/App/tests/selectors.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/LanguageProvider/tests/selectors.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/App/tests/index.test.js",
              "lines": 15
            },
            {
              "file": "app/containers/HomePage/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/NotFoundPage/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/App/constants.js",
              "lines": 13
            },
            {
              "file": "app/containers/App/selectors.js",
              "lines": 13
            },
            {
              "file": "app/containers/HomePage/Loadable.js",
              "lines": 10
            },
            {
              "file": "app/containers/NotFoundPage/Loadable.js",
              "lines": 10
            },
            {
              "file": "app/containers/LanguageProvider/constants.js",
              "lines": 9
            }
          ]
        }
      },
      {
        "name": "global-styles",
        "label": "global styles",
        "dir": "app/global-styles",
        "type": "单页组件",
        "file": "app/global-styles.js",
        "lines": 31,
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
            "styled-components"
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
        "name": "translations",
        "label": "translations",
        "dir": "app/translations",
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
              "file": "app/translations/en.json",
              "lines": 2
            }
          ]
        }
      },
      {
        "name": "internals",
        "label": "internals",
        "dir": "internals",
        "type": "子工程",
        "file": "internals/generators/container/index.js",
        "lines": 171,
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
            "child_process",
            "path",
            "lodash",
            "glob",
            "babel-core",
            "shelljs",
            "webpack",
            "html-webpack-plugin",
            "add-asset-html-webpack-plugin",
            "circular-dependency-plugin"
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
              "file": "internals/generators/container/index.js",
              "lines": 171
            },
            {
              "file": "internals/scripts/extract-intl.js",
              "lines": 161
            },
            {
              "file": "internals/webpack/webpack.dev.babel.js",
              "lines": 133
            },
            {
              "file": "internals/scripts/setup.js",
              "lines": 128
            },
            {
              "file": "internals/webpack/webpack.base.babel.js",
              "lines": 118
            },
            {
              "file": "internals/scripts/generate-templates-for-linting.js",
              "lines": 94
            },
            {
              "file": "internals/generators/language/index.js",
              "lines": 92
            },
            {
              "file": "internals/generators/component/index.js",
              "lines": 91
            },
            {
              "file": "internals/generators/container/class.js.hbs",
              "lines": 90
            },
            {
              "file": "internals/generators/container/stateless.js.hbs",
              "lines": 88
            },
            {
              "file": "internals/webpack/webpack.prod.babel.js",
              "lines": 76
            },
            {
              "file": "internals/generators/container/index.js.hbs",
              "lines": 63
            },
            {
              "file": "internals/scripts/clean.js",
              "lines": 58
            },
            {
              "file": "internals/config.js",
              "lines": 57
            },
            {
              "file": "internals/scripts/dependencies.js",
              "lines": 47
            },
            {
              "file": "internals/webpack/webpack.dll.babel.js",
              "lines": 41
            },
            {
              "file": "internals/generators/component/class.js.hbs",
              "lines": 32
            },
            {
              "file": "internals/generators/component/stateless.js.hbs",
              "lines": 30
            },
            {
              "file": "internals/generators/index.js",
              "lines": 27
            },
            {
              "file": "internals/generators/container/selectors.js.hbs",
              "lines": 26
            },
            {
              "file": "internals/scripts/helpers/progress.js",
              "lines": 26
            },
            {
              "file": "internals/generators/container/reducer.js.hbs",
              "lines": 24
            },
            {
              "file": "internals/scripts/analyze.js",
              "lines": 24
            },
            {
              "file": "internals/generators/container/actions.test.js.hbs",
              "lines": 19
            },
            {
              "file": "internals/generators/utils/componentExists.js",
              "lines": 18
            },
            {
              "file": "internals/generators/container/actions.js.hbs",
              "lines": 16
            },
            {
              "file": "internals/generators/container/saga.test.js.hbs",
              "lines": 16
            },
            {
              "file": "internals/generators/component/messages.js.hbs",
              "lines": 14
            },
            {
              "file": "internals/generators/container/messages.js.hbs",
              "lines": 14
            },
            {
              "file": "internals/generators/component/loadable.js.hbs",
              "lines": 13
            },
            {
              "file": "internals/scripts/helpers/checkmark.js",
              "lines": 12
            },
            {
              "file": "internals/scripts/helpers/xmark.js",
              "lines": 12
            },
            {
              "file": "internals/generators/component/test.js.hbs",
              "lines": 11
            },
            {
              "file": "internals/generators/container/test.js.hbs",
              "lines": 11
            },
            {
              "file": "internals/generators/container/reducer.test.js.hbs",
              "lines": 10
            },
            {
              "file": "internals/generators/container/selectors.test.js.hbs",
              "lines": 9
            },
            {
              "file": "internals/scripts/npmcheckversion.js",
              "lines": 9
            },
            {
              "file": "internals/generators/container/constants.js.hbs",
              "lines": 8
            },
            {
              "file": "internals/generators/container/saga.js.hbs",
              "lines": 7
            },
            {
              "file": "internals/testing/test-bundler.js",
              "lines": 4
            }
          ]
        }
      },
      {
        "name": "LanguageProvider",
        "label": "LanguageProvider",
        "dir": "app/containers/LanguageProvider",
        "type": "功能目录",
        "file": "app/containers/LanguageProvider/tests/index.test.js",
        "lines": 50,
        "fileCount": 7,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "LanguageProvider",
            "CHANGE_LOCALE",
            "DEFAULT_LOCALE",
            "default",
            "selectLanguage",
            "makeSelectLocale"
          ],
          "imports": [
            "react",
            "enzyme",
            "react-intl",
            "react-redux",
            "react-router-dom",
            "prop-types",
            "reselect",
            "immutable"
          ],
          "elements": [
            "LanguageProvider",
            "ConnectedLanguageProvider",
            "Provider",
            "FormattedMessage",
            "IntlProvider"
          ],
          "props": [
            "locale",
            "messages",
            "children"
          ],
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
              "file": "app/containers/LanguageProvider/tests/index.test.js",
              "lines": 50
            },
            {
              "file": "app/containers/LanguageProvider/index.js",
              "lines": 46
            },
            {
              "file": "app/containers/LanguageProvider/reducer.js",
              "lines": 31
            },
            {
              "file": "app/containers/LanguageProvider/selectors.js",
              "lines": 21
            },
            {
              "file": "app/containers/LanguageProvider/tests/reducer.test.js",
              "lines": 21
            },
            {
              "file": "app/containers/LanguageProvider/tests/actions.test.js",
              "lines": 20
            },
            {
              "file": "app/containers/LanguageProvider/actions.js",
              "lines": 17
            },
            {
              "file": "app/containers/LanguageProvider/tests/selectors.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/LanguageProvider/constants.js",
              "lines": 9
            }
          ]
        }
      },
      {
        "name": "NotFoundPage",
        "label": "NotFoundPage",
        "dir": "app/containers/NotFoundPage",
        "type": "功能目录",
        "file": "app/containers/NotFoundPage/index.js",
        "lines": 26,
        "fileCount": 4,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "NotFound",
            "default"
          ],
          "imports": [
            "react",
            "react-intl",
            "enzyme",
            "react-loadable"
          ],
          "elements": [
            "FormattedMessage",
            "NotFoundPage"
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
              "file": "app/containers/NotFoundPage/index.js",
              "lines": 26
            },
            {
              "file": "app/containers/NotFoundPage/tests/index.test.js",
              "lines": 18
            },
            {
              "file": "app/containers/NotFoundPage/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/NotFoundPage/Loadable.js",
              "lines": 10
            }
          ]
        }
      },
      {
        "name": "server",
        "label": "server",
        "dir": "server",
        "type": "子工程",
        "file": "server/index.js",
        "lines": 47,
        "fileCount": 6,
        "empty": "",
        "pattern": "settings",
        "patternLabel": "设置配置",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "express",
            "ngrok",
            "path",
            "chalk",
            "ip",
            "webpack",
            "webpack-dev-middleware",
            "webpack-hot-middleware",
            "compression"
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
              "file": "server/index.js",
              "lines": 47
            },
            {
              "file": "server/logger.js",
              "lines": 38
            },
            {
              "file": "server/middlewares/addDevMiddlewares.js",
              "lines": 36
            },
            {
              "file": "server/middlewares/frontendMiddleware.js",
              "lines": 20
            },
            {
              "file": "server/middlewares/addProdMiddlewares.js",
              "lines": 17
            },
            {
              "file": "server/port.js",
              "lines": 4
            },
            {
              "file": "server/argv.js",
              "lines": 2
            }
          ]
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
        "express",
        "ngrok",
        "chalk",
        "ip",
        "webpack-dev-middleware",
        "webpack-hot-middleware",
        "compression"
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
        "file": "app/containers/LanguageProvider/tests/index.test.js",
        "lines": 50
      },
      {
        "file": "app/containers/LanguageProvider/index.js",
        "lines": 46
      },
      {
        "file": "app/containers/LanguageProvider/reducer.js",
        "lines": 31
      },
      {
        "file": "app/containers/App/index.js",
        "lines": 30
      },
      {
        "file": "app/containers/HomePage/index.js",
        "lines": 26
      },
      {
        "file": "app/containers/NotFoundPage/index.js",
        "lines": 26
      },
      {
        "file": "app/containers/LanguageProvider/selectors.js",
        "lines": 21
      },
      {
        "file": "app/containers/LanguageProvider/tests/reducer.test.js",
        "lines": 21
      },
      {
        "file": "app/containers/LanguageProvider/tests/actions.test.js",
        "lines": 20
      },
      {
        "file": "app/containers/HomePage/tests/index.test.js",
        "lines": 18
      },
      {
        "file": "app/containers/NotFoundPage/tests/index.test.js",
        "lines": 18
      },
      {
        "file": "app/containers/LanguageProvider/actions.js",
        "lines": 17
      },
      {
        "file": "app/containers/App/tests/selectors.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/LanguageProvider/tests/selectors.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/App/tests/index.test.js",
        "lines": 15
      },
      {
        "file": "app/containers/HomePage/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/NotFoundPage/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/App/constants.js",
        "lines": 13
      },
      {
        "file": "app/containers/App/selectors.js",
        "lines": 13
      },
      {
        "file": "app/containers/HomePage/Loadable.js",
        "lines": 10
      },
      {
        "file": "app/containers/NotFoundPage/Loadable.js",
        "lines": 10
      },
      {
        "file": "app/containers/LanguageProvider/constants.js",
        "lines": 9
      },
      {
        "file": "app/translations/en.json",
        "lines": 2
      },
      {
        "file": "internals/generators/container/index.js",
        "lines": 171
      },
      {
        "file": "internals/scripts/extract-intl.js",
        "lines": 161
      },
      {
        "file": "internals/webpack/webpack.dev.babel.js",
        "lines": 133
      },
      {
        "file": "internals/scripts/setup.js",
        "lines": 128
      },
      {
        "file": "internals/webpack/webpack.base.babel.js",
        "lines": 118
      },
      {
        "file": "internals/scripts/generate-templates-for-linting.js",
        "lines": 94
      },
      {
        "file": "internals/generators/language/index.js",
        "lines": 92
      },
      {
        "file": "internals/generators/component/index.js",
        "lines": 91
      },
      {
        "file": "internals/generators/container/class.js.hbs",
        "lines": 90
      },
      {
        "file": "internals/generators/container/stateless.js.hbs",
        "lines": 88
      },
      {
        "file": "internals/webpack/webpack.prod.babel.js",
        "lines": 76
      },
      {
        "file": "internals/generators/container/index.js.hbs",
        "lines": 63
      },
      {
        "file": "internals/scripts/clean.js",
        "lines": 58
      },
      {
        "file": "internals/config.js",
        "lines": 57
      },
      {
        "file": "internals/scripts/dependencies.js",
        "lines": 47
      },
      {
        "file": "internals/webpack/webpack.dll.babel.js",
        "lines": 41
      },
      {
        "file": "internals/generators/component/class.js.hbs",
        "lines": 32
      },
      {
        "file": "internals/generators/component/stateless.js.hbs",
        "lines": 30
      },
      {
        "file": "internals/generators/index.js",
        "lines": 27
      },
      {
        "file": "internals/generators/container/selectors.js.hbs",
        "lines": 26
      },
      {
        "file": "internals/scripts/helpers/progress.js",
        "lines": 26
      },
      {
        "file": "internals/generators/container/reducer.js.hbs",
        "lines": 24
      },
      {
        "file": "internals/scripts/analyze.js",
        "lines": 24
      },
      {
        "file": "internals/generators/container/actions.test.js.hbs",
        "lines": 19
      },
      {
        "file": "internals/generators/utils/componentExists.js",
        "lines": 18
      },
      {
        "file": "internals/generators/container/actions.js.hbs",
        "lines": 16
      },
      {
        "file": "internals/generators/container/saga.test.js.hbs",
        "lines": 16
      },
      {
        "file": "internals/generators/component/messages.js.hbs",
        "lines": 14
      },
      {
        "file": "internals/generators/container/messages.js.hbs",
        "lines": 14
      },
      {
        "file": "internals/generators/component/loadable.js.hbs",
        "lines": 13
      },
      {
        "file": "internals/scripts/helpers/checkmark.js",
        "lines": 12
      },
      {
        "file": "internals/scripts/helpers/xmark.js",
        "lines": 12
      },
      {
        "file": "internals/generators/component/test.js.hbs",
        "lines": 11
      },
      {
        "file": "internals/generators/container/test.js.hbs",
        "lines": 11
      },
      {
        "file": "internals/generators/container/reducer.test.js.hbs",
        "lines": 10
      },
      {
        "file": "internals/generators/container/selectors.test.js.hbs",
        "lines": 9
      },
      {
        "file": "internals/scripts/npmcheckversion.js",
        "lines": 9
      }
    ],
    "confidence": 0,
    "aliases": [
      {
        "key": "server::CODE_OF_CONDUCT.md",
        "name": "CODE_OF_CONDUCT.md",
        "label": "CODE_OF_CONDUCT.md",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "server::CONTRIBUTING.md",
        "name": "CONTRIBUTING.md",
        "label": "CONTRIBUTING.md",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "server::LICENSE.md",
        "name": "LICENSE.md",
        "label": "LICENSE.md",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "server::app",
        "name": "app",
        "label": "app",
        "path": "",
        "dir": "",
        "modules": 4
      },
      {
        "key": "server::internals",
        "name": "internals",
        "label": "internals",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "server::app/containers/LanguageProvider",
        "name": "app/containers/LanguageProvider",
        "label": "LanguageProvider",
        "path": "/languageprovider",
        "dir": "app/containers/LanguageProvider",
        "modules": 1
      },
      {
        "key": "server::app/containers/NotFoundPage",
        "name": "app/containers/NotFoundPage",
        "label": "NotFoundPage",
        "path": "/notfoundpage",
        "dir": "app/containers/NotFoundPage",
        "modules": 1
      },
      {
        "key": "server::server",
        "name": "server",
        "label": "server",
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
export const SERVER_BY_PATTERN = SERVER_DOMAINS.reduce((acc, d) => {
  const key = d.patternLabel || '通用页面'
  if (!acc[key]) acc[key] = []
  acc[key].push(d)
  return acc
}, {})

/** 查单个业务域（按 key） */
export function SERVER_findDomain(key) {
  return SERVER_DOMAINS.find((d) => d.key === key) || null
}

export default {
  project: SERVER_PROJECT,
  domains: SERVER_DOMAINS,
  byPattern: SERVER_BY_PATTERN,
}
