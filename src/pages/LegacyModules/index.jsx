/**
 * LegacyModules/index.jsx · 功能模块总览（/legacy/modules）
 * ===============================================================
 * 用户诉求：「优化补充你整理的具体功能模块」——
 * 业务域工作台回答的是「这个域长什么样」，本页回答的是
 * 「全库到底整理出了哪些功能模块、它们分别归属谁」。
 *
 * 本页是**平铺视图**：
 *   - React 主站 1380 个功能模块逐条列出，可按模块名 / 目录 / 项目 / 业务域检索；
 *   - 每条给出归属项目、业务域、源码目录、界面形态、抽取置信度；
 *   - 点项目跳到该项目在 React 主站的业务域工作台。
 *
 * ⚠ 12/01 用户要求：host='vue' 的子应用项目不在这里出现，
 *   它们在 qiankun Vue 子应用自己的模块页里展示。
 *
 * 数据来源：@lib/legacy/modules.js（由 scripts/legacy-modules.mjs 生成，
 * 派生自扫描结果，形态判定复用语义抽取器）；展示层按 host 过滤。
 *
 * ⚠ 不做 i18n（用户 11/17 约定）：本页文案一律中文直给。
 */

import { useCallback, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Button,
  Card,
  Descriptions,
  Empty,
  Input,
  Segmented,
  Select,
  Space,
  Statistic,
  Table,
  Tag,
  Tooltip,
  Typography,
} from 'antd'
import {
  AimOutlined,
  ApiOutlined,
  CodeOutlined,
  FolderOpenOutlined,
  SearchOutlined,
} from '@ant-design/icons'
import ColorIcon from '@components/ColorIcon/index.jsx'
import {
  LEGACY_MODULE_INDEX,
  LEGACY_MODULE_PATTERNS,
  LEGACY_MODULE_TYPES,
} from '@lib/legacy/modules.js'
import './index.scss'

const { Title, Paragraph, Text } = Typography

/** 视图模式：按项目分组 / 全部平铺 */
const VIEW_MODES = [
  { label: '按项目分组', value: 'group' },
  { label: '全部平铺', value: 'flat' },
]

/** 每页条数 */
const PAGE_SIZE = 20

/* React 主站可见模块：全量索引里剔除 host='vue' 的子应用项目。
   统计口径与筛选都从这里派生，避免一边显示 Vue 模块、一边统计漏算。 */
const REACT_MODULE_INDEX = LEGACY_MODULE_INDEX.filter((m) => m.host !== 'vue')
const REACT_DOMAIN_TOTAL = new Set(
  REACT_MODULE_INDEX.map((m) => `${m.projectSlug}::${m.domain}`),
).size

/** 置信度 → 百分比 */
function confPct(v) {
  return Math.round((Number(v) || 0) * 100)
}

/** 置信度 → 标签色调 */
function confTag(v) {
  const p = confPct(v)
  if (p >= 60) return 'success'
  if (p >= 30) return 'warning'
  return 'default'
}

/** 一组 chip（列 / 字段 / 动作 / 枚举 / 指标通用） */
function Chips({ items, tone, empty }) {
  if (!items.length) {
    return <Text type="secondary" style={{ fontSize: 12 }}>{empty}</Text>
  }
  return (
    <Space size={[4, 4]} wrap>
      {items.map((t, i) => (
        <Tag key={`${t}-${i}`} color={tone} style={{ marginInlineEnd: 0 }}>
          {t}
        </Tag>
      ))}
    </Space>
  )
}

