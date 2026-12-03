/**
 * Screen30 · 大型风力发电机 3D 监控大屏
 * 源：public/data-viz-gallery/30（Vue + three.js）
 * 改写：React 组件 + 轻量 CSS 3D 场景（不引入 three.js / glb 模型）
 * 面板数据与 option 均照抄原 bigsur 组件，3D 部分用 CSS 透视绘制风机与设备监控场景。
 */
import HeaderLogo from './HeaderLogo'
import Histogram from './Histogram'
import AngleGuage from './AngleGuage'
import MonitoringList from './MonitoringList'
import ControlPanel from './ControlPanel'
import StatisticalParameter from './StatisticalParameter'
import Scene3D from './Scene3D'
import './index.scss'

export default function Screen30() {
  return (
    <div className="screen-30">
      <Scene3D />
      <HeaderLogo />
      <Histogram />
      <AngleGuage />
      <MonitoringList />
      <ControlPanel />
      <StatisticalParameter />
    </div>
  )
}
