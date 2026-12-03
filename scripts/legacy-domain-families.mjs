#!/usr/bin/env node
/**
 * legacy-domain-families.mjs · 存量业务域「同类项」归并（React / Vue 共用）
 * ===============================================================
 * 为什么需要这一层：
 *   扫描器按源项目路由页划域，一个电商项目会出现 Refundlist /
 *   ApplyRefunds / ApplyReturns / RefundDetail / ReturnDetail 五个 Tab，
 *   它们都只是「退款退货」这一件事；登录也有 QQ / 微信 / 微博 / 快捷登录
 *   等 7 个 Tab。用户明确要求把这类同类项整理干净，而不是在每个 Tab 里
 *   重复渲染几乎一样的表单或列表。
 *
 * 口径：
 *   - 一个项目内，同一语义家族只保留一个业务域；
 *   - 被合并域的模块、源码事实、页面文案、字段 / 动作档案全部并入保留域，
 *     ⚠ 不丢真实信息，只丢重复 Tab；
 *   - 保留域记录 aliases（原名 / 原路径 / 原 key），模块总览的 ?domain=
 *     深链凭它仍能定位到合并后的域；
 *   - 规则只覆盖能明确判定的家族，宁可少合并不误合（例如「详情」太宽泛
 *     就不单独成族，交给退款 / 订单 / 商品这些具体族先命中）。
 *
 * ⚠ 这是生成器的公共真源，两端 generator 都要调用；不要手改生成物。
 */

/** 家族规则：顺序敏感，具体在前、宽泛在后 */
export const DOMAIN_FAMILIES = [
  { key: 'refund', label: '退款退货', re: /refund|return|退款|退货/i },
  { key: 'logistics', label: '物流配送', re: /logistics|express|物流|快递/i },
  { key: 'address', label: '地址管理', re: /address|地址/i },
  { key: 'cart', label: '购物车', re: /shoppingcard|shoppingcart|\bcart\b|购物车/i },
  { key: 'coupon', label: '优惠券', re: /coupon|优惠券/i },
  { key: 'favorite', label: '收藏', re: /favorite|collect|收藏/i },
  { key: 'comment', label: '评价', re: /comment|评价/i },
  { key: 'order', label: '订单', re: /order|订单/i },
  { key: 'pay', label: '支付', re: /pay|支付|付款/i },
  { key: 'register', label: '注册与找回密码', re: /register|retrievepassword|password|注册|找回密码/i },
  { key: 'login', label: '登录', re: /login|signin|sign-in|登录/i },
  { key: 'product', label: '商品', re: /product|goods|商品/i },
  { key: 'dealer', label: '经销商', re: /dealer|distributor|经销商/i },
  { key: 'news', label: '资讯内容', re: /news|article|资讯|文章/i },
  { key: 'search', label: '搜索', re: /search|搜索/i },
  /* 12/02 十八轮补齐的语义家族：这些在同一个项目里只是同一件事的不同入口
     （PayType / PaySucceed / AliPayInWeiXin 都是支付，configCenter / deviceConfig
     / FieldConfig 都是配置，HomePage / index.js 都是首页入口）。顺序仍在具体族之后。 */
  { key: 'account', label: '账户与个人中心', re: /account|myacount|myaccount|usercenter|userinfo|profile|我的账户|个人中心|用户中心|个人信息|^我的$/i },
  { key: 'config', label: '配置与设置', re: /config|setting|配置|设置/i },
  { key: 'error', label: '错误与异常页', re: /notfound|errpage|errorpage|^error$|^404$|^500$|错误页|异常页/i },
  { key: 'home', label: '首页与入口', re: /^(home|homepage|index|main|start|launch|welcome)$|^首页$|^主页$|^工作台$/i },
  /* 源码目录 / 文档文件被扫描器当成业务域（components / scripts / .md），
     它们没有真实页面，聚合为一个「源码与文档」Tab，模块事实并入 aliases，不丢信息。 */
  { key: 'source', label: '源码与文档', re: /^(components?|app|apps|approot|scripts?|pages?|routes?|server|src|lib|libs|common|core|internals|views?|layout|web|static-pages\.js|index\.js|index\.html|typings\.d\.ts|module|modules|utils?|helpers?|assets|store|services?|api)$|^.*\.(md|json|ts|d\.ts)$/i },
]

/**
 * 判定一个域属于哪个家族。
 * 只看域自身的真实标识（label / 源码目录 / 页面名 / 路由），
 * 不看页面正文里的散装文案——「登录即表示同意协议」不该把注册页归到登录。
 *
 * @param {object} domain 业务域
 * @returns {{key:string,label:string}|null} 命中的家族
 */
