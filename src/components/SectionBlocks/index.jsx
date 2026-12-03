/**
 * 通用「步骤流 / 架构分层」区块组件（与 InfoCards 同族，只负责展现）。
 *  - type 'steps' ：横向编号步骤流（箭头衔接），适合讲「流程 / 链路 / 节拍」；
 *  - type 'layers'：自下而上的分层条带，适合讲「架构 / 组件协作」。
 * 字段与文案全部来自 content.js，零业务耦合；小屏自动改为纵向排列。
 */
import './index.scss'

export default function SectionBlocks({ section }) {
  const { type, items = [], lead, note } = section

  if (type === 'steps') {
    return (
      <div className="sb-steps-wrap">
        {lead && <p className="sb-lead">{lead}</p>}
        <ol className="sb-steps">
          {items.map((it, i) => (
            <li className="sb-step" key={i}>
              <span className="sb-step-no">{i + 1}</span>
              <h5 className="sb-step-title">{it.title}</h5>
              <p className="sb-step-desc">{it.desc}</p>
            </li>
          ))}
        </ol>
        {note && <p className="sb-note">{note}</p>}
      </div>
    )
  }

  if (type === 'layers') {
    return (
      <div className="sb-layers-wrap">
        {lead && <p className="sb-lead">{lead}</p>}
        <div className="sb-layers">
          {items.map((it, i) => (
            <section className="sb-layer" key={i}>
              <div className="sb-layer-head">
                <span className="sb-layer-tag">{it.tag}</span>
                <h5 className="sb-layer-name">{it.name}</h5>
              </div>
              <ul className="sb-layer-points">
                {it.points.map((p, j) => (
                  <li key={j}>{p}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        {note && <p className="sb-note">{note}</p>}
      </div>
    )
  }

  return null
}
