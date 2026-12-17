# AI 工作台学习手册

<!-- doc-time-meta -->
> 🕐 生成时间：2026-12-10 ｜ 最后升级修改：2026-12-15

> 页面：`/ai-workspace` · 文档 key：`aiworkspace` · 直达：`/ai-guide?doc=aiworkspace`
> 守卫：`tests/unit/agent-workspace.test.mjs`
>
> 一句话定位：**把真后端已有的四个企业能力接成能用的产品界面，前端一行业务数据都不造。**

---

## 一、先分清它和聊天页

`/ag-ui-cases`、`/a2ui-cases` 回答「帮我查一下」，答案以对话形式流出来；
`/ai-workspace` 直接把结果摆成可操作的界面：能搜、能切、能发起、能追溯。

| | 案例对话页 | AI 工作台 |
| --- | --- | --- |
| 交互形态 | 用户输入一句话 → SSE 流式回答 | 四个固定场景 tab → 表格 / 卡片 / SVG |
| 数据来源 | `POST /api/agent/run`（推理） | 四个业务接口（数据 + 动作） |
| 典型动作 | 问「年假怎么算」 | 搜制度文档、看指标趋势、发起审批、查工具调用记录 |
| 闭环方向 | 答案里可以跳页面 | 点「据此提问」→ `/ag-ui-cases?ask=<问句>` → 案例页挂载即自动发问 |

**跨页闭环是单向的**：工作台 → 对话页。案例页不会再跳回工作台形成循环，避免用户在两页之间来回弹。

---

## 二、入口在哪，为什么曾经「菜单里没有」

1. **菜单位置**：`/ai-workspace` 放在「AI Agent 实验场」分组里，与 `/ag-ui`、`/ag-ui-cases` 同一层（图标用本地 `ColorIcon`，中文直给不新增 i18n 键）。它和 AG-UI 案例共享 `ask` 问句闭环，所以跟案例入口摆在一起，不放进「AI 助手」对话组。
2. **版本筛选**：顶栏选了某个批次后，菜单走 `filterByRelease(navItems, selected, ROUTE_RELEASES)` 过滤。`ROUTE_RELEASES` 从 `RELEASES[].changes[].route` 派生，**没登记批次的新路由会被直接抹掉**——路由其实在，菜单却没了。本页已在 r20（2026-12-10）正式登记进 `RELEASES`，因此 `UNDATED_ROUTES` 已清空；新增页面还没排期时才临时登记到那个数组，正式进 changelog 后必须移除。
3. **学习文档**：侧边栏「AI 文档 → 协议文档 → AI 工作台学习手册」直达本文（12/15 起全站文档统一收在「AI 文档」菜单下）；工作台页头「学习文档」按钮跳到同一地址。文档中心的清单真源是 `src/features/agent-ui/backend/data/aiContent/aiGuide.js`，页面不维护数组、正文按 `path` 从 `docs/*.md` 静态读取。

---

## 三、四个场景对应四个真接口

| 场景 | 接口 | 入参 | 响应关键字段 |
| --- | --- | --- | --- |
| 企业知识库 | `GET /kb/documents` | 无 | `id / title / category / tags / content / updated_at` |
| | `GET /kb/search?keyword=` | 关键词 | 命中文档数组 |
| 数据洞察 | `GET /data/metrics` | 无 | 指标字典：`name / unit` |
| | `POST /data/query` | `{ question }` | 指标值、环比、趋势序列、结论 |
| 工作流 | `GET /workflows` | 无 | 流程定义 + 在途实例 |
| | `POST /workflows/{id}/run` | 流程 id | 实例 id、执行步骤、结论 |
| 运行记录 | `GET /observability/tools/list` | 无 | `call_id / tool_name / status / latency_ms / args_json / result_json` |

**最容易踩的一条**：问数接口的 body 是 `{ question: '最近销售额' }`，自然语言问句。不是 `metric`、不是 `dimension`、不是前端算好的数字。后端靠这句话识别指标，前端只负责把问题送过去。