export function familyOf(domain) {
  const identity = [
    domain?.label,
    domain?.name,
    domain?.page?.name,
    domain?.page?.path,
    domain?.page?.dir,
  ]
    .filter(Boolean)
    .join(' ')
  if (!identity) return null
  const family = DOMAIN_FAMILIES.find((f) => f.re.test(identity)) || null
  /* 「源码与文档」只收没有真实页面的目录/文档伪域。
     Home / Index 这类真实业务首页即使名字撞上目录名也不能被误并进去。 */
  if (family?.key === 'source' && domain?.page?.kind) return null
  return family
}

/** 数组去重：保留首次出现，键不存在时退回字符串本身 */
function uniqBy(list, keyOf) {
  const seen = new Set()
  const out = []
  for (const item of list || []) {
    const key = keyOf(item)
    if (seen.has(key)) continue
    seen.add(key)
    out.push(item)
  }
  return out
}

/** 合并字符串数组（去重并截断） */
function mergeStrings(target, source, cap = 80) {
  const out = uniqBy([...(target || []), ...(source || [])], (x) => x)
  return out.slice(0, cap)
}

/** 合并 page.content：所有字段都来自源项目，不编造 */
function mergePageContent(target, source) {
  if (!target && !source) return null
  const a = target || {}
  const b = source || {}
  return {
    labels: mergeStrings(a.labels, b.labels, 80),
    stateKeys: mergeStrings(a.stateKeys, b.stateKeys, 40),
    actions: mergeStrings(a.actions, b.actions, 40),
    enums: mergeStrings(a.enums, b.enums, 24),
    actionFns: mergeStrings(a.actionFns, b.actionFns, 40),
    components: uniqBy([...(a.components || []), ...(b.components || [])], (c) =>
      `${c?.name || ''}|${c?.from || ''}`,
    ).slice(0, 20),
  }
}

/**
 * 把多个同类域合成一个。
 * 保留域按「模块数 → 列数 → 名称」排序选出，尽量留下信息密度最高的那个。
 *
 * @param {object[]} domains 同一家族的域（至少 1 个）
 * @returns {object} 合并后的域
 */
function mergeFamily(domains) {
  const sorted = [...domains].sort(
    (a, b) =>
      (b.modules?.length || 0) - (a.modules?.length || 0) ||
      (b.columns?.length || 0) - (a.columns?.length || 0) ||
      String(a.label).localeCompare(String(b.label), 'zh-Hans-CN'),
  )
  const keep = { ...sorted[0] }
  const merged = sorted.slice(1)

  /* 页面原型取「有真实页面 + 信息最丰富」的那个，而不是模块最多的域。
     例如电商账户家族里 MyAcount 模块多但只是 form，UserCenter 是更具体的
     account 原型——合并后应保留 account，否则页面语义被降级。 */
  const scored = [...domains]
    .filter((d) => d.page)
    .map((d) => ({
      d,
      score:
        (d.page.kind && d.page.kind !== 'unknown' ? 10 : 0) +
        (d.page.content?.labels?.length || 0) +
        (d.columns?.length || 0) * 0.1,
    }))
    .sort((a, b) => b.score - a.score)
  if (scored.length) {
    keep.page = scored[0].d.page
    keep.pattern = scored[0].d.pattern || keep.pattern
    keep.patternLabel = scored[0].d.patternLabel || keep.patternLabel
  }

  /* 合并真实模块：DOM 上只留一个 Tab，但源码事实一条不丢 */
  keep.modules = uniqBy(
    merged.reduce((all, d) => all.concat(d.modules || []), keep.modules || []),
    (m) => `${m.dir || ''}|${m.name || ''}`,
  )

  /* 合并 page.content 的多源版本：从全部来源依次并入，所有文案仍来自源项目。
     ⚠ 不能只从 keep.page.content 起步——页面原型刚被换成 score 最高的域，
     原本 keep 域（模块最多那个）的文案会在这里丢掉。 */
  if (keep.page) {
    let content = null
    for (const d of domains) {
      if (!d.page?.content) continue
      content = mergePageContent(content, d.page.content)
    }
    if (content) keep.page = { ...keep.page, content }
  }

  const arrays = ['columns', 'fields', 'filters', 'actions', 'metrics', 'options', 'files']
  for (const key of arrays) {
    keep[key] = uniqBy(
      merged.reduce((all, d) => all.concat(d[key] || []), keep[key] || []),
      (v) => JSON.stringify(v),
    )
  }
  if (keep.columns?.length > 8) keep.columns = keep.columns.slice(0, 8)
  if (keep.fields?.length > 8) keep.fields = keep.fields.slice(0, 8)
  if (keep.filters?.length > 4) keep.filters = keep.filters.slice(0, 4)
  if (keep.actions?.length > 5) keep.actions = keep.actions.slice(0, 5)
  if (keep.metrics?.length > 6) keep.metrics = keep.metrics.slice(0, 6)
  if (keep.options?.length > 24) keep.options = keep.options.slice(0, 24)
  if (keep.files?.length > 60) keep.files = keep.files.slice(0, 60)

  /* 源行只有保留域自带的可信；其它域的 rows 是按各自列生成的示例，不跨域拼接 */
  if (!keep.rows?.length) {
    const withRows = merged.find((d) => d.rows?.length)
    if (withRows) keep.rows = withRows.rows
  }

  const profileKeys = [
    'exports', 'imports', 'elements', 'props', 'state', 'apis',
    'functions', 'classes', 'routes', 'sections', 'entries', 'libs', 'assets',
  ]
  if (keep.profile) {
    for (const key of profileKeys) {
      const all = merged.reduce((a, d) => a.concat(d.profile?.[key] || []), keep.profile[key] || [])
      keep.profile[key] = uniqBy(all, (x) => x).slice(key === 'libs' ? 8 : 24)
    }
  }

  keep.aliases = uniqBy(
    [
      ...(keep.aliases || []),
      ...merged.map((d) => ({
        key: d.key || '',
        name: d.name || '',
        label: d.label || '',
        path: d.page?.path || '',
        dir: d.page?.dir || '',
        modules: d.modules?.length || 0,
      })),
    ],
    (a) => a.key || a.name || a.label,
  )
  return keep
}

