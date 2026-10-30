/**
 * FunctionAtlas/index.jsx · 函数图谱（/functions）
 * ===============================================================
 * 全站函数一览：public/data/function-index.json（scripts/build-function-index.mjs 生成）
 * 为唯一数据源，惰性拉取、进程内缓存。
 * 交互：关键词四路检索（名称/文件/参数/注释）+ 类型筛选 + 目录筛选 + 排序，
 *       结果走定高虚拟滚动（2274 条也只有 ~20 个 DOM 行），点行开详情抽屉看完整注释。
 * 关键约定：ROW_H / VIEW_H 是虚拟滚动的定高前提，行内容一律 CSS 截断不换行溢出，
 *           否则行会重叠；筛选变化时必须把 scrollTop 归零，否则会停在空白区。
 * 改坏影响：函数检索与注释查阅失效；虚拟滚动行高写错会出现重叠或大片空白。
 * 依赖/插件：antd（UI：Statistic/Drawer/Select/Segmented）、react（useDeferredValue 降输入抖动）。
 */
import {
  Alert,
  Card,
  Drawer,
  Empty,
  Input,
  Segmented,
  Select,
  Space,
  Spin,
  Statistic,
  Tag,
  Typography,
} from 'antd'
import { memo, useCallback, useDeferredValue, useMemo, useState } from 'react'
import { Page, Section } from '@components/PageShell/index.jsx'
import { useI18n } from '@i18n/index.js'
import { useFunctionIndex } from '@lib/functions/useFunctionIndex.js'
import {
  KIND_COLORS,
  KIND_LABEL_KEYS,
  KIND_ORDER,
  buildGroups,
  filterFunctions,
  signatureOf,
  sortFunctions,
  summarize,
} from '@lib/functions/functionIndex.js'
import './index.scss'

const { Text, Paragraph } = Typography

/* —— 虚拟滚动三件套：行高固定，才敢用绝对定位算偏移 —— */
const ROW_H = 96
const VIEW_H = 560
const OVERSCAN = 6

/** 类型下拉的静态骨架（label 运行时经 t() 填） */
const KIND_VALUES = ['all', ...KIND_ORDER]

/**
 * 函数图谱页 · 全站函数检索与注释查阅（/functions）
 * ===============================================================
 * 数据源：public/data/function-index.json（构建期扫描 src/ 生成，惰性拉取）
 * 布局：KPI 四卡 → 检索工具栏 → 左目录树 + 右虚拟滚动列表 → 详情抽屉
 */
