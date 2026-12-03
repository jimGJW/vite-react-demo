/**
 * components/LegacyDomainView/PageProto/data.js · 页面原型的数据推导
 * ===============================================================
 * 把「页面的真实语义内容」推导成「原型要画的条目」。
 *
 * 为什么需要这一层：
 *   源项目给的是**页面级的语义**（首页板块名「定制爱车 / 数字展厅」、
 *   账户页指标「unPayNum / payedNum / couponNum」），
 *   而界面上要画的是**条目级的东西**（卡片、指标块、商品项）。
 *   中间这一步必须做推导，而且要**确定性地**做——
 *   同样的源项目，每次生成必须得到同样的原型，否则没法 diff、没法回归。
 *
 * 推导原则（12/01 去重后）：
 *   1. 只画源项目真实抽到的文案；抽不到就留空，绝不用「示例 X」补足；
 *   2. 真正需要中性化的只有脱敏字段（机构 / 人名 / 状态），不含任何真实标识；
 *   3. 全库统一能力不再逐域重复展示，改由「功能反向索引」页按功能聚合呈现。
 *
 * ⚠ 旧版在 sections/metrics/actions/tabs/fields/options 六个推导函数里都做过
 *   「数量不足补示例」的填充，导致 1203 个域长一个样。12/01 全部移除。
 *
 * ⚠ 不做 i18n（用户 11/17 约定）：本页文案一律中文直给。
 */

/* ---------------- 确定性工具 ---------------- */

/** FNV-1a 哈希（同种子同结果） */
export function hash(str) {
  let h = 0x811c9dc5
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 0x01000193) >>> 0
  }
  return h >>> 0
}

/** 确定性取值 */
export function pick(pool, seed) {
  if (!pool.length) return ''
  return pool[hash(seed) % pool.length]
}

/** 确定性整数 */
export function pickInt(seed, min, max) {
  return min + (hash(seed) % Math.max(1, max - min + 1))
}

/* ---------------- 语义推导 ---------------- */

/**
 * 状态字段 → 中文标签。
 *
 * reducer 里的 key 是英文技术名（unPayNum / payedNum），
 * 界面上要显示中文。未支付 → 待付款，这层映射要**唯一**地做。
 *
 * @param {string} key 状态字段名
 * @returns {string} 中文标签
 */
export function stateLabel(key) {
  const k = String(key || '').split('.').pop()
  /* 命中显式映射表 */
  const table = {
    unPayNum: '待付款',
    payedNum: '已付款',
    consignNum: '待发货',
    successNum: '已完成',
    returnNum: '退款/退货',
    couponNum: '优惠券',
    evaluationNum: '待评价',
    realName: '真实姓名',
    userName: '用户名',
    portraitPic: '头像',
    orderlist: '订单列表',
    orderdetail: '订单详情',
    err: '错误',
    total: '合计',
    count: '数量',
    price: '价格',
    amount: '金额',
    status: '状态',
    list: '列表',
    data: '数据',
    result: '结果',
    res: '结果',
    name: '名称',
    title: '标题',
    phone: '联系电话',
    address: '地址',
    remark: '备注',
    time: '时间',
    date: '日期',
    id: '编号',
    code: '编码',
    user: '用户',
    type: '类型',
    flag: '标记',
    listloading: '加载中',
  }
  if (table[k]) return table[k]
  /* 未命中：按驼峰拆词 + 常见后缀处理 */
  const words = k
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/[_-]+/g, ' ')
    .trim()
  if (!words) return '字段'
  /* 末尾的 Num / List / Result / Info 是技术后缀，展示时去掉 */
  const cleaned = words.replace(/\s(Num|List|Result|Info|Res|Count)$/i, '')
  return cleaned || '字段'
}

/**
 * 状态字段 → 语义角色（决定原型里怎么画它）。
 *
 * @param {string} key 状态字段名
 * @returns {'metric'|'status'|'text'|'count'}
 */
