/**
 * data/legacy/sample-training.js · sample-training 存量功能内容层
 * ===============================================================
 * 脱敏重实现自存量项目 sample-training（React / Ant Design / Webpack / ECharts）。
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
export const SAMPLETRAINING_PROJECT = {
  name: "sample-training",
  slug: "sample-training",
  stack: ["React","Ant Design","Webpack","ECharts"],
  source: "front-end",
  sourceLabel: "前端项目库",
  description: "",
  domainCount: 10,
  moduleCount: 18,
}

/** 业务域清单：每个域是一张能筛选、能增删改的表 */
export const SAMPLETRAINING_DOMAINS = [
  {
    "key": "sample-training::src/views/register",
    "label": "Register",
    "name": "src/views/register",
    "page": {
      "path": "/register",
      "rawPath": "/register",
      "name": "Register",
      "kind": "form",
      "dir": "src/views/register",
      "from": "route",
      "content": null
    },
    "modules": [
      {
        "name": "register",
        "label": "register",
        "dir": "src/views/register",
        "type": "功能目录",
        "file": "src/views/register/audithistory.js",
        "lines": 760,
        "fileCount": 5,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.55,
        "columnCount": 14,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "default"
          ],
          "imports": [
            "react",
            "antd",
            "react-router-dom",
            "moment",
            "react-redux"
          ],
          "elements": [
            "Divider",
            "Icon",
            "Tabs",
            "TabPane",
            "G5",
            "PreAudit",
            "AuditHistory"
          ],
          "props": [
            "history",
            "form",
            "activeKey",
            "validateFieldsAndScroll",
            "getFieldDecorator"
          ],
          "state": [
            "list",
            "pageCurrent",
            "total"
          ],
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
              "file": "src/views/register/audithistory.js",
              "lines": 760
            },
            {
              "file": "src/views/register/preaudit.js",
              "lines": 680
            },
            {
              "file": "src/views/register/auditCreate.js",
              "lines": 206
            },
            {
              "file": "src/views/register/g5.js",
              "lines": 130
            },
            {
              "file": "src/views/register/register.js",
              "lines": 55
            },
            {
              "file": "src/views/register/auditCreate.module.scss",
              "lines": 35
            },
            {
              "file": "src/views/register/audithistory.module.scss",
              "lines": 34
            },
            {
              "file": "src/views/register/preaudit.module.scss",
              "lines": 32
            }
          ]
        }
      }
    ],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "id",
        "label": "预约ID"
      },
      {
        "key": "srNumber",
        "label": "SR Number"
      },
      {
        "key": "hospitalName",
        "label": "医院名称"
      },
      {
        "key": "systemId",
        "label": "System ID"
      },
      {
        "key": "catNo",
        "label": "CatNo"
      },
      {
        "key": "bigCourseName",
        "label": "大课名称"
      },
      {
        "key": "smallCourseName",
        "label": "小课名称"
      },
      {
        "key": "attendCoursesPerson",
        "label": "参课人"
      }
    ],
    "fields": [
      {
        "key": "id",
        "label": "预约ID",
        "type": "input"
      },
      {
        "key": "srNumber",
        "label": "SR Number",
        "type": "input"
      },
      {
        "key": "hospitalName",
        "label": "医院名称",
        "type": "input"
      },
      {
        "key": "systemId",
        "label": "System ID",
        "type": "input"
      },
      {
        "key": "catNo",
        "label": "CatNo",
        "type": "input"
      },
      {
        "key": "bigCourseName",
        "label": "大课名称",
        "type": "input"
      },
      {
        "key": "smallCourseName",
        "label": "小课名称",
        "type": "input"
      },
      {
        "key": "attendCoursesPerson",
        "label": "参课人",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "id",
        "label": "预约ID",
        "type": "input"
      },
      {
        "key": "srNumber",
        "label": "SR Number",
        "type": "input"
      },
      {
        "key": "hospitalName",
        "label": "医院名称",
        "type": "input"
      },
      {
        "key": "systemId",
        "label": "System ID",
        "type": "input"
      }
    ],
    "actions": [
      {
        "label": "导出Excel"
      }
    ],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "sample-training::src/views/register#0",
        "id": "预约-4714",
        "srNumber": "258",
        "hospitalName": "示例用户 A",
        "systemId": "System ID-23",
        "catNo": "CatNo-60",
        "bigCourseName": "示例用户 B",
        "smallCourseName": "示例用户 B",
        "attendCoursesPerson": "参课人-78",
        "auditStatus": "已离线",
        "phone": "手机号-67",
        "openDate": "5月16日",
        "courseHour": "授课时长-50",
        "openTime": "4月13日",
        "createdDate": "7月6日"
      },
      {
        "__id": "sample-training::src/views/register#1",
        "id": "预约-1625",
        "srNumber": "109",
        "hospitalName": "示例用户 B",
        "systemId": "System ID-22",
        "catNo": "CatNo-95",
        "bigCourseName": "示例用户 C",
        "smallCourseName": "示例用户 C",
        "attendCoursesPerson": "参课人-79",
        "auditStatus": "待处理",
        "phone": "手机号-40",
        "openDate": "8月17日",
        "courseHour": "授课时长-45",
        "openTime": "9月20日",
        "createdDate": "4月21日"
      },
      {
        "__id": "sample-training::src/views/register#2",
        "id": "预约-3478",
        "srNumber": "528",
        "hospitalName": "示例用户 A",
        "systemId": "System ID-31",
        "catNo": "CatNo-96",
        "bigCourseName": "示例用户 C",
        "smallCourseName": "示例用户 C",
        "attendCoursesPerson": "参课人-70",
        "auditStatus": "正常",
        "phone": "手机号-45",
        "openDate": "3月10日",
        "courseHour": "授课时长-40",
        "openTime": "2月27日",
        "createdDate": "9月28日"
      },
      {
        "__id": "sample-training::src/views/register#3",
        "id": "预约-8827",
        "srNumber": "907",
        "hospitalName": "示例用户 C",
        "systemId": "System ID-66",
        "catNo": "CatNo-31",
        "bigCourseName": "示例用户 C",
        "smallCourseName": "示例用户 C",
        "attendCoursesPerson": "参课人-11",
        "auditStatus": "异常",
        "phone": "手机号-84",
        "openDate": "10月23日",
        "courseHour": "授课时长-71",
        "openTime": "7月6日",
        "createdDate": "6月23日"
      },
      {
        "__id": "sample-training::src/views/register#4",
        "id": "预约-7436",
        "srNumber": "650",
        "hospitalName": "示例用户 C",
        "systemId": "System ID-63",
        "catNo": "CatNo-96",
        "bigCourseName": "示例用户 C",
        "smallCourseName": "示例用户 A",
        "attendCoursesPerson": "参课人-84",
        "auditStatus": "已离线",
        "phone": "手机号-37",
        "openDate": "1月16日",
        "courseHour": "授课时长-92",
        "openTime": "8月17日",
        "createdDate": "7月14日"
      },
      {
        "__id": "sample-training::src/views/register#5",
        "id": "预约-6939",
        "srNumber": "501",
        "hospitalName": "示例用户 B",
        "systemId": "System ID-98",
        "catNo": "CatNo-37",
        "bigCourseName": "示例用户 A",
        "smallCourseName": "示例用户 B",
        "attendCoursesPerson": "参课人-55",
        "auditStatus": "待处理",
        "phone": "手机号-48",
        "openDate": "8月9日",
        "courseHour": "授课时长-85",
        "openTime": "9月28日",
        "createdDate": "8月5日"
      },
      {
        "__id": "sample-training::src/views/register#6",
        "id": "预约-8580",
        "srNumber": "148",
        "hospitalName": "示例用户 A",
        "systemId": "System ID-33",
        "catNo": "CatNo-88",
        "bigCourseName": "示例用户 B",
        "smallCourseName": "示例用户 B",
        "attendCoursesPerson": "参课人-78",
        "auditStatus": "正常",
        "phone": "手机号-61",
        "openDate": "7月2日",
        "courseHour": "授课时长-58",
        "openTime": "2月11日",
        "createdDate": "1月8日"
      },
      {
        "__id": "sample-training::src/views/register#7",
        "id": "预约-9781",
        "srNumber": "447",
        "hospitalName": "示例用户 A",
        "systemId": "System ID-20",
        "catNo": "CatNo-99",
        "bigCourseName": "示例用户 C",
        "smallCourseName": "示例用户 C",
        "attendCoursesPerson": "参课人-55",
        "auditStatus": "异常",
        "phone": "手机号-46",
        "openDate": "10月7日",
        "courseHour": "授课时长-57",
        "openTime": "7月22日",
        "createdDate": "10月11日"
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
        "file": "src/views/register/audithistory.js",
        "lines": 760
      },
      {
        "file": "src/views/register/preaudit.js",
        "lines": 680
      },
      {
        "file": "src/views/register/auditCreate.js",
        "lines": 206
      },
      {
        "file": "src/views/register/g5.js",
        "lines": 130
      },
      {
        "file": "src/views/register/register.js",
        "lines": 55
      },
      {
        "file": "src/views/register/auditCreate.module.scss",
        "lines": 35
      },
      {
        "file": "src/views/register/audithistory.module.scss",
        "lines": 34
      },
      {
        "file": "src/views/register/preaudit.module.scss",
        "lines": 32
      }
    ],
    "confidence": 0.55,
    "aliases": []
  },
  {
    "key": "sample-training::src/views/course",
    "label": "CourseCreate",
    "name": "src/views/course",
    "page": {
      "path": "/course/create",
      "rawPath": "/course/create/:id",
      "name": "CourseCreate",
      "kind": "form",
      "dir": "src/views/course",
      "from": "route",
      "content": null
    },
    "modules": [
      {
        "name": "course",
        "label": "course",
        "dir": "src/views/course",
        "type": "功能目录",
        "file": "src/views/course/courseCreate.js",
        "lines": 858,
        "fileCount": 4,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.55,
        "columnCount": 12,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "default"
          ],
          "imports": [
            "react",
            "antd",
            "moment",
            "react-router-dom",
            "react-color",
            "react-redux"
          ],
          "elements": [
            "Upload"
          ],
          "props": [
            "activeKey"
          ],
          "state": [
            "list",
            "pageCurrent",
            "total",
            "visibleSmall",
            "visibleBig",
            "visibleCategory",
            "bigList",
            "courseClassList",
            "modalityList",
            "obj"
          ],
          "apis": [
            "get",
            "delete",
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
              "file": "src/views/course/courseCreate.js",
              "lines": 858
            },
            {
              "file": "src/views/course/course.js",
              "lines": 456
            },
            {
              "file": "src/views/course/courseSetting.js",
              "lines": 283
            },
            {
              "file": "src/views/course/areaCourse.js",
              "lines": 92
            },
            {
              "file": "src/views/course/courseCreate.module.scss",
              "lines": 70
            },
            {
              "file": "src/views/course/course.module.scss",
              "lines": 28
            },
            {
              "file": "src/views/course/courseSetting.module.scss",
              "lines": 17
            }
          ]
        }
      }
    ],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "catNo",
        "label": "CatNo"
      },
      {
        "key": "modality",
        "label": "Modality"
      },
      {
        "key": "courseClass",
        "label": "课程大类"
      },
      {
        "key": "bigCourseName",
        "label": "大课名称"
      },
      {
        "key": "smallCourseName",
        "label": "小课名称"
      },
      {
        "key": "createTime",
        "label": "创建时间"
      },
      {
        "key": "createBy",
        "label": "创建人"
      },
      {
        "key": "courseIdentifier",
        "label": "课程ID"
      }
    ],
    "fields": [
      {
        "key": "catNo",
        "label": "CatNo",
        "type": "input"
      },
      {
        "key": "modality",
        "label": "Modality",
        "type": "input"
      },
      {
        "key": "courseClass",
        "label": "课程大类",
        "type": "input"
      },
      {
        "key": "bigCourseName",
        "label": "大课名称",
        "type": "input"
      },
      {
        "key": "smallCourseName",
        "label": "小课名称",
        "type": "input"
      },
      {
        "key": "createTime",
        "label": "创建时间",
        "type": "input"
      },
      {
        "key": "createBy",
        "label": "创建人",
        "type": "input"
      },
      {
        "key": "courseIdentifier",
        "label": "课程ID",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "catNo",
        "label": "CatNo",
        "type": "input"
      },
      {
        "key": "modality",
        "label": "Modality",
        "type": "input"
      },
      {
        "key": "courseClass",
        "label": "课程大类",
        "type": "input"
      },
      {
        "key": "bigCourseName",
        "label": "大课名称",
        "type": "input"
      }
    ],
    "actions": [
      {
        "label": "导入课程"
      }
    ],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "sample-training::src/views/course#0",
        "catNo": "CatNo-86",
        "modality": "Modality-66",
        "courseClass": "课程大类-60",
        "bigCourseName": "示例用户 A",
        "smallCourseName": "示例用户 B",
        "createTime": "12月5日",
        "createBy": "12月25日",
        "courseIdentifier": "课程ID-85",
        "name": "示例用户 A",
        "courseType": "课程类型-78",
        "durationFE": "12月21日",
        "enrollDeadline": "1月28日"
      },
      {
        "__id": "sample-training::src/views/course#1",
        "catNo": "CatNo-37",
        "modality": "Modality-43",
        "courseClass": "课程大类-73",
        "bigCourseName": "示例用户 A",
        "smallCourseName": "示例用户 C",
        "createTime": "9月20日",
        "createBy": "5月20日",
        "courseIdentifier": "课程ID-64",
        "name": "示例用户 C",
        "courseType": "课程类型-63",
        "durationFE": "1月28日",
        "enrollDeadline": "12月17日"
      },
      {
        "__id": "sample-training::src/views/course#2",
        "catNo": "CatNo-42",
        "modality": "Modality-56",
        "courseClass": "课程大类-68",
        "bigCourseName": "示例用户 B",
        "smallCourseName": "示例用户 B",
        "createTime": "10月15日",
        "createBy": "2月23日",
        "courseIdentifier": "课程ID-17",
        "name": "示例用户 B",
        "courseType": "课程类型-96",
        "durationFE": "10月15日",
        "enrollDeadline": "11月14日"
      },
      {
        "__id": "sample-training::src/views/course#3",
        "catNo": "CatNo-69",
        "modality": "Modality-61",
        "courseClass": "课程大类-73",
        "bigCourseName": "示例用户 C",
        "smallCourseName": "示例用户 C",
        "createTime": "7月18日",
        "createBy": "11月22日",
        "courseIdentifier": "课程ID-56",
        "name": "示例用户 A",
        "courseType": "课程类型-33",
        "durationFE": "3月2日",
        "enrollDeadline": "10月3日"
      },
      {
        "__id": "sample-training::src/views/course#4",
        "catNo": "CatNo-74",
        "modality": "Modality-60",
        "courseClass": "课程大类-26",
        "bigCourseName": "示例用户 C",
        "smallCourseName": "示例用户 B",
        "createTime": "4月13日",
        "createBy": "8月21日",
        "courseIdentifier": "课程ID-17",
        "name": "示例用户 A",
        "courseType": "课程类型-56",
        "durationFE": "8月25日",
        "enrollDeadline": "9月4日"
      },
      {
        "__id": "sample-training::src/views/course#5",
        "catNo": "CatNo-13",
        "modality": "Modality-91",
        "courseClass": "课程大类-45",
        "bigCourseName": "示例用户 A",
        "smallCourseName": "示例用户 C",
        "createTime": "9月4日",
        "createBy": "5月8日",
        "courseIdentifier": "课程ID-24",
        "name": "示例用户 B",
        "courseType": "课程类型-87",
        "durationFE": "1月8日",
        "enrollDeadline": "12月9日"
      },
      {
        "__id": "sample-training::src/views/course#6",
        "catNo": "CatNo-88",
        "modality": "Modality-50",
        "courseClass": "课程大类-76",
        "bigCourseName": "示例用户 A",
        "smallCourseName": "示例用户 A",
        "createTime": "10月3日",
        "createBy": "10月11日",
        "courseIdentifier": "课程ID-89",
        "name": "示例用户 A",
        "courseType": "课程类型-54",
        "durationFE": "2月3日",
        "enrollDeadline": "3月26日"
      },
      {
        "__id": "sample-training::src/views/course#7",
        "catNo": "CatNo-93",
        "modality": "Modality-81",
        "courseClass": "课程大类-87",
        "bigCourseName": "示例用户 B",
        "smallCourseName": "示例用户 B",
        "createTime": "11月10日",
        "createBy": "7月18日",
        "courseIdentifier": "课程ID-52",
        "name": "示例用户 C",
        "courseType": "课程类型-35",
        "durationFE": "3月10日",
        "enrollDeadline": "10月3日"
      }
    ],
    "profile": {
      "exports": [
        "default"
      ],
      "imports": [
        "react",
        "antd",
        "moment",
        "react-router-dom",
        "react-color",
        "react-redux"
      ],
      "elements": [
        "Upload"
      ],
      "props": [
        "activeKey"
      ],
      "state": [
        "list",
        "pageCurrent",
        "total",
        "visibleSmall",
        "visibleBig",
        "visibleCategory",
        "bigList",
        "courseClassList",
        "modalityList",
        "obj"
      ],
      "apis": [
        "get",
        "delete",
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
        "file": "src/views/course/courseCreate.js",
        "lines": 858
      },
      {
        "file": "src/views/course/course.js",
        "lines": 456
      },
      {
        "file": "src/views/course/courseSetting.js",
        "lines": 283
      },
      {
        "file": "src/views/course/areaCourse.js",
        "lines": 92
      },
      {
        "file": "src/views/course/courseCreate.module.scss",
        "lines": 70
      },
      {
        "file": "src/views/course/course.module.scss",
        "lines": 28
      },
      {
        "file": "src/views/course/courseSetting.module.scss",
        "lines": 17
      }
    ],
    "confidence": 0.55
  },
  {
    "key": "sample-training::src/views/credit",
    "label": "Credit",
    "name": "src/views/credit",
    "page": {
      "path": "/credit",
      "rawPath": "/credit",
      "name": "Credit",
      "kind": "form",
      "dir": "src/views/credit",
      "from": "route",
      "content": null
    },
    "modules": [
      {
        "name": "credit",
        "label": "credit",
        "dir": "src/views/credit",
        "type": "功能目录",
        "file": "src/views/credit/constants.js",
        "lines": 90,
        "fileCount": 6,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.95,
        "columnCount": 12,
        "fieldCount": 1,
        "profile": {
          "exports": [
            "selectType",
            "radioType",
            "uploadColumns",
            "statusArr",
            "ModalContext",
            "default"
          ],
          "imports": [
            "react",
            "antd"
          ],
          "elements": [
            "Modal"
          ],
          "props": [],
          "state": [
            "pagination",
            "selectRadio",
            "selectReason",
            "auditingRemark",
            "result",
            "updateResult",
            "textArea",
            "loading",
            "count",
            "modalApprove",
            "registrate",
            "total",
            "audit",
            "selectedRowKeys",
            "preVisible",
            "src",
            "status",
            "historyRecord",
            "modalUpload",
            "logId",
            "error",
            "success",
            "fileName",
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
              "file": "src/views/credit/pendingApprove/approveModal/ApproveModal.jsx",
              "lines": 254
            },
            {
              "file": "src/views/credit/pendingApprove/PendingApprove.jsx",
              "lines": 215
            },
            {
              "file": "src/views/credit/historyApprove/HistoryApprove.jsx",
              "lines": 199
            },
            {
              "file": "src/views/credit/Credit.jsx",
              "lines": 159
            },
            {
              "file": "src/views/credit/pendingApprove/PendingApprove.module.scss",
              "lines": 133
            },
            {
              "file": "src/views/credit/constants.js",
              "lines": 90
            },
            {
              "file": "src/views/credit/pendingApprove/uploadModal/UploadModal.jsx",
              "lines": 86
            },
            {
              "file": "src/views/credit/Credit.module.scss",
              "lines": 20
            },
            {
              "file": "src/views/credit/historyApprove/HistoryApprove.module.scss",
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
        "key": "index",
        "label": "序号"
      },
      {
        "key": "userName",
        "label": "姓名"
      },
      {
        "key": "userPhone",
        "label": "手机号"
      },
      {
        "key": "errorMsg",
        "label": "失败原因"
      },
      {
        "key": "committerName",
        "label": "用户名"
      },
      {
        "key": "committerPhone",
        "label": "手机号"
      },
      {
        "key": "meetingDays",
        "label": "天数"
      },
      {
        "key": "meetingName",
        "label": "会议名称"
      }
    ],
    "fields": [
      {
        "key": "f_1",
        "label": "审核结论",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "f_1",
        "label": "审核结论",
        "type": "input"
      }
    ],
    "actions": [
      {
        "label": "确认"
      }
    ],
    "options": [],
    "metrics": [
      {
        "label": "全部"
      },
      {
        "label": "通过"
      },
      {
        "label": "拒绝"
      },
      {
        "label": "通过"
      },
      {
        "label": "拒绝"
      }
    ],
    "rows": [
      {
        "__id": "sample-training::src/views/credit#0",
        "index": "序号-43",
        "userName": "示例用户 A",
        "userPhone": "示例用户 B",
        "errorMsg": "失败原因-74",
        "committerName": "示例用户 A",
        "committerPhone": "手机号-47",
        "meetingDays": "天数-79",
        "meetingName": "示例用户 C",
        "meetingDate": "6月27日",
        "auditingRemark": "审批备注-20",
        "auditorName": "示例用户 B",
        "lastModifiedDate": "10月15日"
      },
      {
        "__id": "sample-training::src/views/credit#1",
        "index": "序号-42",
        "userName": "示例用户 B",
        "userPhone": "示例用户 C",
        "errorMsg": "失败原因-27",
        "committerName": "示例用户 A",
        "committerPhone": "手机号-28",
        "meetingDays": "天数-56",
        "meetingName": "示例用户 B",
        "meetingDate": "1月8日",
        "auditingRemark": "审批备注-17",
        "auditorName": "示例用户 A",
        "lastModifiedDate": "3月22日"
      },
      {
        "__id": "sample-training::src/views/credit#2",
        "index": "序号-97",
        "userName": "示例用户 C",
        "userPhone": "示例用户 A",
        "errorMsg": "失败原因-88",
        "committerName": "示例用户 B",
        "committerPhone": "手机号-63",
        "meetingDays": "天数-95",
        "meetingName": "示例用户 A",
        "meetingDate": "4月9日",
        "auditingRemark": "审批备注-34",
        "auditorName": "示例用户 C",
        "lastModifiedDate": "8月17日"
      },
      {
        "__id": "sample-training::src/views/credit#3",
        "index": "序号-46",
        "userName": "示例用户 A",
        "userPhone": "示例用户 A",
        "errorMsg": "失败原因-59",
        "committerName": "示例用户 C",
        "committerPhone": "手机号-16",
        "meetingDays": "天数-10",
        "meetingName": "示例用户 B",
        "meetingDate": "7月26日",
        "auditingRemark": "审批备注-27",
        "auditorName": "示例用户 C",
        "lastModifiedDate": "9月28日"
      },
      {
        "__id": "sample-training::src/views/credit#4",
        "index": "序号-29",
        "userName": "示例用户 B",
        "userPhone": "示例用户 A",
        "errorMsg": "失败原因-70",
        "committerName": "示例用户 B",
        "committerPhone": "手机号-13",
        "meetingDays": "天数-67",
        "meetingName": "示例用户 B",
        "meetingDate": "2月23日",
        "auditingRemark": "审批备注-18",
        "auditorName": "示例用户 A",
        "lastModifiedDate": "2月15日"
      },
      {
        "__id": "sample-training::src/views/credit#5",
        "index": "序号-66",
        "userName": "示例用户 B",
        "userPhone": "示例用户 C",
        "errorMsg": "失败原因-49",
        "committerName": "示例用户 C",
        "committerPhone": "手机号-18",
        "meetingDays": "天数-90",
        "meetingName": "示例用户 B",
        "meetingDate": "5月20日",
        "auditingRemark": "审批备注-75",
        "auditorName": "示例用户 A",
        "lastModifiedDate": "3月14日"
      },
      {
        "__id": "sample-training::src/views/credit#6",
        "index": "序号-81",
        "userName": "示例用户 C",
        "userPhone": "示例用户 A",
        "errorMsg": "失败原因-30",
        "committerName": "示例用户 B",
        "committerPhone": "手机号-71",
        "meetingDays": "天数-25",
        "meetingName": "示例用户 A",
        "meetingDate": "12月5日",
        "auditingRemark": "审批备注-84",
        "auditorName": "示例用户 B",
        "lastModifiedDate": "4月1日"
      },
      {
        "__id": "sample-training::src/views/credit#7",
        "index": "序号-50",
        "userName": "示例用户 C",
        "userPhone": "示例用户 A",
        "errorMsg": "失败原因-31",
        "committerName": "示例用户 B",
        "committerPhone": "手机号-96",
        "meetingDays": "天数-88",
        "meetingName": "示例用户 C",
        "meetingDate": "7月14日",
        "auditingRemark": "审批备注-25",
        "auditorName": "示例用户 C",
        "lastModifiedDate": "1月24日"
      }
    ],
    "profile": {
      "exports": [
        "selectType",
        "radioType",
        "uploadColumns",
        "statusArr",
        "ModalContext",
        "default"
      ],
      "imports": [
        "react",
        "antd"
      ],
      "elements": [
        "Modal"
      ],
      "props": [],
      "state": [
        "pagination",
        "selectRadio",
        "selectReason",
        "auditingRemark",
        "result",
        "updateResult",
        "textArea",
        "loading",
        "count",
        "modalApprove",
        "registrate",
        "total",
        "audit",
        "selectedRowKeys",
        "preVisible",
        "src",
        "status",
        "historyRecord",
        "modalUpload",
        "logId",
        "error",
        "success",
        "fileName",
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
        "file": "src/views/credit/pendingApprove/approveModal/ApproveModal.jsx",
        "lines": 254
      },
      {
        "file": "src/views/credit/pendingApprove/PendingApprove.jsx",
        "lines": 215
      },
      {
        "file": "src/views/credit/historyApprove/HistoryApprove.jsx",
        "lines": 199
      },
      {
        "file": "src/views/credit/Credit.jsx",
        "lines": 159
      },
      {
        "file": "src/views/credit/pendingApprove/PendingApprove.module.scss",
        "lines": 133
      },
      {
        "file": "src/views/credit/constants.js",
        "lines": 90
      },
      {
        "file": "src/views/credit/pendingApprove/uploadModal/UploadModal.jsx",
        "lines": 86
      },
      {
        "file": "src/views/credit/Credit.module.scss",
        "lines": 20
      },
      {
        "file": "src/views/credit/historyApprove/HistoryApprove.module.scss",
        "lines": 6
      }
    ],
    "confidence": 0.95
  },
  {
    "key": "sample-training::src/views/teacherCalendar",
    "label": "TeacherCalendar",
    "name": "src/views/teacherCalendar",
    "page": {
      "path": "/calendar",
      "rawPath": "/calendar",
      "name": "TeacherCalendar",
      "kind": "other",
      "dir": "src/views/teacherCalendar",
      "from": "route",
      "content": null
    },
    "modules": [
      {
        "name": "teacherCalendar",
        "label": "teacherCalendar",
        "dir": "src/views/teacherCalendar",
        "type": "功能目录",
        "file": "src/views/teacherCalendar/index.js",
        "lines": 231,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 8,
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
            "list",
            "current",
            "total",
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
          "dirFiles": [
            {
              "file": "src/views/teacherCalendar/index.js",
              "lines": 231
            }
          ]
        }
      }
    ],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "openDate",
        "label": "开放日期"
      },
      {
        "key": "sso",
        "label": "SSO"
      },
      {
        "key": "modality",
        "label": "Modality"
      },
      {
        "key": "trainerName",
        "label": "老师姓名"
      },
      {
        "key": "bigCourseName",
        "label": "授课类型"
      },
      {
        "key": "catNo",
        "label": "CatNo"
      },
      {
        "key": "startTime1",
        "label": "时间段1"
      },
      {
        "key": "startTime2",
        "label": "时间段2"
      }
    ],
    "fields": [
      {
        "key": "openDate",
        "label": "开放日期",
        "type": "input"
      },
      {
        "key": "sso",
        "label": "SSO",
        "type": "input"
      },
      {
        "key": "modality",
        "label": "Modality",
        "type": "input"
      },
      {
        "key": "trainerName",
        "label": "老师姓名",
        "type": "input"
      },
      {
        "key": "bigCourseName",
        "label": "授课类型",
        "type": "input"
      },
      {
        "key": "catNo",
        "label": "CatNo",
        "type": "input"
      },
      {
        "key": "startTime1",
        "label": "时间段1",
        "type": "input"
      },
      {
        "key": "startTime2",
        "label": "时间段2",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "openDate",
        "label": "开放日期",
        "type": "input"
      },
      {
        "key": "sso",
        "label": "SSO",
        "type": "input"
      },
      {
        "key": "modality",
        "label": "Modality",
        "type": "input"
      },
      {
        "key": "trainerName",
        "label": "老师姓名",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "sample-training::src/views/teacherCalendar#0",
        "openDate": "10月7日",
        "sso": "SSO-53",
        "modality": "Modality-25",
        "trainerName": "示例用户 A",
        "bigCourseName": "示例用户 C",
        "catNo": "CatNo-11",
        "startTime1": "6月3日",
        "startTime2": "7月26日"
      },
      {
        "__id": "sample-training::src/views/teacherCalendar#1",
        "openDate": "11月6日",
        "sso": "SSO-32",
        "modality": "Modality-62",
        "trainerName": "示例用户 B",
        "bigCourseName": "示例用户 B",
        "catNo": "CatNo-90",
        "startTime1": "11月14日",
        "startTime2": "2月7日"
      },
      {
        "__id": "sample-training::src/views/teacherCalendar#2",
        "openDate": "8月5日",
        "sso": "SSO-55",
        "modality": "Modality-57",
        "trainerName": "示例用户 A",
        "bigCourseName": "示例用户 A",
        "catNo": "CatNo-91",
        "startTime1": "12月25日",
        "startTime2": "1月28日"
      },
      {
        "__id": "sample-training::src/views/teacherCalendar#3",
        "openDate": "5月4日",
        "sso": "SSO-34",
        "modality": "Modality-94",
        "trainerName": "示例用户 A",
        "bigCourseName": "示例用户 A",
        "catNo": "CatNo-32",
        "startTime1": "1月28日",
        "startTime2": "8月9日"
      },
      {
        "__id": "sample-training::src/views/teacherCalendar#4",
        "openDate": "6月19日",
        "sso": "SSO-77",
        "modality": "Modality-63",
        "trainerName": "示例用户 C",
        "bigCourseName": "示例用户 A",
        "catNo": "CatNo-57",
        "startTime1": "10月19日",
        "startTime2": "7月26日"
      },
      {
        "__id": "sample-training::src/views/teacherCalendar#5",
        "openDate": "3月10日",
        "sso": "SSO-88",
        "modality": "Modality-78",
        "trainerName": "示例用户 B",
        "bigCourseName": "示例用户 A",
        "catNo": "CatNo-54",
        "startTime1": "3月18日",
        "startTime2": "2月23日"
      },
      {
        "__id": "sample-training::src/views/teacherCalendar#6",
        "openDate": "8月9日",
        "sso": "SSO-23",
        "modality": "Modality-91",
        "trainerName": "示例用户 C",
        "bigCourseName": "示例用户 C",
        "catNo": "CatNo-95",
        "startTime1": "8月1日",
        "startTime2": "5月20日"
      },
      {
        "__id": "sample-training::src/views/teacherCalendar#7",
        "openDate": "9月12日",
        "sso": "SSO-50",
        "modality": "Modality-80",
        "trainerName": "示例用户 A",
        "bigCourseName": "示例用户 C",
        "catNo": "CatNo-48",
        "startTime1": "1月20日",
        "startTime2": "12月13日"
      }
    ],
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
        "list",
        "current",
        "total",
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
        "file": "src/views/teacherCalendar/index.js",
        "lines": 231
      }
    ],
    "confidence": 0.35
  },
  {
    "key": "sample-training::src/views/feedback",
    "label": "Feedback",
    "name": "src/views/feedback",
    "page": {
      "path": "/feedback",
      "rawPath": "/feedback",
      "name": "Feedback",
      "kind": "other",
      "dir": "src/views/feedback",
      "from": "route",
      "content": null
    },
    "modules": [
      {
        "name": "feedback",
        "label": "feedback",
        "dir": "src/views/feedback",
        "type": "功能目录",
        "file": "src/views/feedback/index.js",
        "lines": 113,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 7,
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
            "list",
            "current",
            "total"
          ],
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
              "file": "src/views/feedback/index.js",
              "lines": 113
            }
          ]
        }
      }
    ],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "srNumber",
        "label": "SR Number"
      },
      {
        "key": "hospitalName",
        "label": "医院名称"
      },
      {
        "key": "systemId",
        "label": "System ID"
      },
      {
        "key": "customerExpectedTime",
        "label": "客户期望时间"
      },
      {
        "key": "principal",
        "label": "负责人"
      },
      {
        "key": "grade",
        "label": "评分"
      },
      {
        "key": "suggest",
        "label": "建议"
      }
    ],
    "fields": [
      {
        "key": "srNumber",
        "label": "SR Number",
        "type": "input"
      },
      {
        "key": "hospitalName",
        "label": "医院名称",
        "type": "input"
      },
      {
        "key": "systemId",
        "label": "System ID",
        "type": "input"
      },
      {
        "key": "customerExpectedTime",
        "label": "客户期望时间",
        "type": "input"
      },
      {
        "key": "principal",
        "label": "负责人",
        "type": "input"
      },
      {
        "key": "grade",
        "label": "评分",
        "type": "input"
      },
      {
        "key": "suggest",
        "label": "建议",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "srNumber",
        "label": "SR Number",
        "type": "input"
      },
      {
        "key": "hospitalName",
        "label": "医院名称",
        "type": "input"
      },
      {
        "key": "systemId",
        "label": "System ID",
        "type": "input"
      },
      {
        "key": "customerExpectedTime",
        "label": "客户期望时间",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "sample-training::src/views/feedback#0",
        "srNumber": "464",
        "hospitalName": "示例用户 C",
        "systemId": "System ID-23",
        "customerExpectedTime": "6月15日",
        "principal": "负责人-57",
        "grade": "723",
        "suggest": "建议-47"
      },
      {
        "__id": "sample-training::src/views/feedback#1",
        "srNumber": "871",
        "hospitalName": "示例用户 B",
        "systemId": "System ID-36",
        "customerExpectedTime": "7月14日",
        "principal": "负责人-58",
        "grade": "2",
        "suggest": "建议-60"
      },
      {
        "__id": "sample-training::src/views/feedback#2",
        "srNumber": "50",
        "hospitalName": "示例用户 B",
        "systemId": "System ID-25",
        "customerExpectedTime": "4月13日",
        "principal": "负责人-13",
        "grade": "521",
        "suggest": "建议-89"
      },
      {
        "__id": "sample-training::src/views/feedback#3",
        "srNumber": "957",
        "hospitalName": "示例用户 A",
        "systemId": "System ID-54",
        "customerExpectedTime": "9月20日",
        "principal": "负责人-40",
        "grade": "156",
        "suggest": "建议-94"
      },
      {
        "__id": "sample-training::src/views/feedback#4",
        "srNumber": "648",
        "hospitalName": "示例用户 B",
        "systemId": "System ID-31",
        "customerExpectedTime": "6月23日",
        "principal": "负责人-57",
        "grade": "227",
        "suggest": "建议-27"
      },
      {
        "__id": "sample-training::src/views/feedback#5",
        "srNumber": "287",
        "hospitalName": "示例用户 B",
        "systemId": "System ID-20",
        "customerExpectedTime": "11月22日",
        "principal": "负责人-22",
        "grade": "186",
        "suggest": "建议-64"
      },
      {
        "__id": "sample-training::src/views/feedback#6",
        "srNumber": "606",
        "hospitalName": "示例用户 A",
        "systemId": "System ID-89",
        "customerExpectedTime": "8月1日",
        "principal": "负责人-43",
        "grade": "453",
        "suggest": "建议-93"
      },
      {
        "__id": "sample-training::src/views/feedback#7",
        "srNumber": "737",
        "hospitalName": "示例用户 A",
        "systemId": "System ID-30",
        "customerExpectedTime": "5月20日",
        "principal": "负责人-36",
        "grade": "976",
        "suggest": "建议-78"
      }
    ],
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
        "list",
        "current",
        "total"
      ],
      "apis": [
        "get"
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
        "file": "src/views/feedback/index.js",
        "lines": 113
      }
    ],
    "confidence": 0.35
  },
  {
    "key": "sample-training::src/views/one",
    "label": "one",
    "name": "src/views/one",
    "page": {
      "path": "/one",
      "rawPath": "/one",
      "name": "one",
      "kind": "other",
      "dir": "src/views/one",
      "from": "route",
      "content": null
    },
    "modules": [
      {
        "name": "one",
        "label": "one",
        "dir": "src/views/one",
        "type": "功能目录",
        "file": "src/views/one/OneList.js",
        "lines": 258,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 7,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "react",
            "antd",
            "react-router-dom",
            "moment"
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
              "file": "src/views/one/OneList.js",
              "lines": 258
            },
            {
              "file": "src/views/one/OneList.module.scss",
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
        "key": "systemId",
        "label": "SystemId"
      },
      {
        "key": "modality",
        "label": "Modality"
      },
      {
        "key": "clinicalProblem",
        "label": "临床问题"
      },
      {
        "key": "faultDescription",
        "label": "故障描述"
      },
      {
        "key": "contractName",
        "label": "联系人姓名"
      },
      {
        "key": "contractTel",
        "label": "联系电话"
      },
      {
        "key": "createdDate",
        "label": "创建时间"
      }
    ],
    "fields": [
      {
        "key": "systemId",
        "label": "SystemId",
        "type": "input"
      },
      {
        "key": "modality",
        "label": "Modality",
        "type": "input"
      },
      {
        "key": "clinicalProblem",
        "label": "临床问题",
        "type": "input"
      },
      {
        "key": "faultDescription",
        "label": "故障描述",
        "type": "input"
      },
      {
        "key": "contractName",
        "label": "联系人姓名",
        "type": "input"
      },
      {
        "key": "contractTel",
        "label": "联系电话",
        "type": "input"
      },
      {
        "key": "createdDate",
        "label": "创建时间",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "systemId",
        "label": "SystemId",
        "type": "input"
      },
      {
        "key": "modality",
        "label": "Modality",
        "type": "input"
      },
      {
        "key": "clinicalProblem",
        "label": "临床问题",
        "type": "input"
      },
      {
        "key": "faultDescription",
        "label": "故障描述",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "sample-training::src/views/one#0",
        "systemId": "SystemId-94",
        "modality": "Modality-95",
        "clinicalProblem": "临床问题-32",
        "faultDescription": "故障描述-52",
        "contractName": "示例用户 B",
        "contractTel": "联系电话-37",
        "createdDate": "6月11日"
      },
      {
        "__id": "sample-training::src/views/one#1",
        "systemId": "SystemId-81",
        "modality": "Modality-52",
        "clinicalProblem": "临床问题-53",
        "faultDescription": "故障描述-43",
        "contractName": "示例用户 B",
        "contractTel": "联系电话-64",
        "createdDate": "9月4日"
      },
      {
        "__id": "sample-training::src/views/one#2",
        "systemId": "SystemId-28",
        "modality": "Modality-45",
        "clinicalProblem": "临床问题-58",
        "faultDescription": "故障描述-94",
        "contractName": "示例用户 B",
        "contractTel": "联系电话-77",
        "createdDate": "8月9日"
      },
      {
        "__id": "sample-training::src/views/one#3",
        "systemId": "SystemId-31",
        "modality": "Modality-54",
        "clinicalProblem": "临床问题-71",
        "faultDescription": "故障描述-61",
        "contractName": "示例用户 C",
        "contractTel": "联系电话-60",
        "createdDate": "7月6日"
      },
      {
        "__id": "sample-training::src/views/one#4",
        "systemId": "SystemId-12",
        "modality": "Modality-55",
        "clinicalProblem": "临床问题-40",
        "faultDescription": "故障描述-10",
        "contractName": "示例用户 C",
        "contractTel": "联系电话-89",
        "createdDate": "6月3日"
      },
      {
        "__id": "sample-training::src/views/one#5",
        "systemId": "SystemId-35",
        "modality": "Modality-20",
        "clinicalProblem": "临床问题-49",
        "faultDescription": "故障描述-35",
        "contractName": "示例用户 A",
        "contractTel": "联系电话-64",
        "createdDate": "9月8日"
      },
      {
        "__id": "sample-training::src/views/one#6",
        "systemId": "SystemId-26",
        "modality": "Modality-67",
        "clinicalProblem": "临床问题-36",
        "faultDescription": "故障描述-10",
        "contractName": "示例用户 C",
        "contractTel": "联系电话-43",
        "createdDate": "8月17日"
      },
      {
        "__id": "sample-training::src/views/one#7",
        "systemId": "SystemId-31",
        "modality": "Modality-44",
        "clinicalProblem": "临床问题-87",
        "faultDescription": "故障描述-89",
        "contractName": "示例用户 C",
        "contractTel": "联系电话-72",
        "createdDate": "7月14日"
      }
    ],
    "profile": {
      "exports": [],
      "imports": [
        "react",
        "antd",
        "react-router-dom",
        "moment"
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
        "file": "src/views/one/OneList.js",
        "lines": 258
      },
      {
        "file": "src/views/one/OneList.module.scss",
        "lines": 20
      }
    ],
    "confidence": 0.35
  },
  {
    "key": "sample-training::views",
    "label": "views",
    "name": "views",
    "page": null,
    "modules": [
      {
        "name": "Login",
        "label": "登录",
        "dir": "src/views/Login",
        "type": "单页组件",
        "file": "src/views/Login.js",
        "lines": 147,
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
            "react-particles-js",
            "antd",
            "react-redux"
          ],
          "elements": [],
          "props": [
            "form",
            "history"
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
        "name": "applySum",
        "label": "applySum",
        "dir": "src/views/applySum",
        "type": "单页组件",
        "file": "src/views/applySum.js",
        "lines": 130,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 7,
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
            "list",
            "pageCurrent",
            "total"
          ],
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
          "dirFiles": []
        }
      }
    ],
    "pattern": "login",
    "patternLabel": "登录注册",
    "columns": [
      {
        "key": "courseId",
        "label": "课程ID"
      },
      {
        "key": "summary",
        "label": "课程主题"
      },
      {
        "key": "trainerName",
        "label": "上课老师"
      },
      {
        "key": "name",
        "label": "学员姓名"
      },
      {
        "key": "participateCourse",
        "label": "是否参与课程"
      },
      {
        "key": "takeExam",
        "label": "是否参与考试"
      },
      {
        "key": "passed",
        "label": "是否通过"
      }
    ],
    "fields": [
      {
        "key": "courseId",
        "label": "课程ID",
        "type": "input"
      },
      {
        "key": "summary",
        "label": "课程主题",
        "type": "input"
      },
      {
        "key": "trainerName",
        "label": "上课老师",
        "type": "input"
      },
      {
        "key": "name",
        "label": "学员姓名",
        "type": "input"
      },
      {
        "key": "participateCourse",
        "label": "是否参与课程",
        "type": "input"
      },
      {
        "key": "takeExam",
        "label": "是否参与考试",
        "type": "input"
      },
      {
        "key": "passed",
        "label": "是否通过",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "courseId",
        "label": "课程ID",
        "type": "input"
      },
      {
        "key": "summary",
        "label": "课程主题",
        "type": "input"
      },
      {
        "key": "trainerName",
        "label": "上课老师",
        "type": "input"
      },
      {
        "key": "name",
        "label": "学员姓名",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "sample-training::src/views/applySum#0",
        "courseId": "课程ID-85",
        "summary": "课程主题-15",
        "trainerName": "示例用户 C",
        "name": "示例用户 A",
        "participateCourse": "是否参与课程-98",
        "takeExam": "是否参与考试-31",
        "passed": "是否通过-41"
      },
      {
        "__id": "sample-training::src/views/applySum#1",
        "courseId": "课程ID-18",
        "summary": "课程主题-12",
        "trainerName": "示例用户 A",
        "name": "示例用户 B",
        "participateCourse": "是否参与课程-75",
        "takeExam": "是否参与考试-16",
        "passed": "是否通过-72"
      },
      {
        "__id": "sample-training::src/views/applySum#2",
        "courseId": "课程ID-49",
        "summary": "课程主题-79",
        "trainerName": "示例用户 A",
        "name": "示例用户 C",
        "participateCourse": "是否参与课程-90",
        "takeExam": "是否参与考试-71",
        "passed": "是否通过-43"
      },
      {
        "__id": "sample-training::src/views/applySum#3",
        "courseId": "课程ID-42",
        "summary": "课程主题-82",
        "trainerName": "示例用户 A",
        "name": "示例用户 C",
        "participateCourse": "是否参与课程-47",
        "takeExam": "是否参与考试-14",
        "passed": "是否通过-10"
      },
      {
        "__id": "sample-training::src/views/applySum#4",
        "courseId": "课程ID-93",
        "summary": "课程主题-47",
        "trainerName": "示例用户 A",
        "name": "示例用户 A",
        "participateCourse": "是否参与课程-80",
        "takeExam": "是否参与考试-49",
        "passed": "是否通过-17"
      },
      {
        "__id": "sample-training::src/views/applySum#5",
        "courseId": "课程ID-20",
        "summary": "课程主题-40",
        "trainerName": "示例用户 A",
        "name": "示例用户 B",
        "participateCourse": "是否参与课程-33",
        "takeExam": "是否参与考试-94",
        "passed": "是否通过-54"
      },
      {
        "__id": "sample-training::src/views/applySum#6",
        "courseId": "课程ID-11",
        "summary": "课程主题-45",
        "trainerName": "示例用户 B",
        "name": "示例用户 A",
        "participateCourse": "是否参与课程-48",
        "takeExam": "是否参与考试-53",
        "passed": "是否通过-53"
      },
      {
        "__id": "sample-training::src/views/applySum#7",
        "courseId": "课程ID-88",
        "summary": "课程主题-32",
        "trainerName": "示例用户 B",
        "name": "示例用户 C",
        "participateCourse": "是否参与课程-19",
        "takeExam": "是否参与考试-44",
        "passed": "是否通过-86"
      }
    ],
    "profile": {
      "exports": [],
      "imports": [
        "react",
        "react-particles-js",
        "antd",
        "react-redux",
        "moment"
      ],
      "elements": [],
      "props": [
        "form",
        "history"
      ],
      "state": [
        "list",
        "pageCurrent",
        "total"
      ],
      "apis": [
        "get"
      ],
      "functions": [],
      "classes": [],
      "routes": [],
      "sections": [],
      "entries": [],
      "libs": [],
      "assets": []
    },
    "files": [],
    "confidence": 0.17
  },
  {
    "key": "sample-training::src/views/courseImport",
    "label": "CourseImport",
    "name": "src/views/courseImport",
    "page": {
      "path": "/import",
      "rawPath": "/import",
      "name": "CourseImport",
      "kind": "other",
      "dir": "src/views/courseImport",
      "from": "route",
      "content": null
    },
    "modules": [
      {
        "name": "courseImport",
        "label": "courseImport",
        "dir": "src/views/courseImport",
        "type": "功能目录",
        "file": "src/views/courseImport/index.js",
        "lines": 230,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 6,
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
            "list",
            "current",
            "total",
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
          "dirFiles": [
            {
              "file": "src/views/courseImport/index.js",
              "lines": 230
            }
          ]
        }
      }
    ],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "srNumber",
        "label": "SR Number"
      },
      {
        "key": "hospitalName",
        "label": "医院名称"
      },
      {
        "key": "systemId",
        "label": "System ID"
      },
      {
        "key": "customerExpectedTime",
        "label": "客户期望时间"
      },
      {
        "key": "principal",
        "label": "负责人"
      },
      {
        "key": "createdTime",
        "label": "导入时间"
      }
    ],
    "fields": [
      {
        "key": "srNumber",
        "label": "SR Number",
        "type": "input"
      },
      {
        "key": "hospitalName",
        "label": "医院名称",
        "type": "input"
      },
      {
        "key": "systemId",
        "label": "System ID",
        "type": "input"
      },
      {
        "key": "customerExpectedTime",
        "label": "客户期望时间",
        "type": "input"
      },
      {
        "key": "principal",
        "label": "负责人",
        "type": "input"
      },
      {
        "key": "createdTime",
        "label": "导入时间",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "srNumber",
        "label": "SR Number",
        "type": "input"
      },
      {
        "key": "hospitalName",
        "label": "医院名称",
        "type": "input"
      },
      {
        "key": "systemId",
        "label": "System ID",
        "type": "input"
      },
      {
        "key": "customerExpectedTime",
        "label": "客户期望时间",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "sample-training::src/views/courseImport#0",
        "srNumber": "163",
        "hospitalName": "示例用户 C",
        "systemId": "System ID-68",
        "customerExpectedTime": "7月22日",
        "principal": "负责人-76",
        "createdTime": "7月6日"
      },
      {
        "__id": "sample-training::src/views/courseImport#1",
        "srNumber": "148",
        "hospitalName": "示例用户 C",
        "systemId": "System ID-87",
        "customerExpectedTime": "6月23日",
        "principal": "负责人-43",
        "createdTime": "8月13日"
      },
      {
        "__id": "sample-training::src/views/courseImport#2",
        "srNumber": "681",
        "hospitalName": "示例用户 A",
        "systemId": "System ID-18",
        "customerExpectedTime": "5月8日",
        "principal": "负责人-30",
        "createdTime": "5月12日"
      },
      {
        "__id": "sample-training::src/views/courseImport#3",
        "srNumber": "406",
        "hospitalName": "示例用户 A",
        "systemId": "System ID-79",
        "customerExpectedTime": "8月5日",
        "principal": "负责人-57",
        "createdTime": "10月19日"
      },
      {
        "__id": "sample-training::src/views/courseImport#4",
        "srNumber": "495",
        "hospitalName": "示例用户 C",
        "systemId": "System ID-32",
        "customerExpectedTime": "7月26日",
        "principal": "负责人-86",
        "createdTime": "11月14日"
      },
      {
        "__id": "sample-training::src/views/courseImport#5",
        "srNumber": "640",
        "hospitalName": "示例用户 B",
        "systemId": "System ID-59",
        "customerExpectedTime": "6月11日",
        "principal": "负责人-17",
        "createdTime": "12月13日"
      },
      {
        "__id": "sample-training::src/views/courseImport#6",
        "srNumber": "941",
        "hospitalName": "示例用户 C",
        "systemId": "System ID-78",
        "customerExpectedTime": "9月8日",
        "principal": "负责人-36",
        "createdTime": "5月24日"
      },
      {
        "__id": "sample-training::src/views/courseImport#7",
        "srNumber": "86",
        "hospitalName": "示例用户 A",
        "systemId": "System ID-55",
        "customerExpectedTime": "12月13日",
        "principal": "负责人-59",
        "createdTime": "6月11日"
      }
    ],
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
        "list",
        "current",
        "total",
        "activeKey"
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
        "file": "src/views/courseImport/index.js",
        "lines": 230
      }
    ],
    "confidence": 0.35
  },
  {
    "key": "sample-training::src/views/form",
    "label": "FormCreate",
    "name": "src/views/form",
    "page": {
      "path": "/form/create",
      "rawPath": "/form/create/:id",
      "name": "FormCreate",
      "kind": "form",
      "dir": "src/views/form",
      "from": "route",
      "content": null
    },
    "modules": [
      {
        "name": "form",
        "label": "表单",
        "dir": "src/views/form",
        "type": "功能目录",
        "file": "src/views/form/FormCreate.js",
        "lines": 450,
        "fileCount": 2,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 3,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "react",
            "antd",
            "react-router-dom"
          ],
          "elements": [
            "Divider"
          ],
          "props": [
            "match",
            "form"
          ],
          "state": [],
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
              "file": "src/views/form/FormCreate.js",
              "lines": 450
            },
            {
              "file": "src/views/form/FormList.js",
              "lines": 238
            },
            {
              "file": "src/views/form/FormCreate.module.scss",
              "lines": 34
            },
            {
              "file": "src/views/form/FormList.module.scss",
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
        "key": "name",
        "label": "表单名称"
      },
      {
        "key": "description",
        "label": "表单描述"
      },
      {
        "key": "Action",
        "label": "操作"
      }
    ],
    "fields": [
      {
        "key": "name",
        "label": "表单名称",
        "type": "input"
      },
      {
        "key": "description",
        "label": "表单描述",
        "type": "input"
      },
      {
        "key": "Action",
        "label": "操作",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "name",
        "label": "表单名称",
        "type": "input"
      },
      {
        "key": "description",
        "label": "表单描述",
        "type": "input"
      },
      {
        "key": "Action",
        "label": "操作",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "sample-training::src/views/form#0",
        "name": "示例用户 B",
        "description": "表单描述-34",
        "Action": "操作-50"
      },
      {
        "__id": "sample-training::src/views/form#1",
        "name": "示例用户 B",
        "description": "表单描述-27",
        "Action": "操作-11"
      },
      {
        "__id": "sample-training::src/views/form#2",
        "name": "示例用户 A",
        "description": "表单描述-26",
        "Action": "操作-72"
      },
      {
        "__id": "sample-training::src/views/form#3",
        "name": "示例用户 B",
        "description": "表单描述-47",
        "Action": "操作-93"
      },
      {
        "__id": "sample-training::src/views/form#4",
        "name": "示例用户 C",
        "description": "表单描述-32",
        "Action": "操作-50"
      },
      {
        "__id": "sample-training::src/views/form#5",
        "name": "示例用户 B",
        "description": "表单描述-41",
        "Action": "操作-47"
      },
      {
        "__id": "sample-training::src/views/form#6",
        "name": "示例用户 C",
        "description": "表单描述-68",
        "Action": "操作-98"
      },
      {
        "__id": "sample-training::src/views/form#7",
        "name": "示例用户 A",
        "description": "表单描述-41",
        "Action": "操作-15"
      }
    ],
    "profile": {
      "exports": [],
      "imports": [
        "react",
        "antd",
        "react-router-dom"
      ],
      "elements": [
        "Divider"
      ],
      "props": [
        "match",
        "form"
      ],
      "state": [],
      "apis": [
        "fetch"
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
        "file": "src/views/form/FormCreate.js",
        "lines": 450
      },
      {
        "file": "src/views/form/FormList.js",
        "lines": 238
      },
      {
        "file": "src/views/form/FormCreate.module.scss",
        "lines": 34
      },
      {
        "file": "src/views/form/FormList.module.scss",
        "lines": 20
      }
    ],
    "confidence": 0.35
  },
  {
    "key": "sample-training::src/views/auth",
    "label": "源码档案",
    "name": "源码档案",
    "page": null,
    "modules": [
      {
        "name": "build.js",
        "label": "build",
        "dir": "scripts/build.js",
        "type": "脚本",
        "file": "scripts/build.js",
        "lines": 192,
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
            "path",
            "react-dev-utils",
            "fs-extra",
            "webpack"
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
        "name": "start.js",
        "label": "start",
        "dir": "scripts/start.js",
        "type": "脚本",
        "file": "scripts/start.js",
        "lines": 146,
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
            "fs",
            "react-dev-utils",
            "webpack",
            "webpack-dev-server"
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
        "name": "test.js",
        "label": "测试",
        "dir": "scripts/test.js",
        "type": "脚本",
        "file": "scripts/test.js",
        "lines": 53,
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
            "jest",
            "child_process"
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
        "name": "FullScreen",
        "label": "FullScreen",
        "dir": "src/components/FullScreen.js",
        "type": "自研组件",
        "file": "src/components/FullScreen.js",
        "lines": 67,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "FullScreen",
            "default"
          ],
          "imports": [
            "react",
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
        "name": "NoData",
        "label": "NoData",
        "dir": "src/components/NoData.js",
        "type": "自研组件",
        "file": "src/components/NoData.js",
        "lines": 6,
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
            "text"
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
        "name": "auth",
        "label": "auth",
        "dir": "src/views/auth",
        "type": "功能目录",
        "file": "src/views/auth/AuthRouter.js",
        "lines": 12,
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
            "react-router",
            "react-router-dom"
          ],
          "elements": [
            "Route",
            "Component",
            "Redirect"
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
              "file": "src/views/auth/AuthRouter.js",
              "lines": 12
            }
          ]
        }
      },
      {
        "name": "error",
        "label": "error",
        "dir": "src/views/error",
        "type": "功能目录",
        "file": "src/views/error/Error404.js",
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
            "antd",
            "react-router-dom"
          ],
          "elements": [
            "Row",
            "Col"
          ],
          "props": [
            "history"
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
              "file": "src/views/error/Error404.js",
              "lines": 27
            }
          ]
        }
      },
      {
        "name": "Main",
        "label": "Main",
        "dir": "src/views/Main",
        "type": "功能目录",
        "file": "src/views/Main/main.js",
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
            "react"
          ],
          "elements": [],
          "props": [
            "t"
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
              "file": "src/views/Main/main.scss",
              "lines": 44
            },
            {
              "file": "src/views/Main/main.js",
              "lines": 18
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
        "file": "src/views/auth/AuthRouter.js",
        "lines": 12
      },
      {
        "file": "src/views/error/Error404.js",
        "lines": 27
      },
      {
        "file": "src/views/Main/main.scss",
        "lines": 44
      },
      {
        "file": "src/views/Main/main.js",
        "lines": 18
      }
    ],
    "confidence": 0,
    "aliases": [
      {
        "key": "sample-training::components",
        "name": "components",
        "label": "components",
        "path": "",
        "dir": "",
        "modules": 2
      },
      {
        "key": "sample-training::src/views/auth",
        "name": "src/views/auth",
        "label": "auth",
        "path": "/auth",
        "dir": "src/views/auth",
        "modules": 1
      },
      {
        "key": "sample-training::src/views/error",
        "name": "src/views/error",
        "label": "Error404",
        "path": "/error/404",
        "dir": "src/views/error",
        "modules": 1
      },
      {
        "key": "sample-training::src/views/Main",
        "name": "src/views/Main",
        "label": "Main",
        "path": "/main",
        "dir": "src/views/Main",
        "modules": 1
      }
    ],
    "family": "archive",
    "familyLabel": "源码档案",
    "archive": true
  }
]

/** 按 UI 形态分组，便于页面分区展示 */
export const SAMPLETRAINING_BY_PATTERN = SAMPLETRAINING_DOMAINS.reduce((acc, d) => {
  const key = d.patternLabel || '通用页面'
  if (!acc[key]) acc[key] = []
  acc[key].push(d)
  return acc
}, {})

/** 查单个业务域（按 key） */
export function SAMPLETRAINING_findDomain(key) {
  return SAMPLETRAINING_DOMAINS.find((d) => d.key === key) || null
}

export default {
  project: SAMPLETRAINING_PROJECT,
  domains: SAMPLETRAINING_DOMAINS,
  byPattern: SAMPLETRAINING_BY_PATTERN,
}
