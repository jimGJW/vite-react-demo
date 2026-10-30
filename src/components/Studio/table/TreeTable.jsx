import { useMemo, useState } from 'react'
import { Input, Empty } from 'antd'
import { useI18n } from '@i18n/index.js'

/**
 * 树形表格：可逐级展开 / 收起，支持按名称检索。
 * 检索时自动「保留祖先链」——命中子孙的父节点不会被过滤掉，且自动展开。
 * 来自某中台项目的树表格 + 祖先保留搜索思路，去业务化重写。
 */
/**
 * 树形表格组件：逐级展开/收起，检索命中时自动保留祖先链并强制展开。
 * @param {Array<{id:string, name:string, value?:*, children?:Array}>} treeData - 递归树数据
 * @param {boolean} [searchable=true] - 是否显示检索框
 * @param {ReactNode} [valueTitle] - 右列标题，缺省走 i18n
 * @returns {JSX.Element} 树形表格节点
 */
export default function TreeTable({ treeData = [], searchable = true, valueTitle }) {
  const { t } = useI18n()
  const [keyword, setKeyword] = useState('')
  const [collapsed, setCollapsed] = useState(() => new Set())

  // 检索：递归收集命中节点 id（命中子孙的父节点也保留祖先链）
  const matched = useMemo(() => {
    const kw = keyword.trim().toLowerCase()
    if (!kw) return null
    const hitIds = new Set()
    // 递归：自身或子孙命中则计入 hitIds
    const walk = (nodes, ancestors) => {
      let any = false
      for (const n of nodes) {
        const selfHit = n.name.toLowerCase().includes(kw)
        const childHit = walk(n.children || [], [...ancestors, n])
        if (selfHit || childHit) {
          hitIds.add(n.id)
          any = true
        }
      }
      return any
    }
    walk(treeData, [])
    return hitIds
  }, [keyword, treeData])

  // 切换节点展开/收起
  const toggle = (id) =>
    setCollapsed((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })

  // 递归渲染树行：检索时隐藏未命中节点并强制展开命中分支
  const renderRows = (nodes, depth) =>
    nodes.flatMap((n) => {
      if (matched && !matched.has(n.id)) return []
      const isCollapsed = matched ? false : collapsed.has(n.id)
      const hasChildren = n.children && n.children.length
      const row = (
        <div key={n.id} className="st-treetable__row" style={{ paddingLeft: depth * 18 + 8 }}>
          <span
            className={`st-treetable__caret ${hasChildren ? '' : 'is-leaf'}`}
            onClick={() => hasChildren && toggle(n.id)}
          >
            {hasChildren ? (isCollapsed ? '▸' : '▾') : '·'}
          </span>
          <span className="st-treetable__name">{n.name}</span>
          {n.value !== undefined && <span className="st-treetable__value">{n.value}</span>}
        </div>
      )
      const childrenRows =
        hasChildren && !isCollapsed ? renderRows(n.children, depth + 1) : []
      return [row, ...childrenRows]
    })

  const rows = renderRows(treeData, 0)

  return (
    <div className="st-treetable">
      {searchable && (
        <Input.Search
          placeholder={t('studio.comp.treeSearch')}
          allowClear
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          style={{ marginBottom: 8 }}
        />
      )}
      <div className="st-treetable__head">
        <span className="st-treetable__name">{t('studio.comp.treeName')}</span>
        <span className="st-treetable__value">{valueTitle ?? t('studio.comp.treeValue')}</span>
      </div>
      <div className="st-treetable__body">
        {rows.length ? rows : <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description={t('studio.comp.treeNoMatch')} />}
      </div>
    </div>
  )
}
