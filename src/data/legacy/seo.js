/**
 * data/legacy/seo.js · SEO 存量功能内容层
 * ===============================================================
 * 脱敏重实现自存量项目 SEO（React / Ant Design / Webpack / Express / Swiper / 二维码）。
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
export const SEO_PROJECT = {
  name: "SEO",
  slug: "seo",
  stack: ["React","Ant Design","Webpack","Express","Swiper","二维码"],
  source: "volks",
  sourceLabel: "Volks 素材库",
  description: "A highly scalable, offline-first foundation with the best DX and a focus on performance and best practices",
  domainCount: 17,
  moduleCount: 92,
}

/** 业务域清单：每个域是一张能筛选、能增删改的表 */
export const SEO_DOMAINS = [
  {
    "key": "SEO::app/containers/AliPayInWeiXin",
    "label": "支付",
    "name": "支付",
    "page": {
      "path": "/payment",
      "rawPath": "/payment/:orderId",
      "name": "PayType",
      "kind": "order",
      "dir": "app/containers/PayType",
      "from": "route",
      "content": {
        "labels": [
          "收银台",
          "网络开小差了，请重试..."
        ],
        "stateKeys": [
          "alipayUrl",
          "alipayResult",
          "alipayResult.res",
          "weixinResult",
          "weixinResult.res",
          "err",
          "res",
          "wxPayOrderStatus",
          "payType",
          "alt",
          "url",
          "type",
          "status"
        ],
        "actions": [
          "DEFAULT_ACTION",
          "LOAD_API_ALIPAY_ACTION",
          "LOAD_API_ALIPAY_DONE_ACTION",
          "LOAD_API_ERROR_ACTION",
          "LOAD_WX_ORDER_STATUS_ACTION",
          "LOAD_WX_ORDER_STATUS_DONE_ACTION",
          "LOAD_API_WEIXIN_ACTION",
          "LOAD_API_WEIXIN_DONE_ACTION"
        ],
        "enums": [],
        "actionFns": [
          "defaultAction",
          "loadApiAlipayAction",
          "loadApiAlipayDoneAction",
          "loadApiWeixinpayAction",
          "loadApiWeixinpayDoneAction",
          "loadApiErrorAction",
          "loadWxOrderStatusAction"
        ],
        "components": [
          {
            "name": "Pay",
            "from": "./../../components/Pay"
          },
          {
            "name": "SubHeader",
            "from": "./../../components/SubHeader"
          },
          {
            "name": "WeiXinPay",
            "from": "./weixinPay"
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
        "name": "AliPayInWeiXin",
        "label": "AliPayInWeiXin",
        "dir": "app/containers/AliPayInWeiXin",
        "type": "功能目录",
        "file": "app/containers/AliPayInWeiXin/index.js",
        "lines": 90,
        "fileCount": 7,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "AliPayInWeiXin",
            "DEFAULT_ACTION",
            "default",
            "selectAliPayInWeiXinDomain"
          ],
          "imports": [
            "react",
            "prop-types",
            "react-redux",
            "react-router-redux",
            "reselect",
            "enzyme",
            "immutable"
          ],
          "elements": [
            "AliPayInWeiXin"
          ],
          "props": [],
          "state": [
            "alipayUrl"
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
              "file": "app/containers/AliPayInWeiXin/aliPayInWeixin.js",
              "lines": 185
            },
            {
              "file": "app/containers/AliPayInWeiXin/index.js",
              "lines": 90
            },
            {
              "file": "app/containers/AliPayInWeiXin/alipayInWeixin.scss",
              "lines": 46
            },
            {
              "file": "app/containers/AliPayInWeiXin/selectors.js",
              "lines": 26
            },
            {
              "file": "app/containers/AliPayInWeiXin/reducer.js",
              "lines": 24
            },
            {
              "file": "app/containers/AliPayInWeiXin/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/AliPayInWeiXin/actions.js",
              "lines": 16
            },
            {
              "file": "app/containers/AliPayInWeiXin/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/AliPayInWeiXin/sagas.js",
              "lines": 12
            },
            {
              "file": "app/containers/AliPayInWeiXin/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/AliPayInWeiXin/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/AliPayInWeiXin/tests/reducer.test.js",
              "lines": 10
            },
            {
              "file": "app/containers/AliPayInWeiXin/constants.js",
              "lines": 8
            }
          ]
        }
      },
      {
        "name": "PayType",
        "label": "PayType",
        "dir": "app/containers/PayType",
        "type": "功能目录",
        "file": "app/containers/PayType/index.js",
        "lines": 180,
        "fileCount": 7,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "PayType",
            "DEFAULT_ACTION",
            "LOAD_API_ALIPAY_ACTION",
            "LOAD_API_ALIPAY_DONE_ACTION",
            "LOAD_API_ERROR_ACTION",
            "LOAD_WX_ORDER_STATUS_ACTION",
            "LOAD_WX_ORDER_STATUS_DONE_ACTION",
            "LOAD_API_WEIXIN_ACTION",
            "LOAD_API_WEIXIN_DONE_ACTION",
            "defaultSaga",
            "AlipaySaga",
            "WxpaySaga",
            "WeixinSubmit",
            "AlipaySubmit",
            "WXQueryOrderSaga",
            "queryOrder",
            "defaultAction",
            "loadApiAlipayAction",
            "loadApiAlipayDoneAction",
            "loadApiWeixinpayAction",
            "loadApiWeixinpayDoneAction",
            "loadApiErrorAction",
            "loadWxOrderStatusAction",
            "default"
          ],
          "imports": [
            "react",
            "prop-types",
            "react-redux",
            "reselect",
            "react-router",
            "react-router-redux",
            "config",
            "enzyme",
            "redux-saga",
            "antd-mobile",
            "immutable"
          ],
          "elements": [
            "PayType"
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
              "file": "app/containers/PayType/index.js",
              "lines": 180
            },
            {
              "file": "app/containers/PayType/sagas.js",
              "lines": 91
            },
            {
              "file": "app/containers/PayType/actions.js",
              "lines": 70
            },
            {
              "file": "app/containers/PayType/weixinPay.js",
              "lines": 67
            },
            {
              "file": "app/containers/PayType/reducer.js",
              "lines": 56
            },
            {
              "file": "app/containers/PayType/selectors.js",
              "lines": 43
            },
            {
              "file": "app/containers/PayType/payType.scss",
              "lines": 40
            },
            {
              "file": "app/containers/PayType/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/PayType/constants.js",
              "lines": 18
            },
            {
              "file": "app/containers/PayType/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/PayType/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/PayType/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/PayType/tests/reducer.test.js",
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
        "loadApiErrorAction",
        "loadWxOrderStatusAction"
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
        "file": "app/containers/AliPayInWeiXin/aliPayInWeixin.js",
        "lines": 185
      },
      {
        "file": "app/containers/AliPayInWeiXin/index.js",
        "lines": 90
      },
      {
        "file": "app/containers/AliPayInWeiXin/alipayInWeixin.scss",
        "lines": 46
      },
      {
        "file": "app/containers/AliPayInWeiXin/selectors.js",
        "lines": 26
      },
      {
        "file": "app/containers/AliPayInWeiXin/reducer.js",
        "lines": 24
      },
      {
        "file": "app/containers/AliPayInWeiXin/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/AliPayInWeiXin/actions.js",
        "lines": 16
      },
      {
        "file": "app/containers/AliPayInWeiXin/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/AliPayInWeiXin/sagas.js",
        "lines": 12
      },
      {
        "file": "app/containers/AliPayInWeiXin/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/AliPayInWeiXin/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/AliPayInWeiXin/tests/reducer.test.js",
        "lines": 10
      },
      {
        "file": "app/containers/AliPayInWeiXin/constants.js",
        "lines": 8
      },
      {
        "file": "app/containers/PayType/index.js",
        "lines": 180
      },
      {
        "file": "app/containers/PayType/sagas.js",
        "lines": 91
      },
      {
        "file": "app/containers/PayType/actions.js",
        "lines": 70
      },
      {
        "file": "app/containers/PayType/weixinPay.js",
        "lines": 67
      },
      {
        "file": "app/containers/PayType/reducer.js",
        "lines": 56
      },
      {
        "file": "app/containers/PayType/selectors.js",
        "lines": 43
      },
      {
        "file": "app/containers/PayType/payType.scss",
        "lines": 40
      },
      {
        "file": "app/containers/PayType/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/PayType/constants.js",
        "lines": 18
      },
      {
        "file": "app/containers/PayType/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/PayType/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/PayType/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/PayType/tests/reducer.test.js",
        "lines": 10
      }
    ],
    "confidence": 0,
    "aliases": [
      {
        "key": "SEO::app/containers/PayType",
        "name": "app/containers/PayType",
        "label": "PayType",
        "path": "/payment",
        "dir": "app/containers/PayType",
        "modules": 1
      }
    ],
    "family": "pay",
    "familyLabel": "支付"
  },
  {
    "key": "SEO::app/containers/Article",
    "label": "资讯内容",
    "name": "资讯内容",
    "page": {
      "path": "/article",
      "rawPath": "/article",
      "name": "Article",
      "kind": "other",
      "dir": "app/containers/Article",
      "from": "route",
      "content": {
        "labels": [],
        "stateKeys": [
          "dataTotal",
          "newsData",
          "curNewsIndex",
          "contentData"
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
            "name": "Tab",
            "from": "../../components/Tab"
          },
          {
            "name": "ArticleHeader",
            "from": "../../components/ArticleHeader"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "Article",
        "label": "Article",
        "dir": "app/containers/Article",
        "type": "功能目录",
        "file": "app/containers/Article/index.js",
        "lines": 127,
        "fileCount": 7,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Article",
            "DEFAULT_ACTION",
            "defaultAction",
            "default",
            "selectArticleDomain"
          ],
          "imports": [
            "react",
            "prop-types",
            "react-redux",
            "react-router-redux",
            "reselect",
            "antd-mobile",
            "config",
            "enzyme",
            "immutable"
          ],
          "elements": [
            "Article"
          ],
          "props": [],
          "state": [
            "dataTotal",
            "newsData",
            "curNewsIndex"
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
              "file": "app/containers/Article/index.js",
              "lines": 127
            },
            {
              "file": "app/containers/Article/article.scss",
              "lines": 80
            },
            {
              "file": "app/containers/Article/selectors.js",
              "lines": 26
            },
            {
              "file": "app/containers/Article/reducer.js",
              "lines": 24
            },
            {
              "file": "app/containers/Article/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/Article/actions.js",
              "lines": 16
            },
            {
              "file": "app/containers/Article/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/Article/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/Article/sagas.js",
              "lines": 12
            },
            {
              "file": "app/containers/Article/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Article/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Article/tests/reducer.test.js",
              "lines": 10
            },
            {
              "file": "app/containers/Article/constants.js",
              "lines": 8
            }
          ]
        }
      },
      {
        "name": "ArticleContainer",
        "label": "ArticleContainer",
        "dir": "app/containers/ArticleContainer",
        "type": "功能目录",
        "file": "app/containers/ArticleContainer/index.js",
        "lines": 72,
        "fileCount": 7,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "ArticleContainer",
            "DEFAULT_ACTION",
            "defaultAction",
            "default",
            "selectArticleContainerDomain"
          ],
          "imports": [
            "react",
            "prop-types",
            "react-redux",
            "reselect",
            "config",
            "enzyme",
            "immutable"
          ],
          "elements": [
            "ArticleHeader",
            "ArticleContainer"
          ],
          "props": [
            "params"
          ],
          "state": [
            "contentData"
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
              "file": "app/containers/ArticleContainer/index.js",
              "lines": 72
            },
            {
              "file": "app/containers/ArticleContainer/selectors.js",
              "lines": 26
            },
            {
              "file": "app/containers/ArticleContainer/reducer.js",
              "lines": 24
            },
            {
              "file": "app/containers/ArticleContainer/articleContainer.scss",
              "lines": 21
            },
            {
              "file": "app/containers/ArticleContainer/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/ArticleContainer/actions.js",
              "lines": 16
            },
            {
              "file": "app/containers/ArticleContainer/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/ArticleContainer/sagas.js",
              "lines": 12
            },
            {
              "file": "app/containers/ArticleContainer/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/ArticleContainer/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/ArticleContainer/tests/reducer.test.js",
              "lines": 10
            },
            {
              "file": "app/containers/ArticleContainer/constants.js",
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
        "file": "app/containers/Article/index.js",
        "lines": 127
      },
      {
        "file": "app/containers/Article/article.scss",
        "lines": 80
      },
      {
        "file": "app/containers/Article/selectors.js",
        "lines": 26
      },
      {
        "file": "app/containers/Article/reducer.js",
        "lines": 24
      },
      {
        "file": "app/containers/Article/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/Article/actions.js",
        "lines": 16
      },
      {
        "file": "app/containers/Article/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/Article/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/Article/sagas.js",
        "lines": 12
      },
      {
        "file": "app/containers/Article/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Article/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Article/tests/reducer.test.js",
        "lines": 10
      },
      {
        "file": "app/containers/Article/constants.js",
        "lines": 8
      },
      {
        "file": "app/containers/ArticleContainer/index.js",
        "lines": 72
      },
      {
        "file": "app/containers/ArticleContainer/selectors.js",
        "lines": 26
      },
      {
        "file": "app/containers/ArticleContainer/reducer.js",
        "lines": 24
      },
      {
        "file": "app/containers/ArticleContainer/articleContainer.scss",
        "lines": 21
      },
      {
        "file": "app/containers/ArticleContainer/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/ArticleContainer/actions.js",
        "lines": 16
      },
      {
        "file": "app/containers/ArticleContainer/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/ArticleContainer/sagas.js",
        "lines": 12
      },
      {
        "file": "app/containers/ArticleContainer/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/ArticleContainer/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/ArticleContainer/tests/reducer.test.js",
        "lines": 10
      },
      {
        "file": "app/containers/ArticleContainer/constants.js",
        "lines": 8
      }
    ],
    "confidence": 0,
    "aliases": [
      {
        "key": "SEO::app/containers/ArticleContainer",
        "name": "app/containers/ArticleContainer",
        "label": "ArticleContainer",
        "path": "/articleContainer",
        "dir": "app/containers/ArticleContainer",
        "modules": 1
      }
    ],
    "family": "news",
    "familyLabel": "资讯内容"
  },
  {
    "key": "SEO::app/containers/CouponCenter",
    "label": "CouponCenter",
    "name": "app/containers/CouponCenter",
    "page": {
      "path": "/couponcenter",
      "rawPath": "/couponcenter",
      "name": "CouponCenter",
      "kind": "account",
      "dir": "app/containers/CouponCenter",
      "from": "route",
      "content": {
        "labels": [
          "领卷中心"
        ],
        "stateKeys": [
          "index"
        ],
        "actions": [
          "DEFAULT_ACTION",
          "COIL_ACTION",
          "DCOUPON_ACTION"
        ],
        "enums": [],
        "actionFns": [
          "coilAction",
          "dcouponAction",
          "defaultAction"
        ],
        "components": [
          {
            "name": "SubHeader",
            "from": "../../components/SubHeader"
          },
          {
            "name": "CouponCenterBody",
            "from": "./CouponCenterBody"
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
        "name": "CouponCenter",
        "label": "CouponCenter",
        "dir": "app/containers/CouponCenter",
        "type": "功能目录",
        "file": "app/containers/CouponCenter/index.js",
        "lines": 97,
        "fileCount": 7,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "CouponCenter",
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
            "reselect",
            "antd-mobile",
            "styled-components",
            "enzyme",
            "react-intl",
            "redux-saga",
            "react-router-redux",
            "config"
          ],
          "elements": [
            "MyScroll",
            "EmptyPage",
            "LoadingIndicator",
            "CouponCenterBody",
            "CouponCenter"
          ],
          "props": [
            "coilAction",
            "ClickCoupon",
            "getMoreData",
            "data",
            "pageSize"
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
              "file": "app/containers/CouponCenter/index.js",
              "lines": 97
            },
            {
              "file": "app/containers/CouponCenter/CouponCenterBody/index.js",
              "lines": 95
            },
            {
              "file": "app/containers/CouponCenter/CouponCenterBody/index.scss",
              "lines": 70
            },
            {
              "file": "app/containers/CouponCenter/CouponCenterBody/messages.js",
              "lines": 54
            },
            {
              "file": "app/containers/CouponCenter/sagas.js",
              "lines": 42
            },
            {
              "file": "app/containers/CouponCenter/reducer.js",
              "lines": 31
            },
            {
              "file": "app/containers/CouponCenter/selectors.js",
              "lines": 30
            },
            {
              "file": "app/containers/CouponCenter/actions.js",
              "lines": 29
            },
            {
              "file": "app/containers/CouponCenter/messages.js",
              "lines": 22
            },
            {
              "file": "app/containers/CouponCenter/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/CouponCenter/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/CouponCenter/CouponCenterBody/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/CouponCenter/constants.js",
              "lines": 11
            },
            {
              "file": "app/containers/CouponCenter/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/CouponCenter/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/CouponCenter/tests/reducer.test.js",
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
        "file": "app/containers/CouponCenter/index.js",
        "lines": 97
      },
      {
        "file": "app/containers/CouponCenter/CouponCenterBody/index.js",
        "lines": 95
      },
      {
        "file": "app/containers/CouponCenter/CouponCenterBody/index.scss",
        "lines": 70
      },
      {
        "file": "app/containers/CouponCenter/CouponCenterBody/messages.js",
        "lines": 54
      },
      {
        "file": "app/containers/CouponCenter/sagas.js",
        "lines": 42
      },
      {
        "file": "app/containers/CouponCenter/reducer.js",
        "lines": 31
      },
      {
        "file": "app/containers/CouponCenter/selectors.js",
        "lines": 30
      },
      {
        "file": "app/containers/CouponCenter/actions.js",
        "lines": 29
      },
      {
        "file": "app/containers/CouponCenter/messages.js",
        "lines": 22
      },
      {
        "file": "app/containers/CouponCenter/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/CouponCenter/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/CouponCenter/CouponCenterBody/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/CouponCenter/constants.js",
        "lines": 11
      },
      {
        "file": "app/containers/CouponCenter/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/CouponCenter/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/CouponCenter/tests/reducer.test.js",
        "lines": 10
      }
    ],
    "confidence": 0,
    "aliases": []
  },
  {
    "key": "SEO::app/containers/DealerIntroduction",
    "label": "经销商",
    "name": "经销商",
    "page": {
      "path": "/mapDistributor",
      "rawPath": "/mapDistributor",
      "name": "MapDistributor",
      "kind": "form",
      "dir": "app/containers/MapDistributor",
      "from": "route",
      "content": {
        "labels": [
          "经销商介绍",
          "经销商列表为空",
          "选择经销商",
          "电话",
          "导航",
          "高德地图",
          "百度地图",
          "取消",
          "请选择地图",
          "经销商位置"
        ],
        "stateKeys": [
          "postID",
          "postID.res",
          "delID",
          "delID.res",
          "res",
          "data",
          "lng",
          "lat",
          "onCompleteData",
          "pickerValue",
          "pathName",
          "cityNum",
          "curPageNO",
          "pageSize"
        ],
        "actions": [
          "DEFAULT_ACTION",
          "DEALERINT_ACTION",
          "RESULTDEALERINT_ACTION",
          "POST_SHOPID_ACTION",
          "POST_DELSHOPID_ACTION",
          "POST_DELSHOPID_DONE_ACTION",
          "CLEARSTORE_ACTION",
          "DISTRIBUTORLIST_ACTION",
          "RESULTDISTRIBUTORLIST_ACTION"
        ],
        "enums": [],
        "actionFns": [
          "defaultAction",
          "pushCitiesShopIdAction",
          "delCitiesShopIdAction",
          "deldefaultAction",
          "dealerIntAction",
          "resultDealerIntAction",
          "clearStoreAction",
          "distributorList",
          "reaultDistributorList",
          "clearStoreData"
        ],
        "components": [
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
          },
          {
            "name": "PageTitle",
            "from": "../../components/PageTitle"
          },
          {
            "name": "DistributorTop",
            "from": "../../components/DistributorTop"
          },
          {
            "name": "DistributorList",
            "from": "../../components/DistributorList"
          },
          {
            "name": "Header",
            "from": "../../components/Header"
          },
          {
            "name": "Footer",
            "from": "../../components/Footer"
          },
          {
            "name": "EmptyPage",
            "from": "../../components/EmptyPage"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "DealerIntroduction",
        "label": "DealerIntroduction",
        "dir": "app/containers/DealerIntroduction",
        "type": "功能目录",
        "file": "app/containers/DealerIntroduction/DealerIntList/index.js",
        "lines": 114,
        "fileCount": 7,
        "empty": "",
        "pattern": "detail",
        "patternLabel": "详情页",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "DealerIntroduction",
            "DEFAULT_ACTION",
            "DEALERINT_ACTION",
            "RESULTDEALERINT_ACTION",
            "POST_SHOPID_ACTION",
            "POST_DELSHOPID_ACTION",
            "POST_DELSHOPID_DONE_ACTION",
            "CLEARSTORE_ACTION",
            "defaultSaga",
            "getDelerIntData",
            "delShop",
            "delIdSaga",
            "postShop",
            "ShopIdSaga",
            "defaultAction",
            "pushCitiesShopIdAction",
            "delCitiesShopIdAction",
            "deldefaultAction",
            "dealerIntAction",
            "resultDealerIntAction",
            "clearStoreAction",
            "default"
          ],
          "imports": [
            "react",
            "react-redux",
            "reselect",
            "config",
            "antd-mobile",
            "styled-components",
            "prop-types",
            "react-router-redux",
            "enzyme",
            "redux-saga"
          ],
          "elements": [
            "PageTitle",
            "SubHeader",
            "DealerIntList",
            "DealerIntroduction"
          ],
          "props": [
            "postcollection",
            "DataDealerInt",
            "delshopcollection",
            "changeRoute",
            "dealerIntData",
            "clearStore",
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
              "file": "app/containers/DealerIntroduction/DealerIntList/index.js",
              "lines": 114
            },
            {
              "file": "app/containers/DealerIntroduction/sagas.js",
              "lines": 105
            },
            {
              "file": "app/containers/DealerIntroduction/index.js",
              "lines": 96
            },
            {
              "file": "app/containers/DealerIntroduction/actions.js",
              "lines": 65
            },
            {
              "file": "app/containers/DealerIntroduction/selectors.js",
              "lines": 40
            },
            {
              "file": "app/containers/DealerIntroduction/DealerIntList/messages.js",
              "lines": 39
            },
            {
              "file": "app/containers/DealerIntroduction/reducer.js",
              "lines": 33
            },
            {
              "file": "app/containers/DealerIntroduction/DealerIntList/dealerIntList.scss",
              "lines": 28
            },
            {
              "file": "app/containers/DealerIntroduction/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/DealerIntroduction/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/DealerIntroduction/messages.js",
              "lines": 15
            },
            {
              "file": "app/containers/DealerIntroduction/constants.js",
              "lines": 13
            },
            {
              "file": "app/containers/DealerIntroduction/DealerIntList/tests/index.test.js",
              "lines": 11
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
      },
      {
        "name": "Distributor",
        "label": "Distributor",
        "dir": "app/containers/Distributor",
        "type": "功能目录",
        "file": "app/containers/Distributor/index.js",
        "lines": 237,
        "fileCount": 7,
        "empty": "",
        "pattern": "detail",
        "patternLabel": "详情页",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Distributor",
            "DEFAULT_ACTION",
            "DISTRIBUTORLIST_ACTION",
            "RESULTDISTRIBUTORLIST_ACTION",
            "CLEARSTORE_ACTION",
            "default"
          ],
          "imports": [
            "react",
            "prop-types",
            "react-redux",
            "react-router-redux",
            "reselect",
            "react-router",
            "components",
            "config",
            "antd-mobile",
            "antd-mobile-demo-data",
            "enzyme"
          ],
          "elements": [
            "MyScroll",
            "DistributorList",
            "DistributorTop",
            "Distributor"
          ],
          "props": [
            "params",
            "onClick",
            "childre",
            "extra",
            "pickerValue",
            "changeRouter",
            "getMoreData",
            "flag",
            "distList",
            "pageSize"
          ],
          "state": [
            "district",
            "pickerValue",
            "arr"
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
              "file": "app/containers/Distributor/index.js",
              "lines": 237
            },
            {
              "file": "app/containers/Distributor/DistributorTop/index.js",
              "lines": 172
            },
            {
              "file": "app/containers/Distributor/DistributorList/index.js",
              "lines": 98
            },
            {
              "file": "app/containers/Distributor/Distributor.scss",
              "lines": 77
            },
            {
              "file": "app/containers/Distributor/DistributorList/messages.js",
              "lines": 50
            },
            {
              "file": "app/containers/Distributor/actions.js",
              "lines": 48
            },
            {
              "file": "app/containers/Distributor/sagas.js",
              "lines": 42
            },
            {
              "file": "app/containers/Distributor/selectors.js",
              "lines": 32
            },
            {
              "file": "app/containers/Distributor/reducer.js",
              "lines": 30
            },
            {
              "file": "app/containers/Distributor/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/Distributor/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/Distributor/messages.js",
              "lines": 15
            },
            {
              "file": "app/containers/Distributor/DistributorList/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Distributor/DistributorTop/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Distributor/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Distributor/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Distributor/constants.js",
              "lines": 10
            },
            {
              "file": "app/containers/Distributor/tests/reducer.test.js",
              "lines": 10
            }
          ]
        }
      },
      {
        "name": "MapDistributor",
        "label": "地图",
        "dir": "app/containers/MapDistributor",
        "type": "功能目录",
        "file": "app/containers/MapDistributor/index.js",
        "lines": 156,
        "fileCount": 7,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "MapDistributor",
            "DEFAULT_ACTION",
            "default",
            "selectMapDistributorDomain"
          ],
          "imports": [
            "react",
            "prop-types",
            "react-redux",
            "reselect",
            "antd-mobile",
            "config",
            "enzyme",
            "react-intl",
            "immutable"
          ],
          "elements": [
            "MapDistributor"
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
              "file": "app/containers/MapDistributor/index.js",
              "lines": 156
            },
            {
              "file": "app/containers/MapDistributor/mapDistributor.scss",
              "lines": 119
            },
            {
              "file": "app/containers/MapDistributor/messages.js",
              "lines": 34
            },
            {
              "file": "app/containers/MapDistributor/selectors.js",
              "lines": 26
            },
            {
              "file": "app/containers/MapDistributor/reducer.js",
              "lines": 24
            },
            {
              "file": "app/containers/MapDistributor/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/MapDistributor/actions.js",
              "lines": 16
            },
            {
              "file": "app/containers/MapDistributor/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/MapDistributor/sagas.js",
              "lines": 12
            },
            {
              "file": "app/containers/MapDistributor/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/MapDistributor/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/MapDistributor/tests/reducer.test.js",
              "lines": 10
            },
            {
              "file": "app/containers/MapDistributor/constants.js",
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
        "RESULTDISTRIBUTORLIST_ACTION",
        "MapDistributor",
        "selectMapDistributorDomain"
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
        "file": "app/containers/DealerIntroduction/DealerIntList/index.js",
        "lines": 114
      },
      {
        "file": "app/containers/DealerIntroduction/sagas.js",
        "lines": 105
      },
      {
        "file": "app/containers/DealerIntroduction/index.js",
        "lines": 96
      },
      {
        "file": "app/containers/DealerIntroduction/actions.js",
        "lines": 65
      },
      {
        "file": "app/containers/DealerIntroduction/selectors.js",
        "lines": 40
      },
      {
        "file": "app/containers/DealerIntroduction/DealerIntList/messages.js",
        "lines": 39
      },
      {
        "file": "app/containers/DealerIntroduction/reducer.js",
        "lines": 33
      },
      {
        "file": "app/containers/DealerIntroduction/DealerIntList/dealerIntList.scss",
        "lines": 28
      },
      {
        "file": "app/containers/DealerIntroduction/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/DealerIntroduction/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/DealerIntroduction/messages.js",
        "lines": 15
      },
      {
        "file": "app/containers/DealerIntroduction/constants.js",
        "lines": 13
      },
      {
        "file": "app/containers/DealerIntroduction/DealerIntList/tests/index.test.js",
        "lines": 11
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
      },
      {
        "file": "app/containers/Distributor/index.js",
        "lines": 237
      },
      {
        "file": "app/containers/Distributor/DistributorTop/index.js",
        "lines": 172
      },
      {
        "file": "app/containers/Distributor/DistributorList/index.js",
        "lines": 98
      },
      {
        "file": "app/containers/Distributor/Distributor.scss",
        "lines": 77
      },
      {
        "file": "app/containers/Distributor/DistributorList/messages.js",
        "lines": 50
      },
      {
        "file": "app/containers/Distributor/actions.js",
        "lines": 48
      },
      {
        "file": "app/containers/Distributor/sagas.js",
        "lines": 42
      },
      {
        "file": "app/containers/Distributor/selectors.js",
        "lines": 32
      },
      {
        "file": "app/containers/Distributor/reducer.js",
        "lines": 30
      },
      {
        "file": "app/containers/Distributor/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/Distributor/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/Distributor/messages.js",
        "lines": 15
      },
      {
        "file": "app/containers/Distributor/DistributorList/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Distributor/DistributorTop/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Distributor/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Distributor/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Distributor/constants.js",
        "lines": 10
      },
      {
        "file": "app/containers/Distributor/tests/reducer.test.js",
        "lines": 10
      },
      {
        "file": "app/containers/MapDistributor/index.js",
        "lines": 156
      },
      {
        "file": "app/containers/MapDistributor/mapDistributor.scss",
        "lines": 119
      },
      {
        "file": "app/containers/MapDistributor/messages.js",
        "lines": 34
      },
      {
        "file": "app/containers/MapDistributor/selectors.js",
        "lines": 26
      },
      {
        "file": "app/containers/MapDistributor/reducer.js",
        "lines": 24
      },
      {
        "file": "app/containers/MapDistributor/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/MapDistributor/actions.js",
        "lines": 16
      },
      {
        "file": "app/containers/MapDistributor/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/MapDistributor/sagas.js",
        "lines": 12
      },
      {
        "file": "app/containers/MapDistributor/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/MapDistributor/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/MapDistributor/tests/reducer.test.js",
        "lines": 10
      },
      {
        "file": "app/containers/MapDistributor/constants.js",
        "lines": 8
      }
    ],
    "confidence": 0,
    "aliases": [
      {
        "key": "SEO::app/containers/Distributor",
        "name": "app/containers/Distributor",
        "label": "Distributor",
        "path": "/dealer",
        "dir": "app/containers/Distributor",
        "modules": 1
      },
      {
        "key": "SEO::app/containers/MapDistributor",
        "name": "app/containers/MapDistributor",
        "label": "MapDistributor",
        "path": "/mapDistributor",
        "dir": "app/containers/MapDistributor",
        "modules": 1
      }
    ],
    "family": "dealer",
    "familyLabel": "经销商"
  },
  {
    "key": "SEO::app/containers/GoodsLists",
    "label": "商品",
    "name": "商品",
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
          "goodslistResult",
          "goodslistResult.res",
          "res",
          "err",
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
          "prodData",
          "prolistResult",
          "prolistResult.res",
          "newproResult",
          "newproResult.res",
          "proid",
          "proid.res",
          "pageSize",
          "curPageNO",
          "SearchResult"
        ],
        "actions": [
          "DEFAULT_ACTION",
          "LOAD_GOODS_LIST_ACTION",
          "LOAD_GOODS_ERROR_ACTION",
          "ERROR_ACTION",
          "PRODUCT_VIEW_ACTION",
          "PRODUCT_VIEW_DONE_ACTION",
          "LOAD_PRO_LIST_ACTION",
          "LOAD_PRO_ERROR_ACTION",
          "PUSH_ACTION",
          "UP_ACTION",
          "SORT_ACTION",
          "RESET_PRO_LIST_ACTION",
          "SEARCH_ACTION",
          "SEARCH_DONE_ACTION",
          "CLEARSTORE_ACTION"
        ],
        "enums": [
          "LOAD_GOODS_LIST_ACTION_DONE",
          "LOAD_PRO_LIST_ACTION_DONE"
        ],
        "actionFns": [
          "defaultAction",
          "loadGoodsListAction",
          "loadGoodsListDoneAction",
          "loadGoodsErrorAction",
          "errorAction",
          "productViewAction",
          "productViewDoneAction",
          "ResetAction",
          "SortAction",
          "upProListAction",
          "pushProListAction",
          "loadProListAction",
          "loadProListDoneAction",
          "loadProErrorAction",
          "pushProListSearchAction",
          "searchAction",
          "searchDoneAction",
          "clearStoreAction"
        ],
        "components": [
          {
            "name": "PageTitle",
            "from": "../../components/PageTitle"
          },
          {
            "name": "LoadingIndicator",
            "from": "../../components/LoadingIndicator"
          },
          {
            "name": "Header",
            "from": "../../components/Header"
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
            "name": "ssr",
            "from": "../../config/ssr"
          },
          {
            "name": "ProductListSearch",
            "from": "../../components/ProductListSearch"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "GoodsLists",
        "label": "列表页",
        "dir": "app/containers/GoodsLists",
        "type": "功能目录",
        "file": "app/containers/GoodsLists/index.js",
        "lines": 92,
        "fileCount": 7,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "GoodsLists",
            "DEFAULT_ACTION",
            "LOAD_GOODS_LIST_ACTION",
            "LOAD_GOODS_LIST_ACTION_DONE",
            "LOAD_GOODS_ERROR_ACTION",
            "GoodsListSaga",
            "defaultSaga",
            "getDataJson",
            "defaultAction",
            "loadGoodsListAction",
            "loadGoodsListDoneAction",
            "loadGoodsErrorAction",
            "default",
            "selectGoodsListsDomain",
            "makeSelectGoodsListsResult"
          ],
          "imports": [
            "react",
            "prop-types",
            "react-redux",
            "react-helmet",
            "reselect",
            "components",
            "enzyme",
            "redux-saga",
            "antd-mobile",
            "react-router-redux",
            "immutable"
          ],
          "elements": [
            "GooodsList",
            "LoadingIndicator",
            "PageTitle",
            "Header",
            "Footer",
            "GoodsLists"
          ],
          "props": [
            "ResetAction",
            "GoodsLists",
            "getGoodsList",
            "CarListResult"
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
              "file": "app/containers/GoodsLists/index.js",
              "lines": 92
            },
            {
              "file": "app/containers/GoodsLists/sagas.js",
              "lines": 51
            },
            {
              "file": "app/containers/GoodsLists/reducer.js",
              "lines": 36
            },
            {
              "file": "app/containers/GoodsLists/actions.js",
              "lines": 32
            },
            {
              "file": "app/containers/GoodsLists/selectors.js",
              "lines": 30
            },
            {
              "file": "app/containers/GoodsLists/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/GoodsLists/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/GoodsLists/messages.js",
              "lines": 14
            },
            {
              "file": "app/containers/GoodsLists/constants.js",
              "lines": 11
            },
            {
              "file": "app/containers/GoodsLists/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/GoodsLists/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/GoodsLists/tests/reducer.test.js",
              "lines": 10
            }
          ]
        }
      },
      {
        "name": "GoodsList",
        "label": "列表页",
        "dir": "app/components/GoodsList",
        "type": "功能目录",
        "file": "app/components/GoodsList/index.js",
        "lines": 157,
        "fileCount": 2,
        "empty": "",
        "pattern": "detail",
        "patternLabel": "详情页",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "react",
            "react-dom",
            "react-web-tabs",
            "styled-components",
            "react-router-redux",
            "react-redux",
            "enzyme"
          ],
          "elements": [
            "GoodsList"
          ],
          "props": [
            "changeRoute"
          ],
          "state": [
            "name",
            "test"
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
              "file": "app/components/GoodsList/index.js",
              "lines": 157
            },
            {
              "file": "app/components/GoodsList/goods.scss",
              "lines": 46
            },
            {
              "file": "app/components/GoodsList/goods.css",
              "lines": 44
            },
            {
              "file": "app/components/GoodsList/tests/index.test.js",
              "lines": 11
            }
          ]
        }
      },
      {
        "name": "ProductLists",
        "label": "列表页",
        "dir": "app/containers/ProductLists",
        "type": "功能目录",
        "file": "app/containers/ProductLists/index.js",
        "lines": 100,
        "fileCount": 7,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "ProductLists",
            "DEFAULT_ACTION",
            "LOAD_PRO_LIST_ACTION",
            "LOAD_PRO_LIST_ACTION_DONE",
            "LOAD_PRO_ERROR_ACTION",
            "PUSH_ACTION",
            "UP_ACTION",
            "SORT_ACTION",
            "RESET_PRO_LIST_ACTION",
            "defaultSaga",
            "ProListSaga",
            "SortSaga",
            "sortList",
            "fetchProList",
            "getDataJson1",
            "ResetAction",
            "defaultAction",
            "SortAction",
            "upProListAction",
            "pushProListAction",
            "loadProListAction",
            "loadProListDoneAction",
            "loadProErrorAction",
            "default"
          ],
          "imports": [
            "react",
            "prop-types",
            "react-redux",
            "react-helmet",
            "antd-mobile",
            "reselect",
            "config",
            "enzyme",
            "redux-saga",
            "react-router-redux",
            "immutable"
          ],
          "elements": [
            "ProductLists"
          ],
          "props": [
            "params",
            "pushId"
          ],
          "state": [
            "pageSize",
            "curPageNO"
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
              "file": "app/containers/ProductLists/index.js",
              "lines": 100
            },
            {
              "file": "app/containers/ProductLists/sagas.js",
              "lines": 89
            },
            {
              "file": "app/containers/ProductLists/actions.js",
              "lines": 61
            },
            {
              "file": "app/containers/ProductLists/reducer.js",
              "lines": 46
            },
            {
              "file": "app/containers/ProductLists/selectors.js",
              "lines": 37
            },
            {
              "file": "app/containers/ProductLists/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/ProductLists/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/ProductLists/constants.js",
              "lines": 14
            },
            {
              "file": "app/containers/ProductLists/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/ProductLists/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/ProductLists/tests/reducer.test.js",
              "lines": 10
            }
          ]
        }
      },
      {
        "name": "ProductList",
        "label": "列表页",
        "dir": "app/components/ProductList",
        "type": "功能目录",
        "file": "app/components/ProductList/index.js",
        "lines": 274,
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
            "react-router-redux",
            "react-redux",
            "config",
            "antd-mobile",
            "enzyme",
            "react-intl"
          ],
          "elements": [
            "ProductList"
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
              "file": "app/components/ProductList/index.js",
              "lines": 274
            },
            {
              "file": "app/components/ProductList/productlist.scss",
              "lines": 119
            },
            {
              "file": "app/components/ProductList/product.css",
              "lines": 90
            },
            {
              "file": "app/components/ProductList/messages.js",
              "lines": 40
            },
            {
              "file": "app/components/ProductList/img/Fill 19@2x.png",
              "lines": 11
            },
            {
              "file": "app/components/ProductList/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/components/ProductList/img/Fill 19@3x.png",
              "lines": 7
            },
            {
              "file": "app/components/ProductList/img/fill19@3x.png",
              "lines": 7
            },
            {
              "file": "app/components/ProductList/img/Fill 19.png",
              "lines": 5
            },
            {
              "file": "app/components/ProductList/img/fill19@2x.png",
              "lines": 4
            }
          ]
        }
      },
      {
        "name": "ProductDetail",
        "label": "详情页",
        "dir": "app/containers/ProductDetail",
        "type": "功能目录",
        "file": "app/containers/ProductDetail/index.js",
        "lines": 614,
        "fileCount": 7,
        "empty": "",
        "pattern": "detail",
        "patternLabel": "详情页",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "ProductDetail",
            "DEFAULT_ACTION",
            "ERROR_ACTION",
            "PRODUCT_VIEW_ACTION",
            "PRODUCT_VIEW_DONE_ACTION",
            "defaultAction",
            "errorAction",
            "productViewAction",
            "productViewDoneAction",
            "default"
          ],
          "imports": [
            "react",
            "prop-types",
            "react-redux",
            "react-router-redux",
            "reselect",
            "antd-mobile",
            "config",
            "swiper",
            "enzyme",
            "react-intl"
          ],
          "elements": [
            "ProductDetailSwiper",
            "ProductDetail"
          ],
          "props": [
            "swiperList"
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
              "file": "app/containers/ProductDetail/index.js",
              "lines": 614
            },
            {
              "file": "app/containers/ProductDetail/messages.js",
              "lines": 215
            },
            {
              "file": "app/containers/ProductDetail/productDetail.scss",
              "lines": 185
            },
            {
              "file": "app/containers/ProductDetail/ProductDetailSwiper/index.js",
              "lines": 49
            },
            {
              "file": "app/containers/ProductDetail/actions.js",
              "lines": 40
            },
            {
              "file": "app/containers/ProductDetail/sagas.js",
              "lines": 38
            },
            {
              "file": "app/containers/ProductDetail/reducer.js",
              "lines": 29
            },
            {
              "file": "app/containers/ProductDetail/selectors.js",
              "lines": 25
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
              "file": "app/containers/ProductDetail/constants.js",
              "lines": 15
            },
            {
              "file": "app/containers/ProductDetail/ProductDetailSwiper/tests/index.test.js",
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
      },
      {
        "name": "ProductListsSearch",
        "label": "列表页",
        "dir": "app/containers/ProductListsSearch",
        "type": "功能目录",
        "file": "app/containers/ProductListsSearch/index.js",
        "lines": 109,
        "fileCount": 7,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "ProductListsSearch",
            "DEFAULT_ACTION",
            "LOAD_PRO_LIST_ACTION",
            "LOAD_PRO_LIST_ACTION_DONE",
            "LOAD_PRO_ERROR_ACTION",
            "PUSH_ACTION",
            "UP_ACTION",
            "SEARCH_ACTION",
            "SEARCH_DONE_ACTION",
            "CLEARSTORE_ACTION",
            "defaultSaga",
            "ProListSaga",
            "fetchProList",
            "getDataJson1",
            "searchSagas",
            "fetchSearch",
            "defaultAction",
            "upProListAction",
            "pushProListSearchAction",
            "loadProListAction",
            "loadProListDoneAction",
            "searchAction",
            "searchDoneAction",
            "loadProErrorAction"
          ],
          "imports": [
            "react",
            "prop-types",
            "react-redux",
            "reselect",
            "enzyme",
            "redux-saga",
            "react-router-redux",
            "antd-mobile",
            "immutable"
          ],
          "elements": [
            "ProductListSearch",
            "ProductListsSearch"
          ],
          "props": [
            "clearStore",
            "searchProdList",
            "ProductListsSearch"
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
              "file": "app/containers/ProductListsSearch/index.js",
              "lines": 109
            },
            {
              "file": "app/containers/ProductListsSearch/sagas.js",
              "lines": 77
            },
            {
              "file": "app/containers/ProductListsSearch/actions.js",
              "lines": 64
            },
            {
              "file": "app/containers/ProductListsSearch/reducer.js",
              "lines": 56
            },
            {
              "file": "app/containers/ProductListsSearch/selectors.js",
              "lines": 41
            },
            {
              "file": "app/containers/ProductListsSearch/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/ProductListsSearch/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/ProductListsSearch/constants.js",
              "lines": 15
            },
            {
              "file": "app/containers/ProductListsSearch/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/ProductListsSearch/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/ProductListsSearch/tests/reducer.test.js",
              "lines": 10
            }
          ]
        }
      }
    ],
    "pattern": "detail",
    "patternLabel": "详情页",
    "columns": [],
    "fields": [],
    "filters": [],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [],
    "profile": {
      "exports": [
        "SortSaga",
        "sortList",
        "fetchProList",
        "getDataJson1",
        "ResetAction",
        "SortAction",
        "upProListAction",
        "pushProListAction",
        "loadProListAction",
        "loadProListDoneAction",
        "loadProErrorAction",
        "ProductDetail",
        "ERROR_ACTION",
        "PRODUCT_VIEW_ACTION",
        "PRODUCT_VIEW_DONE_ACTION",
        "errorAction",
        "productViewAction",
        "productViewDoneAction",
        "ProductListsSearch",
        "SEARCH_ACTION",
        "SEARCH_DONE_ACTION",
        "CLEARSTORE_ACTION",
        "searchSagas",
        "fetchSearch",
        "pushProListSearchAction",
        "searchAction",
        "searchDoneAction"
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
        "file": "app/containers/GoodsLists/index.js",
        "lines": 92
      },
      {
        "file": "app/containers/GoodsLists/sagas.js",
        "lines": 51
      },
      {
        "file": "app/containers/GoodsLists/reducer.js",
        "lines": 36
      },
      {
        "file": "app/containers/GoodsLists/actions.js",
        "lines": 32
      },
      {
        "file": "app/containers/GoodsLists/selectors.js",
        "lines": 30
      },
      {
        "file": "app/containers/GoodsLists/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/GoodsLists/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/GoodsLists/messages.js",
        "lines": 14
      },
      {
        "file": "app/containers/GoodsLists/constants.js",
        "lines": 11
      },
      {
        "file": "app/containers/GoodsLists/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/GoodsLists/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/GoodsLists/tests/reducer.test.js",
        "lines": 10
      },
      {
        "file": "app/components/GoodsList/index.js",
        "lines": 157
      },
      {
        "file": "app/components/GoodsList/goods.scss",
        "lines": 46
      },
      {
        "file": "app/components/GoodsList/goods.css",
        "lines": 44
      },
      {
        "file": "app/components/GoodsList/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/ProductLists/index.js",
        "lines": 100
      },
      {
        "file": "app/containers/ProductLists/sagas.js",
        "lines": 89
      },
      {
        "file": "app/containers/ProductLists/actions.js",
        "lines": 61
      },
      {
        "file": "app/containers/ProductLists/reducer.js",
        "lines": 46
      },
      {
        "file": "app/containers/ProductLists/selectors.js",
        "lines": 37
      },
      {
        "file": "app/containers/ProductLists/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/ProductLists/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/ProductLists/constants.js",
        "lines": 14
      },
      {
        "file": "app/containers/ProductLists/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/ProductLists/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/ProductLists/tests/reducer.test.js",
        "lines": 10
      },
      {
        "file": "app/components/ProductList/index.js",
        "lines": 274
      },
      {
        "file": "app/components/ProductList/productlist.scss",
        "lines": 119
      },
      {
        "file": "app/components/ProductList/product.css",
        "lines": 90
      },
      {
        "file": "app/components/ProductList/messages.js",
        "lines": 40
      },
      {
        "file": "app/components/ProductList/img/Fill 19@2x.png",
        "lines": 11
      },
      {
        "file": "app/components/ProductList/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/components/ProductList/img/Fill 19@3x.png",
        "lines": 7
      },
      {
        "file": "app/components/ProductList/img/fill19@3x.png",
        "lines": 7
      },
      {
        "file": "app/components/ProductList/img/Fill 19.png",
        "lines": 5
      },
      {
        "file": "app/components/ProductList/img/fill19@2x.png",
        "lines": 4
      },
      {
        "file": "app/containers/ProductDetail/index.js",
        "lines": 614
      },
      {
        "file": "app/containers/ProductDetail/messages.js",
        "lines": 215
      },
      {
        "file": "app/containers/ProductDetail/productDetail.scss",
        "lines": 185
      },
      {
        "file": "app/containers/ProductDetail/ProductDetailSwiper/index.js",
        "lines": 49
      },
      {
        "file": "app/containers/ProductDetail/actions.js",
        "lines": 40
      },
      {
        "file": "app/containers/ProductDetail/sagas.js",
        "lines": 38
      },
      {
        "file": "app/containers/ProductDetail/reducer.js",
        "lines": 29
      },
      {
        "file": "app/containers/ProductDetail/selectors.js",
        "lines": 25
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
        "file": "app/containers/ProductDetail/constants.js",
        "lines": 15
      },
      {
        "file": "app/containers/ProductDetail/ProductDetailSwiper/tests/index.test.js",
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
      },
      {
        "file": "app/containers/ProductListsSearch/index.js",
        "lines": 109
      },
      {
        "file": "app/containers/ProductListsSearch/sagas.js",
        "lines": 77
      },
      {
        "file": "app/containers/ProductListsSearch/actions.js",
        "lines": 64
      },
      {
        "file": "app/containers/ProductListsSearch/reducer.js",
        "lines": 56
      },
      {
        "file": "app/containers/ProductListsSearch/selectors.js",
        "lines": 41
      },
      {
        "file": "app/containers/ProductListsSearch/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/ProductListsSearch/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/ProductListsSearch/constants.js",
        "lines": 15
      }
    ],
    "confidence": 0,
    "aliases": [
      {
        "key": "SEO::app/containers/ProductLists",
        "name": "app/containers/ProductLists",
        "label": "ProductLists",
        "path": "/item-list",
        "dir": "app/containers/ProductLists",
        "modules": 2
      },
      {
        "key": "SEO::app/containers/ProductDetail",
        "name": "app/containers/ProductDetail",
        "label": "ProductDetail",
        "path": "/item",
        "dir": "app/containers/ProductDetail",
        "modules": 1
      },
      {
        "key": "SEO::app/containers/ProductListsSearch",
        "name": "app/containers/ProductListsSearch",
        "label": "ProductListsSearch",
        "path": "/productlistsearch",
        "dir": "app/containers/ProductListsSearch",
        "modules": 1
      }
    ],
    "family": "product",
    "familyLabel": "商品"
  },
  {
    "key": "SEO::app/containers/Order",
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
          "请输入手机号码",
          "您的订单已支付成功",
          "秒后自动回到订单详情",
          "支付页面出现异常",
          "返回我的订单",
          "继续逛逛",
          "支付成功",
          "支付异常"
        ],
        "stateKeys": [
          "orderId",
          "orderId.res",
          "orderResult",
          "orderResult.res",
          "orderParams",
          "orderParams.res",
          "res",
          "err",
          "remarkText",
          "addressList",
          "edit",
          "onOff",
          "status",
          "cdTime"
        ],
        "actions": [
          "DEFAULT_ACTION",
          "LOAD_API_ORDER_ACTION",
          "LOAD_API_ORDER_DONE_ACTION",
          "LOAD_API_ORDER_SUBMIT_ACTION",
          "LOAD_API_ORDER_SUBMIT_DONE_ACTION",
          "LOAD_API_ERROR_ACTION",
          "CLEAR_DATA_ACTION",
          "LOAD_API_PAY_ACTION",
          "LOAD_API_PAY_DONE_ACTION"
        ],
        "enums": [],
        "actionFns": [
          "defaultAction",
          "loadApiOrderAction",
          "loadApiOrderDoneAction",
          "loadApiOrderSubmitAction",
          "loadApiOrderSubmitDoneAction",
          "loadApiErrorAction",
          "clearData"
        ],
        "components": [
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
            "name": "LoadingIndicator",
            "from": "../../components/LoadingIndicator"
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
            "name": "PageTitle",
            "from": "../../components/PageTitle"
          },
          {
            "name": "DiscountCode",
            "from": "./DiscountCode"
          },
          {
            "name": "SubHeader",
            "from": "./../../components/SubHeader"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "Order",
        "label": "订单管理",
        "dir": "app/containers/Order",
        "type": "功能目录",
        "file": "app/containers/Order/index.js",
        "lines": 614,
        "fileCount": 7,
        "empty": "",
        "pattern": "detail",
        "patternLabel": "详情页",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Order",
            "DEFAULT_ACTION",
            "LOAD_API_ORDER_ACTION",
            "LOAD_API_ORDER_DONE_ACTION",
            "LOAD_API_ORDER_SUBMIT_ACTION",
            "LOAD_API_ORDER_SUBMIT_DONE_ACTION",
            "LOAD_API_ERROR_ACTION",
            "CLEAR_DATA_ACTION",
            "orderSaga",
            "orderSubmitSaga",
            "defaultSaga",
            "orderSubmit",
            "getOrderDetail",
            "defaultAction",
            "loadApiOrderAction",
            "loadApiOrderDoneAction",
            "loadApiOrderSubmitAction",
            "loadApiOrderSubmitDoneAction",
            "loadApiErrorAction",
            "clearData",
            "default"
          ],
          "imports": [
            "react",
            "react-router-redux",
            "react-redux",
            "reselect",
            "antd-mobile",
            "config",
            "enzyme",
            "react-intl",
            "redux-saga"
          ],
          "elements": [
            "Order"
          ],
          "props": [
            "changeRoute",
            "title",
            "placeHold",
            "callBack"
          ],
          "state": [
            "remarkText",
            "edit",
            "onOff"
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
              "file": "app/containers/Order/index.js",
              "lines": 614
            },
            {
              "file": "app/containers/Order/order.scss",
              "lines": 170
            },
            {
              "file": "app/containers/Order/messages.js",
              "lines": 158
            },
            {
              "file": "app/containers/Order/sagas.js",
              "lines": 78
            },
            {
              "file": "app/containers/Order/actions.js",
              "lines": 61
            },
            {
              "file": "app/containers/Order/reducer.js",
              "lines": 54
            },
            {
              "file": "app/containers/Order/selectors.js",
              "lines": 40
            },
            {
              "file": "app/containers/Order/DiscountCode/index.js",
              "lines": 21
            },
            {
              "file": "app/containers/Order/constants.js",
              "lines": 20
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
              "file": "app/containers/Order/DiscountCode/index.scss",
              "lines": 0
            }
          ]
        }
      },
      {
        "name": "PaySucceed",
        "label": "PaySucceed",
        "dir": "app/containers/PaySucceed",
        "type": "功能目录",
        "file": "app/containers/PaySucceed/index.js",
        "lines": 111,
        "fileCount": 7,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "PaySucceed",
            "DEFAULT_ACTION",
            "LOAD_API_PAY_ACTION",
            "LOAD_API_PAY_DONE_ACTION",
            "LOAD_API_ERROR_ACTION",
            "defaultSaga",
            "sendMsgToBlack",
            "defaultAction",
            "loadApiErrorAction",
            "default",
            "selectPaySucceedDomain",
            "makeSelectPaySucceed"
          ],
          "imports": [
            "react",
            "prop-types",
            "react-router-redux",
            "react-redux",
            "reselect",
            "config",
            "enzyme",
            "redux-saga",
            "immutable"
          ],
          "elements": [
            "PaySucceed"
          ],
          "props": [
            "location",
            "sendMsgToBlack"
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
              "file": "app/containers/PaySucceed/index.js",
              "lines": 111
            },
            {
              "file": "app/containers/PaySucceed/sagas.js",
              "lines": 36
            },
            {
              "file": "app/containers/PaySucceed/reducer.js",
              "lines": 29
            },
            {
              "file": "app/containers/PaySucceed/selectors.js",
              "lines": 27
            },
            {
              "file": "app/containers/PaySucceed/actions.js",
              "lines": 25
            },
            {
              "file": "app/containers/PaySucceed/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/PaySucceed/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/PaySucceed/constants.js",
              "lines": 13
            },
            {
              "file": "app/containers/PaySucceed/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/PaySucceed/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/PaySucceed/tests/reducer.test.js",
              "lines": 10
            },
            {
              "file": "app/containers/PaySucceed/paySucceed.scss",
              "lines": 0
            }
          ]
        }
      }
    ],
    "pattern": "detail",
    "patternLabel": "详情页",
    "columns": [],
    "fields": [],
    "filters": [],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [],
    "profile": {
      "exports": [
        "sendMsgToBlack",
        "selectPaySucceedDomain",
        "makeSelectPaySucceed"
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
        "file": "app/containers/Order/index.js",
        "lines": 614
      },
      {
        "file": "app/containers/Order/order.scss",
        "lines": 170
      },
      {
        "file": "app/containers/Order/messages.js",
        "lines": 158
      },
      {
        "file": "app/containers/Order/sagas.js",
        "lines": 78
      },
      {
        "file": "app/containers/Order/actions.js",
        "lines": 61
      },
      {
        "file": "app/containers/Order/reducer.js",
        "lines": 54
      },
      {
        "file": "app/containers/Order/selectors.js",
        "lines": 40
      },
      {
        "file": "app/containers/Order/DiscountCode/index.js",
        "lines": 21
      },
      {
        "file": "app/containers/Order/constants.js",
        "lines": 20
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
        "file": "app/containers/Order/DiscountCode/index.scss",
        "lines": 0
      },
      {
        "file": "app/containers/PaySucceed/index.js",
        "lines": 111
      },
      {
        "file": "app/containers/PaySucceed/sagas.js",
        "lines": 36
      },
      {
        "file": "app/containers/PaySucceed/reducer.js",
        "lines": 29
      },
      {
        "file": "app/containers/PaySucceed/selectors.js",
        "lines": 27
      },
      {
        "file": "app/containers/PaySucceed/actions.js",
        "lines": 25
      },
      {
        "file": "app/containers/PaySucceed/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/PaySucceed/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/PaySucceed/constants.js",
        "lines": 13
      },
      {
        "file": "app/containers/PaySucceed/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/PaySucceed/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/PaySucceed/tests/reducer.test.js",
        "lines": 10
      },
      {
        "file": "app/containers/PaySucceed/paySucceed.scss",
        "lines": 0
      }
    ],
    "confidence": 0,
    "aliases": [
      {
        "key": "SEO::app/containers/PaySucceed",
        "name": "app/containers/PaySucceed",
        "label": "PaySucceed",
        "path": "/order-success",
        "dir": "app/containers/PaySucceed",
        "modules": 1
      }
    ],
    "family": "order",
    "familyLabel": "订单"
  },
  {
    "key": "SEO::app/containers/Search",
    "label": "Search",
    "name": "app/containers/Search",
    "page": {
      "path": "/search",
      "rawPath": "/search",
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
        "lines": 140,
        "fileCount": 7,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Search",
            "DEFAULT_ACTION",
            "SEARCH_ACTION",
            "SEARCH_DONE_ACTION",
            "SEARCH_ERROR",
            "GETDEFAULT_ACTION",
            "SEARCHHOT_ACTION",
            "SEARCHHOT_DONE_ACTION",
            "searchSagas",
            "allSearch",
            "hotSearchSaga",
            "hotSearch",
            "fetchSearch",
            "searchSaga",
            "defaultSaga",
            "defaultAction",
            "getdefaultAction",
            "searchAction",
            "searchDoneAction",
            "searchhotAction",
            "searchhotDoneAction",
            "searchError",
            "default",
            "selectSearchDomain"
          ],
          "imports": [
            "react",
            "prop-types",
            "react-redux",
            "react-router-redux",
            "reselect",
            "antd-mobile",
            "config",
            "enzyme",
            "redux-saga",
            "react-router",
            "immutable"
          ],
          "elements": [
            "Seach"
          ],
          "props": [
            "changeRoute",
            "getCityData",
            "pushUrlAction"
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
              "file": "app/containers/Search/search.css",
              "lines": 145
            },
            {
              "file": "app/containers/Search/index.js",
              "lines": 140
            },
            {
              "file": "app/containers/Search/sagas.js",
              "lines": 72
            },
            {
              "file": "app/containers/Search/search.scss",
              "lines": 60
            },
            {
              "file": "app/containers/Search/actions.js",
              "lines": 51
            },
            {
              "file": "app/containers/Search/reducer.js",
              "lines": 40
            },
            {
              "file": "app/containers/Search/selectors.js",
              "lines": 39
            },
            {
              "file": "app/containers/Search/messages.js",
              "lines": 23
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
              "file": "app/containers/Search/constants.js",
              "lines": 13
            },
            {
              "file": "app/containers/Search/img/Fill 19@2x.png",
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
            },
            {
              "file": "app/containers/Search/img/Fill 19@3x.png",
              "lines": 7
            },
            {
              "file": "app/containers/Search/img/fill19@3x.png",
              "lines": 7
            },
            {
              "file": "app/containers/Search/img/Fill 19.png",
              "lines": 5
            },
            {
              "file": "app/containers/Search/img/fill19@2x.png",
              "lines": 4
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
        "file": "app/containers/Search/search.css",
        "lines": 145
      },
      {
        "file": "app/containers/Search/index.js",
        "lines": 140
      },
      {
        "file": "app/containers/Search/sagas.js",
        "lines": 72
      },
      {
        "file": "app/containers/Search/search.scss",
        "lines": 60
      },
      {
        "file": "app/containers/Search/actions.js",
        "lines": 51
      },
      {
        "file": "app/containers/Search/reducer.js",
        "lines": 40
      },
      {
        "file": "app/containers/Search/selectors.js",
        "lines": 39
      },
      {
        "file": "app/containers/Search/messages.js",
        "lines": 23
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
        "file": "app/containers/Search/constants.js",
        "lines": 13
      },
      {
        "file": "app/containers/Search/img/Fill 19@2x.png",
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
      },
      {
        "file": "app/containers/Search/img/Fill 19@3x.png",
        "lines": 7
      },
      {
        "file": "app/containers/Search/img/fill19@3x.png",
        "lines": 7
      },
      {
        "file": "app/containers/Search/img/Fill 19.png",
        "lines": 5
      },
      {
        "file": "app/containers/Search/img/fill19@2x.png",
        "lines": 4
      }
    ],
    "confidence": 0,
    "aliases": []
  },
  {
    "key": "SEO::app/containers/ShoppingCard",
    "label": "ShoppingCard",
    "name": "app/containers/ShoppingCard",
    "page": {
      "path": "/cart",
      "rawPath": "/cart",
      "name": "ShoppingCard",
      "kind": "cart",
      "dir": "app/containers/ShoppingCard",
      "from": "route",
      "content": {
        "labels": [
          "您的购物车为空",
          "进入商品列表",
          "返回首页",
          "购物车"
        ],
        "stateKeys": [
          "cardList",
          "cardList.promotionInfo",
          "cardList.realShopCarts",
          "cardList.virtualShopCarst",
          "addresultmsg",
          "realShopCarts",
          "virtualShopCarst",
          "shopCartArr",
          "cardListJson",
          "name",
          "list",
          "discountlist",
          "color",
          "price",
          "number",
          "images",
          "addmsg"
        ],
        "actions": [
          "DEFAULT_ACTION",
          "CARDLIST_ACTION",
          "RESULT_ACTION",
          "VERY_BUY_NUM_ACTION",
          "ADD_RESULT_ACTION",
          "DELECT_ACTION",
          "SHOPCARTARR_ACTION",
          "CLEARSTORE_ACTION"
        ],
        "enums": [
          "CHANGE_STATUS_AVTION"
        ],
        "actionFns": [
          "defaultAction",
          "cardlistAvtion",
          "resultAction",
          "changeStatustAvtion",
          "veryBuyNumAvtion",
          "addResultAction",
          "delectAction",
          "shopCartArrAction",
          "clearStoreAction"
        ],
        "components": [
          {
            "name": "LoadingIndicator",
            "from": "../../components/LoadingIndicator"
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
        "name": "ShoppingCard",
        "label": "ShoppingCard",
        "dir": "app/containers/ShoppingCard",
        "type": "功能目录",
        "file": "app/containers/ShoppingCard/index.js",
        "lines": 146,
        "fileCount": 7,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "ShoppingCard",
            "DEFAULT_ACTION",
            "CARDLIST_ACTION",
            "RESULT_ACTION",
            "CHANGE_STATUS_AVTION",
            "VERY_BUY_NUM_ACTION",
            "ADD_RESULT_ACTION",
            "DELECT_ACTION",
            "SHOPCARTARR_ACTION",
            "CLEARSTORE_ACTION",
            "defaultSaga",
            "getCardList",
            "getDataJson1",
            "changeStatusSaga",
            "changeStatusAction",
            "veryBuyNumSaga",
            "veryBuyNumActrion",
            "delectSaga",
            "delectActrion",
            "defaultAction",
            "cardlistAvtion",
            "resultAction",
            "changeStatustAvtion",
            "veryBuyNumAvtion"
          ],
          "imports": [
            "react",
            "prop-types",
            "react-redux",
            "reselect",
            "components",
            "config",
            "react-router",
            "enzyme",
            "redux-saga",
            "react-router-redux",
            "antd-mobile",
            "immutable"
          ],
          "elements": [
            "ShoppingCard"
          ],
          "props": [
            "getCardList",
            "dispatch"
          ],
          "state": [
            "addmsg"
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
              "file": "app/containers/ShoppingCard/index.js",
              "lines": 146
            },
            {
              "file": "app/containers/ShoppingCard/sagas.js",
              "lines": 120
            },
            {
              "file": "app/containers/ShoppingCard/actions.js",
              "lines": 73
            },
            {
              "file": "app/containers/ShoppingCard/reducer.js",
              "lines": 44
            },
            {
              "file": "app/containers/ShoppingCard/selectors.js",
              "lines": 36
            },
            {
              "file": "app/containers/ShoppingCard/index.scss",
              "lines": 34
            },
            {
              "file": "app/containers/ShoppingCard/messages.js",
              "lines": 27
            },
            {
              "file": "app/containers/ShoppingCard/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/ShoppingCard/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/ShoppingCard/constants.js",
              "lines": 15
            },
            {
              "file": "app/containers/ShoppingCard/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/ShoppingCard/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/ShoppingCard/tests/reducer.test.js",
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
        "file": "app/containers/ShoppingCard/index.js",
        "lines": 146
      },
      {
        "file": "app/containers/ShoppingCard/sagas.js",
        "lines": 120
      },
      {
        "file": "app/containers/ShoppingCard/actions.js",
        "lines": 73
      },
      {
        "file": "app/containers/ShoppingCard/reducer.js",
        "lines": 44
      },
      {
        "file": "app/containers/ShoppingCard/selectors.js",
        "lines": 36
      },
      {
        "file": "app/containers/ShoppingCard/index.scss",
        "lines": 34
      },
      {
        "file": "app/containers/ShoppingCard/messages.js",
        "lines": 27
      },
      {
        "file": "app/containers/ShoppingCard/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/ShoppingCard/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/ShoppingCard/constants.js",
        "lines": 15
      },
      {
        "file": "app/containers/ShoppingCard/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/ShoppingCard/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/ShoppingCard/tests/reducer.test.js",
        "lines": 10
      }
    ],
    "confidence": 0,
    "aliases": []
  },
  {
    "key": "SEO::app/containers/App",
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
        "lines": 41,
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
            "yourAction",
            "loadRepos",
            "reposLoaded",
            "repoLoadingError",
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
            "immutable",
            "redux-immutable"
          ],
          "elements": [
            "AppWrapper",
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
              "file": "app/containers/App/tests/selectors.test.js",
              "lines": 88
            },
            {
              "file": "app/containers/App/reducer.js",
              "lines": 83
            },
            {
              "file": "app/containers/App/tests/reducer.test.js",
              "lines": 83
            },
            {
              "file": "app/containers/App/actions.js",
              "lines": 65
            },
            {
              "file": "app/containers/App/index.scss",
              "lines": 53
            },
            {
              "file": "app/containers/App/selectors.js",
              "lines": 53
            },
            {
              "file": "app/containers/App/tests/actions.test.js",
              "lines": 53
            },
            {
              "file": "app/containers/App/index.js",
              "lines": 41
            },
            {
              "file": "app/containers/App/tests/index.test.js",
              "lines": 33
            },
            {
              "file": "app/containers/App/constants.js",
              "lines": 16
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
        "yourAction",
        "loadRepos",
        "reposLoaded",
        "repoLoadingError",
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
        "immutable",
        "redux-immutable"
      ],
      "elements": [
        "AppWrapper",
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
        "file": "app/containers/App/tests/selectors.test.js",
        "lines": 88
      },
      {
        "file": "app/containers/App/reducer.js",
        "lines": 83
      },
      {
        "file": "app/containers/App/tests/reducer.test.js",
        "lines": 83
      },
      {
        "file": "app/containers/App/actions.js",
        "lines": 65
      },
      {
        "file": "app/containers/App/index.scss",
        "lines": 53
      },
      {
        "file": "app/containers/App/selectors.js",
        "lines": 53
      },
      {
        "file": "app/containers/App/tests/actions.test.js",
        "lines": 53
      },
      {
        "file": "app/containers/App/index.js",
        "lines": 41
      },
      {
        "file": "app/containers/App/tests/index.test.js",
        "lines": 33
      },
      {
        "file": "app/containers/App/constants.js",
        "lines": 16
      }
    ],
    "confidence": 0
  },
  {
    "key": "SEO::app/containers/Campaign",
    "label": "Campaign",
    "name": "app/containers/Campaign",
    "page": {
      "path": "/campaign",
      "rawPath": "/campaign",
      "name": "Campaign",
      "kind": "other",
      "dir": "app/containers/Campaign",
      "from": "dir",
      "content": {
        "labels": [],
        "stateKeys": [
          "promotion"
        ],
        "actions": [
          "LOAD_API_PROMOTION_ACTION",
          "LOAD_API_PROMOTION_DONE_ACTION"
        ],
        "enums": [],
        "actionFns": [
          "loadApiPromotionAction",
          "loadApiPromotionDoneAction"
        ],
        "components": [
          {
            "name": "PageTitle",
            "from": "../../components/PageTitle"
          },
          {
            "name": "LoadingIndicator",
            "from": "../../components/LoadingIndicator"
          },
          {
            "name": "Header",
            "from": "../../components/Header"
          },
          {
            "name": "Footer",
            "from": "../../components/Footer"
          },
          {
            "name": "TemplateSwiper",
            "from": "./TemplateSwiper"
          },
          {
            "name": "TemplatePic",
            "from": "./TemplatePic"
          },
          {
            "name": "TemplateShopFive",
            "from": "./TemplateShopFive"
          },
          {
            "name": "PromotionShop",
            "from": "./PromotionShop"
          },
          {
            "name": "SketchMap",
            "from": "./SketchMap"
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
        "name": "Campaign",
        "label": "Campaign",
        "dir": "app/containers/Campaign",
        "type": "功能目录",
        "file": "app/containers/Campaign/TemplateShopFive/index.js",
        "lines": 203,
        "fileCount": 7,
        "empty": "",
        "pattern": "detail",
        "patternLabel": "详情页",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Campaign",
            "default"
          ],
          "imports": [
            "react",
            "react-redux",
            "react-router-redux",
            "antd-mobile",
            "prop-types",
            "reselect",
            "swiper"
          ],
          "elements": [
            "TemplateSwiper",
            "TemplatePic",
            "TemplateShopFive",
            "SketchMap",
            "PromotionShop",
            "PageTitle",
            "Header",
            "LoadingIndicator",
            "Footer"
          ],
          "props": [
            "location",
            "getCampaign",
            "changeRoute",
            "data",
            "handleClick",
            "promotion",
            "id",
            "skuId",
            "shopId",
            "len"
          ],
          "state": [
            "currentPoint"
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
              "file": "app/containers/Campaign/TemplateShopFive/index.js",
              "lines": 203
            },
            {
              "file": "app/containers/Campaign/index.js",
              "lines": 139
            },
            {
              "file": "app/containers/Campaign/PromotionShopItem/index.js",
              "lines": 112
            },
            {
              "file": "app/containers/Campaign/PromotionCouponItem/index.js",
              "lines": 63
            },
            {
              "file": "app/containers/Campaign/promotionList.scss",
              "lines": 61
            },
            {
              "file": "app/containers/Campaign/PromotionTagItem/index.js",
              "lines": 57
            },
            {
              "file": "app/containers/Campaign/PromotionTitle/index.js",
              "lines": 56
            },
            {
              "file": "app/containers/Campaign/TemplateSwiper/index.js",
              "lines": 55
            },
            {
              "file": "app/containers/Campaign/PromotionShopList/index.js",
              "lines": 51
            },
            {
              "file": "app/containers/Campaign/PromotionShop/index.js",
              "lines": 37
            },
            {
              "file": "app/containers/Campaign/sagas.js",
              "lines": 36
            },
            {
              "file": "app/containers/Campaign/TemplatePic/index.js",
              "lines": 35
            },
            {
              "file": "app/containers/Campaign/SketchMap/index.js",
              "lines": 32
            },
            {
              "file": "app/containers/Campaign/reducer.js",
              "lines": 26
            },
            {
              "file": "app/containers/Campaign/selectors.js",
              "lines": 26
            },
            {
              "file": "app/containers/Campaign/actions.js",
              "lines": 24
            },
            {
              "file": "app/containers/Campaign/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/Campaign/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/Campaign/PromotionCouponItem/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Campaign/PromotionShop/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Campaign/PromotionShopItem/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Campaign/PromotionShopList/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Campaign/PromotionTagItem/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Campaign/PromotionTitle/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Campaign/SketchMap/index.scss",
              "lines": 11
            },
            {
              "file": "app/containers/Campaign/SketchMap/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Campaign/TemplatePic/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Campaign/TemplateShopFive/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Campaign/TemplateSwiper/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Campaign/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Campaign/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Campaign/tests/reducer.test.js",
              "lines": 10
            },
            {
              "file": "app/containers/Campaign/constants.js",
              "lines": 8
            }
          ]
        }
      }
    ],
    "pattern": "detail",
    "patternLabel": "详情页",
    "columns": [],
    "fields": [],
    "filters": [],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [],
    "profile": {
      "exports": [
        "Campaign",
        "default"
      ],
      "imports": [
        "react",
        "react-redux",
        "react-router-redux",
        "antd-mobile",
        "prop-types",
        "reselect",
        "swiper"
      ],
      "elements": [
        "TemplateSwiper",
        "TemplatePic",
        "TemplateShopFive",
        "SketchMap",
        "PromotionShop",
        "PageTitle",
        "Header",
        "LoadingIndicator",
        "Footer"
      ],
      "props": [
        "location",
        "getCampaign",
        "changeRoute",
        "data",
        "handleClick",
        "promotion",
        "id",
        "skuId",
        "shopId",
        "len"
      ],
      "state": [
        "currentPoint"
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
        "file": "app/containers/Campaign/TemplateShopFive/index.js",
        "lines": 203
      },
      {
        "file": "app/containers/Campaign/index.js",
        "lines": 139
      },
      {
        "file": "app/containers/Campaign/PromotionShopItem/index.js",
        "lines": 112
      },
      {
        "file": "app/containers/Campaign/PromotionCouponItem/index.js",
        "lines": 63
      },
      {
        "file": "app/containers/Campaign/promotionList.scss",
        "lines": 61
      },
      {
        "file": "app/containers/Campaign/PromotionTagItem/index.js",
        "lines": 57
      },
      {
        "file": "app/containers/Campaign/PromotionTitle/index.js",
        "lines": 56
      },
      {
        "file": "app/containers/Campaign/TemplateSwiper/index.js",
        "lines": 55
      },
      {
        "file": "app/containers/Campaign/PromotionShopList/index.js",
        "lines": 51
      },
      {
        "file": "app/containers/Campaign/PromotionShop/index.js",
        "lines": 37
      },
      {
        "file": "app/containers/Campaign/sagas.js",
        "lines": 36
      },
      {
        "file": "app/containers/Campaign/TemplatePic/index.js",
        "lines": 35
      },
      {
        "file": "app/containers/Campaign/SketchMap/index.js",
        "lines": 32
      },
      {
        "file": "app/containers/Campaign/reducer.js",
        "lines": 26
      },
      {
        "file": "app/containers/Campaign/selectors.js",
        "lines": 26
      },
      {
        "file": "app/containers/Campaign/actions.js",
        "lines": 24
      },
      {
        "file": "app/containers/Campaign/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/Campaign/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/Campaign/PromotionCouponItem/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Campaign/PromotionShop/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Campaign/PromotionShopItem/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Campaign/PromotionShopList/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Campaign/PromotionTagItem/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Campaign/PromotionTitle/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Campaign/SketchMap/index.scss",
        "lines": 11
      },
      {
        "file": "app/containers/Campaign/SketchMap/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Campaign/TemplatePic/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Campaign/TemplateShopFive/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Campaign/TemplateSwiper/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Campaign/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Campaign/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Campaign/tests/reducer.test.js",
        "lines": 10
      },
      {
        "file": "app/containers/Campaign/constants.js",
        "lines": 8
      }
    ],
    "confidence": 0
  },
  {
    "key": "SEO::app/containers/CarLists",
    "label": "CarLists",
    "name": "app/containers/CarLists",
    "page": {
      "path": "/cars/(hatchback)(saloon)(suv)(mpv)(*)",
      "rawPath": "/cars/(hatchback)(saloon)(suv)(mpv)(*)",
      "name": "CarLists",
      "kind": "list",
      "dir": "app/containers/CarLists",
      "from": "route",
      "content": {
        "labels": [
          "品牌车型!",
          "两厢",
          "三厢",
          "75900元起",
          "146900元起",
          "84900元起",
          "朗行",
          "112900元起",
          "朗行Cross版",
          "148900元起",
          "102900元起",
          "桑塔纳·浩纳",
          "89900元起",
          "新桑塔纳",
          "凌渡",
          "145900元起",
          "凌渡GTS",
          "228900元",
          "朗逸",
          "109900元起",
          "朗逸经典款",
          "全新帕萨特",
          "189900元起",
          "辉昂",
          "349000元起",
          "途昂",
          "308900元起",
          "途观丝绸之路版",
          "199800元起",
          "全新途观L",
          "223800元起",
          "途安",
          "全新途安L",
          "155800元起",
          "夏朗",
          "265600元起"
        ],
        "stateKeys": [
          "carMsgName",
          "test",
          "menuTop",
          "title",
          "menuId",
          "tabList",
          "tabSelected",
          "carMsg",
          "carList",
          "id",
          "price",
          "imageUrl"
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
          },
          {
            "name": "ImageContentDiv",
            "from": "../../components/Menu/MenuUI"
          },
          {
            "name": "SubHeader",
            "from": "../../components/SubHeader"
          },
          {
            "name": "Tab",
            "from": "../../components/Tab"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "CarLists",
        "label": "列表页",
        "dir": "app/containers/CarLists",
        "type": "功能目录",
        "file": "app/containers/CarLists/index.js",
        "lines": 542,
        "fileCount": 7,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "CarLists",
            "DEFAULT_ACTION",
            "default",
            "selectCarListsDomain"
          ],
          "imports": [
            "react",
            "prop-types",
            "react-redux",
            "react-helmet",
            "react-router-redux",
            "reselect",
            "react-web-tabs",
            "react-intl",
            "components",
            "containers",
            "enzyme",
            "immutable"
          ],
          "elements": [
            "CarLists"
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
              "file": "app/containers/CarLists/index.js",
              "lines": 542
            },
            {
              "file": "app/containers/CarLists/messages.js",
              "lines": 162
            },
            {
              "file": "app/containers/CarLists/style.scss",
              "lines": 42
            },
            {
              "file": "app/containers/CarLists/selectors.js",
              "lines": 26
            },
            {
              "file": "app/containers/CarLists/reducer.js",
              "lines": 24
            },
            {
              "file": "app/containers/CarLists/carlist.css",
              "lines": 20
            },
            {
              "file": "app/containers/CarLists/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/CarLists/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/CarLists/actions.js",
              "lines": 15
            },
            {
              "file": "app/containers/CarLists/sagas.js",
              "lines": 12
            },
            {
              "file": "app/containers/CarLists/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/CarLists/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/CarLists/tests/reducer.test.js",
              "lines": 10
            },
            {
              "file": "app/containers/CarLists/constants.js",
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
        "CarLists",
        "DEFAULT_ACTION",
        "default",
        "selectCarListsDomain"
      ],
      "imports": [
        "react",
        "prop-types",
        "react-redux",
        "react-helmet",
        "react-router-redux",
        "reselect",
        "react-web-tabs",
        "react-intl",
        "components",
        "containers",
        "enzyme",
        "immutable"
      ],
      "elements": [
        "CarLists"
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
        "file": "app/containers/CarLists/index.js",
        "lines": 542
      },
      {
        "file": "app/containers/CarLists/messages.js",
        "lines": 162
      },
      {
        "file": "app/containers/CarLists/style.scss",
        "lines": 42
      },
      {
        "file": "app/containers/CarLists/selectors.js",
        "lines": 26
      },
      {
        "file": "app/containers/CarLists/reducer.js",
        "lines": 24
      },
      {
        "file": "app/containers/CarLists/carlist.css",
        "lines": 20
      },
      {
        "file": "app/containers/CarLists/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/CarLists/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/CarLists/actions.js",
        "lines": 15
      },
      {
        "file": "app/containers/CarLists/sagas.js",
        "lines": 12
      },
      {
        "file": "app/containers/CarLists/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/CarLists/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/CarLists/tests/reducer.test.js",
        "lines": 10
      },
      {
        "file": "app/containers/CarLists/constants.js",
        "lines": 8
      }
    ],
    "confidence": 0
  },
  {
    "key": "SEO::app/containers/ChangeCity",
    "label": "ChangeCity",
    "name": "app/containers/ChangeCity",
    "page": {
      "path": "/city-list",
      "rawPath": "/city-list",
      "name": "ChangeCity",
      "kind": "list",
      "dir": "app/containers/ChangeCity",
      "from": "route",
      "content": {
        "labels": [
          "当前位置",
          "热门",
          "华北",
          "华东",
          "华南",
          "全部城市"
        ],
        "stateKeys": [
          "CityResult",
          "CityResult.res",
          "CityResult.arr",
          "CityResult.titTxt",
          "CityResult.arr1",
          "LocationResult",
          "LocationResult.res",
          "PositionResult",
          "PositionResult.res",
          "HotResult",
          "HotResult.res",
          "res",
          "arr",
          "titTxt",
          "arr1",
          "err"
        ],
        "actions": [
          "DEFAULT_ACTION",
          "CITY_ACTION",
          "CITY_DONE_ACTION",
          "HOT_ACTION",
          "HOT_DONE_ACTION",
          "LOCATION_ACTION",
          "LOCATION_DONE_ACTION",
          "CITY_ERROR"
        ],
        "enums": [],
        "actionFns": [
          "defaultAction",
          "cityAction",
          "cityDoneAction",
          "hotAction",
          "hotDoneAction",
          "locationAction",
          "locationDoneAction",
          "cityError"
        ],
        "components": [
          {
            "name": "SubHeader",
            "from": "../../components/SubHeader"
          },
          {
            "name": "LoadingIndicator",
            "from": "../../components/LoadingIndicator"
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
        "name": "ChangeCity",
        "label": "ChangeCity",
        "dir": "app/containers/ChangeCity",
        "type": "功能目录",
        "file": "app/containers/ChangeCity/index.js",
        "lines": 271,
        "fileCount": 7,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "ChangeCity",
            "DEFAULT_ACTION",
            "CITY_ACTION",
            "CITY_DONE_ACTION",
            "HOT_ACTION",
            "HOT_DONE_ACTION",
            "LOCATION_ACTION",
            "LOCATION_DONE_ACTION",
            "CITY_ERROR",
            "CityLists",
            "getDataSaga",
            "hotDataSaga",
            "locationDataSaga",
            "getDataJson",
            "defaultSaga",
            "defaultAction",
            "cityAction",
            "cityDoneAction",
            "hotAction",
            "hotDoneAction",
            "locationAction",
            "locationDoneAction",
            "cityError",
            "default"
          ],
          "imports": [
            "react",
            "prop-types",
            "react-redux",
            "reselect",
            "components",
            "react-router-redux",
            "react-dom",
            "enzyme",
            "react-tapredux",
            "react-helmet",
            "redux-saga",
            "immutable"
          ],
          "elements": [
            "ChangeCity"
          ],
          "props": [
            "ChangeCity",
            "getCityData",
            "HotCity",
            "hotCityData",
            "LocationCity",
            "locationCityData",
            "citys"
          ],
          "state": [
            "arr",
            "titTxt",
            "arr1",
            "display"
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
              "file": "app/containers/ChangeCity/index.js",
              "lines": 271
            },
            {
              "file": "app/containers/ChangeCity/changecity.scss",
              "lines": 141
            },
            {
              "file": "app/containers/ChangeCity/chengshi.css",
              "lines": 131
            },
            {
              "file": "app/containers/ChangeCity/citylist.js",
              "lines": 82
            },
            {
              "file": "app/containers/ChangeCity/sagas.js",
              "lines": 62
            },
            {
              "file": "app/containers/ChangeCity/actions.js",
              "lines": 61
            },
            {
              "file": "app/containers/ChangeCity/reducer.js",
              "lines": 53
            },
            {
              "file": "app/containers/ChangeCity/selectors.js",
              "lines": 38
            },
            {
              "file": "app/containers/ChangeCity/messages.js",
              "lines": 36
            },
            {
              "file": "app/containers/ChangeCity/test1.json",
              "lines": 33
            },
            {
              "file": "app/containers/ChangeCity/city.scss",
              "lines": 21
            },
            {
              "file": "app/containers/ChangeCity/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/ChangeCity/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/ChangeCity/constants.js",
              "lines": 14
            },
            {
              "file": "app/containers/ChangeCity/test.json",
              "lines": 13
            },
            {
              "file": "app/containers/ChangeCity/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/ChangeCity/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/ChangeCity/tests/reducer.test.js",
              "lines": 10
            },
            {
              "file": "app/containers/ChangeCity/img/fill19@3x.png",
              "lines": 7
            },
            {
              "file": "app/containers/ChangeCity/img/fill19@2x.png",
              "lines": 4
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
        "ChangeCity",
        "DEFAULT_ACTION",
        "CITY_ACTION",
        "CITY_DONE_ACTION",
        "HOT_ACTION",
        "HOT_DONE_ACTION",
        "LOCATION_ACTION",
        "LOCATION_DONE_ACTION",
        "CITY_ERROR",
        "CityLists",
        "getDataSaga",
        "hotDataSaga",
        "locationDataSaga",
        "getDataJson",
        "defaultSaga",
        "defaultAction",
        "cityAction",
        "cityDoneAction",
        "hotAction",
        "hotDoneAction",
        "locationAction",
        "locationDoneAction",
        "cityError",
        "default"
      ],
      "imports": [
        "react",
        "prop-types",
        "react-redux",
        "reselect",
        "components",
        "react-router-redux",
        "react-dom",
        "enzyme",
        "react-tapredux",
        "react-helmet",
        "redux-saga",
        "immutable"
      ],
      "elements": [
        "ChangeCity"
      ],
      "props": [
        "ChangeCity",
        "getCityData",
        "HotCity",
        "hotCityData",
        "LocationCity",
        "locationCityData",
        "citys"
      ],
      "state": [
        "arr",
        "titTxt",
        "arr1",
        "display"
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
        "file": "app/containers/ChangeCity/index.js",
        "lines": 271
      },
      {
        "file": "app/containers/ChangeCity/changecity.scss",
        "lines": 141
      },
      {
        "file": "app/containers/ChangeCity/chengshi.css",
        "lines": 131
      },
      {
        "file": "app/containers/ChangeCity/citylist.js",
        "lines": 82
      },
      {
        "file": "app/containers/ChangeCity/sagas.js",
        "lines": 62
      },
      {
        "file": "app/containers/ChangeCity/actions.js",
        "lines": 61
      },
      {
        "file": "app/containers/ChangeCity/reducer.js",
        "lines": 53
      },
      {
        "file": "app/containers/ChangeCity/selectors.js",
        "lines": 38
      },
      {
        "file": "app/containers/ChangeCity/messages.js",
        "lines": 36
      },
      {
        "file": "app/containers/ChangeCity/test1.json",
        "lines": 33
      },
      {
        "file": "app/containers/ChangeCity/city.scss",
        "lines": 21
      },
      {
        "file": "app/containers/ChangeCity/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/ChangeCity/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/ChangeCity/constants.js",
        "lines": 14
      },
      {
        "file": "app/containers/ChangeCity/test.json",
        "lines": 13
      },
      {
        "file": "app/containers/ChangeCity/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/ChangeCity/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/ChangeCity/tests/reducer.test.js",
        "lines": 10
      },
      {
        "file": "app/containers/ChangeCity/img/fill19@3x.png",
        "lines": 7
      },
      {
        "file": "app/containers/ChangeCity/img/fill19@2x.png",
        "lines": 4
      }
    ],
    "confidence": 0
  },
  {
    "key": "SEO::components",
    "label": "components",
    "name": "components",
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
        "name": "ArticleHeader",
        "label": "ArticleHeader",
        "dir": "app/components/ArticleHeader",
        "type": "功能目录",
        "file": "app/components/ArticleHeader/index.js",
        "lines": 142,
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
            "react",
            "styled-components",
            "enzyme"
          ],
          "elements": [
            "ArticleHeader"
          ],
          "props": [
            "config"
          ],
          "state": [
            "isShare",
            "isQqUcBrowser",
            "pointShare"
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
              "file": "app/components/ArticleHeader/index.js",
              "lines": 142
            },
            {
              "file": "app/components/ArticleHeader/articleHeader.scss",
              "lines": 121
            },
            {
              "file": "app/components/ArticleHeader/tests/index.test.js",
              "lines": 11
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
        "name": "CarFooter",
        "label": "CarFooter",
        "dir": "app/components/CarFooter",
        "type": "功能目录",
        "file": "app/components/CarFooter/index.js",
        "lines": 119,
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
            "react-router-redux",
            "reselect",
            "react-redux",
            "styled-components",
            "antd-mobile",
            "enzyme",
            "react-intl",
            "components"
          ],
          "elements": [
            "CarFooter"
          ],
          "props": [
            "checkdata"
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
              "file": "app/components/CarFooter/index.js",
              "lines": 119
            },
            {
              "file": "app/components/CarFooter/messages.js",
              "lines": 23
            },
            {
              "file": "app/components/CarFooter/carFooter.scss",
              "lines": 15
            },
            {
              "file": "app/components/CarFooter/tests/index.test.js",
              "lines": 11
            }
          ]
        }
      },
      {
        "name": "CardItem",
        "label": "CardItem",
        "dir": "app/components/CardItem",
        "type": "功能目录",
        "file": "app/components/CardItem/index.js",
        "lines": 300,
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
            "prop-types",
            "react-router-redux",
            "config",
            "react-redux",
            "reselect",
            "antd-mobile",
            "enzyme",
            "react-intl"
          ],
          "elements": [
            "CardItem"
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
              "file": "app/components/CardItem/index.js",
              "lines": 300
            },
            {
              "file": "app/components/CardItem/item.scss",
              "lines": 77
            },
            {
              "file": "app/components/CardItem/messages.js",
              "lines": 23
            },
            {
              "file": "app/components/CardItem/tests/index.test.js",
              "lines": 11
            }
          ]
        }
      },
      {
        "name": "CardList",
        "label": "列表页",
        "dir": "app/components/CardList",
        "type": "功能目录",
        "file": "app/components/CardList/index.js",
        "lines": 242,
        "fileCount": 3,
        "empty": "",
        "pattern": "list",
        "patternLabel": "卡片列表",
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
            "antd-mobile",
            "styled-components",
            "react-redux",
            "reselect",
            "prop-types",
            "enzyme",
            "react-intl"
          ],
          "elements": [
            "CardList"
          ],
          "props": [],
          "state": [
            "cardimg",
            "checkimg",
            "chekimg2",
            "edit",
            "editText",
            "data",
            "allSelect",
            "params"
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
              "file": "app/components/CardList/index.js",
              "lines": 242
            },
            {
              "file": "app/components/CardList/messages.js",
              "lines": 31
            },
            {
              "file": "app/components/CardList/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/components/CardList/item.scss",
              "lines": 9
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
        "lines": 37,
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
              "lines": 37
            },
            {
              "file": "app/components/Copyright/tests/index.test.js",
              "lines": 11
            }
          ]
        }
      },
      {
        "name": "DealerList",
        "label": "列表页",
        "dir": "app/components/DealerList",
        "type": "功能目录",
        "file": "app/components/DealerList/index.js",
        "lines": 286,
        "fileCount": 2,
        "empty": "",
        "pattern": "detail",
        "patternLabel": "详情页",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "react",
            "antd-mobile",
            "enzyme"
          ],
          "elements": [
            "DealerList"
          ],
          "props": [
            "onClick",
            "prodId"
          ],
          "state": [
            "prodId"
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
              "file": "app/components/DealerList/index.js",
              "lines": 286
            },
            {
              "file": "app/components/DealerList/dealerList.scss",
              "lines": 75
            },
            {
              "file": "app/components/DealerList/tests/index.test.js",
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
              "lines": 16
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
        "name": "Footer",
        "label": "Footer",
        "dir": "app/components/Footer",
        "type": "功能目录",
        "file": "app/components/Footer/index.js",
        "lines": 110,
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
            "prop-types",
            "react-router-redux",
            "react-redux",
            "react-intl",
            "config",
            "enzyme"
          ],
          "elements": [
            "Footer"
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
              "file": "app/components/Footer/index.js",
              "lines": 110
            },
            {
              "file": "app/components/Footer/footer.scss",
              "lines": 33
            },
            {
              "file": "app/components/Footer/messages.js",
              "lines": 33
            },
            {
              "file": "app/components/Footer/tests/index.test.js",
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
        "file": "app/components/H2/tests/index.test.js",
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
              "file": "app/components/H2/tests/index.test.js",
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
        "lines": 83,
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
            "react",
            "react-router-redux",
            "react-redux",
            "config",
            "enzyme"
          ],
          "elements": [
            "Footer"
          ],
          "props": [
            "changeRoute",
            "curCity"
          ],
          "state": [
            "city"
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
              "file": "app/components/Header/index.js",
              "lines": 83
            },
            {
              "file": "app/components/Header/header.scss",
              "lines": 73
            },
            {
              "file": "app/components/Header/tests/index.test.js",
              "lines": 11
            }
          ]
        }
      },
      {
        "name": "HomePageSwiper",
        "label": "HomePageSwiper",
        "dir": "app/components/HomePageSwiper",
        "type": "功能目录",
        "file": "app/components/HomePageSwiper/index.js",
        "lines": 103,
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
            "react",
            "react-redux",
            "react-router-redux",
            "antd-mobile",
            "enzyme"
          ],
          "elements": [
            "Carousel",
            "HomePageSwiper"
          ],
          "props": [
            "swiperList",
            "swiperJudge",
            "changeRoute"
          ],
          "state": [
            "currentPoint"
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
              "file": "app/components/HomePageSwiper/index.js",
              "lines": 103
            },
            {
              "file": "app/components/HomePageSwiper/tests/index.test.js",
              "lines": 11
            }
          ]
        }
      },
      {
        "name": "HomeSwiper",
        "label": "HomeSwiper",
        "dir": "app/components/HomeSwiper",
        "type": "功能目录",
        "file": "app/components/HomeSwiper/index.js",
        "lines": 86,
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
            "react",
            "swiper",
            "enzyme"
          ],
          "elements": [
            "HomeSwiper"
          ],
          "props": [
            "changeRoute",
            "swiperList"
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
              "file": "app/components/HomeSwiper/index.js",
              "lines": 86
            },
            {
              "file": "app/components/HomeSwiper/tests/index.test.js",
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
        "lines": 109,
        "fileCount": 2,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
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
            "config",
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
              "lines": 109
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
              "file": "app/components/List/tests/index.test.js",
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
        "name": "Menu",
        "label": "菜单导航",
        "dir": "app/components/Menu",
        "type": "功能目录",
        "file": "app/components/Menu/Footer/index.js",
        "lines": 128,
        "fileCount": 7,
        "empty": "",
        "pattern": "dashboard",
        "patternLabel": "仪表盘",
        "confidence": 0.3,
        "columnCount": 0,
        "fieldCount": 4,
        "profile": {
          "exports": [
            "default"
          ],
          "imports": [
            "react",
            "prop-types",
            "react-router-redux",
            "styled-components",
            "react-redux",
            "config",
            "enzyme",
            "material-ui",
            "react-intl"
          ],
          "elements": [
            "Wrapper",
            "ImageContentDiv",
            "Footer",
            "Menu",
            "IconLocationOn",
            "FontIcon",
            "Paper",
            "BottomNavigation",
            "BottomNavigationItem"
          ],
          "props": [
            "changeRoute"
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
              "file": "app/components/Menu/Footer/index.js",
              "lines": 128
            },
            {
              "file": "app/components/Menu/Footer/index(old).js",
              "lines": 95
            },
            {
              "file": "app/components/Menu/index.js",
              "lines": 67
            },
            {
              "file": "app/components/Menu/Footer/foot.css",
              "lines": 59
            },
            {
              "file": "app/components/Menu/Footer/messages.js",
              "lines": 14
            },
            {
              "file": "app/components/Menu/Footer/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/components/Menu/MenuUI.js",
              "lines": 11
            },
            {
              "file": "app/components/Menu/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/components/Menu/Footer/images/page1@3x.png",
              "lines": 10
            },
            {
              "file": "app/components/Menu/Footer/images/stroke7Copy@3x.png",
              "lines": 10
            },
            {
              "file": "app/components/Menu/Footer/images/stroke7Copy@2x.png",
              "lines": 9
            },
            {
              "file": "app/components/Menu/Footer/images/fill97@3x.png",
              "lines": 8
            },
            {
              "file": "app/components/Menu/Footer/images/fill120@3x.png",
              "lines": 6
            },
            {
              "file": "app/components/Menu/Footer/images/fill92@2x.png",
              "lines": 6
            },
            {
              "file": "app/components/Menu/Footer/images/page1@2x.png",
              "lines": 6
            },
            {
              "file": "app/components/Menu/Footer/images/fill92@3x.png",
              "lines": 5
            },
            {
              "file": "app/components/Menu/Footer/images/fill97@2x.png",
              "lines": 5
            },
            {
              "file": "app/components/Menu/Footer/images/page1.png",
              "lines": 5
            },
            {
              "file": "app/components/Menu/Footer/images/stroke7Copy.png",
              "lines": 5
            },
            {
              "file": "app/components/Menu/Footer/images/fill120.png",
              "lines": 4
            },
            {
              "file": "app/components/Menu/Footer/images/fill97.png",
              "lines": 4
            },
            {
              "file": "app/components/Menu/index.css",
              "lines": 4
            },
            {
              "file": "app/components/Menu/Footer/images/fill120@2x.png",
              "lines": 3
            },
            {
              "file": "app/components/Menu/Footer/images/fill92.png",
              "lines": 3
            }
          ]
        }
      },
      {
        "name": "MyScroll",
        "label": "MyScroll",
        "dir": "app/components/MyScroll",
        "type": "功能目录",
        "file": "app/components/MyScroll/index.js",
        "lines": 164,
        "fileCount": 3,
        "empty": "",
        "pattern": "settings",
        "patternLabel": "设置配置",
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
            "iscroll",
            "enzyme",
            "react-intl"
          ],
          "elements": [
            "MyScroll"
          ],
          "props": [
            "loadTop",
            "wrapperId",
            "total",
            "pageSize"
          ],
          "state": [
            "curPageNO",
            "pageSize",
            "loadMsg",
            "loadTop"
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
              "file": "app/components/MyScroll/index.js",
              "lines": 164
            },
            {
              "file": "app/components/MyScroll/myScroll.scss",
              "lines": 14
            },
            {
              "file": "app/components/MyScroll/messages.js",
              "lines": 12
            },
            {
              "file": "app/components/MyScroll/tests/index.test.js",
              "lines": 11
            }
          ]
        }
      },
      {
        "name": "OrderAddress",
        "label": "订单管理",
        "dir": "app/components/OrderAddress",
        "type": "功能目录",
        "file": "app/components/OrderAddress/index.js",
        "lines": 37,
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
            "OrderAddress"
          ],
          "props": [
            "handleAddress",
            "userAddress"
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
              "file": "app/components/OrderAddress/index.js",
              "lines": 37
            },
            {
              "file": "app/components/OrderAddress/orderAddress.scss",
              "lines": 14
            },
            {
              "file": "app/components/OrderAddress/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/components/OrderAddress/images/location2@3x.png",
              "lines": 10
            },
            {
              "file": "app/components/OrderAddress/images/next@2x.png",
              "lines": 6
            },
            {
              "file": "app/components/OrderAddress/images/location2@2x.png",
              "lines": 5
            },
            {
              "file": "app/components/OrderAddress/images/next.png",
              "lines": 4
            },
            {
              "file": "app/components/OrderAddress/images/location2.png",
              "lines": 3
            },
            {
              "file": "app/components/OrderAddress/images/next@3x.png",
              "lines": 3
            }
          ]
        }
      },
      {
        "name": "OrderCoupon",
        "label": "订单管理",
        "dir": "app/components/OrderCoupon",
        "type": "功能目录",
        "file": "app/components/OrderCoupon/index.js",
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
            "enzyme"
          ],
          "elements": [
            "OrderCoupon"
          ],
          "props": [
            "chooseCoupon",
            "coupon"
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
              "file": "app/components/OrderCoupon/index.js",
              "lines": 33
            },
            {
              "file": "app/components/OrderCoupon/orderCoupon.scss",
              "lines": 12
            },
            {
              "file": "app/components/OrderCoupon/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/components/OrderCoupon/images/next@2x.png",
              "lines": 6
            },
            {
              "file": "app/components/OrderCoupon/images/next.png",
              "lines": 4
            },
            {
              "file": "app/components/OrderCoupon/images/next@3x.png",
              "lines": 3
            }
          ]
        }
      },
      {
        "name": "OrderMessage",
        "label": "订单管理",
        "dir": "app/components/OrderMessage",
        "type": "功能目录",
        "file": "app/components/OrderMessage/index.js",
        "lines": 37,
        "fileCount": 2,
        "empty": "",
        "pattern": "form-editor",
        "patternLabel": "表单编辑",
        "confidence": 0.3,
        "columnCount": 0,
        "fieldCount": 1,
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
            "OrderMessage"
          ],
          "props": [
            "getOrderMessage"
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
              "file": "app/components/OrderMessage/index.js",
              "lines": 37
            },
            {
              "file": "app/components/OrderMessage/tests/index.test.js",
              "lines": 11
            }
          ]
        }
      },
      {
        "name": "OrderSubtotal",
        "label": "订单管理",
        "dir": "app/components/OrderSubtotal",
        "type": "功能目录",
        "file": "app/components/OrderSubtotal/index.js",
        "lines": 28,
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
            "OrderSubtotal"
          ],
          "props": [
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
          "assets": [],
          "dirFiles": [
            {
              "file": "app/components/OrderSubtotal/index.js",
              "lines": 28
            },
            {
              "file": "app/components/OrderSubtotal/tests/index.test.js",
              "lines": 11
            }
          ]
        }
      },
      {
        "name": "OrderVirtualSendType",
        "label": "订单管理",
        "dir": "app/components/OrderVirtualSendType",
        "type": "功能目录",
        "file": "app/components/OrderVirtualSendType/index.js",
        "lines": 34,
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
            "OrderVirtualSendType"
          ],
          "props": [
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
          "assets": [],
          "dirFiles": [
            {
              "file": "app/components/OrderVirtualSendType/index.js",
              "lines": 34
            },
            {
              "file": "app/components/OrderVirtualSendType/tests/index.test.js",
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
        "name": "Pay",
        "label": "Pay",
        "dir": "app/components/Pay",
        "type": "功能目录",
        "file": "app/components/Pay/index.js",
        "lines": 114,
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
            "react",
            "styled-components",
            "enzyme"
          ],
          "elements": [
            "Pay"
          ],
          "props": [
            "payType",
            "choosePay",
            "money"
          ],
          "state": [
            "payType",
            "nextBtn"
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
              "file": "app/components/Pay/index.js",
              "lines": 114
            },
            {
              "file": "app/components/Pay/pay.scss",
              "lines": 25
            },
            {
              "file": "app/components/Pay/images/weChatPay@3x.png",
              "lines": 20
            },
            {
              "file": "app/components/Pay/images/alipay@2x.png",
              "lines": 18
            },
            {
              "file": "app/components/Pay/images/alipay@3x.png",
              "lines": 16
            },
            {
              "file": "app/components/Pay/images/weChatPay@2x.png",
              "lines": 14
            },
            {
              "file": "app/components/Pay/images/weChatPay.png",
              "lines": 11
            },
            {
              "file": "app/components/Pay/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/components/Pay/images/alipay.png",
              "lines": 9
            }
          ]
        }
      },
      {
        "name": "ProductListSearch",
        "label": "列表页",
        "dir": "app/components/ProductListSearch",
        "type": "功能目录",
        "file": "app/components/ProductListSearch/index.js",
        "lines": 198,
        "fileCount": 3,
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
            "react-router-redux",
            "react-redux",
            "config",
            "enzyme",
            "react-intl"
          ],
          "elements": [
            "ProductList"
          ],
          "props": [
            "list"
          ],
          "state": [
            "priceSort",
            "newproduct",
            "product",
            "buys",
            "comments",
            "cash",
            "clickName"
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
              "file": "app/components/ProductListSearch/index.js",
              "lines": 198
            },
            {
              "file": "app/components/ProductListSearch/product.scss",
              "lines": 111
            },
            {
              "file": "app/components/ProductListSearch/product.css",
              "lines": 78
            },
            {
              "file": "app/components/ProductListSearch/messages.js",
              "lines": 36
            },
            {
              "file": "app/components/ProductListSearch/img/Fill 19@2x.png",
              "lines": 11
            },
            {
              "file": "app/components/ProductListSearch/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/components/ProductListSearch/img/Fill 19@3x.png",
              "lines": 7
            },
            {
              "file": "app/components/ProductListSearch/img/fill19@3x.png",
              "lines": 7
            },
            {
              "file": "app/components/ProductListSearch/img/Fill 19.png",
              "lines": 5
            },
            {
              "file": "app/components/ProductListSearch/img/fill19@2x.png",
              "lines": 4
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
        "name": "ShopItem",
        "label": "ShopItem",
        "dir": "app/components/ShopItem",
        "type": "功能目录",
        "file": "app/components/ShopItem/index.js",
        "lines": 58,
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
            "styled-components",
            "enzyme"
          ],
          "elements": [
            "ShopItem"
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
              "file": "app/components/ShopItem/index.js",
              "lines": 58
            },
            {
              "file": "app/components/ShopItem/tests/index.test.js",
              "lines": 11
            }
          ]
        }
      },
      {
        "name": "ShopList",
        "label": "列表页",
        "dir": "app/components/ShopList",
        "type": "功能目录",
        "file": "app/components/ShopList/index.js",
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
            "styled-components",
            "enzyme"
          ],
          "elements": [
            "ShopItem",
            "ShopList"
          ],
          "props": [
            "list"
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
              "file": "app/components/ShopList/index.js",
              "lines": 32
            },
            {
              "file": "app/components/ShopList/tests/index.test.js",
              "lines": 11
            }
          ]
        }
      },
      {
        "name": "SubHeader",
        "label": "SubHeader",
        "dir": "app/components/SubHeader",
        "type": "功能目录",
        "file": "app/components/SubHeader/index.js",
        "lines": 57,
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
            "react-router-redux",
            "config",
            "enzyme"
          ],
          "elements": [
            "SubHeader"
          ],
          "props": [
            "callback",
            "backUrl",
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
              "file": "app/components/SubHeader/index.js",
              "lines": 57
            },
            {
              "file": "app/components/SubHeader/subHeader.scss",
              "lines": 17
            },
            {
              "file": "app/components/SubHeader/tests/index.test.js",
              "lines": 11
            }
          ]
        }
      },
      {
        "name": "Tab",
        "label": "Tab",
        "dir": "app/components/Tab",
        "type": "功能目录",
        "file": "app/components/Tab/index.js",
        "lines": 76,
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
            "react",
            "prop-types",
            "enzyme"
          ],
          "elements": [
            "Tab"
          ],
          "props": [
            "index",
            "tabIndex",
            "tabList",
            "type",
            "height",
            "bgColor"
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
              "file": "app/components/Tab/index.js",
              "lines": 76
            },
            {
              "file": "app/components/Tab/tab.css",
              "lines": 33
            },
            {
              "file": "app/components/Tab/tab.scss",
              "lines": 21
            },
            {
              "file": "app/components/Tab/tests/index.test.js",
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
        "name": "citylist",
        "label": "列表页",
        "dir": "app/components/citylist",
        "type": "功能目录",
        "file": "app/components/citylist/index.js",
        "lines": 75,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "CityLists"
          ],
          "imports": [
            "react",
            "react-dom",
            "react-redux",
            "react-helmet",
            "reselect"
          ],
          "elements": [],
          "props": [
            "citys"
          ],
          "state": [
            "display",
            "num"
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
              "file": "app/components/citylist/chengshi.css",
              "lines": 114
            },
            {
              "file": "app/components/citylist/index.js",
              "lines": 75
            },
            {
              "file": "app/components/citylist/citylist.css",
              "lines": 14
            }
          ]
        }
      }
    ],
    "pattern": "unknown",
    "patternLabel": "通用页面",
    "columns": [],
    "fields": [
      {
        "key": "f_1",
        "label": "首页",
        "type": "input"
      },
      {
        "key": "f_3",
        "label": "活动",
        "type": "input"
      },
      {
        "key": "f_4",
        "label": "经销商",
        "type": "input"
      },
      {
        "key": "f_5",
        "label": "我的",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "f_1",
        "label": "首页",
        "type": "input"
      },
      {
        "key": "f_3",
        "label": "活动",
        "type": "input"
      },
      {
        "key": "f_4",
        "label": "经销商",
        "type": "input"
      },
      {
        "key": "f_5",
        "label": "我的",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [],
    "profile": {
      "exports": [
        "default",
        "HtmlDocument",
        "CityLists"
      ],
      "imports": [
        "react",
        "enzyme",
        "styled-components",
        "prop-types",
        "config",
        "react-router-redux",
        "reselect",
        "react-redux",
        "antd-mobile",
        "react-intl",
        "components",
        "swiper",
        "material-ui",
        "iscroll",
        "react-helmet",
        "sinon",
        "react-dom"
      ],
      "elements": [
        "ArticleHeader",
        "BackToTop",
        "StyledButton",
        "Wrapper",
        "CarFooter",
        "CardItem",
        "CardList",
        "Copyright",
        "DealerList",
        "EmptyPage",
        "Footer",
        "Carousel",
        "HomePageSwiper",
        "HomeSwiper",
        "HtmlDocument",
        "IssueIcon",
        "ComponentToRender",
        "List",
        "ListItem",
        "Item",
        "Circle",
        "LoadingIndicator",
        "CirclePrimitive",
        "ImageContentDiv",
        "Menu",
        "IconLocationOn",
        "FontIcon",
        "Paper",
        "BottomNavigation",
        "BottomNavigationItem",
        "MyScroll",
        "OrderAddress"
      ],
      "props": [
        "config",
        "href",
        "onClick",
        "children",
        "handleRoute",
        "checkdata",
        "prodId",
        "title",
        "changeRoute",
        "curCity",
        "swiperList",
        "swiperJudge",
        "className",
        "src",
        "alt",
        "component",
        "items",
        "item",
        "rotate",
        "delay",
        "loadTop",
        "wrapperId",
        "total",
        "pageSize"
      ],
      "state": [
        "isShare",
        "isQqUcBrowser",
        "pointShare",
        "judge",
        "cardimg",
        "checkimg",
        "chekimg2",
        "edit",
        "editText",
        "data",
        "allSelect",
        "params",
        "prodId",
        "city",
        "currentPoint",
        "curPageNO",
        "pageSize",
        "loadMsg",
        "loadTop",
        "payType",
        "nextBtn",
        "priceSort",
        "newproduct",
        "product"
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
        "file": "app/components/ArticleHeader/index.js",
        "lines": 142
      },
      {
        "file": "app/components/ArticleHeader/articleHeader.scss",
        "lines": 121
      },
      {
        "file": "app/components/ArticleHeader/tests/index.test.js",
        "lines": 11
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
        "file": "app/components/CarFooter/index.js",
        "lines": 119
      },
      {
        "file": "app/components/CarFooter/messages.js",
        "lines": 23
      },
      {
        "file": "app/components/CarFooter/carFooter.scss",
        "lines": 15
      },
      {
        "file": "app/components/CarFooter/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/components/CardItem/index.js",
        "lines": 300
      },
      {
        "file": "app/components/CardItem/item.scss",
        "lines": 77
      },
      {
        "file": "app/components/CardItem/messages.js",
        "lines": 23
      },
      {
        "file": "app/components/CardItem/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/components/CardList/index.js",
        "lines": 242
      },
      {
        "file": "app/components/CardList/messages.js",
        "lines": 31
      },
      {
        "file": "app/components/CardList/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/components/CardList/item.scss",
        "lines": 9
      },
      {
        "file": "app/components/Copyright/index.js",
        "lines": 37
      },
      {
        "file": "app/components/Copyright/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/components/DealerList/index.js",
        "lines": 286
      },
      {
        "file": "app/components/DealerList/dealerList.scss",
        "lines": 75
      },
      {
        "file": "app/components/DealerList/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/components/EmptyPage/index.js",
        "lines": 30
      },
      {
        "file": "app/components/EmptyPage/emptypage.scss",
        "lines": 16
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
        "file": "app/components/Footer/index.js",
        "lines": 110
      },
      {
        "file": "app/components/Footer/footer.scss",
        "lines": 33
      },
      {
        "file": "app/components/Footer/messages.js",
        "lines": 33
      },
      {
        "file": "app/components/Footer/tests/index.test.js",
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
        "file": "app/components/H2/tests/index.test.js",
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
        "file": "app/components/Header/index.js",
        "lines": 83
      },
      {
        "file": "app/components/Header/header.scss",
        "lines": 73
      },
      {
        "file": "app/components/Header/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/components/HomePageSwiper/index.js",
        "lines": 103
      },
      {
        "file": "app/components/HomePageSwiper/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/components/HomeSwiper/index.js",
        "lines": 86
      },
      {
        "file": "app/components/HomeSwiper/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/components/HtmlDocument/index.js",
        "lines": 109
      },
      {
        "file": "app/components/HtmlDocument/tests/index.test.js",
        "lines": 36
      },
      {
        "file": "app/components/Img/tests/index.test.js",
        "lines": 45
      },
      {
        "file": "app/components/Img/index.js",
        "lines": 28
      },
      {
        "file": "app/components/IssueIcon/index.js",
        "lines": 21
      },
      {
        "file": "app/components/IssueIcon/tests/index.test.js",
        "lines": 14
      },
      {
        "file": "app/components/List/index.js",
        "lines": 36
      },
      {
        "file": "app/components/ListItem/tests/Item.test.js",
        "lines": 28
      },
      {
        "file": "app/components/LoadingIndicator/Circle.js",
        "lines": 54
      },
      {
        "file": "app/components/Menu/Footer/index.js",
        "lines": 128
      },
      {
        "file": "app/components/MyScroll/index.js",
        "lines": 164
      },
      {
        "file": "app/components/OrderAddress/index.js",
        "lines": 37
      },
      {
        "file": "app/components/OrderCoupon/index.js",
        "lines": 33
      },
      {
        "file": "app/components/OrderMessage/index.js",
        "lines": 37
      },
      {
        "file": "app/components/OrderSubtotal/index.js",
        "lines": 28
      },
      {
        "file": "app/components/OrderVirtualSendType/index.js",
        "lines": 34
      },
      {
        "file": "app/components/PageTitle/index.js",
        "lines": 33
      },
      {
        "file": "app/components/Pay/index.js",
        "lines": 114
      },
      {
        "file": "app/components/ProductListSearch/index.js",
        "lines": 198
      },
      {
        "file": "app/components/ProgressBar/tests/ProgressBar.test.js",
        "lines": 172
      },
      {
        "file": "app/components/ShopItem/index.js",
        "lines": 58
      },
      {
        "file": "app/components/ShopList/index.js",
        "lines": 32
      },
      {
        "file": "app/components/SubHeader/index.js",
        "lines": 57
      },
      {
        "file": "app/components/Tab/index.js",
        "lines": 76
      },
      {
        "file": "app/components/Toggle/index.js",
        "lines": 38
      },
      {
        "file": "app/components/ToggleOption/tests/index.test.js",
        "lines": 33
      },
      {
        "file": "app/components/citylist/chengshi.css",
        "lines": 114
      }
    ],
    "confidence": 0.01
  },
  {
    "key": "SEO::app/containers/HomePage",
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
        "file": "app/containers/HomePage/index.js",
        "lines": 555,
        "fileCount": 7,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "HomePage",
            "DEFAULT_ACTION",
            "LOAD_API_SWIPE_ACTION",
            "LOAD_API_SWIPE_DONE_ACTION",
            "LOAD_API_BANNER_ACTION",
            "LOAD_API_BANNER_DONE_ACTION",
            "LOAD_API_TOPSALES_ACTION",
            "LOAD_API_TOPSALES_DONE_ACTION",
            "LOAD_API_ERROR_ACTION",
            "LOAD_SHOPCART_COUNT",
            "GET_SHOPCART_COUNT",
            "LOCATION_ACTION",
            "LOCATION_DONE_ACTION",
            "HOME_CARLIST_ACTION",
            "HOME_CARLIST_DONE_ACTION",
            "HOME_INSURANCE_ACTION",
            "HOME_INSURANCE_DONE_ACTION",
            "swipeSaga",
            "bannerSaga",
            "topSalesSaga",
            "loadShopCarCount",
            "locationDataSaga",
            "getDataJson",
            "defaultSaga"
          ],
          "imports": [
            "react",
            "prop-types",
            "react-redux",
            "react-router-redux",
            "reselect",
            "components",
            "antd-mobile",
            "config",
            "redux-saga",
            "react-intl",
            "immutable"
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
              "file": "app/containers/HomePage/index.js",
              "lines": 555
            },
            {
              "file": "app/containers/HomePage/homePage.scss",
              "lines": 204
            },
            {
              "file": "app/containers/HomePage/sagas.js",
              "lines": 131
            },
            {
              "file": "app/containers/HomePage/actions.js",
              "lines": 126
            },
            {
              "file": "app/containers/HomePage/messages.js",
              "lines": 98
            },
            {
              "file": "app/containers/HomePage/reducer.js",
              "lines": 83
            },
            {
              "file": "app/containers/HomePage/selectors.js",
              "lines": 64
            },
            {
              "file": "app/containers/HomePage/constants.js",
              "lines": 26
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
        "DEFAULT_ACTION",
        "LOAD_API_SWIPE_ACTION",
        "LOAD_API_SWIPE_DONE_ACTION",
        "LOAD_API_BANNER_ACTION",
        "LOAD_API_BANNER_DONE_ACTION",
        "LOAD_API_TOPSALES_ACTION",
        "LOAD_API_TOPSALES_DONE_ACTION",
        "LOAD_API_ERROR_ACTION",
        "LOAD_SHOPCART_COUNT",
        "GET_SHOPCART_COUNT",
        "LOCATION_ACTION",
        "LOCATION_DONE_ACTION",
        "HOME_CARLIST_ACTION",
        "HOME_CARLIST_DONE_ACTION",
        "HOME_INSURANCE_ACTION",
        "HOME_INSURANCE_DONE_ACTION",
        "swipeSaga",
        "bannerSaga",
        "topSalesSaga",
        "loadShopCarCount",
        "locationDataSaga",
        "getDataJson",
        "defaultSaga"
      ],
      "imports": [
        "react",
        "prop-types",
        "react-redux",
        "react-router-redux",
        "reselect",
        "components",
        "antd-mobile",
        "config",
        "redux-saga",
        "react-intl",
        "immutable"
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
        "file": "app/containers/HomePage/index.js",
        "lines": 555
      },
      {
        "file": "app/containers/HomePage/homePage.scss",
        "lines": 204
      },
      {
        "file": "app/containers/HomePage/sagas.js",
        "lines": 131
      },
      {
        "file": "app/containers/HomePage/actions.js",
        "lines": 126
      },
      {
        "file": "app/containers/HomePage/messages.js",
        "lines": 98
      },
      {
        "file": "app/containers/HomePage/reducer.js",
        "lines": 83
      },
      {
        "file": "app/containers/HomePage/selectors.js",
        "lines": 64
      },
      {
        "file": "app/containers/HomePage/constants.js",
        "lines": 26
      }
    ],
    "confidence": 0
  },
  {
    "key": "SEO::app/containers/LocaleToggle",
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
    "key": "SEO::app/containers/VolkSwagens",
    "label": "VolkSwagens",
    "name": "app/containers/VolkSwagens",
    "page": {
      "path": "/volkswagens",
      "rawPath": "/volkswagens",
      "name": "VolkSwagens",
      "kind": "other",
      "dir": "app/containers/VolkSwagens",
      "from": "dir",
      "content": {
        "labels": [],
        "stateKeys": [
          "car"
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
        "name": "VolkSwagens",
        "label": "VolkSwagens",
        "dir": "app/containers/VolkSwagens",
        "type": "功能目录",
        "file": "app/containers/VolkSwagens/index.js",
        "lines": 235,
        "fileCount": 7,
        "empty": "",
        "pattern": "detail",
        "patternLabel": "详情页",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "VolkSwagens",
            "DEFAULT_ACTION",
            "default",
            "selectVolkSwagensDomain"
          ],
          "imports": [
            "react",
            "prop-types",
            "react-router-redux",
            "react-redux",
            "reselect",
            "enzyme",
            "react-intl",
            "immutable"
          ],
          "elements": [
            "VolkSwagens"
          ],
          "props": [
            "location"
          ],
          "state": [
            "detail",
            "carmsg"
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
              "file": "app/containers/VolkSwagens/index.js",
              "lines": 235
            },
            {
              "file": "app/containers/VolkSwagens/style.scss",
              "lines": 215
            },
            {
              "file": "app/containers/VolkSwagens/messages.js",
              "lines": 42
            },
            {
              "file": "app/containers/VolkSwagens/selectors.js",
              "lines": 26
            },
            {
              "file": "app/containers/VolkSwagens/reducer.js",
              "lines": 24
            },
            {
              "file": "app/containers/VolkSwagens/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/VolkSwagens/actions.js",
              "lines": 16
            },
            {
              "file": "app/containers/VolkSwagens/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/VolkSwagens/sagas.js",
              "lines": 12
            },
            {
              "file": "app/containers/VolkSwagens/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/VolkSwagens/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/VolkSwagens/tests/reducer.test.js",
              "lines": 10
            },
            {
              "file": "app/containers/VolkSwagens/constants.js",
              "lines": 8
            }
          ]
        }
      }
    ],
    "pattern": "detail",
    "patternLabel": "详情页",
    "columns": [],
    "fields": [],
    "filters": [],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [],
    "profile": {
      "exports": [
        "VolkSwagens",
        "DEFAULT_ACTION",
        "default",
        "selectVolkSwagensDomain"
      ],
      "imports": [
        "react",
        "prop-types",
        "react-router-redux",
        "react-redux",
        "reselect",
        "enzyme",
        "react-intl",
        "immutable"
      ],
      "elements": [
        "VolkSwagens"
      ],
      "props": [
        "location"
      ],
      "state": [
        "detail",
        "carmsg"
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
        "file": "app/containers/VolkSwagens/index.js",
        "lines": 235
      },
      {
        "file": "app/containers/VolkSwagens/style.scss",
        "lines": 215
      },
      {
        "file": "app/containers/VolkSwagens/messages.js",
        "lines": 42
      },
      {
        "file": "app/containers/VolkSwagens/selectors.js",
        "lines": 26
      },
      {
        "file": "app/containers/VolkSwagens/reducer.js",
        "lines": 24
      },
      {
        "file": "app/containers/VolkSwagens/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/VolkSwagens/actions.js",
        "lines": 16
      },
      {
        "file": "app/containers/VolkSwagens/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/VolkSwagens/sagas.js",
        "lines": 12
      },
      {
        "file": "app/containers/VolkSwagens/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/VolkSwagens/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/VolkSwagens/tests/reducer.test.js",
        "lines": 10
      },
      {
        "file": "app/containers/VolkSwagens/constants.js",
        "lines": 8
      }
    ],
    "confidence": 0
  },
  {
    "key": "SEO::Changelog.md",
    "label": "源码档案",
    "name": "源码档案",
    "page": null,
    "modules": [
      {
        "name": "containers",
        "label": "containers",
        "dir": "app/containers",
        "type": "功能目录",
        "file": "app/containers/Order/index.js",
        "lines": 614,
        "fileCount": 7,
        "empty": "",
        "pattern": "detail",
        "patternLabel": "详情页",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Order",
            "ProductDetail",
            "HomePage",
            "CarLists",
            "ChangeCity",
            "Distributor",
            "VolkSwagens"
          ],
          "imports": [
            "react",
            "react-router-redux",
            "react-redux",
            "reselect",
            "antd-mobile",
            "config",
            "prop-types",
            "components",
            "react-helmet",
            "react-web-tabs",
            "react-intl",
            "containers",
            "react-dom",
            "react-router"
          ],
          "elements": [
            "LoadingIndicator"
          ],
          "props": [
            "changeRoute",
            "params",
            "getProductView",
            "TopSalesResult",
            "getTopSalesData",
            "LocationCity",
            "locationCityData",
            "CarList",
            "loadCarList",
            "InsuranceList",
            "loadInsurance",
            "ChangeCity",
            "getCityData",
            "HotCity",
            "hotCityData",
            "pushUrlAction",
            "distributorData",
            "clearStore",
            "location"
          ],
          "state": [
            "remarkText",
            "edit",
            "onOff",
            "arr",
            "titTxt",
            "arr1",
            "detail",
            "carmsg"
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
              "file": "app/containers/Order/index.js",
              "lines": 614
            },
            {
              "file": "app/containers/ProductDetail/index.js",
              "lines": 614
            },
            {
              "file": "app/containers/HomePage/index.js",
              "lines": 555
            },
            {
              "file": "app/containers/CarLists/index.js",
              "lines": 542
            },
            {
              "file": "app/containers/ChangeCity/index.js",
              "lines": 271
            },
            {
              "file": "app/containers/Distributor/index.js",
              "lines": 237
            },
            {
              "file": "app/containers/VolkSwagens/index.js",
              "lines": 235
            },
            {
              "file": "app/containers/ProductDetail/messages.js",
              "lines": 215
            },
            {
              "file": "app/containers/VolkSwagens/style.scss",
              "lines": 215
            },
            {
              "file": "app/containers/HomePage/homePage.scss",
              "lines": 204
            },
            {
              "file": "app/containers/Campaign/TemplateShopFive/index.js",
              "lines": 203
            },
            {
              "file": "app/containers/AliPayInWeiXin/aliPayInWeixin.js",
              "lines": 185
            },
            {
              "file": "app/containers/ProductDetail/productDetail.scss",
              "lines": 185
            },
            {
              "file": "app/containers/PayType/index.js",
              "lines": 180
            },
            {
              "file": "app/containers/Distributor/DistributorTop/index.js",
              "lines": 172
            },
            {
              "file": "app/containers/Order/order.scss",
              "lines": 170
            },
            {
              "file": "app/containers/CarLists/messages.js",
              "lines": 162
            },
            {
              "file": "app/containers/Order/messages.js",
              "lines": 158
            },
            {
              "file": "app/containers/MapDistributor/index.js",
              "lines": 156
            },
            {
              "file": "app/containers/ShoppingCard/index.js",
              "lines": 146
            },
            {
              "file": "app/containers/Search/search.css",
              "lines": 145
            },
            {
              "file": "app/containers/ChangeCity/changecity.scss",
              "lines": 141
            },
            {
              "file": "app/containers/Search/index.js",
              "lines": 140
            },
            {
              "file": "app/containers/Campaign/index.js",
              "lines": 139
            },
            {
              "file": "app/containers/ChangeCity/chengshi.css",
              "lines": 131
            },
            {
              "file": "app/containers/HomePage/sagas.js",
              "lines": 131
            },
            {
              "file": "app/containers/Article/index.js",
              "lines": 127
            },
            {
              "file": "app/containers/HomePage/actions.js",
              "lines": 126
            },
            {
              "file": "app/containers/ShoppingCard/sagas.js",
              "lines": 120
            },
            {
              "file": "app/containers/MapDistributor/mapDistributor.scss",
              "lines": 119
            },
            {
              "file": "app/containers/DealerIntroduction/DealerIntList/index.js",
              "lines": 114
            },
            {
              "file": "app/containers/Campaign/PromotionShopItem/index.js",
              "lines": 112
            },
            {
              "file": "app/containers/PaySucceed/index.js",
              "lines": 111
            },
            {
              "file": "app/containers/ProductListsSearch/index.js",
              "lines": 109
            },
            {
              "file": "app/containers/DealerIntroduction/sagas.js",
              "lines": 105
            },
            {
              "file": "app/containers/ProductLists/index.js",
              "lines": 100
            },
            {
              "file": "app/containers/Distributor/DistributorList/index.js",
              "lines": 98
            },
            {
              "file": "app/containers/HomePage/messages.js",
              "lines": 98
            },
            {
              "file": "app/containers/CouponCenter/index.js",
              "lines": 97
            },
            {
              "file": "app/containers/DealerIntroduction/index.js",
              "lines": 96
            }
          ]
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
        "lines": 435,
        "fileCount": 1,
        "empty": "",
        "pattern": "list",
        "patternLabel": "卡片列表",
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
            "config"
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
        "file": "app/translations/zh.js",
        "lines": 925,
        "fileCount": 2,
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
          "dirFiles": [
            {
              "file": "app/translations/zh.js",
              "lines": 925
            },
            {
              "file": "app/translations/en.js",
              "lines": 921
            },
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
        "lines": 113,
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
            "react-router",
            "config",
            "babel-polyfill",
            "!file-loader?name=[name].[ext]!.",
            "file-loader?name=[name].[ext]!.",
            "sanitize.css",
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
              "lines": 153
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
              "file": "internals/webpack/webpack.ssr.babel.js",
              "lines": 87
            },
            {
              "file": "internals/templates/utils/asyncInjectors.js",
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
              "file": "internals/generators/component/index.js",
              "lines": 76
            },
            {
              "file": "internals/templates/utils/tests/monitorSagas.test.js",
              "lines": 72
            },
            {
              "file": "internals/generators/container/class.js.hbs",
              "lines": 66
            },
            {
              "file": "internals/templates/app.js",
              "lines": 65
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
              "file": "internals/webpack/webpack.prod.babel.js",
              "lines": 62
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
              "file": "internals/templates/reducers.js",
              "lines": 50
            },
            {
              "file": "internals/scripts/dependencies.js",
              "lines": 48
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
        "name": "MenuUI",
        "label": "菜单导航",
        "dir": "app/components/Menu/MenuUI.js",
        "type": "自研组件",
        "file": "app/components/Menu/MenuUI.js",
        "lines": 11,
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
        "name": "server",
        "label": "server",
        "dir": "server",
        "type": "子工程",
        "file": "server/index.js",
        "lines": 62,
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
            "fs",
            "ngrok",
            "path",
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
              "file": "server/retdata.json",
              "lines": 103
            },
            {
              "file": "server/common.js",
              "lines": 73
            },
            {
              "file": "server/devRenderService.js",
              "lines": 67
            },
            {
              "file": "server/index.js",
              "lines": 62
            },
            {
              "file": "server/middlewares/addDevMiddlewares.js",
              "lines": 59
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
              "file": "server/index.js.rej",
              "lines": 10
            },
            {
              "file": "server/middlewares/dllPlugin.js",
              "lines": 4
            },
            {
              "file": "server/port.js",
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
        "file-loader?name=[name].[ext]!.",
        "sanitize.css",
        "antd",
        "flex.css",
        "enzyme",
        "htmlescape",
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
      "elements": [],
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
      "assets": []
    },
    "files": [
      {
        "file": "app/containers/Order/index.js",
        "lines": 614
      },
      {
        "file": "app/containers/ProductDetail/index.js",
        "lines": 614
      },
      {
        "file": "app/containers/HomePage/index.js",
        "lines": 555
      },
      {
        "file": "app/containers/CarLists/index.js",
        "lines": 542
      },
      {
        "file": "app/containers/ChangeCity/index.js",
        "lines": 271
      },
      {
        "file": "app/containers/Distributor/index.js",
        "lines": 237
      },
      {
        "file": "app/containers/VolkSwagens/index.js",
        "lines": 235
      },
      {
        "file": "app/containers/ProductDetail/messages.js",
        "lines": 215
      },
      {
        "file": "app/containers/VolkSwagens/style.scss",
        "lines": 215
      },
      {
        "file": "app/containers/HomePage/homePage.scss",
        "lines": 204
      },
      {
        "file": "app/containers/Campaign/TemplateShopFive/index.js",
        "lines": 203
      },
      {
        "file": "app/containers/AliPayInWeiXin/aliPayInWeixin.js",
        "lines": 185
      },
      {
        "file": "app/containers/ProductDetail/productDetail.scss",
        "lines": 185
      },
      {
        "file": "app/containers/PayType/index.js",
        "lines": 180
      },
      {
        "file": "app/containers/Distributor/DistributorTop/index.js",
        "lines": 172
      },
      {
        "file": "app/containers/Order/order.scss",
        "lines": 170
      },
      {
        "file": "app/containers/CarLists/messages.js",
        "lines": 162
      },
      {
        "file": "app/containers/Order/messages.js",
        "lines": 158
      },
      {
        "file": "app/containers/MapDistributor/index.js",
        "lines": 156
      },
      {
        "file": "app/containers/ShoppingCard/index.js",
        "lines": 146
      },
      {
        "file": "app/containers/Search/search.css",
        "lines": 145
      },
      {
        "file": "app/containers/ChangeCity/changecity.scss",
        "lines": 141
      },
      {
        "file": "app/containers/Search/index.js",
        "lines": 140
      },
      {
        "file": "app/containers/Campaign/index.js",
        "lines": 139
      },
      {
        "file": "app/containers/ChangeCity/chengshi.css",
        "lines": 131
      },
      {
        "file": "app/containers/HomePage/sagas.js",
        "lines": 131
      },
      {
        "file": "app/containers/Article/index.js",
        "lines": 127
      },
      {
        "file": "app/containers/HomePage/actions.js",
        "lines": 126
      },
      {
        "file": "app/containers/ShoppingCard/sagas.js",
        "lines": 120
      },
      {
        "file": "app/containers/MapDistributor/mapDistributor.scss",
        "lines": 119
      },
      {
        "file": "app/containers/DealerIntroduction/DealerIntList/index.js",
        "lines": 114
      },
      {
        "file": "app/containers/Campaign/PromotionShopItem/index.js",
        "lines": 112
      },
      {
        "file": "app/containers/PaySucceed/index.js",
        "lines": 111
      },
      {
        "file": "app/containers/ProductListsSearch/index.js",
        "lines": 109
      },
      {
        "file": "app/containers/DealerIntroduction/sagas.js",
        "lines": 105
      },
      {
        "file": "app/containers/ProductLists/index.js",
        "lines": 100
      },
      {
        "file": "app/containers/Distributor/DistributorList/index.js",
        "lines": 98
      },
      {
        "file": "app/containers/HomePage/messages.js",
        "lines": 98
      },
      {
        "file": "app/containers/CouponCenter/index.js",
        "lines": 97
      },
      {
        "file": "app/containers/DealerIntroduction/index.js",
        "lines": 96
      },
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
      },
      {
        "file": "app/translations/zh.js",
        "lines": 925
      },
      {
        "file": "app/translations/en.js",
        "lines": 921
      },
      {
        "file": "app/translations/de.json",
        "lines": 35
      },
      {
        "file": "app/translations/en.json",
        "lines": 35
      },
      {
        "file": "app/containers/AppRoot/index.js",
        "lines": 32
      },
      {
        "file": "app/containers/AppRoot/tests/index.test.js",
        "lines": 21
      },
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
        "lines": 153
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
        "file": "internals/webpack/webpack.ssr.babel.js",
        "lines": 87
      }
    ],
    "confidence": 0,
    "aliases": [
      {
        "key": "SEO::Changelog.md",
        "name": "源码与文档",
        "label": "源码与文档",
        "path": "",
        "dir": "",
        "modules": 4
      },
      {
        "key": "SEO::Button",
        "name": "Button",
        "label": "Button",
        "path": "",
        "dir": "",
        "modules": 3
      },
      {
        "key": "SEO::ProgressBar",
        "name": "ProgressBar",
        "label": "ProgressBar",
        "path": "",
        "dir": "",
        "modules": 2
      },
      {
        "key": "SEO::internals/templates/containers/App",
        "name": "internals/templates/containers/App",
        "label": "App",
        "path": "/app",
        "dir": "internals/templates/containers/App",
        "modules": 1
      },
      {
        "key": "SEO::app/containers/AppRoot",
        "name": "app/containers/AppRoot",
        "label": "AppRoot",
        "path": "/approot",
        "dir": "app/containers/AppRoot",
        "modules": 1
      },
      {
        "key": "SEO::internals",
        "name": "internals",
        "label": "internals",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "SEO::app/containers/LanguageProvider",
        "name": "app/containers/LanguageProvider",
        "label": "LanguageProvider",
        "path": "/languageprovider",
        "dir": "app/containers/LanguageProvider",
        "modules": 1
      },
      {
        "key": "SEO::List",
        "name": "List",
        "label": "List",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "SEO::ListItem",
        "name": "ListItem",
        "label": "ListItem",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "SEO::LoadingIndicator",
        "name": "LoadingIndicator",
        "label": "LoadingIndicator",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "SEO::Menu",
        "name": "Menu",
        "label": "Menu",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "SEO::server",
        "name": "server",
        "label": "server",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "SEO::static-pages.js",
        "name": "static-pages.js",
        "label": "static-pages.js",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "SEO::Toggle",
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
export const SEO_BY_PATTERN = SEO_DOMAINS.reduce((acc, d) => {
  const key = d.patternLabel || '通用页面'
  if (!acc[key]) acc[key] = []
  acc[key].push(d)
  return acc
}, {})

/** 查单个业务域（按 key） */
export function SEO_findDomain(key) {
  return SEO_DOMAINS.find((d) => d.key === key) || null
}

export default {
  project: SEO_PROJECT,
  domains: SEO_DOMAINS,
  byPattern: SEO_BY_PATTERN,
}
