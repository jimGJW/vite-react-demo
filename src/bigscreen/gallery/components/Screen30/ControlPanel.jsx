import ProjectTitle from './ProjectTitle'

const TITLE = {
  order: '04',
  en: 'Generation parameters',
  cn: '发电参数',
}

const DATA_LIST = [
  { cn: '总发电量', value: 38419.41, unit: 'MWh' },
  { cn: '有功功率', value: 1601.8, unit: 'kW' },
  { cn: '无功功率', value: 1049.09, unit: 'kVar' },
  { cn: '功率因数', value: 6.05, unit: ' ' },
  { cn: '日累计发电量', value: 1682.82, unit: 'MWh' },
  { cn: '总消耗电量', value: 876.19, unit: 'KWh' },
]

export default function ControlPanel() {
  return (
    <div className="s30-control">
      <ProjectTitle options={TITLE} />
      {DATA_LIST.map((data) => (
        <div className="s30-control-row" key={data.cn}>
          <span className="s30-name">{data.cn}:</span>
          <div>
            <span className="s30-number-value">{data.value}</span>
            <span className="s30-unit">{data.unit}</span>
          </div>
        </div>
      ))}
    </div>
  )
}
