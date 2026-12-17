/**
 * ChangelogMenu · Header 上的功能版本时间轴下拉菜单（入口触发器）
 * ===============================================================
 * 谁在用它：顶部 Header 导航右侧的时钟图标按钮。
 * 改坏影响：用户失去查看功能版本历史的入口。
 * 数据来源：releases.js 的 RELEASES / TOTAL_CHANGES / isFreshRelease。
 * 关键约定：点击菜单项调用 ChangelogContext.openChangelog(key) 打开抽屉并筛选批次。
 * 依赖/插件：antd（Button/Dropdown，React 19 需 v5-patch-for-react-19 补丁）、
 *   @ant-design/icons（HistoryOutlined）、@i18n。
 */
import { Button, Dropdown } from 'antd'
import { HistoryOutlined } from '@ant-design/icons'
import { RELEASES, TOTAL_CHANGES, isFreshRelease } from './releases-summary.js'
import { useChangelog } from '@/contexts/ChangelogContext.jsx'
import { useI18n, pickText } from '@i18n/index.js'
import './Changelog.scss'

/**
 * Header 时间轴下拉菜单。
 * 列出每个批次的 icon（着色点 + 日期 + 标题 + 改动数），外加「全部版本」选项。
 * 选中任一项 → 打开时间轴抽屉并筛选到对应批次；「全部版本」= 默认全选。
 * 「新」批次（FRESH_DAYS 窗口内）整行标红。
 */
/**
 * 渲染版本时间轴下拉触发按钮（含各批次菜单项，「新」批次整行标红）。
 * @returns {JSX.Element}
 */
export function ChangelogMenu() {
  const { openChangelog, selected } = useChangelog()
  const { lang, t } = useI18n()

  const items = [
    {
      key: 'all',
      label: (
        <span className="cl-menu-item">
          <span className="cl-menu-item__dot cl-menu-item__dot--all" />
          <span className="cl-menu-item__title">{t('changelog.allVersions')}</span>
          <span className="cl-menu-item__count">{t('changelog.changesCount', { n: TOTAL_CHANGES })}</span>
        </span>
      ),
    },
    { type: 'divider' },
    ...RELEASES.map((r) => ({
      key: r.id,
      label: (
        <span className={`cl-menu-item${isFreshRelease(r.id) ? ' cl-menu-item--fresh' : ''}`}>
          <span className="cl-menu-item__dot" style={{ background: r.color }} />
          <span className="cl-menu-item__title">{r.label}</span>
          <span className="cl-menu-item__sub">{pickText(r.title, lang)}</span>
          <span className="cl-menu-item__count">{r.changes.length}</span>
        </span>
      ),
    })),
  ]

  return (
    <Dropdown
      menu={{ items, selectedKeys: [selected], onClick: ({ key }) => openChangelog(key) }}
      placement="bottomRight"
      trigger={['click']}
    >
      <Button
        type="text"
        className="changelog-trigger"
        icon={<HistoryOutlined />}
        aria-label="功能版本时间轴"
      />
    </Dropdown>
  )
}