export function stateRole(key) {
  const k = String(key || '').split('.').pop().toLowerCase()
  if (/num$|count$|total$|sum$/.test(k)) return 'metric'
  if (/status|state|type|flag/.test(k)) return 'status'
  if (/list$|array|items/.test(k)) return 'text'
  return 'text'
}

/**
 * 动词词根 → 中文。
 *
 * 单独提出来是为了让「复合词拆分」能复用它
 * （translateCompound 里要按动词前缀切词）。
 */
const VERB_MAP = {
  load: '加载', get: '获取', set: '设置', reset: '重置', update: '更新',
  add: '新增', remove: '删除', delete: '删除', edit: '编辑', save: '保存',
  submit: '提交', confirm: '确认', cancel: '取消', pay: '支付', refund: '退款',
  push: '推送', pull: '拉取', query: '查询', search: '搜索', list: '列表',
  detail: '详情', order: '订单', product: '商品', cart: '购物车', user: '用户',
  login: '登录', logout: '登出', register: '注册', upload: '上传', download: '下载',
  default: '默认', count: '数量', shop: '购物车', banner: '横幅', swipe: '轮播',
  topsales: '热销', api: '接口', error: '错误', done: '完成', err: '异常',
}

/**
 * 名词词根 → 中文。
 *
 * 存量项目里的动作名常是**连写的复合词**：
 *   loadOrderListActoin → load + Order + List
 *   LOAD_ORDERLIST_ACTION → ORDERLIST（连写）
 * 连写的词要能拆开，否则界面上会露出「加载orderlist」这种半成品。
 */
const NOUN_MAP = {
  list: '列表',
  detail: '详情',
  order: '订单',
  product: '商品',
  goods: '商品',
  cart: '购物车',
  shop: '购物车',
  shopcart: '购物车',
  user: '用户',
  person: '个人',
  info: '信息',
  data: '数据',
  page: '页面',
  config: '配置',
  setting: '设置',
  status: '状态',
  state: '状态',
  result: '结果',
  res: '结果',
  code: '编码',
  message: '消息',
  banner: '横幅',
  swipe: '轮播',
  topsales: '热销',
  top: '热门',
  sale: '特惠',
  comment: '评价',
  coupon: '优惠券',
  address: '地址',
  couponcenter: '优惠券中心',
  error: '错误',
  done: '完成',
  api: '接口',
  count: '数量',
  total: '合计',
  price: '价格',
  num: '数量',
  pic: '图片',
  image: '图片',
  log: '日志',
  file: '文件',
  name: '名称',
  type: '类型',
  location: '门店',
  city: '城市',
  finance: '金融',
  insurance: '保险',
  car: '车型',
}

/**
 * 拆复合词并翻译。
 *
 * 策略：按「动词前缀 + 名词」切。
 *   orderlist → order + list → 订单 + 列表
 *   topsales  → top + sales → 热门 + 特惠
 *
 * @param {string} word 单词（小写）
 * @returns {string} 中文
 */
function translateCompound(word) {
  const w = String(word || '').toLowerCase()
  if (!w) return ''
  if (NOUN_MAP[w]) return NOUN_MAP[w]
  /* 逐个前缀试拆（动词表在前，名词表在后） */
  for (const verb of Object.keys(VERB_MAP)) {
    if (w === verb) return VERB_MAP[verb]
    if (w.startsWith(verb) && w.length > verb.length) {
      const rest = w.slice(verb.length)
      if (NOUN_MAP[rest]) return VERB_MAP[verb] + NOUN_MAP[rest]
    }
  }
  /* 复合名词直接命中 */
  for (const noun of Object.keys(NOUN_MAP)) {
    if (w.endsWith(noun) && w.length > noun.length) {
      const head = w.slice(0, w.length - noun.length)
      if (NOUN_MAP[head]) return NOUN_MAP[head] + NOUN_MAP[noun]
      if (VERB_MAP[head]) return VERB_MAP[head] + NOUN_MAP[noun]
    }
  }
  return ''
}

