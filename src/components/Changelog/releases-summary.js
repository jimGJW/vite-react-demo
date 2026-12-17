/**
 * releases-summary.js · 首屏壳层用的轻量批次摘要（生成物，勿手改）
 * ===============================================================
 * 由 scripts/changelog-summary-gen.mjs 从 releases.js 派生。
 * 只含壳层需要的字段：id/short/label/date/color/title/commit + changes 的 route。
 * changes[] 的 desc/title/changedAt 详情只在 ChangelogDrawer（抽屉按需打开）里，
 * 由 releases.js 提供 —— 切走后首屏 preload 不再背负完整数据集。
 *
 * ⚠ 改数据请改 releases.js 后重跑：node scripts/changelog-summary-gen.mjs
 * 纯数据文件（无 React），可被单测直接 import。
 */

/** 批次摘要（字段与 releases.js 的 RELEASES 同名，changes 只留 route） */
export const RELEASES = [
  {
    "id": "r1",
    "short": "9/14",
    "label": "2026-09-14",
    "date": "2026-09-14",
    "color": "#1677ff",
    "title": {
      "zh-CN": "四大基础模块上线",
      "en": "Core Modules Launched"
    },
    "commit": "b776892",
    "changes": [
      {
        "route": "/kit"
      },
      {
        "route": "/studio"
      },
      {
        "route": "/templates"
      },
      {
        "route": "/utils"
      },
      {
        "route": "/chatbot"
      },
      {
        "route": "/share"
      }
    ]
  },
  {
    "id": "r2",
    "short": "9/20",
    "label": "2026-09-20",
    "date": "2026-09-20",
    "color": "#52c41a",
    "title": {
      "zh-CN": "核心 API 演示 + 验证体系",
      "en": "Core API Demos + Validation Suite"
    },
    "commit": "396587e",
    "changes": [
      {
        "route": "/react-hooks"
      },
      {
        "route": "__infra__"
      }
    ]
  },
  {
    "id": "r3",
    "short": "9/27",
    "label": "2026-09-27",
    "date": "2026-09-27",
    "color": "#fa8c16",
    "title": {
      "zh-CN": "四大进阶模块 + Utils 大扩充",
      "en": "Four Advanced Modules + Big Utils Expansion"
    },
    "commit": "5f67751",
    "changes": [
      {
        "route": "/perf-lab"
      },
      {
        "route": "/error-boundary"
      },
      {
        "route": "/state-machine"
      },
      {
        "route": "/web-api"
      },
      {
        "route": "/utils"
      }
    ]
  },
  {
    "id": "r4",
    "short": "9/30",
    "label": "2026-09-30",
    "date": "2026-09-30",
    "color": "#eb2f96",
    "title": {
      "zh-CN": "微前端三端对称 + 创意分组",
      "en": "Symmetric Micro-Frontend + Creative Groups"
    },
    "commit": "b0995af",
    "changes": [
      {
        "route": "/micro-frontend"
      },
      {
        "route": "/micro-vue"
      },
      {
        "route": "/micro-angular"
      },
      {
        "route": "/creative"
      },
      {
        "route": "/data-viz"
      },
      {
        "route": "/orbit"
      },
      {
        "route": "/playground"
      },
      {
        "route": "__infra__"
      }
    ]
  },
  {
    "id": "r5",
    "short": "10/10",
    "label": "2026-10-10",
    "date": "2026-10-10",
    "color": "#722ed1",
    "title": {
      "zh-CN": "数据看板大扩容 + Agent 拆分 + 案例体系",
      "en": "Big Data-Board Expansion + Agent Split + Case System"
    },
    "commit": "5c86255",
    "changes": [
      {
        "route": "/astro"
      },
      {
        "route": "/geo"
      },
      {
        "route": "/ocean"
      },
      {
        "route": "/agent"
      },
      {
        "route": "/cases"
      },
      {
        "route": "/dict"
      },
      {
        "route": "__infra__"
      }
    ]
  },
  {
    "id": "r6",
    "short": "10/22",
    "label": "2026-10-22",
    "date": "2026-10-22",
    "color": "#13c2c2",
    "title": {
      "zh-CN": "海洋看板新增西北太平洋台风",
      "en": "Ocean Board Adds W. Pacific Typhoons"
    },
    "commit": "15e51cc",
    "changes": [
      {
        "route": "/ocean"
      },
      {
        "route": "__infra__"
      }
    ]
  },
  {
    "id": "r7",
    "short": "10/23",
    "label": "2026-10-23",
    "date": "2026-10-23",
    "color": "#faad14",
    "title": {
      "zh-CN": "时空档案大更新 + 洪荒三阵与全站外壳",
      "en": "Timeline Overhaul + Honghuang Pages & Site Shell"
    },
    "commit": "085de61 + 9c42e8c",
    "changes": [
      {
        "route": "/timeline"
      },
      {
        "route": "/timeline"
      },
      {
        "route": "/timeline"
      },
      {
        "route": "/honghuang"
      },
      {
        "route": "/stars"
      },
      {
        "route": "__infra__"
      }
    ]
  },
  {
    "id": "r8",
    "short": "10/27",
    "label": "2026-10-27",
    "date": "2026-10-27",
    "color": "#2f54eb",
    "title": {
      "zh-CN": "ChatBot 思考态体验 + 全项目性能优化",
      "en": "ChatBot Thinking UX + Site-wide Performance"
    },
    "commit": "8696d6b + 663983d",
    "changes": [
      {
        "route": "/chatbot"
      },
      {
        "route": "/chatbot"
      },
      {
        "route": "/chatbot"
      },
      {
        "route": "__infra__"
      },
      {
        "route": "__infra__"
      },
      {
        "route": "/agent-lab"
      },
      {
        "route": "/agent-lab"
      },
      {
        "route": "/agent-lab"
      },
      {
        "route": "/agent-lab"
      },
      {
        "route": "/agent-lab"
      },
      {
        "route": "/agent-lab"
      }
    ]
  },
  {
    "id": "r9",
    "short": "10/28",
    "label": "2026-10-28",
    "date": "2026-10-28",
    "color": "#cf1322",
    "title": {
      "zh-CN": "前端 AI 开发指南归档（学习·使用·归档）",
      "en": "Frontend AI Development Guide Archived"
    },
    "commit": "20a09d0",
    "changes": [
      {
        "route": "/agent-lab"
      },
      {
        "route": "/ai-guide"
      },
      {
        "route": "/ai-guide"
      }
    ]
  },
  {
    "id": "r10",
    "short": "10/30",
    "label": "2026-10-30",
    "date": "2026-10-30",
    "color": "#a0d911",
    "title": {
      "zh-CN": "AI 开发文档中心 + 三份归档文档",
      "en": "AI Development Docs Hub + three archived docs"
    },
    "commit": "856c8f6",
    "changes": [
      {
        "route": "/ai-guide"
      },
      {
        "route": "/ai-guide"
      },
      {
        "route": "/functions"
      },
      {
        "route": "/functions"
      }
    ]
  },
  {
    "id": "r11",
    "short": "10/31",
    "label": "2026-10-31",
    "date": "2026-10-31",
    "color": "#08979c",
    "title": {
      "zh-CN": "函数图谱：完整方法体源码 + 注释 100% 覆盖",
      "en": "Function atlas: full source bodies + 100% comment coverage"
    },
    "commit": "dcc637e",
    "changes": [
      {
        "route": "/functions"
      },
      {
        "route": "/functions"
      },
      {
        "route": "/functions"
      },
      {
        "route": "__infra__"
      },
      {
        "route": "/functions"
      }
    ]
  },
  {
    "id": "r12",
    "short": "11/3",
    "label": "2026-11-03",
    "date": "2026-11-03",
    "color": "#d4380d",
    "title": {
      "zh-CN": "阵法系统：数术序列一元到九宫 + 洪荒招牌二阵",
      "en": "Formation system: numeric sequence One to Nine Palaces plus two mythic arrays"
    },
    "commit": "f3c6c7f",
    "changes": [
      {
        "route": "/honghuang"
      },
      {
        "route": "/zhen-yiyuan"
      },
      {
        "route": "/zhen-liangyi"
      },
      {
        "route": "/zhen-sancai"
      },
      {
        "route": "/zhen-sixiang"
      },
      {
        "route": "/zhen-wuxing"
      },
      {
        "route": "/zhen-liudao"
      },
      {
        "route": "/zhen-qixing"
      },
      {
        "route": "/zhen-bagua"
      },
      {
        "route": "/zhen-jiugong"
      },
      {
        "route": "/zhen-xingdou"
      },
      {
        "route": "/zhen-dutian"
      },
      {
        "route": "__infra__"
      }
    ]
  },
  {
    "id": "r18",
    "short": "11/9",
    "label": "2026-11-09",
    "date": "2026-11-09",
    "color": "#9254de",
    "title": {
      "zh-CN": "遮天三部曲独立谱系",
      "en": "Standalone Trilogy Progression Lineage"
    },
    "commit": "2aee90c",
    "changes": [
      {
        "route": "/trilogy"
      }
    ]
  },
  {
    "id": "r13",
    "short": "11/19",
    "label": "2026-11-19",
    "date": "2026-11-19",
    "color": "#1890ff",
    "title": {
      "zh-CN": "AG-UI / A2UI 前后端分层 + 三框架接入 + AI 文档中心",
      "en": "AG-UI / A2UI Layering, Three Agent Frameworks & AI Docs Hub"
    },
    "commit": "8716f11 + 2f89fd5",
    "changes": [
      {
        "route": "/ag-ui"
      },
      {
        "route": "/a2ui"
      },
      {
        "route": "__infra__"
      },
      {
        "route": "/agent-scope"
      },
      {
        "route": "/haeness-agent"
      },
      {
        "route": "/react-agent"
      },
      {
        "route": "__infra__"
      },
      {
        "route": "/ai-guide"
      },
      {
        "route": "/backend-patterns"
      },
      {
        "route": "/pattern-typed-contract"
      },
      {
        "route": "/pattern-bff"
      },
      {
        "route": "/pattern-rsc"
      },
      {
        "route": "/pattern-event-sourcing"
      },
      {
        "route": "/pattern-crdt"
      },
      {
        "route": "/pattern-sdui"
      }
    ]
  },
  {
    "id": "r14",
    "short": "11/20",
    "label": "2026-11-20",
    "date": "2026-11-20",
    "color": "#d46b08",
    "title": {
      "zh-CN": "Microsoft IQ 接入 + 30 屏大屏组件化",
      "en": "Microsoft IQ Integration + 30-Screen Dashboard Componentization"
    },
    "commit": "d5e6191 + ed9c58c + 0b3438a",
    "changes": [
      {
        "route": "/msiq"
      },
      {
        "route": "__infra__"
      },
      {
        "route": "__infra__"
      },
      {
        "route": "/data-viz-gallery"
      },
      {
        "route": "/data-viz-editor"
      },
      {
        "route": "/data-viz-preview"
      },
      {
        "route": "__infra__"
      }
    ]
  },
  {
    "id": "r15",
    "short": "11/23",
    "label": "2026-11-23",
    "date": "2026-11-23",
    "color": "#5b8c00",
    "title": {
      "zh-CN": "AI 知识点体系丰满（培训幻灯片归档）",
      "en": "AI Knowledge Enrichment (Training Slides Archived)"
    },
    "commit": "5d6388e",
    "changes": [
      {
        "route": "/msiq"
      },
      {
        "route": "/agent-scope"
      },
      {
        "route": "/haeness-agent"
      },
      {
        "route": "/react-agent"
      },
      {
        "route": "__infra__"
      }
    ]
  },
  {
    "id": "r16",
    "short": "11/24",
    "label": "2026-11-24",
    "date": "2026-11-24",
    "color": "#c41d7f",
    "title": {
      "zh-CN": "六页官网级详解（定义·原理·注释代码·使用规则）",
      "en": "Official-Grade Deep Dives Across Six Pages"
    },
    "commit": "5d6388e",
    "changes": [
      {
        "route": "__infra__"
      },
      {
        "route": "/msiq"
      },
      {
        "route": "/agent-scope"
      },
      {
        "route": "/react-agent"
      },
      {
        "route": "/haeness-agent"
      },
      {
        "route": "/ag-ui"
      },
      {
        "route": "/a2ui"
      },
      {
        "route": "/ag-ui"
      },
      {
        "route": "/ag-ui"
      },
      {
        "route": "/a2ui"
      },
      {
        "route": "/a2ui"
      },
      {
        "route": "__infra__"
      },
      {
        "route": "/ag-ui-cases"
      },
      {
        "route": "/a2ui-cases"
      }
    ]
  },
  {
    "id": "r17",
    "short": "12/3",
    "label": "2026-12-03",
    "date": "2026-12-03",
    "color": "#b37feb",
    "title": {
      "zh-CN": "存量整合 · Vue 协议页 · 彩色图标 · Galaxy 专题",
      "en": "Legacy Integration, Vue Protocol Pages, Color Icons & Galaxy Topic"
    },
    "commit": "5d6388e",
    "changes": [
      {
        "route": "/legacy/intro"
      },
      {
        "route": "/legacy/modules"
      },
      {
        "route": "/legacy/features"
      },
      {
        "route": "/legacy/methods"
      },
      {
        "route": "__infra__"
      },
      {
        "route": "__infra__"
      },
      {
        "route": "__infra__"
      },
      {
        "route": "__infra__"
      },
      {
        "route": "/galaxy"
      },
      {
        "route": "/galaxy-demo"
      }
    ]
  },
  {
    "id": "r19",
    "short": "12/4",
    "label": "2026-12-04",
    "date": "2026-12-04",
    "color": "#fa541c",
    "title": {
      "zh-CN": "聊天体验升级移植 · 页面文档补全 · 存量缺陷修复",
      "en": "Chat UX Port, Page Docs Refresh & Legacy Fixes"
    },
    "commit": "872fbe8",
    "changes": [
      {
        "route": "/chatbot"
      },
      {
        "route": "/chatbot"
      },
      {
        "route": "/chatbot"
      },
      {
        "route": "/chatbot"
      },
      {
        "route": "/chatbot"
      },
      {
        "route": "/agent"
      },
      {
        "route": "/ag-ui"
      },
      {
        "route": "/a2ui"
      },
      {
        "route": "/galaxy-demo"
      },
      {
        "route": "__infra__"
      },
      {
        "route": "__infra__"
      },
      {
        "route": "/ai-guide"
      }
    ]
  },
  {
    "id": "r20",
    "short": "12/10",
    "label": "2026-12-10",
    "date": "2026-12-10",
    "color": "#096dd9",
    "title": {
      "zh-CN": "AI 工作台与文档整合 · 全项目脱敏与防抓取 · 全站导航展开",
      "en": "AI Workspace & Docs Consolidation, Project Sanitization & Crawler Guard, Site-wide Nav Expansion"
    },
    "commit": "872fbe8",
    "changes": [
      {
        "route": "/ai-workspace"
      },
      {
        "route": "/ai-workspace"
      },
      {
        "route": "/ai-workspace"
      },
      {
        "route": "/ai-guide"
      },
      {
        "route": "/ai-guide"
      },
      {
        "route": "/chatbot"
      },
      {
        "route": "/chatbot"
      },
      {
        "route": "/chatbot"
      },
      {
        "route": "__infra__"
      },
      {
        "route": "__infra__"
      },
      {
        "route": "__infra__"
      },
      {
        "route": "__infra__"
      }
    ]
  },
  {
    "id": "r21",
    "short": "12/17",
    "label": "2026-12-17",
    "date": "2026-12-17",
    "color": "#237804",
    "title": {
      "zh-CN": "聊天能力工具箱化 · 生产项目文档深解 · 新页面与全量改名脱敏",
      "en": "Chat Capabilities as a Toolbox, Production Project Deep Dives, New Pages & Full Renaming"
    },
    "commit": "cd69810",
    "changes": [
      {
        "route": "/chatbot"
      },
      {
        "route": "/chatbot"
      },
      {
        "route": "/chatbot"
      },
      {
        "route": "/chatbot"
      },
      {
        "route": "/agent"
      },
      {
        "route": "/ai-guide"
      },
      {
        "route": "/ai-guide"
      },
      {
        "route": "/ai-guide"
      },
      {
        "route": "/ag-ui"
      },
      {
        "route": "/a2ui"
      },
      {
        "route": "/agui-mobile-old"
      },
      {
        "route": "/apm-agent-branches"
      },
      {
        "route": "/market"
      },
      {
        "route": "/reader"
      },
      {
        "route": "__infra__"
      },
      {
        "route": "__infra__"
      }
    ]
  }
]

