/**
 * 四框架定位 / 能力对照组件（四页共用）。
 * 列顺序与全部文案来自 data.js，页面只传 current 与 variant；
 * 当前页所在列高亮，其余列淡化，便于横向比较。
 */
import { COMPARE_VARIANTS, FRAMEWORKS } from './data.js'
import './index.scss'

export default function FrameworkCompare({ current, variant = 'positioning' }) {
  const config = COMPARE_VARIANTS[variant] || COMPARE_VARIANTS.positioning
  const currentFramework = FRAMEWORKS.find((f) => f.key === current)

  return (
    <section className="fc-compare">
      {config.showCards && (
        <div className="fc-cards">
          {FRAMEWORKS.map((f) => {
            const isCurrent = f.key === current
            return (
              <a
                key={f.key}
                className={`fc-card${isCurrent ? ' is-current' : ''}`}
                href={f.route}
                style={{ '--fc-accent': f.accent }}
                aria-current={isCurrent ? 'page' : undefined}
              >
                <span className="fc-card-top">
                  <strong className="fc-card-name">{f.name}</strong>
                  <span className="fc-card-kind">{f.kind}</span>
                </span>
                <span className="fc-card-tagline">{f.tagline}</span>
                <span className="fc-card-foot">{isCurrent ? '当前页' : '查看页面 →'}</span>
              </a>
            )
          })}
        </div>
      )}

      <div className="fc-table-scroll">
        <table className="fc-table">
          <thead>
            <tr>
              <th scope="col" className="fc-dimension-head">{config.title} · 对比维度</th>
              {FRAMEWORKS.map((f) => {
                const isCurrent = f.key === current
                return (
                  <th scope="col" key={f.key} className={isCurrent ? 'is-current' : ''}>
                    <span className="fc-head-name">{f.name}</span>
                    {isCurrent && <span className="fc-head-badge">本页</span>}
                  </th>
                )
              })}
            </tr>
          </thead>
          <tbody>
            {config.rows.map((row) => (
              <tr key={row.label}>
                <th scope="row" className="fc-dimension">{row.label}</th>
                {FRAMEWORKS.map((f) => (
                  <td key={f.key} className={f.key === current ? 'is-current' : ''}>
                    {row.values[f.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="fc-hint">
        列顺序固定为 AgentScope → HaenessAgent → ReActAgent → Microsoft IQ；
        {currentFramework ? `「${currentFramework.name}」` : '当前项'}列高亮、其余列淡化，四页共用同一份口径。
      </p>
    </section>
  )
}
