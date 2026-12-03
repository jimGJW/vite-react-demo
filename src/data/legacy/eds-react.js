/**
 * data/legacy/eds-react.js · eds-react 存量功能内容层
 * ===============================================================
 * 脱敏重实现自存量项目 eds-react（React / Vite / TypeScript）。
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
export const EDSREACT_PROJECT = {
  name: "eds-react",
  slug: "eds-react",
  stack: ["React","Vite","TypeScript"],
  source: "front-end",
  sourceLabel: "前端项目库",
  description: "We follow version of EDS and want to address scrupulously types on all EDS Web Component and we want to present the most as possible of React component using CSS only components.",
  domainCount: 10,
  moduleCount: 63,
}

/** 业务域清单：每个域是一张能筛选、能增删改的表 */
export const EDSREACT_DOMAINS = [
  {
    "key": "eds-react::Menu",
    "label": "Menu",
    "name": "Menu",
    "page": null,
    "modules": [
      {
        "name": "Menu",
        "label": "菜单导航",
        "dir": "src/components/Menu/Menu.tsx",
        "type": "自研组件",
        "file": "src/components/Menu/Menu.tsx",
        "lines": 54,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 9,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "default"
          ],
          "imports": [],
          "elements": [
            "MenuItem",
            "MenuProps"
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
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "label",
        "label": "标签"
      },
      {
        "key": "secondaryText",
        "label": "secondary Text字段"
      },
      {
        "key": "group",
        "label": "group字段"
      },
      {
        "key": "isRemovable",
        "label": "is Removable字段"
      },
      {
        "key": "isDisabled",
        "label": "is Disabled字段"
      },
      {
        "key": "icon",
        "label": "icon字段"
      },
      {
        "key": "children",
        "label": "下级"
      },
      {
        "key": "key",
        "label": "键值"
      }
    ],
    "fields": [
      {
        "key": "label",
        "label": "标签",
        "type": "input"
      },
      {
        "key": "secondaryText",
        "label": "secondary Text字段",
        "type": "input"
      },
      {
        "key": "group",
        "label": "group字段",
        "type": "input"
      },
      {
        "key": "isRemovable",
        "label": "is Removable字段",
        "type": "input"
      },
      {
        "key": "isDisabled",
        "label": "is Disabled字段",
        "type": "input"
      },
      {
        "key": "icon",
        "label": "icon字段",
        "type": "input"
      },
      {
        "key": "children",
        "label": "下级",
        "type": "input"
      },
      {
        "key": "key",
        "label": "键值",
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
        "key": "secondaryText",
        "label": "secondary Text字段",
        "type": "input"
      },
      {
        "key": "group",
        "label": "group字段",
        "type": "input"
      },
      {
        "key": "isRemovable",
        "label": "is Removable字段",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "eds-react::src/components/Menu/Menu.tsx#0",
        "label": "标签-31",
        "secondaryText": "secondary Text字段-42",
        "group": "group字段-92",
        "isRemovable": "is Removable字段-58",
        "isDisabled": "is Disabled字段-17",
        "icon": "icon字段-56",
        "children": "下级-14",
        "key": "键值-84",
        "isSelected": "is Selected字段-30"
      },
      {
        "__id": "eds-react::src/components/Menu/Menu.tsx#1",
        "label": "标签-28",
        "secondaryText": "secondary Text字段-57",
        "group": "group字段-65",
        "isRemovable": "is Removable字段-21",
        "isDisabled": "is Disabled字段-78",
        "icon": "icon字段-65",
        "children": "下级-15",
        "key": "键值-59",
        "isSelected": "is Selected字段-17"
      },
      {
        "__id": "eds-react::src/components/Menu/Menu.tsx#2",
        "label": "标签-19",
        "secondaryText": "secondary Text字段-30",
        "group": "group字段-28",
        "isRemovable": "is Removable字段-44",
        "isDisabled": "is Disabled字段-27",
        "icon": "icon字段-20",
        "children": "下级-86",
        "key": "键值-56",
        "isSelected": "is Selected字段-54"
      },
      {
        "__id": "eds-react::src/components/Menu/Menu.tsx#3",
        "label": "标签-60",
        "secondaryText": "secondary Text字段-75",
        "group": "group字段-11",
        "isRemovable": "is Removable字段-23",
        "isDisabled": "is Disabled字段-30",
        "icon": "icon字段-47",
        "children": "下级-81",
        "key": "键值-77",
        "isSelected": "is Selected字段-71"
      },
      {
        "__id": "eds-react::src/components/Menu/Menu.tsx#4",
        "label": "标签-81",
        "secondaryText": "secondary Text字段-30",
        "group": "group字段-44",
        "isRemovable": "is Removable字段-58",
        "isDisabled": "is Disabled字段-91",
        "icon": "icon字段-44",
        "children": "下级-10",
        "key": "键值-18",
        "isSelected": "is Selected字段-86"
      },
      {
        "__id": "eds-react::src/components/Menu/Menu.tsx#5",
        "label": "标签-60",
        "secondaryText": "secondary Text字段-69",
        "group": "group字段-37",
        "isRemovable": "is Removable字段-15",
        "isDisabled": "is Disabled字段-78",
        "icon": "icon字段-63",
        "children": "下级-13",
        "key": "键值-71",
        "isSelected": "is Selected字段-85"
      },
      {
        "__id": "eds-react::src/components/Menu/Menu.tsx#6",
        "label": "标签-39",
        "secondaryText": "secondary Text字段-60",
        "group": "group字段-54",
        "isRemovable": "is Removable字段-88",
        "isDisabled": "is Disabled字段-35",
        "icon": "icon字段-10",
        "children": "下级-78",
        "key": "键值-78",
        "isSelected": "is Selected字段-66"
      },
      {
        "__id": "eds-react::src/components/Menu/Menu.tsx#7",
        "label": "标签-80",
        "secondaryText": "secondary Text字段-13",
        "group": "group字段-57",
        "isRemovable": "is Removable字段-21",
        "isDisabled": "is Disabled字段-22",
        "icon": "icon字段-29",
        "children": "下级-17",
        "key": "键值-71",
        "isSelected": "is Selected字段-19"
      }
    ],
    "profile": {
      "exports": [
        "default"
      ],
      "imports": [],
      "elements": [
        "MenuItem",
        "MenuProps"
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
    "files": [],
    "confidence": 0.35
  },
  {
    "key": "eds-react::Navigation",
    "label": "Navigation",
    "name": "Navigation",
    "page": null,
    "modules": [
      {
        "name": "Navigation",
        "label": "Navigation",
        "dir": "src/components/Navigation/Navigation.tsx",
        "type": "自研组件",
        "file": "src/components/Navigation/Navigation.tsx",
        "lines": 53,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 8,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "default"
          ],
          "imports": [
            "@internal-ux/eds-navigation"
          ],
          "elements": [
            "NavigationItemProps",
            "NavigationProps"
          ],
          "props": [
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
        "key": "id",
        "label": "ID"
      },
      {
        "key": "href",
        "label": "href字段"
      },
      {
        "key": "target",
        "label": "目标"
      },
      {
        "key": "children",
        "label": "下级"
      },
      {
        "key": "icon",
        "label": "icon字段"
      },
      {
        "key": "isOpened",
        "label": "is Opened字段"
      },
      {
        "key": "skipSelect",
        "label": "skip Select字段"
      }
    ],
    "fields": [
      {
        "key": "label",
        "label": "标签",
        "type": "input"
      },
      {
        "key": "id",
        "label": "ID",
        "type": "input"
      },
      {
        "key": "href",
        "label": "href字段",
        "type": "input"
      },
      {
        "key": "target",
        "label": "目标",
        "type": "input"
      },
      {
        "key": "children",
        "label": "下级",
        "type": "input"
      },
      {
        "key": "icon",
        "label": "icon字段",
        "type": "input"
      },
      {
        "key": "isOpened",
        "label": "is Opened字段",
        "type": "input"
      },
      {
        "key": "skipSelect",
        "label": "skip Select字段",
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
        "key": "id",
        "label": "ID",
        "type": "input"
      },
      {
        "key": "href",
        "label": "href字段",
        "type": "input"
      },
      {
        "key": "target",
        "label": "目标",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "eds-react::src/components/Navigation/Navigation.tsx#0",
        "label": "标签-47",
        "id": "ID-9364",
        "href": "href字段-22",
        "target": "目标-16",
        "children": "下级-22",
        "icon": "icon字段-62",
        "isOpened": "is Opened字段-48",
        "skipSelect": "skip Select字段-40"
      },
      {
        "__id": "eds-react::src/components/Navigation/Navigation.tsx#1",
        "label": "标签-84",
        "id": "ID-7543",
        "href": "href字段-47",
        "target": "目标-21",
        "children": "下级-21",
        "icon": "icon字段-47",
        "isOpened": "is Opened字段-91",
        "skipSelect": "skip Select字段-29"
      },
      {
        "__id": "eds-react::src/components/Navigation/Navigation.tsx#2",
        "label": "标签-19",
        "id": "ID-6905",
        "href": "href字段-88",
        "target": "目标-72",
        "children": "下级-72",
        "icon": "icon字段-98",
        "isOpened": "is Opened字段-20",
        "skipSelect": "skip Select字段-98"
      },
      {
        "__id": "eds-react::src/components/Navigation/Navigation.tsx#3",
        "label": "标签-88",
        "id": "ID-4862",
        "href": "href字段-53",
        "target": "目标-63",
        "children": "下级-67",
        "icon": "icon字段-61",
        "isOpened": "is Opened字段-99",
        "skipSelect": "skip Select字段-25"
      },
      {
        "__id": "eds-react::src/components/Navigation/Navigation.tsx#4",
        "label": "标签-87",
        "id": "ID-8075",
        "href": "href字段-34",
        "target": "目标-10",
        "children": "下级-66",
        "icon": "icon字段-44",
        "isOpened": "is Opened字段-54",
        "skipSelect": "skip Select字段-78"
      },
      {
        "__id": "eds-react::src/components/Navigation/Navigation.tsx#5",
        "label": "标签-42",
        "id": "ID-3410",
        "href": "href字段-87",
        "target": "目标-35",
        "children": "下级-41",
        "icon": "icon字段-45",
        "isOpened": "is Opened字段-21",
        "skipSelect": "skip Select字段-35"
      },
      {
        "__id": "eds-react::src/components/Navigation/Navigation.tsx#6",
        "label": "标签-65",
        "id": "ID-5406",
        "href": "href字段-16",
        "target": "目标-36",
        "children": "下级-24",
        "icon": "icon字段-94",
        "isOpened": "is Opened字段-14",
        "skipSelect": "skip Select字段-60"
      },
      {
        "__id": "eds-react::src/components/Navigation/Navigation.tsx#7",
        "label": "标签-92",
        "id": "ID-9431",
        "href": "href字段-77",
        "target": "目标-47",
        "children": "下级-17",
        "icon": "icon字段-15",
        "isOpened": "is Opened字段-19",
        "skipSelect": "skip Select字段-27"
      }
    ],
    "profile": {
      "exports": [
        "default"
      ],
      "imports": [
        "@internal-ux/eds-navigation"
      ],
      "elements": [
        "NavigationItemProps",
        "NavigationProps"
      ],
      "props": [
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
      "assets": []
    },
    "files": [],
    "confidence": 0.35
  },
  {
    "key": "eds-react::ButtonGroup",
    "label": "ButtonGroup",
    "name": "ButtonGroup",
    "page": null,
    "modules": [
      {
        "name": "ButtonGroup",
        "label": "ButtonGroup",
        "dir": "src/components/ButtonGroup/ButtonGroup.tsx",
        "type": "自研组件",
        "file": "src/components/ButtonGroup/ButtonGroup.tsx",
        "lines": 95,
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
            "classnames",
            "uniqid"
          ],
          "elements": [
            "HTMLInputElement",
            "HTMLDivElement"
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
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "id",
        "label": "ID"
      },
      {
        "key": "value",
        "label": "value字段"
      },
      {
        "key": "text",
        "label": "text字段"
      },
      {
        "key": "disabled",
        "label": "disabled字段"
      },
      {
        "key": "icon",
        "label": "icon字段"
      }
    ],
    "fields": [
      {
        "key": "id",
        "label": "ID",
        "type": "input"
      },
      {
        "key": "value",
        "label": "value字段",
        "type": "input"
      },
      {
        "key": "text",
        "label": "text字段",
        "type": "input"
      },
      {
        "key": "disabled",
        "label": "disabled字段",
        "type": "input"
      },
      {
        "key": "icon",
        "label": "icon字段",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "id",
        "label": "ID",
        "type": "input"
      },
      {
        "key": "value",
        "label": "value字段",
        "type": "input"
      },
      {
        "key": "text",
        "label": "text字段",
        "type": "input"
      },
      {
        "key": "disabled",
        "label": "disabled字段",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "eds-react::src/components/ButtonGroup/ButtonGroup.tsx#0",
        "id": "ID-3755",
        "value": "709",
        "text": "text字段-88",
        "disabled": "disabled字段-73",
        "icon": "icon字段-20"
      },
      {
        "__id": "eds-react::src/components/ButtonGroup/ButtonGroup.tsx#1",
        "id": "ID-7780",
        "value": "544",
        "text": "text字段-47",
        "disabled": "disabled字段-92",
        "icon": "icon字段-81"
      },
      {
        "__id": "eds-react::src/components/ButtonGroup/ButtonGroup.tsx#2",
        "id": "ID-1588",
        "value": "239",
        "text": "text字段-88",
        "disabled": "disabled字段-89",
        "icon": "icon字段-10"
      },
      {
        "__id": "eds-react::src/components/ButtonGroup/ButtonGroup.tsx#3",
        "id": "ID-5362",
        "value": "718",
        "text": "text字段-61",
        "disabled": "disabled字段-80",
        "icon": "icon字段-23"
      },
      {
        "__id": "eds-react::src/components/ButtonGroup/ButtonGroup.tsx#4",
        "id": "ID-5454",
        "value": "133",
        "text": "text字段-34",
        "disabled": "disabled字段-41",
        "icon": "icon字段-48"
      },
      {
        "__id": "eds-react::src/components/ButtonGroup/ButtonGroup.tsx#5",
        "id": "ID-3195",
        "value": "852",
        "text": "text字段-49",
        "disabled": "disabled字段-56",
        "icon": "icon字段-13"
      },
      {
        "__id": "eds-react::src/components/ButtonGroup/ButtonGroup.tsx#6",
        "id": "ID-4956",
        "value": "475",
        "text": "text字段-52",
        "disabled": "disabled字段-13",
        "icon": "icon字段-78"
      },
      {
        "__id": "eds-react::src/components/ButtonGroup/ButtonGroup.tsx#7",
        "id": "ID-3813",
        "value": "322",
        "text": "text字段-33",
        "disabled": "disabled字段-38",
        "icon": "icon字段-49"
      }
    ],
    "profile": {
      "exports": [],
      "imports": [
        "react",
        "classnames",
        "uniqid"
      ],
      "elements": [
        "HTMLInputElement",
        "HTMLDivElement"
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
    "files": [],
    "confidence": 0.35
  },
  {
    "key": "eds-react::Select",
    "label": "Select",
    "name": "Select",
    "page": null,
    "modules": [
      {
        "name": "Select",
        "label": "Select",
        "dir": "src/components/Select/Select.tsx",
        "type": "自研组件",
        "file": "src/components/Select/Select.tsx",
        "lines": 116,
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
            "moment",
            "@internal-ux/eds-select"
          ],
          "elements": [
            "SelectItem"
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
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "value",
        "label": "value字段"
      },
      {
        "key": "label",
        "label": "标签"
      },
      {
        "key": "disabled",
        "label": "disabled字段"
      },
      {
        "key": "description",
        "label": "description字段"
      },
      {
        "key": "href",
        "label": "href字段"
      }
    ],
    "fields": [
      {
        "key": "value",
        "label": "value字段",
        "type": "input"
      },
      {
        "key": "label",
        "label": "标签",
        "type": "input"
      },
      {
        "key": "disabled",
        "label": "disabled字段",
        "type": "input"
      },
      {
        "key": "description",
        "label": "description字段",
        "type": "input"
      },
      {
        "key": "href",
        "label": "href字段",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "value",
        "label": "value字段",
        "type": "input"
      },
      {
        "key": "label",
        "label": "标签",
        "type": "input"
      },
      {
        "key": "disabled",
        "label": "disabled字段",
        "type": "input"
      },
      {
        "key": "description",
        "label": "description字段",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "eds-react::src/components/Select/Select.tsx#0",
        "value": "451",
        "label": "标签-89",
        "disabled": "disabled字段-93",
        "description": "description字段-23",
        "href": "href字段-82"
      },
      {
        "__id": "eds-react::src/components/Select/Select.tsx#1",
        "value": "650",
        "label": "标签-86",
        "disabled": "disabled字段-32",
        "description": "description字段-50",
        "href": "href字段-73"
      },
      {
        "__id": "eds-react::src/components/Select/Select.tsx#2",
        "value": "897",
        "label": "标签-31",
        "disabled": "disabled字段-55",
        "description": "description字段-53",
        "href": "href字段-14"
      },
      {
        "__id": "eds-react::src/components/Select/Select.tsx#3",
        "value": "232",
        "label": "标签-82",
        "disabled": "disabled字段-92",
        "description": "description字段-14",
        "href": "href字段-55"
      },
      {
        "__id": "eds-react::src/components/Select/Select.tsx#4",
        "value": "687",
        "label": "标签-69",
        "disabled": "disabled字段-87",
        "description": "description字段-21",
        "href": "href字段-82"
      },
      {
        "__id": "eds-react::src/components/Select/Select.tsx#5",
        "value": "886",
        "label": "标签-52",
        "disabled": "disabled字段-10",
        "description": "description字段-36",
        "href": "href字段-81"
      },
      {
        "__id": "eds-react::src/components/Select/Select.tsx#6",
        "value": "261",
        "label": "标签-43",
        "disabled": "disabled字段-69",
        "description": "description字段-89",
        "href": "href字段-10"
      },
      {
        "__id": "eds-react::src/components/Select/Select.tsx#7",
        "value": "564",
        "label": "标签-66",
        "disabled": "disabled字段-18",
        "description": "description字段-52",
        "href": "href字段-21"
      }
    ],
    "profile": {
      "exports": [],
      "imports": [
        "moment",
        "@internal-ux/eds-select"
      ],
      "elements": [
        "SelectItem"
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
    "files": [],
    "confidence": 0.35
  },
  {
    "key": "eds-react::SideNav",
    "label": "SideNav",
    "name": "SideNav",
    "page": null,
    "modules": [
      {
        "name": "SideNav",
        "label": "SideNav",
        "dir": "src/components/SideNav/SideNav.tsx",
        "type": "自研组件",
        "file": "src/components/SideNav/SideNav.tsx",
        "lines": 71,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 5,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [],
          "elements": [
            "SideNavMainItemProps",
            "SideNavItemProps",
            "SideNavSubItemProps"
          ],
          "props": [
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
        "key": "icon",
        "label": "icon字段"
      },
      {
        "key": "isSelected",
        "label": "is Selected字段"
      },
      {
        "key": "children",
        "label": "下级"
      },
      {
        "key": "isOpened",
        "label": "is Opened字段"
      }
    ],
    "fields": [
      {
        "key": "label",
        "label": "标签",
        "type": "input"
      },
      {
        "key": "icon",
        "label": "icon字段",
        "type": "input"
      },
      {
        "key": "isSelected",
        "label": "is Selected字段",
        "type": "input"
      },
      {
        "key": "children",
        "label": "下级",
        "type": "input"
      },
      {
        "key": "isOpened",
        "label": "is Opened字段",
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
        "key": "icon",
        "label": "icon字段",
        "type": "input"
      },
      {
        "key": "isSelected",
        "label": "is Selected字段",
        "type": "input"
      },
      {
        "key": "children",
        "label": "下级",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "eds-react::src/components/SideNav/SideNav.tsx#0",
        "label": "标签-65",
        "icon": "icon字段-50",
        "isSelected": "is Selected字段-88",
        "children": "下级-40",
        "isOpened": "is Opened字段-32"
      },
      {
        "__id": "eds-react::src/components/SideNav/SideNav.tsx#1",
        "label": "标签-68",
        "icon": "icon字段-53",
        "isSelected": "is Selected字段-49",
        "children": "下级-27",
        "isOpened": "is Opened字段-79"
      },
      {
        "__id": "eds-react::src/components/SideNav/SideNav.tsx#2",
        "label": "标签-13",
        "icon": "icon字段-54",
        "isSelected": "is Selected字段-32",
        "children": "下级-16",
        "isOpened": "is Opened字段-32"
      },
      {
        "__id": "eds-react::src/components/SideNav/SideNav.tsx#3",
        "label": "标签-22",
        "icon": "icon字段-59",
        "isSelected": "is Selected字段-71",
        "children": "下级-61",
        "isOpened": "is Opened字段-63"
      },
      {
        "__id": "eds-react::src/components/SideNav/SideNav.tsx#4",
        "label": "标签-71",
        "icon": "icon字段-24",
        "isSelected": "is Selected字段-16",
        "children": "下级-32",
        "isOpened": "is Opened字段-46"
      },
      {
        "__id": "eds-react::src/components/SideNav/SideNav.tsx#5",
        "label": "标签-88",
        "icon": "icon字段-21",
        "isSelected": "is Selected字段-57",
        "children": "下级-43",
        "isOpened": "is Opened字段-75"
      },
      {
        "__id": "eds-react::src/components/SideNav/SideNav.tsx#6",
        "label": "标签-67",
        "icon": "icon字段-24",
        "isSelected": "is Selected字段-44",
        "children": "下级-70",
        "isOpened": "is Opened字段-44"
      },
      {
        "__id": "eds-react::src/components/SideNav/SideNav.tsx#7",
        "label": "标签-84",
        "icon": "icon字段-39",
        "isSelected": "is Selected字段-25",
        "children": "下级-99",
        "isOpened": "is Opened字段-65"
      }
    ],
    "profile": {
      "exports": [],
      "imports": [],
      "elements": [
        "SideNavMainItemProps",
        "SideNavItemProps",
        "SideNavSubItemProps"
      ],
      "props": [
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
      "assets": []
    },
    "files": [],
    "confidence": 0.35
  },
  {
    "key": "eds-react::Footer",
    "label": "Footer",
    "name": "Footer",
    "page": null,
    "modules": [
      {
        "name": "Footer",
        "label": "Footer",
        "dir": "src/components/Footer/Footer.tsx",
        "type": "自研组件",
        "file": "src/components/Footer/Footer.tsx",
        "lines": 33,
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
          "imports": [],
          "elements": [
            "FooterProps"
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
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "name",
        "label": "名称"
      },
      {
        "key": "url",
        "label": "url字段"
      },
      {
        "key": "content",
        "label": "内容"
      }
    ],
    "fields": [
      {
        "key": "name",
        "label": "名称",
        "type": "input"
      },
      {
        "key": "url",
        "label": "url字段",
        "type": "input"
      },
      {
        "key": "content",
        "label": "内容",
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
        "key": "url",
        "label": "url字段",
        "type": "input"
      },
      {
        "key": "content",
        "label": "内容",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "eds-react::src/components/Footer/Footer.tsx#0",
        "name": "示例用户 A",
        "url": "url字段-34",
        "content": "内容-76"
      },
      {
        "__id": "eds-react::src/components/Footer/Footer.tsx#1",
        "name": "示例用户 B",
        "url": "url字段-63",
        "content": "内容-15"
      },
      {
        "__id": "eds-react::src/components/Footer/Footer.tsx#2",
        "name": "示例用户 B",
        "url": "url字段-46",
        "content": "内容-62"
      },
      {
        "__id": "eds-react::src/components/Footer/Footer.tsx#3",
        "name": "示例用户 B",
        "url": "url字段-31",
        "content": "内容-11"
      },
      {
        "__id": "eds-react::src/components/Footer/Footer.tsx#4",
        "name": "示例用户 C",
        "url": "url字段-74",
        "content": "内容-78"
      },
      {
        "__id": "eds-react::src/components/Footer/Footer.tsx#5",
        "name": "示例用户 B",
        "url": "url字段-69",
        "content": "内容-37"
      },
      {
        "__id": "eds-react::src/components/Footer/Footer.tsx#6",
        "name": "示例用户 C",
        "url": "url字段-58",
        "content": "内容-22"
      },
      {
        "__id": "eds-react::src/components/Footer/Footer.tsx#7",
        "name": "示例用户 A",
        "url": "url字段-29",
        "content": "内容-11"
      }
    ],
    "profile": {
      "exports": [
        "default"
      ],
      "imports": [],
      "elements": [
        "FooterProps"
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
    "files": [],
    "confidence": 0.35
  },
  {
    "key": "eds-react::Pagination",
    "label": "Pagination",
    "name": "Pagination",
    "page": null,
    "modules": [
      {
        "name": "PageNumbers",
        "label": "PageNumbers",
        "dir": "src/components/Pagination/PageNumbers.tsx",
        "type": "自研组件",
        "file": "src/components/Pagination/PageNumbers.tsx",
        "lines": 239,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "PrevButton"
          ],
          "imports": [
            "react"
          ],
          "elements": [
            "Icon"
          ],
          "props": [
            "current",
            "onUpdatePage"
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
        "name": "PageRows",
        "label": "PageRows",
        "dir": "src/components/Pagination/PageRows.tsx",
        "type": "自研组件",
        "file": "src/components/Pagination/PageRows.tsx",
        "lines": 104,
        "fileCount": 1,
        "empty": "",
        "pattern": "chart",
        "patternLabel": "图表看板",
        "confidence": 0.35,
        "columnCount": 3,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "react",
            "classnames"
          ],
          "elements": [],
          "props": [],
          "state": [
            "currentOption",
            "isOpened"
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
        "key": "selectedOption",
        "label": "selected Option字段"
      },
      {
        "key": "rowCountOptions",
        "label": "row 数量 Options"
      },
      {
        "key": "labels",
        "label": "labels字段"
      }
    ],
    "fields": [
      {
        "key": "selectedOption",
        "label": "selected Option字段",
        "type": "input"
      },
      {
        "key": "rowCountOptions",
        "label": "row 数量 Options",
        "type": "input"
      },
      {
        "key": "labels",
        "label": "labels字段",
        "type": "input"
      }
    ],
    "filters": [
      {
        "key": "selectedOption",
        "label": "selected Option字段",
        "type": "input"
      },
      {
        "key": "rowCountOptions",
        "label": "row 数量 Options",
        "type": "input"
      },
      {
        "key": "labels",
        "label": "labels字段",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "eds-react::src/components/Pagination/PageRows.tsx#0",
        "selectedOption": "selected Option字段-35",
        "rowCountOptions": "959",
        "labels": "labels字段-94"
      },
      {
        "__id": "eds-react::src/components/Pagination/PageRows.tsx#1",
        "selectedOption": "selected Option字段-40",
        "rowCountOptions": "710",
        "labels": "labels字段-97"
      },
      {
        "__id": "eds-react::src/components/Pagination/PageRows.tsx#2",
        "selectedOption": "selected Option字段-99",
        "rowCountOptions": "397",
        "labels": "labels字段-16"
      },
      {
        "__id": "eds-react::src/components/Pagination/PageRows.tsx#3",
        "selectedOption": "selected Option字段-98",
        "rowCountOptions": "676",
        "labels": "labels字段-29"
      },
      {
        "__id": "eds-react::src/components/Pagination/PageRows.tsx#4",
        "selectedOption": "selected Option字段-55",
        "rowCountOptions": "391",
        "labels": "labels字段-74"
      },
      {
        "__id": "eds-react::src/components/Pagination/PageRows.tsx#5",
        "selectedOption": "selected Option字段-18",
        "rowCountOptions": "210",
        "labels": "labels字段-11"
      },
      {
        "__id": "eds-react::src/components/Pagination/PageRows.tsx#6",
        "selectedOption": "selected Option字段-81",
        "rowCountOptions": "349",
        "labels": "labels字段-60"
      },
      {
        "__id": "eds-react::src/components/Pagination/PageRows.tsx#7",
        "selectedOption": "selected Option字段-58",
        "rowCountOptions": "124",
        "labels": "labels字段-95"
      }
    ],
    "profile": {
      "exports": [
        "PrevButton"
      ],
      "imports": [
        "react",
        "classnames"
      ],
      "elements": [
        "Icon"
      ],
      "props": [
        "current",
        "onUpdatePage"
      ],
      "state": [
        "currentOption",
        "isOpened"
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
    "confidence": 0.17
  },
  {
    "key": "eds-react::Breadcrumb",
    "label": "Breadcrumb",
    "name": "Breadcrumb",
    "page": null,
    "modules": [
      {
        "name": "Breadcrumb",
        "label": "Breadcrumb",
        "dir": "src/components/Breadcrumb/Breadcrumb.tsx",
        "type": "自研组件",
        "file": "src/components/Breadcrumb/Breadcrumb.tsx",
        "lines": 55,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 2,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "default"
          ],
          "imports": [
            "react"
          ],
          "elements": [
            "HTMLElement",
            "AutoIcon"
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
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [
      {
        "key": "name",
        "label": "名称"
      },
      {
        "key": "href",
        "label": "href字段"
      }
    ],
    "fields": [
      {
        "key": "name",
        "label": "名称",
        "type": "input"
      },
      {
        "key": "href",
        "label": "href字段",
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
        "key": "href",
        "label": "href字段",
        "type": "input"
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "eds-react::src/components/Breadcrumb/Breadcrumb.tsx#0",
        "name": "示例用户 C",
        "href": "href字段-20"
      },
      {
        "__id": "eds-react::src/components/Breadcrumb/Breadcrumb.tsx#1",
        "name": "示例用户 C",
        "href": "href字段-73"
      },
      {
        "__id": "eds-react::src/components/Breadcrumb/Breadcrumb.tsx#2",
        "name": "示例用户 B",
        "href": "href字段-64"
      },
      {
        "__id": "eds-react::src/components/Breadcrumb/Breadcrumb.tsx#3",
        "name": "示例用户 B",
        "href": "href字段-81"
      },
      {
        "__id": "eds-react::src/components/Breadcrumb/Breadcrumb.tsx#4",
        "name": "示例用户 B",
        "href": "href字段-10"
      },
      {
        "__id": "eds-react::src/components/Breadcrumb/Breadcrumb.tsx#5",
        "name": "示例用户 A",
        "href": "href字段-29"
      },
      {
        "__id": "eds-react::src/components/Breadcrumb/Breadcrumb.tsx#6",
        "name": "示例用户 B",
        "href": "href字段-90"
      },
      {
        "__id": "eds-react::src/components/Breadcrumb/Breadcrumb.tsx#7",
        "name": "示例用户 A",
        "href": "href字段-43"
      }
    ],
    "profile": {
      "exports": [
        "default"
      ],
      "imports": [
        "react"
      ],
      "elements": [
        "HTMLElement",
        "AutoIcon"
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
    "files": [],
    "confidence": 0.35
  },
  {
    "key": "eds-react::Filter",
    "label": "Filter",
    "name": "Filter",
    "page": null,
    "modules": [
      {
        "name": "Filter",
        "label": "Filter",
        "dir": "src/components/Filter/Filter.tsx",
        "type": "自研组件",
        "file": "src/components/Filter/Filter.tsx",
        "lines": 31,
        "fileCount": 1,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0.35,
        "columnCount": 2,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "default"
          ],
          "imports": [],
          "elements": [
            "FilterItem",
            "FilterProps"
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
      }
    ],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [
      {
        "__id": "eds-react::src/components/Filter/Filter.tsx#0",
        "label": "标签-65",
        "value": "371"
      },
      {
        "__id": "eds-react::src/components/Filter/Filter.tsx#1",
        "label": "标签-88",
        "value": "954"
      },
      {
        "__id": "eds-react::src/components/Filter/Filter.tsx#2",
        "label": "标签-77",
        "value": "833"
      },
      {
        "__id": "eds-react::src/components/Filter/Filter.tsx#3",
        "label": "标签-86",
        "value": "888"
      },
      {
        "__id": "eds-react::src/components/Filter/Filter.tsx#4",
        "label": "标签-91",
        "value": "175"
      },
      {
        "__id": "eds-react::src/components/Filter/Filter.tsx#5",
        "label": "标签-16",
        "value": "162"
      },
      {
        "__id": "eds-react::src/components/Filter/Filter.tsx#6",
        "label": "标签-31",
        "value": "853"
      },
      {
        "__id": "eds-react::src/components/Filter/Filter.tsx#7",
        "label": "标签-68",
        "value": "928"
      }
    ],
    "profile": {
      "exports": [
        "default"
      ],
      "imports": [],
      "elements": [
        "FilterItem",
        "FilterProps"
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
    "files": [],
    "confidence": 0.35
  },
  {
    "key": "eds-react::changelog.md",
    "label": "源码档案",
    "name": "源码档案",
    "page": null,
    "modules": [
      {
        "name": "Canvas",
        "label": "Canvas",
        "dir": "src/components/LayoutPanel/Canvas.tsx",
        "type": "自研组件",
        "file": "src/components/LayoutPanel/Canvas.tsx",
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
            "classnames"
          ],
          "elements": [
            "HTMLDivElement"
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
        "name": "FixPanel",
        "label": "FixPanel",
        "dir": "src/components/LayoutPanel/FixPanel.tsx",
        "type": "自研组件",
        "file": "src/components/LayoutPanel/FixPanel.tsx",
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
            "classnames"
          ],
          "elements": [
            "HTMLDivElement"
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
        "name": "FloatPanel",
        "label": "FloatPanel",
        "dir": "src/components/LayoutPanel/FloatPanel.tsx",
        "type": "自研组件",
        "file": "src/components/LayoutPanel/FloatPanel.tsx",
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
            "react",
            "classnames"
          ],
          "elements": [
            "HTMLDivElement"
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
        "name": "Panel",
        "label": "Panel",
        "dir": "src/components/LayoutPanel/Panel.tsx",
        "type": "自研组件",
        "file": "src/components/LayoutPanel/Panel.tsx",
        "lines": 49,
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
            "classnames"
          ],
          "elements": [
            "HTMLDivElement"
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
        "name": "changelog.md",
        "label": "changelog（文档）",
        "dir": "changelog.md",
        "type": "文档",
        "file": "changelog.md",
        "lines": 143,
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
            "Release Notes",
            "[1.12.0] - 2022-09-26",
            "[1.11.2] - 2022-09-07",
            "[1.11.1] - 2022-08-22",
            "[1.11.0] - 2022-07-22",
            "[1.10.5] - 2022-06-17",
            "[1.10.4] - 2022-06-02",
            "[1.10.3] - 2022-05-16"
          ],
          "entries": [
            "feat: EDS React update of 1.12.0",
            "feat: import now EDS components",
            "Feature/update 1.11.2 (#345)",
            "fix: list onSelectionChanged should be optional (#344)",
            "feat: add info about update timing in contributing.md (#328)",
            "Update types and icons to match EDS 1.11.1",
            "feat: add new icons (#322)",
            "feat: EDS React update of 1.11.0 (#321)",
            "fix: add exports case for src and lib (#308)",
            "Update types and icons to match EDS 1.10.5",
            "fix: update class to apply action button styling on pagination icon … (#305)",
            "Update types and icons to match EDS 1.10.4",
            "DateRange's `DateChangedEvent` has been renamed as `DateRangeDateChangedEvent`",
            "MultiSelect's `ChangeEvent` has been renamed as `MultiSelectChangedEvent`",
            "Search's `ChangeEvent` has been renamed as `SearchChangeEvent`",
            "SideNav's `ItemSelectedEvent` has been renamed as `SideNavItemSelectedEvent`",
            "Spinbox's `ValueChangedEvent` has been renamed as `SpinboxValueChangedEvent`",
            "Textarea's `ValueEvent` has been renamed as `TextareaValueEvent`",
            "TimePicker's `ErrorEvent` has been renamed as `TimePickerErrorEvent`",
            "Update types and icons to match EDS 1.10.3"
          ],
          "libs": [],
          "assets": [],
          "dirFiles": []
        }
      },
      {
        "name": "CONTRIBUTING.md",
        "label": "CONTRIBUTING（文档）",
        "dir": "CONTRIBUTING.md",
        "type": "文档",
        "file": "CONTRIBUTING.md",
        "lines": 255,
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
            "~@internal-ux"
          ],
          "elements": [],
          "props": [],
          "state": [],
          "apis": [],
          "functions": [],
          "classes": [],
          "routes": [],
          "sections": [
            "What is the right time to update EDS React ?",
            "New component basics",
            "Implement CSS-Only components",
            "Step 1: Carefully Read EDS \"Usage Patterns & Guidelines\"",
            "Step 2: Look at the \"Component Code\" tab (if available)",
            "Step 3: Get the component's code",
            "Step 4: Implement, Test, Create the story"
          ],
          "entries": [
            "A `.tsx` main file where the component is implemented/wrapped",
            "An `index.ts` file which exports everything from the component",
            "A `.stories.tsx` file where the component is showcased",
            "A `tests` folder which will contain the test files (for CSS-Only components)",
            "Possibly a `components` subfolder in case the component needs to be broken down into several subcomponents.",
            "If the component has an EDS wrapped version, this version should be the main file named `MyComponent.tsx`",
            "If the component only has a CSS-Only implementation, this version should be the main file named `MyComponent.tsx`"
          ],
          "libs": [],
          "assets": [],
          "dirFiles": []
        }
      },
      {
        "name": "TESTING.md",
        "label": "TESTING（文档）",
        "dir": "TESTING.md",
        "type": "文档",
        "file": "TESTING.md",
        "lines": 85,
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
            "@testing-library/react"
          ],
          "elements": [
            "MyComponent"
          ],
          "props": [],
          "state": [],
          "apis": [],
          "functions": [],
          "classes": [],
          "routes": [],
          "sections": [
            "Testing",
            "Writing tests",
            "React Testing Library"
          ],
          "entries": [
            "`describe` represents the declaration of a set/collection of tests. It can be useful to separate your tests in different categories.",
            "`expect` represents the assertion that must be fulfilled so the test is considered as passed."
          ],
          "libs": [],
          "assets": [],
          "dirFiles": []
        }
      },
      {
        "name": "ModalWrapper",
        "label": "ModalWrapper",
        "dir": "examples/src/components/ModalWrapper.tsx",
        "type": "自研组件",
        "file": "examples/src/components/ModalWrapper.tsx",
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
            "default"
          ],
          "imports": [
            "react",
            "@internal-ux/eds-react"
          ],
          "elements": [
            "ActionButton",
            "Modal"
          ],
          "props": [],
          "state": [
            "modalOpen"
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
        "name": "MultiStepWizardWrapper",
        "label": "MultiStepWizardWrapper",
        "dir": "examples/src/components/MultiStepWizardWrapper.tsx",
        "type": "自研组件",
        "file": "examples/src/components/MultiStepWizardWrapper.tsx",
        "lines": 36,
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
            "@internal-ux/eds-react"
          ],
          "elements": [
            "StepProps",
            "MultiStepWizard"
          ],
          "props": [],
          "state": [
            "openedStep"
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
        "name": "ShowCard",
        "label": "ShowCard",
        "dir": "examples/src/components/ShowCard.tsx",
        "type": "自研组件",
        "file": "examples/src/components/ShowCard.tsx",
        "lines": 13,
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
        "name": "AutoIcon",
        "label": "AutoIcon",
        "dir": "src/components/Icon/AutoIcon.tsx",
        "type": "自研组件",
        "file": "src/components/Icon/AutoIcon.tsx",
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
            "react"
          ],
          "elements": [
            "HTMLSpanElement",
            "AutoIconProps",
            "Icon",
            "StaticIcon"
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
        "name": "Icon",
        "label": "Icon",
        "dir": "src/components/Icon/Icon.tsx",
        "type": "自研组件",
        "file": "src/components/Icon/Icon.tsx",
        "lines": 35,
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
          "imports": [],
          "elements": [
            "IconProps"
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
        "name": "StaticIcon",
        "label": "StaticIcon",
        "dir": "src/components/Icon/StaticIcon.tsx",
        "type": "自研组件",
        "file": "src/components/Icon/StaticIcon.tsx",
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
            "classnames"
          ],
          "elements": [
            "HTMLSpanElement"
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
        "name": "ActionButton",
        "label": "ActionButton",
        "dir": "src/components/ActionButton/ActionButton.tsx",
        "type": "自研组件",
        "file": "src/components/ActionButton/ActionButton.tsx",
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
            "classnames"
          ],
          "elements": [
            "HTMLButtonElement",
            "AutoIcon"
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
        "name": "ActionButtonLink",
        "label": "ActionButtonLink",
        "dir": "src/components/ActionButton/ActionButtonLink.tsx",
        "type": "自研组件",
        "file": "src/components/ActionButton/ActionButtonLink.tsx",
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
            "default"
          ],
          "imports": [
            "react",
            "classnames"
          ],
          "elements": [
            "HTMLAnchorElement",
            "AutoIcon"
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
        "name": "Datagrid",
        "label": "Datagrid",
        "dir": "src/components/Datagrid/Datagrid.tsx",
        "type": "自研组件",
        "file": "src/components/Datagrid/Datagrid.tsx",
        "lines": 228,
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
            "@internal-ux/eds-datagrid"
          ],
          "elements": [
            "T",
            "RowDetail"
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
        "name": "DatagridSlots",
        "label": "DatagridSlots",
        "dir": "src/components/Datagrid/DatagridSlots.tsx",
        "type": "自研组件",
        "file": "src/components/Datagrid/DatagridSlots.tsx",
        "lines": 34,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "CustomCell",
            "ExpandRow"
          ],
          "imports": [
            "react"
          ],
          "elements": [
            "CustomCellProps"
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
        "name": "extractVersions.js",
        "label": "extractVersions",
        "dir": "scripts/extractVersions.js",
        "type": "脚本",
        "file": "scripts/extractVersions.js",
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
          "imports": [
            "fs"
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
        "name": "filterFiles.js",
        "label": "文件管理",
        "dir": "scripts/filterFiles.js",
        "type": "脚本",
        "file": "scripts/filterFiles.js",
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
          "imports": [
            "path",
            "fs"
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
        "name": "Tabs",
        "label": "Tabs",
        "dir": "src/components/Tabs/Tabs.tsx",
        "type": "自研组件",
        "file": "src/components/Tabs/Tabs.tsx",
        "lines": 34,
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
          "imports": [],
          "elements": [
            "TabsItemProps",
            "TabsProps"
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
        "name": "TabsItem",
        "label": "TabsItem",
        "dir": "src/components/Tabs/TabsItem.tsx",
        "type": "自研组件",
        "file": "src/components/Tabs/TabsItem.tsx",
        "lines": 21,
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
          "imports": [],
          "elements": [
            "TabsItemProps"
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
        "name": "Accordion",
        "label": "Accordion",
        "dir": "src/components/Accordion/Accordion.tsx",
        "type": "自研组件",
        "file": "src/components/Accordion/Accordion.tsx",
        "lines": 37,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "AccordionItem",
            "default"
          ],
          "imports": [],
          "elements": [
            "AccordionProps",
            "AccordionItemProps"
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
        "name": "Badge",
        "label": "Badge",
        "dir": "src/components/Badge/Badge.tsx",
        "type": "自研组件",
        "file": "src/components/Badge/Badge.tsx",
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
            "classnames"
          ],
          "elements": [
            "BadgeProps"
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
        "name": "DatePicker",
        "label": "DatePicker",
        "dir": "src/components/DatePicker/DatePicker.tsx",
        "type": "自研组件",
        "file": "src/components/DatePicker/DatePicker.tsx",
        "lines": 43,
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
            "moment"
          ],
          "elements": [
            "DatePickerProps"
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
        "name": "DateRange",
        "label": "DateRange",
        "dir": "src/components/DateRange/DateRange.tsx",
        "type": "自研组件",
        "file": "src/components/DateRange/DateRange.tsx",
        "lines": 41,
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
            "moment"
          ],
          "elements": [
            "DatePickerProps",
            "DateRangeProps"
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
        "name": "DefectHighlight",
        "label": "DefectHighlight",
        "dir": "src/storybook/components/DefectHighlight/DefectHighlight.tsx",
        "type": "自研组件",
        "file": "src/storybook/components/DefectHighlight/DefectHighlight.tsx",
        "lines": 74,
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
          "elements": [
            "DefectHighlightProps",
            "SystemNotification"
          ],
          "props": [],
          "state": [
            "remountTracker"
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
        "name": "FileUpload",
        "label": "文件管理",
        "dir": "src/components/FileUpload/FileUpload.tsx",
        "type": "自研组件",
        "file": "src/components/FileUpload/FileUpload.tsx",
        "lines": 21,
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
          "imports": [],
          "elements": [
            "FileUploadProps"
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
        "name": "FilterTag",
        "label": "FilterTag",
        "dir": "src/components/FilterTag/FilterTag.tsx",
        "type": "自研组件",
        "file": "src/components/FilterTag/FilterTag.tsx",
        "lines": 46,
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
            "react"
          ],
          "elements": [
            "HTMLButtonElement",
            "FilterTagProps"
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
        "name": "IconNotificationBadge",
        "label": "IconNotificationBadge",
        "dir": "src/components/IconNotificationBadge/IconNotificationBadge.tsx",
        "type": "自研组件",
        "file": "src/components/IconNotificationBadge/IconNotificationBadge.tsx",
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
            "classnames",
            "react"
          ],
          "elements": [
            "IconNotificationProps",
            "Badge"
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
        "name": "InformationalBadge",
        "label": "表单",
        "dir": "src/components/InformationalBadge/InformationalBadge.tsx",
        "type": "自研组件",
        "file": "src/components/InformationalBadge/InformationalBadge.tsx",
        "lines": 95,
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
            "react"
          ],
          "elements": [
            "InformationalProps",
            "Badge"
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
        "name": "KeyValuePair",
        "label": "KeyValuePair",
        "dir": "src/components/KeyValuePair/KeyValuePair.tsx",
        "type": "自研组件",
        "file": "src/components/KeyValuePair/KeyValuePair.tsx",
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
            "HTMLDivElement"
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
        "name": "List",
        "label": "列表页",
        "dir": "src/components/List/List.tsx",
        "type": "自研组件",
        "file": "src/components/List/List.tsx",
        "lines": 39,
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
            "@internal-ux/eds-list"
          ],
          "elements": [
            "DragDataModel",
            "DropPositionModel",
            "ItemModel",
            "ItemViewModel",
            "ListProps"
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
        "name": "Masthead",
        "label": "Masthead",
        "dir": "src/components/Masthead/Masthead.tsx",
        "type": "自研组件",
        "file": "src/components/Masthead/Masthead.tsx",
        "lines": 50,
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
          "imports": [],
          "elements": [
            "MastheadProps"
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
        "name": "Modal",
        "label": "Modal",
        "dir": "src/components/Modal/Modal.tsx",
        "type": "自研组件",
        "file": "src/components/Modal/Modal.tsx",
        "lines": 50,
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
          "imports": [],
          "elements": [
            "ModalProps"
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
        "name": "MultiSelect",
        "label": "MultiSelect",
        "dir": "src/components/MultiSelect/MultiSelect.tsx",
        "type": "自研组件",
        "file": "src/components/MultiSelect/MultiSelect.tsx",
        "lines": 26,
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
          "imports": [],
          "elements": [
            "SelectItem",
            "SelectProps",
            "MultiSelectProps"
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
        "name": "MultiStepWizard",
        "label": "MultiStepWizard",
        "dir": "src/components/MultiStepWizard/MultiStepWizard.tsx",
        "type": "自研组件",
        "file": "src/components/MultiStepWizard/MultiStepWizard.tsx",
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
            "classnames",
            "react"
          ],
          "elements": [
            "MultiStepWizardProps"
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
        "name": "PatientBanner",
        "label": "PatientBanner",
        "dir": "src/components/PatientBanner/PatientBanner.tsx",
        "type": "自研组件",
        "file": "src/components/PatientBanner/PatientBanner.tsx",
        "lines": 43,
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
          "imports": [],
          "elements": [
            "Record",
            "Patient",
            "PatientBannerProps"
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
        "name": "Popover",
        "label": "Popover",
        "dir": "src/components/Popover/Popover.tsx",
        "type": "自研组件",
        "file": "src/components/Popover/Popover.tsx",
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
            "@internal-ux/eds-popover"
          ],
          "elements": [
            "PopoverProps"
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
        "name": "ProgressIndicator",
        "label": "ProgressIndicator",
        "dir": "src/components/ProgressIndicator/ProgressIndicator.tsx",
        "type": "自研组件",
        "file": "src/components/ProgressIndicator/ProgressIndicator.tsx",
        "lines": 32,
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
          "imports": [],
          "elements": [
            "ProgressIndicatorProps"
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
        "name": "EDSFormInput",
        "label": "表单",
        "dir": "src/components/ReactFormHook/EDSFormInput.tsx",
        "type": "自研组件",
        "file": "src/components/ReactFormHook/EDSFormInput.tsx",
        "lines": 49,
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
            "AutoIcon"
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
        "name": "Search",
        "label": "检索",
        "dir": "src/components/Search/Search.tsx",
        "type": "自研组件",
        "file": "src/components/Search/Search.tsx",
        "lines": 53,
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
          "imports": [],
          "elements": [
            "SearchProps"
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
        "name": "Slider",
        "label": "Slider",
        "dir": "src/components/Slider/Slider.tsx",
        "type": "自研组件",
        "file": "src/components/Slider/Slider.tsx",
        "lines": 51,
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
          "imports": [],
          "elements": [
            "SliderError",
            "SliderProps"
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
        "name": "Spinbox",
        "label": "Spinbox",
        "dir": "src/components/Spinbox/Spinbox.tsx",
        "type": "自研组件",
        "file": "src/components/Spinbox/Spinbox.tsx",
        "lines": 32,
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
          "imports": [],
          "elements": [
            "SpinboxProps"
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
        "name": "SwapList",
        "label": "列表页",
        "dir": "src/components/SwapList/SwapList.tsx",
        "type": "自研组件",
        "file": "src/components/SwapList/SwapList.tsx",
        "lines": 39,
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
            "@internal-ux/eds-swaplist",
            "@internal-ux/eds-list"
          ],
          "elements": [
            "ItemModel",
            "ItemViewModel",
            "SwaplistProps"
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
        "name": "SystemNotification",
        "label": "SystemNotification",
        "dir": "src/components/SystemNotification/SystemNotification.tsx",
        "type": "自研组件",
        "file": "src/components/SystemNotification/SystemNotification.tsx",
        "lines": 70,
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
            "@internal-ux/eds-system-notification"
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
        "name": "Textarea",
        "label": "Textarea",
        "dir": "src/components/Textarea/Textarea.tsx",
        "type": "自研组件",
        "file": "src/components/Textarea/Textarea.tsx",
        "lines": 31,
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
            "react"
          ],
          "elements": [
            "HTMLTextAreaElement",
            "TextareaProps"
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
        "name": "TextNotificationBadge",
        "label": "TextNotificationBadge",
        "dir": "src/components/TextNotificationBadge/TextNotificationBadge.tsx",
        "type": "自研组件",
        "file": "src/components/TextNotificationBadge/TextNotificationBadge.tsx",
        "lines": 20,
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
            "classnames",
            "react"
          ],
          "elements": [
            "TextNotificationProps",
            "Badge"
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
        "name": "TimePicker",
        "label": "TimePicker",
        "dir": "src/components/TimePicker/TimePicker.tsx",
        "type": "自研组件",
        "file": "src/components/TimePicker/TimePicker.tsx",
        "lines": 38,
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
            "moment"
          ],
          "elements": [
            "TimePickerProps"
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
        "name": "ToggleSwitch",
        "label": "ToggleSwitch",
        "dir": "src/components/ToggleSwitch/ToggleSwitch.tsx",
        "type": "自研组件",
        "file": "src/components/ToggleSwitch/ToggleSwitch.tsx",
        "lines": 84,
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
            "uniqid",
            "classnames"
          ],
          "elements": [
            "HTMLInputElement"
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
        "name": "Toolbar",
        "label": "Toolbar",
        "dir": "src/components/Toolbar/Toolbar.tsx",
        "type": "自研组件",
        "file": "src/components/Toolbar/Toolbar.tsx",
        "lines": 79,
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
            "HTMLDivElement",
            "Item",
            "StaticIcon"
          ],
          "props": [],
          "state": [
            "selectedIcon"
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
        "name": "Tooltip",
        "label": "Tooltip",
        "dir": "src/components/Tooltip/Tooltip.tsx",
        "type": "自研组件",
        "file": "src/components/Tooltip/Tooltip.tsx",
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
            "default"
          ],
          "imports": [],
          "elements": [
            "TooltipProps"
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
        "name": "Tree",
        "label": "Tree",
        "dir": "src/components/Tree/Tree.tsx",
        "type": "自研组件",
        "file": "src/components/Tree/Tree.tsx",
        "lines": 34,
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
          "imports": [],
          "elements": [
            "TreeNode",
            "TreeNodeProps",
            "TreeProps"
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
        "name": "versions.js",
        "label": "versions",
        "dir": "versions.js",
        "type": "单页",
        "file": "versions.js",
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
        "SystemNotification",
        "FileUploadProps",
        "FilterTagProps",
        "IconNotificationProps",
        "Badge",
        "InformationalProps",
        "DragDataModel",
        "DropPositionModel",
        "ItemModel",
        "ItemViewModel",
        "ListProps",
        "MastheadProps",
        "ModalProps",
        "SelectItem",
        "SelectProps",
        "MultiSelectProps",
        "MultiStepWizardProps",
        "Record",
        "Patient",
        "PatientBannerProps",
        "PopoverProps",
        "ProgressIndicatorProps",
        "SliderError",
        "SliderProps",
        "SpinboxProps",
        "SwaplistProps",
        "HTMLTextAreaElement",
        "TextareaProps",
        "TextNotificationProps",
        "TimePickerProps",
        "HTMLInputElement",
        "Item",
        "TooltipProps",
        "TreeNode",
        "TreeNodeProps",
        "TreeProps"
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
    "files": [],
    "confidence": 0,
    "aliases": [
      {
        "key": "eds-react::changelog.md",
        "name": "源码与文档",
        "label": "源码与文档",
        "path": "",
        "dir": "",
        "modules": 3
      },
      {
        "key": "eds-react::components",
        "name": "components",
        "label": "components",
        "path": "",
        "dir": "",
        "modules": 3
      },
      {
        "key": "eds-react::Icon",
        "name": "Icon",
        "label": "Icon",
        "path": "",
        "dir": "",
        "modules": 3
      },
      {
        "key": "eds-react::ActionButton",
        "name": "ActionButton",
        "label": "ActionButton",
        "path": "",
        "dir": "",
        "modules": 2
      },
      {
        "key": "eds-react::Datagrid",
        "name": "Datagrid",
        "label": "Datagrid",
        "path": "",
        "dir": "",
        "modules": 2
      },
      {
        "key": "eds-react::scripts",
        "name": "scripts",
        "label": "scripts",
        "path": "",
        "dir": "",
        "modules": 2
      },
      {
        "key": "eds-react::Tabs",
        "name": "Tabs",
        "label": "Tabs",
        "path": "",
        "dir": "",
        "modules": 2
      },
      {
        "key": "eds-react::Accordion",
        "name": "Accordion",
        "label": "Accordion",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "eds-react::Badge",
        "name": "Badge",
        "label": "Badge",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "eds-react::DatePicker",
        "name": "DatePicker",
        "label": "DatePicker",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "eds-react::DateRange",
        "name": "DateRange",
        "label": "DateRange",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "eds-react::DefectHighlight",
        "name": "DefectHighlight",
        "label": "DefectHighlight",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "eds-react::FileUpload",
        "name": "FileUpload",
        "label": "FileUpload",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "eds-react::FilterTag",
        "name": "FilterTag",
        "label": "FilterTag",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "eds-react::IconNotificationBadge",
        "name": "IconNotificationBadge",
        "label": "IconNotificationBadge",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "eds-react::InformationalBadge",
        "name": "InformationalBadge",
        "label": "InformationalBadge",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "eds-react::KeyValuePair",
        "name": "KeyValuePair",
        "label": "KeyValuePair",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "eds-react::List",
        "name": "List",
        "label": "List",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "eds-react::Masthead",
        "name": "Masthead",
        "label": "Masthead",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "eds-react::Modal",
        "name": "Modal",
        "label": "Modal",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "eds-react::MultiSelect",
        "name": "MultiSelect",
        "label": "MultiSelect",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "eds-react::MultiStepWizard",
        "name": "MultiStepWizard",
        "label": "MultiStepWizard",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "eds-react::PatientBanner",
        "name": "PatientBanner",
        "label": "PatientBanner",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "eds-react::Popover",
        "name": "Popover",
        "label": "Popover",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "eds-react::ProgressIndicator",
        "name": "ProgressIndicator",
        "label": "ProgressIndicator",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "eds-react::ReactFormHook",
        "name": "ReactFormHook",
        "label": "ReactFormHook",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "eds-react::Search",
        "name": "Search",
        "label": "Search",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "eds-react::Slider",
        "name": "Slider",
        "label": "Slider",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "eds-react::Spinbox",
        "name": "Spinbox",
        "label": "Spinbox",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "eds-react::SwapList",
        "name": "SwapList",
        "label": "SwapList",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "eds-react::SystemNotification",
        "name": "SystemNotification",
        "label": "SystemNotification",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "eds-react::Textarea",
        "name": "Textarea",
        "label": "Textarea",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "eds-react::TextNotificationBadge",
        "name": "TextNotificationBadge",
        "label": "TextNotificationBadge",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "eds-react::TimePicker",
        "name": "TimePicker",
        "label": "TimePicker",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "eds-react::ToggleSwitch",
        "name": "ToggleSwitch",
        "label": "ToggleSwitch",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "eds-react::Toolbar",
        "name": "Toolbar",
        "label": "Toolbar",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "eds-react::Tooltip",
        "name": "Tooltip",
        "label": "Tooltip",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "eds-react::Tree",
        "name": "Tree",
        "label": "Tree",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "eds-react::versions.js",
        "name": "versions.js",
        "label": "versions.js",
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
export const EDSREACT_BY_PATTERN = EDSREACT_DOMAINS.reduce((acc, d) => {
  const key = d.patternLabel || '通用页面'
  if (!acc[key]) acc[key] = []
  acc[key].push(d)
  return acc
}, {})

/** 查单个业务域（按 key） */
export function EDSREACT_findDomain(key) {
  return EDSREACT_DOMAINS.find((d) => d.key === key) || null
}

export default {
  project: EDSREACT_PROJECT,
  domains: EDSREACT_DOMAINS,
  byPattern: EDSREACT_BY_PATTERN,
}
