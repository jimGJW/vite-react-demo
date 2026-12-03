/**
 * LegacyIntro/index.jsx · 存量项目介绍（/legacy/intro）
 * ===============================================================
 * 做什么：把 React 主站 47 个存量项目按技术栈家族归类，集中在一个页面里
 * 用顶部 tabbar 切换浏览。这里**只做介绍**——不铺功能模块、不做关键词筛选，
 * 点项目卡片才进入已有的完整工作台。
 *
 * 为什么这样（12/01 用户要求）：
 *   原来侧栏把家族和 47 个项目逐个展开成二级菜单，菜单数量爆炸；
 *   用户要求「不要那么多 menu，放在一个页面上，tabbar 切换就行」。
 *   于是侧栏只留一个「存量项目工作台」入口，项目名收敛为页面内卡片；
 *   五个模块（介绍 / 总览 / 功能索引 / 模块总览 / 好方法）由顶部统一 tabbar 切换。
 *
 * 数据来源：@lib/legacy 的 REACT_PROJECTS / REACT_MANIFEST / REACT_TOTALS
 *   （扫描器全量真源的展示层过滤，Vue 子应用项目不在这里出现）。
 * 家族定义来自 manifest.js 的 LEGACY_FAMILIES，只取非 vue 的五族。
 *
 * ⚠ 不做 i18n（用户 11/17 约定）：本页文案一律中文直给，不新增 locales 键。
 */

import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, Card, Empty, Space, Tag, Typography } from 'antd'
import { AppstoreOutlined, ClusterOutlined, FileTextOutlined } from '@ant-design/icons'
import { REACT_MANIFEST, REACT_PROJECTS, REACT_TOTALS, titleOf } from '@lib/legacy/index.js'
import ColorIcon from '@components/ColorIcon/index.jsx'
import { LEGACY_FAMILIES } from '@lib/legacy/manifest.js'
import PageNav from '@components/PageNav/index.jsx'
import './index.scss'

const { Title, Paragraph, Text } = Typography

/** 家族定义（排除 Vue 体系：子应用项目不在 React 主站展示） */
const FAMILIES = LEGACY_FAMILIES.filter((f) => f.key !== 'vue')

/** 项目详情在 projects.js，家族字段在 manifest.js；这里只做一次 id 映射 */
const FAMILY_BY_ID = new Map(REACT_MANIFEST.map((m) => [m.id, m.family]))

/** 单个项目的模块总数（UI + 后端），与全站 projectModuleCount 同口径 */
function moduleCount(project) {
  return project.modules.length + project.backendModules.length
}

/** 代码行数按「万行」显示 */
function formatLines(n) {
  return n >= 10000 ? `${(n / 10000).toFixed(1)} 万行` : `${n} 行`
}

/**
 * 存量项目介绍页。
 * @returns {JSX.Element} 页面
 */
export default function LegacyIntro() {
  const navigate = useNavigate()
  const [family, setFamily] = useState(FAMILIES[0]?.key || '')

  /* 家族 tab：数量从真实项目数派生，不写死 */
  const tabs = useMemo(
    () => FAMILIES.map((f) => ({
      label: `${f.label}（${REACT_PROJECTS.filter((p) => FAMILY_BY_ID.get(p.id) === f.key).length}）`,
      value: f.key,
    })),
    [],
  )

  /* 当前家族的项目卡片；只按家族取，不做二次筛选 */
  const projects = useMemo(
    () => REACT_PROJECTS.filter((p) => FAMILY_BY_ID.get(p.id) === family),
    [family],
  )

  const currentLabel = FAMILIES.find((f) => f.key === family)?.label || '技术栈家族'

  const kpis = [
    { key: 'projects', label: '存量项目', icon: <AppstoreOutlined />, value: REACT_TOTALS.projects },
    { key: 'families', label: '技术栈家族', icon: <ClusterOutlined />, value: FAMILIES.length },
    { key: 'modules', label: '功能模块', icon: <FileTextOutlined />, value: REACT_TOTALS.modules },
  ]

  return (
    <div className="legacy-intro">
      <div className="legacy-intro__header page-hero">
        <Title level={3} style={{ marginBottom: 4 }}>
          <ColorIcon name="Appstore" size={20} /> 存量项目介绍
        </Title>
        <Paragraph type="secondary" style={{ marginBottom: 12 }}>
          React 主站收录的 {REACT_TOTALS.projects} 个存量项目按技术栈家族归类，这里只做项目介绍。
          点开卡片可查看该项目的完整功能工作台。
        </Paragraph>
        <div className="legacy-intro__kpi">
          {kpis.map((k) => (
            <div className="legacy-intro__kpi-item" key={k.key}>
              <span className="legacy-intro__kpi-icon">{k.icon}</span>
              <span className="legacy-intro__kpi-value">{k.value.toLocaleString('zh-CN')}</span>
              <span className="legacy-intro__kpi-label">{k.label}</span>
            </div>
          ))}
        </div>
      </div>

      <PageNav
        className="legacy-intro__tabs"
        label="技术栈家族"
        options={tabs}
        value={family}
        onChange={setFamily}
        wheelScroll
      />

      <div className="legacy-intro__section">
        <Space size={8} wrap>
          <Text strong>{currentLabel}</Text>
          <Text type="secondary">共 {projects.length} 个项目</Text>
        </Space>

        {projects.length ? (
          <div className="legacy-intro__grid">
            {projects.map((p) => {
              const open = () => navigate(`/legacy/${p.slug}`)
              return (
                <Card
                  key={p.id}
                  size="small"
                  hoverable
                  className="legacy-intro__card"
                  onClick={open}
                >
                  <div className="legacy-intro__name">{titleOf(p)}</div>
                  {/* ⚠ 12/02 升级：源项目没有描述时不显示「源项目未提供描述」占位——
                      12 张卡片重复同一句话。下方的模块数 / 文件数 / 行数已是真实事实。 */}
                  {p.description && <p className="legacy-intro__desc">{p.description}</p>}
                  <Space size={[4, 4]} wrap className="legacy-intro__tags">
                    {p.stack.slice(0, 3).map((s) => <Tag key={s}>{s}</Tag>)}
                  </Space>
                  <div className="legacy-intro__meta">
                    <span>{moduleCount(p)} 个模块</span>
                    <span>{p.stats.codeFiles} 个文件</span>
                    <span>{formatLines(p.stats.lines)}</span>
                  </div>
                  <Button
                    type="link"
                    size="small"
                    className="legacy-intro__enter"
                    onClick={(e) => { e.stopPropagation(); open() }}
                  >
                    查看工作台 →
                  </Button>
                </Card>
              )
            })}
          </div>
        ) : (
          <Empty description="该家族没有收录项目" />
        )}
      </div>
    </div>
  )
}
