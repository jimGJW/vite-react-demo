# 设备资产 BI 前端 · 项目完整解析

<!-- doc-time-meta -->
> 🕐 生成时间：2026-12-16 ｜ 最后升级修改：2026-12-16（补齐功能清单、真实代码与 function 逐解、原理、复用性）

> 本文对**设备资产 BI 前端**做一次完整解析：它是什么、技术栈、目录与路由、核心模块、数据层、认证体系、构建，
> **以及每个关键 function 到底怎么写的、为什么这么写、能不能搬到别的项目**。
> 目标是让 newcomers 读完能定位任意功能代码、理解"为什么这么多页面都要处理 iframe 与登录"，
> 并能把里面的机制（postMessage 协议、旁路登录、分模块请求）复用到自己的项目里。
>
> 取证口径：基于真实生产仓库 README、路由表、入口文件、URL 清单、服务层、目录树与**关键源码逐行读取**；已去敏
> （项目代号、公司客户名、医院名、内网域名、人员邮箱、单号泛化或移除），技术细节、配置键名、函数名、代码形态原样保留。
> 配套：本项目的**近期批量更新清单**见 `docs/PROD-UPDATE-BI-FRONTEND.md`。

---

## 目录

- [第一章 · 项目定性：医疗设备资产的 BI 平台前端](#第一章--项目定性医疗设备资产的-bi-平台前端)
- [第二章 · 技术栈全景](#第二章--技术栈全景)
- [第三章 · 目录结构与职责](#第三章--目录结构与职责)
- [第四章 · 路由体系](#第四章--路由体系)
- [第五章 · 核心业务模块](#第五章--核心业务模块)
- [第六章 · 数据层：url → axios → service](#第六章--数据层url--axios--service)
- [第七章 · 认证体系（三套登录）](#第七章--认证体系三套登录)
- [第八章 · 内嵌外壳页（GeApm）](#第八章--内嵌外壳页geapm)
- [第九章 · 构建与测试](#第九章--构建与测试)
- [第十章 · 一句话读懂一次运行](#第十章--一句话读懂一次运行)
- [第十一章 · 功能清单：这个平台到底给谁用、能做什么](#第十一章--功能清单这个平台到底给谁用能做什么)
- [第十二章 · 源码逐解：15 个关键 function 怎么写的](#第十二章--源码逐解15-个关键-function-怎么写的)
- [第十三章 · 原理深挖：六个机制为什么这么设计](#第十三章--原理深挖六个机制为什么这么设计)
- [第十四章 · 复用性：哪些能搬、怎么搬、搬到哪](#第十四章--复用性哪些能搬怎么搬搬到哪)

---

## 第一章 · 项目定性：医疗设备资产的 BI 平台前端

这是 APM（Asset Performance Management，资产绩效管理）平台的 **BI 前端**：面向医疗保健行业，
做资产性能管理、质量控制、效益分析的可视化仪表板。

它的特殊性有一半来自"**被嵌入**"：

```
独立访问：/              通用主页
          /benefit*      效益分析
          /qc-calendar   质控日历
          …              约 30 条路由

内嵌访问：/geapm         外壳页（菜单 + iframe），里面再嵌主 Web 应用或内部路由
          /appraisal/*Local  本地版评估（在桌面端里打开，用 postMessage 收 token）
```

因此项目里有**三套登录态**要同时维护（详见第七章）：普通登录、供应商扫码登录、内嵌/本地版免登录。

---

## 第二章 · 技术栈全景

| 类别 | 选型 | 说明 |
| --- | --- | --- |
| 框架 | React 17 | — |
| UI | antd 4.6 | — |
| 路由 | react-router 5 + react-router-config + @loadable/component | 路由级代码分割 |
| 状态 | Redux 4 | — |
| 图表 | echarts 5 + echarts-for-react | — |
| HTTP | axios | 自建实例，按 URI 前缀分流 |
| 实时通信 | stompjs + sockjs-client + reconnecting-websocket | 扫码登录 / 消息推送 |
| 样式 | Less + CSS Modules | 各 page 自带 `.less` / `.module.less` |
| 文档导出 | docx + docxtemplater + pizzip + html2canvas + jszip-utils | 报告导出 Word |
| 表单 | react-hook-form 7 | — |
| 动效 | gsap、react-tsparticles、react-transition-group | — |
| 工具 | lodash、moment、query-string、classnames、crypto-js（AES） | — |
| 构建 | create-react-app（react-scripts 风格，scripts/ 自建 start/build/test） | homepage `/reports` |

> 关键事实：所有业务路由挂在 `/reports` 前缀下（homepage 配置），部署路径敏感。

---

## 第三章 · 目录结构与职责

```
sample-bi-react/
├── config/              # webpack / jest / 路径别名配置
├── scripts/             # start.js / build.js / test.js（CRA 风格）
├── public/              # 静态资源、index.html
├── src/
│   ├── index.js         # 入口
│   ├── routers/
│   │   ├── routes.js    # 路由表（loadable 懒加载全部页面）
│   │   └── Root.js      # 路由根：登录白名单 + token 校验 + Provider
│   ├── urls/
│   │   ├── url.js       # 后端接口 URL 常量表（gateway 对象）
│   │   ├── axios.js     # axios 实例 + 响应拦截（401/403 分流）
│   │   └── utils.js     # 请求工具
│   ├── service/index.js # 业务 API 函数（薄封装 rest.get/post）
│   ├── views/           # 页面级模块（约 161 个 jsx/js）
│   │   ├── home/ zkb-home/ apm-home/   # 各首页
│   │   ├── benefit/                     # 效益分析（含 officebenefit 科室、operationRoom 手术室）
│   │   ├── appraisal/                   # 效益/采购评估（含 Local 版）
│   │   ├── assetLifeTimeline/           # 设备生命树时间轴
│   │   ├── device-expiry/               # 设备效期
│   │   ├── geapm/                       # 内嵌外壳（GeApm.jsx/less/menu.js/DESIGN.md）
│   │   ├── rui-jin/                     # 某院定制（资产详情、院区设备）
│   │   ├── dispensing-center/           # 无人值守/调剂中心
│   │   ├── vender/                      # 供应商后台 + 扫码登录 + context
│   │   ├── purchaseInfo/ survey/ qc-calendar/ radiologyQCDashboard/
│   │   ├── login/ page404.jsx
│   │   └── ...
│   ├── components/Hospital/  # 全局复用组件
│   ├── images/ font/ mock/
│   └── ...
├── Jenkinsfile          # CI
└── README.md            # 模块清单（较完整）
```

---

## 第四章 · 路由体系

`src/routers/routes.js` 用 `@loadable/component` 懒加载全部页面，`Root.js` 用 `renderRoutes` 渲染。
路由分四组：

### 4.1 通用与门户

| 路由 | 页面 |
| --- | --- |
| `/`、`/asset-overview` | 通用主页 Home |
| `/zkb-home` | 智康宝首页 |
| `/apm-nurse-home` | 护理首页 |
| `/asset-ruijin/:hospitalName/*` | 某院定制（首页/资产/设备/详情/设备绩效，嵌套路由） |
| `/hospital` | 院区 |
| `/page404`（`*`） | 404 |

### 4.2 效益 / 采购 / 质控

| 路由 | 页面 |
| --- | --- |
| `/benefitAnalysis` | 单台设备效益分析 |
| `/officebenefit` | 科室设备效益分析 |
| `/operationRoomBenefit` | 手术室设备绩效 |
| `/appraisal/benefit/:deviceId` 及 `benefitLocal` | 效益评估（线上/本地版） |
| `/appraisal/purchase/:deviceId` 及 `purchaseLocal` | 采购评估（线上/本地版） |
| `/qc-calendar` | 质控日历 |
| `/RadQCBoard` | 放射科质控大屏 |
| `/device-expiry` | 设备效期 |
| `/asset-life-timeline` | 设备生命树时间轴 |

### 4.3 供应商 / 采购

| 路由 | 页面 |
| --- | --- |
| `/purchaseInfo` | 采购信息 |
| `/vender`、`/vender/index`、`/vender/*` | 供应商后台（含子路由） |
| `/venderLogin` | 供应商扫码登录 |
| `/survey` | 问卷 |
| `/dispensing-center`、`/equipment-monitoring` | 无人值守 / 门禁设备监控 |

### 4.4 内嵌

| 路由 | 页面 |
| --- | --- |
| `/geapm` | 内嵌外壳页（菜单 + iframe 主 Web 应用） |

### 4.5 Root.js 登录门禁

`Root.js` 维护一份**白名单**：`/login`、`/venderLogin`、`/asset-ruijin`、`/dispensing-center`、
`/purchaseInfo`、`/geapm`、`/appraisal/benefitLocal`、`/appraisal/purchaseLocal`。
逻辑：有 `sample-token` 或命中白名单 → 渲染路由；否则重定向到登录（`/vende` 路径去 venderLogin，其余去 login）。
外层包 `VenderContextProvider`（供应商全局态）。

---

## 第五章 · 核心业务模块

README 自带模块清单，归纳如下（含业务价值）：

| 模块 | 路径 | 职责要点 |
| --- | --- | --- |
| APM Home | `apm-home` | 质控首页 / 门户 |
| Benefit | `benefit` | 设备与科室绩效分析，复杂图表，报告导出 Word/Excel（多子页：office / operationRoom） |
| Dispensing Center | `dispensing-center` | 无人值守配药中心设备监控（另含门禁监控页） |
| Home | `home` | 通用主页 |
| Login | `login` | 普通登录（另含 bypassLogin 自动登录主 Web） |
| Purchase Info | `purchaseInfo` | 供应商采购信息与流程 |
| QC Calendar | `qc-calendar` | 交互式质控任务日历 |
| Radiology QC | `radiologyQCDashboard` | 放射科质控大屏 |
| Rui Jin（某院定制） | `rui-jin` | 资产详情、院区设备管理、设备绩效 |
| Survey | `survey` | 问卷创建/分发/分析 |
| Vender | `vender` | 供应商后台，亮点是**扫码登录**（二维码 + WebSocket 移动端确认） |
| ZKB Home | `zkb-home` | 智康宝首页 |
| Appraisal | `appraisal` | 效益/采购评估（含本地版） |
| Asset life timeline | `assetLifeTimeline` | 设备生命树时间轴（外部工单点击弹层） |
| Device expiry | `device-expiry` | 设备效期 |
| GeApm | `geapm` | 内嵌外壳页 |

---

## 第六章 · 数据层：url → axios → service

三层结构清晰：

### 6.1 `urls/url.js` — 接口常量

一个 `gateway` 对象集中全部后端路径，按域分组：

- **认证域**：`/api/apm/security/userAccounts`（authenticateBasic、myself）、二维码登录消息接口。
- **主数据域**：`samplemasterdataservice/api/apm/masterData`（i18n 消息、二维码规则/库/图/扫码）。
- **对象存储域**：`sampleobjecthubservice/.../objectHub/objects`（单/多/下载/鉴权码）。
- **资产域**：`sampleassetservice/api/apm/asset`（供应商、采购、合同、到货、租户、代办）。

> 脱敏提示：类名带内部系统代号，本文统一以"对象服务 / 资产服务 / 主数据服务"指代。

### 6.2 `urls/axios.js` — 请求实例与拦截

- 导出 `rest` / `restOrigin` 两个实例。
- 响应拦截处理 401/403：按 `pathname` 前缀分流到不同登录页
  （`/reports/vender*` → 供应商登录；`/reports/geapm*` → 内嵌登录页；其它 → 主登录）。
- 近期把接口超时延长到约 2 分钟（适配大报表）。

### 6.3 `service/index.js` — 业务 API

薄封装：`rest.get/post/put(urls.xxx, params)`。有一个 `serializeArrayParams` 把数组参数转逗号串，
避免 axios 序列化成 `key[]=1&key[]=2`。

### 6.4 分模块请求（近期改造）

效益分析页从"一个大请求"改为**按模块独立请求 + 模块级状态**，单模块失败不拖垮整页——这是理解该页代码的关键。

---

## 第七章 · 认证体系（三套登录）

这是本项目最需要"完整解析"的部分，因为它决定了为什么很多页面都有额外的登录逻辑。

### 7.1 普通登录（login）

- 账号密码登录，用 crypto-js AES 加密拼接串 + base64，请求自身后端。
- 附带 **bypassLogin**：用加密串请求主 Web 应用旁路登录接口，带 `withCredentials: true` 让主 Web 的会话 cookie 写入浏览器；
  另从响应头手动补设会话 cookie（本地开发带 `domain=localhost` 跨端口，生产同域不指定）。
  bypassLogin 失败只告警、不阻断本项目登录。

### 7.2 供应商扫码登录（vender）

- `qrcode.react` 生成二维码，stompjs + sockjs-client 连 WebSocket；
- 移动端扫码确认后，Web 端收到消息自动完成登录——安全性与便捷性兼顾。

### 7.3 内嵌 / 本地版免登录（geapm + appraisal/*Local）

- 本地版评估页（效益/采购）不走登录：`tokenReady` 初始看缓存里有没有 token，
  没有就监听父窗口 `message`，收到约定类型的 token 存入缓存后放行。
- `Root.js` 把这些路径列入白名单，无 token 也能渲染。

### 7.4 内嵌会话治理

`GeApm.jsx` 监听 iframe 的 postMessage：`navigate`（解析成 pathname+search 后 push）、`go-back`（history.goBack）、
`not-found`、`session-expired`（跳登录）、主题相关消息。会话过期/登出时清理两端状态。

---

## 第八章 · 内嵌外壳页（GeApm）

`src/views/geapm/` 是自成一体的子系统，自带 `DESIGN.md` 设计纲领：

- **结构**：`flex column`，header（logo + 品牌 + 主题开关 + 用户名）与 main 平级；main 内左侧菜单 + 右侧内容卡片。
- **内容卡片**：iframe 铺满（嵌主 Web 应用）或渲染内部 React 路由组件。
- **菜单**：antd `Menu`（inline + inlineCollapsed），数据全部来自 `GeApm.menu.js`（菜单树 + 路由 + 懒加载映射）。
- **设计令牌**：less 顶部一组变量（主色、浅底、文字三级、描边、页面底色），主题设置就是换令牌。
- **逻辑边界**：视觉改动不得碰 URL⇄菜单同步、postMessage 协议、`target="_new"` 拦截、登录跳转。
- **文件**：`GeApm.jsx`（结构与逻辑）、`GeApm.less`（令牌 + 三段样式）、`GeApm.menu.js`（唯一数据源）、`DESIGN.md`（基准）。

> 关键约束：main 必须 `min-height: 0`，否则 flex 子项撑高导致 iframe 溢出。

---

## 第九章 · 构建与测试

- **构建**：`npm start`（scripts/start.js）、`npm run build`（scripts/build.js，homepage `/reports`）、`npm test`（scripts/test.js，Jest）。
- **CI**：根目录 `Jenkinsfile`。
- **目录别名**：`@views`、`@` 等在 config 里配（webpack + jest moduleNameMapper）。
- **代码分割**：全部页面走 `@loadable/component`，按 webpackChunkName 分包。
- **测试**：CRA 风格 jest + @testing-library/react。
- **部署前缀**：`/reports`，所有绝对资源路径与后端 `/api`、`/zuul`、`/sample*` 网关路径强相关。

---

## 第十章 · 一句话读懂一次运行

用户打开 `/reports/...` → Root.js 检查 `sample-token` 或白名单，未登录则重定向登录（普通/扫码）→
登录时顺便 bypassLogin 打通主 Web 会话 → 渲染 loadable 页面 → 页面经 `service/index.js` 调 `urls/url.js` 里的网关接口取数，
echarts 渲染图表，必要时导出 Word → 若从大屏/桌面端内嵌打开，则走 `/geapm` 外壳页，用 postMessage 同步导航、主题与会话，
本地版评估页则用 postMessage 收 token 免登录。

---

## 第十一章 · 功能清单：这个平台到底给谁用、能做什么

前面几章按"代码结构"讲，这一章反过来按**用户视角**列功能——先知道系统提供什么能力，再去代码里找落点。

### 11.1 面向的三类使用者

| 使用者 | 入口路由 | 他能做的事 | 承载模块 |
| --- | --- | --- | --- |
| 院内管理人员 | `/`、`/asset-overview`、`/apm-home`、`/zkb-home` | 看资产总览、超期/临期预警、护理首页、智康宝首页 | home / apm-home / zkb-home |
| 设备 / 科室分析员 | `/benefitAnalysis`、`/officebenefit`、`/operationRoomBenefit` | 单台设备效益分析、科室绩效、手术室绩效，导出 Word / Excel | benefit |
| 评估决策者 | `/appraisal/benefit/:deviceId`、`/appraisal/purchase/:deviceId` | 效益评估、采购评估（各含线上版 + 本地版） | appraisal |
| 质控人员 | `/qc-calendar`、`/RadQCBoard`、`/device-expiry` | 质控任务日历、放射科质控大屏、设备效期 | qc-calendar / radiologyQCDashboard / device-expiry |
| 供应商 | `/vender`、`/venderLogin` | 扫码登录后台、采购信息、问卷调查 | vender / purchaseInfo / survey |
| 内嵌使用者 | `/geapm`、`/asset-ruijin/*`、`/dispensing-center` | 在别家系统外壳里用菜单切页、看单院定制页、无人值守监控 | geapm / rui-jin / dispensing-center |

### 11.2 按能力归类（功能 → 代码落点）

| 能力 | 具体做什么 | 代码落点 / function |
| --- | --- | --- |
| 认证 | 账号密码登录 + AES 加密 + 旁路登录主 Web | `views/login/Login.jsx` → `bypassLogin()` |
| 认证 | 供应商扫码登录（二维码 + WebSocket 移动端确认） | `views/vender/` + stompjs / sockjs-client |
| 认证 | 内嵌/本地版 postMessage 收 token 免登录 | `views/appraisal/*Local.jsx` → `message` 监听 + `tokenReady` |
| 导航 | 路由懒加载 + 登录白名单门禁 | `routers/routes.js` + `routers/Root.js` |
| 内嵌外壳 | 菜单树 + iframe / 内部路由双轨渲染 | `views/geapm/GeApm.jsx` → `getPageState()` |
| 内嵌外壳 | 主题切换（默认 / 主色），推给 iframe | `GeApm.jsx` → `handleThemeChange()` / `postThemeToIframe()` |
| 内嵌外壳 | URL ⇄ 菜单同步、go-back / navigate 消息 | `GeApm.jsx` → `handleMessage()` |
| 内嵌外壳 | 同源 iframe 内 `target="_new"` 链接拦截 | `GeApm.jsx` → `handleIframeLoad()` → `interceptClicks()` |
| 数据 | 双 axios 实例 + 401/403 前缀分流 | `urls/axios.js` → 响应拦截器 |
| 数据 | 数组参数转逗号串（避免 `key[]=1`） | `service/index.js` → `serializeArrayParams()` |
| 数据 | 分模块独立请求、模块级 loading / error | `views/benefit/index.jsx` |
| 报表 | 报告导出 Word（docx + 模板 + html2canvas） | `views/benefit/docx.jsx`、`ExcelExport.jsx` |
| 可视化 | echarts 图表（科室绩效、品牌分布等） | `views/benefit/`、`views/appraisal/components/` |

> 读代码的方法：拿到一个功能，先在 11.2 表找到代码落点，再看第十二章对应的 function 逐解，最后看第十三章理解原理。

---

## 第十二章 · 源码逐解：15 个关键 function 怎么写的

本章全部取自真实源码，函数名与代码形态原样保留（变量名脱敏为通用称谓）。按"认证 → 导航外壳 → 数据层"分组，每个 function 讲清**输入 / 做什么 / 为什么**。

### 12.1 认证与门禁（4 个）

**① `bypassLogin(loginName, password)` — 旁路登录主 Web**（`views/login/Login.jsx`）

```js
const bypassLogin = async (loginName, password) => {
  try {
    const query = `${loginName}&PASS=123${password}`;
    const encrypted = CryptoJS.AES.encrypt(query, BYPASS_SECRET_KEY).toString();
    const paramStr = window.btoa(encrypted);
    const res = await axios.post(
      `${GEAPM_BASE_URL}/web/bypassLogin?paramStr=${paramStr}`,
      null,
      { withCredentials: true }
    );
    const jsessionid = res.headers.jsessionid;
    if (jsessionid) {
      const isDev = window.location.hostname === "localhost";
      document.cookie = isDev
        ? `JSESSIONID=${jsessionid}; path=/; domain=localhost`
        : `JSESSIONID=${jsessionid}; path=/`;
    }
  } catch (err) {
    console.warn("bypassLogin failed (不影响 bi-react 登录):", err);
  }
};
```
- **做什么**：把账号密码拼成约定串 → AES 加密 → base64 → POST 主 Web 旁路登录接口。
- **两个关键**：`withCredentials: true` 让浏览器自动写入服务端 `Set-Cookie`；再从响应头 `jsessionid` 手动补一次 cookie，兼容服务端没下发 `Set-Cookie` 的情况。
- **为什么有 `isDev` 分支**：本地开发时本项目在 `:3002`、主 Web 在 `:8080`，cookie 默认不跨端口，`domain=localhost` 才能共享；生产同域部署不能带 domain。
- **为什么 catch 里只 warn**：旁路登录是"附加能力"，失败不能挡住本项目自己的登录——这是生产可用性的硬约束。

**② `tokenReady` 初始化 + postMessage 监听**（`views/appraisal/BenefitAppraisalLocal.jsx`）

```js
const [tokenReady, setTokenReady] = useState(function () {
  return !!localStorage.getItem("hc-apm-token");
});

useEffect(function () {
  if (tokenReady) return;
  function handleMessage(event) {
    if (event.data && event.data.type === "HC_APM_TOKEN" && event.data.token) {
      localStorage.setItem("hc-apm-token", event.data.token);
      setTokenReady(true);
    }
  }
  window.addEventListener("message", handleMessage);
  return function () { window.removeEventListener("message", handleMessage); };
}, [tokenReady]);
```
- **做什么**：本地版评估页不走登录——先看缓存有没有 token，没有就监听父窗口 `message`，收到 `HC_APM_TOKEN` 存缓存并放行。
- **为什么初值不是 `false`**：若无条件 `false`，即使缓存已有 token 也会白等一条永远不会来的消息；初值取自缓存能"秒放行"。
- **为什么依赖数组放 `tokenReady`**：拿到 token 后 `if (tokenReady) return` 直接卸载监听，避免重复注册与多次写入。

**③ `Root` 登录门禁**（`routers/Root.js`）

```js
const whiteList = [
  "/login", "/venderLogin", "/asset-ruijin", "/dispensing-center",
  "/purchaseInfo", "/geapm",
  "/appraisal/benefitLocal", "/appraisal/purchaseLocal",
];
const referrer = useMemo(() => {
  const pathname = props.location.pathname;
  if (~pathname.indexOf("/vende")) return "/venderLogin";
  return "/login";
}, [props.location]);
const checkRouteState = localStorage.getItem("hc-apm-token");
let pass = false;
if (whiteList.some((item) => props.location.pathname.indexOf(item) > -1)) pass = true;
// 有 token 或命中白名单 → renderRoutes；否则 <Redirect to={{ pathname: referrer, referrer: pathname }} />
```
- **做什么**：白名单 + token 双条件门禁；`/vende*` 路径去供应商登录页，其余去普通登录页；重定向时把原路径放进 `referrer`，登录后能回跳。
- **为什么用 `indexOf` 而不是精确等于**：`/asset-ruijin/:hospitalName/*`、`/vender/*` 是嵌套路由，前缀匹配才能覆盖子路径。

**④ `serializeArrayParams(params)`**（`service/index.js`）

```js
const serializeArrayParams = params => {
  const result = { ...params };
  Object.keys(result).forEach(key => {
    if (Array.isArray(result[key])) result[key] = result[key].join(",");
  });
  return result;
};
```
- **做什么**：把数组参数拼成逗号串再交给 axios。
- **为什么**：axios 默认把 `[1,2]` 序列化成 `key[]=1&key[]=2`，后端按逗号串解析就取不到值；这里统一在 service 层收敛，页面不用关心。

### 12.2 内嵌外壳 GeApm（6 个）

**⑤ `getMenuKeyFromPath(pathname)`** — 从 `/geapm/{menuKey}` 提取菜单键，非该前缀返回 `null`。用 `indexOf(prefix)===0` 手写而非正则，因为路径形态固定、性能开销更低。

**⑥ `findByMenuKey(menuKey)`** — 两层遍历 `MENU_CONFIG`（父项 + children），命中返回 `{ item, parentKey }`。返回 `parentKey` 是为了让选中子项时父菜单自动展开。

**⑦ `getPageState(menuKey)`** — 外壳的"路由决策核心"：

```js
function getPageState(menuKey) {
  var result = menuKey ? findByMenuKey(menuKey) : null;
  if (result) {
    var entry = result.item;
    if (entry.route) return { currentUrl: entry.route, internalRoute: entry.route };
    if (entry.url)   return { currentUrl: entry.url, internalRoute: null };
  }
  return { currentUrl: DEFAULT_PAGE,
           internalRoute: ROUTE_COMPONENTS[DEFAULT_PAGE] ? DEFAULT_PAGE : null };
}
```
- **做什么**：菜单项配 `route` → 走内部 React 组件（不刷 iframe）；配 `url` → 走 iframe；都没配 → 回默认页。
- **为什么这个是理解 GeApm 的钥匙**：整个外壳就是"同一个菜单，两种渲染方式"——`internalRoute` 有值渲染 `React.createElement(ROUTE_COMPONENTS[internalRoute], { embedded: true })`，无值才渲染 `<iframe>`。

**⑧ `postThemeToIframe(nextTheme)` / `handleThemeChange(nextTheme)`** — 主题切换：先 `setTheme` + 写 `localStorage`，再 `postMessage({ type: 'geapm:theme', theme }, '*')`；用 `*` 是因为 iframe 可能跨域、origin 未知。

**⑨ `handleMessage(event)`（导航消息）** — 三类消息各走各的分支：
- `go-back` → `history.goBack()`；
- `geapm:theme-request` → 补发当前主题（解决"iframe 加载完成后才注册监听"的时序漏洞，避免首帧无主题）；
- `navigate` → `new URL(url, origin)` 解析成 `pathname + search`，写进 `iframeClick` 查询参数再 `history.push`。

**⑩ `handleIframeLoad()` → `interceptClicks()`** — 同源 iframe 的链接劫持：向上遍历 `target` 找到 `<a>`，只拦 `target="_new"` 的链接，`new URL(href, iframeDoc.baseURI).pathname` 解析后 `window.postMessage({ type: 'navigate', url }, '*')`，与跨域场景共用同一条处理链路。跨域时注入失败静默跳过，依赖 iframe 内页面自己发消息。

### 12.3 数据层（2 个）

**⑪ 双 axios 实例的响应拦截**（`urls/axios.js`）

```js
// 401/403 按 pathname 前缀分流
if (error.response.status === 401 || error.response.status === 403) {
  const isVender = window.location.pathname.startsWith('/reports/vender');
  const isGeapm = window.location.pathname.startsWith('/reports/geapm');
  const redirect = encodeURIComponent(window.location.href);
  if (isVender)      window.location.assign("/reports/venderLogin?redirect=" + redirect);
  else if (isGeapm)  window.location.assign("/reports/login?redirect=" + redirect);
  else               window.location.assign("/geapm/login.xhtml?redirect=" + redirect);
}
```
- **做什么**：`instanceReturnData` 拦截器返回 `response.data.data`，`instanceReturnresponse` 返回 `response.data`——两个实例对应两种后端返回结构；401/403 时按前缀跳不同登录页。
- **为什么前缀判断要收口**：三个分支必须 `if / else if / else` 串成一条，否则"供应商页 401"可能同时命中通用分支跳错登录页。
- **配置细节**：`timeout = 120 * 1000`（适配大报表）；请求拦截给每个 header 加 `authorization`（token）、`uuid`、`version`（与后端校验匹配）。

**⑫ `rest.get(url, data, list, config)`** — 薄封装：把 `data` 放 `params`、`list` 传给拦截器（决定返回整包还是 `data`）、`baseURL` 可从 config 临时覆盖（本地版切接口基址就靠它）。

### 12.4 GeApm 的渲染拼装（3 个）

**⑬ `iframeSrc` / `fullUrl` / `iframeKey` 三段拼装**（`GeApm.jsx`）

```js
const baseUrl = currentUrl.startsWith("/dashboard/") ? window.location.origin : GEAPM_BASE_URL;
const iframeSrc = iframeClick
  ? (iframeClick.startsWith("http") ? iframeClick : GEAPM_BASE_URL.replace("/geapm", "") + iframeClick)
  : `${baseUrl}${currentUrl}`;
const fullUrl = `${iframeSrc}${iframeSrc.includes("?") ? "&" : "?"}_embedded=1`;
const iframeKey = iframeClick || fullUrl;
```
- **做什么**：决定 iframe 的最终 `src`；`_embedded=1` 告诉被嵌页面"你正在外壳里"；`iframeKey` 赋给 `<iframe key>`——URL 变化时强制重建 iframe，避免旧页面状态残留。

**⑭ `handleOpenChange(keys)`** — 菜单展开只保留最后一个：`setOpenKeys([keys[keys.length - 1]])`，实现"同一时间只展开一个子菜单"。

**⑮ `handleMenuClick(e)`** — `logout` 特殊处理（清 token + 清 JSESSIONID cookie + 带 `referrer` 跳登录）；其余 key 遍历 `MENU_CONFIG` 命中后 `history.push("/geapm/" + key)`，把点击转成 URL 变化，再由 `handleMessage` / URL effect 统一驱动页面——**点击不直接改 iframe，URL 才是唯一数据源**。

---

## 第十三章 · 原理深挖：六个机制为什么这么设计

### 13.1 为什么"URL 是唯一数据源"

GeApm 里菜单点击、浏览器前进后退、iframe 内导航，最后都归并成"改 URL → effect 读 URL → 算 `getPageState` → 渲染"。好处：
- 浏览器前进后退天然生效，不用自己维护历史栈；
- 刷新页面能还原到同一个菜单（`getMenuKeyFromPath` 从 pathname 反解）；
- `iframeClick` 放查询参数，分享链接即可复现同一个 iframe 页面。
代价是每次导航都要重新拼 key 重建 iframe，但换来的是状态一致性——在多入口内嵌场景里这笔交易很划算。

### 13.2 为什么主题要"令牌化 + 双端同步"

外壳主题固定为新主题，切换只改**被嵌页面**的配色。机制是：`handleThemeChange` 本地存 `localStorage` + `postMessage` 推给 iframe；iframe 每次 reload 会丢状态，所以有两道补发——`handleIframeLoad` 加载完成后补发一次，iframe 主动发 `geapm:theme-request` 时再补发一次。**时序兜底**是这里的精髓：不能假设"外壳先注册监听、iframe 后发消息"。

### 13.3 为什么三套登录并存

| 登录 | 面向 | 凭据载体 | 为什么不能合并 |
| --- | --- | --- | --- |
| 普通登录 | 独立访问者 | `hc-apm-token`（localStorage）+ 旁路 JSESSIONID | 主 Web 是另一套会话，必须旁路打通 |
| 扫码登录 | 供应商 | WebSocket 消息确认后的 token | 移动端确认是业务要求，密码登录替代不了 |
| postMessage 免登录 | 本地版 / 内嵌 | 父窗口传入的 token | 嵌在桌面端里没有登录入口，只能由宿主注入 |

三套登录邦在同一个 `Referrer` 回跳约定上：任何一套失败/过期，最终都归到 `/login`（或 `/venderLogin`）并带上来源路径。

### 13.4 为什么 401 分流按 pathname 前缀

一个前端仓库部署在 `/reports` 下，同时服务普通页、供应商页、内嵌页，它们各自的登录页不同。响应拦截器拿不到"这个请求是哪个页面发的"的显式标记，只能用 `window.location.pathname` 当前前缀反推。这是**没有上下文传递时的工程折中**，代价是路径规则必须和路由表同步维护。

### 13.5 为什么分模块请求

效益分析页字段多、接口慢。旧实现一个大请求，任一子接口失败整页空。改成按模块独立请求 + 模块级 `loading/error` 后：
- 单模块失败只显示该模块的错误态，其他模块照常渲染；
- 各模块可并行发起，首屏不必等最慢的那个；
- 每个模块能单独重试。
这是本项目里**最值得复用的健壮性改造**（单文件 +329/-310 行）。

### 13.6 为什么图表与卡片有两类显隐规则

- 计量、盘点类卡片：**按值判断**——值为 0 不显示、大于 0 显示，不受配置控制（因为没有就是没有，配置项管不着）；
- 巡检、保养、质控、维修类卡片：**按配置项显示**——配置里有就显示、没有就隐藏，不看值（因为即使值为 0，"该做这项保养"这件事仍要提示）。
两类业务的语义不同，不能用一套规则统一——这是"领域知识决定代码形态"的典型例子。

---

## 第十四章 · 复用性：哪些能搬、怎么搬、搬到哪

本章把上面的机制抽象成**可迁移的组件/模式**，并标注迁移时要改什么。这套项目里被复用的东西，大多已经以"纯函数 + 数据配置"的形态存在，搬起来成本不高。

| 机制 | 源码形态 | 可复用等级 | 搬到别的项目要改什么 |
| --- | --- | --- | --- |
| 路由门禁 + 白名单 | `Root.js` 的 `whiteList` + `referrer` | ⭐⭐⭐ 直接搬 | 换白名单路径、换 token key、换登录页地址 |
| `serializeArrayParams` | 纯函数，无依赖 | ⭐⭐⭐ 原样搬 | 无——任何 axios 项目都能用 |
| postMessage 协议 | `GeApm.jsx` 的 `handleMessage` 分支 | ⭐⭐⭐ 抽象成 hook | 换消息 `type` 常量、换 URL 归一化规则 |
| 主题令牌化 | less 变量 + `localStorage` + 双向 postMessage | ⭐⭐ 按框架改 | 把 less 变量换成 CSS 变量 / design token；保留"请求-补发"双保险 |
| 旁路登录 `bypassLogin` | 单个 async function | ⭐⭐ 按后端改 | 换加密密钥来源（走环境变量，别硬编码）、换接口路径、换 cookie 域名策略 |
| 分模块请求 + 模块级状态 | `views/benefit/index.jsx` 的组织方式 | ⭐⭐ 按页面改 | 保留"每模块独立 loading/error/重试"的结构 |
| 内嵌外壳双轨渲染 | `getPageState` + `iframe` / `ROUTE_COMPONENTS` | ⭐⭐ 按菜单改 | 换 `MENU_CONFIG` 数据源、`ROUTE_COMPONENTS` 映射表 |
| 卡片两类显隐规则 | 业务组件内的判断 | ⭐ 领域绑定 | 只搬"按语义分两类"的思路，具体类别按新业务重定 |

### 14.1 最值得抽成公共库的三件

1. **postMessage 导航协议**（第 12.2 节 ⑨ ⑩）：把 `navigate` / `go-back` / `theme` / `session-expired` 的消息类型、URL 归一化、点击劫持封装成一个 `useEmbeddedFrame(iframeRef, { onNavigate, onExpired })` hook。宿主只需提供回调，不用重复写 `addEventListener`。
2. **旁路登录器**：把 `bypassLogin` 抽成 `@utils/bypass-login`，密钥从环境变量注入，cookie 域名策略用"是否 localhost"自动判定。任何"嵌入别家系统要免登录"的场景都能接。
3. **接口分流拦截器**：把 `urls/axios.js` 的 401/403 前缀分流做成 `createSmartAxios({ routes: [...], tokenKey })`，前缀规则作为配置传入，而不是写死在拦截器里。

### 14.2 复用时的三个"别搬错"

- ❌ **别把 `alert` 调试语句一起搬**（生产仓库曾遗留过，见更新清单第九章反模式）——抽公共库时是清理的最佳时机。
- ❌ **别把本地版接口基址带进线上版**——两套基址要在配置层隔离，`rest.get` 的 `config.baseURL` 覆盖能力正是为此。
- ❌ **别把两类卡片规则合并**——复用结构、不复用判断条件；判断条件属于业务语义，强搬会出错。

### 14.3 与本组其他文档的关系

- 想知道**近期改了什么、更新生产怎么操作**：见 `docs/PROD-UPDATE-BI-FRONTEND.md`。
- 想知道**旁路登录 / postMessage 在内嵌场景的通用设计**：见同组 APM agent、AG-UI 全链路文档的认证小节。
- 想知道**这边用到的协议式思维**：见「agent」组 `AG-UI-A2UI-*` 文档——postMessage 的消息类型协议，本质和 AG-UI 的事件协议是同一种东西（约定消息格式 + 类型分发）。

---

## 附：去敏说明

项目代号、公司与客户名、具体医院名、内网域名、人员邮箱、需求单号均已泛化或移除；
路由、组件名、接口分组、配置键、函数名、技术机制保留原样以确保可定位代码与指导复用。