/**
 * 动作名 → 中文动词。
 *
 * LOAD_ORDERLIST_ACTION → 加载订单列表
 * setDetailRefundACTION  → 设置订单详情退款
 *
 * @param {string} name 动作名
 * @returns {string} 中文动词
 */
export function actionLabel(name) {
  const raw = String(name || '')
  const base = raw.replace(/(_?ACTION|_?TYPE|_?PENDING|_?SUCCESS|_?ERROR|_?FAIL|_?REQUEST|_?RESULT)$/i, '')
  if (!base) return '操作'
  const parts = base
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/[_-]+/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
  /* ⚠ 源项目里动作名常带拼写错误的后缀（loadOrderListActoin / loadErrorActoin），
     这些是「Action」的笔误，直接翻译会露出「加载订单列表Actoin」这种半成品。
     所以先把这些噪声词剔掉。 */
  const noise = /^(actoin|action|acion|acton|requst|request|req|param|params)$/i
  const cn = parts
    .filter((w) => !noise.test(w))
    .map((w) => {
      const lower = w.toLowerCase()
      if (VERB_MAP[lower]) return VERB_MAP[lower]
      const compound = translateCompound(lower)
      if (compound) return compound
      /* 未知词保留原样（可能是产品名） */
      return w
    })
    .join('')
  return cn || '操作'
}

/**
 * 动作类型常量 → 短标签（用于筛选器 / 状态页签）。
 *
 * @param {string} name 动作名
 * @returns {string} 短标签
 */
export function actionShortLabel(name) {
  const raw = String(name || '')
  const m = raw.match(/^([A-Z]+)_([A-Z0-9_]+)$/)
  if (m) {
    const prefix = {
      LOAD: '加载', SET: '设置', RESET: '重置', ADD: '新增', DEL: '删除',
      UPDATE: '更新', SUBMIT: '提交', CONFIRM: '确认', GET: '获取', SAVE: '保存',
    }[m[1]]
    const rest = m[2].replace(/_(ACTION|TYPE|PENDING|SUCCESS|ERROR|FAIL|REQUEST|RESULT)$/i, '')
    const restCn = rest
      .split('_')
      .filter(Boolean)
      .map((w) => actionLabel(w.toLowerCase()))
      .join('')
    if (prefix && restCn) return `${prefix}${restCn}`
  }
  return actionLabel(raw)
}
/* ---------------- 条目推导 ---------------- */

/** 中性机构池（脱敏占位） */
const ORG_POOL = ['示例中心', '示例分中心', '示例区域中心']

/** 中性人名池（脱敏占位） */
const PERSON_POOL = ['示例用户 A', '示例用户 B', '示例用户 C']

/** 中性状态池 */
const STATUS_POOL = [
  { v: '正常', tone: 'success' },
  { v: '待处理', tone: 'warning' },
  { v: '已离线', tone: 'default' },
  { v: '异常', tone: 'danger' },
]

/**
 * 推导首页的板块。
 *
 * 板块名优先用源项目 messages.js 里的**真实文案**
 * （「定制爱车 / 快捷订车 / 数字展厅 / 当期特惠」）。
 * 数量不够时才用中性占位补足。
 *
 * @param {object} domain 业务域
 * @param {number} count 需要的板块数
 * @returns {Array<{title:string, desc:string, tone:string}>}
 */
export function deriveSections(domain, count = 6) {
  const labels = domain.page?.content?.labels || []
  const seed = domain.key
  const out = []

  /* 第一梯队：源项目的真实文案（跳过明显是占位的） */
  for (const label of labels) {
    if (out.length >= count) break
    if (!label || label.length < 2) continue
    if (/^This is /i.test(label)) continue
    /* 同一句不重复 */
    if (out.some((x) => x.title === label)) continue
    out.push({
      title: label,
      desc: pick(['查看详情', '立即了解', '查看更多', '进入专区'], `${seed}:${label}`),
      tone: ['blue', 'cyan', 'purple', 'gold', 'green', 'magenta'][out.length % 6],
      real: true,
    })
  }

  /* ⚠ 12/01 去重：不再用「示例板块 A/B/C」补足——那一层是每个域都一样的
     假文案。抽不到源文案就返回空，由调用方按需渲染空态或直接留白。 */
  return out
}

