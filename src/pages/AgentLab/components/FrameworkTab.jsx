/**
 * FrameworkTab · 框架对比页签
 * ===============================================================
 * 纯展示表格：列出主流 Agent 前端框架的形态 / 语言 / 亮点 / 适用场景，
 * 数据全部来自 ../agentData.js 的 FRAMEWORKS 常量（双语字段）。
 * 取词经 pickText 按当前语言渲染；列定义依赖 t/lang，用 useMemo 缓存避免重建。
 * 依赖/插件：antd（Table/Card）。
 */
import { Card, Table, Typography } from 'antd'
import { memo, useMemo } from 'react'
import { useI18n, pickText } from '@i18n/index.js'
import { FRAMEWORKS } from '../agentData.js'

const { Text } = Typography

/** 框架对比页签：纯展示表，数据来自 agentData（双语取词） */
function FrameworkTab() {
  const { lang, t } = useI18n()

  // 表格列定义（依赖 t/lang，useMemo 缓存避免重建）
  const columns = useMemo(() => [
    { title: t('agent.colName'), dataIndex: 'name', key: 'name', width: 190, render: (v) => <Text strong>{v}</Text> },
    { title: t('agent.colKind'), dataIndex: 'kind', key: 'kind', width: 150, render: (v) => pickText(v, lang) },
    { title: t('agent.colLang'), dataIndex: 'lang', key: 'lang', width: 110, render: (v) => <Text code>{v}</Text> },
    { title: t('agent.colHighlight'), dataIndex: 'highlight', key: 'highlight', render: (v) => pickText(v, lang) },
    { title: t('agent.colScene'), dataIndex: 'scene', key: 'scene', width: 170, render: (v) => pickText(v, lang) },
  ], [t, lang])

  return (
    <Card size="small" className="agent-lab__fw">
      <Table
        size="small"
        pagination={false}
        dataSource={FRAMEWORKS}
        rowKey="id"
        columns={columns}
        scroll={{ x: 640 }}
      />
    </Card>
  )
}

export default memo(FrameworkTab)
