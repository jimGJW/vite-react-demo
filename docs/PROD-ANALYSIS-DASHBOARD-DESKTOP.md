# 大屏看板桌面端 · 项目完整解析

<!-- doc-time-meta -->
> 🕐 生成时间：2026-12-16 ｜ 最后升级修改：2026-12-16（补齐功能清单、真实代码与 function 逐解、原理、复用性）

> 本文对**大屏看板桌面端**做一次完整解析：它是什么、技术栈、目录与路由、核心子系统、数据流、构建矩阵，
> **以及版本比较、三方合并、路径归属、免登录这些关键 function 到底怎么写的、能不能搬到别的项目**。
> 目标是让一个没接触过该仓库的人，读完后能定位到任意功能的代码位置、理解各端之间怎么配合，
> 并能把里面的机制（版本折算、zip 三重校验、三方合并、路径即归属）复用到自己的项目里。
>
> 取证口径：基于真实生产仓库的 README、入口文件、路由表、依赖清单、目录树与**关键源码逐行读取**；已按去敏规范处理
> （项目代号、公司客户名、内网域名、人员邮箱、单号一律泛化），技术细节、配置键名、函数名、代码形态原样保留。
> 配套：本项目的**近期批量更新清单**见 `docs/PROD-UPDATE-DASHBOARD-DESKTOP.md`。

---

## 目录

