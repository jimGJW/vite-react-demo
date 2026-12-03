/**
 * MenuLocator · 全局菜单定位器
 * ===============================================================
 * 解决的问题：侧边栏菜单条目过百（含存量项目还多套一层），刷新后搜索词清零，
 * 靠滚动翻找某个入口成本很高。本组件提供一条直达路径：
 *   顶栏按钮 / ⌘⇧K 唤起 → 全量菜单清单（带面包屑 + 路径 + 最近访问）
 *   → 点一下 → 展开祖先分组 + 跳到路由 + 侧边栏把目标项滚到眼前并闪烁高亮。
 *
 * 复用关系：面板本体复用 @components/CommandPalette（不重复造第二个命令面板），
 * 只额外给它「受控开关」与「自定义快捷键」两项能力。
 *
 * 数据来源：props.entries（navLocate.flattenNavItems 的产物）+ props.recentKeys。
 * 组件本身不含任何菜单业务数据 —— 菜单真源仍是 Layout 的 navItems。
 *
 * 关键约定：
 *  - 快捷键用 ⌘⇧K（shift 严格匹配），与命令面板演示页的 ⌘K 互不干扰；
 *  - 最近访问的条目只出现在「最近访问」组，不在原分组重复出现（避免同一目标两条）；
 *  - 点击只负责「定位」，真正的展开/跳转/滚动由 Layout 的 onLocate 统一执行。
 *
 * 改坏影响：定位器打不开 / 列不出菜单 / 点条目不跳转。
 * 依赖/插件：antd（Button / Tooltip）、@ant-design/icons、@components/CommandPalette。
 */
import { useCallback, useMemo } from 'react'
import { Button, Tooltip } from 'antd'
import { CompassOutlined } from '@ant-design/icons'
import CommandPalette from '@components/CommandPalette'
import { LOCATOR_HOTKEY } from '@components/CommandPalette/hotkey.js'
import { paletteGroupTitle } from '@/layouts/navLocate.js'
import './MenuLocator.scss'

/* 定位器专用快捷键：⌘/Ctrl + Shift + K（shift 严格匹配，不抢命令面板的 ⌘K）。
   键位定义与匹配逻辑都放在 @components/CommandPalette/hotkey.js（两处共用一个真源）。 */

/**
 * 把定位条目转成命令面板的命令项。
 * @param {object} entry 定位条目
 * @param {string} group 分组标题
 * @param {string} id 命令 id（需全局唯一）
 * @param {Function} onLocate 点击回调
 * @returns {object} CommandPalette 的 command 结构
 */
function toCommand(entry, group, id, onLocate) {
  /* 路径芯片：路由项显示真实路径，分组项显示子项数量 */
  const chip = entry.type === 'group' ? `${entry.leafCount ?? 0} 项` : entry.key
  return {
    id,
    label: entry.label,
    group,
    icon: entry.icon,
    keywords: [chip, entry.key],
    action: () => onLocate(entry),
  }
}

/**
 * 菜单定位器：顶栏触发按钮 + 定位面板。
 *
 * @param {object} props
 * @param {Array} props.entries 定位条目清单（flattenNavItems 产物）
 * @param {string[]} [props.recentKeys] 最近访问的菜单 key（最近在前）
 * @param {boolean} [props.open] 面板开合（受控）
 * @param {Function} [props.onOpenChange] 开合回调
 * @param {Function} [props.onLocate] 点击条目回调，收到定位条目
 */
export default function MenuLocator({
  entries = [],
  recentKeys = [],
  open,
  onOpenChange,
  onLocate,
}) {
  /* 点击条目 = 定位（真正的展开/跳转/滚动由调用方执行） */
  const handleLocate = useCallback((entry) => {
    onLocate?.(entry)
  }, [onLocate])

  /* 命令清单：最近访问置顶（且不在原分组重复出现），其余按菜单原有顺序 */
  const commands = useMemo(() => {
    const list = []
    const recentSet = new Set(recentKeys)

    /* ① 最近访问：刷新后一键回到上次的页面 */
    for (const key of recentKeys) {
      const entry = entries.find((e) => e.key === key)
      if (entry) list.push(toCommand(entry, '最近访问', `recent:${entry.key}`, handleLocate))
    }

    /* ② 全量菜单 */
    for (const entry of entries) {
      if (recentSet.has(entry.key)) continue
      list.push(toCommand(entry, paletteGroupTitle(entry), `nav:${entry.key}`, handleLocate))
    }
    return list
  }, [entries, recentKeys, handleLocate])

  /* 顶栏触发按钮：受控模式下由外部持有开合状态 */
  const toggle = useCallback(() => {
    onOpenChange?.(!open)
  }, [open, onOpenChange])

  return (
    <>
      <Tooltip title="菜单定位（⌘/Ctrl + Shift + K）">
        <Button
          type="text"
          className="nav-locate-btn"
          icon={<CompassOutlined />}
          onClick={toggle}
          aria-label="菜单定位"
        >
          定位
        </Button>
      </Tooltip>

      <CommandPalette
        commands={commands}
        placeholder="搜索菜单定位（如：洪荒、/pattern-sdui）"
        open={open}
        onOpenChange={onOpenChange}
        hotkey={LOCATOR_HOTKEY}
      />
    </>
  )
}
