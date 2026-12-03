/**
 * data/legacy/svw-web.js · SVW-WEB 存量功能内容层
 * ===============================================================
 * 脱敏重实现自存量项目 SVW-WEB（React / Ant Design / Webpack / Express / Swiper / 二维码）。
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
export const SVWWEB_PROJECT = {
  name: "SVW-WEB",
  slug: "svw-web",
  stack: ["React","Ant Design","Webpack","Express","Swiper","二维码"],
  source: "volks",
  sourceLabel: "Volks 素材库",
  description: "A car e-commerce platform for svw by sx",
  domainCount: 29,
  moduleCount: 97,
}

/** 业务域清单：每个域是一张能筛选、能增删改的表 */
export const SVWWEB_DOMAINS = [
  {
    "key": "SVW-WEB::app/containers/CollectCoupon",
    "label": "优惠券",
    "name": "优惠券",
    "page": {
      "path": "/collectcoupon",
      "rawPath": "/collectcoupon",
      "name": "CollectCoupon",
      "kind": "other",
      "dir": "app/containers/CollectCoupon",
      "from": "route",
      "content": {
        "labels": [],
        "stateKeys": [
          "index",
          "couponList",
          "couponList.res",
          "res"
        ],
        "actions": [
          "DEFAULT_ACTION",
          "COIL_ACTION",
          "DCOUPON_ACTION",
          "LOAD_API_COUPON_ACTION",
          "LOAD_API_COUPON_DONE_ACTION",
          "DEL_API_COUPON_ACTION",
          "DEL_API_COUPON_DONE_ACTION"
        ],
        "enums": [],
        "actionFns": [
          "coilAction",
          "dcouponAction",
          "defaultAction",
          "loadApiCouponAction",
          "loadApiCouponDoneAction",
          "loadApiErrorAction",
          "delApiCouponAction",
          "delApiCouponDoneAction"
        ],
        "components": [
          {
            "name": "HeaderLogin",
            "from": "../../components/HeaderLogin"
          },
          {
            "name": "HomePageNav",
            "from": "../../components/HomePageNav"
          },
          {
            "name": "CollectCouponBody",
            "from": "./CollectCouponBody"
          },
          {
            "name": "LoginFooter",
            "from": "../../components/LoginFooter"
          },
          {
            "name": "Copyright",
            "from": "../../components/Copyright"
          },
          {
            "name": "PageTitle",
            "from": "../../components/PageTitle"
          },
          {
            "name": "LeftMenu",
            "from": "../../components/UserCenter/LeftMenu"
          },
          {
            "name": "HeaderMenu",
            "from": "../../components/UserCenter/HeaderMenu"
          },
          {
            "name": "UserCenterNav",
            "from": "../../components/UserCenter/UserCenterNav"
          },
          {
            "name": "CouponContent",
            "from": "./CouponContent"
          },
          {
            "name": "ssr",
            "from": "../../config/ssr"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "CollectCoupon",
        "label": "CollectCoupon",
        "dir": "app/containers/CollectCoupon",
        "type": "功能目录",
        "file": "app/containers/CollectCoupon/index.js",
        "lines": 110,
        "fileCount": 7,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "CollectCoupon",
            "DEFAULT_ACTION",
            "COIL_ACTION",
            "DCOUPON_ACTION",
            "defaultSaga",
            "getCoup",
            "getCoupSaga",
            "default"
          ],
          "imports": [
            "react",
            "prop-types",
            "react-redux",
            "react-intl",
            "reselect",
            "antd",
            "styled-components",
            "enzyme",
            "redux-saga",
            "react-router-redux",
            "config",
            "immutable"
          ],
          "elements": [
            "Loading",
            "CollectCouponBody",
            "CollectCoupon"
          ],
          "props": [
            "coilAction",
            "couponCenters",
            "ClickCoupon",
            "data"
          ],
          "state": [
            "index",
            "flag"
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
              "file": "app/containers/CollectCoupon/CollectCouponBody/index.scss",
              "lines": 129
            },
            {
              "file": "app/containers/CollectCoupon/index.scss",
              "lines": 127
            },
            {
              "file": "app/containers/CollectCoupon/index.js",
              "lines": 110
            },
            {
              "file": "app/containers/CollectCoupon/CollectCouponBody/index.js",
              "lines": 96
            },
            {
              "file": "app/containers/CollectCoupon/sagas.js",
              "lines": 35
            },
            {
              "file": "app/containers/CollectCoupon/reducer.js",
              "lines": 31
            },
            {
              "file": "app/containers/CollectCoupon/selectors.js",
              "lines": 30
            },
            {
              "file": "app/containers/CollectCoupon/actions.js",
              "lines": 29
            },
            {
              "file": "app/containers/CollectCoupon/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/CollectCoupon/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/CollectCoupon/CollectCouponBody/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/CollectCoupon/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/CollectCoupon/CollectCouponBody/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/CollectCoupon/constants.js",
              "lines": 11
            },
            {
              "file": "app/containers/CollectCoupon/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/CollectCoupon/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/CollectCoupon/tests/reducer.test.js",
              "lines": 10
            }
          ]
        }
      },
      {
        "name": "Mycoupon",
        "label": "Mycoupon",
        "dir": "app/containers/Mycoupon",
        "type": "功能目录",
        "file": "app/containers/Mycoupon/index.js",
        "lines": 142,
        "fileCount": 7,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Mycoupon",
            "DEFAULT_ACTION",
            "LOAD_API_COUPON_ACTION",
            "LOAD_API_COUPON_DONE_ACTION",
            "DEL_API_COUPON_ACTION",
            "DEL_API_COUPON_DONE_ACTION",
            "defaultSaga",
            "getCouponList",
            "getCall",
            "loadApiCouponAction",
            "loadApiCouponDoneAction",
            "loadApiErrorAction",
            "delApiCouponAction",
            "delApiCouponDoneAction",
            "default"
          ],
          "imports": [
            "react",
            "prop-types",
            "react-redux",
            "react-intl",
            "reselect",
            "antd",
            "styled-components",
            "enzyme",
            "redux-saga",
            "react-router-redux"
          ],
          "elements": [
            "Indicator",
            "CouponContent",
            "Mycoupon"
          ],
          "props": [
            "getCouponList",
            "deleteCoupon",
            "couponList"
          ],
          "state": [
            "index"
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
              "file": "app/containers/Mycoupon/CouponContent/index.scss",
              "lines": 214
            },
            {
              "file": "app/containers/Mycoupon/index.js",
              "lines": 142
            },
            {
              "file": "app/containers/Mycoupon/CouponContent/index.js",
              "lines": 107
            },
            {
              "file": "app/containers/Mycoupon/sagas.js",
              "lines": 58
            },
            {
              "file": "app/containers/Mycoupon/style.scss",
              "lines": 57
            },
            {
              "file": "app/containers/Mycoupon/actions.js",
              "lines": 47
            },
            {
              "file": "app/containers/Mycoupon/reducer.js",
              "lines": 40
            },
            {
              "file": "app/containers/Mycoupon/selectors.js",
              "lines": 36
            },
            {
              "file": "app/containers/Mycoupon/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/Mycoupon/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/Mycoupon/CouponContent/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/Mycoupon/constants.js",
              "lines": 14
            },
            {
              "file": "app/containers/Mycoupon/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/Mycoupon/CouponContent/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Mycoupon/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Mycoupon/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Mycoupon/tests/reducer.test.js",
              "lines": 10
            }
          ]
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
        "file": "app/containers/CollectCoupon/CollectCouponBody/index.scss",
        "lines": 129
      },
      {
        "file": "app/containers/CollectCoupon/index.scss",
        "lines": 127
      },
      {
        "file": "app/containers/CollectCoupon/index.js",
        "lines": 110
      },
      {
        "file": "app/containers/CollectCoupon/CollectCouponBody/index.js",
        "lines": 96
      },
      {
        "file": "app/containers/CollectCoupon/sagas.js",
        "lines": 35
      },
      {
        "file": "app/containers/CollectCoupon/reducer.js",
        "lines": 31
      },
      {
        "file": "app/containers/CollectCoupon/selectors.js",
        "lines": 30
      },
      {
        "file": "app/containers/CollectCoupon/actions.js",
        "lines": 29
      },
      {
        "file": "app/containers/CollectCoupon/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/CollectCoupon/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/CollectCoupon/CollectCouponBody/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/CollectCoupon/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/CollectCoupon/CollectCouponBody/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/CollectCoupon/constants.js",
        "lines": 11
      },
      {
        "file": "app/containers/CollectCoupon/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/CollectCoupon/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/CollectCoupon/tests/reducer.test.js",
        "lines": 10
      },
      {
        "file": "app/containers/Mycoupon/CouponContent/index.scss",
        "lines": 214
      },
      {
        "file": "app/containers/Mycoupon/index.js",
        "lines": 142
      },
      {
        "file": "app/containers/Mycoupon/CouponContent/index.js",
        "lines": 107
      },
      {
        "file": "app/containers/Mycoupon/sagas.js",
        "lines": 58
      },
      {
        "file": "app/containers/Mycoupon/style.scss",
        "lines": 57
      },
      {
        "file": "app/containers/Mycoupon/actions.js",
        "lines": 47
      },
      {
        "file": "app/containers/Mycoupon/reducer.js",
        "lines": 40
      },
      {
        "file": "app/containers/Mycoupon/selectors.js",
        "lines": 36
      },
      {
        "file": "app/containers/Mycoupon/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/Mycoupon/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/Mycoupon/CouponContent/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/Mycoupon/constants.js",
        "lines": 14
      },
      {
        "file": "app/containers/Mycoupon/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/Mycoupon/CouponContent/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Mycoupon/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Mycoupon/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Mycoupon/tests/reducer.test.js",
        "lines": 10
      }
    ],
    "confidence": 0,
    "aliases": [
      {
        "key": "SVW-WEB::app/containers/Mycoupon",
        "name": "app/containers/Mycoupon",
        "label": "Mycoupon",
        "path": "/mycoupon",
        "dir": "app/containers/Mycoupon",
        "modules": 1
      }
    ],
    "family": "coupon",
    "familyLabel": "优惠券"
  },
  {
    "key": "SVW-WEB::app/containers/Dealer",
    "label": "经销商",
    "name": "经销商",
    "page": {
      "path": "/dealerintroduction",
      "rawPath": "/dealerintroduction",
      "name": "DealerIntroduction",
      "kind": "detail",
      "dir": "app/containers/DealerIntroduction",
      "from": "route",
      "content": {
        "labels": [
          "经销商介绍"
        ],
        "stateKeys": [
          "listData",
          "areaList",
          "cityList",
          "showList",
          "selectedCity",
          "selectedCityId",
          "selectedAreaId",
          "key",
          "allshop",
          "postID",
          "postID.res",
          "delID",
          "delID.res",
          "res"
        ],
        "actions": [
          "DEFAULT_ACTION",
          "GET_SHOPDEALERLIST_ACTION",
          "GET_SHOPDEALERLIST_SUC_ACTION",
          "GET_SHOPDEALERLIST_ERR_ACTION",
          "GET_AREA_ACTION",
          "GET_AREA_SUC_ACTION",
          "GET_AREA_ERR_ACTION",
          "GET_CITY_ACTION",
          "GET_CITY_SUC_ACTION",
          "GET_CITY_ERR_ACTION",
          "DEALERINT_ACTION",
          "RESULTDEALERINT_ACTION",
          "POST_SHOPID_ACTION",
          "POST_DELSHOPID_ACTION",
          "POST_DELSHOPID_DONE_ACTION",
          "CLEARSTORE_ACTION"
        ],
        "enums": [],
        "actionFns": [
          "defaultAction",
          "getShopDealerListAction",
          "getShopDealerListSucAction",
          "getShopDealerListErrAction",
          "getAreaAction",
          "getAreaSucAction",
          "getAreaErrAction",
          "getCityAction",
          "getCitySucAction",
          "getCityErrAction",
          "pushCitiesShopIdAction",
          "delCitiesShopIdAction",
          "deldefaultAction",
          "dealerIntAction",
          "resultDealerIntAction",
          "clearStoreAction"
        ],
        "components": [
          {
            "name": "HeaderLogin",
            "from": "../../components/HeaderLogin"
          },
          {
            "name": "DealerNav",
            "from": "../../components/Dealer/DealerNav"
          },
          {
            "name": "LoginFooter",
            "from": "../../components/LoginFooter"
          },
          {
            "name": "Copyright",
            "from": "../../components/Copyright"
          },
          {
            "name": "DealerList",
            "from": "../../components/Dealer/DealerList"
          },
          {
            "name": "DealerMap",
            "from": "../../components/Dealer/DealerMap"
          },
          {
            "name": "PageTitle",
            "from": "../../components/PageTitle"
          },
          {
            "name": "LoadingIndicator",
            "from": "../../components/LoadingIndicator"
          },
          {
            "name": "SubHeader",
            "from": "../../components/SubHeader"
          },
          {
            "name": "DealerIntList",
            "from": "../../components/DealerIntList"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "Dealer",
        "label": "Dealer",
        "dir": "app/containers/Dealer",
        "type": "功能目录",
        "file": "app/containers/Dealer/index.js",
        "lines": 213,
        "fileCount": 7,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Dealer",
            "DEFAULT_ACTION",
            "GET_SHOPDEALERLIST_ACTION",
            "GET_SHOPDEALERLIST_SUC_ACTION",
            "GET_SHOPDEALERLIST_ERR_ACTION",
            "GET_AREA_ACTION",
            "GET_AREA_SUC_ACTION",
            "GET_AREA_ERR_ACTION",
            "GET_CITY_ACTION",
            "GET_CITY_SUC_ACTION",
            "GET_CITY_ERR_ACTION",
            "getShopDealerSaga",
            "getShopDealerList",
            "getAreaSaga",
            "getAreaList",
            "getCitySaga",
            "getCityList",
            "defaultAction",
            "getShopDealerListAction",
            "getShopDealerListSucAction",
            "getShopDealerListErrAction",
            "getAreaAction",
            "getAreaSucAction",
            "getAreaErrAction"
          ],
          "imports": [
            "react",
            "prop-types",
            "react-redux",
            "react-intl",
            "reselect",
            "enzyme",
            "redux-saga",
            "react-router-redux",
            "antd",
            "immutable"
          ],
          "elements": [
            "DealerList",
            "DealerMap",
            "Dealer"
          ],
          "props": [
            "getArea",
            "getCity"
          ],
          "state": [
            "showList",
            "cityList",
            "selectedCity",
            "selectedCityId",
            "selectedAreaId",
            "key",
            "allshop"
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
              "file": "app/containers/Dealer/dealer.scss",
              "lines": 411
            },
            {
              "file": "app/containers/Dealer/index.js",
              "lines": 213
            },
            {
              "file": "app/containers/Dealer/sagas.js",
              "lines": 94
            },
            {
              "file": "app/containers/Dealer/actions.js",
              "lines": 78
            },
            {
              "file": "app/containers/Dealer/reducer.js",
              "lines": 44
            },
            {
              "file": "app/containers/Dealer/selectors.js",
              "lines": 42
            },
            {
              "file": "app/containers/Dealer/constants.js",
              "lines": 21
            },
            {
              "file": "app/containers/Dealer/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/Dealer/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/Dealer/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/Dealer/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Dealer/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Dealer/tests/reducer.test.js",
              "lines": 10
            }
          ]
        }
      },
      {
        "name": "Dealer",
        "label": "Dealer",
        "dir": "app/components/Dealer",
        "type": "功能目录",
        "file": "app/components/Dealer/DealerMap/index.js",
        "lines": 241,
        "fileCount": 7,
        "empty": "",
        "pattern": "detail",
        "patternLabel": "详情页",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "default"
          ],
          "imports": [
            "react",
            "prop-types",
            "react-redux",
            "reselect",
            "styled-components",
            "react-intl",
            "antd",
            "enzyme"
          ],
          "elements": [
            "Pagination",
            "DealerList",
            "DealerMap"
          ],
          "props": [
            "listInfo",
            "cityId",
            "getShopDealerList",
            "areaId",
            "keyword",
            "ListInfo",
            "detail",
            "address",
            "tel",
            "dealerLevel",
            "businessHours",
            "range"
          ],
          "state": [
            "src",
            "listInfo",
            "cityId",
            "location",
            "showMap",
            "mapUrl"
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
              "file": "app/components/Dealer/DealerMap/index.js",
              "lines": 241
            },
            {
              "file": "app/components/Dealer/DealerList/index.js",
              "lines": 169
            },
            {
              "file": "app/components/Dealer/DealerTextDetail/index.js",
              "lines": 122
            },
            {
              "file": "app/components/Dealer/DealerNav/index.js",
              "lines": 40
            },
            {
              "file": "app/components/Dealer/EvaluateStar/index.js",
              "lines": 31
            },
            {
              "file": "app/components/Dealer/DealerList/messages.js",
              "lines": 14
            },
            {
              "file": "app/components/Dealer/DealerMap/messages.js",
              "lines": 14
            },
            {
              "file": "app/components/Dealer/DealerNav/messages.js",
              "lines": 14
            },
            {
              "file": "app/components/Dealer/DealerTextDetail/messages.js",
              "lines": 14
            },
            {
              "file": "app/components/Dealer/EvaluateStar/messages.js",
              "lines": 14
            },
            {
              "file": "app/components/Dealer/DealerList/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/components/Dealer/DealerMap/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/components/Dealer/DealerNav/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/components/Dealer/DealerTextDetail/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/components/Dealer/EvaluateStar/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/components/Dealer/EvaluateStar/index.scss",
              "lines": 8
            }
          ]
        }
      },
      {
        "name": "DealerIntroduction",
        "label": "DealerIntroduction",
        "dir": "app/containers/DealerIntroduction",
        "type": "功能目录",
        "file": "app/containers/DealerIntroduction/index.js",
        "lines": 121,
        "fileCount": 7,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "DealerIntroduction",
            "DEFAULT_ACTION",
            "GET_DETAIL_ACTION",
            "GET_DETAIL_SUC_ACTION",
            "GET_DETAIL_ERR_ACTION",
            "COLLECT_ACTION",
            "ADD_COLLECT_ACTION",
            "CANCEL_COLLECT_ACTION",
            "getDealerDetailSaga",
            "getDealerDetail",
            "addCollectSaga",
            "addCollect",
            "cancelCollectSaga",
            "cancelCollect",
            "defaultAction",
            "getDetailAction",
            "getDetailSucAction",
            "getDetailErrAction",
            "addCollectAction",
            "cancelCollectAction",
            "collectAction",
            "default",
            "selectDealerIntroductionDomain",
            "makeSelectDetailInfo"
          ],
          "imports": [
            "react",
            "prop-types",
            "react-redux",
            "react-intl",
            "reselect",
            "enzyme",
            "redux-saga",
            "react-router-redux",
            "antd",
            "immutable"
          ],
          "elements": [
            "DealerIntroduction"
          ],
          "props": [
            "location",
            "getDetail",
            "DetailInfo",
            "collect",
            "cancelCollect",
            "addCollect"
          ],
          "state": [
            "collected"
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
              "file": "app/containers/DealerIntroduction/dealerIntroduction.scss",
              "lines": 145
            },
            {
              "file": "app/containers/DealerIntroduction/index.js",
              "lines": 121
            },
            {
              "file": "app/containers/DealerIntroduction/sagas.js",
              "lines": 78
            },
            {
              "file": "app/containers/DealerIntroduction/actions.js",
              "lines": 58
            },
            {
              "file": "app/containers/DealerIntroduction/selectors.js",
              "lines": 35
            },
            {
              "file": "app/containers/DealerIntroduction/reducer.js",
              "lines": 34
            },
            {
              "file": "app/containers/DealerIntroduction/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/DealerIntroduction/constants.js",
              "lines": 17
            },
            {
              "file": "app/containers/DealerIntroduction/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/DealerIntroduction/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/DealerIntroduction/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/DealerIntroduction/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/DealerIntroduction/tests/reducer.test.js",
              "lines": 10
            }
          ]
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
      "exports": [
        "DealerIntroduction",
        "GET_DETAIL_ACTION",
        "GET_DETAIL_SUC_ACTION",
        "GET_DETAIL_ERR_ACTION",
        "COLLECT_ACTION",
        "ADD_COLLECT_ACTION",
        "CANCEL_COLLECT_ACTION",
        "getDealerDetailSaga",
        "getDealerDetail",
        "addCollectSaga",
        "addCollect",
        "cancelCollectSaga",
        "cancelCollect",
        "getDetailAction",
        "getDetailSucAction",
        "getDetailErrAction",
        "addCollectAction",
        "cancelCollectAction",
        "collectAction",
        "default",
        "selectDealerIntroductionDomain",
        "makeSelectDetailInfo"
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
      "assets": []
    },
    "files": [
      {
        "file": "app/containers/Dealer/dealer.scss",
        "lines": 411
      },
      {
        "file": "app/containers/Dealer/index.js",
        "lines": 213
      },
      {
        "file": "app/containers/Dealer/sagas.js",
        "lines": 94
      },
      {
        "file": "app/containers/Dealer/actions.js",
        "lines": 78
      },
      {
        "file": "app/containers/Dealer/reducer.js",
        "lines": 44
      },
      {
        "file": "app/containers/Dealer/selectors.js",
        "lines": 42
      },
      {
        "file": "app/containers/Dealer/constants.js",
        "lines": 21
      },
      {
        "file": "app/containers/Dealer/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/Dealer/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/Dealer/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/Dealer/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Dealer/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Dealer/tests/reducer.test.js",
        "lines": 10
      },
      {
        "file": "app/components/Dealer/DealerMap/index.js",
        "lines": 241
      },
      {
        "file": "app/components/Dealer/DealerList/index.js",
        "lines": 169
      },
      {
        "file": "app/components/Dealer/DealerTextDetail/index.js",
        "lines": 122
      },
      {
        "file": "app/components/Dealer/DealerNav/index.js",
        "lines": 40
      },
      {
        "file": "app/components/Dealer/EvaluateStar/index.js",
        "lines": 31
      },
      {
        "file": "app/components/Dealer/DealerList/messages.js",
        "lines": 14
      },
      {
        "file": "app/components/Dealer/DealerMap/messages.js",
        "lines": 14
      },
      {
        "file": "app/components/Dealer/DealerNav/messages.js",
        "lines": 14
      },
      {
        "file": "app/components/Dealer/DealerTextDetail/messages.js",
        "lines": 14
      },
      {
        "file": "app/components/Dealer/EvaluateStar/messages.js",
        "lines": 14
      },
      {
        "file": "app/components/Dealer/DealerList/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/components/Dealer/DealerMap/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/components/Dealer/DealerNav/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/components/Dealer/DealerTextDetail/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/components/Dealer/EvaluateStar/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/components/Dealer/EvaluateStar/index.scss",
        "lines": 8
      },
      {
        "file": "app/containers/DealerIntroduction/dealerIntroduction.scss",
        "lines": 145
      },
      {
        "file": "app/containers/DealerIntroduction/index.js",
        "lines": 121
      },
      {
        "file": "app/containers/DealerIntroduction/sagas.js",
        "lines": 78
      },
      {
        "file": "app/containers/DealerIntroduction/actions.js",
        "lines": 58
      },
      {
        "file": "app/containers/DealerIntroduction/selectors.js",
        "lines": 35
      },
      {
        "file": "app/containers/DealerIntroduction/reducer.js",
        "lines": 34
      },
      {
        "file": "app/containers/DealerIntroduction/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/DealerIntroduction/constants.js",
        "lines": 17
      },
      {
        "file": "app/containers/DealerIntroduction/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/DealerIntroduction/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/DealerIntroduction/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/DealerIntroduction/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/DealerIntroduction/tests/reducer.test.js",
        "lines": 10
      }
    ],
    "confidence": 0,
    "aliases": [
      {
        "key": "SVW-WEB::app/containers/DealerIntroduction",
        "name": "app/containers/DealerIntroduction",
        "label": "DealerIntroduction",
        "path": "/dealerintroduction",
        "dir": "app/containers/DealerIntroduction",
        "modules": 1
      }
    ],
    "family": "dealer",
    "familyLabel": "经销商"
  },
  {
    "key": "SVW-WEB::app/containers/AboutLogin",
    "label": "Login",
    "name": "app/containers/AboutLogin",
    "page": {
      "path": "/login",
      "rawPath": "/login",
      "name": "Login",
      "kind": "form",
      "dir": "app/containers/AboutLogin",
      "from": "route",
      "content": null
    },
    "modules": [
      {
        "name": "AboutLogin",
        "label": "日志",
        "dir": "app/containers/AboutLogin",
        "type": "功能目录",
        "file": "app/containers/AboutLogin/ThirdLogin/index.js",
        "lines": 346,
        "fileCount": 7,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "ThirdLogin",
            "Login",
            "ChangePassword",
            "Register",
            "SvwClubRegister",
            "default"
          ],
          "imports": [
            "react",
            "react-redux",
            "react-intl",
            "reselect",
            "react-router-redux",
            "antd",
            "prop-types",
            "enzyme"
          ],
          "elements": [
            "FormattedMessage",
            "PageTitle",
            "LoginHeader",
            "LoginContent",
            "LoginFooter",
            "Copyright",
            "FindPassword",
            "RegisterContent",
            "ChangePassword",
            "Login"
          ],
          "props": [
            "params",
            "location"
          ],
          "state": [
            "code",
            "wraphide",
            "codeText",
            "flag",
            "btnUsable",
            "tel"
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
              "file": "app/containers/AboutLogin/ThirdLogin/index.js",
              "lines": 346
            },
            {
              "file": "app/containers/AboutLogin/ThirdLogin/style.scss",
              "lines": 101
            },
            {
              "file": "app/containers/AboutLogin/Login/index.js",
              "lines": 53
            },
            {
              "file": "app/containers/AboutLogin/ChangePassword/index.js",
              "lines": 52
            },
            {
              "file": "app/containers/AboutLogin/Register/index.js",
              "lines": 50
            },
            {
              "file": "app/containers/AboutLogin/SvwClubRegister/index.js",
              "lines": 46
            },
            {
              "file": "app/containers/AboutLogin/Login/actions.js",
              "lines": 45
            },
            {
              "file": "app/containers/AboutLogin/Login/selectors.js",
              "lines": 37
            },
            {
              "file": "app/containers/AboutLogin/Login/reducer.js",
              "lines": 29
            },
            {
              "file": "app/containers/AboutLogin/ChangePassword/selectors.js",
              "lines": 26
            },
            {
              "file": "app/containers/AboutLogin/Register/selectors.js",
              "lines": 26
            },
            {
              "file": "app/containers/AboutLogin/SvwClubRegister/selectors.js",
              "lines": 26
            },
            {
              "file": "app/containers/AboutLogin/ThirdLogin/selectors.js",
              "lines": 26
            },
            {
              "file": "app/containers/AboutLogin/ChangePassword/reducer.js",
              "lines": 24
            },
            {
              "file": "app/containers/AboutLogin/Register/reducer.js",
              "lines": 24
            },
            {
              "file": "app/containers/AboutLogin/SvwClubRegister/reducer.js",
              "lines": 24
            },
            {
              "file": "app/containers/AboutLogin/ThirdLogin/reducer.js",
              "lines": 24
            },
            {
              "file": "app/containers/AboutLogin/ChangePassword/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/AboutLogin/Login/sagas.js",
              "lines": 19
            },
            {
              "file": "app/containers/AboutLogin/Login/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/AboutLogin/Register/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/AboutLogin/SvwClubRegister/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/AboutLogin/ThirdLogin/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/AboutLogin/ChangePassword/actions.js",
              "lines": 16
            },
            {
              "file": "app/containers/AboutLogin/ChangePassword/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/AboutLogin/Login/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/AboutLogin/Register/actions.js",
              "lines": 16
            },
            {
              "file": "app/containers/AboutLogin/Register/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/AboutLogin/SvwClubRegister/actions.js",
              "lines": 16
            },
            {
              "file": "app/containers/AboutLogin/SvwClubRegister/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/AboutLogin/ThirdLogin/actions.js",
              "lines": 16
            },
            {
              "file": "app/containers/AboutLogin/ThirdLogin/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/AboutLogin/Login/messages.js",
              "lines": 15
            },
            {
              "file": "app/containers/AboutLogin/ChangePassword/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/AboutLogin/Register/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/AboutLogin/SvwClubRegister/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/AboutLogin/ThirdLogin/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/AboutLogin/ChangePassword/sagas.js",
              "lines": 12
            },
            {
              "file": "app/containers/AboutLogin/Login/constants.js",
              "lines": 12
            },
            {
              "file": "app/containers/AboutLogin/Register/sagas.js",
              "lines": 12
            }
          ]
        }
      },
      {
        "name": "AboutLogin",
        "label": "日志",
        "dir": "app/components/AboutLogin",
        "type": "功能目录",
        "file": "app/components/AboutLogin/Login/index.js",
        "lines": 446,
        "fileCount": 7,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0.3,
        "columnCount": 0,
        "fieldCount": 3,
        "profile": {
          "exports": [
            "default"
          ],
          "imports": [
            "react",
            "react-router-redux",
            "react-redux",
            "reselect",
            "antd",
            "js-md5",
            "styled-components",
            "react-intl",
            "enzyme",
            "qrcode.react"
          ],
          "elements": [
            "FormattedMessage",
            "FindPassword"
          ],
          "props": [
            "params",
            "children",
            "name",
            "refname",
            "type",
            "placeholder",
            "regexp",
            "tipType",
            "tipwords",
            "amount",
            "onChangeFun"
          ],
          "state": [
            "flag",
            "weChatflag",
            "wechatUrl",
            "usable",
            "showLoading",
            "step",
            "countDownToggle",
            "btnUsable",
            "btnUsable1",
            "phoneNum",
            "codeNum",
            "registerDone",
            "src",
            "reqRandId",
            "mobile",
            "smsCode",
            "currentIndex"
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
              "file": "app/components/AboutLogin/Login/index.js",
              "lines": 446
            },
            {
              "file": "app/components/AboutLogin/RegisterContent/index.js",
              "lines": 356
            },
            {
              "file": "app/components/AboutLogin/SvwClubRegisterContent/index.js",
              "lines": 329
            },
            {
              "file": "app/components/AboutLogin/FindPassword/index.js",
              "lines": 305
            },
            {
              "file": "app/components/AboutLogin/Login/login.scss",
              "lines": 293
            },
            {
              "file": "app/components/AboutLogin/RegisterContent/registerContent.scss",
              "lines": 185
            },
            {
              "file": "app/components/AboutLogin/Inputs/index.js",
              "lines": 80
            },
            {
              "file": "app/components/AboutLogin/TabList/index.js",
              "lines": 64
            },
            {
              "file": "app/components/AboutLogin/TabList/tabList.scss",
              "lines": 31
            },
            {
              "file": "app/components/AboutLogin/Inputs/inputs.scss",
              "lines": 18
            },
            {
              "file": "app/components/AboutLogin/FindPassword/messages(1).js",
              "lines": 14
            },
            {
              "file": "app/components/AboutLogin/Inputs/messages.js",
              "lines": 14
            },
            {
              "file": "app/components/AboutLogin/Login/messages.js",
              "lines": 14
            },
            {
              "file": "app/components/AboutLogin/RegisterContent/messages.js",
              "lines": 14
            },
            {
              "file": "app/components/AboutLogin/SvwClubRegisterContent/messages.js",
              "lines": 14
            },
            {
              "file": "app/components/AboutLogin/TabList/messages.js",
              "lines": 14
            },
            {
              "file": "app/components/AboutLogin/FindPassword/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/components/AboutLogin/Inputs/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/components/AboutLogin/Login/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/components/AboutLogin/RegisterContent/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/components/AboutLogin/SvwClubRegisterContent/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/components/AboutLogin/TabList/tests/index.test.js",
              "lines": 11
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
        "label": "正确的手机号码",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "f_1",
        "label": "正确的手机号码",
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
        "file": "app/containers/AboutLogin/ThirdLogin/index.js",
        "lines": 346
      },
      {
        "file": "app/containers/AboutLogin/ThirdLogin/style.scss",
        "lines": 101
      },
      {
        "file": "app/containers/AboutLogin/Login/index.js",
        "lines": 53
      },
      {
        "file": "app/containers/AboutLogin/ChangePassword/index.js",
        "lines": 52
      },
      {
        "file": "app/containers/AboutLogin/Register/index.js",
        "lines": 50
      },
      {
        "file": "app/containers/AboutLogin/SvwClubRegister/index.js",
        "lines": 46
      },
      {
        "file": "app/containers/AboutLogin/Login/actions.js",
        "lines": 45
      },
      {
        "file": "app/containers/AboutLogin/Login/selectors.js",
        "lines": 37
      },
      {
        "file": "app/containers/AboutLogin/Login/reducer.js",
        "lines": 29
      },
      {
        "file": "app/containers/AboutLogin/ChangePassword/selectors.js",
        "lines": 26
      },
      {
        "file": "app/containers/AboutLogin/Register/selectors.js",
        "lines": 26
      },
      {
        "file": "app/containers/AboutLogin/SvwClubRegister/selectors.js",
        "lines": 26
      },
      {
        "file": "app/containers/AboutLogin/ThirdLogin/selectors.js",
        "lines": 26
      },
      {
        "file": "app/containers/AboutLogin/ChangePassword/reducer.js",
        "lines": 24
      },
      {
        "file": "app/containers/AboutLogin/Register/reducer.js",
        "lines": 24
      },
      {
        "file": "app/containers/AboutLogin/SvwClubRegister/reducer.js",
        "lines": 24
      },
      {
        "file": "app/containers/AboutLogin/ThirdLogin/reducer.js",
        "lines": 24
      },
      {
        "file": "app/containers/AboutLogin/ChangePassword/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/AboutLogin/Login/sagas.js",
        "lines": 19
      },
      {
        "file": "app/containers/AboutLogin/Login/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/AboutLogin/Register/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/AboutLogin/SvwClubRegister/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/AboutLogin/ThirdLogin/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/AboutLogin/ChangePassword/actions.js",
        "lines": 16
      },
      {
        "file": "app/containers/AboutLogin/ChangePassword/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/AboutLogin/Login/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/AboutLogin/Register/actions.js",
        "lines": 16
      },
      {
        "file": "app/containers/AboutLogin/Register/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/AboutLogin/SvwClubRegister/actions.js",
        "lines": 16
      },
      {
        "file": "app/containers/AboutLogin/SvwClubRegister/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/AboutLogin/ThirdLogin/actions.js",
        "lines": 16
      },
      {
        "file": "app/containers/AboutLogin/ThirdLogin/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/AboutLogin/Login/messages.js",
        "lines": 15
      },
      {
        "file": "app/containers/AboutLogin/ChangePassword/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/AboutLogin/Register/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/AboutLogin/SvwClubRegister/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/AboutLogin/ThirdLogin/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/AboutLogin/ChangePassword/sagas.js",
        "lines": 12
      },
      {
        "file": "app/containers/AboutLogin/Login/constants.js",
        "lines": 12
      },
      {
        "file": "app/containers/AboutLogin/Register/sagas.js",
        "lines": 12
      },
      {
        "file": "app/components/AboutLogin/Login/index.js",
        "lines": 446
      },
      {
        "file": "app/components/AboutLogin/RegisterContent/index.js",
        "lines": 356
      },
      {
        "file": "app/components/AboutLogin/SvwClubRegisterContent/index.js",
        "lines": 329
      },
      {
        "file": "app/components/AboutLogin/FindPassword/index.js",
        "lines": 305
      },
      {
        "file": "app/components/AboutLogin/Login/login.scss",
        "lines": 293
      },
      {
        "file": "app/components/AboutLogin/RegisterContent/registerContent.scss",
        "lines": 185
      },
      {
        "file": "app/components/AboutLogin/Inputs/index.js",
        "lines": 80
      },
      {
        "file": "app/components/AboutLogin/TabList/index.js",
        "lines": 64
      },
      {
        "file": "app/components/AboutLogin/TabList/tabList.scss",
        "lines": 31
      },
      {
        "file": "app/components/AboutLogin/Inputs/inputs.scss",
        "lines": 18
      },
      {
        "file": "app/components/AboutLogin/FindPassword/messages(1).js",
        "lines": 14
      },
      {
        "file": "app/components/AboutLogin/Inputs/messages.js",
        "lines": 14
      },
      {
        "file": "app/components/AboutLogin/Login/messages.js",
        "lines": 14
      },
      {
        "file": "app/components/AboutLogin/RegisterContent/messages.js",
        "lines": 14
      },
      {
        "file": "app/components/AboutLogin/SvwClubRegisterContent/messages.js",
        "lines": 14
      },
      {
        "file": "app/components/AboutLogin/TabList/messages.js",
        "lines": 14
      },
      {
        "file": "app/components/AboutLogin/FindPassword/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/components/AboutLogin/Inputs/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/components/AboutLogin/Login/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/components/AboutLogin/RegisterContent/tests/index.test.js",
        "lines": 11
      }
    ],
    "confidence": 0.15,
    "aliases": []
  },
  {
    "key": "SVW-WEB::app/containers/Myaccount",
    "label": "Myaccount",
    "name": "app/containers/Myaccount",
    "page": {
      "path": "/myaccount",
      "rawPath": "/myaccount",
      "name": "Myaccount",
      "kind": "account",
      "dir": "app/containers/Myaccount",
      "from": "route",
      "content": {
        "labels": [],
        "stateKeys": [
          "AccountList",
          "AccountList.res",
          "res",
          "edit",
          "flag",
          "imageUrl",
          "headers",
          "userName",
          "sex",
          "date",
          "portraitPic",
          "value",
          "flag1"
        ],
        "actions": [
          "DEFAULT_ACTION",
          "LOAD_API_ACCOUNT_ACTION",
          "LOAD_API_ACCOUNT_DONE_ACTION",
          "LOAD_API_ERROR_ACTION",
          "LOAD_API_ACCOUNT_RESULT_ACTION"
        ],
        "enums": [],
        "actionFns": [
          "loadApiAccountAction",
          "loadApiAccountDoneAction",
          "loadApiAccountResultAction",
          "loadApiErrorAction",
          "defaultAction"
        ],
        "components": [
          {
            "name": "HeaderLogin",
            "from": "../../components/HeaderLogin"
          },
          {
            "name": "HeaderMenu",
            "from": "../../components/UserCenter/HeaderMenu"
          },
          {
            "name": "UserCenterNav",
            "from": "../../components/UserCenter/UserCenterNav"
          },
          {
            "name": "Left",
            "from": "./Left"
          },
          {
            "name": "TopMenu",
            "from": "./TopMenu"
          },
          {
            "name": "LoginFooter",
            "from": "../../components/LoginFooter"
          },
          {
            "name": "Copyright",
            "from": "../../components/Copyright"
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
        "name": "Myaccount",
        "label": "用户 / 账号",
        "dir": "app/containers/Myaccount",
        "type": "功能目录",
        "file": "app/containers/Myaccount/index.js",
        "lines": 317,
        "fileCount": 7,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Myaccount",
            "DEFAULT_ACTION",
            "LOAD_API_ACCOUNT_ACTION",
            "LOAD_API_ACCOUNT_DONE_ACTION",
            "LOAD_API_ERROR_ACTION",
            "LOAD_API_ACCOUNT_RESULT_ACTION",
            "default"
          ],
          "imports": [
            "react",
            "prop-types",
            "react-redux",
            "react-intl",
            "reselect",
            "antd",
            "styled-components",
            "enzyme"
          ],
          "elements": [
            "Left",
            "TopMenu",
            "Myaccount"
          ],
          "props": [
            "activyIndex"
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
              "file": "app/containers/Myaccount/index.js",
              "lines": 317
            },
            {
              "file": "app/containers/Myaccount/myaccount.scss",
              "lines": 294
            },
            {
              "file": "app/containers/Myaccount/actions.js",
              "lines": 57
            },
            {
              "file": "app/containers/Myaccount/sagas.js",
              "lines": 39
            },
            {
              "file": "app/containers/Myaccount/reducer.js",
              "lines": 34
            },
            {
              "file": "app/containers/Myaccount/Left/index.js",
              "lines": 33
            },
            {
              "file": "app/containers/Myaccount/TopMenu/index.js",
              "lines": 32
            },
            {
              "file": "app/containers/Myaccount/selectors.js",
              "lines": 30
            },
            {
              "file": "app/containers/Myaccount/TopMenu/index.scss",
              "lines": 25
            },
            {
              "file": "app/containers/Myaccount/Left/index.scss",
              "lines": 24
            },
            {
              "file": "app/containers/Myaccount/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/Myaccount/constants.js",
              "lines": 16
            },
            {
              "file": "app/containers/Myaccount/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/Myaccount/Left/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/Myaccount/TopMenu/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/Myaccount/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/Myaccount/Left/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Myaccount/TopMenu/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Myaccount/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Myaccount/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Myaccount/tests/reducer.test.js",
              "lines": 10
            }
          ]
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
        "file": "app/containers/Myaccount/index.js",
        "lines": 317
      },
      {
        "file": "app/containers/Myaccount/myaccount.scss",
        "lines": 294
      },
      {
        "file": "app/containers/Myaccount/actions.js",
        "lines": 57
      },
      {
        "file": "app/containers/Myaccount/sagas.js",
        "lines": 39
      },
      {
        "file": "app/containers/Myaccount/reducer.js",
        "lines": 34
      },
      {
        "file": "app/containers/Myaccount/Left/index.js",
        "lines": 33
      },
      {
        "file": "app/containers/Myaccount/TopMenu/index.js",
        "lines": 32
      },
      {
        "file": "app/containers/Myaccount/selectors.js",
        "lines": 30
      },
      {
        "file": "app/containers/Myaccount/TopMenu/index.scss",
        "lines": 25
      },
      {
        "file": "app/containers/Myaccount/Left/index.scss",
        "lines": 24
      },
      {
        "file": "app/containers/Myaccount/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/Myaccount/constants.js",
        "lines": 16
      },
      {
        "file": "app/containers/Myaccount/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/Myaccount/Left/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/Myaccount/TopMenu/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/Myaccount/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/Myaccount/Left/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Myaccount/TopMenu/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Myaccount/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Myaccount/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Myaccount/tests/reducer.test.js",
        "lines": 10
      }
    ],
    "confidence": 0,
    "aliases": []
  },
  {
    "key": "SVW-WEB::app/containers/MyAddress",
    "label": "MyAddress",
    "name": "app/containers/MyAddress",
    "page": {
      "path": "/myaddress",
      "rawPath": "/myaddress",
      "name": "MyAddress",
      "kind": "account",
      "dir": "app/containers/MyAddress",
      "from": "route",
      "content": {
        "labels": [],
        "stateKeys": [
          "addressList"
        ],
        "actions": [
          "DEFAULT_ACTION",
          "ADDRESS_LIST_ACTION",
          "ADDRESS_LIST_DONE_ACTION"
        ],
        "enums": [],
        "actionFns": [
          "addressListAction",
          "addressListDoneAction",
          "defaultAction"
        ],
        "components": [
          {
            "name": "PageTitle",
            "from": "../../components/PageTitle"
          },
          {
            "name": "HeaderLogin",
            "from": "../../components/HeaderLogin"
          },
          {
            "name": "HeaderMenu",
            "from": "../../components/UserCenter/HeaderMenu"
          },
          {
            "name": "UserCenterNav",
            "from": "../../components/UserCenter/UserCenterNav"
          },
          {
            "name": "Left",
            "from": "../../containers/Myaccount/Left"
          },
          {
            "name": "SaveAddress",
            "from": "./SaveAddress"
          },
          {
            "name": "AddressLists",
            "from": "./AddressLists"
          },
          {
            "name": "LoginFooter",
            "from": "../../components/LoginFooter"
          },
          {
            "name": "Copyright",
            "from": "../../components/Copyright"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "MyAddress",
        "label": "MyAddress",
        "dir": "app/containers/MyAddress",
        "type": "功能目录",
        "file": "app/containers/MyAddress/SaveAddress/index.js",
        "lines": 265,
        "fileCount": 7,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "MyAddress",
            "DEFAULT_ACTION",
            "ADDRESS_LIST_ACTION",
            "ADDRESS_LIST_DONE_ACTION",
            "default"
          ],
          "imports": [
            "react",
            "styled-components",
            "react-intl",
            "antd",
            "prop-types",
            "react-redux",
            "reselect",
            "enzyme"
          ],
          "elements": [
            "PageTitle",
            "HeaderLogin",
            "HeaderMenu",
            "UserCenterNav",
            "Left",
            "SaveAddress",
            "AddressLists",
            "LoginFooter",
            "Copyright",
            "MyAddress"
          ],
          "props": [
            "deleteAddress",
            "SetDefault",
            "addressListRequest",
            "data",
            "addressList"
          ],
          "state": [
            "options",
            "province",
            "areas",
            "flag",
            "flag1",
            "commonAddr",
            "curId"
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
              "file": "app/containers/MyAddress/SaveAddress/index.scss",
              "lines": 312
            },
            {
              "file": "app/containers/MyAddress/SaveAddress/index.js",
              "lines": 265
            },
            {
              "file": "app/containers/MyAddress/AddressLists/index.scss",
              "lines": 232
            },
            {
              "file": "app/containers/MyAddress/AddressLists/index.js",
              "lines": 113
            },
            {
              "file": "app/containers/MyAddress/index.js",
              "lines": 92
            },
            {
              "file": "app/containers/MyAddress/sagas.js",
              "lines": 37
            },
            {
              "file": "app/containers/MyAddress/reducer.js",
              "lines": 29
            },
            {
              "file": "app/containers/MyAddress/actions.js",
              "lines": 28
            },
            {
              "file": "app/containers/MyAddress/selectors.js",
              "lines": 26
            },
            {
              "file": "app/containers/MyAddress/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/MyAddress/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/MyAddress/index.scss",
              "lines": 15
            },
            {
              "file": "app/containers/MyAddress/AddressLists/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/MyAddress/SaveAddress/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/MyAddress/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/MyAddress/constants.js",
              "lines": 12
            },
            {
              "file": "app/containers/MyAddress/AddressLists/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/MyAddress/SaveAddress/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/MyAddress/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/MyAddress/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/MyAddress/tests/reducer.test.js",
              "lines": 10
            }
          ]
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
        "file": "app/containers/MyAddress/SaveAddress/index.scss",
        "lines": 312
      },
      {
        "file": "app/containers/MyAddress/SaveAddress/index.js",
        "lines": 265
      },
      {
        "file": "app/containers/MyAddress/AddressLists/index.scss",
        "lines": 232
      },
      {
        "file": "app/containers/MyAddress/AddressLists/index.js",
        "lines": 113
      },
      {
        "file": "app/containers/MyAddress/index.js",
        "lines": 92
      },
      {
        "file": "app/containers/MyAddress/sagas.js",
        "lines": 37
      },
      {
        "file": "app/containers/MyAddress/reducer.js",
        "lines": 29
      },
      {
        "file": "app/containers/MyAddress/actions.js",
        "lines": 28
      },
      {
        "file": "app/containers/MyAddress/selectors.js",
        "lines": 26
      },
      {
        "file": "app/containers/MyAddress/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/MyAddress/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/MyAddress/index.scss",
        "lines": 15
      },
      {
        "file": "app/containers/MyAddress/AddressLists/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/MyAddress/SaveAddress/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/MyAddress/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/MyAddress/constants.js",
        "lines": 12
      },
      {
        "file": "app/containers/MyAddress/AddressLists/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/MyAddress/SaveAddress/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/MyAddress/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/MyAddress/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/MyAddress/tests/reducer.test.js",
        "lines": 10
      }
    ],
    "confidence": 0,
    "aliases": []
  },
  {
    "key": "SVW-WEB::app/containers/MyCarConfigList",
    "label": "MyCarConfigList",
    "name": "app/containers/MyCarConfigList",
    "page": {
      "path": "/configlist",
      "rawPath": "/configlist",
      "name": "MyCarConfigList",
      "kind": "form",
      "dir": "app/containers/MyCarConfigList",
      "from": "route",
      "content": {
        "labels": [],
        "stateKeys": [
          "carConfigList",
          "pageSize",
          "showType"
        ],
        "actions": [
          "DEFAULT_ACTION",
          "GET_LIST_ACTION",
          "GET_LIST_DONE_ACTION"
        ],
        "enums": [],
        "actionFns": [
          "defaultAction",
          "getCarListAction",
          "getCarListDoneAction"
        ],
        "components": [
          {
            "name": "LeftMenu",
            "from": "../../components/UserCenter/LeftMenu"
          },
          {
            "name": "HeaderMenu",
            "from": "../../components/UserCenter/HeaderMenu"
          },
          {
            "name": "UserCenterNav",
            "from": "../../components/UserCenter/UserCenterNav"
          },
          {
            "name": "HeaderLogin",
            "from": "../../components/HeaderLogin"
          },
          {
            "name": "LoginFooter",
            "from": "../../components/LoginFooter"
          },
          {
            "name": "Copyright",
            "from": "../../components/Copyright"
          },
          {
            "name": "constant",
            "from": "../../config/CONSTANT"
          },
          {
            "name": "PageTitle",
            "from": "../../components/PageTitle"
          },
          {
            "name": "Indicator",
            "from": "../../components/LoadingIndicator"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "MyCarConfigList",
        "label": "配置中心",
        "dir": "app/containers/MyCarConfigList",
        "type": "功能目录",
        "file": "app/containers/MyCarConfigList/index.js",
        "lines": 272,
        "fileCount": 7,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "MyCarConfigList",
            "DEFAULT_ACTION",
            "GET_LIST_ACTION",
            "GET_LIST_DONE_ACTION",
            "defaultSaga",
            "getCarConfigListDataSaga",
            "getCarListData",
            "defaultAction",
            "getCarListAction",
            "getCarListDoneAction",
            "default",
            "selectMyCarConfigListDomain",
            "makeSelectMyCarConfigListData"
          ],
          "imports": [
            "react",
            "prop-types",
            "react-redux",
            "reselect",
            "antd",
            "enzyme",
            "redux-saga",
            "react-router-redux",
            "immutable"
          ],
          "elements": [
            "MyCarConfigList"
          ],
          "props": [
            "getCarList"
          ],
          "state": [
            "pageSize",
            "showType"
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
              "file": "app/containers/MyCarConfigList/index.js",
              "lines": 272
            },
            {
              "file": "app/containers/MyCarConfigList/index.scss",
              "lines": 213
            },
            {
              "file": "app/containers/MyCarConfigList/sagas.js",
              "lines": 36
            },
            {
              "file": "app/containers/MyCarConfigList/reducer.js",
              "lines": 32
            },
            {
              "file": "app/containers/MyCarConfigList/actions.js",
              "lines": 31
            },
            {
              "file": "app/containers/MyCarConfigList/selectors.js",
              "lines": 30
            },
            {
              "file": "app/containers/MyCarConfigList/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/MyCarConfigList/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/MyCarConfigList/constants.js",
              "lines": 11
            },
            {
              "file": "app/containers/MyCarConfigList/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/MyCarConfigList/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/MyCarConfigList/tests/reducer.test.js",
              "lines": 10
            }
          ]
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
        "file": "app/containers/MyCarConfigList/index.js",
        "lines": 272
      },
      {
        "file": "app/containers/MyCarConfigList/index.scss",
        "lines": 213
      },
      {
        "file": "app/containers/MyCarConfigList/sagas.js",
        "lines": 36
      },
      {
        "file": "app/containers/MyCarConfigList/reducer.js",
        "lines": 32
      },
      {
        "file": "app/containers/MyCarConfigList/actions.js",
        "lines": 31
      },
      {
        "file": "app/containers/MyCarConfigList/selectors.js",
        "lines": 30
      },
      {
        "file": "app/containers/MyCarConfigList/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/MyCarConfigList/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/MyCarConfigList/constants.js",
        "lines": 11
      },
      {
        "file": "app/containers/MyCarConfigList/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/MyCarConfigList/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/MyCarConfigList/tests/reducer.test.js",
        "lines": 10
      }
    ],
    "confidence": 0,
    "aliases": []
  },
  {
    "key": "SVW-WEB::app/containers/MyFavoritesList",
    "label": "MyFavoritesList",
    "name": "app/containers/MyFavoritesList",
    "page": {
      "path": "/myfavoriteslist",
      "rawPath": "/myfavoriteslist",
      "name": "MyFavoritesList",
      "kind": "account",
      "dir": "app/containers/MyFavoritesList",
      "from": "route",
      "content": {
        "labels": [],
        "stateKeys": [
          "proData",
          "shopData",
          "prodPageNo",
          "shopPageNo",
          "pageSize",
          "topCategoryIdState"
        ],
        "actions": [
          "DEFAULT_ACTION",
          "GET_FAV_PROD_ACTION",
          "GET_FAV_PROD_DONE_ACTION",
          "GET_FAV_SHOP_ACTION",
          "GET_FAV_SHOP_DONE_ACTION",
          "DEL_PROD_ACTION",
          "DEL_SHOP_ACTION"
        ],
        "enums": [],
        "actionFns": [
          "defaultAction",
          "getFavProdAction",
          "getFavProdDoneAction",
          "getFavShopAction",
          "getFavShopDoneAction",
          "delProdAction",
          "delShopAction"
        ],
        "components": [
          {
            "name": "LeftMenu",
            "from": "../../components/UserCenter/LeftMenu"
          },
          {
            "name": "HeaderMenu",
            "from": "../../components/UserCenter/HeaderMenu"
          },
          {
            "name": "UserCenterNav",
            "from": "../../components/UserCenter/UserCenterNav"
          },
          {
            "name": "HeaderLogin",
            "from": "../../components/HeaderLogin"
          },
          {
            "name": "LoginFooter",
            "from": "../../components/LoginFooter"
          },
          {
            "name": "Copyright",
            "from": "../../components/Copyright"
          },
          {
            "name": "Indicator",
            "from": "../../components/LoadingIndicator"
          },
          {
            "name": "constant",
            "from": "../../config/CONSTANT"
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
        "name": "MyFavoritesList",
        "label": "列表页",
        "dir": "app/containers/MyFavoritesList",
        "type": "功能目录",
        "file": "app/containers/MyFavoritesList/index.js",
        "lines": 266,
        "fileCount": 7,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "MyFavoritesList",
            "DEFAULT_ACTION",
            "GET_FAV_PROD_ACTION",
            "GET_FAV_PROD_DONE_ACTION",
            "GET_FAV_SHOP_ACTION",
            "GET_FAV_SHOP_DONE_ACTION",
            "DEL_PROD_ACTION",
            "DEL_SHOP_ACTION",
            "defaultSaga",
            "getMyFavoProDataSaga",
            "delMyFavoProListSaga",
            "getMyFavoShopDataSaga",
            "delMyFavoShopListSaga",
            "getMyFavoProData",
            "getMyFavoShopData",
            "delMyFavoProList",
            "delMyFavoShopList",
            "defaultAction",
            "getFavProdAction",
            "getFavProdDoneAction",
            "getFavShopAction",
            "getFavShopDoneAction",
            "delProdAction",
            "delShopAction"
          ],
          "imports": [
            "react",
            "prop-types",
            "react-redux",
            "reselect",
            "antd",
            "enzyme",
            "redux-saga",
            "react-router-redux",
            "immutable"
          ],
          "elements": [
            "MyFavoritesList"
          ],
          "props": [
            "getShopData",
            "getProData"
          ],
          "state": [
            "pageSize",
            "topCategoryIdState"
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
              "file": "app/containers/MyFavoritesList/index.js",
              "lines": 266
            },
            {
              "file": "app/containers/MyFavoritesList/index.scss",
              "lines": 218
            },
            {
              "file": "app/containers/MyFavoritesList/sagas.js",
              "lines": 119
            },
            {
              "file": "app/containers/MyFavoritesList/actions.js",
              "lines": 62
            },
            {
              "file": "app/containers/MyFavoritesList/reducer.js",
              "lines": 47
            },
            {
              "file": "app/containers/MyFavoritesList/selectors.js",
              "lines": 35
            },
            {
              "file": "app/containers/MyFavoritesList/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/MyFavoritesList/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/MyFavoritesList/constants.js",
              "lines": 15
            },
            {
              "file": "app/containers/MyFavoritesList/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/MyFavoritesList/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/MyFavoritesList/tests/reducer.test.js",
              "lines": 10
            }
          ]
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
        "file": "app/containers/MyFavoritesList/index.js",
        "lines": 266
      },
      {
        "file": "app/containers/MyFavoritesList/index.scss",
        "lines": 218
      },
      {
        "file": "app/containers/MyFavoritesList/sagas.js",
        "lines": 119
      },
      {
        "file": "app/containers/MyFavoritesList/actions.js",
        "lines": 62
      },
      {
        "file": "app/containers/MyFavoritesList/reducer.js",
        "lines": 47
      },
      {
        "file": "app/containers/MyFavoritesList/selectors.js",
        "lines": 35
      },
      {
        "file": "app/containers/MyFavoritesList/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/MyFavoritesList/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/MyFavoritesList/constants.js",
        "lines": 15
      },
      {
        "file": "app/containers/MyFavoritesList/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/MyFavoritesList/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/MyFavoritesList/tests/reducer.test.js",
        "lines": 10
      }
    ],
    "confidence": 0,
    "aliases": []
  },
  {
    "key": "SVW-WEB::app/containers/MyOrderDetail",
    "label": "订单",
    "name": "订单",
    "page": {
      "path": "/order",
      "rawPath": "/order",
      "name": "Order",
      "kind": "order",
      "dir": "app/containers/Order",
      "from": "route",
      "content": {
        "labels": [
          "订单详情",
          "取消成功！",
          "取消失败！",
          "没有相应的物流数据",
          "收货成功!",
          "收货失败!",
          "姓名",
          "手机",
          "下订姓名需与实际购车人姓名保持一致",
          "下订手机需与实际购车人手机号保持一致",
          "购车人信息",
          "合计",
          "已节省",
          "提交订单",
          "优惠劵",
          "优惠码",
          "如有优惠码，请输入优惠码",
          "张可用",
          "已选",
          "张",
          "确认订单",
          "配送方式",
          "邮寄",
          "运费",
          "编辑",
          "完成",
          "设为默认地址",
          "取消",
          "地址",
          "删除",
          "全选",
          "新增收货地址",
          "编辑地址",
          "收货地址列表为空",
          "设置成功",
          "删除地址",
          "确定删除么",
          "确定",
          "删除成功",
          "请输入购车人姓名",
          "请输入购车人手机号码",
          "请输入正确的手机号码",
          "请输入正确的姓名",
          "请输入手机号码"
        ],
        "stateKeys": [
          "orderdetail",
          "err",
          "deliveryMessage",
          "otdOrder",
          "orderDetailTemp",
          "orderId",
          "orderId.res",
          "orderResult",
          "orderResult.res",
          "orderParams",
          "orderParams.res",
          "res",
          "remarkText",
          "addressList",
          "edit",
          "onOff",
          "orderlist",
          "pageSize",
          "paymentShow",
          "type"
        ],
        "actions": [
          "DEFAULT_ACTION",
          "LOAD_ORDERDETAIL_ACTION",
          "LOAD_DONE_ACTION",
          "LOAD_ERR_ACTION",
          "GET_SUBNUM_ACTION",
          "CANCEL_ORDER_ACTION",
          "CANCEL_ORDER_RESULT_ACTION",
          "CONCEL_ORDER_RESULT_ERR_ACTION",
          "GET_DELIVERY_ACTION",
          "GET_URL_ACTION",
          "CONFIRM_ORDER_ACTION",
          "RESET_DELIVERY_ACTION",
          "GET_OTDORDER_ACTION",
          "GET_OTDORDER_SUC_ACTION",
          "GET_OTDORDER_ERR_ACTION",
          "OTD_ORDER_RESET_ACTION",
          "LOAD_API_ORDER_ACTION",
          "LOAD_API_ORDER_DONE_ACTION",
          "LOAD_API_ORDER_SUBMIT_ACTION",
          "LOAD_API_ORDER_SUBMIT_DONE_ACTION",
          "LOAD_API_ERROR_ACTION",
          "CLEAR_DATA_ACTION",
          "LOAD_ORDER_LIST_ACTION",
          "LOAD_ORDER_LIST_DONE_ACTION"
        ],
        "enums": [],
        "actionFns": [
          "defaultAction",
          "loadOrderDetailActoin",
          "loadOrderDetailDoneActoin",
          "loadErrorActoin",
          "getSubNumActoin",
          "cancelOrderActoin",
          "cancelOrderResultActoin",
          "cancelOrderResultErrActoin",
          "getURLActoin",
          "getDeliveryActoin",
          "confirmOrderActoin",
          "resetDeliveryAction",
          "getOtdOrderAction",
          "getOtdOderSucAction",
          "getOtdOrderErrAction",
          "resetOtdOrderAction",
          "loadApiOrderAction",
          "loadApiOrderDoneAction",
          "loadApiOrderSubmitAction",
          "loadApiOrderSubmitDoneAction",
          "loadApiErrorAction",
          "clearData",
          "loadOrderListAction",
          "loadOrderListDoneAction"
        ],
        "components": [
          {
            "name": "LoadingIndicator",
            "from": "../../components/LoadingIndicator"
          },
          {
            "name": "PageTitle",
            "from": "../../components/PageTitle"
          },
          {
            "name": "OtdOrderDetail",
            "from": "../../components/OtdOrderDetail"
          },
          {
            "name": "SubHeader",
            "from": "../../components/SubHeader"
          },
          {
            "name": "EmptyPage",
            "from": "../../components/EmptyPage"
          },
          {
            "name": "OrderAddress",
            "from": "../../components/OrderAddress"
          },
          {
            "name": "OrderCoupon",
            "from": "../../components/OrderCoupon"
          },
          {
            "name": "ShopList",
            "from": "../../components/ShopList"
          },
          {
            "name": "OrderMessage",
            "from": "../../components/OrderMessage"
          },
          {
            "name": "OrderSubtotal",
            "from": "../../components/OrderSubtotal"
          },
          {
            "name": "OrderVirtualSendType",
            "from": "../../components/OrderVirtualSendType"
          },
          {
            "name": "DiscountCode",
            "from": "./DiscountCode"
          },
          {
            "name": "LeftMenu",
            "from": "../../components/UserCenter/LeftMenu"
          },
          {
            "name": "HeaderMenu",
            "from": "../../components/UserCenter/HeaderMenu"
          },
          {
            "name": "UserCenterNav",
            "from": "../../components/UserCenter/UserCenterNav"
          },
          {
            "name": "HeaderLogin",
            "from": "../../components/HeaderLogin"
          },
          {
            "name": "LoginFooter",
            "from": "../../components/LoginFooter"
          },
          {
            "name": "Copyright",
            "from": "../../components/Copyright"
          },
          {
            "name": "constant",
            "from": "../../config/CONSTANT"
          },
          {
            "name": "Indicator",
            "from": "../../components/LoadingIndicator"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "MyOrderDetail",
        "label": "详情页",
        "dir": "app/containers/MyOrderDetail",
        "type": "功能目录",
        "file": "app/containers/MyOrderDetail/index.js",
        "lines": 97,
        "fileCount": 7,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "MyOrderDetail",
            "DEFAULT_ACTION",
            "GET_DETAIL_ACTION",
            "GET_DETAIL_SUC_ACTION",
            "GET_DETAIL_ERR_ACTION",
            "GET_LOGISTICS_ACTION",
            "GET_LOGISTICS_SUC_ACTION",
            "GET_LOGISTICS_ERR_ACTION",
            "defaultAction",
            "getDetailAction",
            "getDetailSucAction",
            "getDetailErrAction",
            "getLogisticsAction",
            "getLogisticsSucAction",
            "getLogisticsErrAction",
            "getDetailSaga",
            "getOrderDetail",
            "getLogisticsSaga",
            "getLogistics",
            "default",
            "selectMyOrderDetailDomain",
            "makeSelectOrderDetail",
            "makeSelectLogisticsData"
          ],
          "imports": [
            "react",
            "prop-types",
            "react-redux",
            "react-intl",
            "reselect",
            "react-router-redux",
            "enzyme",
            "redux-saga",
            "antd",
            "immutable"
          ],
          "elements": [
            "HeaderLogin",
            "HeaderMenu",
            "UserCenterNav",
            "Progress",
            "Logistics",
            "OrderDetailList",
            "MyOrderDetail"
          ],
          "props": [
            "getDetail",
            "location",
            "OrderDetail",
            "pushUrl"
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
              "file": "app/containers/MyOrderDetail/myOrderDetail.scss",
              "lines": 423
            },
            {
              "file": "app/containers/MyOrderDetail/index.js",
              "lines": 97
            },
            {
              "file": "app/containers/MyOrderDetail/actions.js",
              "lines": 63
            },
            {
              "file": "app/containers/MyOrderDetail/sagas.js",
              "lines": 60
            },
            {
              "file": "app/containers/MyOrderDetail/reducer.js",
              "lines": 39
            },
            {
              "file": "app/containers/MyOrderDetail/selectors.js",
              "lines": 37
            },
            {
              "file": "app/containers/MyOrderDetail/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/MyOrderDetail/constants.js",
              "lines": 16
            },
            {
              "file": "app/containers/MyOrderDetail/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/MyOrderDetail/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/MyOrderDetail/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/MyOrderDetail/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/MyOrderDetail/tests/reducer.test.js",
              "lines": 10
            }
          ]
        }
      },
      {
        "name": "Order",
        "label": "订单管理",
        "dir": "app/containers/Order",
        "type": "功能目录",
        "file": "app/containers/Order/OrderDetail/index.js",
        "lines": 538,
        "fileCount": 7,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Order",
            "default"
          ],
          "imports": [
            "react",
            "antd",
            "config",
            "react-redux",
            "reselect",
            "components",
            "styled-components",
            "enzyme"
          ],
          "elements": [
            "OrderTitle",
            "AddressList",
            "AddressListEmpty",
            "AddressDone",
            "AddressListItem",
            "AddressAddOrEdit"
          ],
          "props": [
            "data",
            "OrderResult",
            "orderAddress",
            "callbackClose",
            "addressType",
            "callbackSave",
            "orderDetailRequest",
            "couponList",
            "couponListRequest",
            "addressListRequest",
            "clearData",
            "callback",
            "orderId",
            "otherCallBack",
            "orderDetail",
            "addressList",
            "callbackAddressAdd",
            "callbackAdd",
            "active",
            "orderNum",
            "payMoney",
            "params"
          ],
          "state": [
            "couponPrice",
            "name",
            "showAddress",
            "pickerVlue",
            "flag",
            "isOpen"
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
              "file": "app/containers/Order/order.scss",
              "lines": 663
            },
            {
              "file": "app/containers/Order/OrderDetail/index.js",
              "lines": 538
            },
            {
              "file": "app/containers/Order/AddressAddOrEdit/index.js",
              "lines": 526
            },
            {
              "file": "app/containers/Order/index.js",
              "lines": 165
            },
            {
              "file": "app/containers/Order/OrderAddress/index.js",
              "lines": 162
            },
            {
              "file": "app/containers/Order/Payment/index.js",
              "lines": 150
            },
            {
              "file": "app/containers/Order/Payment/index.scss",
              "lines": 96
            },
            {
              "file": "app/containers/Order/sagas.js",
              "lines": 84
            },
            {
              "file": "app/containers/Order/actions.js",
              "lines": 61
            },
            {
              "file": "app/containers/Order/selectors.js",
              "lines": 41
            },
            {
              "file": "app/containers/Order/reducer.js",
              "lines": 37
            },
            {
              "file": "app/containers/Order/OrderTitle/index.js",
              "lines": 28
            },
            {
              "file": "app/containers/Order/constants.js",
              "lines": 25
            },
            {
              "file": "app/containers/Order/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/Order/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/Order/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/Order/OrderAddress/index.scss",
              "lines": 12
            },
            {
              "file": "app/containers/Order/AddressAddOrEdit/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Order/OrderAddress/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Order/OrderDetail/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Order/OrderTitle/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Order/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Order/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Order/tests/reducer.test.js",
              "lines": 10
            }
          ]
        }
      },
      {
        "name": "OrderList",
        "label": "列表页",
        "dir": "app/containers/OrderList",
        "type": "功能目录",
        "file": "app/containers/OrderList/index.js",
        "lines": 380,
        "fileCount": 7,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "OrderList",
            "DEFAULT_ACTION",
            "LOAD_ORDER_LIST_ACTION",
            "LOAD_ORDER_LIST_DONE_ACTION",
            "defaultSaga",
            "getOrderListData",
            "defaultAction",
            "loadOrderListAction",
            "loadOrderListDoneAction",
            "default",
            "makeSelectOrderList",
            "makeSelectOrderListData"
          ],
          "imports": [
            "react",
            "prop-types",
            "react-redux",
            "reselect",
            "components",
            "antd",
            "react-router-redux",
            "enzyme",
            "immutable",
            "redux-saga",
            "qrcode.react"
          ],
          "elements": [
            "OrderList"
          ],
          "props": [
            "location"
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
              "file": "app/containers/OrderList/index.js",
              "lines": 380
            },
            {
              "file": "app/containers/OrderList/index.scss",
              "lines": 154
            },
            {
              "file": "app/containers/OrderList/reducer.js",
              "lines": 32
            },
            {
              "file": "app/containers/OrderList/sagas.js",
              "lines": 32
            },
            {
              "file": "app/containers/OrderList/selectors.js",
              "lines": 31
            },
            {
              "file": "app/containers/OrderList/actions.js",
              "lines": 30
            },
            {
              "file": "app/containers/OrderList/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/OrderList/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/OrderList/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/OrderList/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/OrderList/constants.js",
              "lines": 10
            },
            {
              "file": "app/containers/OrderList/tests/reducer.test.js",
              "lines": 10
            }
          ]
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
      "exports": [
        "OrderList",
        "LOAD_ORDER_LIST_ACTION",
        "LOAD_ORDER_LIST_DONE_ACTION",
        "defaultSaga",
        "getOrderListData",
        "loadOrderListAction",
        "loadOrderListDoneAction",
        "makeSelectOrderList",
        "makeSelectOrderListData"
      ],
      "imports": [],
      "elements": [],
      "props": [
        "payMoney",
        "params"
      ],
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
        "file": "app/containers/MyOrderDetail/myOrderDetail.scss",
        "lines": 423
      },
      {
        "file": "app/containers/MyOrderDetail/index.js",
        "lines": 97
      },
      {
        "file": "app/containers/MyOrderDetail/actions.js",
        "lines": 63
      },
      {
        "file": "app/containers/MyOrderDetail/sagas.js",
        "lines": 60
      },
      {
        "file": "app/containers/MyOrderDetail/reducer.js",
        "lines": 39
      },
      {
        "file": "app/containers/MyOrderDetail/selectors.js",
        "lines": 37
      },
      {
        "file": "app/containers/MyOrderDetail/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/MyOrderDetail/constants.js",
        "lines": 16
      },
      {
        "file": "app/containers/MyOrderDetail/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/MyOrderDetail/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/MyOrderDetail/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/MyOrderDetail/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/MyOrderDetail/tests/reducer.test.js",
        "lines": 10
      },
      {
        "file": "app/containers/Order/order.scss",
        "lines": 663
      },
      {
        "file": "app/containers/Order/OrderDetail/index.js",
        "lines": 538
      },
      {
        "file": "app/containers/Order/AddressAddOrEdit/index.js",
        "lines": 526
      },
      {
        "file": "app/containers/Order/index.js",
        "lines": 165
      },
      {
        "file": "app/containers/Order/OrderAddress/index.js",
        "lines": 162
      },
      {
        "file": "app/containers/Order/Payment/index.js",
        "lines": 150
      },
      {
        "file": "app/containers/Order/Payment/index.scss",
        "lines": 96
      },
      {
        "file": "app/containers/Order/sagas.js",
        "lines": 84
      },
      {
        "file": "app/containers/Order/actions.js",
        "lines": 61
      },
      {
        "file": "app/containers/Order/selectors.js",
        "lines": 41
      },
      {
        "file": "app/containers/Order/reducer.js",
        "lines": 37
      },
      {
        "file": "app/containers/Order/OrderTitle/index.js",
        "lines": 28
      },
      {
        "file": "app/containers/Order/constants.js",
        "lines": 25
      },
      {
        "file": "app/containers/Order/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/Order/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/Order/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/Order/OrderAddress/index.scss",
        "lines": 12
      },
      {
        "file": "app/containers/Order/AddressAddOrEdit/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Order/OrderAddress/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Order/OrderDetail/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Order/OrderTitle/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Order/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Order/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Order/tests/reducer.test.js",
        "lines": 10
      },
      {
        "file": "app/containers/OrderList/index.js",
        "lines": 380
      },
      {
        "file": "app/containers/OrderList/index.scss",
        "lines": 154
      },
      {
        "file": "app/containers/OrderList/reducer.js",
        "lines": 32
      },
      {
        "file": "app/containers/OrderList/sagas.js",
        "lines": 32
      },
      {
        "file": "app/containers/OrderList/selectors.js",
        "lines": 31
      },
      {
        "file": "app/containers/OrderList/actions.js",
        "lines": 30
      },
      {
        "file": "app/containers/OrderList/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/OrderList/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/OrderList/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/OrderList/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/OrderList/constants.js",
        "lines": 10
      },
      {
        "file": "app/containers/OrderList/tests/reducer.test.js",
        "lines": 10
      }
    ],
    "confidence": 0,
    "aliases": [
      {
        "key": "SVW-WEB::app/containers/Order",
        "name": "app/containers/Order",
        "label": "Order",
        "path": "/order",
        "dir": "app/containers/Order",
        "modules": 1
      },
      {
        "key": "SVW-WEB::app/containers/OrderList",
        "name": "app/containers/OrderList",
        "label": "OrderList",
        "path": "/orderlist",
        "dir": "app/containers/OrderList",
        "modules": 1
      }
    ],
    "family": "order",
    "familyLabel": "订单"
  },
  {
    "key": "SVW-WEB::app/containers/Mypassword",
    "label": "Mypassword",
    "name": "app/containers/Mypassword",
    "page": {
      "path": "/mypassword",
      "rawPath": "/mypassword",
      "name": "Mypassword",
      "kind": "account",
      "dir": "app/containers/Mypassword",
      "from": "route",
      "content": {
        "labels": [],
        "stateKeys": [],
        "actions": [
          "DEFAULT_ACTION"
        ],
        "enums": [],
        "actionFns": [
          "defaultAction"
        ],
        "components": [
          {
            "name": "HeaderMenu",
            "from": "../../components/UserCenter/HeaderMenu"
          },
          {
            "name": "UserCenterNav",
            "from": "../../components/UserCenter/UserCenterNav"
          },
          {
            "name": "HeaderLogin",
            "from": "../../components/HeaderLogin"
          },
          {
            "name": "Left",
            "from": "../Myaccount/Left"
          },
          {
            "name": "TopMenu",
            "from": "../Myaccount/TopMenu"
          },
          {
            "name": "PassContent",
            "from": "./PassContent"
          },
          {
            "name": "LoginFooter",
            "from": "../../components/LoginFooter"
          },
          {
            "name": "Copyright",
            "from": "../../components/Copyright"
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
        "name": "Mypassword",
        "label": "Mypassword",
        "dir": "app/containers/Mypassword",
        "type": "功能目录",
        "file": "app/containers/Mypassword/PassContent/index.js",
        "lines": 216,
        "fileCount": 7,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Mypassword",
            "DEFAULT_ACTION",
            "default",
            "selectMypasswordDomain"
          ],
          "imports": [
            "react",
            "styled-components",
            "react-intl",
            "antd",
            "js-md5",
            "prop-types",
            "react-redux",
            "reselect",
            "enzyme",
            "immutable"
          ],
          "elements": [
            "PageTitle",
            "HeaderLogin",
            "HeaderMenu",
            "UserCenterNav",
            "Left",
            "TopMenu",
            "PassContent",
            "LoginFooter",
            "Copyright",
            "Mypassword"
          ],
          "props": [],
          "state": [
            "src",
            "reqRandId",
            "mobile",
            "usable",
            "clickable"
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
              "file": "app/containers/Mypassword/PassContent/index.js",
              "lines": 216
            },
            {
              "file": "app/containers/Mypassword/PassContent/index.scss",
              "lines": 213
            },
            {
              "file": "app/containers/Mypassword/index.js",
              "lines": 64
            },
            {
              "file": "app/containers/Mypassword/selectors.js",
              "lines": 26
            },
            {
              "file": "app/containers/Mypassword/reducer.js",
              "lines": 24
            },
            {
              "file": "app/containers/Mypassword/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/Mypassword/actions.js",
              "lines": 16
            },
            {
              "file": "app/containers/Mypassword/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/Mypassword/PassContent/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/Mypassword/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/Mypassword/sagas.js",
              "lines": 12
            },
            {
              "file": "app/containers/Mypassword/PassContent/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Mypassword/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Mypassword/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Mypassword/tests/reducer.test.js",
              "lines": 10
            },
            {
              "file": "app/containers/Mypassword/index.scss",
              "lines": 9
            },
            {
              "file": "app/containers/Mypassword/constants.js",
              "lines": 8
            }
          ]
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
        "file": "app/containers/Mypassword/PassContent/index.js",
        "lines": 216
      },
      {
        "file": "app/containers/Mypassword/PassContent/index.scss",
        "lines": 213
      },
      {
        "file": "app/containers/Mypassword/index.js",
        "lines": 64
      },
      {
        "file": "app/containers/Mypassword/selectors.js",
        "lines": 26
      },
      {
        "file": "app/containers/Mypassword/reducer.js",
        "lines": 24
      },
      {
        "file": "app/containers/Mypassword/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/Mypassword/actions.js",
        "lines": 16
      },
      {
        "file": "app/containers/Mypassword/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/Mypassword/PassContent/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/Mypassword/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/Mypassword/sagas.js",
        "lines": 12
      },
      {
        "file": "app/containers/Mypassword/PassContent/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Mypassword/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Mypassword/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Mypassword/tests/reducer.test.js",
        "lines": 10
      },
      {
        "file": "app/containers/Mypassword/index.scss",
        "lines": 9
      },
      {
        "file": "app/containers/Mypassword/constants.js",
        "lines": 8
      }
    ],
    "confidence": 0,
    "aliases": []
  },
  {
    "key": "SVW-WEB::app/containers/PaySuccess",
    "label": "PaySuccess",
    "name": "app/containers/PaySuccess",
    "page": {
      "path": "/paySuccess",
      "rawPath": "/paySuccess",
      "name": "PaySuccess",
      "kind": "order",
      "dir": "app/containers/PaySuccess",
      "from": "route",
      "content": {
        "labels": [],
        "stateKeys": [
          "status",
          "cdTime"
        ],
        "actions": [
          "DEFAULT_ACTION"
        ],
        "enums": [],
        "actionFns": [
          "defaultAction"
        ],
        "components": [
          {
            "name": "PageTitle",
            "from": "../../components/PageTitle"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "PaySuccess",
        "label": "PaySuccess",
        "dir": "app/containers/PaySuccess",
        "type": "功能目录",
        "file": "app/containers/PaySuccess/index.js",
        "lines": 99,
        "fileCount": 7,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "PaySuccess",
            "DEFAULT_ACTION",
            "defaultAction",
            "default",
            "selectPaySuccessDomain"
          ],
          "imports": [
            "react",
            "prop-types",
            "react-router-redux",
            "react-redux",
            "react-intl",
            "reselect",
            "antd",
            "components",
            "config",
            "enzyme",
            "immutable"
          ],
          "elements": [
            "PaySuccess"
          ],
          "props": [
            "location",
            "changeRoute"
          ],
          "state": [
            "status",
            "cdTime"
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
              "file": "app/containers/PaySuccess/index.js",
              "lines": 99
            },
            {
              "file": "app/containers/PaySuccess/index.scss",
              "lines": 43
            },
            {
              "file": "app/containers/PaySuccess/selectors.js",
              "lines": 26
            },
            {
              "file": "app/containers/PaySuccess/reducer.js",
              "lines": 24
            },
            {
              "file": "app/containers/PaySuccess/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/PaySuccess/actions.js",
              "lines": 16
            },
            {
              "file": "app/containers/PaySuccess/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/PaySuccess/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/PaySuccess/sagas.js",
              "lines": 12
            },
            {
              "file": "app/containers/PaySuccess/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/PaySuccess/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/PaySuccess/tests/reducer.test.js",
              "lines": 10
            },
            {
              "file": "app/containers/PaySuccess/constants.js",
              "lines": 8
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
        "file": "app/containers/PaySuccess/index.js",
        "lines": 99
      },
      {
        "file": "app/containers/PaySuccess/index.scss",
        "lines": 43
      },
      {
        "file": "app/containers/PaySuccess/selectors.js",
        "lines": 26
      },
      {
        "file": "app/containers/PaySuccess/reducer.js",
        "lines": 24
      },
      {
        "file": "app/containers/PaySuccess/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/PaySuccess/actions.js",
        "lines": 16
      },
      {
        "file": "app/containers/PaySuccess/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/PaySuccess/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/PaySuccess/sagas.js",
        "lines": 12
      },
      {
        "file": "app/containers/PaySuccess/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/PaySuccess/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/PaySuccess/tests/reducer.test.js",
        "lines": 10
      },
      {
        "file": "app/containers/PaySuccess/constants.js",
        "lines": 8
      }
    ],
    "confidence": 0,
    "aliases": []
  },
  {
    "key": "SVW-WEB::app/containers/ProductDetail",
    "label": "ProductDetail",
    "name": "app/containers/ProductDetail",
    "page": {
      "path": "/item",
      "rawPath": "/item/:id",
      "name": "ProductDetail",
      "kind": "detail",
      "dir": "app/containers/ProductDetail",
      "from": "route",
      "content": {
        "labels": [
          "首页",
          "客服",
          "已收藏",
          "收藏",
          "加入购物车",
          "立即购买",
          "商城价格",
          "包邮",
          "库存",
          "该物品已下架",
          "购买数量",
          "提货方式",
          "电子兑换券",
          "选择经销商",
          "暂无详情",
          "此类商品没有参数",
          "暂无参数",
          "宝贝评价",
          "详情",
          "参数",
          "评论",
          "全部",
          "好评",
          "中评",
          "差评",
          "有图",
          "追评",
          "该商品不支持当前地区购买",
          "城市选择",
          "预约门店",
          "距离最近",
          "星级最高",
          "确定",
          "该商品暂时无法购买",
          "请选择城市",
          "加入购物车成功",
          "加入成功",
          "超出库存！",
          "收藏成功！",
          "请输入正确的数目！",
          "取消收藏！",
          "无法计算距离",
          "收藏商品成功",
          "收藏商品失败",
          "取消收藏成功",
          "取消收藏失败",
          "网络不给力，稍后重试",
          "经销商列表获取失败",
          "已全部加载",
          "属性",
          "商品",
          "当前库存不足"
        ],
        "stateKeys": [
          "productView",
          "headerSelectMark",
          "prodPropDtoList",
          "skuItem",
          "dealerItem",
          "opacity",
          "commentMark",
          "text",
          "flag",
          "commentSelectMark",
          "commonList",
          "navMark",
          "navSelectMark",
          "collectMark",
          "prodData"
        ],
        "actions": [
          "DEFAULT_ACTION",
          "ERROR_ACTION",
          "PRODUCT_VIEW_ACTION",
          "PRODUCT_VIEW_DONE_ACTION"
        ],
        "enums": [],
        "actionFns": [
          "defaultAction",
          "errorAction",
          "productViewAction",
          "productViewDoneAction"
        ],
        "components": [
          {
            "name": "PageTitle",
            "from": "../../components/PageTitle"
          },
          {
            "name": "ProductDetailSwiper",
            "from": "./ProductDetailSwiper"
          },
          {
            "name": "DealerList",
            "from": "../../components/DealerList"
          },
          {
            "name": "LoadingIndicator",
            "from": "../../components/LoadingIndicator"
          },
          {
            "name": "ssr",
            "from": "../../config/ssr"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "ProductDetail",
        "label": "详情页",
        "dir": "app/containers/ProductDetail",
        "type": "功能目录",
        "file": "app/containers/ProductDetail/ChangeShop/index.js",
        "lines": 353,
        "fileCount": 7,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "ProductDetail",
            "default"
          ],
          "imports": [
            "react",
            "react-intl",
            "antd",
            "react-redux",
            "reselect",
            "styled-components",
            "react-router-redux",
            "enzyme"
          ],
          "elements": [
            "EmptyPage",
            "Row",
            "Col",
            "ChangeShop"
          ],
          "props": [
            "comments",
            "ProductDetail",
            "changeRoute",
            "pid",
            "dispatch",
            "skuId",
            "firstShopId",
            "location",
            "productdetail",
            "DistributorDone",
            "getLocalCity",
            "productLeft",
            "prodId",
            "shopId",
            "isVirtualProd",
            "productNumber",
            "stocks"
          ],
          "state": [
            "options",
            "province",
            "citys",
            "areas",
            "currentIndex",
            "distributorData",
            "defaultArea",
            "dealerMsg",
            "flag",
            "isEmpty",
            "addCart"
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
              "file": "app/containers/ProductDetail/productdetail.scss",
              "lines": 465
            },
            {
              "file": "app/containers/ProductDetail/ChangeShop/index.js",
              "lines": 353
            },
            {
              "file": "app/containers/ProductDetail/ChangeShop/changeShop.scss",
              "lines": 260
            },
            {
              "file": "app/containers/ProductDetail/ProductDetailCenter/index.js",
              "lines": 244
            },
            {
              "file": "app/containers/ProductDetail/ProductDetailRight/index.js",
              "lines": 224
            },
            {
              "file": "app/containers/ProductDetail/ShoppingBtn/index.js",
              "lines": 206
            },
            {
              "file": "app/containers/ProductDetail/index.js",
              "lines": 182
            },
            {
              "file": "app/containers/ProductDetail/sagas.js",
              "lines": 176
            },
            {
              "file": "app/containers/ProductDetail/actions.js",
              "lines": 101
            },
            {
              "file": "app/containers/ProductDetail/ProductDetailLeft/index.js",
              "lines": 71
            },
            {
              "file": "app/containers/ProductDetail/reducer.js",
              "lines": 54
            },
            {
              "file": "app/containers/ProductDetail/selectors.js",
              "lines": 44
            },
            {
              "file": "app/containers/ProductDetail/ShoppingBtn/shoppingbtn.scss",
              "lines": 35
            },
            {
              "file": "app/containers/ProductDetail/constants.js",
              "lines": 20
            },
            {
              "file": "app/containers/ProductDetail/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/ProductDetail/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/ProductDetail/ChangeShop/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/ProductDetail/ProductDetailCenter/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/ProductDetail/ProductDetailLeft/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/ProductDetail/ProductDetailRight/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/ProductDetail/ShoppingBtn/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/ProductDetail/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/ProductDetail/ChangeShop/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/ProductDetail/ProductDetailCenter/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/ProductDetail/ProductDetailLeft/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/ProductDetail/ProductDetailRight/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/ProductDetail/ShoppingBtn/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/ProductDetail/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/ProductDetail/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/ProductDetail/tests/reducer.test.js",
              "lines": 10
            }
          ]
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
        "file": "app/containers/ProductDetail/productdetail.scss",
        "lines": 465
      },
      {
        "file": "app/containers/ProductDetail/ChangeShop/index.js",
        "lines": 353
      },
      {
        "file": "app/containers/ProductDetail/ChangeShop/changeShop.scss",
        "lines": 260
      },
      {
        "file": "app/containers/ProductDetail/ProductDetailCenter/index.js",
        "lines": 244
      },
      {
        "file": "app/containers/ProductDetail/ProductDetailRight/index.js",
        "lines": 224
      },
      {
        "file": "app/containers/ProductDetail/ShoppingBtn/index.js",
        "lines": 206
      },
      {
        "file": "app/containers/ProductDetail/index.js",
        "lines": 182
      },
      {
        "file": "app/containers/ProductDetail/sagas.js",
        "lines": 176
      },
      {
        "file": "app/containers/ProductDetail/actions.js",
        "lines": 101
      },
      {
        "file": "app/containers/ProductDetail/ProductDetailLeft/index.js",
        "lines": 71
      },
      {
        "file": "app/containers/ProductDetail/reducer.js",
        "lines": 54
      },
      {
        "file": "app/containers/ProductDetail/selectors.js",
        "lines": 44
      },
      {
        "file": "app/containers/ProductDetail/ShoppingBtn/shoppingbtn.scss",
        "lines": 35
      },
      {
        "file": "app/containers/ProductDetail/constants.js",
        "lines": 20
      },
      {
        "file": "app/containers/ProductDetail/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/ProductDetail/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/ProductDetail/ChangeShop/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/ProductDetail/ProductDetailCenter/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/ProductDetail/ProductDetailLeft/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/ProductDetail/ProductDetailRight/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/ProductDetail/ShoppingBtn/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/ProductDetail/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/ProductDetail/ChangeShop/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/ProductDetail/ProductDetailCenter/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/ProductDetail/ProductDetailLeft/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/ProductDetail/ProductDetailRight/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/ProductDetail/ShoppingBtn/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/ProductDetail/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/ProductDetail/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/ProductDetail/tests/reducer.test.js",
        "lines": 10
      }
    ],
    "confidence": 0,
    "aliases": []
  },
  {
    "key": "SVW-WEB::app/containers/Search",
    "label": "Search",
    "name": "app/containers/Search",
    "page": {
      "path": "/search",
      "rawPath": "/search/:id",
      "name": "Search",
      "kind": "list",
      "dir": "app/containers/Search",
      "from": "route",
      "content": {
        "labels": [
          "取消",
          "大家都在搜",
          "请输入搜索内容",
          "搜索...."
        ],
        "stateKeys": [
          "hotResult",
          "SearchResult",
          "err"
        ],
        "actions": [
          "DEFAULT_ACTION",
          "SEARCH_ACTION",
          "SEARCH_DONE_ACTION",
          "SEARCH_ERROR",
          "GETDEFAULT_ACTION",
          "SEARCHHOT_ACTION",
          "SEARCHHOT_DONE_ACTION"
        ],
        "enums": [],
        "actionFns": [
          "defaultAction",
          "getdefaultAction",
          "searchAction",
          "searchDoneAction",
          "searchhotAction",
          "searchhotDoneAction",
          "searchError"
        ],
        "components": [
          {
            "name": "PageTitle",
            "from": "../../components/PageTitle"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "Search",
        "label": "检索",
        "dir": "app/containers/Search",
        "type": "功能目录",
        "file": "app/containers/Search/index.js",
        "lines": 409,
        "fileCount": 7,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Search",
            "DEFAULT_ACTION",
            "SEARCH_LIST_ACTION",
            "SEARCH_LIST_DONE_ACTION",
            "DEFAULT_ERR_ACTION",
            "defaultSaga",
            "SearchListSaga",
            "SearchList",
            "getSearchList",
            "defaultAction",
            "searchListAction",
            "searchListDoneAction",
            "errAction",
            "default"
          ],
          "imports": [
            "react",
            "react-redux",
            "react-intl",
            "reselect",
            "antd",
            "styled-components",
            "enzyme",
            "redux-saga",
            "react-router-redux"
          ],
          "elements": [
            "EmptyPage",
            "SearchBody",
            "Search"
          ],
          "props": [
            "search"
          ],
          "state": [
            "current",
            "clickName",
            "orderSort",
            "sortTwo",
            "sortThree",
            "sortFour",
            "curPageNO",
            "pageSize",
            "methods",
            "information",
            "curProName",
            "bannerUrl"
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
              "file": "app/containers/Search/index.js",
              "lines": 409
            },
            {
              "file": "app/containers/Search/search.scss",
              "lines": 321
            },
            {
              "file": "app/containers/Search/sagas.js",
              "lines": 90
            },
            {
              "file": "app/containers/Search/SearchBody/index.js",
              "lines": 69
            },
            {
              "file": "app/containers/Search/actions.js",
              "lines": 34
            },
            {
              "file": "app/containers/Search/reducer.js",
              "lines": 30
            },
            {
              "file": "app/containers/Search/selectors.js",
              "lines": 30
            },
            {
              "file": "app/containers/Search/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/Search/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/Search/SearchBody/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/Search/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/Search/SearchBody/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Search/constants.js",
              "lines": 11
            },
            {
              "file": "app/containers/Search/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Search/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Search/tests/reducer.test.js",
              "lines": 10
            }
          ]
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
        "file": "app/containers/Search/index.js",
        "lines": 409
      },
      {
        "file": "app/containers/Search/search.scss",
        "lines": 321
      },
      {
        "file": "app/containers/Search/sagas.js",
        "lines": 90
      },
      {
        "file": "app/containers/Search/SearchBody/index.js",
        "lines": 69
      },
      {
        "file": "app/containers/Search/actions.js",
        "lines": 34
      },
      {
        "file": "app/containers/Search/reducer.js",
        "lines": 30
      },
      {
        "file": "app/containers/Search/selectors.js",
        "lines": 30
      },
      {
        "file": "app/containers/Search/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/Search/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/Search/SearchBody/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/Search/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/Search/SearchBody/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Search/constants.js",
        "lines": 11
      },
      {
        "file": "app/containers/Search/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Search/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Search/tests/reducer.test.js",
        "lines": 10
      }
    ],
    "confidence": 0,
    "aliases": []
  },
  {
    "key": "SVW-WEB::app/containers/ShoppingCart",
    "label": "ShoppingCart",
    "name": "app/containers/ShoppingCart",
    "page": {
      "path": "/cart",
      "rawPath": "/cart",
      "name": "ShoppingCart",
      "kind": "cart",
      "dir": "app/containers/ShoppingCart",
      "from": "route",
      "content": {
        "labels": [],
        "stateKeys": [
          "hasShoppingCartFoot"
        ],
        "actions": [
          "DEFAULT_ACTION",
          "GETSHOPCARTLIST_ACTION",
          "RESULTSHOPCARTLIST_ACTION"
        ],
        "enums": [],
        "actionFns": [
          "defaultAction",
          "getShopcartListAction",
          "resultShopcartListAction"
        ],
        "components": [
          {
            "name": "HeaderLogin",
            "from": "../../components/HeaderLogin"
          },
          {
            "name": "LoginFooter",
            "from": "../../components/LoginFooter"
          },
          {
            "name": "Copyright",
            "from": "../../components/Copyright"
          },
          {
            "name": "BodyTop",
            "from": "./BodyTop"
          },
          {
            "name": "BodyBottom",
            "from": "./BodyBottom"
          },
          {
            "name": "SearchInput",
            "from": "../../components/SearchInput"
          },
          {
            "name": "ShoppingCartFoot",
            "from": "./ShoppingCartFoot"
          },
          {
            "name": "BackToTop",
            "from": "../../components/BackToTop"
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
        "name": "ShoppingCart",
        "label": "ShoppingCart",
        "dir": "app/containers/ShoppingCart",
        "type": "功能目录",
        "file": "app/containers/ShoppingCart/BodyTop/index.js",
        "lines": 241,
        "fileCount": 7,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "ShopCartsList",
            "ShoppingCart",
            "default"
          ],
          "imports": [
            "react",
            "styled-components",
            "react-intl",
            "react-redux",
            "reselect",
            "antd",
            "react-router-redux",
            "enzyme"
          ],
          "elements": [
            "PageTitle",
            "HeaderLogin",
            "SearchInput",
            "BodyTop",
            "BodyBottom",
            "ShoppingCartFoot",
            "LoginFooter",
            "Copyright",
            "BackToTop",
            "Tabs",
            "TabPane",
            "Icon"
          ],
          "props": [
            "changeRoute",
            "dispatch",
            "getShopcartList",
            "currentCount",
            "ShopCartListData",
            "basketId"
          ],
          "state": [
            "flag",
            "hasShoppingCartFoot",
            "piece"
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
              "file": "app/containers/ShoppingCart/BodyTop/BodyTop.scss",
              "lines": 291
            },
            {
              "file": "app/containers/ShoppingCart/BodyTop/index.js",
              "lines": 241
            },
            {
              "file": "app/containers/ShoppingCart/BodyTop/ShopCartsList/index.js",
              "lines": 221
            },
            {
              "file": "app/containers/ShoppingCart/index.js",
              "lines": 138
            },
            {
              "file": "app/containers/ShoppingCart/BodyBottom/index.js",
              "lines": 93
            },
            {
              "file": "app/containers/ShoppingCart/ShoppingCart.scss",
              "lines": 93
            },
            {
              "file": "app/containers/ShoppingCart/sagas.js",
              "lines": 83
            },
            {
              "file": "app/containers/ShoppingCart/ShoppingCartFoot/index.js",
              "lines": 71
            },
            {
              "file": "app/containers/ShoppingCart/BodyBottom/BodyBottom.scss",
              "lines": 41
            },
            {
              "file": "app/containers/ShoppingCart/CartEmptyPage/index.js",
              "lines": 33
            },
            {
              "file": "app/containers/ShoppingCart/selectors.js",
              "lines": 32
            },
            {
              "file": "app/containers/ShoppingCart/actions.js",
              "lines": 31
            },
            {
              "file": "app/containers/ShoppingCart/reducer.js",
              "lines": 27
            },
            {
              "file": "app/containers/ShoppingCart/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/ShoppingCart/tests/sagas.test(1).js",
              "lines": 16
            },
            {
              "file": "app/containers/ShoppingCart/BodyBottom/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/ShoppingCart/BodyTop/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/ShoppingCart/CartEmptyPage/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/ShoppingCart/ShoppingCartFoot/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/ShoppingCart/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/ShoppingCart/BodyBottom/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/ShoppingCart/BodyTop/ShopCartsList/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/ShoppingCart/BodyTop/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/ShoppingCart/CartEmptyPage/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/ShoppingCart/ShoppingCartFoot/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/ShoppingCart/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/ShoppingCart/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/ShoppingCart/tests/reducer.test.js",
              "lines": 10
            },
            {
              "file": "app/containers/ShoppingCart/constants.js",
              "lines": 9
            }
          ]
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
        "file": "app/containers/ShoppingCart/BodyTop/BodyTop.scss",
        "lines": 291
      },
      {
        "file": "app/containers/ShoppingCart/BodyTop/index.js",
        "lines": 241
      },
      {
        "file": "app/containers/ShoppingCart/BodyTop/ShopCartsList/index.js",
        "lines": 221
      },
      {
        "file": "app/containers/ShoppingCart/index.js",
        "lines": 138
      },
      {
        "file": "app/containers/ShoppingCart/BodyBottom/index.js",
        "lines": 93
      },
      {
        "file": "app/containers/ShoppingCart/ShoppingCart.scss",
        "lines": 93
      },
      {
        "file": "app/containers/ShoppingCart/sagas.js",
        "lines": 83
      },
      {
        "file": "app/containers/ShoppingCart/ShoppingCartFoot/index.js",
        "lines": 71
      },
      {
        "file": "app/containers/ShoppingCart/BodyBottom/BodyBottom.scss",
        "lines": 41
      },
      {
        "file": "app/containers/ShoppingCart/CartEmptyPage/index.js",
        "lines": 33
      },
      {
        "file": "app/containers/ShoppingCart/selectors.js",
        "lines": 32
      },
      {
        "file": "app/containers/ShoppingCart/actions.js",
        "lines": 31
      },
      {
        "file": "app/containers/ShoppingCart/reducer.js",
        "lines": 27
      },
      {
        "file": "app/containers/ShoppingCart/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/ShoppingCart/tests/sagas.test(1).js",
        "lines": 16
      },
      {
        "file": "app/containers/ShoppingCart/BodyBottom/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/ShoppingCart/BodyTop/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/ShoppingCart/CartEmptyPage/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/ShoppingCart/ShoppingCartFoot/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/ShoppingCart/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/ShoppingCart/BodyBottom/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/ShoppingCart/BodyTop/ShopCartsList/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/ShoppingCart/BodyTop/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/ShoppingCart/CartEmptyPage/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/ShoppingCart/ShoppingCartFoot/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/ShoppingCart/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/ShoppingCart/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/ShoppingCart/tests/reducer.test.js",
        "lines": 10
      },
      {
        "file": "app/containers/ShoppingCart/constants.js",
        "lines": 9
      }
    ],
    "confidence": 0,
    "aliases": []
  },
  {
    "key": "SVW-WEB::app/containers/AboutPage",
    "label": "AboutPage",
    "name": "app/containers/AboutPage",
    "page": {
      "path": "/aboutpage",
      "rawPath": "/aboutpage",
      "name": "AboutPage",
      "kind": "doc",
      "dir": "app/containers/AboutPage",
      "from": "dir",
      "content": {
        "labels": [],
        "stateKeys": [
          "result",
          "result.res",
          "userData",
          "userData.repositories",
          "res",
          "repositories",
          "error",
          "flag"
        ],
        "actions": [
          "DEFAULT_ACTION",
          "LOAD_ERROR"
        ],
        "enums": [
          "LOAD_DATA",
          "LOADED"
        ],
        "actionFns": [
          "defaultAction",
          "reposLoaded",
          "repoLoadingError",
          "loadData"
        ],
        "components": [
          {
            "name": "Header",
            "from": "../../components/Header1"
          },
          {
            "name": "LoginFooter",
            "from": "../../components/LoginFooter"
          },
          {
            "name": "Copyright",
            "from": "../../components/Copyright"
          },
          {
            "name": "AboutPageListOther",
            "from": "./AboutPageListOther"
          },
          {
            "name": "AboutPageSantanafamily",
            "from": "./AboutPageSantanafamily"
          },
          {
            "name": "AboutPageLamandoGts",
            "from": "./AboutPageLamandoGts"
          },
          {
            "name": "AboutPageAlltiguan",
            "from": "./AboutPageAlltiguan"
          },
          {
            "name": "AboutPageAllNewTiguanL",
            "from": "./AboutPageAllNewTiguanL"
          },
          {
            "name": "AboutPagephideon",
            "from": "./AboutPagephideon"
          },
          {
            "name": "CarDetails",
            "from": "../../config/detail.json"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "AboutPage",
        "label": "AboutPage",
        "dir": "app/containers/AboutPage",
        "type": "功能目录",
        "file": "app/containers/AboutPage/AboutPagephideon/index.js",
        "lines": 206,
        "fileCount": 7,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "AboutPage",
            "default"
          ],
          "imports": [
            "react",
            "reselect",
            "react-redux",
            "antd"
          ],
          "elements": [
            "AboutPageSantanafamily",
            "AboutPageLamandoGts",
            "AboutPageAlltiguan",
            "AboutPageAllNewTiguanL",
            "AboutPagephideon",
            "AboutPageListOther",
            "Header",
            "Anchor",
            "FormattedMessage"
          ],
          "props": [
            "location",
            "carMsgDtl"
          ],
          "state": [
            "flag"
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
              "file": "app/containers/AboutPage/AboutPagephideon/index.scss",
              "lines": 339
            },
            {
              "file": "app/containers/AboutPage/AboutPagephideon/index.js",
              "lines": 206
            },
            {
              "file": "app/containers/AboutPage/index.js",
              "lines": 156
            },
            {
              "file": "app/containers/AboutPage/AboutPageListOther/AboutPageListOther.scss",
              "lines": 142
            },
            {
              "file": "app/containers/AboutPage/AboutPageAllNewTiguanL/AboutPageAllNewTiguanL.scss",
              "lines": 127
            },
            {
              "file": "app/containers/AboutPage/AboutPageAllNewTiguanL/index.js",
              "lines": 118
            },
            {
              "file": "app/containers/AboutPage/AboutPageLamandoGts/AboutPageLamandoGts.scss",
              "lines": 100
            },
            {
              "file": "app/containers/AboutPage/AboutPage.scss",
              "lines": 86
            },
            {
              "file": "app/containers/AboutPage/AboutPageListOther/index.js",
              "lines": 73
            },
            {
              "file": "app/containers/AboutPage/AboutPageLamandoGts/index.js",
              "lines": 57
            },
            {
              "file": "app/containers/AboutPage/AboutPageSantanafamily/AboutPageSantanafamily.scss",
              "lines": 50
            },
            {
              "file": "app/containers/AboutPage/AboutPageAlltiguan/AboutPageAlltiguan.scss",
              "lines": 44
            },
            {
              "file": "app/containers/AboutPage/reducer.js",
              "lines": 44
            },
            {
              "file": "app/containers/AboutPage/AboutPageAlltiguan/index.js",
              "lines": 38
            },
            {
              "file": "app/containers/AboutPage/AboutPageSantanafamily/index.js",
              "lines": 38
            },
            {
              "file": "app/containers/AboutPage/actions.js",
              "lines": 36
            },
            {
              "file": "app/containers/AboutPage/selectors.js",
              "lines": 32
            },
            {
              "file": "app/containers/AboutPage/sagas.js",
              "lines": 29
            },
            {
              "file": "app/containers/AboutPage/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/AboutPage/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/AboutPage/AboutPageAllNewTiguanL/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/AboutPage/AboutPageAlltiguan/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/AboutPage/AboutPageLamandoGts/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/AboutPage/AboutPageListOther/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/AboutPage/AboutPageSantanafamily/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/AboutPage/AboutPagephideon/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/AboutPage/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/AboutPage/AboutPageAllNewTiguanL/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/AboutPage/AboutPageAlltiguan/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/AboutPage/AboutPageLamandoGts/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/AboutPage/AboutPageListOther/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/AboutPage/AboutPageSantanafamily/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/AboutPage/AboutPagephideon/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/AboutPage/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/AboutPage/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/AboutPage/constants.js",
              "lines": 10
            },
            {
              "file": "app/containers/AboutPage/tests/reducer.test.js",
              "lines": 10
            }
          ]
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
      "exports": [
        "AboutPage",
        "default"
      ],
      "imports": [
        "react",
        "reselect",
        "react-redux",
        "antd"
      ],
      "elements": [
        "AboutPageSantanafamily",
        "AboutPageLamandoGts",
        "AboutPageAlltiguan",
        "AboutPageAllNewTiguanL",
        "AboutPagephideon",
        "AboutPageListOther",
        "Header",
        "Anchor",
        "FormattedMessage"
      ],
      "props": [
        "location",
        "carMsgDtl"
      ],
      "state": [
        "flag"
      ],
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
        "file": "app/containers/AboutPage/AboutPagephideon/index.scss",
        "lines": 339
      },
      {
        "file": "app/containers/AboutPage/AboutPagephideon/index.js",
        "lines": 206
      },
      {
        "file": "app/containers/AboutPage/index.js",
        "lines": 156
      },
      {
        "file": "app/containers/AboutPage/AboutPageListOther/AboutPageListOther.scss",
        "lines": 142
      },
      {
        "file": "app/containers/AboutPage/AboutPageAllNewTiguanL/AboutPageAllNewTiguanL.scss",
        "lines": 127
      },
      {
        "file": "app/containers/AboutPage/AboutPageAllNewTiguanL/index.js",
        "lines": 118
      },
      {
        "file": "app/containers/AboutPage/AboutPageLamandoGts/AboutPageLamandoGts.scss",
        "lines": 100
      },
      {
        "file": "app/containers/AboutPage/AboutPage.scss",
        "lines": 86
      },
      {
        "file": "app/containers/AboutPage/AboutPageListOther/index.js",
        "lines": 73
      },
      {
        "file": "app/containers/AboutPage/AboutPageLamandoGts/index.js",
        "lines": 57
      },
      {
        "file": "app/containers/AboutPage/AboutPageSantanafamily/AboutPageSantanafamily.scss",
        "lines": 50
      },
      {
        "file": "app/containers/AboutPage/AboutPageAlltiguan/AboutPageAlltiguan.scss",
        "lines": 44
      },
      {
        "file": "app/containers/AboutPage/reducer.js",
        "lines": 44
      },
      {
        "file": "app/containers/AboutPage/AboutPageAlltiguan/index.js",
        "lines": 38
      },
      {
        "file": "app/containers/AboutPage/AboutPageSantanafamily/index.js",
        "lines": 38
      },
      {
        "file": "app/containers/AboutPage/actions.js",
        "lines": 36
      },
      {
        "file": "app/containers/AboutPage/selectors.js",
        "lines": 32
      },
      {
        "file": "app/containers/AboutPage/sagas.js",
        "lines": 29
      },
      {
        "file": "app/containers/AboutPage/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/AboutPage/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/AboutPage/AboutPageAllNewTiguanL/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/AboutPage/AboutPageAlltiguan/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/AboutPage/AboutPageLamandoGts/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/AboutPage/AboutPageListOther/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/AboutPage/AboutPageSantanafamily/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/AboutPage/AboutPagephideon/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/AboutPage/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/AboutPage/AboutPageAllNewTiguanL/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/AboutPage/AboutPageAlltiguan/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/AboutPage/AboutPageLamandoGts/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/AboutPage/AboutPageListOther/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/AboutPage/AboutPageSantanafamily/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/AboutPage/AboutPagephideon/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/AboutPage/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/AboutPage/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/AboutPage/constants.js",
        "lines": 10
      },
      {
        "file": "app/containers/AboutPage/tests/reducer.test.js",
        "lines": 10
      }
    ],
    "confidence": 0
  },
  {
    "key": "SVW-WEB::app/containers/App",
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
            "App",
            "YOUR_ACTION_CONSTANT",
            "LOAD_REPOS",
            "LOAD_REPOS_SUCCESS",
            "LOAD_REPOS_ERROR",
            "DEFAULT_LOCALE",
            "LOAD_HOME_ACTION",
            "LOAD_HOME_DONE_ACTION",
            "LOAD_ERROR_ACTION",
            "yourAction",
            "loadRepos",
            "reposLoaded",
            "repoLoadingError",
            "loadHomeInfoAction",
            "loadHomeInfoDoneAction",
            "loadErrorAction",
            "default"
          ],
          "imports": [
            "react",
            "prop-types",
            "react-helmet",
            "styled-components",
            "components",
            "config",
            "enzyme",
            "redux-immutable",
            "immutable"
          ],
          "elements": [
            "AppWrapper",
            "Helmet",
            "Header",
            "Footer",
            "App"
          ],
          "props": [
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
              "file": "app/containers/App/reducer.js",
              "lines": 121
            },
            {
              "file": "app/containers/App/index.scss",
              "lines": 92
            },
            {
              "file": "app/containers/App/tests/selectors.test.js",
              "lines": 88
            },
            {
              "file": "app/containers/App/actions.js",
              "lines": 86
            },
            {
              "file": "app/containers/App/tests/reducer.test.js",
              "lines": 83
            },
            {
              "file": "app/containers/App/selectors.js",
              "lines": 58
            },
            {
              "file": "app/containers/App/tests/actions.test.js",
              "lines": 53
            },
            {
              "file": "app/containers/App/index.js",
              "lines": 50
            },
            {
              "file": "app/containers/App/tests/index.test.js",
              "lines": 33
            },
            {
              "file": "app/containers/App/sagas.js",
              "lines": 32
            },
            {
              "file": "app/containers/App/constants.js",
              "lines": 19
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
        "App",
        "YOUR_ACTION_CONSTANT",
        "LOAD_REPOS",
        "LOAD_REPOS_SUCCESS",
        "LOAD_REPOS_ERROR",
        "DEFAULT_LOCALE",
        "LOAD_HOME_ACTION",
        "LOAD_HOME_DONE_ACTION",
        "LOAD_ERROR_ACTION",
        "yourAction",
        "loadRepos",
        "reposLoaded",
        "repoLoadingError",
        "loadHomeInfoAction",
        "loadHomeInfoDoneAction",
        "loadErrorAction",
        "default"
      ],
      "imports": [
        "react",
        "prop-types",
        "react-helmet",
        "styled-components",
        "components",
        "config",
        "enzyme",
        "redux-immutable",
        "immutable"
      ],
      "elements": [
        "AppWrapper",
        "Helmet",
        "Header",
        "Footer",
        "App"
      ],
      "props": [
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
      "assets": []
    },
    "files": [
      {
        "file": "app/containers/App/reducer.js",
        "lines": 121
      },
      {
        "file": "app/containers/App/index.scss",
        "lines": 92
      },
      {
        "file": "app/containers/App/tests/selectors.test.js",
        "lines": 88
      },
      {
        "file": "app/containers/App/actions.js",
        "lines": 86
      },
      {
        "file": "app/containers/App/tests/reducer.test.js",
        "lines": 83
      },
      {
        "file": "app/containers/App/selectors.js",
        "lines": 58
      },
      {
        "file": "app/containers/App/tests/actions.test.js",
        "lines": 53
      },
      {
        "file": "app/containers/App/index.js",
        "lines": 50
      },
      {
        "file": "app/containers/App/tests/index.test.js",
        "lines": 33
      },
      {
        "file": "app/containers/App/sagas.js",
        "lines": 32
      },
      {
        "file": "app/containers/App/constants.js",
        "lines": 19
      }
    ],
    "confidence": 0
  },
  {
    "key": "SVW-WEB::app/containers/CarList",
    "label": "CarList",
    "name": "app/containers/CarList",
    "page": {
      "path": "/carlist",
      "rawPath": "/carlist",
      "name": "CarList",
      "kind": "list",
      "dir": "app/containers/CarList",
      "from": "route",
      "content": {
        "labels": [],
        "stateKeys": [
          "BrandType",
          "menuId",
          "carList",
          "id",
          "title",
          "price",
          "imageUrl",
          "ViewDetails"
        ],
        "actions": [
          "DEFAULT_ACTION"
        ],
        "enums": [],
        "actionFns": [
          "defaultAction"
        ],
        "components": [
          {
            "name": "HeaderLogin",
            "from": "../../components/HeaderLogin"
          },
          {
            "name": "HomePageNav",
            "from": "../../components/HomePageNav"
          },
          {
            "name": "LoginFooter",
            "from": "../../components/LoginFooter"
          },
          {
            "name": "Copyright",
            "from": "../../components/Copyright"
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
        "name": "CarList",
        "label": "列表页",
        "dir": "app/containers/CarList",
        "type": "功能目录",
        "file": "app/containers/CarList/index.js",
        "lines": 248,
        "fileCount": 7,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "CarList",
            "DEFAULT_ACTION",
            "defaultAction",
            "default",
            "selectCarListDomain"
          ],
          "imports": [
            "react",
            "react-redux",
            "reselect",
            "antd",
            "enzyme",
            "immutable"
          ],
          "elements": [
            "CarList"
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
              "file": "app/containers/CarList/index.js",
              "lines": 248
            },
            {
              "file": "app/containers/CarList/carlist.scss",
              "lines": 74
            },
            {
              "file": "app/containers/CarList/selectors.js",
              "lines": 26
            },
            {
              "file": "app/containers/CarList/reducer.js",
              "lines": 24
            },
            {
              "file": "app/containers/CarList/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/CarList/actions.js",
              "lines": 16
            },
            {
              "file": "app/containers/CarList/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/CarList/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/CarList/sagas.js",
              "lines": 12
            },
            {
              "file": "app/containers/CarList/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/CarList/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/CarList/tests/reducer.test.js",
              "lines": 10
            },
            {
              "file": "app/containers/CarList/constants.js",
              "lines": 8
            }
          ]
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
      "exports": [
        "CarList",
        "DEFAULT_ACTION",
        "defaultAction",
        "default",
        "selectCarListDomain"
      ],
      "imports": [
        "react",
        "react-redux",
        "reselect",
        "antd",
        "enzyme",
        "immutable"
      ],
      "elements": [
        "CarList"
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
        "file": "app/containers/CarList/index.js",
        "lines": 248
      },
      {
        "file": "app/containers/CarList/carlist.scss",
        "lines": 74
      },
      {
        "file": "app/containers/CarList/selectors.js",
        "lines": 26
      },
      {
        "file": "app/containers/CarList/reducer.js",
        "lines": 24
      },
      {
        "file": "app/containers/CarList/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/CarList/actions.js",
        "lines": 16
      },
      {
        "file": "app/containers/CarList/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/CarList/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/CarList/sagas.js",
        "lines": 12
      },
      {
        "file": "app/containers/CarList/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/CarList/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/CarList/tests/reducer.test.js",
        "lines": 10
      },
      {
        "file": "app/containers/CarList/constants.js",
        "lines": 8
      }
    ],
    "confidence": 0
  },
  {
    "key": "SVW-WEB::app/containers/FeaturePage",
    "label": "FeaturePage",
    "name": "app/containers/FeaturePage",
    "page": {
      "path": "/features",
      "rawPath": "/features",
      "name": "FeaturePage",
      "kind": "other",
      "dir": "app/containers/FeaturePage",
      "from": "route",
      "content": {
        "labels": [
          "Features",
          "Quick scaffolding",
          "Instant feedback",
          "Predictable state management",
          "Next generation JavaScript",
          "Next generation CSS",
          "Industry-standard routing",
          "Offline-first",
          "Complete i18n Standard Internationalization & Pluralization"
        ],
        "stateKeys": [],
        "actions": [],
        "enums": [],
        "actionFns": [],
        "components": [
          {
            "name": "List",
            "from": "./List"
          },
          {
            "name": "ListItem",
            "from": "./ListItem"
          },
          {
            "name": "ListItemTitle",
            "from": "./ListItemTitle"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "FeaturePage",
        "label": "FeaturePage",
        "dir": "app/containers/FeaturePage",
        "type": "功能目录",
        "file": "app/containers/FeaturePage/index.js",
        "lines": 84,
        "fileCount": 7,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "FeaturePage",
            "default"
          ],
          "imports": [
            "react",
            "react-helmet",
            "react-intl",
            "components",
            "enzyme",
            "styled-components"
          ],
          "elements": [
            "Helmet",
            "FormattedMessage",
            "List",
            "ListItem",
            "ListItemTitle",
            "FeaturePage"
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
              "file": "app/containers/FeaturePage/messages.js",
              "lines": 96
            },
            {
              "file": "app/containers/FeaturePage/index.js",
              "lines": 84
            },
            {
              "file": "app/containers/FeaturePage/tests/index.test.js",
              "lines": 29
            },
            {
              "file": "app/containers/FeaturePage/tests/List.test.js",
              "lines": 28
            },
            {
              "file": "app/containers/FeaturePage/tests/ListItem.test.js",
              "lines": 28
            },
            {
              "file": "app/containers/FeaturePage/tests/ListItemTitle.test.js",
              "lines": 28
            },
            {
              "file": "app/containers/FeaturePage/List.js",
              "lines": 9
            },
            {
              "file": "app/containers/FeaturePage/ListItem.js",
              "lines": 8
            },
            {
              "file": "app/containers/FeaturePage/ListItemTitle.js",
              "lines": 8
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
        "FeaturePage",
        "default"
      ],
      "imports": [
        "react",
        "react-helmet",
        "react-intl",
        "components",
        "enzyme",
        "styled-components"
      ],
      "elements": [
        "Helmet",
        "FormattedMessage",
        "List",
        "ListItem",
        "ListItemTitle",
        "FeaturePage"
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
        "file": "app/containers/FeaturePage/messages.js",
        "lines": 96
      },
      {
        "file": "app/containers/FeaturePage/index.js",
        "lines": 84
      },
      {
        "file": "app/containers/FeaturePage/tests/index.test.js",
        "lines": 29
      },
      {
        "file": "app/containers/FeaturePage/tests/List.test.js",
        "lines": 28
      },
      {
        "file": "app/containers/FeaturePage/tests/ListItem.test.js",
        "lines": 28
      },
      {
        "file": "app/containers/FeaturePage/tests/ListItemTitle.test.js",
        "lines": 28
      },
      {
        "file": "app/containers/FeaturePage/List.js",
        "lines": 9
      },
      {
        "file": "app/containers/FeaturePage/ListItem.js",
        "lines": 8
      },
      {
        "file": "app/containers/FeaturePage/ListItemTitle.js",
        "lines": 8
      }
    ],
    "confidence": 0
  },
  {
    "key": "SVW-WEB::app/containers/Finance",
    "label": "Finance",
    "name": "app/containers/Finance",
    "page": {
      "path": "/finance",
      "rawPath": "/finance",
      "name": "Finance",
      "kind": "other",
      "dir": "app/containers/Finance",
      "from": "route",
      "content": {
        "labels": [],
        "stateKeys": [
          "financejudge",
          "financeinformation",
          "finTitle",
          "finname",
          "finInformation",
          "fincarId",
          "findetailName",
          "carImgUrl"
        ],
        "actions": [
          "DEFAULT_ACTION"
        ],
        "enums": [],
        "actionFns": [
          "defaultAction"
        ],
        "components": [
          {
            "name": "HomePageNav",
            "from": "../../components/HomePageNav"
          },
          {
            "name": "HeaderLogin",
            "from": "../../components/HeaderLogin"
          },
          {
            "name": "LoginFooter",
            "from": "../../components/LoginFooter"
          },
          {
            "name": "Copyright",
            "from": "../../components/Copyright"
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
        "name": "Finance",
        "label": "Finance",
        "dir": "app/containers/Finance",
        "type": "功能目录",
        "file": "app/containers/Finance/index.js",
        "lines": 374,
        "fileCount": 7,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "DEFAULT_ACTION",
            "defaultAction",
            "default",
            "selectFinanceDomain"
          ],
          "imports": [
            "react",
            "react-redux",
            "react-intl",
            "reselect",
            "antd",
            "enzyme",
            "immutable"
          ],
          "elements": [
            "Finance"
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
              "file": "app/containers/Finance/index.js",
              "lines": 374
            },
            {
              "file": "app/containers/Finance/finance.scss",
              "lines": 266
            },
            {
              "file": "app/containers/Finance/selectors.js",
              "lines": 26
            },
            {
              "file": "app/containers/Finance/reducer.js",
              "lines": 24
            },
            {
              "file": "app/containers/Finance/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/Finance/actions.js",
              "lines": 16
            },
            {
              "file": "app/containers/Finance/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/Finance/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/Finance/sagas.js",
              "lines": 12
            },
            {
              "file": "app/containers/Finance/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Finance/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Finance/tests/reducer.test.js",
              "lines": 10
            },
            {
              "file": "app/containers/Finance/constants.js",
              "lines": 8
            }
          ]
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
      "exports": [
        "DEFAULT_ACTION",
        "defaultAction",
        "default",
        "selectFinanceDomain"
      ],
      "imports": [
        "react",
        "react-redux",
        "react-intl",
        "reselect",
        "antd",
        "enzyme",
        "immutable"
      ],
      "elements": [
        "Finance"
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
        "file": "app/containers/Finance/index.js",
        "lines": 374
      },
      {
        "file": "app/containers/Finance/finance.scss",
        "lines": 266
      },
      {
        "file": "app/containers/Finance/selectors.js",
        "lines": 26
      },
      {
        "file": "app/containers/Finance/reducer.js",
        "lines": 24
      },
      {
        "file": "app/containers/Finance/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/Finance/actions.js",
        "lines": 16
      },
      {
        "file": "app/containers/Finance/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/Finance/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/Finance/sagas.js",
        "lines": 12
      },
      {
        "file": "app/containers/Finance/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Finance/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Finance/tests/reducer.test.js",
        "lines": 10
      },
      {
        "file": "app/containers/Finance/constants.js",
        "lines": 8
      }
    ],
    "confidence": 0
  },
  {
    "key": "SVW-WEB::app/containers/HomePage",
    "label": "HomePage",
    "name": "app/containers/HomePage",
    "page": {
      "path": "/",
      "rawPath": "/",
      "name": "HomePage",
      "kind": "home",
      "dir": "app/containers/HomePage",
      "from": "route",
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
        "file": "app/containers/HomePage/HomePageSwiper/index.js",
        "lines": 239,
        "fileCount": 7,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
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
            "config",
            "antd",
            "components",
            "react-intl",
            "reselect",
            "react-redux",
            "styled-components",
            "react-router-redux",
            "react-router"
          ],
          "elements": [
            "HeaderLogin",
            "HomePageNav",
            "HomePageSwiper",
            "HomePageHotPro",
            "OrderLoveCar",
            "HomePageDiscount",
            "HomePageModul",
            "HomePageDefault",
            "LoginFooter",
            "Copyright",
            "HomeTitle",
            "HomeInformation"
          ],
          "props": [
            "cityId",
            "HotPro",
            "GoodsList",
            "Homepage",
            "GoodsLists",
            "HomepageIndex",
            "title",
            "information",
            "pid",
            "location",
            "item",
            "Discount",
            "model"
          ],
          "state": [
            "activeIndex",
            "imgUrl",
            "navChose",
            "hour",
            "minute",
            "second",
            "active",
            "hotNumber",
            "over"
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
              "file": "app/containers/HomePage/homePage.scss",
              "lines": 713
            },
            {
              "file": "app/containers/HomePage/HomePageSwiper/index.js",
              "lines": 239
            },
            {
              "file": "app/containers/HomePage/HomePageHotPro/index.js",
              "lines": 190
            },
            {
              "file": "app/containers/HomePage/index.js",
              "lines": 150
            },
            {
              "file": "app/containers/HomePage/HomeInformation/index.js",
              "lines": 138
            },
            {
              "file": "app/containers/HomePage/sagas.js",
              "lines": 130
            },
            {
              "file": "app/containers/HomePage/actions.js",
              "lines": 88
            },
            {
              "file": "app/containers/HomePage/reducer.js",
              "lines": 45
            },
            {
              "file": "app/containers/HomePage/selectors.js",
              "lines": 45
            },
            {
              "file": "app/containers/HomePage/HomeInformation/homeinformation.scss",
              "lines": 43
            },
            {
              "file": "app/containers/HomePage/HomePageDiscount/index.js",
              "lines": 42
            },
            {
              "file": "app/containers/HomePage/HomePageModul/index.js",
              "lines": 40
            },
            {
              "file": "app/containers/HomePage/HomeTitle/index.js",
              "lines": 35
            },
            {
              "file": "app/containers/HomePage/HomePageDefault/index.js",
              "lines": 34
            },
            {
              "file": "app/containers/HomePage/constants.js",
              "lines": 24
            },
            {
              "file": "app/containers/HomePage/HomeTitle/hometitle.scss",
              "lines": 20
            },
            {
              "file": "app/containers/HomePage/tests/index.test.js",
              "lines": 18
            },
            {
              "file": "app/containers/HomePage/HomeInformation/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/HomePage/HomePageDefault/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/HomePage/HomePageDiscount/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/HomePage/HomePageHotPro/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/HomePage/HomePageModul/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/HomePage/HomePageSwiper/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/HomePage/HomeTitle/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/HomePage/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/HomePage/HomeInformation/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/HomePage/HomePageDefault/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/HomePage/HomePageDiscount/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/HomePage/HomePageHotPro/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/HomePage/HomePageModul/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/HomePage/HomePageSwiper/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/HomePage/HomeTitle/tests/index.test.js",
              "lines": 11
            }
          ]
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
      "exports": [
        "HomePage",
        "default"
      ],
      "imports": [
        "react",
        "config",
        "antd",
        "components",
        "react-intl",
        "reselect",
        "react-redux",
        "styled-components",
        "react-router-redux",
        "react-router"
      ],
      "elements": [
        "HeaderLogin",
        "HomePageNav",
        "HomePageSwiper",
        "HomePageHotPro",
        "OrderLoveCar",
        "HomePageDiscount",
        "HomePageModul",
        "HomePageDefault",
        "LoginFooter",
        "Copyright",
        "HomeTitle",
        "HomeInformation"
      ],
      "props": [
        "cityId",
        "HotPro",
        "GoodsList",
        "Homepage",
        "GoodsLists",
        "HomepageIndex",
        "title",
        "information",
        "pid",
        "location",
        "item",
        "Discount",
        "model"
      ],
      "state": [
        "activeIndex",
        "imgUrl",
        "navChose",
        "hour",
        "minute",
        "second",
        "active",
        "hotNumber",
        "over"
      ],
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
        "file": "app/containers/HomePage/homePage.scss",
        "lines": 713
      },
      {
        "file": "app/containers/HomePage/HomePageSwiper/index.js",
        "lines": 239
      },
      {
        "file": "app/containers/HomePage/HomePageHotPro/index.js",
        "lines": 190
      },
      {
        "file": "app/containers/HomePage/index.js",
        "lines": 150
      },
      {
        "file": "app/containers/HomePage/HomeInformation/index.js",
        "lines": 138
      },
      {
        "file": "app/containers/HomePage/sagas.js",
        "lines": 130
      },
      {
        "file": "app/containers/HomePage/actions.js",
        "lines": 88
      },
      {
        "file": "app/containers/HomePage/reducer.js",
        "lines": 45
      },
      {
        "file": "app/containers/HomePage/selectors.js",
        "lines": 45
      },
      {
        "file": "app/containers/HomePage/HomeInformation/homeinformation.scss",
        "lines": 43
      },
      {
        "file": "app/containers/HomePage/HomePageDiscount/index.js",
        "lines": 42
      },
      {
        "file": "app/containers/HomePage/HomePageModul/index.js",
        "lines": 40
      },
      {
        "file": "app/containers/HomePage/HomeTitle/index.js",
        "lines": 35
      },
      {
        "file": "app/containers/HomePage/HomePageDefault/index.js",
        "lines": 34
      },
      {
        "file": "app/containers/HomePage/constants.js",
        "lines": 24
      },
      {
        "file": "app/containers/HomePage/HomeTitle/hometitle.scss",
        "lines": 20
      },
      {
        "file": "app/containers/HomePage/tests/index.test.js",
        "lines": 18
      },
      {
        "file": "app/containers/HomePage/HomeInformation/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/HomePage/HomePageDefault/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/HomePage/HomePageDiscount/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/HomePage/HomePageHotPro/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/HomePage/HomePageModul/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/HomePage/HomePageSwiper/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/HomePage/HomeTitle/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/HomePage/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/HomePage/HomeInformation/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/HomePage/HomePageDefault/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/HomePage/HomePageDiscount/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/HomePage/HomePageHotPro/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/HomePage/HomePageModul/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/HomePage/HomePageSwiper/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/HomePage/HomeTitle/tests/index.test.js",
        "lines": 11
      }
    ],
    "confidence": 0
  },
  {
    "key": "SVW-WEB::app/containers/LocaleToggle",
    "label": "LocaleToggle",
    "name": "app/containers/LocaleToggle",
    "page": {
      "path": "/localetoggle",
      "rawPath": "/localetoggle",
      "name": "LocaleToggle",
      "kind": "other",
      "dir": "app/containers/LocaleToggle",
      "from": "dir",
      "content": {
        "labels": [
          "en",
          "de",
          "zh"
        ],
        "stateKeys": [],
        "actions": [],
        "enums": [],
        "actionFns": [],
        "components": [
          {
            "name": "Wrapper",
            "from": "./Wrapper"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "LocaleToggle",
        "label": "LocaleToggle",
        "dir": "app/containers/LocaleToggle",
        "type": "功能目录",
        "file": "app/containers/LocaleToggle/tests/index.test.js",
        "lines": 61,
        "fileCount": 5,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "LocaleToggle",
            "mapDispatchToProps",
            "default"
          ],
          "imports": [
            "react",
            "react-redux",
            "react-router",
            "enzyme",
            "prop-types",
            "reselect",
            "components",
            "react-intl",
            "styled-components"
          ],
          "elements": [
            "LocaleToggle",
            "Provider",
            "LanguageProvider",
            "Wrapper",
            "Toggle"
          ],
          "props": [
            "locale",
            "onLocaleToggle"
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
              "file": "app/containers/LocaleToggle/tests/index.test.js",
              "lines": 61
            },
            {
              "file": "app/containers/LocaleToggle/index.js",
              "lines": 47
            },
            {
              "file": "app/containers/LocaleToggle/tests/Wrapper.test.js",
              "lines": 28
            },
            {
              "file": "app/containers/LocaleToggle/messages.js",
              "lines": 18
            },
            {
              "file": "app/containers/LocaleToggle/Wrapper.js",
              "lines": 8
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
        "LocaleToggle",
        "mapDispatchToProps",
        "default"
      ],
      "imports": [
        "react",
        "react-redux",
        "react-router",
        "enzyme",
        "prop-types",
        "reselect",
        "components",
        "react-intl",
        "styled-components"
      ],
      "elements": [
        "LocaleToggle",
        "Provider",
        "LanguageProvider",
        "Wrapper",
        "Toggle"
      ],
      "props": [
        "locale",
        "onLocaleToggle"
      ],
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
        "file": "app/containers/LocaleToggle/tests/index.test.js",
        "lines": 61
      },
      {
        "file": "app/containers/LocaleToggle/index.js",
        "lines": 47
      },
      {
        "file": "app/containers/LocaleToggle/tests/Wrapper.test.js",
        "lines": 28
      },
      {
        "file": "app/containers/LocaleToggle/messages.js",
        "lines": 18
      },
      {
        "file": "app/containers/LocaleToggle/Wrapper.js",
        "lines": 8
      }
    ],
    "confidence": 0
  },
  {
    "key": "SVW-WEB::app/containers/My",
    "label": "My",
    "name": "app/containers/My",
    "page": {
      "path": "/my",
      "rawPath": "/my",
      "name": "My",
      "kind": "account",
      "dir": "app/containers/My",
      "from": "route",
      "content": {
        "labels": [],
        "stateKeys": [
          "homeinfo",
          "homeinfo.res",
          "err",
          "paymentShow",
          "orderParams",
          "type"
        ],
        "actions": [
          "DEFAULT_ACTION",
          "LOAD_HOME_ACTION",
          "LOAD_HOME_DONE_ACTION",
          "LOAD_ERROR_ACTION"
        ],
        "enums": [],
        "actionFns": [
          "defaultAction",
          "loadHomeInfoAction",
          "loadHomeInfoDoneAction",
          "loadErrorAction"
        ],
        "components": [
          {
            "name": "LeftMenu",
            "from": "../../components/UserCenter/LeftMenu"
          },
          {
            "name": "HeaderMenu",
            "from": "../../components/UserCenter/HeaderMenu"
          },
          {
            "name": "UserCenterNav",
            "from": "../../components/UserCenter/UserCenterNav"
          },
          {
            "name": "HeaderLogin",
            "from": "../../components/HeaderLogin"
          },
          {
            "name": "LoginFooter",
            "from": "../../components/LoginFooter"
          },
          {
            "name": "Copyright",
            "from": "../../components/Copyright"
          },
          {
            "name": "constant",
            "from": "../../config/CONSTANT"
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
        "name": "My",
        "label": "My",
        "dir": "app/containers/My",
        "type": "功能目录",
        "file": "app/containers/My/index.js",
        "lines": 522,
        "fileCount": 7,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "My",
            "DEFAULT_ACTION",
            "LOAD_HOME_ACTION",
            "LOAD_HOME_DONE_ACTION",
            "LOAD_ERROR_ACTION",
            "defaultAction",
            "loadHomeInfoAction",
            "loadHomeInfoDoneAction",
            "loadErrorAction",
            "defaultSaga",
            "getHomeInfoJson",
            "default",
            "selectMyDomain",
            "makeSelectMyInfo"
          ],
          "imports": [
            "react",
            "prop-types",
            "react-redux",
            "reselect",
            "react-router-redux",
            "antd",
            "components",
            "enzyme",
            "immutable",
            "redux-saga",
            "qrcode.react"
          ],
          "elements": [
            "My"
          ],
          "props": [
            "getHomeInfo",
            "HomeInfo"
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
              "file": "app/containers/My/index.js",
              "lines": 522
            },
            {
              "file": "app/containers/My/index.scss",
              "lines": 352
            },
            {
              "file": "app/containers/My/actions.js",
              "lines": 36
            },
            {
              "file": "app/containers/My/reducer.js",
              "lines": 36
            },
            {
              "file": "app/containers/My/sagas.js",
              "lines": 31
            },
            {
              "file": "app/containers/My/selectors.js",
              "lines": 29
            },
            {
              "file": "app/containers/My/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/My/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/My/constants.js",
              "lines": 11
            },
            {
              "file": "app/containers/My/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/My/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/My/tests/reducer.test.js",
              "lines": 10
            }
          ]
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
      "exports": [
        "My",
        "DEFAULT_ACTION",
        "LOAD_HOME_ACTION",
        "LOAD_HOME_DONE_ACTION",
        "LOAD_ERROR_ACTION",
        "defaultAction",
        "loadHomeInfoAction",
        "loadHomeInfoDoneAction",
        "loadErrorAction",
        "defaultSaga",
        "getHomeInfoJson",
        "default",
        "selectMyDomain",
        "makeSelectMyInfo"
      ],
      "imports": [
        "react",
        "prop-types",
        "react-redux",
        "reselect",
        "react-router-redux",
        "antd",
        "components",
        "enzyme",
        "immutable",
        "redux-saga",
        "qrcode.react"
      ],
      "elements": [
        "My"
      ],
      "props": [
        "getHomeInfo",
        "HomeInfo"
      ],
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
        "file": "app/containers/My/index.js",
        "lines": 522
      },
      {
        "file": "app/containers/My/index.scss",
        "lines": 352
      },
      {
        "file": "app/containers/My/actions.js",
        "lines": 36
      },
      {
        "file": "app/containers/My/reducer.js",
        "lines": 36
      },
      {
        "file": "app/containers/My/sagas.js",
        "lines": 31
      },
      {
        "file": "app/containers/My/selectors.js",
        "lines": 29
      },
      {
        "file": "app/containers/My/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/My/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/My/constants.js",
        "lines": 11
      },
      {
        "file": "app/containers/My/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/My/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/My/tests/reducer.test.js",
        "lines": 10
      }
    ],
    "confidence": 0
  },
  {
    "key": "SVW-WEB::app/containers/MyMessage",
    "label": "MyMessage",
    "name": "app/containers/MyMessage",
    "page": {
      "path": "/mymessage",
      "rawPath": "/mymessage",
      "name": "MyMessage",
      "kind": "account",
      "dir": "app/containers/MyMessage",
      "from": "route",
      "content": {
        "labels": [],
        "stateKeys": [
          "mmm"
        ],
        "actions": [
          "DEFAULT_ACTION",
          "LOAD_API_INBOX_ACTION",
          "LOAD_API_INBOX_DONE_ACTION",
          "READ_INBOX_ACTION",
          "READ_INBOX_DONE_ACTION",
          "DEL_ACTION",
          "UNT_ACTION"
        ],
        "enums": [],
        "actionFns": [
          "loadApiInboxAction",
          "loadApiInboxDoneAction",
          "readInboxAction",
          "readInboxDoneAction",
          "delAction",
          "untAction",
          "defaultAction"
        ],
        "components": [
          {
            "name": "HeaderLogin",
            "from": "../../components/HeaderLogin"
          },
          {
            "name": "HeaderMenu",
            "from": "../../components/UserCenter/HeaderMenu"
          },
          {
            "name": "MessageTop",
            "from": "./MessageTop"
          },
          {
            "name": "MessageLeft",
            "from": "./MessageLeft"
          },
          {
            "name": "MessageContent",
            "from": "./MessageContent"
          },
          {
            "name": "LoginFooter",
            "from": "../../components/LoginFooter"
          },
          {
            "name": "Copyright",
            "from": "../../components/Copyright"
          },
          {
            "name": "PageTitle",
            "from": "../../components/PageTitle"
          },
          {
            "name": "ssr",
            "from": "../../config/ssr"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "MyMessage",
        "label": "消息通知",
        "dir": "app/containers/MyMessage",
        "type": "功能目录",
        "file": "app/containers/MyMessage/MessageContent/index.js",
        "lines": 253,
        "fileCount": 7,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "MyMessage",
            "default"
          ],
          "imports": [
            "react",
            "antd",
            "prop-types",
            "react-redux",
            "react-intl",
            "reselect",
            "styled-components",
            "enzyme"
          ],
          "elements": [
            "PageTitle",
            "HeaderLogin",
            "HeaderMenu",
            "MessageTop",
            "MessageLeft",
            "MessageContent",
            "Pagination",
            "LoginFooter",
            "Copyright"
          ],
          "props": [
            "getInbox",
            "InboxList",
            "ReadSaga",
            "activyIndex"
          ],
          "state": [
            "flag1",
            "edit",
            "arr",
            "list",
            "setIndex",
            "checked",
            "checkedaArr",
            "status"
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
              "file": "app/containers/MyMessage/MessageContent/index.js",
              "lines": 253
            },
            {
              "file": "app/containers/MyMessage/index.js",
              "lines": 135
            },
            {
              "file": "app/containers/MyMessage/MessageContent/index.scss",
              "lines": 134
            },
            {
              "file": "app/containers/MyMessage/sagas.js",
              "lines": 78
            },
            {
              "file": "app/containers/MyMessage/actions.js",
              "lines": 69
            },
            {
              "file": "app/containers/MyMessage/reducer.js",
              "lines": 44
            },
            {
              "file": "app/containers/MyMessage/selectors.js",
              "lines": 41
            },
            {
              "file": "app/containers/MyMessage/MessageLeft/index.js",
              "lines": 35
            },
            {
              "file": "app/containers/MyMessage/MessageTop/index.js",
              "lines": 33
            },
            {
              "file": "app/containers/MyMessage/MessageLeft/index.scss",
              "lines": 25
            },
            {
              "file": "app/containers/MyMessage/index.scss",
              "lines": 19
            },
            {
              "file": "app/containers/MyMessage/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/MyMessage/constants.js",
              "lines": 18
            },
            {
              "file": "app/containers/MyMessage/MessageTop/index.scss",
              "lines": 16
            },
            {
              "file": "app/containers/MyMessage/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/MyMessage/MessageContent/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/MyMessage/MessageLeft/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/MyMessage/MessageTop/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/MyMessage/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/MyMessage/MessageContent/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/MyMessage/MessageLeft/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/MyMessage/MessageTop/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/MyMessage/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/MyMessage/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/MyMessage/tests/reducer.test.js",
              "lines": 10
            }
          ]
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
      "exports": [
        "MyMessage",
        "default"
      ],
      "imports": [
        "react",
        "antd",
        "prop-types",
        "react-redux",
        "react-intl",
        "reselect",
        "styled-components",
        "enzyme"
      ],
      "elements": [
        "PageTitle",
        "HeaderLogin",
        "HeaderMenu",
        "MessageTop",
        "MessageLeft",
        "MessageContent",
        "Pagination",
        "LoginFooter",
        "Copyright"
      ],
      "props": [
        "getInbox",
        "InboxList",
        "ReadSaga",
        "activyIndex"
      ],
      "state": [
        "flag1",
        "edit",
        "arr",
        "list",
        "setIndex",
        "checked",
        "checkedaArr",
        "status"
      ],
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
        "file": "app/containers/MyMessage/MessageContent/index.js",
        "lines": 253
      },
      {
        "file": "app/containers/MyMessage/index.js",
        "lines": 135
      },
      {
        "file": "app/containers/MyMessage/MessageContent/index.scss",
        "lines": 134
      },
      {
        "file": "app/containers/MyMessage/sagas.js",
        "lines": 78
      },
      {
        "file": "app/containers/MyMessage/actions.js",
        "lines": 69
      },
      {
        "file": "app/containers/MyMessage/reducer.js",
        "lines": 44
      },
      {
        "file": "app/containers/MyMessage/selectors.js",
        "lines": 41
      },
      {
        "file": "app/containers/MyMessage/MessageLeft/index.js",
        "lines": 35
      },
      {
        "file": "app/containers/MyMessage/MessageTop/index.js",
        "lines": 33
      },
      {
        "file": "app/containers/MyMessage/MessageLeft/index.scss",
        "lines": 25
      },
      {
        "file": "app/containers/MyMessage/index.scss",
        "lines": 19
      },
      {
        "file": "app/containers/MyMessage/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/MyMessage/constants.js",
        "lines": 18
      },
      {
        "file": "app/containers/MyMessage/MessageTop/index.scss",
        "lines": 16
      },
      {
        "file": "app/containers/MyMessage/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/MyMessage/MessageContent/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/MyMessage/MessageLeft/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/MyMessage/MessageTop/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/MyMessage/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/MyMessage/MessageContent/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/MyMessage/MessageLeft/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/MyMessage/MessageTop/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/MyMessage/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/MyMessage/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/MyMessage/tests/reducer.test.js",
        "lines": 10
      }
    ],
    "confidence": 0
  },
  {
    "key": "SVW-WEB::app/containers/MyMessageDetail",
    "label": "MyMessageDetail",
    "name": "app/containers/MyMessageDetail",
    "page": {
      "path": "/mymessagedetail",
      "rawPath": "/mymessagedetail/:id",
      "name": "MyMessageDetail",
      "kind": "detail",
      "dir": "app/containers/MyMessageDetail",
      "from": "route",
      "content": {
        "labels": [],
        "stateKeys": [
          "responseMyInbox",
          "flag"
        ],
        "actions": [
          "DEFAULT_ACTION",
          "AGE_ACTION",
          "MESS_ACTION"
        ],
        "enums": [],
        "actionFns": [
          "ageAction",
          "messAction",
          "defaultAction"
        ],
        "components": [
          {
            "name": "HeaderMenu",
            "from": "../../components/UserCenter/HeaderMenu"
          },
          {
            "name": "HeaderLogin",
            "from": "../../components/HeaderLogin"
          },
          {
            "name": "MessageTop",
            "from": "../MyMessage/MessageTop"
          },
          {
            "name": "MessageLeft",
            "from": "../MyMessage/MessageLeft"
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
        "name": "MyMessageDetail",
        "label": "详情页",
        "dir": "app/containers/MyMessageDetail",
        "type": "功能目录",
        "file": "app/containers/MyMessageDetail/index.js",
        "lines": 168,
        "fileCount": 7,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "MyMessageDetail",
            "DEFAULT_ACTION",
            "AGE_ACTION",
            "MESS_ACTION",
            "getInbox",
            "defaultSaga",
            "ageAction",
            "messAction",
            "defaultAction",
            "default",
            "selectMyMessageDetailDomain",
            "makeSelectLogInbox"
          ],
          "imports": [
            "react",
            "prop-types",
            "react-redux",
            "react-intl",
            "reselect",
            "config",
            "antd",
            "enzyme",
            "redux-saga",
            "react-router-redux",
            "immutable"
          ],
          "elements": [
            "MyMessageDetail"
          ],
          "props": [
            "location",
            "messAction"
          ],
          "state": [
            "flag"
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
              "file": "app/containers/MyMessageDetail/index.js",
              "lines": 168
            },
            {
              "file": "app/containers/MyMessageDetail/index.scss",
              "lines": 141
            },
            {
              "file": "app/containers/MyMessageDetail/sagas.js",
              "lines": 45
            },
            {
              "file": "app/containers/MyMessageDetail/reducer.js",
              "lines": 33
            },
            {
              "file": "app/containers/MyMessageDetail/selectors.js",
              "lines": 30
            },
            {
              "file": "app/containers/MyMessageDetail/actions.js",
              "lines": 29
            },
            {
              "file": "app/containers/MyMessageDetail/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/MyMessageDetail/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/MyMessageDetail/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/MyMessageDetail/constants.js",
              "lines": 12
            },
            {
              "file": "app/containers/MyMessageDetail/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/MyMessageDetail/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/MyMessageDetail/tests/reducer.test.js",
              "lines": 10
            }
          ]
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
      "exports": [
        "MyMessageDetail",
        "DEFAULT_ACTION",
        "AGE_ACTION",
        "MESS_ACTION",
        "getInbox",
        "defaultSaga",
        "ageAction",
        "messAction",
        "defaultAction",
        "default",
        "selectMyMessageDetailDomain",
        "makeSelectLogInbox"
      ],
      "imports": [
        "react",
        "prop-types",
        "react-redux",
        "react-intl",
        "reselect",
        "config",
        "antd",
        "enzyme",
        "redux-saga",
        "react-router-redux",
        "immutable"
      ],
      "elements": [
        "MyMessageDetail"
      ],
      "props": [
        "location",
        "messAction"
      ],
      "state": [
        "flag"
      ],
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
        "file": "app/containers/MyMessageDetail/index.js",
        "lines": 168
      },
      {
        "file": "app/containers/MyMessageDetail/index.scss",
        "lines": 141
      },
      {
        "file": "app/containers/MyMessageDetail/sagas.js",
        "lines": 45
      },
      {
        "file": "app/containers/MyMessageDetail/reducer.js",
        "lines": 33
      },
      {
        "file": "app/containers/MyMessageDetail/selectors.js",
        "lines": 30
      },
      {
        "file": "app/containers/MyMessageDetail/actions.js",
        "lines": 29
      },
      {
        "file": "app/containers/MyMessageDetail/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/MyMessageDetail/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/MyMessageDetail/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/MyMessageDetail/constants.js",
        "lines": 12
      },
      {
        "file": "app/containers/MyMessageDetail/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/MyMessageDetail/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/MyMessageDetail/tests/reducer.test.js",
        "lines": 10
      }
    ],
    "confidence": 0
  },
  {
    "key": "SVW-WEB::app/containers/MySystem",
    "label": "MySystem",
    "name": "app/containers/MySystem",
    "page": {
      "path": "/mysystem",
      "rawPath": "/mysystem",
      "name": "MySystem",
      "kind": "account",
      "dir": "app/containers/MySystem",
      "from": "route",
      "content": {
        "labels": [],
        "stateKeys": [],
        "actions": [
          "DEFAULT_ACTION",
          "LOAD_API_SYSTEM_ACTION",
          "LOAD_API_SYSTEM_DONE_ACTION"
        ],
        "enums": [],
        "actionFns": [
          "loadApiSystemAction",
          "loadApiSystemDoneAction",
          "defaultAction"
        ],
        "components": [
          {
            "name": "HeaderLogin",
            "from": "../../components/HeaderLogin"
          },
          {
            "name": "MessageTop",
            "from": "../MyMessage/MessageTop"
          },
          {
            "name": "MessageLeft",
            "from": "../MyMessage/MessageLeft"
          },
          {
            "name": "HeaderMenu",
            "from": "../../components/UserCenter/HeaderMenu"
          },
          {
            "name": "SystemContent",
            "from": "./SystemContent"
          },
          {
            "name": "LoginFooter",
            "from": "../../components/LoginFooter"
          },
          {
            "name": "Copyright",
            "from": "../../components/Copyright"
          },
          {
            "name": "ssr",
            "from": "../../config/ssr"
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
        "name": "MySystem",
        "label": "MySystem",
        "dir": "app/containers/MySystem",
        "type": "功能目录",
        "file": "app/containers/MySystem/SystemContent/index.js",
        "lines": 257,
        "fileCount": 7,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "MySystem",
            "DEFAULT_ACTION",
            "LOAD_API_SYSTEM_ACTION",
            "LOAD_API_SYSTEM_DONE_ACTION",
            "defaultSaga",
            "getSystem",
            "default"
          ],
          "imports": [
            "react",
            "styled-components",
            "react-intl",
            "antd",
            "prop-types",
            "react-redux",
            "reselect",
            "enzyme",
            "redux-saga",
            "react-router-redux",
            "immutable"
          ],
          "elements": [
            "PageTitle",
            "HeaderLogin",
            "HeaderMenu",
            "MessageTop",
            "MessageLeft",
            "SystemContent",
            "Pagination",
            "LoginFooter",
            "Copyright",
            "MySystem"
          ],
          "props": [
            "getSystem",
            "ReadSaga",
            "SystemList"
          ],
          "state": [
            "flag1",
            "edit",
            "arr",
            "list",
            "setIndex",
            "checked",
            "checkedaArr",
            "status"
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
              "file": "app/containers/MySystem/SystemContent/index.js",
              "lines": 257
            },
            {
              "file": "app/containers/MySystem/SystemContent/index.scss",
              "lines": 134
            },
            {
              "file": "app/containers/MySystem/index.js",
              "lines": 129
            },
            {
              "file": "app/containers/MySystem/sagas.js",
              "lines": 35
            },
            {
              "file": "app/containers/MySystem/reducer.js",
              "lines": 30
            },
            {
              "file": "app/containers/MySystem/selectors.js",
              "lines": 30
            },
            {
              "file": "app/containers/MySystem/actions.js",
              "lines": 29
            },
            {
              "file": "app/containers/MySystem/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/MySystem/index.scss",
              "lines": 18
            },
            {
              "file": "app/containers/MySystem/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/MySystem/SystemContent/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/MySystem/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/MySystem/constants.js",
              "lines": 12
            },
            {
              "file": "app/containers/MySystem/SystemContent/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/MySystem/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/MySystem/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/MySystem/tests/reducer.test.js",
              "lines": 10
            }
          ]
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
      "exports": [
        "MySystem",
        "DEFAULT_ACTION",
        "LOAD_API_SYSTEM_ACTION",
        "LOAD_API_SYSTEM_DONE_ACTION",
        "defaultSaga",
        "getSystem",
        "default"
      ],
      "imports": [
        "react",
        "styled-components",
        "react-intl",
        "antd",
        "prop-types",
        "react-redux",
        "reselect",
        "enzyme",
        "redux-saga",
        "react-router-redux",
        "immutable"
      ],
      "elements": [
        "PageTitle",
        "HeaderLogin",
        "HeaderMenu",
        "MessageTop",
        "MessageLeft",
        "SystemContent",
        "Pagination",
        "LoginFooter",
        "Copyright",
        "MySystem"
      ],
      "props": [
        "getSystem",
        "ReadSaga",
        "SystemList"
      ],
      "state": [
        "flag1",
        "edit",
        "arr",
        "list",
        "setIndex",
        "checked",
        "checkedaArr",
        "status"
      ],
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
        "file": "app/containers/MySystem/SystemContent/index.js",
        "lines": 257
      },
      {
        "file": "app/containers/MySystem/SystemContent/index.scss",
        "lines": 134
      },
      {
        "file": "app/containers/MySystem/index.js",
        "lines": 129
      },
      {
        "file": "app/containers/MySystem/sagas.js",
        "lines": 35
      },
      {
        "file": "app/containers/MySystem/reducer.js",
        "lines": 30
      },
      {
        "file": "app/containers/MySystem/selectors.js",
        "lines": 30
      },
      {
        "file": "app/containers/MySystem/actions.js",
        "lines": 29
      },
      {
        "file": "app/containers/MySystem/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/MySystem/index.scss",
        "lines": 18
      },
      {
        "file": "app/containers/MySystem/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/MySystem/SystemContent/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/MySystem/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/MySystem/constants.js",
        "lines": 12
      },
      {
        "file": "app/containers/MySystem/SystemContent/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/MySystem/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/MySystem/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/MySystem/tests/reducer.test.js",
        "lines": 10
      }
    ],
    "confidence": 0
  },
  {
    "key": "SVW-WEB::app/containers/MySystemDetail",
    "label": "MySystemDetail",
    "name": "app/containers/MySystemDetail",
    "page": {
      "path": "/mysystemdetail",
      "rawPath": "/mysystemdetail/:id",
      "name": "MySystemDetail",
      "kind": "detail",
      "dir": "app/containers/MySystemDetail",
      "from": "route",
      "content": {
        "labels": [],
        "stateKeys": [
          "responseMySystem",
          "flag"
        ],
        "actions": [
          "DEFAULT_ACTION",
          "SYSTEM_DETAIL_ACTION",
          "SYSTEM_DETAIL_DONE_ACTION"
        ],
        "enums": [],
        "actionFns": [
          "systemDetailAction",
          "systemDetailDoneAction",
          "defaultAction"
        ],
        "components": [
          {
            "name": "MessageTop",
            "from": "../MyMessage/MessageTop"
          },
          {
            "name": "MessageLeft",
            "from": "../MyMessage/MessageLeft"
          },
          {
            "name": "HeaderMenu",
            "from": "../../components/UserCenter/HeaderMenu"
          },
          {
            "name": "HeaderLogin",
            "from": "../../components/HeaderLogin"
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
        "name": "MySystemDetail",
        "label": "详情页",
        "dir": "app/containers/MySystemDetail",
        "type": "功能目录",
        "file": "app/containers/MySystemDetail/index.js",
        "lines": 168,
        "fileCount": 7,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "MySystemDetail",
            "DEFAULT_ACTION",
            "SYSTEM_DETAIL_ACTION",
            "SYSTEM_DETAIL_DONE_ACTION",
            "getSystem",
            "defaultSaga",
            "systemDetailAction",
            "systemDetailDoneAction",
            "defaultAction",
            "default",
            "selectMySystemDetailDomain",
            "makeSelectLogSystem"
          ],
          "imports": [
            "react",
            "prop-types",
            "react-redux",
            "react-intl",
            "reselect",
            "config",
            "antd",
            "enzyme",
            "redux-saga",
            "react-router-redux",
            "immutable"
          ],
          "elements": [
            "MySystemDetail"
          ],
          "props": [
            "location",
            "systemDetailDoneAction"
          ],
          "state": [
            "flag"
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
              "file": "app/containers/MySystemDetail/index.js",
              "lines": 168
            },
            {
              "file": "app/containers/MySystemDetail/index.scss",
              "lines": 142
            },
            {
              "file": "app/containers/MySystemDetail/sagas.js",
              "lines": 42
            },
            {
              "file": "app/containers/MySystemDetail/reducer.js",
              "lines": 33
            },
            {
              "file": "app/containers/MySystemDetail/selectors.js",
              "lines": 30
            },
            {
              "file": "app/containers/MySystemDetail/actions.js",
              "lines": 29
            },
            {
              "file": "app/containers/MySystemDetail/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/MySystemDetail/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/MySystemDetail/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/MySystemDetail/constants.js",
              "lines": 12
            },
            {
              "file": "app/containers/MySystemDetail/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/MySystemDetail/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/MySystemDetail/tests/reducer.test.js",
              "lines": 10
            }
          ]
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
      "exports": [
        "MySystemDetail",
        "DEFAULT_ACTION",
        "SYSTEM_DETAIL_ACTION",
        "SYSTEM_DETAIL_DONE_ACTION",
        "getSystem",
        "defaultSaga",
        "systemDetailAction",
        "systemDetailDoneAction",
        "defaultAction",
        "default",
        "selectMySystemDetailDomain",
        "makeSelectLogSystem"
      ],
      "imports": [
        "react",
        "prop-types",
        "react-redux",
        "react-intl",
        "reselect",
        "config",
        "antd",
        "enzyme",
        "redux-saga",
        "react-router-redux",
        "immutable"
      ],
      "elements": [
        "MySystemDetail"
      ],
      "props": [
        "location",
        "systemDetailDoneAction"
      ],
      "state": [
        "flag"
      ],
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
        "file": "app/containers/MySystemDetail/index.js",
        "lines": 168
      },
      {
        "file": "app/containers/MySystemDetail/index.scss",
        "lines": 142
      },
      {
        "file": "app/containers/MySystemDetail/sagas.js",
        "lines": 42
      },
      {
        "file": "app/containers/MySystemDetail/reducer.js",
        "lines": 33
      },
      {
        "file": "app/containers/MySystemDetail/selectors.js",
        "lines": 30
      },
      {
        "file": "app/containers/MySystemDetail/actions.js",
        "lines": 29
      },
      {
        "file": "app/containers/MySystemDetail/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/MySystemDetail/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/MySystemDetail/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/MySystemDetail/constants.js",
        "lines": 12
      },
      {
        "file": "app/containers/MySystemDetail/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/MySystemDetail/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/MySystemDetail/tests/reducer.test.js",
        "lines": 10
      }
    ],
    "confidence": 0
  },
  {
    "key": "SVW-WEB::app/containers/RepoListItem",
    "label": "RepoListItem",
    "name": "app/containers/RepoListItem",
    "page": {
      "path": "/repolistitem",
      "rawPath": "/repolistitem",
      "name": "RepoListItem",
      "kind": "detail",
      "dir": "app/containers/RepoListItem",
      "from": "dir",
      "content": {
        "labels": [],
        "stateKeys": [],
        "actions": [],
        "enums": [],
        "actionFns": [],
        "components": [
          {
            "name": "IssueIcon",
            "from": "./IssueIcon"
          },
          {
            "name": "IssueLink",
            "from": "./IssueLink"
          },
          {
            "name": "RepoLink",
            "from": "./RepoLink"
          },
          {
            "name": "Wrapper",
            "from": "./Wrapper"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "RepoListItem",
        "label": "列表页",
        "dir": "app/containers/RepoListItem",
        "type": "功能目录",
        "file": "app/containers/RepoListItem/tests/index.test.js",
        "lines": 72,
        "fileCount": 7,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0.3,
        "columnCount": 0,
        "fieldCount": 1,
        "profile": {
          "exports": [
            "RepoListItem",
            "default"
          ],
          "imports": [
            "react",
            "enzyme",
            "react-intl",
            "components",
            "prop-types",
            "react-redux",
            "reselect",
            "containers"
          ],
          "elements": [
            "IntlProvider",
            "RepoListItem",
            "Wrapper",
            "RepoLink",
            "IssueLink",
            "IssueIcon",
            "FormattedNumber",
            "ListItem"
          ],
          "props": [
            "item",
            "currentUser"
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
              "file": "app/containers/RepoListItem/tests/index.test.js",
              "lines": 72
            },
            {
              "file": "app/containers/RepoListItem/index.js",
              "lines": 59
            },
            {
              "file": "app/containers/RepoListItem/tests/IssueIcon.test.js",
              "lines": 28
            },
            {
              "file": "app/containers/RepoListItem/tests/IssueLink.test.js",
              "lines": 28
            },
            {
              "file": "app/containers/RepoListItem/tests/RepoLink.test.js",
              "lines": 28
            },
            {
              "file": "app/containers/RepoListItem/tests/Wrapper.test.js",
              "lines": 28
            },
            {
              "file": "app/containers/RepoListItem/IssueLink.js",
              "lines": 12
            },
            {
              "file": "app/containers/RepoListItem/RepoLink.js",
              "lines": 12
            },
            {
              "file": "app/containers/RepoListItem/IssueIcon.js",
              "lines": 11
            },
            {
              "file": "app/containers/RepoListItem/Wrapper.js",
              "lines": 11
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
        "key": "open_issues_count",
        "label": "open issues 数量",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "open_issues_count",
        "label": "open issues 数量",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [],
    "profile": {
      "exports": [
        "RepoListItem",
        "default"
      ],
      "imports": [
        "react",
        "enzyme",
        "react-intl",
        "components",
        "prop-types",
        "react-redux",
        "reselect",
        "containers"
      ],
      "elements": [
        "IntlProvider",
        "RepoListItem",
        "Wrapper",
        "RepoLink",
        "IssueLink",
        "IssueIcon",
        "FormattedNumber",
        "ListItem"
      ],
      "props": [
        "item",
        "currentUser"
      ],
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
        "file": "app/containers/RepoListItem/tests/index.test.js",
        "lines": 72
      },
      {
        "file": "app/containers/RepoListItem/index.js",
        "lines": 59
      },
      {
        "file": "app/containers/RepoListItem/tests/IssueIcon.test.js",
        "lines": 28
      },
      {
        "file": "app/containers/RepoListItem/tests/IssueLink.test.js",
        "lines": 28
      },
      {
        "file": "app/containers/RepoListItem/tests/RepoLink.test.js",
        "lines": 28
      },
      {
        "file": "app/containers/RepoListItem/tests/Wrapper.test.js",
        "lines": 28
      },
      {
        "file": "app/containers/RepoListItem/IssueLink.js",
        "lines": 12
      },
      {
        "file": "app/containers/RepoListItem/RepoLink.js",
        "lines": 12
      },
      {
        "file": "app/containers/RepoListItem/IssueIcon.js",
        "lines": 11
      },
      {
        "file": "app/containers/RepoListItem/Wrapper.js",
        "lines": 11
      }
    ],
    "confidence": 0.3
  },
  {
    "key": "SVW-WEB::app/containers/TestDrive",
    "label": "TestDrive",
    "name": "app/containers/TestDrive",
    "page": {
      "path": "/test-drive",
      "rawPath": "/test-drive",
      "name": "TestDrive",
      "kind": "other",
      "dir": "app/containers/TestDrive",
      "from": "route",
      "content": {
        "labels": [],
        "stateKeys": [
          "flag",
          "location",
          "dataSource",
          "isShow",
          "cityid",
          "dealerVal"
        ],
        "actions": [
          "DEFAULT_ACTION"
        ],
        "enums": [],
        "actionFns": [
          "defaultAction"
        ],
        "components": [
          {
            "name": "SearchInput",
            "from": "../../components/SearchInput"
          },
          {
            "name": "HeaderLogin",
            "from": "../../components/HeaderLogin"
          },
          {
            "name": "LoginFooter",
            "from": "../../components/LoginFooter"
          },
          {
            "name": "Copyright",
            "from": "../../components/Copyright"
          },
          {
            "name": "ssr",
            "from": "../../config/ssr"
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
        "name": "TestDrive",
        "label": "测试",
        "dir": "app/containers/TestDrive",
        "type": "功能目录",
        "file": "app/containers/TestDrive/index.js",
        "lines": 304,
        "fileCount": 7,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "TestDrive",
            "DEFAULT_ACTION",
            "defaultAction",
            "default",
            "selectTestDriveDomain"
          ],
          "imports": [
            "react",
            "prop-types",
            "react-redux",
            "react-router-redux",
            "react-intl",
            "reselect",
            "antd",
            "enzyme",
            "immutable"
          ],
          "elements": [
            "TestDrive"
          ],
          "props": [
            "location"
          ],
          "state": [
            "flag",
            "location",
            "dataSource",
            "isShow",
            "cityid",
            "dealerVal"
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
              "file": "app/containers/TestDrive/index.js",
              "lines": 304
            },
            {
              "file": "app/containers/TestDrive/testDrive.scss",
              "lines": 249
            },
            {
              "file": "app/containers/TestDrive/selectors.js",
              "lines": 26
            },
            {
              "file": "app/containers/TestDrive/reducer.js",
              "lines": 24
            },
            {
              "file": "app/containers/TestDrive/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/TestDrive/actions.js",
              "lines": 16
            },
            {
              "file": "app/containers/TestDrive/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/TestDrive/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/TestDrive/sagas.js",
              "lines": 12
            },
            {
              "file": "app/containers/TestDrive/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/TestDrive/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/TestDrive/tests/reducer.test.js",
              "lines": 10
            },
            {
              "file": "app/containers/TestDrive/constants.js",
              "lines": 8
            }
          ]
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
      "exports": [
        "TestDrive",
        "DEFAULT_ACTION",
        "defaultAction",
        "default",
        "selectTestDriveDomain"
      ],
      "imports": [
        "react",
        "prop-types",
        "react-redux",
        "react-router-redux",
        "react-intl",
        "reselect",
        "antd",
        "enzyme",
        "immutable"
      ],
      "elements": [
        "TestDrive"
      ],
      "props": [
        "location"
      ],
      "state": [
        "flag",
        "location",
        "dataSource",
        "isShow",
        "cityid",
        "dealerVal"
      ],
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
        "file": "app/containers/TestDrive/index.js",
        "lines": 304
      },
      {
        "file": "app/containers/TestDrive/testDrive.scss",
        "lines": 249
      },
      {
        "file": "app/containers/TestDrive/selectors.js",
        "lines": 26
      },
      {
        "file": "app/containers/TestDrive/reducer.js",
        "lines": 24
      },
      {
        "file": "app/containers/TestDrive/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/TestDrive/actions.js",
        "lines": 16
      },
      {
        "file": "app/containers/TestDrive/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/TestDrive/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/TestDrive/sagas.js",
        "lines": 12
      },
      {
        "file": "app/containers/TestDrive/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/TestDrive/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/TestDrive/tests/reducer.test.js",
        "lines": 10
      },
      {
        "file": "app/containers/TestDrive/constants.js",
        "lines": 8
      }
    ],
    "confidence": 0
  },
  {
    "key": "SVW-WEB::app/containers/UserPage",
    "label": "UserPage",
    "name": "app/containers/UserPage",
    "page": {
      "path": "/userpage",
      "rawPath": "/userpage",
      "name": "UserPage",
      "kind": "account",
      "dir": "app/containers/UserPage",
      "from": "dir",
      "content": {
        "labels": [
          "{username}"
        ],
        "stateKeys": [],
        "actions": [],
        "enums": [],
        "actionFns": [],
        "components": []
      }
    },
    "modules": [
      {
        "name": "UserPage",
        "label": "用户 / 账号",
        "dir": "app/containers/UserPage",
        "type": "功能目录",
        "file": "app/containers/UserPage/tests/index.test.js",
        "lines": 100,
        "fileCount": 5,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "UserPage",
            "mapStateToProps",
            "mapDispatchToProps",
            "getRepos",
            "githubData",
            "default"
          ],
          "imports": [
            "react",
            "react-router",
            "react-intl",
            "enzyme",
            "components",
            "store",
            "prop-types",
            "react-helmet",
            "react-redux",
            "containers",
            "redux-saga",
            "react-router-redux",
            "utils"
          ],
          "elements": [
            "UserPage",
            "FormattedMessage",
            "IntlProvider",
            "Helmet",
            "ReposList"
          ],
          "props": [
            "username",
            "loadRepos",
            "repos",
            "error",
            "loading"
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
              "file": "app/containers/UserPage/tests/index.test.js",
              "lines": 100
            },
            {
              "file": "app/containers/UserPage/tests/sagas.test.js",
              "lines": 73
            },
            {
              "file": "app/containers/UserPage/index.js",
              "lines": 69
            },
            {
              "file": "app/containers/UserPage/sagas.js",
              "lines": 42
            },
            {
              "file": "app/containers/UserPage/tests/__snapshots__/sagas.test.js.snap",
              "lines": 28
            },
            {
              "file": "app/containers/UserPage/messages.js",
              "lines": 18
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
        "UserPage",
        "mapStateToProps",
        "mapDispatchToProps",
        "getRepos",
        "githubData",
        "default"
      ],
      "imports": [
        "react",
        "react-router",
        "react-intl",
        "enzyme",
        "components",
        "store",
        "prop-types",
        "react-helmet",
        "react-redux",
        "containers",
        "redux-saga",
        "react-router-redux",
        "utils"
      ],
      "elements": [
        "UserPage",
        "FormattedMessage",
        "IntlProvider",
        "Helmet",
        "ReposList"
      ],
      "props": [
        "username",
        "loadRepos",
        "repos",
        "error",
        "loading"
      ],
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
        "file": "app/containers/UserPage/tests/index.test.js",
        "lines": 100
      },
      {
        "file": "app/containers/UserPage/tests/sagas.test.js",
        "lines": 73
      },
      {
        "file": "app/containers/UserPage/index.js",
        "lines": 69
      },
      {
        "file": "app/containers/UserPage/sagas.js",
        "lines": 42
      },
      {
        "file": "app/containers/UserPage/tests/__snapshots__/sagas.test.js.snap",
        "lines": 28
      },
      {
        "file": "app/containers/UserPage/messages.js",
        "lines": 18
      }
    ],
    "confidence": 0
  },
  {
    "key": "SVW-WEB::Changelog.md",
    "label": "源码档案",
    "name": "源码档案",
    "page": null,
    "modules": [
      {
        "name": "A",
        "label": "A",
        "dir": "app/components/A",
        "type": "功能目录",
        "file": "app/components/A/tests/index.test.js",
        "lines": 52,
        "fileCount": 2,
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
            "react",
            "enzyme",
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
          "dirFiles": [
            {
              "file": "app/components/A/tests/index.test.js",
              "lines": 52
            },
            {
              "file": "app/components/A/index.js",
              "lines": 16
            }
          ]
        }
      },
      {
        "name": "BackToTop",
        "label": "BackToTop",
        "dir": "app/components/BackToTop",
        "type": "功能目录",
        "file": "app/components/BackToTop/index.js",
        "lines": 56,
        "fileCount": 2,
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
            "react",
            "styled-components",
            "enzyme"
          ],
          "elements": [
            "BackToTop"
          ],
          "props": [],
          "state": [
            "judge"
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
              "file": "app/components/BackToTop/index.js",
              "lines": 56
            },
            {
              "file": "app/components/BackToTop/tests/index.test.js",
              "lines": 11
            }
          ]
        }
      },
      {
        "name": "Button",
        "label": "Button",
        "dir": "app/components/Button",
        "type": "功能目录",
        "file": "app/components/Button/tests/index.test.js",
        "lines": 59,
        "fileCount": 7,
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
            "react",
            "enzyme",
            "prop-types",
            "styled-components"
          ],
          "elements": [
            "StyledButton",
            "Wrapper"
          ],
          "props": [
            "href",
            "onClick",
            "children",
            "handleRoute"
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
              "file": "app/components/Button/tests/index.test.js",
              "lines": 59
            },
            {
              "file": "app/components/Button/index.js",
              "lines": 48
            },
            {
              "file": "app/components/Button/tests/A.test.js",
              "lines": 28
            },
            {
              "file": "app/components/Button/tests/StyledButton.test.js",
              "lines": 28
            },
            {
              "file": "app/components/Button/tests/Wrapper.test.js",
              "lines": 28
            },
            {
              "file": "app/components/Button/buttonStyles.js",
              "lines": 27
            },
            {
              "file": "app/components/Button/Wrapper.js",
              "lines": 10
            },
            {
              "file": "app/components/Button/A.js",
              "lines": 8
            },
            {
              "file": "app/components/Button/StyledButton.js",
              "lines": 8
            }
          ]
        }
      },
      {
        "name": "ChangeStringNumber",
        "label": "ChangeStringNumber",
        "dir": "app/components/ChangeStringNumber",
        "type": "功能目录",
        "file": "app/components/ChangeStringNumber/index.js",
        "lines": 12,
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
              "file": "app/components/ChangeStringNumber/index.js",
              "lines": 12
            }
          ]
        }
      },
      {
        "name": "Connnect",
        "label": "Connnect",
        "dir": "app/components/Connnect",
        "type": "功能目录",
        "file": "app/components/Connnect/index.js",
        "lines": 31,
        "fileCount": 3,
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
            "react",
            "styled-components",
            "react-intl",
            "enzyme"
          ],
          "elements": [
            "Connnect"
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
              "file": "app/components/Connnect/index.js",
              "lines": 31
            },
            {
              "file": "app/components/Connnect/connect.scss",
              "lines": 26
            },
            {
              "file": "app/components/Connnect/messages.js",
              "lines": 14
            },
            {
              "file": "app/components/Connnect/tests/index.test.js",
              "lines": 11
            }
          ]
        }
      },
      {
        "name": "Copyright",
        "label": "Copyright",
        "dir": "app/components/Copyright",
        "type": "功能目录",
        "file": "app/components/Copyright/index.js",
        "lines": 41,
        "fileCount": 3,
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
            "react",
            "styled-components",
            "react-intl",
            "enzyme"
          ],
          "elements": [
            "Copyright"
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
              "file": "app/components/Copyright/index.js",
              "lines": 41
            },
            {
              "file": "app/components/Copyright/copyright.scss",
              "lines": 28
            },
            {
              "file": "app/components/Copyright/messages.js",
              "lines": 14
            },
            {
              "file": "app/components/Copyright/tests/index.test.js",
              "lines": 11
            }
          ]
        }
      },
      {
        "name": "EmptyPage",
        "label": "EmptyPage",
        "dir": "app/components/EmptyPage",
        "type": "功能目录",
        "file": "app/components/EmptyPage/index.js",
        "lines": 30,
        "fileCount": 3,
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
            "react",
            "styled-components",
            "react-intl",
            "enzyme"
          ],
          "elements": [
            "EmptyPage"
          ],
          "props": [
            "title"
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
              "file": "app/components/EmptyPage/index.js",
              "lines": 30
            },
            {
              "file": "app/components/EmptyPage/emptypage.scss",
              "lines": 18
            },
            {
              "file": "app/components/EmptyPage/messages.js",
              "lines": 14
            },
            {
              "file": "app/components/EmptyPage/tests/index.test.js",
              "lines": 11
            }
          ]
        }
      },
      {
        "name": "EvaluateStar",
        "label": "测试",
        "dir": "app/components/EvaluateStar",
        "type": "功能目录",
        "file": "app/components/EvaluateStar/index.js",
        "lines": 34,
        "fileCount": 3,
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
            "react",
            "styled-components",
            "react-intl",
            "enzyme"
          ],
          "elements": [
            "EvaluateStar"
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
              "file": "app/components/EvaluateStar/index.js",
              "lines": 34
            },
            {
              "file": "app/components/EvaluateStar/messages(1).js",
              "lines": 14
            },
            {
              "file": "app/components/EvaluateStar/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/components/EvaluateStar/index.scss",
              "lines": 8
            }
          ]
        }
      },
      {
        "name": "Footer",
        "label": "Footer",
        "dir": "app/components/Footer",
        "type": "功能目录",
        "file": "app/components/Footer/tests/index.test.js",
        "lines": 35,
        "fileCount": 5,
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
            "react",
            "enzyme",
            "react-intl",
            "components",
            "containers",
            "styled-components"
          ],
          "elements": [
            "Footer",
            "FormattedMessage",
            "Wrapper",
            "LocaleToggle"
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
              "file": "app/components/Footer/tests/index.test.js",
              "lines": 35
            },
            {
              "file": "app/components/Footer/index.js",
              "lines": 31
            },
            {
              "file": "app/components/Footer/tests/Wrapper.test.js",
              "lines": 28
            },
            {
              "file": "app/components/Footer/messages.js",
              "lines": 20
            },
            {
              "file": "app/components/Footer/Wrapper.js",
              "lines": 11
            }
          ]
        }
      },
      {
        "name": "H1",
        "label": "H1",
        "dir": "app/components/H1",
        "type": "功能目录",
        "file": "app/components/H1/tests/index.test.js",
        "lines": 23,
        "fileCount": 2,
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
            "react",
            "enzyme",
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
          "dirFiles": [
            {
              "file": "app/components/H1/tests/index.test.js",
              "lines": 23
            },
            {
              "file": "app/components/H1/index.js",
              "lines": 9
            }
          ]
        }
      },
      {
        "name": "H2",
        "label": "H2",
        "dir": "app/components/H2",
        "type": "功能目录",
        "file": "app/components/H2/tests/index.test(1).js",
        "lines": 23,
        "fileCount": 2,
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
            "react",
            "enzyme",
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
          "dirFiles": [
            {
              "file": "app/components/H2/tests/index.test(1).js",
              "lines": 23
            },
            {
              "file": "app/components/H2/index.js",
              "lines": 8
            }
          ]
        }
      },
      {
        "name": "H3",
        "label": "H3",
        "dir": "app/components/H3",
        "type": "功能目录",
        "file": "app/components/H3/tests/index.test.js",
        "lines": 23,
        "fileCount": 2,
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
            "react",
            "enzyme"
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
              "file": "app/components/H3/tests/index.test.js",
              "lines": 23
            },
            {
              "file": "app/components/H3/index.js",
              "lines": 10
            }
          ]
        }
      },
      {
        "name": "Header",
        "label": "Header",
        "dir": "app/components/Header",
        "type": "功能目录",
        "file": "app/components/Header/index.js",
        "lines": 32,
        "fileCount": 7,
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
            "react",
            "react-intl",
            "enzyme",
            "react-router",
            "styled-components",
            "components"
          ],
          "elements": [
            "NavBar",
            "HeaderLink",
            "FormattedMessage",
            "Header"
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
              "file": "app/components/Header/banner.jpg",
              "lines": 922
            },
            {
              "file": "app/components/Header/index.js",
              "lines": 32
            },
            {
              "file": "app/components/Header/tests/A.test.js",
              "lines": 28
            },
            {
              "file": "app/components/Header/tests/Img.test.js",
              "lines": 27
            },
            {
              "file": "app/components/Header/HeaderLink.js",
              "lines": 26
            },
            {
              "file": "app/components/Header/messages.js",
              "lines": 18
            },
            {
              "file": "app/components/Header/tests/index.test.js",
              "lines": 14
            },
            {
              "file": "app/components/Header/Img.js",
              "lines": 12
            },
            {
              "file": "app/components/Header/A.js",
              "lines": 8
            },
            {
              "file": "app/components/Header/NavBar.js",
              "lines": 6
            }
          ]
        }
      },
      {
        "name": "Header1",
        "label": "Header1",
        "dir": "app/components/Header1",
        "type": "功能目录",
        "file": "app/components/Header1/index.js",
        "lines": 33,
        "fileCount": 3,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "default"
          ],
          "imports": [
            "react",
            "styled-components",
            "react-intl",
            "enzyme"
          ],
          "elements": [
            "FormattedMessage",
            "Header"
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
              "file": "app/components/Header1/index.js",
              "lines": 33
            },
            {
              "file": "app/components/Header1/header.scss",
              "lines": 29
            },
            {
              "file": "app/components/Header1/messages.js",
              "lines": 14
            },
            {
              "file": "app/components/Header1/tests/index.test.js",
              "lines": 11
            }
          ]
        }
      },
      {
        "name": "HeaderLogin",
        "label": "日志",
        "dir": "app/components/HeaderLogin",
        "type": "功能目录",
        "file": "app/components/HeaderLogin/index.js",
        "lines": 225,
        "fileCount": 3,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "default"
          ],
          "imports": [
            "react",
            "reselect",
            "react-redux",
            "react-router-redux",
            "styled-components",
            "react-intl",
            "config",
            "enzyme"
          ],
          "elements": [
            "HeaderLogin"
          ],
          "props": [
            "callback"
          ],
          "state": [
            "name",
            "homeInfo",
            "addressList"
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
              "file": "app/components/HeaderLogin/index.js",
              "lines": 225
            },
            {
              "file": "app/components/HeaderLogin/headerlogin.scss",
              "lines": 202
            },
            {
              "file": "app/components/HeaderLogin/messages.js",
              "lines": 14
            },
            {
              "file": "app/components/HeaderLogin/tests/index.test.js",
              "lines": 11
            }
          ]
        }
      },
      {
        "name": "HomePageNav",
        "label": "HomePageNav",
        "dir": "app/components/HomePageNav",
        "type": "功能目录",
        "file": "app/components/HomePageNav/index.js",
        "lines": 52,
        "fileCount": 3,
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
            "react",
            "config",
            "react-intl",
            "enzyme"
          ],
          "elements": [
            "SearchInput",
            "HomePageNav"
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
              "file": "app/components/HomePageNav/index.js",
              "lines": 52
            },
            {
              "file": "app/components/HomePageNav/HomePageNav.scss",
              "lines": 33
            },
            {
              "file": "app/components/HomePageNav/messages.js",
              "lines": 14
            },
            {
              "file": "app/components/HomePageNav/tests/index.test.js",
              "lines": 11
            }
          ]
        }
      },
      {
        "name": "HtmlDocument",
        "label": "文档",
        "dir": "app/components/HtmlDocument",
        "type": "功能目录",
        "file": "app/components/HtmlDocument/index.js",
        "lines": 95,
        "fileCount": 2,
        "empty": "",
        "pattern": "settings",
        "patternLabel": "设置配置",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "HtmlDocument",
            "default"
          ],
          "imports": [
            "react",
            "prop-types",
            "htmlescape",
            "enzyme"
          ],
          "elements": [
            "HtmlDocument"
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
              "file": "app/components/HtmlDocument/index.js",
              "lines": 95
            },
            {
              "file": "app/components/HtmlDocument/tests/index.test.js",
              "lines": 36
            }
          ]
        }
      },
      {
        "name": "Img",
        "label": "Img",
        "dir": "app/components/Img",
        "type": "功能目录",
        "file": "app/components/Img/tests/index.test.js",
        "lines": 45,
        "fileCount": 2,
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
            "react",
            "enzyme",
            "prop-types"
          ],
          "elements": [],
          "props": [
            "className",
            "src",
            "alt"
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
              "file": "app/components/Img/tests/index.test.js",
              "lines": 45
            },
            {
              "file": "app/components/Img/index.js",
              "lines": 28
            }
          ]
        }
      },
      {
        "name": "IssueIcon",
        "label": "IssueIcon",
        "dir": "app/components/IssueIcon",
        "type": "功能目录",
        "file": "app/components/IssueIcon/index.js",
        "lines": 21,
        "fileCount": 2,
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
            "react",
            "prop-types",
            "enzyme"
          ],
          "elements": [
            "IssueIcon"
          ],
          "props": [
            "className"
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
              "file": "app/components/IssueIcon/index.js",
              "lines": 21
            },
            {
              "file": "app/components/IssueIcon/tests/index.test.js",
              "lines": 14
            }
          ]
        }
      },
      {
        "name": "List",
        "label": "列表页",
        "dir": "app/components/List",
        "type": "功能目录",
        "file": "app/components/List/index.js",
        "lines": 36,
        "fileCount": 6,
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
            "react",
            "prop-types",
            "enzyme",
            "components",
            "styled-components"
          ],
          "elements": [
            "ComponentToRender",
            "Wrapper",
            "List",
            "ListItem"
          ],
          "props": [
            "component",
            "items"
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
              "file": "app/components/List/index.js",
              "lines": 36
            },
            {
              "file": "app/components/List/tests/index.test(1).js",
              "lines": 31
            },
            {
              "file": "app/components/List/tests/Ul.test.js",
              "lines": 28
            },
            {
              "file": "app/components/List/tests/Wrapper.test.js",
              "lines": 28
            },
            {
              "file": "app/components/List/Wrapper.js",
              "lines": 14
            },
            {
              "file": "app/components/List/Ul.js",
              "lines": 13
            }
          ]
        }
      },
      {
        "name": "ListItem",
        "label": "列表页",
        "dir": "app/components/ListItem",
        "type": "功能目录",
        "file": "app/components/ListItem/index.js",
        "lines": 22,
        "fileCount": 6,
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
            "react",
            "prop-types",
            "enzyme",
            "styled-components"
          ],
          "elements": [
            "Wrapper",
            "Item",
            "ListItem"
          ],
          "props": [
            "item"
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
              "file": "app/components/ListItem/tests/Item.test.js",
              "lines": 28
            },
            {
              "file": "app/components/ListItem/tests/Wrapper.test.js",
              "lines": 28
            },
            {
              "file": "app/components/ListItem/index.js",
              "lines": 22
            },
            {
              "file": "app/components/ListItem/tests/index.test.js",
              "lines": 20
            },
            {
              "file": "app/components/ListItem/Wrapper.js",
              "lines": 17
            },
            {
              "file": "app/components/ListItem/Item.js",
              "lines": 12
            }
          ]
        }
      },
      {
        "name": "Loading",
        "label": "Loading",
        "dir": "app/components/Loading",
        "type": "功能目录",
        "file": "app/components/Loading/index.js",
        "lines": 30,
        "fileCount": 3,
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
            "react",
            "styled-components",
            "react-intl",
            "enzyme"
          ],
          "elements": [
            "Loading"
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
              "file": "app/components/Loading/loading.scss",
              "lines": 38
            },
            {
              "file": "app/components/Loading/index.js",
              "lines": 30
            },
            {
              "file": "app/components/Loading/messages.js",
              "lines": 14
            },
            {
              "file": "app/components/Loading/tests/index.test.js",
              "lines": 11
            }
          ]
        }
      },
      {
        "name": "LoadingIndicator",
        "label": "LoadingIndicator",
        "dir": "app/components/LoadingIndicator",
        "type": "功能目录",
        "file": "app/components/LoadingIndicator/index.js",
        "lines": 24,
        "fileCount": 6,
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
            "react",
            "enzyme",
            "prop-types",
            "styled-components"
          ],
          "elements": [
            "Wrapper",
            "Circle",
            "LoadingIndicator",
            "CirclePrimitive"
          ],
          "props": [
            "rotate",
            "delay"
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
              "file": "app/components/LoadingIndicator/Circle.js",
              "lines": 54
            },
            {
              "file": "app/components/LoadingIndicator/tests/Wrapper.test.js",
              "lines": 28
            },
            {
              "file": "app/components/LoadingIndicator/index.js",
              "lines": 24
            },
            {
              "file": "app/components/LoadingIndicator/tests/Circle.test.js",
              "lines": 23
            },
            {
              "file": "app/components/LoadingIndicator/tests/index.test.js",
              "lines": 14
            },
            {
              "file": "app/components/LoadingIndicator/Wrapper.js",
              "lines": 11
            }
          ]
        }
      },
      {
        "name": "LoginFooter",
        "label": "日志",
        "dir": "app/components/LoginFooter",
        "type": "功能目录",
        "file": "app/components/LoginFooter/index.js",
        "lines": 46,
        "fileCount": 3,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "default"
          ],
          "imports": [
            "react",
            "styled-components",
            "react-intl",
            "enzyme"
          ],
          "elements": [
            "FormattedMessage",
            "LoginFooter"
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
              "file": "app/components/LoginFooter/loginFooter.scss",
              "lines": 49
            },
            {
              "file": "app/components/LoginFooter/index.js",
              "lines": 46
            },
            {
              "file": "app/components/LoginFooter/messages.js",
              "lines": 14
            },
            {
              "file": "app/components/LoginFooter/tests/index.test.js",
              "lines": 11
            }
          ]
        }
      },
      {
        "name": "OrderDetails",
        "label": "详情页",
        "dir": "app/components/OrderDetails",
        "type": "功能目录",
        "file": "app/components/OrderDetails/OrderInformation/index.js",
        "lines": 325,
        "fileCount": 7,
        "empty": "",
        "pattern": "detail",
        "patternLabel": "详情页",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "default"
          ],
          "imports": [
            "react",
            "antd",
            "styled-components",
            "react-intl",
            "prop-types",
            "react-redux",
            "reselect",
            "enzyme",
            "qrcode.react"
          ],
          "elements": [
            "QRCode",
            "Logistics",
            "OrderDetailList",
            "OrderInformation"
          ],
          "props": [
            "detail",
            "delivery",
            "getLogistics",
            "LogisticsData",
            "isVirtual",
            "status",
            "detailList",
            "subNum",
            "order"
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
              "file": "app/components/OrderDetails/OrderInformation/index.js",
              "lines": 325
            },
            {
              "file": "app/components/OrderDetails/OrderDetailList/index.js",
              "lines": 127
            },
            {
              "file": "app/components/OrderDetails/Logistics/index.js",
              "lines": 95
            },
            {
              "file": "app/components/OrderDetails/Progress/index.js",
              "lines": 65
            },
            {
              "file": "app/components/OrderDetails/Logistics/messages.js",
              "lines": 14
            },
            {
              "file": "app/components/OrderDetails/OrderDetailList/messages.js",
              "lines": 14
            },
            {
              "file": "app/components/OrderDetails/OrderInformation/messages.js",
              "lines": 14
            },
            {
              "file": "app/components/OrderDetails/Progress/messages.js",
              "lines": 14
            },
            {
              "file": "app/components/OrderDetails/Logistics/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/components/OrderDetails/OrderDetailList/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/components/OrderDetails/OrderInformation/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/components/OrderDetails/Progress/tests/index.test.js",
              "lines": 11
            }
          ]
        }
      },
      {
        "name": "PageTitle",
        "label": "PageTitle",
        "dir": "app/components/PageTitle",
        "type": "功能目录",
        "file": "app/components/PageTitle/index.js",
        "lines": 33,
        "fileCount": 2,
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
            "react",
            "styled-components",
            "react-helmet",
            "enzyme"
          ],
          "elements": [
            "Helmet",
            "PageTitle"
          ],
          "props": [
            "message",
            "imgUrl"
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
              "file": "app/components/PageTitle/index.js",
              "lines": 33
            },
            {
              "file": "app/components/PageTitle/tests/index.test.js",
              "lines": 11
            }
          ]
        }
      },
      {
        "name": "Payment",
        "label": "Payment",
        "dir": "app/components/Payment",
        "type": "功能目录",
        "file": "app/components/Payment/index.js",
        "lines": 150,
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
            "config",
            "antd"
          ],
          "elements": [],
          "props": [
            "orderId"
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
              "file": "app/components/Payment/index.js",
              "lines": 150
            },
            {
              "file": "app/components/Payment/index.scss",
              "lines": 96
            }
          ]
        }
      },
      {
        "name": "ProgressBar",
        "label": "ProgressBar",
        "dir": "app/components/ProgressBar",
        "type": "功能目录",
        "file": "app/components/ProgressBar/tests/index.test.js",
        "lines": 122,
        "fileCount": 7,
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
            "react",
            "enzyme",
            "sinon",
            "prop-types",
            "styled-components"
          ],
          "elements": [
            "HocComponent",
            "ProgressBar",
            "WrappedComponent",
            "Wrapper",
            "Percent"
          ],
          "props": [
            "location",
            "router",
            "percent",
            "autoIncrement",
            "intervalTime",
            "updateProgress",
            "hidden"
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
              "file": "app/components/ProgressBar/tests/ProgressBar.test.js",
              "lines": 172
            },
            {
              "file": "app/components/ProgressBar/ProgressBar.js",
              "lines": 122
            },
            {
              "file": "app/components/ProgressBar/tests/index.test.js",
              "lines": 122
            },
            {
              "file": "app/components/ProgressBar/index.js",
              "lines": 71
            },
            {
              "file": "app/components/ProgressBar/Wrapper.js",
              "lines": 15
            },
            {
              "file": "app/components/ProgressBar/Percent.js",
              "lines": 10
            },
            {
              "file": "app/components/ProgressBar/tests/Percent.test.js",
              "lines": 10
            },
            {
              "file": "app/components/ProgressBar/tests/Wrapper.test.js",
              "lines": 10
            }
          ]
        }
      },
      {
        "name": "ReposList",
        "label": "列表页",
        "dir": "app/components/ReposList",
        "type": "功能目录",
        "file": "app/components/ReposList/tests/index.test.js",
        "lines": 62,
        "fileCount": 2,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "default"
          ],
          "imports": [
            "enzyme",
            "react",
            "react-intl",
            "containers",
            "components",
            "prop-types"
          ],
          "elements": [
            "ReposList",
            "List",
            "IntlProvider",
            "ListItem"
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
              "file": "app/components/ReposList/tests/index.test.js",
              "lines": 62
            },
            {
              "file": "app/components/ReposList/index.js",
              "lines": 35
            }
          ]
        }
      },
      {
        "name": "SearchInput",
        "label": "检索",
        "dir": "app/components/SearchInput",
        "type": "功能目录",
        "file": "app/components/SearchInput/index.js",
        "lines": 85,
        "fileCount": 3,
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
            "react",
            "styled-components",
            "react-intl",
            "enzyme"
          ],
          "elements": [
            "SearchInput"
          ],
          "props": [],
          "state": [
            "search",
            "searchPleseholder"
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
              "file": "app/components/SearchInput/index.js",
              "lines": 85
            },
            {
              "file": "app/components/SearchInput/searchinput.scss",
              "lines": 56
            },
            {
              "file": "app/components/SearchInput/messages.js",
              "lines": 14
            },
            {
              "file": "app/components/SearchInput/tests/index.test.js",
              "lines": 11
            }
          ]
        }
      },
      {
        "name": "Toggle",
        "label": "Toggle",
        "dir": "app/components/Toggle",
        "type": "功能目录",
        "file": "app/components/Toggle/index.js",
        "lines": 38,
        "fileCount": 4,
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
            "react",
            "prop-types",
            "enzyme",
            "react-intl",
            "styled-components"
          ],
          "elements": [
            "ToggleOption",
            "Toggle",
            "IntlProvider"
          ],
          "props": [
            "values",
            "messages",
            "value",
            "onToggle"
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
              "file": "app/components/Toggle/index.js",
              "lines": 38
            },
            {
              "file": "app/components/Toggle/tests/index.test.js",
              "lines": 35
            },
            {
              "file": "app/components/Toggle/tests/Select.test.js",
              "lines": 28
            },
            {
              "file": "app/components/Toggle/Select.js",
              "lines": 9
            }
          ]
        }
      },
      {
        "name": "ToggleOption",
        "label": "ToggleOption",
        "dir": "app/components/ToggleOption",
        "type": "功能目录",
        "file": "app/components/ToggleOption/tests/index.test.js",
        "lines": 33,
        "fileCount": 2,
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
            "react",
            "enzyme",
            "react-intl",
            "prop-types"
          ],
          "elements": [
            "ToggleOption",
            "IntlProvider"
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
              "file": "app/components/ToggleOption/tests/index.test.js",
              "lines": 33
            },
            {
              "file": "app/components/ToggleOption/index.js",
              "lines": 24
            }
          ]
        }
      },
      {
        "name": "UserCenter",
        "label": "用户 / 账号",
        "dir": "app/components/UserCenter",
        "type": "功能目录",
        "file": "app/components/UserCenter/LeftMenu/index.js",
        "lines": 40,
        "fileCount": 6,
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
            "react",
            "styled-components",
            "enzyme"
          ],
          "elements": [
            "HeaderMenu",
            "LeftMenu",
            "UserCenterNav"
          ],
          "props": [
            "activyIndex",
            "title"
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
              "file": "app/components/UserCenter/LeftMenu/index.js",
              "lines": 40
            },
            {
              "file": "app/components/UserCenter/UserCenterNav/index.js",
              "lines": 32
            },
            {
              "file": "app/components/UserCenter/HeaderMenu/index(1).scss",
              "lines": 29
            },
            {
              "file": "app/components/UserCenter/HeaderMenu/index.js",
              "lines": 29
            },
            {
              "file": "app/components/UserCenter/LeftMenu/index.scss",
              "lines": 24
            },
            {
              "file": "app/components/UserCenter/UserCenterNav/index.scss",
              "lines": 17
            },
            {
              "file": "app/components/UserCenter/HeaderMenu/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/components/UserCenter/LeftMenu/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/components/UserCenter/UserCenterNav/tests/index.test.js",
              "lines": 11
            }
          ]
        }
      },
      {
        "name": "containers",
        "label": "containers",
        "dir": "app/containers",
        "type": "功能目录",
        "file": "app/containers/My/index.js",
        "lines": 522,
        "fileCount": 7,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "My",
            "Finance",
            "ThirdLogin",
            "MyCarConfigList",
            "MyFavoritesList"
          ],
          "imports": [
            "react",
            "prop-types",
            "react-redux",
            "reselect",
            "react-router-redux",
            "antd",
            "components",
            "react-intl",
            "styled-components",
            "qrcode.react"
          ],
          "elements": [],
          "props": [
            "retData",
            "getHomeInfo",
            "params",
            "location",
            "changeRoute",
            "getCarList",
            "getShopData",
            "getProData",
            "MyFavoritesProd",
            "data",
            "deletebox",
            "HomeInfo"
          ],
          "state": [
            "code",
            "wraphide",
            "codeText",
            "flag",
            "btnUsable",
            "tel",
            "pageSize",
            "showType",
            "topCategoryIdState",
            "options",
            "province",
            "areas",
            "flag1",
            "commonAddr",
            "edit",
            "arr",
            "list",
            "setIndex",
            "checked",
            "checkedaArr",
            "status"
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
              "file": "app/containers/HomePage/homePage.scss",
              "lines": 713
            },
            {
              "file": "app/containers/My/index.js",
              "lines": 522
            },
            {
              "file": "app/containers/MyOrderDetail/myOrderDetail.scss",
              "lines": 423
            },
            {
              "file": "app/containers/Dealer/dealer.scss",
              "lines": 411
            },
            {
              "file": "app/containers/Finance/index.js",
              "lines": 374
            },
            {
              "file": "app/containers/My/index.scss",
              "lines": 352
            },
            {
              "file": "app/containers/AboutLogin/ThirdLogin/index.js",
              "lines": 346
            },
            {
              "file": "app/containers/AboutPage/AboutPagephideon/index.scss",
              "lines": 339
            },
            {
              "file": "app/containers/Myaccount/index.js",
              "lines": 317
            },
            {
              "file": "app/containers/MyAddress/SaveAddress/index.scss",
              "lines": 312
            },
            {
              "file": "app/containers/Myaccount/myaccount.scss",
              "lines": 294
            },
            {
              "file": "app/containers/MyCarConfigList/index.js",
              "lines": 272
            },
            {
              "file": "app/containers/Finance/finance.scss",
              "lines": 266
            },
            {
              "file": "app/containers/MyFavoritesList/index.js",
              "lines": 266
            },
            {
              "file": "app/containers/MyAddress/SaveAddress/index.js",
              "lines": 265
            },
            {
              "file": "app/containers/MySystem/SystemContent/index.js",
              "lines": 257
            },
            {
              "file": "app/containers/MyMessage/MessageContent/index.js",
              "lines": 253
            },
            {
              "file": "app/containers/CarList/index.js",
              "lines": 248
            },
            {
              "file": "app/containers/HomePage/HomePageSwiper/index.js",
              "lines": 239
            },
            {
              "file": "app/containers/MyAddress/AddressLists/index.scss",
              "lines": 232
            },
            {
              "file": "app/containers/MyFavoritesList/index.scss",
              "lines": 218
            },
            {
              "file": "app/containers/Mycoupon/CouponContent/index.scss",
              "lines": 214
            },
            {
              "file": "app/containers/Dealer/index.js",
              "lines": 213
            },
            {
              "file": "app/containers/MyCarConfigList/index.scss",
              "lines": 213
            },
            {
              "file": "app/containers/AboutPage/AboutPagephideon/index.js",
              "lines": 206
            },
            {
              "file": "app/containers/HomePage/HomePageHotPro/index.js",
              "lines": 190
            },
            {
              "file": "app/containers/MyMessageDetail/index.js",
              "lines": 168
            },
            {
              "file": "app/containers/MySystemDetail/index.js",
              "lines": 168
            },
            {
              "file": "app/containers/AboutPage/index.js",
              "lines": 156
            },
            {
              "file": "app/containers/HomePage/index.js",
              "lines": 150
            },
            {
              "file": "app/containers/DealerIntroduction/dealerIntroduction.scss",
              "lines": 145
            },
            {
              "file": "app/containers/AboutPage/AboutPageListOther/AboutPageListOther.scss",
              "lines": 142
            },
            {
              "file": "app/containers/MySystemDetail/index.scss",
              "lines": 142
            },
            {
              "file": "app/containers/Mycoupon/index.js",
              "lines": 142
            },
            {
              "file": "app/containers/MyMessageDetail/index.scss",
              "lines": 141
            },
            {
              "file": "app/containers/HomePage/HomeInformation/index.js",
              "lines": 138
            },
            {
              "file": "app/containers/MyMessage/index.js",
              "lines": 135
            },
            {
              "file": "app/containers/MyMessage/MessageContent/index.scss",
              "lines": 134
            },
            {
              "file": "app/containers/MySystem/SystemContent/index.scss",
              "lines": 134
            },
            {
              "file": "app/containers/HomePage/sagas.js",
              "lines": 130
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
        "lines": 64,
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
        "name": "renderInBrowser",
        "label": "renderInBrowser",
        "dir": "app/renderInBrowser",
        "type": "单页组件",
        "file": "app/renderInBrowser.js",
        "lines": 25,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "renderInBrowser",
            "default"
          ],
          "imports": [
            "react",
            "react-dom",
            "react-router",
            "react-router-scroll",
            "containers"
          ],
          "elements": [
            "AppRoot",
            "Router"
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
        "name": "routes",
        "label": "routes",
        "dir": "app/routes",
        "type": "单页组件",
        "file": "app/routes.js",
        "lines": 618,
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
            "utils",
            "containers"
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
        "name": "serverEntry",
        "label": "serverEntry",
        "dir": "app/serverEntry",
        "type": "单页组件",
        "file": "app/serverEntry.js",
        "lines": 146,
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
            "react-router",
            "redux-saga",
            "react-helmet",
            "styled-components",
            "store",
            "routes",
            "components",
            "containers",
            "setup",
            "utils",
            "global-styles"
          ],
          "elements": [
            "AppRoot",
            "RouterContext"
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
        "name": "setup",
        "label": "setup",
        "dir": "app/setup",
        "type": "功能目录",
        "file": "app/setup/tests/syncHistoryWithStore.test.js",
        "lines": 16,
        "fileCount": 4,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "syncHistory",
            "ensureIntlSupport",
            "default"
          ],
          "imports": [
            "react-router-redux",
            "fontfaceobserver",
            "containers"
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
              "file": "app/setup/tests/syncHistoryWithStore.test.js",
              "lines": 16
            },
            {
              "file": "app/setup/openSansObserver.js",
              "lines": 13
            },
            {
              "file": "app/setup/syncHistoryWithStore.js",
              "lines": 12
            },
            {
              "file": "app/setup/ensureIntlSupport.js",
              "lines": 11
            }
          ]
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
              "file": "app/translations/de.json",
              "lines": 35
            },
            {
              "file": "app/translations/en.json",
              "lines": 35
            }
          ]
        }
      },
      {
        "name": "Changelog.md",
        "label": "Changelog（文档）",
        "dir": "Changelog.md",
        "type": "文档",
        "file": "Changelog.md",
        "lines": 130,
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
            "Changelog",
            "3.4 January 2017",
            "Main",
            "Other Updates",
            "News",
            "Supporters",
            "RBP v3.0: The \"JS Fatigue Antivenin\" Edition"
          ],
          "entries": [
            "**Switch to Jest for testing**, massive thanks to @dmitriiabramov",
            "**Update to webpack 2 RC** (includes switching from `System.import` to `import()`), thanks to @Dattaya",
            "**Add progress bar while loading code splitted routes**, thanks to @KarandikarMihir",
            "**Add the \"Hitchhikers Guide to `react-boilerplate` to the docs**, massive thanks to @KarandikarMihir",
            "Update all dependencies, as always huge thanks to @gihrig, our master of dependencies",
            "Enable `import/first` eslint rule and rewrite all imports, huge thanks to @KarandikarMihir",
            "Add Node v7 support and deprecate v4 support, thanks to @samit4me @MariusRumpf",
            "Prevent i18n language duplication, thanks to @harijoe",
            "Add the webpack circular dependency plugin to avoid hard to debug errors, thanks to @haikyuu",
            "Refactor all selectors and generators with new naming convention, thanks to @Dattaya",
            "Update generator templates, thanks to @Virsaviya @jeremyadavis",
            "Add support for the `--host` parameter when running `npm start`, thanks to @ifedotov",
            "Showcase reselects `createStructuredSelector` in the example, thanks to @Dattaya",
            "Exclude test files from coverage report, thanks to @samit4me",
            "Lint the templates for the generators, thanks to @Dattaya",
            "Huge improvement to DX testing a freshly cleaned project, thanks to @outdooricon",
            "**Remove the webpack DedupePlugin** as it leads to errors in production and is now included by default, thanks to @samit4me",
            "Remove the `npm run pagespeed` command and all related dependencies and files, thanks to @mkhazov",
            "Trigger a full page reload when HMR fails, thanks @kachkaev",
            "Don't import all of lodash, thanks to @jwinn"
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
        "name": "A",
        "label": "A",
        "dir": "app/components/Button/A.js",
        "type": "自研组件",
        "file": "app/components/Button/A.js",
        "lines": 8,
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
        "name": "StyledButton",
        "label": "StyledButton",
        "dir": "app/components/Button/StyledButton.js",
        "type": "自研组件",
        "file": "app/components/Button/StyledButton.js",
        "lines": 8,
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
        "name": "Wrapper",
        "label": "Wrapper",
        "dir": "app/components/Button/Wrapper.js",
        "type": "自研组件",
        "file": "app/components/Button/Wrapper.js",
        "lines": 10,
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
        "name": "HeaderLink",
        "label": "HeaderLink",
        "dir": "app/components/Header/HeaderLink.js",
        "type": "自研组件",
        "file": "app/components/Header/HeaderLink.js",
        "lines": 26,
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
            "react-router",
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
        "name": "Img",
        "label": "Img",
        "dir": "app/components/Header/Img.js",
        "type": "自研组件",
        "file": "app/components/Header/Img.js",
        "lines": 12,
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
            "styled-components",
            "components"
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
        "name": "NavBar",
        "label": "NavBar",
        "dir": "app/components/Header/NavBar.js",
        "type": "自研组件",
        "file": "app/components/Header/NavBar.js",
        "lines": 6,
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
        "name": "Percent",
        "label": "Percent",
        "dir": "app/components/ProgressBar/Percent.js",
        "type": "自研组件",
        "file": "app/components/ProgressBar/Percent.js",
        "lines": 10,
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
        "name": "ProgressBar",
        "label": "ProgressBar",
        "dir": "app/components/ProgressBar/ProgressBar.js",
        "type": "自研组件",
        "file": "app/components/ProgressBar/ProgressBar.js",
        "lines": 122,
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
            "prop-types"
          ],
          "elements": [],
          "props": [
            "percent"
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
          "dirFiles": []
        }
      },
      {
        "name": "app",
        "label": "app",
        "dir": "app/app",
        "type": "单页组件",
        "file": "app/app.js",
        "lines": 83,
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
            "react-router",
            "babel-polyfill",
            "!file-loader?name=[name].[ext]!.",
            "file-loader?name=[name].[ext]!.",
            "sanitize.css",
            "global-styles",
            "antd",
            "flex.css"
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
        "name": "AppRoot",
        "label": "AppRoot",
        "dir": "app/containers/AppRoot",
        "type": "功能目录",
        "file": "app/containers/AppRoot/index.js",
        "lines": 32,
        "fileCount": 2,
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
            "react",
            "prop-types",
            "react-redux",
            "containers",
            "enzyme"
          ],
          "elements": [
            "Provider",
            "LanguageProvider",
            "AppRoot"
          ],
          "props": [
            "store",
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
              "file": "app/containers/AppRoot/index.js",
              "lines": 32
            },
            {
              "file": "app/containers/AppRoot/tests/index.test.js",
              "lines": 21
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
        "lines": 157,
        "fileCount": 7,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "HtmlDocument",
            "LanguageProvider",
            "default"
          ],
          "imports": [
            "react",
            "prop-types",
            "htmlescape",
            "react-redux",
            "reselect",
            "react-intl",
            "enzyme",
            "fs",
            "child_process",
            "path"
          ],
          "elements": [
            "IntlProvider",
            "HtmlDocument"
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
              "file": "internals/templates/utils/tests/asyncInjectors.test.js",
              "lines": 174
            },
            {
              "file": "internals/scripts/extract-intl.js",
              "lines": 161
            },
            {
              "file": "internals/generators/container/index.js",
              "lines": 157
            },
            {
              "file": "internals/webpack/webpack.base.babel.js",
              "lines": 139
            },
            {
              "file": "internals/scripts/setup.js",
              "lines": 128
            },
            {
              "file": "internals/webpack/webpack.dev.babel.js",
              "lines": 128
            },
            {
              "file": "internals/templates/serverEntry.js",
              "lines": 118
            },
            {
              "file": "internals/scripts/generate-templates-for-linting.js",
              "lines": 105
            },
            {
              "file": "internals/generators/language/index.js",
              "lines": 92
            },
            {
              "file": "internals/templates/utils/asyncInjectors(1).js",
              "lines": 85
            },
            {
              "file": "internals/scripts/render-static-pages.js",
              "lines": 83
            },
            {
              "file": "internals/templates/components/HtmlDocument/index.js",
              "lines": 83
            },
            {
              "file": "internals/generators/route/index.js",
              "lines": 82
            },
            {
              "file": "internals/webpack/webpack.ssr.babel.js",
              "lines": 82
            },
            {
              "file": "internals/generators/component/index.js",
              "lines": 76
            },
            {
              "file": "internals/templates/app.js",
              "lines": 74
            },
            {
              "file": "internals/templates/utils/tests/monitorSagas.test.js",
              "lines": 72
            },
            {
              "file": "internals/webpack/webpack.prod.babel.js",
              "lines": 68
            },
            {
              "file": "internals/generators/container/class.js.hbs",
              "lines": 66
            },
            {
              "file": "internals/generators/container/stateless.js.hbs",
              "lines": 64
            },
            {
              "file": "internals/scripts/clean.js",
              "lines": 64
            },
            {
              "file": "internals/generators/container/index.js.hbs",
              "lines": 63
            },
            {
              "file": "internals/templates/store.js",
              "lines": 59
            },
            {
              "file": "internals/config.js",
              "lines": 57
            },
            {
              "file": "internals/templates/routes.js",
              "lines": 54
            },
            {
              "file": "internals/scripts/dependencies.js",
              "lines": 50
            },
            {
              "file": "internals/templates/reducers.js",
              "lines": 50
            },
            {
              "file": "internals/templates/containers/LanguageProvider/index.js",
              "lines": 46
            },
            {
              "file": "internals/webpack/webpack.dll.babel.js",
              "lines": 38
            },
            {
              "file": "internals/templates/i18n.js",
              "lines": 35
            },
            {
              "file": "internals/generators/component/class.js.hbs",
              "lines": 32
            },
            {
              "file": "internals/templates/containers/AppRoot/index.js",
              "lines": 32
            },
            {
              "file": "internals/templates/containers/App/index.js",
              "lines": 31
            },
            {
              "file": "internals/templates/containers/LanguageProvider/reducer.js",
              "lines": 31
            },
            {
              "file": "internals/templates/global-styles.js",
              "lines": 31
            },
            {
              "file": "internals/generators/component/stateless.js.hbs",
              "lines": 30
            },
            {
              "file": "internals/generators/index.js",
              "lines": 29
            },
            {
              "file": "internals/templates/tests/store.test.js",
              "lines": 27
            },
            {
              "file": "internals/generators/container/selectors.js.hbs",
              "lines": 26
            },
            {
              "file": "internals/scripts/helpers/progress.js",
              "lines": 26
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
            "default",
            "selectLanguage",
            "makeSelectLocale"
          ],
          "imports": [
            "react",
            "enzyme",
            "react-intl",
            "react-redux",
            "react-router",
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
              "lines": 39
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
              "lines": 8
            }
          ]
        }
      },
      {
        "name": "Ul",
        "label": "Ul",
        "dir": "app/components/List/Ul.js",
        "type": "自研组件",
        "file": "app/components/List/Ul.js",
        "lines": 13,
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
        "name": "Item",
        "label": "Item",
        "dir": "app/components/ListItem/Item.js",
        "type": "自研组件",
        "file": "app/components/ListItem/Item.js",
        "lines": 12,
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
        "name": "Circle",
        "label": "Circle",
        "dir": "app/components/LoadingIndicator/Circle.js",
        "type": "自研组件",
        "file": "app/components/LoadingIndicator/Circle.js",
        "lines": 54,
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
            "react",
            "prop-types",
            "styled-components"
          ],
          "elements": [
            "CirclePrimitive"
          ],
          "props": [
            "rotate",
            "delay"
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
          "dirFiles": []
        }
      },
      {
        "name": "NotFoundPage",
        "label": "NotFoundPage",
        "dir": "app/containers/NotFoundPage",
        "type": "功能目录",
        "file": "app/containers/NotFoundPage/tests/index.test.js",
        "lines": 26,
        "fileCount": 3,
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
            "enzyme",
            "react-intl",
            "components"
          ],
          "elements": [
            "NotFound",
            "FormattedMessage"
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
              "file": "app/containers/NotFoundPage/tests/index.test.js",
              "lines": 26
            },
            {
              "file": "app/containers/NotFoundPage/index.js",
              "lines": 22
            },
            {
              "file": "app/containers/NotFoundPage/messages.js",
              "lines": 14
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
        "lines": 108,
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
            "express",
            "ngrok",
            "path",
            "http",
            "chalk",
            "server-destroy",
            "fs",
            "webpack",
            "webpack-dev-middleware",
            "webpack-hot-middleware",
            "http-proxy",
            "isomorphic-fetch",
            "ip"
          ],
          "elements": [],
          "props": [],
          "state": [],
          "apis": [
            "http.get"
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
              "file": "server/devRenderService.js",
              "lines": 124
            },
            {
              "file": "server/retdata.json",
              "lines": 113
            },
            {
              "file": "server/index.js",
              "lines": 108
            },
            {
              "file": "server/common.js",
              "lines": 73
            },
            {
              "file": "server/middlewares/addDevMiddlewares.js",
              "lines": 58
            },
            {
              "file": "server/middlewares/handleSSR.js",
              "lines": 42
            },
            {
              "file": "server/logger.js",
              "lines": 38
            },
            {
              "file": "server/middlewares/frontendMiddleware.js",
              "lines": 21
            },
            {
              "file": "server/middlewares/addProdMiddlewares.js",
              "lines": 19
            },
            {
              "file": "server/port.js",
              "lines": 6
            },
            {
              "file": "server/middlewares/dllPlugin.js",
              "lines": 4
            },
            {
              "file": "server/argv.js",
              "lines": 2
            },
            {
              "file": "server/middlewares/generated.assets.json",
              "lines": 1
            },
            {
              "file": "server/middlewares/generated.serverEntry.js",
              "lines": 0
            }
          ]
        }
      },
      {
        "name": "static-pages.js",
        "label": "static pages",
        "dir": "static-pages.js",
        "type": "单页",
        "file": "static-pages.js",
        "lines": 19,
        "fileCount": 1,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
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
        "name": "Select",
        "label": "Select",
        "dir": "app/components/Toggle/Select.js",
        "type": "自研组件",
        "file": "app/components/Toggle/Select.js",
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
        "global-styles",
        "fontfaceobserver",
        "babel-polyfill",
        "!file-loader?name=[name].[ext]!.",
        "file-loader?name=[name].[ext]!.",
        "sanitize.css",
        "flex.css",
        "fs",
        "child_process",
        "path",
        "immutable",
        "express",
        "ngrok",
        "http",
        "chalk",
        "server-destroy",
        "webpack",
        "webpack-dev-middleware",
        "webpack-hot-middleware",
        "http-proxy",
        "isomorphic-fetch",
        "ip"
      ],
      "elements": [
        "LoadingIndicator",
        "CirclePrimitive",
        "LoginFooter",
        "QRCode",
        "Logistics",
        "OrderDetailList",
        "OrderInformation",
        "Helmet",
        "AppRoot",
        "Router",
        "RouterContext",
        "Provider",
        "LanguageProvider",
        "IntlProvider",
        "ConnectedLanguageProvider"
      ],
      "props": [
        "retData",
        "getHomeInfo",
        "params",
        "location",
        "changeRoute",
        "getCarList",
        "getShopData",
        "getProData",
        "MyFavoritesProd",
        "data",
        "deletebox",
        "HomeInfo",
        "percent",
        "store",
        "messages",
        "locale"
      ],
      "state": [
        "checked",
        "checkedaArr",
        "status"
      ],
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
        "file": "app/components/A/tests/index.test.js",
        "lines": 52
      },
      {
        "file": "app/components/A/index.js",
        "lines": 16
      },
      {
        "file": "app/components/BackToTop/index.js",
        "lines": 56
      },
      {
        "file": "app/components/BackToTop/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/components/Button/tests/index.test.js",
        "lines": 59
      },
      {
        "file": "app/components/Button/index.js",
        "lines": 48
      },
      {
        "file": "app/components/Button/tests/A.test.js",
        "lines": 28
      },
      {
        "file": "app/components/Button/tests/StyledButton.test.js",
        "lines": 28
      },
      {
        "file": "app/components/Button/tests/Wrapper.test.js",
        "lines": 28
      },
      {
        "file": "app/components/Button/buttonStyles.js",
        "lines": 27
      },
      {
        "file": "app/components/Button/Wrapper.js",
        "lines": 10
      },
      {
        "file": "app/components/Button/A.js",
        "lines": 8
      },
      {
        "file": "app/components/Button/StyledButton.js",
        "lines": 8
      },
      {
        "file": "app/components/ChangeStringNumber/index.js",
        "lines": 12
      },
      {
        "file": "app/components/Connnect/index.js",
        "lines": 31
      },
      {
        "file": "app/components/Connnect/connect.scss",
        "lines": 26
      },
      {
        "file": "app/components/Connnect/messages.js",
        "lines": 14
      },
      {
        "file": "app/components/Connnect/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/components/Copyright/index.js",
        "lines": 41
      },
      {
        "file": "app/components/Copyright/copyright.scss",
        "lines": 28
      },
      {
        "file": "app/components/Copyright/messages.js",
        "lines": 14
      },
      {
        "file": "app/components/Copyright/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/components/EmptyPage/index.js",
        "lines": 30
      },
      {
        "file": "app/components/EmptyPage/emptypage.scss",
        "lines": 18
      },
      {
        "file": "app/components/EmptyPage/messages.js",
        "lines": 14
      },
      {
        "file": "app/components/EmptyPage/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/components/EvaluateStar/index.js",
        "lines": 34
      },
      {
        "file": "app/components/EvaluateStar/messages(1).js",
        "lines": 14
      },
      {
        "file": "app/components/EvaluateStar/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/components/EvaluateStar/index.scss",
        "lines": 8
      },
      {
        "file": "app/components/Footer/tests/index.test.js",
        "lines": 35
      },
      {
        "file": "app/components/Footer/index.js",
        "lines": 31
      },
      {
        "file": "app/components/Footer/tests/Wrapper.test.js",
        "lines": 28
      },
      {
        "file": "app/components/Footer/messages.js",
        "lines": 20
      },
      {
        "file": "app/components/Footer/Wrapper.js",
        "lines": 11
      },
      {
        "file": "app/components/H1/tests/index.test.js",
        "lines": 23
      },
      {
        "file": "app/components/H1/index.js",
        "lines": 9
      },
      {
        "file": "app/components/H2/tests/index.test(1).js",
        "lines": 23
      },
      {
        "file": "app/components/H2/index.js",
        "lines": 8
      },
      {
        "file": "app/components/H3/tests/index.test.js",
        "lines": 23
      },
      {
        "file": "app/components/H3/index.js",
        "lines": 10
      },
      {
        "file": "app/components/Header/banner.jpg",
        "lines": 922
      },
      {
        "file": "app/components/Header/index.js",
        "lines": 32
      },
      {
        "file": "app/components/Header/tests/A.test.js",
        "lines": 28
      },
      {
        "file": "app/components/Header/tests/Img.test.js",
        "lines": 27
      },
      {
        "file": "app/components/Header/HeaderLink.js",
        "lines": 26
      },
      {
        "file": "app/components/Header/messages.js",
        "lines": 18
      },
      {
        "file": "app/components/Header/tests/index.test.js",
        "lines": 14
      },
      {
        "file": "app/components/Header/Img.js",
        "lines": 12
      },
      {
        "file": "app/components/Header/A.js",
        "lines": 8
      },
      {
        "file": "app/components/Header/NavBar.js",
        "lines": 6
      },
      {
        "file": "app/components/Header1/index.js",
        "lines": 33
      },
      {
        "file": "app/components/Header1/header.scss",
        "lines": 29
      },
      {
        "file": "app/components/Header1/messages.js",
        "lines": 14
      },
      {
        "file": "app/components/Header1/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/components/HeaderLogin/index.js",
        "lines": 225
      },
      {
        "file": "app/components/HeaderLogin/headerlogin.scss",
        "lines": 202
      },
      {
        "file": "app/components/HeaderLogin/messages.js",
        "lines": 14
      },
      {
        "file": "app/components/HeaderLogin/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/components/HomePageNav/index.js",
        "lines": 52
      }
    ],
    "confidence": 0,
    "aliases": [
      {
        "key": "SVW-WEB::app",
        "name": "app",
        "label": "app",
        "path": "",
        "dir": "",
        "modules": 7
      },
      {
        "key": "SVW-WEB::Changelog.md",
        "name": "源码与文档",
        "label": "源码与文档",
        "path": "",
        "dir": "",
        "modules": 4
      },
      {
        "key": "SVW-WEB::Button",
        "name": "Button",
        "label": "Button",
        "path": "",
        "dir": "",
        "modules": 3
      },
      {
        "key": "SVW-WEB::Header",
        "name": "Header",
        "label": "Header",
        "path": "",
        "dir": "",
        "modules": 3
      },
      {
        "key": "SVW-WEB::ProgressBar",
        "name": "ProgressBar",
        "label": "ProgressBar",
        "path": "",
        "dir": "",
        "modules": 2
      },
      {
        "key": "SVW-WEB::internals/templates/containers/App",
        "name": "internals/templates/containers/App",
        "label": "App",
        "path": "/app",
        "dir": "internals/templates/containers/App",
        "modules": 1
      },
      {
        "key": "SVW-WEB::app/containers/AppRoot",
        "name": "app/containers/AppRoot",
        "label": "AppRoot",
        "path": "/approot",
        "dir": "app/containers/AppRoot",
        "modules": 1
      },
      {
        "key": "SVW-WEB::internals",
        "name": "internals",
        "label": "internals",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "SVW-WEB::app/containers/LanguageProvider",
        "name": "app/containers/LanguageProvider",
        "label": "LanguageProvider",
        "path": "/languageprovider",
        "dir": "app/containers/LanguageProvider",
        "modules": 1
      },
      {
        "key": "SVW-WEB::List",
        "name": "List",
        "label": "List",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "SVW-WEB::ListItem",
        "name": "ListItem",
        "label": "ListItem",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "SVW-WEB::LoadingIndicator",
        "name": "LoadingIndicator",
        "label": "LoadingIndicator",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "SVW-WEB::app/containers/NotFoundPage",
        "name": "app/containers/NotFoundPage",
        "label": "NotFoundPage",
        "path": "/notfoundpage",
        "dir": "app/containers/NotFoundPage",
        "modules": 1
      },
      {
        "key": "SVW-WEB::server",
        "name": "server",
        "label": "server",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "SVW-WEB::static-pages.js",
        "name": "static-pages.js",
        "label": "static-pages.js",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "SVW-WEB::Toggle",
        "name": "Toggle",
        "label": "Toggle",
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
export const SVWWEB_BY_PATTERN = SVWWEB_DOMAINS.reduce((acc, d) => {
  const key = d.patternLabel || '通用页面'
  if (!acc[key]) acc[key] = []
  acc[key].push(d)
  return acc
}, {})

/** 查单个业务域（按 key） */
export function SVWWEB_findDomain(key) {
  return SVWWEB_DOMAINS.find((d) => d.key === key) || null
}

export default {
  project: SVWWEB_PROJECT,
  domains: SVWWEB_DOMAINS,
  byPattern: SVWWEB_BY_PATTERN,
}
