/**
 * pages/legacy/SampleRoomFrontMonitor/index.jsx · sample-room-front-monitor 存量功能工作台
 * ===============================================================
 * 脱敏重实现自存量项目 sample-room-front-monitor（React / Ant Design / Vite / ECharts）。
 *
 * 体例与手工精修的 VehicleConfig（车型配置中心）完全一致：
 *   页头 → KPI → **顶部业务域 Tabbar** → 每个域一张可筛选、可增删改的表。
 * 差别只在数据来源：域与列由语义规格抽取器从真实源码解析而来。
 *
 * ⚠ 统一用 PageNav（横向可滚动 tabbar）而不是 antd Tabs 左栏：
 *   95 个域的左侧 .ant-tabs-nav-list 会把布局撑破、页面只剩几个域；
 *   顶部 tabbar 走 PageNav 的 min-width:0 + overflow-x + wheelScroll 契约。
 *
 * 内容层（src/data/legacy/sample-room-front-monitor.js）只放数据，
 * 本页只负责渲染与交互——筛选真的收敛、增删改真的改列表。
 *
 * ⚠ 数据全部脱敏（示例中心 / 示例用户 A / 正常 / 待处理…）。
 * ⚠ 不做 i18n（用户 11/17 约定）：本页文案一律中文直给。
 */
import { useMemo, useState } from 'react'
import { Card, Empty, Space, Statistic, Tag, Typography } from 'antd'
import { ArrowLeftOutlined } from '@ant-design/icons'
import { Link, useSearchParams } from 'react-router-dom'
import ColorIcon from '@components/ColorIcon/index.jsx'
import PageNav from '@components/PageNav/index.jsx'
import { titleOf } from '@lib/legacy/index.js'
import {
  SAMPLEROOMFRONTMONITOR_DOMAINS,
  SAMPLEROOMFRONTMONITOR_PROJECT,
} from '@/data/legacy/sample-room-front-monitor.js'
import LegacyDomainView from '@components/LegacyDomainView/index.jsx'
import './index.scss'

const { Title, Paragraph, Text } = Typography

/* ?domain= 深链在同一 slug 内变化时（浏览器前进/后退、从模块总览再定位），
   组件不会重挂载，内部 state 会停在旧域。用 key 让内层按参数重建，
   既让 URL 与页面一致，也避开「effect 里 setState」的 hooks 规则。 */
export default function SampleRoomFrontMonitorWorkbench() {
  const [searchParams] = useSearchParams()
  const domainParam = searchParams.get('domain')
  return <SampleRoomFrontMonitorWorkbenchWorkbench key={domainParam || ''} domainParam={domainParam} />
}

/** 模块总览传的是源码目录末段；同类归并后的原域名在 aliases 里，两边都要认 */
function SampleRoomFrontMonitorWorkbenchfindDomainByParam(param) {
  if (!param) return null
  const leaf = (s) => String(s || '').split('/').filter(Boolean).pop() || ''
  const matches = (d) =>
    d.key.endsWith('::' + param) ||
    d.label === param ||
    leaf(d.name) === param ||
    leaf(d.page?.dir) === param ||
    (d.aliases || []).some(
      (a) => a.label === param || leaf(a.name) === param || leaf(a.dir) === param,
    )
  return SAMPLEROOMFRONTMONITOR_DOMAINS.find(matches) || null
}

