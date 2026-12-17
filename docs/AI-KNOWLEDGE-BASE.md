# 项目知识点手册（体检报告版）

<!-- doc-time-meta -->
> 🕐 生成时间：2026-10-30 ｜ 最后升级修改：2026-12-10

> **一句话定位**：把 vite-react-demo 的全部知识点按「医院科室」整理——先给**体检报告**（统计总览），再给**科室索引**（每块知识该去哪看、核心要点是什么）。
>
> | 项 | 值 |
> | --- | --- |
> | 文档版本 | <mark>v2.0（2026-12-04 全量复核）</mark> |
> | 生成日期 | 2026-10-30 · <mark>最近更新 2026-12-04</mark> |
> | 基线校验 | <mark>单测 1632 用例 / 84 个单测文件通过</mark> · 生产构建 ✓ |
> | 姊妹文档 | 易错点档案 `docs/AI-PITFALLS.md` · 问题分诊手册 `docs/AI-FAQ-TRIAGE.md` |
> | 权威索引 | 全功能说明见 `docs/FEATURES.md`（<mark>15 大导航分组 96 条路由</mark>） |
> | 更新基准 | <mark>2026-12-04 · changelog r19</mark> |

---

## 1. 体检报告：项目统计总览

| 指标 | 数值 | 说明 |
| --- | --- | --- |
| 页面（src/pages） | **<mark>87</mark>** | 覆盖 <mark>96 条路由</mark>，lazy 加载于 `src/App.jsx` |
| 组件目录（src/components） | **<mark>44</mark>** | 含 ChatBot / Kit / Templates / Studio 等 |
| Utils 子模块 | **<mark>28</mark>** | `src/components/Utils/`，通用工具唯一真源 |
| i18n 语种 | **10** | zh-CN + en/de/fr/th/mn/bo/ja/ko/zh-TW |
| 独立 npm 包 | **12** | `packages/@myorg/`（React 6 + Vue 6） |
| 构建脚本 | **<mark>36</mark>** | `scripts/*.mjs`（含 smoke / audit / sync） |
| 单测文件 | **<mark>84</mark>** | `tests/unit/*.test.mjs`，零依赖 node 直跑，<mark>1632 用例</mark> |
| src 源文件 | **<mark>1009</mark>** | jsx/js/ts 合计 |
| src 代码行数 | **<mark>≈50 万</mark>** | jsx/js/scss 合计（含数据真源） |
| 数据看板 | **3 大块** | /astro 11tab · /geo 9tab · /ocean 10tab（含台风） |
| 跨看板关联 | **124 条引用** | `src/lib/boards/relations.js` |
| Changelog | **<mark>19 个批次</mark>** | `src/components/Changelog/releases.js`（<mark>r1–r19，含补登 r18</mark>） |
| 微前端子应用 | **2** | vue :7101 · angular :7102，qiankun 编排 |

---

## 2. 科室索引：每块知识去哪看

### 2.1 骨科——项目骨架与路由
- 技术栈：React 19 + Vite 8 + antd 5 + react-router 7 + ECharts 6 + Sass。
- 页面在 `src/pages/<Name>/`，路由统一 `src/App.jsx` lazy；导航项在 `src/layouts/Layout.jsx` 的 `navItems`。
- 加新页面 = 建目录 → 注册路由 → 加导航项 → 补 FEATURES.md。

### 2.2 内科——i18n 治理（最深的坑，重点科室）
- 键结构齐 ≠ 已翻译；10 语种已 100% 完成。
- STRICT 语种 `['en','de','fr','th','mn','bo']` 零汉字；ja/ko 守「相同率≤12%」+ ko 零汉字；zh-TW 守「无简体特征字」。
- 新增键唯一入口：`node scripts/i18n-set.mjs <ns> <data.json>`（zh-CN 中文 + zh-TW toTraditional + 其余英文）。
- 数据模块多语化用 `pickText(field, lang)` / `localize(item, lang)`；引用统一 `import { useI18n } from '@i18n/index.js'`。

### 2.3 外科——数据看板（天·地·海）
- 数据源代理 `vite-astro/geo/ocean-proxy.mjs`，绕 CORS。
- 词典唯一真源 `src/lib/earth/glossary.js`；**分档表必须成对 min/max**。
- 等级语义只留一处：proxy 出枚举原文，中译/颜色/rank 全由前端词典算。
- 已修坑：PDO 缺测 -9.90、NDBC 缺测填 0、气旋按 NHC 前缀 al/ep 判定、nmc JSONP 双层括号贪婪剥离。

### 2.4 心内科——ChatBot（流式对话底座）
- 流式行 JSON 协议 `chatStream.js`；api 可注入 `createHttpApi` / `createMockApi({answers})`。
- ThinkingStrip 思考态条；UI 已从 legacy 项目（mobile-old）移植。

### 2.5 神经科——微前端（qiankun）
- 主 :5173、vue :7101、angular :7102；宿主页每页只加载一个子应用（并发覆写→白屏）。
- Angular JIT：裸 @ 写 `&#64;`；@for 集合用 pairs()；模板不能 new Set()/反引号；main.ts 须 import '@angular/compiler'。
- Vue：store 必须工厂函数导出；history 双模式。

