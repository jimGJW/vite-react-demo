/**
 * OfficialGuide · 官网级详解统一渲染组件。
 * 六段式：官方定义+出处 / 设计原理 / API 速查卡 / 带注释代码 / 使用规则 do-don't / 常见坑。
 * 数据全在 ./data.js，组件零业务耦合：只吃 tech key，四个 Demo 页与 AGUI/A2UI 文档页共用。
 */
import { Tag, Typography } from 'antd'
import { OFFICIAL_GUIDES } from './data.js'
import InfoCards from '../InfoCards/index.jsx'
import './index.scss'

const { Text } = Typography

export default function OfficialGuide({ tech, className = '' }) {
  const guide = OFFICIAL_GUIDES[tech]
  if (!guide) return null

  return (
    <div className={`og ${className}`}>
      {/* 1. 官方定义 + 出处 */}
      <div className="og-def">
        <div className="og-def__head">
          <span className="og-badge">官方定义</span>
          {guide.url && (
            <a className="og-source" href={guide.url} target="_blank" rel="noreferrer">
              官方出处 ↗
            </a>
          )}
        </div>
        <p className="og-tagline">{guide.definition.tagline}</p>
        <ul className="og-points">
          {guide.definition.points.map((p, i) => <li key={i}>{p}</li>)}
        </ul>
        <p className="og-source-note">来源：{guide.source}</p>
      </div>

      {/* 2. 设计原理 */}
      <div className="og-block">
        <h4 className="og-h4">设计原理</h4>
        <div className="og-principles">
          {guide.principles.map((pr, i) => (
            <div className="og-principle" key={i}>
              <h5 className="og-principle__t">{pr.title}</h5>
              <p className="og-principle__d">{pr.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 3. API / 概念速查卡（复用 InfoCards，保持四页卡片风格一致） */}
      <div className="og-block">
        <h4 className="og-h4">API / 概念速查</h4>
        <InfoCards rows={guide.apiCards.content} columnOrder={guide.apiCards.columnOrder} />
      </div>

      {/* 4. 带注释代码 */}
      <div className="og-block">
        <h4 className="og-h4">{guide.code.title}</h4>
        <pre className="og-code"><code>{guide.code.body}</code></pre>
      </div>

      {/* 5. 使用规则 do / don't */}
      <div className="og-block">
        <h4 className="og-h4">使用规则</h4>
        <div className="og-rules">
          <div className="og-rule og-rule--do">
            <div className="og-rule__head"><Tag color="green">推荐</Tag></div>
            <ul>{guide.rules.do.map((r, i) => <li key={i}>{r}</li>)}</ul>
          </div>
          <div className="og-rule og-rule--dont">
            <div className="og-rule__head"><Tag color="red">禁止</Tag></div>
            <ul>{guide.rules.dont.map((r, i) => <li key={i}>{r}</li>)}</ul>
          </div>
        </div>
      </div>

      {/* 6. 常见坑 */}
      <div className="og-block">
        <h4 className="og-h4">常见坑与排查</h4>
        <div className="og-pitfalls">
          {guide.pitfalls.map((p, i) => (
            <div className="og-pitfall" key={i}>
              <Text strong className="og-pitfall__q">{p.title}</Text>
              <span className="og-pitfall__a">{p.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