/**
 * 推导指标块（账户页 / 仪表盘）。
 *
 * 指标名来自 reducer 的真实状态字段（unPayNum / payedNum / couponNum），
 * 数值是确定性的中性示例。
 *
 * @param {object} domain 业务域
 * @param {number} count 需要的指标数
 * @returns {Array<{label:string, value:number, tone:string}>}
 */
export function deriveMetrics(domain, count = 6) {
  const keys = (domain.page?.content?.stateKeys || []).filter((k) => stateRole(k) === 'metric')
  /* 去重（去掉路径前缀，personInfo.unPayNum 与 unPayNum 是同一个指标） */
  const uniq = []
  for (const k of keys) {
    const leaf = k.split('.').pop()
    if (!uniq.includes(leaf)) uniq.push(leaf)
  }
  const seed = domain.key
  const tones = ['blue', 'green', 'gold', 'purple', 'cyan', 'magenta']
  const out = []

  for (const leaf of uniq) {
    if (out.length >= count) break
    out.push({
      label: stateLabel(leaf),
      value: pickInt(`${seed}:${leaf}`, 0, 99),
      tone: tones[out.length % tones.length],
      key: leaf,
      real: true,
    })
  }

  /* ⚠ 12/01 去重：不再用「示例指标 1/2/3」补足——每个域都长一样。
     指标只来自源 reducer 的真实状态字段，抽不到就返回空。 */
  return out
}

/**
 * 推导列表条目（商品 / 车辆 / 记录）。
 *
 * 名称优先用源项目真实文案（CarLists 里的「朗行 / 桑塔纳·浩纳」、
 * 真实价格「75900元起」），这样列表页画出来的就是源项目那批车型。
 *
 * @param {object} domain 业务域
 * @param {number} count 需要的条目数
 * @returns {Array<object>} 条目
 */
export function deriveItems(domain, count = 8) {
  const labels = (domain.page?.content?.labels || []).filter(
    (l) => l && l.length >= 2 && l.length <= 24 && !/^This is /i.test(l),
  )
  const seed = domain.key
  const out = []

  /* 真实文案里混着价格（「75900元起」）与分类（「两厢 / 三厢」），
     分开归类：价格进 price，其余进 title。 */
  const priceLabels = labels.filter((l) => /\d+\s*元|¥|￥/.test(l))
  const nameLabels = labels.filter((l) => !/\d+\s*元|¥|￥/.test(l))

  /* ⚠ 12/01 去重：不再补足条目数量。
     条目只来自源项目真实文案（nameLabels）；抽不到就返回空数组。
     价格缺失时留空（不再编造「NNN 元起」）。 */
  if (!nameLabels.length) return out

  for (let i = 0; i < Math.min(count, nameLabels.length); i += 1) {
    const price = priceLabels.length
      ? priceLabels[i % priceLabels.length]
      : ''
    out.push({
      id: `${seed}#item-${i}`,
      title: nameLabels[i],
      price,
      priceValue: parsePrice(price),
      desc: pick(['在售', '热销', '预售', '可订制'], `${seed}:d${i}`),
      org: pick(ORG_POOL, `${seed}:o${i}`),
      owner: pick(PERSON_POOL, `${seed}:p${i}`),
      status: pick(STATUS_POOL, `${seed}:s${i}`),
      tag: '源项目文案',
      real: true,
    })
  }
  return out
}

/**
 * 从「75900元起」这类文案里解析数值。
 *
 * @param {string} text 价格文案
 * @returns {number} 数值（解析不出返回 0）
 */
