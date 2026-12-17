/**
 * 全球市场行情聚合中间件（仅 dev server，生产构建不含）。
 *
 * 页面不直连行情源的原因：东财 / 腾讯行情接口都不发 CORS 头，浏览器直连必被拦；
 * 且东财对单 IP 短时间高频请求会临时封禁（实测连续 3~5 次后返回空响应），
 * 所以必须在服务端做「批量合并 + 缓存 + 串行错峰」，把外部请求压到最低。
 *
 * 数据源（均为免密钥公开接口，仅用于本地演示）：
 *   实时快照 push2.eastmoney.com/api/qt/ulist.np  一次可带多个 secid，涨跌/现价/成交额
 *   历史 K 线 21.push2his.eastmoney.com/api/qt/stock/kline  日线，近 8 个交易日
 *   交易状态 同一批实时数据里带 f124（行情时间戳）；休市判断在前端按各市场时段做
 *
 * 缓存策略（关键）：
 *   实时 15s / 历史 120s。既保证「今日行情」有实时感，又不至于把上游打爆。
 *   失败时若有旧缓存，降级返回 stale:true + error，前端可以显示「数据延迟」而不是白屏。
 *
 * 缓存条目结构 { at, value }；模块级 Map 只在 dev server 进程内，重启即清空。
 */
import https from 'node:https'
import { URL } from 'node:url'

/** 上游请求超时：镜像轮换最多 3 个域名，单个 8s 上限，避免失败时页面干等 40s */
const UPSTREAM_TIMEOUT = 8000
/** 实时快照缓存 15 秒：指数盘中跳动，但 15 秒粒度足够且能挡住高频轮询 */
const QUOTE_TTL = 15_000
/** 历史 K 线缓存 120 秒：日线一天才变一次，缓存久一点无妨 */
const HISTORY_TTL = 120_000

/**
 * 东财日 K 线有多个等价子域，单 IP 高频请求会临时封禁某一个（实测整个冷却期
 * 可达数十秒）。轮换 + 失败切换下一个，避免历史图因单域名被封而全空。
 */
const HISTORY_HOSTS = [
  '21.push2his.eastmoney.com',
  '33.push2his.eastmoney.com',
  'push2his.eastmoney.com',
  '63.push2his.eastmoney.com',
]
let historyHostIndex = 0

/** 实时快照同样有等价镜像域名，单域被限时自动切换（与历史同源同策略） */
const QUOTE_HOSTS = [
  'push2.eastmoney.com',
  '21.push2.eastmoney.com',
  '48.push2.eastmoney.com',
]
let quoteHostIndex = 0

/** 统一缓存，key 为「类型:参数」 */
const cache = new Map()

/**
 * 带超时的 HTTPS GET。用 node:https 而非全局 fetch：
 * fetch 在本环境对 push2his 偶发 UND_ERR_SOCKET，https 模块更稳。
 * @param {string} url 完整请求地址
 * @returns {Promise<string>} 响应文本
 */
function httpsGet(url) {
  return new Promise((resolve, reject) => {
    const req = https.get(
      url,
      {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36',
          Referer: 'https://quote.eastmoney.com/',
          Accept: '*/*',
        },
        timeout: UPSTREAM_TIMEOUT,
      },
      (res) => {
        // 非 200 直接以错误结案，避免把错误页当 JSON 解析
        if (res.statusCode !== 200) {
          res.resume()
          reject(new Error(`HTTP ${res.statusCode}`))
          return
        }
        let body = ''
        res.setEncoding('utf8')
        res.on('data', (chunk) => { body += chunk })
        res.on('end', () => resolve(body))
      },
    )
    req.on('timeout', () => req.destroy(new Error('upstream timeout')))
    req.on('error', reject)
  })
}

/**
 * 取缓存，未命中或过期则调用 fetcher；失败时降级返回旧值并标记 stale。
 * @param {string} key 缓存键
 * @param {number} ttl 有效期（毫秒）
 * @param {Function} fetcher 异步取数函数
 * @returns {Promise<object>} 带 ok 字段的结果对象
 */
async function withCache(key, ttl, fetcher) {
  const hit = cache.get(key)
  const now = Date.now()
  if (hit && now - hit.at < ttl) return hit.value
  try {
    const value = await fetcher()
    cache.set(key, { at: now, value })
    return value
  } catch (e) {
    if (hit) return { ...hit.value, stale: true, error: String(e && e.message) }
    return { ok: false, error: String(e && e.message) }
  }
}

/**
 * 把上游返回的 f2/f3/f4 数字安全转成 number。
 * 空值、'-' 等非数字一律返回 null，避免 NaN 进图表。
 */
function num(v) {
  if (v === null || v === undefined || v === '-' || v === '') return null
  const n = Number(v)
  return Number.isFinite(n) ? n : null
}

/**
 * 批量实时快照：一次请求拿多个 secid 的现价/涨跌/涨跌幅/成交额。
 * @param {string[]} secids 东财 secid 列表，如 ['100.DJIA','100.NDX']
 * @returns {Promise<object>} { ok, quotes: { [secid]: {...} }, fetchedAt }
 */
