/**
 * components/ProjectDetail.jsx · 单个存量项目的展开详情
 * ===============================================================
 * 用户诉求：「你整理的功能太简略了，请尽可能详细的整理展示」——
 * 项目卡片只给了名称 / 技术栈 / 三个数字，看不出这个项目到底有什么。
 *
 * 本组件把一个项目的整理结果摊成四块：
 *   1. 基本信息（描述 / 技术栈 / 文件数 / 行数 / 路由数 / 模块数）
 *   2. 业务域分组（域 → 域内模块清单，域是主站工作台的分区口径）
 *   3. 路由清单（前 N 条，附总数）
 *   4. 界面形态分布（这一项目里的模块都是些什么形态）
 *
 * 数据全部来自扫描器产物（@lib/legacy/index.js 的项目对象 +
 * @lib/legacy/modules.js 的模块索引），页面不硬编码任何项目清单。
 *
 * ⚠ 不做 i18n（用户 11/17 约定）：本页文案一律中文直给。
 */

import { useMemo } from 'react'
import { Space, Tag, Typography } from 'antd'
import {
  LEGACY_MODULE_INDEX,
} from '@lib/legacy/modules.js'
import { getLegacyArchive } from '@lib/legacy/archives.js'

const { Text } = Typography

/** 路由最多列出的条数（再多页面就太长也不好读了） */
const ROUTE_LIMIT = 40

/**
 * 项目详情面板。
 * @param {object} props.project 项目对象（来自 @lib/legacy/index.js）
 * @param {string} props.slug 项目 slug（模块索引的 projectSlug）
 * @returns {JSX.Element} 详情面板
 */
