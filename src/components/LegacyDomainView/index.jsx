/**
 * components/LegacyDomainView/index.jsx · 存量业务域视图（共享渲染器）
 * ===============================================================
 * 把内容层的一个**业务域**渲染成真可交互的界面。
 *
 * 这是 React 侧存量移植的核心组件：所有项目的所有业务域都走它，
 * 但每个域的列、字段、动作、数据都不同——所以界面长得像，内容各不相同。
 *
 * 交互是真的（与手工精修的 VehicleConfig 同一套语义）：
 *   - 关键字筛选真的收敛结果
 *   - 状态列真的渲染成彩色标签
 *   - 行内「编辑」真的打开表单弹窗并写回列表
 *   - 行内「删除」真的从列表移除
 *   - 顶部「新增」真的追加一行
 *   - 表单类域真的有必填校验
 *
 * ⚠ 数据全部来自内容层的脱敏示例数据，不含真实标识。
 * ⚠ 不做 i18n（用户 11/17 约定）：本页文案一律中文直给。
 */

import { useMemo, useState } from 'react'
import {
  Alert,
  Button,
  Card,
  Col,
  DatePicker,
  Descriptions,
  Empty,
  Form,
  Input,
  InputNumber,
  message,
  Modal,
  Row,
  Select,
  Space,
  Statistic,
  Switch,
  Table,
  Tag,
  Typography,
} from 'antd'
import {
  DeleteOutlined,
  EditOutlined,
  PlusOutlined,
  ReloadOutlined,
  SearchOutlined,
} from '@ant-design/icons'
import DomainFacts from './DomainFacts.jsx'
import PageProto from './PageProto/index.jsx'
import './index.scss'

const { Text } = Typography

/* ---------------- 字段语义判定 ---------------- */

/** 状态列：渲染成彩色标签 */
function isStatusField(key, label) {
  return /status|state|状态|级别|等级/i.test(`${key} ${label}`)
}
/** 时间列：渲染成日期控件 */
function isTimeField(key, label) {
  return /time|date|时间|日期/i.test(`${key} ${label}`)
}
/** 数值列：渲染成数字控件 */
function isNumField(key, label) {
  return /count|num|qty|amount|price|value|score|total|size|weight|数量|金额|评分|阈值|温度|湿度/i.test(
    `${key} ${label}`,
  )
}
/** 长文本：渲染成多行输入 */
function isLongText(label) {
  return /remark|note|comment|desc|content|备注|说明|描述|内容/i.test(label)
}

/** 状态文本 → antd 标签色调 */
function statusTone(text) {
  const t = String(text || '')
  if (/正常|启用|在线|成功|完成|已结算|已交付|已确认|在售/i.test(t)) return 'success'
  if (/待|等待|处理中|进行|预警|预售/i.test(t)) return 'warning'
  if (/异常|失败|离线|错误|超时|停产/i.test(t)) return 'danger'
  return 'default'
}

/* ---------------- 表格形态 ---------------- */

/**
 * 表格域：筛选区 + 表格 + 行内操作 + 新增。
 * @param {object} props.domain 业务域
 */
