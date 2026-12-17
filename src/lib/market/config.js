/**
 * 全球市场板块真源 —— 五大市场的 tabbar 板块、secid、货币与交易时段。
 * ===============================================================
 * ⚠ secid 不是猜的：来自东方财富全球指数清单接口（fs=m:100，实测 63 条），
 *   以及沪深指数清单（1. / 0. 前缀）。改动前先用 /api/market/quotes 验证能返回。
 * ⚠ 页面零业务数字：现价/涨跌/历史 K 线全部走 /api/market/* 实时取，
 *   这里只放「板块身份 + 展示配置」，不放任何行情数值。
 * ⚠ 红涨绿跌：中国用户习惯，涨=红 #d4380d / 跌=绿 #389e0d，勿改成美股配色。
 */

/**
 * 交易时段（本地时区，仅用于前端判定「盘中/休市」标注，不参与取数）：
 *   us 美东 ET（夏令 21:30-04:00 / 冬令 22:30-05:00 北京），简化按 ET 本地 09:30-16:00
 *   cn 北京 09:30-11:30 / 13:00-15:00
 *   hk 香港同北京
 *   jp 东京 09:00-15:00（北京 08:00-14:00）
 *   kr 首尔 09:00-15:30（北京 08:00-14:30）
 * tzOffset 是该市场相对 UTC 的分钟偏移（用于把当前时刻换算成当地时钟）。
 */
export const MARKETS = [
  {
    key: 'us',
    label: '美股',
    path: '/market',
    icon: 'FundProjectionScreen',
    currency: 'USD',
    tzOffset: -5 * 60, // 美东标准时；夏令时会差 1 小时，仅用于状态提示，不影响数据
    tzLabel: '美东',
    session: [[9 * 60 + 30, 16 * 60]],
    boardNote: '美股隔夜收盘，与 A 股当日不是同一时点',
    boards: [
      { secid: '100.DJIA', code: 'DJIA', name: '道琼斯', short: '道指' },
      { secid: '100.NDX', code: 'NDX', name: '纳斯达克', short: '纳指' },
      { secid: '100.SPX', code: 'SPX', name: '标普500', short: '标普' },
      { secid: '100.NDX100', code: 'NDX100', name: '纳斯达克100', short: '纳指100' },
    ],
  },
  {
    key: 'cn',
    label: '大A',
    path: '/market',
    icon: 'Gold',
    currency: 'CNY',
    tzOffset: 8 * 60,
    tzLabel: '北京',
    session: [[9 * 60 + 30, 11 * 60 + 30], [13 * 60, 15 * 60]],
    boardNote: '沪深两市同一交易日，指数口径为交易所发布',
    boards: [
      { secid: '1.000001', code: '000001', name: '上证指数', short: '上证' },
      { secid: '0.399001', code: '399001', name: '深证成指', short: '深成' },
      { secid: '0.399006', code: '399006', name: '创业板指', short: '创业板' },
      { secid: '1.000688', code: '000688', name: '科创50', short: '科创50' },
      { secid: '1.000300', code: '000300', name: '沪深300', short: '沪深300' },
      { secid: '0.399905', code: '399905', name: '中证500', short: '中证500' },
    ],
  },
  {
    key: 'kr',
    label: '韩国',
    path: '/market',
    icon: 'RadarChart',
    currency: 'KRW',
    tzOffset: 9 * 60,
    tzLabel: '首尔',
    session: [[9 * 60, 15 * 60 + 30]],
    boardNote: 'KOSPI 与 KOSPI200 均为韩国交易所指数',
    boards: [
      { secid: '100.KS11', code: 'KS11', name: '韩国KOSPI', short: 'KOSPI' },
      { secid: '100.KOSPI200', code: 'KOSPI200', name: '韩国KOSPI200', short: 'KOSPI200' },
    ],
  },
  {
    key: 'jp',
    label: '日本',
    path: '/market',
    icon: 'Sun',
    currency: 'JPY',
    tzOffset: 9 * 60,
    tzLabel: '东京',
    session: [[9 * 60, 15 * 60]],
    boardNote: '日经225 为日本经济新闻社编制，非交易所官方指数',
    boards: [
      { secid: '100.N225', code: 'N225', name: '日经225', short: '日经225' },
    ],
  },
  {
    key: 'hk',
    label: '港股',
    path: '/market',
    icon: 'Global',
    currency: 'HKD',
    tzOffset: 8 * 60,
    tzLabel: '香港',
    session: [[9 * 60 + 30, 12 * 60], [13 * 60, 16 * 60]],
    boardNote: '港股与 A 股同步开市，恒生科技100 为港交所科技主题指数',
    boards: [
      { secid: '100.HSI', code: 'HSI', name: '恒生指数', short: '恒指' },
      { secid: '100.HSCEI', code: 'HSCEI', name: '国企指数', short: '国企' },
      { secid: '100.HKEXT100', code: 'HKEXT100', name: '香港科技100', short: '科技100' },
    ],
  },
]

/** 按 path 找市场配置 */
export function findMarketByPath(pathname) {
  return MARKETS.find((m) => m.path === pathname) || null
}

/** 按 key 找市场配置 */
export function findMarketByKey(key) {
  return MARKETS.find((m) => m.key === key) || null
}

/** 展开某市场全部 secid，供批量实时请求一次带走 */
export function secidsOf(market) {
  return market ? market.boards.map((b) => b.secid) : []
}

/**
 * 判断市场当前是否处于交易时段（按市场当地时间，周一~周五）。
 * @param {object} market 市场配置
 * @param {Date} now 当前时刻，默认取系统时钟（仅客户端调用）
 * @returns {{open: boolean, localTime: string, reason: string}}
 */
export function marketStatus(market, now = new Date()) {
  // 目标本地 = UTC + market.tzOffset；统一用 getUTC* 读墙钟时间，
  // 这样不管运行环境在哪个时区，判定结果都一致（SSR 与浏览器不会打架）。
  const d = new Date(now.getTime() + market.tzOffset * 60000)
  const hhmm = d.getUTCHours() * 60 + d.getUTCMinutes()
  const day = d.getUTCDay()
  const weekday = day >= 1 && day <= 5
  const inSession = weekday && market.session.some(([s, e]) => hhmm >= s && hhmm < e)
  const h = String(d.getUTCHours()).padStart(2, '0')
  const mi = String(d.getUTCMinutes()).padStart(2, '0')
  return {
    open: inSession,
    localTime: `${h}:${mi}`,
    reason: !weekday ? '周末休市' : inSession ? '交易中' : '非交易时段',
  }
}

/** 货币符号：用于图表与卡片标注，不做汇率换算（跨市场不可直接比绝对值） */
export const CURRENCY_SYMBOL = { USD: '$', CNY: '¥', KRW: '₩', JPY: '¥', HKD: 'HK$' }
