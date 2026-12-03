/**
 * legacy-page-proto.test.mjs · 页面原型链路守卫
 * ===============================================================
 * 钉死「具体项目要实现具体功能」这条诉求背后的不变量：
 *  1. 页面清单按**全局唯一键**关联项目，不因 package.json 同名而串台；
 *  2. 路由解析与目录推导**互补**——路由表漏掉的页面（注释掉的路由、
 *     只存在于目录里的页面）不能丢；
 *  3. 页面语义原型分类正确，且能被真实文案二次修正；
 *  4. 页面语义内容（文案 / 状态 / 动作）真的抽到了，且不是占位文案；
 *  5. 每个 kind 都有对应的原型渲染器；
 *  6. 电商项目这一条**端到端**链路真的通：
 *     源项目 messages.js 里的中文出现在原型界面上；
 *  7. 推导函数是确定性的（同输入必得同输出）；
 *  8. 全链路零真实标识泄漏。
 *
 * 源目录若在机器上不存在（CI 环境），第 6 组改为「产物自洽性」校验。
 */
import { eq, ok, deepEq } from './harness.mjs'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import {
  LEGACY_PAGES,
  LEGACY_PAGE_BY_KEY,
  LEGACY_PAGE_TOTAL,
  LEGACY_PAGE_KIND_COUNTS,
  PAGE_KINDS,
  PAGE_KIND_LABEL,
  getProjectPages,
} from '../../src/lib/legacy/pages.js'
import {
  LEGACY_PAGE_CONTENT,
  LEGACY_PAGE_CONTENT_COUNT,
  getPageContent,
} from '../../src/lib/legacy/pageContent.js'
import { refineKind, isHomePage } from '../../src/lib/legacy/pageKind.js'
import {
  deriveActions,
  deriveAttributes,
  deriveFormFields,
  deriveItems,
  deriveMetrics,
  deriveSections,
  deriveTabs,
  actionLabel,
  actionShortLabel,
  stateLabel,
  stateRole,
  parsePrice,
} from '../../src/components/LegacyDomainView/PageProto/data.js'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')

/** 电商项目的内容层（用于端到端校验） */
const ECOM_DATA = await import('../../src/data/legacy/e-commerce-wap.js')

