/**
 * Screen07 · 大屏 07（数据可视化大屏展示系统）
 * ===================================================================
 * 源：Downloads/30个数据可视化大屏资料/可视化大屏/07
 * 原页为纯静态 HTML/CSS 页面（无自定义 JS，仅引用 jquery+echarts 未实际使用），
 * 此处改写为 React 组件：
 *   - 结构照抄原页 HTML，class → className，图片/字体指向 public/data-viz-gallery/07/
 *   - 样式见 index.scss（已套 .screen-07 命名空间，@keyframes 提至 @at-root）
 *   - 无交互逻辑，纯展示型页面
 *
 * 与原页差异说明：
 *   - rem 基准固定为 1920px 稿件（font-size = 24px），避免放入画布后缩成一小团
 *   - canvas1 / canvas2 原页无绘制逻辑，此处用 rAF 绘制流动粒子环（不再是空画布）
 */
import { useEffect, useRef } from 'react'
import './index.scss'

export default function Screen07() {
  const rootRef = useRef(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return undefined
    /* rem 基准：固定按 1920px 稿件（font-size = 24px） */
    root.style.fontSize = '24px'

    /* 原页两块 canvas 是空的：这里画流动粒子环，卸载时逐个取消 rAF */
    const cancelList = []
    root.querySelectorAll('canvas').forEach((canvas, ci) => {
      const ctx = canvas.getContext('2d')
      if (!ctx) return
      const w = canvas.clientWidth || 260
      const h = canvas.clientHeight || 260
      const dpr = window.devicePixelRatio || 1
      canvas.width = Math.max(1, Math.floor(w * dpr))
      canvas.height = Math.max(1, Math.floor(h * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      let raf = 0
      let frame = 0
      const draw = () => {
        frame += 1
        ctx.clearRect(0, 0, w, h)
        for (let i = 0; i < 24; i += 1) {
          const angle = (i / 24) * Math.PI * 2 + frame * 0.008 * (ci % 2 ? -1 : 1)
          const radius = 38 + ((i * 17) % 62)
          ctx.beginPath()
          ctx.fillStyle = i % 3 === 0 ? '#00d891' : 'rgba(40,215,255,.62)'
          ctx.arc(w / 2 + Math.cos(angle) * radius, h / 2 + Math.sin(angle) * radius, 2 + (i % 3), 0, Math.PI * 2)
          ctx.fill()
        }
        raf = requestAnimationFrame(draw)
      }
      draw()
      cancelList.push(() => cancelAnimationFrame(raf))
    })
    return () => cancelList.forEach((cancel) => cancel())
  }, [])

  const floatItems = [
    { no: 'NO.5', items: [['12356', '销售额'], ['53%', '同比'], ['63%', '完成率']] },
    { no: 'NO.4', items: [['12356', '销售额'], ['53%', '同比'], ['63%', '完成率']] },
    { no: 'NO.3', items: [['12356', '销售额'], ['53%', '同比'], ['63%', '完成率']] },
    { no: 'NO.2', items: [['12356', '销售额'], ['53%', '同比'], ['63%', '完成率']] },
    { no: 'NO.1', items: [['12356', '销售额'], ['53%', '同比'], ['63%', '完成率']] },
  ]

  return (
    <div className="screen-07" ref={rootRef}>
      {/* 头部 */}
      <div className="header">
        <div className="title">
          <span>数据可视化大屏展示系统</span>
        </div>
        <div className="time">
          <span></span>
        </div>
        <div className="company">
          <span>LOGO</span>
          <span>××公司</span>
        </div>
      </div>

      {/* 主体 */}
      <div className="main">
        <div className="animate">
          {/* 浮动层 */}
          <div className="float">
            {floatItems.map(({ no, items }, idx) => (
              <div key={idx} className={`floating${idx + 1}`}>
                <div id={`roate${idx + 1}`}>
                  {items.map(([value, label], i) => (
                    <div key={i} className={`roate-item${idx + 1}`}>
                      <p>{value}</p>
                      <span>{label}</span>
                    </div>
                  ))}
                </div>
                <p className={`pm${idx + 1}`}>{no}</p>
              </div>
            ))}
          </div>

          {/* 汇总数据 */}
          <div className="sum">
            <div className="data">
              <p>总销售额</p>
              <span>2621526</span>
            </div>
            <div className="cicle1" />
            <canvas id="canvas1" />
            <canvas id="canvas2" />
            {[
              ['70%', '折扣率'],
              ['70%', '售罄率'],
              ['86%', '完成率'],
              ['73%', '同比'],
            ].map(([pct, label], i) => (
              <div key={i} className={`data${i + 1}`}>
                <div className="qiu">
                  <p>{pct}</p>
                </div>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 图表区域 */}
        <div className="charts">
          <div className="charts1">
            <div className="charts-title">
              <span>产品销售情况分析</span>
            </div>
            <div className="charts-content1 content" />
          </div>
          <div className="charts2">
            <div className="charts-title">
              <span>商品销售排名</span>
            </div>
            <div className="charts-content2 content">
              <table>
                <thead>
                  <tr>
                    <td>排名</td>
                    <td>门店</td>
                    <td>销售额</td>
                    <td>完成情况</td>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['01', '××门店', '25947元', '#dbbd73'],
                    ['02', '××门店', '25947元', '#4bd8ba'],
                    ['03', '××门店', '25947元', '#4bd8ba'],
                    ['04', '××门店', '25947元', '#4bd8ba'],
                    ['05', '××门店', '25947元', '#dbbd73'],
                    ['06', '××门店', '25947元', '#4bd8ba'],
                  ].map(([rank, store, sale, color], i) => (
                    <tr key={i}>
                      <td>{rank}</td>
                      <td>{store}</td>
                      <td>{sale}</td>
                      <td style={{ color }}>
                        85%<span className={`chart${i + 1}`} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
