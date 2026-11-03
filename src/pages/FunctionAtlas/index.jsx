/**
 * FunctionAtlas/index.jsx · 函数图谱（/functions）
 * ===============================================================
 * 全站函数一览：public/data/function-index.json（scripts/build-function-index.mjs 生成）
 * 为唯一数据源，惰性拉取、进程内缓存。
 * 交互：关键词四路检索（名称/文件/参数/注释）+ 类型筛选 + 目录筛选 + 排序，
 *       结果走定高虚拟滚动（2288 条也只有 ~20 个 DOM 行），点行开详情抽屉看源码与完整注释。
 * 关键约定：ROW_H / VIEW_H 是虚拟滚动的定高前提，行内容一律 CSS 截断不换行溢出，
 *           否则行会重叠；筛选变化时必须把 scrollTop 归零，否则会停在空白区。
 * 改坏影响：函数检索与注释查阅失效；虚拟滚动行高写错会出现重叠或大片空白。
 * 依赖/插件：antd（UI：Statistic/Drawer/Select/Segmented）、react（useDeferredValue 降输入抖动）。
 */
import {
  Alert,
  Button,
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
import { memo, useCallback, useDeferredValue, useEffect, useMemo, useState } from 'react'
import { Page, Section } from '@components/PageShell/index.jsx'
import { Reveal } from '@/motion/index.jsx'
import { useI18n } from '@i18n/index.js'
import {
  useFunctionIndex,
  loadFunctionCode,
  loadFunctionShard,
  codeKeyOf,
  shardOfFile,
} from '@lib/functions/useFunctionIndex.js'
import {
  KIND_COLORS,
  KIND_LABEL_KEYS,
  KIND_ORDER,
  buildGroups,
  buildKinds,
  filterFunctions,
  previewCode,
  signatureOf,
  sortFunctions,
  summarize,
} from '@lib/functions/functionIndex.js'
import './index.scss'

const { Text, Paragraph } = Typography

/* —— 虚拟滚动三件套：行高固定，才敢用绝对定位算偏移 —— */
/* 行内要容下「名称 + 三行方法体预览 + 一行注释」，故行高比纯文本行大 */
const ROW_H = 132
const OVERSCAN = 6
/** 列表行里贴几行方法体 */
const PREVIEW_LINES = 3

/* 列表可视高度随窗口高度自适应：矮屏（笔记本 + 浏览器工具栏）不溢出，
   高屏也别留一大片空。和虚拟滚动的 viewH 一并参与偏移计算。 */
function useListHeight() {
  // 计算列表可视高度：矮屏不溢出、高屏不留大片空白
  const calc = () => {
    if (typeof window === 'undefined') return 560
    return Math.min(640, Math.max(360, window.innerHeight - 220))
  }
  const [h, setH] = useState(calc)
  useEffect(() => {
    let raf = 0
    // 窗口尺寸变化：rAF 节流后重算可视高度
    const onResize = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => setH(calc()))
    }
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('resize', onResize)
      cancelAnimationFrame(raf)
    }
  }, [])
  return h
}

/* 视口宽度：决定抽屉宽度（手机全屏、平板收窄、桌面 860）。
   rAF 节流避免 resize 抖动触发频繁重渲。 */
function useViewportWidth() {
  const [w, setW] = useState(() => (typeof window !== 'undefined' ? window.innerWidth : 1280))
  useEffect(() => {
    let raf = 0
    // 窗口尺寸变化：rAF 节流后记录最新视口宽度
    const onResize = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => setW(window.innerWidth))
    }
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('resize', onResize)
      cancelAnimationFrame(raf)
    }
  }, [])
  return w
}

/** 类型下拉的静态骨架（label 运行时经 t() 填） */
const KIND_VALUES = ['all', ...KIND_ORDER]

/**
 * 关键词命中片段高亮
 * ===============================================================
 * 用 split 切片渲染 <mark>，不用 innerHTML 注入——既防注入，也保证行高恒定
 * （虚拟滚动行一旦被撑高就会整体错位）。命中不到就原样返回文本。
 * @param {{text: string, keyword: string}} props 文本与关键词
 * @returns {JSX.Element} 带高亮片段的文本
 */
