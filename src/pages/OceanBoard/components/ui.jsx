/**
 * OceanBoard ui · 海洋看板共用 UI 原子组件与格式化小工具
 * ===============================================================
 * 做什么：Panel（卡片外壳）、Metric（数值块）+ 主题/站点时间小工具，供各页签复用。
 * 数据来源：不发请求；海况分级色全部来自 @lib/earth/glossary.js（唯一真源）。
 * 关键约定：潮汐/浪高时间是站点当地时间字符串，直接切片展示不做时区换算；
 * 主题持久化在 localStorage（oceanboard.theme），默认 light。
 * 时钟隔离：Clock.jsx 自包含，AstroBoard 的 now 不要动。
 * 依赖/插件：antd（Tooltip/Spin/Tag；React 19 需 v5-patch-for-react-19 补丁）。
 */

import { Spin, Tag, Tooltip } from 'antd'
// 海况分级的阈值统一定义在词典里，这里只转发（与 GeoBoard/ui.jsx 同一套做法）
import { waveLevel } from '@lib/earth/glossary.js'
import { useI18n } from '@i18n/index.js'

/* ---------- 小工具 ---------- */

// 补零到两位：时间字段统一显示成两位数
const pad = (n) => String(n).padStart(2, '0')

/** 主题 localStorage 键。默认白昼——与 /astro 的 dark 相对。 */
const THEME_KEY = 'oceanboard.theme'

/** 从 localStorage 读主题；异常或非法值一律回落 light。@returns {'dark'|'light'} */
function readTheme() {
  try {
    const v = localStorage.getItem(THEME_KEY)
    return v === 'dark' ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}

/** Date → UTC 时间 HH:mm:ss（非 Date 或 NaN 显示占位符）。@param {Date} d @returns {string} */
function fmtUTC(d) {
  if (!(d instanceof Date) || Number.isNaN(d.getTime())) return '--:--:--'
  return `${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())}`
}

/** '2026-10-10 05:19' → '05:19'（潮汐数据为站点当地时间，直接取串尾） */
function fmtSiteTime(t) {
  return typeof t === 'string' && t.length >= 16 ? t.slice(11, 16) : '—'
}

/** '2026-10-10 05:19' → '10-10 05:19' */
function fmtSiteDay(t) {
  return typeof t === 'string' && t.length >= 16 ? t.slice(5, 16) : '—'
}

/** 卡片外壳：与 GeoBoard 的 Panel 同构（class 前缀 o-） */
function Panel({ title, source, icon, loading, error, children, extra }) {
  const { t } = useI18n()
  return (
    <section className="o-panel">
      <header className="o-panel__head">
        <div className="o-panel__title">
          {icon}
          <h3>{title}</h3>
        </div>
        <div className="o-panel__meta">
          {extra}
          {source && (
            <Tooltip title={t('ocean.ui.sourceTip', { source })}>
              <Tag className="o-src-tag" bordered={false}>{t('ocean.ui.sourceTag')}</Tag>
            </Tooltip>
          )}
        </div>
      </header>
      <div className="o-panel__body">
        {error ? (
          <div className="o-fail">
            <span className="o-fail__dot" />
            {t('ocean.ui.fail', { error })}
          </div>
        ) : loading ? (
          <div className="o-loading"><Spin size="small" /> {t('ocean.ui.loading')}</div>
        ) : children}
      </div>
    </section>
  )
}

/** 数值 + 单位小块；info 内联一句释义 */
function Metric({ label, value, unit, tone, info }) {
  const labelNode = info ? (
    <Tooltip title={info}>
      <span className="o-metric__label is-info">{label}</span>
    </Tooltip>
  ) : (
    <span className="o-metric__label">{label}</span>
  )
  return (
    <div className="o-metric">
      <div className="o-metric__val" style={tone ? { color: tone } : undefined}>
        {value}
        {unit && <span className="o-metric__unit">{unit}</span>}
      </div>
      {labelNode}
    </div>
  )
}


export { Panel, Metric, pad, THEME_KEY, readTheme, fmtUTC, fmtSiteTime, fmtSiteDay, waveLevel }
