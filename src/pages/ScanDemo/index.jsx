/**
 * ScanDemo · 二维码扫码演示页
 * ===============================================================
 * 做什么：两种触发方式（默认按钮/自定义触发器）调起摄像头扫码，
 * 结果区分 URL 与文本展示，并保留最近 10 条历史。
 * 依赖/插件：@components/QrScanBtn（内部基于 qr-scanner 摄像头扫码库，
 * 需 https 或 localhost 才能访问摄像头）。
 */

import { useState } from 'react'
import QrScanBtn from '@components/QrScanBtn'
import { useI18n } from '@i18n'
import './index.scss'

/**
 * 演示主页：扫码按钮 + 最近结果 + 历史列表。
 * @returns {JSX.Element} 扫码演示页
 */
export default function ScanDemo() {
  const { t, lang } = useI18n()
  const [lastResult, setLastResult] = useState(null)
  const [history, setHistory] = useState([])

  /** 扫码成功：更新最近结果并压入历史（保留 10 条）。@param {string} text 扫码内容 */
  const handleSuccess = (text) => {
    setLastResult(text)
    setHistory((prev) => [
      { text, time: new Date().toLocaleTimeString(lang) },
      ...prev,
    ].slice(0, 10))
  }

  // 扫码取消：仅记录日志，不改动结果与历史
  const handleCancel = () => {
    console.log('用户关闭扫码弹窗')
  }

  // 扫码异常：打印错误信息
  const handleError = (err) => {
    console.error('扫码异常', err)
  }

  /** 判断字符串是否为 http(s) URL（结果区决定渲染成链接还是代码）。 */
  const isUrl = (str) => {
    try {
      const u = new URL(str)
      return !!u.protocol.startsWith('http')
    } catch {
      return false
    }
  }

  return (
    <div className="page-card">
      <h1>{t('scan.page.title')}</h1>
      <p className="scan-demo-desc">
        {t('scan.page.desc')}
      </p>

      <div className="scan-demo-actions">
        <QrScanBtn onScanSuccess={handleSuccess} onScanCancel={handleCancel} onScanError={handleError} />

        <QrScanBtn onScanSuccess={handleSuccess}>
          <div className="scan-demo-custom-btn">{t('scan.page.customTrigger')}</div>
        </QrScanBtn>
      </div>

      {lastResult && (
        <div className="scan-demo-result">
          <div className="scan-demo-result-label">{t('scan.page.lastResult')}</div>
          {isUrl(lastResult) ? (
            <a href={lastResult} target="_blank" rel="noreferrer" className="scan-demo-result-link">
              {lastResult}
            </a>
          ) : (
            <code className="scan-demo-result-code">{lastResult}</code>
          )}
        </div>
      )}

      <h2>{t('scan.page.historyTitle')}</h2>
      {history.length === 0 ? (
        <p className="scan-demo-history-empty">{t('scan.page.historyEmpty')}</p>
      ) : (
        <ul className="scan-demo-history-list">
          {history.map((item, idx) => (
            <li key={idx} className="scan-demo-history-item">
              <code>{item.text}</code>
              <span className="scan-demo-history-time">{item.time}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="scan-demo-tip">
        <strong>{t('scan.tip.label')}</strong> {t('scan.tip.body')}
      </div>
    </div>
  )
}