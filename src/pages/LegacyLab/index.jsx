/**
 * LegacyLab/index.jsx · 存量项目功能总览（/legacy）
 * ===============================================================
 * 做什么：把「旧项目素材库」里 React 主站收录项目的功能整理统计后集成进本站，
 * 侧栏已收拢为「存量项目工作台」单入口，本页负责总览 + 检索 + 单项目详情。
 * ⚠ 12/01 用户要求：host='vue' 的子应用项目只在 qiankun Vue 子应用里展示，
 *   本页与侧栏都不再列它们（点击会跳到主站不存在的路由）。
 *
 * 三块内容：
 *   1. KPI 区：项目数 / 功能模块数 / 路由数 / 源码规模（全部取自扫描结果，口径唯一）
 *   2. 技术栈分布 + 跨项目通用功能榜（哪些能力被最多项目实现）
 *   3. 项目清单：按项目名分组，支持关键词 / 技术栈筛选，点进单项目看全部功能模块
 *
 * 数据来源：@lib/legacy（派生自 src/lib/legacy/projects.js，由扫描器生成）。
 * 本页只做展示与筛选，不含任何硬编码项目清单——页面上的每个数字都能回溯到扫描结果。
 *
 * ⚠ 不做 i18n（用户 11/17 约定）：本页文案一律中文直给，不新增 locales 键。
 */

import { Fragment, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, Card, Empty, Input, Segmented, Space, Table, Tag, Typography } from 'antd'
import {
  AppstoreOutlined,
  ApartmentOutlined,
  ClusterOutlined,
  DownOutlined,
  FileTextOutlined,
  SearchOutlined,
  UpOutlined,
} from '@ant-design/icons'
import {
  REACT_PROJECTS,
  REACT_TOTALS,
  SKIPPED,
  allStacks,
  aggregateFeatures,
  groupProjectsByStack,
  titleOf,
  projectModuleCount,
  projectSlug,
  searchProjects,
} from '@lib/legacy/index.js'
import ColorIcon from '@components/ColorIcon/index.jsx'
import PageNav from '@components/PageNav/index.jsx'
import ProjectDetail from './components/ProjectDetail.jsx'
import './index.scss'

const { Title, Paragraph, Text } = Typography

/** 视图切换：按技术栈分组 / 全部平铺 */
const VIEW_MODES = [
  { label: '按技术栈分组', value: 'group' },
  { label: '全部平铺', value: 'flat' },
]

/** KPI 卡片定义：值全部来自 React 主站口径统计，不在页面里另算一遍 */
const KPI_ITEMS = [
  { key: 'projects', label: '存量项目', icon: <AppstoreOutlined />, value: REACT_TOTALS.projects },
  { key: 'modules', label: '功能模块', icon: <ClusterOutlined />, value: REACT_TOTALS.modules },
  { key: 'routes', label: '路由条目', icon: <ApartmentOutlined />, value: REACT_TOTALS.routes },
  { key: 'files', label: '源码文件', icon: <FileTextOutlined />, value: REACT_TOTALS.codeFiles },
]

/** 代码行数按「万行」显示，超过万位才折算 */
function formatLines(n) {
  return n >= 10000 ? `${(n / 10000).toFixed(1)} 万行` : `${n} 行`
}

/**
 * 存量项目功能总览页。
 * @returns {JSX.Element} 页面
 */
