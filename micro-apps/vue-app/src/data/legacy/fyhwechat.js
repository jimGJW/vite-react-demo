/**
 * data/legacy/fyhwechat.js · fyhwechat 存量功能内容层
 * ===============================================================
 * 脱敏重实现自存量项目 fyhwechat（Vue / Webpack）。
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
 * ⚠ 本文件由 scripts/legacy-port-vue.mjs 生成，勿手改；
 *   改数据请改扫描器 / 抽取器后重跑生成器。
 */

/** 项目元信息（来源 / 技术栈 / 规模） */
export const FYHWECHAT_PROJECT = {
  name: "fyhwechat",
  slug: "fyhwechat",
  stack: ["Vue","Webpack"],
  source: "volks",
  sourceLabel: "Volks 素材库",
  description: "慈俱法缘汇",
  domainCount: 25,
  moduleCount: 39,
}

/** 业务域清单：每个域是一张能筛选、能增删改的表 */
export const FYHWECHAT_DOMAINS = [
  {
    "key": "fyhwechat::src/views/AddAddress",
    "label": "地址管理",
    "name": "地址管理",
    "page": {
      "path": "/addaddress",
      "rawPath": "/addaddress",
      "name": "AddAddress",
      "kind": "form",
      "dir": "src/views/AddAddress",
      "from": "dir",
      "content": {
        "labels": [
          "收货人",
          "选择省、市、区",
          "取消",
          "确定",
          "保存",
          "请输入收货人姓名",
          "编辑",
          "删除"
        ],
        "stateKeys": [
          "name",
          "mobile",
          "areaInfo",
          "cityInfo",
          "addressSlots",
          "flex",
          "values",
          "className",
          "textAlign",
          "tempAddress",
          "popupVisible",
          "is_default",
          "province_id",
          "city_id",
          "area_id",
          "pageType",
          "addressId",
          "nickname",
          "addressList"
        ],
        "actions": [],
        "enums": [],
        "actionFns": [
          "getAddressInfo",
          "onInitAddress",
          "onFillAddress",
          "handleCity",
          "handelSave",
          "onAddressChange",
          "getAddressList",
          "handleDefaultAddress",
          "handleDelete",
          "handleSelectAddress"
        ],
        "components": [
          {
            "name": "region",
            "from": "../../utils/region"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "AddAddress",
        "label": "AddAddress",
        "dir": "src/views/AddAddress",
        "type": "功能目录",
        "file": "src/views/AddAddress/index.vue",
        "lines": 332,
        "fileCount": 2,
        "empty": "",
        "pattern": "form-editor",
        "patternLabel": "表单编辑",
        "confidence": 0.3,
        "columnCount": 0,
        "fieldCount": 3,
        "profile": {
          "exports": [
            "addressManage"
          ],
          "imports": [
            "mint-ui"
          ],
          "elements": [
            "app-layout",
            "app-main",
            "mt-popup",
            "mt-picker",
            "app-footer"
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
              "file": "src/views/AddAddress/index.vue",
              "lines": 332
            },
            {
              "file": "src/views/AddAddress/images/circle_icon@2x.png",
              "lines": 8
            },
            {
              "file": "src/views/AddAddress/router.js",
              "lines": 8
            },
            {
              "file": "src/views/AddAddress/images/circle_y_icon@2x.png",
              "lines": 7
            }
          ]
        }
      },
      {
        "name": "AddressManage",
        "label": "AddressManage",
        "dir": "src/views/AddressManage",
        "type": "功能目录",
        "file": "src/views/AddressManage/index.vue",
        "lines": 132,
        "fileCount": 2,
        "empty": "",
        "pattern": "settings",
        "patternLabel": "设置配置",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "addressManage"
          ],
          "imports": [
            "mint-ui"
          ],
          "elements": [
            "app-layout",
            "app-main",
            "app-footer"
          ],
          "props": [],
          "state": [
            "nickname",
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
              "file": "src/views/AddressManage/index.vue",
              "lines": 132
            },
            {
              "file": "src/views/AddressManage/images/delete2_icon@2x.png",
              "lines": 9
            },
            {
              "file": "src/views/AddressManage/router.js",
              "lines": 9
            },
            {
              "file": "src/views/AddressManage/images/circle_icon@2x.png",
              "lines": 8
            },
            {
              "file": "src/views/AddressManage/images/circle_y_icon@2x.png",
              "lines": 7
            },
            {
              "file": "src/views/AddressManage/images/compile_icon@2x.png",
              "lines": 5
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
        "label": "收货人姓名",
        "type": "input"
      },
      {
        "key": "f_2",
        "label": "联系号码",
        "type": "input"
      },
      {
        "key": "f_3",
        "label": "详细地址",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "f_1",
        "label": "收货人姓名",
        "type": "input"
      },
      {
        "key": "f_2",
        "label": "联系号码",
        "type": "input"
      },
      {
        "key": "f_3",
        "label": "详细地址",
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
        "file": "src/views/AddAddress/index.vue",
        "lines": 332
      },
      {
        "file": "src/views/AddAddress/images/circle_icon@2x.png",
        "lines": 8
      },
      {
        "file": "src/views/AddAddress/router.js",
        "lines": 8
      },
      {
        "file": "src/views/AddAddress/images/circle_y_icon@2x.png",
        "lines": 7
      },
      {
        "file": "src/views/AddressManage/index.vue",
        "lines": 132
      },
      {
        "file": "src/views/AddressManage/images/delete2_icon@2x.png",
        "lines": 9
      },
      {
        "file": "src/views/AddressManage/router.js",
        "lines": 9
      },
      {
        "file": "src/views/AddressManage/images/circle_icon@2x.png",
        "lines": 8
      },
      {
        "file": "src/views/AddressManage/images/circle_y_icon@2x.png",
        "lines": 7
      },
      {
        "file": "src/views/AddressManage/images/compile_icon@2x.png",
        "lines": 5
      }
    ],
    "confidence": 0.3,
    "aliases": [
      {
        "key": "fyhwechat::src/views/AddressManage",
        "name": "src/views/AddressManage",
        "label": "AddressManage",
        "path": "/address-manage",
        "dir": "src/views/AddressManage",
        "modules": 1
      },
      {
        "key": "fyhwechat::add-address/:id",
        "name": "add-address/:id",
        "label": "add-address/:id",
        "path": "/add-address",
        "dir": "",
        "modules": 0
      }
    ],
    "family": "address",
    "familyLabel": "地址管理"
  },
  {
    "key": "fyhwechat::src/views/ArticleInfo",
    "label": "资讯内容",
    "name": "资讯内容",
    "page": {
      "path": "/articlepage",
      "rawPath": "/articlepage",
      "name": "ArticlePage",
      "kind": "form",
      "dir": "src/views/ArticlePage",
      "from": "dir",
      "content": {
        "labels": [
          "法缘汇",
          "请输入关键字搜索",
          "暂无法讯"
        ],
        "stateKeys": [
          "detail",
          "fav",
          "loading",
          "focus",
          "title",
          "goods_class_id",
          "articleList",
          "params",
          "page",
          "current_page",
          "per_page",
          "total"
        ],
        "actions": [
          "saveToken"
        ],
        "enums": [],
        "actionFns": [],
        "components": []
      }
    },
    "modules": [
      {
        "name": "ArticleInfo",
        "label": "ArticleInfo",
        "dir": "src/views/ArticleInfo",
        "type": "功能目录",
        "file": "src/views/ArticleInfo/index.vue",
        "lines": 94,
        "fileCount": 2,
        "empty": "",
        "pattern": "detail",
        "patternLabel": "详情页",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "articleInfo"
          ],
          "imports": [
            "mint-ui"
          ],
          "elements": [
            "app-layout",
            "app-main"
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
              "file": "src/views/ArticleInfo/index.vue",
              "lines": 94
            },
            {
              "file": "src/views/ArticleInfo/router.js",
              "lines": 8
            }
          ]
        }
      },
      {
        "name": "ArticlePage",
        "label": "ArticlePage",
        "dir": "src/views/ArticlePage",
        "type": "功能目录",
        "file": "src/views/ArticlePage/index.vue",
        "lines": 172,
        "fileCount": 2,
        "empty": "",
        "pattern": "form-editor",
        "patternLabel": "表单编辑",
        "confidence": 0.3,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "articlePage"
          ],
          "imports": [],
          "elements": [
            "app-layout",
            "app-header",
            "app-main",
            "better-scroll",
            "empty-view"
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
              "file": "src/views/ArticlePage/index.vue",
              "lines": 172
            },
            {
              "file": "src/views/ArticlePage/router.js",
              "lines": 10
            },
            {
              "file": "src/views/ArticlePage/images/browse_icon@2x.png",
              "lines": 5
            }
          ]
        }
      }
    ],
    "pattern": "form-editor",
    "patternLabel": "表单编辑",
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
        "file": "src/views/ArticleInfo/index.vue",
        "lines": 94
      },
      {
        "file": "src/views/ArticleInfo/router.js",
        "lines": 8
      },
      {
        "file": "src/views/ArticlePage/index.vue",
        "lines": 172
      },
      {
        "file": "src/views/ArticlePage/router.js",
        "lines": 10
      },
      {
        "file": "src/views/ArticlePage/images/browse_icon@2x.png",
        "lines": 5
      }
    ],
    "confidence": 0,
    "aliases": [
      {
        "key": "fyhwechat::src/views/ArticlePage",
        "name": "src/views/ArticlePage",
        "label": "ArticlePage",
        "path": "/articlepage",
        "dir": "src/views/ArticlePage",
        "modules": 1
      },
      {
        "key": "fyhwechat::article-info/:id",
        "name": "article-info/:id",
        "label": "article-info/:id",
        "path": "/article-info",
        "dir": "",
        "modules": 0
      }
    ],
    "family": "news",
    "familyLabel": "资讯内容"
  },
  {
    "key": "fyhwechat::src/views/Cart",
    "label": "Cart",
    "name": "src/views/Cart",
    "page": {
      "path": "/cart",
      "rawPath": "/cart",
      "name": "Cart",
      "kind": "cart",
      "dir": "src/views/Cart",
      "from": "route",
      "content": {
        "labels": [
          "全选",
          "删除",
          "去结算",
          "暂未加入法物"
        ],
        "stateKeys": [
          "loading",
          "lists",
          "allSelect"
        ],
        "actions": [],
        "enums": [],
        "actionFns": [],
        "components": [
          {
            "name": "InputNumber",
            "from": "../../components/InputNumber"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "Cart",
        "label": "Cart",
        "dir": "src/views/Cart",
        "type": "功能目录",
        "file": "src/views/Cart/index.vue",
        "lines": 230,
        "fileCount": 2,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "index"
          ],
          "imports": [
            "mint-ui"
          ],
          "elements": [
            "app-layout",
            "app-main",
            "input-number",
            "empty-view",
            "app-footer"
          ],
          "props": [],
          "state": [
            "loading",
            "lists",
            "allSelect"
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
              "file": "src/views/Cart/index.vue",
              "lines": 230
            },
            {
              "file": "src/views/Cart/router.js",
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
        "file": "src/views/Cart/index.vue",
        "lines": 230
      },
      {
        "file": "src/views/Cart/router.js",
        "lines": 8
      }
    ],
    "confidence": 0,
    "aliases": []
  },
  {
    "key": "fyhwechat::src/views/GoodsItem",
    "label": "商品",
    "name": "商品",
    "page": {
      "path": "/goods",
      "rawPath": "/goods",
      "name": "GoodsItem",
      "kind": "detail",
      "dir": "src/views/GoodsItem",
      "from": "route",
      "content": {
        "labels": [
          "默认装藏一年后发货",
          "选择规格",
          "图文详情",
          "购买数量",
          "加入购物车",
          "立即迎请",
          "确定",
          "请输入寺庙名称",
          "暂无商品",
          "订单支付成功",
          "查看订单",
          "返回首页",
          "法物推荐"
        ],
        "stateKeys": [
          "goods",
          "spec",
          "specPrice",
          "number",
          "fav",
          "specShow",
          "specStr",
          "specOk",
          "clickBtn",
          "loading",
          "focus",
          "classList",
          "classIndex",
          "classShow",
          "lists",
          "params",
          "title",
          "page",
          "goods_class_id",
          "current_page",
          "per_page",
          "total",
          "images"
        ],
        "actions": [
          "saveToken"
        ],
        "enums": [],
        "actionFns": [],
        "components": [
          {
            "name": "InputNumber",
            "from": "../../components/InputNumber"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "GoodsItem",
        "label": "GoodsItem",
        "dir": "src/views/GoodsItem",
        "type": "功能目录",
        "file": "src/views/GoodsItem/index.vue",
        "lines": 415,
        "fileCount": 2,
        "empty": "",
        "pattern": "detail",
        "patternLabel": "详情页",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [],
          "elements": [
            "app-layout",
            "app-main",
            "input-number"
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
              "file": "src/views/GoodsItem/index.vue",
              "lines": 415
            },
            {
              "file": "src/views/GoodsItem/router.js",
              "lines": 8
            }
          ]
        }
      },
      {
        "name": "GoodsPage",
        "label": "GoodsPage",
        "dir": "src/views/GoodsPage",
        "type": "功能目录",
        "file": "src/views/GoodsPage/index.vue",
        "lines": 294,
        "fileCount": 2,
        "empty": "",
        "pattern": "form-editor",
        "patternLabel": "表单编辑",
        "confidence": 0.3,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [],
          "elements": [
            "app-layout",
            "app-header",
            "app-main",
            "better-scroll"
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
              "file": "src/views/GoodsPage/index.vue",
              "lines": 294
            },
            {
              "file": "src/views/GoodsPage/images/total1_icon@2x.png",
              "lines": 15
            },
            {
              "file": "src/views/GoodsPage/router.js",
              "lines": 10
            }
          ]
        }
      },
      {
        "name": "GoodsSuccess",
        "label": "GoodsSuccess",
        "dir": "src/views/GoodsSuccess",
        "type": "功能目录",
        "file": "src/views/GoodsSuccess/index.vue",
        "lines": 137,
        "fileCount": 2,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "goodsSuccess"
          ],
          "imports": [],
          "elements": [
            "app-layout",
            "app-main"
          ],
          "props": [],
          "state": [
            "images",
            "lists"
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
              "file": "src/views/GoodsSuccess/images/picture3@2x.png",
              "lines": 234
            },
            {
              "file": "src/views/GoodsSuccess/index.vue",
              "lines": 137
            },
            {
              "file": "src/views/GoodsSuccess/router.js",
              "lines": 7
            },
            {
              "file": "src/views/GoodsSuccess/images/decorate@2x.png",
              "lines": 5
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
        "file": "src/views/GoodsItem/index.vue",
        "lines": 415
      },
      {
        "file": "src/views/GoodsItem/router.js",
        "lines": 8
      },
      {
        "file": "src/views/GoodsPage/index.vue",
        "lines": 294
      },
      {
        "file": "src/views/GoodsPage/images/total1_icon@2x.png",
        "lines": 15
      },
      {
        "file": "src/views/GoodsPage/router.js",
        "lines": 10
      },
      {
        "file": "src/views/GoodsSuccess/images/picture3@2x.png",
        "lines": 234
      },
      {
        "file": "src/views/GoodsSuccess/index.vue",
        "lines": 137
      },
      {
        "file": "src/views/GoodsSuccess/router.js",
        "lines": 7
      },
      {
        "file": "src/views/GoodsSuccess/images/decorate@2x.png",
        "lines": 5
      }
    ],
    "confidence": 0,
    "aliases": [
      {
        "key": "fyhwechat::src/views/GoodsPage",
        "name": "src/views/GoodsPage",
        "label": "GoodsPage",
        "path": "/goodspage",
        "dir": "src/views/GoodsPage",
        "modules": 1
      },
      {
        "key": "fyhwechat::src/views/GoodsSuccess",
        "name": "src/views/GoodsSuccess",
        "label": "GoodsSuccess",
        "path": "/goodssuccess",
        "dir": "src/views/GoodsSuccess",
        "modules": 1
      },
      {
        "key": "fyhwechat::goods-item/:id",
        "name": "goods-item/:id",
        "label": "goods-item/:id",
        "path": "/goods-item",
        "dir": "",
        "modules": 0
      },
      {
        "key": "fyhwechat::goods-success/:id",
        "name": "goods-success/:id",
        "label": "goods-success/:id",
        "path": "/goods-success",
        "dir": "",
        "modules": 0
      }
    ],
    "family": "product",
    "familyLabel": "商品"
  },
  {
    "key": "fyhwechat::src/views/GoodsOrder",
    "label": "订单",
    "name": "订单",
    "page": {
      "path": "/orderinfo",
      "rawPath": "/orderinfo",
      "name": "OrderInfo",
      "kind": "order",
      "dir": "src/views/OrderInfo",
      "from": "dir",
      "content": {
        "labels": [
          "默认",
          "商品列表",
          "即时发货",
          "开具发票",
          "发票抬头",
          "识别号",
          "特别注意：此平台因商品特殊性概不退换，请谨慎购买。",
          "请输入发票抬头",
          "请输入纳税人识别号",
          "你还没有订单",
          "暂时没有待支付的订单",
          "暂时没有待收货的订单",
          "暂时没有已收货的订单",
          "选择供灯大小",
          "选择供灯时长",
          "其他时长",
          "选择供灯位置",
          "祈福人姓名",
          "收福人姓名",
          "短信收福人",
          "祈福语",
          "更多",
          "合计",
          "确认付款",
          "选填姓名",
          "寿比南山、福如东海、长寿百岁",
          "冠名文字",
          "LED显示",
          "特别注意：由于微信官方单日支付限额，所以该笔订单分3次支付，平均每次支付6666元。",
          "请输入要冠名的名字，最多15个字",
          "请输入LED显示的文字，最多25个字",
          "祈福人：",
          "祈福语：",
          "供灯数量：",
          "供灯时间：",
          "供灯位置：",
          "供灯开始时间：",
          "供灯结束时间："
        ],
        "stateKeys": [
          "tab",
          "title",
          "key",
          "goods",
          "address",
          "immediate",
          "receipt",
          "selectIndex",
          "invoice_title",
          "invoice_code",
          "mobile",
          "totalPrice",
          "allOrderList",
          "orderList1",
          "orderList2",
          "orderList3",
          "params",
          "allPage",
          "page1",
          "page2",
          "page3",
          "current_page",
          "per_page",
          "total",
          "allPageType",
          "pageType1",
          "pageType2",
          "pageType3",
          "loadingAll",
          "loading1",
          "loading2",
          "loading3",
          "id",
          "temple",
          "templeRunner",
          "ledType",
          "ledTime",
          "prayList",
          "ledIndex",
          "timeIndex"
        ],
        "actions": [
          "LEDCODE"
        ],
        "enums": [],
        "actionFns": [
          "getOrderInfo",
          "toPay",
          "loadView",
          "reloadView_1",
          "reloadView1",
          "reloadView2",
          "reloadView3",
          "handleTab",
          "getOrderList",
          "handleRemindDelivery",
          "handlePay",
          "handleCancelPay",
          "handelCheckLogistics",
          "handleDelivery",
          "reLoadPage",
          "pullingUpAll",
          "pullingUp1",
          "pullingUp2",
          "pullingUp3"
        ],
        "components": [
          {
            "name": "OrderFooter",
            "from": "../../components/OrderFooter"
          },
          {
            "name": "orderCell",
            "from": "../../components/OrderCell/index"
          },
          {
            "name": "InputNumber",
            "from": "../../components/InputNumber"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "GoodsOrder",
        "label": "订单管理",
        "dir": "src/views/GoodsOrder",
        "type": "功能目录",
        "file": "src/views/GoodsOrder/index.vue",
        "lines": 304,
        "fileCount": 2,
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
            "app-layout",
            "app-main"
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
              "file": "src/views/GoodsOrder/index.vue",
              "lines": 304
            },
            {
              "file": "src/views/GoodsOrder/images/addition1_icon@2x.png",
              "lines": 14
            },
            {
              "file": "src/views/GoodsOrder/images/close_icon@2x.png",
              "lines": 12
            },
            {
              "file": "src/views/GoodsOrder/images/open_icon@2x.png",
              "lines": 11
            },
            {
              "file": "src/views/GoodsOrder/images/stamp_b_icon@2x.png",
              "lines": 11
            },
            {
              "file": "src/views/GoodsOrder/router.js",
              "lines": 8
            }
          ]
        }
      },
      {
        "name": "MyOrder",
        "label": "订单管理",
        "dir": "src/views/MyOrder",
        "type": "功能目录",
        "file": "src/views/MyOrder/index.vue",
        "lines": 426,
        "fileCount": 2,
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
            "app-layout",
            "app-header",
            "app-main",
            "better-scroll",
            "order-cell",
            "empty-view"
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
              "file": "src/views/MyOrder/index.vue",
              "lines": 426
            },
            {
              "file": "src/views/MyOrder/router.js",
              "lines": 8
            }
          ]
        }
      },
      {
        "name": "OrderInfo",
        "label": "订单管理",
        "dir": "src/views/OrderInfo",
        "type": "功能目录",
        "file": "src/views/OrderInfo/index.vue",
        "lines": 644,
        "fileCount": 2,
        "empty": "",
        "pattern": "detail",
        "patternLabel": "详情页",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [],
          "elements": [
            "app-layout",
            "app-main",
            "input-number"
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
              "file": "src/views/OrderInfo/index.vue",
              "lines": 644
            },
            {
              "file": "src/views/OrderInfo/router.js",
              "lines": 23
            },
            {
              "file": "src/views/OrderInfo/images/stamp_b_icon@3x.png",
              "lines": 20
            },
            {
              "file": "src/views/OrderInfo/images/stamp_b_icon@2x.png",
              "lines": 11
            },
            {
              "file": "src/views/OrderInfo/images/compile_icon@2x.png",
              "lines": 9
            },
            {
              "file": "src/views/OrderInfo/images/compile_icon@3x.png",
              "lines": 9
            },
            {
              "file": "src/views/OrderInfo/images/stamp_b_icon.png",
              "lines": 7
            },
            {
              "file": "src/views/OrderInfo/images/compile_icon.png",
              "lines": 6
            },
            {
              "file": "src/views/OrderInfo/images/increase_icon@3x.png",
              "lines": 6
            },
            {
              "file": "src/views/OrderInfo/images/next_icon@3x.png",
              "lines": 6
            },
            {
              "file": "src/views/OrderInfo/images/reduce_icon@2x.png",
              "lines": 6
            },
            {
              "file": "src/views/OrderInfo/images/next_icon.png",
              "lines": 4
            },
            {
              "file": "src/views/OrderInfo/images/next_icon@2x.png",
              "lines": 4
            },
            {
              "file": "src/views/OrderInfo/images/increase_icon.png",
              "lines": 3
            },
            {
              "file": "src/views/OrderInfo/images/increase_icon@2x.png",
              "lines": 3
            },
            {
              "file": "src/views/OrderInfo/images/reduce_icon.png",
              "lines": 3
            },
            {
              "file": "src/views/OrderInfo/images/reduce_icon@3x.png",
              "lines": 3
            }
          ]
        }
      },
      {
        "name": "OrderList",
        "label": "列表页",
        "dir": "src/views/OrderList",
        "type": "功能目录",
        "file": "src/views/OrderList/index.vue",
        "lines": 18,
        "fileCount": 2,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "orderList"
          ],
          "imports": [],
          "elements": [
            "app-layout",
            "app-header",
            "app-main"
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
              "file": "src/views/OrderList/index.vue",
              "lines": 18
            },
            {
              "file": "src/views/OrderList/router.js",
              "lines": 7
            }
          ]
        }
      },
      {
        "name": "OrderNaming",
        "label": "订单管理",
        "dir": "src/views/OrderNaming",
        "type": "功能目录",
        "file": "src/views/OrderNaming/index.vue",
        "lines": 189,
        "fileCount": 2,
        "empty": "",
        "pattern": "form-editor",
        "patternLabel": "表单编辑",
        "confidence": 0.3,
        "columnCount": 0,
        "fieldCount": 2,
        "profile": {
          "exports": [
            "orderNaming"
          ],
          "imports": [
            "vuex",
            "mint-ui"
          ],
          "elements": [
            "app-layout",
            "app-main",
            "app-footer",
            "order-footer"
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
              "file": "src/views/OrderNaming/index.vue",
              "lines": 189
            },
            {
              "file": "src/views/OrderNaming/router.js",
              "lines": 8
            }
          ]
        }
      },
      {
        "name": "TempleOrder",
        "label": "订单管理",
        "dir": "src/views/TempleOrder",
        "type": "功能目录",
        "file": "src/views/TempleOrder/index.vue",
        "lines": 198,
        "fileCount": 2,
        "empty": "",
        "pattern": "detail",
        "patternLabel": "详情页",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "templeOrder"
          ],
          "imports": [
            "mint-ui"
          ],
          "elements": [
            "app-layout",
            "app-main"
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
              "file": "src/views/TempleOrder/index.vue",
              "lines": 198
            },
            {
              "file": "src/views/TempleOrder/router.js",
              "lines": 8
            }
          ]
        }
      }
    ],
    "pattern": "detail",
    "patternLabel": "详情页",
    "columns": [],
    "fields": [
      {
        "key": "f_1",
        "label": "要冠名的名字，最多15个字",
        "type": "input"
      },
      {
        "key": "f_2",
        "label": "LED显示的文字，最多25个字",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "f_1",
        "label": "要冠名的名字，最多15个字",
        "type": "input"
      },
      {
        "key": "f_2",
        "label": "LED显示的文字，最多25个字",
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
        "file": "src/views/GoodsOrder/index.vue",
        "lines": 304
      },
      {
        "file": "src/views/GoodsOrder/images/addition1_icon@2x.png",
        "lines": 14
      },
      {
        "file": "src/views/GoodsOrder/images/close_icon@2x.png",
        "lines": 12
      },
      {
        "file": "src/views/GoodsOrder/images/open_icon@2x.png",
        "lines": 11
      },
      {
        "file": "src/views/GoodsOrder/images/stamp_b_icon@2x.png",
        "lines": 11
      },
      {
        "file": "src/views/GoodsOrder/router.js",
        "lines": 8
      },
      {
        "file": "src/views/MyOrder/index.vue",
        "lines": 426
      },
      {
        "file": "src/views/MyOrder/router.js",
        "lines": 8
      },
      {
        "file": "src/views/OrderInfo/index.vue",
        "lines": 644
      },
      {
        "file": "src/views/OrderInfo/router.js",
        "lines": 23
      },
      {
        "file": "src/views/OrderInfo/images/stamp_b_icon@3x.png",
        "lines": 20
      },
      {
        "file": "src/views/OrderInfo/images/stamp_b_icon@2x.png",
        "lines": 11
      },
      {
        "file": "src/views/OrderInfo/images/compile_icon@2x.png",
        "lines": 9
      },
      {
        "file": "src/views/OrderInfo/images/compile_icon@3x.png",
        "lines": 9
      },
      {
        "file": "src/views/OrderInfo/images/stamp_b_icon.png",
        "lines": 7
      },
      {
        "file": "src/views/OrderInfo/images/compile_icon.png",
        "lines": 6
      },
      {
        "file": "src/views/OrderInfo/images/increase_icon@3x.png",
        "lines": 6
      },
      {
        "file": "src/views/OrderInfo/images/next_icon@3x.png",
        "lines": 6
      },
      {
        "file": "src/views/OrderInfo/images/reduce_icon@2x.png",
        "lines": 6
      },
      {
        "file": "src/views/OrderInfo/images/next_icon.png",
        "lines": 4
      },
      {
        "file": "src/views/OrderInfo/images/next_icon@2x.png",
        "lines": 4
      },
      {
        "file": "src/views/OrderInfo/images/increase_icon.png",
        "lines": 3
      },
      {
        "file": "src/views/OrderInfo/images/increase_icon@2x.png",
        "lines": 3
      },
      {
        "file": "src/views/OrderInfo/images/reduce_icon.png",
        "lines": 3
      },
      {
        "file": "src/views/OrderInfo/images/reduce_icon@3x.png",
        "lines": 3
      },
      {
        "file": "src/views/OrderList/index.vue",
        "lines": 18
      },
      {
        "file": "src/views/OrderList/router.js",
        "lines": 7
      },
      {
        "file": "src/views/OrderNaming/index.vue",
        "lines": 189
      },
      {
        "file": "src/views/OrderNaming/router.js",
        "lines": 8
      },
      {
        "file": "src/views/TempleOrder/index.vue",
        "lines": 198
      },
      {
        "file": "src/views/TempleOrder/router.js",
        "lines": 8
      }
    ],
    "confidence": 0,
    "aliases": [
      {
        "key": "fyhwechat::src/views/MyOrder",
        "name": "src/views/MyOrder",
        "label": "MyOrder",
        "path": "/myorder",
        "dir": "src/views/MyOrder",
        "modules": 1
      },
      {
        "key": "fyhwechat::src/views/OrderInfo",
        "name": "src/views/OrderInfo",
        "label": "OrderInfo",
        "path": "/orderinfo",
        "dir": "src/views/OrderInfo",
        "modules": 1
      },
      {
        "key": "fyhwechat::src/views/OrderList",
        "name": "src/views/OrderList",
        "label": "OrderList",
        "path": "/orderlist",
        "dir": "src/views/OrderList",
        "modules": 1
      },
      {
        "key": "fyhwechat::src/views/OrderNaming",
        "name": "src/views/OrderNaming",
        "label": "OrderNaming",
        "path": "/ordernaming",
        "dir": "src/views/OrderNaming",
        "modules": 1
      },
      {
        "key": "fyhwechat::src/views/TempleOrder",
        "name": "src/views/TempleOrder",
        "label": "TempleOrder",
        "path": "/templeorder",
        "dir": "src/views/TempleOrder",
        "modules": 1
      },
      {
        "key": "fyhwechat::my-order/:type",
        "name": "my-order/:type",
        "label": "my-order/:type",
        "path": "/my-order",
        "dir": "",
        "modules": 0
      },
      {
        "key": "fyhwechat::naming-success/:order_sn",
        "name": "naming-success/:order_sn",
        "label": "naming-success/:order_sn",
        "path": "/naming-success",
        "dir": "",
        "modules": 0
      },
      {
        "key": "fyhwechat::order-info/:id",
        "name": "order-info/:id",
        "label": "order-info/:id",
        "path": "/order-info",
        "dir": "",
        "modules": 0
      },
      {
        "key": "fyhwechat::order-list/:type",
        "name": "order-list/:type",
        "label": "order-list/:type",
        "path": "/order-list",
        "dir": "",
        "modules": 0
      },
      {
        "key": "fyhwechat::order-naming/:id",
        "name": "order-naming/:id",
        "label": "order-naming/:id",
        "path": "/order-naming",
        "dir": "",
        "modules": 0
      },
      {
        "key": "fyhwechat::pay-success/:order_id",
        "name": "pay-success/:order_id",
        "label": "pay-success/:order_id",
        "path": "/pay-success",
        "dir": "",
        "modules": 0
      },
      {
        "key": "fyhwechat::temple-order/:id",
        "name": "temple-order/:id",
        "label": "temple-order/:id",
        "path": "/temple-order",
        "dir": "",
        "modules": 0
      }
    ],
    "family": "order",
    "familyLabel": "订单"
  },
  {
    "key": "fyhwechat::src/views/LogisticsInfo",
    "label": "LogisticsInfo",
    "name": "src/views/LogisticsInfo",
    "page": {
      "path": "/logistics-info",
      "rawPath": "/logistics-info",
      "name": "LogisticsInfo",
      "kind": "detail",
      "dir": "src/views/LogisticsInfo",
      "from": "route",
      "content": {
        "labels": [
          "运输中"
        ],
        "stateKeys": [
          "orderDetail",
          "id",
          "statusName",
          "time",
          "content",
          "img",
          "name",
          "price",
          "num",
          "status",
          "index",
          "infoList"
        ],
        "actions": [],
        "enums": [],
        "actionFns": [
          "getLogisticsInfo"
        ],
        "components": []
      }
    },
    "modules": [
      {
        "name": "LogisticsInfo",
        "label": "日志",
        "dir": "src/views/LogisticsInfo",
        "type": "功能目录",
        "file": "src/views/LogisticsInfo/index.vue",
        "lines": 192,
        "fileCount": 2,
        "empty": "",
        "pattern": "detail",
        "patternLabel": "详情页",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "logisticsInfo"
          ],
          "imports": [],
          "elements": [
            "app-layout",
            "app-main"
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
              "file": "src/views/LogisticsInfo/index.vue",
              "lines": 192
            },
            {
              "file": "src/views/LogisticsInfo/router.js",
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
        "file": "src/views/LogisticsInfo/index.vue",
        "lines": 192
      },
      {
        "file": "src/views/LogisticsInfo/router.js",
        "lines": 8
      }
    ],
    "confidence": 0,
    "aliases": []
  },
  {
    "key": "fyhwechat::src/views/MyCoupon",
    "label": "MyCoupon",
    "name": "src/views/MyCoupon",
    "page": {
      "path": "/my-coupon",
      "rawPath": "/my-coupon",
      "name": "MyCoupon",
      "kind": "account",
      "dir": "src/views/MyCoupon",
      "from": "route",
      "content": {
        "labels": [
          "供灯",
          "确定",
          "暂无优惠券",
          "请输入祈福人姓名",
          "请输入祈福语"
        ],
        "stateKeys": [
          "tab",
          "title",
          "key",
          "selectIndex",
          "unusedCouponList",
          "usedCouponList",
          "expireCouponList",
          "params",
          "unusedPage",
          "usedPage",
          "expirePage",
          "current_page",
          "per_page",
          "total",
          "goToUseCoupon",
          "pray_content",
          "pray_name",
          "coupon_id",
          "loading1",
          "loading2",
          "loading3",
          "loading4"
        ],
        "actions": [],
        "enums": [],
        "actionFns": [
          "handleTab",
          "getCouponUnused",
          "getCouponUsed",
          "getCouponExpire",
          "pullingUp1",
          "pullingUp2",
          "pullingUp3",
          "handleUseCoupon",
          "handelConfirm"
        ],
        "components": [
          {
            "name": "CouponItem",
            "from": "../../components/CouponItem"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "MyCoupon",
        "label": "MyCoupon",
        "dir": "src/views/MyCoupon",
        "type": "功能目录",
        "file": "src/views/MyCoupon/index.vue",
        "lines": 326,
        "fileCount": 2,
        "empty": "",
        "pattern": "form-editor",
        "patternLabel": "表单编辑",
        "confidence": 0.3,
        "columnCount": 0,
        "fieldCount": 1,
        "profile": {
          "exports": [],
          "imports": [],
          "elements": [
            "app-layout",
            "app-header",
            "app-main",
            "better-scroll",
            "coupon-item",
            "empty-view"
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
              "file": "src/views/MyCoupon/index.vue",
              "lines": 326
            },
            {
              "file": "src/views/MyCoupon/router.js",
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
        "label": "祈福人姓名",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "f_1",
        "label": "祈福人姓名",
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
        "file": "src/views/MyCoupon/index.vue",
        "lines": 326
      },
      {
        "file": "src/views/MyCoupon/router.js",
        "lines": 8
      }
    ],
    "confidence": 0.3,
    "aliases": []
  },
  {
    "key": "fyhwechat::src/views/PaySuccess",
    "label": "PaySuccess",
    "name": "src/views/PaySuccess",
    "page": {
      "path": "/paysuccess",
      "rawPath": "/paysuccess",
      "name": "PaySuccess",
      "kind": "order",
      "dir": "src/views/PaySuccess",
      "from": "dir",
      "content": {
        "labels": [
          "支付成功",
          "祈愿灯已为您点亮",
          "分享",
          "查看供灯",
          "返回首页"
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
        "name": "PaySuccess",
        "label": "PaySuccess",
        "dir": "src/views/PaySuccess",
        "type": "功能目录",
        "file": "src/views/PaySuccess/index.vue",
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
            "paySuccess"
          ],
          "imports": [],
          "elements": [
            "app-layout",
            "app-main"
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
              "file": "src/views/PaySuccess/index.vue",
              "lines": 58
            },
            {
              "file": "src/views/PaySuccess/router.js",
              "lines": 7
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
        "file": "src/views/PaySuccess/index.vue",
        "lines": 58
      },
      {
        "file": "src/views/PaySuccess/router.js",
        "lines": 7
      }
    ],
    "confidence": 0,
    "aliases": []
  },
  {
    "key": "fyhwechat::src/views/Feedback",
    "label": "Feedback",
    "name": "src/views/Feedback",
    "page": {
      "path": "/feedback",
      "rawPath": "/feedback",
      "name": "Feedback",
      "kind": "form",
      "dir": "src/views/Feedback",
      "from": "route",
      "content": {
        "labels": [
          "提 交",
          "请留下您的宝贵意见和建议，我们将努力改进"
        ],
        "stateKeys": [
          "params",
          "content",
          "phone"
        ],
        "actions": [],
        "enums": [],
        "actionFns": [],
        "components": []
      }
    },
    "modules": [
      {
        "name": "Feedback",
        "label": "Feedback",
        "dir": "src/views/Feedback",
        "type": "功能目录",
        "file": "src/views/Feedback/index.vue",
        "lines": 81,
        "fileCount": 2,
        "empty": "",
        "pattern": "form-editor",
        "patternLabel": "表单编辑",
        "confidence": 0.3,
        "columnCount": 0,
        "fieldCount": 2,
        "profile": {
          "exports": [
            "feedback"
          ],
          "imports": [
            "mint-ui"
          ],
          "elements": [
            "app-layout",
            "app-main"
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
              "file": "src/views/Feedback/index.vue",
              "lines": 81
            },
            {
              "file": "src/views/Feedback/router.js",
              "lines": 7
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
        "label": "请留下您的宝贵意见和建议，我们将努力改进",
        "type": "input"
      },
      {
        "key": "f_2",
        "label": "请留下您的手机号码，以便我们回复您",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "f_1",
        "label": "请留下您的宝贵意见和建议，我们将努力改进",
        "type": "input"
      },
      {
        "key": "f_2",
        "label": "请留下您的手机号码，以便我们回复您",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [],
    "profile": {
      "exports": [
        "feedback"
      ],
      "imports": [
        "mint-ui"
      ],
      "elements": [
        "app-layout",
        "app-main"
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
        "file": "src/views/Feedback/index.vue",
        "lines": 81
      },
      {
        "file": "src/views/Feedback/router.js",
        "lines": 7
      }
    ],
    "confidence": 0.3
  },
  {
    "key": "fyhwechat::src/views/FXDetail",
    "label": "FXDetail",
    "name": "src/views/FXDetail",
    "page": {
      "path": "/fxdetail",
      "rawPath": "/fxdetail",
      "name": "FXDetail",
      "kind": "detail",
      "dir": "src/views/FXDetail",
      "from": "dir",
      "content": {
        "labels": [
          "揭秘佛陀十大弟子个个都是旷世奇才啊 都是旷世奇才",
          "法缘汇",
          "昨天",
          "浏览1546"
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
        "name": "FXDetail",
        "label": "详情页",
        "dir": "src/views/FXDetail",
        "type": "功能目录",
        "file": "src/views/FXDetail/index.vue",
        "lines": 48,
        "fileCount": 2,
        "empty": "",
        "pattern": "detail",
        "patternLabel": "详情页",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "fxDetail"
          ],
          "imports": [],
          "elements": [
            "app-layout",
            "app-main"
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
              "file": "src/views/FXDetail/index.vue",
              "lines": 48
            },
            {
              "file": "src/views/FXDetail/router.js",
              "lines": 7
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
        "fxDetail"
      ],
      "imports": [],
      "elements": [
        "app-layout",
        "app-main"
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
        "file": "src/views/FXDetail/index.vue",
        "lines": 48
      },
      {
        "file": "src/views/FXDetail/router.js",
        "lines": 7
      }
    ],
    "confidence": 0
  },
  {
    "key": "fyhwechat::src/views/HomePage",
    "label": "HomePage",
    "name": "src/views/HomePage",
    "page": {
      "path": "/homepage",
      "rawPath": "/homepage",
      "name": "HomePage",
      "kind": "home",
      "dir": "src/views/HomePage",
      "from": "dir",
      "content": {
        "labels": [
          "文档统计",
          "更多",
          "系统消息",
          "[系统消息]",
          "有新的待初审制度规范",
          "待办任务",
          "待阅消息",
          "我的关注"
        ],
        "stateKeys": [
          "loading",
          "tableHeight",
          "dateTime",
          "screenWidth",
          "attention",
          "UnhandleTaskSearch",
          "page",
          "size",
          "total"
        ],
        "actions": [],
        "enums": [],
        "actionFns": [
          "routePush",
          "attentionSearch",
          "TaskSearch",
          "handleSetLineChartData",
          "filterType",
          "getVirtulData",
          "getEcharts"
        ],
        "components": [
          {
            "name": "el-row",
            "from": "vue-template"
          },
          {
            "name": "el-col",
            "from": "vue-template"
          },
          {
            "name": "el-card",
            "from": "vue-template"
          },
          {
            "name": "el-badge",
            "from": "vue-template"
          },
          {
            "name": "el-button",
            "from": "vue-template"
          },
          {
            "name": "PanelGroup",
            "from": "./components/PanelGroup"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "HomePage",
        "label": "HomePage",
        "dir": "src/views/HomePage",
        "type": "功能目录",
        "file": "src/views/HomePage/index.vue",
        "lines": 512,
        "fileCount": 2,
        "empty": "",
        "pattern": "form-editor",
        "patternLabel": "表单编辑",
        "confidence": 0.3,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [],
          "elements": [
            "app-layout",
            "app-header"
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
              "file": "src/views/HomePage/index.vue",
              "lines": 512
            },
            {
              "file": "src/views/HomePage/router.js",
              "lines": 10
            }
          ]
        }
      }
    ],
    "pattern": "form-editor",
    "patternLabel": "表单编辑",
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
      "elements": [
        "app-layout",
        "app-header"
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
        "file": "src/views/HomePage/index.vue",
        "lines": 512
      },
      {
        "file": "src/views/HomePage/router.js",
        "lines": 10
      }
    ],
    "confidence": 0.3
  },
  {
    "key": "fyhwechat::src/views/My",
    "label": "My",
    "name": "src/views/My",
    "page": {
      "path": "/my",
      "rawPath": "/my",
      "name": "My",
      "kind": "account",
      "dir": "src/views/My",
      "from": "route",
      "content": {
        "labels": [
          "我的冠名",
          "我的供灯",
          "我的收藏",
          "今天",
          "昨天",
          "上月",
          "近期供灯",
          "你还没有供灯哦",
          "去供灯",
          "您的供灯已到期，",
          "继续供灯",
          "供灯位置",
          "我的优惠券",
          "更多",
          "我的法物",
          "全部订单",
          "待支付",
          "待发货",
          "待收货",
          "其他",
          "我的消息",
          "意见反馈",
          "扫码供灯"
        ],
        "stateKeys": [
          "couponList",
          "supply",
          "achievement",
          "user",
          "USER_IDENTITY",
          "article",
          "isCheckQrCode",
          "loading"
        ],
        "actions": [
          "saveToken"
        ],
        "enums": [],
        "actionFns": [
          "getBaseInfo",
          "supplyLastTime",
          "identity",
          "circleWidth",
          "percentage1",
          "percentage2",
          "percentage3"
        ],
        "components": [
          {
            "name": "CouponItem",
            "from": "../../components/CouponItem/index"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "My",
        "label": "My",
        "dir": "src/views/My",
        "type": "功能目录",
        "file": "src/views/My/index.vue",
        "lines": 485,
        "fileCount": 2,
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
            "app-layout",
            "app-main",
            "circle-css"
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
              "file": "src/views/My/index.vue",
              "lines": 485
            },
            {
              "file": "src/views/My/images/discountcoupon_btn@3x.png",
              "lines": 381
            },
            {
              "file": "src/views/My/images/discountcoupon_btn@2x.png",
              "lines": 259
            },
            {
              "file": "src/views/My/images/background3_icon@3x.png",
              "lines": 104
            },
            {
              "file": "src/views/My/images/background3_icon@2x.png",
              "lines": 101
            },
            {
              "file": "src/views/My/images/light5_icon@3x.png",
              "lines": 72
            },
            {
              "file": "src/views/My/images/light5_icon_n@2x.png",
              "lines": 48
            },
            {
              "file": "src/views/My/images/discountcoupon_btn.png",
              "lines": 44
            },
            {
              "file": "src/views/My/images/light5_icon@2x.png",
              "lines": 33
            },
            {
              "file": "src/views/My/images/light4_icon@3x.png",
              "lines": 30
            },
            {
              "file": "src/views/My/images/background3_icon.png",
              "lines": 26
            },
            {
              "file": "src/views/My/images/unpaid_icon@3x.png",
              "lines": 25
            },
            {
              "file": "src/views/My/images/feedback_icon@3x.png",
              "lines": 22
            },
            {
              "file": "src/views/My/images/naming_icon@3x.png",
              "lines": 22
            },
            {
              "file": "src/views/My/images/information_icon@2x.png",
              "lines": 21
            },
            {
              "file": "src/views/My/images/address_icon@3x.png",
              "lines": 19
            },
            {
              "file": "src/views/My/images/collect_icon@3x.png",
              "lines": 19
            },
            {
              "file": "src/views/My/images/receiving_icon@3x.png",
              "lines": 19
            },
            {
              "file": "src/views/My/images/consignment_icon@2x.png",
              "lines": 18
            },
            {
              "file": "src/views/My/images/information_icon@3x.png",
              "lines": 17
            },
            {
              "file": "src/views/My/images/naming_icon@2x.png",
              "lines": 16
            },
            {
              "file": "src/views/My/images/cellphone_icon@2x.png",
              "lines": 15
            },
            {
              "file": "src/views/My/images/receiving_icon@2x.png",
              "lines": 15
            },
            {
              "file": "src/views/My/images/light5_icon.png",
              "lines": 14
            },
            {
              "file": "src/views/My/images/light4_icon@2x.png",
              "lines": 13
            },
            {
              "file": "src/views/My/images/feedback_icon@2x.png",
              "lines": 12
            },
            {
              "file": "src/views/My/images/light4_icon.png",
              "lines": 12
            },
            {
              "file": "src/views/My/images/address_icon@2x.png",
              "lines": 11
            },
            {
              "file": "src/views/My/images/information_icon.png",
              "lines": 11
            },
            {
              "file": "src/views/My/images/Fill 1@3x.png",
              "lines": 10
            },
            {
              "file": "src/views/My/images/cellphone_icon@3x.png",
              "lines": 10
            },
            {
              "file": "src/views/My/images/consignment_icon@3x.png",
              "lines": 10
            },
            {
              "file": "src/views/My/images/unpaid_icon@2x.png",
              "lines": 10
            },
            {
              "file": "src/views/My/images/Fill1@2x.png",
              "lines": 9
            },
            {
              "file": "src/views/My/images/address_icon.png",
              "lines": 9
            },
            {
              "file": "src/views/My/images/collect_icon@2x.png",
              "lines": 9
            },
            {
              "file": "src/views/My/images/naming_icon.png",
              "lines": 9
            },
            {
              "file": "src/views/My/router.js",
              "lines": 8
            },
            {
              "file": "src/views/My/images/receiving_icon.png",
              "lines": 7
            },
            {
              "file": "src/views/My/images/Fill 1.png",
              "lines": 6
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
      "elements": [
        "app-layout",
        "app-main",
        "circle-css"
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
        "file": "src/views/My/index.vue",
        "lines": 485
      },
      {
        "file": "src/views/My/images/discountcoupon_btn@3x.png",
        "lines": 381
      },
      {
        "file": "src/views/My/images/discountcoupon_btn@2x.png",
        "lines": 259
      },
      {
        "file": "src/views/My/images/background3_icon@3x.png",
        "lines": 104
      },
      {
        "file": "src/views/My/images/background3_icon@2x.png",
        "lines": 101
      },
      {
        "file": "src/views/My/images/light5_icon@3x.png",
        "lines": 72
      },
      {
        "file": "src/views/My/images/light5_icon_n@2x.png",
        "lines": 48
      },
      {
        "file": "src/views/My/images/discountcoupon_btn.png",
        "lines": 44
      },
      {
        "file": "src/views/My/images/light5_icon@2x.png",
        "lines": 33
      },
      {
        "file": "src/views/My/images/light4_icon@3x.png",
        "lines": 30
      },
      {
        "file": "src/views/My/images/background3_icon.png",
        "lines": 26
      },
      {
        "file": "src/views/My/images/unpaid_icon@3x.png",
        "lines": 25
      },
      {
        "file": "src/views/My/images/feedback_icon@3x.png",
        "lines": 22
      },
      {
        "file": "src/views/My/images/naming_icon@3x.png",
        "lines": 22
      },
      {
        "file": "src/views/My/images/information_icon@2x.png",
        "lines": 21
      },
      {
        "file": "src/views/My/images/address_icon@3x.png",
        "lines": 19
      },
      {
        "file": "src/views/My/images/collect_icon@3x.png",
        "lines": 19
      },
      {
        "file": "src/views/My/images/receiving_icon@3x.png",
        "lines": 19
      },
      {
        "file": "src/views/My/images/consignment_icon@2x.png",
        "lines": 18
      },
      {
        "file": "src/views/My/images/information_icon@3x.png",
        "lines": 17
      },
      {
        "file": "src/views/My/images/naming_icon@2x.png",
        "lines": 16
      },
      {
        "file": "src/views/My/images/cellphone_icon@2x.png",
        "lines": 15
      },
      {
        "file": "src/views/My/images/receiving_icon@2x.png",
        "lines": 15
      },
      {
        "file": "src/views/My/images/light5_icon.png",
        "lines": 14
      },
      {
        "file": "src/views/My/images/light4_icon@2x.png",
        "lines": 13
      },
      {
        "file": "src/views/My/images/feedback_icon@2x.png",
        "lines": 12
      },
      {
        "file": "src/views/My/images/light4_icon.png",
        "lines": 12
      },
      {
        "file": "src/views/My/images/address_icon@2x.png",
        "lines": 11
      },
      {
        "file": "src/views/My/images/information_icon.png",
        "lines": 11
      },
      {
        "file": "src/views/My/images/Fill 1@3x.png",
        "lines": 10
      },
      {
        "file": "src/views/My/images/cellphone_icon@3x.png",
        "lines": 10
      },
      {
        "file": "src/views/My/images/consignment_icon@3x.png",
        "lines": 10
      },
      {
        "file": "src/views/My/images/unpaid_icon@2x.png",
        "lines": 10
      },
      {
        "file": "src/views/My/images/Fill1@2x.png",
        "lines": 9
      },
      {
        "file": "src/views/My/images/address_icon.png",
        "lines": 9
      },
      {
        "file": "src/views/My/images/collect_icon@2x.png",
        "lines": 9
      },
      {
        "file": "src/views/My/images/naming_icon.png",
        "lines": 9
      },
      {
        "file": "src/views/My/router.js",
        "lines": 8
      },
      {
        "file": "src/views/My/images/receiving_icon.png",
        "lines": 7
      },
      {
        "file": "src/views/My/images/Fill 1.png",
        "lines": 6
      }
    ],
    "confidence": 0
  },
  {
    "key": "fyhwechat::src/views/MyMessage",
    "label": "MyMessage",
    "name": "src/views/MyMessage",
    "page": {
      "path": "/my-message",
      "rawPath": "/my-message",
      "name": "MyMessage",
      "kind": "account",
      "dir": "src/views/MyMessage",
      "from": "route",
      "content": {
        "labels": [
          "暂无消息"
        ],
        "stateKeys": [
          "tab",
          "title",
          "key",
          "selectIndex",
          "templeMsgList",
          "systemMsgList",
          "params",
          "systemPage",
          "templePage",
          "current_page",
          "per_page",
          "total",
          "loading1",
          "loading2"
        ],
        "actions": [],
        "enums": [],
        "actionFns": [
          "handleTab",
          "getMsgList",
          "templePullingUp",
          "systemPullingUp"
        ],
        "components": []
      }
    },
    "modules": [
      {
        "name": "MyMessage",
        "label": "消息通知",
        "dir": "src/views/MyMessage",
        "type": "功能目录",
        "file": "src/views/MyMessage/index.vue",
        "lines": 182,
        "fileCount": 2,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "myMessage"
          ],
          "imports": [],
          "elements": [
            "app-layout",
            "app-header",
            "app-main",
            "better-scroll",
            "empty-view"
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
              "file": "src/views/MyMessage/index.vue",
              "lines": 182
            },
            {
              "file": "src/views/MyMessage/router.js",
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
        "myMessage"
      ],
      "imports": [],
      "elements": [
        "app-layout",
        "app-header",
        "app-main",
        "better-scroll",
        "empty-view"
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
        "file": "src/views/MyMessage/index.vue",
        "lines": 182
      },
      {
        "file": "src/views/MyMessage/router.js",
        "lines": 8
      }
    ],
    "confidence": 0
  },
  {
    "key": "fyhwechat::src/views/MyNaming",
    "label": "MyNaming",
    "name": "src/views/MyNaming",
    "page": {
      "path": "/my-naming",
      "rawPath": "/my-naming",
      "name": "MyNaming",
      "kind": "account",
      "dir": "src/views/MyNaming",
      "from": "route",
      "content": {
        "labels": [
          "永久供灯位置：",
          "冠名名字：",
          "暂无冠名记录"
        ],
        "stateKeys": [
          "loading",
          "list",
          "page",
          "current_page",
          "per_page",
          "total",
          "params"
        ],
        "actions": [],
        "enums": [],
        "actionFns": [],
        "components": []
      }
    },
    "modules": [
      {
        "name": "MyNaming",
        "label": "MyNaming",
        "dir": "src/views/MyNaming",
        "type": "功能目录",
        "file": "src/views/MyNaming/index.vue",
        "lines": 168,
        "fileCount": 2,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "myTemple"
          ],
          "imports": [
            "vuex",
            "mint-ui"
          ],
          "elements": [
            "app-layout",
            "app-main",
            "better-scroll",
            "empty-view"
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
              "file": "src/views/MyNaming/index.vue",
              "lines": 168
            },
            {
              "file": "src/views/MyNaming/router.js",
              "lines": 7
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
        "myTemple"
      ],
      "imports": [
        "vuex",
        "mint-ui"
      ],
      "elements": [
        "app-layout",
        "app-main",
        "better-scroll",
        "empty-view"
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
        "file": "src/views/MyNaming/index.vue",
        "lines": 168
      },
      {
        "file": "src/views/MyNaming/router.js",
        "lines": 7
      }
    ],
    "confidence": 0
  },
  {
    "key": "fyhwechat::src/views/MyTemple",
    "label": "MyTemple",
    "name": "src/views/MyTemple",
    "page": {
      "path": "/my-temple",
      "rawPath": "/my-temple",
      "name": "MyTemple",
      "kind": "account",
      "dir": "src/views/MyTemple",
      "from": "route",
      "content": {
        "labels": [
          "修改祈福语",
          "分 享",
          "续 灯",
          "暂无供灯记录"
        ],
        "stateKeys": [
          "loading",
          "list",
          "page",
          "current_page",
          "per_page",
          "total",
          "params"
        ],
        "actions": [],
        "enums": [],
        "actionFns": [],
        "components": []
      }
    },
    "modules": [
      {
        "name": "MyTemple",
        "label": "MyTemple",
        "dir": "src/views/MyTemple",
        "type": "功能目录",
        "file": "src/views/MyTemple/index.vue",
        "lines": 160,
        "fileCount": 2,
        "empty": "",
        "pattern": "settings",
        "patternLabel": "设置配置",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "myTemple"
          ],
          "imports": [],
          "elements": [
            "app-layout",
            "app-main",
            "better-scroll",
            "empty-view"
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
              "file": "src/views/MyTemple/index.vue",
              "lines": 160
            },
            {
              "file": "src/views/MyTemple/router.js",
              "lines": 7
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
        "myTemple"
      ],
      "imports": [],
      "elements": [
        "app-layout",
        "app-main",
        "better-scroll",
        "empty-view"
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
        "file": "src/views/MyTemple/index.vue",
        "lines": 160
      },
      {
        "file": "src/views/MyTemple/router.js",
        "lines": 7
      }
    ],
    "confidence": 0
  },
  {
    "key": "fyhwechat::src/views/NamingInfo",
    "label": "NamingInfo",
    "name": "src/views/NamingInfo",
    "page": {
      "path": "/naminginfo",
      "rawPath": "/naminginfo",
      "name": "NamingInfo",
      "kind": "detail",
      "dir": "src/views/NamingInfo",
      "from": "dir",
      "content": {
        "labels": [
          "供灯数量：",
          "供灯时长：",
          "供灯开始时间：",
          "供灯位置：",
          "冠名文字：",
          "LED显示："
        ],
        "stateKeys": [
          "detail"
        ],
        "actions": [],
        "enums": [],
        "actionFns": [],
        "components": []
      }
    },
    "modules": [
      {
        "name": "NamingInfo",
        "label": "NamingInfo",
        "dir": "src/views/NamingInfo",
        "type": "功能目录",
        "file": "src/views/NamingInfo/index.vue",
        "lines": 85,
        "fileCount": 2,
        "empty": "",
        "pattern": "detail",
        "patternLabel": "详情页",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "namingInfo"
          ],
          "imports": [],
          "elements": [
            "app-layout",
            "app-main"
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
              "file": "src/views/NamingInfo/index.vue",
              "lines": 85
            },
            {
              "file": "src/views/NamingInfo/router.js",
              "lines": 7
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
        "namingInfo"
      ],
      "imports": [],
      "elements": [
        "app-layout",
        "app-main"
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
        "file": "src/views/NamingInfo/index.vue",
        "lines": 85
      },
      {
        "file": "src/views/NamingInfo/router.js",
        "lines": 7
      }
    ],
    "confidence": 0
  },
  {
    "key": "fyhwechat::src/views/NamingSuccess",
    "label": "NamingSuccess",
    "name": "src/views/NamingSuccess",
    "page": {
      "path": "/namingsuccess",
      "rawPath": "/namingsuccess",
      "name": "NamingSuccess",
      "kind": "home",
      "dir": "src/views/NamingSuccess",
      "from": "dir",
      "content": {
        "labels": [
          "支付成功",
          "已为您冠名成功",
          "分享",
          "查看冠名",
          "返回首页"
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
        "name": "NamingSuccess",
        "label": "NamingSuccess",
        "dir": "src/views/NamingSuccess",
        "type": "功能目录",
        "file": "src/views/NamingSuccess/index.vue",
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
            "paySuccess"
          ],
          "imports": [],
          "elements": [
            "app-layout",
            "app-main"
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
              "file": "src/views/NamingSuccess/index.vue",
              "lines": 55
            },
            {
              "file": "src/views/NamingSuccess/router.js",
              "lines": 7
            },
            {
              "file": "src/views/NamingSuccess/images/naming_success@2x.png",
              "lines": 0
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
        "paySuccess"
      ],
      "imports": [],
      "elements": [
        "app-layout",
        "app-main"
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
        "file": "src/views/NamingSuccess/index.vue",
        "lines": 55
      },
      {
        "file": "src/views/NamingSuccess/router.js",
        "lines": 7
      },
      {
        "file": "src/views/NamingSuccess/images/naming_success@2x.png",
        "lines": 0
      }
    ],
    "confidence": 0
  },
  {
    "key": "fyhwechat::src/views/PersonalInfo",
    "label": "PersonalInfo",
    "name": "src/views/PersonalInfo",
    "page": {
      "path": "/personal-info",
      "rawPath": "/personal-info",
      "name": "PersonalInfo",
      "kind": "detail",
      "dir": "src/views/PersonalInfo",
      "from": "route",
      "content": {
        "labels": [
          "点击头像修改",
          "昵称",
          "性别",
          "出生日期",
          "返回"
        ],
        "stateKeys": [
          "closeOnClickModal",
          "gender",
          "birthday",
          "genderList",
          "sheetVisible",
          "nickname",
          "mobile",
          "avatar"
        ],
        "actions": [],
        "enums": [],
        "actionFns": [
          "handleBirthday",
          "handleBirthdayChange",
          "selectGender",
          "handleMobile",
          "handleNickname",
          "getBaseInfo",
          "updateUserInfo",
          "handleBindMobile",
          "upload",
          "imgPreview",
          "postImg",
          "rotateImg",
          "compress"
        ],
        "components": []
      }
    },
    "modules": [
      {
        "name": "PersonalInfo",
        "label": "PersonalInfo",
        "dir": "src/views/PersonalInfo",
        "type": "功能目录",
        "file": "src/views/PersonalInfo/index.vue",
        "lines": 389,
        "fileCount": 2,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "personalInfo"
          ],
          "imports": [
            "mint-ui",
            "exif-js"
          ],
          "elements": [
            "app-layout",
            "app-main",
            "mt-actionsheet",
            "mt-datetime-picker"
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
              "file": "src/views/PersonalInfo/index.vue",
              "lines": 389
            },
            {
              "file": "src/views/PersonalInfo/router.js",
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
        "personalInfo"
      ],
      "imports": [
        "mint-ui",
        "exif-js"
      ],
      "elements": [
        "app-layout",
        "app-main",
        "mt-actionsheet",
        "mt-datetime-picker"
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
        "file": "src/views/PersonalInfo/index.vue",
        "lines": 389
      },
      {
        "file": "src/views/PersonalInfo/router.js",
        "lines": 8
      }
    ],
    "confidence": 0
  },
  {
    "key": "fyhwechat::src/views/PrayUpdate",
    "label": "PrayUpdate",
    "name": "src/views/PrayUpdate",
    "page": {
      "path": "/prayupdate",
      "rawPath": "/prayupdate",
      "name": "PrayUpdate",
      "kind": "form",
      "dir": "src/views/PrayUpdate",
      "from": "dir",
      "content": {
        "labels": [
          "保 存"
        ],
        "stateKeys": [
          "content"
        ],
        "actions": [],
        "enums": [],
        "actionFns": [],
        "components": []
      }
    },
    "modules": [
      {
        "name": "PrayUpdate",
        "label": "PrayUpdate",
        "dir": "src/views/PrayUpdate",
        "type": "功能目录",
        "file": "src/views/PrayUpdate/index.vue",
        "lines": 67,
        "fileCount": 2,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "prayUpdate"
          ],
          "imports": [
            "mint-ui"
          ],
          "elements": [
            "app-layout",
            "app-main"
          ],
          "props": [],
          "state": [
            "content"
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
              "file": "src/views/PrayUpdate/index.vue",
              "lines": 67
            },
            {
              "file": "src/views/PrayUpdate/router.js",
              "lines": 7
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
        "prayUpdate"
      ],
      "imports": [
        "mint-ui"
      ],
      "elements": [
        "app-layout",
        "app-main"
      ],
      "props": [],
      "state": [
        "content"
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
        "file": "src/views/PrayUpdate/index.vue",
        "lines": 67
      },
      {
        "file": "src/views/PrayUpdate/router.js",
        "lines": 7
      }
    ],
    "confidence": 0
  },
  {
    "key": "fyhwechat::src/views/SelectSeat",
    "label": "SelectSeat",
    "name": "src/views/SelectSeat",
    "page": {
      "path": "/selectseat",
      "rawPath": "/selectseat",
      "name": "SelectSeat",
      "kind": "other",
      "dir": "src/views/SelectSeat",
      "from": "dir",
      "content": {
        "labels": [
          "剩余位置",
          "已选",
          "已售",
          "收起",
          "显示更多"
        ],
        "stateKeys": [
          "tabList",
          "title",
          "tabIndex",
          "levelIndex",
          "levelAll",
          "selectList",
          "ledData",
          "selectLedData",
          "templeRunner",
          "seatLedCode",
          "list",
          "classify",
          "lineNum",
          "data",
          "code",
          "is_bright",
          "showMore"
        ],
        "actions": [
          "LEDCODE"
        ],
        "enums": [],
        "actionFns": [],
        "components": [
          {
            "name": "Seats",
            "from": "./Seats"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "SelectSeat",
        "label": "SelectSeat",
        "dir": "src/views/SelectSeat",
        "type": "功能目录",
        "file": "src/views/SelectSeat/index.vue",
        "lines": 260,
        "fileCount": 3,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "selectSeat"
          ],
          "imports": [
            "vuex",
            "mint-ui"
          ],
          "elements": [
            "app-layout",
            "app-main",
            "Seats",
            "app-footer"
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
              "file": "src/views/SelectSeat/index.vue",
              "lines": 260
            },
            {
              "file": "src/views/SelectSeat/Seats/index.vue",
              "lines": 129
            },
            {
              "file": "src/views/SelectSeat/images/pullup2_icon@2x.png",
              "lines": 12
            },
            {
              "file": "src/views/SelectSeat/router.js",
              "lines": 8
            },
            {
              "file": "src/views/SelectSeat/images/pulldown2_icon@2x.png",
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
        "selectSeat"
      ],
      "imports": [
        "vuex",
        "mint-ui"
      ],
      "elements": [
        "app-layout",
        "app-main",
        "Seats",
        "app-footer"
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
        "file": "src/views/SelectSeat/index.vue",
        "lines": 260
      },
      {
        "file": "src/views/SelectSeat/Seats/index.vue",
        "lines": 129
      },
      {
        "file": "src/views/SelectSeat/images/pullup2_icon@2x.png",
        "lines": 12
      },
      {
        "file": "src/views/SelectSeat/router.js",
        "lines": 8
      },
      {
        "file": "src/views/SelectSeat/images/pulldown2_icon@2x.png",
        "lines": 4
      }
    ],
    "confidence": 0
  },
  {
    "key": "fyhwechat::src/views/Share",
    "label": "Share",
    "name": "src/views/Share",
    "page": {
      "path": "/share",
      "rawPath": "/share",
      "name": "Share",
      "kind": "other",
      "dir": "src/views/Share",
      "from": "dir",
      "content": {
        "labels": [
          "今",
          "有",
          "善",
          "信",
          "【修心修心修心修心】",
          "大德在",
          "【五台山广化寺-右】",
          "佛菩萨前为您供灯",
          "盏，",
          "时长",
          "天，",
          "供灯位置",
          "吉祥开泰好运来，吉祥开泰好运来，吉祥开泰好运来，吉祥开泰好运来，吉祥开泰好运来，吉祥开泰好运来，吉祥",
          "新的供灯",
          "免延续供灯",
          "法师寄语",
          "开光法物",
          "寺院信息",
          "免费活动"
        ],
        "stateKeys": [
          "isNext",
          "active",
          "animalUp",
          "transition",
          "transform",
          "marginBottom",
          "animalDown"
        ],
        "actions": [],
        "enums": [],
        "actionFns": [
          "scrolls"
        ],
        "components": []
      }
    },
    "modules": [
      {
        "name": "Share",
        "label": "Share",
        "dir": "src/views/Share",
        "type": "功能目录",
        "file": "src/views/Share/index.vue",
        "lines": 269,
        "fileCount": 2,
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
            "app-layout",
            "app-main",
            "mt-button",
            "mt-tab-container",
            "mt-tab-container-item",
            "mt-cell"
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
              "file": "src/views/Share/index.vue",
              "lines": 269
            },
            {
              "file": "src/views/Share/shareImg/decorate5_icon@2x.png",
              "lines": 33
            },
            {
              "file": "src/views/Share/shareImg/decorate4_icon@2x.png",
              "lines": 31
            },
            {
              "file": "src/views/Share/shareImg/camera@2x.png",
              "lines": 30
            },
            {
              "file": "src/views/Share/shareImg/bottom1@2x.png",
              "lines": 20
            },
            {
              "file": "src/views/Share/shareImg/decorate2@2x.png",
              "lines": 10
            },
            {
              "file": "src/views/Share/router.js",
              "lines": 7
            },
            {
              "file": "src/views/Share/shareImg/decorate1@2x.png",
              "lines": 6
            },
            {
              "file": "src/views/Share/shareImg/bg1@2x.png",
              "lines": 0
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
      "elements": [
        "app-layout",
        "app-main",
        "mt-button",
        "mt-tab-container",
        "mt-tab-container-item",
        "mt-cell"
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
        "file": "src/views/Share/index.vue",
        "lines": 269
      },
      {
        "file": "src/views/Share/shareImg/decorate5_icon@2x.png",
        "lines": 33
      },
      {
        "file": "src/views/Share/shareImg/decorate4_icon@2x.png",
        "lines": 31
      },
      {
        "file": "src/views/Share/shareImg/camera@2x.png",
        "lines": 30
      },
      {
        "file": "src/views/Share/shareImg/bottom1@2x.png",
        "lines": 20
      },
      {
        "file": "src/views/Share/shareImg/decorate2@2x.png",
        "lines": 10
      },
      {
        "file": "src/views/Share/router.js",
        "lines": 7
      },
      {
        "file": "src/views/Share/shareImg/decorate1@2x.png",
        "lines": 6
      },
      {
        "file": "src/views/Share/shareImg/bg1@2x.png",
        "lines": 0
      }
    ],
    "confidence": 0
  },
  {
    "key": "fyhwechat::src/views/TempleItem",
    "label": "TempleItem",
    "name": "src/views/TempleItem",
    "page": {
      "path": "/templeitem",
      "rawPath": "/templeitem",
      "name": "TempleItem",
      "kind": "detail",
      "dir": "src/views/TempleItem",
      "from": "dir",
      "content": {
        "labels": [
          "关于寺院",
          "我要冠名",
          "我要供灯"
        ],
        "stateKeys": [
          "temple",
          "templeRunner",
          "runnerIndex"
        ],
        "actions": [],
        "enums": [],
        "actionFns": [],
        "components": []
      }
    },
    "modules": [
      {
        "name": "TempleItem",
        "label": "TempleItem",
        "dir": "src/views/TempleItem",
        "type": "功能目录",
        "file": "src/views/TempleItem/index.vue",
        "lines": 181,
        "fileCount": 2,
        "empty": "",
        "pattern": "detail",
        "patternLabel": "详情页",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "templeItem"
          ],
          "imports": [],
          "elements": [
            "app-layout",
            "app-main",
            "app-footer"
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
              "file": "src/views/TempleItem/index.vue",
              "lines": 181
            },
            {
              "file": "src/views/TempleItem/router.js",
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
        "templeItem"
      ],
      "imports": [],
      "elements": [
        "app-layout",
        "app-main",
        "app-footer"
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
        "file": "src/views/TempleItem/index.vue",
        "lines": 181
      },
      {
        "file": "src/views/TempleItem/router.js",
        "lines": 8
      }
    ],
    "confidence": 0
  },
  {
    "key": "fyhwechat::src/views/UpdateMobile",
    "label": "UpdateMobile",
    "name": "src/views/UpdateMobile",
    "page": {
      "path": "/updatemobile",
      "rawPath": "/updatemobile",
      "name": "UpdateMobile",
      "kind": "form",
      "dir": "src/views/UpdateMobile",
      "from": "dir",
      "content": {
        "labels": [
          "获取验证码",
          "保 存",
          "请输入验证码"
        ],
        "stateKeys": [
          "oldMobile",
          "mobile",
          "code",
          "handleTime",
          "timer",
          "pageType",
          "hash"
        ],
        "actions": [],
        "enums": [],
        "actionFns": [
          "handelSave",
          "handleSendCode",
          "changeButton",
          "sendCode",
          "destoryed"
        ],
        "components": []
      }
    },
    "modules": [
      {
        "name": "UpdateMobile",
        "label": "UpdateMobile",
        "dir": "src/views/UpdateMobile",
        "type": "功能目录",
        "file": "src/views/UpdateMobile/index.vue",
        "lines": 207,
        "fileCount": 2,
        "empty": "",
        "pattern": "form-editor",
        "patternLabel": "表单编辑",
        "confidence": 0.3,
        "columnCount": 0,
        "fieldCount": 4,
        "profile": {
          "exports": [
            "updateMobile"
          ],
          "imports": [
            "mint-ui"
          ],
          "elements": [
            "app-layout",
            "app-main"
          ],
          "props": [],
          "state": [
            "oldMobile",
            "mobile",
            "code",
            "handleTime",
            "timer",
            "pageType",
            "hash"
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
              "file": "src/views/UpdateMobile/index.vue",
              "lines": 207
            },
            {
              "file": "src/views/UpdateMobile/router.js",
              "lines": 8
            },
            {
              "file": "src/views/UpdateMobile/images/verificationcode_icon@2x.png",
              "lines": 6
            },
            {
              "file": "src/views/UpdateMobile/images/cellphone1_icon@2x.png",
              "lines": 5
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
        "label": "原手机号",
        "type": "input"
      },
      {
        "key": "f_2",
        "label": "新手机号",
        "type": "input"
      },
      {
        "key": "f_3",
        "label": "手机号",
        "type": "input"
      },
      {
        "key": "f_4",
        "label": "验证码",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "f_1",
        "label": "原手机号",
        "type": "input"
      },
      {
        "key": "f_2",
        "label": "新手机号",
        "type": "input"
      },
      {
        "key": "f_3",
        "label": "手机号",
        "type": "input"
      },
      {
        "key": "f_4",
        "label": "验证码",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [],
    "profile": {
      "exports": [
        "updateMobile"
      ],
      "imports": [
        "mint-ui"
      ],
      "elements": [
        "app-layout",
        "app-main"
      ],
      "props": [],
      "state": [
        "oldMobile",
        "mobile",
        "code",
        "handleTime",
        "timer",
        "pageType",
        "hash"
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
        "file": "src/views/UpdateMobile/index.vue",
        "lines": 207
      },
      {
        "file": "src/views/UpdateMobile/router.js",
        "lines": 8
      },
      {
        "file": "src/views/UpdateMobile/images/verificationcode_icon@2x.png",
        "lines": 6
      },
      {
        "file": "src/views/UpdateMobile/images/cellphone1_icon@2x.png",
        "lines": 5
      }
    ],
    "confidence": 0.3
  },
  {
    "key": "fyhwechat::src/views/UpdateNickname",
    "label": "UpdateNickname",
    "name": "src/views/UpdateNickname",
    "page": {
      "path": "/update-nickname",
      "rawPath": "/update-nickname",
      "name": "UpdateNickname",
      "kind": "form",
      "dir": "src/views/UpdateNickname",
      "from": "route",
      "content": {
        "labels": [
          "保 存",
          "请输入昵称"
        ],
        "stateKeys": [
          "nickname"
        ],
        "actions": [],
        "enums": [],
        "actionFns": [
          "handelSave"
        ],
        "components": []
      }
    },
    "modules": [
      {
        "name": "UpdateNickname",
        "label": "UpdateNickname",
        "dir": "src/views/UpdateNickname",
        "type": "功能目录",
        "file": "src/views/UpdateNickname/index.vue",
        "lines": 65,
        "fileCount": 2,
        "empty": "",
        "pattern": "form-editor",
        "patternLabel": "表单编辑",
        "confidence": 0.3,
        "columnCount": 0,
        "fieldCount": 1,
        "profile": {
          "exports": [
            "updateNickname"
          ],
          "imports": [],
          "elements": [
            "app-layout",
            "app-main"
          ],
          "props": [],
          "state": [
            "nickname"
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
              "file": "src/views/UpdateNickname/index.vue",
              "lines": 65
            },
            {
              "file": "src/views/UpdateNickname/router.js",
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
        "label": "昵称",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "f_1",
        "label": "昵称",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [],
    "profile": {
      "exports": [
        "updateNickname"
      ],
      "imports": [],
      "elements": [
        "app-layout",
        "app-main"
      ],
      "props": [],
      "state": [
        "nickname"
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
        "file": "src/views/UpdateNickname/index.vue",
        "lines": 65
      },
      {
        "file": "src/views/UpdateNickname/router.js",
        "lines": 8
      }
    ],
    "confidence": 0.3
  },
  {
    "key": "fyhwechat::src/views/Login",
    "label": "源码档案",
    "name": "源码档案",
    "page": null,
    "modules": [
      {
        "name": "Demo",
        "label": "示例",
        "dir": "src/views/Demo",
        "type": "功能目录",
        "file": "src/views/Demo/index.vue",
        "lines": 82,
        "fileCount": 2,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "demo"
          ],
          "imports": [
            "better-scroll"
          ],
          "elements": [
            "app-layout",
            "app-header",
            "app-main",
            "better-scroll"
          ],
          "props": [],
          "state": [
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
              "file": "src/views/Demo/index.vue",
              "lines": 82
            },
            {
              "file": "src/views/Demo/router.js",
              "lines": 9
            }
          ]
        }
      },
      {
        "name": "index.html",
        "label": "首页 / 工作台",
        "dir": "index.html",
        "type": "单页",
        "file": "index.html",
        "lines": 131,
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
          "assets": [
            "http://res.wx.qq.com/open/js/jweixin-1.2.0.js",
            "//cdn.jsdelivr.net/npm/eruda"
          ],
          "dirFiles": []
        }
      },
      {
        "name": "Login",
        "label": "登录",
        "dir": "src/views/Login",
        "type": "功能目录",
        "file": "src/views/Login/index.vue",
        "lines": 22,
        "fileCount": 2,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "login"
          ],
          "imports": [],
          "elements": [],
          "props": [],
          "state": [],
          "apis": [
            "get"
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
              "file": "src/views/Login/index.vue",
              "lines": 22
            },
            {
              "file": "src/views/Login/router.js",
              "lines": 7
            }
          ]
        }
      },
      {
        "name": "MyCollect",
        "label": "MyCollect",
        "dir": "src/views/MyCollect",
        "type": "功能目录",
        "file": "src/views/MyCollect/FW/index.vue",
        "lines": 123,
        "fileCount": 4,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "FW"
          ],
          "imports": [],
          "elements": [
            "better-scroll",
            "empty-view",
            "app-layout",
            "app-header",
            "app-main",
            "router-view"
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
              "file": "src/views/MyCollect/FW/index.vue",
              "lines": 123
            },
            {
              "file": "src/views/MyCollect/FX/index.vue",
              "lines": 106
            },
            {
              "file": "src/views/MyCollect/index.vue",
              "lines": 33
            },
            {
              "file": "src/views/MyCollect/router.js",
              "lines": 25
            },
            {
              "file": "src/views/MyCollect/FX/images/browse_icon@3x.png",
              "lines": 6
            },
            {
              "file": "src/views/MyCollect/FX/images/browse_icon@2x.png",
              "lines": 5
            },
            {
              "file": "src/views/MyCollect/FX/images/browse_icon.png",
              "lines": 3
            }
          ]
        }
      },
      {
        "name": "Pray",
        "label": "Pray",
        "dir": "src/views/Pray",
        "type": "功能目录",
        "file": "src/views/Pray/index.vue",
        "lines": 165,
        "fileCount": 2,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "pray"
          ],
          "imports": [],
          "elements": [
            "app-layout",
            "app-header",
            "app-main"
          ],
          "props": [],
          "state": [
            "typeList",
            "showMore",
            "prayList"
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
              "file": "src/views/Pray/index.vue",
              "lines": 165
            },
            {
              "file": "src/views/Pray/images/template1_icon@3x.png",
              "lines": 26
            },
            {
              "file": "src/views/Pray/images/template_icon@3x.png",
              "lines": 25
            },
            {
              "file": "src/views/Pray/images/template_icon@2x.png",
              "lines": 22
            },
            {
              "file": "src/views/Pray/images/template1_icon.png",
              "lines": 16
            },
            {
              "file": "src/views/Pray/images/template1_icon@2x.png",
              "lines": 13
            },
            {
              "file": "src/views/Pray/images/template_icon.png",
              "lines": 12
            },
            {
              "file": "src/views/Pray/router.js",
              "lines": 8
            }
          ]
        }
      },
      {
        "name": "Search",
        "label": "检索",
        "dir": "src/views/Search",
        "type": "功能目录",
        "file": "src/views/Search/index.vue",
        "lines": 223,
        "fileCount": 2,
        "empty": "",
        "pattern": "form-editor",
        "patternLabel": "表单编辑",
        "confidence": 0.3,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "search"
          ],
          "imports": [
            "vuex"
          ],
          "elements": [
            "app-layout",
            "app-header",
            "app-main"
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
              "file": "src/views/Search/index.vue",
              "lines": 223
            },
            {
              "file": "src/views/Search/images/delete_icon@3x.png",
              "lines": 10
            },
            {
              "file": "src/views/Search/router.js",
              "lines": 7
            },
            {
              "file": "src/views/Search/images/delete_icon.png",
              "lines": 4
            },
            {
              "file": "src/views/Search/images/delete_icon@2x.png",
              "lines": 4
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
        "file": "src/views/Demo/index.vue",
        "lines": 82
      },
      {
        "file": "src/views/Demo/router.js",
        "lines": 9
      },
      {
        "file": "src/views/Login/index.vue",
        "lines": 22
      },
      {
        "file": "src/views/Login/router.js",
        "lines": 7
      },
      {
        "file": "src/views/MyCollect/FW/index.vue",
        "lines": 123
      },
      {
        "file": "src/views/MyCollect/FX/index.vue",
        "lines": 106
      },
      {
        "file": "src/views/MyCollect/index.vue",
        "lines": 33
      },
      {
        "file": "src/views/MyCollect/router.js",
        "lines": 25
      },
      {
        "file": "src/views/MyCollect/FX/images/browse_icon@3x.png",
        "lines": 6
      },
      {
        "file": "src/views/MyCollect/FX/images/browse_icon@2x.png",
        "lines": 5
      },
      {
        "file": "src/views/MyCollect/FX/images/browse_icon.png",
        "lines": 3
      },
      {
        "file": "src/views/Pray/index.vue",
        "lines": 165
      },
      {
        "file": "src/views/Pray/images/template1_icon@3x.png",
        "lines": 26
      },
      {
        "file": "src/views/Pray/images/template_icon@3x.png",
        "lines": 25
      },
      {
        "file": "src/views/Pray/images/template_icon@2x.png",
        "lines": 22
      },
      {
        "file": "src/views/Pray/images/template1_icon.png",
        "lines": 16
      },
      {
        "file": "src/views/Pray/images/template1_icon@2x.png",
        "lines": 13
      },
      {
        "file": "src/views/Pray/images/template_icon.png",
        "lines": 12
      },
      {
        "file": "src/views/Pray/router.js",
        "lines": 8
      },
      {
        "file": "src/views/Search/index.vue",
        "lines": 223
      },
      {
        "file": "src/views/Search/images/delete_icon@3x.png",
        "lines": 10
      },
      {
        "file": "src/views/Search/router.js",
        "lines": 7
      },
      {
        "file": "src/views/Search/images/delete_icon.png",
        "lines": 4
      },
      {
        "file": "src/views/Search/images/delete_icon@2x.png",
        "lines": 4
      }
    ],
    "confidence": 0,
    "aliases": [
      {
        "key": "fyhwechat::index.html",
        "name": "index.html",
        "label": "index.html",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "fyhwechat::src/views/Login",
        "name": "src/views/Login",
        "label": "Login",
        "path": "/login",
        "dir": "src/views/Login",
        "modules": 1
      },
      {
        "key": "fyhwechat::src/views/MyCollect",
        "name": "src/views/MyCollect",
        "label": "MyCollect",
        "path": "/my-collect",
        "dir": "src/views/MyCollect",
        "modules": 1
      },
      {
        "key": "fyhwechat::src/views/Pray",
        "name": "src/views/Pray",
        "label": "Pray",
        "path": "/pray",
        "dir": "src/views/Pray",
        "modules": 1
      },
      {
        "key": "fyhwechat::src/views/Search",
        "name": "src/views/Search",
        "label": "Search",
        "path": "/search",
        "dir": "src/views/Search",
        "modules": 1
      },
      {
        "key": "fyhwechat::fx-detail/:id",
        "name": "fx-detail/:id",
        "label": "fx-detail/:id",
        "path": "/fx-detail",
        "dir": "",
        "modules": 0
      },
      {
        "key": "fyhwechat::index",
        "name": "index",
        "label": "index",
        "path": "/",
        "dir": "",
        "modules": 0
      },
      {
        "key": "fyhwechat::naming-info/:id",
        "name": "naming-info/:id",
        "label": "naming-info/:id",
        "path": "/naming-info",
        "dir": "",
        "modules": 0
      },
      {
        "key": "fyhwechat::pray-update/:id",
        "name": "pray-update/:id",
        "label": "pray-update/:id",
        "path": "/pray-update",
        "dir": "",
        "modules": 0
      },
      {
        "key": "fyhwechat::select-seat/:id",
        "name": "select-seat/:id",
        "label": "select-seat/:id",
        "path": "/select-seat",
        "dir": "",
        "modules": 0
      },
      {
        "key": "fyhwechat::share/:id",
        "name": "share/:id",
        "label": "share/:id",
        "path": "/share",
        "dir": "",
        "modules": 0
      },
      {
        "key": "fyhwechat::temple-item/:id",
        "name": "temple-item/:id",
        "label": "temple-item/:id",
        "path": "/temple-item",
        "dir": "",
        "modules": 0
      },
      {
        "key": "fyhwechat::update-mobile/:pageType",
        "name": "update-mobile/:pageType",
        "label": "update-mobile/:pageType",
        "path": "/update-mobile",
        "dir": "",
        "modules": 0
      }
    ],
    "family": "archive",
    "familyLabel": "源码档案",
    "archive": true
  }
]

/** 按 UI 形态分组，便于页面分区展示 */
export const FYHWECHAT_BY_PATTERN = FYHWECHAT_DOMAINS.reduce((acc, d) => {
  const key = d.patternLabel || '通用页面'
  if (!acc[key]) acc[key] = []
  acc[key].push(d)
  return acc
}, {})

/** 查单个业务域（按 key） */
export function FYHWECHAT_findDomain(key) {
  return FYHWECHAT_DOMAINS.find((d) => d.key === key) || null
}

export default {
  project: FYHWECHAT_PROJECT,
  domains: FYHWECHAT_DOMAINS,
  byPattern: FYHWECHAT_BY_PATTERN,
}
