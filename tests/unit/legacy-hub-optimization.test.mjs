/**
 * legacy-hub-optimization.test.mjs · 存量工作台整体优化守卫（12/02 轮）
 * ===============================================================
 * 用户诉求：「优化升级功能模块组件，以及优化整个 menu 下面的所有内容」。
 * 钉死本轮修掉的真实缺陷，防止生成器重跑 / 手工改动带回：
 *   1. 项目详情页双层 sticky 导航遮挡工作台入口；
 *   2. 模块详情展开后六连「未抽取到」空态重复；
 *   3. 「查看源码」不定位到具体文件；
 *   4. LegacyMethods 失效链接 + Markdown 星号原样显示；
 *   5. 项目卡片重复「源项目未提供描述」占位。
 *
 * ⚠ 不做 i18n（用户 11/17 约定）：守卫文本为中文直给。
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { ok, eq } from './harness.mjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8')

export default [
  ['项目页双层 sticky 导航分层，工作台入口不再被业务域 tab 盖住', () => {
    const gen = read('scripts/legacy-port-react.mjs')
    ok(gen.includes('top: 46px'), '生成器没把业务域 tabbar 下移一个导航高度')
    ok(gen.includes('z-index: 4'), '生成器没降低业务域 tabbar 层级')
    /* 47 个生成页都要带分层样式（生成器是唯一真源，重跑后必须全量生效） */
    const dirs = fs.readdirSync(path.join(ROOT, 'src/pages/legacy'), { withFileTypes: true })
      .filter((e) => e.isDirectory()).map((e) => e.name)
    eq(dirs.length, 47, '存量页面数变化，需同步守卫')
    let layered = 0
    for (const d of dirs) {
      const scss = read(`src/pages/legacy/${d}/index.scss`)
      if (scss.includes('top: 46px') && scss.includes('z-index: 4')) layered += 1
    }
    eq(layered, 47, '有项目页缺双层 sticky 分层样式（生成物被手改或生成器未重跑）')
  }],

  ['模块详情六连空态收拢：全空时不画结构化规格块', () => {
    const src = read('src/pages/LegacyModules/index.jsx')
    ok(/const hasSpec = columns\.length > 0/.test(src), '缺少 hasSpec 判定')
    ok(src.includes('{hasSpec && <div className="lm-detail__specs">'), '结构化规格块未收进 hasSpec 条件')
    /* 保留真实规格时的展示，不能把整块删掉 */
    ok(src.includes('未抽取到列（该模块不是表格形态）'), '有规格时列区块被误删')
  }],

  ['查看源码按 ?file= 定位到具体文件', () => {
    const modules = read('src/pages/LegacyModules/index.jsx')
    ok(modules.includes('?file=${encodeURIComponent(r.file)}'), '模块详情的源码入口没带 file 参数')
    const source = read('src/pages/LegacySource/index.jsx')
    ok(source.includes("searchParams.get('file')"), '源码页没接收 file 参数')
    ok(/fileIndex[\s\S]{0,200}findIndex/.test(source), '源码页没按路径选中对应模块')
    ok(source.includes('activeIndex'), '源码页选中态没接 file 命中结果')
  }],

  ['好方法页无失效链接、无 Markdown 星号原样显示', () => {
    const src = read('src/pages/LegacyMethods/index.jsx')
    ok(!src.includes("navigate('/legacy/vehicle-config')"), '车型配置中心失效链接（Vue 子应用路由）复活')
    ok(src.includes("navigate('/legacy/e-commerce-wap')"), '失效链接没换成真实存在的样板项目')
    /* JSX 渲染文本里不该有 ** 包裹（文件头注释里的 ** 不算渲染） */
    const body = src.slice(src.indexOf('return ('))
    ok(!/\*\*[^*\n]+\*\*/.test(body), '好方法页仍有 Markdown ** 星号原样显示')
  }],

  ['项目卡片不再重复「源项目未提供描述」占位', () => {
    const src = read('src/pages/LegacyIntro/index.jsx')
    ok(!src.includes("{p.description || '源项目未提供描述'}"), '卡片仍用重复的占位描述')
    ok(src.includes('{p.description && <p className="legacy-intro__desc">'), '无描述时没有条件隐藏描述行')
  }],
]
