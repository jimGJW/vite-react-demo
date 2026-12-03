/**
 * data/legacy/erp-supervise.js · erp-supervise 存量功能内容层
 * ===============================================================
 * 脱敏重实现自存量项目 erp-supervise（Vue / ECharts / PDF/Excel）。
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
export const ERPSUPERVISE_PROJECT = {
  name: "erp-supervise",
  slug: "erp-supervise",
  stack: ["Vue","ECharts","PDF/Excel"],
  source: "front-end",
  sourceLabel: "前端项目库",
  description: "vue-cli-pc",
  domainCount: 11,
  moduleCount: 24,
}

/** 业务域清单：每个域是一张能筛选、能增删改的表 */
export const ERPSUPERVISE_DOMAINS = [
  {
    "key": "erp-supervise::src/views/Search",
    "label": "搜索",
    "name": "搜索",
    "page": {
      "path": "/search",
      "rawPath": "/search",
      "name": "index.vue",
      "kind": "home",
      "dir": "src/views/Search",
      "from": "route",
      "content": {
        "labels": [],
        "stateKeys": [
          "title"
        ],
        "actions": [],
        "enums": [],
        "actionFns": [],
        "components": [
          {
            "name": "guanzhu",
            "from": "./copy/guanzhu"
          },
          {
            "name": "daiban",
            "from": "./copy/daiban"
          },
          {
            "name": "daiyue",
            "from": "./copy/daiyue"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "Search",
        "label": "检索",
        "dir": "src/views/Search",
        "type": "功能目录",
        "file": "src/views/Search/index.vue",
        "lines": 87,
        "fileCount": 5,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.55,
        "columnCount": 13,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "retrievingquery"
          ],
          "imports": [
            "qs"
          ],
          "elements": [
            "cm-crumb",
            "cm-guanzhu",
            "cm-daiban",
            "cm-daiyue",
            "cm-panel",
            "cm-title",
            "el-button",
            "el-table",
            "el-table-column",
            "el-table-column--",
            "el-pagination",
            "el-form",
            "el-form-item",
            "el-input"
          ],
          "props": [],
          "state": [
            "title"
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
              "file": "src/views/Search/copy/daiyue.vue",
              "lines": 163
            },
            {
              "file": "src/views/Search/copy/daiban.vue",
              "lines": 145
            },
            {
              "file": "src/views/Search/copy/guanzhu.vue",
              "lines": 118
            },
            {
              "file": "src/views/Search/index.vue",
              "lines": 87
            },
            {
              "file": "src/views/Search/router.js",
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
        "key": "message",
        "label": "消息内容"
      },
      {
        "key": "create_time",
        "label": "消息时间"
      },
      {
        "key": "操作",
        "label": "操作"
      },
      {
        "key": "__index",
        "label": "#"
      },
      {
        "key": "file_name",
        "label": "附件名称"
      },
      {
        "key": "file_main_name",
        "label": "文件名称"
      },
      {
        "key": "file_type",
        "label": "文件类型"
      },
      {
        "key": "file_issued_number",
        "label": "发文字号/令号"
      }
    ],
    "fields": [
      {
        "key": "message",
        "label": "消息内容",
        "type": "input"
      },
      {
        "key": "create_time",
        "label": "消息时间",
        "type": "input"
      },
      {
        "key": "操作",
        "label": "操作",
        "type": "input"
      },
      {
        "key": "__index",
        "label": "#",
        "type": "input"
      },
      {
        "key": "file_name",
        "label": "附件名称",
        "type": "input"
      },
      {
        "key": "file_main_name",
        "label": "文件名称",
        "type": "input"
      },
      {
        "key": "file_type",
        "label": "文件类型",
        "type": "input"
      },
      {
        "key": "file_issued_number",
        "label": "发文字号/令号",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "message",
        "label": "消息内容",
        "type": "input"
      },
      {
        "key": "create_time",
        "label": "消息时间",
        "type": "input"
      },
      {
        "key": "操作",
        "label": "操作",
        "type": "input"
      },
      {
        "key": "__index",
        "label": "#",
        "type": "input"
      }
    ],
    "actions": [
      {
        "label": "全部已读"
      },
      {
        "label": "已读"
      },
      {
        "label": "查看"
      },
      {
        "label": "查询"
      },
      {
        "label": "取消"
      }
    ],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "erp-supervise::src/views/Search#0",
        "message": "消息内容-68",
        "create_time": "9月12日",
        "操作": "操作-80",
        "__index": "#-57",
        "file_name": "示例用户 A",
        "file_main_name": "示例用户 C",
        "file_type": "文件类型-64",
        "file_issued_number": "842",
        "creater_name": "示例用户 B",
        "permit_commit_user_name": "示例用户 B",
        "id": "id-1490",
        "at_name": "示例用户 C",
        "at_text": "检索条件-18"
      },
      {
        "__id": "erp-supervise::src/views/Search#1",
        "message": "消息内容-25",
        "create_time": "6月11日",
        "操作": "操作-99",
        "__index": "#-92",
        "file_name": "示例用户 A",
        "file_main_name": "示例用户 A",
        "file_type": "文件类型-97",
        "file_issued_number": "165",
        "creater_name": "示例用户 C",
        "permit_commit_user_name": "示例用户 C",
        "id": "id-7586",
        "at_name": "示例用户 A",
        "at_text": "检索条件-69"
      },
      {
        "__id": "erp-supervise::src/views/Search#2",
        "message": "消息内容-98",
        "create_time": "3月6日",
        "操作": "操作-32",
        "__index": "#-97",
        "file_name": "示例用户 A",
        "file_main_name": "示例用户 B",
        "file_type": "文件类型-88",
        "file_issued_number": "348",
        "creater_name": "示例用户 A",
        "permit_commit_user_name": "示例用户 C",
        "id": "id-6230",
        "at_name": "示例用户 C",
        "at_text": "检索条件-84"
      },
      {
        "__id": "erp-supervise::src/views/Search#3",
        "message": "消息内容-77",
        "create_time": "12月1日",
        "操作": "操作-29",
        "__index": "#-84",
        "file_name": "示例用户 B",
        "file_main_name": "示例用户 C",
        "file_type": "文件类型-17",
        "file_issued_number": "871",
        "creater_name": "示例用户 A",
        "permit_commit_user_name": "示例用户 C",
        "id": "id-7276",
        "at_name": "示例用户 C",
        "at_text": "检索条件-29"
      },
      {
        "__id": "erp-supervise::src/views/Search#4",
        "message": "消息内容-26",
        "create_time": "9月16日",
        "操作": "操作-76",
        "__index": "#-33",
        "file_name": "示例用户 A",
        "file_main_name": "示例用户 B",
        "file_type": "文件类型-96",
        "file_issued_number": "226",
        "creater_name": "示例用户 A",
        "permit_commit_user_name": "示例用户 C",
        "id": "id-1772",
        "at_name": "示例用户 B",
        "at_text": "检索条件-70"
      },
      {
        "__id": "erp-supervise::src/views/Search#5",
        "message": "消息内容-69",
        "create_time": "2月27日",
        "操作": "操作-65",
        "__index": "#-56",
        "file_name": "示例用户 B",
        "file_main_name": "示例用户 C",
        "file_type": "文件类型-91",
        "file_issued_number": "137",
        "creater_name": "示例用户 B",
        "permit_commit_user_name": "示例用户 C",
        "id": "id-2270",
        "at_name": "示例用户 B",
        "at_text": "检索条件-29"
      },
      {
        "__id": "erp-supervise::src/views/Search#6",
        "message": "消息内容-54",
        "create_time": "7月22日",
        "操作": "操作-16",
        "__index": "#-35",
        "file_name": "示例用户 C",
        "file_main_name": "示例用户 A",
        "file_type": "文件类型-46",
        "file_issued_number": "24",
        "creater_name": "示例用户 C",
        "permit_commit_user_name": "示例用户 A",
        "id": "id-1952",
        "at_name": "示例用户 A",
        "at_text": "检索条件-98"
      },
      {
        "__id": "erp-supervise::src/views/Search#7",
        "message": "消息内容-45",
        "create_time": "4月25日",
        "操作": "操作-25",
        "__index": "#-40",
        "file_name": "示例用户 A",
        "file_main_name": "示例用户 C",
        "file_type": "文件类型-65",
        "file_issued_number": "271",
        "creater_name": "示例用户 B",
        "permit_commit_user_name": "示例用户 C",
        "id": "id-3734",
        "at_name": "示例用户 A",
        "at_text": "检索条件-11"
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
        "file": "src/views/Search/copy/daiyue.vue",
        "lines": 163
      },
      {
        "file": "src/views/Search/copy/daiban.vue",
        "lines": 145
      },
      {
        "file": "src/views/Search/copy/guanzhu.vue",
        "lines": 118
      },
      {
        "file": "src/views/Search/index.vue",
        "lines": 87
      },
      {
        "file": "src/views/Search/router.js",
        "lines": 8
      }
    ],
    "confidence": 0.55,
    "aliases": [
      {
        "key": "erp-supervise::节点查询",
        "name": "节点查询",
        "label": "节点查询",
        "path": "/refomation/control-node/search",
        "dir": "",
        "modules": 0
      }
    ],
    "family": "search",
    "familyLabel": "搜索"
  },
  {
    "key": "erp-supervise::src/views/HighProblem",
    "label": "HighProblem",
    "name": "src/views/HighProblem",
    "page": {
      "path": "/highproblem",
      "rawPath": "/highproblem",
      "name": "HighProblem",
      "kind": "other",
      "dir": "src/views/HighProblem",
      "from": "dir",
      "content": null
    },
    "modules": [
      {
        "name": "HighProblem",
        "label": "HighProblem",
        "dir": "src/views/HighProblem",
        "type": "功能目录",
        "file": "src/views/HighProblem/canshu/index.vue",
        "lines": 38,
        "fileCount": 7,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.85,
        "columnCount": 27,
        "fieldCount": 2,
        "profile": {
          "exports": [
            "index"
          ],
          "imports": [],
          "elements": [
            "router-view",
            "cm-crumb",
            "cm-panel",
            "cm-title",
            "el-upload--",
            "el-button",
            "el-divider",
            "el-table",
            "el-table-column",
            "el-pagination",
            "el-dialog",
            "cm-collapse",
            "el-form",
            "el-form-item",
            "el-input",
            "el-select",
            "el-option",
            "el-date-picker",
            "el-cascader",
            "el-input-number",
            "el-alert"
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
              "file": "src/views/HighProblem/maintain.vue",
              "lines": 1283
            },
            {
              "file": "src/views/HighProblem/query.vue",
              "lines": 1129
            },
            {
              "file": "src/views/HighProblem/canshu/anjuanshuju.vue",
              "lines": 423
            },
            {
              "file": "src/views/HighProblem/canshu/haiguan.vue",
              "lines": 408
            },
            {
              "file": "src/views/HighProblem/canshu/hechaxiangmu.vue",
              "lines": 294
            },
            {
              "file": "src/views/HighProblem/canshu/relation.vue",
              "lines": 240
            },
            {
              "file": "src/views/HighProblem/canshu/mybusiness.vue",
              "lines": 173
            },
            {
              "file": "src/views/HighProblem/router.js",
              "lines": 56
            },
            {
              "file": "src/views/HighProblem/canshu/index.vue",
              "lines": 38
            },
            {
              "file": "src/views/HighProblem/index.vue",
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
        "key": "__index",
        "label": "#"
      },
      {
        "key": "title",
        "label": "问题标题"
      },
      {
        "key": "business_area_name",
        "label": "业务领域"
      },
      {
        "key": "business_type_name",
        "label": "业务类型"
      },
      {
        "key": "business_segment_name",
        "label": "业务环节"
      },
      {
        "key": "node_name",
        "label": "节点名称"
      },
      {
        "key": "level",
        "label": "级别"
      },
      {
        "key": "risk_level",
        "label": "风险等级"
      }
    ],
    "fields": [
      {
        "key": "num",
        "label": "案卷数量",
        "type": "number"
      },
      {
        "key": "key_name",
        "label": "核查项目",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "num",
        "label": "案卷数量",
        "type": "number"
      },
      {
        "key": "key_name",
        "label": "核查项目",
        "type": "input"
      }
    ],
    "actions": [
      {
        "label": "导入word"
      },
      {
        "label": "全选"
      },
      {
        "label": "提交"
      },
      {
        "label": "删除"
      },
      {
        "label": "新增"
      }
    ],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "erp-supervise::src/views/HighProblem#0",
        "__index": "#-30",
        "title": "问题标题-88",
        "business_area_name": "示例用户 A",
        "business_type_name": "示例用户 B",
        "business_segment_name": "示例用户 A",
        "node_name": "示例用户 A",
        "level": "级别-30",
        "risk_level": "风险等级-18",
        "record_name": "示例用户 C",
        "question_des": "问题描述-75",
        "violate_rule": "违反规定-37",
        "rule_detail": "具体条款-20",
        "second_custom": "二级海关单位-38",
        "third_custom": "三级海关单位-91",
        "question_source": "问题来源-84",
        "question_time": "12月25日",
        "操作": "操作-91",
        "CUSTOMS_NAME": "示例用户 B",
        "CUSTOMS_CODE": "关区代码-48",
        "NUM": "617",
        "CREATE_DATE": "1月8日",
        "PARENT_CUSTOMS": "父海关代码-27",
        "ORG_ID": "示例分中心",
        "ORG_FULL_PATH": "示例区域中心",
        "key_name": "示例用户 A",
        "year": "年份-93",
        "update_time": "3月18日"
      },
      {
        "__id": "erp-supervise::src/views/HighProblem#1",
        "__index": "#-63",
        "title": "问题标题-89",
        "business_area_name": "示例用户 C",
        "business_type_name": "示例用户 B",
        "business_segment_name": "示例用户 B",
        "node_name": "示例用户 B",
        "level": "级别-59",
        "risk_level": "风险等级-87",
        "record_name": "示例用户 C",
        "question_des": "问题描述-64",
        "violate_rule": "违反规定-20",
        "rule_detail": "具体条款-97",
        "second_custom": "二级海关单位-63",
        "third_custom": "三级海关单位-80",
        "question_source": "问题来源-33",
        "question_time": "11月6日",
        "操作": "操作-20",
        "CUSTOMS_NAME": "示例用户 C",
        "CUSTOMS_CODE": "关区代码-65",
        "NUM": "24",
        "CREATE_DATE": "10月23日",
        "PARENT_CUSTOMS": "父海关代码-78",
        "ORG_ID": "示例中心",
        "ORG_FULL_PATH": "示例分中心",
        "key_name": "示例用户 C",
        "year": "年份-20",
        "update_time": "12月25日"
      },
      {
        "__id": "erp-supervise::src/views/HighProblem#2",
        "__index": "#-92",
        "title": "问题标题-88",
        "business_area_name": "示例用户 B",
        "business_type_name": "示例用户 C",
        "business_segment_name": "示例用户 C",
        "node_name": "示例用户 C",
        "level": "级别-46",
        "risk_level": "风险等级-96",
        "record_name": "示例用户 A",
        "question_des": "问题描述-35",
        "violate_rule": "违反规定-65",
        "rule_detail": "具体条款-62",
        "second_custom": "二级海关单位-74",
        "third_custom": "三级海关单位-29",
        "question_source": "问题来源-26",
        "question_time": "6月15日",
        "操作": "操作-51",
        "CUSTOMS_NAME": "示例用户 A",
        "CUSTOMS_CODE": "关区代码-70",
        "NUM": "27",
        "CREATE_DATE": "7月18日",
        "PARENT_CUSTOMS": "父海关代码-75",
        "ORG_ID": "示例中心",
        "ORG_FULL_PATH": "示例区域中心",
        "key_name": "示例用户 C",
        "year": "年份-13",
        "update_time": "5月4日"
      },
      {
        "__id": "erp-supervise::src/views/HighProblem#3",
        "__index": "#-55",
        "title": "问题标题-69",
        "business_area_name": "示例用户 B",
        "business_type_name": "示例用户 A",
        "business_segment_name": "示例用户 A",
        "node_name": "示例用户 C",
        "level": "级别-41",
        "risk_level": "风险等级-65",
        "record_name": "示例用户 B",
        "question_des": "问题描述-40",
        "violate_rule": "违反规定-82",
        "rule_detail": "具体条款-59",
        "second_custom": "二级海关单位-23",
        "third_custom": "三级海关单位-48",
        "question_source": "问题来源-69",
        "question_time": "1月4日",
        "操作": "操作-52",
        "CUSTOMS_NAME": "示例用户 A",
        "CUSTOMS_CODE": "关区代码-83",
        "NUM": "462",
        "CREATE_DATE": "4月25日",
        "PARENT_CUSTOMS": "父海关代码-88",
        "ORG_ID": "示例区域中心",
        "ORG_FULL_PATH": "示例分中心",
        "key_name": "示例用户 B",
        "year": "年份-56",
        "update_time": "6月23日"
      },
      {
        "__id": "erp-supervise::src/views/HighProblem#4",
        "__index": "#-90",
        "title": "问题标题-88",
        "business_area_name": "示例用户 C",
        "business_type_name": "示例用户 A",
        "business_segment_name": "示例用户 A",
        "node_name": "示例用户 C",
        "level": "级别-26",
        "risk_level": "风险等级-20",
        "record_name": "示例用户 A",
        "question_des": "问题描述-71",
        "violate_rule": "违反规定-71",
        "rule_detail": "具体条款-26",
        "second_custom": "二级海关单位-34",
        "third_custom": "三级海关单位-23",
        "question_source": "问题来源-58",
        "question_time": "4月17日",
        "操作": "操作-97",
        "CUSTOMS_NAME": "示例用户 C",
        "CUSTOMS_CODE": "关区代码-38",
        "NUM": "329",
        "CREATE_DATE": "9月20日",
        "PARENT_CUSTOMS": "父海关代码-69",
        "ORG_ID": "示例中心",
        "ORG_FULL_PATH": "示例区域中心",
        "key_name": "示例用户 C",
        "year": "年份-67",
        "update_time": "11月10日"
      },
      {
        "__id": "erp-supervise::src/views/HighProblem#5",
        "__index": "#-39",
        "title": "问题标题-15",
        "business_area_name": "示例用户 C",
        "business_type_name": "示例用户 A",
        "business_segment_name": "示例用户 B",
        "node_name": "示例用户 A",
        "level": "级别-15",
        "risk_level": "风险等级-71",
        "record_name": "示例用户 B",
        "question_des": "问题描述-60",
        "violate_rule": "违反规定-26",
        "rule_detail": "具体条款-79",
        "second_custom": "二级海关单位-33",
        "third_custom": "三级海关单位-36",
        "question_source": "问题来源-93",
        "question_time": "11月14日",
        "操作": "操作-74",
        "CUSTOMS_NAME": "示例用户 B",
        "CUSTOMS_CODE": "关区代码-53",
        "NUM": "556",
        "CREATE_DATE": "10月3日",
        "PARENT_CUSTOMS": "父海关代码-86",
        "ORG_ID": "示例中心",
        "ORG_FULL_PATH": "示例分中心",
        "key_name": "示例用户 B",
        "year": "年份-98",
        "update_time": "12月1日"
      },
      {
        "__id": "erp-supervise::src/views/HighProblem#6",
        "__index": "#-44",
        "title": "问题标题-44",
        "business_area_name": "示例用户 A",
        "business_type_name": "示例用户 C",
        "business_segment_name": "示例用户 C",
        "node_name": "示例用户 B",
        "level": "级别-66",
        "risk_level": "风险等级-84",
        "record_name": "示例用户 A",
        "question_des": "问题描述-85",
        "violate_rule": "违反规定-37",
        "rule_detail": "具体条款-78",
        "second_custom": "二级海关单位-26",
        "third_custom": "三级海关单位-39",
        "question_source": "问题来源-84",
        "question_time": "2月11日",
        "操作": "操作-53",
        "CUSTOMS_NAME": "示例用户 A",
        "CUSTOMS_CODE": "关区代码-46",
        "NUM": "291",
        "CREATE_DATE": "11月10日",
        "PARENT_CUSTOMS": "父海关代码-61",
        "ORG_ID": "示例区域中心",
        "ORG_FULL_PATH": "示例分中心",
        "key_name": "示例用户 A",
        "year": "年份-69",
        "update_time": "5月20日"
      },
      {
        "__id": "erp-supervise::src/views/HighProblem#7",
        "__index": "#-31",
        "title": "问题标题-81",
        "business_area_name": "示例用户 C",
        "business_type_name": "示例用户 C",
        "business_segment_name": "示例用户 B",
        "node_name": "示例用户 B",
        "level": "级别-49",
        "risk_level": "风险等级-59",
        "record_name": "示例用户 B",
        "question_des": "问题描述-70",
        "violate_rule": "违反规定-86",
        "rule_detail": "具体条款-39",
        "second_custom": "二级海关单位-55",
        "third_custom": "三级海关单位-46",
        "question_source": "问题来源-35",
        "question_time": "5月8日",
        "操作": "操作-50",
        "CUSTOMS_NAME": "示例用户 A",
        "CUSTOMS_CODE": "关区代码-49",
        "NUM": "482",
        "CREATE_DATE": "4月13日",
        "PARENT_CUSTOMS": "父海关代码-36",
        "ORG_ID": "示例区域中心",
        "ORG_FULL_PATH": "示例区域中心",
        "key_name": "示例用户 C",
        "year": "年份-62",
        "update_time": "2月3日"
      }
    ],
    "profile": {
      "exports": [
        "index"
      ],
      "imports": [],
      "elements": [
        "router-view",
        "cm-crumb",
        "cm-panel",
        "cm-title",
        "el-upload--",
        "el-button",
        "el-divider",
        "el-table",
        "el-table-column",
        "el-pagination",
        "el-dialog",
        "cm-collapse",
        "el-form",
        "el-form-item",
        "el-input",
        "el-select",
        "el-option",
        "el-date-picker",
        "el-cascader",
        "el-input-number",
        "el-alert"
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
        "file": "src/views/HighProblem/maintain.vue",
        "lines": 1283
      },
      {
        "file": "src/views/HighProblem/query.vue",
        "lines": 1129
      },
      {
        "file": "src/views/HighProblem/canshu/anjuanshuju.vue",
        "lines": 423
      },
      {
        "file": "src/views/HighProblem/canshu/haiguan.vue",
        "lines": 408
      },
      {
        "file": "src/views/HighProblem/canshu/hechaxiangmu.vue",
        "lines": 294
      },
      {
        "file": "src/views/HighProblem/canshu/relation.vue",
        "lines": 240
      },
      {
        "file": "src/views/HighProblem/canshu/mybusiness.vue",
        "lines": 173
      },
      {
        "file": "src/views/HighProblem/router.js",
        "lines": 56
      },
      {
        "file": "src/views/HighProblem/canshu/index.vue",
        "lines": 38
      },
      {
        "file": "src/views/HighProblem/index.vue",
        "lines": 14
      }
    ],
    "confidence": 0.85
  },
  {
    "key": "erp-supervise::src/views/Params",
    "label": "index.vue",
    "name": "src/views/Params",
    "page": {
      "path": "/params",
      "rawPath": "/params",
      "name": "index.vue",
      "kind": "home",
      "dir": "src/views/Params",
      "from": "route",
      "content": {
        "labels": [],
        "stateKeys": [],
        "actions": [],
        "enums": [],
        "actionFns": [
          "beforeCreate",
          "beforeMount",
          "beforeUpdate",
          "updated",
          "beforeDestroy",
          "destroyed"
        ],
        "components": []
      }
    },
    "modules": [
      {
        "name": "Params",
        "label": "Params",
        "dir": "src/views/Params",
        "type": "功能目录",
        "file": "src/views/Params/index.vue",
        "lines": 38,
        "fileCount": 7,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.85,
        "columnCount": 11,
        "fieldCount": 2,
        "profile": {
          "exports": [
            "index"
          ],
          "imports": [
            "axios"
          ],
          "elements": [
            "router-view",
            "cm-crumb",
            "cm-panel",
            "el-button",
            "el-tree",
            "el-dialog",
            "el-form",
            "el-form-item",
            "el-input",
            "cm-title",
            "cm-profess",
            "el-table",
            "el-table-column",
            "cm-add-dialog",
            "el-pagination"
          ],
          "props": [
            "label",
            "isLeaf"
          ],
          "state": [
            "api",
            "tableData"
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
              "file": "src/views/Params/newBusiness.vue",
              "lines": 492
            },
            {
              "file": "src/views/Params/business.vue",
              "lines": 447
            },
            {
              "file": "src/views/Params/abcd.vue",
              "lines": 144
            },
            {
              "file": "src/views/Params/index.vue",
              "lines": 38
            },
            {
              "file": "src/views/Params/set.vue",
              "lines": 38
            },
            {
              "file": "src/views/Params/system.vue",
              "lines": 38
            },
            {
              "file": "src/views/Params/router.js",
              "lines": 31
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
        "label": "ID"
      },
      {
        "key": "business_name",
        "label": "业务名称"
      },
      {
        "key": "type_level",
        "label": "业务级别"
      },
      {
        "key": "type_name",
        "label": "类型"
      },
      {
        "key": "操作",
        "label": "操作"
      },
      {
        "key": "__index",
        "label": "#"
      },
      {
        "key": "序号",
        "label": "序号"
      },
      {
        "key": "all_path_name",
        "label": "部门全路径"
      }
    ],
    "fields": [
      {
        "key": "business_name",
        "label": "父节点",
        "type": "input"
      },
      {
        "key": "child_name",
        "label": "title===",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "business_name",
        "label": "父节点",
        "type": "input"
      },
      {
        "key": "child_name",
        "label": "title===",
        "type": "input"
      }
    ],
    "actions": [
      {
        "label": "添加业务领域"
      },
      {
        "label": "append(node,data)\"\n          >\n            添加节点"
      },
      {
        "label": "remove(node, data)\"\n          >\n           删除"
      },
      {
        "label": "取 消"
      },
      {
        "label": "确 认"
      }
    ],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "erp-supervise::src/views/Params#0",
        "id": "ID-8030",
        "business_name": "示例用户 C",
        "type_level": "业务级别-22",
        "type_name": "示例用户 A",
        "操作": "操作-92",
        "__index": "#-13",
        "序号": "序号-99",
        "all_path_name": "示例用户 B",
        "display_name": "示例用户 C",
        "org_guid": "示例分中心",
        "customs_code": "关区代码-61"
      },
      {
        "__id": "erp-supervise::src/views/Params#1",
        "id": "ID-6861",
        "business_name": "示例用户 C",
        "type_level": "业务级别-39",
        "type_name": "示例用户 B",
        "操作": "操作-55",
        "__index": "#-14",
        "序号": "序号-78",
        "all_path_name": "示例用户 B",
        "display_name": "示例用户 C",
        "org_guid": "示例区域中心",
        "customs_code": "关区代码-18"
      },
      {
        "__id": "erp-supervise::src/views/Params#2",
        "id": "ID-8857",
        "business_name": "示例用户 C",
        "type_level": "业务级别-28",
        "type_name": "示例用户 B",
        "操作": "操作-96",
        "__index": "#-25",
        "序号": "序号-61",
        "all_path_name": "示例用户 A",
        "display_name": "示例用户 B",
        "org_guid": "示例中心",
        "customs_code": "关区代码-87"
      },
      {
        "__id": "erp-supervise::src/views/Params#3",
        "id": "ID-5207",
        "business_name": "示例用户 A",
        "type_level": "业务级别-63",
        "type_name": "示例用户 C",
        "操作": "操作-33",
        "__index": "#-24",
        "序号": "序号-90",
        "all_path_name": "示例用户 C",
        "display_name": "示例用户 B",
        "org_guid": "示例分中心",
        "customs_code": "关区代码-72"
      },
      {
        "__id": "erp-supervise::src/views/Params#4",
        "id": "ID-7995",
        "business_name": "示例用户 C",
        "type_level": "业务级别-38",
        "type_name": "示例用户 A",
        "操作": "操作-40",
        "__index": "#-67",
        "序号": "序号-77",
        "all_path_name": "示例用户 C",
        "display_name": "示例用户 A",
        "org_guid": "示例中心",
        "customs_code": "关区代码-65"
      },
      {
        "__id": "erp-supervise::src/views/Params#5",
        "id": "ID-3319",
        "business_name": "示例用户 A",
        "type_level": "业务级别-75",
        "type_name": "示例用户 B",
        "操作": "操作-99",
        "__index": "#-32",
        "序号": "序号-36",
        "all_path_name": "示例用户 A",
        "display_name": "示例用户 A",
        "org_guid": "示例区域中心",
        "customs_code": "关区代码-42"
      },
      {
        "__id": "erp-supervise::src/views/Params#6",
        "id": "ID-1357",
        "business_name": "示例用户 C",
        "type_level": "业务级别-16",
        "type_name": "示例用户 A",
        "操作": "操作-34",
        "__index": "#-53",
        "序号": "序号-75",
        "all_path_name": "示例用户 C",
        "display_name": "示例用户 A",
        "org_guid": "示例分中心",
        "customs_code": "关区代码-51"
      },
      {
        "__id": "erp-supervise::src/views/Params#7",
        "id": "ID-9637",
        "business_name": "示例用户 B",
        "type_level": "业务级别-35",
        "type_name": "示例用户 A",
        "操作": "操作-89",
        "__index": "#-54",
        "序号": "序号-80",
        "all_path_name": "示例用户 C",
        "display_name": "示例用户 B",
        "org_guid": "示例中心",
        "customs_code": "关区代码-66"
      }
    ],
    "profile": {
      "exports": [
        "index"
      ],
      "imports": [
        "axios"
      ],
      "elements": [
        "router-view",
        "cm-crumb",
        "cm-panel",
        "el-button",
        "el-tree",
        "el-dialog",
        "el-form",
        "el-form-item",
        "el-input",
        "cm-title",
        "cm-profess",
        "el-table",
        "el-table-column",
        "cm-add-dialog",
        "el-pagination"
      ],
      "props": [
        "label",
        "isLeaf"
      ],
      "state": [
        "api",
        "tableData"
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
        "file": "src/views/Params/newBusiness.vue",
        "lines": 492
      },
      {
        "file": "src/views/Params/business.vue",
        "lines": 447
      },
      {
        "file": "src/views/Params/abcd.vue",
        "lines": 144
      },
      {
        "file": "src/views/Params/index.vue",
        "lines": 38
      },
      {
        "file": "src/views/Params/set.vue",
        "lines": 38
      },
      {
        "file": "src/views/Params/system.vue",
        "lines": 38
      },
      {
        "file": "src/views/Params/router.js",
        "lines": 31
      }
    ],
    "confidence": 0.85
  },
  {
    "key": "erp-supervise::src/views/Synthesize",
    "label": "index.vue",
    "name": "src/views/Synthesize",
    "page": {
      "path": "/synthesize",
      "rawPath": "/synthesize",
      "name": "index.vue",
      "kind": "home",
      "dir": "src/views/Synthesize",
      "from": "route",
      "content": null
    },
    "modules": [
      {
        "name": "Synthesize",
        "label": "Synthesize",
        "dir": "src/views/Synthesize",
        "type": "功能目录",
        "file": "src/views/Synthesize/index.vue",
        "lines": 14,
        "fileCount": 5,
        "empty": "",
        "pattern": "dashboard",
        "patternLabel": "仪表盘",
        "confidence": 0.55,
        "columnCount": 21,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "index"
          ],
          "imports": [
            "echarts"
          ],
          "elements": [
            "router-view",
            "cm-crumb",
            "cm-collapse",
            "el-form",
            "el-form-item",
            "el-date-picker",
            "el-button",
            "cm-panel",
            "el-tabs",
            "el-tab-pane",
            "el-table",
            "el-table-column",
            "el-row",
            "el-col",
            "panel-group",
            "cm-title",
            "el-card",
            "el-badge"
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
              "file": "src/views/Synthesize/syn.vue",
              "lines": 484
            },
            {
              "file": "src/views/Synthesize/home2.vue",
              "lines": 407
            },
            {
              "file": "src/views/Synthesize/zhiduguifan.vue",
              "lines": 379
            },
            {
              "file": "src/views/Synthesize/router.js",
              "lines": 24
            },
            {
              "file": "src/views/Synthesize/index.vue",
              "lines": 14
            }
          ]
        }
      }
    ],
    "pattern": "dashboard",
    "patternLabel": "仪表盘",
    "columns": [
      {
        "key": "dept_name",
        "label": "单位名称"
      },
      {
        "key": "登录",
        "label": "登录"
      },
      {
        "key": "login",
        "label": "次数"
      },
      {
        "key": "login_percent",
        "label": "占比"
      },
      {
        "key": "检索",
        "label": "检索"
      },
      {
        "key": "search",
        "label": "次数"
      },
      {
        "key": "search_percent",
        "label": "占比"
      },
      {
        "key": "下载",
        "label": "下载"
      }
    ],
    "fields": [
      {
        "key": "dept_name",
        "label": "单位名称",
        "type": "input"
      },
      {
        "key": "登录",
        "label": "登录",
        "type": "input"
      },
      {
        "key": "login",
        "label": "次数",
        "type": "input"
      },
      {
        "key": "login_percent",
        "label": "占比",
        "type": "input"
      },
      {
        "key": "检索",
        "label": "检索",
        "type": "input"
      },
      {
        "key": "search",
        "label": "次数",
        "type": "input"
      },
      {
        "key": "search_percent",
        "label": "占比",
        "type": "input"
      },
      {
        "key": "下载",
        "label": "下载",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "dept_name",
        "label": "单位名称",
        "type": "input"
      },
      {
        "key": "登录",
        "label": "登录",
        "type": "input"
      },
      {
        "key": "login",
        "label": "次数",
        "type": "input"
      },
      {
        "key": "login_percent",
        "label": "占比",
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
        "label": "导出"
      },
      {
        "label": "更多"
      }
    ],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "erp-supervise::src/views/Synthesize#0",
        "dept_name": "示例用户 A",
        "登录": "登录-59",
        "login": "次数-42",
        "login_percent": "占比-58",
        "检索": "检索-19",
        "search": "次数-47",
        "search_percent": "占比-13",
        "下载": "下载-81",
        "download": "次数-37",
        "download_percent": "占比-45",
        "依据性文件维护": "依据性文件维护-60",
        "file1": "次数-34",
        "file1_percent": "占比-30",
        "流程图维护": "流程图维护-49",
        "file2": "次数-31",
        "file2_percent": "占比-33",
        "空白台账维护": "空白台账维护-84",
        "file3": "次数-32",
        "total": "848",
        "percent": "占比-18",
        "custom_name": "示例用户 B"
      },
      {
        "__id": "erp-supervise::src/views/Synthesize#1",
        "dept_name": "示例用户 A",
        "登录": "登录-32",
        "login": "次数-77",
        "login_percent": "占比-35",
        "检索": "检索-36",
        "search": "次数-72",
        "search_percent": "占比-40",
        "下载": "下载-72",
        "download": "次数-24",
        "download_percent": "占比-96",
        "依据性文件维护": "依据性文件维护-19",
        "file1": "次数-13",
        "file1_percent": "占比-79",
        "流程图维护": "流程图维护-32",
        "file2": "次数-12",
        "file2_percent": "占比-22",
        "空白台账维护": "空白台账维护-21",
        "file3": "次数-11",
        "total": "861",
        "percent": "占比-45",
        "custom_name": "示例用户 A"
      },
      {
        "__id": "erp-supervise::src/views/Synthesize#2",
        "dept_name": "示例用户 C",
        "登录": "登录-33",
        "login": "次数-68",
        "login_percent": "占比-58",
        "检索": "检索-29",
        "search": "次数-47",
        "search_percent": "占比-31",
        "下载": "下载-99",
        "download": "次数-67",
        "download_percent": "占比-31",
        "依据性文件维护": "依据性文件维护-90",
        "file1": "次数-90",
        "file1_percent": "占比-60",
        "流程图维护": "流程图维护-89",
        "file2": "次数-91",
        "file2_percent": "占比-11",
        "空白台账维护": "空白台账维护-62",
        "file3": "次数-92",
        "total": "906",
        "percent": "占比-34",
        "custom_name": "示例用户 B"
      },
      {
        "__id": "erp-supervise::src/views/Synthesize#3",
        "dept_name": "示例用户 C",
        "登录": "登录-88",
        "login": "次数-65",
        "login_percent": "占比-31",
        "检索": "检索-36",
        "search": "次数-38",
        "search_percent": "占比-60",
        "下载": "下载-80",
        "download": "次数-72",
        "download_percent": "占比-88",
        "依据性文件维护": "依据性文件维护-11",
        "file1": "次数-75",
        "file1_percent": "占比-47",
        "流程图维护": "流程图维护-26",
        "file2": "次数-78",
        "file2_percent": "占比-34",
        "空白台账维护": "空白台账维护-67",
        "file3": "次数-77",
        "total": "311",
        "percent": "占比-77",
        "custom_name": "示例用户 B"
      },
      {
        "__id": "erp-supervise::src/views/Synthesize#4",
        "dept_name": "示例用户 A",
        "登录": "登录-35",
        "login": "次数-86",
        "login_percent": "占比-76",
        "检索": "检索-41",
        "search": "次数-41",
        "search_percent": "占比-63",
        "下载": "下载-11",
        "download": "次数-27",
        "download_percent": "占比-69",
        "依据性文件维护": "依据性文件维护-36",
        "file1": "次数-84",
        "file1_percent": "占比-26",
        "流程图维护": "流程图维护-93",
        "file2": "次数-81",
        "file2_percent": "占比-35",
        "空白台账维护": "空白台账维护-80",
        "file3": "次数-82",
        "total": "648",
        "percent": "占比-94",
        "custom_name": "示例用户 B"
      },
      {
        "__id": "erp-supervise::src/views/Synthesize#5",
        "dept_name": "示例用户 A",
        "登录": "登录-30",
        "login": "次数-57",
        "login_percent": "占比-55",
        "检索": "检索-14",
        "search": "次数-90",
        "search_percent": "占比-64",
        "下载": "下载-66",
        "download": "次数-68",
        "download_percent": "占比-34",
        "依据性文件维护": "依据性文件维护-17",
        "file1": "次数-93",
        "file1_percent": "占比-55",
        "流程图维护": "流程图维护-42",
        "file2": "次数-92",
        "file2_percent": "占比-46",
        "空白台账维护": "空白台账维护-65",
        "file3": "次数-91",
        "total": "281",
        "percent": "占比-63",
        "custom_name": "示例用户 A"
      },
      {
        "__id": "erp-supervise::src/views/Synthesize#6",
        "dept_name": "示例用户 C",
        "登录": "登录-75",
        "login": "次数-36",
        "login_percent": "占比-80",
        "检索": "检索-95",
        "search": "次数-25",
        "search_percent": "占比-37",
        "下载": "下载-99",
        "download": "次数-47",
        "download_percent": "占比-91",
        "依据性文件维护": "依据性文件维护-16",
        "file1": "次数-66",
        "file1_percent": "占比-42",
        "流程图维护": "流程图维护-43",
        "file2": "次数-67",
        "file2_percent": "占比-45",
        "空白台账维护": "空白台账维护-92",
        "file3": "次数-68",
        "total": "782",
        "percent": "占比-28",
        "custom_name": "示例用户 C"
      },
      {
        "__id": "erp-supervise::src/views/Synthesize#7",
        "dept_name": "示例用户 B",
        "登录": "登录-80",
        "login": "次数-79",
        "login_percent": "占比-23",
        "检索": "检索-88",
        "search": "次数-66",
        "search_percent": "占比-66",
        "下载": "下载-48",
        "download": "次数-34",
        "download_percent": "占比-12",
        "依据性文件维护": "依据性文件维护-81",
        "file1": "次数-45",
        "file1_percent": "占比-29",
        "流程图维护": "流程图维护-32",
        "file2": "次数-48",
        "file2_percent": "占比-58",
        "空白台账维护": "空白台账维护-21",
        "file3": "次数-47",
        "total": "603",
        "percent": "占比-53",
        "custom_name": "示例用户 B"
      }
    ],
    "profile": {
      "exports": [
        "index"
      ],
      "imports": [
        "echarts"
      ],
      "elements": [
        "router-view",
        "cm-crumb",
        "cm-collapse",
        "el-form",
        "el-form-item",
        "el-date-picker",
        "el-button",
        "cm-panel",
        "el-tabs",
        "el-tab-pane",
        "el-table",
        "el-table-column",
        "el-row",
        "el-col",
        "panel-group",
        "cm-title",
        "el-card",
        "el-badge"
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
        "file": "src/views/Synthesize/syn.vue",
        "lines": 484
      },
      {
        "file": "src/views/Synthesize/home2.vue",
        "lines": 407
      },
      {
        "file": "src/views/Synthesize/zhiduguifan.vue",
        "lines": 379
      },
      {
        "file": "src/views/Synthesize/router.js",
        "lines": 24
      },
      {
        "file": "src/views/Synthesize/index.vue",
        "lines": 14
      }
    ],
    "confidence": 0.55
  },
  {
    "key": "erp-supervise::src/views/dashboard",
    "label": "index.vue",
    "name": "src/views/dashboard",
    "page": {
      "path": "/dashboard",
      "rawPath": "/dashboard",
      "name": "index.vue",
      "kind": "home",
      "dir": "src/views/dashboard",
      "from": "route",
      "content": {
        "labels": [],
        "stateKeys": [
          "currentRole"
        ],
        "actions": [],
        "enums": [],
        "actionFns": [],
        "components": [
          {
            "name": "adminDashboard",
            "from": "./admin"
          },
          {
            "name": "editorDashboard",
            "from": "./editor"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "dashboard",
        "label": "仪表盘",
        "dir": "src/views/dashboard",
        "type": "功能目录",
        "file": "src/views/dashboard/admin/components/TodoList/index.vue",
        "lines": 128,
        "fileCount": 7,
        "empty": "",
        "pattern": "dashboard",
        "patternLabel": "仪表盘",
        "confidence": 0.85,
        "columnCount": 15,
        "fieldCount": 6,
        "profile": {
          "exports": [
            "DashboardAdmin"
          ],
          "imports": [
            "vuex"
          ],
          "elements": [
            "github-corner",
            "panel-group",
            "el-row",
            "line-chart",
            "el-col",
            "raddar-chart",
            "pie-chart",
            "bar-chart",
            "transaction-table",
            "todo-list",
            "box-card",
            "pan-thumb",
            "router-view",
            "el-table",
            "el-table-column",
            "el-tag",
            "cm-crumb",
            "cm-panel",
            "el-form",
            "el-form-item",
            "el-button",
            "el-input",
            "el-pagination",
            "el-dialog"
          ],
          "props": [],
          "state": [
            "lineChartData",
            "emptyGif",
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
              "file": "src/views/dashboard/YHGL.vue",
              "lines": 564
            },
            {
              "file": "src/views/dashboard/GNGL.vue",
              "lines": 472
            },
            {
              "file": "src/views/dashboard/admin/components/TodoList/index.scss",
              "lines": 321
            },
            {
              "file": "src/views/dashboard/JSGL.vue",
              "lines": 245
            },
            {
              "file": "src/views/dashboard/admin/components/PanelGroup.vue",
              "lines": 182
            },
            {
              "file": "src/views/dashboard/admin/components/LineChart.vue",
              "lines": 136
            },
            {
              "file": "src/views/dashboard/admin/components/TodoList/index.vue",
              "lines": 128
            },
            {
              "file": "src/views/dashboard/admin/index.vue",
              "lines": 125
            },
            {
              "file": "src/views/dashboard/admin/components/BoxCard.vue",
              "lines": 119
            },
            {
              "file": "src/views/dashboard/admin/components/RaddarChart.vue",
              "lines": 117
            },
            {
              "file": "src/views/dashboard/admin/components/BarChart.vue",
              "lines": 103
            },
            {
              "file": "src/views/dashboard/admin/components/TodoList/Todo.vue",
              "lines": 82
            },
            {
              "file": "src/views/dashboard/admin/components/PieChart.vue",
              "lines": 80
            },
            {
              "file": "src/views/dashboard/editor/index.vue",
              "lines": 75
            },
            {
              "file": "src/views/dashboard/admin/components/TransactionTable.vue",
              "lines": 56
            },
            {
              "file": "src/views/dashboard/admin/components/mixins/resize.js",
              "lines": 56
            },
            {
              "file": "src/views/dashboard/index.vue",
              "lines": 31
            },
            {
              "file": "src/views/dashboard/index2.vue",
              "lines": 31
            },
            {
              "file": "src/views/dashboard/router.js",
              "lines": 30
            }
          ]
        }
      },
      {
        "name": "BarChart",
        "label": "可视化看板",
        "dir": "src/views/dashboard/admin/components/BarChart.vue",
        "type": "自研组件",
        "file": "src/views/dashboard/admin/components/BarChart.vue",
        "lines": 103,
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
          "state": [
            "chart"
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
        "name": "BoxCard",
        "label": "BoxCard",
        "dir": "src/views/dashboard/admin/components/BoxCard.vue",
        "type": "自研组件",
        "file": "src/views/dashboard/admin/components/BoxCard.vue",
        "lines": 119,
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
            "vuex"
          ],
          "elements": [
            "el-card",
            "pan-thumb",
            "el-progress"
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
        "name": "LineChart",
        "label": "可视化看板",
        "dir": "src/views/dashboard/admin/components/LineChart.vue",
        "type": "自研组件",
        "file": "src/views/dashboard/admin/components/LineChart.vue",
        "lines": 136,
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
          "state": [
            "chart"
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
        "name": "PieChart",
        "label": "可视化看板",
        "dir": "src/views/dashboard/admin/components/PieChart.vue",
        "type": "自研组件",
        "file": "src/views/dashboard/admin/components/PieChart.vue",
        "lines": 80,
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
          "state": [
            "chart"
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
        "name": "RaddarChart",
        "label": "可视化看板",
        "dir": "src/views/dashboard/admin/components/RaddarChart.vue",
        "type": "自研组件",
        "file": "src/views/dashboard/admin/components/RaddarChart.vue",
        "lines": 117,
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
          "state": [
            "chart"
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
        "name": "Todo",
        "label": "Todo",
        "dir": "src/views/dashboard/admin/components/TodoList/Todo.vue",
        "type": "自研组件",
        "file": "src/views/dashboard/admin/components/TodoList/Todo.vue",
        "lines": 82,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Todo"
          ],
          "imports": [],
          "elements": [],
          "props": [],
          "state": [
            "editing"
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
        "name": "TransactionTable",
        "label": "TransactionTable",
        "dir": "src/views/dashboard/admin/components/TransactionTable.vue",
        "type": "自研组件",
        "file": "src/views/dashboard/admin/components/TransactionTable.vue",
        "lines": 56,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 3,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [],
          "elements": [
            "el-table",
            "el-table-column",
            "el-tag"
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
          "dirFiles": []
        }
      }
    ],
    "pattern": "chart",
    "patternLabel": "图表看板",
    "columns": [
      {
        "key": "Order_No",
        "label": "Order_No"
      },
      {
        "key": "Price",
        "label": "Price"
      },
      {
        "key": "Status",
        "label": "Status"
      },
      {
        "key": "display_name",
        "label": "用户名"
      },
      {
        "key": "all_path_name",
        "label": "部门路径"
      },
      {
        "key": "person_id",
        "label": "员工号"
      },
      {
        "key": "e_mail",
        "label": "邮箱"
      },
      {
        "key": "caozuo",
        "label": "操作"
      }
    ],
    "fields": [
      {
        "key": "person_id",
        "label": "员工号",
        "type": "input"
      },
      {
        "key": "e_mail",
        "label": "邮箱",
        "type": "input"
      },
      {
        "key": "原密码",
        "label": "原密码",
        "type": "input"
      },
      {
        "key": "新密码",
        "label": "新密码",
        "type": "input"
      },
      {
        "key": "识别码",
        "label": "识别码",
        "type": "input"
      },
      {
        "key": "描述",
        "label": "描述",
        "type": "textarea"
      }
    ],
    "filters": [
      {
        "key": "person_id",
        "label": "员工号",
        "type": "input"
      },
      {
        "key": "e_mail",
        "label": "邮箱",
        "type": "input"
      },
      {
        "key": "原密码",
        "label": "原密码",
        "type": "input"
      },
      {
        "key": "新密码",
        "label": "新密码",
        "type": "input"
      }
    ],
    "actions": [
      {
        "label": "同步人员"
      },
      {
        "label": "查询"
      },
      {
        "label": "修改密码"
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
        "__id": "erp-supervise::src/views/dashboard#0",
        "Order_No": "Order_No-49",
        "Price": "175",
        "Status": "异常",
        "display_name": "示例用户 A",
        "all_path_name": "示例用户 B",
        "person_id": "员工号-58",
        "e_mail": "邮箱-30",
        "caozuo": "操作-78",
        "__index": "#-61",
        "序号": "序号-93",
        "name": "示例用户 A",
        "code": "识别-9273",
        "desc_text": "描述-12",
        "typeName": "示例用户 C",
        "操作": "操作-86"
      },
      {
        "__id": "erp-supervise::src/views/dashboard#1",
        "Order_No": "Order_No-24",
        "Price": "470",
        "Status": "已离线",
        "display_name": "示例用户 B",
        "all_path_name": "示例用户 B",
        "person_id": "员工号-35",
        "e_mail": "邮箱-75",
        "caozuo": "操作-99",
        "__index": "#-30",
        "序号": "序号-54",
        "name": "示例用户 A",
        "code": "识别-6976",
        "desc_text": "描述-55",
        "typeName": "示例用户 A",
        "操作": "操作-21"
      },
      {
        "__id": "erp-supervise::src/views/dashboard#2",
        "Order_No": "Order_No-49",
        "Price": "461",
        "Status": "待处理",
        "display_name": "示例用户 B",
        "all_path_name": "示例用户 C",
        "person_id": "员工号-28",
        "e_mail": "邮箱-74",
        "caozuo": "操作-62",
        "__index": "#-79",
        "序号": "序号-81",
        "name": "示例用户 C",
        "code": "识别-6129",
        "desc_text": "描述-54",
        "typeName": "示例用户 A",
        "操作": "操作-44"
      },
      {
        "__id": "erp-supervise::src/views/dashboard#3",
        "Order_No": "Order_No-62",
        "Price": "868",
        "Status": "正常",
        "display_name": "示例用户 A",
        "all_path_name": "示例用户 B",
        "person_id": "员工号-21",
        "e_mail": "邮箱-25",
        "caozuo": "操作-77",
        "__index": "#-72",
        "序号": "序号-92",
        "name": "示例用户 A",
        "code": "识别-5676",
        "desc_text": "描述-71",
        "typeName": "示例用户 B",
        "操作": "操作-95"
      },
      {
        "__id": "erp-supervise::src/views/dashboard#4",
        "Order_No": "Order_No-71",
        "Price": "303",
        "Status": "异常",
        "display_name": "示例用户 C",
        "all_path_name": "示例用户 C",
        "person_id": "员工号-88",
        "e_mail": "邮箱-10",
        "caozuo": "操作-88",
        "__index": "#-63",
        "序号": "序号-85",
        "name": "示例用户 B",
        "code": "识别-7548",
        "desc_text": "描述-34",
        "typeName": "示例用户 C",
        "操作": "操作-42"
      },
      {
        "__id": "erp-supervise::src/views/dashboard#5",
        "Order_No": "Order_No-10",
        "Price": "810",
        "Status": "已离线",
        "display_name": "示例用户 C",
        "all_path_name": "示例用户 B",
        "person_id": "员工号-15",
        "e_mail": "邮箱-77",
        "caozuo": "操作-97",
        "__index": "#-96",
        "序号": "序号-58",
        "name": "示例用户 A",
        "code": "识别-7819",
        "desc_text": "描述-79",
        "typeName": "示例用户 B",
        "操作": "操作-73"
      },
      {
        "__id": "erp-supervise::src/views/dashboard#6",
        "Order_No": "Order_No-91",
        "Price": "809",
        "Status": "待处理",
        "display_name": "示例用户 B",
        "all_path_name": "示例用户 C",
        "person_id": "员工号-20",
        "e_mail": "邮箱-38",
        "caozuo": "操作-34",
        "__index": "#-29",
        "序号": "序号-53",
        "name": "示例用户 B",
        "code": "识别-2361",
        "desc_text": "描述-54",
        "typeName": "示例用户 B",
        "操作": "操作-30"
      },
      {
        "__id": "erp-supervise::src/views/dashboard#7",
        "Order_No": "Order_No-28",
        "Price": "476",
        "Status": "正常",
        "display_name": "示例用户 C",
        "all_path_name": "示例用户 C",
        "person_id": "员工号-97",
        "e_mail": "邮箱-91",
        "caozuo": "操作-17",
        "__index": "#-82",
        "序号": "序号-22",
        "name": "示例用户 C",
        "code": "识别-9248",
        "desc_text": "描述-19",
        "typeName": "示例用户 C",
        "操作": "操作-71"
      }
    ],
    "profile": {
      "exports": [
        "DashboardAdmin",
        "Todo"
      ],
      "imports": [
        "vuex",
        "echarts"
      ],
      "elements": [
        "github-corner",
        "panel-group",
        "el-row",
        "line-chart",
        "el-col",
        "raddar-chart",
        "pie-chart",
        "bar-chart",
        "transaction-table",
        "todo-list",
        "box-card",
        "pan-thumb",
        "router-view",
        "el-table",
        "el-table-column",
        "el-tag",
        "cm-crumb",
        "cm-panel",
        "el-form",
        "el-form-item",
        "el-button",
        "el-input",
        "el-pagination",
        "el-dialog",
        "el-card",
        "el-progress"
      ],
      "props": [],
      "state": [
        "lineChartData",
        "emptyGif",
        "list",
        "chart",
        "editing"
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
        "file": "src/views/dashboard/YHGL.vue",
        "lines": 564
      },
      {
        "file": "src/views/dashboard/GNGL.vue",
        "lines": 472
      },
      {
        "file": "src/views/dashboard/admin/components/TodoList/index.scss",
        "lines": 321
      },
      {
        "file": "src/views/dashboard/JSGL.vue",
        "lines": 245
      },
      {
        "file": "src/views/dashboard/admin/components/PanelGroup.vue",
        "lines": 182
      },
      {
        "file": "src/views/dashboard/admin/components/LineChart.vue",
        "lines": 136
      },
      {
        "file": "src/views/dashboard/admin/components/TodoList/index.vue",
        "lines": 128
      },
      {
        "file": "src/views/dashboard/admin/index.vue",
        "lines": 125
      },
      {
        "file": "src/views/dashboard/admin/components/BoxCard.vue",
        "lines": 119
      },
      {
        "file": "src/views/dashboard/admin/components/RaddarChart.vue",
        "lines": 117
      },
      {
        "file": "src/views/dashboard/admin/components/BarChart.vue",
        "lines": 103
      },
      {
        "file": "src/views/dashboard/admin/components/TodoList/Todo.vue",
        "lines": 82
      },
      {
        "file": "src/views/dashboard/admin/components/PieChart.vue",
        "lines": 80
      },
      {
        "file": "src/views/dashboard/editor/index.vue",
        "lines": 75
      },
      {
        "file": "src/views/dashboard/admin/components/TransactionTable.vue",
        "lines": 56
      },
      {
        "file": "src/views/dashboard/admin/components/mixins/resize.js",
        "lines": 56
      },
      {
        "file": "src/views/dashboard/index.vue",
        "lines": 31
      },
      {
        "file": "src/views/dashboard/index2.vue",
        "lines": 31
      },
      {
        "file": "src/views/dashboard/router.js",
        "lines": 30
      }
    ],
    "confidence": 0.15
  },
  {
    "key": "erp-supervise::src/views/MsgModules",
    "label": "MsgModules",
    "name": "src/views/MsgModules",
    "page": {
      "path": "/msgmodules",
      "rawPath": "/msgmodules",
      "name": "MsgModules",
      "kind": "other",
      "dir": "src/views/MsgModules",
      "from": "dir",
      "content": {
        "labels": [],
        "stateKeys": [],
        "actions": [],
        "enums": [],
        "actionFns": [
          "beforeCreate",
          "beforeMount",
          "beforeUpdate",
          "updated",
          "beforeDestroy",
          "destroyed"
        ],
        "components": []
      }
    },
    "modules": [
      {
        "name": "MsgModules",
        "label": "MsgModules",
        "dir": "src/views/MsgModules",
        "type": "功能目录",
        "file": "src/views/MsgModules/msgVerb/index.vue",
        "lines": 261,
        "fileCount": 7,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.55,
        "columnCount": 3,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "index"
          ],
          "imports": [],
          "elements": [
            "cm-crumb",
            "cm-collapse",
            "el-form",
            "el-form-item",
            "el-input",
            "el-button",
            "cm-panel",
            "el-table",
            "el-table-column",
            "el-table-column--",
            "router-view",
            "el-select",
            "el-option",
            "el-date-picker",
            "el-switch--"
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
              "file": "src/views/MsgModules/editManager/msg/xxcx.vue",
              "lines": 1322
            },
            {
              "file": "src/views/MsgModules/editManager/msg/zhyy.vue",
              "lines": 942
            },
            {
              "file": "src/views/MsgModules/editManager/msg/ng.vue",
              "lines": 730
            },
            {
              "file": "src/views/MsgModules/editManager/msg/xxsh.vue",
              "lines": 624
            },
            {
              "file": "src/views/MsgModules/editManager/msg/xxtj.vue",
              "lines": 264
            },
            {
              "file": "src/views/MsgModules/msgVerb/index.vue",
              "lines": 261
            },
            {
              "file": "src/views/MsgModules/router.js",
              "lines": 50
            },
            {
              "file": "src/views/MsgModules/editManager/index.vue",
              "lines": 38
            },
            {
              "file": "src/views/MsgModules/index.vue",
              "lines": 38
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
        "key": "title",
        "label": "标题"
      },
      {
        "key": "approve_time",
        "label": "approve_time"
      }
    ],
    "fields": [
      {
        "key": "__index",
        "label": "#",
        "type": "input"
      },
      {
        "key": "title",
        "label": "标题",
        "type": "input"
      },
      {
        "key": "approve_time",
        "label": "approve_time",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "__index",
        "label": "#",
        "type": "input"
      },
      {
        "key": "title",
        "label": "标题",
        "type": "input"
      },
      {
        "key": "approve_time",
        "label": "approve_time",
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
        "label": "-->\n            \n            <!--"
      },
      {
        "label": "{{scope.row.title}}"
      },
      {
        "label": "我的拟稿"
      }
    ],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "erp-supervise::src/views/MsgModules#0",
        "__index": "#-69",
        "title": "标题-65",
        "approve_time": "2月15日"
      },
      {
        "__id": "erp-supervise::src/views/MsgModules#1",
        "__index": "#-44",
        "title": "标题-92",
        "approve_time": "3月18日"
      },
      {
        "__id": "erp-supervise::src/views/MsgModules#2",
        "__index": "#-47",
        "title": "标题-13",
        "approve_time": "12月25日"
      },
      {
        "__id": "erp-supervise::src/views/MsgModules#3",
        "__index": "#-50",
        "title": "标题-86",
        "approve_time": "5月12日"
      },
      {
        "__id": "erp-supervise::src/views/MsgModules#4",
        "__index": "#-75",
        "title": "标题-59",
        "approve_time": "10月19日"
      },
      {
        "__id": "erp-supervise::src/views/MsgModules#5",
        "__index": "#-98",
        "title": "标题-52",
        "approve_time": "11月18日"
      },
      {
        "__id": "erp-supervise::src/views/MsgModules#6",
        "__index": "#-37",
        "title": "标题-53",
        "approve_time": "4月17日"
      },
      {
        "__id": "erp-supervise::src/views/MsgModules#7",
        "__index": "#-84",
        "title": "标题-30",
        "approve_time": "5月12日"
      }
    ],
    "profile": {
      "exports": [
        "index"
      ],
      "imports": [],
      "elements": [
        "cm-crumb",
        "cm-collapse",
        "el-form",
        "el-form-item",
        "el-input",
        "el-button",
        "cm-panel",
        "el-table",
        "el-table-column",
        "el-table-column--",
        "router-view",
        "el-select",
        "el-option",
        "el-date-picker",
        "el-switch--"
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
        "file": "src/views/MsgModules/editManager/msg/xxcx.vue",
        "lines": 1322
      },
      {
        "file": "src/views/MsgModules/editManager/msg/zhyy.vue",
        "lines": 942
      },
      {
        "file": "src/views/MsgModules/editManager/msg/ng.vue",
        "lines": 730
      },
      {
        "file": "src/views/MsgModules/editManager/msg/xxsh.vue",
        "lines": 624
      },
      {
        "file": "src/views/MsgModules/editManager/msg/xxtj.vue",
        "lines": 264
      },
      {
        "file": "src/views/MsgModules/msgVerb/index.vue",
        "lines": 261
      },
      {
        "file": "src/views/MsgModules/router.js",
        "lines": 50
      },
      {
        "file": "src/views/MsgModules/editManager/index.vue",
        "lines": 38
      },
      {
        "file": "src/views/MsgModules/index.vue",
        "lines": 38
      }
    ],
    "confidence": 0.55
  },
  {
    "key": "erp-supervise::src/views/Examine",
    "label": "index.vue",
    "name": "src/views/Examine",
    "page": {
      "path": "/Examine",
      "rawPath": "/Examine",
      "name": "index.vue",
      "kind": "home",
      "dir": "src/views/Examine",
      "from": "route",
      "content": {
        "labels": [
          "核查工作绩效",
          "综合展示模块",
          "组合查询模块"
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
        "name": "Examine",
        "label": "Examine",
        "dir": "src/views/Examine",
        "type": "功能目录",
        "file": "src/views/Examine/index.vue",
        "lines": 41,
        "fileCount": 5,
        "empty": "",
        "pattern": "dashboard",
        "patternLabel": "仪表盘",
        "confidence": 0.55,
        "columnCount": 1,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "index"
          ],
          "imports": [
            "echarts"
          ],
          "elements": [
            "router-view",
            "cm-crumb",
            "cm-collapse",
            "el-form",
            "el-form-item",
            "el-date-picker",
            "el-button",
            "el-select",
            "el-option",
            "el-cascader",
            "el-option-group",
            "el-input",
            "el-date-picker--",
            "el-popover",
            "cm-panel",
            "cm-title",
            "el-divider",
            "el-table",
            "el-table-column",
            "el-row",
            "el-col"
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
              "file": "src/views/Examine/zuhe.vue",
              "lines": 987
            },
            {
              "file": "src/views/Examine/zonghe.vue",
              "lines": 961
            },
            {
              "file": "src/views/Examine/hecha.vue",
              "lines": 722
            },
            {
              "file": "src/views/Examine/index.vue",
              "lines": 41
            },
            {
              "file": "src/views/Examine/router.js",
              "lines": 26
            }
          ]
        }
      }
    ],
    "pattern": "dashboard",
    "patternLabel": "仪表盘",
    "columns": [
      {
        "key": "__index",
        "label": "#"
      }
    ],
    "fields": [
      {
        "key": "__index",
        "label": "#",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "__index",
        "label": "#",
        "type": "input"
      }
    ],
    "actions": [
      {
        "label": "{{item}}"
      },
      {
        "label": "{{item}}-->\n            <!--"
      },
      {
        "label": "查询"
      },
      {
        "label": "重置"
      },
      {
        "label": "导出EXCEL"
      }
    ],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "erp-supervise::src/views/Examine#0",
        "__index": "#-82"
      },
      {
        "__id": "erp-supervise::src/views/Examine#1",
        "__index": "#-49"
      },
      {
        "__id": "erp-supervise::src/views/Examine#2",
        "__index": "#-54"
      },
      {
        "__id": "erp-supervise::src/views/Examine#3",
        "__index": "#-91"
      },
      {
        "__id": "erp-supervise::src/views/Examine#4",
        "__index": "#-16"
      },
      {
        "__id": "erp-supervise::src/views/Examine#5",
        "__index": "#-47"
      },
      {
        "__id": "erp-supervise::src/views/Examine#6",
        "__index": "#-44"
      },
      {
        "__id": "erp-supervise::src/views/Examine#7",
        "__index": "#-51"
      }
    ],
    "profile": {
      "exports": [
        "index"
      ],
      "imports": [
        "echarts"
      ],
      "elements": [
        "router-view",
        "cm-crumb",
        "cm-collapse",
        "el-form",
        "el-form-item",
        "el-date-picker",
        "el-button",
        "el-select",
        "el-option",
        "el-cascader",
        "el-option-group",
        "el-input",
        "el-date-picker--",
        "el-popover",
        "cm-panel",
        "cm-title",
        "el-divider",
        "el-table",
        "el-table-column",
        "el-row",
        "el-col"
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
        "file": "src/views/Examine/zuhe.vue",
        "lines": 987
      },
      {
        "file": "src/views/Examine/zonghe.vue",
        "lines": 961
      },
      {
        "file": "src/views/Examine/hecha.vue",
        "lines": 722
      },
      {
        "file": "src/views/Examine/index.vue",
        "lines": 41
      },
      {
        "file": "src/views/Examine/router.js",
        "lines": 26
      }
    ],
    "confidence": 0.55
  },
  {
    "key": "erp-supervise::src/views/HomePage",
    "label": "index.vue",
    "name": "src/views/HomePage",
    "page": {
      "path": "/homepage",
      "rawPath": "/homepage",
      "name": "index.vue",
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
        "lines": 566,
        "fileCount": 7,
        "empty": "",
        "pattern": "chart",
        "patternLabel": "图表看板",
        "confidence": 0.2,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "homePage"
          ],
          "imports": [
            "vuex",
            "echarts",
            "axios",
            "vuedraggable",
            "vue",
            "vue-fullpage.js",
            "echarts-gl"
          ],
          "elements": [
            "el-row",
            "el-col",
            "panel-group",
            "cm-title",
            "el-header",
            "app-header",
            "full-page",
            "count-to",
            "vue-seamless-scroll",
            "el-button",
            "el-carousel",
            "el-carousel-item",
            "el-card",
            "el-badge"
          ],
          "props": [],
          "state": [
            "dateTime",
            "screenWidth",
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
              "file": "src/views/HomePage/nav.vue",
              "lines": 1766
            },
            {
              "file": "src/views/HomePage/home2.vue",
              "lines": 1402
            },
            {
              "file": "src/views/HomePage/components/image/new-logo.jpeg",
              "lines": 759
            },
            {
              "file": "src/views/HomePage/new.vue",
              "lines": 586
            },
            {
              "file": "src/views/HomePage/index.vue",
              "lines": 566
            },
            {
              "file": "src/views/HomePage/components/image/logo.png",
              "lines": 544
            },
            {
              "file": "src/views/HomePage/old.vue",
              "lines": 464
            },
            {
              "file": "src/views/HomePage/new-demo.vue",
              "lines": 358
            },
            {
              "file": "src/views/HomePage/echarts2.vue",
              "lines": 304
            },
            {
              "file": "src/views/HomePage/Tree.vue",
              "lines": 197
            },
            {
              "file": "src/views/HomePage/components/image/earth.png",
              "lines": 156
            },
            {
              "file": "src/views/HomePage/components/PanelGroup.vue",
              "lines": 150
            },
            {
              "file": "src/views/HomePage/logo.vue",
              "lines": 125
            },
            {
              "file": "src/views/HomePage/components/image/caogao.png",
              "lines": 72
            },
            {
              "file": "src/views/HomePage/router.js",
              "lines": 62
            },
            {
              "file": "src/views/HomePage/components/image/logo2.jpeg",
              "lines": 47
            },
            {
              "file": "src/views/HomePage/components/image/zghg.png",
              "lines": 44
            },
            {
              "file": "src/views/HomePage/components/image/zong.png",
              "lines": 32
            },
            {
              "file": "src/views/HomePage/components/image/fabu.png",
              "lines": 23
            },
            {
              "file": "src/views/HomePage/components/image/fushen.png",
              "lines": 23
            },
            {
              "file": "src/views/HomePage/components/image/controll.png",
              "lines": 20
            },
            {
              "file": "src/views/HomePage/components/image/logo.jpg",
              "lines": 19
            },
            {
              "file": "src/views/HomePage/components/image/dengpao.png",
              "lines": 18
            },
            {
              "file": "src/views/HomePage/components/image/down.gif",
              "lines": 18
            },
            {
              "file": "src/views/HomePage/components/image/chushen.png",
              "lines": 16
            },
            {
              "file": "src/views/HomePage/components/image/work.png",
              "lines": 16
            },
            {
              "file": "src/views/HomePage/components/image/down.png",
              "lines": 13
            },
            {
              "file": "src/views/HomePage/components/image/guan.png",
              "lines": 13
            },
            {
              "file": "src/views/HomePage/components/image/wo.png",
              "lines": 13
            },
            {
              "file": "src/views/HomePage/components/image/man.png",
              "lines": 11
            },
            {
              "file": "src/views/HomePage/components/image/china.png",
              "lines": 10
            },
            {
              "file": "src/views/HomePage/components/image/zonghe.png",
              "lines": 9
            },
            {
              "file": "src/views/HomePage/components/image/up.png",
              "lines": 6
            },
            {
              "file": "src/views/HomePage/json/dataJSON.json",
              "lines": 2
            }
          ]
        }
      },
      {
        "name": "PanelGroup",
        "label": "PanelGroup",
        "dir": "src/views/HomePage/components/PanelGroup.vue",
        "type": "自研组件",
        "file": "src/views/HomePage/components/PanelGroup.vue",
        "lines": 150,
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
            "vue-count-to"
          ],
          "elements": [
            "el-row",
            "el-col",
            "count-to"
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
    "pattern": "chart",
    "patternLabel": "图表看板",
    "columns": [],
    "fields": [],
    "filters": [],
    "actions": [
      {
        "label": "更多"
      }
    ],
    "options": [],
    "metrics": [],
    "rows": [],
    "profile": {
      "exports": [
        "homePage"
      ],
      "imports": [
        "vuex",
        "echarts",
        "axios",
        "vuedraggable",
        "vue",
        "vue-fullpage.js",
        "echarts-gl",
        "vue-count-to"
      ],
      "elements": [
        "el-row",
        "el-col",
        "panel-group",
        "cm-title",
        "el-header",
        "app-header",
        "full-page",
        "count-to",
        "vue-seamless-scroll",
        "el-button",
        "el-carousel",
        "el-carousel-item",
        "el-card",
        "el-badge"
      ],
      "props": [],
      "state": [
        "dateTime",
        "screenWidth",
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
        "file": "src/views/HomePage/nav.vue",
        "lines": 1766
      },
      {
        "file": "src/views/HomePage/home2.vue",
        "lines": 1402
      },
      {
        "file": "src/views/HomePage/components/image/new-logo.jpeg",
        "lines": 759
      },
      {
        "file": "src/views/HomePage/new.vue",
        "lines": 586
      },
      {
        "file": "src/views/HomePage/index.vue",
        "lines": 566
      },
      {
        "file": "src/views/HomePage/components/image/logo.png",
        "lines": 544
      },
      {
        "file": "src/views/HomePage/old.vue",
        "lines": 464
      },
      {
        "file": "src/views/HomePage/new-demo.vue",
        "lines": 358
      },
      {
        "file": "src/views/HomePage/echarts2.vue",
        "lines": 304
      },
      {
        "file": "src/views/HomePage/Tree.vue",
        "lines": 197
      },
      {
        "file": "src/views/HomePage/components/image/earth.png",
        "lines": 156
      },
      {
        "file": "src/views/HomePage/components/PanelGroup.vue",
        "lines": 150
      },
      {
        "file": "src/views/HomePage/logo.vue",
        "lines": 125
      },
      {
        "file": "src/views/HomePage/components/image/caogao.png",
        "lines": 72
      },
      {
        "file": "src/views/HomePage/router.js",
        "lines": 62
      },
      {
        "file": "src/views/HomePage/components/image/logo2.jpeg",
        "lines": 47
      },
      {
        "file": "src/views/HomePage/components/image/zghg.png",
        "lines": 44
      },
      {
        "file": "src/views/HomePage/components/image/zong.png",
        "lines": 32
      },
      {
        "file": "src/views/HomePage/components/image/fabu.png",
        "lines": 23
      },
      {
        "file": "src/views/HomePage/components/image/fushen.png",
        "lines": 23
      },
      {
        "file": "src/views/HomePage/components/image/controll.png",
        "lines": 20
      },
      {
        "file": "src/views/HomePage/components/image/logo.jpg",
        "lines": 19
      },
      {
        "file": "src/views/HomePage/components/image/dengpao.png",
        "lines": 18
      },
      {
        "file": "src/views/HomePage/components/image/down.gif",
        "lines": 18
      },
      {
        "file": "src/views/HomePage/components/image/chushen.png",
        "lines": 16
      },
      {
        "file": "src/views/HomePage/components/image/work.png",
        "lines": 16
      },
      {
        "file": "src/views/HomePage/components/image/down.png",
        "lines": 13
      },
      {
        "file": "src/views/HomePage/components/image/guan.png",
        "lines": 13
      },
      {
        "file": "src/views/HomePage/components/image/wo.png",
        "lines": 13
      },
      {
        "file": "src/views/HomePage/components/image/man.png",
        "lines": 11
      },
      {
        "file": "src/views/HomePage/components/image/china.png",
        "lines": 10
      },
      {
        "file": "src/views/HomePage/components/image/zonghe.png",
        "lines": 9
      },
      {
        "file": "src/views/HomePage/components/image/up.png",
        "lines": 6
      },
      {
        "file": "src/views/HomePage/json/dataJSON.json",
        "lines": 2
      }
    ],
    "confidence": 0.1
  },
  {
    "key": "erp-supervise::src/views/Reformation",
    "label": "Reformation",
    "name": "src/views/Reformation",
    "page": {
      "path": "/reformation",
      "rawPath": "/reformation",
      "name": "Reformation",
      "kind": "form",
      "dir": "src/views/Reformation",
      "from": "dir",
      "content": null
    },
    "modules": [
      {
        "name": "Reformation",
        "label": "表单",
        "dir": "src/views/Reformation",
        "type": "功能目录",
        "file": "src/views/Reformation/Blank/index.vue",
        "lines": 14,
        "fileCount": 7,
        "empty": "",
        "pattern": "form-editor",
        "patternLabel": "表单编辑",
        "confidence": 0.2,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "index"
          ],
          "imports": [],
          "elements": [
            "router-view",
            "cm-crumb",
            "el-popover",
            "el-button",
            "cm-collapse",
            "el-form",
            "el-form-item",
            "el-input",
            "el-select",
            "el-option",
            "el-date-picker",
            "el-cascader",
            "cm-panel",
            "cm-title",
            "el-upload",
            "el-alert"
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
              "file": "src/views/Reformation/integratedQuery.vue",
              "lines": 2442
            },
            {
              "file": "src/views/Reformation/node/controlNode.vue",
              "lines": 989
            },
            {
              "file": "src/views/Reformation/node/controlNode-old.vue",
              "lines": 502
            },
            {
              "file": "src/views/Reformation/node/searchNode.vue",
              "lines": 435
            },
            {
              "file": "src/views/Reformation/professional.vue",
              "lines": 312
            },
            {
              "file": "src/views/Reformation/router.js",
              "lines": 136
            },
            {
              "file": "src/views/Reformation/Blank/firstTrial.vue",
              "lines": 18
            },
            {
              "file": "src/views/Reformation/Flow/firstTrial.vue",
              "lines": 18
            },
            {
              "file": "src/views/Reformation/Gist/firstTrial.vue",
              "lines": 18
            },
            {
              "file": "src/views/Reformation/Blank/add.vue",
              "lines": 17
            },
            {
              "file": "src/views/Reformation/Blank/check.vue",
              "lines": 17
            },
            {
              "file": "src/views/Reformation/Blank/recheck.vue",
              "lines": 17
            },
            {
              "file": "src/views/Reformation/Blank/retrievingQuery.vue",
              "lines": 17
            },
            {
              "file": "src/views/Reformation/Flow/add.vue",
              "lines": 17
            },
            {
              "file": "src/views/Reformation/Flow/check.vue",
              "lines": 17
            },
            {
              "file": "src/views/Reformation/Flow/recheck.vue",
              "lines": 17
            },
            {
              "file": "src/views/Reformation/Flow/retrievingQuery.vue",
              "lines": 17
            },
            {
              "file": "src/views/Reformation/Gist/add.vue",
              "lines": 17
            },
            {
              "file": "src/views/Reformation/Gist/check.vue",
              "lines": 17
            },
            {
              "file": "src/views/Reformation/Gist/recheck.vue",
              "lines": 17
            },
            {
              "file": "src/views/Reformation/Gist/retrievingQuery.vue",
              "lines": 17
            },
            {
              "file": "src/views/Reformation/Blank/abolish.vue",
              "lines": 16
            },
            {
              "file": "src/views/Reformation/Flow/abolish.vue",
              "lines": 16
            },
            {
              "file": "src/views/Reformation/Gist/abolish.vue",
              "lines": 16
            },
            {
              "file": "src/views/Reformation/Blank/index.vue",
              "lines": 14
            },
            {
              "file": "src/views/Reformation/Flow/index.vue",
              "lines": 14
            },
            {
              "file": "src/views/Reformation/Gist/index.vue",
              "lines": 14
            },
            {
              "file": "src/views/Reformation/index.vue",
              "lines": 14
            },
            {
              "file": "src/views/Reformation/node/index.vue",
              "lines": 14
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
    "actions": [
      {
        "label": "我的关注"
      },
      {
        "label": "开始智能匹配"
      },
      {
        "label": "查询"
      },
      {
        "label": "重置"
      }
    ],
    "options": [],
    "metrics": [],
    "rows": [],
    "profile": {
      "exports": [
        "index"
      ],
      "imports": [],
      "elements": [
        "router-view",
        "cm-crumb",
        "el-popover",
        "el-button",
        "cm-collapse",
        "el-form",
        "el-form-item",
        "el-input",
        "el-select",
        "el-option",
        "el-date-picker",
        "el-cascader",
        "cm-panel",
        "cm-title",
        "el-upload",
        "el-alert"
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
        "file": "src/views/Reformation/integratedQuery.vue",
        "lines": 2442
      },
      {
        "file": "src/views/Reformation/node/controlNode.vue",
        "lines": 989
      },
      {
        "file": "src/views/Reformation/node/controlNode-old.vue",
        "lines": 502
      },
      {
        "file": "src/views/Reformation/node/searchNode.vue",
        "lines": 435
      },
      {
        "file": "src/views/Reformation/professional.vue",
        "lines": 312
      },
      {
        "file": "src/views/Reformation/router.js",
        "lines": 136
      },
      {
        "file": "src/views/Reformation/Blank/firstTrial.vue",
        "lines": 18
      },
      {
        "file": "src/views/Reformation/Flow/firstTrial.vue",
        "lines": 18
      },
      {
        "file": "src/views/Reformation/Gist/firstTrial.vue",
        "lines": 18
      },
      {
        "file": "src/views/Reformation/Blank/add.vue",
        "lines": 17
      },
      {
        "file": "src/views/Reformation/Blank/check.vue",
        "lines": 17
      },
      {
        "file": "src/views/Reformation/Blank/recheck.vue",
        "lines": 17
      },
      {
        "file": "src/views/Reformation/Blank/retrievingQuery.vue",
        "lines": 17
      },
      {
        "file": "src/views/Reformation/Flow/add.vue",
        "lines": 17
      },
      {
        "file": "src/views/Reformation/Flow/check.vue",
        "lines": 17
      },
      {
        "file": "src/views/Reformation/Flow/recheck.vue",
        "lines": 17
      },
      {
        "file": "src/views/Reformation/Flow/retrievingQuery.vue",
        "lines": 17
      },
      {
        "file": "src/views/Reformation/Gist/add.vue",
        "lines": 17
      },
      {
        "file": "src/views/Reformation/Gist/check.vue",
        "lines": 17
      },
      {
        "file": "src/views/Reformation/Gist/recheck.vue",
        "lines": 17
      },
      {
        "file": "src/views/Reformation/Gist/retrievingQuery.vue",
        "lines": 17
      },
      {
        "file": "src/views/Reformation/Blank/abolish.vue",
        "lines": 16
      },
      {
        "file": "src/views/Reformation/Flow/abolish.vue",
        "lines": 16
      },
      {
        "file": "src/views/Reformation/Gist/abolish.vue",
        "lines": 16
      },
      {
        "file": "src/views/Reformation/Blank/index.vue",
        "lines": 14
      },
      {
        "file": "src/views/Reformation/Flow/index.vue",
        "lines": 14
      },
      {
        "file": "src/views/Reformation/Gist/index.vue",
        "lines": 14
      },
      {
        "file": "src/views/Reformation/index.vue",
        "lines": 14
      },
      {
        "file": "src/views/Reformation/node/index.vue",
        "lines": 14
      }
    ],
    "confidence": 0.2
  },
  {
    "key": "erp-supervise::src/views/User",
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
        "lines": 211,
        "fileCount": 2,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0.5,
        "columnCount": 0,
        "fieldCount": 1,
        "profile": {
          "exports": [
            "Login"
          ],
          "imports": [
            "vuex",
            "vuedraggable"
          ],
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
              "lines": 211
            },
            {
              "file": "src/views/User/router.js",
              "lines": 9
            },
            {
              "file": "src/views/User/images/login.jpeg",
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
      }
    ],
    "filters": [
      {
        "key": "password",
        "label": "密码",
        "type": "password"
      }
    ],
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
      "imports": [
        "vuex",
        "vuedraggable"
      ],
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
        "lines": 211
      },
      {
        "file": "src/views/User/router.js",
        "lines": 9
      },
      {
        "file": "src/views/User/images/login.jpeg",
        "lines": 0
      }
    ],
    "confidence": 0.5
  },
  {
    "key": "erp-supervise::src/views/AddressBook",
    "label": "源码档案",
    "name": "源码档案",
    "page": null,
    "modules": [
      {
        "name": "AddressBook",
        "label": "AddressBook",
        "dir": "src/views/AddressBook",
        "type": "功能目录",
        "file": "src/views/AddressBook/index.vue",
        "lines": 38,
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
              "file": "src/views/AddressBook/index.vue",
              "lines": 38
            },
            {
              "file": "src/views/AddressBook/router.js",
              "lines": 6
            }
          ]
        }
      },
      {
        "name": "Assess",
        "label": "Assess",
        "dir": "src/views/Assess",
        "type": "功能目录",
        "file": "src/views/Assess/TargetQuery/index.vue",
        "lines": 38,
        "fileCount": 7,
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
          "imports": [],
          "elements": [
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
              "file": "src/views/Assess/router.js",
              "lines": 39
            },
            {
              "file": "src/views/Assess/TargetQuery/highRisk.vue",
              "lines": 38
            },
            {
              "file": "src/views/Assess/TargetQuery/index.vue",
              "lines": 38
            },
            {
              "file": "src/views/Assess/TargetQuery/restrict.vue",
              "lines": 38
            },
            {
              "file": "src/views/Assess/TargetQuery/selfInspection.vue",
              "lines": 38
            },
            {
              "file": "src/views/Assess/groupQuery.vue",
              "lines": 38
            },
            {
              "file": "src/views/Assess/index.vue",
              "lines": 38
            }
          ]
        }
      },
      {
        "name": "Consult",
        "label": "Consult",
        "dir": "src/views/Consult",
        "type": "功能目录",
        "file": "src/views/Consult/index.vue",
        "lines": 38,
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
              "file": "src/views/Consult/index.vue",
              "lines": 38
            },
            {
              "file": "src/views/Consult/router.js",
              "lines": 6
            }
          ]
        }
      },
      {
        "name": "Manage",
        "label": "Manage",
        "dir": "src/views/Manage",
        "type": "功能目录",
        "file": "src/views/Manage/index.vue",
        "lines": 38,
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
              "file": "src/views/Manage/index.vue",
              "lines": 38
            },
            {
              "file": "src/views/Manage/router.js",
              "lines": 8
            }
          ]
        }
      },
      {
        "name": "Warn",
        "label": "Warn",
        "dir": "src/views/Warn",
        "type": "功能目录",
        "file": "src/views/Warn/index.vue",
        "lines": 38,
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
              "file": "src/views/Warn/index.vue",
              "lines": 38
            },
            {
              "file": "src/views/Warn/router.js",
              "lines": 8
            }
          ]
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
        "file": "src/views/AddressBook/index.vue",
        "lines": 38
      },
      {
        "file": "src/views/AddressBook/router.js",
        "lines": 6
      },
      {
        "file": "src/views/Assess/router.js",
        "lines": 39
      },
      {
        "file": "src/views/Assess/TargetQuery/highRisk.vue",
        "lines": 38
      },
      {
        "file": "src/views/Assess/TargetQuery/index.vue",
        "lines": 38
      },
      {
        "file": "src/views/Assess/TargetQuery/restrict.vue",
        "lines": 38
      },
      {
        "file": "src/views/Assess/TargetQuery/selfInspection.vue",
        "lines": 38
      },
      {
        "file": "src/views/Assess/groupQuery.vue",
        "lines": 38
      },
      {
        "file": "src/views/Assess/index.vue",
        "lines": 38
      },
      {
        "file": "src/views/Consult/index.vue",
        "lines": 38
      },
      {
        "file": "src/views/Consult/router.js",
        "lines": 6
      },
      {
        "file": "src/views/Manage/index.vue",
        "lines": 38
      },
      {
        "file": "src/views/Manage/router.js",
        "lines": 8
      },
      {
        "file": "src/views/Warn/index.vue",
        "lines": 38
      },
      {
        "file": "src/views/Warn/router.js",
        "lines": 8
      },
      {
        "file": "src/views/ErrorPage/404.vue",
        "lines": 12
      }
    ],
    "confidence": 0,
    "aliases": [
      {
        "key": "erp-supervise::内控通讯录",
        "name": "内控通讯录",
        "label": "内控通讯录",
        "path": "/address-book",
        "dir": "",
        "modules": 0
      },
      {
        "key": "erp-supervise::index.vue",
        "name": "index.vue",
        "label": "index.vue",
        "path": "/address-book",
        "dir": "",
        "modules": 0
      },
      {
        "key": "erp-supervise::src/views/Assess",
        "name": "src/views/Assess",
        "label": "index.vue",
        "path": "/assess",
        "dir": "src/views/Assess",
        "modules": 1
      },
      {
        "key": "erp-supervise::src/views/Consult",
        "name": "src/views/Consult",
        "label": "index.vue",
        "path": "/consult",
        "dir": "src/views/Consult",
        "modules": 1
      },
      {
        "key": "erp-supervise::src/views/Manage",
        "name": "src/views/Manage",
        "label": "index.vue",
        "path": "/manage",
        "dir": "src/views/Manage",
        "modules": 1
      },
      {
        "key": "erp-supervise::src/views/Warn",
        "name": "src/views/Warn",
        "label": "index.vue",
        "path": "/warn",
        "dir": "src/views/Warn",
        "modules": 1
      },
      {
        "key": "erp-supervise::views",
        "name": "views",
        "label": "views",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "erp-supervise::初审",
        "name": "初审",
        "label": "初审",
        "path": "/refomation/gist/first-trial",
        "dir": "",
        "modules": 0
      },
      {
        "key": "erp-supervise::Login",
        "name": "登录",
        "label": "登录",
        "path": "/login",
        "dir": "",
        "modules": 0
      },
      {
        "key": "erp-supervise::废止",
        "name": "废止",
        "label": "废止",
        "path": "/refomation/gist/abolish",
        "dir": "",
        "modules": 0
      },
      {
        "key": "erp-supervise::复审",
        "name": "复审",
        "label": "复审",
        "path": "/refomation/gist/recheck",
        "dir": "",
        "modules": 0
      },
      {
        "key": "erp-supervise::高发问题",
        "name": "高发问题",
        "label": "高发问题",
        "path": "/high-problem",
        "dir": "",
        "modules": 0
      },
      {
        "key": "erp-supervise::功能管理",
        "name": "功能管理",
        "label": "功能管理",
        "path": "/dashboard/GNGL",
        "dir": "",
        "modules": 0
      },
      {
        "key": "erp-supervise::角色管理",
        "name": "角色管理",
        "label": "角色管理",
        "path": "/dashboard/JSGL",
        "dir": "",
        "modules": 0
      },
      {
        "key": "erp-supervise::空白台账检索查询",
        "name": "空白台账检索查询",
        "label": "空白台账检索查询",
        "path": "/refomation/blank/retrieving-query",
        "dir": "",
        "modules": 0
      },
      {
        "key": "erp-supervise::流程图检索查询",
        "name": "流程图检索查询",
        "label": "流程图检索查询",
        "path": "/refomation/flow/retrieving-query",
        "dir": "",
        "modules": 0
      },
      {
        "key": "erp-supervise::首页备选",
        "name": "首页备选",
        "label": "首页备选",
        "path": "/homepage-two",
        "dir": "",
        "modules": 0
      },
      {
        "key": "erp-supervise::思维导图",
        "name": "思维导图",
        "label": "思维导图",
        "path": "/homepage-tree",
        "dir": "",
        "modules": 0
      },
      {
        "key": "erp-supervise::图表",
        "name": "图表",
        "label": "图表",
        "path": "/homepage-echarts",
        "dir": "",
        "modules": 0
      },
      {
        "key": "erp-supervise::新增",
        "name": "新增",
        "label": "新增",
        "path": "/refomation/gist/add",
        "dir": "",
        "modules": 0
      },
      {
        "key": "erp-supervise::信息查询",
        "name": "信息查询",
        "label": "信息查询",
        "path": "/msg/bbgl/xxcx",
        "dir": "",
        "modules": 0
      },
      {
        "key": "erp-supervise::信息模块",
        "name": "信息模块",
        "label": "信息模块",
        "path": "/msg",
        "dir": "",
        "modules": 0
      },
      {
        "key": "erp-supervise::信息拟稿",
        "name": "信息拟稿",
        "label": "信息拟稿",
        "path": "/msg/bbgl",
        "dir": "",
        "modules": 0
      },
      {
        "key": "erp-supervise::信息审核",
        "name": "信息审核",
        "label": "信息审核",
        "path": "/msg/bbgl/xxsh",
        "dir": "",
        "modules": 0
      },
      {
        "key": "erp-supervise::信息统计",
        "name": "信息统计",
        "label": "信息统计",
        "path": "/msg/bbgl/xxtj",
        "dir": "",
        "modules": 0
      },
      {
        "key": "erp-supervise::修订",
        "name": "修订",
        "label": "修订",
        "path": "/refomation/gist/check",
        "dir": "",
        "modules": 0
      },
      {
        "key": "erp-supervise::依据性文件检索查询",
        "name": "依据性文件检索查询",
        "label": "依据性文件检索查询",
        "path": "/refomation/gist/retrieving-query",
        "dir": "",
        "modules": 0
      },
      {
        "key": "erp-supervise::用户管理",
        "name": "用户管理",
        "label": "用户管理",
        "path": "/dashboard/YHGL",
        "dir": "",
        "modules": 0
      },
      {
        "key": "erp-supervise::制度规范",
        "name": "制度规范",
        "label": "制度规范",
        "path": "/refomation",
        "dir": "",
        "modules": 0
      },
      {
        "key": "erp-supervise::智能匹配",
        "name": "智能匹配",
        "label": "智能匹配",
        "path": "/refomation/control-node/robot",
        "dir": "",
        "modules": 0
      },
      {
        "key": "erp-supervise::转化应用",
        "name": "转化应用",
        "label": "转化应用",
        "path": "/msg/bbgl/zhyy",
        "dir": "",
        "modules": 0
      },
      {
        "key": "erp-supervise::assess/group-query",
        "name": "assess/group-query",
        "label": "assess/group-query",
        "path": "/assess/group-query",
        "dir": "",
        "modules": 0
      },
      {
        "key": "erp-supervise::assess/target-query/high-risk",
        "name": "assess/target-query/high-risk",
        "label": "assess/target-query/high-risk",
        "path": "/assess/target-query/high-risk",
        "dir": "",
        "modules": 0
      },
      {
        "key": "erp-supervise::assess/target-query/restrict",
        "name": "assess/target-query/restrict",
        "label": "assess/target-query/restrict",
        "path": "/assess/target-query/restrict",
        "dir": "",
        "modules": 0
      },
      {
        "key": "erp-supervise::assess/target-query/self-inspection",
        "name": "assess/target-query/self-inspection",
        "label": "assess/target-query/self-inspection",
        "path": "/assess/target-query/self-inspection",
        "dir": "",
        "modules": 0
      },
      {
        "key": "erp-supervise::echarts2.vue",
        "name": "echarts2.vue",
        "label": "echarts2.vue",
        "path": "/homepage-echarts",
        "dir": "",
        "modules": 0
      },
      {
        "key": "erp-supervise::Examine/hecha",
        "name": "Examine/hecha",
        "label": "Examine/hecha",
        "path": "/Examine/hecha",
        "dir": "",
        "modules": 0
      },
      {
        "key": "erp-supervise::Examine/zonghe",
        "name": "Examine/zonghe",
        "label": "Examine/zonghe",
        "path": "/Examine/zonghe",
        "dir": "",
        "modules": 0
      },
      {
        "key": "erp-supervise::Examine/zuhe",
        "name": "Examine/zuhe",
        "label": "Examine/zuhe",
        "path": "/Examine/zuhe",
        "dir": "",
        "modules": 0
      },
      {
        "key": "erp-supervise::high-problem/canshu/anjuanshuju",
        "name": "high-problem/canshu/anjuanshuju",
        "label": "high-problem/canshu/anjuanshuju",
        "path": "/high-problem/canshu/anjuanshuju",
        "dir": "",
        "modules": 0
      },
      {
        "key": "erp-supervise::high-problem/canshu/haiguan",
        "name": "high-problem/canshu/haiguan",
        "label": "high-problem/canshu/haiguan",
        "path": "/high-problem/canshu/haiguan",
        "dir": "",
        "modules": 0
      },
      {
        "key": "erp-supervise::high-problem/canshu/hechaxiangmu",
        "name": "high-problem/canshu/hechaxiangmu",
        "label": "high-problem/canshu/hechaxiangmu",
        "path": "/high-problem/canshu/hechaxiangmu",
        "dir": "",
        "modules": 0
      },
      {
        "key": "erp-supervise::high-problem/canshu/mybusiness",
        "name": "high-problem/canshu/mybusiness",
        "label": "high-problem/canshu/mybusiness",
        "path": "/high-problem/canshu/mybusiness",
        "dir": "",
        "modules": 0
      },
      {
        "key": "erp-supervise::high-problem/canshu/relation",
        "name": "high-problem/canshu/relation",
        "label": "high-problem/canshu/relation",
        "path": "/high-problem/canshu/relation",
        "dir": "",
        "modules": 0
      },
      {
        "key": "erp-supervise::high-problem/maintain",
        "name": "high-problem/maintain",
        "label": "high-problem/maintain",
        "path": "/high-problem/maintain",
        "dir": "",
        "modules": 0
      },
      {
        "key": "erp-supervise::high-problem/query",
        "name": "high-problem/query",
        "label": "high-problem/query",
        "path": "/high-problem/query",
        "dir": "",
        "modules": 0
      },
      {
        "key": "erp-supervise::home2.vue",
        "name": "home2.vue",
        "label": "home2.vue",
        "path": "/homepage-two",
        "dir": "",
        "modules": 0
      },
      {
        "key": "erp-supervise::msg/msgverb",
        "name": "msg/msgverb",
        "label": "msg/msgverb",
        "path": "/msg/msgverb",
        "dir": "",
        "modules": 0
      },
      {
        "key": "erp-supervise::nav",
        "name": "nav",
        "label": "nav",
        "path": "/nav",
        "dir": "",
        "modules": 0
      },
      {
        "key": "erp-supervise::nav.vue",
        "name": "nav.vue",
        "label": "nav.vue",
        "path": "/nav",
        "dir": "",
        "modules": 0
      },
      {
        "key": "erp-supervise::params/business",
        "name": "params/business",
        "label": "params/business",
        "path": "/params/business",
        "dir": "",
        "modules": 0
      },
      {
        "key": "erp-supervise::params/list",
        "name": "params/list",
        "label": "params/list",
        "path": "/params/list",
        "dir": "",
        "modules": 0
      },
      {
        "key": "erp-supervise::params/set",
        "name": "params/set",
        "label": "params/set",
        "path": "/params/set",
        "dir": "",
        "modules": 0
      },
      {
        "key": "erp-supervise::params/system",
        "name": "params/system",
        "label": "params/system",
        "path": "/params/system",
        "dir": "",
        "modules": 0
      },
      {
        "key": "erp-supervise::refomation/integrated-query",
        "name": "refomation/integrated-query",
        "label": "refomation/integrated-query",
        "path": "/refomation/integrated-query",
        "dir": "",
        "modules": 0
      },
      {
        "key": "erp-supervise::synthesize/syn",
        "name": "synthesize/syn",
        "label": "synthesize/syn",
        "path": "/synthesize/syn",
        "dir": "",
        "modules": 0
      },
      {
        "key": "erp-supervise::synthesize/zhiduguifan",
        "name": "synthesize/zhiduguifan",
        "label": "synthesize/zhiduguifan",
        "path": "/synthesize/zhiduguifan",
        "dir": "",
        "modules": 0
      },
      {
        "key": "erp-supervise::Tree.vue",
        "name": "Tree.vue",
        "label": "Tree.vue",
        "path": "/homepage-tree",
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
export const ERPSUPERVISE_BY_PATTERN = ERPSUPERVISE_DOMAINS.reduce((acc, d) => {
  const key = d.patternLabel || '通用页面'
  if (!acc[key]) acc[key] = []
  acc[key].push(d)
  return acc
}, {})

/** 查单个业务域（按 key） */
export function ERPSUPERVISE_findDomain(key) {
  return ERPSUPERVISE_DOMAINS.find((d) => d.key === key) || null
}

export default {
  project: ERPSUPERVISE_PROJECT,
  domains: ERPSUPERVISE_DOMAINS,
  byPattern: ERPSUPERVISE_BY_PATTERN,
}
