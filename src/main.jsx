/**
 * main.jsx · 应用启动入口
 * ===============================================================
 * 挂载 React 根节点，并按固定顺序装配最外层 Provider：
 * I18nProvider（语言，须最先保证文案可用）> BrowserRouter（路由）>
 * BootSplash（启动屏）> AuthProvider（登录态）> StyleModeProvider（UI 风格）> App。
 * 顺序有讲究：下层 Provider 的消费方都在 App 之内，调换层级会导致取不到上下文。
 * 依赖/插件：@ant-design/v5-patch-for-react-19 —— React 19 下使用 antd v5 的必需补丁，
 * 必须先于任何 antd 组件导入，缺失会导致 antd 兼容性告警与交互异常。
 */
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@ant-design/v5-patch-for-react-19'
import { AuthProvider } from './contexts/AuthProvider.jsx'
import { StyleModeProvider } from './contexts/StyleModeContext.jsx'
import I18nProvider from './i18n/I18nProvider.jsx'
import BootSplash from './components/BootSplash/index.jsx'
import './index.scss'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <I18nProvider>
      <BrowserRouter>
        <BootSplash>
          <AuthProvider>
            <StyleModeProvider>
              <App />
            </StyleModeProvider>
          </AuthProvider>
        </BootSplash>
      </BrowserRouter>
    </I18nProvider>
  </StrictMode>,
)