/**
 * 模块详情面板：展开一行后，把这个模块的**完整规格**摊开。
 *
 * 分块：
 *   1. 概要（类型 / 形态 / 置信度 / 入口文件 / 行数 / 文件数 / 路由数）
 *   2. 结构化规格（列 / 表单项 / 筛选项 / 动作 / 枚举 / 指标；全空时整块不画）
 *   3. 代码档案（依赖库 / UI 组件 / 导出符号 / 函数 / 状态字段等真实抽取）
 *   4. 源码位置（入口文件 + 同目录文件名列）
 *   5. 命中路由 / 跳转业务域
 *
 * 数据全部来自 @lib/legacy/modules.js（派生自扫描结果，已脱敏）。
 *
 * @param {object} props.row 模块条目
 * @param {Function} props.onLocate 定位到业务域
 * @param {Function} props.onSource 查看脱敏原始源码
 * @returns {JSX.Element} 详情面板
 */
function ModuleDetail({ row, onLocate, onSource }) {
  const columns = row.columns || []
  const fields = row.fields || []
  const filters = row.filters || []

  /* 代码档案分组：与域视图 Archive.jsx 同一套分组口径 */
  const profileGroups = useMemo(() => {
    const p = row.profile || {}
    return [
      { key: 'imports', title: '依赖库', tone: 'blue' },
      { key: 'libs', title: '库版本', tone: 'default' },
      { key: 'elements', title: 'UI 组件', tone: 'cyan' },
      { key: 'exports', title: '导出符号', tone: 'purple' },
      { key: 'functions', title: '函数', tone: 'geekblue' },
      { key: 'classes', title: '类', tone: 'magenta' },
      { key: 'routes', title: '接口路径', tone: 'volcano' },
      { key: 'props', title: 'Props', tone: 'green' },
      { key: 'state', title: '状态字段', tone: 'orange' },
      { key: 'apis', title: '接口调用', tone: 'lime' },
      { key: 'assets', title: '资源引用', tone: 'default' },
    ]
      .map((g) => ({ ...g, items: (p[g.key] || []).filter(Boolean) }))
      .filter((g) => g.items.length > 0)
  }, [row.profile])

  /* 文档类档案（Markdown / 说明文件） */
  const docGroups = useMemo(() => {
    const p = row.profile || {}
    return [
      { key: 'sections', title: '章节', tone: 'gold' },
      { key: 'entries', title: '条目', tone: 'brown' },
    ]
      .map((g) => ({ ...g, items: (p[g.key] || []).filter(Boolean) }))
      .filter((g) => g.items.length > 0)
  }, [row.profile])

  /* ⚠ 12/02 升级：六项结构化规格全空时（小组件 / 目录类模块占多数），
     不再逐个渲染「未抽取到列 / 表单项 / 筛选项 / 动作 / 枚举 / 指标」——
     那是每条模块详情都重复的六行噪音。此时只显示概要 + 代码档案。 */
  const hasSpec = columns.length > 0
    || fields.length > 0
    || filters.length > 0
    || (row.actions || []).length > 0
    || (row.options || []).length > 0
    || (row.metrics || []).length > 0

  return (
    <div className="lm-detail">
      {/* 概要 */}
      <Descriptions
        size="small"
        column={{ xs: 1, sm: 2, md: 3, lg: 4 }}
        bordered
        className="lm-detail__desc"
      >
        <Descriptions.Item label="模块类型">{row.type}</Descriptions.Item>
        <Descriptions.Item label="界面形态">
          <Tag color={row.pattern === 'unknown' ? 'default' : 'blue'}>{row.patternLabel}</Tag>
        </Descriptions.Item>
        <Descriptions.Item label="抽取置信度">
          <Tag color={confTag(row.confidence)}>{confPct(row.confidence)}%</Tag>
        </Descriptions.Item>
        <Descriptions.Item label="业务域">{row.domain}</Descriptions.Item>
        <Descriptions.Item label="归属项目">{row.project}</Descriptions.Item>
        <Descriptions.Item label="源码入口">
          {row.empty === 'missing' ? (
            <Tag>源文件未定位到</Tag>
          ) : row.empty === 'no-source' ? (
            <Tag>目录内无源码文件</Tag>
          ) : row.empty === 'empty-file' ? (
            <Tag>源文件为空（0 字节）</Tag>
          ) : (
            <Text code style={{ fontSize: 11 }}>{row.file || '—'}</Text>
          )}
        </Descriptions.Item>
        <Descriptions.Item label="入口行数">{row.lines} 行</Descriptions.Item>
        <Descriptions.Item label="涉及文件">{row.fileCount} 个</Descriptions.Item>
        <Descriptions.Item label="命中路由">{row.routeCount} 条</Descriptions.Item>
        <Descriptions.Item label="形态说明" span={2}>
          <Text type="secondary" style={{ fontSize: 12 }}>
            {row.patternHint || '—'}
          </Text>
        </Descriptions.Item>
      </Descriptions>

      {/* 结构化规格：全空时整块不画（见 hasSpec 注释） */}
      {hasSpec && <div className="lm-detail__specs">
        <div className="lm-detail__spec">
          <div className="lm-detail__spec-title">
            表格列 <em>{columns.length}</em>
          </div>
          <Chips
            items={columns.map((c) => c[1] || c[0])}
            tone="blue"
            empty="未抽取到列（该模块不是表格形态）"
          />
        </div>
        <div className="lm-detail__spec">
          <div className="lm-detail__spec-title">
            表单项 <em>{fields.length}</em>
          </div>
          <Chips
            items={fields.map((f) => f[1] || f[0])}
            tone="cyan"
            empty="未抽取到表单项"
          />
        </div>
        <div className="lm-detail__spec">
          <div className="lm-detail__spec-title">
            筛选项 <em>{filters.length}</em>
          </div>
          <Chips
            items={filters.map((f) => f[1] || f[0])}
            tone="green"
            empty="未抽取到筛选项"
          />
        </div>
        <div className="lm-detail__spec">
          <div className="lm-detail__spec-title">
            可执行动作 <em>{(row.actions || []).length}</em>
          </div>
          <Chips items={row.actions || []} tone="purple" empty="未抽取到动作" />
        </div>
        <div className="lm-detail__spec">
          <div className="lm-detail__spec-title">
            枚举候选 <em>{(row.options || []).length}</em>
          </div>
          <Chips items={row.options || []} tone="orange" empty="未抽取到枚举" />
        </div>
        <div className="lm-detail__spec">
          <div className="lm-detail__spec-title">
            指标 <em>{(row.metrics || []).length}</em>
          </div>
          <Chips items={row.metrics || []} tone="geekblue" empty="未抽取到指标" />
        </div>
      </div>}

      {/* 代码档案：第 4 轮新增。
          小组件 / 目录 / 文档类模块抽不到列与字段，
          这份档案是它们唯一且真实的信息来源。 */}
      {(profileGroups.length > 0 || docGroups.length > 0 || (row.dirFiles || []).length > 0) && (
        <div className="lm-detail__profile">
          <div className="lm-detail__files-title">
            <ApiOutlined /> 代码档案
          </div>
          <div className="lm-detail__specs">
            {[...profileGroups, ...docGroups].map((g) => (
              <div key={g.key} className="lm-detail__spec">
                <div className="lm-detail__spec-title">
                  {g.title} <em>{g.items.length}</em>
                </div>
                <Chips items={g.items} tone={g.tone} empty="—" />
              </div>
            ))}
            {(row.dirFiles || []).length > 0 && (
              <div className="lm-detail__spec lm-detail__spec--wide">
                <div className="lm-detail__spec-title">
                  目录文件清单 <em>{row.dirFiles.length}</em>
                </div>
                <div className="lm-detail__dirfiles">
                  {row.dirFiles.map((f) => (
                    <span key={f.file} className="lm-detail__dirfile" title={f.file}>
                      <span className="lm-detail__dirfname">{f.file}</span>
                      <em>{f.lines} 行</em>
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 源码位置 */}
      <div className="lm-detail__files">
        <div className="lm-detail__files-title">
          <FolderOpenOutlined /> 源码位置
        </div>
        <div className="lm-detail__files-body">
          <div>
            <Text type="secondary">目录：</Text>
            <Text code style={{ fontSize: 11 }}>{row.dir}</Text>
          </div>
          {(row.extraFiles || []).length > 0 && (
            <div>
              <Text type="secondary">同目录文件：</Text>
              {(row.extraFiles || []).map((f) => (
                <Tag key={f} style={{ marginInlineEnd: 4, fontSize: 11 }}>
                  {f}
                </Tag>
              ))}
            </div>
          )}
          {(row.routePaths || []).length > 0 && (
            <div>
              <Text type="secondary">命中路由：</Text>
              {(row.routePaths || []).map((p) => (
                <Tag key={p} color="blue" style={{ marginInlineEnd: 4, fontSize: 11 }}>
                  {p}
                </Tag>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* 出口 */}
      <Space size={8} wrap className="lm-detail__ops">
        <Button size="small" icon={<AimOutlined />} onClick={() => onLocate(row)}>
          定位到业务域
        </Button>
        <Button size="small" icon={<CodeOutlined />} onClick={() => onSource(row)}>
          查看脱敏原始源码
        </Button>
      </Space>
    </div>
  )
}

/**
 * 功能模块总览页。
 * @returns {JSX.Element} 页面
 */
export default function LegacyModules() {
  const navigate = useNavigate()
  const [keyword, setKeyword] = useState('')
  const [pattern, setPattern] = useState('__all__')
  const [project, setProject] = useState(null)
  const [type, setType] = useState(null)
  const [view, setView] = useState('group')
  /* 分组视图下当前展开的项目。
     '__auto__' = 跟随第一个项目（默认展开第一个，筛选后自动跟着换）；
     具体 key  = 固定展开该项目；null = 全部收起。 */
  const [expandedKey, setExpandedKey] = useState('__auto__')

  /* 项目下拉项：按项目聚合，避免一行一项目时选项爆炸（仅 React 主站项目） */
  const projectOptions = useMemo(() => {
    const map = new Map()
    for (const m of REACT_MODULE_INDEX) {
      if (!map.has(m.projectSlug)) {
        map.set(m.projectSlug, { value: m.projectSlug, label: m.project })
      }
    }
    return [...map.values()].sort((a, b) => a.label.localeCompare(b.label, 'zh-Hans-CN'))
  }, [])

  /* 三维筛选：关键字 + 界面形态 + 归属项目（+ 模块类型） */
  const filtered = useMemo(() => {
    const kw = keyword.trim().toLowerCase()
    return REACT_MODULE_INDEX.filter((m) => {
      if (pattern !== '__all__' && m.pattern !== pattern) return false
      if (project && m.projectSlug !== project) return false
      if (type && m.type !== type) return false
      if (!kw) return true
      return `${m.name} ${m.label} ${m.dir} ${m.project} ${m.domain}`
        .toLowerCase()
        .includes(kw)
    })
  }, [keyword, pattern, project, type])

  /* 视图：分组时按项目切段，平铺时给统一表格 */
  const groups = useMemo(() => {
    if (view !== 'group') return [{ key: '__all__', label: '全部模块', modules: filtered }]
    const map = new Map()
    for (const m of filtered) {
      if (!map.has(m.projectSlug)) {
        map.set(m.projectSlug, {
          key: m.projectSlug,
          label: m.project,
          modules: [],
        })
      }
      map.get(m.projectSlug).modules.push(m)
    }
    return [...map.values()].sort((a, b) => b.modules.length - a.modules.length)
  }, [filtered, view])

  /* 分组视图实际展开的项目：__auto__ 时跟随第一个 */
  const activeExpanded = expandedKey === '__auto__' ? groups[0]?.key ?? null : expandedKey

  /* 行级展开：一次只展开一条模块的详情 */
  const [openRows, setOpenRows] = useState([])
  const toggleRow = useCallback((key, on) => {
    setOpenRows((prev) => (on ? [...prev, key] : prev.filter((k) => k !== key)))
  }, [])

  /** 业务域名以源码目录末段为准：模块索引里的 domain 是父目录（如 containers），
      拿它跳工作台会落不到任何 Tab，用户看到的就是「点业务域没反应」。 */
  const domainNameOf = useCallback(
    (row) => String(row.dir || '').split('/').filter(Boolean).pop() || row.domain,
    [],
  )

  const goDomain = useCallback(
    (row) => {
      navigate(`/legacy/${row.projectSlug}?domain=${encodeURIComponent(domainNameOf(row))}`)
    },
    [domainNameOf, navigate],
  )

  const columns = useMemo(
    () => [
      {
        title: '功能模块',
        dataIndex: 'label',
        key: 'label',
        width: 210,
        render: (v, row) => (
          <div className="lm-mod">
            <span className="lm-mod__label">{v}</span>
            {row.name && row.name !== v && <span className="lm-mod__name">{row.name}</span>}
            <Tag style={{ marginInlineEnd: 0 }}>{row.type}</Tag>
          </div>
        ),
      },
      {
        title: '业务域',
        dataIndex: 'domain',
        key: 'domain',
        width: 150,
        render: (v, row) => (
          <a onClick={() => goDomain(row)} title="定位到该业务域">
            {domainNameOf(row)}
          </a>
        ),
      },
      {
        title: '源码目录',
        dataIndex: 'dir',
        key: 'dir',
        ellipsis: true,
        render: (v) => (
          <Tooltip title={v}>
            <span className="lm-mod__dir">{v}</span>
          </Tooltip>
        ),
      },
      {
        title: '界面形态',
        dataIndex: 'patternLabel',
        key: 'pattern',
        width: 116,
        render: (v, row) => (
          <Space size={4}>
            <Tag color={row.pattern === 'unknown' ? 'default' : 'blue'}>{v}</Tag>
          </Space>
        ),
      },
      {
        title: '置信度',
        dataIndex: 'confidence',
        key: 'confidence',
        width: 92,
        render: (v) => <Tag color={confTag(v)}>{confPct(v)}%</Tag>,
      },
      {
        title: '结构化',
        key: 'struct',
        width: 132,
        render: (_, row) => (
          <Text type="secondary" style={{ fontSize: 12 }}>
            列 {row.columnCount} · 字段 {row.fieldCount} · 动作 {row.actionCount}
          </Text>
        ),
      },
      {
        title: '源码体量',
        key: 'src',
        width: 118,
        render: (_, row) => (
          <Text type="secondary" style={{ fontSize: 12 }}>
            {row.fileCount} 个文件 / {row.lines} 行
          </Text>
        ),
      },
      {
        title: '定位',
        key: 'locate',
        width: 86,
        fixed: 'right',
        render: (_, row) => (
          <Button
            type="link"
            size="small"
            icon={<AimOutlined />}
            onClick={() => goDomain(row)}
          >
            定位
          </Button>
        ),
      },
    ],
    [domainNameOf, goDomain],
  )

  const rowKey = (m) => `${m.projectSlug}::${m.dir}::${m.name}`

  /** 跳到项目在 React 主站的业务域工作台 */
  const goProject = (slug) => navigate(`/legacy/${slug}`)

  return (
    <div className="legacy-modules">
      <div className="page-hero">
        <Title level={3} style={{ marginBottom: 4 }}>
          <ColorIcon name="Appstore" size={20} /> 功能模块总览
        </Title>
        <Paragraph type="secondary" style={{ marginBottom: 10 }}>
          React 主站 {REACT_MODULE_INDEX.length} 个功能模块逐条可查——归属哪个项目、落在哪个业务域、
          源码在哪、界面形态是什么。点项目名直达该项目的业务域工作台；
          点「定位」直接落到该模块所属的那一个业务域。
        </Paragraph>
      </div>

      <div className="lm-stats">
        <Card size="small">
          <Statistic title="功能模块" value={REACT_MODULE_INDEX.length} />
        </Card>
        <Card size="small">
          <Statistic title="业务域" value={REACT_DOMAIN_TOTAL} />
        </Card>
        <Card size="small">
          <Statistic title="当前筛选" value={filtered.length} />
        </Card>
        <Card size="small">
          <Statistic title="项目数" value={projectOptions.length} />
        </Card>
        <Card size="small">
          <Statistic title="界面形态" value={LEGACY_MODULE_PATTERNS.length} />
        </Card>
        <Card size="small">
          <Statistic title="模块类型" value={LEGACY_MODULE_TYPES.length} />
        </Card>
      </div>

      <Card size="small" className="lm-card">
        <div className="lm-toolbar">
          <Input
            allowClear
            prefix={<SearchOutlined />}
            placeholder="检索模块名 / 目录 / 项目 / 业务域"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            style={{ width: 300 }}
          />
          <Select
            allowClear
            placeholder="按项目筛选"
            value={project}
            onChange={setProject}
            options={projectOptions}
            showSearch
            optionFilterProp="label"
            style={{ width: 240 }}
          />
          <Select
            allowClear
            placeholder="按界面形态筛选"
            value={pattern === '__all__' ? undefined : pattern}
            onChange={(v) => setPattern(v || '__all__')}
            options={LEGACY_MODULE_PATTERNS.map((p) => ({
              value: p.pattern,
              label: `${p.pattern}（${p.count}）`,
            }))}
            style={{ width: 220 }}
          />
          <Select
            allowClear
            placeholder="按模块类型筛选"
            value={type || undefined}
            onChange={(v) => setType(v || null)}
            options={LEGACY_MODULE_TYPES.map((t) => ({
              value: t.type,
              label: `${t.type}（${t.count}）`,
            }))}
            style={{ width: 200 }}
          />
          <Segmented
            value={view}
            onChange={setView}
            options={VIEW_MODES}
          />
          <Text type="secondary">
            共 <b>{filtered.length}</b> 条
          </Text>
        </div>

        {groups.length === 0 ? (
          <Empty description="没有匹配的功能模块" />
        ) : (
          <div className="lm-groups">
            {groups.map((g) => {
              /* 分组视图：一次只展开一个项目。
                 74 个项目全展开 = 1880 行表格 DOM，SSR 直接吐出 2MB HTML，
                 首屏要等很久。这里改成「点开看一个」，DOM 恒定在 20 行量级。 */
              const expanded = view === 'flat' || activeExpanded === g.key
              return (
                <div key={g.key} className="lm-group">
                  {view === 'group' && (
                    <div
                      className={`lm-group__head${expanded ? ' lm-group__head--on' : ''}`}
                      onClick={() => setExpandedKey(expanded ? null : g.key)}
                    >
                      <span className="lm-group__toggle">{expanded ? '−' : '+'}</span>
                      <a
                        onClick={(e) => {
                          e.stopPropagation()
                          goProject(g.key)
                        }}
                      >
                        {g.label}
                      </a>
                      <Text type="secondary" style={{ fontSize: 12 }}>
                        {g.modules.length} 个模块
                      </Text>
                    </div>
                  )}
                  {expanded && (
                    <Table
                      size="small"
                      rowKey={rowKey}
                      columns={columns}
                      dataSource={g.modules}
                      pagination={{
                        pageSize: PAGE_SIZE,
                        showSizeChanger: false,
                        showTotal: (t) => `共 ${t} 条`,
                      }}
                      scroll={{ x: 1120 }}
                      expandable={{
                        expandedRowKeys: openRows,
                        onExpand: toggleRow,
                        expandRowByClick: false,
                        expandedRowRender: (row) => (
                          <ModuleDetail
                            row={row}
                            onLocate={goDomain}
                            onSource={(r) => navigate(
                              `/legacy/source/${r.projectSlug}${r.file ? `?file=${encodeURIComponent(r.file)}` : ''}`,
                            )}
                          />
                        ),
                      }}
                    />
                  )}
                </div>
              )
            })}
          </div>
        )}
      </Card>
    </div>
  )
}