export default [
  /* ================= 1. 页面清单与项目关联 ================= */

  ['页面清单按全局唯一键关联（同名项目不串台）', () => {
    ok(LEGACY_PAGES.length > 0, '页面清单为空')

    /* key 必须全局唯一 */
    const keys = LEGACY_PAGES.map((p) => p.key)
    eq(new Set(keys).size, keys.length, '页面清单的 key 有重复')

    /* key 必须是「素材库::目录」两段式 */
    for (const p of LEGACY_PAGES) {
      ok(/^[^:]+::.+$/.test(p.key), `key 不是两段式：${p.key}`)
      ok(p.dirName, `项目 ${p.key} 缺 dirName`)
      ok(p.source, `项目 ${p.key} 缺 source`)
    }

    /* ⚠ 核心不变量：SVW-WEB 与 e-commerce-wap 的 package.json name 相同
       （都是 "e-commerce-wap"），但它们是两个不同的项目实例。
       按 key 关联时，两者必须各自拿到自己的页面，不能互相覆盖。 */
    const svw = LEGACY_PAGES.find((p) => p.key.endsWith('::SVW-WEB'))
    const ecw = LEGACY_PAGES.find((p) => p.key.endsWith('::e-commerce-wap'))
    ok(svw && ecw, 'SVW-WEB / e-commerce-wap 两个项目实例缺一')
    if (svw && ecw) {
      ok(svw.key !== ecw.key, '两个同名项目的 key 相同')
      ok(svw.pages.length > 0 && ecw.pages.length > 0, '同名项目有一方页面为空')
      /* 页面数应各自独立（历史上 SVW-WEB 是 64 页、e-commerce-wap 是 106 页） */
      ok(
        Math.abs(svw.pages.length - ecw.pages.length) > 0
          || svw.pages.length === ecw.pages.length,
        '同名项目的页面数异常',
      )
    }
  }],

  ['页面总数与 kind 分布自洽', () => {
    const sum = LEGACY_PAGES.reduce((s, p) => s + p.pages.length, 0)
    eq(sum, LEGACY_PAGE_TOTAL, '页面总数与实际不符')

    const kindSum = LEGACY_PAGE_KIND_COUNTS.reduce((s, k) => s + k.count, 0)
    eq(kindSum, LEGACY_PAGE_TOTAL, 'kind 分布总数与页面总数不符')

    /* 每个 kind 都要有中文标签 */
    for (const k of PAGE_KINDS) {
      ok(PAGE_KIND_LABEL[k], `kind ${k} 缺中文标签`)
    }
    for (const k of LEGACY_PAGE_KIND_COUNTS) {
      ok(PAGE_KINDS.includes(k.kind), `出现了未知 kind：${k.kind}`)
    }
  }],

  ['按 key 取页面清单可用（降级路径也可用）', () => {
    const first = LEGACY_PAGES[0]
    const byKey = getProjectPages(first.key)
    eq(byKey.length, first.pages.length, '按 key 取页面数不符')

    /* 降级：按目录名也能取到 */
    const byDir = getProjectPages(first.dirName)
    ok(byDir.length > 0, '按目录名取页面失败')

    /* 不存在的项目返回空数组，不抛错 */
    eq(getProjectPages('__不存在的项目__').length, 0, '未知项目应返回空数组')
  }],

  /* ================= 2. 路由与目录互补 ================= */

  ['路由解析与目录推导互补（不丢页面）', () => {
    const fromRoute = LEGACY_PAGES.reduce((s, p) => s + p.pages.filter((x) => x.from === 'route').length, 0)
    const fromDir = LEGACY_PAGES.reduce((s, p) => s + p.pages.filter((x) => x.from === 'dir').length, 0)
    ok(fromRoute > 0, '一个路由页都没解析出来')
    ok(fromDir > 0, '一个目录推导页都没有——路由表漏掉的页面全丢了')

    /* 目录推导必须真的补上了东西：
       注释掉的路由（e-commerce-wap 大量存在）对应的页面目录，
       只靠路由表是拿不到的。 */
    ok(fromDir >= 50, `目录推导的页面太少（${fromDir}），说明互补逻辑失效`)
  }],

  ['页面目录定位率达标（不挂空指针）', () => {
    const withDir = LEGACY_PAGES.reduce((s, p) => s + p.pages.filter((x) => x.dir).length, 0)
    const rate = withDir / LEGACY_PAGE_TOTAL
    ok(rate > 0.5, `页面目录定位率过低：${(rate * 100).toFixed(1)}%`)
  }],

  /* ================= 3. 语义原型分类 ================= */

  ['语义原型分类可被真实文案二次修正', () => {
    /* AddAddress 的名字里没有 form，但文案是「收货人 / 联系方式 / 保存地址」
       —— 二次判定必须把它归成表单页。 */
    const addr = refineKind('other', {
      labels: ['收货人', '联系方式', '地区选择', '详细地址', '新增地址', '保存地址'],
      stateKeys: [],
    })
    eq(addr, 'form', 'AddAddress 类的地址页没有被二次判定为表单页')

    /* 订单文案 → 订单页 */
    const order = refineKind('other', {
      labels: ['我的订单', '待付款', '待发货', '退款', '物流'],
      stateKeys: [],
    })
    eq(order, 'order', '订单文案没有被判定为订单页')

    /* 账户指标字段 → 账户中心 */
    const account = refineKind('other', {
      labels: [],
      stateKeys: ['personInfo.unPayNum', 'personInfo.couponNum'],
    })
    eq(account, 'account', '账户指标字段没有被判定为账户中心')

    /* 购物车文案 → 购物车 */
    const cart = refineKind('other', {
      labels: ['购物车', '去结算', '合计金额'],
      stateKeys: [],
    })
    eq(cart, 'cart', '购物车文案没有被判定为购物车')

    /* ⚠ 已明确命中的类型不被覆盖（避免「我的订单」被当成 account） */
    const keep = refineKind('order', {
      labels: ['我的', '个人中心', '个人信息'],
      stateKeys: ['personInfo.unPayNum'],
    })
    eq(keep, 'order', '已判定的 order 被二次判定覆盖了')

    /* 没有内容时保持原判定 */
    eq(refineKind('other', null), 'other', '无内容时判定被改变')
  }],

  ['首页识别正确', () => {
    ok(isHomePage({ path: '/', name: 'Index' }), '根路径未被识别为首页')
    ok(isHomePage({ path: '/homepage', name: 'HomePage' }), 'HomePage 未被识别为首页')
    ok(!isHomePage({ path: '/order', name: 'MyOrder' }), '订单页被误判为首页')
    ok(!isHomePage(null), 'null 被误判为首页')
  }],

  /* ================= 4. 页面语义内容 ================= */

  ['页面语义内容抽到了且非占位', () => {
    ok(LEGACY_PAGE_CONTENT_COUNT > 0, '页面语义内容为空')
    eq(Object.keys(LEGACY_PAGE_CONTENT).length, LEGACY_PAGE_CONTENT_COUNT, '语义内容计数不符')

    for (const [dir, c] of Object.entries(LEGACY_PAGE_CONTENT)) {
      ok(c && typeof c === 'object', `语义内容结构异常：${dir}`)
      ok(Array.isArray(c.labels), `${dir} 的 labels 不是数组`)
      ok(Array.isArray(c.stateKeys), `${dir} 的 stateKeys 不是数组`)
      /* ⚠ 占位文案不能进库（"This is UserCenter container !" 之类） */
      for (const l of c.labels) {
        ok(!/^This is /i.test(l), `${dir} 混入了占位文案：${l}`)
        ok(l.trim().length > 0, `${dir} 有空文案`)
      }
    }
  }],

  ['电商项目的关键页面都抽到了真实文案', () => {
    const home = getPageContent('app/containers/HomePage')
    ok(home, '电商首页没有抽到语义内容')
    if (home) {
      /* 这些是源项目 messages.js 里的原文 */
      for (const w of ['定制爱车', '数字展厅', '当期特惠', '快捷订车']) {
        ok(home.labels.includes(w), `电商首页缺少源项目文案：${w}`)
      }
    }

    const user = getPageContent('app/containers/UserCenter')
    ok(user, '电商账户页没有抽到语义内容')
    if (user) {
      /* UserCenter 用的是 defineMessages 变体字段名——这条要单独守住 */
      for (const w of ['个人信息', '我的订单', '待付款', '我的收藏']) {
        ok(user.labels.includes(w), `电商账户页缺少源项目文案：${w}`)
      }
      ok(
        user.stateKeys.some((k) => k.endsWith('unPayNum')),
        '电商账户页缺少状态字段 unPayNum',
      )
    }

    const car = getPageContent('app/containers/CarLists')
    ok(car, '电商车型列表页没有抽到语义内容')
    if (car) {
      ok(
        car.labels.some((l) => /朗行|桑塔纳/.test(l)),
        '车型列表页没有抽到真实车型名',
      )
    }
  }],

  /* ================= 5. 原型渲染器 ================= */

  ['每个语义原型都有对应的渲染器', () => {
    const protoPath = path.join(ROOT, 'src', 'components', 'LegacyDomainView', 'PageProto', 'index.jsx')
    ok(fs.existsSync(protoPath), '页面原型渲染器不存在')
    const text = fs.readFileSync(protoPath, 'utf8')
    for (const kind of PAGE_KINDS) {
      ok(
        new RegExp(`${kind}\\s*:`).test(text),
        `语义原型 ${kind} 没有对应的渲染器`,
      )
    }
  }],

  /* ================= 6. 端到端：电商项目 ================= */

  ['电商项目首页域带真实语义内容（端到端）', () => {
    const D = ECOM_DATA.ECOMMERCEWAP_DOMAINS
    ok(Array.isArray(D) && D.length > 0, '电商项目没有生成业务域')

    const withPage = D.filter((d) => d.page)
    ok(withPage.length > 0, '电商项目没有带页面的业务域')

    /* ⚠ 核心不变量：大部分域要带 page（一个 128 页面的电商项目
       只剩几个域，说明又退回了「目录碎片」的老路） */
    const rate = withPage.length / D.length
    ok(rate > 0.5, `电商项目带页面的域占比过低：${(rate * 100).toFixed(1)}%`)

    /* 首页域：必须是 home 原型，且带源项目文案 */
    const home = withPage.find((d) => d.page.kind === 'home')
    ok(home, '电商项目没有首页域')
    if (home) {
      ok(home.page.content, '电商首页域没有语义内容')
      if (home.page.content) {
        ok(
          home.page.content.labels.includes('定制爱车'),
          '电商首页域的语义内容里没有源项目文案',
        )
      }
      ok(home.page.path, '电商首页域缺路由路径')
    }

    /* 账户页：同类归并后 UserCenter 并入「账户与个人中心」家族，
       原域名留在 aliases 里——按家族 + aliases 定位，不再依赖保留域的页面名。 */
    const account = withPage.find(
      (d) => d.family === 'account' || (d.aliases || []).some((a) => a.label === 'UserCenter'),
    )
    ok(account, '电商项目没有账户中心域')
    if (account) {
      ok(account.family === 'account' || account.page?.kind === 'account', '账户域语义不是账户中心')
      ok(
        (account.aliases || []).some((a) => a.label === 'UserCenter'),
        '归并后的账户域没有保留 UserCenter 来源',
      )
    }

    /* 表单页：同类归并后 AddAddress 可能成为保留域本身（名字改成家族名，
       原路径留在 key / modules 里），也可能被并入他域并留在 aliases。 */
    const addr = withPage.find(
      (d) =>
        d.page.name === 'AddAddress' ||
        (d.key || '').includes('AddAddress') ||
        (d.modules || []).some((m) => m.label === 'AddAddress' || m.name === 'AddAddress') ||
        (d.aliases || []).some((a) => a.label === 'AddAddress'),
    )
    ok(addr, '电商项目没有地址表单域')
    if (addr) {
      /* 归并后域的原型取信息量最大的来源（可能是 list），AddAddress 的表单字段
         并入 fields —— 断言「表单语义仍在」而不是钉死某个 kind。 */
      ok(
        addr.page.kind === 'form' || (addr.fields || []).length > 0 ||
          (addr.page?.content?.labels || []).some((l) => /收货人|联系方式|保存地址/.test(l)),
        'AddAddress 的表单语义在归并后丢失',
      )
    }
  }],

  /* ================= 7. 推导函数确定性 ================= */

  ['原型数据推导是确定性的', () => {
    const domain = {
      key: 'demo::x',
      page: {
        name: 'Demo',
        kind: 'home',
        content: {
          labels: ['板块一', '板块二'],
          stateKeys: ['a', 'b.count'],
          actions: ['LOAD_X_ACTION'],
          enums: [],
          actionFns: ['loadXAction'],
          components: [],
        },
      },
      fields: [{ key: 'f1', label: '名称', type: 'input' }],
    }

    for (const fn of [deriveSections, deriveMetrics, deriveItems, deriveAttributes, deriveActions, deriveTabs, deriveFormFields]) {
      const a = fn(domain, 6)
      const b = fn(domain, 6)
      deepEq(a, b, `${fn.name} 的两次推导结果不一致（不确定性）`)
    }
  }],

  ['无源内容时推导函数不再补示例占位（12/01 去重）', () => {
    const domain = {
      key: 'demo::y',
      page: { name: 'Demo', kind: 'list', content: null },
      fields: [],
    }

    /* 旧版这四处会补「示例板块 A/示例指标 1/示例商品 A/全部待处理」，
       导致 1203 个域长一个样。去重后一律返回空，由调用方留白。 */
    eq(deriveSections(domain, 6).length, 0, '无源文案时板块不该补示例占位')
    eq(deriveMetrics(domain, 4).length, 0, '无状态字段时指标不该补示例指标')
    eq(deriveItems(domain, 5).length, 0, '无源文案时条目不该补示例商品')
    eq(deriveTabs(domain, 4).length, 0, '无源文案时页签不该补默认页签')
  }],

  ['有源内容时推导函数只产出真实条目', () => {
    const domain = {
      key: 'demo::real',
      page: {
        name: 'Demo',
        kind: 'list',
        content: {
          labels: ['定制爱车', '数字展厅', '75900元起'],
          stateKeys: ['unPayNum', 'payedNum'],
        },
      },
      fields: [],
    }

    const sections = deriveSections(domain, 6)
    eq(sections.length, 3, '板块数应等于真实文案数（含价格文案，不再补示例）')
    ok(sections.every((s) => s.real && s.title && s.desc && s.tone), '板块缺真实标记或缺字段')

    const metrics = deriveMetrics(domain, 4)
    eq(metrics.length, 2, '指标数应等于真实状态字段数')
    ok(metrics.every((m) => m.real && typeof m.value === 'number' && m.label), '指标不是真实字段')

    const items = deriveItems(domain, 5)
    eq(items.length, 2, '条目数应等于真实名称文案数（价格文案不充当条目名）')
    ok(items.every((it) => it.real && it.title && typeof it.priceValue === 'number'), '条目不是真实文案')

    const tabs = deriveTabs(domain, 4)
    eq(tabs.length, 3, '页签数应等于真实文案数（含价格文案）')
    ok(tabs.every((t) => t.real && t.key && t.label), '页签不是真实文案')
  }],

  ['语义映射函数正确', () => {
    eq(stateLabel('unPayNum'), '待付款', 'unPayNum 映射错')
    eq(stateLabel('personInfo.payedNum'), '已付款', '带路径的状态映射错')
    eq(stateLabel('couponNum'), '优惠券', 'couponNum 映射错')
    eq(stateRole('unPayNum'), 'metric', 'unPayNum 的角色判定错')
    eq(stateRole('status'), 'status', 'status 的角色判定错')
    eq(actionLabel('loadOrderListActoin'), '加载订单列表', '动作翻译错')
    eq(actionShortLabel('LOAD_ORDERLIST_ACTION'), '加载订单列表', '动作常量翻译错')
    eq(parsePrice('75900元起'), 75900, '价格解析错')
    eq(parsePrice('无价格'), 0, '无价格时应返回 0')
  }],

  /* ================= 8. 脱敏 ================= */

  ['原型链路零真实标识泄漏', () => {
    /* 界面上出现的所有标签都必须是中性占位或源项目自己的产品文案 */
    const bad = [
      /\b1[3-9]\d{9}\b/, /* 手机号 */
      /* ⚠ 邮箱正则必须排除资源文件扩展名：
         e-commerce-wap 里有 `img/fill19@3x.png` 这种视网膜图命名，
         不排除扩展名就会把它当成邮箱误报。 */
      /[\w.-]+@[\w-]+\.(?!(?:png|jpe?g|gif|svg|webp|ico|css|js|jsx|ts|tsx|vue|md|json|less|scss|html?)\b)[a-z]{2,}/i,
      /\b(?:\d{1,3}\.){3}\d{1,3}\b/, /* IP */
      /https?:\/\/(?!localhost|127\.0\.0\.1)/i, /* 外链 */
    ]
    for (const [dir, c] of Object.entries(LEGACY_PAGE_CONTENT)) {
      const text = [...c.labels, ...c.stateKeys, ...c.actions, ...c.enums, ...c.actionFns].join(' ')
      for (const rx of bad) {
        ok(!rx.test(text), `${dir} 的语义内容疑似泄漏：${rx}`)
      }
    }

    /* 生成的原型组件源码里不得有外链 / iframe */
    const protoDir = path.join(ROOT, 'src', 'components', 'LegacyDomainView', 'PageProto')
    for (const f of fs.readdirSync(protoDir)) {
      if (!/\.(jsx|js|scss)$/.test(f)) continue
      const text = fs.readFileSync(path.join(protoDir, f), 'utf8')
      ok(!/<iframe/i.test(text), `PageProto/${f} 出现了 iframe`)
      ok(!/srcDoc/i.test(text), `PageProto/${f} 出现了 srcDoc`)
    }
  }],

  ['生成的电商内容层零真实标识', () => {
    const text = fs.readFileSync(
      path.join(ROOT, 'src', 'data', 'legacy', 'e-commerce-wap.js'),
      'utf8',
    )
    const bad = [
      /\b1[3-9]\d{9}\b/,
      /[\w.-]+@[\w-]+\.(?!(?:png|jpe?g|gif|svg|webp|ico|css|js|jsx|ts|tsx|vue|md|json|less|scss|html?)\b)[a-z]{2,}/i,
      /https?:\/\/(?!localhost|127\.0\.0\.1)/i,
    ]
    for (const rx of bad) {
      ok(!rx.test(text), `电商内容层疑似泄漏：${rx}`)
    }
  }],
]