export function parsePrice(text) {
  const m = String(text || '').match(/(\d+(?:\.\d+)?)/)
  return m ? Number(m[1]) : 0
}

/**
 * 推导详情页的属性表。
 *
 * @param {object} domain 业务域
 * @param {number} count 需要的属性数
 * @returns {Array<{label:string, value:string}>}
 */
export function deriveAttributes(domain, count = 8) {
  const keys = domain.page?.content?.stateKeys || []
  const seed = domain.key
  const out = []
  const seen = new Set()

  for (const k of keys) {
    if (out.length >= count) break
    const leaf = k.split('.').pop()
    if (seen.has(leaf)) continue
    if (leaf === 'res' || leaf === 'err') continue
    seen.add(leaf)
    out.push({
      label: stateLabel(leaf),
      value: pick(['示例值', '已配置', '正常', '—'], `${seed}:${leaf}`),
      key: leaf,
    })
  }
  return out
}

/**
 * 推导可用操作按钮。
 *
 * 优先用源项目真实动作（loadOrderListActoin / setDetailRefundACTION），
 * 翻译成中文动词。
 *
 * @param {object} domain 业务域
 * @param {number} count 需要的按钮数
 * @returns {Array<{label:string, kind:string}>}
 */
export function deriveActions(domain, count = 5) {
  const fns = domain.page?.content?.actionFns || []
  const constants = domain.page?.content?.actions || []
  const seed = domain.key
  const out = []
  const seen = new Set()

  for (const fn of fns) {
    if (out.length >= count) break
    if (/^defaultAction$/i.test(fn)) continue
    const label = actionLabel(fn)
    if (seen.has(label)) continue
    seen.add(label)
    out.push({ label, kind: 'link', real: true })
  }

  /* 常量里的动作类型（源码里没有对应函数时用） */
  for (const c of constants) {
    if (out.length >= count) break
    if (/^DEFAULT_ACTION$/i.test(c)) continue
    const label = actionShortLabel(c)
    if (seen.has(label)) continue
    seen.add(label)
    out.push({ label, kind: 'link', real: true })
  }

  /* ⚠ 12/01 去重：不再用「提交/重置/导出/刷新/更多」补足——
     五个假动作在每个域都出现一遍，是最典型的重复占位。
     动作只来自源项目的 actionFns / actions，抽不到就返回空。 */
  void seed
  return out
}

/**
 * 推导筛选页签（订单页的状态分类）。
 *
 * @param {object} domain 业务域
 * @param {number} count 需要的页签数
 * @returns {Array<{key:string, label:string}>}
 */
export function deriveTabs(domain, count = 5) {
  const labels = (domain.page?.content?.labels || []).filter(
    (l) => l && l.length >= 2 && l.length <= 12 && !/^This is /i.test(l),
  )
  const seed = domain.key
  const out = []
  const seen = new Set()

  for (const label of labels) {
    if (out.length >= count) break
    if (seen.has(label)) continue
    seen.add(label)
    out.push({ key: `tab-${out.length}`, label, real: true })
  }

  /* ⚠ 12/01 去重：不再用「全部/待处理/进行中/已完成/已关闭」补足——
     这套默认页签在每个订单页都长一样。页签只来自源项目真实文案。 */
  void seed
  return out
}

/**
 * 推导表单字段。
 *
 * 优先用源项目真实的状态字段（AddAddress 的字段），
 * 不足时用域的 fields 补。
 *
 * @param {object} domain 业务域
 * @param {number} count 需要的字段数
 * @returns {Array<{key:string, label:string, type:string, required:boolean}>}
 */