function Highlight({ text, keyword }) {
  const needle = (keyword || '').trim().toLowerCase()
  if (!needle) return <>{text}</>
  const hay = String(text || '')
  const lower = hay.toLowerCase()
  const parts = []
  let cursor = 0
  let hit = lower.indexOf(needle)
  while (hit !== -1) {
    if (hit > cursor) parts.push(hay.slice(cursor, hit))
    parts.push(<mark className="fn-atlas__mark" key={hit}>{hay.slice(hit, hit + needle.length)}</mark>)
    cursor = hit + needle.length
    hit = lower.indexOf(needle, cursor)
  }
  if (cursor < hay.length) parts.push(hay.slice(cursor))
  return <>{parts}</>
}

/**
 * 带行号的源码块
 * ===============================================================
 * 抽屉的主体：直接把方法体逐行渲染出来，行号从它在源文件里的真实行号起算，
 * 方便对照源码定位。行文本走 Highlight 复用检索高亮；空行补一个空格占位，
 * 否则那一行会被压成 0 高度、行号与代码错位。
 * @param {{code: string, startLine: number, keyword?: string}} props 源码、起始行号、关键词
 * @returns {JSX.Element} 行号 + 代码两栏
 */
function CodeBlock({ code, startLine, keyword }) {
  const lines = String(code || '').split('\n')
  return (
    <div className="fn-atlas__code">
      <div className="fn-atlas__code-gutter" aria-hidden="true">
        {lines.map((_, i) => (
          <span key={startLine + i}>{startLine + i}</span>
        ))}
      </div>
      <pre className="fn-atlas__code-body">
        {lines.map((line, i) => (
          <div className="fn-atlas__code-line" key={startLine + i}>
            <Highlight text={line || ' '} keyword={keyword} />
          </div>
        ))}
      </pre>
    </div>
  )
}