export default function ProjectDetail({ project, slug }) {
  /* 该项目的模块（按域分组） */
  const domains = useMemo(() => {
    const mine = LEGACY_MODULE_INDEX.filter((m) => m.projectSlug === slug)
    const map = new Map()
    for (const m of mine) {
      /* 模块索引里的 domain 是父目录（app/containers 这种），详情页按它分组
         会把整项目塞进一个组，看起来像没展开。这里跟工作台对齐，用源码目录末段。 */
      const domain = String(m.dir || '').split('/').filter(Boolean).pop() || m.domain
      if (!map.has(domain)) {
        map.set(domain, { domain, count: 0, modules: [], patterns: new Map() })
      }
      const g = map.get(domain)
      g.count += 1
      g.modules.push(m)
      g.patterns.set(m.patternLabel, (g.patterns.get(m.patternLabel) || 0) + 1)
    }
    return [...map.values()].sort((a, b) => b.count - a.count)
  }, [slug])

  /* 该项目的界面形态分布 */
  const patterns = useMemo(() => {
    const map = new Map()
    for (const m of LEGACY_MODULE_INDEX) {
      if (m.projectSlug !== slug) continue
      map.set(m.patternLabel, (map.get(m.patternLabel) || 0) + 1)
    }
    return [...map.entries()].sort((a, b) => b[1] - a[1])
  }, [slug])

  const routes = project.routes || []
  const stats = project.stats || {}

  /* 项目级代码档案：跨模块横向汇总（依赖库 / UI 组件 / 导出 / 函数 / 类 / 路由…） */
  const archiveGroups = useMemo(() => {
    const a = getLegacyArchive(slug)
    if (!a) return []
    return [
      { key: 'imports', title: '依赖库', tone: 'blue' },
      { key: 'libs', title: '库版本', tone: 'default' },
      { key: 'elements', title: 'UI 组件', tone: 'cyan' },
      { key: 'exports', title: '导出符号', tone: 'purple' },
      { key: 'functions', title: '函数', tone: 'geekblue' },
      { key: 'classes', title: '类', tone: 'magenta' },
      { key: 'routes', title: '接口路径', tone: 'volcano' },
      { key: 'apis', title: '接口调用', tone: 'lime' },
      { key: 'sections', title: '文档章节', tone: 'gold' },
      { key: 'entries', title: '文档条目', tone: 'brown' },
      { key: 'assets', title: '资源引用', tone: 'default' },
    ]
      .map((g) => ({ ...g, items: a[g.key] || [] }))
      .filter((g) => g.items.length > 0)
  }, [slug])

  return (
    <div className="legacy-lab__detail">
      {/* 1. 基本信息 */}
      <div className="legacy-lab__detail-block">
        <div className="legacy-lab__detail-title">基本信息</div>
        <div className="legacy-lab__detail-meta">
          {project.description && (
            <Text type="secondary" style={{ fontSize: 12 }}>
              {project.description}
            </Text>
          )}
          <Space size={[4, 4]} wrap>
            {(project.stack || []).map((s) => (
              <Tag key={s} color="blue">
                {s}
              </Tag>
            ))}
            <Tag>模块 {domains.reduce((s, d) => s + d.count, 0)}</Tag>
            <Tag>业务域 {domains.length}</Tag>
            <Tag>路由 {routes.length}</Tag>
            <Tag>源码文件 {stats.codeFiles ?? '—'}</Tag>
            <Tag>代码行 {stats.lines ?? '—'}</Tag>
          </Space>
        </div>
      </div>

      {/* 2. 业务域分组 */}
      <div className="legacy-lab__detail-block">
        <div className="legacy-lab__detail-title">
          业务域与功能模块（{domains.length} 个域）
        </div>
        {domains.length === 0 ? (
          <Text type="secondary" style={{ fontSize: 12 }}>
            该项目未抽出可归组的模块
          </Text>
        ) : (
          <div className="legacy-lab__domains">
            {domains.map((d) => (
              <div key={d.domain} className="legacy-lab__domain">
                <div className="legacy-lab__domain-head">
                  <span className="legacy-lab__domain-name">{d.domain}</span>
                  <span className="legacy-lab__domain-count">{d.count} 个模块</span>
                </div>
                <Space size={[4, 4]} wrap>
                  {d.modules.map((m) => (
                    <Tag key={`${m.dir}::${m.name}`} style={{ marginInlineEnd: 0 }}>
                      {m.label}
                    </Tag>
                  ))}
                </Space>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 3. 界面形态分布 */}
      {patterns.length > 0 && (
        <div className="legacy-lab__detail-block">
          <div className="legacy-lab__detail-title">界面形态分布</div>
          <Space size={[4, 6]} wrap>
            {patterns.map(([label, count]) => (
              <Tag key={label} color="geekblue">
                {label}（{count}）
              </Tag>
            ))}
          </Space>
        </div>
      )}

      {/* 4. 路由清单 */}
      <div className="legacy-lab__detail-block">
        <div className="legacy-lab__detail-title">
          路由清单（{routes.length} 条{routes.length > ROUTE_LIMIT ? `，先列前 ${ROUTE_LIMIT} 条` : ''}）
        </div>
        {routes.length === 0 ? (
          <Text type="secondary" style={{ fontSize: 12 }}>
            该项目未扫描到路由
          </Text>
        ) : (
          <div className="legacy-lab__routes">
            {routes.slice(0, ROUTE_LIMIT).map((r, i) => (
              <span key={`${r.path}-${i}`} className="legacy-lab__route">
                <Text code style={{ fontSize: 11 }}>
                  {r.path}
                </Text>
                {r.name && <em>{r.name}</em>}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* 5. 项目级代码档案（跨模块横向汇总） */}
      {archiveGroups.length > 0 && (
        <div className="legacy-lab__detail-block">
          <div className="legacy-lab__detail-title">项目代码档案</div>
          <div className="legacy-lab__archive">
            {archiveGroups.map((g) => (
              <div key={g.key} className="legacy-lab__archive-group">
                <div className="legacy-lab__archive-title">
                  {g.title}
                  <em>{g.items.length}</em>
                </div>
                <Space size={[4, 4]} wrap>
                  {g.items.map((it) => (
                    <Tag key={it} color={g.tone} style={{ marginInlineEnd: 0 }}>
                      {it}
                    </Tag>
                  ))}
                </Space>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
