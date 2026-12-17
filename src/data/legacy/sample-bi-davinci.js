/**
 * data/legacy/sample-bi-davinci.js · sample-bi-davinci 存量功能内容层
 * ===============================================================
 * 脱敏重实现自存量项目 sample-bi-davinci（Java）。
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
export const SAMPLEBIDAVINCI_PROJECT = {
  name: "sample-bi-davinci",
  slug: "sample-bi-davinci",
  stack: ["Java"],
  source: "front-end",
  sourceLabel: "前端项目库",
  description: "Davinci is oriented towards product managers, business people, data engineers, data analysts, data scientists, etc. It aims to provide a one-stop data visualization solution, which could be both independently used as pub",
  domainCount: 13,
  moduleCount: 82,
}

/** 业务域清单：每个域是一张能筛选、能增删改的表 */
export const SAMPLEBIDAVINCI_DOMAINS = [
  {
    "key": "sample-bi-davinci::webapp/app/containers/Account",
    "label": "Account",
    "name": "webapp/app/containers/Account",
    "page": {
      "path": "/account",
      "rawPath": "/account",
      "name": "Account",
      "kind": "account",
      "dir": "webapp/app/containers/Account",
      "from": "dir",
      "content": {
        "labels": [],
        "stateKeys": [],
        "actions": [],
        "enums": [],
        "actionFns": [],
        "components": [
          {
            "name": "Menus",
            "from": "./components/Menus"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "Menus",
        "label": "菜单导航",
        "dir": "webapp/app/containers/Account/components/Menus.tsx",
        "type": "自研组件",
        "file": "webapp/app/containers/Account/components/Menus.tsx",
        "lines": 44,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 4,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Menus",
            "default"
          ],
          "imports": [
            "react",
            "react-router-dom",
            "antd"
          ],
          "elements": [
            "IMenusProps",
            "Link",
            "Menu"
          ],
          "props": [
            "active"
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
        "key": "1",
        "label": "个人信息"
      },
      {
        "key": "2",
        "label": "修改密码"
      },
      {
        "key": "3",
        "label": "我的组织"
      },
      {
        "key": "4",
        "label": "我的团队"
      }
    ],
    "fields": [
      {
        "key": "1",
        "label": "个人信息",
        "type": "input"
      },
      {
        "key": "2",
        "label": "修改密码",
        "type": "input"
      },
      {
        "key": "3",
        "label": "我的组织",
        "type": "input"
      },
      {
        "key": "4",
        "label": "我的团队",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "1",
        "label": "个人信息",
        "type": "input"
      },
      {
        "key": "2",
        "label": "修改密码",
        "type": "input"
      },
      {
        "key": "3",
        "label": "我的组织",
        "type": "input"
      },
      {
        "key": "4",
        "label": "我的团队",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "1": "个人信息-92",
        "2": "修改密码-93",
        "3": "我的组织-94",
        "4": "我的团队-95",
        "__id": "sample-bi-davinci::webapp/app/containers/Account/components/Menus.tsx#0"
      },
      {
        "1": "个人信息-91",
        "2": "修改密码-94",
        "3": "我的组织-93",
        "4": "我的团队-88",
        "__id": "sample-bi-davinci::webapp/app/containers/Account/components/Menus.tsx#1"
      },
      {
        "1": "个人信息-56",
        "2": "修改密码-53",
        "3": "我的组织-54",
        "4": "我的团队-59",
        "__id": "sample-bi-davinci::webapp/app/containers/Account/components/Menus.tsx#2"
      },
      {
        "1": "个人信息-57",
        "2": "修改密码-56",
        "3": "我的组织-55",
        "4": "我的团队-54",
        "__id": "sample-bi-davinci::webapp/app/containers/Account/components/Menus.tsx#3"
      },
      {
        "1": "个人信息-66",
        "2": "修改密码-67",
        "3": "我的组织-68",
        "4": "我的团队-61",
        "__id": "sample-bi-davinci::webapp/app/containers/Account/components/Menus.tsx#4"
      },
      {
        "1": "个人信息-93",
        "2": "修改密码-96",
        "3": "我的组织-95",
        "4": "我的团队-98",
        "__id": "sample-bi-davinci::webapp/app/containers/Account/components/Menus.tsx#5"
      },
      {
        "1": "个人信息-30",
        "2": "修改密码-27",
        "3": "我的组织-28",
        "4": "我的团队-25",
        "__id": "sample-bi-davinci::webapp/app/containers/Account/components/Menus.tsx#6"
      },
      {
        "1": "个人信息-51",
        "2": "修改密码-50",
        "3": "我的组织-49",
        "4": "我的团队-56",
        "__id": "sample-bi-davinci::webapp/app/containers/Account/components/Menus.tsx#7"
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
    "files": [],
    "confidence": 0.35,
    "aliases": []
  },
  {
    "key": "sample-bi-davinci::webapp/app/containers/Dashboard",
    "label": "Dashboard",
    "name": "webapp/app/containers/Dashboard",
    "page": {
      "path": "/dashboard",
      "rawPath": "/dashboard",
      "name": "Dashboard",
      "kind": "dashboard",
      "dir": "webapp/app/containers/Dashboard",
      "from": "dir",
      "content": {
        "labels": [],
        "stateKeys": [
          "currentDashboardSelectOptions",
          "currentDashboard",
          "currentDashboardLoading",
          "currentDashboardShareInfo",
          "currentDashboardSecretInfo",
          "currentDashboardShareInfoLoading",
          "currentItems",
          "currentItemsInfo",
          "formType",
          "formVisible",
          "expandedKeys",
          "autoExpandParent",
          "searchValue",
          "dashboardData",
          "itemId",
          "dataList",
          "isExpand",
          "searchVisible",
          "isGrid",
          "checkedKeys",
          "portalTreeWidth",
          "exludeRoles"
        ],
        "actions": [
          "LOAD_DASHBOARD_DETAIL_SUCCESS",
          "ADD_DASHBOARD_ITEMS_SUCCESS",
          "EDIT_DASHBOARD_ITEM_SUCCESS",
          "EDIT_DASHBOARD_ITEMS_SUCCESS",
          "DELETE_DASHBOARD_ITEM_SUCCESS",
          "LOAD_DASHBOARD_SHARE_LINK_SUCCESS",
          "LOAD_DASHBOARD_SECRET_LINK_SUCCESS",
          "LOAD_WIDGET_SHARE_LINK_SUCCESS",
          "LOAD_WIDGET_SECRET_LINK_SUCCESS",
          "LOAD_WIDGET_CSV_SUCCESS",
          "MONITORED_SYNC_DATA_ACTION",
          "MONITORED_SEARCH_DATA_ACTION",
          "MONITORED_LINKAGE_DATA_ACTION"
        ],
        "enums": [
          "LOAD_DASHBOARD_DETAIL",
          "LOAD_DASHBOARD_DETAIL_FAILURE",
          "ADD_DASHBOARD_ITEMS",
          "ADD_DASHBOARD_ITEMS_FAILURE",
          "EDIT_DASHBOARD_ITEM",
          "EDIT_DASHBOARD_ITEM_FAILURE",
          "EDIT_DASHBOARD_ITEMS",
          "EDIT_DASHBOARD_ITEMS_FAILURE",
          "DELETE_DASHBOARD_ITEM",
          "DELETE_DASHBOARD_ITEM_FAILURE",
          "CLEAR_CURRENT_DASHBOARD",
          "LOAD_DASHBOARD_SHARE_LINK",
          "LOAD_DASHBOARD_SHARE_LINK_FAILURE",
          "LOAD_WIDGET_SHARE_LINK",
          "LOAD_WIDGET_SHARE_LINK_FAILURE",
          "LOAD_WIDGET_CSV",
          "LOAD_WIDGET_CSV_FAILURE",
          "RENDER_DASHBOARDITEM",
          "RESIZE_DASHBOARDITEM",
          "RESIZE_ALL_DASHBOARDITEM",
          "DRILL_DASHBOARDITEM",
          "DELETE_DRILL_HISTORY",
          "DRILL_PATH_SETTING",
          "DRILL_PATH_DASHBOARDITEM",
          "DELETE_DRILL_PATH_HISTORY",
          "SELECT_DASHBOARD_ITEM_CHART",
          "SET_SELECT_OPTIONS",
          "SET_CONTROL_FORM_VALUES"
        ],
        "actionFns": [
          "addDashboardItems",
          "deleteDashboardItem",
          "clearCurrentDashboard",
          "loadDashboardDetail",
          "dashboardDetailLoaded",
          "loadDashboardDetailFail",
          "dashboardItemsAdded",
          "addDashboardItemsFail",
          "editDashboardItem",
          "dashboardItemEdited",
          "editDashboardItemFail",
          "editDashboardItems",
          "dashboardItemsEdited",
          "editDashboardItemsFail",
          "dashboardItemDeleted",
          "deleteDashboardItemFail",
          "loadDashboardShareLink",
          "dashboardShareLinkLoaded",
          "dashboardSecretLinkLoaded",
          "loadDashboardShareLinkFail",
          "loadWidgetShareLink",
          "widgetShareLinkLoaded",
          "widgetSecretLinkLoaded",
          "loadWidgetShareLinkFail",
          "loadWidgetCsv",
          "widgetCsvLoaded",
          "loadWidgetCsvFail",
          "renderDashboardItem",
          "resizeDashboardItem",
          "resizeAllDashboardItem",
          "drillDashboardItem",
          "deleteDrillHistory",
          "drillPathsetting",
          "selectDashboardItemChart",
          "setSelectOptions",
          "setControlFormValues",
          "monitoredSyncDataAction",
          "monitoredSearchDataAction",
          "monitoredLinkageDataAction"
        ],
        "components": [
          {
            "name": "projectReducer",
            "from": "../Projects/reducer"
          },
          {
            "name": "projectSaga",
            "from": "../Projects/sagas"
          },
          {
            "name": "vizReducer",
            "from": "../Viz/reducer"
          },
          {
            "name": "vizSaga",
            "from": "../Viz/sagas"
          },
          {
            "name": "viewReducer",
            "from": "../View/reducer"
          },
          {
            "name": "viewSaga",
            "from": "../View/sagas"
          },
          {
            "name": "DashboardForm",
            "from": "./components/DashboardForm"
          },
          {
            "name": "DashboardAction",
            "from": "./components/DashboardAction"
          },
          {
            "name": "ModulePermission",
            "from": "../Account/components/checkModulePermission"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "DashboardAction",
        "label": "仪表盘",
        "dir": "webapp/app/containers/Dashboard/components/DashboardAction.tsx",
        "type": "自研组件",
        "file": "webapp/app/containers/Dashboard/components/DashboardAction.tsx",
        "lines": 190,
        "fileCount": 1,
        "empty": "",
        "pattern": "dashboard",
        "patternLabel": "仪表盘",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "DashboardAction"
          ],
          "imports": [
            "react",
            "antd",
            "containers",
            "utils"
          ],
          "elements": [
            "IDashboardActionProps"
          ],
          "props": [],
          "state": [
            "popoverVisible"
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
        "name": "DashboardForm",
        "label": "仪表盘",
        "dir": "webapp/app/containers/Dashboard/components/DashboardForm.tsx",
        "type": "自研组件",
        "file": "webapp/app/containers/Dashboard/components/DashboardForm.tsx",
        "lines": 206,
        "fileCount": 1,
        "empty": "",
        "pattern": "dashboard",
        "patternLabel": "仪表盘",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "DashboardForm"
          ],
          "imports": [
            "react",
            "antd",
            "containers",
            "assets"
          ],
          "elements": [
            "IDashboardFormProps"
          ],
          "props": [
            "onCheckUniqueName",
            "type",
            "form",
            "portalId"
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
        "name": "DashboardItem",
        "label": "仪表盘",
        "dir": "webapp/app/containers/Dashboard/components/DashboardItem.tsx",
        "type": "自研组件",
        "file": "webapp/app/containers/Dashboard/components/DashboardItem.tsx",
        "lines": 1035,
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
            "rc-animate",
            "classnames",
            "components",
            "containers",
            "antd",
            "app",
            "assets"
          ],
          "elements": [
            "IFormedView"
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
        "name": "DashboardItemControlForm",
        "label": "仪表盘",
        "dir": "webapp/app/containers/Dashboard/components/DashboardItemControlForm.tsx",
        "type": "自研组件",
        "file": "webapp/app/containers/Dashboard/components/DashboardItemControlForm.tsx",
        "lines": 321,
        "fileCount": 1,
        "empty": "",
        "pattern": "dashboard",
        "patternLabel": "仪表盘",
        "confidence": 0.35,
        "columnCount": 5,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "react",
            "antd",
            "classnames",
            "app"
          ],
          "elements": [
            "IQueryConditions"
          ],
          "props": [
            "viewId",
            "controls",
            "mapOptions",
            "onGetOptions",
            "onSearch",
            "onHide"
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
        "name": "DashboardItemControlPanel",
        "label": "仪表盘",
        "dir": "webapp/app/containers/Dashboard/components/DashboardItemControlPanel.tsx",
        "type": "自研组件",
        "file": "webapp/app/containers/Dashboard/components/DashboardItemControlPanel.tsx",
        "lines": 57,
        "fileCount": 1,
        "empty": "",
        "pattern": "dashboard",
        "patternLabel": "仪表盘",
        "confidence": 0.35,
        "columnCount": 2,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "DashboardItemControlPanel",
            "default"
          ],
          "imports": [
            "react",
            "classnames"
          ],
          "elements": [],
          "props": [
            "show",
            "onClose",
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
        "name": "DashboardItemForm",
        "label": "仪表盘",
        "dir": "webapp/app/containers/Dashboard/components/DashboardItemForm.tsx",
        "type": "自研组件",
        "file": "webapp/app/containers/Dashboard/components/DashboardItemForm.tsx",
        "lines": 334,
        "fileCount": 1,
        "empty": "",
        "pattern": "dashboard",
        "patternLabel": "仪表盘",
        "confidence": 0.35,
        "columnCount": 15,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "react",
            "classnames",
            "antd",
            "components",
            "assets"
          ],
          "elements": [],
          "props": [
            "type",
            "widgets",
            "selectedWidgets",
            "polling",
            "step",
            "onWidgetSelect",
            "onPollingSelect"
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
        "name": "DashboardLinkageConfig",
        "label": "仪表盘",
        "dir": "webapp/app/containers/Dashboard/components/DashboardLinkageConfig.tsx",
        "type": "自研组件",
        "file": "webapp/app/containers/Dashboard/components/DashboardLinkageConfig.tsx",
        "lines": 189,
        "fileCount": 1,
        "empty": "",
        "pattern": "dashboard",
        "patternLabel": "仪表盘",
        "confidence": 0.35,
        "columnCount": 10,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "DashboardLinkageConfig"
          ],
          "imports": [
            "react",
            "antd",
            "app",
            "containers",
            "components"
          ],
          "elements": [
            "IDashboardLinkageConfigProps"
          ],
          "props": [
            "currentDashboard",
            "currentItems",
            "currentItemsInfo",
            "linkages",
            "views",
            "widgets",
            "visible",
            "loading",
            "onCancel",
            "onSave",
            "onGetWidgetInfo"
          ],
          "state": [
            "linkageCascaderSource",
            "savingLinkageConfig"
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
        "name": "DashboardToolbar",
        "label": "仪表盘",
        "dir": "webapp/app/containers/Dashboard/components/DashboardToolbar.tsx",
        "type": "自研组件",
        "file": "webapp/app/containers/Dashboard/components/DashboardToolbar.tsx",
        "lines": 149,
        "fileCount": 1,
        "empty": "",
        "pattern": "dashboard",
        "patternLabel": "仪表盘",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "DashboardToolbar"
          ],
          "imports": [
            "react",
            "antd",
            "containers",
            "components",
            "assets"
          ],
          "elements": [
            "IDashboardToolbarProps",
            "ButtonProps"
          ],
          "props": [
            "currentDashboard",
            "currentProject",
            "currentDashboardShareInfo",
            "currentDashboardSecretInfo",
            "currentDashboardShareInfoLoading",
            "dashboardSharePanelAuthorized",
            "showAddDashboardItem",
            "onChangeDashboardAuthorize",
            "onLoadDashboardShareLink",
            "onToggleLinkageVisibility",
            "onToggleGlobalFilterVisibility",
            "onDownloadDashboard"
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
        "name": "DrillPathSetting",
        "label": "系统设置",
        "dir": "webapp/app/containers/Dashboard/components/DrillPathSetting.tsx",
        "type": "自研组件",
        "file": "webapp/app/containers/Dashboard/components/DrillPathSetting.tsx",
        "lines": 440,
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
            "classnames",
            "antd",
            "app",
            "assets"
          ],
          "elements": [],
          "props": [
            "widgets",
            "views",
            "itemId",
            "selectedWidget",
            "drillpathSetting",
            "saveDrillPathSetting",
            "cancel"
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
        "name": "FullScreenPanel",
        "label": "FullScreenPanel",
        "dir": "webapp/app/containers/Dashboard/components/fullScreenPanel/FullScreenPanel.tsx",
        "type": "自研组件",
        "file": "webapp/app/containers/Dashboard/components/fullScreenPanel/FullScreenPanel.tsx",
        "lines": 475,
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
            "classnames",
            "antd",
            "containers",
            "components",
            "app"
          ],
          "elements": [],
          "props": [
            "model",
            "itemId",
            "widget"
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
    "pattern": "dashboard",
    "patternLabel": "仪表盘",
    "columns": [
      {
        "key": "widgets",
        "label": "widgets字段"
      },
      {
        "key": "selectedWidgets",
        "label": "selected Widgets字段"
      },
      {
        "key": "currentDashboard",
        "label": "current Dashboard字段"
      },
      {
        "key": "polling",
        "label": "polling字段"
      },
      {
        "key": "step",
        "label": "step字段"
      },
      {
        "key": "tableWidget",
        "label": "table Widget字段"
      },
      {
        "key": "filteredWidgets",
        "label": "filtered Widgets字段"
      },
      {
        "key": "pageSize",
        "label": "page 大小"
      }
    ],
    "fields": [
      {
        "key": "widgets",
        "label": "widgets字段",
        "type": "input"
      },
      {
        "key": "selectedWidgets",
        "label": "selected Widgets字段",
        "type": "input"
      },
      {
        "key": "currentDashboard",
        "label": "current Dashboard字段",
        "type": "input"
      },
      {
        "key": "polling",
        "label": "polling字段",
        "type": "input"
      },
      {
        "key": "step",
        "label": "step字段",
        "type": "input"
      },
      {
        "key": "tableWidget",
        "label": "table Widget字段",
        "type": "input"
      },
      {
        "key": "filteredWidgets",
        "label": "filtered Widgets字段",
        "type": "input"
      },
      {
        "key": "pageSize",
        "label": "page 大小",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "widgets",
        "label": "widgets字段",
        "type": "input"
      },
      {
        "key": "selectedWidgets",
        "label": "selected Widgets字段",
        "type": "input"
      },
      {
        "key": "currentDashboard",
        "label": "current Dashboard字段",
        "type": "input"
      },
      {
        "key": "polling",
        "label": "polling字段",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "sample-bi-davinci::webapp/app/containers/Dashboard/components/DashboardItemForm.tsx#0",
        "widgets": "widgets字段-78",
        "selectedWidgets": "selected Widgets字段-73",
        "currentDashboard": "current Dashboard字段-26",
        "polling": "polling字段-96",
        "step": "step字段-29",
        "tableWidget": "table Widget字段-25",
        "filteredWidgets": "filtered Widgets字段-79",
        "pageSize": "page 大小-55",
        "currentPage": "current Page字段-91",
        "screenWidth": "screen Width字段-63",
        "nameFilterValue": "示例用户 A",
        "nameFilterDropdownVisible": "示例用户 A",
        "columnKey": "column 键值-98",
        "order": "排序-69",
        "selectedRowKeys": "selected Row Keys字段-34"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/containers/Dashboard/components/DashboardItemForm.tsx#1",
        "widgets": "widgets字段-57",
        "selectedWidgets": "selected Widgets字段-54",
        "currentDashboard": "current Dashboard字段-39",
        "polling": "polling字段-45",
        "step": "step字段-14",
        "tableWidget": "table Widget字段-34",
        "filteredWidgets": "filtered Widgets字段-96",
        "pageSize": "page 大小-48",
        "currentPage": "current Page字段-78",
        "screenWidth": "screen Width字段-86",
        "nameFilterValue": "示例用户 B",
        "nameFilterDropdownVisible": "示例用户 A",
        "columnKey": "column 键值-55",
        "order": "排序-96",
        "selectedRowKeys": "selected Row Keys字段-33"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/containers/Dashboard/components/DashboardItemForm.tsx#2",
        "widgets": "widgets字段-86",
        "selectedWidgets": "selected Widgets字段-79",
        "currentDashboard": "current Dashboard字段-52",
        "polling": "polling字段-88",
        "step": "step字段-65",
        "tableWidget": "table Widget字段-23",
        "filteredWidgets": "filtered Widgets字段-23",
        "pageSize": "page 大小-65",
        "currentPage": "current Page字段-31",
        "screenWidth": "screen Width字段-91",
        "nameFilterValue": "示例用户 C",
        "nameFilterDropdownVisible": "示例用户 B",
        "columnKey": "column 键值-80",
        "order": "排序-85",
        "selectedRowKeys": "selected Row Keys字段-88"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/containers/Dashboard/components/DashboardItemForm.tsx#3",
        "widgets": "widgets字段-43",
        "selectedWidgets": "selected Widgets字段-96",
        "currentDashboard": "current Dashboard字段-93",
        "polling": "polling字段-51",
        "step": "step字段-34",
        "tableWidget": "table Widget字段-90",
        "filteredWidgets": "filtered Widgets字段-76",
        "pageSize": "page 大小-70",
        "currentPage": "current Page字段-20",
        "screenWidth": "screen Width字段-30",
        "nameFilterValue": "示例用户 B",
        "nameFilterDropdownVisible": "示例用户 C",
        "columnKey": "column 键值-77",
        "order": "排序-56",
        "selectedRowKeys": "selected Row Keys字段-39"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/containers/Dashboard/components/DashboardItemForm.tsx#4",
        "widgets": "widgets字段-48",
        "selectedWidgets": "selected Widgets字段-39",
        "currentDashboard": "current Dashboard字段-72",
        "polling": "polling字段-94",
        "step": "step字段-59",
        "tableWidget": "table Widget字段-75",
        "filteredWidgets": "filtered Widgets字段-89",
        "pageSize": "page 大小-49",
        "currentPage": "current Page字段-41",
        "screenWidth": "screen Width字段-55",
        "nameFilterValue": "示例用户 B",
        "nameFilterDropdownVisible": "示例用户 C",
        "columnKey": "column 键值-12",
        "order": "排序-65",
        "selectedRowKeys": "selected Row Keys字段-42"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/containers/Dashboard/components/DashboardItemForm.tsx#5",
        "widgets": "widgets字段-93",
        "selectedWidgets": "selected Widgets字段-56",
        "currentDashboard": "current Dashboard字段-95",
        "polling": "polling字段-77",
        "step": "step字段-30",
        "tableWidget": "table Widget字段-18",
        "filteredWidgets": "filtered Widgets字段-26",
        "pageSize": "page 大小-76",
        "currentPage": "current Page字段-22",
        "screenWidth": "screen Width字段-98",
        "nameFilterValue": "示例用户 C",
        "nameFilterDropdownVisible": "示例用户 C",
        "columnKey": "column 键值-89",
        "order": "排序-34",
        "selectedRowKeys": "selected Row Keys字段-39"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/containers/Dashboard/components/DashboardItemForm.tsx#6",
        "widgets": "widgets字段-86",
        "selectedWidgets": "selected Widgets字段-33",
        "currentDashboard": "current Dashboard字段-48",
        "polling": "polling字段-80",
        "step": "step字段-33",
        "tableWidget": "table Widget字段-79",
        "filteredWidgets": "filtered Widgets字段-59",
        "pageSize": "page 大小-43",
        "currentPage": "current Page字段-33",
        "screenWidth": "screen Width字段-59",
        "nameFilterValue": "示例用户 C",
        "nameFilterDropdownVisible": "示例用户 C",
        "columnKey": "column 键值-22",
        "order": "排序-93",
        "selectedRowKeys": "selected Row Keys字段-86"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/containers/Dashboard/components/DashboardItemForm.tsx#7",
        "widgets": "widgets字段-43",
        "selectedWidgets": "selected Widgets字段-56",
        "currentDashboard": "current Dashboard字段-81",
        "polling": "polling字段-95",
        "step": "step字段-38",
        "tableWidget": "table Widget字段-94",
        "filteredWidgets": "filtered Widgets字段-34",
        "pageSize": "page 大小-30",
        "currentPage": "current Page字段-66",
        "screenWidth": "screen Width字段-16",
        "nameFilterValue": "示例用户 B",
        "nameFilterDropdownVisible": "示例用户 B",
        "columnKey": "column 键值-71",
        "order": "排序-36",
        "selectedRowKeys": "selected Row Keys字段-79"
      }
    ],
    "profile": {
      "exports": [
        "DashboardAction",
        "DashboardForm",
        "DashboardItemControlPanel",
        "default",
        "DashboardLinkageConfig",
        "DashboardToolbar"
      ],
      "imports": [
        "react",
        "antd",
        "containers",
        "utils",
        "assets",
        "rc-animate",
        "classnames",
        "components",
        "app"
      ],
      "elements": [
        "IDashboardActionProps",
        "IDashboardFormProps",
        "IFormedView",
        "IQueryConditions",
        "IDashboardLinkageConfigProps",
        "IDashboardToolbarProps",
        "ButtonProps"
      ],
      "props": [
        "onCheckUniqueName",
        "type",
        "form",
        "portalId",
        "viewId",
        "controls",
        "mapOptions",
        "onGetOptions",
        "onSearch",
        "onHide",
        "show",
        "onClose",
        "children",
        "widgets",
        "selectedWidgets",
        "polling",
        "step",
        "onWidgetSelect",
        "onPollingSelect",
        "currentDashboard",
        "currentItems",
        "currentItemsInfo",
        "linkages",
        "views"
      ],
      "state": [
        "popoverVisible",
        "linkageCascaderSource",
        "savingLinkageConfig"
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
    "confidence": 0.14
  },
  {
    "key": "sample-bi-davinci::webapp/app/containers/View",
    "label": "View",
    "name": "webapp/app/containers/View",
    "page": {
      "path": "/project/display/(preview)?",
      "rawPath": "/project/:projectId/display/:displayId/(preview)?",
      "name": "View",
      "kind": "detail",
      "dir": "webapp/app/containers/View",
      "from": "route",
      "content": {
        "labels": [],
        "stateKeys": [],
        "actions": [],
        "enums": [],
        "actionFns": [],
        "components": [
          {
            "name": "ModulePermission",
            "from": "../Account/components/checkModulePermission"
          },
          {
            "name": "CopyModal",
            "from": "./components/CopyModal"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "CopyModal",
        "label": "CopyModal",
        "dir": "webapp/app/containers/View/components/CopyModal.tsx",
        "type": "自研组件",
        "file": "webapp/app/containers/View/components/CopyModal.tsx",
        "lines": 121,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "CopyModal"
          ],
          "imports": [
            "react",
            "antd"
          ],
          "elements": [
            "IViewBase",
            "ICopyModalProps"
          ],
          "props": [
            "form",
            "fromView",
            "onCopy",
            "onCheckUniqueName"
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
        "name": "EditorBottom",
        "label": "编辑器",
        "dir": "webapp/app/containers/View/components/EditorBottom.tsx",
        "type": "自研组件",
        "file": "webapp/app/containers/View/components/EditorBottom.tsx",
        "lines": 72,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "EditorBottom"
          ],
          "imports": [
            "react",
            "antd"
          ],
          "elements": [
            "Row",
            "Col",
            "InputNumber"
          ],
          "props": [
            "sqlLimit",
            "loading",
            "nextDisabled",
            "onSetSqlLimit",
            "onExecuteSql",
            "onStepChange"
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
        "name": "EditorContainer",
        "label": "编辑器",
        "dir": "webapp/app/containers/View/components/EditorContainer.tsx",
        "type": "自研组件",
        "file": "webapp/app/containers/View/components/EditorContainer.tsx",
        "lines": 245,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "EditorContainer"
          ],
          "imports": [
            "react",
            "react-hot-loader",
            "utils",
            "libs"
          ],
          "elements": [
            "IEditorContainerProps",
            "HTMLDivElement",
            "IEditorContainerStates"
          ],
          "props": [
            "visible",
            "variable",
            "onVariableChange"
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
        "name": "EditorSteps",
        "label": "编辑器",
        "dir": "webapp/app/containers/View/components/EditorSteps.tsx",
        "type": "自研组件",
        "file": "webapp/app/containers/View/components/EditorSteps.tsx",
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
            "EditorSteps",
            "default"
          ],
          "imports": [
            "react",
            "antd"
          ],
          "elements": [
            "IEditorStepProps",
            "Steps",
            "Step"
          ],
          "props": [
            "current"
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
        "name": "ModelAuth",
        "label": "ModelAuth",
        "dir": "webapp/app/containers/View/components/ModelAuth.tsx",
        "type": "自研组件",
        "file": "webapp/app/containers/View/components/ModelAuth.tsx",
        "lines": 367,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 12,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "react",
            "classnames",
            "memoize-one",
            "antd",
            "utils",
            "components"
          ],
          "elements": [],
          "props": [
            "visible",
            "model",
            "variable",
            "sqlColumns",
            "roles",
            "viewRoles",
            "onModelChange",
            "onViewRoleChange",
            "onStepChange"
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
        "name": "ModelAuthModal",
        "label": "ModelAuthModal",
        "dir": "webapp/app/containers/View/components/ModelAuthModal.tsx",
        "type": "自研组件",
        "file": "webapp/app/containers/View/components/ModelAuthModal.tsx",
        "lines": 121,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.55,
        "columnCount": 6,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "ModelAuthModal"
          ],
          "imports": [
            "react",
            "antd"
          ],
          "elements": [
            "IModelAuthModalProps",
            "IModelAuthModalStates"
          ],
          "props": [
            "localAuth",
            "onSave",
            "onCancel",
            "model",
            "visible",
            "roleId",
            "auth"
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
        "name": "SourceTable",
        "label": "SourceTable",
        "dir": "webapp/app/containers/View/components/SourceTable.tsx",
        "type": "自研组件",
        "file": "webapp/app/containers/View/components/SourceTable.tsx",
        "lines": 289,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "SourceTable"
          ],
          "imports": [
            "react",
            "memoize-one",
            "antd",
            "containers",
            "app",
            "assets"
          ],
          "elements": [
            "ISourceTableProps",
            "HTMLInputElement",
            "Icon"
          ],
          "props": [
            "onViewChange",
            "children",
            "onSourceSelect",
            "view",
            "sources",
            "schema",
            "onDatabaseSelect",
            "onTableSelect"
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
        "name": "SqlEditor",
        "label": "编辑器",
        "dir": "webapp/app/containers/View/components/SqlEditor.tsx",
        "type": "自研组件",
        "file": "webapp/app/containers/View/components/SqlEditor.tsx",
        "lines": 106,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "SqlEditor"
          ],
          "imports": [
            "react",
            "lodash",
            "codemirror",
            "assets"
          ],
          "elements": [
            "ISqlEditorProps",
            "HTMLTextAreaElement"
          ],
          "props": [
            "onSqlChange",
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
        "name": "SqlPreview",
        "label": "审核",
        "dir": "webapp/app/containers/View/components/SqlPreview.tsx",
        "type": "自研组件",
        "file": "webapp/app/containers/View/components/SqlPreview.tsx",
        "lines": 128,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "SqlPreview"
          ],
          "imports": [
            "react",
            "react-dom",
            "memoize-one",
            "antd",
            "utils"
          ],
          "elements": [
            "ISqlPreviewProps",
            "ColumnProps"
          ],
          "props": [
            "loading",
            "response",
            "size"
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
        "name": "VariableModal",
        "label": "VariableModal",
        "dir": "webapp/app/containers/View/components/VariableModal.tsx",
        "type": "自研组件",
        "file": "webapp/app/containers/View/components/VariableModal.tsx",
        "lines": 329,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "VariableModal"
          ],
          "imports": [
            "react",
            "antd",
            "components",
            "containers",
            "utils"
          ],
          "elements": [
            "IVariableModalProps",
            "Option"
          ],
          "props": [
            "channels",
            "tenants",
            "bizs",
            "onLoadDacTenants",
            "onLoadDacBizs"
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
        "name": "ViewVariableList",
        "label": "列表页",
        "dir": "webapp/app/containers/View/components/ViewVariableList.tsx",
        "type": "自研组件",
        "file": "webapp/app/containers/View/components/ViewVariableList.tsx",
        "lines": 78,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "ViewVariableList"
          ],
          "imports": [
            "react",
            "antd",
            "containers"
          ],
          "elements": [
            "IViewVariableListProps",
            "Tooltip",
            "Icon",
            "Popconfirm",
            "Tag"
          ],
          "props": [
            "onEdit",
            "onDelete",
            "variables"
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
    "columns": [
      {
        "key": "name",
        "label": "名称"
      },
      {
        "key": "values",
        "label": "values字段"
      },
      {
        "key": "enable",
        "label": "enable字段"
      },
      {
        "key": "variable",
        "label": "variable字段"
      },
      {
        "key": "visible",
        "label": "visible字段"
      },
      {
        "key": "model",
        "label": "型号"
      },
      {
        "key": "sqlColumns",
        "label": "sql Columns字段"
      },
      {
        "key": "roles",
        "label": "roles字段"
      }
    ],
    "fields": [
      {
        "key": "name",
        "label": "名称",
        "type": "input"
      },
      {
        "key": "values",
        "label": "values字段",
        "type": "input"
      },
      {
        "key": "enable",
        "label": "enable字段",
        "type": "input"
      },
      {
        "key": "variable",
        "label": "variable字段",
        "type": "input"
      },
      {
        "key": "visible",
        "label": "visible字段",
        "type": "input"
      },
      {
        "key": "model",
        "label": "型号",
        "type": "input"
      },
      {
        "key": "sqlColumns",
        "label": "sql Columns字段",
        "type": "input"
      },
      {
        "key": "roles",
        "label": "roles字段",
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
        "key": "values",
        "label": "values字段",
        "type": "input"
      },
      {
        "key": "enable",
        "label": "enable字段",
        "type": "input"
      },
      {
        "key": "variable",
        "label": "variable字段",
        "type": "input"
      }
    ],
    "actions": [
      {
        "label": "取 消"
      },
      {
        "label": "保 存"
      }
    ],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "sample-bi-davinci::webapp/app/containers/View/components/ModelAuth.tsx#0",
        "name": "示例用户 A",
        "values": "517",
        "enable": "enable字段-77",
        "variable": "variable字段-10",
        "visible": "visible字段-42",
        "model": "型号-47",
        "sqlColumns": "sql Columns字段-85",
        "roles": "roles字段-93",
        "viewRoles": "view Roles字段-30",
        "modalVisible": "modal Visible字段-99",
        "selectedRoleId": "selected 角色 ID-54",
        "selectedColumnAuth": "selected Column Auth字段-31"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/containers/View/components/ModelAuth.tsx#1",
        "name": "示例用户 B",
        "values": "250",
        "enable": "enable字段-20",
        "variable": "variable字段-99",
        "visible": "visible字段-47",
        "model": "型号-82",
        "sqlColumns": "sql Columns字段-14",
        "roles": "roles字段-24",
        "viewRoles": "view Roles字段-49",
        "modalVisible": "modal Visible字段-86",
        "selectedRoleId": "selected 角色 ID-75",
        "selectedColumnAuth": "selected Column Auth字段-28"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/containers/View/components/ModelAuth.tsx#2",
        "name": "示例用户 B",
        "values": "219",
        "enable": "enable字段-41",
        "variable": "variable字段-90",
        "visible": "visible字段-56",
        "model": "型号-95",
        "sqlColumns": "sql Columns字段-51",
        "roles": "roles字段-47",
        "viewRoles": "view Roles字段-10",
        "modalVisible": "modal Visible字段-41",
        "selectedRoleId": "selected 角色 ID-46",
        "selectedColumnAuth": "selected Column Auth字段-37"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/containers/View/components/ModelAuth.tsx#3",
        "name": "示例用户 C",
        "values": "520",
        "enable": "enable字段-66",
        "variable": "variable字段-43",
        "visible": "visible字段-89",
        "model": "型号-90",
        "sqlColumns": "sql Columns字段-50",
        "roles": "roles字段-96",
        "viewRoles": "view Roles字段-85",
        "modalVisible": "modal Visible字段-82",
        "selectedRoleId": "selected 角色 ID-13",
        "selectedColumnAuth": "selected Column Auth字段-30"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/containers/View/components/ModelAuth.tsx#4",
        "name": "示例用户 C",
        "values": "601",
        "enable": "enable字段-83",
        "variable": "variable字段-78",
        "visible": "visible字段-68",
        "model": "型号-77",
        "sqlColumns": "sql Columns字段-41",
        "roles": "roles字段-89",
        "viewRoles": "view Roles字段-26",
        "modalVisible": "modal Visible字段-71",
        "selectedRoleId": "selected 角色 ID-28",
        "selectedColumnAuth": "selected Column Auth字段-69"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/containers/View/components/ModelAuth.tsx#5",
        "name": "示例用户 C",
        "values": "650",
        "enable": "enable字段-20",
        "variable": "variable字段-93",
        "visible": "visible字段-89",
        "model": "型号-46",
        "sqlColumns": "sql Columns字段-40",
        "roles": "roles字段-36",
        "viewRoles": "view Roles字段-37",
        "modalVisible": "modal Visible字段-82",
        "selectedRoleId": "selected 角色 ID-25",
        "selectedColumnAuth": "selected Column Auth字段-36"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/containers/View/components/ModelAuth.tsx#6",
        "name": "示例用户 C",
        "values": "455",
        "enable": "enable字段-51",
        "variable": "variable字段-76",
        "visible": "visible字段-94",
        "model": "型号-63",
        "sqlColumns": "sql Columns字段-21",
        "roles": "roles字段-61",
        "viewRoles": "view Roles字段-26",
        "modalVisible": "modal Visible字段-97",
        "selectedRoleId": "selected 角色 ID-10",
        "selectedColumnAuth": "selected Column Auth字段-55"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/containers/View/components/ModelAuth.tsx#7",
        "name": "示例用户 C",
        "values": "864",
        "enable": "enable字段-86",
        "variable": "variable字段-17",
        "visible": "visible字段-87",
        "model": "型号-62",
        "sqlColumns": "sql Columns字段-72",
        "roles": "roles字段-72",
        "viewRoles": "view Roles字段-63",
        "modalVisible": "modal Visible字段-18",
        "selectedRoleId": "selected 角色 ID-81",
        "selectedColumnAuth": "selected Column Auth字段-94"
      }
    ],
    "profile": {
      "exports": [
        "CopyModal",
        "EditorBottom",
        "EditorContainer",
        "EditorSteps",
        "default",
        "ModelAuthModal",
        "SourceTable",
        "SqlEditor",
        "SqlPreview",
        "VariableModal",
        "ViewVariableList"
      ],
      "imports": [
        "react",
        "antd",
        "react-hot-loader",
        "utils",
        "libs",
        "classnames",
        "memoize-one",
        "components",
        "containers",
        "app",
        "assets",
        "lodash",
        "codemirror",
        "react-dom"
      ],
      "elements": [
        "IViewBase",
        "ICopyModalProps",
        "Row",
        "Col",
        "InputNumber",
        "IEditorContainerProps",
        "HTMLDivElement",
        "IEditorContainerStates",
        "IEditorStepProps",
        "Steps",
        "Step",
        "IModelAuthModalProps",
        "IModelAuthModalStates",
        "ISourceTableProps",
        "HTMLInputElement",
        "Icon",
        "ISqlEditorProps",
        "HTMLTextAreaElement",
        "ISqlPreviewProps",
        "ColumnProps",
        "IVariableModalProps",
        "Option",
        "IViewVariableListProps",
        "Tooltip",
        "Popconfirm",
        "Tag"
      ],
      "props": [
        "form",
        "fromView",
        "onCopy",
        "onCheckUniqueName",
        "sqlLimit",
        "loading",
        "nextDisabled",
        "onSetSqlLimit",
        "onExecuteSql",
        "onStepChange",
        "visible",
        "variable",
        "onVariableChange",
        "current",
        "model",
        "sqlColumns",
        "roles",
        "viewRoles",
        "onModelChange",
        "onViewRoleChange",
        "localAuth",
        "onSave",
        "onCancel",
        "roleId"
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
    "confidence": 0.08
  },
  {
    "key": "sample-bi-davinci::webapp/app/containers/Widget",
    "label": "Widget",
    "name": "webapp/app/containers/Widget",
    "page": {
      "path": "/widget",
      "rawPath": "/widget",
      "name": "Widget",
      "kind": "other",
      "dir": "webapp/app/containers/Widget",
      "from": "dir",
      "content": null
    },
    "modules": [
      {
        "name": "Loadable",
        "label": "Loadable",
        "dir": "webapp/app/containers/Widget/Loadable.tsx",
        "type": "自研组件",
        "file": "webapp/app/containers/Widget/Loadable.tsx",
        "lines": 16,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Widget",
            "WidgetList",
            "Workbench"
          ],
          "imports": [
            "react",
            "utils",
            "antd"
          ],
          "elements": [
            "Skeleton"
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
        "name": "ComputedConfigForm",
        "label": "配置中心",
        "dir": "webapp/app/containers/Widget/components/ComputedConfigForm.tsx",
        "type": "自研组件",
        "file": "webapp/app/containers/Widget/components/ComputedConfigForm.tsx",
        "lines": 488,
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
            "utils",
            "assets",
            "codemirror"
          ],
          "elements": [],
          "props": [
            "form",
            "onSave",
            "onClose",
            "categories",
            "queryInfo",
            "selectedComputed"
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
        "name": "VariableConfigForm",
        "label": "配置中心",
        "dir": "webapp/app/containers/Widget/components/VariableConfigForm.tsx",
        "type": "自研组件",
        "file": "webapp/app/containers/Widget/components/VariableConfigForm.tsx",
        "lines": 455,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 9,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "VariableConfigForm"
          ],
          "imports": [
            "react",
            "antd",
            "utils",
            "assets"
          ],
          "elements": [
            "IVariableConfigFormProps"
          ],
          "props": [
            "form",
            "queryInfo",
            "control",
            "onSave",
            "onClose"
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
        "name": "VariableConfigTable",
        "label": "配置中心",
        "dir": "webapp/app/containers/Widget/components/VariableConfigTable.tsx",
        "type": "自研组件",
        "file": "webapp/app/containers/Widget/components/VariableConfigTable.tsx",
        "lines": 258,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 7,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "VariableConfigTable"
          ],
          "imports": [
            "react",
            "antd",
            "assets"
          ],
          "elements": [
            "IVariableConfigTableProps"
          ],
          "props": [
            "onChangeRelatedComponent",
            "form",
            "dataSource",
            "variableSource",
            "hasRelatedComponent",
            "chosenType",
            "isMultiple",
            "onAddConfigValue",
            "onChangeConfigValueStatus",
            "onUpdateConfigValue",
            "onDeleteConfigValue"
          ],
          "state": [
            "isRelationcCtrl"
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
        "name": "WidgetSelector",
        "label": "WidgetSelector",
        "dir": "webapp/app/containers/Widget/components/WidgetSelector.tsx",
        "type": "自研组件",
        "file": "webapp/app/containers/Widget/components/WidgetSelector.tsx",
        "lines": 218,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "WidgetSelector"
          ],
          "imports": [
            "react",
            "classnames",
            "antd"
          ],
          "elements": [
            "IWidgetSelectorProps"
          ],
          "props": [
            "widgets",
            "multiple",
            "widgetsSelected",
            "onWidgetsSelect"
          ],
          "state": [
            "screenWidth",
            "kwWidget",
            "pageSize",
            "currentPage",
            "showSelected"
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
        "key": "form",
        "label": "form字段"
      },
      {
        "key": "queryInfo",
        "label": "query Info字段"
      },
      {
        "key": "control",
        "label": "control字段"
      },
      {
        "key": "variableNumber",
        "label": "variable 编号"
      },
      {
        "key": "chosenType",
        "label": "chosen 类型"
      },
      {
        "key": "tableVisible",
        "label": "table Visible字段"
      },
      {
        "key": "hasRelatedComponent",
        "label": "has Related Component字段"
      },
      {
        "key": "tableSource",
        "label": "table 来源"
      }
    ],
    "fields": [
      {
        "key": "form",
        "label": "form字段",
        "type": "input"
      },
      {
        "key": "queryInfo",
        "label": "query Info字段",
        "type": "input"
      },
      {
        "key": "control",
        "label": "control字段",
        "type": "input"
      },
      {
        "key": "variableNumber",
        "label": "variable 编号",
        "type": "input"
      },
      {
        "key": "chosenType",
        "label": "chosen 类型",
        "type": "input"
      },
      {
        "key": "tableVisible",
        "label": "table Visible字段",
        "type": "input"
      },
      {
        "key": "hasRelatedComponent",
        "label": "has Related Component字段",
        "type": "input"
      },
      {
        "key": "tableSource",
        "label": "table 来源",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "form",
        "label": "form字段",
        "type": "input"
      },
      {
        "key": "queryInfo",
        "label": "query Info字段",
        "type": "input"
      },
      {
        "key": "control",
        "label": "control字段",
        "type": "input"
      },
      {
        "key": "variableNumber",
        "label": "variable 编号",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "sample-bi-davinci::webapp/app/containers/Widget/components/VariableConfigForm.tsx#0",
        "form": "form字段-74",
        "queryInfo": "query Info字段-62",
        "control": "control字段-61",
        "variableNumber": "va-7754",
        "chosenType": "chosen 类型-92",
        "tableVisible": "table Visible字段-86",
        "hasRelatedComponent": "has Related Component字段-28",
        "tableSource": "table 来源-83",
        "isMultiple": "is Multiple字段-54"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/containers/Widget/components/VariableConfigForm.tsx#1",
        "form": "form字段-33",
        "queryInfo": "query Info字段-51",
        "control": "control字段-64",
        "variableNumber": "va-1046",
        "chosenType": "chosen 类型-99",
        "tableVisible": "table Visible字段-17",
        "hasRelatedComponent": "has Related Component字段-75",
        "tableSource": "table 来源-92",
        "isMultiple": "is Multiple字段-53"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/containers/Widget/components/VariableConfigForm.tsx#2",
        "form": "form字段-88",
        "queryInfo": "query Info字段-16",
        "control": "control字段-75",
        "variableNumber": "va-2774",
        "chosenType": "chosen 类型-52",
        "tableVisible": "table Visible字段-62",
        "hasRelatedComponent": "has Related Component字段-44",
        "tableSource": "table 来源-47",
        "isMultiple": "is Multiple字段-54"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/containers/Widget/components/VariableConfigForm.tsx#3",
        "form": "form字段-21",
        "queryInfo": "query Info字段-51",
        "control": "control字段-42",
        "variableNumber": "va-3395",
        "chosenType": "chosen 类型-93",
        "tableVisible": "table Visible字段-49",
        "hasRelatedComponent": "has Related Component字段-21",
        "tableSource": "table 来源-26",
        "isMultiple": "is Multiple字段-31"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/containers/Widget/components/VariableConfigForm.tsx#4",
        "form": "form字段-10",
        "queryInfo": "query Info字段-98",
        "control": "control字段-51",
        "variableNumber": "va-9073",
        "chosenType": "chosen 类型-76",
        "tableVisible": "table Visible字段-56",
        "hasRelatedComponent": "has Related Component字段-38",
        "tableSource": "table 来源-85",
        "isMultiple": "is Multiple字段-14"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/containers/Widget/components/VariableConfigForm.tsx#5",
        "form": "form字段-67",
        "queryInfo": "query Info字段-19",
        "control": "control字段-16",
        "variableNumber": "va-6709",
        "chosenType": "chosen 类型-13",
        "tableVisible": "table Visible字段-81",
        "hasRelatedComponent": "has Related Component字段-87",
        "tableSource": "table 来源-82",
        "isMultiple": "is Multiple字段-17"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/containers/Widget/components/VariableConfigForm.tsx#6",
        "form": "form字段-52",
        "queryInfo": "query Info字段-82",
        "control": "control字段-91",
        "variableNumber": "va-7973",
        "chosenType": "chosen 类型-48",
        "tableVisible": "table Visible字段-12",
        "hasRelatedComponent": "has Related Component字段-96",
        "tableSource": "table 来源-71",
        "isMultiple": "is Multiple字段-16"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/containers/Widget/components/VariableConfigForm.tsx#7",
        "form": "form字段-13",
        "queryInfo": "query Info字段-73",
        "control": "control字段-52",
        "variableNumber": "va-7313",
        "chosenType": "chosen 类型-25",
        "tableVisible": "table Visible字段-45",
        "hasRelatedComponent": "has Related Component字段-53",
        "tableSource": "table 来源-40",
        "isMultiple": "is Multiple字段-21"
      }
    ],
    "profile": {
      "exports": [
        "Widget",
        "WidgetList",
        "Workbench",
        "VariableConfigForm",
        "VariableConfigTable",
        "WidgetSelector"
      ],
      "imports": [
        "react",
        "utils",
        "antd",
        "assets",
        "codemirror",
        "classnames"
      ],
      "elements": [
        "Skeleton",
        "IVariableConfigFormProps",
        "IVariableConfigTableProps",
        "IWidgetSelectorProps"
      ],
      "props": [
        "form",
        "onSave",
        "onClose",
        "categories",
        "queryInfo",
        "selectedComputed",
        "control",
        "onChangeRelatedComponent",
        "dataSource",
        "variableSource",
        "hasRelatedComponent",
        "chosenType",
        "isMultiple",
        "onAddConfigValue",
        "onChangeConfigValueStatus",
        "onUpdateConfigValue",
        "onDeleteConfigValue",
        "widgets",
        "multiple",
        "widgetsSelected",
        "onWidgetsSelect"
      ],
      "state": [
        "isRelationcCtrl",
        "screenWidth",
        "kwWidget",
        "pageSize",
        "currentPage",
        "showSelected"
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
    "confidence": 0.21
  },
  {
    "key": "sample-bi-davinci::webapp/app/containers/Viz",
    "label": "Viz",
    "name": "webapp/app/containers/Viz",
    "page": {
      "path": "/viz",
      "rawPath": "/viz",
      "name": "Viz",
      "kind": "other",
      "dir": "webapp/app/containers/Viz",
      "from": "dir",
      "content": null
    },
    "modules": [
      {
        "name": "DashboardConfigModal",
        "label": "仪表盘",
        "dir": "webapp/app/containers/Viz/components/DashboardConfigModal.tsx",
        "type": "自研组件",
        "file": "webapp/app/containers/Viz/components/DashboardConfigModal.tsx",
        "lines": 124,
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
            "antd"
          ],
          "elements": [
            "IDashboardWithRole",
            "IDashboardConfigModalProps"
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
        "name": "DisplayFormModal",
        "label": "表单",
        "dir": "webapp/app/containers/Viz/components/DisplayFormModal.tsx",
        "type": "自研组件",
        "file": "webapp/app/containers/Viz/components/DisplayFormModal.tsx",
        "lines": 222,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 6,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "DisplayFormModal"
          ],
          "imports": [
            "react",
            "antd",
            "containers",
            "assets"
          ],
          "elements": [
            "IDisplayFormModalProps"
          ],
          "props": [
            "display",
            "projectId",
            "visible",
            "loading",
            "type",
            "onCheckName",
            "onSave",
            "onCancel",
            "onChangePermission"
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
        "name": "DisplayList",
        "label": "列表页",
        "dir": "webapp/app/containers/Viz/components/DisplayList.tsx",
        "type": "自研组件",
        "file": "webapp/app/containers/Viz/components/DisplayList.tsx",
        "lines": 287,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "DisplayList"
          ],
          "imports": [
            "react",
            "classnames",
            "reselect",
            "containers",
            "react-redux",
            "redux",
            "antd"
          ],
          "elements": [
            "IDisplayListProps"
          ],
          "props": [],
          "state": [
            "editingDisplay",
            "modalLoading",
            "formType",
            "formVisible",
            "exludeRoles"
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
        "name": "PollingConfig",
        "label": "配置中心",
        "dir": "webapp/app/containers/Viz/components/PollingConfig.tsx",
        "type": "自研组件",
        "file": "webapp/app/containers/Viz/components/PollingConfig.tsx",
        "lines": 83,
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
            "antd"
          ],
          "elements": [
            "FormItemProps",
            "PollingSetting",
            "PollingConfigProps",
            "Row",
            "Col",
            "FormItem",
            "Option"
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
        "name": "PortalForm",
        "label": "表单",
        "dir": "webapp/app/containers/Viz/components/PortalForm.tsx",
        "type": "自研组件",
        "file": "webapp/app/containers/Viz/components/PortalForm.tsx",
        "lines": 152,
        "fileCount": 1,
        "empty": "",
        "pattern": "dashboard",
        "patternLabel": "仪表盘",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "PortalForm"
          ],
          "imports": [
            "react",
            "antd",
            "assets"
          ],
          "elements": [
            "IProtalListProps"
          ],
          "props": [
            "onCheckUniqueName",
            "type",
            "form",
            "projectId",
            "onChangePermission"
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
        "name": "PortalList",
        "label": "列表页",
        "dir": "webapp/app/containers/Viz/components/PortalList.tsx",
        "type": "自研组件",
        "file": "webapp/app/containers/Viz/components/PortalList.tsx",
        "lines": 318,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "PortalList"
          ],
          "imports": [
            "react",
            "classnames",
            "reselect",
            "redux",
            "react-redux",
            "antd",
            "containers"
          ],
          "elements": [
            "IPortalListProps"
          ],
          "props": [
            "projectId",
            "portals",
            "projectRoles",
            "currentProject",
            "onPortalClick",
            "onAdd",
            "onEdit",
            "onDelete",
            "onExcludeRoles",
            "onCheckUniqueName"
          ],
          "state": [
            "modalLoading",
            "formType",
            "formVisible",
            "exludeRoles"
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
        "name": "Item",
        "label": "Item",
        "dir": "webapp/app/containers/Viz/components/SlideThumbnail/Item.tsx",
        "type": "自研组件",
        "file": "webapp/app/containers/Viz/components/SlideThumbnail/Item.tsx",
        "lines": 94,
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
          "elements": [
            "ISlideThumbnailProps"
          ],
          "props": [
            "slide",
            "serial",
            "current",
            "selected",
            "onSelect"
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
        "name": "List",
        "label": "列表页",
        "dir": "webapp/app/containers/Viz/components/SlideThumbnail/List.tsx",
        "type": "自研组件",
        "file": "webapp/app/containers/Viz/components/SlideThumbnail/List.tsx",
        "lines": 102,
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
            "antd"
          ],
          "elements": [
            "ISlideThumbnailListProps"
          ],
          "props": [
            "slides",
            "currentSlideId",
            "selectedSlideIds",
            "onSelect",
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
      },
      {
        "name": "WidgetSelectModal",
        "label": "WidgetSelectModal",
        "dir": "webapp/app/containers/Viz/components/WidgetSelectModal.tsx",
        "type": "自研组件",
        "file": "webapp/app/containers/Viz/components/WidgetSelectModal.tsx",
        "lines": 123,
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
            "containers"
          ],
          "elements": [
            "IWidgetSelectModalProps",
            "WrappedFormUtils",
            "PollingSetting"
          ],
          "props": [
            "visible",
            "loading",
            "multiple",
            "widgets",
            "onOk",
            "onCancel"
          ],
          "state": [
            "currentStep",
            "selectedWidgets"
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
        "key": "projectId",
        "label": "项目 ID"
      },
      {
        "key": "display",
        "label": "display字段"
      },
      {
        "key": "visible",
        "label": "visible字段"
      },
      {
        "key": "loading",
        "label": "loading字段"
      },
      {
        "key": "exludeRoles",
        "label": "exlude Roles字段"
      },
      {
        "key": "e",
        "label": "e字段"
      }
    ],
    "fields": [
      {
        "key": "f_1",
        "label": "数据刷新模式",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "f_1",
        "label": "数据刷新模式",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "sample-bi-davinci::webapp/app/containers/Viz/components/DisplayFormModal.tsx#0",
        "projectId": "项目 ID-48",
        "display": "display字段-12",
        "visible": "visible字段-58",
        "loading": "loading字段-82",
        "exludeRoles": "exlude Roles字段-22",
        "e": "e字段-47"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/containers/Viz/components/DisplayFormModal.tsx#1",
        "projectId": "项目 ID-29",
        "display": "display字段-61",
        "visible": "visible字段-31",
        "loading": "loading字段-11",
        "exludeRoles": "exlude Roles字段-65",
        "e": "e字段-94"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/containers/Viz/components/DisplayFormModal.tsx#2",
        "projectId": "项目 ID-72",
        "display": "display字段-16",
        "visible": "visible字段-20",
        "loading": "loading字段-64",
        "exludeRoles": "exlude Roles字段-42",
        "e": "e字段-89"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/containers/Viz/components/DisplayFormModal.tsx#3",
        "projectId": "项目 ID-19",
        "display": "display字段-35",
        "visible": "visible字段-29",
        "loading": "loading字段-63",
        "exludeRoles": "exlude Roles字段-49",
        "e": "e字段-64"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/containers/Viz/components/DisplayFormModal.tsx#4",
        "projectId": "项目 ID-90",
        "display": "display字段-18",
        "visible": "visible字段-94",
        "loading": "loading字段-38",
        "exludeRoles": "exlude Roles字段-90",
        "e": "e字段-11"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/containers/Viz/components/DisplayFormModal.tsx#5",
        "projectId": "项目 ID-69",
        "display": "display字段-81",
        "visible": "visible字段-13",
        "loading": "loading字段-43",
        "exludeRoles": "exlude Roles字段-47",
        "e": "e字段-56"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/containers/Viz/components/DisplayFormModal.tsx#6",
        "projectId": "项目 ID-14",
        "display": "display字段-88",
        "visible": "visible字段-18",
        "loading": "loading字段-94",
        "exludeRoles": "exlude Roles字段-72",
        "e": "e字段-35"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/containers/Viz/components/DisplayFormModal.tsx#7",
        "projectId": "项目 ID-97",
        "display": "display字段-61",
        "visible": "visible字段-57",
        "loading": "loading字段-43",
        "exludeRoles": "exlude Roles字段-37",
        "e": "e字段-62"
      }
    ],
    "profile": {
      "exports": [
        "DisplayFormModal",
        "DisplayList",
        "PortalForm",
        "PortalList"
      ],
      "imports": [
        "react",
        "antd",
        "containers",
        "assets",
        "classnames",
        "reselect",
        "react-redux",
        "redux"
      ],
      "elements": [
        "IDashboardWithRole",
        "IDashboardConfigModalProps",
        "IDisplayFormModalProps",
        "IDisplayListProps",
        "FormItemProps",
        "PollingSetting",
        "PollingConfigProps",
        "Row",
        "Col",
        "FormItem",
        "Option",
        "IProtalListProps",
        "IPortalListProps",
        "ISlideThumbnailProps",
        "ISlideThumbnailListProps",
        "IWidgetSelectModalProps",
        "WrappedFormUtils"
      ],
      "props": [
        "display",
        "projectId",
        "visible",
        "loading",
        "type",
        "onCheckName",
        "onSave",
        "onCancel",
        "onChangePermission",
        "onCheckUniqueName",
        "form",
        "portals",
        "projectRoles",
        "currentProject",
        "onPortalClick",
        "onAdd",
        "onEdit",
        "onDelete",
        "onExcludeRoles",
        "slide",
        "serial",
        "current",
        "selected",
        "onSelect"
      ],
      "state": [
        "editingDisplay",
        "modalLoading",
        "formType",
        "formVisible",
        "exludeRoles",
        "currentStep",
        "selectedWidgets"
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
    "confidence": 0.07
  },
  {
    "key": "sample-bi-davinci::Linkages",
    "label": "Linkages",
    "name": "Linkages",
    "page": null,
    "modules": [
      {
        "name": "LinkageConfig",
        "label": "配置中心",
        "dir": "webapp/app/components/Linkages/LinkageConfig.tsx",
        "type": "自研组件",
        "file": "webapp/app/components/Linkages/LinkageConfig.tsx",
        "lines": 288,
        "fileCount": 1,
        "empty": "",
        "pattern": "dashboard",
        "patternLabel": "仪表盘",
        "confidence": 0.35,
        "columnCount": 5,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "LinkageConfig"
          ],
          "imports": [
            "react",
            "classnames",
            "echarts",
            "antd",
            "app",
            "utils",
            "assets"
          ],
          "elements": [
            "ILinkageConfigProps"
          ],
          "props": [
            "linkages",
            "saving",
            "onGetWidgetInfo",
            "cascaderSource",
            "onSave"
          ],
          "state": [
            "formVisible",
            "localLinkages"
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
        "name": "LinkageForm",
        "label": "表单",
        "dir": "webapp/app/components/Linkages/LinkageForm.tsx",
        "type": "自研组件",
        "file": "webapp/app/components/Linkages/LinkageForm.tsx",
        "lines": 158,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 5,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "LinkageForm"
          ],
          "imports": [
            "react",
            "antd",
            "app",
            "utils"
          ],
          "elements": [
            "ILinkageFormProps"
          ],
          "props": [
            "form",
            "cascaderSource"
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
    "pattern": "dashboard",
    "patternLabel": "仪表盘",
    "columns": [
      {
        "key": "cascaderSource",
        "label": "cascader 来源"
      },
      {
        "key": "linkages",
        "label": "linkages字段"
      },
      {
        "key": "saving",
        "label": "saving字段"
      },
      {
        "key": "formVisible",
        "label": "form Visible字段"
      },
      {
        "key": "localLinkages",
        "label": "local Linkages字段"
      }
    ],
    "fields": [
      {
        "key": "cascaderSource",
        "label": "cascader 来源",
        "type": "input"
      },
      {
        "key": "linkages",
        "label": "linkages字段",
        "type": "input"
      },
      {
        "key": "saving",
        "label": "saving字段",
        "type": "input"
      },
      {
        "key": "formVisible",
        "label": "form Visible字段",
        "type": "input"
      },
      {
        "key": "localLinkages",
        "label": "local Linkages字段",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "cascaderSource",
        "label": "cascader 来源",
        "type": "input"
      },
      {
        "key": "linkages",
        "label": "linkages字段",
        "type": "input"
      },
      {
        "key": "saving",
        "label": "saving字段",
        "type": "input"
      },
      {
        "key": "formVisible",
        "label": "form Visible字段",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "sample-bi-davinci::webapp/app/components/Linkages/LinkageConfig.tsx#0",
        "cascaderSource": "cascader 来源-77",
        "linkages": "linkages字段-10",
        "saving": "saving字段-10",
        "formVisible": "form Visible字段-72",
        "localLinkages": "local Linkages字段-39"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/components/Linkages/LinkageConfig.tsx#1",
        "cascaderSource": "cascader 来源-54",
        "linkages": "linkages字段-27",
        "saving": "saving字段-29",
        "formVisible": "form Visible字段-49",
        "localLinkages": "local Linkages字段-98"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/components/Linkages/LinkageConfig.tsx#2",
        "cascaderSource": "cascader 来源-75",
        "linkages": "linkages字段-98",
        "saving": "saving字段-86",
        "formVisible": "form Visible字段-62",
        "localLinkages": "local Linkages字段-19"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/components/Linkages/LinkageConfig.tsx#3",
        "cascaderSource": "cascader 来源-76",
        "linkages": "linkages字段-35",
        "saving": "saving字段-73",
        "formVisible": "form Visible字段-31",
        "localLinkages": "local Linkages字段-50"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/components/Linkages/LinkageConfig.tsx#4",
        "cascaderSource": "cascader 来源-21",
        "linkages": "linkages字段-78",
        "saving": "saving字段-10",
        "formVisible": "form Visible字段-50",
        "localLinkages": "local Linkages字段-17"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/components/Linkages/LinkageConfig.tsx#5",
        "cascaderSource": "cascader 来源-34",
        "linkages": "linkages字段-43",
        "saving": "saving字段-73",
        "formVisible": "form Visible字段-49",
        "localLinkages": "local Linkages字段-50"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/components/Linkages/LinkageConfig.tsx#6",
        "cascaderSource": "cascader 来源-71",
        "linkages": "linkages字段-50",
        "saving": "saving字段-88",
        "formVisible": "form Visible字段-18",
        "localLinkages": "local Linkages字段-29"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/components/Linkages/LinkageConfig.tsx#7",
        "cascaderSource": "cascader 来源-90",
        "linkages": "linkages字段-27",
        "saving": "saving字段-13",
        "formVisible": "form Visible字段-49",
        "localLinkages": "local Linkages字段-20"
      }
    ],
    "profile": {
      "exports": [
        "LinkageConfig",
        "LinkageForm"
      ],
      "imports": [
        "react",
        "classnames",
        "echarts",
        "antd",
        "app",
        "utils",
        "assets"
      ],
      "elements": [
        "ILinkageConfigProps",
        "ILinkageFormProps"
      ],
      "props": [
        "linkages",
        "saving",
        "onGetWidgetInfo",
        "cascaderSource",
        "onSave",
        "form"
      ],
      "state": [
        "formVisible",
        "localLinkages"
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
    "confidence": 0.35
  },
  {
    "key": "sample-bi-davinci::webapp/app/containers/Source",
    "label": "Source",
    "name": "webapp/app/containers/Source",
    "page": {
      "path": "/source",
      "rawPath": "/source",
      "name": "Source",
      "kind": "other",
      "dir": "webapp/app/containers/Source",
      "from": "dir",
      "content": {
        "labels": [],
        "stateKeys": [],
        "actions": [],
        "enums": [],
        "actionFns": [],
        "components": [
          {
            "name": "SourceConfigModal",
            "from": "./components/SourceConfigModal"
          },
          {
            "name": "UploadCsvModal",
            "from": "./components/UploadCsvModal"
          },
          {
            "name": "ResetConnectionModal",
            "from": "./components/ResetConnectionModal"
          },
          {
            "name": "ModulePermission",
            "from": "../Account/components/checkModulePermission"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "ResetConnectionModal",
        "label": "ResetConnectionModal",
        "dir": "webapp/app/containers/Source/components/ResetConnectionModal.tsx",
        "type": "自研组件",
        "file": "webapp/app/containers/Source/components/ResetConnectionModal.tsx",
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
            "antd"
          ],
          "elements": [
            "IResetConnectionModalProps"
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
        "name": "SourceConfigModal",
        "label": "配置中心",
        "dir": "webapp/app/containers/Source/components/SourceConfigModal.tsx",
        "type": "自研组件",
        "file": "webapp/app/containers/Source/components/SourceConfigModal.tsx",
        "lines": 410,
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
            "lodash",
            "antd",
            "components",
            "assets"
          ],
          "elements": [
            "ISourceFormValues"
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
        "name": "UploadCsvModal",
        "label": "文件管理",
        "dir": "webapp/app/containers/Source/components/UploadCsvModal.tsx",
        "type": "自研组件",
        "file": "webapp/app/containers/Source/components/UploadCsvModal.tsx",
        "lines": 219,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 5,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "UploadCsvForm"
          ],
          "imports": [
            "react",
            "classnames",
            "antd"
          ],
          "elements": [
            "IUploadCsvFormProps"
          ],
          "props": [
            "form",
            "csvMeta",
            "visible",
            "step",
            "uploadProps",
            "onStepChange",
            "onUpload",
            "onClose",
            "onAfterClose"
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
        "key": "visible",
        "label": "visible字段"
      },
      {
        "key": "step",
        "label": "step字段"
      },
      {
        "key": "uploadProps",
        "label": "upload Props字段"
      },
      {
        "key": "csvMeta",
        "label": "csv Meta字段"
      },
      {
        "key": "values",
        "label": "values字段"
      }
    ],
    "fields": [
      {
        "key": "visible",
        "label": "visible字段",
        "type": "input"
      },
      {
        "key": "step",
        "label": "step字段",
        "type": "input"
      },
      {
        "key": "uploadProps",
        "label": "upload Props字段",
        "type": "input"
      },
      {
        "key": "csvMeta",
        "label": "csv Meta字段",
        "type": "input"
      },
      {
        "key": "values",
        "label": "values字段",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "visible",
        "label": "visible字段",
        "type": "input"
      },
      {
        "key": "step",
        "label": "step字段",
        "type": "input"
      },
      {
        "key": "uploadProps",
        "label": "upload Props字段",
        "type": "input"
      },
      {
        "key": "csvMeta",
        "label": "csv Meta字段",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "sample-bi-davinci::webapp/app/containers/Source/components/UploadCsvModal.tsx#0",
        "visible": "visible字段-15",
        "step": "step字段-93",
        "uploadProps": "upload Props字段-48",
        "csvMeta": "csv Meta字段-48",
        "values": "886"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/containers/Source/components/UploadCsvModal.tsx#1",
        "visible": "visible字段-28",
        "step": "step字段-14",
        "uploadProps": "upload Props字段-19",
        "csvMeta": "csv Meta字段-41",
        "values": "873"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/containers/Source/components/UploadCsvModal.tsx#2",
        "visible": "visible字段-65",
        "step": "step字段-53",
        "uploadProps": "upload Props字段-34",
        "csvMeta": "csv Meta字段-38",
        "values": "384"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/containers/Source/components/UploadCsvModal.tsx#3",
        "visible": "visible字段-16",
        "step": "step字段-48",
        "uploadProps": "upload Props字段-21",
        "csvMeta": "csv Meta字段-11",
        "values": "527"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/containers/Source/components/UploadCsvModal.tsx#4",
        "visible": "visible字段-91",
        "step": "step字段-57",
        "uploadProps": "upload Props字段-78",
        "csvMeta": "csv Meta字段-80",
        "values": "62"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/containers/Source/components/UploadCsvModal.tsx#5",
        "visible": "visible字段-42",
        "step": "step字段-32",
        "uploadProps": "upload Props字段-79",
        "csvMeta": "csv Meta字段-73",
        "values": "669"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/containers/Source/components/UploadCsvModal.tsx#6",
        "visible": "visible字段-99",
        "step": "step字段-97",
        "uploadProps": "upload Props字段-22",
        "csvMeta": "csv Meta字段-86",
        "values": "824"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/containers/Source/components/UploadCsvModal.tsx#7",
        "visible": "visible字段-40",
        "step": "step字段-10",
        "uploadProps": "upload Props字段-33",
        "csvMeta": "csv Meta字段-45",
        "values": "155"
      }
    ],
    "profile": {
      "exports": [
        "UploadCsvForm"
      ],
      "imports": [
        "react",
        "antd",
        "lodash",
        "components",
        "assets",
        "classnames"
      ],
      "elements": [
        "IResetConnectionModalProps",
        "ISourceFormValues",
        "IUploadCsvFormProps"
      ],
      "props": [
        "form",
        "csvMeta",
        "visible",
        "step",
        "uploadProps",
        "onStepChange",
        "onUpload",
        "onClose",
        "onAfterClose"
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
    "confidence": 0.12
  },
  {
    "key": "sample-bi-davinci::webapp/app/containers/Display",
    "label": "Display",
    "name": "webapp/app/containers/Display",
    "page": {
      "path": "/display",
      "rawPath": "/display",
      "name": "Display",
      "kind": "other",
      "dir": "webapp/app/containers/Display",
      "from": "dir",
      "content": null
    },
    "modules": [
      {
        "name": "Bottom",
        "label": "Bottom",
        "dir": "webapp/app/containers/Display/components/Container/Bottom.tsx",
        "type": "自研组件",
        "file": "webapp/app/containers/Display/components/Container/Bottom.tsx",
        "lines": 67,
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
            "IDisplayBottomProps",
            "Tooltip",
            "Icon",
            "Slider"
          ],
          "props": [
            "onCreateCover"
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
        "name": "Container",
        "label": "Container",
        "dir": "webapp/app/containers/Display/components/Container/Container.tsx",
        "type": "自研组件",
        "file": "webapp/app/containers/Display/components/Container/Container.tsx",
        "lines": 45,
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
            "IDisplayContainerProps"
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
        "name": "LayerCore",
        "label": "LayerCore",
        "dir": "webapp/app/containers/Display/components/Layer/LayerCore.tsx",
        "type": "自研组件",
        "file": "webapp/app/containers/Display/components/Layer/LayerCore.tsx",
        "lines": 50,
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
            "react"
          ],
          "elements": [
            "Chart",
            "Rectangle",
            "Timer"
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
        "name": "LayerItem",
        "label": "LayerItem",
        "dir": "webapp/app/containers/Display/components/Layer/LayerItem.tsx",
        "type": "自研组件",
        "file": "webapp/app/containers/Display/components/Layer/LayerItem.tsx",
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
            "react"
          ],
          "elements": [
            "LayerContextMenu",
            "LayerDraggable",
            "LayerResizable",
            "LayerBox",
            "LayerTool",
            "LayerTooltip",
            "LayerCore"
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
        "name": "LayerSimple",
        "label": "LayerSimple",
        "dir": "webapp/app/containers/Display/components/Layer/LayerSimple.tsx",
        "type": "自研组件",
        "file": "webapp/app/containers/Display/components/Layer/LayerSimple.tsx",
        "lines": 33,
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
            "LayerBox",
            "LayerCore"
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
        "name": "DisplaySettingModal",
        "label": "系统设置",
        "dir": "webapp/app/containers/Display/components/Setting/DisplaySettingModal.tsx",
        "type": "自研组件",
        "file": "webapp/app/containers/Display/components/Setting/DisplaySettingModal.tsx",
        "lines": 172,
        "fileCount": 1,
        "empty": "",
        "pattern": "settings",
        "patternLabel": "设置配置",
        "confidence": 0.1,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "react",
            "antd",
            "containers"
          ],
          "elements": [
            "IDisplayParams"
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
        "name": "LayerSettingForm",
        "label": "系统设置",
        "dir": "webapp/app/containers/Display/components/Setting/LayerSettingForm.tsx",
        "type": "自研组件",
        "file": "webapp/app/containers/Display/components/Setting/LayerSettingForm.tsx",
        "lines": 70,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 4,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "react",
            "antd"
          ],
          "elements": [
            "ILayerParams",
            "ILayerSettingFormProps",
            "WrappedFormUtils",
            "SlideLayerSettingForm"
          ],
          "props": [
            "type",
            "slideId",
            "layerId",
            "layerParams",
            "onChange"
          ],
          "state": [
            "lastLayerId"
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
        "name": "SlideSettingForm",
        "label": "系统设置",
        "dir": "webapp/app/containers/Display/components/Setting/SlideSettingForm.tsx",
        "type": "自研组件",
        "file": "webapp/app/containers/Display/components/Setting/SlideSettingForm.tsx",
        "lines": 62,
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
            "antd",
            "containers"
          ],
          "elements": [
            "ISlideParams",
            "ISlideSettingFormProps",
            "WrappedFormUtils",
            "SlideLayerSettingForm"
          ],
          "props": [
            "slideId",
            "slideParams",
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
        "name": "Chart",
        "label": "可视化看板",
        "dir": "webapp/app/containers/Display/components/Toolbar/Chart.tsx",
        "type": "自研组件",
        "file": "webapp/app/containers/Display/components/Toolbar/Chart.tsx",
        "lines": 99,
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
            "components"
          ],
          "elements": [
            "IChartProps"
          ],
          "props": [
            "onAdd"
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
        "name": "OperationBar",
        "label": "OperationBar",
        "dir": "webapp/app/containers/Display/components/Toolbar/OperationBar.tsx",
        "type": "自研组件",
        "file": "webapp/app/containers/Display/components/Toolbar/OperationBar.tsx",
        "lines": 72,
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
            "IOperationBarProps",
            "ButtonGroup",
            "Icon"
          ],
          "props": [
            "onOperate"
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
        "dir": "webapp/app/containers/Display/components/Toolbar/Preview.tsx",
        "type": "自研组件",
        "file": "webapp/app/containers/Display/components/Toolbar/Preview.tsx",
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
            "default"
          ],
          "imports": [
            "react",
            "antd",
            "components"
          ],
          "elements": [
            "IToolbarPreviewProps",
            "ButtonGroup",
            "IconFont"
          ],
          "props": [
            "onPreview"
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
        "name": "Setting",
        "label": "系统设置",
        "dir": "webapp/app/containers/Display/components/Toolbar/Setting.tsx",
        "type": "自研组件",
        "file": "webapp/app/containers/Display/components/Toolbar/Setting.tsx",
        "lines": 44,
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
            "antd"
          ],
          "elements": [
            "IToolbarSettingProps",
            "ButtonGroup",
            "Icon"
          ],
          "props": [
            "onSetting"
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
        "dir": "webapp/app/containers/Display/components/Toolbar/Share.tsx",
        "type": "自研组件",
        "file": "webapp/app/containers/Display/components/Toolbar/Share.tsx",
        "lines": 51,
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
            "IShareProps",
            "ButtonGroup",
            "Popover",
            "Icon"
          ],
          "props": [
            "panel"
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
        "name": "Slide",
        "label": "Slide",
        "dir": "webapp/app/containers/Display/components/Toolbar/Slide.tsx",
        "type": "自研组件",
        "file": "webapp/app/containers/Display/components/Toolbar/Slide.tsx",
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
            "IToolbarSlideProps",
            "ButtonGroup",
            "Icon"
          ],
          "props": [
            "onAdd"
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
        "name": "Toolbar",
        "label": "Toolbar",
        "dir": "webapp/app/containers/Display/components/Toolbar/Toolbar.tsx",
        "type": "自研组件",
        "file": "webapp/app/containers/Display/components/Toolbar/Toolbar.tsx",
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
      }
    ],
    "pattern": "unknown",
    "patternLabel": "通用页面",
    "columns": [
      {
        "key": "slideId",
        "label": "slide ID字段"
      },
      {
        "key": "layerId",
        "label": "layer ID字段"
      },
      {
        "key": "layerParams",
        "label": "layer Params字段"
      },
      {
        "key": "changedParams",
        "label": "changed Params字段"
      }
    ],
    "fields": [
      {
        "key": "slideId",
        "label": "slide ID字段",
        "type": "input"
      },
      {
        "key": "layerId",
        "label": "layer ID字段",
        "type": "input"
      },
      {
        "key": "layerParams",
        "label": "layer Params字段",
        "type": "input"
      },
      {
        "key": "changedParams",
        "label": "changed Params字段",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "slideId",
        "label": "slide ID字段",
        "type": "input"
      },
      {
        "key": "layerId",
        "label": "layer ID字段",
        "type": "input"
      },
      {
        "key": "layerParams",
        "label": "layer Params字段",
        "type": "input"
      },
      {
        "key": "changedParams",
        "label": "changed Params字段",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [
      {
        "label": "无"
      },
      {
        "label": "淡入淡出"
      }
    ],
    "rows": [
      {
        "__id": "sample-bi-davinci::webapp/app/containers/Display/components/Setting/LayerSettingForm.tsx#0",
        "slideId": "slide ID字段-76",
        "layerId": "layer ID字段-42",
        "layerParams": "layer Params字段-47",
        "changedParams": "changed Params字段-62"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/containers/Display/components/Setting/LayerSettingForm.tsx#1",
        "slideId": "slide ID字段-65",
        "layerId": "layer ID字段-45",
        "layerParams": "layer Params字段-54",
        "changedParams": "changed Params字段-21"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/containers/Display/components/Setting/LayerSettingForm.tsx#2",
        "slideId": "slide ID字段-86",
        "layerId": "layer ID字段-80",
        "layerParams": "layer Params字段-63",
        "changedParams": "changed Params字段-74"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/containers/Display/components/Setting/LayerSettingForm.tsx#3",
        "slideId": "slide ID字段-87",
        "layerId": "layer ID字段-25",
        "layerParams": "layer Params字段-60",
        "changedParams": "changed Params字段-49"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/containers/Display/components/Setting/LayerSettingForm.tsx#4",
        "slideId": "slide ID字段-70",
        "layerId": "layer ID字段-48",
        "layerParams": "layer Params字段-15",
        "changedParams": "changed Params字段-16"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/containers/Display/components/Setting/LayerSettingForm.tsx#5",
        "slideId": "slide ID字段-27",
        "layerId": "layer ID字段-65",
        "layerParams": "layer Params字段-70",
        "changedParams": "changed Params字段-23"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/containers/Display/components/Setting/LayerSettingForm.tsx#6",
        "slideId": "slide ID字段-24",
        "layerId": "layer ID字段-92",
        "layerParams": "layer Params字段-95",
        "changedParams": "changed Params字段-36"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/containers/Display/components/Setting/LayerSettingForm.tsx#7",
        "slideId": "slide ID字段-79",
        "layerId": "layer ID字段-29",
        "layerParams": "layer Params字段-84",
        "changedParams": "changed Params字段-17"
      }
    ],
    "profile": {
      "exports": [
        "default"
      ],
      "imports": [
        "react",
        "antd",
        "containers",
        "components"
      ],
      "elements": [
        "IDisplayBottomProps",
        "Tooltip",
        "Icon",
        "Slider",
        "IDisplayContainerProps",
        "Chart",
        "Rectangle",
        "Timer",
        "LayerContextMenu",
        "LayerDraggable",
        "LayerResizable",
        "LayerBox",
        "LayerTool",
        "LayerTooltip",
        "LayerCore",
        "IDisplayParams",
        "ILayerParams",
        "ILayerSettingFormProps",
        "WrappedFormUtils",
        "SlideLayerSettingForm",
        "ISlideParams",
        "ISlideSettingFormProps",
        "IChartProps",
        "IOperationBarProps",
        "ButtonGroup",
        "IToolbarPreviewProps",
        "IconFont",
        "IToolbarSettingProps",
        "IShareProps",
        "Popover",
        "IToolbarSlideProps"
      ],
      "props": [
        "onCreateCover",
        "children",
        "type",
        "slideId",
        "layerId",
        "layerParams",
        "onChange",
        "slideParams",
        "onAdd",
        "onOperate",
        "onPreview",
        "onSetting",
        "panel"
      ],
      "state": [
        "lastLayerId"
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
    "confidence": 0.05
  },
  {
    "key": "sample-bi-davinci::webapp/app/containers/Schedule",
    "label": "Schedule",
    "name": "webapp/app/containers/Schedule",
    "page": {
      "path": "/schedule",
      "rawPath": "/schedule",
      "name": "Schedule",
      "kind": "other",
      "dir": "webapp/app/containers/Schedule",
      "from": "dir",
      "content": {
        "labels": [],
        "stateKeys": [
          "loading",
          "loading.table",
          "loading.schedule",
          "loading.edit",
          "portalDashboards",
          "schedules",
          "editingSchedule",
          "table",
          "schedule",
          "edit",
          "suggestMails",
          "vizs"
        ],
        "actions": [],
        "enums": [],
        "actionFns": [
          "loadVizs",
          "vizsLoaded",
          "loadVizsFail"
        ],
        "components": [
          {
            "name": "Styles",
            "from": "./Schedule.less"
          }
        ]
      }
    },
    "modules": [
      {
        "name": "ScheduleMailConfig",
        "label": "配置中心",
        "dir": "webapp/app/containers/Schedule/components/ScheduleMailConfig.tsx",
        "type": "自研组件",
        "file": "webapp/app/containers/Schedule/components/ScheduleMailConfig.tsx",
        "lines": 241,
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
            "react-quill",
            "quill-image-resize-module",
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
        "name": "VizConfig",
        "label": "配置中心",
        "dir": "webapp/app/containers/Schedule/components/ScheduleVizConfig/VizConfig.tsx",
        "type": "自研组件",
        "file": "webapp/app/containers/Schedule/components/ScheduleVizConfig/VizConfig.tsx",
        "lines": 271,
        "fileCount": 1,
        "empty": "",
        "pattern": "dashboard",
        "patternLabel": "仪表盘",
        "confidence": 0.35,
        "columnCount": 3,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "react",
            "antd",
            "containers"
          ],
          "elements": [
            "IScheduleVizConfigProps"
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
        "name": "VizSelectTree",
        "label": "VizSelectTree",
        "dir": "webapp/app/containers/Schedule/components/ScheduleVizConfig/VizSelectTree.tsx",
        "type": "自研组件",
        "file": "webapp/app/containers/Schedule/components/ScheduleVizConfig/VizSelectTree.tsx",
        "lines": 110,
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
            "containers"
          ],
          "elements": [
            "TreeProps",
            "IVizSelectTreeProps"
          ],
          "props": [
            "title",
            "vizs",
            "vizIcon",
            "checkedKeys",
            "onLoadDetail",
            "id",
            "prefix",
            "onRenderVizItems",
            "onCheck",
            "checked",
            "dataRef"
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
    "pattern": "settings",
    "patternLabel": "设置配置",
    "columns": [
      {
        "key": "portals",
        "label": "portals字段"
      },
      {
        "key": "displays",
        "label": "displays字段"
      },
      {
        "key": "value",
        "label": "value字段"
      }
    ],
    "fields": [
      {
        "key": "portals",
        "label": "portals字段",
        "type": "input"
      },
      {
        "key": "displays",
        "label": "displays字段",
        "type": "input"
      },
      {
        "key": "value",
        "label": "value字段",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "portals",
        "label": "portals字段",
        "type": "input"
      },
      {
        "key": "displays",
        "label": "displays字段",
        "type": "input"
      },
      {
        "key": "value",
        "label": "value字段",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "sample-bi-davinci::webapp/app/containers/Schedule/components/ScheduleVizConfig/VizConfig.tsx#0",
        "portals": "portals字段-50",
        "displays": "displays字段-58",
        "value": "317"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/containers/Schedule/components/ScheduleVizConfig/VizConfig.tsx#1",
        "portals": "portals字段-59",
        "displays": "displays字段-57",
        "value": "752"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/containers/Schedule/components/ScheduleVizConfig/VizConfig.tsx#2",
        "portals": "portals字段-12",
        "displays": "displays字段-68",
        "value": "219"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/containers/Schedule/components/ScheduleVizConfig/VizConfig.tsx#3",
        "portals": "portals字段-15",
        "displays": "displays字段-61",
        "value": "706"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/containers/Schedule/components/ScheduleVizConfig/VizConfig.tsx#4",
        "portals": "portals字段-30",
        "displays": "displays字段-48",
        "value": "661"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/containers/Schedule/components/ScheduleVizConfig/VizConfig.tsx#5",
        "portals": "portals字段-83",
        "displays": "displays字段-45",
        "value": "96"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/containers/Schedule/components/ScheduleVizConfig/VizConfig.tsx#6",
        "portals": "portals字段-42",
        "displays": "displays字段-58",
        "value": "543"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/containers/Schedule/components/ScheduleVizConfig/VizConfig.tsx#7",
        "portals": "portals字段-83",
        "displays": "displays字段-31",
        "value": "150"
      }
    ],
    "profile": {
      "exports": [],
      "imports": [
        "react",
        "react-quill",
        "quill-image-resize-module",
        "antd",
        "containers"
      ],
      "elements": [
        "IScheduleVizConfigProps",
        "TreeProps",
        "IVizSelectTreeProps"
      ],
      "props": [
        "title",
        "vizs",
        "vizIcon",
        "checkedKeys",
        "onLoadDetail",
        "id",
        "prefix",
        "onRenderVizItems",
        "onCheck",
        "checked",
        "dataRef"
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
    "confidence": 0.12
  },
  {
    "key": "sample-bi-davinci::webapp",
    "label": "webapp",
    "name": "webapp",
    "page": null,
    "modules": [
      {
        "name": "webapp",
        "label": "webapp（子工程）",
        "dir": "webapp",
        "type": "子工程",
        "file": "webapp/app/containers/Dashboard/index.tsx",
        "lines": 943,
        "fileCount": 7,
        "empty": "",
        "pattern": "dashboard",
        "patternLabel": "仪表盘",
        "confidence": 0.35,
        "columnCount": 3,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "ViewList",
            "ConditionValuesControl",
            "SharePanel",
            "Register"
          ],
          "imports": [
            "react",
            "react-helmet",
            "react-redux",
            "reselect",
            "react-router-dom",
            "redux",
            "utils",
            "antd",
            "containers",
            "memoize-one",
            "components",
            "app",
            "assets",
            "classnames",
            "moment"
          ],
          "elements": [
            "ISource",
            "IViewBase",
            "IViewListProps",
            "IViewListStates",
            "IConditionValuesControlProps",
            "HTMLInputElement",
            "ColumnProps",
            "ISchedule",
            "Tooltip",
            "Icon",
            "ISharePanelProps",
            "IRegisterProps"
          ],
          "props": [
            "active",
            "shareInfo",
            "afterAuthorization",
            "onLoadViews",
            "match",
            "operatorType",
            "visualType",
            "conditionValues",
            "shareInfoLoading",
            "id",
            "type",
            "itemId",
            "onLoadDashboardShareLink",
            "onLoadWidgetShareLink",
            "onLoadDisplayShareLink",
            "onSignup",
            "sources",
            "listLoading",
            "formLoading",
            "testLoading",
            "resetLoading",
            "currentProject",
            "datasourcesInfo",
            "views"
          ],
          "state": [
            "localValues",
            "tagInputting",
            "tagInputValue",
            "active",
            "authName",
            "step",
            "username",
            "email",
            "password",
            "password2"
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
              "file": "webapp/app/containers/Dashboard/Grid.tsx",
              "lines": 1995
            },
            {
              "file": "webapp/share/containers/Dashboard/index.tsx",
              "lines": 1175
            },
            {
              "file": "webapp/app/containers/Projects/List.tsx",
              "lines": 1042
            },
            {
              "file": "webapp/app/containers/Dashboard/index.tsx",
              "lines": 943
            },
            {
              "file": "webapp/app/containers/Organizations/Project.less",
              "lines": 679
            },
            {
              "file": "webapp/app/containers/Dashboard/Dashboard.less",
              "lines": 662
            },
            {
              "file": "webapp/app/containers/Source/index.tsx",
              "lines": 635
            },
            {
              "file": "webapp/app/containers/Display/sagas.ts",
              "lines": 633
            },
            {
              "file": "webapp/app/containers/Viz/sagas.ts",
              "lines": 565
            },
            {
              "file": "webapp/app/containers/Organizations/actions.ts",
              "lines": 545
            },
            {
              "file": "webapp/app/containers/Projects/actions.ts",
              "lines": 504
            },
            {
              "file": "webapp/app/containers/Viz/actions.ts",
              "lines": 495
            },
            {
              "file": "webapp/app/containers/View/Editor.tsx",
              "lines": 487
            },
            {
              "file": "webapp/app/components/Filters/util.ts",
              "lines": 485
            },
            {
              "file": "webapp/app/components/Filters/filter.less",
              "lines": 463
            },
            {
              "file": "webapp/app/containers/View/actions.ts",
              "lines": 455
            },
            {
              "file": "webapp/app/containers/Display/actions.ts",
              "lines": 439
            },
            {
              "file": "webapp/app/utils/statistic/statistic.dv.ts",
              "lines": 430
            },
            {
              "file": "webapp/app/containers/Dashboard/reducer.ts",
              "lines": 428
            },
            {
              "file": "webapp/app/containers/Projects/sagas.ts",
              "lines": 421
            },
            {
              "file": "webapp/app/components/Filters/FilterPanel.tsx",
              "lines": 412
            },
            {
              "file": "webapp/app/containers/Dashboard/actions.ts",
              "lines": 408
            },
            {
              "file": "webapp/app/containers/Display/reducer.ts",
              "lines": 399
            },
            {
              "file": "webapp/app/containers/Schedule/Editor.tsx",
              "lines": 399
            },
            {
              "file": "webapp/app/containers/Organizations/sagas.ts",
              "lines": 397
            },
            {
              "file": "webapp/app/assets/fonts/iconfont.css",
              "lines": 390
            },
            {
              "file": "webapp/app/containers/Widget/Widget.less",
              "lines": 386
            },
            {
              "file": "webapp/share/containers/Dashboard/reducer.ts",
              "lines": 378
            },
            {
              "file": "webapp/app/containers/View/index.tsx",
              "lines": 369
            },
            {
              "file": "webapp/app/assets/fonts/iconfont.eot",
              "lines": 366
            },
            {
              "file": "webapp/app/assets/fonts/iconfont.ttf",
              "lines": 366
            },
            {
              "file": "webapp/app/containers/View/sagas.ts",
              "lines": 366
            },
            {
              "file": "webapp/app/components/ConditionValuesControl/index.tsx",
              "lines": 359
            },
            {
              "file": "webapp/share/containers/Dashboard/actions.ts",
              "lines": 349
            },
            {
              "file": "webapp/app/containers/App/actions.ts",
              "lines": 337
            },
            {
              "file": "webapp/app/containers/Organizations/Organization.less",
              "lines": 335
            },
            {
              "file": "webapp/app/containers/Source/actions.ts",
              "lines": 328
            },
            {
              "file": "webapp/app/containers/Widget/List.tsx",
              "lines": 325
            },
            {
              "file": "webapp/app/containers/App/sagas.ts",
              "lines": 324
            },
            {
              "file": "webapp/app/containers/Schedule/index.tsx",
              "lines": 321
            }
          ]
        }
      },
      {
        "name": "webapp",
        "label": "webapp",
        "dir": "webapp",
        "type": "子工程",
        "file": "webapp/app/containers/Dashboard/index.tsx",
        "lines": 943,
        "fileCount": 7,
        "empty": "",
        "pattern": "dashboard",
        "patternLabel": "仪表盘",
        "confidence": 0.35,
        "columnCount": 3,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "ViewList",
            "ConditionValuesControl",
            "SharePanel",
            "Register"
          ],
          "imports": [
            "react",
            "react-helmet",
            "react-redux",
            "reselect",
            "react-router-dom",
            "redux",
            "utils",
            "antd",
            "containers",
            "memoize-one",
            "components",
            "app",
            "assets",
            "classnames",
            "moment"
          ],
          "elements": [
            "ISource",
            "IViewBase",
            "IViewListProps",
            "IViewListStates",
            "IConditionValuesControlProps",
            "HTMLInputElement",
            "ColumnProps",
            "ISchedule",
            "Tooltip",
            "Icon",
            "ISharePanelProps",
            "IRegisterProps"
          ],
          "props": [
            "active",
            "shareInfo",
            "afterAuthorization",
            "onLoadViews",
            "match",
            "operatorType",
            "visualType",
            "conditionValues",
            "shareInfoLoading",
            "id",
            "type",
            "itemId",
            "onLoadDashboardShareLink",
            "onLoadWidgetShareLink",
            "onLoadDisplayShareLink",
            "onSignup",
            "sources",
            "listLoading",
            "formLoading",
            "testLoading",
            "resetLoading",
            "currentProject",
            "datasourcesInfo",
            "views"
          ],
          "state": [
            "localValues",
            "tagInputting",
            "tagInputValue",
            "active",
            "authName",
            "step",
            "username",
            "email",
            "password",
            "password2"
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
              "file": "webapp/app/containers/Dashboard/Grid.tsx",
              "lines": 1995
            },
            {
              "file": "webapp/share/containers/Dashboard/index.tsx",
              "lines": 1175
            },
            {
              "file": "webapp/app/containers/Projects/List.tsx",
              "lines": 1042
            },
            {
              "file": "webapp/app/containers/Dashboard/index.tsx",
              "lines": 943
            },
            {
              "file": "webapp/app/containers/Organizations/Project.less",
              "lines": 679
            },
            {
              "file": "webapp/app/containers/Dashboard/Dashboard.less",
              "lines": 662
            },
            {
              "file": "webapp/app/containers/Source/index.tsx",
              "lines": 635
            },
            {
              "file": "webapp/app/containers/Display/sagas.ts",
              "lines": 633
            },
            {
              "file": "webapp/app/containers/Viz/sagas.ts",
              "lines": 565
            },
            {
              "file": "webapp/app/containers/Organizations/actions.ts",
              "lines": 545
            },
            {
              "file": "webapp/app/containers/Projects/actions.ts",
              "lines": 504
            },
            {
              "file": "webapp/app/containers/Viz/actions.ts",
              "lines": 495
            },
            {
              "file": "webapp/app/containers/View/Editor.tsx",
              "lines": 487
            },
            {
              "file": "webapp/app/components/Filters/util.ts",
              "lines": 485
            },
            {
              "file": "webapp/app/components/Filters/filter.less",
              "lines": 463
            },
            {
              "file": "webapp/app/containers/View/actions.ts",
              "lines": 455
            },
            {
              "file": "webapp/app/containers/Display/actions.ts",
              "lines": 439
            },
            {
              "file": "webapp/app/utils/statistic/statistic.dv.ts",
              "lines": 430
            },
            {
              "file": "webapp/app/containers/Dashboard/reducer.ts",
              "lines": 428
            },
            {
              "file": "webapp/app/containers/Projects/sagas.ts",
              "lines": 421
            },
            {
              "file": "webapp/app/components/Filters/FilterPanel.tsx",
              "lines": 412
            },
            {
              "file": "webapp/app/containers/Dashboard/actions.ts",
              "lines": 408
            },
            {
              "file": "webapp/app/containers/Display/reducer.ts",
              "lines": 399
            },
            {
              "file": "webapp/app/containers/Schedule/Editor.tsx",
              "lines": 399
            },
            {
              "file": "webapp/app/containers/Organizations/sagas.ts",
              "lines": 397
            },
            {
              "file": "webapp/app/assets/fonts/iconfont.css",
              "lines": 390
            },
            {
              "file": "webapp/app/containers/Widget/Widget.less",
              "lines": 386
            },
            {
              "file": "webapp/share/containers/Dashboard/reducer.ts",
              "lines": 378
            },
            {
              "file": "webapp/app/containers/View/index.tsx",
              "lines": 369
            },
            {
              "file": "webapp/app/assets/fonts/iconfont.eot",
              "lines": 366
            },
            {
              "file": "webapp/app/assets/fonts/iconfont.ttf",
              "lines": 366
            },
            {
              "file": "webapp/app/containers/View/sagas.ts",
              "lines": 366
            },
            {
              "file": "webapp/app/components/ConditionValuesControl/index.tsx",
              "lines": 359
            },
            {
              "file": "webapp/share/containers/Dashboard/actions.ts",
              "lines": 349
            },
            {
              "file": "webapp/app/containers/App/actions.ts",
              "lines": 337
            },
            {
              "file": "webapp/app/containers/Organizations/Organization.less",
              "lines": 335
            },
            {
              "file": "webapp/app/containers/Source/actions.ts",
              "lines": 328
            },
            {
              "file": "webapp/app/containers/Widget/List.tsx",
              "lines": 325
            },
            {
              "file": "webapp/app/containers/App/sagas.ts",
              "lines": 324
            },
            {
              "file": "webapp/app/containers/Schedule/index.tsx",
              "lines": 321
            }
          ]
        }
      }
    ],
    "pattern": "dashboard",
    "patternLabel": "仪表盘",
    "columns": [
      {
        "key": "name",
        "label": "名称"
      },
      {
        "key": "description",
        "label": "描述"
      },
      {
        "key": "jobType",
        "label": "类型"
      }
    ],
    "fields": [
      {
        "key": "name",
        "label": "名称",
        "type": "input"
      },
      {
        "key": "description",
        "label": "描述",
        "type": "input"
      },
      {
        "key": "jobType",
        "label": "类型",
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
        "key": "description",
        "label": "描述",
        "type": "input"
      },
      {
        "key": "jobType",
        "label": "类型",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "sample-bi-davinci::webapp#0",
        "name": "示例用户 A",
        "description": "描述-99",
        "jobType": "类型-50"
      },
      {
        "__id": "sample-bi-davinci::webapp#1",
        "name": "示例用户 C",
        "description": "描述-92",
        "jobType": "类型-63"
      },
      {
        "__id": "sample-bi-davinci::webapp#2",
        "name": "示例用户 A",
        "description": "描述-93",
        "jobType": "类型-18"
      },
      {
        "__id": "sample-bi-davinci::webapp#3",
        "name": "示例用户 A",
        "description": "描述-10",
        "jobType": "类型-75"
      },
      {
        "__id": "sample-bi-davinci::webapp#4",
        "name": "示例用户 C",
        "description": "描述-17",
        "jobType": "类型-78"
      },
      {
        "__id": "sample-bi-davinci::webapp#5",
        "name": "示例用户 B",
        "description": "描述-44",
        "jobType": "类型-43"
      },
      {
        "__id": "sample-bi-davinci::webapp#6",
        "name": "示例用户 A",
        "description": "描述-17",
        "jobType": "类型-80"
      },
      {
        "__id": "sample-bi-davinci::webapp#7",
        "name": "示例用户 B",
        "description": "描述-98",
        "jobType": "类型-81"
      }
    ],
    "profile": {
      "exports": [
        "ViewList",
        "ConditionValuesControl",
        "SharePanel",
        "Register"
      ],
      "imports": [
        "react",
        "react-helmet",
        "react-redux",
        "reselect",
        "react-router-dom",
        "redux",
        "utils",
        "antd",
        "containers",
        "memoize-one",
        "components",
        "app",
        "assets",
        "classnames",
        "moment"
      ],
      "elements": [
        "ISource",
        "IViewBase",
        "IViewListProps",
        "IViewListStates",
        "IConditionValuesControlProps",
        "HTMLInputElement",
        "ColumnProps",
        "ISchedule",
        "Tooltip",
        "Icon",
        "ISharePanelProps",
        "IRegisterProps"
      ],
      "props": [
        "active",
        "shareInfo",
        "afterAuthorization",
        "onLoadViews",
        "match",
        "operatorType",
        "visualType",
        "conditionValues",
        "shareInfoLoading",
        "id",
        "type",
        "itemId",
        "onLoadDashboardShareLink",
        "onLoadWidgetShareLink",
        "onLoadDisplayShareLink",
        "onSignup",
        "sources",
        "listLoading",
        "formLoading",
        "testLoading",
        "resetLoading",
        "currentProject",
        "datasourcesInfo",
        "views"
      ],
      "state": [
        "localValues",
        "tagInputting",
        "tagInputValue",
        "active",
        "authName",
        "step",
        "username",
        "email",
        "password",
        "password2"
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
        "file": "webapp/app/containers/Dashboard/Grid.tsx",
        "lines": 1995
      },
      {
        "file": "webapp/share/containers/Dashboard/index.tsx",
        "lines": 1175
      },
      {
        "file": "webapp/app/containers/Projects/List.tsx",
        "lines": 1042
      },
      {
        "file": "webapp/app/containers/Dashboard/index.tsx",
        "lines": 943
      },
      {
        "file": "webapp/app/containers/Organizations/Project.less",
        "lines": 679
      },
      {
        "file": "webapp/app/containers/Dashboard/Dashboard.less",
        "lines": 662
      },
      {
        "file": "webapp/app/containers/Source/index.tsx",
        "lines": 635
      },
      {
        "file": "webapp/app/containers/Display/sagas.ts",
        "lines": 633
      },
      {
        "file": "webapp/app/containers/Viz/sagas.ts",
        "lines": 565
      },
      {
        "file": "webapp/app/containers/Organizations/actions.ts",
        "lines": 545
      },
      {
        "file": "webapp/app/containers/Projects/actions.ts",
        "lines": 504
      },
      {
        "file": "webapp/app/containers/Viz/actions.ts",
        "lines": 495
      },
      {
        "file": "webapp/app/containers/View/Editor.tsx",
        "lines": 487
      },
      {
        "file": "webapp/app/components/Filters/util.ts",
        "lines": 485
      },
      {
        "file": "webapp/app/components/Filters/filter.less",
        "lines": 463
      },
      {
        "file": "webapp/app/containers/View/actions.ts",
        "lines": 455
      },
      {
        "file": "webapp/app/containers/Display/actions.ts",
        "lines": 439
      },
      {
        "file": "webapp/app/utils/statistic/statistic.dv.ts",
        "lines": 430
      },
      {
        "file": "webapp/app/containers/Dashboard/reducer.ts",
        "lines": 428
      },
      {
        "file": "webapp/app/containers/Projects/sagas.ts",
        "lines": 421
      },
      {
        "file": "webapp/app/components/Filters/FilterPanel.tsx",
        "lines": 412
      },
      {
        "file": "webapp/app/containers/Dashboard/actions.ts",
        "lines": 408
      },
      {
        "file": "webapp/app/containers/Display/reducer.ts",
        "lines": 399
      },
      {
        "file": "webapp/app/containers/Schedule/Editor.tsx",
        "lines": 399
      },
      {
        "file": "webapp/app/containers/Organizations/sagas.ts",
        "lines": 397
      },
      {
        "file": "webapp/app/assets/fonts/iconfont.css",
        "lines": 390
      },
      {
        "file": "webapp/app/containers/Widget/Widget.less",
        "lines": 386
      },
      {
        "file": "webapp/share/containers/Dashboard/reducer.ts",
        "lines": 378
      },
      {
        "file": "webapp/app/containers/View/index.tsx",
        "lines": 369
      },
      {
        "file": "webapp/app/assets/fonts/iconfont.eot",
        "lines": 366
      },
      {
        "file": "webapp/app/assets/fonts/iconfont.ttf",
        "lines": 366
      },
      {
        "file": "webapp/app/containers/View/sagas.ts",
        "lines": 366
      },
      {
        "file": "webapp/app/components/ConditionValuesControl/index.tsx",
        "lines": 359
      },
      {
        "file": "webapp/share/containers/Dashboard/actions.ts",
        "lines": 349
      },
      {
        "file": "webapp/app/containers/App/actions.ts",
        "lines": 337
      },
      {
        "file": "webapp/app/containers/Organizations/Organization.less",
        "lines": 335
      },
      {
        "file": "webapp/app/containers/Source/actions.ts",
        "lines": 328
      },
      {
        "file": "webapp/app/containers/Widget/List.tsx",
        "lines": 325
      },
      {
        "file": "webapp/app/containers/App/sagas.ts",
        "lines": 324
      },
      {
        "file": "webapp/app/containers/Schedule/index.tsx",
        "lines": 321
      }
    ],
    "confidence": 0.35
  },
  {
    "key": "sample-bi-davinci::Filters",
    "label": "Filters",
    "name": "Filters",
    "page": null,
    "modules": [
      {
        "name": "FilterControl",
        "label": "FilterControl",
        "dir": "webapp/app/components/Filters/FilterControl.tsx",
        "type": "自研组件",
        "file": "webapp/app/components/Filters/FilterControl.tsx",
        "lines": 89,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 2,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "FilterControl"
          ],
          "imports": [
            "react",
            "antd"
          ],
          "elements": [
            "IFilterControlProps"
          ],
          "props": [
            "currentOptions",
            "form",
            "control",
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
        "name": "FilterPanel",
        "label": "FilterPanel",
        "dir": "webapp/app/components/Filters/FilterPanel.tsx",
        "type": "自研组件",
        "file": "webapp/app/components/Filters/FilterPanel.tsx",
        "lines": 412,
        "fileCount": 1,
        "empty": "",
        "pattern": "dashboard",
        "patternLabel": "仪表盘",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "FilterPanel"
          ],
          "imports": [
            "react",
            "classnames",
            "antd",
            "app"
          ],
          "elements": [
            "IFilterPanelProps"
          ],
          "props": [
            "currentDashboard"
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
        "key": "control",
        "label": "control字段"
      },
      {
        "key": "value",
        "label": "value字段"
      }
    ],
    "fields": [
      {
        "key": "control",
        "label": "control字段",
        "type": "input"
      },
      {
        "key": "value",
        "label": "value字段",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "control",
        "label": "control字段",
        "type": "input"
      },
      {
        "key": "value",
        "label": "value字段",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "sample-bi-davinci::webapp/app/components/Filters/FilterControl.tsx#0",
        "control": "control字段-94",
        "value": "815"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/components/Filters/FilterControl.tsx#1",
        "control": "control字段-99",
        "value": "866"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/components/Filters/FilterControl.tsx#2",
        "control": "control字段-20",
        "value": "885"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/components/Filters/FilterControl.tsx#3",
        "control": "control字段-19",
        "value": "80"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/components/Filters/FilterControl.tsx#4",
        "control": "control字段-72",
        "value": "383"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/components/Filters/FilterControl.tsx#5",
        "control": "control字段-77",
        "value": "350"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/components/Filters/FilterControl.tsx#6",
        "control": "control字段-66",
        "value": "853"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/components/Filters/FilterControl.tsx#7",
        "control": "control字段-95",
        "value": "428"
      }
    ],
    "profile": {
      "exports": [
        "FilterControl",
        "FilterPanel"
      ],
      "imports": [
        "react",
        "antd",
        "classnames",
        "app"
      ],
      "elements": [
        "IFilterControlProps",
        "IFilterPanelProps"
      ],
      "props": [
        "currentOptions",
        "form",
        "control",
        "onChange",
        "currentDashboard"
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
    "confidence": 0.17
  },
  {
    "key": "sample-bi-davinci::SharePanel",
    "label": "SharePanel",
    "name": "SharePanel",
    "page": null,
    "modules": [
      {
        "name": "ShareForm",
        "label": "表单",
        "dir": "webapp/app/components/SharePanel/ShareForm.tsx",
        "type": "自研组件",
        "file": "webapp/app/components/SharePanel/ShareForm.tsx",
        "lines": 76,
        "fileCount": 1,
        "empty": "",
        "pattern": "dashboard",
        "patternLabel": "仪表盘",
        "confidence": 0.35,
        "columnCount": 1,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "ShareForm"
          ],
          "imports": [
            "react",
            "antd",
            "app"
          ],
          "elements": [
            "IShareFormProps",
            "Row",
            "Col"
          ],
          "props": [
            "type",
            "shareInfo"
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
    "pattern": "dashboard",
    "patternLabel": "仪表盘",
    "columns": [
      {
        "key": "shareInfo",
        "label": "share Info字段"
      }
    ],
    "fields": [
      {
        "key": "shareInfo",
        "label": "share Info字段",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "shareInfo",
        "label": "share Info字段",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "sample-bi-davinci::webapp/app/components/SharePanel/ShareForm.tsx#0",
        "shareInfo": "share Info字段-10"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/components/SharePanel/ShareForm.tsx#1",
        "shareInfo": "share Info字段-53"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/components/SharePanel/ShareForm.tsx#2",
        "shareInfo": "share Info字段-56"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/components/SharePanel/ShareForm.tsx#3",
        "shareInfo": "share Info字段-99"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/components/SharePanel/ShareForm.tsx#4",
        "shareInfo": "share Info字段-66"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/components/SharePanel/ShareForm.tsx#5",
        "shareInfo": "share Info字段-77"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/components/SharePanel/ShareForm.tsx#6",
        "shareInfo": "share Info字段-84"
      },
      {
        "__id": "sample-bi-davinci::webapp/app/components/SharePanel/ShareForm.tsx#7",
        "shareInfo": "share Info字段-93"
      }
    ],
    "profile": {
      "exports": [
        "ShareForm"
      ],
      "imports": [
        "react",
        "antd",
        "app"
      ],
      "elements": [
        "IShareFormProps",
        "Row",
        "Col"
      ],
      "props": [
        "type",
        "shareInfo"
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
    "confidence": 0.35
  },
  {
    "key": "sample-bi-davinci::CONTRIBUTING-CH.md",
    "label": "源码档案",
    "name": "源码档案",
    "page": null,
    "modules": [
      {
        "name": "IconFont",
        "label": "IconFont",
        "dir": "webapp/app/components/IconFont.tsx",
        "type": "自研组件",
        "file": "webapp/app/components/IconFont.tsx",
        "lines": 29,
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
            "assets"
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
        "name": "Upload",
        "label": "文件管理",
        "dir": "webapp/app/components/Upload.tsx",
        "type": "自研组件",
        "file": "webapp/app/components/Upload.tsx",
        "lines": 71,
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
            "IUploadProps",
            "AntUpload"
          ],
          "props": [
            "name",
            "action"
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
        "name": "Video",
        "label": "Video",
        "dir": "webapp/app/components/Video.tsx",
        "type": "自研组件",
        "file": "webapp/app/components/Video.tsx",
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
            "Video",
            "default"
          ],
          "imports": [
            "react"
          ],
          "elements": [
            "IVideoProps"
          ],
          "props": [
            "src",
            "autoPlay",
            "loop",
            "controls",
            "start",
            "end"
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
        "name": "CONTRIBUTING-CH.md",
        "label": "CONTRIBUTING-CH（文档）",
        "dir": "CONTRIBUTING-CH.md",
        "type": "文档",
        "file": "CONTRIBUTING-CH.md",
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
          "imports": [],
          "elements": [],
          "props": [],
          "state": [],
          "apis": [],
          "functions": [],
          "classes": [],
          "routes": [],
          "sections": [
            "Contributing",
            "贡献范畴",
            "Bug 反馈与修复",
            "功能交流、实现、重构",
            "Issue 答疑",
            "文档改进",
            "国际化",
            "贡献流程",
            "分支结构",
            "开发指引",
            "前端"
          ],
          "entries": [
            "dev-0.3: 默认分支，主要开发分支；",
            "master: 最近一次稳定 release 的源码，偶尔会多几次 hotfix 提交；",
            "dev-0.2: 0.2 版本源码，目前 0.2 版本已经停止更新，如有 0.2 版本使用者或是需要进行二次开发的用户可以参考此分支。"
          ],
          "libs": [],
          "assets": [],
          "dirFiles": []
        }
      },
      {
        "name": "MAINTAINING-CH.md",
        "label": "MAINTAINING-CH（文档）",
        "dir": "MAINTAINING-CH.md",
        "type": "文档",
        "file": "MAINTAINING-CH.md",
        "lines": 43,
        "fileCount": 1,
        "empty": "",
        "pattern": "list",
        "patternLabel": "卡片列表",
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
            "Maintaining",
            "项目管理",
            "开发计划",
            "维护清单",
            "版本发布周期及流程"
          ],
          "entries": [
            "功能描述标题",
            "功能设计明细及原理",
            "如果包含子功能项，请逐一列出",
            "所有功能可以正常运行",
            "与此版本相关的 Issue 和 PR 已经被正确处理",
            "新建一个 PR 将 dev-0.3 分支合并到 master，所有发布操作需要在 master 分支上进行。**注意！不要使用 squash merge！防止提交信息丢失！**",
            "从 master 新建一个 release 分支用来做发布的修改（例如：git checkout -b release-beta.7）",
            "在 CHANGELOG.md 里添加发布日志，可以用 compare 功能找到当前和之前版本的区别，将有价值的改动如实反馈给用户",
            "对用户使用上无感知的改动建议（文档修补、微小的样式优化、代码风格重构等等）不要提及，保持 changelog 的内容有效性",
            "用面向开发者的角度和叙述方式撰写 changelog，不描述修复细节，描述问题和对开发者的影响",
            "尽量给出原始的 PR 链接，社区提交的 PR 改动加上提交者的链接或 Issue 链接",
            "如果不确定改动的真实目的，可以向提交者进行咨询",
            "push release 分支并发起 changelog 的 PR 请其他 Committee 成员进行 Review",
            "PR 的内容里填上 changelog 内容，好处是版本 changelog 的 PR 会关联在各个 issue 中，很容易知道 Issue 在哪个版本被改了",
            "更新日志的修改合并后，删除 release-x 分支，给当前 master 分支打上版本号 tag",
            "上传 release 包，发布 release note"
          ],
          "libs": [],
          "assets": [],
          "dirFiles": []
        }
      },
      {
        "name": "assembly",
        "label": "assembly（子工程）",
        "dir": "assembly",
        "type": "子工程",
        "file": "",
        "lines": 0,
        "fileCount": 1,
        "empty": "no-source",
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
          "dirFiles": [
            {
              "file": "assembly/src/main/assembly/assembly.xml",
              "lines": 110
            },
            {
              "file": "assembly/src/main/assembly/release.xml",
              "lines": 102
            },
            {
              "file": "assembly/pom.xml",
              "lines": 86
            }
          ]
        }
      },
      {
        "name": "Body",
        "label": "Body",
        "dir": "webapp/app/components/Container/Body.tsx",
        "type": "自研组件",
        "file": "webapp/app/components/Container/Body.tsx",
        "lines": 51,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Body",
            "default"
          ],
          "imports": [
            "react",
            "classnames"
          ],
          "elements": [
            "IContainerProps"
          ],
          "props": [
            "grid",
            "card",
            "children",
            "report"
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
        "name": "Title",
        "label": "Title",
        "dir": "webapp/app/components/Container/Title.tsx",
        "type": "自研组件",
        "file": "webapp/app/components/Container/Title.tsx",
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
            "Title",
            "default"
          ],
          "imports": [
            "react"
          ],
          "elements": [
            "IContainerProps"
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
        "name": "History",
        "label": "History",
        "dir": "webapp/app/components/DataDrill/History.tsx",
        "type": "自研组件",
        "file": "webapp/app/components/DataDrill/History.tsx",
        "lines": 60,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "DataDrillHistory",
            "default"
          ],
          "imports": [
            "react",
            "antd"
          ],
          "elements": [
            "Breadcrumb",
            "Icon"
          ],
          "props": [
            "widgetId"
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
        "name": "Panel",
        "label": "Panel",
        "dir": "webapp/app/components/DataDrill/Panel.tsx",
        "type": "自研组件",
        "file": "webapp/app/components/DataDrill/Panel.tsx",
        "lines": 192,
        "fileCount": 1,
        "empty": "",
        "pattern": "settings",
        "patternLabel": "设置配置",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "DataDrill"
          ],
          "imports": [
            "react",
            "antd",
            "containers"
          ],
          "elements": [],
          "props": [
            "categoriesCol",
            "widgetConfig"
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
        "name": "server",
        "label": "server（子工程）",
        "dir": "server",
        "type": "子工程",
        "file": "server/src/main/java/edp/SwaggerConfiguration.java",
        "lines": 83,
        "fileCount": 7,
        "empty": "",
        "pattern": "detail",
        "patternLabel": "详情页",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "com.google.common.collect.Lists",
            "edp.core.consts.Consts",
            "edp.core.enums.HttpCodeEnum",
            "org.springframework.context.annotation.Bean",
            "org.springframework.context.annotation.Configuration",
            "org.springframework.web.bind.annotation.RequestMethod",
            "springfox.documentation.builders.ApiInfoBuilder",
            "springfox.documentation.builders.PathSelectors",
            "springfox.documentation.builders.RequestHandlerSelectors",
            "springfox.documentation.builders.ResponseMessageBuilder",
            "springfox.documentation.service.ApiInfo",
            "springfox.documentation.service.ApiKey",
            "springfox.documentation.service.ResponseMessage",
            "springfox.documentation.spi.DocumentationType",
            "springfox.documentation.spring.web.plugins.Docket",
            "springfox.documentation.swagger2.annotations.EnableSwagger2",
            "java.util.ArrayList",
            "java.util.List",
            "org.springframework.boot.SpringApplication",
            "org.springframework.boot.autoconfigure.EnableAutoConfiguration",
            "org.springframework.boot.autoconfigure.SpringBootApplication",
            "org.springframework.scheduling.annotation.EnableScheduling"
          ],
          "elements": [
            "ResponseMessage"
          ],
          "props": [],
          "state": [],
          "apis": [],
          "functions": [
            "createRestApi",
            "main"
          ],
          "classes": [
            "SwaggerConfiguration",
            "DavinciServerApplication"
          ],
          "routes": [],
          "sections": [],
          "entries": [],
          "libs": [],
          "assets": [],
          "dirFiles": [
            {
              "file": "server/pom.xml",
              "lines": 539
            },
            {
              "file": "server/src/main/resources/application.yml",
              "lines": 106
            },
            {
              "file": "server/target/classes/application.yml",
              "lines": 106
            },
            {
              "file": "server/target/classes/generator/mybatis-generator.xml",
              "lines": 65
            },
            {
              "file": "server/target/classes/edp/SwaggerConfiguration.class",
              "lines": 36
            },
            {
              "file": "server/target/classes/mybatis/mybatis-config.xml",
              "lines": 33
            },
            {
              "file": "server/src/main/resources/banner.txt",
              "lines": 8
            },
            {
              "file": "server/target/classes/banner.txt",
              "lines": 8
            },
            {
              "file": "server/target/classes/edp/DavinciServerApplication.class",
              "lines": 7
            },
            {
              "file": "server/README.md",
              "lines": 0
            },
            {
              "file": "server/lib/davinci-elasticsearch-sql-5.1.2.jar",
              "lines": 0
            }
          ]
        }
      },
      {
        "name": "controller",
        "label": "controller",
        "dir": "server/src/main/java/edp/davinci/common/controller",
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
      },
      {
        "name": "service",
        "label": "服务层",
        "dir": "server/src/main/java/edp/davinci/core/service",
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
      },
      {
        "name": "dao",
        "label": "dao",
        "dir": "server/src/main/java/edp/davinci/dao",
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
      },
      {
        "name": "mapper",
        "label": "地图",
        "dir": "server/src/main/resources/mybatis/mapper",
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
      },
      {
        "name": "ProgressBar",
        "label": "ProgressBar",
        "dir": "webapp/app/components/ProgressBar/ProgressBar.js",
        "type": "自研组件",
        "file": "webapp/app/components/ProgressBar/ProgressBar.js",
        "lines": 145,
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
          "props": [
            "percent"
          ],
          "state": [
            "percent"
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
        "name": "ResizeHandle",
        "label": "ResizeHandle",
        "dir": "webapp/app/components/SplitPane/ResizeHandle.tsx",
        "type": "自研组件",
        "file": "webapp/app/components/SplitPane/ResizeHandle.tsx",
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
            "classnames",
            "libs"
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
        "name": "Star",
        "label": "Star",
        "dir": "webapp/app/components/StarPanel/Star.tsx",
        "type": "自研组件",
        "file": "webapp/app/components/StarPanel/Star.tsx",
        "lines": 121,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "Star"
          ],
          "imports": [
            "react",
            "antd",
            "containers",
            "components"
          ],
          "elements": [
            "IStar"
          ],
          "props": [
            "unStar",
            "d",
            "starUser"
          ],
          "state": [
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
      "imports": [
        "org.springframework.boot.autoconfigure.EnableAutoConfiguration",
        "org.springframework.boot.autoconfigure.SpringBootApplication",
        "org.springframework.scheduling.annotation.EnableScheduling",
        "libs",
        "components"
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
        "file": "assembly/src/main/assembly/assembly.xml",
        "lines": 110
      },
      {
        "file": "assembly/src/main/assembly/release.xml",
        "lines": 102
      },
      {
        "file": "assembly/pom.xml",
        "lines": 86
      },
      {
        "file": "server/pom.xml",
        "lines": 539
      },
      {
        "file": "server/src/main/resources/application.yml",
        "lines": 106
      },
      {
        "file": "server/target/classes/application.yml",
        "lines": 106
      },
      {
        "file": "server/target/classes/generator/mybatis-generator.xml",
        "lines": 65
      },
      {
        "file": "server/target/classes/edp/SwaggerConfiguration.class",
        "lines": 36
      },
      {
        "file": "server/target/classes/mybatis/mybatis-config.xml",
        "lines": 33
      },
      {
        "file": "server/src/main/resources/banner.txt",
        "lines": 8
      },
      {
        "file": "server/target/classes/banner.txt",
        "lines": 8
      },
      {
        "file": "server/target/classes/edp/DavinciServerApplication.class",
        "lines": 7
      },
      {
        "file": "server/README.md",
        "lines": 0
      },
      {
        "file": "server/lib/davinci-elasticsearch-sql-5.1.2.jar",
        "lines": 0
      }
    ],
    "confidence": 0,
    "aliases": [
      {
        "key": "sample-bi-davinci::CONTRIBUTING-CH.md",
        "name": "源码与文档",
        "label": "源码与文档",
        "path": "",
        "dir": "",
        "modules": 2
      },
      {
        "key": "sample-bi-davinci::assembly",
        "name": "assembly",
        "label": "assembly",
        "path": "",
        "dir": "",
        "modules": 2
      },
      {
        "key": "sample-bi-davinci::Container",
        "name": "Container",
        "label": "Container",
        "path": "",
        "dir": "",
        "modules": 2
      },
      {
        "key": "sample-bi-davinci::DataDrill",
        "name": "DataDrill",
        "label": "DataDrill",
        "path": "",
        "dir": "",
        "modules": 2
      },
      {
        "key": "sample-bi-davinci::server",
        "name": "server",
        "label": "server",
        "path": "",
        "dir": "",
        "modules": 2
      },
      {
        "key": "sample-bi-davinci::common",
        "name": "common",
        "label": "common",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "sample-bi-davinci::core",
        "name": "core",
        "label": "core",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "sample-bi-davinci::davinci",
        "name": "davinci",
        "label": "davinci",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "sample-bi-davinci::mybatis",
        "name": "mybatis",
        "label": "mybatis",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "sample-bi-davinci::ProgressBar",
        "name": "ProgressBar",
        "label": "ProgressBar",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "sample-bi-davinci::SplitPane",
        "name": "SplitPane",
        "label": "SplitPane",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "sample-bi-davinci::StarPanel",
        "name": "StarPanel",
        "label": "StarPanel",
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
export const SAMPLEBIDAVINCI_BY_PATTERN = SAMPLEBIDAVINCI_DOMAINS.reduce((acc, d) => {
  const key = d.patternLabel || '通用页面'
  if (!acc[key]) acc[key] = []
  acc[key].push(d)
  return acc
}, {})

/** 查单个业务域（按 key） */
export function SAMPLEBIDAVINCI_findDomain(key) {
  return SAMPLEBIDAVINCI_DOMAINS.find((d) => d.key === key) || null
}

export default {
  project: SAMPLEBIDAVINCI_PROJECT,
  domains: SAMPLEBIDAVINCI_DOMAINS,
  byPattern: SAMPLEBIDAVINCI_BY_PATTERN,
}
