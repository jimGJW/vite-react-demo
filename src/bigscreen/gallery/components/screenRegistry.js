/**
 * screenRegistry · 大屏组件注册表（唯一真源）
 * ===================================================================
 * 30 款已组件化大屏的 lazy 映射集中在此，供三处消费：
 *   1. ScreenShell        —— /data-viz-gallery/:id 详情页
 *   2. 编辑器 CanvasItem   —— 画布内嵌渲染
 *   3. 预览页 PreviewItem  —— 只读渲染
 *
 * 新增/移除组件化大屏只改这里 + galleryData.js 的 status，别在三处各写一份。
 * lazy 按需加载：进入某个大屏才拉取对应 chunk，不拖累首屏。
 */
import { lazy } from 'react'

export const SCREEN_COMPONENTS = {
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
  '12': lazy(() => import('./Screen12/index.jsx')),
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
  '29': lazy(() => import('./Screen29/index.jsx')),
  '30': lazy(() => import('./Screen30/index.jsx')),
}

/**
 * 判断某个大屏能否用 React 组件渲染（status==='done' 且注册表里有对应组件）。
 * 单一判定来源：编辑器/预览/详情页都走这里，避免各写一份 screenId==='01' 的过时逻辑。
 */
export function hasScreenComponent(screenId) {
  return Boolean(SCREEN_COMPONENTS[screenId])
}