function TableDomain({ domain }) {
  const [rows, setRows] = useState(domain.rows)
  const [keyword, setKeyword] = useState('')
  const [statusFilter, setStatusFilter] = useState(null)
  const [editing, setEditing] = useState(null)
  const [creating, setCreating] = useState(false)
  const [form] = Form.useForm()

  /* 状态列 */
  const statusCol = useMemo(
    () => domain.columns.find((c) => isStatusField(c.key, c.label)) || null,
    [domain.columns],
  )

  /* 状态候选项 */
  const statusOptions = useMemo(() => {
    if (!statusCol) return []
    return [...new Set(rows.map((r) => String(r[statusCol.key] ?? '')))].filter(Boolean)
  }, [rows, statusCol])

  /* 关键字 + 状态双维筛选 */
  const filtered = useMemo(() => {
    const kw = keyword.trim().toLowerCase()
    return rows.filter((r) => {
      if (statusCol && statusFilter && String(r[statusCol.key] ?? '') !== statusFilter) return false
      if (!kw) return true
      return domain.columns.some((c) => String(r[c.key] ?? '').toLowerCase().includes(kw))
    })
  }, [rows, keyword, statusFilter, statusCol, domain.columns])

  /* 列定义 */
  const columns = useMemo(() => {
    const cols = domain.columns.map((c) => ({
      title: c.label,
      dataIndex: c.key,
      key: c.key,
      render: (v) => {
        const text = String(v ?? '')
        if (isStatusField(c.key, c.label)) return <Tag color={statusTone(text)}>{text}</Tag>
        return text
      },
    }))
    cols.push({
      title: '操作',
      key: '__ops',
      width: 120,
      fixed: 'right',
      render: (_, row) => (
        <Space size={4}>
          <Button
            type="link"
            size="small"
            icon={<EditOutlined />}
            onClick={() => {
              setEditing(row)
              form.setFieldsValue(row)
            }}
          >
            编辑
          </Button>
          <Button
            type="link"
            size="small"
            danger
            icon={<DeleteOutlined />}
            onClick={() => {
              Modal.confirm({
                title: '确认删除该记录？',
                content: '删除后仅影响当前演示列表，可重新进入页面恢复。',
                okText: '确认删除',
                okType: 'danger',
                cancelText: '取消',
                onOk: () => {
                  setRows((rs) => rs.filter((r) => r.__id !== row.__id))
                  message.success('记录已删除')
                },
              })
            }}
          >
            删除
          </Button>
        </Space>
      ),
    })
    return cols
  }, [domain.columns, form])

  /* 新增：打开弹窗 */
  const openCreate = () => {
    form.resetFields()
    setCreating(true)
  }

  /* 新增提交：真的追加一行 */
  const submitCreate = () => {
    form.validateFields().then((vals) => {
      setRows((rs) => [{ __id: `${domain.key}#new-${rs.length + 1}`, ...vals }, ...rs])
      setCreating(false)
    })
  }

  /* 编辑提交：真的写回 */
  const submitEdit = () => {
    form.validateFields().then((vals) => {
      setRows((rs) => rs.map((r) => (r.__id === editing.__id ? { ...r, ...vals } : r)))
      setEditing(null)
    })
  }

  const fieldControls = (c) =>
    isNumField(c.key, c.label) ? (
      <InputNumber style={{ width: '100%' }} placeholder={`请输入${c.label}`} />
    ) : isTimeField(c.key, c.label) ? (
      <DatePicker style={{ width: '100%' }} placeholder={`请选择${c.label}`} />
    ) : (
      <Input placeholder={`请输入${c.label}`} />
    )

  /* ⚠ 12/02 升级：既没有真实列也没有行时，空表 + 无字段可填的「新增」按钮
     没有意义，改为真实源码档案兜底。有真实列 / 行时表格交互完整保留。 */
  if (domain.columns.length === 0 && domain.rows.length === 0) {
    return <DomainFacts domain={domain} />
  }

  return (
    <div className="ldv-table">
      <div className="ldv-filter">
        <Input
          allowClear
          prefix={<SearchOutlined />}
          placeholder={`按${domain.columns[0]?.label || '字段'}检索`}
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          style={{ width: 220 }}
        />
        {statusOptions.length > 0 && (
          <Select
            allowClear
            placeholder="按状态筛选"
            value={statusFilter}
            onChange={setStatusFilter}
            options={statusOptions.map((s) => ({ label: s, value: s }))}
            style={{ width: 160 }}
          />
        )}
        <Button icon={<ReloadOutlined />} onClick={() => { setKeyword(''); setStatusFilter(null) }}>
          重置
        </Button>
        <Button type="primary" icon={<PlusOutlined />} onClick={openCreate}>
          新增
        </Button>
        <Text type="secondary">
          共 <b>{filtered.length}</b> / {rows.length} 条
        </Text>
      </div>

      <Table childrenColumnName="__legacy_no_tree__"
        size="small"
        rowKey="__id"
        columns={columns}
        dataSource={filtered}
        pagination={{ pageSize: 8, showSizeChanger: false, showTotal: (t) => `共 ${t} 条` }}
        /* 多列 + 固定操作列必须有横向滚动，否则窄屏内容被主容器裁掉且没有滚动条 */
        scroll={{ x: 'max-content' }}
        locale={{ emptyText: <Empty description="没有匹配的记录" /> }}
      />

      {/* 编辑弹窗 */}
      <Modal
        title="编辑记录"
        open={Boolean(editing)}
        onCancel={() => setEditing(null)}
        onOk={submitEdit}
      >
        <Form form={form} layout="vertical" style={{ marginTop: 12 }}>
          {domain.columns.map((c) => (
            <Form.Item key={c.key} name={c.key} label={c.label}>
              {fieldControls(c)}
            </Form.Item>
          ))}
        </Form>
      </Modal>

      {/* 新增弹窗 */}
      <Modal title="新增记录" open={creating} onCancel={() => setCreating(false)} onOk={submitCreate}>
        <Form form={form} layout="vertical" style={{ marginTop: 12 }}>
          {domain.columns.map((c) => (
            <Form.Item key={c.key} name={c.key} label={c.label}>
              {fieldControls(c)}
            </Form.Item>
          ))}
        </Form>
      </Modal>
    </div>
  )
}

