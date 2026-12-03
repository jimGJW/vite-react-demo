import { useState } from 'react'

// 原 three3d/TTurebine 的 click labelData：保留全部设备中文/英文与参数数据
const EQUIPMENTS = [
  {
    key: 'pitch',
    cn: '变桨系统',
    en: 'Variable-Pitch System',
    x: '55%',
    y: '30%',
    list: [
      { name: '轴箱1变桨位置', value: '0.03', unit: '' },
      { name: '轴箱2变桨位置', value: '0.01', unit: '' },
      { name: '轴箱3变桨位置', value: '0.02', unit: '' },
    ],
  },
  {
    key: 'axis',
    cn: '主轴',
    en: 'Principal Axis',
    x: '46%',
    y: '49%',
    list: [
      { name: '额定电压', value: '110', unit: 'v' },
      { name: '额定电流', value: '101', unit: 'A' },
      { name: '额定功率', value: '2', unit: 'kw' },
      { name: '功率频率', value: '100', unit: 'Hz' },
    ],
  },
  {
    key: 'gear',
    cn: '齿轮箱',
    en: 'Gear Box',
    x: '61%',
    y: '55%',
    list: [
      { name: '油槽温度', value: '51', unit: '°C' },
      { name: '入口轴温度', value: '41', unit: '°C' },
      { name: '输入轴温度', value: '66', unit: '°C' },
      { name: '输出轴温度', value: '60', unit: '°C' },
    ],
  },
  {
    key: 'air',
    cn: '风冷装置',
    en: 'Air Cooling System',
    x: '39%',
    y: '63%',
    list: [
      { name: '风冷温度', value: '7', unit: '°C' },
      { name: '风冷功率', value: '300', unit: 'kWh' },
      { name: '功率', value: '200', unit: 'kw' },
      { name: '温度', value: '24', unit: '°C' },
    ],
  },
  {
    key: 'oil',
    cn: '油冷装置',
    en: 'oil Cooling System',
    x: '66%',
    y: '68%',
    list: [
      { name: '额定功率', value: '7', unit: 'kw' },
      { name: '油箱容量', value: '300', unit: 'L' },
      { name: '机器油耗', value: '200', unit: 'G/KW.H' },
      { name: '工作时间', value: '24', unit: 'H' },
    ],
  },
  {
    key: 'generator',
    cn: '发电机',
    en: 'Generator',
    x: '51%',
    y: '44%',
    list: [
      { name: '轴承A温度', value: '33', unit: '°C' },
      { name: '轴承B温度', value: '34', unit: '°C' },
      { name: '叶轮转速', value: '8', unit: 'RPM' },
      { name: '转速', value: '1322', unit: 'RPM' },
    ],
  },
]

const NODES = [
  { key: 'wind', text: '14.2', unit: 'm/s', x: '35%', y: '35%' },
  { key: 'power', text: '1601.8', unit: 'kW', x: '64%', y: '40%' },
  { key: 'energy', text: '8398.86', unit: '万kWh', x: '43%', y: '74%' },
]

function Turbine({ variant }) {
  return (
    <div className={`s30-turbine s30-turbine--${variant}`}>
      <div className="s30-turbine-body">
        <div className="s30-tower" />
        <div className="s30-nacelle" />
        <div className="s30-rotor">
          <div className="s30-blade s30-blade--1" />
          <div className="s30-blade s30-blade--2" />
          <div className="s30-blade s30-blade--3" />
          <div className="s30-hub" />
        </div>
      </div>
    </div>
  )
}

export default function Scene3D() {
  const [activeKey, setActiveKey] = useState(null)
  const active = EQUIPMENTS.find((item) => item.key === activeKey)

  return (
    <div className="s30-scene" onClick={() => setActiveKey(null)}>
      <div className="s30-scene-glow" />
      <div className="s30-grid" />
      <div className="s30-horizon" />
      <div className="s30-platform" />
      <div className="s30-scan-line" />

      <Turbine variant="far-left" />
      <Turbine variant="far-right" />
      <Turbine variant="main" />

      {NODES.map((node) => (
        <div className="s30-node" key={node.key} style={{ left: node.x, top: node.y }}>
          <span className="s30-node-dot" />
          <span className="s30-node-text">{node.text} {node.unit}</span>
        </div>
      ))}

      {EQUIPMENTS.map((item) => (
        <button
          type="button"
          key={item.key}
          className={`s30-marker${activeKey === item.key ? ' active' : ''}`}
          style={{ left: item.x, top: item.y }}
          onClick={(event) => {
            event.stopPropagation()
            setActiveKey(item.key)
          }}
          title={item.cn}
        >
          <span className="s30-marker-ring" />
          <span className="s30-marker-core" />
          <span className="s30-marker-name">{item.cn}</span>
        </button>
      ))}

      {active && (
        <div className="s30-equip-card" onClick={(event) => event.stopPropagation()}>
          <header>
            <div className="s30-cn">{active.cn}</div>
            <span className="s30-en">{active.en}</span>
          </header>
          <ul>
            {active.list.map((row) => (
              <li key={row.name}>
                <span>{row.name}:</span>
                <span>{row.value}</span>
                <span>{row.unit}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="s30-scene-vignette" />
    </div>
  )
}
