# src/creative —— 框架无关的创意 demo 合集

<!-- doc-time-meta -->
> 🕐 生成时间：2026-09-30 ｜ 最后升级修改：2026-12-10

88 个纯 canvas 的「算法 + 逐帧绘制」demo，不含任何框架 API。
React 主应用、Vue 子应用、Angular 子应用三份薄壳共用同一份实现。

## 目录

```
src/creative/
├── README.md          本文件
├── index.js           唯一对外入口：汇总出 DEMOS / DEMO_GROUPS
├── groups.js          分组表（唯一手工维护的分组信息）
├── utils/             公共工具
│   ├── math.js        数值：clamp / rand / TAU / hash2 / valueNoise / fbm / makeStepper …
│   ├── canvas.js      画布：BG / makePalette / makeFieldBuffer / fitCanvas …
│   ├── color.js       颜色：hsl2rgb / makeRgbLut …
│   ├── random.js      种子化随机源（mulberry32）
│   └── studio.js      作品台：快照编解码 / 随机构图 / PNG 导出 / 本地预设
└── demos/             每 demo 一文件，按主题分目录
    ├── field/         场与流体（10）
    ├── cellular/      元胞自动机与自组织（14）
    ├── mechanics/     天体与力学（13）
    ├── pattern/       几何与图案（16）
    ├── render/        粒子与渲染（13）
    ├── fractal/       分形与数学（6）
    ├── numeric/       数值与优化（10）
    └── signal/        信号与波形（6）
```

每个分组目录有自己的 `index.js`，导出 `<dir>Demos` 数组 —— **数组顺序即页面左栏顺序**。
`groups.js` 只声明「哪几组、每组叫什么」，`DEMO_GROUPS` 的 `from/to` 由下标累积推导，
所以增删 demo 后不可能算错下标（单测里那条「分组表恰好铺满」现在是一条恒等式）。

## 契约

```js
export default {
  id, title, tag, desc, bg,
  params:  [{ key, label, min, max, step, value }],
  actions: [{ key, label }],
  create(ctx) {
    return {
      resize(w, h)          // ctx 已按 dpr 设好 transform，一律按 CSS px 画
      frame(ts, dt)         // ts = 毫秒时间戳，dt = 秒（薄壳已 clamp 到 ≤ 0.05）
      pointer(kind, x, y)   // kind ∈ 'down' | 'move' | 'up' | 'leave'
      setParam(key, value)
      action(key)
      destroy()
    }
  },
}
```

## 五条硬约定（全是踩过坑才定下来的）

**0. `frame` 的第一个形参永远是 `ts`。**
写成 `frame(dt)` 会让 `dt` 收到毫秒时间戳（几十万），所有物理量瞬间变成天文数字，
而且画面只是「不对劲」不是「报错」，极难定位。ESLint 的 `args: 'after-used'`
本来就不报未使用的尾部形参，所以**不要写 `void ts`**（写了会被 `no-useless-assignment` 拦）。

**1. 逐像素算法先写低分辨率离屏缓冲，再整体放大贴回。**
用 `makeFieldBuffer(scale)`。全屏逐像素（比如 1600×900）每帧算一遍必掉帧。

**2. 写进 `ImageData` 的颜色必须是数值。**
把 `hsla(...)` 这种字符串塞进 `Uint8ClampedArray` 会得到**全黑且不报错**。
用 `hsl2rgb` / `makeRgbLut` 生成 `Uint8Array` 查色表。

**3. 进页面 1.5s 内必须有可见输出。**
探针（`scripts/playground-probe.mjs`）每个 demo 只等 1.5s 就采样画布。
逐帧推进型的 demo 要给足初始进度；「长满之后清空重来」这类设计会让画面有七成时间是黑的 ——
`l-system`（清屏那一瞬全黑）和 `lightning`（闪电只亮 420ms、间隔 900ms）都栽在这条上。

**4. 多实体要按颜色分桶。**
同色线段攒够一批再一次 `beginPath`/`stroke`，不要每个实体一次 —— 几千实体时会掉到个位数帧率。

