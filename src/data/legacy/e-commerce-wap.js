/**
 * data/legacy/e-commerce-wap.js · e-commerce-wap 存量功能内容层
 * ===============================================================
 * 脱敏重实现自存量项目 e-commerce-wap（React / Webpack / Express / 二维码）。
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
export const ECOMMERCEWAP_PROJECT = {
  name: "e-commerce-wap",
  slug: "e-commerce-wap",
  stack: ["React","Webpack","Express","二维码"],
  source: "volks",
  sourceLabel: "Volks 素材库",
  description: "A car e-commerce platform for svw by sx",
  domainCount: 36,
  moduleCount: 154,
}

/** 业务域清单：每个域是一张能筛选、能增删改的表 */
export const ECOMMERCEWAP_DOMAINS = [
  {
    "key": "e-commerce-wap::app/containers/Refundlist",
    "label": "退款退货",
    "name": "退款退货",
    "page": {
      "path": "/applyrefund",
      "rawPath": "/applyrefund",
      "name": "ApplyRefunds",
      "kind": "order",
      "dir": "app/containers/ApplyRefunds",
      "from": "route",
      "content": {
        "labels": [
          "退款列表",
          "退货列表",
          "退货退款",
          "没有退款商品",
          "没有退货商品",
          "添加快递信息",
          "订单编号",
          "退款编号",
          "退款金额",
          "单价",
          "申请退款",
          "买家申请退款",
          "商家处理退款申请",
          "商家审核，退款完成",
          "请填写退款申请",
          "退款原因",
          "(退货金额≤",
          "退款说明",
          "上传凭证",
          "(文件大小不超过5M,上传图片不能多于4张)",
          "确认提交",
          "原因说明不能大于200字",
          "请选择退款原因",
          "上传文件不得超过5M!",
          "请完善退款信息",
          "请稍等，图片正在上传中",
          "字数超过两百个！",
          "取消",
          "确定",
          "多拍/拍错/不想要",
          "未按预定时间发货",
          "快递无跟踪记录",
          "空包裹/少货",
          "其它",
          "申请退货",
          "买家申请退货",
          "商家处理退货申请",
          "商家审核，退货完成",
          "请填写退货申请",
          "退货原因",
          "退货数量",
          "(退货数量≥1)",
          "退货说明",
          "请选择退货原因",
          "请完善退货信息",
          "型号拍错/不喜欢/效果差",
          "卖家发错货",
          "与商品描述不符",
          "质量问题",
          "收到商品少件或破损",
          "退款状态",
          "退款详情",
          "商家备注",
          "暂无",
          "审核状态",
          "商家退款处理",
          "图片凭证",
          "退货编号",
          "退货详情"
        ],
        "stateKeys": [
          "kuanResult",
          "kuanResult.res",
          "huoResult",
          "huoResult.res",
          "res",
          "err",
          "tabList",
          "tabId",
          "postResult",
          "postResult.logState",
          "logState",
          "rs",
          "upload",
          "flag",
          "files",
          "judge",
          "cash",
          "isShow",
          "submit",
          "orderItemId",
          "orderId",
          "reason",
          "refund",
          "num",
          "personreason",
          "img",
          "msg",
          "label",
          "value",
          "reasons",
          "rcontent",
          "modal1",
          "imageUpload",
          "orderNum",
          "count",
          "RefundDetail",
          "RefundDetail.res",
          "prodid",
          "sellerState",
          "refundState"
        ],
        "actions": [
          "DEFAULT_ACTION",
          "KUAN_ACTION",
          "KUAN_DONE_ACTION",
          "HUO_ACTION",
          "HUO_DONE_ACTION",
          "REFUND_ERROR",
          "POST_APPLYREFUND_ACTION",
          "POST_APPLYREFUND_DONE_ACTION",
          "POST_APPLYREFUND__ERROR_ACTION",
          "POST_APPLYRETURN_ACTION",
          "POST_APPLYRETURN_DONE_ACTION",
          "POST_APPLYRETURN__ERROR_ACTION",
          "REFUNDDETAIL_ACTION",
          "REFUNDDETAIL_DONE_ACTION",
          "PUSH_ACTION",
          "REFUNDDETAIL_ERROR_ACTION",
          "RETURNDETAIL_ACTION",
          "RETURNDETAIL_DONE_ACTION",
          "RETURNDETAIL_ERROR_ACTION"
        ],
        "enums": [
          "RESETACTION"
        ],
        "actionFns": [
          "defaultAction",
          "kuanAction",
          "kuanDoneAction",
          "huoAction",
          "huoDoneAction",
          "refundError",
          "PostApplyRefundAction",
          "PostApplyRefundDoneAction",
          "PostApplyRefundErrorAction",
          "PostApplyReturnDoneAction",
          "PostApplyReturnAction",
          "PostApplyReturnErrorAction",
          "pushRdetailAction",
          "refunddetail_Action",
          "refunddetail_done_Action",
          "refunddetail_error_Action",
          "resetAction",
          "pushReturndAction",
          "returndetail_Action",
          "returndetail_done_Action",
          "returndetail_error_Action"
        ],
        "components": [
          {
            "name": "LoadingIndicator",
            "from": "../../components/LoadingIndicator"
          },
          {
            "name": "Tab",
            "from": "../../components/Tab"
          },
          {
            "name": "SubHeader",
            "from": "../../components/SubHeader"
          },
          {
            "name": "PageTitle",
            "from": "../../components/PageTitle"
          },
          {
            "name": "Constant",
            "from": "../../config/CONSTANT"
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
        "name": "Refundlist",
        "label": "列表页",
        "dir": "app/containers/Refundlist",
        "type": "功能目录",
        "file": "app/containers/Refundlist/index.js",
        "lines": 269,
        "fileCount": 7,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 4,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Refundlist",
            "DEFAULT_ACTION",
            "KUAN_ACTION",
            "KUAN_DONE_ACTION",
            "HUO_ACTION",
            "HUO_DONE_ACTION",
            "REFUND_ERROR",
            "ShoppingCard",
            "defaultAction",
            "kuanAction",
            "kuanDoneAction",
            "huoAction",
            "huoDoneAction",
            "refundError",
            "kuanSaga",
            "huoSaga",
            "getDataJson",
            "defaultSaga",
            "default"
          ],
          "imports": [
            "react",
            "react-redux",
            "reselect",
            "react-router",
            "react-router-redux",
            "config",
            "enzyme",
            "components",
            "react-intl",
            "redux-saga"
          ],
          "elements": [
            "Refundlist",
            "SubHeader",
            "CardList",
            "CarFooter"
          ],
          "props": [
            "getCardList",
            "changeStatus",
            "veryBuyNum",
            "addMsg",
            "ShoppingCards"
          ],
          "state": [
            "tabList",
            "tabId"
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
              "file": "app/containers/Refundlist/index.js",
              "lines": 269
            },
            {
              "file": "app/containers/Refundlist/refundlist.css",
              "lines": 261
            },
            {
              "file": "app/containers/Refundlist/makeSelectaddResult.js",
              "lines": 108
            },
            {
              "file": "app/containers/Refundlist/actions.js",
              "lines": 65
            },
            {
              "file": "app/containers/Refundlist/refundlist.scss",
              "lines": 59
            },
            {
              "file": "app/containers/Refundlist/messages.js",
              "lines": 46
            },
            {
              "file": "app/containers/Refundlist/sagas.js",
              "lines": 44
            },
            {
              "file": "app/containers/Refundlist/reducer.js",
              "lines": 42
            },
            {
              "file": "app/containers/Refundlist/selectors.js",
              "lines": 37
            },
            {
              "file": "app/containers/Refundlist/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/Refundlist/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/Refundlist/constants.js",
              "lines": 12
            },
            {
              "file": "app/containers/Refundlist/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Refundlist/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Refundlist/tests/reducer.test.js",
              "lines": 10
            }
          ]
        }
      },
      {
        "name": "ApplyRefunds",
        "label": "ApplyRefunds",
        "dir": "app/containers/ApplyRefunds",
        "type": "功能目录",
        "file": "app/containers/ApplyRefunds/index.js",
        "lines": 394,
        "fileCount": 7,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "ApplyRefunds",
            "DEFAULT_ACTION",
            "POST_APPLYREFUND_ACTION",
            "POST_APPLYREFUND_DONE_ACTION",
            "POST_APPLYREFUND__ERROR_ACTION",
            "applyRefund",
            "defaultSaga",
            "postApplyrefund",
            "defaultAction",
            "PostApplyRefundAction",
            "PostApplyRefundDoneAction",
            "PostApplyRefundErrorAction",
            "default"
          ],
          "imports": [
            "react",
            "react-redux",
            "react-router-redux",
            "reselect",
            "antd-mobile",
            "components",
            "react-input-just-numbers",
            "enzyme",
            "react-intl",
            "redux-saga",
            "immutable"
          ],
          "elements": [
            "ApplyRefunds"
          ],
          "props": [
            "onClick",
            "children",
            "extra",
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
              "file": "app/containers/ApplyRefunds/index.js",
              "lines": 394
            },
            {
              "file": "app/containers/ApplyRefunds/applyRefunds.scss",
              "lines": 152
            },
            {
              "file": "app/containers/ApplyRefunds/messages.js",
              "lines": 108
            },
            {
              "file": "app/containers/ApplyRefunds/sagas.js",
              "lines": 66
            },
            {
              "file": "app/containers/ApplyRefunds/actions.js",
              "lines": 34
            },
            {
              "file": "app/containers/ApplyRefunds/reducer.js",
              "lines": 33
            },
            {
              "file": "app/containers/ApplyRefunds/selectors.js",
              "lines": 32
            },
            {
              "file": "app/containers/ApplyRefunds/refund.css",
              "lines": 31
            },
            {
              "file": "app/containers/ApplyRefunds/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/ApplyRefunds/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/ApplyRefunds/constants.js",
              "lines": 11
            },
            {
              "file": "app/containers/ApplyRefunds/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/ApplyRefunds/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/ApplyRefunds/tests/reducer.test.js",
              "lines": 10
            }
          ]
        }
      },
      {
        "name": "ApplyReturns",
        "label": "ApplyReturns",
        "dir": "app/containers/ApplyReturns",
        "type": "功能目录",
        "file": "app/containers/ApplyReturns/index.js",
        "lines": 356,
        "fileCount": 7,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "ApplyReturns",
            "DEFAULT_ACTION",
            "POST_APPLYRETURN_ACTION",
            "POST_APPLYRETURN_DONE_ACTION",
            "POST_APPLYRETURN__ERROR_ACTION",
            "applyReturn",
            "defaultSaga",
            "postApplyreturn",
            "defaultAction",
            "PostApplyReturnDoneAction",
            "PostApplyReturnAction",
            "PostApplyReturnErrorAction",
            "default"
          ],
          "imports": [
            "react",
            "react-redux",
            "react-router-redux",
            "reselect",
            "antd-mobile",
            "components",
            "react-input-just-numbers",
            "enzyme",
            "react-intl",
            "redux-saga",
            "immutable"
          ],
          "elements": [
            "ApplyReturns"
          ],
          "props": [
            "onClick",
            "children",
            "extra",
            "ApplyReturn"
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
              "file": "app/containers/ApplyReturns/index.js",
              "lines": 356
            },
            {
              "file": "app/containers/ApplyReturns/applyReturns.scss",
              "lines": 153
            },
            {
              "file": "app/containers/ApplyReturns/messages.js",
              "lines": 111
            },
            {
              "file": "app/containers/ApplyReturns/sagas.js",
              "lines": 67
            },
            {
              "file": "app/containers/ApplyReturns/actions.js",
              "lines": 35
            },
            {
              "file": "app/containers/ApplyReturns/reducer.js",
              "lines": 33
            },
            {
              "file": "app/containers/ApplyReturns/selectors.js",
              "lines": 32
            },
            {
              "file": "app/containers/ApplyReturns/return.css",
              "lines": 29
            },
            {
              "file": "app/containers/ApplyReturns/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/ApplyReturns/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/ApplyReturns/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/ApplyReturns/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/ApplyReturns/constants.js",
              "lines": 10
            },
            {
              "file": "app/containers/ApplyReturns/tests/reducer.test.js",
              "lines": 10
            }
          ]
        }
      },
      {
        "name": "RefundDetail",
        "label": "详情页",
        "dir": "app/containers/RefundDetail",
        "type": "功能目录",
        "file": "app/containers/RefundDetail/index.js",
        "lines": 193,
        "fileCount": 7,
        "empty": "",
        "pattern": "detail",
        "patternLabel": "详情页",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "RefundDetail",
            "DEFAULT_ACTION",
            "REFUNDDETAIL_ACTION",
            "REFUNDDETAIL_DONE_ACTION",
            "PUSH_ACTION",
            "REFUNDDETAIL_ERROR_ACTION",
            "RESETACTION",
            "defaultAction",
            "pushRdetailAction",
            "refunddetail_Action",
            "refunddetail_done_Action",
            "refunddetail_error_Action",
            "resetAction",
            "DEtailSaga",
            "fetchProRdetail",
            "getDataJson",
            "default"
          ],
          "imports": [
            "react",
            "react-redux",
            "react-router-redux",
            "reselect",
            "config",
            "enzyme",
            "react-intl",
            "immutable",
            "redux-saga"
          ],
          "elements": [
            "RefundDetail"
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
              "file": "app/containers/RefundDetail/index.js",
              "lines": 193
            },
            {
              "file": "app/containers/RefundDetail/messages.js",
              "lines": 62
            },
            {
              "file": "app/containers/RefundDetail/actions.js",
              "lines": 48
            },
            {
              "file": "app/containers/RefundDetail/reducer.js",
              "lines": 43
            },
            {
              "file": "app/containers/RefundDetail/sagas.js",
              "lines": 37
            },
            {
              "file": "app/containers/RefundDetail/selectors.js",
              "lines": 26
            },
            {
              "file": "app/containers/RefundDetail/refunddetail.scss",
              "lines": 22
            },
            {
              "file": "app/containers/RefundDetail/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/RefundDetail/constants.js",
              "lines": 18
            },
            {
              "file": "app/containers/RefundDetail/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/RefundDetail/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/RefundDetail/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/RefundDetail/tests/reducer.test.js",
              "lines": 10
            }
          ]
        }
      },
      {
        "name": "ReturnDetail",
        "label": "详情页",
        "dir": "app/containers/ReturnDetail",
        "type": "功能目录",
        "file": "app/containers/ReturnDetail/index.js",
        "lines": 181,
        "fileCount": 7,
        "empty": "",
        "pattern": "detail",
        "patternLabel": "详情页",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "ReturnDetail",
            "DEFAULT_ACTION",
            "RETURNDETAIL_ACTION",
            "RETURNDETAIL_DONE_ACTION",
            "PUSH_ACTION",
            "RETURNDETAIL_ERROR_ACTION",
            "RESETACTION",
            "defaultAction",
            "pushReturndAction",
            "returndetail_Action",
            "returndetail_done_Action",
            "returndetail_error_Action",
            "resetAction",
            "DEtailSaga",
            "fetchProReturnd",
            "getDataJson",
            "default"
          ],
          "imports": [
            "react",
            "react-router-redux",
            "react-redux",
            "reselect",
            "config",
            "enzyme",
            "react-intl",
            "immutable",
            "redux-saga"
          ],
          "elements": [
            "ReturnDetail"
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
              "file": "app/containers/ReturnDetail/index.js",
              "lines": 181
            },
            {
              "file": "app/containers/ReturnDetail/returndetail.css",
              "lines": 125
            },
            {
              "file": "app/containers/ReturnDetail/actions.js",
              "lines": 49
            },
            {
              "file": "app/containers/ReturnDetail/messages.js",
              "lines": 47
            },
            {
              "file": "app/containers/ReturnDetail/reducer.js",
              "lines": 36
            },
            {
              "file": "app/containers/ReturnDetail/sagas.js",
              "lines": 36
            },
            {
              "file": "app/containers/ReturnDetail/selectors.js",
              "lines": 32
            },
            {
              "file": "app/containers/ReturnDetail/returndetail.scss",
              "lines": 22
            },
            {
              "file": "app/containers/ReturnDetail/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/ReturnDetail/constants.js",
              "lines": 18
            },
            {
              "file": "app/containers/ReturnDetail/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/ReturnDetail/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/ReturnDetail/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/ReturnDetail/tests/reducer.test.js",
              "lines": 10
            }
          ]
        }
      }
    ],
    "pattern": "unknown",
    "patternLabel": "通用页面",
    "columns": [
      {
        "key": "name",
        "label": "名称"
      },
      {
        "key": "color",
        "label": "color字段"
      },
      {
        "key": "price",
        "label": "金额"
      },
      {
        "key": "number",
        "label": "编号"
      }
    ],
    "fields": [
      {
        "key": "name",
        "label": "名称",
        "type": "input"
      },
      {
        "key": "color",
        "label": "color字段",
        "type": "input"
      },
      {
        "key": "price",
        "label": "金额",
        "type": "input"
      },
      {
        "key": "number",
        "label": "编号",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "name",
        "label": "名称",
        "type": "input"
      },
      {
        "key": "color",
        "label": "color字段",
        "type": "input"
      },
      {
        "key": "price",
        "label": "金额",
        "type": "input"
      },
      {
        "key": "number",
        "label": "编号",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "e-commerce-wap::app/containers/Refundlist#0",
        "name": "示例用户 A",
        "color": "color字段-81",
        "price": "462",
        "number": "编号-9503"
      },
      {
        "__id": "e-commerce-wap::app/containers/Refundlist#1",
        "name": "示例用户 B",
        "color": "color字段-40",
        "price": "863",
        "number": "编号-4226"
      },
      {
        "__id": "e-commerce-wap::app/containers/Refundlist#2",
        "name": "示例用户 A",
        "color": "color字段-41",
        "price": "504",
        "number": "编号-3903"
      },
      {
        "__id": "e-commerce-wap::app/containers/Refundlist#3",
        "name": "示例用户 C",
        "color": "color字段-68",
        "price": "109",
        "number": "编号-1175"
      },
      {
        "__id": "e-commerce-wap::app/containers/Refundlist#4",
        "name": "示例用户 B",
        "color": "color字段-61",
        "price": "710",
        "number": "编号-9042"
      },
      {
        "__id": "e-commerce-wap::app/containers/Refundlist#5",
        "name": "示例用户 B",
        "color": "color字段-36",
        "price": "959",
        "number": "编号-4530"
      },
      {
        "__id": "e-commerce-wap::app/containers/Refundlist#6",
        "name": "示例用户 C",
        "color": "color字段-53",
        "price": "688",
        "number": "编号-7597"
      },
      {
        "__id": "e-commerce-wap::app/containers/Refundlist#7",
        "name": "示例用户 B",
        "color": "color字段-74",
        "price": "629",
        "number": "编号-3763"
      }
    ],
    "profile": {
      "exports": [
        "postApplyrefund",
        "PostApplyRefundAction",
        "PostApplyRefundDoneAction",
        "PostApplyRefundErrorAction",
        "ApplyReturns",
        "POST_APPLYRETURN_ACTION",
        "POST_APPLYRETURN_DONE_ACTION",
        "POST_APPLYRETURN__ERROR_ACTION",
        "applyReturn",
        "postApplyreturn",
        "PostApplyReturnDoneAction",
        "PostApplyReturnAction",
        "PostApplyReturnErrorAction",
        "RefundDetail",
        "REFUNDDETAIL_ACTION",
        "REFUNDDETAIL_DONE_ACTION",
        "PUSH_ACTION",
        "REFUNDDETAIL_ERROR_ACTION",
        "RESETACTION",
        "pushRdetailAction",
        "refunddetail_Action",
        "refunddetail_done_Action",
        "refunddetail_error_Action",
        "resetAction",
        "DEtailSaga",
        "fetchProRdetail",
        "ReturnDetail",
        "RETURNDETAIL_ACTION",
        "RETURNDETAIL_DONE_ACTION",
        "RETURNDETAIL_ERROR_ACTION",
        "pushReturndAction",
        "returndetail_Action",
        "returndetail_done_Action",
        "returndetail_error_Action",
        "fetchProReturnd"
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
        "file": "app/containers/Refundlist/index.js",
        "lines": 269
      },
      {
        "file": "app/containers/Refundlist/refundlist.css",
        "lines": 261
      },
      {
        "file": "app/containers/Refundlist/makeSelectaddResult.js",
        "lines": 108
      },
      {
        "file": "app/containers/Refundlist/actions.js",
        "lines": 65
      },
      {
        "file": "app/containers/Refundlist/refundlist.scss",
        "lines": 59
      },
      {
        "file": "app/containers/Refundlist/messages.js",
        "lines": 46
      },
      {
        "file": "app/containers/Refundlist/sagas.js",
        "lines": 44
      },
      {
        "file": "app/containers/Refundlist/reducer.js",
        "lines": 42
      },
      {
        "file": "app/containers/Refundlist/selectors.js",
        "lines": 37
      },
      {
        "file": "app/containers/Refundlist/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/Refundlist/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/Refundlist/constants.js",
        "lines": 12
      },
      {
        "file": "app/containers/Refundlist/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Refundlist/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Refundlist/tests/reducer.test.js",
        "lines": 10
      },
      {
        "file": "app/containers/ApplyRefunds/index.js",
        "lines": 394
      },
      {
        "file": "app/containers/ApplyRefunds/applyRefunds.scss",
        "lines": 152
      },
      {
        "file": "app/containers/ApplyRefunds/messages.js",
        "lines": 108
      },
      {
        "file": "app/containers/ApplyRefunds/sagas.js",
        "lines": 66
      },
      {
        "file": "app/containers/ApplyRefunds/actions.js",
        "lines": 34
      },
      {
        "file": "app/containers/ApplyRefunds/reducer.js",
        "lines": 33
      },
      {
        "file": "app/containers/ApplyRefunds/selectors.js",
        "lines": 32
      },
      {
        "file": "app/containers/ApplyRefunds/refund.css",
        "lines": 31
      },
      {
        "file": "app/containers/ApplyRefunds/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/ApplyRefunds/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/ApplyRefunds/constants.js",
        "lines": 11
      },
      {
        "file": "app/containers/ApplyRefunds/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/ApplyRefunds/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/ApplyRefunds/tests/reducer.test.js",
        "lines": 10
      },
      {
        "file": "app/containers/ApplyReturns/index.js",
        "lines": 356
      },
      {
        "file": "app/containers/ApplyReturns/applyReturns.scss",
        "lines": 153
      },
      {
        "file": "app/containers/ApplyReturns/messages.js",
        "lines": 111
      },
      {
        "file": "app/containers/ApplyReturns/sagas.js",
        "lines": 67
      },
      {
        "file": "app/containers/ApplyReturns/actions.js",
        "lines": 35
      },
      {
        "file": "app/containers/ApplyReturns/reducer.js",
        "lines": 33
      },
      {
        "file": "app/containers/ApplyReturns/selectors.js",
        "lines": 32
      },
      {
        "file": "app/containers/ApplyReturns/return.css",
        "lines": 29
      },
      {
        "file": "app/containers/ApplyReturns/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/ApplyReturns/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/ApplyReturns/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/ApplyReturns/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/ApplyReturns/constants.js",
        "lines": 10
      },
      {
        "file": "app/containers/ApplyReturns/tests/reducer.test.js",
        "lines": 10
      },
      {
        "file": "app/containers/RefundDetail/index.js",
        "lines": 193
      },
      {
        "file": "app/containers/RefundDetail/messages.js",
        "lines": 62
      },
      {
        "file": "app/containers/RefundDetail/actions.js",
        "lines": 48
      },
      {
        "file": "app/containers/RefundDetail/reducer.js",
        "lines": 43
      },
      {
        "file": "app/containers/RefundDetail/sagas.js",
        "lines": 37
      },
      {
        "file": "app/containers/RefundDetail/selectors.js",
        "lines": 26
      },
      {
        "file": "app/containers/RefundDetail/refunddetail.scss",
        "lines": 22
      },
      {
        "file": "app/containers/RefundDetail/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/RefundDetail/constants.js",
        "lines": 18
      },
      {
        "file": "app/containers/RefundDetail/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/RefundDetail/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/RefundDetail/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/RefundDetail/tests/reducer.test.js",
        "lines": 10
      },
      {
        "file": "app/containers/ReturnDetail/index.js",
        "lines": 181
      },
      {
        "file": "app/containers/ReturnDetail/returndetail.css",
        "lines": 125
      },
      {
        "file": "app/containers/ReturnDetail/actions.js",
        "lines": 49
      },
      {
        "file": "app/containers/ReturnDetail/messages.js",
        "lines": 47
      }
    ],
    "confidence": 0.35,
    "aliases": [
      {
        "key": "e-commerce-wap::app/containers/ApplyRefunds",
        "name": "app/containers/ApplyRefunds",
        "label": "ApplyRefunds",
        "path": "/applyrefund",
        "dir": "app/containers/ApplyRefunds",
        "modules": 1
      },
      {
        "key": "e-commerce-wap::app/containers/ApplyReturns",
        "name": "app/containers/ApplyReturns",
        "label": "ApplyReturns",
        "path": "/applyreturn",
        "dir": "app/containers/ApplyReturns",
        "modules": 1
      },
      {
        "key": "e-commerce-wap::app/containers/RefundDetail",
        "name": "app/containers/RefundDetail",
        "label": "RefundDetail",
        "path": "/refunddetail",
        "dir": "app/containers/RefundDetail",
        "modules": 1
      },
      {
        "key": "e-commerce-wap::app/containers/ReturnDetail",
        "name": "app/containers/ReturnDetail",
        "label": "ReturnDetail",
        "path": "/returndetail",
        "dir": "app/containers/ReturnDetail",
        "modules": 1
      }
    ],
    "family": "refund",
    "familyLabel": "退款退货"
  },
  {
    "key": "e-commerce-wap::app/containers/ShoppingCard",
    "label": "ShoppingCard",
    "name": "app/containers/ShoppingCard",
    "page": {
      "path": "/shoppingcard",
      "rawPath": "/shoppingcard",
      "name": "ShoppingCard",
      "kind": "cart",
      "dir": "app/containers/ShoppingCard",
      "from": "dir",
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
        "lines": 180,
        "fileCount": 7,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 4,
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
            "changeStatusSaga",
            "veryBuyNumSaga",
            "delectSaga",
            "delectActrion",
            "veryBuyNumActrion",
            "changeStatusAction",
            "getCardList",
            "getDataJson1",
            "defaultAction",
            "cardlistAvtion",
            "resultAction",
            "changeStatustAvtion",
            "veryBuyNumAvtion"
          ],
          "imports": [
            "react",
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
              "file": "app/containers/ShoppingCard/index.js",
              "lines": 180
            },
            {
              "file": "app/containers/ShoppingCard/sagas.js",
              "lines": 119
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
              "lines": 22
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
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "name",
        "label": "名称"
      },
      {
        "key": "color",
        "label": "color字段"
      },
      {
        "key": "price",
        "label": "金额"
      },
      {
        "key": "number",
        "label": "编号"
      }
    ],
    "fields": [
      {
        "key": "name",
        "label": "名称",
        "type": "input"
      },
      {
        "key": "color",
        "label": "color字段",
        "type": "input"
      },
      {
        "key": "price",
        "label": "金额",
        "type": "input"
      },
      {
        "key": "number",
        "label": "编号",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "name",
        "label": "名称",
        "type": "input"
      },
      {
        "key": "color",
        "label": "color字段",
        "type": "input"
      },
      {
        "key": "price",
        "label": "金额",
        "type": "input"
      },
      {
        "key": "number",
        "label": "编号",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "e-commerce-wap::app/containers/ShoppingCard#0",
        "name": "示例用户 C",
        "color": "color字段-25",
        "price": "258",
        "number": "编号-6709"
      },
      {
        "__id": "e-commerce-wap::app/containers/ShoppingCard#1",
        "name": "示例用户 C",
        "color": "color字段-88",
        "price": "799",
        "number": "编号-7327"
      },
      {
        "__id": "e-commerce-wap::app/containers/ShoppingCard#2",
        "name": "示例用户 C",
        "color": "color字段-53",
        "price": "520",
        "number": "编号-2725"
      },
      {
        "__id": "e-commerce-wap::app/containers/ShoppingCard#3",
        "name": "示例用户 B",
        "color": "color字段-88",
        "price": "605",
        "number": "编号-6745"
      },
      {
        "__id": "e-commerce-wap::app/containers/ShoppingCard#4",
        "name": "示例用户 B",
        "color": "color字段-21",
        "price": "62",
        "number": "编号-7068"
      },
      {
        "__id": "e-commerce-wap::app/containers/ShoppingCard#5",
        "name": "示例用户 A",
        "color": "color字段-70",
        "price": "571",
        "number": "编号-8358"
      },
      {
        "__id": "e-commerce-wap::app/containers/ShoppingCard#6",
        "name": "示例用户 C",
        "color": "color字段-51",
        "price": "868",
        "number": "编号-3253"
      },
      {
        "__id": "e-commerce-wap::app/containers/ShoppingCard#7",
        "name": "示例用户 A",
        "color": "color字段-68",
        "price": "665",
        "number": "编号-8792"
      }
    ],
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
        "lines": 180
      },
      {
        "file": "app/containers/ShoppingCard/sagas.js",
        "lines": 119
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
        "lines": 22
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
    "confidence": 0.35,
    "aliases": []
  },
  {
    "key": "e-commerce-wap::app/containers/AddAddress",
    "label": "地址管理",
    "name": "地址管理",
    "page": {
      "path": "/addressmanager",
      "rawPath": "/addressmanager/:pathparam",
      "name": "AddressManager",
      "kind": "list",
      "dir": "app/containers/AddressManager",
      "from": "route",
      "content": {
        "labels": [
          "收货人",
          "联系方式",
          "地区选择",
          "详细地址",
          "新增地址",
          "保存地址",
          "收件人姓名不得超过20个汉字或40个英文格式字符",
          "请输入正确的手机号码",
          "全区",
          "请输入收货人姓名",
          "请输入收货人手机号码",
          "请输入详细地址",
          "姓名",
          "地址",
          "联系电话",
          "设置默认地址",
          "编辑",
          "删除",
          "地址管理",
          "添加新地址",
          "编辑地址",
          "收货地址列表为空",
          "设置成功",
          "删除地址",
          "确定删除么",
          "取消",
          "确定",
          "删除成功"
        ],
        "stateKeys": [
          "personInfo",
          "error",
          "addressList"
        ],
        "actions": [
          "DEFAULT_ACTION",
          "ADDADDRESS_ACTION",
          "ADDADDRESS_ERROR"
        ],
        "enums": [],
        "actionFns": [
          "defaultAction",
          "addAddressAction",
          "addAddressError"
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
            "name": "EmptyPage",
            "from": "../../components/EmptyPage"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "AddAddress",
        "label": "AddAddress",
        "dir": "app/containers/AddAddress",
        "type": "功能目录",
        "file": "app/containers/AddAddress/index.js",
        "lines": 571,
        "fileCount": 7,
        "empty": "",
        "pattern": "detail",
        "patternLabel": "详情页",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "params",
            "AddAddress",
            "DEFAULT_ACTION",
            "ADDADDRESS_ACTION",
            "ADDADDRESS_ERROR",
            "addAddress",
            "defaultSaga",
            "defaultAction",
            "addAddressAction",
            "addAddressError",
            "default"
          ],
          "imports": [
            "react",
            "antd-mobile",
            "react-redux",
            "reselect",
            "react-router-redux",
            "components",
            "immutable",
            "enzyme",
            "react-intl",
            "redux-saga",
            "react-router"
          ],
          "elements": [
            "AddAddress"
          ],
          "props": [
            "onClick",
            "children",
            "extra"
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
              "file": "app/containers/AddAddress/index.js",
              "lines": 571
            },
            {
              "file": "app/containers/AddAddress/addAddress.scss",
              "lines": 75
            },
            {
              "file": "app/containers/AddAddress/addressAdd.scss",
              "lines": 63
            },
            {
              "file": "app/containers/AddAddress/messages.js",
              "lines": 56
            },
            {
              "file": "app/containers/AddAddress/sagas.js",
              "lines": 39
            },
            {
              "file": "app/containers/AddAddress/reducer.js",
              "lines": 34
            },
            {
              "file": "app/containers/AddAddress/actions.js",
              "lines": 31
            },
            {
              "file": "app/containers/AddAddress/selectors.js",
              "lines": 27
            },
            {
              "file": "app/containers/AddAddress/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/AddAddress/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/AddAddress/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/AddAddress/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/AddAddress/tests/reducer.test.js",
              "lines": 10
            },
            {
              "file": "app/containers/AddAddress/constants.js",
              "lines": 9
            }
          ]
        }
      },
      {
        "name": "AddressManager",
        "label": "AddressManager",
        "dir": "app/containers/AddressManager",
        "type": "功能目录",
        "file": "app/containers/AddressManager/index.js",
        "lines": 217,
        "fileCount": 7,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "params",
            "AddressManager",
            "DEFAULT_ACTION",
            "default",
            "selectAddressManagerDomain"
          ],
          "imports": [
            "components",
            "react",
            "react-redux",
            "reselect",
            "config",
            "react-router-redux",
            "react-router",
            "antd-mobile",
            "enzyme",
            "react-intl",
            "immutable"
          ],
          "elements": [
            "AddressManager"
          ],
          "props": [],
          "state": [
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
              "file": "app/containers/AddressManager/index.js",
              "lines": 217
            },
            {
              "file": "app/containers/AddressManager/messages.js",
              "lines": 75
            },
            {
              "file": "app/containers/AddressManager/addressManage.scss",
              "lines": 65
            },
            {
              "file": "app/containers/AddressManager/addressManger.scss",
              "lines": 50
            },
            {
              "file": "app/containers/AddressManager/selectors.js",
              "lines": 26
            },
            {
              "file": "app/containers/AddressManager/reducer.js",
              "lines": 24
            },
            {
              "file": "app/containers/AddressManager/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/AddressManager/actions.js",
              "lines": 16
            },
            {
              "file": "app/containers/AddressManager/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/AddressManager/sagas.js",
              "lines": 12
            },
            {
              "file": "app/containers/AddressManager/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/AddressManager/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/AddressManager/tests/reducer.test.js",
              "lines": 10
            },
            {
              "file": "app/containers/AddressManager/constants.js",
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
        "file": "app/containers/AddAddress/index.js",
        "lines": 571
      },
      {
        "file": "app/containers/AddAddress/addAddress.scss",
        "lines": 75
      },
      {
        "file": "app/containers/AddAddress/addressAdd.scss",
        "lines": 63
      },
      {
        "file": "app/containers/AddAddress/messages.js",
        "lines": 56
      },
      {
        "file": "app/containers/AddAddress/sagas.js",
        "lines": 39
      },
      {
        "file": "app/containers/AddAddress/reducer.js",
        "lines": 34
      },
      {
        "file": "app/containers/AddAddress/actions.js",
        "lines": 31
      },
      {
        "file": "app/containers/AddAddress/selectors.js",
        "lines": 27
      },
      {
        "file": "app/containers/AddAddress/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/AddAddress/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/AddAddress/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/AddAddress/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/AddAddress/tests/reducer.test.js",
        "lines": 10
      },
      {
        "file": "app/containers/AddAddress/constants.js",
        "lines": 9
      },
      {
        "file": "app/containers/AddressManager/index.js",
        "lines": 217
      },
      {
        "file": "app/containers/AddressManager/messages.js",
        "lines": 75
      },
      {
        "file": "app/containers/AddressManager/addressManage.scss",
        "lines": 65
      },
      {
        "file": "app/containers/AddressManager/addressManger.scss",
        "lines": 50
      },
      {
        "file": "app/containers/AddressManager/selectors.js",
        "lines": 26
      },
      {
        "file": "app/containers/AddressManager/reducer.js",
        "lines": 24
      },
      {
        "file": "app/containers/AddressManager/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/AddressManager/actions.js",
        "lines": 16
      },
      {
        "file": "app/containers/AddressManager/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/AddressManager/sagas.js",
        "lines": 12
      },
      {
        "file": "app/containers/AddressManager/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/AddressManager/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/AddressManager/tests/reducer.test.js",
        "lines": 10
      },
      {
        "file": "app/containers/AddressManager/constants.js",
        "lines": 8
      }
    ],
    "confidence": 0,
    "aliases": [
      {
        "key": "e-commerce-wap::app/containers/AddressManager",
        "name": "app/containers/AddressManager",
        "label": "AddressManager",
        "path": "/addressmanager",
        "dir": "app/containers/AddressManager",
        "modules": 1
      }
    ],
    "family": "address",
    "familyLabel": "地址管理"
  },
  {
    "key": "e-commerce-wap::app/containers/AliPayInWeiXin",
    "label": "支付",
    "name": "支付",
    "page": {
      "path": "/paysucceed",
      "rawPath": "/paysucceed",
      "name": "PaySucceed",
      "kind": "order",
      "dir": "app/containers/PaySucceed",
      "from": "dir",
      "content": {
        "labels": [
          "您的订单已支付成功",
          "秒后自动回到订单详情",
          "支付页面出现异常",
          "返回我的订单",
          "继续逛逛",
          "支付成功",
          "支付异常",
          "收银台",
          "网络开小差了，请重试..."
        ],
        "stateKeys": [
          "alipayUrl",
          "err",
          "status",
          "cdTime",
          "alipayResult",
          "alipayResult.res",
          "weixinResult",
          "weixinResult.res",
          "res",
          "wxPayOrderStatus",
          "payType",
          "alt",
          "url",
          "type"
        ],
        "actions": [
          "DEFAULT_ACTION",
          "LOAD_API_PAY_ACTION",
          "LOAD_API_PAY_DONE_ACTION",
          "LOAD_API_ERROR_ACTION",
          "LOAD_API_ALIPAY_ACTION",
          "LOAD_API_ALIPAY_DONE_ACTION",
          "LOAD_WX_ORDER_STATUS_ACTION",
          "LOAD_WX_ORDER_STATUS_DONE_ACTION",
          "LOAD_API_WEIXIN_ACTION",
          "LOAD_API_WEIXIN_DONE_ACTION"
        ],
        "enums": [],
        "actionFns": [
          "defaultAction",
          "loadApiErrorAction",
          "loadApiAlipayAction",
          "loadApiAlipayDoneAction",
          "loadApiWeixinpayAction",
          "loadApiWeixinpayDoneAction",
          "loadWxOrderStatusAction"
        ],
        "components": [
          {
            "name": "SubHeader",
            "from": "./../../components/SubHeader"
          },
          {
            "name": "PageTitle",
            "from": "../../components/PageTitle"
          },
          {
            "name": "Pay",
            "from": "./../../components/Pay"
          },
          {
            "name": "WeiXinPay",
            "from": "./weixinPay"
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
        "name": "PaySucceed",
        "label": "PaySucceed",
        "dir": "app/containers/PaySucceed",
        "type": "功能目录",
        "file": "app/containers/PaySucceed/index.js",
        "lines": 130,
        "fileCount": 7,
        "empty": "",
        "pattern": "detail",
        "patternLabel": "详情页",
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
            "default",
            "selectPaySucceedDomain",
            "makeSelectPaySucceed"
          ],
          "imports": [
            "react",
            "react-router-redux",
            "react-redux",
            "reselect",
            "config",
            "enzyme",
            "redux-saga",
            "react-intl",
            "immutable"
          ],
          "elements": [
            "PaySucceed"
          ],
          "props": [
            "location",
            "sendMsgToBlack",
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
              "file": "app/containers/PaySucceed/index.js",
              "lines": 130
            },
            {
              "file": "app/containers/PaySucceed/sagas.js",
              "lines": 36
            },
            {
              "file": "app/containers/PaySucceed/messages.js",
              "lines": 35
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
      },
      {
        "name": "PayType",
        "label": "PayType",
        "dir": "app/containers/PayType",
        "type": "功能目录",
        "file": "app/containers/PayType/index.js",
        "lines": 187,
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
              "lines": 187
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
              "file": "app/containers/PayType/messages.js",
              "lines": 14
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
        "queryOrder",
        "defaultAction",
        "loadApiAlipayAction",
        "loadApiAlipayDoneAction",
        "loadApiWeixinpayAction",
        "loadApiWeixinpayDoneAction",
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
        "file": "app/containers/PaySucceed/index.js",
        "lines": 130
      },
      {
        "file": "app/containers/PaySucceed/sagas.js",
        "lines": 36
      },
      {
        "file": "app/containers/PaySucceed/messages.js",
        "lines": 35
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
      },
      {
        "file": "app/containers/PayType/index.js",
        "lines": 187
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
        "file": "app/containers/PayType/messages.js",
        "lines": 14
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
        "key": "e-commerce-wap::app/containers/PaySucceed",
        "name": "app/containers/PaySucceed",
        "label": "PaySucceed",
        "path": "/paysucceed",
        "dir": "app/containers/PaySucceed",
        "modules": 1
      },
      {
        "key": "e-commerce-wap::app/containers/PayType",
        "name": "app/containers/PayType",
        "label": "PayType",
        "path": "/paytype",
        "dir": "app/containers/PayType",
        "modules": 1
      }
    ],
    "family": "pay",
    "familyLabel": "支付"
  },
  {
    "key": "e-commerce-wap::app/containers/Otdlogistics",
    "label": "物流配送",
    "name": "物流配送",
    "page": {
      "path": "/applyexpress",
      "rawPath": "/applyexpress/:id",
      "name": "ApplyExpresses",
      "kind": "form",
      "dir": "app/containers/ApplyExpresses",
      "from": "route",
      "content": {
        "labels": [
          "快递名称",
          "快递单号",
          "选择快递",
          "确认提交",
          "快递名称不能为空",
          "快递单号不能为空",
          "请选择快递名称",
          "请输入快递单号",
          "物流信息"
        ],
        "stateKeys": [
          "dvyCom",
          "dvyCom.res",
          "postDvyMsg",
          "postDvyMsg.res",
          "res",
          "name",
          "information",
          "refundId",
          "expressNo",
          "expressName",
          "postDvy",
          "postDvy.res",
          "msg",
          "deliveryId",
          "subItemId",
          "retdata",
          "entries",
          "data",
          "contents",
          "dvyName",
          "state",
          "from",
          "num",
          "perTel",
          "comTel",
          "logisticsInformation",
          "err"
        ],
        "actions": [
          "DEFAULT_ACTION",
          "DVY_ACTION",
          "DVY_DONE_ACTION",
          "POST_DVY_ACTION",
          "POST_DVY_DONE_ACTION",
          "DVY_ERR_ACTION",
          "LOGISTICS_DVY_ACTION",
          "LOGISTICS_DVY_DONE_ACTION",
          "LOGISTICS_DVY_ERROR_ACTION",
          "RESET_LOGISTICS_DVY_ACTION",
          "GET_LOGISTICS_ACTION",
          "LOGISTICS_ACTION",
          "LOGISTICS_ERR_ACTION"
        ],
        "enums": [],
        "actionFns": [
          "defaultAction",
          "getDvyComPon",
          "DVYDONEACTION",
          "postDvyMsg",
          "postDvyDoneMsg",
          "DvyError",
          "postLogisticalDvy",
          "logisticsdoneAction",
          "logisticserrorAction",
          "resetLogisticsDvyAction",
          "getLogisticsAction",
          "logisticsAction",
          "logisticsErrAction"
        ],
        "components": [
          {
            "name": "PageTitle",
            "from": "../../components/PageTitle"
          },
          {
            "name": "SubHeader",
            "from": "../../components/SubHeader"
          },
          {
            "name": "OtdlogisticsContent",
            "from": "../../components/Otdlogistics"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "Otdlogistics",
        "label": "日志",
        "dir": "app/containers/Otdlogistics",
        "type": "功能目录",
        "file": "app/containers/Otdlogistics/index.js",
        "lines": 66,
        "fileCount": 7,
        "empty": "",
        "pattern": "detail",
        "patternLabel": "详情页",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Otdlogistics",
            "DEFAULT_ACTION",
            "GET_LOGISTICS_ACTION",
            "LOGISTICS_ACTION",
            "LOGISTICS_ERR_ACTION",
            "defaultSaga",
            "loadLogisticsDetail",
            "defaultAction",
            "getLogisticsAction",
            "logisticsAction",
            "logisticsErrAction",
            "default",
            "selectOtdlogisticsDomain",
            "makeSelectLogistics"
          ],
          "imports": [
            "react",
            "react-redux",
            "react-intl",
            "reselect",
            "components",
            "enzyme",
            "redux-saga",
            "antd-mobile",
            "react-router-redux",
            "immutable"
          ],
          "elements": [
            "PageTitle",
            "SubHeader",
            "OtdlogisticsContent",
            "Otdlogistics"
          ],
          "props": [
            "getLogistics",
            "OTDLogistics"
          ],
          "state": [
            "logisticsInformation"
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
              "file": "app/containers/Otdlogistics/index.js",
              "lines": 66
            },
            {
              "file": "app/containers/Otdlogistics/sagas.js",
              "lines": 38
            },
            {
              "file": "app/containers/Otdlogistics/actions.js",
              "lines": 37
            },
            {
              "file": "app/containers/Otdlogistics/reducer.js",
              "lines": 33
            },
            {
              "file": "app/containers/Otdlogistics/selectors.js",
              "lines": 31
            },
            {
              "file": "app/containers/Otdlogistics/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/Otdlogistics/messages.js",
              "lines": 18
            },
            {
              "file": "app/containers/Otdlogistics/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/Otdlogistics/constants.js",
              "lines": 11
            },
            {
              "file": "app/containers/Otdlogistics/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Otdlogistics/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Otdlogistics/tests/reducer.test.js",
              "lines": 10
            }
          ]
        }
      },
      {
        "name": "Otdlogistics",
        "label": "日志",
        "dir": "app/components/Otdlogistics",
        "type": "功能目录",
        "file": "app/components/Otdlogistics/index.js",
        "lines": 58,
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
            "enzyme",
            "react-intl"
          ],
          "elements": [
            "Otdlogistics"
          ],
          "props": [
            "logistics"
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
              "file": "app/components/Otdlogistics/otdLogistics.scss",
              "lines": 78
            },
            {
              "file": "app/components/Otdlogistics/index.js",
              "lines": 58
            },
            {
              "file": "app/components/Otdlogistics/messages.js",
              "lines": 22
            },
            {
              "file": "app/components/Otdlogistics/tests/index.test.js",
              "lines": 11
            }
          ]
        }
      },
      {
        "name": "ApplyExpresses",
        "label": "ApplyExpresses",
        "dir": "app/containers/ApplyExpresses",
        "type": "功能目录",
        "file": "app/containers/ApplyExpresses/index.js",
        "lines": 148,
        "fileCount": 7,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "ApplyExpresses",
            "DEFAULT_ACTION",
            "DVY_ACTION",
            "DVY_DONE_ACTION",
            "POST_DVY_ACTION",
            "POST_DVY_DONE_ACTION",
            "DVY_ERR_ACTION",
            "defaultSaga",
            "DvySaga",
            "getDataJson",
            "changeStateDvy",
            "postinformationSaga",
            "postExpress",
            "express",
            "defaultAction",
            "getDvyComPon",
            "DVYDONEACTION",
            "postDvyMsg",
            "postDvyDoneMsg",
            "DvyError",
            "default"
          ],
          "imports": [
            "react",
            "react-redux",
            "react-router-redux",
            "antd-mobile",
            "reselect",
            "enzyme",
            "redux-saga",
            "react-router",
            "react-intl",
            "immutable"
          ],
          "elements": [
            "ApplyExpresses"
          ],
          "props": [
            "onClick",
            "children",
            "extra",
            "dvyId"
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
              "file": "app/containers/ApplyExpresses/index.js",
              "lines": 148
            },
            {
              "file": "app/containers/ApplyExpresses/sagas.js",
              "lines": 91
            },
            {
              "file": "app/containers/ApplyExpresses/actions.js",
              "lines": 45
            },
            {
              "file": "app/containers/ApplyExpresses/messages.js",
              "lines": 39
            },
            {
              "file": "app/containers/ApplyExpresses/reducer.js",
              "lines": 35
            },
            {
              "file": "app/containers/ApplyExpresses/selectors.js",
              "lines": 35
            },
            {
              "file": "app/containers/ApplyExpresses/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/ApplyExpresses/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/ApplyExpresses/constants.js",
              "lines": 13
            },
            {
              "file": "app/containers/ApplyExpresses/applyexpress.scss",
              "lines": 12
            },
            {
              "file": "app/containers/ApplyExpresses/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/ApplyExpresses/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/ApplyExpresses/tests/reducer.test.js",
              "lines": 10
            }
          ]
        }
      },
      {
        "name": "Logistics",
        "label": "日志",
        "dir": "app/containers/Logistics",
        "type": "功能目录",
        "file": "app/containers/Logistics/index.js",
        "lines": 104,
        "fileCount": 7,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Logistics",
            "DEFAULT_ACTION",
            "LOGISTICS_DVY_ACTION",
            "LOGISTICS_DVY_DONE_ACTION",
            "LOGISTICS_DVY_ERROR_ACTION",
            "RESET_LOGISTICS_DVY_ACTION",
            "defaultSaga",
            "PostLogisticalSaga",
            "PostLogistical",
            "getDataJson1",
            "defaultAction",
            "postLogisticalDvy",
            "logisticsdoneAction",
            "logisticserrorAction",
            "resetLogisticsDvyAction",
            "default",
            "selectLogisticsDomain",
            "makeLogisticsDvy",
            "makeSelectLogistics"
          ],
          "imports": [
            "react",
            "react-redux",
            "react-router",
            "reselect",
            "components",
            "enzyme",
            "redux-saga",
            "antd-mobile",
            "react-router-redux",
            "immutable"
          ],
          "elements": [
            "Logistics"
          ],
          "props": [
            "location",
            "logistical",
            "resetLogistical",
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
              "file": "app/containers/Logistics/index.js",
              "lines": 104
            },
            {
              "file": "app/containers/Logistics/sagas.js",
              "lines": 57
            },
            {
              "file": "app/containers/Logistics/actions.js",
              "lines": 39
            },
            {
              "file": "app/containers/Logistics/logistics.scss",
              "lines": 39
            },
            {
              "file": "app/containers/Logistics/reducer.js",
              "lines": 35
            },
            {
              "file": "app/containers/Logistics/selectors.js",
              "lines": 30
            },
            {
              "file": "app/containers/Logistics/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/Logistics/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/Logistics/constants.js",
              "lines": 12
            },
            {
              "file": "app/containers/Logistics/messages.js",
              "lines": 11
            },
            {
              "file": "app/containers/Logistics/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Logistics/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Logistics/tests/reducer.test.js",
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
        "postExpress",
        "express",
        "getDvyComPon",
        "DVYDONEACTION",
        "postDvyMsg",
        "postDvyDoneMsg",
        "DvyError",
        "Logistics",
        "LOGISTICS_DVY_ACTION",
        "LOGISTICS_DVY_DONE_ACTION",
        "LOGISTICS_DVY_ERROR_ACTION",
        "RESET_LOGISTICS_DVY_ACTION",
        "PostLogisticalSaga",
        "PostLogistical",
        "getDataJson1",
        "postLogisticalDvy",
        "logisticsdoneAction",
        "logisticserrorAction",
        "resetLogisticsDvyAction",
        "selectLogisticsDomain",
        "makeLogisticsDvy"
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
        "file": "app/containers/Otdlogistics/index.js",
        "lines": 66
      },
      {
        "file": "app/containers/Otdlogistics/sagas.js",
        "lines": 38
      },
      {
        "file": "app/containers/Otdlogistics/actions.js",
        "lines": 37
      },
      {
        "file": "app/containers/Otdlogistics/reducer.js",
        "lines": 33
      },
      {
        "file": "app/containers/Otdlogistics/selectors.js",
        "lines": 31
      },
      {
        "file": "app/containers/Otdlogistics/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/Otdlogistics/messages.js",
        "lines": 18
      },
      {
        "file": "app/containers/Otdlogistics/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/Otdlogistics/constants.js",
        "lines": 11
      },
      {
        "file": "app/containers/Otdlogistics/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Otdlogistics/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Otdlogistics/tests/reducer.test.js",
        "lines": 10
      },
      {
        "file": "app/components/Otdlogistics/otdLogistics.scss",
        "lines": 78
      },
      {
        "file": "app/components/Otdlogistics/index.js",
        "lines": 58
      },
      {
        "file": "app/components/Otdlogistics/messages.js",
        "lines": 22
      },
      {
        "file": "app/components/Otdlogistics/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/ApplyExpresses/index.js",
        "lines": 148
      },
      {
        "file": "app/containers/ApplyExpresses/sagas.js",
        "lines": 91
      },
      {
        "file": "app/containers/ApplyExpresses/actions.js",
        "lines": 45
      },
      {
        "file": "app/containers/ApplyExpresses/messages.js",
        "lines": 39
      },
      {
        "file": "app/containers/ApplyExpresses/reducer.js",
        "lines": 35
      },
      {
        "file": "app/containers/ApplyExpresses/selectors.js",
        "lines": 35
      },
      {
        "file": "app/containers/ApplyExpresses/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/ApplyExpresses/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/ApplyExpresses/constants.js",
        "lines": 13
      },
      {
        "file": "app/containers/ApplyExpresses/applyexpress.scss",
        "lines": 12
      },
      {
        "file": "app/containers/ApplyExpresses/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/ApplyExpresses/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/ApplyExpresses/tests/reducer.test.js",
        "lines": 10
      },
      {
        "file": "app/containers/Logistics/index.js",
        "lines": 104
      },
      {
        "file": "app/containers/Logistics/sagas.js",
        "lines": 57
      },
      {
        "file": "app/containers/Logistics/actions.js",
        "lines": 39
      },
      {
        "file": "app/containers/Logistics/logistics.scss",
        "lines": 39
      },
      {
        "file": "app/containers/Logistics/reducer.js",
        "lines": 35
      },
      {
        "file": "app/containers/Logistics/selectors.js",
        "lines": 30
      },
      {
        "file": "app/containers/Logistics/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/Logistics/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/Logistics/constants.js",
        "lines": 12
      },
      {
        "file": "app/containers/Logistics/messages.js",
        "lines": 11
      },
      {
        "file": "app/containers/Logistics/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Logistics/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Logistics/tests/reducer.test.js",
        "lines": 10
      }
    ],
    "confidence": 0,
    "aliases": [
      {
        "key": "e-commerce-wap::app/containers/ApplyExpresses",
        "name": "app/containers/ApplyExpresses",
        "label": "ApplyExpresses",
        "path": "/applyexpress",
        "dir": "app/containers/ApplyExpresses",
        "modules": 1
      },
      {
        "key": "e-commerce-wap::app/containers/Logistics",
        "name": "app/containers/Logistics",
        "label": "Logistics",
        "path": "/logistics",
        "dir": "app/containers/Logistics",
        "modules": 1
      }
    ],
    "family": "logistics",
    "familyLabel": "物流配送"
  },
  {
    "key": "e-commerce-wap::app/containers/Comment",
    "label": "评价",
    "name": "评价",
    "page": {
      "path": "/comment",
      "rawPath": "/comment",
      "name": "Comment",
      "kind": "form",
      "dir": "app/containers/Comment",
      "from": "route",
      "content": {
        "labels": [
          "发表评价",
          "宝贝评分",
          "提交",
          "上传文件不得超过5M!",
          "字数超过两百个！",
          "请写下购物体会（长度在1-200字之内）",
          "提交评价",
          "已评价",
          "暂无评论",
          "我的评价"
        ],
        "stateKeys": [
          "CommentResult",
          "CommentResult.res",
          "res",
          "err",
          "time",
          "judge",
          "start",
          "star",
          "flag",
          "files",
          "starPic",
          "pic",
          "text",
          "itemfrom",
          "submit",
          "prodId",
          "prodScore",
          "content",
          "img",
          "subItemId",
          "mycommentResult",
          "mycommentResult.res",
          "comment"
        ],
        "actions": [
          "DEFAULT_ACTION",
          "COMMENT_ACTION",
          "COMMENT_DONE_ACTION",
          "COMMENT_ERROR",
          "MYCOMMENT_ACTION",
          "MYCOMMENT_DONE_ACTION",
          "MYCOMMENT_ERROR",
          "SET_ACTION"
        ],
        "enums": [],
        "actionFns": [
          "defaultAction",
          "commentAction",
          "commentDoneAction",
          "commentError",
          "mycommentAction",
          "mycommentDoneAction",
          "setAction",
          "mycommentError"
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
          },
          {
            "name": "Constant",
            "from": "../../config/CONSTANT"
          },
          {
            "name": "MyScroll",
            "from": "../../components/MyScroll"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "Comment",
        "label": "Comment",
        "dir": "app/containers/Comment",
        "type": "功能目录",
        "file": "app/containers/Comment/index.js",
        "lines": 335,
        "fileCount": 7,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Comment",
            "DEFAULT_ACTION",
            "COMMENT_ACTION",
            "COMMENT_DONE_ACTION",
            "COMMENT_ERROR",
            "defaultAction",
            "commentAction",
            "commentDoneAction",
            "commentError",
            "applyComment",
            "defaultSaga",
            "comment",
            "default",
            "selectCommentDomain",
            "makeSelectResult"
          ],
          "imports": [
            "react",
            "react-redux",
            "reselect",
            "react-router",
            "antd-mobile",
            "enzyme",
            "redux-saga",
            "react-router-redux",
            "immutable"
          ],
          "elements": [
            "Comment"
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
              "file": "app/containers/Comment/index.js",
              "lines": 335
            },
            {
              "file": "app/containers/Comment/comment.css",
              "lines": 135
            },
            {
              "file": "app/containers/Comment/comment.scss",
              "lines": 124
            },
            {
              "file": "app/containers/Comment/actions.js",
              "lines": 54
            },
            {
              "file": "app/containers/Comment/sagas.js",
              "lines": 54
            },
            {
              "file": "app/containers/Comment/reducer.js",
              "lines": 35
            },
            {
              "file": "app/containers/Comment/selectors.js",
              "lines": 33
            },
            {
              "file": "app/containers/Comment/messages.js",
              "lines": 31
            },
            {
              "file": "app/containers/Comment/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/Comment/star.png",
              "lines": 18
            },
            {
              "file": "app/containers/Comment/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/Comment/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Comment/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Comment/constants.js",
              "lines": 10
            },
            {
              "file": "app/containers/Comment/tests/reducer.test.js",
              "lines": 10
            },
            {
              "file": "app/containers/Comment/star.gif",
              "lines": 5
            }
          ]
        }
      },
      {
        "name": "Mycomment",
        "label": "Mycomment",
        "dir": "app/containers/Mycomment",
        "type": "功能目录",
        "file": "app/containers/Mycomment/index.js",
        "lines": 181,
        "fileCount": 7,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Mycomment",
            "DEFAULT_ACTION",
            "MYCOMMENT_ACTION",
            "MYCOMMENT_DONE_ACTION",
            "MYCOMMENT_ERROR",
            "SET_ACTION",
            "defaultAction",
            "mycommentAction",
            "mycommentDoneAction",
            "setAction",
            "mycommentError",
            "mycommentSaga",
            "getDataJson",
            "defaultSaga",
            "default",
            "selectMycommentDomain",
            "makeSelectMYCOMMENT",
            "makeSelectitem"
          ],
          "imports": [
            "react",
            "react-redux",
            "reselect",
            "react-router",
            "react-router-redux",
            "config",
            "enzyme",
            "redux-saga",
            "immutable"
          ],
          "elements": [
            "Mycomment"
          ],
          "props": [
            "setData",
            "pushUrlAction",
            "MYCOMMENT",
            "getMycommentData"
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
              "file": "app/containers/Mycomment/index.js",
              "lines": 181
            },
            {
              "file": "app/containers/Mycomment/mycomment.css",
              "lines": 90
            },
            {
              "file": "app/containers/Mycomment/mycomment.scss",
              "lines": 54
            },
            {
              "file": "app/containers/Mycomment/actions.js",
              "lines": 53
            },
            {
              "file": "app/containers/Mycomment/sagas.js",
              "lines": 52
            },
            {
              "file": "app/containers/Mycomment/selectors.js",
              "lines": 41
            },
            {
              "file": "app/containers/Mycomment/reducer.js",
              "lines": 40
            },
            {
              "file": "app/containers/Mycomment/messages.js",
              "lines": 23
            },
            {
              "file": "app/containers/Mycomment/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/Mycomment/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/Mycomment/constants.js",
              "lines": 11
            },
            {
              "file": "app/containers/Mycomment/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Mycomment/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Mycomment/tests/reducer.test.js",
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
        "mycommentSaga",
        "getDataJson",
        "selectMycommentDomain",
        "makeSelectMYCOMMENT",
        "makeSelectitem"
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
        "file": "app/containers/Comment/index.js",
        "lines": 335
      },
      {
        "file": "app/containers/Comment/comment.css",
        "lines": 135
      },
      {
        "file": "app/containers/Comment/comment.scss",
        "lines": 124
      },
      {
        "file": "app/containers/Comment/actions.js",
        "lines": 54
      },
      {
        "file": "app/containers/Comment/sagas.js",
        "lines": 54
      },
      {
        "file": "app/containers/Comment/reducer.js",
        "lines": 35
      },
      {
        "file": "app/containers/Comment/selectors.js",
        "lines": 33
      },
      {
        "file": "app/containers/Comment/messages.js",
        "lines": 31
      },
      {
        "file": "app/containers/Comment/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/Comment/star.png",
        "lines": 18
      },
      {
        "file": "app/containers/Comment/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/Comment/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Comment/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Comment/constants.js",
        "lines": 10
      },
      {
        "file": "app/containers/Comment/tests/reducer.test.js",
        "lines": 10
      },
      {
        "file": "app/containers/Comment/star.gif",
        "lines": 5
      },
      {
        "file": "app/containers/Mycomment/index.js",
        "lines": 181
      },
      {
        "file": "app/containers/Mycomment/mycomment.css",
        "lines": 90
      },
      {
        "file": "app/containers/Mycomment/mycomment.scss",
        "lines": 54
      },
      {
        "file": "app/containers/Mycomment/actions.js",
        "lines": 53
      },
      {
        "file": "app/containers/Mycomment/sagas.js",
        "lines": 52
      },
      {
        "file": "app/containers/Mycomment/selectors.js",
        "lines": 41
      },
      {
        "file": "app/containers/Mycomment/reducer.js",
        "lines": 40
      },
      {
        "file": "app/containers/Mycomment/messages.js",
        "lines": 23
      },
      {
        "file": "app/containers/Mycomment/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/Mycomment/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/Mycomment/constants.js",
        "lines": 11
      },
      {
        "file": "app/containers/Mycomment/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Mycomment/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Mycomment/tests/reducer.test.js",
        "lines": 10
      }
    ],
    "confidence": 0,
    "aliases": [
      {
        "key": "e-commerce-wap::app/containers/Mycomment",
        "name": "app/containers/Mycomment",
        "label": "Mycomment",
        "path": "/my-comment",
        "dir": "app/containers/Mycomment",
        "modules": 1
      }
    ],
    "family": "comment",
    "familyLabel": "评价"
  },
  {
    "key": "e-commerce-wap::app/containers/configuration",
    "label": "配置与设置",
    "name": "配置与设置",
    "page": {
      "path": "/mycarconfig",
      "rawPath": "/mycarconfig",
      "name": "MyCarConfig",
      "kind": "form",
      "dir": "app/containers/MyCarConfig",
      "from": "route",
      "content": {
        "labels": [
          "配置ID无效!",
          "您的爱车",
          "车身",
          "发动机",
          "配置线",
          "内饰",
          "选装包",
          "总价",
          "定制信息",
          "立即购买",
          "我的定制",
          "没有您的定制信息",
          "完成",
          "编辑"
        ],
        "stateKeys": [
          "configData",
          "configData.res",
          "err",
          "res",
          "configName",
          "qrcodeUrl",
          "customizationlist",
          "edit",
          "list"
        ],
        "actions": [
          "DEFAULT_ACTION",
          "LOAD_CONFIG_ACTION",
          "LOAD_CONFIG_SUCC_ACTION",
          "LOAD_CONFIG_ERR_ACTION",
          "LOAD_CONFIG_NAME_ACTION",
          "LOAD_CONFIG_NAME_DONE_ACTION",
          "LOAD_CUSTOMIZATIONLIST_ACTION",
          "LOAD_DONE_ACTION",
          "LOAD_ERR_ACTION",
          "DELETE_ACTION",
          "DELETE_ERR_ACTION"
        ],
        "enums": [],
        "actionFns": [
          "defaultAction",
          "loadConfigAction",
          "loadConfigSuccAction",
          "loadConfigErrAction",
          "loadConfigNameAction",
          "loadConfigNameDoneAction",
          "loadCustomizationListActoin",
          "loadCustomizationListDoneActoin",
          "loadErrorActoin",
          "deleteAction",
          "deleteErrorActoin"
        ],
        "components": [
          {
            "name": "PageTitle",
            "from": "../../components/PageTitle"
          },
          {
            "name": "CustomizationList",
            "from": "../../components/CustomizationList"
          },
          {
            "name": "LoadingIndicator",
            "from": "../../components/LoadingIndicator"
          },
          {
            "name": "EmptyPage",
            "from": "../../components/EmptyPage/index"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "configuration",
        "label": "配置中心",
        "dir": "app/containers/configuration",
        "type": "功能目录",
        "file": "app/containers/configuration/SummaryPage/index.js",
        "lines": 226,
        "fileCount": 7,
        "empty": "",
        "pattern": "detail",
        "patternLabel": "详情页",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "SummaryPage",
            "Interior",
            "Exterior",
            "OutsideColor",
            "EngineLine",
            "OptionalPackage",
            "default"
          ],
          "imports": [
            "react",
            "react-redux",
            "react-router-redux",
            "reselect",
            "components",
            "containers",
            "config",
            "antd-mobile",
            "react-router",
            "react-collapse"
          ],
          "elements": [
            "ChooseColor",
            "MatchPreview",
            "ConfigurationFooter",
            "FontreCar",
            "PageTitle",
            "ConfigurationHeader",
            "Steper",
            "Collapse",
            "EngineLineContent"
          ],
          "props": [
            "AppEngineLineList",
            "SelectPackage",
            "location",
            "changeCar",
            "changeHeaderStatus",
            "ConfigData",
            "getConfigData",
            "InsideColor",
            "InsideColorIndex",
            "OutsideColor",
            "swipeisOpen",
            "changeSwipeisOpen",
            "EngineLine",
            "EngineLineIndex",
            "OutsideColorIndex",
            "EngineSelected",
            "OutSideIndex",
            "ColorInfoData",
            "setInsideColor",
            "pushUrlAction",
            "changeEngineLineIndex",
            "changeInsideArray",
            "OutSideColor",
            "changeDisplay"
          ],
          "state": [
            "configname",
            "display",
            "changeClass",
            "_idx",
            "_sceneIdx",
            "_btnShow",
            "loadingBackground",
            "openstatus",
            "false",
            "selectIndex",
            "checkImages",
            "uncheckImages",
            "carblack",
            "cargray",
            "lightColors",
            "ivalue",
            "currentLightImg",
            "arrLightImg"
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
              "file": "app/containers/configuration/SummaryPage/index.js",
              "lines": 226
            },
            {
              "file": "app/containers/configuration/OutsideColor/FontreCar.js",
              "lines": 192
            },
            {
              "file": "app/containers/configuration/Interior/index.js",
              "lines": 190
            },
            {
              "file": "app/containers/configuration/FontreCar/exterior/index.js",
              "lines": 182
            },
            {
              "file": "app/containers/configuration/OutsideColor/index.js",
              "lines": 175
            },
            {
              "file": "app/containers/configuration/EngineLine/index.js",
              "lines": 173
            },
            {
              "file": "app/containers/configuration/OptionalPackage/index.js",
              "lines": 173
            },
            {
              "file": "app/containers/configuration/FontreCar/interior/index.js",
              "lines": 139
            },
            {
              "file": "app/containers/configuration/FontreCar/interior/index.css",
              "lines": 133
            },
            {
              "file": "app/containers/configuration/FontreCar/exterior/index.css",
              "lines": 120
            },
            {
              "file": "app/containers/configuration/SelectedPackages/index.js",
              "lines": 120
            },
            {
              "file": "app/containers/configuration/CarConfigMenu/index.js",
              "lines": 119
            },
            {
              "file": "app/containers/configuration/FontreCar/index.js",
              "lines": 115
            },
            {
              "file": "app/containers/configuration/EngineLine/enginelineStyle.scss",
              "lines": 98
            },
            {
              "file": "app/containers/configuration/Engine/index.js",
              "lines": 91
            },
            {
              "file": "app/containers/configuration/EngineComparison/index.js",
              "lines": 91
            },
            {
              "file": "app/containers/configuration/SummaryPage/index.scss",
              "lines": 78
            },
            {
              "file": "app/containers/configuration/OutsideColor/FontreGL.css",
              "lines": 75
            },
            {
              "file": "app/containers/configuration/OutsideColor/sagas.js",
              "lines": 75
            },
            {
              "file": "app/containers/configuration/SelectedPackages/selectedPackages.css",
              "lines": 68
            },
            {
              "file": "app/containers/configuration/FontreCar/interior/img/stopEngine.png",
              "lines": 64
            },
            {
              "file": "app/containers/configuration/SelectedPackages/selectedPackagesStyle.scss",
              "lines": 63
            },
            {
              "file": "app/containers/configuration/FontreCar/interior/img/ambientLight_yellow.png",
              "lines": 51
            },
            {
              "file": "app/containers/configuration/OutsideColor/actions.js",
              "lines": 50
            },
            {
              "file": "app/containers/configuration/OutsideColor/reducer.js",
              "lines": 44
            },
            {
              "file": "app/containers/configuration/SummaryPage/messages.js",
              "lines": 44
            },
            {
              "file": "app/containers/configuration/FontreCar/interior/img/ambientLight_white.png",
              "lines": 43
            },
            {
              "file": "app/containers/configuration/OutsideColor/selectors.js",
              "lines": 40
            },
            {
              "file": "app/containers/configuration/FontreCar/index.css",
              "lines": 39
            },
            {
              "file": "app/containers/configuration/SummaryPage/reducer.js",
              "lines": 38
            },
            {
              "file": "app/containers/configuration/SummaryPage/actions.js",
              "lines": 37
            },
            {
              "file": "app/containers/configuration/SummaryPage/sagas.js",
              "lines": 36
            },
            {
              "file": "app/containers/configuration/CarConfigMenu/sagas.js",
              "lines": 35
            },
            {
              "file": "app/containers/configuration/FontreCar/interior/img/ambientLight_blue.png",
              "lines": 35
            },
            {
              "file": "app/containers/configuration/FontreCar/interior/img/exteriorImg.png",
              "lines": 35
            },
            {
              "file": "app/containers/configuration/CarConfigMenu/reducer.js",
              "lines": 33
            },
            {
              "file": "app/containers/configuration/EngineLine/messages.js",
              "lines": 33
            },
            {
              "file": "app/containers/configuration/CarConfigMenu/selectors.js",
              "lines": 31
            },
            {
              "file": "app/containers/configuration/FontreCar/exterior/img/scene_normal.png",
              "lines": 31
            },
            {
              "file": "app/containers/configuration/Interior/selectors.js",
              "lines": 31
            }
          ]
        }
      },
      {
        "name": "configuration",
        "label": "配置中心",
        "dir": "app/components/configuration",
        "type": "功能目录",
        "file": "app/components/configuration/SummaryContent/index.js",
        "lines": 328,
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
            "react",
            "react-redux",
            "reselect",
            "config",
            "styled-components",
            "containers",
            "react-id-swiper",
            "components",
            "react-router",
            "react-collapse"
          ],
          "elements": [
            "Swiper",
            "Link",
            "Collapse",
            "EngineSwiper"
          ],
          "props": [
            "AppEngineLineList",
            "ConfigDataById",
            "EngineLine",
            "EngineLineIndex",
            "UserSelectedOpc",
            "engineIndex",
            "changeEngineIndex",
            "engine",
            "changeEngine",
            "EngineLineList",
            "changeEngineLine",
            "swipeIndex",
            "insides",
            "changeColor",
            "colorflag",
            "changeOutSideIndex",
            "changeOutSideColor",
            "colorList",
            "changeInsideColorIndex",
            "changeInsideColor",
            "packageList",
            "packageFlag",
            "changeFlag",
            "SelectedPackageList"
          ],
          "state": [
            "isIdx",
            "Idx",
            "selectedList",
            "isopen",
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
              "file": "app/components/configuration/SummaryContent/index.js",
              "lines": 328
            },
            {
              "file": "app/components/configuration/EngineCompare/index.js",
              "lines": 199
            },
            {
              "file": "app/components/configuration/ChooseColor/index.js",
              "lines": 183
            },
            {
              "file": "app/components/configuration/EngineCompare/enginecompare.css",
              "lines": 178
            },
            {
              "file": "app/components/configuration/OptionalPacSwipe/index.js",
              "lines": 162
            },
            {
              "file": "app/components/configuration/PriceList/index.js",
              "lines": 139
            },
            {
              "file": "app/components/configuration/InteriorColor/index.js",
              "lines": 136
            },
            {
              "file": "app/components/configuration/EngineContent/index.js",
              "lines": 132
            },
            {
              "file": "app/components/configuration/SummaryContent/summaryContentStyle.scss",
              "lines": 122
            },
            {
              "file": "app/components/configuration/ConfigurationHeader/index.js",
              "lines": 118
            },
            {
              "file": "app/components/configuration/MatchPreview/index.js",
              "lines": 106
            },
            {
              "file": "app/components/configuration/EngineLineContent/index.js",
              "lines": 97
            },
            {
              "file": "app/components/configuration/PackageDetail/packageDetailStyle.scss",
              "lines": 94
            },
            {
              "file": "app/components/configuration/EngineSwiper/index.js",
              "lines": 91
            },
            {
              "file": "app/components/configuration/SummaryContent/summaryContent.css",
              "lines": 91
            },
            {
              "file": "app/components/configuration/EngineContent/engine.css",
              "lines": 88
            },
            {
              "file": "app/components/configuration/ConfigurationFooter/index.js",
              "lines": 83
            },
            {
              "file": "app/components/configuration/PackageDetail/index.js",
              "lines": 82
            },
            {
              "file": "app/components/configuration/MatchPreview/matchPreview.css",
              "lines": 71
            },
            {
              "file": "app/components/configuration/PriceList/priceListStyle.scss",
              "lines": 64
            },
            {
              "file": "app/components/configuration/Steper/step.css",
              "lines": 59
            },
            {
              "file": "app/components/configuration/Steper/index.js",
              "lines": 58
            },
            {
              "file": "app/components/configuration/CarInterior/index.js",
              "lines": 54
            },
            {
              "file": "app/components/configuration/ConfigurationFooter/configurationFooterStyle.scss",
              "lines": 54
            },
            {
              "file": "app/components/configuration/ChooseColor/interiorColorStyle.scss",
              "lines": 53
            },
            {
              "file": "app/components/configuration/InteriorColor/interiorColorStyle.scss",
              "lines": 53
            },
            {
              "file": "app/components/configuration/OptionalPacSwipe/optionalPacSwipeStyle.scss",
              "lines": 50
            },
            {
              "file": "app/components/configuration/EngineCompare/enginecompareStyle.scss",
              "lines": 48
            },
            {
              "file": "app/components/configuration/ConfigurationHeader/configurationHeaderStyle.scss",
              "lines": 45
            },
            {
              "file": "app/components/configuration/SummaryContent/messages.js",
              "lines": 39
            },
            {
              "file": "app/components/configuration/PriceList/messages.js",
              "lines": 32
            },
            {
              "file": "app/components/configuration/Steper/messages.js",
              "lines": 32
            },
            {
              "file": "app/components/configuration/EngineCompare/messages.js",
              "lines": 28
            },
            {
              "file": "app/components/configuration/EngineLineContent/enginelinecontent.css",
              "lines": 24
            },
            {
              "file": "app/components/configuration/CarInterior/index.scss",
              "lines": 14
            },
            {
              "file": "app/components/configuration/CarInterior/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/components/configuration/ChooseColor/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/components/configuration/ConfigurationFooter/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/components/configuration/ConfigurationHeader/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/components/configuration/EngineCompare/tests/index.test.js",
              "lines": 11
            }
          ]
        }
      },
      {
        "name": "MyCarConfig",
        "label": "配置中心",
        "dir": "app/containers/MyCarConfig",
        "type": "功能目录",
        "file": "app/containers/MyCarConfig/index.js",
        "lines": 280,
        "fileCount": 7,
        "empty": "",
        "pattern": "settings",
        "patternLabel": "设置配置",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "MyCarConfig",
            "DEFAULT_ACTION",
            "LOAD_CONFIG_ACTION",
            "LOAD_CONFIG_SUCC_ACTION",
            "LOAD_CONFIG_ERR_ACTION",
            "LOAD_CONFIG_NAME_ACTION",
            "LOAD_CONFIG_NAME_DONE_ACTION",
            "defaultSaga",
            "getConfigByConfigId",
            "loadConfigNameSaga",
            "getConfigNameByid",
            "defaultAction",
            "loadConfigAction",
            "loadConfigSuccAction",
            "loadConfigErrAction",
            "loadConfigNameAction",
            "loadConfigNameDoneAction",
            "default"
          ],
          "imports": [
            "react",
            "react-router-redux",
            "react-redux",
            "reselect",
            "components",
            "antd-mobile",
            "config",
            "enzyme",
            "redux-saga",
            "react-intl",
            "immutable",
            "qrcode.react"
          ],
          "elements": [
            "MyCarConfig"
          ],
          "props": [],
          "state": [
            "qrcodeUrl"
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
              "file": "app/containers/MyCarConfig/index.js",
              "lines": 280
            },
            {
              "file": "app/containers/MyCarConfig/index.scss",
              "lines": 129
            },
            {
              "file": "app/containers/MyCarConfig/sagas.js",
              "lines": 58
            },
            {
              "file": "app/containers/MyCarConfig/actions.js",
              "lines": 52
            },
            {
              "file": "app/containers/MyCarConfig/messages.js",
              "lines": 50
            },
            {
              "file": "app/containers/MyCarConfig/reducer.js",
              "lines": 45
            },
            {
              "file": "app/containers/MyCarConfig/selectors.js",
              "lines": 35
            },
            {
              "file": "app/containers/MyCarConfig/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/MyCarConfig/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/MyCarConfig/constants.js",
              "lines": 13
            },
            {
              "file": "app/containers/MyCarConfig/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/MyCarConfig/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/MyCarConfig/tests/reducer.test.js",
              "lines": 10
            }
          ]
        }
      },
      {
        "name": "MyCustomizationList",
        "label": "列表页",
        "dir": "app/containers/MyCustomizationList",
        "type": "功能目录",
        "file": "app/containers/MyCustomizationList/index.js",
        "lines": 113,
        "fileCount": 7,
        "empty": "",
        "pattern": "settings",
        "patternLabel": "设置配置",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "MyCustomizationList",
            "DEFAULT_ACTION",
            "LOAD_CUSTOMIZATIONLIST_ACTION",
            "LOAD_DONE_ACTION",
            "LOAD_ERR_ACTION",
            "DELETE_ACTION",
            "DELETE_ERR_ACTION",
            "defaultSaga",
            "loadCustomizationList",
            "deleteSaga",
            "deleteList",
            "defaultAction",
            "loadCustomizationListActoin",
            "loadCustomizationListDoneActoin",
            "loadErrorActoin",
            "deleteAction",
            "deleteErrorActoin",
            "default",
            "selectMyCustomizationListDomain",
            "makeSelectMyCustomizationList",
            "makeSelectCustomizationList"
          ],
          "imports": [
            "react",
            "react-redux",
            "reselect",
            "react-router-redux",
            "config",
            "enzyme",
            "redux-saga",
            "antd-mobile",
            "immutable"
          ],
          "elements": [
            "CustomizationList",
            "EmptyPage",
            "MyCustomizationList"
          ],
          "props": [
            "MyCustomizationList",
            "loadCustomizationList"
          ],
          "state": [
            "edit",
            "list"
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
              "file": "app/containers/MyCustomizationList/index.js",
              "lines": 113
            },
            {
              "file": "app/containers/MyCustomizationList/sagas.js",
              "lines": 63
            },
            {
              "file": "app/containers/MyCustomizationList/actions.js",
              "lines": 50
            },
            {
              "file": "app/containers/MyCustomizationList/reducer.js",
              "lines": 38
            },
            {
              "file": "app/containers/MyCustomizationList/selectors.js",
              "lines": 31
            },
            {
              "file": "app/containers/MyCustomizationList/messages.js",
              "lines": 22
            },
            {
              "file": "app/containers/MyCustomizationList/index.scss",
              "lines": 19
            },
            {
              "file": "app/containers/MyCustomizationList/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/MyCustomizationList/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/MyCustomizationList/constants.js",
              "lines": 14
            },
            {
              "file": "app/containers/MyCustomizationList/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/MyCustomizationList/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/MyCustomizationList/tests/reducer.test.js",
              "lines": 10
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
      "exports": [
        "MyCustomizationList",
        "LOAD_CUSTOMIZATIONLIST_ACTION",
        "LOAD_DONE_ACTION",
        "LOAD_ERR_ACTION",
        "DELETE_ACTION",
        "DELETE_ERR_ACTION",
        "loadCustomizationList",
        "deleteSaga",
        "deleteList",
        "loadCustomizationListActoin",
        "loadCustomizationListDoneActoin",
        "loadErrorActoin",
        "deleteAction",
        "deleteErrorActoin",
        "selectMyCustomizationListDomain",
        "makeSelectMyCustomizationList",
        "makeSelectCustomizationList"
      ],
      "imports": [],
      "elements": [],
      "props": [
        "MyCustomizationList",
        "loadCustomizationList"
      ],
      "state": [
        "edit",
        "list"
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
        "file": "app/containers/configuration/SummaryPage/index.js",
        "lines": 226
      },
      {
        "file": "app/containers/configuration/OutsideColor/FontreCar.js",
        "lines": 192
      },
      {
        "file": "app/containers/configuration/Interior/index.js",
        "lines": 190
      },
      {
        "file": "app/containers/configuration/FontreCar/exterior/index.js",
        "lines": 182
      },
      {
        "file": "app/containers/configuration/OutsideColor/index.js",
        "lines": 175
      },
      {
        "file": "app/containers/configuration/EngineLine/index.js",
        "lines": 173
      },
      {
        "file": "app/containers/configuration/OptionalPackage/index.js",
        "lines": 173
      },
      {
        "file": "app/containers/configuration/FontreCar/interior/index.js",
        "lines": 139
      },
      {
        "file": "app/containers/configuration/FontreCar/interior/index.css",
        "lines": 133
      },
      {
        "file": "app/containers/configuration/FontreCar/exterior/index.css",
        "lines": 120
      },
      {
        "file": "app/containers/configuration/SelectedPackages/index.js",
        "lines": 120
      },
      {
        "file": "app/containers/configuration/CarConfigMenu/index.js",
        "lines": 119
      },
      {
        "file": "app/containers/configuration/FontreCar/index.js",
        "lines": 115
      },
      {
        "file": "app/containers/configuration/EngineLine/enginelineStyle.scss",
        "lines": 98
      },
      {
        "file": "app/containers/configuration/Engine/index.js",
        "lines": 91
      },
      {
        "file": "app/containers/configuration/EngineComparison/index.js",
        "lines": 91
      },
      {
        "file": "app/containers/configuration/SummaryPage/index.scss",
        "lines": 78
      },
      {
        "file": "app/containers/configuration/OutsideColor/FontreGL.css",
        "lines": 75
      },
      {
        "file": "app/containers/configuration/OutsideColor/sagas.js",
        "lines": 75
      },
      {
        "file": "app/containers/configuration/SelectedPackages/selectedPackages.css",
        "lines": 68
      },
      {
        "file": "app/containers/configuration/FontreCar/interior/img/stopEngine.png",
        "lines": 64
      },
      {
        "file": "app/containers/configuration/SelectedPackages/selectedPackagesStyle.scss",
        "lines": 63
      },
      {
        "file": "app/containers/configuration/FontreCar/interior/img/ambientLight_yellow.png",
        "lines": 51
      },
      {
        "file": "app/containers/configuration/OutsideColor/actions.js",
        "lines": 50
      },
      {
        "file": "app/containers/configuration/OutsideColor/reducer.js",
        "lines": 44
      },
      {
        "file": "app/containers/configuration/SummaryPage/messages.js",
        "lines": 44
      },
      {
        "file": "app/containers/configuration/FontreCar/interior/img/ambientLight_white.png",
        "lines": 43
      },
      {
        "file": "app/containers/configuration/OutsideColor/selectors.js",
        "lines": 40
      },
      {
        "file": "app/containers/configuration/FontreCar/index.css",
        "lines": 39
      },
      {
        "file": "app/containers/configuration/SummaryPage/reducer.js",
        "lines": 38
      },
      {
        "file": "app/containers/configuration/SummaryPage/actions.js",
        "lines": 37
      },
      {
        "file": "app/containers/configuration/SummaryPage/sagas.js",
        "lines": 36
      },
      {
        "file": "app/containers/configuration/CarConfigMenu/sagas.js",
        "lines": 35
      },
      {
        "file": "app/containers/configuration/FontreCar/interior/img/ambientLight_blue.png",
        "lines": 35
      },
      {
        "file": "app/containers/configuration/FontreCar/interior/img/exteriorImg.png",
        "lines": 35
      },
      {
        "file": "app/containers/configuration/CarConfigMenu/reducer.js",
        "lines": 33
      },
      {
        "file": "app/containers/configuration/EngineLine/messages.js",
        "lines": 33
      },
      {
        "file": "app/containers/configuration/CarConfigMenu/selectors.js",
        "lines": 31
      },
      {
        "file": "app/containers/configuration/FontreCar/exterior/img/scene_normal.png",
        "lines": 31
      },
      {
        "file": "app/containers/configuration/Interior/selectors.js",
        "lines": 31
      },
      {
        "file": "app/components/configuration/SummaryContent/index.js",
        "lines": 328
      },
      {
        "file": "app/components/configuration/EngineCompare/index.js",
        "lines": 199
      },
      {
        "file": "app/components/configuration/ChooseColor/index.js",
        "lines": 183
      },
      {
        "file": "app/components/configuration/EngineCompare/enginecompare.css",
        "lines": 178
      },
      {
        "file": "app/components/configuration/OptionalPacSwipe/index.js",
        "lines": 162
      },
      {
        "file": "app/components/configuration/PriceList/index.js",
        "lines": 139
      },
      {
        "file": "app/components/configuration/InteriorColor/index.js",
        "lines": 136
      },
      {
        "file": "app/components/configuration/EngineContent/index.js",
        "lines": 132
      },
      {
        "file": "app/components/configuration/SummaryContent/summaryContentStyle.scss",
        "lines": 122
      },
      {
        "file": "app/components/configuration/ConfigurationHeader/index.js",
        "lines": 118
      },
      {
        "file": "app/components/configuration/MatchPreview/index.js",
        "lines": 106
      },
      {
        "file": "app/components/configuration/EngineLineContent/index.js",
        "lines": 97
      },
      {
        "file": "app/components/configuration/PackageDetail/packageDetailStyle.scss",
        "lines": 94
      },
      {
        "file": "app/components/configuration/EngineSwiper/index.js",
        "lines": 91
      },
      {
        "file": "app/components/configuration/SummaryContent/summaryContent.css",
        "lines": 91
      },
      {
        "file": "app/components/configuration/EngineContent/engine.css",
        "lines": 88
      },
      {
        "file": "app/components/configuration/ConfigurationFooter/index.js",
        "lines": 83
      },
      {
        "file": "app/components/configuration/PackageDetail/index.js",
        "lines": 82
      },
      {
        "file": "app/components/configuration/MatchPreview/matchPreview.css",
        "lines": 71
      },
      {
        "file": "app/components/configuration/PriceList/priceListStyle.scss",
        "lines": 64
      }
    ],
    "confidence": 0,
    "aliases": [
      {
        "key": "e-commerce-wap::app/containers/MyCarConfig",
        "name": "app/containers/MyCarConfig",
        "label": "MyCarConfig",
        "path": "/mycarconfig",
        "dir": "app/containers/MyCarConfig",
        "modules": 1
      },
      {
        "key": "e-commerce-wap::app/containers/MyCustomizationList",
        "name": "app/containers/MyCustomizationList",
        "label": "MyCustomizationList",
        "path": "/mycarconfiglist",
        "dir": "app/containers/MyCustomizationList",
        "modules": 1
      }
    ],
    "family": "config",
    "familyLabel": "配置与设置"
  },
  {
    "key": "e-commerce-wap::app/containers/Couponcenter",
    "label": "优惠券",
    "name": "优惠券",
    "page": {
      "path": "/my-coupon",
      "rawPath": "/my-coupon/:type",
      "name": "MyCoupon",
      "kind": "account",
      "dir": "app/containers/MyCoupon",
      "from": "route",
      "content": {
        "labels": [
          "领卷中心",
          "元",
          "可使用优惠劵",
          "领取密令优惠劵",
          "激活成功"
        ],
        "stateKeys": [
          "index",
          "couponList",
          "couponList.res",
          "activation",
          "activation.res",
          "err",
          "res",
          "judge",
          "currentId"
        ],
        "actions": [
          "DEFAULT_ACTION",
          "COIL_ACTION",
          "DCOUPON_ACTION",
          "COLLAR_ACTION",
          "CLEAR_ACTION",
          "CLEARSTORE_ACTION",
          "LOAD_API_COUPON_ACTION",
          "LOAD_API_COUPON_DONE_ACTION",
          "LOAD_API_ERROR_ACTION",
          "VERIFI_ACTION",
          "VERIFI_DONE_ACTION",
          "ACTIVATION_ACTION",
          "ACTIVATION_DONE_ACTION"
        ],
        "enums": [],
        "actionFns": [
          "coilAction",
          "dcouponAction",
          "defaultAction",
          "collarAction",
          "clearAction",
          "ClearStoreAction",
          "loadApiCouponAction",
          "loadApiCouponDoneAction",
          "loadApiErrorAction",
          "VerifiAction",
          "VerifiDoneAction",
          "activationAction",
          "activationDoneAction"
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
            "name": "EmptyPage",
            "from": "../../components/EmptyPage/index"
          },
          {
            "name": "PageTitle",
            "from": "../../components/PageTitle"
          },
          {
            "name": "MyScroll",
            "from": "../../components/MyScroll"
          },
          {
            "name": "CouponLists",
            "from": "../../components/CouponLists"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "Couponcenter",
        "label": "Couponcenter",
        "dir": "app/containers/Couponcenter",
        "type": "功能目录",
        "file": "app/containers/Couponcenter/index.js",
        "lines": 179,
        "fileCount": 7,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Couponcenter",
            "DEFAULT_ACTION",
            "COIL_ACTION",
            "DCOUPON_ACTION",
            "COLLAR_ACTION",
            "CLEAR_ACTION",
            "getCoup",
            "getCall",
            "defaultSaga",
            "getCoupSaga",
            "coilAction",
            "dcouponAction",
            "defaultAction",
            "collarAction",
            "clearAction",
            "default"
          ],
          "imports": [
            "react",
            "react-redux",
            "reselect",
            "antd-mobile",
            "config",
            "enzyme",
            "redux-saga",
            "react-router-redux",
            "react-intl",
            "immutable"
          ],
          "elements": [
            "Couponcenter"
          ],
          "props": [
            "coilAction",
            "clearStore",
            "collarAction"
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
              "file": "app/containers/Couponcenter/index.js",
              "lines": 179
            },
            {
              "file": "app/containers/Couponcenter/sagas.js",
              "lines": 62
            },
            {
              "file": "app/containers/Couponcenter/style.scss",
              "lines": 60
            },
            {
              "file": "app/containers/Couponcenter/messages.js",
              "lines": 59
            },
            {
              "file": "app/containers/Couponcenter/actions.js",
              "lines": 46
            },
            {
              "file": "app/containers/Couponcenter/reducer.js",
              "lines": 38
            },
            {
              "file": "app/containers/Couponcenter/selectors.js",
              "lines": 32
            },
            {
              "file": "app/containers/Couponcenter/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/Couponcenter/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/Couponcenter/constants.js",
              "lines": 11
            },
            {
              "file": "app/containers/Couponcenter/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Couponcenter/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Couponcenter/tests/reducer.test.js",
              "lines": 10
            }
          ]
        }
      },
      {
        "name": "MyCoupon",
        "label": "MyCoupon",
        "dir": "app/containers/MyCoupon",
        "type": "功能目录",
        "file": "app/containers/MyCoupon/index.js",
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
            "MyCoupon",
            "DEFAULT_ACTION",
            "CLEARSTORE_ACTION",
            "LOAD_API_COUPON_ACTION",
            "LOAD_API_COUPON_DONE_ACTION",
            "LOAD_API_ERROR_ACTION",
            "VERIFI_ACTION",
            "VERIFI_DONE_ACTION",
            "ACTIVATION_ACTION",
            "ACTIVATION_DONE_ACTION",
            "getCouponList",
            "getVerifiCoupon",
            "getActiveCop",
            "defaultSaga",
            "defaultAction",
            "ClearStoreAction",
            "loadApiCouponAction",
            "loadApiCouponDoneAction",
            "loadApiErrorAction",
            "VerifiAction",
            "VerifiDoneAction",
            "activationAction",
            "activationDoneAction",
            "default"
          ],
          "imports": [
            "react",
            "react-redux",
            "reselect",
            "enzyme",
            "redux-saga",
            "antd-mobile",
            "config",
            "react-router",
            "react-router-redux",
            "immutable"
          ],
          "elements": [
            "MyCoupon"
          ],
          "props": [
            "params",
            "getCouponList",
            "clearStore",
            "activation"
          ],
          "state": [
            "judge",
            "currentId"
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
              "file": "app/containers/MyCoupon/index.js",
              "lines": 140
            },
            {
              "file": "app/containers/MyCoupon/sagas.js",
              "lines": 90
            },
            {
              "file": "app/containers/MyCoupon/actions.js",
              "lines": 77
            },
            {
              "file": "app/containers/MyCoupon/reducer.js",
              "lines": 56
            },
            {
              "file": "app/containers/MyCoupon/selectors.js",
              "lines": 40
            },
            {
              "file": "app/containers/MyCoupon/constants.js",
              "lines": 20
            },
            {
              "file": "app/containers/MyCoupon/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/MyCoupon/messages.js",
              "lines": 18
            },
            {
              "file": "app/containers/MyCoupon/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/MyCoupon/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/MyCoupon/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/MyCoupon/tests/reducer.test.js",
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
        "ACTIVATION_DONE_ACTION",
        "getCouponList",
        "getVerifiCoupon",
        "getActiveCop",
        "ClearStoreAction",
        "loadApiCouponAction",
        "loadApiCouponDoneAction",
        "loadApiErrorAction",
        "VerifiAction",
        "VerifiDoneAction",
        "activationAction",
        "activationDoneAction"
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
        "file": "app/containers/Couponcenter/index.js",
        "lines": 179
      },
      {
        "file": "app/containers/Couponcenter/sagas.js",
        "lines": 62
      },
      {
        "file": "app/containers/Couponcenter/style.scss",
        "lines": 60
      },
      {
        "file": "app/containers/Couponcenter/messages.js",
        "lines": 59
      },
      {
        "file": "app/containers/Couponcenter/actions.js",
        "lines": 46
      },
      {
        "file": "app/containers/Couponcenter/reducer.js",
        "lines": 38
      },
      {
        "file": "app/containers/Couponcenter/selectors.js",
        "lines": 32
      },
      {
        "file": "app/containers/Couponcenter/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/Couponcenter/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/Couponcenter/constants.js",
        "lines": 11
      },
      {
        "file": "app/containers/Couponcenter/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Couponcenter/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Couponcenter/tests/reducer.test.js",
        "lines": 10
      },
      {
        "file": "app/containers/MyCoupon/index.js",
        "lines": 140
      },
      {
        "file": "app/containers/MyCoupon/sagas.js",
        "lines": 90
      },
      {
        "file": "app/containers/MyCoupon/actions.js",
        "lines": 77
      },
      {
        "file": "app/containers/MyCoupon/reducer.js",
        "lines": 56
      },
      {
        "file": "app/containers/MyCoupon/selectors.js",
        "lines": 40
      },
      {
        "file": "app/containers/MyCoupon/constants.js",
        "lines": 20
      },
      {
        "file": "app/containers/MyCoupon/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/MyCoupon/messages.js",
        "lines": 18
      },
      {
        "file": "app/containers/MyCoupon/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/MyCoupon/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/MyCoupon/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/MyCoupon/tests/reducer.test.js",
        "lines": 10
      }
    ],
    "confidence": 0,
    "aliases": [
      {
        "key": "e-commerce-wap::app/containers/MyCoupon",
        "name": "app/containers/MyCoupon",
        "label": "MyCoupon",
        "path": "/my-coupon",
        "dir": "app/containers/MyCoupon",
        "modules": 1
      }
    ],
    "family": "coupon",
    "familyLabel": "优惠券"
  },
  {
    "key": "e-commerce-wap::app/containers/DealerIntroduction",
    "label": "经销商",
    "name": "经销商",
    "page": {
      "path": "/mapdistributor",
      "rawPath": "/mapdistributor",
      "name": "MapDistributor",
      "kind": "form",
      "dir": "app/containers/MapDistributor",
      "from": "dir",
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
        "file": "app/containers/DealerIntroduction/index.js",
        "lines": 92,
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
            "default",
            "makeSelectDealerIntroduction",
            "selectDealerIntroductionDomain"
          ],
          "imports": [
            "react",
            "react-redux",
            "react-router-redux",
            "reselect",
            "react-intl",
            "enzyme",
            "redux-saga",
            "antd-mobile",
            "immutable"
          ],
          "elements": [
            "PageTitle",
            "SubHeader",
            "DealerIntroduction"
          ],
          "props": [
            "changeRoute",
            "dealerIntData",
            "clearStore"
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
              "file": "app/containers/DealerIntroduction/sagas.js",
              "lines": 105
            },
            {
              "file": "app/containers/DealerIntroduction/index.js",
              "lines": 92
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
              "file": "app/containers/DealerIntroduction/reducer.js",
              "lines": 33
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
        "lines": 194,
        "fileCount": 7,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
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
            "defaultAction",
            "distributorList",
            "reaultDistributorList",
            "clearStoreData",
            "defaultSaga",
            "getDistributorData",
            "default",
            "makeSelectDistributor",
            "selectDistributorDomain",
            "makeSelectDistributorData"
          ],
          "imports": [
            "react",
            "react-redux",
            "react-router-redux",
            "reselect",
            "react-router",
            "components",
            "enzyme",
            "redux-saga",
            "immutable"
          ],
          "elements": [
            "Distributor"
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
              "file": "app/containers/Distributor/index.js",
              "lines": 194
            },
            {
              "file": "app/containers/Distributor/Distributor.scss",
              "lines": 85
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
              "file": "app/containers/Distributor/messages.js",
              "lines": 19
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
        "lines": 165,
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
            "react-redux",
            "reselect",
            "antd-mobile",
            "react-intl",
            "enzyme",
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
              "lines": 165
            },
            {
              "file": "app/containers/MapDistributor/mapDistributor.scss",
              "lines": 110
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
        "Distributor",
        "DISTRIBUTORLIST_ACTION",
        "RESULTDISTRIBUTORLIST_ACTION",
        "distributorList",
        "reaultDistributorList",
        "clearStoreData",
        "getDistributorData",
        "makeSelectDistributor",
        "selectDistributorDomain",
        "makeSelectDistributorData",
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
        "file": "app/containers/DealerIntroduction/sagas.js",
        "lines": 105
      },
      {
        "file": "app/containers/DealerIntroduction/index.js",
        "lines": 92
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
        "file": "app/containers/DealerIntroduction/reducer.js",
        "lines": 33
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
        "lines": 194
      },
      {
        "file": "app/containers/Distributor/Distributor.scss",
        "lines": 85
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
        "file": "app/containers/Distributor/messages.js",
        "lines": 19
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
        "lines": 165
      },
      {
        "file": "app/containers/MapDistributor/mapDistributor.scss",
        "lines": 110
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
        "key": "e-commerce-wap::app/containers/Distributor",
        "name": "app/containers/Distributor",
        "label": "Distributor",
        "path": "/distributor",
        "dir": "app/containers/Distributor",
        "modules": 1
      },
      {
        "key": "e-commerce-wap::app/containers/MapDistributor",
        "name": "app/containers/MapDistributor",
        "label": "MapDistributor",
        "path": "/mapdistributor",
        "dir": "app/containers/MapDistributor",
        "modules": 1
      }
    ],
    "family": "dealer",
    "familyLabel": "经销商"
  },
  {
    "key": "e-commerce-wap::app/containers/ErrPage",
    "label": "错误与异常页",
    "name": "错误与异常页",
    "page": {
      "path": "/errpage",
      "rawPath": "/errpage/:id",
      "name": "ErrPage",
      "kind": "other",
      "dir": "app/containers/ErrPage",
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
            "name": "SubHeader",
            "from": "../../components/SubHeader"
          },
          {
            "name": "Errpage",
            "from": "../../components/Errpage"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "ErrPage",
        "label": "ErrPage",
        "dir": "app/containers/ErrPage",
        "type": "功能目录",
        "file": "app/containers/ErrPage/index.js",
        "lines": 51,
        "fileCount": 7,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "ErrPage",
            "DEFAULT_ACTION",
            "defaultAction",
            "default",
            "selectErrPageDomain"
          ],
          "imports": [
            "react",
            "react-redux",
            "reselect",
            "enzyme",
            "immutable"
          ],
          "elements": [
            "SubHeader",
            "Errpage",
            "ErrPage"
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
              "file": "app/containers/ErrPage/index.js",
              "lines": 51
            },
            {
              "file": "app/containers/ErrPage/selectors.js",
              "lines": 26
            },
            {
              "file": "app/containers/ErrPage/reducer.js",
              "lines": 24
            },
            {
              "file": "app/containers/ErrPage/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/ErrPage/actions.js",
              "lines": 16
            },
            {
              "file": "app/containers/ErrPage/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/ErrPage/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/ErrPage/tests/reducer.test.js",
              "lines": 10
            },
            {
              "file": "app/containers/ErrPage/constants.js",
              "lines": 8
            }
          ]
        }
      },
      {
        "name": "Errpage",
        "label": "Errpage",
        "dir": "app/components/Errpage",
        "type": "功能目录",
        "file": "app/components/Errpage/index.js",
        "lines": 101,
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
            "react-redux",
            "react-router-redux",
            "styled-components",
            "enzyme",
            "react-intl"
          ],
          "elements": [
            "PageTitle",
            "Errpage"
          ],
          "props": [
            "state"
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
              "file": "app/components/Errpage/index.js",
              "lines": 101
            },
            {
              "file": "app/components/Errpage/errpage.css",
              "lines": 36
            },
            {
              "file": "app/components/Errpage/messages.js",
              "lines": 31
            },
            {
              "file": "app/components/Errpage/errpage.scss",
              "lines": 28
            },
            {
              "file": "app/components/Errpage/tests/index.test.js",
              "lines": 11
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
            "NotFound",
            "default"
          ],
          "imports": [
            "react",
            "react-intl",
            "enzyme"
          ],
          "elements": [
            "SubHeader",
            "Errpage",
            "NotFoundPage",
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
              "file": "app/containers/NotFoundPage/index.js",
              "lines": 30
            },
            {
              "file": "app/containers/NotFoundPage/tests/index.test.js",
              "lines": 18
            },
            {
              "file": "app/containers/NotFoundPage/messages.js",
              "lines": 14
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
        "file": "app/containers/ErrPage/index.js",
        "lines": 51
      },
      {
        "file": "app/containers/ErrPage/selectors.js",
        "lines": 26
      },
      {
        "file": "app/containers/ErrPage/reducer.js",
        "lines": 24
      },
      {
        "file": "app/containers/ErrPage/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/ErrPage/actions.js",
        "lines": 16
      },
      {
        "file": "app/containers/ErrPage/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/ErrPage/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/ErrPage/tests/reducer.test.js",
        "lines": 10
      },
      {
        "file": "app/containers/ErrPage/constants.js",
        "lines": 8
      },
      {
        "file": "app/components/Errpage/index.js",
        "lines": 101
      },
      {
        "file": "app/components/Errpage/errpage.css",
        "lines": 36
      },
      {
        "file": "app/components/Errpage/messages.js",
        "lines": 31
      },
      {
        "file": "app/components/Errpage/errpage.scss",
        "lines": 28
      },
      {
        "file": "app/components/Errpage/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/NotFoundPage/index.js",
        "lines": 30
      },
      {
        "file": "app/containers/NotFoundPage/tests/index.test.js",
        "lines": 18
      },
      {
        "file": "app/containers/NotFoundPage/messages.js",
        "lines": 14
      }
    ],
    "confidence": 0,
    "aliases": [
      {
        "key": "e-commerce-wap::app/containers/NotFoundPage",
        "name": "app/containers/NotFoundPage",
        "label": "NotFoundPage",
        "path": "/notfoundpage",
        "dir": "app/containers/NotFoundPage",
        "modules": 1
      }
    ],
    "family": "error",
    "familyLabel": "错误与异常页"
  },
  {
    "key": "e-commerce-wap::app/containers/GoodsLists",
    "label": "商品",
    "name": "商品",
    "page": {
      "path": "/productlagal",
      "rawPath": "/productlagal",
      "name": "ProductLagal",
      "kind": "cart",
      "dir": "app/containers/ProductLagal",
      "from": "dir",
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
          "评价",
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
          "经销商列表获取失败"
        ],
        "stateKeys": [
          "goodslistResult",
          "goodslistResult.res",
          "res",
          "err",
          "LagalResult",
          "LagalResult.res",
          "CitiesResultCom",
          "CitiesResultCom.res",
          "postID",
          "postID.res",
          "delID",
          "delID.res",
          "addShopCart",
          "addShopCart.res",
          "CitiesResult",
          "TempCitiesResult",
          "prodid",
          "collection",
          "lagalDescription",
          "CityCom",
          "flagCities",
          "popData",
          "pageSize",
          "curPageNO",
          "lng",
          "lat",
          "flag",
          "pickerValue",
          "ownDistrict",
          "distributorsure",
          "default",
          "imgjudge",
          "shopIds",
          "address01",
          "address02",
          "msg",
          "cityName",
          "skuStatus",
          "shopId",
          "tabList"
        ],
        "actions": [
          "DEFAULT_ACTION",
          "LOAD_GOODS_LIST_ACTION",
          "LOAD_GOODS_ERROR_ACTION",
          "PRODUCTLAGAL_ACTION",
          "PRODUCTLAGAL_DONE_ACTION",
          "PUSH_ACTION",
          "PRODUCTLAGAL_ERROR_ACTION",
          "CITIES_ACTION",
          "CITIES_DONE_ACTION",
          "TEMP_CITIES_ACTION",
          "CITY_COM_ACTION",
          "CITY_COM_DONE_ACTION",
          "POST_CITY_SHOPID_ACTION",
          "POST_CITY_DELSHOPID_ACTION",
          "POST_CITY_DELSHOPID_DONE_ACTION",
          "CARPUSH_ACTION",
          "CARPUSH_DONE_ACTION",
          "COLLECTION_ACTION",
          "COLLECTION_DONE_ACTION",
          "CANCEL_COLLECTION_ACTION",
          "CANCEL_COLLECTION_DONE_ACTION",
          "DESCRIPTION_ACTION",
          "DESCRIPTION_DONE_ACTION",
          "RESET_ACTION",
          "RESET_CHANGE_ACTION",
          "LOAD_PRO_LIST_ACTION",
          "LOAD_PRO_ERROR_ACTION",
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
          "loadCityCom",
          "loadCityComDone",
          "loadCitiesListAction",
          "loadTempCitiesListAction",
          "carpush_done_Action",
          "carpush_Action",
          "collection_done_Action",
          "collection_Action",
          "description_Action",
          "description_done_Action",
          "loadCitiesListDoneAction",
          "pushCitiesShopIdAction",
          "delCitiesShopIdAction",
          "deldefaultAction",
          "pushLagalAction",
          "productlagal_Action",
          "productlagal_done_Action",
          "productlagal_error_Action",
          "cancelCollectionAction",
          "cancelCollectionDoneAction",
          "resetAction",
          "resetChangeAction",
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
            "name": "MyScroll",
            "from": "../../components/MyScroll"
          },
          {
            "name": "EmptyPage",
            "from": "../../components/EmptyPage"
          },
          {
            "name": "ProductDetailSwiper",
            "from": "../../components/ProductDetailSwiper"
          },
          {
            "name": "Tab",
            "from": "../../components/Tab"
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
        "lines": 89,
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
              "lines": 89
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
        "lines": 161,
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
              "lines": 161
            },
            {
              "file": "app/components/GoodsList/goods.css",
              "lines": 44
            },
            {
              "file": "app/components/GoodsList/goods.scss",
              "lines": 39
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
        "lines": 98,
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
            "react-redux",
            "react-helmet",
            "antd-mobile",
            "reselect",
            "components",
            "enzyme",
            "redux-saga",
            "react-router-redux",
            "immutable"
          ],
          "elements": [
            "ProductList",
            "LoadingIndicator",
            "ProductLists"
          ],
          "props": [
            "params",
            "pushId",
            "ProductListResult"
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
              "lines": 98
            },
            {
              "file": "app/containers/ProductLists/sagas.js",
              "lines": 85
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
        "lines": 282,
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
              "lines": 282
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
              "lines": 39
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
        "name": "ProductLagal",
        "label": "ProductLagal",
        "dir": "app/containers/ProductLagal",
        "type": "功能目录",
        "file": "app/containers/ProductLagal/index.js",
        "lines": 1261,
        "fileCount": 7,
        "empty": "",
        "pattern": "detail",
        "patternLabel": "详情页",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "DEFAULT_ACTION",
            "PRODUCTLAGAL_ACTION",
            "PRODUCTLAGAL_DONE_ACTION",
            "PUSH_ACTION",
            "PRODUCTLAGAL_ERROR_ACTION",
            "CITIES_ACTION",
            "CITIES_DONE_ACTION",
            "TEMP_CITIES_ACTION",
            "CITY_COM_ACTION",
            "CITY_COM_DONE_ACTION",
            "POST_CITY_SHOPID_ACTION",
            "POST_CITY_DELSHOPID_ACTION",
            "POST_CITY_DELSHOPID_DONE_ACTION",
            "CARPUSH_ACTION",
            "CARPUSH_DONE_ACTION",
            "COLLECTION_ACTION",
            "COLLECTION_DONE_ACTION",
            "CANCEL_COLLECTION_ACTION",
            "CANCEL_COLLECTION_DONE_ACTION",
            "DESCRIPTION_ACTION",
            "DESCRIPTION_DONE_ACTION",
            "RESET_ACTION",
            "RESET_CHANGE_ACTION",
            "DEtailSaga"
          ],
          "imports": [
            "react",
            "react-redux",
            "reselect",
            "react-router-redux",
            "config",
            "antd-mobile",
            "react-dom",
            "react-input-just-numbers",
            "components",
            "enzyme",
            "redux-saga",
            "react-router",
            "react-intl",
            "immutable"
          ],
          "elements": [
            "ProductLagal"
          ],
          "props": [
            "onClick"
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
              "file": "app/containers/ProductLagal/index.js",
              "lines": 1261
            },
            {
              "file": "app/containers/ProductLagal/productlagal.scss",
              "lines": 533
            },
            {
              "file": "app/containers/ProductLagal/index.css",
              "lines": 514
            },
            {
              "file": "app/containers/ProductLagal/sagas.js",
              "lines": 328
            },
            {
              "file": "app/containers/ProductLagal/messages.js",
              "lines": 198
            },
            {
              "file": "app/containers/ProductLagal/actions.js",
              "lines": 173
            },
            {
              "file": "app/containers/ProductLagal/reducer.js",
              "lines": 93
            },
            {
              "file": "app/containers/ProductLagal/selectors.js",
              "lines": 77
            },
            {
              "file": "app/containers/ProductLagal/constants.js",
              "lines": 55
            },
            {
              "file": "app/containers/ProductLagal/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/ProductLagal/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/ProductLagal/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/ProductLagal/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/ProductLagal/tests/reducer.test.js",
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
        "lines": 107,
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
              "lines": 107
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
        "PRODUCTLAGAL_ACTION",
        "PRODUCTLAGAL_DONE_ACTION",
        "PRODUCTLAGAL_ERROR_ACTION",
        "CITIES_ACTION",
        "CITIES_DONE_ACTION",
        "TEMP_CITIES_ACTION",
        "CITY_COM_ACTION",
        "CITY_COM_DONE_ACTION",
        "POST_CITY_SHOPID_ACTION",
        "POST_CITY_DELSHOPID_ACTION",
        "POST_CITY_DELSHOPID_DONE_ACTION",
        "CARPUSH_ACTION",
        "CARPUSH_DONE_ACTION",
        "COLLECTION_ACTION",
        "COLLECTION_DONE_ACTION",
        "CANCEL_COLLECTION_ACTION",
        "CANCEL_COLLECTION_DONE_ACTION",
        "DESCRIPTION_ACTION",
        "DESCRIPTION_DONE_ACTION",
        "RESET_ACTION",
        "RESET_CHANGE_ACTION",
        "DEtailSaga",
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
        "lines": 89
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
        "lines": 161
      },
      {
        "file": "app/components/GoodsList/goods.css",
        "lines": 44
      },
      {
        "file": "app/components/GoodsList/goods.scss",
        "lines": 39
      },
      {
        "file": "app/components/GoodsList/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/ProductLists/index.js",
        "lines": 98
      },
      {
        "file": "app/containers/ProductLists/sagas.js",
        "lines": 85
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
        "lines": 282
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
        "lines": 39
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
        "file": "app/containers/ProductLagal/index.js",
        "lines": 1261
      },
      {
        "file": "app/containers/ProductLagal/productlagal.scss",
        "lines": 533
      },
      {
        "file": "app/containers/ProductLagal/index.css",
        "lines": 514
      },
      {
        "file": "app/containers/ProductLagal/sagas.js",
        "lines": 328
      },
      {
        "file": "app/containers/ProductLagal/messages.js",
        "lines": 198
      },
      {
        "file": "app/containers/ProductLagal/actions.js",
        "lines": 173
      },
      {
        "file": "app/containers/ProductLagal/reducer.js",
        "lines": 93
      },
      {
        "file": "app/containers/ProductLagal/selectors.js",
        "lines": 77
      },
      {
        "file": "app/containers/ProductLagal/constants.js",
        "lines": 55
      },
      {
        "file": "app/containers/ProductLagal/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/ProductLagal/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/ProductLagal/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/ProductLagal/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/ProductLagal/tests/reducer.test.js",
        "lines": 10
      },
      {
        "file": "app/containers/ProductListsSearch/index.js",
        "lines": 107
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
      }
    ],
    "confidence": 0,
    "aliases": [
      {
        "key": "e-commerce-wap::app/containers/ProductLists",
        "name": "app/containers/ProductLists",
        "label": "productlistsearch",
        "path": "/productlistsearch",
        "dir": "app/containers/ProductLists",
        "modules": 2
      },
      {
        "key": "e-commerce-wap::app/containers/ProductLagal",
        "name": "app/containers/ProductLagal",
        "label": "ProductLagal",
        "path": "/productlagal",
        "dir": "app/containers/ProductLagal",
        "modules": 1
      },
      {
        "key": "e-commerce-wap::app/containers/ProductListsSearch",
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
    "key": "e-commerce-wap::app/containers/LoginSuccess",
    "label": "登录",
    "name": "登录",
    "page": {
      "path": "/login",
      "rawPath": "/login",
      "name": "ShotcutSignIn",
      "kind": "form",
      "dir": "app/containers/ShotcutSignIn",
      "from": "route",
      "content": {
        "labels": [
          "登陆成功",
          "你已登陆成功!",
          "绑定成功",
          "你已绑定成功!",
          "返回首页",
          "返回上一页",
          "查看个人中心",
          "绑定手机号",
          "登录成功",
          "账号密码登录",
          "登录即表示为同意",
          "手机号快捷登录",
          "请输入密码",
          "还不是会员？",
          "忘记密码？",
          "登录",
          "立即注册",
          "短信快捷登录",
          "- 其他方式登录 -",
          "《上汽大众用户协议》",
          "获取验证码",
          "手机号",
          "请输入手机号",
          "验证码",
          "账号",
          "密码",
          "请输入验证码",
          "倒计时:",
          "请输入正确的手机号码",
          "请输入正确的图片验证码",
          "请输入图片中的内容",
          "取消",
          "确定",
          "请输入4位验证码",
          "请输入图片中的验证码",
          "秒",
          "验证码不正确",
          "验证码为六位纯数字",
          "手机号不能为空",
          "密码不能为空",
          "验证码不能为空",
          "密码必须为字母加数字",
          "密码为数字加英文，长度不超过20位",
          "验证通过",
          "大众一家账号登录",
          "账号不能为空",
          "请输入正确的账号",
          "请输入账号",
          "输入手机号",
          "输入验证码",
          "请输入手机号码",
          "验证码已发送至",
          "验证码将发送至",
          "再次获取验证码",
          "倒计时:60秒",
          "验证码不合法",
          "手机号码不能为空",
          "手机号码不正确",
          "发送成功",
          "回调url中无法获取code参数"
        ],
        "stateKeys": [
          "titleText",
          "successText",
          "imgsrc",
          "code",
          "wraphide",
          "params",
          "openId",
          "accessToken",
          "ele",
          "nickname",
          "stringifyData",
          "responseShortcut",
          "responseSignIn",
          "responseSignIn.logState",
          "error",
          "tabList",
          "tabSelected",
          "src",
          "reqRandId",
          "shortsmsFlag0",
          "shortsmsFlag1",
          "normalLogFlag0",
          "normalLogFlag1",
          "normalLogFlag2",
          "loginRes",
          "loginErr",
          "logFlag",
          "LoginFlag0",
          "LoginFlag1",
          "unionid",
          "codeText",
          "flag",
          "isShowForm",
          "imgSrc",
          "imgSrc1",
          "num",
          "tel",
          "revienum",
          "stepOl1",
          "btnhide"
        ],
        "actions": [
          "DEFAULT_ACTION",
          "SHOTCUTLOG_DEFAULT_ACTION",
          "SHOTCUTLOG_ACTION",
          "SHOTCUTLOG_ERROR",
          "NORMAL_DEFAULT_ACTION",
          "LOG_ACTION",
          "LOG_ERROR",
          "SVWLOGIN_ACTION",
          "SVWLOGIN_SUCCESS_ACTION",
          "SVWLOGIN_ERR_ACTION"
        ],
        "enums": [],
        "actionFns": [
          "defaultAction",
          "shortcutDefaultAction",
          "shortcutLogAction",
          "shortcutLogError",
          "normalDefaultAction",
          "normalLogAction",
          "normalLogError",
          "SVWLoginAction",
          "SVWLoginSuccessAction",
          "SVWLoginErrAction"
        ],
        "components": [
          {
            "name": "Threeheader",
            "from": "../../components/Threeheader"
          },
          {
            "name": "PageTitle",
            "from": "../../components/PageTitle"
          },
          {
            "name": "shortcutCss",
            "from": "./shotcutSignIn.scss"
          },
          {
            "name": "InputSms",
            "from": "../../components/InputSms"
          },
          {
            "name": "Input",
            "from": "../../components/Input"
          },
          {
            "name": "LoadingIndicator",
            "from": "../../components/LoadingIndicator"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "LoginSuccess",
        "label": "日志",
        "dir": "app/containers/LoginSuccess",
        "type": "功能目录",
        "file": "app/containers/LoginSuccess/index.js",
        "lines": 86,
        "fileCount": 7,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "LoginSuccess",
            "DEFAULT_ACTION",
            "default",
            "selectLoginSuccessDomain"
          ],
          "imports": [
            "react-router-redux",
            "react",
            "react-redux",
            "reselect",
            "components",
            "react-router",
            "react-intl",
            "enzyme",
            "immutable"
          ],
          "elements": [
            "SubHeader",
            "Qqheader",
            "LoginSuccess"
          ],
          "props": [
            "changeRoute",
            "params",
            "type"
          ],
          "state": [
            "titleText",
            "successText",
            "imgsrc"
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
              "file": "app/containers/LoginSuccess/index.js",
              "lines": 86
            },
            {
              "file": "app/containers/LoginSuccess/messages.js",
              "lines": 36
            },
            {
              "file": "app/containers/LoginSuccess/index.scss",
              "lines": 30
            },
            {
              "file": "app/containers/LoginSuccess/selectors.js",
              "lines": 26
            },
            {
              "file": "app/containers/LoginSuccess/reducer.js",
              "lines": 24
            },
            {
              "file": "app/containers/LoginSuccess/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/LoginSuccess/actions.js",
              "lines": 16
            },
            {
              "file": "app/containers/LoginSuccess/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/LoginSuccess/sagas.js",
              "lines": 12
            },
            {
              "file": "app/containers/LoginSuccess/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/LoginSuccess/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/LoginSuccess/tests/reducer.test.js",
              "lines": 10
            },
            {
              "file": "app/containers/LoginSuccess/constants.js",
              "lines": 8
            }
          ]
        }
      },
      {
        "name": "Qqlogin",
        "label": "日志",
        "dir": "app/containers/Qqlogin",
        "type": "功能目录",
        "file": "app/containers/Qqlogin/index.js",
        "lines": 181,
        "fileCount": 7,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Qqlogin",
            "DEFAULT_ACTION",
            "defaultAction",
            "default",
            "selectQqloginDomain"
          ],
          "imports": [
            "react",
            "react-redux",
            "antd-mobile",
            "reselect",
            "config",
            "components",
            "react-router-redux",
            "enzyme",
            "immutable"
          ],
          "elements": [
            "Qqlogin"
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
              "file": "app/containers/Qqlogin/index.js",
              "lines": 181
            },
            {
              "file": "app/containers/Qqlogin/style.scss",
              "lines": 27
            },
            {
              "file": "app/containers/Qqlogin/selectors.js",
              "lines": 26
            },
            {
              "file": "app/containers/Qqlogin/reducer.js",
              "lines": 24
            },
            {
              "file": "app/containers/Qqlogin/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/Qqlogin/actions.js",
              "lines": 16
            },
            {
              "file": "app/containers/Qqlogin/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/Qqlogin/messages.js",
              "lines": 15
            },
            {
              "file": "app/containers/Qqlogin/sagas.js",
              "lines": 12
            },
            {
              "file": "app/containers/Qqlogin/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Qqlogin/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Qqlogin/tests/reducer.test.js",
              "lines": 10
            },
            {
              "file": "app/containers/Qqlogin/constants.js",
              "lines": 8
            }
          ]
        }
      },
      {
        "name": "Qqloginloading",
        "label": "日志",
        "dir": "app/containers/Qqloginloading",
        "type": "功能目录",
        "file": "app/containers/Qqloginloading/index.js",
        "lines": 90,
        "fileCount": 7,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Qqloginloading",
            "DEFAULT_ACTION",
            "defaultAction",
            "default",
            "selectQqloginloadingDomain"
          ],
          "imports": [
            "react",
            "react-redux",
            "react-helmet",
            "reselect",
            "enzyme",
            "immutable"
          ],
          "elements": [
            "Qqloginloading"
          ],
          "props": [],
          "state": [
            "openId",
            "accessToken",
            "nickname",
            "stringifyData"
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
              "file": "app/containers/Qqloginloading/index.js",
              "lines": 90
            },
            {
              "file": "app/containers/Qqloginloading/selectors.js",
              "lines": 26
            },
            {
              "file": "app/containers/Qqloginloading/reducer.js",
              "lines": 24
            },
            {
              "file": "app/containers/Qqloginloading/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/Qqloginloading/actions.js",
              "lines": 16
            },
            {
              "file": "app/containers/Qqloginloading/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/Qqloginloading/sagas.js",
              "lines": 12
            },
            {
              "file": "app/containers/Qqloginloading/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Qqloginloading/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Qqloginloading/tests/reducer.test.js",
              "lines": 10
            },
            {
              "file": "app/containers/Qqloginloading/constants.js",
              "lines": 8
            }
          ]
        }
      },
      {
        "name": "ShotcutSignIn",
        "label": "ShotcutSignIn",
        "dir": "app/containers/ShotcutSignIn",
        "type": "功能目录",
        "file": "app/containers/ShotcutSignIn/index.js",
        "lines": 602,
        "fileCount": 7,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "ShotcutSignIn",
            "SHOTCUTLOG_DEFAULT_ACTION",
            "SHOTCUTLOG_ACTION",
            "SHOTCUTLOG_ERROR",
            "NORMAL_DEFAULT_ACTION",
            "LOG_ACTION",
            "LOG_ERROR",
            "shortcut_signIn",
            "shortcut_defaultSaga",
            "normal_signIn",
            "normal_defaultSaga",
            "shortcutDefaultAction",
            "shortcutLogAction",
            "shortcutLogError",
            "normalDefaultAction",
            "normalLogAction",
            "normalLogError",
            "default"
          ],
          "imports": [
            "react",
            "components",
            "js-md5",
            "react-redux",
            "react-router-redux",
            "reselect",
            "config",
            "react-router",
            "antd-mobile",
            "enzyme",
            "react-intl",
            "redux-saga",
            "immutable"
          ],
          "elements": [
            "ShotcutSignIn"
          ],
          "props": [],
          "state": [
            "tabList",
            "tabSelected",
            "src",
            "reqRandId",
            "shortsmsFlag0",
            "shortsmsFlag1",
            "normalLogFlag0",
            "normalLogFlag1",
            "normalLogFlag2"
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
              "file": "app/containers/ShotcutSignIn/index.js",
              "lines": 602
            },
            {
              "file": "app/containers/ShotcutSignIn/messages.js",
              "lines": 168
            },
            {
              "file": "app/containers/ShotcutSignIn/sagas.js",
              "lines": 118
            },
            {
              "file": "app/containers/ShotcutSignIn/shotcutSignIn.scss",
              "lines": 90
            },
            {
              "file": "app/containers/ShotcutSignIn/actions.js",
              "lines": 49
            },
            {
              "file": "app/containers/ShotcutSignIn/reducer.js",
              "lines": 40
            },
            {
              "file": "app/containers/ShotcutSignIn/selectors.js",
              "lines": 38
            },
            {
              "file": "app/containers/ShotcutSignIn/ChildComponent.js",
              "lines": 21
            },
            {
              "file": "app/containers/ShotcutSignIn/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/ShotcutSignIn/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/ShotcutSignIn/constants.js",
              "lines": 14
            },
            {
              "file": "app/containers/ShotcutSignIn/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/ShotcutSignIn/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/ShotcutSignIn/tests/reducer.test.js",
              "lines": 10
            }
          ]
        }
      },
      {
        "name": "SvwclubLogin",
        "label": "日志",
        "dir": "app/containers/SvwclubLogin",
        "type": "功能目录",
        "file": "app/containers/SvwclubLogin/index.js",
        "lines": 172,
        "fileCount": 7,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "SvwfamilyLogin",
            "DEFAULT_ACTION",
            "SVWLOGIN_ACTION",
            "SVWLOGIN_SUCCESS_ACTION",
            "SVWLOGIN_ERR_ACTION",
            "svwLoginSaga",
            "svwLogin",
            "defaultAction",
            "SVWLoginAction",
            "SVWLoginSuccessAction",
            "SVWLoginErrAction",
            "default"
          ],
          "imports": [
            "react",
            "react-redux",
            "js-md5",
            "reselect",
            "react-router-redux",
            "components",
            "config",
            "enzyme",
            "redux-saga",
            "antd-mobile",
            "react-router",
            "react-intl",
            "immutable"
          ],
          "elements": [
            "SvwclubLogin"
          ],
          "props": [
            "LoginRes"
          ],
          "state": [
            "LoginFlag0",
            "LoginFlag1"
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
              "file": "app/containers/SvwclubLogin/index.js",
              "lines": 172
            },
            {
              "file": "app/containers/SvwclubLogin/sagas.js",
              "lines": 63
            },
            {
              "file": "app/containers/SvwclubLogin/messages.js",
              "lines": 59
            },
            {
              "file": "app/containers/SvwclubLogin/svwclubLogin.scss",
              "lines": 43
            },
            {
              "file": "app/containers/SvwclubLogin/actions.js",
              "lines": 38
            },
            {
              "file": "app/containers/SvwclubLogin/reducer.js",
              "lines": 37
            },
            {
              "file": "app/containers/SvwclubLogin/selectors.js",
              "lines": 35
            },
            {
              "file": "app/containers/SvwclubLogin/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/SvwclubLogin/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/SvwclubLogin/constants.js",
              "lines": 11
            },
            {
              "file": "app/containers/SvwclubLogin/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/SvwclubLogin/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/SvwclubLogin/tests/reducer.test.js",
              "lines": 10
            }
          ]
        }
      },
      {
        "name": "WechatLogin",
        "label": "日志",
        "dir": "app/containers/WechatLogin",
        "type": "功能目录",
        "file": "app/containers/WechatLogin/index.js",
        "lines": 152,
        "fileCount": 7,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "wechatLogin",
            "DEFAULT_ACTION",
            "default",
            "selectWecahtLoginDomain"
          ],
          "imports": [
            "react",
            "react-redux",
            "antd-mobile",
            "reselect",
            "config",
            "components",
            "react-router-redux",
            "enzyme",
            "immutable",
            "react-intl"
          ],
          "elements": [
            "WechatLogin"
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
              "file": "app/containers/WechatLogin/index.js",
              "lines": 152
            },
            {
              "file": "app/containers/WechatLogin/index.scss",
              "lines": 27
            },
            {
              "file": "app/containers/WechatLogin/selectors.js",
              "lines": 26
            },
            {
              "file": "app/containers/WechatLogin/reducer.js",
              "lines": 24
            },
            {
              "file": "app/containers/WechatLogin/messages.js",
              "lines": 22
            },
            {
              "file": "app/containers/WechatLogin/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/WechatLogin/actions.js",
              "lines": 16
            },
            {
              "file": "app/containers/WechatLogin/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/WechatLogin/sagas.js",
              "lines": 12
            },
            {
              "file": "app/containers/WechatLogin/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/WechatLogin/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/WechatLogin/tests/reducer.test.js",
              "lines": 10
            },
            {
              "file": "app/containers/WechatLogin/constants.js",
              "lines": 8
            }
          ]
        }
      },
      {
        "name": "WeiboLogin",
        "label": "日志",
        "dir": "app/containers/WeiboLogin",
        "type": "功能目录",
        "file": "app/containers/WeiboLogin/index.js",
        "lines": 362,
        "fileCount": 7,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "WeiboLogin",
            "DEFAULT_ACTION",
            "default",
            "selectWeiboLoginDomain"
          ],
          "imports": [
            "react",
            "react-redux",
            "react-router-redux",
            "reselect",
            "antd-mobile",
            "components",
            "config",
            "enzyme",
            "react-intl",
            "immutable"
          ],
          "elements": [
            "WeiboLogin"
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
              "file": "app/containers/WeiboLogin/index.js",
              "lines": 362
            },
            {
              "file": "app/containers/WeiboLogin/index.scss",
              "lines": 209
            },
            {
              "file": "app/containers/WeiboLogin/messages.js",
              "lines": 86
            },
            {
              "file": "app/containers/WeiboLogin/selectors.js",
              "lines": 26
            },
            {
              "file": "app/containers/WeiboLogin/reducer.js",
              "lines": 24
            },
            {
              "file": "app/containers/WeiboLogin/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/WeiboLogin/actions.js",
              "lines": 16
            },
            {
              "file": "app/containers/WeiboLogin/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/WeiboLogin/sagas.js",
              "lines": 12
            },
            {
              "file": "app/containers/WeiboLogin/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/WeiboLogin/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/WeiboLogin/tests/reducer.test.js",
              "lines": 10
            },
            {
              "file": "app/containers/WeiboLogin/constants.js",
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
        "normalLogAction",
        "normalLogError",
        "SvwfamilyLogin",
        "SVWLOGIN_ACTION",
        "SVWLOGIN_SUCCESS_ACTION",
        "SVWLOGIN_ERR_ACTION",
        "svwLoginSaga",
        "svwLogin",
        "SVWLoginAction",
        "SVWLoginSuccessAction",
        "SVWLoginErrAction",
        "wechatLogin",
        "selectWecahtLoginDomain",
        "WeiboLogin",
        "selectWeiboLoginDomain"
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
        "file": "app/containers/LoginSuccess/index.js",
        "lines": 86
      },
      {
        "file": "app/containers/LoginSuccess/messages.js",
        "lines": 36
      },
      {
        "file": "app/containers/LoginSuccess/index.scss",
        "lines": 30
      },
      {
        "file": "app/containers/LoginSuccess/selectors.js",
        "lines": 26
      },
      {
        "file": "app/containers/LoginSuccess/reducer.js",
        "lines": 24
      },
      {
        "file": "app/containers/LoginSuccess/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/LoginSuccess/actions.js",
        "lines": 16
      },
      {
        "file": "app/containers/LoginSuccess/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/LoginSuccess/sagas.js",
        "lines": 12
      },
      {
        "file": "app/containers/LoginSuccess/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/LoginSuccess/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/LoginSuccess/tests/reducer.test.js",
        "lines": 10
      },
      {
        "file": "app/containers/LoginSuccess/constants.js",
        "lines": 8
      },
      {
        "file": "app/containers/Qqlogin/index.js",
        "lines": 181
      },
      {
        "file": "app/containers/Qqlogin/style.scss",
        "lines": 27
      },
      {
        "file": "app/containers/Qqlogin/selectors.js",
        "lines": 26
      },
      {
        "file": "app/containers/Qqlogin/reducer.js",
        "lines": 24
      },
      {
        "file": "app/containers/Qqlogin/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/Qqlogin/actions.js",
        "lines": 16
      },
      {
        "file": "app/containers/Qqlogin/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/Qqlogin/messages.js",
        "lines": 15
      },
      {
        "file": "app/containers/Qqlogin/sagas.js",
        "lines": 12
      },
      {
        "file": "app/containers/Qqlogin/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Qqlogin/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Qqlogin/tests/reducer.test.js",
        "lines": 10
      },
      {
        "file": "app/containers/Qqlogin/constants.js",
        "lines": 8
      },
      {
        "file": "app/containers/Qqloginloading/index.js",
        "lines": 90
      },
      {
        "file": "app/containers/Qqloginloading/selectors.js",
        "lines": 26
      },
      {
        "file": "app/containers/Qqloginloading/reducer.js",
        "lines": 24
      },
      {
        "file": "app/containers/Qqloginloading/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/Qqloginloading/actions.js",
        "lines": 16
      },
      {
        "file": "app/containers/Qqloginloading/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/Qqloginloading/sagas.js",
        "lines": 12
      },
      {
        "file": "app/containers/Qqloginloading/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Qqloginloading/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Qqloginloading/tests/reducer.test.js",
        "lines": 10
      },
      {
        "file": "app/containers/Qqloginloading/constants.js",
        "lines": 8
      },
      {
        "file": "app/containers/ShotcutSignIn/index.js",
        "lines": 602
      },
      {
        "file": "app/containers/ShotcutSignIn/messages.js",
        "lines": 168
      },
      {
        "file": "app/containers/ShotcutSignIn/sagas.js",
        "lines": 118
      },
      {
        "file": "app/containers/ShotcutSignIn/shotcutSignIn.scss",
        "lines": 90
      },
      {
        "file": "app/containers/ShotcutSignIn/actions.js",
        "lines": 49
      },
      {
        "file": "app/containers/ShotcutSignIn/reducer.js",
        "lines": 40
      },
      {
        "file": "app/containers/ShotcutSignIn/selectors.js",
        "lines": 38
      },
      {
        "file": "app/containers/ShotcutSignIn/ChildComponent.js",
        "lines": 21
      },
      {
        "file": "app/containers/ShotcutSignIn/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/ShotcutSignIn/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/ShotcutSignIn/constants.js",
        "lines": 14
      },
      {
        "file": "app/containers/ShotcutSignIn/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/ShotcutSignIn/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/ShotcutSignIn/tests/reducer.test.js",
        "lines": 10
      },
      {
        "file": "app/containers/SvwclubLogin/index.js",
        "lines": 172
      },
      {
        "file": "app/containers/SvwclubLogin/sagas.js",
        "lines": 63
      },
      {
        "file": "app/containers/SvwclubLogin/messages.js",
        "lines": 59
      },
      {
        "file": "app/containers/SvwclubLogin/svwclubLogin.scss",
        "lines": 43
      },
      {
        "file": "app/containers/SvwclubLogin/actions.js",
        "lines": 38
      },
      {
        "file": "app/containers/SvwclubLogin/reducer.js",
        "lines": 37
      },
      {
        "file": "app/containers/SvwclubLogin/selectors.js",
        "lines": 35
      },
      {
        "file": "app/containers/SvwclubLogin/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/SvwclubLogin/tests/sagas.test.js",
        "lines": 16
      }
    ],
    "confidence": 0,
    "aliases": [
      {
        "key": "e-commerce-wap::app/containers/Qqlogin",
        "name": "app/containers/Qqlogin",
        "label": "Qqlogin",
        "path": "/qqLogin",
        "dir": "app/containers/Qqlogin",
        "modules": 1
      },
      {
        "key": "e-commerce-wap::app/containers/Qqloginloading",
        "name": "app/containers/Qqloginloading",
        "label": "Qqloginloading",
        "path": "/qqloginloading",
        "dir": "app/containers/Qqloginloading",
        "modules": 1
      },
      {
        "key": "e-commerce-wap::app/containers/ShotcutSignIn",
        "name": "app/containers/ShotcutSignIn",
        "label": "ShotcutSignIn",
        "path": "/login",
        "dir": "app/containers/ShotcutSignIn",
        "modules": 1
      },
      {
        "key": "e-commerce-wap::app/containers/SvwclubLogin",
        "name": "app/containers/SvwclubLogin",
        "label": "SvwclubLogin",
        "path": "/svwclublogin",
        "dir": "app/containers/SvwclubLogin",
        "modules": 1
      },
      {
        "key": "e-commerce-wap::app/containers/WechatLogin",
        "name": "app/containers/WechatLogin",
        "label": "WechatLogin",
        "path": "/WechatLogin",
        "dir": "app/containers/WechatLogin",
        "modules": 1
      },
      {
        "key": "e-commerce-wap::app/containers/WeiboLogin",
        "name": "app/containers/WeiboLogin",
        "label": "WeiboLogin",
        "path": "/weibologin",
        "dir": "app/containers/WeiboLogin",
        "modules": 1
      }
    ],
    "family": "login",
    "familyLabel": "登录"
  },
  {
    "key": "e-commerce-wap::app/containers/MyAcount",
    "label": "账户与个人中心",
    "name": "账户与个人中心",
    "page": {
      "path": "/my-setting",
      "rawPath": "/my-setting/:name",
      "name": "MyAcount",
      "kind": "form",
      "dir": "app/containers/MyAcount",
      "from": "route",
      "content": {
        "labels": [
          "我的账户",
          "手机",
          "用户名",
          "密码",
          "性别",
          "生日",
          "默认地址",
          "退出当前账号",
          "注销登陆",
          "是否确认退出登陆状态?",
          "取消",
          "确认",
          "请选择性别",
          "男",
          "女",
          "生日已修改",
          "姓名已修改",
          "用户名不得超过7个汉字或14个英文格式字符",
          "个人信息",
          "我的订单",
          "查看全部订单",
          "待付款",
          "待提货",
          "待收货",
          "已完成",
          "退货退款",
          "优惠劵",
          "我的评价",
          "我的收藏",
          "在线客服",
          "隐私条款",
          "我的定制",
          "语言选择",
          "中文",
          "英文"
        ],
        "stateKeys": [
          "realName",
          "tempName",
          "sex",
          "birthDate",
          "dpValue",
          "personInfo",
          "personInfo.userDetail",
          "personInfo.userDetail.realName",
          "personInfo.realName",
          "personInfo.portraitPic",
          "personInfo.unPayNum",
          "personInfo.payedNum",
          "personInfo.consignNum",
          "personInfo.successNum",
          "personInfo.returnNum",
          "personInfo.couponNum",
          "personInfo.evaluationNum",
          "personInfo.userName",
          "userDetail",
          "userDetail.realName",
          "portraitPic",
          "unPayNum",
          "payedNum",
          "consignNum",
          "successNum",
          "returnNum",
          "couponNum",
          "evaluationNum",
          "userName",
          "flag",
          "flag1",
          "languageObj",
          "type"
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
            "name": "LoadingIndicator",
            "from": "../../components/LoadingIndicator"
          },
          {
            "name": "ToggleOption",
            "from": "../../components/ToggleOption"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "MyAcount",
        "label": "MyAcount",
        "dir": "app/containers/MyAcount",
        "type": "功能目录",
        "file": "app/containers/MyAcount/index.js",
        "lines": 240,
        "fileCount": 7,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "MyAcount",
            "DEFAULT_ACTION",
            "default",
            "selectMyAcountDomain"
          ],
          "imports": [
            "antd-mobile",
            "moment",
            "react",
            "react-redux",
            "reselect",
            "react-router-redux",
            "components",
            "enzyme",
            "react-intl",
            "immutable"
          ],
          "elements": [
            "MyAcount"
          ],
          "props": [
            "onClick",
            "children",
            "extra"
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
              "file": "app/containers/MyAcount/index.js",
              "lines": 240
            },
            {
              "file": "app/containers/MyAcount/MyAcount.scss",
              "lines": 84
            },
            {
              "file": "app/containers/MyAcount/messages.js",
              "lines": 82
            },
            {
              "file": "app/containers/MyAcount/selectors.js",
              "lines": 26
            },
            {
              "file": "app/containers/MyAcount/reducer.js",
              "lines": 24
            },
            {
              "file": "app/containers/MyAcount/tests/actions.test (1).js",
              "lines": 19
            },
            {
              "file": "app/containers/MyAcount/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/MyAcount/actions.js",
              "lines": 16
            },
            {
              "file": "app/containers/MyAcount/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/MyAcount/sagas.js",
              "lines": 12
            },
            {
              "file": "app/containers/MyAcount/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/MyAcount/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/MyAcount/tests/reducer.test.js",
              "lines": 10
            },
            {
              "file": "app/containers/MyAcount/constants.js",
              "lines": 8
            }
          ]
        }
      },
      {
        "name": "UserCenter",
        "label": "用户 / 账号",
        "dir": "app/containers/UserCenter",
        "type": "功能目录",
        "file": "app/containers/UserCenter/index.js",
        "lines": 294,
        "fileCount": 7,
        "empty": "",
        "pattern": "detail",
        "patternLabel": "详情页",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "params",
            "UserCenter",
            "DEFAULT_ACTION",
            "default",
            "makeSelectPersonInfo",
            "selectUserCenterDomain"
          ],
          "imports": [
            "react",
            "react-redux",
            "react-router-redux",
            "reselect",
            "components",
            "config",
            "antd-mobile",
            "enzyme",
            "react-intl",
            "immutable"
          ],
          "elements": [
            "UserCenter"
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
              "file": "app/containers/UserCenter/index.js",
              "lines": 294
            },
            {
              "file": "app/containers/UserCenter/userCenter.scss",
              "lines": 223
            },
            {
              "file": "app/containers/UserCenter/messages.js",
              "lines": 88
            },
            {
              "file": "app/containers/UserCenter/reducer.js",
              "lines": 37
            },
            {
              "file": "app/containers/UserCenter/userCenter.css",
              "lines": 36
            },
            {
              "file": "app/containers/UserCenter/selectors.js",
              "lines": 33
            },
            {
              "file": "app/containers/UserCenter/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/UserCenter/actions.js",
              "lines": 17
            },
            {
              "file": "app/containers/UserCenter/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/UserCenter/sagas.js",
              "lines": 12
            },
            {
              "file": "app/containers/UserCenter/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/UserCenter/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/UserCenter/tests/reducer.test.js",
              "lines": 10
            },
            {
              "file": "app/containers/UserCenter/constants.js",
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
        "file": "app/containers/MyAcount/index.js",
        "lines": 240
      },
      {
        "file": "app/containers/MyAcount/MyAcount.scss",
        "lines": 84
      },
      {
        "file": "app/containers/MyAcount/messages.js",
        "lines": 82
      },
      {
        "file": "app/containers/MyAcount/selectors.js",
        "lines": 26
      },
      {
        "file": "app/containers/MyAcount/reducer.js",
        "lines": 24
      },
      {
        "file": "app/containers/MyAcount/tests/actions.test (1).js",
        "lines": 19
      },
      {
        "file": "app/containers/MyAcount/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/MyAcount/actions.js",
        "lines": 16
      },
      {
        "file": "app/containers/MyAcount/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/MyAcount/sagas.js",
        "lines": 12
      },
      {
        "file": "app/containers/MyAcount/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/MyAcount/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/MyAcount/tests/reducer.test.js",
        "lines": 10
      },
      {
        "file": "app/containers/MyAcount/constants.js",
        "lines": 8
      },
      {
        "file": "app/containers/UserCenter/index.js",
        "lines": 294
      },
      {
        "file": "app/containers/UserCenter/userCenter.scss",
        "lines": 223
      },
      {
        "file": "app/containers/UserCenter/messages.js",
        "lines": 88
      },
      {
        "file": "app/containers/UserCenter/reducer.js",
        "lines": 37
      },
      {
        "file": "app/containers/UserCenter/userCenter.css",
        "lines": 36
      },
      {
        "file": "app/containers/UserCenter/selectors.js",
        "lines": 33
      },
      {
        "file": "app/containers/UserCenter/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/UserCenter/actions.js",
        "lines": 17
      },
      {
        "file": "app/containers/UserCenter/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/UserCenter/sagas.js",
        "lines": 12
      },
      {
        "file": "app/containers/UserCenter/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/UserCenter/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/UserCenter/tests/reducer.test.js",
        "lines": 10
      },
      {
        "file": "app/containers/UserCenter/constants.js",
        "lines": 8
      }
    ],
    "confidence": 0,
    "aliases": [
      {
        "key": "e-commerce-wap::app/containers/UserCenter",
        "name": "app/containers/UserCenter",
        "label": "UserCenter",
        "path": "/my",
        "dir": "app/containers/UserCenter",
        "modules": 1
      }
    ],
    "family": "account",
    "familyLabel": "账户与个人中心"
  },
  {
    "key": "e-commerce-wap::app/containers/MyFavorite",
    "label": "MyFavorite",
    "name": "app/containers/MyFavorite",
    "page": {
      "path": "/my-bookmark",
      "rawPath": "/my-bookmark/:id",
      "name": "MyFavorite",
      "kind": "account",
      "dir": "app/containers/MyFavorite",
      "from": "route",
      "content": {
        "labels": [
          "收藏的商品",
          "收藏的门店",
          "完成",
          "编辑",
          "取消收藏",
          "库存",
          "是否确认取消收藏",
          "取消",
          "确定"
        ],
        "stateKeys": [
          "lng",
          "lat",
          "edit",
          "selectList"
        ],
        "actions": [
          "DEFAULT_ACTION",
          "MYFAVOPRO_ACTION",
          "MYFAVOPRODATA_ACTION",
          "MYFAVOSHOP_ACTION",
          "MYFAVOSHOPDATA_ACTION",
          "MYFAVOPRODEL_ACTION",
          "MYFAVOPRODELDATA_ACTION",
          "MYFAVOSHOPDEL_ACTION",
          "MYFAVOSHOPDELDATA_ACTION"
        ],
        "enums": [],
        "actionFns": [
          "defaultAction",
          "myFavoProAction",
          "myFavoProDataAction",
          "myFavoProDelAction",
          "myFavoShopAction",
          "myFavoShopDataAction",
          "myFavoShopDelAction"
        ],
        "components": [
          {
            "name": "PageTitle",
            "from": "../../components/PageTitle"
          },
          {
            "name": "Tab",
            "from": "../../components/Tab"
          },
          {
            "name": "CollectShop",
            "from": "./CollectShop"
          },
          {
            "name": "CollectStore",
            "from": "./CollectStore"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "MyFavorite",
        "label": "MyFavorite",
        "dir": "app/containers/MyFavorite",
        "type": "功能目录",
        "file": "app/containers/MyFavorite/index.js",
        "lines": 224,
        "fileCount": 7,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "MyFavorite",
            "DEFAULT_ACTION",
            "MYFAVOPRO_ACTION",
            "MYFAVOPRODATA_ACTION",
            "MYFAVOSHOP_ACTION",
            "MYFAVOSHOPDATA_ACTION",
            "MYFAVOPRODEL_ACTION",
            "MYFAVOPRODELDATA_ACTION",
            "MYFAVOSHOPDEL_ACTION",
            "MYFAVOSHOPDELDATA_ACTION",
            "default"
          ],
          "imports": [
            "react",
            "react-redux",
            "react-router-redux",
            "reselect",
            "antd-mobile",
            "enzyme"
          ],
          "elements": [
            "MyScroll",
            "EmptyPage",
            "CollectShop",
            "CollectStore",
            "MyFavorite"
          ],
          "props": [
            "params",
            "getSelectData",
            "data",
            "getMoreData",
            "changeRoute",
            "edit",
            "pageSize"
          ],
          "state": [
            "lng",
            "lat",
            "edit",
            "selectList",
            "data"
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
              "file": "app/containers/MyFavorite/index.js",
              "lines": 224
            },
            {
              "file": "app/containers/MyFavorite/sagas.js",
              "lines": 116
            },
            {
              "file": "app/containers/MyFavorite/CollectStore/index.js",
              "lines": 95
            },
            {
              "file": "app/containers/MyFavorite/CollectShop/index.js",
              "lines": 90
            },
            {
              "file": "app/containers/MyFavorite/actions.js",
              "lines": 58
            },
            {
              "file": "app/containers/MyFavorite/messages.js",
              "lines": 47
            },
            {
              "file": "app/containers/MyFavorite/selectors.js",
              "lines": 36
            },
            {
              "file": "app/containers/MyFavorite/MyFavorite.scss",
              "lines": 30
            },
            {
              "file": "app/containers/MyFavorite/reducer.js",
              "lines": 30
            },
            {
              "file": "app/containers/MyFavorite/CollectStore/messages.js",
              "lines": 19
            },
            {
              "file": "app/containers/MyFavorite/constants.js",
              "lines": 19
            },
            {
              "file": "app/containers/MyFavorite/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/MyFavorite/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/MyFavorite/CollectShop/messages.js",
              "lines": 15
            },
            {
              "file": "app/containers/MyFavorite/CollectShop/style.scss",
              "lines": 11
            },
            {
              "file": "app/containers/MyFavorite/CollectShop/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/MyFavorite/CollectStore/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/MyFavorite/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/MyFavorite/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/MyFavorite/tests/reducer.test.js",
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
        "file": "app/containers/MyFavorite/index.js",
        "lines": 224
      },
      {
        "file": "app/containers/MyFavorite/sagas.js",
        "lines": 116
      },
      {
        "file": "app/containers/MyFavorite/CollectStore/index.js",
        "lines": 95
      },
      {
        "file": "app/containers/MyFavorite/CollectShop/index.js",
        "lines": 90
      },
      {
        "file": "app/containers/MyFavorite/actions.js",
        "lines": 58
      },
      {
        "file": "app/containers/MyFavorite/messages.js",
        "lines": 47
      },
      {
        "file": "app/containers/MyFavorite/selectors.js",
        "lines": 36
      },
      {
        "file": "app/containers/MyFavorite/MyFavorite.scss",
        "lines": 30
      },
      {
        "file": "app/containers/MyFavorite/reducer.js",
        "lines": 30
      },
      {
        "file": "app/containers/MyFavorite/CollectStore/messages.js",
        "lines": 19
      },
      {
        "file": "app/containers/MyFavorite/constants.js",
        "lines": 19
      },
      {
        "file": "app/containers/MyFavorite/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/MyFavorite/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/MyFavorite/CollectShop/messages.js",
        "lines": 15
      },
      {
        "file": "app/containers/MyFavorite/CollectShop/style.scss",
        "lines": 11
      },
      {
        "file": "app/containers/MyFavorite/CollectShop/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/MyFavorite/CollectStore/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/MyFavorite/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/MyFavorite/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/MyFavorite/tests/reducer.test.js",
        "lines": 10
      }
    ],
    "confidence": 0,
    "aliases": []
  },
  {
    "key": "e-commerce-wap::app/containers/MyNewsDetails",
    "label": "资讯内容",
    "name": "资讯内容",
    "page": {
      "path": "/my-message",
      "rawPath": "/my-message/:id",
      "name": "News",
      "kind": "account",
      "dir": "app/containers/News",
      "from": "route",
      "content": {
        "labels": [
          "收件箱",
          "系统消息",
          "完成",
          "编辑"
        ],
        "stateKeys": [
          "responseSignIn",
          "responseMyDetail",
          "responseMyInbox",
          "type",
          "sss",
          "mmm",
          "deleteMsg",
          "fff",
          "deleteSys",
          "yyy",
          "couTop",
          "title",
          "menuId",
          "judge",
          "currentId",
          "edit",
          "flag1"
        ],
        "actions": [
          "DEFAULT_ACTION",
          "DETAIL_ACTION",
          "AGE_ACTION",
          "MESS_ACTION",
          "INBOX_ACTION",
          "SYSTEM_ACTION",
          "LAOG_ACTION",
          "DEL_ACTION",
          "UNT_ACTION",
          "DESYSTEM_ACTION",
          "PROMT_ACTION"
        ],
        "enums": [
          "CLEARSTOREACTION"
        ],
        "actionFns": [
          "defaultAction",
          "detailAction",
          "ageAction",
          "messAction",
          "clearStoreAction",
          "inboxAction",
          "systemAction",
          "laogAction",
          "delAction",
          "untAction",
          "desystemAction",
          "promtAction"
        ],
        "components": [
          {
            "name": "SubHeader",
            "from": "../../components/SubHeader"
          },
          {
            "name": "PageTitle",
            "from": "../../components/PageTitle"
          },
          {
            "name": "NewsTitle",
            "from": "../../components/NewsTitle"
          },
          {
            "name": "Sys",
            "from": "../../components/Sys"
          },
          {
            "name": "NewsTit",
            "from": "./NewsTit"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "MyNewsDetails",
        "label": "详情页",
        "dir": "app/containers/MyNewsDetails",
        "type": "功能目录",
        "file": "app/containers/MyNewsDetails/index.js",
        "lines": 148,
        "fileCount": 7,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "MyNewsDetails",
            "DEFAULT_ACTION",
            "DETAIL_ACTION",
            "AGE_ACTION",
            "MESS_ACTION",
            "CLEARSTOREACTION",
            "getDetail",
            "getInbox",
            "defaultSaga",
            "defaultAction",
            "detailAction",
            "ageAction",
            "messAction",
            "clearStoreAction",
            "default",
            "selectMyNewsDetailsDomain",
            "makeSelectLogState",
            "makeSelectLogInbox"
          ],
          "imports": [
            "react",
            "react-redux",
            "react-helmet",
            "reselect",
            "config",
            "enzyme",
            "redux-saga",
            "react-router-redux",
            "immutable"
          ],
          "elements": [
            "MyNewsDetails"
          ],
          "props": [
            "dispatch",
            "detailAction",
            "messAction"
          ],
          "state": [
            "type"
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
              "file": "app/containers/MyNewsDetails/index.js",
              "lines": 148
            },
            {
              "file": "app/containers/MyNewsDetails/sagas.js",
              "lines": 70
            },
            {
              "file": "app/containers/MyNewsDetails/style.scss",
              "lines": 58
            },
            {
              "file": "app/containers/MyNewsDetails/actions.js",
              "lines": 43
            },
            {
              "file": "app/containers/MyNewsDetails/reducer.js",
              "lines": 42
            },
            {
              "file": "app/containers/MyNewsDetails/selectors.js",
              "lines": 35
            },
            {
              "file": "app/containers/MyNewsDetails/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/MyNewsDetails/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/MyNewsDetails/messages.js",
              "lines": 15
            },
            {
              "file": "app/containers/MyNewsDetails/constants.js",
              "lines": 11
            },
            {
              "file": "app/containers/MyNewsDetails/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/MyNewsDetails/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/MyNewsDetails/tests/reducer.test.js",
              "lines": 10
            }
          ]
        }
      },
      {
        "name": "News",
        "label": "News",
        "dir": "app/containers/News",
        "type": "功能目录",
        "file": "app/containers/News/index.js",
        "lines": 213,
        "fileCount": 7,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "News",
            "DEFAULT_ACTION",
            "INBOX_ACTION",
            "SYSTEM_ACTION",
            "LAOG_ACTION",
            "DEL_ACTION",
            "UNT_ACTION",
            "DESYSTEM_ACTION",
            "PROMT_ACTION",
            "CLEARSTOREACTION",
            "Inbox",
            "Sys",
            "Des",
            "Pos",
            "Res",
            "defaultSaga",
            "defaultAction",
            "inboxAction",
            "systemAction",
            "laogAction",
            "delAction",
            "untAction",
            "desystemAction",
            "promtAction"
          ],
          "imports": [
            "react",
            "react-redux",
            "reselect",
            "react-router-redux",
            "styled-components",
            "enzyme",
            "redux-saga",
            "config"
          ],
          "elements": [
            "NewsTit",
            "News"
          ],
          "props": [
            "params",
            "pushUrlAction",
            "title",
            "judge",
            "backUrl",
            "clickTitle"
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
              "file": "app/containers/News/index.js",
              "lines": 213
            },
            {
              "file": "app/containers/News/sagas.js",
              "lines": 120
            },
            {
              "file": "app/containers/News/actions.js",
              "lines": 82
            },
            {
              "file": "app/containers/News/NewsTit/index.js",
              "lines": 67
            },
            {
              "file": "app/containers/News/reducer.js",
              "lines": 61
            },
            {
              "file": "app/containers/News/selectors.js",
              "lines": 51
            },
            {
              "file": "app/containers/News/NewsTit/index.scss",
              "lines": 31
            },
            {
              "file": "app/containers/News/messages.js",
              "lines": 22
            },
            {
              "file": "app/containers/News/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/News/constants.js",
              "lines": 17
            },
            {
              "file": "app/containers/News/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/News/NewsTit/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/News/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/News/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/News/tests/reducer.test.js",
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
        "DESYSTEM_ACTION",
        "PROMT_ACTION",
        "Inbox",
        "Sys",
        "Des",
        "Pos",
        "Res",
        "inboxAction",
        "systemAction",
        "laogAction",
        "delAction",
        "untAction",
        "desystemAction",
        "promtAction"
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
        "file": "app/containers/MyNewsDetails/index.js",
        "lines": 148
      },
      {
        "file": "app/containers/MyNewsDetails/sagas.js",
        "lines": 70
      },
      {
        "file": "app/containers/MyNewsDetails/style.scss",
        "lines": 58
      },
      {
        "file": "app/containers/MyNewsDetails/actions.js",
        "lines": 43
      },
      {
        "file": "app/containers/MyNewsDetails/reducer.js",
        "lines": 42
      },
      {
        "file": "app/containers/MyNewsDetails/selectors.js",
        "lines": 35
      },
      {
        "file": "app/containers/MyNewsDetails/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/MyNewsDetails/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/MyNewsDetails/messages.js",
        "lines": 15
      },
      {
        "file": "app/containers/MyNewsDetails/constants.js",
        "lines": 11
      },
      {
        "file": "app/containers/MyNewsDetails/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/MyNewsDetails/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/MyNewsDetails/tests/reducer.test.js",
        "lines": 10
      },
      {
        "file": "app/containers/News/index.js",
        "lines": 213
      },
      {
        "file": "app/containers/News/sagas.js",
        "lines": 120
      },
      {
        "file": "app/containers/News/actions.js",
        "lines": 82
      },
      {
        "file": "app/containers/News/NewsTit/index.js",
        "lines": 67
      },
      {
        "file": "app/containers/News/reducer.js",
        "lines": 61
      },
      {
        "file": "app/containers/News/selectors.js",
        "lines": 51
      },
      {
        "file": "app/containers/News/NewsTit/index.scss",
        "lines": 31
      },
      {
        "file": "app/containers/News/messages.js",
        "lines": 22
      },
      {
        "file": "app/containers/News/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/News/constants.js",
        "lines": 17
      },
      {
        "file": "app/containers/News/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/News/NewsTit/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/News/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/News/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/News/tests/reducer.test.js",
        "lines": 10
      }
    ],
    "confidence": 0,
    "aliases": [
      {
        "key": "e-commerce-wap::app/containers/News",
        "name": "app/containers/News",
        "label": "News",
        "path": "/my-message",
        "dir": "app/containers/News",
        "modules": 1
      }
    ],
    "family": "news",
    "familyLabel": "资讯内容"
  },
  {
    "key": "e-commerce-wap::app/containers/MyOrderDetail",
    "label": "订单",
    "name": "订单",
    "page": {
      "path": "/order",
      "rawPath": "/order",
      "name": "Order",
      "kind": "order",
      "dir": "app/containers/Order",
      "from": "dir",
      "content": {
        "labels": [
          "订单详情",
          "取消成功！",
          "取消失败！",
          "没有相应的物流数据",
          "收货成功!",
          "收货失败!",
          "全部",
          "待付款",
          "待发货",
          "待收货",
          "待提货",
          "已完成",
          "我的订单",
          "您的订单为空",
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
          "请输入姓名",
          "小计",
          "到店自提/体验",
          "您的经销商",
          "名字不能为空",
          "手机号或密码不能为空",
          "手机号码不正确",
          "共1件商品",
          "确认提交",
          "匹配结果",
          "无匹配结果",
          "计划生产车辆预计到达经销商时间",
          "很抱歉，我们无法根据您的车辆配置匹配到库存车辆。 请您预留资料，我们客服人员会近期联系您",
          "库存车预计交货",
          "（库存时间>90天）",
          "是否愿意等待车辆生产？",
          "暂无排产计划",
          "支付定金",
          "车辆预计到达经销商时间",
          "请选择车辆来源"
        ],
        "stateKeys": [
          "orderdetail",
          "err",
          "deliveryMessage",
          "otdOrder",
          "orderDetailTemp",
          "orderlist",
          "orderList0",
          "orderList1",
          "orderList2",
          "orderList3",
          "orderList4",
          "orderList5",
          "orderlisttemp",
          "orderdetail_refund",
          "confirmresult",
          "confirmresulterr",
          "isShow",
          "qrcodeUrl",
          "orderList",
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
          "orderdetail.res",
          "otddetail",
          "otddetail.res",
          "url",
          "prodType",
          "dealerStock",
          "headStock",
          "headStockType",
          "headPlan",
          "show"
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
          "LOAD_ORDERLIST_ACTION",
          "LOAD_ORDERLIST_TYPE_ACTION",
          "SET_DETAIL_ACTION",
          "RESET_DETAIL_ACTION",
          "SET_REFUND_ACTION",
          "CONFIRM_PRODUCT_ACTION",
          "CONFIRM_PRODUCT_RESULT_ACTION",
          "CONFIRM_PRODUCT_RESULT_ERRO_ACTION",
          "RESET_ORDER_LIST_ACTION",
          "SET_ORDER_LIST_0_ACTION",
          "SET_ORDER_LIST_1_ACTION",
          "SET_ORDER_LIST_2_ACTION",
          "SET_ORDER_LIST_3_ACTION",
          "SET_ORDER_LIST_4_ACTION",
          "SET_ORDER_LIST_5_ACTION",
          "LOAD_API_ORDER_ACTION",
          "LOAD_API_ORDER_DONE_ACTION",
          "LOAD_API_ORDER_SUBMIT_ACTION",
          "LOAD_API_ORDER_SUBMIT_DONE_ACTION",
          "LOAD_API_ERROR_ACTION",
          "CLEAR_DATA_ACTION",
          "OTD_ORDER_ACTION",
          "OTD_ORDER_DONE_ACTION",
          "LOAD_API_OTDORDER_SUBMIT_ACTION"
        ],
        "enums": [
          "OTD_DETAIL_ACTION_DONE"
        ],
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
          "loadOrderListActoin",
          "loadOrderListDoneActoin",
          "loadOrderListByTypeActoin",
          "setDetailACTION",
          "resetDetailACTION",
          "setDetailRefundACTION",
          "confirmProductACTION",
          "confirmProductResultACTION",
          "confirmProductResultErrorACTION",
          "reSetOrderList",
          "setOrderList0",
          "setOrderList1",
          "setOrderList2",
          "setOrderList3",
          "setOrderList4",
          "setOrderList5",
          "loadApiOrderAction",
          "loadApiOrderDoneAction",
          "loadApiOrderSubmitAction",
          "loadApiOrderSubmitDoneAction",
          "loadApiErrorAction",
          "clearData",
          "otddetailinformation",
          "otddetailinformationDONE"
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
            "name": "MyScroll",
            "from": "../../components/MyScroll"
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
            "name": "DistributorLoading",
            "from": "../../components/DistributorLoading"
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
        "lines": 109,
        "fileCount": 7,
        "empty": "",
        "pattern": "detail",
        "patternLabel": "详情页",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "MyOrderDetail",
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
            "SubNum",
            "defaultSaga",
            "loadOrderDetail",
            "cancelOrderSaga",
            "cancelOrder",
            "getDeliverySaga",
            "getdelivery"
          ],
          "imports": [
            "react",
            "react-redux",
            "reselect",
            "components",
            "enzyme",
            "redux-saga",
            "antd-mobile",
            "react-router-redux",
            "immutable"
          ],
          "elements": [
            "OtdOrderDetail",
            "LoadingIndicator",
            "MyOrderDetail"
          ],
          "props": [
            "OrderDetaillist",
            "location",
            "getOtdOrder",
            "params",
            "getSubNum",
            "resetOtdOrder",
            "OtdOrder"
          ],
          "state": [
            "orderDetailTemp"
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
              "file": "app/containers/MyOrderDetail/sagas.js",
              "lines": 170
            },
            {
              "file": "app/containers/MyOrderDetail/actions.js",
              "lines": 133
            },
            {
              "file": "app/containers/MyOrderDetail/index.js",
              "lines": 109
            },
            {
              "file": "app/containers/MyOrderDetail/reducer.js",
              "lines": 54
            },
            {
              "file": "app/containers/MyOrderDetail/selectors.js",
              "lines": 41
            },
            {
              "file": "app/containers/MyOrderDetail/messages.js",
              "lines": 30
            },
            {
              "file": "app/containers/MyOrderDetail/constants.js",
              "lines": 28
            },
            {
              "file": "app/containers/MyOrderDetail/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/MyOrderDetail/tests/sagas.test.js",
              "lines": 16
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
        "name": "MyOrderList",
        "label": "列表页",
        "dir": "app/containers/MyOrderList",
        "type": "功能目录",
        "file": "app/containers/MyOrderList/index.js",
        "lines": 199,
        "fileCount": 7,
        "empty": "",
        "pattern": "detail",
        "patternLabel": "详情页",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "MyOrderList",
            "DEFAULT_ACTION",
            "LOAD_ORDERLIST_ACTION",
            "LOAD_ORDERLIST_TYPE_ACTION",
            "LOAD_DONE_ACTION",
            "LOAD_ERR_ACTION",
            "SET_DETAIL_ACTION",
            "RESET_DETAIL_ACTION",
            "SET_REFUND_ACTION",
            "CONFIRM_PRODUCT_ACTION",
            "CONFIRM_PRODUCT_RESULT_ACTION",
            "CONFIRM_PRODUCT_RESULT_ERRO_ACTION",
            "RESET_ORDER_LIST_ACTION",
            "SET_ORDER_LIST_0_ACTION",
            "SET_ORDER_LIST_1_ACTION",
            "SET_ORDER_LIST_2_ACTION",
            "SET_ORDER_LIST_3_ACTION",
            "SET_ORDER_LIST_4_ACTION",
            "SET_ORDER_LIST_5_ACTION",
            "defaultSaga",
            "dealParams",
            "dealResData",
            "loadOrderList",
            "defaultAction"
          ],
          "imports": [
            "react",
            "react-redux",
            "reselect",
            "components",
            "config",
            "react-router-redux",
            "enzyme",
            "redux-saga",
            "antd-mobile",
            "immutable",
            "qrcode.react"
          ],
          "elements": [
            "MyOrderList"
          ],
          "props": [
            "params",
            "pushUrl",
            "resetDetail",
            "loadOrderList"
          ],
          "state": [
            "isShow",
            "qrcodeUrl",
            "orderList"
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
              "file": "app/containers/MyOrderList/sagas.js",
              "lines": 214
            },
            {
              "file": "app/containers/MyOrderList/index.js",
              "lines": 199
            },
            {
              "file": "app/containers/MyOrderList/actions.js",
              "lines": 132
            },
            {
              "file": "app/containers/MyOrderList/reducer.js",
              "lines": 90
            },
            {
              "file": "app/containers/MyOrderList/selectors.js",
              "lines": 84
            },
            {
              "file": "app/containers/MyOrderList/messages.js",
              "lines": 46
            },
            {
              "file": "app/containers/MyOrderList/index.scss",
              "lines": 36
            },
            {
              "file": "app/containers/MyOrderList/constants.js",
              "lines": 26
            },
            {
              "file": "app/containers/MyOrderList/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/MyOrderList/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/MyOrderList/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/MyOrderList/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/MyOrderList/tests/reducer.test.js",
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
        "file": "app/containers/Order/index.js",
        "lines": 605,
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
            "getOrderData",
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
              "lines": 605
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
              "lines": 26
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
        "name": "Otdorder",
        "label": "订单管理",
        "dir": "app/containers/Otdorder",
        "type": "功能目录",
        "file": "app/containers/Otdorder/index.js",
        "lines": 631,
        "fileCount": 7,
        "empty": "",
        "pattern": "detail",
        "patternLabel": "详情页",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Otdorder",
            "DEFAULT_ACTION",
            "OTD_ORDER_ACTION",
            "OTD_ORDER_DONE_ACTION",
            "LOAD_API_OTDORDER_SUBMIT_ACTION",
            "LOAD_API_OTDORDER_SUBMIT_DONE_ACTION",
            "OTD_DETAIL_ACTION",
            "OTD_DETAIL_ACTION_DONE",
            "RESET_INFORMATION_ACTION",
            "ERR_ACTION",
            "defaultSaga",
            "OTDDetailSaga",
            "OTDorderDetail",
            "orderDetailSaga",
            "orderDetail",
            "orderSubmitSaga",
            "orderSubmit",
            "otddetailinformation",
            "otddetailinformationDONE",
            "defaultAction",
            "otdOrderDetail",
            "otdOrderDetailDoneAction",
            "submitOrderAction",
            "submitOrderDoneAction"
          ],
          "imports": [
            "react",
            "react-redux",
            "react-router-redux",
            "react-intl",
            "reselect",
            "antd-mobile",
            "enzyme",
            "redux-saga"
          ],
          "elements": [
            "Otdorder"
          ],
          "props": [],
          "state": [
            "url",
            "prodType",
            "dealerStock",
            "headPlan",
            "show",
            "choice",
            "choiceName",
            "bottom",
            "choiceNum"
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
              "file": "app/containers/Otdorder/index.js",
              "lines": 631
            },
            {
              "file": "app/containers/Otdorder/messages.js",
              "lines": 138
            },
            {
              "file": "app/containers/Otdorder/sagas.js",
              "lines": 120
            },
            {
              "file": "app/containers/Otdorder/otdorder.scss",
              "lines": 111
            },
            {
              "file": "app/containers/Otdorder/actions.js",
              "lines": 73
            },
            {
              "file": "app/containers/Otdorder/selectors.js",
              "lines": 41
            },
            {
              "file": "app/containers/Otdorder/reducer.js",
              "lines": 38
            },
            {
              "file": "app/containers/Otdorder/constants.js",
              "lines": 22
            },
            {
              "file": "app/containers/Otdorder/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/Otdorder/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/Otdorder/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Otdorder/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Otdorder/tests/reducer.test.js",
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
        "MyOrderList",
        "LOAD_ORDERLIST_ACTION",
        "LOAD_ORDERLIST_TYPE_ACTION",
        "SET_DETAIL_ACTION",
        "RESET_DETAIL_ACTION",
        "SET_REFUND_ACTION",
        "CONFIRM_PRODUCT_ACTION",
        "CONFIRM_PRODUCT_RESULT_ACTION",
        "CONFIRM_PRODUCT_RESULT_ERRO_ACTION",
        "RESET_ORDER_LIST_ACTION",
        "SET_ORDER_LIST_0_ACTION",
        "SET_ORDER_LIST_1_ACTION",
        "SET_ORDER_LIST_2_ACTION",
        "SET_ORDER_LIST_3_ACTION",
        "SET_ORDER_LIST_4_ACTION",
        "SET_ORDER_LIST_5_ACTION",
        "dealParams",
        "dealResData",
        "loadOrderList",
        "defaultAction",
        "Order",
        "LOAD_API_ORDER_ACTION",
        "LOAD_API_ORDER_DONE_ACTION",
        "LOAD_API_ORDER_SUBMIT_ACTION",
        "LOAD_API_ORDER_SUBMIT_DONE_ACTION",
        "LOAD_API_ERROR_ACTION",
        "CLEAR_DATA_ACTION",
        "orderSaga",
        "orderSubmitSaga",
        "orderSubmit",
        "getOrderDetail",
        "loadApiOrderAction",
        "loadApiOrderDoneAction",
        "loadApiOrderSubmitAction",
        "loadApiOrderSubmitDoneAction",
        "loadApiErrorAction",
        "clearData",
        "default",
        "Otdorder",
        "OTD_ORDER_ACTION",
        "OTD_ORDER_DONE_ACTION",
        "LOAD_API_OTDORDER_SUBMIT_ACTION",
        "LOAD_API_OTDORDER_SUBMIT_DONE_ACTION",
        "OTD_DETAIL_ACTION",
        "OTD_DETAIL_ACTION_DONE",
        "RESET_INFORMATION_ACTION",
        "ERR_ACTION",
        "OTDDetailSaga",
        "OTDorderDetail",
        "orderDetailSaga",
        "orderDetail",
        "otddetailinformation",
        "otddetailinformationDONE",
        "otdOrderDetail",
        "otdOrderDetailDoneAction",
        "submitOrderAction",
        "submitOrderDoneAction"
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
        "file": "app/containers/MyOrderDetail/sagas.js",
        "lines": 170
      },
      {
        "file": "app/containers/MyOrderDetail/actions.js",
        "lines": 133
      },
      {
        "file": "app/containers/MyOrderDetail/index.js",
        "lines": 109
      },
      {
        "file": "app/containers/MyOrderDetail/reducer.js",
        "lines": 54
      },
      {
        "file": "app/containers/MyOrderDetail/selectors.js",
        "lines": 41
      },
      {
        "file": "app/containers/MyOrderDetail/messages.js",
        "lines": 30
      },
      {
        "file": "app/containers/MyOrderDetail/constants.js",
        "lines": 28
      },
      {
        "file": "app/containers/MyOrderDetail/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/MyOrderDetail/tests/sagas.test.js",
        "lines": 16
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
        "file": "app/containers/MyOrderList/sagas.js",
        "lines": 214
      },
      {
        "file": "app/containers/MyOrderList/index.js",
        "lines": 199
      },
      {
        "file": "app/containers/MyOrderList/actions.js",
        "lines": 132
      },
      {
        "file": "app/containers/MyOrderList/reducer.js",
        "lines": 90
      },
      {
        "file": "app/containers/MyOrderList/selectors.js",
        "lines": 84
      },
      {
        "file": "app/containers/MyOrderList/messages.js",
        "lines": 46
      },
      {
        "file": "app/containers/MyOrderList/index.scss",
        "lines": 36
      },
      {
        "file": "app/containers/MyOrderList/constants.js",
        "lines": 26
      },
      {
        "file": "app/containers/MyOrderList/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/MyOrderList/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/MyOrderList/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/MyOrderList/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/MyOrderList/tests/reducer.test.js",
        "lines": 10
      },
      {
        "file": "app/containers/Order/index.js",
        "lines": 605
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
        "lines": 26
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
        "file": "app/containers/Otdorder/index.js",
        "lines": 631
      },
      {
        "file": "app/containers/Otdorder/messages.js",
        "lines": 138
      },
      {
        "file": "app/containers/Otdorder/sagas.js",
        "lines": 120
      },
      {
        "file": "app/containers/Otdorder/otdorder.scss",
        "lines": 111
      },
      {
        "file": "app/containers/Otdorder/actions.js",
        "lines": 73
      },
      {
        "file": "app/containers/Otdorder/selectors.js",
        "lines": 41
      },
      {
        "file": "app/containers/Otdorder/reducer.js",
        "lines": 38
      },
      {
        "file": "app/containers/Otdorder/constants.js",
        "lines": 22
      },
      {
        "file": "app/containers/Otdorder/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/Otdorder/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/Otdorder/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Otdorder/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Otdorder/tests/reducer.test.js",
        "lines": 10
      }
    ],
    "confidence": 0,
    "aliases": [
      {
        "key": "e-commerce-wap::app/containers/MyOrderList",
        "name": "app/containers/MyOrderList",
        "label": "MyOrderList",
        "path": "/my-order",
        "dir": "app/containers/MyOrderList",
        "modules": 1
      },
      {
        "key": "e-commerce-wap::app/containers/Order",
        "name": "app/containers/Order",
        "label": "Order",
        "path": "/order",
        "dir": "app/containers/Order",
        "modules": 1
      },
      {
        "key": "e-commerce-wap::app/containers/Otdorder",
        "name": "app/containers/Otdorder",
        "label": "Otdorder",
        "path": "/otdorder",
        "dir": "app/containers/Otdorder",
        "modules": 1
      }
    ],
    "family": "order",
    "familyLabel": "订单"
  },
  {
    "key": "e-commerce-wap::app/containers/Register",
    "label": "注册与找回密码",
    "name": "注册与找回密码",
    "page": {
      "path": "/signup",
      "rawPath": "/signup",
      "name": "Register",
      "kind": "form",
      "dir": "app/containers/Register",
      "from": "route",
      "content": {
        "labels": [
          "《上汽大众用户协议》",
          "获取验证码",
          "我已阅读并同意",
          "输入验证码",
          "输入手机号",
          "设置密码",
          "用户注册",
          "提交验证码",
          "完成",
          "请输入您的手机号码",
          "请输入图片中的验证码",
          "两次密码不能为空",
          "两次密码不一致，请重新输入",
          "密码须大于等于六位，必须数字加上英文",
          "验证码不能为空",
          "验证码为六位纯数字",
          "请输入正确的手机号码",
          "请输入短信中的验证码",
          "请输入正确的图片验证码",
          "验证码已发送至",
          "验证码将发送至",
          "倒计时:",
          "秒",
          "再次获取验证码",
          "图片验证码输入不正确",
          "密码",
          "再次输入密码",
          "请输入密码",
          "密码为数字加英文，长度不超过20位",
          "账号",
          "注册成功,请登录",
          "登录即表示为同意",
          "修改密码",
          "手机号码不能为空",
          "验证码必须六位纯数字",
          "修改成功",
          "绑定手机号"
        ],
        "stateKeys": [
          "responseRegister",
          "responseSms",
          "error",
          "stepState",
          "countDownToggle",
          "smsSendPhoneNumberTip",
          "mobile",
          "mobileFlag",
          "validateFlag",
          "appointmentFlag",
          "src",
          "reqRandId",
          "currentStep",
          "LogFlag0",
          "smsFlag0",
          "smsFlag1",
          "smsCode"
        ],
        "actions": [
          "DEFAULT_ACTION",
          "REGISTER_ACTION",
          "REGISTER_ERROR",
          "SMSDEFAULT_ACTION",
          "SMSVALIDTAE_ACTION",
          "SVW_CLUB_REGISTER_ACTION",
          "REGISTER_SUC_ACTION",
          "REGISTER_ERR_ACTION"
        ],
        "enums": [],
        "actionFns": [
          "defaultAction",
          "registerAction",
          "smsDefaultAction",
          "smsValidateAction",
          "registerError",
          "svwclubRegisterAction",
          "registerSuccessAction",
          "registerErrAction"
        ],
        "components": [
          {
            "name": "PageTitle",
            "from": "../../components/PageTitle"
          },
          {
            "name": "StepProgressBar",
            "from": "../../components/StepProgressBar"
          },
          {
            "name": "Input",
            "from": "../../components/Input"
          },
          {
            "name": "InputSms",
            "from": "../../components/InputSms"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "Register",
        "label": "Register",
        "dir": "app/containers/Register",
        "type": "功能目录",
        "file": "app/containers/Register/index.js",
        "lines": 459,
        "fileCount": 7,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Register",
            "DEFAULT_ACTION",
            "REGISTER_ACTION",
            "REGISTER_ERROR",
            "SMSDEFAULT_ACTION",
            "SMSVALIDTAE_ACTION",
            "smsValidate",
            "smsValidate_defaultSaga",
            "register",
            "defaultAction",
            "registerAction",
            "smsDefaultAction",
            "smsValidateAction",
            "registerError",
            "default",
            "selectRegisterDomain",
            "makeSelectRegisterState",
            "makeSelectSmsState"
          ],
          "imports": [
            "antd-mobile",
            "js-md5",
            "react",
            "react-redux",
            "react-router-redux",
            "reselect",
            "components",
            "config",
            "enzyme",
            "react-intl",
            "redux-saga"
          ],
          "elements": [
            "Register"
          ],
          "props": [],
          "state": [
            "stepState",
            "countDownToggle",
            "mobile",
            "mobileFlag",
            "validateFlag",
            "appointmentFlag",
            "src",
            "reqRandId"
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
              "file": "app/containers/Register/index.js",
              "lines": 459
            },
            {
              "file": "app/containers/Register/messages.js",
              "lines": 142
            },
            {
              "file": "app/containers/Register/register.scss",
              "lines": 96
            },
            {
              "file": "app/containers/Register/sagas.js",
              "lines": 71
            },
            {
              "file": "app/containers/Register/actions.js",
              "lines": 45
            },
            {
              "file": "app/containers/Register/selectors.js",
              "lines": 38
            },
            {
              "file": "app/containers/Register/reducer.js",
              "lines": 35
            },
            {
              "file": "app/containers/Register/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/Register/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/Register/constants.js",
              "lines": 12
            },
            {
              "file": "app/containers/Register/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Register/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Register/tests/reducer.test.js",
              "lines": 10
            }
          ]
        }
      },
      {
        "name": "RetrievePassword",
        "label": "RetrievePassword",
        "dir": "app/containers/RetrievePassword",
        "type": "功能目录",
        "file": "app/containers/RetrievePassword/index.js",
        "lines": 345,
        "fileCount": 7,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Register",
            "DEFAULT_ACTION",
            "REGISTER_ACTION",
            "REGISTER_ERROR",
            "SMSDEFAULT_ACTION",
            "SMSVALIDTAE_ACTION",
            "smsValidate",
            "smsValidate_defaultSaga",
            "register",
            "defaultAction",
            "registerAction",
            "smsDefaultAction",
            "smsValidateAction",
            "registerError",
            "default",
            "selectRegisterDomain",
            "makeSelectRegisterState",
            "makeSelectSmsState"
          ],
          "imports": [
            "antd-mobile",
            "js-md5",
            "react",
            "react-redux",
            "react-router-redux",
            "reselect",
            "components",
            "config",
            "enzyme",
            "react-intl",
            "redux-saga"
          ],
          "elements": [
            "Register"
          ],
          "props": [
            "changeRoute"
          ],
          "state": [
            "stepState",
            "countDownToggle",
            "mobile",
            "mobileFlag",
            "appointmentFlag"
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
              "file": "app/containers/RetrievePassword/index.js",
              "lines": 345
            },
            {
              "file": "app/containers/RetrievePassword/messages.js",
              "lines": 135
            },
            {
              "file": "app/containers/RetrievePassword/register.scss",
              "lines": 87
            },
            {
              "file": "app/containers/RetrievePassword/sagas.js",
              "lines": 73
            },
            {
              "file": "app/containers/RetrievePassword/actions.js",
              "lines": 45
            },
            {
              "file": "app/containers/RetrievePassword/selectors.js",
              "lines": 38
            },
            {
              "file": "app/containers/RetrievePassword/reducer.js",
              "lines": 35
            },
            {
              "file": "app/containers/RetrievePassword/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/RetrievePassword/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/RetrievePassword/constants.js",
              "lines": 12
            },
            {
              "file": "app/containers/RetrievePassword/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/RetrievePassword/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/RetrievePassword/tests/reducer.test.js",
              "lines": 10
            }
          ]
        }
      },
      {
        "name": "SvwclubRegister",
        "label": "SvwclubRegister",
        "dir": "app/containers/SvwclubRegister",
        "type": "功能目录",
        "file": "app/containers/SvwclubRegister/index.js",
        "lines": 347,
        "fileCount": 7,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "SvwclubRegister",
            "DEFAULT_ACTION",
            "SVW_CLUB_REGISTER_ACTION",
            "REGISTER_SUC_ACTION",
            "REGISTER_ERR_ACTION",
            "svwclubRegisterSaga",
            "svwclubregister",
            "defaultAction",
            "svwclubRegisterAction",
            "registerSuccessAction",
            "registerErrAction",
            "default",
            "selectSvwclubRegisterDomain"
          ],
          "imports": [
            "react",
            "react-redux",
            "react-intl",
            "reselect",
            "config",
            "components",
            "react-router-redux",
            "antd-mobile",
            "js-md5",
            "enzyme",
            "redux-saga",
            "react-router"
          ],
          "elements": [
            "SvwclubRegister"
          ],
          "props": [],
          "state": [
            "currentStep",
            "LogFlag0",
            "smsFlag0",
            "smsFlag1",
            "mobile",
            "smsCode",
            "smsSendPhoneNumberTip"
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
              "file": "app/containers/SvwclubRegister/index.js",
              "lines": 347
            },
            {
              "file": "app/containers/SvwclubRegister/messages.js",
              "lines": 138
            },
            {
              "file": "app/containers/SvwclubRegister/sagas.js",
              "lines": 61
            },
            {
              "file": "app/containers/SvwclubRegister/svwclubregister.scss",
              "lines": 49
            },
            {
              "file": "app/containers/SvwclubRegister/actions.js",
              "lines": 37
            },
            {
              "file": "app/containers/SvwclubRegister/selectors.js",
              "lines": 26
            },
            {
              "file": "app/containers/SvwclubRegister/reducer.js",
              "lines": 24
            },
            {
              "file": "app/containers/SvwclubRegister/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/SvwclubRegister/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/SvwclubRegister/constants.js",
              "lines": 11
            },
            {
              "file": "app/containers/SvwclubRegister/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/SvwclubRegister/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/SvwclubRegister/tests/reducer.test.js",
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
        "svwclubRegisterAction",
        "registerSuccessAction",
        "registerErrAction",
        "selectSvwclubRegisterDomain"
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
        "file": "app/containers/Register/index.js",
        "lines": 459
      },
      {
        "file": "app/containers/Register/messages.js",
        "lines": 142
      },
      {
        "file": "app/containers/Register/register.scss",
        "lines": 96
      },
      {
        "file": "app/containers/Register/sagas.js",
        "lines": 71
      },
      {
        "file": "app/containers/Register/actions.js",
        "lines": 45
      },
      {
        "file": "app/containers/Register/selectors.js",
        "lines": 38
      },
      {
        "file": "app/containers/Register/reducer.js",
        "lines": 35
      },
      {
        "file": "app/containers/Register/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/Register/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/Register/constants.js",
        "lines": 12
      },
      {
        "file": "app/containers/Register/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Register/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Register/tests/reducer.test.js",
        "lines": 10
      },
      {
        "file": "app/containers/RetrievePassword/index.js",
        "lines": 345
      },
      {
        "file": "app/containers/RetrievePassword/messages.js",
        "lines": 135
      },
      {
        "file": "app/containers/RetrievePassword/register.scss",
        "lines": 87
      },
      {
        "file": "app/containers/RetrievePassword/sagas.js",
        "lines": 73
      },
      {
        "file": "app/containers/RetrievePassword/actions.js",
        "lines": 45
      },
      {
        "file": "app/containers/RetrievePassword/selectors.js",
        "lines": 38
      },
      {
        "file": "app/containers/RetrievePassword/reducer.js",
        "lines": 35
      },
      {
        "file": "app/containers/RetrievePassword/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/RetrievePassword/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/RetrievePassword/constants.js",
        "lines": 12
      },
      {
        "file": "app/containers/RetrievePassword/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/RetrievePassword/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/RetrievePassword/tests/reducer.test.js",
        "lines": 10
      },
      {
        "file": "app/containers/SvwclubRegister/index.js",
        "lines": 347
      },
      {
        "file": "app/containers/SvwclubRegister/messages.js",
        "lines": 138
      },
      {
        "file": "app/containers/SvwclubRegister/sagas.js",
        "lines": 61
      },
      {
        "file": "app/containers/SvwclubRegister/svwclubregister.scss",
        "lines": 49
      },
      {
        "file": "app/containers/SvwclubRegister/actions.js",
        "lines": 37
      },
      {
        "file": "app/containers/SvwclubRegister/selectors.js",
        "lines": 26
      },
      {
        "file": "app/containers/SvwclubRegister/reducer.js",
        "lines": 24
      },
      {
        "file": "app/containers/SvwclubRegister/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/SvwclubRegister/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/SvwclubRegister/constants.js",
        "lines": 11
      },
      {
        "file": "app/containers/SvwclubRegister/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/SvwclubRegister/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/SvwclubRegister/tests/reducer.test.js",
        "lines": 10
      }
    ],
    "confidence": 0,
    "aliases": [
      {
        "key": "e-commerce-wap::app/containers/RetrievePassword",
        "name": "app/containers/RetrievePassword",
        "label": "RetrievePassword",
        "path": "/find-password",
        "dir": "app/containers/RetrievePassword",
        "modules": 1
      },
      {
        "key": "e-commerce-wap::app/containers/SvwclubRegister",
        "name": "app/containers/SvwclubRegister",
        "label": "SvwclubRegister",
        "path": "/svwclubregister",
        "dir": "app/containers/SvwclubRegister",
        "modules": 1
      }
    ],
    "family": "register",
    "familyLabel": "注册与找回密码"
  },
  {
    "key": "e-commerce-wap::app/containers/Search",
    "label": "Search",
    "name": "app/containers/Search",
    "page": {
      "path": "/search",
      "rawPath": "/search",
      "name": "Search",
      "kind": "list",
      "dir": "app/containers/Search",
      "from": "dir",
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
        "lines": 136,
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
            "react-redux",
            "react-router-redux",
            "reselect",
            "antd-mobile",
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
            "getCityData"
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
              "lines": 136
            },
            {
              "file": "app/containers/Search/sagas.js",
              "lines": 72
            },
            {
              "file": "app/containers/Search/search.scss",
              "lines": 59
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
              "lines": 22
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
      },
      {
        "name": "Search",
        "label": "检索",
        "dir": "app/components/Search",
        "type": "功能目录",
        "file": "app/components/Search/index.js",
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
            "Search"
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
              "file": "app/components/Search/index.js",
              "lines": 28
            },
            {
              "file": "app/components/Search/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/components/Search/search.css",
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
        "file": "app/containers/Search/search.css",
        "lines": 145
      },
      {
        "file": "app/containers/Search/index.js",
        "lines": 136
      },
      {
        "file": "app/containers/Search/sagas.js",
        "lines": 72
      },
      {
        "file": "app/containers/Search/search.scss",
        "lines": 59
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
        "lines": 22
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
      },
      {
        "file": "app/components/Search/index.js",
        "lines": 28
      },
      {
        "file": "app/components/Search/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/components/Search/search.css",
        "lines": 10
      }
    ],
    "confidence": 0,
    "aliases": []
  },
  {
    "key": "e-commerce-wap::app/containers/App",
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
        "lines": 97,
        "fileCount": 7,
        "empty": "",
        "pattern": "settings",
        "patternLabel": "设置配置",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "App",
            "YOUR_ACTION_CONSTANT",
            "GET_CONFIG_ACTION",
            "GET_CONFIG_ACTION_ERR",
            "GET_CONFIG_ACTION_SUCC",
            "CONFIG_DATA",
            "GET_COLORINFO",
            "CONFIG_ENGINE_LINE_LIST",
            "CONFIG_ENGINE",
            "DEFAULT_LOCALE",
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
            "ADD_PACKAGE_ACTION",
            "CHANGE_CAR_ACTION",
            "CHANGE_HEADER_OPEN_ACTION"
          ],
          "imports": [
            "react",
            "react-helmet",
            "enzyme",
            "immutable",
            "reselect",
            "redux-saga"
          ],
          "elements": [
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
              "file": "app/containers/App/reducer.js",
              "lines": 244
            },
            {
              "file": "app/containers/App/actions.js",
              "lines": 194
            },
            {
              "file": "app/containers/App/selectors.js",
              "lines": 122
            },
            {
              "file": "app/containers/App/index.js",
              "lines": 97
            },
            {
              "file": "app/containers/App/sagas.js",
              "lines": 88
            },
            {
              "file": "app/containers/App/constants.js",
              "lines": 47
            },
            {
              "file": "app/containers/App/tests/selectors.test.js",
              "lines": 29
            },
            {
              "file": "app/containers/App/tests/index.test.js",
              "lines": 17
            },
            {
              "file": "app/containers/App/messages.js",
              "lines": 16
            },
            {
              "file": "app/containers/App/offline.scss",
              "lines": 0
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
        "lines": 164,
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
            "react",
            "react-dom",
            "react-redux",
            "react-router",
            "react-router-redux",
            "react-router-scroll",
            "containers",
            "material-ui",
            "babel-polyfill",
            "sanitize.css",
            "flex.css",
            "!file-loader?name=[name].[ext]!.",
            "file-loader?name=[name].[ext]!."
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
      "exports": [
        "App",
        "YOUR_ACTION_CONSTANT",
        "GET_CONFIG_ACTION",
        "GET_CONFIG_ACTION_ERR",
        "GET_CONFIG_ACTION_SUCC",
        "CONFIG_DATA",
        "GET_COLORINFO",
        "CONFIG_ENGINE_LINE_LIST",
        "CONFIG_ENGINE",
        "DEFAULT_LOCALE",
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
        "ADD_PACKAGE_ACTION",
        "CHANGE_CAR_ACTION",
        "CHANGE_HEADER_OPEN_ACTION"
      ],
      "imports": [
        "react",
        "react-helmet",
        "enzyme",
        "immutable",
        "reselect",
        "redux-saga",
        "react-dom",
        "react-redux",
        "react-router",
        "react-router-redux",
        "react-router-scroll",
        "containers",
        "material-ui",
        "babel-polyfill",
        "sanitize.css",
        "flex.css",
        "!file-loader?name=[name].[ext]!.",
        "file-loader?name=[name].[ext]!."
      ],
      "elements": [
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
      "assets": []
    },
    "files": [
      {
        "file": "app/containers/App/reducer.js",
        "lines": 244
      },
      {
        "file": "app/containers/App/actions.js",
        "lines": 194
      },
      {
        "file": "app/containers/App/selectors.js",
        "lines": 122
      },
      {
        "file": "app/containers/App/index.js",
        "lines": 97
      },
      {
        "file": "app/containers/App/sagas.js",
        "lines": 88
      },
      {
        "file": "app/containers/App/constants.js",
        "lines": 47
      },
      {
        "file": "app/containers/App/tests/selectors.test.js",
        "lines": 29
      },
      {
        "file": "app/containers/App/tests/index.test.js",
        "lines": 17
      },
      {
        "file": "app/containers/App/messages.js",
        "lines": 16
      },
      {
        "file": "app/containers/App/offline.scss",
        "lines": 0
      }
    ],
    "confidence": 0
  },
  {
    "key": "e-commerce-wap::app/containers/CarLists",
    "label": "CarLists",
    "name": "app/containers/CarLists",
    "page": {
      "path": "/carlists",
      "rawPath": "/carlists",
      "name": "CarLists",
      "kind": "list",
      "dir": "app/containers/CarLists",
      "from": "dir",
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
        "lines": 570,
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
              "lines": 570
            },
            {
              "file": "app/containers/CarLists/messages.js",
              "lines": 166
            },
            {
              "file": "app/containers/CarLists/style.scss",
              "lines": 45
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
      },
      {
        "name": "CarList",
        "label": "列表页",
        "dir": "app/components/CarList",
        "type": "功能目录",
        "file": "app/components/CarList/index.js",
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
            "react-router-redux",
            "react-redux",
            "styled-components",
            "enzyme"
          ],
          "elements": [
            "CarList"
          ],
          "props": [
            "changeRoute",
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
              "file": "app/components/CarList/index.js",
              "lines": 56
            },
            {
              "file": "app/components/CarList/carIndex.css",
              "lines": 18
            },
            {
              "file": "app/components/CarList/tests/index.test.js",
              "lines": 11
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
        "react-redux",
        "react-helmet",
        "react-router-redux",
        "reselect",
        "react-web-tabs",
        "react-intl",
        "components",
        "containers",
        "enzyme",
        "immutable",
        "styled-components"
      ],
      "elements": [
        "CarLists",
        "CarList"
      ],
      "props": [
        "changeRoute",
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
      "assets": []
    },
    "files": [
      {
        "file": "app/containers/CarLists/index.js",
        "lines": 570
      },
      {
        "file": "app/containers/CarLists/messages.js",
        "lines": 166
      },
      {
        "file": "app/containers/CarLists/style.scss",
        "lines": 45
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
      },
      {
        "file": "app/components/CarList/index.js",
        "lines": 56
      },
      {
        "file": "app/components/CarList/carIndex.css",
        "lines": 18
      },
      {
        "file": "app/components/CarList/tests/index.test.js",
        "lines": 11
      }
    ],
    "confidence": 0
  },
  {
    "key": "e-commerce-wap::app/containers/ChangeCity",
    "label": "ChangeCity",
    "name": "app/containers/ChangeCity",
    "page": {
      "path": "/changecity",
      "rawPath": "/changecity",
      "name": "ChangeCity",
      "kind": "list",
      "dir": "app/containers/ChangeCity",
      "from": "dir",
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
        "lines": 272,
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
              "lines": 272
            },
            {
              "file": "app/containers/ChangeCity/changecity.scss",
              "lines": 140
            },
            {
              "file": "app/containers/ChangeCity/chengshi.css",
              "lines": 131
            },
            {
              "file": "app/containers/ChangeCity/citylist.js",
              "lines": 80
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
              "lines": 35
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
        "lines": 272
      },
      {
        "file": "app/containers/ChangeCity/changecity.scss",
        "lines": 140
      },
      {
        "file": "app/containers/ChangeCity/chengshi.css",
        "lines": 131
      },
      {
        "file": "app/containers/ChangeCity/citylist.js",
        "lines": 80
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
        "lines": 35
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
    "key": "e-commerce-wap::app/containers/ChangeSex",
    "label": "ChangeSex",
    "name": "app/containers/ChangeSex",
    "page": {
      "path": "/choosesex",
      "rawPath": "/choosesex",
      "name": "ChangeSex",
      "kind": "other",
      "dir": "app/containers/ChangeSex",
      "from": "route",
      "content": {
        "labels": [
          "选择性别",
          "男",
          "女",
          "性别已修改"
        ],
        "stateKeys": [],
        "actions": [],
        "enums": [],
        "actionFns": [],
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
        "name": "ChangeSex",
        "label": "ChangeSex",
        "dir": "app/containers/ChangeSex",
        "type": "功能目录",
        "file": "app/containers/ChangeSex/index.js",
        "lines": 87,
        "fileCount": 5,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "ChangeSex",
            "defaultSaga",
            "default"
          ],
          "imports": [
            "react",
            "react-redux",
            "antd-mobile",
            "components",
            "enzyme",
            "react-intl",
            "redux-saga"
          ],
          "elements": [
            "ChangeSex"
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
              "file": "app/containers/ChangeSex/index.js",
              "lines": 87
            },
            {
              "file": "app/containers/ChangeSex/messages.js",
              "lines": 27
            },
            {
              "file": "app/containers/ChangeSex/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/ChangeSex/sagas.js",
              "lines": 12
            },
            {
              "file": "app/containers/ChangeSex/tests/index.test.js",
              "lines": 11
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
        "ChangeSex",
        "defaultSaga",
        "default"
      ],
      "imports": [
        "react",
        "react-redux",
        "antd-mobile",
        "components",
        "enzyme",
        "react-intl",
        "redux-saga"
      ],
      "elements": [
        "ChangeSex"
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
        "file": "app/containers/ChangeSex/index.js",
        "lines": 87
      },
      {
        "file": "app/containers/ChangeSex/messages.js",
        "lines": 27
      },
      {
        "file": "app/containers/ChangeSex/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/ChangeSex/sagas.js",
        "lines": 12
      },
      {
        "file": "app/containers/ChangeSex/tests/index.test.js",
        "lines": 11
      }
    ],
    "confidence": 0
  },
  {
    "key": "e-commerce-wap::components",
    "label": "components",
    "name": "components",
    "page": null,
    "modules": [
      {
        "name": "ApplyExpress",
        "label": "ApplyExpress",
        "dir": "app/components/ApplyExpress",
        "type": "功能目录",
        "file": "app/components/ApplyExpress/index.js",
        "lines": 25,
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
            "ApplyExpress"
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
              "file": "app/components/ApplyExpress/index.js",
              "lines": 25
            },
            {
              "file": "app/components/ApplyExpress/tests/index.test.js",
              "lines": 11
            }
          ]
        }
      },
      {
        "name": "ApplyStepBlue",
        "label": "ApplyStepBlue",
        "dir": "app/components/ApplyStepBlue",
        "type": "功能目录",
        "file": "app/components/ApplyStepBlue/index.js",
        "lines": 36,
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
            "ApplyStepBlue"
          ],
          "props": [
            "num",
            "name"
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
              "file": "app/components/ApplyStepBlue/index.js",
              "lines": 36
            },
            {
              "file": "app/components/ApplyStepBlue/applyblue.css",
              "lines": 35
            },
            {
              "file": "app/components/ApplyStepBlue/tests/index.test.js",
              "lines": 11
            }
          ]
        }
      },
      {
        "name": "ApplySteps",
        "label": "ApplySteps",
        "dir": "app/components/ApplySteps",
        "type": "功能目录",
        "file": "app/components/ApplySteps/index.js",
        "lines": 35,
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
            "ApplySteps"
          ],
          "props": [
            "num",
            "name"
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
              "file": "app/components/ApplySteps/index.js",
              "lines": 35
            },
            {
              "file": "app/components/ApplySteps/step.css",
              "lines": 35
            },
            {
              "file": "app/components/ApplySteps/tests/index.test.js",
              "lines": 11
            }
          ]
        }
      },
      {
        "name": "Box",
        "label": "Box",
        "dir": "app/components/Box",
        "type": "功能目录",
        "file": "app/components/Box/index.js",
        "lines": 215,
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
            "antd-mobile",
            "config",
            "enzyme",
            "react-intl"
          ],
          "elements": [
            "Box"
          ],
          "props": [
            "changeRoute"
          ],
          "state": [
            "arr",
            "list",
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
              "file": "app/components/Box/index.js",
              "lines": 215
            },
            {
              "file": "app/components/Box/style.scss",
              "lines": 156
            },
            {
              "file": "app/components/Box/messages.js",
              "lines": 42
            },
            {
              "file": "app/components/Box/tests/index.test.js",
              "lines": 11
            }
          ]
        }
      },
      {
        "name": "CancelReasonPicker",
        "label": "CancelReasonPicker",
        "dir": "app/components/CancelReasonPicker",
        "type": "功能目录",
        "file": "app/components/CancelReasonPicker/index.js",
        "lines": 93,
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
            "antd-mobile",
            "react-redux",
            "containers",
            "styled-components",
            "react-intl",
            "enzyme"
          ],
          "elements": [
            "CancelReasonPicker"
          ],
          "props": [
            "orderdetail"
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
              "file": "app/components/CancelReasonPicker/index.js",
              "lines": 93
            },
            {
              "file": "app/components/CancelReasonPicker/messages.js",
              "lines": 36
            },
            {
              "file": "app/components/CancelReasonPicker/tests/index.test.js",
              "lines": 11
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
        "lines": 121,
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
              "lines": 121
            },
            {
              "file": "app/components/CarFooter/messages.js",
              "lines": 22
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
              "lines": 22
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
        "lines": 245,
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
            "config",
            "antd-mobile",
            "styled-components",
            "react-redux",
            "reselect",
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
              "lines": 245
            },
            {
              "file": "app/components/CardList/messages.js",
              "lines": 30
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
        "name": "ChangeCities",
        "label": "ChangeCities",
        "dir": "app/components/ChangeCities",
        "type": "功能目录",
        "file": "app/components/ChangeCities/index.js",
        "lines": 25,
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
            "ChangeCities"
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
              "file": "app/components/ChangeCities/index.js",
              "lines": 25
            },
            {
              "file": "app/components/ChangeCities/tests/index.test.js",
              "lines": 11
            }
          ]
        }
      },
      {
        "name": "Confirm",
        "label": "Confirm",
        "dir": "app/components/Confirm",
        "type": "功能目录",
        "file": "app/components/Confirm/index.js",
        "lines": 36,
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
            "antd-mobile",
            "react-intl",
            "enzyme"
          ],
          "elements": [
            "Confirm"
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
              "file": "app/components/Confirm/index.js",
              "lines": 36
            },
            {
              "file": "app/components/Confirm/messages.js",
              "lines": 14
            },
            {
              "file": "app/components/Confirm/tests/index.test.js",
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
        "lines": 58,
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
            "enzyme",
            "react-intl"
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
              "lines": 58
            },
            {
              "file": "app/components/Copyright/messages.js",
              "lines": 30
            },
            {
              "file": "app/components/Copyright/tests/index.test.js",
              "lines": 11
            }
          ]
        }
      },
      {
        "name": "CouponLists",
        "label": "列表页",
        "dir": "app/components/CouponLists",
        "type": "功能目录",
        "file": "app/components/CouponLists/index.js",
        "lines": 133,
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
            "CouponLists"
          ],
          "props": [
            "type",
            "couponList"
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
              "file": "app/components/CouponLists/index.js",
              "lines": 133
            },
            {
              "file": "app/components/CouponLists/style.scss",
              "lines": 72
            },
            {
              "file": "app/components/CouponLists/messages.js",
              "lines": 38
            },
            {
              "file": "app/components/CouponLists/tests/index.test.js",
              "lines": 11
            }
          ]
        }
      },
      {
        "name": "CustomizationList",
        "label": "列表页",
        "dir": "app/components/CustomizationList",
        "type": "功能目录",
        "file": "app/components/CustomizationList/index.js",
        "lines": 350,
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
            "react-dom",
            "react-redux",
            "reselect",
            "react-router-redux",
            "styled-components",
            "enzyme",
            "react-intl"
          ],
          "elements": [
            "CustomizationList"
          ],
          "props": [
            "listArr"
          ],
          "state": [
            "flag",
            "customizationList",
            "carnamelist",
            "carlisttenMessage",
            "checkedLength",
            "checkedArr",
            "listArr",
            "selectAllFlag",
            "keys",
            "idx",
            "valueForScroll",
            "headerFixed",
            "scrollTop",
            "scroll",
            "checkAllLength"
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
              "file": "app/components/CustomizationList/index.js",
              "lines": 350
            },
            {
              "file": "app/components/CustomizationList/customizationList.scss",
              "lines": 70
            },
            {
              "file": "app/components/CustomizationList/messages.js",
              "lines": 26
            },
            {
              "file": "app/components/CustomizationList/tests/index.test.js",
              "lines": 11
            }
          ]
        }
      },
      {
        "name": "DealerIntList",
        "label": "列表页",
        "dir": "app/components/DealerIntList",
        "type": "功能目录",
        "file": "app/components/DealerIntList/index.js",
        "lines": 128,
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
            "react-redux",
            "reselect",
            "react-router-redux",
            "antd-mobile",
            "styled-components",
            "enzyme",
            "react-intl"
          ],
          "elements": [
            "DealerIntList"
          ],
          "props": [
            "postcollection",
            "DataDealerInt",
            "delshopcollection"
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
              "file": "app/components/DealerIntList/index.js",
              "lines": 128
            },
            {
              "file": "app/components/DealerIntList/messages.js",
              "lines": 39
            },
            {
              "file": "app/components/DealerIntList/dealerIntList.scss",
              "lines": 28
            },
            {
              "file": "app/components/DealerIntList/tests/index.test.js",
              "lines": 11
            }
          ]
        }
      },
      {
        "name": "DistributorList",
        "label": "列表页",
        "dir": "app/components/DistributorList",
        "type": "功能目录",
        "file": "app/components/DistributorList/index.js",
        "lines": 95,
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
            "enzyme",
            "react-intl"
          ],
          "elements": [
            "MyScroll",
            "DistributorList"
          ],
          "props": [
            "changeRouter",
            "getMoreData",
            "distList",
            "pageSize"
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
              "file": "app/components/DistributorList/index.js",
              "lines": 95
            },
            {
              "file": "app/components/DistributorList/messages.js",
              "lines": 50
            },
            {
              "file": "app/components/DistributorList/tests/index.test.js",
              "lines": 11
            }
          ]
        }
      },
      {
        "name": "DistributorLoading",
        "label": "DistributorLoading",
        "dir": "app/components/DistributorLoading",
        "type": "功能目录",
        "file": "app/components/DistributorLoading/index.js",
        "lines": 39,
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
            "DistributorLoading"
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
              "file": "app/components/DistributorLoading/loading.scss",
              "lines": 103
            },
            {
              "file": "app/components/DistributorLoading/index.js",
              "lines": 39
            },
            {
              "file": "app/components/DistributorLoading/tests/index.test.js",
              "lines": 11
            }
          ]
        }
      },
      {
        "name": "DistributorTop",
        "label": "DistributorTop",
        "dir": "app/components/DistributorTop",
        "type": "功能目录",
        "file": "app/components/DistributorTop/index.js",
        "lines": 173,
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
            "antd-mobile",
            "array-tree-filter",
            "antd-mobile-demo-data",
            "styled-components",
            "enzyme"
          ],
          "elements": [
            "DistributorTop"
          ],
          "props": [
            "onClick",
            "childre",
            "extra",
            "pickerValue"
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
              "file": "app/components/DistributorTop/index.js",
              "lines": 173
            },
            {
              "file": "app/components/DistributorTop/tests/index.test.js",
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
        "lines": 29,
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
              "lines": 29
            },
            {
              "file": "app/components/EmptyPage/EmptyPage.scss",
              "lines": 15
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
              "file": "app/components/EvaluateStar/messages.js",
              "lines": 14
            },
            {
              "file": "app/components/EvaluateStar/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/components/EvaluateStar/index.scss",
              "lines": 7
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
        "lines": 100,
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
            "react-intl",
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
              "lines": 100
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
        "name": "GetLngLat",
        "label": "GetLngLat",
        "dir": "app/components/GetLngLat",
        "type": "功能目录",
        "file": "app/components/GetLngLat/index.js",
        "lines": 55,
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
            "GetLngLat"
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
              "file": "app/components/GetLngLat/index.js",
              "lines": 55
            },
            {
              "file": "app/components/GetLngLat/tests/index.test.js",
              "lines": 11
            }
          ]
        }
      },
      {
        "name": "Goback",
        "label": "Goback",
        "dir": "app/components/Goback",
        "type": "功能目录",
        "file": "app/components/Goback/index.js",
        "lines": 44,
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
            "react-router-redux",
            "react-router",
            "enzyme",
            "react-intl"
          ],
          "elements": [
            "Goback"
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
              "file": "app/components/Goback/index.js",
              "lines": 44
            },
            {
              "file": "app/components/Goback/messages.js",
              "lines": 14
            },
            {
              "file": "app/components/Goback/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/components/Goback/goback.css",
              "lines": 5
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
        "lines": 11,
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
              "lines": 11
            },
            {
              "file": "app/components/H1/index.js",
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
        "lines": 78,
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
            "enzyme",
            "react-intl"
          ],
          "elements": [
            "Footer"
          ],
          "props": [
            "changeRoute"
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
              "lines": 78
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
              "file": "app/components/Header/messages.js",
              "lines": 10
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
        "lines": 79,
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
            "react-router-redux",
            "react-redux",
            "enzyme"
          ],
          "elements": [
            "Search",
            "Header1"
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
              "file": "app/components/Header1/index.js",
              "lines": 79
            },
            {
              "file": "app/components/Header1/head1.css",
              "lines": 23
            },
            {
              "file": "app/components/Header1/images/location@3x.png",
              "lines": 14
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
              "file": "app/components/Header1/images/cart@3x.png",
              "lines": 9
            },
            {
              "file": "app/components/Header1/images/chat@3x.png",
              "lines": 9
            },
            {
              "file": "app/components/Header1/images/fill19@3x.png",
              "lines": 7
            },
            {
              "file": "app/components/Header1/images/chat@2x.png",
              "lines": 6
            },
            {
              "file": "app/components/Header1/images/location@2x.png",
              "lines": 5
            },
            {
              "file": "app/components/Header1/images/fill19.png",
              "lines": 4
            },
            {
              "file": "app/components/Header1/images/fill19@2x.png",
              "lines": 4
            },
            {
              "file": "app/components/Header1/images/cart@2x.png",
              "lines": 3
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
        "lines": 75,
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
            "react-id-swiper",
            "enzyme",
            "config"
          ],
          "elements": [
            "Swiper",
            "HomePageSwiper"
          ],
          "props": [
            "changeRoute",
            "swiperList"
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
              "lines": 75
            },
            {
              "file": "app/components/HomePageSwiper/tests/index.test.js",
              "lines": 11
            }
          ]
        }
      },
      {
        "name": "Hr",
        "label": "Hr",
        "dir": "app/components/Hr",
        "type": "功能目录",
        "file": "app/components/Hr/index.js",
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
            "components",
            "styled-components",
            "enzyme"
          ],
          "elements": [
            "ImageContentDiv"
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
              "file": "app/components/Hr/index.js",
              "lines": 28
            },
            {
              "file": "app/components/Hr/tests/index.test.js",
              "lines": 11
            }
          ]
        }
      },
      {
        "name": "Input",
        "label": "Input",
        "dir": "app/components/Input",
        "type": "功能目录",
        "file": "app/components/Input/index.js",
        "lines": 96,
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
            "antd-mobile",
            "config",
            "styled-components",
            "enzyme",
            "react-intl"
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
              "file": "app/components/Input/index.js",
              "lines": 96
            },
            {
              "file": "app/components/Input/input.scss",
              "lines": 23
            },
            {
              "file": "app/components/Input/messages.js",
              "lines": 14
            },
            {
              "file": "app/components/Input/tests/index.test.js",
              "lines": 11
            }
          ]
        }
      },
      {
        "name": "InputSms",
        "label": "InputSms",
        "dir": "app/components/InputSms",
        "type": "功能目录",
        "file": "app/components/InputSms/index.js",
        "lines": 70,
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
            "antd-mobile",
            "config",
            "enzyme",
            "react-intl"
          ],
          "elements": [
            "InputSms"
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
              "file": "app/components/InputSms/index.js",
              "lines": 70
            },
            {
              "file": "app/components/InputSms/smInput.scss",
              "lines": 28
            },
            {
              "file": "app/components/InputSms/messages.js",
              "lines": 14
            },
            {
              "file": "app/components/InputSms/tests/index.test.js",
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
              "lines": 53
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
        "name": "LogButton",
        "label": "日志",
        "dir": "app/components/LogButton",
        "type": "功能目录",
        "file": "app/components/LogButton/index.js",
        "lines": 22,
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
            "enzyme",
            "react-intl"
          ],
          "elements": [
            "LogButton"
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
              "file": "app/components/LogButton/index.js",
              "lines": 22
            },
            {
              "file": "app/components/LogButton/logButton.css",
              "lines": 17
            },
            {
              "file": "app/components/LogButton/messages.js",
              "lines": 14
            },
            {
              "file": "app/components/LogButton/tests/index.test.js",
              "lines": 11
            }
          ]
        }
      },
      {
        "name": "Logistical",
        "label": "日志",
        "dir": "app/components/Logistical",
        "type": "功能目录",
        "file": "app/components/Logistical/index.js",
        "lines": 266,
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
            "enzyme",
            "react-intl"
          ],
          "elements": [
            "Logistical"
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
              "file": "app/components/Logistical/index.js",
              "lines": 266
            },
            {
              "file": "app/components/Logistical/messages.js",
              "lines": 23
            },
            {
              "file": "app/components/Logistical/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/components/Logistical/logistical.scss",
              "lines": 5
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
        "lines": 126,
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
              "lines": 126
            },
            {
              "file": "app/components/Menu/Footer/index(old).js",
              "lines": 95
            },
            {
              "file": "app/components/Menu/index.js",
              "lines": 66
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
        "lines": 160,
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
              "lines": 160
            },
            {
              "file": "app/components/MyScroll/myScroll.scss",
              "lines": 14
            },
            {
              "file": "app/components/MyScroll/messages.js",
              "lines": 11
            },
            {
              "file": "app/components/MyScroll/tests/index.test.js",
              "lines": 11
            }
          ]
        }
      },
      {
        "name": "NewsTitle",
        "label": "NewsTitle",
        "dir": "app/components/NewsTitle",
        "type": "功能目录",
        "file": "app/components/NewsTitle/index.js",
        "lines": 62,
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
            "react-redux",
            "enzyme"
          ],
          "elements": [
            "NewsTitle"
          ],
          "props": [
            "pushUrlAction",
            "title",
            "judge",
            "backUrl",
            "clickTitle",
            "clickedit",
            "edit"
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
              "file": "app/components/NewsTitle/index.js",
              "lines": 62
            },
            {
              "file": "app/components/NewsTitle/NewsTitle (1).scss",
              "lines": 29
            },
            {
              "file": "app/components/NewsTitle/NewsTitle.scss",
              "lines": 29
            },
            {
              "file": "app/components/NewsTitle/tests/index.test.js",
              "lines": 11
            }
          ]
        }
      },
      {
        "name": "Offline",
        "label": "Offline",
        "dir": "app/components/Offline",
        "type": "功能目录",
        "file": "app/components/Offline/index.js",
        "lines": 55,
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
            "enzyme",
            "react-intl"
          ],
          "elements": [
            "SubHeader",
            "Offline"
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
              "file": "app/components/Offline/index.js",
              "lines": 55
            },
            {
              "file": "app/components/Offline/offline.scss",
              "lines": 19
            },
            {
              "file": "app/components/Offline/messages.js",
              "lines": 11
            },
            {
              "file": "app/components/Offline/tests/index.test.js",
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
        "lines": 54,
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
            "enzyme",
            "react-intl"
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
              "lines": 54
            },
            {
              "file": "app/components/OrderAddress/orderAddress.scss",
              "lines": 19
            },
            {
              "file": "app/components/OrderAddress/messages.js",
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
        "name": "OrderCancellation",
        "label": "订单管理",
        "dir": "app/components/OrderCancellation",
        "type": "功能目录",
        "file": "app/components/OrderCancellation/index.js",
        "lines": 139,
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
            "styled-components",
            "react-redux",
            "react-router-redux",
            "antd-mobile",
            "enzyme",
            "react-intl"
          ],
          "elements": [
            "OrderCancellation"
          ],
          "props": [
            "orderDetailtoPayorNot"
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
              "file": "app/components/OrderCancellation/index.js",
              "lines": 139
            },
            {
              "file": "app/components/OrderCancellation/messages.js",
              "lines": 32
            },
            {
              "file": "app/components/OrderCancellation/orderCancellation.scss",
              "lines": 15
            },
            {
              "file": "app/components/OrderCancellation/tests/index.test.js",
              "lines": 11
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
        "lines": 44,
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
            "enzyme",
            "react-intl"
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
              "lines": 44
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
              "file": "app/components/OrderCoupon/messages.js",
              "lines": 10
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
        "name": "OrderDetails",
        "label": "详情页",
        "dir": "app/components/OrderDetails",
        "type": "功能目录",
        "file": "app/components/OrderDetails/index.js",
        "lines": 602,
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
            "react-redux",
            "reselect",
            "components",
            "react-router-redux",
            "antd-mobile",
            "styled-components",
            "enzyme",
            "react-intl",
            "qrcode.react"
          ],
          "elements": [
            "OrderDetails"
          ],
          "props": [
            "orderDetailtoComponent",
            "getDelivery",
            "resetValue"
          ],
          "state": [
            "logisticsInformation"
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
              "file": "app/components/OrderDetails/index.js",
              "lines": 602
            },
            {
              "file": "app/components/OrderDetails/orderDetails.css",
              "lines": 251
            },
            {
              "file": "app/components/OrderDetails/messages.js",
              "lines": 141
            },
            {
              "file": "app/components/OrderDetails/orderDetails.scss",
              "lines": 52
            },
            {
              "file": "app/components/OrderDetails/tests/index.test.js",
              "lines": 11
            }
          ]
        }
      },
      {
        "name": "OrderItem",
        "label": "订单管理",
        "dir": "app/components/OrderItem",
        "type": "功能目录",
        "file": "app/components/OrderItem/index.js",
        "lines": 293,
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
            "config",
            "react-redux",
            "reselect",
            "react-router-redux",
            "antd-mobile",
            "styled-components",
            "enzyme",
            "react-intl"
          ],
          "elements": [
            "OrderItem"
          ],
          "props": [
            "setDetail",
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
              "file": "app/components/OrderItem/index.js",
              "lines": 293
            },
            {
              "file": "app/components/OrderItem/orderitem.css",
              "lines": 120
            },
            {
              "file": "app/components/OrderItem/messages.js",
              "lines": 114
            },
            {
              "file": "app/components/OrderItem/index.scss",
              "lines": 83
            },
            {
              "file": "app/components/OrderItem/tests/index.test.js",
              "lines": 11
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
            "react-intl",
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
              "lines": 52
            },
            {
              "file": "app/components/OrderMessage/messages.js",
              "lines": 14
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
        "lines": 49,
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
            "enzyme",
            "react-intl"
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
              "lines": 49
            },
            {
              "file": "app/components/OrderSubtotal/messages.js",
              "lines": 19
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
        "lines": 47,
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
            "enzyme",
            "react-intl"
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
              "lines": 47
            },
            {
              "file": "app/components/OrderVirtualSendType/messages.js",
              "lines": 15
            },
            {
              "file": "app/components/OrderVirtualSendType/tests/index.test.js",
              "lines": 11
            }
          ]
        }
      },
      {
        "name": "OtdOrderDetail",
        "label": "详情页",
        "dir": "app/components/OtdOrderDetail",
        "type": "功能目录",
        "file": "app/components/OtdOrderDetail/index.js",
        "lines": 149,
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
            "styled-components",
            "enzyme",
            "react-intl"
          ],
          "elements": [
            "OtdOrderDetail"
          ],
          "props": [
            "otdOrder",
            "statusList"
          ],
          "state": [
            "otdstatus"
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
              "file": "app/components/OtdOrderDetail/index.js",
              "lines": 149
            },
            {
              "file": "app/components/OtdOrderDetail/otdOrderDetail.scss",
              "lines": 94
            },
            {
              "file": "app/components/OtdOrderDetail/messages.js",
              "lines": 50
            },
            {
              "file": "app/components/OtdOrderDetail/tests/index.test.js",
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
              "lines": 34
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
        "lines": 125,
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
            "styled-components",
            "enzyme",
            "react-intl"
          ],
          "elements": [
            "Pay"
          ],
          "props": [
            "payType",
            "choosePay"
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
              "lines": 125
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
              "file": "app/components/Pay/messages.js",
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
        "name": "PaymentCompleted",
        "label": "PaymentCompleted",
        "dir": "app/components/PaymentCompleted",
        "type": "功能目录",
        "file": "app/components/PaymentCompleted/index.js",
        "lines": 272,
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
            "styled-components",
            "react-router-redux",
            "react-redux",
            "antd-mobile",
            "enzyme",
            "react-intl"
          ],
          "elements": [
            "PaymentCompleted"
          ],
          "props": [
            "setRefundDetail",
            "pushUrl",
            "orderDetailtoPayorNot"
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
              "file": "app/components/PaymentCompleted/index.js",
              "lines": 272
            },
            {
              "file": "app/components/PaymentCompleted/messages.js",
              "lines": 62
            },
            {
              "file": "app/components/PaymentCompleted/paymentCompleted.scss",
              "lines": 14
            },
            {
              "file": "app/components/PaymentCompleted/tests/index.test.js",
              "lines": 11
            }
          ]
        }
      },
      {
        "name": "PaymentPending",
        "label": "PaymentPending",
        "dir": "app/components/PaymentPending",
        "type": "功能目录",
        "file": "app/components/PaymentPending/index.js",
        "lines": 170,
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
            "styled-components",
            "react-redux",
            "react-router-redux",
            "components",
            "antd-mobile",
            "enzyme",
            "react-intl"
          ],
          "elements": [
            "CancelReasonPicker",
            "PaymentPending"
          ],
          "props": [
            "orderDetailtoPayorNot"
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
              "file": "app/components/PaymentPending/index.js",
              "lines": 170
            },
            {
              "file": "app/components/PaymentPending/messages.js",
              "lines": 42
            },
            {
              "file": "app/components/PaymentPending/paymentPending.scss",
              "lines": 14
            },
            {
              "file": "app/components/PaymentPending/tests/index.test.js",
              "lines": 11
            }
          ]
        }
      },
      {
        "name": "ProductDetailSwiper",
        "label": "详情页",
        "dir": "app/components/ProductDetailSwiper",
        "type": "功能目录",
        "file": "app/components/ProductDetailSwiper/index.js",
        "lines": 46,
        "fileCount": 2,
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
            "react-id-swiper",
            "styled-components",
            "enzyme",
            "config"
          ],
          "elements": [
            "Swiper",
            "ProductDetailSwiper"
          ],
          "props": [
            "getSwiperParams",
            "prodPics"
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
              "file": "app/components/ProductDetailSwiper/index.js",
              "lines": 46
            },
            {
              "file": "app/components/ProductDetailSwiper/productDetailSwiper.css",
              "lines": 21
            },
            {
              "file": "app/components/ProductDetailSwiper/tests/index.test.js",
              "lines": 11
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
        "lines": 194,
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
              "lines": 194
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
              "lines": 34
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
        "name": "QqFrom",
        "label": "QqFrom",
        "dir": "app/components/QqFrom",
        "type": "功能目录",
        "file": "app/components/QqFrom/index.js",
        "lines": 289,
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
            "react-redux",
            "config",
            "styled-components",
            "antd-mobile",
            "reselect",
            "react-router-redux",
            "enzyme",
            "react-intl"
          ],
          "elements": [
            "QqFrom"
          ],
          "props": [],
          "state": [
            "codeText",
            "flag",
            "imgSrc",
            "imgSrc1",
            "num",
            "tel",
            "revienum",
            "stepOl1",
            "btnhide",
            "btncolor",
            "btn2color",
            "labtelhide",
            "getcodehide",
            "qqfromhide",
            "fromhide",
            "wraphide",
            "imgSrc3",
            "rphp",
            "imgSrc4",
            "double",
            "prohibit",
            "message"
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
              "file": "app/components/QqFrom/index.js",
              "lines": 289
            },
            {
              "file": "app/components/QqFrom/index.scss",
              "lines": 208
            },
            {
              "file": "app/components/QqFrom/messages.js",
              "lines": 75
            },
            {
              "file": "app/components/QqFrom/tests/index.test.js",
              "lines": 11
            }
          ]
        }
      },
      {
        "name": "Qqheader",
        "label": "Qqheader",
        "dir": "app/components/Qqheader",
        "type": "功能目录",
        "file": "app/components/Qqheader/index.js",
        "lines": 41,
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
            "react-redux",
            "react-router-redux",
            "enzyme"
          ],
          "elements": [
            "Qqheader"
          ],
          "props": [
            "pushUrlAction",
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
              "file": "app/components/Qqheader/index.js",
              "lines": 41
            },
            {
              "file": "app/components/Qqheader/subHeader.scss",
              "lines": 14
            },
            {
              "file": "app/components/Qqheader/tests/index.test.js",
              "lines": 11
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
              "lines": 57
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
        "lines": 31,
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
              "lines": 31
            },
            {
              "file": "app/components/ShopList/tests/index.test.js",
              "lines": 11
            }
          ]
        }
      },
      {
        "name": "StepProgressBar",
        "label": "StepProgressBar",
        "dir": "app/components/StepProgressBar",
        "type": "功能目录",
        "file": "app/components/StepProgressBar/index.js",
        "lines": 64,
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
            "FormattedMessage",
            "StepProgressBar"
          ],
          "props": [
            "params",
            "currentStep",
            "steps"
          ],
          "state": [
            "currentStep"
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
              "file": "app/components/StepProgressBar/index.js",
              "lines": 64
            },
            {
              "file": "app/components/StepProgressBar/stepProgressBar.scss",
              "lines": 51
            },
            {
              "file": "app/components/StepProgressBar/messages.js",
              "lines": 14
            },
            {
              "file": "app/components/StepProgressBar/tests/index.test.js",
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
        "lines": 46,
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
            "react-redux",
            "react-router-redux",
            "enzyme"
          ],
          "elements": [
            "SubHeader"
          ],
          "props": [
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
              "lines": 46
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
        "name": "Sys",
        "label": "Sys",
        "dir": "app/components/Sys",
        "type": "功能目录",
        "file": "app/components/Sys/index.js",
        "lines": 214,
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
            "antd-mobile",
            "config",
            "enzyme",
            "react-intl"
          ],
          "elements": [
            "Sys"
          ],
          "props": [
            "changeRoute"
          ],
          "state": [
            "arr",
            "list",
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
              "file": "app/components/Sys/index.js",
              "lines": 214
            },
            {
              "file": "app/components/Sys/style.scss",
              "lines": 139
            },
            {
              "file": "app/components/Sys/style.css",
              "lines": 79
            },
            {
              "file": "app/components/Sys/messages.js",
              "lines": 42
            },
            {
              "file": "app/components/Sys/tests/index.test.js",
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
        "lines": 75,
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
              "lines": 75
            },
            {
              "file": "app/components/Tab/tab.css",
              "lines": 33
            },
            {
              "file": "app/components/Tab/tab.scss",
              "lines": 24
            },
            {
              "file": "app/components/Tab/tests/index.test.js",
              "lines": 11
            }
          ]
        }
      },
      {
        "name": "TabsMenu",
        "label": "菜单导航",
        "dir": "app/components/TabsMenu",
        "type": "功能目录",
        "file": "app/components/TabsMenu/index.js",
        "lines": 206,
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
            "react-redux",
            "reselect",
            "antd-mobile",
            "components",
            "styled-components",
            "enzyme",
            "react-intl",
            "qrcode.react"
          ],
          "elements": [
            "TabsMenu"
          ],
          "props": [
            "MyOrderList"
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
              "file": "app/components/TabsMenu/index.js",
              "lines": 206
            },
            {
              "file": "app/components/TabsMenu/tabsMenu.css",
              "lines": 46
            },
            {
              "file": "app/components/TabsMenu/messages.js",
              "lines": 30
            },
            {
              "file": "app/components/TabsMenu/tests/index.test.js",
              "lines": 11
            }
          ]
        }
      },
      {
        "name": "Threeheader",
        "label": "Threeheader",
        "dir": "app/components/Threeheader",
        "type": "功能目录",
        "file": "app/components/Threeheader/index.js",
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
            "react-redux",
            "react-router-redux",
            "styled-components",
            "enzyme"
          ],
          "elements": [
            "Threeheader"
          ],
          "props": [
            "pushUrlAction",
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
              "file": "app/components/Threeheader/index.js",
              "lines": 45
            },
            {
              "file": "app/components/Threeheader/style.scss",
              "lines": 19
            },
            {
              "file": "app/components/Threeheader/tests/index.test.js",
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
        "lines": 37,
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
              "lines": 37
            },
            {
              "file": "app/components/Toggle/tests/index.test.js",
              "lines": 29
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
            "react-intl"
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
              "lines": 23
            }
          ]
        }
      },
      {
        "name": "TradeSuccess",
        "label": "TradeSuccess",
        "dir": "app/components/TradeSuccess",
        "type": "功能目录",
        "file": "app/components/TradeSuccess/index.js",
        "lines": 267,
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
            "antd-mobile",
            "react-intl",
            "styled-components",
            "enzyme"
          ],
          "elements": [
            "TradeSuccess"
          ],
          "props": [
            "setRefundDetail"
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
              "file": "app/components/TradeSuccess/index.js",
              "lines": 267
            },
            {
              "file": "app/components/TradeSuccess/messages.js",
              "lines": 59
            },
            {
              "file": "app/components/TradeSuccess/tradeSuccess.scss",
              "lines": 14
            },
            {
              "file": "app/components/TradeSuccess/tests/index.test.js",
              "lines": 11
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
        "CityLists"
      ],
      "imports": [
        "react",
        "styled-components",
        "enzyme",
        "antd-mobile",
        "config",
        "react-intl",
        "react-redux",
        "containers",
        "react-router-redux",
        "reselect",
        "components",
        "react-dom",
        "array-tree-filter",
        "antd-mobile-demo-data",
        "react-router",
        "react-id-swiper",
        "material-ui",
        "iscroll",
        "qrcode.react",
        "react-helmet"
      ],
      "elements": [
        "ApplyExpress",
        "ApplyStepBlue",
        "ApplySteps",
        "Box",
        "CancelReasonPicker",
        "CarFooter",
        "CardItem",
        "CardList",
        "ChangeCities",
        "Confirm",
        "Copyright",
        "CouponLists",
        "CustomizationList",
        "DealerIntList",
        "MyScroll",
        "DistributorList",
        "DistributorLoading",
        "DistributorTop",
        "EmptyPage",
        "EvaluateStar",
        "Footer",
        "GetLngLat",
        "Goback",
        "Search",
        "Header1",
        "Swiper",
        "HomePageSwiper",
        "ImageContentDiv",
        "InputSms",
        "Wrapper",
        "Circle",
        "LoadingIndicator"
      ],
      "props": [
        "num",
        "name",
        "changeRoute",
        "orderdetail",
        "checkdata",
        "type",
        "couponList",
        "listArr",
        "postcollection",
        "DataDealerInt",
        "delshopcollection",
        "changeRouter",
        "getMoreData",
        "distList",
        "pageSize",
        "onClick",
        "childre",
        "extra",
        "pickerValue",
        "title",
        "swiperList",
        "rotate",
        "delay",
        "loadTop"
      ],
      "state": [
        "arr",
        "list",
        "flag",
        "cardimg",
        "checkimg",
        "chekimg2",
        "edit",
        "editText",
        "data",
        "allSelect",
        "params",
        "customizationList",
        "carnamelist",
        "carlisttenMessage",
        "checkedLength",
        "checkedArr",
        "listArr",
        "selectAllFlag",
        "keys",
        "idx",
        "valueForScroll",
        "headerFixed",
        "scrollTop",
        "scroll"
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
        "file": "app/components/ApplyExpress/index.js",
        "lines": 25
      },
      {
        "file": "app/components/ApplyExpress/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/components/ApplyStepBlue/index.js",
        "lines": 36
      },
      {
        "file": "app/components/ApplyStepBlue/applyblue.css",
        "lines": 35
      },
      {
        "file": "app/components/ApplyStepBlue/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/components/ApplySteps/index.js",
        "lines": 35
      },
      {
        "file": "app/components/ApplySteps/step.css",
        "lines": 35
      },
      {
        "file": "app/components/ApplySteps/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/components/Box/index.js",
        "lines": 215
      },
      {
        "file": "app/components/Box/style.scss",
        "lines": 156
      },
      {
        "file": "app/components/Box/messages.js",
        "lines": 42
      },
      {
        "file": "app/components/Box/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/components/CancelReasonPicker/index.js",
        "lines": 93
      },
      {
        "file": "app/components/CancelReasonPicker/messages.js",
        "lines": 36
      },
      {
        "file": "app/components/CancelReasonPicker/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/components/CarFooter/index.js",
        "lines": 121
      },
      {
        "file": "app/components/CarFooter/messages.js",
        "lines": 22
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
        "lines": 22
      },
      {
        "file": "app/components/CardItem/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/components/CardList/index.js",
        "lines": 245
      },
      {
        "file": "app/components/CardList/messages.js",
        "lines": 30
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
        "file": "app/components/ChangeCities/index.js",
        "lines": 25
      },
      {
        "file": "app/components/ChangeCities/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/components/Confirm/index.js",
        "lines": 36
      },
      {
        "file": "app/components/Confirm/messages.js",
        "lines": 14
      },
      {
        "file": "app/components/Confirm/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/components/Copyright/index.js",
        "lines": 58
      },
      {
        "file": "app/components/Copyright/messages.js",
        "lines": 30
      },
      {
        "file": "app/components/Copyright/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/components/CouponLists/index.js",
        "lines": 133
      },
      {
        "file": "app/components/CouponLists/style.scss",
        "lines": 72
      },
      {
        "file": "app/components/CouponLists/messages.js",
        "lines": 38
      },
      {
        "file": "app/components/CouponLists/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/components/CustomizationList/index.js",
        "lines": 350
      },
      {
        "file": "app/components/CustomizationList/customizationList.scss",
        "lines": 70
      },
      {
        "file": "app/components/CustomizationList/messages.js",
        "lines": 26
      },
      {
        "file": "app/components/CustomizationList/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/components/DealerIntList/index.js",
        "lines": 128
      },
      {
        "file": "app/components/DealerIntList/messages.js",
        "lines": 39
      },
      {
        "file": "app/components/DealerIntList/dealerIntList.scss",
        "lines": 28
      },
      {
        "file": "app/components/DealerIntList/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/components/DistributorList/index.js",
        "lines": 95
      },
      {
        "file": "app/components/DistributorList/messages.js",
        "lines": 50
      },
      {
        "file": "app/components/DistributorList/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/components/DistributorLoading/loading.scss",
        "lines": 103
      },
      {
        "file": "app/components/DistributorLoading/index.js",
        "lines": 39
      },
      {
        "file": "app/components/DistributorLoading/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/components/DistributorTop/index.js",
        "lines": 173
      },
      {
        "file": "app/components/DistributorTop/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/components/EmptyPage/index.js",
        "lines": 29
      },
      {
        "file": "app/components/EmptyPage/EmptyPage.scss",
        "lines": 15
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
        "file": "app/components/EvaluateStar/messages.js",
        "lines": 14
      },
      {
        "file": "app/components/Footer/index.js",
        "lines": 100
      },
      {
        "file": "app/components/GetLngLat/index.js",
        "lines": 55
      },
      {
        "file": "app/components/Goback/index.js",
        "lines": 44
      },
      {
        "file": "app/components/H1/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/components/Header/index.js",
        "lines": 78
      },
      {
        "file": "app/components/Header1/index.js",
        "lines": 79
      },
      {
        "file": "app/components/HomePageSwiper/index.js",
        "lines": 75
      },
      {
        "file": "app/components/Hr/index.js",
        "lines": 28
      },
      {
        "file": "app/components/Input/index.js",
        "lines": 96
      },
      {
        "file": "app/components/InputSms/index.js",
        "lines": 70
      },
      {
        "file": "app/components/LoadingIndicator/Circle.js",
        "lines": 53
      },
      {
        "file": "app/components/LogButton/index.js",
        "lines": 22
      },
      {
        "file": "app/components/Logistical/index.js",
        "lines": 266
      },
      {
        "file": "app/components/Menu/Footer/index.js",
        "lines": 126
      },
      {
        "file": "app/components/MyScroll/index.js",
        "lines": 160
      },
      {
        "file": "app/components/NewsTitle/index.js",
        "lines": 62
      },
      {
        "file": "app/components/Offline/index.js",
        "lines": 55
      },
      {
        "file": "app/components/OrderAddress/index.js",
        "lines": 54
      },
      {
        "file": "app/components/OrderCancellation/index.js",
        "lines": 139
      },
      {
        "file": "app/components/OrderCoupon/index.js",
        "lines": 44
      },
      {
        "file": "app/components/OrderDetails/index.js",
        "lines": 602
      },
      {
        "file": "app/components/OrderItem/index.js",
        "lines": 293
      },
      {
        "file": "app/components/OrderMessage/index.js",
        "lines": 52
      },
      {
        "file": "app/components/OrderSubtotal/index.js",
        "lines": 49
      },
      {
        "file": "app/components/OrderVirtualSendType/index.js",
        "lines": 47
      },
      {
        "file": "app/components/OtdOrderDetail/index.js",
        "lines": 149
      },
      {
        "file": "app/components/PageTitle/index.js",
        "lines": 34
      },
      {
        "file": "app/components/Pay/index.js",
        "lines": 125
      },
      {
        "file": "app/components/PaymentCompleted/index.js",
        "lines": 272
      },
      {
        "file": "app/components/PaymentPending/index.js",
        "lines": 170
      },
      {
        "file": "app/components/ProductDetailSwiper/index.js",
        "lines": 46
      },
      {
        "file": "app/components/ProductListSearch/index.js",
        "lines": 194
      },
      {
        "file": "app/components/QqFrom/index.js",
        "lines": 289
      },
      {
        "file": "app/components/Qqheader/index.js",
        "lines": 41
      },
      {
        "file": "app/components/ShopItem/index.js",
        "lines": 57
      },
      {
        "file": "app/components/ShopList/index.js",
        "lines": 31
      },
      {
        "file": "app/components/StepProgressBar/index.js",
        "lines": 64
      },
      {
        "file": "app/components/SubHeader/index.js",
        "lines": 46
      },
      {
        "file": "app/components/Sys/index.js",
        "lines": 214
      },
      {
        "file": "app/components/Tab/index.js",
        "lines": 75
      },
      {
        "file": "app/components/TabsMenu/index.js",
        "lines": 206
      },
      {
        "file": "app/components/Threeheader/index.js",
        "lines": 45
      },
      {
        "file": "app/components/Toggle/index.js",
        "lines": 37
      },
      {
        "file": "app/components/ToggleOption/tests/index.test.js",
        "lines": 33
      },
      {
        "file": "app/components/TradeSuccess/index.js",
        "lines": 267
      },
      {
        "file": "app/components/citylist/chengshi.css",
        "lines": 114
      }
    ],
    "confidence": 0
  },
  {
    "key": "e-commerce-wap::app/containers/FinanceDetails",
    "label": "FinanceDetails",
    "name": "app/containers/FinanceDetails",
    "page": {
      "path": "/financedetail",
      "rawPath": "/financedetail",
      "name": "FinanceDetails",
      "kind": "detail",
      "dir": "app/containers/FinanceDetails",
      "from": "route",
      "content": {
        "labels": [
          "金融留资"
        ],
        "stateKeys": [
          "userMsgFin",
          "userMsgFin.res",
          "res",
          "newCar",
          "car",
          "name",
          "findetail",
          "findetailName",
          "findetailMsg",
          "findetailmethod",
          "carmsg",
          "findetailCashName",
          "findetailCash",
          "findetailRemarks",
          "findetailRemarksDetail"
        ],
        "actions": [
          "DEFAULT_ACTION",
          "POST_USER_FIN_ACTION",
          "LOAD_POST_FIN_ERROR_ACTION"
        ],
        "enums": [],
        "actionFns": [
          "defaultAction",
          "pushPostUserfinanceAction",
          "loadPostfinanceErrorAction"
        ],
        "components": [
          {
            "name": "PageTitle",
            "from": "../../components/PageTitle"
          },
          {
            "name": "SubHeader",
            "from": "../../components/SubHeader"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "FinanceDetails",
        "label": "详情页",
        "dir": "app/containers/FinanceDetails",
        "type": "功能目录",
        "file": "app/containers/FinanceDetails/index.js",
        "lines": 121,
        "fileCount": 7,
        "empty": "",
        "pattern": "detail",
        "patternLabel": "详情页",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "FinanceDetails",
            "DEFAULT_ACTION",
            "POST_USER_FIN_ACTION",
            "LOAD_POST_FIN_ERROR_ACTION",
            "defaultSaga",
            "PostUserFinSaga",
            "fetchPostFinUser",
            "postFinUser",
            "defaultAction",
            "pushPostUserfinanceAction",
            "loadPostfinanceErrorAction",
            "default",
            "selectFinanceDetailsDomain",
            "makeSelectPostfinanceUserMsgResult"
          ],
          "imports": [
            "react",
            "react-redux",
            "reselect",
            "components",
            "react-intl",
            "enzyme",
            "redux-saga",
            "antd-mobile",
            "react-router-redux",
            "immutable"
          ],
          "elements": [
            "FinanceDetails"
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
              "file": "app/containers/FinanceDetails/index.js",
              "lines": 121
            },
            {
              "file": "app/containers/FinanceDetails/sagas.js",
              "lines": 76
            },
            {
              "file": "app/containers/FinanceDetails/reducer.js",
              "lines": 31
            },
            {
              "file": "app/containers/FinanceDetails/selectors.js",
              "lines": 29
            },
            {
              "file": "app/containers/FinanceDetails/actions.js",
              "lines": 28
            },
            {
              "file": "app/containers/FinanceDetails/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/FinanceDetails/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/FinanceDetails/messages.js",
              "lines": 11
            },
            {
              "file": "app/containers/FinanceDetails/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/FinanceDetails/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/FinanceDetails/tests/reducer.test.js",
              "lines": 10
            },
            {
              "file": "app/containers/FinanceDetails/constants.js",
              "lines": 9
            }
          ]
        }
      },
      {
        "name": "FinanceDetail",
        "label": "详情页",
        "dir": "app/components/FinanceDetail",
        "type": "功能目录",
        "file": "app/components/FinanceDetail/index.js",
        "lines": 530,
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
            "styled-components",
            "react-router-redux",
            "react-redux",
            "antd-mobile",
            "reselect",
            "components",
            "enzyme",
            "react-intl"
          ],
          "elements": [
            "FinanceDetail"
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
              "file": "app/components/FinanceDetail/index.js",
              "lines": 530
            },
            {
              "file": "app/components/FinanceDetail/messages.js",
              "lines": 247
            },
            {
              "file": "app/components/FinanceDetail/financedetail.scss",
              "lines": 59
            },
            {
              "file": "app/components/FinanceDetail/financedetail.css",
              "lines": 22
            },
            {
              "file": "app/components/FinanceDetail/tests/index.test.js",
              "lines": 11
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
        "FinanceDetails",
        "DEFAULT_ACTION",
        "POST_USER_FIN_ACTION",
        "LOAD_POST_FIN_ERROR_ACTION",
        "defaultSaga",
        "PostUserFinSaga",
        "fetchPostFinUser",
        "postFinUser",
        "defaultAction",
        "pushPostUserfinanceAction",
        "loadPostfinanceErrorAction",
        "default",
        "selectFinanceDetailsDomain",
        "makeSelectPostfinanceUserMsgResult"
      ],
      "imports": [
        "react",
        "react-redux",
        "reselect",
        "components",
        "react-intl",
        "enzyme",
        "redux-saga",
        "antd-mobile",
        "react-router-redux",
        "immutable",
        "styled-components"
      ],
      "elements": [
        "FinanceDetails",
        "FinanceDetail"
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
      "assets": []
    },
    "files": [
      {
        "file": "app/containers/FinanceDetails/index.js",
        "lines": 121
      },
      {
        "file": "app/containers/FinanceDetails/sagas.js",
        "lines": 76
      },
      {
        "file": "app/containers/FinanceDetails/reducer.js",
        "lines": 31
      },
      {
        "file": "app/containers/FinanceDetails/selectors.js",
        "lines": 29
      },
      {
        "file": "app/containers/FinanceDetails/actions.js",
        "lines": 28
      },
      {
        "file": "app/containers/FinanceDetails/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/FinanceDetails/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/FinanceDetails/messages.js",
        "lines": 11
      },
      {
        "file": "app/containers/FinanceDetails/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/FinanceDetails/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/FinanceDetails/tests/reducer.test.js",
        "lines": 10
      },
      {
        "file": "app/containers/FinanceDetails/constants.js",
        "lines": 9
      },
      {
        "file": "app/components/FinanceDetail/index.js",
        "lines": 530
      },
      {
        "file": "app/components/FinanceDetail/messages.js",
        "lines": 247
      },
      {
        "file": "app/components/FinanceDetail/financedetail.scss",
        "lines": 59
      },
      {
        "file": "app/components/FinanceDetail/financedetail.css",
        "lines": 22
      },
      {
        "file": "app/components/FinanceDetail/tests/index.test.js",
        "lines": 11
      }
    ],
    "confidence": 0
  },
  {
    "key": "e-commerce-wap::app/containers/Finances",
    "label": "Finances",
    "name": "app/containers/Finances",
    "page": {
      "path": "/finance",
      "rawPath": "/finance",
      "name": "Finances",
      "kind": "other",
      "dir": "app/containers/Finances",
      "from": "route",
      "content": {
        "labels": [
          "金融"
        ],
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
            "name": "PageTitle",
            "from": "../../components/PageTitle"
          },
          {
            "name": "SubHeader",
            "from": "../../components/SubHeader"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "Finances",
        "label": "Finances",
        "dir": "app/containers/Finances",
        "type": "功能目录",
        "file": "app/containers/Finances/index.js",
        "lines": 68,
        "fileCount": 7,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Finances",
            "DEFAULT_ACTION",
            "defaultAction",
            "default",
            "selectFinancesDomain"
          ],
          "imports": [
            "react",
            "react-redux",
            "reselect",
            "components",
            "enzyme",
            "immutable"
          ],
          "elements": [
            "PageTitle",
            "SubHeader",
            "Finance",
            "Finances"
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
              "file": "app/containers/Finances/index.js",
              "lines": 68
            },
            {
              "file": "app/containers/Finances/selectors.js",
              "lines": 26
            },
            {
              "file": "app/containers/Finances/reducer.js",
              "lines": 24
            },
            {
              "file": "app/containers/Finances/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/Finances/actions.js",
              "lines": 16
            },
            {
              "file": "app/containers/Finances/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/Finances/sagas.js",
              "lines": 12
            },
            {
              "file": "app/containers/Finances/messages.js",
              "lines": 11
            },
            {
              "file": "app/containers/Finances/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Finances/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Finances/tests/reducer.test.js",
              "lines": 10
            },
            {
              "file": "app/containers/Finances/constants.js",
              "lines": 8
            }
          ]
        }
      },
      {
        "name": "Finance",
        "label": "Finance",
        "dir": "app/components/Finance",
        "type": "功能目录",
        "file": "app/components/Finance/index.js",
        "lines": 121,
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
            "react-scroll",
            "styled-components",
            "enzyme",
            "react-intl"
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
              "file": "app/components/Finance/index.js",
              "lines": 121
            },
            {
              "file": "app/components/Finance/messages.js",
              "lines": 68
            },
            {
              "file": "app/components/Finance/finance.scss",
              "lines": 48
            },
            {
              "file": "app/components/Finance/finance.css",
              "lines": 14
            },
            {
              "file": "app/components/Finance/tests/index.test.js",
              "lines": 11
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
        "Finances",
        "DEFAULT_ACTION",
        "defaultAction",
        "default",
        "selectFinancesDomain"
      ],
      "imports": [
        "react",
        "react-redux",
        "reselect",
        "components",
        "enzyme",
        "immutable",
        "react-router-redux",
        "react-scroll",
        "styled-components",
        "react-intl"
      ],
      "elements": [
        "PageTitle",
        "SubHeader",
        "Finance",
        "Finances"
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
        "file": "app/containers/Finances/index.js",
        "lines": 68
      },
      {
        "file": "app/containers/Finances/selectors.js",
        "lines": 26
      },
      {
        "file": "app/containers/Finances/reducer.js",
        "lines": 24
      },
      {
        "file": "app/containers/Finances/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/Finances/actions.js",
        "lines": 16
      },
      {
        "file": "app/containers/Finances/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/Finances/sagas.js",
        "lines": 12
      },
      {
        "file": "app/containers/Finances/messages.js",
        "lines": 11
      },
      {
        "file": "app/containers/Finances/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Finances/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Finances/tests/reducer.test.js",
        "lines": 10
      },
      {
        "file": "app/containers/Finances/constants.js",
        "lines": 8
      },
      {
        "file": "app/components/Finance/index.js",
        "lines": 121
      },
      {
        "file": "app/components/Finance/messages.js",
        "lines": 68
      },
      {
        "file": "app/components/Finance/finance.scss",
        "lines": 48
      },
      {
        "file": "app/components/Finance/finance.css",
        "lines": 14
      },
      {
        "file": "app/components/Finance/tests/index.test.js",
        "lines": 11
      }
    ],
    "confidence": 0
  },
  {
    "key": "e-commerce-wap::app/containers/HomePage",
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
            "react-redux",
            "react-router-redux",
            "reselect",
            "components",
            "antd-mobile",
            "react-intl",
            "enzyme",
            "redux-saga",
            "immutable"
          ],
          "elements": [
            "HomePage",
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
              "file": "app/containers/HomePage/index.js",
              "lines": 555
            },
            {
              "file": "app/containers/HomePage/homePage.scss",
              "lines": 190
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
            },
            {
              "file": "app/containers/HomePage/tests/index.test.js",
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
        "react-redux",
        "react-router-redux",
        "reselect",
        "components",
        "antd-mobile",
        "react-intl",
        "enzyme",
        "redux-saga",
        "immutable"
      ],
      "elements": [
        "HomePage",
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
      "assets": []
    },
    "files": [
      {
        "file": "app/containers/HomePage/index.js",
        "lines": 555
      },
      {
        "file": "app/containers/HomePage/homePage.scss",
        "lines": 190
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
      },
      {
        "file": "app/containers/HomePage/tests/index.test.js",
        "lines": 18
      }
    ],
    "confidence": 0
  },
  {
    "key": "e-commerce-wap::app/containers/Inquiry",
    "label": "Inquiry",
    "name": "app/containers/Inquiry",
    "page": {
      "path": "/inquiry",
      "rawPath": "/inquiry",
      "name": "Inquiry",
      "kind": "form",
      "dir": "app/containers/Inquiry",
      "from": "route",
      "content": {
        "labels": [
          "询价留资",
          "姓名",
          "手机",
          "经销商",
          "提交",
          "名字不能为空",
          "手机号或密码不能为空",
          "手机号码不正确",
          "经销商地址不能为空",
          "请输入姓名",
          "请输入手机号码",
          "请选择经销商",
          "无法输入特殊符号"
        ],
        "stateKeys": [
          "flag",
          "inpuiryName",
          "inpuiryTel",
          "proName"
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
            "name": "SubHeader",
            "from": "../../components/SubHeader"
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
        "name": "Inquiry",
        "label": "Inquiry",
        "dir": "app/containers/Inquiry",
        "type": "功能目录",
        "file": "app/containers/Inquiry/index.js",
        "lines": 186,
        "fileCount": 7,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Inquiry",
            "DEFAULT_ACTION",
            "default",
            "selectInquiryDomain"
          ],
          "imports": [
            "react",
            "react-redux",
            "reselect",
            "react-router",
            "antd-mobile",
            "react-router-redux",
            "config",
            "enzyme",
            "react-intl",
            "immutable"
          ],
          "elements": [
            "Inquiry"
          ],
          "props": [],
          "state": [
            "flag",
            "inpuiryName",
            "inpuiryTel",
            "proName"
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
              "file": "app/containers/Inquiry/index.js",
              "lines": 186
            },
            {
              "file": "app/containers/Inquiry/inquiry.css",
              "lines": 179
            },
            {
              "file": "app/containers/Inquiry/inquiry.scss",
              "lines": 92
            },
            {
              "file": "app/containers/Inquiry/messages.js",
              "lines": 59
            },
            {
              "file": "app/containers/Inquiry/selectors.js",
              "lines": 26
            },
            {
              "file": "app/containers/Inquiry/reducer.js",
              "lines": 24
            },
            {
              "file": "app/containers/Inquiry/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/Inquiry/actions.js",
              "lines": 16
            },
            {
              "file": "app/containers/Inquiry/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/Inquiry/sagas.js",
              "lines": 12
            },
            {
              "file": "app/containers/Inquiry/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Inquiry/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Inquiry/tests/reducer.test.js",
              "lines": 10
            },
            {
              "file": "app/containers/Inquiry/constants.js",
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
        "Inquiry",
        "DEFAULT_ACTION",
        "default",
        "selectInquiryDomain"
      ],
      "imports": [
        "react",
        "react-redux",
        "reselect",
        "react-router",
        "antd-mobile",
        "react-router-redux",
        "config",
        "enzyme",
        "react-intl",
        "immutable"
      ],
      "elements": [
        "Inquiry"
      ],
      "props": [],
      "state": [
        "flag",
        "inpuiryName",
        "inpuiryTel",
        "proName"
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
        "file": "app/containers/Inquiry/index.js",
        "lines": 186
      },
      {
        "file": "app/containers/Inquiry/inquiry.css",
        "lines": 179
      },
      {
        "file": "app/containers/Inquiry/inquiry.scss",
        "lines": 92
      },
      {
        "file": "app/containers/Inquiry/messages.js",
        "lines": 59
      },
      {
        "file": "app/containers/Inquiry/selectors.js",
        "lines": 26
      },
      {
        "file": "app/containers/Inquiry/reducer.js",
        "lines": 24
      },
      {
        "file": "app/containers/Inquiry/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/Inquiry/actions.js",
        "lines": 16
      },
      {
        "file": "app/containers/Inquiry/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/Inquiry/sagas.js",
        "lines": 12
      },
      {
        "file": "app/containers/Inquiry/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Inquiry/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Inquiry/tests/reducer.test.js",
        "lines": 10
      },
      {
        "file": "app/containers/Inquiry/constants.js",
        "lines": 8
      }
    ],
    "confidence": 0
  },
  {
    "key": "e-commerce-wap::app/containers/Insurances",
    "label": "Insurances",
    "name": "app/containers/Insurances",
    "page": {
      "path": "/insurance",
      "rawPath": "/insurance",
      "name": "Insurances",
      "kind": "other",
      "dir": "app/containers/Insurances",
      "from": "route",
      "content": {
        "labels": [
          "保险方案-上汽大众商城",
          "保险"
        ],
        "stateKeys": [
          "userMsg",
          "userMsg.res",
          "res"
        ],
        "actions": [
          "DEFAULT_ACTION",
          "POST_USER_ACTION",
          "LOAD_POST_ERROR_ACTION"
        ],
        "enums": [],
        "actionFns": [
          "defaultAction",
          "pushPostUserAction",
          "loadPostErrorAction"
        ],
        "components": [
          {
            "name": "PageTitle",
            "from": "../../components/PageTitle"
          },
          {
            "name": "SubHeader",
            "from": "../../components/SubHeader"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "Insurances",
        "label": "Insurances",
        "dir": "app/containers/Insurances",
        "type": "功能目录",
        "file": "app/containers/Insurances/index.js",
        "lines": 63,
        "fileCount": 7,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Insurances",
            "DEFAULT_ACTION",
            "POST_USER_ACTION",
            "LOAD_POST_ERROR_ACTION",
            "defaultSaga",
            "PostUserSaga",
            "fetchPostUser",
            "postUser",
            "defaultAction",
            "pushPostUserAction",
            "loadPostErrorAction",
            "default",
            "selectInsurancesDomain",
            "makeSelectPostUserMsgResult"
          ],
          "imports": [
            "react",
            "react-redux",
            "reselect",
            "components",
            "enzyme",
            "redux-saga",
            "antd-mobile",
            "react-router-redux",
            "immutable"
          ],
          "elements": [
            "SubHeader",
            "PageTitle",
            "Insurance",
            "Insurances"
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
              "file": "app/containers/Insurances/sagas.js",
              "lines": 75
            },
            {
              "file": "app/containers/Insurances/index.js",
              "lines": 63
            },
            {
              "file": "app/containers/Insurances/reducer.js",
              "lines": 32
            },
            {
              "file": "app/containers/Insurances/selectors.js",
              "lines": 29
            },
            {
              "file": "app/containers/Insurances/actions.js",
              "lines": 28
            },
            {
              "file": "app/containers/Insurances/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/Insurances/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/Insurances/messages.js",
              "lines": 15
            },
            {
              "file": "app/containers/Insurances/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Insurances/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Insurances/constants.js",
              "lines": 10
            },
            {
              "file": "app/containers/Insurances/tests/reducer.test.js",
              "lines": 10
            }
          ]
        }
      },
      {
        "name": "Insurance",
        "label": "Insurance",
        "dir": "app/components/Insurance",
        "type": "功能目录",
        "file": "app/components/Insurance/index.js",
        "lines": 251,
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
            "antd-mobile",
            "react-router-redux",
            "react-redux",
            "reselect",
            "components",
            "styled-components",
            "enzyme",
            "react-intl"
          ],
          "elements": [
            "FormattedMessage",
            "Insurance"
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
              "file": "app/components/Insurance/index.js",
              "lines": 251
            },
            {
              "file": "app/components/Insurance/messages.js",
              "lines": 90
            },
            {
              "file": "app/components/Insurance/insurance.scss",
              "lines": 65
            },
            {
              "file": "app/components/Insurance/insurance.css",
              "lines": 24
            },
            {
              "file": "app/components/Insurance/tests/index.test.js",
              "lines": 11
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
        "Insurances",
        "DEFAULT_ACTION",
        "POST_USER_ACTION",
        "LOAD_POST_ERROR_ACTION",
        "defaultSaga",
        "PostUserSaga",
        "fetchPostUser",
        "postUser",
        "defaultAction",
        "pushPostUserAction",
        "loadPostErrorAction",
        "default",
        "selectInsurancesDomain",
        "makeSelectPostUserMsgResult"
      ],
      "imports": [
        "react",
        "react-redux",
        "reselect",
        "components",
        "enzyme",
        "redux-saga",
        "antd-mobile",
        "react-router-redux",
        "immutable",
        "styled-components",
        "react-intl"
      ],
      "elements": [
        "SubHeader",
        "PageTitle",
        "Insurance",
        "Insurances",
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
      "assets": []
    },
    "files": [
      {
        "file": "app/containers/Insurances/sagas.js",
        "lines": 75
      },
      {
        "file": "app/containers/Insurances/index.js",
        "lines": 63
      },
      {
        "file": "app/containers/Insurances/reducer.js",
        "lines": 32
      },
      {
        "file": "app/containers/Insurances/selectors.js",
        "lines": 29
      },
      {
        "file": "app/containers/Insurances/actions.js",
        "lines": 28
      },
      {
        "file": "app/containers/Insurances/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/Insurances/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/Insurances/messages.js",
        "lines": 15
      },
      {
        "file": "app/containers/Insurances/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Insurances/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Insurances/constants.js",
        "lines": 10
      },
      {
        "file": "app/containers/Insurances/tests/reducer.test.js",
        "lines": 10
      },
      {
        "file": "app/components/Insurance/index.js",
        "lines": 251
      },
      {
        "file": "app/components/Insurance/messages.js",
        "lines": 90
      },
      {
        "file": "app/components/Insurance/insurance.scss",
        "lines": 65
      },
      {
        "file": "app/components/Insurance/insurance.css",
        "lines": 24
      },
      {
        "file": "app/components/Insurance/tests/index.test.js",
        "lines": 11
      }
    ],
    "confidence": 0
  },
  {
    "key": "e-commerce-wap::app/containers/LocaleToggle",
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
        "file": "app/containers/LocaleToggle/index.js",
        "lines": 49,
        "fileCount": 3,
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
            "reselect",
            "components",
            "react-intl",
            "styled-components"
          ],
          "elements": [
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
              "file": "app/containers/LocaleToggle/index.js",
              "lines": 49
            },
            {
              "file": "app/containers/LocaleToggle/messages.js",
              "lines": 22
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
        "reselect",
        "components",
        "react-intl",
        "styled-components"
      ],
      "elements": [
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
        "file": "app/containers/LocaleToggle/index.js",
        "lines": 49
      },
      {
        "file": "app/containers/LocaleToggle/messages.js",
        "lines": 22
      },
      {
        "file": "app/containers/LocaleToggle/Wrapper.js",
        "lines": 8
      }
    ],
    "confidence": 0
  },
  {
    "key": "e-commerce-wap::app/containers/Privacy",
    "label": "Privacy",
    "name": "app/containers/Privacy",
    "page": {
      "path": "/privacy",
      "rawPath": "/privacy",
      "name": "Privacy",
      "kind": "detail",
      "dir": "app/containers/Privacy",
      "from": "route",
      "content": {
        "labels": [
          "上汽大众隐私条款",
          "关于上汽大众商城",
          "上汽大众汽车有限公司介绍",
          "上汽大众商城用户注册协议",
          "上汽大众商城服务条款"
        ],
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
            "name": "SubHeader",
            "from": "../../components/SubHeader"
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
        "name": "Privacy",
        "label": "Privacy",
        "dir": "app/containers/Privacy",
        "type": "功能目录",
        "file": "app/containers/Privacy/index.js",
        "lines": 81,
        "fileCount": 7,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Privacy",
            "DEFAULT_ACTION",
            "default",
            "selectPrivacyDomain"
          ],
          "imports": [
            "react",
            "react-redux",
            "reselect",
            "react-router-redux",
            "enzyme",
            "react-intl",
            "immutable"
          ],
          "elements": [
            "PageTitle",
            "SubHeader",
            "Privacy"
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
              "file": "app/containers/Privacy/index.js",
              "lines": 81
            },
            {
              "file": "app/containers/Privacy/messages.js",
              "lines": 26
            },
            {
              "file": "app/containers/Privacy/selectors.js",
              "lines": 26
            },
            {
              "file": "app/containers/Privacy/reducer.js",
              "lines": 24
            },
            {
              "file": "app/containers/Privacy/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/Privacy/Privacy.scss",
              "lines": 18
            },
            {
              "file": "app/containers/Privacy/actions.js",
              "lines": 16
            },
            {
              "file": "app/containers/Privacy/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/Privacy/sagas.js",
              "lines": 12
            },
            {
              "file": "app/containers/Privacy/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Privacy/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/Privacy/tests/reducer.test.js",
              "lines": 10
            },
            {
              "file": "app/containers/Privacy/constants.js",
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
        "Privacy",
        "DEFAULT_ACTION",
        "default",
        "selectPrivacyDomain"
      ],
      "imports": [
        "react",
        "react-redux",
        "reselect",
        "react-router-redux",
        "enzyme",
        "react-intl",
        "immutable"
      ],
      "elements": [
        "PageTitle",
        "SubHeader",
        "Privacy"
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
      "assets": []
    },
    "files": [
      {
        "file": "app/containers/Privacy/index.js",
        "lines": 81
      },
      {
        "file": "app/containers/Privacy/messages.js",
        "lines": 26
      },
      {
        "file": "app/containers/Privacy/selectors.js",
        "lines": 26
      },
      {
        "file": "app/containers/Privacy/reducer.js",
        "lines": 24
      },
      {
        "file": "app/containers/Privacy/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/Privacy/Privacy.scss",
        "lines": 18
      },
      {
        "file": "app/containers/Privacy/actions.js",
        "lines": 16
      },
      {
        "file": "app/containers/Privacy/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/Privacy/sagas.js",
        "lines": 12
      },
      {
        "file": "app/containers/Privacy/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Privacy/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/Privacy/tests/reducer.test.js",
        "lines": 10
      },
      {
        "file": "app/containers/Privacy/constants.js",
        "lines": 8
      }
    ],
    "confidence": 0
  },
  {
    "key": "e-commerce-wap::app/containers/PrivacyContent",
    "label": "PrivacyContent",
    "name": "app/containers/PrivacyContent",
    "page": {
      "path": "/privacyContent",
      "rawPath": "/privacyContent/:id",
      "name": "PrivacyContent",
      "kind": "order",
      "dir": "app/containers/PrivacyContent",
      "from": "route",
      "content": {
        "labels": [
          "第一条 协议说明",
          "1.2 通过访问或使用上汽大众商城，您表示同意接受本协议的所有条件和条款。上汽大众汽车有限公司作为上汽大众商城的运营者依据本协议为您提供服务。",
          "1.4 除非另有明确规定，增强或强化上汽大众商城目前服务的任何新功能，包括新产品以新增加的服务，均无条件地适用本协议。",
          "第二条 用户行为规则",
          "第三条 隐私保护",
          "3.1 上汽大众商城保证不对外公开或向第三方提供用户的注册资料及用户在使用网络服务时存储在上汽大众商城的非公开内容，但下列情况除外：",
          "(1) 事先获得用户的明确授权；",
          "(2) 根据有关的法律法规要求；",
          "(3) 为维护用户、社会公众及上汽大众商城的合法利益；",
          "(4) 其他需要公开、编辑或透露个人信息的情况。",
          "3.3 在不透露用户隐私资料的前提下，上汽大众商城有权对整个用户数据库进行分析并对用户数据库进行商业上的利用。",
          "第四条 服务说明",
          "4.2 上汽大众商城网络服务仅以当前呈现的状况提供，对于其任何信息或个性化设定之时效、删除、传递错误、存储问题或其他任何问题，上汽大众商城均不承担任何责任。",
          "4.3 上汽大众商城保留不经事先通知进行内容更新、版本升级或基于其他目的暂停或永久停止相关全部或部分服务的权利。",
          "第五条 服务变更、中断或终止",
          "第六条 免责声明",
          "6.1 上汽大众商城对任何第三方利用用户的账号所进行的一切活动以及因此所衍生的任何损失或损害不承担任何责任。",
          "6.2 上汽大众商城不保证（包括但不限于）：",
          "(1) 上汽大众商城服务适合用户的使用要求；",
          "(2) 上汽大众商城服务不受干扰、不会中断，及时、安全、可靠或不出现错误；",
          "(3) 用户经由上汽大众商城服务取得的任何产品、服务或资料符合用户的期望。",
          "6.3 用户使用上汽大众商城服务下载或取得非上汽大众商城发布的资料，其风险以及可能产生的任何损失由用户负担。",
          "6.4 就用户由于使用上汽大众商城服务而造成的利润、商业信誉、资料损失或其他有形或无形损失，上汽大众商城不承担任何直接、间接、附带、衍生或惩罚性的赔偿。",
          "6.7 因不可抗力或其它上汽大众商城不能控制的原因造成的网络服务中断或其它缺陷，上汽大众商城不承担任何责任，但将尽力减少因此而给用户造成的损失和影响。",
          "第七条 知识产权保护",
          "第八条 通知及送达",
          "8.1 本协议项下上汽大众商城对于用户所有的通知均可通过网页公告、电子邮件、手机短信或其他常规的信件传送等方式进行；以上通知于发出之日视为已送达收件人。",
          "8.2 用户对上汽大众商城的通知应当通过上汽大众商城对外正式公布的通信地址、传真号码、电子邮件地址等联系信息进行送达。",
          "第九条 法律适用及管辖",
          "第十条 其他",
          "本协议由上汽大众商城制定并不时依法进行修订，本协议一经公布即刻生效。",
          "上汽大众商城用户注册协议",
          "关于上汽大众商城",
          "买车用车，上上汽大众商城。",
          "联系我们",
          "公司地址:上海市嘉定区于田路7号。",
          "客服电话:400-820-1111。",
          "上汽大众汽车有限公司介绍",
          "面向未来，上汽大众将坚持以创新驱动发展，并始终以市场为导向，不断提升用户满意度，努力成为“值得信赖、最具价值、富有创新精神的汽车合资企业”。",
          "上汽大众商城服务条款",
          "第一条 服务条款的确认和接纳",
          "第二条 服务简介。",
          "第三条 条款更新",
          "第四条 隐私权与保护",
          "(一) 上汽大众商城保证不对外公开或向第三方提供用户的注册资料及用户在使用网络服务时存储在上汽大众商城的非公开内容，但下列情况除外：",
          "1. 事先获得用户的明确授权；",
          "2. 根据有关的法律法规要求；",
          "3. 为维护用户、社会公众及上汽大众商城的合法利益；",
          "4. 其他需要公开、编辑或透露个人信息的情况。",
          "(三) 在不透露用户隐私资料的前提下，上汽大众商城有权对整个用户数据库进行分析并对用户数据库进行商业上的利用。",
          "第五条 商品信息",
          "第六条 交易须知",
          "用户在提交商品意向定单时，请仔细确认所购商品名称、价格、数量、型号、联系方式、购买人等信息，这些内容将作为向第三方发出的合同要约。",
          "第七条 常规整车订金规则及退款规则",
          "【订金管理】",
          "（一）订金额度管理：上汽大众商城订金额度一般不超过500元，具体活动和特殊商品如有调整，以实际显示订金金额为准。",
          "（二）订金支付：用户拍下商品后必须在1小时内成功支付订金，否则系统将自动关闭该定单，取消该交易。",
          "【退款规则】",
          "第八条 个性化定制车定金规则及退款规则",
          "【定金管理】",
          "（一）定金额度管理：个性化定制车定金为10000元，具体如有调整，以实际显示定金金额为准。",
          "（二）定金支付：用户拍下商品后必须在1小时内成功支付定金，否则系统将自动关闭该定单，取消该交易。",
          "（五）定金规则：",
          "1. 用户交付定金后，该订单中车辆视为已进行生产排产，不能进行车辆生产取消操作。",
          "2. 用户原因（如交付定金后15个自然日内要求退还定金等）导致个性化定制车订单取消，定金不予退还。",
          "3. 厂家原因导致个性化定制车订单取消，定金无条件退还给用户。",
          "4. 若买家支付定金，并如期线下支付尾款后，如非因国家质量三包问题退货的，定金均不退还。",
          "5. 您的爱车是专属定制，下单并交付定金后系统将自动排产进行生产，订单配置不能更改。",
          "第九条 精品配件退换货规则",
          "【适用范围】",
          "本规则适用于用户在上汽大众商城购买的精品配件的退换货。",
          "【退换货规则】",
          "（一）用户在货品签收之日（以实际收货日期为准）起7天内可以无理由退换货；",
          "（二）如因产品质量问题引起的退换货买家需提供照片作为依据，并经过审核确认，否则不予退换货。",
          "（三）被退回产品必须保持包装、挂牌、外观完整无损（如有发票、合格证、赠品及配件需一同寄回），不影响二次销售，如不满上述任一条件将不做退换货处理。",
          "（四）如用户在达成退货协议后7天未退货（未提供物流单号）视为放弃退换货申请。",
          "（五）因产品质量问题而造成的退换货运费由卖家承担。",
          "（六）除产品质量问题以外的一切用户主观因素造成的退换货由用户自行承担所有运费。",
          "第十条 第三方内容及广告",
          "用户同意上汽大众商城有权在提供网络服务的过程中以各种方式播放广告，且上汽大众商城有权以邮件、短信、电话等形式向用户提供商业信息。",
          "第十一条 责任限制"
        ],
        "stateKeys": [
          "header"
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
            "name": "SubHeader",
            "from": "../../components/SubHeader"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "PrivacyContent",
        "label": "PrivacyContent",
        "dir": "app/containers/PrivacyContent",
        "type": "功能目录",
        "file": "app/containers/PrivacyContent/index.js",
        "lines": 462,
        "fileCount": 7,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "PrivacyContent",
            "DEFAULT_ACTION",
            "default",
            "selectPrivacyContentDomain"
          ],
          "imports": [
            "react",
            "react-redux",
            "reselect",
            "components",
            "enzyme",
            "react-intl",
            "immutable"
          ],
          "elements": [
            "PrivacyContent"
          ],
          "props": [],
          "state": [
            "header"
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
              "file": "app/containers/PrivacyContent/messages.js",
              "lines": 499
            },
            {
              "file": "app/containers/PrivacyContent/index.js",
              "lines": 462
            },
            {
              "file": "app/containers/PrivacyContent/PrivacyContent.scss",
              "lines": 28
            },
            {
              "file": "app/containers/PrivacyContent/selectors.js",
              "lines": 26
            },
            {
              "file": "app/containers/PrivacyContent/reducer.js",
              "lines": 24
            },
            {
              "file": "app/containers/PrivacyContent/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/PrivacyContent/actions.js",
              "lines": 16
            },
            {
              "file": "app/containers/PrivacyContent/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/PrivacyContent/sagas.js",
              "lines": 12
            },
            {
              "file": "app/containers/PrivacyContent/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/PrivacyContent/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/PrivacyContent/tests/reducer.test.js",
              "lines": 10
            },
            {
              "file": "app/containers/PrivacyContent/constants.js",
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
        "PrivacyContent",
        "DEFAULT_ACTION",
        "default",
        "selectPrivacyContentDomain"
      ],
      "imports": [
        "react",
        "react-redux",
        "reselect",
        "components",
        "enzyme",
        "react-intl",
        "immutable"
      ],
      "elements": [
        "PrivacyContent"
      ],
      "props": [],
      "state": [
        "header"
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
        "file": "app/containers/PrivacyContent/messages.js",
        "lines": 499
      },
      {
        "file": "app/containers/PrivacyContent/index.js",
        "lines": 462
      },
      {
        "file": "app/containers/PrivacyContent/PrivacyContent.scss",
        "lines": 28
      },
      {
        "file": "app/containers/PrivacyContent/selectors.js",
        "lines": 26
      },
      {
        "file": "app/containers/PrivacyContent/reducer.js",
        "lines": 24
      },
      {
        "file": "app/containers/PrivacyContent/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/PrivacyContent/actions.js",
        "lines": 16
      },
      {
        "file": "app/containers/PrivacyContent/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/PrivacyContent/sagas.js",
        "lines": 12
      },
      {
        "file": "app/containers/PrivacyContent/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/PrivacyContent/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/PrivacyContent/tests/reducer.test.js",
        "lines": 10
      },
      {
        "file": "app/containers/PrivacyContent/constants.js",
        "lines": 8
      }
    ],
    "confidence": 0
  },
  {
    "key": "e-commerce-wap::app/containers/PromotionList",
    "label": "PromotionList",
    "name": "app/containers/PromotionList",
    "page": {
      "path": "/promotionlist",
      "rawPath": "/promotionlist",
      "name": "PromotionList",
      "kind": "list",
      "dir": "app/containers/PromotionList",
      "from": "dir",
      "content": {
        "labels": [],
        "stateKeys": [
          "LocationResult",
          "LocationResult.res",
          "promotionLocation",
          "res",
          "promotion"
        ],
        "actions": [
          "DEFAULT_ACTION",
          "LOCATION_ACTION",
          "LOCATION_DONE_ACTION",
          "LOAD_API_PROMOTION_ACTION",
          "LOAD_API_PROMOTION_DONE_ACTION",
          "LOAD_API_PROMOTION_LOCATION_ACTION",
          "LOAD_API_PROMOTION_LOCATION_DONE_ACTION",
          "LOAD_API_GET_COUPON_ACTION"
        ],
        "enums": [],
        "actionFns": [
          "defaultAction",
          "locationAction",
          "locationDoneAction",
          "loadApiPromotionAction",
          "loadApiPromotionDoneAction",
          "loadApiPromotionLocationAction",
          "loadApiPromotionLocationDoneAction",
          "loadApiGetCouponAction"
        ],
        "components": [
          {
            "name": "LoadingIndicator",
            "from": "../../components/LoadingIndicator"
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
            "name": "PageTitle",
            "from": "../../components/PageTitle"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "PromotionList",
        "label": "列表页",
        "dir": "app/containers/PromotionList",
        "type": "功能目录",
        "file": "app/containers/PromotionList/TemplateShopFive/index.js",
        "lines": 209,
        "fileCount": 7,
        "empty": "",
        "pattern": "detail",
        "patternLabel": "详情页",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "PromotionList",
            "default"
          ],
          "imports": [
            "react",
            "react-router",
            "react-redux",
            "antd-mobile",
            "react-router-redux",
            "reselect",
            "components",
            "react-id-swiper",
            "styled-components",
            "config"
          ],
          "elements": [
            "TemplateSwiper",
            "TemplatePic",
            "TemplateShopFive",
            "SketchMap",
            "PromotionShop",
            "Swiper",
            "PromotionShopItem",
            "PromotionCouponItem",
            "PromotionTagItem"
          ],
          "props": [
            "shopCard",
            "promotionData",
            "location",
            "changeRoute",
            "data",
            "handleClick",
            "getCouponData",
            "promotion",
            "id",
            "skuId",
            "shopId",
            "len",
            "count"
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
              "file": "app/containers/PromotionList/indexCopy.js",
              "lines": 358
            },
            {
              "file": "app/containers/PromotionList/TemplateShopFive/index.js",
              "lines": 209
            },
            {
              "file": "app/containers/PromotionList/index.js",
              "lines": 164
            },
            {
              "file": "app/containers/PromotionList/sagas.js",
              "lines": 117
            },
            {
              "file": "app/containers/PromotionList/PromotionShopItem/index.js",
              "lines": 115
            },
            {
              "file": "app/containers/PromotionList/actions.js",
              "lines": 70
            },
            {
              "file": "app/containers/PromotionList/TemplateSwiper/index.js",
              "lines": 58
            },
            {
              "file": "app/containers/PromotionList/promotionList.scss",
              "lines": 57
            },
            {
              "file": "app/containers/PromotionList/reducer.js",
              "lines": 51
            },
            {
              "file": "app/containers/PromotionList/PromotionCouponItem/index.js",
              "lines": 50
            },
            {
              "file": "app/containers/PromotionList/PromotionShopList/index.js",
              "lines": 50
            },
            {
              "file": "app/containers/PromotionList/PromotionTitle/index.js",
              "lines": 48
            },
            {
              "file": "app/containers/PromotionList/PromotionTagItem/index.js",
              "lines": 47
            },
            {
              "file": "app/containers/PromotionList/selectors.js",
              "lines": 43
            },
            {
              "file": "app/containers/PromotionList/PromotionShop/index.js",
              "lines": 36
            },
            {
              "file": "app/containers/PromotionList/TemplatePic/index.js",
              "lines": 34
            },
            {
              "file": "app/containers/PromotionList/SketchMap/index.js",
              "lines": 32
            },
            {
              "file": "app/containers/PromotionList/PromotionCouponItem/messages.js",
              "lines": 23
            },
            {
              "file": "app/containers/PromotionList/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/PromotionList/constants.js",
              "lines": 18
            },
            {
              "file": "app/containers/PromotionList/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/PromotionList/PromotionShopItem/messages.js",
              "lines": 12
            },
            {
              "file": "app/containers/PromotionList/PromotionCouponItem/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/PromotionList/PromotionShop/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/PromotionList/PromotionShopItem/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/PromotionList/PromotionShopList/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/PromotionList/PromotionTagItem/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/PromotionList/PromotionTitle/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/PromotionList/SketchMap/index.scss",
              "lines": 11
            },
            {
              "file": "app/containers/PromotionList/SketchMap/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/PromotionList/TemplatePic/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/PromotionList/TemplateShopFive/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/PromotionList/TemplateSwiper/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/PromotionList/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/PromotionList/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/PromotionList/tests/reducer.test.js",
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
        "PromotionList",
        "default"
      ],
      "imports": [
        "react",
        "react-router",
        "react-redux",
        "antd-mobile",
        "react-router-redux",
        "reselect",
        "components",
        "react-id-swiper",
        "styled-components",
        "config"
      ],
      "elements": [
        "TemplateSwiper",
        "TemplatePic",
        "TemplateShopFive",
        "SketchMap",
        "PromotionShop",
        "Swiper",
        "PromotionShopItem",
        "PromotionCouponItem",
        "PromotionTagItem"
      ],
      "props": [
        "shopCard",
        "promotionData",
        "location",
        "changeRoute",
        "data",
        "handleClick",
        "getCouponData",
        "promotion",
        "id",
        "skuId",
        "shopId",
        "len",
        "count"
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
        "file": "app/containers/PromotionList/indexCopy.js",
        "lines": 358
      },
      {
        "file": "app/containers/PromotionList/TemplateShopFive/index.js",
        "lines": 209
      },
      {
        "file": "app/containers/PromotionList/index.js",
        "lines": 164
      },
      {
        "file": "app/containers/PromotionList/sagas.js",
        "lines": 117
      },
      {
        "file": "app/containers/PromotionList/PromotionShopItem/index.js",
        "lines": 115
      },
      {
        "file": "app/containers/PromotionList/actions.js",
        "lines": 70
      },
      {
        "file": "app/containers/PromotionList/TemplateSwiper/index.js",
        "lines": 58
      },
      {
        "file": "app/containers/PromotionList/promotionList.scss",
        "lines": 57
      },
      {
        "file": "app/containers/PromotionList/reducer.js",
        "lines": 51
      },
      {
        "file": "app/containers/PromotionList/PromotionCouponItem/index.js",
        "lines": 50
      },
      {
        "file": "app/containers/PromotionList/PromotionShopList/index.js",
        "lines": 50
      },
      {
        "file": "app/containers/PromotionList/PromotionTitle/index.js",
        "lines": 48
      },
      {
        "file": "app/containers/PromotionList/PromotionTagItem/index.js",
        "lines": 47
      },
      {
        "file": "app/containers/PromotionList/selectors.js",
        "lines": 43
      },
      {
        "file": "app/containers/PromotionList/PromotionShop/index.js",
        "lines": 36
      },
      {
        "file": "app/containers/PromotionList/TemplatePic/index.js",
        "lines": 34
      },
      {
        "file": "app/containers/PromotionList/SketchMap/index.js",
        "lines": 32
      },
      {
        "file": "app/containers/PromotionList/PromotionCouponItem/messages.js",
        "lines": 23
      },
      {
        "file": "app/containers/PromotionList/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/PromotionList/constants.js",
        "lines": 18
      },
      {
        "file": "app/containers/PromotionList/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/PromotionList/PromotionShopItem/messages.js",
        "lines": 12
      },
      {
        "file": "app/containers/PromotionList/PromotionCouponItem/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/PromotionList/PromotionShop/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/PromotionList/PromotionShopItem/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/PromotionList/PromotionShopList/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/PromotionList/PromotionTagItem/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/PromotionList/PromotionTitle/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/PromotionList/SketchMap/index.scss",
        "lines": 11
      },
      {
        "file": "app/containers/PromotionList/SketchMap/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/PromotionList/TemplatePic/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/PromotionList/TemplateShopFive/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/PromotionList/TemplateSwiper/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/PromotionList/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/PromotionList/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/PromotionList/tests/reducer.test.js",
        "lines": 10
      }
    ],
    "confidence": 0
  },
  {
    "key": "e-commerce-wap::app/containers/ReservationDrive",
    "label": "ReservationDrive",
    "name": "app/containers/ReservationDrive",
    "page": {
      "path": "/test-drive",
      "rawPath": "/test-drive",
      "name": "ReservationDrive",
      "kind": "form",
      "dir": "app/containers/ReservationDrive",
      "from": "route",
      "content": {
        "labels": [
          "预约试驾",
          "姓名",
          "手机",
          "经销商",
          "日期",
          "立即预约",
          "名字不能为空",
          "手机号或密码不能为空",
          "手机号码不正确",
          "经销商地址不能为空",
          "请选择时间",
          "请输入姓名",
          "请输入手机号码",
          "请选择经销商",
          "无法输入特殊符号"
        ],
        "stateKeys": [
          "flag",
          "skuStatus",
          "inpuiryName",
          "inpuiryTel",
          "proName",
          "dpValue"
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
            "name": "SubHeader",
            "from": "../../components/SubHeader"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "ReservationDrive",
        "label": "ReservationDrive",
        "dir": "app/containers/ReservationDrive",
        "type": "功能目录",
        "file": "app/containers/ReservationDrive/index.js",
        "lines": 219,
        "fileCount": 7,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "ReservationDrive",
            "DEFAULT_ACTION",
            "default",
            "selectReservationDriveDomain"
          ],
          "imports": [
            "react",
            "react-redux",
            "reselect",
            "react-router",
            "antd-mobile",
            "react-router-redux",
            "config",
            "moment",
            "components",
            "enzyme",
            "react-intl",
            "immutable"
          ],
          "elements": [
            "ReservationDrive"
          ],
          "props": [],
          "state": [
            "flag",
            "skuStatus",
            "inpuiryName",
            "inpuiryTel",
            "proName",
            "dpValue"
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
              "file": "app/containers/ReservationDrive/index.js",
              "lines": 219
            },
            {
              "file": "app/containers/ReservationDrive/reservationdrive.css",
              "lines": 208
            },
            {
              "file": "app/containers/ReservationDrive/reservationdrive.scss",
              "lines": 115
            },
            {
              "file": "app/containers/ReservationDrive/messages.js",
              "lines": 67
            },
            {
              "file": "app/containers/ReservationDrive/selectors.js",
              "lines": 26
            },
            {
              "file": "app/containers/ReservationDrive/reducer.js",
              "lines": 24
            },
            {
              "file": "app/containers/ReservationDrive/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/ReservationDrive/actions.js",
              "lines": 16
            },
            {
              "file": "app/containers/ReservationDrive/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/ReservationDrive/sagas.js",
              "lines": 12
            },
            {
              "file": "app/containers/ReservationDrive/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/ReservationDrive/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/ReservationDrive/tests/reducer.test.js",
              "lines": 10
            },
            {
              "file": "app/containers/ReservationDrive/constants.js",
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
        "ReservationDrive",
        "DEFAULT_ACTION",
        "default",
        "selectReservationDriveDomain"
      ],
      "imports": [
        "react",
        "react-redux",
        "reselect",
        "react-router",
        "antd-mobile",
        "react-router-redux",
        "config",
        "moment",
        "components",
        "enzyme",
        "react-intl",
        "immutable"
      ],
      "elements": [
        "ReservationDrive"
      ],
      "props": [],
      "state": [
        "flag",
        "skuStatus",
        "inpuiryName",
        "inpuiryTel",
        "proName",
        "dpValue"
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
        "file": "app/containers/ReservationDrive/index.js",
        "lines": 219
      },
      {
        "file": "app/containers/ReservationDrive/reservationdrive.css",
        "lines": 208
      },
      {
        "file": "app/containers/ReservationDrive/reservationdrive.scss",
        "lines": 115
      },
      {
        "file": "app/containers/ReservationDrive/messages.js",
        "lines": 67
      },
      {
        "file": "app/containers/ReservationDrive/selectors.js",
        "lines": 26
      },
      {
        "file": "app/containers/ReservationDrive/reducer.js",
        "lines": 24
      },
      {
        "file": "app/containers/ReservationDrive/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/ReservationDrive/actions.js",
        "lines": 16
      },
      {
        "file": "app/containers/ReservationDrive/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/ReservationDrive/sagas.js",
        "lines": 12
      },
      {
        "file": "app/containers/ReservationDrive/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/ReservationDrive/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/ReservationDrive/tests/reducer.test.js",
        "lines": 10
      },
      {
        "file": "app/containers/ReservationDrive/constants.js",
        "lines": 8
      }
    ],
    "confidence": 0
  },
  {
    "key": "e-commerce-wap::app/containers/SubmittedSuccess",
    "label": "SubmittedSuccess",
    "name": "app/containers/SubmittedSuccess",
    "page": {
      "path": "/SubmittedSuccess",
      "rawPath": "/SubmittedSuccess",
      "name": "SubmittedSuccess",
      "kind": "form",
      "dir": "app/containers/SubmittedSuccess",
      "from": "route",
      "content": {
        "labels": [
          "提交成功",
          "请耐心等待，我们马上安排客服人员与您联系。",
          "5秒后自动跳转回车辆详情页",
          "返回首页",
          "返回详情页",
          "商品分类页面",
          "车辆详情页",
          "继续逛逛"
        ],
        "stateKeys": [
          "time"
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
            "name": "SubHeader",
            "from": "./../../components/SubHeader"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "SubmittedSuccess",
        "label": "SubmittedSuccess",
        "dir": "app/containers/SubmittedSuccess",
        "type": "功能目录",
        "file": "app/containers/SubmittedSuccess/index.js",
        "lines": 126,
        "fileCount": 7,
        "empty": "",
        "pattern": "detail",
        "patternLabel": "详情页",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "SubmittedSuccess",
            "DEFAULT_ACTION",
            "default",
            "selectSubmittedSuccessDomain"
          ],
          "imports": [
            "react",
            "react-redux",
            "reselect",
            "config",
            "react-router-redux",
            "enzyme",
            "react-intl",
            "immutable"
          ],
          "elements": [
            "SubmittedSuccess"
          ],
          "props": [
            "location",
            "changeRoute"
          ],
          "state": [
            "time"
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
              "file": "app/containers/SubmittedSuccess/index.js",
              "lines": 126
            },
            {
              "file": "app/containers/SubmittedSuccess/messages.js",
              "lines": 40
            },
            {
              "file": "app/containers/SubmittedSuccess/subsuccess.scss",
              "lines": 32
            },
            {
              "file": "app/containers/SubmittedSuccess/selectors.js",
              "lines": 26
            },
            {
              "file": "app/containers/SubmittedSuccess/reducer.js",
              "lines": 24
            },
            {
              "file": "app/containers/SubmittedSuccess/tests/actions.test.js",
              "lines": 19
            },
            {
              "file": "app/containers/SubmittedSuccess/actions.js",
              "lines": 16
            },
            {
              "file": "app/containers/SubmittedSuccess/tests/sagas.test.js",
              "lines": 16
            },
            {
              "file": "app/containers/SubmittedSuccess/sagas.js",
              "lines": 12
            },
            {
              "file": "app/containers/SubmittedSuccess/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/SubmittedSuccess/tests/selectors.test.js",
              "lines": 11
            },
            {
              "file": "app/containers/SubmittedSuccess/tests/reducer.test.js",
              "lines": 10
            },
            {
              "file": "app/containers/SubmittedSuccess/constants.js",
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
        "SubmittedSuccess",
        "DEFAULT_ACTION",
        "default",
        "selectSubmittedSuccessDomain"
      ],
      "imports": [
        "react",
        "react-redux",
        "reselect",
        "config",
        "react-router-redux",
        "enzyme",
        "react-intl",
        "immutable"
      ],
      "elements": [
        "SubmittedSuccess"
      ],
      "props": [
        "location",
        "changeRoute"
      ],
      "state": [
        "time"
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
        "file": "app/containers/SubmittedSuccess/index.js",
        "lines": 126
      },
      {
        "file": "app/containers/SubmittedSuccess/messages.js",
        "lines": 40
      },
      {
        "file": "app/containers/SubmittedSuccess/subsuccess.scss",
        "lines": 32
      },
      {
        "file": "app/containers/SubmittedSuccess/selectors.js",
        "lines": 26
      },
      {
        "file": "app/containers/SubmittedSuccess/reducer.js",
        "lines": 24
      },
      {
        "file": "app/containers/SubmittedSuccess/tests/actions.test.js",
        "lines": 19
      },
      {
        "file": "app/containers/SubmittedSuccess/actions.js",
        "lines": 16
      },
      {
        "file": "app/containers/SubmittedSuccess/tests/sagas.test.js",
        "lines": 16
      },
      {
        "file": "app/containers/SubmittedSuccess/sagas.js",
        "lines": 12
      },
      {
        "file": "app/containers/SubmittedSuccess/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/SubmittedSuccess/tests/selectors.test.js",
        "lines": 11
      },
      {
        "file": "app/containers/SubmittedSuccess/tests/reducer.test.js",
        "lines": 10
      },
      {
        "file": "app/containers/SubmittedSuccess/constants.js",
        "lines": 8
      }
    ],
    "confidence": 0
  },
  {
    "key": "e-commerce-wap::app/containers/VolkSwagens",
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
        "lines": 59,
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
            "defaultAction",
            "default",
            "selectVolkSwagensDomain"
          ],
          "imports": [
            "react",
            "react-redux",
            "reselect",
            "components",
            "enzyme",
            "immutable"
          ],
          "elements": [
            "PageTitle",
            "VolkSwagen",
            "VolkSwagens"
          ],
          "props": [
            "params"
          ],
          "state": [
            "car"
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
              "lines": 59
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
              "file": "app/containers/VolkSwagens/messages.js",
              "lines": 14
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
      },
      {
        "name": "VolkSwagen",
        "label": "VolkSwagen",
        "dir": "app/components/VolkSwagen",
        "type": "功能目录",
        "file": "app/components/VolkSwagen/index.js",
        "lines": 237,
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
            "styled-components",
            "react-scroll",
            "react-router-redux",
            "config",
            "react-redux",
            "antd-mobile",
            "enzyme",
            "react-intl"
          ],
          "elements": [
            "VolkSwagen"
          ],
          "props": [
            "location"
          ],
          "state": [
            "carmsg",
            "detail",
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
              "file": "app/components/VolkSwagen/images/icon.png",
              "lines": 237
            },
            {
              "file": "app/components/VolkSwagen/index.js",
              "lines": 237
            },
            {
              "file": "app/components/VolkSwagen/style.scss",
              "lines": 197
            },
            {
              "file": "app/components/VolkSwagen/images/audioRBg.png",
              "lines": 178
            },
            {
              "file": "app/components/VolkSwagen/images/audioBg.png",
              "lines": 171
            },
            {
              "file": "app/components/VolkSwagen/messages.js",
              "lines": 34
            },
            {
              "file": "app/components/VolkSwagen/images/star.png",
              "lines": 15
            },
            {
              "file": "app/components/VolkSwagen/images/kefu.png",
              "lines": 12
            },
            {
              "file": "app/components/VolkSwagen/tests/index.test.js",
              "lines": 11
            },
            {
              "file": "app/components/VolkSwagen/images/back.png",
              "lines": 4
            },
            {
              "file": "app/components/VolkSwagen/images/webBg.png",
              "lines": 3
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
        "defaultAction",
        "default",
        "selectVolkSwagensDomain"
      ],
      "imports": [
        "react",
        "react-redux",
        "reselect",
        "components",
        "enzyme",
        "immutable",
        "styled-components",
        "react-scroll",
        "react-router-redux",
        "config",
        "antd-mobile",
        "react-intl"
      ],
      "elements": [
        "PageTitle",
        "VolkSwagen",
        "VolkSwagens"
      ],
      "props": [
        "params",
        "location"
      ],
      "state": [
        "car",
        "carmsg",
        "detail",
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
        "file": "app/containers/VolkSwagens/index.js",
        "lines": 59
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
        "file": "app/containers/VolkSwagens/messages.js",
        "lines": 14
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
      },
      {
        "file": "app/components/VolkSwagen/images/icon.png",
        "lines": 237
      },
      {
        "file": "app/components/VolkSwagen/index.js",
        "lines": 237
      },
      {
        "file": "app/components/VolkSwagen/style.scss",
        "lines": 197
      },
      {
        "file": "app/components/VolkSwagen/images/audioRBg.png",
        "lines": 178
      },
      {
        "file": "app/components/VolkSwagen/images/audioBg.png",
        "lines": 171
      },
      {
        "file": "app/components/VolkSwagen/messages.js",
        "lines": 34
      },
      {
        "file": "app/components/VolkSwagen/images/star.png",
        "lines": 15
      },
      {
        "file": "app/components/VolkSwagen/images/kefu.png",
        "lines": 12
      },
      {
        "file": "app/components/VolkSwagen/tests/index.test.js",
        "lines": 11
      },
      {
        "file": "app/components/VolkSwagen/images/back.png",
        "lines": 4
      },
      {
        "file": "app/components/VolkSwagen/images/webBg.png",
        "lines": 3
      }
    ],
    "confidence": 0
  },
  {
    "key": "e-commerce-wap::app",
    "label": "源码档案",
    "name": "源码档案",
    "page": null,
    "modules": [
      {
        "name": "containers",
        "label": "containers",
        "dir": "app/containers",
        "type": "功能目录",
        "file": "app/containers/AddAddress/index.js",
        "lines": 571,
        "fileCount": 7,
        "empty": "",
        "pattern": "settings",
        "patternLabel": "设置配置",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "params",
            "AddAddress",
            "CarLists",
            "HomePage",
            "ApplyRefunds",
            "ApplyReturns",
            "Comment",
            "MyCarConfig"
          ],
          "imports": [
            "react",
            "antd-mobile",
            "react-redux",
            "reselect",
            "react-router-redux",
            "components",
            "immutable",
            "react-helmet",
            "react-web-tabs",
            "react-intl",
            "containers",
            "react-input-just-numbers",
            "react-router",
            "config",
            "qrcode.react"
          ],
          "elements": [
            "LoadingIndicator"
          ],
          "props": [
            "onClick",
            "children",
            "extra",
            "location",
            "ApplyReturn",
            "resetaction",
            "loadConfig",
            "loadConfigName",
            "MyCarConfig",
            "changeRoute"
          ],
          "state": [
            "qrcodeUrl"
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
              "file": "app/containers/AddAddress/index.js",
              "lines": 571
            },
            {
              "file": "app/containers/CarLists/index.js",
              "lines": 570
            },
            {
              "file": "app/containers/HomePage/index.js",
              "lines": 555
            },
            {
              "file": "app/containers/ApplyRefunds/index.js",
              "lines": 394
            },
            {
              "file": "app/containers/ApplyReturns/index.js",
              "lines": 356
            },
            {
              "file": "app/containers/Comment/index.js",
              "lines": 335
            },
            {
              "file": "app/containers/MyCarConfig/index.js",
              "lines": 280
            },
            {
              "file": "app/containers/ChangeCity/index.js",
              "lines": 272
            },
            {
              "file": "app/containers/App/reducer.js",
              "lines": 244
            },
            {
              "file": "app/containers/MyAcount/index.js",
              "lines": 240
            },
            {
              "file": "app/containers/MyFavorite/index.js",
              "lines": 224
            },
            {
              "file": "app/containers/AddressManager/index.js",
              "lines": 217
            },
            {
              "file": "app/containers/App/actions.js",
              "lines": 194
            },
            {
              "file": "app/containers/Distributor/index.js",
              "lines": 194
            },
            {
              "file": "app/containers/HomePage/homePage.scss",
              "lines": 190
            },
            {
              "file": "app/containers/Inquiry/index.js",
              "lines": 186
            },
            {
              "file": "app/containers/AliPayInWeiXin/aliPayInWeixin.js",
              "lines": 185
            },
            {
              "file": "app/containers/Couponcenter/index.js",
              "lines": 179
            },
            {
              "file": "app/containers/Inquiry/inquiry.css",
              "lines": 179
            },
            {
              "file": "app/containers/MyOrderDetail/sagas.js",
              "lines": 170
            },
            {
              "file": "app/containers/CarLists/messages.js",
              "lines": 166
            },
            {
              "file": "app/containers/MapDistributor/index.js",
              "lines": 165
            },
            {
              "file": "app/containers/ApplyReturns/applyReturns.scss",
              "lines": 153
            },
            {
              "file": "app/containers/ApplyRefunds/applyRefunds.scss",
              "lines": 152
            },
            {
              "file": "app/containers/ApplyExpresses/index.js",
              "lines": 148
            },
            {
              "file": "app/containers/MyNewsDetails/index.js",
              "lines": 148
            },
            {
              "file": "app/containers/ChangeCity/changecity.scss",
              "lines": 140
            },
            {
              "file": "app/containers/MyCoupon/index.js",
              "lines": 140
            },
            {
              "file": "app/containers/Comment/comment.css",
              "lines": 135
            },
            {
              "file": "app/containers/MyOrderDetail/actions.js",
              "lines": 133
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
              "file": "app/containers/MyCarConfig/index.scss",
              "lines": 129
            },
            {
              "file": "app/containers/HomePage/actions.js",
              "lines": 126
            },
            {
              "file": "app/containers/Comment/comment.scss",
              "lines": 124
            },
            {
              "file": "app/containers/App/selectors.js",
              "lines": 122
            },
            {
              "file": "app/containers/FinanceDetails/index.js",
              "lines": 121
            },
            {
              "file": "app/containers/MyFavorite/sagas.js",
              "lines": 116
            },
            {
              "file": "app/containers/MyCustomizationList/index.js",
              "lines": 113
            },
            {
              "file": "app/containers/ApplyReturns/messages.js",
              "lines": 111
            }
          ]
        }
      },
      {
        "name": "routes",
        "label": "routes",
        "dir": "app/routes",
        "type": "单页组件",
        "file": "app/routes.js",
        "lines": 1348,
        "fileCount": 1,
        "empty": "",
        "pattern": "settings",
        "patternLabel": "设置配置",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "createRoutes",
            "default"
          ],
          "imports": [
            "utils",
            "react-tap-event-plugin"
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
        "file": "app/translations/zh (1).js",
        "lines": 931,
        "fileCount": 4,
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
              "file": "app/translations/zh (1).js",
              "lines": 931
            },
            {
              "file": "app/translations/zh.js",
              "lines": 931
            },
            {
              "file": "app/translations/en (1).js",
              "lines": 925
            },
            {
              "file": "app/translations/en.js",
              "lines": 925
            },
            {
              "file": "app/translations/de (1).json",
              "lines": 18
            },
            {
              "file": "app/translations/de.json",
              "lines": 18
            }
          ]
        }
      },
      {
        "name": "Circle",
        "label": "Circle",
        "dir": "app/components/LoadingIndicator/Circle.js",
        "type": "自研组件",
        "file": "app/components/LoadingIndicator/Circle.js",
        "lines": 53,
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
        "name": "Wrapper",
        "label": "Wrapper",
        "dir": "app/components/LoadingIndicator/Wrapper.js",
        "type": "自研组件",
        "file": "app/components/LoadingIndicator/Wrapper.js",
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
        "name": "index.js",
        "label": "首页 / 工作台",
        "dir": "index.js",
        "type": "单页",
        "file": "index.js",
        "lines": 248,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "params",
            "UserCenter"
          ],
          "imports": [
            "react",
            "react-redux",
            "react-router-redux",
            "react-helmet",
            "react-intl",
            "reselect",
            "components",
            "config",
            "antd-mobile"
          ],
          "elements": [
            "LoadingIndicator"
          ],
          "props": [
            "changeRoute",
            "dispatch",
            "resetOrderList"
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
        "name": "internals",
        "label": "internals",
        "dir": "internals",
        "type": "子工程",
        "file": "internals/generators/container/index.js",
        "lines": 145,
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
            ",",
            "fs",
            "child_process",
            "path",
            "lodash"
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
              "file": "internals/scripts/extract-intl (1).js",
              "lines": 162
            },
            {
              "file": "internals/scripts/extract-intl.js",
              "lines": 162
            },
            {
              "file": "internals/webpack/webpack.dev.babel (1).js",
              "lines": 153
            },
            {
              "file": "internals/webpack/webpack.dev.babel.js",
              "lines": 153
            },
            {
              "file": "internals/generators/container/index (1).js",
              "lines": 145
            },
            {
              "file": "internals/generators/container/index.js",
              "lines": 145
            },
            {
              "file": "internals/webpack/webpack.base.babel (1).js",
              "lines": 135
            },
            {
              "file": "internals/webpack/webpack.base.babel.js",
              "lines": 135
            },
            {
              "file": "internals/scripts/generate-templates-for-linting (1).js",
              "lines": 93
            },
            {
              "file": "internals/scripts/generate-templates-for-linting.js",
              "lines": 93
            },
            {
              "file": "internals/generators/language/index (1).js",
              "lines": 92
            },
            {
              "file": "internals/generators/language/index.js",
              "lines": 92
            },
            {
              "file": "internals/generators/component/index (1).js",
              "lines": 84
            },
            {
              "file": "internals/generators/component/index.js",
              "lines": 84
            },
            {
              "file": "internals/generators/route/index (1).js",
              "lines": 82
            },
            {
              "file": "internals/generators/route/index.js",
              "lines": 82
            },
            {
              "file": "internals/webpack/webpack.prod.babel (1).js",
              "lines": 76
            },
            {
              "file": "internals/webpack/webpack.prod.babel.js",
              "lines": 76
            },
            {
              "file": "internals/config (1).js",
              "lines": 72
            },
            {
              "file": "internals/config.js",
              "lines": 72
            },
            {
              "file": "internals/generators/container/index.js (1).hbs",
              "lines": 64
            },
            {
              "file": "internals/generators/container/index.js.hbs",
              "lines": 64
            },
            {
              "file": "internals/scripts/clean (1).js",
              "lines": 59
            },
            {
              "file": "internals/scripts/clean.js",
              "lines": 59
            },
            {
              "file": "internals/scripts/dependencies (1).js",
              "lines": 49
            },
            {
              "file": "internals/scripts/dependencies.js",
              "lines": 49
            },
            {
              "file": "internals/webpack/webpack.dll.babel (1).js",
              "lines": 38
            },
            {
              "file": "internals/webpack/webpack.dll.babel.js",
              "lines": 38
            },
            {
              "file": "internals/generators/component/es6.js (1).hbs",
              "lines": 32
            },
            {
              "file": "internals/generators/component/es6.js.hbs",
              "lines": 32
            },
            {
              "file": "internals/generators/component/es6.pure.js (1).hbs",
              "lines": 32
            },
            {
              "file": "internals/generators/component/es6.pure.js.hbs",
              "lines": 32
            },
            {
              "file": "internals/generators/component/stateless.js (1).hbs",
              "lines": 30
            },
            {
              "file": "internals/generators/component/stateless.js.hbs",
              "lines": 30
            },
            {
              "file": "internals/generators/index (1).js",
              "lines": 29
            },
            {
              "file": "internals/generators/index.js",
              "lines": 29
            },
            {
              "file": "internals/generators/container/selectors.js (1).hbs",
              "lines": 26
            },
            {
              "file": "internals/generators/container/selectors.js.hbs",
              "lines": 26
            },
            {
              "file": "internals/generators/route/routeWithReducer (1).hbs",
              "lines": 26
            },
            {
              "file": "internals/generators/route/routeWithReducer.hbs",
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
            "react-router",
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
              "lines": 45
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
              "lines": 18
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
        "lines": 49,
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
            "minimist",
            "ngrok",
            "path",
            "compression",
            "webpack",
            "webpack-dev-middleware",
            "webpack-hot-middleware",
            "chalk",
            "ip"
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
              "file": "server/middlewares/frontendMiddleware (1).js",
              "lines": 78
            },
            {
              "file": "server/middlewares/frontendMiddleware.js",
              "lines": 78
            },
            {
              "file": "server/index (1).js",
              "lines": 49
            },
            {
              "file": "server/index.js",
              "lines": 49
            },
            {
              "file": "server/logger (1).js",
              "lines": 38
            },
            {
              "file": "server/logger.js",
              "lines": 38
            }
          ]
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
        "express",
        "minimist",
        "ngrok",
        "compression",
        "webpack",
        "webpack-dev-middleware",
        "webpack-hot-middleware",
        "chalk",
        "ip"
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
        "file": "app/containers/AddAddress/index.js",
        "lines": 571
      },
      {
        "file": "app/containers/CarLists/index.js",
        "lines": 570
      },
      {
        "file": "app/containers/HomePage/index.js",
        "lines": 555
      },
      {
        "file": "app/containers/ApplyRefunds/index.js",
        "lines": 394
      },
      {
        "file": "app/containers/ApplyReturns/index.js",
        "lines": 356
      },
      {
        "file": "app/containers/Comment/index.js",
        "lines": 335
      },
      {
        "file": "app/containers/MyCarConfig/index.js",
        "lines": 280
      },
      {
        "file": "app/containers/ChangeCity/index.js",
        "lines": 272
      },
      {
        "file": "app/containers/App/reducer.js",
        "lines": 244
      },
      {
        "file": "app/containers/MyAcount/index.js",
        "lines": 240
      },
      {
        "file": "app/containers/MyFavorite/index.js",
        "lines": 224
      },
      {
        "file": "app/containers/AddressManager/index.js",
        "lines": 217
      },
      {
        "file": "app/containers/App/actions.js",
        "lines": 194
      },
      {
        "file": "app/containers/Distributor/index.js",
        "lines": 194
      },
      {
        "file": "app/containers/HomePage/homePage.scss",
        "lines": 190
      },
      {
        "file": "app/containers/Inquiry/index.js",
        "lines": 186
      },
      {
        "file": "app/containers/AliPayInWeiXin/aliPayInWeixin.js",
        "lines": 185
      },
      {
        "file": "app/containers/Couponcenter/index.js",
        "lines": 179
      },
      {
        "file": "app/containers/Inquiry/inquiry.css",
        "lines": 179
      },
      {
        "file": "app/containers/MyOrderDetail/sagas.js",
        "lines": 170
      },
      {
        "file": "app/containers/CarLists/messages.js",
        "lines": 166
      },
      {
        "file": "app/containers/MapDistributor/index.js",
        "lines": 165
      },
      {
        "file": "app/containers/ApplyReturns/applyReturns.scss",
        "lines": 153
      },
      {
        "file": "app/containers/ApplyRefunds/applyRefunds.scss",
        "lines": 152
      },
      {
        "file": "app/containers/ApplyExpresses/index.js",
        "lines": 148
      },
      {
        "file": "app/containers/MyNewsDetails/index.js",
        "lines": 148
      },
      {
        "file": "app/containers/ChangeCity/changecity.scss",
        "lines": 140
      },
      {
        "file": "app/containers/MyCoupon/index.js",
        "lines": 140
      },
      {
        "file": "app/containers/Comment/comment.css",
        "lines": 135
      },
      {
        "file": "app/containers/MyOrderDetail/actions.js",
        "lines": 133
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
        "file": "app/containers/MyCarConfig/index.scss",
        "lines": 129
      },
      {
        "file": "app/containers/HomePage/actions.js",
        "lines": 126
      },
      {
        "file": "app/containers/Comment/comment.scss",
        "lines": 124
      },
      {
        "file": "app/containers/App/selectors.js",
        "lines": 122
      },
      {
        "file": "app/containers/FinanceDetails/index.js",
        "lines": 121
      },
      {
        "file": "app/containers/MyFavorite/sagas.js",
        "lines": 116
      },
      {
        "file": "app/containers/MyCustomizationList/index.js",
        "lines": 113
      },
      {
        "file": "app/containers/ApplyReturns/messages.js",
        "lines": 111
      },
      {
        "file": "app/translations/zh (1).js",
        "lines": 931
      },
      {
        "file": "app/translations/zh.js",
        "lines": 931
      },
      {
        "file": "app/translations/en (1).js",
        "lines": 925
      },
      {
        "file": "app/translations/en.js",
        "lines": 925
      },
      {
        "file": "app/translations/de (1).json",
        "lines": 18
      },
      {
        "file": "app/translations/de.json",
        "lines": 18
      },
      {
        "file": "internals/scripts/extract-intl (1).js",
        "lines": 162
      },
      {
        "file": "internals/scripts/extract-intl.js",
        "lines": 162
      },
      {
        "file": "internals/webpack/webpack.dev.babel (1).js",
        "lines": 153
      },
      {
        "file": "internals/webpack/webpack.dev.babel.js",
        "lines": 153
      },
      {
        "file": "internals/generators/container/index (1).js",
        "lines": 145
      },
      {
        "file": "internals/generators/container/index.js",
        "lines": 145
      },
      {
        "file": "internals/webpack/webpack.base.babel (1).js",
        "lines": 135
      },
      {
        "file": "internals/webpack/webpack.base.babel.js",
        "lines": 135
      },
      {
        "file": "internals/scripts/generate-templates-for-linting (1).js",
        "lines": 93
      },
      {
        "file": "internals/scripts/generate-templates-for-linting.js",
        "lines": 93
      },
      {
        "file": "internals/generators/language/index (1).js",
        "lines": 92
      },
      {
        "file": "internals/generators/language/index.js",
        "lines": 92
      },
      {
        "file": "internals/generators/component/index (1).js",
        "lines": 84
      },
      {
        "file": "internals/generators/component/index.js",
        "lines": 84
      }
    ],
    "confidence": 0,
    "aliases": [
      {
        "key": "e-commerce-wap::LoadingIndicator",
        "name": "LoadingIndicator",
        "label": "LoadingIndicator",
        "path": "",
        "dir": "",
        "modules": 2
      },
      {
        "key": "e-commerce-wap::index.js",
        "name": "index.js",
        "label": "index.js",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "e-commerce-wap::internals",
        "name": "internals",
        "label": "internals",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "e-commerce-wap::app/containers/LanguageProvider",
        "name": "app/containers/LanguageProvider",
        "label": "LanguageProvider",
        "path": "/languageprovider",
        "dir": "app/containers/LanguageProvider",
        "modules": 1
      },
      {
        "key": "e-commerce-wap::Menu",
        "name": "Menu",
        "label": "Menu",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "e-commerce-wap::server",
        "name": "server",
        "label": "server",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "e-commerce-wap::Toggle",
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
export const ECOMMERCEWAP_BY_PATTERN = ECOMMERCEWAP_DOMAINS.reduce((acc, d) => {
  const key = d.patternLabel || '通用页面'
  if (!acc[key]) acc[key] = []
  acc[key].push(d)
  return acc
}, {})

/** 查单个业务域（按 key） */
export function ECOMMERCEWAP_findDomain(key) {
  return ECOMMERCEWAP_DOMAINS.find((d) => d.key === key) || null
}

export default {
  project: ECOMMERCEWAP_PROJECT,
  domains: ECOMMERCEWAP_DOMAINS,
  byPattern: ECOMMERCEWAP_BY_PATTERN,
}