/**
 * 对外入口：把一个项目的业务域按语义家族归并。
 *
 * @param {object[]} domains 原始业务域
 * @returns {object[]} 去重后的业务域
 */
export function mergeDomainFamilies(domains) {
  if (!Array.isArray(domains) || domains.length < 2) return domains || []
  const buckets = new Map()
  const rest = []
  for (const domain of domains) {
    const family = familyOf(domain)
    if (!family) {
      rest.push(domain)
      continue
    }
    if (!buckets.has(family.key)) buckets.set(family.key, [])
    buckets.get(family.key).push(domain)
  }

  const out = []
  for (const [key, group] of buckets) {
    const merged = mergeFamily(group)
    if (group.length > 1) {
      /* 只有真的发生合并才改成中文家族名，单个域仍保留源项目页面名 */
      const family = DOMAIN_FAMILIES.find((f) => f.key === key)
      merged.label = family.label
      merged.name = family.label
      merged.family = key
      merged.familyLabel = family.label
    }
    out.push(merged)
  }
  return out.concat(rest)
}

/**
 * 一个域是否含有「真实可交互内容」。
 * 只有源码目录 / 文档文件名、没有页面文案、列、行、字段、动作、路由的域，
 * 在工作台里只会渲染同一套「页面档案」兜底卡——它们是观感上最大的重复源。
 */
function hasRealContent(d) {
  return Boolean(
    (d?.page?.content?.labels || []).length ||
      (d?.columns || []).length ||
      (d?.rows || []).length ||
      (d?.fields || []).length ||
      (d?.actions || []).length ||
      (d?.metrics || []).length ||
      (d?.page?.content?.actions || []).length ||
      (d?.profile?.routes || []).length,
  )
}

/**
 * 把没有真实界面内容的域收敛成项目级 1 个「源码档案」Tab。
 *
 * ⚠ 只去重复 Tab，不丢真实信息：所有被合并域的模块、源码文件、依赖、导出符号
 *   与原名 / 原路径都并进保留域（aliases），模块总览的 ?domain= 深链仍可定位。
 *
 * @param {object[]} domains 已经过 mergeDomainFamilies 的域列表
 * @returns {object[]} 收敛后的域列表
 */
export function collapseArchiveDomains(domains) {
  if (!Array.isArray(domains)) return domains || []
  const real = domains.filter(hasRealContent)
  const archive = domains.filter((d) => !hasRealContent(d))
  if (!archive.length) return real
  if (archive.length === 1) return [...real, { ...archive[0], archive: true }]

  /* 复用 mergeFamily 合并全部档案事实（模块 / 文件 / profile / aliases） */
  const merged = mergeFamily(archive)
  merged.key = archive[0].key || ''
  merged.label = '源码档案'
  merged.name = '源码档案'
  merged.family = 'archive'
  merged.familyLabel = '源码档案'
  merged.archive = true
  merged.pattern = 'unknown'
  merged.patternLabel = '源码档案'
  /* 档案域不指向任何真实页面，避免工作台误走 PageProto 分支 */
  merged.page = null
  merged.columns = []
  merged.fields = []
  merged.actions = []
  merged.rows = []
  merged.options = []
  merged.metrics = []
  merged.filters = []
  return [...real, merged]
}
