/* =====================================================================
   阵法档案卡（FormationProfile）
   ---------------------------------------------------------------------
   统一展示当前阵法级档案：起源 / 使用功能 / 文献记载。由 FormationNav
   按路由取出 zhenList 中的标准化配置后挂载，11 个阵法页自动复用，
   无需逐个改页面。浅色玻璃风，与 .zhen-nav / .fm 同源配色。
   ===================================================================== */
import './FormationProfile.scss'

/**
 * 阵法档案卡：三栏（起源 / 使用功能 / 文献记载）。
 * @param {object} props 属性
 * @param {string} props.title 阵名
 * @param {string} props.accent 强调色
 * @param {string} props.origin 起源
 * @param {string} props.usage 使用功能
 * @param {string} props.literature 文献记载
 * @returns {JSX.Element|null} 档案卡节点
 */
export default function FormationProfile({ title, accent, origin, usage, literature }) {
  if (!origin && !usage && !literature) return null

  const items = [
    { key: 'origin', label: '起源', body: origin },
    { key: 'usage', label: '使用功能', body: usage },
    { key: 'literature', label: '文献记载', body: literature },
  ].filter((it) => it.body)

  return (
    <section
      className="zhen-profile"
      style={{ '--fp-accent': accent }}
      aria-label={`${title} · 阵法档案`}
    >
      <header className="zhen-profile__head">
        <span className="zhen-profile__kicker">阵法档案</span>
        <h3 className="zhen-profile__title">{title}</h3>
      </header>
      <dl className="zhen-profile__grid">
        {items.map((it) => (
          <div className="zhen-profile__item" key={it.key}>
            <dt className="zhen-profile__label">{it.label}</dt>
            <dd className="zhen-profile__body">{it.body}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
