/**
 * data/legacy/webpool.js · webpool 存量功能内容层
 * ===============================================================
 * 脱敏重实现自存量项目 webpool（Vue）。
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
export const WEBPOOL_PROJECT = {
  name: "webpool",
  slug: "webpool",
  stack: ["Vue"],
  source: "front-end",
  sourceLabel: "前端项目库",
  description: "vue-cli-pc",
  domainCount: 5,
  moduleCount: 4,
}

/** 业务域清单：每个域是一张能筛选、能增删改的表 */
export const WEBPOOL_DOMAINS = [
  {
    "key": "webpool::src/views/motorcade",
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
        "__id": "webpool::src/views/motorcade#0",
        "车牌号": "车牌号-80",
        "手机号": "手机号-21",
        "车辆状态": "正常",
        "车型": "车型-34",
        "品牌": "品牌-22",
        "车自重(kg)": "车自重(kg)-75",
        "车架重(kg)": "车架重(kg)-29",
        "行驶证号": "行驶证号-11",
        "发动机号": "发动机号-95",
        "核放单编号": "核放-8786",
        "预录入编号": "预录-2071",
        "单证状态": "已离线",
        "变更次数": "变更次数-22",
        "关区": "关区-68",
        "申报类型": "申报类型-19",
        "核放单类型": "核放单类型-96",
        "进出标志": "进出标志-88",
        "绑定类型": "绑定类型-42",
        "关联单证类型": "关联单证类型-28",
        "区内企业编码": "区内-8775",
        "区内企业名称": "区内企业名称-88",
        "区内企业社会信用代码": "区内企业社会信用代码-56",
        "承运车车牌号": "承运车车牌号-83",
        "IC卡号(电子车牌）": "IC卡号(电子车牌）-15",
        "集装箱号": "集装箱号-56",
        "车自重": "车自重-72",
        "车架号": "车架号-52"
      },
      {
        "__id": "webpool::src/views/motorcade#1",
        "车牌号": "车牌号-97",
        "手机号": "手机号-36",
        "车辆状态": "待处理",
        "车型": "车型-35",
        "品牌": "品牌-57",
        "车自重(kg)": "车自重(kg)-90",
        "车架重(kg)": "车架重(kg)-36",
        "行驶证号": "行驶证号-18",
        "发动机号": "发动机号-54",
        "核放单编号": "核放-5850",
        "预录入编号": "预录-6722",
        "单证状态": "异常",
        "变更次数": "变更次数-21",
        "关区": "关区-81",
        "申报类型": "申报类型-84",
        "核放单类型": "核放单类型-63",
        "进出标志": "进出标志-15",
        "绑定类型": "绑定类型-47",
        "关联单证类型": "关联单证类型-89",
        "区内企业编码": "区内-2493",
        "区内企业名称": "区内企业名称-77",
        "区内企业社会信用代码": "区内企业社会信用代码-45",
        "承运车车牌号": "承运车车牌号-30",
        "IC卡号(电子车牌）": "IC卡号(电子车牌）-76",
        "集装箱号": "集装箱号-59",
        "车自重": "车自重-95",
        "车架号": "车架号-67"
      },
      {
        "__id": "webpool::src/views/motorcade#2",
        "车牌号": "车牌号-18",
        "手机号": "手机号-61",
        "车辆状态": "已离线",
        "车型": "车型-64",
        "品牌": "品牌-60",
        "车自重(kg)": "车自重(kg)-87",
        "车架重(kg)": "车架重(kg)-17",
        "行驶证号": "行驶证号-99",
        "发动机号": "发动机号-15",
        "核放单编号": "核放-2937",
        "预录入编号": "预录-6413",
        "单证状态": "正常",
        "变更次数": "变更次数-60",
        "关区": "关区-38",
        "申报类型": "申报类型-77",
        "核放单类型": "核放单类型-84",
        "进出标志": "进出标志-16",
        "绑定类型": "绑定类型-60",
        "关联单证类型": "关联单证类型-74",
        "区内企业编码": "区内-6727",
        "区内企业名称": "区内企业名称-50",
        "区内企业社会信用代码": "区内企业社会信用代码-78",
        "承运车车牌号": "承运车车牌号-29",
        "IC卡号(电子车牌）": "IC卡号(电子车牌）-21",
        "集装箱号": "集装箱号-38",
        "车自重": "车自重-66",
        "车架号": "车架号-28"
      },
      {
        "__id": "webpool::src/views/motorcade#3",
        "车牌号": "车牌号-25",
        "手机号": "手机号-50",
        "车辆状态": "异常",
        "车型": "车型-69",
        "品牌": "品牌-27",
        "车自重(kg)": "车自重(kg)-68",
        "车架重(kg)": "车架重(kg)-80",
        "行驶证号": "行驶证号-16",
        "发动机号": "发动机号-62",
        "核放单编号": "核放-2287",
        "预录入编号": "预录-5712",
        "单证状态": "待处理",
        "变更次数": "变更次数-13",
        "关区": "关区-79",
        "申报类型": "申报类型-36",
        "核放单类型": "核放单类型-65",
        "进出标志": "进出标志-49",
        "绑定类型": "绑定类型-19",
        "关联单证类型": "关联单证类型-69",
        "区内企业编码": "区内-2944",
        "区内企业名称": "区内企业名称-79",
        "区内企业社会信用代码": "区内企业社会信用代码-23",
        "承运车车牌号": "承运车车牌号-50",
        "IC卡号(电子车牌）": "IC卡号(电子车牌）-40",
        "集装箱号": "集装箱号-93",
        "车自重": "车自重-59",
        "车架号": "车架号-77"
      },
      {
        "__id": "webpool::src/views/motorcade#4",
        "车牌号": "车牌号-36",
        "手机号": "手机号-67",
        "车辆状态": "正常",
        "车型": "车型-46",
        "品牌": "品牌-10",
        "车自重(kg)": "车自重(kg)-39",
        "车架重(kg)": "车架重(kg)-49",
        "行驶证号": "行驶证号-63",
        "发动机号": "发动机号-55",
        "核放单编号": "核放-6487",
        "预录入编号": "预录-7354",
        "单证状态": "已离线",
        "变更次数": "变更次数-82",
        "关区": "关区-50",
        "申报类型": "申报类型-31",
        "核放单类型": "核放单类型-12",
        "进出标志": "进出标志-16",
        "绑定类型": "绑定类型-40",
        "关联单证类型": "关联单证类型-44",
        "区内企业编码": "区内-8157",
        "区内企业名称": "区内企业名称-30",
        "区内企业社会信用代码": "区内企业社会信用代码-20",
        "承运车车牌号": "承运车车牌号-89",
        "IC卡号(电子车牌）": "IC卡号(电子车牌）-89",
        "集装箱号": "集装箱号-84",
        "车自重": "车自重-30",
        "车架号": "车架号-12"
      },
      {
        "__id": "webpool::src/views/motorcade#5",
        "车牌号": "车牌号-35",
        "手机号": "手机号-50",
        "车辆状态": "待处理",
        "车型": "车型-87",
        "品牌": "品牌-97",
        "车自重(kg)": "车自重(kg)-92",
        "车架重(kg)": "车架重(kg)-12",
        "行驶证号": "行驶证号-52",
        "发动机号": "发动机号-64",
        "核放单编号": "核放-3401",
        "预录入编号": "预录-2512",
        "单证状态": "异常",
        "变更次数": "变更次数-27",
        "关区": "关区-53",
        "申报类型": "申报类型-60",
        "核放单类型": "核放单类型-71",
        "进出标志": "进出标志-39",
        "绑定类型": "绑定类型-29",
        "关联单证类型": "关联单证类型-55",
        "区内企业编码": "区内-3712",
        "区内企业名称": "区内企业名称-43",
        "区内企业社会信用代码": "区内企业社会信用代码-35",
        "承运车车牌号": "承运车车牌号-48",
        "IC卡号(电子车牌）": "IC卡号(电子车牌）-98",
        "集装箱号": "集装箱号-25",
        "车自重": "车自重-25",
        "车架号": "车架号-17"
      },
      {
        "__id": "webpool::src/views/motorcade#6",
        "车牌号": "车牌号-32",
        "手机号": "手机号-79",
        "车辆状态": "已离线",
        "车型": "车型-54",
        "品牌": "品牌-84",
        "车自重(kg)": "车自重(kg)-75",
        "车架重(kg)": "车架重(kg)-35",
        "行驶证号": "行驶证号-75",
        "发动机号": "发动机号-53",
        "核放单编号": "核放-2709",
        "预录入编号": "预录-8189",
        "单证状态": "正常",
        "变更次数": "变更次数-38",
        "关区": "关区-20",
        "申报类型": "申报类型-25",
        "核放单类型": "核放单类型-98",
        "进出标志": "进出标志-52",
        "绑定类型": "绑定类型-50",
        "关联单证类型": "关联单证类型-80",
        "区内企业编码": "区内-8573",
        "区内企业名称": "区内企业名称-56",
        "区内企业社会信用代码": "区内企业社会信用代码-30",
        "承运车车牌号": "承运车车牌号-93",
        "IC卡号(电子车牌）": "IC卡号(电子车牌）-29",
        "集装箱号": "集装箱号-82",
        "车自重": "车自重-38",
        "车架号": "车架号-48"
      },
      {
        "__id": "webpool::src/views/motorcade#7",
        "车牌号": "车牌号-31",
        "手机号": "手机号-96",
        "车辆状态": "异常",
        "车型": "车型-75",
        "品牌": "品牌-69",
        "车自重(kg)": "车自重(kg)-82",
        "车架重(kg)": "车架重(kg)-76",
        "行驶证号": "行驶证号-68",
        "发动机号": "发动机号-18",
        "核放单编号": "核放-4613",
        "预录入编号": "预录-9684",
        "单证状态": "待处理",
        "变更次数": "变更次数-63",
        "关区": "关区-21",
        "申报类型": "申报类型-24",
        "核放单类型": "核放单类型-93",
        "进出标志": "进出标志-51",
        "绑定类型": "绑定类型-43",
        "关联单证类型": "关联单证类型-73",
        "区内企业编码": "区内-2753",
        "区内企业名称": "区内企业名称-65",
        "区内企业社会信用代码": "区内企业社会信用代码-65",
        "承运车车牌号": "承运车车牌号-14",
        "IC卡号(电子车牌）": "IC卡号(电子车牌）-40",
        "集装箱号": "集装箱号-19",
        "车自重": "车自重-67",
        "车架号": "车架号-41"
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
    "key": "webpool::src/views/supplier",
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
        "__id": "webpool::src/views/supplier#0",
        "操作": "操作-12",
        "bondInvtNo": "核注-5987",
        "dclPlcCuscd": "关区-57",
        "bondInvtTypecd": "清单类型-66",
        "impexpPortcd": "进出境关别-16",
        "impexpMarkcd": "进出口标记-30",
        "grossWt": "毛重-50",
        "netWt": "净重-65",
        "rmk": "待处理",
        "sasStockNo": "出入-4148",
        "customName": "示例用户 C",
        "stockTypecd": "出入库单类型-94",
        "packageQty": "798",
        "wrapName": "示例用户 A",
        "单证编号": "单证-8428",
        "运输公司": "运输公司-62",
        "供应商": "供应商-76",
        "单证类型": "单证类型-87",
        "单证状态": "已离线",
        "masterCuscd": "关区-65",
        "进出区标志": "进出区标志-74",
        "__index": "#-65",
        "核放单预录入编号": "核放-4668",
        "类型": "类型-47",
        "关区": "关区-54",
        "备注": "备注-74",
        "操作状态": "待处理",
        "操作人": "操作人-24",
        "操作时间": "10月23日"
      },
      {
        "__id": "webpool::src/views/supplier#1",
        "操作": "操作-65",
        "bondInvtNo": "核注-5332",
        "dclPlcCuscd": "关区-94",
        "bondInvtTypecd": "清单类型-61",
        "impexpPortcd": "进出境关别-49",
        "impexpMarkcd": "进出口标记-15",
        "grossWt": "毛重-39",
        "netWt": "净重-72",
        "rmk": "已离线",
        "sasStockNo": "出入-6922",
        "customName": "示例用户 A",
        "stockTypecd": "出入库单类型-31",
        "packageQty": "709",
        "wrapName": "示例用户 C",
        "单证编号": "单证-1904",
        "运输公司": "运输公司-43",
        "供应商": "供应商-29",
        "单证类型": "单证类型-92",
        "单证状态": "异常",
        "masterCuscd": "关区-72",
        "进出区标志": "进出区标志-53",
        "__index": "#-44",
        "核放单预录入编号": "核放-6679",
        "类型": "类型-26",
        "关区": "关区-73",
        "备注": "备注-59",
        "操作状态": "正常",
        "操作人": "操作人-51",
        "操作时间": "3月18日"
      },
      {
        "__id": "webpool::src/views/supplier#2",
        "操作": "操作-12",
        "bondInvtNo": "核注-7166",
        "dclPlcCuscd": "关区-13",
        "bondInvtTypecd": "清单类型-96",
        "impexpPortcd": "进出境关别-58",
        "impexpMarkcd": "进出口标记-24",
        "grossWt": "毛重-16",
        "netWt": "净重-13",
        "rmk": "异常",
        "sasStockNo": "出入-3614",
        "customName": "示例用户 B",
        "stockTypecd": "出入库单类型-86",
        "packageQty": "892",
        "wrapName": "示例用户 B",
        "单证编号": "单证-2824",
        "运输公司": "运输公司-70",
        "供应商": "供应商-36",
        "单证类型": "单证类型-21",
        "单证状态": "正常",
        "masterCuscd": "关区-49",
        "进出区标志": "进出区标志-14",
        "__index": "#-51",
        "核放单预录入编号": "核放-7565",
        "类型": "类型-91",
        "关区": "关区-86",
        "备注": "备注-90",
        "操作状态": "异常",
        "操作人": "操作人-26",
        "操作时间": "12月1日"
      },
      {
        "__id": "webpool::src/views/supplier#3",
        "操作": "操作-25",
        "bondInvtNo": "核注-4999",
        "dclPlcCuscd": "关区-44",
        "bondInvtTypecd": "清单类型-91",
        "impexpPortcd": "进出境关别-53",
        "impexpMarkcd": "进出口标记-61",
        "grossWt": "毛重-67",
        "netWt": "净重-46",
        "rmk": "正常",
        "sasStockNo": "出入-5895",
        "customName": "示例用户 A",
        "stockTypecd": "出入库单类型-93",
        "packageQty": "635",
        "wrapName": "示例用户 B",
        "单证编号": "单证-8393",
        "运输公司": "运输公司-47",
        "供应商": "供应商-13",
        "单证类型": "单证类型-72",
        "单证状态": "待处理",
        "masterCuscd": "关区-78",
        "进出区标志": "进出区标志-47",
        "__index": "#-14",
        "核放单预录入编号": "核放-9710",
        "类型": "类型-70",
        "关区": "关区-67",
        "备注": "备注-99",
        "操作状态": "已离线",
        "操作人": "操作人-29",
        "操作时间": "5月20日"
      },
      {
        "__id": "webpool::src/views/supplier#4",
        "操作": "操作-74",
        "bondInvtNo": "核注-7572",
        "dclPlcCuscd": "关区-17",
        "bondInvtTypecd": "清单类型-18",
        "impexpPortcd": "进出境关别-84",
        "impexpMarkcd": "进出口标记-34",
        "grossWt": "毛重-72",
        "netWt": "净重-25",
        "rmk": "待处理",
        "sasStockNo": "出入-8980",
        "customName": "示例用户 B",
        "stockTypecd": "出入库单类型-64",
        "packageQty": "734",
        "wrapName": "示例用户 C",
        "单证编号": "单证-3273",
        "运输公司": "运输公司-22",
        "供应商": "供应商-74",
        "单证类型": "单证类型-43",
        "单证状态": "已离线",
        "masterCuscd": "关区-43",
        "进出区标志": "进出区标志-44",
        "__index": "#-41",
        "核放单预录入编号": "核放-3313",
        "类型": "类型-11",
        "关区": "关区-22",
        "备注": "备注-88",
        "操作状态": "待处理",
        "操作人": "操作人-30",
        "操作时间": "10月23日"
      },
      {
        "__id": "webpool::src/views/supplier#5",
        "操作": "操作-41",
        "bondInvtNo": "核注-2063",
        "dclPlcCuscd": "关区-88",
        "bondInvtTypecd": "清单类型-77",
        "impexpPortcd": "进出境关别-67",
        "impexpMarkcd": "进出口标记-47",
        "grossWt": "毛重-39",
        "netWt": "净重-12",
        "rmk": "已离线",
        "sasStockNo": "出入-4089",
        "customName": "示例用户 C",
        "stockTypecd": "出入库单类型-45",
        "packageQty": "409",
        "wrapName": "示例用户 B",
        "单证编号": "单证-7951",
        "运输公司": "运输公司-67",
        "供应商": "供应商-75",
        "单证类型": "单证类型-80",
        "单证状态": "异常",
        "masterCuscd": "关区-68",
        "进出区标志": "进出区标志-55",
        "__index": "#-64",
        "核放单预录入编号": "核放-5622",
        "类型": "类型-98",
        "关区": "关区-99",
        "备注": "备注-29",
        "操作状态": "正常",
        "操作人": "操作人-37",
        "操作时间": "11月2日"
      },
      {
        "__id": "webpool::src/views/supplier#6",
        "操作": "操作-84",
        "bondInvtNo": "核注-1058",
        "dclPlcCuscd": "关区-53",
        "bondInvtTypecd": "清单类型-12",
        "impexpPortcd": "进出境关别-10",
        "impexpMarkcd": "进出口标记-50",
        "grossWt": "毛重-98",
        "netWt": "净重-33",
        "rmk": "异常",
        "sasStockNo": "出入-9460",
        "customName": "示例用户 A",
        "stockTypecd": "出入库单类型-58",
        "packageQty": "312",
        "wrapName": "示例用户 A",
        "单证编号": "单证-2440",
        "运输公司": "运输公司-24",
        "供应商": "供应商-46",
        "单证类型": "单证类型-95",
        "单证状态": "正常",
        "masterCuscd": "关区-49",
        "进出区标志": "进出区标志-96",
        "__index": "#-85",
        "核放单预录入编号": "核放-2535",
        "类型": "类型-35",
        "关区": "关区-72",
        "备注": "备注-52",
        "操作状态": "异常",
        "操作人": "操作人-94",
        "操作时间": "4月1日"
      },
      {
        "__id": "webpool::src/views/supplier#7",
        "操作": "操作-99",
        "bondInvtNo": "核注-6858",
        "dclPlcCuscd": "关区-64",
        "bondInvtTypecd": "清单类型-89",
        "impexpPortcd": "进出境关别-95",
        "impexpMarkcd": "进出口标记-21",
        "grossWt": "毛重-55",
        "netWt": "净重-48",
        "rmk": "正常",
        "sasStockNo": "出入-1361",
        "customName": "示例用户 A",
        "stockTypecd": "出入库单类型-85",
        "packageQty": "75",
        "wrapName": "示例用户 C",
        "单证编号": "单证-1163",
        "运输公司": "运输公司-49",
        "供应商": "供应商-27",
        "单证类型": "单证类型-84",
        "单证状态": "待处理",
        "masterCuscd": "关区-40",
        "进出区标志": "进出区标志-73",
        "__index": "#-92",
        "核放单预录入编号": "核放-8908",
        "类型": "类型-90",
        "关区": "关区-79",
        "备注": "备注-75",
        "操作状态": "已离线",
        "操作人": "操作人-57",
        "操作时间": "1月16日"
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
    "key": "webpool::src/views/administrator",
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
        "__id": "webpool::src/views/administrator#0",
        "nickName": "示例用户 B",
        "mobile": "用户手机号-60",
        "email": "邮箱-10",
        "createTime": "5月20日",
        "status": "已离线",
        "remark": "备注-98"
      },
      {
        "__id": "webpool::src/views/administrator#1",
        "nickName": "示例用户 C",
        "mobile": "用户手机号-21",
        "email": "邮箱-51",
        "createTime": "12月5日",
        "status": "异常",
        "remark": "备注-59"
      },
      {
        "__id": "webpool::src/views/administrator#2",
        "nickName": "示例用户 A",
        "mobile": "用户手机号-14",
        "email": "邮箱-82",
        "createTime": "7月6日",
        "status": "正常",
        "remark": "备注-76"
      },
      {
        "__id": "webpool::src/views/administrator#3",
        "nickName": "示例用户 B",
        "mobile": "用户手机号-39",
        "email": "邮箱-67",
        "createTime": "6月7日",
        "status": "待处理",
        "remark": "备注-59"
      },
      {
        "__id": "webpool::src/views/administrator#4",
        "nickName": "示例用户 B",
        "mobile": "用户手机号-78",
        "email": "邮箱-52",
        "createTime": "5月28日",
        "status": "已离线",
        "remark": "备注-38"
      },
      {
        "__id": "webpool::src/views/administrator#5",
        "nickName": "示例用户 A",
        "mobile": "用户手机号-81",
        "email": "邮箱-11",
        "createTime": "4月13日",
        "status": "异常",
        "remark": "备注-95"
      },
      {
        "__id": "webpool::src/views/administrator#6",
        "nickName": "示例用户 B",
        "mobile": "用户手机号-76",
        "email": "邮箱-18",
        "createTime": "3月6日",
        "status": "正常",
        "remark": "备注-14"
      },
      {
        "__id": "webpool::src/views/administrator#7",
        "nickName": "示例用户 A",
        "mobile": "用户手机号-75",
        "email": "邮箱-83",
        "createTime": "2月3日",
        "status": "待处理",
        "remark": "备注-63"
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
    "key": "webpool::src/views/user",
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
        "lines": 348,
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
              "lines": 348
            },
            {
              "file": "src/views/user/register.vue",
              "lines": 303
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
        "lines": 348
      },
      {
        "file": "src/views/user/register.vue",
        "lines": 303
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
    "key": "webpool::物流追踪",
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
        "key": "webpool::login.vue",
        "name": "login.vue",
        "label": "login.vue",
        "path": "/login",
        "dir": "",
        "modules": 0
      },
      {
        "key": "webpool::伙伴管理",
        "name": "伙伴管理",
        "label": "伙伴管理",
        "path": "/partner-manage",
        "dir": "",
        "modules": 0
      },
      {
        "key": "webpool::历史接单",
        "name": "历史接单",
        "label": "历史接单",
        "path": "/document/history",
        "dir": "",
        "modules": 0
      },
      {
        "key": "webpool::历史派单记录",
        "name": "历史派单记录",
        "label": "历史派单记录",
        "path": "/entrust/entrust-list",
        "dir": "",
        "modules": 0
      },
      {
        "key": "webpool::企业管理",
        "name": "企业管理",
        "label": "企业管理",
        "path": "/system-admin/enterprise-list",
        "dir": "",
        "modules": 0
      },
      {
        "key": "webpool::企业信息管理",
        "name": "企业信息管理",
        "label": "企业信息管理",
        "path": "/enterprise/list",
        "dir": "",
        "modules": 0
      },
      {
        "key": "webpool::企业组织管理",
        "name": "企业组织管理",
        "label": "企业组织管理",
        "path": "/enterprise/organization",
        "dir": "",
        "modules": 0
      },
      {
        "key": "webpool::钱包",
        "name": "钱包",
        "label": "钱包",
        "path": "/wallet",
        "dir": "",
        "modules": 0
      },
      {
        "key": "webpool::首页",
        "name": "首页",
        "label": "首页",
        "path": "/",
        "dir": "",
        "modules": 0
      },
      {
        "key": "webpool::数据中心",
        "name": "数据中心",
        "label": "数据中心",
        "path": "/records-center",
        "dir": "",
        "modules": 0
      },
      {
        "key": "webpool::我的车辆",
        "name": "我的车辆",
        "label": "我的车辆",
        "path": "/car-manage",
        "dir": "",
        "modules": 0
      },
      {
        "key": "webpool::我的核放单",
        "name": "我的核放单",
        "label": "我的核放单",
        "path": "/nucleus",
        "dir": "",
        "modules": 0
      },
      {
        "key": "webpool::我的装车单",
        "name": "我的装车单",
        "label": "我的装车单",
        "path": "/delivery/load-list",
        "dir": "",
        "modules": 0
      },
      {
        "key": "webpool::我要接单",
        "name": "我要接单",
        "label": "我要接单",
        "path": "/document/untreated",
        "dir": "",
        "modules": 0
      },
      {
        "key": "webpool::我要派单",
        "name": "我要派单",
        "label": "我要派单",
        "path": "/entrust/documents-entrust",
        "dir": "",
        "modules": 0
      },
      {
        "key": "webpool::我要送货",
        "name": "我要送货",
        "label": "我要送货",
        "path": "/delivery/list",
        "dir": "",
        "modules": 0
      },
      {
        "key": "webpool::我要装车",
        "name": "我要装车",
        "label": "我要装车",
        "path": "/loading-in",
        "dir": "",
        "modules": 0
      },
      {
        "key": "webpool::物流追踪",
        "name": "物流追踪",
        "label": "物流追踪",
        "path": "/logistics-track",
        "dir": "",
        "modules": 0
      },
      {
        "key": "webpool::用户管理",
        "name": "用户管理",
        "label": "用户管理",
        "path": "/user-list",
        "dir": "",
        "modules": 0
      },
      {
        "key": "webpool::Register",
        "name": "注册与找回密码",
        "label": "注册与找回密码",
        "path": "/register",
        "dir": "",
        "modules": 0
      },
      {
        "key": "webpool::Authority",
        "name": "Authority",
        "label": "Authority",
        "path": "/authority",
        "dir": "",
        "modules": 0
      },
      {
        "key": "webpool::CarLoad",
        "name": "CarLoad",
        "label": "CarLoad",
        "path": "/car-load",
        "dir": "",
        "modules": 0
      },
      {
        "key": "webpool::src/views/common",
        "name": "src/views/common",
        "label": "common",
        "path": "/common",
        "dir": "src/views/common",
        "modules": 0
      },
      {
        "key": "webpool::Delivery",
        "name": "Delivery",
        "label": "Delivery",
        "path": "/delivery",
        "dir": "",
        "modules": 0
      },
      {
        "key": "webpool::Document",
        "name": "Document",
        "label": "Document",
        "path": "/document",
        "dir": "",
        "modules": 0
      },
      {
        "key": "webpool::Enterprise",
        "name": "Enterprise",
        "label": "Enterprise",
        "path": "/enterprise",
        "dir": "",
        "modules": 0
      },
      {
        "key": "webpool::Entrust",
        "name": "Entrust",
        "label": "Entrust",
        "path": "/entrust",
        "dir": "",
        "modules": 0
      },
      {
        "key": "webpool::index.vue",
        "name": "index.vue",
        "label": "index.vue",
        "path": "/authority",
        "dir": "",
        "modules": 0
      },
      {
        "key": "webpool::Instructions",
        "name": "Instructions",
        "label": "Instructions",
        "path": "/instructions",
        "dir": "",
        "modules": 0
      },
      {
        "key": "webpool::page",
        "name": "page",
        "label": "page",
        "path": "/delivery",
        "dir": "",
        "modules": 0
      },
      {
        "key": "webpool::page.vue",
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
export const WEBPOOL_BY_PATTERN = WEBPOOL_DOMAINS.reduce((acc, d) => {
  const key = d.patternLabel || '通用页面'
  if (!acc[key]) acc[key] = []
  acc[key].push(d)
  return acc
}, {})

/** 查单个业务域（按 key） */
export function WEBPOOL_findDomain(key) {
  return WEBPOOL_DOMAINS.find((d) => d.key === key) || null
}

export default {
  project: WEBPOOL_PROJECT,
  domains: WEBPOOL_DOMAINS,
  byPattern: WEBPOOL_BY_PATTERN,
}