export function deriveFormFields(domain, count = 6) {
  const out = []
  const seen = new Set()

  for (const f of domain.fields || []) {
    if (out.length >= count) break
    if (seen.has(f.key)) continue
    seen.add(f.key)
    out.push({
      key: f.key,
      label: f.label,
      type: f.type === 'select' ? 'select' : 'input',
      required: /name|phone|mobile|address|code|id|姓名|电话|地址|编码/i.test(`${f.key} ${f.label}`),
      real: true,
    })
  }

  /* 真实文案里如果带「请输入XX」这种提示，也能反推出字段 */
  for (const label of domain.page?.content?.labels || []) {
    if (out.length >= count) break
    const m = label.match(/^(?:请输入|请填写|请选择)(.{2,10})$/)
    if (!m) continue
    const fname = m[1]
    if (seen.has(fname)) continue
    seen.add(fname)
    out.push({
      key: `f${out.length}`,
      label: fname,
      type: /选择/.test(label) ? 'select' : 'input',
      required: true,
      real: true,
    })
  }

  /* ⚠ 12/01 去重：不再用「示例名称/示例说明…」补足。
     表单字段只来自源项目的 fields 与「请输入 XX」文案，抽不到就返回空。 */
  return out
}

/**
 * 表单下拉候选项：优先用源项目自己的文案，不足时补中性选项。
 *
 * 早前这里在 JSX 里写死「选项一 / 选项二 / 选项三」，
 * 与「界面文字优先来自源项目」的约定矛盾，改为从语义内容推导。
 *
 * @param {object} domain 业务域
 * @param {object} field 表单字段
 * @param {number} count 需要的候选数
 * @returns {string[]} 候选项
 */
export function deriveOptions(domain, field, count = 4) {
  const seed = domain.key
  const labels = (domain.page?.content?.labels || []).filter(
    (l) => l && l.length >= 2 && l.length <= 10 && !/^This is /i.test(l) && !/\d+\s*元/.test(l),
  )
  const seen = new Set([field?.label])
  const out = []
  for (const label of labels) {
    if (out.length >= count) break
    if (seen.has(label)) continue
    seen.add(label)
    out.push(label)
  }
  /* ⚠ 12/01 去重：不再用「示例选项 A/B/C」补足。
     候选项只来自源项目文案，抽不到就返回空数组（不用假选项填满下拉框）。 */
  if (!out.length) return []
  /* 用种子做一次确定性轮转，让不同页面有自己的候选项顺序 */
  const shift = hash(`${seed}:${field?.key || ''}`) % out.length
  return [...out.slice(shift), ...out.slice(0, shift)].slice(0, count)
}

/**
 * 文档正文块：按当前目录项从源项目文案 / 状态字段 / 动作里确定性取。
 *
 * @param {object} domain 业务域
 * @param {number} active 当前目录项下标
 * @returns {Array<{key:string, text:string}>} 正文块
 */
export function deriveDocBlocks(domain, active = 0) {
  const content = domain.page?.content || {}
  const pool = [
    ...(content.labels || []),
    ...(content.stateKeys || []).map(stateLabel),
    ...(content.actionFns || []).map(actionLabel),
  ].filter(Boolean)
  const fallback = ['源项目页面结构', '状态字段说明', '交互动作清单']
  const source = pool.length ? pool : fallback
  const start = (Math.max(0, active) * 3) % source.length
  return Array.from({ length: 3 }, (_, i) => {
    const text = source[(start + i) % source.length]
    return { key: `doc-${active}-${i}`, text }
  })
}

/**
 * 页面标题：优先用源项目的页面名，其次用路由末段。
 *
 * @param {object} domain 业务域
 * @returns {string} 标题
 */
export function pageTitle(domain) {
  const name = domain.page?.name || domain.label || domain.name
  return String(name || '页面')
}

/**
 * 语义原型 → 中文标签（页签、页头用）。
 *
 * @type {Record<string, string>}
 */
export const KIND_TAG = {
  home: '首页',
  list: '列表页',
  detail: '详情页',
  form: '表单页',
  cart: '购物车',
  order: '订单',
  account: '账户中心',
  dashboard: '仪表盘',
  config: '配置页',
  doc: '文档页',
  other: '其它页面',
}
