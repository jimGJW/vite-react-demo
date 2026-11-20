/**
 * Screen02 · 大屏 02（综合看板）
 * ===================================================================
 * 源：Downloads/30个数据可视化大屏资料/可视化大屏/02
 * 原页为 jQuery + 静态 CSS 页面（无 echarts），此处改写为 React 组件：
 *   - 结构照抄原页 HTML，class → className，图片/字体指向 public/data-viz-gallery/02/
 *   - 样式见 index.scss（已套 .screen-02 命名空间，@keyframes 提至 @at-root）
 *   - 闪电 canvas（sd1/sd2）、背景粒子 canvas（animate）、加载项 opacity 轮询（jz）均
 *     改写为 React useEffect，卸载时清理定时器与 rAF
 *   - lodash 依赖（_.reject / _.maxBy / _.cloneDeep）已替换为原生 JS
 *
 * 与原页差异说明：
 *   - rem 基准固定为 1920px 稿件（font-size = 24px），避免放入画布后因容器窄而缩成一小团
 *   - 原页 jQuery 选择器已改为 ref + querySelector
 */
import { useEffect, useRef } from 'react'
import './index.scss'

const PIC_BASE = '/data-viz-gallery/02/images'

const COMPLETION = '67%'
const SALE = '6593625'
const COMPARE = '0.58'

