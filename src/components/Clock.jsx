/**
 * Clock · 自包含时钟组件（UTC + 北京时间双显示）
 * ===============================================================
 * 谁在用它：AstroBoard / GeoBoard / OceanBoard 三块看板（prefix 匹配各自 SCSS 类名）。
 * 改坏影响：三块看板的时钟全部停摆或样式错位。
 * 关键约定（时钟隔离）：秒级跳动被隔离在本组件内部自更新——AstroBoard 等父级的
 *   now 状态不要动、不要上提，否则整页每秒重渲染，性能优化将全部失效。
 * 数据来源：new Date() 每秒刷新；北京时区用 UTC+8 偏移硬算，不依赖 Intl。
 * 依赖/插件：react（memo/useEffect/useState），零第三方依赖。
 */
import { memo, useEffect, useState } from 'react'

// 把数字补零成两位字符串（用于 HH:mm:ss 拼接）
const pad = (n) => String(n).padStart(2, '0')

/**
 * 把 Date 格式化成 UTC 时区的 HH:mm:ss。
 * @param {Date} d 待格式化的时间
 * @returns {string} 形如 "08:30:05"；非法日期返回 "--:--:--"
 */
function fmtClock(d) {
    if (!(d instanceof Date) || Number.isNaN(d.getTime())) return '--:--:--'
    return `${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())}`
}

/**
 * 自包含时钟组件：内部每秒自更新，包裹它的看板因此无需为时钟而整页重渲染。
 *
 * 三块看板（geo / ocean / astro）原本把 `now` 放在顶层 state，每秒 setNow 触发
 * 整个看板（含当前激活 Tab）重渲染。把时钟下沉到本组件后，父级只在数据/主题变化
 * 时才重渲染，秒级跳动被隔离在组件内部。
 *
 * prefix 用于匹配各看板既有的 SCSS 类名（geo-clock / o-clock / astro-clock）。
 */
function Clock({ prefix = 'geo' }) {
    const [now, setNow] = useState(() => new Date())
    // 每秒重建一次时间戳；组件卸载时清掉定时器
    useEffect(() => {
        const t = setInterval(() => setNow(new Date()), 1000)
        return () => clearInterval(t)
    }, [])
    return (
        <>
            <div className={`${prefix}-clock`}>
                <span className={`${prefix}-clock__label`}>UTC</span>
                <span className={`${prefix}-clock__val`}>{fmtClock(now)}</span>
            </div>
            <div className={`${prefix}-clock`}>
                <span className={`${prefix}-clock__label`}>北京</span>
                <span className={`${prefix}-clock__val`}>
                    {fmtClock(new Date(now.getTime() + 8 * 3600 * 1000))}
                </span>
            </div>
        </>
    )
}

export default memo(Clock)
