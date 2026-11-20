/**
 * LegacyScreen · 未组件化大屏的占位页
 * ===================================================================
 * 原页资源：public/data-viz-gallery/<id>/index.html（原样拷贝）
 * 提供新窗口打开原版的入口，等待后续按本目录模板改写为 React 组件。
 */
import { useEffect, useRef } from 'react'
import { useParams } from 'react-router-dom'
import { Button, Space, Typography } from 'antd'
import { ExternalLinkOutlined } from '@ant-design/icons'
import './LegacyScreen.scss'

const { Text } = Typography

export default function LegacyScreen() {
  const { id } = useParams()
  const btnRef = useRef(null)
  const sourceUrl = `/data-viz-gallery/${id}/index.html`

  // 把原页资源暴露在 dev server 的 /data-viz-gallery-legacy/<id>/ 路径下需在 vite.config 做代理；
  // 这里先按 public 直接托管：/data-viz-gallery-legacy/<id>/index.html（需在 public 下建立映射目录）
  useEffect(() => {
    /* noop：保持结构，后续可加截图预览 */
  }, [id])

  return (
    <div className="dvg-legacy">
      <Text type="secondary" style={{ fontSize: '1rem', lineHeight: 1.6 }}>
        大屏 <strong>{id}</strong> 尚未组件化。
        <br />
        原页 HTML/CSS/JS 及图片资源已完整拷贝至
        <code>public/data-viz-gallery/{id}/</code>，点击下方按钮在新窗口查看原版效果。
        <br />
        如需继续组件化，可参考 <code>components/Screen01/</code> 的写法，将原页结构转为
        <code>ScreenNN/index.jsx</code>，样式加 <code>.screen-NN</code> 命名空间后放入本展厅。
      </Text>
      <div className="dvg-legacy__actions">
        <Space size="middle">
          <Button
            type="primary"
            icon={<ExternalLinkOutlined />}
            onClick={() => {
              window.open(sourceUrl, '_blank')
            }}
          >
            在新窗口打开原页
          </Button>
        </Space>
      </div>
    </div>
  )
}
