/**
 * QrScanBtn · 二维码扫码触发按钮（命令式拉起扫码弹窗）
 * ===============================================================
 * 谁在用它：需要扫一扫入口的页面/表单；children 可包任意触发内容。
 * 改坏影响：扫码入口失效或 loading 态不复位。
 * 数据来源：扫码能力来自 ../hooks/useWebQrScanner 的 openQrScanner（基于 qr-scanner，
 *   调摄像头解码，需 HTTPS 安全上下文）。
 * 关键约定：openQrScanner 是命令式函数而非 Hook；成功/取消/错误三路回调都会复位 loading。
 * 依赖/插件：react（useState）、qr-scanner（经 useWebQrScanner 间接使用）、@i18n。
 */
import { useState } from 'react'
// 命令式「拉起扫码弹窗」函数（非 React Hook），已更名为 openQrScanner
import { openQrScanner } from '../hooks/useWebQrScanner'
import { useI18n } from '../i18n'

/**
 * 扫码按钮组件：点击拉起摄像头扫码弹窗，结果经回调抛给调用方。
 * @param {object} props
 * @param {(text: string) => void} [props.onScanSuccess] 扫码成功回调（参数为解码文本）
 * @param {() => void} [props.onScanCancel] 用户取消回调
 * @param {(err: Error) => void} [props.onScanError] 扫码出错回调
 * @param {import('react').ReactNode} [props.children] 传入时作为自定义触发内容渲染
 * @param {object} [props.btnProps] 透传给默认按钮的属性（可覆盖 background/color/children）
 * @returns {JSX.Element}
 */
export default function QrScanBtn({
  onScanSuccess,
  onScanCancel,
  onScanError,
  children,
  btnProps = {},
}) {
  const { t } = useI18n()
  const [loading, setLoading] = useState(false)

  // 点击触发扫码：置 loading，成功/取消/错误三路回调后都复位
  const openScan = () => {
    if (loading) return
    setLoading(true)

    openQrScanner({
      onSuccess: (text) => {
        setLoading(false)
        onScanSuccess?.(text)
      },
      onCancel: () => {
        setLoading(false)
        onScanCancel?.()
      },
      onError: (err) => {
        setLoading(false)
        onScanError?.(err)
      },
    })
  }

  const defaultBtnStyle = {
    display: 'inline-block',
    padding: '8px 16px',
    background: btnProps.background || '#1677ff',
    color: btnProps.color || '#fff',
    border: 'none',
    borderRadius: 6,
    fontSize: 14,
    fontWeight: 500,
    cursor: loading ? 'not-allowed' : 'pointer',
    opacity: loading ? 0.7 : 1,
    transition: 'opacity 0.2s',
  }

  if (children) {
    return (
      <div onClick={openScan} style={{ cursor: 'pointer' }}>
        {children}
      </div>
    )
  }

  return (
    <button
      type="button"
      onClick={openScan}
      style={defaultBtnStyle}
      {...btnProps}
    >
      {loading ? t('scan.btn.starting') : btnProps.children || t('scan.btn.open')}
    </button>
  )
}