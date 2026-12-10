/**
 * tests/unit/gallery-refs.test.mjs · 大屏画廊「运行时契约」守卫
 * ===============================================================
 * 背景：画廊 24 个组件原先用 `const refs = { e1: useRef(null) }` 装 ref，
 * 违反 react-hooks v7（对象字面量内调 hook + 渲染期读 ref），CI 门禁被 246 条错误阻塞。
 * 已统一改为 `useRef({})` + 回调 ref，effect 里读 DOM 元素。
 *
 * 为什么必须有守卫：那次批量改写曾出现 `refs.current.current.x`（二次替换），
 * lint 全绿但所有图表容器都拿不到节点——**编译通过 ≠ 运行时正确**。
 * 本机浏览器属于用户个人环境，不得擅自拉起（见 scripts/lib/browser-gate.mjs），
 * 所以用纯 Node 把「ref 形态 + 图表初始化 + 渲染期副作用 + 布局铁律」钉死。
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { ok, eq } from './harness.mjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const GALLERY = path.join(ROOT, 'screen-app', 'src', 'bigscreen', 'gallery')
const COMPONENTS = path.join(GALLERY, 'components')

const files = fs.readdirSync(COMPONENTS, { withFileTypes: true })
  .filter((d) => d.isDirectory() && /^Screen\d+$/.test(d.name))
  .map((d) => ({ name: d.name, file: path.join(COMPONENTS, d.name, 'index.jsx'), src: fs.readFileSync(path.join(COMPONENTS, d.name, 'index.jsx'), 'utf8') }))
/* LegacyScreen.jsx 已作为死代码删除（导入了不存在的 scss、且全库无引用）。
   这里不再硬编码它——守卫必须跟随真实文件状态，否则删文件反而让测试崩。 */

/** 从 JSX 里取所有 ref={...} 表达式 */
const refAttrs = (src) => [...src.matchAll(/ref=\{([^}]+)\}/g)].map((m) => m[1].trim())

