/**
 * legacy-page-interaction.test.mjs · 页面原型「真交互」守卫
 * ===============================================================
 * 用户诉求：「完整输出各个相关项目的相关页面……保证页面不报错」。
 *
 * 这一组守卫专治「看起来能用、其实是摆设」：
 *   1. 列表页的分页必须真的切片，不是只画一个 Pagination；
 *   2. 首页 / 列表 / 详情页的购物车必须能点开、能移除、能结算；
 *   3. 详情页与「其它页面」的操作按钮必须真的响应；
 *   4. 配置页「放弃修改」必须回滚到上次保存的快照；
 *   5. 文档目录切换必须换正文，表单下拉必须用源项目文案；
 *   6. React / Vue 两端同口径，不能一边修一边留旧缺陷；
 *   7. 新增推导函数确定性、非空、脱敏。
 *
 * ⚠ 不做 i18n（用户 11/17 约定）：守卫文本为中文直给。
 */
import { eq, ok, deepEq } from './harness.mjs'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  deriveOptions,
  deriveDocBlocks,
} from '../../src/components/LegacyDomainView/PageProto/data.js'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const RX_PROTO = path.join(ROOT, 'src/components/LegacyDomainView/PageProto/index.jsx')
const VUE_PROTO = path.join(
  ROOT,
  'micro-apps/vue-app/src/components/legacy-page-proto.vue',
)
const rxSrc = fs.readFileSync(RX_PROTO, 'utf8')
const vueSrc = fs.readFileSync(VUE_PROTO, 'utf8')