function SampleRoomFrontMonitorWorkbenchWorkbench({ domainParam }) {
  /* 业务域定位：模块总览页会带 ?domain=<源码目录> 跳过来，
     进来就直接落在那个域的 Tab 上，而不是第一个域。
     ⚠ 同类项归并后，被合并的原域名写在 aliases 里——它们也要能定位，
     否则「退款申请 / 退款列表」合成一个 Tab 后深链会失效。 */
  const [activeKey, setActiveKey] = useState(() => {
    const hit = SampleRoomFrontMonitorWorkbenchfindDomainByParam(domainParam)
    if (hit) return hit.key
    return SAMPLEROOMFRONTMONITOR_DOMAINS[0]?.key || null
  })

  const current = useMemo(
    () => SAMPLEROOMFRONTMONITOR_DOMAINS.find((d) => d.key === activeKey) || null,
    [activeKey],
  )

  /* KPI：数字全部来自内容层，不在页面里另算 */
  const stats = useMemo(
    () => [
      { title: '业务域', value: SAMPLEROOMFRONTMONITOR_DOMAINS.length },
      { title: '功能模块', value: SAMPLEROOMFRONTMONITOR_DOMAINS.reduce((s, d) => s + d.modules.length, 0) },
      { title: '表格类域', value: SAMPLEROOMFRONTMONITOR_DOMAINS.filter((d) => d.pattern === 'table-list').length },
      { title: '表单类域', value: SAMPLEROOMFRONTMONITOR_DOMAINS.filter((d) => d.pattern === 'form-editor').length },
    ],
    [],
  )

  /* 顶部 Tabbar：域标签 + 角标（模块数）。
     不再把 95 个域塞进 antd Tabs 左栏——那会让 .ant-tabs-nav-list 撑破布局；
     PageNav 横向轨道可滚、可滚轮横滑、选中项自动滚进视野。 */
  const navOptions = useMemo(
    () =>
      SAMPLEROOMFRONTMONITOR_DOMAINS.map((d) => ({
        value: d.key,
        label: (
          <span className="lw-tab">
            <span>{d.label}</span>
            {d.modules.length > 0 && <em>{d.modules.length}</em>}
          </span>
        ),
      })),
    [],
  )

  return (
    <div className="legacy-workbench">
      <div className="page-hero">
        <Link className="lw-back" to="/legacy/intro">
          <ArrowLeftOutlined /> 返回存量工作台
        </Link>
        <Title level={3} style={{ marginBottom: 4 }} title="加密代号（真实项目名不展示）">
          <ColorIcon name="FolderOpen" size={20} /> {titleOf(SAMPLEROOMFRONTMONITOR_PROJECT)}
        </Title>
        <Paragraph type="secondary" style={{ marginBottom: 10 }}>
          {SAMPLEROOMFRONTMONITOR_PROJECT.description || '脱敏重实现自存量项目，保留功能完整逻辑，数据全部为通用示例。'}
        </Paragraph>
        <Space size={[6, 8]} wrap>
          {SAMPLEROOMFRONTMONITOR_PROJECT.stack.map((s) => (
            <Tag key={s} color="blue">{s}</Tag>
          ))}
          <Tag color="green">落地：React 主站</Tag>
          <Tag>来源：{SAMPLEROOMFRONTMONITOR_PROJECT.sourceLabel}</Tag>
        </Space>
      </div>

      <div className="lw-stats">
        {stats.map((s) => (
          <Card size="small" className="lw-stat" key={s.title}>
            <Statistic title={s.title} value={s.value} />
          </Card>
        ))}
      </div>

      <PageNav
        label="业务域"
        options={navOptions}
        value={activeKey}
        onChange={setActiveKey}
        wheelScroll
        sticky
        className="lw-tabbar"
      />

      {current ? (
        <div className="lw-card-meta">
          <Space size={6} wrap>
            <Tag>{current.patternLabel}</Tag>
            <Tag color="blue">置信度 {Math.round((current.confidence || 0) * 100)}%</Tag>
            <Tag>列 {current.columns.length}</Tag>
            <Tag>字段 {current.fields.length}</Tag>
            <Text type="secondary" style={{ fontSize: 12 }}>
              {current.modules.length} 个模块：{current.modules.map((m) => m.label).join('、')}
            </Text>
            {current.aliases?.length > 0 && (
              <Text type="secondary" style={{ fontSize: 12 }}>
                同类归并：{current.aliases.map((a) => a.label || a.name).join('、')}
              </Text>
            )}
          </Space>
        </div>
      ) : null}

      <Card size="small" className="lw-card">
        {current ? (
          <LegacyDomainView domain={current} project={SAMPLEROOMFRONTMONITOR_PROJECT} />
        ) : (
          <Empty description="该项目暂无可展示的业务域" />
        )}
      </Card>
    </div>
  )
}
