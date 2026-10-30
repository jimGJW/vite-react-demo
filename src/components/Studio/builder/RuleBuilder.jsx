import { useCallback, useMemo, useState } from 'react'
import { Button, Select, Input, InputNumber, Space, Empty } from 'antd'
import { PlusOutlined, DeleteOutlined, FolderAddOutlined } from '@ant-design/icons'
import { useI18n } from '@i18n/index.js'

/**
 * RuleBuilder · 可视化条件编排
 * =====================================================================
 * 移植自存量规则引擎项目里的可视化条件编辑器。原实现最有价值的是这套
 * **「AND/OR 嵌套组 + 叶子条件」递归数据模型**，以及「按字段类型自动切换
 * 可用操作符」的联动逻辑——常用来让非开发同学拼出复杂的筛选 / 路由规则，
 * 而不必手写表达式。
 *
 * 这里做零依赖重写，并把「业务字段枚举」全部外置为 `fields` prop，组件本身
 * 不认识任何具体业务，只负责把一棵树渲染、编辑、回传成结构化 JSON。
 *
 * 数据形态（受控）：
 *   { op: 'AND'|'OR', conditions: [
 *       { field, op, value }  |            // 叶子
 *       { op:'AND'|'OR', conditions:[...] } // 嵌套组
 *   ] }
 *
 * 用法：
 *   <RuleBuilder fields={[{ name:'age', label:'年龄', type:'number' }]} value={tree} onChange={setTree} />
 */

const OPERATORS = {
  number: [
    { value: '>' },
    { value: '>=' },
    { value: '<' },
    { value: '<=' },
    { value: '=' },
    { value: 'between' },
  ],
  string: [
    { value: '=' },
    { value: '!=' },
    { value: 'contains' },
    { value: 'starts' },
  ],
  enum: [
    { value: '=' },
    { value: 'in' },
  ],
  boolean: [{ value: '=' }],
}

const OP_LABEL = {
  '>': 'studio.comp.opGt',
  '>=': 'studio.comp.opGe',
  '<': 'studio.comp.opLt',
  '<=': 'studio.comp.opLe',
  '=': 'studio.comp.opEq',
  between: 'studio.comp.opRange',
  '!=': 'studio.comp.opNe',
  contains: 'studio.comp.opContains',
  starts: 'studio.comp.opStarts',
  in: 'studio.comp.opIn',
}

// 新建一条空白叶子条件（默认字段空、操作符等于、值为空）
const newLeaf = (field) => ({ field: field?.name ?? '', op: '=', value: '' })
const emptyGroup = { op: 'AND', conditions: [newLeaf()] }

// 按字段类型取可用操作符，未知类型回退到字符串
const opsFor = (type) => OPERATORS[type] || OPERATORS.string

/* —— 不可变更新：按 path(下标数组) 找到目标节点并替换 —— */
/**
 * 按 path 定位到目标节点，用 updater 产出新节点（不可变更新，不改动原树）。
 * @param {object} node 当前子树根节点
 * @param {number[]} path 从根到目标的下标路径
 * @param {(node:object)=>object} updater 目标节点的新值生成器
 * @returns {object} 更新后的新子树
 */
function updateAt(node, path, updater) {
  if (path.length === 0) return updater(node)
  const [head, ...rest] = path
  const conditions = node.conditions.map((c, i) =>
    i === head ? updateAt(c, rest, updater) : c,
  )
  return { ...node, conditions }
}
/**
 * 按 path 定位到目标节点并把它从父节点的 conditions 中删掉。
 * @param {object} node 当前子树根节点
 * @param {number[]} path 从根到目标的下标路径
 * @returns {object} 删除后的新子树
 */
function removeAt(node, path) {
  if (path.length === 1) {
    return { ...node, conditions: node.conditions.filter((_, i) => i !== path[0]) }
  }
  const [head, ...rest] = path
  return { ...node, conditions: node.conditions.map((c, i) => (i === head ? removeAt(c, rest) : c)) }
}

/* —— 值编辑器：按字段类型渲染不同输入控件 —— */
/**
 * 值编辑器：按字段类型（boolean / enum / number / 其它）渲染对应的输入控件。
 * @param {{type?:string, options?:string[]}} def 字段定义
 * @param {{value:any}} value 当前叶子节点
 * @param {string} op 当前操作符（enum 的 in、number 的 between 需要特殊控件）
 * @param {(v:any)=>void} onChange 值变化回调
 * @returns {JSX.Element} 输入控件
 */
