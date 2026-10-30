/**
 * 环境判断 —— 通用工具子集。
 *
 * 本文件由 utils.js 按职责域拆分而来，函数实现逐字保留、未做改写。
 * 对外统一出口见 ./index.js，调用方不需要关心内部如何分文件。
 */

/* =====================================================================
   环境判断（UA）
   ===================================================================== */

// 安全读取 userAgent（无 navigator 环境返回空串）
const ua = () => (typeof navigator === 'undefined' ? '' : navigator.userAgent || '')

/** 是否移动端 UA */
export const isMobile = () => /Android|iPhone|iPad|iPod|Windows Phone|Mobile/i.test(ua())
/** 是否 iOS 设备 */
export const isIOS = () => /iPhone|iPad|iPod/i.test(ua())
/** 是否 Android 设备 */
export const isAndroid = () => /Android/i.test(ua())
/** 是否微信内置浏览器 */
export const isWeixin = () => /MicroMessenger/i.test(ua())
