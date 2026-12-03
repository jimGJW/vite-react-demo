/**
 * tests/unit/vue-legacy-pages.test.mjs · Vue 子应用「存量移植」页面的守卫
 * ===============================================================
 * 背景：存量项目里的两个 Vue 工程（cdp-admin-portal / dcop-admin-portal）
 * 被脱敏重实现到 qiankun 的 Vue 子应用（micro-apps/vue-app）里。
 *
 * 为什么守卫不依赖浏览器：
 *   本机浏览器属于用户的个人环境，测试不得擅自拉起（见 scripts/lib/browser-gate.mjs）。
 *   所以这里用**纯 Node** 手段守住移植成果的底线：
 *     路由与页面一一对应 / 内容层数据完整且自洽 / 脱敏到位 /
 *     页面确实带上了关键交互（表格、抽屉、表单校验、图表、导出、上传）/
 *     确定性（不依赖 Math.random、Date.now）。
 *   真正的浏览器交互闭环由 scripts/vue-legacy-smoke.mjs 承担，需显式授权才跑。
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { ok, eq, notEq, deepEq } from './harness.mjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const VUE_SRC = path.join(ROOT, 'micro-apps', 'vue-app', 'src')
const ROUTER = path.join(VUE_SRC, 'router.js')
const CDP_DATA = path.join(VUE_SRC, 'data', 'legacy', 'cdp.js')
const DCOP_DATA = path.join(VUE_SRC, 'data', 'legacy', 'dcop.js')
const SEED = path.join(VUE_SRC, 'data', 'legacy', 'seed.js')
const VC_DIR = path.join(VUE_SRC, 'pages', 'legacy', 'VehicleConfig')
const DW_DIR = path.join(VUE_SRC, 'pages', 'legacy', 'DealerWorkbench')

const routerSrc = fs.readFileSync(ROUTER, 'utf8')
const cdpSrc = fs.readFileSync(CDP_DATA, 'utf8')
const dcopSrc = fs.readFileSync(DCOP_DATA, 'utf8')
const vcSrc = fs.readFileSync(path.join(VC_DIR, 'index.vue'), 'utf8')
const dwSrc = fs.readFileSync(path.join(DW_DIR, 'index.vue'), 'utf8')

const cdp = await import(CDP_DATA)
const dcop = await import(DCOP_DATA)

/* ================================================================== *
 * 1. 体例：页面目录结构与 React 工程对齐
 * ================================================================== */
