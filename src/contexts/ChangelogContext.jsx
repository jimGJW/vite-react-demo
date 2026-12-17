/**
 * ChangelogContext.jsx · 功能版本时间轴上下文
 * ===============================================================
 * 管理「功能版本时间轴」抽屉的全局状态：当前选中批次 selected、抽屉开关 open。
 * 数据来源：selected 对应 components/Changelog/releases.js 里的 release id（或 'all'）。
 * 使用方式：任意组件 useChangelog() → openChangelog(id) 打开抽屉；
 * Layout 顶栏下拉与抽屉本体 ChangelogDrawer 经此联动。
 * 改坏影响：顶栏时间轴入口与抽屉联动失效（不影响各页面自身功能）。
 */
import { createContext, useCallback, useContext, useMemo, useState } from 'react'

/**
 * 功能版本时间轴上下文
 * - selected: 当前选中的批次（release id）或 'all'（默认全选）
 * - open:     时间轴抽屉是否打开
 * 与 StyleModeContext 同理，属于「Provider + Hook」固定搭配，已在 eslint 豁免清单。
 */
const ChangelogContext = createContext({
  selected: 'all',
  open: false,
  // 抽屉是否曾被打开过：用于 Layout 按需挂载 lazy 抽屉（首次打开才加载完整 changelog 数据）
  everOpened: false,
  setSelected: () => {},
  openChangelog: () => {},
  closeChangelog: () => {},
})

/**
 * 时间轴状态 Provider：持有选中批次与抽屉开关，值经 useMemo 缓存避免无谓重渲染。
 * @param {{children: React.ReactNode}} props 子节点
 * @returns {JSX.Element} ChangelogContext.Provider 包裹的子树
 */
export function ChangelogProvider({ children }) {
  const [selected, setSelected] = useState('all')
  const [open, setOpen] = useState(false)
  // 只在事件回调里置位（不在 effect 里 setState）：一旦打开过就保持 true，
  // 让 lazy 抽屉挂载后常驻，保留 antd Drawer 关闭动画与内部状态。
  const [everOpened, setEverOpened] = useState(false)

  // 打开时间轴抽屉并选中某批次（id 缺省 'all' 即全选）
  const openChangelog = useCallback((id = 'all') => {
    setSelected(id)
    setOpen(true)
    setEverOpened(true)
  }, [])
  // 关闭时间轴抽屉（不改变已选批次 selected）
  const closeChangelog = useCallback(() => setOpen(false), [])

  const value = useMemo(
    () => ({ selected, open, everOpened, setSelected, openChangelog, closeChangelog }),
    [selected, open, everOpened, setSelected, openChangelog, closeChangelog],
  )

  return (
    <ChangelogContext.Provider value={value}>
      {children}
    </ChangelogContext.Provider>
  )
}

/**
 * 读取时间轴上下文。
 * @returns {{selected: string, open: boolean, setSelected: Function, openChangelog: Function, closeChangelog: Function}} 选中批次、开关状态与操作方法
 */
export function useChangelog() {
  return useContext(ChangelogContext)
}
