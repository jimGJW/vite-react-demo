/**
 * AntdDemo/index.jsx · antd 组件演示页
 * ===============================================================
 * 展示 antd 表格/表单/步骤条/反馈四大分区（内容抽在 components/antdSections.jsx）。
 * 数据来源：antdSections 的 tableData 与各 Section 组件。
 * 使用方式：路由 /antd（同时是 Compare 分组里「antd 组件库」的对照入口）。
 * 依赖/插件：antd（UI 组件库；React 19 需 v5-patch-for-react-19 补丁，已在 main.jsx 引入）。
 */
import {
  Card, Table, Tabs,
  Button,
  Typography,
} from 'antd'
import {
  
  
} from '@ant-design/icons'
import { useI18n } from '@i18n/index.js'
import './index.scss'

const { Title, Paragraph } = Typography

/* —— 表格数据 —— */

import { tableData, getColumns, StatCards, FormSection, StepsSection, FeedbackSection } from './components/antdSections.jsx'

/**
 * antd 组件演示页组件：四个页签分区展示常用 antd 组件用法。
 * @returns {JSX.Element} 演示页内容
 */
export default function AntdDemo() {
  const { t } = useI18n()
  return (
    <div className="antd-demo-page">
      <Typography className="page-hero">
        <Title level={2}>{t('antd.demo.title')}</Title>
        <Paragraph type="secondary">
          {t('antd.demo.lead')}
        </Paragraph>
      </Typography>

      <div style={{ marginBottom: 16 }}>
        <StatCards />
      </div>

      <Tabs
        defaultActiveKey="table"
        items={[
          { key: 'table', label: t('antd.demo.tabTable'), children: (
            <Card title={t('antd.demo.userListCard')} extra={<Button type="primary" size="small">{t('antd.demo.addBtn')}</Button>}>
              <Table dataSource={tableData} columns={getColumns(t)} pagination={{ pageSize: 5 }} size="middle" />
            </Card>
          )},
          { key: 'form', label: t('antd.demo.tabForm'), children: <FormSection /> },
          { key: 'steps', label: t('antd.demo.tabSteps'), children: <StepsSection /> },
          { key: 'feedback', label: t('antd.demo.tabFeedback'), children: <FeedbackSection /> },
        ]}
      />
    </div>
  )
}
