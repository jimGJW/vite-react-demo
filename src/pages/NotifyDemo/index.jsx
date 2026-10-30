/**
 * NotifyDemo · 自研通知系统演示页
 * ===============================================================
 * 做什么：NotificationProvider 上下文 + NotifyDemoInner 演示各类型通知的触发。
 * 关键约定：useNotification 必须在 Provider 内调用，所以页面拆成两层。
 */

import {  NotificationProvider } from '@components/Notification'
import './index.scss'

/** 演示页内容：必须在 Provider 内调用 useNotification，因此拆出内部组件 */

import { NotifyDemoInner } from './components/notifyInner.jsx'

/**
 * 演示页外壳：提供 NotificationProvider 上下文。
 * @returns {JSX.Element} 包在 Provider 里的演示内容
 */
function NotifyDemo() {
  return (
    <NotificationProvider>
      <NotifyDemoInner />
    </NotificationProvider>
  )
}

export default NotifyDemo
