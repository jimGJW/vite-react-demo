/**
 * OrbitLab OrbitControls · 太阳系模拟的悬浮控制条
 * ===============================================================
 * 做什么：比例模式切换、视角倾角、时间倍速、暂停/回历元、三个显示开关。
 * 关键约定：纯受控组件，全部状态与回调由父级 index.jsx 提供；动画帧里
 * 仪表读数走 data-live 直写 DOM，不经过本组件的 React 状态。
 * 时钟隔离：Clock.jsx 自包含，AstroBoard 的 now 不要动。
 */

import { SCALE_MODES } from './orbitCore.js'

/**
 * 控制面板：比例模式 / 视角 / 倍速 / 暂停 / 回到历元 / 三个开关
 * @param {object} props
 * @param {string} props.scaleMode - 当前比例模式 key（linear/sqrt/log）
 * @param {number} props.tilt - 视角倾角（度，0~80）
 * @param {number} props.speedExp - 时间倍速指数（10^exp）
 * @param {string} props.speedLabel - 倍速展示文案
 * @param {boolean} props.paused - 是否暂停
 * @param {boolean} props.showOrbits - 显示轨道线
 * @param {boolean} props.showTrails - 显示轨迹
 * @param {boolean} props.showLabels - 显示星体名称
 * @param {Function} props.onScaleMode - 切换比例模式回调 (key) => void
 * @param {Function} props.onTilt - 调整视角回调 (event) => void
 * @param {Function} props.onSpeed - 调整倍速回调 (event) => void
 * @param {Function} props.togglePause - 暂停/继续切换回调
 * @param {Function} props.resetEpoch - 回到历元回调
 * @param {Function} props.toggle - 开关切换回调 (which: 'orbits'|'trails'|'labels') => void
 * @returns {JSX.Element}
 */
export default function OrbitControls({
  scaleMode, tilt, speedExp, speedLabel, paused,
  showOrbits, showTrails, showLabels,
  onScaleMode, onTilt, onSpeed, togglePause, resetEpoch, toggle,
}) {
  return (
    <div className="ol-controls">
      <span className="ol-label">比例模式</span>
      <span className="ol-tabs">
        {SCALE_MODES.map((m) => (
          <button
            key={m.key}
            type="button"
            className={`ol-tab${m.key === scaleMode ? ' is-on' : ''}`}
            onClick={() => onScaleMode(m.key)}
            title={m.hint}
          >
            {m.label}
          </button>
        ))}
      </span>

      <span className="ol-label">视角</span>
      <input
        className="ol-range ol-range--sm"
        type="range" min="0" max="80" step="1"
        value={tilt} onChange={onTilt} aria-label="视角倾角"
      />
      <span className="ol-tag">{tilt}°</span>

      <span className="ol-label">时间倍速</span>
      <input
        className="ol-range"
        type="range" min="0" max="4" step="0.05"
        value={speedExp} onChange={onSpeed} aria-label="时间倍速"
      />
      <span className="ol-tag">{speedLabel}</span>

      <button type="button" className={`ol-btn${paused ? ' is-on' : ''}`} onClick={togglePause}>
        {paused ? '继续' : '暂停'}
      </button>
      <button type="button" className="ol-btn" onClick={resetEpoch}>回到历元</button>

      <label className="ol-check">
        <input type="checkbox" checked={showOrbits} onChange={() => toggle('orbits')} />轨道线
      </label>
      <label className="ol-check">
        <input type="checkbox" checked={showTrails} onChange={() => toggle('trails')} />轨迹
      </label>
      <label className="ol-check">
        <input type="checkbox" checked={showLabels} onChange={() => toggle('labels')} />名称
      </label>

      <span className="ol-spacer" />
      <span className="ol-tag ol-tag--info">点行星可锁定</span>
      <span className="ol-tag ol-tag--ok" data-live="clock">0.0 天 · </span>
    </div>
  )
}