function FunctionAtlas() {
  const { t } = useI18n()
  const { index, error, loading } = useFunctionIndex()

  const [keyword, setKeyword] = useState('')
  const [kind, setKind] = useState('all')
  const [group, setGroup] = useState('all')
  const [sortBy, setSortBy] = useState('file')
  const [scrollTop, setScrollTop] = useState(0)
  const [active, setActive] = useState(null)

  /* 输入高频更新，检索走延迟值，避免每次按键都重排 2274 条 */
  const deferredKeyword = useDeferredValue(keyword)

  /* 索引未到位时给空数组；包一层 useMemo 保证引用稳定（否则下游 memo 每帧重算） */
  const fns = useMemo(() => index?.functions || [], [index])
  const stats = useMemo(() => summarize(fns), [fns])
  const groups = useMemo(() => buildGroups(fns), [fns])

  const list = useMemo(
    () => sortFunctions(filterFunctions(fns, { keyword: deferredKeyword, kind, group }), sortBy),
    [fns, deferredKeyword, kind, group, sortBy],
  )

  const onSearch = useCallback((e) => {
    setKeyword(e.target.value)
    setScrollTop(0)
  }, [])

  const onKindChange = useCallback((v) => {
    setKind(v)
    setScrollTop(0)
  }, [])

  const onGroupChange = useCallback((v) => {
    setGroup(v)
    setScrollTop(0)
  }, [])

  const onSortChange = useCallback((v) => {
    setSortBy(v)
    setScrollTop(0)
  }, [])

  const onPickGroup = useCallback((key) => {
    setGroup(key)
    setScrollTop(0)
  }, [])

  /* 滚动是事件回调，同步 setState 没问题（不是 effect 里同步写状态） */
  const onScroll = useCallback((e) => setScrollTop(e.currentTarget.scrollTop), [])

  const onOpen = useCallback((fn) => setActive(fn), [])
  const onClose = useCallback(() => setActive(null), [])

  const kindOptions = useMemo(
    () => KIND_VALUES.map((v) => ({
      value: v,
      label: v === 'all' ? t('functionAtlas.kindAll') : t(KIND_LABEL_KEYS[v]),
    })),
    [t],
  )

  const groupOptions = useMemo(
    () => [{ value: 'all', label: t('functionAtlas.groupAll') }, ...groups.map((g) => ({ value: g.key, label: `${g.key} (${g.count})` }))],
    [groups, t],
  )

  const maxGroupCount = groups.length ? groups[0].count : 1

  /* —— 虚拟窗口：只渲染视口内的行 —— */
  const start = Math.max(0, Math.floor(scrollTop / ROW_H) - OVERSCAN)
  const end = Math.min(list.length, Math.ceil((scrollTop + VIEW_H) / ROW_H) + OVERSCAN)
  const rows = list.slice(start, end)

  return (
    <Page
      eyebrow={t('functionAtlas.eyebrow')}
      title={t('functionAtlas.title')}
      subtitle={t('functionAtlas.subtitle')}
      accent="accent"
      actions={(
        <Space wrap>
          <Tag color="purple">{t('functionAtlas.kpiTotal')} · {stats.total}</Tag>
          <Tag color="green">{t('functionAtlas.kpiCoverage')} · {stats.coverage}%</Tag>
        </Space>
      )}
    >
      {loading ? (
        <Card size="small">
          <div className="fn-atlas__loading"><Spin /> <Text type="secondary">{t('functionAtlas.loading')}</Text></div>
        </Card>
      ) : null}

      {error ? <Alert type="error" showIcon message={error} /> : null}

      {index ? (
        <>
          <Section title={t('functionAtlas.kpiTitle')}>
            <div className="fn-atlas__kpis">
              <Card size="small" className="fn-atlas__kpi">
                <Statistic title={t('functionAtlas.kpiTotal')} value={stats.total} />
              </Card>
              <Card size="small" className="fn-atlas__kpi">
                <Statistic title={t('functionAtlas.kpiFiles')} value={index.fileCount} />
              </Card>
              <Card size="small" className="fn-atlas__kpi">
                <Statistic
                  title={t('functionAtlas.kpiCoverage')}
                  value={stats.coverage}
                  suffix="%"
                  precision={1}
                />
              </Card>
              <Card size="small" className="fn-atlas__kpi">
                <Statistic title={t('functionAtlas.kpiGroups')} value={stats.groups} />
              </Card>
            </div>
          </Section>

          <Section title={t('functionAtlas.browseTitle')}>
            <div className="fn-atlas__toolbar">
              <Input.Search
                allowClear
                value={keyword}
                onChange={onSearch}
                placeholder={t('functionAtlas.searchPlaceholder')}
                style={{ maxWidth: 320 }}
              />
              <Select
                value={kind}
                onChange={onKindChange}
                options={kindOptions}
                style={{ minWidth: 130 }}
                aria-label={t('functionAtlas.kindLabel')}
              />
              <Select
                showSearch
                value={group}
                onChange={onGroupChange}
                options={groupOptions}
                style={{ minWidth: 220 }}
                aria-label={t('functionAtlas.groupLabel')}
              />
              <Segmented
                value={sortBy}
                onChange={onSortChange}
                options={[
                  { value: 'file', label: t('functionAtlas.sortFile') },
                  { value: 'name', label: t('functionAtlas.sortName') },
                ]}
              />
            </div>

            <div className="fn-atlas__grid">
              <aside className="fn-atlas__side">
                <div className="fn-atlas__side-head">
                  <Text strong>{t('functionAtlas.sideTitle')}</Text>
                </div>
                <div className="fn-atlas__side-list">
                  <button
                    type="button"
                    className={`fn-atlas__side-item${group === 'all' ? ' is-active' : ''}`}
                    onClick={() => onPickGroup('all')}
                  >
                    <span className="fn-atlas__side-name">{t('functionAtlas.groupAll')}</span>
                    <span className="fn-atlas__side-count">{stats.total}</span>
                  </button>
                  {groups.map((g) => (
                    <button
                      type="button"
                      key={g.key}
                      className={`fn-atlas__side-item${group === g.key ? ' is-active' : ''}`}
                      onClick={() => onPickGroup(g.key)}
                      title={g.key}
                    >
                      <span className="fn-atlas__side-name">{g.key}</span>
                      <span className="fn-atlas__side-count">{g.count}</span>
                      <span
                        className="fn-atlas__side-bar"
                        style={{ width: `${Math.max(4, (g.count / maxGroupCount) * 100)}%` }}
                      />
                    </button>
                  ))}
                </div>
              </aside>

              <div className="fn-atlas__main">
                <div className="fn-atlas__viewport" onScroll={onScroll} style={{ height: VIEW_H }}>
                  {list.length === 0 ? (
                    <div className="fn-atlas__empty">
                      <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description={t('functionAtlas.empty')} />
                    </div>
                  ) : (
                    <div className="fn-atlas__spacer" style={{ height: list.length * ROW_H }}>
                      {rows.map((fn, i) => (
                        <div
                          key={`${fn.file}:${fn.line}:${fn.name}`}
                          className="fn-atlas__row"
                          style={{ top: (start + i) * ROW_H, height: ROW_H }}
                          onClick={() => onOpen(fn)}
                          role="button"
                          tabIndex={0}
                        >
                          <div className="fn-atlas__row-head">
                            <code className="fn-atlas__name">{fn.name}</code>
                            <Tag color={KIND_COLORS[fn.kind]} className="fn-atlas__tag">
                              {t(KIND_LABEL_KEYS[fn.kind])}
                            </Tag>
                            <Text type="secondary" className="fn-atlas__path">
                              {fn.file}:{fn.line}
                            </Text>
                          </div>
                          <Text type="secondary" className="fn-atlas__sig">{signatureOf(fn)}</Text>
                          <Paragraph className="fn-atlas__doc" ellipsis={{ rows: 2 }}>
                            {fn.doc || t('functionAtlas.noDoc')}
                          </Paragraph>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <Text type="secondary" className="fn-atlas__hint">
                  {t('functionAtlas.showing')} · {list.length} / {stats.total}
                </Text>
              </div>
            </div>
          </Section>

          <Section title={t('functionAtlas.noteTitle')}>
            <Paragraph type="secondary" className="fn-atlas__note">
              {t('functionAtlas.note')}
            </Paragraph>
          </Section>
        </>
      ) : null}

      <Drawer
        title={active ? active.name : t('functionAtlas.drawerTitle')}
        open={!!active}
        onClose={onClose}
        width={560}
        destroyOnHidden
      >
        {active ? (
          <div className="fn-atlas__detail">
            <Space wrap size={8}>
              <Tag color={KIND_COLORS[active.kind]}>{t(KIND_LABEL_KEYS[active.kind])}</Tag>
              <Tag>{active.file}:{active.line}</Tag>
            </Space>
            <div className="fn-atlas__detail-block">
              <Text strong>{t('functionAtlas.labelSignature')}</Text>
              <pre className="fn-atlas__pre">{signatureOf(active)}</pre>
            </div>
            <div className="fn-atlas__detail-block">
              <Text strong>{t('functionAtlas.labelDoc')}</Text>
              {active.doc ? (
                <pre className="fn-atlas__pre fn-atlas__pre--doc">{active.doc}</pre>
              ) : (
                <Paragraph type="secondary">{t('functionAtlas.noDoc')}</Paragraph>
              )}
            </div>
          </div>
        ) : null}
      </Drawer>
    </Page>
  )
}

export default memo(FunctionAtlas)
