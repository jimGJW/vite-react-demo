/**
 * MarketBoard · 全球市场实时分析（创意分组二级菜单，单页 tabbar 切换）
 * ===============================================================
 * 侧边栏只留一个二级入口，五大市场（美股/大A/韩国/日本/港股）在同一页内用
 * 市场 tabbar 切换，避免菜单铺三级。路由 /market 单页，无路由参数。
 * 页面结构（自上而下）：
 *   ① 市场 tabbar：五大市场切换（横向可滚动），当前市场高亮
 *   ② 页头：市场名 + 当地时钟 + 交易状态 + 刷新按钮
 *   ③ 板块 tabbar：当前市场的板块，横向可滚动，每个板块各自取实时数据
 *   ④ 今日行情状况图：全板块涨跌幅对比（ECharts 柱状）
 *   ⑤ 当前板块概览：现价 / 涨跌 / 涨跌幅 / 成交额（真实数据，带来源时点）
 *   ⑥ 历史一周分析：当前板块近 8 个交易日收盘价 + 成交量（ECharts 双轴）
 *   ⑦ 数据来源与免责声明
 *
 * 数据零编造：所有数字来自 /api/market/* 代理的东财实时接口；
 * 接口不可用时不显示假数据，只显示明确的降级提示。
 * ⚠ SSR 安全：useMarketData 的 Date/fetch 全在 effect 里，marketStatus 在渲染期读时钟
 *   违反 react-hooks 规则，因此时钟状态由挂载后的 tick state 驱动（初值稳定）。
 */
import { useEffect, useMemo, useState } from 'react'
import { Button, Tag, Tooltip, Spin } from 'antd'
import { ReloadOutlined } from '@ant-design/icons'
import ColorIcon from '@/components/ColorIcon/index.jsx'
import { MARKETS, findMarketByKey, marketStatus, CURRENCY_SYMBOL } from '@/lib/market/config.js'
import { useMarketData } from '@/lib/market/useMarketData.js'
import { TodayChart, WeekChart } from './components/MarketCharts.jsx'
import './index.scss'

const UP = '#d4380d'
const DOWN = '#389e0d'
const FLAT = '#8c8c8c'

/** 涨跌幅着色（红涨绿跌） */
function toneOf(pct) {
  if (pct === null || pct === undefined || !Number.isFinite(pct)) return FLAT
  if (pct > 0) return UP
  if (pct < 0) return DOWN
  return FLAT
}

/** 带符号的涨跌幅文案 */
function signPct(pct) {
  if (pct === null || pct === undefined || !Number.isFinite(pct)) return '—'
  return `${pct > 0 ? '+' : ''}${pct.toFixed(2)}%`
}

/** 现价格式化：大数用千分位 */
function priceText(v) {
  if (v === null || v === undefined || !Number.isFinite(v)) return '—'
  return v >= 1000 ? v.toLocaleString('zh-CN', { maximumFractionDigits: 2 }) : String(v)
}

/** 成交额格式化：人民币/美元习惯用亿 */
function amountText(v) {
  if (v === null || v === undefined || !Number.isFinite(v)) return '—'
  if (v >= 1e8) return `${(v / 1e8).toFixed(2)} 亿`
  if (v >= 1e4) return `${(v / 1e4).toFixed(2)} 万`
  return String(v)
}

/**
 * 页面主组件。
 * @returns {JSX.Element} 全球市场实时分析页
 */
