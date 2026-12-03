import { useState } from 'react'
import ProjectTitle from './ProjectTitle'

const TITLE = {
  order: '03',
  en: 'data monitoring',
  cn: '数据监测',
}

const ROWS = Array.from({ length: 9 }, (_, index) => ({
  key: index,
  name: '偏航系统精准',
  time: '11:17:42',
}))

export default function MonitoringList() {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <div className="s30-monitoring">
      <ProjectTitle options={TITLE} />
      <div className="s30-monitoring-box">
        <ul className="s30-btn-list">
          <li className={activeIndex === 0 ? 'active' : ''} onClick={() => setActiveIndex(0)}>实时数据</li>
          <li className={activeIndex === 1 ? 'active' : ''} onClick={() => setActiveIndex(1)}>故障信息</li>
        </ul>
        <ul className="s30-data-list">
          {ROWS.map((row) => (
            <li key={row.key}>
              <span>{row.name}</span>
              <span>{row.time}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
