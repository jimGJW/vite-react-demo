/**
 * Screen29 · 大数据可视化平台（DataV Vue 大屏 29 的 React 改写）
 * ===================================================================
 * 源：public/data-viz-gallery/29/src/views/*.vue
 * - 原页 rem 基准由 flexible.js 设为 宽度/24（1920 稿件下 1rem = 80px），
 *   画布固定 1920×1080，故根节点直接固定 font-size: 80px。
 * - 所有 dv-* 装饰 / 边框 / 翻牌 / 水位 / 榜单 / 胶囊图均用 SVG + CSS + React
 *   自实现，不引入 DataV 依赖；图表统一走 @/lib/echarts.js。
 * - 7 个子视图逐一映射到 ./Center*.jsx 与 ./Bottom*.jsx。
 */
import './index.scss'
import { Deco10, Deco8, Deco6, BorderBox12, BorderBox13 } from './Decorations.jsx'
import CenterLeft1 from './CenterLeft1.jsx'
import CenterLeft2 from './CenterLeft2.jsx'
import Center from './Center.jsx'
import CenterRight2 from './CenterRight2.jsx'
import CenterRight1 from './CenterRight1.jsx'
import BottomLeft from './BottomLeft.jsx'
import BottomRight from './BottomRight.jsx'

export default function Screen29() {
  return (
    <div className="screen-29" style={{ fontSize: '80px' }}>
      <div className="s29-bg">
        <div className="s29-host">
            <div className="s29-row1">
              <Deco10 className="s29-row1__line" />
              <div className="s29-row1__center">
                <Deco8 className="s29-row1__arrow" />
                <div className="s29-title">
                  <span className="s29-title__text">大数据可视化平台</span>
                  <Deco6 className="s29-title__bottom" />
                </div>
                <Deco8 className="s29-row1__arrow" reverse />
              </div>
              <Deco10 className="s29-row1__line" reverse />
            </div>

            <div className="s29-row2">
              <div className="s29-row2__group">
                <div className="s29-tag s29-tag--right s29-tag--wide">
                  <span className="s29-tag__before" />
                  <span className="s29-tag__text">数据分析1</span>
                </div>
                <div className="s29-tag s29-tag--right">
                  <span className="s29-tag__text s29-blue">数据分析2</span>
                </div>
              </div>
              <div className="s29-row2__group">
                <div className="s29-tag s29-tag--left s29-tag--blue">
                  <span className="s29-tag__text s29-bold">vue-big-screen</span>
                </div>
                <div className="s29-tag s29-tag--left s29-tag--wide s29-tag--date">
                  <span className="s29-tag__after" />
                  <span className="s29-tag__text">2020年03月16日 周一 12:00</span>
                </div>
              </div>
            </div>

            <div className="s29-body">
              <div className="s29-content">
                <div className="s29-content__cell">
                  <BorderBox12><CenterLeft1 /></BorderBox12>
                </div>
                <div className="s29-content__cell">
                  <BorderBox12><CenterLeft2 /></BorderBox12>
                </div>
                <div className="s29-content__cell">
                  <Center />
                </div>
                <div className="s29-content__cell">
                  <CenterRight2 />
                </div>
                <div className="s29-content__cell">
                  <BorderBox13><CenterRight1 /></BorderBox13>
                </div>
              </div>

              <div className="s29-bottom">
                <BorderBox13><BottomLeft /></BorderBox13>
                <BorderBox12><BottomRight /></BorderBox12>
              </div>
            </div>
          </div>
      </div>
    </div>
  )
}
