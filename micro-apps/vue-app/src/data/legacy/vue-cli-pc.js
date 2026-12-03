/**
 * data/legacy/vue-cli-pc.js · vue-cli-pc 存量功能内容层
 * ===============================================================
 * 脱敏重实现自存量项目 vue-cli-pc（Vue）。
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
export const VUECLIPC_PROJECT = {
  name: "vue-cli-pc",
  slug: "vue-cli-pc",
  stack: ["Vue"],
  source: "front-end",
  sourceLabel: "前端项目库",
  description: "vue-cli-pc",
  domainCount: 6,
  moduleCount: 10,
}

/** 业务域清单：每个域是一张能筛选、能增删改的表 */
export const VUECLIPC_DOMAINS = [
  {
    "key": "vue-cli-pc::src/views/Purchase",
    "label": "index.vue",
    "name": "src/views/Purchase",
    "page": {
      "path": "/purchase",
      "rawPath": "/purchase",
      "name": "index.vue",
      "kind": "home",
      "dir": "src/views/Purchase",
      "from": "route",
      "content": null
    },
    "modules": [
      {
        "name": "Purchase",
        "label": "Purchase",
        "dir": "src/views/Purchase",
        "type": "功能目录",
        "file": "src/views/Purchase/index.vue",
        "lines": 8,
        "fileCount": 6,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.85,
        "columnCount": 16,
        "fieldCount": 10,
        "profile": {
          "exports": [
            "suppliers",
            "type",
            "trade_modes",
            "currency",
            "goods",
            "Purchase"
          ],
          "imports": [],
          "elements": [
            "router-view",
            "el-button",
            "el-table",
            "el-table-column",
            "el-pagination",
            "el-dialog",
            "el-form",
            "el-row",
            "el-col",
            "el-form-item",
            "el-date-picker",
            "el-select",
            "el-option",
            "el-input"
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
              "file": "src/views/Purchase/order.vue",
              "lines": 835
            },
            {
              "file": "src/views/Purchase/receivingNote.vue",
              "lines": 524
            },
            {
              "file": "src/views/Purchase/bill.vue",
              "lines": 210
            },
            {
              "file": "src/views/Purchase/CONSTANT.js",
              "lines": 57
            },
            {
              "file": "src/views/Purchase/router.js",
              "lines": 20
            },
            {
              "file": "src/views/Purchase/index.vue",
              "lines": 8
            }
          ]
        }
      }
    ],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "__index",
        "label": "#"
      },
      {
        "key": "采购订单号",
        "label": "采购订单号"
      },
      {
        "key": "供应商",
        "label": "供应商"
      },
      {
        "key": "制单日期",
        "label": "制单日期"
      },
      {
        "key": "状态",
        "label": "状态"
      },
      {
        "key": "操作",
        "label": "操作"
      },
      {
        "key": "发货单号",
        "label": "发货单号"
      },
      {
        "key": "收货单号",
        "label": "收货单号"
      }
    ],
    "fields": [
      {
        "key": "suppliers",
        "label": "供应商",
        "type": "select"
      },
      {
        "key": "order_no",
        "label": "收货单号",
        "type": "input"
      },
      {
        "key": "shipment_order_no",
        "label": "发货单号",
        "type": "input"
      },
      {
        "key": "transport_company",
        "label": "运输商",
        "type": "input"
      },
      {
        "key": "consignee",
        "label": "收货人",
        "type": "input"
      },
      {
        "key": "应付发票号",
        "label": "应付发票号",
        "type": "input"
      },
      {
        "key": "采购订单号",
        "label": "采购订单号",
        "type": "input"
      },
      {
        "key": "币种",
        "label": "币种",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "suppliers",
        "label": "供应商",
        "type": "select"
      },
      {
        "key": "order_no",
        "label": "收货单号",
        "type": "input"
      },
      {
        "key": "shipment_order_no",
        "label": "发货单号",
        "type": "input"
      },
      {
        "key": "transport_company",
        "label": "运输商",
        "type": "input"
      }
    ],
    "actions": [
      {
        "label": "刷 新"
      },
      {
        "label": "新 增"
      },
      {
        "label": "查看"
      },
      {
        "label": "编辑"
      },
      {
        "label": "删除"
      }
    ],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "vue-cli-pc::src/views/Purchase#0",
        "__index": "#-57",
        "采购订单号": "采购订单号-89",
        "供应商": "供应商-50",
        "制单日期": "10月11日",
        "状态": "已离线",
        "操作": "操作-98",
        "发货单号": "发货单号-87",
        "收货单号": "收货单号-48",
        "收货人": "收货人-70",
        "运抵日期": "4月13日",
        "运输公司": "运输公司-24",
        "运输人": "运输人-88",
        "应付发票号": "应付发票号-89",
        "发票日期": "2月11日",
        "币种": "币种-69",
        "会计科目": "会计科目-83"
      },
      {
        "__id": "vue-cli-pc::src/views/Purchase#1",
        "__index": "#-92",
        "采购订单号": "采购订单号-90",
        "供应商": "供应商-69",
        "制单日期": "3月14日",
        "状态": "异常",
        "操作": "操作-13",
        "发货单号": "发货单号-32",
        "收货单号": "收货单号-85",
        "收货人": "收货人-95",
        "运抵日期": "1月16日",
        "运输公司": "运输公司-65",
        "运输人": "运输人-81",
        "应付发票号": "应付发票号-64",
        "发票日期": "11月18日",
        "币种": "币种-62",
        "会计科目": "会计科目-38"
      },
      {
        "__id": "vue-cli-pc::src/views/Purchase#2",
        "__index": "#-81",
        "采购订单号": "采购订单号-91",
        "供应商": "供应商-40",
        "制单日期": "8月13日",
        "状态": "正常",
        "操作": "操作-76",
        "发货单号": "发货单号-13",
        "收货单号": "收货单号-10",
        "收货人": "收货人-92",
        "运抵日期": "2月3日",
        "运输公司": "运输公司-10",
        "运输人": "运输人-40",
        "应付发票号": "应付发票号-29",
        "发票日期": "4月1日",
        "币种": "币种-93",
        "会计科目": "会计科目-19"
      },
      {
        "__id": "vue-cli-pc::src/views/Purchase#3",
        "__index": "#-40",
        "采购订单号": "采购订单号-26",
        "供应商": "供应商-43",
        "制单日期": "9月20日",
        "状态": "待处理",
        "操作": "操作-93",
        "发货单号": "发货单号-52",
        "收货单号": "收货单号-15",
        "收货人": "收货人-63",
        "运抵日期": "3月10日",
        "运输公司": "运输公司-93",
        "运输人": "运输人-29",
        "应付发票号": "应付发票号-62",
        "发票日期": "1月24日",
        "币种": "币种-98",
        "会计科目": "会计科目-70"
      },
      {
        "__id": "vue-cli-pc::src/views/Purchase#4",
        "__index": "#-65",
        "采购订单号": "采购订单号-65",
        "供应商": "供应商-74",
        "制单日期": "2月11日",
        "状态": "已离线",
        "操作": "操作-64",
        "发货单号": "发货单号-49",
        "收货单号": "收货单号-58",
        "收货人": "收货人-96",
        "运抵日期": "12月1日",
        "运输公司": "运输公司-74",
        "运输人": "运输人-68",
        "应付发票号": "应付发票号-97",
        "发票日期": "2月7日",
        "币种": "币种-75",
        "会计科目": "会计科目-39"
      },
      {
        "__id": "vue-cli-pc::src/views/Purchase#5",
        "__index": "#-64",
        "采购订单号": "采购订单号-32",
        "供应商": "供应商-11",
        "制单日期": "11月14日",
        "状态": "异常",
        "操作": "操作-95",
        "发货单号": "发货单号-94",
        "收货单号": "收货单号-45",
        "收货人": "收货人-15",
        "运抵日期": "9月12日",
        "运输公司": "运输公司-45",
        "运输人": "运输人-61",
        "应付发票号": "应付发票号-20",
        "发票日期": "7月2日",
        "币种": "币种-16",
        "会计科目": "会计科目-52"
      },
      {
        "__id": "vue-cli-pc::src/views/Purchase#6",
        "__index": "#-31",
        "采购订单号": "采购订单号-63",
        "供应商": "供应商-80",
        "制单日期": "8月1日",
        "状态": "正常",
        "操作": "操作-42",
        "发货单号": "发货单号-77",
        "收货单号": "收货单号-28",
        "收货人": "收货人-80",
        "运抵日期": "2月3日",
        "运输公司": "运输公司-92",
        "运输人": "运输人-96",
        "应付发票号": "应付发票号-11",
        "发票日期": "8月1日",
        "币种": "币种-71",
        "会计科目": "会计科目-75"
      },
      {
        "__id": "vue-cli-pc::src/views/Purchase#7",
        "__index": "#-10",
        "采购订单号": "采购订单号-94",
        "供应商": "供应商-95",
        "制单日期": "1月4日",
        "状态": "待处理",
        "操作": "操作-47",
        "发货单号": "发货单号-34",
        "收货单号": "收货单号-63",
        "收货人": "收货人-19",
        "运抵日期": "11月6日",
        "运输公司": "运输公司-47",
        "运输人": "运输人-73",
        "应付发票号": "应付发票号-16",
        "发票日期": "5月20日",
        "币种": "币种-60",
        "会计科目": "会计科目-96"
      }
    ],
    "profile": {
      "exports": [
        "suppliers",
        "type",
        "trade_modes",
        "currency",
        "goods",
        "Purchase"
      ],
      "imports": [],
      "elements": [
        "router-view",
        "el-button",
        "el-table",
        "el-table-column",
        "el-pagination",
        "el-dialog",
        "el-form",
        "el-row",
        "el-col",
        "el-form-item",
        "el-date-picker",
        "el-select",
        "el-option",
        "el-input"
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
        "file": "src/views/Purchase/order.vue",
        "lines": 835
      },
      {
        "file": "src/views/Purchase/receivingNote.vue",
        "lines": 524
      },
      {
        "file": "src/views/Purchase/bill.vue",
        "lines": 210
      },
      {
        "file": "src/views/Purchase/CONSTANT.js",
        "lines": 57
      },
      {
        "file": "src/views/Purchase/router.js",
        "lines": 20
      },
      {
        "file": "src/views/Purchase/index.vue",
        "lines": 8
      }
    ],
    "confidence": 0.85
  },
  {
    "key": "vue-cli-pc::src/views/Sell",
    "label": "index.vue",
    "name": "src/views/Sell",
    "page": {
      "path": "/sell",
      "rawPath": "/sell",
      "name": "index.vue",
      "kind": "home",
      "dir": "src/views/Sell",
      "from": "route",
      "content": null
    },
    "modules": [
      {
        "name": "Sell",
        "label": "Sell",
        "dir": "src/views/Sell",
        "type": "功能目录",
        "file": "src/views/Sell/index.vue",
        "lines": 8,
        "fileCount": 5,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.85,
        "columnCount": 16,
        "fieldCount": 10,
        "profile": {
          "exports": [
            "Sell"
          ],
          "imports": [],
          "elements": [
            "router-view",
            "el-button",
            "el-table",
            "el-table-column",
            "el-pagination",
            "V-orderDetail",
            "el-dialog",
            "el-form",
            "el-row",
            "el-col",
            "el-form-item",
            "el-input",
            "el-select",
            "el-option",
            "el-date-picker"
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
              "file": "src/views/Sell/order.vue",
              "lines": 611
            },
            {
              "file": "src/views/Sell/dispatchBill.vue",
              "lines": 283
            },
            {
              "file": "src/views/Sell/bill.vue",
              "lines": 210
            },
            {
              "file": "src/views/Sell/router.js",
              "lines": 20
            },
            {
              "file": "src/views/Sell/index.vue",
              "lines": 8
            }
          ]
        }
      }
    ],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "__index",
        "label": "#"
      },
      {
        "key": "销售订单号",
        "label": "销售订单号"
      },
      {
        "key": "客户",
        "label": "客户"
      },
      {
        "key": "\n制单日期",
        "label": "制单日期"
      },
      {
        "key": "状态",
        "label": "状态"
      },
      {
        "key": "操作",
        "label": "操作"
      },
      {
        "key": "发货单号",
        "label": "发货单号"
      },
      {
        "key": "发货日期",
        "label": "发货日期"
      }
    ],
    "fields": [
      {
        "key": "销售订单号",
        "label": "销售订单号",
        "type": "input"
      },
      {
        "key": "客户",
        "label": "客户",
        "type": "input"
      },
      {
        "key": "transport_company",
        "label": "运输公司",
        "type": "select"
      },
      {
        "key": "发货单号",
        "label": "发货单号",
        "type": "input"
      },
      {
        "key": "交货地址",
        "label": "交货地址",
        "type": "input"
      },
      {
        "key": "详细地址",
        "label": "详细地址",
        "type": "input"
      },
      {
        "key": "应付发票号",
        "label": "应付发票号",
        "type": "input"
      },
      {
        "key": "币种",
        "label": "币种",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "销售订单号",
        "label": "销售订单号",
        "type": "input"
      },
      {
        "key": "客户",
        "label": "客户",
        "type": "input"
      },
      {
        "key": "transport_company",
        "label": "运输公司",
        "type": "select"
      },
      {
        "key": "发货单号",
        "label": "发货单号",
        "type": "input"
      }
    ],
    "actions": [
      {
        "label": "刷 新"
      },
      {
        "label": "查看"
      },
      {
        "label": "编辑"
      },
      {
        "label": "发货"
      },
      {
        "label": "上传"
      }
    ],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "vue-cli-pc::src/views/Sell#0",
        "__index": "#-96",
        "销售订单号": "销售订单号-64",
        "客户": "客户-51",
        "\n制单日期": "1月16日",
        "状态": "异常",
        "操作": "操作-47",
        "发货单号": "发货单号-26",
        "发货日期": "10月15日",
        "运输公司": "运输公司-11",
        "货物编号": "货物-2116",
        "货物名称": "货物名称-57",
        "包装单位": "包装单位-20",
        "应收发票号": "应收发票号-42",
        "发票日期": "3月10日",
        "币种": "币种-42",
        "会计科目": "会计科目-82"
      },
      {
        "__id": "vue-cli-pc::src/views/Sell#1",
        "__index": "#-13",
        "销售订单号": "销售订单号-15",
        "客户": "客户-62",
        "\n制单日期": "6月3日",
        "状态": "已离线",
        "操作": "操作-98",
        "发货单号": "发货单号-11",
        "发货日期": "7月2日",
        "运输公司": "运输公司-22",
        "货物编号": "货物-3526",
        "货物名称": "货物名称-72",
        "包装单位": "包装单位-11",
        "应收发票号": "应收发票号-13",
        "发票日期": "6月15日",
        "币种": "币种-23",
        "会计科目": "会计科目-25"
      },
      {
        "__id": "vue-cli-pc::src/views/Sell#2",
        "__index": "#-54",
        "销售订单号": "销售订单号-92",
        "客户": "客户-57",
        "\n制单日期": "3月2日",
        "状态": "待处理",
        "操作": "操作-91",
        "发货单号": "发货单号-14",
        "发货日期": "8月25日",
        "运输公司": "运输公司-13",
        "货物编号": "货物-8623",
        "货物名称": "货物名称-91",
        "包装单位": "包装单位-34",
        "应收发票号": "应收发票号-70",
        "发票日期": "5月24日",
        "币种": "币种-34",
        "会计科目": "会计科目-62"
      },
      {
        "__id": "vue-cli-pc::src/views/Sell#3",
        "__index": "#-85",
        "销售订单号": "销售订单号-97",
        "客户": "客户-24",
        "\n制单日期": "4月9日",
        "状态": "正常",
        "操作": "操作-48",
        "发货单号": "发货单号-85",
        "发货日期": "5月24日",
        "运输公司": "运输公司-20",
        "货物编号": "货物-6756",
        "货物名称": "货物名称-74",
        "包装单位": "包装单位-31",
        "应收发票号": "应收发票号-79",
        "发票日期": "8月9日",
        "币种": "币种-65",
        "会计科目": "会计科目-97"
      },
      {
        "__id": "vue-cli-pc::src/views/Sell#4",
        "__index": "#-16",
        "销售订单号": "销售订单号-92",
        "客户": "客户-45",
        "\n制单日期": "5月16日",
        "状态": "异常",
        "操作": "操作-35",
        "发货单号": "发货单号-80",
        "发货日期": "2月27日",
        "运输公司": "运输公司-21",
        "货物编号": "货物-8407",
        "货物名称": "货物名称-49",
        "包装单位": "包装单位-48",
        "应收发票号": "应收发票号-84",
        "发票日期": "7月22日",
        "币种": "币种-96",
        "会计科目": "会计科目-50"
      },
      {
        "__id": "vue-cli-pc::src/views/Sell#5",
        "__index": "#-53",
        "销售订单号": "销售订单号-63",
        "客户": "客户-20",
        "\n制单日期": "6月27日",
        "状态": "已离线",
        "操作": "操作-82",
        "发货单号": "发货单号-15",
        "发货日期": "11月6日",
        "运输公司": "运输公司-18",
        "货物编号": "货物-2826",
        "货物名称": "货物名称-24",
        "包装单位": "包装单位-43",
        "应收发票号": "应收发票号-83",
        "发票日期": "10月23日",
        "币种": "币种-87",
        "会计科目": "会计科目-15"
      },
      {
        "__id": "vue-cli-pc::src/views/Sell#6",
        "__index": "#-30",
        "销售订单号": "销售订单号-36",
        "客户": "客户-25",
        "\n制单日期": "7月26日",
        "状态": "待处理",
        "操作": "操作-35",
        "发货单号": "发货单号-94",
        "发货日期": "4月9日",
        "运输公司": "运输公司-19",
        "货物编号": "货物-7698",
        "货物名称": "货物名称-33",
        "包装单位": "包装单位-14",
        "应收发票号": "应收发票号-12",
        "发票日期": "1月12日",
        "币种": "币种-60",
        "会计科目": "会计科目-38"
      },
      {
        "__id": "vue-cli-pc::src/views/Sell#7",
        "__index": "#-87",
        "销售订单号": "销售订单号-25",
        "客户": "客户-50",
        "\n制单日期": "4月25日",
        "状态": "正常",
        "操作": "操作-78",
        "发货单号": "发货单号-23",
        "发货日期": "1月28日",
        "运输公司": "运输公司-14",
        "货物编号": "货物-5408",
        "货物名称": "货物名称-64",
        "包装单位": "包装单位-91",
        "应收发票号": "应收发票号-47",
        "发票日期": "8月5日",
        "币种": "币种-97",
        "会计科目": "会计科目-87"
      }
    ],
    "profile": {
      "exports": [
        "Sell"
      ],
      "imports": [],
      "elements": [
        "router-view",
        "el-button",
        "el-table",
        "el-table-column",
        "el-pagination",
        "V-orderDetail",
        "el-dialog",
        "el-form",
        "el-row",
        "el-col",
        "el-form-item",
        "el-input",
        "el-select",
        "el-option",
        "el-date-picker"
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
        "file": "src/views/Sell/order.vue",
        "lines": 611
      },
      {
        "file": "src/views/Sell/dispatchBill.vue",
        "lines": 283
      },
      {
        "file": "src/views/Sell/bill.vue",
        "lines": 210
      },
      {
        "file": "src/views/Sell/router.js",
        "lines": 20
      },
      {
        "file": "src/views/Sell/index.vue",
        "lines": 8
      }
    ],
    "confidence": 0.85
  },
  {
    "key": "vue-cli-pc::src/views/HomePage",
    "label": "HomePage",
    "name": "src/views/HomePage",
    "page": {
      "path": "/",
      "rawPath": "/",
      "name": "HomePage",
      "kind": "home",
      "dir": "src/views/HomePage",
      "from": "route",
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
            "homePage"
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
          "dirFiles": [
            {
              "file": "src/views/HomePage/index.vue",
              "lines": 11
            },
            {
              "file": "src/views/HomePage/router.js",
              "lines": 9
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
        "homePage"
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
        "file": "src/views/HomePage/index.vue",
        "lines": 11
      },
      {
        "file": "src/views/HomePage/router.js",
        "lines": 9
      }
    ],
    "confidence": 0
  },
  {
    "key": "vue-cli-pc::src/views/TimePlan",
    "label": "timePlan",
    "name": "src/views/TimePlan",
    "page": {
      "path": "/time-plan",
      "rawPath": "/time-plan",
      "name": "timePlan",
      "kind": "list",
      "dir": "src/views/TimePlan",
      "from": "route",
      "content": {
        "labels": [
          "区域全选",
          "删除全部"
        ],
        "stateKeys": [
          "weeks",
          "label",
          "value",
          "hours",
          "list"
        ],
        "actions": [],
        "enums": [],
        "actionFns": [
          "list",
          "handleAll",
          "handleDelete"
        ],
        "components": [
          {
            "name": "el-button",
            "from": "vue-template"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "TimePlan",
        "label": "TimePlan",
        "dir": "src/views/TimePlan",
        "type": "功能目录",
        "file": "src/views/TimePlan/index.vue",
        "lines": 176,
        "fileCount": 3,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0.3,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "timePlan"
          ],
          "imports": [],
          "elements": [
            "el-button",
            "TimePlan"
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
              "file": "src/views/TimePlan/index.vue",
              "lines": 176
            },
            {
              "file": "src/views/TimePlan/timeDemo.vue",
              "lines": 45
            },
            {
              "file": "src/views/TimePlan/router.js",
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
    "actions": [
      {
        "label": "区域全选"
      },
      {
        "label": "删除全部"
      }
    ],
    "options": [],
    "metrics": [
      {
        "label": "周一"
      },
      {
        "label": "周二"
      },
      {
        "label": "周三"
      },
      {
        "label": "周四"
      },
      {
        "label": "周五"
      },
      {
        "label": "周六"
      }
    ],
    "rows": [],
    "profile": {
      "exports": [
        "timePlan"
      ],
      "imports": [],
      "elements": [
        "el-button",
        "TimePlan"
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
        "file": "src/views/TimePlan/index.vue",
        "lines": 176
      },
      {
        "file": "src/views/TimePlan/timeDemo.vue",
        "lines": 45
      },
      {
        "file": "src/views/TimePlan/router.js",
        "lines": 6
      }
    ],
    "confidence": 0.3
  },
  {
    "key": "vue-cli-pc::src/views/User",
    "label": "User",
    "name": "src/views/User",
    "page": {
      "path": "/user",
      "rawPath": "/user",
      "name": "User",
      "kind": "account",
      "dir": "src/views/User",
      "from": "dir",
      "content": {
        "labels": [
          "登 录",
          "内控管理",
          "监督预警",
          "模版下载",
          "用户名",
          "请输入用户名",
          "密码",
          "请输入密码"
        ],
        "stateKeys": [
          "heightTotal",
          "dialogVisible",
          "dialogConnect",
          "form",
          "phone",
          "password",
          "orgForm",
          "rules",
          "required",
          "message",
          "trigger",
          "path",
          "btnLoading"
        ],
        "actions": [],
        "enums": [],
        "actionFns": [
          "routerLink",
          "login"
        ],
        "components": [
          {
            "name": "el-form",
            "from": "vue-template"
          },
          {
            "name": "el-form-item",
            "from": "vue-template"
          },
          {
            "name": "el-input",
            "from": "vue-template"
          },
          {
            "name": "el-button",
            "from": "vue-template"
          },
          {
            "name": "el-link",
            "from": "vue-template"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "User",
        "label": "用户 / 账号",
        "dir": "src/views/User",
        "type": "功能目录",
        "file": "src/views/User/login.vue",
        "lines": 104,
        "fileCount": 2,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0.2,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Login"
          ],
          "imports": [],
          "elements": [
            "el-form",
            "el-form-item",
            "el-input",
            "el-button",
            "el-link"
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
              "file": "src/views/User/login.vue",
              "lines": 104
            },
            {
              "file": "src/views/User/router.js",
              "lines": 9
            },
            {
              "file": "src/views/User/images/login_bg.jpg",
              "lines": 0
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
    "actions": [
      {
        "label": "登 录"
      }
    ],
    "options": [],
    "metrics": [],
    "rows": [],
    "profile": {
      "exports": [
        "Login"
      ],
      "imports": [],
      "elements": [
        "el-form",
        "el-form-item",
        "el-input",
        "el-button",
        "el-link"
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
        "file": "src/views/User/login.vue",
        "lines": 104
      },
      {
        "file": "src/views/User/router.js",
        "lines": 9
      },
      {
        "file": "src/views/User/images/login_bg.jpg",
        "lines": 0
      }
    ],
    "confidence": 0.2
  },
  {
    "key": "vue-cli-pc::采购订单",
    "label": "源码档案",
    "name": "源码档案",
    "page": null,
    "modules": [
      {
        "name": "About",
        "label": "About",
        "dir": "src/views/About",
        "type": "单页组件",
        "file": "src/views/About.vue",
        "lines": 6,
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
        "name": "ErrorPage",
        "label": "ErrorPage",
        "dir": "src/views/ErrorPage",
        "type": "功能目录",
        "file": "src/views/ErrorPage/404.vue",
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
            "errorPage"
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
          "dirFiles": [
            {
              "file": "src/views/ErrorPage/404.vue",
              "lines": 12
            }
          ]
        }
      },
      {
        "name": "Home",
        "label": "首页 / 工作台",
        "dir": "src/views/Home",
        "type": "单页组件",
        "file": "src/views/Home.vue",
        "lines": 19,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "home"
          ],
          "imports": [],
          "elements": [
            "HelloWorld"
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
        "name": "HelloWorld",
        "label": "HelloWorld",
        "dir": "src/components/HelloWorld.vue",
        "type": "自研组件",
        "file": "src/components/HelloWorld.vue",
        "lines": 59,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "HelloWorld"
          ],
          "imports": [],
          "elements": [],
          "props": [
            "msg"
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
        "name": "Punctuate",
        "label": "Punctuate",
        "dir": "src/views/Punctuate",
        "type": "功能目录",
        "file": "src/views/Punctuate/index.vue",
        "lines": 89,
        "fileCount": 2,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Punctuate"
          ],
          "imports": [],
          "elements": [],
          "props": [],
          "state": [
            "canMove",
            "isMouseDown",
            "rect"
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
              "file": "src/views/Punctuate/迪丽热巴.jpeg",
              "lines": 97
            },
            {
              "file": "src/views/Punctuate/index.vue",
              "lines": 89
            },
            {
              "file": "src/views/Punctuate/router.js",
              "lines": 6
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
        "file": "src/views/ErrorPage/404.vue",
        "lines": 12
      },
      {
        "file": "src/views/Punctuate/迪丽热巴.jpeg",
        "lines": 97
      },
      {
        "file": "src/views/Punctuate/index.vue",
        "lines": 89
      },
      {
        "file": "src/views/Punctuate/router.js",
        "lines": 6
      }
    ],
    "confidence": 0,
    "aliases": [
      {
        "key": "vue-cli-pc::components",
        "name": "components",
        "label": "components",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "vue-cli-pc::src/views/Punctuate",
        "name": "src/views/Punctuate",
        "label": "index.vue",
        "path": "/punctuate",
        "dir": "src/views/Punctuate",
        "modules": 1
      },
      {
        "key": "vue-cli-pc::Login",
        "name": "登录",
        "label": "登录",
        "path": "/login",
        "dir": "",
        "modules": 0
      },
      {
        "key": "vue-cli-pc::采购订单",
        "name": "订单",
        "label": "订单",
        "path": "/purchase/order",
        "dir": "",
        "modules": 0
      },
      {
        "key": "vue-cli-pc::发货单",
        "name": "发货单",
        "label": "发货单",
        "path": "/sell/dispatch-bill",
        "dir": "",
        "modules": 0
      },
      {
        "key": "vue-cli-pc::收货单",
        "name": "收货单",
        "label": "收货单",
        "path": "/purchase/receiving-note",
        "dir": "",
        "modules": 0
      },
      {
        "key": "vue-cli-pc::应付发票",
        "name": "应付发票",
        "label": "应付发票",
        "path": "/purchase/bill",
        "dir": "",
        "modules": 0
      },
      {
        "key": "vue-cli-pc::应收发票",
        "name": "应收发票",
        "label": "应收发票",
        "path": "/sell/bill",
        "dir": "",
        "modules": 0
      },
      {
        "key": "vue-cli-pc::index.vue",
        "name": "index.vue",
        "label": "index.vue",
        "path": "/",
        "dir": "",
        "modules": 0
      },
      {
        "key": "vue-cli-pc::timeDemo.vue",
        "name": "timeDemo.vue",
        "label": "timeDemo.vue",
        "path": "/time-plan",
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
export const VUECLIPC_BY_PATTERN = VUECLIPC_DOMAINS.reduce((acc, d) => {
  const key = d.patternLabel || '通用页面'
  if (!acc[key]) acc[key] = []
  acc[key].push(d)
  return acc
}, {})

/** 查单个业务域（按 key） */
export function VUECLIPC_findDomain(key) {
  return VUECLIPC_DOMAINS.find((d) => d.key === key) || null
}

export default {
  project: VUECLIPC_PROJECT,
  domains: VUECLIPC_DOMAINS,
  byPattern: VUECLIPC_BY_PATTERN,
}
