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
import { ConfigProvider } from 'antd'
import '@ant-design/v5-patch-for-react-19'
import { AuthProvider } from './contexts/AuthProvider.jsx'
import { StyleModeProvider } from './contexts/StyleModeContext.jsx'
import I18nProvider from './i18n/I18nProvider.jsx'
import BootSplash from './components/BootSplash/index.jsx'
import { bootstrapRuntime } from '@/features/agent-ui/shared/bootstrap.js'
import './index.scss'
import App from './App.jsx'

/* 挂载前完成运行时装配：接上模拟后端 + 注入首屏目录数据。
   真实产品里前者由真服务承担、后者由 SSR 模板完成（window.__CATALOG__）；
   之后各演示页的 useCatalog() 会再发一次真接口请求 revalidate。 */
bootstrapRuntime()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <I18nProvider>
      <BrowserRouter>
        <BootSplash>
          <AuthProvider>
            <StyleModeProvider>
              {/* 全局 antd 主题：把「现代精致风」的更宽松圆角 + 略高控件 + 主色下放到 antd 原生组件
                  （CSS 覆盖改不到 antd 计算出的 token 圆角，故这里集中设一次；局部页面自己的
                  ConfigProvider，如 /ocean 的深色算法，会按子树覆盖，互不影响） */}
              <ConfigProvider
                theme={{
                  token: {
                    colorPrimary: '#1677ff',
                    fontSize: 14,
                    borderRadius: 8,
                    borderRadiusLG: 12,
                    borderRadiusSM: 6,
                    controlHeight: 34,
                    colorBgContainer: '#ffffff',
                  },
                }}
              >
                <App />
              </ConfigProvider>
            </StyleModeProvider>
          </AuthProvider>
        </BootSplash>
      </BrowserRouter>
    </I18nProvider>
  </StrictMode>,
)
