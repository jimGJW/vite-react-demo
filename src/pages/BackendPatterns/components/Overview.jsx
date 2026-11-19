/**
 * Overview.jsx · 六范式全景对照表（通用表，零业务字段）
 * 表头 / 行数据全部来自 catalog.columns 与 catalog.patterns；
 * 本组件只按 key 取值，不认识「类型契约」「BFF」等任何模式名。
 */
import { Table, Tag, Typography } from 'antd'
import { useMemo } from 'react'
import { useI18n, pickText } from '@i18n/index.js'

const { Paragraph } = Typography
const TONE = { blue: 'blue', purple: 'purple', orange: 'orange', green: 'green', cyan: 'cyan', gold: 'gold' }

/**
 * @param {object} props
 * @param {Array} props.patterns 后端下发的模式列表
 * @param {Array} props.columns 后端下发的列定义
 * @param {object} props.stats 后端派生的统计
 */
export default function Overview({ patterns = [], columns = [], stats = {} }) {
  const { lang } = useI18n()
  const dataSource = useMemo(
    () => patterns.map((p) => ({ key: p.id, ...p })),
    [patterns],
  )
  const tableColumns = useMemo(() => [
    ...columns.map((c) => ({
      title: pickText(c.label, lang),
      dataIndex: c.key,
      key: c.key,
      width: c.key === 'name' ? 150 : c.key === 'origin' ? 170 : undefined,
      render: (value, record) => (c.key === 'name'
        ? <Tag color={TONE[record.tone] || 'default'}>{pickText(value, lang)}</Tag>
        : pickText(value, lang)),
    })),
  ], [columns, lang])

  return (
    <div className="bp-overview">
      <Paragraph type="secondary" style={{ marginBottom: 12 }}>
        {`${stats.patterns ?? patterns.length} 种范式 · ${stats.dimensions ?? 0} 个分析维度 · ${stats.demos ?? 0} 个可运行 demo · 框架对照样本 ${stats.frameworks ?? 0} 款`}
      </Paragraph>
      <Table
        size="small"
        className="bp-overview__table"
        pagination={false}
        dataSource={dataSource}
        columns={tableColumns}
        scroll={{ x: 980 }}
      />
    </div>
  )
}
