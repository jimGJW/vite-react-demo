/**
 * InputEnhancements.jsx · ChatBot 输入栏的 v2 增强（opt-in，默认不启用）
 * ===============================================================
 * 移植自 mobile-old 12/10 的两项输入栏能力：
 *   1. 附件面板选图片/视频（accept: image/*,video/*），附件池有内容时即使文字为空也允许发送；
 *   2. 关注卡支持文字「关注 / 不关注」走与点按钮同一条判定路（decideFollowByText）。
 * 以受控组件接入 ChatBot：附件与意图提示由本组件持有，发送文本由父级合成。
 * 不传 inputEnhancements 时 ChatBot 不渲染本组件，其他复用页面零影响。
 * 文案中文直给，不新增 i18n 键。
 */
import { useRef } from 'react'
import { Tag, Tooltip, Typography } from 'antd'
import { FileImageOutlined, PlayCircleOutlined } from '@ant-design/icons'
import { decideFollowByText } from '@lib/mobileOld/text.js'
import './InputEnhancements.scss'

const { Text } = Typography

const FOLLOW_TEXT = { follow: '识别为「关注」', declined: '识别为「不关注」' }

/**
 * 输入栏增强条：彩色附件图标按钮 + 文字关注意图提示。
 * @param {object} props
 * @param {Array} props.attachments 当前附件列表（父级受控）
 * @param {Function} props.onAddFiles 选中文件回调 (files: File[]) => void
 * @param {Function} props.onRemoveFile 移除附件回调 (index: number) => void
 * @param {string} props.input 当前输入文字（用于意图提示）
 * @param {boolean} props.busy 是否忙碌（忙碌时禁用选择）
 * @returns {JSX.Element} 增强条
 */
export default function InputEnhancements({ attachments, onAddFiles, onRemoveFile, input, busy }) {
  const pickerRef = useRef(null)
  const follow = decideFollowByText(input || '')

  const onPick = (e) => {
    const files = Array.from(e.target.files || [])
    if (files.length) {
      onAddFiles(files.map((f) => ({ name: f.name, type: f.type.startsWith('video/') ? 'video' : 'image' })))
    }
    // 允许重复选同一文件
    e.target.value = ''
  }

  return (
    <div className="cb-enhance">
      <div className="cb-enhance__tools">
        <Tooltip title="添加图片或视频 · 附件就绪后文字可留空">
          <button
            type="button"
            className="cb-enhance__attach"
            disabled={busy}
            aria-label="添加照片或视频"
            onClick={() => pickerRef.current?.click()}
          >
            <FileImageOutlined className="cb-enhance__attach-icon cb-enhance__attach-icon--image" />
            <span className="cb-enhance__attach-label">图片 / 视频</span>
          </button>
        </Tooltip>
        <input
          ref={pickerRef}
          type="file"
          accept="image/*,video/*"
          multiple
          hidden
          onChange={onPick}
        />

        {attachments.map((file, i) => (
          <Tag
            key={`${file.name}-${i}`}
            closable
            className={`cb-enhance__file cb-enhance__file--${file.type}`}
            onClose={() => onRemoveFile(i)}
            style={{ marginInlineEnd: 0 }}
          >
            {file.type === 'video' ? <PlayCircleOutlined /> : <FileImageOutlined />}
            <span className="cb-enhance__file-name">{file.name}</span>
          </Tag>
        ))}

        {follow && (
          <Tag className={`cb-enhance__intent cb-enhance__intent--${follow}`} style={{ marginInlineEnd: 0 }}>
            <span className="cb-enhance__intent-dot" />
            {FOLLOW_TEXT[follow]}
          </Tag>
        )}
      </div>
      {attachments.length > 0 && (
        <Text type="secondary" className="cb-enhance__hint">
          附件已就绪 · 文字可留空，将自动以「上传了 {attachments.length} 个附件」发出
        </Text>
      )}
    </div>
  )
}
