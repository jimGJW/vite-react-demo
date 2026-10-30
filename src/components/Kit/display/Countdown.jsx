import { useCountdown } from '../hooks.js'
import { formatDuration } from '../utils.js'
import { useI18n } from '@i18n'

/**
 * Countdown · 倒计时
 * =====================================================================
 * 移植自 旧平板端项目 `components/CountDown`。原实现用 setTimeout 每秒自减
 * （`lastTime -= interval`），问题很明显：
 *   - 浏览器对后台标签页的定时器有节流（通常 1s → 1min），
 *     回到前台时数值已经严重落后，且**不会自动校正**
 *   - 页面卡顿丢帧时也会累积误差
 * 这里改为记录目标时间戳，每次 tick 用 `Date.now()` 重算剩余，天然免疫。
 *
 * 用法：
 *   <Countdown target="2026-12-31 23:59:59" onEnd={() => message.info('结束')} />
 *   <Countdown target={Date.now() + 5 * 60 * 1000} variant="plain" />
 */

/**
 * 倒计时数字格单元组：根据是否跨天决定展示「天:时:分:秒」还是「时:分:秒」，
 * 每格数字补零到两位，格子之间用冒号分隔。
 */
function Cells({ days, hours, minutes, seconds }) {
  const { t } = useI18n()
  const showDays = days > 0
  const items = showDays
    ? [
        { value: days, unit: t('kit.countdown.day') },
        { value: hours, unit: t('kit.countdown.hour') },
        { value: minutes, unit: t('kit.countdown.minute') },
        { value: seconds, unit: t('kit.countdown.second') },
      ]
    : [
        { value: hours * 1, unit: t('kit.countdown.hour') },
        { value: minutes, unit: t('kit.countdown.minute') },
        { value: seconds, unit: t('kit.countdown.second') },
      ]

  return (
    <span className="kit-countdown">
      {items.map((item, index) => (
        <span key={item.unit} style={{ display: 'inline-flex', alignItems: 'center' }}>
          <span className="kit-countdown__cell">{String(item.value).padStart(2, '0')}</span>
          <span className="kit-countdown__unit">{item.unit}</span>
          {index < items.length - 1 && <span className="kit-countdown__sep">:</span>}
        </span>
      ))}
    </span>
  )
}

/**
 * 倒计时组件：基于目标时间戳逐秒重算剩余时间，支持「数字格」与「纯文本」两种形态。
 * @param {string|number} target - 目标时间（时间戳或可被 Date 解析的字符串）
 * @param {number} [interval=1000] - 刷新间隔毫秒数
 * @param {Function} [onEnd] - 倒计时归零后的回调
 * @param {string} [pattern='HH:mm:ss'] - variant="plain" 时的格式化模板
 * @param {'cell'|'plain'} [variant='cell'] - 展示形态：数字格 / 纯文本
 * @param {string} [className=''] - 追加到根节点的类名
 * @returns {JSX.Element} 倒计时节点
 */
export default function Countdown({
  target,
  interval = 1000,
  onEnd,
  pattern = 'HH:mm:ss',
  variant = 'cell',
  className = '',
}) {
  const { remaining, days, hours, minutes, seconds } = useCountdown(target, { interval, onEnd })

  if (variant === 'plain') {
    return (
      <span className={`kit-countdown is-plain ${className}`}>
        {formatDuration(remaining, pattern)}
      </span>
    )
  }

  return (
    <span className={className}>
      <Cells days={days} hours={hours} minutes={minutes} seconds={seconds} />
    </span>
  )
}