export default function MarketBoard() {
  /* 市场 tab：五大市场在同一页切换，默认美股；不再是路由参数。
     切换市场时同步把板块选中项重置到新市场首板块，避免在 effect 里 setState。 */
  const [activeKey, setActiveKey] = useState(MARKETS[0].key)
  const [activeSecid, setActiveSecid] = useState(MARKETS[0].boards[0].secid)
  const market = findMarketByKey(activeKey) || MARKETS[0]

  const onMarketChange = (key) => {
    const next = findMarketByKey(key)
    if (!next) return
    setActiveKey(key)
    setActiveSecid(next.boards[0].secid)
  }

  /* 板块选中项派生校验：若当前 secid 不属于当前市场（理论上切换时已重置），
     渲染期直接回退到首板块，不靠 effect 补状态。 */
  const board = useMemo(
    () => market.boards.find((b) => b.secid === activeSecid) || market.boards[0],
    [market, activeSecid],
  )

  /* 当地时钟：挂载后每秒 tick，避免渲染期读 Date（SSR 与 hooks 规则）。
     首帧用 setTimeout(0) 在回调里 setState（非同步 effect 调用），随后交给 interval。 */
  const [now, setNow] = useState(null)
  useEffect(() => {
    const tick = () => setNow(new Date())
    const first = window.setTimeout(tick, 0)
    const id = window.setInterval(tick, 1000)
    return () => {
      window.clearTimeout(first)
      window.clearInterval(id)
    }
  }, [])

  const { quotes, histories, loading, error, stale, updatedAt, reload } = useMarketData(market)

  const quote = quotes[board.secid]
  const bars = histories[board.secid] || []
  const status = marketStatus(market, now || new Date(0))

  /* tabbar 横向滚动：mac 滚轮转 scrollLeft，到边界放行不吞事件（市场/板块两层共用） */
  const onTabWheel = (e) => {
    const el = e.currentTarget
    if (el.scrollWidth <= el.clientWidth) return
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY
    const next = el.scrollLeft + delta
    const max = el.scrollWidth - el.clientWidth
    if ((delta < 0 && el.scrollLeft <= 0) || (delta > 0 && el.scrollLeft >= max)) return
    e.preventDefault()
    el.scrollLeft = Math.min(Math.max(next, 0), max)
  }

  return (
    <div className="market-board">
      {/* ① 市场 tabbar：五大市场同页切换（侧边栏只留一个二级入口） */}
      <div className="mk-markettabs" onWheel={onTabWheel} role="tablist" aria-label="切换市场">
        {MARKETS.map((m) => (
          <button
            key={m.key}
            type="button"
            role="tab"
            aria-selected={m.key === market.key}
            className={`mk-markettab ${m.key === market.key ? 'is-active' : ''}`}
            onClick={() => onMarketChange(m.key)}
          >
            <ColorIcon name={m.icon} />
            <span>{m.label}</span>
          </button>
        ))}
      </div>

      {/* ② 页头 */}
      <header className="mk-header">
        <div className="mk-header__main">
          <span className="mk-header__icon"><ColorIcon name={market.icon} /></span>
          <div>
            <h1>{market.label}实时分析</h1>
            <p className="mk-header__desc">{market.boardNote}</p>
          </div>
        </div>
        <div className="mk-header__meta">
          <Tooltip title={`${market.tzLabel}当地时间，仅作交易状态提示`}>
            <Tag color={status.open ? 'red' : 'default'}>
              {status.open ? '● 交易中' : `○ ${status.reason}`} · {status.localTime}
            </Tag>
          </Tooltip>
          {updatedAt && (
            <span className="mk-header__updated">
              更新于 {new Date(updatedAt).toLocaleTimeString('zh-CN', { hour12: false })}
            </span>
          )}
          <Button size="small" icon={<ReloadOutlined />} onClick={reload} loading={loading}>
            刷新
          </Button>
        </div>
      </header>

      {/* 数据源异常提示：不编造数据，只如实说明 */}
      {(error || stale) && (
        <div className="mk-notice" role="status">
          {error || '行情源响应延迟，当前显示缓存数据。'}
        </div>
      )}

      {/* ③ 板块 tabbar（各板块独立，横向可滚动） */}
      <div className="mk-tabs" onWheel={onTabWheel} role="tablist" aria-label={`${market.label}板块`}>
        {market.boards.map((b) => {
          const q = quotes[b.secid]
          const active = b.secid === board.secid
          return (
            <button
              key={b.secid}
              type="button"
              role="tab"
              aria-selected={active}
              className={`mk-tab ${active ? 'is-active' : ''}`}
              onClick={() => setActiveSecid(b.secid)}
            >
              <span className="mk-tab__name">{b.short}</span>
              <span className="mk-tab__pct" style={{ color: toneOf(q?.changePct) }}>
                {signPct(q?.changePct)}
              </span>
            </button>
          )
        })}
      </div>

      {/* ④ 今日行情状况图 */}
      <section className="mk-section">
        <div className="mk-section__head">
          <h2>今日行情状况</h2>
          <span className="mk-section__hint">全板块涨跌幅对比 · 红涨绿跌</span>
        </div>
        <Spin spinning={loading && !Object.keys(quotes).length} wrapperClassName="mk-spin">
          <TodayChart boards={market.boards} quotes={quotes} currency={market.currency} />
        </Spin>
      </section>

      {/* ⑤ 当前板块概览：真实现价/涨跌/成交额 */}
      <section className="mk-overview">
        <div className="mk-overview__title">
          <span>{board.name}</span>
          <Tag>{board.code}</Tag>
          {quote?.quoteTime && <span className="mk-overview__time">行情时点 {quote.quoteTime}</span>}
        </div>
        <div className="mk-overview__grid">
          <div className="mk-metric">
            <span className="mk-metric__label">最新价</span>
            <strong className="mk-metric__value">{priceText(quote?.price)}</strong>
            <span className="mk-metric__unit">{CURRENCY_SYMBOL[market.currency] || market.currency}</span>
          </div>
          <div className="mk-metric">
            <span className="mk-metric__label">涨跌额</span>
            <strong className="mk-metric__value" style={{ color: toneOf(quote?.change) }}>
              {quote?.change === null || quote?.change === undefined ? '—' : `${quote.change > 0 ? '+' : ''}${quote.change}`}
            </strong>
          </div>
          <div className="mk-metric">
            <span className="mk-metric__label">涨跌幅</span>
            <strong className="mk-metric__value" style={{ color: toneOf(quote?.changePct) }}>
              {signPct(quote?.changePct)}
            </strong>
          </div>
          <div className="mk-metric">
            <span className="mk-metric__label">成交额</span>
            <strong className="mk-metric__value">{amountText(quote?.amount)}</strong>
          </div>
        </div>
      </section>

      {/* ⑥ 历史一周分析 */}
      <section className="mk-section">
        <div className="mk-section__head">
          <h2>历史一周分析 · {board.short}</h2>
          <span className="mk-section__hint">近 8 个交易日收盘价与成交量（东财日 K，前复权）</span>
        </div>
        <WeekChart bars={bars} name={board.name} currency={market.currency} />
        {!bars.length && (
          <p className="mk-empty">该板块历史数据暂不可用（需本地开发服务提供行情代理）</p>
        )}
      </section>

      {/* ⑦ 来源与免责声明 */}
      <footer className="mk-footer">
        <p>数据来源：东方财富公开行情接口（实时快照 + 日 K 线），经本地开发代理转发；数据有延迟，以交易所发布为准。</p>
        <p>本页面仅作技术演示与数据可视化，不构成任何投资建议。市场有风险，投资需谨慎。</p>
      </footer>
    </div>
  )
}
