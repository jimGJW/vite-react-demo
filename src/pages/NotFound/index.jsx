/**
 * NotFound · 404 页
 * ===============================================================
 * 做什么：路由未命中的兜底页——浮动 404 数字 + 返回首页按钮。
 * 依赖/插件：react-router-dom（useNavigate 跳转）、antd（React 19 需
 * v5-patch-for-react-19 补丁）、PageShell 布局。
 */

import { Button } from 'antd'
import { useNavigate } from 'react-router-dom'
import { Page } from '@components/PageShell/index.jsx'
import { useI18n } from '@i18n/index.js'
import './index.scss'

/**
 * 404 兜底页：提示 + 返回首页按钮。
 * @returns {JSX.Element} 404 页
 */
function NotFound() {
  const { t } = useI18n()
  const navigate = useNavigate()

  return (
    <Page className="nf" aurora gap="lg">
      <div className="nf-card page-card">
        <div className="nf-code m-float" aria-hidden="true">
          404
        </div>
        <h1 className="nf-title">{t('notFound.title')}</h1>
        <p className="nf-desc">{t('notFound.desc')}</p>
        <Button type="primary" size="large" onClick={() => navigate('/')}>
          {t('notFound.back')}
        </Button>
      </div>
    </Page>
  )
}

export default NotFound
