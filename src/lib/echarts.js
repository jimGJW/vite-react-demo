/**
 * ECharts 共享入口 —— 全项目唯一的 echarts 注册点（性能优化，2026-10-27）。
 *
 * 背景：此前 Kit 的 useEcharts / Studio 的 useChart / ChatBot 的 LineChart 以及
 * 数据可视化大屏的 23 个 ScreenNN 各自 `import * as echarts from 'echarts'`，
 * 把全部图表类型 + 渲染器打进 vendor-echarts（1.1MB）。改为 `echarts/core`
 * 按需注册后仅包含实际用到的类型。
 *
 * 已注册的能力与用途（新增图表类型前先在这里补，别绕过本文件直接 import 'echarts'）：
 *   折线/柱状/饼/雷达/散点      —— Kit 迷你图与时间轴图、Studio 大屏断轴柱状、
 *                                  ChatBot 卡片折线、EChartsDemo、大屏
 *   地图/仪表盘                  —— 大屏 Screen04/08 的 map + geo，Screen20 的 gauge
 *   Grid/Tooltip/AxisPointer    —— 坐标系与悬浮提示
 *   Title/Legend/DataZoom       —— 演示页标题图例、Kit TimelineChart 缩放
 *   VisualMap/Geo               —— 大屏地图颜色分级与地理坐标系
 *   MarkLine/Graphic/Toolbox    —— 标线、Studio ScanEmpty 自绘 graphic、演示页工具栏
 *   CanvasRenderer              —— 运行时渲染（按需 SVG 可再补）
 *
 * 2026-11-20 补齐大屏所需：MapChart / GaugeChart / GeoComponent /
 * VisualMapComponent，使 23 个 ScreenNN 也统一走本入口，vendor 体积下降。
 */
import * as echarts from 'echarts/core'
import {
  BarChart,
  GaugeChart,
  LineChart,
  MapChart,
  PieChart,
  RadarChart,
  ScatterChart,
} from 'echarts/charts'
import {
  AxisPointerComponent,
  DataZoomComponent,
  GeoComponent,
  GraphicComponent,
  GridComponent,
  LegendComponent,
  MarkLineComponent,
  MarkPointComponent,
  RadarComponent,
  TitleComponent,
  ToolboxComponent,
  TooltipComponent,
  VisualMapComponent,
} from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'

echarts.use([
  BarChart,
  GaugeChart,
  LineChart,
  MapChart,
  PieChart,
  RadarChart,
  ScatterChart,
  AxisPointerComponent,
  DataZoomComponent,
  GeoComponent,
  GraphicComponent,
  GridComponent,
  LegendComponent,
  MarkLineComponent,
  MarkPointComponent,
  RadarComponent,
  TitleComponent,
  ToolboxComponent,
  TooltipComponent,
  VisualMapComponent,
  CanvasRenderer,
])

export default echarts
export { echarts }
