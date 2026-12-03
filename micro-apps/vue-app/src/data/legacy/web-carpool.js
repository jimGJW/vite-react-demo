/**
 * data/legacy/web-carpool.js · web-carpool 存量功能内容层
 * ===============================================================
 * 脱敏重实现自存量项目 web-carpool（Vue）。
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
export const WEBCARPOOL_PROJECT = {
  name: "web-carpool",
  slug: "web-carpool",
  stack: ["Vue"],
  source: "front-end",
  sourceLabel: "前端项目库",
  description: "vue-cli-pc",
  domainCount: 5,
  moduleCount: 4,
}

/** 业务域清单：每个域是一张能筛选、能增删改的表 */
export const WEBCARPOOL_DOMAINS = [
  {
    "key": "web-carpool::src/views/motorcade",
    "label": "motorcade",
    "name": "src/views/motorcade",
    "page": {
      "path": "/motorcade",
      "rawPath": "/motorcade",
      "name": "motorcade",
      "kind": "other",
      "dir": "src/views/motorcade",
      "from": "dir",
      "content": null
    },
    "modules": [
      {
        "name": "motorcade",
        "label": "motorcade",
        "dir": "src/views/motorcade",
        "type": "功能目录",
        "file": "src/views/motorcade/CarManage/index.vue",
        "lines": 380,
        "fileCount": 7,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.65,
        "columnCount": 27,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "typeList",
            "ioTypeList",
            "passportTypeList",
            "optStatusList",
            "dclTypeList",
            "rltTbTypeList",
            "Carpool"
          ],
          "imports": [],
          "elements": [
            "cm-collapse",
            "el-form",
            "el-form-item",
            "el-input",
            "el-button",
            "cm-title",
            "cm-panel",
            "el-table",
            "el-table-column",
            "el-select",
            "el-option",
            "el-date-picker",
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
              "file": "src/views/motorcade/NucleusBill/components/nucleusInfo.vue",
              "lines": 783
            },
            {
              "file": "src/views/motorcade/CarLoad/list.vue",
              "lines": 582
            },
            {
              "file": "src/views/motorcade/Delivery/components/deliveryItem.vue",
              "lines": 436
            },
            {
              "file": "src/views/motorcade/CarManage/index.vue",
              "lines": 380
            },
            {
              "file": "src/views/motorcade/Delivery/listCopy.vue",
              "lines": 375
            },
            {
              "file": "src/views/motorcade/Delivery/components/loadDocument.vue",
              "lines": 316
            },
            {
              "file": "src/views/motorcade/NucleusBill/index.vue",
              "lines": 303
            },
            {
              "file": "src/views/motorcade/Document/documentUntreated.vue",
              "lines": 279
            },
            {
              "file": "src/views/motorcade/Delivery/list.vue",
              "lines": 267
            },
            {
              "file": "src/views/motorcade/Document/documentHistory.vue",
              "lines": 216
            },
            {
              "file": "src/views/motorcade/Delivery/loadList.vue",
              "lines": 214
            },
            {
              "file": "src/views/motorcade/CarLoad/CONSTANT.js",
              "lines": 77
            },
            {
              "file": "src/views/motorcade/Delivery/CONSTANT.js",
              "lines": 77
            },
            {
              "file": "src/views/motorcade/NucleusBill/CONSTANT.js",
              "lines": 57
            },
            {
              "file": "src/views/motorcade/Document/CONSTANT.js",
              "lines": 29
            },
            {
              "file": "src/views/motorcade/Delivery/router.js",
              "lines": 16
            },
            {
              "file": "src/views/motorcade/Document/router.js",
              "lines": 16
            },
            {
              "file": "src/views/motorcade/CarLoad/router.js",
              "lines": 12
            },
            {
              "file": "src/views/motorcade/CarManage/CONSTANT.js",
              "lines": 12
            },
            {
              "file": "src/views/motorcade/Delivery/index.vue",
              "lines": 8
            },
            {
              "file": "src/views/motorcade/Document/index.vue",
              "lines": 8
            },
            {
              "file": "src/views/motorcade/CarManage/router.js",
              "lines": 7
            },
            {
              "file": "src/views/motorcade/NucleusBill/router.js",
              "lines": 7
            }
          ]
        }
      }
    ],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "车牌号",
        "label": "车牌号"
      },
      {
        "key": "手机号",
        "label": "手机号"
      },
      {
        "key": "车辆状态",
        "label": "车辆状态"
      },
      {
        "key": "车型",
        "label": "车型"
      },
      {
        "key": "品牌",
        "label": "品牌"
      },
      {
        "key": "车自重(kg)",
        "label": "车自重(kg)"
      },
      {
        "key": "车架重(kg)",
        "label": "车架重(kg)"
      },
      {
        "key": "行驶证号",
        "label": "行驶证号"
      }
    ],
    "fields": [
      {
        "key": "车牌号",
        "label": "车牌号",
        "type": "input"
      },
      {
        "key": "手机号",
        "label": "手机号",
        "type": "input"
      },
      {
        "key": "车辆状态",
        "label": "车辆状态",
        "type": "input"
      },
      {
        "key": "车型",
        "label": "车型",
        "type": "input"
      },
      {
        "key": "品牌",
        "label": "品牌",
        "type": "input"
      },
      {
        "key": "车自重(kg)",
        "label": "车自重(kg)",
        "type": "input"
      },
      {
        "key": "车架重(kg)",
        "label": "车架重(kg)",
        "type": "input"
      },
      {
        "key": "行驶证号",
        "label": "行驶证号",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "车牌号",
        "label": "车牌号",
        "type": "input"
      },
      {
        "key": "手机号",
        "label": "手机号",
        "type": "input"
      },
      {
        "key": "车辆状态",
        "label": "车辆状态",
        "type": "input"
      },
      {
        "key": "车型",
        "label": "车型",
        "type": "input"
      }
    ],
    "actions": [
      {
        "label": "查询"
      },
      {
        "label": "重置"
      },
      {
        "label": "新 增"
      },
      {
        "label": "批量删除"
      },
      {
        "label": "批量作废"
      }
    ],
    "options": [],
    "metrics": [
      {
        "label": "核注清单"
      },
      {
        "label": "出入库单"
      },
      {
        "label": "进区"
      },
      {
        "label": "出区"
      },
      {
        "label": "一线一体化进出区"
      },
      {
        "label": "二线进出区"
      }
    ],
    "rows": [
      {
        "__id": "web-carpool::src/views/motorcade#0",
        "车牌号": "车牌号-53",
        "手机号": "手机号-94",
        "车辆状态": "异常",
        "车型": "车型-81",
        "品牌": "品牌-31",
        "车自重(kg)": "车自重(kg)-10",
        "车架重(kg)": "车架重(kg)-22",
        "行驶证号": "行驶证号-14",
        "发动机号": "发动机号-20",
        "核放单编号": "核放-3915",
        "预录入编号": "预录-2295",
        "单证状态": "待处理",
        "变更次数": "变更次数-13",
        "关区": "关区-51",
        "申报类型": "申报类型-22",
        "核放单类型": "核放单类型-19",
        "进出标志": "进出标志-35",
        "绑定类型": "绑定类型-63",
        "关联单证类型": "关联单证类型-29",
        "区内企业编码": "区内-1459",
        "区内企业名称": "区内企业名称-59",
        "区内企业社会信用代码": "区内企业社会信用代码-89",
        "承运车车牌号": "承运车车牌号-62",
        "IC卡号(电子车牌）": "IC卡号(电子车牌）-44",
        "集装箱号": "集装箱号-95",
        "车自重": "车自重-29",
        "车架号": "车架号-33"
      },
      {
        "__id": "web-carpool::src/views/motorcade#1",
        "车牌号": "车牌号-78",
        "手机号": "手机号-99",
        "车辆状态": "已离线",
        "车型": "车型-82",
        "品牌": "品牌-18",
        "车自重(kg)": "车自重(kg)-39",
        "车架重(kg)": "车架重(kg)-17",
        "行驶证号": "行驶证号-41",
        "发动机号": "发动机号-81",
        "核放单编号": "核放-7572",
        "预录入编号": "预录-2229",
        "单证状态": "正常",
        "变更次数": "变更次数-22",
        "关区": "关区-58",
        "申报类型": "申报类型-83",
        "核放单类型": "核放单类型-82",
        "进出标志": "进出标志-84",
        "绑定类型": "绑定类型-48",
        "关联单证类型": "关联单证类型-84",
        "区内企业编码": "区内-8072",
        "区内企业名称": "区内企业名称-32",
        "区内企业社会信用代码": "区内企业社会信用代码-72",
        "承运车车牌号": "承运车车牌号-49",
        "IC卡号(电子车牌）": "IC卡号(电子车牌）-71",
        "集装箱号": "集装箱号-48",
        "车自重": "车自重-52",
        "车架号": "车架号-94"
      },
      {
        "__id": "web-carpool::src/views/motorcade#2",
        "车牌号": "车牌号-77",
        "手机号": "手机号-20",
        "车辆状态": "待处理",
        "车型": "车型-39",
        "品牌": "品牌-79",
        "车自重(kg)": "车自重(kg)-98",
        "车架重(kg)": "车架重(kg)-22",
        "行驶证号": "行驶证号-60",
        "发动机号": "发动机号-84",
        "核放单编号": "核放-9385",
        "预录入编号": "预录-2075",
        "单证状态": "异常",
        "变更次数": "变更次数-81",
        "关区": "关区-23",
        "申报类型": "申报类型-30",
        "核放单类型": "核放单类型-37",
        "进出标志": "进出标志-33",
        "绑定类型": "绑定类型-69",
        "关联单证类型": "关联单证类型-57",
        "区内企业编码": "区内-4308",
        "区内企业名称": "区内企业名称-37",
        "区内企业社会信用代码": "区内企业社会信用代码-55",
        "承运车车牌号": "承运车车牌号-76",
        "IC卡号(电子车牌）": "IC卡号(电子车牌）-58",
        "集装箱号": "集装箱号-57",
        "车自重": "车自重-87",
        "车架号": "车架号-79"
      },
      {
        "__id": "web-carpool::src/views/motorcade#3",
        "车牌号": "车牌号-20",
        "手机号": "手机号-89",
        "车辆状态": "正常",
        "车型": "车型-78",
        "品牌": "品牌-18",
        "车自重(kg)": "车自重(kg)-63",
        "车架重(kg)": "车架重(kg)-89",
        "行驶证号": "行驶证号-17",
        "发动机号": "发动机号-87",
        "核放单编号": "核放-3638",
        "预录入编号": "预录-1483",
        "单证状态": "已离线",
        "变更次数": "变更次数-34",
        "关区": "关区-66",
        "申报类型": "申报类型-29",
        "核放单类型": "核放单类型-98",
        "进出标志": "进出标志-42",
        "绑定类型": "绑定类型-32",
        "关联单证类型": "关联单证类型-82",
        "区内企业编码": "区内-1402",
        "区内企业名称": "区内企业名称-72",
        "区内企业社会信用代码": "区内企业社会信用代码-60",
        "承运车车牌号": "承运车车牌号-89",
        "IC卡号(电子车牌）": "IC卡号(电子车牌）-33",
        "集装箱号": "集装箱号-58",
        "车自重": "车自重-16",
        "车架号": "车架号-28"
      },
      {
        "__id": "web-carpool::src/views/motorcade#4",
        "车牌号": "车牌号-39",
        "手机号": "手机号-40",
        "车辆状态": "异常",
        "车型": "车型-11",
        "品牌": "品牌-77",
        "车自重(kg)": "车自重(kg)-42",
        "车架重(kg)": "车架重(kg)-82",
        "行驶证号": "行驶证号-20",
        "发动机号": "发动机号-22",
        "核放单编号": "核放-6939",
        "预录入编号": "预录-3371",
        "单证状态": "待处理",
        "变更次数": "变更次数-69",
        "关区": "关区-51",
        "申报类型": "申报类型-52",
        "核放单类型": "核放单类型-61",
        "进出标志": "进出标志-29",
        "绑定类型": "绑定类型-49",
        "关联单证类型": "关联单证类型-63",
        "区内企业编码": "区内-6204",
        "区内企业名称": "区内企业名称-27",
        "区内企业社会信用代码": "区内企业社会信用代码-71",
        "承运车车牌号": "承运车车牌号-44",
        "IC卡号(电子车牌）": "IC卡号(电子车牌）-98",
        "集装箱号": "集装箱号-59",
        "车自重": "车自重-15",
        "车架号": "车架号-33"
      },
      {
        "__id": "web-carpool::src/views/motorcade#5",
        "车牌号": "车牌号-68",
        "手机号": "手机号-61",
        "车辆状态": "已离线",
        "车型": "车型-78",
        "品牌": "品牌-98",
        "车自重(kg)": "车自重(kg)-27",
        "车架重(kg)": "车架重(kg)-39",
        "行驶证号": "行驶证号-95",
        "发动机号": "发动机号-61",
        "核放单编号": "核放-7387",
        "预录入编号": "预录-2769",
        "单证状态": "正常",
        "变更次数": "变更次数-42",
        "关区": "关区-84",
        "申报类型": "申报类型-65",
        "核放单类型": "核放单类型-58",
        "进出标志": "进出标志-62",
        "绑定类型": "绑定类型-64",
        "关联单证类型": "关联单证类型-22",
        "区内企业编码": "区内-7331",
        "区内企业名称": "区内企业名称-12",
        "区内企业社会信用代码": "区内企业社会信用代码-12",
        "承运车车牌号": "承运车车牌号-29",
        "IC卡号(电子车牌）": "IC卡号(电子车牌）-11",
        "集装箱号": "集装箱号-56",
        "车自重": "车自重-86",
        "车架号": "车架号-32"
      },
      {
        "__id": "web-carpool::src/views/motorcade#6",
        "车牌号": "车牌号-67",
        "手机号": "手机号-54",
        "车辆状态": "待处理",
        "车型": "车型-23",
        "品牌": "品牌-31",
        "车自重(kg)": "车自重(kg)-92",
        "车架重(kg)": "车架重(kg)-88",
        "行驶证号": "行驶证号-72",
        "发动机号": "发动机号-74",
        "核放单编号": "核放-5333",
        "预录入编号": "预录-9278",
        "单证状态": "异常",
        "变更次数": "变更次数-67",
        "关区": "关区-63",
        "申报类型": "申报类型-38",
        "核放单类型": "核放单类型-93",
        "进出标志": "进出标志-63",
        "绑定类型": "绑定类型-83",
        "关联单证类型": "关联单证类型-35",
        "区内企业编码": "区内-5851",
        "区内企业名称": "区内企业名称-75",
        "区内企业社会信用代码": "区内企业社会信用代码-41",
        "承运车车牌号": "承运车车牌号-78",
        "IC卡号(电子车牌）": "IC卡号(电子车牌）-24",
        "集装箱号": "集装箱号-67",
        "车自重": "车自重-95",
        "车架号": "车架号-75"
      },
      {
        "__id": "web-carpool::src/views/motorcade#7",
        "车牌号": "车牌号-64",
        "手机号": "手机号-41",
        "车辆状态": "正常",
        "车型": "车型-32",
        "品牌": "品牌-96",
        "车自重(kg)": "车自重(kg)-63",
        "车架重(kg)": "车架重(kg)-83",
        "行驶证号": "行驶证号-13",
        "发动机号": "发动机号-29",
        "核放单编号": "核放-6343",
        "预录入编号": "预录-1045",
        "单证状态": "已离线",
        "变更次数": "变更次数-26",
        "关区": "关区-34",
        "申报类型": "申报类型-67",
        "核放单类型": "核放单类型-72",
        "进出标志": "进出标志-76",
        "绑定类型": "绑定类型-92",
        "关联单证类型": "关联单证类型-68",
        "区内企业编码": "区内-9724",
        "区内企业名称": "区内企业名称-10",
        "区内企业社会信用代码": "区内企业社会信用代码-88",
        "承运车车牌号": "承运车车牌号-87",
        "IC卡号(电子车牌）": "IC卡号(电子车牌）-33",
        "集装箱号": "集装箱号-70",
        "车自重": "车自重-68",
        "车架号": "车架号-52"
      }
    ],
    "profile": {
      "exports": [
        "typeList",
        "ioTypeList",
        "passportTypeList",
        "optStatusList",
        "dclTypeList",
        "rltTbTypeList",
        "Carpool"
      ],
      "imports": [],
      "elements": [
        "cm-collapse",
        "el-form",
        "el-form-item",
        "el-input",
        "el-button",
        "cm-title",
        "cm-panel",
        "el-table",
        "el-table-column",
        "el-select",
        "el-option",
        "el-date-picker",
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
      "assets": []
    },
    "files": [
      {
        "file": "src/views/motorcade/NucleusBill/components/nucleusInfo.vue",
        "lines": 783
      },
      {
        "file": "src/views/motorcade/CarLoad/list.vue",
        "lines": 582
      },
      {
        "file": "src/views/motorcade/Delivery/components/deliveryItem.vue",
        "lines": 436
      },
      {
        "file": "src/views/motorcade/CarManage/index.vue",
        "lines": 380
      },
      {
        "file": "src/views/motorcade/Delivery/listCopy.vue",
        "lines": 375
      },
      {
        "file": "src/views/motorcade/Delivery/components/loadDocument.vue",
        "lines": 316
      },
      {
        "file": "src/views/motorcade/NucleusBill/index.vue",
        "lines": 303
      },
      {
        "file": "src/views/motorcade/Document/documentUntreated.vue",
        "lines": 279
      },
      {
        "file": "src/views/motorcade/Delivery/list.vue",
        "lines": 267
      },
      {
        "file": "src/views/motorcade/Document/documentHistory.vue",
        "lines": 216
      },
      {
        "file": "src/views/motorcade/Delivery/loadList.vue",
        "lines": 214
      },
      {
        "file": "src/views/motorcade/CarLoad/CONSTANT.js",
        "lines": 77
      },
      {
        "file": "src/views/motorcade/Delivery/CONSTANT.js",
        "lines": 77
      },
      {
        "file": "src/views/motorcade/NucleusBill/CONSTANT.js",
        "lines": 57
      },
      {
        "file": "src/views/motorcade/Document/CONSTANT.js",
        "lines": 29
      },
      {
        "file": "src/views/motorcade/Delivery/router.js",
        "lines": 16
      },
      {
        "file": "src/views/motorcade/Document/router.js",
        "lines": 16
      },
      {
        "file": "src/views/motorcade/CarLoad/router.js",
        "lines": 12
      },
      {
        "file": "src/views/motorcade/CarManage/CONSTANT.js",
        "lines": 12
      },
      {
        "file": "src/views/motorcade/Delivery/index.vue",
        "lines": 8
      },
      {
        "file": "src/views/motorcade/Document/index.vue",
        "lines": 8
      },
      {
        "file": "src/views/motorcade/CarManage/router.js",
        "lines": 7
      },
      {
        "file": "src/views/motorcade/NucleusBill/router.js",
        "lines": 7
      }
    ],
    "confidence": 0.65
  },
  {
    "key": "web-carpool::src/views/supplier",
    "label": "supplier",
    "name": "src/views/supplier",
    "page": {
      "path": "/supplier",
      "rawPath": "/supplier",
      "name": "supplier",
      "kind": "other",
      "dir": "src/views/supplier",
      "from": "dir",
      "content": null
    },
    "modules": [
      {
        "name": "supplier",
        "label": "supplier",
        "dir": "src/views/supplier",
        "type": "功能目录",
        "file": "src/views/supplier/Loading/index.vue",
        "lines": 680,
        "fileCount": 7,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.85,
        "columnCount": 29,
        "fieldCount": 10,
        "profile": {
          "exports": [
            "index"
          ],
          "imports": [
            "vuex"
          ],
          "elements": [
            "cm-collapse",
            "el-form",
            "el-form-item",
            "el-input",
            "el-select",
            "el-option",
            "el-button",
            "cm-title",
            "cm-panel",
            "router-view",
            "el-table",
            "el-table-column",
            "el-pagination",
            "el-dialog",
            "el-row",
            "el-col",
            "el-date-picker",
            "cm-entrust",
            "el-menu",
            "el-menu-item"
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
              "file": "src/views/supplier/EntrustManage/DocumentsEntrust.vue",
              "lines": 930
            },
            {
              "file": "src/views/supplier/Loading/index.vue",
              "lines": 680
            },
            {
              "file": "src/views/supplier/EntrustManage/DocumentsEntrust-old.vue",
              "lines": 642
            },
            {
              "file": "src/views/supplier/EntrustManage/DocumentsEntrustIn.vue",
              "lines": 520
            },
            {
              "file": "src/views/supplier/EntrustManage/EntrustList.vue",
              "lines": 384
            },
            {
              "file": "src/views/supplier/Loading/components/loadDocument.vue",
              "lines": 316
            },
            {
              "file": "src/views/supplier/EntrustManage/UnEntrust.vue",
              "lines": 299
            },
            {
              "file": "src/views/supplier/EntrustManage/router.js",
              "lines": 29
            },
            {
              "file": "src/views/supplier/EntrustManage/index.vue",
              "lines": 14
            },
            {
              "file": "src/views/supplier/Loading/router.js",
              "lines": 6
            }
          ]
        }
      }
    ],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "操作",
        "label": "操作"
      },
      {
        "key": "bondInvtNo",
        "label": "核注清单编号"
      },
      {
        "key": "dclPlcCuscd",
        "label": "关区"
      },
      {
        "key": "bondInvtTypecd",
        "label": "清单类型"
      },
      {
        "key": "impexpPortcd",
        "label": "进出境关别"
      },
      {
        "key": "impexpMarkcd",
        "label": "进出口标记"
      },
      {
        "key": "grossWt",
        "label": "毛重"
      },
      {
        "key": "netWt",
        "label": "净重"
      }
    ],
    "fields": [
      {
        "key": "tOrgId",
        "label": "运输公司",
        "type": "select"
      },
      {
        "key": "isCarpool",
        "label": "是否拼车",
        "type": "select"
      },
      {
        "key": "totalLong",
        "label": "长(m)",
        "type": "input"
      },
      {
        "key": "totalWide",
        "label": "宽(m)",
        "type": "input"
      },
      {
        "key": "totalHigh",
        "label": "高(m)",
        "type": "input"
      },
      {
        "key": "cubeNum",
        "label": "立方数(m³)",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "tOrgId",
        "label": "运输公司",
        "type": "select"
      },
      {
        "key": "isCarpool",
        "label": "是否拼车",
        "type": "select"
      },
      {
        "key": "totalLong",
        "label": "长(m)",
        "type": "input"
      },
      {
        "key": "totalWide",
        "label": "宽(m)",
        "type": "input"
      }
    ],
    "actions": [
      {
        "label": "查询"
      },
      {
        "label": "重置"
      },
      {
        "label": "新增"
      },
      {
        "label": "删除"
      },
      {
        "label": "申报"
      }
    ],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "web-carpool::src/views/supplier#0",
        "操作": "操作-63",
        "bondInvtNo": "核注-3450",
        "dclPlcCuscd": "关区-38",
        "bondInvtTypecd": "清单类型-31",
        "impexpPortcd": "进出境关别-73",
        "impexpMarkcd": "进出口标记-11",
        "grossWt": "毛重-33",
        "netWt": "净重-70",
        "rmk": "已离线",
        "sasStockNo": "出入-1572",
        "customName": "示例用户 C",
        "stockTypecd": "出入库单类型-13",
        "packageQty": "385",
        "wrapName": "示例用户 A",
        "单证编号": "单证-3204",
        "运输公司": "运输公司-85",
        "供应商": "供应商-23",
        "单证类型": "单证类型-50",
        "单证状态": "异常",
        "masterCuscd": "关区-78",
        "进出区标志": "进出区标志-69",
        "__index": "#-90",
        "核放单预录入编号": "核放-9051",
        "类型": "类型-98",
        "关区": "关区-75",
        "备注": "备注-11",
        "操作状态": "正常",
        "操作人": "操作人-31",
        "操作时间": "11月6日"
      },
      {
        "__id": "web-carpool::src/views/supplier#1",
        "操作": "操作-26",
        "bondInvtNo": "核注-5200",
        "dclPlcCuscd": "关区-31",
        "bondInvtTypecd": "清单类型-48",
        "impexpPortcd": "进出境关别-64",
        "impexpMarkcd": "进出口标记-78",
        "grossWt": "毛重-80",
        "netWt": "净重-21",
        "rmk": "待处理",
        "sasStockNo": "出入-4714",
        "customName": "示例用户 C",
        "stockTypecd": "出入库单类型-92",
        "packageQty": "798",
        "wrapName": "示例用户 B",
        "单证编号": "单证-8134",
        "运输公司": "运输公司-22",
        "供应商": "供应商-40",
        "单证类型": "单证类型-95",
        "单证状态": "已离线",
        "masterCuscd": "关区-99",
        "进出区标志": "进出区标志-46",
        "__index": "#-55",
        "核放单预录入编号": "核放-5901",
        "类型": "类型-67",
        "关区": "关区-76",
        "备注": "备注-22",
        "操作状态": "待处理",
        "操作人": "操作人-62",
        "操作时间": "10月27日"
      },
      {
        "__id": "web-carpool::src/views/supplier#2",
        "操作": "操作-95",
        "bondInvtNo": "核注-8402",
        "dclPlcCuscd": "关区-54",
        "bondInvtTypecd": "清单类型-13",
        "impexpPortcd": "进出境关别-41",
        "impexpMarkcd": "进出口标记-35",
        "grossWt": "毛重-89",
        "netWt": "净重-18",
        "rmk": "正常",
        "sasStockNo": "出入-2948",
        "customName": "示例用户 C",
        "stockTypecd": "出入库单类型-79",
        "packageQty": "223",
        "wrapName": "示例用户 C",
        "单证编号": "单证-5502",
        "运输公司": "运输公司-11",
        "供应商": "供应商-93",
        "单证类型": "单证类型-54",
        "单证状态": "待处理",
        "masterCuscd": "关区-46",
        "进出区标志": "进出区标志-35",
        "__index": "#-22",
        "核放单预录入编号": "核放-3912",
        "类型": "类型-10",
        "关区": "关区-97",
        "备注": "备注-29",
        "操作状态": "已离线",
        "操作人": "操作人-15",
        "操作时间": "5月12日"
      },
      {
        "__id": "web-carpool::src/views/supplier#3",
        "操作": "操作-98",
        "bondInvtNo": "核注-3646",
        "dclPlcCuscd": "关区-47",
        "bondInvtTypecd": "清单类型-26",
        "impexpPortcd": "进出境关别-86",
        "impexpMarkcd": "进出口标记-66",
        "grossWt": "毛重-20",
        "netWt": "净重-51",
        "rmk": "异常",
        "sasStockNo": "出入-4731",
        "customName": "示例用户 B",
        "stockTypecd": "出入库单类型-76",
        "packageQty": "712",
        "wrapName": "示例用户 C",
        "单证编号": "单证-9090",
        "运输公司": "运输公司-28",
        "供应商": "供应商-64",
        "单证类型": "单证类型-11",
        "单证状态": "正常",
        "masterCuscd": "关区-53",
        "进出区标志": "进出区标志-46",
        "__index": "#-11",
        "核放单预录入编号": "核放-8564",
        "类型": "类型-33",
        "关区": "关区-86",
        "备注": "备注-98",
        "操作状态": "异常",
        "操作人": "操作人-60",
        "操作时间": "12月17日"
      },
      {
        "__id": "web-carpool::src/views/supplier#4",
        "操作": "操作-73",
        "bondInvtNo": "核注-2068",
        "dclPlcCuscd": "关区-48",
        "bondInvtTypecd": "清单类型-25",
        "impexpPortcd": "进出境关别-19",
        "impexpMarkcd": "进出口标记-45",
        "grossWt": "毛重-45",
        "netWt": "净重-20",
        "rmk": "已离线",
        "sasStockNo": "出入-2594",
        "customName": "示例用户 C",
        "stockTypecd": "出入库单类型-97",
        "packageQty": "325",
        "wrapName": "示例用户 A",
        "单证编号": "单证-8248",
        "运输公司": "运输公司-61",
        "供应商": "供应商-93",
        "单证类型": "单证类型-48",
        "单证状态": "异常",
        "masterCuscd": "关区-58",
        "进出区标志": "进出区标志-49",
        "__index": "#-48",
        "核放单预录入编号": "核放-4633",
        "类型": "类型-90",
        "关区": "关区-73",
        "备注": "备注-53",
        "操作状态": "正常",
        "操作人": "操作人-75",
        "操作时间": "11月22日"
      },
      {
        "__id": "web-carpool::src/views/supplier#5",
        "操作": "操作-92",
        "bondInvtNo": "核注-3439",
        "dclPlcCuscd": "关区-91",
        "bondInvtTypecd": "清单类型-24",
        "impexpPortcd": "进出境关别-10",
        "impexpMarkcd": "进出口标记-18",
        "grossWt": "毛重-86",
        "netWt": "净重-49",
        "rmk": "待处理",
        "sasStockNo": "出入-7626",
        "customName": "示例用户 B",
        "stockTypecd": "出入库单类型-18",
        "packageQty": "774",
        "wrapName": "示例用户 A",
        "单证编号": "单证-4294",
        "运输公司": "运输公司-98",
        "供应商": "供应商-40",
        "单证类型": "单证类型-59",
        "单证状态": "已离线",
        "masterCuscd": "关区-63",
        "进出区标志": "进出区标志-12",
        "__index": "#-63",
        "核放单预录入编号": "核放-3983",
        "类型": "类型-83",
        "关区": "关区-80",
        "备注": "备注-58",
        "操作状态": "待处理",
        "操作人": "操作人-20",
        "操作时间": "2月11日"
      },
      {
        "__id": "web-carpool::src/views/supplier#6",
        "操作": "操作-11",
        "bondInvtNo": "核注-8511",
        "dclPlcCuscd": "关区-56",
        "bondInvtTypecd": "清单类型-15",
        "impexpPortcd": "进出境关别-61",
        "impexpMarkcd": "进出口标记-69",
        "grossWt": "毛重-95",
        "netWt": "净重-50",
        "rmk": "正常",
        "sasStockNo": "出入-5487",
        "customName": "示例用户 C",
        "stockTypecd": "出入库单类型-95",
        "packageQty": "867",
        "wrapName": "示例用户 C",
        "单证编号": "单证-1853",
        "运输公司": "运输公司-77",
        "供应商": "供应商-15",
        "单证类型": "单证类型-64",
        "单证状态": "待处理",
        "masterCuscd": "关区-62",
        "进出区标志": "进出区标志-81",
        "__index": "#-18",
        "核放单预录入编号": "核放-2479",
        "类型": "类型-14",
        "关区": "关区-49",
        "备注": "备注-59",
        "操作状态": "已离线",
        "操作人": "操作人-45",
        "操作时间": "5月16日"
      },
      {
        "__id": "web-carpool::src/views/supplier#7",
        "操作": "操作-80",
        "bondInvtNo": "核注-8753",
        "dclPlcCuscd": "关区-89",
        "bondInvtTypecd": "清单类型-82",
        "impexpPortcd": "进出境关别-16",
        "impexpMarkcd": "进出口标记-26",
        "grossWt": "毛重-26",
        "netWt": "净重-23",
        "rmk": "异常",
        "sasStockNo": "出入-2091",
        "customName": "示例用户 C",
        "stockTypecd": "出入库单类型-92",
        "packageQty": "388",
        "wrapName": "示例用户 A",
        "单证编号": "单证-7094",
        "运输公司": "运输公司-12",
        "供应商": "供应商-26",
        "单证类型": "单证类型-67",
        "单证状态": "正常",
        "masterCuscd": "关区-67",
        "进出区标志": "进出区标志-10",
        "__index": "#-83",
        "核放单预录入编号": "核放-8449",
        "类型": "类型-83",
        "关区": "关区-10",
        "备注": "备注-26",
        "操作状态": "异常",
        "操作人": "操作人-52",
        "操作时间": "8月9日"
      }
    ],
    "profile": {
      "exports": [
        "index"
      ],
      "imports": [
        "vuex"
      ],
      "elements": [
        "cm-collapse",
        "el-form",
        "el-form-item",
        "el-input",
        "el-select",
        "el-option",
        "el-button",
        "cm-title",
        "cm-panel",
        "router-view",
        "el-table",
        "el-table-column",
        "el-pagination",
        "el-dialog",
        "el-row",
        "el-col",
        "el-date-picker",
        "cm-entrust",
        "el-menu",
        "el-menu-item"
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
        "file": "src/views/supplier/EntrustManage/DocumentsEntrust.vue",
        "lines": 930
      },
      {
        "file": "src/views/supplier/Loading/index.vue",
        "lines": 680
      },
      {
        "file": "src/views/supplier/EntrustManage/DocumentsEntrust-old.vue",
        "lines": 642
      },
      {
        "file": "src/views/supplier/EntrustManage/DocumentsEntrustIn.vue",
        "lines": 520
      },
      {
        "file": "src/views/supplier/EntrustManage/EntrustList.vue",
        "lines": 384
      },
      {
        "file": "src/views/supplier/Loading/components/loadDocument.vue",
        "lines": 316
      },
      {
        "file": "src/views/supplier/EntrustManage/UnEntrust.vue",
        "lines": 299
      },
      {
        "file": "src/views/supplier/EntrustManage/router.js",
        "lines": 29
      },
      {
        "file": "src/views/supplier/EntrustManage/index.vue",
        "lines": 14
      },
      {
        "file": "src/views/supplier/Loading/router.js",
        "lines": 6
      }
    ],
    "confidence": 0.85
  },
  {
    "key": "web-carpool::src/views/administrator",
    "label": "administrator",
    "name": "src/views/administrator",
    "page": {
      "path": "/administrator",
      "rawPath": "/administrator",
      "name": "administrator",
      "kind": "other",
      "dir": "src/views/administrator",
      "from": "dir",
      "content": null
    },
    "modules": [
      {
        "name": "administrator",
        "label": "后台管理",
        "dir": "src/views/administrator",
        "type": "功能目录",
        "file": "src/views/administrator/UserManage/index.vue",
        "lines": 185,
        "fileCount": 7,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.85,
        "columnCount": 6,
        "fieldCount": 21,
        "profile": {
          "exports": [
            "statusList",
            "tradeTypeList",
            "accountTypeList",
            "Carpool"
          ],
          "imports": [
            "vuex"
          ],
          "elements": [
            "cm-collapse",
            "el-form",
            "el-form-item",
            "el-input",
            "el-date-picker",
            "el-button",
            "cm-title",
            "cm-panel",
            "el-table",
            "el-table-column",
            "router-view",
            "el-dialog",
            "el-row",
            "el-col",
            "el-radio-group",
            "el-radio",
            "el-select",
            "el-option",
            "el-tabs",
            "el-tab-pane"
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
              "file": "src/views/administrator/UserManage/components/userInfo.vue",
              "lines": 364
            },
            {
              "file": "src/views/administrator/EnterpriseManage/components/organizationEdit.vue",
              "lines": 291
            },
            {
              "file": "src/views/administrator/EnterpriseManage/components/enterpriseEdit.vue",
              "lines": 290
            },
            {
              "file": "src/views/administrator/UserManage/index.vue",
              "lines": 185
            },
            {
              "file": "src/views/administrator/EnterpriseManage/organization.vue",
              "lines": 168
            },
            {
              "file": "src/views/administrator/EnterpriseManage/components/organizationInfo.vue",
              "lines": 152
            },
            {
              "file": "src/views/administrator/EnterpriseManage/list.vue",
              "lines": 149
            },
            {
              "file": "src/views/administrator/EnterpriseManage/components/organizationBook.vue",
              "lines": 147
            },
            {
              "file": "src/views/administrator/UserManage/components/bindMobile.vue",
              "lines": 136
            },
            {
              "file": "src/views/administrator/AuthorityManage/roleList.vue",
              "lines": 131
            },
            {
              "file": "src/views/administrator/AuthorityManage/components/roleInfo.vue",
              "lines": 124
            },
            {
              "file": "src/views/administrator/AuthorityManage/components/roleAuthInfo.vue",
              "lines": 123
            },
            {
              "file": "src/views/administrator/AuthorityManage/components/roleUserInfo.vue",
              "lines": 120
            },
            {
              "file": "src/views/administrator/AuthorityManage/roleUserList.vue",
              "lines": 102
            },
            {
              "file": "src/views/administrator/AuthorityManage/roleAuthList.vue",
              "lines": 101
            },
            {
              "file": "src/views/administrator/EnterpriseManage/CONSTANT.js",
              "lines": 51
            },
            {
              "file": "src/views/administrator/AuthorityManage/router.js",
              "lines": 21
            },
            {
              "file": "src/views/administrator/EnterpriseManage/router.js",
              "lines": 17
            },
            {
              "file": "src/views/administrator/AuthorityManage/index.vue",
              "lines": 8
            },
            {
              "file": "src/views/administrator/EnterpriseManage/index.vue",
              "lines": 8
            },
            {
              "file": "src/views/administrator/UserManage/router.js",
              "lines": 7
            }
          ]
        }
      }
    ],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "nickName",
        "label": "昵称"
      },
      {
        "key": "mobile",
        "label": "用户手机号"
      },
      {
        "key": "email",
        "label": "邮箱"
      },
      {
        "key": "createTime",
        "label": "创建时间"
      },
      {
        "key": "status",
        "label": "状态"
      },
      {
        "key": "remark",
        "label": "备注"
      }
    ],
    "fields": [
      {
        "key": "password",
        "label": "密码",
        "type": "password"
      },
      {
        "key": "gender",
        "label": "性别",
        "type": "radio"
      },
      {
        "key": "remark",
        "label": "备注",
        "type": "textarea"
      },
      {
        "key": "拒绝原因",
        "label": "拒绝原因",
        "type": "textarea"
      },
      {
        "key": "customId",
        "label": "关区",
        "type": "select"
      },
      {
        "key": "icCard",
        "label": "IC卡号",
        "type": "input"
      },
      {
        "key": "address",
        "label": "地址",
        "type": "input"
      },
      {
        "key": "zip",
        "label": "邮编",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "password",
        "label": "密码",
        "type": "password"
      },
      {
        "key": "gender",
        "label": "性别",
        "type": "radio"
      },
      {
        "key": "remark",
        "label": "备注",
        "type": "textarea"
      },
      {
        "key": "拒绝原因",
        "label": "拒绝原因",
        "type": "textarea"
      }
    ],
    "actions": [
      {
        "label": "查询"
      },
      {
        "label": "重置"
      },
      {
        "label": "新 增"
      },
      {
        "label": "取 消"
      },
      {
        "label": "提 交"
      }
    ],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "web-carpool::src/views/administrator#0",
        "nickName": "示例用户 B",
        "mobile": "用户手机号-65",
        "email": "邮箱-23",
        "createTime": "2月27日",
        "status": "待处理",
        "remark": "备注-65"
      },
      {
        "__id": "web-carpool::src/views/administrator#1",
        "nickName": "示例用户 C",
        "mobile": "用户手机号-26",
        "email": "邮箱-68",
        "createTime": "7月2日",
        "status": "正常",
        "remark": "备注-18"
      },
      {
        "__id": "web-carpool::src/views/administrator#2",
        "nickName": "示例用户 B",
        "mobile": "用户手机号-11",
        "email": "邮箱-11",
        "createTime": "8月21日",
        "status": "异常",
        "remark": "备注-21"
      },
      {
        "__id": "web-carpool::src/views/administrator#3",
        "nickName": "示例用户 C",
        "mobile": "用户手机号-44",
        "email": "邮箱-80",
        "createTime": "1月8日",
        "status": "已离线",
        "remark": "备注-30"
      },
      {
        "__id": "web-carpool::src/views/administrator#4",
        "nickName": "示例用户 C",
        "mobile": "用户手机号-15",
        "email": "邮箱-21",
        "createTime": "10月11日",
        "status": "待处理",
        "remark": "备注-21"
      },
      {
        "__id": "web-carpool::src/views/administrator#5",
        "nickName": "示例用户 C",
        "mobile": "用户手机号-20",
        "email": "邮箱-60",
        "createTime": "11月6日",
        "status": "正常",
        "remark": "备注-62"
      },
      {
        "__id": "web-carpool::src/views/administrator#6",
        "nickName": "示例用户 A",
        "mobile": "用户手机号-13",
        "email": "邮箱-33",
        "createTime": "8月9日",
        "status": "异常",
        "remark": "备注-67"
      },
      {
        "__id": "web-carpool::src/views/administrator#7",
        "nickName": "示例用户 A",
        "mobile": "用户手机号-58",
        "email": "邮箱-28",
        "createTime": "5月4日",
        "status": "已离线",
        "remark": "备注-26"
      }
    ],
    "profile": {
      "exports": [
        "statusList",
        "tradeTypeList",
        "accountTypeList",
        "Carpool"
      ],
      "imports": [
        "vuex"
      ],
      "elements": [
        "cm-collapse",
        "el-form",
        "el-form-item",
        "el-input",
        "el-date-picker",
        "el-button",
        "cm-title",
        "cm-panel",
        "el-table",
        "el-table-column",
        "router-view",
        "el-dialog",
        "el-row",
        "el-col",
        "el-radio-group",
        "el-radio",
        "el-select",
        "el-option",
        "el-tabs",
        "el-tab-pane"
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
        "file": "src/views/administrator/UserManage/components/userInfo.vue",
        "lines": 364
      },
      {
        "file": "src/views/administrator/EnterpriseManage/components/organizationEdit.vue",
        "lines": 291
      },
      {
        "file": "src/views/administrator/EnterpriseManage/components/enterpriseEdit.vue",
        "lines": 290
      },
      {
        "file": "src/views/administrator/UserManage/index.vue",
        "lines": 185
      },
      {
        "file": "src/views/administrator/EnterpriseManage/organization.vue",
        "lines": 168
      },
      {
        "file": "src/views/administrator/EnterpriseManage/components/organizationInfo.vue",
        "lines": 152
      },
      {
        "file": "src/views/administrator/EnterpriseManage/list.vue",
        "lines": 149
      },
      {
        "file": "src/views/administrator/EnterpriseManage/components/organizationBook.vue",
        "lines": 147
      },
      {
        "file": "src/views/administrator/UserManage/components/bindMobile.vue",
        "lines": 136
      },
      {
        "file": "src/views/administrator/AuthorityManage/roleList.vue",
        "lines": 131
      },
      {
        "file": "src/views/administrator/AuthorityManage/components/roleInfo.vue",
        "lines": 124
      },
      {
        "file": "src/views/administrator/AuthorityManage/components/roleAuthInfo.vue",
        "lines": 123
      },
      {
        "file": "src/views/administrator/AuthorityManage/components/roleUserInfo.vue",
        "lines": 120
      },
      {
        "file": "src/views/administrator/AuthorityManage/roleUserList.vue",
        "lines": 102
      },
      {
        "file": "src/views/administrator/AuthorityManage/roleAuthList.vue",
        "lines": 101
      },
      {
        "file": "src/views/administrator/EnterpriseManage/CONSTANT.js",
        "lines": 51
      },
      {
        "file": "src/views/administrator/AuthorityManage/router.js",
        "lines": 21
      },
      {
        "file": "src/views/administrator/EnterpriseManage/router.js",
        "lines": 17
      },
      {
        "file": "src/views/administrator/AuthorityManage/index.vue",
        "lines": 8
      },
      {
        "file": "src/views/administrator/EnterpriseManage/index.vue",
        "lines": 8
      },
      {
        "file": "src/views/administrator/UserManage/router.js",
        "lines": 7
      }
    ],
    "confidence": 0.85
  },
  {
    "key": "web-carpool::src/views/user",
    "label": "UserManage",
    "name": "src/views/user",
    "page": {
      "path": "/user-list",
      "rawPath": "/user-list",
      "name": "UserManage",
      "kind": "account",
      "dir": "src/views/user",
      "from": "route",
      "content": {
        "labels": [
          "登 录",
          "免费注册",
          "使用说明",
          "1、点击下载",
          "《拼拼看平台账户开设申请材料.PDF》",
          "文件；",
          "3、盖章后将扫描件PDF版本发送至",
          "5、如您遇到任何问题，可致电：",
          "，或将问题以邮件形式发送至",
          "用户名",
          "密码",
          "请输入密码",
          "账号注册"
        ],
        "stateKeys": [
          "loginRole",
          "heightTotal",
          "dialogVisible",
          "dialogConnect",
          "form",
          "userName",
          "password",
          "orgForm",
          "rules",
          "required",
          "message",
          "trigger",
          "btnLoading"
        ],
        "actions": [
          "user/login",
          "params/initParams"
        ],
        "enums": [],
        "actionFns": [
          "connect",
          "createAccount",
          "login",
          "operatorLogin",
          "adminLogin",
          "toUseState",
          "handleRole",
          "goFirstPage"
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
          },
          {
            "name": "el-dialog",
            "from": "vue-template"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "user",
        "label": "用户 / 账号",
        "dir": "src/views/user",
        "type": "功能目录",
        "file": "src/views/user/login.vue",
        "lines": 344,
        "fileCount": 7,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0.5,
        "columnCount": 0,
        "fieldCount": 19,
        "profile": {
          "exports": [
            "RegisterAdmin"
          ],
          "imports": [
            "axios",
            "vuex",
            "md5"
          ],
          "elements": [
            "el-form",
            "el-form-item",
            "el-input",
            "el-button",
            "el-link",
            "el-dialog",
            "el-steps",
            "el-step",
            "register-operator-first",
            "register-operator-second",
            "register-operator-third",
            "register-admin-first",
            "register-admin-user-info",
            "register-admin-second",
            "register-admin-third",
            "register-admin-forth",
            "el-row",
            "el-collapse",
            "el-collapse-item",
            "el-col",
            "el-select",
            "el-option",
            "el-date-picker",
            "el-upload",
            "el-radio-group",
            "el-radio"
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
              "file": "src/views/user/login.vue",
              "lines": 344
            },
            {
              "file": "src/views/user/register.vue",
              "lines": 275
            },
            {
              "file": "src/views/user/components/registerAdminSecond.vue",
              "lines": 247
            },
            {
              "file": "src/views/user/components/registerAdminThird.vue",
              "lines": 237
            },
            {
              "file": "src/views/user/components/registerOperatorSecond.vue",
              "lines": 174
            },
            {
              "file": "src/views/user/components/registerOperatorFirst.vue",
              "lines": 142
            },
            {
              "file": "src/views/user/components/registerAdminFirst.vue",
              "lines": 141
            },
            {
              "file": "src/views/user/components/registerAdminUserInfo.vue",
              "lines": 81
            },
            {
              "file": "src/views/user/svgs/login_header.svg",
              "lines": 21
            },
            {
              "file": "src/views/user/components/registerAdminForth.vue",
              "lines": 16
            },
            {
              "file": "src/views/user/components/registerOperatorThird.vue",
              "lines": 16
            },
            {
              "file": "src/views/user/router.js",
              "lines": 16
            },
            {
              "file": "src/views/user/svgs/modal_bg.svg",
              "lines": 15
            },
            {
              "file": "src/views/user/images/connect.jpg",
              "lines": 0
            },
            {
              "file": "src/views/user/images/login_bg.jpg",
              "lines": 0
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
        "key": "password",
        "label": "密码",
        "type": "password"
      },
      {
        "key": "orgNo",
        "label": "企业组织机构编码",
        "type": "input"
      },
      {
        "key": "address",
        "label": "企业地址",
        "type": "input"
      },
      {
        "key": "zip",
        "label": "邮编",
        "type": "input"
      },
      {
        "key": "corporation",
        "label": "法人代表",
        "type": "input"
      },
      {
        "key": "country",
        "label": "投资国别",
        "type": "select"
      },
      {
        "key": "registeredCapital",
        "label": "注册资金",
        "type": "input"
      },
      {
        "key": "busiRegEndDate",
        "label": "工商注册结束日期",
        "type": "date"
      }
    ],
    "filters": [
      {
        "key": "password",
        "label": "密码",
        "type": "password"
      },
      {
        "key": "orgNo",
        "label": "企业组织机构编码",
        "type": "input"
      },
      {
        "key": "address",
        "label": "企业地址",
        "type": "input"
      },
      {
        "key": "zip",
        "label": "邮编",
        "type": "input"
      }
    ],
    "actions": [
      {
        "label": "登 录"
      },
      {
        "label": "下一步"
      },
      {
        "label": "获取验证码"
      },
      {
        "label": "重新获取（{{time}}s）"
      }
    ],
    "options": [],
    "metrics": [],
    "rows": [],
    "profile": {
      "exports": [
        "RegisterAdmin"
      ],
      "imports": [
        "axios",
        "vuex",
        "md5"
      ],
      "elements": [
        "el-form",
        "el-form-item",
        "el-input",
        "el-button",
        "el-link",
        "el-dialog",
        "el-steps",
        "el-step",
        "register-operator-first",
        "register-operator-second",
        "register-operator-third",
        "register-admin-first",
        "register-admin-user-info",
        "register-admin-second",
        "register-admin-third",
        "register-admin-forth",
        "el-row",
        "el-collapse",
        "el-collapse-item",
        "el-col",
        "el-select",
        "el-option",
        "el-date-picker",
        "el-upload",
        "el-radio-group",
        "el-radio"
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
        "file": "src/views/user/login.vue",
        "lines": 344
      },
      {
        "file": "src/views/user/register.vue",
        "lines": 275
      },
      {
        "file": "src/views/user/components/registerAdminSecond.vue",
        "lines": 247
      },
      {
        "file": "src/views/user/components/registerAdminThird.vue",
        "lines": 237
      },
      {
        "file": "src/views/user/components/registerOperatorSecond.vue",
        "lines": 174
      },
      {
        "file": "src/views/user/components/registerOperatorFirst.vue",
        "lines": 142
      },
      {
        "file": "src/views/user/components/registerAdminFirst.vue",
        "lines": 141
      },
      {
        "file": "src/views/user/components/registerAdminUserInfo.vue",
        "lines": 81
      },
      {
        "file": "src/views/user/svgs/login_header.svg",
        "lines": 21
      },
      {
        "file": "src/views/user/components/registerAdminForth.vue",
        "lines": 16
      },
      {
        "file": "src/views/user/components/registerOperatorThird.vue",
        "lines": 16
      },
      {
        "file": "src/views/user/router.js",
        "lines": 16
      },
      {
        "file": "src/views/user/svgs/modal_bg.svg",
        "lines": 15
      },
      {
        "file": "src/views/user/images/connect.jpg",
        "lines": 0
      },
      {
        "file": "src/views/user/images/login_bg.jpg",
        "lines": 0
      }
    ],
    "confidence": 0.5
  },
  {
    "key": "web-carpool::物流追踪",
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
        "key": "web-carpool::login.vue",
        "name": "login.vue",
        "label": "login.vue",
        "path": "/login",
        "dir": "",
        "modules": 0
      },
      {
        "key": "web-carpool::伙伴管理",
        "name": "伙伴管理",
        "label": "伙伴管理",
        "path": "/partner-manage",
        "dir": "",
        "modules": 0
      },
      {
        "key": "web-carpool::历史接单",
        "name": "历史接单",
        "label": "历史接单",
        "path": "/document/history",
        "dir": "",
        "modules": 0
      },
      {
        "key": "web-carpool::历史派单记录",
        "name": "历史派单记录",
        "label": "历史派单记录",
        "path": "/entrust/entrust-list",
        "dir": "",
        "modules": 0
      },
      {
        "key": "web-carpool::企业管理",
        "name": "企业管理",
        "label": "企业管理",
        "path": "/system-admin/enterprise-list",
        "dir": "",
        "modules": 0
      },
      {
        "key": "web-carpool::企业信息管理",
        "name": "企业信息管理",
        "label": "企业信息管理",
        "path": "/enterprise/list",
        "dir": "",
        "modules": 0
      },
      {
        "key": "web-carpool::企业组织管理",
        "name": "企业组织管理",
        "label": "企业组织管理",
        "path": "/enterprise/organization",
        "dir": "",
        "modules": 0
      },
      {
        "key": "web-carpool::钱包",
        "name": "钱包",
        "label": "钱包",
        "path": "/wallet",
        "dir": "",
        "modules": 0
      },
      {
        "key": "web-carpool::首页",
        "name": "首页",
        "label": "首页",
        "path": "/",
        "dir": "",
        "modules": 0
      },
      {
        "key": "web-carpool::数据中心",
        "name": "数据中心",
        "label": "数据中心",
        "path": "/records-center",
        "dir": "",
        "modules": 0
      },
      {
        "key": "web-carpool::我的车辆",
        "name": "我的车辆",
        "label": "我的车辆",
        "path": "/car-manage",
        "dir": "",
        "modules": 0
      },
      {
        "key": "web-carpool::我的核放单",
        "name": "我的核放单",
        "label": "我的核放单",
        "path": "/nucleus",
        "dir": "",
        "modules": 0
      },
      {
        "key": "web-carpool::我的装车单",
        "name": "我的装车单",
        "label": "我的装车单",
        "path": "/delivery/load-list",
        "dir": "",
        "modules": 0
      },
      {
        "key": "web-carpool::我要接单",
        "name": "我要接单",
        "label": "我要接单",
        "path": "/document/untreated",
        "dir": "",
        "modules": 0
      },
      {
        "key": "web-carpool::我要派单",
        "name": "我要派单",
        "label": "我要派单",
        "path": "/entrust/documents-entrust",
        "dir": "",
        "modules": 0
      },
      {
        "key": "web-carpool::我要送货",
        "name": "我要送货",
        "label": "我要送货",
        "path": "/delivery/list",
        "dir": "",
        "modules": 0
      },
      {
        "key": "web-carpool::我要装车",
        "name": "我要装车",
        "label": "我要装车",
        "path": "/loading-in",
        "dir": "",
        "modules": 0
      },
      {
        "key": "web-carpool::物流追踪",
        "name": "物流追踪",
        "label": "物流追踪",
        "path": "/logistics-track",
        "dir": "",
        "modules": 0
      },
      {
        "key": "web-carpool::用户管理",
        "name": "用户管理",
        "label": "用户管理",
        "path": "/user-list",
        "dir": "",
        "modules": 0
      },
      {
        "key": "web-carpool::Register",
        "name": "注册与找回密码",
        "label": "注册与找回密码",
        "path": "/register",
        "dir": "",
        "modules": 0
      },
      {
        "key": "web-carpool::Authority",
        "name": "Authority",
        "label": "Authority",
        "path": "/authority",
        "dir": "",
        "modules": 0
      },
      {
        "key": "web-carpool::CarLoad",
        "name": "CarLoad",
        "label": "CarLoad",
        "path": "/car-load",
        "dir": "",
        "modules": 0
      },
      {
        "key": "web-carpool::src/views/common",
        "name": "src/views/common",
        "label": "common",
        "path": "/common",
        "dir": "src/views/common",
        "modules": 0
      },
      {
        "key": "web-carpool::Delivery",
        "name": "Delivery",
        "label": "Delivery",
        "path": "/delivery",
        "dir": "",
        "modules": 0
      },
      {
        "key": "web-carpool::Document",
        "name": "Document",
        "label": "Document",
        "path": "/document",
        "dir": "",
        "modules": 0
      },
      {
        "key": "web-carpool::Enterprise",
        "name": "Enterprise",
        "label": "Enterprise",
        "path": "/enterprise",
        "dir": "",
        "modules": 0
      },
      {
        "key": "web-carpool::Entrust",
        "name": "Entrust",
        "label": "Entrust",
        "path": "/entrust",
        "dir": "",
        "modules": 0
      },
      {
        "key": "web-carpool::index.vue",
        "name": "index.vue",
        "label": "index.vue",
        "path": "/authority",
        "dir": "",
        "modules": 0
      },
      {
        "key": "web-carpool::Instructions",
        "name": "Instructions",
        "label": "Instructions",
        "path": "/instructions",
        "dir": "",
        "modules": 0
      },
      {
        "key": "web-carpool::page",
        "name": "page",
        "label": "page",
        "path": "/delivery",
        "dir": "",
        "modules": 0
      },
      {
        "key": "web-carpool::page.vue",
        "name": "page.vue",
        "label": "page.vue",
        "path": "/car-load",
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
export const WEBCARPOOL_BY_PATTERN = WEBCARPOOL_DOMAINS.reduce((acc, d) => {
  const key = d.patternLabel || '通用页面'
  if (!acc[key]) acc[key] = []
  acc[key].push(d)
  return acc
}, {})

/** 查单个业务域（按 key） */
export function WEBCARPOOL_findDomain(key) {
  return WEBCARPOOL_DOMAINS.find((d) => d.key === key) || null
}

export default {
  project: WEBCARPOOL_PROJECT,
  domains: WEBCARPOOL_DOMAINS,
  byPattern: WEBCARPOOL_BY_PATTERN,
}
