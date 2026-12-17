/**
 * 【FE-08 · 前端学习注意点：白名单渲染，动作只回传名字与上下文】
 * 现象：组件类型先过 a2uiCatalog 白名单才渲染；用户点按钮时，
 *       组件只抛 action.name + context，不自己改数据、不自己发请求。
 * 为什么：服务端下发的 JSON 属于不可信输入，若允许任意组件或内嵌回调，
 *       等于把模型输出当代码执行；若前端替后端决定「点了通过要改哪几张表」，
 *       业务规则就又漏回浏览器了。
 * 判断标准：views/ 目录里不出现 fetch、不出现后端 import、不出现业务数字；
 *       组件拿不到也不该拿到「这个动作意味着什么」的知识。
 * 真项目等价物：低代码渲染器的组件注册表 + 事件总线（只发事件名）。
 * 关联守卫：agent-boundary.test.mjs「views 只渲染」、a2uiCatalog 安全用例。
 */

/**
 * A2uiSurface.jsx · A2UI 渲染器（React 版 · 白名单驱动）
 * ===============================================================
 * 输入：applyA2uiMessage 归约出来的 surface（组件邻接表 + 数据模型）
 * 输出：用宿主自己的组件库（这里用 antd）渲染出来的真实界面
 *
 * 三条硬规则（删掉任一条都会变成安全漏洞或死循环）：
 *   1. 只渲染 A2UI_CATALOG 里登记过的类型，其余降级成占位块，绝不 eval；
 *   2. 递归有深度上限，防「A 引用 B、B 又引用 A」的自引用炸弹；
 *   3. 图片 URL 走 isSafeUrl 校验，挡住 javascript: 之类的伪协议。
 *
 * 事件只回传「动作名 + 上下文 + 字段路径」，不回传整棵树 —— 后端据此决定下一步。
 *
 * 边界：只吃 props（store + 回调），不 import backend/ / client/ / hooks/，不发请求；
 * 绑值解析、白名单校验来自同层 protocol/ 的纯函数（无 I/O、无业务数据）。
 */
import { Button, Card, Checkbox, Divider, Input, Progress, Radio, Slider, Tag, Typography } from 'antd'
import {
  CheckCircleFilled, ClockCircleFilled, StarFilled, TruckOutlined, WarningFilled,
} from '@ant-design/icons'
import { joinPath, resolveActionContext, resolveChildren, resolveValue, toText } from '../protocol/a2uiBindings.js'
import { filterProps, isCatalogComponent, isSafeUrl } from '../protocol/a2uiCatalog.js'
import { pickSurface } from '../protocol/a2uiMessages.js'
import { ChartView } from './ChartView.jsx'
import { DataView } from './DataView.jsx'
import { DataTable } from './DataTable.jsx'
import { MarkdownText } from './MarkdownText.jsx'
import './agent-ui.scss'

const { Text, Title } = Typography

/* 图标白名单：Agent 只能点名这五个，杜绝任意图标名注入 */
const ICONS = {
  check: <CheckCircleFilled />,
  star: <StarFilled />,
  warning: <WarningFilled />,
  clock: <ClockCircleFilled />,
  truck: <TruckOutlined />,
}

/* 递归深度上限（同时防自引用死循环） */
const MAX_DEPTH = 24

/* 对齐方式映射：只接受安全枚举值 */
const ALIGN = { start: 'flex-start', center: 'center', end: 'flex-end', stretch: 'stretch' }
const JUSTIFY = { start: 'flex-start', center: 'center', end: 'flex-end', between: 'space-between' }
const TONE_COLOR = { success: 'green', warning: 'orange', error: 'red', info: 'blue', neutral: 'default' }

/** 把绑定值解析成可写的绝对路径（输入类组件用） */
function bindPath(value, ctx) {
  if (value && typeof value === 'object' && typeof value.path === 'string') {
    return joinPath(ctx.scopePath, value.path)
  }
  return ''
}

/**
 * 从组件 props 里拼出图表规格（Chart / DataView 共用）。
 * 全部走 resolveValue：categories / series 可以是字面量数组，也可以是 { path } 绑定。
 * @param {object} p 组件 props
 * @param {object} ctx 解析上下文
 * @returns {object} 图表规格
 */