export default [
  ['页面按目录组织（对齐 React 的 pages/<Name>/）', () => {
    ok(fs.existsSync(VC_DIR), 'VehicleConfig 目录不存在')
    ok(fs.existsSync(DW_DIR), 'DealerWorkbench 目录不存在')
    ok(fs.existsSync(path.join(VC_DIR, 'index.vue')), 'VehicleConfig/index.vue 不存在')
    ok(fs.existsSync(path.join(VC_DIR, 'index.scss')), 'VehicleConfig/index.scss 不存在')
    ok(fs.existsSync(path.join(DW_DIR, 'index.vue')), 'DealerWorkbench/index.vue 不存在')
    ok(fs.existsSync(path.join(DW_DIR, 'index.scss')), 'DealerWorkbench/index.scss 不存在')
  }],

  ['内容层独立成 data/legacy/（对齐 React 的 lib/ 内容层）', () => {
    ok(fs.existsSync(CDP_DATA), 'cdp 内容层不存在')
    ok(fs.existsSync(DCOP_DATA), 'dcop 内容层不存在')
    ok(fs.existsSync(SEED), 'seed 公共模块不存在')
  }],

  ['页面通过外部 scss 引入样式（与 React 的 index.scss 同构）', () => {
    ok(vcSrc.includes('src="./index.scss"'), 'VehicleConfig 未引入 index.scss')
    ok(dwSrc.includes('src="./index.scss"'), 'DealerWorkbench 未引入 index.scss')
  }],

  /* ================================================================ *
   * 2. 路由与菜单
   * ================================================================ */
  ['两条移植页面已注册进路由表', () => {
    ok(routerSrc.includes("'/legacy/vehicle-config'"), '车型配置中心路由缺失')
    ok(routerSrc.includes("'/legacy/dealer-workbench'"), '经销商订单工作台路由缺失')
    ok(routerSrc.includes('pages/legacy/VehicleConfig/index.vue'), '车型配置中心组件路径错')
    ok(routerSrc.includes('pages/legacy/DealerWorkbench/index.vue'), '经销商订单工作台组件路径错')
  }],

  ['菜单分组含「存量移植」且在分组顺序里', () => {
    ok(routerSrc.includes("title: '车型配置中心', group: '存量移植'"), '车型配置中心 meta.group 不对')
    ok(routerSrc.includes("title: '经销商订单工作台', group: '存量移植'"), '经销商订单工作台 meta.group 不对')
    const m = routerSrc.match(/MENU_GROUP_ORDER\s*=\s*\[([^\]]+)\]/)
    ok(m, '未找到 MENU_GROUP_ORDER')
    ok(m[1].includes('存量移植'), 'MENU_GROUP_ORDER 里没有「存量移植」分组')
  }],

  /* ================================================================ *
   * 3. 内容层：数据自洽
   * ================================================================ */
  ['cdp 内容层：品牌/车系/车型层级自洽', () => {
    ok(cdp.BRANDS.length > 0, '品牌为空')
    ok(cdp.SERIES.length > 0, '车系为空')
    ok(cdp.MODELS.length > 0, '车型为空')
    const seriesIds = new Set(cdp.SERIES.map((s) => s.id))
    const brandCodes = new Set(cdp.BRANDS.map((b) => b.brandCode))
    for (const s of cdp.SERIES) {
      ok(brandCodes.has(s.brandCode), `车系 ${s.id} 的品牌码不存在：${s.brandCode}`)
    }
    for (const m of cdp.MODELS) {
      ok(seriesIds.has(m.seriesId), `车型 ${m.modelId} 挂在不存在的车系上：${m.seriesId}`)
    }
  }],

  ['cdp 内容层：颜色与选装都挂在存在的车系下', () => {
    const seriesIds = new Set(cdp.SERIES.map((s) => s.id))
    ok(cdp.COLORS.length > 0, '颜色为空')
    ok(cdp.OPTIONS.length > 0, '选装为空')
    for (const c of cdp.COLORS) {
      ok(seriesIds.has(c.seriesId), `颜色 ${c.id} 挂在不存在的车系上：${c.seriesId}`)
    }
    for (const o of cdp.OPTIONS) {
      ok(seriesIds.has(o.seriesId), `选装 ${o.id} 挂在不存在的车系上：${o.seriesId}`)
    }
  }],

  ['cdp 内容层：车型字段齐全（源项目 carmodel 的字段口径）', () => {
    const need = ['modelCode', 'modelYear', 'seriesId', 'seriesNameCn', 'modelLineName',
      'modelDescCn', 'modelDescEn', 'engineId', 'isMySelf', 'channelIds', 'modelStatus', 'createTime']
    for (const m of cdp.MODELS) {
      for (const k of need) ok(k in m, `车型 ${m.modelId} 缺字段 ${k}`)
    }
  }],

  ['cdp 内容层：颜色含中英文名与漆面（源项目 color 口径）', () => {
    for (const c of cdp.COLORS) {
      ok(c.colorNameCn && c.colorNameEn, `颜色 ${c.id} 缺中英文名`)
      ok(c.colorPainting, `颜色 ${c.id} 缺漆面类型`)
      ok(/^#[0-9a-fA-F]{6}$/.test(c.colorHex), `颜色 ${c.id} 色值不合法：${c.colorHex}`)
    }
  }],

  ['cdp 内容层：选装含分组与价格（源项目 option 口径）', () => {
    const groups = new Set()
    for (const o of cdp.OPTIONS) {
      ok(o.optionGroup, `选装 ${o.id} 缺分组`)
      ok(typeof o.optionPrice === 'number' && o.optionPrice > 0, `选装 ${o.id} 价格不合法`)
      groups.add(o.optionGroup)
    }
    ok(groups.size >= 3, `选装分组太少：${groups.size}`)
  }],

  ['cdp 内容层：技术参数含单位（源项目 parameter 口径）', () => {
    ok(cdp.PARAMETERS.length >= 10, '参数条目太少')
    for (const p of cdp.PARAMETERS) {
      ok(p.parameterCode && p.parameterName, `参数 ${p.id} 缺编码或名称`)
      ok('parameterUnit' in p, `参数 ${p.id} 缺单位字段`)
    }
  }],

  ['cdp 内容层：渠道字典非空且车系可引用', () => {
    ok(cdp.CHANNELS.length >= 3, '渠道太少')
    const ids = new Set(cdp.CHANNELS.map((c) => c.id))
    for (const m of cdp.MODELS) {
      for (const cid of m.channelIds) ok(ids.has(cid), `车型 ${m.modelId} 引用了不存在的渠道 ${cid}`)
    }
  }],

  ['dcop 内容层：订单字段齐全（源项目 order 口径）', () => {
    ok(dcop.ORDERS.length >= 20, '订单太少')
    const need = ['orderId', 'customerCode', 'custName', 'oppCustName', 'oppCustMobile',
      'seriesNameCn', 'modelDescCn', 'paymentMoney', 'currentMoney', 'orderStatus',
      'invoiceStatus', 'createTime', 'salesConsultantName', 'workNo']
    for (const o of dcop.ORDERS) {
      for (const k of need) ok(k in o, `订单 ${o.orderId} 缺字段 ${k}`)
    }
  }],

  ['dcop 内容层：订单状态机闭合（推进链不断）', () => {
    const map = new Map(dcop.ORDER_STATUS.map((s) => [s.value, s]))
    for (const s of dcop.ORDER_STATUS) {
      if (!s.next) continue
      ok(map.has(s.next), `状态 ${s.value} 的下一状态 ${s.next} 不存在`)
    }
    // 每个状态都能沿 next 走到终态（不出现死循环）
    for (const s of dcop.ORDER_STATUS) {
      let cur = s.value
      const seen = new Set()
      while (map.get(cur)?.next) {
        ok(!seen.has(cur), `状态 ${cur} 出现死循环`)
        seen.add(cur)
        cur = map.get(cur).next
      }
    }
  }],

  ['dcop 内容层：订单只落在已定义的状态与发票状态上', () => {
    const st = new Set(dcop.ORDER_STATUS.map((s) => s.value))
    const iv = new Set(dcop.INVOICE_STATUS.map((s) => s.value))
    for (const o of dcop.ORDERS) {
      ok(st.has(o.orderStatus), `订单 ${o.orderId} 状态非法：${o.orderStatus}`)
      ok(iv.has(o.invoiceStatus), `订单 ${o.orderId} 发票状态非法：${o.invoiceStatus}`)
    }
  }],

  ['dcop 内容层：已结算订单必有结算单号（源项目结算口径）', () => {
    for (const o of dcop.ORDERS) {
      if (o.orderStatus === 'settled') ok(o.settlementNo, `已结算订单 ${o.orderId} 缺结算单号`)
    }
  }],

  ['dcop 内容层：线索规则三段式字段齐全（源项目 creatrule 口径）', () => {
    ok(dcop.RULES.length > 0, '规则为空')
    const ops = new Set(dcop.RULE_OPERATORS.map((o) => o.value))
    const keys = new Set(dcop.RULE_KEYS.map((k) => k.value))
    for (const r of dcop.RULES) {
      ok(r.ruleName, `规则 ${r.id} 缺名称`)
      ok(keys.has(r.lhsKeyName), `规则 ${r.id} 左值字段非法：${r.lhsKeyName}`)
      ok(ops.has(r.boundsymbolName), `规则 ${r.id} 运算符非法：${r.boundsymbolName}`)
      ok(r.lhsValueName, `规则 ${r.id} 缺右值`)
      ok(r.salience >= 0 && r.salience <= 100, `规则 ${r.id} 权重越界：${r.salience}`)
    }
  }],

  ['dcop 内容层：报表字段齐全（源项目 orderanaly / shopflow 口径）', () => {
    ok(dcop.ORDER_ANALYSIS.length === 12, `订单分析应有 12 个月，实际 ${dcop.ORDER_ANALYSIS.length}`)
    for (const m of dcop.ORDER_ANALYSIS) {
      for (const k of ['month', 'beginOrderCnt', 'effectiveOrderCnt', 'increaseOrderCnt',
        'firstOrderCnt', 'transferOrderCnt']) {
        ok(k in m, `订单分析缺字段 ${k}`)
      }
    }
    ok(dcop.SHOP_FLOW.length > 0, '客流漏斗为空')
    for (const s of dcop.SHOP_FLOW) {
      for (const k of ['shopName', 'walkinLeadsTotal', 'walkinLeadsFirstYellowCnt',
        'walkinLeadsFirstYellowRate', 'walkinLeadsFirstNotyellowCnt', 'walkinLeadsNoCarCnt']) {
        ok(k in s, `客流漏斗缺字段 ${k}`)
      }
      ok(s.walkinLeadsTotal === s.walkinLeadsFirstYellowCnt + s.walkinLeadsFirstNotyellowCnt + s.walkinLeadsNoCarCnt,
        `门店 ${s.shopName} 的漏斗三项之和不等于总客流`)
    }
  }],

  /* ================================================================ *
   * 4. 确定性铁律
   * ================================================================ */
  ['内容层不依赖 Math.random / Date.now（刷新不跳变）', () => {
    for (const [name, src] of [['cdp.js', cdpSrc], ['dcop.js', dcopSrc], ['seed.js', fs.readFileSync(SEED, 'utf8')]]) {
      ok(!/Math\.random\s*\(/.test(src), `${name} 用了 Math.random()`)
      ok(!/Date\.now\s*\(/.test(src), `${name} 用了 Date.now()`)
    }
  }],

  ['页面脚本不依赖 Math.random / Date.now', () => {
    for (const [name, src] of [['VehicleConfig', vcSrc], ['DealerWorkbench', dwSrc]]) {
      ok(!/Math\.random\s*\(/.test(src), `${name} 用了 Math.random()`)
      ok(!/Date\.now\s*\(/.test(src), `${name} 用了 Date.now()`)
    }
  }],

  ['两次导入内容层得到完全一致的数据（同种子同结果）', async () => {
    const again = await import(`${CDP_DATA}?t=${Date.now()}`)
    deepEq(again.MODELS.map((m) => m.modelId), cdp.MODELS.map((m) => m.modelId), '车型序列不稳定')
    const d2 = await import(`${DCOP_DATA}?t=${Date.now()}`)
    deepEq(d2.ORDERS.map((o) => o.orderId), dcop.ORDERS.map((o) => o.orderId), '订单序列不稳定')
  }],

  /* ================================================================ *
   * 5. 脱敏
   * ================================================================ */
  ['内容层不含真实车企 / 经销商品牌名', () => {
    const banned = ['大众', '奥迪', '上汽', '大众汽车', 'Volkswagen', 'Tesla', '特斯拉', '奔驰', '宝马']
    for (const [name, src] of [['cdp.js', cdpSrc], ['dcop.js', dcopSrc]]) {
      for (const b of banned) ok(!src.includes(b), `${name} 出现真实品牌名：${b}`)
    }
  }],

  ['手机号一律掩码，不留完整号码', () => {
    for (const o of dcop.ORDERS) {
      ok(/\*{4}/.test(o.oppCustMobile), `订单 ${o.orderId} 的手机号未掩码：${o.oppCustMobile}`)
      ok(!/^1\d{10}$/.test(o.oppCustMobile), `订单 ${o.orderId} 留了完整手机号`)
    }
  }],

  ['内容层不含身份证 / 邮箱 / 令牌等强标识', () => {
    const patterns = [
      /\b\d{17}[\dXx]\b/,           // 身份证
      /[\w.+-]+@[\w-]+\.[\w.]+/,    // 邮箱
      /Bearer\s+[A-Za-z0-9._-]{16,}/, // 令牌
    ]
    for (const [name, src] of [['cdp.js', cdpSrc], ['dcop.js', dcopSrc]]) {
      for (const re of patterns) ok(!re.test(src), `${name} 命中强标识：${re}`)
    }
  }],

  ['页面文案不含真实品牌名', () => {
    for (const [name, src] of [['VehicleConfig', vcSrc], ['DealerWorkbench', dwSrc]]) {
      for (const b of ['大众', '奥迪', '上汽', 'Volkswagen', '特斯拉']) {
        ok(!src.includes(b), `${name} 出现真实品牌名：${b}`)
      }
    }
  }],

  /* ================================================================ *
   * 6. 页面确实带上了「具体功能」而不是空壳
   * ================================================================ */
  ['车型配置中心：表格 + 抽屉表单 + 校验 + 树联动', () => {
    ok(/el-table/.test(vcSrc), '缺少表格')
    ok(/el-drawer/.test(vcSrc), '缺少抽屉')
    ok(/el-form-item/.test(vcSrc), '缺少表单项')
    ok(/rules\s*=/.test(vcSrc), '缺少表单校验规则')
    ok(/el-tree/.test(vcSrc), '缺少树')
    ok(/el-pagination/.test(vcSrc), '缺少分页')
    ok(/el-tabs/.test(vcSrc), '缺少分区 Tab')
  }],

  ['车型配置中心：四个业务分区都在（车型/颜色/选装/参数）', () => {
    /* 分区标签有两种写法：el-tab-pane 的 label 属性，或带计数的 #label 插槽。
       两种都算「分区在」，故这里同时接受 label="X" / name="<pane>" / 插槽文本三种形态。 */
    const SECTIONS = [['车型', 'models'], ['颜色', 'colors'], ['选装', 'options'], ['参数', 'params']]
    for (const [label, name] of SECTIONS) {
      ok(
        vcSrc.includes(`label="${label}"`)
        || vcSrc.includes(`name="${name}"`)
        || vcSrc.includes(`>${label} <em`),
        `缺少分区：${label}`,
      )
    }
  }],

  ['经销商工作台：状态机 + 详情 + 导出 + 上传 + 图表', () => {
    ok(/nextStatus/.test(dwSrc), '缺少订单状态推进逻辑')
    ok(/el-descriptions/.test(dwSrc), '缺少详情字段展示')
    ok(/exportOrders/.test(dwSrc), '缺少导出功能')
    ok(/FileReader/.test(dwSrc), '缺少真实文件读取')
    ok(/createObjectURL/.test(dwSrc), '缺少文件生成')
    ok(/MChart/.test(dwSrc), '缺少图表')
  }],

  ['经销商工作台：四个分区都在（订单/漏斗/分析/规则）', () => {
    for (const label of ['订单列表', '客流漏斗', '订单分析', '线索规则']) {
      ok(dwSrc.includes(`label="${label}"`), `缺少分区：${label}`)
    }
  }],

  ['导入逻辑不向任何服务器发送数据', () => {
    ok(!/fetch\s*\(/.test(dwSrc), '工作台出现了 fetch 调用')
    ok(!/axios/.test(dwSrc), '工作台出现了 axios 调用')
  }],

  /* ================================================================ *
   * 7. 样式与注释约定
   * ================================================================ */
  ['scss 里没有提前闭合注释的写法（星号紧跟斜杠）', () => {
    for (const [name, file] of [['VehicleConfig', path.join(VC_DIR, 'index.scss')],
      ['DealerWorkbench', path.join(DW_DIR, 'index.scss')]]) {
      const src = fs.readFileSync(file, 'utf8')
      // 去掉成对的注释后，正文里不该再出现 */
      const stripped = src.replace(/\/\*[\s\S]*?\*\//g, '')
      ok(!stripped.includes('*/'), `${name}/index.scss 注释提前闭合`)
    }
  }],

  ['样式只用本地类名，不与宿主全局撞名', () => {
    for (const [name, src] of [['VehicleConfig', vcSrc], ['DealerWorkbench', dwSrc]]) {
      ok(!/class="el-/.test(src), `${name} 直接用了 element-plus 的根类名做自定义类`)
    }
  }],

  /* ================================================================ *
   * 8. 门禁：浏览器不得被擅自拉起
   * ================================================================ */
  ['浏览器门禁模块存在且默认拒绝启动', () => {
    const gate = path.join(ROOT, 'scripts', 'lib', 'browser-gate.mjs')
    ok(fs.existsSync(gate), '门禁模块不存在')
    const src = fs.readFileSync(gate, 'utf8')
    ok(src.includes('SMOKE_ALLOW_BROWSER'), '门禁缺少授权开关')
    ok(src.includes('process.exit(2)'), '门禁未在未授权时终止')
  }],

  ['所有启动浏览器的冒烟脚本都接入了门禁', () => {
    const dir = path.join(ROOT, 'scripts')
    const files = fs.readdirSync(dir).filter((f) => f.endsWith('.mjs'))
    const spawners = files.filter((f) => /spawn\(\s*CHROME|spawn\(\s*chromeBin/.test(fs.readFileSync(path.join(dir, f), 'utf8')))
    ok(spawners.length > 0, '没有找到启动浏览器的脚本（守卫本身需要校准）')
    for (const f of spawners) {
      const src = fs.readFileSync(path.join(dir, f), 'utf8')
      ok(src.includes('browser-gate.mjs'), `${f} 未接入浏览器门禁`)
    }
  }],

  /* ================================================================ *
   * 9. 页面原型：与 React 侧同构
   * ================================================================ */
  ['Vue 侧有页面原型组件，且语义原型与 React 侧对齐', () => {
    const protoPath = path.join(VUE_SRC, 'components', 'legacy-page-proto.vue')
    ok(fs.existsSync(protoPath), 'Vue 侧页面原型组件不存在')
    const src = fs.readFileSync(protoPath, 'utf8')

    /* 与 React 侧的 PAGE_KINDS 完全一致 */
    const kinds = ['home', 'list', 'detail', 'form', 'cart', 'order', 'account', 'dashboard', 'config', 'doc']
    for (const k of kinds) {
      ok(
        new RegExp(`kind === '${k}'`).test(src),
        `Vue 侧页面原型缺少 ${k} 分支`,
      )
    }
    /* other 是兜底分支：显式写出来或走 v-else 都算对齐 */
    ok(
      /kind === 'other'/.test(src) || /v-else>/.test(src),
      'Vue 侧页面原型缺少 other 兜底分支',
    )
  }],

  ['Vue 侧工作台页面引用了页面原型', () => {
    const dir = path.join(VUE_SRC, 'pages', 'legacy')
    const dirs = fs.readdirSync(dir).filter((d) =>
      fs.statSync(path.join(dir, d)).isDirectory(),
    )
    let referenced = 0
    for (const d of dirs) {
      const f = path.join(dir, d, 'index.vue')
      if (!fs.existsSync(f)) continue
      const src = fs.readFileSync(f, 'utf8')
      if (src.includes('legacy-page-proto')) referenced += 1
    }
    ok(referenced > 0, '没有工作台页面引用页面原型')
  }],

  ['Vue 侧页面数据：11 种形态全覆盖且带真实语义内容', async () => {
    const dataDir = path.join(VUE_SRC, 'data', 'legacy')
    const files = fs.readdirSync(dataDir).filter((f) => f.endsWith('.js'))
    const allKinds = ['home', 'list', 'detail', 'form', 'cart', 'order', 'account', 'dashboard', 'config', 'doc', 'other']
    const kindSet = new Set()
    const kindWithContent = new Set()
    let withPage = 0
    let withContent = 0
    let semanticItems = 0
    for (const f of files) {
      const mod = await import(path.join(dataDir, f))
      const key = Object.keys(mod).find((k) => k.endsWith('_DOMAINS'))
      if (!key) continue
      for (const d of mod[key]) {
        if (!d.page) continue
        withPage += 1
        ok(d.page.kind, `${f} 的页面缺 kind`)
        ok(typeof d.page.path === 'string', `${f} 的页面缺 path`)
        kindSet.add(d.page.kind)
        const c = d.page.content
        const items = c
          ? c.labels.length + c.stateKeys.length + c.actionFns.length + c.actions.length
          : 0
        if (items > 0) {
          withContent += 1
          semanticItems += items
          kindWithContent.add(d.page.kind)
        }
      }
    }
    /* 12/02 十八轮：与 React 同口径收敛纯档案域，Vue 功能 386 → 106；
       守卫重点改为「形态全覆盖 + 语义量充足」，不再钉旧的页面数量。 */
    ok(withPage >= 60, `Vue 侧页面数量不足：${withPage}（页面清单补全失效）`)
    for (const k of allKinds) ok(kindSet.has(k), `Vue 侧页面数据没有 ${k} 形态`)
    /* 不能只「content != null」就放行：旧版唯一非空的 content 五个数组全空。 */
    ok(withContent >= 60, `Vue 侧带真实语义内容的页面太少：${withContent}`)
    ok(semanticItems >= 500, `Vue 侧语义条目太少：${semanticItems}（页面还是中性占位）`)
    for (const k of ['home', 'list', 'detail', 'form', 'order', 'config', 'doc']) {
      ok(kindWithContent.has(k), `Vue 侧 ${k} 形态没有真实文案 / 状态 / 动作`)
    }
  }],

  ['Vue 侧页面原型零外链 / iframe', () => {
    const protoPath = path.join(VUE_SRC, 'components', 'legacy-page-proto.vue')
    const src = fs.readFileSync(protoPath, 'utf8')
    ok(!/<iframe/i.test(src), 'Vue 侧页面原型出现了 iframe')
    ok(!/srcDoc/i.test(src), 'Vue 侧页面原型出现了 srcDoc')
    ok(!/https?:\/\/(?!localhost|127\.0\.0\.1)/i.test(src), 'Vue 侧页面原型出现了外链')
  }],

  ['生成页根容器有 padding，且与手工页口径一致', () => {
    const pageDir = path.join(VUE_SRC, 'pages', 'legacy')
    const generated = fs
      .readdirSync(pageDir, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .filter((entry) =>
        fs.readFileSync(path.join(pageDir, entry.name, 'index.vue'), 'utf8').includes('class="lvw-page"'),
      )
      .map((entry) => entry.name)
    eq(generated.length, 14, 'Vue 生成页数量变化，需同步守卫')
    for (const dir of generated) {
      const style = fs.readFileSync(path.join(pageDir, dir, 'index.scss'), 'utf8')
      ok(/\.lvw-page\s*\{[\s\S]*?padding:\s*28px 36px 40px/.test(style),
        `${dir} 的根容器缺 padding（页面会贴边）`)
      ok(/@media \(max-width: 720px\)[\s\S]*?padding:\s*18px 16px 28px/.test(style),
        `${dir} 窄屏没有收紧 padding`)
      ok(/min-width:\s*0/.test(style), `${dir} 根容器缺 min-width: 0（长表格会撑破页面）`)
    }
    /* 与手工精修页同口径，不另起一套间距 */
    for (const dir of ['VehicleConfig', 'DealerWorkbench']) {
      const style = fs.readFileSync(path.join(pageDir, dir, 'index.scss'), 'utf8')
      ok(/padding:\s*28px 36px 40px/.test(style), `${dir} 的 padding 口径变了`)
      ok(/@media \(max-width: 720px\)[\s\S]*?padding:\s*18px 16px 28px/.test(style),
        `${dir} 窄屏 padding 口径变了`)
    }
    /* App.vue 的 .app-view 必须保持 0：其它 Vue 页面自身已带 padding，
       在这里统一加会和页面根容器叠加成双倍留白。 */
    const appSrc = fs.readFileSync(path.join(VUE_SRC, 'App.vue'), 'utf8')
    ok(/\.app-view\s*\{[\s\S]*?padding:\s*0/.test(appSrc), '.app-view 被加了 padding，页面会双倍留白')
    /* 生成器是唯一真源：下次重跑不能把 padding 抹掉 */
    const genSrc = fs.readFileSync(path.join(ROOT, 'scripts', 'legacy-port-vue.mjs'), 'utf8')
    ok(/\.lvw-page\s*\{[\s\S]*?padding:\s*28px 36px 40px/.test(genSrc),
      '生成器模板丢了根容器 padding，重跑会回退成贴边页')
    ok(/@media \(max-width: 720px\)[\s\S]*?padding:\s*18px 16px 28px/.test(genSrc),
      '生成器模板丢了窄屏 padding')
  }],
]
