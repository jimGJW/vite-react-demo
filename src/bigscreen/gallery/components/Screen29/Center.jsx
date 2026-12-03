/**
 * Screen29 · 中间栏（原 views/center.vue）
 * 顶部 6 个数字翻牌 + 年度负责人达标榜 + 通过率/达标率环图 + 水位球
 * 每个文件只导出一个组件。
 */
import {
  CENTER_NUMBERS,
  RANKING_DATA,
  WATER_DATA,
  RATE_ITEMS,
  RATE_LABELS,
} from './data.js'
import RateChart from './RateChart.jsx'
import { DigitalFlop, WaterLevelPond, ScrollRankingBoard } from './Widgets.jsx'

export default function Center() {
  return (
    <div className="s29-center">
      <div className="s29-center__up">
        {CENTER_NUMBERS.map((item) => (
          <div className="s29-center__num-item" key={item.title}>
            <p className="s29-center__num-title">{item.title}</p>
            <div className="s29-center__num-value">
              <DigitalFlop value={item.value} decimals={1} />
            </div>
          </div>
        ))}
      </div>

      <div className="s29-center__down">
        <div className="s29-center__ranking">
          <div className="s29-panel-title">
            <svg viewBox="0 0 16 16" className="s29-icon" aria-hidden="true">
              <path d="M2 3h12M2 8h12M2 13h8" stroke="#5cd9e8" strokeWidth="1.6" fill="none" />
            </svg>
            <span>年度负责人组件达标榜</span>
          </div>
          <ScrollRankingBoard data={RANKING_DATA} unit="份" />
        </div>

        <div className="s29-center__percent">
          {RATE_ITEMS.map((item, index) => (
            <div className="s29-center__percent-item" key={item.id}>
              <span className="s29-center__percent-label">{RATE_LABELS[index]}</span>
              <RateChart
                id={item.id}
                tips={item.tips}
                textStyle={item.textStyle}
                ringColor={item.ringColor}
                normal={item.normal}
                shadowColor={item.shadowColor}
              />
            </div>
          ))}
          <div className="s29-center__water">
            <WaterLevelPond values={WATER_DATA} />
          </div>
        </div>
      </div>
    </div>
  )
}
