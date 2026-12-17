# Vite + React + Vue + Angular 三框架 Demo

<!-- doc-time-meta -->
> 🕐 生成时间：2026-08-28 ｜ 最后升级修改：2026-12-10

![version](https://img.shields.io/badge/version-3.1.0-6366f1) ![status](https://img.shields.io/badge/v3.1%20React%2BVue%2BAngular%20三框架-brightgreen) ![node](https://img.shields.io/badge/node-%E2%89%A521-339933)

一个基于 **Vite 8 + React 19 + Vue 3 + Angular 22 + Ant Design 5 + Element Plus** 的前端能力演示项目。

**v3.1.0 核心亮点**：在 React 主框架中无缝集成 Vue 3 SFC 和 Angular 22 Standalone 页面，通过自研挂载桥（`mountVueBridge` + `mountAngularBridge`）实现三框架共存，并提供 6 个 Ant Design vs Element Plus 同功能对比案例，直观展示组件库的实现差异。

> 项目已启用 [React Compiler](https://react.dev/learn/react-compiler)，构建时自动优化组件渲染。

> 📖 **全功能说明（权威索引）**：[docs/FEATURES.md](docs/FEATURES.md) —— 覆盖当前全部 <mark>15 大分组 96 条路由</mark>、四块数据看板、i18n、动效系统、五层验证体系与版本时间轴（更新至 <mark>changelog r19</mark>）。本 README 保留版本演进史与架构沿革，**页面与能力的最新清单以 FEATURES.md 为准**。

***

## 目录

* [版本演进](#版本演进)

* [快速开始](#快速开始)

* [技术栈](#技术栈)

* [React + Vue + Angular 三框架架构](#react--vue--angular-三框架架构)

* [微前端（qiankun）](#微前端qiankun)

* [页面与路由](#页面与路由)

* [组件对比中心](#组件对比中心)

* [核心能力](#核心能力)

* [项目结构](#项目结构)

* [npm 脚本](#npm-脚本)

* [独立 npm 包](#独立-npm-包)

* [Vite 自定义插件](#vite-自定义插件)

* [测试体系](#测试体系)

* [常见问题](#常见问题)

***

## 版本演进

| <br />     | v1.0.0     | v2.0.0     | v3.0.0                    | **v3.1.0（当前）**                                        |
| ---------- | ---------- | ---------- | ------------------------- | ----------------------------------------------------- |
| 布局         | 顶部导航栏      | 可折叠侧边栏     | 侧边栏 + 对比中心                | 侧边栏 + 「组件对比中心」分组（含 Angular）                           |
| 框架         | React 19   | React 19   | React 19 + Vue 3          | **React 19 + Vue 3 + Angular 22 三框架**                 |
| 组件库        | Ant Design | Ant Design | Ant Design + Element Plus | **Ant Design + Element Plus + Angular Standalone**    |
| 页面数        | 16         | 16         | 23                        | 24（含 6 个对比案例 + 3 个 Vue 页面 + 1 个 Angular 页面）           |
| 侧边栏菜单      | —          | 手风琴分组      | 分组 + 自定义分隔                | 分组 + 自定义分隔标题 + macOS 滚动条强制可见                          |
| Vue 页面     | —          | —          | 真 `.vue` SFC              | 真 `.vue` SFC（VueMenu / VueComponents / StyleShowcase） |
| Angular 页面 | —          | —          | —                         | **真** **`.ts`** **Standalone（AngularComponents）**     |
| npm 包      | 6 个        | 6 个        | 6 个                       | 12 个（6 React + 6 Vue，一一对应）                        |

### v3.1.0 变更明细

**1. React + Angular 22 三框架集成**

* Vite 配置增加 `@analogjs/vite-plugin-angular` 插件，一套构建管线同时编译 React、Vue 和 Angular

* 自研挂载桥 [mountAngularBridge.jsx](src/utils/mountAngularBridge.jsx)：在 React 组件树中挂载 Angular 22 Standalone Component，通过 `createApplication()` + `createComponent()` 实现，卸载时 `app.destroy()` + `componentRef.destroy()` 防止内存泄漏

* 挂载桥内置 loading / error 状态：Angular 异步初始化期间显示 spinner（"正在加载 Angular 组件…"），挂载失败显示错误详情，避免空白页

* 必须先 `import '@angular/compiler'`，否则 `PlatformLocation` 等 injectable 报 JIT compilation failed

* Angular 页面为真 `.ts` Standalone Component，使用 Signals + Computed + 依赖注入 + Pipes + ngModel 双向绑定

* tsconfig.json + tsconfig.app.json 配置 Angular 编译选项（`experimentalDecorators` + `strictTemplates`）

* Babel 插件排除 `node_modules` 和 `.ts` 文件，避免大文件（`@angular/compiler` >500KB）transform 超时

**2. 新增页面**

| 文件                                                                       | 说明                                                                                |
| ------------------------------------------------------------------------ | --------------------------------------------------------------------------------- |
| [AngularComponents.ts](src/pages/AngularComponents/AngularComponents.ts) | Angular 22 组件库展示页（Signal 计数器 / ngModel 双向绑定 / \*ngFor 列表 / \*ngIf 条件 / 依赖注入 / 管道） |
| [mountAngularBridge.jsx](src/utils/mountAngularBridge.jsx)               | React→Angular 挂载桥 HOC（含 loading/error 状态）                                         |

**3. 侧边栏新增「Angular 组件库 (.ts)」菜单项**，位于「组件对比中心」分组

**4. 侧边栏滚动条可见性修复**

* macOS 默认不显示滚动条，侧边栏菜单展开后内容溢出但用户看不到滚动提示

* [Layout.scss](src/layouts/Layout.scss) 添加自定义滚动条样式（`scrollbar-width: thin` + `::-webkit-scrollbar` 6px），强制在 macOS 上可见

* 修正 Vue 模式下 `data-ui-mode` CSS 选择器：属性在 `<html>` 元素上而非 `.app-shell` 上，之前的选择器完全不生效，已统一改为 `[data-ui-mode="vue"]`

**5. 测试体系**

* `tests/test_pages.py` 新增 `/angular-components` 路由用例（23 → 24 全覆盖）

* `run_case()` 增加 per-case try/except，单个用例超时不再中断整条测试链

* 等待选择器超时从 10s → 15s，适配 lazy-loaded chunk 首次加载

### v3.0.0 变更明细

**1. React + Vue 3 双框架集成**

* Vite 配置同时加载 `@vitejs/plugin-react` + `@vitejs/plugin-vue`，一套构建管线编译两种 SFC

* 自研挂载桥 [mountVueBridge.jsx](src/utils/mountVueBridge.jsx)：在 React 组件树中挂载 Vue 3 SFC，注入 Element Plus（中文 locale + 全局图标注册），卸载时正确调用 `app.unmount()`

* Vue 页面均为真 `.vue` 单文件组件，非 JSX 包装

**2. 组件对比中心（6 个专题案例）**

每个案例双栏并排展示 Ant Design（React）与 Element Plus（Vue）的同功能实现，附原理对比表和代码片段：

| 案例           | 路由                      | 对比要点                              |
| ------------ | ----------------------- | --------------------------------- |
| 父子组件传值       | `/compare-parent-child` | props vs defineProps / 回调 vs emit |
| 双向绑定         | `/compare-two-way`      | useState+onChange vs v-model      |
| 跨层传值         | `/compare-provide`      | Context vs provide/inject         |
| 全局状态共享       | `/compare-state`        | Context vs reactive               |
| 插槽分发         | `/compare-slot`         | children vs slot                  |
| Ref / DOM 操作 | `/compare-ref`          | useRef vs ref / defineExpose      |

**3. 侧边栏优化**

* 「组件对比中心」分组用自定义分组分隔标题（胶囊标签）替换 Antd Menu 的 `{type:'divider'}`，消除空白感

* Antd 模式（灰蓝）和 Vue 模式（Element Plus 蓝）各有独立配色

* 折叠态自动隐藏分隔标题

**4. Vue 相关文件全部** **`.vue`** **化**

| 文件                                                             | 说明                                                   |
| -------------------------------------------------------------- | ---------------------------------------------------- |
| [VueMenu.vue](src/components/VueMenu/VueMenu.vue)              | Element Plus `ElMenu` 实现的侧边栏，支持图标映射、自定义分隔、路由激活       |
| [VueComponents.vue](src/pages/VueComponents/VueComponents.vue) | Element Plus 组件库展示页                                  |
| [StyleShowcase.vue](src/pages/StyleShowcase/StyleShowcase.vue) | 样式对比展示页                                              |
| [VueMenu/index.jsx](src/components/VueMenu/index.jsx)          | 薄挂载桥 wrapper（仅读取 React Router 状态 → 调 mountVueBridge） |

**5. 工程整理**

* `test-whisper.mjs` 移至 `scripts/` 目录

* `.gitignore` 增加 `.workbuddy/` 等 AI 工具临时文件

* `eslint.config.js` 忽略 `.vue` / `.ts` 文件（由各框架 SFC 编译器处理）

* `tests/test_pages.py` 补充 8 个新路由的 E2E 用例

***

## 快速开始

### 环境要求

* **Node.js ≥ 21**（Vite 8 的 rolldown 依赖 `node:util.styleText`，Node v20 会启动失败）

* 现代浏览器（需支持 WebAssembly / Web Speech API / MediaDevices，建议 Chrome 最新版）

```bash
# 使用 nvm 切换到 Node 21+
nvm use 24

# 安装依赖
npm install

# 启动开发服务器（默认 http://localhost:5173）
npm run dev

# 生产构建
npm run build

# 预览构建产物
npm run preview

# 代码检查
npm run lint

# E2E 测试（需先安装 Playwright）
pip install -r tests/requirements.txt
playwright install chromium
npm run test:e2e
```

### 默认登录账号

开发服务器启动后访问 `http://localhost:5173/login`，使用默认账号登录：

* 账号：`admin`

* 密码：`admin`

登录页可选择界面风格：**Ant Design** 或 **Vue 风格**（切换后侧边栏菜单分别用 Antd Menu 或 Element Plus ElMenu 渲染）。

***

## 技术栈

| 分类             | 依赖 / 方案                                                                           | 说明                                  |
| -------------- | --------------------------------------------------------------------------------- | ----------------------------------- |
| 构建工具           | `vite@^8`（rolldown）                                                               | 极速冷启动 + HMR                         |
| **React 框架**   | `react@^19` / `react-dom@^19`                                                     | 启用 React Compiler                   |
| **Vue 框架**     | `vue@^3.5` + `@vitejs/plugin-vue@^6`                                              | Vue 3 SFC，与 React 共存                |
| **Angular 框架** | `@angular/core@^22` + `@analogjs/vite-plugin-angular`                             | Angular 22 Standalone，Signals + zoneless |
| 编译增强           | `@vitejs/plugin-react` + `@rolldown/plugin-babel` + `babel-plugin-react-compiler` | 排除 `.ts` 和 `node_modules` 避免大文件超时        |
| 路由 & 守卫        | `react-router-dom@^7` + [AuthContext](src/contexts/AuthContext.jsx)               | BrowserRouter + localStorage 登录态持久化 |
| **React UI 库** | `antd@^5` + `@ant-design/icons` + `@ant-design/v5-patch-for-react-19`             | React 19 兼容补丁                       |
| **Vue UI 库**   | `element-plus@^2.14` + `@element-plus/icons-vue`                                  | Vue 3 组件库                           |
| 动态表单           | `antd-form-builder@^2.1.4`                                                        | JSON 驱动表单                           |
| 二维码            | `qr-scanner@^1.4.2`                                                               | 摄像头实时扫码 + 图片识别                      |
| 离线语音           | `@huggingface/transformers@^3.8.1` + `onnxruntime-web@^1.22.0`                    | 浏览器内 Whisper 语音识别                   |
| 图表             | `echarts@^6`                                                                      | ECharts 仪表盘                         |
| 主题 & 动画        | SCSS + CSS 变量（全部带 fallback）                                                       | Indigo 玻璃态风格                        |
| 测试             | Playwright（Python）                                                                | 自动启动 dev server、登录、逐页验证             |
| 工具库            | `lodash` / `prop-types`                                                           | <br />                              |
| Lint           | `eslint@^10` + React hooks/refresh 插件                                             | 忽略 `.vue` / `.ts`（由各框架编译器处理）        |

***

## React + Vue + Angular 三框架架构

> ⚠️ **已重构**：本节描述的「自研挂载桥（`mountVueBridge` / `mountAngularBridge`）」方案已在
> v3.2.0 被 **qiankun 微前端** 取代（两个桥接文件与 `VueComponents` / `StyleShowcase` /
> `AngularComponents` 三个页面已删除）。当前架构见 [微前端（qiankun）](#微前端qiankun)，
> 本节的架构图与文件清单仅作为历史记录保留。

### 架构概览

```
┌─────────────────────────────────────────────────────┐
│  React 19 主框架                                     │
│  ├── BrowserRouter + Layout（侧边栏 + 内容区）       │
│  ├── AuthContext 路由守卫                             │
│  ├── Ant Design 组件库（React 侧）                   │
│  ├── mountVueBridge 挂载桥 ──────┐                  │
│  │                                ▼                  │
│  │  ┌─────────────────────────────────────────┐    │
│  │  │  Vue 3 SFC（.vue 文件）                  │    │
│  │  │  ├── Element Plus 组件库（Vue 侧）      │    │
│  │  │  ├── VueMenu / VueComponents / Style    │    │
│  │  │  └── 6 个对比案例的 Vue demo-*.vue     │    │
│  │  └─────────────────────────────────────────┘    │
│  │                                                  │
│  └── mountAngularBridge 挂载桥 ───┐                 │
│                                    ▼                 │
│     ┌──────────────────────────────────────────┐    │
│     │  Angular 22 Standalone（.ts 文件）        │    │
│     │  ├── Signals + Computed 响应式           │    │
│     │  ├── Dependency Injection（inject()）    │    │
│     │  ├── ngModel 双向绑定 + Pipes 管道       │    │
│     │  └── AngularComponents.ts 组件展示页     │    │
│     └──────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────┘
```

### Vue 挂载桥原理

[mountVueBridge.jsx](src/utils/mountVueBridge.jsx) 是 React 与 Vue 之间的桥梁：

```jsx
// React 侧：用 lazy + mountVueBridge 加载 .vue 文件
const VueComponents = lazy(() =>
  import('./pages/VueComponents/VueComponents.vue').then((mod) => ({
    default: mountVueBridge(mod.default),
  }))
)
```

```javascript
// 挂载桥内部：createApp(VueComponent, props) + use(ElementPlus) + mount(domRef)
// 卸载时调用 app.unmount() 正确销毁，避免内存泄漏
```

**支持三种输入**：

1. 已 resolve 的 Vue 组件对象（推荐，搭配 `import().then`）
2. 动态 import 函数（懒加载）
3. Promise 包装的组件

### Angular 挂载桥原理

[mountAngularBridge.jsx](src/utils/mountAngularBridge.jsx) 是 React 与 Angular 之间的桥梁：

```jsx
// React 侧：用 lazy + mountAngularBridge 加载 .ts Standalone Component
const AngularComponents = lazy(() =>
  import('./pages/AngularComponents/AngularComponents.ts').then((mod) => ({
    default: mountAngularBridge(mod.default),
  }))
)
```

```javascript
// 挂载桥内部：
// 1. import '@angular/compiler'（必须先加载，否则 JIT 报错）
// 2. createApplication({ providers: [] }) 创建 ApplicationRef
// 3. createComponent(AngularComponent, { environmentInjector, hostElement })
// 4. app.attachView(ref.hostView) 挂载视图
// 5. 卸载时 componentRef.destroy() + app.destroy() 防止内存泄漏
// 6. 内置 loading/error 状态：异步初始化期间显示 spinner，失败显示错误
```

**与 Vue 桥的关键差异**：

| 维度     | mountVueBridge            | mountAngularBridge                          |
| ------ | ------------------------- | ------------------------------------------- |
| 框架 API | `createApp()` + `mount()` | `createApplication()` + `createComponent()` |
| 组件格式   | `.vue` SFC                | `.ts` Standalone Component                  |
| 编译插件   | `@vitejs/plugin-vue`      | `@analogjs/vite-plugin-angular`             |
| 编译方式   | 运行时模板编译                   | AOT 模板编译（生成 `ɵɵdefineComponent`）            |
| 响应式    | `ref` / `reactive`        | `signal` / `computed`                       |
| 依赖注入   | Vue `provide`/`inject`    | Angular `inject()` + `@Injectable`          |
| 加载状态   | 无（同步挂载）                   | 有（`loading` + `error` useState）             |
| 卸载     | `app.unmount()`           | `componentRef.destroy()` + `app.destroy()`  |

### Vite 三框架配置

[vite.config.js](vite.config.js) 同时注册 React、Vue 和 Angular 插件：

```javascript
plugins: [
  vue(),      // Vue 3 SFC 编译
  angular(),  // Angular 22 Standalone AOT 编译
  react(),    // React Fast Refresh + SWC
  babel({
    presets: [reactCompilerPreset()],
    // 排除 .ts（由 Angular 插件处理）和 node_modules（已编译，避免大文件超时）
    exclude: [/\.ts$/, /node_modules/],
  }),
  embedHelpers(),    // iframe 嵌套探测
  serveOrtAssets(),  // ONNX wasm 静态服务
],
// 预构建 Angular 运行时依赖（被 mountAngularBridge 动态 import 引用）
optimizeDeps: {
  include: [
    '@angular/compiler', '@angular/platform-browser',
    '@angular/core', '@angular/common', '@angular/forms',
  ],
},
```

***

## 微前端（qiankun）

v3.2.0 起，Vue 3 与 Angular 22 不再是「挂在 React 组件树里的组件」，而是**两个独立的子应用工程**，
由主应用通过 [qiankun](https://qiankun.umijs.org/) 在运行时融合。Vue/Angular 相关代码已全部下沉到
`micro-apps/`，主应用不再打包任何 Vue / Angular 运行时（主 chunk 因此明显变小）。

### 架构

```
┌──────────────────────────────────────────────────────────────┐
│  主应用 main（React 19 + Vite，:5173）                        │
│  ├── /micro-vue       SubAppPage → loadMicroApp(vue)          │
│  ├── /micro-angular   SubAppPage → loadMicroApp(angular)      │
│  ├── /micro-frontend  MicroFrontendDemo（串行加载两个子应用）   │
│  ├── SubAppContext    子应用菜单注册表 + 加载请求调度          │
│  └── Layout 侧边栏「子应用 (qiankun)」分组                     │
└───────────┬──────────────────────────────┬───────────────────┘
            │ loadMicroApp                 │ loadMicroApp
            ▼                              ▼
   micro-apps/vue-app            micro-apps/angular-app
   Vue 3 + Element Plus          Angular 22 Standalone + Signals
   :7101                          :7102
   ├── 22 条路由（含嵌套/鉴权）    ├── 14 条路由（canActivate/resolve）
   ├── 14 个自研组件               ├── 10 个自研组件 + 8 管道 + 7 指令
   ├── 21 个组合式函数             ├── 6 个 DI 服务 + 函数式守卫/解析器
   └── 8 个自定义指令              └── 官方 Router（hash 模式）
```

### 主应用侧关键模块

| 文件 | 作用 |
| --- | --- |
| [src/micros/config.js](src/micros/config.js) | `MICRO_APPS` 注册表（name / title / color / port / entry / hostPath / container / qiankunConfig） |
| [src/micros/qiankunHost.js](src/micros/qiankunHost.js) | `loadMicro(key, containerEl)`：动态 `import` qiankun 的 `loadMicroApp`，SSR 安全 |
| [src/micros/useSubAppLoader.js](src/micros/useSubAppLoader.js) | 共享 Hook：加载状态机 + 生命周期 + `pendingPath` 定位 |
| [src/pages/SubAppPage](src/pages/SubAppPage) | **独立宿主页**：进入即自动加载**单个**子应用 |
| [src/pages/MicroFrontendDemo](src/pages/MicroFrontendDemo) | 同页加载两个子应用（**串行**加载，规避竞态） |
| [src/contexts/SubAppContext.jsx](src/contexts/SubAppContext.jsx) | 子应用菜单注册表 + 加载请求调度 |
| [src/layouts/Layout.jsx](src/layouts/Layout.jsx) | 侧边栏「子应用 (qiankun)」菜单组（框架色点 `.micro-dot`） |

### 为什么拆成 `/micro-vue` 与 `/micro-angular` 两个页面

`vite-plugin-qiankun` 在 **dev 模式**下把子应用生命周期挂在全局单例
（`window.proxy` / `window.moudleQiankunAppLifeCycles`）上。同一个页面并发加载两个子应用时，
后加载的会覆写前一个的单例，导致另一个子应用 `bootstrap` 超时（表现为白屏 / 卡在 loading）。

架构上消灭竞态：**一个宿主页只加载一个子应用**。需要同页演示时可走 `/micro-frontend`（串行加载）。

### 启动

```bash
npm run dev:all      # concurrently 同时起：主应用 5173 + vue-app 7101 + angular-app 7102
npm run dev:vue      # 只起 vue 子应用（7101 可独立访问调试）
npm run dev:angular  # 只起 angular 子应用（7102 可独立访问调试）
```

> ⚠️ **构建 / 起服务必须剥离 WorkBuddy 注入的 `NODE_OPTIONS`**：
> `env -u NODE_OPTIONS CODEBUDDY_SAFE_DELETE_ENABLED=0 npm run build`。
> 否则输出走 broker IPC 管道，长输出会 `write EPIPE`。
> dev:all 里的主应用分支已内置 `CODEBUDDY_SAFE_DELETE_ENABLED=0`（改 `vite.config.js` 会触发重启并清空
> `node_modules/.vite/deps`，超过安全删除阈值会被拦截导致服务挂掉）。

### 校验

| 命令 | 覆盖 |
| --- | --- |
| `npm run test:qiankun` | 真实浏览器里点击「一键加载全部子应用」，轮询断言两个容器出现子应用真实渲染的 DOM |
| `npm run test:ssr` | 主应用页面 SSR 渲染 + 内容断言 |
| `npm run test:browser` | CDP 驱动本机 Chrome 逐路由访问抓 console error（需先起 dev server） |
| `node scripts/qiankun-diag.mjs` | 诊断：三个服务探活 + 宿主页容器渲染文本 |
| `node scripts/subapp-views-diag.mjs` | 逐个点开子应用内全部路由链接（覆盖两个宿主页 + 两个独立端口），双重断言：无 console error + **被点的那条真的拿到 `is-active`**（守卫改道 / 兜底页会被识别成 ⚠️ 而非 ❌） |

> 该脚本打印的视图文本会**剔除页内导航条**——否则 22 条导航文案会把真正的页面内容挤出可视长度，
> 每条都"通过"但其实什么都没验证到。

### 子应用「页内导航条」的选中反馈

被 qiankun 融合时，子应用菜单注册在宿主页之外的侧边栏，子应用内部本来没有任何路由入口，
所以两个子应用各自常驻一条**页内导航条**（Vue `.app-nav` / Angular `.ng-tabs`），
并靠四层信号叠加回答"我点了菜单到底跳没跳"：实心胶囊（框架色渐变 + 白字加粗）、
彩色光晕外圈、`::before` 前置圆点、`navPop` / `ngTabPop` 弹入动画，
外加命中分组染色与「当前页 · xxx」徽标。Vue 侧还额外用
`<router-view v-slot>` + 内置 `<transition>` 做了内容区换页淡入。

两个子应用的选中态类名统一为 `is-active`（页内导航条）、`is-current`（命中分组），
`subapp-views-diag.mjs` 与 CSS 都依赖这两个约定。

#### 导航条的两段式布局

导航条拆成上下两段，解决「20+ 条菜单挤成一片、看不出层级」的问题：

```text
┌ 顶栏 .app-nav__bar / .ng-tabs__bar ── 不换行 ────────────────────────────┐
│ [框架徽标] 当前页 · xxx        [过滤菜单（按 / 聚焦）]  [融合中]  [404 演示] │
└──────────────────────────────────────────────────────────────────────┘
┌ 分组行 .app-nav__rows / .ng-tabs__rows ── 每行一组 ────────────────────┐
│  基础  [首页] [关于] [登录]                                          │
│  能力  [组件库] [表格] [图表] [表单]                                  │
│  创意  [创意实验室] [可视化实验室] [星际轨道]                          │
└──────────────────────────────────────────────────────────────────────┘
```

组名用**定宽 flex 左栏**（`flex: 0 0 40px; text-align: right`），于是所有分组的链接都从同一条竖线开始 ——
这是"整齐"的可量化定义，`/tmp/nav-layout-probe.mjs` 直接量每条链接的 `left` 是否收敛成单值。
顶栏的过滤框支持 `/` 全局聚焦、`Enter` 跳第一条命中、`Esc` 清空；分组名与链接文字都参与匹配，空组自动剔除。

分组口径三端共用两个纯函数：`buildNavGroups(items, { order, fallbackGroup })` 与
`filterNavGroups(groups, keyword)`（空关键字**返回原引用**，便于 `computed` / `useMemo` 缓存）。

子应用各自的文档见 [micro-apps/vue-app/README.md](micro-apps/vue-app/README.md) 与
[micro-apps/angular-app/README.md](micro-apps/angular-app/README.md)。

***

## 页面与路由

项目采用 [Layout](src/layouts/Layout.jsx) 布局 + 嵌套路由，所有受保护页面通过 [AuthContext](src/contexts/AuthContext.jsx) 做登录态校验。

### 基础页面

| 路由                 | 页面           | 入口文件                                                           | 功能说明                     |
| ------------------ | ------------ | -------------------------------------------------------------- | ------------------------ |
| `/login`           | 星际星空登录页      | [Login](src/pages/Login)                                       | 玻璃态表单 + 星空粒子 + 飞船跃迁动画    |
| `/`                | 首页·周天星辰大阵    | [Home](src/pages/Home) + [StarArray](src/components/StarArray) | 365 颗星辰五重同心环互锁防御         |
| `/about`           | 关于页          | [About](src/pages/About)                                       | 项目技术栈说明                  |
| `/dashboard`       | 控制台          | [Dashboard](src/pages/Dashboard)                               | 模拟异步加载统计卡片               |
| `/scan`            | 二维码扫码        | [ScanDemo](src/pages/ScanDemo)                                 | 摄像头实时扫码 + 图片识别           |
| `/embed`           | iframe 嵌套预览  | [Embed](src/pages/Embed)                                       | 探测目标站点是否允许内嵌             |
| `/agent`           | AI Agent 控制台 | [Agent](src/pages/Agent)                                       | 自然语言驱动 DOM 操作            |
| `/voice`           | 语音助手         | [VoiceAssistant](src/pages/VoiceAssistant)                     | Web Speech + Whisper 双引擎 |
| `/chatbot`         | 对话助手         | [ChatBotDemo](src/pages/ChatBotDemo)                           | 流式对话 + 卡片渲染 + 历史会话        |
| `/share`           | 对话分享落地页     | [ChatBotShare](src/pages/ChatBotShare)                         | 只读分享 + 续写回流 + 可注入请求      |
| `/kit`             | 组件工具箱        | [KitDemo](src/pages/KitDemo)                                   | 18 组件 + 4 Hook：移动交互/展示/表单     |
| `/studio`          | 组件工坊        | [StudioDemo](src/pages/StudioDemo)                             | 24 组件按 10 类分组：大屏/规则/图像/表单/报告/导航/表格/布局/可视化/工具 |
| `/templates`       | 开源模板库      | [TemplatesDemo](src/pages/TemplatesDemo)                       | 19 个纯上游开源模板的元信息卡片库（可过滤/溯源） |
| `/utils`           | 小功能集        | [UtilsDemo](src/pages/UtilsDemo)                               | 90+ 纯函数 + 25 Hook：防抖/格式化/脱敏/树/水印/校验/集合/日期等 |
| `/react-hooks`     | React 核心 API  | [ReactHooksDemo](src/pages/ReactHooksDemo)                     | createContext/useContext/useMemo/useCallback 综合案例 + React 19 新特性 |
| `/perf-lab`        | 性能实验室      | [PerfLabDemo](src/pages/PerfLabDemo)                           | 虚拟滚动 / 实时帧率 / Web Worker / 重渲染优化，四个可当场验证的实验 |
| `/error-boundary`  | 错误边界与容错    | [ErrorBoundaryDemo](src/pages/ErrorBoundaryDemo)               | 渲染期兜底 + useAsyncError 承接事件与异步错误 + resetKeys 自动复位 |
| `/state-machine`   | 状态机与时间旅行  | [StateMachineDemo](src/pages/StateMachineDemo)                 | 工单流转图 + 非法流转拦截 + 撤销/重做/任意跳转 |
| `/web-api`         | 浏览器原生能力   | [WebApiDemo](src/pages/WebApiDemo)                             | 全屏/常亮/定位/通知/分享/网络探测，统一带 supported 字段 |
| `/form-builder`    | 配置表单         | [FormBuilderDemo](src/pages/FormBuilderDemo)                   | JSON 驱动动态表单              |
| `/theme`           | 主题切换         | [ThemeDemo](src/pages/ThemeDemo)                               | CSS 变量多主题实时预览            |
| `/charts`          | SVG 图表组件库    | [ChartsDemo](src/pages/ChartsDemo)                             | 12 种纯 SVG 零依赖图表          |
| `/echarts`         | ECharts 仪表盘  | [EChartsDemo](src/pages/EChartsDemo)                           | ECharts 集成演示             |
| `/command-palette` | 命令面板         | [CommandPaletteDemo](src/pages/CommandPaletteDemo)             | ⌘K 全局快捷键面板               |
| `/notify`          | 通知中心         | [NotifyDemo](src/pages/NotifyDemo)                             | Toast / 消息推送 / 全局通知      |
| `/data-table`      | 高级表格         | [DataTableDemo](src/pages/DataTableDemo)                       | 筛选、排序、分页、固定列             |
| `/test-center`     | 测试中心         | [TestCenterDemo](src/pages/TestCenterDemo)                     | 前端测试用例管理                 |
| `/404`             | 未命中兜底        | [NotFound](src/pages/NotFound)                                 | <br />                   |

### 阵法分组（洪荒）

十一阵独立成页，另有总览页汇总入口与考据：数术序列一元→九宫九阵 + 洪荒小说招牌二阵（周天星斗 / 十二都天）。完整清单与每阵可核出处见 [FEATURES.md §4](docs/FEATURES.md#4-阵法分组)。

| 路由 | 页面 | 入口文件 |
| --- | --- | --- |
| `/honghuang` | 阵法总览 | [Honghuang](src/pages/Honghuang) |
| `/zhen-yiyuan` … `/zhen-jiugong` | 数术序列九阵 | [ZhenYiyuan](src/pages/ZhenYiyuan) 等同级页 |
| `/zhen-xingdou` | 周天星斗大阵 | [ZhenXingdou](src/pages/ZhenXingdou) |
| `/zhen-dutian` | 十二都天神煞大阵 | [ZhenDutian](src/pages/ZhenDutian) |

### 智学馆分组（学习向入口聚合）

把散落在 AI 与工具箱里的「学习向」入口归并到顶层一处：AI 指南 / Agent 实验室 / React 核心 API / 函数图谱 / 命令面板 / 快捷助手。完整说明见 [FEATURES.md §3](docs/FEATURES.md#3-智学馆分组)。

| 路由 | 页面 | 入口文件 |
| --- | --- | --- |
| `/ai-guide` | AI 开发文档中心 | [AiGuide](src/pages/AiGuide) |
| `/agent-lab` | AI Agent 实验室 | [AgentLab](src/pages/AgentLab) |
| `/react-hooks` | React 核心 API | [ReactHooksDemo](src/pages/ReactHooksDemo) |
| `/functions` | 函数图谱 | [FunctionAtlas](src/pages/FunctionAtlas) |
| `/command-palette` | 命令面板 | [CommandPaletteDemo](src/pages/CommandPaletteDemo) |
| `/assistant-demo` | 快捷助手 | [AssistantDemo](src/pages/AssistantDemo) |

### 创意分组（React / Vue / Angular 三端同题）

同一批 demo 在三个框架里各写一遍，用来横向对照「同一件事换个框架要怎么写」。
三端入口都在侧边栏的「创意」分组下，路由路径完全一致（`/creative`、`/data-viz`、`/orbit`、`/playground`）。

> **`/playground` 的 32 个 demo 只在 React 主应用验收。** 实现本身是一份框架无关的模块，
> 两份子应用拷贝由 `npm run sync:demos` 同步（内容完全一致），但左栏的分组标题目前只在主应用渲染——
> 子应用那边多出来的 20 项是「跟着文件一起同步过去」的，尚未加分组 UI。这是有意为之，不是漏改。

| 路由          | 页面      | React（主应用）                          | Vue（`micro-apps/vue-app`）                                          | Angular（`micro-apps/angular-app`）                                        |
| ----------- | ------- | ---------------------------------- | ----------------------------------------------------------------- | ----------------------------------------------------------------------- |
| `/creative`  | 创意实验室   | [CreativeLab](src/pages/CreativeLab) | [CreativeLab.vue](micro-apps/vue-app/src/pages/CreativeLab.vue)   | [creative-lab-view.ts](micro-apps/angular-app/src/app/views/creative-lab-view.ts) |
| `/data-viz`  | 可视化实验室  | [DataVizLab](src/pages/DataVizLab)   | [DataVizLab.vue](micro-apps/vue-app/src/pages/DataVizLab.vue)     | [data-viz-view.ts](micro-apps/angular-app/src/app/views/data-viz-view.ts)     |
| `/orbit`     | 星际轨道    | [OrbitLab](src/pages/OrbitLab)       | [OrbitLab.vue](micro-apps/vue-app/src/pages/OrbitLab.vue)         | [orbit-lab-view.ts](micro-apps/angular-app/src/app/views/orbit-lab-view.ts)   |
| `/playground` | 创意 Playground | [Playground](src/pages/Playground)  | [Playground.vue](micro-apps/vue-app/src/pages/Playground.vue)     | [playground-view.ts](micro-apps/angular-app/src/app/views/playground-view.ts) |

三页都不引图表库 / 动画库，算法自己写：

| 页面    | 演示内容                                                          | 关键算法                                                                                     |
| ----- | ------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| 创意实验室 | 粒子星轨 / 打字机 / 聚光卡片 / 3D 翻转 / 涟漪按钮 / 磁性按钮（Vue 与 Angular 版另含 ⌘K 命令面板） | canvas 粒子 + 光标引力；光斑位置写 CSS 变量，`pointermove` 不驱动框架渲染                                          |
| 可视化实验室 | 力导向关系图 / 螺旋词云 / 热力矩阵                                          | 胡克弹簧 + 平方反比斥力 + 向心力逐帧收敛；阿基米德螺线试位 + 包围盒 O(n²) 避让；四段色带线性插值                                 |
| 星际轨道   | 八大行星按**真实轨道要素**运行，可 hover 预览、点击锁定并追踪任一行星                         | 数据由 Python 产出（见下节）：解开普勒方程 + 三维旋转；前端只做径向压缩、视角投影、插值                                         |
| 创意 Playground | **32 个算法 demo**，按主题分 6 组：场与流体（4）/ 元胞自动机与自组织（8）/ 天体与力学（6）/ 几何与图案（7）/ 粒子与渲染（5）/ 数值与优化（2） | 一份**框架无关**的 canvas 模块（见下下节），三端只写薄壳                                                                |

#### 创意 Playground：32 个 demo，分 6 组，一份实现，三个薄壳

这 32 个 demo 本质都是「算法 + 逐帧绘制」，跟 React / Vue / Angular 一点关系都没有。
写三遍只会得到三份互相漂移的拷贝，所以：

| 文件 | 角色 |
| --- | --- |
| [`src/creative/demos.js`](src/creative/demos.js) | **唯一真相**。纯 canvas，零框架 API，只 `export { DEMOS, DEMO_GROUPS }` |
| `micro-apps/vue-app/src/creative/demos.js` | 生成物（`scripts/sync-creative-demos.mjs`），文件头带「自动生成勿手改」横幅 |
| `micro-apps/angular-app/src/creative/demos.ts` | 同上（Angular 侧以 `.ts` 收，走 `include: src/**/*.ts` 的类型检查） |

```bash
npm run sync:demos            # 重新生成两份拷贝
npm run sync:demos:check      # 只比对，不一致 exit 1（单测里已经跑它防漂移）
```

薄壳只依赖一个契约，不依赖任何框架 API：

```js
create(ctx) → {
  resize(w, h)           // 画布 CSS 尺寸变了（ctx 已按 dpr 设好 transform，按 CSS px 画）
  frame(ts, dt)          // 逐帧：ts = 毫秒时间戳，dt = 秒（薄壳已 clamp 到 ≤ 0.05）
  pointer(kind, x, y)    // kind ∈ 'down' | 'move' | 'up' | 'leave'；x/y 是画布内 CSS px
  setParam(key, value)   // 参数控件变化
  action(key)            // 动作按钮
  destroy()              // 清理
}
```

同一件事，三端薄壳的三种写法（这就是 `/playground` 想要对照的东西）：

| | 实例怎么挂 | 靠什么重建 | HUD（FPS / 指针） |
| --- | --- | --- | --- |
| React | `useRef` | `useEffect` 依赖 `[demo, nonce]` | `data-live` 属性 + 容器 `querySelectorAll` 直写 |
| Vue | 普通变量（不进响应式） | `watch([active, nonce])` | template ref 直写 `textContent` |
| Angular | 私有字段 | `effect()` 读 signal | `viewChild` 直写 `textContent` |

三端**都刻意没有**把逐帧数据塞进框架状态 —— HUD 一秒钟只写 DOM 两次（每 500ms 汇总 FPS），
`reconciliation` / 变更检测都是 0 次/秒。这不是为了省那点性能，而是这类页面最常见的翻车方式：
`setState` 在 rAF 里，页面看起来能跑，一测帧率就知道在给框架做无用工。

32 个 demo 覆盖的算法（分组顺序 = 页面左栏顺序 = `DEMOS` 数组下标顺序）：

**场与流体**

| # | demo | 用到的东西 |
| --- | --- | --- |
| 1 | 流场丝绸 | 伪噪声速度场 + 半透明覆写做长拖尾 + 36 个色相桶把「方向」也编码进颜色 |
| 2 | 水波方程 | 半分辨率网格上的 `h' = (邻域和)/2 − h[n-1]`，斜率当高光 |
| 3 | 偶极场力线 | 逐条追踪 `dB/ds ∝ ds × B` 画出场线，再按等弧长重采样；用 `log|B|` 控速，粒子在弱场区自然变慢（磁镜捕获） |
| 4 | 闪电 | 递归中点位移 + 概率分叉 + 三层由粗到细的辉光描边 |

**元胞自动机与自组织**

| # | demo | 用到的东西 |
| --- | --- | --- |
| 5 | 康威生命游戏 | 四条规则 + 环形边界 + 残影；可直接在画布上拖拽画活细胞 |
| 6 | 一维元胞自动机 | Wolfram 初等规则 0–255 可调，每帧整体上移一格（规则 30 / 110 值得单独看） |
| 7 | 兰顿蚂蚁 | 两行规则（白右转黑左转）自发筑出「高速路」，顺手把状态数目推广到 N |
| 8 | 沙堆的自组织临界 | 阿贝尔沙堆：≥4 就向四邻各散 1 粒，环形队列迭代到不动点；实时统计雪崩大小的幂律分布 |
| 9 | 伊辛模型相变 | Metropolis 采样，`ΔE = 2sΣ邻居`，低温长磁畴 / 高温顺磁，实时画磁化强度 |
| 10 | 反应扩散图灵斑图 | Gray-Scott：`A + 2B → 3B` 与 B 的衰变，`f`/`k` 扫过参数区间就是斑点、条纹、迷宫 |
| 11 | 黏菌网络 | 三重感知（前 / 左前 / 右前）+ 迹线正反馈 + 扩散蒸发，网络是自己长出来的「最短路径」 |
| 12 | 扩散限制凝聚 | 随机行走直到贴上已有簇，按到中心的半径着色 —— 分形维数约 1.71 |

**天体与力学**

| # | demo | 用到的东西 |
| --- | --- | --- |
| 13 | 螺旋星系 | 密度波理论：椭圆长轴按 `k·ln a` 转动、角速度 `ω ∝ a^-1.5`，两条旋臂是椭圆族的包络 |
| 14 | N 体引力 | O(n²) 两两引力 + 软化长度防奇点 + 每帧 3 个子步；能看到引力弹弓把星体甩出去 |
| 15 | 双摆混沌 | RK4 固定步长 1/480s 积分 + 轨迹；初始条件差 0.001 rad 会在一分钟内分道扬镳 |
| 16 | 洛伦兹吸引子 | RK4 积分 `σ=10, ρ=28, β=8/3`，基准点**固定**在吸引子几何中心 `(0,0,25)` 而非轨迹头，否则画着画着视角会自己乱转 |
| 17 | 时空网格 | 网格下陷深度 ∝ `Σ m/(r+ε)`，天体在势阱里绕行；不是严格测地线，但「质量弯时空」这层意思到位 |
| 18 | 弹簧布料 | Verlet 积分 + 每帧 4 次距离约束迭代，线色反映拉伸量 |

**几何与图案**

| # | demo | 用到的东西 |
| --- | --- | --- |
| 19 | 万花筒 | n 扇区 × 镜像共 2n 重对称，笔画历史可撤销；进页面自动种一笔，不用先手动画 |
| 20 | 克拉尼图形 | 方板模态 `|cos nπu·cos mπv − cos mπu·cos nπv|` 的零线，沙粒沿 `−∇|f|` 走并堆在节线上 |
| 21 | 沃罗诺伊图 | 逐像素取最近 / 次近站点距离，用 `F2 − F1` 描出边界，色相走 `HSV6` 色轮；低分辨率缓冲后放大 |
| 22 | 林登迈尔系统 | 字符串重写 + 龟形绘图，5 组规则（含随机花括号语法）；自适应缩放，逐帧只画新增段所以能看着它长 |
| 23 | 弦艺术 | 圆周上按 `i → i·k mod n` 连线，6 个色相桶分批 stroke；换 k 就换一张图 |
| 24 | 李萨如图形 | 正交简谐振动 `x = A·cos(fx·t + φ)`, `y = B·cos(fy·t)`，频率比决定闭合曲线形状，相位当色相 |
| 25 | 超公式曲面 | Gielis 公式 `r = (|cos(mθ/4)|ⁿ² + |sin(mθ/4)|ⁿ³)^(−1/n¹)` 两个方向各套一次再相乘，点云 + 手写透视 |

**粒子与渲染**

| # | demo | 用到的东西 |
| --- | --- | --- |
| 26 | 粒子文字 | 离屏 canvas 点阵采样 + 弹簧回归 + 鼠标排斥；**弹簧增益必须按「每帧」给（< 4.3）**，写成 `×dt×60` 会两三帧内发散到画布外 |
| 27 | 3D 点云环面结 | 手写透视 `fov / (fov + z·scale)`，(2,3) 环面结绕两圈 |
| 28 | 萤火虫同步 | Mirollo–Strogatz 脉冲耦合振荡器，实时显示序参量（从乱到齐） |
| 29 | 鸟群 Boids | Reynolds 三条规则（分离 / 对齐 / 聚合），5 个色相桶分桶收集线段再一次性 stroke |
| 30 | 分形山脉 | 中点位移 + 首尾同值保证左右无缝 + 视差滚动 + 星空；`closePath` 后填充山体轮廓 |

**数值与优化**

| # | demo | 用到的东西 |
| --- | --- | --- |
| 31 | 曼德博集合 | 逐帧渲染 7 行的渐进渲染 + 平滑着色（`n + 1 - log₂(log|z|)`），点左侧 1/8 处缩回 |
| 32 | 模拟退火解 TSP | Metropolis 接受准则 + 2-opt 反转（长度变化恰好等于 delta），温度线性下降，实时显示当前路径长度 |

> 假 canvas 也能跑：`tests/unit/creative-demos.test.mjs` 用一个几十行的 2D context stub
> （按真实 API 面补全了 `closePath` / `ellipse` / `quadraticCurveTo` 等；凡逐像素的 demo
> 都会 `createElement('canvas')` 拿离屏缓冲，stub 里也已给到）
> 把 32 个 demo 各真跑 20 帧 + resize + 全套指针事件 + 参数 + 动作，另断言 `DEMO_GROUPS` 恰好铺满 `DEMOS`。
> 这类断言的价值在于：逐帧数值循环里写错一个下标，lint 和 tsc 都看不出来。

#### 星际轨道的数据来自 Python（`scripts/orbit-data.py`）

前端 canvas 里**一行天体力学都没有** —— 原来那套「看得清但假」的 `aPx` / `periodS` / `phase`
已经换成由脚本算出的真实数据，职责划得很清：

| 谁 | 负责什么 |
| --- | --- |
| Python（`scripts/orbit-data.py`，**零第三方依赖**，只用标准库） | 用 JPL《Keplerian Elements for Approximate Positions of the Major Planets》的 J2000.0 要素 + 每儒略世纪变化率外推到目标历元；解开普勒方程 `M = E - e·sinE`；做三维旋转得到日心黄道坐标；用活力公式算真实速度 |
| 前端（三端各自的 `OrbitLab`） | 径向压缩（比例模式）、视角投影（绕 x 轴转倾角）、按时间插值取当前位置、配色与交互 |

```bash
python3 scripts/orbit-data.py                 # 默认历元 2026-10-01，写 4 个文件
python3 scripts/orbit-data.py 2030-01-01      # 指定历元
python3 scripts/orbit-data.py --samples 240   # 采样点数（默认 180）
```

产物：

| 文件 | 用途 |
| --- | --- |
| `data/orbital-elements.json` | 权威数据（可单独检视 / 复用），约 86 KB |
| `src/pages/OrbitLab/orbitData.js` | React 主应用 `import` |
| `micro-apps/vue-app/src/data/orbit.js` | Vue 子应用 `import` |
| `micro-apps/angular-app/src/data/orbit.ts` | Angular 子应用（带 `OrbitBody` / `OrbitData` 类型声明） |

脚本跑完会顺手打一张核对表，可直接与天文年历对照（历元 2026-10-01 实测）：

```text
行星           a(AU)          e     i(°)       P(年)     近日(AU)     远日(AU)    v近日(km/s)
水星        0.387099   0.205641    7.003      0.241     0.3075     0.4667        58.98
金星        0.723337   0.006766    3.394      0.615     0.7184     0.7282        35.26
地球        1.000004   0.016699   -0.003      1.000     0.9833     1.0167        30.29
火星        1.523715   0.093415    1.848      1.881     1.3814     1.6661        26.50
木星        5.202856   0.048351    1.304     11.863     4.9513     5.4544        13.71
土星        9.536341   0.053725    2.487     29.448     9.0240    10.0487        10.18
天王星      19.188640   0.047246    0.772     84.018    18.2821    20.0952         7.13
海王星      30.069993   0.008604    1.770    164.790    29.8113    30.3287         5.48
```

> **采样点为什么按平均近点角均匀**：`M = M₀ + 2πt/P`，M 与时间成正比，
> 所以按 M 均匀采样 == 按时间均匀采样。前端只要按 `frac(t/P)` 取下标再做一次线性插值就能连续播放，
> 不必自己解 M → E。180 点的弦高误差在屏幕上小于 0.04px（最坏情况水星近日点附近）。

页面里顺带演示的三个真实结论：

* **比例模式是必需的**：切到 1:1 线性，海王星 30.07 AU 撑满画布时水星只有 3.5px，
  直接埋进太阳光晕 —— 这就是「真实比例下地球只有一个像素」，天文插图几乎都偷偷做过压缩。
  所以给了 真实比例 / 平方根 / 对数 三档径向压缩并列对照。
* **近日点更快**：面板里的瞬时速度是活的（对采样点做数值微分，间隔恒为 `P/180` 天）。
  水星在 58.98 ~ 38.73 km/s 之间摆动，差 52%。
* **轨道倾角是真的**：把视角拉到 80° 能看出八条轨道不共面 —— 水星偏 7.0°、金星 3.4°，
  地球在黄道面内（0°）。这也是首次把三维 `z` 分量真正用起来的地方。

> **高频数据不进框架渲染循环**（三端三种做法，正好横向对照）：
> React 版把日心距 / 速度 / 区段 / 时钟由 rAF **直写 DOM**；
> Vue 版用普通变量 `simDays` 推进画布，面板快照按 ~8Hz 回写 `ref`（否则 Element Plus 控件会被 60fps 重渲染）；
> Angular 版同理，按 ~8Hz `set` 信号。三者画布都是 60fps，reconciliation 都是 0 次/秒。
>
> **画布自适应**：三种比例模式下都按画布尺寸算缩放比
> `(min(w,h)/2 - 34) / 最外圈压缩半径`，所以最外层椭圆永远满幅且不会被上下切平。

### 组件对比中心

| 路由                      | 页面                | 入口文件                                                                     | 说明                              |
| ----------------------- | ----------------- | ------------------------------------------------------------------------ | ------------------------------- |
| `/antd`                 | Ant Design 组件库    | [AntdDemo](src/pages/AntdDemo)                                           | React 侧组件展示                     |
| `/vue-components`       | Vue 组件库 (.vue)    | [VueComponents.vue](src/pages/VueComponents/VueComponents.vue)           | Vue 3 SFC + Element Plus        |
| `/angular-components`   | Angular 组件库 (.ts) | [AngularComponents.ts](src/pages/AngularComponents/AngularComponents.ts) | Angular 22 Standalone + Signals |
| `/style-showcase`       | 样式总对比             | [StyleShowcase.vue](src/pages/StyleShowcase/StyleShowcase.vue)           | Vue 3 SFC 样式展示                  |
| `/compare-parent-child` | 父子组件传值            | [Compare/ParentChild](src/pages/Compare/ParentChild)                     | props vs defineProps            |
| `/compare-two-way`      | 双向绑定              | [Compare/TwoWay](src/pages/Compare/TwoWay)                               | useState vs v-model             |
| `/compare-provide`      | 跨层传值              | [Compare/Provide](src/pages/Compare/Provide)                             | Context vs provide/inject       |
| `/compare-state`        | 全局状态共享            | [Compare/State](src/pages/Compare/State)                                 | Context vs reactive             |
| `/compare-slot`         | 插槽 / Children 分发  | [Compare/Slot](src/pages/Compare/Slot)                                   | children vs slot                |
| `/compare-ref`          | Ref / DOM 操作      | [Compare/Ref](src/pages/Compare/Ref)                                     | useRef vs ref                   |

***

## 组件对比中心

### 设计理念

每个对比案例使用统一的 [CompareLayout](src/utils/CompareLayout.jsx) 双栏容器：

```
┌─────────────────────────────────────────────────┐
│  案例标题 + 一句话描述 + 标签                      │
├──────────────────────┬──────────────────────────┤
│  A React · Ant Design│  V Vue 3 · Element Plus   │
│  （React 组件演示）   │  （Vue SFC 演示）          │
├──────────────────────┴──────────────────────────┤
│  原理对比表（对比点 | React 方案 | Vue 方案）      │
├──────────────────────────────────────────────────┤
│  核心代码片段（React 代码 | Vue 代码）             │
└──────────────────────────────────────────────────┘
```

### 6 个对比案例

#### 1. 父子组件传值 (`/compare-parent-child`)

* **React**：`props` 单向数据流 + 回调函数 `onAdd` 子→父传值

* **Vue**：`defineProps` + `defineEmits`，模板 `@add` 监听

* 示例：Todo List 待办列表（添加 / 删除）

#### 2. 双向绑定 (`/compare-two-way`)

* **React**：`useState` + `onChange` 手动同步（受控组件）

* **Vue**：`v-model` 语法糖 = `:value` + `@input`，自定义组件用 `v-model:xxx`

* 示例：计数器 + 表单输入

#### 3. 跨层传值 (`/compare-provide`)

* **React**：`createContext` + `useContext`，Provider 包裹消费者

* **Vue**：`provide` / `inject`，祖先组件 provide 后代任意层级 inject

* 示例：主题色跨 3 层组件传递

#### 4. 全局状态共享 (`/compare-state`)

* **React**：`Context` + `useReducer` 状态提升

* **Vue**：`reactive` / `ref` 响应式对象，或 Pinia store

* 示例：购物车（添加商品 / 数量增减 / 总价计算）

#### 5. 插槽 / Children 分发 (`/compare-slot`)

* **React**：`props.children` + render props 模式

* **Vue**：`<slot>` 默认插槽 / `<slot name="x">` 命名插槽 / `v-slot:default="{ item }"` 作用域插槽

* 示例：卡片容器（默认插槽）+ 页面布局（命名插槽）+ 数据列表（作用域插槽）

#### 6. Ref / DOM 操作 (`/compare-ref`)

* **React**：`useRef` 挂载到 DOM 元素，`ref.current` 访问

* **Vue**：`ref` 绑定 + `defineExpose` 暴露子组件方法，`template ref` 访问

* 示例：视频播放器（播放 / 暂停 / 进度控制 / 全屏）

***

## 核心能力

### 1. 登录与路由守卫

* [AuthContext](src/contexts/AuthContext.jsx)：React Context + localStorage 持久化，`useAuth()` 提供 `login / logout / user / isAuthenticated`

* [App.jsx](src/App.jsx)：`<RequireAuth>` 包裹受保护路由，未登录重定向 `/login`

* [Login](src/pages/Login)：星际玻璃态登录卡片 + 星空粒子 + 飞船跃迁动画

### 2. 365 周天星辰大阵（首页）

* [StarArray.jsx](src/components/StarArray/StarArray.jsx) + [StarArray.scss](src/components/StarArray/StarArray.scss)

* **365 颗真实星辰**：每颗对应实际恒星名，点击弹详情面板

* **五重同心环互锁防御**：5 层圆环反向交错旋转 + 扫描光带

* **环内流动动画** + **径向跨环脉动**

### 3. SVG 图表组件库（12 个可共用组件）

零外部依赖，纯 React + 原生 SVG，所有 `var()` 带 fallback，复制到其他项目可直接使用。

| 类型   | 组件                                             | 说明                                 |
| ---- | ---------------------------------------------- | ---------------------------------- |
| 通用容器 | [shared.jsx](src/components/Charts/shared.jsx) | ChartCard / Tooltip / LegendList 等 |
| 基础图表 | Line / Bar / Pie / Gauge / Radar               | 折线 / 柱状 / 饼图 / 仪表盘 / 雷达            |
| 多维图表 | MultiLine / MultiBar / StackedBar / MultiPie   | 多系列折线 / 分组柱状 / 堆叠柱状 / 多组饼图         |
| 钻取图表 | DrilledBar / NestedPie                         | 二级柱状钻取 / 二级饼图钻取                    |
| 切换图表 | SwitchableChart                                | 一键切换图表类型                           |

**统一出口**：[Charts/index.js](src/components/Charts/index.js)

### 4. 五大主流功能页面

* **命令面板**（`/command-palette`）：⌘K / Ctrl+K 全局搜索式命令面板

* **主题切换**（`/theme`）：CSS 变量多主题实时预览

* **通知中心**（`/notify`）：Toast / 分类通知 / 未读数量

* **高级表格**（`/data-table`）：筛选、排序、分页、固定列、行选择

* **图表演示**（`/charts`）：12 种图表集中演示 + loading 骨架态

### 5. 其他原生化能力

* **语音助手**：在线 Web Speech API + 离线 Whisper 双引擎

* **二维码扫码**：摄像头实时 + 图片上传

* **iframe 嵌套预览**：dev server `/__frame-check` 探测 X-Frame-Options / CSP

* **AI Agent**：自然语言操控页面 DOM（NLP 规则 + DOM 执行层）

* **JSON 驱动表单**：`antd-form-builder` 配置化表单

### 6. 对话助手 ChatBot（`/chatbot`）

一套可独立复用的 AI 流式对话能力，位于 [src/components/ChatBot](src/components/ChatBot)：

* **流式渲染**：逐行 JSON 协议（兼容标准 SSE），状态帧驱动进度条，`stop` 帧作为权威正文收口
* **四类卡片**：列表 / 数据表 / 任务表 / 折线图，按 `contentType` 自动分发；表格可切图表并导出 CSV
* **历史会话**：分页列表、点击回读、删除、清空；另含赞踩、复制、重新生成、停止生成
* **可注入后端**：`createHttpApi`（真实接口）与 `createMockApi`（离线演示）同签名，可无缝替换
* **性能**：上下文按变化频率拆分 + 全链路 `React.memo`，流式期间只重绘正在生成的那一条气泡

> 📖 完整文档（协议 / 卡片格式 / 全部 API / 常见问题）：[ChatBot/README.md](src/components/ChatBot/README.md)

### 7. 对话分享 QASharing（`/share`）

把「一段 AI 对话」变成可随手转发的只读落地页，位于 [src/components/ChatBot/sharing](src/components/ChatBot/sharing)：

* **只读落地页**：`SharedConversationView` 只做「取数据 → 只读渲染 → 给一个续写入口」，无 SSE / 输入框 / 赞踩
* **可注入请求**：`request` / `api` / `flag` / `transform` 全部外置，另有零依赖 fetch 兜底；`userId` 可选，**匿名可访问**
* **卡片可插拔**：`renderers` 注入富卡片，未注册的 `contentType` 退化成 Markdown（不会崩）；可选 `createSharedRenderers()` 预设复用本项目四类只读卡片
* **续写回流**：点击「继续追问」触发 `onContinue(userShareId, { sessionId })`，主聊天页据此 `setContinuedId` 接上下文
* **可组合**：只要逻辑可用 `useShareConversation`，要自定义布局可用 `ConversationList / ConversationItem / MessageBubble`

> 📖 完整文档（全部 props / 数据结构 / 接口契约 / 迁移清单 / 6 个已修缺陷）：[sharing/README.md](src/components/ChatBot/sharing/README.md)

### 8. 组件工具箱 Kit（`/kit`）

从两个本地存量项目（旧移动端：Dva + antd-mobile；旧平板端：Ant Design Pro 血统）里**筛选**出的通用能力，去掉业务耦合后重写为 React 19 + antd 5 组件，位于 [src/components/Kit](src/components/Kit)：

* **18 个组件 + 4 个 Hook + 1 组纯函数工具**，分三组：
  * 移动交互 —— 电子签名（Canvas 手写）、下拉刷新、触底加载、可拖拽悬浮球、拖拽排序、超宽跑马灯
  * 数据展示 —— 多行文本省略、指标卡（涨红跌绿）、倒计时、通知面板、迷你图表 5 件套（面积/柱状/进度条/水波纹/时间趋势）
  * 表单控件 —— 标签输入、异步选择器、时段录入（含重叠校验）
* **顺带修掉的原实现缺陷**：图表容器按数据有无渲染导致「永远画不出来」、倒计时自减在后台标签页累积漂移、导出签名透明底变黑、`useEffect` 缺依赖数组导致重复测量、拖拽库（`react-sortable-hoc`）与 React 19 不兼容
* **选型台账**：什么值得搬、什么该由 antd 5 内置能力替代（Watermark / Descriptions / Result / Collapse 等）、什么是纯业务不该搬，逐条记录理由
* **图表用 ECharts 6 重写**：原项目图表基于 AntV G2 2.x + `g2-plugin-slider` + `g-cloud`，迁移后外部依赖更少
* **可整目录复用**：零业务耦合（无接口 / redux / i18n），样式全部走 `--c-*` 且带 fallback

> 📖 完整文档（调研清单 / 选型台账 / 全部组件 API / 迁移基线 / 去敏说明）：[Kit/README.md](src/components/Kit/README.md)

### 9. 组件工坊 Studio（`/studio`）

从本地 `Front-End` 目录下 **80+ 存量项目**里普查筛选、去业务化、零依赖重写的可复用组件集合，位于 [src/components/Studio](src/components/Studio)，演示页按**左侧 Menu 分类 + 右侧 Tabs 组件**组织：

* **24 个组件，10 个能力分组**：
  * 可视化大屏 —— 扫描式空态、无缝滚动榜单、可编排看板（碰撞检测）、断轴柱状图（框选折叠区间）、数据驱动区域图（分层打点）、大屏自适应表格（拖拽列宽/行高 + 跑马灯）
  * 规则与编排 —— 可视化条件编排（AND/OR 递归树）、结构化对象 diff（非文本 diff）
  * 图像与标注 —— 图像标注与缩放平移（归一化锚点，缩放后不漂移）
  * 表单与树 —— schema 驱动动态表单、层级组织树（可检索）
  * 报告与溯源 —— 安全扫描报告卡片（严重度分布 + 明细）
  * 导航与多标签 —— 锚点滚动导航（rAF 平滑滚动）、多标签页工作区（可关闭/新建）
  * 表格增强 —— 关键词高亮、树表（祖先保留搜索）、行内编辑表格
  * 自由拖拽布局 —— 卡片百分比定位、拖拽移动 + 拖角缩放（轻量低代码仪表盘基座）
  * 可视化交互 —— Canvas 仪表盘（零依赖缓动）、3D 卡片轮播（手势方向判定）、帧序列播放器
  * 工具 —— 右键菜单、错误边界、全屏容器（useFullscreen Hook）
* **选型台账**：纯上游开源模板（ant-design-pro / vue-element-admin / react-admin 等约 19 个）不再「不移植」，已单独收入口令「开源模板库」模块展示（见 §10）；Vue / 原生壳 / 后端项目判「借鉴思路重写」；仅重写真正通用的能力
* **React 19 兼容重写**：ref 不混进 hook 返回对象、不在 effect 里同步 setState、老拖拽/图表库全部零依赖替换
* **全链路去敏**：组件不认识任何业务字段，演示数据全为中性虚构占位，无接口 / token / 品牌 / 组织名

> 📖 完整文档（调研台账 / 分组清单 / 迁移基线 / 去敏说明）：[Studio/README.md](src/components/Studio/README.md)

***

### 10. 开源模板库 Templates（`/templates`）

从本地 `Front-End` 归档中识别出的 **纯上游开源模板**（此前在 Studio 普查中判为 D 类、未做移植），统一收入本模块作为可浏览的**元信息卡片库**，位于 [src/components/Templates](src/components/Templates)，演示页 `[TemplatesDemo]`：

* **19 个模板，按技术栈分 5 组**（顶部 Segmented 可切换过滤）：
  * **React（7）** —— Ant Design Pro、antd-admin、react (duxianwei520)、react-admin (yezihaohao)、react-admin-master (z-9527)、react-xs-admin、react-boilerplate
  * **Vue（9）** —— vue-element-admin、vue-typescript-admin-template、vue-cli-pc（基座）、cemao-pc / erp-cm-admin / erp-supervise / web-carpool / webpool（同基座衍生）、asunrabbit（Vite Vue-TS）
  * **移动端（1）** —— MobVue
  * **组件库 · 工具（2）** —— Element Plus、PDF.js
* **每张卡片**含：框架标签、分类、简介、能力点、技术标签、上游仓库链接（公开项目可一键溯源；本地派生/无独立仓库的标注「开源模板（本地）」或「同基座衍生（本地）」）
* **全链路去敏**：仅收录名称 / 技术栈 / 能力点等公开元信息，不含任何内部代码、接口或敏感数据；模板本身均为公开上游开源项目

***

### 11. 小功能集 Utils（`/utils`）

从存量项目里按**出现频次**筛出的高频小工具（此前两轮普查都漏掉的「小功能」），位于 [src/components/Utils](src/components/Utils)，全部零依赖、去业务化：

* **`utils.js` —— 50+ 纯函数**（不依赖 React / DOM，可直接 node 跑断言）
  * 时间 —— `formatDate` / `formatRelativeTime` / `diffDays` / `toDate`（兼容秒级与毫秒级时间戳）
  * 频率控制 —— `debounce` / `throttle`（带 cancel/flush）、`sleep`、`retry`（异步重试）
  * 格式化脱敏 —— `formatThousands` / `formatFileSize` / `formatPercent` / `mask`（手机号打码）
  * 数组对象 —— `arrayToObject` / `groupBy` / `unique` / `sortBy` / `flatten` / `deepClone` / `deepMerge` / `isEmpty` / `pick` / `omit` / `safeJsonParse`
  * 树结构 —— `treeToArray` / `arrayToTree` / `findTreeNode`
  * URL / 存储 / 环境 —— `parseQuery` / `stringifyQuery`、带过期时间的 `setStorage`、UA 判断
  * 导出 —— `exportCsv`（带 BOM，Excel 中文不乱码）/ `downloadBlob` / `copyText`
* **`hooks.js` —— 20 个 Hook**：`useDebounce` / `useThrottle` / `useDebouncedCallback` / `useLocalStorage` / `useSessionStorage` / `useCopy` / `useWatermark` / `useTitle` / `useOnline` / `useMediaQuery` / `useClickOutside` / `useKeyPress` / `useInterval` / `useTimeout` / `useSize` / `useHover` / `useScrollPosition` / `useUnmount` / `useToggle` / `useCounter`
* **水印取材于存量项目**（`useWatermark` 在 4 个存量项目中出现）：canvas 平铺生成 + **MutationObserver 防删除**，节点被删或样式被改会自动恢复
* **遵循本项目 React 19 约束**：ref 由调用方创建后传入 hook、不在 effect 里同步 setState、定时器统一清理

***

### 12. React 核心 API 与 19 新特性（`/react-hooks`）

[ReactHooksDemo](src/pages/ReactHooksDemo) —— 把「Context 跨层传值」和「渲染性能」这两个最容易讲糊的话题做成**可动手复现**的演示页：每个结论都配渲染计数徽标和「使用方法」代码块，结论可以自己复现，而不是背文档。

页面分三个分区（顶部 Tabs）：

**① 四件套综合案例** —— 一个「主题色 + 待办清单」，三层组件树：

* `createContext` 建通道（[todoContext.js](src/pages/ReactHooksDemo/todoContext.js)，模块顶层创建、不 export）
* `useContext` 跨层消费：第 2 层**完全不接 props**，证明中间层不必为数据「修管道」
* `useMemo` 缓存注入 Context 的 value 对象与派生数据（`stats` / `visible`）
* `useCallback` 稳定增删改查回调，让 memo 子组件真正生效
* 第 2 层用 `memo` 包裹且不消费 Context —— 直观演示「**memo 挡得住 props，挡不住 Context**」

**② 逐个 API 讲解** —— `createContext` / `useContext` / `useMemo` / `useCallback` 各一节：使用方法代码 + 可交互演示 + 踩坑要点（如 `defaultValue` 不是初始值、别在组件内部创建 Context）。后两节用 memo 子组件的**渲染计数**做对照实验：一键切换「用 / 不用」，父组件重渲染时子组件会不会被连累，一目了然。

**③ React 19 新特性** —— 10 张卡片，全部可在浏览器里直接验证：

| 特性 | 演示内容 |
| --- | --- |
| `useOptimistic` | 乐观点赞：先 +1 上屏，约 800ms 后被真实结果覆盖 |
| `useActionState` | 表单 action 一次接管 pending / 结果 / 校验 |
| `use` | 读取 Promise（配合 Suspense），唯一允许条件调用的 Hook |
| `useId` | 生成稳定唯一 id，正确关联 label ↔ input |
| `useTransition` | 6000 条筛选可被打断，输入框始终跟手 |
| `useDeferredValue` | 让慢渲染滞后于输入，实时对照「输入值 / 延迟值」 |
| `useSyncExternalStore` | 订阅浏览器网络状态（online / offline） |
| `useEffectEvent` | 在 effect 里读最新值，却不重新订阅 |
| `ref as prop` | 函数组件直接接收 ref，`forwardRef` 退休 |

* **组件拆分**：`todoContext.js`（Context + Hook，纯 JS）/ `TodoProvider.jsx`（只导出组件）/ `ContextCase.jsx` / `ApiBasics.jsx` / `NewFeatures.jsx` / `CodeBlock.jsx` / `RenderBadge.jsx`
* **渲染计数刻意不用 state**：`RenderBadge` 用 ref + effect 直接写 DOM，避免「计数把自己再渲染一次」污染观测结果
* **顺带修掉一个反模式**：`useEffectEvent` 的日志改走异步回调 —— 在 effect 同步阶段 setState 会触发级联渲染，本项目 lint 直接判 error

***

### 13. 测试与质量保障

五层验证，成本从低到高，覆盖不同层面：

| 层 | 命令 | 覆盖 |
| --- | --- | --- |
| ① 单元测试 | `npm test` | **492 个断言 / 28 个测试文件**，零依赖 node runner（`scripts/run-tests.mjs` + `tests/unit/*.test.mjs`），覆盖 Utils 纯函数、Kit 工具、ChatBot 流式协议、分享协议、i18n 十语种治理、看板关联与词典、changelog 不变量、创意 demo 真跑、状态机、性能实验室、浏览器能力探测 |
| ② SSR 渲染冒烟 | `npm run test:ssr` | 用 Vite 的 SSR 管线把页面真实渲染一遍（模块加载 + 组件树 + 关键内容断言），专抓 `vite build` 只做静态编译的盲区 |
| ③ 应用内测试中心 | 访问 `/test-center` | 浏览器侧断言：模块导出完整性、`exportCsv` / storage / debounce 计时、路由注册等 node 覆盖不到的部分 |
| ④ 浏览器冒烟 | `npm run test:browser` | **全部路由**逐页真实访问（从 `src/App.jsx` 自动解析，新增页面无需改脚本），收集 console error 与未捕获异常；CDP 驱动本机 headless Chrome，零新依赖（Node 内置 WebSocket）。需先 `npm run dev` |
| ⑤ E2E | `npm run test:e2e` | Python + Playwright 真实浏览器交互测试（需额外 pip 安装） |

* **SSR 冒烟**（`scripts/ssr-smoke.mjs`）补的正是 build 的盲区：build 只做静态编译，跑不出 Hook 误用、Context 缺失、SSR 期误用浏览器 API 这类运行时问题；新增页面时在 `targets` 里追加一行即可

* **浏览器冒烟**（`scripts/browser-smoke.mjs`）再补 SSR 的盲区：SSR 没有 `window` / `document`，effect 与浏览器 API 全跳过，抓不到「组件挂载后才炸」的问题。它从 `src/App.jsx` **自动解析路由**（新增页面无需改脚本），逐页断言主内容区真的渲染出内容（取 `main[role="main"]` 而非整页，避免被侧边导航文本"假通过"）

* **不引入 vitest / jest**：纯函数模块本就零依赖，直接用 node 断言更快（470ms）且零安装成本
* 单测文件约定：`tests/unit/<模块>.test.mjs`，`default` 导出 `[用例名, async fn][]`；断言用 `tests/unit/harness.mjs`
* 只跑某个模块：`node scripts/run-tests.mjs utils`

***

## 项目结构

```
vite-react-demo/
├── scripts/
│   ├── test-whisper.mjs              # Whisper 语音识别链路验证脚本
│   ├── run-tests.mjs                 # 零依赖单元测试 runner（npm test）
│   ├── ssr-smoke.mjs                 # SSR 渲染冒烟（npm run test:ssr）
│   ├── browser-smoke.mjs             # 浏览器逐页冒烟（npm run test:browser，CDP 驱动、零依赖）
│   ├── orbit-data.py                 # 星际轨道的真实轨道数据生成器（零第三方依赖，stdlib only）
│   ├── qiankun-diag.mjs              # 三服务探活 + 宿主页容器渲染文本
│   └── subapp-views-diag.mjs         # 逐个点开子应用全部路由，双重断言 console error + is-active
├── data/
│   └── orbital-elements.json         # ↑ 脚本产出的权威数据（三端数据模块也由它生成）
├── packages/@myorg/                  # 12 个可发布的独立 npm 包（6 React + 6 Vue，一一对应）
│   ├── react-styles-reset/           # ① 设计 token + 全局 reset（零依赖）
│   ├── react-core-hooks/             # ② AuthProvider / useWebQrScanner / useWhisperRecorder
│   ├── react-ui-basic/               # ③ Theme / Notification / CommandPalette / DataTable / StarArray
│   ├── react-media-tools/            # ④ QrScanBtn / VoiceInput
│   ├── react-admin-shell/            # ⑤ AdminLayout / GlobalAgent / TestCenter
│   ├── react-svg-charts/             # ⑥ 12 个纯 SVG 零依赖图表
│   ├── vue-styles-reset/             # ①' 设计 token + 全局 reset（Vue 版，零依赖）
│   ├── vue-core-composables/         # ②' createAuth / useAuth / useWhisperRecorder / openQrScanner
│   ├── vue-ui-basic/                 # ③' Theme / Notification / CommandPalette / DataTable / StarArray
│   ├── vue-media-tools/              # ④' QrScanBtn / VoiceInput（在线/离线双引擎）
│   ├── vue-admin-shell/              # ⑤' AdminLayout / GlobalAgent / TestCenter / UniversalPageAgent
│   └── vue-svg-charts/               # ⑥' 12 个纯 SVG 零依赖图表（Vue 版）
├── public/
│   ├── models/Xenova/whisper-tiny/   # Whisper ONNX 模型
│   └── ort/                          # onnxruntime-web wasm 运行时
├── src/
│   ├── components/
│   │   ├── Charts/                   # 12 个 SVG 图表 + shared 共享层
│   │   ├── VueMenu/
│   │   │   ├── VueMenu.vue           # ★ Vue 3 SFC 侧边栏（Element Plus ElMenu）
│   │   │   └── index.jsx             # 薄挂载桥 wrapper（读取 React Router）
│   │   ├── StarArray/                # 365 周天星辰大阵
│   │   ├── GlobalAgent/              # 全局浮动 Agent
│   │   ├── VoiceInput/               # 语音输入（在线/离线双引擎）
│   │   ├── ChatBot/                  # ★ 流式对话助手（协议/卡片/历史/赞踩，含 README.md）
│   │   │   └── sharing/              # ★ 对话分享只读落地页（QASharing，含 README.md）
│   │   ├── Assistants/               # AI Agent + 语音助手弹窗 + 可拖动快捷键
│   │   ├── Kit/                      # ★ 组件工具箱（移动交互/展示/表单，含 README.md）
│   │   │   ├── interaction/          # 签名板 / 下拉刷新 / 触底加载 / 悬浮球 / 拖拽排序 / 跑马灯
│   │   │   ├── display/              # 省略 / 指标卡 / 倒计时 / 通知面板
│   │   │   │   └── charts/           # 迷你面积 / 柱状 / 进度条 / 水波纹 / 时间趋势
│   │   │   └── form/                 # 标签输入 / 异步选择器 / 时段录入
│   │   ├── Studio/                   # ★ 组件工坊（10 分组 24 组件，含 README.md）
│   │   │   ├── screen/               # 空态 / 滚动榜 / 看板 / 断轴图 / 区域图 / 自适应表格
│   │   │   ├── builder/              # 可视化条件编排 / 结构化对象 diff
│   │   │   ├── media/                # 图像标注与缩放平移
│   │   │   ├── form/                 # schema 动态表单 / 层级组织树
│   │   │   ├── report/               # 安全扫描报告卡片
│   │   │   ├── nav/  table/  layout/  viz/  util/   # 进阶交互/表格/布局/可视化/工具
│   │   ├── Templates/                # ★ 开源模板库（19 个上游开源模板元信息，纯数据模块）
│   │   ├── Utils/                    # ★ 小功能集（50+ 纯函数 + 20 Hook，零依赖）
│   │   │   ├── utils.js              # 纯函数（node 可直跑断言）
│   │   │   └── hooks.js              # React Hooks（ref 由调用方传入）
│   │   └── ...                       # CommandPalette / DataTable / Notification 等
│   ├── contexts/
│   │   ├── AuthContext.jsx           # 登录状态 + 路由守卫
│   │   └── StyleModeContext.jsx      # antd | vue 样式模式切换
│   ├── hooks/                        # useWebQrScanner / useWhisperRecorder
│   ├── layouts/
│   │   ├── Layout.jsx                # 可折叠侧边栏 + Header + 24 路由菜单
│   │   └── Layout.scss              # 三态侧边栏 + 自定义分组分隔 + macOS 滚动条
│   ├── pages/
│   │   ├── Compare/                  # ★ 6 个对比案例（每个含 index.jsx + *.vue demo）
│   │   │   ├── ParentChild/          # 父子组件传值
│   │   │   ├── TwoWay/              # 双向绑定
│   │   │   ├── Provide/             # 跨层传值
│   │   │   ├── State/               # 全局状态共享
│   │   │   ├── Slot/                # 插槽分发
│   │   │   └── Ref/                 # Ref/DOM 操作
│   │   ├── VueComponents/
│   │   │   └── VueComponents.vue     # ★ Vue 3 SFC 组件展示页
│   │   ├── StyleShowcase/
│   │   │   └── StyleShowcase.vue     # ★ Vue 3 SFC 样式对比页
│   │   ├── AngularComponents/
│   │   │   └── AngularComponents.ts  # ★ Angular 22 Standalone 组件展示页
│   │   ├── ReactHooksDemo/           # ★ Context 四件套 + React 19 新特性（带渲染计数）
│   │   └── ...                       # Home / Login / AntdDemo / Charts 等
│   ├── utils/
│   │   ├── mountVueBridge.jsx        # ★ React→Vue 挂载桥 HOC
│   │   ├── mountAngularBridge.jsx    # ★ React→Angular 挂载桥 HOC（含 loading/error）
│   │   ├── CompareLayout.jsx         # 双栏对比页容器
│   │   └── CompareLayout.scss
│   ├── App.jsx                       # 路由表 + RequireAuth 守卫
│   ├── main.jsx                      # 入口：BrowserRouter + AntD React19 补丁
│   └── index.scss / App.scss
├── tests/
│   ├── test_pages.py                 # Playwright E2E（24 路由覆盖）
│   └── requirements.txt
├── vite.config.js                    # React + Vue + Angular 三插件 + 自定义中间件
├── tsconfig.json / tsconfig.app.json  # Angular 编译配置
├── eslint.config.js                  # 忽略 .vue / .ts / dist 产物
└── package.json                     # v3.1.0 · workspaces + 6 包构建脚本
```

***

## npm 脚本

| 命令                         | 说明                                 |
| -------------------------- | ---------------------------------- |
| `npm run dev`              | 启动 Vite 开发服务器（默认 :5173）            |
| `npm run build`            | 生产构建（产物到 `dist/`）                  |
| `npm run preview`          | 预览生产构建                             |
| `npm run lint`             | ESLint 代码检查                        |
| `npm test`                 | 零依赖单元测试（492 断言 / 28 文件）           |
| `npm run test:ssr`         | SSR 渲染冒烟（页面真实渲染 + 内容断言）           |
| `npm run test:browser`     | 浏览器逐页冒烟（自动解析全部路由，抓 console error）       |
| `npm run test:e2e`         | Playwright E2E 测试（自动启动 dev server） |
| `npm run test:whisper`     | Whisper 语音识别链路验证                   |
| `npm run pkg:all:build`    | 一键构建全部 12 个独立 npm 包（6 React + 6 Vue）       |
| `npm run pkg:charts:build` | 单独构建 react-svg-charts 包            |
| `npm run pkg:styles:build` | 单独构建 react-styles-reset 包          |
| `npm run pkg:core:build`   | 单独构建 react-core-hooks 包            |
| `npm run pkg:ui:build`     | 单独构建 react-ui-basic 包              |
| `npm run pkg:media:build`  | 单独构建 react-media-tools 包           |
| `npm run pkg:shell:build`  | 单独构建 react-admin-shell 包           |
| `npm run pkg:vue-styles:build` | 单独构建 vue-styles-reset 包        |
| `npm run pkg:vue-core:build`   | 单独构建 vue-core-composables 包      |
| `npm run pkg:vue-ui:build`     | 单独构建 vue-ui-basic 包              |
| `npm run pkg:vue-media:build`  | 单独构建 vue-media-tools 包           |
| `npm run pkg:vue-charts:build` | 单独构建 vue-svg-charts 包           |
| `npm run pkg:vue-shell:build`  | 单独构建 vue-admin-shell 包           |

***

## 独立 npm 包

本项目将可复用组件拆成 12 个独立 npm 包（6 React + 6 Vue，一一对应），打包格式统一：**ESM + CJS 双产物 +** **`style.css`** **+** **`index.d.ts`**，所有 peerDependencies 严格 external。

| 包名                          | dist 大小 | 主要内容                                                          |
| --------------------------- | ------- | ------------------------------------------------------------- |
| `@myorg/react-styles-reset` | 24 KB   | 设计 token + 全局 reset（零依赖）                                      |
| `@myorg/react-core-hooks`   | 1.3 MB  | AuthProvider / useWebQrScanner / useWhisperRecorder           |
| `@myorg/react-ui-basic`     | 164 KB  | Theme / Notification / CommandPalette / DataTable / StarArray |
| `@myorg/react-media-tools`  | 44 KB   | QrScanBtn / VoiceInput                                        |
| `@myorg/react-admin-shell`  | 172 KB  | AdminLayout / GlobalAgent / TestCenter                        |
| `@myorg/react-svg-charts`   | 180 KB  | 12 个纯 SVG 零依赖图表                                               |

> 以上 6 个为 **React** 包。另有 **6 个一一对应的 Vue 3 包**（API 语义对齐，实现为 `<script setup>` SFC + composables），可在纯 Vue 项目中直接 `import`：

| 包名                            | 主要内容（Vue 版）                                                    |
| ----------------------------- | ----------------------------------------------------------------- |
| `@myorg/vue-styles-reset`     | 设计 token + 全局 reset（零依赖）                                        |
| `@myorg/vue-core-composables` | createAuth / useAuth / useWhisperRecorder / openQrScanner / AuthProvider |
| `@myorg/vue-ui-basic`         | Theme / Notification / CommandPalette / DataTable / StarArray       |
| `@myorg/vue-media-tools`      | QrScanBtn / VoiceInput（在线 Web Speech + 离线 Whisper 双引擎）            |
| `@myorg/vue-admin-shell`      | AdminLayout / GlobalAgent / TestCenter / UniversalPageAgent         |
| `@myorg/vue-svg-charts`       | 12 个纯 SVG 零依赖图表（Vue 版）                                        |

### 在其他 React 项目中使用

本仓库同时托管在 **GitHub** 与 **Gitee**，请按需选择：

| 平台 | 仓库地址 | 安装方式 |
| ---- | ---- | ---- |
| GitHub | `https://github.com/demo-owner/vite-react-demo` | `gitpkg` 一键安装（推荐，可直达子目录） |
| Gitee  | `https://gitee.com/demo-owner/vite-react-demo` | 先 clone 主项目，再用 `npm pack` / `npm i file:` 本地安装 |

#### 方案 A：GitHub（gitpkg 一键安装）

```bash
npm install react react-dom
for PKG in react-styles-reset react-core-hooks react-ui-basic react-media-tools react-admin-shell react-svg-charts; do
  npm install @myorg/$PKG@"https://gitpkg.vercel.app/demo-owner/vite-react-demo/packages/@myorg/$PKG?main"
done
```

```js
// main.jsx：按顺序引入样式
import '@myorg/react-styles-reset/style.css'
import '@myorg/react-ui-basic/style.css'
import '@myorg/react-svg-charts/style.css'

// 业务组件
import { ThemeProvider, StarArray, DataTable } from '@myorg/react-ui-basic'
import { LineChart, BarChart, SwitchableChart } from '@myorg/react-svg-charts'
```

#### 方案 B：Gitee（本地构建 tarball 安装）

```bash
# 1) 从 Gitee 克隆主项目
git clone https://gitee.com/demo-owner/vite-react-demo.git
cd vite-react-demo
nvm use 24   # 必须 Node ≥21
npm install

# 2) 构建全部 React 包（产物输出到各 packages/@myorg/react-*/dist）
npm run pkg:all:build-react

# 3) 打包成 .tgz（可选：直接用 file: 路径跳过此步）
npm run pkg:all:pack
# 产物在 dist-local/ 目录下，可直接 copy 到目标项目：
#   npm install ./dist-local/myorg-react-styles-reset-1.0.0.tgz
# 或直接从克隆目录用 file: 路径：
#   npm install /path/to/vite-react-demo/packages/@myorg/react-styles-reset
```

---

### 在其他 Vue 3 项目中使用

每个 React 包都有一一对应的 Vue 3 包，API 语义对齐、实现换成 `<script setup>` SFC + composables。核心能力（Auth / 离线语音 / 扫码 / AI Agent）均可在 Vue 项目中直接引入。

#### 方案 A：GitHub（gitpkg 一键安装）

```bash
npm install vue vue-router
for PKG in vue-styles-reset vue-core-composables vue-ui-basic vue-media-tools vue-admin-shell vue-svg-charts; do
  npm install @myorg/$PKG@"https://gitpkg.vercel.app/demo-owner/vite-react-demo/packages/@myorg/$PKG?main"
done
```

#### 方案 B：Gitee（本地构建 tarball 安装）

```bash
git clone https://gitee.com/demo-owner/vite-react-demo.git
cd vite-react-demo
nvm use 24 && npm install
npm run pkg:all:build-vue     # 构建全部 6 个 Vue 包
# 再 npm install file:/path/to/packages/@myorg/vue-* 即可
```

```js
// main.js：按顺序引入样式（设计 token 需最先引入）
import '@myorg/vue-styles-reset/style.css'
import '@myorg/vue-ui-basic/style.css'
import '@myorg/vue-svg-charts/style.css'
```

```vue
<!-- App.vue：后台外壳 + AI Agent 气泡 + 测试中心 -->
<script setup>
import { AdminLayout, GlobalAgent, TestCenter, UniversalPageAgent } from '@myorg/vue-admin-shell'
import { QrScanBtn, VoiceInput } from '@myorg/vue-media-tools'
import { StarArray } from '@myorg/vue-ui-basic'
</script>

<template>
  <AdminLayout>
    <!-- 业务路由出口（AdminLayout 内部已含 <RouterView/>） -->
  </AdminLayout>

  <!-- 全局浮动 AI 气泡（Ctrl+Shift+A 呼出），内部挂载 UniversalPageAgent -->
  <GlobalAgent />

  <!-- 测试中心：传入用例数组即可批量运行 -->
  <TestCenter :cases="testCases" python-script="..." run-command="pytest" />
</template>
```

```vue
<!-- 扫码 + 语音输入：双引擎（在线 Web Speech / 离线 Whisper） -->
<template>
  <QrScanBtn @scan-success="onScan" />
  <VoiceInput v-model="text" engine="auto" @commit="onChunk" />
</template>
```

> **注意**：`vue-admin-shell` 的 `AdminLayout` / `GlobalAgent` 依赖 `vue-router`（`useRoute` / `useRouter`）与 `@myorg/vue-core-composables` 的 `useAuth`；`UniversalPageAgent` 的离线语音依赖 `@huggingface/transformers` + `onnxruntime-web`（均为可选 peerDependency）。设计 token（`--c-*` / `--glass-*` 等 CSS 变量）来自 `@myorg/vue-styles-reset`，需先行引入。

***

## Vite 自定义插件

[vite.config.js](vite.config.js) 注册了两个自定义插件：

1. **`serveOrtAssets`** — dev 环境直接返回 `public/ort/` 下的 onnxruntime wasm 文件（transformers.js 动态 import 需要）。生产构建时 `public/` 原样复制到 `dist/`，无需此插件。

2. **`embedHelpers`** — 提供 `GET /__frame-check?url=<encoded>` 接口，探测目标站点是否允许 iframe 嵌入（检查 HTTP 状态码 + X-Frame-Options + CSP frame-ancestors），模拟真实 iframe 的 Referer 场景。

***

## 测试体系

### 前端即时测试（`/test-center`）

[TestCenterDemo](src/pages/TestCenterDemo) 内置三类用例：数据完整性校、组件可导入验证（`import()` 动态导入）、路由配置完整性检查。页面内点击「一键运行」即时展示结果。

### Python E2E 自动化测试

[tests/test\_pages.py](tests/test_pages.py) 使用 Playwright 自动化：

```bash
pip install -r tests/requirements.txt
playwright install chromium
npm run test:e2e           # 自动启动 dev server 并跑全部用例
# 或指定已运行 server：BASE_URL=http://localhost:5173 npm run test:e2e
```

* 自动 UI 登录（admin/admin）

* 逐页访问 **24 个路由**并验证关键文本 / DOM 元素

* 代表性交互验证：首页计数器、星辰点击弹详情、命令面板 ⌘K、通知 Toast、测试套件全过

* 输出通过/失败报告，非零退出码便于接 CI

***

## 常见问题

**Q:** **`npm run dev`** **/** **`npm run build`** **报** **`node:util styleText`？**
A: Vite 8 的 rolldown 需要 Node ≥ 21。执行 `nvm use 24` 或安装 Node 21+。

**Q: Vue 页面是怎么在 React 里跑起来的？**
A: 通过 [mountVueBridge.jsx](src/utils/mountVueBridge.jsx) 挂载桥——`createApp(VueComponent, props).use(ElementPlus).mount(domRef)`，在 React 的 `useEffect` 里挂载、`unmount` 时销毁。Vue 页面是真 `.vue` SFC，由 `@vitejs/plugin-vue` 编译。

**Q: Angular 页面是怎么在 React 里跑起来的？**
A: 通过 [mountAngularBridge.jsx](src/utils/mountAngularBridge.jsx) 挂载桥——`createApplication({ providers: [] })` 创建 Angular ApplicationRef，再用 `createComponent(AngularComponent, { environmentInjector, hostElement })` 挂载到 React 提供的 DOM 容器。卸载时 `componentRef.destroy()` + `app.destroy()`。挂载桥内置 loading/error 状态，异步初始化期间显示 spinner，避免空白页。Angular 页面是真 `.ts` Standalone Component，由 `@analogjs/vite-plugin-angular` 做 AOT 编译（生成 `ɵɵdefineComponent` + 模板渲染函数）。

**Q: 为什么 mountAngularBridge 里要先** **`import '@angular/compiler'`**？
A: `createApplication()` 内部会注入 `PlatformLocation` 等 Angular injectable。如果 `@angular/compiler` 未加载，这些 injectable 会在运行时报 `JIT compilation failed`。必须在 `@angular/platform-browser` 之前导入 compiler 模块。

**Q: 为什么 Babel 要排除** **`node_modules`**？
A: `@angular/compiler` 预构建后 >500KB，Babel React Compiler transform 处理大文件会超时，导致 dev server 返回空响应（`ERR_EMPTY_RESPONSE`）。排除 `node_modules` 后只 transform 项目源码，预构建依赖直接由 Vite optimizer 处理。

**Q: Angular 页面首次加载显示空白/加载动画？**
A: 正常现象。Angular 组件挂载是异步的（`createApplication()` 需初始化 Angular 框架），期间挂载桥会显示 spinner + "正在加载 Angular 组件…"。首次访问还需 Vite 编译 `.ts` 文件，可能需 2-3 秒，后续访问有缓存会很快。

**Q: 侧边栏菜单展开后看不到滚动条？**
A: macOS 系统默认"自动基于鼠标或触控板显示滚动条"，不操作时滚动条不可见。[Layout.scss](src/layouts/Layout.scss) 已添加 `scrollbar-width: thin` + `::-webkit-scrollbar` 样式强制显示 6px 宽滚动条。

**Q: 侧边栏的「专题对比案例」分隔标签是怎么做的？**
A: 在 [Layout.jsx](src/layouts/Layout.jsx) 的 navItems 中用一个 disabled 的菜单项 + 自定义 `label`（`<span className="sep-title">`），样式在 [Layout.scss](src/layouts/Layout.scss) 中。Vue 模式下 [VueMenu.vue](src/components/VueMenu/VueMenu.vue) 同样渲染这个分隔标签（`__sep-` 前缀的 key 识别为分隔项）。

**Q: 摄像头/麦克风无法启动？**
A: 确认通过 `localhost` 或 HTTPS 访问，并已授权。

**Q: 离线语音首次加载慢？**
A: Whisper 模型需首次下载并缓存，后续识别在浏览器本地完成。

**Q: 图表组件跨项目使用时样式丢失？**
A: 需在入口 `import '@myorg/react-svg-charts/style.css'`（只需一次）。所有 `var()` 带 fallback，无需定义 CSS 变量。

**Q: 6 个 npm 包和** **`src/components`** **有同名文件是重复吗？**
A: 是。为方便独立发布，packages 目录必须自包含；主项目运行依赖 `src/components/*`，不影响 dev/build。

**Q:** **`packages/@myorg/react-svg-charts`** **与** **`src/components/Charts`** **如何同步？**
A: 主项目运行用 `src/components/Charts`（vite alias 也指向这里）。发布包 src 是复制副本，改动后需 `cp` 再 `npm run pkg:charts:build`。

***

## 版本历史

* **v3.1.0**（2026-08-31）：React + Angular 22 三框架集成，Angular Standalone `.ts` 页面，mountAngularBridge 挂载桥（含 loading/error 状态），侧边栏 macOS 滚动条可见性修复，Vue 模式 `data-ui-mode` CSS 选择器修正；**新增 6 个可发布 Vue 3 npm 包（`@myorg/vue-*` 与 React 包一一对应），支持纯 Vue 项目直接 `import`**

* **v3.0.0**（2026-08-31）：React + Vue 3 双框架集成，6 个对比案例，Vue 文件全部 `.vue` SFC 化，侧边栏分隔优化

* **v2.0.0**（2026-08-30）：可折叠侧边栏布局，工程化修复（eslint 配置、路径修正）

* **v1.0.0**（2026-08-28）：初始版本，16 路由页面，6 个可发布 npm 包，Playwright E2E

