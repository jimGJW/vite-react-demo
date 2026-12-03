/**
 * components/LegacyPortlets/SatisfactionSlider.jsx · 存量组件移植：满意度滑杆
 * ===============================================================
 * 来源：hc-apm-mobile-old/src/components/CustomSlider.js（26 行，antd Slider 封装）
 *
 * 源组件的形态：0~10 的整数刻度，两端带「非常不满意(0) / 非常满意(10)」提示文案。
 * 本站已有 antd 5，直接复用同款 Slider，行为与源实现一致。
 *
 * ⚠ 不做 i18n：文案直给。
 */

import { useState } from 'react'
import { Slider } from 'antd'
import './SatisfactionSlider.scss'

/** 0~10 的刻度，源组件用 Array.from 生成 */
const MARKS = Object.fromEntries(Array.from({ length: 11 }, (_, i) => [i, i]))

/** 评分对应的文案档位 */
const LEVELS = [
  { max: 2, text: '很不满意' },
  { max: 4, text: '不满意' },
  { max: 6, text: '一般' },
  { max: 8, text: '满意' },
  { max: 10, text: '非常满意' },
]

/**
 * 满意度滑杆（源项目自研组件的 React 移植版）
 * @returns {JSX.Element} 组件
 */
export default function SatisfactionSlider() {
  const [value, setValue] = useState(7)

  const level = LEVELS.find((l) => value <= l.max)?.text ?? ''

  return (
    <div className="legacy-slider">
      <div className="legacy-slider__tip">非常不满意(0)</div>
      <Slider value={value} onChange={setValue} marks={MARKS} step={1} max={10} />
      <div className="legacy-slider__tip">非常满意(10)</div>
      <div className="legacy-slider__result">
        当前评分 <b>{value}</b> · {level}
      </div>
    </div>
  )
}
