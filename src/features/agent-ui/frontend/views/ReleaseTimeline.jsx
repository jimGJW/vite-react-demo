/**
 * ReleaseTimeline.jsx · 两批更新（28 项）版本迭代介绍（AG-UI / A2UI 四页共用）
 * ===============================================================
 * 把 GET /api/catalog 下发的 releaseNotes 画成「版本里程碑 + 全量功能清单」：
 *   · 版本轴：v1 / v2 两批，带日期、项数；
 *   · 功能卡：28 项全部列出（v1 8 + v2 20），版本筛选 + 关键词搜索；
 *   · 每项一键进入对应案例提问（案例页直接发问句，流程页跳案例对话页）。
 *
 * 边界（与其余 frontend/views 一致）：
 *   - 不 import backend/，内容全由 props.notes 传入，组件里没有一条案例文案或业务数字；
 *   - 不新增 i18n 键，UI 标签中文直给（与案例 zh / userText 同一处理原则）；
 *   - 目录注水缺失时整块不渲染，不让首屏出现空壳。
 */
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Button, Input, Segmented, Space, Tag, Typography } from 'antd'
import { ArrowRightOutlined, MessageOutlined, SearchOutlined } from '@ant-design/icons'
import './ReleaseTimeline.scss'

const { Text, Paragraph } = Typography

/** 流程页跳案例对话页的路由（按 scope 取） */
const CASE_ROUTE = { agui: '/ag-ui-cases', a2ui: '/a2ui-cases' }

/** 能力卡类型 → 徽标文案（与后端 featureDemo.kind 对齐） */
const KIND_LABEL = {
  usage: 'Token 用量', refs: '引用角标', steps: '思考步骤', form: '表单填充',
  video: '视频附件', watermark: '合规水印', toolcall: '工具调用', table: '表格修复', note: '功能说明',
}

/**
 * 版本迭代介绍（全量 28 项）。
 * @param {object} props
 * @param {object} [props.notes] catalog.releaseNotes（releases / integrated）
 * @param {string} [props.scope='agui'] 'agui' | 'a2ui'
 * @param {Function} [props.onAsk] 案例页传入：点功能项把案例问句送进对话 (item)
 * @returns {JSX.Element|null} 版本迭代块（目录为空时 null）
 */
export function ReleaseTimeline({ notes, scope = 'agui', onAsk }) {
  const [version, setVersion] = useState('all')
  const [query, setQuery] = useState('')

  /* 目录只在接口返回时换引用，用 useMemo 固定空数组引用，避免每次渲染都重建 */
  const releases = useMemo(() => notes?.releases || [], [notes])
  const items = useMemo(() => notes?.integrated || [], [notes])

  /* 筛选 / 搜索：只在接口给的字段上做，规则留前端、数据仍来自后端 */
  const shown = useMemo(() => {
    const q = query.trim().toLowerCase()
    return items.filter((item) => {
      if (version !== 'all' && item.version !== version) return false
      if (!q) return true
      return [item.title, item.detail, item.categoryLabel, item.source, item.landing, item.date, item.ask, item.demoLabel]
        .some((v) => String(v || '').toLowerCase().includes(q))
    })
  }, [items, version, query])

  if (!releases.length) return null

  const caseRoute = CASE_ROUTE[scope] || CASE_ROUTE.agui
  const versionOptions = [
    { value: 'all', label: `全部 ${items.length}` },
    ...releases.map((r) => ({ value: r.version, label: `${r.version.toUpperCase()} ${r.count}` })),
  ]

  return (
    <div className="rel-timeline">
      <div className="rel-timeline__head">
        <div>
          <Text strong className="rel-timeline__title">版本迭代 · 更新内容全量清单</Text>
          <Paragraph type="secondary" className="rel-timeline__sub">
            两批更新共 {items.length} 项已全部接入对话：点「演示此功能」即在下方对话里真实渲染对应能力卡（用量 / 引用 / 步骤 / 表单 / 视频 / 水印 / 工具 / 表格）。
          </Paragraph>
        </div>
        <Tag color="gold">v1 → v2</Tag>
      </div>

      {/* 版本里程碑：v1 / v2 两批，数字全部来自接口，不在页面写死 */}
      <div className="rel-timeline__versions">
        {releases.map((r) => (
          <div key={r.version} className={`rel-ver rel-ver--${r.color || 'blue'}`}>
            <div className="rel-ver__top">
              <span className="rel-ver__badge">{r.version.toUpperCase()}</span>
              <span className="rel-ver__date">{r.date}</span>
            </div>
            <div className="rel-ver__label">{r.label}</div>
            <div className="rel-ver__note">{r.note}</div>
            <Space size={6} wrap>
              <Tag className="rel-ver__count">{r.count} 项更新</Tag>
              <Tag color="green">{r.integrated} 项已接入案例</Tag>
            </Space>
          </div>
        ))}
      </div>

      {/* 全量清单：版本筛选 + 搜索，每项带版本徽标 / 日期 / 分类 / 映射案例 */}
      <div className="rel-timeline__list">
        <div className="rel-timeline__list-head">
          <Text strong>功能清单</Text>
          <Segmented size="small" value={version} onChange={setVersion} options={versionOptions} />
          <Input
            size="small"
            allowClear
            prefix={<SearchOutlined />}
            placeholder="搜索标题 / 说明 / 来源 / 案例"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="rel-timeline__search"
          />
          <Text type="secondary" className="rel-timeline__hint">{shown.length} 项</Text>
        </div>
        <div className="rel-timeline__grid">
          {shown.map((item) => (
            <div key={item.id} className="rel-item">
              <div className="rel-item__top">
                <Space size={4} wrap>
                  <Tag color={item.version === 'v1' ? 'blue' : 'gold'}>{item.version?.toUpperCase()}</Tag>
                  <Tag color={item.tagColor || 'blue'}>{item.categoryLabel}</Tag>
                  {item.kind ? <Tag color="cyan">{KIND_LABEL[item.kind] || '功能说明'}</Tag> : null}
                </Space>
                <span className="rel-item__date">{item.date}</span>
              </div>
              <div className="rel-item__title">{item.title}</div>
              <div className="rel-item__detail">{item.detail}</div>
              <div className="rel-item__case">
                <span className="rel-item__case-label">演示问句</span>
                <span className="rel-item__ask">{item.ask}</span>
              </div>
              <div className="rel-item__foot">
                {onAsk ? (
                  <Button size="small" type="primary" icon={<MessageOutlined />} onClick={() => onAsk(item)}>
                    演示此功能
                  </Button>
                ) : (
                  <Link className="rel-item__link" to={caseRoute}>
                    去案例对话页 <ArrowRightOutlined />
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
        {shown.length === 0 ? (
          <Paragraph type="secondary" className="rel-timeline__skipped">没有匹配的功能项，换个关键词试试。</Paragraph>
        ) : null}
      </div>
    </div>
  )
}

export default ReleaseTimeline
