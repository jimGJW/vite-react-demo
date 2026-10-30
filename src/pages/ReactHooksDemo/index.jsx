/**
 * ReactHooksDemo · React Hooks 教学演示主页
 * ===============================================================
 * 做什么：三个 Tab——Context 综合案例（ContextCase）、核心 API 逐讲（ApiBasics）、
 * 新特性（NewFeatures），配合 TodoProvider/todoContext 的 TodoMVC 演示。
 * 依赖/插件：antd（Tabs；React 19 需 v5-patch-for-react-19 补丁）。
 */

import { Tabs } from 'antd'
import ContextCase from './ContextCase.jsx'
import ApiBasics from './ApiBasics.jsx'
import NewFeatures from './NewFeatures.jsx'
import { useI18n } from '@i18n/index.js'
import './index.scss'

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
  const items = [
    { key: 'case', label: t('hooks.index.tabCase'), children: <ContextCase /> },
    { key: 'basics', label: t('hooks.index.tabBasics'), children: <ApiBasics /> },
    { key: 'features', label: t('hooks.index.tabFeatures'), children: <NewFeatures /> },
  ]

  return (
    <div className="rh-page">
      <header className="rh-page__header page-hero">
        <h1>{t('hooks.index.title')}</h1>
        <p className="rh-page__lead">
          {t('hooks.index.lead')}
        </p>

        <div className="rh-page__apis">
          {CORE_APIS.map((api) => (
            <span key={api.name} className="rh-api-pill">
              <code>{api.name}</code>
              <em>{t(api.descKey)}</em>
            </span>
          ))}
        </div>
      </header>

      <Tabs className="rh-page__tabs" items={items} />
    </div>
  )
}