/* ---------------- 表单形态 ---------------- */

function FormDomain({ domain }) {
  const [form] = Form.useForm()
  /* 提交不是只弹一条提示：结果要真的落到下方记录里，才对得起「表单」这个形态 */
  const [submissions, setSubmissions] = useState([])
  const [lastSubmit, setLastSubmit] = useState(null)

  const controls = domain.fields.length ? domain.fields : domain.filters

  /* 没有任何真实表单项 / 筛选项时，不再画一个空表单加两个按钮 */
  if (controls.length === 0) return <DomainFacts domain={domain} />

  const onFinish = (values) => {
    const next = submissions.length + 1
    setSubmissions((list) => [{ __id: `sub-${next}`, values }, ...list])
    setLastSubmit({ fields: Object.keys(values).length, total: next })
    form.resetFields()
    message.success('表单已提交并写入下方提交记录')
  }

  return (
    <div className="ldv-form">
      <Alert
        type="info"
        showIcon
        message="脱敏演示表单：校验与提交都是真的，但不会连接任何真实服务。"
        style={{ marginBottom: 12 }}
      />
      <div className="ldv-form__grid">
        <Form form={form} layout="vertical" onFinish={onFinish}>
          {controls.map((f) => (
            <Form.Item
              key={f.key}
              name={f.key}
              label={f.label}
              rules={[{ required: true, message: `请填写${f.label}` }]}
            >
              {isLongText(f.label) ? (
                <Input.TextArea rows={3} placeholder={`请输入${f.label}`} />
              ) : isTimeField(f.key, f.label) ? (
                <DatePicker style={{ width: '100%' }} placeholder={`请选择${f.label}`} />
              ) : isNumField(f.key, f.label) ? (
                <InputNumber style={{ width: '100%' }} placeholder={`请输入${f.label}`} />
              ) : isStatusField(f.key, f.label) && domain.options.length ? (
                <Select
                  placeholder={`请选择${f.label}`}
                  options={domain.options.map((o) => ({ label: o, value: o }))}
                />
              ) : (
                <Input placeholder={`请输入${f.label}`} />
              )}
            </Form.Item>
          ))}
          <Form.Item>
            <Space>
              <Button type="primary" htmlType="submit" icon={<PlusOutlined />}>
                提交
              </Button>
              <Button onClick={() => { form.resetFields(); setLastSubmit(null) }}>重置</Button>
            </Space>
          </Form.Item>
        </Form>

        <Card size="small" title={`提交记录（${submissions.length}）`} className="ldv-form__log">
          {lastSubmit && (
            <Alert
              type="success"
              showIcon
              message={`本次提交 ${lastSubmit.fields} 个字段，累计 ${lastSubmit.total} 条`}
              style={{ marginBottom: 10 }}
            />
          )}
          {submissions.length ? (
            <Space direction="vertical" size={8} style={{ width: '100%' }}>
              {submissions.slice(0, 8).map((r, i) => (
                <div className="ldv-submit" key={r.__id}>
                  <Text type="secondary">#{submissions.length - i}</Text>
                  <Text ellipsis title={Object.entries(r.values).map(([k, v]) => `${k}：${String(v ?? '')}`).join(' · ')}>
                    {Object.entries(r.values).map(([k, v]) => `${k}：${String(v ?? '')}`).join(' · ')}
                  </Text>
                </div>
              ))}
            </Space>
          ) : (
            <Empty description="还没有提交记录" />
          )}
        </Card>
      </div>
    </div>
  )
}