/** 「新功能」标红窗口天数（与 releases.js 一致） */
export const FRESH_DAYS = 7

/* 运行时计算「新」窗口（不在生成期固化，过窗自动恢复，与原版行为一致） */
const NOW_MS = Date.now()
const DAY_MS = 24 * 60 * 60 * 1000
const releaseTs = (r) => new Date(`${r.date}T00:00:00`).getTime()
export const FRESH_RELEASE_IDS = RELEASES
  .filter((r) => NOW_MS - releaseTs(r) < FRESH_DAYS * DAY_MS)
  .map((r) => r.id)
export const isFreshRelease = (id) => FRESH_RELEASE_IDS.includes(id)

/** 按批次 id 取摘要，找不到返回 null */
export const getRelease = (id) => RELEASES.find((r) => r.id === id) || null

/** 路由 → 最近一次改动所属 release（与 releases.js 同口径） */
export const ROUTE_LATEST = {
  "/kit": "r1",
  "/studio": "r1",
  "/templates": "r1",
  "/utils": "r3",
  "/chatbot": "r21",
  "/share": "r1",
  "/react-hooks": "r2",
  "/perf-lab": "r3",
  "/error-boundary": "r3",
  "/state-machine": "r3",
  "/web-api": "r3",
  "/micro-frontend": "r4",
  "/micro-vue": "r4",
  "/micro-angular": "r4",
  "/creative": "r4",
  "/data-viz": "r4",
  "/orbit": "r4",
  "/playground": "r4",
  "/astro": "r5",
  "/geo": "r5",
  "/ocean": "r6",
  "/agent": "r21",
  "/cases": "r5",
  "/dict": "r5",
  "/timeline": "r7",
  "/honghuang": "r12",
  "/stars": "r7",
  "/agent-lab": "r9",
  "/ai-guide": "r21",
  "/functions": "r11",
  "/zhen-yiyuan": "r12",
  "/zhen-liangyi": "r12",
  "/zhen-sancai": "r12",
  "/zhen-sixiang": "r12",
  "/zhen-wuxing": "r12",
  "/zhen-liudao": "r12",
  "/zhen-qixing": "r12",
  "/zhen-bagua": "r12",
  "/zhen-jiugong": "r12",
  "/zhen-xingdou": "r12",
  "/zhen-dutian": "r12",
  "/trilogy": "r18",
  "/ag-ui": "r21",
  "/a2ui": "r21",
  "/agent-scope": "r16",
  "/haeness-agent": "r16",
  "/react-agent": "r16",
  "/backend-patterns": "r13",
  "/pattern-typed-contract": "r13",
  "/pattern-bff": "r13",
  "/pattern-rsc": "r13",
  "/pattern-event-sourcing": "r13",
  "/pattern-crdt": "r13",
  "/pattern-sdui": "r13",
  "/msiq": "r16",
  "/data-viz-gallery": "r14",
  "/data-viz-editor": "r14",
  "/data-viz-preview": "r14",
  "/ag-ui-cases": "r16",
  "/a2ui-cases": "r16",
  "/legacy/intro": "r17",
  "/legacy/modules": "r17",
  "/legacy/features": "r17",
  "/legacy/methods": "r17",
  "/galaxy": "r17",
  "/galaxy-demo": "r19",
  "/ai-workspace": "r20",
  "/agui-mobile-old": "r21",
  "/apm-agent-branches": "r21",
  "/market": "r21",
  "/reader": "r21"
}

