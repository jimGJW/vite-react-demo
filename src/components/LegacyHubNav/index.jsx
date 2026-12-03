/**
 * LegacyHubNav · 存量项目工作台统一导航
 * ===============================================================
 * 做什么：把「项目介绍 / 项目总览 / 功能索引 / 模块总览 / 好方法」五个存量模块
 *   收拢成同一条顶部 tabbar，任何一个模块页都能一键切到其它模块。
 *
 * 为什么这样（12/02 用户反馈「存量项目下面的有点混乱」）：
 *   原先侧栏把五个模块铺成五个平级入口，页面之间互不相通，用户要在侧栏里
 *   来回找。现在侧栏只保留一个「存量项目工作台」入口，模块切换统一走这条
 *   tabbar；五个页面路由仍然保留，可直接访问、深链与 SSR 冒烟不受影响。
 *
 * 关键约定：
 *   - 路由清单是本组件内部常量，只在此处定义；侧栏入口指向 /legacy/intro，
 *     不重复维护五个 key。
 *   - 当前项由真实 location.pathname 派生，不在组件里存状态；
 *   - 横向滚动交给 PageNav（含滚轮转 scrollLeft、选中项滚进视野）。
 *
 * ⚠ 不做 i18n（用户 11/17 约定）：文案中文直给，不新增 locales 键。
 */
import { memo } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import PageNav from '@components/PageNav/index.jsx'
import { LEGACY_HUB_ITEMS } from '@lib/legacy/hub.js'
import './index.scss'

/**
 * 存量工作台导航条。
 * @param {object} props
 * @param {string} [props.className] 透传到 PageNav 根节点的附加类名
 * @returns {JSX.Element}
 */
function LegacyHubNav({ className = '' }) {
  const location = useLocation()
  const navigate = useNavigate()
  const pathname = (location.pathname || '').replace(/\/$/, '')
  /* 未知路径不冒充「项目介绍」，宁可不高亮 */
  const active = LEGACY_HUB_ITEMS.some((it) => it.value === pathname) ? pathname : ''

  return (
    <PageNav
      className={`legacy-hub-nav${className ? ` ${className}` : ''}`}
      label="存量工作台"
      options={LEGACY_HUB_ITEMS}
      value={active}
      onChange={(path) => navigate(path)}
      wheelScroll
      /* 模块页普遍很长（上千条模块 / 七百余功能），不吸顶就等于切模块入口滚没 */
      sticky
    />
  )
}

export default memo(LegacyHubNav)
