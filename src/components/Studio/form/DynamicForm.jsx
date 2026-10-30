import { useMemo } from 'react'
import { useI18n } from '@i18n/index.js'
import { Form, Input, InputNumber, Select, Switch, DatePicker, Radio, Space } from 'antd'

/**
 * DynamicForm · schema 驱动动态表单
 * =====================================================================
 * 移植自存量低代码/配置中心项目里的「表单设计器产物渲染器」。原实现的价值在于
 * **「一份字段 schema 描述即一份 UI」**——后端配置好字段数组，前端据此自动
 * 生成表单，新增字段无需改代码。这里去掉所有业务字段，只保留通用字段类型与
 * 必填校验，可作为任意「配置表单 / 问卷 / 台账录入」的渲染底座。
 *
 * schema 形态：
 *   [{ name, label, type:'input'|'textarea'|'number'|'select'|'switch'|'date'|'radio',
 *      required?, placeholder?, options?:[{value,label}] }]
 *
 * 用法：
 *   <DynamicForm schema={fields} initialValues={data} onChange={setValues} />
 */

/** 按字段类型映射到对应的 antd 输入控件 */
function renderField(field) {
  switch (field.type) {
    case 'textarea':
      return <Input.TextArea rows={3} placeholder={field.placeholder} />
    case 'number':
      return <InputNumber style={{ width: '100%' }} placeholder={field.placeholder} />
    case 'select':
      return <Select allowClear placeholder={field.placeholder} options={field.options} />
    case 'switch':
      return <Switch />
    case 'date':
      return <DatePicker style={{ width: '100%' }} />
    case 'radio':
      return <Radio.Group options={field.options} />
    case 'input':
    default:
      return <Input placeholder={field.placeholder} />
  }
}

/** 必填字段生成校验规则，非必填返回空数组 */
function buildRules(field, t) {
  if (!field.required) return []
  return [{ required: true, message: t('studio.comp.formRequired', { label: field.label || field.name }) }]
}

/**
 * schema 驱动动态表单：根据字段数组自动生成 antd 表单，支持 7 种通用控件与必填校验。
 * @param {Array<{name:string, label?:string, type:string, required?:boolean, placeholder?:string, options?:Array}>} schema - 字段描述数组
 * @param {object} [initialValues] - 表单初始值
 * @param {Function} [onChange] - 任意字段变化回调 (allValues) => void
 * @param {boolean} [disabled=false] - 是否整体禁用
 * @param {'vertical'|'horizontal'|'inline'} [layout='vertical'] - antd 表单布局
 * @returns {JSX.Element} 动态表单节点
 */
export default function DynamicForm({
  schema = [],
  initialValues,
  onChange,
  disabled = false,
  layout = 'vertical',
}) {
  const { t } = useI18n()
  const [form] = Form.useForm()

  // 由 schema 生成 antd Form.Item 配置（校验规则 / 输入控件 / 值属性名）
  const items = useMemo(
    () =>
      schema.map((field) => ({
        name: field.name,
        label: field.label || field.name,
        rules: buildRules(field, t),
        valuePropName: field.type === 'switch' ? 'checked' : 'value',
        children: renderField(field),
        key: field.name,
      })),
    [schema, t],
  )

  return (
    <Form
      form={form}
      layout={layout}
      disabled={disabled}
      initialValues={initialValues}
      onValuesChange={(_, all) => onChange?.(all)}
      className="st-dynform"
    >
      <Space direction="vertical" size={14} style={{ width: '100%' }}>
        {items.map((it) => (
          <Form.Item key={it.key} name={it.name} label={it.label} rules={it.rules} valuePropName={it.valuePropName}>
            {it.children}
          </Form.Item>
        ))}
        {schema.length === 0 && <div className="st-dynform__empty">{t('studio.comp.formEmptySchema')}</div>}
      </Space>
    </Form>
  )
}