function ValueEditor({ def, value, op, onChange }) {
  const { t } = useI18n()
  if (!def) return <Input size="small" className="st-rule__value" disabled placeholder={t('studio.comp.selectFieldFirst')} />
  // 写回：仅更新叶子 value 字段
  const set = (v) => onChange({ ...value, value: v })

  if (def.type === 'boolean') {
    return (
      <Select
        size="small"
        className="st-rule__value"
        value={value.value}
        options={[{ value: true, label: t('studio.comp.boolYes') }, { value: false, label: t('studio.comp.boolNo') }]}
        onChange={set}
      />
    )
  }
  if (def.type === 'enum') {
    const opts = (def.options || []).map((o) => ({ value: o, label: o }))
    if (op === 'in') {
      return (
        <Select
          mode="multiple"
          size="small"
          className="st-rule__value"
          value={Array.isArray(value.value) ? value.value : []}
          options={opts}
          onChange={set}
        />
      )
    }
    return (
      <Select size="small" className="st-rule__value" value={value.value} options={opts} onChange={set} />
    )
  }
  if (def.type === 'number') {
    if (op === 'between') {
      const arr = Array.isArray(value.value) ? value.value : ['', '']
      return (
        <Space.Compact className="st-rule__value">
          <InputNumber size="small" value={arr[0]} onChange={(v) => set([v, arr[1]])} />
          <InputNumber size="small" value={arr[1]} onChange={(v) => set([arr[0], v])} />
        </Space.Compact>
      )
    }
    return (
      <InputNumber
        size="small"
        className="st-rule__value"
        value={value.value === '' ? null : value.value}
        onChange={set}
      />
    )
  }
  return (
    <Input
      size="small"
      className="st-rule__value"
      value={value.value}
      placeholder={t('studio.comp.valuePlaceholder')}
      onChange={(e) => set(e.target.value)}
    />
  )
}

/* —— 一条叶子条件：字段 + 操作符 + 值 —— */
/**
 * 一条叶子条件行：字段选择 + 操作符选择 + 值编辑器 + 删除按钮。
 * @param {Array<{name:string,label?:string,type:string}>} fields 可选字段定义
 * @param {{type?:string, options?:string[]}} def 当前选中字段的定义
 * @param {{field:string, op:string, value:any}} value 当前叶子节点
 * @param {(v:object)=>void} onChange 叶子节点变化回调
 * @param {()=>void} onRemove 删除本行的回调
 * @returns {JSX.Element} 条件行
 */
function ConditionRow({ fields, def, value, onChange, onRemove }) {
  const { t } = useI18n()
  const ops = opsFor(def?.type)
  const op = ops.find((o) => o.value === value.op) ? value.op : ops[0].value

  // 切换字段：按新字段类型重置操作符与值
  const handleField = (name) => {
    const next = fields.find((f) => f.name === name)
    onChange({
      field: name,
      op: opsFor(next?.type).map((o) => o.value)[0] || '=',
      value: '',
    })
  }

  return (
    <div className="st-rule__row">
      <Select
        size="small"
        className="st-rule__field"
        value={value.field || undefined}
        placeholder={t('studio.comp.fieldPlaceholder')}
        options={fields.map((f) => ({ value: f.name, label: f.label || f.name }))}
        onChange={handleField}
      />
      <Select
        size="small"
        className="st-rule__op"
        value={op}
        options={ops.map((o) => ({ value: o.value, label: t(OP_LABEL[o.value]) }))}
        onChange={(o) => onChange({ ...value, op: o })}
      />
      <ValueEditor def={def} value={value} op={op} onChange={onChange} />
      <Button size="small" type="text" danger icon={<DeleteOutlined />} onClick={onRemove} />
    </div>
  )
}

/* —— 一个 AND/OR 分组（递归）—— */
/**
 * 一个 AND/OR 分组节点：可递归嵌套子分组与叶子条件。
 * @param {object} node 当前分组节点
 * @param {number[]} path 从根到本节点的下标路径
 * @param {Array} fields 可选字段定义
 * @param {(fn:(root:object)=>object)=>void} onChangeRoot 以「根节点更新函数」形式回传变更
 * @param {()=>void} [onRemove] 删除本组的回调（根节点不传）
 * @param {number} [depth=0] 嵌套深度（用于样式类名，最多展示 3 级）
 * @returns {JSX.Element} 分组节点
 */