export async function fetchQuotes(secids) {
  const key = `q:${secids.join(',')}`
  return withCache(key, QUOTE_TTL, async () => {
    // 主域被临时封禁时轮换镜像，避免实时快照整页失效
    let lastErr = null
    let text = null
    for (let attempt = 0; attempt < QUOTE_HOSTS.length; attempt += 1) {
      const host = QUOTE_HOSTS[(quoteHostIndex + attempt) % QUOTE_HOSTS.length]
      const url = new URL(`https://${host}/api/qt/ulist.np/get`)
      url.searchParams.set('fltt', '2')
      url.searchParams.set('secids', secids.join(','))
      // f2 现价 f3 涨跌幅 f4 涨跌额 f5 成交量(手) f6 成交额 f12 代码 f13 市场 f14 名称 f124 行情时间戳
      url.searchParams.set('fields', 'f1,f2,f3,f4,f5,f6,f12,f13,f14,f124')
      try {
        text = await httpsGet(url.toString())
        quoteHostIndex = (quoteHostIndex + attempt) % QUOTE_HOSTS.length
        break
      } catch (e) {
        lastErr = e
      }
    }
    if (text === null) throw lastErr || new Error('行情源全部不可用')
    const json = JSON.parse(text)
    const diff = json?.data?.diff
    if (!Array.isArray(diff)) throw new Error('上游未返回行情数据')
    const quotes = {}
    for (const d of diff) {
      const secid = `${d.f13}.${d.f12}`
      quotes[secid] = {
        secid,
        code: d.f12,
        name: d.f14,
        price: num(d.f2),
        changePct: num(d.f3),
        change: num(d.f4),
        volume: num(d.f5),
        amount: num(d.f6),
        quoteTime: d.f124 ? new Date(Number(d.f124) * 1000).toISOString() : null,
      }
    }
    return { ok: true, quotes, fetchedAt: Date.now() }
  })
}

/**
 * 单板块历史日 K 线：取近 N 个交易日。
 * 上游 klines 每行格式：日期,开盘,收盘,最高,最低,成交量(手),成交额,振幅,涨跌幅,涨跌额,换手率
 * @param {string} secid 东财 secid
 * @param {number} limit 取几根 K 线
 * @returns {Promise<object>} { ok, secid, name, bars: [{date,open,close,high,low,volume,amount,pct}] }
 */
export async function fetchHistory(secid, limit = 8) {
  const key = `h:${secid}:${limit}`
  return withCache(key, HISTORY_TTL, async () => {
    // 从上次成功的下一个域名开始轮换，失败则依次尝试其余域名
    let lastErr = null
    let text = null
    for (let attempt = 0; attempt < HISTORY_HOSTS.length; attempt += 1) {
      const host = HISTORY_HOSTS[(historyHostIndex + attempt) % HISTORY_HOSTS.length]
      const url = new URL(`https://${host}/api/qt/stock/kline/get`)
      url.searchParams.set('secid', secid)
      url.searchParams.set('fields1', 'f1,f2,f3')
      url.searchParams.set('fields2', 'f51,f52,f53,f54,f55,f56,f57,f58,f59')
      url.searchParams.set('klt', '101') // 日线
      url.searchParams.set('fqt', '1') // 前复权
      url.searchParams.set('end', '20500101')
      url.searchParams.set('lmt', String(limit))
      try {
        text = await httpsGet(url.toString())
        historyHostIndex = (historyHostIndex + attempt) % HISTORY_HOSTS.length
        break
      } catch (e) {
        lastErr = e
      }
    }
    if (text === null) throw lastErr || new Error('K线源全部不可用')
    const json = JSON.parse(text)
    const klines = json?.data?.klines
    if (!Array.isArray(klines)) throw new Error('上游未返回K线数据')
    const bars = klines.map((line) => {
      const p = String(line).split(',')
      return {
        date: p[0],
        open: num(p[1]),
        close: num(p[2]),
        high: num(p[3]),
        low: num(p[4]),
        volume: num(p[5]),
        amount: num(p[6]),
        pct: num(p[8]),
      }
    })
    return { ok: true, secid, name: json?.data?.name || '', bars, fetchedAt: Date.now() }
  })
}

/**
 * Vite 插件：把上面的取数函数挂到 dev server 中间件。
 * 前端只认两个端点：
 *   GET /api/market/quotes?secids=100.DJIA,100.NDX    批量实时
 *   GET /api/market/history?secid=100.DJIA&limit=8    单板块历史
 * 生产构建不含本中间件，对应请求会 404，前端据此显示「实时数据需本地开发服务」。
 */
export function serveMarketData() {
  return {
    name: 'serve-market-data',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const u = new URL(req.url || '/', 'http://localhost')
        if (u.pathname !== '/api/market/quotes' && u.pathname !== '/api/market/history') return next()

        res.setHeader('Content-Type', 'application/json; charset=utf-8')
        res.setHeader('Cache-Control', 'no-store')
        res.setHeader('Access-Control-Allow-Origin', '*')
        try {
          let data
          if (u.pathname === '/api/market/quotes') {
            const raw = u.searchParams.get('secids') || ''
            const secids = raw.split(',').map((s) => s.trim()).filter(Boolean).slice(0, 20)
            if (!secids.length) throw new Error('缺少 secids 参数')
            data = await fetchQuotes(secids)
          } else {
            const secid = u.searchParams.get('secid') || ''
            if (!secid) throw new Error('缺少 secid 参数')
            const limit = Math.min(Math.max(Number(u.searchParams.get('limit')) || 8, 2), 30)
            data = await fetchHistory(secid, limit)
          }
          res.end(JSON.stringify(data))
        } catch (e) {
          res.statusCode = 502
          res.end(JSON.stringify({ ok: false, error: String(e && e.message) }))
        }
      })
    },
  }
}