export default function LegacyLab() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [stack, setStack] = useState('')
  const [view, setView] = useState('group')
  /* 当前展开明细的项目（一次只展开一个，避免一次渲染上百个域） */
  const [expanded, setExpanded] = useState(null)

  /* 关键词 + 技术栈双重筛选（先用栈筛，再用关键词搜，顺序固定便于推理）
     数据源是 React 主站可见项目：Vue 系项目只在子应用里展示 */
  const filtered = useMemo(() => {
    const byStack = stack
      ? REACT_PROJECTS.filter((p) => p.stack.includes(stack))
      : REACT_PROJECTS
    return searchProjects(query, REACT_PROJECTS).filter((p) => byStack.includes(p))
  }, [query, stack])

  const grouped = useMemo(() => groupProjectsByStack(REACT_PROJECTS), [])
  const features = useMemo(() => aggregateFeatures(REACT_PROJECTS), [])
  const stacks = useMemo(() => allStacks(REACT_PROJECTS), [])

  /* 平铺视图下的表格列 */
  const columns = useMemo(() => [
    {
      title: '项目',
      dataIndex: 'name',
      key: 'name',
      render: (_name, p) => (
        <a
          onClick={() => navigate(`/legacy/${projectSlug(p.id)}`)}
          style={{ fontWeight: 600 }}
          title="加密代号（真实项目名不展示）"
        >
          {titleOf(p)}
        </a>
      ),
    },
    {
      title: '技术栈',
      dataIndex: 'stack',
      key: 'stack',
      width: 260,
      render: (s) => (
        <Space size={4} wrap>
          {s.map((x) => <Tag key={x}>{x}</Tag>)}
        </Space>
      ),
    },
    {
      title: '功能模块',
      key: 'modules',
      width: 100,
      align: 'right',
      render: (_, p) => projectModuleCount(p),
    },
    {
      title: '路由',
      key: 'routes',
      width: 80,
      align: 'right',
      render: (_, p) => p.routes.length,
    },
    {
      title: '源码文件',
      key: 'files',
      width: 100,
      align: 'right',
      render: (_, p) => p.stats.codeFiles,
    },
    {
      title: '代码行',
      key: 'lines',
      width: 110,
      align: 'right',
      render: (_, p) => formatLines(p.stats.lines),
    },
  ], [navigate])

  return (
    <div className="legacy-lab">
      {/* ============ 头部 + KPI ============ */}
      <div className="legacy-lab__header page-hero">
        <Title level={3} style={{ marginBottom: 4 }}>
          <ColorIcon name="Appstore" size={20} /> 存量项目功能总览
        </Title>
        <Paragraph type="secondary" style={{ marginBottom: 12 }}>
          React 主站收录的 {REACT_TOTALS.projects} 个存量项目，抽出技术栈、功能模块、路由与代码规模，
          整理统计后集成进本站。顶部「存量工作台」可切换五个存量模块，点项目名直接进入对应项目的功能清单。
        </Paragraph>
        <div className="legacy-lab__kpi">
          {KPI_ITEMS.map((k) => (
            <div key={k.key} className="legacy-lab__kpi-item">
              <span className="legacy-lab__kpi-icon">{k.icon}</span>
              <span className="legacy-lab__kpi-value">{k.value.toLocaleString('zh-CN')}</span>
              <span className="legacy-lab__kpi-label">{k.label}</span>
            </div>
          ))}
          <div className="legacy-lab__kpi-item">
            <span className="legacy-lab__kpi-icon"><FileTextOutlined /></span>
            <span className="legacy-lab__kpi-value">{formatLines(REACT_TOTALS.lines)}</span>
            <span className="legacy-lab__kpi-label">代码总量</span>
          </div>
        </div>
      </div>

      {/* ============ 筛选区 ============ */}
      <div className="legacy-lab__filter">
        <Input
          allowClear
          prefix={<SearchOutlined />}
          placeholder="搜索项目名 / 功能模块 / 技术栈"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="legacy-lab__search"
        />
        <PageNav
          options={[
            { label: '全部技术栈', value: '' },
            ...stacks.slice(0, 12).map((s) => ({ label: `${s.stack} (${s.count})`, value: s.stack })),
          ]}
          value={stack}
          onChange={setStack}
          /* 技术栈条目多、横向排布：滚轮也要能横向滑动，
             否则只能靠触控板 / shift+滚轮，鼠标用户会觉得「滑不动」。 */
          wheelScroll
        />
        <Segmented
          options={VIEW_MODES}
          value={view}
          onChange={setView}
        />
      </div>

      <Paragraph type="secondary" className="legacy-lab__count">
        命中 <b>{filtered.length}</b> / {REACT_TOTALS.projects} 个项目
        {stack && ` · 技术栈「${stack}」`}
        {query && ` · 关键词「${query}」`}
      </Paragraph>

      {/* ============ 跨项目通用功能：只留入口，完整反查在 /legacy/features ============
          12/02 十八轮：这里曾铺开 18 个功能 Tag，与「功能索引」页的完整反向索引
          重复展示同一批 aggregateFeatures 数据。收敛为一行入口，避免两页内容雷同。 */}
      {features.some((f) => f.count >= 4) && (
        <div className="legacy-lab__feature-link">
          <ClusterOutlined />
          <Text>
            有 <b>{features.filter((f) => f.count >= 4).length}</b> 项能力被 4 个以上项目实现
          </Text>
          <Button type="link" size="small" onClick={() => navigate('/legacy/features')}>
            到功能索引查看它们在哪些项目出现 →
          </Button>
        </div>
      )}

      {/* ============ 项目清单 ============ */}
      {view === 'flat' ? (
        <Card size="small" className="legacy-lab__card">
          <Table
            size="small"
            rowKey="id"
            columns={columns}
            dataSource={filtered}
            pagination={{ pageSize: 20, showSizeChanger: false, showTotal: (t) => `共 ${t} 个项目` }}
            expandable={{
              expandedRowKeys: expanded ? [expanded] : [],
              onExpand: (on, p) => setExpanded(on ? p.id : null),
              expandedRowRender: (p) => (
                <ProjectDetail project={p} slug={projectSlug(p.id)} />
              ),
            }}
          />
        </Card>
      ) : (
        grouped.map((g) => {
          const items = filtered.filter((p) => g.projects.includes(p))
          if (!items.length) return null
          return (
            <Card
              key={g.group}
              size="small"
              className="legacy-lab__card"
              title={<><AppstoreOutlined /> {g.group}</>}
              extra={<Text type="secondary" className="legacy-lab__card-extra">{items.length} 个项目</Text>}
            >
              <div className="legacy-lab__grid">
                {items.map((p) => (
                  <Fragment key={p.id}>
                    <div
                      className="legacy-lab__item"
                      onClick={() => navigate(`/legacy/${projectSlug(p.id)}`)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => { if (e.key === 'Enter') navigate(`/legacy/${projectSlug(p.id)}`) }}
                    >
                      <div className="legacy-lab__item-head">
                        <span className="legacy-lab__item-name">{titleOf(p)}</span>
                        <span className="legacy-lab__item-count">{projectModuleCount(p)} 个模块</span>
                      </div>
                      {p.description && (
                        <div className="legacy-lab__item-desc">{p.description}</div>
                      )}
                      <div className="legacy-lab__item-tags">
                        {p.stack.map((s) => <Tag key={s}>{s}</Tag>)}
                      </div>
                      <div className="legacy-lab__item-meta">
                        <span>路由 {p.routes.length}</span>
                        <span>文件 {p.stats.codeFiles}</span>
                        <span>{formatLines(p.stats.lines)}</span>
                      </div>
                      <div className="legacy-lab__item-ops">
                        <Button
                          type="link"
                          size="small"
                          icon={expanded === p.id ? <UpOutlined /> : <DownOutlined />}
                          onClick={(e) => {
                            e.stopPropagation()
                            setExpanded(expanded === p.id ? null : p.id)
                          }}
                        >
                          {expanded === p.id ? '收起明细' : '展开明细'}
                        </Button>
                        <Button
                          type="link"
                          size="small"
                          onClick={(e) => {
                            e.stopPropagation()
                            navigate(`/legacy/${projectSlug(p.id)}`)
                          }}
                        >
                          进入工作台
                        </Button>
                      </div>
                    </div>
                    {/* 明细就地展开：原先统一渲染到整页底部，点开后看不见，
                        用户反馈「打开详细无效」。现在紧跟被点击的卡片。 */}
                    {expanded === p.id && (
                      <div className="legacy-lab__detail-slot">
                        <div className="legacy-lab__detail-title">
                          <FileTextOutlined /> 项目明细：{titleOf(p)}
                        </div>
                        <ProjectDetail project={p} slug={projectSlug(p.id)} />
                      </div>
                    )}
                  </Fragment>
                ))}
              </div>
            </Card>
          )
        })
      )}

      {filtered.length === 0 && <Empty description="没有匹配的项目" />}

      {/* ============ 跳过条目留痕 ============ */}
      {SKIPPED.length > 0 && (
        <Card size="small" className="legacy-lab__card" title="未计入项目的条目">
          <Paragraph type="secondary" style={{ marginBottom: 8 }}>
            以下 {SKIPPED.length} 个条目不是项目（编辑器配置 / 日志 / 空目录 / 散落文件），故未纳入统计：
          </Paragraph>
          <Space size={[4, 8]} wrap>
            {SKIPPED.map((s) => (
              <Tag key={s.name} color="default" title={s.reason}>{s.name}</Tag>
            ))}
          </Space>
        </Card>
      )}
    </div>
  )
}
