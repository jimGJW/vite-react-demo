/**
 * EChartsDemo · ECharts 图表示例主页
 * ===============================================================
 * 做什么：网格布局展示五张图表卡片（柱/折线/饼/雷达/散点），实现在 echartsParts.jsx。
 * 关键约定：本文件与 echartsParts.jsx 各自做了一次按需 echarts.use（入口与组件层
 * 都能独立工作，注册重复无害）；演示数据为静态/模块级随机，不发请求。
 * 依赖/插件：echarts/core 按需引入（坑：必须 echarts.use 注册用到的图表与组件，
 * 缺注册不报错但图空白）；antd（React 19 需 v5-patch-for-react-19 补丁）。
 */

import * as echarts from 'echarts/core'
import { BarChart, LineChart, PieChart, RadarChart, ScatterChart } from 'echarts/charts'
import {
  TitleComponent, TooltipComponent, GridComponent, LegendComponent,
  RadarComponent, DataZoomComponent, ToolboxComponent, MarkLineComponent,
} from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'
import {  Space, Tag, Typography } from 'antd'
import { useI18n } from '@i18n/index.js'
import './index.scss'

echarts.use([
  BarChart, LineChart, PieChart, RadarChart, ScatterChart,
  TitleComponent, TooltipComponent, GridComponent, LegendComponent,
  RadarComponent, DataZoomComponent, ToolboxComponent, MarkLineComponent,
  CanvasRenderer,
])

const { Title, Paragraph } = Typography

// 散点图演示数据：模块级生成一次，避免在 render 期调用 Math.random（React Compiler 纯度规则禁止）

import {  BarChartCard, LineChartCard, PieChartCard, RadarChartCard, ScatterChartCard } from './components/echartsParts.jsx'

/**
 * 示例主页：标题区 + 五张图表卡片网格，图表实现全部在 echartsParts.jsx。
 * @returns {JSX.Element} ECharts 演示页
 */
export default function EChartsDemo() {
  const { t } = useI18n()
  return (
    <div className="echarts-demo-page">
      <div className="page-hero">
        <Title level={2}>{t('echarts.title')}</Title>
        <Paragraph type="secondary">
          {t('echarts.subtitle')}
        </Paragraph>
        <Space wrap className="echarts-tags">
          <Tag color="blue">Bar</Tag>
          <Tag color="green">Line</Tag>
          <Tag color="orange">Pie</Tag>
          <Tag color="purple">Radar</Tag>
          <Tag color="cyan">Scatter</Tag>
        </Space>
      </div>

      <div className="echarts-grid">
        <BarChartCard />
        <LineChartCard />
        <PieChartCard />
        <RadarChartCard />
        <ScatterChartCard />
      </div>
    </div>
  )
}
