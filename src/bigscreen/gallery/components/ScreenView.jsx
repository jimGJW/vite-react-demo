/**
 * ScreenView · 通用大屏渲染器
 * ===================================================================
 * 按 status 自动选择渲染方式，并把 1920×1080 的固定画布等比缩放（contain）
 * 铺满任意容器 —— 供编辑器的可变尺寸 CanvasItem 与只读预览页共用。
 *
 * 关键约定（与 ScreenShell 一致）：
 *   - done   → React 组件（screenRegistry），不走 iframe；固定画布 + transform scale
 *   - legacy → 原页 iframe 铺满（30 屏已全部组件化，此分支仅作历史兼容保留）
 *   - 缩放只写 DOM style，不 setState：容器尺寸变化时零重渲染，
 *     避免编辑器拖动 item 改变尺寸时整棵大屏组件树重建、echarts 抖动
 *   - 一文件只导出组件（遵循 react-hooks v7 规则）
 */
import { Suspense, memo, useLayoutEffect, useRef } from 'react'
import { GALLERY_SCREENS } from '../galleryData.js'
import { SCREEN_COMPONENTS, hasScreenComponent } from './screenRegistry.js'
import './ScreenView.scss'

const FIXED_W = 1920
const FIXED_H = 1080

function ScreenView({ screenId, className = '' }) {
  const wrapRef = useRef(null)
  const canvasRef = useRef(null)

  const item = GALLERY_SCREENS.find((it) => it.id === screenId)
  const done = item?.status === 'done' && hasScreenComponent(screenId)
  const Cmp = SCREEN_COMPONENTS[screenId]

  useLayoutEffect(() => {
    if (!done) return undefined
    const el = wrapRef.current
    const canvas = canvasRef.current
    if (!el || !canvas) return undefined
    const fit = () => {
      const w = el.clientWidth
      const h = el.clientHeight
      if (!w || !h) return
      const s = Math.min(w / FIXED_W, h / FIXED_H)
      canvas.style.transform = `translate(${(w - FIXED_W * s) / 2}px, ${(h - FIXED_H * s) / 2}px) scale(${s})`
    }
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    fit() // 绘制前先算一次，首帧不闪
    return () => ro.disconnect()
  }, [screenId, done])

  return (
    <div ref={wrapRef} className={`screen-view ${className}`}>
      {done ? (
        <div
          ref={canvasRef}
          className="screen-view__canvas"
          style={{ width: FIXED_W, height: FIXED_H }}
        >
          <Suspense fallback={<div className="screen-view__loading">加载大屏组件中…</div>}>
            {Cmp ? <Cmp /> : <div className="screen-view__loading">大屏 {screenId} 组件缺失</div>}
          </Suspense>
        </div>
      ) : (
        <iframe
          className="screen-view__iframe"
          src={`/data-viz-gallery/${screenId}/index.html`}
          title={`大屏 ${screenId} 原版预览`}
          allowFullScreen
        />
      )}
    </div>
  )
}

// memo：编辑器拖拽 item 时其 props(screenId) 不变，避免内部大屏组件树重建
export default memo(ScreenView)