/**
 * 函数图谱页 · 全站函数检索与注释查阅（/functions）
 * ===============================================================
 * 数据源：public/data/function-index.json（构建期扫描 src/ 生成，惰性拉取）
 * 布局：KPI 四卡 → 类型分布条 → 检索工具栏 → 左目录树 + 右虚拟滚动列表 → 详情抽屉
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
  /** 抽屉里的「复制」按钮态：复制成功后变文案，换方法/关抽屉重置 */
  const [copied, setCopied] = useState(false)
  /** 抽屉里当前方法的完整源码：从分片异步拉取，null=加载中，''=无/未找到 */
  const [activeCode, setActiveCode] = useState(null)
  /** 指向型函数目标模块里各函数的源码表（codeKey → code），按分片按需拉取 */
  const [targetCodeMap, setTargetCodeMap] = useState(null)
  /** 目标模块分片加载中 */
  const [targetLoading, setTargetLoading] = useState(false)

  /* 输入高频更新，检索走延迟值，避免每次按键都重排 2288 条 */
  const deferredKeyword = useDeferredValue(keyword)

  /* 视口自适应：列表高度随窗口变，抽屉宽度随屏宽变（手机全屏 / 平板收窄 / 桌面 860） */
  const viewH = useListHeight()
  const vw = useViewportWidth()
  const drawerWidth = vw < 720 ? '100%' : vw < 1100 ? Math.min(720, Math.round(vw * 0.92)) : 860
  const hasFilter = Boolean(keyword) || kind !== 'all' || group !== 'all'

  /* 指向型函数：抽屉里把「被加载模块的真正函数体」摊开，而不是只甩那句 import 路径。
     全量索引已在内存，按 file 过滤即可，无需在产物里重复内嵌。
     优先展示组件 / 钩子，最多 8 个，避免抽屉无限拉长。 */
  const targetFns = useMemo(() => {
    if (!active?.target || !index) return []
    const all = index.functions.filter((f) => f.file === active.target)
    const order = { component: 0, hook: 1, handler: 2, fn: 3, arrow: 4, method: 5 }
    return all
      .sort((a, b) => (order[a.kind] ?? 9) - (order[b.kind] ?? 9) || a.line - b.line)
      .slice(0, 8)
  }, [active, index])

  /* 索引未到位时给空数组；包一层 useMemo 保证引用稳定（否则下游 memo 每帧重算） */
  const fns = useMemo(() => index?.functions || [], [index])
  const stats = useMemo(() => summarize(fns), [fns])
  const groups = useMemo(() => buildGroups(fns), [fns])
  const kinds = useMemo(() => buildKinds(fns), [fns])

  const list = useMemo(
    () => sortFunctions(filterFunctions(fns, { keyword: deferredKeyword, kind, group }), sortBy),
    [fns, deferredKeyword, kind, group, sortBy],
  )

  const onSearch = useCallback((e) => {
    setKeyword(e.target.value)
    setScrollTop(0)
  }, [])

  /* 一键清空所有筛选（关键词 / 类型 / 目录），回到全量浏览 */
  const onReset = useCallback(() => {
    setKeyword('')
    setKind('all')
    setGroup('all')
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

  const onOpen = useCallback((fn) => {
    setActive(fn)
    setCopied(false)
    setActiveCode(null)
    setTargetCodeMap(null)
    setTargetLoading(false)
    /* 完整源码不在轻量索引里：打开抽屉才按分片拉取，避免一进页就扛 3MB 体。
       非安全上下文或分片缺失都回落为空串，抽屉照常渲染、不崩。 */
    loadFunctionCode(fn)
      .then((code) => setActiveCode(code || ''))
      .catch(() => setActiveCode(''))
    if (fn.target) {
      setTargetLoading(true)
      loadFunctionShard(shardOfFile(fn.target))
        .then((map) => {
          setTargetCodeMap(map || {})
          setTargetLoading(false)
        })
        .catch(() => {
          setTargetCodeMap({})
          setTargetLoading(false)
        })
    }
  }, [])

  const onClose = useCallback(() => {
    setActive(null)
    setCopied(false)
    setActiveCode(null)
    setTargetCodeMap(null)
    setTargetLoading(false)
  }, [])

  /**
   * 复制当前方法体到剪贴板
   * 非安全上下文（http 局域网访问）下 clipboard 不可用，静默失败即可，
   * 不能因为复制不了就让整个抽屉崩掉。
   */
  const onCopy = useCallback(() => {
    const code = activeCode
    if (!code) return
    try {
      navigator.clipboard?.writeText(code).then(() => setCopied(true), () => setCopied(false))
    } catch { /* 剪贴板不可用：保持未复制态 */ }
  }, [activeCode])

  /**
   * 从「指向型函数」跳到它 import 的那个模块
   *
   * 懒加载函数自身只有一行 `() => import('...')`，光看它等于什么都没看到——
   * 真内容在目标模块里。所以把关键词直接设成目标路径，列表就筛成那个模块
   * 的全部函数；同时清掉类型/目录筛选，否则会被上一个筛选条件挡掉。
   */
  const onJumpTarget = useCallback(() => {
    const target = active?.target
    if (!target) return
    setKeyword(target)
    setKind('all')
    setGroup('all')
    setScrollTop(0)
    setActive(null)
    setCopied(false)
  }, [active])

  /* 分布条与左树共用「点哪个筛哪个」的语义：再点一次已选中的项就取消筛选 */
  const onToggleKind = useCallback((key) => setKind((prev) => (prev === key ? 'all' : key)), [])
  const onToggleGroup = useCallback((key) => setGroup((prev) => (prev === key ? 'all' : key)), [])

  const onRowKeyDown = useCallback((e, fn) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      setActive(fn)
    }
  }, [])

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
  const end = Math.min(list.length, Math.ceil((scrollTop + viewH) / ROW_H) + OVERSCAN)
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
          <Reveal type="fade-up">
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
          </Reveal>

          {/* 类型分布：一条按占比堆叠的色带 + 可点图例（点中即筛选，再点取消） */}
          <Reveal type="fade-up" delay={0.05}>
          <Section title={t('functionAtlas.kindDistTitle')}>
            <div className="fn-atlas__dist">
              <div className="fn-atlas__dist-bar">
                {kinds.map((k) => (
                  <span
                    key={k.key}
                    className={`fn-atlas__dist-seg fn-atlas__dist-seg--${k.key}${kind === k.key ? ' is-active' : ''}`}
                    style={{ width: `${k.ratio}%` }}
                    title={`${t(KIND_LABEL_KEYS[k.key])} · ${k.count} (${k.ratio}%)`}
                  />
                ))}
              </div>
              <div className="fn-atlas__dist-legend">
                {kinds.map((k) => (
                  <button
                    type="button"
                    key={k.key}
                    className={`fn-atlas__chip${kind === k.key ? ' is-active' : ''}`}
                    onClick={() => onToggleKind(k.key)}
                    title={t(KIND_LABEL_KEYS[k.key])}
                  >
                    <i className={`fn-atlas__dot fn-atlas__dot--${k.key}`} />
                    <span className="fn-atlas__chip-label">{t(KIND_LABEL_KEYS[k.key])}</span>
                    <b className="fn-atlas__chip-count">{k.count}</b>
                  </button>
                ))}
              </div>
            </div>
          </Section>
          </Reveal>

          <Reveal type="fade-up" delay={0.1}>
          <Section title={t('functionAtlas.browseTitle')}>
            <div className="fn-atlas__toolbar">
              <Input.Search
                allowClear
                value={keyword}
                onChange={onSearch}
                placeholder={t('functionAtlas.searchPlaceholder')}
                className="fn-atlas__search"
              />
              <Select
                value={kind}
                onChange={onKindChange}
                options={kindOptions}
                className="fn-atlas__sel"
                aria-label={t('functionAtlas.kindLabel')}
              />
              <Select
                showSearch
                value={group}
                onChange={onGroupChange}
                options={groupOptions}
                className="fn-atlas__sel fn-atlas__sel--group"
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
              {hasFilter ? (
                <Button size="small" onClick={onReset}>{t('functionAtlas.resetFilters')}</Button>
              ) : null}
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
                      onClick={() => onToggleGroup(g.key)}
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
                <div className="fn-atlas__viewport" onScroll={onScroll} style={{ height: viewH }}>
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
                          onKeyDown={(e) => onRowKeyDown(e, fn)}
                          role="button"
                          tabIndex={0}
                        >
                          <div className="fn-atlas__row-head">
                            <code className="fn-atlas__name">
                              <Highlight text={fn.name} keyword={deferredKeyword} />
                            </code>
                            {fn.cnName && fn.cnName !== fn.name ? (
                              <Text type="secondary" className="fn-atlas__cn">
                                <Highlight text={fn.cnName} keyword={deferredKeyword} />
                              </Text>
                            ) : null}
                            <Tag color={KIND_COLORS[fn.kind]} className="fn-atlas__tag">
                              {t(KIND_LABEL_KEYS[fn.kind])}
                            </Tag>
                            <Text type="secondary" className="fn-atlas__path">
                              <Highlight text={`${fn.file}:${fn.line}`} keyword={deferredKeyword} />
                            </Text>
                            {/* 指向哪个模块：并入行头不额外占行——虚拟滚动行高固定，
                                多出一行就会让所有行逐级错位 */}
                            {fn.target ? (
                              <Text type="secondary" className="fn-atlas__row-target">
                                → {fn.target}
                              </Text>
                            ) : null}
                          </div>
                          {/* 行内直接贴方法体：列表不该只给「文件:行号」这种引用地址。
                              指向型函数（函数体就是一句 import）贴路径没有信息量，
                              改贴目标模块的内容摘要 + 函数清单 */}
                          <pre className="fn-atlas__row-code">
                            <Highlight text={previewCode(fn, PREVIEW_LINES)} keyword={deferredKeyword} />
                          </pre>
                          <div className="fn-atlas__doc">
                            {fn.doc
                              ? <Highlight text={fn.doc} keyword={deferredKeyword} />
                              : t('functionAtlas.noDoc')}
                          </div>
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
          </Reveal>

          <Reveal type="fade-up" delay={0.15}>
          <Section title={t('functionAtlas.noteTitle')}>
            <Paragraph type="secondary" className="fn-atlas__note">
              {t('functionAtlas.note')}
            </Paragraph>
          </Section>
          </Reveal>
        </>
      ) : null}

      <Drawer
        title={active ? active.name : t('functionAtlas.drawerTitle')}
        open={!!active}
        onClose={onClose}
        width={drawerWidth}
        destroyOnHidden
        extra={active ? (
          <Button size="small" type={copied ? 'default' : 'primary'} onClick={onCopy}>
            {copied ? t('functionAtlas.copied') : t('functionAtlas.copy')}
          </Button>
        ) : null}
      >
        {active ? (
          <div className="fn-atlas__detail">
            <Space wrap size={8}>
              <Tag color={KIND_COLORS[active.kind]}>{t(KIND_LABEL_KEYS[active.kind])}</Tag>
              <Tag>{active.file}:{active.line}</Tag>
              <Text type="secondary">{active.codeLines} {t('functionAtlas.linesUnit')}</Text>
              {active.cnName && active.cnName !== active.name ? (
                <Text type="secondary" className="fn-atlas__cn">{active.cnName}</Text>
              ) : null}
            </Space>
            {/* 源码放最前：点开抽屉就是想看这个方法的具体代码，不是想知道它在哪个文件。
                指向型函数此处只是「加载入口」那一句 import，真正的代码在下面「被加载模块的函数体」里。 */}
            <div className="fn-atlas__detail-block">
              <Text strong>
                {active.target ? t('functionAtlas.labelEntry') : t('functionAtlas.labelCode')}
              </Text>
              {activeCode === null ? (
                <div className="fn-atlas__loading"><Spin /> <Text type="secondary">{t('functionAtlas.loadingCode')}</Text></div>
              ) : activeCode ? (
                <CodeBlock code={activeCode} startLine={active.line} keyword={deferredKeyword} />
              ) : (
                <Paragraph type="secondary">{t('functionAtlas.noCode')}</Paragraph>
              )}
              {active.codeTruncated ? (
                <Text type="warning" className="fn-atlas__trunc">
                  {t('functionAtlas.codeTruncated', { shown: active.codeLines, total: active.codeTotalLines })}
                </Text>
              ) : null}
            </div>
            {/* 指向型函数：把被加载模块的「真实函数体」直接摊开——这才是用户要的「function 内容」，
                而不是停在 import 路径上。整合为一块：模块头（路径 + 说明 + 函数清单）+ 至多 8 个函数体，
                避免原先「函数体块」与「模块概览块」各重复展示一次目标路径。 */}
            {active.target ? (
              <div className="fn-atlas__detail-block fn-atlas__detail-block--target">
                <Space wrap size={8} align="center">
                  <Text strong>{t('functionAtlas.labelTargetContent')}</Text>
                  <Tag color="geekblue" className="fn-atlas__target">{active.target}</Tag>
                  <Text type="secondary">
                    {t('functionAtlas.targetFnCount', { count: active.targetFnCount })}
                  </Text>
                </Space>
                {active.targetDoc ? (
                  <Paragraph type="secondary" className="fn-atlas__target-doc">{active.targetDoc}</Paragraph>
                ) : null}
                <Paragraph type="secondary" className="fn-atlas__target-hint">
                  {t('functionAtlas.targetContentHint')}
                </Paragraph>
                {targetLoading ? (
                  <div className="fn-atlas__loading"><Spin /> <Text type="secondary">{t('functionAtlas.loadingCode')}</Text></div>
                ) : (
                  targetFns.map((tf) => {
                    /* 各被加载函数的源码来自刚才拉取的目标模块分片；分片缺失时回落到行内预览，不让区块开天窗 */
                    const code = (targetCodeMap && targetCodeMap[codeKeyOf(tf)]) || tf.preview || ''
                    return (
                      <div className="fn-atlas__target-fn" key={`${tf.file}:${tf.line}:${tf.name}`}>
                        <div className="fn-atlas__target-fn-head">
                          <Tag color={KIND_COLORS[tf.kind]}>{t(KIND_LABEL_KEYS[tf.kind])}</Tag>
                          <code className="fn-atlas__target-fn-name">{tf.name}</code>
                          <Text type="secondary" className="fn-atlas__target-fn-loc">
                            {tf.file}:{tf.line}
                          </Text>
                        </div>
                        <CodeBlock code={code} startLine={tf.line} keyword={deferredKeyword} />
                      </div>
                    )
                  })
                )}
                <Space wrap size={8} align="center" className="fn-atlas__target-foot">
                  {active.targetFns.length ? (
                    <div className="fn-atlas__target-fns">
                      <Text strong className="fn-atlas__target-fns-label">{t('functionAtlas.labelTarget')}</Text>
                      {active.targetFns.map((n) => (
                        <Tag key={n} className="fn-atlas__fn-tag">{n}</Tag>
                      ))}
                      {active.targetFnCount > active.targetFns.length ? (
                        <Text type="secondary">
                          +{active.targetFnCount - active.targetFns.length}
                        </Text>
                      ) : null}
                    </div>
                  ) : (
                    <Paragraph type="secondary">{t('functionAtlas.targetNoFns')}</Paragraph>
                  )}
                  {active.targetFnCount > targetFns.length ? (
                    <Button size="small" type="link" onClick={onJumpTarget}>
                      {t('functionAtlas.jumpTarget', { count: active.targetFnCount })}
                    </Button>
                  ) : null}
                </Space>
              </div>
            ) : null}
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
