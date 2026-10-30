/**
 * useTheme · 主题上下文消费 Hook（读取/切换主题）
 * ===============================================================
 * 谁在用它：ThemeToggle 及任何需要感知当前主题的组件。
 * 改坏影响：调用方拿不到主题状态，或缺少 Provider 时不再有明确报错。
 * 关键约定：必须在 <ThemeProvider> 内部调用，否则抛错（Context 默认 null 兜底）。
 * 数据来源：ThemeContext（由 Provider 提供 theme/resolvedTheme/setTheme/themes）。
 * 依赖/插件：react（useContext），零第三方依赖。
 */
import { useContext } from 'react'
import { ThemeContext } from './ThemeContext.js'

/**
 * 读取主题上下文。必须在 `<ThemeProvider>` 内部调用。
 *
 * @returns {import('./ThemeContext.js').ThemeContextValue}
 *   `{ theme, resolvedTheme, setTheme, themes }`
 */
export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) {
    throw new Error('useTheme 必须在 <ThemeProvider> 内部使用')
  }
  return ctx
}
