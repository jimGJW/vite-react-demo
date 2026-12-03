/**
 * ScreenShell · 大屏详情壳
 * ===================================================================
 * 职责：
 *   1. 路由 /data-viz-gallery/:id 的详情页容器（返回、标题、全屏）
 *   2. 按 id 懒加载对应的 ScreenNN 组件（components/ScreenNN/index.jsx）
 *   3. 固定 1920×1080 画布，按容器宽高比等比缩放并居中（contain），
 *      内容不拉伸、不裁剪、不二次缩小，任何视口都能完整铺满可见区域
 *   4. 未组件化的大屏（status='legacy'）渲染原页 iframe 预览
 *
 * 性能约定（2026-11-20）：
 *   缩放只改 DOM style + 文本节点，绝不 setState —— 大屏是 1920×1080 的
 *   复杂组件树（含多个 echarts 实例），若每次 resize 都走 React 重渲染，
 *   拖动窗口会整棵重建，图表抖动。用 ref 直接写 transform 零重渲染。
 *
 * 依赖：react-router-dom useParams/useNavigate
 */
import { useState, useEffect, useLayoutEffect, useRef, Suspense } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Button, Space, Typography, Tooltip, Alert } from 'antd'
import { LeftOutlined, FullscreenOutlined, LockOutlined } from '@ant-design/icons'
import './ScreenShell.scss'
import { GALLERY_SCREENS } from '../galleryData.js'
import { SCREEN_COMPONENTS } from './screenRegistry.js'

const { Title, Text } = Typography

const FIXED_WIDTH = 1920
const FIXED_HEIGHT = 1080


export default function ScreenShell() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [fullscreen, setFullscreen] = useState(false)
  const containerRef = useRef(null)
  const canvasRef = useRef(null)
  const scaleTextRef = useRef(null)

  /* 等比缩放（contain）：画布固定 1920×1080，按容器宽高取较小比例，
     再算出居中偏移。不封顶 1，容器大于基准时可放大铺满。
     直接写 DOM style / textContent，不走 state —— resize 时零重渲染：
     大屏内部 echarts 实例、CSS 动画都不会被 React 重建或打断。 */
  useLayoutEffect(() => {
    const el = containerRef.current
    if (!el) return undefined
    const recompute = () => {
      const w = el.clientWidth
      const h = el.clientHeight
      if (!w || !h) return
      const s = Math.min(w / FIXED_WIDTH, h / FIXED_HEIGHT)
      const canvas = canvasRef.current
      if (canvas) {
        canvas.style.transform = `translate(${(w - FIXED_WIDTH * s) / 2}px, ${(h - FIXED_HEIGHT * s) / 2}px) scale(${s})`
      }
      if (scaleTextRef.current) {
        scaleTextRef.current.textContent = `${(s * 100).toFixed(0)}%`
      }
    }
    const ro = new ResizeObserver(recompute)
    ro.observe(el)
    window.addEventListener('resize', recompute)
    recompute() // 挂载即算一次：useLayoutEffect 在浏览器绘制前执行，首帧不闪
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', recompute)
    }
    // id 变化可能切换 legacy/done 结构，需重新绑定 observer 到新的包裹节点
  }, [id])

  /* 与浏览器全屏状态保持同步，按 ESC 退出时按钮状态也跟着变 */
  useEffect(() => {
    const onChange = () => setFullscreen(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', onChange)
    return () => document.removeEventListener('fullscreenchange', onChange)
  }, [])

  const item = GALLERY_SCREENS.find((it) => it.id === id)
  const isLegacy = item && item.status === 'legacy'
  const Cmp = SCREEN_COMPONENTS[id]

  const toggleFullscreen = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen?.()
    } else {
      document.documentElement.requestFullscreen?.()
    }
  }

  const handleBack = () => navigate('/data-viz-gallery')

  return (
    <div className={`dvg-shell${fullscreen ? ' fullscreen' : ''}`}>
      <header className="dvg-shell__head">
        <Button type="text" icon={<LeftOutlined />} onClick={handleBack}>
          返回展厅
        </Button>
        <Title level={3} style={{ margin: 0 }}>
          {item?.title || `大屏 ${id}`}
        </Title>
        <Space>
          <Tooltip title={fullscreen ? '退出全屏' : '全屏预览'}>
            <Button icon={fullscreen ? <LockOutlined /> : <FullscreenOutlined />} onClick={toggleFullscreen} />
          </Tooltip>
        </Space>
      </header>

      {isLegacy ? (
        <section className="dvg-shell__legacy">
          <Alert
            message="组件化待续"
            description={
              <span>
                本大屏尚未改写为 React 组件，下方按原页 HTML 还原预览；原资源已归入
                <code className="dvg-code">public/data-viz-gallery/{id}/</code>，后续可按 Screen01 的模板继续组件化。
              </span>
            }
            type="info"
            showIcon
            className="dvg-shell__alert"
          />
          <div className="dvg-shell__canvas-wrap" ref={containerRef}>
            <iframe
              className="dvg-iframe"
              src={`/data-viz-gallery/${id}/index.html`}
              title={`大屏 ${id} 原版预览`}
            />
          </div>
        </section>
      ) : (
        <div className="dvg-shell__canvas-wrap" ref={containerRef}>
          <div
            className="dvg-canvas"
            ref={canvasRef}
            style={{ width: FIXED_WIDTH, height: FIXED_HEIGHT }}
          >
            <Suspense fallback={<div className="dvg-loading">加载大屏组件中…</div>}>
              {Cmp ? <Cmp /> : <div className="dvg-loading">大屏 {id} 尚未组件化</div>}
            </Suspense>
          </div>
        </div>
      )}

      <footer className="dvg-shell__foot">
        <Text type="secondary" style={{ fontSize: '0.8rem' }}>
          画布基准 1920×1080 · 当前缩放：<span ref={scaleTextRef}>100%</span> · {isLegacy ? '原版链接在新窗口打开，保持原样呈现' : 'React 组件版本'}
        </Text>
      </footer>
    </div>
  )
}