### 2.6 检验科——五层验证体系
| 层 | 命令 | 作用 |
| --- | --- | --- |
| 1 单测 | `npm test` | i18n 单测真入口，<mark>1632 用例</mark> |
| 2 SSR | `npm run test:ssr` | 钉页面文案，改功能同步改断言 |
| 3 浏览器 | `npm run test:browser` | CDP 冒烟，需先起 dev；唯一能暴露 `t` 遮蔽运行期炸弹 |
| 4 astro | `npm run test:astro` | 星空看板冒烟 |
| 5 earth | `npm run test:earth` | 地球看板冒烟 |

### 2.7 药剂科——Utils 工具箱
- 29 子模块；`utils.js/hooks.js` 只是转发层，**新增通用函数一律放 Utils**。
- ⛔ `src/creative/` 例外：独立同步单元，不能 import 目录外模块、不能用路径别名；改后必跑 `npm run sync:demos`。

### 2.8 血液科——主题与样式
- 主题变量统一 `--c-*`（`src/index.scss`），不写死颜色。
- SCSS 注释正文不能出现「星号紧跟斜杠」（会提前闭合注释）。

### 2.9 档案室——版本与文档
- Changelog：`releases.js` + `tests/unit/changelog.test.mjs` 守卫；新批次同步测试（length/TOTAL_CHANGES/date 唯一/color 唯一）。
- 「新」红标：FRESH_DAYS=7；新批次上线时手动摘过窗红标。
- 模块级 README 清单见 `docs/FEATURES.md` §15。

### 2.10 挂号处——路径别名与构建
- 别名唯一真源 `scripts/aliases.mjs`；加别名只改 aliases.mjs + tsconfig 两处。
- 保持相对路径：单层 `'../'` 兄弟访问、SCSS @use、`new URL(..., import.meta.url)`。
- 所有 npm build/dev 都要 `env -u NODE_OPTIONS CODEBUDDY_SAFE_DELETE_ENABLED=0 <cmd>`。

---

### <mark>2.11 新科室——AI 产品化与存量整合（r13–r19）</mark>
- **AG-UI / A2UI 分层**：实现按 `src/features/agent-ui/{frontend,backend,shared}` 三层拆分，页面只留功能，内容数据走接口；协议知识页 `/ag-ui`、`/a2ui`，案例页 `/ag-ui-cases`、`/a2ui-cases`；<mark>9 份专题文档在 `/ai-guide` 文档中心</mark>。
- **三框架接入**：`/agent-scope`（AgentScope）、`/haeness-agent`（HaenessAgent）、`/react-agent`（ReActAgent），统一体验升级说明入口。
- **Microsoft IQ**：`/msiq` 30 屏大屏组件化 + 编辑器 + 全屏预览（<mark>r14</mark>）。
- **官网六页**：ChatBot / Agent / AG-UI / A2UI / 知识库问答 / 分享，每页含定义 / 原理 / 注释代码 / 使用规则 / 避坑（<mark>r16</mark>）。
- **Vue 侧 AI 四页**：<mark>`/ai/ag-ui`、`/ai/ag-ui-cases`、`/ai/a2ui`、`/ai/a2ui-cases`</mark>（`/ai/chat` 为旧入口别名，复用案例页）；<mark>Vue 端协议层用组合式函数重写、场景数据本地内置</mark>，不走 React 的 catalog 接口。
- **Galaxy 专题**：`/galaxy` 科普长页（<mark>r17</mark>）。
- **聊天体验 6 项**（<mark>r19</mark>）：<mark>推荐问三池、思考步骤标记、Markdown 稳定映射、滚动高度补偿、点踩原因、Agent 上下文恢复</mark>。
- **遮天三部曲**：独立谱系页（<mark>r18</mark> 按真实提交日补登）。
- 详细口径统一见 `docs/FEATURES.md` §3.6 / §3.7 / §3.8 与 `/ai-guide` 文档中心。

---

## 3. 关联体检项（跨科室知识点）

| 知识点 | 位置 | 要点 |
| --- | --- | --- |
| Context 拆分 | 全站 | 按变化频率拆；memo 回调 useCallback 引用稳定 |
| echarts 注册 | `src/lib/echarts.js` | 唯一注册点，新图表类型先补这里 |
| i18n 按需装载 | `src/i18n/` | zh-CN eager，其余 9 语种 ensureLang |
| 经纬度检查 | `src/lib/geo/latLng.js` | validateCoord 必须先判空串再 Number() |
| 时钟隔离 | `src/components/Clock.jsx` | 自包含；AstroBoard 的 now 不要动 |
| 双仓库推送 | origin 双 pushurl | GitHub ssh:443 + Gitee，禁 force-push，须显式指令才推 |

---

## 4. 知识点去重与衔接

- 功能级详情 → `docs/FEATURES.md`（权威索引，勿重复维护）。
- AI 能力产品化 → `docs/FRONTEND-AI-GUIDE.md`（能力地图/选型/协议）。
- 坑的病历（症状/根因/处方）→ `docs/AI-PITFALLS.md`。
- 出了问题怎么查 → `docs/AI-FAQ-TRIAGE.md`。

> 维护原则：**一个事实只写在一处**，其他文档链接过去。
