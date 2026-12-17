# AI Agent 实验室（/agent-lab）

<!-- doc-time-meta -->
> 🕐 生成时间：2026-10-27 ｜ 最后升级修改：2026-11-19

基于 ChatBot 打造的 Agent 知识中心：左侧是与 Agent 知识库联动的流式对话（演示工具卡片与思考链），右侧是知识点库 / 框架对比 / 提示词模板 / **对比实验室** 四大板块。

权威功能清单见 `docs/FEATURES.md` §3.5；**前端 AI 知识体系的学习/使用/归档文档见 `docs/FRONTEND-AI-GUIDE.md`**（六层能力地图 + 22 要点 + 14 模式 + 选型速查 + 反模式清单 + 归档索引）。本文档面向维护者：目录结构、数据流、以及「如何新增一组对比演示」的完整步骤。

## 目录结构

```
src/pages/AgentLab/
├── index.jsx                  薄编排：KPI + 对话 + 页签
├── index.scss                 页面样式（--c-* 主题变量，不写死颜色）
└── (数据层已迁至 src/features/agent-ui/backend/data/aiContent/)
    知识点 22 / 框架 6 / 提示词 5 / 流式矩阵 / 回答规则，经 GET /api/catalog 下发
└── components/
    ├── KnowledgeTab.jsx       知识点库（分类筛选 + 搜索 + 详情弹窗）
    ├── FrameworkTab.jsx       框架横向对比表
    ├── PromptTab.jsx          提示词模板（一键复制）
    ├── CompareLab.jsx         对比实验室页签编排（destroyOnHidden）
    ├── SkillPicker.jsx        共享「前端技能」勾选条（全选/半选，取消即卸载面板）
    ├── common/                ★ 对比实验室共享原语（六组新 demo 使用）
    │   ├── DemoPanel.jsx      面板骨架：彩点标题 Card + 右上角状态徽章
    │   ├── DemoBadge.jsx      状态胶囊（tone: wait / fail / ok / 中性）
    │   ├── DemoLog.jsx        只读事件流（ul.agent-lab__retry-log，tone 四色）
    │   └── DemoStats.jsx      统计条（label + value，tone: bad / good）
    └── demos/                 13 组并排演示（每组一个文件，自管状态）
        ├── useSimulatedStream.js  共享演示引擎（速度档位 / char / word / instant）
        ├── StreamChannelDemo.jsx  ① 流式三通道（SSE / fetch / WebSocket）+ 特性矩阵
        ├── RenderModeDemo.jsx     ② 回答渲染三形态
        ├── SmoothDemo.jsx         ③ 输出平滑策略（固定随机种子对齐三面板）
        ├── ThinkingDemo.jsx       ④ 思考链三形态（ThinkingStrip / 脉冲 / 时间线）
        ├── RetryDemo.jsx          ⑤ 断线重连策略（失败即停 / 固定 / 指数退避）
        ├── LongListDemo.jsx       ⑥ 长会话渲染优化（全量 / 最近 60 / 虚拟滚动）
        ├── ErrorIsolationDemo.jsx ⑦ 错误隔离粒度（复用 ErrorBoundary 模块）
        ├── ContextDemo.jsx        ⑧ 上下文窗口裁剪（保留最近 / middle-out / 摘要压缩）
        ├── AbortDemo.jsx          ⑨ 请求取消与超时（手动 / 超时 / 切会话取消旧请求）
        ├── OptimisticDemo.jsx     ⑩ 乐观更新与回滚（等 ack / 乐观回滚 / 串行队列）
        ├── ToolCallDemo.jsx       ⑪ 工具调用流式解析（原始 / 增量回填 / 校验+执行）
        ├── DebounceDemo.jsx       ⑫ 输入联想防抖与节流（直发 / 防抖 / 节流）
        └── CacheDemo.jsx          ⑬ 请求去重与缓存（直发 / in-flight 去重 / TTL 缓存）
```

## 六组新 demo（⑧–⑬）速览

