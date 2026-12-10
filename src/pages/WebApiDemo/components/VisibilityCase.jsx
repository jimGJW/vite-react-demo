/**
 * Web API · 案例 9：页面可见性 + 设备资源探测
 *
 * visibilitychange 决定「该不该继续跑动画/轮询」，deviceMemory / hardwareConcurrency
 * 决定「一次渲染多少东西」。两项都不需要权限，是所有页面都能用的降级依据。
 * 本案例被实验室开关接管：关闭时解绑监听并给出占位，不偷偷继续观察。
 */
import { useEffect, useState } from 'react'
import { Space, Tag, Typography } from 'antd'

const { Text, Paragraph } = Typography

/** 页面可见性案例 */
export default function VisibilityCase({ enabled = true, onEvent }) {
  const [visible, setVisible] = useState(() => (typeof document === 'undefined' ? 'visible' : document.visibilityState))

  useEffect(() => {
    if (!enabled || typeof document === 'undefined') return undefined
    const onChange = () => {
      const next = document.visibilityState
      setVisible(next)
      if (typeof onEvent === 'function') {
        onEvent('info', `页面可见性变为 ${next}`)
      }
    }
    document.addEventListener('visibilitychange', onChange)
    return () => document.removeEventListener('visibilitychange', onChange)
  }, [enabled, onEvent])

  const memory = typeof navigator === 'undefined' ? '—' : (navigator.deviceMemory ?? '—')
  const cores = typeof navigator === 'undefined' ? '—' : (navigator.hardwareConcurrency ?? '—')
  const idle = visible !== 'visible'

  if (!enabled) {
    return (
      <Text type="secondary" className="wad__hint">
        实验已关闭：visibilitychange 监听已解绑，切标签页不会再触发记录。到控制台开启即可恢复。
      </Text>
    )
  }

  return (
    <>
      <Paragraph type="secondary">
        切到别的标签页再切回来，下面的状态会跟着变。配合设备内存与逻辑核心数，就能决定「后台是否暂停轮询」「首屏一次渲染多少行」。
      </Paragraph>
      <Space wrap>
        <Tag color={idle ? 'orange' : 'green'}>visibilityState：{visible}</Tag>
        <Tag color={idle ? 'orange' : 'blue'}>{idle ? '后台：暂停轮询与动画' : '前台：正常渲染'}</Tag>
        <Tag>deviceMemory：{memory} GB</Tag>
        <Tag>hardwareConcurrency：{cores} 核</Tag>
      </Space>
      <Text type="secondary" style={{ display: 'block', marginTop: 10, fontSize: '0.78rem' }}>
        不支持这两个字段的浏览器会显示「—」，此时按保守档位处理即可。
      </Text>
      <pre className="wad__code">{`document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') stopPolling()
})`}</pre>
    </>
  )
}
