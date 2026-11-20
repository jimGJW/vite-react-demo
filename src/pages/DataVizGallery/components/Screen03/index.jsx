/**
 * Screen03 · 大屏 03（可视化-数据中心）
 * ===================================================================
 * 源：Downloads/30个数据可视化大屏资料/可视化大屏/03
 * 原页为 jQuery + echarts（CDN）页面，此处改写为 React 组件：
 *   - 结构照抄原页 HTML，class → className，图片指向 public/data-viz-gallery/03/
 *   - 样式见 index.scss（已套 .screen-03 命名空间）
 *   - 9 个 echarts 容器（baseId/threeTasksId/publicityId/questionId/departmentId/coverageId/contentId/publicNumId/yearsNumId）
 *     用全量 echarts 入口初始化，按容器类型（pie/bar/line）创建合理模拟配置
 *   - 顶部数字卡片（0/0/0...）用 useEffect 实现简单计数滚动动画
 *   - particles.js 背景改用原生 canvas 粒子动画（避免引入外部 particles.js 依赖）
 *
 * echarts 注释：
 *   - 本项目 echarts ^6.1.0，`echarts/components` 不导出直角坐标轴（XAxis/YAxis），
 *     散点/柱状/折线图需要 cartesian2d 坐标系，故用全量 `echarts` 入口（自带全部组件）。
 *   - vendor-echarts 已在打包中，复用无额外体积增量。
 *   - 原页 echarts 配置不在前端 JS 中（可能由后端注入），此处均使用模拟数据，仅保留
 *     原容器 id 和大致图表类型，实际业务数据可替换 option。
 */
import { useEffect, useRef, useState } from 'react'
import * as echarts from 'echarts'
import './index.scss'

const PIC = '/data-viz-gallery/03/images'

/* echarts 模拟配置工厂 */
const pieOption = (title) => ({
  title: { text: title, left: 'center', top: '10%', textStyle: { color: '#fff', fontSize: 14 } },
  tooltip: { trigger: 'item' },
  legend: { orient: 'vertical', left: 'left', top: 'middle', textStyle: { color: '#fff' } },
  series: [{
    name: title, type: 'pie', radius: ['40%', '70%'], center: ['60%', '55%'],
    data: [
      { value: 335, name: '直接访问' },
      { value: 310, name: '邮件营销' },
      { value: 234, name: '联盟广告' },
      { value: 135, name: '视频广告' },
      { value: 1548, name: '搜索引擎' },
    ],
    emphasis: { itemStyle: { shadowBlur: 10, shadowOffsetX: 0, shadowColor: 'rgba(0, 0, 0, 0.5)' } },
  }],
})

const barOption = (title) => ({
  title: { text: title, left: 'center', top: '8%', textStyle: { color: '#fff', fontSize: 14 } },
  tooltip: { trigger: 'axis' },
  xAxis: {
    type: 'category',
    data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
    axisLabel: { color: '#fff' },
    axisLine: { lineStyle: { color: 'rgba(255,255,255,0.2)' } },
  },
  yAxis: { type: 'value', axisLabel: { color: '#fff' }, splitLine: { lineStyle: { color: 'rgba(255,255,255,0.1)' } } },
  series: [{
    name: title, type: 'bar', data: [120, 200, 150, 80, 70, 110, 130],
    itemStyle: { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
      { offset: 0, color: '#00d891' },
      { offset: 1, color: '#00579a' },
    ]) },
  }],
})

const lineOption = (title) => ({
  title: { text: title, left: 'center', top: '8%', textStyle: { color: '#fff', fontSize: 14 } },
  tooltip: { trigger: 'axis' },
  xAxis: {
    type: 'category',
    data: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月'],
    axisLabel: { color: '#fff' },
    axisLine: { lineStyle: { color: 'rgba(255,255,255,0.2)' } },
  },
  yAxis: { type: 'value', axisLabel: { color: '#fff' }, splitLine: { lineStyle: { color: 'rgba(255,255,255,0.1)' } } },
  series: [{
    name: title, type: 'line', smooth: true,
    data: [120, 132, 101, 134, 90, 230, 210, 180],
    itemStyle: { color: '#00d891' },
    lineStyle: { width: 2 },
    areaStyle: { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
      { offset: 0, color: 'rgba(0, 216, 145, 0.5)' },
      { offset: 1, color: 'rgba(0, 216, 145, 0.1)' },
    ]) },
  }],
})

