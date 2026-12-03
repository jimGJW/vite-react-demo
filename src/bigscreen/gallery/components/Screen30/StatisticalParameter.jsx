import StackLine from './StackLine'

const PARAMS = [
  { name: '年发电量:', value: '8398.86', unit: '万kWh' },
  { name: '负荷率:', value: '34.33', unit: '万kWh' },
  { name: '月发电量:', value: '288.08', unit: '万kWh' },
  { name: '平均风速:', value: '14.2', unit: 'm/s' },
  { name: '日发电量:', value: '48.62', unit: '万kWh' },
  { name: '最大风速:', value: '19.95', unit: 'm/s' },
  { name: '总功率:', value: '35508.3', unit: '万kWh' },
]

export default function StatisticalParameter() {
  return (
    <div className="s30-statistical">
      <div className="s30-statistical-inner">
        <div className="s30-stat-left">
          <header>
            <span>统计参数</span>
            <span>statistical parameter</span>
          </header>
          <article>
            {PARAMS.map((item) => (
              <li key={item.name}>
                <span>{item.name}</span>
                <span>{item.value}</span>
                <span>{item.unit}</span>
              </li>
            ))}
          </article>
        </div>
        <div className="s30-stat-right">
          <header>
            <span>#1风机</span>
          </header>
          <StackLine />
        </div>
      </div>
    </div>
  )
}
