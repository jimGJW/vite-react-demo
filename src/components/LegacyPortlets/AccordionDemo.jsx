/**
 * components/LegacyPortlets/AccordionDemo.jsx · 存量组件移植：手风琴
 * ===============================================================
 * 来源：hc-apm-mobile-old/src/components/Accordion.js（43 行，class 组件）
 *
 * 源实现依赖 react-transition-group 的 CSSTransitionGroup 做展开动画。
 * 本站不装这个包（老依赖、React 19 下也不稳），移植时换成纯 CSS 的
 * grid-template-rows 过渡 —— 效果等价，且不引依赖。
 *
 * 保留的交互语义（源文件的原意）：
 *   - 点击头部展开 / 收起
 *   - 收起时头部透明度降到 0.4（源文件是 showContent 为 true 时给 1）
 *
 * ⚠ 不做 i18n：文案直给。
 */

import { useId, useState } from 'react'
import './AccordionDemo.scss'

/** 演示用的条目：对应源项目里手风琴承载的设备分组 */
const DEFAULT_ITEMS = [
  { key: 'a', title: '一号机组 · 实时负荷', body: '当前负荷 78%，出口温度 216.4℃，较上周期 +2.1%' },
  { key: 'b', title: '二号机组 · 泵组状态', body: '主泵运行 / 备泵待机，振动值 1.8 mm/s，处于正常区间' },
  { key: 'c', title: '三号机组 · 告警记录', body: '近 24 小时 3 条告警：滤芯压差偏高、冷却水流量偏低、轴温瞬时越限' },
]

/**
 * 手风琴（源项目自研组件的 React 移植版）
 * @param {{items?: Array<{key: string, title: string, body: string}>}} props 演示条目
 * @returns {JSX.Element} 组件
 */
export default function AccordionDemo({ items = DEFAULT_ITEMS }) {
  const [openKey, setOpenKey] = useState(items[0]?.key ?? null)
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')

  return (
    <div className="legacy-accordion">
      {items.map((it) => {
        const open = openKey === it.key
        return (
          <div key={it.key} className={`legacy-accordion__item${open ? ' is-open' : ''}`}>
            <button
              type="button"
              className="legacy-accordion__header"
              aria-expanded={open}
              aria-controls={`legacy-accordion-${uid}-${it.key}`}
              onClick={() => setOpenKey(open ? null : it.key)}
            >
              <span className="legacy-accordion__title">{it.title}</span>
              <span className="legacy-accordion__arrow" aria-hidden="true">›</span>
            </button>
            <div
              id={`legacy-accordion-${uid}-${it.key}`}
              className="legacy-accordion__body"
              role="region"
            >
              <div className="legacy-accordion__body-inner">{it.body}</div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
