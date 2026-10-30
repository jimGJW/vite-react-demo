/**
 * ThemeContext · 主题上下文定义（Context 模式的共享层）
 * ===============================================================
 * 谁在用它：ThemeProvider 提供值；useTheme / ThemeToggle 消费。
 * 改坏影响：全站亮暗主题切换与持久化链路失效。
 * 关键约定：Context 默认值为 null——未包裹 Provider 时 useTheme 据此抛出明确错误。
 * 依赖/插件：react（createContext），零第三方依赖。
 */
import { createContext } from 'react'

/** 可用主题：亮色 / 暗色 / 跟随系统 */
export const THEMES = ['light', 'dark', 'auto']

/** ThemeContext：由 ThemeProvider 提供值，useTheme 消费 */
export const ThemeContext = createContext(null)