export default [
  /* ================= React 侧 ================= */

  ['React 列表页分页真的切片', () => {
    ok(/filtered\.slice\(\(page - 1\) \* pageSize/.test(rxSrc), 'React 列表页没有按页码切片')
    ok(/pageSize = 6/.test(rxSrc), 'React 列表页 pageSize 定义缺失')
    ok(/paged\.map\(/.test(rxSrc), 'React 列表页渲染的仍是全量 filtered')
  }],

  ['React 三个原型共用可点开的购物车抽屉', () => {
    ok(/function CartDrawer\(/.test(rxSrc), 'React 缺少共享购物车抽屉')
    ok(/function useCart\(/.test(rxSrc), 'React 缺少共享购物车状态')
    const cartCalls = rxSrc.match(/<CartDrawer[\s\S]*?\/>/g) || []
    ok(cartCalls.length >= 3, `React 购物车抽屉接入次数不足：${cartCalls.length}`)
    const cartButtons = rxSrc.match(/onClick=\{\(\) => setCartOpen\(true\)\}/g) || []
    ok(cartButtons.length >= 3, `React 购物车按钮没有点开抽屉：${cartButtons.length}`)
    ok(/const clear = \(\) => \{[\s\S]*?setItems\(\[\]\)/.test(rxSrc), 'React 结算后没有清空购物车')
  }],

  ['React 操作按钮不是摆设', () => {
    ok(/onClick=\{\(\) => runAction\(a\.label\)\}/.test(rxSrc), 'React 动作按钮没有点击处理')
    ok(/setFeedback\(`已执行：\$\{label\}`\)/.test(rxSrc), 'React 动作按钮没有反馈')
    /* 12/01 去重：「内容列表」表已删（与账户页同源重复），行内查看入口转到详情/订单原型 */
    ok(/<Button[^>]*onClick=\{\(\) => setDetail\(/.test(rxSrc), 'React 详情页没有查看入口')
    ok(!/title="内容列表"/.test(rxSrc), 'React 其它原型又出现了重复的「内容列表」表')
  }],

  ['React 配置放弃修改回滚快照', () => {
    ok(/setSnapshot\(settings\.map/.test(rxSrc), 'React 保存配置没有写快照')
    ok(/setSettings\(snapshot\.map/.test(rxSrc), 'React 放弃修改没有回滚快照')
  }],

  ['React 表单与文档用源项目内容', () => {
    ok(/deriveOptions\(domain, f\)/.test(rxSrc), 'React 表单下拉没用推导选项')
    ok(!/选项一/.test(rxSrc), 'React 页面原型还残留写死的选项文案')
    ok(/deriveDocBlocks\(domain, active\)/.test(rxSrc), 'React 文档目录没有换正文')
  }],

  /* ================= Vue 侧 ================= */

  ['Vue 列表页分页真的切片', () => {
    ok(/const pagedItems = computed/.test(vueSrc), 'Vue 缺少分页切片计算属性')
    ok(/filteredItems\.value\.slice\(\(page\.value - 1\) \* 6/.test(vueSrc), 'Vue 分页切片口径不对')
    ok(/v-for="it in pagedItems"/.test(vueSrc), 'Vue 列表页渲染的仍是全量 filteredItems')
  }],

  ['Vue 购物车抽屉可点开、可结算', () => {
    ok(/<el-drawer v-model="cartVisible"/.test(vueSrc), 'Vue 缺少购物车抽屉')
    ok(/@click="cartVisible = true"/.test(vueSrc), 'Vue 购物车按钮没有点开抽屉')
    ok(/cart\.value = cart\.value\.filter\(/.test(vueSrc), 'Vue 结算后没有按勾选移除商品')
    ok(/@click="removeFromCart\(it\.id\)"/.test(vueSrc), 'Vue 抽屉里没有移除按钮')
  }],

  ['Vue 操作按钮不是摆设', () => {
    ok(/@click="runAction\(a\.label\)"/.test(vueSrc), 'Vue 动作按钮没有点击处理')
    ok(/actionFeedback\.value = '已执行：'/.test(vueSrc), 'Vue 动作按钮没有反馈')
    /* 12/01 去重：「内容列表」表已删，查看详情入口保留在首页卡片与订单页 */
    ok(/@click="openDetail\(it\)"/.test(vueSrc), 'Vue 首页卡片没有详情入口')
    ok(!/<template #header>内容列表<\/template>/.test(vueSrc), 'Vue 其它原型又出现了重复的「内容列表」表')
  }],

  ['Vue 配置放弃修改回滚快照', () => {
    ok(/settingsSnapshot = ref/.test(vueSrc), 'Vue 没有保存快照')
    ok(/settingsSnapshot\.value = settings\.value\.map/.test(vueSrc), 'Vue 保存配置没有写快照')
    ok(/settings\.value = settingsSnapshot\.value\.map/.test(vueSrc), 'Vue 放弃修改没有回滚快照')
  }],

  ['Vue 表单与文档跟 React 同口径', () => {
    ok(/fieldOptions\(f\)/.test(vueSrc), 'Vue 表单下拉没用推导选项')
    ok(!/选项一/.test(vueSrc), 'Vue 页面原型还残留写死的选项文案')
    ok(/const docBlocks = computed/.test(vueSrc), 'Vue 缺少文档正文计算属性')
    ok(/deriveDocBlocks\(domain, docIndex\.value\)/.test(vueSrc), 'Vue 文档正文没有跟随目录序号变化')
    ok(/v-for="b in docBlocks"/.test(vueSrc), 'Vue 文档正文没有渲染到页面')
  }],

  /* ================= 推导函数 ================= */

  ['表单候选项来自源项目文案且确定性', () => {
    const domain = {
      key: 'demo::form',
      page: {
        name: 'DemoForm',
        kind: 'form',
        content: {
          labels: ['收货人', '联系方式', '地区选择', '详细地址'],
          stateKeys: [],
          actions: [],
          enums: [],
          actionFns: [],
        },
      },
    }
    const field = { key: 'receiver', label: '收货人', type: 'select' }
    const a = deriveOptions(domain, field)
    const b = deriveOptions(domain, field)
    deepEq(a, b, 'deriveOptions 不确定')
    /* 12/01 去重：候选项只取源文案，去掉「收货人」自身后剩 3 条，不再补示例选项 */
    eq(a.length, 3, '候选项数应等于真实源文案数（不再补示例选项）')
    ok(a.every((x) => typeof x === 'string' && x), '候选项有空值')
    ok(a.every((x) => !/^示例选项/.test(x)), '候选项仍有示例占位')
    ok(a.some((x) => x === '联系方式' || x === '地区选择'), '候选项没有用源项目文案')
  }],

  ['空内容时表单候选项留空而非补示例（12/01 去重）', () => {
    const domain = { key: 'demo::empty', page: { kind: 'form', content: null } }
    const a = deriveOptions(domain, { key: 'x', label: '示例字段' })
    eq(a.length, 0, '无源文案时不该补「示例选项 A/B/C」')
  }],

  ['文档正文块随目录切换且确定性', () => {
    const domain = {
      key: 'demo::doc',
      page: {
        kind: 'doc',
        content: {
          labels: ['概述', '快速开始', '配置', '接口'],
          stateKeys: ['unPayNum'],
          actionFns: ['loadOrderListActoin'],
        },
      },
    }
    const a0 = deriveDocBlocks(domain, 0)
    const b0 = deriveDocBlocks(domain, 0)
    const a1 = deriveDocBlocks(domain, 1)
    deepEq(a0, b0, 'deriveDocBlocks 不确定')
    eq(a0.length, 3, '正文块数量不对')
    ok(JSON.stringify(a0) !== JSON.stringify(a1), '切换目录没有换正文')
    ok(a0.every((b) => b.text && b.key), '正文块缺文字或 key')
    ok(!/Actoin/.test(JSON.stringify(a0)), '正文块泄漏了动作名笔误')
  }],

  ['两端都没有真实标识泄漏', () => {
    for (const [name, text] of [['React', rxSrc], ['Vue', vueSrc]]) {
      ok(!/<iframe/i.test(text), `${name} 页面原型出现 iframe`)
      ok(!/srcDoc/i.test(text), `${name} 页面原型出现 srcDoc`)
      ok(!/https?:\/\/(?!localhost|127\.0\.0\.1)/i.test(text), `${name} 页面原型出现外链`)
    }
  }],

  /* ================= Vue 子应用适配补全（12/01） ================= */

  ['Vue 筛选后分页归 1，不会切出空列表', () => {
    ok(/@input="page = 1"/.test(vueSrc), 'Vue 关键词检索没有把页码归 1')
    ok(/@change="page = 1"/.test(vueSrc), 'Vue 状态筛选没有把页码归 1')
  }],

  ['Vue 订单流程可推进，物流按钮与步骤条都可点', () => {
    ok(/step = r\.stage/.test(vueSrc), 'Vue 订单行没有物流进度按钮')
    ok(/@click="step = i \+ 1"/.test(vueSrc), 'Vue 流程条步骤不可点')
    ok(/const stepLabels = \[/.test(vueSrc), 'Vue 流程步骤标签缺失')
  }],

  ['Vue 购物车按勾选结算，抽屉展示全量合计', () => {
    ok(/type="selection"/.test(vueSrc), 'Vue 购物车表格没有勾选列')
    ok(/onSelectionChange/.test(vueSrc), 'Vue 购物车没有处理勾选变化')
    ok(/const cartTotal = computed/.test(vueSrc), 'Vue 抽屉缺少全量合计口径')
    ok(/!ids\.has\(it\.id\)/.test(vueSrc), 'Vue 结算没有按勾选移除商品')
  }],

  ['Vue 子应用 14 个生成页与 React 工作台同口径', () => {
    const pageDir = path.join(ROOT, 'micro-apps/vue-app/src/pages/legacy')
    const registry = fs.readFileSync(path.join(pageDir, 'registry.js'), 'utf8')
    /* 只看生成器产出的页面：16 个目录里有 2 个手工精修页，不参与本守卫。 */
    const dirs = registry
      .split(/\n  \{/)
      .slice(1)
      .filter((block) => /"handmade":\s*false/.test(block))
      .map((block) => (block.match(/"dir":\s*"([^"]+)"/) || [])[1])
      .filter(Boolean)
    eq(dirs.length, 14, 'Vue 生成页数量变化，需同步守卫')
    for (const dir of dirs) {
      const src = fs.readFileSync(path.join(pageDir, dir, 'index.vue'), 'utf8')
      ok(src.includes('查看脱敏原始源码'), `${dir} 缺少回主站源码页的入口`)
      ok(src.includes('openSource'), `${dir} 的源码入口没有点击处理`)
      /* 12/01 二次去重：「未抽取到列与动作」空态文案已删，改为只保留
         本域构成说明（模块数 / 源码文件数），每页不再是同一句占位。 */
      ok(src.includes('本域由'), `${dir} 的空域没有如实说明构成`)
      ok(!src.includes('未抽取到列与动作'), `${dir} 仍残留重复的空域占位文案`)
      /* 12/01 去重：模块明细表（含 sourceSize 三态列）已移出逐域页面 */
      ok(!src.includes('sourceSize(row)'), `${dir} 仍逐域渲染重复的模块明细表`)
      ok(src.includes('isNumColumn(c)'), `${dir} 的弹窗数值字段仍是纯文本`)
      ok(src.includes('isStatusColumn(c)'), `${dir} 的弹窗状态字段仍是纯文本`)
    }
  }],

  ['Vue 页面推导规则与 React 共用同一份源码', () => {
    const rxData = fs.readFileSync(
      path.join(ROOT, 'src/components/LegacyDomainView/PageProto/data.js'), 'utf8')
    const vueData = fs.readFileSync(
      path.join(ROOT, 'micro-apps/vue-app/src/lib/legacy-page-proto-data.js'), 'utf8')
    eq(vueData, rxData, 'Vue 子应用的页面推导模块与 React 不同步（会在文案/状态/动作上漂移）')
    ok(vueSrc.includes("from '../lib/legacy-page-proto-data.js'"), 'Vue 页面原型没有复用共享推导模块')
    for (const fn of ['deriveOptions', 'deriveDocBlocks', 'deriveActions', 'deriveItems']) {
      ok(vueSrc.includes(fn), `Vue 页面原型没有调用 ${fn}`)
    }
  }],

  ['React 入口分发不显示 Vue 体系（12/01 用户要求）', () => {
    const src = fs.readFileSync(path.join(ROOT, 'src/pages/LegacyEntry/index.jsx'), 'utf8')
    ok(/REACT_MANIFEST/.test(src), 'LegacyEntry 没用 React-only 清单')
    ok(!/requestSubApp/.test(src), 'LegacyEntry 仍有子应用定位分支')
    ok(!/host === 'vue'/.test(src), 'LegacyEntry 仍按 host 分流 Vue 项目')
    ok(!/前往 Vue 子应用/.test(src), 'LegacyEntry 仍有前往 Vue 子应用的入口')
    ok(!/hostRoute/.test(src), 'LegacyEntry 仍残留 Vue 项目路由字段')
  }],
]
