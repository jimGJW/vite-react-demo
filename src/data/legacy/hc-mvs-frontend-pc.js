/**
 * data/legacy/hc-mvs-frontend-pc.js · hc-mvs-frontend-pc 存量功能内容层
 * ===============================================================
 * 脱敏重实现自存量项目 hc-mvs-frontend-pc（React / Ant Design / Ant Design Pro / Umi / TypeScript / ECharts / WebSocket / PDF/Excel / 二维码 / 表单引擎）。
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
export const HCMVSFRONTENDPC_PROJECT = {
  name: "hc-mvs-frontend-pc",
  slug: "hc-mvs-frontend-pc",
  stack: ["React","Ant Design","Ant Design Pro","Umi","TypeScript","ECharts","WebSocket","PDF/Excel","二维码","表单引擎"],
  source: "front-end",
  sourceLabel: "前端项目库",
  description: "<!-- TOC --",
  domainCount: 13,
  moduleCount: 58,
}

/** 业务域清单：每个域是一张能筛选、能增删改的表 */
export const HCMVSFRONTENDPC_DOMAINS = [
  {
    "key": "hc-mvs-frontend-pc::src/pages/Account",
    "label": "Account详情",
    "name": "src/pages/Account",
    "page": {
      "path": "/account",
      "rawPath": "/account/:id",
      "name": "Account详情",
      "kind": "detail",
      "dir": "src/pages/Account",
      "from": "route",
      "content": {
        "labels": [],
        "stateKeys": [],
        "actions": [],
        "enums": [],
        "actionFns": [],
        "components": [
          {
            "name": "AccountAddModal",
            "from": "./components/AddModal"
          },
          {
            "name": "AccountEditModal",
            "from": "./components/EditModal"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "Account",
        "label": "用户 / 账号",
        "dir": "src/pages/Account",
        "type": "功能目录",
        "file": "src/pages/Account/index.tsx",
        "lines": 185,
        "fileCount": 7,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.65,
        "columnCount": 4,
        "fieldCount": 1,
        "profile": {
          "exports": [
            "BaseFieldForm",
            "default"
          ],
          "imports": [
            "react",
            "@ant-design/pro-components",
            "antd",
            "umi",
            "@umijs/max"
          ],
          "elements": [
            "TableParams",
            "ProColumns",
            "AssetIB",
            "Contract",
            "Person",
            "Comments",
            "Attachment",
            "PageContainer",
            "BaseFieldForm",
            "Card",
            "Skeleton",
            "FormBuilder",
            "IProps",
            "ZoneDataNode",
            "Modal",
            "TreeSelect",
            "ProTable"
          ],
          "props": [
            "fields",
            "initialValues",
            "style",
            "id",
            "prop",
            "onClosed",
            "onCloseUpdate"
          ],
          "state": [
            "addModalProp",
            "editModalProp",
            "total",
            "dataSource",
            "columns",
            "selectedRowKeys",
            "activeTabKey",
            "detail",
            "field",
            "zoneId",
            "pmoList",
            "zoneTreeData"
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
              "file": "src/pages/Account/index.tsx",
              "lines": 185
            },
            {
              "file": "src/pages/Account/components/EditModal.tsx",
              "lines": 150
            },
            {
              "file": "src/pages/Account/components/AddModal.tsx",
              "lines": 121
            },
            {
              "file": "src/pages/Account/Detail/index.tsx",
              "lines": 103
            },
            {
              "file": "src/pages/Account/Detail/assetIB.tsx",
              "lines": 74
            },
            {
              "file": "src/pages/Account/Detail/contract.tsx",
              "lines": 74
            },
            {
              "file": "src/pages/Account/Detail/person.tsx",
              "lines": 74
            },
            {
              "file": "src/pages/Account/Detail/BaseFieldForm.tsx",
              "lines": 46
            },
            {
              "file": "src/pages/Account/Detail/comments.tsx",
              "lines": 15
            },
            {
              "file": "src/pages/Account/Detail/attachment.tsx",
              "lines": 13
            },
            {
              "file": "src/pages/Account/Detail/index.less",
              "lines": 4
            },
            {
              "file": "src/pages/Account/Detail/workOrder.tsx",
              "lines": 0
            }
          ]
        }
      },
      {
        "name": "AddModal",
        "label": "AddModal",
        "dir": "src/pages/Account/components/AddModal.tsx",
        "type": "自研组件",
        "file": "src/pages/Account/components/AddModal.tsx",
        "lines": 121,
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
          "elements": [
            "IProps"
          ],
          "props": [],
          "state": [
            "zoneId",
            "pmoList",
            "zoneTreeData"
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
        "name": "EditModal",
        "label": "EditModal",
        "dir": "src/pages/Account/components/EditModal.tsx",
        "type": "自研组件",
        "file": "src/pages/Account/components/EditModal.tsx",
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
            "antd"
          ],
          "elements": [
            "IProps",
            "ZoneDataNode"
          ],
          "props": [
            "prop",
            "onClosed",
            "onCloseUpdate"
          ],
          "state": [
            "zoneId",
            "pmoList",
            "zoneTreeData"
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
        "key": "fields",
        "label": "fields字段"
      },
      {
        "key": "initialValues",
        "label": "initial Values字段"
      },
      {
        "key": "id",
        "label": "ID"
      },
      {
        "key": "style",
        "label": "style字段"
      }
    ],
    "fields": [
      {
        "key": "zoneId",
        "label": "地区",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "zoneId",
        "label": "地区",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "hc-mvs-frontend-pc::src/pages/Account#0",
        "fields": "fields字段-88",
        "initialValues": "966",
        "id": "ID-9198",
        "style": "style字段-96"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/Account#1",
        "fields": "fields字段-31",
        "initialValues": "603",
        "id": "ID-8701",
        "style": "style字段-45"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/Account#2",
        "fields": "fields字段-80",
        "initialValues": "208",
        "id": "ID-6739",
        "style": "style字段-32"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/Account#3",
        "fields": "fields字段-97",
        "initialValues": "289",
        "id": "ID-1220",
        "style": "style字段-57"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/Account#4",
        "fields": "fields字段-78",
        "initialValues": "166",
        "id": "ID-5152",
        "style": "style字段-74"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/Account#5",
        "fields": "fields字段-29",
        "initialValues": "199",
        "id": "ID-8783",
        "style": "style字段-53"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/Account#6",
        "fields": "fields字段-26",
        "initialValues": "888",
        "id": "ID-1637",
        "style": "style字段-32"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/Account#7",
        "fields": "fields字段-81",
        "initialValues": "309",
        "id": "ID-9265",
        "style": "style字段-33"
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
        "file": "src/pages/Account/index.tsx",
        "lines": 185
      },
      {
        "file": "src/pages/Account/components/EditModal.tsx",
        "lines": 150
      },
      {
        "file": "src/pages/Account/components/AddModal.tsx",
        "lines": 121
      },
      {
        "file": "src/pages/Account/Detail/index.tsx",
        "lines": 103
      },
      {
        "file": "src/pages/Account/Detail/assetIB.tsx",
        "lines": 74
      },
      {
        "file": "src/pages/Account/Detail/contract.tsx",
        "lines": 74
      },
      {
        "file": "src/pages/Account/Detail/person.tsx",
        "lines": 74
      },
      {
        "file": "src/pages/Account/Detail/BaseFieldForm.tsx",
        "lines": 46
      },
      {
        "file": "src/pages/Account/Detail/comments.tsx",
        "lines": 15
      },
      {
        "file": "src/pages/Account/Detail/attachment.tsx",
        "lines": 13
      },
      {
        "file": "src/pages/Account/Detail/index.less",
        "lines": 4
      },
      {
        "file": "src/pages/Account/Detail/workOrder.tsx",
        "lines": 0
      }
    ],
    "confidence": 0.22,
    "aliases": []
  },
  {
    "key": "hc-mvs-frontend-pc::src/pages/MsgSetting",
    "label": "配置与设置",
    "name": "配置与设置",
    "page": {
      "path": "/fieldconfig",
      "rawPath": "/fieldconfig",
      "name": "FieldConfig",
      "kind": "form",
      "dir": "src/pages/FieldConfig",
      "from": "dir",
      "content": {
        "labels": [],
        "stateKeys": [],
        "actions": [],
        "enums": [],
        "actionFns": [],
        "components": [
          {
            "name": "AdminModal",
            "from": "./components/AdminModal"
          },
          {
            "name": "AdminAddModal",
            "from": "./components/AdminAddModal"
          },
          {
            "name": "AttrSetting",
            "from": "./components/AttrSetting"
          },
          {
            "name": "ZoneOperation",
            "from": "./components/ZoneOperation"
          },
          {
            "name": "AddAccountModal",
            "from": "./components/AddAccountModal"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "MsgSetting",
        "label": "系统设置",
        "dir": "src/pages/MsgSetting",
        "type": "功能目录",
        "file": "src/pages/MsgSetting/index.tsx",
        "lines": 256,
        "fileCount": 4,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.75,
        "columnCount": 1,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "default"
          ],
          "imports": [
            "@ant-design/pro-components",
            "antd",
            "react",
            "umi",
            "lodash",
            "antd-form-builder"
          ],
          "elements": [
            "ActionType",
            "IProps",
            "IOptionItem",
            "Skeleton",
            "FormBuilder",
            "Row",
            "Col",
            "Modal",
            "RenderPanelForm"
          ],
          "props": [
            "form",
            "fields",
            "initialValues",
            "settings",
            "onClose",
            "open"
          ],
          "state": [
            "total",
            "loading",
            "initSettings",
            "adminAddOpen",
            "options",
            "roles",
            "saveLoading",
            "fields"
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
              "file": "src/pages/MsgSetting/index.tsx",
              "lines": 256
            },
            {
              "file": "src/pages/MsgSetting/components/RenderPanelForm.tsx",
              "lines": 99
            },
            {
              "file": "src/pages/MsgSetting/components/AdminModal.tsx",
              "lines": 81
            },
            {
              "file": "src/pages/MsgSetting/components/AdminAddModal.tsx",
              "lines": 76
            }
          ]
        }
      },
      {
        "name": "AdminAddModal",
        "label": "后台管理",
        "dir": "src/pages/MsgSetting/components/AdminAddModal.tsx",
        "type": "自研组件",
        "file": "src/pages/MsgSetting/components/AdminAddModal.tsx",
        "lines": 76,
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
          "elements": [
            "IProps"
          ],
          "props": [
            "onClose",
            "open"
          ],
          "state": [
            "saveLoading",
            "fields"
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
        "name": "AdminModal",
        "label": "后台管理",
        "dir": "src/pages/MsgSetting/components/AdminModal.tsx",
        "type": "自研组件",
        "file": "src/pages/MsgSetting/components/AdminModal.tsx",
        "lines": 81,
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
          "elements": [
            "IProps"
          ],
          "props": [
            "settings",
            "onClose"
          ],
          "state": [
            "saveLoading",
            "fields"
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
        "name": "RenderPanelForm",
        "label": "表单",
        "dir": "src/pages/MsgSetting/components/RenderPanelForm.tsx",
        "type": "自研组件",
        "file": "src/pages/MsgSetting/components/RenderPanelForm.tsx",
        "lines": 99,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 2,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "react",
            "lodash",
            "antd",
            "antd-form-builder"
          ],
          "elements": [
            "IProps",
            "IOptionItem"
          ],
          "props": [
            "form",
            "fields",
            "initialValues"
          ],
          "state": [
            "options",
            "roles"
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
        "name": "Zone",
        "label": "Zone",
        "dir": "src/pages/Zone",
        "type": "功能目录",
        "file": "src/pages/Zone/index.tsx",
        "lines": 168,
        "fileCount": 3,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.4,
        "columnCount": 0,
        "fieldCount": 1,
        "profile": {
          "exports": [
            "default"
          ],
          "imports": [
            "react",
            "antd",
            "@ant-design/pro-components",
            "umi"
          ],
          "elements": [
            "IZoneParams",
            "DataType",
            "IProps",
            "Row",
            "Space",
            "Popconfirm",
            "RenderPanelModalMvs",
            "ActionBar",
            "Modal"
          ],
          "props": [
            "id",
            "name",
            "code",
            "onUpdateTree",
            "canDelete",
            "zoneId",
            "onOk"
          ],
          "state": [
            "treeData",
            "selectedZoneData",
            "canDeleteZone",
            "defaultExpandedKeys",
            "zoneAccountTableData",
            "selectedAccountRows",
            "treeLoading",
            "version",
            "showModalType",
            "editInitVal",
            "visible",
            "unbindAccount"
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
              "file": "src/pages/Zone/index.tsx",
              "lines": 168
            },
            {
              "file": "src/pages/Zone/components/ZoneOperation.tsx",
              "lines": 136
            },
            {
              "file": "src/pages/Zone/components/AddAccountModal.tsx",
              "lines": 91
            }
          ]
        }
      },
      {
        "name": "AddAccountModal",
        "label": "用户 / 账号",
        "dir": "src/pages/Zone/components/AddAccountModal.tsx",
        "type": "自研组件",
        "file": "src/pages/Zone/components/AddAccountModal.tsx",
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
            "antd",
            "umi"
          ],
          "elements": [
            "IProps",
            "ActionBar",
            "Modal"
          ],
          "props": [
            "zoneId",
            "onOk"
          ],
          "state": [
            "visible",
            "unbindAccount"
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
        "name": "ZoneOperation",
        "label": "ZoneOperation",
        "dir": "src/pages/Zone/components/ZoneOperation.tsx",
        "type": "自研组件",
        "file": "src/pages/Zone/components/ZoneOperation.tsx",
        "lines": 136,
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
            "umi",
            "antd"
          ],
          "elements": [
            "IProps"
          ],
          "props": [
            "id",
            "name",
            "code",
            "onUpdateTree",
            "canDelete"
          ],
          "state": [
            "showModalType",
            "editInitVal"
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
        "name": "FieldConfig",
        "label": "配置中心",
        "dir": "src/pages/FieldConfig",
        "type": "功能目录",
        "file": "src/pages/FieldConfig/index.tsx",
        "lines": 138,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 3,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "FieldConfig",
            "default"
          ],
          "imports": [
            "react",
            "@ant-design/pro-components",
            "antd",
            "umi"
          ],
          "elements": [
            "DataType",
            "TableParams"
          ],
          "props": [],
          "state": [
            "loading",
            "data",
            "total",
            "isModalOpen",
            "currentRecord",
            "isAddOneModalOpen"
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
              "file": "src/pages/FieldConfig/index.tsx",
              "lines": 138
            }
          ]
        }
      },
      {
        "name": "PanelConfig",
        "label": "配置中心",
        "dir": "src/pages/PanelConfig",
        "type": "功能目录",
        "file": "src/pages/PanelConfig/index.tsx",
        "lines": 143,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 3,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "PanelConfig",
            "default"
          ],
          "imports": [
            "react",
            "@ant-design/pro-components",
            "antd",
            "umi"
          ],
          "elements": [
            "DataType",
            "TableParams"
          ],
          "props": [],
          "state": [
            "loading",
            "data",
            "total",
            "isModalOpen",
            "currentRecord",
            "isAddOneModalOpen"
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
              "file": "src/pages/PanelConfig/index.tsx",
              "lines": 143
            }
          ]
        }
      },
      {
        "name": "SingleFieldConfigForm",
        "label": "配置中心",
        "dir": "src/components/FieldConfigCom/SingleFieldConfigForm.tsx",
        "type": "自研组件",
        "file": "src/components/FieldConfigCom/SingleFieldConfigForm.tsx",
        "lines": 430,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 1,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "SingleFieldConfigForm",
            "default"
          ],
          "imports": [
            "react",
            "antd",
            "umi"
          ],
          "elements": [
            "Row",
            "Col"
          ],
          "props": [
            "onFinish",
            "type",
            "currentRecord",
            "onCancel"
          ],
          "state": [
            "operatorSelectOption",
            "typeSelectOption",
            "roleSelectOption"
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
        "name": "SinglePanelFieldConfigForm",
        "label": "配置中心",
        "dir": "src/components/PanelConfigCom/SinglePanelFieldConfigForm.tsx",
        "type": "自研组件",
        "file": "src/components/PanelConfigCom/SinglePanelFieldConfigForm.tsx",
        "lines": 274,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 1,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "SinglePanelFieldConfigForm",
            "default"
          ],
          "imports": [
            "react",
            "antd",
            "umi"
          ],
          "elements": [
            "Row",
            "Col"
          ],
          "props": [
            "onFinish",
            "type",
            "currentRecord",
            "onCancel"
          ],
          "state": [
            "typeSelectOption"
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
        "name": "DataDictionary",
        "label": "DataDictionary",
        "dir": "src/pages/DataDictionary",
        "type": "功能目录",
        "file": "src/pages/DataDictionary/index.tsx",
        "lines": 376,
        "fileCount": 2,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "DataDictionary",
            "default"
          ],
          "imports": [
            "react",
            "@ant-design/icons",
            "antd",
            "@ant-design/pro-components",
            "tree-tool",
            "react-highlight-words"
          ],
          "elements": [
            "DataType",
            "InputRef"
          ],
          "props": [],
          "state": [
            "dataSource",
            "actionType",
            "total",
            "searchText",
            "searchedColumn",
            "expendKeys"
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
              "file": "src/pages/DataDictionary/index.tsx",
              "lines": 376
            },
            {
              "file": "src/pages/DataDictionary/mockData.ts",
              "lines": 74
            }
          ]
        }
      },
      {
        "name": "Setting",
        "label": "系统设置",
        "dir": "src/pages/Setting",
        "type": "功能目录",
        "file": "src/pages/Setting/components/AttrSetting/index.tsx",
        "lines": 240,
        "fileCount": 3,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.3,
        "columnCount": 0,
        "fieldCount": 6,
        "profile": {
          "exports": [
            "AttrSetting",
            "Setting",
            "default"
          ],
          "imports": [
            "react",
            "@ant-design/pro-components",
            "antd"
          ],
          "elements": [
            "ActionType",
            "DataType",
            "ModalForm",
            "ProFormText",
            "TableConfigValue",
            "PanelConfigValue",
            "ServiceConfigValue",
            "ProFormTextArea",
            "ProFormSelect",
            "AttrSetting",
            "PageContainerMvs",
            "Tabs"
          ],
          "props": [
            "name",
            "title",
            "trigger",
            "api",
            "configType",
            "id",
            "refresh",
            "typeValueEnum",
            "activeKey"
          ],
          "state": [
            "dataSource",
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
              "file": "src/pages/Setting/components/AttrSetting/index.tsx",
              "lines": 240
            },
            {
              "file": "src/pages/Setting/index.tsx",
              "lines": 74
            }
          ]
        }
      }
    ],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "label",
        "label": "标签"
      },
      {
        "key": "value",
        "label": "value字段"
      },
      {
        "key": "name",
        "label": "name"
      },
      {
        "key": "description",
        "label": "description"
      },
      {
        "key": "key",
        "label": "key"
      },
      {
        "key": "currentRecord",
        "label": "current Record字段"
      }
    ],
    "fields": [
      {
        "key": "label",
        "label": "标签",
        "type": "input"
      },
      {
        "key": "value",
        "label": "value字段",
        "type": "input"
      },
      {
        "key": "f_1",
        "label": "选择Account",
        "type": "input"
      },
      {
        "key": "name",
        "label": "name",
        "type": "input"
      },
      {
        "key": "description",
        "label": "description",
        "type": "input"
      },
      {
        "key": "key",
        "label": "key",
        "type": "input"
      },
      {
        "key": "currentRecord",
        "label": "current Record字段",
        "type": "input"
      },
      {
        "key": "f_3",
        "label": "属性值",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "label",
        "label": "标签",
        "type": "input"
      },
      {
        "key": "value",
        "label": "value字段",
        "type": "input"
      },
      {
        "key": "f_1",
        "label": "选择Account",
        "type": "input"
      },
      {
        "key": "name",
        "label": "name",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [
      {
        "label": "站内"
      },
      {
        "label": "邮件"
      },
      {
        "label": "name"
      }
    ],
    "rows": [
      {
        "__id": "hc-mvs-frontend-pc::src/pages/MsgSetting/components/RenderPanelForm.tsx#0",
        "label": "标签-72",
        "value": "300"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/MsgSetting/components/RenderPanelForm.tsx#1",
        "label": "标签-21",
        "value": "809"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/MsgSetting/components/RenderPanelForm.tsx#2",
        "label": "标签-94",
        "value": "694"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/MsgSetting/components/RenderPanelForm.tsx#3",
        "label": "标签-53",
        "value": "423"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/MsgSetting/components/RenderPanelForm.tsx#4",
        "label": "标签-98",
        "value": "452"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/MsgSetting/components/RenderPanelForm.tsx#5",
        "label": "标签-43",
        "value": "553"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/MsgSetting/components/RenderPanelForm.tsx#6",
        "label": "标签-66",
        "value": "506"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/MsgSetting/components/RenderPanelForm.tsx#7",
        "label": "标签-93",
        "value": "391"
      }
    ],
    "profile": {
      "exports": [],
      "imports": [],
      "elements": [
        "AttrSetting",
        "PageContainerMvs",
        "Tabs"
      ],
      "props": [],
      "state": [
        "operatorSelectOption",
        "typeSelectOption",
        "roleSelectOption",
        "dataSource",
        "actionType",
        "searchText",
        "searchedColumn",
        "expendKeys",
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
        "file": "src/pages/MsgSetting/index.tsx",
        "lines": 256
      },
      {
        "file": "src/pages/MsgSetting/components/RenderPanelForm.tsx",
        "lines": 99
      },
      {
        "file": "src/pages/MsgSetting/components/AdminModal.tsx",
        "lines": 81
      },
      {
        "file": "src/pages/MsgSetting/components/AdminAddModal.tsx",
        "lines": 76
      },
      {
        "file": "src/pages/Zone/index.tsx",
        "lines": 168
      },
      {
        "file": "src/pages/Zone/components/ZoneOperation.tsx",
        "lines": 136
      },
      {
        "file": "src/pages/Zone/components/AddAccountModal.tsx",
        "lines": 91
      },
      {
        "file": "src/pages/FieldConfig/index.tsx",
        "lines": 138
      },
      {
        "file": "src/pages/PanelConfig/index.tsx",
        "lines": 143
      },
      {
        "file": "src/pages/DataDictionary/index.tsx",
        "lines": 376
      },
      {
        "file": "src/pages/DataDictionary/mockData.ts",
        "lines": 74
      },
      {
        "file": "src/pages/Setting/components/AttrSetting/index.tsx",
        "lines": 240
      },
      {
        "file": "src/pages/Setting/index.tsx",
        "lines": 74
      }
    ],
    "confidence": 0.28,
    "aliases": [
      {
        "key": "hc-mvs-frontend-pc::src/pages/Zone",
        "name": "src/pages/Zone",
        "label": "Zone",
        "path": "/setting/zone",
        "dir": "src/pages/Zone",
        "modules": 3
      },
      {
        "key": "hc-mvs-frontend-pc::src/pages/FieldConfig",
        "name": "src/pages/FieldConfig",
        "label": "FieldConfig",
        "path": "/fieldconfig",
        "dir": "src/pages/FieldConfig",
        "modules": 1
      },
      {
        "key": "hc-mvs-frontend-pc::src/pages/PanelConfig",
        "name": "src/pages/PanelConfig",
        "label": "PanelConfig",
        "path": "/panelconfig",
        "dir": "src/pages/PanelConfig",
        "modules": 1
      },
      {
        "key": "hc-mvs-frontend-pc::FieldConfigCom",
        "name": "FieldConfigCom",
        "label": "FieldConfigCom",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "hc-mvs-frontend-pc::PanelConfigCom",
        "name": "PanelConfigCom",
        "label": "PanelConfigCom",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "hc-mvs-frontend-pc::src/pages/DataDictionary",
        "name": "src/pages/DataDictionary",
        "label": "DataDictionary",
        "path": "/setting/dataDictionary",
        "dir": "src/pages/DataDictionary",
        "modules": 1
      },
      {
        "key": "hc-mvs-frontend-pc::src/pages/Setting",
        "name": "src/pages/Setting",
        "label": "Setting",
        "path": "/setting/setting",
        "dir": "src/pages/Setting",
        "modules": 1
      }
    ],
    "family": "config",
    "familyLabel": "配置与设置"
  },
  {
    "key": "hc-mvs-frontend-pc::src/pages/Device",
    "label": "Device",
    "name": "src/pages/Device",
    "page": {
      "path": "/device",
      "rawPath": "/device",
      "name": "Device",
      "kind": "other",
      "dir": "src/pages/Device",
      "from": "dir",
      "content": null
    },
    "modules": [
      {
        "name": "Device",
        "label": "设备管理",
        "dir": "src/pages/Device",
        "type": "功能目录",
        "file": "src/pages/Device/AssetList/index.tsx",
        "lines": 599,
        "fileCount": 7,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 4,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "MaintenanceRecords",
            "SupplierManagement",
            "BaseFieldForm",
            "MasterAndSubDevice",
            "ChangeLog",
            "default"
          ],
          "imports": [
            "react",
            "@ant-design/pro-components",
            "umi",
            "antd",
            "@ant-design/icons",
            "@umijs/max"
          ],
          "elements": [
            "TableParams",
            "DataType",
            "Space",
            "BaseFieldForm",
            "MaintenanceRecords",
            "ArrivalInstallationRecord",
            "RelatedDocuments",
            "ChangeLog",
            "RelatedContract",
            "MasterAndSubDevice",
            "Row",
            "Col",
            "QrcodeArea",
            "Tabs"
          ],
          "props": [
            "fields",
            "uid",
            "handleRefresh",
            "id",
            "initialValues"
          ],
          "state": [
            "cardList",
            "columns",
            "exportColumns",
            "isExportExcelModalOpen",
            "isModalOpen",
            "currentRecord",
            "currentActionType",
            "loading",
            "data",
            "total",
            "initialValues",
            "selectedRowKeys",
            "selectedRows",
            "mainData",
            "subData",
            "deviceDetailsPanel",
            "basicInformationPanel"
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
              "file": "src/pages/Device/AssetDetail/components/BaseFieldForm/mockData.js",
              "lines": 9508
            },
            {
              "file": "src/pages/Device/AssetList/index.tsx",
              "lines": 599
            },
            {
              "file": "src/pages/Device/AssetDetail/components/MaintenanceRecords/index.tsx",
              "lines": 486
            },
            {
              "file": "src/pages/Device/SupplierManagement/index.tsx",
              "lines": 308
            },
            {
              "file": "src/pages/Device/AssetDetail/components/BaseFieldForm/index.tsx",
              "lines": 153
            },
            {
              "file": "src/pages/Device/AssetDetail/components/MasterAndSubDevice/index.tsx",
              "lines": 147
            },
            {
              "file": "src/pages/Device/AssetDetail/components/ChangeLog/index.tsx",
              "lines": 136
            },
            {
              "file": "src/pages/Device/SupplierManagement/components/AddEditSupplierForm.tsx",
              "lines": 131
            },
            {
              "file": "src/pages/Device/AssetDetail/index.tsx",
              "lines": 104
            },
            {
              "file": "src/pages/Device/AssetDetail/components/ArrivalInstallationRecord/index.tsx",
              "lines": 83
            },
            {
              "file": "src/pages/Device/AssetDetail/components/RelatedDocuments/index.tsx",
              "lines": 76
            },
            {
              "file": "src/pages/Device/AssetDetail/components/RelatedContract/index.tsx",
              "lines": 55
            },
            {
              "file": "src/pages/Device/Detail/index.tsx",
              "lines": 20
            },
            {
              "file": "src/pages/Device/AssetDetail/components/QrcodeArea/index.tsx",
              "lines": 19
            }
          ]
        }
      },
      {
        "name": "AddEditSupplierForm",
        "label": "表单",
        "dir": "src/pages/Device/SupplierManagement/components/AddEditSupplierForm.tsx",
        "type": "自研组件",
        "file": "src/pages/Device/SupplierManagement/components/AddEditSupplierForm.tsx",
        "lines": 131,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 8,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "AddEditSupplierForm",
            "default"
          ],
          "imports": [
            "antd",
            "@ant-design/icons",
            "umi"
          ],
          "elements": [
            "Row",
            "Col"
          ],
          "props": [
            "onFinish",
            "currentActionType",
            "id",
            "initialValues"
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
        "key": "currentActionType",
        "label": "current Action 类型"
      },
      {
        "key": "name",
        "label": "名称"
      },
      {
        "key": "city",
        "label": "city字段"
      },
      {
        "key": "address",
        "label": "地址"
      },
      {
        "key": "zipcode",
        "label": "zipcode字段"
      },
      {
        "key": "contactor",
        "label": "contactor字段"
      },
      {
        "key": "tel",
        "label": "tel字段"
      },
      {
        "key": "attachment",
        "label": "attachment字段"
      }
    ],
    "fields": [
      {
        "key": "currentActionType",
        "label": "current Action 类型",
        "type": "input"
      },
      {
        "key": "name",
        "label": "名称",
        "type": "input"
      },
      {
        "key": "city",
        "label": "city字段",
        "type": "input"
      },
      {
        "key": "address",
        "label": "地址",
        "type": "input"
      },
      {
        "key": "zipcode",
        "label": "zipcode字段",
        "type": "input"
      },
      {
        "key": "contactor",
        "label": "contactor字段",
        "type": "input"
      },
      {
        "key": "tel",
        "label": "tel字段",
        "type": "input"
      },
      {
        "key": "attachment",
        "label": "attachment字段",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "currentActionType",
        "label": "current Action 类型",
        "type": "input"
      },
      {
        "key": "name",
        "label": "名称",
        "type": "input"
      },
      {
        "key": "city",
        "label": "city字段",
        "type": "input"
      },
      {
        "key": "address",
        "label": "地址",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "hc-mvs-frontend-pc::src/pages/Device/SupplierManagement/components/AddEditSupplierForm.tsx#0",
        "currentActionType": "current Action 类型-49",
        "name": "示例用户 C",
        "city": "city字段-23",
        "address": "地址-46",
        "zipcode": "zipcode字段-96",
        "contactor": "contactor字段-85",
        "tel": "tel字段-33",
        "attachment": "attachment字段-13"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/Device/SupplierManagement/components/AddEditSupplierForm.tsx#1",
        "currentActionType": "current Action 类型-34",
        "name": "示例用户 A",
        "city": "city字段-22",
        "address": "地址-67",
        "zipcode": "zipcode字段-71",
        "contactor": "contactor字段-32",
        "tel": "tel字段-54",
        "attachment": "attachment字段-18"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/Device/SupplierManagement/components/AddEditSupplierForm.tsx#2",
        "currentActionType": "current Action 类型-41",
        "name": "示例用户 A",
        "city": "city字段-69",
        "address": "地址-12",
        "zipcode": "zipcode字段-26",
        "contactor": "contactor字段-59",
        "tel": "tel字段-61",
        "attachment": "attachment字段-63"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/Device/SupplierManagement/components/AddEditSupplierForm.tsx#3",
        "currentActionType": "current Action 类型-36",
        "name": "示例用户 A",
        "city": "city字段-30",
        "address": "地址-17",
        "zipcode": "zipcode字段-89",
        "contactor": "contactor字段-42",
        "tel": "tel字段-82",
        "attachment": "attachment字段-16"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/Device/SupplierManagement/components/AddEditSupplierForm.tsx#4",
        "currentActionType": "current Action 类型-67",
        "name": "示例用户 B",
        "city": "city字段-43",
        "address": "地址-70",
        "zipcode": "zipcode字段-14",
        "contactor": "contactor字段-71",
        "tel": "tel字段-65",
        "attachment": "attachment字段-87"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/Device/SupplierManagement/components/AddEditSupplierForm.tsx#5",
        "currentActionType": "current Action 类型-32",
        "name": "示例用户 C",
        "city": "city字段-86",
        "address": "地址-59",
        "zipcode": "zipcode字段-35",
        "contactor": "contactor字段-78",
        "tel": "tel字段-22",
        "attachment": "attachment字段-66"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/Device/SupplierManagement/components/AddEditSupplierForm.tsx#6",
        "currentActionType": "current Action 类型-43",
        "name": "示例用户 B",
        "city": "city字段-95",
        "address": "地址-58",
        "zipcode": "zipcode字段-38",
        "contactor": "contactor字段-11",
        "tel": "tel字段-13",
        "attachment": "attachment字段-61"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/Device/SupplierManagement/components/AddEditSupplierForm.tsx#7",
        "currentActionType": "current Action 类型-52",
        "name": "示例用户 A",
        "city": "city字段-64",
        "address": "地址-13",
        "zipcode": "zipcode字段-91",
        "contactor": "contactor字段-96",
        "tel": "tel字段-18",
        "attachment": "attachment字段-88"
      }
    ],
    "profile": {
      "exports": [
        "MaintenanceRecords",
        "SupplierManagement",
        "BaseFieldForm",
        "MasterAndSubDevice",
        "ChangeLog",
        "default",
        "AddEditSupplierForm"
      ],
      "imports": [
        "react",
        "@ant-design/pro-components",
        "umi",
        "antd",
        "@ant-design/icons",
        "@umijs/max"
      ],
      "elements": [
        "TableParams",
        "DataType",
        "Space",
        "BaseFieldForm",
        "MaintenanceRecords",
        "ArrivalInstallationRecord",
        "RelatedDocuments",
        "ChangeLog",
        "RelatedContract",
        "MasterAndSubDevice",
        "Row",
        "Col",
        "QrcodeArea",
        "Tabs"
      ],
      "props": [
        "fields",
        "uid",
        "handleRefresh",
        "id",
        "initialValues",
        "onFinish",
        "currentActionType"
      ],
      "state": [
        "cardList",
        "columns",
        "exportColumns",
        "isExportExcelModalOpen",
        "isModalOpen",
        "currentRecord",
        "currentActionType",
        "loading",
        "data",
        "total",
        "initialValues",
        "selectedRowKeys",
        "selectedRows",
        "mainData",
        "subData",
        "deviceDetailsPanel",
        "basicInformationPanel"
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
        "file": "src/pages/Device/AssetDetail/components/BaseFieldForm/mockData.js",
        "lines": 9508
      },
      {
        "file": "src/pages/Device/AssetList/index.tsx",
        "lines": 599
      },
      {
        "file": "src/pages/Device/AssetDetail/components/MaintenanceRecords/index.tsx",
        "lines": 486
      },
      {
        "file": "src/pages/Device/SupplierManagement/index.tsx",
        "lines": 308
      },
      {
        "file": "src/pages/Device/AssetDetail/components/BaseFieldForm/index.tsx",
        "lines": 153
      },
      {
        "file": "src/pages/Device/AssetDetail/components/MasterAndSubDevice/index.tsx",
        "lines": 147
      },
      {
        "file": "src/pages/Device/AssetDetail/components/ChangeLog/index.tsx",
        "lines": 136
      },
      {
        "file": "src/pages/Device/SupplierManagement/components/AddEditSupplierForm.tsx",
        "lines": 131
      },
      {
        "file": "src/pages/Device/AssetDetail/index.tsx",
        "lines": 104
      },
      {
        "file": "src/pages/Device/AssetDetail/components/ArrivalInstallationRecord/index.tsx",
        "lines": 83
      },
      {
        "file": "src/pages/Device/AssetDetail/components/RelatedDocuments/index.tsx",
        "lines": 76
      },
      {
        "file": "src/pages/Device/AssetDetail/components/RelatedContract/index.tsx",
        "lines": 55
      },
      {
        "file": "src/pages/Device/Detail/index.tsx",
        "lines": 20
      },
      {
        "file": "src/pages/Device/AssetDetail/components/QrcodeArea/index.tsx",
        "lines": 19
      }
    ],
    "confidence": 0.35
  },
  {
    "key": "hc-mvs-frontend-pc::src/pages/FromEpop",
    "label": "FromEpop",
    "name": "src/pages/FromEpop",
    "page": {
      "path": "/fromEpop",
      "rawPath": "/fromEpop",
      "name": "FromEpop",
      "kind": "other",
      "dir": "src/pages/FromEpop",
      "from": "route",
      "content": {
        "labels": [],
        "stateKeys": [],
        "actions": [],
        "enums": [],
        "actionFns": [],
        "components": [
          {
            "name": "Summarize",
            "from": "./components/Summarize"
          },
          {
            "name": "SummarizeAccount",
            "from": "./components/SummarizeAccount"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "FromEpop",
        "label": "FromEpop",
        "dir": "src/pages/FromEpop",
        "type": "功能目录",
        "file": "src/pages/FromEpop/index.tsx",
        "lines": 244,
        "fileCount": 3,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 10,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "FromEpop",
            "Summarize",
            "SummarizeAccount",
            "default"
          ],
          "imports": [
            "@ant-design/pro-components",
            "antd",
            "react",
            "umi",
            "lodash"
          ],
          "elements": [
            "Item"
          ],
          "props": [
            "onChange",
            "checkedServicesMap",
            "onCheckedServices",
            "emId",
            "summarizeData"
          ],
          "state": [
            "sso",
            "emId",
            "assetNo",
            "hasEmId",
            "currentContract",
            "contractOptions",
            "summarizeData",
            "summarizeDataAccount",
            "theIbServices",
            "checkedServicesMap",
            "checkedServicesMapAccount"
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
              "file": "src/pages/FromEpop/index.tsx",
              "lines": 244
            },
            {
              "file": "src/pages/FromEpop/components/Summarize/index.tsx",
              "lines": 128
            },
            {
              "file": "src/pages/FromEpop/components/SummarizeAccount/index.tsx",
              "lines": 90
            }
          ]
        }
      }
    ],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "ibAssetNum",
        "label": "资产编号"
      },
      {
        "key": "serialNum",
        "label": "序列号"
      },
      {
        "key": "manufacture",
        "label": "品牌"
      },
      {
        "key": "ibType",
        "label": "设备型号"
      },
      {
        "key": "systemId",
        "label": "系统编号"
      },
      {
        "key": "name",
        "label": "IB名称"
      },
      {
        "key": "accountName",
        "label": "医院"
      },
      {
        "key": "mod2",
        "label": "MOD2"
      }
    ],
    "fields": [
      {
        "key": "ibAssetNum",
        "label": "资产编号",
        "type": "input"
      },
      {
        "key": "serialNum",
        "label": "序列号",
        "type": "input"
      },
      {
        "key": "manufacture",
        "label": "品牌",
        "type": "input"
      },
      {
        "key": "ibType",
        "label": "设备型号",
        "type": "input"
      },
      {
        "key": "systemId",
        "label": "系统编号",
        "type": "input"
      },
      {
        "key": "name",
        "label": "IB名称",
        "type": "input"
      },
      {
        "key": "accountName",
        "label": "医院",
        "type": "input"
      },
      {
        "key": "mod2",
        "label": "MOD2",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "ibAssetNum",
        "label": "资产编号",
        "type": "input"
      },
      {
        "key": "serialNum",
        "label": "序列号",
        "type": "input"
      },
      {
        "key": "manufacture",
        "label": "品牌",
        "type": "input"
      },
      {
        "key": "ibType",
        "label": "设备型号",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "hc-mvs-frontend-pc::src/pages/FromEpop#0",
        "ibAssetNum": "资产-5090",
        "serialNum": "411",
        "manufacture": "品牌-69",
        "ibType": "设备型号-27",
        "systemId": "系统-7054",
        "name": "示例用户 A",
        "accountName": "示例用户 C",
        "mod2": "MOD2-74",
        "services": "服务-46",
        "ucmId": "ucmId-56"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/FromEpop#1",
        "ibAssetNum": "资产-9752",
        "serialNum": "942",
        "manufacture": "品牌-18",
        "ibType": "设备型号-74",
        "systemId": "系统-7001",
        "name": "示例用户 B",
        "accountName": "示例用户 A",
        "mod2": "MOD2-75",
        "services": "服务-33",
        "ucmId": "ucmId-75"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/FromEpop#2",
        "ibAssetNum": "资产-4104",
        "serialNum": "445",
        "manufacture": "品牌-61",
        "ibType": "设备型号-33",
        "systemId": "系统-7879",
        "name": "示例用户 C",
        "accountName": "示例用户 A",
        "mod2": "MOD2-40",
        "services": "服务-28",
        "ucmId": "ucmId-68"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/FromEpop#3",
        "ibAssetNum": "资产-7595",
        "serialNum": "236",
        "manufacture": "品牌-42",
        "ibType": "设备型号-84",
        "systemId": "系统-9707",
        "name": "示例用户 A",
        "accountName": "示例用户 B",
        "mod2": "MOD2-71",
        "services": "服务-47",
        "ucmId": "ucmId-89"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/FromEpop#4",
        "ibAssetNum": "资产-3648",
        "serialNum": "407",
        "manufacture": "品牌-83",
        "ibType": "设备型号-31",
        "systemId": "系统-9860",
        "name": "示例用户 C",
        "accountName": "示例用户 C",
        "mod2": "MOD2-20",
        "services": "服务-36",
        "ucmId": "ucmId-18"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/FromEpop#5",
        "ibAssetNum": "资产-9667",
        "serialNum": "286",
        "manufacture": "品牌-46",
        "ibType": "设备型号-22",
        "systemId": "系统-2241",
        "name": "示例用户 C",
        "accountName": "示例用户 B",
        "mod2": "MOD2-13",
        "services": "服务-45",
        "ucmId": "ucmId-77"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/FromEpop#6",
        "ibAssetNum": "资产-3999",
        "serialNum": "897",
        "manufacture": "品牌-19",
        "ibType": "设备型号-85",
        "systemId": "系统-2946",
        "name": "示例用户 B",
        "accountName": "示例用户 A",
        "mod2": "MOD2-74",
        "services": "服务-30",
        "ucmId": "ucmId-70"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/FromEpop#7",
        "ibAssetNum": "资产-1449",
        "serialNum": "712",
        "manufacture": "品牌-30",
        "ibType": "设备型号-44",
        "systemId": "系统-5828",
        "name": "示例用户 C",
        "accountName": "示例用户 B",
        "mod2": "MOD2-79",
        "services": "服务-41",
        "ucmId": "ucmId-55"
      }
    ],
    "profile": {
      "exports": [
        "FromEpop",
        "Summarize",
        "SummarizeAccount",
        "default"
      ],
      "imports": [
        "@ant-design/pro-components",
        "antd",
        "react",
        "umi",
        "lodash"
      ],
      "elements": [
        "Item"
      ],
      "props": [
        "onChange",
        "checkedServicesMap",
        "onCheckedServices",
        "emId",
        "summarizeData"
      ],
      "state": [
        "sso",
        "emId",
        "assetNo",
        "hasEmId",
        "currentContract",
        "contractOptions",
        "summarizeData",
        "summarizeDataAccount",
        "theIbServices",
        "checkedServicesMap",
        "checkedServicesMapAccount"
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
        "file": "src/pages/FromEpop/index.tsx",
        "lines": 244
      },
      {
        "file": "src/pages/FromEpop/components/Summarize/index.tsx",
        "lines": 128
      },
      {
        "file": "src/pages/FromEpop/components/SummarizeAccount/index.tsx",
        "lines": 90
      }
    ],
    "confidence": 0.35
  },
  {
    "key": "hc-mvs-frontend-pc::src/pages/FromEpopReadOnly",
    "label": "FromEpopReadOnly",
    "name": "src/pages/FromEpopReadOnly",
    "page": {
      "path": "/fromEpopReadOnly",
      "rawPath": "/fromEpopReadOnly",
      "name": "FromEpopReadOnly",
      "kind": "other",
      "dir": "src/pages/FromEpopReadOnly",
      "from": "route",
      "content": {
        "labels": [],
        "stateKeys": [],
        "actions": [],
        "enums": [],
        "actionFns": [],
        "components": [
          {
            "name": "Summarize",
            "from": "./components/Summarize"
          },
          {
            "name": "SummarizeAccount",
            "from": "./components/SummarizeAccount"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "FromEpopReadOnly",
        "label": "FromEpopReadOnly",
        "dir": "src/pages/FromEpopReadOnly",
        "type": "功能目录",
        "file": "src/pages/FromEpopReadOnly/components/Summarize/index.tsx",
        "lines": 101,
        "fileCount": 3,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.65,
        "columnCount": 9,
        "fieldCount": 1,
        "profile": {
          "exports": [
            "Summarize",
            "FromEpopReadOnly",
            "SummarizeAccount",
            "default"
          ],
          "imports": [
            "react",
            "antd",
            "@ant-design/pro-components",
            "umi"
          ],
          "elements": [
            "Item",
            "Array",
            "PageContainer",
            "Space",
            "Card",
            "Summarize",
            "SummarizeAccount",
            "Tag"
          ],
          "props": [
            "summarizeData"
          ],
          "state": [
            "dataSource",
            "currentContract",
            "contractOptions",
            "summarizeData",
            "summarizeDataAccount",
            "emId"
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
              "file": "src/pages/FromEpopReadOnly/components/Summarize/index.tsx",
              "lines": 101
            },
            {
              "file": "src/pages/FromEpopReadOnly/index.tsx",
              "lines": 89
            },
            {
              "file": "src/pages/FromEpopReadOnly/components/SummarizeAccount/index.tsx",
              "lines": 62
            }
          ]
        }
      }
    ],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "ibAssetNum",
        "label": "资产编号"
      },
      {
        "key": "serialNum",
        "label": "序列号"
      },
      {
        "key": "manufacture",
        "label": "品牌"
      },
      {
        "key": "ibType",
        "label": "设备型号"
      },
      {
        "key": "systemId",
        "label": "系统编号"
      },
      {
        "key": "name",
        "label": "IB名称"
      },
      {
        "key": "ucmId",
        "label": "ucmId"
      },
      {
        "key": "accountName",
        "label": "accountName"
      }
    ],
    "fields": [
      {
        "key": "合同",
        "label": "合同",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "合同",
        "label": "合同",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "hc-mvs-frontend-pc::src/pages/FromEpopReadOnly#0",
        "ibAssetNum": "资产-5216",
        "serialNum": "277",
        "manufacture": "品牌-97",
        "ibType": "设备型号-47",
        "systemId": "系统-8623",
        "name": "示例用户 B",
        "ucmId": "ucmId-22",
        "accountName": "示例用户 C",
        "services": "服务-52"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/FromEpopReadOnly#1",
        "ibAssetNum": "资产-4995",
        "serialNum": "748",
        "manufacture": "品牌-12",
        "ibType": "设备型号-28",
        "systemId": "系统-6915",
        "name": "示例用户 A",
        "ucmId": "ucmId-95",
        "accountName": "示例用户 A",
        "services": "服务-35"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/FromEpopReadOnly#2",
        "ibAssetNum": "资产-2070",
        "serialNum": "595",
        "manufacture": "品牌-41",
        "ibType": "设备型号-17",
        "systemId": "系统-5188",
        "name": "示例用户 C",
        "ucmId": "ucmId-66",
        "accountName": "示例用户 A",
        "services": "服务-56"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/FromEpopReadOnly#3",
        "ibAssetNum": "资产-5982",
        "serialNum": "382",
        "manufacture": "品牌-62",
        "ibType": "设备型号-48",
        "systemId": "系统-8561",
        "name": "示例用户 A",
        "ucmId": "ucmId-67",
        "accountName": "示例用户 C",
        "services": "服务-51"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/FromEpopReadOnly#4",
        "ibAssetNum": "资产-2675",
        "serialNum": "517",
        "manufacture": "品牌-51",
        "ibType": "设备型号-79",
        "systemId": "系统-3344",
        "name": "示例用户 C",
        "ucmId": "ucmId-36",
        "accountName": "示例用户 C",
        "services": "服务-46"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/FromEpopReadOnly#5",
        "ibAssetNum": "资产-8912",
        "serialNum": "148",
        "manufacture": "品牌-70",
        "ibType": "设备型号-12",
        "systemId": "系统-9732",
        "name": "示例用户 C",
        "ucmId": "ucmId-47",
        "accountName": "示例用户 A",
        "services": "服务-35"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/FromEpopReadOnly#6",
        "ibAssetNum": "资产-8128",
        "serialNum": "707",
        "manufacture": "品牌-73",
        "ibType": "设备型号-53",
        "systemId": "系统-4798",
        "name": "示例用户 C",
        "ucmId": "ucmId-72",
        "accountName": "示例用户 B",
        "services": "服务-98"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/FromEpopReadOnly#7",
        "ibAssetNum": "资产-7799",
        "serialNum": "758",
        "manufacture": "品牌-74",
        "ibType": "设备型号-38",
        "systemId": "系统-4077",
        "name": "示例用户 B",
        "ucmId": "ucmId-69",
        "accountName": "示例用户 B",
        "services": "服务-55"
      }
    ],
    "profile": {
      "exports": [
        "Summarize",
        "FromEpopReadOnly",
        "SummarizeAccount",
        "default"
      ],
      "imports": [
        "react",
        "antd",
        "@ant-design/pro-components",
        "umi"
      ],
      "elements": [
        "Item",
        "Array",
        "PageContainer",
        "Space",
        "Card",
        "Summarize",
        "SummarizeAccount",
        "Tag"
      ],
      "props": [
        "summarizeData"
      ],
      "state": [
        "dataSource",
        "currentContract",
        "contractOptions",
        "summarizeData",
        "summarizeDataAccount",
        "emId"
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
        "file": "src/pages/FromEpopReadOnly/components/Summarize/index.tsx",
        "lines": 101
      },
      {
        "file": "src/pages/FromEpopReadOnly/index.tsx",
        "lines": 89
      },
      {
        "file": "src/pages/FromEpopReadOnly/components/SummarizeAccount/index.tsx",
        "lines": 62
      }
    ],
    "confidence": 0.65
  },
  {
    "key": "hc-mvs-frontend-pc::src/pages/IB",
    "label": "IB",
    "name": "src/pages/IB",
    "page": {
      "path": "/ib",
      "rawPath": "/ib",
      "name": "IB",
      "kind": "other",
      "dir": "src/pages/IB",
      "from": "route",
      "content": null
    },
    "modules": [
      {
        "name": "IB",
        "label": "IB",
        "dir": "src/pages/IB",
        "type": "功能目录",
        "file": "src/pages/IB/AssetList/index.tsx",
        "lines": 143,
        "fileCount": 7,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 10,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "AssetList",
            "AssetDetail",
            "BaseFieldForm",
            "default"
          ],
          "imports": [
            "react",
            "umi",
            "antd",
            "@ant-design/pro-components",
            "@umijs/max",
            "lodash",
            "moment",
            "tree-tool"
          ],
          "elements": [
            "TableParams",
            "Contract",
            "WorkOrder",
            "Plan",
            "Person",
            "Attachment",
            "Info",
            "Comments",
            "HistoryRecord",
            "Services",
            "PageContainer",
            "Follow",
            "BaseFieldForm",
            "Card",
            "Skeleton",
            "FormBuilder",
            "ProColumns",
            "Spin",
            "ProTable"
          ],
          "props": [
            "fields",
            "id",
            "handleRefresh",
            "initialValues",
            "style",
            "originValue"
          ],
          "state": [
            "dataSource",
            "columns",
            "total",
            "selectedRowKeys",
            "detail",
            "field",
            "activeTabKey",
            "text"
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
              "file": "src/pages/IB/AssetDetail/HistoryRecord.tsx",
              "lines": 255
            },
            {
              "file": "src/pages/IB/AssetList/index.tsx",
              "lines": 143
            },
            {
              "file": "src/pages/IB/AssetDetail/index.tsx",
              "lines": 125
            },
            {
              "file": "src/pages/IB/AssetDetail/BaseFieldForm.tsx",
              "lines": 92
            },
            {
              "file": "src/pages/IB/AssetDetail/Services.tsx",
              "lines": 77
            },
            {
              "file": "src/pages/IB/AssetDetail/Contract.tsx",
              "lines": 74
            },
            {
              "file": "src/pages/IB/AssetDetail/Person.tsx",
              "lines": 67
            },
            {
              "file": "src/pages/IB/AssetDetail/Info.tsx",
              "lines": 54
            },
            {
              "file": "src/pages/IB/AssetDetail/Follow.tsx",
              "lines": 46
            },
            {
              "file": "src/pages/IB/AssetDetail/attachment.tsx",
              "lines": 11
            },
            {
              "file": "src/pages/IB/AssetDetail/comments.tsx",
              "lines": 11
            },
            {
              "file": "src/pages/IB/AssetDetail/Plan.tsx",
              "lines": 4
            },
            {
              "file": "src/pages/IB/AssetDetail/WorkOrder.tsx",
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
        "key": "fields",
        "label": "fields字段"
      },
      {
        "key": "initialValues",
        "label": "initial Values字段"
      },
      {
        "key": "id",
        "label": "ID"
      },
      {
        "key": "style",
        "label": "style字段"
      },
      {
        "key": "inputType",
        "label": "input 类型"
      },
      {
        "key": "selectType",
        "label": "select 类型"
      },
      {
        "key": "selectKey",
        "label": "select 键值"
      },
      {
        "key": "labelName",
        "label": "标签 名称"
      }
    ],
    "fields": [
      {
        "key": "fields",
        "label": "fields字段",
        "type": "input"
      },
      {
        "key": "initialValues",
        "label": "initial Values字段",
        "type": "input"
      },
      {
        "key": "id",
        "label": "ID",
        "type": "input"
      },
      {
        "key": "style",
        "label": "style字段",
        "type": "input"
      },
      {
        "key": "inputType",
        "label": "input 类型",
        "type": "input"
      },
      {
        "key": "selectType",
        "label": "select 类型",
        "type": "input"
      },
      {
        "key": "selectKey",
        "label": "select 键值",
        "type": "input"
      },
      {
        "key": "labelName",
        "label": "标签 名称",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "fields",
        "label": "fields字段",
        "type": "input"
      },
      {
        "key": "initialValues",
        "label": "initial Values字段",
        "type": "input"
      },
      {
        "key": "id",
        "label": "ID",
        "type": "input"
      },
      {
        "key": "style",
        "label": "style字段",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "hc-mvs-frontend-pc::src/pages/IB#0",
        "fields": "fields字段-74",
        "initialValues": "318",
        "id": "ID-9076",
        "style": "style字段-10",
        "inputType": "input 类型-47",
        "selectType": "select 类型-53",
        "selectKey": "select 键值-14",
        "labelName": "示例用户 B",
        "fieldItem": "field Item字段-78",
        "originValue": "513"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/IB#1",
        "fields": "fields字段-27",
        "initialValues": "211",
        "id": "ID-7907",
        "style": "style字段-41",
        "inputType": "input 类型-68",
        "selectType": "select 类型-88",
        "selectKey": "select 键值-73",
        "labelName": "示例用户 B",
        "fieldItem": "field Item字段-57",
        "originValue": "308"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/IB#2",
        "fields": "fields字段-90",
        "initialValues": "644",
        "id": "ID-9903",
        "style": "style字段-26",
        "inputType": "input 类型-69",
        "selectType": "select 类型-45",
        "selectKey": "select 键值-62",
        "labelName": "示例用户 A",
        "fieldItem": "field Item字段-24",
        "originValue": "895"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/IB#3",
        "fields": "fields字段-55",
        "initialValues": "345",
        "id": "ID-6253",
        "style": "style字段-41",
        "inputType": "input 类型-88",
        "selectType": "select 类型-82",
        "selectKey": "select 键值-57",
        "labelName": "示例用户 C",
        "fieldItem": "field Item字段-89",
        "originValue": "730"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/IB#4",
        "fields": "fields字段-52",
        "initialValues": "302",
        "id": "ID-9041",
        "style": "style字段-62",
        "inputType": "input 类型-97",
        "selectType": "select 类型-79",
        "selectKey": "select 键值-22",
        "labelName": "示例用户 C",
        "fieldItem": "field Item字段-76",
        "originValue": "645"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/IB#5",
        "fields": "fields字段-29",
        "initialValues": "627",
        "id": "ID-4365",
        "style": "style字段-59",
        "inputType": "input 类型-20",
        "selectType": "select 类型-90",
        "selectKey": "select 键值-55",
        "labelName": "示例用户 B",
        "fieldItem": "field Item字段-41",
        "originValue": "772"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/IB#6",
        "fields": "fields字段-32",
        "initialValues": "144",
        "id": "ID-2403",
        "style": "style字段-80",
        "inputType": "input 类型-41",
        "selectType": "select 类型-55",
        "selectKey": "select 键值-26",
        "labelName": "示例用户 A",
        "fieldItem": "field Item字段-58",
        "originValue": "659"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/IB#7",
        "fields": "fields字段-79",
        "initialValues": "629",
        "id": "ID-1684",
        "style": "style字段-83",
        "inputType": "input 类型-92",
        "selectType": "select 类型-92",
        "selectKey": "select 键值-79",
        "labelName": "示例用户 B",
        "fieldItem": "field Item字段-93",
        "originValue": "42"
      }
    ],
    "profile": {
      "exports": [
        "AssetList",
        "AssetDetail",
        "BaseFieldForm",
        "default"
      ],
      "imports": [
        "react",
        "umi",
        "antd",
        "@ant-design/pro-components",
        "@umijs/max",
        "lodash",
        "moment",
        "tree-tool"
      ],
      "elements": [
        "TableParams",
        "Contract",
        "WorkOrder",
        "Plan",
        "Person",
        "Attachment",
        "Info",
        "Comments",
        "HistoryRecord",
        "Services",
        "PageContainer",
        "Follow",
        "BaseFieldForm",
        "Card",
        "Skeleton",
        "FormBuilder",
        "ProColumns",
        "Spin",
        "ProTable"
      ],
      "props": [
        "fields",
        "id",
        "handleRefresh",
        "initialValues",
        "style",
        "originValue"
      ],
      "state": [
        "dataSource",
        "columns",
        "total",
        "selectedRowKeys",
        "detail",
        "field",
        "activeTabKey",
        "text"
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
        "file": "src/pages/IB/AssetDetail/HistoryRecord.tsx",
        "lines": 255
      },
      {
        "file": "src/pages/IB/AssetList/index.tsx",
        "lines": 143
      },
      {
        "file": "src/pages/IB/AssetDetail/index.tsx",
        "lines": 125
      },
      {
        "file": "src/pages/IB/AssetDetail/BaseFieldForm.tsx",
        "lines": 92
      },
      {
        "file": "src/pages/IB/AssetDetail/Services.tsx",
        "lines": 77
      },
      {
        "file": "src/pages/IB/AssetDetail/Contract.tsx",
        "lines": 74
      },
      {
        "file": "src/pages/IB/AssetDetail/Person.tsx",
        "lines": 67
      },
      {
        "file": "src/pages/IB/AssetDetail/Info.tsx",
        "lines": 54
      },
      {
        "file": "src/pages/IB/AssetDetail/Follow.tsx",
        "lines": 46
      },
      {
        "file": "src/pages/IB/AssetDetail/attachment.tsx",
        "lines": 11
      },
      {
        "file": "src/pages/IB/AssetDetail/comments.tsx",
        "lines": 11
      },
      {
        "file": "src/pages/IB/AssetDetail/Plan.tsx",
        "lines": 4
      },
      {
        "file": "src/pages/IB/AssetDetail/WorkOrder.tsx",
        "lines": 4
      }
    ],
    "confidence": 0.35
  },
  {
    "key": "hc-mvs-frontend-pc::src/pages/Contract",
    "label": "Contract",
    "name": "src/pages/Contract",
    "page": {
      "path": "/contract",
      "rawPath": "/contract",
      "name": "Contract",
      "kind": "other",
      "dir": "src/pages/Contract",
      "from": "route",
      "content": null
    },
    "modules": [
      {
        "name": "Contract",
        "label": "Contract",
        "dir": "src/pages/Contract",
        "type": "功能目录",
        "file": "src/pages/Contract/index.tsx",
        "lines": 257,
        "fileCount": 7,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 7,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "BaseFieldForm",
            "default"
          ],
          "imports": [
            "react",
            "umi",
            "@umijs/max",
            "@ant-design/pro-components",
            "antd"
          ],
          "elements": [
            "TableParams",
            "ProColumns",
            "IDetail",
            "AssetIB",
            "Services",
            "Epop",
            "Person",
            "Comments",
            "Attachment",
            "PageContainer",
            "BaseFieldForm",
            "Card",
            "Skeleton",
            "FormBuilder",
            "Spin",
            "ProTable",
            "ExpendRow",
            "Popover",
            "IdServiceDesc",
            "IProps",
            "Space",
            "EachService"
          ],
          "props": [
            "fields",
            "initialValues",
            "style",
            "id",
            "contractServices",
            "accountId"
          ],
          "state": [
            "openUpdateModal",
            "openChanceModal",
            "actionType",
            "currentRecord",
            "total",
            "dataSource",
            "columns",
            "selectedRowKeys",
            "activeTabKey",
            "detail",
            "field",
            "summarizeData"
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
              "file": "src/pages/Contract/index.tsx",
              "lines": 257
            },
            {
              "file": "src/pages/Contract/Detail/index.tsx",
              "lines": 121
            },
            {
              "file": "src/pages/Contract/Detail/epop.tsx",
              "lines": 101
            },
            {
              "file": "src/pages/Contract/Detail/assetIB.tsx",
              "lines": 99
            },
            {
              "file": "src/pages/Contract/Detail/services.tsx",
              "lines": 93
            },
            {
              "file": "src/pages/Contract/Detail/person.tsx",
              "lines": 76
            },
            {
              "file": "src/pages/Contract/Detail/BaseFieldForm.tsx",
              "lines": 46
            },
            {
              "file": "src/pages/Contract/Detail/comments.tsx",
              "lines": 15
            },
            {
              "file": "src/pages/Contract/Detail/attachment.tsx",
              "lines": 13
            },
            {
              "file": "src/pages/Contract/Detail/index.less",
              "lines": 4
            },
            {
              "file": "src/pages/Contract/Detail/workOrder.tsx",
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
        "key": "name",
        "label": "名称"
      },
      {
        "key": "contractServices",
        "label": "contract Services字段"
      },
      {
        "key": "accountId",
        "label": "account ID字段"
      },
      {
        "key": "fields",
        "label": "fields字段"
      },
      {
        "key": "initialValues",
        "label": "initial Values字段"
      },
      {
        "key": "id",
        "label": "ID"
      },
      {
        "key": "style",
        "label": "style字段"
      }
    ],
    "fields": [
      {
        "key": "name",
        "label": "名称",
        "type": "input"
      },
      {
        "key": "contractServices",
        "label": "contract Services字段",
        "type": "input"
      },
      {
        "key": "accountId",
        "label": "account ID字段",
        "type": "input"
      },
      {
        "key": "fields",
        "label": "fields字段",
        "type": "input"
      },
      {
        "key": "initialValues",
        "label": "initial Values字段",
        "type": "input"
      },
      {
        "key": "id",
        "label": "ID",
        "type": "input"
      },
      {
        "key": "style",
        "label": "style字段",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "name",
        "label": "名称",
        "type": "input"
      },
      {
        "key": "contractServices",
        "label": "contract Services字段",
        "type": "input"
      },
      {
        "key": "accountId",
        "label": "account ID字段",
        "type": "input"
      },
      {
        "key": "fields",
        "label": "fields字段",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "hc-mvs-frontend-pc::src/pages/Contract#0",
        "name": "示例用户 A",
        "contractServices": "contract Services字段-40",
        "accountId": "721",
        "fields": "fields字段-75",
        "initialValues": "509",
        "id": "ID-5677",
        "style": "style字段-45"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/Contract#1",
        "name": "示例用户 B",
        "contractServices": "contract Services字段-95",
        "accountId": "980",
        "fields": "fields字段-30",
        "initialValues": "268",
        "id": "ID-5084",
        "style": "style字段-14"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/Contract#2",
        "name": "示例用户 B",
        "contractServices": "contract Services字段-90",
        "accountId": "159",
        "fields": "fields字段-37",
        "initialValues": "523",
        "id": "ID-1152",
        "style": "style字段-69"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/Contract#3",
        "name": "示例用户 A",
        "contractServices": "contract Services字段-93",
        "accountId": "466",
        "fields": "fields字段-64",
        "initialValues": "754",
        "id": "ID-9277",
        "style": "style字段-56"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/Contract#4",
        "name": "示例用户 C",
        "contractServices": "contract Services字段-88",
        "accountId": "369",
        "fields": "fields字段-87",
        "initialValues": "881",
        "id": "ID-8000",
        "style": "style字段-29"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/Contract#5",
        "name": "示例用户 C",
        "contractServices": "contract Services字段-77",
        "accountId": "740",
        "fields": "fields字段-26",
        "initialValues": "180",
        "id": "ID-6783",
        "style": "style字段-32"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/Contract#6",
        "name": "示例用户 B",
        "contractServices": "contract Services字段-30",
        "accountId": "603",
        "fields": "fields字段-93",
        "initialValues": "971",
        "id": "ID-8745",
        "style": "style字段-57"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/Contract#7",
        "name": "示例用户 B",
        "contractServices": "contract Services字段-37",
        "accountId": "178",
        "fields": "fields字段-60",
        "initialValues": "154",
        "id": "ID-4222",
        "style": "style字段-48"
      }
    ],
    "profile": {
      "exports": [
        "BaseFieldForm",
        "default"
      ],
      "imports": [
        "react",
        "umi",
        "@umijs/max",
        "@ant-design/pro-components",
        "antd"
      ],
      "elements": [
        "TableParams",
        "ProColumns",
        "IDetail",
        "AssetIB",
        "Services",
        "Epop",
        "Person",
        "Comments",
        "Attachment",
        "PageContainer",
        "BaseFieldForm",
        "Card",
        "Skeleton",
        "FormBuilder",
        "Spin",
        "ProTable",
        "ExpendRow",
        "Popover",
        "IdServiceDesc",
        "IProps",
        "Space",
        "EachService"
      ],
      "props": [
        "fields",
        "initialValues",
        "style",
        "id",
        "contractServices",
        "accountId"
      ],
      "state": [
        "openUpdateModal",
        "openChanceModal",
        "actionType",
        "currentRecord",
        "total",
        "dataSource",
        "columns",
        "selectedRowKeys",
        "activeTabKey",
        "detail",
        "field",
        "summarizeData"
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
        "file": "src/pages/Contract/index.tsx",
        "lines": 257
      },
      {
        "file": "src/pages/Contract/Detail/index.tsx",
        "lines": 121
      },
      {
        "file": "src/pages/Contract/Detail/epop.tsx",
        "lines": 101
      },
      {
        "file": "src/pages/Contract/Detail/assetIB.tsx",
        "lines": 99
      },
      {
        "file": "src/pages/Contract/Detail/services.tsx",
        "lines": 93
      },
      {
        "file": "src/pages/Contract/Detail/person.tsx",
        "lines": 76
      },
      {
        "file": "src/pages/Contract/Detail/BaseFieldForm.tsx",
        "lines": 46
      },
      {
        "file": "src/pages/Contract/Detail/comments.tsx",
        "lines": 15
      },
      {
        "file": "src/pages/Contract/Detail/attachment.tsx",
        "lines": 13
      },
      {
        "file": "src/pages/Contract/Detail/index.less",
        "lines": 4
      },
      {
        "file": "src/pages/Contract/Detail/workOrder.tsx",
        "lines": 0
      }
    ],
    "confidence": 0.35
  },
  {
    "key": "hc-mvs-frontend-pc::src/pages/ContractEpopApproval",
    "label": "ContractEpopApproval",
    "name": "src/pages/ContractEpopApproval",
    "page": {
      "path": "/contract/epop",
      "rawPath": "/contract/epop",
      "name": "ContractEpopApproval",
      "kind": "other",
      "dir": "src/pages/ContractEpopApproval",
      "from": "route",
      "content": {
        "labels": [],
        "stateKeys": [],
        "actions": [],
        "enums": [],
        "actionFns": [],
        "components": [
          {
            "name": "SuperSearch",
            "from": "./components/SuperSearch"
          },
          {
            "name": "ExpendRow",
            "from": "./components/ExpendRow"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "ContractEpopApproval",
        "label": "ContractEpopApproval",
        "dir": "src/pages/ContractEpopApproval",
        "type": "功能目录",
        "file": "src/pages/ContractEpopApproval/index.tsx",
        "lines": 156,
        "fileCount": 4,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 6,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Summarize",
            "ExpendRow",
            "SuperSearch",
            "default"
          ],
          "imports": [
            "react",
            "@ant-design/pro-components",
            "antd",
            "@ant-design/icons"
          ],
          "elements": [
            "TableParams",
            "ProColumns",
            "Space",
            "Item",
            "Popover",
            "IdServiceDesc",
            "Card",
            "RenderPanelFormMvs",
            "Summarize",
            "Search",
            "Tooltip",
            "InfoCircleOutlined"
          ],
          "props": [
            "colKey",
            "summarizeData",
            "record",
            "onSearch"
          ],
          "state": [
            "total",
            "dataSource",
            "queryStr",
            "columns",
            "currentRecord",
            "openUpdateModal",
            "detail",
            "summarizeData",
            "summarizeDataAccount"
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
              "file": "src/pages/ContractEpopApproval/index.tsx",
              "lines": 156
            },
            {
              "file": "src/pages/ContractEpopApproval/components/ExpendRow/index.tsx",
              "lines": 62
            },
            {
              "file": "src/pages/ContractEpopApproval/components/SuperSearch/index.tsx",
              "lines": 23
            }
          ]
        }
      }
    ],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "assetNo",
        "label": "资产编号"
      },
      {
        "key": "serialNum",
        "label": "序列号"
      },
      {
        "key": "ibType",
        "label": "设备型号"
      },
      {
        "key": "systemID",
        "label": "系统编号"
      },
      {
        "key": "assetName",
        "label": "IB名称"
      },
      {
        "key": "services",
        "label": "服务"
      }
    ],
    "fields": [
      {
        "key": "assetNo",
        "label": "资产编号",
        "type": "input"
      },
      {
        "key": "serialNum",
        "label": "序列号",
        "type": "input"
      },
      {
        "key": "ibType",
        "label": "设备型号",
        "type": "input"
      },
      {
        "key": "systemID",
        "label": "系统编号",
        "type": "input"
      },
      {
        "key": "assetName",
        "label": "IB名称",
        "type": "input"
      },
      {
        "key": "services",
        "label": "服务",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "assetNo",
        "label": "资产编号",
        "type": "input"
      },
      {
        "key": "serialNum",
        "label": "序列号",
        "type": "input"
      },
      {
        "key": "ibType",
        "label": "设备型号",
        "type": "input"
      },
      {
        "key": "systemID",
        "label": "系统编号",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "hc-mvs-frontend-pc::src/pages/ContractEpopApproval#0",
        "assetNo": "资产-8780",
        "serialNum": "248",
        "ibType": "设备型号-64",
        "systemID": "系统-1415",
        "assetName": "示例用户 A",
        "services": "服务-41"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/ContractEpopApproval#1",
        "assetNo": "资产-3788",
        "serialNum": "209",
        "ibType": "设备型号-23",
        "systemID": "系统-8280",
        "assetName": "示例用户 B",
        "services": "服务-14"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/ContractEpopApproval#2",
        "assetNo": "资产-8169",
        "serialNum": "614",
        "ibType": "设备型号-98",
        "systemID": "系统-7770",
        "assetName": "示例用户 A",
        "services": "服务-41"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/ContractEpopApproval#3",
        "assetNo": "资产-7615",
        "serialNum": "911",
        "ibType": "设备型号-23",
        "systemID": "系统-9087",
        "assetName": "示例用户 B",
        "services": "服务-92"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/ContractEpopApproval#4",
        "assetNo": "资产-6953",
        "serialNum": "68",
        "ibType": "设备型号-10",
        "systemID": "系统-8449",
        "assetName": "示例用户 C",
        "services": "服务-85"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/ContractEpopApproval#5",
        "assetNo": "资产-3429",
        "serialNum": "653",
        "ibType": "设备型号-11",
        "systemID": "系统-4367",
        "assetName": "示例用户 A",
        "services": "服务-98"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/ContractEpopApproval#6",
        "assetNo": "资产-6971",
        "serialNum": "570",
        "ibType": "设备型号-94",
        "systemID": "系统-5908",
        "assetName": "示例用户 B",
        "services": "服务-11"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/ContractEpopApproval#7",
        "assetNo": "资产-2279",
        "serialNum": "715",
        "ibType": "设备型号-29",
        "systemID": "系统-4999",
        "assetName": "示例用户 C",
        "services": "服务-44"
      }
    ],
    "profile": {
      "exports": [
        "Summarize",
        "ExpendRow",
        "SuperSearch",
        "default"
      ],
      "imports": [
        "react",
        "@ant-design/pro-components",
        "antd",
        "@ant-design/icons"
      ],
      "elements": [
        "TableParams",
        "ProColumns",
        "Space",
        "Item",
        "Popover",
        "IdServiceDesc",
        "Card",
        "RenderPanelFormMvs",
        "Summarize",
        "Search",
        "Tooltip",
        "InfoCircleOutlined"
      ],
      "props": [
        "colKey",
        "summarizeData",
        "record",
        "onSearch"
      ],
      "state": [
        "total",
        "dataSource",
        "queryStr",
        "columns",
        "currentRecord",
        "openUpdateModal",
        "detail",
        "summarizeData",
        "summarizeDataAccount"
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
        "file": "src/pages/ContractEpopApproval/index.tsx",
        "lines": 156
      },
      {
        "file": "src/pages/ContractEpopApproval/components/ExpendRow/index.tsx",
        "lines": 62
      },
      {
        "file": "src/pages/ContractEpopApproval/components/SuperSearch/index.tsx",
        "lines": 23
      }
    ],
    "confidence": 0.35
  },
  {
    "key": "hc-mvs-frontend-pc::src/pages/ContractUpdate",
    "label": "ContractUpdate",
    "name": "src/pages/ContractUpdate",
    "page": {
      "path": "/contractUpdate",
      "rawPath": "/contractUpdate",
      "name": "ContractUpdate",
      "kind": "other",
      "dir": "src/pages/ContractUpdate",
      "from": "route",
      "content": {
        "labels": [],
        "stateKeys": [],
        "actions": [],
        "enums": [],
        "actionFns": [],
        "components": [
          {
            "name": "SelectCurrentAccount",
            "from": "./components/SelectCurrentAccount"
          },
          {
            "name": "SelectCurrentOwner",
            "from": "./components/SelectCurrentOwner"
          },
          {
            "name": "RelateAccount",
            "from": "./components/RelateAccount"
          },
          {
            "name": "ServiceCard",
            "from": "./components/ServiceCard"
          },
          {
            "name": "Summarize",
            "from": "./components/Summarize"
          },
          {
            "name": "SummarizeAccount",
            "from": "./components/SummarizeAccount"
          },
          {
            "name": "DragSort",
            "from": "./components/DragSort"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "ContractUpdate",
        "label": "ContractUpdate",
        "dir": "src/pages/ContractUpdate",
        "type": "功能目录",
        "file": "src/pages/ContractUpdate/components/ServiceCard/components/EachService/index.tsx",
        "lines": 621,
        "fileCount": 7,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.65,
        "columnCount": 3,
        "fieldCount": 2,
        "profile": {
          "exports": [
            "addItems",
            "ContractUpdate",
            "Summarize",
            "ServiceCard",
            "SummarizeAccount",
            "default",
            "canBeAdd"
          ],
          "imports": [
            "react",
            "umi",
            "antd",
            "@ant-design/pro-components",
            "lodash",
            "@umijs/max",
            "uuid"
          ],
          "elements": [
            "ServiceData",
            "OtherAccount",
            "CheckboxValueType",
            "IProps",
            "RenderPanelFormMvs"
          ],
          "props": [
            "actionType",
            "assetTableColKey",
            "summarizeData",
            "onDelByRowKey",
            "contractServicesValue",
            "onChange",
            "value",
            "config",
            "content"
          ],
          "state": [
            "eachParamForm",
            "eachOptionParamForm",
            "initAccount",
            "initOwner",
            "accountId",
            "summarizeData",
            "summarizeDataAccount",
            "showSort",
            "currentEdit",
            "serviceInfo",
            "reSelectRowKey",
            "columns",
            "getBy",
            "showAdd",
            "showEditService",
            "canEditService",
            "dataSource",
            "showSelectService"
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
              "file": "src/pages/ContractUpdate/mockData.js",
              "lines": 2592
            },
            {
              "file": "src/pages/ContractUpdate/index.tsx",
              "lines": 564
            },
            {
              "file": "src/pages/ContractUpdate/components/Summarize/index.tsx",
              "lines": 293
            },
            {
              "file": "src/pages/ContractUpdate/components/ServiceCard/index.tsx",
              "lines": 285
            },
            {
              "file": "src/pages/ContractUpdate/components/SummarizeAccount/index.tsx",
              "lines": 252
            },
            {
              "file": "src/pages/ContractUpdate/components/AddByAccount.tsx",
              "lines": 210
            },
            {
              "file": "src/pages/ContractUpdate/components/Summarize/AddStepModal.tsx",
              "lines": 199
            },
            {
              "file": "src/pages/ContractUpdate/components/SelectCurrentOwner.tsx",
              "lines": 151
            },
            {
              "file": "src/pages/ContractUpdate/components/AccountChildSelect.tsx",
              "lines": 147
            },
            {
              "file": "src/pages/ContractUpdate/components/SelectCurrentAccount.tsx",
              "lines": 140
            },
            {
              "file": "src/pages/ContractUpdate/components/SelectService.tsx",
              "lines": 137
            },
            {
              "file": "src/pages/ContractUpdate/components/SummarizeAccount/AddStepModal.tsx",
              "lines": 129
            },
            {
              "file": "src/pages/ContractUpdate/components/AddBySystemId.tsx",
              "lines": 124
            },
            {
              "file": "src/pages/ContractUpdate/components/AddByNoneGE.tsx",
              "lines": 105
            },
            {
              "file": "src/pages/ContractUpdate/components/AddAccount.tsx",
              "lines": 93
            },
            {
              "file": "src/pages/ContractUpdate/components/DragSort/Card.tsx",
              "lines": 76
            },
            {
              "file": "src/pages/ContractUpdate/components/AddByNoneGEForm.tsx",
              "lines": 75
            },
            {
              "file": "src/pages/ContractUpdate/components/AddByExcel.tsx",
              "lines": 74
            },
            {
              "file": "src/pages/ContractUpdate/components/IdServiceDesc/index.tsx",
              "lines": 59
            },
            {
              "file": "src/pages/ContractUpdate/tools/index.ts",
              "lines": 53
            },
            {
              "file": "src/pages/ContractUpdate/components/AddByAlready.tsx",
              "lines": 41
            },
            {
              "file": "src/pages/ContractUpdate/components/DragSort/Container.tsx",
              "lines": 40
            },
            {
              "file": "src/pages/ContractUpdate/components/DragSort/index.tsx",
              "lines": 17
            },
            {
              "file": "src/pages/ContractUpdate/components/RelateAccount/index.tsx",
              "lines": 14
            },
            {
              "file": "src/pages/ContractUpdate/components/IdServiceDesc/index.less",
              "lines": 12
            },
            {
              "file": "src/pages/ContractUpdate/components/DragSort/ItemTypes.js",
              "lines": 4
            }
          ]
        }
      },
      {
        "name": "AccountChildSelect",
        "label": "用户 / 账号",
        "dir": "src/pages/ContractUpdate/components/AccountChildSelect.tsx",
        "type": "自研组件",
        "file": "src/pages/ContractUpdate/components/AccountChildSelect.tsx",
        "lines": 147,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.45,
        "columnCount": 2,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "react",
            "antd",
            "lodash"
          ],
          "elements": [
            "ServiceData",
            "OtherAccount",
            "IProps"
          ],
          "props": [
            "accountId",
            "onChange",
            "contractServicesValue",
            "auxAccountIds"
          ],
          "state": [
            "accountChildList",
            "hospitalLevelAccount",
            "relateAccountIds",
            "options",
            "valueGroup"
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
        "name": "AddAccount",
        "label": "用户 / 账号",
        "dir": "src/pages/ContractUpdate/components/AddAccount.tsx",
        "type": "自研组件",
        "file": "src/pages/ContractUpdate/components/AddAccount.tsx",
        "lines": 93,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "AddAccount",
            "default"
          ],
          "imports": [
            "react",
            "antd",
            "@ant-design/pro-components"
          ],
          "elements": [
            "ProColumns",
            "TableParams"
          ],
          "props": [
            "accountId",
            "onOk"
          ],
          "state": [
            "total",
            "columns",
            "dataSource"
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
        "name": "AddByAccount",
        "label": "用户 / 账号",
        "dir": "src/pages/ContractUpdate/components/AddByAccount.tsx",
        "type": "自研组件",
        "file": "src/pages/ContractUpdate/components/AddByAccount.tsx",
        "lines": 210,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "AddByAccount",
            "default"
          ],
          "imports": [
            "react",
            "antd",
            "@ant-design/pro-components"
          ],
          "elements": [
            "OtherAccount",
            "TableParams"
          ],
          "props": [
            "accountId"
          ],
          "state": [
            "dataSource",
            "total",
            "columns",
            "selectAccount",
            "activeTab"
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
        "name": "AddByAlready",
        "label": "AddByAlready",
        "dir": "src/pages/ContractUpdate/components/AddByAlready.tsx",
        "type": "自研组件",
        "file": "src/pages/ContractUpdate/components/AddByAlready.tsx",
        "lines": 41,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "AddByAlready",
            "default"
          ],
          "imports": [
            "react",
            "@ant-design/pro-components"
          ],
          "elements": [
            "ProTable"
          ],
          "props": [
            "columnsConfigKey",
            "onOk",
            "dataSource",
            "rowKey"
          ],
          "state": [
            "dataSource"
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
        "name": "AddByExcel",
        "label": "AddByExcel",
        "dir": "src/pages/ContractUpdate/components/AddByExcel.tsx",
        "type": "自研组件",
        "file": "src/pages/ContractUpdate/components/AddByExcel.tsx",
        "lines": 74,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 6,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "AddByExcel",
            "default"
          ],
          "imports": [
            "react",
            "@ant-design/pro-components"
          ],
          "elements": [
            "AttrColItem",
            "ProTable",
            "DownloadTemplateButton"
          ],
          "props": [
            "onChange"
          ],
          "state": [
            "dataSource",
            "nameKeyMap"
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
        "name": "AddByNoneGE",
        "label": "AddByNoneGE",
        "dir": "src/pages/ContractUpdate/components/AddByNoneGE.tsx",
        "type": "自研组件",
        "file": "src/pages/ContractUpdate/components/AddByNoneGE.tsx",
        "lines": 105,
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
            "OtherAccount",
            "IProps",
            "IAcountOptionItem"
          ],
          "props": [
            "open",
            "accountId",
            "onCancel",
            "onOk",
            "contractServicesValue",
            "auxAccountIds"
          ],
          "state": [
            "saveLoading",
            "selectedAccount"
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
        "name": "AddByNoneGEForm",
        "label": "表单",
        "dir": "src/pages/ContractUpdate/components/AddByNoneGEForm.tsx",
        "type": "自研组件",
        "file": "src/pages/ContractUpdate/components/AddByNoneGEForm.tsx",
        "lines": 75,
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
            "antd"
          ],
          "elements": [
            "OtherAccount",
            "IProps",
            "Skeleton"
          ],
          "props": [
            "accountId",
            "form",
            "accountChange",
            "contractServicesValue",
            "auxAccountIds"
          ],
          "state": [
            "fields"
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
        "name": "AddBySystemId",
        "label": "AddBySystemId",
        "dir": "src/pages/ContractUpdate/components/AddBySystemId.tsx",
        "type": "自研组件",
        "file": "src/pages/ContractUpdate/components/AddBySystemId.tsx",
        "lines": 124,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "AddBySystemId",
            "default"
          ],
          "imports": [
            "react",
            "antd",
            "@ant-design/pro-components"
          ],
          "elements": [
            "TableParams"
          ],
          "props": [],
          "state": [
            "systemId",
            "dataSource",
            "total",
            "columns"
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
        "dir": "src/pages/ContractUpdate/components/DragSort/Card.tsx",
        "type": "自研组件",
        "file": "src/pages/ContractUpdate/components/DragSort/Card.tsx",
        "lines": 76,
        "fileCount": 1,
        "empty": "",
        "pattern": "list",
        "patternLabel": "卡片列表",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Card",
            "default"
          ],
          "imports": [
            "react",
            "react-dnd"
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
        "name": "Container",
        "label": "Container",
        "dir": "src/pages/ContractUpdate/components/DragSort/Container.tsx",
        "type": "自研组件",
        "file": "src/pages/ContractUpdate/components/DragSort/Container.tsx",
        "lines": 40,
        "fileCount": 1,
        "empty": "",
        "pattern": "list",
        "patternLabel": "卡片列表",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Container",
            "default"
          ],
          "imports": [
            "immutability-helper",
            "react"
          ],
          "elements": [
            "Array",
            "ServiceData",
            "Card"
          ],
          "props": [
            "onChange",
            "contractServicesValue"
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
        "name": "ItemTypes",
        "label": "ItemTypes",
        "dir": "src/pages/ContractUpdate/components/DragSort/ItemTypes.js",
        "type": "自研组件",
        "file": "src/pages/ContractUpdate/components/DragSort/ItemTypes.js",
        "lines": 4,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "ItemTypes"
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
        "name": "SelectCurrentAccount",
        "label": "用户 / 账号",
        "dir": "src/pages/ContractUpdate/components/SelectCurrentAccount.tsx",
        "type": "自研组件",
        "file": "src/pages/ContractUpdate/components/SelectCurrentAccount.tsx",
        "lines": 140,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.3,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "SelectCurrentAccount",
            "default"
          ],
          "imports": [
            "react",
            "antd",
            "@ant-design/pro-components"
          ],
          "elements": [
            "ProColumns",
            "TableParams"
          ],
          "props": [],
          "state": [
            "showSelectAccount",
            "currentAccount",
            "tempAccount",
            "total",
            "columns",
            "dataSource"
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
        "name": "SelectCurrentOwner",
        "label": "SelectCurrentOwner",
        "dir": "src/pages/ContractUpdate/components/SelectCurrentOwner.tsx",
        "type": "自研组件",
        "file": "src/pages/ContractUpdate/components/SelectCurrentOwner.tsx",
        "lines": 151,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.3,
        "columnCount": 0,
        "fieldCount": 1,
        "profile": {
          "exports": [
            "SelectCurrentOwner",
            "default"
          ],
          "imports": [
            "react",
            "antd",
            "@ant-design/pro-components"
          ],
          "elements": [
            "ProColumns",
            "TableParams"
          ],
          "props": [
            "accountId"
          ],
          "state": [
            "showSelectOwner",
            "currentOwner",
            "tempOwner",
            "total",
            "columns",
            "dataSource"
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
        "name": "SelectService",
        "label": "服务层",
        "dir": "src/pages/ContractUpdate/components/SelectService.tsx",
        "type": "自研组件",
        "file": "src/pages/ContractUpdate/components/SelectService.tsx",
        "lines": 137,
        "fileCount": 1,
        "empty": "",
        "pattern": "list",
        "patternLabel": "卡片列表",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "SelectService",
            "default"
          ],
          "imports": [
            "react",
            "@ant-design/pro-components",
            "antd",
            "lodash"
          ],
          "elements": [
            "ServiceData"
          ],
          "props": [
            "type",
            "contractServicesValue"
          ],
          "state": [
            "listData"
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
        "name": "AddStepModal",
        "label": "AddStepModal",
        "dir": "src/pages/ContractUpdate/components/Summarize/AddStepModal.tsx",
        "type": "自研组件",
        "file": "src/pages/ContractUpdate/components/Summarize/AddStepModal.tsx",
        "lines": 199,
        "fileCount": 1,
        "empty": "",
        "pattern": "list",
        "patternLabel": "卡片列表",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "AddStepModal",
            "default"
          ],
          "imports": [
            "react",
            "antd",
            "lodash"
          ],
          "elements": [
            "ServiceData",
            "OtherAccount",
            "CheckboxValueType",
            "IAcountOptionItem",
            "AddByAccount",
            "AddBySystemId",
            "Card",
            "AddByNoneGEForm"
          ],
          "props": [
            "contractServicesValue",
            "auxAccountIds",
            "accountId"
          ],
          "state": [
            "selectedAsset",
            "selectedServices",
            "selectedAccount"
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
        "key": "columnKey",
        "label": "column 键值"
      },
      {
        "key": "columnName",
        "label": "column 名称"
      },
      {
        "key": "columnWidgetType",
        "label": "column Widget 类型"
      },
      {
        "key": "description",
        "label": "description字段"
      },
      {
        "key": "filterKey",
        "label": "filter 键值"
      },
      {
        "key": "valueMode",
        "label": "value Mode字段"
      }
    ],
    "fields": [
      {
        "key": "ownerId",
        "label": "负责人 ID",
        "type": "input"
      },
      {
        "key": "assetKey",
        "label": "资产 键值",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "ownerId",
        "label": "负责人 ID",
        "type": "input"
      },
      {
        "key": "assetKey",
        "label": "资产 键值",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [
      {
        "label": "院级服务内account"
      },
      {
        "label": "子account"
      },
      {
        "label": "相关account"
      }
    ],
    "rows": [
      {
        "__id": "hc-mvs-frontend-pc::src/pages/ContractUpdate/components/AddByExcel.tsx#0",
        "columnKey": "column 键值-14",
        "columnName": "示例用户 C",
        "columnWidgetType": "column Widget 类型-65",
        "description": "description字段-23",
        "filterKey": "filter 键值-80",
        "valueMode": "16"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/ContractUpdate/components/AddByExcel.tsx#1",
        "columnKey": "column 键值-35",
        "columnName": "示例用户 B",
        "columnWidgetType": "column Widget 类型-72",
        "description": "description字段-84",
        "filterKey": "filter 键值-99",
        "valueMode": "621"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/ContractUpdate/components/AddByExcel.tsx#2",
        "columnKey": "column 键值-66",
        "columnName": "示例用户 A",
        "columnWidgetType": "column Widget 类型-61",
        "description": "description字段-53",
        "filterKey": "filter 键值-34",
        "valueMode": "350"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/ContractUpdate/components/AddByExcel.tsx#3",
        "columnKey": "column 键值-17",
        "columnName": "示例用户 C",
        "columnWidgetType": "column Widget 类型-84",
        "description": "description字段-80",
        "filterKey": "filter 键值-51",
        "valueMode": "595"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/ContractUpdate/components/AddByExcel.tsx#4",
        "columnKey": "column 键值-66",
        "columnName": "示例用户 B",
        "columnWidgetType": "column Widget 类型-85",
        "description": "description字段-45",
        "filterKey": "filter 键值-56",
        "valueMode": "908"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/ContractUpdate/components/AddByExcel.tsx#5",
        "columnKey": "column 键值-19",
        "columnName": "示例用户 B",
        "columnWidgetType": "column Widget 类型-78",
        "description": "description字段-66",
        "filterKey": "filter 键值-59",
        "valueMode": "505"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/ContractUpdate/components/AddByExcel.tsx#6",
        "columnKey": "column 键值-92",
        "columnName": "示例用户 A",
        "columnWidgetType": "column Widget 类型-79",
        "description": "description字段-95",
        "filterKey": "filter 键值-62",
        "valueMode": "298"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/ContractUpdate/components/AddByExcel.tsx#7",
        "columnKey": "column 键值-61",
        "columnName": "示例用户 B",
        "columnWidgetType": "column Widget 类型-26",
        "description": "description字段-18",
        "filterKey": "filter 键值-31",
        "valueMode": "619"
      }
    ],
    "profile": {
      "exports": [
        "addItems",
        "ContractUpdate",
        "Summarize",
        "ServiceCard",
        "SummarizeAccount",
        "default",
        "canBeAdd",
        "AddAccount",
        "AddByAccount",
        "AddByAlready",
        "AddByExcel",
        "AddBySystemId",
        "Card",
        "Container",
        "ItemTypes",
        "SelectCurrentAccount",
        "SelectCurrentOwner",
        "SelectService",
        "AddStepModal"
      ],
      "imports": [
        "react",
        "umi",
        "antd",
        "@ant-design/pro-components",
        "lodash",
        "@umijs/max",
        "uuid",
        "react-dnd",
        "immutability-helper"
      ],
      "elements": [
        "ServiceData",
        "OtherAccount",
        "CheckboxValueType",
        "IProps",
        "RenderPanelFormMvs",
        "ProColumns",
        "TableParams",
        "ProTable",
        "AttrColItem",
        "DownloadTemplateButton",
        "IAcountOptionItem",
        "Skeleton",
        "Array",
        "Card",
        "AddByAccount",
        "AddBySystemId",
        "AddByNoneGEForm"
      ],
      "props": [
        "actionType",
        "assetTableColKey",
        "summarizeData",
        "onDelByRowKey",
        "contractServicesValue",
        "onChange",
        "value",
        "config",
        "content",
        "accountId",
        "auxAccountIds",
        "onOk",
        "columnsConfigKey",
        "dataSource",
        "rowKey",
        "open",
        "onCancel",
        "form",
        "accountChange",
        "type"
      ],
      "state": [
        "eachParamForm",
        "eachOptionParamForm",
        "initAccount",
        "initOwner",
        "accountId",
        "summarizeData",
        "summarizeDataAccount",
        "showSort",
        "currentEdit",
        "serviceInfo",
        "reSelectRowKey",
        "columns",
        "getBy",
        "showAdd",
        "showEditService",
        "canEditService",
        "dataSource",
        "showSelectService",
        "accountChildList",
        "hospitalLevelAccount",
        "relateAccountIds",
        "options",
        "valueGroup",
        "total"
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
        "file": "src/pages/ContractUpdate/mockData.js",
        "lines": 2592
      },
      {
        "file": "src/pages/ContractUpdate/index.tsx",
        "lines": 564
      },
      {
        "file": "src/pages/ContractUpdate/components/Summarize/index.tsx",
        "lines": 293
      },
      {
        "file": "src/pages/ContractUpdate/components/ServiceCard/index.tsx",
        "lines": 285
      },
      {
        "file": "src/pages/ContractUpdate/components/SummarizeAccount/index.tsx",
        "lines": 252
      },
      {
        "file": "src/pages/ContractUpdate/components/AddByAccount.tsx",
        "lines": 210
      },
      {
        "file": "src/pages/ContractUpdate/components/Summarize/AddStepModal.tsx",
        "lines": 199
      },
      {
        "file": "src/pages/ContractUpdate/components/SelectCurrentOwner.tsx",
        "lines": 151
      },
      {
        "file": "src/pages/ContractUpdate/components/AccountChildSelect.tsx",
        "lines": 147
      },
      {
        "file": "src/pages/ContractUpdate/components/SelectCurrentAccount.tsx",
        "lines": 140
      },
      {
        "file": "src/pages/ContractUpdate/components/SelectService.tsx",
        "lines": 137
      },
      {
        "file": "src/pages/ContractUpdate/components/SummarizeAccount/AddStepModal.tsx",
        "lines": 129
      },
      {
        "file": "src/pages/ContractUpdate/components/AddBySystemId.tsx",
        "lines": 124
      },
      {
        "file": "src/pages/ContractUpdate/components/AddByNoneGE.tsx",
        "lines": 105
      },
      {
        "file": "src/pages/ContractUpdate/components/AddAccount.tsx",
        "lines": 93
      },
      {
        "file": "src/pages/ContractUpdate/components/DragSort/Card.tsx",
        "lines": 76
      },
      {
        "file": "src/pages/ContractUpdate/components/AddByNoneGEForm.tsx",
        "lines": 75
      },
      {
        "file": "src/pages/ContractUpdate/components/AddByExcel.tsx",
        "lines": 74
      },
      {
        "file": "src/pages/ContractUpdate/components/IdServiceDesc/index.tsx",
        "lines": 59
      },
      {
        "file": "src/pages/ContractUpdate/tools/index.ts",
        "lines": 53
      },
      {
        "file": "src/pages/ContractUpdate/components/AddByAlready.tsx",
        "lines": 41
      },
      {
        "file": "src/pages/ContractUpdate/components/DragSort/Container.tsx",
        "lines": 40
      },
      {
        "file": "src/pages/ContractUpdate/components/DragSort/index.tsx",
        "lines": 17
      },
      {
        "file": "src/pages/ContractUpdate/components/RelateAccount/index.tsx",
        "lines": 14
      },
      {
        "file": "src/pages/ContractUpdate/components/IdServiceDesc/index.less",
        "lines": 12
      },
      {
        "file": "src/pages/ContractUpdate/components/DragSort/ItemTypes.js",
        "lines": 4
      }
    ],
    "confidence": 0.13
  },
  {
    "key": "hc-mvs-frontend-pc::src/pages/DemoPlayGround",
    "label": "DemoPlayGround",
    "name": "src/pages/DemoPlayGround",
    "page": {
      "path": "/demo",
      "rawPath": "/demo",
      "name": "DemoPlayGround",
      "kind": "other",
      "dir": "src/pages/DemoPlayGround",
      "from": "route",
      "content": null
    },
    "modules": [
      {
        "name": "DemoPlayGround",
        "label": "示例",
        "dir": "src/pages/DemoPlayGround",
        "type": "功能目录",
        "file": "src/pages/DemoPlayGround/index.tsx",
        "lines": 272,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 2,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "DemoPlayGround",
            "default"
          ],
          "imports": [
            "react",
            "antd",
            "@ant-design/pro-components",
            "umi"
          ],
          "elements": [
            "TableParams"
          ],
          "props": [],
          "state": [
            "emId",
            "emId2",
            "emId3",
            "emId4",
            "ocVersion",
            "smartId",
            "smartId2",
            "packageNo",
            "packageNo2",
            "dataSource",
            "show",
            "startTime",
            "endTime",
            "startTime2",
            "endTime2"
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
              "file": "src/pages/DemoPlayGround/index.tsx",
              "lines": 272
            }
          ]
        }
      }
    ],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "1",
        "label": "胡彦斌"
      },
      {
        "key": "2",
        "label": "胡彦祖"
      }
    ],
    "fields": [
      {
        "key": "1",
        "label": "胡彦斌",
        "type": "input"
      },
      {
        "key": "2",
        "label": "胡彦祖",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "1",
        "label": "胡彦斌",
        "type": "input"
      },
      {
        "key": "2",
        "label": "胡彦祖",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "1": "胡彦斌-45",
        "2": "胡彦祖-48",
        "__id": "hc-mvs-frontend-pc::src/pages/DemoPlayGround#0"
      },
      {
        "1": "胡彦斌-52",
        "2": "胡彦祖-53",
        "__id": "hc-mvs-frontend-pc::src/pages/DemoPlayGround#1"
      },
      {
        "1": "胡彦斌-83",
        "2": "胡彦祖-82",
        "__id": "hc-mvs-frontend-pc::src/pages/DemoPlayGround#2"
      },
      {
        "1": "胡彦斌-78",
        "2": "胡彦祖-75",
        "__id": "hc-mvs-frontend-pc::src/pages/DemoPlayGround#3"
      },
      {
        "1": "胡彦斌-91",
        "2": "胡彦祖-94",
        "__id": "hc-mvs-frontend-pc::src/pages/DemoPlayGround#4"
      },
      {
        "1": "胡彦斌-92",
        "2": "胡彦祖-93",
        "__id": "hc-mvs-frontend-pc::src/pages/DemoPlayGround#5"
      },
      {
        "1": "胡彦斌-19",
        "2": "胡彦祖-18",
        "__id": "hc-mvs-frontend-pc::src/pages/DemoPlayGround#6"
      },
      {
        "1": "胡彦斌-94",
        "2": "胡彦祖-91",
        "__id": "hc-mvs-frontend-pc::src/pages/DemoPlayGround#7"
      }
    ],
    "profile": {
      "exports": [
        "DemoPlayGround",
        "default"
      ],
      "imports": [
        "react",
        "antd",
        "@ant-design/pro-components",
        "umi"
      ],
      "elements": [
        "TableParams"
      ],
      "props": [],
      "state": [
        "emId",
        "emId2",
        "emId3",
        "emId4",
        "ocVersion",
        "smartId",
        "smartId2",
        "packageNo",
        "packageNo2",
        "dataSource",
        "show",
        "startTime",
        "endTime",
        "startTime2",
        "endTime2"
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
        "file": "src/pages/DemoPlayGround/index.tsx",
        "lines": 272
      }
    ],
    "confidence": 0.35
  },
  {
    "key": "hc-mvs-frontend-pc::src/pages/User",
    "label": "User",
    "name": "src/pages/User",
    "page": {
      "path": "/user",
      "rawPath": "/user",
      "name": "User",
      "kind": "account",
      "dir": "src/pages/User",
      "from": "dir",
      "content": {
        "labels": [],
        "stateKeys": [],
        "actions": [],
        "enums": [],
        "actionFns": [],
        "components": [
          {
            "name": "ViewModal",
            "from": "./components/ViewModal"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "User",
        "label": "用户 / 账号",
        "dir": "src/pages/User",
        "type": "功能目录",
        "file": "src/pages/User/index.tsx",
        "lines": 206,
        "fileCount": 6,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.95,
        "columnCount": 2,
        "fieldCount": 1,
        "profile": {
          "exports": [
            "default"
          ],
          "imports": [
            "react",
            "@ant-design/pro-components",
            "antd",
            "umi",
            "@umijs/max",
            "tree-tool"
          ],
          "elements": [
            "TableParams",
            "ProColumns",
            "IProps",
            "TreeNode",
            "TreeNodeCheckProps",
            "Card",
            "Divider",
            "Row",
            "Space",
            "DataType",
            "Modal",
            "ViewBasic",
            "ViewRole",
            "ViewAccount"
          ],
          "props": [
            "id",
            "checked",
            "halfChecked",
            "onClose",
            "options",
            "visible",
            "onAdd",
            "onCloseAndUpdate"
          ],
          "state": [
            "openType",
            "currentViewId",
            "total",
            "dataSource",
            "confirmLoading",
            "columns",
            "treeData",
            "checkedKeys",
            "selectedKeys",
            "selectedAccountKeys",
            "zoneId",
            "sourceData",
            "baseRoleOptions",
            "loading",
            "optionData",
            "activeTabKey"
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
              "file": "src/pages/User/components/ViewAccount.tsx",
              "lines": 512
            },
            {
              "file": "src/pages/User/index.tsx",
              "lines": 206
            },
            {
              "file": "src/pages/User/components/ViewRole.tsx",
              "lines": 133
            },
            {
              "file": "src/pages/User/components/ViewBasic.tsx",
              "lines": 110
            },
            {
              "file": "src/pages/User/components/ViewAccountAddModal.tsx",
              "lines": 80
            },
            {
              "file": "src/pages/User/components/ViewModal.tsx",
              "lines": 80
            }
          ]
        }
      },
      {
        "name": "ViewAccount",
        "label": "用户 / 账号",
        "dir": "src/pages/User/components/ViewAccount.tsx",
        "type": "自研组件",
        "file": "src/pages/User/components/ViewAccount.tsx",
        "lines": 512,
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
            "umi",
            "react",
            "@ant-design/pro-components",
            "antd",
            "tree-tool"
          ],
          "elements": [],
          "props": [
            "id"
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
        "name": "ViewAccountAddModal",
        "label": "用户 / 账号",
        "dir": "src/pages/User/components/ViewAccountAddModal.tsx",
        "type": "自研组件",
        "file": "src/pages/User/components/ViewAccountAddModal.tsx",
        "lines": 80,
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
            "umi",
            "antd"
          ],
          "elements": [
            "IProps",
            "DataType",
            "Modal"
          ],
          "props": [
            "options",
            "visible",
            "onClose",
            "onAdd"
          ],
          "state": [
            "optionData"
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
        "name": "ViewBasic",
        "label": "ViewBasic",
        "dir": "src/pages/User/components/ViewBasic.tsx",
        "type": "自研组件",
        "file": "src/pages/User/components/ViewBasic.tsx",
        "lines": 110,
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
            "umi",
            "antd"
          ],
          "elements": [
            "IProps",
            "Card"
          ],
          "props": [
            "id",
            "onClose"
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
          "dirFiles": []
        }
      },
      {
        "name": "ViewModal",
        "label": "ViewModal",
        "dir": "src/pages/User/components/ViewModal.tsx",
        "type": "自研组件",
        "file": "src/pages/User/components/ViewModal.tsx",
        "lines": 80,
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
            "umi",
            "@umijs/max",
            "antd"
          ],
          "elements": [
            "IProps",
            "ViewBasic",
            "ViewRole",
            "ViewAccount",
            "Modal"
          ],
          "props": [
            "id",
            "onClose",
            "onCloseAndUpdate"
          ],
          "state": [
            "activeTabKey"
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
        "name": "ViewRole",
        "label": "ViewRole",
        "dir": "src/pages/User/components/ViewRole.tsx",
        "type": "自研组件",
        "file": "src/pages/User/components/ViewRole.tsx",
        "lines": 133,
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
            "umi",
            "antd"
          ],
          "elements": [
            "IProps"
          ],
          "props": [
            "id",
            "onClose"
          ],
          "state": [
            "sourceData",
            "baseRoleOptions"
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
        "key": "name",
        "label": "名称"
      },
      {
        "key": "code",
        "label": "Code"
      }
    ],
    "fields": [
      {
        "key": "id",
        "label": "选择Account",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "id",
        "label": "选择Account",
        "type": "input"
      }
    ],
    "actions": [
      {
        "label": ")}"
      }
    ],
    "options": [],
    "metrics": [
      {
        "label": "name"
      }
    ],
    "rows": [
      {
        "__id": "hc-mvs-frontend-pc::src/pages/User#0",
        "name": "示例用户 B",
        "code": "Co-1126"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/User#1",
        "name": "示例用户 A",
        "code": "Co-1282"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/User#2",
        "name": "示例用户 C",
        "code": "Co-3290"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/User#3",
        "name": "示例用户 B",
        "code": "Co-1708"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/User#4",
        "name": "示例用户 A",
        "code": "Co-9147"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/User#5",
        "name": "示例用户 B",
        "code": "Co-9733"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/User#6",
        "name": "示例用户 A",
        "code": "Co-7305"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/User#7",
        "name": "示例用户 C",
        "code": "Co-5595"
      }
    ],
    "profile": {
      "exports": [
        "default"
      ],
      "imports": [
        "react",
        "@ant-design/pro-components",
        "antd",
        "umi",
        "@umijs/max",
        "tree-tool"
      ],
      "elements": [
        "TableParams",
        "ProColumns",
        "IProps",
        "TreeNode",
        "TreeNodeCheckProps",
        "Card",
        "Divider",
        "Row",
        "Space",
        "DataType",
        "Modal",
        "ViewBasic",
        "ViewRole",
        "ViewAccount"
      ],
      "props": [
        "id",
        "checked",
        "halfChecked",
        "onClose",
        "options",
        "visible",
        "onAdd",
        "onCloseAndUpdate"
      ],
      "state": [
        "openType",
        "currentViewId",
        "total",
        "dataSource",
        "confirmLoading",
        "columns",
        "treeData",
        "checkedKeys",
        "selectedKeys",
        "selectedAccountKeys",
        "zoneId",
        "sourceData",
        "baseRoleOptions",
        "loading",
        "optionData",
        "activeTabKey"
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
        "file": "src/pages/User/components/ViewAccount.tsx",
        "lines": 512
      },
      {
        "file": "src/pages/User/index.tsx",
        "lines": 206
      },
      {
        "file": "src/pages/User/components/ViewRole.tsx",
        "lines": 133
      },
      {
        "file": "src/pages/User/components/ViewBasic.tsx",
        "lines": 110
      },
      {
        "file": "src/pages/User/components/ViewAccountAddModal.tsx",
        "lines": 80
      },
      {
        "file": "src/pages/User/components/ViewModal.tsx",
        "lines": 80
      }
    ],
    "confidence": 0.21
  },
  {
    "key": "hc-mvs-frontend-pc::src/pages/CreateChance",
    "label": "CreateChance",
    "name": "src/pages/CreateChance",
    "page": {
      "path": "/createchance",
      "rawPath": "/createchance",
      "name": "CreateChance",
      "kind": "form",
      "dir": "src/pages/CreateChance",
      "from": "dir",
      "content": {
        "labels": [],
        "stateKeys": [],
        "actions": [],
        "enums": [],
        "actionFns": [],
        "components": [
          {
            "name": "Summarize",
            "from": "./components/Summarize"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "CreateChance",
        "label": "CreateChance",
        "dir": "src/pages/CreateChance",
        "type": "功能目录",
        "file": "src/pages/CreateChance/index.tsx",
        "lines": 216,
        "fileCount": 2,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 1,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "CreateChance",
            "Summarize",
            "default"
          ],
          "imports": [
            "antd",
            "react",
            "@umijs/max"
          ],
          "elements": [
            "Item",
            "CheckboxValueType",
            "Popover",
            "IdServiceDesc"
          ],
          "props": [
            "contractId",
            "onFinish",
            "colKey",
            "summarizeData",
            "onChange",
            "checkedServicesMap",
            "onCheckedServices"
          ],
          "state": [
            "summarizeData",
            "summarizeDataAccount",
            "checkedServicesMap",
            "checkedServicesMapAccount",
            "checkedServicesMapAll",
            "checkedServicesMapAccountAll",
            "indeterminate",
            "indeterminateAccount",
            "checkAll",
            "checkAllAccount",
            "columns"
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
              "file": "src/pages/CreateChance/index.tsx",
              "lines": 216
            },
            {
              "file": "src/pages/CreateChance/components/Summarize/index.tsx",
              "lines": 138
            }
          ]
        }
      }
    ],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "services",
        "label": "服务"
      }
    ],
    "fields": [
      {
        "key": "services",
        "label": "服务",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "services",
        "label": "服务",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "hc-mvs-frontend-pc::src/pages/CreateChance#0",
        "services": "服务-38"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/CreateChance#1",
        "services": "服务-93"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/CreateChance#2",
        "services": "服务-26"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/CreateChance#3",
        "services": "服务-47"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/CreateChance#4",
        "services": "服务-30"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/CreateChance#5",
        "services": "服务-13"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/CreateChance#6",
        "services": "服务-24"
      },
      {
        "__id": "hc-mvs-frontend-pc::src/pages/CreateChance#7",
        "services": "服务-27"
      }
    ],
    "profile": {
      "exports": [
        "CreateChance",
        "Summarize",
        "default"
      ],
      "imports": [
        "antd",
        "react",
        "@umijs/max"
      ],
      "elements": [
        "Item",
        "CheckboxValueType",
        "Popover",
        "IdServiceDesc"
      ],
      "props": [
        "contractId",
        "onFinish",
        "colKey",
        "summarizeData",
        "onChange",
        "checkedServicesMap",
        "onCheckedServices"
      ],
      "state": [
        "summarizeData",
        "summarizeDataAccount",
        "checkedServicesMap",
        "checkedServicesMapAccount",
        "checkedServicesMapAll",
        "checkedServicesMapAccountAll",
        "indeterminate",
        "indeterminateAccount",
        "checkAll",
        "checkAllAccount",
        "columns"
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
        "file": "src/pages/CreateChance/index.tsx",
        "lines": 216
      },
      {
        "file": "src/pages/CreateChance/components/Summarize/index.tsx",
        "lines": 138
      }
    ],
    "confidence": 0.35
  },
  {
    "key": "hc-mvs-frontend-pc::src/pages/Login",
    "label": "源码档案",
    "name": "源码档案",
    "page": null,
    "modules": [
      {
        "name": "ActionBar",
        "label": "ActionBar",
        "dir": "src/components/ActionBar/ActionBar.tsx",
        "type": "自研组件",
        "file": "src/components/ActionBar/ActionBar.tsx",
        "lines": 94,
        "fileCount": 1,
        "empty": "",
        "pattern": "settings",
        "patternLabel": "设置配置",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "ActionBar",
            "default"
          ],
          "imports": [
            "react",
            "@umijs/max",
            "antd"
          ],
          "elements": [
            "Space"
          ],
          "props": [
            "showBatch",
            "onBatchSetRules",
            "onBatchEdit",
            "onBatchDel",
            "onBatchDelText",
            "onAddOne",
            "addType"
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
        "name": "BatchRulesForm",
        "label": "表单",
        "dir": "src/components/BatchRulesForm/BatchRulesForm.tsx",
        "type": "自研组件",
        "file": "src/components/BatchRulesForm/BatchRulesForm.tsx",
        "lines": 108,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "BatchRulesForm",
            "default"
          ],
          "imports": [
            "react",
            "antd"
          ],
          "elements": [],
          "props": [
            "onOk"
          ],
          "state": [
            "secondSearchData",
            "thirdSearchData"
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
        "name": "Blank",
        "label": "Blank",
        "dir": "src/pages/Blank",
        "type": "功能目录",
        "file": "src/pages/Blank/index.tsx",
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
            "Page",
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
              "file": "src/pages/Blank/index.tsx",
              "lines": 11
            },
            {
              "file": "src/pages/Blank/index.less",
              "lines": 4
            }
          ]
        }
      },
      {
        "name": "FormRender",
        "label": "表单",
        "dir": "src/pages/FormRender",
        "type": "功能目录",
        "file": "src/pages/FormRender/FormDesign/index.tsx",
        "lines": 78,
        "fileCount": 2,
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
            "fr-generator",
            "umi",
            "antd",
            "form-render"
          ],
          "elements": [
            "Generator",
            "Modal",
            "FormRender"
          ],
          "props": [],
          "state": [
            "formAction",
            "isModalOpen",
            "schema",
            "actionUrl"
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
              "file": "src/pages/FormRender/FormDesign/index.tsx",
              "lines": 78
            },
            {
              "file": "src/pages/FormRender/FormForPublish/index.tsx",
              "lines": 70
            }
          ]
        }
      },
      {
        "name": "Guide",
        "label": "Guide",
        "dir": "src/components/Guide/Guide.tsx",
        "type": "自研组件",
        "file": "src/components/Guide/Guide.tsx",
        "lines": 24,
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
            "antd",
            "react"
          ],
          "elements": [
            "Props",
            "Layout",
            "Row"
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
        "name": "Home",
        "label": "首页 / 工作台",
        "dir": "src/pages/Home",
        "type": "功能目录",
        "file": "src/pages/Home/components/sample-home/components/ResponseTime/index.js",
        "lines": 139,
        "fileCount": 7,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "AssetOverview",
            "ApmIndex",
            "AssetsInMaintain",
            "TitleCard",
            "Home",
            "default"
          ],
          "imports": [
            "react",
            "antd",
            "umi",
            "lodash",
            "moment",
            "@ant-design/pro-components",
            "@umijs/max"
          ],
          "elements": [
            "Space",
            "Row",
            "Col",
            "TitleCard",
            "AssetOverview",
            "AssetsInMaintain",
            "ResponseTime",
            "NurseHome",
            "PageContainer",
            "SelectLang",
            "Guide"
          ],
          "props": [
            "loading",
            "data",
            "title",
            "children"
          ],
          "state": [
            "loading",
            "data",
            "countAll",
            "typeCount",
            "theme"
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
              "file": "src/pages/Home/changeColorDemo.tsx",
              "lines": 72
            },
            {
              "file": "src/pages/Home/components/sample-home/index.jsx",
              "lines": 69
            },
            {
              "file": "src/pages/Home/components/sample-home/ApmHome.module.less",
              "lines": 14
            },
            {
              "file": "src/pages/Home/index.less",
              "lines": 11
            },
            {
              "file": "src/pages/Home/index.tsx",
              "lines": 5
            },
            {
              "file": "src/pages/Home/index.css",
              "lines": 4
            }
          ]
        }
      },
      {
        "name": "Login",
        "label": "登录",
        "dir": "src/pages/Login",
        "type": "功能目录",
        "file": "src/pages/Login/index.tsx",
        "lines": 112,
        "fileCount": 3,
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
            "antd",
            "umi",
            "@ant-design/icons"
          ],
          "elements": [
            "QrCodeLogin"
          ],
          "props": [],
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
              "file": "src/pages/Login/img/login-bg.jpg",
              "lines": 275
            },
            {
              "file": "src/pages/Login/index.tsx",
              "lines": 112
            },
            {
              "file": "src/pages/Login/test.tsx",
              "lines": 95
            },
            {
              "file": "src/pages/Login/index.less",
              "lines": 56
            },
            {
              "file": "src/pages/Login/ssoLogin.tsx",
              "lines": 45
            },
            {
              "file": "src/pages/Login/img/logo.svg",
              "lines": 1
            },
            {
              "file": "src/pages/Login/img/bg.jpg",
              "lines": 0
            }
          ]
        }
      },
      {
        "name": "PageLoading",
        "label": "PageLoading",
        "dir": "src/pages/PageLoading",
        "type": "功能目录",
        "file": "src/pages/PageLoading/index.tsx",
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
            "Page",
            "default"
          ],
          "imports": [
            "@ant-design/pro-components"
          ],
          "elements": [
            "PageLoading"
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
              "file": "src/pages/PageLoading/index.tsx",
              "lines": 6
            }
          ]
        }
      },
      {
        "name": "Messages",
        "label": "消息通知",
        "dir": "src/pages/Messages",
        "type": "功能目录",
        "file": "src/pages/Messages/index.tsx",
        "lines": 202,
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
            "umi",
            "@ant-design/pro-components",
            "antd"
          ],
          "elements": [
            "ISiteMsgItem"
          ],
          "props": [],
          "state": [
            "total",
            "dataSource",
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
              "file": "src/pages/Messages/index.tsx",
              "lines": 202
            }
          ]
        }
      },
      {
        "name": "Repair",
        "label": "Repair",
        "dir": "src/pages/Repair",
        "type": "功能目录",
        "file": "src/pages/Repair/MaintenanceWorkbench/tabContents/InternalWorkOrder/index.tsx",
        "lines": 208,
        "fileCount": 4,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "InternalWorkOrder",
            "ExternalWorkOrder",
            "MaintenanceWorkbench",
            "TimeFilter",
            "default"
          ],
          "imports": [
            "react",
            "umi",
            "antd",
            "@umijs/max"
          ],
          "elements": [
            "Tabs",
            "InternalWorkOrderTable",
            "DataType",
            "TableParams",
            "Space",
            "TimeFilter",
            "InternalWorkOrder",
            "ExternalWorkOrder"
          ],
          "props": [
            "fieldsKey",
            "isRemote",
            "activeKey"
          ],
          "state": [
            "loading",
            "activeKey",
            "open",
            "data",
            "total",
            "selectedRowKeys",
            "selectedRows",
            "columns"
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
              "file": "src/pages/Repair/MaintenanceWorkbench/tabContents/InternalWorkOrder/index.tsx",
              "lines": 208
            },
            {
              "file": "src/pages/Repair/MaintenanceWorkbench/tabContents/ExternalWorkOrder/index.tsx",
              "lines": 165
            },
            {
              "file": "src/pages/Repair/MaintenanceWorkbench/index.tsx",
              "lines": 52
            },
            {
              "file": "src/pages/Repair/MaintenanceWorkbench/components/TimeFilter/index.tsx",
              "lines": 34
            }
          ]
        }
      },
      {
        "name": "typings.d.ts",
        "label": "typings.d",
        "dir": "typings.d.ts",
        "type": "单页",
        "file": "typings.d.ts",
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
      "elements": [
        "ExternalWorkOrder"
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
        "file": "src/pages/Blank/index.tsx",
        "lines": 11
      },
      {
        "file": "src/pages/Blank/index.less",
        "lines": 4
      },
      {
        "file": "src/pages/FormRender/FormDesign/index.tsx",
        "lines": 78
      },
      {
        "file": "src/pages/FormRender/FormForPublish/index.tsx",
        "lines": 70
      },
      {
        "file": "src/pages/Home/changeColorDemo.tsx",
        "lines": 72
      },
      {
        "file": "src/pages/Home/components/sample-home/index.jsx",
        "lines": 69
      },
      {
        "file": "src/pages/Home/components/sample-home/ApmHome.module.less",
        "lines": 14
      },
      {
        "file": "src/pages/Home/index.less",
        "lines": 11
      },
      {
        "file": "src/pages/Home/index.tsx",
        "lines": 5
      },
      {
        "file": "src/pages/Home/index.css",
        "lines": 4
      },
      {
        "file": "src/pages/Login/img/login-bg.jpg",
        "lines": 275
      },
      {
        "file": "src/pages/Login/index.tsx",
        "lines": 112
      },
      {
        "file": "src/pages/Login/test.tsx",
        "lines": 95
      },
      {
        "file": "src/pages/Login/index.less",
        "lines": 56
      },
      {
        "file": "src/pages/Login/ssoLogin.tsx",
        "lines": 45
      },
      {
        "file": "src/pages/Login/img/logo.svg",
        "lines": 1
      },
      {
        "file": "src/pages/Login/img/bg.jpg",
        "lines": 0
      },
      {
        "file": "src/pages/PageLoading/index.tsx",
        "lines": 6
      },
      {
        "file": "src/pages/Messages/index.tsx",
        "lines": 202
      },
      {
        "file": "src/pages/Repair/MaintenanceWorkbench/tabContents/InternalWorkOrder/index.tsx",
        "lines": 208
      },
      {
        "file": "src/pages/Repair/MaintenanceWorkbench/tabContents/ExternalWorkOrder/index.tsx",
        "lines": 165
      },
      {
        "file": "src/pages/Repair/MaintenanceWorkbench/index.tsx",
        "lines": 52
      },
      {
        "file": "src/pages/Repair/MaintenanceWorkbench/components/TimeFilter/index.tsx",
        "lines": 34
      }
    ],
    "confidence": 0,
    "aliases": [
      {
        "key": "hc-mvs-frontend-pc::BatchRulesForm",
        "name": "BatchRulesForm",
        "label": "BatchRulesForm",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "hc-mvs-frontend-pc::src/pages/Blank",
        "name": "src/pages/Blank",
        "label": "Blank",
        "path": "/blank",
        "dir": "src/pages/Blank",
        "modules": 1
      },
      {
        "key": "hc-mvs-frontend-pc::src/pages/FormRender",
        "name": "src/pages/FormRender",
        "label": "FormRender",
        "path": "/formrender",
        "dir": "src/pages/FormRender",
        "modules": 1
      },
      {
        "key": "hc-mvs-frontend-pc::Guide",
        "name": "Guide",
        "label": "Guide",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "hc-mvs-frontend-pc::src/pages/Home",
        "name": "src/pages/Home",
        "label": "Home",
        "path": "/home",
        "dir": "src/pages/Home",
        "modules": 1
      },
      {
        "key": "hc-mvs-frontend-pc::src/pages/Login",
        "name": "src/pages/Login",
        "label": "Login",
        "path": "/login",
        "dir": "src/pages/Login",
        "modules": 1
      },
      {
        "key": "hc-mvs-frontend-pc::src/pages/PageLoading",
        "name": "src/pages/PageLoading",
        "label": "PageLoading",
        "path": "/pageloading",
        "dir": "src/pages/PageLoading",
        "modules": 1
      },
      {
        "key": "hc-mvs-frontend-pc::pages",
        "name": "pages",
        "label": "pages",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "hc-mvs-frontend-pc::src/pages/Repair",
        "name": "src/pages/Repair",
        "label": "Repair",
        "path": "/repair",
        "dir": "src/pages/Repair",
        "modules": 1
      },
      {
        "key": "hc-mvs-frontend-pc::typings.d.ts",
        "name": "typings.d.ts",
        "label": "typings.d.ts",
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
export const HCMVSFRONTENDPC_BY_PATTERN = HCMVSFRONTENDPC_DOMAINS.reduce((acc, d) => {
  const key = d.patternLabel || '通用页面'
  if (!acc[key]) acc[key] = []
  acc[key].push(d)
  return acc
}, {})

/** 查单个业务域（按 key） */
export function HCMVSFRONTENDPC_findDomain(key) {
  return HCMVSFRONTENDPC_DOMAINS.find((d) => d.key === key) || null
}

export default {
  project: HCMVSFRONTENDPC_PROJECT,
  domains: HCMVSFRONTENDPC_DOMAINS,
  byPattern: HCMVSFRONTENDPC_BY_PATTERN,
}
