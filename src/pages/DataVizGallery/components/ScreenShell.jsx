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
 * 依赖：react-router-dom useParams/useNavigate
 */
import { useState, useEffect, useRef, Suspense, lazy } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Button, Space, Typography, Tooltip, Alert } from 'antd'
import { LeftOutlined, FullscreenOutlined, LockOutlined } from '@ant-design/icons'
import './ScreenShell.scss'
import { GALLERY_SCREENS } from '../galleryData.js'

const { Title, Text } = Typography

const FIXED_WIDTH = 1920
const FIXED_HEIGHT = 1080

/* 已组件化的大屏组件映射（按需加载，避免首屏一次性打包 25 个大屏） */
const SCREEN_COMPONENTS = {
  '01': lazy(() => import('./Screen01/index.jsx')),
  '02': lazy(() => import('./Screen02/index.jsx')),
  '03': lazy(() => import('./Screen03/index.jsx')),
  '04': lazy(() => import('./Screen04/index.jsx')),
  '05': lazy(() => import('./Screen05/index.jsx')),
  '06': lazy(() => import('./Screen06/index.jsx')),
  '07': lazy(() => import('./Screen07/index.jsx')),
  '08': lazy(() => import('./Screen08/index.jsx')),
  '09': lazy(() => import('./Screen09/index.jsx')),
  '10': lazy(() => import('./Screen10/index.jsx')),
  '11': lazy(() => import('./Screen11/index.jsx')),
  '13': lazy(() => import('./Screen13/index.jsx')),
  '14': lazy(() => import('./Screen14/index.jsx')),
  '15': lazy(() => import('./Screen15/index.jsx')),
  '16': lazy(() => import('./Screen16/index.jsx')),
  '17': lazy(() => import('./Screen17/index.jsx')),
  '18': lazy(() => import('./Screen18/index.jsx')),
  '19': lazy(() => import('./Screen19/index.jsx')),
  '20': lazy(() => import('./Screen20/index.jsx')),
  '21': lazy(() => import('./Screen21/index.jsx')),
  '22': lazy(() => import('./Screen22/index.jsx')),
  '23': lazy(() => import('./Screen23/index.jsx')),
  '24': lazy(() => import('./Screen24/index.jsx')),
  '25': lazy(() => import('./Screen25/index.jsx')),
  '26': lazy(() => import('./Screen26/index.jsx')),
  '27': lazy(() => import('./Screen27/index.jsx')),
  '28': lazy(() => import('./Screen28/index.jsx')),
}

export default function ScreenShell() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [fullscreen, setFullscreen] = useState(false)
  const [scale, setScale] = useState(1)
  const [canvasStyle, setCanvasStyle] = useState({
    width: FIXED_WIDTH,
    height: FIXED_HEIGHT,
    transform: 'translate(0px, 0px) scale(1)',
  })
  const containerRef = useRef(null)

  /* 等比缩放（contain）：画布固定 1920×1080，按容器宽高取较小比例，
     再算出居中偏移。不封顶 1，容器大于基准时可放大铺满。 */
  useEffect(() => {
    const el = containerRef.current
    if (!el) return undefined
    const recompute = () => {
      const w = el.clientWidth
      const h = el.clientHeight
      if (!w || !h) return
      const s = Math.min(w / FIXED_WIDTH, h / FIXED_HEIGHT)
      setScale(s)
      setCanvasStyle({
        width: FIXED_WIDTH,
        height: FIXED_HEIGHT,
        transform: `translate(${(w - FIXED_WIDTH * s) / 2}px, ${(h - FIXED_HEIGHT * s) / 2}px) scale(${s})`,
      })
    }
    const ro = new ResizeObserver(recompute)
    ro.observe(el)
    window.addEventListener('resize', recompute)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', recompute)
    }
  }, [])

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
          <div className="dvg-canvas" style={canvasStyle}>
            <Suspense fallback={<div className="dvg-loading">加载大屏组件中…</div>}>
              {Cmp ? <Cmp /> : <div className="dvg-loading">大屏 {id} 尚未组件化</div>}
            </Suspense>
          </div>
        </div>
      )}

      <footer className="dvg-shell__foot">
        <Text type="secondary" style={{ fontSize: '0.8rem' }}>
          画布基准 1920×1080 · 当前缩放：{(scale * 100).toFixed(0)}% · {isLegacy ? '原版链接在新窗口打开，保持原样呈现' : 'React 组件版本'}
        </Text>
      </footer>
    </div>
  )
}
