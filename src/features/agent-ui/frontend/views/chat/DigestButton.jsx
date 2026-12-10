/**
 * frontend/views/chat/DigestButton.jsx · 会话纪要入口
 * ===============================================================
 * 点一下把当前会话（含历史回填）压成一段纪要，弹框里可预览、复制、下载。
 * 内容由 conversationDigest.js 从轮次里聚合，组件不写任何文案模板。
 */
import { useMemo, useState } from 'react'
import { Button, Empty, Modal, Space, Tooltip, Typography, message } from 'antd'
import { CopyOutlined, DownloadOutlined, FileTextOutlined } from '@ant-design/icons'
import { copyText, downloadBlob } from '@components/Utils/download.js'
import { buildDigest } from './conversationDigest.js'
import './chat-shell.scss'

const { Paragraph, Text } = Typography

/**
 * @param {object} props
 * @param {Array<object>} props.turns 当前会话轮次（实时 + 历史回填）
 * @returns {JSX.Element} 入口按钮与弹框
 */
export default function DigestButton({ turns = [] }) {
  const [open, setOpen] = useState(false)
  const digest = useMemo(() => buildDigest(turns), [turns])

  const doCopy = async () => {
    const ok = await copyText(digest)
    message[ok ? 'success' : 'error'](ok ? '纪要已复制' : '复制失败，请手动选择文本')
  }

  const doDownload = () => {
    downloadBlob(new Blob([digest], { type: 'text/markdown;charset=utf-8' }), '会话纪要.md')
    message.success('纪要已下载')
  }

  return (
    <>
      {/* 入口始终可点：空对话也能打开看到明确引导。
          原来按纪要是否为空来决定入口可用性，结果组件里写好的空态永远进不去，
          用户只看到一个灰按钮，不知道为什么不能用。 */}
      <Tooltip title={digest ? '会话纪要' : '还没有可汇总的对话，先问一句试试'}>
        <Button
          size="small"
          type="text"
          className={`digest-entry${digest ? '' : ' is-empty'}`}
          icon={<FileTextOutlined />}
          aria-label="会话纪要"
          onClick={() => setOpen(true)}
        />
      </Tooltip>
      <Modal
        open={open}
        title={<Space size={6}><FileTextOutlined /><span>会话纪要</span></Space>}
        onCancel={() => setOpen(false)}
        zIndex={1200}
        width={640}
        footer={(
          <Space>
            <Button icon={<CopyOutlined />} onClick={doCopy} disabled={!digest}>复制</Button>
            <Button icon={<DownloadOutlined />} onClick={doDownload} disabled={!digest}>下载 .md</Button>
            <Button type="primary" onClick={() => setOpen(false)}>关闭</Button>
          </Space>
        )}
      >
        {digest ? (
          <Paragraph className="digest-preview">{digest}</Paragraph>
        ) : (
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description={<Text type="secondary">还没有可汇总的对话，先在下面问一句吧</Text>}
          />
        )}
      </Modal>
    </>
  )
}