export default function Screen02() {
  const rootRef = useRef(null)

  /* canvas refs */
  const sd1Ref = useRef(null)   // .sd1 闪电一
  const sd2Ref = useRef(null)   // .sd2 闪电二
  const sd3Ref = useRef(null)   // .sd3 闪电三
  const sd4Ref = useRef(null)   // .sd4 闪电四
  const animateRef = useRef(null) // .animate 背景粒子

  useEffect(() => {
    const root = rootRef.current
    if (!root) return undefined

    /* ---------- rem 基准：固定按 1920px 稿件（font-size = 24px）---------- */
    root.style.fontSize = '24px'

    /* ---------- 闪电动画（原 sd1 / sd2，canvas 光轨迹）---------- */
    function startLightning(containerRef, direction) {
      const container = containerRef.current
      if (!container) return undefined

      const canvas = document.createElement('canvas')
      const ctx = canvas.getContext('2d')
      container.appendChild(canvas)

      const bg = [4, 10, 11]
      let width, height
      let step = 0
      let pt1, pt2

      const rafs = []
      const intervals = []

      function setup() {
        width = container.clientWidth
        height = container.clientHeight
        canvas.width = width
        canvas.height = height
        ctx.beginPath()
        ctx.rect(0, 0, width, height)
        ctx.fillStyle = `rgba(${bg[0]}, ${bg[1]}, ${bg[2]}, 1)`
        ctx.fill()

        if (direction === 'left') {
          pt1 = { x: -20, y: height / 2 }
          pt2 = { x: -20, y: height / 2 }
        } else {
          pt1 = { x: width + 20, y: height / 2 }
          pt2 = { x: width + 20, y: height / 2 }
        }
      }
      setup()

      // 闪电起点自动推进 1s 后停止
      const moveTimer = setTimeout(() => {
        const id = setInterval(() => {
          if (direction === 'left') {
            pt1.x += 10
            if (pt1.x > width - 10) clearInterval(id)
          } else {
            pt1.x -= 10
            if (pt1.x < 10) clearInterval(id)
          }
        }, 60)
        intervals.push(id)
      }, 1000)

      function blur(ctx, canvas, amt) {
        ctx.filter = `blur(${amt}px)`
        ctx.drawImage(canvas, 0, 0)
        ctx.filter = 'none'
      }

      function fade(amt) {
        ctx.beginPath()
        ctx.rect(0, 0, width, height)
        ctx.fillStyle = `rgba(${bg[0]}, ${bg[1]}, ${bg[2]}, ${amt})`
        ctx.fill()
      }

      function getRandMidpoint(pa, pb, range) {
        const a = Math.atan2(pb.y - pa.y, pb.x - pa.x) + Math.PI / 2
        const half = { y: (pb.y - pa.y) / 2 + pa.y, x: (pb.x - pa.x) / 2 + pa.x }
        const offset = Math.random() * range / 3 - range / 6
        return {
          x: Math.cos(a) * offset + half.x,
          y: Math.sin(a) * offset + half.y,
        }
      }

      function draw() {
        const iterations = [pt1, pt2]
        for (let i = 0; i < 8; i += 1) {
          const newiterations = [iterations[0]]
          for (let j = 1; j < iterations.length; j += 1) {
            newiterations.push(getRandMidpoint(iterations[j - 1], iterations[j], 200 / (i * i + 1)))
            newiterations.push(iterations[j])
          }
          iterations.length = 0
          iterations.push(...newiterations)
        }
        ctx.beginPath()
        ctx.moveTo(iterations[0].x, iterations[0].y)
        ctx.lineWidth = 2
        ctx.strokeStyle = '#04e4c9'
        for (let i = 1; i < iterations.length; i += 1) {
          ctx.lineTo(iterations[i].x, iterations[i].y)
        }
        ctx.stroke()
        ctx.closePath()
      }

      function animate() {
        step += 1
        blur(ctx, canvas, 1)
        draw()
        fade(0.1)
        const id = requestAnimationFrame(animate)
        rafs.push(id)
      }
      const intv = setInterval(animate, 60)
      intervals.push(intv)

      window.addEventListener('resize', setup)

      return () => {
        rafs.forEach((r) => cancelAnimationFrame(r))
        intervals.forEach((i) => clearInterval(i))
        clearTimeout(moveTimer)
        window.removeEventListener('resize', setup)
        ctx.clearRect(0, 0, canvas.width, canvas.height)
        container.removeChild(canvas)
      }
    }

    const cleanup1 = startLightning(sd1Ref, 'left')
    const cleanup2 = startLightning(sd2Ref, 'left')
    const cleanup3 = startLightning(sd3Ref, 'right')
    const cleanup4 = startLightning(sd4Ref, 'right')

    /* ---------- 加载项 opacity 轮询（原 jz）---------- */
    const jzIntervals = []
    function startJz(selector) {
      const els = root.querySelectorAll(`${selector} ul li`)
      els.forEach((el, index) => {
        el.style.opacity = 1 - index / 10
      })
      const id = setInterval(() => {
        els.forEach((el) => {
          const op = parseFloat(el.style.opacity || '1')
          el.style.opacity = op === 0 ? 1 : op - 0.1
        })
      }, 100)
      jzIntervals.push(id)
    }
    startJz('.jz1')
    startJz('.jz2')

    /* ---------- 中间背景粒子动画（原 animate，无 lodash）---------- */
    const animateContainer = animateRef.current
    let animateCleanup = null
    if (animateContainer) {
      const canvas = document.createElement('canvas')
      animateContainer.appendChild(canvas)
      const ctx = canvas.getContext('2d')

      let width, height
      const App = {
        particles: [],
        grid: [],
        gridMaxIndex: 0,
        gridSize: 8,
        gridSteps: 0,
        xC: 0, yC: 0,
        stepCount: 0,
        lifespan: 1000,
        popPerBirth: 1,
        maxPop: 200,
        birthFreq: 5,
        dataToImageRatio: 1,
        drawnInLastFrame: 0,
        rafs: [],
        intervals: [],

        setup() {
          width = animateContainer.clientWidth
          height = animateContainer.clientHeight
          canvas.width = width
          canvas.height = height
          this.ctx = canvas.getContext('2d')
          this.ctx.imageSmoothingEnabled = false
          this.width = width
          this.height = height
          this.xC = width / 2
          this.yC = height / 2
          this.gridSteps = Math.floor(1000 / this.gridSize)
          const grid = []
          let i = 0
          for (let xx = -500; xx < 500; xx += this.gridSize) {
            for (let yy = -500; yy < 500; yy += this.gridSize) {
              const r = Math.abs(xx) + Math.abs(yy)
              const r0 = 3 * 24 // w = 24px（固定 rem 基准）
              let field
              if (r < r0) field = 255 / r0 * r
              else field = 255 - Math.min(255, (r - r0) / 2)
              grid.push({
                x: xx, y: yy, busyAge: 0, spotIndex: i,
                isEdge: (xx === -500 ? 'left' :
                  (xx === -500 + this.gridSize * (this.gridSteps - 1) ? 'right' :
                    (yy === -500 ? 'top' :
                      (yy === -500 + this.gridSize * (this.gridSteps - 1) ? 'bottom' : false)))
                ),
                field,
              })
              i += 1
            }
          }
          this.grid = grid
          this.gridMaxIndex = i
          this.initDraw()
        },

        initDraw() {
          this.ctx.beginPath()
          this.ctx.rect(0, 0, this.width, this.height)
          this.ctx.fillStyle = 'transparent'
          this.ctx.fill()
          this.ctx.closePath()
        },

        evolve() {
          this.stepCount += 1
          this.grid.forEach((e) => { if (e.busyAge > 0) e.busyAge += 1 })
          if (this.stepCount % this.birthFreq === 0 && (this.particles.length + this.popPerBirth) < this.maxPop) {
            this.birth()
          }
          this.move()
          this.draw()
        },

        birth() {
          const idx = Math.floor(Math.random() * this.gridMaxIndex)
          const spot = this.grid[idx]
          const p = {
            hue: -10, sat: 95, lum: 20 + Math.floor(40 * Math.random()),
            x: spot.x, y: spot.y, xLast: spot.x, yLast: spot.y,
            xSpeed: 0, ySpeed: 0, age: 0, ageSinceStuck: 0,
            attractor: { oldIndex: idx, gridSpotIndex: idx },
            name: 'seed-' + Math.ceil(10000000 * Math.random()),
          }
          this.particles.push(p)
        },

        kill(name) {
          this.particles = this.particles.filter((p) => p.name !== name)
        },

        move() {
          for (let i = 0; i < this.particles.length; i += 1) {
            const p = this.particles[i]
            p.xLast = p.x
            p.yLast = p.y
            const index = p.attractor.gridSpotIndex
            const gridSpot = this.grid[index]

            if (Math.random() < 0.5) {
              if (!gridSpot.isEdge) {
                const topIndex = index - 1
                const bottomIndex = index + 1
                const leftIndex = index - this.gridSteps
                const rightIndex = index + this.gridSteps
                const topSpot = this.grid[topIndex]
                const bottomSpot = this.grid[bottomIndex]
                const leftSpot = this.grid[leftIndex]
                const rightSpot = this.grid[rightIndex]
                const chaos = 30
                let maxFieldSpot = topSpot
                let maxField = topSpot.field + chaos * Math.random()
                for (const spot of [bottomSpot, leftSpot, rightSpot]) {
                  const f = spot.field + chaos * Math.random()
                  if (f > maxField) { maxField = f; maxFieldSpot = spot }
                }
                if (maxFieldSpot.busyAge === 0 || maxFieldSpot.busyAge > 15) {
                  p.ageSinceStuck = 0
                  p.attractor.oldIndex = index
                  p.attractor.gridSpotIndex = maxFieldSpot.spotIndex
                  maxFieldSpot.busyAge = 1
                } else {
                  p.ageSinceStuck += 1
                }
              } else {
                p.ageSinceStuck += 1
              }
              if (p.ageSinceStuck === 10) this.kill(p.name)
            }

            const k = 8, visc = 0.4
            const dx = p.x - gridSpot.x
            const dy = p.y - gridSpot.y
            p.xSpeed += -k * dx
            p.ySpeed += -k * dy
            p.xSpeed *= visc
            p.ySpeed *= visc
            p.speed = Math.sqrt(p.xSpeed * p.xSpeed + p.ySpeed * p.ySpeed)
            p.dist = Math.sqrt(dx * dx + dy * dy)
            p.x += 0.1 * p.xSpeed
            p.y += 0.1 * p.ySpeed
            p.age += 1
            if (p.age > this.lifespan) {
              this.kill(p.name)
            }
          }
        },

        draw() {
          this.drawnInLastFrame = 0
          if (!this.particles.length) return false
          this.ctx.beginPath()
          this.ctx.rect(0, 0, this.width, this.height)
          this.ctx.fillStyle = 'rgba(12, 22, 25, 0.1)'
          this.ctx.fill()
          this.ctx.closePath()
          for (const p of this.particles) {
            const h = p.hue + this.stepCount / 30
            const s = p.sat
            const l = p.lum
            const a = 1
            const last = this.dataXYtoCanvasXY(p.xLast, p.yLast)
            const now = this.dataXYtoCanvasXY(p.x, p.y)
            const attracSpot = this.grid[p.attractor.gridSpotIndex]
            const attracXY = this.dataXYtoCanvasXY(attracSpot.x, attracSpot.y)
            const oldAttracSpot = this.grid[p.attractor.oldIndex]
            const oldAttracXY = this.dataXYtoCanvasXY(oldAttracSpot.x, oldAttracSpot.y)

            this.ctx.beginPath()
            this.ctx.strokeStyle = 'green'
            this.ctx.fillStyle = `hsla(${h}, ${s}%, ${l}%, ${a})`
            this.ctx.moveTo(last.x, last.y)
            this.ctx.lineTo(now.x, now.y)
            this.ctx.lineWidth = 1.5 * this.dataToImageRatio
            this.ctx.stroke()
            this.ctx.closePath()

            this.ctx.beginPath()
            this.ctx.lineWidth = 1.5 * this.dataToImageRatio
            this.ctx.moveTo(oldAttracXY.x, oldAttracXY.y)
            this.ctx.lineTo(attracXY.x, attracXY.y)
            this.ctx.arc(attracXY.x, attracXY.y, 1.5 * this.dataToImageRatio, 0, 2 * Math.PI, false)
            this.ctx.strokeStyle = 'green'
            this.ctx.fillStyle = 'green'
            this.ctx.fill()
            this.ctx.closePath()
            this.drawnInLastFrame += 1
          }
        },

        dataXYtoCanvasXY(x, y) {
          const zoom = 1.6
          return { x: this.xC + x * zoom * this.dataToImageRatio, y: this.yC + y * zoom * this.dataToImageRatio }
        },
      }

      App.setup()
      App.draw()
      const frame = () => {
        App.evolve()
        const id = requestAnimationFrame(frame)
        App.rafs.push(id)
      }
      frame()

      animateCleanup = () => {
        App.rafs.forEach((r) => cancelAnimationFrame(r))
        ctx.clearRect(0, 0, canvas.width, canvas.height)
        animateContainer.removeChild(canvas)
      }
    }

    return () => {
      cleanup1?.()
      cleanup2?.()
      cleanup3?.()
      cleanup4?.()
      jzIntervals.forEach((i) => clearInterval(i))
      animateCleanup?.()
    }
  }, [])

  return (
    <div className="screen-02" ref={rootRef}>
      {/* 头部 */}
      <div className="header">
        <ul className="left">
          {[1, 2, 3, 4].map((i) => <li key={i} />)}
        </ul>
        <div className="title">
          <span>Data Visualization Display System</span>
        </div>
        <ul className="right">
          {[1, 2, 3, 4].map((i) => <li key={i} />)}
        </ul>
      </div>

      {/* 主体 */}
      <div className="main">
        {/* 左侧 */}
        <div className="main-left">
          <div className="completion">
            <div className="completion-content">
              <div className="rate">
                <h5><span>完成率</span></h5>
                <p>{COMPLETION}</p>
              </div>
            </div>
          </div>
          <div className="lightning">
            <div className="lightning1">
              <div className="sd1" ref={sd1Ref} />
              <div className="jd1">
                <ul className="cd">
                  {[1, 2, 3, 4, 5, 6, 7].map((i) => <li key={i} />)}
                </ul>
                <div className="box1" />
                <div className="box2" />
              </div>
            </div>
            <div className="lightning2">
              <div className="sd2" ref={sd2Ref} />
              <div className="jd2">
                <ul className="cd">
                  {[1, 2, 3, 4, 5, 6, 7].map((i) => <li key={i} />)}
                </ul>
                <div className="box1" />
                <div className="box2" />
              </div>
            </div>
          </div>
          <div className="top3">
            <ul>
              {[1, 2, 3].map((i) => (
                <li key={i}>
                  <div className="title">NO.{i}</div>
                  <div className="content">
                    <p>80%</p>
                    <span>门店{i}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 中间 */}
        <div className="main-middle">
          <div className="external1" />
          <div className="external2" />
          <div className="external3" />
          <div className="external4" />
          <div className="jz1">
            <ul>{[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => <li key={i} />)}</ul>
          </div>
          <div className="jz2">
            <ul>{[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => <li key={i} />)}</ul>
          </div>
          <div className="inner1" />
          <div className="inner2" />
          <div className="arrow-l">
            <ol>{[1, 2, 3, 4].map((i) => <li key={i} />)}</ol>
          </div>
          <div className="arrow-r">
            <ol>{[1, 2, 3, 4].map((i) => <li key={i} />)}</ol>
          </div>
          <div className="meter" />
          <div className="animate" ref={animateRef} />
          <div className="sale">
            <p><span>销售额</span></p>
            <p><span>{SALE}</span></p>
          </div>
        </div>

        {/* 右侧 */}
        <div className="main-right">
          <div className="compare">
            <div className="compare-content">
              <div className="rate2">
                <h5><span>同比</span></h5>
                <p>{COMPARE}</p>
              </div>
            </div>
          </div>
          <div className="lightning">
            <div className="lightning3">
              <div className="jd3">
                <ul className="cd">
                  {[1, 2, 3, 4, 5, 6, 7].map((i) => <li key={i} />)}
                </ul>
                <div className="box1" />
                <div className="box2" />
              </div>
              <div className="sd3" ref={sd3Ref} />
            </div>
            <div className="lightning4">
              <div className="jd4">
                <ul className="cd">
                  {[1, 2, 3, 4, 5, 6, 7].map((i) => <li key={i} />)}
                </ul>
                <div className="box1" />
                <div className="box2" />
              </div>
              <div className="sd4" ref={sd4Ref} />
            </div>
          </div>
          <div className="top6">
            <ul>
              {[4, 5, 6].map((i) => (
                <li key={i}>
                  <div className="title">NO.{i}</div>
                  <div className="content">
                    <p>80%</p>
                    <span>门店{i}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* 底部 */}
      <div className="bottom">
        <div className="ul-box">
          {['鞋销售', '服销售', '配销售'].map((category) => (
            <ul key={category}>
              {[1, 2].map((j) => (
                <li key={j}>
                  <div className="li-content">
                    <p><span>{category}</span></p>
                    <p><span>226933</span></p>
                    <div className="li-box">
                      <div className="box1">
                        <h5><span>完成率</span></h5>
                        <div className="pic">
                          <img src={`${PIC_BASE}/wc.png`} alt="" />
                          <span>54.6%</span>
                        </div>
                      </div>
                      <div className="box2">
                        <h5><span>折扣率</span></h5>
                        <div className="pic">
                          <img src={`${PIC_BASE}/zc.png`} alt="" />
                          <span>74.6%</span>
                        </div>
                      </div>
                      <div className="box3">
                        <h5><span>售罄率</span></h5>
                        <div className="pic">
                          <img src={`${PIC_BASE}/sq.png`} alt="" />
                          <span>25.3%</span>
                        </div>
                      </div>
                      <div className="box4">
                        <h5><span>同比</span></h5>
                        <div className="pic">
                          <img src={`${PIC_BASE}/tb.png`} alt="" />
                          <span>55.3%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  )
}
