# 项目内容防抓取手册

<!-- doc-time-meta -->
> 🕐 生成时间：2026-12-10 ｜ 最后升级修改：2026-12-10

> 面向本项目 contributor：怎么让别的 AI / 脚本少抓、怎么知道抓没抓、抓到了怎么处理。
> 先说实话：**没有绝对防住的办法**。内容只要交付给浏览器或本地进程，就能被读走。
> 这套方案做的是分层抬高成本 + 留一条溯源线索，不是安全边界。

## 1. 三层防线与各自能挡什么

| 层面 | 手段 | 能挡 | 挡不住 |
| --- | --- | --- | --- |
| 本地源码 | `.cursorignore` / `.claudeignore` / `.windsurferignore` + `.env` 外置 | Cursor / Claude Code / Windsurf 等主流工具建索引时跳过敏感文件 | 有文件系统权限的人主动 `cat`；不遵守 ignore 约定的脚本 |
| 站点页面 | `public/robots.txt` + `X-Robots-Tag` + HTML meta | 合规爬虫、搜索引擎收录、AI 训练取样 | 伪造 UA 的脚本；直接 curl 的抓取器 |
| 数据接口 | 登录鉴权 + 按用户授权 + 限流 + 审计 | 批量拉数据的真实攻击面 | 已授权用户把看到的内容再复制出去 |

最后一行是硬约束：**前端 bundle 里的数据，用户和脚本全能拿到**。真正不想被拿走的内容必须留在后端鉴权后面，代码混淆只降可读性，不构成防护。

## 2. 本项目已落地的配置

| 文件 | 作用 |
| --- | --- |
| `.cursorignore` / `.claudeignore` / `.windsurferignore` | 三份字节一致，排除 `.env*`、`.npmrc`、`*.pem` / `*.key`、本机工具缓存与构建产物 |
| `.gitignore` | 原本就忽略 `.env` / `.env.local` / `.env.*.local`，负责版本库侧 |
| `public/robots.txt` | 显式 Disallow 主流 AI 爬虫（GPTBot / ClaudeBot / CCBot / Google-Extended / Bytespider 等），末尾 `User-agent: *` 禁止其余爬虫收录 |
| `vite.config.js` → `noindexResponses()` | dev 注入 `X-Robots-Tag` 响应头；`transformIndexHtml` 注入 `<meta name="robots">`，让静态产物也有声明 |

`X-Robots-Tag` 的值是 `noindex, nofollow, noarchive, nosnippet`。插件只在 `configureServer` 和 HTML 变换阶段做事，不碰路由、别名派生和生产分包。

## 3. Canary token：怎么知道内容被抓走了

### 它是什么

`src/lib/crawlerGuard/canary.js` 里有一个固定串：

```
CNRY-8f4b-2026-v1-guard
```

它**不是密钥**，也不需要保密——恰恰相反，它故意出现在前端 bundle、AI 工作台页面和本手册里。它的价值来自唯一性：正常用户不会复述这串，只有把内容整体抓走再重新发布的站点或 AI 回答才会带上它。

### 怎么查

1. 复制 token（AI 工作台底部「内容溯源标识」卡片有一键复制）。
2. 用精确匹配搜索，比如把 token 粘到 `CANARY_SEARCH_URL`（模块里导出的搜索链接），或直接用搜索引擎 / GitHub Code Search 搜带引号的整串。
3. 看命中来源：外部文档站、问答站、AI 回答截图、代码仓库——命中的地方就是内容流出去了。

### 发现命中后怎么处理

1. 先确认不是本站自己发布的（手册和页面本来就有这串）。
2. 记录命中 URL、时间、截图，判断流出的是哪类内容（文档 / 演示数据 / 源码片段）。
3. 如果流出的是本就不该公开的内容，问题不在 canary，而在第 1 节第 3 层——补后端鉴权，别在前端藏东西。
4. 需要换串时，改 `CANARY_TOKEN` 并在本文件记录新旧值与日期；旧串继续留档，否则历史命中无法对照。

### 注意

- 别把 token 当访问控制用，它没有拦截能力。
- 别在正式对外文档里把它写成「密钥」，会误导人去保密，反而破坏溯源。
- 换 token 后要同步更新本手册里的示例串，否则手册自己就成了过期线索。

## 4. 生产部署补充

`public/robots.txt` 会被原样复制进 `dist/`，静态托管直接可用。

`X-Robots-Tag` 是 dev 中间件写的，静态托管不经过 Vite，所以要连响应头一起生效，在 nginx / 托管平台补一条：

```nginx
add_header X-Robots-Tag "noindex, nofollow, noarchive, nosnippet" always;
```

`always` 不能省，否则错误响应会漏掉这个头。若只想对 HTML 生效，用 `location` 限定；直接全局加更省事。

## 5. 常见误区

- **「加了 robots.txt 就没人抓了」**：robots 是君子协定，恶意脚本根本不看。
- **「前端代码混淆能防抓」**：混淆只让代码难读，浏览器拿到的是可执行的 JS，抓取不受影响。
- **「ignore 文件是权限控制」**：只是工具自愿遵守的约定，同机同用户下 `cat` 照读不误。
- **「canary 能阻断外泄」**：它只能事后告诉你外泄发生了，阻断靠后端鉴权。

## 6. 改动时的守卫

`tests/unit/project-crawler-guard.test.mjs` 钉死了三件事：三份 ignore 存在且字节一致、robots 显式拒绝主流 AI 爬虫、Vite 同时输出 noindex 响应头与 meta。改这几处配置时守卫会跟着报，别只改一半。

相关文档：[AI 工作台学习手册](./AI-WORKSPACE.md) · [AG-UI / A2UI 学习路线](./AG-UI-A2UI-LEARNING.md)
