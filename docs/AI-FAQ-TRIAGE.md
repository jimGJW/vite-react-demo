# AI 开发常见问题分诊手册（分诊台版）

<!-- doc-time-meta -->
> 🕐 生成时间：2026-10-30 ｜ 最后升级修改：2026-12-10

> **一句话定位**：像医院分诊台——你带着「症状」来，按 **症状 → 分诊检查 → 处方 → 预防** 四步走，三分钟内定位问题。
>
> | 项 | 值 |
> | --- | --- |
> | 文档版本 | <mark>v2.0（2026-12-04 全量复核）</mark> |
> | 生成日期 | 2026-10-30 · <mark>最近更新 2026-12-04</mark> |
> | 基线校验 | <mark>单测 1632 用例 / 84 文件</mark> · 生产构建 ✓ |
> | 关联文档 | `docs/AI-PITFALLS.md`（坑病历） · `docs/AI-KNOWLEDGE-BASE.md`（知识手册） |
> | 更新基准 | <mark>2026-12-04 · changelog r19</mark> |

---

## 0. 分诊总则：AI 开发三类问题

| 类型 | 典型表现 | 第一反应 |
| --- | --- | --- |
| **A. AI 改错了代码** | 改完功能挂了、净删异常、丢样式 | `git diff --stat` 核对 → 不对就 checkout，别硬调 |
| **B. 静默回归** | 单测全绿但页面不对 | 跑对应冒烟（SSR/浏览器），断言层没覆盖到 |
| **C. 环境与数据源** | 白屏、CORS、404、测试 hang | 先区分「代码问题」还是「环境问题」 |

---

## 1. 分诊表：症状 → 科室

| 症状 | 挂号科室 | 快速检查 | 处方详见 |
| --- | --- | --- | --- |
| 页面文案没翻译/显示原文 | 内科（i18n） | `npm test` 看 i18n 审计 | T1 |
| lint 爆 react-hooks 规则 | 神经内科（hooks） | 看规则名对号入座 | T2 |
| 单测绿但浏览器白屏 | 急诊（t 遮蔽） | `grep "const t ="` | T3 |
| SSR 冒烟文案断言失败 | 检验科 | 对照 `scripts/ssr-smoke.mjs` | T4 |
| 子应用白屏 | 神经外科（qiankun） | 看是否一页多子应用 | T5 |
| 看板数据不出/等级错 | 外科（看板） | 查 proxy 原文与 glossary | T6 |
| 样式突然失效/编译错 | 血液科（SCSS） | 查注释 `*/` 与硬编码色 | T7 |
| 图表不渲染 | 影像科（echarts） | 查 `src/lib/echarts.js` 注册 | T8 |
| 测试进程被杀（137/SIGTERM） | 手术室 | 批量读源码脚本会 OOM | T9 |
| git push hang 住 | 挂号处 | 沙箱内 SSH 静默 hang | T10 |
| AI 改完净删一大片 | 骨科 | `git diff --stat` | T11 |
| 模型/OCR 加载 404 | 药剂科 | 查 ort-wasm 指向 | T12 |
| 新键 audit 不报但页面不对 | 内科复诊 | 键在但值未译 | T13 |
| create-react 组件丢样式/状态 | 康复科 | className 未透传 | T14 |
| 弹窗关闭后又自己打开 | 弹窗科 | `beforeClose` 是否漏 `done()` | <mark>T15</mark> |
| 侧栏点开子项父级反被收起 | 导航科 | `onOpenChange` 是否取末位 key | <mark>T16</mark> |
| 流式输出时整段闪烁/失焦 | 渲染科 | Markdown 组件映射是否稳定引用 | <mark>T17</mark> |
| 键盘弹起后消息被遮挡 | 移动端科 | 是否用 ResizeObserver 补偿高度 | <mark>T18</mark> |

---

## 2. 分诊详情

