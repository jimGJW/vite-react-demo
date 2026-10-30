/**
 * NotificationContext · 通知中心上下文定义（Context 模式的共享层）
 * ===============================================================
 * 谁在用它：NotificationProvider 提供值；useNotification / NotificationProvider
 *   内部的 ToastStack 与 NotificationDrawer 消费。
 * 改坏影响：通知弹窗、历史抽屉、未读徽标整条链路失效。
 * 关键约定：Context 默认值为 null——未包裹 Provider 时消费方据此抛出明确错误。
 * 依赖/插件：react（createContext），零第三方依赖。
 */
import { createContext } from 'react'

/** 可用通知类型 */
export const NOTIFY_TYPES = ['info', 'success', 'warning', 'error', 'primary']

/** 默认自动消失时长（毫秒）；0 表示常驻不自动关闭 */
export const DEFAULT_DURATION = 4000

/** NotificationContext：由 NotificationProvider 提供值，useNotification 消费 */
export const NotificationContext = createContext(null)
