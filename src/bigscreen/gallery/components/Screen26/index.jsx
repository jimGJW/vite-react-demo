/**
 * Screen26 · 大屏 26（酒机运行状态）
 * ===================================================================
 * 源：public/data-viz-gallery/26（原 jQuery + echarts 页面）
 *   - 图表：17 个实例的 option 从原页 js/ybiao1.js + huan.js + bar.js + bar2.js
 *     经沙箱执行逐项提取，集中在 data.js（真源，勿手工改数值）。
 *     4 仪表盘(gauge) / 3 环形饼(pie) / 10 柱线混合(bar+line)。
 *   - 布局：原页 rem 基准 = clientWidth/10（1920 画布 → 192px），
 *     根元素显式设 fontSize:192px，否则浏览器按 16px 渲染只显示左上角 1/12。
 *   - 工单：原页 16 行格子（8 行×8 格 + 8 行×5 格），从 data.js 还原。
 *   - 时钟：原页 date.js 每秒刷新，此处用 ref 直写 DOM，不触发重渲染。
 */
import { useEffect, useRef } from 'react'
import echarts from '@/lib/echarts.js'
import { CHART_OPTIONS, GONGDAN_ROWS } from './data.js'
import './index.scss'

const IMG = '/data-viz-gallery/26/img'

/** 单个图表容器：data-chart 指向 data.js 中的 option key */
function Chart({ id, className = '' }) {
  return <div data-chart={id} className={className} style={{ width: '100%', height: '100%' }} />
}

export default function Screen26() {
  const rootRef = useRef(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return undefined

    /* 17 个图表：统一 init / setOption，cleanup 逐个 dispose */
    const charts = []
    root.querySelectorAll('[data-chart]').forEach((el) => {
      const key = el.getAttribute('data-chart')
      const option = CHART_OPTIONS[key]
      if (!option) return
      const chart = echarts.init(el)
      chart.setOption(option)
      charts.push(chart)
    })

    /* 顶部时钟：ref 直写 DOM，避免 setInterval 里 setState 触发整屏重渲染 */
    const clockEl = root.querySelector('#showDate')
    let clockTimer = null
    if (clockEl) {
      const tick = () => {
        const d = new Date()
        clockEl.textContent = `${d.toLocaleDateString()} ${d.getHours()}:${d.getMinutes()}:${d.getSeconds()}`
      }
      tick()
      clockTimer = setInterval(tick, 1000)
    }

    return () => {
      if (clockTimer) clearInterval(clockTimer)
      charts.forEach((c) => c.dispose())
    }
  }, [])

  return (
    <div className="screen-26" ref={rootRef} style={{ fontSize: '192px' }}>
      <div className="wrap">
        <div id="showDate" className="showDate" />
        <div className="title">
          酒机运行状态
          <div className="logo" />
        </div>

        <div className="wrap-top cf">
          <div className="wrap-yibiaopan fl">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="fl yibiaopan">
                <Chart id={`ychart${i}`} />
              </div>
            ))}
          </div>
          <div className="wrap-list fl">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="list-item">
                <div className="item1 item fl">滴液压</div>
                <div className="item2 item fl">32</div>
                <div className="item3 item fl"><Chart id={`bbchart${i}`} /></div>
              </div>
            ))}
          </div>
          <div className="guchang fl">
            <div className="guzhang-title" />
            <div className="guzhang-huan"><Chart id="hchart1" /></div>
            <div className="guzhang-daima">
              <div className="guzhang-daima-title">
                <p>故障代码</p>
                <img src={`${IMG}/textpic.png`} alt="" />
              </div>
              <Chart id="bchart1" />
            </div>
          </div>
          <div className="tingji fl">
            <div className="guzhang-title">
              <div className="guzhang-text">
                <p>酒机停机趋势</p>
                <img src={`${IMG}/textpic.png`} alt="" />
              </div>
            </div>
            <Chart id="bchart2" />
          </div>
        </div>

        <div className="wrap-mid cf">
          <div className="date-name fl">BL01 275BU</div>
          <div className="date-con fl" />
        </div>

        <div className="wrap-bottom cf">
          <div className="wrap-bottom-left fl select">
            <div className="guzhang-title">
              <div className="guzhang-text">
                <p>当班TPO状态</p>
                <img src={`${IMG}/textpic.png`} alt="" />
              </div>
            </div>
            <div className="from">
              <div className="line">
                <select className="magr"><option>瓶型</option></select>
                <select><option>车间</option></select>
              </div>
            </div>
            <div className="layui-input-inline">
              <input type="text" className="layui-input" placeholder="检测日期" />
            </div>
            <Chart id="bchart3" />
          </div>
          <div className="wrap-bottom-mid fl">
            <div className="from">
              <div className="line">
                <select className="mr"><option>订单</option></select>
                <select className="ml"><option>维护</option></select>
              </div>
            </div>
            <div className="guzhang-huan l"><Chart id="hchart2" className="hchart2" /></div>
            <div className="guzhang-huan r"><Chart id="hchart3" className="hchart3" /></div>
          </div>
          <div className="wrap-bottom-right fl">
            <div className="guzhang-title">
              <div className="guzhang-text">
                <p>酒机费用趋势</p>
                <img src={`${IMG}/textpic.png`} alt="" />
              </div>
            </div>
            <Chart id="bchart5" />
          </div>
        </div>

        <div className="wrap-bottom2 cf select">
          <div className="wrap-bottom-left fl">
            <div className="guzhang-title">
              <div className="guzhang-text">
                <p>当班液位状态</p>
                <img src={`${IMG}/textpic.png`} alt="" />
              </div>
            </div>
            <div className="from">
              <div className="line"><select><option>平均值项1</option></select></div>
            </div>
            <Chart id="bchart4" />
          </div>
          <div className="wrap-bottom2-right fl">
            <div className="guzhang-title">
              <div className="guzhang-text">
                <p>工单提醒</p>
                <img src={`${IMG}/tixingbg.png`} alt="" className="pic" />
              </div>
            </div>
            <div className="topbg" />
            <div className="g-scroll" id="g-scroll">
              <div className="gongdan-wrap" id="gongdan-wrap">
                {GONGDAN_ROWS.map((row, ri) => (
                  <ul key={ri} className={row.ulClass}>
                    {row.cells.map(([cls, text], ci) => (
                      <li key={ci} className={cls}>{text}</li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
