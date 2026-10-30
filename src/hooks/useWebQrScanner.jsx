/**
 * useWebQrScanner.jsx · 摄像头扫码命令式入口
 * ===============================================================
 * 提供 openQrScanner：拉起全屏扫码遮罩，识别成功回调后自动销毁；
 * 同一时刻仅允许一个扫码弹窗（模块级 scanningLock 互斥）。
 * 另兼容旧名 useWebQrScanner 导出——它并非 Hook（内部不用任何 Hook）。
 * 数据来源：摄像头视频流（qr-scanner 解码），并支持上传图片静态识别。
 * 改坏影响：ScanDemo 等扫码功能完全失效；锁未释放会导致扫码再也打不开。
 * 依赖/插件：qr-scanner（扫码解码库，含 Worker 资源；摄像头需 https/localhost 环境）。
 */
import { createRoot } from 'react-dom/client'
import QrScanner from 'qr-scanner'
import { ScannerOverlay } from './QrScannerOverlay.jsx'
import { showToast } from './showToast.jsx'
import { MESSAGES, DEFAULT_LANG, isSupportedLang, translate } from '../i18n'

/* =====================================================================
 * 摄像头扫码（命令式弹窗，非 React Hook）
 *
 * openQrScanner({ onSuccess, onCancel, onError })
 *   - 拉起全屏扫码遮罩，识别成功回调 onSuccess(data) 后自动销毁
 *   - 返回清理函数，调用即销毁弹窗（等同用户取消）
 *   - 同一时刻只允许一个扫码弹窗（scanningLock 模块级互斥）
 * ===================================================================== */

let scanningLock = false
// 生成唯一 DOM id 前缀，保证同屏多个弹窗的元素 id 互不冲突
const genId = () => `qr-${Date.now()}-${Math.random().toString(36).slice(2)}`

/* 镜像 I18nProvider 的语种解析（localStorage['app.lang.v1'] → 浏览器语言 → 简体中文）：
 * 本模块是命令式入口，弹窗经 createRoot 独立渲染、不在 React 树内，
 * 拿不到 Context，只能直连 translate 纯函数按当前语种取词。 */
function readPersistedLang() {
  try {
    const saved = localStorage.getItem('app.lang.v1')
    if (saved && isSupportedLang(saved)) return saved
  } catch { /* 隐私模式等场景下忽略 */ }
  try {
    const nav = (navigator.languages?.[0] || navigator.language || '').toLowerCase()
    /* 浏览器语言就近映射：zh-hant-* → 繁体，en-* → 英语，其余落简体 */
    if (nav.startsWith('zh')) {
      return /hant|tw|hk|mo/.test(nav) ? 'zh-TW' : 'zh-CN'
    }
    const base = nav.split('-')[0]
    if (isSupportedLang(base)) return base
  } catch { /* ignore */ }
  return DEFAULT_LANG
}

/**
 * 拉起全屏摄像头扫码弹窗（命令式，非 Hook）。
 * @param {{onSuccess?: Function, onCancel?: Function, onError?: Function}} options 识别成功/取消/出错回调
 * @returns {Function} 清理函数：调用即销毁弹窗（等同用户取消）
 */
export function openQrScanner({ onSuccess, onCancel, onError }) {
  const lang = readPersistedLang()
  // 一次性取文案：弹窗是命令式创建的、拿不到 Hook，只能按持久化语种直接 translate
  const t = (key) => translate(MESSAGES, lang, key)

  if (scanningLock) {
    showToast('info', t('scan.toast.alreadyOpen'))
    return () => {}
  }
  scanningLock = true

  const uniqueId = genId()
  const videoId = `${uniqueId}-video`
  const uploadId = `${uniqueId}-upload`
  const loadingId = `${uniqueId}-loading`

  let scannerInstance = null
  let overlayRoot = null
  let destroyed = false

  const host = document.createElement('div')
  host.id = uniqueId
  const rootEl = document.querySelector('#root') || document.body
  rootEl.appendChild(host)
  overlayRoot = createRoot(host)

  // 安全停止扫码实例（未启动 / 已释放时静默跳过）
  const safeStop = () => {
    if (!scannerInstance) return
    try {
      const ret = scannerInstance.stop()
      if (ret && typeof ret.catch === 'function') {
        ret.catch(() => {})
      }
    } catch {
      /* ignore */
    }
    scannerInstance = null
  }

  // 销毁弹窗：释放扫描锁、stop 实例、卸载 React 根并清 DOM（isCancel 触发 onCancel）
  const destroy = (isCancel = false) => {
    if (destroyed) return
    destroyed = true
    scanningLock = false
    safeStop()
    try {
      overlayRoot?.unmount()
    } catch {
      /* ignore */
    }
    if (host.parentNode) host.parentNode.removeChild(host)
    if (isCancel) onCancel?.()
  }

  // 文件 → Image 对象：FileReader 读为 dataURL 再 new Image 异步解析
  const fileToImage = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = () => {
        const img = new Image()
        img.onload = () => resolve(img)
        img.onerror = () => reject(new Error('图片加载失败'))
        img.src = reader.result
      }
      reader.onerror = () => reject(new Error('文件读取失败'))
      reader.readAsDataURL(file)
    })

  // 相册选图后静态识别二维码：读图 → QrScanner.scanImage → 成功回调并销毁
  const handleUpload = async (e) => {
    const loadingDom = document.getElementById(loadingId)
    const file = e.target.files?.[0]
    if (!file) return
    if (loadingDom) loadingDom.style.visibility = 'visible'
    safeStop()

    try {
      const img = await fileToImage(file)
      const res = await QrScanner.scanImage(img, {
        returnDetailedScanResult: true,
      })
      if (loadingDom) loadingDom.style.visibility = 'hidden'
      if (res?.data) {
        onSuccess(res.data)
        destroy()
      } else {
        showToast('warn', t('scan.toast.noQr'))
      }
    } catch (err) {
      if (loadingDom) loadingDom.style.visibility = 'hidden'
      showToast('warn', t('scan.toast.noQr'))
      onError?.(err)
    } finally {
      e.target.value = ''
    }
  }

  overlayRoot.render(
    <ScannerOverlay
      videoId={videoId}
      uploadId={uploadId}
      loadingId={loadingId}
      onClose={() => destroy(true)}
      onUpload={handleUpload}
      t={t}
    />
  )

  QrScanner.hasCamera()
    .then((hasCam) => {
      if (!hasCam) {
        showToast('warn', t('scan.toast.noCamera'))
        destroy(true)
        return
      }
      const videoDom = document.getElementById(videoId)
      if (!videoDom) return
      scannerInstance = new QrScanner(videoDom, (result) => {
        if (result?.data) {
          onSuccess(result.data)
          destroy()
        }
      }, {
        preferredCamera: 'environment',
        maxScansPerSecond: 10,
        returnDetailedScanResult: true,
        highlightScanRegion: true,
        highlightCodeOutline: true,
      })
      scannerInstance.start().catch((err) => {
        showToast('error', t('scan.toast.startFailed'))
        onError?.(err)
        destroy(true)
      })
    })
    .catch((err) => {
      showToast('error', t('scan.toast.noPermission'))
      onError?.(err)
      destroy(true)
    })

  return () => destroy(true)
}

// 兼容旧 API：历史上以 useWebQrScanner 名字导出。
// 它并非 React Hook（内部不使用任何 Hook），仅是命令式「拉起扫码弹窗」函数。
export { openQrScanner as useWebQrScanner }