function GroupNode({ node, path, fields, onChangeRoot, onRemove, depth = 0 }) {
  const { t } = useI18n()
  // 基于 path 对本组节点做不可变更新
  const updateSelf = useCallback(
    (updater) => onChangeRoot((root) => updateAt(root, path, updater)),
    [onChangeRoot, path],
  )

  // 在本组追加一条空白叶子
  const addLeaf = () =>
    updateSelf((n) => ({ ...n, conditions: [...n.conditions, newLeaf(fields[0])] }))
  // 在本组追加一个空子组
  const addGroup = () =>
    updateSelf((n) => ({ ...n, conditions: [...n.conditions, { op: 'AND', conditions: [newLeaf(fields[0])] }] }))
  // 切换本组的 AND/OR 连接符
  const changeOp = (op) => updateSelf((n) => ({ ...n, op }))

  return (
    <div className={`st-rule__group depth-${Math.min(depth, 3)}`}>
      <div className="st-rule__group-head">
        <Select
          size="small"
          value={node.op}
          onChange={changeOp}
          options={[{ value: 'AND', label: t('studio.comp.opAnd') }, { value: 'OR', label: t('studio.comp.opOr') }]}
          className="st-rule__op-select"
        />
        <Space size={4}>
          <Button size="small" icon={<PlusOutlined />} onClick={addLeaf}>{t('studio.comp.addCondition')}</Button>
          <Button size="small" icon={<FolderAddOutlined />} onClick={addGroup}>{t('studio.comp.addGroup')}</Button>
          {onRemove && (
            <Button size="small" type="text" danger icon={<DeleteOutlined />} onClick={onRemove} />
          )}
        </Space>
      </div>

      <div className="st-rule__group-body">
        {node.conditions.length === 0 && (
          <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description={t('studio.comp.noConditions')} />
        )}
        {node.conditions.map((cond, i) => {
          const childPath = [...path, i]
          if (Array.isArray(cond.conditions)) {
            return (
              <GroupNode
                key={i}
                node={cond}
                path={childPath}
                fields={fields}
                depth={depth + 1}
                onChangeRoot={onChangeRoot}
                onRemove={() => onChangeRoot((root) => removeAt(root, childPath))}
              />
            )
          }
          const def = fields.find((f) => f.name === cond.field)
          return (
            <ConditionRow
              key={i}
              fields={fields}
              def={def}
              value={cond}
              onChange={(v) => onChangeRoot((root) => updateAt(root, childPath, () => v))}
              onRemove={() => onChangeRoot((root) => removeAt(root, childPath))}
            />
          )
        })}
      </div>
    </div>
  )
}

/**
 * 可视化条件编排组件：渲染/编辑「AND/OR 嵌套组 + 叶子条件」树，受控回传结构化 JSON。
 * @param {Array<{name:string, label?:string, type:'number'|'string'|'enum'|'boolean', options?:string[]}>} fields - 可选业务字段定义
 * @param {object} [value] - 受控规则树；不传则内部维护非受控状态
 * @param {Function} [onChange] - 规则树变化回调 (nextTree) => void
 * @param {string} [className=''] - 追加到根节点的类名
 * @returns {JSX.Element} 规则编排器节点
 */
export default function RuleBuilder({ fields = [], value, onChange, className = '' }) {
  const { t } = useI18n()
  const fieldOptions = useMemo(
    () => fields.map((f) => ({ value: f.name, label: f.label || f.name })),
    [fields],
  )
  const [inner, setInner] = useState(value || emptyGroup)
  const current = value ?? inner

  // 统一发出规则树变更：受控时回调 onChange，非受控则更新内部状态
  const emit = useCallback(
    (updater) => {
      const next = typeof updater === 'function' ? updater(current) : updater
      if (value === undefined) setInner(next)
      onChange?.(next)
    },
    [current, value, onChange],
  )

  return (
    <div className={`st-rule ${className}`}>
      <GroupNode node={current} path={[]} fields={fields} onChangeRoot={emit} />
      {fieldOptions.length === 0 && (
        <div className="st-dynform__empty">{t('studio.comp.noFields')}</div>
      )}
    </div>
  )
}