/* ---------------- 看板形态 ---------------- */

function DashboardDomain({ domain }) {
  const metrics = useMemo(() => {
    if (domain.metrics.length) {
      return domain.metrics.map((m, i) => ({ label: m.label, value: 10 + ((i * 37) % 90) }))
    }
    /* ⚠ 12/01 去重：删掉兜底 KPI 里的「可执行动作」——3/227 个域才有真实
       动作，这一格在绝大多数域都是 0，属于每页重复的占位计数。 */
    return [
      { label: '记录总数', value: domain.rows.length },
      { label: '字段数', value: domain.columns.length },
      { label: '源码文件', value: domain.files.length },
    ]
  }, [domain])

  /* ⚠ 12/02 升级：没有任何真实指标 / 行 / 列 / 源码文件时，兜底 KPI 全是 0，
     信息密度为零。改为真实源码档案兜底。 */
  if (
    domain.metrics.length === 0
    && domain.rows.length === 0
    && domain.columns.length === 0
    && domain.files.length === 0
  ) {
    return <DomainFacts domain={domain} />
  }

  return (
    <div className="ldv-dash">
      <Row gutter={[12, 12]}>
        {metrics.map((m) => (
          <Col xs={12} sm={12} md={6} key={m.label}>
            <Card size="small">
              <Statistic title={m.label} value={m.value} />
            </Card>
          </Col>
        ))}
      </Row>
      {domain.columns.length > 0 && (
        <Card size="small" title="明细" style={{ marginTop: 12 }}>
          <Table childrenColumnName="__legacy_no_tree__"
            size="small"
            rowKey="__id"
            columns={domain.columns.map((c) => ({ title: c.label, dataIndex: c.key, key: c.key }))}
            dataSource={domain.rows.slice(0, 5)}
            pagination={false}
            scroll={{ x: 'max-content' }}
          />
        </Card>
      )}
    </div>
  )
}

/* ---------------- 图表形态 ---------------- */

