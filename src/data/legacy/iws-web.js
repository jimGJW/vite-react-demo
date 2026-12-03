/**
 * data/legacy/iws-web.js · iws-web 存量功能内容层
 * ===============================================================
 * 脱敏重实现自存量项目 iws-web（React / Ant Design / WebSocket）。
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
export const IWSWEB_PROJECT = {
  name: "iws-web",
  slug: "iws-web",
  stack: ["React","Ant Design","WebSocket"],
  source: "front-end",
  sourceLabel: "前端项目库",
  description: "IWS-web",
  domainCount: 9,
  moduleCount: 214,
}

/** 业务域清单：每个域是一张能筛选、能增删改的表 */
export const IWSWEB_DOMAINS = [
  {
    "key": "iws-web::src/pages/MyFavorReports",
    "label": "MyFavorReports",
    "name": "src/pages/MyFavorReports",
    "page": {
      "path": "/myFavorReports",
      "rawPath": "/myFavorReports",
      "name": "MyFavorReports",
      "kind": "account",
      "dir": "src/pages/MyFavorReports",
      "from": "route",
      "content": {
        "labels": [],
        "stateKeys": [],
        "actions": [],
        "enums": [],
        "actionFns": [],
        "components": [
          {
            "name": "Core",
            "from": "./Core"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "MyFavorReports",
        "label": "报表分析",
        "dir": "src/pages/MyFavorReports",
        "type": "功能目录",
        "file": "src/pages/MyFavorReports/FolderList/index.tsx",
        "lines": 106,
        "fileCount": 7,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.55,
        "columnCount": 6,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "default"
          ],
          "imports": [
            "react",
            "antd",
            "dva",
            "moment",
            "umi-plugin-react"
          ],
          "elements": [
            "IProps",
            "SearchBar",
            "Toolbar",
            "ReportList",
            "IFormState",
            "Empty",
            "Checkbox",
            "Icon",
            "Tooltip"
          ],
          "props": [
            "currentFolder",
            "folders",
            "loading1",
            "loading2",
            "currentFavorFolder",
            "loading3",
            "foldersLength",
            "currentFolderIndex",
            "modalVisible"
          ],
          "state": [
            "op"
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
              "file": "src/pages/MyFavorReports/CurrentFolder/SearchBar/SearchBar.tsx",
              "lines": 380
            },
            {
              "file": "src/pages/MyFavorReports/style.less",
              "lines": 294
            },
            {
              "file": "src/pages/MyFavorReports/CurrentFolder/ReportList.tsx",
              "lines": 139
            },
            {
              "file": "src/pages/MyFavorReports/FolderList/Toolbar.tsx",
              "lines": 138
            },
            {
              "file": "src/pages/MyFavorReports/FolderList/index.tsx",
              "lines": 106
            },
            {
              "file": "src/pages/MyFavorReports/CurrentFolder/Toolbar.tsx",
              "lines": 101
            },
            {
              "file": "src/pages/MyFavorReports/style.theme.less",
              "lines": 60
            },
            {
              "file": "src/pages/MyFavorReports/Core.tsx",
              "lines": 52
            },
            {
              "file": "src/pages/MyFavorReports/CurrentFolder/index.tsx",
              "lines": 34
            },
            {
              "file": "src/pages/MyFavorReports/index.ts",
              "lines": 9
            },
            {
              "file": "src/pages/MyFavorReports/CurrentFolder/SearchBar/style.less",
              "lines": 8
            },
            {
              "file": "src/pages/MyFavorReports/CurrentFolder/SearchBar/index.ts",
              "lines": 4
            }
          ]
        }
      }
    ],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "flexFiledName",
        "label": "flex Filed 名称"
      },
      {
        "key": "flexFiledValue",
        "label": "flex Filed Value字段"
      },
      {
        "key": "dateFiledName",
        "label": "日期 Filed 名称"
      },
      {
        "key": "modalityType",
        "label": "modality 类型"
      },
      {
        "key": "examStatus",
        "label": "exam 状态"
      },
      {
        "key": "dateFiledValue",
        "label": "日期 Filed Value"
      }
    ],
    "fields": [
      {
        "key": "flexFiledName",
        "label": "flex Filed 名称",
        "type": "input"
      },
      {
        "key": "flexFiledValue",
        "label": "flex Filed Value字段",
        "type": "input"
      },
      {
        "key": "dateFiledName",
        "label": "日期 Filed 名称",
        "type": "input"
      },
      {
        "key": "modalityType",
        "label": "modality 类型",
        "type": "input"
      },
      {
        "key": "examStatus",
        "label": "exam 状态",
        "type": "input"
      },
      {
        "key": "dateFiledValue",
        "label": "日期 Filed Value",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "flexFiledName",
        "label": "flex Filed 名称",
        "type": "input"
      },
      {
        "key": "flexFiledValue",
        "label": "flex Filed Value字段",
        "type": "input"
      },
      {
        "key": "dateFiledName",
        "label": "日期 Filed 名称",
        "type": "input"
      },
      {
        "key": "modalityType",
        "label": "modality 类型",
        "type": "input"
      }
    ],
    "actions": [
      {
        "label": "\n \n字段"
      }
    ],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "iws-web::src/pages/MyFavorReports#0",
        "flexFiledName": "示例用户 B",
        "flexFiledValue": "251",
        "dateFiledName": "3月18日",
        "modalityType": "modality 类型-67",
        "examStatus": "异常",
        "dateFiledValue": "5月4日"
      },
      {
        "__id": "iws-web::src/pages/MyFavorReports#1",
        "flexFiledName": "示例用户 B",
        "flexFiledValue": "716",
        "dateFiledName": "4月5日",
        "modalityType": "modality 类型-26",
        "examStatus": "已离线",
        "dateFiledValue": "4月21日"
      },
      {
        "__id": "iws-web::src/pages/MyFavorReports#2",
        "flexFiledName": "示例用户 C",
        "flexFiledValue": "337",
        "dateFiledName": "1月12日",
        "modalityType": "modality 类型-67",
        "examStatus": "待处理",
        "dateFiledValue": "3月18日"
      },
      {
        "__id": "iws-web::src/pages/MyFavorReports#3",
        "flexFiledName": "示例用户 B",
        "flexFiledValue": "882",
        "dateFiledName": "10月11日",
        "modalityType": "modality 类型-28",
        "examStatus": "正常",
        "dateFiledValue": "2月3日"
      },
      {
        "__id": "iws-web::src/pages/MyFavorReports#4",
        "flexFiledName": "示例用户 A",
        "flexFiledValue": "647",
        "dateFiledName": "11月2日",
        "modalityType": "modality 类型-75",
        "examStatus": "异常",
        "dateFiledValue": "5月8日"
      },
      {
        "__id": "iws-web::src/pages/MyFavorReports#5",
        "flexFiledName": "示例用户 C",
        "flexFiledValue": "832",
        "dateFiledName": "12月21日",
        "modalityType": "modality 类型-76",
        "examStatus": "已离线",
        "dateFiledValue": "4月13日"
      },
      {
        "__id": "iws-web::src/pages/MyFavorReports#6",
        "flexFiledName": "示例用户 A",
        "flexFiledValue": "29",
        "dateFiledName": "1月12日",
        "modalityType": "modality 类型-37",
        "examStatus": "待处理",
        "dateFiledValue": "3月14日"
      },
      {
        "__id": "iws-web::src/pages/MyFavorReports#7",
        "flexFiledName": "示例用户 B",
        "flexFiledValue": "538",
        "dateFiledName": "6月27日",
        "modalityType": "modality 类型-94",
        "examStatus": "正常",
        "dateFiledValue": "2月27日"
      }
    ],
    "profile": {
      "exports": [
        "default"
      ],
      "imports": [
        "react",
        "antd",
        "dva",
        "moment",
        "umi-plugin-react"
      ],
      "elements": [
        "IProps",
        "SearchBar",
        "Toolbar",
        "ReportList",
        "IFormState",
        "Empty",
        "Checkbox",
        "Icon",
        "Tooltip"
      ],
      "props": [
        "currentFolder",
        "folders",
        "loading1",
        "loading2",
        "currentFavorFolder",
        "loading3",
        "foldersLength",
        "currentFolderIndex",
        "modalVisible"
      ],
      "state": [
        "op"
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
        "file": "src/pages/MyFavorReports/CurrentFolder/SearchBar/SearchBar.tsx",
        "lines": 380
      },
      {
        "file": "src/pages/MyFavorReports/style.less",
        "lines": 294
      },
      {
        "file": "src/pages/MyFavorReports/CurrentFolder/ReportList.tsx",
        "lines": 139
      },
      {
        "file": "src/pages/MyFavorReports/FolderList/Toolbar.tsx",
        "lines": 138
      },
      {
        "file": "src/pages/MyFavorReports/FolderList/index.tsx",
        "lines": 106
      },
      {
        "file": "src/pages/MyFavorReports/CurrentFolder/Toolbar.tsx",
        "lines": 101
      },
      {
        "file": "src/pages/MyFavorReports/style.theme.less",
        "lines": 60
      },
      {
        "file": "src/pages/MyFavorReports/Core.tsx",
        "lines": 52
      },
      {
        "file": "src/pages/MyFavorReports/CurrentFolder/index.tsx",
        "lines": 34
      },
      {
        "file": "src/pages/MyFavorReports/index.ts",
        "lines": 9
      },
      {
        "file": "src/pages/MyFavorReports/CurrentFolder/SearchBar/style.less",
        "lines": 8
      },
      {
        "file": "src/pages/MyFavorReports/CurrentFolder/SearchBar/index.ts",
        "lines": 4
      }
    ],
    "confidence": 0.55
  },
  {
    "key": "iws-web::src/pages/Schedule",
    "label": "Schedule",
    "name": "src/pages/Schedule",
    "page": {
      "path": "/schedule",
      "rawPath": "/schedule",
      "name": "Schedule",
      "kind": "other",
      "dir": "src/pages/Schedule",
      "from": "route",
      "content": {
        "labels": [],
        "stateKeys": [
          "menuData",
          "key",
          "name",
          "value",
          "id",
          "selectedKey"
        ],
        "actions": [],
        "enums": [],
        "actionFns": [],
        "components": [
          {
            "name": "ScheduleHeader",
            "from": "./scheduleHeader"
          },
          {
            "name": "TechnicianSchedule",
            "from": "./WorkList/TechnicianSchedule"
          },
          {
            "name": "ReportSchedule",
            "from": "./WorkList/ReportSchedule"
          },
          {
            "name": "NurseSchedule",
            "from": "./WorkList/NurseSchedule"
          },
          {
            "name": "styles",
            "from": "./index.less"
          },
          {
            "name": "menuItemStyles",
            "from": "./menuItems.less"
          },
          {
            "name": "CollapseToggle",
            "from": "./CollapseToggle"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "Schedule",
        "label": "Schedule",
        "dir": "src/pages/Schedule",
        "type": "功能目录",
        "file": "src/pages/Schedule/WorkList/ReportSchedule/index.js",
        "lines": 1118,
        "fileCount": 7,
        "empty": "",
        "pattern": "chart",
        "patternLabel": "图表看板",
        "confidence": 0.55,
        "columnCount": 6,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "TaskCollectionSetting",
            "NoDistributeFilterProject",
            "NoDistributeTaskSetting",
            "ManualSchedule",
            "DistributeCollectionSetting",
            "PostMgt",
            "default"
          ],
          "imports": [
            "react",
            "antd",
            "dva",
            "lodash",
            "moment",
            "umi"
          ],
          "elements": [
            "Fragment"
          ],
          "props": [
            "PersonnelMgtSchedule",
            "DictionaryMgtSchedule",
            "PostMgtSchedule",
            "Schedule",
            "loading",
            "workStationSetting",
            "workStation",
            "AdjustScheduleModel",
            "AssignmentMgtSchedule",
            "advancedSearch",
            "onRef",
            "dispatch",
            "taskSetConditionList",
            "manualScheduleTableData",
            "scheduleData",
            "tableSelectedRow",
            "deleteloading",
            "taskCollectionTableData"
          ],
          "state": [
            "selectedRole",
            "queryCondition",
            "selectedWorkstation"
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
              "file": "src/pages/Schedule/WorkList/ReportSchedule/index.js",
              "lines": 1118
            },
            {
              "file": "src/pages/Schedule/adjustSchedule/changeShift.js",
              "lines": 807
            },
            {
              "file": "src/pages/Schedule/adjustSchedule/substituteShift.js",
              "lines": 746
            },
            {
              "file": "src/pages/Schedule/Settings/AssignmentMgt/TaskCollectionSetting/index.js",
              "lines": 485
            },
            {
              "file": "src/pages/Schedule/Settings/AssignmentMgt/TaskCollectionSetting/taskCollectionSettingForm.js",
              "lines": 454
            },
            {
              "file": "src/pages/Schedule/adjustSchedule/removeShift.js",
              "lines": 394
            },
            {
              "file": "src/pages/Schedule/WorkList/ManualSchedule/manualScheduleTable.js",
              "lines": 347
            },
            {
              "file": "src/pages/Schedule/WorkList/scheduleOperationBar.js",
              "lines": 339
            },
            {
              "file": "src/pages/Schedule/Settings/PostMgt/postForm.js",
              "lines": 325
            },
            {
              "file": "src/pages/Schedule/Settings/AssignmentMgt/NoDistributeFilterProject/index.js",
              "lines": 318
            },
            {
              "file": "src/pages/Schedule/Settings/AssignmentMgt/NoDistributeTaskSetting/index.js",
              "lines": 296
            },
            {
              "file": "src/pages/Schedule/WorkList/ManualSchedule/index.js",
              "lines": 287
            },
            {
              "file": "src/pages/Schedule/Settings/AssignmentMgt/DistributeCollectionSetting/index.js",
              "lines": 244
            },
            {
              "file": "src/pages/Schedule/Settings/AssignmentMgt/TaskCollectionSetting/taskCollectionSetting.js",
              "lines": 244
            },
            {
              "file": "src/pages/Schedule/WorkList/ManualSchedule/manualScheduleForm.js",
              "lines": 240
            },
            {
              "file": "src/pages/Schedule/Settings/PostMgt/index.js",
              "lines": 233
            },
            {
              "file": "src/pages/Schedule/Settings/DictionaryMgt/PostAttributesMgt/index.js",
              "lines": 217
            },
            {
              "file": "src/pages/Schedule/Settings/PersonnelMgt/personnelRole.js",
              "lines": 213
            },
            {
              "file": "src/pages/Schedule/WorkList/schedule.less",
              "lines": 213
            },
            {
              "file": "src/pages/Schedule/Settings/DictionaryMgt/RisPersonnelMgt/index.js",
              "lines": 211
            },
            {
              "file": "src/pages/Schedule/scheduleHeader.js",
              "lines": 210
            },
            {
              "file": "src/pages/Schedule/Settings/AssignmentMgt/CollectionfieldSetting/index.js",
              "lines": 207
            },
            {
              "file": "src/pages/Schedule/index.js",
              "lines": 204
            },
            {
              "file": "src/pages/Schedule/Settings/PostMgt/postTable.js",
              "lines": 198
            },
            {
              "file": "src/pages/Schedule/Settings/PersonnelMgt/index.js",
              "lines": 196
            },
            {
              "file": "src/pages/Schedule/Settings/HolidayMgt/index.js",
              "lines": 187
            },
            {
              "file": "src/pages/Schedule/Settings/AssignmentMgt/CoefficientLimitSetting/index.js",
              "lines": 186
            },
            {
              "file": "src/pages/Schedule/WorkList/scheduleTable.js",
              "lines": 185
            },
            {
              "file": "src/pages/Schedule/Settings/AssignmentMgt/NoDistributeFilterProject/operatorConditionSetting.js",
              "lines": 180
            },
            {
              "file": "src/pages/Schedule/Settings/AssignmentMgt/NoDistributeTaskSetting/operatorConditionSetting.js",
              "lines": 180
            },
            {
              "file": "src/pages/Schedule/WorkList/ReportSchedule/ruleModal.js",
              "lines": 173
            },
            {
              "file": "src/pages/Schedule/Settings/DictionaryMgt/PersonnelRoleMgt/index.js",
              "lines": 170
            },
            {
              "file": "src/pages/Schedule/Settings/AssignmentMgt/NoDistributeFilterProject/operatorConditionForm.js",
              "lines": 167
            },
            {
              "file": "src/pages/Schedule/Settings/AssignmentMgt/NoDistributeTaskSetting/operatorConditionForm.js",
              "lines": 167
            },
            {
              "file": "src/pages/Schedule/Settings/AssignmentMgt/index.less",
              "lines": 164
            },
            {
              "file": "src/pages/Schedule/Settings/DictionaryMgt/PostPeriodMgt/index.js",
              "lines": 163
            },
            {
              "file": "src/pages/Schedule/Settings/AssignmentMgt/CollectionfieldSetting/collectionfieldSettingForm.js",
              "lines": 155
            },
            {
              "file": "src/pages/Schedule/WorkList/ReportSchedule/ruleTable.js",
              "lines": 149
            },
            {
              "file": "src/pages/Schedule/Settings/AssignmentMgt/index.js",
              "lines": 147
            },
            {
              "file": "src/pages/Schedule/Settings/DictionaryMgt/index.js",
              "lines": 147
            }
          ]
        }
      }
    ],
    "pattern": "chart",
    "patternLabel": "图表看板",
    "columns": [
      {
        "key": "repSetName",
        "label": "任务集合名称"
      },
      {
        "key": "PreExamFrom",
        "label": "患者来源"
      },
      {
        "key": "ModalityID",
        "label": "检查设备"
      },
      {
        "key": "DiagGroupID",
        "label": "诊断分组"
      },
      {
        "key": "ExamStatus",
        "label": "检查状态"
      },
      {
        "key": "send_back_status",
        "label": "退还状态"
      }
    ],
    "fields": [
      {
        "key": "repSetName",
        "label": "任务集合名称",
        "type": "input"
      },
      {
        "key": "PreExamFrom",
        "label": "患者来源",
        "type": "input"
      },
      {
        "key": "ModalityID",
        "label": "检查设备",
        "type": "input"
      },
      {
        "key": "DiagGroupID",
        "label": "诊断分组",
        "type": "input"
      },
      {
        "key": "ExamStatus",
        "label": "检查状态",
        "type": "input"
      },
      {
        "key": "send_back_status",
        "label": "退还状态",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "repSetName",
        "label": "任务集合名称",
        "type": "input"
      },
      {
        "key": "PreExamFrom",
        "label": "患者来源",
        "type": "input"
      },
      {
        "key": "ModalityID",
        "label": "检查设备",
        "type": "input"
      },
      {
        "key": "DiagGroupID",
        "label": "诊断分组",
        "type": "input"
      }
    ],
    "actions": [
      {
        "label": "新建"
      },
      {
        "label": "删除"
      }
    ],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "iws-web::src/pages/Schedule#0",
        "repSetName": "示例用户 B",
        "PreExamFrom": "患者来源-92",
        "ModalityID": "检查设备-10",
        "DiagGroupID": "诊断分组-57",
        "ExamStatus": "异常",
        "send_back_status": "待处理"
      },
      {
        "__id": "iws-web::src/pages/Schedule#1",
        "repSetName": "示例用户 C",
        "PreExamFrom": "患者来源-35",
        "ModalityID": "检查设备-75",
        "DiagGroupID": "诊断分组-28",
        "ExamStatus": "已离线",
        "send_back_status": "正常"
      },
      {
        "__id": "iws-web::src/pages/Schedule#2",
        "repSetName": "示例用户 B",
        "PreExamFrom": "患者来源-14",
        "ModalityID": "检查设备-82",
        "DiagGroupID": "诊断分组-71",
        "ExamStatus": "待处理",
        "send_back_status": "异常"
      },
      {
        "__id": "iws-web::src/pages/Schedule#3",
        "repSetName": "示例用户 B",
        "PreExamFrom": "患者来源-33",
        "ModalityID": "检查设备-49",
        "DiagGroupID": "诊断分组-10",
        "ExamStatus": "正常",
        "send_back_status": "已离线"
      },
      {
        "__id": "iws-web::src/pages/Schedule#4",
        "repSetName": "示例用户 B",
        "PreExamFrom": "患者来源-22",
        "ModalityID": "检查设备-48",
        "DiagGroupID": "诊断分组-81",
        "ExamStatus": "异常",
        "send_back_status": "待处理"
      },
      {
        "__id": "iws-web::src/pages/Schedule#5",
        "repSetName": "示例用户 A",
        "PreExamFrom": "患者来源-53",
        "ModalityID": "检查设备-61",
        "DiagGroupID": "诊断分组-78",
        "ExamStatus": "已离线",
        "send_back_status": "正常"
      },
      {
        "__id": "iws-web::src/pages/Schedule#6",
        "repSetName": "示例用户 C",
        "PreExamFrom": "患者来源-74",
        "ModalityID": "检查设备-46",
        "DiagGroupID": "诊断分组-33",
        "ExamStatus": "待处理",
        "send_back_status": "异常"
      },
      {
        "__id": "iws-web::src/pages/Schedule#7",
        "repSetName": "示例用户 B",
        "PreExamFrom": "患者来源-95",
        "ModalityID": "检查设备-55",
        "DiagGroupID": "诊断分组-66",
        "ExamStatus": "正常",
        "send_back_status": "已离线"
      }
    ],
    "profile": {
      "exports": [
        "TaskCollectionSetting",
        "NoDistributeFilterProject",
        "NoDistributeTaskSetting",
        "ManualSchedule",
        "DistributeCollectionSetting",
        "PostMgt",
        "default"
      ],
      "imports": [
        "react",
        "antd",
        "dva",
        "lodash",
        "moment",
        "umi"
      ],
      "elements": [
        "Fragment"
      ],
      "props": [
        "PersonnelMgtSchedule",
        "DictionaryMgtSchedule",
        "PostMgtSchedule",
        "Schedule",
        "loading",
        "workStationSetting",
        "workStation",
        "AdjustScheduleModel",
        "AssignmentMgtSchedule",
        "advancedSearch",
        "onRef",
        "dispatch",
        "taskSetConditionList",
        "manualScheduleTableData",
        "scheduleData",
        "tableSelectedRow",
        "deleteloading",
        "taskCollectionTableData"
      ],
      "state": [
        "selectedRole",
        "queryCondition",
        "selectedWorkstation"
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
        "file": "src/pages/Schedule/WorkList/ReportSchedule/index.js",
        "lines": 1118
      },
      {
        "file": "src/pages/Schedule/adjustSchedule/changeShift.js",
        "lines": 807
      },
      {
        "file": "src/pages/Schedule/adjustSchedule/substituteShift.js",
        "lines": 746
      },
      {
        "file": "src/pages/Schedule/Settings/AssignmentMgt/TaskCollectionSetting/index.js",
        "lines": 485
      },
      {
        "file": "src/pages/Schedule/Settings/AssignmentMgt/TaskCollectionSetting/taskCollectionSettingForm.js",
        "lines": 454
      },
      {
        "file": "src/pages/Schedule/adjustSchedule/removeShift.js",
        "lines": 394
      },
      {
        "file": "src/pages/Schedule/WorkList/ManualSchedule/manualScheduleTable.js",
        "lines": 347
      },
      {
        "file": "src/pages/Schedule/WorkList/scheduleOperationBar.js",
        "lines": 339
      },
      {
        "file": "src/pages/Schedule/Settings/PostMgt/postForm.js",
        "lines": 325
      },
      {
        "file": "src/pages/Schedule/Settings/AssignmentMgt/NoDistributeFilterProject/index.js",
        "lines": 318
      },
      {
        "file": "src/pages/Schedule/Settings/AssignmentMgt/NoDistributeTaskSetting/index.js",
        "lines": 296
      },
      {
        "file": "src/pages/Schedule/WorkList/ManualSchedule/index.js",
        "lines": 287
      },
      {
        "file": "src/pages/Schedule/Settings/AssignmentMgt/DistributeCollectionSetting/index.js",
        "lines": 244
      },
      {
        "file": "src/pages/Schedule/Settings/AssignmentMgt/TaskCollectionSetting/taskCollectionSetting.js",
        "lines": 244
      },
      {
        "file": "src/pages/Schedule/WorkList/ManualSchedule/manualScheduleForm.js",
        "lines": 240
      },
      {
        "file": "src/pages/Schedule/Settings/PostMgt/index.js",
        "lines": 233
      },
      {
        "file": "src/pages/Schedule/Settings/DictionaryMgt/PostAttributesMgt/index.js",
        "lines": 217
      },
      {
        "file": "src/pages/Schedule/Settings/PersonnelMgt/personnelRole.js",
        "lines": 213
      },
      {
        "file": "src/pages/Schedule/WorkList/schedule.less",
        "lines": 213
      },
      {
        "file": "src/pages/Schedule/Settings/DictionaryMgt/RisPersonnelMgt/index.js",
        "lines": 211
      },
      {
        "file": "src/pages/Schedule/scheduleHeader.js",
        "lines": 210
      },
      {
        "file": "src/pages/Schedule/Settings/AssignmentMgt/CollectionfieldSetting/index.js",
        "lines": 207
      },
      {
        "file": "src/pages/Schedule/index.js",
        "lines": 204
      },
      {
        "file": "src/pages/Schedule/Settings/PostMgt/postTable.js",
        "lines": 198
      },
      {
        "file": "src/pages/Schedule/Settings/PersonnelMgt/index.js",
        "lines": 196
      },
      {
        "file": "src/pages/Schedule/Settings/HolidayMgt/index.js",
        "lines": 187
      },
      {
        "file": "src/pages/Schedule/Settings/AssignmentMgt/CoefficientLimitSetting/index.js",
        "lines": 186
      },
      {
        "file": "src/pages/Schedule/WorkList/scheduleTable.js",
        "lines": 185
      },
      {
        "file": "src/pages/Schedule/Settings/AssignmentMgt/NoDistributeFilterProject/operatorConditionSetting.js",
        "lines": 180
      },
      {
        "file": "src/pages/Schedule/Settings/AssignmentMgt/NoDistributeTaskSetting/operatorConditionSetting.js",
        "lines": 180
      },
      {
        "file": "src/pages/Schedule/WorkList/ReportSchedule/ruleModal.js",
        "lines": 173
      },
      {
        "file": "src/pages/Schedule/Settings/DictionaryMgt/PersonnelRoleMgt/index.js",
        "lines": 170
      },
      {
        "file": "src/pages/Schedule/Settings/AssignmentMgt/NoDistributeFilterProject/operatorConditionForm.js",
        "lines": 167
      },
      {
        "file": "src/pages/Schedule/Settings/AssignmentMgt/NoDistributeTaskSetting/operatorConditionForm.js",
        "lines": 167
      },
      {
        "file": "src/pages/Schedule/Settings/AssignmentMgt/index.less",
        "lines": 164
      },
      {
        "file": "src/pages/Schedule/Settings/DictionaryMgt/PostPeriodMgt/index.js",
        "lines": 163
      },
      {
        "file": "src/pages/Schedule/Settings/AssignmentMgt/CollectionfieldSetting/collectionfieldSettingForm.js",
        "lines": 155
      },
      {
        "file": "src/pages/Schedule/WorkList/ReportSchedule/ruleTable.js",
        "lines": 149
      },
      {
        "file": "src/pages/Schedule/Settings/AssignmentMgt/index.js",
        "lines": 147
      },
      {
        "file": "src/pages/Schedule/Settings/DictionaryMgt/index.js",
        "lines": 147
      }
    ],
    "confidence": 0.55
  },
  {
    "key": "iws-web::ImgHolderEditable",
    "label": "ImgHolderEditable",
    "name": "ImgHolderEditable",
    "page": null,
    "modules": [
      {
        "name": "DraggableImg",
        "label": "DraggableImg",
        "dir": "src/components/ImgHolderEditable/DraggableImg.tsx",
        "type": "自研组件",
        "file": "src/components/ImgHolderEditable/DraggableImg.tsx",
        "lines": 114,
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
            "umi-plugin-react",
            "dva",
            "antd",
            "react-dnd",
            "redux"
          ],
          "elements": [],
          "props": [
            "item",
            "orderIdx",
            "infoPosition",
            "infoTextAlign",
            "height",
            "key",
            "onDragChange",
            "dispatch"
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
        "name": "HOCDndProvider",
        "label": "HOCDndProvider",
        "dir": "src/components/ImgHolderEditable/HOCDndProvider.tsx",
        "type": "自研组件",
        "file": "src/components/ImgHolderEditable/HOCDndProvider.tsx",
        "lines": 14,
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
            "react-dnd",
            "react-dnd-html5-backend"
          ],
          "elements": [
            "DndProvider"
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
          "dirFiles": []
        }
      },
      {
        "name": "Img",
        "label": "Img",
        "dir": "src/components/ImgHolderEditable/Img.tsx",
        "type": "自研组件",
        "file": "src/components/ImgHolderEditable/Img.tsx",
        "lines": 40,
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
            "umi-plugin-react"
          ],
          "elements": [
            "Popover"
          ],
          "props": [
            "src"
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
        "name": "ImgInfo",
        "label": "ImgInfo",
        "dir": "src/components/ImgHolderEditable/ImgInfo.tsx",
        "type": "自研组件",
        "file": "src/components/ImgHolderEditable/ImgInfo.tsx",
        "lines": 102,
        "fileCount": 1,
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
            "dva",
            "umi-plugin-react",
            "antd",
            "redux"
          ],
          "elements": [],
          "props": [
            "infoTextAlign",
            "uid",
            "dataSrc",
            "inputInfo",
            "dispatch"
          ],
          "state": [
            "openStatus"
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
        "key": "infoTextAlign",
        "label": "info Text Align字段"
      },
      {
        "key": "uid",
        "label": "uid字段"
      },
      {
        "key": "dataSrc",
        "label": "data Src字段"
      },
      {
        "key": "inputInfo",
        "label": "input Info字段"
      },
      {
        "key": "dispatch",
        "label": "dispatch字段"
      }
    ],
    "fields": [
      {
        "key": "infoTextAlign",
        "label": "info Text Align字段",
        "type": "input"
      },
      {
        "key": "uid",
        "label": "uid字段",
        "type": "input"
      },
      {
        "key": "dataSrc",
        "label": "data Src字段",
        "type": "input"
      },
      {
        "key": "inputInfo",
        "label": "input Info字段",
        "type": "input"
      },
      {
        "key": "dispatch",
        "label": "dispatch字段",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "infoTextAlign",
        "label": "info Text Align字段",
        "type": "input"
      },
      {
        "key": "uid",
        "label": "uid字段",
        "type": "input"
      },
      {
        "key": "dataSrc",
        "label": "data Src字段",
        "type": "input"
      },
      {
        "key": "inputInfo",
        "label": "input Info字段",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "iws-web::src/components/ImgHolderEditable/ImgInfo.tsx#0",
        "infoTextAlign": "info Text Align字段-45",
        "uid": "uid字段-93",
        "dataSrc": "data Src字段-99",
        "inputInfo": "input Info字段-69",
        "dispatch": "dispatch字段-57"
      },
      {
        "__id": "iws-web::src/components/ImgHolderEditable/ImgInfo.tsx#1",
        "infoTextAlign": "info Text Align字段-14",
        "uid": "uid字段-10",
        "dataSrc": "data Src字段-90",
        "inputInfo": "input Info字段-54",
        "dispatch": "dispatch字段-66"
      },
      {
        "__id": "iws-web::src/components/ImgHolderEditable/ImgInfo.tsx#2",
        "infoTextAlign": "info Text Align字段-25",
        "uid": "uid字段-91",
        "dataSrc": "data Src字段-13",
        "inputInfo": "input Info字段-75",
        "dispatch": "dispatch字段-59"
      },
      {
        "__id": "iws-web::src/components/ImgHolderEditable/ImgInfo.tsx#3",
        "infoTextAlign": "info Text Align字段-46",
        "uid": "uid字段-14",
        "dataSrc": "data Src字段-22",
        "inputInfo": "input Info字段-76",
        "dispatch": "dispatch字段-98"
      },
      {
        "__id": "iws-web::src/components/ImgHolderEditable/ImgInfo.tsx#4",
        "infoTextAlign": "info Text Align字段-41",
        "uid": "uid字段-15",
        "dataSrc": "data Src字段-81",
        "inputInfo": "input Info字段-43",
        "dispatch": "dispatch字段-55"
      },
      {
        "__id": "iws-web::src/components/ImgHolderEditable/ImgInfo.tsx#5",
        "infoTextAlign": "info Text Align字段-14",
        "uid": "uid字段-34",
        "dataSrc": "data Src字段-54",
        "inputInfo": "input Info字段-98",
        "dispatch": "dispatch字段-16"
      },
      {
        "__id": "iws-web::src/components/ImgHolderEditable/ImgInfo.tsx#6",
        "infoTextAlign": "info Text Align字段-13",
        "uid": "uid字段-29",
        "dataSrc": "data Src字段-99",
        "inputInfo": "input Info字段-29",
        "dispatch": "dispatch字段-31"
      },
      {
        "__id": "iws-web::src/components/ImgHolderEditable/ImgInfo.tsx#7",
        "infoTextAlign": "info Text Align字段-86",
        "uid": "uid字段-86",
        "dataSrc": "data Src字段-70",
        "inputInfo": "input Info字段-24",
        "dispatch": "dispatch字段-98"
      }
    ],
    "profile": {
      "exports": [
        "default"
      ],
      "imports": [
        "react",
        "umi-plugin-react",
        "dva",
        "antd",
        "react-dnd",
        "redux",
        "react-dnd-html5-backend"
      ],
      "elements": [
        "DndProvider",
        "Popover"
      ],
      "props": [
        "item",
        "orderIdx",
        "infoPosition",
        "infoTextAlign",
        "height",
        "key",
        "onDragChange",
        "dispatch",
        "children",
        "src",
        "uid",
        "dataSrc",
        "inputInfo"
      ],
      "state": [
        "openStatus"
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
    "confidence": 0.09
  },
  {
    "key": "iws-web::src/pages/StructureReportPlugin",
    "label": "StructureReportPlugin",
    "name": "src/pages/StructureReportPlugin",
    "page": {
      "path": "/structurereportplugin",
      "rawPath": "/structurereportplugin",
      "name": "StructureReportPlugin",
      "kind": "other",
      "dir": "src/pages/StructureReportPlugin",
      "from": "dir",
      "content": null
    },
    "modules": [
      {
        "name": "StructureReportPlugin",
        "label": "报表分析",
        "dir": "src/pages/StructureReportPlugin",
        "type": "功能目录",
        "file": "src/pages/StructureReportPlugin/LeftPan/index.tsx",
        "lines": 222,
        "fileCount": 7,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.65,
        "columnCount": 3,
        "fieldCount": 1,
        "profile": {
          "exports": [
            "Content",
            "enum",
            "SaveAs",
            "default"
          ],
          "imports": [
            "react",
            "antd",
            "classnames",
            "umi",
            "react-router-dom"
          ],
          "elements": [
            "Template",
            "Tooltip",
            "TplType",
            "Empty",
            "Spin",
            "ConnectedTemplate",
            "SaveAsBtn",
            "HTMLInputElement",
            "Modal",
            "Icon",
            "LeftPan",
            "Content"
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
              "file": "src/pages/StructureReportPlugin/store.ts",
              "lines": 635
            },
            {
              "file": "src/pages/StructureReportPlugin/LeftPan/index.tsx",
              "lines": 222
            },
            {
              "file": "src/pages/StructureReportPlugin/Content/SaveAsBtn.tsx",
              "lines": 128
            },
            {
              "file": "src/pages/StructureReportPlugin/LeftPan/style.less",
              "lines": 88
            },
            {
              "file": "src/pages/StructureReportPlugin/Content/index.tsx",
              "lines": 76
            },
            {
              "file": "src/pages/StructureReportPlugin/Content/style.less",
              "lines": 61
            },
            {
              "file": "src/pages/StructureReportPlugin/SrPlugin.tsx",
              "lines": 56
            },
            {
              "file": "src/pages/StructureReportPlugin/style.less",
              "lines": 42
            },
            {
              "file": "src/pages/StructureReportPlugin/Container.tsx",
              "lines": 12
            },
            {
              "file": "src/pages/StructureReportPlugin/index.ts",
              "lines": 8
            },
            {
              "file": "src/pages/StructureReportPlugin/TplType.ts",
              "lines": 5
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
        "label": "模板名称"
      },
      {
        "key": "shortcutKey",
        "label": "快捷键"
      },
      {
        "key": "shared",
        "label": "已共享"
      }
    ],
    "fields": [
      {
        "key": "f_2",
        "label": "快捷键",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "f_2",
        "label": "快捷键",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "iws-web::src/pages/StructureReportPlugin#0",
        "name": "示例用户 C",
        "shortcutKey": "快捷键-14",
        "shared": "已共享-98"
      },
      {
        "__id": "iws-web::src/pages/StructureReportPlugin#1",
        "name": "示例用户 C",
        "shortcutKey": "快捷键-45",
        "shared": "已共享-95"
      },
      {
        "__id": "iws-web::src/pages/StructureReportPlugin#2",
        "name": "示例用户 C",
        "shortcutKey": "快捷键-66",
        "shared": "已共享-78"
      },
      {
        "__id": "iws-web::src/pages/StructureReportPlugin#3",
        "name": "示例用户 C",
        "shortcutKey": "快捷键-15",
        "shared": "已共享-83"
      },
      {
        "__id": "iws-web::src/pages/StructureReportPlugin#4",
        "name": "示例用户 C",
        "shortcutKey": "快捷键-42",
        "shared": "已共享-12"
      },
      {
        "__id": "iws-web::src/pages/StructureReportPlugin#5",
        "name": "示例用户 B",
        "shortcutKey": "快捷键-83",
        "shared": "已共享-69"
      },
      {
        "__id": "iws-web::src/pages/StructureReportPlugin#6",
        "name": "示例用户 B",
        "shortcutKey": "快捷键-78",
        "shared": "已共享-18"
      },
      {
        "__id": "iws-web::src/pages/StructureReportPlugin#7",
        "name": "示例用户 A",
        "shortcutKey": "快捷键-45",
        "shared": "已共享-17"
      }
    ],
    "profile": {
      "exports": [
        "Content",
        "enum",
        "SaveAs",
        "default"
      ],
      "imports": [
        "react",
        "antd",
        "classnames",
        "umi",
        "react-router-dom"
      ],
      "elements": [
        "Template",
        "Tooltip",
        "TplType",
        "Empty",
        "Spin",
        "ConnectedTemplate",
        "SaveAsBtn",
        "HTMLInputElement",
        "Modal",
        "Icon",
        "LeftPan",
        "Content"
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
        "file": "src/pages/StructureReportPlugin/store.ts",
        "lines": 635
      },
      {
        "file": "src/pages/StructureReportPlugin/LeftPan/index.tsx",
        "lines": 222
      },
      {
        "file": "src/pages/StructureReportPlugin/Content/SaveAsBtn.tsx",
        "lines": 128
      },
      {
        "file": "src/pages/StructureReportPlugin/LeftPan/style.less",
        "lines": 88
      },
      {
        "file": "src/pages/StructureReportPlugin/Content/index.tsx",
        "lines": 76
      },
      {
        "file": "src/pages/StructureReportPlugin/Content/style.less",
        "lines": 61
      },
      {
        "file": "src/pages/StructureReportPlugin/SrPlugin.tsx",
        "lines": 56
      },
      {
        "file": "src/pages/StructureReportPlugin/style.less",
        "lines": 42
      },
      {
        "file": "src/pages/StructureReportPlugin/Container.tsx",
        "lines": 12
      },
      {
        "file": "src/pages/StructureReportPlugin/index.ts",
        "lines": 8
      },
      {
        "file": "src/pages/StructureReportPlugin/TplType.ts",
        "lines": 5
      }
    ],
    "confidence": 0.65
  },
  {
    "key": "iws-web::src/pages/Anonymous",
    "label": "anonymous",
    "name": "src/pages/Anonymous",
    "page": {
      "path": "/anonymous",
      "rawPath": "/anonymous",
      "name": "anonymous",
      "kind": "other",
      "dir": "src/pages/Anonymous",
      "from": "route",
      "content": null
    },
    "modules": [
      {
        "name": "Anonymous",
        "label": "Anonymous",
        "dir": "src/pages/Anonymous",
        "type": "功能目录",
        "file": "src/pages/Anonymous/index.tsx",
        "lines": 64,
        "fileCount": 1,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0.3,
        "columnCount": 0,
        "fieldCount": 1,
        "profile": {
          "exports": [],
          "imports": [
            "react",
            "umi",
            "dva"
          ],
          "elements": [],
          "props": [],
          "state": [
            "msg"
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
              "file": "src/pages/Anonymous/index.tsx",
              "lines": 64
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
        "label": "加载中...",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "f_1",
        "label": "加载中...",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [],
    "profile": {
      "exports": [],
      "imports": [
        "react",
        "umi",
        "dva"
      ],
      "elements": [],
      "props": [],
      "state": [
        "msg"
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
        "file": "src/pages/Anonymous/index.tsx",
        "lines": 64
      }
    ],
    "confidence": 0.3
  },
  {
    "key": "iws-web::PictureAnnotation",
    "label": "PictureAnnotation",
    "name": "PictureAnnotation",
    "page": null,
    "modules": [
      {
        "name": "DefaultInputSection",
        "label": "DefaultInputSection",
        "dir": "src/components/PictureAnnotation/DefaultInputSection.tsx",
        "type": "自研组件",
        "file": "src/components/PictureAnnotation/DefaultInputSection.tsx",
        "lines": 33,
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
            "react"
          ],
          "elements": [
            "DeleteButton"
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
        "name": "DeleteButton",
        "label": "DeleteButton",
        "dir": "src/components/PictureAnnotation/DeleteButton.tsx",
        "type": "自研组件",
        "file": "src/components/PictureAnnotation/DeleteButton.tsx",
        "lines": 15,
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
        "name": "ReactPictureAnnotation",
        "label": "ReactPictureAnnotation",
        "dir": "src/components/PictureAnnotation/ReactPictureAnnotation.tsx",
        "type": "自研组件",
        "file": "src/components/PictureAnnotation/ReactPictureAnnotation.tsx",
        "lines": 502,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "ReactPictureAnnotation",
            "default"
          ],
          "imports": [
            "react"
          ],
          "elements": [
            "IReactPictureAnnotationProps",
            "DefaultInputSection"
          ],
          "props": [
            "shapeType",
            "scrollSpeed",
            "marginWithInput",
            "onChange",
            "onSelect",
            "width",
            "height",
            "image",
            "annotationStyle",
            "inputElement",
            "value",
            "onDelete"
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
    "pattern": "unknown",
    "patternLabel": "通用页面",
    "columns": [],
    "fields": [
      {
        "key": "f_1",
        "label": "INPUT TAG HERE",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "f_1",
        "label": "INPUT TAG HERE",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [],
    "profile": {
      "exports": [
        "ReactPictureAnnotation",
        "default"
      ],
      "imports": [
        "react"
      ],
      "elements": [
        "DeleteButton",
        "IReactPictureAnnotationProps",
        "DefaultInputSection"
      ],
      "props": [
        "shapeType",
        "scrollSpeed",
        "marginWithInput",
        "onChange",
        "onSelect",
        "width",
        "height",
        "image",
        "annotationStyle",
        "inputElement",
        "value",
        "onDelete"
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
    "files": [],
    "confidence": 0.1
  },
  {
    "key": "iws-web::src/pages/Recalls",
    "label": "Recalls",
    "name": "src/pages/Recalls",
    "page": {
      "path": "/recalls",
      "rawPath": "/recalls",
      "name": "Recalls",
      "kind": "other",
      "dir": "src/pages/Recalls",
      "from": "route",
      "content": {
        "labels": [],
        "stateKeys": [],
        "actions": [],
        "enums": [],
        "actionFns": [],
        "components": [
          {
            "name": "Core",
            "from": "./Core"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "Recalls",
        "label": "Recalls",
        "dir": "src/pages/Recalls",
        "type": "功能目录",
        "file": "src/pages/Recalls/index.ts",
        "lines": 10,
        "fileCount": 4,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.3,
        "columnCount": 0,
        "fieldCount": 1,
        "profile": {
          "exports": [
            "Core",
            "default"
          ],
          "imports": [
            "dva",
            "react",
            "antd",
            "umi"
          ],
          "elements": [
            "ConectedProps",
            "IProps",
            "FormItem",
            "Option",
            "PatinetHeader",
            "Icon",
            "SearchBar",
            "ConnectedRichTable"
          ],
          "props": [
            "dispatch",
            "children",
            "form",
            "defaultDateInterval",
            "flexFields",
            "dateFields",
            "formState",
            "reportDoctors",
            "approveDoctors",
            "recallDoctors",
            "queryParams",
            "selectedRecord",
            "recallMemo"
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
              "file": "src/pages/Recalls/SearchBar.tsx",
              "lines": 224
            },
            {
              "file": "src/pages/Recalls/Core.tsx",
              "lines": 105
            },
            {
              "file": "src/pages/Recalls/style.less",
              "lines": 95
            },
            {
              "file": "src/pages/Recalls/index.ts",
              "lines": 10
            },
            {
              "file": "src/pages/Recalls/Auth.tsx",
              "lines": 7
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
        "key": "tag",
        "label": "标签",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "tag",
        "label": "标签",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [],
    "profile": {
      "exports": [
        "Core",
        "default"
      ],
      "imports": [
        "dva",
        "react",
        "antd",
        "umi"
      ],
      "elements": [
        "ConectedProps",
        "IProps",
        "FormItem",
        "Option",
        "PatinetHeader",
        "Icon",
        "SearchBar",
        "ConnectedRichTable"
      ],
      "props": [
        "dispatch",
        "children",
        "form",
        "defaultDateInterval",
        "flexFields",
        "dateFields",
        "formState",
        "reportDoctors",
        "approveDoctors",
        "recallDoctors",
        "queryParams",
        "selectedRecord",
        "recallMemo"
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
        "file": "src/pages/Recalls/SearchBar.tsx",
        "lines": 224
      },
      {
        "file": "src/pages/Recalls/Core.tsx",
        "lines": 105
      },
      {
        "file": "src/pages/Recalls/style.less",
        "lines": 95
      },
      {
        "file": "src/pages/Recalls/index.ts",
        "lines": 10
      },
      {
        "file": "src/pages/Recalls/Auth.tsx",
        "lines": 7
      }
    ],
    "confidence": 0.3
  },
  {
    "key": "iws-web::src/pages/StructureReportEditor",
    "label": "StructureReportEditor",
    "name": "src/pages/StructureReportEditor",
    "page": {
      "path": "/structurereporteditor",
      "rawPath": "/structurereporteditor",
      "name": "StructureReportEditor",
      "kind": "form",
      "dir": "src/pages/StructureReportEditor",
      "from": "dir",
      "content": {
        "labels": [],
        "stateKeys": [],
        "actions": [],
        "enums": [],
        "actionFns": [],
        "components": [
          {
            "name": "Header",
            "from": "./Header"
          },
          {
            "name": "styles",
            "from": "./style.less"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "StructureReportEditor",
        "label": "报表分析",
        "dir": "src/pages/StructureReportEditor",
        "type": "功能目录",
        "file": "src/pages/StructureReportEditor/Header/index.tsx",
        "lines": 169,
        "fileCount": 7,
        "empty": "",
        "pattern": "form-editor",
        "patternLabel": "表单编辑",
        "confidence": 0.3,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Content",
            "default"
          ],
          "imports": [
            "react",
            "umi-plugin-react",
            "antd",
            "dva",
            "umi",
            "pinyin",
            "react-router",
            "braft-editor"
          ],
          "elements": [
            "Spin",
            "FormItem",
            "Option",
            "ConnectedTemplate",
            "NaturalTpl",
            "BraftEditor",
            "Header",
            "SectionLoading",
            "StructureReportTree",
            "AlgoItems",
            "Rules",
            "OperationSection"
          ],
          "props": [
            "reportStructure",
            "loading",
            "nodeData"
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
              "file": "src/pages/StructureReportEditor/Template/Structure/components/ItemContent.js",
              "lines": 727
            },
            {
              "file": "src/pages/StructureReportEditor/StructureReportTree.js",
              "lines": 284
            },
            {
              "file": "src/pages/StructureReportEditor/Rule/index.less",
              "lines": 253
            },
            {
              "file": "src/pages/StructureReportEditor/Rule/ConditionItem.js",
              "lines": 234
            },
            {
              "file": "src/pages/StructureReportEditor/Algorithm/index.less",
              "lines": 213
            },
            {
              "file": "src/pages/StructureReportEditor/Algorithm/AlgoItems.js",
              "lines": 184
            },
            {
              "file": "src/pages/StructureReportEditor/Template/Structure/OperationSection.js",
              "lines": 180
            },
            {
              "file": "src/pages/StructureReportEditor/Header/index.tsx",
              "lines": 169
            },
            {
              "file": "src/pages/StructureReportEditor/Algorithm/ConditionItem.js",
              "lines": 139
            },
            {
              "file": "src/pages/StructureReportEditor/Template/Structure/components/NodeModal.js",
              "lines": 139
            },
            {
              "file": "src/pages/StructureReportEditor/Template/Toolbar/index.tsx",
              "lines": 121
            },
            {
              "file": "src/pages/StructureReportEditor/Rule/ConditionGroup.js",
              "lines": 119
            },
            {
              "file": "src/pages/StructureReportEditor/Template/Structure/components/index.less",
              "lines": 113
            },
            {
              "file": "src/pages/StructureReportEditor/Template/Content/index.tsx",
              "lines": 83
            },
            {
              "file": "src/pages/StructureReportEditor/Rule/RuleSearch.js",
              "lines": 81
            },
            {
              "file": "src/pages/StructureReportEditor/Rule/Rules.js",
              "lines": 74
            },
            {
              "file": "src/pages/StructureReportEditor/Template/Structure/components/SectionContent.js",
              "lines": 73
            },
            {
              "file": "src/pages/StructureReportEditor/Template/Content/style.less",
              "lines": 66
            },
            {
              "file": "src/pages/StructureReportEditor/Template/Structure/components/SetGroupParentNode.js",
              "lines": 61
            },
            {
              "file": "src/pages/StructureReportEditor/Rule/RuleItem.js",
              "lines": 55
            },
            {
              "file": "src/pages/StructureReportEditor/Template/Structure/index.less",
              "lines": 53
            },
            {
              "file": "src/pages/StructureReportEditor/Template/Structure/components/GroupContent.js",
              "lines": 51
            },
            {
              "file": "src/pages/StructureReportEditor/index.tsx",
              "lines": 50
            },
            {
              "file": "src/pages/StructureReportEditor/Algorithm/index.js",
              "lines": 49
            },
            {
              "file": "src/pages/StructureReportEditor/Header/style.less",
              "lines": 49
            },
            {
              "file": "src/pages/StructureReportEditor/Rule/index.js",
              "lines": 49
            },
            {
              "file": "src/pages/StructureReportEditor/style.less",
              "lines": 48
            },
            {
              "file": "src/pages/StructureReportEditor/Template/style.less",
              "lines": 46
            },
            {
              "file": "src/pages/StructureReportEditor/Template/Structure/index.js",
              "lines": 42
            },
            {
              "file": "src/pages/StructureReportEditor/Template/Content/useStore.ts",
              "lines": 36
            },
            {
              "file": "src/pages/StructureReportEditor/Template/Toolbar/style.less",
              "lines": 25
            },
            {
              "file": "src/pages/StructureReportEditor/Template/index.tsx",
              "lines": 25
            },
            {
              "file": "src/pages/StructureReportEditor/Template/Structure/components/GroupSection.js",
              "lines": 23
            },
            {
              "file": "src/pages/StructureReportEditor/Template/Structure/components/ItemSection.js",
              "lines": 8
            }
          ]
        }
      },
      {
        "name": "GroupContent",
        "label": "GroupContent",
        "dir": "src/pages/StructureReportEditor/Template/Structure/components/GroupContent.js",
        "type": "自研组件",
        "file": "src/pages/StructureReportEditor/Template/Structure/components/GroupContent.js",
        "lines": 51,
        "fileCount": 1,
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
            "dva",
            "umi-plugin-react",
            "antd"
          ],
          "elements": [
            "Checkbox",
            "ItemContent"
          ],
          "props": [
            "reportStructure"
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
        "name": "GroupSection",
        "label": "GroupSection",
        "dir": "src/pages/StructureReportEditor/Template/Structure/components/GroupSection.js",
        "type": "自研组件",
        "file": "src/pages/StructureReportEditor/Template/Structure/components/GroupSection.js",
        "lines": 23,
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
            "dva"
          ],
          "elements": [
            "SetGroupParentNode",
            "GroupContent"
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
        "name": "ItemContent",
        "label": "ItemContent",
        "dir": "src/pages/StructureReportEditor/Template/Structure/components/ItemContent.js",
        "type": "自研组件",
        "file": "src/pages/StructureReportEditor/Template/Structure/components/ItemContent.js",
        "lines": 727,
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
            "umi-plugin-react",
            "antd",
            "classnames"
          ],
          "elements": [],
          "props": [],
          "state": [
            "selectedOption",
            "showEditSection",
            "isAdd",
            "currentEditOptionInput",
            "currentEditOptionState",
            "currentEditOptionEditable",
            "currentEditOptionNormalNatureLang",
            "isValidSRKey"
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
        "name": "ItemSection",
        "label": "ItemSection",
        "dir": "src/pages/StructureReportEditor/Template/Structure/components/ItemSection.js",
        "type": "自研组件",
        "file": "src/pages/StructureReportEditor/Template/Structure/components/ItemSection.js",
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
            "react"
          ],
          "elements": [
            "ItemContent"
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
        "name": "NodeModal",
        "label": "示例",
        "dir": "src/pages/StructureReportEditor/Template/Structure/components/NodeModal.js",
        "type": "自研组件",
        "file": "src/pages/StructureReportEditor/Template/Structure/components/NodeModal.js",
        "lines": 139,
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
            "umi-plugin-react",
            "antd",
            "@ant-design/icons"
          ],
          "elements": [
            "NewSectionNodeIcon",
            "NewGroupNodeIcon"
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
        "name": "SectionContent",
        "label": "SectionContent",
        "dir": "src/pages/StructureReportEditor/Template/Structure/components/SectionContent.js",
        "type": "自研组件",
        "file": "src/pages/StructureReportEditor/Template/Structure/components/SectionContent.js",
        "lines": 73,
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
            "umi-plugin-react",
            "classnames",
            "antd"
          ],
          "elements": [
            "Checkbox"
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
        "name": "SetGroupParentNode",
        "label": "SetGroupParentNode",
        "dir": "src/pages/StructureReportEditor/Template/Structure/components/SetGroupParentNode.js",
        "type": "自研组件",
        "file": "src/pages/StructureReportEditor/Template/Structure/components/SetGroupParentNode.js",
        "lines": 61,
        "fileCount": 1,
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
            "umi-plugin-react",
            "dva",
            "antd"
          ],
          "elements": [
            "Option"
          ],
          "props": [
            "id",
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
      }
    ],
    "pattern": "unknown",
    "patternLabel": "通用页面",
    "columns": [],
    "fields": [
      {
        "key": "parentId",
        "label": "上级 ID",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "parentId",
        "label": "上级 ID",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [],
    "profile": {
      "exports": [
        "Content",
        "default"
      ],
      "imports": [
        "react",
        "umi-plugin-react",
        "antd",
        "dva",
        "umi",
        "pinyin",
        "react-router",
        "braft-editor",
        "classnames",
        "@ant-design/icons"
      ],
      "elements": [
        "Spin",
        "FormItem",
        "Option",
        "ConnectedTemplate",
        "NaturalTpl",
        "BraftEditor",
        "Header",
        "SectionLoading",
        "StructureReportTree",
        "AlgoItems",
        "Rules",
        "OperationSection",
        "Checkbox",
        "ItemContent",
        "SetGroupParentNode",
        "GroupContent",
        "NewSectionNodeIcon",
        "NewGroupNodeIcon"
      ],
      "props": [
        "reportStructure",
        "loading",
        "nodeData",
        "id",
        "name"
      ],
      "state": [
        "selectedOption",
        "showEditSection",
        "isAdd",
        "currentEditOptionInput",
        "currentEditOptionState",
        "currentEditOptionEditable",
        "currentEditOptionNormalNatureLang",
        "isValidSRKey"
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
        "file": "src/pages/StructureReportEditor/Template/Structure/components/ItemContent.js",
        "lines": 727
      },
      {
        "file": "src/pages/StructureReportEditor/StructureReportTree.js",
        "lines": 284
      },
      {
        "file": "src/pages/StructureReportEditor/Rule/index.less",
        "lines": 253
      },
      {
        "file": "src/pages/StructureReportEditor/Rule/ConditionItem.js",
        "lines": 234
      },
      {
        "file": "src/pages/StructureReportEditor/Algorithm/index.less",
        "lines": 213
      },
      {
        "file": "src/pages/StructureReportEditor/Algorithm/AlgoItems.js",
        "lines": 184
      },
      {
        "file": "src/pages/StructureReportEditor/Template/Structure/OperationSection.js",
        "lines": 180
      },
      {
        "file": "src/pages/StructureReportEditor/Header/index.tsx",
        "lines": 169
      },
      {
        "file": "src/pages/StructureReportEditor/Algorithm/ConditionItem.js",
        "lines": 139
      },
      {
        "file": "src/pages/StructureReportEditor/Template/Structure/components/NodeModal.js",
        "lines": 139
      },
      {
        "file": "src/pages/StructureReportEditor/Template/Toolbar/index.tsx",
        "lines": 121
      },
      {
        "file": "src/pages/StructureReportEditor/Rule/ConditionGroup.js",
        "lines": 119
      },
      {
        "file": "src/pages/StructureReportEditor/Template/Structure/components/index.less",
        "lines": 113
      },
      {
        "file": "src/pages/StructureReportEditor/Template/Content/index.tsx",
        "lines": 83
      },
      {
        "file": "src/pages/StructureReportEditor/Rule/RuleSearch.js",
        "lines": 81
      },
      {
        "file": "src/pages/StructureReportEditor/Rule/Rules.js",
        "lines": 74
      },
      {
        "file": "src/pages/StructureReportEditor/Template/Structure/components/SectionContent.js",
        "lines": 73
      },
      {
        "file": "src/pages/StructureReportEditor/Template/Content/style.less",
        "lines": 66
      },
      {
        "file": "src/pages/StructureReportEditor/Template/Structure/components/SetGroupParentNode.js",
        "lines": 61
      },
      {
        "file": "src/pages/StructureReportEditor/Rule/RuleItem.js",
        "lines": 55
      },
      {
        "file": "src/pages/StructureReportEditor/Template/Structure/index.less",
        "lines": 53
      },
      {
        "file": "src/pages/StructureReportEditor/Template/Structure/components/GroupContent.js",
        "lines": 51
      },
      {
        "file": "src/pages/StructureReportEditor/index.tsx",
        "lines": 50
      },
      {
        "file": "src/pages/StructureReportEditor/Algorithm/index.js",
        "lines": 49
      },
      {
        "file": "src/pages/StructureReportEditor/Header/style.less",
        "lines": 49
      },
      {
        "file": "src/pages/StructureReportEditor/Rule/index.js",
        "lines": 49
      },
      {
        "file": "src/pages/StructureReportEditor/style.less",
        "lines": 48
      },
      {
        "file": "src/pages/StructureReportEditor/Template/style.less",
        "lines": 46
      },
      {
        "file": "src/pages/StructureReportEditor/Template/Structure/index.js",
        "lines": 42
      },
      {
        "file": "src/pages/StructureReportEditor/Template/Content/useStore.ts",
        "lines": 36
      },
      {
        "file": "src/pages/StructureReportEditor/Template/Toolbar/style.less",
        "lines": 25
      },
      {
        "file": "src/pages/StructureReportEditor/Template/index.tsx",
        "lines": 25
      },
      {
        "file": "src/pages/StructureReportEditor/Template/Structure/components/GroupSection.js",
        "lines": 23
      },
      {
        "file": "src/pages/StructureReportEditor/Template/Structure/components/ItemSection.js",
        "lines": 8
      }
    ],
    "confidence": 0.07
  },
  {
    "key": "iws-web::ConfigSearch",
    "label": "源码档案",
    "name": "源码档案",
    "page": null,
    "modules": [
      {
        "name": "BodyCell",
        "label": "BodyCell",
        "dir": "thirdpty/prime-react/components/datatable/BodyCell.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/datatable/BodyCell.js",
        "lines": 564,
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
            "classnames"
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
        "name": "BodyRow",
        "label": "BodyRow",
        "dir": "thirdpty/prime-react/components/datatable/BodyRow.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/datatable/BodyRow.js",
        "lines": 591,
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
            "classnames"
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
        "name": "DataTable",
        "label": "DataTable",
        "dir": "thirdpty/prime-react/components/datatable/DataTable.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/datatable/DataTable.js",
        "lines": 2416,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "classnames",
            "prop-types",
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
        "name": "FooterCell",
        "label": "FooterCell",
        "dir": "thirdpty/prime-react/components/datatable/FooterCell.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/datatable/FooterCell.js",
        "lines": 194,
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
        "name": "HeaderCell",
        "label": "HeaderCell",
        "dir": "thirdpty/prime-react/components/datatable/HeaderCell.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/datatable/HeaderCell.js",
        "lines": 493,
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
            "classnames"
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
        "name": "RowCheckbox",
        "label": "RowCheckbox",
        "dir": "thirdpty/prime-react/components/datatable/RowCheckbox.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/datatable/RowCheckbox.js",
        "lines": 303,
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
            "classnames"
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
        "name": "RowRadioButton",
        "label": "RowRadioButton",
        "dir": "thirdpty/prime-react/components/datatable/RowRadioButton.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/datatable/RowRadioButton.js",
        "lines": 268,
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
            "classnames"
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
        "name": "RowTogglerButton",
        "label": "RowTogglerButton",
        "dir": "thirdpty/prime-react/components/datatable/RowTogglerButton.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/datatable/RowTogglerButton.js",
        "lines": 247,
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
            "classnames"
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
        "name": "ScrollableView",
        "label": "ScrollableView",
        "dir": "thirdpty/prime-react/components/datatable/ScrollableView.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/datatable/ScrollableView.js",
        "lines": 617,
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
            "classnames"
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
        "name": "TableBody",
        "label": "TableBody",
        "dir": "thirdpty/prime-react/components/datatable/TableBody.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/datatable/TableBody.js",
        "lines": 1102,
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
        "name": "TableFooter",
        "label": "TableFooter",
        "dir": "thirdpty/prime-react/components/datatable/TableFooter.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/datatable/TableFooter.js",
        "lines": 251,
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
        "name": "TableHeader",
        "label": "TableHeader",
        "dir": "thirdpty/prime-react/components/datatable/TableHeader.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/datatable/TableHeader.js",
        "lines": 378,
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
        "name": "TableLoadingBody",
        "label": "TableLoadingBody",
        "dir": "thirdpty/prime-react/components/datatable/TableLoadingBody.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/datatable/TableLoadingBody.js",
        "lines": 229,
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
        "name": "CurrentPageReport",
        "label": "报表分析",
        "dir": "thirdpty/prime-react/components/paginator/CurrentPageReport.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/paginator/CurrentPageReport.js",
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
        "name": "FirstPageLink",
        "label": "FirstPageLink",
        "dir": "thirdpty/prime-react/components/paginator/FirstPageLink.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/paginator/FirstPageLink.js",
        "lines": 230,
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
            "classnames"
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
        "name": "LastPageLink",
        "label": "LastPageLink",
        "dir": "thirdpty/prime-react/components/paginator/LastPageLink.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/paginator/LastPageLink.js",
        "lines": 230,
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
            "classnames"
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
        "name": "NextPageLink",
        "label": "NextPageLink",
        "dir": "thirdpty/prime-react/components/paginator/NextPageLink.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/paginator/NextPageLink.js",
        "lines": 230,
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
            "classnames"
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
        "name": "PageLinks",
        "label": "PageLinks",
        "dir": "thirdpty/prime-react/components/paginator/PageLinks.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/paginator/PageLinks.js",
        "lines": 259,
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
            "classnames"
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
        "name": "Paginator",
        "label": "Paginator",
        "dir": "thirdpty/prime-react/components/paginator/Paginator.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/paginator/Paginator.js",
        "lines": 506,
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
            "classnames"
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
        "name": "PrevPageLink",
        "label": "PrevPageLink",
        "dir": "thirdpty/prime-react/components/paginator/PrevPageLink.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/paginator/PrevPageLink.js",
        "lines": 230,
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
            "classnames"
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
        "name": "RowsPerPageDropdown",
        "label": "RowsPerPageDropdown",
        "dir": "thirdpty/prime-react/components/paginator/RowsPerPageDropdown.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/paginator/RowsPerPageDropdown.js",
        "lines": 232,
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
        "name": "TreeTable",
        "label": "TreeTable",
        "dir": "thirdpty/prime-react/components/treetable/TreeTable.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/treetable/TreeTable.js",
        "lines": 1805,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "react",
            "prop-types",
            "classnames"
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
        "name": "TreeTableBody",
        "label": "TreeTableBody",
        "dir": "thirdpty/prime-react/components/treetable/TreeTableBody.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/treetable/TreeTableBody.js",
        "lines": 347,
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
        "name": "TreeTableBodyCell",
        "label": "TreeTableBodyCell",
        "dir": "thirdpty/prime-react/components/treetable/TreeTableBodyCell.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/treetable/TreeTableBodyCell.js",
        "lines": 355,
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
            "classnames"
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
        "name": "TreeTableFooter",
        "label": "TreeTableFooter",
        "dir": "thirdpty/prime-react/components/treetable/TreeTableFooter.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/treetable/TreeTableFooter.js",
        "lines": 306,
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
        "name": "TreeTableHeader",
        "label": "TreeTableHeader",
        "dir": "thirdpty/prime-react/components/treetable/TreeTableHeader.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/treetable/TreeTableHeader.js",
        "lines": 715,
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
            "classnames"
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
        "name": "TreeTableNode",
        "label": "TreeTableNode",
        "dir": "thirdpty/prime-react/components/treetable/TreeTableNode.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/treetable/TreeTableNode.js",
        "lines": 216,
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
            "classnames"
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
        "name": "TreeTableRow",
        "label": "TreeTableRow",
        "dir": "thirdpty/prime-react/components/treetable/TreeTableRow.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/treetable/TreeTableRow.js",
        "lines": 1043,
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
            "classnames"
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
        "name": "TreeTableScrollableView",
        "label": "TreeTableScrollableView",
        "dir": "thirdpty/prime-react/components/treetable/TreeTableScrollableView.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/treetable/TreeTableScrollableView.js",
        "lines": 482,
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
            "classnames"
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
        "name": "Icon",
        "label": "Icon",
        "dir": "src/components/ReactViewer/Icon.tsx",
        "type": "自研组件",
        "file": "src/components/ReactViewer/Icon.tsx",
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
            "Icon",
            "default"
          ],
          "imports": [
            "react"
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
        "name": "Loading",
        "label": "Loading",
        "dir": "src/components/ReactViewer/Loading.tsx",
        "type": "自研组件",
        "file": "src/components/ReactViewer/Loading.tsx",
        "lines": 15,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Loading",
            "default"
          ],
          "imports": [
            "react"
          ],
          "elements": [],
          "props": [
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
        "name": "Viewer",
        "label": "Viewer",
        "dir": "src/components/ReactViewer/Viewer.tsx",
        "type": "自研组件",
        "file": "src/components/ReactViewer/Viewer.tsx",
        "lines": 40,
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
            "react-dom"
          ],
          "elements": [
            "HTMLDivElement",
            "ViewerCore"
          ],
          "props": [
            "container",
            "visible"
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
        "name": "ViewerCanvas",
        "label": "ViewerCanvas",
        "dir": "src/components/ReactViewer/ViewerCanvas.tsx",
        "type": "自研组件",
        "file": "src/components/ReactViewer/ViewerCanvas.tsx",
        "lines": 188,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "ViewerCanvas",
            "default"
          ],
          "imports": [
            "react",
            "classnames"
          ],
          "elements": [
            "HTMLDivElement"
          ],
          "props": [
            "prefixCls",
            "imgSrc",
            "visible",
            "width",
            "height",
            "top",
            "left",
            "rotate",
            "onChangeImgState",
            "onResize",
            "zIndex",
            "scaleX",
            "scaleY",
            "loading",
            "drag",
            "container",
            "onCanvasMouseDown"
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
        "name": "ViewerCore",
        "label": "ViewerCore",
        "dir": "src/components/ReactViewer/ViewerCore.tsx",
        "type": "自研组件",
        "file": "src/components/ReactViewer/ViewerCore.tsx",
        "lines": 761,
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
            "classnames"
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
        "name": "ViewerNav",
        "label": "ViewerNav",
        "dir": "src/components/ReactViewer/ViewerNav.tsx",
        "type": "自研组件",
        "file": "src/components/ReactViewer/ViewerNav.tsx",
        "lines": 47,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "ViewerNav",
            "default"
          ],
          "imports": [
            "react"
          ],
          "elements": [],
          "props": [
            "onChangeImg",
            "prefixCls",
            "images",
            "activeIndex"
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
        "name": "ViewerToolbar",
        "label": "ViewerToolbar",
        "dir": "src/components/ReactViewer/ViewerToolbar.tsx",
        "type": "自研组件",
        "file": "src/components/ReactViewer/ViewerToolbar.tsx",
        "lines": 143,
        "fileCount": 1,
        "empty": "",
        "pattern": "detail",
        "patternLabel": "详情页",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "defaultToolbars"
          ],
          "imports": [
            "react"
          ],
          "elements": [],
          "props": [
            "prefixCls",
            "onAction",
            "alt",
            "width",
            "height",
            "attribute",
            "zoomable",
            "rotatable",
            "scalable",
            "changeable",
            "downloadable",
            "noImgDetails",
            "toolbars",
            "activeIndex",
            "count",
            "showTotal"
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
        "name": "genLocales.js",
        "label": "genLocales",
        "dir": "scripts/genLocales.js",
        "type": "脚本",
        "file": "scripts/genLocales.js",
        "lines": 15,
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
            "fs-extra",
            "iws-locales"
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
        "name": "generateMock.js",
        "label": "generateMock",
        "dir": "scripts/generateMock.js",
        "type": "脚本",
        "file": "scripts/generateMock.js",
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
          "imports": [
            "merge-umi-mock-data",
            "path"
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
        "name": "getPrettierFiles.js",
        "label": "文件管理",
        "dir": "scripts/getPrettierFiles.js",
        "type": "脚本",
        "file": "scripts/getPrettierFiles.js",
        "lines": 24,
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
            "glob"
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
        "name": "lint-prettier.js",
        "label": "lint prettier",
        "dir": "scripts/lint-prettier.js",
        "type": "脚本",
        "file": "scripts/lint-prettier.js",
        "lines": 51,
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
            "prettier",
            "fs",
            "chalk"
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
        "name": "prettier.js",
        "label": "prettier",
        "dir": "scripts/prettier.js",
        "type": "脚本",
        "file": "scripts/prettier.js",
        "lines": 47,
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
            "prettier",
            "fs",
            "chalk"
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
        "name": "theme.js",
        "label": "theme",
        "dir": "scripts/theme.js",
        "type": "脚本",
        "file": "scripts/theme.js",
        "lines": 33,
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
            "fs",
            "child_process",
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
      },
      {
        "name": "PickList",
        "label": "列表页",
        "dir": "thirdpty/prime-react/components/picklist/PickList.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/picklist/PickList.js",
        "lines": 495,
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
            "classnames"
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
        "name": "PickListControls",
        "label": "列表页",
        "dir": "thirdpty/prime-react/components/picklist/PickListControls.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/picklist/PickListControls.js",
        "lines": 434,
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
            "classnames"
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
        "name": "PickListItem",
        "label": "列表页",
        "dir": "thirdpty/prime-react/components/picklist/PickListItem.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/picklist/PickListItem.js",
        "lines": 270,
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
            "classnames"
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
        "name": "PickListSubList",
        "label": "列表页",
        "dir": "thirdpty/prime-react/components/picklist/PickListSubList.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/picklist/PickListSubList.js",
        "lines": 446,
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
            "classnames",
            "prop-types",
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
        "name": "PickListTransferControls",
        "label": "列表页",
        "dir": "thirdpty/prime-react/components/picklist/PickListTransferControls.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/picklist/PickListTransferControls.js",
        "lines": 416,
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
            "classnames"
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
        "name": "CreateComponent",
        "label": "CreateComponent",
        "dir": "src/components/ConfigSearch/CreateComponent.tsx",
        "type": "自研组件",
        "file": "src/components/ConfigSearch/CreateComponent.tsx",
        "lines": 219,
        "fileCount": 1,
        "empty": "",
        "pattern": "list",
        "patternLabel": "卡片列表",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "CreateComponent",
            "default"
          ],
          "imports": [
            "react",
            "antd",
            "umi-plugin-react",
            "uuid",
            "moment"
          ],
          "elements": [
            "ICreateComponent",
            "Option"
          ],
          "props": [
            "inputFieldRef"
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
        "name": "DrawerSearch",
        "label": "检索",
        "dir": "src/components/ConfigSearch/DrawerSearch.tsx",
        "type": "自研组件",
        "file": "src/components/ConfigSearch/DrawerSearch.tsx",
        "lines": 43,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "DrawerSearch",
            "default"
          ],
          "imports": [
            "react",
            "antd",
            "umi-plugin-react"
          ],
          "elements": [
            "Drawer",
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
      },
      {
        "name": "AdvancedSearch",
        "label": "检索",
        "dir": "src/pages/AdvancedSearch",
        "type": "功能目录",
        "file": "src/pages/AdvancedSearch/MenuItems.js",
        "lines": 541,
        "fileCount": 7,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "MenuItems",
            "SideMenu",
            "AdvancedSearchContent",
            "AdvancedSearchModal",
            "NewExpressSearchModal",
            "SelectExpressSearchListModal",
            "EditExpressSearchModal",
            "default"
          ],
          "imports": [
            "react",
            "dva",
            "antd",
            "@ant-design/icons",
            "lodash",
            "umi-plugin-react",
            "primereact",
            "moment",
            "classnames"
          ],
          "elements": [
            "Modal",
            "Checkbox"
          ],
          "props": [
            "advancedSearch",
            "dispatch",
            "expressSearchList",
            "conditionCheck",
            "showAdvancedSearchModal",
            "raiConfigList",
            "tagDictionary",
            "orgDeptList",
            "multiSelectFields",
            "menuNameOut",
            "expressSearchMap",
            "location",
            "newExpressSearchName",
            "newExpressSearchModalVisible",
            "sameExpressNameReminder",
            "showSelectExpressSearchListModal",
            "editExpressSearchModalVisible",
            "menuNameIn"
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
              "file": "src/pages/AdvancedSearch/AdvancedSearchContent.js",
              "lines": 711
            },
            {
              "file": "src/pages/AdvancedSearch/MenuItems.js",
              "lines": 541
            },
            {
              "file": "src/pages/AdvancedSearch/AdvancedSearchModal.js",
              "lines": 241
            },
            {
              "file": "src/pages/AdvancedSearch/SideMenu.js",
              "lines": 186
            },
            {
              "file": "src/pages/AdvancedSearch/MenuItems.less",
              "lines": 117
            },
            {
              "file": "src/pages/AdvancedSearch/NewExpressSearchModal.js",
              "lines": 109
            },
            {
              "file": "src/pages/AdvancedSearch/SelectExpressSearchListModal.js",
              "lines": 105
            },
            {
              "file": "src/pages/AdvancedSearch/AdvancedSearchContent.less",
              "lines": 102
            },
            {
              "file": "src/pages/AdvancedSearch/AdvancedSearchModal.less",
              "lines": 56
            },
            {
              "file": "src/pages/AdvancedSearch/SelectExpressSearchListModal.less",
              "lines": 54
            },
            {
              "file": "src/pages/AdvancedSearch/SideMenu.less",
              "lines": 52
            },
            {
              "file": "src/pages/AdvancedSearch/EditExpressSearchModal.js",
              "lines": 50
            },
            {
              "file": "src/pages/AdvancedSearch/DeleteExpressSearchModal.js",
              "lines": 48
            },
            {
              "file": "src/pages/AdvancedSearch/NewExpressSearchModal.less",
              "lines": 26
            },
            {
              "file": "src/pages/AdvancedSearch/Promise.js",
              "lines": 0
            }
          ]
        }
      },
      {
        "name": "ConfigSearchBar",
        "label": "配置中心",
        "dir": "src/pages/ConfigSearchBar",
        "type": "功能目录",
        "file": "src/pages/ConfigSearchBar/index.js",
        "lines": 374,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "react",
            "dva",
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
              "file": "src/pages/ConfigSearchBar/index.js",
              "lines": 374
            }
          ]
        }
      },
      {
        "name": "CategoriesErrorModal",
        "label": "CategoriesErrorModal",
        "dir": "src/components/BatchRegistArriveModal/CategoriesErrorModal.js",
        "type": "自研组件",
        "file": "src/components/BatchRegistArriveModal/CategoriesErrorModal.js",
        "lines": 142,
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
            "umi-plugin-react",
            "antd",
            "lodash",
            "@ant-design/icons"
          ],
          "elements": [],
          "props": [],
          "state": [
            "isOkDisabled"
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
        "name": "Content",
        "label": "Content",
        "dir": "src/components/BatchRegistArriveModal/Content.js",
        "type": "自研组件",
        "file": "src/components/BatchRegistArriveModal/Content.js",
        "lines": 467,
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
            "umi-plugin-react",
            "moment",
            "classnames",
            "antd",
            "lodash"
          ],
          "elements": [],
          "props": [],
          "state": [
            "modalityList",
            "timeOptions"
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
        "name": "MergeOrderModal",
        "label": "地图",
        "dir": "src/components/BatchRegistArriveModal/MergeOrderModal.js",
        "type": "自研组件",
        "file": "src/components/BatchRegistArriveModal/MergeOrderModal.js",
        "lines": 138,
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
            "umi-plugin-react",
            "antd",
            "@ant-design/icons",
            "lodash"
          ],
          "elements": [],
          "props": [],
          "state": [
            "isOkDisabled"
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
        "name": "PastDateModal",
        "label": "PastDateModal",
        "dir": "src/components/BatchRegistArriveModal/PastDateModal.js",
        "type": "自研组件",
        "file": "src/components/BatchRegistArriveModal/PastDateModal.js",
        "lines": 108,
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
            "umi-plugin-react",
            "antd",
            "@ant-design/icons",
            "lodash"
          ],
          "elements": [],
          "props": [],
          "state": [
            "isOkDisabled"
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
        "name": "MultiSelect",
        "label": "MultiSelect",
        "dir": "thirdpty/prime-react/components/multiselect/MultiSelect.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/multiselect/MultiSelect.js",
        "lines": 1074,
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
            "classnames"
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
        "name": "MultiSelectHeader",
        "label": "MultiSelectHeader",
        "dir": "thirdpty/prime-react/components/multiselect/MultiSelectHeader.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/multiselect/MultiSelectHeader.js",
        "lines": 305,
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
        "name": "MultiSelectItem",
        "label": "MultiSelectItem",
        "dir": "thirdpty/prime-react/components/multiselect/MultiSelectItem.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/multiselect/MultiSelectItem.js",
        "lines": 297,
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
            "classnames"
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
        "name": "MultiSelectPanel",
        "label": "MultiSelectPanel",
        "dir": "thirdpty/prime-react/components/multiselect/MultiSelectPanel.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/multiselect/MultiSelectPanel.js",
        "lines": 262,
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
            "react-dom"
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
        "name": "NaturalTpl",
        "label": "NaturalTpl",
        "dir": "src/components/SrTemplate/NaturalTpl.tsx",
        "type": "自研组件",
        "file": "src/components/SrTemplate/NaturalTpl.tsx",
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
            "NaturalTpl",
            "NaturalTplHtml"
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
        "name": "Node",
        "label": "Node",
        "dir": "src/components/SrTemplate/Node.tsx",
        "type": "自研组件",
        "file": "src/components/SrTemplate/Node.tsx",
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
            "antd",
            "classnames"
          ],
          "elements": [
            "NodeValue",
            "CtrlValue"
          ],
          "props": [
            "data",
            "node"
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
        "name": "ShakedTpl",
        "label": "ShakedTpl",
        "dir": "src/components/SrTemplate/ShakedTpl.tsx",
        "type": "自研组件",
        "file": "src/components/SrTemplate/ShakedTpl.tsx",
        "lines": 109,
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
            "antd"
          ],
          "elements": [
            "TemplateValue"
          ],
          "props": [
            "datas"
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
        "name": "Template",
        "label": "Template",
        "dir": "src/components/SrTemplate/Template.tsx",
        "type": "自研组件",
        "file": "src/components/SrTemplate/Template.tsx",
        "lines": 18,
        "fileCount": 1,
        "empty": "",
        "pattern": "tree",
        "patternLabel": "树形导航",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Template",
            "default"
          ],
          "imports": [
            "react",
            "classnames"
          ],
          "elements": [
            "TemplateValueProvider",
            "Tree"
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
        "name": "DomHandler",
        "label": "DomHandler",
        "dir": "thirdpty/prime-react/components/utils/DomHandler.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/utils/DomHandler.js",
        "lines": 713,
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
        "name": "FilterUtils",
        "label": "工具函数",
        "dir": "thirdpty/prime-react/components/utils/FilterUtils.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/utils/FilterUtils.js",
        "lines": 380,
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
        "name": "ObjectUtils",
        "label": "工具函数",
        "dir": "thirdpty/prime-react/components/utils/ObjectUtils.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/utils/ObjectUtils.js",
        "lines": 251,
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
          "props": [
            "length"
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
        "name": "UniqueComponentId",
        "label": "UniqueComponentId",
        "dir": "thirdpty/prime-react/components/utils/UniqueComponentId.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/utils/UniqueComponentId.js",
        "lines": 14,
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
        "name": "Dropdown",
        "label": "Dropdown",
        "dir": "thirdpty/prime-react/components/dropdown/Dropdown.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/dropdown/Dropdown.js",
        "lines": 1224,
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
            "classnames"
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
        "name": "DropdownItem",
        "label": "DropdownItem",
        "dir": "thirdpty/prime-react/components/dropdown/DropdownItem.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/dropdown/DropdownItem.js",
        "lines": 258,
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
            "classnames"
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
        "name": "DropdownPanel",
        "label": "DropdownPanel",
        "dir": "thirdpty/prime-react/components/dropdown/DropdownPanel.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/dropdown/DropdownPanel.js",
        "lines": 275,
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
            "classnames"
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
        "name": "Galleria",
        "label": "Galleria",
        "dir": "thirdpty/prime-react/components/galleria/Galleria.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/galleria/Galleria.js",
        "lines": 614,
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
            "prop-types",
            "classnames"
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
        "name": "GalleriaPreview",
        "label": "审核",
        "dir": "thirdpty/prime-react/components/galleria/GalleriaPreview.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/galleria/GalleriaPreview.js",
        "lines": 479,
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
            "classnames"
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
        "name": "GalleriaThumbnails",
        "label": "GalleriaThumbnails",
        "dir": "thirdpty/prime-react/components/galleria/GalleriaThumbnails.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/galleria/GalleriaThumbnails.js",
        "lines": 851,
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
            "classnames"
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
        "name": "ListBox",
        "label": "列表页",
        "dir": "thirdpty/prime-react/components/listbox/ListBox.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/listbox/ListBox.js",
        "lines": 689,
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
            "classnames"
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
        "name": "ListBoxHeader",
        "label": "列表页",
        "dir": "thirdpty/prime-react/components/listbox/ListBoxHeader.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/listbox/ListBoxHeader.js",
        "lines": 256,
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
        "name": "ListBoxItem",
        "label": "列表页",
        "dir": "thirdpty/prime-react/components/listbox/ListBoxItem.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/listbox/ListBoxItem.js",
        "lines": 339,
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
            "classnames"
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
        "name": "Nurse",
        "label": "Nurse",
        "dir": "src/pages/Nurse",
        "type": "功能目录",
        "file": "src/pages/Nurse/Components/medicalRecord/index.js",
        "lines": 304,
        "fileCount": 7,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "default"
          ],
          "imports": [
            "react",
            "dva",
            "antd",
            "umi-plugin-react",
            "primereact",
            "moment"
          ],
          "elements": [
            "Tabs",
            "TabPane",
            "MedicalRecord",
            "Injection",
            "SuppliesInfo",
            "Calm",
            "PHeader",
            "Layout",
            "Content",
            "Main",
            "CreateCalm",
            "ConfigSearchBar",
            "WorkList",
            "ModifyTime",
            "Icon",
            "Column",
            "Modal",
            "DatePicker",
            "InputNumber"
          ],
          "props": [
            "setActiveKey",
            "updateRecords",
            "quitCalm",
            "cancelCalm",
            "setCalmModalVisible",
            "calmModalVisible",
            "closeModal",
            "updateCalm",
            "createCalm"
          ],
          "state": [
            "startTime"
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
              "file": "src/pages/Nurse/Components/medicalRecord/index.js",
              "lines": 304
            },
            {
              "file": "src/pages/Nurse/Components/calm/worklist.js",
              "lines": 139
            },
            {
              "file": "src/pages/Nurse/Components/calm/modifyTime.js",
              "lines": 135
            },
            {
              "file": "src/pages/Nurse/Components/medicalRecord/index.less",
              "lines": 93
            },
            {
              "file": "src/pages/Nurse/Components/index.js",
              "lines": 76
            },
            {
              "file": "src/pages/Nurse/Components/index.less",
              "lines": 64
            },
            {
              "file": "src/pages/Nurse/Components/calm/CreateCalm.js",
              "lines": 61
            },
            {
              "file": "src/pages/Nurse/Components/calm/index.less",
              "lines": 48
            },
            {
              "file": "src/pages/Nurse/WorkList/list.js",
              "lines": 43
            },
            {
              "file": "src/pages/Nurse/Components/medicalRecord/ToolBar.tsx",
              "lines": 42
            },
            {
              "file": "src/pages/Nurse/index.less",
              "lines": 35
            },
            {
              "file": "src/pages/Nurse/index.js",
              "lines": 30
            },
            {
              "file": "src/pages/Nurse/Components/calm/index.js",
              "lines": 21
            },
            {
              "file": "src/pages/Nurse/WorkList/list.less",
              "lines": 20
            },
            {
              "file": "src/pages/Nurse/main.js",
              "lines": 20
            },
            {
              "file": "src/pages/Nurse/mainLazy.js",
              "lines": 9
            }
          ]
        }
      },
      {
        "name": "CreateCalm",
        "label": "CreateCalm",
        "dir": "src/pages/Nurse/Components/calm/CreateCalm.js",
        "type": "自研组件",
        "file": "src/pages/Nurse/Components/calm/CreateCalm.js",
        "lines": 61,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "default"
          ],
          "imports": [
            "react",
            "dva",
            "antd",
            "umi-plugin-react"
          ],
          "elements": [],
          "props": [
            "createCalm"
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
        "name": "ToolBar",
        "label": "ToolBar",
        "dir": "src/pages/Nurse/Components/medicalRecord/ToolBar.tsx",
        "type": "自研组件",
        "file": "src/pages/Nurse/Components/medicalRecord/ToolBar.tsx",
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
            "dva",
            "umi"
          ],
          "elements": [
            "ToolBar"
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
        "name": "OrderList",
        "label": "列表页",
        "dir": "thirdpty/prime-react/components/orderlist/OrderList.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/orderlist/OrderList.js",
        "lines": 479,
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
            "classnames"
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
        "name": "OrderListControls",
        "label": "列表页",
        "dir": "thirdpty/prime-react/components/orderlist/OrderListControls.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/orderlist/OrderListControls.js",
        "lines": 413,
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
        "name": "OrderListSubList",
        "label": "列表页",
        "dir": "thirdpty/prime-react/components/orderlist/OrderListSubList.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/orderlist/OrderListSubList.js",
        "lines": 500,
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
            "classnames"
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
        "name": "Reports",
        "label": "报表分析",
        "dir": "src/pages/Reports",
        "type": "功能目录",
        "file": "src/pages/Reports/SrSearchView/SearchBar/index.tsx",
        "lines": 278,
        "fileCount": 7,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "DistributeBtn",
            "ForwardBtn",
            "default"
          ],
          "imports": [
            "react",
            "antd",
            "classnames",
            "dva",
            "umi",
            "lodash"
          ],
          "elements": [
            "IProps",
            "TreeNode",
            "TreeTitle",
            "RangeAgeInput",
            "RangePicker",
            "FixedInput",
            "Option",
            "IAction",
            "HTMLInputElement",
            "Empty",
            "Modal",
            "Spin",
            "Tooltip",
            "Menu",
            "Item",
            "ItemContent"
          ],
          "props": [
            "personId",
            "personName",
            "key",
            "text",
            "modalityTypes",
            "orgDeptList",
            "tagDictionary",
            "form",
            "selectedRecord",
            "examIdes",
            "dispatch"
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
              "file": "src/pages/Reports/ReportView/ToolBar/Core.tsx",
              "lines": 676
            },
            {
              "file": "src/pages/Reports/ReportView/SearchBar/SearchBar.tsx",
              "lines": 387
            },
            {
              "file": "src/pages/Reports/utils.ts",
              "lines": 318
            },
            {
              "file": "src/pages/Reports/FtSearchView/SearchBar/store.ts",
              "lines": 299
            },
            {
              "file": "src/pages/Reports/SrSearchView/SearchBar/store.ts",
              "lines": 279
            },
            {
              "file": "src/pages/Reports/SrSearchView/SearchBar/index.tsx",
              "lines": 278
            },
            {
              "file": "src/pages/Reports/ReportView/ToolBar/DistributeBtn/store.ts",
              "lines": 190
            },
            {
              "file": "src/pages/Reports/ReportView/ToolBar/ForwardBtn/store.ts",
              "lines": 190
            },
            {
              "file": "src/pages/Reports/SrSearchView/SearchBar/SrSearch/index.tsx",
              "lines": 184
            },
            {
              "file": "src/pages/Reports/LeftPane/CustomMenu/store.ts",
              "lines": 182
            },
            {
              "file": "src/pages/Reports/FtSearchView/SearchBar/index.tsx",
              "lines": 156
            },
            {
              "file": "src/pages/Reports/ReportView/ToolBar/DistributeBtn/index.tsx",
              "lines": 149
            },
            {
              "file": "src/pages/Reports/ReportView/ExamTable.tsx",
              "lines": 145
            },
            {
              "file": "src/pages/Reports/ReportView/ToolBar/ForwardBtn/index.tsx",
              "lines": 143
            },
            {
              "file": "src/pages/Reports/SrSearchView/SearchBar/SrSearch/store.ts",
              "lines": 128
            },
            {
              "file": "src/pages/Reports/ReportView/SearchBar/AdvancedSearchBtn.tsx",
              "lines": 120
            },
            {
              "file": "src/pages/Reports/ReportView/HistoryTable.tsx",
              "lines": 97
            },
            {
              "file": "src/pages/Reports/SrSearchView/SrTable.tsx",
              "lines": 90
            },
            {
              "file": "src/pages/Reports/SrSearchView/View.tsx",
              "lines": 82
            },
            {
              "file": "src/pages/Reports/ReportView/ToolBar/TrackExamWrapper.tsx",
              "lines": 79
            },
            {
              "file": "src/pages/Reports/SrSearchView/SrTemplate.tsx",
              "lines": 66
            },
            {
              "file": "src/pages/Reports/SrSearchView/SearchBar/style.less",
              "lines": 64
            },
            {
              "file": "src/pages/Reports/LeftPane/CustomMenu/index.tsx",
              "lines": 63
            },
            {
              "file": "src/pages/Reports/SrSearchView/SearchBar/SrSearch/utils.ts",
              "lines": 60
            },
            {
              "file": "src/pages/Reports/SrSearchView/Toolbar/Core.tsx",
              "lines": 58
            },
            {
              "file": "src/pages/Reports/SrSearchView/SearchBar/DateFields.ts",
              "lines": 53
            },
            {
              "file": "src/pages/Reports/ReportView/ToolBar/DistributeBtn/style.less",
              "lines": 52
            },
            {
              "file": "src/pages/Reports/SrSearchView/SearchBar/SrSearch/style.less",
              "lines": 52
            },
            {
              "file": "src/pages/Reports/Header.tsx",
              "lines": 49
            },
            {
              "file": "src/pages/Reports/ReportView/ToolBar/SendBackBtn.tsx",
              "lines": 49
            },
            {
              "file": "src/pages/Reports/LeftPane/style.less",
              "lines": 48
            },
            {
              "file": "src/pages/Reports/components/Layout.tsx",
              "lines": 45
            },
            {
              "file": "src/pages/Reports/FtSearchView/View.tsx",
              "lines": 44
            },
            {
              "file": "src/pages/Reports/index.tsx",
              "lines": 44
            },
            {
              "file": "src/pages/Reports/variables.less",
              "lines": 44
            },
            {
              "file": "src/pages/Reports/FtSearchView/FtSearchTable.tsx",
              "lines": 43
            },
            {
              "file": "src/pages/Reports/ReportView/ToolBar/SavedExams/index.tsx",
              "lines": 41
            },
            {
              "file": "src/pages/Reports/ReportView/View.tsx",
              "lines": 41
            },
            {
              "file": "src/pages/Reports/ReportView/ToolBar/ForwardBtn/style.less",
              "lines": 40
            },
            {
              "file": "src/pages/Reports/FtSearchView/Diagnose/index.tsx",
              "lines": 35
            }
          ]
        }
      },
      {
        "name": "ExportBtn",
        "label": "ExportBtn",
        "dir": "src/pages/Reports/components/ExportBtn.tsx",
        "type": "自研组件",
        "file": "src/pages/Reports/components/ExportBtn.tsx",
        "lines": 31,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "ExportBtn"
          ],
          "imports": [
            "react",
            "umi"
          ],
          "elements": [
            "ActiveButton"
          ],
          "props": [
            "tableType"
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
        "name": "Layout",
        "label": "Layout",
        "dir": "src/pages/Reports/components/Layout.tsx",
        "type": "自研组件",
        "file": "src/pages/Reports/components/Layout.tsx",
        "lines": 45,
        "fileCount": 1,
        "empty": "",
        "pattern": "settings",
        "patternLabel": "设置配置",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Layout"
          ],
          "imports": [
            "react",
            "dva"
          ],
          "elements": [
            "UpDownLayout"
          ],
          "props": [
            "dispatch",
            "topSide",
            "bottomSide"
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
        "name": "SplitButton",
        "label": "SplitButton",
        "dir": "thirdpty/prime-react/components/splitbutton/SplitButton.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/splitbutton/SplitButton.js",
        "lines": 456,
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
            "classnames"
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
        "name": "SplitButtonItem",
        "label": "SplitButtonItem",
        "dir": "thirdpty/prime-react/components/splitbutton/SplitButtonItem.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/splitbutton/SplitButtonItem.js",
        "lines": 266,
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
            "classnames"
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
        "name": "SplitButtonPanel",
        "label": "SplitButtonPanel",
        "dir": "thirdpty/prime-react/components/splitbutton/SplitButtonPanel.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/splitbutton/SplitButtonPanel.js",
        "lines": 258,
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
            "classnames"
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
        "name": "PrinterSetting",
        "label": "系统设置",
        "dir": "src/components/SystemSetting/PrinterSetting.js",
        "type": "自研组件",
        "file": "src/components/SystemSetting/PrinterSetting.js",
        "lines": 106,
        "fileCount": 1,
        "empty": "",
        "pattern": "form-editor",
        "patternLabel": "表单编辑",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "react",
            "antd",
            "umi"
          ],
          "elements": [
            "FormItem",
            "Option",
            "InputNumber"
          ],
          "props": [
            "form",
            "submit"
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
        "name": "ScannerSetting",
        "label": "系统设置",
        "dir": "src/components/SystemSetting/ScannerSetting.js",
        "type": "自研组件",
        "file": "src/components/SystemSetting/ScannerSetting.js",
        "lines": 95,
        "fileCount": 1,
        "empty": "",
        "pattern": "form-editor",
        "patternLabel": "表单编辑",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "react",
            "antd",
            "umi"
          ],
          "elements": [
            "FormItem"
          ],
          "props": [
            "form",
            "submit",
            "onScannerChange"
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
        "name": "WebvideoSetting",
        "label": "系统设置",
        "dir": "src/components/SystemSetting/WebvideoSetting.js",
        "type": "自研组件",
        "file": "src/components/SystemSetting/WebvideoSetting.js",
        "lines": 104,
        "fileCount": 1,
        "empty": "",
        "pattern": "form-editor",
        "patternLabel": "表单编辑",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "react",
            "antd",
            "umi"
          ],
          "elements": [],
          "props": [
            "form",
            "submit",
            "onWebcamChange"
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
        "name": "Password",
        "label": "Password",
        "dir": "thirdpty/prime-react/components/password/Password.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/password/Password.js",
        "lines": 447,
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
        "name": "Register",
        "label": "Register",
        "dir": "src/pages/Register",
        "type": "功能目录",
        "file": "src/pages/Register/MergePatient/PatientsTableTransfer/index.js",
        "lines": 429,
        "fileCount": 7,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "TableTransfer",
            "MergePatientHistoryModal",
            "ExamsTableTransfer",
            "MergePatientModal",
            "Register",
            "default"
          ],
          "imports": [
            "react",
            "antd",
            "dva",
            "umi",
            "classnames",
            "lodash",
            "uuid",
            "umi-plugin-react"
          ],
          "elements": [
            "Modal",
            "Icon",
            "Layout",
            "TrackExam",
            "CancelExamModal",
            "BatchRegistArriveModal",
            "MergePatientModal",
            "MergePatientHistoryModal",
            "MemoModal",
            "Sider",
            "MenuItems",
            "SelectExpressSearchListModal",
            "Content",
            "ConfigSearchBar",
            "ToolBar",
            "AdvancedSearchModal",
            "ResultChooseModal",
            "ResultShowFrame",
            "Main"
          ],
          "props": [
            "mergePatient",
            "loading",
            "setting",
            "registerModal",
            "richTable",
            "routing",
            "advancedSearch",
            "workStationSetting",
            "workStation",
            "data",
            "mergePatientHistory",
            "onChange",
            "dispatch",
            "backendPACS",
            "sourcePatient",
            "destPatient",
            "sourceOrderIdArr",
            "mergeModalVisible",
            "GUIloading",
            "patientColumns",
            "destPatientColumns",
            "sourcePatientList",
            "destPatientList",
            "orderColumns"
          ],
          "state": [
            "dropContinueLoading",
            "saveLoading"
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
              "file": "src/pages/Register/WorkList/RegisterList.js",
              "lines": 1009
            },
            {
              "file": "src/pages/Register/MergePatient/PatientsTableTransfer/index.js",
              "lines": 429
            },
            {
              "file": "src/pages/Register/MergePatientHistory/index.js",
              "lines": 368
            },
            {
              "file": "src/pages/Register/MergePatient/ExamsTableTransfer/index.js",
              "lines": 271
            },
            {
              "file": "src/pages/Register/MergePatient/index.js",
              "lines": 163
            },
            {
              "file": "src/pages/Register/RegisterExamTable.js",
              "lines": 156
            },
            {
              "file": "src/pages/Register/MergePatient/index.less",
              "lines": 135
            },
            {
              "file": "src/pages/Register/Index.less",
              "lines": 127
            },
            {
              "file": "src/pages/Register/SwitchModal/index.js",
              "lines": 124
            },
            {
              "file": "src/pages/Register/Index.js",
              "lines": 121
            },
            {
              "file": "src/pages/Register/WorkList/RegisterList.less",
              "lines": 114
            },
            {
              "file": "src/pages/Register/MergePatientHistory/index.less",
              "lines": 105
            },
            {
              "file": "src/pages/Register/WorkList/ToolBar.js",
              "lines": 62
            },
            {
              "file": "src/pages/Register/WorkList/InjectionAndSuppliesModal.tsx",
              "lines": 51
            },
            {
              "file": "src/pages/Register/main.js",
              "lines": 27
            },
            {
              "file": "src/pages/Register/WorkList/MaxWorkList.js",
              "lines": 17
            },
            {
              "file": "src/pages/Register/WorkList/index.less",
              "lines": 13
            },
            {
              "file": "src/pages/Register/mainLazy.js",
              "lines": 9
            }
          ]
        }
      },
      {
        "name": "AutoComplete",
        "label": "AutoComplete",
        "dir": "thirdpty/prime-react/components/autocomplete/AutoComplete.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/autocomplete/AutoComplete.js",
        "lines": 1136,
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
            "classnames"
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
        "name": "AutoCompletePanel",
        "label": "AutoCompletePanel",
        "dir": "thirdpty/prime-react/components/autocomplete/AutoCompletePanel.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/autocomplete/AutoCompletePanel.js",
        "lines": 289,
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
            "react-dom"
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
        "name": "Calendar",
        "label": "Calendar",
        "dir": "thirdpty/prime-react/components/calendar/Calendar.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/calendar/Calendar.js",
        "lines": 4385,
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
            "prop-types",
            "classnames"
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
        "name": "CalendarPanel",
        "label": "CalendarPanel",
        "dir": "thirdpty/prime-react/components/calendar/CalendarPanel.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/calendar/CalendarPanel.js",
        "lines": 239,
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
            "react-dom"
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
        "name": "ColorPicker",
        "label": "ColorPicker",
        "dir": "thirdpty/prime-react/components/colorpicker/ColorPicker.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/colorpicker/ColorPicker.js",
        "lines": 1015,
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
            "classnames"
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
        "name": "ColorPickerPanel",
        "label": "ColorPickerPanel",
        "dir": "thirdpty/prime-react/components/colorpicker/ColorPickerPanel.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/colorpicker/ColorPickerPanel.js",
        "lines": 250,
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
            "classnames"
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
        "name": "ExtendButtons",
        "label": "ExtendButtons",
        "dir": "src/components/ExtendPlugin/ExtendButtons.tsx",
        "type": "自研组件",
        "file": "src/components/ExtendPlugin/ExtendButtons.tsx",
        "lines": 244,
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
            "antd"
          ],
          "elements": [],
          "props": [
            "scope",
            "target",
            "apiParam",
            "config"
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
        "name": "PluginDialog",
        "label": "日志",
        "dir": "src/components/ExtendPlugin/PluginDialog.tsx",
        "type": "自研组件",
        "file": "src/components/ExtendPlugin/PluginDialog.tsx",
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
            "mobx-react",
            "antd"
          ],
          "elements": [
            "Icon",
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
          "dirFiles": []
        }
      },
      {
        "name": "Growl",
        "label": "Growl",
        "dir": "thirdpty/prime-react/components/growl/Growl.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/growl/Growl.js",
        "lines": 373,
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
            "classnames",
            "react-transition-group"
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
        "name": "GrowlMessage",
        "label": "消息通知",
        "dir": "thirdpty/prime-react/components/growl/GrowlMessage.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/growl/GrowlMessage.js",
        "lines": 350,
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
            "classnames"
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
        "name": "Menubar",
        "label": "菜单导航",
        "dir": "thirdpty/prime-react/components/menubar/Menubar.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/menubar/Menubar.js",
        "lines": 252,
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
            "classnames"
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
        "name": "MenubarSub",
        "label": "菜单导航",
        "dir": "thirdpty/prime-react/components/menubar/MenubarSub.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/menubar/MenubarSub.js",
        "lines": 637,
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
            "classnames"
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
        "name": "Messages",
        "label": "消息通知",
        "dir": "thirdpty/prime-react/components/messages/Messages.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/messages/Messages.js",
        "lines": 370,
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
            "react-transition-group"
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
        "name": "UIMessage",
        "label": "消息通知",
        "dir": "thirdpty/prime-react/components/messages/UIMessage.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/messages/UIMessage.js",
        "lines": 352,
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
            "classnames"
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
        "name": "RichTable",
        "label": "RichTable",
        "dir": "src/components/RichTableHooks/RichTable.js",
        "type": "自研组件",
        "file": "src/components/RichTableHooks/RichTable.js",
        "lines": 603,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "react",
            "dva",
            "umi",
            "lodash",
            "primereact",
            "antd"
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
        "name": "SortOrder",
        "label": "订单管理",
        "dir": "src/components/RichTableHooks/SortOrder.js",
        "type": "自研组件",
        "file": "src/components/RichTableHooks/SortOrder.js",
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
            "nextState",
            "calcChangedSortCols"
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
      },
      {
        "name": "SelectButton",
        "label": "SelectButton",
        "dir": "thirdpty/prime-react/components/selectbutton/SelectButton.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/selectbutton/SelectButton.js",
        "lines": 529,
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
            "classnames"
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
        "name": "SelectButtonItem",
        "label": "SelectButtonItem",
        "dir": "thirdpty/prime-react/components/selectbutton/SelectButtonItem.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/selectbutton/SelectButtonItem.js",
        "lines": 340,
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
            "classnames"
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
        "name": "TieredMenu",
        "label": "菜单导航",
        "dir": "thirdpty/prime-react/components/tieredmenu/TieredMenu.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/tieredmenu/TieredMenu.js",
        "lines": 403,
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
            "prop-types",
            "classnames"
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
        "name": "TieredMenuSub",
        "label": "菜单导航",
        "dir": "thirdpty/prime-react/components/tieredmenu/TieredMenuSub.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/tieredmenu/TieredMenuSub.js",
        "lines": 577,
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
            "classnames"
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
        "name": "Tree",
        "label": "Tree",
        "dir": "thirdpty/prime-react/components/tree/Tree.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/tree/Tree.js",
        "lines": 921,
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
            "classnames"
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
        "name": "UITreeNode",
        "label": "UITreeNode",
        "dir": "thirdpty/prime-react/components/tree/UITreeNode.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/tree/UITreeNode.js",
        "lines": 1277,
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
            "classnames"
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
        "name": "Accordion",
        "label": "Accordion",
        "dir": "thirdpty/prime-react/components/accordion/Accordion.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/accordion/Accordion.js",
        "lines": 510,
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
            "classnames",
            "react-transition-group"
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
        "name": "Authorized",
        "label": "Authorized",
        "dir": "src/pages/Authorized",
        "type": "功能目录",
        "file": "src/pages/Authorized/index.js",
        "lines": 62,
        "fileCount": 1,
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
            "dva"
          ],
          "elements": [
            "Redirect",
            "LicenseManagementMod"
          ],
          "props": [
            "login"
          ],
          "state": [
            "valid"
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
              "file": "src/pages/Authorized/index.js",
              "lines": 62
            }
          ]
        }
      },
      {
        "name": "Logo",
        "label": "日志",
        "dir": "src/components/BasicHeader/Logo.tsx",
        "type": "自研组件",
        "file": "src/components/BasicHeader/Logo.tsx",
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
            "Logo",
            "default"
          ],
          "imports": [
            "react",
            "antd"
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
      },
      {
        "name": "BreadCrumb",
        "label": "BreadCrumb",
        "dir": "thirdpty/prime-react/components/breadcrumb/BreadCrumb.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/breadcrumb/BreadCrumb.js",
        "lines": 359,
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
            "classnames"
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
        "name": "Button",
        "label": "Button",
        "dir": "thirdpty/prime-react/components/button/Button.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/button/Button.js",
        "lines": 341,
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
            "classnames"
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
        "name": "Captcha",
        "label": "Captcha",
        "dir": "thirdpty/prime-react/components/captcha/Captcha.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/captcha/Captcha.js",
        "lines": 334,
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
        "name": "Card",
        "label": "Card",
        "dir": "thirdpty/prime-react/components/card/Card.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/card/Card.js",
        "lines": 314,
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
            "prop-types",
            "classnames"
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
        "name": "Carousel",
        "label": "Carousel",
        "dir": "thirdpty/prime-react/components/carousel/Carousel.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/carousel/Carousel.js",
        "lines": 1172,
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
            "classnames"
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
        "name": "Chart",
        "label": "可视化看板",
        "dir": "thirdpty/prime-react/components/chart/Chart.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/chart/Chart.js",
        "lines": 332,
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
            "prop-types",
            "chart.js",
            "classnames"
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
        "name": "Checkbox",
        "label": "Checkbox",
        "dir": "thirdpty/prime-react/components/checkbox/Checkbox.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/checkbox/Checkbox.js",
        "lines": 404,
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
            "classnames"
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
        "name": "Chips",
        "label": "Chips",
        "dir": "thirdpty/prime-react/components/chips/Chips.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/chips/Chips.js",
        "lines": 653,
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
            "classnames"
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
        "name": "Column",
        "label": "Column",
        "dir": "thirdpty/prime-react/components/column/Column.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/column/Column.js",
        "lines": 232,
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
        "name": "ColumnGroup",
        "label": "ColumnGroup",
        "dir": "thirdpty/prime-react/components/columngroup/ColumnGroup.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/columngroup/ColumnGroup.js",
        "lines": 120,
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
        "name": "ContextMenu",
        "label": "菜单导航",
        "dir": "thirdpty/prime-react/components/contextmenu/ContextMenu.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/contextmenu/ContextMenu.js",
        "lines": 752,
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
            "classnames",
            "react-dom"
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
        "name": "DataScroller",
        "label": "DataScroller",
        "dir": "thirdpty/prime-react/components/datascroller/DataScroller.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/datascroller/DataScroller.js",
        "lines": 495,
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
            "classnames"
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
        "name": "DataView",
        "label": "DataView",
        "dir": "thirdpty/prime-react/components/dataview/DataView.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/dataview/DataView.js",
        "lines": 767,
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
            "classnames"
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
        "name": "DeferredContent",
        "label": "DeferredContent",
        "dir": "thirdpty/prime-react/components/deferredcontent/DeferredContent.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/deferredcontent/DeferredContent.js",
        "lines": 293,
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
        "name": "Dialog",
        "label": "日志",
        "dir": "thirdpty/prime-react/components/dialog/Dialog.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/dialog/Dialog.js",
        "lines": 820,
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
            "prop-types",
            "classnames",
            "react-transition-group"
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
        "name": "EditFollowUp",
        "label": "EditFollowUp",
        "dir": "src/pages/EditFollowUp",
        "type": "功能目录",
        "file": "src/pages/EditFollowUp/FollowUpPane/index.js",
        "lines": 153,
        "fileCount": 7,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "FollowUpToolbar",
            "default"
          ],
          "imports": [
            "react",
            "dva",
            "antd",
            "uuid",
            "umi-plugin-react",
            "braft-editor",
            "classnames",
            "umi"
          ],
          "elements": [
            "BraftEditor",
            "RichTableHooks",
            "GoBack",
            "SaveFollowUp",
            "SubmitFollowUp",
            "Layout",
            "PHeader",
            "Content",
            "HistoryTable",
            "DiagnosePane",
            "FollowUpToolbar",
            "Spin",
            "FollowUpPane",
            "Tooltip",
            "Icon"
          ],
          "props": [
            "onChange",
            "getHeaders",
            "updateRecords",
            "paneFrameLoading",
            "folowUpContentLoading",
            "folloUpInfo",
            "saveFollowUpReport",
            "submitFollowUpReport"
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
              "file": "src/pages/EditFollowUp/FollowUpPane/index.js",
              "lines": 153
            },
            {
              "file": "src/pages/EditFollowUp/DiagnosePane/index.js",
              "lines": 100
            },
            {
              "file": "src/pages/EditFollowUp/EditFollowUp.less",
              "lines": 89
            },
            {
              "file": "src/pages/EditFollowUp/EditFollowUp.js",
              "lines": 60
            },
            {
              "file": "src/pages/EditFollowUp/HistoryTable/index.js",
              "lines": 60
            },
            {
              "file": "src/pages/EditFollowUp/FollowUpToolbar/SaveFollowUp.js",
              "lines": 58
            },
            {
              "file": "src/pages/EditFollowUp/FollowUpToolbar/SubmitFollowUp.js",
              "lines": 58
            },
            {
              "file": "src/pages/EditFollowUp/DiagnosePane/index.less",
              "lines": 49
            },
            {
              "file": "src/pages/EditFollowUp/FollowUpToolbar/styles.less",
              "lines": 39
            },
            {
              "file": "src/pages/EditFollowUp/FollowUpToolbar/GoBack.js",
              "lines": 37
            },
            {
              "file": "src/pages/EditFollowUp/FollowUpToolbar/index.js",
              "lines": 24
            },
            {
              "file": "src/pages/EditFollowUp/HistoryTable/index.less",
              "lines": 22
            },
            {
              "file": "src/pages/EditFollowUp/FollowUpPane/index.less",
              "lines": 11
            }
          ]
        }
      },
      {
        "name": "Editor",
        "label": "编辑器",
        "dir": "thirdpty/prime-react/components/editor/Editor.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/editor/Editor.js",
        "lines": 528,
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
            "classnames",
            "quill"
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
        "name": "EditReport",
        "label": "报表分析",
        "dir": "src/pages/EditReport",
        "type": "功能目录",
        "file": "src/pages/EditReport/ExamPane/HistoryTable/index.js",
        "lines": 565,
        "fileCount": 7,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "extraColumns",
            "ImgCapture",
            "VideoCamera",
            "ImgSelector",
            "ImgAnnotation",
            "default"
          ],
          "imports": [
            "react",
            "antd",
            "dva",
            "react-viewer",
            "classnames",
            "umi",
            "fabric",
            "video-react",
            "react-dom",
            "react-picture-annotation"
          ],
          "elements": [
            "IProps",
            "IConnectedProps",
            "ConectedProps",
            "HTMLElement",
            "IReferenceDocProps",
            "Tooltip",
            "Icon",
            "Divider",
            "Popconfirm",
            "ReactPictureAnnotation"
          ],
          "props": [
            "reportActionsEnable",
            "editReport",
            "measureValList",
            "picFileList",
            "dispatch",
            "activeImgTuple",
            "activeSource",
            "editingImg",
            "url",
            "key",
            "imgs",
            "onImgClick",
            "activeKey",
            "onCheckChange",
            "readonly",
            "loading",
            "sources",
            "dataSource",
            "selectedNode",
            "form",
            "onClose"
          ],
          "state": [
            "visible",
            "noTemPic",
            "previewVisible"
          ],
          "apis": [
            "fetch"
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
              "file": "src/pages/EditReport/ExamPane/HistoryTable/index.js",
              "lines": 565
            },
            {
              "file": "src/pages/EditReport/ExamPane/Sr/srModel.ts",
              "lines": 512
            },
            {
              "file": "src/pages/EditReport/ExamPane/Knowledgebase/styles.less",
              "lines": 486
            },
            {
              "file": "src/pages/EditReport/ExamPane/ImgCapture/index.tsx",
              "lines": 444
            },
            {
              "file": "src/pages/EditReport/ExamPane/Knowledgebase/CategoryTree.js",
              "lines": 442
            },
            {
              "file": "src/pages/EditReport/Printable/index.js",
              "lines": 439
            },
            {
              "file": "src/pages/EditReport/ExamPane/VideoCamera/index.tsx",
              "lines": 433
            },
            {
              "file": "src/pages/EditReport/ExamPane/Sr/Sr.tsx",
              "lines": 419
            },
            {
              "file": "src/pages/EditReport/TableTemplate/RichEditInput.js",
              "lines": 394
            },
            {
              "file": "src/pages/EditReport/TableTemplate/CommonInput/Core.tsx",
              "lines": 378
            },
            {
              "file": "src/pages/EditReport/TableTemplate/styles.less",
              "lines": 355
            },
            {
              "file": "src/pages/EditReport/ExamPane/ImgSelector/index.tsx",
              "lines": 318
            },
            {
              "file": "src/pages/EditReport/ExamPane/KeywordPan/ActionPop.js",
              "lines": 302
            },
            {
              "file": "src/pages/EditReport/ExamPane/Knowledgebase/ReferenceDoc/index.tsx",
              "lines": 302
            },
            {
              "file": "src/pages/EditReport/ExamPane/Knowledgebase/UpdateNode/StructuredOptionsForm.tsx",
              "lines": 294
            },
            {
              "file": "src/pages/EditReport/ExamPane/ImgAnnotation/index.tsx",
              "lines": 265
            },
            {
              "file": "src/pages/EditReport/BtnsModals/SaveReport.js",
              "lines": 250
            },
            {
              "file": "src/pages/EditReport/ExamPane/HistoryTable/SearchBar/index.tsx",
              "lines": 248
            },
            {
              "file": "src/pages/EditReport/BtnsModals/SrSaveAs.tsx",
              "lines": 242
            },
            {
              "file": "src/pages/EditReport/ExamPane/Acr/TopBar.tsx",
              "lines": 238
            },
            {
              "file": "src/pages/EditReport/ExamPane/Acr/index.tsx",
              "lines": 238
            },
            {
              "file": "src/pages/EditReport/ExamPane/Knowledgebase/SearchTable.js",
              "lines": 222
            },
            {
              "file": "src/pages/EditReport/EditReport.js",
              "lines": 221
            },
            {
              "file": "src/pages/EditReport/ExamPane/DoctorAdvice/index.js",
              "lines": 206
            },
            {
              "file": "src/pages/EditReport/VerboseBar/CriticalBtn/index.tsx",
              "lines": 205
            },
            {
              "file": "src/pages/EditReport/BtnsModals/QualityControl.tsx",
              "lines": 202
            },
            {
              "file": "src/pages/EditReport/ExamPane/Knowledgebase/UpdateNode/UpdateNodeIcon.js",
              "lines": 199
            },
            {
              "file": "src/pages/EditReport/ExamPane/VideoCamera/style.less",
              "lines": 194
            },
            {
              "file": "src/pages/EditReport/ExamPane/Icd10/index.js",
              "lines": 186
            },
            {
              "file": "src/pages/EditReport/ExamPane/Index.js",
              "lines": 180
            },
            {
              "file": "src/pages/EditReport/ExamPane/ReportApplyFormset/index.tsx",
              "lines": 178
            },
            {
              "file": "src/pages/EditReport/ExamPane/Knowledgebase/AddLeafNode/AddLeafNodeIcon.js",
              "lines": 175
            },
            {
              "file": "src/pages/EditReport/ExamPane/ZValue/index.js",
              "lines": 174
            },
            {
              "file": "src/pages/EditReport/ExamPane/Sr/style.less",
              "lines": 173
            },
            {
              "file": "src/pages/EditReport/BtnsModals/AuthWrap.js",
              "lines": 172
            },
            {
              "file": "src/pages/EditReport/Render/RenderContent.js",
              "lines": 168
            },
            {
              "file": "src/pages/EditReport/ExamPane/ImgManager/index.tsx",
              "lines": 164
            },
            {
              "file": "src/pages/EditReport/ExamPane/ImgCapture/style.less",
              "lines": 161
            },
            {
              "file": "src/pages/EditReport/VerboseBar/CriticalBtn/List/index.tsx",
              "lines": 161
            },
            {
              "file": "src/pages/EditReport/BtnsModals/LinkExam/index.js",
              "lines": 159
            }
          ]
        }
      },
      {
        "name": "Exception",
        "label": "Exception",
        "dir": "src/pages/Exception",
        "type": "功能目录",
        "file": "src/pages/Exception/403.js",
        "lines": 8,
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
            "umi"
          ],
          "elements": [
            "Exception"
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
              "file": "src/pages/Exception/403.js",
              "lines": 8
            },
            {
              "file": "src/pages/Exception/404.js",
              "lines": 8
            },
            {
              "file": "src/pages/Exception/500.js",
              "lines": 8
            }
          ]
        }
      },
      {
        "name": "ExpandedDivider",
        "label": "ExpandedDivider",
        "dir": "src/pages/ExpandedDivider",
        "type": "功能目录",
        "file": "src/pages/ExpandedDivider/index.js",
        "lines": 119,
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
            "dva",
            "antd"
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
              "file": "src/pages/ExpandedDivider/index.js",
              "lines": 119
            },
            {
              "file": "src/pages/ExpandedDivider/index.less",
              "lines": 54
            }
          ]
        }
      },
      {
        "name": "ExtendMenu",
        "label": "菜单导航",
        "dir": "src/pages/ExtendMenu",
        "type": "功能目录",
        "file": "src/pages/ExtendMenu/constants.ts",
        "lines": 15,
        "fileCount": 4,
        "empty": "",
        "pattern": "list",
        "patternLabel": "卡片列表",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "enum",
            "getActionType",
            "getTarget",
            "getUrl",
            "default"
          ],
          "imports": [
            "react",
            "antd",
            "dva"
          ],
          "elements": [
            "Modal",
            "Spin"
          ],
          "props": [
            "processOK",
            "processCancel",
            "closeFrame"
          ],
          "state": [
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
              "file": "src/pages/ExtendMenu/ResultChooseModal.js",
              "lines": 120
            },
            {
              "file": "src/pages/ExtendMenu/ResultShowFrame.js",
              "lines": 67
            },
            {
              "file": "src/pages/ExtendMenu/constants.ts",
              "lines": 15
            },
            {
              "file": "src/pages/ExtendMenu/utils.js",
              "lines": 12
            },
            {
              "file": "src/pages/ExtendMenu/styles.less",
              "lines": 10
            }
          ]
        }
      },
      {
        "name": "Fieldset",
        "label": "Fieldset",
        "dir": "thirdpty/prime-react/components/fieldset/Fieldset.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/fieldset/Fieldset.js",
        "lines": 424,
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
            "classnames",
            "react-transition-group"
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
        "name": "FileUpload",
        "label": "文件管理",
        "dir": "thirdpty/prime-react/components/fileupload/FileUpload.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/fileupload/FileUpload.js",
        "lines": 965,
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
            "classnames"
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
        "name": "FollowUp",
        "label": "FollowUp",
        "dir": "src/pages/FollowUp",
        "type": "功能目录",
        "file": "src/pages/FollowUp/ToolBar/index.js",
        "lines": 69,
        "fileCount": 7,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "FollowUp",
            "LeftPan",
            "default"
          ],
          "imports": [
            "react",
            "antd",
            "dva",
            "umi-plugin-react",
            "classnames",
            "umi"
          ],
          "elements": [
            "PHeader",
            "Layout",
            "Sider",
            "LeftPane",
            "Content",
            "Main",
            "RichTableHooks",
            "MenuItems",
            "Icon"
          ],
          "props": [
            "workStationSetting",
            "workStation",
            "openFollowUpLoading",
            "openFollowUpReport",
            "cancelFollowUp",
            "updateRecords",
            "getHistoryWorkList",
            "exportFollowUpHandler",
            "collapse"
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
              "file": "src/pages/FollowUp/WorkList/list.js",
              "lines": 121
            },
            {
              "file": "src/pages/FollowUp/ToolBar/ExportFollowUp.js",
              "lines": 69
            },
            {
              "file": "src/pages/FollowUp/ToolBar/index.js",
              "lines": 69
            },
            {
              "file": "src/pages/FollowUp/index.js",
              "lines": 53
            },
            {
              "file": "src/pages/FollowUp/HistoryList/index.js",
              "lines": 44
            },
            {
              "file": "src/pages/FollowUp/CardList/index.less",
              "lines": 39
            },
            {
              "file": "src/pages/FollowUp/index.less",
              "lines": 37
            },
            {
              "file": "src/pages/FollowUp/CardList/index.js",
              "lines": 36
            },
            {
              "file": "src/pages/FollowUp/main.js",
              "lines": 33
            },
            {
              "file": "src/pages/FollowUp/HistoryList/index.less",
              "lines": 23
            },
            {
              "file": "src/pages/FollowUp/ToolBar/index.less",
              "lines": 22
            },
            {
              "file": "src/pages/FollowUp/WorkList/list.less",
              "lines": 19
            },
            {
              "file": "src/pages/FollowUp/mainLazy.js",
              "lines": 9
            },
            {
              "file": "src/pages/FollowUp/LeftPane/index.js",
              "lines": 7
            }
          ]
        }
      },
      {
        "name": "FramePlayer",
        "label": "FramePlayer",
        "dir": "src/components/FramePlayer/FramePlayer.tsx",
        "type": "自研组件",
        "file": "src/components/FramePlayer/FramePlayer.tsx",
        "lines": 231,
        "fileCount": 1,
        "empty": "",
        "pattern": "settings",
        "patternLabel": "设置配置",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "FramePlayer",
            "default"
          ],
          "imports": [
            "react",
            "mobx-react",
            "antd"
          ],
          "elements": [
            "IProps"
          ],
          "props": [
            "stateRef",
            "sources",
            "fps"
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
        "name": "FullCalendar",
        "label": "FullCalendar",
        "dir": "thirdpty/prime-react/components/fullcalendar/FullCalendar.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/fullcalendar/FullCalendar.js",
        "lines": 290,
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
            "@fullcalendar/core"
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
        "name": "GMap",
        "label": "地图",
        "dir": "thirdpty/prime-react/components/gmap/GMap.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/gmap/GMap.js",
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
        "name": "His",
        "label": "His",
        "dir": "src/pages/His",
        "type": "功能目录",
        "file": "src/pages/His/constants.ts",
        "lines": 21,
        "fileCount": 4,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "enum",
            "getActionType",
            "getTarget",
            "getUrl",
            "getCommand",
            "default"
          ],
          "imports": [
            "react",
            "antd",
            "dva",
            "lodash"
          ],
          "elements": [
            "Modal",
            "Spin"
          ],
          "props": [
            "loadTableData",
            "processCancel",
            "processOK",
            "closeFrame"
          ],
          "state": [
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
              "file": "src/pages/His/ResultChooseModal.js",
              "lines": 158
            },
            {
              "file": "src/pages/His/ResultShowFrame.js",
              "lines": 79
            },
            {
              "file": "src/pages/His/constants.ts",
              "lines": 21
            },
            {
              "file": "src/pages/His/utils.js",
              "lines": 16
            },
            {
              "file": "src/pages/His/styles.less",
              "lines": 10
            }
          ]
        }
      },
      {
        "name": "Core",
        "label": "Core",
        "dir": "src/components/ImgCode/Core.tsx",
        "type": "自研组件",
        "file": "src/components/ImgCode/Core.tsx",
        "lines": 58,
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
            "width",
            "height",
            "type",
            "value",
            "size"
          ],
          "state": [
            "code"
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
        "name": "ImgLine",
        "label": "ImgLine",
        "dir": "src/components/ImgHolder/ImgLine.js",
        "type": "自研组件",
        "file": "src/components/ImgHolder/ImgLine.js",
        "lines": 123,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "ImgLine",
            "default"
          ],
          "imports": [
            "react",
            "prop-types",
            "dva"
          ],
          "elements": [],
          "props": [
            "reportTableData",
            "infoPosition",
            "height"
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
        "name": "Inplace",
        "label": "Inplace",
        "dir": "thirdpty/prime-react/components/inplace/Inplace.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/inplace/Inplace.js",
        "lines": 434,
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
            "classnames"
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
        "name": "InputMask",
        "label": "InputMask",
        "dir": "thirdpty/prime-react/components/inputmask/InputMask.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/inputmask/InputMask.js",
        "lines": 901,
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
            "react-dom"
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
        "name": "InputNumber",
        "label": "InputNumber",
        "dir": "thirdpty/prime-react/components/inputnumber/InputNumber.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/inputnumber/InputNumber.js",
        "lines": 1260,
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
            "classnames"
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
        "name": "InputSwitch",
        "label": "InputSwitch",
        "dir": "thirdpty/prime-react/components/inputswitch/InputSwitch.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/inputswitch/InputSwitch.js",
        "lines": 424,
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
            "classnames"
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
        "name": "InputText",
        "label": "InputText",
        "dir": "thirdpty/prime-react/components/inputtext/InputText.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/inputtext/InputText.js",
        "lines": 347,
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
            "classnames"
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
        "name": "InputTextarea",
        "label": "InputTextarea",
        "dir": "thirdpty/prime-react/components/inputtextarea/InputTextarea.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/inputtextarea/InputTextarea.js",
        "lines": 403,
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
            "classnames"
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
        "name": "KeyFilter",
        "label": "KeyFilter",
        "dir": "thirdpty/prime-react/components/keyfilter/KeyFilter.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/keyfilter/KeyFilter.js",
        "lines": 202,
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
          "props": [
            "length"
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
        "name": "Lightbox",
        "label": "Lightbox",
        "dir": "thirdpty/prime-react/components/lightbox/Lightbox.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/lightbox/Lightbox.js",
        "lines": 573,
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
            "classnames"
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
        "name": "Login",
        "label": "登录",
        "dir": "src/pages/Login",
        "type": "功能目录",
        "file": "src/pages/Login/index.js",
        "lines": 262,
        "fileCount": 2,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Login",
            "default"
          ],
          "imports": [
            "react",
            "umi",
            "dva",
            "antd"
          ],
          "elements": [
            "Modal",
            "Icon"
          ],
          "props": [
            "dispatch"
          ],
          "state": [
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
              "file": "src/pages/Login/index.js",
              "lines": 262
            },
            {
              "file": "src/pages/Login/Login.less",
              "lines": 215
            },
            {
              "file": "src/pages/Login/ForceLoginMod/index.js",
              "lines": 129
            }
          ]
        }
      },
      {
        "name": "MegaMenu",
        "label": "菜单导航",
        "dir": "thirdpty/prime-react/components/megamenu/MegaMenu.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/megamenu/MegaMenu.js",
        "lines": 773,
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
            "classnames"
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
        "name": "Menu",
        "label": "菜单导航",
        "dir": "thirdpty/prime-react/components/menu/Menu.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/menu/Menu.js",
        "lines": 576,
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
            "prop-types",
            "classnames"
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
        "name": "Message",
        "label": "消息通知",
        "dir": "thirdpty/prime-react/components/message/Message.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/message/Message.js",
        "lines": 258,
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
            "classnames"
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
        "name": "OrganizationChart",
        "label": "可视化看板",
        "dir": "thirdpty/prime-react/components/organizationchart/OrganizationChart.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/organizationchart/OrganizationChart.js",
        "lines": 650,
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
            "prop-types",
            "classnames"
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
        "name": "OverlayPanel",
        "label": "OverlayPanel",
        "dir": "thirdpty/prime-react/components/overlaypanel/OverlayPanel.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/overlaypanel/OverlayPanel.js",
        "lines": 432,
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
            "classnames"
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
        "name": "Panel",
        "label": "Panel",
        "dir": "thirdpty/prime-react/components/panel/Panel.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/panel/Panel.js",
        "lines": 409,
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
            "classnames",
            "react-transition-group"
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
        "name": "PanelMenu",
        "label": "菜单导航",
        "dir": "thirdpty/prime-react/components/panelmenu/PanelMenu.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/panelmenu/PanelMenu.js",
        "lines": 614,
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
            "classnames",
            "react-transition-group"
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
        "name": "PPM",
        "label": "PPM",
        "dir": "src/pages/PPM",
        "type": "功能目录",
        "file": "src/pages/PPM/index.js",
        "lines": 214,
        "fileCount": 7,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "DistributeBtn",
            "ForwardBtn",
            "default"
          ],
          "imports": [
            "react",
            "antd",
            "dva",
            "classnames",
            "lodash",
            "umi",
            "umi-plugin-react",
            "@ant-design/icons"
          ],
          "elements": [
            "IAction",
            "HTMLInputElement",
            "Empty",
            "Modal",
            "Option",
            "ResultChooseModal",
            "RichTableHooks",
            "IProps",
            "Menu",
            "Tooltip"
          ],
          "props": [
            "personId",
            "personName",
            "updateTrackExam",
            "updateRecords",
            "selectedRecord",
            "examIdes",
            "dispatch",
            "IsIntegPPMMyWorklist"
          ],
          "state": [
            "pauseReason"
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
              "file": "src/pages/PPM/Rebuild.js",
              "lines": 353
            },
            {
              "file": "src/pages/PPM/Operation.js",
              "lines": 219
            },
            {
              "file": "src/pages/PPM/index.js",
              "lines": 214
            },
            {
              "file": "src/pages/PPM/DistributeBtn/store.ts",
              "lines": 190
            },
            {
              "file": "src/pages/PPM/ForwardBtn/store.ts",
              "lines": 190
            },
            {
              "file": "src/pages/PPM/DistributeBtn/index.tsx",
              "lines": 150
            },
            {
              "file": "src/pages/PPM/ForwardBtn/index.tsx",
              "lines": 144
            },
            {
              "file": "src/pages/PPM/List/index.less",
              "lines": 113
            },
            {
              "file": "src/pages/PPM/index.less",
              "lines": 96
            },
            {
              "file": "src/pages/PPM/List/index.js",
              "lines": 73
            },
            {
              "file": "src/pages/PPM/rebuild.less",
              "lines": 60
            },
            {
              "file": "src/pages/PPM/CustomeMenu/index.tsx",
              "lines": 53
            },
            {
              "file": "src/pages/PPM/DistributeBtn/style.less",
              "lines": 40
            },
            {
              "file": "src/pages/PPM/ForwardBtn/style.less",
              "lines": 40
            },
            {
              "file": "src/pages/PPM/SendBackBtn.tsx",
              "lines": 39
            },
            {
              "file": "src/pages/PPM/CustomeMenu/index.less",
              "lines": 4
            }
          ]
        }
      },
      {
        "name": "PrintControl",
        "label": "PrintControl",
        "dir": "src/pages/PrintControl",
        "type": "功能目录",
        "file": "src/pages/PrintControl/index.js",
        "lines": 1337,
        "fileCount": 7,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "react",
            "antd",
            "dva",
            "classnames",
            "moment",
            "umi-plugin-react",
            "umi",
            "prop-types",
            "react-viewer",
            "lodash"
          ],
          "elements": [
            "Option"
          ],
          "props": [
            "imgList",
            "checked",
            "currentImg",
            "flag",
            "onChange",
            "updateRelatedPrinterClickRowKey",
            "getRelatedPrinterData",
            "updateRelatedPrinterVisible",
            "saveRelatedPrinterData",
            "getPrintTaskData",
            "updatePrintTaskVisible",
            "terminatePrint",
            "record",
            "handleSave",
            "printerData",
            "children",
            "dataIndex",
            "printerId",
            "editable",
            "title",
            "index"
          ],
          "state": [
            "sizePage",
            "size",
            "margin",
            "zoomRate",
            "imgIndex",
            "mouseUp",
            "mouseX",
            "mouseY",
            "showZoomRte",
            "viewerVisible",
            "viewerImgs",
            "selectedRowKeys",
            "indeterminate",
            "checkAll"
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
              "file": "src/pages/PrintControl/index.js",
              "lines": 1337
            },
            {
              "file": "src/pages/PrintControl/FilmPrint/index.js",
              "lines": 507
            },
            {
              "file": "src/pages/PrintControl/ImagePreviewer/queryTable.js",
              "lines": 448
            },
            {
              "file": "src/pages/PrintControl/ImagePreviewer/index.js",
              "lines": 398
            },
            {
              "file": "src/pages/PrintControl/OperationList/AutoPrintRuleSetting/index.js",
              "lines": 381
            },
            {
              "file": "src/pages/PrintControl/FilmPrint/FilmPrintTask/unRelatedFilmList.js",
              "lines": 335
            },
            {
              "file": "src/pages/PrintControl/List/index.js",
              "lines": 301
            },
            {
              "file": "src/pages/PrintControl/FilmPrint/FilmPrintTask/allFilmList.js",
              "lines": 292
            },
            {
              "file": "src/pages/PrintControl/OperationList/RelatedPrinter/index.js",
              "lines": 246
            },
            {
              "file": "src/pages/PrintControl/FilmPrint/FilmPrintTask/configModaity.js",
              "lines": 236
            },
            {
              "file": "src/pages/PrintControl/FilmPrint/FilmPrintTask/allSearchBar.js",
              "lines": 211
            },
            {
              "file": "src/pages/PrintControl/index.less",
              "lines": 184
            },
            {
              "file": "src/pages/PrintControl/OperationList/PrintTask/index.js",
              "lines": 183
            },
            {
              "file": "src/pages/PrintControl/OperationList/PrintLog/printerTask.js",
              "lines": 175
            },
            {
              "file": "src/pages/PrintControl/OperationList/PrintLog/filmTask.js",
              "lines": 166
            },
            {
              "file": "src/pages/PrintControl/FilmPrint/FilmPrintTask/index.js",
              "lines": 147
            },
            {
              "file": "src/pages/PrintControl/FilmPrint/FilmPrintTask/relatedFilmList.js",
              "lines": 138
            },
            {
              "file": "src/pages/PrintControl/OperationList/PrintLog/printerTaskSearchBar.js",
              "lines": 127
            },
            {
              "file": "src/pages/PrintControl/ImagePreviewer/index.less",
              "lines": 125
            },
            {
              "file": "src/pages/PrintControl/OperationList/PrintLog/index.js",
              "lines": 125
            },
            {
              "file": "src/pages/PrintControl/reprint.js",
              "lines": 122
            },
            {
              "file": "src/pages/PrintControl/utils.js",
              "lines": 116
            },
            {
              "file": "src/pages/PrintControl/List/index.less",
              "lines": 111
            },
            {
              "file": "src/pages/PrintControl/FilmPrint/FilmPrintTask/unRelatedSearchBar.js",
              "lines": 109
            },
            {
              "file": "src/pages/PrintControl/imagePreviewerModal.js",
              "lines": 83
            },
            {
              "file": "src/pages/PrintControl/OperationList/ExtendCheckModal.js",
              "lines": 75
            },
            {
              "file": "src/pages/PrintControl/FilmPrint/index.less",
              "lines": 68
            },
            {
              "file": "src/pages/PrintControl/FilmPrint/FilmPrintTask/index.less",
              "lines": 55
            },
            {
              "file": "src/pages/PrintControl/OperationList/RelatedPrinter/index.less",
              "lines": 22
            },
            {
              "file": "src/pages/PrintControl/OperationList/AutoPrintRuleSetting/index.less",
              "lines": 13
            },
            {
              "file": "src/pages/PrintControl/OperationList/PrintLog/index.less",
              "lines": 9
            },
            {
              "file": "src/pages/PrintControl/OperationList/PrintTask/index.less",
              "lines": 9
            },
            {
              "file": "src/pages/PrintControl/FilmPrint/HistoryPrint/index.js",
              "lines": 7
            }
          ]
        }
      },
      {
        "name": "ProgressBar",
        "label": "ProgressBar",
        "dir": "thirdpty/prime-react/components/progressbar/ProgressBar.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/progressbar/ProgressBar.js",
        "lines": 311,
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
            "classnames"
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
        "name": "ProgressSpinner",
        "label": "ProgressSpinner",
        "dir": "thirdpty/prime-react/components/progressspinner/ProgressSpinner.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/progressspinner/ProgressSpinner.js",
        "lines": 253,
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
            "classnames"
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
        "name": "QualityControl",
        "label": "QualityControl",
        "dir": "src/pages/QualityControl",
        "type": "功能目录",
        "file": "src/pages/QualityControl/ConfigureQCTemplate/index.js",
        "lines": 649,
        "fileCount": 7,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "EditQCTemplates",
            "AssessList",
            "ResultList",
            "QualityControl",
            "MultiPageExams",
            "SameResultList",
            "default"
          ],
          "imports": [
            "react",
            "antd",
            "dva",
            "umi",
            "primereact",
            "lodash",
            "umi-plugin-react"
          ],
          "elements": [
            "Icon",
            "Tooltip",
            "OperationList",
            "AdvancedSearchModal",
            "AssessList",
            "SameResultList",
            "SearchBar",
            "TableList"
          ],
          "props": [
            "editQCTemplate",
            "loading",
            "qualityControlAssessList",
            "qualityControlResultList",
            "workStationSetting",
            "workStation",
            "field",
            "onCollapseChange",
            "dispatch",
            "list",
            "columns",
            "pagination",
            "filters",
            "collapse",
            "menuItemsLoading"
          ],
          "state": [
            "collapsed"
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
              "file": "src/pages/QualityControl/ConfigureQCTemplate/qualityControlTemplateTable.js",
              "lines": 908
            },
            {
              "file": "src/pages/QualityControl/ConfigureQCTemplate/targetSetTree.js",
              "lines": 869
            },
            {
              "file": "src/pages/QualityControl/ConfigureQCTemplate/index.js",
              "lines": 649
            },
            {
              "file": "src/pages/QualityControl/ConfigureQCTemplate/CreateModals/createTemplateModal.js",
              "lines": 639
            },
            {
              "file": "src/pages/QualityControl/ConfigureQCTemplate/targetTable.js",
              "lines": 538
            },
            {
              "file": "src/pages/QualityControl/ConfigureQCTemplate/qualityControlResultTable.js",
              "lines": 476
            },
            {
              "file": "src/pages/QualityControl/ResultWorkList/searchBar.js",
              "lines": 460
            },
            {
              "file": "src/pages/QualityControl/AssessWorkList/AssessList/index.js",
              "lines": 429
            },
            {
              "file": "src/pages/QualityControl/ResultWorkList/index.js",
              "lines": 422
            },
            {
              "file": "src/pages/QualityControl/AssessWorkList/SameResultList/tableList.js",
              "lines": 400
            },
            {
              "file": "src/pages/QualityControl/ConfigureQCTemplate/CreateModals/createTargetModal.js",
              "lines": 259
            },
            {
              "file": "src/pages/QualityControl/ConfigureQCTemplate/modalTabTreeHeader.js",
              "lines": 242
            },
            {
              "file": "src/pages/QualityControl/AssessWorkList/operationList.js",
              "lines": 240
            },
            {
              "file": "src/pages/QualityControl/ConfigureQCTemplate/CreateModals/createResultModal.js",
              "lines": 224
            },
            {
              "file": "src/pages/QualityControl/index.js",
              "lines": 219
            },
            {
              "file": "src/pages/QualityControl/ConfigureQCTemplate/CreateModals/setKeyModal.js",
              "lines": 206
            },
            {
              "file": "src/pages/QualityControl/ConfigureQCTemplate/CreateModals/setEssentialModal.js",
              "lines": 193
            },
            {
              "file": "src/pages/QualityControl/AssessWorkList/SameResultList/searchBar.js",
              "lines": 184
            },
            {
              "file": "src/pages/QualityControl/ConfigureQCTemplate/CreateModals/modifyTargetSetName.js",
              "lines": 179
            },
            {
              "file": "src/pages/QualityControl/ConfigureQCTemplate/modalTab.js",
              "lines": 139
            },
            {
              "file": "src/pages/QualityControl/ResultWorkList/index.less",
              "lines": 134
            },
            {
              "file": "src/pages/QualityControl/ConfigureQCTemplate/index.less",
              "lines": 104
            },
            {
              "file": "src/pages/QualityControl/index.less",
              "lines": 98
            },
            {
              "file": "src/pages/QualityControl/AssessWorkList/editResultModal.js",
              "lines": 96
            },
            {
              "file": "src/pages/QualityControl/ConfigureQCTemplate/modal.less",
              "lines": 92
            },
            {
              "file": "src/pages/QualityControl/ResultWorkList/operationList.js",
              "lines": 91
            },
            {
              "file": "src/pages/QualityControl/ResultWorkList/searchBar.less",
              "lines": 89
            },
            {
              "file": "src/pages/QualityControl/AssessWorkList/SameResultList/index.less",
              "lines": 85
            },
            {
              "file": "src/pages/QualityControl/menuItems.less",
              "lines": 82
            },
            {
              "file": "src/pages/QualityControl/AssessWorkList/SameResultList/viewResultModal.js",
              "lines": 74
            },
            {
              "file": "src/pages/QualityControl/ResultWorkList/viewResultModal.js",
              "lines": 74
            },
            {
              "file": "src/pages/QualityControl/ConfigureQCTemplate/CreateModals/viewTemplateModal.js",
              "lines": 70
            },
            {
              "file": "src/pages/QualityControl/AssessWorkList/index.less",
              "lines": 53
            },
            {
              "file": "src/pages/QualityControl/CollapseToggle/index.js",
              "lines": 46
            },
            {
              "file": "src/pages/QualityControl/CollapseToggle/collapseToggle.js",
              "lines": 45
            },
            {
              "file": "src/pages/QualityControl/ConfigureQCTemplate/modalTabTree.js",
              "lines": 45
            },
            {
              "file": "src/pages/QualityControl/AssessWorkList/index.js",
              "lines": 30
            },
            {
              "file": "src/pages/QualityControl/util.js",
              "lines": 26
            },
            {
              "file": "src/pages/QualityControl/AssessWorkList/SameResultList/index.js",
              "lines": 25
            },
            {
              "file": "src/pages/QualityControl/CollapseToggle/getUserCollapseState.js",
              "lines": 16
            }
          ]
        }
      },
      {
        "name": "RadioButton",
        "label": "RadioButton",
        "dir": "thirdpty/prime-react/components/radiobutton/RadioButton.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/radiobutton/RadioButton.js",
        "lines": 393,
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
            "classnames"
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
        "name": "Rating",
        "label": "Rating",
        "dir": "thirdpty/prime-react/components/rating/Rating.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/rating/Rating.js",
        "lines": 410,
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
            "classnames"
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
        "name": "Redirect",
        "label": "Redirect",
        "dir": "src/pages/Redirect",
        "type": "功能目录",
        "file": "src/pages/Redirect/index.js",
        "lines": 71,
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
            "react",
            "umi",
            "dva",
            "antd",
            "redux"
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
              "file": "src/pages/Redirect/index.js",
              "lines": 71
            },
            {
              "file": "src/pages/Redirect/toEditReport.tsx",
              "lines": 51
            }
          ]
        }
      },
      {
        "name": "Release",
        "label": "Release",
        "dir": "src/pages/Release",
        "type": "功能目录",
        "file": "src/pages/Release/index.js",
        "lines": 737,
        "fileCount": 2,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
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
            "dva",
            "moment",
            "classnames",
            "umi-plugin-react",
            "lodash"
          ],
          "elements": [
            "ResultChooseModal",
            "RichTableHooks"
          ],
          "props": [
            "release",
            "setting",
            "loading",
            "routing",
            "richTable",
            "workStationSetting",
            "workStation",
            "printer",
            "updateTrackExam",
            "updateRecords"
          ],
          "state": [
            "examId",
            "filmCount",
            "cdCount",
            "getMan",
            "showReleaseModal"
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
              "file": "src/pages/Release/index.js",
              "lines": 737
            },
            {
              "file": "src/pages/Release/List/index.less",
              "lines": 113
            },
            {
              "file": "src/pages/Release/index.less",
              "lines": 103
            },
            {
              "file": "src/pages/Release/List/index.js",
              "lines": 73
            }
          ]
        }
      },
      {
        "name": "ConnectedRichTable",
        "label": "ConnectedRichTable",
        "dir": "src/components/RichTable/ConnectedRichTable.tsx",
        "type": "自研组件",
        "file": "src/components/RichTable/ConnectedRichTable.tsx",
        "lines": 318,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "react",
            "dva",
            "moment",
            "antd",
            "umi"
          ],
          "elements": [
            "IReduxProps"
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
        "name": "Row",
        "label": "Row",
        "dir": "thirdpty/prime-react/components/row/Row.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/row/Row.js",
        "lines": 214,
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
        "name": "Scan",
        "label": "扫码",
        "dir": "src/pages/Scan",
        "type": "功能目录",
        "file": "src/pages/Scan/ScanPane/index.js",
        "lines": 892,
        "fileCount": 7,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "ScanPane",
            "ScanList",
            "ScanSearchBar",
            "ImgTable",
            "Scan",
            "ImgTablePane",
            "default"
          ],
          "imports": [
            "react",
            "umi-plugin-react",
            "dva",
            "fabric",
            "antd",
            "lodash",
            "primereact",
            "umi",
            "moment",
            "react-viewer",
            "uuid",
            "re-resizable"
          ],
          "elements": [
            "UpdateImgModal",
            "DelImgMod",
            "ConfigSearchBar",
            "ScanList",
            "Resizable",
            "FormItem",
            "Option",
            "Modal",
            "Icon"
          ],
          "props": [
            "scanner",
            "setting",
            "workStationSetting",
            "workStation",
            "scannerModal",
            "loading",
            "field",
            "canvasWrapperWidth",
            "localAgentPlugins",
            "dispatch",
            "columns",
            "scanSearchBarDrawerCollapse",
            "form"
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
              "file": "src/pages/Scan/ScanPane/index.js",
              "lines": 892
            },
            {
              "file": "src/pages/Scan/List/index.js",
              "lines": 324
            },
            {
              "file": "src/pages/Scan/SearchBar/index.js",
              "lines": 276
            },
            {
              "file": "src/pages/Scan/ImgTablePane/ImgTable/index.js",
              "lines": 228
            },
            {
              "file": "src/pages/Scan/index.js",
              "lines": 169
            },
            {
              "file": "src/pages/Scan/ImgTablePane/index.js",
              "lines": 132
            },
            {
              "file": "src/pages/Scan/UpdImgModal/index.js",
              "lines": 126
            },
            {
              "file": "src/pages/Scan/ScanPane/index.less",
              "lines": 108
            },
            {
              "file": "src/pages/Scan/List/index.less",
              "lines": 106
            },
            {
              "file": "src/pages/Scan/SearchBar/index.less",
              "lines": 83
            },
            {
              "file": "src/pages/Scan/List/list.js",
              "lines": 60
            },
            {
              "file": "src/pages/Scan/ImgTablePane/index.less",
              "lines": 53
            },
            {
              "file": "src/pages/Scan/index.less",
              "lines": 52
            },
            {
              "file": "src/pages/Scan/DelImgMod/index.js",
              "lines": 49
            },
            {
              "file": "src/pages/Scan/ImgTablePane/ImgTable/index.less",
              "lines": 33
            }
          ]
        }
      },
      {
        "name": "ScrollPanel",
        "label": "ScrollPanel",
        "dir": "thirdpty/prime-react/components/scrollpanel/ScrollPanel.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/scrollpanel/ScrollPanel.js",
        "lines": 467,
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
            "classnames"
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
        "name": "Sidebar",
        "label": "Sidebar",
        "dir": "thirdpty/prime-react/components/sidebar/Sidebar.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/sidebar/Sidebar.js",
        "lines": 493,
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
            "classnames"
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
        "name": "SlideMenu",
        "label": "菜单导航",
        "dir": "thirdpty/prime-react/components/slidemenu/SlideMenu.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/slidemenu/SlideMenu.js",
        "lines": 725,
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
            "prop-types",
            "classnames"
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
        "name": "Slider",
        "label": "Slider",
        "dir": "thirdpty/prime-react/components/slider/Slider.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/slider/Slider.js",
        "lines": 622,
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
            "classnames"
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
        "name": "Spinner",
        "label": "Spinner",
        "dir": "thirdpty/prime-react/components/spinner/Spinner.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/spinner/Spinner.js",
        "lines": 763,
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
            "classnames"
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
        "name": "Steps",
        "label": "Steps",
        "dir": "thirdpty/prime-react/components/steps/Steps.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/steps/Steps.js",
        "lines": 374,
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
            "classnames"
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
        "name": "StructureReport",
        "label": "报表分析",
        "dir": "src/pages/StructureReport",
        "type": "功能目录",
        "file": "src/pages/StructureReport/ToolBar/index.tsx",
        "lines": 245,
        "fileCount": 6,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Header",
            "default"
          ],
          "imports": [
            "react",
            "antd",
            "dva",
            "lodash",
            "umi",
            "pinyin",
            "@ant-design/icons",
            "classnames",
            "umi-plugin-react"
          ],
          "elements": [
            "FileTextOutlined",
            "EditOutlined",
            "Modal",
            "ISrState",
            "Icon",
            "ToolBar",
            "TplTable",
            "SectionLoading",
            "ConnectedTemplate",
            "Empty"
          ],
          "props": [],
          "state": [
            "ableUpload",
            "name",
            "disease",
            "shortKey",
            "tplValue"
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
              "file": "src/pages/StructureReport/ToolBar/index.tsx",
              "lines": 245
            },
            {
              "file": "src/pages/StructureReport/AddTemplate/index.js",
              "lines": 181
            },
            {
              "file": "src/pages/StructureReport/TplTable/index.tsx",
              "lines": 173
            },
            {
              "file": "src/pages/StructureReport/index.tsx",
              "lines": 119
            },
            {
              "file": "src/pages/StructureReport/index.less",
              "lines": 95
            },
            {
              "file": "src/pages/StructureReport/Header/index.tsx",
              "lines": 39
            },
            {
              "file": "src/pages/StructureReport/ToolBar/style.less",
              "lines": 17
            },
            {
              "file": "src/pages/StructureReport/Header/style.less",
              "lines": 15
            },
            {
              "file": "src/pages/StructureReport/AddTemplate/index.less",
              "lines": 13
            },
            {
              "file": "src/pages/StructureReport/TplTable/TplTable.tsx",
              "lines": 11
            },
            {
              "file": "src/pages/StructureReport/TplTable/index.less",
              "lines": 7
            }
          ]
        }
      },
      {
        "name": "TabMenu",
        "label": "菜单导航",
        "dir": "thirdpty/prime-react/components/tabmenu/TabMenu.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/tabmenu/TabMenu.js",
        "lines": 345,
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
            "classnames"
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
        "name": "TabView",
        "label": "TabView",
        "dir": "thirdpty/prime-react/components/tabview/TabView.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/tabview/TabView.js",
        "lines": 435,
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
            "classnames"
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
        "name": "BackendTdValue",
        "label": "BackendTdValue",
        "dir": "src/components/TdValue/BackendTdValue.js",
        "type": "自研组件",
        "file": "src/components/TdValue/BackendTdValue.js",
        "lines": 70,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Tdvalue",
            "default"
          ],
          "imports": [
            "react",
            "dva"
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
        "name": "Technician",
        "label": "Technician",
        "dir": "src/pages/Technician",
        "type": "功能目录",
        "file": "src/pages/Technician/OperationList/index.js",
        "lines": 2195,
        "fileCount": 7,
        "empty": "",
        "pattern": "dashboard",
        "patternLabel": "仪表盘",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "ExamDescribe",
            "Statistic",
            "UnmatchedImg",
            "MatchedImg",
            "DeviceException",
            "Technician",
            "default"
          ],
          "imports": [
            "react",
            "dva",
            "antd",
            "umi",
            "lodash",
            "primereact",
            "moment",
            "umi-plugin-react",
            "classnames",
            "primeicons",
            "primeflex"
          ],
          "elements": [
            "Icon",
            "Popconfirm"
          ],
          "props": [
            "Technician",
            "ChangeModalityQA",
            "loading",
            "printer",
            "setting",
            "StatisticsQA",
            "EditImageQA",
            "DutyStaffQA",
            "deviceException",
            "workStationSetting",
            "workStation",
            "global",
            "dispatch",
            "onRef",
            "examDescData",
            "statisticInfoList",
            "selectedRows",
            "statisticData",
            "statisticFormData",
            "enabled",
            "ChangeShiftMode",
            "swichWorkstation",
            "unSearchFlag",
            "searchUnData"
          ],
          "state": [
            "selectedRowKeys",
            "downflag",
            "upflag",
            "delflag",
            "editflag",
            "pageType",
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
              "file": "src/pages/Technician/OperationList/index.js",
              "lines": 2195
            },
            {
              "file": "src/pages/Technician/TabPanel/ExamDescribe/index.js",
              "lines": 883
            },
            {
              "file": "src/pages/Technician/TabPanel/Statistic/SuppliesInfo.js",
              "lines": 778
            },
            {
              "file": "src/pages/Technician/List.js",
              "lines": 738
            },
            {
              "file": "src/pages/Technician/TabPanel/Statistic/index.js",
              "lines": 731
            },
            {
              "file": "src/pages/Technician/TabPanel/PACS/operationList.js",
              "lines": 538
            },
            {
              "file": "src/pages/Technician/TabPanel/PACS/searchServerDataByCPacs.js",
              "lines": 537
            },
            {
              "file": "src/pages/Technician/SearchBar.js",
              "lines": 494
            },
            {
              "file": "src/pages/Technician/DeviceException/DeviceModal.js",
              "lines": 493
            },
            {
              "file": "src/pages/Technician/TabPanel/PACS/searchServerData.js",
              "lines": 451
            },
            {
              "file": "src/pages/Technician/OperationList/unMatchByEa.js",
              "lines": 438
            },
            {
              "file": "src/pages/Technician/TabPanel/PACS/MatchedImg/editImage.js",
              "lines": 438
            },
            {
              "file": "src/pages/Technician/OperationList/unMatchByCPacs.js",
              "lines": 437
            },
            {
              "file": "src/pages/Technician/TabPanel/PACS/UnmatchedImg/unEditImage.js",
              "lines": 436
            },
            {
              "file": "src/pages/Technician/TabPanel/PACS/UnmatchedImg/index.js",
              "lines": 412
            },
            {
              "file": "src/pages/Technician/TabPanel/PACS/MatchedImg/index.js",
              "lines": 407
            },
            {
              "file": "src/pages/Technician/utils.js",
              "lines": 401
            },
            {
              "file": "src/pages/Technician/TabPanel/PACS/matchingImage.js",
              "lines": 390
            },
            {
              "file": "src/pages/Technician/DeviceException/index.js",
              "lines": 355
            },
            {
              "file": "src/pages/Technician/Index.js",
              "lines": 352
            },
            {
              "file": "src/pages/Technician/TabPanel/PACS/otherExam.js",
              "lines": 345
            },
            {
              "file": "src/pages/Technician/TabPanel/PACS/CPACSMatchedImg/index.js",
              "lines": 326
            },
            {
              "file": "src/pages/Technician/TabPanel/PACS/CpacsUnmatchedImg/index.js",
              "lines": 326
            },
            {
              "file": "src/pages/Technician/worker/worker.js",
              "lines": 306
            },
            {
              "file": "src/pages/Technician/TabPanel/PACS/index.less",
              "lines": 257
            },
            {
              "file": "src/pages/Technician/TabPanel/PACS/MatchedByCPacs.js",
              "lines": 216
            },
            {
              "file": "src/pages/Technician/Index.less",
              "lines": 181
            },
            {
              "file": "src/pages/Technician/TabPanel/PACS/updateRule.js",
              "lines": 181
            },
            {
              "file": "src/pages/Technician/TabPanel/PACS/configModality.js",
              "lines": 180
            },
            {
              "file": "src/pages/Technician/TabPanel/PACS/matchRule.js",
              "lines": 169
            },
            {
              "file": "src/pages/Technician/DeviceException/SearchForm.js",
              "lines": 166
            },
            {
              "file": "src/pages/Technician/TabPanel/Statistic/index.less",
              "lines": 151
            },
            {
              "file": "src/pages/Technician/TabPanel/PACS/PacsTab.js",
              "lines": 149
            },
            {
              "file": "src/pages/Technician/worker/index.js",
              "lines": 144
            },
            {
              "file": "src/pages/Technician/worker/richTableData.js",
              "lines": 137
            },
            {
              "file": "src/pages/Technician/List.less",
              "lines": 133
            },
            {
              "file": "src/pages/Technician/SearchBar.less",
              "lines": 130
            },
            {
              "file": "src/pages/Technician/TabPanel/ExamDescribe/index.less",
              "lines": 112
            },
            {
              "file": "src/pages/Technician/TabPanel/PACS/PacsDetailTable/index.less",
              "lines": 108
            },
            {
              "file": "src/pages/Technician/DeviceException/index.less",
              "lines": 102
            }
          ]
        }
      },
      {
        "name": "ToggleButton",
        "label": "ToggleButton",
        "dir": "thirdpty/prime-react/components/togglebutton/ToggleButton.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/togglebutton/ToggleButton.js",
        "lines": 415,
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
            "classnames"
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
        "name": "Toolbar",
        "label": "Toolbar",
        "dir": "thirdpty/prime-react/components/toolbar/Toolbar.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/toolbar/Toolbar.js",
        "lines": 228,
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
            "classnames"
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
        "name": "Tooltip",
        "label": "Tooltip",
        "dir": "thirdpty/prime-react/components/tooltip/Tooltip.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/tooltip/Tooltip.js",
        "lines": 440,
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
          "props": [
            "length",
            "target",
            "targetContainer",
            "content",
            "options"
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
        "name": "TriStateCheckbox",
        "label": "TriStateCheckbox",
        "dir": "thirdpty/prime-react/components/tristatecheckbox/TriStateCheckbox.js",
        "type": "自研组件",
        "file": "thirdpty/prime-react/components/tristatecheckbox/TriStateCheckbox.js",
        "lines": 381,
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
            "classnames"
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
        "name": "typings.d.ts",
        "label": "typings.d",
        "dir": "typings.d.ts",
        "type": "单页",
        "file": "typings.d.ts",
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
            "default",
            "fabric"
          ],
          "imports": [
            "fabric"
          ],
          "elements": [
            "T"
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
        "name": "User",
        "label": "用户 / 账号",
        "dir": "src/pages/User",
        "type": "功能目录",
        "file": "src/pages/User/Register.js",
        "lines": 273,
        "fileCount": 2,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Register",
            "default"
          ],
          "imports": [
            "react",
            "dva",
            "antd"
          ],
          "elements": [
            "Link",
            "Result"
          ],
          "props": [
            "dispatch",
            "form"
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
              "file": "src/pages/User/Register.js",
              "lines": 273
            },
            {
              "file": "src/pages/User/Register.less",
              "lines": 78
            },
            {
              "file": "src/pages/User/RegisterResult.js",
              "lines": 33
            },
            {
              "file": "src/pages/User/RegisterResult.less",
              "lines": 19
            }
          ]
        }
      },
      {
        "name": "Webvideo",
        "label": "Webvideo",
        "dir": "src/pages/Webvideo",
        "type": "功能目录",
        "file": "src/pages/Webvideo/index.js",
        "lines": 85,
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
            "antd",
            "dva",
            "umi-plugin-react",
            "lodash"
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
              "file": "src/pages/Webvideo/index.js",
              "lines": 85
            },
            {
              "file": "src/pages/Webvideo/index.less",
              "lines": 31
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
      "exports": [
        "getTarget",
        "getUrl",
        "FollowUp",
        "LeftPan",
        "FramePlayer",
        "getCommand",
        "ImgLine",
        "EditQCTemplates",
        "AssessList",
        "ResultList",
        "QualityControl",
        "MultiPageExams",
        "SameResultList",
        "ScanPane",
        "ScanList",
        "ScanSearchBar",
        "ImgTable",
        "Scan",
        "ImgTablePane",
        "Header",
        "Tdvalue",
        "ExamDescribe",
        "Statistic",
        "UnmatchedImg",
        "MatchedImg",
        "DeviceException",
        "Technician",
        "Register"
      ],
      "imports": [
        "uuid",
        "braft-editor",
        "quill",
        "react-viewer",
        "fabric",
        "video-react",
        "react-picture-annotation",
        "@fullcalendar/core",
        "redux",
        "re-resizable",
        "pinyin",
        "primeicons",
        "primeflex"
      ],
      "elements": [
        "DatePicker",
        "InputNumber",
        "ToolBar",
        "IProps",
        "TreeNode",
        "TreeTitle",
        "RangeAgeInput",
        "RangePicker",
        "FixedInput",
        "Option",
        "IAction",
        "HTMLInputElement",
        "Empty",
        "Spin",
        "Tooltip",
        "Menu",
        "Item",
        "ItemContent",
        "ActiveButton",
        "UpDownLayout",
        "Redirect",
        "LicenseManagementMod",
        "BraftEditor",
        "RichTableHooks",
        "GoBack",
        "SaveFollowUp",
        "SubmitFollowUp",
        "HistoryTable",
        "DiagnosePane",
        "FollowUpToolbar",
        "FollowUpPane",
        "IConnectedProps",
        "ConectedProps",
        "HTMLElement",
        "IReferenceDocProps",
        "Divider",
        "Popconfirm",
        "ReactPictureAnnotation",
        "Exception",
        "Sider",
        "LeftPane",
        "MenuItems",
        "ResultChooseModal",
        "OperationList",
        "AdvancedSearchModal",
        "AssessList",
        "SameResultList",
        "SearchBar",
        "TableList",
        "IReduxProps",
        "UpdateImgModal",
        "DelImgMod",
        "ScanList",
        "Resizable",
        "FormItem",
        "FileTextOutlined",
        "EditOutlined",
        "ISrState",
        "TplTable",
        "SectionLoading",
        "ConnectedTemplate",
        "Link",
        "Result"
      ],
      "props": [
        "data",
        "node",
        "datas",
        "length",
        "setActiveKey",
        "updateRecords",
        "quitCalm",
        "cancelCalm",
        "setCalmModalVisible",
        "calmModalVisible",
        "closeModal",
        "updateCalm",
        "createCalm",
        "personId",
        "personName",
        "key",
        "text",
        "modalityTypes",
        "orgDeptList",
        "tagDictionary",
        "form",
        "selectedRecord",
        "examIdes",
        "dispatch",
        "tableType",
        "topSide",
        "bottomSide",
        "scope",
        "target",
        "apiParam",
        "config",
        "login",
        "onChange",
        "getHeaders",
        "paneFrameLoading",
        "folowUpContentLoading",
        "folloUpInfo",
        "saveFollowUpReport",
        "submitFollowUpReport",
        "reportActionsEnable",
        "editReport",
        "measureValList",
        "picFileList",
        "activeImgTuple",
        "activeSource",
        "editingImg",
        "url",
        "imgs",
        "onImgClick",
        "activeKey",
        "onCheckChange",
        "readonly",
        "sources",
        "dataSource",
        "selectedNode",
        "onClose",
        "processOK",
        "processCancel",
        "closeFrame",
        "workStationSetting",
        "workStation",
        "openFollowUpLoading",
        "openFollowUpReport",
        "cancelFollowUp",
        "getHistoryWorkList",
        "exportFollowUpHandler",
        "collapse",
        "stateRef",
        "fps",
        "loadTableData",
        "value",
        "size",
        "reportTableData",
        "infoPosition",
        "updateTrackExam",
        "IsIntegPPMMyWorklist",
        "imgList",
        "checked",
        "currentImg",
        "flag",
        "updateRelatedPrinterClickRowKey",
        "getRelatedPrinterData",
        "updateRelatedPrinterVisible",
        "saveRelatedPrinterData",
        "getPrintTaskData",
        "updatePrintTaskVisible",
        "terminatePrint",
        "record",
        "handleSave",
        "printerData",
        "children",
        "dataIndex",
        "printerId",
        "editable",
        "title",
        "index",
        "editQCTemplate",
        "qualityControlAssessList",
        "qualityControlResultList",
        "field",
        "onCollapseChange",
        "list",
        "columns",
        "pagination",
        "filters",
        "menuItemsLoading",
        "release",
        "setting",
        "routing",
        "richTable",
        "printer",
        "scanner",
        "scannerModal",
        "canvasWrapperWidth",
        "localAgentPlugins",
        "scanSearchBarDrawerCollapse",
        "Technician",
        "ChangeModalityQA",
        "StatisticsQA",
        "EditImageQA",
        "DutyStaffQA",
        "deviceException",
        "global",
        "onRef",
        "examDescData",
        "statisticInfoList",
        "selectedRows",
        "statisticData",
        "statisticFormData",
        "enabled",
        "ChangeShiftMode",
        "swichWorkstation",
        "unSearchFlag",
        "searchUnData",
        "targetContainer",
        "content",
        "options"
      ],
      "state": [
        "checkAll",
        "collapsed",
        "examId",
        "filmCount",
        "cdCount",
        "getMan",
        "showReleaseModal",
        "ableUpload",
        "name",
        "disease",
        "shortKey",
        "tplValue",
        "downflag",
        "upflag",
        "delflag",
        "editflag",
        "pageType",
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
        "file": "src/pages/AdvancedSearch/AdvancedSearchContent.js",
        "lines": 711
      },
      {
        "file": "src/pages/AdvancedSearch/MenuItems.js",
        "lines": 541
      },
      {
        "file": "src/pages/AdvancedSearch/AdvancedSearchModal.js",
        "lines": 241
      },
      {
        "file": "src/pages/AdvancedSearch/SideMenu.js",
        "lines": 186
      },
      {
        "file": "src/pages/AdvancedSearch/MenuItems.less",
        "lines": 117
      },
      {
        "file": "src/pages/AdvancedSearch/NewExpressSearchModal.js",
        "lines": 109
      },
      {
        "file": "src/pages/AdvancedSearch/SelectExpressSearchListModal.js",
        "lines": 105
      },
      {
        "file": "src/pages/AdvancedSearch/AdvancedSearchContent.less",
        "lines": 102
      },
      {
        "file": "src/pages/AdvancedSearch/AdvancedSearchModal.less",
        "lines": 56
      },
      {
        "file": "src/pages/AdvancedSearch/SelectExpressSearchListModal.less",
        "lines": 54
      },
      {
        "file": "src/pages/AdvancedSearch/SideMenu.less",
        "lines": 52
      },
      {
        "file": "src/pages/AdvancedSearch/EditExpressSearchModal.js",
        "lines": 50
      },
      {
        "file": "src/pages/AdvancedSearch/DeleteExpressSearchModal.js",
        "lines": 48
      },
      {
        "file": "src/pages/AdvancedSearch/NewExpressSearchModal.less",
        "lines": 26
      },
      {
        "file": "src/pages/AdvancedSearch/Promise.js",
        "lines": 0
      },
      {
        "file": "src/pages/ConfigSearchBar/index.js",
        "lines": 374
      },
      {
        "file": "src/pages/Nurse/Components/medicalRecord/index.js",
        "lines": 304
      },
      {
        "file": "src/pages/Nurse/Components/calm/worklist.js",
        "lines": 139
      },
      {
        "file": "src/pages/Nurse/Components/calm/modifyTime.js",
        "lines": 135
      },
      {
        "file": "src/pages/Nurse/Components/medicalRecord/index.less",
        "lines": 93
      },
      {
        "file": "src/pages/Nurse/Components/index.js",
        "lines": 76
      },
      {
        "file": "src/pages/Nurse/Components/index.less",
        "lines": 64
      },
      {
        "file": "src/pages/Nurse/Components/calm/CreateCalm.js",
        "lines": 61
      },
      {
        "file": "src/pages/Nurse/Components/calm/index.less",
        "lines": 48
      },
      {
        "file": "src/pages/Nurse/WorkList/list.js",
        "lines": 43
      },
      {
        "file": "src/pages/Nurse/Components/medicalRecord/ToolBar.tsx",
        "lines": 42
      },
      {
        "file": "src/pages/Nurse/index.less",
        "lines": 35
      },
      {
        "file": "src/pages/Nurse/index.js",
        "lines": 30
      },
      {
        "file": "src/pages/Nurse/Components/calm/index.js",
        "lines": 21
      },
      {
        "file": "src/pages/Nurse/WorkList/list.less",
        "lines": 20
      },
      {
        "file": "src/pages/Nurse/main.js",
        "lines": 20
      },
      {
        "file": "src/pages/Nurse/mainLazy.js",
        "lines": 9
      },
      {
        "file": "src/pages/Reports/ReportView/ToolBar/Core.tsx",
        "lines": 676
      },
      {
        "file": "src/pages/Reports/ReportView/SearchBar/SearchBar.tsx",
        "lines": 387
      },
      {
        "file": "src/pages/Reports/utils.ts",
        "lines": 318
      },
      {
        "file": "src/pages/Reports/FtSearchView/SearchBar/store.ts",
        "lines": 299
      },
      {
        "file": "src/pages/Reports/SrSearchView/SearchBar/store.ts",
        "lines": 279
      },
      {
        "file": "src/pages/Reports/SrSearchView/SearchBar/index.tsx",
        "lines": 278
      },
      {
        "file": "src/pages/Reports/ReportView/ToolBar/DistributeBtn/store.ts",
        "lines": 190
      },
      {
        "file": "src/pages/Reports/ReportView/ToolBar/ForwardBtn/store.ts",
        "lines": 190
      },
      {
        "file": "src/pages/Reports/SrSearchView/SearchBar/SrSearch/index.tsx",
        "lines": 184
      },
      {
        "file": "src/pages/Reports/LeftPane/CustomMenu/store.ts",
        "lines": 182
      },
      {
        "file": "src/pages/Reports/FtSearchView/SearchBar/index.tsx",
        "lines": 156
      },
      {
        "file": "src/pages/Reports/ReportView/ToolBar/DistributeBtn/index.tsx",
        "lines": 149
      },
      {
        "file": "src/pages/Reports/ReportView/ExamTable.tsx",
        "lines": 145
      },
      {
        "file": "src/pages/Reports/ReportView/ToolBar/ForwardBtn/index.tsx",
        "lines": 143
      },
      {
        "file": "src/pages/Reports/SrSearchView/SearchBar/SrSearch/store.ts",
        "lines": 128
      },
      {
        "file": "src/pages/Reports/ReportView/SearchBar/AdvancedSearchBtn.tsx",
        "lines": 120
      },
      {
        "file": "src/pages/Reports/ReportView/HistoryTable.tsx",
        "lines": 97
      },
      {
        "file": "src/pages/Reports/SrSearchView/SrTable.tsx",
        "lines": 90
      },
      {
        "file": "src/pages/Reports/SrSearchView/View.tsx",
        "lines": 82
      },
      {
        "file": "src/pages/Reports/ReportView/ToolBar/TrackExamWrapper.tsx",
        "lines": 79
      },
      {
        "file": "src/pages/Reports/SrSearchView/SrTemplate.tsx",
        "lines": 66
      },
      {
        "file": "src/pages/Reports/SrSearchView/SearchBar/style.less",
        "lines": 64
      },
      {
        "file": "src/pages/Reports/LeftPane/CustomMenu/index.tsx",
        "lines": 63
      },
      {
        "file": "src/pages/Reports/SrSearchView/SearchBar/SrSearch/utils.ts",
        "lines": 60
      },
      {
        "file": "src/pages/Reports/SrSearchView/Toolbar/Core.tsx",
        "lines": 58
      },
      {
        "file": "src/pages/Reports/SrSearchView/SearchBar/DateFields.ts",
        "lines": 53
      },
      {
        "file": "src/pages/Reports/ReportView/ToolBar/DistributeBtn/style.less",
        "lines": 52
      },
      {
        "file": "src/pages/Reports/SrSearchView/SearchBar/SrSearch/style.less",
        "lines": 52
      }
    ],
    "confidence": 0,
    "aliases": [
      {
        "key": "iws-web::paginator",
        "name": "paginator",
        "label": "paginator",
        "path": "",
        "dir": "",
        "modules": 8
      },
      {
        "key": "iws-web::treetable",
        "name": "treetable",
        "label": "treetable",
        "path": "",
        "dir": "",
        "modules": 8
      },
      {
        "key": "iws-web::ReactViewer",
        "name": "ReactViewer",
        "label": "ReactViewer",
        "path": "",
        "dir": "",
        "modules": 7
      },
      {
        "key": "iws-web::scripts",
        "name": "scripts",
        "label": "scripts",
        "path": "",
        "dir": "",
        "modules": 6
      },
      {
        "key": "iws-web::picklist",
        "name": "picklist",
        "label": "picklist",
        "path": "",
        "dir": "",
        "modules": 5
      },
      {
        "key": "iws-web::ConfigSearch",
        "name": "搜索",
        "label": "搜索",
        "path": "/advancedsearch",
        "dir": "src/pages/AdvancedSearch",
        "modules": 4
      },
      {
        "key": "iws-web::BatchRegistArriveModal",
        "name": "BatchRegistArriveModal",
        "label": "BatchRegistArriveModal",
        "path": "",
        "dir": "",
        "modules": 4
      },
      {
        "key": "iws-web::multiselect",
        "name": "multiselect",
        "label": "multiselect",
        "path": "",
        "dir": "",
        "modules": 4
      },
      {
        "key": "iws-web::SrTemplate",
        "name": "SrTemplate",
        "label": "SrTemplate",
        "path": "",
        "dir": "",
        "modules": 4
      },
      {
        "key": "iws-web::utils",
        "name": "utils",
        "label": "utils",
        "path": "",
        "dir": "",
        "modules": 4
      },
      {
        "key": "iws-web::dropdown",
        "name": "dropdown",
        "label": "dropdown",
        "path": "",
        "dir": "",
        "modules": 3
      },
      {
        "key": "iws-web::galleria",
        "name": "galleria",
        "label": "galleria",
        "path": "",
        "dir": "",
        "modules": 3
      },
      {
        "key": "iws-web::listbox",
        "name": "listbox",
        "label": "listbox",
        "path": "",
        "dir": "",
        "modules": 3
      },
      {
        "key": "iws-web::src/pages/Nurse",
        "name": "src/pages/Nurse",
        "label": "Nurse",
        "path": "/nurse",
        "dir": "src/pages/Nurse",
        "modules": 3
      },
      {
        "key": "iws-web::orderlist",
        "name": "orderlist",
        "label": "orderlist",
        "path": "",
        "dir": "",
        "modules": 3
      },
      {
        "key": "iws-web::src/pages/Reports",
        "name": "src/pages/Reports",
        "label": "Reports",
        "path": "/reports",
        "dir": "src/pages/Reports",
        "modules": 3
      },
      {
        "key": "iws-web::splitbutton",
        "name": "splitbutton",
        "label": "splitbutton",
        "path": "",
        "dir": "",
        "modules": 3
      },
      {
        "key": "iws-web::SystemSetting",
        "name": "SystemSetting",
        "label": "SystemSetting",
        "path": "",
        "dir": "",
        "modules": 3
      },
      {
        "key": "iws-web::password",
        "name": "注册与找回密码",
        "label": "注册与找回密码",
        "path": "/register",
        "dir": "src/pages/Register",
        "modules": 2
      },
      {
        "key": "iws-web::autocomplete",
        "name": "autocomplete",
        "label": "autocomplete",
        "path": "",
        "dir": "",
        "modules": 2
      },
      {
        "key": "iws-web::calendar",
        "name": "calendar",
        "label": "calendar",
        "path": "",
        "dir": "",
        "modules": 2
      },
      {
        "key": "iws-web::colorpicker",
        "name": "colorpicker",
        "label": "colorpicker",
        "path": "",
        "dir": "",
        "modules": 2
      },
      {
        "key": "iws-web::ExtendPlugin",
        "name": "ExtendPlugin",
        "label": "ExtendPlugin",
        "path": "",
        "dir": "",
        "modules": 2
      },
      {
        "key": "iws-web::growl",
        "name": "growl",
        "label": "growl",
        "path": "",
        "dir": "",
        "modules": 2
      },
      {
        "key": "iws-web::menubar",
        "name": "menubar",
        "label": "menubar",
        "path": "",
        "dir": "",
        "modules": 2
      },
      {
        "key": "iws-web::messages",
        "name": "messages",
        "label": "messages",
        "path": "",
        "dir": "",
        "modules": 2
      },
      {
        "key": "iws-web::RichTableHooks",
        "name": "RichTableHooks",
        "label": "RichTableHooks",
        "path": "",
        "dir": "",
        "modules": 2
      },
      {
        "key": "iws-web::selectbutton",
        "name": "selectbutton",
        "label": "selectbutton",
        "path": "",
        "dir": "",
        "modules": 2
      },
      {
        "key": "iws-web::tieredmenu",
        "name": "tieredmenu",
        "label": "tieredmenu",
        "path": "",
        "dir": "",
        "modules": 2
      },
      {
        "key": "iws-web::tree",
        "name": "tree",
        "label": "tree",
        "path": "",
        "dir": "",
        "modules": 2
      },
      {
        "key": "iws-web::accordion",
        "name": "accordion",
        "label": "accordion",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "iws-web::src/pages/Authorized",
        "name": "src/pages/Authorized",
        "label": "Authorized",
        "path": "/authorized",
        "dir": "src/pages/Authorized",
        "modules": 1
      },
      {
        "key": "iws-web::BasicHeader",
        "name": "BasicHeader",
        "label": "BasicHeader",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "iws-web::breadcrumb",
        "name": "breadcrumb",
        "label": "breadcrumb",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "iws-web::button",
        "name": "button",
        "label": "button",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "iws-web::captcha",
        "name": "captcha",
        "label": "captcha",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "iws-web::card",
        "name": "card",
        "label": "card",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "iws-web::carousel",
        "name": "carousel",
        "label": "carousel",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "iws-web::chart",
        "name": "chart",
        "label": "chart",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "iws-web::checkbox",
        "name": "checkbox",
        "label": "checkbox",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "iws-web::chips",
        "name": "chips",
        "label": "chips",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "iws-web::column",
        "name": "column",
        "label": "column",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "iws-web::columngroup",
        "name": "columngroup",
        "label": "columngroup",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "iws-web::contextmenu",
        "name": "contextmenu",
        "label": "contextmenu",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "iws-web::datascroller",
        "name": "datascroller",
        "label": "datascroller",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "iws-web::dataview",
        "name": "dataview",
        "label": "dataview",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "iws-web::deferredcontent",
        "name": "deferredcontent",
        "label": "deferredcontent",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "iws-web::dialog",
        "name": "dialog",
        "label": "dialog",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "iws-web::src/pages/EditFollowUp",
        "name": "src/pages/EditFollowUp",
        "label": "EditFollowUp",
        "path": "/editfollowUp",
        "dir": "src/pages/EditFollowUp",
        "modules": 1
      },
      {
        "key": "iws-web::editor",
        "name": "editor",
        "label": "editor",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "iws-web::src/pages/EditReport",
        "name": "src/pages/EditReport",
        "label": "EditReport",
        "path": "/editreport",
        "dir": "src/pages/EditReport",
        "modules": 1
      },
      {
        "key": "iws-web::src/pages/Exception",
        "name": "src/pages/Exception",
        "label": "Exception",
        "path": "/exception",
        "dir": "src/pages/Exception",
        "modules": 1
      },
      {
        "key": "iws-web::src/pages/ExpandedDivider",
        "name": "src/pages/ExpandedDivider",
        "label": "ExpandedDivider",
        "path": "/expandeddivider",
        "dir": "src/pages/ExpandedDivider",
        "modules": 1
      },
      {
        "key": "iws-web::src/pages/ExtendMenu",
        "name": "src/pages/ExtendMenu",
        "label": "ExtendMenu",
        "path": "/extendmenu",
        "dir": "src/pages/ExtendMenu",
        "modules": 1
      },
      {
        "key": "iws-web::fieldset",
        "name": "fieldset",
        "label": "fieldset",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "iws-web::fileupload",
        "name": "fileupload",
        "label": "fileupload",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "iws-web::src/pages/FollowUp",
        "name": "src/pages/FollowUp",
        "label": "FollowUp",
        "path": "/followUp",
        "dir": "src/pages/FollowUp",
        "modules": 1
      },
      {
        "key": "iws-web::FramePlayer",
        "name": "FramePlayer",
        "label": "FramePlayer",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "iws-web::fullcalendar",
        "name": "fullcalendar",
        "label": "fullcalendar",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "iws-web::gmap",
        "name": "gmap",
        "label": "gmap",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "iws-web::src/pages/His",
        "name": "src/pages/His",
        "label": "His",
        "path": "/his",
        "dir": "src/pages/His",
        "modules": 1
      },
      {
        "key": "iws-web::ImgCode",
        "name": "ImgCode",
        "label": "ImgCode",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "iws-web::ImgHolder",
        "name": "ImgHolder",
        "label": "ImgHolder",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "iws-web::inplace",
        "name": "inplace",
        "label": "inplace",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "iws-web::inputmask",
        "name": "inputmask",
        "label": "inputmask",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "iws-web::inputnumber",
        "name": "inputnumber",
        "label": "inputnumber",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "iws-web::inputswitch",
        "name": "inputswitch",
        "label": "inputswitch",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "iws-web::inputtext",
        "name": "inputtext",
        "label": "inputtext",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "iws-web::inputtextarea",
        "name": "inputtextarea",
        "label": "inputtextarea",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "iws-web::keyfilter",
        "name": "keyfilter",
        "label": "keyfilter",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "iws-web::lightbox",
        "name": "lightbox",
        "label": "lightbox",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "iws-web::src/pages/Login",
        "name": "src/pages/Login",
        "label": "Login",
        "path": "/",
        "dir": "src/pages/Login",
        "modules": 1
      },
      {
        "key": "iws-web::megamenu",
        "name": "megamenu",
        "label": "megamenu",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "iws-web::menu",
        "name": "menu",
        "label": "menu",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "iws-web::message",
        "name": "message",
        "label": "message",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "iws-web::organizationchart",
        "name": "organizationchart",
        "label": "organizationchart",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "iws-web::overlaypanel",
        "name": "overlaypanel",
        "label": "overlaypanel",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "iws-web::panel",
        "name": "panel",
        "label": "panel",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "iws-web::panelmenu",
        "name": "panelmenu",
        "label": "panelmenu",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "iws-web::src/pages/PPM",
        "name": "src/pages/PPM",
        "label": "PPM",
        "path": "/ppm",
        "dir": "src/pages/PPM",
        "modules": 1
      },
      {
        "key": "iws-web::src/pages/PrintControl",
        "name": "src/pages/PrintControl",
        "label": "PrintControl",
        "path": "/printControl",
        "dir": "src/pages/PrintControl",
        "modules": 1
      },
      {
        "key": "iws-web::progressbar",
        "name": "progressbar",
        "label": "progressbar",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "iws-web::progressspinner",
        "name": "progressspinner",
        "label": "progressspinner",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "iws-web::src/pages/QualityControl",
        "name": "src/pages/QualityControl",
        "label": "QualityControl",
        "path": "/qualityControl",
        "dir": "src/pages/QualityControl",
        "modules": 1
      },
      {
        "key": "iws-web::radiobutton",
        "name": "radiobutton",
        "label": "radiobutton",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "iws-web::rating",
        "name": "rating",
        "label": "rating",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "iws-web::src/pages/Redirect",
        "name": "src/pages/Redirect",
        "label": "redirect",
        "path": "/redirect",
        "dir": "src/pages/Redirect",
        "modules": 1
      },
      {
        "key": "iws-web::src/pages/Release",
        "name": "src/pages/Release",
        "label": "Release",
        "path": "/release",
        "dir": "src/pages/Release",
        "modules": 1
      },
      {
        "key": "iws-web::RichTable",
        "name": "RichTable",
        "label": "RichTable",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "iws-web::row",
        "name": "row",
        "label": "row",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "iws-web::src/pages/Scan",
        "name": "src/pages/Scan",
        "label": "Scan",
        "path": "/scan",
        "dir": "src/pages/Scan",
        "modules": 1
      },
      {
        "key": "iws-web::scrollpanel",
        "name": "scrollpanel",
        "label": "scrollpanel",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "iws-web::sidebar",
        "name": "sidebar",
        "label": "sidebar",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "iws-web::slidemenu",
        "name": "slidemenu",
        "label": "slidemenu",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "iws-web::slider",
        "name": "slider",
        "label": "slider",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "iws-web::spinner",
        "name": "spinner",
        "label": "spinner",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "iws-web::steps",
        "name": "steps",
        "label": "steps",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "iws-web::src/pages/StructureReport",
        "name": "src/pages/StructureReport",
        "label": "StructureReport",
        "path": "/structureReport",
        "dir": "src/pages/StructureReport",
        "modules": 1
      },
      {
        "key": "iws-web::tabmenu",
        "name": "tabmenu",
        "label": "tabmenu",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "iws-web::tabview",
        "name": "tabview",
        "label": "tabview",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "iws-web::TdValue",
        "name": "TdValue",
        "label": "TdValue",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "iws-web::src/pages/Technician",
        "name": "src/pages/Technician",
        "label": "Technician",
        "path": "/technician",
        "dir": "src/pages/Technician",
        "modules": 1
      },
      {
        "key": "iws-web::togglebutton",
        "name": "togglebutton",
        "label": "togglebutton",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "iws-web::toolbar",
        "name": "toolbar",
        "label": "toolbar",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "iws-web::tooltip",
        "name": "tooltip",
        "label": "tooltip",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "iws-web::tristatecheckbox",
        "name": "tristatecheckbox",
        "label": "tristatecheckbox",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "iws-web::typings.d.ts",
        "name": "typings.d.ts",
        "label": "typings.d.ts",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "iws-web::src/pages/User",
        "name": "src/pages/User",
        "label": "User",
        "path": "/user",
        "dir": "src/pages/User",
        "modules": 1
      },
      {
        "key": "iws-web::src/pages/Webvideo",
        "name": "src/pages/Webvideo",
        "label": "webvideo",
        "path": "/webvideo",
        "dir": "src/pages/Webvideo",
        "modules": 1
      }
    ],
    "family": "archive",
    "familyLabel": "源码档案",
    "archive": true
  }
]

/** 按 UI 形态分组，便于页面分区展示 */
export const IWSWEB_BY_PATTERN = IWSWEB_DOMAINS.reduce((acc, d) => {
  const key = d.patternLabel || '通用页面'
  if (!acc[key]) acc[key] = []
  acc[key].push(d)
  return acc
}, {})

/** 查单个业务域（按 key） */
export function IWSWEB_findDomain(key) {
  return IWSWEB_DOMAINS.find((d) => d.key === key) || null
}

export default {
  project: IWSWEB_PROJECT,
  domains: IWSWEB_DOMAINS,
  byPattern: IWSWEB_BY_PATTERN,
}
