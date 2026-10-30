/**
 * GeoBoard ui · 地球看板共用 UI 原子组件与格式化小工具
 * ===============================================================
 * 做什么：Panel（卡片外壳）、Metric（数值块）两个展示组件 + 主题/时间/配色小工具，
 * 供 GeoBoard 各页签与图表复用，与 AstroBoard 的同类组件保持同构但独立。
 * 数据来源：不做网络请求；阈值/分档色全部来自 @lib/earth/glossary.js 词典（唯一真源）。
 * 关键约定：主题持久化在 localStorage（geoboard.theme），默认 light（与 /astro 的 dark 相对）。
 * 时钟隔离：Clock.jsx 自包含，AstroBoard 的 now 不要动。
 * 依赖/插件：antd（Tooltip/Spin/Tag 展示组件；React 19 需配 v5-patch-for-react-19 补丁）。
 */

import { Spin, Tag, Tooltip } from 'antd'
// 震源深度分带 / AQI 分级 / 震级分档的阈值统一定义在词典里（唯一真源），
// 这里只做转发——否则「名词解释」写的阈值和页面上的颜色会各说各话。
import { depthClass, aqiLevel, magBand } from '@lib/earth/glossary.js'
import { useI18n } from '@i18n/index.js'

/* ---------- 小工具 ---------- */

// 数字补零到两位（用于时分秒格式化）
const pad = (n) => String(n).padStart(2, '0')

/** 主题 localStorage 键。默认白昼——地球看板的底色。 */
const THEME_KEY = 'geoboard.theme'

/** 从 localStorage 读主题；异常或非法值一律回落 light。@returns {'dark'|'light'} */
function readTheme() {
  try {
    const v = localStorage.getItem(THEME_KEY)
    return v === 'dark' ? 'dark' : 'light' // 默认 light，与 /astro 的 dark 相对
  } catch {
    return 'light'
  }
}

/** 毫秒时间戳 → 北京时间 HH:mm（地震列表用） */
function fmtBJT(ms) {
  if (!Number.isFinite(ms)) return '—'
  const d = new Date(ms + 8 * 3600_000)
  return `${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}`
}

/** Date → UTC 时间 HH:mm:ss（非 Date 或 NaN 显示占位符）。@param {Date} d @returns {string} */
function fmtUTC(d) {
  if (!(d instanceof Date) || Number.isNaN(d.getTime())) return '--:--:--'
  return `${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())}`
}

/** 震级 → 颜色（沿用分档色阶，M5–6 中震橙、M6+ 强震红） */
function magColor(mag, lang = 'zh-CN') {
  return magBand(mag, lang).color
}

export { depthClass, aqiLevel }

/**
 * 卡片外壳：与 AstroBoard 的 Panel 同构（class 前缀 g-）。标题/图标/数据源标签 + 加载/错误/内容三态切换。
 * @param {object} props
 * @param {React.ReactNode} props.title - 标题内容
 * @param {string} [props.source] - 数据源说明，有值才显示「数据源」标签
 * @param {React.ReactNode} [props.icon] - 标题图标
 * @param {boolean} [props.loading] - 加载中则显示 Spin
 * @param {string} [props.error] - 错误信息，优先于 loading 展示
 * @param {React.ReactNode} [props.extra] - 头部右侧附加内容
 * @param {React.ReactNode} props.children - 卡片正文
 * @returns {JSX.Element}
 */
function Panel({ title, source, icon, loading, error, children, extra }) {
  const { t } = useI18n()
  return (
    <section className="geo-panel">
      <header className="geo-panel__head">
        <div className="geo-panel__title">
          {icon}
          <h3>{title}</h3>
        </div>
        <div className="geo-panel__meta">
          {extra}
          {source && (
            <Tooltip title={t('geo.ui.sourceTip', { source })}>
              <Tag className="geo-src-tag" bordered={false}>{t('geo.ui.sourceTag')}</Tag>
            </Tooltip>
          )}
        </div>
      </header>
      <div className="geo-panel__body">
        {error ? (
          <div className="geo-fail">
            <span className="geo-fail__dot" />
            {t('geo.ui.fail', { error })}
          </div>
        ) : loading ? (
          <div className="geo-loading"><Spin size="small" /> {t('geo.ui.loading')}</div>
        ) : children}
      </div>
    </section>
  )
}

/** 数值 + 单位小块；info 直接内联一句释义（比 astro 的 KPI 词典轻量） */
function Metric({ label, value, unit, tone, info }) {
  const labelNode = info ? (
    <Tooltip title={info}>
      <span className="geo-metric__label is-info">{label}</span>
    </Tooltip>
  ) : (
    <span className="geo-metric__label">{label}</span>
  )
  return (
    <div className="geo-metric">
      <div className="geo-metric__val" style={tone ? { color: tone } : undefined}>
        {value}
        {unit && <span className="geo-metric__unit">{unit}</span>}
      </div>
      {labelNode}
    </div>
  )
}


export { Panel, Metric, pad, THEME_KEY, readTheme, fmtBJT, fmtUTC, magColor }
