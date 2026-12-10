/**
 * ArtifactView.jsx · 富内容产物渲染器（图表 / 表格 / 图片 / 文案）
 * ===============================================================
 * AG-UI 的事件流本身不带「界面组件」概念，它能带的是**产物描述**：
 *
 *   { type: 'CUSTOM', name: 'artifact.render',
 *     value: { kind: 'chart', title: '退款趋势', categories: [...], series: [...] } }
 *
 * 前端拿到 value 后交给本组件按 kind 分发到对应渲染器 —— 这条路和 A2UI 的
 * `Chart / DataTable / Markdown` 组件共用同一套实现，只是入口不同：
 *   A2UI：声明式消息里有组件节点，渲染器递归渲染；
 *   AG-UI：事件里只有数据描述，页面自己决定放在哪块区域。
 *
 * 安全性：图片同样过 isSafeUrl；未知 kind 一律降级占位，不做动态 import。
 *
 * 边界：只吃 props.artifact 并按 kind 分发；安全校验用同层 protocol/a2uiCatalog 的纯函数。
 */
import { WarningFilled } from '@ant-design/icons'
import { Link } from 'react-router-dom'
import { DataView } from './DataView.jsx'
import { DataTable } from './DataTable.jsx'
import { MarkdownText } from './MarkdownText.jsx'
import { isSafeUrl } from '../protocol/a2uiCatalog.js'
import './agent-ui.scss'

/**
 * 渲染一个产物。
 * @param {object} props
 * @param {object} props.artifact 产物描述 { kind, title, ... }
 * @param {number} [props.height=200] 图表 / 表格高度
 * @returns {JSX.Element} 渲染结果
 */
export function ArtifactView({ artifact, height = 200 }) {
  const a = artifact && typeof artifact === 'object' ? artifact : {}

  switch (a.kind) {
    case 'chart':
      return <DataView spec={a} views={a.views} height={height} filename={a.filename} />

    case 'table':
      return (
        <DataTable
          columns={Array.isArray(a.columns) ? a.columns : []}
          rows={Array.isArray(a.rows) ? a.rows : []}
          height={height}
          filename={a.filename || 'dataset.csv'}
        />
      )

    case 'markdown':
      return <MarkdownText text={a.text} maxHeight={a.maxHeight} />

    /* 项目路由清单：服务端只给 path，前端用站内 Link 跳转（不整页刷新）。
       只接受以 / 开头的站内路径，绝不把外部地址交给 Link —— 产物内容不可信。 */
    case 'routes':
      return (
        <div className="agentui-routes">
          {(Array.isArray(a.modules) ? a.modules : []).map((module) => (
            <div key={module.name} className="agentui-routes__group">
              <div className="agentui-routes__title">{module.name}</div>
              {module.desc ? <div className="agentui-routes__desc">{module.desc}</div> : null}
              <div className="agentui-routes__items">
                {(Array.isArray(module.items) ? module.items : []).map((item) => (
                  typeof item.path === 'string' && item.path.startsWith('/') ? (
                    <Link key={item.path} to={item.path} className="agentui-routes__link" title={item.desc}>
                      <span className="agentui-routes__label">{item.label || item.path}</span>
                      <code className="agentui-routes__path">{item.path}</code>
                    </Link>
                  ) : null
                ))}
              </div>
            </div>
          ))}
        </div>
      )

    case 'image':
      if (!isSafeUrl(a.url)) {
        return (
          <div className="agentui-unknown">
            <WarningFilled />
            <span>图片地址协议不合法，已阻止加载</span>
          </div>
        )
      }
      return <img className="agentui-image" src={a.url} alt={a.alt || 'artifact'} />

    default:
      return (
        <div className="agentui-unknown">
          <WarningFilled />
          <span>{`未支持的产物类型「${a.kind || 'unknown'}」已跳过渲染`}</span>
        </div>
      )
  }
}