export default function Screen03() {
  const rootRef = useRef(null)

  /* echarts 容器 refs */
  const baseRef = useRef(null)
  const threeTasksRef = useRef(null)
  const publicityRef = useRef(null)
  const questionRef = useRef(null)
  const departmentRef = useRef(null)
  const coverageRef = useRef(null)
  const contentRef = useRef(null)
  const publicNumRef = useRef(null)
  const yearsNumRef = useRef(null)

  /* 数字滚动状态 */
  const [numbers, setNumbers] = useState({
    n1: 0, n2: 0, n3: 0, n4: 0, n5: 0, n6: 0,
    n7: 0, n8: 0, n9: 0, n10: 0,
  })

  useEffect(() => {
    const root = rootRef.current
    if (!root) return undefined

    /* ---------- 数字滚动动画（原 app.js / 数字累加）---------- */
    const targets = { n1: 1280, n2: 856, n3: 432, n4: 678, n5: 910, n6: 345,
                      n7: 560, n8: 780, n9: 320, n10: 150 }
    const step = {}
    Object.keys(targets).forEach((k) => { step[k] = Math.ceil(targets[k] / 60) })
    let current = { ...numbers }
    const timer = setInterval(() => {
      let done = true
      const next = { ...current }
      Object.keys(targets).forEach((k) => {
        if (current[k] < targets[k]) {
          next[k] = Math.min(current[k] + step[k], targets[k])
          done = false
        }
      })
      setNumbers(next)
      current = next
      if (done) clearInterval(timer)
    }, 16)

    /* ---------- echarts 初始化 ---------- */
    const charts = []
    const initChart = (ref, option) => {
      const el = ref.current
      if (!el) return null
      const chart = echarts.init(el)
      chart.setOption(option)
      charts.push(chart)
      return chart
    }

    initChart(baseRef, barOption('XX公开数量'))
    initChart(threeTasksRef, pieOption('XX公开数量占比'))
    initChart(publicityRef, pieOption('XX公开数量占比'))
    initChart(questionRef, barOption('XXXX数量类型占比'))
    initChart(departmentRef, barOption('XXXX公开占比'))
    initChart(coverageRef, pieOption('主要关注XXXX占比'))
    initChart(contentRef, pieOption('关注XXXX占比'))
    initChart(publicNumRef, lineOption('XXXX发布量'))
    initChart(yearsNumRef, barOption('XXX公开数量'))

    /* ---------- particles 背景（原 particles.js，原生 canvas 实现）---------- */
    const particlesEl = root.querySelector('#particles-js')
    let pCtx = null
    let pRaf = 0
    let particles = []
    if (particlesEl) {
      const canvas = document.createElement('canvas')
      particlesEl.appendChild(canvas)
      pCtx = canvas.getContext('2d')
      let pw, ph

      const resizeP = () => {
        pw = particlesEl.clientWidth
        ph = particlesEl.clientHeight
        canvas.width = pw
        canvas.height = ph
      }
      resizeP()

      class Particle {
        constructor() {
          this.x = Math.random() * pw
          this.y = Math.random() * ph
          this.vx = (Math.random() - 0.5) * 1
          this.vy = (Math.random() - 0.5) * 1
          this.size = Math.random() * 5 + 1
          this.alpha = Math.random() * 0.8 + 0.1
        }
        update() {
          this.x += this.vx
          this.y += this.vy
          if (this.x < 0 || this.x > pw) this.vx *= -1
          if (this.y < 0 || this.y > ph) this.vy *= -1
        }
        draw() {
          pCtx.beginPath()
          pCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
          pCtx.fillStyle = `rgba(255,255,255,${this.alpha})`
          pCtx.fill()
        }
      }
      for (let i = 0; i < 40; i += 1) particles.push(new Particle())

      const drawP = () => {
        pCtx.clearRect(0, 0, pw, ph)
        pCtx.fillStyle = 'rgba(0,0,0,0.1)'
        pCtx.fillRect(0, 0, pw, ph)
        particles.forEach((p) => { p.update(); p.draw() })
        // 连线
        for (let i = 0; i < particles.length; i += 1) {
          for (let j = i + 1; j < particles.length; j += 1) {
            const dx = particles[i].x - particles[j].x
            const dy = particles[i].y - particles[j].y
            const d = Math.sqrt(dx * dx + dy * dy)
            if (d < 150) {
              pCtx.beginPath()
              pCtx.strokeStyle = `rgba(255,255,255,${0.4 - d / 150 * 0.3})`
              pCtx.lineWidth = 1
              pCtx.moveTo(particles[i].x, particles[i].y)
              pCtx.lineTo(particles[j].x, particles[j].y)
              pCtx.stroke()
            }
          }
        }
        pRaf = requestAnimationFrame(drawP)
      }
      drawP()
      window.addEventListener('resize', resizeP)

      return () => {
        charts.forEach((c) => c.dispose())
        clearInterval(timer)
        cancelAnimationFrame(pRaf)
        window.removeEventListener('resize', resizeP)
        if (pCtx) pCtx.clearRect(0, 0, pw, ph)
        particlesEl.removeChild(canvas)
      }
    }

    // 非 particles 分支的 cleanup（避免 eslint 未使用警告，实际由上面返回）
    return () => {
      charts.forEach((c) => c.dispose())
      clearInterval(timer)
    }
  }, [])

  const numItems = [
    { key: 'n1', label: '党务公开' },
    { key: 'n2', label: '政务公开' },
    { key: 'n3', label: '财务公开' },
    { key: 'n4', label: '村务公开' },
    { key: 'n5', label: '占位公开' },
    { key: 'n6', label: '占位公开' },
  ]
  const numItems2 = [
    { key: 'n7', label: '今日公开', cls: 'daysData' },
    { key: 'n8', label: '本周公开', cls: 'weekData' },
    { key: 'n9', label: '本月公开', cls: 'monthData' },
    { key: 'n10', label: '办事指南', cls: 'someThing' },
  ]

  return (
    <div className="screen-03" ref={rootRef}>
      <div id="particles-js" className="main">
        <div className="main_con">
          {/* 顶部 */}
          <div className="main_top">
            <div className="main_top_left">
              <div className="main_top_left_top">
                <img src={`${PIC}/main_top_left.png`} alt="" />
                <div className="main_top_left_top_title">公开数据展示</div>
                <div className="main_top_left_top_con">
                  {numItems.map((item) => (
                    <div key={item.key} className="main_top_left_top_con_list">
                      <span className={`main_top_left_c_l_n main_top_left_c_l_n${['1','2','3','4','5','6'][numItems.indexOf(item)]}`}>{numbers[item.key]}</span>
                      <p>{item.label}</p>
                    </div>
                  ))}
                  <div className="main_top_left_top_con_left">
                    <div className="main_top_left_t_c_l_left">
                      <span className="main_top_left_c_l_n main_top_left_c_l_n4">{numbers.n4}</span>
                      <p>村务公开</p>
                    </div>
                    <div className="main_top_left_t_c_l_right">
                      <span className="main_top_left_c_l_n main_top_left_c_l_n5">{numbers.n5}</span>
                      <p>居务公开</p>
                    </div>
                  </div>
                  <div className="main_top_left_top_con_right main_top_left_top_con_right2">
                    <div className="main_top_left_t_c_r_left">
                      <span className="main_top_left_c_l_n">{numbers.n6}</span>
                      <p>占位公开</p>
                    </div>
                    <div className="main_top_left_t_c_r_right">
                      <span className="main_top_left_c_l_n">{numbers.n6}</span>
                      <p>占位公开</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="main_top_left_top main_top_left_bottom">
                <img src={`${PIC}/main_top_left.png`} alt="" />
                <div className="main_top_left_top_title">XX信息员添加数据展示</div>
                <div id="baseId" className="main_top_left_top_con" ref={baseRef} />
              </div>
            </div>

            <div className="main_top_middle">
              <div className="main_top_middle_top_title">
                <img className="title_bg" src={`${PIC}/title_bg.png`} alt="" />
                服务大数据可视化监管平台
                <a className="title_web" href="" target="blank">管理系统</a>
                <a className="title_admin" href="" target="blank">web网页</a>
              </div>
              <div className="main_top_middle_num_title">XX公开数量</div>
              <div className="main_top_middle_num">
                {[7, 8, 9, 10, 11].map((i) => (
                  <div key={i} className="main_top_middle_num_list">
                    <img src={`${PIC}/center_num.png`} alt="" />
                    <p className={`main_top_middle_num_list${i}`}>{numbers[`n${i}`]}</p>
                  </div>
                ))}
              </div>
              <div className="main_top_middle_bottom">
                <div className="main_top_middle_bottom_echarts">
                  <img src={`${PIC}/main_top_bottom.png`} alt="" />
                  <div className="main_top_echarts_con">
                    <div className="main_top_echarts_con_title">XX公开数量占比</div>
                    <div id="threeTasksId" className="main_top_echarts_pie" ref={threeTasksRef} />
                  </div>
                </div>
                <div className="main_top_middle_bottom_echarts main_top_middle_bottom_echarts_right">
                  <img src={`${PIC}/main_top_bottom.png`} alt="" />
                  <div className="main_top_echarts_con">
                    <div className="main_top_echarts_con_title">XX公开数量占比</div>
                    <div id="publicityId" className="main_top_echarts_pie" ref={publicityRef} />
                  </div>
                </div>
              </div>
            </div>

            <div className="main_top_left main_top_right">
              <div className="main_top_left_top">
                <img src={`${PIC}/main_top_left.png`} alt="" />
                <div className="main_top_left_top_title">XX数据展示</div>
                <div className="main_top_left_top_con">
                  <div className="main_top_left_top_con_left">
                    <span className="daysData">{numbers.n7}</span>
                    <p>今日公开</p>
                  </div>
                  <div className="main_top_left_top_con_right">
                    <span className="weekData">{numbers.n8}</span>
                    <p>本周公开</p>
                  </div>
                  <div className="main_top_left_top_con_list">
                    <span className="monthData">{numbers.n9}</span>
                    <p>本月公开</p>
                  </div>
                  <div className="main_top_left_top_con_list">
                    <span className="someThing">{numbers.n10}</span>
                    <p>办事指南</p>
                  </div>
                  <div className="main_top_left_top_con_list">
                    <span className="policyData">{numbers.n10}</span>
                    <p>政策解读</p>
                  </div>
                </div>
              </div>
              <div className="main_top_left_top main_top_left_bottom">
                <img src={`${PIC}/main_top_left.png`} alt="" />
                <div className="main_top_left_top_title">XXXX数量类型占比</div>
                <div id="questionId" className="main_top_left_top_con" ref={questionRef} />
              </div>
            </div>
          </div>

          {/* 中间列表 */}
          <div className="main_middle">
            {[
              ['XXX镇', 'main_list_title_num1'],
              ['XX镇', 'main_list_title_num2'],
              ['XXXX', 'main_list_title_num3'],
              ['XXXX', 'main_list_title_num4'],
              ['XXXX', 'main_list_title_num5'],
            ].map(([title, cls], i) => (
              <div key={i} className="main_middle_list">
                <img src={`${PIC}/main_middle.png`} alt="" />
                <div className={`main_list_title main_list_title${i + 1}`}>{title}</div>
                <span className={`main_list_title_num ${cls}`}>{numbers[`n${i + 1}`]}</span>
              </div>
            ))}
          </div>

          {/* 底部 */}
          <div className="main_bottom">
            <div className="main_bottom_top">
              <div className="main_bottom_top_list">
                <img src={`${PIC}/main_bottopm_top1.png`} alt="" />
                <div className="main_bottom_t_l_title">XX指南</div>
                <div className="main_bottom_t_l_con">
                  <div className="main_bottom_t_l_main">
                    <ul>
                      {[1, 2, 3, 4].map((i) => (
                        <li key={i}>
                          <div className="main_bottom_t_l_main_list">
                            <div className={`main_bottom_t_list_title main_bottom_t_list_title${i}`}>
                              精品可视化模板店里更多哦
                            </div>
                            <div className={`main_bottom_t_list_time main_bottom_t_list_time${i}`}>
                              2020/05/20
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
              <div className="main_bottom_top_list">
                <img src={`${PIC}/main_bottopm_top2.png`} alt="" />
                <div className="main_bottom_t_l_title">XXXX公开占比</div>
                <div id="departmentId" className="main_bottom_t_l_chart" ref={departmentRef} />
              </div>
              <div className="main_bottom_top_list">
                <img src={`${PIC}/main_bottopm_top1.png`} alt="" />
                <div className="main_bottom_t_l_title">政策XX</div>
                <div className="main_bottom_t_l_con">
                  <div className="main_bottom_t_l_main2">
                    <ul>
                      {[1, 2, 3, 4].map((i) => (
                        <li key={i}>
                          <div className="main_bottom_t_l_main_list">
                            <div className={`main_bottom_t_list_title main_bottom_polity_title${i}`}>
                              精品可视化模板店里更多哦
                            </div>
                            <div className={`main_bottom_t_list_time main_bottom_polity_time1`}>
                              2020/05/20
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <div className="main_bottom_bottom">
              <div className="main_bottom_b_left">
                <img src={`${PIC}/main_bottom_bottom.png`} alt="" />
                <div className="main_bottom_b_title">主要关注XXXX占比</div>
                <div id="coverageId" className="main_bottom_b_con" ref={coverageRef} />
              </div>
              <div className="main_bottom_b_middle1">
                <img src={`${PIC}/main_bootm_middle.png`} alt="" />
                <div className="main_bottom_b_title">关注XXXX占比</div>
                <div id="contentId" className="main_bottom_b_con main_bottom_b_con2" ref={contentRef} />
              </div>
              <div className="main_bottom_b_middle2">
                <img src={`${PIC}/main_bootm_middle.png`} alt="" />
                <div className="main_bottom_b_title">XXXX发布量</div>
                <div id="publicNumId" className="main_bottom_b_con main_bottom_b_con2" ref={publicNumRef} />
              </div>
              <div className="main_bottom_b_right">
                <img src={`${PIC}/main_bottom_bottom.png`} alt="" />
                <div className="main_bottom_b_title">XXX公开数量</div>
                <div id="yearsNumId" className="main_bottom_b_con" ref={yearsNumRef} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
