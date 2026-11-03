/**
 * ReactHooksDemo · React Hooks 教学演示主页
 * ===============================================================
 * 做什么：三个 Tab——Context 综合案例（ContextCase）、核心 API 逐讲（ApiBasics）、
 * 新特性（NewFeatures），配合 TodoProvider/todoContext 的 TodoMVC 演示。
 * 依赖/插件：antd（Tabs；React 19 需 v5-patch-for-react-19 补丁）。
 */

import { Card, Spin, Tabs } from 'antd'
import { lazy, Suspense } from 'react'
import { Reveal } from '@/motion/index.jsx'
import { useI18n } from '@i18n/index.js'
import './index.scss'

/* 三个 Tab 内容各自独立、体积不小，按需懒加载，首屏只进当前 Tab 的代码（资源优化） */
const ContextCase = lazy(() => import('./ContextCase.jsx'))
const ApiBasics = lazy(() => import('./ApiBasics.jsx'))
const NewFeatures = lazy(() => import('./NewFeatures.jsx'))

/** 页头展示的核心 API 清单（name + i18n 说明 key）。 */
const CORE_APIS = [
  { name: 'createContext', descKey: 'hooks.index.coreApis.createContext' },
  { name: 'useContext', descKey: 'hooks.index.coreApis.useContext' },
  { name: 'useMemo', descKey: 'hooks.index.coreApis.useMemo' },
  { name: 'useCallback', descKey: 'hooks.index.coreApis.useCallback' },
]

/**
 * 演示主页：核心 API 标签 + 三 Tab 切换。
 * @returns {JSX.Element} Hooks 演示页
 */
export default function ReactHooksDemo() {
  const { t } = useI18n()
  const fallback = <div style={{ padding: 24, textAlign: 'center' }}><Spin /></div>
  const items = [
    { key: 'case', label: t('hooks.index.tabCase'), children: <Suspense fallback={fallback}><ContextCase /></Suspense> },
    { key: 'basics', label: t('hooks.index.tabBasics'), children: <Suspense fallback={fallback}><ApiBasics /></Suspense> },
    { key: 'features', label: t('hooks.index.tabFeatures'), children: <Suspense fallback={fallback}><NewFeatures /></Suspense> },
  ]

  return (
    <div className="rh-page">
      <Reveal type="fade-up">
        <header className="rh-page__header page-hero">
          <h1>{t('hooks.index.title')}</h1>
          <p className="rh-page__lead">
            {t('hooks.index.lead')}
          </p>

          <div className="rh-page__apis" style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            {CORE_APIS.map((api) => (
              <Card key={api.name} size="small" className="rh-api-card" style={{ width: 220 }}>
                <code className="rh-api-card__code">{api.name}</code>
                <div className="rh-api-card__desc">{t(api.descKey)}</div>
              </Card>
            ))}
          </div>
        </header>
      </Reveal>

      <Reveal type="fade-up" delay={0.08}>
        <Tabs className="rh-page__tabs" items={items} />
      </Reveal>
    </div>
  )
}
