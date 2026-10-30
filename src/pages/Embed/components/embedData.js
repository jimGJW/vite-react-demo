/**
 * Embed embedData · 内嵌预览页的静态配置数据
 * ===============================================================
 * 做什么：设备尺寸预设（手机/平板/桌面…）与预览模式定义（新窗口 / iframe 内嵌）。
 * 关键约定：label/desc 只是开发用中文兜底，页面一律用 labelKey/descKey 走 i18n；
 * width/height 单位 px，既是 iframe 尺寸也是新窗口 window.open 的宽高。
 */

/** 设备尺寸预设列表：自定义尺寸开关打开时以 customWidth/customHeight 覆盖。 */
export const devicePresets = [
  { label: '手机', labelKey: 'embed.deviceMobile', icon: '📱', key: 'mobile', width: 375, height: 667 },
  { label: '大屏手机', labelKey: 'embed.deviceMobileLg', icon: '📱', key: 'mobile-lg', width: 414, height: 896 },
  { label: '平板', labelKey: 'embed.devicePad', icon: '📱', key: 'pad', width: 768, height: 1024 },
  { label: '平板横屏', labelKey: 'embed.devicePadLs', icon: '📲', key: 'pad-ls', width: 1024, height: 768 },
  { label: '桌面', labelKey: 'embed.devicePc', icon: '💻', key: 'pc', width: 1280, height: 800 },
  { label: '大屏桌面', labelKey: 'embed.devicePcLg', icon: '🖥️', key: 'pc-lg', width: 1920, height: 1080 },
]

/** 预览模式定义：window=新窗口（无嵌套限制） / embed=iframe（受 X-Frame-Options / CSP 限制）。 */
export const MODES = [
  { key: 'window', label: '新窗口预览', labelKey: 'embed.modeWindow', icon: '🪟', desc: '真实浏览器窗口，兼容所有项目', descKey: 'embed.modeWindowDesc' },
  { key: 'embed', label: '内嵌预览', labelKey: 'embed.modeEmbed', icon: '🖼️', desc: '页面内 iframe，仅限允许嵌套的站点', descKey: 'embed.modeEmbedDesc' },
]

