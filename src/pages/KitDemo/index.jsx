/**
 * KitDemo · 自研 Kit 组件库演示主页
 * ===============================================================
 * 做什么：三个 Tab 分别演示交互类（6）、展示类（9）、表单类（3）Kit 组件，
 * 具体用例在 components/ 下三个 Tab 文件中，组件源码见 src/components/Kit/。
 * 依赖/插件：antd（Tabs/Typography；React 19 需 v5-patch-for-react-19 补丁）、
 * @ant-design/icons 图标。
 */

import { Tabs, Typography } from 'antd'
import { ThunderboltOutlined } from '@ant-design/icons'
import InteractionTab from './components/InteractionTab.jsx'
import DisplayTab from './components/DisplayTab.jsx'
import FormTab from './components/FormTab.jsx'
import { useI18n } from '@i18n/index.js'
import './index.scss'

const { Paragraph, Text } = Typography

/**
 * 演示主页：Hero 说明 + 三个 Kit 组件演示 Tab。
 * @returns {JSX.Element} Kit 组件库演示页
 */
export default function KitDemo() {
  const { t } = useI18n()
  return (
    <div className="kit-demo">
      <div className="kit-demo__hero page-hero">
        <h2>
          <ThunderboltOutlined /> {t('kit.page.title')}
        </h2>
        <Paragraph type="secondary" style={{ marginBottom: 0 }}>
          {t('kit.page.descLead')} <Text code>src/components/Kit/README.md</Text>{' '}
          {t('kit.page.descTail')}
        </Paragraph>
      </div>

      <Tabs
        defaultActiveKey="interaction"
        items={[
          { key: 'interaction', label: t('kit.page.tabInteraction', { count: 6 }), children: <InteractionTab /> },
          { key: 'display', label: t('kit.page.tabDisplay', { count: 9 }), children: <DisplayTab /> },
          { key: 'form', label: t('kit.page.tabForm', { count: 3 }), children: <FormTab /> },
        ]}
      />
    </div>
  )
}
