import { Tooltip } from 'antd'
import { useI18n } from '@i18n'

/**
 * MiniProgress · 细进度条（带目标值刻度）
 * =====================================================================
 * 移植自 旧平板端项目 `components/Charts/MiniProgress`。原实现本来就是纯 DOM/CSS、
 * 不依赖任何图表库，所以这份是**几乎原样保留**的少数几个之一：
 *   - 目标刻度用 Tooltip 包裹，鼠标悬停才显示「目标值: xx%」
 *   - 「目标值」文案已抽成 props（原实现硬编码中文）
 *
 * 用法：
 *   <MiniProgress percent={72} target={85} label="本月完成度" />
 */

/**
 * 细进度条组件：纯 DOM/CSS 实现，可显示目标值刻度与底部标签/百分比。
 * @param {number} [percent=0] - 当前进度（0~100，越界自动收敛）
 * @param {number} [target] - 目标值刻度位置（0~100），缺省不显示刻度
 * @param {string} [color] - 填充色，缺省走主题变量
 * @param {number} [height=8] - 轨道高度（像素）
 * @param {boolean} [showTarget=true] - 是否显示目标刻度
 * @param {ReactNode} [label] - 底部左侧标签文案
 * @param {string} [targetText] - 目标提示前缀文案（缺省走 i18n）
 * @param {string} [className=''] - 追加到根节点的类名
 * @returns {JSX.Element} 进度条节点
 */
export default function MiniProgress({
  percent = 0,
  target,
  color = 'var(--c-primary, #4f46e5)',
  height = 8,
  showTarget = true,
  label,
  targetText,
  className = '',
}) {
  const { t } = useI18n()
  const targetMsg = targetText ?? t('kit.miniProgress.target')
  const safe = Math.max(0, Math.min(Number(percent) || 0, 100))
  const targetSafe = target == null ? null : Math.max(0, Math.min(Number(target) || 0, 100))

  return (
    <div className={`kit-mini-progress ${className}`}>
      <div className="kit-mini-progress__track" style={{ height }}>
        <div
          className="kit-mini-progress__fill"
          style={{ width: `${safe}%`, background: color }}
        />
        {showTarget && targetSafe != null && (
          <Tooltip title={`${targetMsg}: ${targetSafe}%`}>
            <div className="kit-mini-progress__target" style={{ left: `${targetSafe}%` }} />
          </Tooltip>
        )}
      </div>
      <div className="kit-mini-progress__meta">
        <span>{label}</span>
        <span>{safe}%</span>
      </div>
    </div>
  )
}
