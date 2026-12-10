/**
 * ChangelogDrawer · 功能版本时间轴抽屉（改动详情展示）
 * ===============================================================
 * 谁在用它：Header 的 ChangelogMenu 下拉选中后由 ChangelogContext 控制开合。
 * 改坏影响：版本时间轴抽屉打不开或批次筛选失效。
 * 数据来源：releases.js 的 RELEASES / getRelease / isFreshRelease（批次与 FRESH_DAYS 窗口）。
 * 关键约定：selected='all' 展示全部批次；「新」批次整组标红并挂徽标。
 * 依赖/插件：antd（Drawer/Tag，React 19 需 v5-patch-for-react-19 补丁）、@i18n。
 */
import { Drawer, Tag } from 'antd'
import { RELEASES, getRelease, isFreshRelease } from './releases.js'
import { useChangelog } from '@/contexts/ChangelogContext.jsx'
import { PeriodTag } from './PeriodTag.jsx'
import { useI18n, pickText } from '@i18n/index.js'
import './Changelog.scss'

/** YYYY-MM-DD → MM/DD，作为内层改动节点短标签；完整日期由 title 提示给出 */
const shortDate = (value) => (typeof value === 'string' ? value.slice(5).replace('-', '/') : '')

/**
 * 功能版本时间轴抽屉。
 * - 顶部改为可横向滚动的批次药丸（14 个 Segmented 在窄抽屉里会挤成一团，无法点选）。
 * - 双层时间节点：外层批次头是提交日期（r.label），内层轨道圆点旁是每条改动的修改日期（changedAt 短标签，title 给完整文案）。
 * - 按批次分组，每条改动做成独立卡片：标题 / 描述 / 时间三段式，长描述正常折行。
 * - 抽屉加宽到 720px，小屏用百分比宽度，避免正文被挤成窄条。
 * - 「新」批次（FRESH_DAYS 窗口内）：整组标红——日期/标题/条目红色强调，
 *   并挂「新」徽标；过窗自动恢复批次原色。
 */
/**
 * 渲染功能版本时间轴抽屉（受 ChangelogContext 控制开合与批次筛选）。
 * @returns {JSX.Element}
 */
export function ChangelogDrawer() {
  const { open, closeChangelog, selected, setSelected } = useChangelog()
  const { lang, t } = useI18n()
  const list = selected === 'all' ? RELEASES : [getRelease(selected)].filter(Boolean)

  return (
    <Drawer
      open={open}
      onClose={closeChangelog}
      title={t('changelog.title')}
      width="min(720px, 92vw)"
      destroyOnClose
      className="changelog-drawer"
    >
      {/* 批次切换：药丸可横向滚动，选中态用该批次颜色高亮 */}
      <div className="cl-period-nav" role="tablist" aria-label={t('changelog.title')}>
        <button
          type="button"
          role="tab"
          aria-selected={selected === 'all'}
          className={`cl-period-chip${selected === 'all' ? ' cl-period-chip--active' : ''}`}
          style={{ '--cl-color': '#1677ff' }}
          onClick={() => setSelected('all')}
        >
          <span className="cl-period-chip__dot cl-period-chip__dot--all" />
          {t('changelog.all')}
        </button>
        {RELEASES.map((r) => (
          <button
            key={r.id}
            type="button"
            role="tab"
            aria-selected={selected === r.id}
            className={`cl-period-chip${selected === r.id ? ' cl-period-chip--active' : ''}${isFreshRelease(r.id) ? ' cl-period-chip--fresh' : ''}`}
            style={{ '--cl-color': r.color, '--dot-color': r.color }}
            onClick={() => setSelected(r.id)}
          >
            <span className="cl-period-chip__dot" />
            {r.short}
          </button>
        ))}
      </div>

      <div className="changelog-body">
        {list.map((r) => {
          const fresh = isFreshRelease(r.id)
          return (
            <section
              key={r.id}
              className={`changelog-release${fresh ? ' changelog-release--fresh' : ''}`}
              style={{ '--cl-color': fresh ? 'var(--c-danger, #ff4d4f)' : r.color }}
            >
              <div className="changelog-release__head">
                <span className="changelog-release__dot" />
                <span className="changelog-release__date">{r.label}</span>
                {fresh && <span className="changelog-release__badge">{t('changelog.newMark')}</span>}
                <Tag bordered={false} className="changelog-release__count">
                  {t('changelog.items', { n: r.changes.length })}
                </Tag>
              </div>
              {/* 批次标题单独一行，避免与日期/徽标/计数挤在一起 */}
              <div className="changelog-release__subtitle">{pickText(r.title, lang)}</div>

              {/* 自绘时间轴轨道：比 antd Timeline 更省横向空间，长描述可读 */}
              <div className="cl-changes">
                {r.changes.map((c, i) => {
                  /* 同一条改动的轨道 title 与卡片时间用同一份文案，翻译一次即可 */
                  const changedAtText = t('changelog.changedAt', { date: c.changedAt })
                  return (
                    <div className="cl-change-row" key={`${c.route || 'change'}-${i}`}>
                      <div className="cl-change-rail" aria-hidden="true">
                        <span className="cl-change-dot" />
                        <span
                          className="cl-change-time"
                          title={changedAtText}
                        >
                          {shortDate(c.changedAt)}
                        </span>
                      </div>
                      <div className="changelog-change">
                        <div className="changelog-change__title">
                          <span className="changelog-change__name">{pickText(c.title, lang)}</span>
                          {typeof c.route === 'string' && c.route.startsWith('/') && (
                            <PeriodTag route={c.route} showLabel={false} as="inline" />
                          )}
                        </div>
                        <div className="changelog-change__desc">{pickText(c.desc, lang)}</div>
                        <div className="changelog-change__time">{changedAtText}</div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </section>
          )
        })}
      </div>
    </Drawer>
  )
}
