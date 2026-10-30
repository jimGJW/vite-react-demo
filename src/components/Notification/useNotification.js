/**
 * useNotification · 通知中心消费 Hook（发通知 / 管理历史）
 * ===============================================================
 * 谁在用它：任何需要弹通知的页面与组件。
 * 改坏影响：调用方拿不到通知 API，或缺少 Provider 时不再有明确报错。
 * 关键约定：必须在 <NotificationProvider> 内部调用，否则抛错（Context 默认 null 兜底）。
 * 数据来源：NotificationContext（由 Provider 提供完整上下文值）。
 * 依赖/插件：react（useContext），零第三方依赖。
 */
import { useContext } from 'react'
import { NotificationContext } from './NotificationContext.js'

/**
 * 读取通知上下文。必须在 `<NotificationProvider>` 内部调用。
 *
 * @returns {import('./NotificationProvider.jsx').NotificationContextValue}
 *   `{ notify, success, error, warning, info, remove, removeAll,
 *      toasts, history, unreadCount, markAllRead, markRead, clearHistory }`
 * @throws {Error} 当未包裹在 `<NotificationProvider>` 内时抛出
 */
export function useNotification() {
  const ctx = useContext(NotificationContext)
  if (!ctx) {
    throw new Error('useNotification 必须在 <NotificationProvider> 内部使用')
  }
  return ctx
}
