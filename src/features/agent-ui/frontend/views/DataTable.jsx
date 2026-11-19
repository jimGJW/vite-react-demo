/**
 * DataTable.jsx · 数据表视图（可导出 CSV，Excel 直接打开）
 * ===============================================================
 * 表格与图表吃同一份 { columns, rows }：图表给「趋势」，表格给「精度」，
 * 两者之间的切换只是换一个渲染器，数据不需要重新请求。
 *
 * 导出走 Utils 的 exportCsv：它写了 UTF-8 BOM，Excel 双击打开中文不乱码。
 *
 * 边界：只吃 props.columns / props.rows；不取数、不算数、不认识协议。
 */
import { Button, Table } from 'antd'
import { DownloadOutlined } from '@ant-design/icons'
import { exportCsv } from '@/components/Utils/download.js'
import './agent-ui.scss'

/**
 * 数据表。
 * @param {object} props
 * @param {Array<{key: string, title: string}>} props.columns 列定义
 * @param {Array<object>} props.rows 行数据
 * @param {number} [props.height=220] 滚动区高度 px
 * @param {string} [props.filename='dataset.csv'] 导出文件名
 * @param {string} [props.exportLabel='导出 CSV'] 导出按钮文案
 * @param {boolean} [props.showExport=true] 是否显示导出按钮
 * @returns {JSX.Element} 表格
 */
export function DataTable({
  columns = [], rows = [], height = 220, filename = 'dataset.csv', exportLabel = '导出 CSV', showExport = true,
}) {
  const tableColumns = columns.map((c) => ({
    key: c.key,
    dataIndex: c.key,
    title: c.title,
    ellipsis: true,
    width: c.width,
  }))

  const handleExport = () => {
    exportCsv({
      columns: columns.map((c) => ({ key: c.key, title: c.title })),
      rows,
      filename,
    })
  }

  return (
    <div className="agentui-table">
      <Table
        size="small"
        rowKey={(row) => row.key ?? JSON.stringify(row)}
        columns={tableColumns}
        dataSource={rows}
        pagination={false}
        scroll={{ y: height }}
      />
      {showExport ? (
        <div className="agentui-table__foot">
          <Button size="small" type="text" icon={<DownloadOutlined />} onClick={handleExport}>
            {exportLabel}
          </Button>
        </div>
      ) : null}
    </div>
  )
}
