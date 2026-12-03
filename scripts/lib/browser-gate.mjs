/**
 * scripts/lib/browser-gate.mjs · 浏览器启动门禁
 * ===============================================================
 * 为什么有这层门禁：
 *   本机浏览器（Chrome / Firefox / Safari）属于**用户的个人环境**。
 *   冒烟脚本擅自拉起浏览器，等于在用户不知情时占用其进程、触发浏览器
 *   自身的后台联网（组件更新 / Safe Browsing / 崩溃上报），
 *   也会在下载目录里留文件 —— 这些都不是「跑个测试」该有的副作用。
 *
 * 约定：
 *   - 默认**拒绝**启动浏览器，脚本以退出码 2 终止并说明如何放行；
 *   - 确需跑浏览器冒烟时，由使用者显式授权：
 *       SMOKE_ALLOW_BROWSER=1 npm run test:browser
 *   - 可用 SMOKE_BROWSER 指定用哪个浏览器（默认用系统里的 Chromium 系）；
 *   - 浏览器下载行为一律重定向到临时目录，跑完即删，不碰用户下载夹。
 *
 * ⚠ 本模块只做「是否允许启动」的决策与路径解析，
 *   不含任何测试逻辑 —— 各冒烟脚本自行组织断言。
 */
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { spawn } from 'node:child_process'

/** 默认浏览器（Chromium 内核，CDP 协议支持最完整） */
const DEFAULT_BROWSER = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'

/**
 * 解析要使用的浏览器可执行文件路径。
 * @returns {string} 浏览器路径
 */
export function resolveBrowser() {
  const custom = process.env.SMOKE_BROWSER
  if (custom) return custom
  if (fs.existsSync(DEFAULT_BROWSER)) return DEFAULT_BROWSER
  return DEFAULT_BROWSER
}

/**
 * 门禁：未显式授权时直接终止进程。
 * @param {string} [reason] 说明这次要跑什么，便于使用者判断要不要放行
 * @returns {void}
 */
export function requestBrowserLaunch(reason = '浏览器冒烟') {
  if (process.env.SMOKE_ALLOW_BROWSER === '1') return
  console.error(
    [
      '',
      '⛔ 已阻止启动浏览器。',
      `   本次要跑的：${reason}`,
      '   本机浏览器属于你的个人环境，脚本不得擅自拉起',
      '   （会占用进程、触发浏览器自身后台联网、往下载目录落文件）。',
      '',
      '   确实要跑时，显式授权：',
      '     SMOKE_ALLOW_BROWSER=1 npm run <脚本名>',
      '   也可指定浏览器：',
      '     SMOKE_ALLOW_BROWSER=1 SMOKE_BROWSER=/path/to/browser npm run <脚本名>',
      '',
    ].join('\n'),
  )
  process.exit(2)
}

/**
 * 创建浏览器下载目录（临时，跑完删）。
 * @returns {string} 下载目录路径
 */
export function createDownloadDir() {
  return fs.mkdtempSync(path.join(os.tmpdir(), 'smoke-download-'))
}

/**
 * 清理临时目录（下载目录 / profile 目录）。
 * @param {...string} dirs 目录路径
 * @returns {void}
 */
export function cleanupDirs(...dirs) {
  for (const d of dirs) {
    try {
      if (d) fs.rmSync(d, { recursive: true, force: true })
    } catch {
      /* 忽略清理失败 */
    }
  }
}

/**
 * 启动浏览器（自动过门禁）。
 * @param {string[]} args 浏览器命令行参数
 * @param {object} [options] spawn 选项
 * @param {string} [reason] 用途说明
 * @returns {import('node:child_process').ChildProcess} 子进程
 */
export function spawnBrowser(args, options = {}, reason = '浏览器冒烟') {
  requestBrowserLaunch(reason)
  return spawn(resolveBrowser(), args, options)
}
