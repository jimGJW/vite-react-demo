/**
 * StyleModeContext.jsx · UI 风格模式上下文（antd | vue）
 * ===============================================================
 * 全局切换 Ant Design / VueUI（Element Plus 风格）两套组件库与主色。
 * 数据来源：localStorage（键名 app.styleMode），缺省 antd。
 * 关键约定：mode 变化时同步根节点 data-ui-mode 属性，SCSS 据此切换 CSS 变量。
 * 改坏影响：登录页的风格选择与全站主题切换失效。
 */
import { createContext, useContext, useEffect, useMemo, useState } from 'react'

/**
 * 样式模式上下文：antd | vue
 * - antd 模式：使用 Ant Design 组件 + #1677ff 主色
 * - vue 模式：使用 VueUI 组件（Element Plus 风格）+ #409eff 主色
 * 选择在登录页确定，localStorage 持久化
 */
const StyleModeContext = createContext({ mode: 'antd', toggle: () => {} })
const LS_KEY = 'app.styleMode'

/**
 * 风格模式 Provider：持久化 mode 并同步根节点 data-ui-mode 属性。
 * @param {{children: React.ReactNode}} props 子节点
 * @returns {JSX.Element} StyleModeContext.Provider 包裹的子树
 */
export function StyleModeProvider({ children }) {
  const [mode, setMode] = useState(() => {
    try { return localStorage.getItem(LS_KEY) || 'antd' } catch { return 'antd' }
  })

  useEffect(() => {
    try { localStorage.setItem(LS_KEY, mode) } catch { /* ignore */ }
    // 动态切换根 CSS 变量
    const root = document.documentElement
    if (mode === 'vue') {
      root.setAttribute('data-ui-mode', 'vue')
    } else {
      root.removeAttribute('data-ui-mode')
    }
  }, [mode])

  const value = useMemo(() => ({
    mode,
    isAntd: mode === 'antd',
    isVue: mode === 'vue',
    setMode,
    toggle: () => setMode((m) => (m === 'antd' ? 'vue' : 'antd')),
  }), [mode])

  return (
    <StyleModeContext.Provider value={value}>
      {children}
    </StyleModeContext.Provider>
  )
}

/**
 * 读取风格模式上下文。
 * @returns {{mode: 'antd'|'vue', isAntd: boolean, isVue: boolean, setMode: Function, toggle: Function}} 当前模式、判别标记与切换方法
 */
export function useStyleMode() {
  return useContext(StyleModeContext)
}
