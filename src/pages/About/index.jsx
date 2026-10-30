/**
 * About/index.jsx · 关于页
 * ===============================================================
 * 展示技术栈清单与项目目录结构说明，纯静态展示页（无状态、无副作用）。
 * 数据来源：STACK 常量 + i18n 语言包（about.* 键，新增键走 scripts/i18n-set.mjs）。
 * 使用方式：路由 /about；文案经 useI18n().t 取多语言。
 */
import { Page, Section } from '@components/PageShell/index.jsx'
import { resolveAccent } from '@components/PageShell/pageShellStyle.js'
import { useI18n } from '@i18n/index.js'
import './index.scss'

const STACK = [
  { name: 'React 19', key: 'about.react19', accent: 'primary' },
  { name: 'React Router 7', key: 'about.router7', accent: 'cyan' },
  { name: 'Vite 8', key: 'about.vite8', accent: 'accent' },
  { name: 'ESLint', key: 'about.eslint', accent: 'warning' },
]

/**
 * 关于页组件：技术栈 + 目录结构两块静态展示。
 * @returns {JSX.Element} 关于页内容
 */
function About() {
  const { t } = useI18n()

  return (
    <Page
      className="about"
      eyebrow="About"
      title={t('about.title')}
      subtitle={t('about.desc')}
      accent="accent"
      shine
      gap="xl"
    >
      <div className="about-grid">
        <Section className="page-card about-panel" title={t('about.stackTitle')}>
          <ul className="about-stack m-stagger">
            {STACK.map((item, i) => (
              <li
                key={item.name}
                className="about-stack__item m-stagger-item"
                style={{ '--i': i, '--e-accent': resolveAccent(item.accent) }}
              >
                <span className="about-stack__dot" aria-hidden="true" />
                <strong className="about-stack__name">{item.name}</strong>
                <span className="about-stack__desc">{t(item.key)}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section className="page-card about-panel" title={t('about.structureTitle')}>
          <pre className="about-structure">{t('about.structure')}</pre>
        </Section>
      </div>
    </Page>
  )
}

export default About
