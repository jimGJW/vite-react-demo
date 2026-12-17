/**
 * BusinessDemos.jsx · 业务与表单修复类更新演示
 * 当前项目没有对应的业务页面，这里用轻量交互还原旧项目行为，说明修复点。
 * OCR 空值判定用 @lib/mobileOld/text.js 的 parseOcrUsingYear（与单测同源）。
 */
import { useState } from 'react'
import { Button, Segmented, Space, Steps, Table, Tag } from 'antd'
import { parseOcrUsingYear } from '@lib/mobileOld/text.js'
import { MiniLabel } from './common.jsx'

/* ============ 保养双人验收（6a32f248e） ============ */
const PM_STEPS = ['派工', '保养中', '待验收', '待验收2', '已完成']
const SIGNATURES = ['验收人签名', '验收人二签名（ack2Signature）', '保养完成签名']

export function DualAcceptanceDemo() {
  const [step, setStep] = useState(3)
  return (
    <div className="mo-stack">
      <Steps size="small" current={step} items={PM_STEPS.map((t) => ({ title: t }))} />
      <Space wrap size={4}>
        <Button size="small" onClick={() => setStep((n) => Math.max(0, n - 1))}>上一步</Button>
        <Button size="small" onClick={() => setStep((n) => Math.min(PM_STEPS.length - 1, n + 1))}>下一步</Button>
        <Tag color={step === 3 ? 'gold' : 'default'}>Acceptance2 走同一套验收表单分支</Tag>
      </Space>
      <div>
        <MiniLabel>签名图片清单（含二签名）</MiniLabel>
        <div className="mo-signs">
          {SIGNATURES.map((s, i) => (
            <Tag key={s} color={i === 1 ? 'purple' : 'blue'}>{s}</Tag>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ============ 铭牌 OCR 空值守卫（fcee04b2a） ============ */
export function OcrEmptyDemo() {
  const [sample, setSample] = useState('normal')
  const dataMap = {
    normal: { using_year: '10年' },
    text: { using_year: '使用 8 年余' },
    empty: null,
    nofield: {},
  }
  const parsed = parseOcrUsingYear(dataMap[sample])
  return (
    <div className="mo-stack">
      <Segmented
        size="small"
        options={[
          { label: '有结果「10年」', value: 'normal' },
          { label: '文字含数字', value: 'text' },
          { label: 'data 为 null', value: 'empty' },
          { label: '无 using_year', value: 'nofield' },
        ]}
        value={sample}
        onChange={setSample}
      />
      <div className="mo-ba">
        <div className="mo-ba__col">
          <div className="mo-ba__label">OCR data</div>
          <div className="mo-ba__body"><pre className="mo-code">{JSON.stringify(dataMap[sample])}</pre></div>
        </div>
        <div className="mo-ba__col">
          <div className="mo-ba__label">解析结果</div>
          <div className="mo-ba__body">
            {parsed.empty ? (
              <AlertMini type="warning" text="未识别到铭牌信息，请上传清晰照片 —— 不再报 using_year 取值 null" />
            ) : (
              <Tag color="green">usingYear = {parsed.usingYear}</Tag>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function AlertMini({ type, text }) {
  return <div className={`mo-alert mo-alert--${type}`}>{text}</div>
}

/* ============ 扫码盘点 OCR 字段映射（cb818edc7） ============ */
const FORM_FIELDS = new Set(['name', 'functionType', 'serialNum', 'manufacture', 'registrationNo'])
const OCR_RESULT = {
  name: '输液泵',
  functionType: 'SP-100',
  serialNum: 'SN2024001',
  manufacture: '迈瑞医疗',
  registrationNo: '国械注准xxxx',
  lifecycleInYear: '10年', // 盘点表单没有此字段 → 不回填
}
const OCR_MAP = {
  name: ['name'],
  functionType: ['functionType'],
  serialNum: ['serialNum'],
  manufacture: ['manufacture', 'manufactureId'],
  registrationNo: ['registrationNo'],
  lifecycleInYear: ['lifecycleInYear', 'lifecycle'],
}

export function ScanOcrDemo() {
  const [fired, setFired] = useState(false)
  const filled = Object.entries(OCR_RESULT).filter(([k]) => {
    const candidates = OCR_MAP[k] || [k]
    return candidates.some((f) => FORM_FIELDS.has(f))
  })
  const skipped = Object.entries(OCR_RESULT).filter(([k]) => {
    const candidates = OCR_MAP[k] || [k]
    return !candidates.some((f) => FORM_FIELDS.has(f))
  })
  const columns = [
    { title: '字段', dataIndex: 'key', key: 'key' },
    { title: '识别值', dataIndex: 'value', key: 'value' },
    {
      title: '处理', key: 'act',
      render: (_, r) => r.filled ? <Tag color="green">回填表单</Tag> : <Tag>跳过（表单无此字段）</Tag>,
    },
  ]
  const rows = Object.entries(OCR_RESULT).map(([key, value]) => ({
    key,
    value,
    filled: filled.some(([k]) => k === key),
  }))
  return (
    <div className="mo-stack">
      <Space wrap>
        <Button size="small" type="primary" onClick={() => setFired(true)}>模拟铭牌识别</Button>
        <Button size="small" onClick={() => setFired(false)}>重置</Button>
        <Tag color="purple">制造商「迈瑞医疗」未匹配到供应商 → 插入只读参考行</Tag>
      </Space>
      {fired ? (
        <Table size="small" pagination={false} columns={columns} dataSource={rows} rowKey="key" />
      ) : (
        <MiniLabel tone="muted">点「模拟铭牌识别」查看字段映射结果（persist:false，只回填不落库）</MiniLabel>
      )}
      <MiniLabel tone="muted">
        共 {filled.length} 项回填、{skipped.length} 项跳过；识别到制造商但无供应商时提示从上方选择或新增
      </MiniLabel>
    </div>
  )
}

/* ============ 备件型号字段（556f54038） ============ */
export function PartModelDemo() {
  const rows = [
    { part: '输液泵', model: 'SP-100', closedPrice: '19.410000000000001' },
    { part: '监护仪', model: 'M-7', closedPrice: '1234' },
  ]
  const columns = [
    { title: '备件名称', dataIndex: 'part', key: 'part' },
    { title: '型号（新增）', dataIndex: 'model', key: 'model', render: (v) => <Tag color="blue">{v}</Tag> },
    { title: '合同价格', dataIndex: 'closedPrice', key: 'closedPrice' },
  ]
  return (
    <div className="mo-stack">
      <Table size="small" pagination={false} columns={columns} dataSource={rows} rowKey="part" />
      <MiniLabel tone="muted">型号字段 partModel（maxLength 60）随工单费用步骤一并提交与展示</MiniLabel>
    </div>
  )
}
