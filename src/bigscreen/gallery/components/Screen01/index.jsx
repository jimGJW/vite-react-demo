/**
 * Screen01 · 大屏 01（销售看板）
 * ===================================================================
 * 源：Downloads/30个数据可视化大屏资料/可视化大屏/01
 * 原页为 jQuery + ECharts 静态页，此处改写为 React 组件：
 *   - 结构照抄原页 HTML，class → className，图片指向 public/data-viz-gallery/01/
 *   - 样式见 index.scss（已套 .screen-01 命名空间，@keyframes 提至 @at-root）
 *   - 顶部颜色轮询 / 雨滴 / 虚线动画保留原逻辑（直接操作 ref DOM，卸载清理定时器与 rAF）
 *
 * 与原页差异说明：
 *   - 原页的 echarts 图表（液态水波图、象形柱、折线）此处改用纯 SVG/CSS 等比还原。
 *   - 原因：本项目 echarts 为 ^6.1.0，其 `echarts/components` 入口不导出直角坐标轴组件（XAxis/YAxis），
 *     按需注册后 cartesian 系列图表不会渲染；若需改回真 echarts，可统一在 src/lib/echarts.js 补齐注册后再接入。
 *   - rem 基准按容器宽度 / 80 计算，与原页一致。
 */
import { useEffect, useRef } from 'react'
import './index.scss'

const PIC_BASE = '/data-viz-gallery/01/images'

const TOP5_DATA = [
  { rank: 1, cicle: `${PIC_BASE}/orange.png`, border: `${PIC_BASE}/border2.png`, values: ['××品牌', '15862', '82%'], arrow: `${PIC_BASE}/up.png` },
  { rank: 2, cicle: `${PIC_BASE}/green.png`, border: `${PIC_BASE}/border.png`, values: ['××品牌', '15862', '82%'], arrow: `${PIC_BASE}/up.png` },
  { rank: 3, cicle: `${PIC_BASE}/green.png`, border: `${PIC_BASE}/border.png`, values: ['××品牌', '15862', '82%'], arrow: `${PIC_BASE}/up.png` },
  { rank: 4, cicle: `${PIC_BASE}/green.png`, border: `${PIC_BASE}/border.png`, values: ['××品牌', '15862', '82%'], arrow: `${PIC_BASE}/up.png` },
  { rank: 5, cicle: `${PIC_BASE}/green.png`, border: `${PIC_BASE}/border.png`, values: ['××品牌', '15862', '82%'], arrow: `${PIC_BASE}/down.png` },
]

/* 圆形进度（原页 echarts-liquidFill 水波图 78%） */
const CircleProgress = ({ pct, color, title }) => {
  const dash = 283 // 2 * PI * 45
  return (
    <div className="circle-wrap">
      <svg className="circle-svg" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="8" />
        <circle
          cx="50" cy="50" r="45" fill="none" stroke={color} strokeWidth="8"
          strokeDasharray={`${dash * (pct / 100)} ${dash}`}
          strokeLinecap="round"
          style={{ transform: 'rotate(-90deg)', transformOrigin: '50% 50%' }}
        />
      </svg>
      <div className="circle-text">
        <span>{pct}%</span>
        <p>{title}</p>
      </div>
    </div>
  )
}

/* 横向条形（原页 pictorialBar 完成率） */
const BarRow = ({ label, value, max, color, con }) => {
  const pct = Math.floor((value / max) * 100)
  return (
    <div className="bar-row">
      <span className="bar-label">{label}</span>
      <div className="bar-track">
        <div className="bar-fill" style={{ width: `${pct}%`, background: color }} />
      </div>
      <span className="bar-value">{con}</span>
      <span className="bar-pct">{pct}%</span>
    </div>
  )
}

