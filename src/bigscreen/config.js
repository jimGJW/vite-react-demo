/**
 * bigscreen/config.js · 大屏模式开关（唯一真源）
 * ===============================================================
 * 数据可视化大屏展厅（展厅 / 编辑器 / 预览）默认不出现在全站：
 *   - 侧边栏不显示「数据大屏」分组；
 *   - 路由不注册，手动访问 /data-viz-* 一律落到 404；
 *   - 空闲预热不加载大屏 chunk。
 *
 * 只有「大屏模式」启动才全部放开。两种打开方式（等价）：
 *   ① 独立命令：npm run dev:screen / npm run build:screen
 *   ② 环境变量：VITE_ENABLE_SCREEN=1 npm run dev（build 同理）
 *
 * ⚠️ 必须用 import.meta.env.VITE_ENABLE_SCREEN 直接属性访问，不能写成
 *    env[SCREEN_FLAG] 这类动态索引 —— Vite 只在构建期静态替换「直接属性访问」，
 *    动态索引会原样保留到产物里，导致 build:screen 与 build 产物完全相同、开关失效。
 *
 * 环境兼容：Vite dev/build 下 import.meta.env 由框架注入；纯 Node 单测
 * （tests/unit 经 alias-loader 动态 import）里 import.meta.env 为 undefined，
 * 用 typeof 守卫安全回退为「关闭」，不抛错。
 */
export const SCREEN_FLAG = 'VITE_ENABLE_SCREEN'

const raw = typeof import.meta.env !== 'undefined'
  ? import.meta.env.VITE_ENABLE_SCREEN
  : undefined

export const SCREEN_ENABLED = raw === '1' || raw === 'true' || raw === true

/** 受开关控制的大屏路由路径（守卫测试与 pageMeta 共用，避免路径散落） */
export const SCREEN_ROUTE_PATHS = [
  '/data-viz-gallery',
  '/data-viz-gallery/:id',
  '/data-viz-editor',
  '/data-viz-preview',
]