export default [
  ['画廊组件齐全（Screen01~30）', () => {
    eq(files.length, 30, '画廊组件数量不对')
    for (const f of files) ok(f.src.includes('export default function'), `${f.name} 没有默认导出组件`)
  }],

  ['不允许二次 .current（批量改写曾让所有图表容器失效）', () => {
    for (const f of files) {
      ok(!f.src.includes('refs.current.current'), `${f.name} 出现 refs.current.current——ref 拿不到 DOM 节点`)
      ok(!/\.current\.current\b/.test(f.src), `${f.name} 出现双重 .current`)
    }
  }],

  ['ref 容器只能用 useRef({}) 建，禁止对象字面量 / 回调内调 hook', () => {
    for (const f of files) {
      ok(!/const refs\s*=\s*\{\s*\w+\s*:\s*useRef/.test(f.src), `${f.name} 又在对象字面量里调 useRef`)
      ok(!/refs\[[^\]]+\]\s*=\s*useRef\(/.test(f.src), `${f.name} 又在回调里调 useRef`)
      const m = f.src.match(/const refs\s*=\s*([^\n]+)/)
      if (m) eq(m[1].trim(), 'useRef({})', `${f.name} 的 refs 容器声明不合规`)
    }
  }],

  ['JSX 里碰到 refs 的 ref 属性必须是回调写法', () => {
    for (const f of files) {
      for (const expr of refAttrs(f.src)) {
        if (!expr.includes('refs')) continue
        ok(/^Reflect\.|^\(el\)\s*=>/.test(expr) || expr.startsWith('(el)'),
          `${f.name} 的 ref={${expr}} 不是回调 ref（渲染期读 ref 会被守卫拦下）`)
      }
    }
  }],

  ['图表初始化：用 refs 容器的组件必须收 DOM 元素，用具名 ref 的仍收 ref', () => {
    for (const f of files) {
      const initBody = f.src.match(/const initChart = \([^)]*\)\s*=>\s*\{([\s\S]*?)\n\s{4}\}/)
      if (!initBody) continue
      if (f.src.includes('const refs = useRef({})')) {
        /* 容器版：effect 里传的是 refs.current.X（DOM 元素），再读 .current 必为 undefined */
        ok(!initBody[1].includes('const el = ref.current'),
          `${f.name} 的 initChart 读 ref.current 会拿到 undefined`)
      } else {
        /* 具名 ref 版：传的就是 ref 对象，读 .current 才是正确的 */
        ok(initBody[1].includes('const el = ref.current'),
          `${f.name} 用具名 ref 却没在 initChart 里读 .current`)
      }
    }
  }],

  ['render 期间不调用 Math.random / Date.now（SSR 与浏览器一致）', () => {
    for (const f of files) {
      const start = f.src.indexOf('export default function')
      const ret = f.src.indexOf('\n  return (', start)
      if (start < 0 || ret < 0) continue
      let render = f.src.slice(start, ret)
      /* useEffect / useLayoutEffect 回调里的随机数用于动画，只在浏览器 effect 阶段跑，
         不属于 render；先把整段 effect 移除，再检查真正的渲染路径。 */
      render = render.replace(/use(?:Layout)?Effect\(\(\)\s*=>\s*\{[\s\S]*?\n\s{2,6}\}, \[[^\]]*\]\)/g, '')
      ok(!/Math\.random|Date\.now/.test(render), `${f.name} 在 render 期间调用了不确定函数`)
    }
  }],

  ['未用的 Option 工厂参数已清掉（声明顺序/immutability 守卫）', () => {
    for (const f of files) {
      for (const m of f.src.matchAll(/const (\w+Option) = \((\w+)\) => \(\{/g)) {
        const bodyStart = m.index
        const body = f.src.slice(bodyStart, bodyStart + 3000)
        ok(body.includes(m[2]), `${f.name} 的 ${m[1]} 声明了未使用的参数 ${m[2]}`)
      }
    }
  }],

  ['大屏壳保持等比 contain 缩放与 flex 最小高度铁律', () => {
    const shell = fs.readFileSync(path.join(COMPONENTS, 'ScreenShell.scss'), 'utf8')
    ok(shell.includes('min-height: 0'), 'ScreenShell 的 canvas-wrap 缺 min-height: 0（flex 子项会撑破）')
    ok(shell.includes('transform-origin: top left'), 'ScreenShell 丢了大屏缩放基点')
    const jsx = fs.readFileSync(path.join(COMPONENTS, 'ScreenShell.jsx'), 'utf8')
    ok(/Math\.min\(w \/ FIXED_WIDTH, h \/ FIXED_HEIGHT\)/.test(jsx), '大屏不再按 contain 等比缩放')
    ok(/ResizeObserver/.test(jsx), '大屏不再响应容器尺寸变化')
  }],

  ['相关页面不隐藏滚动条、不把横向内容裁在无滚动容器里', () => {
    const dirs = [
      path.join(ROOT, 'src', 'pages', 'legacy'),
      path.join(ROOT, 'src', 'components', 'LegacyDomainView'),
      path.join(ROOT, 'src', 'components', 'LegacyMethods'),
      GALLERY,
    ]
    let checked = 0
    for (const dir of dirs) {
      for (const name of fs.readdirSync(dir)) {
        const p = path.join(dir, name)
        if (!fs.statSync(p).isDirectory() || !fs.existsSync(path.join(p, 'index.scss'))) continue
        const css = fs.readFileSync(path.join(p, 'index.scss'), 'utf8')
        checked += 1
        ok(!/::-webkit-scrollbar[\s\S]{0,80}display\s*:\s*none/.test(css),
          `${p} 隐藏了滚动条（用户看到的横向内容将无法滚动）`)
      }
    }
    ok(checked > 0, '没有检查到任何页面样式文件')
  }],
]
