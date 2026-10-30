/**
 * KeyTermCard —— 案例页「📌 关键名词」卡。
 * 把一个具体名词从词典里取出来，用一句话告诉读者「它是什么 / 量级 / 怎么读」，
 * 让案例里的数字不再悬浮。内容统一来自 lib/boards/relations.js 的 getTerm，
 * 和「数据词典」（/timeline 的 GlossaryHub）是同一份释义，单一真源。
 *
 * 用法：
 *   import { getTerm } from '@/lib/boards/relations.js'
 *   <KeyTermCard term={getTerm('earth', 'depth')} />
 */

import { useI18n } from '@i18n/index.js'
import './KeyTermCard.scss'

/**
 * 关键术语卡：把词条（名称 / 单位 / 是什么 / 怎么读 / 所以呢）渲染成一张强调卡，term 为空时不渲染
 * @param {{term?: object, theme?: string}} props 词条对象与明暗主题
 * @returns {JSX.Element|null} 术语卡（无词条返回 null）
 */
export default function KeyTermCard({ term, theme = 'dark' }) {
  const { t } = useI18n()
  if (!term) return null
  const isDark = theme !== 'light'
  return (
    <aside className={`kterm${isDark ? '' : ' light'}`}>
      <div className="kterm__h">
        <span className="kterm__pin" aria-hidden>📌</span>
        <span className="kterm__name">{term.zh}</span>
        {term.unit ? <span className="kterm__unit">{term.unit}</span> : null}
        <span className="kterm__tag">{t('boards.keyTerm.tag')}</span>
      </div>

      {term.what ? <p className="kterm__what">{term.what}</p> : null}

      <div className="kterm__rows">
        {term.scale ? (
          <div className="kterm__row">
            <span className="kterm__row-h">{t('boards.keyTerm.scale')}</span>
            <span className="kterm__row-b">{term.scale}</span>
          </div>
        ) : null}
        {term.soWhat ? (
          <div className="kterm__row">
            <span className="kterm__row-h">{t('boards.keyTerm.how')}</span>
            <span className="kterm__row-b">{term.soWhat}</span>
          </div>
        ) : null}
      </div>

      <p className="kterm__foot">{t('boards.keyTerm.foot')}</p>
    </aside>
  )
}
