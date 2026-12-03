export default function ProjectTitle({ options }) {
  return (
    <ul className="s30-project-title">
      <li className="s30-order">{options.order}</li>
      <li className="s30-title-text">
        <div>{options.en}</div>
        <div>{options.cn}</div>
      </li>
    </ul>
  )
}