- [第一章 · 项目定性：一套"大屏 + 桌面控制 + 离线编辑"的组合体](#第一章--项目定性一套大屏--桌面控制--离线编辑的组合体)
- [第二章 · 技术栈全景](#第二章--技术栈全景)
- [第三章 · 目录结构与职责](#第三章--目录结构与职责)
- [第四章 · 路由体系（Web 大屏 40+ 入口）](#第四章--路由体系web-大屏-40--入口)
- [第五章 · 核心子系统一：Electron 三端](#第五章--核心子系统一electron-三端)
- [第六章 · 核心子系统二：本地编辑器](#第六章--核心子系统二本地编辑器)
- [第七章 · 核心子系统三：桌面大屏能力](#第七章--核心子系统三桌面大屏能力)
- [第八章 · 状态管理与公共能力](#第八章--状态管理与公共能力)
- [第九章 · 构建矩阵与测试](#第九章--构建矩阵与测试)
- [第十章 · 一句话读懂一次运行](#第十章--一句话读懂一次运行)
- [第十一章 · 功能清单：三端各自给谁用、能做什么](#第十一章--功能清单三端各自给谁用能做什么)
- [第十二章 · 源码逐解：13 个关键 function 怎么写的](#第十二章--源码逐解13-个关键-function-怎么写的)
- [第十三章 · 原理深挖：七个机制为什么这么设计](#第十三章--原理深挖七个机制为什么这么设计)
- [第十四章 · 复用性：哪些能搬、怎么搬、搬到哪](#第十四章--复用性哪些能搬怎么搬搬到哪)

---

## 第一章 · 项目定性：一套"大屏 + 桌面控制 + 离线编辑"的组合体

服务的场景是**多屏拼接的大屏展示系统**（八连屏一类）：Unity 程序负责多屏拼接与本地渲染，
本仓库提供在上面播放的所有大屏页面，以及一整套桌面端工具链。

一句话拆成三层：

```
① Web 大屏层（src/）
   40+ 个大屏路由：呼叫运营中心 / 质控 / 设备 / 地图 / 区域医疗 / 资产 / 培训中心 …
   全部免登录，基于 1920×1080 设计稿，靠 AutoLogin + 自适应缩放注入登录态与尺寸。

② Electron 桌面层（electron/）
   Server（展示服务端）+ Client（控制端）+ LocalEditor（离线编辑器）三个独立进程应用。
   Server 管布局与播放，Client 连接 Server 做控制，Editor 离线编辑菜单/资产。

③ 工具与发布层（scripts/ + webpack/）
   多套 webpack 构建（主站 / TV 裁剪 / 本地编辑器 / web-reference），
   更新检查、版本管理、对象存储上传脚本。
```

**关键业务约束**（来自 README 与近期文档）：

- 大屏**默认免登录**——公共能力是免登录实现（`AutoLogin` 组件），不配套开发登录页。
- 大屏之间**一般无联动**，仓库只是统一存放大屏的地方。
- 统一 header 与尺寸自适应走 `PageWrapAutoZoom` 系列组件。
- **1920×1080** 是设计基准，不要改比例；本地预览显示不全时把浏览器调成 3840×2160 / 7680×2160 模拟多屏。
- `unitySetting` 是菜单配置生成工具：配置可存云端（按用户），但**最终要导出 JSON 手动放进 Unity**，网页改动不会自动同步到 Unity 本地菜单。

---

## 第二章 · 技术栈全景

### 2.1 Web 大屏层

| 类别 | 选型 | 版本线索 |
| --- | --- | --- |
| 框架 | React | 16.14.0 |
| UI | antd | 4.2.2 |
| 路由 | react-router-dom | 5.1.2（HashHistory） |
| 状态 | Redux Toolkit + react-redux | 1.8.2 / 8.0.2 |
| 图表 | echarts + echarts-for-react | 3.7.1 / 3.0.2 |
| 动效 | gsap、animejs、react-countup、split-type | — |
| 地图 | AMap JSAPI Loader、@antv/l7 + l7-maps | — |
| 拖拽 | react-dnd（含 touch/html5 backend）、react-beautiful-dnd、array-move | — |
| 媒体 | flv.js（视频）、qr-scanner / qrcode.react（二维码） | — |
| 工具 | lodash-es、moment、rxjs 7、axios、crypto-js、uuid、immutability-helper | — |
| 错误边界 | react-error-boundary | 3.1.4 |

> 注意几个"老版本"事实：echarts 3.x、React 16、antd 4.2 —— 解析/改动时按老 API 口径，别想当然套新版本写法。

### 2.2 Electron 桌面层

独立的 `electron/package.json` 管理，包含 Electron、构建工具、对象存储 SDK（`esdk-obs-nodejs`）、
Node 测试运行器（`node --test`）。Node 运行时固定在 16.20.2（volta）。

### 2.3 构建层

Webpack 5 体系，配置集中在 `webpack/`：common / dev / pro / tv / tv-build / local-editor / web-reference / 21v 共多套。

---

## 第三章 · 目录结构与职责

```
sample-county-dashboard2/
├── src/                      # Web 大屏前端（React 16）
│   ├── index.js              # 入口：路由表 + Provider + ErrorBoundary
│   ├── index.html / tv.html  # 主入口 HTML / TV 入口 HTML
│   ├── tv-entry.js           # TV 裁剪构建的独立入口（只挂 /server）
│   ├── routes/               # 40+ 大屏页面，每屏一个目录
│   │   ├── callOperationCenter/  # 呼叫运营中心（含 PageWrapAutoZoom、acct 单屏等）
│   │   ├── UnitySetting/         # 菜单配置工具（MenuTree 拖拽）
│   │   ├── client/ server/       # Client/Server 内嵌预览页
│   │   ├── local-editor/ 相关…   # 见下
│   │   └── …                     # QCDashboard / GKDashboard / 地图 / 区域医疗等
│   ├── local-editor/         # 本地编辑器渲染进程（React）
│   │   ├── adapters/         # 本地请求/资产服务的适配器
│   │   ├── conflict/         # 冲突对话框 + 三方合并
│   │   ├── pack/             # 路径归属、媒体路径、引用分析
│   │   ├── preview/          # 预览列
│   │   └── web-reference/    # 网页引用抓取
│   ├── api/ config/ hooks/ utils/ store/ components/ assets/
│   └── __tests__/            # 渲染层单测
├── electron/                 # Electron 三端主进程 + 共享层
│   ├── server/               # Server 应用（布局引擎、视图池、快照、蓝牙、消息路由）
│   ├── client/               # Client 应用（蓝牙管理、连接页）
│   ├── editor/               # LocalEditor 主进程（云客户端、资产同步、路径守卫、打包）
│   ├── shared/               # 三端共享（更新检查、心跳、网络、配置、快照会话、协议）
│   ├── build/                # 版本号、打包、zip、安装器脚本
│   └── {server,client,editor}/renderer/  # 各端启动页 HTML/JS/CSS
├── webpack/                  # 多套构建配置 + jest 配置
├── scripts/                  # 上传、构建前置检查、编辑器打包脚本
└── docs/                     # 大量设计/评审/手册文档（含 electron-system-overview.md）
```

---

## 第四章 · 路由体系（Web 大屏 40+ 入口）

入口 `src/index.js` 用 `createHashHistory`（hash 路由），Redux `Provider` + `ErrorBoundary` 包裹。
路由大致分四类：

### 4.1 免登录业务大屏（AutoLogin 包裹）

`AutoLogin` 组件负责免登录：把用户信息加密后放进 URL 查询参数，组件取出参数、解析、自动调登录接口。
绝大多数业务屏都套了它：

| 路由 | 页面 |
| --- | --- |
| `/callOperationCenter` | 呼叫运营中心 |
| `/acct` | 医工管理单屏（AcctFrame） |
| `/adjustCenter` | 调剂中心 |
| `/assetList` `/asset_List` | 资产一览（可配置布局 / 布局2） |
| `/iotoverview` | 物联绩效总览 |
| `/devicePerfOverview` `/devicePerfSingle` | 设备绩效总览/单机 |
| `/deviceQualityControl` 及 CT/US/Infusion 单屏 | 设备质控 |
| `/gkDashboard` `/gkSingle` | 国考大屏 |
| `/qcDashboard` 系列（常量前缀） | 质控大屏 |
| `/regionalPlan` `/regionalIntegratePlatform` `/regionalOverall` | 区域医疗规划/整合/资源全景 |
| `/deviceControl` `/mapDeviceControl*` `/map` `/mapAcctAsset` | 远程守护 + 地图组合 |
| `/device360` `/gradeReview` `/unitySetting` | 设备360 / 等级评审 / 菜单工具 |
| `/autoCarousel` | 页面间自动轮播 |
| `/client` `/server` | Client / Server 内嵌预览页 |

### 4.2 工具/预览路由（不套或特殊包裹）

- `/genUrl`：**大屏目录页**，列出所有大屏 URL（交付给 Unity 用），仅开发/测试用，**不暴露给用户**。
- `/devPreview` `/apmPage` `/scalePage` `/trainingCenter`：预览与培训中心。

### 4.3 TV 裁剪构建专用

- `tv-entry.js` 只注册 `/server` 一个路由，走独立单屏页面，剔除 echarts/antd/@antv/moment。

### 4.4 路由包装组件（横切能力）

- `PageWrapAutoZoom` / `PageWrapAutoZoomReginal`：1920×1080 设计稿自适应缩放 + 统一 header/title。
- `DynamicWrapper`：动态主题切换包装（settingType 驱动）。
- `ErrorBoundary`：antd `Result` 兜底。

---

## 第五章 · 核心子系统一：Electron 三端

`electron/shared/` 是三端共享层，放的是**协议与通用能力**：

| 文件 | 职责 |
| --- | --- |
| `app-update-check.js` / `app-update-service.js` / `app-update-ui.js` | 应用更新：清单解析、IPC、启动页组件 |
| `app-version.js` | 版本号解析（构建号 + 更新环境） |
| `heartbeat.js` / `network.js` / `net-probe.js` | 心跳、网络状态、连通探测 |
| `link-contract.js` / `binary-frame.js` | 端间链接协议、二进制帧 |
| `send-queue.js` / `snapshot-session.js` | 发送队列、快照会话 |
| `bt-protocol.js` / `bt-helper-process.js` / `mock-bt-channel.js` | 蓝牙协议与辅助进程 |
| `config.js` / `log.js` / `path-security.js` / `resource-manifest.js` / `apm-cookie-compat.js` | 配置、日志、路径安全、资源清单、cookie 兼容 |

### 5.1 Server（展示服务端）

- 主进程 `electron/server/main.js`，渲染层在 `renderer/`。
- 关键模块：`layout-engine.js`（布局引擎）、`view-pool.js`（视图池）、`snapshot-service.js`（快照）、
  `message-router.js`（消息路由）、`config-utils.js`、`bluetooth-manager.js`、启动页 preload。
- 职责：管理大屏布局、加载/播放网页视图、响应 Client 控制、广播状态。

### 5.2 Client（控制端）

- 主进程 `electron/client/main.js`，`bluetooth-manager.js` + preload。
- 连接 Server 后做控制，含连接页（也是检查更新挂载点之一）。

### 5.3 三端协作

- Server 与 Client 通过协议 v2 配对，**必须同批升级**。
- 更新检查只在 Server 待机页、Client 连接页出现（详见更新清单文档第三章）。

---

## 第六章 · 核心子系统二：本地编辑器

`electron/editor/`（主进程）+ `src/local-editor/`（渲染进程）构成离线编辑器，用于编辑菜单配置与资产。

### 6.1 主进程模块

| 文件 | 职责 |
| --- | --- |
| `cloud-client.js` | 云端登录/配置读写，可注入传输层（Node 默认 / Electron net 注入） |
| `asset-sync.js` | 资产上传/下载与配对表 |
| `pack-service.js` | 资源打包 |
| `path-guard.js` | 路径安全（防目录穿越、保留字符） |
| `media-proxy.js` | 媒体代理（自定义 scheme） |
| `project-store.js` | 项目存储 |
| `update-check.js` | 编辑器自身更新检查 |
| `capture-web-reference.js` | 网页引用抓取 |

### 6.2 渲染进程模块（src/local-editor/）

- `adapters/`：本地请求与资产服务适配、本地状态同步、本地服务轮询。
- `conflict/`：`merge.js`（三方合并）+ `ConflictDialog.js`（逐条冲突决策）。
- `pack/`：`locality.js`（路径归属分类）、`mediaPaths.js`、`assetRefs.js`（引用收集）。
- `preview/`、`web-reference/`：预览列与网页引用。

### 6.3 资产归属模型（编辑器最核心的抽象）

```
/download/...                  → 本地资源包（离线可用）
/gateway/<object-service>/...  → 云端对象（需登录）
```

**路径形态即归属**，保存/下载都是"搬迁资产 + 改写路径 + 三方合并"两步走。这是理解编辑器的钥匙。

---

## 第七章 · 核心子系统三：桌面大屏能力

### 7.1 免登录（AutoLogin）

用户信息加密后放 URL 查询参数 → 组件解析 → 自动调登录接口。需要免登录的屏用它包裹，不需要的不用。

### 7.2 自适应缩放（PageWrapAutoZoom 系列）

- 基于 1920×1080 设计稿整体缩放，保证在 3840×2160 等多屏组合下比例正确。
- `PageWrapAutoZoomReginal` 是区域医疗版本（含 PageTitleReginal）。

### 7.3 菜单树（UnitySetting/components/MenuTree）

- 可拖拽的二级菜单树（`dropLogic.js`），配置可存云端按用户区分。
- 菜单树标题显示当前登录用户（近期改动），最终导出 JSON 给 Unity。

### 7.4 布局与播放

- 布局引擎（`layout-engine.js`）+ 布局组件 `Layout1~13` + `CustomLayout` + `AbsoluteLayout`。
- 视图池管理网页视图，视频走 flv.js，推送走 WebRTC（docs 内有 webrtc-mirror 设计文档）。
- `tv-entry.js` 裁剪构建：单屏页面 `ServerSinglePage.js` 直接走 `SingleItemView → PreviewItem`（图片/视频/URL iframe），
  不挂布局组件、WebRTC、预加载、状态条。

---

## 第八章 · 状态管理与公共能力

- **Redux Toolkit store**：`src/store/store.js`（主）/ `store.tv.js`（TV），
  slice 有 acct / adjustCenter / asset / setting 四类。
- **config 双份**：`src/config/index.js` 与 `src/config/tv.js`——TV 裁剪构建通过模块替换用后者，
  **新增 storage key 两边都要改**（构建文档明确警告）。
- **请求层**：`src/utils/request.js`（主）/ `request.tv.js`（裁剪，去掉 antd message）。
- **公共组件**：AutoScroll、DynamicWrapper、GradientBorderBox、PreloadProgress 等。
- **设计/手册文档**：`docs/` 下有 electron-system-overview、custom-layout、webrtc-mirror、local-editor-m1~m4、
  操作手册、培训手册等大量文档——深入理解某子系统前优先读对应文档。

---

## 第九章 · 构建矩阵与测试

### 9.1 Webpack 构建

| 构建 | 入口 | 产物 | 使用者 |
| --- | --- | --- | --- |
| 主构建 `npm run build` | `src/index.js`（全部 40+ 路由） | 约 64 MB | Electron 端 / Web 端 / 控制页 |
| TV 裁剪 `npm run build:tv` | `src/tv-entry.js`（仅 `/server`） | 约 664 KB | TV APK 本地托管 / 本地渲染 |
| 本地编辑器 | `webpack.config.local-editor.js` | 编辑器渲染层 | LocalEditor |
| web-reference | `webpack.config.web-reference.js` | 网页引用抓取页 | 编辑器 |

> Node 16 + Webpack 老版本，TV 构建需 `NODE_OPTIONS=--openssl-legacy-provider`。

### 9.2 版本号

`日期 + 当日序号`（形如 `26.11.26.005`），构建脚本 `bump-build.js` 写入 `electron/.build-version.json`，
三端产物与更新清单同步，构建号参与版本比较。

### 9.3 测试

- 渲染层：`src/__tests__/`（含菜单树拖拽等）。
- Electron：`electron/**/__tests__/`，`node --test` 运行，覆盖更新检查、三方合并、资产同步、路径守卫等。
- 上传脚本：`scripts/__tests__/`，`npm run test:upload`。
- 近期大改造单批新增约 +900 行专项单测，并用真实测试账号跑通上传下载往返。

### 9.4 发布

对象存储上传脚本 `scripts/upload-dashboard.js` / `upload-menu-editor.js`，按 `--env stg|preprod|prod` 上传 zip + manifest。
详见更新清单文档第三、六、八章。

---

## 第十章 · 一句话读懂一次运行

Unity 打开一个 URL（大屏页或 Client 控制页）→ 浏览器/Electron WebContents 加载 hash 路由 →
`AutoLogin` 用 URL 参数免登录 → `PageWrapAutoZoom` 按 1920×1080 缩放 → 大屏组件取数渲染图表/地图/视频 →
Server 进程管布局与视图池、Client 进程连上来做控制、Editor 进程离线编辑菜单资产并经云客户端同步 →
需要升级时，启动页检查更新、下载 zip、人工替换目录（三端同批）。

---

## 第十一章 · 功能清单：三端各自给谁用、能做什么

前面按"代码结构"讲了三层，这章按**使用者视角**把能力列清楚——先知道这套系统提供什么，再去源码里找落点。

### 11.1 三端 + Web 大屏的使用者

| 使用者 | 接触的端 | 他能做的事 | 承载代码 |
| --- | --- | --- | --- |
| 大屏观众 | Web 大屏（Unity 拼接屏 / TV） | 看呼叫运营、质控、设备绩效、地图、区域医疗等 40+ 块免登录大屏 | `src/routes/*` + `AutoLogin` + `PageWrapAutoZoom` |
| 展厅运维 | Server 展示端 | 配置多屏布局、加载/播放网页视图、快照、蓝牙配对 | `electron/server/`（layout-engine / view-pool / snapshot-service） |
| 控制操作员 | Client 控制端 | 连上 Server 做远程控制、切屏、演示 | `electron/client/`（bluetooth-manager + 连接页） |
| 内容编辑 | LocalEditor 编辑端 | 离线编辑菜单树与媒体资产、云端双向同步、打包导出 | `electron/editor/` + `src/local-editor/` |
| 升级执行者 | 三端启动页 | 检查更新、看版本说明、下载更新包、人工替换目录 | `electron/shared/app-update-*` |

### 11.2 按能力归类（功能 → 代码落点）

| 能力 | 具体做什么 | 代码落点 / function |
| --- | --- | --- |
| 免登录 | URL 加密参数 → 解析 → 自动登录 + token 刷新 + 失败退避重试 | `src/routes/AutoLogin/index.js` → `run()` / `autoLogin()` / `tokenCheck()` |
| 自适应缩放 | 1920×1080 设计稿按容器宽度整体缩放 | `PageWrapAutoZoom/index.js` → `updateZoom()` |
| 布局播放 | 多屏布局引擎、视图池、快照、消息路由 | `electron/server/` → `layout-engine.js` / `view-pool.js` |
| 端间控制 | Server / Client 协议 v2 配对、蓝牙管理、二进制帧 | `electron/shared/link-contract.js` / `bt-protocol.js` / `binary-frame.js` |
| 菜单编辑 | 可拖拽二级菜单树、配置按用户存云端、导出 JSON 给 Unity | `src/routes/UnitySetting/` → `MenuTree` / `dropLogic.js` |
| 离线编辑 | 本地编辑菜单/资产、三方合并、冲突逐条决策 | `src/local-editor/conflict/merge.js` → `merge3()` / `mergeContent()` |
| 资产归属 | 路径形态判定本地/云端、引用收集、批量改写 | `src/local-editor/pack/locality.js` → `classifyPath()` / `collectRefs()` / `remapPaths()` |
| 云端通信 | 可注入传输层，企业代理下走 Electron net + 系统证书库 | `electron/editor/cloud-client.js` + `shared/transport.js` |
| 应用更新 | 版本折算、清单解析、URL 信任、zip 下载三重校验 | `electron/shared/app-update-check.js` → `versionCodeOf()` / `parseManifest()` / `downloadUpdate()` |
| 版本管理 | 构建号写入、回退到 package.json 版本并记录状态 | `electron/shared/app-version.js` → `resolveAppVersion()` |
| 发布 | zip + manifest 上传对象存储，按环境分流 | `scripts/upload-dashboard.js`（`--env stg|preprod|prod`） |

> 读代码的方法：先在 11.2 表定位 function，再看第十二章的逐行解读，最后看第十三章理解设计原理。

---

## 第十二章 · 源码逐解：13 个关键 function 怎么写的

全部取自真实源码，函数名与代码形态原样保留（内部服务名、域名、版本号脱敏为占位）。

### 12.1 应用更新机制（6 个）

**① `versionCodeOf(version)` — 版本号折算成整数**（`electron/shared/app-update-check.js`）

```js
function versionCodeOf(version) {
  const raw = String(version == null ? '' : version).trim();
  if (!raw) return 0;
  const parts = raw.split('.').map((s) => Number(s));
  if (parts.length < 3 || parts.length > 4) return 0;
  if (parts.some((n) => !Number.isInteger(n) || n < 0)) return 0;
  const [major = 0, minor = 0, patch = 0, build = 0] = parts;
  if (major > 9999 || minor > 999 || patch > 999 || build > 999) return 0;
  return major * 10000000 + minor * 100000 + patch * 1000 + build;
}
```
- **做什么**：`26.11.25` → 261125000；`26.11.25.001` → 261125001。第 4 段构建号参与比较。
- **为什么有范围校验**（`>9999` / `>999` 返回 0）：保证折算规则的位数不重叠，否则 `patch=1000` 会"进位"到 minor，比较结果错乱。返回 0 让非法版本永远判为"无更新"，安全降级。

**② `parseManifest(text)` — 清单解析与硬校验**

```js
function parseManifest(text) {
  let root;
  try { root = JSON.parse(String(text || '')); } catch (e) { return null; }
  if (!root || typeof root !== 'object' || !root.platforms || typeof root.platforms !== 'object') return null;
  const platforms = {};
  Object.keys(root.platforms).forEach((key) => {
    const raw = root.platforms[key];
    if (!raw || typeof raw !== 'object') return;
    const versionName = String(raw.versionName == null ? '' : raw.versionName).trim();
    const packageUrl = normalizeUrl(raw.packageUrl);
    const packageSha256 = normalizeSha(raw.packageSha256);   // 必须是 64 位十六进制
    const packageSize = Number(raw.packageSize) || 0;
    // 缺校验信息的条目一律不认，避免"没校验也当通过"
    if (!versionName || !packageUrl || !packageSha256 || packageSize <= 0) return;
    const versionCode = Number(raw.versionCode) || versionCodeOf(versionName);
    if (!versionCode) return;
    platforms[key] = { versionName, versionCode, packageUrl, packageSha256, packageSize };
  });
  if (Object.keys(platforms).length === 0) return null;
  return { name: ..., publishedAt: ..., releaseNotes: ..., platforms };
}
```
- **做什么**：只保留校验信息齐全的平台条目；`versionCode` 缺省时用 `versionCodeOf(versionName)` 折算。
- **为什么"缺一不可"**：`packageUrl / packageSha256 / packageSize` 任一缺失就丢弃该条目——宁可不更新，也不能无校验下载。这条注释是原作者刻意留下的安全边界。

**③ `isTrustedUrl(url, manifestUrl)` — 下载地址信任判定**

```js
function isTrustedUrl(url, manifestUrl) {
  let u;
  try { u = new URL(String(url || '').trim()); } catch (e) { return false; }
  if (u.username || u.password) return false;          // 禁止 URL 内嵌凭据
  const host = String(u.hostname || '').toLowerCase();
  if (!host) return false;
  if (u.protocol === 'http:') return host === '127.0.0.1' || host === 'localhost';  // 本机联调
  if (u.protocol !== 'https:') return false;           // 其余必须 https
  if (manifestUrl) {
    try {
      const m = new URL(String(manifestUrl).trim());
      if (m.hostname && String(m.hostname).toLowerCase() === host) return true;  // 与清单同主机
    } catch (e) { /* ignore */ }
  }
  return host.endsWith(OBS_SUFFIX);                    // 或对象存储后缀
}
```
- **做什么**：只允许 https 且"与清单同主机"或"对象存储域名"；http 仅限本机；带用户名密码的 URL 一律拒绝。

**④ `looksLikeZip(filePath)` — zip 文件头校验**

```js
function looksLikeZip(filePath) {
  let fd = null;
  try {
    fd = fs.openSync(filePath, 'r');
    const head = Buffer.alloc(4);
    const n = fs.readSync(fd, head, 0, 4, 0);
    if (n !== 4 || head[0] !== 0x50 || head[1] !== 0x4b) return false;   // "PK"
    return (head[2] === 0x03 && head[3] === 0x04) || (head[2] === 0x05 && head[3] === 0x06);
  } catch (e) { return false; }
  finally { if (fd !== null) { try { fs.closeSync(fd); } catch (e) {} } }
}
```
- **做什么**：读前 4 字节，验证 `PK\x03\x04`（普通 zip）或 `PK\x05\x06`（空包）。

**⑤ `downloadUpdate(entry, options)` — 下载 + 三重校验 + 原子落盘**

```js
async function downloadUpdate(entry, options) {
  if (!isTrustedUrl(entry.packageUrl, opts.manifestUrl)) throw new Error('更新包地址不可信');
  if (!entry.packageSha256 || !(entry.packageSize > 0)) throw new Error('清单缺少更新包校验信息');
  // 之前已下载且校验一致：复用，不重复占用带宽
  if (await existingPackageMatches(filePath, entry)) {
    if (opts.onProgress) opts.onProgress({ received: entry.packageSize, total: entry.packageSize });
    return { filePath, bytes: entry.packageSize, reused: true };
  }
  const { res } = await open(entry.packageUrl);
  const hash = crypto.createHash('sha256');
  // ...流式写入 .part，边写边 hash，onProgress 200ms 节流
  if (received !== entry.packageSize) throw new Error('更新包大小不一致');
  if (hash.digest('hex') !== entry.packageSha256.toLowerCase()) throw new Error('更新包 sha256 校验失败');
  if (!looksLikeZip(partPath)) throw new Error('更新包格式不正确或已损坏');
  fs.renameSync(partPath, filePath);           // 原子落盘：校验通过才改名
  // catch 中删除 .part，失败不留残文件
}
```
- **三重校验**：大小 + sha256 + zip 文件头，三者都过才 `renameSync`。
- **为什么先写 `.part` 再改名**：下载中断/校验失败时不会留下一个看似完整的坏包；下次检查时 `existingPackageMatches` 也不会误判它可用。

**⑥ `resolveAppVersion(pkg)` / `readUpdateEnv()`**（`electron/shared/app-version.js`）

```js
function resolveAppVersion(pkg) {
  const buildVersion = readBuildVersion();                    // 读 .build-version.json
  if (buildVersion) return { version: buildVersion, fromBuildFile: true };
  return { version: pkg.version, fromBuildFile: false };       // 回退并记录状态
}
```
- **为什么返回 `fromBuildFile`**：读取构建号失败时回退到 package.json 的三段版本，此时构建号不可见。把回退状态显式返回，现场才能判断"两台机器是不是同一构建的第几次打包"。

### 12.2 三方合并与路径归属（4 个）

**⑦ `merge3(base, local, remote)` — 三方取值核心**（`src/local-editor/conflict/merge.js`）

```js
export function merge3(base, local, remote) {
  if (same(local, remote)) return { value: local, conflicted: false };
  if (same(base, local))   return { value: remote, conflicted: false };
  if (same(base, remote))  return { value: local, conflicted: false };
  if (!has(local) && has(remote)) return { value: remote, conflicted: false };
  if (has(local) && !has(remote)) return { value: local, conflicted: false };
  return { value: local, conflicted: true };        // 真冲突：暂取 local，等用户决策
}
```
- **做什么**：五条规则覆盖"无冲突"的所有情形，剩下才是真冲突。语义是：双方一致取其一；一方没动取另一方；一边新增取新增；两边都改且不同 → 标记冲突。
- **为什么必须有 `base`**：没有共同祖先就无法区分"云端改了本地没动"和"两边都改了"，只能整份覆盖——那会静默丢失用户的本地编辑。

**⑧ `mergeContent(baseArr, localArr, remoteArr, opts)` — 数组级合并**

在 `merge3` 之上处理"菜单 content 数组"这种有序结构：
- `slotIdentities()` 给每个条目算身份（媒体按路径、非媒体按 url，重复项加 `#n` 后缀），本地/云端路径通过配对表折算成同一身份再比较；
- `similarity()`（阈值 `SIMILAR_THRESHOLD = 2`）给"base 里找不到"的新增条目做两端配对，避免把"本地新增"和"云端新增"误判成两个槽位；
- 组装顺序以 base 为骨架 → 本地新增 → 云端新增，保证顺序稳定；
- 收集所有 `conflicts` 交给 `ConflictDialog` 逐条决策。

**⑨ `classifyPath(p)` / `collectRefs(menuConfig)`**（`src/local-editor/pack/locality.js`）

```js
export const SCHEMES = { LOCAL: 'local', CLOUD: 'cloud', EXTERNAL: 'external', EMPTY: 'empty' };
export const LOCAL_PREFIX = '/download/';
export const CLOUD_PREFIX = '/gateway/<object-service>/api/apm/objectHub/objects/';

export function classifyPath(p) {
  const s = String(p == null ? '' : p).trim();
  if (!s) return SCHEMES.EMPTY;
  if (isLocalPath(s)) return SCHEMES.LOCAL;
  if (isCloudPath(s)) return SCHEMES.CLOUD;
  return SCHEMES.EXTERNAL;     // 带 origin 的绝对地址一律按 external
}
```
- **做什么**：路径形态就是资产归属——`/download/` 是本地资源包（离线可用、不要账号），`/gateway/<object-service>/` 是云端对象（要登录）。
- `collectRefs()` 递归 `walkNodes()` 遍历菜单树，把每个媒体项的 `Path` 按 scheme 收集成 `localMediaPaths` / `cloudMediaPaths`，供上传下载时批量改写。

**⑩ `remapPaths(menuConfig, map)` — 批量路径改写**

保存/下载不是一步覆盖，而是两步：先搬迁资产（上传本地媒体 / 下载云端对象）得到 `旧路径 → 新路径` 映射，再用 `remapPaths` 把菜单配置里的引用整体改写。这就是"路径形态即归属"能落地的关键——归属变了，路径必须同步变。

### 12.3 免登录与自适应缩放（3 个）

**⑪ `AutoLogin` 的 `run()` / `autoLogin()` / `tokenCheck()`**（`src/routes/AutoLogin/index.js`）

```js
const RETRY_DELAYS = [2000, 5000, 15000, 60000];   // 退避重试阶梯

async function autoLogin(payload) {
  try {
    Storage.set(storage.USERNAME, payload.loginName);
    // ...调用登录接口写 token
    succeed(account);
  } catch (e) { fail(toFailure(e)); }
}

async function tokenCheck() {
  // 定期用 id_token 换取新 token
  const newToken = data.id_token;
  const expiredSeconds = data.expiredSeconds;
  // ...按 expiredSeconds 安排下一次刷新
}

async function run() {
  // checking → 有有效 token 则直接 succeed；
  // 否则读 URL 参数 → parseLoginPayload → loginAuth → autoLogin
  // 失败按 RETRY_DELAYS 阶梯重试，同时倒计时提示
}
```
- **做什么**：大屏免登录的完整状态机——`checking / success / failure`，成功后 `startTokenRefresh()` 定期刷新 token，失败按 2s/5s/15s/60s 退避重试并倒计时。
- **为什么有退避阶梯**：大屏常在展会现场网络不稳，固定频率重试会雪崩；指数式拉长间隔既给网络恢复时间，又不放弃。

**⑫ `PageWrapAutoZoom` 的 `updateZoom()`**（`src/routes/callOperationCenter/compontents/PageWrapAutoZoom/index.js`）

```js
function updateZoom() {
  const pageWidth = document.querySelector(`#${zoomFlag}`).getBoundingClientRect().width;
  const scale = pageWidth / baseWidth;      // baseWidth = 1920
  setZoom(scale);
}
// <div style={{ zoom, height: '100%' }}>...</div>
```
- **做什么**：拿容器实际宽度除以 1920 得到缩放比，用 CSS `zoom` 整体缩放。
- **为什么用 `zoom` 而不是 `transform: scale`**：`zoom` 会改变布局尺寸，容器高度随之自适应；`transform` 只做视觉缩放、不改变布局，多屏拼接下会留白或溢出。

**⑬ `resolveAppVersion` 之外的版本写入**（`electron/.build-version.json`）

`bump-build.js` 每次打包写入完整版本（如 `26.11.26.005`）与 `updateEnv`，三端产物与更新清单同步。构建号参与版本比较——同一天两次打包不会被判成同一版本。

---

## 第十三章 · 原理深挖：七个机制为什么这么设计

### 13.1 为什么版本要折算成整数再比较

字符串比较版本会有"26.11.9 与 26.11.10 谁大"的经典错误。`versionCodeOf` 用固定权重（major×10⁷ + minor×10⁵ + patch×10³ + build）折成整数，比较退化成数字大小。第 4 段构建号必须参与，否则同一天两次打包无法区分先后。

### 13.2 为什么更新"只下载不自动装"

桌面看板在演示现场运行，热替换正在播放的程序风险极高。设计成：查到更新只亮标签 → 点标签弹确认 → 下载完只"打开所在文件夹"，由运维关程序后**替换整个目录**。用可靠性换掉了便利性——这是生产环境的正确取舍。
同时更新组件只挂在 Server 待机页和 Client 连接页，**演示页不加载**——异步检查晚返回也不能打断演示。

### 13.3 为什么下载要做"三重校验 + 原子落盘"

对象存储可能返回 HTML 错误页（内容类型却标成 zip）、网络可能中断留下半包、manifest 可能过期。三重校验分别挡住这三种情况：大小挡半包、sha256 挡错文件、zip 头挡 HTML 错误页。`.part` + `renameSync` 保证"要么完整生效、要么不留痕"。`existingPackageMatches` 还复用已下好的包，避免演示中反复进出启动页重复下载。

### 13.4 为什么传输层要可注入

企业内网常有自签根证书的 TLS 代理，Node 内置 https 只认内置 CA，会报 `self signed certificate in certificate chain`。`cloud-client` 把传输层做成可注入接口：默认 Node http/https（单测可跑），主进程注入 Electron net（走系统证书库 + 系统代理）。**同一接口、两套实现**，兼顾可测试性与真实环境可用性。

### 13.5 为什么三方合并必须有 base 快照

只存 base 的 sha256 只能回答"云端变没变"，回答不了"变了哪些格子、本地这些格子动没动"。按账号落盘完整基线快照后，`merge3` 才能做细粒度决策，把冲突框从"整份三选一"改成"冲突列表逐条决策"。最危险的是"整树覆盖上传时的静默丢失"——新方案会单独提示"已按规则处理的删除"。

### 13.6 为什么"路径形态即归属"是编辑器的钥匙

本地资源包和云端对象用路径前缀区分，判定是纯函数、无副作用、可单测。保存/下载都变成"搬迁资产 + 改写路径 + 三方合并"两步。反过来，如果"从云端下载"把网关形态路径原样塞进编辑区，用户一保存就存成云端形态，离线跑本地 Electron 时图片视频全挂——这是真实踩过的坑。

### 13.7 为什么 Server / Client 必须同批升级

协议 v2 的配对是端到端约定，只升一端会出现"高亮通道对不上、大小格点击不切换"这类只有联调才暴露的问题。所以发版单位是"一批三端产物 + 一份更新清单"，manifest 的 `releaseNotes` 里明确写"两端需同批升级"。

---

## 第十四章 · 复用性：哪些能搬、怎么搬、搬到哪

| 机制 | 源码形态 | 可复用等级 | 搬到别的项目要改什么 |
| --- | --- | --- | --- |
| 版本折算 `versionCodeOf` | 纯函数，无依赖 | ⭐⭐⭐ 原样搬 | 按新版本段的位数调整权重与范围校验 |
| 清单硬校验 `parseManifest` | 纯函数 | ⭐⭐⭐ 原样搬 | 换平台 key、`versionCode` 缺省策略 |
| URL 信任 `isTrustedUrl` | 纯函数 + 一个后缀常量 | ⭐⭐⭐ 直接搬 | 换对象存储后缀常量、是否允许本机 http |
| zip 三重校验 + `.part` 落盘 | `downloadUpdate` | ⭐⭐⭐ 抽成通用下载器 | 换校验策略（可加签名）、换进度回调 |
| `resolveAppVersion` 回退记账 | 纯函数 | ⭐⭐⭐ 原样搬 | 换构建号文件路径 |
| `merge3` 三方取值 | 纯函数，`same`/`has` 可注入 | ⭐⭐⭐ 直接搬 | 换 `same` 的比较口径（媒体按配对表折算） |
| 有序数组合并 `mergeContent` | 纯函数 + 相似度阈值 | ⭐⭐ 按结构改 | 换条目的身份算法与相似度规则 |
| 路径归属 `classifyPath` / `remapPaths` | 纯函数 + 前缀常量 | ⭐⭐⭐ 直接搬 | 换本地/云端前缀、配对表来源 |
| 可注入传输层 | 接口 + Node/Electron 两实现 | ⭐⭐⭐ 架构级复用 | 任何"桌面端访问企业内网"场景都适用 |
| `AutoLogin` 状态机 + 退避重试 | React 组件 | ⭐⭐ 按登录协议改 | 换 payload 解析、登录接口、token 刷新参数 |
| `PageWrapAutoZoom` | 30 行组件 | ⭐⭐⭐ 直接搬 | 换基准宽度（1920）、是否用 `zoom` |

### 14.1 最值得抽成公共库的三件

1. **通用更新检查器**：把 `versionCodeOf + parseManifest + isTrustedUrl + downloadUpdate` 打成一个 `@org/app-update` 包，`createUpdateChecker({ app, currentVersion, getEnv, fetchText, openStream, downloadsDir })` 已经是依赖注入形态（源码注释明确写"不依赖 Electron，便于 node --test"），Electron / Web / CLI 都能用。
2. **三方合并内核**：把 `merge3 + mergeContent + slotIdentities + similarity` 抽成 `@org/three-way-merge`，输入 base/local/remote 与比较策略，输出合并结果与冲突列表。任何"本地编辑 + 云端同步"的产品（配置中心、低代码平台、笔记应用）都用得上。
3. **路径归属工具**：`@org/path-locality`——前缀分类 + 引用收集 + 批量改写，适合所有需要区分"本地资源 / 云端资源"的编辑器类应用。

### 14.2 复用时的三个"别搬错"

- ❌ **别把 `OBS_SUFFIX`、内网域名写进公共库**——后缀与清单地址必须是配置，不是常量硬编码。
- ❌ **别把 Server / Client 的配对要求丢掉**——"同批升级"是业务约束，抽公共库时要保留版本兼容检查。
- ❌ **别用 `transform: scale` 替换 `zoom`**——多屏拼接下会留白/溢出，这是踩过坑的实现细节。

### 14.3 与本组其他文档的关系

- 想知道**近期改了什么、生产升级怎么操作**：见 `docs/PROD-UPDATE-DASHBOARD-DESKTOP.md`。
- 想知道**更新机制的三环境清单与发布流程**：见更新清单文档第三、六、八章。
- 想知道**"协议版本一致才能协作"这类思想**：见「agent」组 AG-UI / A2UI 文档——端间协议 v2 与 Agent 协议版本是同一种工程约束。

---

## 附：去敏说明

项目代号、公司与客户名、品牌名、内网域名、对象存储桶名、人员邮箱、需求单号均已泛化或移除；
路由名、组件名、函数名、配置键、文件职责、技术机制、代码形态保留原样以确保可定位代码与指导复用。
