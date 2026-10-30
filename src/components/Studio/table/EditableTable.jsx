import { useState } from 'react'
import { Input, Select, Button, Space } from 'antd'
import { useI18n } from '@i18n/index.js'

/**
 * 行内编辑表格：点击「编辑」整行切换为输入框 / 下拉，保存即写回。
 * 来自某存量后台项目的行内编辑思路，去 redux / antd3 重写。
 */
/**
 * 行内编辑表格组件：整行进入编辑态，可编辑列按类型渲染输入框/下拉，保存/取消以备份行回滚。
 * @param {Array<{key:string, title:ReactNode, editable?:boolean|'select', options?:Array, render?:(value,row)=>ReactNode}>} columns - 列定义，editable 为 'select' 时用下拉
 * @param {Array<object>} data - 初始行数据（组件内部维护可编辑副本）
 * @param {string} [rowKey='id'] - 行唯一键字段名
 * @returns {JSX.Element} 行内编辑表格节点
 */
export default function EditableTable({ columns = [], data = [], rowKey = 'id' }) {
  const { t } = useI18n()
  const [rows, setRows] = useState(() => data.map((r) => ({ ...r })))

  // 更新某行某列的值
  const setCell = (key, col, val) =>
    setRows((rs) => rs.map((r) => (r[rowKey] === key ? { ...r, [col]: val } : r)))

  // 进入编辑态：备份原行，供取消时回滚
  const start = (key) =>
    setRows((rs) => rs.map((r) => (r[rowKey] === key ? { ...r, __editing: true, __backup: { ...r } } : r)))

  // 保存：清除编辑标记与备份
  const save = (key) =>
    setRows((rs) =>
      rs.map((r) => {
        if (r[rowKey] !== key) return r
        const next = { ...r }
        delete next.__editing
        delete next.__backup
        return next
      }),
    )

  // 取消：用备份行覆盖，回滚本次编辑
  const cancel = (key) =>
    setRows((rs) => rs.map((r) => (r[rowKey] === key ? { ...r.__backup } : r)))

  return (
    <table className="st-edittable">
      <thead>
        <tr>
          {columns.map((c) => (
            <th key={c.key}>{c.title}</th>
          ))}
          <th>{t('studio.comp.editActions')}</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r[rowKey]} className={r.__editing ? 'is-editing' : ''}>
            {columns.map((c) => (
              <td key={c.key}>
                {r.__editing && c.editable ? (
                  c.editable === 'select' ? (
                    <Select
                      size="small"
                      style={{ width: '100%' }}
                      value={r[c.key]}
                      options={c.options}
                      onChange={(v) => setCell(r[rowKey], c.key, v)}
                    />
                  ) : (
                    <Input
                      size="small"
                      value={r[c.key]}
                      onChange={(e) => setCell(r[rowKey], c.key, e.target.value)}
                    />
                  )
                ) : c.render ? (
                  c.render(r[c.key], r)
                ) : (
                  r[c.key]
                )}
              </td>
            ))}
            <td>
              {r.__editing ? (
                <Space size={4}>
                  <Button size="small" type="link" onClick={() => save(r[rowKey])}>{t('studio.comp.editSave')}</Button>
                  <Button size="small" type="link" onClick={() => cancel(r[rowKey])}>{t('studio.comp.editCancel')}</Button>
                </Space>
              ) : (
                <Button size="small" type="link" onClick={() => start(r[rowKey])}>{t('studio.comp.editStart')}</Button>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