function chartSpecFromProps(p, ctx) {
  return {
    chartType: toText(resolveValue(p.chartType, ctx)) || 'bar',
    title: toText(resolveValue(p.title, ctx)),
    unit: toText(resolveValue(p.unit, ctx)),
    categories: resolveValue(p.categories, ctx),
    series: resolveValue(p.series, ctx),
  }
}

/**
 * A2UI surface 渲染器。
 *
 * @param {object} props
 * @param {object} props.store applyA2uiMessage 归约后的仓库
 * @param {string} [props.surfaceId] 指定 surface，缺省取第一个
 * @param {Function} [props.onAction] 按钮回调 ({name, context, surfaceId})
 * @param {Function} [props.onFieldChange] 字段回调 (path, value)
 * @param {string} [props.emptyHint] 空态文案
 * @returns {JSX.Element} 渲染结果
 */
export function A2uiSurface({ store, surfaceId, onAction, onFieldChange, emptyHint = '等待 Agent 下发 surface…' }) {
  const surface = pickSurface(store, surfaceId)
  if (!surface || !surface.rendered || !surface.root) {
    return <div className="a2ui-surface a2ui-surface--empty">{emptyHint}</div>
  }

  /**
   * 渲染一个节点（内部函数，不做导出；闭包拿到 surface / 回调）。
   * @param {string} id 组件 id
   * @param {object} ctx { dataModel, scopePath }
   * @param {number} depth 当前深度
   * @returns {JSX.Element|null} 节点
   */
  const renderNode = (id, ctx, depth) => {
    if (!id || depth > MAX_DEPTH) return null
    const node = surface.components[id]
    if (!node) return null

    /* —— 规则 1：白名单外一律降级 —— */
    if (!isCatalogComponent(node.type)) {
      return (
        <div className="a2ui-unknown" key={`${ctx.scopePath}-${id}-${depth}`}>
          <WarningFilled />
          <span>{`未登记组件「${node.type || 'unknown'}」已被拦截（catalog 白名单）`}</span>
        </div>
      )
    }

    const key = `${ctx.scopePath}-${id}-${depth}`
    /* 第二道防线：按 catalog 白名单裁掉未登记的 props，Agent 幻觉字段不会进渲染分支 */
    const p = filterProps(node.type, node.props)
    const renderKids = (childrenDef, nextCtx = ctx) => resolveChildren(childrenDef, nextCtx)
      .map((child) => renderNode(child.id, {
        ...nextCtx,
        scopePath: child.scopePath,
        /* 迭代序号传下去：A2UI 1.0 的内置 @index 只能在 template 作用域里求值 */
        index: child.index,
      }, depth + 1))

    switch (node.type) {
      case 'Text': {
        const text = toText(resolveValue(p.text, ctx))
        const hint = p.usageHint || 'body'
        if (hint === 'h1') return <Title key={key} level={3} className="a2ui-text">{text}</Title>
        if (hint === 'h2') return <Title key={key} level={4} className="a2ui-text">{text}</Title>
        if (hint === 'h3') return <Title key={key} level={5} className="a2ui-text">{text}</Title>
        if (hint === 'caption') return <Text key={key} type="secondary" className="a2ui-text a2ui-text--caption">{text}</Text>
        return <div key={key} className="a2ui-text">{text}</div>
      }

      case 'Image': {
        const url = toText(resolveValue(p.url, ctx))
        const alt = toText(resolveValue(p.altText, ctx), 'image')
        if (!isSafeUrl(url)) {
          return (
            <div className="a2ui-unknown" key={key}>
              <WarningFilled />
              <span>图片地址协议不合法，已阻止加载</span>
            </div>
          )
        }
        return (
          <img
            key={key}
            className={`a2ui-image${p.usageHint === 'cover' ? ' a2ui-image--cover' : ''}`}
            src={url}
            alt={alt}
            style={{ objectFit: p.fit === 'contain' ? 'contain' : 'cover' }}
          />
        )
      }

      case 'Icon': {
        const name = toText(resolveValue(p.name, ctx))
        return <span key={key} className="a2ui-icon">{ICONS[name] || <StarFilled />}</span>
      }

      case 'Tag': {
        const text = toText(resolveValue(p.text, ctx))
        /* tone 允许绑定：template 里每行的颜色常常不同（正常 / 落后 / 风险） */
        const tone = toText(resolveValue(p.tone, ctx))
        return <Tag key={key} color={TONE_COLOR[tone] || 'default'} className="a2ui-tag">{text}</Tag>
      }

      case 'Progress': {
        const label = toText(resolveValue(p.label, ctx))
        const value = Number(resolveValue(p.value, ctx)) || 0
        const tone = toText(resolveValue(p.tone, ctx))
        return (
          <div key={key} className="a2ui-progress">
            <div className="a2ui-progress__label">{label}</div>
            <Progress
              percent={Math.max(0, Math.min(100, value))}
              size="small"
              status={tone === 'error' ? 'exception' : undefined}
              strokeColor={TONE_COLOR[tone] === 'orange' ? '#faad14' : undefined}
            />
          </div>
        )
      }

      case 'Markdown': {
        const text = toText(resolveValue(p.text, ctx))
        const maxHeight = Number(p.maxHeight) || undefined
        return (
          <div key={key} className="a2ui-block">
            <MarkdownText text={text} maxHeight={maxHeight} />
          </div>
        )
      }

      case 'Chart':
        return <ChartView key={key} spec={chartSpecFromProps(p, ctx)} height={Number(p.height) || 220} />

      case 'DataView':
        return (
          <DataView
            key={key}
            spec={chartSpecFromProps(p, ctx)}
            views={resolveValue(p.views, ctx)}
            height={Number(p.height) || 220}
            filename={toText(resolveValue(p.filename, ctx)) || undefined}
          />
        )

      case 'DataTable': {
        const columns = resolveValue(p.columns, ctx)
        const rows = resolveValue(p.rows, ctx)
        return (
          <DataTable
            key={key}
            columns={Array.isArray(columns) ? columns : []}
            rows={Array.isArray(rows) ? rows : []}
            height={Number(p.height) || 220}
            filename={toText(resolveValue(p.filename, ctx)) || 'dataset.csv'}
          />
        )
      }

      case 'Divider':
        return <Divider key={key} type={p.axis === 'vertical' ? 'vertical' : 'horizontal'} />

      case 'Card':
        return (
          <Card key={key} className="a2ui-card" title={p.title ? toText(resolveValue(p.title, ctx)) : undefined} size="small">
            {p.child ? renderNode(p.child, ctx, depth + 1) : renderKids(p.children)}
          </Card>
        )

      case 'Column':
      case 'List':
        return (
          <div
            key={key}
            className={`a2ui-col${node.type === 'List' ? ' a2ui-list' : ''}`}
            style={{ gap: Number(p.gap) || 10, alignItems: ALIGN[p.align] || 'stretch' }}
          >
            {renderKids(p.children)}
          </div>
        )

      case 'Row':
        return (
          <div
            key={key}
            className="a2ui-row"
            style={{
              gap: Number(p.gap) || 10,
              alignItems: ALIGN[p.align] || 'center',
              justifyContent: JUSTIFY[p.justify] || 'flex-start',
            }}
          >
            {renderKids(p.children)}
          </div>
        )

      case 'Button': {
        const label = p.label ? toText(resolveValue(p.label, ctx)) : ''
        const childLabel = p.child && surface.components[p.child]
          ? toText(resolveValue(surface.components[p.child].props.text, ctx))
          : ''
        return (
          <Button
            key={key}
            /* primary 保留实心强调；text 是链接式（目录清单用），其余走默认描边 */
            type={p.variant === 'primary' ? 'primary' : p.variant === 'text' ? 'text' : 'default'}
            className={`a2ui-button${p.variant === 'text' ? ' a2ui-button--text' : ''}`}
            disabled={Boolean(p.disabled)}
            onClick={() => {
              /* A2UI 1.0：动作有两种形态 ——
                 action.event   发往 agent 的用户事件（本项目只接这一种）
                 action.function 渲染器本地执行的函数（执行通道未开放，不接）
                 0.8 的写法（action 直接带 name/context）仍兼容。 */
              const actionDef = p.action?.event || p.action || {}
              onAction?.({
                name: actionDef.name || 'unknown',
                context: resolveActionContext(actionDef.context, ctx),
                surfaceId: surface.id,
              })
            }}
          >
            {label || childLabel || '确定'}
          </Button>
        )
      }

      case 'TextField': {
        const path = bindPath(p.value, ctx)
        const value = toText(resolveValue(p.value, ctx))
        const label = toText(resolveValue(p.label, ctx))
        const long = p.variant === 'longText'
        return (
          <label key={key} className="a2ui-field">
            {label ? <span className="a2ui-field__label">{label}</span> : null}
            {long
              ? <Input.TextArea value={value} disabled={Boolean(p.disabled)} placeholder={toText(resolveValue(p.placeholder, ctx))} rows={3} onChange={(e) => onFieldChange?.(path, e.target.value)} />
              : (
                <Input
                  value={value}
                  disabled={Boolean(p.disabled)}
                  type={p.variant === 'number' ? 'number' : p.variant === 'obscured' ? 'password' : 'text'}
                  placeholder={toText(resolveValue(p.placeholder, ctx))}
                  onChange={(e) => onFieldChange?.(path, p.variant === 'number' ? Number(e.target.value) : e.target.value)}
                />
              )}
          </label>
        )
      }

      case 'DateTimeInput': {
        const path = bindPath(p.value, ctx)
        return (
          <label key={key} className="a2ui-field">
            <span className="a2ui-field__label">{toText(resolveValue(p.label, ctx))}</span>
            <Input type="date" disabled={Boolean(p.disabled)} value={toText(resolveValue(p.value, ctx))} onChange={(e) => onFieldChange?.(path, e.target.value)} />
          </label>
        )
      }

      case 'CheckBox': {
        const path = bindPath(p.value, ctx)
        return (
          <Checkbox
            key={key}
            className="a2ui-checkbox"
            checked={Boolean(resolveValue(p.value, ctx))}
            disabled={Boolean(p.disabled)}
            onChange={(e) => onFieldChange?.(path, e.target.checked)}
          >
            {toText(resolveValue(p.label, ctx))}
          </Checkbox>
        )
      }

      case 'Slider': {
        const path = bindPath(p.value, ctx)
        return (
          <div key={key} className="a2ui-field a2ui-field--slider">
            <span className="a2ui-field__label">{toText(resolveValue(p.label, ctx))}</span>
            <Slider
              min={Number(p.minValue) || 0}
              max={Number(p.maxValue) || 100}
              step={Number(p.steps) || 1}
              value={Number(resolveValue(p.value, ctx)) || 0}
              disabled={Boolean(p.disabled)}
              onChange={(v) => onFieldChange?.(path, v)}
            />
          </div>
        )
      }

      case 'MultipleChoice': {
        const path = bindPath(p.selections, ctx)
        const selected = resolveValue(p.selections, ctx)
        const options = (p.options || []).map((o) => ({
          label: toText(resolveValue(o.label, ctx)),
          value: resolveValue(o.value, ctx),
        }))
        return (
          <div key={key} className="a2ui-field">
            <span className="a2ui-field__label">{toText(resolveValue(p.label, ctx))}</span>
            <Radio.Group
              optionType="button"
              options={options}
              value={Array.isArray(selected) ? selected[0] : selected}
              disabled={Boolean(p.disabled)}
              onChange={(e) => onFieldChange?.(path, e.target.value)}
            />
          </div>
        )
      }

      default:
        /* 理论上到不了：catalog 与本 switch 由单测钉死一一对应。
           万一将来加了 catalog 条目却忘了写渲染分支，这里降级成可见提示，
           而不是静默 return null —— 静默会让界面凭空少一块，极难排查。 */
        return (
          <div className="a2ui-unknown" key={key}>
            <WarningFilled />
            <span>{`组件「${node.type}」已登记但尚无渲染实现（catalog 与渲染器不同步）`}</span>
          </div>
        )
    }
  }

  return (
    <div className="a2ui-surface">
      {renderNode(surface.root, { dataModel: surface.dataModel, scopePath: '' }, 0)}
    </div>
  )
}