### T1｜页面文案没翻译
- **分诊检查**：① 键是否存在于所有 10 语种文件；② 值是否真的翻译（键结构齐≠已翻译）。
- **处方**：`node scripts/i18n-set.mjs <ns> <data.json>` 写全 10 语种；zh-TW 用 toTraditional，其余英文兜底。
- **预防**：新键只走 i18n-set，禁止手改单个 locale 文件。

### T2｜react-hooks lint 报错
- **分诊检查**：对号入座五坑——ref 进返回对象 / effect 同步 setState / 手动依赖不一致 / 一文件双导出 / 渲染期不纯（读 ref.current、Date.now()）。
- **处方**：按 `docs/AI-PITFALLS.md` 病历 7 的表逐条改。
- **预防**：不手动压 lint；改 hook 后跑 `npm run lint`。

### T3｜单测绿但浏览器白屏
- **分诊检查**：`grep -n "const t =" src/pages/<目标>/*.jsx` 找遮蔽。
- **处方**：时间对象改名；跑 `npm run test:browser`（需先起 dev）确认。
- **预防**：作用域内避免 `t` 以外的短名遮蔽 i18n 函数。

### T4｜SSR 断言文案失败
- **分诊检查**：是不是改了页面文案？
- **处方**：同步改 `scripts/ssr-smoke.mjs` 的钉死文案，两者必须成对变更。
- **预防**：改功能时把 SSR 断言当测试用例一起写；引导卡三池轮换不许用 `Math.random()`，否则 SSR 与 hydrate 文案漂移（见 `docs/AI-PITFALLS.md` 病历 18 的 12/05 追加）。

### T5｜qiankun 子应用白屏
- **分诊检查**：① 宿主页是否挂了多个子应用；② Angular 是否裸 @；③ Vue store 是否单例。
- **处方**：一页一子应用；@ 写 `&#64;`；store 工厂函数导出；main.ts import '@angular/compiler'。
- **预防**：子应用改动跑 `npm run test:qiankun`。

### T6｜看板数据不出/等级错
- **分诊检查**：① proxy 返回原文是什么（curl 代理地址）；② glossary 分档 min/max 是否成对；③ 缺测值是否特殊处理。
- **处方**：阈值只改 `src/lib/earth/glossary.js`；缺测值按病历 11 建档（PDO -9.90 → v<=-9 判缺测、NDBC 缺测填 0）。
- **预防**：数据源变更先在 proxy 出枚举原文，前端词典算语义。

### T7｜SCSS 编译错/样式失效
- **分诊检查**：注释里有没有「星号紧跟斜杠」；是否有硬编码色值绕过 token。
- **处方**：注释改写「a / g / o 前缀」形式；颜色换 `var(--c-*)`。
- **预防**：code review 扫 `*/` 紧邻模式；新样式只用 token。

### T8｜图表不渲染
- **分诊检查**：图表类型是否在 `src/lib/echarts.js` 注册过。
- **处方**：先在 echarts.js 补注册再使用。
- **预防**：echarts.js 是唯一注册点，不散装 import echarts。

### T9｜测试进程被杀（137）
- **分诊检查**：是不是写了批量读源码/全量 cat 的脚本。
- **处方**：改用 Grep/分批读取；避免一次性读全项目。
- **预防**：大文件操作分批 + 限制输出。

### T10｜git push hang 住
- **分诊检查**：是否在沙箱内跑 SSH。
- **处方**：git 推送需脱离沙箱执行；推后核对远端分支/tag。
- **预防**：只做本地提交，等用户明确说「推」再推。

### T11｜AI 批量改写毁文件
- **分诊检查**：`git diff --stat`——净删异常多 = 正则误吃。
- **处方**：立刻 `git checkout -- <file>` 回退，拆小步重来；同文件多处改用串行 Edit。
- **预防**：脚本改写后必看 diff；Edit 前先 Read。