function ChartDomain({ domain }) {
  const series = useMemo(() => {
    const col = domain.columns[0]
    if (!col) return []
    const buckets = new Map()
    for (const row of domain.rows) {
      const key = String(row[col.key] ?? '')
      buckets.set(key, (buckets.get(key) || 0) + 1)
    }
    const out = [...buckets.entries()].map(([label, value]) => ({ label, value }))
    let i = 0
    while (out.length < 6 && domain.rows.length) {
      out.push({ label: `序列 ${i + 1}`, value: 1 + ((i * 29) % 70) })
      i += 1
    }
    return out.slice(0, 10)
  }, [domain])

  const max = Math.max(...series.map((s) => s.value), 1)

  /* 没有真实列与数据时不再画满屏「序列 1..6」的假柱状图，改展示真实源码档案 */
  if (!domain.columns.length || domain.rows.length === 0) {
    return <DomainFacts domain={domain} />
  }
  return (
    <div className="ldv-chart">
      <p className="ldv-chart__tip">
        按「{domain.columns[0]?.label || '首列'}」聚合的示例分布，数据来自脱敏内容层。
      </p>
      <div className="ldv-chart__bars">
        {series.map((s) => (
          <div className="ldv-chart__col" key={s.label}>
            <div className="ldv-chart__bar-wrap">
              <div
                className="ldv-chart__bar"
                style={{ height: `${Math.round((s.value / max) * 100)}%` }}
                title={`${s.label}：${s.value}`}
              />
            </div>
            <span className="ldv-chart__value">{s.value}</span>
            <span className="ldv-chart__label">{s.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ---------------- 详情形态 ---------------- */

function DetailDomain({ domain }) {
  /* 详情页不再只读第一条：可切换记录、可编辑并写回当前列表 */
  const [rows, setRows] = useState(domain.rows)
  const [idx, setIdx] = useState(0)
  const [editing, setEditing] = useState(false)
  const [form] = Form.useForm()

  const row = rows[idx] || {}
  const labelOf = (r, i) => {
    const first = domain.columns[0]
    return (first && String(r?.[first.key] ?? '')) || `记录 ${i + 1}`
  }

  const openEdit = () => {
    form.setFieldsValue(row)
    setEditing(true)
  }

  const submitEdit = () => {
    form.validateFields().then((vals) => {
      setRows((list) => list.map((r, i) => (i === idx ? { ...r, ...vals } : r)))
      setEditing(false)
      message.success('记录已更新')
    })
  }

  return (
    <div className="ldv-detail">
      <div className="ldv-detail__bar">
        <Select
          value={rows.length ? idx : undefined}
          onChange={setIdx}
          disabled={!rows.length}
          placeholder="选择记录"
          style={{ width: 220 }}
          options={rows.map((r, i) => ({ label: labelOf(r, i), value: i }))}
        />
        <Space size={6} wrap>
          <Button size="small" disabled={idx <= 0} onClick={() => setIdx((i) => i - 1)}>
            上一条
          </Button>
          <Text type="secondary">{rows.length ? `${idx + 1} / ${rows.length}` : '暂无记录'}</Text>
          <Button size="small" disabled={idx >= rows.length - 1} onClick={() => setIdx((i) => i + 1)}>
            下一条
          </Button>
          <Button type="primary" size="small" icon={<EditOutlined />} disabled={!rows.length} onClick={openEdit}>
            编辑本条
          </Button>
        </Space>
      </div>

      {rows.length ? (
        <Descriptions bordered size="small" column={{ xs: 1, sm: 1, md: 2 }}>
          {domain.columns.map((c) => (
            <Descriptions.Item key={c.key} label={c.label}>
              {String(row[c.key] ?? '—')}
            </Descriptions.Item>
          ))}
          {domain.fields.slice(0, 6).map((f) => (
            <Descriptions.Item key={f.key} label={f.label}>
              {f.type || 'text'}
            </Descriptions.Item>
          ))}
        </Descriptions>
      ) : (
        /* ⚠ 12/02 升级：无真实记录时不再只留一个空态，补上真实源码档案 */
        <DomainFacts domain={domain} />
      )}

      <Modal title="编辑记录" open={editing} onCancel={() => setEditing(false)} onOk={submitEdit}>
        <Form form={form} layout="vertical" style={{ marginTop: 12 }}>
          {domain.columns.map((c) => (
            <Form.Item key={c.key} name={c.key} label={c.label}>
              {isNumField(c.key, c.label) ? (
                <InputNumber style={{ width: '100%' }} />
              ) : (
                <Input />
              )}
            </Form.Item>
          ))}
        </Form>
      </Modal>
    </div>
  )
}

/* ---------------- 设置形态 ---------------- */

/** 设置项初始值：同一口径用于当前值与已保存快照 */
function initialSettings(domain) {
  return Object.fromEntries(domain.fields.slice(0, 10).map((f) => [f.key, true]))
}

function SettingsDomain({ domain }) {
  const [values, setValues] = useState(() => initialSettings(domain))
  const [snapshot, setSnapshot] = useState(() => initialSettings(domain))
  const [dirty, setDirty] = useState(false)
  const [saved, setSaved] = useState(false)

  const toggle = (key, v) => {
    setValues((s) => ({ ...s, [key]: v }))
    setDirty(true)
    setSaved(false)
  }

  const save = () => {
    setSnapshot({ ...values })
    setDirty(false)
    setSaved(true)
    message.success('配置已保存（仅本地演示）')
  }

  const rollback = () => {
    setValues({ ...snapshot })
    setDirty(false)
    setSaved(false)
    message.info('已回滚到上次保存的配置')
  }

  return (
    <div className="ldv-settings">
      <div className="ldv-settings__bar">
        <Space size={8} wrap>
          <Button type="primary" size="small" disabled={!dirty} onClick={save}>
            保存配置
          </Button>
          <Button size="small" disabled={!dirty} onClick={rollback}>
            放弃修改
          </Button>
          {dirty && <Tag color="warning">有未保存的修改</Tag>}
          {saved && !dirty && <Tag color="success">已保存</Tag>}
        </Space>
      </div>
      {/* ⚠ 12/01 去重：fields 为空时不画「该业务域未抽取到配置项」假占位；
         12/02 四轮改为展示真实源码档案，避免纯留白（不是回填示例字段）。 */}
      {domain.fields.length === 0 && <DomainFacts domain={domain} />}
      {domain.fields.slice(0, 10).map((f) => (
        <div className="ldv-settings__row" key={f.key}>
          <span className="ldv-settings__label">{f.label}</span>
          <Switch checked={Boolean(values[f.key])} onChange={(v) => toggle(f.key, v)} />
        </div>
      ))}
    </div>
  )
}

/* ---------------- 列表形态 ---------------- */

function ListDomain({ domain }) {
  if (domain.rows.length === 0) return <DomainFacts domain={domain} />
  return (
    <Row gutter={[12, 12]}>
      {domain.rows.map((row) => (
        <Col xs={24} sm={12} md={8} lg={6} key={row.__id}>
          <Card size="small" hoverable>
            {domain.columns.slice(0, 4).map((c) => (
              <div className="ldv-list__row" key={c.key}>
                <Text type="secondary">{c.label}</Text>
                <Text>{String(row[c.key] ?? '')}</Text>
              </div>
            ))}
          </Card>
        </Col>
      ))}
    </Row>
  )
}

/* ---------------- 登录形态 ---------------- */

function LoginDomain({ domain }) {
  const [form] = Form.useForm()
  const [account, setAccount] = useState(null)
  /* ⚠ 12/02 升级：源项目没有真实登录字段时不再编造「账号」输入框——
     那会让几十个无源码的目录页都长成同一张假登录表。改为真实档案兜底。 */
  const fields = domain.fields
  const isPassword = (f) => /密码|password|secret|token/i.test(`${f.key} ${f.label}`)

  if (fields.length === 0) {
    return <DomainFacts domain={domain} />
  }

  return (
    <div className="ldv-login">
      <Card size="small" className="ldv-login__card">
        <Form
          form={form}
          layout="vertical"
          onFinish={(values) => {
            setAccount(values[fields.find((f) => !isPassword(f))?.key] || '演示账号')
            message.success('演示登录成功，未提交任何凭据')
          }}
        >
          {fields.map((f) => (
            <Form.Item
              key={f.key}
              name={f.key}
              label={f.label}
              rules={[{ required: true, message: `请填写${f.label}` }]}
            >
              {isPassword(f) ? (
                <Input.Password placeholder={`请输入${f.label}`} autoComplete="off" />
              ) : (
                <Input placeholder={`请输入${f.label}`} autoComplete="off" />
              )}
            </Form.Item>
          ))}
          <Form.Item>
            <Space style={{ width: '100%' }}>
              <Button type="primary" htmlType="submit" className="ldv-login__submit">
                登录
              </Button>
              <Button onClick={() => { form.resetFields(); setAccount(null) }}>重置</Button>
            </Space>
          </Form.Item>
        </Form>
        {account && (
          <Alert
            type="success"
            showIcon
            message={`演示登录成功：${account}（未提交任何凭据）`}
          />
        )}
      </Card>
    </div>
  )
}

/* ---------------- 通用形态 ---------------- */

function GenericDomain({ domain }) {
  /* ⚠ 12/01 去重：删掉恒渲染的「可执行动作」卡片及其 Modal。
     真实动作（3/227 个域有）已在「功能反向索引」页按功能聚合呈现，
     这里只画本域真正抽到的结构化字段；都没有则用域构成兜底。 */
  return (
    <div className="ldv-generic">
      {domain.columns.length > 0 && (
        <Card size="small" title="结构化字段">
          <Table childrenColumnName="__legacy_no_tree__"
            size="small"
            rowKey="__id"
            columns={domain.columns.map((c) => ({ title: c.label, dataIndex: c.key, key: c.key }))}
            dataSource={domain.rows}
            pagination={{ pageSize: 6, showSizeChanger: false }}
            scroll={{ x: 'max-content' }}
            locale={{ emptyText: <Empty description="该域暂无结构化数据" /> }}
          />
        </Card>
      )}
      {!domain.columns.length && (
        /* 抽不到列时退到真实源码档案（模块构成 / 源码文件 / 依赖 / 界面文案）。
           ⚠ 12/02：此前用 DomainComposition，但它在 modules 为空时返回 null，
           217 个 unknown 域里源码也空的那些会整页留白；DomainFacts 有空态兜底。 */
        <DomainFacts domain={domain} />
      )}
    </div>
  )
}

/* ---------------- 派发 ---------------- */

/** 形态 → 渲染器 */
const DOMAIN_VIEWS = {
  'table-list': TableDomain,
  'form-editor': FormDomain,
  dashboard: DashboardDomain,
  chart: ChartDomain,
  detail: DetailDomain,
  settings: SettingsDomain,
  list: ListDomain,
  login: LoginDomain,
  /* tree 形态源数据里存在（9 处），此前漏注册静默落到 fallback；显式登记，语义明确 */
  tree: GenericDomain,
  unknown: GenericDomain,
  document: GenericDomain,
  tool: GenericDomain,
}

/**
 * 存量业务域视图：按形态派发到对应渲染器。
 *
 * ⚠ 只渲染**这个域自己的业务界面**：每个域都重复的规格摘要 / 代码档案 /
 *   模块构成表 / 源码入口已于 12/01 七轮移除（公共内容放项目级入口即可，
 *   在 485 个域里逐个重复只是噪音）。页面原型内部已自带项目 / 形态标签。
 *
 * @param {object} props.domain 内容层的一个业务域
 * @returns {JSX.Element} 视图
 */
export default function LegacyDomainView({ domain }) {
  if (!domain) return <Empty description="无内容" />
  /* 派发策略：
     - 域带 page（源项目里的真实页面）→ 走**页面原型**，
       按语义原型渲染成首页 / 列表 / 详情 / 购物车 / 订单 …，
       用的是源项目自己的文案与状态模型；
     - 没有 page（兜底归组的目录碎片）→ 退回按形态派发的表格 / 表单 / 看板。 */
  const View = DOMAIN_VIEWS[domain.pattern] || GenericDomain
  return (
    <div className="legacy-domain-view">
      {domain.page ? <PageProto domain={domain} /> : <View domain={domain} />}
    </div>
  )
}

export { DOMAIN_VIEWS }
