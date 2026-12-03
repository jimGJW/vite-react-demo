/**
 * lib/legacy/pageKind.js · 页面语义原型的**二次判定**
 * ===============================================================
 * 为什么要二次判定：
 *   pages.js 的第一轮判定只看「页面名 + 路由 path」，
 *   于是 AddAddress 这种页面会落到 other —— 名字里没有 form/edit 之类的词。
 *   但它明明是个**表单页**：源项目里它的 messages.js 写着
 *   「收货人 / 联系方式 / 地区选择 / 详细地址 / 新增地址 / 保存地址」。
 *
 *   第一轮判定的输入只有名字，信息不足；
 *   页面**真实文案**是更强的信号——
 *   「保存地址」「请输入」这种词一出现，基本就是表单页。
 *
 * 所以这里做第二遍：用页面真实文案 + 状态模型，把判不准的页面归正。
 * ⚠ 只在第一轮结果是 other（或明显判错）时才改，
 *   不去覆盖已经明确命中的类型（避免「我的订单」被当成 account）。
 */

/**
 * 文案 / 状态 → 语义原型的信号表。
 *
 * 权重：命中即计分，取最高分；同分按表内顺序。
 */
const CONTENT_RULES = [
  [
    'cart',
    [
      ['购物车', 3], ['结算', 3], ['加入购物车', 3], ['合计金额', 2], ['小计', 2],
      ['数量', 1], ['删除商品', 2], ['shopcart', 2], ['cart', 2],
    ],
  ],
  [
    'order',
    [
      ['订单', 3], ['退款', 3], ['退货', 3], ['物流', 2], ['发货', 2], ['收货', 2],
      ['下单', 3], ['结算', 2], ['order', 2], ['pay', 1], ['售后', 2],
    ],
  ],
  [
    'form',
    [
      ['保存地址', 3], ['新增地址', 3], ['保存', 2], ['提交', 2], ['请输入', 3],
      ['请选择', 3], ['请填写', 3], ['填写', 2], ['收货人', 2], ['联系方式', 2],
      ['详细地址', 2], ['备注', 1], ['姓名', 1], ['手机号', 2], ['验证码', 2],
    ],
  ],
  [
    'detail',
    [
      ['详情', 3], ['介绍', 2], ['参数', 2], ['规格', 2], ['配置详情', 2],
      ['说明', 1], ['详情页', 3],
    ],
  ],
  [
    'list',
    [
      ['列表', 2], ['全部', 1], ['筛选', 2], ['搜索', 2], ['管理', 2], ['查询', 2],
    ],
  ],
  [
    'account',
    [
      ['个人中心', 3], ['账户', 3], ['我的', 2], ['个人资料', 3], ['会员', 2],
      ['用户中心', 3], ['头像', 1], ['账号', 2],
    ],
  ],
  [
    'home',
    [
      ['首页', 3], ['轮播', 2], ['banner', 2], ['swipe', 2], ['热销', 2], ['推荐', 1],
    ],
  ],
  [
    'dashboard',
    [
      ['仪表盘', 3], ['看板', 3], ['统计', 2], ['概览', 2], ['数据概览', 3], ['监控', 2],
    ],
  ],
  [
    'config',
    [['设置', 2], ['配置', 2], ['偏好', 2], ['参数设置', 3]],
  ],
  [
    'doc',
    [['说明', 1], ['帮助', 2], ['指南', 2], ['文档', 3], ['常见问题', 2]],
  ],
]

/**
 * 状态字段名 → 信号。
 *
 * reducer 里的字段名是英文技术名，但形态很典型：
 *   unPayNum / payedNum → 账户中心的指标
 *   orderlist / orderdetail → 订单页
 *   realName / phone / address → 表单字段
 */
const STATE_RULES = [
  ['account', ['unpaynum', 'payednum', 'couponnum', 'consignnum', 'evaluationnum', 'portraitpic', 'personinfo']],
  ['order', ['orderlist', 'orderdetail', 'refund', 'logistic']],
  ['form', ['realname', 'phonenum', 'mobile', 'address', 'verifycode', 'email', 'postcode']],
  ['cart', ['shopcart', 'cartcount', 'cartlist']],
  ['dashboard', ['totalcount', 'chartdata', 'statistics']],
]

/**
 * 归一化：去空格、全角转半角、小写。
 *
 * @param {string} s 字符串
 * @returns {string} 归一化结果
 */
function norm(s) {
  return String(s || '')
    .replace(/[！-～]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0))
    /* ⚠ 全角空格（U+3000）必须写成转义形式：
       直接把全角空格打进正则字面量会触发 no-irregular-whitespace。 */
    .replace(/[\s\u3000]/g, '')
    .toLowerCase()
}

/**
 * 用页面真实文案 + 状态模型，对第一轮判定做二次修正。
 *
 * @param {string} kind 第一轮判定结果
 * @param {object} content 页面语义内容（labels / stateKeys）
 * @param {object} [opts] 选项
 * @param {boolean} [opts.strict] 只在第一轮是 other 时才修正（默认 true）
 * @returns {string} 修正后的语义原型
 */
export function refineKind(kind, content, opts = {}) {
  const strict = opts.strict !== false
  if (!content) return kind
  if (strict && kind && kind !== 'other') return kind

  const labels = (content.labels || []).map(norm).filter(Boolean)
  const states = (content.stateKeys || []).map((k) => norm(String(k).split('.').pop()))

  const scores = new Map()
  const bump = (k, n) => scores.set(k, (scores.get(k) || 0) + n)

  for (const [target, signals] of CONTENT_RULES) {
    for (const [word, weight] of signals) {
      const w = norm(word)
      if (!w) continue
      for (const label of labels) {
        if (label.includes(w)) {
          bump(target, weight)
          break
        }
      }
    }
  }

  for (const [target, keys] of STATE_RULES) {
    for (const key of keys) {
      if (states.includes(key)) {
        bump(target, 2)
        break
      }
    }
  }

  if (!scores.size) return kind

  let best = null
  let bestScore = 0
  /* 迭代顺序即 CONTENT_RULES / STATE_RULES 的声明顺序，同分时先声明的赢 */
  for (const [target] of [...CONTENT_RULES, ...STATE_RULES]) {
    const s = scores.get(target) || 0
    if (s > bestScore) {
      best = target
      bestScore = s
    }
  }
  return best || kind
}

/**
 * 判定一个页面是不是「首页」。
 *
 * 首页在界面上是入口，位置特殊——
 * 路由 path 为 '/' 或页面名带 home/index 的都算。
 *
 * @param {object} page 页面对象
 * @returns {boolean} 是否首页
 */
export function isHomePage(page) {
  if (!page) return false
  const path = String(page.path || '')
  if (path === '/' || path === '/index') return true
  return /home|index|main|portal|landing/i.test(String(page.name || ''))
}

export default refineKind