/** 路由 → 所有包含它的批次 id 数组 */
export const ROUTE_RELEASES = {
  "/kit": [
    "r1"
  ],
  "/studio": [
    "r1"
  ],
  "/templates": [
    "r1"
  ],
  "/utils": [
    "r1",
    "r3"
  ],
  "/chatbot": [
    "r1",
    "r8",
    "r8",
    "r8",
    "r19",
    "r19",
    "r19",
    "r19",
    "r19",
    "r20",
    "r20",
    "r20",
    "r21",
    "r21",
    "r21",
    "r21"
  ],
  "/share": [
    "r1"
  ],
  "/react-hooks": [
    "r2"
  ],
  "/perf-lab": [
    "r3"
  ],
  "/error-boundary": [
    "r3"
  ],
  "/state-machine": [
    "r3"
  ],
  "/web-api": [
    "r3"
  ],
  "/micro-frontend": [
    "r4"
  ],
  "/micro-vue": [
    "r4"
  ],
  "/micro-angular": [
    "r4"
  ],
  "/creative": [
    "r4"
  ],
  "/data-viz": [
    "r4"
  ],
  "/orbit": [
    "r4"
  ],
  "/playground": [
    "r4"
  ],
  "/astro": [
    "r5"
  ],
  "/geo": [
    "r5"
  ],
  "/ocean": [
    "r5",
    "r6"
  ],
  "/agent": [
    "r5",
    "r19",
    "r21"
  ],
  "/cases": [
    "r5"
  ],
  "/dict": [
    "r5"
  ],
  "/timeline": [
    "r7",
    "r7",
    "r7"
  ],
  "/honghuang": [
    "r7",
    "r12"
  ],
  "/stars": [
    "r7"
  ],
  "/agent-lab": [
    "r8",
    "r8",
    "r8",
    "r8",
    "r8",
    "r8",
    "r9"
  ],
  "/ai-guide": [
    "r9",
    "r9",
    "r10",
    "r10",
    "r13",
    "r19",
    "r20",
    "r20",
    "r21",
    "r21",
    "r21"
  ],
  "/functions": [
    "r10",
    "r10",
    "r11",
    "r11",
    "r11",
    "r11"
  ],
  "/zhen-yiyuan": [
    "r12"
  ],
  "/zhen-liangyi": [
    "r12"
  ],
  "/zhen-sancai": [
    "r12"
  ],
  "/zhen-sixiang": [
    "r12"
  ],
  "/zhen-wuxing": [
    "r12"
  ],
  "/zhen-liudao": [
    "r12"
  ],
  "/zhen-qixing": [
    "r12"
  ],
  "/zhen-bagua": [
    "r12"
  ],
  "/zhen-jiugong": [
    "r12"
  ],
  "/zhen-xingdou": [
    "r12"
  ],
  "/zhen-dutian": [
    "r12"
  ],
  "/trilogy": [
    "r18"
  ],
  "/ag-ui": [
    "r13",
    "r16",
    "r16",
    "r16",
    "r19",
    "r21"
  ],
  "/a2ui": [
    "r13",
    "r16",
    "r16",
    "r16",
    "r19",
    "r21"
  ],
  "/agent-scope": [
    "r13",
    "r15",
    "r16"
  ],
  "/haeness-agent": [
    "r13",
    "r15",
    "r16"
  ],
  "/react-agent": [
    "r13",
    "r15",
    "r16"
  ],
  "/backend-patterns": [
    "r13"
  ],
  "/pattern-typed-contract": [
    "r13"
  ],
  "/pattern-bff": [
    "r13"
  ],
  "/pattern-rsc": [
    "r13"
  ],
  "/pattern-event-sourcing": [
    "r13"
  ],
  "/pattern-crdt": [
    "r13"
  ],
  "/pattern-sdui": [
    "r13"
  ],
  "/msiq": [
    "r14",
    "r15",
    "r16"
  ],
  "/data-viz-gallery": [
    "r14"
  ],
  "/data-viz-editor": [
    "r14"
  ],
  "/data-viz-preview": [
    "r14"
  ],
  "/ag-ui-cases": [
    "r16"
  ],
  "/a2ui-cases": [
    "r16"
  ],
  "/legacy/intro": [
    "r17"
  ],
  "/legacy/modules": [
    "r17"
  ],
  "/legacy/features": [
    "r17"
  ],
  "/legacy/methods": [
    "r17"
  ],
  "/galaxy": [
    "r17"
  ],
  "/galaxy-demo": [
    "r17",
    "r19"
  ],
  "/ai-workspace": [
    "r20",
    "r20",
    "r20"
  ],
  "/agui-mobile-old": [
    "r21"
  ],
  "/apm-agent-branches": [
    "r21"
  ],
  "/market": [
    "r21"
  ],
  "/reader": [
    "r21"
  ]
}

/** 全部改动条目数（与 releases.js 一致） */
export const TOTAL_CHANGES = 164
