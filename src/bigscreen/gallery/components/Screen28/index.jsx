/**
 * Screen28 · 大屏 28（看板登录）
 * ===================================================================
 * 源：Downloads/30个数据可视化大屏资料/可视化大屏/28
 * 原页为 jQuery + particles.js 页面，此处改写为 React 组件：
 *   - 结构照抄原页 HTML，class → className，图片指向 public/data-viz-gallery/28/
 *   - 样式见 index.scss（已套 .screen-28 命名空间，合并 reset.css+scanboardLogin.css+animsition.css）
 *   - 登录表单纯静态（不提交），particles 背景改用原生 canvas 粒子动画
 *
 * 与原页差异说明：
 *   - animsition 页面过渡动画在此处不实现（单页应用无需）
 *   - particles.js 改用原生 canvas 粒子，避免引入外部依赖
 */
import { useEffect, useRef } from 'react'
import './index.scss'

const IMG = '/data-viz-gallery/28/images'

export default function Screen28() {
  const rootRef = useRef(null)
  const particlesRef = useRef(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return undefined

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
        cancelAnimationFrame(pRaf)
        window.removeEventListener('resize', resizeP)
        if (pCtx) pCtx.clearRect(0, 0, pw, ph)
        particlesEl.removeChild(canvas)
      }
    }

    return () => {
      /* particles cleanup returned above; this fallback keeps eslint happy */
    }
  }, [])

  return (
    <div className="screen-28" ref={rootRef}>
      <div className="wp animsition">
        <div className="boardLogin">
          <a href="#" className="logo">
            <img src={`${IMG}/loginLogo.png`} alt="" />
          </a>
          <form>
            <div className="inpGroup">
              <span className="loginIco1" />
              <input type="text" name="" placeholder="请输入您的用户名" />
            </div>
            <div className="prompt">
              <p className="error">用户名错误或不存在</p>
            </div>
            <div className="inpGroup">
              <span className="loginIco2" />
              <input type="password" name="" placeholder="请输入您的密码" />
            </div>
            <div className="prompt">
              <p className="success">输入正确</p>
            </div>
            <a href="scanboard.html" className="animsition-link submit">登录</a>
          </form>
        </div>
      </div>
      <div id="particles-js" ref={particlesRef} />
    </div>
  )
}