### T12｜模型加载 404
- **分诊检查**：请求是否打到 `/ort/`；assets 里是否有人手滑补了 wasm。
- **处方**：运行时保持指向 `/ort/`；`public/ort/` + `public/models/` 勿删。
- **预防**：build 后核对产物清单，不回补 wasm。

### T13｜audit 不报但页面显示原文
- **分诊检查**：键存在但值 == zh-CN（zh-TW 简繁同形误报属正常 ~491 条，勿按值==zh-CN 守卫）。
- **处方**：确认该语种值真实翻译；zh-TW 用「无简体特征字」判定。
- **预防**：理解各语种守卫规则差异（STRICT 零汉字 / ja-ko 相同率 / zh-TW 特征字）。

### T14｜自定义组件丢样式/状态点
- **分诊检查**：外部 className 是否透传到根 DOM；彩色状态点是否还在（S_CLS ok/alarm/offline + .dot--*）。
- **处方**：组件根节点透传 `className` prop。
- **预防**：重构时把「className 透传」列入 checklist，专盯彩色状态图标这类静默回归。

### <mark>T15</mark>｜弹窗关闭后又自己打开
- **分诊检查**：<mark>`beforeClose` 是否声明了 `done` 参数并在每条分支调用；是否在关闭流程里又改了 `visible`。</mark>
- **处方**：确认/取消两条路径都显式 `done()`，取消直接 return，不要手动翻 `visible`。
- **预防**：封装确认弹窗时把 `done()` 写进模板，见 `docs/AI-PITFALLS.md` 病历 14。

### <mark>T16</mark>｜侧栏点开子项父级反被收起
- **分诊检查**：<mark>`onOpenChange` 是否用 `keys[keys.length - 1]` 判断本次点击项。</mark>
- **处方**：改成比较前后数组差异定位本次 key；嵌套分组用递归 `getGroupKeys` 收集。
- **预防**：手风琴式导航只允许一个分组展开时，状态用受控数组统一管理。

### <mark>T17</mark>｜流式输出时整段闪烁/失焦
- **分诊检查**：<mark>`react-markdown` 的 `components` 映射是否写在渲染体内。</mark>
- **处方**：映射提到模块级常量或 `useMemo(..., [])`，保持引用稳定。
- **预防**：所有传给第三方渲染器的对象/函数都要检查引用稳定性。

### <mark>T18</mark>｜键盘弹起后消息被遮挡
- **分诊检查**：<mark>只监听 `resize` 是否够；软键盘改变的是可视区域高度。</mark>
- **处方**：`ResizeObserver` 观察容器高度，变化后补偿滚动；卸载 `disconnect()`。
- **预防**：移动端聊天容器统一走 `useAutoScroll`，不要在页面里各写一套。

---

## 3. 交付前总检清单（出院核验）

```text
[ ] npm test           单测计数不回退（当前 <mark>1632 用例 / 84 文件</mark>）
[ ] npm run test:ssr   SSR 文案断言同步
[ ] npm run test:browser  改过交互/文案必跑（先起 dev）
[ ] npm run lint       react-hooks 零报错
[ ] git diff --stat    净删无异常
[ ] i18n               新键走 i18n-set，10 语种全
[ ] 样式               新颜色全走 --c-* token
[ ] changelog          新 release 同步测试
[ ] 文档               FEATURES.md / 本手册对应条目已更新
```

---

## 4. 让 AI 少犯错的通用心法

1. **小步快跑**：一次一个文件一个改动，改完立刻验证。
2. **改前先读**：Edit 前必 Read；脚本改写必 diff。
3. **断言钉死**：文案、计数、数量都要有测试钉住，防止静默漂移。
4. **真源唯一**：每类事实只有一个权威位置（glossary / aliases / echarts 注册 / Utils），其他地方引用它。
5. **验证分层**：静态（lint/单测）→ 渲染（SSR）→ 运行（浏览器），三层各有职责，别指望一层兜住全部。