**5. 随机必须走 `utils/random.js`，不要写 `Math.random()`。**
57 个 demo 的初始布局 / 随机事件靠随机数决定。用 `Math.random` 时薄壳的「重开」只是重建实例，
每次画面都不一样，没法复现某次好看的初始条件。现在统一套路：

```js
import { random, applySeed } from '../../utils/random.js'

let demoSeed = 417          // 模块级：切走再切回来还记得住用户选的种子

create(ctx) {
  applySeed(demoSeed)       // 每次重建都从同一起点开始 → 重开画面可复现
  ...
  setParam(key, v) {
    if (key === 'seed') { demoSeed = v; applySeed(v) }   // 拖滑块 = 换一组初始条件
    ...
  }
}
```

`seed` 作为普通参数声明，且它的 `value` 必须是 `get value() { return demoSeed }`（动态 getter）：
薄壳每次 create 后会遍历 `demo.params` 灌一遍默认值，静态 value 会把用户选的种子冲掉。
用 getter 后灌进来的就是当前种子，三份薄壳零改动。

**注意**：部分 demo 的随机数只在动作里用（如 `spirograph` 的「again」、`julia-set` 的「换一组」），
拖 seed 后要点那个动作才看得出差别；另外一些 demo 的随机决定初始布局，重开即可见。

## 作品台：从「可复现」到「可分享」

seed 解决了「重开能复现」，但只在自己机器上有效。`utils/studio.js` 补上后半程，三端薄壳共用：

| 能力 | 做法 |
| --- | --- |
| 分享链接 | `?pg=<base64url([demoId, values])>`，打开链接直接还原 demo + 全部参数 |
| 随机构图 | 一键随机所有参数（含 seed），随机结果本身也能再分享 |
| 导出 PNG | 先垫一层 `demo.bg` 再贴画布，避免透明像素在图片查看器里变黑底 |
| 收藏当前 | 参数组合存 `localStorage`（键 `creative-playground-presets-v1`，上限 12，同参数去重） |

**链接为什么用 query 不用 hash**：Angular 子应用的路由是 `/#/playground`，写 `#pg=...` 会把路由冲掉直接白屏。
`decodeSnapshot` 仍兼容老的 `#pg=` / 裸 base64 写法，`readSnapshot` 优先读 query、回退 hash。

URL / localStorage 都是用户可编辑的输入，所以所有外部参数都过 `normalizeValues`：
未知 key 丢弃、非数回落默认值、越界夹回 `[min, max]`、按 `step` 对齐、四位小数收尾。
这样手改坏链接只会得到一张参数正常的画，不会让物理 demo 发散。

三端统一的探针选择器新增 `data-pg="shuffle" | "share" | "export" | "preset-save" | "preset-item" | "preset-del" | "toast"`。
守卫 `tests/unit/creative-studio.test.mjs`：88 个 demo 逐个编解码往返、非法 hash 降级、随机器复现、预设增删去重、三端薄壳均接入。

## 三端同步

本目录是唯一真相。`scripts/sync-creative-demos.mjs` 会把整棵树镜像到：

- `micro-apps/vue-app/src/creative/`（原样复制，`.js`）
- `micro-apps/angular-app/src/creative/`（改后缀为 `.ts`，并去掉相对 import 的 `.js`）

**别直接手改那两份拷贝。** 改完源目录跑 `npm run sync:demos`。

## 校验

- `npm test` —— `tests/unit/creative-demos.test.mjs` 用假 2D context 把 88 个 demo 各跑 20 帧；`creative-studio.test.mjs` 看住作品台的快照往返 / 随机复现 / 预设 / 三端接入
- `npm run test:ssr` —— 断言页面真的渲染出分组标题与若干 demo 标题
- `npm run test:browser` —— CDP 逐路由抓 console error
- `node scripts/playground-probe.mjs` —— 逐 demo 点开、采样画布像素、断言参数控件数
