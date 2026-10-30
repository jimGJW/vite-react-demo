/**
 * ThemeDemo · 主题系统演示页
 * ===============================================================
 * 做什么：主题切换、当前上下文值展示、用法代码块、三种模式说明与色板预览。
 * 关键约定：本页自带独立 ThemeProvider（defaultTheme="auto"，随系统
 * prefers-color-scheme），主题落在 <html data-theme> 上。
 * 依赖/插件：@components/ThemeProvider 自研主题上下文。
 */

import { ThemeProvider, ThemeToggle, useTheme } from '@components/ThemeProvider'
import { useI18n } from '@i18n/index.js'
import './index.scss'

/** 读取并展示当前主题上下文值 */
function ThemeState() {
  const { t } = useI18n()
  const { theme, resolvedTheme, themes } = useTheme()
  return (
    <div className="theme-state">
      <div className="theme-state-row">
        <span>{t('theme.stateCurrent')}</span>
        <code>{theme}</code>
      </div>
      <div className="theme-state-row">
        <span>{t('theme.stateResolved')}</span>
        <code>{resolvedTheme}</code>
      </div>
      <div className="theme-state-row">
        <span>{t('theme.stateOptions')}</span>
        <code>{themes.join(' / ')}</code>
      </div>
    </div>
  )
}

/**
 * 演示主页：切换 + 状态 + 文档 + 色板。
 * @returns {JSX.Element} 主题演示页
 */
function ThemeDemo() {
  const { t } = useI18n()
  return (
    <ThemeProvider defaultTheme="auto">
      <div className="page-card theme-demo">
        <h1>{t('theme.title')}</h1>
        <p>
          {t('theme.intro1')}<strong>{t('theme.modes')}</strong>{t('theme.intro2')}<code>&lt;html&gt;</code>{t('theme.intro3')}<code>data-theme</code>{t('theme.intro4')}<code>auto</code>{t('theme.intro5')}<code>prefers-color-scheme</code>{t('theme.intro6')}
        </p>

        <h2>{t('theme.tryTitle')}</h2>
        <div className="theme-demo-actions">
          <ThemeToggle />
        </div>
        <ThemeState />

        <h2>{t('theme.usageTitle')}</h2>
        <pre className="theme-code">{`// 1. 在应用根部包裹 Provider
import { ThemeProvider } from './components/ThemeProvider'

<ThemeProvider defaultTheme="auto">
  <App />
</ThemeProvider>

// 2. 任意子组件读取 / 切换
import { useTheme, ThemeToggle } from './components/ThemeProvider'

const { theme, resolvedTheme, setTheme, themes } = useTheme()`}</pre>

        <h2>{t('theme.threeTitle')}</h2>
        <ul>
          <li>
            <strong>{t('theme.lightName')}</strong>{t('theme.lightDesc')}
          </li>
          <li>
            <strong>{t('theme.darkName')}</strong>{t('theme.darkDesc')}
          </li>
          <li>
            <strong>{t('theme.autoName')}</strong>{t('theme.autoDesc')}
          </li>
        </ul>

        <h2>{t('theme.previewTitle')}</h2>
        <div className="theme-samples">
          <div className="theme-sample theme-sample--primary">{t('theme.primary')}</div>
          <div className="theme-sample theme-sample--success">{t('theme.success')}</div>
          <div className="theme-sample theme-sample--warning">{t('theme.warning')}</div>
          <div className="theme-sample theme-sample--danger">{t('theme.danger')}</div>
        </div>
      </div>
    </ThemeProvider>
  )
}

export default ThemeDemo
