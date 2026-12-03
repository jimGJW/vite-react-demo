/**
 * 通用「表格 → 卡片」展现组件。
 * 适用于「每行是一个实体、每列是一个属性」的原表格模块：
 * 第一列做卡片标题，其余列做带标签的字段，避免横向长表格难读。
 * 只负责展现，字段与文案全部来自 content.js，零业务耦合。
 */
import './index.scss'

export default function InfoCards({ rows, columnOrder }) {
  const keys = columnOrder || Object.keys(rows[0] || {})
  const [titleKey, ...fieldKeys] = keys

  return (
    <div className="ic-grid">
      {rows.map((row, index) => (
        <article className="ic-card" key={index}>
          <div className="ic-head">
            <span className="ic-index">{String(index + 1).padStart(2, '0')}</span>
            <h4 className="ic-title">{row[titleKey]}</h4>
          </div>
          <dl className="ic-fields">
            {fieldKeys.map((key) => (
              <div className="ic-field" key={key}>
                <dt>{key}</dt>
                <dd>{row[key]}</dd>
              </div>
            ))}
          </dl>
        </article>
      ))}
    </div>
  )
}
