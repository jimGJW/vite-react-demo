/**
 * data/legacy/thinkphp5.js · ThinkPHP5 存量功能内容层
 * ===============================================================
 * 脱敏重实现自存量项目 ThinkPHP5（PHP）。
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
export const THINKPHP5_PROJECT = {
  name: "ThinkPHP5",
  slug: "thinkphp5",
  stack: ["PHP"],
  source: "front-end",
  sourceLabel: "前端项目库",
  description: "ThinkPHP 5.0",
  domainCount: 2,
  moduleCount: 3,
}

/** 业务域清单：每个域是一张能筛选、能增删改的表 */
export const THINKPHP5_DOMAINS = [
  {
    "key": "ThinkPHP5::application",
    "label": "application",
    "name": "application",
    "page": null,
    "modules": [
      {
        "name": "index",
        "label": "首页 / 工作台",
        "dir": "application/index",
        "type": "功能目录",
        "file": "application/index/view/Index/index.html",
        "lines": 325,
        "fileCount": 7,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.3,
        "columnCount": 0,
        "fieldCount": 1,
        "profile": {
          "exports": [],
          "imports": [],
          "elements": [],
          "props": [
            "xlfile",
            "orgCode",
            "bondInvtNo",
            "chgTmsCnt",
            "invtPreentNo",
            "dclTypecd",
            "putrecNo",
            "value"
          ],
          "state": [],
          "apis": [],
          "functions": [],
          "classes": [],
          "routes": [],
          "sections": [
            "商品特性智能辅助画像管理平台"
          ],
          "entries": [],
          "libs": [],
          "assets": [
            "__PUBLIC__layui/css/layui.css",
            "__PUBLIC__style/admin.css",
            "__PUBLIC__Js/jquery-2.0.3.min.js",
            "__PUBLIC__jquery-easyui-1.6.3/themes/default/easyui.css",
            "__PUBLIC__jquery-easyui-1.6.3/themes/icon.css",
            "__PUBLIC__jquery-easyui-1.6.3/demo/demo.css",
            "__PUBLIC__bootstrap/css/bootstrap.min.css",
            "__PUBLIC__css/rule_configuration_platform.css",
            "__PUBLIC__css/guizequanshengming.css",
            "__PUBLIC__jquery-ui-1.12.1/jquery-ui.css"
          ],
          "dirFiles": [
            {
              "file": "application/index/view/add.html",
              "lines": 1264
            },
            {
              "file": "application/index/view/info.html",
              "lines": 814
            },
            {
              "file": "application/index/view/list.html",
              "lines": 541
            },
            {
              "file": "application/index/common.php",
              "lines": 496
            },
            {
              "file": "application/index/view/Index/index.html",
              "lines": 325
            },
            {
              "file": "application/index/model/CommodityModel.php",
              "lines": 130
            },
            {
              "file": "application/index/validate/Hezhu.php",
              "lines": 86
            },
            {
              "file": "application/index/validate/HezhuCommodity.php",
              "lines": 82
            },
            {
              "file": "application/index/model/核注清单.sql",
              "lines": 79
            },
            {
              "file": "application/index/validate/Hefang.php",
              "lines": 72
            },
            {
              "file": "application/index/validate/Book.php",
              "lines": 71
            },
            {
              "file": "application/index/config.php",
              "lines": 63
            },
            {
              "file": "application/index/validate/Shenbao.php",
              "lines": 60
            },
            {
              "file": "application/index/validate/Chuku.php",
              "lines": 54
            },
            {
              "file": "application/index/model/ComstainfoModel.php",
              "lines": 37
            },
            {
              "file": "application/index/model/BondedModel.php",
              "lines": 33
            },
            {
              "file": "application/index/model/HouseinfoModel.php",
              "lines": 33
            },
            {
              "file": "application/index/validate/Fankucunzheng.php",
              "lines": 31
            },
            {
              "file": "application/index/validate/Dizhan.php",
              "lines": 29
            },
            {
              "file": "application/index/validate/Zaizhan.php",
              "lines": 29
            },
            {
              "file": "application/index/validate/Fankuqueren.php",
              "lines": 27
            },
            {
              "file": "application/index/validate/ChukuCommodity.php",
              "lines": 23
            },
            {
              "file": "application/index/validate/HefangCommodity.php",
              "lines": 23
            },
            {
              "file": "application/index/validate/Hetong.php",
              "lines": 23
            },
            {
              "file": "application/index/validate/ShenbaoCommodity.php",
              "lines": 23
            },
            {
              "file": "application/index/validate/Sunhui.php",
              "lines": 23
            },
            {
              "file": "application/index/validate/FankuCommodity.php",
              "lines": 21
            },
            {
              "file": "application/index/validate/Fankujiaojie.php",
              "lines": 21
            },
            {
              "file": "application/index/validate/HetongCommodity.php",
              "lines": 21
            },
            {
              "file": "application/index/validate/HezhuCommodity1.php",
              "lines": 21
            },
            {
              "file": "application/index/validate/SunhuiCommodity.php",
              "lines": 21
            },
            {
              "file": "application/index/controller/Index.php",
              "lines": 19
            },
            {
              "file": "application/index/model/DemoModel.php",
              "lines": 13
            },
            {
              "file": "application/index/model/DeclareModel.php",
              "lines": 12
            },
            {
              "file": "application/index/model/LedgerModel.php",
              "lines": 12
            },
            {
              "file": "application/index/model/RoleModel.php",
              "lines": 12
            },
            {
              "file": "application/index/model/SasDZModel.php",
              "lines": 12
            },
            {
              "file": "application/index/model/SasGdsModel.php",
              "lines": 12
            },
            {
              "file": "application/index/model/SasPassprotModel.php",
              "lines": 12
            },
            {
              "file": "application/index/model/StockGdsModel.php",
              "lines": 12
            }
          ]
        }
      }
    ],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [],
    "fields": [
      {
        "key": "f_1",
        "label": "请输入",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "f_1",
        "label": "请输入",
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
      "props": [
        "xlfile",
        "orgCode",
        "bondInvtNo",
        "chgTmsCnt",
        "invtPreentNo",
        "dclTypecd",
        "putrecNo",
        "value"
      ],
      "state": [],
      "apis": [],
      "functions": [],
      "classes": [],
      "routes": [],
      "sections": [
        "商品特性智能辅助画像管理平台"
      ],
      "entries": [],
      "libs": [],
      "assets": [
        "__PUBLIC__layui/css/layui.css",
        "__PUBLIC__style/admin.css",
        "__PUBLIC__Js/jquery-2.0.3.min.js",
        "__PUBLIC__jquery-easyui-1.6.3/themes/default/easyui.css",
        "__PUBLIC__jquery-easyui-1.6.3/themes/icon.css",
        "__PUBLIC__jquery-easyui-1.6.3/demo/demo.css",
        "__PUBLIC__bootstrap/css/bootstrap.min.css",
        "__PUBLIC__css/rule_configuration_platform.css",
        "__PUBLIC__css/guizequanshengming.css",
        "__PUBLIC__jquery-ui-1.12.1/jquery-ui.css"
      ]
    },
    "files": [
      {
        "file": "application/index/view/add.html",
        "lines": 1264
      },
      {
        "file": "application/index/view/info.html",
        "lines": 814
      },
      {
        "file": "application/index/view/list.html",
        "lines": 541
      },
      {
        "file": "application/index/common.php",
        "lines": 496
      },
      {
        "file": "application/index/view/Index/index.html",
        "lines": 325
      },
      {
        "file": "application/index/model/CommodityModel.php",
        "lines": 130
      },
      {
        "file": "application/index/validate/Hezhu.php",
        "lines": 86
      },
      {
        "file": "application/index/validate/HezhuCommodity.php",
        "lines": 82
      },
      {
        "file": "application/index/model/核注清单.sql",
        "lines": 79
      },
      {
        "file": "application/index/validate/Hefang.php",
        "lines": 72
      },
      {
        "file": "application/index/validate/Book.php",
        "lines": 71
      },
      {
        "file": "application/index/config.php",
        "lines": 63
      },
      {
        "file": "application/index/validate/Shenbao.php",
        "lines": 60
      },
      {
        "file": "application/index/validate/Chuku.php",
        "lines": 54
      },
      {
        "file": "application/index/model/ComstainfoModel.php",
        "lines": 37
      },
      {
        "file": "application/index/model/BondedModel.php",
        "lines": 33
      },
      {
        "file": "application/index/model/HouseinfoModel.php",
        "lines": 33
      },
      {
        "file": "application/index/validate/Fankucunzheng.php",
        "lines": 31
      },
      {
        "file": "application/index/validate/Dizhan.php",
        "lines": 29
      },
      {
        "file": "application/index/validate/Zaizhan.php",
        "lines": 29
      },
      {
        "file": "application/index/validate/Fankuqueren.php",
        "lines": 27
      },
      {
        "file": "application/index/validate/ChukuCommodity.php",
        "lines": 23
      },
      {
        "file": "application/index/validate/HefangCommodity.php",
        "lines": 23
      },
      {
        "file": "application/index/validate/Hetong.php",
        "lines": 23
      },
      {
        "file": "application/index/validate/ShenbaoCommodity.php",
        "lines": 23
      },
      {
        "file": "application/index/validate/Sunhui.php",
        "lines": 23
      },
      {
        "file": "application/index/validate/FankuCommodity.php",
        "lines": 21
      },
      {
        "file": "application/index/validate/Fankujiaojie.php",
        "lines": 21
      },
      {
        "file": "application/index/validate/HetongCommodity.php",
        "lines": 21
      },
      {
        "file": "application/index/validate/HezhuCommodity1.php",
        "lines": 21
      },
      {
        "file": "application/index/validate/SunhuiCommodity.php",
        "lines": 21
      },
      {
        "file": "application/index/controller/Index.php",
        "lines": 19
      },
      {
        "file": "application/index/model/DemoModel.php",
        "lines": 13
      },
      {
        "file": "application/index/model/DeclareModel.php",
        "lines": 12
      },
      {
        "file": "application/index/model/LedgerModel.php",
        "lines": 12
      },
      {
        "file": "application/index/model/RoleModel.php",
        "lines": 12
      },
      {
        "file": "application/index/model/SasDZModel.php",
        "lines": 12
      },
      {
        "file": "application/index/model/SasGdsModel.php",
        "lines": 12
      },
      {
        "file": "application/index/model/SasPassprotModel.php",
        "lines": 12
      },
      {
        "file": "application/index/model/StockGdsModel.php",
        "lines": 12
      }
    ],
    "confidence": 0.3
  },
  {
    "key": "ThinkPHP5::index",
    "label": "源码档案",
    "name": "源码档案",
    "page": null,
    "modules": [
      {
        "name": "thinkphp",
        "label": "thinkphp（子工程）",
        "dir": "thinkphp",
        "type": "子工程",
        "file": "thinkphp/library/think/Config.php",
        "lines": 215,
        "fileCount": 7,
        "empty": "",
        "pattern": "chart",
        "patternLabel": "图表看板",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "PDO",
            "think\\App",
            "think\\Cache",
            "think\\Collection",
            "think\\Config",
            "think\\Db",
            "think\\db\\exception\\BindParamException",
            "think\\db\\exception\\DataNotFoundException",
            "think\\db\\exception\\ModelNotFoundException",
            "think\\Exception",
            "think\\exception\\DbException",
            "think\\exception\\PDOException",
            "think\\Loader",
            "think\\Model",
            "think\\model\\Relation",
            "think\\model\\relation\\OneToOne",
            "think\\Paginator",
            "BadMethodCallException",
            "InvalidArgumentException",
            "think\\db\\Query",
            "think\\exception\\ValidateException",
            "think\\model\\Collection",
            "think\\model\\relation\\BelongsTo",
            "think\\model\\relation\\BelongsToMany"
          ],
          "elements": [],
          "props": [],
          "state": [],
          "apis": [],
          "functions": [
            "range",
            "parse",
            "__construct",
            "getShortcut",
            "getName",
            "acceptValue",
            "isValueRequired",
            "__call",
            "getConnection",
            "connect",
            "pattern",
            "domain",
            "setDomain"
          ],
          "classes": [
            "Config",
            "Option",
            "Query",
            "Model",
            "Request",
            "Route",
            "Validate"
          ],
          "routes": [],
          "sections": [
            "namespace think",
            "namespace think\\console\\input",
            "namespace think\\db"
          ],
          "entries": [],
          "libs": [],
          "assets": [],
          "dirFiles": [
            {
              "file": "thinkphp/library/think/db/Query.php",
              "lines": 2999
            },
            {
              "file": "thinkphp/library/think/Model.php",
              "lines": 2335
            },
            {
              "file": "thinkphp/library/think/Request.php",
              "lines": 1658
            },
            {
              "file": "thinkphp/library/think/Route.php",
              "lines": 1605
            },
            {
              "file": "thinkphp/library/think/Validate.php",
              "lines": 1336
            },
            {
              "file": "thinkphp/library/think/Process.php",
              "lines": 1206
            },
            {
              "file": "thinkphp/library/think/Template.php",
              "lines": 1140
            },
            {
              "file": "thinkphp/library/think/db/Connection.php",
              "lines": 1071
            },
            {
              "file": "thinkphp/library/think/db/Builder.php",
              "lines": 896
            },
            {
              "file": "thinkphp/library/think/Console.php",
              "lines": 864
            },
            {
              "file": "thinkphp/library/think/Loader.php",
              "lines": 678
            },
            {
              "file": "thinkphp/library/think/App.php",
              "lines": 673
            },
            {
              "file": "thinkphp/helper.php",
              "lines": 590
            },
            {
              "file": "thinkphp/tpl/think_exception.tpl",
              "lines": 538
            },
            {
              "file": "thinkphp/library/think/File.php",
              "lines": 479
            },
            {
              "file": "thinkphp/library/think/console/Command.php",
              "lines": 471
            },
            {
              "file": "thinkphp/library/think/console/Input.php",
              "lines": 465
            },
            {
              "file": "thinkphp/library/think/Collection.php",
              "lines": 458
            },
            {
              "file": "thinkphp/library/think/Paginator.php",
              "lines": 410
            },
            {
              "file": "thinkphp/library/think/Session.php",
              "lines": 367
            },
            {
              "file": "thinkphp/library/think/template/TagLib.php",
              "lines": 335
            },
            {
              "file": "thinkphp/library/think/Url.php",
              "lines": 334
            },
            {
              "file": "thinkphp/library/think/Response.php",
              "lines": 333
            },
            {
              "file": "thinkphp/library/think/model/Merge.php",
              "lines": 323
            },
            {
              "file": "thinkphp/convention.php",
              "lines": 299
            },
            {
              "file": "thinkphp/library/think/exception/Handle.php",
              "lines": 283
            },
            {
              "file": "thinkphp/library/think/Cookie.php",
              "lines": 269
            },
            {
              "file": "thinkphp/library/think/Lang.php",
              "lines": 266
            },
            {
              "file": "thinkphp/library/think/Debug.php",
              "lines": 253
            },
            {
              "file": "thinkphp/library/think/Cache.php",
              "lines": 248
            },
            {
              "file": "thinkphp/library/think/View.php",
              "lines": 240
            },
            {
              "file": "thinkphp/library/think/Log.php",
              "lines": 238
            },
            {
              "file": "thinkphp/library/think/Build.php",
              "lines": 236
            },
            {
              "file": "thinkphp/library/think/process/Builder.php",
              "lines": 234
            },
            {
              "file": "thinkphp/library/think/cache/Driver.php",
              "lines": 232
            },
            {
              "file": "thinkphp/library/think/Controller.php",
              "lines": 230
            },
            {
              "file": "thinkphp/library/think/console/Output.php",
              "lines": 223
            },
            {
              "file": "thinkphp/library/think/Config.php",
              "lines": 215
            },
            {
              "file": "thinkphp/library/traits/model/SoftDelete.php",
              "lines": 200
            },
            {
              "file": "thinkphp/library/think/Db.php",
              "lines": 181
            }
          ]
        }
      },
      {
        "name": "controller",
        "label": "controller",
        "dir": "application/index/controller",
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
        "file": "thinkphp/library/think/db/Query.php",
        "lines": 2999
      },
      {
        "file": "thinkphp/library/think/Model.php",
        "lines": 2335
      },
      {
        "file": "thinkphp/library/think/Request.php",
        "lines": 1658
      },
      {
        "file": "thinkphp/library/think/Route.php",
        "lines": 1605
      },
      {
        "file": "thinkphp/library/think/Validate.php",
        "lines": 1336
      },
      {
        "file": "thinkphp/library/think/Process.php",
        "lines": 1206
      },
      {
        "file": "thinkphp/library/think/Template.php",
        "lines": 1140
      },
      {
        "file": "thinkphp/library/think/db/Connection.php",
        "lines": 1071
      },
      {
        "file": "thinkphp/library/think/db/Builder.php",
        "lines": 896
      },
      {
        "file": "thinkphp/library/think/Console.php",
        "lines": 864
      },
      {
        "file": "thinkphp/library/think/Loader.php",
        "lines": 678
      },
      {
        "file": "thinkphp/library/think/App.php",
        "lines": 673
      },
      {
        "file": "thinkphp/helper.php",
        "lines": 590
      },
      {
        "file": "thinkphp/tpl/think_exception.tpl",
        "lines": 538
      },
      {
        "file": "thinkphp/library/think/File.php",
        "lines": 479
      },
      {
        "file": "thinkphp/library/think/console/Command.php",
        "lines": 471
      },
      {
        "file": "thinkphp/library/think/console/Input.php",
        "lines": 465
      },
      {
        "file": "thinkphp/library/think/Collection.php",
        "lines": 458
      },
      {
        "file": "thinkphp/library/think/Paginator.php",
        "lines": 410
      },
      {
        "file": "thinkphp/library/think/Session.php",
        "lines": 367
      },
      {
        "file": "thinkphp/library/think/template/TagLib.php",
        "lines": 335
      },
      {
        "file": "thinkphp/library/think/Url.php",
        "lines": 334
      },
      {
        "file": "thinkphp/library/think/Response.php",
        "lines": 333
      },
      {
        "file": "thinkphp/library/think/model/Merge.php",
        "lines": 323
      },
      {
        "file": "thinkphp/convention.php",
        "lines": 299
      },
      {
        "file": "thinkphp/library/think/exception/Handle.php",
        "lines": 283
      },
      {
        "file": "thinkphp/library/think/Cookie.php",
        "lines": 269
      },
      {
        "file": "thinkphp/library/think/Lang.php",
        "lines": 266
      },
      {
        "file": "thinkphp/library/think/Debug.php",
        "lines": 253
      },
      {
        "file": "thinkphp/library/think/Cache.php",
        "lines": 248
      },
      {
        "file": "thinkphp/library/think/View.php",
        "lines": 240
      },
      {
        "file": "thinkphp/library/think/Log.php",
        "lines": 238
      },
      {
        "file": "thinkphp/library/think/Build.php",
        "lines": 236
      },
      {
        "file": "thinkphp/library/think/process/Builder.php",
        "lines": 234
      },
      {
        "file": "thinkphp/library/think/cache/Driver.php",
        "lines": 232
      },
      {
        "file": "thinkphp/library/think/Controller.php",
        "lines": 230
      },
      {
        "file": "thinkphp/library/think/console/Output.php",
        "lines": 223
      },
      {
        "file": "thinkphp/library/think/Config.php",
        "lines": 215
      },
      {
        "file": "thinkphp/library/traits/model/SoftDelete.php",
        "lines": 200
      },
      {
        "file": "thinkphp/library/think/Db.php",
        "lines": 181
      }
    ],
    "confidence": 0,
    "aliases": [
      {
        "key": "ThinkPHP5::index",
        "name": "index",
        "label": "index",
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
export const THINKPHP5_BY_PATTERN = THINKPHP5_DOMAINS.reduce((acc, d) => {
  const key = d.patternLabel || '通用页面'
  if (!acc[key]) acc[key] = []
  acc[key].push(d)
  return acc
}, {})

/** 查单个业务域（按 key） */
export function THINKPHP5_findDomain(key) {
  return THINKPHP5_DOMAINS.find((d) => d.key === key) || null
}

export default {
  project: THINKPHP5_PROJECT,
  domains: THINKPHP5_DOMAINS,
  byPattern: THINKPHP5_BY_PATTERN,
}