/* 简易折线（原页 echarts lineChart） */
/* 折线点用确定性公式生成：不在渲染期调用 Math.random，保证 SSR/CSR 一致 */
const SPARK_POINTS = Array.from({ length: 29 }, (_, i) => {
  const v = 50 + 18 * Math.sin(i * 0.7) + 8 * Math.cos(i * 1.3)
  return `${i * 100 / 28},${Math.min(88, Math.max(12, v))}`
})

const SparkLine = ({ color = '#34a39a' }) => {
  const points = SPARK_POINTS
  return (
    <svg className="spark-svg" viewBox="0 0 100 60" preserveAspectRatio="none">
      <polyline points={points.join(' ')} fill="none" stroke={color} strokeWidth="2" />
    </svg>
  )
}

export default function Screen01() {
  const rootRef = useRef(null)
  const rainRef = useRef(null)
  const dashedRef = useRef(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return undefined
    const resizeHandlers = []

    /* ---------- rem 基准：固定按 1920px 稿件计算（font-size = 24px）----------
       原页：fontSize = clientWidth / 80px（全屏 1920 时为 24px）。
       放入画布后容器宽度不固定（如 400px），若仍按容器算会导致全部元素缩成一小团，
       此处固定 24px，确保内部按原稿比例渲染；父容器经 CSS transform 缩放适配。 */
    root.style.fontSize = '24px'

    /* ---------- TOP5 颜色循环（原逻辑：每 3s 高亮下一行） ---------- */
    const topList = root.querySelectorAll('.top5-content ul li')
    let idx = 1
    const topTimer = setInterval(() => {
      topList.forEach((li) => {
        const cicle = li.querySelector('.cicle')
        const content = li.querySelector('.li-content')
        if (!cicle || !content) return
        cicle.style.background = `url(${PIC_BASE}/green.png) no-repeat center`
        cicle.style.backgroundSize = '100%'
        content.style.background = `url(${PIC_BASE}/border.png) no-repeat center`
        content.style.backgroundSize = 'contain'
      })
      const cur = topList[idx % topList.length]
      if (cur) {
        const cicle = cur.querySelector('.cicle')
        const content = cur.querySelector('.li-content')
        cicle.style.background = `url(${PIC_BASE}/orange.png) no-repeat center`
        cicle.style.backgroundSize = '100%'
        content.style.background = `url(${PIC_BASE}/border2.png) no-repeat center`
        content.style.backgroundSize = 'contain'
      }
      idx += 1
      if (idx === topList.length) idx = 0
    }, 3000)

    /* ---------- 中间背景雨（canvas）---------- */
    const rainEl = rainRef.current
    let rainRaf = 0
    let rainCtx = null
    const rainDrops = []
    const rainTimers = []
    if (rainEl) {
      rainCtx = rainEl.getContext('2d')
      const resizeRain = () => {
        const total = root.querySelector('.total')
        rainEl.width = total ? total.clientWidth : root.clientWidth
        rainEl.height = total ? total.clientHeight : root.clientHeight
      }
      resizeRain()
      const random = (min, max) => Math.random() * (max - min) + min
      class RainDrop {
        init() {
          this.x = random(0, rainEl.width)
          this.y = rainEl.height
          this.color = 'hsl(180, 100%, 50%)'
          this.vy = random(4, 5)
          this.hit = 0
          this.size = 2
        }
        draw() {
          if (this.y > this.hit) {
            const g = rainCtx.createLinearGradient(this.x, this.y, this.x, this.y + this.size * 30)
            g.addColorStop(0, '#14789c')
            g.addColorStop(1, '#090723')
            rainCtx.fillStyle = g
            rainCtx.fillRect(this.x, this.y, this.size, this.size * 50)
          }
          this.update()
        }
        update() {
          if (this.y > this.hit) this.y -= this.vy
          else this.init()
        }
      }
      for (let i = 0; i < 10; i += 1) {
        rainTimers.push(setTimeout(() => {
          const r = new RainDrop()
          r.init()
          rainDrops.push(r)
        }, i * 300))
      }
      const animRain = () => {
        if (rainCtx) rainCtx.clearRect(0, 0, rainEl.width, rainEl.height)
        rainDrops.forEach((r) => r.draw())
        rainRaf = requestAnimationFrame(animRain)
      }
      animRain()
      window.addEventListener('resize', resizeRain)
      resizeHandlers.push(['resize', resizeRain])
    }

    /* ---------- 中间虚线（canvas）---------- */
    const dashedEl = dashedRef.current
    let dashedCtx = null
    if (dashedEl) {
      dashedCtx = dashedEl.getContext('2d')
      const resizeDashed = () => {
        const total = root.querySelector('.total')
        dashedEl.width = total ? total.clientWidth : root.clientWidth
        dashedEl.height = total ? (total ? total.clientHeight / 3 * 2 : root.clientHeight / 3 * 2) : root.clientHeight / 3 * 2
      }
      resizeDashed()
      dashedCtx.lineWidth = 3
      dashedCtx.setLineDash([3, 3])
      const drawDashed = () => {
        const w = dashedEl.width
        const h = dashedEl.height
        dashedCtx.save()
        // 1
        dashedCtx.beginPath()
        const grd1 = dashedCtx.createLinearGradient(w / 11 * 2, h / 3, w / 5 * 2, h)
        grd1.addColorStop(0, '#54e2e6')
        grd1.addColorStop(1, '#065261')
        dashedCtx.strokeStyle = grd1
        dashedCtx.moveTo(w / 5 * 2, h)
        dashedCtx.quadraticCurveTo(w / 5, h / 6 * 5, w / 11 * 2, h / 3)
        dashedCtx.stroke()
        dashedCtx.beginPath()
        dashedCtx.moveTo(w / 11 * 2, h / 3)
        dashedCtx.arc(w / 11 * 2, h / 3, 5, 0, Math.PI * 2)
        dashedCtx.fill()
        dashedCtx.restore()
        // 2
        dashedCtx.save()
        dashedCtx.beginPath()
        const grd2 = dashedCtx.createLinearGradient(w / 11 * 3.3, h / 2, w / 3 * 1.1, h / 6 * 5)
        grd2.addColorStop(0, '#e08d03')
        grd2.addColorStop(1, '#2e6a5c')
        dashedCtx.strokeStyle = grd2
        dashedCtx.moveTo(w / 3 * 1.1, h / 6 * 5)
        dashedCtx.quadraticCurveTo(w / 5 * 1.5, h / 6 * 4.2, w / 11 * 3.3, h / 2)
        dashedCtx.stroke()
        dashedCtx.beginPath()
        dashedCtx.moveTo(w / 11 * 3.3, h / 2)
        dashedCtx.arc(w / 11 * 3.3, h / 2, 5, 0, Math.PI * 2)
        dashedCtx.fill()
        dashedCtx.restore()
        // 3
        dashedCtx.save()
        dashedCtx.beginPath()
        const grd3 = dashedCtx.createLinearGradient(w / 3 * 1.4, h / 5, w / 5 * 2, h / 2)
        grd3.addColorStop(0, '#e08d03')
        grd3.addColorStop(1, '#2e6a5c')
        dashedCtx.strokeStyle = grd3
        dashedCtx.moveTo(w / 5 * 2, h / 2)
        dashedCtx.quadraticCurveTo(w / 3 * 1.2, h / 4 * 1.4, w / 3 * 1.4, h / 5)
        dashedCtx.stroke()
        dashedCtx.beginPath()
        dashedCtx.moveTo(w / 3 * 1.4, h / 5)
        dashedCtx.arc(w / 3 * 1.4, h / 5, 5, 0, Math.PI * 2)
        dashedCtx.fill()
        dashedCtx.restore()
        // 4
        dashedCtx.save()
        dashedCtx.beginPath()
        const grd4 = dashedCtx.createLinearGradient(w / 5 * 3.1, h / 3 * 1.2, w / 5 * 3.2, h / 2 * 1.5)
        grd4.addColorStop(0, '#e08d03')
        grd4.addColorStop(1, '#2e6a5c')
        dashedCtx.strokeStyle = grd4
        dashedCtx.moveTo(w / 5 * 3.2, h / 2 * 1.5)
        dashedCtx.quadraticCurveTo(w / 5 * 3.35, h / 2 * 1.2, w / 5 * 3.1, h / 3 * 1.2)
        dashedCtx.stroke()
        dashedCtx.beginPath()
        dashedCtx.moveTo(w / 5 * 3.1, h / 3 * 1.2)
        dashedCtx.arc(w / 5 * 3.1, h / 3 * 1.2, 5, 0, Math.PI * 2)
        dashedCtx.fill()
        dashedCtx.restore()
        // 5
        dashedCtx.save()
        dashedCtx.beginPath()
        const grd5 = dashedCtx.createLinearGradient(w / 5 * 3.3, h / 4, w / 5 * 3.2, h / 2 * 1.9)
        grd5.addColorStop(0, '#e08d03')
        grd5.addColorStop(1, '#2e6a5c')
        dashedCtx.strokeStyle = grd5
        dashedCtx.moveTo(w / 5 * 3.03, h / 2 * 1.9)
        dashedCtx.quadraticCurveTo(w / 5 * 3.8, h / 2 * 1.2, w / 5 * 3.3, h / 4)
        dashedCtx.stroke()
        dashedCtx.beginPath()
        dashedCtx.moveTo(w / 5 * 3.3, h / 4)
        dashedCtx.arc(w / 5 * 3.3, h / 4, 5, 0, Math.PI * 2)
        dashedCtx.fill()
        dashedCtx.restore()
        // 6
        dashedCtx.save()
        dashedCtx.beginPath()
        const grd6 = dashedCtx.createLinearGradient(w / 5 * 3.8, h / 2 * 1.2, w / 5 * 2.9, h)
        grd6.addColorStop(0, '#e08d03')
        grd6.addColorStop(1, '#2e6a5c')
        dashedCtx.strokeStyle = grd6
        dashedCtx.moveTo(w / 5 * 2.9, h)
        dashedCtx.quadraticCurveTo(w / 5 * 3.7, h / 2 * 1.6, w / 5 * 3.8, h / 2 * 1.2)
        dashedCtx.stroke()
        dashedCtx.beginPath()
        dashedCtx.moveTo(w / 5 * 3.8, h / 2 * 1.2)
        dashedCtx.arc(w / 5 * 3.8, h / 2 * 1.2, 5, 0, Math.PI * 2)
        dashedCtx.fill()
        dashedCtx.restore()
      }
      drawDashed()
      const onDashedResize = () => { resizeDashed(); drawDashed() }
      window.addEventListener('resize', onDashedResize)
      resizeHandlers.push(['resize', onDashedResize])
    }

    return () => {
      clearInterval(topTimer)
      rainTimers.forEach(clearTimeout)
      cancelAnimationFrame(rainRaf)
      resizeHandlers.forEach(([type, handler]) => window.removeEventListener(type, handler))
      if (rainCtx) {
        rainCtx.clearRect(0, 0, rainEl.width, rainEl.height)
      }
    }
  }, [])

  return (
    <div className="screen-01" ref={rootRef}>
      <header>
        <h1><span>数据可视化页面设计</span></h1>
        <p><span>Data visualization page design</span></p>
      </header>

      <div className="main">
        {/* TOP5 */}
        <div className="top5">
          <div className="top5-title"><span>品牌销售TOP5</span></div>
          <div className="top5-content">
            <ul>
              {TOP5_DATA.map((item, i) => (
                <li key={i}>
                  <div className="cicle" />
                  <div className="li-content">
                    <span>{item.values[0]}</span>
                    <span>{item.values[1]}</span>
                    <span>{item.values[2]}</span>
                    <span><img src={item.arrow} alt="" /></span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="top5-title"><span>大类销售分析</span></div>
        </div>

        {/* 总额区 */}
        <div className="total">
          <div className="data1"><span>年销售</span><p>5684710411</p></div>
          <div className="data2"><span>月销售</span><p>1457104</p></div>
          <div className="data3"><span>周销售</span><p>564710</p></div>
          <div className="data4"><span>日销售</span><p>14504</p></div>
          <canvas className="rain" ref={rainRef} />
          <canvas className="dashed" ref={dashedRef} />
          <div className="sphere">
            <div className="sphere-bg" />
            <div className="sum">
              <span>销售总额</span>
              <p>568971401</p>
            </div>
          </div>
          <div className="cicle3" />
          <div className="cicle4" />
          <div className="cicle5" />
          <div className="cicle6" />
          <div className="cicle7" />
          <div className="cicle8"><CircleProgress pct={89} color="#f29701" title="同比" /></div>
          <div className="cicle9"><CircleProgress pct={89} color="#0ac1c7" title="完成率" /></div>
          <div className="cicle10"><CircleProgress pct={89} color="#f29701" title="售罄率" /></div>
          <div className="cicle11"><CircleProgress pct={89} color="#0ac1c7" title="折扣率" /></div>
        </div>

        {/* 会销分析 */}
        <div className="analyse">
          <div className="analyse-title"><span>会销情况分析</span></div>
          <ul>
            <li>
              <img src={`${PIC_BASE}/s1.png`} alt="" />
              <h5>会销目标</h5><br />
              <span>Marketing Target</span><br />
              <em>￥4,374,266</em>
            </li>
            <li>
              <img src={`${PIC_BASE}/s3.png`} alt="" />
              <h5>会销目标</h5><br />
              <span>Marketing Target</span><br />
              <em>￥4,374,266</em>
            </li>
            <li>
              <img src={`${PIC_BASE}/s2.png`} alt="" />
              <h5>会销目标</h5><br />
              <span>Marketing Target</span><br />
              <em>￥4,374,266</em>
            </li>
          </ul>
          <div className="execution">
            <div className="title">完成情况</div>
            <div className="cicle1" />
            <div className="cicle2" />
            <div className="waterChart1">
              <div className="chart-title">会销完成率</div>
              <CircleProgress pct={78} color="#09c2c8" title="78%" />
            </div>
            <div className="waterChart2">
              <div className="chart-title">会销占比</div>
              <CircleProgress pct={78} color="#09c2c8" title="78%" />
            </div>
          </div>
        </div>

        {/* 鞋服配销售 */}
        <div className="sale">
          <ul>
            <li>
              <div className="showImg"><img src={`${PIC_BASE}/shoe.png`} alt="" /></div>
              <div className="data"><span>鞋类</span><span>52563</span></div>
              <BarRow label="鞋类" value={52563} max={65000} color="#09c4ca" con="完成率" />
            </li>
            <li>
              <div className="showImg"><img src={`${PIC_BASE}/clothes.png`} alt="" /></div>
              <div className="data"><span>服装</span><span>32563</span></div>
              <BarRow label="服装" value={32563} max={45000} color="#09c4ca" con="完成率" />
            </li>
            <li>
              <div className="showImg"><img src={`${PIC_BASE}/mz.png`} alt="" /></div>
              <div className="data"><span>配饰</span><span>12563</span></div>
              <BarRow label="配饰" value={12563} max={35000} color="#09c4ca" con="完成率" />
            </li>
          </ul>
        </div>

        {/* 折线图 */}
        <div className="lineChart">
          <SparkLine />
        </div>
      </div>

      <div className="bottom">
        <h5><span>数据状况</span></h5>
        <p>Data Status</p>
      </div>
    </div>
  )
}
