/**
 * DataView.jsx · 一份数据、两个视图（图表 ⇄ 表格 / Excel）
 * ===============================================================
 * 这是「Agent 给数据、用户选看法」的标准答案：
 *
 *   Agent 只下发 **一份数据规格**（categories + series）；
 *   客户端提供两种渲染器：ECharts 图 / 表格（可导出 CSV）。
 *   切换视图是**纯前端行为**，不发消息、不重新请求、不改数据模型。
 *
 * 为什么切换不该回传后端：视图偏好属于端侧状态（同一份结果在手机上看表、
 * 在大屏上看图很常见）。如果每次都回传，Agent 会误以为数据变了，反而多跑一轮。
 *
 * labels 可传入以接项目的 i18n；不传时用中文默认值，保证组件包可独立搬运。
 *
 * 边界：只吃 props.spec / props.views；切换视图是本地状态，不发请求、不改数据模型。
 */
import { useMemo, useState } from 'react'
import { Button, Segmented } from 'antd'
import { DownloadOutlined } from '@ant-design/icons'
import { ChartView } from './ChartView.jsx'
import { DataTable } from './DataTable.jsx'
import { isEmptyChart, toTableModel } from '../protocol/chartSpec.js'
import { exportCsv } from '@/components/Utils/download.js'
import './agent-ui.scss'

const DEFAULT_LABELS = { chart: '图表', table: '表格', export: '导出 CSV', empty: '暂无可视化数据' }

/** 只接受受支持的视图名，其余忽略 */
function normalizeViews(views) {
  const list = (Array.isArray(views) ? views : []).filter((v) => v === 'chart' || v === 'table')
  return list.length > 0 ? list : ['chart', 'table']
}

/**
 * 可切换视图的数据面板。
 * @param {object} props
 * @param {object} props.spec 数据规格（chartType / title / categories / series / unit）
 * @param {Array<string>} [props.views] 允许的视图，默认 ['chart', 'table']
 * @param {number} [props.height=220] 高度 px
 * @param {string} [props.filename] 导出文件名
 * @param {object} [props.labels] 文案覆盖 { chart, table, export, empty }
 * @returns {JSX.Element} 面板
 */
export function DataView({ spec, views, height = 220, filename, labels }) {
  const L = { ...DEFAULT_LABELS, ...(labels || {}) }
  const list = normalizeViews(views)
  const [picked, setPicked] = useState(list[0])
  /* 不用 effect 纠正：views 变了就直接算「当前该用哪个」，避免多余的二次渲染 */
  const active = list.includes(picked) ? picked : list[0]

  const model = useMemo(() => toTableModel(spec, filename), [spec, filename])
  const empty = isEmptyChart(spec)

  const options = list.map((v) => ({ value: v, label: L[v] }))

  return (
    <div className="agentui-dataview">
      <div className="agentui-dataview__bar">
        <span className="agentui-dataview__title">{spec?.title || ''}</span>
        <span className="agentui-dataview__tools">
          {list.length > 1 ? (
            <Segmented size="small" value={active} onChange={setPicked} options={options} />
          ) : null}
          <Button
            size="small"
            type="text"
            icon={<DownloadOutlined />}
            disabled={empty}
            onClick={() => exportCsv({ columns: model.columns, rows: model.rows, filename: model.filename })}
          >
            {L.export}
          </Button>
        </span>
      </div>
      {empty ? (
        <div className="agentui-empty">{L.empty}</div>
      ) : active === 'chart' ? (
        <ChartView spec={spec} height={height} />
      ) : (
        <DataTable
          columns={model.columns}
          rows={model.rows}
          filename={model.filename}
          height={height}
          showExport={false}
          exportLabel={L.export}
        />
      )}
    </div>
  )
}
