/**
 * showToast.jsx · 命令式轻提示
 * ===============================================================
 * 在页面顶部弹出一条 2.2s 后自动消失的 Toast，UI 由 QrScannerOverlay 的 Toast 组件提供。
 * 使用方式：showToast('info' | 'warn' | 'error', message)。
 * 关键约定：不挂 React 树，直接 createRoot 独立渲染（命令式调用场景拿不到 Context）。
 * 坑：每次调用都会创建并卸载一个 React root，勿在循环里高频调用。
 * 依赖/插件：react-dom/client（createRoot 命令式渲染）。
 */
import { createRoot } from 'react-dom/client'
import { Toast } from './QrScannerOverlay.jsx'

/**
 * 轻提示：在页面顶部显示一条 2.2s 后自动消失的 Toast。
 * @param {('info'|'warn'|'error')} type
 * @param {string} message
 */
export function showToast(type, message) {
  const host = document.createElement('div')
  document.body.appendChild(host)
  const root = createRoot(host)
  root.render(<Toast type={type} message={message} />)
  setTimeout(() => {
    root.unmount()
    host.remove()
  }, 2200)
}
