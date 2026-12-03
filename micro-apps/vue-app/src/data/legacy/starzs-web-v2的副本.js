/**
 * data/legacy/starzs-web-v2的副本.js · starzs_web_v2的副本 存量功能内容层
 * ===============================================================
 * 脱敏重实现自存量项目 starzs_web_v2的副本（Vue / Webpack）。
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
export const STARZSWEBV2_PROJECT = {
  name: "starzs_web_v2的副本",
  slug: "starzs-web-v2的副本",
  stack: ["Vue","Webpack"],
  source: "volks",
  sourceLabel: "Volks 素材库",
  description: "shiji",
  domainCount: 25,
  moduleCount: 1,
}

/** 业务域清单：每个域是一张能筛选、能增删改的表 */
export const STARZSWEBV2_DOMAINS = [
  {
    "key": "starzs_web_v2的副本::src/pages/app/views/SignIn",
    "label": "登录",
    "name": "登录",
    "page": {
      "path": "/signin",
      "rawPath": "/signin",
      "name": "SignIn",
      "kind": "form",
      "dir": "src/pages/app/views/SignIn",
      "from": "route",
      "content": {
        "labels": [
          "获取验证码",
          "快捷登录",
          "微信登录",
          "请输入验证码",
          "确认",
          "请登录"
        ],
        "stateKeys": [
          "telPhone",
          "smsCode",
          "setWaitTime",
          "waitTime",
          "bindResult",
          "isBind",
          "featuresArr",
          "title",
          "path",
          "icon"
        ],
        "actions": [
          "SIGN_TOLINK",
          "loadSignIn",
          "h5WxSignIn",
          "bindPhone"
        ],
        "enums": [],
        "actionFns": [
          "initToLink",
          "verifyPhone",
          "onClickLink",
          "onClickSignIn"
        ],
        "components": []
      }
    },
    "modules": [],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "label0",
        "label": "获取验证码"
      },
      {
        "key": "label1",
        "label": "快捷登录"
      },
      {
        "key": "label2",
        "label": "微信登录"
      },
      {
        "key": "label3",
        "label": "请输入验证码"
      },
      {
        "key": "label1",
        "label": "确认"
      },
      {
        "key": "label2",
        "label": "请输入验证码"
      },
      {
        "key": "label0",
        "label": "请登录"
      }
    ],
    "fields": [
      {
        "key": "label0",
        "label": "获取验证码"
      },
      {
        "key": "label1",
        "label": "快捷登录"
      },
      {
        "key": "label2",
        "label": "微信登录"
      },
      {
        "key": "label3",
        "label": "请输入验证码"
      },
      {
        "key": "label1",
        "label": "确认"
      },
      {
        "key": "label2",
        "label": "请输入验证码"
      },
      {
        "key": "label0",
        "label": "请登录"
      }
    ],
    "filters": [
      {
        "key": "label0",
        "label": "获取验证码"
      },
      {
        "key": "label1",
        "label": "快捷登录"
      },
      {
        "key": "label2",
        "label": "微信登录"
      },
      {
        "key": "label3",
        "label": "请输入验证码"
      }
    ],
    "actions": [
      {
        "label": "initToLink",
        "kind": "action"
      },
      {
        "label": "verifyPhone",
        "kind": "action"
      },
      {
        "label": "onClickLink",
        "kind": "action"
      },
      {
        "label": "onClickSignIn",
        "kind": "action"
      }
    ],
    "options": [],
    "metrics": [
      {
        "label": "telPhone"
      },
      {
        "label": "smsCode"
      },
      {
        "label": "setWaitTime"
      },
      {
        "label": "waitTime"
      },
      {
        "label": "bindResult"
      },
      {
        "label": "isBind"
      }
    ],
    "rows": [
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/SignIn#0",
        "label0": "获取验证码-86",
        "label1": "快捷登录-85",
        "label2": "微信登录-88",
        "label3": "请输入验证码-87"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/SignIn#1",
        "label0": "获取验证码-61",
        "label1": "快捷登录-62",
        "label2": "微信登录-59",
        "label3": "请输入验证码-60"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/SignIn#2",
        "label0": "获取验证码-20",
        "label1": "快捷登录-19",
        "label2": "微信登录-18",
        "label3": "请输入验证码-17"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/SignIn#3",
        "label0": "获取验证码-39",
        "label1": "快捷登录-40",
        "label2": "微信登录-41",
        "label3": "请输入验证码-42"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/SignIn#4",
        "label0": "获取验证码-96",
        "label1": "快捷登录-95",
        "label2": "微信登录-98",
        "label3": "请输入验证码-97"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/SignIn#5",
        "label0": "获取验证码-29",
        "label1": "快捷登录-30",
        "label2": "微信登录-27",
        "label3": "请输入验证码-28"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/SignIn#6",
        "label0": "获取验证码-10",
        "label1": "快捷登录-99",
        "label2": "微信登录-98",
        "label3": "请输入验证码-97"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/SignIn#7",
        "label0": "获取验证码-19",
        "label1": "快捷登录-20",
        "label2": "微信登录-21",
        "label3": "请输入验证码-22"
      }
    ],
    "profile": null,
    "files": [
      {
        "file": "index.vue",
        "lines": 0
      }
    ],
    "confidence": 0.6,
    "aliases": [
      {
        "key": "starzs_web_v2的副本::src/pages/app/views/SignInBindPhone",
        "name": "src/pages/app/views/SignInBindPhone",
        "label": "SignInBindPhone",
        "path": "/signinbindphone",
        "dir": "src/pages/app/views/SignInBindPhone",
        "modules": 0
      },
      {
        "key": "starzs_web_v2的副本::src/pages/app/views/SignInfo",
        "name": "src/pages/app/views/SignInfo",
        "label": "SignInfo",
        "path": "/signinfo",
        "dir": "src/pages/app/views/SignInfo",
        "modules": 0
      }
    ],
    "family": "login",
    "familyLabel": "登录"
  },
  {
    "key": "starzs_web_v2的副本::src/pages/app/views/BankBind",
    "label": "BankBind",
    "name": "src/pages/app/views/BankBind",
    "page": {
      "path": "/bankbind",
      "rawPath": "/bankbind",
      "name": "BankBind",
      "kind": "form",
      "dir": "src/pages/app/views/BankBind",
      "from": "route",
      "content": {
        "labels": [
          "绑定银行卡",
          "为保证您的资金安全，请绑定账户本人的银行卡",
          "持卡人",
          "银行卡号",
          "卡类型",
          "下一步",
          "请输入持卡人姓名",
          "请输入银行卡号",
          "请输入卡类型"
        ],
        "stateKeys": [
          "infoData",
          "name",
          "cardBank",
          "cardType",
          "tel"
        ],
        "actions": [
          "TEMPDATA"
        ],
        "enums": [],
        "actionFns": [
          "onNext",
          "inputVer"
        ],
        "components": []
      }
    },
    "modules": [],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "label0",
        "label": "绑定银行卡"
      },
      {
        "key": "label1",
        "label": "为保证您的资金安全，请绑定账户本人的银行卡"
      },
      {
        "key": "label2",
        "label": "持卡人"
      },
      {
        "key": "label3",
        "label": "银行卡号"
      },
      {
        "key": "label4",
        "label": "卡类型"
      },
      {
        "key": "label5",
        "label": "下一步"
      },
      {
        "key": "label6",
        "label": "请输入持卡人姓名"
      },
      {
        "key": "label7",
        "label": "请输入银行卡号"
      }
    ],
    "fields": [
      {
        "key": "label0",
        "label": "绑定银行卡"
      },
      {
        "key": "label1",
        "label": "为保证您的资金安全，请绑定账户本人的银行卡"
      },
      {
        "key": "label2",
        "label": "持卡人"
      },
      {
        "key": "label3",
        "label": "银行卡号"
      },
      {
        "key": "label4",
        "label": "卡类型"
      },
      {
        "key": "label5",
        "label": "下一步"
      },
      {
        "key": "label6",
        "label": "请输入持卡人姓名"
      },
      {
        "key": "label7",
        "label": "请输入银行卡号"
      }
    ],
    "filters": [
      {
        "key": "label0",
        "label": "绑定银行卡"
      },
      {
        "key": "label1",
        "label": "为保证您的资金安全，请绑定账户本人的银行卡"
      },
      {
        "key": "label2",
        "label": "持卡人"
      },
      {
        "key": "label3",
        "label": "银行卡号"
      }
    ],
    "actions": [
      {
        "label": "onNext",
        "kind": "action"
      },
      {
        "label": "inputVer",
        "kind": "action"
      }
    ],
    "options": [],
    "metrics": [
      {
        "label": "infoData"
      },
      {
        "label": "name"
      },
      {
        "label": "cardBank"
      },
      {
        "label": "cardType"
      },
      {
        "label": "tel"
      }
    ],
    "rows": [
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/BankBind#0",
        "label0": "绑定银行卡-83",
        "label1": "为保证您的资金安全，请绑定账户本人的银行卡-84",
        "label2": "持卡人-81",
        "label3": "银行卡号-82",
        "label4": "卡类型-87",
        "label5": "下一步-88",
        "label6": "示例用户 A",
        "label7": "请输入银行卡号-86"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/BankBind#1",
        "label0": "绑定银行卡-44",
        "label1": "为保证您的资金安全，请绑定账户本人的银行卡-43",
        "label2": "持卡人-46",
        "label3": "银行卡号-45",
        "label4": "卡类型-48",
        "label5": "下一步-47",
        "label6": "示例用户 B",
        "label7": "请输入银行卡号-49"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/BankBind#2",
        "label0": "绑定银行卡-87",
        "label1": "为保证您的资金安全，请绑定账户本人的银行卡-88",
        "label2": "持卡人-89",
        "label3": "银行卡号-90",
        "label4": "卡类型-91",
        "label5": "下一步-92",
        "label6": "示例用户 C",
        "label7": "请输入银行卡号-94"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/BankBind#3",
        "label0": "绑定银行卡-54",
        "label1": "为保证您的资金安全，请绑定账户本人的银行卡-53",
        "label2": "持卡人-52",
        "label3": "银行卡号-51",
        "label4": "卡类型-50",
        "label5": "下一步-49",
        "label6": "示例用户 C",
        "label7": "请输入银行卡号-47"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/BankBind#4",
        "label0": "绑定银行卡-81",
        "label1": "为保证您的资金安全，请绑定账户本人的银行卡-82",
        "label2": "持卡人-79",
        "label3": "银行卡号-80",
        "label4": "卡类型-77",
        "label5": "下一步-78",
        "label6": "示例用户 C",
        "label7": "请输入银行卡号-76"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/BankBind#5",
        "label0": "绑定银行卡-54",
        "label1": "为保证您的资金安全，请绑定账户本人的银行卡-53",
        "label2": "持卡人-56",
        "label3": "银行卡号-55",
        "label4": "卡类型-50",
        "label5": "下一步-49",
        "label6": "示例用户 A",
        "label7": "请输入银行卡号-51"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/BankBind#6",
        "label0": "绑定银行卡-85",
        "label1": "为保证您的资金安全，请绑定账户本人的银行卡-86",
        "label2": "持卡人-87",
        "label3": "银行卡号-88",
        "label4": "卡类型-81",
        "label5": "下一步-82",
        "label6": "示例用户 B",
        "label7": "请输入银行卡号-84"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/BankBind#7",
        "label0": "绑定银行卡-24",
        "label1": "为保证您的资金安全，请绑定账户本人的银行卡-23",
        "label2": "持卡人-22",
        "label3": "银行卡号-21",
        "label4": "卡类型-28",
        "label5": "下一步-27",
        "label6": "示例用户 B",
        "label7": "请输入银行卡号-25"
      }
    ],
    "profile": null,
    "files": [
      {
        "file": "index.vue",
        "lines": 0
      }
    ],
    "confidence": 0.6
  },
  {
    "key": "starzs_web_v2的副本::src/pages/app/views/CelebrityNotSelling",
    "label": "CelebrityNotSelling",
    "name": "src/pages/app/views/CelebrityNotSelling",
    "page": {
      "path": "/celebritynotselling",
      "rawPath": "/celebritynotselling",
      "name": "CelebrityNotSelling",
      "kind": "order",
      "dir": "src/pages/app/views/CelebrityNotSelling",
      "from": "dir",
      "content": {
        "labels": [
          "购买成功",
          "您的预约将由平台与明星",
          "确认之后再行安排，请耐心等待",
          "查看订单",
          "我知道了",
          "当前价",
          "剩余份数",
          "份",
          "所有名人服务均使用该名人碎片进行竞拍",
          "当前服务：",
          "正在拍卖：",
          "服务详情",
          "名人",
          "立即购买"
        ],
        "stateKeys": [
          "orderInfo",
          "infoData",
          "offerCode",
          "errorInfo",
          "isVisibleWin"
        ],
        "actions": [],
        "enums": [],
        "actionFns": [],
        "components": []
      }
    },
    "modules": [],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "label0",
        "label": "购买成功"
      },
      {
        "key": "label1",
        "label": "您的预约将由平台与明星"
      },
      {
        "key": "label2",
        "label": "确认之后再行安排，请耐心等待"
      },
      {
        "key": "label3",
        "label": "查看订单"
      },
      {
        "key": "label4",
        "label": "我知道了"
      },
      {
        "key": "label5",
        "label": "当前价"
      },
      {
        "key": "label6",
        "label": "剩余份数"
      },
      {
        "key": "label7",
        "label": "份"
      }
    ],
    "fields": [
      {
        "key": "label0",
        "label": "购买成功"
      },
      {
        "key": "label1",
        "label": "您的预约将由平台与明星"
      },
      {
        "key": "label2",
        "label": "确认之后再行安排，请耐心等待"
      },
      {
        "key": "label3",
        "label": "查看订单"
      },
      {
        "key": "label4",
        "label": "我知道了"
      },
      {
        "key": "label5",
        "label": "当前价"
      },
      {
        "key": "label6",
        "label": "剩余份数"
      },
      {
        "key": "label7",
        "label": "份"
      }
    ],
    "filters": [
      {
        "key": "label0",
        "label": "购买成功"
      },
      {
        "key": "label1",
        "label": "您的预约将由平台与明星"
      },
      {
        "key": "label2",
        "label": "确认之后再行安排，请耐心等待"
      },
      {
        "key": "label3",
        "label": "查看订单"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [
      {
        "label": "orderInfo"
      },
      {
        "label": "infoData"
      },
      {
        "label": "offerCode"
      },
      {
        "label": "errorInfo"
      },
      {
        "label": "isVisibleWin"
      }
    ],
    "rows": [
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/CelebrityNotSelling#0",
        "label0": "购买成功-90",
        "label1": "您的预约将由平台与明星-89",
        "label2": "确认之后再行安排，请耐心等待-92",
        "label3": "查看订单-91",
        "label4": "我知道了-86",
        "label5": "当前价-85",
        "label6": "剩余份数-88",
        "label7": "份-87"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/CelebrityNotSelling#1",
        "label0": "购买成功-43",
        "label1": "您的预约将由平台与明星-44",
        "label2": "确认之后再行安排，请耐心等待-41",
        "label3": "查看订单-42",
        "label4": "我知道了-39",
        "label5": "当前价-40",
        "label6": "剩余份数-37",
        "label7": "份-38"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/CelebrityNotSelling#2",
        "label0": "购买成功-20",
        "label1": "您的预约将由平台与明星-19",
        "label2": "确认之后再行安排，请耐心等待-18",
        "label3": "查看订单-17",
        "label4": "我知道了-24",
        "label5": "当前价-23",
        "label6": "剩余份数-22",
        "label7": "份-21"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/CelebrityNotSelling#3",
        "label0": "购买成功-31",
        "label1": "您的预约将由平台与明星-32",
        "label2": "确认之后再行安排，请耐心等待-33",
        "label3": "查看订单-34",
        "label4": "我知道了-27",
        "label5": "当前价-28",
        "label6": "剩余份数-29",
        "label7": "份-30"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/CelebrityNotSelling#4",
        "label0": "购买成功-46",
        "label1": "您的预约将由平台与明星-45",
        "label2": "确认之后再行安排，请耐心等待-48",
        "label3": "查看订单-47",
        "label4": "我知道了-50",
        "label5": "当前价-49",
        "label6": "剩余份数-52",
        "label7": "份-51"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/CelebrityNotSelling#5",
        "label0": "购买成功-43",
        "label1": "您的预约将由平台与明星-44",
        "label2": "确认之后再行安排，请耐心等待-41",
        "label3": "查看订单-42",
        "label4": "我知道了-47",
        "label5": "当前价-48",
        "label6": "剩余份数-45",
        "label7": "份-46"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/CelebrityNotSelling#6",
        "label0": "购买成功-92",
        "label1": "您的预约将由平台与明星-91",
        "label2": "确认之后再行安排，请耐心等待-90",
        "label3": "查看订单-89",
        "label4": "我知道了-88",
        "label5": "当前价-87",
        "label6": "剩余份数-86",
        "label7": "份-85"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/CelebrityNotSelling#7",
        "label0": "购买成功-33",
        "label1": "您的预约将由平台与明星-34",
        "label2": "确认之后再行安排，请耐心等待-35",
        "label3": "查看订单-36",
        "label4": "我知道了-37",
        "label5": "当前价-38",
        "label6": "剩余份数-39",
        "label7": "份-40"
      }
    ],
    "profile": null,
    "files": [
      {
        "file": "index.vue",
        "lines": 0
      }
    ],
    "confidence": 0.6
  },
  {
    "key": "starzs_web_v2的副本::src/pages/app/views/CelebritySelling",
    "label": "CelebritySelling",
    "name": "src/pages/app/views/CelebritySelling",
    "page": {
      "path": "/celebrityselling",
      "rawPath": "/celebrityselling",
      "name": "CelebritySelling",
      "kind": "order",
      "dir": "src/pages/app/views/CelebritySelling",
      "from": "dir",
      "content": {
        "labels": [
          "出价成功",
          "如果竞拍成功",
          "将直接扣除碎片并预约名人",
          "查看订单",
          "关闭",
          "当前价",
          "起拍价",
          "加价幅度",
          "剩余份数",
          "份",
          "所有名人服务均使用该名人碎片进行竞拍",
          "出价记录",
          "暂无出价记录",
          "点击刷新出价",
          "当前服务：",
          "正在拍卖：",
          "服务详情",
          "名人",
          "出价",
          "请激活会员后参与竞拍"
        ],
        "stateKeys": [
          "orderInfo",
          "seconds",
          "offerCode",
          "errorInfo",
          "currentPrice",
          "infoData",
          "saleList",
          "isVisibleWin",
          "isVip",
          "isVisibleChips",
          "defaultHead"
        ],
        "actions": [],
        "enums": [],
        "actionFns": [
          "counDown",
          "cmdSocket",
          "initCounDown",
          "emitData"
        ],
        "components": [
          {
            "name": "defaultHead",
            "from": "../../assets/avator_xhpi.png"
          }
        ]
      }
    },
    "modules": [],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "label0",
        "label": "出价成功"
      },
      {
        "key": "label1",
        "label": "如果竞拍成功"
      },
      {
        "key": "label2",
        "label": "将直接扣除碎片并预约名人"
      },
      {
        "key": "label3",
        "label": "查看订单"
      },
      {
        "key": "label4",
        "label": "关闭"
      },
      {
        "key": "label5",
        "label": "当前价"
      },
      {
        "key": "label6",
        "label": "起拍价"
      },
      {
        "key": "label7",
        "label": "加价幅度"
      }
    ],
    "fields": [
      {
        "key": "label0",
        "label": "出价成功"
      },
      {
        "key": "label1",
        "label": "如果竞拍成功"
      },
      {
        "key": "label2",
        "label": "将直接扣除碎片并预约名人"
      },
      {
        "key": "label3",
        "label": "查看订单"
      },
      {
        "key": "label4",
        "label": "关闭"
      },
      {
        "key": "label5",
        "label": "当前价"
      },
      {
        "key": "label6",
        "label": "起拍价"
      },
      {
        "key": "label7",
        "label": "加价幅度"
      }
    ],
    "filters": [
      {
        "key": "label0",
        "label": "出价成功"
      },
      {
        "key": "label1",
        "label": "如果竞拍成功"
      },
      {
        "key": "label2",
        "label": "将直接扣除碎片并预约名人"
      },
      {
        "key": "label3",
        "label": "查看订单"
      }
    ],
    "actions": [
      {
        "label": "counDown",
        "kind": "action"
      },
      {
        "label": "cmdSocket",
        "kind": "action"
      },
      {
        "label": "initCounDown",
        "kind": "action"
      },
      {
        "label": "emitData",
        "kind": "action"
      }
    ],
    "options": [],
    "metrics": [
      {
        "label": "orderInfo"
      },
      {
        "label": "seconds"
      },
      {
        "label": "offerCode"
      },
      {
        "label": "errorInfo"
      },
      {
        "label": "currentPrice"
      },
      {
        "label": "infoData"
      }
    ],
    "rows": [
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/CelebritySelling#0",
        "label0": "出价成功-45",
        "label1": "如果竞拍成功-46",
        "label2": "将直接扣除碎片并预约名人-47",
        "label3": "查看订单-48",
        "label4": "关闭-49",
        "label5": "当前价-50",
        "label6": "起拍价-51",
        "label7": "加价幅度-52"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/CelebritySelling#1",
        "label0": "出价成功-26",
        "label1": "如果竞拍成功-25",
        "label2": "将直接扣除碎片并预约名人-24",
        "label3": "查看订单-23",
        "label4": "关闭-22",
        "label5": "当前价-21",
        "label6": "起拍价-20",
        "label7": "加价幅度-19"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/CelebritySelling#2",
        "label0": "出价成功-67",
        "label1": "如果竞拍成功-68",
        "label2": "将直接扣除碎片并预约名人-65",
        "label3": "查看订单-66",
        "label4": "关闭-71",
        "label5": "当前价-72",
        "label6": "起拍价-69",
        "label7": "加价幅度-70"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/CelebritySelling#3",
        "label0": "出价成功-92",
        "label1": "如果竞拍成功-91",
        "label2": "将直接扣除碎片并预约名人-94",
        "label3": "查看订单-93",
        "label4": "关闭-96",
        "label5": "当前价-95",
        "label6": "起拍价-98",
        "label7": "加价幅度-97"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/CelebritySelling#4",
        "label0": "出价成功-25",
        "label1": "如果竞拍成功-26",
        "label2": "将直接扣除碎片并预约名人-27",
        "label3": "查看订单-28",
        "label4": "关闭-21",
        "label5": "当前价-22",
        "label6": "起拍价-23",
        "label7": "加价幅度-24"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/CelebritySelling#5",
        "label0": "出价成功-16",
        "label1": "如果竞拍成功-15",
        "label2": "将直接扣除碎片并预约名人-14",
        "label3": "查看订单-13",
        "label4": "关闭-20",
        "label5": "当前价-19",
        "label6": "起拍价-18",
        "label7": "加价幅度-17"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/CelebritySelling#6",
        "label0": "出价成功-35",
        "label1": "如果竞拍成功-36",
        "label2": "将直接扣除碎片并预约名人-33",
        "label3": "查看订单-34",
        "label4": "关闭-31",
        "label5": "当前价-32",
        "label6": "起拍价-29",
        "label7": "加价幅度-30"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/CelebritySelling#7",
        "label0": "出价成功-12",
        "label1": "如果竞拍成功-11",
        "label2": "将直接扣除碎片并预约名人-14",
        "label3": "查看订单-13",
        "label4": "关闭-98",
        "label5": "当前价-97",
        "label6": "起拍价-10",
        "label7": "加价幅度-99"
      }
    ],
    "profile": null,
    "files": [
      {
        "file": "index.vue",
        "lines": 0
      }
    ],
    "confidence": 0.6
  },
  {
    "key": "starzs_web_v2的副本::src/pages/app/views/CardMemberSet",
    "label": "r",
    "name": "src/pages/app/views/CardMemberSet",
    "page": {
      "path": "/cardmemberset",
      "rawPath": "/cardmemberset",
      "name": "r",
      "kind": "account",
      "dir": "src/pages/app/views/CardMemberSet",
      "from": "route",
      "content": {
        "labels": [
          "请确认微信支付是否已完成",
          "已完成支付",
          "支付遇到问题，重新支付",
          "恭喜你",
          "会员激活成功, 您可以查看明星动态",
          "购买明星碎片与名人互动",
          "激活认证(2/2)",
          "缴纳会员活动费",
          "会员费将用于后续的名人投票和其他活动中",
          "充值金额",
          "选择支付方式",
          "确认交易",
          "提示: 微信客户端内只支持微信支付，如需更多支付渠道，如支付宝支付请下载app",
          "至少充值200元"
        ],
        "stateKeys": [
          "setNum",
          "isVisibleWin",
          "isVisiblePayWin",
          "defaultPayWay",
          "payData",
          "payWayArr",
          "name",
          "icon",
          "desc",
          "color"
        ],
        "actions": [],
        "enums": [],
        "actionFns": [
          "onClickWinPop",
          "onBridgeReady",
          "onPaySuccess"
        ],
        "components": []
      }
    },
    "modules": [],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "label0",
        "label": "请确认微信支付是否已完成"
      },
      {
        "key": "label1",
        "label": "已完成支付"
      },
      {
        "key": "label2",
        "label": "支付遇到问题，重新支付"
      },
      {
        "key": "label3",
        "label": "恭喜你"
      },
      {
        "key": "label4",
        "label": "会员激活成功, 您可以查看明星动态"
      },
      {
        "key": "label5",
        "label": "购买明星碎片与名人互动"
      },
      {
        "key": "label6",
        "label": "激活认证(2/2)"
      },
      {
        "key": "label7",
        "label": "缴纳会员活动费"
      }
    ],
    "fields": [
      {
        "key": "label0",
        "label": "请确认微信支付是否已完成"
      },
      {
        "key": "label1",
        "label": "已完成支付"
      },
      {
        "key": "label2",
        "label": "支付遇到问题，重新支付"
      },
      {
        "key": "label3",
        "label": "恭喜你"
      },
      {
        "key": "label4",
        "label": "会员激活成功, 您可以查看明星动态"
      },
      {
        "key": "label5",
        "label": "购买明星碎片与名人互动"
      },
      {
        "key": "label6",
        "label": "激活认证(2/2)"
      },
      {
        "key": "label7",
        "label": "缴纳会员活动费"
      }
    ],
    "filters": [
      {
        "key": "label0",
        "label": "请确认微信支付是否已完成"
      },
      {
        "key": "label1",
        "label": "已完成支付"
      },
      {
        "key": "label2",
        "label": "支付遇到问题，重新支付"
      },
      {
        "key": "label3",
        "label": "恭喜你"
      }
    ],
    "actions": [
      {
        "label": "onClickWinPop",
        "kind": "action"
      },
      {
        "label": "onBridgeReady",
        "kind": "action"
      },
      {
        "label": "onPaySuccess",
        "kind": "action"
      }
    ],
    "options": [],
    "metrics": [
      {
        "label": "setNum"
      },
      {
        "label": "isVisibleWin"
      },
      {
        "label": "isVisiblePayWin"
      },
      {
        "label": "defaultPayWay"
      },
      {
        "label": "payData"
      },
      {
        "label": "payWayArr"
      }
    ],
    "rows": [
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/CardMemberSet#0",
        "label0": "请确认微信支付是否已完成-12",
        "label1": "已完成支付-11",
        "label2": "支付遇到问题，重新支付-10",
        "label3": "恭喜你-99",
        "label4": "会员激活成功, 您可以查看明星动态-98",
        "label5": "购买明星碎片与名人互动-97",
        "label6": "激活认证(2/2)-96",
        "label7": "缴纳会员活动费-95"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/CardMemberSet#1",
        "label0": "请确认微信支付是否已完成-69",
        "label1": "已完成支付-70",
        "label2": "支付遇到问题，重新支付-71",
        "label3": "恭喜你-72",
        "label4": "会员激活成功, 您可以查看明星动态-73",
        "label5": "购买明星碎片与名人互动-74",
        "label6": "激活认证(2/2)-75",
        "label7": "缴纳会员活动费-76"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/CardMemberSet#2",
        "label0": "请确认微信支付是否已完成-96",
        "label1": "已完成支付-95",
        "label2": "支付遇到问题，重新支付-98",
        "label3": "恭喜你-97",
        "label4": "会员激活成功, 您可以查看明星动态-10",
        "label5": "购买明星碎片与名人互动-99",
        "label6": "激活认证(2/2)-12",
        "label7": "缴纳会员活动费-11"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/CardMemberSet#3",
        "label0": "请确认微信支付是否已完成-37",
        "label1": "已完成支付-38",
        "label2": "支付遇到问题，重新支付-35",
        "label3": "恭喜你-36",
        "label4": "会员激活成功, 您可以查看明星动态-41",
        "label5": "购买明星碎片与名人互动-42",
        "label6": "激活认证(2/2)-39",
        "label7": "缴纳会员活动费-40"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/CardMemberSet#4",
        "label0": "请确认微信支付是否已完成-24",
        "label1": "已完成支付-23",
        "label2": "支付遇到问题，重新支付-22",
        "label3": "恭喜你-21",
        "label4": "会员激活成功, 您可以查看明星动态-28",
        "label5": "购买明星碎片与名人互动-27",
        "label6": "激活认证(2/2)-26",
        "label7": "缴纳会员活动费-25"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/CardMemberSet#5",
        "label0": "请确认微信支付是否已完成-51",
        "label1": "已完成支付-52",
        "label2": "支付遇到问题，重新支付-53",
        "label3": "恭喜你-54",
        "label4": "会员激活成功, 您可以查看明星动态-47",
        "label5": "购买明星碎片与名人互动-48",
        "label6": "激活认证(2/2)-49",
        "label7": "缴纳会员活动费-50"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/CardMemberSet#6",
        "label0": "请确认微信支付是否已完成-36",
        "label1": "已完成支付-35",
        "label2": "支付遇到问题，重新支付-38",
        "label3": "恭喜你-37",
        "label4": "会员激活成功, 您可以查看明星动态-32",
        "label5": "购买明星碎片与名人互动-31",
        "label6": "激活认证(2/2)-34",
        "label7": "缴纳会员活动费-33"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/CardMemberSet#7",
        "label0": "请确认微信支付是否已完成-17",
        "label1": "已完成支付-18",
        "label2": "支付遇到问题，重新支付-15",
        "label3": "恭喜你-16",
        "label4": "会员激活成功, 您可以查看明星动态-13",
        "label5": "购买明星碎片与名人互动-14",
        "label6": "激活认证(2/2)-11",
        "label7": "缴纳会员活动费-12"
      }
    ],
    "profile": null,
    "files": [
      {
        "file": "index.vue",
        "lines": 0
      }
    ],
    "confidence": 0.6
  },
  {
    "key": "starzs_web_v2的副本::src/pages/app/views/HomePage",
    "label": "HomePage",
    "name": "src/pages/app/views/HomePage",
    "page": {
      "path": "/homepage",
      "rawPath": "/homepage",
      "name": "HomePage",
      "kind": "home",
      "dir": "src/pages/app/views/HomePage",
      "from": "route",
      "content": {
        "labels": [
          "预约名人",
          "预约",
          "星指数TOP5",
          "热门星",
          "星头条",
          "全部",
          "无数据"
        ],
        "stateKeys": [
          "flagNotice",
          "dataBanner",
          "dataTicket",
          "dataNews",
          "dataTop5",
          "dataTicketList"
        ],
        "actions": [],
        "enums": [],
        "actionFns": [
          "cmdSocket",
          "loadDataHttp",
          "loadDataWs",
          "emitData",
          "onToLink",
          "onToLinkNotice"
        ],
        "components": []
      }
    },
    "modules": [],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "label0",
        "label": "预约名人"
      },
      {
        "key": "label1",
        "label": "预约"
      },
      {
        "key": "label2",
        "label": "星指数TOP5"
      },
      {
        "key": "label3",
        "label": "热门星"
      },
      {
        "key": "label4",
        "label": "星头条"
      },
      {
        "key": "label5",
        "label": "全部"
      },
      {
        "key": "label6",
        "label": "无数据"
      }
    ],
    "fields": [
      {
        "key": "label0",
        "label": "预约名人"
      },
      {
        "key": "label1",
        "label": "预约"
      },
      {
        "key": "label2",
        "label": "星指数TOP5"
      },
      {
        "key": "label3",
        "label": "热门星"
      },
      {
        "key": "label4",
        "label": "星头条"
      },
      {
        "key": "label5",
        "label": "全部"
      },
      {
        "key": "label6",
        "label": "无数据"
      }
    ],
    "filters": [
      {
        "key": "label0",
        "label": "预约名人"
      },
      {
        "key": "label1",
        "label": "预约"
      },
      {
        "key": "label2",
        "label": "星指数TOP5"
      },
      {
        "key": "label3",
        "label": "热门星"
      }
    ],
    "actions": [
      {
        "label": "cmdSocket",
        "kind": "action"
      },
      {
        "label": "loadDataHttp",
        "kind": "action"
      },
      {
        "label": "loadDataWs",
        "kind": "action"
      },
      {
        "label": "emitData",
        "kind": "action"
      },
      {
        "label": "onToLink",
        "kind": "action"
      }
    ],
    "options": [],
    "metrics": [
      {
        "label": "flagNotice"
      },
      {
        "label": "dataBanner"
      },
      {
        "label": "dataTicket"
      },
      {
        "label": "dataNews"
      },
      {
        "label": "dataTop5"
      },
      {
        "label": "dataTicketList"
      }
    ],
    "rows": [
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/HomePage#0",
        "label0": "预约名人-24",
        "label1": "预约-23",
        "label2": "星指数TOP5-22",
        "label3": "热门星-21",
        "label4": "星头条-28",
        "label5": "全部-27",
        "label6": "无数据-26"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/HomePage#1",
        "label0": "预约名人-85",
        "label1": "预约-86",
        "label2": "星指数TOP5-87",
        "label3": "热门星-88",
        "label4": "星头条-81",
        "label5": "全部-82",
        "label6": "无数据-83"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/HomePage#2",
        "label0": "预约名人-46",
        "label1": "预约-45",
        "label2": "星指数TOP5-48",
        "label3": "热门星-47",
        "label4": "星头条-42",
        "label5": "全部-41",
        "label6": "无数据-44"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/HomePage#3",
        "label0": "预约名人-23",
        "label1": "预约-24",
        "label2": "星指数TOP5-21",
        "label3": "热门星-22",
        "label4": "星头条-19",
        "label5": "全部-20",
        "label6": "无数据-17"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/HomePage#4",
        "label0": "预约名人-72",
        "label1": "预约-71",
        "label2": "星指数TOP5-70",
        "label3": "热门星-69",
        "label4": "星头条-68",
        "label5": "全部-67",
        "label6": "无数据-66"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/HomePage#5",
        "label0": "预约名人-87",
        "label1": "预约-88",
        "label2": "星指数TOP5-89",
        "label3": "热门星-90",
        "label4": "星头条-91",
        "label5": "全部-92",
        "label6": "无数据-93"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/HomePage#6",
        "label0": "预约名人-98",
        "label1": "预约-97",
        "label2": "星指数TOP5-10",
        "label3": "热门星-99",
        "label4": "星头条-12",
        "label5": "全部-11",
        "label6": "无数据-14"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/HomePage#7",
        "label0": "预约名人-45",
        "label1": "预约-46",
        "label2": "星指数TOP5-43",
        "label3": "热门星-44",
        "label4": "星头条-49",
        "label5": "全部-36",
        "label6": "无数据-47"
      }
    ],
    "profile": null,
    "files": [
      {
        "file": "index.vue",
        "lines": 0
      }
    ],
    "confidence": 0.6
  },
  {
    "key": "starzs_web_v2的副本::src/pages/app/views/BankTel",
    "label": "BankTel",
    "name": "src/pages/app/views/BankTel",
    "page": {
      "path": "/banktel",
      "rawPath": "/banktel",
      "name": "BankTel",
      "kind": "form",
      "dir": "src/pages/app/views/BankTel",
      "from": "route",
      "content": {
        "labels": [
          "本次操作需要短信确认",
          "请输入",
          "收到的短信验证码",
          "请输入短信验证码",
          "请输入验证码"
        ],
        "stateKeys": [
          "setWaitTime",
          "isResSendCode",
          "smsCode"
        ],
        "actions": [
          "bankCardServe"
        ],
        "enums": [],
        "actionFns": [
          "setIntervalVer",
          "onOk",
          "postVerifyTel"
        ],
        "components": []
      }
    },
    "modules": [],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "label0",
        "label": "本次操作需要短信确认"
      },
      {
        "key": "label1",
        "label": "请输入"
      },
      {
        "key": "label2",
        "label": "收到的短信验证码"
      },
      {
        "key": "label3",
        "label": "请输入短信验证码"
      },
      {
        "key": "label4",
        "label": "请输入验证码"
      }
    ],
    "fields": [
      {
        "key": "label0",
        "label": "本次操作需要短信确认"
      },
      {
        "key": "label1",
        "label": "请输入"
      },
      {
        "key": "label2",
        "label": "收到的短信验证码"
      },
      {
        "key": "label3",
        "label": "请输入短信验证码"
      },
      {
        "key": "label4",
        "label": "请输入验证码"
      }
    ],
    "filters": [
      {
        "key": "label0",
        "label": "本次操作需要短信确认"
      },
      {
        "key": "label1",
        "label": "请输入"
      },
      {
        "key": "label2",
        "label": "收到的短信验证码"
      },
      {
        "key": "label3",
        "label": "请输入短信验证码"
      }
    ],
    "actions": [
      {
        "label": "setIntervalVer",
        "kind": "action"
      },
      {
        "label": "onOk",
        "kind": "action"
      },
      {
        "label": "postVerifyTel",
        "kind": "action"
      }
    ],
    "options": [],
    "metrics": [
      {
        "label": "setWaitTime"
      },
      {
        "label": "isResSendCode"
      },
      {
        "label": "smsCode"
      }
    ],
    "rows": [
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/BankTel#0",
        "label0": "本次操作需要短信确认-73",
        "label1": "请输入-74",
        "label2": "收到的短信验证码-75",
        "label3": "请输入短信验证码-76",
        "label4": "请输入验证码-77"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/BankTel#1",
        "label0": "本次操作需要短信确认-92",
        "label1": "请输入-91",
        "label2": "收到的短信验证码-14",
        "label3": "请输入短信验证码-13",
        "label4": "请输入验证码-12"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/BankTel#2",
        "label0": "本次操作需要短信确认-27",
        "label1": "请输入-28",
        "label2": "收到的短信验证码-25",
        "label3": "请输入短信验证码-26",
        "label4": "请输入验证码-31"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/BankTel#3",
        "label0": "本次操作需要短信确认-10",
        "label1": "请输入-99",
        "label2": "收到的短信验证码-12",
        "label3": "请输入短信验证码-11",
        "label4": "请输入验证码-14"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/BankTel#4",
        "label0": "本次操作需要短信确认-55",
        "label1": "请输入-56",
        "label2": "收到的短信验证码-57",
        "label3": "请输入短信验证码-58",
        "label4": "请输入验证码-51"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/BankTel#5",
        "label0": "本次操作需要短信确认-28",
        "label1": "请输入-27",
        "label2": "收到的短信验证码-26",
        "label3": "请输入短信验证码-25",
        "label4": "请输入验证码-32"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/BankTel#6",
        "label0": "本次操作需要短信确认-21",
        "label1": "请输入-22",
        "label2": "收到的短信验证码-19",
        "label3": "请输入短信验证码-20",
        "label4": "请输入验证码-17"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/BankTel#7",
        "label0": "本次操作需要短信确认-40",
        "label1": "请输入-39",
        "label2": "收到的短信验证码-42",
        "label3": "请输入短信验证码-41",
        "label4": "请输入验证码-36"
      }
    ],
    "profile": null,
    "files": [
      {
        "file": "index.vue",
        "lines": 0
      }
    ],
    "confidence": 0.6
  },
  {
    "key": "starzs_web_v2的副本::src/pages/app/views/CelebrityInfo",
    "label": "CelebrityInfo",
    "name": "src/pages/app/views/CelebrityInfo",
    "page": {
      "path": "/celebrityinfo",
      "rawPath": "/celebrityinfo",
      "name": "CelebrityInfo",
      "kind": "detail",
      "dir": "src/pages/app/views/CelebrityInfo",
      "from": "dir",
      "content": {
        "labels": [
          "名人详情",
          "当前指数：",
          "拍卖中",
          "目前拥有该明星碎片：",
          "获取碎片"
        ],
        "stateKeys": [
          "newTip",
          "currentId",
          "navBars",
          "id",
          "name",
          "corner",
          "dynamicData",
          "evaluateData",
          "celebrityInfo",
          "indexInfo",
          "serviceList",
          "chips",
          "isAdd"
        ],
        "actions": [],
        "enums": [],
        "actionFns": [
          "cmdSocket",
          "onSelectNavBar",
          "emitData",
          "initTip"
        ],
        "components": [
          {
            "name": "Tip",
            "from": "vue-template"
          },
          {
            "name": "Synopsis",
            "from": "./Synopsis"
          },
          {
            "name": "Dynamic",
            "from": "./Dynamic"
          },
          {
            "name": "Evaluate",
            "from": "./Evaluate"
          }
        ]
      }
    },
    "modules": [],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "label0",
        "label": "名人详情"
      },
      {
        "key": "label1",
        "label": "当前指数："
      },
      {
        "key": "label2",
        "label": "拍卖中"
      },
      {
        "key": "label3",
        "label": "目前拥有该明星碎片："
      },
      {
        "key": "label4",
        "label": "获取碎片"
      }
    ],
    "fields": [
      {
        "key": "label0",
        "label": "名人详情"
      },
      {
        "key": "label1",
        "label": "当前指数："
      },
      {
        "key": "label2",
        "label": "拍卖中"
      },
      {
        "key": "label3",
        "label": "目前拥有该明星碎片："
      },
      {
        "key": "label4",
        "label": "获取碎片"
      }
    ],
    "filters": [
      {
        "key": "label0",
        "label": "名人详情"
      },
      {
        "key": "label1",
        "label": "当前指数："
      },
      {
        "key": "label2",
        "label": "拍卖中"
      },
      {
        "key": "label3",
        "label": "目前拥有该明星碎片："
      }
    ],
    "actions": [
      {
        "label": "cmdSocket",
        "kind": "action"
      },
      {
        "label": "onSelectNavBar",
        "kind": "action"
      },
      {
        "label": "emitData",
        "kind": "action"
      },
      {
        "label": "initTip",
        "kind": "action"
      }
    ],
    "options": [],
    "metrics": [
      {
        "label": "newTip"
      },
      {
        "label": "currentId"
      },
      {
        "label": "navBars"
      },
      {
        "label": "id"
      },
      {
        "label": "name"
      },
      {
        "label": "corner"
      }
    ],
    "rows": [
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/CelebrityInfo#0",
        "label0": "名人详情-81",
        "label1": "当前指数：-82",
        "label2": "拍卖中-79",
        "label3": "目前拥有该明星碎片：-80",
        "label4": "获取碎片-77"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/CelebrityInfo#1",
        "label0": "名人详情-74",
        "label1": "当前指数：-73",
        "label2": "拍卖中-76",
        "label3": "目前拥有该明星碎片：-75",
        "label4": "获取碎片-70"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/CelebrityInfo#2",
        "label0": "名人详情-57",
        "label1": "当前指数：-58",
        "label2": "拍卖中-59",
        "label3": "目前拥有该明星碎片：-60",
        "label4": "获取碎片-53"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/CelebrityInfo#3",
        "label0": "名人详情-90",
        "label1": "当前指数：-89",
        "label2": "拍卖中-88",
        "label3": "目前拥有该明星碎片：-87",
        "label4": "获取碎片-94"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/CelebrityInfo#4",
        "label0": "名人详情-27",
        "label1": "当前指数：-28",
        "label2": "拍卖中-25",
        "label3": "目前拥有该明星碎片：-26",
        "label4": "获取碎片-31"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/CelebrityInfo#5",
        "label0": "名人详情-20",
        "label1": "当前指数：-19",
        "label2": "拍卖中-22",
        "label3": "目前拥有该明星碎片：-21",
        "label4": "获取碎片-24"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/CelebrityInfo#6",
        "label0": "名人详情-29",
        "label1": "当前指数：-30",
        "label2": "拍卖中-31",
        "label3": "目前拥有该明星碎片：-32",
        "label4": "获取碎片-33"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/CelebrityInfo#7",
        "label0": "名人详情-56",
        "label1": "当前指数：-55",
        "label2": "拍卖中-54",
        "label3": "目前拥有该明星碎片：-53",
        "label4": "获取碎片-52"
      }
    ],
    "profile": null,
    "files": [
      {
        "file": "index.vue",
        "lines": 0
      }
    ],
    "confidence": 0.6
  },
  {
    "key": "starzs_web_v2的副本::src/pages/app/views/SetCancel",
    "label": "SetCancel",
    "name": "src/pages/app/views/SetCancel",
    "page": {
      "path": "/setcancel",
      "rawPath": "/setcancel",
      "name": "SetCancel",
      "kind": "other",
      "dir": "src/pages/app/views/SetCancel",
      "from": "dir",
      "content": {
        "labels": [
          "充值结果",
          "充值失败，请重试",
          "充值金额：",
          "继续充值"
        ],
        "stateKeys": [],
        "actions": [],
        "enums": [],
        "actionFns": [
          "onToLnk"
        ],
        "components": []
      }
    },
    "modules": [],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "label0",
        "label": "充值结果"
      },
      {
        "key": "label1",
        "label": "充值失败，请重试"
      },
      {
        "key": "label2",
        "label": "充值金额："
      },
      {
        "key": "label3",
        "label": "继续充值"
      }
    ],
    "fields": [
      {
        "key": "label0",
        "label": "充值结果"
      },
      {
        "key": "label1",
        "label": "充值失败，请重试"
      },
      {
        "key": "label2",
        "label": "充值金额："
      },
      {
        "key": "label3",
        "label": "继续充值"
      }
    ],
    "filters": [
      {
        "key": "label0",
        "label": "充值结果"
      },
      {
        "key": "label1",
        "label": "充值失败，请重试"
      },
      {
        "key": "label2",
        "label": "充值金额："
      },
      {
        "key": "label3",
        "label": "继续充值"
      }
    ],
    "actions": [
      {
        "label": "onToLnk",
        "kind": "action"
      }
    ],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/SetCancel#0",
        "label0": "充值结果-52",
        "label1": "充值失败，请重试-51",
        "label2": "145",
        "label3": "继续充值-53"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/SetCancel#1",
        "label0": "充值结果-23",
        "label1": "充值失败，请重试-24",
        "label2": "482",
        "label3": "继续充值-22"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/SetCancel#2",
        "label0": "充值结果-94",
        "label1": "充值失败，请重试-93",
        "label2": "503",
        "label3": "继续充值-91"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/SetCancel#3",
        "label0": "充值结果-95",
        "label1": "充值失败，请重试-96",
        "label2": "248",
        "label3": "继续充值-98"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/SetCancel#4",
        "label0": "充值结果-54",
        "label1": "充值失败，请重试-53",
        "label2": "817",
        "label3": "继续充值-55"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/SetCancel#5",
        "label0": "充值结果-67",
        "label1": "充值失败，请重试-68",
        "label2": "66",
        "label3": "继续充值-66"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/SetCancel#6",
        "label0": "充值结果-66",
        "label1": "充值失败，请重试-65",
        "label2": "675",
        "label3": "继续充值-63"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/SetCancel#7",
        "label0": "充值结果-41",
        "label1": "充值失败，请重试-42",
        "label2": "284",
        "label3": "继续充值-44"
      }
    ],
    "profile": null,
    "files": [
      {
        "file": "index.vue",
        "lines": 0
      }
    ],
    "confidence": 0.6
  },
  {
    "key": "starzs_web_v2的副本::src/pages/app/views/SetOk",
    "label": "SetOk",
    "name": "src/pages/app/views/SetOk",
    "page": {
      "path": "/setok",
      "rawPath": "/setok",
      "name": "SetOk",
      "kind": "other",
      "dir": "src/pages/app/views/SetOk",
      "from": "dir",
      "content": {
        "labels": [
          "充值结果",
          "充值成功",
          "充值金额：",
          "确定"
        ],
        "stateKeys": [],
        "actions": [],
        "enums": [],
        "actionFns": [
          "onToLnk"
        ],
        "components": []
      }
    },
    "modules": [],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "label0",
        "label": "充值结果"
      },
      {
        "key": "label1",
        "label": "充值成功"
      },
      {
        "key": "label2",
        "label": "充值金额："
      },
      {
        "key": "label3",
        "label": "确定"
      }
    ],
    "fields": [
      {
        "key": "label0",
        "label": "充值结果"
      },
      {
        "key": "label1",
        "label": "充值成功"
      },
      {
        "key": "label2",
        "label": "充值金额："
      },
      {
        "key": "label3",
        "label": "确定"
      }
    ],
    "filters": [
      {
        "key": "label0",
        "label": "充值结果"
      },
      {
        "key": "label1",
        "label": "充值成功"
      },
      {
        "key": "label2",
        "label": "充值金额："
      },
      {
        "key": "label3",
        "label": "确定"
      }
    ],
    "actions": [
      {
        "label": "onToLnk",
        "kind": "action"
      }
    ],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/SetOk#0",
        "label0": "充值结果-62",
        "label1": "充值成功-61",
        "label2": "145",
        "label3": "确定-63"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/SetOk#1",
        "label0": "充值结果-55",
        "label1": "充值成功-56",
        "label2": "574",
        "label3": "确定-54"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/SetOk#2",
        "label0": "充值结果-98",
        "label1": "充值成功-97",
        "label2": "967",
        "label3": "确定-95"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/SetOk#3",
        "label0": "充值结果-57",
        "label1": "充值成功-58",
        "label2": "980",
        "label3": "确定-60"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/SetOk#4",
        "label0": "充值结果-12",
        "label1": "充值成功-11",
        "label2": "705",
        "label3": "确定-13"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/SetOk#5",
        "label0": "充值结果-33",
        "label1": "充值成功-34",
        "label2": "162",
        "label3": "确定-32"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/SetOk#6",
        "label0": "充值结果-42",
        "label1": "充值成功-41",
        "label2": "731",
        "label3": "确定-39"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/SetOk#7",
        "label0": "充值结果-99",
        "label1": "充值成功-10",
        "label2": "412",
        "label3": "确定-12"
      }
    ],
    "profile": null,
    "files": [
      {
        "file": "index.vue",
        "lines": 0
      }
    ],
    "confidence": 0.6
  },
  {
    "key": "starzs_web_v2的副本::src/pages/app/views/BankSelect",
    "label": "BankSelect",
    "name": "src/pages/app/views/BankSelect",
    "page": {
      "path": "/bankselect",
      "rawPath": "/bankselect",
      "name": "BankSelect",
      "kind": "other",
      "dir": "src/pages/app/views/BankSelect",
      "from": "dir",
      "content": {
        "labels": [
          "选择银行卡",
          "绑定新的银行卡"
        ],
        "stateKeys": [],
        "actions": [
          "TEMPDATA"
        ],
        "enums": [],
        "actionFns": [
          "toLink",
          "toSelectBank"
        ],
        "components": []
      }
    },
    "modules": [],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "label0",
        "label": "选择银行卡"
      },
      {
        "key": "label1",
        "label": "绑定新的银行卡"
      }
    ],
    "fields": [
      {
        "key": "label0",
        "label": "选择银行卡"
      },
      {
        "key": "label1",
        "label": "绑定新的银行卡"
      }
    ],
    "filters": [
      {
        "key": "label0",
        "label": "选择银行卡"
      },
      {
        "key": "label1",
        "label": "绑定新的银行卡"
      }
    ],
    "actions": [
      {
        "label": "toLink",
        "kind": "action"
      },
      {
        "label": "toSelectBank",
        "kind": "action"
      }
    ],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/BankSelect#0",
        "label0": "选择银行卡-78",
        "label1": "绑定新的银行卡-77"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/BankSelect#1",
        "label0": "选择银行卡-85",
        "label1": "绑定新的银行卡-86"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/BankSelect#2",
        "label0": "选择银行卡-24",
        "label1": "绑定新的银行卡-23"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/BankSelect#3",
        "label0": "选择银行卡-87",
        "label1": "绑定新的银行卡-88"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/BankSelect#4",
        "label0": "选择银行卡-42",
        "label1": "绑定新的银行卡-41"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/BankSelect#5",
        "label0": "选择银行卡-49",
        "label1": "绑定新的银行卡-50"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/BankSelect#6",
        "label0": "选择银行卡-58",
        "label1": "绑定新的银行卡-57"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/BankSelect#7",
        "label0": "选择银行卡-39",
        "label1": "绑定新的银行卡-40"
      }
    ],
    "profile": null,
    "files": [
      {
        "file": "index.vue",
        "lines": 0
      }
    ],
    "confidence": 0.6
  },
  {
    "key": "starzs_web_v2的副本::src/pages/app/views/CelebrityOffer",
    "label": "CelebrityOffer",
    "name": "src/pages/app/views/CelebrityOffer",
    "page": {
      "path": "/celebrityoffer",
      "rawPath": "/celebrityoffer",
      "name": "CelebrityOffer",
      "kind": "other",
      "dir": "src/pages/app/views/CelebrityOffer",
      "from": "dir",
      "content": {
        "labels": [
          "所有出价",
          "暂未出价"
        ],
        "stateKeys": [
          "saleList"
        ],
        "actions": [],
        "enums": [],
        "actionFns": [],
        "components": [
          {
            "name": "defaultHead",
            "from": "../../assets/avator_xhpi.png"
          }
        ]
      }
    },
    "modules": [],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "label0",
        "label": "所有出价"
      },
      {
        "key": "label1",
        "label": "暂未出价"
      }
    ],
    "fields": [
      {
        "key": "label0",
        "label": "所有出价"
      },
      {
        "key": "label1",
        "label": "暂未出价"
      }
    ],
    "filters": [
      {
        "key": "label0",
        "label": "所有出价"
      },
      {
        "key": "label1",
        "label": "暂未出价"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [
      {
        "label": "saleList"
      }
    ],
    "rows": [
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/CelebrityOffer#0",
        "label0": "所有出价-93",
        "label1": "暂未出价-94"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/CelebrityOffer#1",
        "label0": "所有出价-26",
        "label1": "暂未出价-25"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/CelebrityOffer#2",
        "label0": "所有出价-65",
        "label1": "暂未出价-66"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/CelebrityOffer#3",
        "label0": "所有出价-94",
        "label1": "暂未出价-93"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/CelebrityOffer#4",
        "label0": "所有出价-11",
        "label1": "暂未出价-12"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/CelebrityOffer#5",
        "label0": "所有出价-78",
        "label1": "暂未出价-77"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/CelebrityOffer#6",
        "label0": "所有出价-53",
        "label1": "暂未出价-54"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/CelebrityOffer#7",
        "label0": "所有出价-38",
        "label1": "暂未出价-37"
      }
    ],
    "profile": null,
    "files": [
      {
        "file": "index.vue",
        "lines": 0
      }
    ],
    "confidence": 0.6
  },
  {
    "key": "starzs_web_v2的副本::src/pages/app/views/Member",
    "label": "Member",
    "name": "src/pages/app/views/Member",
    "page": {
      "path": "/member",
      "rawPath": "/member",
      "name": "Member",
      "kind": "account",
      "dir": "src/pages/app/views/Member",
      "from": "route",
      "content": {
        "labels": [
          "会员",
          "充值提现"
        ],
        "stateKeys": [
          "barArray",
          "name",
          "path"
        ],
        "actions": [],
        "enums": [],
        "actionFns": [],
        "components": []
      }
    },
    "modules": [],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "label0",
        "label": "会员"
      },
      {
        "key": "label1",
        "label": "充值提现"
      }
    ],
    "fields": [
      {
        "key": "label0",
        "label": "会员"
      },
      {
        "key": "label1",
        "label": "充值提现"
      }
    ],
    "filters": [
      {
        "key": "label0",
        "label": "会员"
      },
      {
        "key": "label1",
        "label": "充值提现"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [
      {
        "label": "barArray"
      },
      {
        "label": "name"
      },
      {
        "label": "path"
      }
    ],
    "rows": [
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/Member#0",
        "label0": "会员-72",
        "label1": "充值提现-71"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/Member#1",
        "label0": "会员-55",
        "label1": "充值提现-56"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/Member#2",
        "label0": "会员-18",
        "label1": "充值提现-17"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/Member#3",
        "label0": "会员-89",
        "label1": "充值提现-90"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/Member#4",
        "label0": "会员-66",
        "label1": "充值提现-65"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/Member#5",
        "label0": "会员-27",
        "label1": "充值提现-28"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/Member#6",
        "label0": "会员-34",
        "label1": "充值提现-33"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/Member#7",
        "label0": "会员-33",
        "label1": "充值提现-34"
      }
    ],
    "profile": null,
    "files": [
      {
        "file": "index.vue",
        "lines": 0
      }
    ],
    "confidence": 0.6
  },
  {
    "key": "starzs_web_v2的副本::src/pages/app/views/SysSet",
    "label": "SysSet",
    "name": "src/pages/app/views/SysSet",
    "page": {
      "path": "/sysset",
      "rawPath": "/sysset",
      "name": "SysSet",
      "kind": "config",
      "dir": "src/pages/app/views/SysSet",
      "from": "route",
      "content": {
        "labels": [
          "设置",
          "退出登录"
        ],
        "stateKeys": [
          "fileArrs",
          "isSignIn"
        ],
        "actions": [
          "signout"
        ],
        "enums": [],
        "actionFns": [
          "onClickLink"
        ],
        "components": []
      }
    },
    "modules": [],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "label0",
        "label": "设置"
      },
      {
        "key": "label1",
        "label": "退出登录"
      }
    ],
    "fields": [
      {
        "key": "label0",
        "label": "设置"
      },
      {
        "key": "label1",
        "label": "退出登录"
      }
    ],
    "filters": [
      {
        "key": "label0",
        "label": "设置"
      },
      {
        "key": "label1",
        "label": "退出登录"
      }
    ],
    "actions": [
      {
        "label": "onClickLink",
        "kind": "action"
      }
    ],
    "options": [],
    "metrics": [
      {
        "label": "fileArrs"
      },
      {
        "label": "isSignIn"
      }
    ],
    "rows": [
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/SysSet#0",
        "label0": "设置-35",
        "label1": "退出登录-36"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/SysSet#1",
        "label0": "设置-52",
        "label1": "退出登录-51"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/SysSet#2",
        "label0": "设置-31",
        "label1": "退出登录-32"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/SysSet#3",
        "label0": "设置-34",
        "label1": "退出登录-33"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/SysSet#4",
        "label0": "设置-33",
        "label1": "退出登录-34"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/SysSet#5",
        "label0": "设置-58",
        "label1": "退出登录-57"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/SysSet#6",
        "label0": "设置-23",
        "label1": "退出登录-24"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/SysSet#7",
        "label0": "设置-84",
        "label1": "退出登录-83"
      }
    ],
    "profile": null,
    "files": [
      {
        "file": "index.vue",
        "lines": 0
      }
    ],
    "confidence": 0.6
  },
  {
    "key": "starzs_web_v2的副本::src/pages/app/views/Celebrity",
    "label": "Celebrity",
    "name": "src/pages/app/views/Celebrity",
    "page": {
      "path": "/celebrity",
      "rawPath": "/celebrity",
      "name": "Celebrity",
      "kind": "other",
      "dir": "src/pages/app/views/Celebrity",
      "from": "route",
      "content": {
        "labels": [
          "名人商城"
        ],
        "stateKeys": [
          "currentTabNav",
          "list",
          "result",
          "tabs"
        ],
        "actions": [],
        "enums": [],
        "actionFns": [
          "cmdSocket",
          "onChangeNavBar",
          "getList",
          "emitData",
          "onClickEmit",
          "initData",
          "onClickInfo"
        ],
        "components": []
      }
    },
    "modules": [],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "label0",
        "label": "名人商城"
      }
    ],
    "fields": [
      {
        "key": "label0",
        "label": "名人商城"
      }
    ],
    "filters": [
      {
        "key": "label0",
        "label": "名人商城"
      }
    ],
    "actions": [
      {
        "label": "cmdSocket",
        "kind": "action"
      },
      {
        "label": "onChangeNavBar",
        "kind": "action"
      },
      {
        "label": "getList",
        "kind": "action"
      },
      {
        "label": "emitData",
        "kind": "action"
      },
      {
        "label": "onClickEmit",
        "kind": "action"
      }
    ],
    "options": [],
    "metrics": [
      {
        "label": "currentTabNav"
      },
      {
        "label": "list"
      },
      {
        "label": "result"
      },
      {
        "label": "tabs"
      }
    ],
    "rows": [
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/Celebrity#0",
        "label0": "名人商城-49"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/Celebrity#1",
        "label0": "名人商城-40"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/Celebrity#2",
        "label0": "名人商城-99"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/Celebrity#3",
        "label0": "名人商城-26"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/Celebrity#4",
        "label0": "名人商城-61"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/Celebrity#5",
        "label0": "名人商城-12"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/Celebrity#6",
        "label0": "名人商城-83"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/Celebrity#7",
        "label0": "名人商城-84"
      }
    ],
    "profile": null,
    "files": [
      {
        "file": "index.vue",
        "lines": 0
      }
    ],
    "confidence": 0.6
  },
  {
    "key": "starzs_web_v2的副本::src/pages/app/views/HelpCenter",
    "label": "r",
    "name": "src/pages/app/views/HelpCenter",
    "page": {
      "path": "/helpcenter",
      "rawPath": "/helpcenter",
      "name": "r",
      "kind": "account",
      "dir": "src/pages/app/views/HelpCenter",
      "from": "route",
      "content": {
        "labels": [
          "帮助中心"
        ],
        "stateKeys": [
          "fileArrs"
        ],
        "actions": [],
        "enums": [],
        "actionFns": [
          "onClickLink"
        ],
        "components": []
      }
    },
    "modules": [],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "label0",
        "label": "帮助中心"
      }
    ],
    "fields": [
      {
        "key": "label0",
        "label": "帮助中心"
      }
    ],
    "filters": [
      {
        "key": "label0",
        "label": "帮助中心"
      }
    ],
    "actions": [
      {
        "label": "onClickLink",
        "kind": "action"
      }
    ],
    "options": [],
    "metrics": [
      {
        "label": "fileArrs"
      }
    ],
    "rows": [
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/HelpCenter#0",
        "label0": "帮助中心-48"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/HelpCenter#1",
        "label0": "帮助中心-13"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/HelpCenter#2",
        "label0": "帮助中心-96"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/HelpCenter#3",
        "label0": "帮助中心-21"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/HelpCenter#4",
        "label0": "帮助中心-38"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/HelpCenter#5",
        "label0": "帮助中心-95"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/HelpCenter#6",
        "label0": "帮助中心-86"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/HelpCenter#7",
        "label0": "帮助中心-91"
      }
    ],
    "profile": null,
    "files": [
      {
        "file": "index.vue",
        "lines": 0
      }
    ],
    "confidence": 0.6
  },
  {
    "key": "starzs_web_v2的副本::src/pages/app/views/OnlineService",
    "label": "r",
    "name": "src/pages/app/views/OnlineService",
    "page": {
      "path": "/onlineservice",
      "rawPath": "/onlineservice",
      "name": "r",
      "kind": "other",
      "dir": "src/pages/app/views/OnlineService",
      "from": "route",
      "content": {
        "labels": [
          "在线客服"
        ],
        "stateKeys": [
          "featuresArr",
          "title",
          "path",
          "icon"
        ],
        "actions": [],
        "enums": [],
        "actionFns": [
          "onClickLink"
        ],
        "components": []
      }
    },
    "modules": [],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "label0",
        "label": "在线客服"
      }
    ],
    "fields": [
      {
        "key": "label0",
        "label": "在线客服"
      }
    ],
    "filters": [
      {
        "key": "label0",
        "label": "在线客服"
      }
    ],
    "actions": [
      {
        "label": "onClickLink",
        "kind": "action"
      }
    ],
    "options": [],
    "metrics": [
      {
        "label": "featuresArr"
      },
      {
        "label": "title"
      },
      {
        "label": "path"
      },
      {
        "label": "icon"
      }
    ],
    "rows": [
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/OnlineService#0",
        "label0": "在线客服-48"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/OnlineService#1",
        "label0": "在线客服-15"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/OnlineService#2",
        "label0": "在线客服-20"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/OnlineService#3",
        "label0": "在线客服-25"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/OnlineService#4",
        "label0": "在线客服-72"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/OnlineService#5",
        "label0": "在线客服-37"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/OnlineService#6",
        "label0": "在线客服-30"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/OnlineService#7",
        "label0": "在线客服-45"
      }
    ],
    "profile": null,
    "files": [
      {
        "file": "index.vue",
        "lines": 0
      }
    ],
    "confidence": 0.6
  },
  {
    "key": "starzs_web_v2的副本::src/pages/app/views/SharePage",
    "label": "r",
    "name": "src/pages/app/views/SharePage",
    "page": {
      "path": "/sharepage",
      "rawPath": "/sharepage",
      "name": "r",
      "kind": "other",
      "dir": "src/pages/app/views/SharePage",
      "from": "route",
      "content": {
        "labels": [
          "分享页"
        ],
        "stateKeys": [
          "fileArrs",
          "isSignIn",
          "config",
          "value",
          "https",
          "size"
        ],
        "actions": [
          "signout"
        ],
        "enums": [],
        "actionFns": [
          "onClickLink"
        ],
        "components": []
      }
    },
    "modules": [],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "label0",
        "label": "分享页"
      }
    ],
    "fields": [
      {
        "key": "label0",
        "label": "分享页"
      }
    ],
    "filters": [
      {
        "key": "label0",
        "label": "分享页"
      }
    ],
    "actions": [
      {
        "label": "onClickLink",
        "kind": "action"
      }
    ],
    "options": [],
    "metrics": [
      {
        "label": "fileArrs"
      },
      {
        "label": "isSignIn"
      },
      {
        "label": "config"
      },
      {
        "label": "value"
      },
      {
        "label": "https"
      },
      {
        "label": "size"
      }
    ],
    "rows": [
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/SharePage#0",
        "label0": "分享页-68"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/SharePage#1",
        "label0": "分享页-87"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/SharePage#2",
        "label0": "分享页-44"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/SharePage#3",
        "label0": "分享页-19"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/SharePage#4",
        "label0": "分享页-58"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/SharePage#5",
        "label0": "分享页-81"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/SharePage#6",
        "label0": "分享页-54"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/SharePage#7",
        "label0": "分享页-77"
      }
    ],
    "profile": null,
    "files": [
      {
        "file": "index.vue",
        "lines": 0
      }
    ],
    "confidence": 0.6
  },
  {
    "key": "starzs_web_v2的副本::src/pages/app/views/SysSetInfo",
    "label": "SysSetInfo",
    "name": "src/pages/app/views/SysSetInfo",
    "page": {
      "path": "/syssetinfo",
      "rawPath": "/syssetinfo",
      "name": "SysSetInfo",
      "kind": "detail",
      "dir": "src/pages/app/views/SysSetInfo",
      "from": "dir",
      "content": {
        "labels": [
          "设置"
        ],
        "stateKeys": [
          "fileObj"
        ],
        "actions": [],
        "enums": [],
        "actionFns": [
          "fileId"
        ],
        "components": []
      }
    },
    "modules": [],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "label0",
        "label": "设置"
      }
    ],
    "fields": [
      {
        "key": "label0",
        "label": "设置"
      }
    ],
    "filters": [
      {
        "key": "label0",
        "label": "设置"
      }
    ],
    "actions": [
      {
        "label": "fileId",
        "kind": "action"
      }
    ],
    "options": [],
    "metrics": [
      {
        "label": "fileObj"
      }
    ],
    "rows": [
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/SysSetInfo#0",
        "label0": "设置-87"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/SysSetInfo#1",
        "label0": "设置-26"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/SysSetInfo#2",
        "label0": "设置-41"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/SysSetInfo#3",
        "label0": "设置-16"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/SysSetInfo#4",
        "label0": "设置-81"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/SysSetInfo#5",
        "label0": "设置-36"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/SysSetInfo#6",
        "label0": "设置-25"
      },
      {
        "__id": "starzs_web_v2的副本::src/pages/app/views/SysSetInfo#7",
        "label0": "设置-26"
      }
    ],
    "profile": null,
    "files": [
      {
        "file": "index.vue",
        "lines": 0
      }
    ],
    "confidence": 0.6
  },
  {
    "key": "starzs_web_v2的副本::src/pages/app",
    "label": "app",
    "name": "src/pages/app",
    "page": {
      "path": "/app",
      "rawPath": "/app",
      "name": "app",
      "kind": "other",
      "dir": "src/pages/app",
      "from": "dir",
      "content": {
        "labels": [],
        "stateKeys": [
          "toggleFooter",
          "currentPath",
          "bars",
          "id",
          "name",
          "icon",
          "path",
          "https"
        ],
        "actions": [],
        "enums": [],
        "actionFns": [
          "$route",
          "onChange"
        ],
        "components": [
          {
            "name": "App",
            "from": "./App"
          },
          {
            "name": "config",
            "from": "./config"
          },
          {
            "name": "errorInfo",
            "from": "./errorInfo"
          },
          {
            "name": "router",
            "from": "./router"
          },
          {
            "name": "request",
            "from": "./request"
          },
          {
            "name": "store",
            "from": "./store"
          },
          {
            "name": "AppLayout",
            "from": "./layouts/AppLayout"
          },
          {
            "name": "AppHead",
            "from": "./layouts/AppHead"
          },
          {
            "name": "AppFooter",
            "from": "./layouts/AppFooter"
          },
          {
            "name": "AppMain",
            "from": "./layouts/AppMain"
          },
          {
            "name": "JadeIcon",
            "from": "./components/JadeIcon"
          },
          {
            "name": "JadeBar",
            "from": "./components/JadeBar"
          },
          {
            "name": "JadeNavBar",
            "from": "./components/JadeNavBar"
          },
          {
            "name": "JadeSearch",
            "from": "./components/JadeSearch"
          },
          {
            "name": "JadePopup",
            "from": "./components/JadePopup"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "app",
        "label": "app",
        "dir": "src/pages/app",
        "type": "功能目录",
        "file": "src/pages/app/views/CelebritySelling/index.vue",
        "lines": 380,
        "fileCount": 7,
        "empty": "",
        "pattern": "form-editor",
        "patternLabel": "表单编辑",
        "confidence": 0.3,
        "columnCount": 0,
        "fieldCount": 2,
        "profile": {
          "exports": [
            "简介"
          ],
          "imports": [
            "mint-ui",
            "vuex",
            "qs"
          ],
          "elements": [
            "app-layout",
            "jade-popup",
            "jade-icon",
            "app-head",
            "jade-search",
            "app-main",
            "mt-swipe",
            "mt-swipe-item",
            "Tip",
            "jade-nav-bar",
            "keep-alive"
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
              "file": "src/pages/app/assets/utils.scss",
              "lines": 984
            },
            {
              "file": "src/pages/app/assets/signin_bg.jpg",
              "lines": 451
            },
            {
              "file": "src/pages/app/views/CelebritySelling/index.vue",
              "lines": 380
            },
            {
              "file": "src/pages/app/views/HomePage/index.vue",
              "lines": 321
            },
            {
              "file": "src/pages/app/views/CelebrityInfo/index.vue",
              "lines": 248
            },
            {
              "file": "src/pages/app/assets/cebianlan_750.png",
              "lines": 244
            },
            {
              "file": "src/pages/app/views/CardMemberSet/index.vue",
              "lines": 223
            },
            {
              "file": "src/pages/app/views/CelebrityNotSelling/index.vue",
              "lines": 216
            },
            {
              "file": "src/pages/app/store/actions.js",
              "lines": 214
            },
            {
              "file": "src/pages/app/views/Money/Set/index.vue",
              "lines": 198
            },
            {
              "file": "src/pages/app/constants.js",
              "lines": 195
            },
            {
              "file": "src/pages/app/views/Celebrity/index.vue",
              "lines": 168
            },
            {
              "file": "src/pages/app/views/SignIn/index.vue",
              "lines": 158
            },
            {
              "file": "src/pages/app/index.js",
              "lines": 147
            },
            {
              "file": "src/pages/app/views/BankTel/index.vue",
              "lines": 139
            },
            {
              "file": "src/pages/app/index.html",
              "lines": 137
            },
            {
              "file": "src/pages/app/mock/login.js",
              "lines": 132
            },
            {
              "file": "src/pages/app/App.vue",
              "lines": 124
            },
            {
              "file": "src/pages/app/views/SignInBindPhone/index.vue",
              "lines": 108
            },
            {
              "file": "src/pages/app/views/BankBind/index.vue",
              "lines": 106
            },
            {
              "file": "src/pages/app/views/SignInfo/index.vue",
              "lines": 90
            },
            {
              "file": "src/pages/app/views/CelebrityOffer/index.vue",
              "lines": 88
            },
            {
              "file": "src/pages/app/api/global.js",
              "lines": 84
            },
            {
              "file": "src/pages/app/layouts/AppHead/index.vue",
              "lines": 84
            },
            {
              "file": "src/pages/app/views/Money/Get/index.vue",
              "lines": 84
            },
            {
              "file": "src/pages/app/request.js",
              "lines": 76
            },
            {
              "file": "src/pages/app/views/CelebrityInfo/Synopsis.vue",
              "lines": 74
            },
            {
              "file": "src/pages/app/store/mutations.js",
              "lines": 72
            },
            {
              "file": "src/pages/app/components/JadeNavBar/index.vue",
              "lines": 70
            },
            {
              "file": "src/pages/app/views/CelebrityInfo/Tip.vue",
              "lines": 70
            },
            {
              "file": "src/pages/app/components/JadeBar/index.vue",
              "lines": 69
            },
            {
              "file": "src/pages/app/views/SharePage/index.vue",
              "lines": 66
            },
            {
              "file": "src/pages/app/views/SysSet/index.vue",
              "lines": 66
            },
            {
              "file": "src/pages/app/layouts/AppMain/index.vue",
              "lines": 63
            },
            {
              "file": "src/pages/app/views/CelebrityInfo/Evaluate.vue",
              "lines": 63
            },
            {
              "file": "src/pages/app/router/index.js",
              "lines": 62
            },
            {
              "file": "src/pages/app/views/BankSelect/index.vue",
              "lines": 61
            },
            {
              "file": "src/pages/app/components/JadePopup/index.vue",
              "lines": 60
            },
            {
              "file": "src/pages/app/views/OnlineService/index.vue",
              "lines": 59
            },
            {
              "file": "src/pages/app/components/JadeSearch/index.vue",
              "lines": 57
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
        "label": "至少充值200元",
        "type": "input"
      },
      {
        "key": "f_2",
        "label": "输入充值金额",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "f_1",
        "label": "至少充值200元",
        "type": "input"
      },
      {
        "key": "f_2",
        "label": "输入充值金额",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [],
    "profile": {
      "exports": [
        "简介"
      ],
      "imports": [
        "mint-ui",
        "vuex",
        "qs"
      ],
      "elements": [
        "app-layout",
        "jade-popup",
        "jade-icon",
        "app-head",
        "jade-search",
        "app-main",
        "mt-swipe",
        "mt-swipe-item",
        "Tip",
        "jade-nav-bar",
        "keep-alive"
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
        "file": "src/pages/app/assets/utils.scss",
        "lines": 984
      },
      {
        "file": "src/pages/app/assets/signin_bg.jpg",
        "lines": 451
      },
      {
        "file": "src/pages/app/views/CelebritySelling/index.vue",
        "lines": 380
      },
      {
        "file": "src/pages/app/views/HomePage/index.vue",
        "lines": 321
      },
      {
        "file": "src/pages/app/views/CelebrityInfo/index.vue",
        "lines": 248
      },
      {
        "file": "src/pages/app/assets/cebianlan_750.png",
        "lines": 244
      },
      {
        "file": "src/pages/app/views/CardMemberSet/index.vue",
        "lines": 223
      },
      {
        "file": "src/pages/app/views/CelebrityNotSelling/index.vue",
        "lines": 216
      },
      {
        "file": "src/pages/app/store/actions.js",
        "lines": 214
      },
      {
        "file": "src/pages/app/views/Money/Set/index.vue",
        "lines": 198
      },
      {
        "file": "src/pages/app/constants.js",
        "lines": 195
      },
      {
        "file": "src/pages/app/views/Celebrity/index.vue",
        "lines": 168
      },
      {
        "file": "src/pages/app/views/SignIn/index.vue",
        "lines": 158
      },
      {
        "file": "src/pages/app/index.js",
        "lines": 147
      },
      {
        "file": "src/pages/app/views/BankTel/index.vue",
        "lines": 139
      },
      {
        "file": "src/pages/app/index.html",
        "lines": 137
      },
      {
        "file": "src/pages/app/mock/login.js",
        "lines": 132
      },
      {
        "file": "src/pages/app/App.vue",
        "lines": 124
      },
      {
        "file": "src/pages/app/views/SignInBindPhone/index.vue",
        "lines": 108
      },
      {
        "file": "src/pages/app/views/BankBind/index.vue",
        "lines": 106
      },
      {
        "file": "src/pages/app/views/SignInfo/index.vue",
        "lines": 90
      },
      {
        "file": "src/pages/app/views/CelebrityOffer/index.vue",
        "lines": 88
      },
      {
        "file": "src/pages/app/api/global.js",
        "lines": 84
      },
      {
        "file": "src/pages/app/layouts/AppHead/index.vue",
        "lines": 84
      },
      {
        "file": "src/pages/app/views/Money/Get/index.vue",
        "lines": 84
      },
      {
        "file": "src/pages/app/request.js",
        "lines": 76
      },
      {
        "file": "src/pages/app/views/CelebrityInfo/Synopsis.vue",
        "lines": 74
      },
      {
        "file": "src/pages/app/store/mutations.js",
        "lines": 72
      },
      {
        "file": "src/pages/app/components/JadeNavBar/index.vue",
        "lines": 70
      },
      {
        "file": "src/pages/app/views/CelebrityInfo/Tip.vue",
        "lines": 70
      },
      {
        "file": "src/pages/app/components/JadeBar/index.vue",
        "lines": 69
      },
      {
        "file": "src/pages/app/views/SharePage/index.vue",
        "lines": 66
      },
      {
        "file": "src/pages/app/views/SysSet/index.vue",
        "lines": 66
      },
      {
        "file": "src/pages/app/layouts/AppMain/index.vue",
        "lines": 63
      },
      {
        "file": "src/pages/app/views/CelebrityInfo/Evaluate.vue",
        "lines": 63
      },
      {
        "file": "src/pages/app/router/index.js",
        "lines": 62
      },
      {
        "file": "src/pages/app/views/BankSelect/index.vue",
        "lines": 61
      },
      {
        "file": "src/pages/app/components/JadePopup/index.vue",
        "lines": 60
      },
      {
        "file": "src/pages/app/views/OnlineService/index.vue",
        "lines": 59
      },
      {
        "file": "src/pages/app/components/JadeSearch/index.vue",
        "lines": 57
      }
    ],
    "confidence": 0.3
  },
  {
    "key": "starzs_web_v2的副本::src/pages/app/views/Banner",
    "label": "Banner",
    "name": "src/pages/app/views/Banner",
    "page": {
      "path": "/banner",
      "rawPath": "/banner",
      "name": "Banner",
      "kind": "other",
      "dir": "src/pages/app/views/Banner",
      "from": "dir",
      "content": {
        "labels": [],
        "stateKeys": [
          "data"
        ],
        "actions": [],
        "enums": [],
        "actionFns": [
          "loadData"
        ],
        "components": []
      }
    },
    "modules": [],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [],
    "fields": [],
    "filters": [],
    "actions": [
      {
        "label": "loadData",
        "kind": "action"
      }
    ],
    "options": [],
    "metrics": [
      {
        "label": "data"
      }
    ],
    "rows": [],
    "profile": null,
    "files": [
      {
        "file": "index.vue",
        "lines": 0
      }
    ],
    "confidence": 0.6
  },
  {
    "key": "starzs_web_v2的副本::src/pages/app/views/ClientBrige",
    "label": "ClientBrige",
    "name": "src/pages/app/views/ClientBrige",
    "page": {
      "path": "/clientbrige",
      "rawPath": "/clientbrige",
      "name": "ClientBrige",
      "kind": "other",
      "dir": "src/pages/app/views/ClientBrige",
      "from": "route",
      "content": {
        "labels": [],
        "stateKeys": [
          "testurl"
        ],
        "actions": [
          "CLIENT",
          "wxInfo"
        ],
        "enums": [],
        "actionFns": [
          "client",
          "initWx"
        ],
        "components": []
      }
    },
    "modules": [],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [],
    "fields": [],
    "filters": [],
    "actions": [
      {
        "label": "client",
        "kind": "action"
      },
      {
        "label": "initWx",
        "kind": "action"
      }
    ],
    "options": [],
    "metrics": [
      {
        "label": "testurl"
      }
    ],
    "rows": [],
    "profile": null,
    "files": [
      {
        "file": "index.vue",
        "lines": 0
      }
    ],
    "confidence": 0.6
  },
  {
    "key": "starzs_web_v2的副本::src/pages/app/views/HelpInfo",
    "label": "HelpInfo",
    "name": "src/pages/app/views/HelpInfo",
    "page": {
      "path": "/helpinfo",
      "rawPath": "/helpinfo",
      "name": "HelpInfo",
      "kind": "detail",
      "dir": "src/pages/app/views/HelpInfo",
      "from": "dir",
      "content": {
        "labels": [],
        "stateKeys": [
          "fileObj"
        ],
        "actions": [],
        "enums": [],
        "actionFns": [
          "fileId"
        ],
        "components": []
      }
    },
    "modules": [],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [],
    "fields": [],
    "filters": [],
    "actions": [
      {
        "label": "fileId",
        "kind": "action"
      }
    ],
    "options": [],
    "metrics": [
      {
        "label": "fileObj"
      }
    ],
    "rows": [],
    "profile": null,
    "files": [
      {
        "file": "index.vue",
        "lines": 0
      }
    ],
    "confidence": 0.6
  },
  {
    "key": "starzs_web_v2的副本::src/pages/app/views/Money",
    "label": "money",
    "name": "src/pages/app/views/Money",
    "page": {
      "path": "/money",
      "rawPath": "/money",
      "name": "money",
      "kind": "other",
      "dir": "src/pages/app/views/Money",
      "from": "route",
      "content": {
        "labels": [],
        "stateKeys": [
          "barArray",
          "name",
          "path"
        ],
        "actions": [],
        "enums": [],
        "actionFns": [],
        "components": []
      }
    },
    "modules": [],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [],
    "fields": [],
    "filters": [],
    "actions": [],
    "options": [],
    "metrics": [
      {
        "label": "barArray"
      },
      {
        "label": "name"
      },
      {
        "label": "path"
      }
    ],
    "rows": [],
    "profile": null,
    "files": [
      {
        "file": "index.vue",
        "lines": 0
      }
    ],
    "confidence": 0.6
  },
  {
    "key": "starzs_web_v2的副本::bankselect/:indexCurrent",
    "label": "源码档案",
    "name": "源码档案",
    "page": null,
    "modules": [],
    "pattern": "unknown",
    "patternLabel": "源码档案",
    "columns": [],
    "fields": [],
    "filters": [],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [],
    "profile": null,
    "files": [],
    "confidence": 0.6,
    "aliases": [
      {
        "key": "starzs_web_v2的副本::celebritynotselling/:code/:serviceId",
        "name": "celebritynotselling/:code/:serviceId",
        "label": "celebritynotselling/:code/:serviceId",
        "path": "/celebritynotselling",
        "dir": "",
        "modules": 0
      },
      {
        "key": "starzs_web_v2的副本::celebrityselling/:code/:serviceId/:chips",
        "name": "celebrityselling/:code/:serviceId/:chips",
        "label": "celebrityselling/:code/:serviceId/:chips",
        "path": "/celebrityselling",
        "dir": "",
        "modules": 0
      },
      {
        "key": "starzs_web_v2的副本::index",
        "name": "index",
        "label": "index",
        "path": "/",
        "dir": "",
        "modules": 0
      },
      {
        "key": "starzs_web_v2的副本::src/pages/app/views/NumIndex",
        "name": "src/pages/app/views/NumIndex",
        "label": "NumIndex",
        "path": "/numindex",
        "dir": "src/pages/app/views/NumIndex",
        "modules": 0
      },
      {
        "key": "starzs_web_v2的副本::r",
        "name": "r",
        "label": "r",
        "path": "/banner",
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
export const STARZSWEBV2_BY_PATTERN = STARZSWEBV2_DOMAINS.reduce((acc, d) => {
  const key = d.patternLabel || '通用页面'
  if (!acc[key]) acc[key] = []
  acc[key].push(d)
  return acc
}, {})

/** 查单个业务域（按 key） */
export function STARZSWEBV2_findDomain(key) {
  return STARZSWEBV2_DOMAINS.find((d) => d.key === key) || null
}

export default {
  project: STARZSWEBV2_PROJECT,
  domains: STARZSWEBV2_DOMAINS,
  byPattern: STARZSWEBV2_BY_PATTERN,
}
