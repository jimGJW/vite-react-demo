/**
 * DataInsightPanel.jsx · 自然语言问数场景（纯视图）
 * ===============================================================
 * 指标菜单来自 GET /api/data/metrics，数值 / 趋势 / 结论来自 POST /api/data/query。
 * 前端只把选中的指标名拼成 question 发出去，不自己算数、不编结论。
 */
import { Button, Empty, Segmented, Space, Spin, Tag, Typography } from 'antd'
import { ArrowDownOutlined, ArrowUpOutlined, ReloadOutlined, LineChartOutlined } from '@ant-design/icons'
import { normalizeSeries, sparklinePoints } from './workspaceData.js'

const { Text, Paragraph } = Typography

export default function DataInsightPanel({
  options = [],
  selected = '',
  onSelect,
  data = null,
  loading = false,
  error = '',
  onReload,
  onAsk,
}) {
  const series = normalizeSeries(data?.series)
  const points = sparklinePoints(series.map((item) => item.value))
  const mom = Number(data?.mom_percent)
  const hasMom = Number.isFinite(mom)

  return (
    <div className="workspace-panel">
      <div className="workspace-panel__toolbar">
        {options.length ? (
          <Segmented
            options={options.map((item) => ({ label: item.name, value: item.key }))}
            value={selected || options[0]?.key}
            onChange={(value) => onSelect?.(value)}
          />
        ) : null}
        {onReload ? (
          <Button icon={<ReloadOutlined />} onClick={onReload}>重载指标</Button>
        ) : null}
      </div>

      {error ? <div className="workspace-panel__error">数据查询失败：{error}</div> : null}
      {loading ? <div className="workspace-panel__loading"><Spin tip="查询指标…" /></div> : null}

      {!loading && !data ? (
        <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="选择指标后展示真实数据" />
      ) : null}

      {!loading && data ? (
        <div className="workspace-insight">
          <div className="workspace-insight__headline">
            <div className="workspace-insight__name">
              <LineChartOutlined />
              <Text strong>{data.metric_name || selected}</Text>
              <Text type="secondary">{`数据期：${data.period || '后端未提供'}`}</Text>
            </div>
            <div className="workspace-insight__value">
              <span className="workspace-insight__number">{data.value}</span>
              <span className="workspace-insight__unit">{data.unit || ''}</span>
              {hasMom ? (
                <span className={`workspace-insight__mom ${mom >= 0 ? 'is-up' : 'is-down'}`}>
                  {mom >= 0 ? <ArrowUpOutlined /> : <ArrowDownOutlined />}
                  {`${mom >= 0 ? '+' : ''}${mom}%`}
                </span>
              ) : null}
            </div>
          </div>

          {points ? (
            <div className="workspace-insight__chart">
              <svg viewBox="0 0 320 84" preserveAspectRatio="none" role="img" aria-label={`${data.metric_name || ''}趋势`}>
                <polyline points={points} fill="none" stroke="var(--c-primary, #1677ff)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
                {series.map((item, index) => {
                  const coords = points.split(' ')[index]?.split(',') || []
                  return coords.length
                    ? <circle key={item.label} cx={coords[0]} cy={coords[1]} r="2" fill="var(--c-primary, #1677ff)" />
                    : null
                })}
              </svg>
              <div className="workspace-insight__axis">
                <Text type="secondary">{series[0]?.label}</Text>
                <Text type="secondary">{series[series.length - 1]?.label}</Text>
              </div>
            </div>
          ) : null}

          {data.answer ? (
            <div className="workspace-insight__answer">
              <Paragraph>{data.answer}</Paragraph>
              {onAsk && data.metric_name ? (
                <Button type="link" size="small" onClick={() => onAsk(`${data.metric_name}最近怎么样？`)}>
                  据此追问
                </Button>
              ) : null}
            </div>
          ) : null}

          {data.region_detail ? (
            <div className="workspace-insight__region">
              <Tag color="blue">{data.region_detail.region_name || '区域'}</Tag>
              <Text type="secondary">{JSON.stringify(data.region_detail)}</Text>
            </div>
          ) : null}

          <Space size={6} wrap className="workspace-insight__points">
            {series.slice(-6).map((item) => (
              <Text key={item.label} type="secondary" className="workspace-insight__point">
                {`${item.label}  ${item.value}`}
              </Text>
            ))}
          </Space>
        </div>
      ) : null}
    </div>
  )
}