`workspaceClient.js` 在 `/api/back-ai`（dev 代理）和 `/api`（直连）之间回退，8 秒超时。**后端没起来就如实显示错误**，不拿示例数字假装成功。

---

## 四、代码分层：改一个场景要动哪几层

| 文件 | 职责 | 禁止 |
| --- | --- | --- |
| `frontend/client/workspaceClient.js` | 四个场景的请求唯一入口，超时 / 回退 / signal | 不做业务判断、不写死指标名 |
| `frontend/views/workspace/workspaceData.js` | 纯函数归一：分组、指标选项、SVG 点串、流程 / 调用字段重命名 | 不发请求、不造数据 |
| `frontend/views/workspace/*.jsx` | 纯视图，只吃 props，只管画 | 不 import `client/` / `hooks/`、不直接 `fetch`（视图边界守卫） |
| `frontend/hooks/useWorkspace.js` | 装配层：调 client → 过纯函数 → 交给视图 | 不在 effect 里同步 setState（react-hooks v7），setState 写在 Promise 回调里 |
| `pages/AiWorkspace/index.jsx` | 页头、四个 tab、跨页问句投递 | 不内联业务数字 |
| `App.jsx` / `Layout.jsx` / `pageMeta.js` / `scripts/ssr-smoke.mjs` | 路由 / 菜单 / 元信息 / SSR 覆盖 | 新增页面时四者要一起改 |

归一函数是纯函数的理由：后端字段改名时只改一处映射，视图不用碰；单测可以直接喂假响应验证「字段重命名但不改值」。

---

## 五、五条必须守住的约定

1. **零编造**：后端返回空数组就显示空态，返回错误就显示错误。没有「示例指标」「假流程」这类兜底。
2. **问数用 `question`**：见上一节。参数名错了后端识别不了，页面会一直空。
3. **等值序列不除零**：`sparklinePoints()` 对 `[5,5,5]` 也要画出三个点，不能产生 `NaN` 坐标。
4. **涨红跌绿**：环比颜色按中国习惯（涨 `var(--c-up)`，跌 `var(--c-down)`），不要照搬欧美配色。
5. **中文直给**：菜单、tab、按钮标签都是字面量，不新增 i18n 键；图标走本地 `ColorIcon`，不引外网 iconfont CDN。

另外：`src/features/agent-ui/` 的前后端分区仍受 `agent-boundary` 守卫约束——工作台的视图层不许越过 props 自己去取数据。

---

## 六、加第五个场景的标准流程

1. 真后端先有接口，确认字段名和空态形态；**没有接口就不做这个 tab**。
2. `workspaceClient.js` 加请求方法（双地址回退、8s 超时照抄现有方法）。
3. `workspaceData.js` 加纯归一函数，同时在 `agent-workspace.test.mjs` 里钉死字段映射。
4. 加一个纯视图组件到 `views/workspace/`，只接收 props。
5. `useWorkspace.js` 装配：state + 加载函数 + 错误 / 空态，setState 放 Promise 回调。
6. `WORKSPACE_TABS` 加一项，`AiWorkspace/index.jsx` 加对应分支。
7. 同步 `pageMeta.js`、`scripts/ssr-smoke.mjs`、本文的接口表和守卫用例。

---

## 七、回归命令

```bash
env -u NODE_OPTIONS CODEBUDDY_SAFE_DELETE_ENABLED=0 npm test
env -u NODE_OPTIONS CODEBUDDY_SAFE_DELETE_ENABLED=0 npm run test:ssr
env -u NODE_OPTIONS CODEBUDDY_SAFE_DELETE_ENABLED=0 npm run lint
env -u NODE_OPTIONS CODEBUDDY_SAFE_DELETE_ENABLED=0 npm run build
```

相关文档：`AG-UI-A2UI-SESSION-CASE.md`（本页的来龙去脉）、`AG-UI-A2UI-LEARNING.md`（前后端分层 22 条注意点）。
