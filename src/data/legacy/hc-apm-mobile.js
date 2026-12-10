/**
 * data/legacy/hc-apm-mobile.js · hc-apm-mobile 存量功能内容层
 * ===============================================================
 * 脱敏重实现自存量项目 hc-apm-mobile（React / Ant Design / Webpack / TypeScript / ECharts / PDF/Excel / 二维码 / 表单引擎）。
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
export const HCAPMMOBILE_PROJECT = {
  name: "hc-apm-mobile",
  slug: "hc-apm-mobile",
  stack: ["React","Ant Design","Webpack","TypeScript","ECharts","PDF/Excel","二维码","表单引擎"],
  source: "front-end",
  sourceLabel: "前端项目库",
  description: "build sample weixin application",
  domainCount: 24,
  moduleCount: 144,
}

/** 业务域清单：每个域是一张能筛选、能增删改的表 */
export const HCAPMMOBILE_DOMAINS = [
  {
    "key": "hc-apm-mobile::src/containers/pmorder",
    "label": "订单",
    "name": "订单",
    "page": {
      "path": "/pmorder",
      "rawPath": "/pmorder",
      "name": "pmorder",
      "kind": "order",
      "dir": "src/containers/pmorder",
      "from": "dir",
      "content": {
        "labels": [],
        "stateKeys": [],
        "actions": [],
        "enums": [],
        "actionFns": [],
        "components": [
          {
            "name": "PmOrderDetail",
            "from": "./PmOrderDetail"
          },
          {
            "name": "ConsolePmOrderList",
            "from": "./ConsolePmOrderList"
          },
          {
            "name": "UnacceptPmOrderList",
            "from": "./UnacceptPmOrderList"
          },
          {
            "name": "Steps",
            "from": "./StepList"
          },
          {
            "name": "AssignApproverDialog",
            "from": "./AssignApproverDialog"
          },
          {
            "name": "CreatePmOrder",
            "from": "./CreatePmOrder"
          },
          {
            "name": "PartDetail",
            "from": "./PartDetail"
          },
          {
            "name": "ExternalPmDetail",
            "from": "./ExternalPmDetail"
          },
          {
            "name": "ServiceRequest",
            "from": "./ServiceRequest"
          },
          {
            "name": "ServiceRequestList",
            "from": "./ServiceRequestList"
          },
          {
            "name": "DeptList",
            "from": "./DeptList"
          },
          {
            "name": "RepairList",
            "from": "./RepairList"
          },
          {
            "name": "WorkorderList",
            "from": "./WorkorderList"
          },
          {
            "name": "SrMsg",
            "from": "./SrMsg"
          },
          {
            "name": "ConsoleSRList",
            "from": "./ConsoleSRList"
          },
          {
            "name": "ConsoleWOList",
            "from": "./ConsoleWOList"
          },
          {
            "name": "UnAcceptList",
            "from": "./UnAcceptList"
          },
          {
            "name": "PartsDeptAudit",
            "from": "./PartsDeptAudit"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "pmorder",
        "label": "订单管理",
        "dir": "src/containers/pmorder",
        "type": "功能目录",
        "file": "src/containers/pmorder/index.js",
        "lines": 20,
        "fileCount": 7,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.65,
        "columnCount": 17,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "showBoTypeModal",
            "setBoType",
            "STEPS",
            "CreatePmOrder",
            "PmOrderDetail",
            "ConsolePmOrderList",
            "UnacceptPmOrderList",
            "Steps",
            "AssignApproverDialog",
            "PartDetail",
            "ExternalPmDetail"
          ],
          "imports": [
            "react",
            "antd",
            "@constants",
            "react-redux",
            "url-pattern",
            "react-router",
            "react-weui",
            "@components",
            "noru-utils",
            "lodash",
            "@components/RepairContact",
            "antd-mobile",
            "dayjs",
            "moment"
          ],
          "elements": [
            "Radio",
            "SelectBoTypes"
          ],
          "props": [
            "location",
            "myself",
            "params",
            "getCfgBySiteUid",
            "state"
          ],
          "state": [
            "selectedItem",
            "boTypes"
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
              "file": "src/containers/pmorder/PmOrderDetail.js",
              "lines": 2195
            },
            {
              "file": "src/containers/pmorder/ConsolePmOrderList.js",
              "lines": 787
            },
            {
              "file": "src/containers/pmorder/ExternalPmDetail.js",
              "lines": 348
            },
            {
              "file": "src/containers/pmorder/UnAcceptPmOrderList.js",
              "lines": 320
            },
            {
              "file": "src/containers/pmorder/CreatePmOrder.js",
              "lines": 221
            },
            {
              "file": "src/containers/pmorder/CancelPmOrders.js",
              "lines": 140
            },
            {
              "file": "src/containers/pmorder/PartDetail.js",
              "lines": 137
            },
            {
              "file": "src/containers/pmorder/PmOrderBoType.js",
              "lines": 87
            },
            {
              "file": "src/containers/pmorder/AssignApproverDialog.js",
              "lines": 55
            },
            {
              "file": "src/containers/pmorder/StepList.js",
              "lines": 47
            },
            {
              "file": "src/containers/pmorder/index.js",
              "lines": 20
            },
            {
              "file": "src/containers/pmorder/PmOrderDetail.scss",
              "lines": 13
            }
          ]
        }
      },
      {
        "name": "workorder",
        "label": "订单管理",
        "dir": "src/containers/workorder",
        "type": "功能目录",
        "file": "src/containers/workorder/wosteps/index.js",
        "lines": 56,
        "fileCount": 7,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 7,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "RepairWo",
            "default",
            "AcceptWo",
            "AckWo",
            "AssignWo",
            "CloseWo",
            "TakeWo",
            "RatingWo",
            "ReAssignWo",
            "ReCreateWo",
            "SrInfo",
            "ViewWo",
            "FaultDesc",
            "WoCost",
            "WoDetail",
            "StepList",
            "ScanReportList",
            "CreateWo",
            "NewCreate",
            "SendToRepairWo",
            "WaitingReceiveWo",
            "CancelWo",
            "ViewCancelWo",
            "ApprovalWo"
          ],
          "imports": [
            "react",
            "dva",
            "react-weui",
            "react-router",
            "antd",
            "url-pattern",
            "moment",
            "lodash",
            "@components/QrCode",
            "react-redux",
            "fs",
            "@components/RepairContact",
            "noru-utils",
            "@components",
            "@components/ImageUploader",
            "@constants/util",
            "@containers/device"
          ],
          "elements": [],
          "props": [
            "assetId",
            "assetGroup",
            "coworkerEntryType",
            "externalTempUser",
            "externalQuotation",
            "step",
            "repairResult",
            "workOrderType",
            "caseType",
            "patProblems",
            "patActions",
            "patTests",
            "diagnosticProcess",
            "comment",
            "manHours",
            "otherExpense",
            "externalExpense",
            "currentLoginPersonId",
            "woImages",
            "materials",
            "mvsType",
            "intExtType",
            "subStatus",
            "statusStartTime"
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
              "file": "src/containers/workorder/wosteps/RepairWo.js",
              "lines": 1633
            },
            {
              "file": "src/containers/workorder/QWEN.md",
              "lines": 729
            },
            {
              "file": "src/containers/workorder/wosteps/WoCost.js",
              "lines": 654
            },
            {
              "file": "src/containers/workorder/wosteps/ExternalWoDetail.js",
              "lines": 578
            },
            {
              "file": "src/containers/workorder/wosteps/CreateWo.js",
              "lines": 520
            },
            {
              "file": "src/containers/workorder/wosteps/WoDetail.js",
              "lines": 425
            },
            {
              "file": "src/containers/workorder/no-asset/NoAssetWoAction.js",
              "lines": 411
            },
            {
              "file": "src/containers/workorder/wosteps/AckWo.js",
              "lines": 351
            },
            {
              "file": "src/containers/workorder/wosteps/AcceptWo.js",
              "lines": 265
            },
            {
              "file": "src/containers/workorder/ConsoleWOList.js",
              "lines": 258
            },
            {
              "file": "src/containers/workorder/wosteps/NewCreate.js",
              "lines": 240
            },
            {
              "file": "src/containers/workorder/wosteps/ViewWo.js",
              "lines": 234
            },
            {
              "file": "src/containers/workorder/wosteps/CloseWo.js",
              "lines": 226
            },
            {
              "file": "src/containers/workorder/wosteps/ApprovalWo.js",
              "lines": 214
            },
            {
              "file": "src/containers/workorder/no-asset/NoAssetWoEdit.js",
              "lines": 195
            },
            {
              "file": "src/containers/workorder/wosteps/CancelWo.js",
              "lines": 189
            },
            {
              "file": "src/containers/workorder/wosteps/RatingWo.js",
              "lines": 161
            },
            {
              "file": "src/containers/workorder/CoreGroupReviewProgress.js",
              "lines": 136
            },
            {
              "file": "src/containers/workorder/wosteps/TakeWo.js",
              "lines": 130
            },
            {
              "file": "src/containers/workorder/RepairList.js",
              "lines": 129
            },
            {
              "file": "src/containers/workorder/ToolKit.js",
              "lines": 123
            },
            {
              "file": "src/containers/workorder/wosteps/AssignWo.js",
              "lines": 116
            },
            {
              "file": "src/containers/workorder/WorkorderList.js",
              "lines": 111
            },
            {
              "file": "src/containers/workorder/ConsoleSRList.js",
              "lines": 107
            },
            {
              "file": "src/containers/workorder/SrMsg.js",
              "lines": 105
            },
            {
              "file": "src/containers/workorder/wosteps/ViewParts.js",
              "lines": 105
            },
            {
              "file": "src/containers/workorder/PartsDeptAudit.js",
              "lines": 100
            },
            {
              "file": "src/containers/workorder/UnAcceptList.js",
              "lines": 99
            },
            {
              "file": "src/containers/workorder/wosteps/ReAssignWo.js",
              "lines": 97
            },
            {
              "file": "src/containers/workorder/DeptList.js",
              "lines": 92
            },
            {
              "file": "src/containers/workorder/ServiceRequestList.js",
              "lines": 92
            },
            {
              "file": "src/containers/workorder/no-asset/NoAssetWoList.js",
              "lines": 85
            },
            {
              "file": "src/containers/workorder/wosteps/FaultDesc.js",
              "lines": 83
            },
            {
              "file": "src/containers/workorder/wosteps/StepList.js",
              "lines": 74
            },
            {
              "file": "src/containers/workorder/wosteps/ScanReportList.js",
              "lines": 72
            },
            {
              "file": "src/containers/workorder/wosteps/WaitingReceiveWo.js",
              "lines": 72
            },
            {
              "file": "src/containers/workorder/wosteps/SendToRepairWo.js",
              "lines": 71
            },
            {
              "file": "src/containers/workorder/no-asset/NoAssetWoPreview.js",
              "lines": 61
            },
            {
              "file": "src/containers/workorder/wosteps/ApprovalStatus.js",
              "lines": 57
            },
            {
              "file": "src/containers/workorder/wosteps/cancelUtil.js",
              "lines": 56
            }
          ]
        }
      }
    ],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "assetInfo.orgPath",
        "label": "所属单位"
      },
      {
        "key": "pmNum",
        "label": "保养编号"
      },
      {
        "key": "assetName",
        "label": "资产名称"
      },
      {
        "key": "assetInfo.departNum",
        "label": "设备编号"
      },
      {
        "key": "assetInfo.functionType",
        "label": "设备型号"
      },
      {
        "key": "assetInfo.serialNum",
        "label": "序列号"
      },
      {
        "key": "assetInfo.manufacture",
        "label": "厂商"
      },
      {
        "key": "planTime",
        "label": "计划时间"
      }
    ],
    "fields": [
      {
        "key": "assetInfo.orgPath",
        "label": "所属单位",
        "type": "input"
      },
      {
        "key": "pmNum",
        "label": "保养编号",
        "type": "input"
      },
      {
        "key": "assetName",
        "label": "资产名称",
        "type": "input"
      },
      {
        "key": "assetInfo.departNum",
        "label": "设备编号",
        "type": "input"
      },
      {
        "key": "assetInfo.functionType",
        "label": "设备型号",
        "type": "input"
      },
      {
        "key": "assetInfo.serialNum",
        "label": "序列号",
        "type": "input"
      },
      {
        "key": "assetInfo.manufacture",
        "label": "厂商",
        "type": "input"
      },
      {
        "key": "planTime",
        "label": "计划时间",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "assetInfo.orgPath",
        "label": "所属单位",
        "type": "input"
      },
      {
        "key": "pmNum",
        "label": "保养编号",
        "type": "input"
      },
      {
        "key": "assetName",
        "label": "资产名称",
        "type": "input"
      },
      {
        "key": "assetInfo.departNum",
        "label": "设备编号",
        "type": "input"
      }
    ],
    "actions": [
      {
        "label": "确认"
      },
      {
        "label": "取消"
      }
    ],
    "options": [],
    "metrics": [
      {
        "label": "我的工单"
      },
      {
        "label": "可抢工单"
      },
      {
        "label": "工单列表"
      }
    ],
    "rows": [
      {
        "__id": "hc-apm-mobile::src/containers/pmorder#0",
        "assetInfo.orgPath": "示例区域中心",
        "pmNum": "保养-2102",
        "assetName": "示例用户 B",
        "assetInfo.departNum": "设备-5813",
        "assetInfo.functionType": "设备型号-39",
        "assetInfo.serialNum": "398",
        "assetInfo.manufacture": "厂商-26",
        "planTime": "3月2日",
        "endTime": "3月22日",
        "currentStepName": "示例用户 C",
        "ruleLevel": "保养等级-73",
        "ruleName": "示例用户 B",
        "clinicalDeptName": "示例用户 A",
        "assetInfo.emergencyEquipment": "急救设备-76",
        "pmOrder.ruleLevel": "保养等级-52",
        "assetInfo.siteName": "示例用户 A",
        "orgPath": "示例分中心"
      },
      {
        "__id": "hc-apm-mobile::src/containers/pmorder#1",
        "assetInfo.orgPath": "示例分中心",
        "pmNum": "保养-4194",
        "assetName": "示例用户 C",
        "assetInfo.departNum": "设备-4480",
        "assetInfo.functionType": "设备型号-64",
        "assetInfo.serialNum": "731",
        "assetInfo.manufacture": "厂商-81",
        "planTime": "2月23日",
        "endTime": "12月17日",
        "currentStepName": "示例用户 B",
        "ruleLevel": "保养等级-60",
        "ruleName": "示例用户 A",
        "clinicalDeptName": "示例用户 A",
        "assetInfo.emergencyEquipment": "急救设备-71",
        "pmOrder.ruleLevel": "保养等级-29",
        "assetInfo.siteName": "示例用户 B",
        "orgPath": "示例分中心"
      },
      {
        "__id": "hc-apm-mobile::src/containers/pmorder#2",
        "assetInfo.orgPath": "示例分中心",
        "pmNum": "保养-5161",
        "assetName": "示例用户 A",
        "assetInfo.departNum": "设备-2717",
        "assetInfo.functionType": "设备型号-35",
        "assetInfo.serialNum": "912",
        "assetInfo.manufacture": "厂商-16",
        "planTime": "9月24日",
        "endTime": "9月4日",
        "currentStepName": "示例用户 B",
        "ruleLevel": "保养等级-73",
        "ruleName": "示例用户 C",
        "clinicalDeptName": "示例用户 A",
        "assetInfo.emergencyEquipment": "急救设备-12",
        "pmOrder.ruleLevel": "保养等级-70",
        "assetInfo.siteName": "示例用户 C",
        "orgPath": "示例中心"
      },
      {
        "__id": "hc-apm-mobile::src/containers/pmorder#3",
        "assetInfo.orgPath": "示例中心",
        "pmNum": "保养-9189",
        "assetName": "示例用户 A",
        "assetInfo.departNum": "设备-7100",
        "assetInfo.functionType": "设备型号-20",
        "assetInfo.serialNum": "269",
        "assetInfo.manufacture": "厂商-61",
        "planTime": "8月1日",
        "endTime": "6月3日",
        "currentStepName": "示例用户 A",
        "ruleLevel": "保养等级-40",
        "ruleName": "示例用户 C",
        "clinicalDeptName": "示例用户 B",
        "assetInfo.emergencyEquipment": "急救设备-93",
        "pmOrder.ruleLevel": "保养等级-11",
        "assetInfo.siteName": "示例用户 A",
        "orgPath": "示例区域中心"
      },
      {
        "__id": "hc-apm-mobile::src/containers/pmorder#4",
        "assetInfo.orgPath": "示例分中心",
        "pmNum": "保养-6775",
        "assetName": "示例用户 A",
        "assetInfo.departNum": "设备-3437",
        "assetInfo.functionType": "设备型号-15",
        "assetInfo.serialNum": "646",
        "assetInfo.manufacture": "厂商-30",
        "planTime": "3月6日",
        "endTime": "11月22日",
        "currentStepName": "示例用户 C",
        "ruleLevel": "保养等级-33",
        "ruleName": "示例用户 A",
        "clinicalDeptName": "示例用户 B",
        "assetInfo.emergencyEquipment": "急救设备-12",
        "pmOrder.ruleLevel": "保养等级-20",
        "assetInfo.siteName": "示例用户 B",
        "orgPath": "示例中心"
      },
      {
        "__id": "hc-apm-mobile::src/containers/pmorder#5",
        "assetInfo.orgPath": "示例区域中心",
        "pmNum": "保养-5786",
        "assetName": "示例用户 B",
        "assetInfo.departNum": "设备-7714",
        "assetInfo.functionType": "设备型号-64",
        "assetInfo.serialNum": "3",
        "assetInfo.manufacture": "厂商-21",
        "planTime": "6月7日",
        "endTime": "8月17日",
        "currentStepName": "示例用户 A",
        "ruleLevel": "保养等级-92",
        "ruleName": "示例用户 C",
        "clinicalDeptName": "示例用户 C",
        "assetInfo.emergencyEquipment": "急救设备-19",
        "pmOrder.ruleLevel": "保养等级-83",
        "assetInfo.siteName": "示例用户 C",
        "orgPath": "示例中心"
      },
      {
        "__id": "hc-apm-mobile::src/containers/pmorder#6",
        "assetInfo.orgPath": "示例区域中心",
        "pmNum": "保养-8877",
        "assetName": "示例用户 A",
        "assetInfo.departNum": "设备-5719",
        "assetInfo.functionType": "设备型号-15",
        "assetInfo.serialNum": "608",
        "assetInfo.manufacture": "厂商-86",
        "planTime": "5月28日",
        "endTime": "1月4日",
        "currentStepName": "示例用户 B",
        "ruleLevel": "保养等级-57",
        "ruleName": "示例用户 A",
        "clinicalDeptName": "示例用户 C",
        "assetInfo.emergencyEquipment": "急救设备-22",
        "pmOrder.ruleLevel": "保养等级-14",
        "assetInfo.siteName": "示例用户 A",
        "orgPath": "示例区域中心"
      },
      {
        "__id": "hc-apm-mobile::src/containers/pmorder#7",
        "assetInfo.orgPath": "示例分中心",
        "pmNum": "保养-2173",
        "assetName": "示例用户 B",
        "assetInfo.departNum": "设备-2806",
        "assetInfo.functionType": "设备型号-12",
        "assetInfo.serialNum": "217",
        "assetInfo.manufacture": "厂商-45",
        "planTime": "12月9日",
        "endTime": "2月3日",
        "currentStepName": "示例用户 C",
        "ruleLevel": "保养等级-60",
        "ruleName": "示例用户 A",
        "clinicalDeptName": "示例用户 C",
        "assetInfo.emergencyEquipment": "急救设备-99",
        "pmOrder.ruleLevel": "保养等级-83",
        "assetInfo.siteName": "示例用户 C",
        "orgPath": "示例中心"
      }
    ],
    "profile": {
      "exports": [
        "WoCost",
        "WoDetail",
        "StepList",
        "ScanReportList",
        "CreateWo",
        "NewCreate",
        "SendToRepairWo",
        "WaitingReceiveWo",
        "CancelWo",
        "ViewCancelWo",
        "ApprovalWo"
      ],
      "imports": [],
      "elements": [],
      "props": [
        "materials",
        "mvsType",
        "intExtType",
        "subStatus",
        "statusStartTime"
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
        "file": "src/containers/pmorder/PmOrderDetail.js",
        "lines": 2195
      },
      {
        "file": "src/containers/pmorder/ConsolePmOrderList.js",
        "lines": 787
      },
      {
        "file": "src/containers/pmorder/ExternalPmDetail.js",
        "lines": 348
      },
      {
        "file": "src/containers/pmorder/UnAcceptPmOrderList.js",
        "lines": 320
      },
      {
        "file": "src/containers/pmorder/CreatePmOrder.js",
        "lines": 221
      },
      {
        "file": "src/containers/pmorder/CancelPmOrders.js",
        "lines": 140
      },
      {
        "file": "src/containers/pmorder/PartDetail.js",
        "lines": 137
      },
      {
        "file": "src/containers/pmorder/PmOrderBoType.js",
        "lines": 87
      },
      {
        "file": "src/containers/pmorder/AssignApproverDialog.js",
        "lines": 55
      },
      {
        "file": "src/containers/pmorder/StepList.js",
        "lines": 47
      },
      {
        "file": "src/containers/pmorder/index.js",
        "lines": 20
      },
      {
        "file": "src/containers/pmorder/PmOrderDetail.scss",
        "lines": 13
      },
      {
        "file": "src/containers/workorder/wosteps/RepairWo.js",
        "lines": 1633
      },
      {
        "file": "src/containers/workorder/QWEN.md",
        "lines": 729
      },
      {
        "file": "src/containers/workorder/wosteps/WoCost.js",
        "lines": 654
      },
      {
        "file": "src/containers/workorder/wosteps/ExternalWoDetail.js",
        "lines": 578
      },
      {
        "file": "src/containers/workorder/wosteps/CreateWo.js",
        "lines": 520
      },
      {
        "file": "src/containers/workorder/wosteps/WoDetail.js",
        "lines": 425
      },
      {
        "file": "src/containers/workorder/no-asset/NoAssetWoAction.js",
        "lines": 411
      },
      {
        "file": "src/containers/workorder/wosteps/AckWo.js",
        "lines": 351
      },
      {
        "file": "src/containers/workorder/wosteps/AcceptWo.js",
        "lines": 265
      },
      {
        "file": "src/containers/workorder/ConsoleWOList.js",
        "lines": 258
      },
      {
        "file": "src/containers/workorder/wosteps/NewCreate.js",
        "lines": 240
      },
      {
        "file": "src/containers/workorder/wosteps/ViewWo.js",
        "lines": 234
      },
      {
        "file": "src/containers/workorder/wosteps/CloseWo.js",
        "lines": 226
      },
      {
        "file": "src/containers/workorder/wosteps/ApprovalWo.js",
        "lines": 214
      },
      {
        "file": "src/containers/workorder/no-asset/NoAssetWoEdit.js",
        "lines": 195
      },
      {
        "file": "src/containers/workorder/wosteps/CancelWo.js",
        "lines": 189
      },
      {
        "file": "src/containers/workorder/wosteps/RatingWo.js",
        "lines": 161
      },
      {
        "file": "src/containers/workorder/CoreGroupReviewProgress.js",
        "lines": 136
      },
      {
        "file": "src/containers/workorder/wosteps/TakeWo.js",
        "lines": 130
      },
      {
        "file": "src/containers/workorder/RepairList.js",
        "lines": 129
      },
      {
        "file": "src/containers/workorder/ToolKit.js",
        "lines": 123
      },
      {
        "file": "src/containers/workorder/wosteps/AssignWo.js",
        "lines": 116
      },
      {
        "file": "src/containers/workorder/WorkorderList.js",
        "lines": 111
      },
      {
        "file": "src/containers/workorder/ConsoleSRList.js",
        "lines": 107
      },
      {
        "file": "src/containers/workorder/SrMsg.js",
        "lines": 105
      },
      {
        "file": "src/containers/workorder/wosteps/ViewParts.js",
        "lines": 105
      },
      {
        "file": "src/containers/workorder/PartsDeptAudit.js",
        "lines": 100
      },
      {
        "file": "src/containers/workorder/UnAcceptList.js",
        "lines": 99
      },
      {
        "file": "src/containers/workorder/wosteps/ReAssignWo.js",
        "lines": 97
      },
      {
        "file": "src/containers/workorder/DeptList.js",
        "lines": 92
      },
      {
        "file": "src/containers/workorder/ServiceRequestList.js",
        "lines": 92
      },
      {
        "file": "src/containers/workorder/no-asset/NoAssetWoList.js",
        "lines": 85
      },
      {
        "file": "src/containers/workorder/wosteps/FaultDesc.js",
        "lines": 83
      },
      {
        "file": "src/containers/workorder/wosteps/StepList.js",
        "lines": 74
      },
      {
        "file": "src/containers/workorder/wosteps/ScanReportList.js",
        "lines": 72
      },
      {
        "file": "src/containers/workorder/wosteps/WaitingReceiveWo.js",
        "lines": 72
      },
      {
        "file": "src/containers/workorder/wosteps/SendToRepairWo.js",
        "lines": 71
      },
      {
        "file": "src/containers/workorder/no-asset/NoAssetWoPreview.js",
        "lines": 61
      },
      {
        "file": "src/containers/workorder/wosteps/ApprovalStatus.js",
        "lines": 57
      },
      {
        "file": "src/containers/workorder/wosteps/cancelUtil.js",
        "lines": 56
      }
    ],
    "confidence": 0.65,
    "aliases": [
      {
        "key": "hc-apm-mobile::src/containers/workorder",
        "name": "src/containers/workorder",
        "label": "workorder",
        "path": "/workorder",
        "dir": "src/containers/workorder",
        "modules": 1
      }
    ],
    "family": "order",
    "familyLabel": "订单"
  },
  {
    "key": "hc-apm-mobile::src/containers/alarm",
    "label": "alarm",
    "name": "src/containers/alarm",
    "page": {
      "path": "/alarm",
      "rawPath": "/alarm",
      "name": "alarm",
      "kind": "other",
      "dir": "src/containers/alarm",
      "from": "dir",
      "content": {
        "labels": [],
        "stateKeys": [],
        "actions": [],
        "enums": [],
        "actionFns": [],
        "components": [
          {
            "name": "EEDetail",
            "from": "./EEDetail"
          },
          {
            "name": "EEList",
            "from": "./EEList"
          },
          {
            "name": "ColdHeadList",
            "from": "./ColdHeadList"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "alarm",
        "label": "告警中心",
        "dir": "src/containers/alarm",
        "type": "功能目录",
        "file": "src/containers/alarm/index.js",
        "lines": 10,
        "fileCount": 4,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 23,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "default",
            "ColdHeadList",
            "EEDetail",
            "EEList"
          ],
          "imports": [
            "react",
            "react-router"
          ],
          "elements": [
            "NavBar",
            "List"
          ],
          "props": [
            "location",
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
              "file": "src/containers/alarm/EEList.js",
              "lines": 82
            },
            {
              "file": "src/containers/alarm/ColdHeadList.js",
              "lines": 72
            },
            {
              "file": "src/containers/alarm/EEDetail.js",
              "lines": 33
            },
            {
              "file": "src/containers/alarm/index.js",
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
        "key": "assetInfo.name",
        "label": "资产名称"
      },
      {
        "key": "assetInfo.assetGroup",
        "label": "设备类型"
      },
      {
        "key": "assetInfo.manufacture",
        "label": "制造商"
      },
      {
        "key": "assetInfo.locationName",
        "label": "安放位置"
      },
      {
        "key": "assetInfo.assetOwnerName",
        "label": "负责人"
      },
      {
        "key": "assetInfo.status",
        "label": "设备状态"
      },
      {
        "key": "type",
        "label": "警报类型"
      },
      {
        "key": "number",
        "label": "警报数"
      }
    ],
    "fields": [
      {
        "key": "assetInfo.name",
        "label": "资产名称",
        "type": "input"
      },
      {
        "key": "assetInfo.assetGroup",
        "label": "设备类型",
        "type": "input"
      },
      {
        "key": "assetInfo.manufacture",
        "label": "制造商",
        "type": "input"
      },
      {
        "key": "assetInfo.locationName",
        "label": "安放位置",
        "type": "input"
      },
      {
        "key": "assetInfo.assetOwnerName",
        "label": "负责人",
        "type": "input"
      },
      {
        "key": "assetInfo.status",
        "label": "设备状态",
        "type": "input"
      },
      {
        "key": "type",
        "label": "警报类型",
        "type": "input"
      },
      {
        "key": "number",
        "label": "警报数",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "assetInfo.name",
        "label": "资产名称",
        "type": "input"
      },
      {
        "key": "assetInfo.assetGroup",
        "label": "设备类型",
        "type": "input"
      },
      {
        "key": "assetInfo.manufacture",
        "label": "制造商",
        "type": "input"
      },
      {
        "key": "assetInfo.locationName",
        "label": "安放位置",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "hc-apm-mobile::src/containers/alarm#0",
        "assetInfo.name": "示例用户 A",
        "assetInfo.assetGroup": "设备类型-50",
        "assetInfo.manufacture": "制造商-54",
        "assetInfo.locationName": "示例用户 C",
        "assetInfo.assetOwnerName": "示例用户 A",
        "assetInfo.status": "待处理",
        "type": "警报类型-55",
        "number": "警报-1063",
        "record.chineseName": "示例用户 C",
        "record.product": "产品名称-91",
        "record.reportTime": "9月16日",
        "record.coldheadRuO": "ColdHead RuO-78",
        "record.hePressure": "压力-16",
        "record.heLevel": "Level-99",
        "record.shieldTemp": "Shield Temp-59",
        "record.reconRuO": "Recon RuO-19",
        "record.heaterDutyCycle": "Heater Duty Cycle-25",
        "record.heaterOffPressure": "Heater Off Pressure-31",
        "record.heaterOnPressure": "Heater On Pressure-67",
        "alertTimeStr": "3月2日",
        "hospitalName": "示例用户 A",
        "currentValue": "932",
        "alertMsg": "报警摘要-18"
      },
      {
        "__id": "hc-apm-mobile::src/containers/alarm#1",
        "assetInfo.name": "示例用户 A",
        "assetInfo.assetGroup": "设备类型-99",
        "assetInfo.manufacture": "制造商-23",
        "assetInfo.locationName": "示例用户 A",
        "assetInfo.assetOwnerName": "示例用户 C",
        "assetInfo.status": "正常",
        "type": "警报类型-48",
        "number": "警报-6846",
        "record.chineseName": "示例用户 C",
        "record.product": "产品名称-44",
        "record.reportTime": "6月23日",
        "record.coldheadRuO": "ColdHead RuO-39",
        "record.hePressure": "压力-91",
        "record.heLevel": "Level-38",
        "record.shieldTemp": "Shield Temp-48",
        "record.reconRuO": "Recon RuO-16",
        "record.heaterDutyCycle": "Heater Duty Cycle-56",
        "record.heaterOffPressure": "Heater Off Pressure-72",
        "record.heaterOnPressure": "Heater On Pressure-38",
        "alertTimeStr": "10月11日",
        "hospitalName": "示例用户 C",
        "currentValue": "403",
        "alertMsg": "报警摘要-27"
      },
      {
        "__id": "hc-apm-mobile::src/containers/alarm#2",
        "assetInfo.name": "示例用户 B",
        "assetInfo.assetGroup": "设备类型-42",
        "assetInfo.manufacture": "制造商-50",
        "assetInfo.locationName": "示例用户 A",
        "assetInfo.assetOwnerName": "示例用户 A",
        "assetInfo.status": "异常",
        "type": "警报类型-43",
        "number": "警报-9601",
        "record.chineseName": "示例用户 C",
        "record.product": "产品名称-19",
        "record.reportTime": "3月18日",
        "record.coldheadRuO": "ColdHead RuO-56",
        "record.hePressure": "压力-70",
        "record.heLevel": "Level-31",
        "record.shieldTemp": "Shield Temp-19",
        "record.reconRuO": "Recon RuO-61",
        "record.heaterDutyCycle": "Heater Duty Cycle-83",
        "record.heaterOffPressure": "Heater Off Pressure-27",
        "record.heaterOnPressure": "Heater On Pressure-39",
        "alertTimeStr": "5月28日",
        "hospitalName": "示例用户 C",
        "currentValue": "326",
        "alertMsg": "报警摘要-28"
      },
      {
        "__id": "hc-apm-mobile::src/containers/alarm#3",
        "assetInfo.name": "示例用户 B",
        "assetInfo.assetGroup": "设备类型-87",
        "assetInfo.manufacture": "制造商-27",
        "assetInfo.locationName": "示例用户 A",
        "assetInfo.assetOwnerName": "示例用户 B",
        "assetInfo.status": "已离线",
        "type": "警报类型-86",
        "number": "警报-8232",
        "record.chineseName": "示例用户 B",
        "record.product": "产品名称-18",
        "record.reportTime": "12月13日",
        "record.coldheadRuO": "ColdHead RuO-81",
        "record.hePressure": "压力-95",
        "record.heLevel": "Level-94",
        "record.shieldTemp": "Shield Temp-94",
        "record.reconRuO": "Recon RuO-60",
        "record.heaterDutyCycle": "Heater Duty Cycle-78",
        "record.heaterOffPressure": "Heater Off Pressure-14",
        "record.heaterOnPressure": "Heater On Pressure-58",
        "alertTimeStr": "4月13日",
        "hospitalName": "示例用户 A",
        "currentValue": "9",
        "alertMsg": "报警摘要-79"
      },
      {
        "__id": "hc-apm-mobile::src/containers/alarm#4",
        "assetInfo.name": "示例用户 A",
        "assetInfo.assetGroup": "设备类型-62",
        "assetInfo.manufacture": "制造商-46",
        "assetInfo.locationName": "示例用户 B",
        "assetInfo.assetOwnerName": "示例用户 C",
        "assetInfo.status": "待处理",
        "type": "警报类型-21",
        "number": "警报-7762",
        "record.chineseName": "示例用户 C",
        "record.product": "产品名称-69",
        "record.reportTime": "9月28日",
        "record.coldheadRuO": "ColdHead RuO-34",
        "record.hePressure": "压力-24",
        "record.heLevel": "Level-65",
        "record.shieldTemp": "Shield Temp-83",
        "record.reconRuO": "Recon RuO-37",
        "record.heaterDutyCycle": "Heater Duty Cycle-91",
        "record.heaterOffPressure": "Heater Off Pressure-33",
        "record.heaterOnPressure": "Heater On Pressure-87",
        "alertTimeStr": "3月10日",
        "hospitalName": "示例用户 C",
        "currentValue": "132",
        "alertMsg": "报警摘要-22"
      },
      {
        "__id": "hc-apm-mobile::src/containers/alarm#5",
        "assetInfo.name": "示例用户 B",
        "assetInfo.assetGroup": "设备类型-35",
        "assetInfo.manufacture": "制造商-43",
        "assetInfo.locationName": "示例用户 C",
        "assetInfo.assetOwnerName": "示例用户 A",
        "assetInfo.status": "正常",
        "type": "警报类型-18",
        "number": "警报-7203",
        "record.chineseName": "示例用户 A",
        "record.product": "产品名称-76",
        "record.reportTime": "6月23日",
        "record.coldheadRuO": "ColdHead RuO-17",
        "record.hePressure": "压力-27",
        "record.heLevel": "Level-70",
        "record.shieldTemp": "Shield Temp-98",
        "record.reconRuO": "Recon RuO-88",
        "record.heaterDutyCycle": "Heater Duty Cycle-68",
        "record.heaterOffPressure": "Heater Off Pressure-12",
        "record.heaterOnPressure": "Heater On Pressure-38",
        "alertTimeStr": "6月23日",
        "hospitalName": "示例用户 C",
        "currentValue": "539",
        "alertMsg": "报警摘要-73"
      },
      {
        "__id": "hc-apm-mobile::src/containers/alarm#6",
        "assetInfo.name": "示例用户 C",
        "assetInfo.assetGroup": "设备类型-12",
        "assetInfo.manufacture": "制造商-78",
        "assetInfo.locationName": "示例用户 A",
        "assetInfo.assetOwnerName": "示例用户 C",
        "assetInfo.status": "异常",
        "type": "警报类型-73",
        "number": "警报-5948",
        "record.chineseName": "示例用户 C",
        "record.product": "产品名称-83",
        "record.reportTime": "7月14日",
        "record.coldheadRuO": "ColdHead RuO-36",
        "record.hePressure": "压力-74",
        "record.heLevel": "Level-17",
        "record.shieldTemp": "Shield Temp-97",
        "record.reconRuO": "Recon RuO-55",
        "record.heaterDutyCycle": "Heater Duty Cycle-15",
        "record.heaterOffPressure": "Heater Off Pressure-79",
        "record.heaterOnPressure": "Heater On Pressure-83",
        "alertTimeStr": "9月28日",
        "hospitalName": "示例用户 B",
        "currentValue": "286",
        "alertMsg": "报警摘要-12"
      },
      {
        "__id": "hc-apm-mobile::src/containers/alarm#7",
        "assetInfo.name": "示例用户 B",
        "assetInfo.assetGroup": "设备类型-21",
        "assetInfo.manufacture": "制造商-25",
        "assetInfo.locationName": "示例用户 C",
        "assetInfo.assetOwnerName": "示例用户 A",
        "assetInfo.status": "已离线",
        "type": "警报类型-22",
        "number": "警报-8143",
        "record.chineseName": "示例用户 C",
        "record.product": "产品名称-24",
        "record.reportTime": "8月17日",
        "record.coldheadRuO": "ColdHead RuO-51",
        "record.hePressure": "压力-15",
        "record.heLevel": "Level-62",
        "record.shieldTemp": "Shield Temp-90",
        "record.reconRuO": "Recon RuO-38",
        "record.heaterDutyCycle": "Heater Duty Cycle-92",
        "record.heaterOffPressure": "Heater Off Pressure-70",
        "record.heaterOnPressure": "Heater On Pressure-64",
        "alertTimeStr": "8月13日",
        "hospitalName": "示例用户 A",
        "currentValue": "161",
        "alertMsg": "报警摘要-99"
      }
    ],
    "profile": {
      "exports": [
        "default",
        "ColdHeadList",
        "EEDetail",
        "EEList"
      ],
      "imports": [
        "react",
        "react-router"
      ],
      "elements": [
        "NavBar",
        "List"
      ],
      "props": [
        "location",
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
        "file": "src/containers/alarm/EEList.js",
        "lines": 82
      },
      {
        "file": "src/containers/alarm/ColdHeadList.js",
        "lines": 72
      },
      {
        "file": "src/containers/alarm/EEDetail.js",
        "lines": 33
      },
      {
        "file": "src/containers/alarm/index.js",
        "lines": 10
      }
    ],
    "confidence": 0.35
  },
  {
    "key": "hc-apm-mobile::src/containers/approvals",
    "label": "approvals",
    "name": "src/containers/approvals",
    "page": {
      "path": "/approvals",
      "rawPath": "/approvals",
      "name": "approvals",
      "kind": "other",
      "dir": "src/containers/approvals",
      "from": "dir",
      "content": null
    },
    "modules": [
      {
        "name": "approvals",
        "label": "approvals",
        "dir": "src/containers/approvals",
        "type": "功能目录",
        "file": "src/containers/approvals/ApprovalDetailAndAudit.js",
        "lines": 614,
        "fileCount": 4,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.65,
        "columnCount": 10,
        "fieldCount": 1,
        "profile": {
          "exports": [
            "default"
          ],
          "imports": [
            "react",
            "moment",
            "react-redux",
            "react-router",
            "antd-mobile",
            "@components",
            "@constants",
            "react-weui"
          ],
          "elements": [
            "SearchBar",
            "List"
          ],
          "props": [
            "location",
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
              "file": "src/containers/approvals/ApprovalDetailAndAudit.js",
              "lines": 614
            },
            {
              "file": "src/containers/approvals/ApprovalsList.js",
              "lines": 136
            },
            {
              "file": "src/containers/approvals/approvalsList.scss",
              "lines": 94
            },
            {
              "file": "src/containers/approvals/ApprovalsRetireList.js",
              "lines": 84
            },
            {
              "file": "src/containers/approvals/ApprovalsTransferList.js",
              "lines": 84
            }
          ]
        }
      }
    ],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "assetName",
        "label": "设备名称"
      },
      {
        "key": "clinicalDeptName",
        "label": "所属科室"
      },
      {
        "key": "businessTypeName",
        "label": "业务类型"
      },
      {
        "key": "applicationName",
        "label": "申请人"
      },
      {
        "key": "createdDate",
        "label": "申请时间"
      },
      {
        "key": "businessNumber",
        "label": "业务单号"
      },
      {
        "key": "approvalLevelNowName",
        "label": "总审核进度"
      },
      {
        "key": "actualApproverDate",
        "label": "审批时间"
      }
    ],
    "fields": [
      {
        "key": "f_1",
        "label": "审批单号/业务单号/申请人",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "f_1",
        "label": "审批单号/业务单号/申请人",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "hc-apm-mobile::src/containers/approvals#0",
        "assetName": "示例用户 A",
        "clinicalDeptName": "示例用户 B",
        "businessTypeName": "示例用户 B",
        "applicationName": "示例用户 B",
        "createdDate": "10月15日",
        "businessNumber": "390",
        "approvalLevelNowName": "示例用户 B",
        "actualApproverDate": "1月12日",
        "approvalNumber": "833",
        "createdBy": "申请人-93"
      },
      {
        "__id": "hc-apm-mobile::src/containers/approvals#1",
        "assetName": "示例用户 C",
        "clinicalDeptName": "示例用户 B",
        "businessTypeName": "示例用户 A",
        "applicationName": "示例用户 C",
        "createdDate": "1月4日",
        "businessNumber": "361",
        "approvalLevelNowName": "示例用户 A",
        "actualApproverDate": "8月25日",
        "approvalNumber": "414",
        "createdBy": "申请人-26"
      },
      {
        "__id": "hc-apm-mobile::src/containers/approvals#2",
        "assetName": "示例用户 C",
        "clinicalDeptName": "示例用户 B",
        "businessTypeName": "示例用户 C",
        "applicationName": "示例用户 B",
        "createdDate": "12月13日",
        "businessNumber": "644",
        "approvalLevelNowName": "示例用户 B",
        "actualApproverDate": "7月6日",
        "approvalNumber": "403",
        "createdBy": "申请人-77"
      },
      {
        "__id": "hc-apm-mobile::src/containers/approvals#3",
        "assetName": "示例用户 C",
        "clinicalDeptName": "示例用户 C",
        "businessTypeName": "示例用户 C",
        "applicationName": "示例用户 B",
        "createdDate": "7月10日",
        "businessNumber": "379",
        "approvalLevelNowName": "示例用户 A",
        "actualApproverDate": "6月7日",
        "approvalNumber": "824",
        "createdBy": "申请人-36"
      },
      {
        "__id": "hc-apm-mobile::src/containers/approvals#4",
        "assetName": "示例用户 A",
        "clinicalDeptName": "示例用户 C",
        "businessTypeName": "示例用户 C",
        "applicationName": "示例用户 A",
        "createdDate": "6月3日",
        "businessNumber": "642",
        "approvalLevelNowName": "示例用户 A",
        "actualApproverDate": "5月20日",
        "approvalNumber": "205",
        "createdBy": "申请人-77"
      },
      {
        "__id": "hc-apm-mobile::src/containers/approvals#5",
        "assetName": "示例用户 A",
        "clinicalDeptName": "示例用户 B",
        "businessTypeName": "示例用户 B",
        "applicationName": "示例用户 A",
        "createdDate": "9月24日",
        "businessNumber": "121",
        "approvalLevelNowName": "示例用户 C",
        "actualApproverDate": "8月1日",
        "approvalNumber": "258",
        "createdBy": "申请人-54"
      },
      {
        "__id": "hc-apm-mobile::src/containers/approvals#6",
        "assetName": "示例用户 C",
        "clinicalDeptName": "示例用户 A",
        "businessTypeName": "示例用户 A",
        "applicationName": "示例用户 C",
        "createdDate": "8月1日",
        "businessNumber": "484",
        "approvalLevelNowName": "示例用户 A",
        "actualApproverDate": "7月2日",
        "approvalNumber": "823",
        "createdBy": "申请人-75"
      },
      {
        "__id": "hc-apm-mobile::src/containers/approvals#7",
        "assetName": "示例用户 A",
        "clinicalDeptName": "示例用户 A",
        "businessTypeName": "示例用户 B",
        "applicationName": "示例用户 C",
        "createdDate": "3月18日",
        "businessNumber": "395",
        "approvalLevelNowName": "示例用户 B",
        "actualApproverDate": "6月27日",
        "approvalNumber": "652",
        "createdBy": "申请人-12"
      }
    ],
    "profile": {
      "exports": [
        "default"
      ],
      "imports": [
        "react",
        "moment",
        "react-redux",
        "react-router",
        "antd-mobile",
        "@components",
        "@constants",
        "react-weui"
      ],
      "elements": [
        "SearchBar",
        "List"
      ],
      "props": [
        "location",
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
        "file": "src/containers/approvals/ApprovalDetailAndAudit.js",
        "lines": 614
      },
      {
        "file": "src/containers/approvals/ApprovalsList.js",
        "lines": 136
      },
      {
        "file": "src/containers/approvals/approvalsList.scss",
        "lines": 94
      },
      {
        "file": "src/containers/approvals/ApprovalsRetireList.js",
        "lines": 84
      },
      {
        "file": "src/containers/approvals/ApprovalsTransferList.js",
        "lines": 84
      }
    ],
    "confidence": 0.65
  },
  {
    "key": "hc-apm-mobile::src/containers/chatbot",
    "label": "chatbot",
    "name": "src/containers/chatbot",
    "page": {
      "path": "/chatbot",
      "rawPath": "/chatbot",
      "name": "chatbot",
      "kind": "other",
      "dir": "src/containers/chatbot",
      "from": "dir",
      "content": {
        "labels": [],
        "stateKeys": [],
        "actions": [],
        "enums": [],
        "actionFns": [],
        "components": [
          {
            "name": "ShareDom2Img",
            "from": "./common/shareDom2Img"
          },
          {
            "name": "HistoryList",
            "from": "./history"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "chatbot",
        "label": "chatbot",
        "dir": "src/containers/chatbot",
        "type": "功能目录",
        "file": "src/containers/chatbot/index.js",
        "lines": 1241,
        "fileCount": 7,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 18,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "myContext",
            "MyContextProvider"
          ],
          "imports": [
            "react",
            "react-redux",
            "react-router",
            "qrcode.react",
            "antd",
            "react-papaparse",
            "jszip",
            "moment",
            "react-markdown",
            "remark-gfm",
            "@ant-design/icons"
          ],
          "elements": [
            "Fragment",
            "Icon",
            "Modal",
            "Checkbox",
            "Divider",
            "LeftMessage",
            "LoadingOutlined",
            "LeftOutlined"
          ],
          "props": [
            "shareState",
            "back",
            "creatChat"
          ],
          "state": [
            "value",
            "echart",
            "optionData",
            "columns",
            "showDownload",
            "downloadZipID",
            "downloadfileUrl",
            "copyError",
            "ids",
            "agreement",
            "confirmed",
            "confirmedLoading",
            "checkConversation",
            "showBtn",
            "pageLoading",
            "page",
            "totalPages",
            "itemdata"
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
              "file": "src/containers/chatbot/index.js",
              "lines": 1241
            },
            {
              "file": "src/containers/chatbot/index.less",
              "lines": 834
            },
            {
              "file": "src/containers/chatbot/common/agreementSwitchDom.js",
              "lines": 697
            },
            {
              "file": "src/containers/chatbot/common/Message.js",
              "lines": 527
            },
            {
              "file": "src/containers/chatbot/common/index.less",
              "lines": 338
            },
            {
              "file": "src/containers/chatbot/history.js",
              "lines": 321
            },
            {
              "file": "src/containers/chatbot/common/table/TempTable.js",
              "lines": 288
            },
            {
              "file": "src/containers/chatbot/common/table/WorkOrderTable.js",
              "lines": 234
            },
            {
              "file": "src/containers/chatbot/CACHE_FEATURE.md",
              "lines": 228
            },
            {
              "file": "src/containers/chatbot/common/echart/LineChart.js",
              "lines": 181
            },
            {
              "file": "src/containers/chatbot/history.less",
              "lines": 116
            },
            {
              "file": "src/containers/chatbot/QASharing.js",
              "lines": 105
            },
            {
              "file": "src/containers/chatbot/common/table/index.less",
              "lines": 101
            },
            {
              "file": "src/containers/chatbot/ai-icon.png",
              "lines": 99
            },
            {
              "file": "src/containers/chatbot/common/echart/index.less",
              "lines": 78
            },
            {
              "file": "src/containers/chatbot/common/list/index.less",
              "lines": 72
            },
            {
              "file": "src/containers/chatbot/common/list/AssetList.js",
              "lines": 66
            },
            {
              "file": "src/containers/chatbot/common/chatStream.js",
              "lines": 45
            },
            {
              "file": "src/containers/chatbot/context/index.jsx",
              "lines": 34
            },
            {
              "file": "src/containers/chatbot/common/ComponentsWidget.js",
              "lines": 31
            },
            {
              "file": "src/containers/chatbot/common/componentsWidget.less",
              "lines": 21
            },
            {
              "file": "src/containers/chatbot/common/shareDom2Img.js",
              "lines": 20
            }
          ]
        }
      }
    ],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "time",
        "label": "日期"
      },
      {
        "key": "湿度 %",
        "label": "湿度 %"
      },
      {
        "key": "温度 ℃",
        "label": "温度 ℃"
      },
      {
        "key": "机柜湿度 %",
        "label": "机柜湿度 %"
      },
      {
        "key": "机柜温度 ℃",
        "label": "机柜温度 ℃"
      },
      {
        "key": "接地电流 mA",
        "label": "接地电流 mA"
      },
      {
        "key": "冷却水流量 LPM",
        "label": "冷却水流量 LPM"
      },
      {
        "key": "冷却水温度 ℃",
        "label": "冷却水温度 ℃"
      }
    ],
    "fields": [
      {
        "key": "time",
        "label": "日期",
        "type": "input"
      },
      {
        "key": "湿度 %",
        "label": "湿度 %",
        "type": "input"
      },
      {
        "key": "温度 ℃",
        "label": "温度 ℃",
        "type": "input"
      },
      {
        "key": "机柜湿度 %",
        "label": "机柜湿度 %",
        "type": "input"
      },
      {
        "key": "机柜温度 ℃",
        "label": "机柜温度 ℃",
        "type": "input"
      },
      {
        "key": "接地电流 mA",
        "label": "接地电流 mA",
        "type": "input"
      },
      {
        "key": "冷却水流量 LPM",
        "label": "冷却水流量 LPM",
        "type": "input"
      },
      {
        "key": "冷却水温度 ℃",
        "label": "冷却水温度 ℃",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "time",
        "label": "日期",
        "type": "input"
      },
      {
        "key": "湿度 %",
        "label": "湿度 %",
        "type": "input"
      },
      {
        "key": "温度 ℃",
        "label": "温度 ℃",
        "type": "input"
      },
      {
        "key": "机柜湿度 %",
        "label": "机柜湿度 %",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "hc-apm-mobile::src/containers/chatbot#0",
        "time": "10月23日",
        "湿度 %": "湿度 %-43",
        "温度 ℃": "温度 ℃-77",
        "机柜湿度 %": "机柜湿度 %-51",
        "机柜温度 ℃": "机柜温度 ℃-99",
        "接地电流 mA": "接地电流 mA-34",
        "冷却水流量 LPM": "冷却水流量 LPM-23",
        "冷却水温度 ℃": "冷却水温度 ℃-12",
        "液氦液面高度 %": "液氦液面高度 %-84",
        "磁体压力 PSI": "磁体压力 PSI-21",
        "冷头温度 K": "冷头温度 K-42",
        "球管曝光量 mAs": "球管曝光量 mAs-13",
        "电源分配柜 次": "电源分配柜 次-36",
        "预警项": "预警项-84",
        "预警状态": "正常",
        "createTime": "2月19日",
        "systemId": "设备ID-47",
        "eventType": "类型-25"
      },
      {
        "__id": "hc-apm-mobile::src/containers/chatbot#1",
        "time": "11月22日",
        "湿度 %": "湿度 %-64",
        "温度 ℃": "温度 ℃-28",
        "机柜湿度 %": "机柜湿度 %-30",
        "机柜温度 ℃": "机柜温度 ℃-86",
        "接地电流 mA": "接地电流 mA-51",
        "冷却水流量 LPM": "冷却水流量 LPM-26",
        "冷却水温度 ℃": "冷却水温度 ℃-31",
        "液氦液面高度 %": "液氦液面高度 %-25",
        "磁体压力 PSI": "磁体压力 PSI-54",
        "冷头温度 K": "冷头温度 K-61",
        "球管曝光量 mAs": "球管曝光量 mAs-56",
        "电源分配柜 次": "电源分配柜 次-11",
        "预警项": "预警项-73",
        "预警状态": "待处理",
        "createTime": "7月10日",
        "systemId": "设备ID-64",
        "eventType": "类型-64"
      },
      {
        "__id": "hc-apm-mobile::src/containers/chatbot#2",
        "time": "12月5日",
        "湿度 %": "湿度 %-99",
        "温度 ℃": "温度 ℃-23",
        "机柜湿度 %": "机柜湿度 %-21",
        "机柜温度 ℃": "机柜温度 ℃-83",
        "接地电流 mA": "接地电流 mA-78",
        "冷却水流量 LPM": "冷却水流量 LPM-49",
        "冷却水温度 ℃": "冷却水温度 ℃-90",
        "液氦液面高度 %": "液氦液面高度 %-62",
        "磁体压力 PSI": "磁体压力 PSI-21",
        "冷头温度 K": "冷头温度 K-74",
        "球管曝光量 mAs": "球管曝光量 mAs-27",
        "电源分配柜 次": "电源分配柜 次-66",
        "预警项": "预警项-54",
        "预警状态": "已离线",
        "createTime": "8月25日",
        "systemId": "设备ID-55",
        "eventType": "类型-97"
      },
      {
        "__id": "hc-apm-mobile::src/containers/chatbot#3",
        "time": "5月20日",
        "湿度 %": "湿度 %-46",
        "温度 ℃": "温度 ℃-40",
        "机柜湿度 %": "机柜湿度 %-42",
        "机柜温度 ℃": "机柜温度 ℃-10",
        "接地电流 mA": "接地电流 mA-25",
        "冷却水流量 LPM": "冷却水流量 LPM-86",
        "冷却水温度 ℃": "冷却水温度 ℃-89",
        "液氦液面高度 %": "液氦液面高度 %-71",
        "磁体压力 PSI": "磁体压力 PSI-68",
        "冷头温度 K": "冷头温度 K-15",
        "球管曝光量 mAs": "球管曝光量 mAs-82",
        "电源分配柜 次": "电源分配柜 次-83",
        "预警项": "预警项-19",
        "预警状态": "异常",
        "createTime": "1月4日",
        "systemId": "设备ID-54",
        "eventType": "类型-32"
      },
      {
        "__id": "hc-apm-mobile::src/containers/chatbot#4",
        "time": "2月19日",
        "湿度 %": "湿度 %-63",
        "温度 ℃": "温度 ℃-63",
        "机柜湿度 %": "机柜湿度 %-43",
        "机柜温度 ℃": "机柜温度 ℃-65",
        "接地电流 mA": "接地电流 mA-92",
        "冷却水流量 LPM": "冷却水流量 LPM-67",
        "冷却水温度 ℃": "冷却水温度 ℃-46",
        "液氦液面高度 %": "液氦液面高度 %-52",
        "磁体压力 PSI": "磁体压力 PSI-17",
        "冷头温度 K": "冷头温度 K-70",
        "球管曝光量 mAs": "球管曝光量 mAs-95",
        "电源分配柜 次": "电源分配柜 次-20",
        "预警项": "预警项-82",
        "预警状态": "正常",
        "createTime": "6月19日",
        "systemId": "设备ID-63",
        "eventType": "类型-75"
      },
      {
        "__id": "hc-apm-mobile::src/containers/chatbot#5",
        "time": "11月10日",
        "湿度 %": "湿度 %-10",
        "温度 ℃": "温度 ℃-50",
        "机柜湿度 %": "机柜湿度 %-50",
        "机柜温度 ℃": "机柜温度 ℃-86",
        "接地电流 mA": "接地电流 mA-33",
        "冷却水流量 LPM": "冷却水流量 LPM-32",
        "冷却水温度 ℃": "冷却水温度 ℃-79",
        "液氦液面高度 %": "液氦液面高度 %-71",
        "磁体压力 PSI": "磁体压力 PSI-56",
        "冷头温度 K": "冷头温度 K-41",
        "球管曝光量 mAs": "球管曝光量 mAs-72",
        "电源分配柜 次": "电源分配柜 次-25",
        "预警项": "预警项-67",
        "预警状态": "待处理",
        "createTime": "7月2日",
        "systemId": "设备ID-44",
        "eventType": "类型-74"
      },
      {
        "__id": "hc-apm-mobile::src/containers/chatbot#6",
        "time": "12月17日",
        "湿度 %": "湿度 %-95",
        "温度 ℃": "温度 ℃-61",
        "机柜湿度 %": "机柜湿度 %-43",
        "机柜温度 ℃": "机柜温度 ℃-33",
        "接地电流 mA": "接地电流 mA-68",
        "冷却水流量 LPM": "冷却水流量 LPM-97",
        "冷却水温度 ℃": "冷却水温度 ℃-76",
        "液氦液面高度 %": "液氦液面高度 %-82",
        "磁体压力 PSI": "磁体压力 PSI-51",
        "冷头温度 K": "冷头温度 K-22",
        "球管曝光量 mAs": "球管曝光量 mAs-63",
        "电源分配柜 次": "电源分配柜 次-24",
        "预警项": "预警项-52",
        "预警状态": "已离线",
        "createTime": "12月13日",
        "systemId": "设备ID-11",
        "eventType": "类型-13"
      },
      {
        "__id": "hc-apm-mobile::src/containers/chatbot#7",
        "time": "9月20日",
        "湿度 %": "湿度 %-80",
        "温度 ℃": "温度 ℃-44",
        "机柜湿度 %": "机柜湿度 %-66",
        "机柜温度 ℃": "机柜温度 ℃-80",
        "接地电流 mA": "接地电流 mA-49",
        "冷却水流量 LPM": "冷却水流量 LPM-94",
        "冷却水温度 ℃": "冷却水温度 ℃-39",
        "液氦液面高度 %": "液氦液面高度 %-55",
        "磁体压力 PSI": "磁体压力 PSI-60",
        "冷头温度 K": "冷头温度 K-59",
        "球管曝光量 mAs": "球管曝光量 mAs-62",
        "电源分配柜 次": "电源分配柜 次-99",
        "预警项": "预警项-57",
        "预警状态": "异常",
        "createTime": "9月24日",
        "systemId": "设备ID-32",
        "eventType": "类型-96"
      }
    ],
    "profile": {
      "exports": [
        "myContext",
        "MyContextProvider"
      ],
      "imports": [
        "react",
        "react-redux",
        "react-router",
        "qrcode.react",
        "antd",
        "react-papaparse",
        "jszip",
        "moment",
        "react-markdown",
        "remark-gfm",
        "@ant-design/icons"
      ],
      "elements": [
        "Fragment",
        "Icon",
        "Modal",
        "Checkbox",
        "Divider",
        "LeftMessage",
        "LoadingOutlined",
        "LeftOutlined"
      ],
      "props": [
        "shareState",
        "back",
        "creatChat"
      ],
      "state": [
        "value",
        "echart",
        "optionData",
        "columns",
        "showDownload",
        "downloadZipID",
        "downloadfileUrl",
        "copyError",
        "ids",
        "agreement",
        "confirmed",
        "confirmedLoading",
        "checkConversation",
        "showBtn",
        "pageLoading",
        "page",
        "totalPages",
        "itemdata"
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
        "file": "src/containers/chatbot/index.js",
        "lines": 1241
      },
      {
        "file": "src/containers/chatbot/index.less",
        "lines": 834
      },
      {
        "file": "src/containers/chatbot/common/agreementSwitchDom.js",
        "lines": 697
      },
      {
        "file": "src/containers/chatbot/common/Message.js",
        "lines": 527
      },
      {
        "file": "src/containers/chatbot/common/index.less",
        "lines": 338
      },
      {
        "file": "src/containers/chatbot/history.js",
        "lines": 321
      },
      {
        "file": "src/containers/chatbot/common/table/TempTable.js",
        "lines": 288
      },
      {
        "file": "src/containers/chatbot/common/table/WorkOrderTable.js",
        "lines": 234
      },
      {
        "file": "src/containers/chatbot/CACHE_FEATURE.md",
        "lines": 228
      },
      {
        "file": "src/containers/chatbot/common/echart/LineChart.js",
        "lines": 181
      },
      {
        "file": "src/containers/chatbot/history.less",
        "lines": 116
      },
      {
        "file": "src/containers/chatbot/QASharing.js",
        "lines": 105
      },
      {
        "file": "src/containers/chatbot/common/table/index.less",
        "lines": 101
      },
      {
        "file": "src/containers/chatbot/ai-icon.png",
        "lines": 99
      },
      {
        "file": "src/containers/chatbot/common/echart/index.less",
        "lines": 78
      },
      {
        "file": "src/containers/chatbot/common/list/index.less",
        "lines": 72
      },
      {
        "file": "src/containers/chatbot/common/list/AssetList.js",
        "lines": 66
      },
      {
        "file": "src/containers/chatbot/common/chatStream.js",
        "lines": 45
      },
      {
        "file": "src/containers/chatbot/context/index.jsx",
        "lines": 34
      },
      {
        "file": "src/containers/chatbot/common/ComponentsWidget.js",
        "lines": 31
      },
      {
        "file": "src/containers/chatbot/common/componentsWidget.less",
        "lines": 21
      },
      {
        "file": "src/containers/chatbot/common/shareDom2Img.js",
        "lines": 20
      }
    ],
    "confidence": 0.35
  },
  {
    "key": "hc-apm-mobile::src/containers/departmentSeconded",
    "label": "departmentSeconded",
    "name": "src/containers/departmentSeconded",
    "page": {
      "path": "/departmentseconded",
      "rawPath": "/departmentseconded",
      "name": "departmentSeconded",
      "kind": "other",
      "dir": "src/containers/departmentSeconded",
      "from": "dir",
      "content": null
    },
    "modules": [
      {
        "name": "departmentSeconded",
        "label": "departmentSeconded",
        "dir": "src/containers/departmentSeconded",
        "type": "功能目录",
        "file": "src/containers/departmentSeconded/SecondedDetail.js",
        "lines": 722,
        "fileCount": 4,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 28,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "eventsState_role",
            "eventsState_signatureId",
            "default"
          ],
          "imports": [
            "react",
            "react-redux",
            "moment",
            "antd",
            "react-weui",
            "react-router",
            "@components",
            "@constants"
          ],
          "elements": [
            "APMList"
          ],
          "props": [
            "router"
          ],
          "state": [
            "navbar",
            "searchValue",
            "config",
            "queryKeyValue"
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
              "file": "src/containers/departmentSeconded/SecondedDetail.js",
              "lines": 722
            },
            {
              "file": "src/containers/departmentSeconded/SecondmentDetail.js",
              "lines": 409
            },
            {
              "file": "src/containers/departmentSeconded/SecondmentList.js",
              "lines": 198
            },
            {
              "file": "src/containers/departmentSeconded/SecondedList.js",
              "lines": 94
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
        "label": "设备名称"
      },
      {
        "key": "departNum",
        "label": "设备编号"
      },
      {
        "key": "serialNum",
        "label": "序列号"
      },
      {
        "key": "qrCode",
        "label": "二维码"
      },
      {
        "key": "lendDeptName",
        "label": "所属科室"
      },
      {
        "key": "borrowedStatus",
        "label": "设备调剂状态"
      },
      {
        "key": "borrowDeptName",
        "label": "借入科室"
      },
      {
        "key": "applicantName",
        "label": "借用人"
      }
    ],
    "fields": [
      {
        "key": "name",
        "label": "设备名称",
        "type": "input"
      },
      {
        "key": "departNum",
        "label": "设备编号",
        "type": "input"
      },
      {
        "key": "serialNum",
        "label": "序列号",
        "type": "input"
      },
      {
        "key": "qrCode",
        "label": "二维码",
        "type": "input"
      },
      {
        "key": "lendDeptName",
        "label": "所属科室",
        "type": "input"
      },
      {
        "key": "borrowedStatus",
        "label": "设备调剂状态",
        "type": "input"
      },
      {
        "key": "borrowDeptName",
        "label": "借入科室",
        "type": "input"
      },
      {
        "key": "applicantName",
        "label": "借用人",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "name",
        "label": "设备名称",
        "type": "input"
      },
      {
        "key": "departNum",
        "label": "设备编号",
        "type": "input"
      },
      {
        "key": "serialNum",
        "label": "序列号",
        "type": "input"
      },
      {
        "key": "qrCode",
        "label": "二维码",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "hc-apm-mobile::src/containers/departmentSeconded#0",
        "name": "示例用户 B",
        "departNum": "设备-4734",
        "serialNum": "162",
        "qrCode": "二维码-31",
        "lendDeptName": "示例用户 A",
        "borrowedStatus": "待处理",
        "borrowDeptName": "示例用户 C",
        "applicantName": "示例用户 C",
        "applicantTel": "联系方式-98",
        "needSpareParts": "是否需要附件-26",
        "billingBeginTime": "6月23日",
        "billingStandards": "计费标准-64",
        "billingTimeStr": "10月3日",
        "cost": "当前借出费用-48",
        "sparePartsRemark": "附件备注-84",
        "applyTime": "12月17日",
        "remark": "备注-83",
        "billingEndTime": "2月23日",
        "isRepair": "是否维修-64",
        "emergencyContactName": "示例用户 A",
        "emergencyContactTel": "紧急联系方式-91",
        "functionType": "设备型号-79",
        "assetGroup": "设备分类-40",
        "assetDeptName": "示例用户 C",
        "assetName": "示例用户 A",
        "status": "待处理",
        "outDeptName": "示例用户 A",
        "inDeptName": "示例用户 C"
      },
      {
        "__id": "hc-apm-mobile::src/containers/departmentSeconded#1",
        "name": "示例用户 A",
        "departNum": "设备-1516",
        "serialNum": "723",
        "qrCode": "二维码-54",
        "lendDeptName": "示例用户 C",
        "borrowedStatus": "正常",
        "borrowDeptName": "示例用户 A",
        "applicantName": "示例用户 C",
        "applicantTel": "联系方式-11",
        "needSpareParts": "是否需要附件-31",
        "billingBeginTime": "11月10日",
        "billingStandards": "计费标准-89",
        "billingTimeStr": "3月6日",
        "cost": "当前借出费用-71",
        "sparePartsRemark": "附件备注-49",
        "applyTime": "3月6日",
        "remark": "备注-66",
        "billingEndTime": "3月10日",
        "isRepair": "是否维修-37",
        "emergencyContactName": "示例用户 C",
        "emergencyContactTel": "紧急联系方式-44",
        "functionType": "设备型号-90",
        "assetGroup": "设备分类-61",
        "assetDeptName": "示例用户 A",
        "assetName": "示例用户 B",
        "status": "正常",
        "outDeptName": "示例用户 A",
        "inDeptName": "示例用户 A"
      },
      {
        "__id": "hc-apm-mobile::src/containers/departmentSeconded#2",
        "name": "示例用户 B",
        "departNum": "设备-2884",
        "serialNum": "768",
        "qrCode": "二维码-25",
        "lendDeptName": "示例用户 C",
        "borrowedStatus": "异常",
        "borrowDeptName": "示例用户 B",
        "applicantName": "示例用户 A",
        "applicantTel": "联系方式-26",
        "needSpareParts": "是否需要附件-54",
        "billingBeginTime": "8月25日",
        "billingStandards": "计费标准-16",
        "billingTimeStr": "8月9日",
        "cost": "当前借出费用-74",
        "sparePartsRemark": "附件备注-22",
        "applyTime": "2月11日",
        "remark": "备注-81",
        "billingEndTime": "8月25日",
        "isRepair": "是否维修-28",
        "emergencyContactName": "示例用户 C",
        "emergencyContactTel": "紧急联系方式-53",
        "functionType": "设备型号-13",
        "assetGroup": "设备分类-66",
        "assetDeptName": "示例用户 C",
        "assetName": "示例用户 B",
        "status": "异常",
        "outDeptName": "示例用户 A",
        "inDeptName": "示例用户 A"
      },
      {
        "__id": "hc-apm-mobile::src/containers/departmentSeconded#3",
        "name": "示例用户 B",
        "departNum": "设备-8432",
        "serialNum": "97",
        "qrCode": "二维码-68",
        "lendDeptName": "示例用户 B",
        "borrowedStatus": "已离线",
        "borrowDeptName": "示例用户 B",
        "applicantName": "示例用户 A",
        "applicantTel": "联系方式-29",
        "needSpareParts": "是否需要附件-33",
        "billingBeginTime": "9月28日",
        "billingStandards": "计费标准-95",
        "billingTimeStr": "9月20日",
        "cost": "当前借出费用-55",
        "sparePartsRemark": "附件备注-79",
        "applyTime": "1月4日",
        "remark": "备注-60",
        "billingEndTime": "1月24日",
        "isRepair": "是否维修-55",
        "emergencyContactName": "示例用户 A",
        "emergencyContactTel": "紧急联系方式-88",
        "functionType": "设备型号-62",
        "assetGroup": "设备分类-13",
        "assetDeptName": "示例用户 B",
        "assetName": "示例用户 B",
        "status": "已离线",
        "outDeptName": "示例用户 B",
        "inDeptName": "示例用户 A"
      },
      {
        "__id": "hc-apm-mobile::src/containers/departmentSeconded#4",
        "name": "示例用户 A",
        "departNum": "设备-7102",
        "serialNum": "274",
        "qrCode": "二维码-87",
        "lendDeptName": "示例用户 C",
        "borrowedStatus": "待处理",
        "borrowDeptName": "示例用户 B",
        "applicantName": "示例用户 A",
        "applicantTel": "联系方式-40",
        "needSpareParts": "是否需要附件-62",
        "billingBeginTime": "2月3日",
        "billingStandards": "计费标准-70",
        "billingTimeStr": "2月19日",
        "cost": "当前借出费用-88",
        "sparePartsRemark": "附件备注-72",
        "applyTime": "12月5日",
        "remark": "备注-53",
        "billingEndTime": "10月27日",
        "isRepair": "是否维修-68",
        "emergencyContactName": "示例用户 A",
        "emergencyContactTel": "紧急联系方式-21",
        "functionType": "设备型号-15",
        "assetGroup": "设备分类-14",
        "assetDeptName": "示例用户 A",
        "assetName": "示例用户 B",
        "status": "待处理",
        "outDeptName": "示例用户 C",
        "inDeptName": "示例用户 C"
      },
      {
        "__id": "hc-apm-mobile::src/containers/departmentSeconded#5",
        "name": "示例用户 C",
        "departNum": "设备-5113",
        "serialNum": "779",
        "qrCode": "二维码-70",
        "lendDeptName": "示例用户 A",
        "borrowedStatus": "正常",
        "borrowDeptName": "示例用户 C",
        "applicantName": "示例用户 C",
        "applicantTel": "联系方式-93",
        "needSpareParts": "是否需要附件-65",
        "billingBeginTime": "3月2日",
        "billingStandards": "计费标准-51",
        "billingTimeStr": "7月2日",
        "cost": "当前借出费用-11",
        "sparePartsRemark": "附件备注-39",
        "applyTime": "11月6日",
        "remark": "备注-76",
        "billingEndTime": "3月10日",
        "isRepair": "是否维修-11",
        "emergencyContactName": "示例用户 C",
        "emergencyContactTel": "紧急联系方式-68",
        "functionType": "设备型号-74",
        "assetGroup": "设备分类-79",
        "assetDeptName": "示例用户 C",
        "assetName": "示例用户 C",
        "status": "正常",
        "outDeptName": "示例用户 C",
        "inDeptName": "示例用户 C"
      },
      {
        "__id": "hc-apm-mobile::src/containers/departmentSeconded#6",
        "name": "示例用户 B",
        "departNum": "设备-3604",
        "serialNum": "104",
        "qrCode": "二维码-51",
        "lendDeptName": "示例用户 B",
        "borrowedStatus": "异常",
        "borrowDeptName": "示例用户 A",
        "applicantName": "示例用户 B",
        "applicantTel": "联系方式-78",
        "needSpareParts": "是否需要附件-78",
        "billingBeginTime": "8月13日",
        "billingStandards": "计费标准-36",
        "billingTimeStr": "12月25日",
        "cost": "当前借出费用-28",
        "sparePartsRemark": "附件备注-42",
        "applyTime": "10月11日",
        "remark": "备注-55",
        "billingEndTime": "4月25日",
        "isRepair": "是否维修-24",
        "emergencyContactName": "示例用户 C",
        "emergencyContactTel": "紧急联系方式-85",
        "functionType": "设备型号-81",
        "assetGroup": "设备分类-14",
        "assetDeptName": "示例用户 B",
        "assetName": "示例用户 A",
        "status": "异常",
        "outDeptName": "示例用户 C",
        "inDeptName": "示例用户 C"
      },
      {
        "__id": "hc-apm-mobile::src/containers/departmentSeconded#7",
        "name": "示例用户 C",
        "departNum": "设备-7669",
        "serialNum": "181",
        "qrCode": "二维码-88",
        "lendDeptName": "示例用户 C",
        "borrowedStatus": "已离线",
        "borrowDeptName": "示例用户 B",
        "applicantName": "示例用户 C",
        "applicantTel": "联系方式-23",
        "needSpareParts": "是否需要附件-73",
        "billingBeginTime": "5月8日",
        "billingStandards": "计费标准-67",
        "billingTimeStr": "1月24日",
        "cost": "当前借出费用-79",
        "sparePartsRemark": "附件备注-61",
        "applyTime": "1月16日",
        "remark": "备注-52",
        "billingEndTime": "1月16日",
        "isRepair": "是否维修-41",
        "emergencyContactName": "示例用户 B",
        "emergencyContactTel": "紧急联系方式-50",
        "functionType": "设备型号-32",
        "assetGroup": "设备分类-81",
        "assetDeptName": "示例用户 B",
        "assetName": "示例用户 B",
        "status": "已离线",
        "outDeptName": "示例用户 B",
        "inDeptName": "示例用户 A"
      }
    ],
    "profile": {
      "exports": [
        "eventsState_role",
        "eventsState_signatureId",
        "default"
      ],
      "imports": [
        "react",
        "react-redux",
        "moment",
        "antd",
        "react-weui",
        "react-router",
        "@components",
        "@constants"
      ],
      "elements": [
        "APMList"
      ],
      "props": [
        "router"
      ],
      "state": [
        "navbar",
        "searchValue",
        "config",
        "queryKeyValue"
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
        "file": "src/containers/departmentSeconded/SecondedDetail.js",
        "lines": 722
      },
      {
        "file": "src/containers/departmentSeconded/SecondmentDetail.js",
        "lines": 409
      },
      {
        "file": "src/containers/departmentSeconded/SecondmentList.js",
        "lines": 198
      },
      {
        "file": "src/containers/departmentSeconded/SecondedList.js",
        "lines": 94
      }
    ],
    "confidence": 0.35
  },
  {
    "key": "hc-apm-mobile::src/containers/gamePlan",
    "label": "gamePlan",
    "name": "src/containers/gamePlan",
    "page": {
      "path": "/gameplan",
      "rawPath": "/gameplan",
      "name": "gamePlan",
      "kind": "other",
      "dir": "src/containers/gamePlan",
      "from": "dir",
      "content": null
    },
    "modules": [
      {
        "name": "gamePlan",
        "label": "gamePlan",
        "dir": "src/containers/gamePlan",
        "type": "功能目录",
        "file": "src/containers/gamePlan/channel/index.js",
        "lines": 26,
        "fileCount": 7,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.75,
        "columnCount": 18,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "List",
            "default"
          ],
          "imports": [
            "react",
            "react-redux",
            "antd",
            "react-weui",
            "antd-mobile"
          ],
          "elements": [
            "List",
            "Option",
            "Gallery"
          ],
          "props": [
            "router",
            "myself",
            "children",
            "location",
            "params",
            "item",
            "module",
            "items"
          ],
          "state": [
            "regions",
            "hospitals",
            "usSegments",
            "productNames",
            "able",
            "objectId",
            "show",
            "visibleSelect",
            "visibleCare",
            "flag",
            "obj",
            "cur",
            "careList",
            "levelList",
            "ibu",
            "visibleIbu",
            "ibuOffer",
            "options",
            "equips",
            "wins",
            "hospitalName",
            "list",
            "total",
            "loading"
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
              "file": "src/containers/gamePlan/detail.js",
              "lines": 473
            },
            {
              "file": "src/containers/gamePlan/businessOpportunity/edit.js",
              "lines": 408
            },
            {
              "file": "src/containers/gamePlan/list.js",
              "lines": 203
            },
            {
              "file": "src/containers/gamePlan/usIbs.js",
              "lines": 197
            },
            {
              "file": "src/containers/gamePlan/detail.less",
              "lines": 194
            },
            {
              "file": "src/containers/gamePlan/partsQuery.js",
              "lines": 192
            },
            {
              "file": "src/containers/gamePlan/businessOpportunity/list.js",
              "lines": 173
            },
            {
              "file": "src/containers/gamePlan/mvs.js",
              "lines": 162
            },
            {
              "file": "src/containers/gamePlan/components/ItemDetail.js",
              "lines": 156
            },
            {
              "file": "src/containers/gamePlan/usOption.js",
              "lines": 151
            },
            {
              "file": "src/containers/gamePlan/sv/process.js",
              "lines": 148
            },
            {
              "file": "src/containers/gamePlan/ans.js",
              "lines": 143
            },
            {
              "file": "src/containers/gamePlan/coil.js",
              "lines": 122
            },
            {
              "file": "src/containers/gamePlan/sv/search.js",
              "lines": 115
            },
            {
              "file": "src/containers/gamePlan/list.less",
              "lines": 114
            },
            {
              "file": "src/containers/gamePlan/components/tags.js",
              "lines": 106
            },
            {
              "file": "src/containers/gamePlan/salesPlan.less",
              "lines": 101
            },
            {
              "file": "src/containers/gamePlan/probeSearch.js",
              "lines": 100
            },
            {
              "file": "src/containers/gamePlan/mrIbs.js",
              "lines": 94
            },
            {
              "file": "src/containers/gamePlan/sv/detail.js",
              "lines": 92
            },
            {
              "file": "src/containers/gamePlan/spareParts.js",
              "lines": 90
            },
            {
              "file": "src/containers/gamePlan/probe.js",
              "lines": 85
            },
            {
              "file": "src/containers/gamePlan/probeSearchResult.js",
              "lines": 84
            },
            {
              "file": "src/containers/gamePlan/sv/team.js",
              "lines": 82
            },
            {
              "file": "src/containers/gamePlan/components/itemDetail.less",
              "lines": 80
            },
            {
              "file": "src/containers/gamePlan/sv/equipments.js",
              "lines": 74
            },
            {
              "file": "src/containers/gamePlan/coil.less",
              "lines": 73
            },
            {
              "file": "src/containers/gamePlan/businessOpportunity/list.less",
              "lines": 67
            },
            {
              "file": "src/containers/gamePlan/spareParts.less",
              "lines": 61
            },
            {
              "file": "src/containers/gamePlan/businessOpportunity/storeup.js",
              "lines": 59
            },
            {
              "file": "src/containers/gamePlan/components/picCarousel.js",
              "lines": 56
            },
            {
              "file": "src/containers/gamePlan/salesPlan.js",
              "lines": 54
            },
            {
              "file": "src/containers/gamePlan/ansResult.js",
              "lines": 53
            },
            {
              "file": "src/containers/gamePlan/businessOpportunity/detail.js",
              "lines": 44
            },
            {
              "file": "src/containers/gamePlan/sv/process.less",
              "lines": 44
            },
            {
              "file": "src/containers/gamePlan/usOptionPic.js",
              "lines": 44
            },
            {
              "file": "src/containers/gamePlan/ibs.js",
              "lines": 41
            },
            {
              "file": "src/containers/gamePlan/sv/hospitals.js",
              "lines": 37
            },
            {
              "file": "src/containers/gamePlan/salesPlanShell.js",
              "lines": 35
            },
            {
              "file": "src/containers/gamePlan/usOption.less",
              "lines": 35
            }
          ]
        }
      },
      {
        "name": "ItemDetail",
        "label": "详情页",
        "dir": "src/containers/gamePlan/components/ItemDetail.js",
        "type": "自研组件",
        "file": "src/containers/gamePlan/components/ItemDetail.js",
        "lines": 156,
        "fileCount": 1,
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
            "antd-mobile"
          ],
          "elements": [
            "Item",
            "Icon"
          ],
          "props": [
            "data"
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
      }
    ],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "province",
        "label": "省市"
      },
      {
        "key": "hospitalName",
        "label": "医院"
      },
      {
        "key": "usSegment",
        "label": "US Segment"
      },
      {
        "key": "productName",
        "label": "PRODUCT NAME"
      },
      {
        "key": "campaignNum",
        "label": "发布文号"
      },
      {
        "key": "campaignStartDate",
        "label": "发布日期"
      },
      {
        "key": "campaignEndDate",
        "label": "截止日期"
      },
      {
        "key": "contractNo",
        "label": "合同编号"
      }
    ],
    "fields": [
      {
        "key": "province",
        "label": "省市",
        "type": "input"
      },
      {
        "key": "hospitalName",
        "label": "医院",
        "type": "input"
      },
      {
        "key": "usSegment",
        "label": "US Segment",
        "type": "input"
      },
      {
        "key": "productName",
        "label": "PRODUCT NAME",
        "type": "input"
      },
      {
        "key": "campaignNum",
        "label": "发布文号",
        "type": "input"
      },
      {
        "key": "campaignStartDate",
        "label": "发布日期",
        "type": "input"
      },
      {
        "key": "campaignEndDate",
        "label": "截止日期",
        "type": "input"
      },
      {
        "key": "contractNo",
        "label": "合同编号",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "province",
        "label": "省市",
        "type": "input"
      },
      {
        "key": "hospitalName",
        "label": "医院",
        "type": "input"
      },
      {
        "key": "usSegment",
        "label": "US Segment",
        "type": "input"
      },
      {
        "key": "productName",
        "label": "PRODUCT NAME",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [
      {
        "label": "待评"
      }
    ],
    "rows": [
      {
        "__id": "hc-apm-mobile::src/containers/gamePlan#0",
        "province": "省市-91",
        "hospitalName": "示例用户 C",
        "usSegment": "US Segment-50",
        "productName": "示例用户 A",
        "campaignNum": "750",
        "campaignStartDate": "1月8日",
        "campaignEndDate": "8月9日",
        "contractNo": "合同-8709",
        "overdueQuarter": "过期季度-33",
        "totalContractNumber": "899",
        "actualContractNumber": "329",
        "availableNum": "725",
        "tubeInstallationDate": "7月22日",
        "dailyPatientVolume": "病人量-75",
        "tuiContract": "TUI合同-11",
        "tuiEndDate": "2月3日",
        "tubeType": "球管类型-79",
        "tubeItem": "球管货号-26"
      },
      {
        "__id": "hc-apm-mobile::src/containers/gamePlan#1",
        "province": "省市-52",
        "hospitalName": "示例用户 B",
        "usSegment": "US Segment-99",
        "productName": "示例用户 B",
        "campaignNum": "151",
        "campaignStartDate": "2月3日",
        "campaignEndDate": "3月6日",
        "contractNo": "合同-9770",
        "overdueQuarter": "过期季度-62",
        "totalContractNumber": "930",
        "actualContractNumber": "722",
        "availableNum": "182",
        "tubeInstallationDate": "6月27日",
        "dailyPatientVolume": "病人量-36",
        "tuiContract": "TUI合同-26",
        "tuiEndDate": "3月22日",
        "tubeType": "球管类型-60",
        "tubeItem": "球管货号-57"
      },
      {
        "__id": "hc-apm-mobile::src/containers/gamePlan#2",
        "province": "省市-67",
        "hospitalName": "示例用户 B",
        "usSegment": "US Segment-12",
        "productName": "示例用户 A",
        "campaignNum": "912",
        "campaignStartDate": "11月22日",
        "campaignEndDate": "6月3日",
        "contractNo": "合同-3461",
        "overdueQuarter": "过期季度-75",
        "totalContractNumber": "197",
        "actualContractNumber": "579",
        "availableNum": "631",
        "tubeInstallationDate": "9月20日",
        "dailyPatientVolume": "病人量-77",
        "tuiContract": "TUI合同-23",
        "tuiEndDate": "8月5日",
        "tubeType": "球管类型-33",
        "tubeItem": "球管货号-36"
      },
      {
        "__id": "hc-apm-mobile::src/containers/gamePlan#3",
        "province": "省市-86",
        "hospitalName": "示例用户 A",
        "usSegment": "US Segment-71",
        "productName": "示例用户 C",
        "campaignNum": "369",
        "campaignStartDate": "8月25日",
        "campaignEndDate": "9月16日",
        "contractNo": "合同-3981",
        "overdueQuarter": "过期季度-28",
        "totalContractNumber": "284",
        "actualContractNumber": "764",
        "availableNum": "292",
        "tubeInstallationDate": "8月17日",
        "dailyPatientVolume": "病人量-32",
        "tuiContract": "TUI合同-16",
        "tuiEndDate": "1月24日",
        "tubeType": "球管类型-90",
        "tubeItem": "球管货号-51"
      },
      {
        "__id": "hc-apm-mobile::src/containers/gamePlan#4",
        "province": "省市-67",
        "hospitalName": "示例用户 B",
        "usSegment": "US Segment-28",
        "productName": "示例用户 A",
        "campaignNum": "234",
        "campaignStartDate": "9月8日",
        "campaignEndDate": "12月5日",
        "contractNo": "合同-7298",
        "overdueQuarter": "过期季度-95",
        "totalContractNumber": "87",
        "actualContractNumber": "37",
        "availableNum": "705",
        "tubeInstallationDate": "11月26日",
        "dailyPatientVolume": "病人量-77",
        "tuiContract": "TUI合同-59",
        "tuiEndDate": "10月7日",
        "tubeType": "球管类型-75",
        "tubeItem": "球管货号-68"
      },
      {
        "__id": "hc-apm-mobile::src/containers/gamePlan#5",
        "province": "省市-72",
        "hospitalName": "示例用户 A",
        "usSegment": "US Segment-93",
        "productName": "示例用户 B",
        "campaignNum": "607",
        "campaignStartDate": "2月23日",
        "campaignEndDate": "11月2日",
        "contractNo": "合同-2838",
        "overdueQuarter": "过期季度-44",
        "totalContractNumber": "386",
        "actualContractNumber": "798",
        "availableNum": "638",
        "tubeInstallationDate": "6月23日",
        "dailyPatientVolume": "病人量-92",
        "tuiContract": "TUI合同-60",
        "tuiEndDate": "3月10日",
        "tubeType": "球管类型-38",
        "tubeItem": "球管货号-49"
      },
      {
        "__id": "hc-apm-mobile::src/containers/gamePlan#6",
        "province": "省市-71",
        "hospitalName": "示例用户 A",
        "usSegment": "US Segment-88",
        "productName": "示例用户 C",
        "campaignNum": "60",
        "campaignStartDate": "11月14日",
        "campaignEndDate": "10月27日",
        "contractNo": "合同-8038",
        "overdueQuarter": "过期季度-23",
        "totalContractNumber": "625",
        "actualContractNumber": "671",
        "availableNum": "491",
        "tubeInstallationDate": "9月12日",
        "dailyPatientVolume": "病人量-67",
        "tuiContract": "TUI合同-47",
        "tuiEndDate": "8月25日",
        "tubeType": "球管类型-49",
        "tubeItem": "球管货号-50"
      },
      {
        "__id": "hc-apm-mobile::src/containers/gamePlan#7",
        "province": "省市-86",
        "hospitalName": "示例用户 A",
        "usSegment": "US Segment-61",
        "productName": "示例用户 B",
        "campaignNum": "37",
        "campaignStartDate": "4月13日",
        "campaignEndDate": "1月4日",
        "contractNo": "合同-8458",
        "overdueQuarter": "过期季度-68",
        "totalContractNumber": "840",
        "actualContractNumber": "524",
        "availableNum": "556",
        "tubeInstallationDate": "12月17日",
        "dailyPatientVolume": "病人量-46",
        "tuiContract": "TUI合同-80",
        "tuiEndDate": "1月24日",
        "tubeType": "球管类型-92",
        "tubeItem": "球管货号-13"
      }
    ],
    "profile": {
      "exports": [
        "List",
        "default"
      ],
      "imports": [
        "react",
        "react-redux",
        "antd",
        "react-weui",
        "antd-mobile"
      ],
      "elements": [
        "List",
        "Option",
        "Gallery",
        "Item",
        "Icon"
      ],
      "props": [
        "router",
        "myself",
        "children",
        "location",
        "params",
        "item",
        "module",
        "items",
        "data"
      ],
      "state": [
        "regions",
        "hospitals",
        "usSegments",
        "productNames",
        "able",
        "objectId",
        "show",
        "visibleSelect",
        "visibleCare",
        "flag",
        "obj",
        "cur",
        "careList",
        "levelList",
        "ibu",
        "visibleIbu",
        "ibuOffer",
        "options",
        "equips",
        "wins",
        "hospitalName",
        "list",
        "total",
        "loading"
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
        "file": "src/containers/gamePlan/detail.js",
        "lines": 473
      },
      {
        "file": "src/containers/gamePlan/businessOpportunity/edit.js",
        "lines": 408
      },
      {
        "file": "src/containers/gamePlan/list.js",
        "lines": 203
      },
      {
        "file": "src/containers/gamePlan/usIbs.js",
        "lines": 197
      },
      {
        "file": "src/containers/gamePlan/detail.less",
        "lines": 194
      },
      {
        "file": "src/containers/gamePlan/partsQuery.js",
        "lines": 192
      },
      {
        "file": "src/containers/gamePlan/businessOpportunity/list.js",
        "lines": 173
      },
      {
        "file": "src/containers/gamePlan/mvs.js",
        "lines": 162
      },
      {
        "file": "src/containers/gamePlan/components/ItemDetail.js",
        "lines": 156
      },
      {
        "file": "src/containers/gamePlan/usOption.js",
        "lines": 151
      },
      {
        "file": "src/containers/gamePlan/sv/process.js",
        "lines": 148
      },
      {
        "file": "src/containers/gamePlan/ans.js",
        "lines": 143
      },
      {
        "file": "src/containers/gamePlan/coil.js",
        "lines": 122
      },
      {
        "file": "src/containers/gamePlan/sv/search.js",
        "lines": 115
      },
      {
        "file": "src/containers/gamePlan/list.less",
        "lines": 114
      },
      {
        "file": "src/containers/gamePlan/components/tags.js",
        "lines": 106
      },
      {
        "file": "src/containers/gamePlan/salesPlan.less",
        "lines": 101
      },
      {
        "file": "src/containers/gamePlan/probeSearch.js",
        "lines": 100
      },
      {
        "file": "src/containers/gamePlan/mrIbs.js",
        "lines": 94
      },
      {
        "file": "src/containers/gamePlan/sv/detail.js",
        "lines": 92
      },
      {
        "file": "src/containers/gamePlan/spareParts.js",
        "lines": 90
      },
      {
        "file": "src/containers/gamePlan/probe.js",
        "lines": 85
      },
      {
        "file": "src/containers/gamePlan/probeSearchResult.js",
        "lines": 84
      },
      {
        "file": "src/containers/gamePlan/sv/team.js",
        "lines": 82
      },
      {
        "file": "src/containers/gamePlan/components/itemDetail.less",
        "lines": 80
      },
      {
        "file": "src/containers/gamePlan/sv/equipments.js",
        "lines": 74
      },
      {
        "file": "src/containers/gamePlan/coil.less",
        "lines": 73
      },
      {
        "file": "src/containers/gamePlan/businessOpportunity/list.less",
        "lines": 67
      },
      {
        "file": "src/containers/gamePlan/spareParts.less",
        "lines": 61
      },
      {
        "file": "src/containers/gamePlan/businessOpportunity/storeup.js",
        "lines": 59
      },
      {
        "file": "src/containers/gamePlan/components/picCarousel.js",
        "lines": 56
      },
      {
        "file": "src/containers/gamePlan/salesPlan.js",
        "lines": 54
      },
      {
        "file": "src/containers/gamePlan/ansResult.js",
        "lines": 53
      },
      {
        "file": "src/containers/gamePlan/businessOpportunity/detail.js",
        "lines": 44
      },
      {
        "file": "src/containers/gamePlan/sv/process.less",
        "lines": 44
      },
      {
        "file": "src/containers/gamePlan/usOptionPic.js",
        "lines": 44
      },
      {
        "file": "src/containers/gamePlan/ibs.js",
        "lines": 41
      },
      {
        "file": "src/containers/gamePlan/sv/hospitals.js",
        "lines": 37
      },
      {
        "file": "src/containers/gamePlan/salesPlanShell.js",
        "lines": 35
      },
      {
        "file": "src/containers/gamePlan/usOption.less",
        "lines": 35
      }
    ],
    "confidence": 0.38
  },
  {
    "key": "hc-apm-mobile::src/containers/inspection",
    "label": "InspectionList",
    "name": "src/containers/inspection",
    "page": {
      "path": "/wx/inspection/create",
      "rawPath": "/wx/inspection/create/:uid",
      "name": "InspectionList",
      "kind": "form",
      "dir": "src/containers/inspection",
      "from": "route",
      "content": {
        "labels": [],
        "stateKeys": [],
        "actions": [],
        "enums": [],
        "actionFns": [],
        "components": [
          {
            "name": "InspectionList",
            "from": "./InspectionList"
          },
          {
            "name": "InspectionDetail",
            "from": "./InspectionDetail"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "inspection",
        "label": "测试",
        "dir": "src/containers/inspection",
        "type": "功能目录",
        "file": "src/containers/inspection/index.js",
        "lines": 8,
        "fileCount": 4,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 13,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "default",
            "InspectionList",
            "InspectionDetail"
          ],
          "imports": [
            "react",
            "react-redux",
            "redux",
            "react-weui",
            "@constants",
            "@components",
            "moment",
            "antd"
          ],
          "elements": [
            "FormCell",
            "CellBody",
            "CellFooter",
            "CellHeader",
            "Preview",
            "List"
          ],
          "props": [
            "params",
            "router",
            "configItem",
            "location",
            "id",
            "defaultValue"
          ],
          "state": [
            "defaultValue",
            "typeOptions",
            "checkItemOptions",
            "checkCompanyHistory"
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
              "file": "src/containers/inspection/InspectionDetail.js",
              "lines": 426
            },
            {
              "file": "src/containers/inspection/InspectionCreate.js",
              "lines": 125
            },
            {
              "file": "src/containers/inspection/InspectionList.js",
              "lines": 46
            },
            {
              "file": "src/containers/inspection/index.js",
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
        "key": "currentStatus",
        "label": "当前状态"
      },
      {
        "key": "plannedMeasuringDate",
        "label": "计划计量日期"
      },
      {
        "key": "measureGrade",
        "label": "计量等级"
      },
      {
        "key": "measuringItemCategory",
        "label": "计量类别"
      },
      {
        "key": "department",
        "label": "所在科室"
      },
      {
        "key": "duration",
        "label": "有效期"
      },
      {
        "key": "validDateTo",
        "label": "下次计量日期"
      },
      {
        "key": "comments",
        "label": "备注"
      }
    ],
    "fields": [
      {
        "key": "currentStatus",
        "label": "当前状态",
        "type": "input"
      },
      {
        "key": "plannedMeasuringDate",
        "label": "计划计量日期",
        "type": "input"
      },
      {
        "key": "measureGrade",
        "label": "计量等级",
        "type": "input"
      },
      {
        "key": "measuringItemCategory",
        "label": "计量类别",
        "type": "input"
      },
      {
        "key": "department",
        "label": "所在科室",
        "type": "input"
      },
      {
        "key": "duration",
        "label": "有效期",
        "type": "input"
      },
      {
        "key": "validDateTo",
        "label": "下次计量日期",
        "type": "input"
      },
      {
        "key": "comments",
        "label": "备注",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "currentStatus",
        "label": "当前状态",
        "type": "input"
      },
      {
        "key": "plannedMeasuringDate",
        "label": "计划计量日期",
        "type": "input"
      },
      {
        "key": "measureGrade",
        "label": "计量等级",
        "type": "input"
      },
      {
        "key": "measuringItemCategory",
        "label": "计量类别",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "hc-apm-mobile::src/containers/inspection#0",
        "currentStatus": "异常",
        "plannedMeasuringDate": "9月24日",
        "measureGrade": "计量等级-25",
        "measuringItemCategory": "计量类别-76",
        "department": "示例分中心",
        "duration": "有效期-66",
        "validDateTo": "7月22日",
        "comments": "备注-88",
        "attachment": "计量证书资料-95",
        "planTime": "10月3日",
        "startTime": "9月12日",
        "endTime": "4月25日",
        "manHours": "所花工时-43"
      },
      {
        "__id": "hc-apm-mobile::src/containers/inspection#1",
        "currentStatus": "正常",
        "plannedMeasuringDate": "8月17日",
        "measureGrade": "计量等级-82",
        "measuringItemCategory": "计量类别-85",
        "department": "示例中心",
        "duration": "有效期-55",
        "validDateTo": "12月25日",
        "comments": "备注-57",
        "attachment": "计量证书资料-64",
        "planTime": "3月26日",
        "startTime": "6月7日",
        "endTime": "7月2日",
        "manHours": "所花工时-10"
      },
      {
        "__id": "hc-apm-mobile::src/containers/inspection#2",
        "currentStatus": "待处理",
        "plannedMeasuringDate": "7月26日",
        "measureGrade": "计量等级-77",
        "measuringItemCategory": "计量类别-36",
        "department": "示例区域中心",
        "duration": "有效期-96",
        "validDateTo": "5月20日",
        "comments": "备注-30",
        "attachment": "计量证书资料-17",
        "planTime": "12月1日",
        "startTime": "11月10日",
        "endTime": "10月11日",
        "manHours": "所花工时-65"
      },
      {
        "__id": "hc-apm-mobile::src/containers/inspection#3",
        "currentStatus": "已离线",
        "plannedMeasuringDate": "6月3日",
        "measureGrade": "计量等级-36",
        "measuringItemCategory": "计量类别-67",
        "department": "示例分中心",
        "duration": "有效期-95",
        "validDateTo": "2月23日",
        "comments": "备注-51",
        "attachment": "计量证书资料-22",
        "planTime": "9月20日",
        "startTime": "12月1日",
        "endTime": "9月12日",
        "manHours": "所花工时-22"
      },
      {
        "__id": "hc-apm-mobile::src/containers/inspection#4",
        "currentStatus": "异常",
        "plannedMeasuringDate": "9月20日",
        "measureGrade": "计量等级-43",
        "measuringItemCategory": "计量类别-64",
        "department": "示例区域中心",
        "duration": "有效期-94",
        "validDateTo": "7月2日",
        "comments": "备注-38",
        "attachment": "计量证书资料-21",
        "planTime": "6月19日",
        "startTime": "9月24日",
        "endTime": "8月25日",
        "manHours": "所花工时-77"
      },
      {
        "__id": "hc-apm-mobile::src/containers/inspection#5",
        "currentStatus": "正常",
        "plannedMeasuringDate": "12月9日",
        "measureGrade": "计量等级-28",
        "measuringItemCategory": "计量类别-37",
        "department": "示例区域中心",
        "duration": "有效期-21",
        "validDateTo": "8月13日",
        "comments": "备注-93",
        "attachment": "计量证书资料-18",
        "planTime": "7月26日",
        "startTime": "2月23日",
        "endTime": "11月2日",
        "manHours": "所花工时-82"
      },
      {
        "__id": "hc-apm-mobile::src/containers/inspection#6",
        "currentStatus": "待处理",
        "plannedMeasuringDate": "11月2日",
        "measureGrade": "计量等级-99",
        "measuringItemCategory": "计量类别-48",
        "department": "示例中心",
        "duration": "有效期-50",
        "validDateTo": "5月24日",
        "comments": "备注-80",
        "attachment": "计量证书资料-45",
        "planTime": "8月21日",
        "startTime": "3月10日",
        "endTime": "2月11日",
        "manHours": "所花工时-89"
      },
      {
        "__id": "hc-apm-mobile::src/containers/inspection#7",
        "currentStatus": "已离线",
        "plannedMeasuringDate": "6月11日",
        "measureGrade": "计量等级-38",
        "measuringItemCategory": "计量类别-43",
        "department": "示例中心",
        "duration": "有效期-25",
        "validDateTo": "6月11日",
        "comments": "备注-33",
        "attachment": "计量证书资料-20",
        "planTime": "1月20日",
        "startTime": "4月13日",
        "endTime": "5月12日",
        "manHours": "所花工时-44"
      }
    ],
    "profile": {
      "exports": [
        "default",
        "InspectionList",
        "InspectionDetail"
      ],
      "imports": [
        "react",
        "react-redux",
        "redux",
        "react-weui",
        "@constants",
        "@components",
        "moment",
        "antd"
      ],
      "elements": [
        "FormCell",
        "CellBody",
        "CellFooter",
        "CellHeader",
        "Preview",
        "List"
      ],
      "props": [
        "params",
        "router",
        "configItem",
        "location",
        "id",
        "defaultValue"
      ],
      "state": [
        "defaultValue",
        "typeOptions",
        "checkItemOptions",
        "checkCompanyHistory"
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
        "file": "src/containers/inspection/InspectionDetail.js",
        "lines": 426
      },
      {
        "file": "src/containers/inspection/InspectionCreate.js",
        "lines": 125
      },
      {
        "file": "src/containers/inspection/InspectionList.js",
        "lines": 46
      },
      {
        "file": "src/containers/inspection/index.js",
        "lines": 8
      }
    ],
    "confidence": 0.35
  },
  {
    "key": "hc-apm-mobile::src/containers/inventory",
    "label": "inventory",
    "name": "src/containers/inventory",
    "page": {
      "path": "/inventory",
      "rawPath": "/inventory",
      "name": "inventory",
      "kind": "other",
      "dir": "src/containers/inventory",
      "from": "dir",
      "content": {
        "labels": [],
        "stateKeys": [],
        "actions": [],
        "enums": [],
        "actionFns": [],
        "components": [
          {
            "name": "NewInventoryOrder",
            "from": "./NewInventoryOrder"
          },
          {
            "name": "UndocumentedList",
            "from": "./UndocumentedList"
          },
          {
            "name": "UndocumentedDetail",
            "from": "./UndocumentedDetail"
          },
          {
            "name": "ScanToInventory",
            "from": "./ScanToInventory"
          },
          {
            "name": "InventoryList",
            "from": "./InventoryList"
          },
          {
            "name": "InventoryMain",
            "from": "./InventoryMain"
          },
          {
            "name": "InventoryOrder",
            "from": "./InventoryOrder"
          },
          {
            "name": "InventoryCheckList",
            "from": "./InventoryCheckList"
          },
          {
            "name": "InventoryOrderList",
            "from": "./InventoryOrderList"
          },
          {
            "name": "InventoryGroupList",
            "from": "./InventoryGroupList"
          },
          {
            "name": "CloseInventoryOrder",
            "from": "./CloseInventoryOrder"
          },
          {
            "name": "InventoryMode",
            "from": "./InventoryMode"
          },
          {
            "name": "OpenOrderList",
            "from": "./OpenOrderList"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "inventory",
        "label": "inventory",
        "dir": "src/containers/inventory",
        "type": "功能目录",
        "file": "src/containers/inventory/index.js",
        "lines": 30,
        "fileCount": 7,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.95,
        "columnCount": 15,
        "fieldCount": 1,
        "profile": {
          "exports": [
            "InventoryCheckList",
            "InventoryOrder",
            "InventoryMain",
            "InventoryList",
            "NewInventoryOrder",
            "UndocumentedList",
            "UndocumentedDetail",
            "ScanToInventory",
            "InventoryOrderList",
            "InventoryGroupList",
            "CloseInventoryOrder",
            "InventoryMode",
            "OpenOrderList"
          ],
          "imports": [
            "react",
            "react-weui",
            "react-router",
            "dva",
            "antd",
            "react-redux"
          ],
          "elements": [
            "APMList",
            "Modal",
            "FormCell",
            "CellHeader",
            "CellBody",
            "OneClickInventory",
            "DefalutSelect"
          ],
          "props": [
            "listQrCodeLib",
            "message",
            "onChange",
            "location",
            "getDeviceConfig",
            "deviceConfig",
            "params",
            "configItem",
            "query"
          ],
          "state": [
            "visible",
            "selectedValue",
            "apmListContent",
            "result",
            "showToast",
            "hasIssue",
            "originAsset",
            "asset",
            "loading",
            "editHint",
            "deptUserList",
            "items",
            "assetProps"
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
              "file": "src/containers/inventory/NewInventoryOrder.js",
              "lines": 402
            },
            {
              "file": "src/containers/inventory/InventoryCheckList.js",
              "lines": 359
            },
            {
              "file": "src/containers/inventory/ScanToInventory.js",
              "lines": 334
            },
            {
              "file": "src/containers/inventory/UndocumentedDetail.js",
              "lines": 283
            },
            {
              "file": "src/containers/inventory/InventoryMain.js",
              "lines": 274
            },
            {
              "file": "src/containers/inventory/InventoryMode.js",
              "lines": 255
            },
            {
              "file": "src/containers/inventory/CloseInventoryOrder.js",
              "lines": 115
            },
            {
              "file": "src/containers/inventory/InventoryOrder.js",
              "lines": 72
            },
            {
              "file": "src/containers/inventory/InventoryOrderList.js",
              "lines": 69
            },
            {
              "file": "src/containers/inventory/InventoryOrgSelection.js",
              "lines": 66
            },
            {
              "file": "src/containers/inventory/InventoryGroupList.js",
              "lines": 62
            },
            {
              "file": "src/containers/inventory/Forms.js",
              "lines": 46
            },
            {
              "file": "src/containers/inventory/InventoryList.js",
              "lines": 44
            },
            {
              "file": "src/containers/inventory/OpenOrderList.js",
              "lines": 44
            },
            {
              "file": "src/containers/inventory/index.js",
              "lines": 30
            },
            {
              "file": "src/containers/inventory/UndocumentedList.js",
              "lines": 14
            }
          ]
        }
      }
    ],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "clinicalDeptLabel",
        "label": "盘点科室"
      },
      {
        "key": "startTime",
        "label": "实际开始时间"
      },
      {
        "key": "endTime",
        "label": "实际结束时间"
      },
      {
        "key": "qrCode",
        "label": "设备二维码"
      },
      {
        "key": "departNum",
        "label": "设备编号"
      },
      {
        "key": "functionType",
        "label": "设备型号"
      },
      {
        "key": "serialNum",
        "label": "设备序列号"
      },
      {
        "key": "financingNum",
        "label": "设备财产号"
      }
    ],
    "fields": [
      {
        "key": "f_1",
        "label": "请选择",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "f_1",
        "label": "请选择",
        "type": "input"
      }
    ],
    "actions": [
      {
        "label": "一键盘点"
      }
    ],
    "options": [],
    "metrics": [
      {
        "label": "..."
      },
      {
        "label": "..."
      }
    ],
    "rows": [
      {
        "__id": "hc-apm-mobile::src/containers/inventory#0",
        "clinicalDeptLabel": "示例区域中心",
        "startTime": "11月2日",
        "endTime": "10月19日",
        "qrCode": "设备二维码-96",
        "departNum": "设备-9628",
        "functionType": "设备型号-36",
        "serialNum": "423",
        "financingNum": "838",
        "assetDeptName": "示例用户 C",
        "clinicalOwnerName": "示例用户 A",
        "status": "正常",
        "locationName": "示例用户 B",
        "assetStatus": "正常",
        "comment": "备注-59",
        "assetInfo.name": "示例用户 B"
      },
      {
        "__id": "hc-apm-mobile::src/containers/inventory#1",
        "clinicalDeptLabel": "示例中心",
        "startTime": "8月25日",
        "endTime": "5月12日",
        "qrCode": "设备二维码-61",
        "departNum": "设备-4687",
        "functionType": "设备型号-21",
        "serialNum": "970",
        "financingNum": "957",
        "assetDeptName": "示例用户 A",
        "clinicalOwnerName": "示例用户 B",
        "status": "待处理",
        "locationName": "示例用户 C",
        "assetStatus": "异常",
        "comment": "备注-38",
        "assetInfo.name": "示例用户 B"
      },
      {
        "__id": "hc-apm-mobile::src/containers/inventory#2",
        "clinicalDeptLabel": "示例区域中心",
        "startTime": "5月20日",
        "endTime": "8月25日",
        "qrCode": "设备二维码-42",
        "departNum": "设备-4003",
        "functionType": "设备型号-44",
        "serialNum": "917",
        "financingNum": "588",
        "assetDeptName": "示例用户 A",
        "clinicalOwnerName": "示例用户 B",
        "status": "已离线",
        "locationName": "示例用户 A",
        "assetStatus": "已离线",
        "comment": "备注-41",
        "assetInfo.name": "示例用户 A"
      },
      {
        "__id": "hc-apm-mobile::src/containers/inventory#3",
        "clinicalDeptLabel": "示例区域中心",
        "startTime": "2月15日",
        "endTime": "11月14日",
        "qrCode": "设备二维码-77",
        "departNum": "设备-9690",
        "functionType": "设备型号-73",
        "serialNum": "204",
        "financingNum": "11",
        "assetDeptName": "示例用户 B",
        "clinicalOwnerName": "示例用户 A",
        "status": "异常",
        "locationName": "示例用户 B",
        "assetStatus": "待处理",
        "comment": "备注-70",
        "assetInfo.name": "示例用户 A"
      },
      {
        "__id": "hc-apm-mobile::src/containers/inventory#4",
        "clinicalDeptLabel": "示例区域中心",
        "startTime": "11月2日",
        "endTime": "2月11日",
        "qrCode": "设备二维码-48",
        "departNum": "设备-3042",
        "functionType": "设备型号-40",
        "serialNum": "899",
        "financingNum": "126",
        "assetDeptName": "示例用户 C",
        "clinicalOwnerName": "示例用户 B",
        "status": "正常",
        "locationName": "示例用户 C",
        "assetStatus": "正常",
        "comment": "备注-53",
        "assetInfo.name": "示例用户 A"
      },
      {
        "__id": "hc-apm-mobile::src/containers/inventory#5",
        "clinicalDeptLabel": "示例分中心",
        "startTime": "12月9日",
        "endTime": "1月24日",
        "qrCode": "设备二维码-47",
        "departNum": "设备-1926",
        "functionType": "设备型号-77",
        "serialNum": "854",
        "financingNum": "169",
        "assetDeptName": "示例用户 C",
        "clinicalOwnerName": "示例用户 A",
        "status": "待处理",
        "locationName": "示例用户 B",
        "assetStatus": "异常",
        "comment": "备注-42",
        "assetInfo.name": "示例用户 A"
      },
      {
        "__id": "hc-apm-mobile::src/containers/inventory#6",
        "clinicalDeptLabel": "示例分中心",
        "startTime": "1月4日",
        "endTime": "4月21日",
        "qrCode": "设备二维码-68",
        "departNum": "设备-3324",
        "functionType": "设备型号-66",
        "serialNum": "605",
        "financingNum": "668",
        "assetDeptName": "示例用户 A",
        "clinicalOwnerName": "示例用户 A",
        "status": "已离线",
        "locationName": "示例用户 B",
        "assetStatus": "已离线",
        "comment": "备注-21",
        "assetInfo.name": "示例用户 A"
      },
      {
        "__id": "hc-apm-mobile::src/containers/inventory#7",
        "clinicalDeptLabel": "示例中心",
        "startTime": "6月23日",
        "endTime": "7月18日",
        "qrCode": "设备二维码-59",
        "departNum": "设备-7364",
        "functionType": "设备型号-13",
        "serialNum": "936",
        "financingNum": "971",
        "assetDeptName": "示例用户 C",
        "clinicalOwnerName": "示例用户 B",
        "status": "异常",
        "locationName": "示例用户 A",
        "assetStatus": "待处理",
        "comment": "备注-40",
        "assetInfo.name": "示例用户 A"
      }
    ],
    "profile": {
      "exports": [
        "InventoryCheckList",
        "InventoryOrder",
        "InventoryMain",
        "InventoryList",
        "NewInventoryOrder",
        "UndocumentedList",
        "UndocumentedDetail",
        "ScanToInventory",
        "InventoryOrderList",
        "InventoryGroupList",
        "CloseInventoryOrder",
        "InventoryMode",
        "OpenOrderList"
      ],
      "imports": [
        "react",
        "react-weui",
        "react-router",
        "dva",
        "antd",
        "react-redux"
      ],
      "elements": [
        "APMList",
        "Modal",
        "FormCell",
        "CellHeader",
        "CellBody",
        "OneClickInventory",
        "DefalutSelect"
      ],
      "props": [
        "listQrCodeLib",
        "message",
        "onChange",
        "location",
        "getDeviceConfig",
        "deviceConfig",
        "params",
        "configItem",
        "query"
      ],
      "state": [
        "visible",
        "selectedValue",
        "apmListContent",
        "result",
        "showToast",
        "hasIssue",
        "originAsset",
        "asset",
        "loading",
        "editHint",
        "deptUserList",
        "items",
        "assetProps"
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
        "file": "src/containers/inventory/NewInventoryOrder.js",
        "lines": 402
      },
      {
        "file": "src/containers/inventory/InventoryCheckList.js",
        "lines": 359
      },
      {
        "file": "src/containers/inventory/ScanToInventory.js",
        "lines": 334
      },
      {
        "file": "src/containers/inventory/UndocumentedDetail.js",
        "lines": 283
      },
      {
        "file": "src/containers/inventory/InventoryMain.js",
        "lines": 274
      },
      {
        "file": "src/containers/inventory/InventoryMode.js",
        "lines": 255
      },
      {
        "file": "src/containers/inventory/CloseInventoryOrder.js",
        "lines": 115
      },
      {
        "file": "src/containers/inventory/InventoryOrder.js",
        "lines": 72
      },
      {
        "file": "src/containers/inventory/InventoryOrderList.js",
        "lines": 69
      },
      {
        "file": "src/containers/inventory/InventoryOrgSelection.js",
        "lines": 66
      },
      {
        "file": "src/containers/inventory/InventoryGroupList.js",
        "lines": 62
      },
      {
        "file": "src/containers/inventory/Forms.js",
        "lines": 46
      },
      {
        "file": "src/containers/inventory/InventoryList.js",
        "lines": 44
      },
      {
        "file": "src/containers/inventory/OpenOrderList.js",
        "lines": 44
      },
      {
        "file": "src/containers/inventory/index.js",
        "lines": 30
      },
      {
        "file": "src/containers/inventory/UndocumentedList.js",
        "lines": 14
      }
    ],
    "confidence": 0.95
  },
  {
    "key": "hc-apm-mobile::src/containers/nurse",
    "label": "nurse",
    "name": "src/containers/nurse",
    "page": {
      "path": "/nurse",
      "rawPath": "/nurse",
      "name": "nurse",
      "kind": "other",
      "dir": "src/containers/nurse",
      "from": "dir",
      "content": null
    },
    "modules": [
      {
        "name": "nurse",
        "label": "nurse",
        "dir": "src/containers/nurse",
        "type": "功能目录",
        "file": "src/containers/nurse/NurseAssetList.js",
        "lines": 1031,
        "fileCount": 4,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 21,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "default"
          ],
          "imports": [
            "react",
            "react-redux",
            "moment",
            "react-router",
            "antd",
            "antd-mobile",
            "react-weui",
            "@components",
            "@constants"
          ],
          "elements": [
            "APMList"
          ],
          "props": [
            "location",
            "params",
            "config",
            "router",
            "route",
            "assetUid",
            "configItem",
            "placeholder",
            "rows"
          ],
          "state": [
            "config"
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
              "file": "src/containers/nurse/NurseAssetList.js",
              "lines": 1031
            },
            {
              "file": "src/containers/nurse/AssetPowerOffNew.js",
              "lines": 605
            },
            {
              "file": "src/containers/nurse/AssetPowerOff.js",
              "lines": 187
            },
            {
              "file": "src/containers/nurse/AssetPowerOffNew.less",
              "lines": 115
            },
            {
              "file": "src/containers/nurse/AssetOptRecords.js",
              "lines": 50
            }
          ]
        }
      }
    ],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "clinicalName",
        "label": "所属科室"
      },
      {
        "key": "scheduleDate",
        "label": "计划检查时间"
      },
      {
        "key": "checkDateTime",
        "label": "实际检查时间"
      },
      {
        "key": "name",
        "label": "检查配置"
      },
      {
        "key": "comment",
        "label": "备注"
      },
      {
        "key": "deviceStartSwitch",
        "label": "设备开机"
      },
      {
        "key": "deviceEndSwitch",
        "label": "设备关机"
      },
      {
        "key": "endDisinfectSwitch",
        "label": "终末消毒"
      }
    ],
    "fields": [
      {
        "key": "clinicalName",
        "label": "所属科室",
        "type": "input"
      },
      {
        "key": "scheduleDate",
        "label": "计划检查时间",
        "type": "input"
      },
      {
        "key": "checkDateTime",
        "label": "实际检查时间",
        "type": "input"
      },
      {
        "key": "name",
        "label": "检查配置",
        "type": "input"
      },
      {
        "key": "comment",
        "label": "备注",
        "type": "input"
      },
      {
        "key": "deviceStartSwitch",
        "label": "设备开机",
        "type": "input"
      },
      {
        "key": "deviceEndSwitch",
        "label": "设备关机",
        "type": "input"
      },
      {
        "key": "endDisinfectSwitch",
        "label": "终末消毒",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "clinicalName",
        "label": "所属科室",
        "type": "input"
      },
      {
        "key": "scheduleDate",
        "label": "计划检查时间",
        "type": "input"
      },
      {
        "key": "checkDateTime",
        "label": "实际检查时间",
        "type": "input"
      },
      {
        "key": "name",
        "label": "检查配置",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "hc-apm-mobile::src/containers/nurse#0",
        "clinicalName": "示例用户 B",
        "scheduleDate": "12月17日",
        "checkDateTime": "10月23日",
        "name": "示例用户 B",
        "comment": "备注-86",
        "deviceStartSwitch": "设备开机-45",
        "deviceEndSwitch": "设备关机-12",
        "endDisinfectSwitch": "终末消毒-39",
        "assetName": "示例用户 B",
        "assetInfo.clinicalDeptName": "示例用户 C",
        "startDate": "3月14日",
        "endDate": "2月3日",
        "hospitalNumber": "15",
        "bedNo": "床号-57",
        "assetInfofunctionType": "设备型号-59",
        "assetInfodepartNum": "设备-3565",
        "assetInfoclinicalDeptName": "示例用户 B",
        "operationName": "示例用户 C",
        "description": "备注-43",
        "operationByName": "示例用户 B",
        "createDate": "9月16日"
      },
      {
        "__id": "hc-apm-mobile::src/containers/nurse#1",
        "clinicalName": "示例用户 A",
        "scheduleDate": "1月16日",
        "checkDateTime": "5月24日",
        "name": "示例用户 B",
        "comment": "备注-75",
        "deviceStartSwitch": "设备开机-64",
        "deviceEndSwitch": "设备关机-43",
        "endDisinfectSwitch": "终末消毒-52",
        "assetName": "示例用户 C",
        "assetInfo.clinicalDeptName": "示例用户 B",
        "startDate": "8月5日",
        "endDate": "1月8日",
        "hospitalNumber": "912",
        "bedNo": "床号-52",
        "assetInfofunctionType": "设备型号-30",
        "assetInfodepartNum": "设备-4515",
        "assetInfoclinicalDeptName": "示例用户 A",
        "operationName": "示例用户 A",
        "description": "备注-72",
        "operationByName": "示例用户 B",
        "createDate": "8月5日"
      },
      {
        "__id": "hc-apm-mobile::src/containers/nurse#2",
        "clinicalName": "示例用户 B",
        "scheduleDate": "2月23日",
        "checkDateTime": "8月5日",
        "name": "示例用户 C",
        "comment": "备注-26",
        "deviceStartSwitch": "设备开机-81",
        "deviceEndSwitch": "设备关机-24",
        "endDisinfectSwitch": "终末消毒-13",
        "assetName": "示例用户 A",
        "assetInfo.clinicalDeptName": "示例用户 B",
        "startDate": "9月8日",
        "endDate": "12月13日",
        "hospitalNumber": "413",
        "bedNo": "床号-11",
        "assetInfofunctionType": "设备型号-81",
        "assetInfodepartNum": "设备-4404",
        "assetInfoclinicalDeptName": "示例用户 A",
        "operationName": "示例用户 A",
        "description": "备注-35",
        "operationByName": "示例用户 A",
        "createDate": "3月10日"
      },
      {
        "__id": "hc-apm-mobile::src/containers/nurse#3",
        "clinicalName": "示例用户 C",
        "scheduleDate": "11月14日",
        "checkDateTime": "7月10日",
        "name": "示例用户 B",
        "comment": "备注-39",
        "deviceStartSwitch": "设备开机-98",
        "deviceEndSwitch": "设备关机-89",
        "endDisinfectSwitch": "终末消毒-84",
        "assetName": "示例用户 C",
        "assetInfo.clinicalDeptName": "示例用户 B",
        "startDate": "6月3日",
        "endDate": "11月18日",
        "hospitalNumber": "682",
        "bedNo": "床号-64",
        "assetInfofunctionType": "设备型号-96",
        "assetInfodepartNum": "设备-1524",
        "assetInfoclinicalDeptName": "示例用户 B",
        "operationName": "示例用户 B",
        "description": "备注-88",
        "operationByName": "示例用户 B",
        "createDate": "6月27日"
      },
      {
        "__id": "hc-apm-mobile::src/containers/nurse#4",
        "clinicalName": "示例用户 A",
        "scheduleDate": "12月5日",
        "checkDateTime": "2月23日",
        "name": "示例用户 C",
        "comment": "备注-44",
        "deviceStartSwitch": "设备开机-17",
        "deviceEndSwitch": "设备关机-26",
        "endDisinfectSwitch": "终末消毒-59",
        "assetName": "示例用户 C",
        "assetInfo.clinicalDeptName": "示例用户 C",
        "startDate": "3月22日",
        "endDate": "10月27日",
        "hospitalNumber": "515",
        "bedNo": "床号-29",
        "assetInfofunctionType": "设备型号-99",
        "assetInfodepartNum": "设备-5088",
        "assetInfoclinicalDeptName": "示例用户 B",
        "operationName": "示例用户 B",
        "description": "备注-45",
        "operationByName": "示例用户 B",
        "createDate": "1月20日"
      },
      {
        "__id": "hc-apm-mobile::src/containers/nurse#5",
        "clinicalName": "示例用户 C",
        "scheduleDate": "5月8日",
        "checkDateTime": "5月8日",
        "name": "示例用户 A",
        "comment": "备注-45",
        "deviceStartSwitch": "设备开机-46",
        "deviceEndSwitch": "设备关机-51",
        "endDisinfectSwitch": "终末消毒-48",
        "assetName": "示例用户 A",
        "assetInfo.clinicalDeptName": "示例用户 C",
        "startDate": "4月1日",
        "endDate": "1月16日",
        "hospitalNumber": "28",
        "bedNo": "床号-68",
        "assetInfofunctionType": "设备型号-36",
        "assetInfodepartNum": "设备-8392",
        "assetInfoclinicalDeptName": "示例用户 A",
        "operationName": "示例用户 C",
        "description": "备注-86",
        "operationByName": "示例用户 A",
        "createDate": "8月17日"
      },
      {
        "__id": "hc-apm-mobile::src/containers/nurse#6",
        "clinicalName": "示例用户 A",
        "scheduleDate": "2月3日",
        "checkDateTime": "4月5日",
        "name": "示例用户 C",
        "comment": "备注-20",
        "deviceStartSwitch": "设备开机-49",
        "deviceEndSwitch": "设备关机-48",
        "endDisinfectSwitch": "终末消毒-93",
        "assetName": "示例用户 B",
        "assetInfo.clinicalDeptName": "示例用户 C",
        "startDate": "1月24日",
        "endDate": "4月25日",
        "hospitalNumber": "969",
        "bedNo": "床号-35",
        "assetInfofunctionType": "设备型号-97",
        "assetInfodepartNum": "设备-9573",
        "assetInfoclinicalDeptName": "示例用户 A",
        "operationName": "示例用户 C",
        "description": "备注-75",
        "operationByName": "示例用户 A",
        "createDate": "7月10日"
      },
      {
        "__id": "hc-apm-mobile::src/containers/nurse#7",
        "clinicalName": "示例用户 A",
        "scheduleDate": "3月26日",
        "checkDateTime": "3月22日",
        "name": "示例用户 C",
        "comment": "备注-83",
        "deviceStartSwitch": "设备开机-96",
        "deviceEndSwitch": "设备关机-29",
        "endDisinfectSwitch": "终末消毒-22",
        "assetName": "示例用户 C",
        "assetInfo.clinicalDeptName": "示例用户 B",
        "startDate": "6月11日",
        "endDate": "7月2日",
        "hospitalNumber": "102",
        "bedNo": "床号-82",
        "assetInfofunctionType": "设备型号-92",
        "assetInfodepartNum": "设备-2400",
        "assetInfoclinicalDeptName": "示例用户 B",
        "operationName": "示例用户 C",
        "description": "备注-50",
        "operationByName": "示例用户 B",
        "createDate": "2月3日"
      }
    ],
    "profile": {
      "exports": [
        "default"
      ],
      "imports": [
        "react",
        "react-redux",
        "moment",
        "react-router",
        "antd",
        "antd-mobile",
        "react-weui",
        "@components",
        "@constants"
      ],
      "elements": [
        "APMList"
      ],
      "props": [
        "location",
        "params",
        "config",
        "router",
        "route",
        "assetUid",
        "configItem",
        "placeholder",
        "rows"
      ],
      "state": [
        "config"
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
        "file": "src/containers/nurse/NurseAssetList.js",
        "lines": 1031
      },
      {
        "file": "src/containers/nurse/AssetPowerOffNew.js",
        "lines": 605
      },
      {
        "file": "src/containers/nurse/AssetPowerOff.js",
        "lines": 187
      },
      {
        "file": "src/containers/nurse/AssetPowerOffNew.less",
        "lines": 115
      },
      {
        "file": "src/containers/nurse/AssetOptRecords.js",
        "lines": 50
      }
    ],
    "confidence": 0.35
  },
  {
    "key": "hc-apm-mobile::src/containers/qrcode",
    "label": "ScanQrCode",
    "name": "src/containers/qrcode",
    "page": {
      "path": "/wx/scanqrcode",
      "rawPath": "/wx/scanqrcode/:qrCode/:assetId",
      "name": "ScanQrCode",
      "kind": "other",
      "dir": "src/containers/qrcode",
      "from": "route",
      "content": {
        "labels": [],
        "stateKeys": [],
        "actions": [],
        "enums": [],
        "actionFns": [],
        "components": [
          {
            "name": "QRCodeUpdate",
            "from": "./QRCodeUpdate"
          },
          {
            "name": "QRCodeUploaded",
            "from": "./QRCodeUploaded"
          },
          {
            "name": "QRCodeViewer",
            "from": "./QRCodeViewer"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "qrcode",
        "label": "扫码",
        "dir": "src/containers/qrcode",
        "type": "功能目录",
        "file": "src/containers/qrcode/index.js",
        "lines": 10,
        "fileCount": 4,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 8,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "default",
            "QRCodeUpdate",
            "QRCodeUploaded",
            "QRCodeViewer"
          ],
          "imports": [
            "react",
            "moment",
            "react-weui",
            "react-router",
            "react-redux",
            "antd"
          ],
          "elements": [
            "CellsTitle",
            "ImageUploader",
            "Preview",
            "List",
            "Page",
            "Msg"
          ],
          "props": [
            "location",
            "dispatch",
            "assetConfig",
            "config",
            "myself",
            "editOrCode",
            "decimal",
            "type",
            "org",
            "defaultValue",
            "showAll",
            "role",
            "trace",
            "editable",
            "transform",
            "placeholder"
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
              "file": "src/containers/qrcode/QRCodeUpdate.js",
              "lines": 433
            },
            {
              "file": "src/containers/qrcode/QRCodeViewer.js",
              "lines": 119
            },
            {
              "file": "src/containers/qrcode/QRCodeUploaded.js",
              "lines": 50
            },
            {
              "file": "src/containers/qrcode/index.js",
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
        "key": "assetClass",
        "label": "管理分类"
      },
      {
        "key": "modelNum",
        "label": "设备型号"
      },
      {
        "key": "assetName",
        "label": "设备名称"
      },
      {
        "key": "assetGroup",
        "label": "设备类型"
      },
      {
        "key": "username",
        "label": "责任人"
      },
      {
        "key": "senderUserName",
        "label": "发送人"
      },
      {
        "key": "sendTime",
        "label": "消息时间"
      },
      {
        "key": "message",
        "label": "消息"
      }
    ],
    "fields": [
      {
        "key": "assetClass",
        "label": "管理分类",
        "type": "input"
      },
      {
        "key": "modelNum",
        "label": "设备型号",
        "type": "input"
      },
      {
        "key": "assetName",
        "label": "设备名称",
        "type": "input"
      },
      {
        "key": "assetGroup",
        "label": "设备类型",
        "type": "input"
      },
      {
        "key": "username",
        "label": "责任人",
        "type": "input"
      },
      {
        "key": "senderUserName",
        "label": "发送人",
        "type": "input"
      },
      {
        "key": "sendTime",
        "label": "消息时间",
        "type": "input"
      },
      {
        "key": "message",
        "label": "消息",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "assetClass",
        "label": "管理分类",
        "type": "input"
      },
      {
        "key": "modelNum",
        "label": "设备型号",
        "type": "input"
      },
      {
        "key": "assetName",
        "label": "设备名称",
        "type": "input"
      },
      {
        "key": "assetGroup",
        "label": "设备类型",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "hc-apm-mobile::src/containers/qrcode#0",
        "assetClass": "管理分类-54",
        "modelNum": "580",
        "assetName": "示例用户 C",
        "assetGroup": "设备类型-13",
        "username": "示例用户 A",
        "senderUserName": "示例用户 A",
        "sendTime": "7月10日",
        "message": "消息-61"
      },
      {
        "__id": "hc-apm-mobile::src/containers/qrcode#1",
        "assetClass": "管理分类-17",
        "modelNum": "323",
        "assetName": "示例用户 B",
        "assetGroup": "设备类型-36",
        "username": "示例用户 B",
        "senderUserName": "示例用户 C",
        "sendTime": "2月7日",
        "message": "消息-82"
      },
      {
        "__id": "hc-apm-mobile::src/containers/qrcode#2",
        "assetClass": "管理分类-84",
        "modelNum": "430",
        "assetName": "示例用户 C",
        "assetGroup": "设备类型-41",
        "username": "示例用户 A",
        "senderUserName": "示例用户 C",
        "sendTime": "9月8日",
        "message": "消息-19"
      },
      {
        "__id": "hc-apm-mobile::src/containers/qrcode#3",
        "assetClass": "管理分类-31",
        "modelNum": "285",
        "assetName": "示例用户 B",
        "assetGroup": "设备类型-52",
        "username": "示例用户 A",
        "senderUserName": "示例用户 C",
        "sendTime": "8月13日",
        "message": "消息-64"
      },
      {
        "__id": "hc-apm-mobile::src/containers/qrcode#4",
        "assetClass": "管理分类-88",
        "modelNum": "280",
        "assetName": "示例用户 A",
        "assetGroup": "设备类型-31",
        "username": "示例用户 A",
        "senderUserName": "示例用户 C",
        "sendTime": "11月14日",
        "message": "消息-19"
      },
      {
        "__id": "hc-apm-mobile::src/containers/qrcode#5",
        "assetClass": "管理分类-13",
        "modelNum": "31",
        "assetName": "示例用户 A",
        "assetGroup": "设备类型-34",
        "username": "示例用户 B",
        "senderUserName": "示例用户 B",
        "sendTime": "6月23日",
        "message": "消息-90"
      },
      {
        "__id": "hc-apm-mobile::src/containers/qrcode#6",
        "assetClass": "管理分类-48",
        "modelNum": "834",
        "assetName": "示例用户 B",
        "assetGroup": "设备类型-33",
        "username": "示例用户 C",
        "senderUserName": "示例用户 C",
        "sendTime": "9月20日",
        "message": "消息-99"
      },
      {
        "__id": "hc-apm-mobile::src/containers/qrcode#7",
        "assetClass": "管理分类-97",
        "modelNum": "513",
        "assetName": "示例用户 B",
        "assetGroup": "设备类型-38",
        "username": "示例用户 C",
        "senderUserName": "示例用户 B",
        "sendTime": "12月9日",
        "message": "消息-22"
      }
    ],
    "profile": {
      "exports": [
        "default",
        "QRCodeUpdate",
        "QRCodeUploaded",
        "QRCodeViewer"
      ],
      "imports": [
        "react",
        "moment",
        "react-weui",
        "react-router",
        "react-redux",
        "antd"
      ],
      "elements": [
        "CellsTitle",
        "ImageUploader",
        "Preview",
        "List",
        "Page",
        "Msg"
      ],
      "props": [
        "location",
        "dispatch",
        "assetConfig",
        "config",
        "myself",
        "editOrCode",
        "decimal",
        "type",
        "org",
        "defaultValue",
        "showAll",
        "role",
        "trace",
        "editable",
        "transform",
        "placeholder"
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
        "file": "src/containers/qrcode/QRCodeUpdate.js",
        "lines": 433
      },
      {
        "file": "src/containers/qrcode/QRCodeViewer.js",
        "lines": 119
      },
      {
        "file": "src/containers/qrcode/QRCodeUploaded.js",
        "lines": 50
      },
      {
        "file": "src/containers/qrcode/index.js",
        "lines": 10
      }
    ],
    "confidence": 0.35
  },
  {
    "key": "hc-apm-mobile::src/containers/trialAssets",
    "label": "TrialAsset",
    "name": "src/containers/trialAssets",
    "page": {
      "path": "/wx/trial-asset",
      "rawPath": "/wx/trial-asset",
      "name": "TrialAsset",
      "kind": "other",
      "dir": "src/containers/trialAssets",
      "from": "route",
      "content": null
    },
    "modules": [
      {
        "name": "trialAssets",
        "label": "trialAssets",
        "dir": "src/containers/trialAssets",
        "type": "功能目录",
        "file": "src/containers/trialAssets/TrialAssetAction.js",
        "lines": 494,
        "fileCount": 5,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.45,
        "columnCount": 20,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "default"
          ],
          "imports": [
            "react",
            "react-router",
            "react-redux",
            "@components",
            "antd",
            "@constants",
            "moment",
            "react-weui"
          ],
          "elements": [
            "TrialAssetEdit",
            "TrialAssetPreview",
            "TrialAssetAction"
          ],
          "props": [
            "data",
            "location",
            "useUid",
            "users",
            "rows",
            "disabled"
          ],
          "state": [
            "showModal",
            "users",
            "data",
            "show",
            "org",
            "showDetectionUserModal",
            "isSubmitting",
            "formKey",
            "queryData",
            "formData",
            "mode",
            "showMore"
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
              "file": "src/containers/trialAssets/TrialAssetAction.js",
              "lines": 494
            },
            {
              "file": "src/containers/trialAssets/TrialAssetEdit.js",
              "lines": 424
            },
            {
              "file": "src/containers/trialAssets/TrialAssetPreview.js",
              "lines": 318
            },
            {
              "file": "src/containers/trialAssets/TrialAssetList.js",
              "lines": 211
            },
            {
              "file": "src/containers/trialAssets/TrialAsset.js",
              "lines": 56
            }
          ]
        }
      }
    ],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "orderNum",
        "label": "工单号"
      },
      {
        "key": "name",
        "label": "设备名称"
      },
      {
        "key": "functionType",
        "label": "规格型号"
      },
      {
        "key": "assetDeptName",
        "label": "使用科室"
      },
      {
        "key": "company",
        "label": "公司名称"
      },
      {
        "key": "deptContactName",
        "label": "科室联系人"
      },
      {
        "key": "deptContactTel",
        "label": "联系电话"
      },
      {
        "key": "companyContactName",
        "label": "公司联系人"
      }
    ],
    "fields": [
      {
        "key": "orderNum",
        "label": "工单号",
        "type": "input"
      },
      {
        "key": "name",
        "label": "设备名称",
        "type": "input"
      },
      {
        "key": "functionType",
        "label": "规格型号",
        "type": "input"
      },
      {
        "key": "assetDeptName",
        "label": "使用科室",
        "type": "input"
      },
      {
        "key": "company",
        "label": "公司名称",
        "type": "input"
      },
      {
        "key": "deptContactName",
        "label": "科室联系人",
        "type": "input"
      },
      {
        "key": "deptContactTel",
        "label": "联系电话",
        "type": "input"
      },
      {
        "key": "companyContactName",
        "label": "公司联系人",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "orderNum",
        "label": "工单号",
        "type": "input"
      },
      {
        "key": "name",
        "label": "设备名称",
        "type": "input"
      },
      {
        "key": "functionType",
        "label": "规格型号",
        "type": "input"
      },
      {
        "key": "assetDeptName",
        "label": "使用科室",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [
      {
        "label": "设备合格证"
      },
      {
        "label": "电子版"
      },
      {
        "label": "纸质版"
      },
      {
        "label": "公司营业执照"
      },
      {
        "label": "经营许可证或备案"
      },
      {
        "label": "产品注册证"
      }
    ],
    "rows": [
      {
        "__id": "hc-apm-mobile::src/containers/trialAssets#0",
        "orderNum": "322",
        "name": "示例用户 A",
        "functionType": "规格型号-35",
        "assetDeptName": "示例用户 A",
        "company": "示例中心",
        "deptContactName": "示例用户 B",
        "deptContactTel": "示例中心",
        "companyContactName": "示例用户 B",
        "companyContactTel": "示例中心",
        "approvalCompletedDate": "11月26日",
        "planStartDate": "2月3日",
        "planEndDate": "3月6日",
        "detectionUserName": "示例用户 A",
        "detectionSituation": "检测情况-90",
        "detectionTime": "9月24日",
        "probationStartUserName": "示例用户 A",
        "evacuationAssetSituation": "撤离设备工况-74",
        "evacuationRemark": "撤离备注-28",
        "cancelReason": "取消原因-37",
        "status": "异常"
      },
      {
        "__id": "hc-apm-mobile::src/containers/trialAssets#1",
        "orderNum": "653",
        "name": "示例用户 C",
        "functionType": "规格型号-12",
        "assetDeptName": "示例用户 C",
        "company": "示例中心",
        "deptContactName": "示例用户 B",
        "deptContactTel": "示例分中心",
        "companyContactName": "示例用户 A",
        "companyContactTel": "示例中心",
        "approvalCompletedDate": "12月17日",
        "planStartDate": "5月4日",
        "planEndDate": "12月25日",
        "detectionUserName": "示例用户 B",
        "detectionSituation": "检测情况-33",
        "detectionTime": "2月19日",
        "probationStartUserName": "示例用户 B",
        "evacuationAssetSituation": "撤离设备工况-87",
        "evacuationRemark": "撤离备注-31",
        "cancelReason": "取消原因-64",
        "status": "已离线"
      },
      {
        "__id": "hc-apm-mobile::src/containers/trialAssets#2",
        "orderNum": "604",
        "name": "示例用户 C",
        "functionType": "规格型号-99",
        "assetDeptName": "示例用户 A",
        "company": "示例中心",
        "deptContactName": "示例用户 B",
        "deptContactTel": "示例中心",
        "companyContactName": "示例用户 A",
        "companyContactTel": "示例分中心",
        "approvalCompletedDate": "1月16日",
        "planStartDate": "12月17日",
        "planEndDate": "1月24日",
        "detectionUserName": "示例用户 C",
        "detectionSituation": "检测情况-74",
        "detectionTime": "11月14日",
        "probationStartUserName": "示例用户 B",
        "evacuationAssetSituation": "撤离设备工况-14",
        "evacuationRemark": "撤离备注-34",
        "cancelReason": "取消原因-17",
        "status": "待处理"
      },
      {
        "__id": "hc-apm-mobile::src/containers/trialAssets#3",
        "orderNum": "211",
        "name": "示例用户 B",
        "functionType": "规格型号-62",
        "assetDeptName": "示例用户 B",
        "company": "示例中心",
        "deptContactName": "示例用户 B",
        "deptContactTel": "示例区域中心",
        "companyContactName": "示例用户 C",
        "companyContactTel": "示例分中心",
        "approvalCompletedDate": "6月3日",
        "planStartDate": "3月18日",
        "planEndDate": "2月27日",
        "detectionUserName": "示例用户 C",
        "detectionSituation": "检测情况-53",
        "detectionTime": "4月17日",
        "probationStartUserName": "示例用户 C",
        "evacuationAssetSituation": "撤离设备工况-69",
        "evacuationRemark": "撤离备注-73",
        "cancelReason": "取消原因-50",
        "status": "正常"
      },
      {
        "__id": "hc-apm-mobile::src/containers/trialAssets#4",
        "orderNum": "938",
        "name": "示例用户 C",
        "functionType": "规格型号-95",
        "assetDeptName": "示例用户 C",
        "company": "示例区域中心",
        "deptContactName": "示例用户 A",
        "deptContactTel": "示例区域中心",
        "companyContactName": "示例用户 A",
        "companyContactTel": "示例区域中心",
        "approvalCompletedDate": "11月14日",
        "planStartDate": "6月15日",
        "planEndDate": "3月2日",
        "detectionUserName": "示例用户 A",
        "detectionSituation": "检测情况-32",
        "detectionTime": "5月8日",
        "probationStartUserName": "示例用户 A",
        "evacuationAssetSituation": "撤离设备工况-46",
        "evacuationRemark": "撤离备注-80",
        "cancelReason": "取消原因-61",
        "status": "异常"
      },
      {
        "__id": "hc-apm-mobile::src/containers/trialAssets#5",
        "orderNum": "45",
        "name": "示例用户 B",
        "functionType": "规格型号-66",
        "assetDeptName": "示例用户 C",
        "company": "示例分中心",
        "deptContactName": "示例用户 C",
        "deptContactTel": "示例区域中心",
        "companyContactName": "示例用户 A",
        "companyContactTel": "示例中心",
        "approvalCompletedDate": "8月5日",
        "planStartDate": "5月12日",
        "planEndDate": "4月9日",
        "detectionUserName": "示例用户 A",
        "detectionSituation": "检测情况-93",
        "detectionTime": "6月23日",
        "probationStartUserName": "示例用户 B",
        "evacuationAssetSituation": "撤离设备工况-37",
        "evacuationRemark": "撤离备注-39",
        "cancelReason": "取消原因-74",
        "status": "已离线"
      },
      {
        "__id": "hc-apm-mobile::src/containers/trialAssets#6",
        "orderNum": "20",
        "name": "示例用户 B",
        "functionType": "规格型号-43",
        "assetDeptName": "示例用户 B",
        "company": "示例中心",
        "deptContactName": "示例用户 C",
        "deptContactTel": "示例分中心",
        "companyContactName": "示例用户 B",
        "companyContactTel": "示例区域中心",
        "approvalCompletedDate": "9月24日",
        "planStartDate": "4月13日",
        "planEndDate": "1月24日",
        "detectionUserName": "示例用户 B",
        "detectionSituation": "检测情况-84",
        "detectionTime": "3月2日",
        "probationStartUserName": "示例用户 B",
        "evacuationAssetSituation": "撤离设备工况-76",
        "evacuationRemark": "撤离备注-96",
        "cancelReason": "取消原因-57",
        "status": "待处理"
      },
      {
        "__id": "hc-apm-mobile::src/containers/trialAssets#7",
        "orderNum": "327",
        "name": "示例用户 C",
        "functionType": "规格型号-72",
        "assetDeptName": "示例用户 B",
        "company": "示例分中心",
        "deptContactName": "示例用户 C",
        "deptContactTel": "示例分中心",
        "companyContactName": "示例用户 B",
        "companyContactTel": "示例中心",
        "approvalCompletedDate": "6月11日",
        "planStartDate": "11月6日",
        "planEndDate": "6月27日",
        "detectionUserName": "示例用户 A",
        "detectionSituation": "检测情况-71",
        "detectionTime": "4月13日",
        "probationStartUserName": "示例用户 B",
        "evacuationAssetSituation": "撤离设备工况-33",
        "evacuationRemark": "撤离备注-91",
        "cancelReason": "取消原因-30",
        "status": "正常"
      }
    ],
    "profile": {
      "exports": [
        "default"
      ],
      "imports": [
        "react",
        "react-router",
        "react-redux",
        "@components",
        "antd",
        "@constants",
        "moment",
        "react-weui"
      ],
      "elements": [
        "TrialAssetEdit",
        "TrialAssetPreview",
        "TrialAssetAction"
      ],
      "props": [
        "data",
        "location",
        "useUid",
        "users",
        "rows",
        "disabled"
      ],
      "state": [
        "showModal",
        "users",
        "data",
        "show",
        "org",
        "showDetectionUserModal",
        "isSubmitting",
        "formKey",
        "queryData",
        "formData",
        "mode",
        "showMore"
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
        "file": "src/containers/trialAssets/TrialAssetAction.js",
        "lines": 494
      },
      {
        "file": "src/containers/trialAssets/TrialAssetEdit.js",
        "lines": 424
      },
      {
        "file": "src/containers/trialAssets/TrialAssetPreview.js",
        "lines": 318
      },
      {
        "file": "src/containers/trialAssets/TrialAssetList.js",
        "lines": 211
      },
      {
        "file": "src/containers/trialAssets/TrialAsset.js",
        "lines": 56
      }
    ],
    "confidence": 0.45
  },
  {
    "key": "hc-apm-mobile::src/containers/user",
    "label": "user",
    "name": "src/containers/user",
    "page": {
      "path": "/user",
      "rawPath": "/user",
      "name": "user",
      "kind": "account",
      "dir": "src/containers/user",
      "from": "dir",
      "content": {
        "labels": [],
        "stateKeys": [],
        "actions": [],
        "enums": [],
        "actionFns": [],
        "components": [
          {
            "name": "UserSignIn",
            "from": "./UserSignIn"
          },
          {
            "name": "Login",
            "from": "./Login"
          },
          {
            "name": "Register",
            "from": "./Register"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "user",
        "label": "用户 / 账号",
        "dir": "src/containers/user",
        "type": "功能目录",
        "file": "src/containers/user/password_wrap/index.js",
        "lines": 29,
        "fileCount": 7,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.45,
        "columnCount": 13,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "UserPoints",
            "default",
            "Login",
            "UserSignIn",
            "Register"
          ],
          "imports": [
            "react",
            "moment",
            "react-router",
            "react-weui",
            "antd",
            "react-redux",
            "@components/select",
            "lodash",
            "antd-mobile",
            "dva",
            "react-i18next",
            "@components/UserInfo",
            "@ant-design/icons",
            "vconsole"
          ],
          "elements": [
            "LoadingOutlined",
            "PullToRefreshList",
            "ListItem",
            "Modal",
            "CheckOutlined"
          ],
          "props": [
            "showPassword",
            "children",
            "password",
            "cursor",
            "placeholder",
            "myself",
            "dingTalkId",
            "corpUserId",
            "weChatId",
            "location",
            "preload",
            "form",
            "params",
            "setFieldsValue",
            "code"
          ],
          "state": [
            "listData",
            "isLoading",
            "currentPage",
            "size",
            "totalPage",
            "batchIDList",
            "isDetailModalShow",
            "currentTab",
            "theDetailID",
            "name",
            "createdDate",
            "systemId",
            "approvalStatus",
            "hospitalName",
            "clinicalDeptName",
            "deviceName",
            "positionName",
            "phone",
            "mail",
            "attachment",
            "remark",
            "bigPicture",
            "reason",
            "weChatId"
          ],
          "apis": [
            "post"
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
              "file": "src/containers/user/UserSignIn.js",
              "lines": 822
            },
            {
              "file": "src/containers/user/Register.js",
              "lines": 713
            },
            {
              "file": "src/containers/user/Approve.js",
              "lines": 534
            },
            {
              "file": "src/containers/user/Login.js",
              "lines": 509
            },
            {
              "file": "src/containers/user/userPoints.less",
              "lines": 250
            },
            {
              "file": "src/containers/user/userPoints.js",
              "lines": 224
            },
            {
              "file": "src/containers/user/Register.less",
              "lines": 203
            },
            {
              "file": "src/containers/user/MobileUpdate.js",
              "lines": 187
            },
            {
              "file": "src/containers/user/TvLogin.less",
              "lines": 174
            },
            {
              "file": "src/containers/user/Notification.js",
              "lines": 121
            },
            {
              "file": "src/containers/user/Login.less",
              "lines": 117
            },
            {
              "file": "src/containers/user/CaptchaButton.js",
              "lines": 108
            },
            {
              "file": "src/containers/user/images/top-img.png",
              "lines": 104
            },
            {
              "file": "src/containers/user/Approve.less",
              "lines": 97
            },
            {
              "file": "src/containers/user/images/result.png",
              "lines": 88
            },
            {
              "file": "src/containers/user/TvLogin.js",
              "lines": 87
            },
            {
              "file": "src/containers/user/MobileUpdate.less",
              "lines": 71
            },
            {
              "file": "src/containers/user/images/headerbg.png",
              "lines": 70
            },
            {
              "file": "src/containers/user/QrCodeVendorLogin.js",
              "lines": 54
            },
            {
              "file": "src/containers/user/RegisterResult.js",
              "lines": 46
            },
            {
              "file": "src/containers/user/QrCodeLogin.js",
              "lines": 42
            },
            {
              "file": "src/containers/user/common/ListItem.js",
              "lines": 35
            },
            {
              "file": "src/containers/user/password_wrap/index.js",
              "lines": 29
            },
            {
              "file": "src/containers/user/password_wrap/index.less",
              "lines": 29
            },
            {
              "file": "src/containers/user/images/bg2.svg",
              "lines": 11
            },
            {
              "file": "src/containers/user/index.js",
              "lines": 10
            },
            {
              "file": "src/containers/user/images/GE Logo.svg",
              "lines": 9
            },
            {
              "file": "src/containers/user/common/components.less",
              "lines": 7
            },
            {
              "file": "src/containers/user/images/bg1.svg",
              "lines": 0
            }
          ]
        }
      }
    ],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "institutionUID",
        "label": "所属集团"
      },
      {
        "key": "hospitalUID",
        "label": "所属医院"
      },
      {
        "key": "siteUID",
        "label": "所属院区"
      },
      {
        "key": "telephone",
        "label": "手机号"
      },
      {
        "key": "position",
        "label": "职位信息"
      },
      {
        "key": "tenantInfo.name",
        "label": "所属租户"
      },
      {
        "key": "orgLevel",
        "label": "管辖范围"
      },
      {
        "key": "roles",
        "label": "角色"
      }
    ],
    "fields": [
      {
        "key": "institutionUID",
        "label": "所属集团",
        "type": "input"
      },
      {
        "key": "hospitalUID",
        "label": "所属医院",
        "type": "input"
      },
      {
        "key": "siteUID",
        "label": "所属院区",
        "type": "input"
      },
      {
        "key": "telephone",
        "label": "手机号",
        "type": "input"
      },
      {
        "key": "position",
        "label": "职位信息",
        "type": "input"
      },
      {
        "key": "tenantInfo.name",
        "label": "所属租户",
        "type": "input"
      },
      {
        "key": "orgLevel",
        "label": "管辖范围",
        "type": "input"
      },
      {
        "key": "roles",
        "label": "角色",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "institutionUID",
        "label": "所属集团",
        "type": "input"
      },
      {
        "key": "hospitalUID",
        "label": "所属医院",
        "type": "input"
      },
      {
        "key": "siteUID",
        "label": "所属院区",
        "type": "input"
      },
      {
        "key": "telephone",
        "label": "手机号",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [
      {
        "label": "待审批"
      },
      {
        "label": "历史记录"
      }
    ],
    "rows": [
      {
        "__id": "hc-apm-mobile::src/containers/user#0",
        "institutionUID": "所属集团-41",
        "hospitalUID": "所属医院-95",
        "siteUID": "所属院区-26",
        "telephone": "手机号-37",
        "position": "职位信息-90",
        "tenantInfo.name": "示例用户 C",
        "orgLevel": "示例中心",
        "roles": "角色-32",
        "loginName": "示例用户 B",
        "lastLogin": "4月21日",
        "name": "示例用户 C",
        "email": "邮件地址-89",
        "orgInfoId": "示例分中心"
      },
      {
        "__id": "hc-apm-mobile::src/containers/user#1",
        "institutionUID": "所属集团-72",
        "hospitalUID": "所属医院-74",
        "siteUID": "所属院区-47",
        "telephone": "手机号-88",
        "position": "职位信息-83",
        "tenantInfo.name": "示例用户 A",
        "orgLevel": "示例中心",
        "roles": "角色-67",
        "loginName": "示例用户 B",
        "lastLogin": "3月14日",
        "name": "示例用户 C",
        "email": "邮件地址-84",
        "orgInfoId": "示例区域中心"
      },
      {
        "__id": "hc-apm-mobile::src/containers/user#2",
        "institutionUID": "所属集团-59",
        "hospitalUID": "所属医院-41",
        "siteUID": "所属院区-70",
        "telephone": "手机号-31",
        "position": "职位信息-32",
        "tenantInfo.name": "示例用户 B",
        "orgLevel": "示例分中心",
        "roles": "角色-86",
        "loginName": "示例用户 C",
        "lastLogin": "6月27日",
        "name": "示例用户 C",
        "email": "邮件地址-53",
        "orgInfoId": "示例分中心"
      },
      {
        "__id": "hc-apm-mobile::src/containers/user#3",
        "institutionUID": "所属集团-24",
        "hospitalUID": "所属医院-70",
        "siteUID": "所属院区-87",
        "telephone": "手机号-76",
        "position": "职位信息-79",
        "tenantInfo.name": "示例用户 A",
        "orgLevel": "示例中心",
        "roles": "角色-67",
        "loginName": "示例用户 A",
        "lastLogin": "5月8日",
        "name": "示例用户 B",
        "email": "邮件地址-58",
        "orgInfoId": "示例中心"
      },
      {
        "__id": "hc-apm-mobile::src/containers/user#4",
        "institutionUID": "所属集团-19",
        "hospitalUID": "所属医院-93",
        "siteUID": "所属院区-42",
        "telephone": "手机号-97",
        "position": "职位信息-48",
        "tenantInfo.name": "示例用户 A",
        "orgLevel": "示例区域中心",
        "roles": "角色-92",
        "loginName": "示例用户 A",
        "lastLogin": "8月5日",
        "name": "示例用户 C",
        "email": "邮件地址-43",
        "orgInfoId": "示例区域中心"
      },
      {
        "__id": "hc-apm-mobile::src/containers/user#5",
        "institutionUID": "所属集团-50",
        "hospitalUID": "所属医院-52",
        "siteUID": "所属院区-35",
        "telephone": "手机号-16",
        "position": "职位信息-13",
        "tenantInfo.name": "示例用户 A",
        "orgLevel": "示例中心",
        "roles": "角色-71",
        "loginName": "示例用户 B",
        "lastLogin": "11月10日",
        "name": "示例用户 A",
        "email": "邮件地址-76",
        "orgInfoId": "示例中心"
      },
      {
        "__id": "hc-apm-mobile::src/containers/user#6",
        "institutionUID": "所属集团-65",
        "hospitalUID": "所属医院-29",
        "siteUID": "所属院区-60",
        "telephone": "手机号-29",
        "position": "职位信息-60",
        "tenantInfo.name": "示例用户 C",
        "orgLevel": "示例区域中心",
        "roles": "角色-78",
        "loginName": "示例用户 B",
        "lastLogin": "10月11日",
        "name": "示例用户 B",
        "email": "邮件地址-59",
        "orgInfoId": "示例分中心"
      },
      {
        "__id": "hc-apm-mobile::src/containers/user#7",
        "institutionUID": "所属集团-72",
        "hospitalUID": "所属医院-94",
        "siteUID": "所属院区-93",
        "telephone": "手机号-34",
        "position": "职位信息-45",
        "tenantInfo.name": "示例用户 B",
        "orgLevel": "示例中心",
        "roles": "角色-53",
        "loginName": "示例用户 B",
        "lastLogin": "5月16日",
        "name": "示例用户 B",
        "email": "邮件地址-40",
        "orgInfoId": "示例分中心"
      }
    ],
    "profile": {
      "exports": [
        "UserPoints",
        "default",
        "Login",
        "UserSignIn",
        "Register"
      ],
      "imports": [
        "react",
        "moment",
        "react-router",
        "react-weui",
        "antd",
        "react-redux",
        "@components/select",
        "lodash",
        "antd-mobile",
        "dva",
        "react-i18next",
        "@components/UserInfo",
        "@ant-design/icons",
        "vconsole"
      ],
      "elements": [
        "LoadingOutlined",
        "PullToRefreshList",
        "ListItem",
        "Modal",
        "CheckOutlined"
      ],
      "props": [
        "showPassword",
        "children",
        "password",
        "cursor",
        "placeholder",
        "myself",
        "dingTalkId",
        "corpUserId",
        "weChatId",
        "location",
        "preload",
        "form",
        "params",
        "setFieldsValue",
        "code"
      ],
      "state": [
        "listData",
        "isLoading",
        "currentPage",
        "size",
        "totalPage",
        "batchIDList",
        "isDetailModalShow",
        "currentTab",
        "theDetailID",
        "name",
        "createdDate",
        "systemId",
        "approvalStatus",
        "hospitalName",
        "clinicalDeptName",
        "deviceName",
        "positionName",
        "phone",
        "mail",
        "attachment",
        "remark",
        "bigPicture",
        "reason",
        "weChatId"
      ],
      "apis": [
        "post"
      ],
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
        "file": "src/containers/user/UserSignIn.js",
        "lines": 822
      },
      {
        "file": "src/containers/user/Register.js",
        "lines": 713
      },
      {
        "file": "src/containers/user/Approve.js",
        "lines": 534
      },
      {
        "file": "src/containers/user/Login.js",
        "lines": 509
      },
      {
        "file": "src/containers/user/userPoints.less",
        "lines": 250
      },
      {
        "file": "src/containers/user/userPoints.js",
        "lines": 224
      },
      {
        "file": "src/containers/user/Register.less",
        "lines": 203
      },
      {
        "file": "src/containers/user/MobileUpdate.js",
        "lines": 187
      },
      {
        "file": "src/containers/user/TvLogin.less",
        "lines": 174
      },
      {
        "file": "src/containers/user/Notification.js",
        "lines": 121
      },
      {
        "file": "src/containers/user/Login.less",
        "lines": 117
      },
      {
        "file": "src/containers/user/CaptchaButton.js",
        "lines": 108
      },
      {
        "file": "src/containers/user/images/top-img.png",
        "lines": 104
      },
      {
        "file": "src/containers/user/Approve.less",
        "lines": 97
      },
      {
        "file": "src/containers/user/images/result.png",
        "lines": 88
      },
      {
        "file": "src/containers/user/TvLogin.js",
        "lines": 87
      },
      {
        "file": "src/containers/user/MobileUpdate.less",
        "lines": 71
      },
      {
        "file": "src/containers/user/images/headerbg.png",
        "lines": 70
      },
      {
        "file": "src/containers/user/QrCodeVendorLogin.js",
        "lines": 54
      },
      {
        "file": "src/containers/user/RegisterResult.js",
        "lines": 46
      },
      {
        "file": "src/containers/user/QrCodeLogin.js",
        "lines": 42
      },
      {
        "file": "src/containers/user/common/ListItem.js",
        "lines": 35
      },
      {
        "file": "src/containers/user/password_wrap/index.js",
        "lines": 29
      },
      {
        "file": "src/containers/user/password_wrap/index.less",
        "lines": 29
      },
      {
        "file": "src/containers/user/images/bg2.svg",
        "lines": 11
      },
      {
        "file": "src/containers/user/index.js",
        "lines": 10
      },
      {
        "file": "src/containers/user/images/GE Logo.svg",
        "lines": 9
      },
      {
        "file": "src/containers/user/common/components.less",
        "lines": 7
      },
      {
        "file": "src/containers/user/images/bg1.svg",
        "lines": 0
      }
    ],
    "confidence": 0.45
  },
  {
    "key": "hc-apm-mobile::src/containers/assetDispatch",
    "label": "assetDispatch",
    "name": "src/containers/assetDispatch",
    "page": {
      "path": "/assetdispatch",
      "rawPath": "/assetdispatch",
      "name": "assetDispatch",
      "kind": "other",
      "dir": "src/containers/assetDispatch",
      "from": "dir",
      "content": null
    },
    "modules": [
      {
        "name": "assetDispatch",
        "label": "assetDispatch",
        "dir": "src/containers/assetDispatch",
        "type": "功能目录",
        "file": "src/containers/assetDispatch/DeviceReservation/MyReservation/index.js",
        "lines": 486,
        "fileCount": 7,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.75,
        "columnCount": 6,
        "fieldCount": 1,
        "profile": {
          "exports": [],
          "imports": [
            "react",
            "antd-mobile",
            "antd",
            "moment",
            "dva",
            "react-weui",
            "noru-utils",
            "react-redux-form",
            "react-redux"
          ],
          "elements": [
            "Icon",
            "DP",
            "ConfirmContent",
            "Props"
          ],
          "props": [
            "myself",
            "label",
            "router",
            "onDuty",
            "renterInfo",
            "devices",
            "routeParams",
            "cart",
            "rentRequest",
            "dispatch",
            "returnRequest",
            "onChange",
            "renter",
            "rent",
            "location",
            "user",
            "departments"
          ],
          "state": [
            "listData",
            "isLoading",
            "currentPage",
            "pageSize",
            "totalPage",
            "doesSetUnattended",
            "isDetailModalShow",
            "applyState",
            "clinicalDept",
            "myUid",
            "myReservationInfo",
            "currentTab",
            "deviceBasicInfo",
            "disinfectionInfo",
            "currentSubmitted",
            "currentAssetId",
            "remark",
            "maintainTime",
            "workingHours",
            "show",
            "typeLists",
            "historyList",
            "oftenList",
            "List"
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
              "file": "src/containers/assetDispatch/DeviceReservation/MyReservation/index.js",
              "lines": 486
            },
            {
              "file": "src/containers/assetDispatch/AssetDetail/index.tsx",
              "lines": 421
            },
            {
              "file": "src/containers/assetDispatch/RentRequest/index.tsx",
              "lines": 402
            },
            {
              "file": "src/containers/assetDispatch/ReturnRequest/index.tsx",
              "lines": 386
            },
            {
              "file": "src/containers/assetDispatch/DeviceReservation/Disinfection/index.js",
              "lines": 381
            },
            {
              "file": "src/containers/assetDispatch/ForceReturn/DeviceRent.js",
              "lines": 327
            },
            {
              "file": "src/containers/assetDispatch/DeviceReservation/Reservation/index.js",
              "lines": 291
            },
            {
              "file": "src/containers/assetDispatch/DeviceReservation/Reservation/DeviceList.js",
              "lines": 248
            },
            {
              "file": "src/containers/assetDispatch/ForceReturn/DeviceReturn.js",
              "lines": 228
            },
            {
              "file": "src/containers/assetDispatch/common/OrderHeader/index.tsx",
              "lines": 207
            },
            {
              "file": "src/containers/assetDispatch/DeviceReservation/Reservation/index.less",
              "lines": 203
            },
            {
              "file": "src/containers/assetDispatch/RentRequest/RentAssetTypes.js",
              "lines": 202
            },
            {
              "file": "src/containers/assetDispatch/DeviceReservation/AdditionalRecord/index.js",
              "lines": 195
            },
            {
              "file": "src/containers/assetDispatch/DeviceReservation/MyReservation/index.less",
              "lines": 193
            },
            {
              "file": "src/containers/assetDispatch/RentedDevices/index.jsx",
              "lines": 181
            },
            {
              "file": "src/containers/assetDispatch/RequestList/index.tsx",
              "lines": 173
            },
            {
              "file": "src/containers/assetDispatch/ReturnRequest/EditDeviceList.js",
              "lines": 171
            },
            {
              "file": "src/containers/assetDispatch/DeviceReservation/Disinfection/index.less",
              "lines": 168
            },
            {
              "file": "src/containers/assetDispatch/DeviceReservation/Reservation/SearchForm.js",
              "lines": 164
            },
            {
              "file": "src/containers/assetDispatch/ReturnRequest/ReturnAssetTypes.tsx",
              "lines": 162
            },
            {
              "file": "src/containers/assetDispatch/RentRequest/EditDeviceList.js",
              "lines": 159
            },
            {
              "file": "src/containers/assetDispatch/RentRequest/RentRequestInfo.js",
              "lines": 122
            },
            {
              "file": "src/containers/assetDispatch/ReturnRequest/ReturnRequestInfo.js",
              "lines": 114
            },
            {
              "file": "src/containers/assetDispatch/RentRequest/HandleDeviceList.js",
              "lines": 84
            },
            {
              "file": "src/containers/assetDispatch/common/QrScan.ts",
              "lines": 80
            },
            {
              "file": "src/containers/assetDispatch/common/DeviceIdInput/index.js",
              "lines": 79
            },
            {
              "file": "src/containers/assetDispatch/ForceReturn/index.jsx",
              "lines": 71
            },
            {
              "file": "src/containers/assetDispatch/common/PageActions/index.js",
              "lines": 71
            },
            {
              "file": "src/containers/assetDispatch/DeviceReservation/AdditionalRecord/index.less",
              "lines": 69
            },
            {
              "file": "src/containers/assetDispatch/DeviceReservation/Reservation/ReservationInfo.js",
              "lines": 64
            },
            {
              "file": "src/containers/assetDispatch/RentRequest/index.scss",
              "lines": 59
            },
            {
              "file": "src/containers/assetDispatch/DeviceInventory/index.jsx",
              "lines": 58
            },
            {
              "file": "src/containers/assetDispatch/ReturnRequest/index.scss",
              "lines": 57
            },
            {
              "file": "src/containers/assetDispatch/RequestList/index.scss",
              "lines": 51
            },
            {
              "file": "src/containers/assetDispatch/common/TransferSelector.js",
              "lines": 47
            },
            {
              "file": "src/containers/assetDispatch/AssetDetail/index.scss",
              "lines": 46
            },
            {
              "file": "src/containers/assetDispatch/common/consts.ts",
              "lines": 29
            },
            {
              "file": "src/containers/assetDispatch/common/DeviceAccessories.js",
              "lines": 28
            },
            {
              "file": "src/containers/assetDispatch/common/Disinfected.js",
              "lines": 26
            },
            {
              "file": "src/containers/assetDispatch/common/EffortInput.js",
              "lines": 26
            }
          ]
        }
      }
    ],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "swapindex",
        "label": "调剂号码"
      },
      {
        "key": "swapname",
        "label": "设备类型"
      },
      {
        "key": "functiontype",
        "label": "设备型号"
      },
      {
        "key": "makershortname",
        "label": "设备品牌"
      },
      {
        "key": "reservation",
        "label": "操作"
      },
      {
        "key": "createdate",
        "label": "预约时间"
      }
    ],
    "fields": [
      {
        "key": "title",
        "label": "标题",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "title",
        "label": "标题",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [
      {
        "label": "待清洁保养"
      },
      {
        "label": "已清洁保养"
      }
    ],
    "rows": [
      {
        "__id": "hc-apm-mobile::src/containers/assetDispatch#0",
        "swapindex": "调剂号码-57",
        "swapname": "示例用户 C",
        "functiontype": "设备型号-32",
        "makershortname": "示例用户 B",
        "reservation": "操作-78",
        "createdate": "4月13日"
      },
      {
        "__id": "hc-apm-mobile::src/containers/assetDispatch#1",
        "swapindex": "调剂号码-40",
        "swapname": "示例用户 A",
        "functiontype": "设备型号-93",
        "makershortname": "示例用户 A",
        "reservation": "操作-53",
        "createdate": "1月4日"
      },
      {
        "__id": "hc-apm-mobile::src/containers/assetDispatch#2",
        "swapindex": "调剂号码-39",
        "swapname": "示例用户 B",
        "functiontype": "设备型号-84",
        "makershortname": "示例用户 A",
        "reservation": "操作-70",
        "createdate": "2月15日"
      },
      {
        "__id": "hc-apm-mobile::src/containers/assetDispatch#3",
        "swapindex": "调剂号码-46",
        "swapname": "示例用户 A",
        "functiontype": "设备型号-23",
        "makershortname": "示例用户 C",
        "reservation": "操作-97",
        "createdate": "7月22日"
      },
      {
        "__id": "hc-apm-mobile::src/containers/assetDispatch#4",
        "swapindex": "调剂号码-71",
        "swapname": "示例用户 B",
        "functiontype": "设备型号-46",
        "makershortname": "示例用户 C",
        "reservation": "操作-74",
        "createdate": "8月25日"
      },
      {
        "__id": "hc-apm-mobile::src/containers/assetDispatch#5",
        "swapindex": "调剂号码-34",
        "swapname": "示例用户 B",
        "functiontype": "设备型号-15",
        "makershortname": "示例用户 A",
        "reservation": "操作-77",
        "createdate": "9月24日"
      },
      {
        "__id": "hc-apm-mobile::src/containers/assetDispatch#6",
        "swapindex": "调剂号码-37",
        "swapname": "示例用户 A",
        "functiontype": "设备型号-10",
        "makershortname": "示例用户 C",
        "reservation": "操作-68",
        "createdate": "6月3日"
      },
      {
        "__id": "hc-apm-mobile::src/containers/assetDispatch#7",
        "swapindex": "调剂号码-12",
        "swapname": "示例用户 A",
        "functiontype": "设备型号-93",
        "makershortname": "示例用户 C",
        "reservation": "操作-93",
        "createdate": "11月18日"
      }
    ],
    "profile": {
      "exports": [],
      "imports": [
        "react",
        "antd-mobile",
        "antd",
        "moment",
        "dva",
        "react-weui",
        "noru-utils",
        "react-redux-form",
        "react-redux"
      ],
      "elements": [
        "Icon",
        "DP",
        "ConfirmContent",
        "Props"
      ],
      "props": [
        "myself",
        "label",
        "router",
        "onDuty",
        "renterInfo",
        "devices",
        "routeParams",
        "cart",
        "rentRequest",
        "dispatch",
        "returnRequest",
        "onChange",
        "renter",
        "rent",
        "location",
        "user",
        "departments"
      ],
      "state": [
        "listData",
        "isLoading",
        "currentPage",
        "pageSize",
        "totalPage",
        "doesSetUnattended",
        "isDetailModalShow",
        "applyState",
        "clinicalDept",
        "myUid",
        "myReservationInfo",
        "currentTab",
        "deviceBasicInfo",
        "disinfectionInfo",
        "currentSubmitted",
        "currentAssetId",
        "remark",
        "maintainTime",
        "workingHours",
        "show",
        "typeLists",
        "historyList",
        "oftenList",
        "List"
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
        "file": "src/containers/assetDispatch/DeviceReservation/MyReservation/index.js",
        "lines": 486
      },
      {
        "file": "src/containers/assetDispatch/AssetDetail/index.tsx",
        "lines": 421
      },
      {
        "file": "src/containers/assetDispatch/RentRequest/index.tsx",
        "lines": 402
      },
      {
        "file": "src/containers/assetDispatch/ReturnRequest/index.tsx",
        "lines": 386
      },
      {
        "file": "src/containers/assetDispatch/DeviceReservation/Disinfection/index.js",
        "lines": 381
      },
      {
        "file": "src/containers/assetDispatch/ForceReturn/DeviceRent.js",
        "lines": 327
      },
      {
        "file": "src/containers/assetDispatch/DeviceReservation/Reservation/index.js",
        "lines": 291
      },
      {
        "file": "src/containers/assetDispatch/DeviceReservation/Reservation/DeviceList.js",
        "lines": 248
      },
      {
        "file": "src/containers/assetDispatch/ForceReturn/DeviceReturn.js",
        "lines": 228
      },
      {
        "file": "src/containers/assetDispatch/common/OrderHeader/index.tsx",
        "lines": 207
      },
      {
        "file": "src/containers/assetDispatch/DeviceReservation/Reservation/index.less",
        "lines": 203
      },
      {
        "file": "src/containers/assetDispatch/RentRequest/RentAssetTypes.js",
        "lines": 202
      },
      {
        "file": "src/containers/assetDispatch/DeviceReservation/AdditionalRecord/index.js",
        "lines": 195
      },
      {
        "file": "src/containers/assetDispatch/DeviceReservation/MyReservation/index.less",
        "lines": 193
      },
      {
        "file": "src/containers/assetDispatch/RentedDevices/index.jsx",
        "lines": 181
      },
      {
        "file": "src/containers/assetDispatch/RequestList/index.tsx",
        "lines": 173
      },
      {
        "file": "src/containers/assetDispatch/ReturnRequest/EditDeviceList.js",
        "lines": 171
      },
      {
        "file": "src/containers/assetDispatch/DeviceReservation/Disinfection/index.less",
        "lines": 168
      },
      {
        "file": "src/containers/assetDispatch/DeviceReservation/Reservation/SearchForm.js",
        "lines": 164
      },
      {
        "file": "src/containers/assetDispatch/ReturnRequest/ReturnAssetTypes.tsx",
        "lines": 162
      },
      {
        "file": "src/containers/assetDispatch/RentRequest/EditDeviceList.js",
        "lines": 159
      },
      {
        "file": "src/containers/assetDispatch/RentRequest/RentRequestInfo.js",
        "lines": 122
      },
      {
        "file": "src/containers/assetDispatch/ReturnRequest/ReturnRequestInfo.js",
        "lines": 114
      },
      {
        "file": "src/containers/assetDispatch/RentRequest/HandleDeviceList.js",
        "lines": 84
      },
      {
        "file": "src/containers/assetDispatch/common/QrScan.ts",
        "lines": 80
      },
      {
        "file": "src/containers/assetDispatch/common/DeviceIdInput/index.js",
        "lines": 79
      },
      {
        "file": "src/containers/assetDispatch/ForceReturn/index.jsx",
        "lines": 71
      },
      {
        "file": "src/containers/assetDispatch/common/PageActions/index.js",
        "lines": 71
      },
      {
        "file": "src/containers/assetDispatch/DeviceReservation/AdditionalRecord/index.less",
        "lines": 69
      },
      {
        "file": "src/containers/assetDispatch/DeviceReservation/Reservation/ReservationInfo.js",
        "lines": 64
      },
      {
        "file": "src/containers/assetDispatch/RentRequest/index.scss",
        "lines": 59
      },
      {
        "file": "src/containers/assetDispatch/DeviceInventory/index.jsx",
        "lines": 58
      },
      {
        "file": "src/containers/assetDispatch/ReturnRequest/index.scss",
        "lines": 57
      },
      {
        "file": "src/containers/assetDispatch/RequestList/index.scss",
        "lines": 51
      },
      {
        "file": "src/containers/assetDispatch/common/TransferSelector.js",
        "lines": 47
      },
      {
        "file": "src/containers/assetDispatch/AssetDetail/index.scss",
        "lines": 46
      },
      {
        "file": "src/containers/assetDispatch/common/consts.ts",
        "lines": 29
      },
      {
        "file": "src/containers/assetDispatch/common/DeviceAccessories.js",
        "lines": 28
      },
      {
        "file": "src/containers/assetDispatch/common/Disinfected.js",
        "lines": 26
      },
      {
        "file": "src/containers/assetDispatch/common/EffortInput.js",
        "lines": 26
      }
    ],
    "confidence": 0.75
  },
  {
    "key": "hc-apm-mobile::src/containers/zkb",
    "label": "zkb",
    "name": "src/containers/zkb",
    "page": {
      "path": "/zkb",
      "rawPath": "/zkb",
      "name": "zkb",
      "kind": "other",
      "dir": "src/containers/zkb",
      "from": "dir",
      "content": {
        "labels": [],
        "stateKeys": [
          "valueMsg",
          "validMessage",
          "osscPartNo",
          "weekValidMessage",
          "applyNumValidMessage",
          "auditFlag",
          "zkbContract",
          "zkbPartOrderReturnList",
          "fieldLabels",
          "data",
          "v2_blobObjectList",
          "zkbPartOrderCat",
          "dataSource",
          "haveTrainCourseFlag",
          "columns",
          "repairFlag",
          "open",
          "feData",
          "checkboxValue",
          "feLoading",
          "val",
          "textValue"
        ],
        "actions": [],
        "enums": [],
        "actionFns": [],
        "components": [
          {
            "name": "ZkbCard",
            "from": "./ZkbCard"
          },
          {
            "name": "ApplyCard",
            "from": "./ApplyCard"
          },
          {
            "name": "DefaultCard",
            "from": "./Card"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "zkb",
        "label": "zkb",
        "dir": "src/containers/zkb",
        "type": "功能目录",
        "file": "src/containers/zkb/index.js",
        "lines": 1729,
        "fileCount": 7,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 5,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "react",
            "react-redux",
            "antd",
            "react-router",
            "moment",
            "query-string",
            "immutable"
          ],
          "elements": [
            "Option"
          ],
          "props": [
            "form",
            "callSelect",
            "zkbCat",
            "highSnNo",
            "children",
            "apply"
          ],
          "state": [
            "apply",
            "orderT",
            "dataSource",
            "onlineData",
            "data",
            "comment",
            "commercial",
            "allNew",
            "provideNewContract",
            "loading",
            "fileList"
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
              "file": "src/containers/zkb/index.js",
              "lines": 1729
            },
            {
              "file": "src/containers/zkb/zkbApply/ZkbApply.js",
              "lines": 1506
            },
            {
              "file": "src/containers/zkb/json.js",
              "lines": 1484
            },
            {
              "file": "src/containers/zkb/ZkbFro.js",
              "lines": 604
            },
            {
              "file": "src/containers/zkb/zkbApply/json.js",
              "lines": 496
            },
            {
              "file": "src/containers/zkb/zkbApply/ApplyCard.js",
              "lines": 293
            },
            {
              "file": "src/containers/zkb/zkbNewList/default.js",
              "lines": 267
            },
            {
              "file": "src/containers/zkb/zkbNewList/ZkbNewApply.js",
              "lines": 255
            },
            {
              "file": "src/containers/zkb/zkbspecified/zkbspecified.js",
              "lines": 226
            },
            {
              "file": "src/containers/zkb/ApplyCard.js",
              "lines": 224
            },
            {
              "file": "src/containers/zkb/zkbList/ZkbList.js",
              "lines": 214
            },
            {
              "file": "src/containers/zkb/ZkbHistory.js",
              "lines": 171
            },
            {
              "file": "src/containers/zkb/zkbList/hooks.js",
              "lines": 117
            },
            {
              "file": "src/containers/zkb/Card.js",
              "lines": 116
            },
            {
              "file": "src/containers/zkb/ZkbCard.js",
              "lines": 88
            },
            {
              "file": "src/containers/zkb/zkbList/zkblist.less",
              "lines": 76
            },
            {
              "file": "src/containers/zkb/zkbspecified/zkbspecified.less",
              "lines": 76
            },
            {
              "file": "src/containers/zkb/style.scss",
              "lines": 40
            },
            {
              "file": "src/containers/zkb/zkbApply/apply.less",
              "lines": 40
            },
            {
              "file": "src/containers/zkb/zkbNewList/index.less",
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
        "label": "设备名称"
      },
      {
        "key": "systemId",
        "label": "sys ID"
      },
      {
        "key": "srNum",
        "label": "报修单号"
      },
      {
        "key": "remark",
        "label": "产品型号"
      },
      {
        "key": "usBackUpName",
        "label": "backUp"
      }
    ],
    "fields": [
      {
        "key": "name",
        "label": "设备名称",
        "type": "input"
      },
      {
        "key": "systemId",
        "label": "sys ID",
        "type": "input"
      },
      {
        "key": "srNum",
        "label": "报修单号",
        "type": "input"
      },
      {
        "key": "remark",
        "label": "产品型号",
        "type": "input"
      },
      {
        "key": "usBackUpName",
        "label": "backUp",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "name",
        "label": "设备名称",
        "type": "input"
      },
      {
        "key": "systemId",
        "label": "sys ID",
        "type": "input"
      },
      {
        "key": "srNum",
        "label": "报修单号",
        "type": "input"
      },
      {
        "key": "remark",
        "label": "产品型号",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "hc-apm-mobile::src/containers/zkb#0",
        "name": "示例用户 C",
        "systemId": "sys ID-85",
        "srNum": "575",
        "remark": "产品型号-49",
        "usBackUpName": "示例用户 B"
      },
      {
        "__id": "hc-apm-mobile::src/containers/zkb#1",
        "name": "示例用户 A",
        "systemId": "sys ID-78",
        "srNum": "846",
        "remark": "产品型号-40",
        "usBackUpName": "示例用户 C"
      },
      {
        "__id": "hc-apm-mobile::src/containers/zkb#2",
        "name": "示例用户 C",
        "systemId": "sys ID-67",
        "srNum": "509",
        "remark": "产品型号-35",
        "usBackUpName": "示例用户 A"
      },
      {
        "__id": "hc-apm-mobile::src/containers/zkb#3",
        "name": "示例用户 C",
        "systemId": "sys ID-16",
        "srNum": "644",
        "remark": "产品型号-20",
        "usBackUpName": "示例用户 B"
      },
      {
        "__id": "hc-apm-mobile::src/containers/zkb#4",
        "name": "示例用户 A",
        "systemId": "sys ID-23",
        "srNum": "455",
        "remark": "产品型号-85",
        "usBackUpName": "示例用户 A"
      },
      {
        "__id": "hc-apm-mobile::src/containers/zkb#5",
        "name": "示例用户 B",
        "systemId": "sys ID-78",
        "srNum": "150",
        "remark": "产品型号-46",
        "usBackUpName": "示例用户 C"
      },
      {
        "__id": "hc-apm-mobile::src/containers/zkb#6",
        "name": "示例用户 C",
        "systemId": "sys ID-11",
        "srNum": "221",
        "remark": "产品型号-79",
        "usBackUpName": "示例用户 A"
      },
      {
        "__id": "hc-apm-mobile::src/containers/zkb#7",
        "name": "示例用户 B",
        "systemId": "sys ID-98",
        "srNum": "132",
        "remark": "产品型号-76",
        "usBackUpName": "示例用户 C"
      }
    ],
    "profile": {
      "exports": [],
      "imports": [
        "react",
        "react-redux",
        "antd",
        "react-router",
        "moment",
        "query-string",
        "immutable"
      ],
      "elements": [
        "Option"
      ],
      "props": [
        "form",
        "callSelect",
        "zkbCat",
        "highSnNo",
        "children",
        "apply"
      ],
      "state": [
        "apply",
        "orderT",
        "dataSource",
        "onlineData",
        "data",
        "comment",
        "commercial",
        "allNew",
        "provideNewContract",
        "loading",
        "fileList"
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
        "file": "src/containers/zkb/index.js",
        "lines": 1729
      },
      {
        "file": "src/containers/zkb/zkbApply/ZkbApply.js",
        "lines": 1506
      },
      {
        "file": "src/containers/zkb/json.js",
        "lines": 1484
      },
      {
        "file": "src/containers/zkb/ZkbFro.js",
        "lines": 604
      },
      {
        "file": "src/containers/zkb/zkbApply/json.js",
        "lines": 496
      },
      {
        "file": "src/containers/zkb/zkbApply/ApplyCard.js",
        "lines": 293
      },
      {
        "file": "src/containers/zkb/zkbNewList/default.js",
        "lines": 267
      },
      {
        "file": "src/containers/zkb/zkbNewList/ZkbNewApply.js",
        "lines": 255
      },
      {
        "file": "src/containers/zkb/zkbspecified/zkbspecified.js",
        "lines": 226
      },
      {
        "file": "src/containers/zkb/ApplyCard.js",
        "lines": 224
      },
      {
        "file": "src/containers/zkb/zkbList/ZkbList.js",
        "lines": 214
      },
      {
        "file": "src/containers/zkb/ZkbHistory.js",
        "lines": 171
      },
      {
        "file": "src/containers/zkb/zkbList/hooks.js",
        "lines": 117
      },
      {
        "file": "src/containers/zkb/Card.js",
        "lines": 116
      },
      {
        "file": "src/containers/zkb/ZkbCard.js",
        "lines": 88
      },
      {
        "file": "src/containers/zkb/zkbList/zkblist.less",
        "lines": 76
      },
      {
        "file": "src/containers/zkb/zkbspecified/zkbspecified.less",
        "lines": 76
      },
      {
        "file": "src/containers/zkb/style.scss",
        "lines": 40
      },
      {
        "file": "src/containers/zkb/zkbApply/apply.less",
        "lines": 40
      },
      {
        "file": "src/containers/zkb/zkbNewList/index.less",
        "lines": 10
      }
    ],
    "confidence": 0.35
  },
  {
    "key": "hc-apm-mobile::src/containers/connectivity",
    "label": "connectivity",
    "name": "src/containers/connectivity",
    "page": {
      "path": "/connectivity",
      "rawPath": "/connectivity",
      "name": "connectivity",
      "kind": "other",
      "dir": "src/containers/connectivity",
      "from": "dir",
      "content": null
    },
    "modules": [
      {
        "name": "connectivity",
        "label": "connectivity",
        "dir": "src/containers/connectivity",
        "type": "功能目录",
        "file": "src/containers/connectivity/usability/index.js",
        "lines": 105,
        "fileCount": 7,
        "empty": "",
        "pattern": "chart",
        "patternLabel": "图表看板",
        "confidence": 0.35,
        "columnCount": 4,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Usability",
            "ChannelActicle",
            "Detail",
            "searcCont",
            "search",
            "default"
          ],
          "imports": [
            "react",
            "react-router",
            "antd-mobile",
            "react-redux",
            "react-countup",
            "antd",
            "moment"
          ],
          "elements": [
            "Icon",
            "UsabilityHeader",
            "HeaderData",
            "Items",
            "SelectOpt",
            "RadioGroup",
            "PullToRefreshList",
            "ActicleItem",
            "IframeBox",
            "DetailEchart",
            "Link",
            "MoreInfo"
          ],
          "props": [
            "telephone",
            "data",
            "location"
          ],
          "state": [
            "pageLoading",
            "indexData",
            "city",
            "mth",
            "tabs",
            "slideShow",
            "favor",
            "updateModal",
            "echartTimeT",
            "optionEchart",
            "value",
            "pageNum",
            "words"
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
              "file": "src/containers/connectivity/study/study.less",
              "lines": 772
            },
            {
              "file": "src/containers/connectivity/study/images/comingSoon.svg",
              "lines": 679
            },
            {
              "file": "src/containers/connectivity/study/common/components.less",
              "lines": 516
            },
            {
              "file": "src/containers/connectivity/study/studyIndex.js",
              "lines": 466
            },
            {
              "file": "src/containers/connectivity/study/common/ActicleItem.js",
              "lines": 311
            },
            {
              "file": "src/containers/connectivity/study/channelActicle.js",
              "lines": 304
            },
            {
              "file": "src/containers/connectivity/study/images/success.svg",
              "lines": 280
            },
            {
              "file": "src/containers/connectivity/usability/dataDetail.js",
              "lines": 271
            },
            {
              "file": "src/containers/connectivity/study/searcCont.js",
              "lines": 261
            },
            {
              "file": "src/containers/connectivity/study/images/0.svg",
              "lines": 230
            },
            {
              "file": "src/containers/connectivity/study/images/image_form.svg",
              "lines": 211
            },
            {
              "file": "src/containers/connectivity/study/images/Group16.svg",
              "lines": 210
            },
            {
              "file": "src/containers/connectivity/study/images/Group30.svg",
              "lines": 174
            },
            {
              "file": "src/containers/connectivity/study/images/apply.png",
              "lines": 151
            },
            {
              "file": "src/containers/connectivity/study/search.js",
              "lines": 145
            },
            {
              "file": "src/containers/connectivity/usability/usability.less",
              "lines": 142
            },
            {
              "file": "src/containers/connectivity/study/scoreUpdata.js",
              "lines": 138
            },
            {
              "file": "src/containers/connectivity/study/images/Group22.svg",
              "lines": 135
            },
            {
              "file": "src/containers/connectivity/study/images/homeX1.png",
              "lines": 134
            },
            {
              "file": "src/containers/connectivity/usability/images/image2.jpg",
              "lines": 130
            },
            {
              "file": "src/containers/connectivity/study/userScore.js",
              "lines": 129
            },
            {
              "file": "src/containers/connectivity/study/images/eng-course.png",
              "lines": 113
            },
            {
              "file": "src/containers/connectivity/study/images/mk-state.png",
              "lines": 106
            },
            {
              "file": "src/containers/connectivity/study/images/Group26.svg",
              "lines": 105
            },
            {
              "file": "src/containers/connectivity/usability/index.js",
              "lines": 105
            },
            {
              "file": "src/containers/connectivity/study/common/StudyHeader.js",
              "lines": 104
            },
            {
              "file": "src/containers/connectivity/usability/images/image1.jpg",
              "lines": 103
            },
            {
              "file": "src/containers/connectivity/study/images/search.png",
              "lines": 101
            },
            {
              "file": "src/containers/connectivity/study/images/notfound.svg",
              "lines": 96
            },
            {
              "file": "src/containers/connectivity/study/images/Group32.svg",
              "lines": 93
            },
            {
              "file": "src/containers/connectivity/study/images/favor.png",
              "lines": 93
            },
            {
              "file": "src/containers/connectivity/usability/common/components.less",
              "lines": 87
            },
            {
              "file": "src/containers/connectivity/study/common/ListItem.js",
              "lines": 75
            },
            {
              "file": "src/containers/connectivity/study/scoreList.js",
              "lines": 72
            },
            {
              "file": "src/containers/connectivity/study/studyStatus.js",
              "lines": 62
            },
            {
              "file": "src/containers/connectivity/usability/common/item.js",
              "lines": 61
            },
            {
              "file": "src/containers/connectivity/study/images/svg.js",
              "lines": 60
            },
            {
              "file": "src/containers/connectivity/study/common/MyCarousel.js",
              "lines": 53
            },
            {
              "file": "src/containers/connectivity/study/scoreInfo.js",
              "lines": 46
            },
            {
              "file": "src/containers/connectivity/study/common/RankItem.js",
              "lines": 40
            }
          ]
        }
      }
    ],
    "pattern": "chart",
    "patternLabel": "图表看板",
    "columns": [
      {
        "key": "title",
        "label": "标题"
      },
      {
        "key": "id",
        "label": "ID"
      },
      {
        "key": "type",
        "label": "类型"
      },
      {
        "key": "url",
        "label": "url字段"
      }
    ],
    "fields": [
      {
        "key": "title",
        "label": "标题",
        "type": "input"
      },
      {
        "key": "id",
        "label": "ID",
        "type": "input"
      },
      {
        "key": "type",
        "label": "类型",
        "type": "input"
      },
      {
        "key": "url",
        "label": "url字段",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "title",
        "label": "标题",
        "type": "input"
      },
      {
        "key": "id",
        "label": "ID",
        "type": "input"
      },
      {
        "key": "type",
        "label": "类型",
        "type": "input"
      },
      {
        "key": "url",
        "label": "url字段",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "hc-apm-mobile::src/containers/connectivity#0",
        "title": "标题-95",
        "id": "ID-2453",
        "type": "类型-65",
        "url": "url字段-30"
      },
      {
        "__id": "hc-apm-mobile::src/containers/connectivity#1",
        "title": "标题-62",
        "id": "ID-3670",
        "type": "类型-16",
        "url": "url字段-21"
      },
      {
        "__id": "hc-apm-mobile::src/containers/connectivity#2",
        "title": "标题-43",
        "id": "ID-4712",
        "type": "类型-19",
        "url": "url字段-92"
      },
      {
        "__id": "hc-apm-mobile::src/containers/connectivity#3",
        "title": "标题-34",
        "id": "ID-9811",
        "type": "类型-98",
        "url": "url字段-41"
      },
      {
        "__id": "hc-apm-mobile::src/containers/connectivity#4",
        "title": "标题-63",
        "id": "ID-8429",
        "type": "类型-99",
        "url": "url字段-68"
      },
      {
        "__id": "hc-apm-mobile::src/containers/connectivity#5",
        "title": "标题-96",
        "id": "ID-4779",
        "type": "类型-76",
        "url": "url字段-53"
      },
      {
        "__id": "hc-apm-mobile::src/containers/connectivity#6",
        "title": "标题-49",
        "id": "ID-1344",
        "type": "类型-53",
        "url": "url字段-30"
      },
      {
        "__id": "hc-apm-mobile::src/containers/connectivity#7",
        "title": "标题-60",
        "id": "ID-9893",
        "type": "类型-96",
        "url": "url字段-19"
      }
    ],
    "profile": {
      "exports": [
        "Usability",
        "ChannelActicle",
        "Detail",
        "searcCont",
        "search",
        "default"
      ],
      "imports": [
        "react",
        "react-router",
        "antd-mobile",
        "react-redux",
        "react-countup",
        "antd",
        "moment"
      ],
      "elements": [
        "Icon",
        "UsabilityHeader",
        "HeaderData",
        "Items",
        "SelectOpt",
        "RadioGroup",
        "PullToRefreshList",
        "ActicleItem",
        "IframeBox",
        "DetailEchart",
        "Link",
        "MoreInfo"
      ],
      "props": [
        "telephone",
        "data",
        "location"
      ],
      "state": [
        "pageLoading",
        "indexData",
        "city",
        "mth",
        "tabs",
        "slideShow",
        "favor",
        "updateModal",
        "echartTimeT",
        "optionEchart",
        "value",
        "pageNum",
        "words"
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
        "file": "src/containers/connectivity/study/study.less",
        "lines": 772
      },
      {
        "file": "src/containers/connectivity/study/images/comingSoon.svg",
        "lines": 679
      },
      {
        "file": "src/containers/connectivity/study/common/components.less",
        "lines": 516
      },
      {
        "file": "src/containers/connectivity/study/studyIndex.js",
        "lines": 466
      },
      {
        "file": "src/containers/connectivity/study/common/ActicleItem.js",
        "lines": 311
      },
      {
        "file": "src/containers/connectivity/study/channelActicle.js",
        "lines": 304
      },
      {
        "file": "src/containers/connectivity/study/images/success.svg",
        "lines": 280
      },
      {
        "file": "src/containers/connectivity/usability/dataDetail.js",
        "lines": 271
      },
      {
        "file": "src/containers/connectivity/study/searcCont.js",
        "lines": 261
      },
      {
        "file": "src/containers/connectivity/study/images/0.svg",
        "lines": 230
      },
      {
        "file": "src/containers/connectivity/study/images/image_form.svg",
        "lines": 211
      },
      {
        "file": "src/containers/connectivity/study/images/Group16.svg",
        "lines": 210
      },
      {
        "file": "src/containers/connectivity/study/images/Group30.svg",
        "lines": 174
      },
      {
        "file": "src/containers/connectivity/study/images/apply.png",
        "lines": 151
      },
      {
        "file": "src/containers/connectivity/study/search.js",
        "lines": 145
      },
      {
        "file": "src/containers/connectivity/usability/usability.less",
        "lines": 142
      },
      {
        "file": "src/containers/connectivity/study/scoreUpdata.js",
        "lines": 138
      },
      {
        "file": "src/containers/connectivity/study/images/Group22.svg",
        "lines": 135
      },
      {
        "file": "src/containers/connectivity/study/images/homeX1.png",
        "lines": 134
      },
      {
        "file": "src/containers/connectivity/usability/images/image2.jpg",
        "lines": 130
      },
      {
        "file": "src/containers/connectivity/study/userScore.js",
        "lines": 129
      },
      {
        "file": "src/containers/connectivity/study/images/eng-course.png",
        "lines": 113
      },
      {
        "file": "src/containers/connectivity/study/images/mk-state.png",
        "lines": 106
      },
      {
        "file": "src/containers/connectivity/study/images/Group26.svg",
        "lines": 105
      },
      {
        "file": "src/containers/connectivity/usability/index.js",
        "lines": 105
      },
      {
        "file": "src/containers/connectivity/study/common/StudyHeader.js",
        "lines": 104
      },
      {
        "file": "src/containers/connectivity/usability/images/image1.jpg",
        "lines": 103
      },
      {
        "file": "src/containers/connectivity/study/images/search.png",
        "lines": 101
      },
      {
        "file": "src/containers/connectivity/study/images/notfound.svg",
        "lines": 96
      },
      {
        "file": "src/containers/connectivity/study/images/Group32.svg",
        "lines": 93
      },
      {
        "file": "src/containers/connectivity/study/images/favor.png",
        "lines": 93
      },
      {
        "file": "src/containers/connectivity/usability/common/components.less",
        "lines": 87
      },
      {
        "file": "src/containers/connectivity/study/common/ListItem.js",
        "lines": 75
      },
      {
        "file": "src/containers/connectivity/study/scoreList.js",
        "lines": 72
      },
      {
        "file": "src/containers/connectivity/study/studyStatus.js",
        "lines": 62
      },
      {
        "file": "src/containers/connectivity/usability/common/item.js",
        "lines": 61
      },
      {
        "file": "src/containers/connectivity/study/images/svg.js",
        "lines": 60
      },
      {
        "file": "src/containers/connectivity/study/common/MyCarousel.js",
        "lines": 53
      },
      {
        "file": "src/containers/connectivity/study/scoreInfo.js",
        "lines": 46
      },
      {
        "file": "src/containers/connectivity/study/common/RankItem.js",
        "lines": 40
      }
    ],
    "confidence": 0.35
  },
  {
    "key": "hc-apm-mobile::src/containers/report",
    "label": "report",
    "name": "src/containers/report",
    "page": {
      "path": "/report",
      "rawPath": "/report",
      "name": "report",
      "kind": "other",
      "dir": "src/containers/report",
      "from": "dir",
      "content": null
    },
    "modules": [
      {
        "name": "report",
        "label": "报表分析",
        "dir": "src/containers/report",
        "type": "功能目录",
        "file": "src/containers/report/health/index.js",
        "lines": 494,
        "fileCount": 7,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 4,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "FeedBack",
            "SurgeryPB",
            "getData",
            "default"
          ],
          "imports": [
            "react",
            "react-router",
            "moment",
            "react-redux",
            "antd",
            "antd-mobile",
            "@components",
            "@constants",
            "prop-types"
          ],
          "elements": [
            "Option"
          ],
          "props": [
            "form",
            "onChange",
            "value",
            "defaultValue",
            "mode",
            "getFieldDecorator",
            "rows",
            "placeholder",
            "title",
            "autoSave",
            "maxCount",
            "rowSpan"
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
              "file": "src/containers/report/pm/config/Configs.js",
              "lines": 4558
            },
            {
              "file": "src/containers/report/pm/edit.js",
              "lines": 1095
            },
            {
              "file": "src/containers/report/pm/ICS/IGS 7.png",
              "lines": 1082
            },
            {
              "file": "src/containers/report/annual/annual.js",
              "lines": 945
            },
            {
              "file": "src/containers/report/pm/view/tableViewData.js",
              "lines": 942
            },
            {
              "file": "src/containers/report/pm/DR/D8000.png",
              "lines": 860
            },
            {
              "file": "src/containers/report/pm/DR/XR650.png",
              "lines": 860
            },
            {
              "file": "src/containers/report/health/index.less",
              "lines": 762
            },
            {
              "file": "src/containers/report/annual/annual.less",
              "lines": 719
            },
            {
              "file": "src/containers/report/pm/view/USView.js",
              "lines": 678
            },
            {
              "file": "src/containers/report/pm/view/PMView.js",
              "lines": 670
            },
            {
              "file": "src/containers/report/annual/img/bg_long.jpg",
              "lines": 623
            },
            {
              "file": "src/containers/report/quarterlyReport/layout/AllDevice.js",
              "lines": 616
            },
            {
              "file": "src/containers/report/pm/ICS/Innova X1X1 & IGS 6.png",
              "lines": 596
            },
            {
              "file": "src/containers/report/quarterlyReport/quarterly.less",
              "lines": 584
            },
            {
              "file": "src/containers/report/pm/firstcall/firstcallConfig.js",
              "lines": 567
            },
            {
              "file": "src/containers/report/health/components.js",
              "lines": 565
            },
            {
              "file": "src/containers/report/annual/img/Asset 86.png",
              "lines": 524
            },
            {
              "file": "src/containers/report/health/index.js",
              "lines": 494
            },
            {
              "file": "src/containers/report/pm/DR/XR 656 G3.png",
              "lines": 480
            },
            {
              "file": "src/containers/report/pm/Mammo/Seno Pristina.png",
              "lines": 468
            },
            {
              "file": "src/containers/report/pm/view/view.less",
              "lines": 454
            },
            {
              "file": "src/containers/report/annual/img/bg_loading.png",
              "lines": 451
            },
            {
              "file": "src/containers/report/pm/ICS/Innova 2000.jpg",
              "lines": 396
            },
            {
              "file": "src/containers/report/pm/images/background.png",
              "lines": 396
            },
            {
              "file": "src/containers/report/pm/DR/515&575.png",
              "lines": 395
            },
            {
              "file": "src/containers/report/pm/DR/XR656 G2.png",
              "lines": 370
            },
            {
              "file": "src/containers/report/annual/img/Asset 77.png",
              "lines": 343
            },
            {
              "file": "src/containers/report/health/svg.js",
              "lines": 338
            },
            {
              "file": "src/containers/report/annual/img/anuual-logo.jpg",
              "lines": 324
            },
            {
              "file": "src/containers/report/quarterlyReport/components/echartsItem.js",
              "lines": 279
            },
            {
              "file": "src/containers/report/quarterlyReport/layout/GErepair.js",
              "lines": 266
            },
            {
              "file": "src/containers/report/pm/view/USView.less",
              "lines": 249
            },
            {
              "file": "src/containers/report/pm/config/ePmConfig.js",
              "lines": 244
            },
            {
              "file": "src/containers/report/pm/DR/D6000 II.jpg",
              "lines": 239
            },
            {
              "file": "src/containers/report/pm/templates.js",
              "lines": 238
            },
            {
              "file": "src/containers/report/pm/firstcall/firstcallView.js",
              "lines": 237
            },
            {
              "file": "src/containers/report/pm/firstcall/FListItem.js",
              "lines": 236
            },
            {
              "file": "src/containers/report/quarterlyReport/quarterly.js",
              "lines": 226
            },
            {
              "file": "src/containers/report/pm/view/diView.js",
              "lines": 224
            }
          ]
        }
      },
      {
        "name": "MonthSelect",
        "label": "MonthSelect",
        "dir": "src/containers/report/quarterlyReport/components/MonthSelect.js",
        "type": "自研组件",
        "file": "src/containers/report/quarterlyReport/components/MonthSelect.js",
        "lines": 77,
        "fileCount": 1,
        "empty": "",
        "pattern": "chart",
        "patternLabel": "图表看板",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "react",
            "antd",
            "moment"
          ],
          "elements": [],
          "props": [],
          "state": [
            "selectedList",
            "dateOption",
            "date"
          ],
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
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "Items",
        "label": "保养检测项目"
      },
      {
        "key": "purpose",
        "label": "检测目的"
      },
      {
        "key": "period",
        "label": "周期"
      },
      {
        "key": "comments",
        "label": "完成状况及说明"
      }
    ],
    "fields": [
      {
        "key": "Items",
        "label": "保养检测项目",
        "type": "input"
      },
      {
        "key": "purpose",
        "label": "检测目的",
        "type": "input"
      },
      {
        "key": "period",
        "label": "周期",
        "type": "input"
      },
      {
        "key": "comments",
        "label": "完成状况及说明",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "Items",
        "label": "保养检测项目",
        "type": "input"
      },
      {
        "key": "purpose",
        "label": "检测目的",
        "type": "input"
      },
      {
        "key": "period",
        "label": "周期",
        "type": "input"
      },
      {
        "key": "comments",
        "label": "完成状况及说明",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "hc-apm-mobile::src/containers/report#0",
        "Items": "保养检测项目-76",
        "purpose": "检测目的-94",
        "period": "周期-55",
        "comments": "完成状况及说明-96"
      },
      {
        "__id": "hc-apm-mobile::src/containers/report#1",
        "Items": "保养检测项目-53",
        "purpose": "检测目的-77",
        "period": "周期-98",
        "comments": "完成状况及说明-57"
      },
      {
        "__id": "hc-apm-mobile::src/containers/report#2",
        "Items": "保养检测项目-26",
        "purpose": "检测目的-80",
        "period": "周期-53",
        "comments": "完成状况及说明-52"
      },
      {
        "__id": "hc-apm-mobile::src/containers/report#3",
        "Items": "保养检测项目-65",
        "purpose": "检测目的-53",
        "period": "周期-64",
        "comments": "完成状况及说明-43"
      },
      {
        "__id": "hc-apm-mobile::src/containers/report#4",
        "Items": "保养检测项目-96",
        "purpose": "检测目的-36",
        "period": "周期-43",
        "comments": "完成状况及说明-94"
      },
      {
        "__id": "hc-apm-mobile::src/containers/report#5",
        "Items": "保养检测项目-43",
        "purpose": "检测目的-83",
        "period": "周期-52",
        "comments": "完成状况及说明-71"
      },
      {
        "__id": "hc-apm-mobile::src/containers/report#6",
        "Items": "保养检测项目-42",
        "purpose": "检测目的-44",
        "period": "周期-15",
        "comments": "完成状况及说明-56"
      },
      {
        "__id": "hc-apm-mobile::src/containers/report#7",
        "Items": "保养检测项目-59",
        "purpose": "检测目的-47",
        "period": "周期-78",
        "comments": "完成状况及说明-35"
      }
    ],
    "profile": {
      "exports": [
        "FeedBack",
        "SurgeryPB",
        "getData",
        "default"
      ],
      "imports": [
        "react",
        "react-router",
        "moment",
        "react-redux",
        "antd",
        "antd-mobile",
        "@components",
        "@constants",
        "prop-types"
      ],
      "elements": [
        "Option"
      ],
      "props": [
        "form",
        "onChange",
        "value",
        "defaultValue",
        "mode",
        "getFieldDecorator",
        "rows",
        "placeholder",
        "title",
        "autoSave",
        "maxCount",
        "rowSpan"
      ],
      "state": [
        "selectedList",
        "dateOption",
        "date"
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
        "file": "src/containers/report/pm/config/Configs.js",
        "lines": 4558
      },
      {
        "file": "src/containers/report/pm/edit.js",
        "lines": 1095
      },
      {
        "file": "src/containers/report/pm/ICS/IGS 7.png",
        "lines": 1082
      },
      {
        "file": "src/containers/report/annual/annual.js",
        "lines": 945
      },
      {
        "file": "src/containers/report/pm/view/tableViewData.js",
        "lines": 942
      },
      {
        "file": "src/containers/report/pm/DR/D8000.png",
        "lines": 860
      },
      {
        "file": "src/containers/report/pm/DR/XR650.png",
        "lines": 860
      },
      {
        "file": "src/containers/report/health/index.less",
        "lines": 762
      },
      {
        "file": "src/containers/report/annual/annual.less",
        "lines": 719
      },
      {
        "file": "src/containers/report/pm/view/USView.js",
        "lines": 678
      },
      {
        "file": "src/containers/report/pm/view/PMView.js",
        "lines": 670
      },
      {
        "file": "src/containers/report/annual/img/bg_long.jpg",
        "lines": 623
      },
      {
        "file": "src/containers/report/quarterlyReport/layout/AllDevice.js",
        "lines": 616
      },
      {
        "file": "src/containers/report/pm/ICS/Innova X1X1 & IGS 6.png",
        "lines": 596
      },
      {
        "file": "src/containers/report/quarterlyReport/quarterly.less",
        "lines": 584
      },
      {
        "file": "src/containers/report/pm/firstcall/firstcallConfig.js",
        "lines": 567
      },
      {
        "file": "src/containers/report/health/components.js",
        "lines": 565
      },
      {
        "file": "src/containers/report/annual/img/Asset 86.png",
        "lines": 524
      },
      {
        "file": "src/containers/report/health/index.js",
        "lines": 494
      },
      {
        "file": "src/containers/report/pm/DR/XR 656 G3.png",
        "lines": 480
      },
      {
        "file": "src/containers/report/pm/Mammo/Seno Pristina.png",
        "lines": 468
      },
      {
        "file": "src/containers/report/pm/view/view.less",
        "lines": 454
      },
      {
        "file": "src/containers/report/annual/img/bg_loading.png",
        "lines": 451
      },
      {
        "file": "src/containers/report/pm/ICS/Innova 2000.jpg",
        "lines": 396
      },
      {
        "file": "src/containers/report/pm/images/background.png",
        "lines": 396
      },
      {
        "file": "src/containers/report/pm/DR/515&575.png",
        "lines": 395
      },
      {
        "file": "src/containers/report/pm/DR/XR656 G2.png",
        "lines": 370
      },
      {
        "file": "src/containers/report/annual/img/Asset 77.png",
        "lines": 343
      },
      {
        "file": "src/containers/report/health/svg.js",
        "lines": 338
      },
      {
        "file": "src/containers/report/annual/img/anuual-logo.jpg",
        "lines": 324
      },
      {
        "file": "src/containers/report/quarterlyReport/components/echartsItem.js",
        "lines": 279
      },
      {
        "file": "src/containers/report/quarterlyReport/layout/GErepair.js",
        "lines": 266
      },
      {
        "file": "src/containers/report/pm/view/USView.less",
        "lines": 249
      },
      {
        "file": "src/containers/report/pm/config/ePmConfig.js",
        "lines": 244
      },
      {
        "file": "src/containers/report/pm/DR/D6000 II.jpg",
        "lines": 239
      },
      {
        "file": "src/containers/report/pm/templates.js",
        "lines": 238
      },
      {
        "file": "src/containers/report/pm/firstcall/firstcallView.js",
        "lines": 237
      },
      {
        "file": "src/containers/report/pm/firstcall/FListItem.js",
        "lines": 236
      },
      {
        "file": "src/containers/report/quarterlyReport/quarterly.js",
        "lines": 226
      },
      {
        "file": "src/containers/report/pm/view/diView.js",
        "lines": 224
      }
    ],
    "confidence": 0.17
  },
  {
    "key": "hc-apm-mobile::components",
    "label": "components",
    "name": "components",
    "page": null,
    "modules": [
      {
        "name": "APMFilter",
        "label": "APMFilter",
        "dir": "src/components/APMFilter.js",
        "type": "自研组件",
        "file": "src/components/APMFilter.js",
        "lines": 249,
        "fileCount": 1,
        "empty": "",
        "pattern": "form-editor",
        "patternLabel": "表单编辑",
        "confidence": 0.3,
        "columnCount": 0,
        "fieldCount": 1,
        "profile": {
          "exports": [],
          "imports": [
            "react",
            "dva",
            "antd",
            "antd-mobile"
          ],
          "elements": [
            "APMFilter",
            "APMFilterItem",
            "Customized"
          ],
          "props": [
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
          "dirFiles": []
        }
      },
      {
        "name": "APMList",
        "label": "列表页",
        "dir": "src/components/APMList.js",
        "type": "自研组件",
        "file": "src/components/APMList.js",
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
            "prop-types",
            "react-weui"
          ],
          "elements": [
            "CellsTitle",
            "Panel",
            "PanelBody",
            "ListItemComponent"
          ],
          "props": [
            "onSelect",
            "showParent",
            "itemContent",
            "badge",
            "badgeStyle",
            "itemHeader",
            "title",
            "noTitle",
            "extra",
            "component",
            "children",
            "childKey"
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
        "name": "APMPanelList",
        "label": "列表页",
        "dir": "src/components/APMPanelList.js",
        "type": "自研组件",
        "file": "src/components/APMPanelList.js",
        "lines": 160,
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
            "prop-types",
            "react-redux",
            "react-weui",
            "antd"
          ],
          "elements": [
            "List"
          ],
          "props": [
            "onSelect",
            "badge",
            "badgeStyle",
            "selectable",
            "onClick",
            "header",
            "headerContent",
            "child",
            "childHeader",
            "childTransform",
            "preload"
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
        "name": "Accordion",
        "label": "Accordion",
        "dir": "src/components/Accordion.js",
        "type": "自研组件",
        "file": "src/components/Accordion.js",
        "lines": 44,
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
            "react-transition-group"
          ],
          "elements": [
            "CSSTransitionGroup"
          ],
          "props": [
            "children",
            "header"
          ],
          "state": [
            "showContent",
            "headerOpacity"
          ],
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
        "name": "Attachment",
        "label": "Attachment",
        "dir": "src/components/Attachment.js",
        "type": "自研组件",
        "file": "src/components/Attachment.js",
        "lines": 536,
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
            "react-weui",
            "antd",
            "weixin-js-sdk"
          ],
          "elements": [
            "Dialog",
            "Icon"
          ],
          "props": [],
          "state": [
            "show",
            "image"
          ],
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
        "name": "Audio",
        "label": "Audio",
        "dir": "src/components/Audio.js",
        "type": "自研组件",
        "file": "src/components/Audio.js",
        "lines": 710,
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
            "react-weui"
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
        "name": "Back",
        "label": "Back",
        "dir": "src/components/Back.js",
        "type": "自研组件",
        "file": "src/components/Back.js",
        "lines": 30,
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
            "antd"
          ],
          "elements": [],
          "props": [
            "wx"
          ],
          "state": [
            "show"
          ],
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
        "name": "BackToConsole",
        "label": "BackToConsole",
        "dir": "src/components/BackToConsole.js",
        "type": "自研组件",
        "file": "src/components/BackToConsole.js",
        "lines": 124,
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
            "react-redux",
            "antd",
            "react-router"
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
        "name": "CacheImage",
        "label": "CacheImage",
        "dir": "src/components/CacheImage.js",
        "type": "自研组件",
        "file": "src/components/CacheImage.js",
        "lines": 42,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "CacheImage"
          ],
          "imports": [
            "react",
            "antd"
          ],
          "elements": [
            "Spin"
          ],
          "props": [],
          "state": [
            "url"
          ],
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
        "name": "Card",
        "label": "Card",
        "dir": "src/components/Card.js",
        "type": "自研组件",
        "file": "src/components/Card.js",
        "lines": 240,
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
            "react",
            "react-weui",
            "antd",
            "react-router",
            "dva"
          ],
          "elements": [],
          "props": [
            "summary"
          ],
          "state": [
            "status",
            "summary",
            "count",
            "isModalVisible"
          ],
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
        "name": "CheckBox",
        "label": "CheckBox",
        "dir": "src/components/CheckBox.js",
        "type": "自研组件",
        "file": "src/components/CheckBox.js",
        "lines": 38,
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
            "antd-mobile"
          ],
          "elements": [
            "WingBlank",
            "WhiteSpace",
            "SegmentedControl"
          ],
          "props": [
            "data",
            "onCheck",
            "defaultValue"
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
        "name": "ColoredText",
        "label": "ColoredText",
        "dir": "src/components/ColoredText.js",
        "type": "自研组件",
        "file": "src/components/ColoredText.js",
        "lines": 5,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "ColoredText",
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
          "dirFiles": []
        }
      },
      {
        "name": "Count",
        "label": "Count",
        "dir": "src/components/Count.js",
        "type": "自研组件",
        "file": "src/components/Count.js",
        "lines": 41,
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
            "react-weui"
          ],
          "elements": [
            "Badge"
          ],
          "props": [
            "count",
            "countQuery",
            "style"
          ],
          "state": [
            "count"
          ],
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
        "name": "CoworkerSection",
        "label": "CoworkerSection",
        "dir": "src/components/CoworkerSection.js",
        "type": "自研组件",
        "file": "src/components/CoworkerSection.js",
        "lines": 88,
        "fileCount": 1,
        "empty": "",
        "pattern": "settings",
        "patternLabel": "设置配置",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "react",
            "react-weui"
          ],
          "elements": [
            "CellsTitle",
            "Cells",
            "FormCell",
            "CellHeader",
            "CellBody"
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
        "name": "CustomDatePicker",
        "label": "CustomDatePicker",
        "dir": "src/components/CustomDatePicker.js",
        "type": "自研组件",
        "file": "src/components/CustomDatePicker.js",
        "lines": 17,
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
            "antd",
            "moment"
          ],
          "elements": [
            "DatePicker"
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
        "name": "CustomImageGrid",
        "label": "CustomImageGrid",
        "dir": "src/components/CustomImageGrid.js",
        "type": "自研组件",
        "file": "src/components/CustomImageGrid.js",
        "lines": 358,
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
            "lodash",
            "antd",
            "react-weui",
            "image-compressor.js"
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
        "name": "CustomRating",
        "label": "CustomRating",
        "dir": "src/components/CustomRating.js",
        "type": "自研组件",
        "file": "src/components/CustomRating.js",
        "lines": 18,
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
            "antd"
          ],
          "elements": [
            "Rate"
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
        "name": "CustomSlider",
        "label": "CustomSlider",
        "dir": "src/components/CustomSlider.js",
        "type": "自研组件",
        "file": "src/components/CustomSlider.js",
        "lines": 27,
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
            "antd"
          ],
          "elements": [
            "Slider"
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
        "name": "DeviceGuide",
        "label": "设备管理",
        "dir": "src/components/DeviceGuide.js",
        "type": "自研组件",
        "file": "src/components/DeviceGuide.js",
        "lines": 62,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "DeviceGuide",
            "default"
          ],
          "imports": [
            "react",
            "antd"
          ],
          "elements": [
            "Spin"
          ],
          "props": [
            "asset"
          ],
          "state": [
            "guideList",
            "guideData",
            "loading"
          ],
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
        "name": "Dialog",
        "label": "日志",
        "dir": "src/components/Dialog.js",
        "type": "自研组件",
        "file": "src/components/Dialog.js",
        "lines": 134,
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
            "react-weui",
            "antd"
          ],
          "elements": [],
          "props": [
            "type"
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
        "name": "ExtVideo",
        "label": "ExtVideo",
        "dir": "src/components/ExtVideo.js",
        "type": "自研组件",
        "file": "src/components/ExtVideo.js",
        "lines": 42,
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
            "react-weui",
            "antd"
          ],
          "elements": [
            "Panel",
            "PanelHeader",
            "Badge",
            "PanelBody",
            "MediaBox",
            "Cells",
            "Cell",
            "CellHeader",
            "Icon",
            "CellBody",
            "CellFooter"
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
        "name": "Footer",
        "label": "Footer",
        "dir": "src/components/Footer.js",
        "type": "自研组件",
        "file": "src/components/Footer.js",
        "lines": 0,
        "fileCount": 1,
        "empty": "empty-file",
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
        "name": "Form",
        "label": "表单",
        "dir": "src/components/Form.js",
        "type": "自研组件",
        "file": "src/components/Form.js",
        "lines": 1138,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Label",
            "UNSAVED_COLOR"
          ],
          "imports": [
            "react",
            "lodash",
            "react-redux",
            "antd",
            "react-weui"
          ],
          "elements": [
            "WLabel",
            "Ref"
          ],
          "props": [
            "content",
            "onClick",
            "style",
            "children",
            "item",
            "value",
            "defaultValue"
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
        "name": "FormViewer",
        "label": "表单",
        "dir": "src/components/FormViewer.js",
        "type": "自研组件",
        "file": "src/components/FormViewer.js",
        "lines": 55,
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
            "antd",
            "@components"
          ],
          "elements": [
            "Switch",
            "ImageUploader",
            "List"
          ],
          "props": [
            "title",
            "items",
            "value",
            "groups",
            "preload",
            "style"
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
        "name": "Gallery",
        "label": "Gallery",
        "dir": "src/components/Gallery.js",
        "type": "自研组件",
        "file": "src/components/Gallery.js",
        "lines": 342,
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
            "antd",
            "react-weui",
            "weixin-js-sdk"
          ],
          "elements": [
            "Swiper"
          ],
          "props": [
            "defaultIndex"
          ],
          "state": [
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
          "dirFiles": []
        }
      },
      {
        "name": "GalleryEdit",
        "label": "GalleryEdit",
        "dir": "src/components/GalleryEdit.js",
        "type": "自研组件",
        "file": "src/components/GalleryEdit.js",
        "lines": 110,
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
        "name": "Grids",
        "label": "Grids",
        "dir": "src/components/Grids.js",
        "type": "自研组件",
        "file": "src/components/Grids.js",
        "lines": 44,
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
            "react-weui"
          ],
          "elements": [
            "Flex",
            "FlexItem",
            "Grid"
          ],
          "props": [
            "item",
            "onClick",
            "items",
            "columns"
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
        "name": "IconBox",
        "label": "IconBox",
        "dir": "src/components/IconBox.js",
        "type": "自研组件",
        "file": "src/components/IconBox.js",
        "lines": 21,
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
          "props": [
            "icon",
            "title",
            "desc"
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
        "name": "ImageUploader",
        "label": "文件管理",
        "dir": "src/components/ImageUploader.js",
        "type": "自研组件",
        "file": "src/components/ImageUploader.js",
        "lines": 1165,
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
            "prop-types",
            "lodash",
            "antd",
            "react-weui",
            "image-compressor.js",
            "exif-js"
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
        "name": "Link",
        "label": "Link",
        "dir": "src/components/Link.js",
        "type": "自研组件",
        "file": "src/components/Link.js",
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
            "react-router",
            "react-redux"
          ],
          "elements": [],
          "props": [
            "item",
            "onCount",
            "summary"
          ],
          "state": [
            "warning",
            "countLabel"
          ],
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
        "name": "List",
        "label": "列表页",
        "dir": "src/components/List.js",
        "type": "自研组件",
        "file": "src/components/List.js",
        "lines": 91,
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
            "prop-types",
            "antd",
            "react-weui"
          ],
          "elements": [
            "CellsTitle",
            "Tag",
            "Panel",
            "PanelBody",
            "ListItem"
          ],
          "props": [
            "onSelect",
            "data",
            "title",
            "count",
            "noTitle",
            "selectable",
            "badge",
            "badgeStyle",
            "itemHeader",
            "itemContent",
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
          "dirFiles": []
        }
      },
      {
        "name": "ListItem",
        "label": "列表页",
        "dir": "src/components/ListItem.js",
        "type": "自研组件",
        "file": "src/components/ListItem.js",
        "lines": 167,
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
            "react-redux",
            "react-weui",
            "antd"
          ],
          "elements": [],
          "props": [
            "preload",
            "header",
            "item",
            "badge",
            "badgeStyle"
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
        "name": "LoadMore",
        "label": "LoadMore",
        "dir": "src/components/LoadMore.js",
        "type": "自研组件",
        "file": "src/components/LoadMore.js",
        "lines": 35,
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
            "antd",
            "react-weui"
          ],
          "elements": [
            "Spin",
            "PanelFooter",
            "Cell",
            "CellBody",
            "CellFooter"
          ],
          "props": [
            "loading",
            "hasMore",
            "showMore",
            "onMore",
            "label"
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
        "name": "MasterAsset",
        "label": "MasterAsset",
        "dir": "src/components/MasterAsset.js",
        "type": "自研组件",
        "file": "src/components/MasterAsset.js",
        "lines": 209,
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
            "antd",
            "@components"
          ],
          "elements": [
            "Circle",
            "TriAngle",
            "DdAngle",
            "DoAngle",
            "Square",
            "Search",
            "Icon"
          ],
          "props": [
            "setDrawer",
            "onChange",
            "searchPlaceholder"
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
        "name": "NavBar",
        "label": "NavBar",
        "dir": "src/components/NavBar.js",
        "type": "自研组件",
        "file": "src/components/NavBar.js",
        "lines": 62,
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
            "prop-types",
            "antd-mobile"
          ],
          "elements": [
            "Tabs"
          ],
          "props": [
            "children",
            "groups",
            "query",
            "onActive"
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
        "name": "OrgFilter",
        "label": "OrgFilter",
        "dir": "src/components/OrgFilter.js",
        "type": "自研组件",
        "file": "src/components/OrgFilter.js",
        "lines": 184,
        "fileCount": 1,
        "empty": "",
        "pattern": "tree",
        "patternLabel": "树形导航",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "react",
            "react-redux",
            "antd"
          ],
          "elements": [],
          "props": [],
          "state": [
            "userOrg",
            "search",
            "counts",
            "selectedKeys",
            "treeData",
            "expandedKeys"
          ],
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
        "name": "Page",
        "label": "Page",
        "dir": "src/components/Page.js",
        "type": "自研组件",
        "file": "src/components/Page.js",
        "lines": 27,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Page",
            "default"
          ],
          "imports": [
            "react"
          ],
          "elements": [],
          "props": [
            "title",
            "subTitle",
            "spacing",
            "className",
            "children",
            "footer",
            "header"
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
        "name": "PanelList",
        "label": "列表页",
        "dir": "src/components/PanelList.js",
        "type": "自研组件",
        "file": "src/components/PanelList.js",
        "lines": 127,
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
            "prop-types",
            "react-redux",
            "react-weui"
          ],
          "elements": [
            "List",
            "Cell",
            "CellHeader",
            "CellBody",
            "CellFooter"
          ],
          "props": [
            "badge",
            "badgeStyle",
            "onClick",
            "header",
            "headerContent",
            "child",
            "childHeader",
            "preload"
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
        "name": "Preview",
        "label": "审核",
        "dir": "src/components/Preview.js",
        "type": "自研组件",
        "file": "src/components/Preview.js",
        "lines": 435,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "BriefType"
          ],
          "imports": [
            "react",
            "react-redux",
            "react-router",
            "antd",
            "moment",
            "react-weui"
          ],
          "elements": [],
          "props": [
            "label",
            "value",
            "onClick",
            "style",
            "children",
            "editable",
            "emptyHint"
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
        "name": "PreviewItem",
        "label": "审核",
        "dir": "src/components/PreviewItem.js",
        "type": "自研组件",
        "file": "src/components/PreviewItem.js",
        "lines": 32,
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
          "props": [
            "label",
            "value"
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
        "name": "ProgressBar",
        "label": "ProgressBar",
        "dir": "src/components/ProgressBar.js",
        "type": "自研组件",
        "file": "src/components/ProgressBar.js",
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
            "ProgressBar",
            "default"
          ],
          "imports": [
            "react"
          ],
          "elements": [],
          "props": [
            "item",
            "onClick"
          ],
          "state": [
            "step",
            "stepName"
          ],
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
        "name": "QrCode",
        "label": "扫码",
        "dir": "src/components/QrCode.js",
        "type": "自研组件",
        "file": "src/components/QrCode.js",
        "lines": 172,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "handle"
          ],
          "imports": [
            "react",
            "prop-types",
            "antd"
          ],
          "elements": [],
          "props": [
            "resultType",
            "onResult"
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
        "name": "QrCodeImage",
        "label": "扫码",
        "dir": "src/components/QrCodeImage.js",
        "type": "自研组件",
        "file": "src/components/QrCodeImage.js",
        "lines": 31,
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
            "react-weui"
          ],
          "elements": [
            "Gallery"
          ],
          "props": [
            "code",
            "siteUid",
            "show",
            "onClose"
          ],
          "state": [
            "image"
          ],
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
        "name": "QrScanner",
        "label": "扫码",
        "dir": "src/components/QrScanner.js",
        "type": "自研组件",
        "file": "src/components/QrScanner.js",
        "lines": 259,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "qrScan"
          ],
          "imports": [
            "react",
            "antd",
            "react-dom",
            "qr-scanner"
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
        "name": "Query",
        "label": "Query",
        "dir": "src/components/Query.js",
        "type": "自研组件",
        "file": "src/components/Query.js",
        "lines": 133,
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
            "lodash",
            "prop-types",
            "react-router"
          ],
          "elements": [],
          "props": [
            "url",
            "query",
            "records"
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
        "name": "Rating",
        "label": "Rating",
        "dir": "src/components/Rating.js",
        "type": "自研组件",
        "file": "src/components/Rating.js",
        "lines": 69,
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
            "react"
          ],
          "elements": [],
          "props": [
            "value",
            "onChange",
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
          "dirFiles": []
        }
      },
      {
        "name": "Remark",
        "label": "Remark",
        "dir": "src/components/Remark.js",
        "type": "自研组件",
        "file": "src/components/Remark.js",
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
            "default"
          ],
          "imports": [
            "react",
            "antd"
          ],
          "elements": [
            "Icon"
          ],
          "props": [
            "children",
            "len"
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
        "name": "RepairContact",
        "label": "RepairContact",
        "dir": "src/components/RepairContact.js",
        "type": "自研组件",
        "file": "src/components/RepairContact.js",
        "lines": 23,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 3,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "default"
          ],
          "imports": [
            "react",
            "@components",
            "@constants"
          ],
          "elements": [
            "Preview"
          ],
          "props": [
            "data",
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
          "dirFiles": []
        }
      },
      {
        "name": "Share",
        "label": "Share",
        "dir": "src/components/Share.js",
        "type": "自研组件",
        "file": "src/components/Share.js",
        "lines": 31,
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
          "dirFiles": []
        }
      },
      {
        "name": "Shortcut",
        "label": "Shortcut",
        "dir": "src/components/Shortcut.js",
        "type": "自研组件",
        "file": "src/components/Shortcut.js",
        "lines": 30,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "default",
            "gen"
          ],
          "imports": [
            "react",
            "antd-mobile"
          ],
          "elements": [
            "Shortcut"
          ],
          "props": [
            "code"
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
        "name": "Signature",
        "label": "Signature",
        "dir": "src/components/Signature.js",
        "type": "自研组件",
        "file": "src/components/Signature.js",
        "lines": 162,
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
            "antd-mobile",
            "antd",
            "react-canvas-draw"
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
        "name": "SignatureImages",
        "label": "SignatureImages",
        "dir": "src/components/SignatureImages.js",
        "type": "自研组件",
        "file": "src/components/SignatureImages.js",
        "lines": 173,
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
            "lodash",
            "react-weui"
          ],
          "elements": [
            "Gallery"
          ],
          "props": [
            "files",
            "previewMode"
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
        "name": "Slides",
        "label": "Slides",
        "dir": "src/components/Slides.js",
        "type": "自研组件",
        "file": "src/components/Slides.js",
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
            "react",
            "react-router",
            "antd",
            "@images/aiSlide.png"
          ],
          "elements": [
            "Carousel"
          ],
          "props": [],
          "state": [
            "items",
            "current",
            "isCarouselVisible"
          ],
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
        "name": "SortCards",
        "label": "SortCards",
        "dir": "src/components/SortCards.js",
        "type": "自研组件",
        "file": "src/components/SortCards.js",
        "lines": 106,
        "fileCount": 1,
        "empty": "",
        "pattern": "list",
        "patternLabel": "卡片列表",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "SortCards",
            "default"
          ],
          "imports": [
            "react",
            "react-sortable-hoc",
            "@constants",
            "antd"
          ],
          "elements": [
            "DragHandle",
            "Switch"
          ],
          "props": [
            "card",
            "onToggleChange",
            "children",
            "cards"
          ],
          "state": [
            "cards"
          ],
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
        "name": "Steps",
        "label": "Steps",
        "dir": "src/components/Steps.js",
        "type": "自研组件",
        "file": "src/components/Steps.js",
        "lines": 46,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "DeptFrom",
            "default"
          ],
          "imports": [
            "react",
            "react-redux",
            "react-weui"
          ],
          "elements": [
            "Cells",
            "Cell",
            "CellBody",
            "CellFooter"
          ],
          "props": [
            "current",
            "title",
            "woSteps",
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
          "dirFiles": []
        }
      },
      {
        "name": "Svg",
        "label": "Svg",
        "dir": "src/components/Svg.js",
        "type": "自研组件",
        "file": "src/components/Svg.js",
        "lines": 22,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Svg",
            "default"
          ],
          "imports": [
            "react",
            "prop-types"
          ],
          "elements": [],
          "props": [
            "svg",
            "classnames"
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
        "name": "WeChatAccountQrCodeImage",
        "label": "用户 / 账号",
        "dir": "src/components/WeChatAccountQrCodeImage.js",
        "type": "自研组件",
        "file": "src/components/WeChatAccountQrCodeImage.js",
        "lines": 56,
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
            "qrcode.react"
          ],
          "elements": [
            "QRCode",
            "GELogo"
          ],
          "props": [],
          "state": [
            "src"
          ],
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
        "name": "WoCard",
        "label": "WoCard",
        "dir": "src/components/WoCard.js",
        "type": "自研组件",
        "file": "src/components/WoCard.js",
        "lines": 56,
        "fileCount": 1,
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
            "react-redux",
            "react-weui"
          ],
          "elements": [
            "Cell",
            "CellHeader",
            "MediaBoxTitle",
            "CellBody",
            "WoSteps",
            "CellFooter"
          ],
          "props": [
            "preload",
            "item",
            "header",
            "content",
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
          "dirFiles": []
        }
      },
      {
        "name": "WoSteps",
        "label": "WoSteps",
        "dir": "src/components/WoSteps.js",
        "type": "自研组件",
        "file": "src/components/WoSteps.js",
        "lines": 40,
        "fileCount": 1,
        "empty": "",
        "pattern": "form-editor",
        "patternLabel": "表单编辑",
        "confidence": 0.3,
        "columnCount": 0,
        "fieldCount": 4,
        "profile": {
          "exports": [
            "default"
          ],
          "imports": [
            "react",
            "antd"
          ],
          "elements": [
            "Col",
            "Row",
            "Step"
          ],
          "props": [
            "name",
            "label",
            "desc",
            "steps"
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
        "name": "WorkHoursInput",
        "label": "WorkHoursInput",
        "dir": "src/components/WorkHoursInput.js",
        "type": "自研组件",
        "file": "src/components/WorkHoursInput.js",
        "lines": 440,
        "fileCount": 1,
        "empty": "",
        "pattern": "settings",
        "patternLabel": "设置配置",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "react",
            "react-weui",
            "antd-mobile",
            "moment"
          ],
          "elements": [],
          "props": [
            "workHoursList",
            "hours",
            "entryType",
            "entryTypeConfig",
            "verifyEmptyHoursList"
          ],
          "state": [
            "hours",
            "entryType",
            "workHoursList"
          ],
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
    "columns": [
      {
        "key": "userName",
        "label": "姓名"
      },
      {
        "key": "tel",
        "label": "联系电话"
      },
      {
        "key": "comName",
        "label": "公司名称"
      }
    ],
    "fields": [
      {
        "key": "f_4",
        "label": "自定义",
        "type": "input"
      },
      {
        "key": "f_1",
        "label": "接单",
        "type": "input"
      },
      {
        "key": "f_2",
        "label": "维修",
        "type": "input"
      },
      {
        "key": "f_3",
        "label": "审核",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "f_4",
        "label": "自定义",
        "type": "input"
      },
      {
        "key": "f_1",
        "label": "接单",
        "type": "input"
      },
      {
        "key": "f_2",
        "label": "维修",
        "type": "input"
      },
      {
        "key": "f_3",
        "label": "审核",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "hc-apm-mobile::src/components/RepairContact.js#0",
        "userName": "示例用户 C",
        "tel": "联系电话-55",
        "comName": "示例用户 C"
      },
      {
        "__id": "hc-apm-mobile::src/components/RepairContact.js#1",
        "userName": "示例用户 A",
        "tel": "联系电话-12",
        "comName": "示例用户 B"
      },
      {
        "__id": "hc-apm-mobile::src/components/RepairContact.js#2",
        "userName": "示例用户 B",
        "tel": "联系电话-29",
        "comName": "示例用户 C"
      },
      {
        "__id": "hc-apm-mobile::src/components/RepairContact.js#3",
        "userName": "示例用户 B",
        "tel": "联系电话-58",
        "comName": "示例用户 B"
      },
      {
        "__id": "hc-apm-mobile::src/components/RepairContact.js#4",
        "userName": "示例用户 C",
        "tel": "联系电话-51",
        "comName": "示例用户 C"
      },
      {
        "__id": "hc-apm-mobile::src/components/RepairContact.js#5",
        "userName": "示例用户 C",
        "tel": "联系电话-16",
        "comName": "示例用户 B"
      },
      {
        "__id": "hc-apm-mobile::src/components/RepairContact.js#6",
        "userName": "示例用户 C",
        "tel": "联系电话-85",
        "comName": "示例用户 B"
      },
      {
        "__id": "hc-apm-mobile::src/components/RepairContact.js#7",
        "userName": "示例用户 C",
        "tel": "联系电话-86",
        "comName": "示例用户 A"
      }
    ],
    "profile": {
      "exports": [
        "default",
        "CacheImage",
        "ColoredText",
        "DeviceGuide",
        "Label",
        "UNSAVED_COLOR",
        "Page",
        "BriefType",
        "ProgressBar",
        "handle",
        "qrScan",
        "gen",
        "SortCards",
        "DeptFrom",
        "Svg"
      ],
      "imports": [
        "react",
        "dva",
        "antd",
        "antd-mobile",
        "prop-types",
        "react-weui",
        "react-redux",
        "react-transition-group",
        "weixin-js-sdk",
        "react-dom",
        "react-router",
        "moment",
        "lodash",
        "image-compressor.js",
        "@components",
        "exif-js",
        "qr-scanner",
        "@constants",
        "react-canvas-draw",
        "@images/aiSlide.png",
        "react-sortable-hoc",
        "qrcode.react"
      ],
      "elements": [
        "APMFilter",
        "APMFilterItem",
        "Customized",
        "CellsTitle",
        "Panel",
        "PanelBody",
        "ListItemComponent",
        "List",
        "CSSTransitionGroup",
        "Dialog",
        "Icon",
        "Spin",
        "WingBlank",
        "WhiteSpace",
        "SegmentedControl",
        "Badge",
        "Cells",
        "FormCell",
        "CellHeader",
        "CellBody",
        "DatePicker",
        "Rate",
        "Slider",
        "PanelHeader",
        "MediaBox",
        "Cell",
        "CellFooter",
        "WLabel",
        "Ref",
        "Switch",
        "ImageUploader",
        "Swiper"
      ],
      "props": [
        "name",
        "onSelect",
        "showParent",
        "itemContent",
        "badge",
        "badgeStyle",
        "itemHeader",
        "title",
        "noTitle",
        "extra",
        "component",
        "children",
        "childKey",
        "selectable",
        "onClick",
        "header",
        "headerContent",
        "child",
        "childHeader",
        "childTransform",
        "preload",
        "wx",
        "summary",
        "data"
      ],
      "state": [
        "showContent",
        "headerOpacity",
        "show",
        "image",
        "url",
        "status",
        "summary",
        "count",
        "isModalVisible",
        "guideList",
        "guideData",
        "loading",
        "currentIndex",
        "warning",
        "countLabel",
        "userOrg",
        "search",
        "counts",
        "selectedKeys",
        "treeData",
        "expandedKeys",
        "step",
        "stepName",
        "items"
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
    "files": [],
    "confidence": 0.02
  },
  {
    "key": "hc-apm-mobile::select",
    "label": "select",
    "name": "select",
    "page": null,
    "modules": [
      {
        "name": "AddSupplier",
        "label": "AddSupplier",
        "dir": "src/components/select/AddSupplier.js",
        "type": "自研组件",
        "file": "src/components/select/AddSupplier.js",
        "lines": 84,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.45,
        "columnCount": 3,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "react",
            "antd",
            "react-redux",
            "@constants"
          ],
          "elements": [],
          "props": [
            "type",
            "close",
            "onSelect",
            "options"
          ],
          "state": [
            "visible",
            "defaultValue"
          ],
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
        "dir": "src/components/select/Select.js",
        "type": "自研组件",
        "file": "src/components/select/Select.js",
        "lines": 117,
        "fileCount": 1,
        "empty": "",
        "pattern": "tree",
        "patternLabel": "树形导航",
        "confidence": 0.3,
        "columnCount": 0,
        "fieldCount": 1,
        "profile": {
          "exports": [],
          "imports": [
            "react",
            "prop-types",
            "antd",
            "react-redux",
            "react-weui"
          ],
          "elements": [
            "TreeSelect"
          ],
          "props": [
            "defaultValue",
            "firstValue",
            "firstLabel",
            "preload",
            "item",
            "onChange",
            "disabled",
            "neat",
            "warn",
            "first",
            "loading",
            "value"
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
        "name": "SelectClinicals",
        "label": "SelectClinicals",
        "dir": "src/components/select/SelectClinicals.js",
        "type": "自研组件",
        "file": "src/components/select/SelectClinicals.js",
        "lines": 68,
        "fileCount": 1,
        "empty": "",
        "pattern": "settings",
        "patternLabel": "设置配置",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "isClinicalStaff",
            "isDepartmentSwitching"
          ],
          "imports": [
            "react",
            "antd",
            "react-redux",
            "@constants"
          ],
          "elements": [
            "SelectInput"
          ],
          "props": [],
          "state": [
            "depts"
          ],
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
        "name": "SelectCustomOption",
        "label": "SelectCustomOption",
        "dir": "src/components/select/SelectCustomOption.js",
        "type": "自研组件",
        "file": "src/components/select/SelectCustomOption.js",
        "lines": 442,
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
            "prop-types",
            "antd",
            "dva",
            "react-weui",
            "lodash"
          ],
          "elements": [],
          "props": [
            "value",
            "defaultValue",
            "item",
            "formValue"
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
        "name": "SelectFaulty",
        "label": "SelectFaulty",
        "dir": "src/components/select/SelectFaulty.js",
        "type": "自研组件",
        "file": "src/components/select/SelectFaulty.js",
        "lines": 69,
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
            "prop-types",
            "react-weui"
          ],
          "elements": [
            "FormCell",
            "CellFooter",
            "CellHeader",
            "CellBody"
          ],
          "props": [
            "type",
            "defaultValue",
            "firstValue",
            "firstLabel",
            "label",
            "onChange",
            "disabled",
            "neat",
            "warn"
          ],
          "state": [
            "faults"
          ],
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
        "name": "SelectInput",
        "label": "SelectInput",
        "dir": "src/components/select/SelectInput.js",
        "type": "自研组件",
        "file": "src/components/select/SelectInput.js",
        "lines": 77,
        "fileCount": 1,
        "empty": "",
        "pattern": "form-editor",
        "patternLabel": "表单编辑",
        "confidence": 0.3,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "react",
            "antd"
          ],
          "elements": [],
          "props": [],
          "state": [
            "visible",
            "input",
            "name",
            "value",
            "spinning"
          ],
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
        "name": "SelectInventoryDept",
        "label": "SelectInventoryDept",
        "dir": "src/components/select/SelectInventoryDept.js",
        "type": "自研组件",
        "file": "src/components/select/SelectInventoryDept.js",
        "lines": 57,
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
            "react-weui"
          ],
          "elements": [
            "FormCell",
            "CellFooter",
            "CellHeader",
            "CellBody"
          ],
          "props": [
            "defaultValue",
            "firstValue",
            "firstLabel",
            "label",
            "onChange",
            "disabled",
            "neat",
            "warn"
          ],
          "state": [
            "offices"
          ],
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
        "name": "SelectOffice",
        "label": "SelectOffice",
        "dir": "src/components/select/SelectOffice.js",
        "type": "自研组件",
        "file": "src/components/select/SelectOffice.js",
        "lines": 57,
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
            "react-weui"
          ],
          "elements": [
            "FormCell",
            "CellFooter",
            "CellHeader",
            "CellBody"
          ],
          "props": [
            "defaultValue",
            "firstValue",
            "firstLabel",
            "label",
            "onChange",
            "disabled",
            "neat",
            "warn"
          ],
          "state": [
            "offices"
          ],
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
        "name": "SelectOrg",
        "label": "SelectOrg",
        "dir": "src/components/select/SelectOrg.js",
        "type": "自研组件",
        "file": "src/components/select/SelectOrg.js",
        "lines": 245,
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
            "dva",
            "react-weui"
          ],
          "elements": [],
          "props": [
            "org",
            "defaultValue",
            "trace",
            "userOffices",
            "dispatch"
          ],
          "state": [
            "inputOrg",
            "inputDept",
            "selectedInputOrg",
            "selectedInputDept"
          ],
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
        "name": "SelectOrgNew",
        "label": "SelectOrgNew",
        "dir": "src/components/select/SelectOrgNew.js",
        "type": "自研组件",
        "file": "src/components/select/SelectOrgNew.js",
        "lines": 96,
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
            "react-weui",
            "antd"
          ],
          "elements": [
            "FormCell",
            "CellFooter",
            "CellHeader",
            "Icon"
          ],
          "props": [],
          "state": [
            "showDrawer",
            "name"
          ],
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
        "name": "SelectSite",
        "label": "SelectSite",
        "dir": "src/components/select/SelectSite.js",
        "type": "自研组件",
        "file": "src/components/select/SelectSite.js",
        "lines": 154,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "StorageSelectSite"
          ],
          "imports": [
            "react",
            "antd",
            "react-redux",
            "@constants"
          ],
          "elements": [],
          "props": [],
          "state": [
            "selected",
            "sites",
            "loading"
          ],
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
        "name": "SelectSupplier",
        "label": "SelectSupplier",
        "dir": "src/components/select/SelectSupplier.js",
        "type": "自研组件",
        "file": "src/components/select/SelectSupplier.js",
        "lines": 116,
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
            "react-redux",
            "react-weui",
            "antd"
          ],
          "elements": [],
          "props": [],
          "state": [
            "input",
            "all",
            "some",
            "id",
            "name",
            "visible"
          ],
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
        "name": "SelectUser",
        "label": "用户 / 账号",
        "dir": "src/components/select/SelectUser.js",
        "type": "自研组件",
        "file": "src/components/select/SelectUser.js",
        "lines": 181,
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
            "prop-types",
            "react-weui",
            "antd",
            "lodash"
          ],
          "elements": [],
          "props": [
            "posturl",
            "databody",
            "assetId",
            "url",
            "users",
            "useUid"
          ],
          "state": [
            "loading",
            "input",
            "all",
            "users"
          ],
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
    "columns": [
      {
        "key": "city",
        "label": "城市"
      },
      {
        "key": "address",
        "label": "地址"
      },
      {
        "key": "contactor",
        "label": "联系人姓名"
      }
    ],
    "fields": [
      {
        "key": "f_1",
        "label": "请选择",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "f_1",
        "label": "请选择",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [
      {
        "label": "供应商"
      },
      {
        "label": "制造商"
      },
      {
        "label": "维修商"
      }
    ],
    "rows": [
      {
        "__id": "hc-apm-mobile::src/components/select/AddSupplier.js#0",
        "city": "城市-34",
        "address": "地址-35",
        "contactor": "示例用户 C"
      },
      {
        "__id": "hc-apm-mobile::src/components/select/AddSupplier.js#1",
        "city": "城市-73",
        "address": "地址-38",
        "contactor": "示例用户 B"
      },
      {
        "__id": "hc-apm-mobile::src/components/select/AddSupplier.js#2",
        "city": "城市-24",
        "address": "地址-29",
        "contactor": "示例用户 A"
      },
      {
        "__id": "hc-apm-mobile::src/components/select/AddSupplier.js#3",
        "city": "城市-19",
        "address": "地址-66",
        "contactor": "示例用户 C"
      },
      {
        "__id": "hc-apm-mobile::src/components/select/AddSupplier.js#4",
        "city": "城市-64",
        "address": "地址-19",
        "contactor": "示例用户 A"
      },
      {
        "__id": "hc-apm-mobile::src/components/select/AddSupplier.js#5",
        "city": "城市-47",
        "address": "地址-58",
        "contactor": "示例用户 A"
      },
      {
        "__id": "hc-apm-mobile::src/components/select/AddSupplier.js#6",
        "city": "城市-10",
        "address": "地址-17",
        "contactor": "示例用户 A"
      },
      {
        "__id": "hc-apm-mobile::src/components/select/AddSupplier.js#7",
        "city": "城市-91",
        "address": "地址-86",
        "contactor": "示例用户 C"
      }
    ],
    "profile": {
      "exports": [
        "isClinicalStaff",
        "isDepartmentSwitching",
        "default",
        "StorageSelectSite"
      ],
      "imports": [
        "react",
        "antd",
        "react-redux",
        "@constants",
        "prop-types",
        "react-weui",
        "dva",
        "lodash"
      ],
      "elements": [
        "TreeSelect",
        "SelectInput",
        "FormCell",
        "CellFooter",
        "CellHeader",
        "CellBody",
        "Icon"
      ],
      "props": [
        "type",
        "close",
        "onSelect",
        "options",
        "defaultValue",
        "firstValue",
        "firstLabel",
        "preload",
        "item",
        "onChange",
        "disabled",
        "neat",
        "warn",
        "first",
        "loading",
        "value",
        "formValue",
        "label",
        "org",
        "trace",
        "userOffices",
        "dispatch",
        "posturl",
        "databody"
      ],
      "state": [
        "visible",
        "defaultValue",
        "depts",
        "faults",
        "input",
        "name",
        "value",
        "spinning",
        "offices",
        "inputOrg",
        "inputDept",
        "selectedInputOrg",
        "selectedInputDept",
        "showDrawer",
        "selected",
        "sites",
        "loading",
        "all",
        "some",
        "id",
        "users"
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
    "files": [],
    "confidence": 0.08
  },
  {
    "key": "hc-apm-mobile::src/containers/adverseEvents",
    "label": "adverseEvents",
    "name": "src/containers/adverseEvents",
    "page": {
      "path": "/adverseevents",
      "rawPath": "/adverseevents",
      "name": "adverseEvents",
      "kind": "other",
      "dir": "src/containers/adverseEvents",
      "from": "dir",
      "content": null
    },
    "modules": [
      {
        "name": "adverseEvents",
        "label": "adverseEvents",
        "dir": "src/containers/adverseEvents",
        "type": "功能目录",
        "file": "src/containers/adverseEvents/config/index.js",
        "lines": 116,
        "fileCount": 7,
        "empty": "",
        "pattern": "form-editor",
        "patternLabel": "表单编辑",
        "confidence": 0.4,
        "columnCount": 0,
        "fieldCount": 1,
        "profile": {
          "exports": [
            "EventsState_Action_to_Status_Mapping",
            "REPORTER_TABS",
            "APPROVER_TABS",
            "adverseEventStatus_valueLabel",
            "STATE_ACTION_HTTP_URL",
            "EventsContext"
          ],
          "imports": [
            "react",
            "dva",
            "antd-mobile",
            "react-router",
            "antd",
            "rc-form",
            "moment"
          ],
          "elements": [
            "Icon",
            "Collapse",
            "Panel",
            "Title",
            "ValidateHint",
            "EventInput",
            "EventDatePicker",
            "SelectOrgNew",
            "InputItem",
            "EventRadio",
            "Result",
            "WhiteSpace"
          ],
          "props": [
            "myself",
            "location"
          ],
          "state": [
            "show",
            "id",
            "workOrderNum",
            "reporterName",
            "department",
            "occurredPlace",
            "adverseEventType",
            "repairReportSendPlace",
            "assetType",
            "assetName",
            "deviceNum",
            "productName",
            "registrationNum",
            "previouslyRegistrationNum",
            "previouslyRegistrationReport",
            "model",
            "standard",
            "productCategory",
            "originPlace",
            "productLotNum",
            "productNum",
            "udi",
            "marketingAuthHolder",
            "operator"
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
              "file": "src/containers/adverseEvents/EventsDetail.js",
              "lines": 1214
            },
            {
              "file": "src/containers/adverseEvents/index.scss",
              "lines": 446
            },
            {
              "file": "src/containers/adverseEvents/EventsList.js",
              "lines": 440
            },
            {
              "file": "src/containers/adverseEvents/components/SecurityIncidentCondition.js",
              "lines": 276
            },
            {
              "file": "src/containers/adverseEvents/components/MedicalEquipmentCondition.js",
              "lines": 197
            },
            {
              "file": "src/containers/adverseEvents/components/ReportBasicCondition.js",
              "lines": 150
            },
            {
              "file": "src/containers/adverseEvents/EventsReportResult.js",
              "lines": 145
            },
            {
              "file": "src/containers/adverseEvents/config/index.js",
              "lines": 116
            },
            {
              "file": "src/containers/adverseEvents/components/common/ToolKit.js",
              "lines": 112
            },
            {
              "file": "src/containers/adverseEvents/components/SentinelDetection.js",
              "lines": 111
            },
            {
              "file": "src/containers/adverseEvents/config/mockData.js",
              "lines": 94
            },
            {
              "file": "src/containers/adverseEvents/components/common/EventRadio.js",
              "lines": 84
            },
            {
              "file": "src/containers/adverseEvents/components/common/EventTextarea.js",
              "lines": 82
            },
            {
              "file": "src/containers/adverseEvents/components/common/EventInput.js",
              "lines": 78
            },
            {
              "file": "src/containers/adverseEvents/components/UsageCondition.js",
              "lines": 77
            },
            {
              "file": "src/containers/adverseEvents/components/common/EventCheckbox.js",
              "lines": 77
            },
            {
              "file": "src/containers/adverseEvents/components/common/EventDatePicker.js",
              "lines": 62
            },
            {
              "file": "src/containers/adverseEvents/components/ReportApprovalCondition.js",
              "lines": 59
            },
            {
              "file": "src/containers/adverseEvents/components/IncidentInvestigation.js",
              "lines": 58
            },
            {
              "file": "src/containers/adverseEvents/components/PrimaryCauseAnalysisAndTreatmentOfIncident.js",
              "lines": 53
            },
            {
              "file": "src/containers/adverseEvents/components/ControlMeasures.js",
              "lines": 50
            },
            {
              "file": "src/containers/adverseEvents/components/PatientInfo.js",
              "lines": 48
            },
            {
              "file": "src/containers/adverseEvents/components/FalseAlarm.js",
              "lines": 42
            },
            {
              "file": "src/containers/adverseEvents/components/List.js",
              "lines": 42
            },
            {
              "file": "src/containers/adverseEvents/components/ReportCombine.js",
              "lines": 41
            },
            {
              "file": "src/containers/adverseEvents/components/EvaluationResults.js",
              "lines": 39
            },
            {
              "file": "src/containers/adverseEvents/components/common/ValidateHint.js",
              "lines": 11
            }
          ]
        }
      },
      {
        "name": "ControlMeasures",
        "label": "ControlMeasures",
        "dir": "src/containers/adverseEvents/components/ControlMeasures.js",
        "type": "自研组件",
        "file": "src/containers/adverseEvents/components/ControlMeasures.js",
        "lines": 50,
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
            "antd"
          ],
          "elements": [
            "Icon",
            "Collapse",
            "Panel",
            "Title",
            "EventRadio",
            "EventTextarea"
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
        "name": "EvaluationResults",
        "label": "EvaluationResults",
        "dir": "src/containers/adverseEvents/components/EvaluationResults.js",
        "type": "自研组件",
        "file": "src/containers/adverseEvents/components/EvaluationResults.js",
        "lines": 39,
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
            "antd"
          ],
          "elements": [
            "Icon",
            "Collapse",
            "Panel",
            "Title",
            "EventTextarea"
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
        "name": "FalseAlarm",
        "label": "告警中心",
        "dir": "src/containers/adverseEvents/components/FalseAlarm.js",
        "type": "自研组件",
        "file": "src/containers/adverseEvents/components/FalseAlarm.js",
        "lines": 42,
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
            "antd"
          ],
          "elements": [
            "Icon",
            "Collapse",
            "Panel",
            "Title",
            "EventRadio",
            "EventTextarea"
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
        "name": "IncidentInvestigation",
        "label": "IncidentInvestigation",
        "dir": "src/containers/adverseEvents/components/IncidentInvestigation.js",
        "type": "自研组件",
        "file": "src/containers/adverseEvents/components/IncidentInvestigation.js",
        "lines": 58,
        "fileCount": 1,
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
            "antd"
          ],
          "elements": [
            "Icon",
            "Collapse",
            "Panel",
            "Title",
            "ValidateHint",
            "EventRadio",
            "EventTextarea"
          ],
          "props": [],
          "state": [
            "activeKey"
          ],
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
        "name": "MedicalEquipmentCondition",
        "label": "设备管理",
        "dir": "src/containers/adverseEvents/components/MedicalEquipmentCondition.js",
        "type": "自研组件",
        "file": "src/containers/adverseEvents/components/MedicalEquipmentCondition.js",
        "lines": 197,
        "fileCount": 1,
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
            "dva",
            "antd",
            "antd-mobile"
          ],
          "elements": [
            "Icon"
          ],
          "props": [],
          "state": [
            "mainActiveKey",
            "subActiveKeys"
          ],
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
        "name": "PatientInfo",
        "label": "PatientInfo",
        "dir": "src/containers/adverseEvents/components/PatientInfo.js",
        "type": "自研组件",
        "file": "src/containers/adverseEvents/components/PatientInfo.js",
        "lines": 48,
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
            "antd"
          ],
          "elements": [
            "Icon",
            "Collapse",
            "Panel",
            "Title",
            "EventInput",
            "EventDatePicker",
            "EventRadio",
            "EventTextarea"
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
        "name": "PrimaryCauseAnalysisAndTreatmentOfIncident",
        "label": "分析",
        "dir": "src/containers/adverseEvents/components/PrimaryCauseAnalysisAndTreatmentOfIncident.js",
        "type": "自研组件",
        "file": "src/containers/adverseEvents/components/PrimaryCauseAnalysisAndTreatmentOfIncident.js",
        "lines": 53,
        "fileCount": 1,
        "empty": "",
        "pattern": "detail",
        "patternLabel": "详情页",
        "confidence": 0.1,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "default"
          ],
          "imports": [
            "react",
            "antd"
          ],
          "elements": [
            "Icon",
            "Collapse",
            "Panel",
            "Title",
            "ValidateHint",
            "EventCheckbox",
            "EventTextarea"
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
        "name": "ReportApprovalCondition",
        "label": "报表分析",
        "dir": "src/containers/adverseEvents/components/ReportApprovalCondition.js",
        "type": "自研组件",
        "file": "src/containers/adverseEvents/components/ReportApprovalCondition.js",
        "lines": 59,
        "fileCount": 1,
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
            "antd"
          ],
          "elements": [
            "Icon",
            "Collapse",
            "Panel",
            "Title",
            "ValidateHint",
            "EventRadio",
            "EventTextarea"
          ],
          "props": [],
          "state": [
            "activeKey"
          ],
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
        "name": "ReportBasicCondition",
        "label": "报表分析",
        "dir": "src/containers/adverseEvents/components/ReportBasicCondition.js",
        "type": "自研组件",
        "file": "src/containers/adverseEvents/components/ReportBasicCondition.js",
        "lines": 150,
        "fileCount": 1,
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
            "dva",
            "antd",
            "antd-mobile"
          ],
          "elements": [
            "Icon"
          ],
          "props": [],
          "state": [
            "userOrg",
            "randomNum"
          ],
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
        "name": "ReportCombine",
        "label": "报表分析",
        "dir": "src/containers/adverseEvents/components/ReportCombine.js",
        "type": "自研组件",
        "file": "src/containers/adverseEvents/components/ReportCombine.js",
        "lines": 41,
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
            "antd"
          ],
          "elements": [
            "Icon",
            "Collapse",
            "Panel",
            "Title",
            "EventRadio",
            "EventInput"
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
        "name": "SecurityIncidentCondition",
        "label": "SecurityIncidentCondition",
        "dir": "src/containers/adverseEvents/components/SecurityIncidentCondition.js",
        "type": "自研组件",
        "file": "src/containers/adverseEvents/components/SecurityIncidentCondition.js",
        "lines": 276,
        "fileCount": 1,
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
            "antd",
            "moment"
          ],
          "elements": [],
          "props": [],
          "state": [
            "mainActiveKey",
            "subActiveKeys",
            "files",
            "drawerShow",
            "fileUrl"
          ],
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
        "name": "SentinelDetection",
        "label": "SentinelDetection",
        "dir": "src/containers/adverseEvents/components/SentinelDetection.js",
        "type": "自研组件",
        "file": "src/containers/adverseEvents/components/SentinelDetection.js",
        "lines": 111,
        "fileCount": 1,
        "empty": "",
        "pattern": "detail",
        "patternLabel": "详情页",
        "confidence": 0.1,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "react",
            "antd"
          ],
          "elements": [
            "Icon",
            "Collapse",
            "Panel",
            "Title",
            "ValidateHint",
            "EventInput",
            "EventRadio"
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
        "name": "UsageCondition",
        "label": "UsageCondition",
        "dir": "src/containers/adverseEvents/components/UsageCondition.js",
        "type": "自研组件",
        "file": "src/containers/adverseEvents/components/UsageCondition.js",
        "lines": 77,
        "fileCount": 1,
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
            "antd",
            "moment"
          ],
          "elements": [
            "Icon",
            "Collapse",
            "Panel",
            "Title",
            "ValidateHint",
            "EventTextarea",
            "EventDatePicker",
            "EventRadio",
            "EventInput"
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
        "name": "EventCheckbox",
        "label": "EventCheckbox",
        "dir": "src/containers/adverseEvents/components/common/EventCheckbox.js",
        "type": "自研组件",
        "file": "src/containers/adverseEvents/components/common/EventCheckbox.js",
        "lines": 77,
        "fileCount": 1,
        "empty": "",
        "pattern": "detail",
        "patternLabel": "详情页",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "EventCheckbox",
            "default"
          ],
          "imports": [
            "react",
            "antd-mobile",
            "antd"
          ],
          "elements": [
            "Icon"
          ],
          "props": [
            "doValidate"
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
        "name": "EventDatePicker",
        "label": "EventDatePicker",
        "dir": "src/containers/adverseEvents/components/common/EventDatePicker.js",
        "type": "自研组件",
        "file": "src/containers/adverseEvents/components/common/EventDatePicker.js",
        "lines": 62,
        "fileCount": 1,
        "empty": "",
        "pattern": "detail",
        "patternLabel": "详情页",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "EventDatePicker",
            "default"
          ],
          "imports": [
            "react",
            "antd-mobile",
            "antd",
            "moment"
          ],
          "elements": [
            "DatePicker"
          ],
          "props": [
            "doValidate"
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
        "name": "EventInput",
        "label": "EventInput",
        "dir": "src/containers/adverseEvents/components/common/EventInput.js",
        "type": "自研组件",
        "file": "src/containers/adverseEvents/components/common/EventInput.js",
        "lines": 78,
        "fileCount": 1,
        "empty": "",
        "pattern": "form-editor",
        "patternLabel": "表单编辑",
        "confidence": 0.3,
        "columnCount": 0,
        "fieldCount": 2,
        "profile": {
          "exports": [
            "EventInput",
            "default"
          ],
          "imports": [
            "react",
            "antd-mobile",
            "antd"
          ],
          "elements": [
            "InputItem",
            "Icon"
          ],
          "props": [
            "doValidate",
            "type"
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
        "name": "EventRadio",
        "label": "EventRadio",
        "dir": "src/containers/adverseEvents/components/common/EventRadio.js",
        "type": "自研组件",
        "file": "src/containers/adverseEvents/components/common/EventRadio.js",
        "lines": 84,
        "fileCount": 1,
        "empty": "",
        "pattern": "detail",
        "patternLabel": "详情页",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "EventRadio",
            "default"
          ],
          "imports": [
            "react",
            "antd-mobile",
            "antd"
          ],
          "elements": [
            "Icon",
            "Radio"
          ],
          "props": [
            "doValidate"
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
        "name": "EventTextarea",
        "label": "EventTextarea",
        "dir": "src/containers/adverseEvents/components/common/EventTextarea.js",
        "type": "自研组件",
        "file": "src/containers/adverseEvents/components/common/EventTextarea.js",
        "lines": 82,
        "fileCount": 1,
        "empty": "",
        "pattern": "detail",
        "patternLabel": "详情页",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "EventTextarea",
            "default"
          ],
          "imports": [
            "react",
            "antd-mobile",
            "antd"
          ],
          "elements": [
            "List",
            "Icon",
            "TextareaItem"
          ],
          "props": [
            "doValidate"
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
        "name": "ToolKit",
        "label": "ToolKit",
        "dir": "src/containers/adverseEvents/components/common/ToolKit.js",
        "type": "自研组件",
        "file": "src/containers/adverseEvents/components/common/ToolKit.js",
        "lines": 112,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "ToolKit",
            "default"
          ],
          "imports": [
            "react",
            "antd"
          ],
          "elements": [],
          "props": [
            "mode",
            "status",
            "showSearch",
            "notShowMode",
            "onChange"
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
        "name": "ValidateHint",
        "label": "ValidateHint",
        "dir": "src/containers/adverseEvents/components/common/ValidateHint.js",
        "type": "自研组件",
        "file": "src/containers/adverseEvents/components/common/ValidateHint.js",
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
            "ValidateHint",
            "default"
          ],
          "imports": [
            "react"
          ],
          "elements": [
            "Icon"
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
    "pattern": "detail",
    "patternLabel": "详情页",
    "columns": [],
    "fields": [
      {
        "key": "f_1",
        "label": "境内",
        "type": "input"
      },
      {
        "key": "f_2",
        "label": "请输入",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "f_1",
        "label": "境内",
        "type": "input"
      },
      {
        "key": "f_2",
        "label": "请输入",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [
      {
        "label": "暂存"
      },
      {
        "label": "待审核"
      },
      {
        "label": "审核中"
      },
      {
        "label": "已退回"
      },
      {
        "label": "已作废"
      },
      {
        "label": "审核通过"
      }
    ],
    "rows": [],
    "profile": {
      "exports": [
        "EventsState_Action_to_Status_Mapping",
        "REPORTER_TABS",
        "APPROVER_TABS",
        "adverseEventStatus_valueLabel",
        "STATE_ACTION_HTTP_URL",
        "EventsContext",
        "default",
        "EventCheckbox",
        "EventDatePicker",
        "EventInput",
        "EventRadio",
        "EventTextarea",
        "ToolKit",
        "ValidateHint"
      ],
      "imports": [
        "react",
        "dva",
        "antd-mobile",
        "react-router",
        "antd",
        "rc-form",
        "moment"
      ],
      "elements": [
        "Icon",
        "Collapse",
        "Panel",
        "Title",
        "ValidateHint",
        "EventInput",
        "EventDatePicker",
        "SelectOrgNew",
        "InputItem",
        "EventRadio",
        "Result",
        "WhiteSpace",
        "EventTextarea",
        "EventCheckbox",
        "DatePicker",
        "Radio",
        "List",
        "TextareaItem"
      ],
      "props": [
        "myself",
        "location",
        "doValidate",
        "type",
        "mode",
        "status",
        "showSearch",
        "notShowMode",
        "onChange"
      ],
      "state": [
        "show",
        "id",
        "workOrderNum",
        "reporterName",
        "department",
        "occurredPlace",
        "adverseEventType",
        "repairReportSendPlace",
        "assetType",
        "assetName",
        "deviceNum",
        "productName",
        "registrationNum",
        "previouslyRegistrationNum",
        "previouslyRegistrationReport",
        "model",
        "standard",
        "productCategory",
        "originPlace",
        "productLotNum",
        "productNum",
        "udi",
        "marketingAuthHolder",
        "operator"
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
        "file": "src/containers/adverseEvents/EventsDetail.js",
        "lines": 1214
      },
      {
        "file": "src/containers/adverseEvents/index.scss",
        "lines": 446
      },
      {
        "file": "src/containers/adverseEvents/EventsList.js",
        "lines": 440
      },
      {
        "file": "src/containers/adverseEvents/components/SecurityIncidentCondition.js",
        "lines": 276
      },
      {
        "file": "src/containers/adverseEvents/components/MedicalEquipmentCondition.js",
        "lines": 197
      },
      {
        "file": "src/containers/adverseEvents/components/ReportBasicCondition.js",
        "lines": 150
      },
      {
        "file": "src/containers/adverseEvents/EventsReportResult.js",
        "lines": 145
      },
      {
        "file": "src/containers/adverseEvents/config/index.js",
        "lines": 116
      },
      {
        "file": "src/containers/adverseEvents/components/common/ToolKit.js",
        "lines": 112
      },
      {
        "file": "src/containers/adverseEvents/components/SentinelDetection.js",
        "lines": 111
      },
      {
        "file": "src/containers/adverseEvents/config/mockData.js",
        "lines": 94
      },
      {
        "file": "src/containers/adverseEvents/components/common/EventRadio.js",
        "lines": 84
      },
      {
        "file": "src/containers/adverseEvents/components/common/EventTextarea.js",
        "lines": 82
      },
      {
        "file": "src/containers/adverseEvents/components/common/EventInput.js",
        "lines": 78
      },
      {
        "file": "src/containers/adverseEvents/components/UsageCondition.js",
        "lines": 77
      },
      {
        "file": "src/containers/adverseEvents/components/common/EventCheckbox.js",
        "lines": 77
      },
      {
        "file": "src/containers/adverseEvents/components/common/EventDatePicker.js",
        "lines": 62
      },
      {
        "file": "src/containers/adverseEvents/components/ReportApprovalCondition.js",
        "lines": 59
      },
      {
        "file": "src/containers/adverseEvents/components/IncidentInvestigation.js",
        "lines": 58
      },
      {
        "file": "src/containers/adverseEvents/components/PrimaryCauseAnalysisAndTreatmentOfIncident.js",
        "lines": 53
      },
      {
        "file": "src/containers/adverseEvents/components/ControlMeasures.js",
        "lines": 50
      },
      {
        "file": "src/containers/adverseEvents/components/PatientInfo.js",
        "lines": 48
      },
      {
        "file": "src/containers/adverseEvents/components/FalseAlarm.js",
        "lines": 42
      },
      {
        "file": "src/containers/adverseEvents/components/List.js",
        "lines": 42
      },
      {
        "file": "src/containers/adverseEvents/components/ReportCombine.js",
        "lines": 41
      },
      {
        "file": "src/containers/adverseEvents/components/EvaluationResults.js",
        "lines": 39
      },
      {
        "file": "src/containers/adverseEvents/components/common/ValidateHint.js",
        "lines": 11
      }
    ],
    "confidence": 0.04
  },
  {
    "key": "hc-apm-mobile::containers",
    "label": "containers",
    "name": "containers",
    "page": null,
    "modules": [
      {
        "name": "GeneralMsg",
        "label": "GeneralMsg",
        "dir": "src/containers/GeneralMsg",
        "type": "单页组件",
        "file": "src/containers/GeneralMsg.js",
        "lines": 116,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "GeneralMsg",
            "default"
          ],
          "imports": [
            "react",
            "react-weui",
            "react-router"
          ],
          "elements": [],
          "props": [
            "location",
            "state"
          ],
          "state": [
            "second"
          ],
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
        "name": "MobileFrame",
        "label": "MobileFrame",
        "dir": "src/containers/MobileFrame",
        "type": "单页组件",
        "file": "src/containers/MobileFrame.js",
        "lines": 584,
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
            "react-router"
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
        "name": "WX",
        "label": "WX",
        "dir": "src/containers/WX",
        "type": "单页组件",
        "file": "src/containers/WX.js",
        "lines": 338,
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
            "react-weui",
            "antd-mobile",
            "dva",
            "react-router",
            "@components"
          ],
          "elements": [
            "Loading"
          ],
          "props": [
            "userProfile",
            "children"
          ],
          "state": [
            "initLoadsDone",
            "state"
          ],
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
        "name": "demo",
        "label": "示例",
        "dir": "src/containers/demo",
        "type": "单页组件",
        "file": "src/containers/demo.js",
        "lines": 1224,
        "fileCount": 1,
        "empty": "",
        "pattern": "form-editor",
        "patternLabel": "表单编辑",
        "confidence": 0.3,
        "columnCount": 0,
        "fieldCount": 6,
        "profile": {
          "exports": [],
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
          "dirFiles": []
        }
      },
      {
        "name": "index",
        "label": "首页 / 工作台",
        "dir": "src/containers/index",
        "type": "单页组件",
        "file": "src/containers/index.js",
        "lines": 28,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Form",
            "Alarm",
            "Inventory",
            "Common",
            "Pmorder",
            "Inspection",
            "User",
            "Workorder",
            "Device",
            "WX",
            "GeneralMsg",
            "QRCode"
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
          "dirFiles": []
        }
      }
    ],
    "pattern": "unknown",
    "patternLabel": "通用页面",
    "columns": [],
    "fields": [
      {
        "key": "f_1",
        "label": "入库单号",
        "type": "input"
      },
      {
        "key": "f_2",
        "label": "供应商",
        "type": "input"
      },
      {
        "key": "f_3",
        "label": "发票号",
        "type": "input"
      },
      {
        "key": "f_5",
        "label": "资产价值",
        "type": "input"
      },
      {
        "key": "f_6",
        "label": "合同号",
        "type": "input"
      },
      {
        "key": "f_7",
        "label": "设备型号",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "f_1",
        "label": "入库单号",
        "type": "input"
      },
      {
        "key": "f_2",
        "label": "供应商",
        "type": "input"
      },
      {
        "key": "f_3",
        "label": "发票号",
        "type": "input"
      },
      {
        "key": "f_5",
        "label": "资产价值",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [],
    "profile": {
      "exports": [
        "GeneralMsg",
        "default",
        "Form",
        "Alarm",
        "Inventory",
        "Common",
        "Pmorder",
        "Inspection",
        "User",
        "Workorder",
        "Device",
        "WX",
        "QRCode"
      ],
      "imports": [
        "react",
        "react-weui",
        "react-router",
        "antd-mobile",
        "dva",
        "@components"
      ],
      "elements": [
        "Loading"
      ],
      "props": [
        "location",
        "state",
        "userProfile",
        "children"
      ],
      "state": [
        "second",
        "initLoadsDone",
        "state"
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
    "files": [],
    "confidence": 0.06
  },
  {
    "key": "hc-apm-mobile::src/containers/course",
    "label": "course",
    "name": "src/containers/course",
    "page": {
      "path": "/course",
      "rawPath": "/course",
      "name": "course",
      "kind": "other",
      "dir": "src/containers/course",
      "from": "dir",
      "content": null
    },
    "modules": [
      {
        "name": "course",
        "label": "course",
        "dir": "src/containers/course",
        "type": "功能目录",
        "file": "src/containers/course/reserve/index.js",
        "lines": 432,
        "fileCount": 7,
        "empty": "",
        "pattern": "chart",
        "patternLabel": "图表看板",
        "confidence": 0.1,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Form",
            "Trainee",
            "Result",
            "ImageUploader",
            "default"
          ],
          "imports": [
            "react",
            "antd-mobile",
            "antd",
            "dva",
            "moment",
            "react-router"
          ],
          "elements": [
            "Tag",
            "Option",
            "Search",
            "List",
            "Item",
            "DatePicker",
            "Radio",
            "ImageUploader",
            "ImageUploaderByWindow",
            "Calendar",
            "Icon",
            "Logo",
            "Upload",
            "Modal"
          ],
          "props": [
            "myself",
            "files",
            "onChange"
          ],
          "state": [
            "list",
            "id",
            "name",
            "total",
            "current",
            "hospitalList",
            "selectList",
            "showReason",
            "show",
            "course"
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
              "file": "src/containers/course/reserve/index.js",
              "lines": 432
            },
            {
              "file": "src/containers/course/poster/index.js",
              "lines": 241
            },
            {
              "file": "src/containers/course/mine/index.js",
              "lines": 155
            },
            {
              "file": "src/containers/course/form/index.js",
              "lines": 150
            },
            {
              "file": "src/containers/course/form/ImageUploader.js",
              "lines": 84
            },
            {
              "file": "src/containers/course/assets/bg1.png",
              "lines": 55
            },
            {
              "file": "src/containers/course/detail/index.js",
              "lines": 53
            },
            {
              "file": "src/containers/course/result/index.js",
              "lines": 40
            },
            {
              "file": "src/containers/course/mine/index.less",
              "lines": 36
            },
            {
              "file": "src/containers/course/detail/index.less",
              "lines": 34
            },
            {
              "file": "src/containers/course/result/index.less",
              "lines": 32
            },
            {
              "file": "src/containers/course/poster/index.less",
              "lines": 23
            },
            {
              "file": "src/containers/course/reserve/index.less",
              "lines": 19
            },
            {
              "file": "src/containers/course/form/index.less",
              "lines": 14
            }
          ]
        }
      }
    ],
    "pattern": "chart",
    "patternLabel": "图表看板",
    "columns": [],
    "fields": [],
    "filters": [],
    "actions": [],
    "options": [],
    "metrics": [
      {
        "label": "是"
      },
      {
        "label": "否"
      },
      {
        "label": "是"
      },
      {
        "label": "否"
      },
      {
        "label": "是"
      },
      {
        "label": "否"
      }
    ],
    "rows": [],
    "profile": {
      "exports": [
        "Form",
        "Trainee",
        "Result",
        "ImageUploader",
        "default"
      ],
      "imports": [
        "react",
        "antd-mobile",
        "antd",
        "dva",
        "moment",
        "react-router"
      ],
      "elements": [
        "Tag",
        "Option",
        "Search",
        "List",
        "Item",
        "DatePicker",
        "Radio",
        "ImageUploader",
        "ImageUploaderByWindow",
        "Calendar",
        "Icon",
        "Logo",
        "Upload",
        "Modal"
      ],
      "props": [
        "myself",
        "files",
        "onChange"
      ],
      "state": [
        "list",
        "id",
        "name",
        "total",
        "current",
        "hospitalList",
        "selectList",
        "showReason",
        "show",
        "course"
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
        "file": "src/containers/course/reserve/index.js",
        "lines": 432
      },
      {
        "file": "src/containers/course/poster/index.js",
        "lines": 241
      },
      {
        "file": "src/containers/course/mine/index.js",
        "lines": 155
      },
      {
        "file": "src/containers/course/form/index.js",
        "lines": 150
      },
      {
        "file": "src/containers/course/form/ImageUploader.js",
        "lines": 84
      },
      {
        "file": "src/containers/course/assets/bg1.png",
        "lines": 55
      },
      {
        "file": "src/containers/course/detail/index.js",
        "lines": 53
      },
      {
        "file": "src/containers/course/result/index.js",
        "lines": 40
      },
      {
        "file": "src/containers/course/mine/index.less",
        "lines": 36
      },
      {
        "file": "src/containers/course/detail/index.less",
        "lines": 34
      },
      {
        "file": "src/containers/course/result/index.less",
        "lines": 32
      },
      {
        "file": "src/containers/course/poster/index.less",
        "lines": 23
      },
      {
        "file": "src/containers/course/reserve/index.less",
        "lines": 19
      },
      {
        "file": "src/containers/course/form/index.less",
        "lines": 14
      }
    ],
    "confidence": 0.1
  },
  {
    "key": "hc-apm-mobile::src/containers/feedback",
    "label": "feedback",
    "name": "src/containers/feedback",
    "page": {
      "path": "/feedback",
      "rawPath": "/feedback",
      "name": "feedback",
      "kind": "other",
      "dir": "src/containers/feedback",
      "from": "dir",
      "content": null
    },
    "modules": [
      {
        "name": "feedback",
        "label": "feedback",
        "dir": "src/containers/feedback",
        "type": "功能目录",
        "file": "src/containers/feedback/HandbookFeedback.js",
        "lines": 248,
        "fileCount": 6,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0.1,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "FormWrapper",
            "PersonInfo",
            "FormSelector",
            "FormSelectorWithPlaceholder",
            "FormInput",
            "FormCheckbox",
            "default"
          ],
          "imports": [
            "react",
            "antd-mobile",
            "antd",
            "rc-form",
            "dva",
            "react-router",
            "react-weui"
          ],
          "elements": [
            "Page",
            "PersonInfo",
            "Panel",
            "PanelHeader",
            "PanelBody",
            "MediaBox",
            "MediaBoxDescription",
            "CellsTitle",
            "ImageUploader",
            "FormCell",
            "CellBody",
            "Cell",
            "CellFooter",
            "CellHeader",
            "Checkbox",
            "MediaBoxTitle",
            "MediaBoxInfo",
            "MediaBoxInfoMeta",
            "FormWrapper",
            "Issue"
          ],
          "props": [
            "form",
            "userAccount",
            "wxUserInfo",
            "preload",
            "getOrgInfo",
            "resetCreated",
            "location",
            "createFeedback",
            "params",
            "getReplies",
            "issues",
            "getMyIssues",
            "submitReply",
            "replies",
            "title",
            "children",
            "selectIssue",
            "module",
            "systemId",
            "locationMobile"
          ],
          "state": [
            "remark",
            "deviceTypeList",
            "deviceType",
            "model",
            "deviceNumber",
            "uid",
            "docTypeList",
            "docType",
            "department",
            "openId",
            "articleId",
            "articleTitle",
            "isUsernameDisabed",
            "isHospitalNameDisabed",
            "isPositionNameDisabed",
            "isTelephoneDisabed"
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
              "file": "src/containers/feedback/images/banner.png",
              "lines": 509
            },
            {
              "file": "src/containers/feedback/HandbookFeedback.js",
              "lines": 248
            },
            {
              "file": "src/containers/feedback/ArticleFeedback.js",
              "lines": 237
            },
            {
              "file": "src/containers/feedback/FeedbackCreate.js",
              "lines": 210
            },
            {
              "file": "src/containers/feedback/Feedback.scss",
              "lines": 143
            },
            {
              "file": "src/containers/feedback/HandbookFeedback.scss",
              "lines": 139
            },
            {
              "file": "src/containers/feedback/Feedback.js",
              "lines": 118
            },
            {
              "file": "src/containers/feedback/ArticleFeedback.scss",
              "lines": 104
            },
            {
              "file": "src/containers/feedback/Forms.js",
              "lines": 64
            },
            {
              "file": "src/containers/feedback/IssueList.js",
              "lines": 60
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
    "metrics": [
      {
        "label": "维修手册"
      },
      {
        "label": "用户手册"
      },
      {
        "label": "临床应用内容"
      }
    ],
    "rows": [],
    "profile": {
      "exports": [
        "FormWrapper",
        "PersonInfo",
        "FormSelector",
        "FormSelectorWithPlaceholder",
        "FormInput",
        "FormCheckbox",
        "default"
      ],
      "imports": [
        "react",
        "antd-mobile",
        "antd",
        "rc-form",
        "dva",
        "react-router",
        "react-weui"
      ],
      "elements": [
        "Page",
        "PersonInfo",
        "Panel",
        "PanelHeader",
        "PanelBody",
        "MediaBox",
        "MediaBoxDescription",
        "CellsTitle",
        "ImageUploader",
        "FormCell",
        "CellBody",
        "Cell",
        "CellFooter",
        "CellHeader",
        "Checkbox",
        "MediaBoxTitle",
        "MediaBoxInfo",
        "MediaBoxInfoMeta",
        "FormWrapper",
        "Issue"
      ],
      "props": [
        "form",
        "userAccount",
        "wxUserInfo",
        "preload",
        "getOrgInfo",
        "resetCreated",
        "location",
        "createFeedback",
        "params",
        "getReplies",
        "issues",
        "getMyIssues",
        "submitReply",
        "replies",
        "title",
        "children",
        "selectIssue",
        "module",
        "systemId",
        "locationMobile"
      ],
      "state": [
        "remark",
        "deviceTypeList",
        "deviceType",
        "model",
        "deviceNumber",
        "uid",
        "docTypeList",
        "docType",
        "department",
        "openId",
        "articleId",
        "articleTitle",
        "isUsernameDisabed",
        "isHospitalNameDisabed",
        "isPositionNameDisabed",
        "isTelephoneDisabed"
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
        "file": "src/containers/feedback/images/banner.png",
        "lines": 509
      },
      {
        "file": "src/containers/feedback/HandbookFeedback.js",
        "lines": 248
      },
      {
        "file": "src/containers/feedback/ArticleFeedback.js",
        "lines": 237
      },
      {
        "file": "src/containers/feedback/FeedbackCreate.js",
        "lines": 210
      },
      {
        "file": "src/containers/feedback/Feedback.scss",
        "lines": 143
      },
      {
        "file": "src/containers/feedback/HandbookFeedback.scss",
        "lines": 139
      },
      {
        "file": "src/containers/feedback/Feedback.js",
        "lines": 118
      },
      {
        "file": "src/containers/feedback/ArticleFeedback.scss",
        "lines": 104
      },
      {
        "file": "src/containers/feedback/Forms.js",
        "lines": 64
      },
      {
        "file": "src/containers/feedback/IssueList.js",
        "lines": 60
      }
    ],
    "confidence": 0.1
  },
  {
    "key": "hc-apm-mobile::src/containers/training",
    "label": "training",
    "name": "src/containers/training",
    "page": {
      "path": "/training",
      "rawPath": "/training",
      "name": "training",
      "kind": "other",
      "dir": "src/containers/training",
      "from": "dir",
      "content": null
    },
    "modules": [
      {
        "name": "training",
        "label": "training",
        "dir": "src/containers/training",
        "type": "功能目录",
        "file": "src/containers/training/Signin.js",
        "lines": 215,
        "fileCount": 1,
        "empty": "",
        "pattern": "detail",
        "patternLabel": "详情页",
        "confidence": 0.1,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "react",
            "moment",
            "dva",
            "antd",
            "@components/TagInput",
            "@constants"
          ],
          "elements": [
            "Icon"
          ],
          "props": [
            "label",
            "value"
          ],
          "state": [
            "loading",
            "names",
            "deptUid",
            "trainingData"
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
              "file": "src/containers/training/Signin.js",
              "lines": 215
            },
            {
              "file": "src/containers/training/TrainingSignIn.less",
              "lines": 208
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
    "metrics": [
      {
        "label": "课程号"
      },
      {
        "label": "培训类型"
      },
      {
        "label": "培训方式"
      },
      {
        "label": "课程名称"
      }
    ],
    "rows": [],
    "profile": {
      "exports": [],
      "imports": [
        "react",
        "moment",
        "dva",
        "antd",
        "@components/TagInput",
        "@constants"
      ],
      "elements": [
        "Icon"
      ],
      "props": [
        "label",
        "value"
      ],
      "state": [
        "loading",
        "names",
        "deptUid",
        "trainingData"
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
        "file": "src/containers/training/Signin.js",
        "lines": 215
      },
      {
        "file": "src/containers/training/TrainingSignIn.less",
        "lines": 208
      }
    ],
    "confidence": 0.1
  },
  {
    "key": "hc-apm-mobile::optimization-guide.md",
    "label": "源码档案",
    "name": "源码档案",
    "page": null,
    "modules": [
      {
        "name": "optimization-guide.md",
        "label": "optimization-guide（文档）",
        "dir": "optimization-guide.md",
        "type": "文档",
        "file": "optimization-guide.md",
        "lines": 463,
        "fileCount": 1,
        "empty": "",
        "pattern": "chart",
        "patternLabel": "图表看板",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "echarts"
          ],
          "elements": [],
          "props": [],
          "state": [],
          "apis": [],
          "functions": [],
          "classes": [],
          "routes": [],
          "sections": [
            "sample-mobile 构建与性能优化指南",
            "P0 — 高优先级（首屏体积影响最大）",
            "1. echarts 从 vendor 移除 + 按需导入"
          ],
          "entries": [
            "`webpack.config.js` — vendor entry",
            "`src/containers/report/quarterlyReport/components/echartsItem.js`",
            "`src/containers/report/health/rose_pie.js`",
            "`src/containers/device/DeviceUS.js`",
            "`src/containers/device/DeviceMonitor.js`",
            "从 vendor entry 中移除 `echarts`：",
            "将 4 个文件的全量导入改为按需导入：",
            "或者改为动态 import（推荐，延迟到页面真正需要时再加载）："
          ],
          "libs": [],
          "assets": [],
          "dirFiles": []
        }
      },
      {
        "name": "QWEN.md",
        "label": "QWEN（文档）",
        "dir": "QWEN.md",
        "type": "文档",
        "file": "QWEN.md",
        "lines": 337,
        "fileCount": 1,
        "empty": "",
        "pattern": "chart",
        "patternLabel": "图表看板",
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
            "Healthcare APM Mobile (sample-mobile)",
            "Project Overview",
            "Key Characteristics",
            "Tech Stack",
            "Core Frameworks",
            "UI Libraries",
            "Key Dependencies",
            "Development Tools",
            "Project Structure"
          ],
          "entries": [
            "**Platform**: Mobile-first PWA targeting WeChat, DingTalk, and Feishu browser environments",
            "**Architecture**: DvaJS (Redux-based) with React Router v3",
            "**Dual Backend Support**: Supports two independent backend environments:",
            "**IB (Integrated Business)**: `sample-ib-*` domains",
            "**ACCT (Account)**: `sample-acct-*` domains",
            "**Multi-environment**: Development, staging (stg/stg_ib), pre-production (pre/pre_ib), and production (prod/prod_ib)",
            "**Ant Design** (^3.22.0) - Desktop components",
            "**Ant Design Mobile** (^2.3.1) - Mobile components",
            "**WeUI** (^1.1.3) - WeChat-native UI components",
            "**React WeUI** (^1.2.2)",
            "**i18n**: `i18next`, `react-i18next` - Internationalization",
            "**HTTP**: `superagent` - API requests",
            "**Charts**: `echarts`, `echarts-for-react`",
            "**Utils**: `lodash`, `moment`, `classnames`, `jwt-decode`",
            "**Native SDKs**: `weixin-js-sdk`, `dingtalk-jsapi`",
            "**Transpilers**: Babel (^7.x), TypeScript (^3.7.4)",
            "**Linting**: ESLint (^6.8.0), TSLint",
            "**Formatting**: Prettier",
            "**CSS Preprocessors**: LESS, SASS"
          ],
          "libs": [],
          "assets": [],
          "dirFiles": []
        }
      },
      {
        "name": "backup",
        "label": "backup",
        "dir": "src/containers/backup",
        "type": "功能目录",
        "file": "src/containers/backup/backupOutStock/detail_modal/index.js",
        "lines": 180,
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
            "moment",
            "dva-react-hook",
            "antd",
            "@ant-design/icons"
          ],
          "elements": [
            "DetailItem",
            "TeamOutlined",
            "FieldTimeOutlined",
            "FieldNumberOutlined",
            "AccountBookOutlined",
            "Xscroll",
            "AddList",
            "SaveOutlined",
            "Option",
            "CodepenOutlined",
            "HighlightOutlined",
            "IdcardOutlined",
            "InputNumber",
            "TransactionOutlined",
            "DatabaseOutlined",
            "CloseOutlined"
          ],
          "props": [
            "setReload"
          ],
          "state": [
            "wareHouseList",
            "locationList",
            "list",
            "tempVisible",
            "parts",
            "params",
            "partCount",
            "partPrice",
            "partsInfo",
            "partAdded"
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
              "file": "src/containers/backup/backupSubscribe/add_modal/index.less",
              "lines": 192
            },
            {
              "file": "src/containers/backup/backupApply/add_modal/index.less",
              "lines": 183
            },
            {
              "file": "src/containers/backup/backupOutStock/detail_modal/index.js",
              "lines": 180
            },
            {
              "file": "src/containers/backup/backupInStock/detail_modal/index.js",
              "lines": 179
            },
            {
              "file": "src/containers/backup/backupApply/add_modal/index.js",
              "lines": 169
            },
            {
              "file": "src/containers/backup/backupSubscribe/add_modal/index.js",
              "lines": 169
            },
            {
              "file": "src/containers/backup/backupSubscribe/add_modal/add_temp/index.js",
              "lines": 143
            },
            {
              "file": "src/containers/backup/backupInStock/detail_modal/index.less",
              "lines": 132
            },
            {
              "file": "src/containers/backup/backupApply/add_modal/add_temp/index.js",
              "lines": 131
            },
            {
              "file": "src/containers/backup/backupOutStock/detail_modal/index.less",
              "lines": 128
            },
            {
              "file": "src/containers/backup/backupSubscribe/detail_modal/index.less",
              "lines": 100
            },
            {
              "file": "src/containers/backup/backupApply/detail_modal/index.less",
              "lines": 99
            },
            {
              "file": "src/containers/backup/backupSubscribe/add_modal/add_temp/index.less",
              "lines": 81
            },
            {
              "file": "src/containers/backup/backupApply/detail_modal/index.js",
              "lines": 69
            },
            {
              "file": "src/containers/backup/backupApply/item/index.js",
              "lines": 67
            },
            {
              "file": "src/containers/backup/backupInStock/item/index.js",
              "lines": 67
            },
            {
              "file": "src/containers/backup/backupOutStock/item/index.js",
              "lines": 67
            },
            {
              "file": "src/containers/backup/backupSubscribe/detail_modal/index.js",
              "lines": 67
            },
            {
              "file": "src/containers/backup/backupSubscribe/item/index.js",
              "lines": 67
            },
            {
              "file": "src/containers/backup/backupApply/add_modal/add_temp/index.less",
              "lines": 62
            },
            {
              "file": "src/containers/backup/backUp/index.js",
              "lines": 60
            },
            {
              "file": "src/containers/backup/index.js",
              "lines": 42
            },
            {
              "file": "src/containers/backup/backupList/item/index.less",
              "lines": 39
            },
            {
              "file": "src/containers/backup/backupApply/add_modal/add_list/index.less",
              "lines": 37
            },
            {
              "file": "src/containers/backup/backupSubscribe/add_modal/add_list/index.js",
              "lines": 37
            },
            {
              "file": "src/containers/backup/backupSubscribe/add_modal/add_list/index.less",
              "lines": 36
            },
            {
              "file": "src/containers/backup/backupApply/item/index.less",
              "lines": 35
            },
            {
              "file": "src/containers/backup/backupInStock/item/index.less",
              "lines": 35
            },
            {
              "file": "src/containers/backup/backupOutStock/item/index.less",
              "lines": 35
            },
            {
              "file": "src/containers/backup/backupSubscribe/item/index.less",
              "lines": 35
            },
            {
              "file": "src/containers/backup/backupApply/add_modal/add_list/index.js",
              "lines": 33
            },
            {
              "file": "src/containers/backup/backupList/item/index.js",
              "lines": 32
            },
            {
              "file": "src/containers/backup/backupApply/add_button/index.js",
              "lines": 31
            },
            {
              "file": "src/containers/backup/backupSubscribe/add_button/index.js",
              "lines": 31
            },
            {
              "file": "src/containers/backup/backUp/index.less",
              "lines": 26
            },
            {
              "file": "src/containers/backup/backupApply/index.js",
              "lines": 25
            },
            {
              "file": "src/containers/backup/backupSubscribe/index.js",
              "lines": 25
            },
            {
              "file": "src/containers/backup/backupInStock/index.js",
              "lines": 22
            },
            {
              "file": "src/containers/backup/backupOutStock/index.js",
              "lines": 22
            },
            {
              "file": "src/containers/backup/backupList/index.js",
              "lines": 18
            }
          ]
        }
      },
      {
        "name": "CSRsurvey",
        "label": "CSRsurvey",
        "dir": "src/containers/CSRsurvey",
        "type": "功能目录",
        "file": "src/containers/CSRsurvey/index.js",
        "lines": 192,
        "fileCount": 3,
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
            "antd-form-builder",
            "antd",
            "moment",
            "react-router",
            "@constants"
          ],
          "elements": [
            "NotFe",
            "Hint",
            "Done",
            "ListItem",
            "Divider",
            "Icon",
            "Deadline"
          ],
          "props": [
            "location",
            "username",
            "hospital",
            "systemid",
            "assetName",
            "srType",
            "srNumber",
            "deadline",
            "shareNo"
          ],
          "state": [
            "type",
            "uid",
            "inValid",
            "isDone",
            "loading",
            "basicInfo",
            "showShare",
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
              "file": "src/containers/CSRsurvey/survey_banner.png",
              "lines": 3486
            },
            {
              "file": "src/containers/CSRsurvey/index.js",
              "lines": 192
            },
            {
              "file": "src/containers/CSRsurvey/index.less",
              "lines": 184
            },
            {
              "file": "src/containers/CSRsurvey/config.js",
              "lines": 159
            },
            {
              "file": "src/containers/CSRsurvey/list.js",
              "lines": 138
            }
          ]
        }
      },
      {
        "name": "deptTransaction",
        "label": "deptTransaction",
        "dir": "src/containers/deptTransaction",
        "type": "功能目录",
        "file": "src/containers/deptTransaction/index.jsx",
        "lines": 28,
        "fileCount": 6,
        "empty": "",
        "pattern": "form-editor",
        "patternLabel": "表单编辑",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "TRANSACTION_CATEGORY",
            "FormWrapper",
            "PersonInfo",
            "FormSelector",
            "FormInput",
            "FormCheckbox",
            "default"
          ],
          "imports": [
            "react",
            "react-redux",
            "react-router",
            "react-weui",
            "moment",
            "dva"
          ],
          "elements": [
            "Page",
            "FormWrapper",
            "FormCell",
            "Dialog",
            "Panel",
            "PanelBody",
            "MediaBox",
            "MediaBoxTitle",
            "MediaBoxDescription",
            "MediaBoxInfo",
            "MediaBoxInfoMeta",
            "Item",
            "CellsTitle",
            "CellBody",
            "PanelHeader",
            "Cell",
            "CellFooter",
            "CellHeader",
            "Checkbox"
          ],
          "props": [
            "params",
            "location",
            "getLogs",
            "selectIssue",
            "title",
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
              "file": "src/containers/deptTransaction/DeptTransaction.scss",
              "lines": 151
            },
            {
              "file": "src/containers/deptTransaction/DeptTransactionLogEdit.js",
              "lines": 138
            },
            {
              "file": "src/containers/deptTransaction/DeptTransactionLogCreate.js",
              "lines": 130
            },
            {
              "file": "src/containers/deptTransaction/DeptTransactionLogList.js",
              "lines": 98
            },
            {
              "file": "src/containers/deptTransaction/DeptTransactionSummary.js",
              "lines": 82
            },
            {
              "file": "src/containers/deptTransaction/Forms.js",
              "lines": 46
            },
            {
              "file": "src/containers/deptTransaction/index.jsx",
              "lines": 28
            },
            {
              "file": "src/containers/deptTransaction/index.scss",
              "lines": 3
            }
          ]
        }
      },
      {
        "name": "device",
        "label": "设备管理",
        "dir": "src/containers/device",
        "type": "功能目录",
        "file": "src/containers/device/options/index.js",
        "lines": 94,
        "fileCount": 7,
        "empty": "",
        "pattern": "dashboard",
        "patternLabel": "仪表盘",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "monitoredIbStatus",
            "Colors",
            "SeriesColors",
            "DeviceMonitor",
            "DeviceEEList",
            "DeviceEdit",
            "DeviceUploader",
            "DeviceProps",
            "DeviceFilter",
            "DeviceList",
            "Device",
            "默认"
          ],
          "imports": [
            "react",
            "moment",
            "echarts-for-react",
            "antd",
            "echarts",
            "@components/Slides",
            "@components/IBQ&A",
            "react-dom",
            "react-redux",
            "lodash",
            "react-router"
          ],
          "elements": [],
          "props": [
            "wx",
            "dd",
            "gfc",
            "tt",
            "asset",
            "location",
            "code",
            "rule",
            "geDeviceType",
            "query"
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
              "file": "src/containers/device/DeviceMonitor.js",
              "lines": 2237
            },
            {
              "file": "src/containers/device/DeviceOcrCreate.js",
              "lines": 1185
            },
            {
              "file": "src/containers/device/options/base.js",
              "lines": 1018
            },
            {
              "file": "src/containers/device/DeviceRecords.js",
              "lines": 635
            },
            {
              "file": "src/containers/device/DeviceUS.js",
              "lines": 580
            },
            {
              "file": "src/containers/device/DeviceEvents.js",
              "lines": 528
            },
            {
              "file": "src/containers/device/IbEvent.js",
              "lines": 500
            },
            {
              "file": "src/containers/device/DeviceProps.js",
              "lines": 435
            },
            {
              "file": "src/containers/device/DeviceActions.js",
              "lines": 403
            },
            {
              "file": "src/containers/device/device.less",
              "lines": 391
            },
            {
              "file": "src/containers/device/DeviceEdit.js",
              "lines": 324
            },
            {
              "file": "src/containers/device/DeviceFilter.js",
              "lines": 320
            },
            {
              "file": "src/containers/device/DeviceHealthReport.js",
              "lines": 287
            },
            {
              "file": "src/containers/device/DeviceList.js",
              "lines": 281
            },
            {
              "file": "src/containers/device/Device.js",
              "lines": 255
            },
            {
              "file": "src/containers/device/DeviceTube.js",
              "lines": 247
            },
            {
              "file": "src/containers/device/DeviceOcr.js",
              "lines": 245
            },
            {
              "file": "src/containers/device/DeviceWo.js",
              "lines": 220
            },
            {
              "file": "src/containers/device/DeviceThreshold.js",
              "lines": 217
            },
            {
              "file": "src/containers/device/DeviceFavorite.js",
              "lines": 210
            },
            {
              "file": "src/containers/device/options/pdu.js",
              "lines": 178
            },
            {
              "file": "src/containers/device/options/theme.js",
              "lines": 164
            },
            {
              "file": "src/containers/device/DeviceTransfer.js",
              "lines": 162
            },
            {
              "file": "src/containers/device/DeviceRetire.js",
              "lines": 156
            },
            {
              "file": "src/containers/device/DeviceManual.js",
              "lines": 142
            },
            {
              "file": "src/containers/device/InstitutionQuery.js",
              "lines": 138
            },
            {
              "file": "src/containers/device/DeviceQrCode.js",
              "lines": 135
            },
            {
              "file": "src/containers/device/DeviceUploader.js",
              "lines": 113
            },
            {
              "file": "src/containers/device/DeviceCreate.js",
              "lines": 107
            },
            {
              "file": "src/containers/device/DeviceWarranty.js",
              "lines": 106
            },
            {
              "file": "src/containers/device/options/index.js",
              "lines": 94
            },
            {
              "file": "src/containers/device/us.js",
              "lines": 93
            },
            {
              "file": "src/containers/device/DeviceCreateIB.js",
              "lines": 91
            },
            {
              "file": "src/containers/device/DeviceEhrReport.js",
              "lines": 82
            },
            {
              "file": "src/containers/device/DeviceMVSList.js",
              "lines": 82
            },
            {
              "file": "src/containers/device/DeviceSpecial.js",
              "lines": 80
            },
            {
              "file": "src/containers/device/options/cpkj.js",
              "lines": 78
            },
            {
              "file": "src/containers/device/DeviceHistory.js",
              "lines": 74
            },
            {
              "file": "src/containers/device/DeviceTimeline.js",
              "lines": 72
            },
            {
              "file": "src/containers/device/MeasuringDetail.js",
              "lines": 65
            }
          ]
        }
      },
      {
        "name": "downloadFile",
        "label": "文件管理",
        "dir": "src/containers/downloadFile",
        "type": "功能目录",
        "file": "src/containers/downloadFile/index.js",
        "lines": 85,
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
            "antd",
            "query-string"
          ],
          "elements": [],
          "props": [
            "codes"
          ],
          "state": [
            "codes",
            "id"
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
              "file": "src/containers/downloadFile/index.js",
              "lines": 85
            }
          ]
        }
      },
      {
        "name": "FaqCenter",
        "label": "FaqCenter",
        "dir": "src/containers/FaqCenter",
        "type": "功能目录",
        "file": "src/containers/FaqCenter/FaqCenter.js",
        "lines": 254,
        "fileCount": 1,
        "empty": "",
        "pattern": "dashboard",
        "patternLabel": "仪表盘",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "react",
            "react-router"
          ],
          "elements": [],
          "props": [],
          "state": [
            "showGroups"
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
              "file": "src/containers/FaqCenter/FaqCenter.js",
              "lines": 254
            },
            {
              "file": "src/containers/FaqCenter/FaqCenter.less",
              "lines": 62
            }
          ]
        }
      },
      {
        "name": "FE",
        "label": "FE",
        "dir": "src/containers/FE",
        "type": "功能目录",
        "file": "src/containers/FE/report.js",
        "lines": 351,
        "fileCount": 6,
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
            "antd",
            "moment",
            "antd-mobile",
            "react-router",
            "react-redux"
          ],
          "elements": [
            "Tabs",
            "SegmentedControl",
            "Collapse",
            "Panel",
            "RegList",
            "Search",
            "Icon",
            "Popconfirm"
          ],
          "props": [
            "initDataPage",
            "initData",
            "cardType",
            "userPosition"
          ],
          "state": [
            "stickNum",
            "inviteNum",
            "cQrcodeImg",
            "systemInfo",
            "inputValue",
            "loadingsearch",
            "error",
            "errorText",
            "approvalStatus",
            "isAutomatiApproval",
            "invData"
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
              "file": "src/containers/FE/report.js",
              "lines": 351
            },
            {
              "file": "src/containers/FE/common/components.less",
              "lines": 294
            },
            {
              "file": "src/containers/FE/common/TeamData.js",
              "lines": 206
            },
            {
              "file": "src/containers/FE/report.less",
              "lines": 185
            },
            {
              "file": "src/containers/FE/common/DataCard.js",
              "lines": 172
            },
            {
              "file": "src/containers/FE/invite.js",
              "lines": 165
            },
            {
              "file": "src/containers/FE/index.less",
              "lines": 145
            },
            {
              "file": "src/containers/FE/images/bitmap.png",
              "lines": 118
            },
            {
              "file": "src/containers/FE/common/BindItem.js",
              "lines": 95
            },
            {
              "file": "src/containers/FE/images/invite-top.png",
              "lines": 69
            },
            {
              "file": "src/containers/FE/common/RegList.js",
              "lines": 48
            },
            {
              "file": "src/containers/FE/images/graphic-steps.png",
              "lines": 23
            },
            {
              "file": "src/containers/FE/images/Group-GREEN.svg",
              "lines": 20
            },
            {
              "file": "src/containers/FE/images/Group.svg",
              "lines": 20
            },
            {
              "file": "src/containers/FE/images/checkmark.svg",
              "lines": 16
            },
            {
              "file": "src/containers/FE/images/error.svg",
              "lines": 16
            },
            {
              "file": "src/containers/FE/images/down.svg",
              "lines": 14
            },
            {
              "file": "src/containers/FE/images/normal.svg",
              "lines": 14
            },
            {
              "file": "src/containers/FE/images/up.svg",
              "lines": 12
            }
          ]
        }
      },
      {
        "name": "FloatingBox",
        "label": "FloatingBox",
        "dir": "src/components/floatingBox/FloatingBox.js",
        "type": "自研组件",
        "file": "src/components/floatingBox/FloatingBox.js",
        "lines": 151,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "FloatingBox",
            "default"
          ],
          "imports": [
            "react",
            "@constants"
          ],
          "elements": [],
          "props": [
            "children",
            "space",
            "fullDrag",
            "style",
            "id",
            "defaultLeft",
            "defaultTop",
            "index"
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
        "name": "form",
        "label": "表单",
        "dir": "src/containers/form",
        "type": "功能目录",
        "file": "src/containers/form/index.js",
        "lines": 10,
        "fileCount": 4,
        "empty": "",
        "pattern": "form-editor",
        "patternLabel": "表单编辑",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "PmOrderContext",
            "PM_RULE_SESSION_KEY",
            "default",
            "PmOrder",
            "Preview",
            "PmOrderForm"
          ],
          "imports": [
            "react",
            "react-redux",
            "antd",
            "react-router",
            "url-pattern"
          ],
          "elements": [],
          "props": [
            "params",
            "location",
            "router",
            "name",
            "pmId",
            "assetId",
            "level",
            "query"
          ],
          "state": [
            "active",
            "disabledTabs",
            "pmRule",
            "title",
            "groups"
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
              "file": "src/containers/form/PmOrderForm.js",
              "lines": 355
            },
            {
              "file": "src/containers/form/PmOrder.js",
              "lines": 165
            },
            {
              "file": "src/containers/form/Preview.js",
              "lines": 39
            },
            {
              "file": "src/containers/form/index.js",
              "lines": 10
            },
            {
              "file": "src/containers/form/pm.less",
              "lines": 4
            }
          ]
        }
      },
      {
        "name": "getcCode",
        "label": "getcCode",
        "dir": "src/containers/getcCode",
        "type": "功能目录",
        "file": "src/containers/getcCode/GetcQrCodeLogin.js",
        "lines": 341,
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
            "antd",
            "react-redux"
          ],
          "elements": [
            "Spin",
            "Alert",
            "Modal"
          ],
          "props": [
            "location"
          ],
          "state": [
            "info",
            "loading",
            "resultCode",
            "loginModalVisible"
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
              "file": "src/containers/getcCode/GetcQrCodeLogin.js",
              "lines": 341
            },
            {
              "file": "src/containers/getcCode/getcCode.js",
              "lines": 130
            },
            {
              "file": "src/containers/getcCode/GetcQrCodeLogin.less",
              "lines": 120
            },
            {
              "file": "src/containers/getcCode/QrCodeLogin.js",
              "lines": 119
            },
            {
              "file": "src/containers/getcCode/getcCode.less",
              "lines": 45
            }
          ]
        }
      },
      {
        "name": "ib",
        "label": "ib",
        "dir": "src/containers/ib",
        "type": "功能目录",
        "file": "src/containers/ib/containers/ListHeader/index.js",
        "lines": 71,
        "fileCount": 7,
        "empty": "",
        "pattern": "settings",
        "patternLabel": "设置配置",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "ListHeader",
            "FilterHeader",
            "HorizontalList",
            "default"
          ],
          "imports": [
            "react",
            "antd-mobile",
            "src"
          ],
          "elements": [
            "HorizontalList",
            "Item",
            "Icon",
            "Calendar",
            "InputItem"
          ],
          "props": [
            "children",
            "onChange",
            "value",
            "style",
            "title",
            "defaultValue",
            "index"
          ],
          "state": [
            "config",
            "paneIndex",
            "value"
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
              "file": "src/containers/ib/ibConsole/constant.js",
              "lines": 938
            },
            {
              "file": "src/containers/ib/common/ibChild.less",
              "lines": 694
            },
            {
              "file": "src/containers/ib/Qrcode.js",
              "lines": 691
            },
            {
              "file": "src/containers/ib/common/StatusList.js",
              "lines": 505
            },
            {
              "file": "src/containers/ib/PdfView.js",
              "lines": 460
            },
            {
              "file": "src/containers/ib/ibConsole/myApplication/MyApplication.js",
              "lines": 403
            },
            {
              "file": "src/containers/ib/common/AssetHeader.js",
              "lines": 381
            },
            {
              "file": "src/containers/ib/common/DrawerBottom.js",
              "lines": 360
            },
            {
              "file": "src/containers/ib/common/DrawerRight.js",
              "lines": 353
            },
            {
              "file": "src/containers/ib/common/FilterHeader.js",
              "lines": 333
            },
            {
              "file": "src/containers/ib/common/preview/PreviewTwo.js",
              "lines": 311
            },
            {
              "file": "src/containers/ib/map/map.js",
              "lines": 237
            },
            {
              "file": "src/containers/ib/Collection.js",
              "lines": 235
            },
            {
              "file": "src/containers/ib/common/preview/OcReport.js",
              "lines": 220
            },
            {
              "file": "src/containers/ib/Sbjk.js",
              "lines": 204
            },
            {
              "file": "src/containers/ib/ibNew.less",
              "lines": 203
            },
            {
              "file": "src/containers/ib/common/RegisterLogin.js",
              "lines": 188
            },
            {
              "file": "src/containers/ib/pdfviewer.less",
              "lines": 183
            },
            {
              "file": "src/containers/ib/hooks.js",
              "lines": 178
            },
            {
              "file": "src/containers/ib/common/preview/PreviewOne.js",
              "lines": 171
            },
            {
              "file": "src/containers/ib/common/DayReport.js",
              "lines": 162
            },
            {
              "file": "src/containers/ib/common/Bulletin.js",
              "lines": 161
            },
            {
              "file": "src/containers/ib/IbList.js",
              "lines": 153
            },
            {
              "file": "src/containers/ib/WarrantyList.js",
              "lines": 150
            },
            {
              "file": "src/containers/ib/common/iwic.js",
              "lines": 150
            },
            {
              "file": "src/containers/ib/common/ListHeader.js",
              "lines": 147
            },
            {
              "file": "src/containers/ib/TubewatchList.js",
              "lines": 142
            },
            {
              "file": "src/containers/ib/common/Advertisement.js",
              "lines": 140
            },
            {
              "file": "src/containers/ib/PmList.js",
              "lines": 135
            },
            {
              "file": "src/containers/ib/DefaultList.js",
              "lines": 134
            },
            {
              "file": "src/containers/ib/common/LayerMasks.js",
              "lines": 131
            },
            {
              "file": "src/containers/ib/common/AssetFilter.js",
              "lines": 125
            },
            {
              "file": "src/containers/ib/RepairList.js",
              "lines": 122
            },
            {
              "file": "src/containers/ib/ibConsole/IBConsole.js",
              "lines": 118
            },
            {
              "file": "src/containers/ib/common/preview/PreviewAlert.js",
              "lines": 117
            },
            {
              "file": "src/containers/ib/ibConsole/IbNewUserInfo.js",
              "lines": 117
            },
            {
              "file": "src/containers/ib/common/preview/PreviewThree.js",
              "lines": 114
            },
            {
              "file": "src/containers/ib/CommonList.js",
              "lines": 112
            },
            {
              "file": "src/containers/ib/ibConsole/deviceStatistics/DeviceStatistics.js",
              "lines": 109
            },
            {
              "file": "src/containers/ib/common/preview/ModCard.js",
              "lines": 108
            }
          ]
        }
      },
      {
        "name": "iconnect",
        "label": "iconnect",
        "dir": "src/containers/iconnect",
        "type": "功能目录",
        "file": "src/containers/iconnect/iconnect.js",
        "lines": 21,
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
            "query-string"
          ],
          "elements": [],
          "props": [],
          "state": [
            "paramsStr"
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
              "file": "src/containers/iconnect/iconnect.js",
              "lines": 21
            },
            {
              "file": "src/containers/iconnect/iconnect.less",
              "lines": 11
            }
          ]
        }
      },
      {
        "name": "mrr",
        "label": "mrr",
        "dir": "src/containers/mrr",
        "type": "功能目录",
        "file": "src/containers/mrr/index.js",
        "lines": 21,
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
              "file": "src/containers/mrr/images/illustration.png",
              "lines": 163
            },
            {
              "file": "src/containers/mrr/index.less",
              "lines": 32
            },
            {
              "file": "src/containers/mrr/index.js",
              "lines": 21
            },
            {
              "file": "src/containers/mrr/images/GE logo.svg",
              "lines": 11
            }
          ]
        }
      },
      {
        "name": "polyfill-globalthis.js",
        "label": "polyfill globalthis",
        "dir": "polyfill-globalthis.js",
        "type": "单页",
        "file": "polyfill-globalthis.js",
        "lines": 4,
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
        "name": "PullToRefresh",
        "label": "PullToRefresh",
        "dir": "src/components/pulltorefresh/PullToRefresh.js",
        "type": "自研组件",
        "file": "src/components/pulltorefresh/PullToRefresh.js",
        "lines": 235,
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
            "prop-types",
            "react-dom",
            "classnames",
            "react-weui"
          ],
          "elements": [],
          "props": [
            "disable",
            "resistence"
          ],
          "state": [
            "pulledDistance",
            "touching",
            "ogY",
            "touchId",
            "animating",
            "loading",
            "initScrollTop"
          ],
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
        "name": "quora",
        "label": "quora",
        "dir": "src/containers/quora",
        "type": "功能目录",
        "file": "src/containers/quora/index.js",
        "lines": 75,
        "fileCount": 6,
        "empty": "",
        "pattern": "detail",
        "patternLabel": "详情页",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "statusTextObj",
            "bgColorList",
            "default"
          ],
          "imports": [
            "react",
            "react-redux",
            "antd",
            "react-router",
            "antd-mobile",
            "react-weui",
            "rc-form",
            "moment",
            "@constants"
          ],
          "elements": [
            "Tabs",
            "TabPane",
            "AskingQuestion",
            "QuestionsHistory",
            "QuestionExamples",
            "Modal",
            "List",
            "Toast"
          ],
          "props": [
            "myself",
            "location",
            "params",
            "questionInfo",
            "avatar"
          ],
          "state": [
            "activeKey",
            "mobileCheckVisible",
            "flag",
            "fileArr",
            "base64",
            "questionDescription",
            "deviceTypeList",
            "deviceType",
            "model",
            "deviceNumber",
            "uid",
            "questionTypeList",
            "questionType",
            "files",
            "attachmentList",
            "bigImage",
            "loading",
            "wx",
            "fromTab",
            "questionInfoObj",
            "dataSource",
            "isLoading",
            "height",
            "listType"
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
              "file": "src/containers/quora/index.scss",
              "lines": 571
            },
            {
              "file": "src/containers/quora/AskingQuestion.js",
              "lines": 474
            },
            {
              "file": "src/containers/quora/QuestionDetail.js",
              "lines": 223
            },
            {
              "file": "src/containers/quora/QuestionsHistory.js",
              "lines": 177
            },
            {
              "file": "src/containers/quora/images/bannerWithCotent.png",
              "lines": 145
            },
            {
              "file": "src/containers/quora/images/banner.png",
              "lines": 131
            },
            {
              "file": "src/containers/quora/QuestionExamples.js",
              "lines": 80
            },
            {
              "file": "src/containers/quora/index.js",
              "lines": 75
            },
            {
              "file": "src/containers/quora/images/avatar.svg",
              "lines": 37
            },
            {
              "file": "src/containers/quora/images/robot.svg",
              "lines": 25
            },
            {
              "file": "src/containers/quora/images/checkboxSelected.svg",
              "lines": 22
            },
            {
              "file": "src/containers/quora/images/checkboxUnselect.svg",
              "lines": 22
            },
            {
              "file": "src/containers/quora/images/leftArrow.svg",
              "lines": 11
            },
            {
              "file": "src/containers/quora/images/rightArrow.svg",
              "lines": 11
            },
            {
              "file": "src/containers/quora/config/index.js",
              "lines": 10
            },
            {
              "file": "src/containers/quora/images/del.svg",
              "lines": 1
            }
          ]
        }
      },
      {
        "name": "showpadreport",
        "label": "报表分析",
        "dir": "src/containers/showpadreport",
        "type": "功能目录",
        "file": "src/containers/showpadreport/index.js",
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
            "antd",
            "querystring"
          ],
          "elements": [],
          "props": [],
          "state": [
            "urlNew"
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
              "file": "src/containers/showpadreport/index.js",
              "lines": 53
            }
          ]
        }
      },
      {
        "name": "spare",
        "label": "spare",
        "dir": "src/containers/spare",
        "type": "功能目录",
        "file": "src/containers/spare/spareParts.js",
        "lines": 438,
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
            "react-redux",
            "react-router",
            "antd",
            "moment",
            "@constants"
          ],
          "elements": [
            "Spin"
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
              "file": "src/containers/spare/spareParts.js",
              "lines": 438
            },
            {
              "file": "src/containers/spare/spareParts.less",
              "lines": 238
            },
            {
              "file": "src/containers/spare/img/headerbg.png",
              "lines": 167
            },
            {
              "file": "src/containers/spare/img/notGE@2x.png",
              "lines": 139
            },
            {
              "file": "src/containers/spare/img/ge-sample-qrcode.png",
              "lines": 89
            },
            {
              "file": "src/containers/spare/img/top@2x.png",
              "lines": 88
            },
            {
              "file": "src/containers/spare/img/info@2x.png",
              "lines": 28
            },
            {
              "file": "src/containers/spare/img/longpress@2x.png",
              "lines": 17
            },
            {
              "file": "src/containers/spare/img/genuine@2x.png",
              "lines": 13
            },
            {
              "file": "src/containers/spare/img/right@2x.png",
              "lines": 10
            },
            {
              "file": "src/containers/spare/img/left@2x.png",
              "lines": 4
            }
          ]
        }
      },
      {
        "name": "vip",
        "label": "vip",
        "dir": "src/containers/vip",
        "type": "功能目录",
        "file": "src/containers/vip/VipCustomer.js",
        "lines": 514,
        "fileCount": 6,
        "empty": "",
        "pattern": "dashboard",
        "patternLabel": "仪表盘",
        "confidence": 0.3,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "ChoiceName",
            "ChoiceHos",
            "default"
          ],
          "imports": [
            "react",
            "antd",
            "react-redux",
            "react-router",
            "query-string",
            "antd-mobile"
          ],
          "elements": [
            "Icon",
            "List",
            "VHeader",
            "VSearch",
            "VStatistics",
            "Search",
            "SearchBar"
          ],
          "props": [
            "showTabName",
            "goBack",
            "sidebarToggle",
            "config",
            "name",
            "title",
            "searchArea",
            "showCity"
          ],
          "state": [
            "showTabName",
            "judge",
            "modalityJudge",
            "sArea",
            "sSegment",
            "sModality",
            "search",
            "data",
            "name",
            "modlity",
            "pro",
            "urban",
            "searchArea",
            "chName",
            "choHos"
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
              "file": "src/containers/vip/VipCustomer.js",
              "lines": 514
            },
            {
              "file": "src/containers/vip/common/HistoryName.js",
              "lines": 248
            },
            {
              "file": "src/containers/vip/VipSearch.js",
              "lines": 244
            },
            {
              "file": "src/containers/vip/common/ChoiceName.js",
              "lines": 235
            },
            {
              "file": "src/containers/vip/common/ChoiceModality.js",
              "lines": 204
            },
            {
              "file": "src/containers/vip/common/ChoiceHos.js",
              "lines": 156
            },
            {
              "file": "src/containers/vip/vipCustomer.less",
              "lines": 93
            },
            {
              "file": "src/containers/vip/common/common.less",
              "lines": 90
            }
          ]
        }
      },
      {
        "name": "warranty",
        "label": "warranty",
        "dir": "src/containers/warranty",
        "type": "功能目录",
        "file": "src/containers/warranty/common.js",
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
            "antd",
            "lodash"
          ],
          "elements": [],
          "props": [
            "params",
            "location"
          ],
          "state": [
            "Info",
            "showImg",
            "domImg",
            "isMultiple"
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
              "file": "src/containers/warranty/images/footer.png",
              "lines": 465
            },
            {
              "file": "src/containers/warranty/images/Notice special seal.png",
              "lines": 256
            },
            {
              "file": "src/containers/warranty/warranty.less",
              "lines": 167
            },
            {
              "file": "src/containers/warranty/common.js",
              "lines": 149
            },
            {
              "file": "src/containers/warranty/images/GE HC Logo.png",
              "lines": 80
            },
            {
              "file": "src/containers/warranty/outofwarranty.js",
              "lines": 60
            },
            {
              "file": "src/containers/warranty/warranty.js",
              "lines": 38
            },
            {
              "file": "src/containers/warranty/images/ge logo.png",
              "lines": 33
            },
            {
              "file": "src/containers/warranty/images/GE Logo_32_ico.svg",
              "lines": 9
            }
          ]
        }
      },
      {
        "name": "Watermark",
        "label": "Watermark",
        "dir": "src/components/watermark/Watermark.js",
        "type": "自研组件",
        "file": "src/components/watermark/Watermark.js",
        "lines": 203,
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
            "classnames",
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
      "exports": [
        "PmOrderForm",
        "ListHeader",
        "FilterHeader",
        "HorizontalList",
        "statusTextObj",
        "bgColorList",
        "ChoiceName",
        "ChoiceHos"
      ],
      "imports": [
        "querystring"
      ],
      "elements": [
        "FormWrapper",
        "FormCell",
        "Dialog",
        "Panel",
        "PanelBody",
        "MediaBox",
        "MediaBoxTitle",
        "MediaBoxDescription",
        "MediaBoxInfo",
        "MediaBoxInfoMeta",
        "Item",
        "CellsTitle",
        "CellBody",
        "PanelHeader",
        "Cell",
        "CellFooter",
        "CellHeader",
        "Checkbox",
        "Tabs",
        "SegmentedControl",
        "Collapse",
        "RegList",
        "Search",
        "Popconfirm",
        "Spin",
        "Alert",
        "Modal",
        "HorizontalList",
        "Calendar",
        "InputItem",
        "TabPane",
        "AskingQuestion",
        "QuestionsHistory",
        "QuestionExamples",
        "List",
        "Toast",
        "VHeader",
        "VSearch",
        "VStatistics",
        "SearchBar"
      ],
      "props": [
        "codes",
        "initDataPage",
        "initData",
        "cardType",
        "userPosition",
        "space",
        "fullDrag",
        "style",
        "id",
        "defaultLeft",
        "defaultTop",
        "index",
        "router",
        "name",
        "pmId",
        "assetId",
        "level",
        "onChange",
        "value",
        "defaultValue",
        "disable",
        "resistence",
        "myself",
        "questionInfo",
        "avatar",
        "showTabName",
        "goBack",
        "sidebarToggle",
        "config",
        "searchArea",
        "showCity"
      ],
      "state": [
        "systemInfo",
        "inputValue",
        "loadingsearch",
        "error",
        "errorText",
        "approvalStatus",
        "isAutomatiApproval",
        "invData",
        "active",
        "disabledTabs",
        "pmRule",
        "title",
        "groups",
        "info",
        "resultCode",
        "loginModalVisible",
        "config",
        "paneIndex",
        "value",
        "paramsStr",
        "pulledDistance",
        "touching",
        "ogY",
        "touchId",
        "animating",
        "initScrollTop",
        "activeKey",
        "mobileCheckVisible",
        "flag",
        "fileArr",
        "base64",
        "questionDescription",
        "deviceTypeList",
        "deviceType",
        "model",
        "deviceNumber",
        "questionTypeList",
        "questionType",
        "files",
        "attachmentList",
        "bigImage",
        "wx",
        "fromTab",
        "questionInfoObj",
        "dataSource",
        "isLoading",
        "height",
        "listType",
        "urlNew",
        "showTabName",
        "judge",
        "modalityJudge",
        "sArea",
        "sSegment",
        "sModality",
        "search",
        "name",
        "modlity",
        "pro",
        "urban",
        "searchArea",
        "chName",
        "choHos",
        "Info",
        "showImg",
        "domImg",
        "isMultiple"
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
        "file": "src/containers/backup/backupSubscribe/add_modal/index.less",
        "lines": 192
      },
      {
        "file": "src/containers/backup/backupApply/add_modal/index.less",
        "lines": 183
      },
      {
        "file": "src/containers/backup/backupOutStock/detail_modal/index.js",
        "lines": 180
      },
      {
        "file": "src/containers/backup/backupInStock/detail_modal/index.js",
        "lines": 179
      },
      {
        "file": "src/containers/backup/backupApply/add_modal/index.js",
        "lines": 169
      },
      {
        "file": "src/containers/backup/backupSubscribe/add_modal/index.js",
        "lines": 169
      },
      {
        "file": "src/containers/backup/backupSubscribe/add_modal/add_temp/index.js",
        "lines": 143
      },
      {
        "file": "src/containers/backup/backupInStock/detail_modal/index.less",
        "lines": 132
      },
      {
        "file": "src/containers/backup/backupApply/add_modal/add_temp/index.js",
        "lines": 131
      },
      {
        "file": "src/containers/backup/backupOutStock/detail_modal/index.less",
        "lines": 128
      },
      {
        "file": "src/containers/backup/backupSubscribe/detail_modal/index.less",
        "lines": 100
      },
      {
        "file": "src/containers/backup/backupApply/detail_modal/index.less",
        "lines": 99
      },
      {
        "file": "src/containers/backup/backupSubscribe/add_modal/add_temp/index.less",
        "lines": 81
      },
      {
        "file": "src/containers/backup/backupApply/detail_modal/index.js",
        "lines": 69
      },
      {
        "file": "src/containers/backup/backupApply/item/index.js",
        "lines": 67
      },
      {
        "file": "src/containers/backup/backupInStock/item/index.js",
        "lines": 67
      },
      {
        "file": "src/containers/backup/backupOutStock/item/index.js",
        "lines": 67
      },
      {
        "file": "src/containers/backup/backupSubscribe/detail_modal/index.js",
        "lines": 67
      },
      {
        "file": "src/containers/backup/backupSubscribe/item/index.js",
        "lines": 67
      },
      {
        "file": "src/containers/backup/backupApply/add_modal/add_temp/index.less",
        "lines": 62
      },
      {
        "file": "src/containers/backup/backUp/index.js",
        "lines": 60
      },
      {
        "file": "src/containers/backup/index.js",
        "lines": 42
      },
      {
        "file": "src/containers/backup/backupList/item/index.less",
        "lines": 39
      },
      {
        "file": "src/containers/backup/backupApply/add_modal/add_list/index.less",
        "lines": 37
      },
      {
        "file": "src/containers/backup/backupSubscribe/add_modal/add_list/index.js",
        "lines": 37
      },
      {
        "file": "src/containers/backup/backupSubscribe/add_modal/add_list/index.less",
        "lines": 36
      },
      {
        "file": "src/containers/backup/backupApply/item/index.less",
        "lines": 35
      },
      {
        "file": "src/containers/backup/backupInStock/item/index.less",
        "lines": 35
      },
      {
        "file": "src/containers/backup/backupOutStock/item/index.less",
        "lines": 35
      },
      {
        "file": "src/containers/backup/backupSubscribe/item/index.less",
        "lines": 35
      },
      {
        "file": "src/containers/backup/backupApply/add_modal/add_list/index.js",
        "lines": 33
      },
      {
        "file": "src/containers/backup/backupList/item/index.js",
        "lines": 32
      },
      {
        "file": "src/containers/backup/backupApply/add_button/index.js",
        "lines": 31
      },
      {
        "file": "src/containers/backup/backupSubscribe/add_button/index.js",
        "lines": 31
      },
      {
        "file": "src/containers/backup/backUp/index.less",
        "lines": 26
      },
      {
        "file": "src/containers/backup/backupApply/index.js",
        "lines": 25
      },
      {
        "file": "src/containers/backup/backupSubscribe/index.js",
        "lines": 25
      },
      {
        "file": "src/containers/backup/backupInStock/index.js",
        "lines": 22
      },
      {
        "file": "src/containers/backup/backupOutStock/index.js",
        "lines": 22
      },
      {
        "file": "src/containers/backup/backupList/index.js",
        "lines": 18
      },
      {
        "file": "src/containers/CSRsurvey/survey_banner.png",
        "lines": 3486
      },
      {
        "file": "src/containers/CSRsurvey/index.js",
        "lines": 192
      },
      {
        "file": "src/containers/CSRsurvey/index.less",
        "lines": 184
      },
      {
        "file": "src/containers/CSRsurvey/config.js",
        "lines": 159
      },
      {
        "file": "src/containers/CSRsurvey/list.js",
        "lines": 138
      },
      {
        "file": "src/containers/deptTransaction/DeptTransaction.scss",
        "lines": 151
      },
      {
        "file": "src/containers/deptTransaction/DeptTransactionLogEdit.js",
        "lines": 138
      },
      {
        "file": "src/containers/deptTransaction/DeptTransactionLogCreate.js",
        "lines": 130
      },
      {
        "file": "src/containers/deptTransaction/DeptTransactionLogList.js",
        "lines": 98
      },
      {
        "file": "src/containers/deptTransaction/DeptTransactionSummary.js",
        "lines": 82
      },
      {
        "file": "src/containers/deptTransaction/Forms.js",
        "lines": 46
      },
      {
        "file": "src/containers/deptTransaction/index.jsx",
        "lines": 28
      },
      {
        "file": "src/containers/deptTransaction/index.scss",
        "lines": 3
      },
      {
        "file": "src/containers/device/DeviceMonitor.js",
        "lines": 2237
      },
      {
        "file": "src/containers/device/DeviceOcrCreate.js",
        "lines": 1185
      },
      {
        "file": "src/containers/device/options/base.js",
        "lines": 1018
      },
      {
        "file": "src/containers/device/DeviceRecords.js",
        "lines": 635
      },
      {
        "file": "src/containers/device/DeviceUS.js",
        "lines": 580
      },
      {
        "file": "src/containers/device/DeviceEvents.js",
        "lines": 528
      },
      {
        "file": "src/containers/device/IbEvent.js",
        "lines": 500
      }
    ],
    "confidence": 0,
    "aliases": [
      {
        "key": "hc-apm-mobile::QWEN.md",
        "name": "QWEN.md",
        "label": "QWEN.md",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "hc-apm-mobile::src/containers/backup",
        "name": "src/containers/backup",
        "label": "backup",
        "path": "/backup",
        "dir": "src/containers/backup",
        "modules": 1
      },
      {
        "key": "hc-apm-mobile::src/containers/CSRsurvey",
        "name": "src/containers/CSRsurvey",
        "label": "CSRsurvey",
        "path": "/csrsurvey",
        "dir": "src/containers/CSRsurvey",
        "modules": 1
      },
      {
        "key": "hc-apm-mobile::src/containers/deptTransaction",
        "name": "src/containers/deptTransaction",
        "label": "deptTransaction",
        "path": "/depttransaction",
        "dir": "src/containers/deptTransaction",
        "modules": 1
      },
      {
        "key": "hc-apm-mobile::src/containers/device",
        "name": "src/containers/device",
        "label": "DeviceUS",
        "path": "/wx/demo/us",
        "dir": "src/containers/device",
        "modules": 1
      },
      {
        "key": "hc-apm-mobile::src/containers/downloadFile",
        "name": "src/containers/downloadFile",
        "label": "downloadFile",
        "path": "/downloadfile",
        "dir": "src/containers/downloadFile",
        "modules": 1
      },
      {
        "key": "hc-apm-mobile::src/containers/FaqCenter",
        "name": "src/containers/FaqCenter",
        "label": "FaqCenter",
        "path": "/faqcenter",
        "dir": "src/containers/FaqCenter",
        "modules": 1
      },
      {
        "key": "hc-apm-mobile::src/containers/FE",
        "name": "src/containers/FE",
        "label": "FE",
        "path": "/fe",
        "dir": "src/containers/FE",
        "modules": 1
      },
      {
        "key": "hc-apm-mobile::floatingBox",
        "name": "floatingBox",
        "label": "floatingBox",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "hc-apm-mobile::src/containers/form",
        "name": "src/containers/form",
        "label": "form",
        "path": "/form",
        "dir": "src/containers/form",
        "modules": 1
      },
      {
        "key": "hc-apm-mobile::src/containers/getcCode",
        "name": "src/containers/getcCode",
        "label": "getcCode",
        "path": "/getccode",
        "dir": "src/containers/getcCode",
        "modules": 1
      },
      {
        "key": "hc-apm-mobile::src/containers/ib",
        "name": "src/containers/ib",
        "label": "ib",
        "path": "/ib",
        "dir": "src/containers/ib",
        "modules": 1
      },
      {
        "key": "hc-apm-mobile::src/containers/iconnect",
        "name": "src/containers/iconnect",
        "label": "iconnect",
        "path": "/iconnect",
        "dir": "src/containers/iconnect",
        "modules": 1
      },
      {
        "key": "hc-apm-mobile::src/containers/mrr",
        "name": "src/containers/mrr",
        "label": "mrr",
        "path": "/wx/mrr",
        "dir": "src/containers/mrr",
        "modules": 1
      },
      {
        "key": "hc-apm-mobile::polyfill-globalthis.js",
        "name": "polyfill-globalthis.js",
        "label": "polyfill-globalthis.js",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "hc-apm-mobile::pulltorefresh",
        "name": "pulltorefresh",
        "label": "pulltorefresh",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "hc-apm-mobile::src/containers/quora",
        "name": "src/containers/quora",
        "label": "quora",
        "path": "/quora",
        "dir": "src/containers/quora",
        "modules": 1
      },
      {
        "key": "hc-apm-mobile::src/containers/showpadreport",
        "name": "src/containers/showpadreport",
        "label": "showpadreport",
        "path": "/showpadreport",
        "dir": "src/containers/showpadreport",
        "modules": 1
      },
      {
        "key": "hc-apm-mobile::src/containers/spare",
        "name": "src/containers/spare",
        "label": "spare",
        "path": "/spare",
        "dir": "src/containers/spare",
        "modules": 1
      },
      {
        "key": "hc-apm-mobile::src/containers/vip",
        "name": "src/containers/vip",
        "label": "vip",
        "path": "/vip",
        "dir": "src/containers/vip",
        "modules": 1
      },
      {
        "key": "hc-apm-mobile::src/containers/warranty",
        "name": "src/containers/warranty",
        "label": "warranty",
        "path": "/warranty",
        "dir": "src/containers/warranty",
        "modules": 1
      },
      {
        "key": "hc-apm-mobile::watermark",
        "name": "watermark",
        "label": "watermark",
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
export const HCAPMMOBILE_BY_PATTERN = HCAPMMOBILE_DOMAINS.reduce((acc, d) => {
  const key = d.patternLabel || '通用页面'
  if (!acc[key]) acc[key] = []
  acc[key].push(d)
  return acc
}, {})

/** 查单个业务域（按 key） */
export function HCAPMMOBILE_findDomain(key) {
  return HCAPMMOBILE_DOMAINS.find((d) => d.key === key) || null
}

export default {
  project: HCAPMMOBILE_PROJECT,
  domains: HCAPMMOBILE_DOMAINS,
  byPattern: HCAPMMOBILE_BY_PATTERN,
}
