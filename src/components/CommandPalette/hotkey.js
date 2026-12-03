/**
 * hotkey.js · 命令面板 / 菜单定位器的快捷键匹配（纯函数）
 * ===============================================================
 * 为什么单独成文件：这段逻辑决定「两个面板的键位会不会互相误触发」——
 *   命令面板演示页用 ⌘/Ctrl+K，菜单定位器用 ⌘/Ctrl+Shift+K。
 * 若 shift 不做严格比对，⌘⇧K 会把两个面板同时唤起（叠成两层浮层）。
 * 抽成纯模块是为了能单测这层契约，而不是只能靠人肉点。
 *
 * 匹配语义（matchHotkey）：
 *   - key：不分大小写
 *   - mod：true 要求按下 ⌘/Ctrl；false 则要求「都没按」
 *   - shift：严格相等（默认 false，即 ⌘⇧K 不会误触发默认的 ⌘K）
 *
 * 改坏影响：命令面板唤起失效，或两个面板同时弹出。
 */

/** 命令面板默认键位：⌘/Ctrl + K */
export const DEFAULT_HOTKEY = { key: 'k', mod: true, shift: false }

/** 菜单定位器键位：⌘/Ctrl + Shift + K（与上面的 ⌘K 互不干扰） */
export const LOCATOR_HOTKEY = { key: 'k', mod: true, shift: true }

/**
 * 判断一次按键是否命中指定的快捷键组合。
 * @param {KeyboardEvent} e 键盘事件
 * @param {{key?:string, mod?:boolean, shift?:boolean}} [hotkey] 组合键配置
 * @returns {boolean} 命中返回 true
 */
export function matchHotkey(e, hotkey) {
  const cfg = hotkey || DEFAULT_HOTKEY
  const key = String(cfg.key ?? DEFAULT_HOTKEY.key)
  const mod = cfg.mod !== false
  const shift = cfg.shift === true
  if (!e) return false
  if (String(e.key || '').toLowerCase() !== key.toLowerCase()) return false
  const modPressed = Boolean(e.metaKey || e.ctrlKey)
  if (mod !== modPressed) return false
  if (shift !== Boolean(e.shiftKey)) return false
  return true
}
