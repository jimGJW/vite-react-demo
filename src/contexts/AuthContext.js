/**
 * AuthContext.js · 登录态上下文定义
 * ===============================================================
 * 只存放 AuthContext 与 STORAGE_KEY 两个常量；供值方在 AuthProvider.jsx，
 * 消费入口在 useAuth.js —— 三文件固定搭配，拆开定义是为了避免循环依赖。
 * 会话结构：{ name, loginAt }，序列化后存 localStorage（键名见 STORAGE_KEY）。
 */
import { createContext } from 'react'

/** localStorage 存储键 */
export const STORAGE_KEY = 'starfleet.session'

/** AuthContext：由 AuthProvider 提供值，useAuth 消费 */
export const AuthContext = createContext(null)