| 演示 | 对比的方案 | 关键观察点 |
| --- | --- | --- |
| 上下文窗口裁剪 | 保留最近 / 首尾保留中段截断（middle-out）/ 中段摘要压缩 | 480 字预算下保留 / 丢弃条数与占用；色带展示每条消息去留 |
| 请求取消与超时 | 手动取消 / 超时自动中断 / 切换会话取消旧请求 | 进度条看中断那一刻已输出字数（AbortController 语义：中断不丢已出内容） |
| 乐观更新与回滚 | 等服务确认 / 乐观上屏失败回滚 / 排队串行发送 | 首字上屏时间（700ms vs 0ms）；第 2 条消息必失败时的处置体验 |
| 工具调用流式解析 | 原始 JSON 直显 / 增量解析字段回填 / 校验 + 自动执行 | 字段 chip 随流闭合点亮；执行面板自动跑出结果卡 |
| 输入联想防抖与节流 | 每击键直发 / 400ms 防抖 / 400ms 节流 | 7 击键 → 7 / 1 / 3 次请求；浪费请求与有效响应计数 |
| 请求去重与缓存 | 每次都请求 / in-flight 去重 / TTL 缓存 5s | 六步脚本（步进 250ms、耗时 700ms）→ 6 / 4 / 3 次网络请求 |

## 如何新增一组对比演示

1. **建组件**：`components/demos/MyDemo.jsx`
   - 骨架照抄 `CacheDemo.jsx`：顶部 `<p className="agent-lab__hint">` 提示语 → `<SkillPicker>` → `agent-lab__demo-row` 内放 N 个面板
   - 面板一律用 `common/` 原语（`DemoPanel` / `DemoBadge` / `DemoLog` / `DemoStats`），不再手写 Card 骨架
   - 定时器收进 `useRef` + `start()` 内递归排程（react-hooks v7 禁止 effect 里 setState）；面板卸载即销毁，不留后台任务
2. **注册页签**：`CompareLab.jsx` 加 import + `{ key, label: t('agent.demoXxx'), children }`
3. **补文案**：把新键（含面板标题、徽章、日志、提示语）加进 `/tmp` 的 i18n 生成脚本，跑
   `node scripts/i18n-set.mjs agent /tmp/agent-i18n.json` 写全 10 语种
   （配方：zh-CN 中文 → zh-TW `toTraditional` → 其余 8 语种英文）
   ⚠️ 源码里 `t()` 必须带命名空间前缀：`t('agent.xxx')`、动态键 `` t(`agent.xxx-${mode}`) ``，动态键常量（映射表）也要带前缀——`tests/unit/i18n.test.mjs` 会静态扫描全部 `t('key')` 引用
4. **样式**：新 UI 元素加进 `index.scss`，只用 `src/index.scss` 已定义的 `--c-*` token（css-tokens 守卫会拦不存在的变量）
5. **校验**：`npx eslint src/pages/AgentLab/` → `node scripts/run-tests.mjs` → `npm run build` → `npm run test:ssr` → 起 dev 后 `npm run test:browser`（运行期 `t` 遮蔽只有浏览器冒烟能暴露）
6. **记录**：`docs/FEATURES.md` §3.5 补一句；changelog 追加条目并同步 `tests/unit/changelog.test.mjs` 的 TOTAL 计数

## 对话注入点

ChatBot 的 mock 后端支持 `answers` 解析器（`mockBackend.js`）：页面用 `createCatalogAnswerResolver({ rules: catalog.answerRules, steps: catalog.answerSteps })` 注入，命中知识域的问题返回富卡片（框架对比表格 / 步骤流 / 推荐追问）。规则表在后端，前端只有通用匹配器。

## 约定

- 三面板「同一份输入」是硬要求：共享同一个计划 / 脚本 / 种子，对比的只是策略本身
- 数据模块（`backend/data/aiContent/agentLabData.js`）保持纯数据、可被 node 单测直接 import，双语字段统一 `{ 'zh-CN': …, en: … }` + `pickText`
- 页签切换 `destroyOnHidden`（antd 5 新 API，替代已废弃的 destroyInactiveTabPane）：卸载即停表，切回重置
