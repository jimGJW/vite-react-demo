/**
 * Screen29 · 右上一（原 views/centerRight1.vue）
 * 任务完成排行榜（原 dv-scroll-board）
 * 每个文件只导出一个组件。
 */
import { ScrollBoard } from './Widgets.jsx'

export default function CenterRight1() {
  return (
    <div className="s29-right1">
      <div className="s29-right1__inner">
        <div className="s29-panel-title">
          <svg viewBox="0 0 16 16" className="s29-icon" aria-hidden="true">
            <path d="M2 3h12M2 8h12M2 13h12" stroke="#5cd9e8" strokeWidth="1.4" fill="none" />
            <circle cx="5" cy="3" r="1.4" fill="#5cd9e8" />
            <circle cx="5" cy="8" r="1.4" fill="#5cd9e8" />
            <circle cx="5" cy="13" r="1.4" fill="#5cd9e8" />
          </svg>
          <div className="s29-panel-title__group">
            <span>任务完成排行榜</span>
          </div>
        </div>
        <div className="s29-right1__body">
          <ScrollBoard />
        </div>
      </div>
    </div>
  )
}
